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
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'load',timeout:120000});
 const tileCount=await page.locator('#tileNav button').count();assert.equal(tileCount,9);
 const visuals=await page.evaluate(()=>{
  const rows=[];for(const parent of [document.querySelector('#topics'),...document.querySelectorAll('#topics details')]){
   const labels=[...parent.children].filter(n=>['DETAILS','BUTTON'].includes(n.tagName)).map(n=>n.tagName==='DETAILS'?n.querySelector(':scope > summary').textContent:n.textContent);
   if(parent.id==='topics')labels.push('나만의 영어 문장');
   const used=new Set(),ids=labels.map(label=>categoryVisual(label,used).key);
   rows.push({count:ids.length,unique:new Set(ids).size});
  }return rows;
 });
 assert(visuals.length>10);assert(visuals.every(x=>x.count===x.unique));
 const ids=await page.locator('#tileNav button').evaluateAll(nodes=>nodes.map(n=>n.dataset.visualId));assert.equal(new Set(ids).size,9);
 assert.equal(await page.getByRole('button',{name:'직업별 영어',exact:true}).getAttribute('data-visual-id'),'extra:0');
 assert.equal(await page.getByRole('button',{name:'비즈니스',exact:true}).getAttribute('data-visual-id'),'classic:24');
 assert(await page.evaluate(async()=>{const im=new Image();im.src='jessy-category-scenes-extra.webp';try{await im.decode();return im.naturalWidth>0&&im.naturalHeight>0}catch{return false}}));
 console.log('PASS: '+visuals.length+' category screens, distinct visual IDs and occupational hard-hat thumbnail');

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
 await page.locator('#navHome').click();
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:120000});
 await page.reload({waitUntil:'load'});await page.locator('#navPersonal').click();assert(await page.locator('#list article').filter({hasText:'A personal test sentence.'}).count());
 const storedBeforeUpdate=await page.evaluate(()=>[localStorage.getItem('jessy'),localStorage.getItem('jessy-study-v1')]);
 assert(storedBeforeUpdate.every(Boolean));
 // Simulate a new PWA shell revision on the same origin after the first worker has activated.
 const oldWorker=fs.readFileSync('sw.js','utf8'),oldHtml=fs.readFileSync('index.html','utf8');
 try{
  const cacheName=oldWorker.match(/\bconst\s+CACHE\s*=\s*['"]([^'"]+)['"]/)[1];
  const updatedWorker=oldWorker.replace(cacheName,cacheName+'-test');
  assert.notEqual(updatedWorker,oldWorker);
  fs.writeFileSync('sw.js',updatedWorker);
  fs.writeFileSync('index.html',oldHtml.replace('UI 2026.12.22 · 이미지','UI 업데이트 테스트'));
  await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()}).catch(()=>{});
  // The shell label is parsed before the deferred startup work and click handlers are ready.
  // Wait for the new document's actual application initialization, not just its markup.
  await page.waitForFunction(()=>document.readyState==='complete'&&document.querySelector('#refreshUi')?.textContent==='UI 업데이트 테스트'&&typeof document.querySelector('#navPersonal')?.onclick==='function'&&document.querySelectorAll('#tileNav button').length===9,null,{timeout:120000});
  assert.deepEqual(await page.evaluate(()=>[localStorage.getItem('jessy'),localStorage.getItem('jessy-study-v1')]),storedBeforeUpdate);
  const savedAfterUpdate=await page.evaluate(()=>JSON.parse(localStorage.getItem('jessy')||'[]'));
  assert(savedAfterUpdate.some(r=>r[0]==='A personal test sentence.'&&r[1]==='테스트 개인 문장'),'Personal row must remain in localStorage after the worker update');
  await page.locator('#navPersonal').click();
  await page.locator('#list article').filter({hasText:'A personal test sentence.'}).waitFor({state:'visible',timeout:15000});
  assert(await page.locator('#list article').filter({hasText:'A personal test sentence.'}).count(),'Saved personal row must also render after initialization');
 }finally{fs.writeFileSync('sw.js',oldWorker);fs.writeFileSync('index.html',oldHtml)}
 await context.setOffline(true);await page.reload({waitUntil:'load'});assert.equal(await page.locator('#tileNav button').count(),9);await page.locator('#navPersonal').click();assert(await page.locator('#list article').filter({hasText:'A personal test sentence.'}).count());
 assert.deepEqual(errors,[]); console.log('PASS: 9 tiles, hierarchical back, search, voice mock, repeat speech mock, rate, failure, review, daily goal, personal persistence, SW controller, automatic update, offline reload; no uncaught errors');
 await require('./check-repeat.cjs')(page);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
