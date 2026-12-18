const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined,headless:true});
 try{
 for (const width of [390,1280]){
  const ctx=await browser.newContext({viewport:{width,height:940},offline:true});
  const page=await ctx.newPage(), errors=[];
  page.setDefaultTimeout(2500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(!req.url().startsWith('file:')) errors.push(req.url())});
  await page.goto(pathToFileURL(require('node:path').resolve('skills/seo-coach/assets/workbook.html')).href);
  const steps=page.locator('#steps button');
  assert.equal(await steps.count(),5);
  await page.click('#export');assert.match(await page.innerText('#notice'),/observation/);
  await page.fill('#site','Logo compressor');await page.fill('#query','compress png under 100kb');
  await page.fill('#url','https://example.org/compress');
  await page.fill('#note-guess','I expect most pages to offer a tool with a target size.');await page.fill('#note-scope','UK / English / desktop');
  for(let j=0;j<5;j++) await page.selectOption('#note-pick'+j,['Tool','Tool','Guide','Tool','Tool'][j]);
  assert.match(await page.innerText('#tally'),/Tool 4/);
  await page.locator('h1').click();
  if(width===1280 && process.env.UPDATE_PREVIEW)await page.screenshot({path:'workbook.png',fullPage:true});
  assert.equal(await page.getAttribute('#search','href'),'https://www.google.com/search?q=compress%20png%20under%20100kb');
  for(let i=0;i<5;i++){
    await steps.nth(i).click();
    await page.click('#quiz summary');
    const opts=page.locator('#options button');
    for(let j=0;j<2;j++){
      await opts.nth(j).click();
      assert.ok((await page.innerText('#reason')).length>5);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
  }
  await steps.nth(2).click();
  await page.fill('#note-probe','Which tools preserve transparency?');
  await page.fill('#note-context','Session 1');
  await page.selectOption('#note-state','Answered');
  await page.fill('#note-claim','Synthetic example answer');
  await page.selectOption('#note-support','Partial');
  await page.click('#fields button');
  assert.ok(await page.locator('#note-probe').getAttribute('readonly')!==null);
  await page.fill('#note-context','Session 2');
  await page.selectOption('#note-state','Blocked');
  assert.equal(await page.locator('#note-support').count(),0);
  await page.reload();assert.equal(await page.inputValue('#note-state'),'Blocked');
  async function download(btn){const d=page.waitForEvent('download');await page.click(btn);return fs.readFileSync(await (await d).path())}
  const text=(await download('#export')).toString();
  assert.match(text,/outside answer count/);assert.match(text,/Synthetic example answer/);
  assert.match(text,/Tool 4/);
  const file=await download('#backup');
  await page.click('#new');assert.equal(await page.inputValue('#site'),'');await page.fill('#site','Other');
  await page.setInputFiles('#file',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{}')});
  assert.equal(await page.locator('#book option').count(),2);
  await page.setInputFiles('#file',{name:'notes.json',mimeType:'application/json',buffer:file});
  assert.equal(await page.locator('#book option').count(),3);
  assert.equal(await page.inputValue('#note-state'),'Blocked');
  await page.selectOption('#book','1');assert.equal(await page.inputValue('#site'),'Other');
  await page.fill('#url','javascript:alert(1)');assert.equal(await page.getAttribute('#visit','href'),null);
  for(let i=0;i<4;i++){
   await page.click('#examples summary');await page.selectOption('#tracks',String(i));await page.click('#start');await steps.nth(2).click();
   assert.ok((await page.inputValue('#note-probe')).length>50);
   assert.equal(await page.inputValue('#note-state'),'');
  }
  assert.deepEqual(errors,[]);
  console.log(width+'px: offline lessons, quizzes, runs, export, reload, isolation and backup round trip pass');
  await ctx.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
