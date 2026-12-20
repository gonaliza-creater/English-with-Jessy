const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{performance}=require('node:perf_hooks');
const {compare}=require('./jessy-core.js');
assert.deepEqual(compare('I am here.','I am here','en-US'),{score:100,level:5});
assert.deepEqual(compare('I am here','I am','en-US'),{score:67,level:3});
assert.equal(compare('Hello','', 'en-US'),null);
assert.equal(compare('Hello','Goodbye','en-US').score,0);
assert.equal(compare('你好世界','你好世界','zh-CN').score,100);
assert.deepEqual(require('./jessy-core.js').selectedIds([8,2,7,3],new Set([3,8,12])),[8,3]);
const html=fs.readFileSync('index.html','utf8'), baseline=require('node:child_process').execSync('git show dcfaa02bcc118b692269d9951021c4ea65d81446:index.html',{maxBuffer:3e6}).toString();
const refs=s=>[...s.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(refs(html).filter(x=>!x.startsWith('jessy-')),refs(baseline));
for(const f of refs(baseline))assert.equal(require('node:child_process').execFileSync('git',['hash-object',f]).toString().trim(),require('node:child_process').execFileSync('git',['rev-parse','dcfaa02bcc118b692269d9951021c4ea65d81446:'+f]).toString().trim(),f);
const ctx=vm.createContext({window:{},console});for(const f of refs(baseline).filter(f=>!f.startsWith('grammar-')))vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const main=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const start=main.indexOf('const patternLevels='),end=main.indexOf('const PERSONAL_CATEGORY=');
vm.runInContext(main.slice(start,end),ctx);
const result=vm.runInContext(`(()=>{const rows=window.travelLessons||[];const t0=performance.now();const old=rows.map(r=>patternDefs.filter(p=>patternMatch(r,p.prefix)).map(p=>p.label).join('|'));const t1=performance.now();const next=rows.map(r=>indexedPatterns(r).map(p=>p.label).join('|'));const t2=performance.now();return {rows:rows.length,identical:old.every((v,i)=>v===next[i]),originalMs:Math.round(t1-t0),indexedMs:Math.round(t2-t1)}})()`,Object.assign(ctx,{performance}));
assert.ok(result.rows>0);assert.ok(result.identical);
const sw=fs.readFileSync('sw.js','utf8');for(const f of refs(html))assert.ok(sw.includes("'./"+f+"'"),f);
console.log(JSON.stringify(result));console.log('All unit/data/cache manifest checks passed.');
(async()=>{
 const ux=fs.readFileSync('jessy-ux.js','utf8');
 const playback=ux.slice(ux.indexOf('run=async function'),ux.indexOf("$('play').onclick=()=>run"));
 const calls=[], status={textContent:''}, order={value:'en'}, repeat={value:'3'};
 const els={gap:{value:0},r0:{classList:{add(){}}},r1:{classList:{add(){}}}};
 const context={voiceRec:null,token:0,running:false,data:[['One','하나'],['Two','둘'],['Unselected','제외']],status,order,repeat,run:null,
   $:id=>els[id],document:{querySelectorAll:()=>[]},stop(){context.token++;context.running=false;status.textContent='정지'},updateActions(){},startMusic(){},speak:async(t)=>{calls.push(t);return true},setTimeout:f=>f()};
 vm.runInNewContext(playback,context);
 await context.run([0,1],true);
 assert.deepEqual(calls,['One','Two','One','Two','One','Two']);
 assert.equal(status.textContent,'재생 완료');
 calls.length=0;context.repeat.value='0';context.speak=async t=>{calls.push(t);if(calls.length===3)context.stop();return true};
 await context.run([0,1],true);
 assert.deepEqual(calls,['One','Two','One']);assert.equal(context.running,false);
 calls.length=0;context.speak=async t=>{calls.push(t);return false};
 await context.run([0,1],true);
 assert.deepEqual(calls,['One']);assert.match(status.textContent,/재생하지 못했습니다/);
 console.log('Mock playback: 2 selected x 3 cycles, infinite stop, speech error passed');

 const review=ux.slice(ux.indexOf('function review('),ux.indexOf('function enhanceCards('));
 function element(){return {children:[],textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},replaceChildren(){this.children=[];this.textContent=''},append(...items){this.children.push(...items)}}}
 let instance;
 class Rec{constructor(){instance=this}start(){}abort(){}}
 const rc={activeRec:null,recSerial:0,voiceRec:null,SpeechRec:Rec,stop(){},abortReview(){rc.recSerial++;rc.activeRec=null},make:(tag,props,text)=>Object.assign(element(),props,{textContent:text}),JessyCore:require('./jessy-core.js')};
 vm.createContext(rc);vm.runInContext(review,rc);
 const button=element(),result=element();
 rc.review(['I am here','나는 여기 있어'],button,result);
 assert.equal(instance.lang,'en-US');assert.equal(button.getAttribute('aria-pressed'),'true');
 instance.onresult({resultIndex:0,results:[[{transcript:'I am here'}]]});instance.onend();
 assert.equal(result.children[0].textContent,'100점 · 5/5 단계');assert.equal(button.getAttribute('aria-pressed'),'false');
 rc.review(['I am here','나는 여기 있어'],button,result);instance.onerror({error:'not-allowed'});
 assert.match(result.textContent,/마이크 권한/);
 assert.equal(button.getAttribute('aria-pressed'),'false');
 console.log('Mock recognition: matching score, permission denial and button reset passed');
})().catch(e=>{console.error(e);process.exitCode=1});
