// Read-only audit of the app data at the checked-out Git revision.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'), sw=read('sw.js');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim().replace(/[.!?。？！…]+$/,'').trim();
// Extract JSON constants without executing the HTML's UI code.
function jsonConstant(name){
  const m=new RegExp('const\\s+'+name+'\\s*=\\s*').exec(html);
  if(!m) throw Error('Missing constant '+name);
  const start=m.index+m[0].length;
  const stack=[]; let quoted=false, escaped=false;
  for(let i=start;i<html.length;i++){
    const c=html[i];
    if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false;continue;}
    if(c==='"'){quoted=true;continue;}
    if(c==='{'||c==='[')stack.push(c);
    else if(c==='}'||c===']'){
      const expected=c==='}'?'{':'[';
      if(stack.pop()!==expected)throw Error('Malformed '+name);
      if(!stack.length)return JSON.parse(html.slice(start,i+1));
    }
  }
  throw Error('Unclosed '+name);
}
const files=[...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(m=>m[1]);
const dataFiles=files.filter(p=>/^(travel(?:-\d+)?|greetings|lesson-references|grammar-\d+|beginner-\d+)\.js$/.test(p));
const diskFiles=fs.readdirSync(root).filter(p=>/^(travel(?:-\d+)?|greetings|lesson-references|grammar-\d+|beginner-\d+)\.js$/.test(p));
const missingScripts=diskFiles.filter(p=>!dataFiles.includes(p));
const missingCache=dataFiles.filter(p=>!sw.includes("'./"+p+"'")&&!sw.includes('"./'+p+'"'));
if(missingScripts.length||missingCache.length)throw Error(JSON.stringify({missingScripts,missingCache}));
const ctx=vm.createContext({window:{}},{codeGeneration:{strings:false,wasm:false}});
for(const file of dataFiles)vm.runInContext(read(file),ctx,{filename:file,timeout:3000});
const canonical=ctx.window.travelLessons;
const rows=ctx.window.jessyLessonViews||canonical;
const refs=ctx.window.jessyLessonReferences||[];
const canonicalKeys=new Set(canonical.map(r=>norm(r[0])));
if(canonical.length!==canonicalKeys.size||canonical.length>40000)throw Error('Canonical lesson count or uniqueness violated');
if(rows.length!==canonical.length+refs.length||new Set(rows.map(r=>norm(r[0]))).size!==canonicalKeys.size)throw Error('Lossless reference count mismatch');
for(const [pos,index,variant,ko,category] of refs){const source=canonical[index];if(!source||norm(variant??source[0])!==norm(source[0])||JSON.stringify(rows[pos])!==JSON.stringify([variant??source[0],ko,category]))throw Error('Invalid category reference at '+pos);}
if(!Array.isArray(rows)||rows.some(r=>!Array.isArray(r)||r.length!==3||r.some(v=>typeof v!=='string'||!v.trim())))throw Error('Invalid sentence rows');
const specific={...jsonConstant('sentenceGrammar'),...ctx.window.jessyGrammarExtra};
const beginner=ctx.window.jessyBeginner||{};
const rules=jsonConstant('grammarNotes').map(([name,type,pattern,meaning,example,translation])=>({name,type,re:new RegExp(pattern,'i'),meaning,example,translation}));
const levels=jsonConstant('patternLevels');
const validNote=n=>n&&['name','type','meaning','example','translation'].every(k=>typeof n[k]==='string'&&n[k].trim());
const unique=new Set(rows.map(r=>norm(r[0]))), direct=new Set(), covered=new Set(), uncovered=[], categoryCounts={}, forms={};
let directRows=0, coveredRows=0;
for(const r of rows){
  const k=norm(r[0]), appKey=k.replace(/…+$/,'').trim(), b=beginner[appKey], n=specific[appKey];
  const hasDirect=validNote(n)||validNote(b?.note);
  const matches=rules.some(n=>validNote(n)&&(n.name!=='cooldown'||r[2].includes('게임'))&&(n.name!=='fold into'||r[2].includes('요리'))&&(n.name!=='check in'||/^(여행 ·|장소 · (호텔|공항|캠핑장|구치소|교도소))|산업안전/.test(r[2]))&&n.re.test(appKey));
  if(hasDirect){direct.add(k);directRows++;}
  if(hasDirect||matches){covered.add(k);coveredRows++;}else uncovered.push(r);
  categoryCounts[r[2]]=(categoryCounts[r[2]]||0)+1;
  if(b&&Array.isArray(b.ref)&&b.ref.every((v,j)=>v===r[j]))(forms[b.form]??=new Set()).add(k);
}
const patternMatch=(k,p)=>k===p||k.startsWith(p+' ')||k.startsWith(p+',');
const patternUnion=new Set();
const patterns=levels.map(([level,prefixes])=>{
  const set=new Set();
  const details=prefixes.map(p=>{
    const prefix=norm(p); let count=0;
    for(const k of unique)if(patternMatch(k,prefix)){count++;set.add(k);patternUnion.add(k);}
    return {pattern:p,unique:count};
  });
  return {level,patterns:details.length,unique:set.size,details};
});
const rel=rows.filter(r=>/소개팅|썸|호감|고백|데이트|연인|장거리 연애|기념일|청혼|이별|재회|이성관계/.test(r[2]));
const missingUnique=[...new Map(uncovered.filter(r=>!covered.has(norm(r[0]))).map(r=>[norm(r[0]),r])).values()];
const missingDirect=[...new Map(rows.filter(r=>!direct.has(norm(r[0]))).map(r=>[norm(r[0]),r])).values()];
const summary={head:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),dataFiles:dataFiles.length,basicFiles:dataFiles.filter(p=>/^(travel|greetings)/.test(p)).length,grammarFiles:dataFiles.filter(p=>p.startsWith('grammar-')).length,beginnerFiles:dataFiles.filter(p=>p.startsWith('beginner-')).length,canonicalRows:canonical.length,referenceCount:refs.length,rows:rows.length,unique:unique.size,duplicates:rows.length-unique.size,categoryCount:Object.keys(categoryCounts).length,relationshipUnique:new Set(rel.map(r=>norm(r[0]))).size,occupationRows:rows.filter(r=>r[2].startsWith('직업별')).length,directUnique:direct.size,directRows,coveredUnique:covered.size,coveredRows,uncoveredRows:rows.length-coveredRows,uncoveredUnique:missingUnique.length,withoutDirectUnique:missingDirect.length,coveragePct:Number((100*covered.size/unique.size).toFixed(2)),beginner:Object.fromEntries(Object.entries(forms).map(([k,v])=>[k,v.size])),patternCount:patterns.reduce((n,p)=>n+p.patterns,0),patternUnique:patternUnion.size,levels:patterns.map(({details,...p})=>p),missingScripts,missingCache};
if(summary.withoutDirectUnique!==0)throw Error('Missing direct grammar explanations: '+summary.withoutDirectUnique);
console.log(JSON.stringify(summary,null,2));
console.log('First 30 unique rows without any matching note:\n'+JSON.stringify(missingUnique.slice(0,30),null,2));
fs.writeFileSync('jessy-audit.json',JSON.stringify({summary,categoryCounts,patterns,missingUnique,missingDirect},null,2));
// Coverage here is structural, not a judgment of explanation quality.
