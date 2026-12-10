/* ===== 도감 확장: 겪은 장면(경험) · 여러 인생에 걸쳐 모으는 칸(수집) ===== */
(function(){
  const sn=ids=>()=>(Array.isArray(ids)?ids:[ids]).some(i=>S.seen&&S.seen[i]);
  const ex=(id,cat,ico,name,rar,hint,desc,ids)=>DEX.push({id:'x:'+id,cat,ico,name,rar,hint,desc,test:sn(ids)});
  // 경험 (한 번이라도 겪으면 채워진다)
  ex('confess','경험','💌','첫 고백',1,'용기를 내어 마음을 전하기','떨리는 목소리로 처음 마음을 고백했다.','confess');
  ex('breakup','경험','💔','첫 이별',1,'사랑이 끝나는 순간','소중했던 사람과 이별했다. 아프지만 단단해지는 시간이었다.','breakup');
  ex('proposal','경험','💍','프러포즈의 순간',2,'평생을 약속하는 날','반지를 건네는 손이 떨렸다. 대답은 "응"이었다.','proposal');
  ex('honeymoon','경험','🏝️','신혼여행',2,'결혼 뒤 둘만의 여행','둘만의 첫 여행에서 오래 기억될 석양을 봤다.','honeymoon');
  ex('csat','경험','📝','수능 날 아침',1,'고3의 가장 긴 하루','손이 시릴 만큼 긴장한 채 시험장 앞에 섰다.','csatday');
  ex('grad','경험','🎓','졸업식의 꽃다발',1,'학창 시절을 마무리하는 날','교문 앞에서 꽃다발을 안고 사진을 찍었다.',['hsgrad','univgrad']);
  ex('relay','경험','🏃','체육대회 계주 주자',1,'학교 운동장의 승부','바통을 쥔 손에 반 친구들의 함성이 실렸다.','sportsdayrun');
  ex('booth','경험','🎪','축제 부스 운영',1,'학교 축제에서 부스 열기','교실 하나를 통째로 가게로 바꿔 축제를 열었다.','festbooth');
  ex('trip_sing','경험','🎤','수학여행 장기자랑',1,'수학여행 밤의 무대','친구들과 목청껏 노래하던 그 밤을 잊지 못한다.','tripsing');
  ex('appendix','경험','🏥','맹장이 터진 날',2,'멀쩡하다 갑자기 닥치는 병','갑작스러운 복통, 응급실, 수술. 건강의 소중함을 배웠다.','ill_appendix');
  ex('accident','경험','🚨','교통사고를 목격하다',2,'길에서 마주친 큰 사고','사고 현장을 지켜본 날, 삶이 얼마나 갑작스러운지 느꼈다.','accident');
  ex('typhoon','경험','🌀','태풍이 지나간 밤',2,'거센 바람이 부는 날','창문이 흔들리던 밤을 무사히 지나왔다.','typhoon');
  ex('chuseok','경험','🌕','추석 가족 모임',1,'9월, 가족이 모이는 날','송편을 빚고 큰절을 하던 명절을 보냈다.','chuseok');
  ex('fender','경험','🚗','첫 접촉사고',1,'운전이 서툰 시기','범퍼가 살짝 긁혔다. 심장은 크게 두근거렸다.','carfender');
  ex('blood','경험','🩸','헌혈의 날',1,'작은 나눔 하나','누군가를 살릴지도 모를 한 팩을 건넸다.','blooddrive');
  ex('busking','경험','🎸','거리 공연',2,'사람들 앞에서 노래하기','작은 스피커와 마이크로 거리에서 노래했다.','busking');
  ex('stock1','경험','📊','첫 주식 투자',1,'처음 종목을 사 보면','처음으로 내 돈이 시장에 들어갔다.','stockbuy');
  ex('stockdown','경험','📉','주식 폭락의 날',2,'시장이 크게 흔들릴 때','빨갛던 화면이 파랗게 변하는 걸 지켜봤다.','stockdown');
  ex('petadopt','경험','🐕','새 가족, 반려동물',1,'동물을 가족으로 맞기','작은 생명이 우리 집의 가족이 되었다.','petadopt');
  ex('rapbattle','경험','🎤','랩 배틀',2,'무대 위의 말싸움','박자에 실은 가사로 상대를 마주했다.','rapbattle');
  ex('sfhell','경험','🔥','지옥 훈련 수료',3,'특수부대의 가장 혹독한 주','한계까지 몰아붙인 훈련을 끝내고 베레모를 받았다.','sfhell');
  ex('sfjump','경험','🪂','고공 강하',3,'특수부대의 하늘 훈련','수천 미터 상공에서 낙하산을 펼쳤다.','sfjump');
  ex('sfinfil','경험','🌑','어둠 속 침투',3,'특수부대의 실전 임무','어둠에 몸을 숨기고 적지로 향했다.','sfinfil');
  ex('daedong','경험','🎆','대동제의 밤',1,'대학교 축제의 밤','캠퍼스 가득한 불빛 아래 친구들과 어울렸다.','daedongje');
  ex('mt','경험','🏕️','대학 MT',1,'대학 동기들과 떠나는 1박 2일','밤새 게임하고 이야기하던 첫 MT.','mt');
  ex('scamcall','경험','📞','수상한 전화',1,'낯선 번호의 달콤한 제안','"검찰입니다"로 시작하는 전화를 침착하게 끊었다.','scamcall');
  ex('snow','경험','❄️','첫눈',1,'겨울의 첫눈이 내리는 날','손바닥에 내려앉은 첫눈을 보며 소원을 빌었다.','firstsnow');
  ex('cherry','경험','🌸','벚꽃 구경',1,'봄의 한가운데','꽃잎이 흩날리는 길을 천천히 걸었다.','cherry');
  ex('xmas','경험','🎄','크리스마스',1,'겨울의 반짝이는 하루','불빛이 반짝이는 거리에서 크리스마스를 보냈다.','xmas');
  // 어두운 길 (경고 · 회복의 기록)
  ex('gamble','어두운 길','🎰','도박의 유혹',2,'쉬운 돈의 위험','한순간의 유혹이 얼마나 위험한지 알게 되었다.','gamble');
  ex('dui','어두운 길','🍺','음주 운전 단속',2,'술과 운전은 함께하면 안 돼요','음주 운전의 위험을 몸으로 겪었다. 다시는 있어선 안 될 일이다.','duiroad');
  ex('scam1','어두운 길','🧾','사기를 당하다',2,'달콤한 말 뒤의 함정','믿었던 말에 속아 큰 손해를 봤다.','scam');
  ex('divorce1','어두운 길','🥀','이혼',2,'결혼의 끝','함께하던 길을 따로 걷기로 했다.','divorce');
  ex('hermit1','어두운 길','🚪','은둔의 시간',2,'사람을 피해 숨은 시간','문을 닫고 오래 혼자였다. 그리고 다시 문을 열었다.','hermit');
  ex('runaway1','어두운 길','🎒','가출',2,'집을 나서던 날','답답한 집을 떠났지만 돌아갈 곳이 그리워졌다.','runaway');
  ex('blackout1','어두운 길','🌃','필름이 끊긴 밤',1,'너무 많이 마신 밤','다음 날 아침의 후회가 오래 남았다.','blackout');
  ex('dropout1','특별','🚪','자퇴의 용기',2,'학교를 떠나 다른 길 찾기','정해진 길에서 벗어나 나만의 길을 찾기로 했다.','dropout');
  // 수집 (여러 인생에 걸쳐 모은다)
  const col=(id,ico,name,rar,hint,desc,ids)=>DEX.push({id:'c:'+id,cat:'수집',ico,name,rar,hint,desc,prog:()=>[metaSeen(ids),ids.length],test:()=>metaSeen(ids)>=ids.length});
  col('ill','🩺','병원 단골',3,'11가지 갑작스러운 병을 모두 겪기 (인생이 달라도 쌓여요)','맹장, 수두, 독감, 장염… 몸이 보내는 신호를 모두 겪었다.',['ill_appendix','ill_pox','ill_flu','ill_gastro','ill_allergy','ill_faint','ill_ear','ill_chest','ill_dental','ill_eye','ill_checkup']);
  col('sports','🏅','체육대회 올라운더',2,'체육대회의 모든 종목 겪기','계주, 공 던지기, 응원, 휴식까지 체육대회를 즐겼다.',['sportsdayrun','sportsdayball','sportsdaycheer','sportsdayrest']);
  col('trip','🚌','수학여행 베테랑',2,'수학여행의 모든 순간 겪기','노래, 춤, 응원, 숙소 베개 싸움까지 모두 즐겼다.',['tripsing','tripdance','tripcheer','triproom']);
  col('dates','🌹','데이트 마스터',3,'아홉 가지 데이트 코스를 모두 겪기','영화관부터 도서관까지, 아홉 번의 데이트가 추억이 되었다.',['datecinema','daterestaurant','dateriver','dategallery','datepicnic','datetower','datebook','datecafe','campusdate']);
  col('sf','🦅','특수부대 풀코스',3,'특수부대 훈련과 작전의 모든 단계 겪기','사격, 유격, 지옥 훈련, 강하, 침투, 훈장까지 모든 단계를 마쳤다.',['sfrange','sfyugyuk','sfhell','sfjump','sfsurvive','sfbrief','sfinfil','sfbattle','sfmedal']);
  col('hobby','🎨','취미 부자',2,'다섯 가지 취미 모두 즐기기','그림, 요리, 음악, 글쓰기, 사진까지 취미의 폭을 넓혔다.',['hobbyart','hobbycook','hobbymusic','hobbywrite','hobbyphoto']);
  col('study','📚','공부의 달인',1,'여섯 과목 모두 공부해 보기','국어부터 코딩까지 모든 과목에 도전했다.',['studykor','studymath','studyeng','studysci','studysoc','studycode']);
  col('pet','🐾','동물 친구',1,'반려동물과 네 가지 시간을 보내기','입양, 산책, 놀이, 병원까지 동물 가족을 돌봤다.',['petadopt','petwalk','petplay','pethospital']);
  col('season','🍂','사계절 이벤트',2,'계절의 다섯 가지 풍경 겪기','벚꽃, 첫눈, 해돋이, 크리스마스, 추석을 모두 지나왔다.',['cherry','firstsnow','sunrise','xmas','chuseok']);
  col('campus','🏫','캠퍼스 라이프',2,'대학 생활의 일곱 장면 겪기','새내기 배움터부터 대동제까지 캠퍼스를 누볐다.',['orientation','clubfair','daedongje','mt','campusdate','studygroup','jobfair']);
  const jobCol=(id,n,rar,hint,desc)=>DEX.push({id:'c:'+id,cat:'수집',ico:'💼',name:`직업 ${n}종 경험`,rar,hint,desc,prog:()=>[Math.min(n,metaJobs()),n],test:()=>metaJobs()>=n});
  jobCol('job5',5,2,'다섯 가지 직업을 거치기 (인생이 달라도 쌓여요)','다섯 가지 일터를 거치며 폭넓은 경험을 쌓았다.');
  jobCol('job15',15,3,'열다섯 가지 직업 거치기','열다섯 가지 직업을 경험한 진짜 다재다능한 사람.');
  jobCol('job30',30,4,'서른 가지 직업 거치기','서른 가지 직업을 경험했다. 세상의 일터를 모두 아는 사람.');
  const liveCol=(id,n,rar,desc)=>DEX.push({id:'c:'+id,cat:'수집',ico:'🌱',name:`인생 ${n}번 완주`,rar,hint:`새 인생을 ${n}번 끝까지 살아 보기`,desc,prog:()=>[Math.min(n,metaLoad().lives),n],test:()=>metaLoad().lives>=n});
  liveCol('life3',3,1,'세 번의 인생을 끝까지 지켜봤다.');liveCol('life10',10,2,'열 번의 인생을 끝까지 지켜봤다. 어떤 삶도 다르지 않았다.');liveCol('life30',30,3,'서른 번의 인생을 끝까지 지켜본 진정한 관찰자.');
  const dexHave=()=>{const r=dexLoad();return DEX.filter(e=>r[e.id]).length};   // 지운 칸의 옛 기록은 세지 않는다
  DEX.push({id:'c:half',cat:'수집',ico:'📖',name:'도감 절반 달성',rar:3,hint:'도감의 절반을 채우기',desc:'도감의 절반을 채운 탐험가가 되었다.',prog:()=>[Math.min(dexHave(),Math.ceil(DEX.length/2)),Math.ceil(DEX.length/2)],test:()=>dexHave()>=Math.ceil(DEX.length/2)});
})();
