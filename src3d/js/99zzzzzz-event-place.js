/* ===== 📍 글에 나온 곳과 장면 맞추기 =====
 * 글은 기내·사고 현장·바다라는데 평소 일터가 보이던 사건에 그 장소의 장면을 붙인다. */
(function(){
  const put=(id,scene)=>{const key='pl_'+scene;if(!W3_MAP[key])W3_MAP[key]={scene,pose:slPoseOf(scene)};EVK[id]=[key,key,key,key]};
  for(const [job,title,scene] of[
    ['파일럿','폭풍 속의 비행','aircraft_cabin'],['파일럿','노래를 시작했다','aircraft_cabin'],
    ['정신과 의사','새벽 전화','nurse_station'],['응급구조사','골든타임','accident'],
    ['사진작가','위험한 촬영','ocean_deck'],['사진작가','피사체가 도망간다','park']]){
    const q=(JSTORY[job]||[]).find(x=>CH[x.id].title.includes(title));
    if(!q){console.warn('event-place: 사건 없음',job,title);continue}
    put(q.id,scene);
  }
  put('ne_4pomg9','moon_surface');put('ne_7b9gfx','sf_northraid');   // NASA 달 착륙 · 특수부대 북부 급습(사건은 뒤에서 등록돼 번호로 적는다)
  /* 📺 가수·래퍼·아이돌 방송 사건: 고르기 전부터 그 방송 장면을 보여 준다(결과 장면과 열쇠를 다르게 두어야 결과도 4초 보인다) */
  for(const t of MDT)for(let k=0;k<4;k++)for(const [kind,scene] of[['show','music_show'],['var','variety_set'],['ad','photo_celeb']]){
    const id=`md_${t}_${kind}_${k}`;if(CH[id])put(id,scene);
  }
})();
