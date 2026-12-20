const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
 await context.addInitScript(()=>{
  window._speechCalls=[];window._speechFail=false;
  Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window._speechCalls.push([u.text,u.lang,u.rate]);setTimeout(()=>window._speechFail?u.onerror?.():u.onend?.(),5)}}});
  window.SpeechSynthesisUtterance=class {constructor(t){this.text=t}};
  window.SpeechRecognition=class {start(){setTimeout(()=>{this.onresult?.({results:[[{transcript:'airport'}]],resultIndex:0});this.onend?.()},10)} abort(){this.onend?.()}};
 });
 const page=await context.newPage(),errors=[]; page.on('pageerror',e=>errors.push(e.message));
 const stages=[];
 let baseline;
 async function storage(){return page.evaluate(()=>({personal:localStorage.getItem('jessy'),study:localStorage.getItem('jessy-study-v1')}))}
 async function checkPersonal(stage){
  // Do not retry a click or silently accept a missing row: distinguish early navigation from persistence.
  await page.waitForFunction(()=>typeof document.querySelector('#navPersonal')?.onclick==='function' && typeof document.querySelector('#save')?.onclick==='function',null,{timeout:30000});
  const before=await storage();
  assert.deepEqual(before,baseline,stage+': raw stored data changed before navigation');
  await page.locator('#navPersonal').click();
  try{await page.locator('#list article').filter({hasText:'A personal test sentence.'}).first().waitFor({state:'visible',timeout:10000});}
  catch(e){const state=await page.evaluate(()=>({ready:document.readyState,nav:document.querySelector('#navPersonal')?.getAttribute('aria-current'),listCount:document.querySelectorAll('#list article').length,personalListCount:document.querySelectorAll('#personalList article').length,controller:!!navigator.serviceWorker.controller,version:document.querySelector('#refreshUi')?.textContent,trail:document.querySelector('#trail')?.textContent})); console.error(stage,JSON.stringify(state), 'storageEqual',JSON.stringify(await storage())===JSON.stringify(baseline), 'pageErrors',errors);throw e}
  assert.deepEqual(await storage(),baseline,stage+': raw stored data changed after navigation');
  stages.push(stage);console.log('PASS persistence stage: '+stage);
 }
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load',timeout:120000});
 const tileCount=await page.locator('#tileNav button').count();assert.equal(tileCount,9);
 assert(await page.locator('#studyCard').isVisible());
 
 await page.locator('#tileNav button').filter({hasText:'장소'}).click();assert(await page.locator('#tileNav button').count()>1);
 await page.locator('#back').click();await page.waitForFunction(()=>document.querySelectorAll('#tileNav button').length===9);
 await page.locator('#search').fill('airport');await page.locator('#find').click();assert(await page.locator('#list article').count()>0);assert(!(await page.locator('#tileNav').isVisible()));assert(!(await page.locator('#topics').isVisible()));
 await page.locator('#playbackOptions summary').click();await page.locator('#gap').fill('0');await page.locator('#rate').selectOption('1.5');await page.locator('#loop').uncheck();
 await page.locator('#list article').first().locator('button',{hasText:'듣기'}).click();await page.waitForFunction(()=>document.querySelector('#status').textContent==='재생 완료');assert.equal(await page.evaluate(()=>_speechCalls.length),2);
 await page.locator('#list article').first().locator('button',{hasText:'듣기'}).click();await page.waitForFunction(()=>_speechCalls.length===4);
 await page.waitForFunction(()=>document.querySelector('#status').textContent==='재생 완료');
 await page.locator('#list article').first().locator('button',{hasText:'어려워요'}).click();
 await page.locator('#navReview').click();assert.equal(await page.locator('#list article').count(),1);
 await page.locator('#list article').first().locator('button',{hasText:'익혔어요'}).click();
 await page.locator('#navReview').click();assert.equal(await page.locator('#list article').count(),0);
 await page.locator('#navToday').click();assert.equal(await page.locator('#list article').count(),9);
 await page.locator('#voiceSearch').click();await page.waitForFunction(()=>document.querySelector('#search').value==='airport');assert(await page.locator('#list article').count()>0);
 await page.evaluate(()=>window._speechFail=true);
 await page.locator('#list article').first().locator('button',{hasText:'듣기'}).click();await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('음성 재생 실패'));
 await page.locator('#navPersonal').click();await page.locator('#addKo').fill('테스트 개인 문장');await page.locator('#addEn').fill('A personal test sentence.');await page.locator('#save').click();assert(await page.locator('#list article').filter({hasText:'A personal test sentence.'}).count());
 baseline=await storage();assert(JSON.parse(baseline.personal).some(r=>r[0]==='A personal test sentence.'),'saved row absent in storage');assert(baseline.study,'study records absent');
 await page.locator('#navHome').click();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:120000});
 await page.reload({waitUntil:'load'});await checkPersonal('initial reload');
 // Simulate a new PWA shell revision on the same origin after the first worker has activated.
 const oldWorker=fs.readFileSync('sw.js','utf8'),oldHtml=fs.readFileSync('index.html','utf8');
 try{
  const cacheName=oldWorker.match(/\bconst\s+CACHE\s*=\s*['"]([^'"]+)['"]/)[1];
  const updatedWorker=oldWorker.replace(cacheName,cacheName+'-test');
  assert.notEqual(updatedWorker,oldWorker);
  fs.writeFileSync('sw.js',updatedWorker);
  fs.writeFileSync('index.html',oldHtml.replace('UI 2026.12.20 · 학습 1','UI 업데이트 테스트'));
  await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();if(!r)throw Error('No service worker registration');await r.update()});
  await page.waitForFunction(()=>document.querySelector('#refreshUi')?.textContent==='UI 업데이트 테스트',null,{timeout:120000});
  await checkPersonal('worker update');
 }finally{fs.writeFileSync('sw.js',oldWorker);fs.writeFileSync('index.html',oldHtml)}
 await context.setOffline(true);await page.reload({waitUntil:'load'});assert.equal(await page.locator('#tileNav button').count(),9);await checkPersonal('offline reload');
 assert.deepEqual(stages,['initial reload','worker update','offline reload']); assert.deepEqual(errors,[]); console.log('PASS: 9 tiles, hierarchical back, search, voice mock, repeat speech mock, rate, failure, review, daily goal, personal persistence, SW controller, automatic update, offline reload; no uncaught errors');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
