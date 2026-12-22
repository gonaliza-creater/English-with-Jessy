// Source-extracted mock tests; not browser or device QA.
const fs=require('node:fs');const path=require('node:path');
async function tests(html,sw){
 const passed=[];const ok=(x,n)=>{if(!x)throw Error(n);passed.push(n)};
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]);scripts.forEach(s=>new Function(s));new Function(sw);ok(scripts.length>0,"syntax");
 const code=html.slice(html.indexOf("/* RC19 deferred update */"),html.indexOf("/* end RC19 deferred update */"));
 function events(o={}){const f={};return Object.assign(o,{addEventListener(k,fn){(f[k]??=[]).push(fn)},emit(k){for(const fn of f[k]||[])fn()}})}
 const ui={},$=id=>ui[id]??={hidden:true,textContent:"",disabled:false};let reload=0,confirmCount=0,allow=false,calls=0,fail=false;
 const reg=events({waiting:null,installing:null,async update(){calls++;if(fail)throw Error("offline")}});
 const nav={serviceWorker:events({controller:{},register:async()=>reg})};const win=events(),doc=events({hidden:false});
 new Function("$","navigator","window","document","location","confirm",code)($,nav,win,doc,{reload(){reload++}},()=>{confirmCount++;return allow});
 for(let i=0;i<8;i++)await Promise.resolve();ok(calls===1,"initial update check");
 nav.serviceWorker.emit("controllerchange");ok(reload===0&&$("updateMessage").textContent.includes("활성화"),"controller change notice only");
 $("applyUpdate").onclick();ok(reload===0&&confirmCount===1,"manual cancel");
 allow=true;$("applyUpdate").onclick();ok(reload===1&&confirmCount===2,"explicit reload");
 reg.waiting={};await $("refreshUi").onclick();ok($("updateMessage").textContent.includes("모든 창과 탭"),"existing waiting notice");
 $("applyUpdate").onclick();ok(reload===1&&confirmCount===2,"waiting never reloads");
 reg.waiting=null;reg.installing=events({state:"installing"});reg.emit("updatefound");ok($("applyUpdate").disabled&&$("updateMessage").textContent.includes("준비 중"),"installing notice");
 $("applyUpdate").onclick();ok(reload===1,"installing never reloads");
 reg.waiting=reg.installing;reg.installing.state="installed";reg.installing.emit("statechange");ok(!$("applyUpdate").disabled&&$("updateMessage").textContent.includes("모든 창과 탭"),"installed notice");
 reg.waiting=null;reg.installing.state="redundant";reg.installing.emit("statechange");ok($("updateMessage").textContent.includes("실패"),"redundant notice");
 reg.installing=null;fail=true;await $("refreshUi").onclick();ok($("updateMessage").textContent.includes("실패")&&!$("applyUpdate").disabled,"check failure");
 fail=false;await $("refreshUi").onclick();ok($("updateMessage").textContent.includes("대기 상태가 아닙니다"),"no waiting update");
 const handlers={};let skip=0,claim=0,broken=false,added=0;const deleted=[];
 const revision=sw.match(/\bconst\s+REVISION\s*=\s*['"]([^'"]+)['"]/)?.[1];ok(!!revision,"worker revision declared");
 const scope="https://candidate.test/English/",prefix="jessy-ui-commercial:"+encodeURIComponent(scope)+":",current=prefix+revision,old=prefix+"previous-test-revision",other="jessy-ui-commercial:"+encodeURIComponent("https://candidate.test/Other/")+":rc18-scoped-cache";
 const cache={async addAll(a){added=a.length;if(broken)throw Error("install failed")}};
 const caches={async open(k){if(k!==current)throw Error("wrong cache");return cache},async keys(){return [current,old,other,"jessy-ui-commercial-legacy","production"]},async delete(k){deleted.push(k);return true}};
 const self={registration:{scope},location:{origin:"https://candidate.test"},addEventListener(k,fn){handlers[k]=fn},async skipWaiting(){skip++},clients:{async claim(){claim++}}};
 new Function("self","caches","Request","URL","fetch","Response",sw)(self,caches,class Request{constructor(path,opts){this.path=path;this.opts=opts}},class MockURL{},()=>{},class Response{});
 const event=k=>{let p;handlers[k]({waitUntil(v){p=v}});return p};
 await event("install");ok(added>180&&skip===0,"precache without skipWaiting");ok(deleted.length===0,"retain prior caches at install");
 await event("activate");ok(claim===0,"no forced claim");ok(JSON.stringify(deleted)===JSON.stringify([old]),"same-scope cleanup only");
 broken=true;let rejected=false;try{await event("install")}catch{rejected=true}ok(rejected&&deleted.at(-1)===current&&skip===0,"failed install removes new cache");
 return passed;
}
const root=path.resolve(__dirname,'..');
tests(fs.readFileSync(path.join(root,'index.html'),'utf8'),fs.readFileSync(path.join(root,'sw.js'),'utf8')).then(p=>console.log(p.length+' passed: '+p.join('; '))).catch(e=>{console.error(e);process.exitCode=1});
