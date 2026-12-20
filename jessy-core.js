/* Language-neutral helpers; no DOM, speech API or storage dependency. */
(function(root){
 'use strict';
 const normalize=(s,locale)=>String(s).normalize('NFKC').toLocaleLowerCase(locale).replace(/[‘’]/g,"'").replace(/[\p{P}\p{S}]/gu,' ').trim();
 function words(text,locale='en-US'){
   const n=normalize(text,locale);
   if(!n)return [];
   if(typeof Intl.Segmenter==='function')return Array.from(new Intl.Segmenter(locale,{granularity:'word'}).segment(n)).filter(x=>x.isWordLike).map(x=>x.segment);
   return n.split(/\s+/).filter(Boolean);
 }
 function compare(expected,heard,locale='en-US'){
   const a=words(expected,locale),b=words(heard,locale);
   if(!a.length||!b.length)return null;
   let prev=Array.from({length:b.length+1},(_,i)=>i);
   for(let i=1;i<=a.length;i++){let cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}
   const score=Math.max(0,Math.round(100*(1-prev[b.length]/Math.max(a.length,b.length))));
   return {score,level:score>=90?5:score>=75?4:score>=55?3:score>=30?2:1};
 }
 const selectedIds=(visible,chosen)=>visible.filter(i=>chosen.has(i));
 const studyKey=r=>JSON.stringify(r.slice(0,3));
 function studyIds(rows,tab,saved,history){
   const matches=[];
   for(let i=0;i<rows.length;i++){
     const key=studyKey(rows[i]),h=history[key];
     if(tab==='saved'?Object.hasOwn(saved,key):!!h)matches.push({i,at:tab==='saved'?saved[key]:h.lastAt,weak:tab==='review'&&typeof h?.lastScore==='number'&&h.lastScore<75});
   }
   return matches.sort((a,b)=>Number(b.weak)-Number(a.weak)||b.at-a.at||a.i-b.i).map(x=>x.i);
 }
 function studyRecord(history,row,kind,score,now=Date.now()){
   const key=studyKey(row),old=history[key]||{listens:0,reviews:0};
   const next={...old,lastAt:now,listens:old.listens+(kind==='listen'?1:0),reviews:old.reviews+(kind==='review'?1:0)};
   if(kind==='review')next.lastScore=score;
   history[key]=next;return next;
 }
 const api={words,compare,selectedIds,studyKey,studyIds,studyRecord};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.JessyCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
