/* ===== 한 계절 진행 ===== */
const EVENTS=[
 {w:3,ok:s=>true,t:s=>`${ga(s.name)} 감기에 걸려 며칠 끙끙 앓았다. (체력 -6)`,f:{health:-6}},
 {w:3,ok:s=>true,t:s=>`부모님 잔소리에 ${ga(s.name)} 방문을 쾅 닫았다. (멘탈 -4)`,f:{mental:-4}},
 {w:3,ok:s=>true,t:s=>`친구와 사소한 일로 다퉜다. (인맥 -5, 멘탈 -4)`,f:{social:-5,mental:-4}},
 {w:2,ok:s=>true,t:s=>`보이스피싱 전화를 받았지만 침착하게 끊었다. (스펙 +1)`,f:{spec:1}},
 {w:3,ok:s=>['middle','high'].includes(s.stage),t:s=>`모의고사에서 평소보다 잘 봤다! (학업 +5, 행복 +3)`,f:{grade:5,happy:3}},
 {w:3,ok:s=>['middle','high'].includes(s.stage),t:s=>`시험을 망쳤다. 성적표를 보며 한숨을 쉬었다. (학업 -4, 멘탈 -5)`,f:{grade:-4,mental:-5}},
 {w:2,ok:s=>['middle','high'].includes(s.stage),t:s=>`짝사랑에 빠졌다. 복도에서 마주칠 때마다 심장이 뛴다. (행복 +3, 멘탈 -3)`,f:{happy:3,mental:-3}},
 {w:2,ok:s=>['middle','high','univ'].includes(s.stage),t:s=>`학교 축제가 열렸다. 모두가 들떠 있었다. (행복 +5, 인맥 +3)`,f:{happy:5,social:3}},
 {w:3,ok:s=>s.stage==='univ',t:s=>`동아리에 가입해 새로운 사람들을 만났다. (인맥 +6, 행복 +3)`,f:{social:6,happy:3}},
 {w:2,ok:s=>s.stage==='univ'&&s.grade>=60,t:s=>`성적 우수 장학금을 받았다! (+120만원, 행복 +4)`,f:{money:120,happy:4}},
 {w:3,ok:s=>s.stage==='univ',t:s=>`팀플 조원이 잠수를 탔다. 혼자 다 했다. (멘탈 -5, 스펙 +2)`,f:{mental:-5,spec:2}},
 {w:3,ok:s=>['dropM','dropH','gap'].includes(s.stage)&&ag(s)>=17,t:s=>`알바 사장님이 갑질을 했다. (멘탈 -6)`,f:{mental:-6}},
 {w:2,ok:s=>['dropM','dropH','gap'].includes(s.stage)&&ag(s)>=17,t:s=>`알바 동료가 소중한 인생 선배가 되어주었다. (인맥 +5, 행복 +3)`,f:{social:5,happy:3}},
 {w:2,ok:s=>['hunt','univ','gap'].includes(s.stage)&&age()>=19,t:s=>`자격증 시험에 합격했다! (스펙 +6)`,f:{spec:6}},
 {w:3,ok:s=>s.stage==='job',t:s=>`야근 폭탄이 떨어졌다. (멘탈 -6, +60만원)`,f:{mental:-6,money:60}},
 {w:2,ok:s=>s.stage==='job',t:s=>`회식이 길어졌다. 다음 날 숙취가 심했다. (인맥 +3, 체력 -3)`,f:{social:3,health:-3}},
 {w:2,ok:s=>s.stage==='job',t:s=>`상사에게 인정받았다. (스펙 +5, 행복 +4, +100만원)`,f:{spec:5,happy:4,money:100}},
 {w:3,ok:s=>s.partner,t:s=>`연인과 기념일을 챙겼다. (행복 +6, -30만원)`,f:{happy:6,money:-30}},
 {w:2,ok:s=>s.partner,t:s=>`연인과 크게 싸웠다. (행복 -5, 멘탈 -5)`,f:{happy:-5,mental:-5}},
 {w:1,ok:s=>true,t:s=>`집안 사정으로 갑자기 돈이 나갔다. (-50만원)`,f:{money:-50}},
];
const YEAR_EVENTS=[
 {y:2016,s:0,ok:s=>true,t:s=>`알파고가 이세돌 9단을 이기는 장면을 지켜봤다. 어쩐지 세상이 바뀌는 느낌이 들었다.`,f:{spec:2}},
 {y:2020,s:0,ok:s=>s.stage==='univ',t:s=>`코로나19로 비대면 수업이 시작됐다. 캠퍼스 낭만은 증발했다. (인맥 -6, 행복 -6, 멘탈 -4)`,f:{social:-6,happy:-6,mental:-4}},
 {y:2020,s:0,ok:s=>s.stage!=='univ',t:s=>`코로나19로 마스크 없이는 못 나가는 세상이 됐다. (멘탈 -3)`,f:{mental:-3}},
 {y:2022,s:3,ok:s=>true,t:s=>`ChatGPT가 세상에 등장했다! ${ga(s.name)} 처음 써보고 눈이 휘둥그레졌다. (학업 +3, 스펙 +3)${$('next3')?'':'  ※ 혹시 신의 속삭임도… AI?'}`,f:{grade:3,spec:3,happy:2}},
];
