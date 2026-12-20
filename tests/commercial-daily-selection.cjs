// Run: node tests/commercial-daily-selection.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
let checked=0;
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)){
 if(m[1].trim()){new vm.Script(m[1]);checked++}
}
assert(checked>0);
const start=html.indexOf('function selectDailyRows('),end=html.indexOf('function openStudy(mode)');
assert(start>=0&&end>start);
const select=vm.runInNewContext(html.slice(start,end)+'\nselectDailyRows');
const rows=[];
for(let g=0;g<8;g++)for(let i=0;i<35;i++)rows.push(['I like item '+i+'.','뜻','G'+g+' · sub']);
rows.push(['My personal.','개인','G9']);
const opts={day:'2026-12-20',items:{},limit:10,isPersonal:r=>r[0]==='My personal.',isBeginner:()=>false};
const a=select(rows,opts);
assert.equal(a.length,10);assert.equal(new Set(a.map(r=>r[2])).size,8);
assert.equal(JSON.stringify(a),JSON.stringify(select(rows,opts)));
assert.notEqual(JSON.stringify(a),JSON.stringify(select(rows,{...opts,day:'2026-12-21'})));
const id=JSON.stringify([a[0][0],a[0][2]]);
const b=select(rows,{...opts,items:{[id]:{day:opts.day}},limit:9});
assert.equal(b.length,9);
assert(!b.some(r=>JSON.stringify([r[0],r[2]])===id));
assert(!b.some(r=>r[0]==='My personal.'));
assert.equal(select(rows,{...opts,limit:0}).length,0);
const c=select([...rows,rows[0]],opts);
assert.equal(new Set(c.map(r=>JSON.stringify([r[0],r[2]]))).size,c.length);
console.log('PASS: inline scripts syntax; daily count, diversity, date rotation, completed/personal exclusion, zero, dedup');
