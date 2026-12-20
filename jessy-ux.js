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
  if(k===token&&typeof window!=='undefined')window.JessyStudy?.record(r,'listen');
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
 rec.onresult=e=>{if(serial!==recSerial)return;got=true;const heard=e.results[e.resultIndex||0][0].transcript;const score=JessyCore.compare(row[0],heard,'en-US');result.replaceChildren();if(!score){result.textContent='인식된 문장이 없습니다. 다시 시도해 주세요.';return}if(typeof window!=='undefined')window.JessyStudy?.record(row,'review',score.score);result.append(make('strong',{},score.score+'점 · '+score.level+'/5 단계'));const progress=make('progress',{max:100,value:score.score});progress.setAttribute('aria-label','문장 일치도');result.append(progress,make('p',{},'인식: '+heard),make('p',{className:'j-score-note'},'문장 일치도 기준 · 발음·억양 점수 아님'));};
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

/* Mobile study navigation: storage is separate from original personal lessons. */
(function(){
'use strict';
const make=(tag,props={},text='')=>{const e=document.createElement(tag);Object.assign(e,props);e.textContent=text;return e};
const read=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}};
const saved=read('jessy-study-saved-v1'),studied=read('jessy-study-history-v1');
let tab='home',storageWarning=false;
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{storageWarning=true}};
const root=document.documentElement,main=document.querySelector('main');
const bar=make('nav',{id:'j-bottom'});bar.setAttribute('aria-label','주 메뉴');
const tabs=[['home','홈','M3 10l9-7 9 7v10h-6v-6H9v6H3z'],['review','복습','M4 9a8 8 0 1 1 0 6M4 3v6h6'],['saved','저장','M6 3h12v18l-6-4-6 4z'],['history','기록','M4 12a8 8 0 1 0 2-5M4 4v5h5M12 8v5l3 2']];
const buttons=new Map();
for(const [id,label,d] of tabs){
 const b=make('button',{type:'button',className:'j-tab'});
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);svg.append(path);b.append(svg,make('span',{},label));b.onclick=()=>setTab(id);buttons.set(id,b);bar.append(b);
}
main.append(bar);
const dashboard=make('section',{id:'j-dashboard'});dashboard.setAttribute('aria-labelledby','j-tab-heading');main.querySelector('h1').nextElementSibling.after(dashboard);
const headline=make('h2',{id:'j-tab-heading'}),desc=make('p',{className:'j-tab-desc'}),metrics=make('div',{className:'j-metrics'}),quick=make('button',{type:'button',className:'j-quick'}),warning=make('p',{className:'j-storage-warning',hidden:true},'기기 저장 공간을 사용할 수 없어 변경 내용이 새로고침 후 사라질 수 있습니다.');
warning.setAttribute('role','status');dashboard.append(headline,desc,metrics,quick,warning);
function updateDashboard(){
 const records=Object.values(studied),day=new Date().toDateString(),today=records.filter(x=>new Date(x.lastAt).toDateString()===day).length,weak=records.filter(x=>typeof x.lastScore==='number'&&x.lastScore<75).length;
 dashboard.hidden=tab==='home'&&(!!searchQuery||personalOnly||!!filterCats?.length);
 const title={home:'오늘도 한 문장씩',review:'복습할 문장',saved:'저장한 문장',history:'나의 학습 기록'}[tab];
 headline.textContent=title;desc.textContent={home:'카테고리 또는 검색으로 학습을 시작하세요.',review:'일치도 75점 미만 문장 우선 · 최근 학습 순',saved:'문장의 저장 버튼을 눌러 내 학습 목록에 담으세요.',history:'이 기기에서 완료된 듣기와 따라하기 기록'}[tab];
 const stats=tab==='history'?[['학습한 문장',records.length],['완료한 듣기',records.reduce((n,x)=>n+x.listens,0)],['따라하기',records.reduce((n,x)=>n+x.reviews,0)]]:tab==='saved'?[['저장한 문장',Object.keys(saved).length]]:tab==='review'?[['집중 복습',weak],['학습한 문장',records.length]]:[['오늘 학습',today],['저장',Object.keys(saved).length]];
 metrics.replaceChildren();for(const [label,num] of stats){const item=make('div');item.append(make('strong',{},String(num)),make('span',{},label));metrics.append(item)}
 quick.hidden=tab==='history'||tab==='review';quick.textContent=tab==='home'?'최근 학습 복습하기':'나만의 영어 문장 만들기';quick.disabled=tab==='home'&&!records.length;
 quick.onclick=()=>{if(tab==='home')setTab('review');else{setTab('home');$('myLessons').click()}};
 warning.hidden=!storageWarning;
}
function decorate(){
 for(const article of $('list').querySelectorAll('article')){
  const r=data[Number(article.id.slice(1))];if(!r)continue;const key=JessyCore.studyKey(r);
  let b=article.querySelector('.j-bookmark');
  if(!b){b=make('button',{type:'button',className:'j-bookmark'});article.querySelector('.j-card-buttons')?.append(b);b.onclick=()=>{if(Object.hasOwn(saved,key))delete saved[key];else saved[key]=Date.now();write('jessy-study-saved-v1',saved);if(tab==='saved'){stop();chosen.clear();render()}else{decorate();updateDashboard()}}}
  const marked=Object.hasOwn(saved,key);b.textContent=marked?'★ 저장됨':'☆ 저장';b.setAttribute('aria-pressed',String(marked));b.setAttribute('aria-label',marked?'저장 취소: '+r[0]:'문장 저장: '+r[0]);
  if(tab==='history'||tab==='review'){const h=studied[key];if(h&&!article.querySelector('.j-study-meta')){const meta=make('small',{className:'j-study-meta'},new Date(h.lastAt).toLocaleDateString('ko-KR')+' · 듣기 '+h.listens+'회 · 따라하기 '+h.reviews+'회'+(typeof h.lastScore==='number'?' · 최근 일치도 '+h.lastScore+'점':''));article.querySelector('small')?.after(meta)}}
 }
}
const previousRender=render;
render=function(reset=true){
 if(tab==='home'){previousRender(reset)}
 else{
  if(reset){pageLimit=PAGE_SIZE;visibleIds=JessyCore.studyIds(data,tab,saved,studied)}
  const was=personalOnly;personalOnly=false;try{previousRender(false)}finally{personalOnly=was}
  $('personal').hidden=true;
  if(!visibleIds.length){const p=$('list').querySelector('p');if(p)p.textContent=({review:'듣기 또는 따라하기를 완료하면 여기에 표시됩니다.',saved:'아직 저장한 문장이 없습니다.',history:'아직 완료된 학습이 없습니다.'})[tab]}
 }
 decorate();updateDashboard();
};
const prevCount=count;count=function(){prevCount();if(tab!=='home')$('count').textContent=visibleIds.length+'개 · 화면 '+Math.min(pageLimit,visibleIds.length)+'개 / 선택 '+chosen.size+'개'};
function setTab(next,scroll=true){
 if(!buttons.has(next))return;
 if(voiceRec){voiceSession++;try{voiceRec.abort()}catch{}voiceReset()}
 stop();chosen.clear();tab=next;root.dataset.studyTab=tab;
 for(const [id,b] of buttons){if(id===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 render();if(scroll)window.scrollTo(0,0);
}
const prevRestore=restoreNav;restoreNav=function(st){if(tab!=='home'){tab='home';root.dataset.studyTab=tab;buttons.forEach((b,id)=>id==='home'?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))}prevRestore(st)};
window.JessyStudy={record(row,kind,score){
 JessyCore.studyRecord(studied,row,kind,score);write('jessy-study-history-v1',studied);updateDashboard();
}};
const existingTheme=applyTheme,theme=$('themeSelect');theme.add(new Option('제시 퍼플','purple'),0);
function setTheme(t){
 if(t==='purple'){root.dataset.theme=t;theme.value=t;document.querySelector('meta[name="theme-color"]').content='#f5f2fc'}
 else existingTheme(t);
 try{localStorage.setItem('jessy-study-theme-v1',theme.value)}catch{}
}
let preferred='purple';try{preferred=localStorage.getItem('jessy-study-theme-v1')||'purple'}catch{}
theme.onchange=()=>setTheme(theme.value);setTheme(preferred);
root.dataset.studyTab='home';buttons.get('home').setAttribute('aria-current','page');decorate();updateDashboard();
})();
