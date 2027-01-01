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
  /* 운동선수는 달리기 선수라 트랙에서, 극지·바다 사건은 글에 나온 바깥 현장에서.
   * 직업 길을 나중에 불러오면 장면을 다시 잇기 때문에 97b 가 그 뒤에 한 번 더 부른다 */
  (window.__placeLate=function(){
  /* 일터 번호에 장면이 없는 직업은 마을이 나왔다: 일터 표의 장소를 이어 준다 */
  const ALT={'미용·뷰티':'beauty_salon','요리':'work_kitchen'};
  for(const j of Object.keys(JOB_PLACE)){const a=actOfJob(j),sc=ALT[j]||JOB_PLACE[j][0];if(!W3_MAP[a])W3_MAP[a]={scene:sc,pose:slPoseOf(sc)}}
  for(const [id,scene] of[['rt1_first_pxd9t0','academy_track'],['ne_1fm469a','academy_track'],['ne_oi1gzm','academy_track'],
    ['ne_5275gs','polar_chief_party'],['ne_g5u948','polar_blizzard'],['ne_16h8it1','polar_ice_core'],['ne_1n04ndq','ocean_deck'],
    /* 장교·부사관 */
    ['rt1_platoon_z1xu','armyfield'],['rt2_company_z1xu','nco_gop'],['rt3_colonel_z1xu','mil_general'],['rt4_minister_z1xu','mil_minister'],
    ['rt2_hard_stf59','nco_gop'],['rt3_chief_stf59','armyfield'],['ne_1qpz571','armyfield'],['ne_1bt5pcy','nco_night_guard'],['ne_ytvrls','barracks'],['ne_blgafz','barracks'],
    /* 상담원 */
    ['ne_1fbw7q','counsel_school'],['ne_imhqvv','counsel_school'],['rt4_head_t8dx2','counsel_room'],['ne_qctbje','counsel_room'],
    /* 기자회견장에 나오던 경기·선거·취임 */
    ['rt4_wc_qrntx2','worldcup_final'],['ne_4x6kg1','locker_room'],['rt4_mlb_pqw63z','stadium_baseball'],['ne_1pqby74','locker_room'],
    ['rt4_allstar_n8ds1q','arena_basketball'],['ne_17i3drk','arena_basketball'],['rt4_world_pf3ju0','pool_meet'],['ne_ftynvm','meeting_room'],
    ['ne_1q9mnac','grand_hotel_lobby'],['ne_kngbaq','banquet_hall'],['ne_l4odq4','lobby'],['ne_l9b1in','private_dining_salon'],['rt2_hard_ufoum','electionnight'],['ne_kdjo00','volunteer'],
    /* 탈의실에 나오던 경기·훈련·인터뷰 */
    ['ne_17gtxjm','stadium_baseball'],['ne_1esnrzh','army_run'],['ne_66w5e4','training_tower_yard'],['ne_1olhq0v','olympic_aquatics'],['ne_55yk0','esports'],
    ['rt3_chief_7t7vip','esports'],['ne_or8dy5','meeting_room'],['ne_cgv136','stadium_soccer'],['ne_po4hy2','arena_basketball'],['rt3_chief_n8ds1q','arena_basketball'],
    ['rt3_chief_qrntx2','stadium_soccer'],['rt2_national_pxd9t0','academy_track'],
    /* 교실·실기장·견학 */
    ['nv_1087p8r','school'],['rt1_open_uoir','school'],['rt2_class_uoir','school'],['ne_q8no9t','school_gate'],['jlc_slump','seminar_hall'],['nv_1rto8zh','seminar_hall'],
    ['rt4_dk3_1iaer5z','tr_market'],['rt3_dk2_1iaer5z','tr_market'],['ne_1l31eky','museum_gala'],['rt3_dk2_160gkfq','vp_floor'],['rt4_dk3_160gkfq','vp_vault'],
    ['hd_rehab','hospital_ward'],['jbk_batch','work_bakery'],['jtt_regret','work_tattoo'],
    ['rt1_first_abi88d','conservatory_piano'],['ne_1ocgytw','ocean_deck'],['ne_m4d6ih','embassy_hall'],['ne_1q9mnac','interview_room'],['nv_1rto8zh','cram_school']])put(id,scene);
  if(!EVK.ne_1aba9mc)EVK.ne_1aba9mc=['rest','rest','rest','rest'];   // 텔레비전을 보는 장면
  for(const k in CH)if(/첫 잠수 훈련/.test(String(CH[k].title)))put(k,'ocean_floor')})();
  /* 학생·생활 이야기: 선택 뒤에도 글에 나온 곳에 머문다(선택지 순서대로) */
  for(const [id,list] of[['lt_rain',['school_gate','school_gate','school_gate']],['lt_secret',['playground','teacher_office','counsel_school']],
    ['lt_secret_w',['playground','library']],['lt_secret_l',['library','school']],['lt_secret_end',['school_gate','home']],
    ['lt_pet',['home','alley_cat','petshop']],['lt_pet_w',['vet_consult','vet_consult']],['lt_pet_l',['home','petshop']],['lt_pet_end',['home','home']],
    ['lt_trip_w',['travel_kr','travel_kr']],['lt_trip_end',['harbor_pier','harbor_pier']],['lt_blind_end',['bridge_dusk','bridge_dusk']],
    ['lt_exam_help_w',['library','library']],['lt_newkid_end',['playground','playground']],['cbg_mt',['caravan_camp','caravan_camp','caravan_camp']]])
    LRESULT[id]=list.map(sc=>{const key='pl_'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:slPoseOf(sc)};return key});

  /* 📺 가수·래퍼·아이돌 방송 사건: 고르기 전부터 그 방송 장면을 보여 준다(결과 장면과 열쇠를 다르게 두어야 결과도 4초 보인다) */
  for(const t of MDT)for(let k=0;k<4;k++)for(const [kind,scene] of[['show','music_show'],['var','variety_set'],['ad','photo_celeb']]){
    const id=`md_${t}_${kind}_${k}`;if(CH[id])put(id,scene);
  }
})();
