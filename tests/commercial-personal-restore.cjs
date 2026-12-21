// node tests/commercial-personal-restore.cjs
function runPersonalRestoreTests(html){
 let count=0;const assert=(v,m)=>{if(!v)throw Error(m);count++;};
 const a=html.indexOf('const defaultSamples='),b=html.indexOf('const studyKey=',a),p=html.indexOf('function persist(next)'),q=html.indexOf('function deletePersonal',p);
 const baseLine='const baseKeys=new Set([...baseLessons,...defaultSamples].map(r=>JSON.stringify(r)));';
 if([a,b,p,q].some(i=>i<0)||!html.includes(baseLine))throw Error('missing source');
 function session(raw,options={}){
  let value=raw,writes=0,fail=false;
  const storage={getItem(){if(options.readFail)throw Error('denied');return value;},setItem(k,v){if(fail)throw Error('quota');writes++;value=v;}};
  const api=new Function('localStorage',html.slice(a,b)+'const baseLessons=[];'+baseLine+'const isPersonal=r=>!baseKeys.has(JSON.stringify(r));const msg=()=>{},stop=()=>{},chosen=new Set(),render=()=>{},renderPersonal=()=>{};'+html.slice(p,q)+'return {defaults:defaultSamples,rows:()=>data,personal:()=>data.filter(isPersonal),blocked:()=>personalSnapshot.blocked,persist};')(storage);
  return {...api,raw:()=>value,writes:()=>writes,external:v=>value=v,fail:()=>fail=true};
 }
 const custom=['My test sentence.','테스트 문장입니다.','나만의 영어'];let s=session(null);
 assert(s.defaults.length===7,'seven examples');
 assert(s.rows().length===7&&s.personal().length===0,'fresh defaults');
 s=session('[]');assert(s.rows().length===7&&s.writes()===0,'empty legacy recovery');
 s=session(JSON.stringify([custom]));assert(s.rows().length===8&&s.personal().length===1,'legacy personal + defaults');
 assert(s.persist(s.rows())&&JSON.stringify(JSON.parse(s.raw()))===JSON.stringify([custom]),'only personal stored');
 assert(session(s.raw()).rows().length===8,'reload');
 const sample=s.defaults[0];s=session(JSON.stringify([sample,custom]));assert(s.rows().length===8&&s.personal().length===1,'legacy exact sample');
 s=session(JSON.stringify([[sample[0],'다른 한국어 번역',sample[2]],custom]));assert(s.rows().length===9&&s.personal().length===2,'distinct translation');
 s=session(JSON.stringify([custom,custom]));assert(s.personal().length===2,'duplicates retained');
 assert(s.persist(s.rows())&&JSON.parse(s.raw()).length===2,'duplicate save');
 s=session('{bad');assert(s.blocked()&&s.rows().length===7&&!s.persist([...s.rows(),custom])&&s.raw()==='{bad'&&s.writes()===0,'malformed protected');
 s=session(JSON.stringify([custom,42]));assert(s.blocked()&&s.personal().length===1&&!s.persist(s.rows())&&s.writes()===0,'mixed invalid protected');
 s=session('null');assert(s.blocked()&&!s.persist(s.rows()),'invalid null');
 s=session(null,{readFail:true});assert(s.blocked()&&!s.persist(s.rows()),'read failure');
 s=session('[]');s.external(JSON.stringify([custom]));assert(!s.persist(s.rows())&&s.writes()===0&&JSON.parse(s.raw()).length===1,'stale tab');
 s=session('[]');s.fail();assert(!s.persist([...s.rows(),custom])&&s.rows().length===7&&s.raw()==='[]','quota failure');
 s=session('[]');assert(s.persist([...s.rows(),custom])&&s.persist(s.rows().filter(r=>r!==custom))&&s.raw()==='[]','save then delete');
 return count;
}
if(typeof module!=='undefined'){module.exports=runPersonalRestoreTests;if(require.main===module){const fs=require('node:fs');console.log(runPersonalRestoreTests(fs.readFileSync('index.html','utf8'))+' personal restore assertions passed');}}
