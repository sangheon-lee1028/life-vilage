/* ===== 🪜 승진 단계에 맞는 일터 장면 (인생 마을 전용) =====
 * 직업마다 1~5단계가 있고, 일터 장면마다 나오는 단계가 정해져 있다(77e-stage-plan.js).
 * 예: 소방관은 소방사 때 뛰며 훈련하는 장면, 중간 단계에는 불 끄는 현장, 소방청장 때는 상황실과 본청 업무.
 * 법조인은 한 줄 사다리: 수습 변호사(1) → 변호사(2) → 검사(3) → 판사(4) → 법원장(5). */
const SL_LADDER=(t)=>{const lv=rtOf(t).lv;if(t==='변호사')return lv<=0?1:2;if(t==='검사')return 3;if(t==='판사')return lv>=3?5:4;return Math.min(5,lv+1)};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.pending||S.stage!=='job'||!S.job||!V.act)return r;
      const t=S.job.title,plan=SL_STAGE_PLAN[t],pool=SL_WORK[t];if(!plan||!pool)return r;
      const sc=slSceneOf(V.act);
      if(!(SL_BLAND.includes(sc)||pool.includes(sc)))return r;
      const st=SL_LADDER(t);
      const okAt=s=>pool.filter(x=>plan[x]&&plan[x].includes(s));
      let allowed=okAt(st);
      for(let d=1;d<5&&!allowed.length;d++)allowed=okAt(st-d).concat(okAt(st+d));
      if(!allowed.length||allowed.includes(sc))return r;
      const scenes=W3D.scenes?W3D.scenes():null;
      const ok=allowed.filter(x=>!scenes||scenes[x]);const cand=ok.filter(x=>x!==S.slLastWork),arr=cand.length?cand:ok;if(!arr.length)return r;
      const pick=arr[Math.floor(Math.random()*arr.length)];S.slLastWork=pick;
      const key='wk:'+pick;if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose:(typeof slPoseOf==='function'?slPoseOf(pick):'idle')};if(/^moon_/.test(pick))W3_MOOD[key]='space';
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;
    }catch(e){console.warn('stage-scenes',e)}
    return r;
  };
})();
