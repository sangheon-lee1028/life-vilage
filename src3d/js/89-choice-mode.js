/* ===== ▶ 선택형 전환 (인생 마을 전용) =====
 * 신의 속삭임·신력·행운/시련/영감/응원·한 달/세 달/1년 버튼을 없앴다.
 * 이제 시간은 저절로 흐르고(자동 진행), 갈림길(선택창)이 나오면 멈춰서 고를 때까지 기다린다.
 * 남는 조작: ⏸ 멈춤/▶ 계속 · ⚡ 빠르게 */
document.body.classList.add('chmode');
WHISPER_TAG='';
window.__sceneFloor=3000;window.__tps=2;
/* 장면 속도: 직업을 얻은 뒤(직장·사업 등)는 한 달에 장면 하나를 7초씩 보여 주고,
 * 취업 전(중·고·대학·군대·취업 준비)은 석 달을 한 장면(3.5초)으로 묶어 빠르게 지나간다. */
const SL_FAST_STAGES=['middle','high','univ','dropM','dropH','army','hunt','prep','grad'];
window.__sceneCfg=function(){
  /* 장면 개수를 정해 둔 단계는 '남은 개월 ÷ 남은 칸'으로 한 걸음 길이를 정한다(89e) */
  {const t=window.__qTps?window.__qTps():null;if(t)return {tps:t,scene:S.stage==='job'?7000:6000,wait:S.stage==='job'?7500:6500}}
  const quick=SL_FAST_STAGES.includes(S&&S.stage)||window.__fast;
  if(quick)return {tps:(SL_FAST_STAGES.includes(S&&S.stage)?3:1),scene:6000,wait:6500};
  /* 직업을 얻은 뒤: 이벤트가 많은 직업(16개 이상)은 한 달에 장면 하나(7초) 그대로,
   * 이벤트가 적은 직업은 달을 묶어 빨리 지나간다. (14~15개는 두 달에 하나, 13개 이하는 세 달에 하나) */
  /* 승진 단계마다 장면 8개 정도가 되도록 직장도 석 달을 한 장면으로 묶는다(작은 갈림길 횟수는 89b가 줄인다) */
  if(S&&S.stage==='job')return {tps:3,scene:7000,wait:7500};
  const n=slJobEvents();
  if(n>=16||n<0)return {tps:1,scene:7000,wait:7500};
  if(n>=14)return {tps:2,scene:7000,wait:7500};
  return {tps:3,scene:6000,wait:6500};
};
const slEvCache={};
function slJobEvents(){
  try{
    const t=S&&S.job&&S.job.title;if(!t)return -1;      // 일반 회사 등 직업 이름이 없으면 기본 속도
    if(slEvCache[t]!=null)return slEvCache[t];
    const n=new Set([...(JSTORY[t]||[]).map(x=>x.id),...((RTID[t]||[]).filter(Boolean))]).size;
    return slEvCache[t]=n||-1;
  }catch(e){return -1}
}SCENE_MS=Math.max(SCENE_MS,3000);   /* 장면은 최소 3초, 대신 두 달에 한 장면만 보여 준다 */
function slAutoStart(){try{if(!window.__auto&&S&&!S.over&&!document.body.classList.contains('isheet')&&!document.body.classList.contains('oping'))autoPlay()}catch(e){}}
document.addEventListener('opening-done',()=>setTimeout(slAutoStart,500));
(function(){
  const _is=hookIn('introSheet');
  _is.wrap=function(){return _is.apply(this,arguments).then(()=>setTimeout(slAutoStart,400))};
  /* 멈춰 있다가 새 인생·선택이 끝나면 다시 흐른다: 혹시 멈춘 채 빠져나온 경우를 위해 가끔 확인 */
  setInterval(()=>{try{if(window.__userPaused)return;if(S&&!S.over&&!window.__auto&&!S.pending&&!document.body.classList.contains('isheet')&&!document.body.classList.contains('oping')&&document.getElementById('opening')==null&&window.__chStarted)slAutoStart()}catch(e){}},2500);
  document.addEventListener('opening-done',()=>{window.__chStarted=true});
})();
/* 멈춤 단추: 직접 멈춘 경우에는 다시 저절로 시작하지 않는다 */
setTimeout(()=>{const b=document.getElementById('auto');if(!b)return;const _c=b.onclick;b.onclick=function(){window.__userPaused=!!window.__auto;return _c.apply(this,arguments)};
  const t=setInterval(()=>{if(window.__auto)b.textContent='⏸ 멈춤';else b.textContent='▶ 계속'},400)},0);
