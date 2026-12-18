import assert from 'node:assert/strict';
const base = new URL(process.argv[2] || 'https://gonaliza-creater.github.io/English-with-Jessy/');
assert.equal(base.protocol, 'https:');
assert.ok(base.pathname.endsWith('/'));
async function get(path, method='GET') {
  const u=new URL(path,base);
  assert.equal(u.origin,base.origin);
  assert.ok(u.pathname.startsWith(base.pathname));
  const r=await fetch(u,{method,cache:'no-store',signal:AbortSignal.timeout(30000)});
  assert.ok(r.ok, u+' HTTP '+r.status);
  assert.ok(new URL(r.url).pathname.startsWith(base.pathname), 'redirect outside app');
  return r;
}
const html=await (await get('')).text();
const manifestLink=html.match(/<link\b[^>]*rel=["']manifest["'][^>]*href=["']([^"']+)["']/i);
assert.ok(manifestLink,'manifest link');
assert.match(html, /<meta\b[^>]*name=["']viewport["']/i);
const manifestResponse=await get(manifestLink[1]);
assert.match(manifestResponse.headers.get('content-type')||'',/json/);
const manifest=await manifestResponse.json();
assert.ok(manifest.name||manifest.short_name);
assert.equal(manifest.display,'standalone');
assert.notEqual(manifest.prefer_related_applications,true);
assert.ok(manifest.start_url);
const manifestURL=new URL(manifestLink[1],base);
const start=new URL(manifest.start_url,manifestURL);
assert.equal(start.origin,base.origin);
assert.ok(start.pathname.startsWith(base.pathname));
await get(start.href,'HEAD');
for(const size of [192,512]){
  const icon=manifest.icons.find(i=>i.sizes.split(/\s+/).includes(size+'x'+size)&&i.type==='image/png');
  assert.ok(icon,'missing PNG '+size);
  const r=await get(new URL(icon.src,manifestURL).href);
  assert.match(r.headers.get('content-type')||'',/image\/png/);
  const b=Buffer.from(await r.arrayBuffer());
  assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(b.readUInt32BE(16),size);assert.equal(b.readUInt32BE(20),size);
}
const sw=await (await get('sw.js')).text();
assert.match(sw,/addEventListener\(['"]install['"]/);
assert.match(sw,/addEventListener\(['"]fetch['"]/);
const assets=[...new Set([...sw.matchAll(/['"](\.\/[^'"]*)['"]/g)].map(m=>m[1]).filter(p=>!p.includes('*')))];
const scripts=[...html.matchAll(/<script\b[^>]*src=["']([^"']+)["']/gi)].map(m=>new URL(m[1],base).href);
const cached=new Set(assets.map(p=>new URL(p,base).href));
const missing=scripts.filter(p=>!cached.has(p));
assert.deepEqual(missing,[],'scripts absent from SW precache');
let count=0;
for(let i=0;i<assets.length;i+=8){
  await Promise.all(assets.slice(i,i+8).map(async p=>{await get(p,'HEAD');count++;}));
}
console.log(JSON.stringify({base:base.href,manifest:manifest.name,icons:[192,512],display:manifest.display,precacheHttpChecks:count,scriptCoverage:scripts.length,cache:sw.match(/CACHE\s*=\s*['"]([^'"]+)/)?.[1],result:'PASS_STATIC_HTTP_ONLY'}));
