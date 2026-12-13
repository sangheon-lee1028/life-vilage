/* ===== 🏘️ 생활 사건 전용 장면 (54-life-stories.js 의 lt_ 이벤트) =====
 * 예전에는 생활 사건 16개가 평범한 장소 10곳을 같이 썼다(월세·층간소음·헤어진 사람·룸메이트·중고거래 5개가 모두 같은 '집').
 * 이제 사건처럼 장소 위에 그 이야기만의 소품·팻말·분위기를 얹고, 선택지마다 결과 장면이 따로 나온다(이벤트마다 4장면).
 * 형식은 74-evcore.js 의 EVS: '기본장면|분위기|소품+소품|팻말|포즈|옷'. 직업 대신 null 을 쓰면 이벤트 id 로 바로 잇는다. */
EVS(null,'lt_elder','apt_corridor||heart|이웃 할머니');            // 👵 이웃 할머니의 짐: 전용 아파트 복도(world3d 05-0830-rooms5-apt.js). 박스 더미·손수레·할머니가 장면에 있다
EVS(null,'lt_rent','home_oneroom|dim|docs+phone+money|월세 인상');   // 🏠 월세 인상 통보
EVS(null,'lt_neighbor','home_jeonse|night|alarm+moon+chatbub|층간소음'); // 🏢 층간소음: 한밤중 쿵쿵
EVS(null,'lt_dream','rooftop||sunrise+star+books|꿈 vs 현실');      // ✨ 꿈 vs 현실: 옥상의 새벽
EVS(null,'lt_vote','school_hall||flag+board+crowd|투표소');         // 🗳️ 한 표의 무게: 학교 강당이 투표소가 된다
EVS(null,'lt_blind','date_cafe||heart+plant+food|소개팅');          // 💘 소개팅
EVS(null,'lt_exgf','home_oneroom|night|phone+chatbub+rain|그 사람의 연락'); // 📱 헤어진 사람의 연락: 비 오는 밤
EVS(null,'lt_marathon','sport_run||crowd+flag+confetti|마라톤');    // 🏃 마라톤 신청
EVS(null,'lt_hosp','hospital_ward||food+plant+heart|병문안');       // 🏥 친구 병문안
EVS(null,'lt_hangang','hangang|night|food+lantern+neon|한강 치맥');  // 🍗 한강 치맥
EVS(null,'lt_reunion','drink_pocha||crowd+food+balloon|동창회');     // 🥂 동창회
EVS(null,'lt_roommate','home_share|dim|chatbub+clock+stack|룸메이트'); // 🛏️ 룸메이트 갈등
EVS(null,'lt_kiosk','shop_conv||screen+chatbub+crowd|키오스크');     // 🧾 키오스크 앞에서
EVS(null,'lt_wallet','alley||money+docs+phone|주운 지갑');            // 👛 길에서 주운 지갑
EVS(null,'lt_scamsale','subway||phone+money+crate|중고거래');         // 🛒 중고거래의 유혹: 역 앞 직거래
EVS(null,'lt_lottery','shop_conv|night|money+sparkle+star|로또 한 장'); // 🎟️ 로또 한 장
/* 선택지마다 손으로 만든 결과 장면 (EVK 보다 먼저 쓴다 · 54-life-stories.js LQ) */
const LRESULT={
  lt_elder:['lt_elder_carry','lt_elder_elev','lt_elder_staff']   // 💪 박스를 들어 집 앞까지 · 🛗 엘리베이터 문을 잡아 드린다 · 📞 관리사무소에 연락한다
};
W3_MAP.lt_elder_carry={scene:'apt_carry',pose:'carry'};   // 주인공이 박스를 안고 1201호 앞, 할머니가 문 앞에서 반긴다
W3_MAP.lt_elder_elev={scene:'apt_elev',pose:'idle'};      // 열린 엘리베이터 안에 할머니와 손수레, 주인공은 버튼 옆
W3_MAP.lt_elder_staff={scene:'apt_staff',pose:'idle'};    // 관리 직원이 손수레를 밀고, 주인공은 한 걸음 뒤에서
