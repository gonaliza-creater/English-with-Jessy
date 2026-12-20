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
 const api={words,compare,selectedIds};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.JessyCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
