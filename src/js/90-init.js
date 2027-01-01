/* ===== 초기화 ===== */
/* ⏩ 빨리 넘기기: 세 달 / 1년 지켜보기, ▶ 자동 진행(선택창이 뜨면 기다렸다가 이어서), ⚡ 빠르게(장면을 짧게) */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const speedMs=()=>{const b=window.__fast?[450,480]:[800,870],f=window.__sceneFloor||0;return [Math.max(b[0],f?f+500:0),Math.max(b[1],f?f+1000:0)]};   // 마을 판은 장면을 최소 3초(__sceneFloor)   // [장면 길이, 다음 달까지 간격]
/* 장면 없이 넘기는 달에 할 일: 지치면 휴식, 아니면 마지막에 고른 일(직장인은 일). 둘 다 없으면 평소 자유 행동(null) */
window.__quietAct=function(){
  if(S.mental<30||S.health<30)return 'rest';
  if(S.lastPick&&!invalid(S.lastPick))return S.lastPick;
  return S.stage==='job'&&!invalid('work')?'work':null};
async function autoPlay(){
  const btn=$('auto');
  if(window.__auto){window.__auto=false;return}
  if(window.__skip3||S.over)return;
  window.__auto=true;const old=SCENE_MS;if(btn)btn.textContent='⏸ 자동 멈춤';
  try{while(window.__auto&&S&&!S.over){
    if(window.__routeBusy&&window.__routeBusy()){await sleep(150);continue}   // 재능별 게임 코드를 불러오는 중이면 잠깐 기다린다(97b)
    if(!S.pending){const hold=window.__afterChoiceMs||0,since=performance.now()-(window.__choiceDoneAt||-1e9);if(hold>0&&since<hold){await sleep(Math.min(500,hold-since));continue}}   // 고른 직후에는 결과를 먼저 보여 준다 — 다음 선택창·카드는 그 뒤에
    if(window.__releaseHeld&&window.__releaseHeld()){await sleep(300);continue}   // 이번 달 장면을 다 보여 준 뒤에 맡아 둔 이벤트를 꺼낸다(89b)
    if(S.pending){if(window._lastChoice!==S.pending)try{render()}catch(e){}await sleep(150);continue}      // 선택창이 떠 있으면 고를 때까지 기다린다. 늦게 등록된 tick 단계가 만든 선택은 아직 안 그려져 있다
    if(window.__mgDue&&window.__mgDue()){await window.__runMinigame(S.mgDue);continue}   // 단계가 바뀌는 순간의 미니게임(89f)
    /* 이 단계(학년·승진 단계)의 장면을 다 봤으면 남은 달은 장면 없이 빨리 넘긴다. 중요한 이벤트가 오면 멈춘다(89e __qSkip) */
    if(window.__noMonthPick&&window.__qSkip&&window.__qSkip()){const sv={a:V.act,s:V.start,u:V.until};S.qEvOnly=true;
      for(let k=0;k<3;k++){if(!window.__qSkip())break;if(!S.queued)S.queued=window.__quietAct();tick();if(S.over||S.pending||S.heldEv)break;V.act=sv.a;V.start=sv.s;V.until=sv.u;V.queue=[]}
      if(window.__skipToast)window.__skipToast();await sleep(150);continue}
    {const hold=window.__afterChoiceMs||0,since=performance.now()-(window.__choiceDoneAt||-1e9);if(hold>0&&since<hold){await sleep(hold-since);continue}}   // 고른 직후에는 결과 장면을 잠깐 보여 주고 다음 달로(마을 판: __afterChoiceMs)
    if(window.__silentStep&&window.__silentStep()){await sleep(150);continue}
    window.__stepAct=null;window.__stepOnce=false;if(window.__beforeStep){const w=window.__beforeStep();if(w){await w;if(!window.__auto||!S||S.over)break;if(S.pending||S.heldEv)continue}}   // 마을 판: 이번 걸음에 할 일을 먼저 고른다(89d-month-pick.js)
    if(window.__stepAct&&!window.__stepOnce)S.lastPick=window.__stepAct;
    const cfg=window.__sceneCfg?window.__sceneCfg():null;SCENE_MS=cfg?cfg.scene:speedMs()[0];const n2=cfg?cfg.tps:window.__stepOnce?1:(window.__tps||1);for(let k=0;k<n2;k++){const sv={a:V.act,s:V.start,u:V.until,q:V.queue};if(window.__stepOnce&&k>0)S.queued='rest';else if(window.__stepAct&&!S.queued&&!(typeof invalid==='function'&&invalid(window.__stepAct)))S.queued=window.__stepAct;const sd=window.__stepDetail;if(sd&&S.queued===sd.a){S.nextDetail={a:sd.a,id:sd.id};if(sd.sport)S.nextSport=sd.sport;if(sd.dest)S.nextDest=sd.dest}tick();if(S.over||S.pending||S.heldEv)break;if(window.__stepOnce?k>0:k<n2-1){V.act=sv.a;V.start=sv.s;V.until=sv.u;V.queue=sv.q}}   // 한 번만 하는 일은 첫 달 장면을 남긴다
      if(window.__finishSeason)window.__finishSeason();if(!S.pending)V.queue=[];await sleep(cfg?cfg.wait:speedMs()[1])}}
  finally{window.__auto=false;try{window.__releaseHeld&&window.__releaseHeld(true)}catch(e){}SCENE_MS=old;if(btn)btn.textContent='▶ 자동 진행';try{render()}catch(e){}}
}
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
  const had=load();
  /* 이어하기: 재능별 게임 코드 묶음(97b)이 필요하면 먼저 불러온다 — 그 묶음의 선택창에서 멈춰 있던 판을 그리다 멈추지 않게 */
  let resume=null;
  if(had){resume=(async()=>{await new Promise(r=>setTimeout(r,0));if(window.routeEnsure){try{await window.routeEnsure()}catch(e){}}try{await saveRepair()}catch(e){console.warn('saveRepair',e)}})();
    /* 아직 파일을 받는 중이면 첫 화면부터 띄우고, '이어서 하기'를 누를 때 기다린다 */
    if(document.readyState==='loading'&&typeof openingScreen==='function')window.__resume=resume;else{await resume;resume=null}}
  if(typeof openingScreen==='function'){
    if(had&&!resume)render();
    await openingScreen(had);   // 마을 버전: 타이틀과 오프닝을 먼저 보여 준다
    render();if(S.over){S.dead?endLife(S.dead):finish()}
  }else if(!had)newLife();else{render();if(S.over){S.dead?endLife(S.dead):finish()}}
})();
