/* ===== 🏟️ 운동선수: 높은 단계일수록 세계적인 대회의 큰 무대가 나온다 =====
 * 축구 월드컵 결승·우승 / 야구 월드시리즈·명예의 전당 / 농구 NBA 파이널·영구결번식 / 수영 올림픽 경기장·시상식.
 * 낮은 단계(유망주·프로 초반)에서는 평소 경기장이 나오고, 주전·대표 이상이 되면 큰 무대가 점점 늘어난다. */
const SL_GRAND={'축구선수':['worldcup_final','worldcup_trophy'],'야구선수':['world_series','hall_of_fame'],'농구선수':['nba_finals','jersey_retire'],'수영선수':['olympic_aquatics','olympic_podium'],'배우':['film_awards','red_carpet'],'미스코리아':['grand_pageant_final','crowning_ceremony'],'마술사':['magic_theater','magic_contest'],'곡예사':['circus_gala','tightrope_stage']};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.pending||S.stage!=='job'||!S.job||!V.act)return r;
      const t=S.job.title,g=SL_GRAND[t];if(!g)return r;
      const lv=rtOf(t).lv,sc=slSceneOf(V.act);
      const scenes=W3D.scenes?W3D.scenes():null;
      const isGrand=g.includes(sc);
      const p=[0,0,.22,.5,.75][Math.min(4,lv)];
      if(isGrand&&lv<2){   /* 아직 큰 무대에 서기 전이면 평소 경기장으로 */
        const norm=(SL_WORK[t]||[]).filter(x=>!g.includes(x)&&(!scenes||scenes[x]));if(!norm.length)return r;
        const pick=norm[Math.floor(Math.random()*norm.length)];const key='wk:'+pick;if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose:'idle'};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;return r}
      if(isGrand||(!SL_BLAND.includes(sc)&&!(SL_WORK[t]||[]).includes(sc)))return r;
      if(Math.random()>p)return r;
      const ok=g.filter(x=>!scenes||scenes[x]).filter(x=>x!==S.slLastWork);if(!ok.length)return r;
      /* 레전드 단계에서는 시상식·헌액식 같은 기념 장면 비중이 높다 */
      const pick=lv>=4&&Math.random()<.6?g[1]:ok[Math.floor(Math.random()*ok.length)];S.slLastWork=pick;
      const key='wk:'+pick;if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose:'idle'};
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;
    }catch(e){console.warn('sport-grand',e)}
    return r;
  };
})();
/* 마지막 단계 이벤트와 큰 대회 이벤트는 그 무대에서 */
try{
  EVO('축구선수','전설의 선수','worldcup_trophy||trophy+flash+crowd|월드컵 우승');
  EVO('야구선수','명예의 전당','hall_of_fame||trophy+flash+spot|명예의 전당');
  EVO('야구선수','포스트시즌','world_series||crowd+flash+star|월드시리즈');
  EVO('농구선수','NBA 레전드','jersey_retire||trophy+flash+spot|영구결번');
  EVO('농구선수','챔피언 결정전','nba_finals||trophy+flash+crowd|파이널');
  EVO('수영선수','올림픽 메달리스트','olympic_podium||trophy+flash+flag|올림픽 시상식');
  EVO('수영선수','올림픽 시상대','olympic_podium||trophy+flash+flag|올림픽 시상대');
  EVO('수영선수','국가대표 선발전','olympic_aquatics||crowd+screen+star|국가대표 선발전');
  EVO('영화감독','영화제의 밤','festival_palace|night|flash+trophy+lantern|영화제의 밤');
  EVO('영화감독','영화제 초청','festival_palace||flash+trophy+carpet|영화제 초청');
  EVO('영화감독','영화계의 거장','master_homage||trophy+flash+spot|거장');
}catch(e){console.warn('sport-grand-evo',e)}
