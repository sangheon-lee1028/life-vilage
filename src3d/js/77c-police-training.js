/* ===== 🏃 경찰관·소방관: 초반(순경·소방사 시절)에는 훈련 장면이 많이 나온다 =====
 * 경찰학교·소방학교 시절처럼 운동장 달리기, 체력단련, 장애물 코스가 번갈아 나온다. 두 직업이 같이 쓰는 장면이다. */
(function(){
  const TRAIN=['academy_track','academy_gym','obstacle_course'];
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.pending||S.stage!=='job'||!S.job||!V.act)return r;
      const t=S.job.title;if(t!=='경찰관'&&t!=='소방관')return r;
      if(rtOf(t).lv>0)return r;
      const sc=slSceneOf(V.act);
      if(!SL_BLAND.includes(sc)&&!TRAIN.includes(sc)&&!(SL_WORK[t]||[]).includes(sc))return r;
      if(TRAIN.includes(sc))return r;
      if(Math.random()>.7)return r;
      const scenes=W3D.scenes?W3D.scenes():null;const ok=TRAIN.filter(x=>!scenes||scenes[x]).filter(x=>x!==S.slLastWork);if(!ok.length)return r;
      const pick=ok[Math.floor(Math.random()*ok.length)];S.slLastWork=pick;
      const key='wk:'+pick;if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose:pick==='academy_track'?'run':'idle'};
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;
    }catch(e){console.warn('police-training',e)}
    return r;
  };
})();
