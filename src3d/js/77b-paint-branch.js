/* 🎨 화가·사진작가: 신진 작가에서 고른 방향(회화/사진)에 따라 일터 장면이 갈라진다 */
const SL_PAINT_BR={
 '회화':['work_atelier','art_gallery','work_atelier','location_street'],
 '사진':['work_photo','darkroom','location_street','aurora_field','work_photo']
};
(function(){
  const GEN=['work_atelier','work_photo','location_street','aurora_field'];
  tickStep('paint-branch',function(){
    try{
      if(!S||S.over||S.pending||S.stage!=='job'||!S.job||S.job.title!=='화가·사진작가'||!V.act)return;
      const br=(rtOf('화가·사진작가')||{}).branch;const pool=SL_PAINT_BR[br];if(!pool)return;
      const sc=slSceneOf(V.act);
      if(pool.includes(sc)&&sc!==S.slLastWork&&!(sc==='location_street'))return;
      if(!SL_BLAND.includes(sc)&&!GEN.includes(sc)&&!['art_gallery','darkroom'].includes(sc))return;
      const scenes=W3D&&W3D.scenes?W3D.scenes():null;
      const ok=pool.filter(x=>!scenes||scenes[x]);if(!ok.length)return;
      const cand=ok.filter(x=>x!==S.slLastWork);const pick=(cand.length?cand:ok)[Math.floor(Math.random()*(cand.length?cand.length:ok.length))];
      S.slLastWork=pick;const key='wk:'+pick;
      if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose:'idle'};
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;
    }catch(e){console.warn('paint-branch',e)}
  });
})();
