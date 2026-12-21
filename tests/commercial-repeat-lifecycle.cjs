'use strict';
const fs=require('node:fs');
const path=require('node:path');
const test=async function test(html){
 const start=html.lastIndexOf("function jessyTranscriptFeedback("),end=html.indexOf("</script>",start);
 if(start<0||end<0)throw Error("repeat panel not found");
 const source=html.slice(start,end);
 let passed=[];
 function check(name,ok){if(!ok)throw Error(name);passed.push(name)}
 function setup(){
  class Node{
   constructor(tag){this.tag=tag;this.children=[];this.style={};this.attrs={};this.events={};this.hidden=false;this.textContent="";this.disabled=false}
   append(...n){this.children.push(...n)}
   before(n){nodes[n.id]=n}
   replaceChildren(){this.children=[]}
   setAttribute(k,v){this.attrs[k]=v}
   addEventListener(k,f){this.events[k]=f}
   contains(n){return this===n||this.children.some(c=>c.contains(n))}
   scrollIntoView(){}
   focus(){this.focused=true}
  }
  const nodes=Object.fromEntries(["list","studyCard","search"].map(k=>[k,new Node(k)]));
  const document=new Node("document");document.createElement=t=>new Node(t);
  const window=new Node("window");
  let pending,instances=[],timers=new Map(),seq=0,stops=0,starts=0;
  class SpeechRec{
   constructor(){this.processLocally=false;instances.push(this)}
   static available(opts){pending.opts=opts;return pending.promise}
   start(){starts++}
   abort(){this.aborted=true;this.onend?.()}
  }
  function prepare(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});pending={promise,resolve,reject}}
  prepare();
  const data=[["Could you send me a quotation?","견적서를 보내주시겠어요?","test"],["Thank you.","감사합니다.","test"]];
  new Function("document","window","$","chosen","visibleIds","data","stop","voiceRec","voiceSession","voiceReset","voiceMessage","SpeechRec","speak","token","setTimeout","clearTimeout",source)(document,window,id=>nodes[id],new Set(),[0,1],data,()=>{stops++},null,0,()=>{},()=>{},SpeechRec,async()=>true,0,fn=>{timers.set(++seq,fn);return seq},id=>timers.delete(id));
  const launch=nodes.studyCard.children[0];launch.onclick();const panel=nodes.commercialRepeat;
  const btn=prefix=>panel.children.find(n=>n.tag==="button"&&n.textContent.startsWith(prefix));
  const status=()=>panel.children.find(n=>n.attrs.role==="status")?.textContent;
  const mic=()=>btn("따라 말하기")||btn("인식 취소");
  const begin=async()=>{const promise=mic().onclick();pending.resolve("available");await promise;return instances.at(-1)};
  return {panel,launch,btn,status,mic,begin,instances,timers,document,window,prepare,get pending(){return pending},get starts(){return starts},get stops(){return stops}};
 }
 let x=setup();check("initial aria-pressed false",x.mic().attrs["aria-pressed"]==="false");
 let r=await x.begin();check("local gate and start",r.processLocally===true&&x.pending.opts.processLocally===true&&r.lang==="en-US"&&x.starts===1);
 check("active aria-pressed true",x.mic().attrs["aria-pressed"]==="true");
 r.onresult({results:[{0:{transcript:"Could you send me a quotation?"},isFinal:false}]});check("interim not evaluated",!x.status().includes("/5"));
 r.onresult({results:[{0:{transcript:"Could you send me a quotation?"},isFinal:true}]});check("final result survives synchronous abort/end",x.status().includes("5/5")&&r.aborted&&x.timers.size===0&&x.mic().attrs["aria-pressed"]==="false");
 r.onend();check("late end does not erase score",x.status().includes("5/5"));
 x=setup();r=await x.begin();check("nomatch handler exists",typeof r.onnomatch==="function");r.onnomatch();check("nomatch no score and timer cleared",x.status().includes("평가하지 않았습니다")&&!x.status().includes("/5")&&r.aborted&&x.timers.size===0);
 x=setup();r=await x.begin();r.onerror({error:"not-allowed"});check("permission error not scored",x.status().includes("마이크 권한")&&!x.status().includes("/5")&&x.timers.size===0);
 x=setup();r=await x.begin();r.onend();check("end without result",x.status().includes("인식 결과 없음")&&x.timers.size===0);
 x=setup();r=await x.begin();[...x.timers.values()][0]();check("timeout abort",x.status().includes("시간 초과")&&r.aborted&&x.timers.size===0);
 x=setup();let p=x.mic().onclick();r=x.instances[0];x.mic().onclick();x.pending.resolve("available");await p;check("cancel during availability cannot start",x.starts===0&&r.aborted&&x.status().includes("취소")&&x.timers.size===0);
 x=setup();p=x.mic().onclick();x.pending.resolve("downloadable");await p;check("no automatic download or remote fallback",x.starts===0&&x.status().includes("언어팩")&&x.timers.size===0);
 x=setup();p=x.mic().onclick();x.pending.reject(Error("permission"));await p;check("rejected availability no score",x.starts===0&&x.status().includes("시작할 수 없습니다")&&x.timers.size===0);
 x=setup();r=await x.begin();x.btn("다음 문장").onclick();r.onresult({results:[{0:{transcript:"Could you send me a quotation?"},isFinal:true}]});check("next cancels stale result",r.aborted&&x.status()===""&&x.mic().attrs["aria-pressed"]==="false");
 x=setup();r=await x.begin();await x.btn("원문 듣기").onclick();check("listen cancels microphone",r.aborted&&x.timers.size===0&&x.mic().attrs["aria-pressed"]==="false"&&x.status()==="");
 x=setup();r=await x.begin();x.window.events.pagehide();check("pagehide clears transcript UI and mic",x.panel.hidden&&x.panel.children.length===0&&r.aborted&&x.timers.size===0);
 x=setup();r=await x.begin();x.document.hidden=true;x.document.events.visibilitychange();check("background closes and aborts",x.panel.hidden&&r.aborted&&x.timers.size===0);
 x=setup();r=await x.begin();x.btn("닫기").onclick();check("close restores focus",x.panel.hidden&&x.launch.focused&&r.aborted);
 return passed;
};
test(fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8')).then(p=>console.log(p.length+' mocked lifecycle checks passed',p)).catch(e=>{console.error(e);process.exitCode=1});
