// Real Chromium PWA regression, isolated loopback server and temporary browser profile.
// Requires puppeteer and a Chromium executable (set CHROME_PATH if not bundled).
// No paid services, real microphone, TTS, billing, or production requests.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const puppeteer=require('puppeteer');
const root=path.resolve(__dirname,'..');
const originalHtml=fs.readFileSync(path.join(root,'index.html'),'utf8');
const originalWorker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const oldRevision=originalWorker.match(/\bconst\s+REVISION\s*=\s*['"]([^'"]+)['"]/)?.[1];
assert.ok(oldRevision);
const nextRevision=oldRevision+'-browser-test';
const nextHtml=originalHtml.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="browser-qa-revision" content="next">');
assert.notEqual(nextHtml,originalHtml,'test must change the actual HTML shell');
let update=false;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://127.0.0.1').pathname;
 const name=pathname==='/'?'index.html':pathname.slice(1);
 if(!/^[\w.-]+$/.test(name)){res.writeHead(404);return res.end()}
 if(name==='favicon.ico'){res.writeHead(204);return res.end()}
 let body;try{body=fs.readFileSync(path.join(root,name))}catch{res.writeHead(404);return res.end()}
 if(update&&name==='sw.js')body=originalWorker.replace(oldRevision,nextRevision);
 if(update&&name==='index.html')body=nextHtml;
 res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream','Cache-Control':'no-store'});res.end(body);
});
const log=(name,data)=>console.log('PASS',name,data===undefined?'':JSON.stringify(data));
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';
 const browser=await puppeteer.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox','--disable-background-networking','--host-resolver-rules=EXCLUDE 127.0.0.1, MAP * ~NOTFOUND']});
 const errors=[],consoleErrors=[];
 try {
  const context=await browser.createBrowserContext();
  const newPage=async()=>{
   const page=await context.newPage();
   page.on('pageerror',e=>errors.push(String(e)));
   page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text())});
   await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:1});
   await page.goto(base,{waitUntil:'load',timeout:120000});
   await page.waitForFunction(()=>document.querySelectorAll('#tileNav button').length>0,{timeout:120000});
   return page;
  };
  const page=await newPage();
  await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
  await page.reload({waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{timeout:120000});
  log('real SW controller',await page.evaluate(()=>navigator.serviceWorker.controller.scriptURL));
  for(const width of [320,390,768]){
   await page.setViewport({width,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:1});
   const v=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,tiles:document.querySelectorAll('#tileNav button').length}));
   assert.equal(v.tiles,9);assert.ok(v.scroll<=v.width+1,'horizontal overflow at '+width+': '+JSON.stringify(v));
   log('home layout '+width,v);
  }
  await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const search=async(p,value)=>{
   await p.$eval('#search',(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},value);
   await p.click('#find');
   await p.waitForFunction(()=>document.querySelectorAll('#list article').length>0);
   return p.evaluate(()=>({count:document.querySelectorAll('#list article').length,tilesVisible:!!document.querySelector('#tileNav').getClientRects().length,first:document.querySelector('#list article b').textContent}));
  };
  const en=await search(page,'airport');assert.ok(!en.tilesVisible);log('English search and hidden tiles',en);
  const ko=await search(page,'공항');assert.ok(!ko.tilesVisible);log('Korean search and hidden tiles',ko);
  await page.click('#navPersonal');
  await page.$eval('#addKo',e=>e.value='격리 테스트 개인 문장');
  await page.$eval('#addEn',e=>e.value='A private synthetic QA sentence.');
  await page.click('#save');
  const personal=async p=>{await p.click('#navPersonal');await p.waitForFunction(()=>[...document.querySelectorAll('#list article b')].some(x=>x.textContent==='A private synthetic QA sentence.'))};
  await personal(page);
  await page.reload({waitUntil:'load',timeout:120000});
  await personal(page);log('personal save and reload');
  await page.setOfflineMode(true);
  await page.reload({waitUntil:'load',timeout:120000});
  await personal(page);log('offline reload and personal retention before update');
  const initialOffline=await search(page,'airport');assert.ok(initialOffline.count>0);log('offline corpus search before update',initialOffline);
  await page.setOfflineMode(false);
  console.log('STEP second client');
  const second=await newPage();
  console.log('STEP second loaded');
  await second.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await page.bringToFront();
  console.log('STEP second controlled');
  update=true;
  await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});
  console.log('SW_STATE',await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return {installing:r.installing?.state,waiting:r.waiting?.state,active:r.active?.state,caches:await caches.keys()}}));
  console.log('STEP update requested');
  await page.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting,{timeout:60000,polling:250});
  console.log('STEP update waiting');
  assert.equal(await page.$('meta[name=browser-qa-revision]'),null);
  assert.equal(await second.$('meta[name=browser-qa-revision]'),null);
  await page.waitForFunction(()=>!document.querySelector('#updateNotice').hidden);
  await page.click('#applyUpdate');
  assert.equal(await page.$('meta[name=browser-qa-revision]'),null);
  log('waiting revision does not replace either open client');
  await page.close();await second.close();
  console.log('STEP both clients closed');
  // Allow the browser to finish the activation event before opening a new controlled client.
  // An immediate re-open may attach to the old worker before its final client detaches.
  let reopened;
  for(let attempt=1;attempt<=5;attempt++){
   await new Promise(r=>setTimeout(r,1000));
   reopened=await newPage();
   if(await reopened.$('meta[name=browser-qa-revision]'))break;
   console.log('STEP reopen still on old shell',attempt);
   await reopened.close();reopened=null;
  }
  assert.ok(reopened,'updated shell must activate after all old clients close');
  await personal(reopened);log('new revision after closing both clients, personal retained');
  await reopened.setOfflineMode(true);
  await reopened.reload({waitUntil:'load',timeout:120000});
  await personal(reopened);log('offline reload and personal retention');
  const offline=await search(reopened,'airport');assert.ok(offline.count>0);log('offline corpus search',offline);
  assert.deepEqual(errors,[]);log('no uncaught page errors');
  console.log('CONSOLE_ERRORS',JSON.stringify(consoleErrors));
  await context.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
