/* ===== 힘든 일 이벤트 (난이도 조정): 인생에는 좋은 일만 있지 않다. 직접 묘사 없이 여파 위주 ===== */
const ad=s=>s.year-2000>=19;
EVENTS.push(
ES('sad',3,s=>civ(s)&&s.year-2000>=14,s=>`가까운 가족이 갑자기 몸이 안 좋아져 병원 신세를 지게 됐다. 마음이 내내 무겁다. (멘탈 -6, 행복 -4, -60만원)`,{mental:-6,happy:-4,money:-60}),
ES('sad',2,s=>civ(s)&&s.year-2000>=15,s=>`할머니·할아버지의 소식을 전해 듣고 한참을 말없이 앉아 있었다. 마음 한쪽이 텅 빈 듯하다. (멘탈 -8, 행복 -8)`,{mental:-8,happy:-8}),
ES('tuition',3,s=>civ(s)&&ad(s),s=>`전세·중고거래 사기를 당할 뻔했다가 일부 피해를 보았다. 한동안 사람이 믿기지 않았다. (멘탈 -6, -150만원)`,{mental:-6,money:-150}),
ES('sad',2,s=>isJob(s)&&s.job&&s.job.tier!=='정치'&&ag(s)>=21,s=>`회사의 구조조정 소식이 들려왔고, 결국 계약이 종료되었다. 한동안 막막했다. (멘탈 -10, 행복 -8)`,{mental:-10,happy:-8},s=>{s.hist.push(`${s.year} 구조조정으로 직장을 잃었다`);s.job=null;s.stage='hunt';s.stageT=0}),
ES('sad',3,s=>civ(s)&&s.social>=30,s=>`오랜 친구와 사소한 오해로 크게 틀어졌다. 연락이 끊기자 허전함이 밀려왔다. (인맥 -8, 멘탈 -5)`,{social:-8,mental:-5}),
ES('hospital',2,s=>civ(s),s=>`갑작스러운 부상으로 병원에 며칠 입원했다. 몸도 돈도 아쉬운 시간이었다. (체력 -15, 멘탈 -3, -60만원)`,{health:-15,mental:-3,money:-60}),
ES('hospital',2,s=>civ(s)&&ad(s),s=>`출퇴근길 가벼운 교통사고를 당했다. 크게 다치지는 않았지만 놀란 가슴이 오래갔다. (체력 -10, 멘탈 -4, -40만원)`,{health:-10,mental:-4,money:-40}),
ES('exam',3,s=>sch(s)||uni(s),s=>`열심히 준비한 시험에서 기대에 못 미치는 결과가 나왔다. 괜히 모든 게 부질없게 느껴졌다. (멘탈 -6, 행복 -6)`,{mental:-6,happy:-6}),
ES('quarrel',2,s=>mid(s)||hi(s),s=>`부모님이 크게 다투는 소리를 방 안에서 들었다. 집 안 공기가 오래 무거웠다. (멘탈 -8, 행복 -8)`,{mental:-8,happy:-8}),
ES('sad',2,s=>civ(s)&&(mid(s)||hi(s)||uni(s)),s=>`낯선 환경에서 적응하지 못해 혼자 점심을 먹었다. 하루가 유난히 길었다. (인맥 -4, 멘탈 -4)`,{social:-4,mental:-4}),
ES('tuition',2,s=>civ(s),s=>`지갑을 잃어버렸다. 카드 재발급과 분실 신고로 하루를 통째로 썼다. (멘탈 -2, -40만원)`,{mental:-2,money:-40}),
ES('sad',3,s=>civ(s),s=>`이유 없이 잠이 오지 않는 날이 며칠째 이어졌다. 낮에도 멍한 기분이다. (멘탈 -5, 행복 -4, 체력 -2)`,{mental:-5,happy:-4,health:-2}),
ES('couplefight',2,s=>s.partner&&!s.married&&civ(s),s=>`연인과의 사이에 서먹한 기운이 흘렀다. 서로 연락을 미루다 며칠이 지났다. (행복 -5, 멘탈 -3)`,{happy:-5,mental:-3}),
ES('tuition',2,s=>isJob(s)||s.stage==='biz',s=>`갑자기 목돈이 필요한 일이 생겨 모아 둔 돈을 헐어야 했다. (멘탈 -3, -200만원)`,{mental:-3,money:-200}),
ES('meeting',2,s=>isJob(s)&&ag(s)>=20,s=>`맡았던 프로젝트가 크게 틀어져 책임 문제로 면담을 했다. 속이 쓰렸다. (멘탈 -7, 행복 -4, 스펙 -1)`,{mental:-7,happy:-4,spec:-1})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
