const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const handlers={},storage=new Map(),network=[];
const scope='https://example.test/English-with-Jessy/';
let claimed=false,skipped=false,failInstall=false;
class Req {constructor(path,options={}) {this.url=new URL(path,scope).href;this.cache=options.cache;this.method='GET'}}
const workerSource=fs.readFileSync('sw.js','utf8');
const name=workerSource.match(/\bconst\s+CACHE\s*=\s*['"]([^'"]+)['"]/)[1];
assert.match(name,/^(?:jessy-40000-|jessy-ui-)/);assert.notEqual(name,'jessy-ui-old');
function key(request){return typeof request==='string'?new URL(request,scope).href:request.url}
const caches={keys:async()=>[...storage.keys()],delete:async n=>storage.delete(n),open:async n=>{if(!storage.has(n))storage.set(n,new Map());const c=storage.get(n);return {addAll:async requests=>{assert(requests.every(r=>r.cache==='reload'));if(failInstall)throw Error('missing file');for(const r of requests)c.set(key(r),'cached:'+key(r))},match:async r=>c.get(key(r))}}};
const self={registration:{scope},location:{origin:new URL(scope).origin},addEventListener:(n,fn)=>handlers[n]=fn,skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}}};
vm.runInNewContext(workerSource,{self,caches,Request:Req,URL,Response,fetch:async r=>{network.push(r);throw Error('offline')}});
async function event(n,x={}){let result;handlers[n]({...x,waitUntil:p=>result=p,respondWith:p=>result=p});return result}
(async()=>{storage.set('jessy-ui-old',new Map());storage.set('unrelated',new Map());failInstall=true;await assert.rejects(event('install'));assert(!storage.has(name));assert(!skipped);assert(storage.has('jessy-ui-old'));failInstall=false;await event('install');assert(skipped);assert(storage.get(name).size>=214);await event('activate');assert(claimed);assert(!storage.has('jessy-ui-old'));assert(storage.has('unrelated'));assert.equal(await event('fetch',{request:{url:scope,mode:'navigate',method:'GET'}}),'cached:'+scope+'index.html');assert.equal(await event('fetch',{request:new Req('./grammar-178.js')}),'cached:'+scope+'grammar-178.js');assert.equal(network.length,0);assert.equal((await event('fetch',{request:new Req('./missing.js')})).status,503);console.log('PASS: atomic cache install, failed install leaves old cache intact, activation, scoped shell/data offline, 503 fallback')})().catch(e=>{console.error(e);process.exitCode=1});
