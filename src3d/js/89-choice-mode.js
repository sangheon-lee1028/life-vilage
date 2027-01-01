/* ===== ▶ 선택형 전환 (인생 마을 전용) =====
 * 신의 속삭임·신력·행운/시련/영감/응원·한 달/세 달/1년 버튼을 없앴다.
 * 이제 시간은 저절로 흐르고(자동 진행), 갈림길(선택창)이 나오면 멈춰서 고를 때까지 기다린다.
 * 남는 조작: ⏸ 멈춤/▶ 계속 · ⚡ 빠르게 */
document.body.classList.add('chmode');
window.__sceneFloor=3000;window.__tps=2;
/* 한 걸음 = 한 계절(석 달), 계절마다 장면 하나(봄·여름·가을·겨울). 계절 중간에서 끊겼으면 남은 달까지만 간다. */
window.__sceneCfg=function(){
  const job=S&&S.stage==='job';
  return {tps:3-((S&&S.mo)||0),scene:job?7000:6000,wait:job?7500:6500};
};
SCENE_MS=Math.max(SCENE_MS,3000);   /* 장면은 최소 3초, 대신 두 달에 한 장면만 보여 준다 */
function slAutoStart(){try{if(!window.__auto&&S&&!S.over&&!document.body.classList.contains('isheet')&&!document.body.classList.contains('oping'))autoPlay()}catch(e){}}
document.addEventListener('opening-done',()=>setTimeout(slAutoStart,500));
(function(){
  hookAround('introSheet','choice-mode',_is=>function(){return _is.apply(this,arguments).then(()=>setTimeout(slAutoStart,400))});
  /* 멈춰 있다가 새 인생·선택이 끝나면 다시 흐른다: 혹시 멈춘 채 빠져나온 경우를 위해 가끔 확인 */
  setInterval(()=>{try{if(window.__userPaused)return;if(S&&!S.over&&!window.__auto&&!S.pending&&!document.body.classList.contains('isheet')&&!document.body.classList.contains('oping')&&document.getElementById('opening')==null&&window.__chStarted)slAutoStart()}catch(e){}},2500);
  document.addEventListener('opening-done',()=>{window.__chStarted=true});
})();
/* 멈춤 단추: 직접 멈춘 경우에는 다시 저절로 시작하지 않는다 */
setTimeout(()=>{const b=document.getElementById('auto');if(!b)return;const _c=b.onclick;b.onclick=function(){window.__userPaused=!!window.__auto;return _c.apply(this,arguments)};
  const t=setInterval(()=>{if(window.__auto)b.textContent='⏸ 멈춤';else b.textContent='▶ 계속'},400)},0);
