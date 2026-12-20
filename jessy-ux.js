/* Jessy UX layer; the original content, keys, settings and navigation remain intact. */
(function(){
'use strict';
const make=(tag,props={},text='')=>{const el=document.createElement(tag);Object.assign(el,props);el.textContent=text;return el};
const options=make('details',{id:'j-options'});options.append(make('summary',{},'학습 설정 · 속도 · 반복 · 음악'));const settings=make('div');options.append(settings);
const actions=make('div',{id:'j-actions'});actions.setAttribute('aria-label','재생 제어');
const countEl=$('count'),status=$('status');
countEl.setAttribute('role','status');countEl.setAttribute('aria-live','polite');
$('search').setAttribute('aria-label','영어 또는 한국어 검색');$('order').setAttribute('aria-label','재생 언어 순서');
$('allVisible').textContent='검색·목록 전체 선택';$('selected').textContent='▶ 선택 재생';$('stop').textContent='■ 정지';
$('musicSettings').before(options);
const order=$('order'),rate=$('rate').parentElement,gap=$('gap').parentElement,loop=$('loop').parentElement;
settings.append(order,rate,gap,loop,$('allVisible'),$('clearChosen'),$('musicSettings'));
$('list').before(actions);actions.append(countEl,$('play'),$('selected'),$('stop'),status);
const privacy=make('p',{id:'j-privacy'},'따라하기는 음성 인식 서비스에 음성을 전송할 수 있습니다. 문장 일치도를 평가하며 발음·억양 자체를 측정하지 않습니다.');actions.after(privacy);
const hide=make('button',{type:'button'},'한국어 뜻 숨기기');hide.setAttribute('aria-pressed','false');settings.prepend(hide);
let hideMeaning=false;
hide.onclick=()=>{hideMeaning=!hideMeaning;hide.textContent=hideMeaning?'한국어 뜻 보기':'한국어 뜻 숨기기';hide.setAttribute('aria-pressed',String(hideMeaning));document.querySelectorAll('.j-meaning').forEach(p=>p.hidden=hideMeaning)};
const repeat=make('select',{id:'j-repeat'});repeat.setAttribute('aria-label','반복 횟수');
for(const [v,t] of [['1','1회'],['3','3회'],['5','5회'],['0','무한']])repeat.add(new Option(t,v));
repeat.value=$('loop').checked?'0':'1';loop.hidden=true;settings.append(repeat);repeat.onchange=()=>{$('loop').checked=repeat.value==='0'};
let activeRec=null, recSerial=0, running=false, pendingSpeech=null;
function abortReview(){recSerial++;if(activeRec){try{activeRec.abort()}catch{}activeRec=null}document.querySelectorAll('.j-review[aria-pressed=true]').forEach(b=>{b.setAttribute('aria-pressed','false');b.textContent='따라하기';const result=b.closest('article')?.querySelector('.j-score');if(result&&!result.hidden)result.textContent='따라하기 취소됨'})}
const nativeStop=stop;
stop=function(){abortReview();if(pendingSpeech){pendingSpeech(false);pendingSpeech=null}running=false;nativeStop();stopMusic();updateActions()};
function updateActions(){actions.hidden=!visibleIds.length&&!running;privacy.hidden=!visibleIds.length;$('play').disabled=!visibleIds.length;$('selected').disabled=!chosen.size;$('stop').disabled=!running}
const originalCount=count;count=function(){originalCount();updateActions()};
speak=function(t,l,k){return new Promise(resolve=>{
 if(k!==token||!window.speechSynthesis||!window.SpeechSynthesisUtterance){resolve(false);return}
 let done=false,timer;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(pendingSpeech===finish)pendingSpeech=null;if(k===token){musicSpeaking=false;musicLevel()}resolve(ok)};
 pendingSpeech=finish;const u=new SpeechSynthesisUtterance(t);u.lang=l;u.rate=Number($('rate').value)||1;u.onend=()=>finish(true);u.onerror=()=>finish(false);musicSpeaking=true;musicLevel();timer=setTimeout(()=>{speechSynthesis.cancel();finish(false)},Math.max(10000,t.length*400));try{speechSynthesis.speak(u)}catch{finish(false)}
})};
run=async function(ids,repeating){
 if(voiceRec){voiceSession++;try{voiceRec.abort()}catch{}voiceReset();stopMusic()}stop();const k=token;const rows=ids.map(i=>({i,r:data[i]})).filter(x=>x.r);if(!rows.length)return;
 running=true;updateActions();startMusic();const rounds=repeating?Number(repeat.value):1;let round=0;
 do{round++;for(const [n,{i,r}] of rows.entries()){
  if(k!==token)return;document.querySelectorAll('.active').forEach(e=>e.classList.remove('active'));$('r'+i)?.classList.add('active');
  status.textContent=(rounds?round+'/'+rounds:round+'회차')+' · '+(n+1)+'/'+rows.length+' · '+r[0];
  const o=order.value,seq=o==='both'?[[r[1],'ko-KR'],[r[0],'en-US']]:o==='reverse'?[[r[0],'en-US'],[r[1],'ko-KR']]:o==='en'?[[r[0],'en-US']]:[[r[1],'ko-KR']];
  for(const [t,l] of seq){const ok=await speak(t,l,k);if(k!==token)return;if(!ok){stop();status.textContent='음성을 재생하지 못했습니다. 기기 음성 설정을 확인해 주세요.';return}await new Promise(r=>setTimeout(r,Math.max(0,Math.min(30,Number($('gap').value)||0))*1000))}
 }}while(k===token&&(!rounds||round<rounds));if(k===token){stop();status.textContent='재생 완료'}
};
$('play').onclick=()=>run(visibleIds.slice(),true);$('selected').onclick=()=>run(JessyCore.selectedIds(visibleIds,chosen),true);$('stop').onclick=stop;
function review(row,btn,result){
 if(activeRec){const same=btn.getAttribute('aria-pressed')==='true';abortReview();if(same){result.textContent='따라하기 취소됨';return}}
 stop();if(voiceRec){voiceSession++;try{voiceRec.abort()}catch{}voiceReset();stopMusic()}
 if(!SpeechRec){result.textContent='이 브라우저는 음성 인식을 지원하지 않습니다.';return}
 const serial=++recSerial;let got=false;
 try{const rec=new SpeechRec();activeRec=rec;rec.lang='en-US';rec.continuous=false;rec.interimResults=false;rec.maxAlternatives=1;btn.setAttribute('aria-pressed','true');btn.textContent='■ 인식 중지';result.textContent='듣고 있어요. 영어 문장을 말해 보세요.';
 const cleanup=()=>{if(serial!==recSerial)return;activeRec=null;btn.setAttribute('aria-pressed','false');btn.textContent='따라하기'};
 rec.onresult=e=>{if(serial!==recSerial)return;got=true;const heard=e.results[e.resultIndex||0][0].transcript;const score=JessyCore.compare(row[0],heard,'en-US');result.replaceChildren();if(!score){result.textContent='인식된 문장이 없습니다. 다시 시도해 주세요.';return}result.append(make('strong',{},score.score+'점 · '+score.level+'/5 단계'));const progress=make('progress',{max:100,value:score.score});progress.setAttribute('aria-label','문장 일치도');result.append(progress,make('p',{},'인식: '+heard),make('p',{className:'j-score-note'},'문장 일치도 기준 · 발음·억양 점수 아님'));};
 rec.onerror=e=>{if(serial!==recSerial)return;got=true;result.textContent=({'not-allowed':'마이크 권한을 허용해 주세요.','no-speech':'음성이 감지되지 않았습니다.','network':'음성 인식 네트워크를 확인해 주세요.','audio-capture':'마이크를 사용할 수 없습니다.'})[e.error]||'음성 인식 실패. 다시 시도해 주세요.';cleanup()};
 rec.onend=()=>{if(serial!==recSerial)return;if(!got)result.textContent='인식 결과 없음. 다시 시도해 주세요.';cleanup()};rec.start()
 }catch{activeRec=null;btn.textContent='따라하기';btn.setAttribute('aria-pressed','false');result.textContent='음성 인식을 시작하지 못했습니다.'}
}
function enhanceCards(){
 document.querySelectorAll('#list article:not([data-j-ready])').forEach(a=>{
  const i=Number(a.id.slice(1)),r=data[i];if(!r)return;a.dataset.jReady='1';
  const c=a.querySelector('input[type=checkbox]'),b=a.querySelector('b'),p=a.querySelector('p'),listen=a.querySelector('button');
  if(!c||!b||!p||!listen)return;
  const row=make('div',{className:'j-sentence'});const label=make('label',{className:'j-check'});c.setAttribute('aria-label','문장 선택: '+r[0]);label.append(c);b.lang='en';row.append(label,b);a.prepend(row,p);p.classList.add('j-meaning');p.hidden=hideMeaning;p.lang='ko';
  const controls=make('div',{className:'j-card-buttons'});const btn=make('button',{type:'button',className:'j-review'},'따라하기');btn.setAttribute('aria-pressed','false');const result=make('div',{className:'j-score',hidden:true});result.setAttribute('role','status');result.setAttribute('aria-live','polite');
  listen.onclick=()=>run([i],false);controls.append(listen,btn);a.querySelector('small')?.after(controls,result);btn.onclick=()=>{result.hidden=false;review(r,btn,result)};
 })}
const oldRender=render;render=function(reset=true){abortReview();oldRender(reset);enhanceCards();updateActions()};
const oldFind=find;let searchTimer;
function searchNow(){clearTimeout(searchTimer);const q=$('search').value.trim().toLowerCase();if(q===searchQuery&&!personalOnly&&q)return;if(searchQuery&&q){stop();chosen.clear();searchQuery=q;filterCats=null;syncNav();render();searchFeedback(visibleIds.length>0)}else oldFind();}
find=searchNow;$('find').onclick=searchNow;$('search').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();searchNow()}};
$('search').addEventListener('input',e=>{clearTimeout(searchTimer);if(!e.isComposing&&$('search').value.trim())searchTimer=setTimeout(searchNow,350)});
$('search').addEventListener('compositionend',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(searchNow,350)});
const recentNav=syncNav;syncNav=function(){clearTimeout(searchTimer);recentNav()};
const oldVoice=$('voiceSearch').onclick;$('voiceSearch').onclick=e=>{abortReview();oldVoice(e)};
enhanceCards();updateActions();
})();
