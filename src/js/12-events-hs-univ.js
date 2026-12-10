/* ===== 구간별 추가 이벤트: 고등학생 · 대학생 (장면은 71-scenes-hs-univ.js, 일부는 기존 장면 재사용) ===== */
/* 조건 도우미: hi(고등학생) uni(대학생) — 10-events.js. 효과 숫자는 감으로 정한 값. */
const lastUniv=s=>uni(s)&&(s.univT||0)>=(s.univLen||16)-2;
EVENTS.push(
/* --- 고등학생 --- */
ES('nightstudy',3,s=>hi(s),s=>`야간자율학습 시간. 형광등 아래에서 졸음과 싸웠다. (학업 +3, 체력 -2)`,{grade:3,health:-2}),
ES('mockexam',3,s=>hi(s),s=>`모의고사 성적표가 나왔다. 숫자 하나에 하루 기분이 오르내린다. (학업 +1, 멘탈 -3)`,{grade:1,mental:-3}),
ES('counsel',2,s=>hi(s),s=>`담임선생님과 진로 상담을 했다. 막연했던 미래가 조금 또렷해졌다. (스펙 +2, 멘탈 +2)`,{spec:2,mental:2}),
ES('skipclass',2,s=>hi(s)&&s.mental<=60,s=>`답답한 마음에 옥상에 올라가 하늘을 봤다. 바람이 시원했다. (멘탈 +4, 학업 -1)`,{mental:4,grade:-1}),
ES('fieldtrip',2,s=>hi(s),s=>`수학여행 버스 안에서 노래 부르며 웃었다. 이런 날이 다시 올까. (행복 +7, 인맥 +5)`,{happy:7,social:5,money:-30}),
ES('academy',3,s=>hi(s),s=>`학원 마치고 집에 가는 길, 밤 열한 시. 간판 불빛만 환하다. (학업 +3, 체력 -3, 멘탈 -1)`,{grade:3,health:-3,mental:-1,money:-10}),
ES('cafeteria',2,s=>hi(s),s=>`급식 메뉴가 돈가스였다! 줄이 끝도 없다. (행복 +4, 인맥 +2)`,{happy:4,social:2}),
ES('crush',2,s=>hi(s)&&!s.partner,s=>`쉬는 시간에 눈이 마주쳤다. 그 뒤로 수업이 하나도 들어오지 않는다. (행복 +4, 학업 -1)`,{happy:4,grade:-1}),
ES('festival',2,s=>hi(s),s=>`학교 축제 무대. 떨렸지만 박수를 받았다. (행복 +6, 인맥 +4)`,{happy:6,social:4}),
ES('clubroom',2,s=>hi(s),s=>`동아리 발표회를 준비하며 친구들과 밤늦게까지 남았다. (인맥 +4, 스펙 +2, 행복 +3)`,{social:4,spec:2,happy:3}),
ES('record',2,s=>hi(s),s=>`생활기록부에 적을 봉사활동 시간을 채웠다. 뜻밖에 보람이 있었다. (스펙 +3, 행복 +2)`,{spec:3,happy:2}),
ES('techlab',3,s=>hi(s)&&s.hsType==='tech',s=>`실습실에서 자격증 실기를 연습했다. 손에 기술이 붙는다. (스펙 +4, 행복 +2)`,{spec:4,happy:2}),
ES('sportstrain',3,s=>hi(s)&&s.hsType==='sports',s=>`새벽 운동장에서 체대 입시 실기 훈련을 했다. 숨이 턱까지 찼다. (체력 +5, 멘탈 -1)`,{health:5,mental:-1}),
ES('labclass',3,s=>hi(s)&&s.hsType==='special',s=>`특목고 실험 수업에서 밤새 보고서를 썼다. 눈이 따갑다. (학업 +3, 스펙 +2, 체력 -2)`,{grade:3,spec:2,health:-2}),
ES('csatday',3,s=>hi(s)&&s.stageT>=10,s=>`수능 날 아침. 후배들의 응원을 받으며 교문을 들어섰다. 심장이 쿵쾅거린다. (멘탈 -3, 행복 +1)`,{mental:-3,happy:1}),
ES('csatdone',2,s=>hi(s)&&s.stageT>=10,s=>`수능이 끝났다. 해방감에 아무 생각도 안 나다가 노을을 오래 바라봤다. (행복 +6, 멘탈 +4)`,{happy:6,mental:4}),
ES('hsgrad',3,s=>hi(s)&&s.stageT>=11,s=>`고등학교 졸업식. 친구들과 꽃다발을 들고 사진을 찍었다. 울컥했다. (행복 +6, 인맥 +4, 멘탈 +3)`,{happy:6,social:4,mental:3}),
ES('phone',2,s=>hi(s),s=>`새벽까지 영상을 보다 늦잠을 잤다. 지각이다. (행복 +3, 학업 -2)`,{happy:3,grade:-2}),

/* --- 대학생 --- */
ES('orientation',3,s=>uni(s)&&(s.univT||0)<=1,s=>`신입생 OT. 선배들이 이름표를 달아 주고 모두 낯설지만 설렜다. (인맥 +5, 행복 +4)`,{social:5,happy:4}),
ES('lecture',3,s=>uni(s),s=>`대형 강의실 뒷자리에서 졸다가 교수님과 눈이 마주쳤다. (학업 -1, 멘탈 -1, 행복 +1)`,{grade:-1,mental:-1,happy:1}),
ES('cram',3,s=>uni(s),s=>`중간고사 기간. 도서관 자리를 잡으려고 새벽에 줄을 섰다. (학업 +4, 체력 -3)`,{grade:4,health:-3}),
ES('campuscafe',2,s=>uni(s),s=>`학식 메뉴가 의외로 맛있었다. 친구들과 줄을 서서 먹었다. (행복 +3, 인맥 +2)`,{happy:3,social:2,money:-3}),
ES('mt',2,s=>uni(s)&&s.money>=20,s=>`과 MT. 캠프파이어 앞에서 기타 소리에 맞춰 노래를 불렀다. (인맥 +6, 행복 +6, -20만원)`,{social:6,happy:6,money:-20}),
ES('clubfair',2,s=>uni(s),s=>`동아리 박람회에서 이것저것 구경하다 한 곳에 가입했다. (인맥 +5, 행복 +3)`,{social:5,happy:3}),
ES('teamproject',3,s=>uni(s),s=>`조별과제. 조원 한 명이 잠수를 탔다. 결국 내가 밤새 이어 붙였다. (학업 +2, 멘탈 -4, 체력 -2)`,{grade:2,mental:-4,health:-2}),
ES('daedongje',2,s=>uni(s),s=>`대동제 주점에서 후배들과 전을 부쳤다. 학교가 하루 종일 들썩였다. (행복 +7, 인맥 +5, -10만원)`,{happy:7,social:5,money:-10}),
ES('dorm',3,s=>uni(s),s=>`자취방에서 혼자 라면을 끓였다. 조용하지만 이 자유가 좋다. (행복 +2, 멘탈 +1)`,{happy:2,mental:1,money:-5}),
ES('scholar',2,s=>uni(s)&&s.grade>=65,s=>`성적우수장학금을 받았다! 부모님께 제일 먼저 전화를 드렸다. (행복 +8, +100만원)`,{happy:8,money:100,spec:1}),
ES('intern',2,s=>uni(s)&&(s.univT||0)>=6,s=>`인턴 첫날. 출입증을 목에 걸자 어른이 된 것 같았다. (스펙 +4, 멘탈 -2)`,{spec:4,mental:-2}),
ES('profoffice',2,s=>uni(s),s=>`교수님 연구실에서 진로 면담을 했다. 생각지 못한 조언을 들었다. (스펙 +2, 멘탈 +2)`,{spec:2,mental:2}),
ES('tuition',2,s=>uni(s)&&s.money<=60,s=>`등록금 고지서를 받았다. 숫자를 보고 한참을 말없이 앉아 있었다. (멘탈 -4, 행복 -2)`,{mental:-4,happy:-2}),
ES('gradecheck',3,s=>uni(s),s=>`학기 성적이 공개됐다. 새로고침을 열 번 누르고 결과를 확인했다. (학업 +1, 멘탈 -1)`,{grade:1,mental:-1}),
ES('campusdate',2,s=>uni(s)&&s.partner,s=>`캠퍼스 벤치에서 연인과 도시락을 나눠 먹었다. (행복 +7, 멘탈 +3)`,{happy:7,mental:3}),
ES('cherry',2,s=>uni(s),s=>`캠퍼스에 벚꽃이 흐드러졌다. 사진을 백 장쯤 찍었다. (행복 +5, 인맥 +2)`,{happy:5,social:2}),
ES('lawnnap',2,s=>uni(s),s=>`공강 시간, 잔디밭에 누워 낮잠을 잤다. 세상이 참 평화롭다. (체력 +3, 멘탈 +3)`,{health:3,mental:3}),
ES('dormnight',2,s=>uni(s),s=>`과제 마감 전날 밤샘. 커피만 세 잔째다. (학업 +3, 체력 -4, 멘탈 -2)`,{grade:3,health:-4,mental:-2}),
ES('univgrad',3,lastUniv,s=>`졸업식. 학사모를 던지며 사진을 찍었다. 한 시절이 끝났다. (행복 +8, 인맥 +3, 멘탈 +3)`,{happy:8,social:3,mental:3}),
ES('lecture',2,s=>uni(s)&&hasT('diligent'),s=>`맨 앞자리에서 필기를 빼곡히 했다. 교수님이 이름을 기억해 주셨다. (학업 +3, 스펙 +1)`,{grade:3,spec:1}),
ES('lawnnap',2,s=>uni(s)&&hasT('lazy'),s=>`1교시 수업을 또 빠졌다. 출석 점수가 조금 걱정된다. (학업 -2, 체력 +2)`,{grade:-2,health:2}),
ES('daedongje',2,s=>uni(s)&&hasT('extro'),s=>`축제에서 처음 보는 사람들과도 어울려 놀았다. 연락처가 한가득이다. (인맥 +6, 행복 +5)`,{social:6,happy:5}),
ES('dorm',2,s=>uni(s)&&hasT('shy'),s=>`과 모임을 또 빠지고 혼자 방에 있었다. 조금 외롭다. (멘탈 -2, 행복 -1)`,{mental:-2,happy:-1})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
