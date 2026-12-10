/* ===== 🎬 달마다 보여 줄 장면 고르기 (인생 마을 전용) =====
 * 같은 달에 장면이 여러 개 생기면(예: 알바 → 물류센터 / 공부 → 수학) 예전에는 '고른 행동'의 장면을 먼저 보여 주고
 * 세부 장면(물류센터·편의점·수학 공부 …)은 뒤로 미뤘다. 그런데 고른 행동의 장면이 그냥 집이나 마을 걷기이면
 * 세부 장면은 보여 주기 전에 다음 달로 넘어가 버려, 알바·공부 장면이 거의 보이지 않았다.
 * 이제는 집·마을 걷기 같은 밋밋한 장면이면, 같은 달의 구체적인 장면(세부 장면·이벤트 장면)을 먼저 보여 준다. */
const SL_BLAND=['home','home_newly','village','home_goshiwon','home_share','home_oneroom','home_jeonse'];
const SL_DETAIL_FIRST=['hangout'];
const slSceneOf=a=>{try{const t=world3dTarget(a);return t?t.scene:'village'}catch(e){return 'village'}};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(S&&!S.over&&V&&V.act&&V.queue&&V.queue.length){
        const list=[V.act,...V.queue];
        const firstGood=list.findIndex(x=>!SL_BLAND.includes(slSceneOf(x)));
        /* '친구와 놀기' 같은 행동은 늘 한 곳(보드게임 카페)이 먼저 나와 PC방·볼링·노래방·한강 같은 세부 장면이 가려졌다 */
        if(SL_DETAIL_FIRST.includes(V.act)&&list.length>1){
          const d=list.findIndex((x,i)=>i>0&&!SL_BLAND.includes(slSceneOf(x))&&!/^ev\d+_/.test(x));
          if(d>0){const pick=list[d];V.act=pick;V.start=performance.now();V.until=V.start+SCENE_MS;V.queue=list.filter((x,i)=>i!==d);return r}
        }
        if(firstGood>0&&SL_BLAND.includes(slSceneOf(list[0]))){
          const pick=list[firstGood];
          V.act=pick;V.start=performance.now();V.until=V.start+SCENE_MS;
          V.queue=list.filter((x,i)=>i!==firstGood);
        }
      }
    }catch(e){console.warn('scene-pick',e)}
    return r;
  };
})();
