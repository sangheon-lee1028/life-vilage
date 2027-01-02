/* 🗺️ 같은 직업 안에서 한 배경이 너무 자주 나오지 않게, 사건 일부를 어울리는 다른 장면으로 옮긴다.
   배경만 바꾸고 분위기 · 소품 · 간판은 그대로. 한 줄: 직업(사건(case)은 -) | 사건 이름 | 새 장면 */
/* 직업 사건은 재능별 묶음을 불러온 뒤에 생긴다: 장면을 잇기 직전(74z resolve)마다 남은 줄을 다시 적용한다 */
const EVSPREAD_LEFT=`
금융인|임원 승진|skyline_boardroom
금융인|밤샘 마감|work_corp
금융인|금융 교육|seminar_hall
금융인|첫 집 마련|home_jeonse
금융인|시장 폭락의 날|meeting_room
금융인|대형 거래|skyline_boardroom
금융인|자격증 도전|library
어린이집 교사|재롱잔치|school_stage
어린이집 교사|어린이집 재단 이사장|banquet_hall
어린이집 교사|학부모 상담|counsel_room
어린이집 교사|생일 잔치|birthdayparty
어린이집 교사|번아웃|night_bench_hall
어린이집 교사|졸업식|school_hall
회계·세무사|회계법인 대표 취임|skyline_boardroom
회계·세무사|결산철 야근|work_corp
회계·세무사|회계 부정 제보|evidence_room
회계·세무사|워라밸 고민|park
회계·세무사|스타트업 CFO 제안|garage_startup
회계·세무사|상속세 상담|counsel_room
회계·세무사|감정평가 의뢰|location_street
회계·세무사|특허 분쟁|mediation_room
엔지니어|첫 설계 검토|meeting_room
엔지니어|연구소를 이끌다|work_lab
엔지니어|해외 출장|airport
엔지니어|기술 총괄 사장 취임|skyline_boardroom
엔지니어|후배 멘토링|lounge
엔지니어|기술 대상|banquet_hall
엔지니어|설계도가 거꾸로|meeting_room
부사관|원사의 책임|briefing_room
부사관|가족과의 시간|familymeal
디자이너|디자인 스튜디오 대표 취임|skyline_boardroom
디자이너|까다로운 의뢰인|meeting_room
디자이너|번아웃|night_bench_hall
디자이너|색의 논쟁|meeting_room
디자이너|TV 인터뷰|talk_show_set
승무원|안전 교관 제안|seminar_hall
승무원|첫 기내 방송|aircraft_galley
농부|농업 법인 대표|work_farm
농부|값 폭락|night_market
농부|외로운 밤|farm_barn
농부|장비 고장|farm_tractor
농부|허수아비가|farm_field
미용사|첫 커트 시험|work_salon
미용사|내 이름의 헤어 제품|beauty_color_studio
미용사|헤어 강의 채널|work_creator
교사|반 전체가 같은 질문|school_hall
교사|첫 공개수업|tiered_lecture_hall
극지 연구원|기나긴 겨울밤|aurora_camp
극지 연구원|위성 통신 장애|bunker_ops
극지 연구원|빙하 속도 측정|glacier_crossing
해양 탐사원|고래와의 만남|ocean_sub
해양 탐사원|잠수정 조종 자격|ocean_lab
해양 탐사원|열수 분출구|ocean_sub
마술사|토크쇼 게스트|talk_show_set
마술사|자선 공연|magic_stage
마술사|거리에서의 첫 공연|night_market
미스코리아|한복 심사|dressing_room
미스코리아|지역 예선 무대|concert_hall
소믈리에|와인 시음회|wine_tasting
소믈리에|해외 와인 연수|vineyard
소믈리에|마스터 소믈리에 시험|seminar_hall
바리스타|카페 브랜드 대표|skyline_boardroom
바리스타|바리스타 아카데미|shop_cafe
곡예사|서커스 방송 출연|talk_show_set
곡예사|해외 투어 계약|meeting_room
래퍼|가사를 잊었다|work_record
래퍼|힙합 레전드|concert_hall
전투기 조종사|야간 비행 훈련|jet_cockpit
전투기 조종사|편대 리더의 결정|briefing_room
운동선수|개막식 기수|opening_ceremony_site
피아니스트|클래식 방송|talk_show_set
피아니스트|어린 제자|piano_studio
판사|대법관 취임|supreme_court
판사|소년 재판|dusk_courtroom
경찰관|야간 근무 동료들|night_precinct
경찰관|실종 아동 수색|park
소방관|옥상 위의 사람|rooftop
소방관|고양이는 내려오지|park
치과의사|고급 임플란트 상담|counsel_room
약사|건강기능식품 유혹|night_pharmacy
약사|의심스러운 처방전|pharmacy
외교관|통역의 한마디|embassy_hall
외교관|환경 협약 협상|assembly
외교관|통상 협상 테이블|negotiation
기자|팩트체크|work_news
기자|데스크의 선택|meeting_room
건축·정비|회사 대표 취임|skyline_boardroom
건축·정비|클래식카 복원|work_garage
특수부대|혹한 생존|sf_survive
특수부대|임무 후의 밤|barracks
특수부대|북부 급습 작전|sf_brief
프로게이머|슬럼프|night_bench_hall
프로게이머|후배 코칭|lounge
프로게이머|첫 공식 경기|esports
프로게이머|해설 제안|radio_booth
화가·사진작가|첫 전시|date_gallery
화가·사진작가|미술관 설립|museum_gala
화가·사진작가|인물 사진|work_photo
미용·뷰티|뷰티 브랜드 론칭|banquet_hall
미용·뷰티|손목 통증|calm_room
-|case_celeb|courthouse_steps
-|case_j_celeb|courthouse_steps
-|case_j_jury|deliberation_room
-|case_j_divorce|mediation_room
-|case_villain_f|dusk_courtroom
-|case_j_theft|dusk_courtroom
-|case_abuse|counsel_room
-|case_innocent_f|evidence_room
-|case_divorce|mediation_room
-|case_wage|work_law
-|case_grandpa_after|home_study
-|case_drunk|counsel_room
-|case_fire_rookie_f|fire_station
-|case_fire_gas|alley
-|case_pol_stalk_f|night_precinct
-|case_pol_colleague_f|patrol
극지 연구원|첫 현장 실습|ice_core_camp
고고학자|첫 발굴|cave_dig
판사|세간의 이목|court_corridor
전투기 조종사|첫 단독 비행|flight_gear_room
전투기 조종사|신형 훈련기 시험|carrier_deck
전투기 조종사|재난 지원 비행|relief_airlift_apron
전투기 조종사|후배 교육|pilot_briefing_class
한의사|한의원 개원|hanok_yard
수의사|유기견 보호소|stray_dog_shelter
크리에이터|첫 영상 업로드|creator_first_room
해양 탐사원|새 탐사 구역|yacht_deck
개발자|사이드 프로젝트 대박|coworking_loft
전투기 조종사|비행단장의 마지막 비행|tarmac
금융인|보이스피싱 의심|gold_vault
검사|첫 사건 기록|archive_stacks
어린이집 교사|현장 학습|field_trip_hill
`.trim().split('\n');
function evSpread(){for(let i=0;i<EVSPREAD_LEFT.length;i++){
  const line=EVSPREAD_LEFT[i];
  const [job,title,scene]=line.split('|'),j=job==='-'?null:job;
  const r=EVD.find(x=>x[0]===j&&x[1]===title)||(j&&EVD.find(x=>x[0]===j&&x[1].includes(title)));
  if(!r)continue;
  const p=String(r[2]).split('|');p[0]=scene;r[2]=p.join('|');EVSPREAD_LEFT.splice(i--,1);
}}
