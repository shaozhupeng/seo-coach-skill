#!/usr/bin/env node
// Local, read-only helpers. No network, dependencies, scheduling or directory scans.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const day = 86400000;
const check = (ok, message) => { if (!ok) throw new Error(message); };
function date(value) {
  const n = Date.parse(value + 'T00:00:00Z');
  check(/^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(n) &&
    new Date(n).toISOString().slice(0,10) === value, 'Expected a valid YYYY-MM-DD');
  return n;
}
const iso = n => new Date(n).toISOString().slice(0,10);
const nonempty = s => typeof s === 'string' && Boolean(s.trim());
function today(timeZone) {
  check(nonempty(timeZone), 'Set timeZone to an IANA time zone');
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone, year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts();
  return ['year','month','day'].map(k => parts.find(p=>p.type===k).value).join('-');
}

export function status(plan, asOf) {
  const local = today(plan.timeZone);
  const now = date(asOf ?? local), start = date(plan.startMonday);
  check(new Date(start).getUTCDay() === 1, 'startMonday must be a Monday');
  const sites = plan.sites;
  check(Array.isArray(sites) && sites.length, 'Provide at least one site');
  const seen = new Set();
  for (const site of sites) {
    check(nonempty(site.id) && !seen.has(site.id), 'Use unique site IDs');
    seen.add(site.id);
    check(Number.isInteger(site.step) && site.step >= 1 && site.step <= 5, 'Set step to 1 through 5');
    check(Array.isArray(site.experiments ?? []), 'Expected a list of experiments');
  }
  if (now < start) return {date:iso(now),starts:iso(start),active:null};
  const week = Math.floor((now-start)/(7*day)), site = sites[week%sites.length];
  const reviews = (site.experiments ?? []).map(x => {
    check(nonempty(x.label), 'Give the experiment a label');
    if (!x.live) return {label:x.label,status:'not launched'};
    const launched = date(x.live);
    check(launched <= now, 'Use a verified live date, not a planned launch');
    const reviewed = x.lastReview ? date(x.lastReview) : null;
    check(reviewed === null || (reviewed >= launched && reviewed <= now), 'Check lastReview date');
    const dates = [7,28,56].map(d=>launched+d*day).filter(d=>reviewed===null || d>reviewed);
    const due = dates.filter(d=>d<=now).at(-1);
    const next = dates.find(d=>d>now);
    return {label:x.label,live:x.live,due:due ? 'D'+((due-launched)/day) : null,next:next?iso(next):null};
  });
  return {date:iso(now),weekOf:iso(start+week*7*day),cycle:1+Math.floor(week/sites.length),
    active:site.id,query:site.query || null,page:site.page || null,step:site.step,
    checkpoint:site.checkpoint || null,reviews,
    action:reviews.some(x=>x.due)?'review one due experiment':'resume saved step'};
}

const count = n => Number.isSafeInteger(n) && n>=0;
export function shortlist(report) {
  check(nonempty(report.property) && nonempty(report.country) && nonempty(report.device), 'Specify property, country and device');
  const [a,b,c,d] = [report.previousStart, report.previousEnd, report.currentStart, report.currentEnd].map(date);
  check(b>=a && b-a===d-c && c-b===day, 'Use adjacent, equal-length windows');
  check(report.complete===true && Array.isArray(report.rows), 'Confirm complete windows and provide rows');
  const seen = new Set(), rows = [], unknownBaseline = [], otherPages = new Map();
  for (const r of report.rows) {
    check(nonempty(r.page) && nonempty(r.query), 'Each row needs page and query');
    const key=JSON.stringify([r.page,r.query]);
    check(!seen.has(key), 'Duplicate query and page. Check segment filters.');
    seen.add(key);
    check(count(r.impressions) && count(r.clicks) && r.clicks<=r.impressions &&
      (r.impressions===0 ? r.position==null : Number.isFinite(r.position) && r.position>=1), 'Invalid current metrics');
    if (r.impressions) {
      if (!otherPages.has(r.query)) otherPages.set(r.query,[]);
      otherPages.get(r.query).push({page:r.page,impressions:r.impressions,clicks:r.clicks,position:r.position});
    }
    if (r.brand!==false) continue;
    if (r.previousImpressions == null) {unknownBaseline.push({query:r.query,page:r.page});continue}
    check(count(r.previousImpressions), 'Invalid previous impressions');
    const gain=r.impressions-r.previousImpressions;
    if (gain>0 && r.clicks===0 && r.position>3 && r.position<=20) {
      rows.push({query:r.query,page:r.page,previousImpressions:r.previousImpressions,
        impressions:r.impressions,gain,position:r.position,clicks:r.clicks});
    }
  }
  rows.sort((x,y)=>y.gain-x.gain);
  return {property:report.property,country:report.country,device:report.device,
    windows:[iso(a),iso(b),iso(c),iso(d)],rowsChecked:seen.size,qualified:rows.length,unknownBaseline,
    inspect:rows.slice(0,3).map(r=>({...r,otherPages:otherPages.get(r.query).filter(o=>o.page!==r.page)}))};
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const [mode,file,asOf]=process.argv.slice(2);
  try {
    check(['status','shortlist'].includes(mode) && file,'Usage: node coach.mjs status plan.json [YYYY-MM-DD] | shortlist report.json');
    const input=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''));
    console.log(JSON.stringify(mode==='status'?status(input,asOf):shortlist(input),null,2));
  } catch(e) { console.error('SEO Coach:',e.message); process.exitCode=1; }
}
