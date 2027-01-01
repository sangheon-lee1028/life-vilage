/* ===== 구간별 추가 이벤트: 연애 · 결혼 · 육아 (장면은 72-scenes-love-family.js) ===== */
/* 아이는 '낳기' 명령이 아니라 가족으로 찾아온다(kidsList). 결혼은 18세(2018년) 이후. 표현은 일상·감정 위주. */
const dating=s=>s.partner&&!s.married&&civ(s)&&ag(s)>=14;
const wed=s=>s.married&&civ(s);
const kidAny=s=>(s.kidsList||[]).length>0&&civ(s);
const kn=(s,a,b)=>{const k=kidIn(s,a,b);return k?nim(k.name):'아이'};
EVENTS.push(
/* --- 연애 --- */
ES('datecinema',3,s=>dating(s)&&ag(s)>=15,s=>`${lv(s)}와 영화관에 갔다. 팝콘을 나눠 먹다 손이 스쳤다. (행복 +6, -10만원)`,{happy:6,money:-10}),
ES('datecafe',3,dating,s=>`${lv(s)}와 카페에서 두 시간 넘게 수다를 떨었다. 할 말이 끝이 없다. (행복 +5, 멘탈 +2, -5만원)`,{happy:5,mental:2,money:-5}),
ES('dateriver',2,s=>dating(s)&&ag(s)>=17,s=>`노을 진 강변을 ${lv(s)}와 나란히 걸었다. 말없이 있어도 좋았다. (행복 +7, 멘탈 +3)`,{happy:7,mental:3}),
ES('handhold',3,s=>s.partner&&sch(s)&&ag(s)>=14,s=>`하교길에 ${lv(s)}와 처음으로 손을 잡았다. 손에 땀이 났다. (행복 +7, 인맥 +1)`,{happy:7,social:1}),
ES('anniversary',2,dating,s=>`100일 기념일. 서툴게 준비한 선물과 작은 케이크에 서로 웃음이 터졌다. (행복 +8, -10만원)`,{happy:8,money:-10}),
ES('couplefight',2,s=>dating(s)&&s.mental<=75,s=>`사소한 일로 ${lv(s)}와 크게 다퉜다. 우산도 없이 비를 맞고 돌아왔다. (멘탈 -4, 행복 -4)`,{mental:-4,happy:-4}),
ES('makeup',2,s=>dating(s)&&(s.flags.lovefight||0)>=0,s=>`먼저 사과했더니 ${lv(s)}도 눈이 빨개져서 웃었다. 꽃 한 송이를 건넸다. (행복 +6, 멘탈 +3)`,{happy:6,mental:3,money:-3}),

/* --- 결혼 생활 --- */
ES('honeymoon',3,s=>wed(s)&&!s.flags.honey,s=>`신혼여행을 다녀왔다. 낯선 바닷가에서 둘이 보낸 노을을 오래 기억할 것 같다. (행복 +10, 멘탈 +4, -100만원)`,{happy:10,mental:4,money:-100},s=>{s.flags.honey=1}),
ES('newlyhome',3,s=>wed(s)&&!s.flags.newhome,s=>`신혼집에 짐을 풀었다. 이삿짐 박스 사이에서 라면을 끓여 먹었는데 세상에서 제일 맛있었다. (행복 +8)`,{happy:8,money:-20},s=>{s.flags.newhome=1}),
ES('housework',3,wed,s=>`둘이 나란히 저녁을 만들고 설거지를 나눠 했다. 평범한 하루가 소중하다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2}),
ES('budget',2,s=>wed(s)&&s.money<=120,s=>`부부가 머리를 맞대고 가계부를 썼다. 빠듯하지만 같이 하니 덜 무섭다. (멘탈 -1, 인맥 +1, 스펙 +1)`,{mental:-1,spec:1}),
ES('anniversary',2,wed,s=>`결혼기념일. 작은 케이크와 편지를 주고받았다. (행복 +8, -10만원)`,{happy:8,money:-10}),
ES('couplefight',2,s=>wed(s)&&s.mental<=70,s=>`집안일 분담 문제로 크게 다퉜다. 서로 말없이 등을 돌렸다. (멘탈 -4, 행복 -4)`,{mental:-4,happy:-4}),
ES('makeup',3,s=>wed(s)&&s.mental<=85,s=>`등을 돌리고 누웠다가, 먼저 "미안해" 하고 말을 꺼냈다. 배우자도 한참 뒤에 "나도"라고 답했다. (행복 +5, 멘탈 +4)`,{happy:5,mental:4}),
ES('makeup',2.5,wed,s=>`다툰 다음 날 아침, 식탁 위에 말없이 놓인 따뜻한 국 한 그릇. 그것만으로 마음이 풀렸다. (행복 +5, 멘탈 +3)`,{happy:5,mental:3}),
ES('makeup',2,s=>wed(s)&&s.kidsList&&s.kidsList.length>0,s=>`아이가 잠든 뒤 거실에서 마주 앉아 서로의 서운했던 점을 차분히 털어놓았다. 부모가 된다는 건 함께 배우는 일이다. (행복 +4, 멘탈 +4)`,{happy:4,mental:4}),
ES('makeup',2,wed,s=>`사소한 일로 상한 마음을 두고 둘이 동네 밤길을 걸었다. 말없이 손을 잡자 서운함이 슬그머니 녹았다. (행복 +5, 멘탈 +3)`,{happy:5,mental:3}),
ES('dateriver',2,wed,s=>`아이 없이 오랜만에 둘이서 산책을 나왔다. 처음 만났을 때 이야기를 꺼냈다. (행복 +6, 멘탈 +3)`,{happy:6,mental:3}),

/* --- 육아 --- */
ES('babycry',3,s=>kidIn(s,0,1)&&civ(s),s=>`새벽 세 시, ${kn(s,0,1)}가 또 울었다. 부부가 번갈아 안고 달랬다. (체력 -5, 멘탈 -3)`,{health:-5,mental:-3}),
ES('babyroom',2,s=>kidIn(s,0,1)&&civ(s),s=>`아기방 모빌 아래서 ${kn(s,0,1)}의 잠든 얼굴을 한참 들여다봤다. (행복 +7, 멘탈 +3)`,{happy:7,mental:3}),
ES('hospital',2,s=>kidIn(s,0,4)&&civ(s),s=>`${kn(s,0,4)}의 열이 안 떨어져 한밤중에 병원에 달려갔다. 다행히 큰 병은 아니었다. (멘탈 -5, -20만원)`,{mental:-5,money:-20}),
ES('daycare',2,s=>kidIn(s,2,4)&&civ(s),s=>`어린이집 앞에서 ${kn(s,2,4)}가 손을 놓지 않았다. 돌아서는 발걸음이 무겁다. (멘탈 -3, 행복 +1)`,{mental:-3,happy:1}),
ES('playground',3,s=>kidIn(s,2,6)&&civ(s),s=>`놀이터에서 ${kn(s,2,6)}와 미끄럼틀을 스무 번쯤 탔다. (행복 +6, 체력 -3)`,{happy:6,health:-3},s=>{(s.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+3))}),
ES('bedtime',3,s=>kidIn(s,2,8)&&civ(s),s=>`잠자리에서 동화책을 읽어 주다 ${kn(s,2,8)}보다 먼저 잠들 뻔했다. (행복 +5, 체력 -1)`,{happy:5,health:-1},s=>{(s.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+3))}),
ES('birthday',3,s=>kidAny(s)&&(s.kidsList||[]).some(k=>s.year-k.born>=1&&s.year-k.born<=12),s=>`${nim((s.kidsList||[]).find(k=>s.year-k.born>=1)?.name||'아이')}의 생일. 서툰 솜씨로 만든 케이크에 촛불을 불었다. (행복 +8, -10만원)`,{happy:8,money:-10}),
ES('recital',2,s=>kidIn(s,4,7)&&civ(s),s=>`${kn(s,4,7)}의 발표회. 객석에서 연신 손을 흔들었다. (행복 +8)`,{happy:8}),
ES('hangul',2,s=>kidIn(s,5,8)&&civ(s),s=>`${kn(s,5,8)}가 삐뚤빼뚤한 글씨로 "사랑해"라고 써 주었다. (행복 +9)`,{happy:9}),
ES('schoolbag',2,s=>kidIn(s,5,8)&&civ(s),s=>`입학 준비로 ${kn(s,5,8)}와 책가방을 골랐다. 시간이 참 빠르다. (행복 +4, -20만원)`,{happy:4,money:-20}),
ES('entrance',2,s=>kidIn(s,6,8)&&civ(s),s=>`${kn(s,6,8)}의 초등학교 입학식. 커다란 가방을 멘 뒷모습이 믿기지 않았다. (행복 +8, 멘탈 +2)`,{happy:8,mental:2}),
ES('sportsday',2,s=>kidIn(s,7,12)&&civ(s),s=>`${kn(s,7,12)}의 운동회에서 목이 쉬도록 응원했다. (행복 +7, 체력 -2)`,{happy:7,health:-2}),
ES('babycry',2,s=>kidAny(s)&&s.stage==='job',s=>`야근하고 돌아온 밤, 아이가 깨어 있었다. 피곤해도 품에 안아 주었다. (체력 -3, 행복 +4)`,{health:-3,happy:4})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
