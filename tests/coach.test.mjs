import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Script } from 'node:vm';
import { status, shortlist } from '../skills/seo-coach/scripts/coach.mjs';

const dir = new URL('../skills/seo-coach/',import.meta.url);
const read = path => readFileSync(new URL(path,dir),'utf8');
const plan = JSON.parse(read('assets/plan.example.json'));
const report = JSON.parse(read('assets/report.example.json'));

test('rotation preserves independent site checkpoints across cycles',()=>{
  assert.equal(status(plan,'2026-01-04').active,null);
  assert.equal(status(plan,'2026-01-11').active,'compressor');
  assert.equal(status(plan,'2026-01-12').step,2);
  const again=status(plan,'2026-02-02');
  assert.equal(again.active,'compressor');
  assert.equal(again.cycle,2);
  assert.equal(again.reviews[0].status,'not launched');
  assert.deepEqual(plan,JSON.parse(read('assets/plan.example.json')));
});
test('review only the most recent due interval and skip recorded checks',()=>{
  const p=structuredClone(plan);
  assert.equal(status(p,'2026-02-01').reviews[0].due,'D7');
  assert.equal(status(p,'2026-03-01').reviews[0].due,'D28');
  p.sites[3].experiments[0].lastReview='2026-02-24';
  assert.equal(status(p,'2026-03-01').reviews[0].due,null);
  assert.equal(status(p,'2026-03-23').reviews[0].due,'D56');
});
test('invalid dates, duplicate sites and bad steps are rejected',()=>{
  assert.throws(()=>status(plan,'2026-02-30'));
  assert.throws(()=>status({...plan,startMonday:'2026-01-06'}));
  assert.throws(()=>status({...plan,sites:[...plan.sites,plan.sites[0]]}));
  assert.throws(()=>status({...plan,sites:[{id:'x',step:0}]}));
});
test('query and page pairs retain unknown baselines and other URLs',()=>{
  const result=shortlist(report);
  assert.deepEqual(result.inspect.map(r=>r.gain),[120,50]);
  assert.equal(result.unknownBaseline[0].page,'/guide');
  assert.equal(result.inspect[0].otherPages[0].clicks,2);
  assert.deepEqual(report,JSON.parse(read('assets/report.example.json')));
});
test('window and row errors cannot silently produce a shortlist',()=>{
  assert.throws(()=>shortlist({...report,complete:false}));
  assert.throws(()=>shortlist({...report,currentEnd:'2026-02-24'}));
  assert.throws(()=>shortlist({...report,rows:[...report.rows,report.rows[0]]}));
  assert.throws(()=>shortlist({...report,rows:[{...report.rows[0],clicks:200}]}));
});
test('only explicitly non-brand rows qualify, with exercise boundaries (3,20]',()=>{
  const rows=[3,3.1,20,20.1,7].map((position,i)=>({...report.rows[0],query:'term '+i,position,brand:i===4?null:false}));
  assert.deepEqual(shortlist({...report,rows}).inspect.map(r=>r.position),[3.1,20]);
});
test('workbook script parses and local skill links resolve',()=>{
  const html=read('assets/workbook.html');
  new Script(html.match(/<script>([\s\S]+)<\/script>/)[1]);
  for(const f of ['SKILL.md','references/field-guide.md','references/practice-lab.md','references/workshops.md','references/routine.md']){
    for(const [,link] of read(f).matchAll(/\]\(([^)]+)\)/g)){
      if(!link.startsWith('https://'))assert.ok(existsSync(new URL(link,new URL(f,dir))),link);
    }
  }
});
