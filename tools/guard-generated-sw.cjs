// Test-branch-only build guard. Run after generating sw.js, before deployment. Never overwrites input.
function guard(s){
 const rules=[
 ["k.startsWith('jessy-')","k.startsWith('jessy-40000-')"],
 ["new URL(e.request.url).origin===self.location.origin","new URL(e.request.url).origin===new URL(self.registration.scope).origin&&new URL(e.request.url).pathname.startsWith(new URL(self.registration.scope).pathname)"],
 ["catch(()=>caches.match(e.request))","catch(()=>caches.open(CACHE).then(c=>c.match(e.request)))"]
 ];
 if(!/const CACHE=['"]jessy-40000-/.test(s))throw Error("unexpected cache namespace");
 let out=s;
 const count=(str,part)=>str.split(part).length-1;
 for(const [before,after] of rules){
  if(count(out,before)===0&&count(out,after)===1)continue;
  if(count(out,before)!==1||count(out,after)!==0)throw Error("unexpected source shape: "+before);
  out=out.replace(before,after);
 }
 const assets=t=>t.match(/c\.addAll\((\[[^\]]+\])\)/)?.[1];
 if(!assets(s)||assets(s)!==assets(out))throw Error("precache list changed");
 new Function(out);
 return out;
}
module.exports=guard;
if(require.main===module){const fs=require('node:fs'),path=require('node:path');const [input,output]=process.argv.slice(2);if(!input||!output||path.resolve(input)===path.resolve(output))throw Error('Usage: node guard-generated-sw.cjs INPUT OUTPUT (distinct paths)');fs.writeFileSync(output,guard(fs.readFileSync(input,'utf8')),{flag:'wx'});console.log('Cache-isolation candidate generated; input preserved');}
