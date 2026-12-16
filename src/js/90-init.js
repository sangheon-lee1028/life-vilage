/* ===== 초기화 ===== */
$('send').onclick=()=>{const v=$('msg').value;$('msg').value='';whisper(v)};
$('msg').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('send').click()}});
$('quick').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d2=b.dataset;if(d2.x)issue({action:d2.x},b.textContent.trim(),d2.d||null);else if(d2.g)openPicker(d2.g);else if(d2.a){if(hasDetail(d2.a))openPicker(d2.a);else whisper(ACT[d2.a].n+'해')}else if(d2.s)whisper(d2.s)};
document.querySelector('.clicks').onclick=e=>{const b=e.target.closest('button');if(b)click(b.dataset.c)};
$('next').onclick=tick;
/* ⏩ 빨리 넘기기: 세 달 / 1년 지켜보기, ▶ 자동 진행(선택창이 뜨면 기다렸다가 이어서), ⚡ 빠르게(장면을 짧게) */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const speedMs=()=>{const b=window.__fast?[450,480]:[800,870],f=window.__sceneFloor||0;return [Math.max(b[0],f?f+500:0),Math.max(b[1],f?f+1000:0)]};   // 마을 판은 장면을 최소 3초(__sceneFloor)   // [장면 길이, 다음 달까지 간격]
function setBusy(b){['next','next3','next12'].forEach(id=>{const e=$(id);if(e)e.disabled=b||(id==='next'?(!S||S.over||!!S.pending):false)})}
async function watchMonths(n){
  if(window.__skip3||window.__auto||S.over||S.pending)return;window.__skip3=true;const old=SCENE_MS;SCENE_MS=speedMs()[0];
  try{for(let i=0;i<n;i++){if(S.over||S.pending)break;setBusy(true);tick();if(S.over||S.pending)break;await sleep(speedMs()[1])}}
  finally{SCENE_MS=old;window.__skip3=false;try{render()}catch(e){}}
}
async function autoPlay(){
  const btn=$('auto');
  if(window.__auto){window.__auto=false;return}
  if(window.__skip3||S.over)return;
  window.__auto=true;const old=SCENE_MS;if(btn)btn.textContent='⏸ 자동 멈춤';
  try{while(window.__auto&&S&&!S.over){
    if(window.__routeBusy&&window.__routeBusy()){await sleep(150);continue}   // 재능별 게임 코드를 불러오는 중이면 잠깐 기다린다(97b)
    if(!S.pending){const hold=window.__afterChoiceMs||0,since=performance.now()-(window.__choiceDoneAt||-1e9);if(hold>0&&since<hold){await sleep(Math.min(500,hold-since));continue}}   // 고른 직후에는 결과를 먼저 보여 준다 — 다음 선택창·카드는 그 뒤에
    if(window.__releaseHeld&&window.__releaseHeld()){await sleep(300);continue}   // 이번 달 장면을 다 보여 준 뒤에 맡아 둔 이벤트를 꺼낸다(89b)
    if(S.pending){await sleep(150);continue}      // 선택창이 떠 있으면 고를 때까지 기다린다
    if(window.__mgDue&&window.__mgDue()){await window.__runMinigame(S.mgDue);continue}   // 단계가 바뀌는 순간의 미니게임(89f)
    /* 이 단계(학년·승진 단계)의 장면을 다 봤으면 남은 달은 장면 없이 빨리 넘긴다. 중요한 이벤트가 오면 멈춘다(89e __qSkip) */
    if(window.__noMonthPick&&window.__qSkip&&window.__qSkip()){const sv={a:V.act,s:V.start,u:V.until};S.qEvOnly=true;setBusy(true);
      for(let k=0;k<3;k++){if(!window.__qSkip())break;const tired=S.mental<30||S.health<30;if(!S.queued)S.queued=tired?'rest':(S.stage==='job'&&!invalid('work')?'work':null);tick();if(S.over||S.pending||S.heldEv)break;V.act=sv.a;V.start=sv.s;V.until=sv.u;V.queue=[]}
      if(window.__skipToast)window.__skipToast();await sleep(150);continue}
    {const hold=window.__afterChoiceMs||0,since=performance.now()-(window.__choiceDoneAt||-1e9);if(hold>0&&since<hold){await sleep(hold-since);continue}}   // 고른 직후에는 결과 장면을 잠깐 보여 주고 다음 달로(마을 판: __afterChoiceMs)
    window.__stepAct=null;if(window.__beforeStep){const w=window.__beforeStep();if(w){await w;if(!window.__auto||!S||S.over)break;if(S.pending||S.heldEv)continue}}   // 마을 판: 이번 걸음에 할 일을 먼저 고른다(89d-month-pick.js)
    const cfg=window.__sceneCfg?window.__sceneCfg():null;SCENE_MS=cfg?cfg.scene:speedMs()[0];setBusy(true);const n2=window.__stepOnce?1:cfg?cfg.tps:(window.__tps||1);for(let k=0;k<n2;k++){const sv={a:V.act,s:V.start,u:V.until,q:V.queue};if(window.__stepAct&&!S.queued&&!(typeof invalid==='function'&&invalid(window.__stepAct)))S.queued=window.__stepAct;const sd=window.__stepDetail;if(sd&&S.queued===sd.a){S.nextDetail={a:sd.a,id:sd.id};if(sd.sport)S.nextSport=sd.sport;if(sd.dest)S.nextDest=sd.dest}tick();if(S.over||S.pending||S.heldEv)break;if(k<n2-1){V.act=sv.a;V.start=sv.s;V.until=sv.u;V.queue=sv.q}}if(!S.pending)V.queue=[];if(S.nextForced&&!S.heldEv&&!S.pending&&!S.over){S.heldEv=S.nextForced;S.nextForced=null;S.heldAt=0}await sleep(cfg?cfg.wait:speedMs()[1])}}
  finally{window.__auto=false;try{window.__releaseHeld&&window.__releaseHeld(true)}catch(e){}SCENE_MS=old;if(btn)btn.textContent='▶ 자동 진행';try{render()}catch(e){}}
}
if($('next3'))$('next3').onclick=()=>watchMonths(3);
if($('next12'))$('next12').onclick=()=>watchMonths(12);
if($('auto'))$('auto').onclick=autoPlay;
if($('fast'))$('fast').onclick=()=>{window.__fast=!window.__fast;SCENE_MS=Math.max(window.__fast?1500:2400,window.__sceneFloor||0);$('fast').textContent=window.__fast?'⚡ 빠르게: 켜짐':'⚡ 빠르게';try{localStorage.setItem('life_fast',window.__fast?'1':'')}catch(e){}};
try{if(localStorage.getItem('life_fast')){window.__fast=true;SCENE_MS=Math.max(1500,window.__sceneFloor||0);if($('fast'))$('fast').textContent='⚡ 빠르게: 켜짐'}}catch(e){}
function ask(msg){
  return new Promise(res=>{
    const el=$('ask');
    el.innerHTML=`<div class="box"><p>${String(msg).replace(/\n/g,'<br>')}</p><button class="primary" id="askY" style="width:100%;margin-bottom:8px">확인</button><button id="askN" style="width:100%">취소</button></div>`;
    el.hidden=false;el.style.zIndex='200';   // 타이틀 화면(#opening, z 60)보다 위에 떠야 눌린다
    $('askY').onclick=()=>{el.hidden=true;res(true)};
    $('askN').onclick=()=>{el.hidden=true;res(false)};
  });
}
$('restart').onclick=async()=>{if(await ask('지금 인생을 버리고 새로 뽑을까요?')){try{localStorage.removeItem('god_life_v1')}catch(e){}$('end').hidden=true;newLife()}};
(async()=>{
  if(location.hostname==='localhost'||location.hostname==='127.0.0.1'){try{const r=await fetch('/api/status',{signal:AbortSignal.timeout(2500)});AI_ON=r.ok&&(await r.json()).ai===true}catch(e){AI_ON=false}}else AI_ON=false;
  const had=load();
  /* 이어하기: 재능별 게임 코드 묶음(97b)이 필요하면 먼저 불러온다 — 그 묶음의 선택창에서 멈춰 있던 판을 그리다 멈추지 않게 */
  let resume=null;
  if(had){resume=(async()=>{await new Promise(r=>setTimeout(r,0));if(window.routeEnsure){try{await window.routeEnsure()}catch(e){}}try{await saveRepair()}catch(e){console.warn('saveRepair',e)}})();
    /* 아직 파일을 받는 중이면 첫 화면부터 띄우고, '이어서 하기'를 누를 때 기다린다 */
    if(document.readyState==='loading'&&typeof openingScreen==='function')window.__resume=resume;else{await resume;resume=null}}
  if(typeof openingScreen==='function'&&$('next3')){
    if(had&&!resume)render();
    await openingScreen(had);   // 마을 버전: 타이틀과 오프닝을 먼저 보여 준다
    render();if(S.over){S.dead?endLife(S.dead):finish()}
  }else if(!had)newLife();else{render();if(S.over){S.dead?endLife(S.dead):finish()}}
})();
