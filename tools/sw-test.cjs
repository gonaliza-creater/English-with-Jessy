const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const handlers={},storage=new Map(),network=[];
const scope='https://example.test/English-with-Jessy/';
let claimed=false,skipped=false,failInstall=false;
class Req {constructor(path,options={}) {this.url=new URL(path,scope).href;this.cache=options.cache;this.method='GET'}}
const workerSource=fs.readFileSync('sw.js','utf8');
const revision=workerSource.match(/\bconst\s+REVISION\s*=\s*['"]([^'"]+)['"]/)?.[1];
assert.ok(revision,'worker declares a revision');
const prefix='jessy-ui-commercial:'+encodeURIComponent(scope)+':';
const name=prefix+revision,old=prefix+'previous-test-revision',other='jessy-ui-commercial:'+encodeURIComponent('https://example.test/Other/')+':previous';
assert.notEqual(name,old);
function key(request){return typeof request==='string'?new URL(request,scope).href:request.url}
const caches={keys:async()=>[...storage.keys()],delete:async n=>storage.delete(n),open:async n=>{if(!storage.has(n))storage.set(n,new Map());const c=storage.get(n);return {addAll:async requests=>{assert(requests.every(r=>r.cache==='reload'));if(failInstall)throw Error('missing file');for(const r of requests)c.set(key(r),'cached:'+key(r))},match:async r=>c.get(key(r))}}};
const self={registration:{scope},location:{origin:new URL(scope).origin},addEventListener:(n,fn)=>handlers[n]=fn,skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}}};
vm.runInNewContext(workerSource,{self,caches,Request:Req,URL,Response,fetch:async r=>{network.push(r);throw Error('offline')}});
async function event(n,x={}){let result;handlers[n]({...x,waitUntil:p=>result=p,respondWith:p=>result=p});return result}
(async()=>{
 storage.set(old,new Map());storage.set(other,new Map());storage.set('jessy-ui-old',new Map());storage.set('unrelated',new Map());
 failInstall=true;await assert.rejects(event('install'));assert(!storage.has(name));assert(!skipped);assert(storage.has(old));assert(storage.has(other));
 failInstall=false;await event('install');assert(!skipped,'do not skip the waiting lifecycle');assert(storage.has(old),'retain active revision during install');assert(storage.get(name).size>=214);
 await event('activate');assert(!claimed,'do not force claim uncontrolled pages');assert(!storage.has(old));assert(storage.has(other));assert(storage.has('jessy-ui-old'));assert(storage.has('unrelated'));
 assert.equal(await event('fetch',{request:{url:scope,mode:'navigate',method:'GET'}}),'cached:'+scope+'index.html');
 assert.equal(await event('fetch',{request:new Req('./grammar-205.js')}),'cached:'+scope+'grammar-205.js');
 assert.equal(network.length,0);
 assert.equal(await event('fetch',{request:{url:'https://example.test/Other/index.html',mode:'navigate',method:'GET'}}),undefined,'other scope not intercepted');
 assert.equal(await event('fetch',{request:{url:scope+'index.html',method:'POST'}}),undefined,'non-GET not intercepted');
 assert.equal((await event('fetch',{request:new Req('./missing.js')})).status,503);
 console.log('PASS: failed install preserves active revision, deferred activation, scoped cleanup, shell/data offline, cross-scope bypass, non-GET bypass, 503 fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
