// Run after every corpus expansion, before committing sw.js.
// No data files or localStorage changes. Fail closed if the generator changes.
const fs=require('node:fs');
const path=require('node:path');
const file=process.argv.slice(2).find(a=>a!=='--check')||path.join(__dirname,'..','sw.js');
const old1="k.startsWith('jessy-')",new1="k.startsWith('jessy-40000-')",old2="new URL(e.request.url).origin===self.location.origin",new2="new URL(e.request.url).origin===new URL(self.registration.scope).origin&&new URL(e.request.url).pathname.startsWith(new URL(self.registration.scope).pathname)";
const patch=(s)=>{if(s.includes(old1))s=s.replace(old1,new1);if(s.includes(old2))s=s.replace(old2,new2);if(s.includes(old1)||s.includes(old2)||!s.includes(new1)||!s.includes(new2))throw Error("Unrecognized SW; review required");return s};
const original=fs.readFileSync(file,'utf8');const updated=patch(original);if(process.argv.includes('--check')&&original!==updated){console.error('Unsafe generated SW: run guard first');process.exit(1)}
if(original!==updated)fs.writeFileSync(file,updated);console.log('English service-worker cache and scope guard passed');
