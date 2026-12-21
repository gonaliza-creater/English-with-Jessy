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
 let page=await context.newPage();const errors=[]; page.on('pageerror',e=>errors.push(e.message));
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
 await page.locator('#navPersonal').click();await page.locator('#addKo').fill('테스트 개인 문장');await page.locator('#addEn').fill('A personal test sentence.');await page.locator('#save').click();await page.locator('#list article').filter({hasText:'A personal test sentence.'}).waitFor({state:'visible',timeout:15000});assert((await page.evaluate(()=>localStorage.getItem('jessy')))?.includes('A personal test sentence.'));
 await page.locator('#navHome').click();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:120000});
 await page.reload({waitUntil:'load'});await page.waitForFunction(()=>typeof document.querySelector('#navPersonal')?.onclick==='function');await page.locator('#navPersonal').click();await page.locator('#list article').filter({hasText:'A personal test sentence.'}).waitFor({state:'visible',timeout:15000});
 const storageSnapshot=()=>page.evaluate(()=>({personal:localStorage.getItem('jessy'),study:localStorage.getItem('jessy-study-v1'),review:localStorage.getItem('jessy-study-history-v1')}));
 const workerRevision=p=>p.evaluate(()=>new Promise((resolve,reject)=>{const worker=navigator.serviceWorker.controller;if(!worker)return reject(Error('No controlling worker'));const channel=new MessageChannel();const timeout=setTimeout(()=>{channel.port1.close();reject(Error('Worker revision response timeout'))},5000);channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data.revision)};worker.postMessage({type:'JESSY_WORKER_REVISION'},[channel.port2]);}));
 const beforeRevision=await workerRevision(page);assert.equal(beforeRevision,'g198-native-scenes-r1');
 const saved=await storageSnapshot();assert(saved.personal?.includes('A personal test sentence.'));assert(saved.study);
 // Simulate a new PWA shell revision on the same origin after the first worker has activated.
 const second=await context.newPage(); second.on('pageerror',e=>errors.push(e.message));
 await second.goto('http://127.0.0.1:8765/',{waitUntil:'load',timeout:120000});
 await second.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:120000});
 const originalLabel=await second.locator('#refreshUi').textContent();
 const oldWorker=fs.readFileSync('sw.js','utf8'),oldHtml=fs.readFileSync('index.html','utf8');
 try{
  const cacheName=oldWorker.match(/\bconst\s+REVISION\s*=\s*['"]([^'"]+)['"]/)[1];
  const updatedWorker=oldWorker.replace(cacheName,cacheName+'-test');
  assert.notEqual(updatedWorker,oldWorker);
  fs.writeFileSync('sw.js',updatedWorker);
  fs.writeFileSync('index.html',oldHtml.replace('UI 2026.12.20 · 학습 1','UI 업데이트 테스트'));
  await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();if(!r)throw Error('Missing service worker registration');await r.update()});
  await page.locator('#updateNotice').waitFor({state:'visible',timeout:120000});
  assert.notEqual(await page.locator('#refreshUi').textContent(),'UI 업데이트 테스트');
  assert.deepEqual(await storageSnapshot(),saved);
  await page.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting,null,{timeout:120000});
  await page.locator('#applyUpdate').click();
  assert.notEqual(await page.locator('#refreshUi').textContent(),'UI 업데이트 테스트');
  assert.deepEqual(await storageSnapshot(),saved);
  // Closing the old client is required; no forced takeover during study.
  await page.close();
  // Keep another controlled client open: the new worker must stay waiting.
  await second.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.waiting,null,{timeout:120000});
  assert.equal(await second.locator('#refreshUi').textContent(),originalLabel);assert.equal(await workerRevision(second),beforeRevision);
  assert.deepEqual(await second.evaluate(()=>({personal:localStorage.getItem('jessy'),study:localStorage.getItem('jessy-study-v1'),review:localStorage.getItem('jessy-study-history-v1')})),saved);
  await second.close();
  for(let tries=0;tries<10;tries++){
   await new Promise(r=>setTimeout(r,500));
   page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/',{waitUntil:'load',timeout:120000});
   if(await page.locator('#refreshUi').textContent()==='UI 업데이트 테스트')break;
   if(tries<9)await page.close();
  }
  assert.equal(await page.locator('#refreshUi').textContent(),'UI 업데이트 테스트');assert.equal(await workerRevision(page),beforeRevision+'-test');
  await page.waitForFunction(()=>typeof document.querySelector('#navPersonal')?.onclick==='function');
  assert.deepEqual(await storageSnapshot(),saved);
  await page.locator('#navPersonal').click();
  await page.locator('#list article').filter({hasText:'A personal test sentence.'}).waitFor({state:'visible',timeout:15000});
  assert.deepEqual(await storageSnapshot(),saved);
 }finally{fs.writeFileSync('sw.js',oldWorker);fs.writeFileSync('index.html',oldHtml)}
 await context.setOffline(true);await page.reload({waitUntil:'load'});assert.equal(await workerRevision(page),beforeRevision+'-test');await page.waitForFunction(()=>typeof document.querySelector('#navPersonal')?.onclick==='function');assert.equal(await page.locator('#tileNav button').count(),9);await page.locator('#navPersonal').click();await page.locator('#list article').filter({hasText:'A personal test sentence.'}).waitFor({state:'visible',timeout:15000});
 assert.deepEqual(await storageSnapshot(),saved);assert.deepEqual(errors,[]); console.log('PASS: 9 tiles, hierarchical back, search, voice mock, repeat speech mock, rate, failure, review, daily goal, personal persistence, SW controller, explicit update with two clients, raw storage preserved, offline reload; no uncaught errors');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
