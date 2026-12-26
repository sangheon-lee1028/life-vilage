/* ===== 구간별 추가 이벤트: 중학생 · 군대 · 직장 ===== */
/* 조건 도우미: mid(중학생) arm(군대) isJob(직장) — 10-events.js 에 정의됨. 효과 숫자는 감으로 정한 값. */
const jobPromo=s=>{if(s.job)s.job.pay=Math.round(s.job.pay*1.08);s.flags.promo=(s.flags.promo||0)+1;s.hist.push(`${s.year} 승진`)};
EVENTS.push(
/* --- 중학생 --- */
ES('exam',3,s=>mid(s),s=>`중학교 첫 시험. 시험지가 이렇게 어려울 줄은 몰랐다. (학업 -2, 멘탈 -2)`,{grade:-2,mental:-2}),
ES('clubroom',3,s=>mid(s),s=>`수행평가 조별 과제에서 혼자 다 하게 됐다. 억울하다. (멘탈 -3, 학업 +2)`,{mental:-3,grade:2}),
ES('cafeteria',3,s=>mid(s),s=>`짝꿍과 급식 줄에서 수다를 떨다 친해졌다. (인맥 +4, 행복 +3)`,{social:4,happy:3}),
ES('election',2,s=>mid(s),s=>`반장 선거에 나갔다. 결과는… 부반장! 그래도 뿌듯하다. (인맥 +4, 스펙 +1)`,{social:4,spec:1}),
E(3,s=>mid(s),s=>`자유학기제 진로 체험에서 직업 하나가 눈에 들어왔다. (스펙 +1, 행복 +3)`,{spec:1,happy:3}),
ES('exam',3,s=>mid(s),s=>`학원 숙제가 산더미다. 새벽 두 시에 책상에서 졸았다. (학업 +3, 체력 -3, 멘탈 -2)`,{grade:3,health:-3,mental:-2}),
ES('phone',2,s=>mid(s),s=>`첫 스마트폰이 생겼다. 손에서 놓을 수가 없다. (행복 +5, 학업 -2)`,{happy:5,grade:-2}),
ES('phone',2,s=>mid(s),s=>`단톡방에서 오해가 생겨 친구와 어색해졌다. (인맥 -3, 멘탈 -3)`,{social:-3,mental:-3}),
ES('clubroom',2,s=>mid(s),s=>`동아리에 들어갔다. 처음으로 "내 자리"가 생긴 기분이다. (인맥 +5, 행복 +4)`,{social:5,happy:4}),
ES('crush',2,s=>mid(s),s=>`짝사랑이 시작됐다. 복도에서 마주칠 때마다 심장이 요동친다. (행복 +4, 멘탈 -1)`,{happy:4,mental:-1}),
ES('sprint',2,s=>mid(s)&&s.health>=55,s=>`체육 시간 달리기에서 반 1등을 했다! (체력 +3, 행복 +4, 인맥 +2)`,{health:3,happy:4,social:2}),
ES('quarrel',2,s=>mid(s),s=>`부모님과 성적 때문에 크게 다퉜다. 방문을 쾅 닫았다. (멘탈 -4, 행복 -3)`,{mental:-4,happy:-3}),
ES('sneakers',2,s=>mid(s)&&s.money<=40,s=>`친구들은 새 운동화를 샀는데 나는 못 샀다. 괜히 속상하다. (멘탈 -3)`,{mental:-3}),
ES('festival',2,s=>mid(s),s=>`학교 축제 무대에서 친구들과 춤을 췄다. 틀렸지만 박수를 받았다. (행복 +6, 인맥 +4)`,{happy:6,social:4}),

/* --- 군대 --- */
ES('bootcamp',3,s=>arm(s)&&s.stageT<=2,s=>`훈련소 입소 첫날. 머리가 짧아진 서로의 얼굴을 보고 웃음이 터졌다. (인맥 +3, 멘탈 -2)`,{social:3,mental:-2}),
ES('weeding',3,s=>arm(s),s=>`한여름 제초 작업. 땀이 비 오듯 쏟아졌다. (체력 -3, 멘탈 +1)`,{health:-3,mental:1}),
ES('snowwork',3,s=>arm(s),s=>`눈이 엄청 내렸다. 새벽부터 제설 작업이다. 끝나고 먹은 컵라면이 꿀맛이었다. (체력 -2, 행복 +3)`,{health:-2,happy:3}),
ES('ramyeon',3,s=>arm(s),s=>`생활관에서 동기들과 라면 파티를 몰래 열었다. 걸리지 않았다! (행복 +5, 인맥 +3)`,{happy:5,social:3}),
ES('visit',2,s=>arm(s)&&s.partner,s=>`애인이 면회를 왔다. 헤어질 때 눈물이 났다. (행복 +4, 멘탈 -2)`,{happy:4,mental:-2}),
ES('leave',2,s=>arm(s)&&!s.partner,s=>`첫 휴가를 나왔더니 세상이 낯설다. 친구들은 벌써 취업 얘기를 한다. (멘탈 -2, 행복 +3)`,{mental:-2,happy:3}),
ES('armyfair',3,s=>arm(s),s=>`부대 체육대회에서 중대 대표로 달렸다. 우리 중대가 이겼다! (체력 +3, 행복 +5, 인맥 +3)`,{health:3,happy:5,social:3}),
ES('mess',2,s=>arm(s),s=>`군대 짬밥이 의외로 맛있는 날이었다. 식판을 싹 비웠다. (행복 +3)`,{happy:3}),
ES('guardnight',2,s=>arm(s),s=>`야간 경계 근무 중 고라니가 튀어나와 심장이 멎는 줄 알았다. (멘탈 -1, 행복 +2)`,{mental:-1,happy:2}),
ES('armystudy',3,s=>arm(s),s=>`군 도서관에서 자격증 공부를 시작했다. 시간이 가장 값진 때다. (스펙 +3, 학업 +1)`,{spec:3,grade:1}),
ES('armystudy',2,s=>arm(s),s=>`군대에서 새로운 취미(기타·독서·헬스)를 찾았다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3}),
E(2,s=>arm(s),s=>`후임이 들어왔다. 어색하게 챙겨 주다 보니 어느새 정이 들었다. (인맥 +4, 행복 +3)`,{social:4,happy:3}),
E(2,s=>arm(s),s=>`작업 중 손목을 삐었다. 의무대에서 사흘을 쉬었다. (체력 -3, 행복 +1)`,{health:-3,happy:1}),
ES('dischargecal',2,s=>arm(s),s=>`전역이 몇 달 안 남았다. 달력에 하루씩 지우는 맛이 쏠쏠하다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3}),
ES('leave',2,s=>arm(s),s=>`포상휴가를 받아 3박 4일 외박을 나왔다. 평범한 하루가 이렇게 소중하다니. (행복 +8, 멘탈 +4)`,{happy:8,mental:4,money:-15}),
E(2,s=>arm(s)&&s.armyType==='katusa',s=>`카투사 영어 일상 대화가 술술 나온다. 미군 친구가 생겼다. (스펙 +3, 인맥 +3)`,{spec:3,social:3}),
E(2,s=>arm(s)&&s.armyType==='social',s=>`사회복무 근무지에서 어르신이 직접 만든 간식을 건네주셨다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3}),
E(2,s=>arm(s)&&s.armyType==='nco',s=>`간부 교육을 받았다. 책임이 무겁게 느껴진다. (스펙 +2, 멘탈 -2)`,{spec:2,mental:-2}),
E(2,s=>arm(s)&&s.armyType==='air',s=>`공군 비행장에서 전투기 이륙을 보았다. 가슴이 두근거렸다. (행복 +5)`,{happy:5}),

/* --- 직장 --- */
ES('firstday',3,s=>isJob(s)&&s.stageT<=2,s=>`입사 첫 주. 명함을 받고 괜히 뿌듯했다. 이름 외우기가 제일 힘들다. (행복 +4, 멘탈 -2)`,{happy:4,mental:-2}),
ES('teamdinner',3,s=>isJob(s),s=>`회식 자리에서 부장님 노래가 열 곡째다. 박수를 열심히 쳤다. (인맥 +3, 체력 -2, 멘탈 -1)`,{social:3,health:-2,mental:-1}),
ES('excel',3,s=>isJob(s),s=>`엑셀 수식 하나로 하루치 일을 10분에 끝냈다. 사수가 눈을 동그랗게 떴다. (스펙 +3, 행복 +3)`,{spec:3,happy:3}),
ES('meeting',3,s=>isJob(s),s=>`중요한 보고서에 오타를 남긴 채 제출했다. 얼굴이 새빨개졌다. (멘탈 -4, 스펙 -1)`,{mental:-4,spec:-1}),
ES('promotion',2,s=>isJob(s)&&(s.flags.promo||0)<2&&s.spec>=18,s=>`성과를 인정받아 승진했다! 월급이 올랐다. 🎉 (행복 +8, 스펙 +2)`,{happy:8,spec:2},jobPromo),
ES('overtime',3,s=>isJob(s),s=>`야근이 사흘 연속이다. 집에 오니 불을 켜기도 귀찮다. (체력 -4, 멘탈 -3)`,{health:-4,mental:-3}),
ES('lunch',2,s=>isJob(s),s=>`점심시간에 동료와 새 맛집을 찾았다. 하루의 낙이다. (행복 +4, 인맥 +2)`,{happy:4,social:2,money:-3}),
ES('meeting',2,s=>isJob(s),s=>`상사가 내 아이디어를 자기 것처럼 발표했다. 속이 부글부글한다. (멘탈 -5, 행복 -3)`,{mental:-5,happy:-3}),
ES('subway',2,s=>isJob(s),s=>`출근길 지하철이 멈췄다. 지각 사유서를 써야 한다. (멘탈 -2, 행복 -2)`,{mental:-2,happy:-2}),
E(2,s=>isJob(s),s=>`직장 동료가 좋은 소식(결혼·출산)을 전했다. 축의금을 챙겼다. (행복 +2, -10만원)`,{happy:2,money:-10}),
ES('bonus',2,s=>isJob(s)&&s.money>=300,s=>`성과급이 들어왔다! 오랜만에 가족과 근사한 식사를 했다. (행복 +6, -30만원)`,{happy:6,money:-30,social:1}),
E(2,s=>isJob(s),s=>`퇴근 후 직무 관련 온라인 강의를 들었다. 어제보다 조금 성장했다. (스펙 +2, 체력 -1)`,{spec:2,health:-1}),
ES('restday',2,s=>isJob(s),s=>`번아웃이 오는 것 같다. 월요일이 두렵다. 연차를 쓰고 푹 쉬었다. (체력 +3, 멘탈 +3, 행복 +3)`,{health:3,mental:3,happy:3}),
ES('checkup',2,s=>isJob(s)&&s.health<=45,s=>`건강검진 결과 '경과 관찰'이 나왔다. 운동을 시작해야겠다고 다짐했다. (멘탈 -2, 행복 -1)`,{mental:-2,happy:-1}),
ES('mentor',2,s=>isJob(s),s=>`신입사원이 들어왔다. 나도 모르게 사수가 되어 있다. (스펙 +2, 인맥 +3)`,{spec:2,social:3}),
ES('sunsetwalk',2,s=>isJob(s),s=>`퇴근길 노을이 예뻐서 잠깐 멈춰 섰다. 이런 날도 있다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2}),
ES('meeting',2,s=>isJob(s)&&hasT('shy'),s=>`회의에서 의견을 말하려다 목소리가 작아 묻혔다. (멘탈 -3, 인맥 -1)`,{mental:-3,social:-1}),
ES('excel',2,s=>isJob(s)&&hasT('diligent'),s=>`꼼꼼한 자료 정리 덕분에 팀장님께 칭찬을 받았다. (스펙 +3, 행복 +3)`,{spec:3,happy:3}),
ES('overtime',2,s=>isJob(s)&&hasT('lazy'),s=>`마감 직전에야 일을 시작해 밤을 새웠다. 다음엔 꼭 미리 한다고 다짐했다. (체력 -3, 멘탈 -2)`,{health:-3,mental:-2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
