/* ===== 추가 이벤트 100개 ===== */
const sch=s=>['middle','high'].includes(s.stage),mid=s=>s.stage==='middle',hi=s=>s.stage==='high',uni=s=>s.stage==='univ'&&!(s.onLeave>0),
 outs=s=>['dropM','dropH','gap'].includes(s.stage),arm=s=>s.stage==='army',civ=s=>s.stage!=='army'&&s.stage!=='prison',isJob=s=>s.stage==='job',
 hunt=s=>s.stage==='hunt',ag=s=>s.year-2000;
const E=(w,ok,t,f,after)=>({w,ok,t,f:f||{},after});
EVENTS.push(
/* --- 놀기 --- */
E(3,s=>civ(s)&&ag(s)>=13,s=>`${ga(s.name)} 친구들과 PC방에서 밤을 새웠다. 라면 국물까지 마셨다. (행복 +6, 체력 -3, 학업 -2)`,{happy:6,health:-3,grade:-2,money:-10}),
E(2,s=>sch(s),s=>`학원 끝나고 PC방에 몰래 들렀다가 부모님께 걸렸다. (행복 +3, 멘탈 -4)`,{happy:3,mental:-4,money:-5}),
E(3,s=>civ(s)&&!isJob(s),s=>`친구들과 볼링장에 갔다. 거터만 다섯 번이었지만 웃음이 끊이지 않았다. (행복 +5, 인맥 +3)`,{happy:5,social:3,money:-15}),
E(2,s=>civ(s),s=>`볼링장에서 생애 첫 스트라이크! 하이파이브가 터졌다. (행복 +6, 인맥 +2)`,{happy:6,social:2,money:-15}),
E(3,s=>civ(s),s=>`코인노래방에서 목이 쉬도록 불렀다. (행복 +6, 멘탈 +3)`,{happy:6,mental:3,money:-10}),
E(2,s=>civ(s)&&ag(s)>=15,s=>`친구들과 보드게임 카페에서 우정이 깨질 뻔했다. (인맥 +2, 행복 +4)`,{social:2,happy:4,money:-10}),
E(2,s=>civ(s)&&ag(s)>=16,s=>`방탈출 카페에서 아슬아슬하게 탈출했다! (인맥 +4, 행복 +5)`,{social:4,happy:5,money:-20}),
E(2,s=>civ(s),s=>`웹툰과 만화를 몰아보다 하루가 순삭됐다. (행복 +4, 학업 -1)`,{happy:4,grade:-1}),
E(2,s=>civ(s),s=>`영화관에서 개봉작을 봤다. 팝콘이 영화보다 비쌌다. (행복 +4)`,{happy:4,money:-10}),
E(2,s=>civ(s)&&ag(s)>=19,s=>`한강에서 치킨에 맥주 한 캔. 이게 행복이지. (행복 +5, 인맥 +3)`,{happy:5,social:3,money:-10}),
E(2,s=>civ(s),s=>`놀이공원에서 롤러코스터를 세 번이나 탔다. (행복 +7, 인맥 +3)`,{happy:7,social:3,money:-40}),
E(2,s=>civ(s)&&ag(s)>=14,s=>`친구들과 인생네컷을 찍었다. 표정이 하나같이 이상하다. (행복 +3, 인맥 +2)`,{happy:3,social:2,money:-5}),
E(3,s=>sch(s),s=>`하교길에 떡볶이를 먹으며 수다를 떨었다. (행복 +3, 인맥 +2)`,{happy:3,social:2,money:-3}),
E(2,s=>civ(s)&&ag(s)>=16,s=>`당구장에서 내기 한 판. 졌다. 음료수는 내 몫이다. (행복 +3, 인맥 +2)`,{happy:3,social:2,money:-10}),
E(3,s=>civ(s),s=>`친구들과 운동장에서 축구를 했다. 해 질 때까지 뛰었다. (체력 +4, 인맥 +3, 행복 +3)`,{health:4,social:3,happy:3}),
E(2,s=>civ(s)&&ag(s)>=15,s=>`콘서트 티켓팅에 성공했다! 손가락이 떨렸다. (행복 +8)`,{happy:8,money:-60}),
E(2,s=>civ(s)&&ag(s)>=15,s=>`티켓팅에 또 실패했다. 대기번호 8,432번. (멘탈 -2, 행복 -2)`,{mental:-2,happy:-2}),
E(2,s=>civ(s),s=>`아이돌 덕질에 입문했다. 통장이 얇아지기 시작했다. (행복 +5, -20만원)`,{happy:5,money:-20}),
E(2,s=>civ(s),s=>`게임 랭크에서 티어가 올랐다! (행복 +5, 멘탈 +2)`,{happy:5,mental:2}),
E(2,s=>civ(s),s=>`게임에서 열 판 연패를 했다. 키보드가 날아갈 뻔했다. (멘탈 -4, 행복 -3)`,{mental:-4,happy:-3}),
E(2,s=>civ(s),s=>`새벽에 치킨을 시켜 먹었다. 후회는 없다. (행복 +3, 체력 -2)`,{happy:3,health:-2,money:-10}),
E(3,s=>sch(s),s=>`학교 체육대회에서 반 대표로 뛰었다! (체력 +3, 행복 +4, 인맥 +3)`,{health:3,happy:4,social:3}),
E(2,s=>sch(s),s=>`수학여행을 다녀왔다. 밤새 베개 싸움을 했다. (행복 +7, 인맥 +5)`,{happy:7,social:5,money:-30}),
/* --- 학교생활 --- */
E(3,s=>sch(s),s=>`늦잠을 자서 지각했다. 교문 앞에서 선생님께 걸렸다. (멘탈 -2)`,{mental:-2}),
E(3,s=>sch(s),s=>`오늘 급식이 대박이었다. 급식실에 가장 먼저 도착했다. (행복 +3)`,{happy:3}),
E(2,s=>sch(s),s=>`${ga(s.name)} 단짝을 만났다. 이제 어딜 가든 함께다. (인맥 +6, 행복 +3)`,{social:6,happy:3}),
E(2,s=>mid(s),s=>`중2병이 찾아왔다. 일기장에 쓴 글을 나중에 보면 이불을 걷어찰 것이다. (행복 +1, 인맥 -2)`,{happy:1,social:-2}),
E(3,s=>sch(s),s=>`학원을 땡땡이치고 놀았다. 들키지 않았다. (행복 +3, 학업 -3)`,{happy:3,grade:-3}),
E(2,s=>hi(s),s=>`야간자율학습 시간에 몰래 졸았다. 꿀잠이었다. (체력 +2, 학업 -2)`,{health:2,grade:-2}),
E(3,s=>sch(s),s=>`수행평가가 한꺼번에 몰려왔다. 일주일이 지옥이었다. (멘탈 -4, 학업 +2)`,{mental:-4,grade:2}),
E(2,s=>sch(s)&&!s.dream,s=>`진로 상담에서 장래희망을 처음 진지하게 생각해봤다.`,{happy:1},s=>{s.dream=pick(DREAMS);addLog(`${ga(s.name)} 막연히 '${s.dream}' 을(를) 꿈꾸기 시작했다.`,'ev');s.hist.push(`${s.year} 꿈이 생겼다: ${s.dream}`)}),
E(2,s=>sch(s),s=>`사춘기 여드름이 폭발했다. 거울 보기가 무섭다. (행복 -3, 인맥 -1)`,{happy:-3,social:-1}),
E(2,s=>mid(s),s=>`키가 쑥쑥 컸다. 교복이 또 작아졌다. (행복 +3, 체력 +2)`,{happy:3,health:2}),
E(2,s=>sch(s),s=>`성적표를 몰래 숨기려다 부모님께 들켰다. (멘탈 -4)`,{mental:-4}),
E(2,s=>sch(s),s=>`시험 전날 벼락치기가 대성공했다! (학업 +5, 체력 -3)`,{grade:5,health:-3}),
E(2,s=>sch(s),s=>`전교 1등 친구에게 자극받았다. (학업 +4, 멘탈 -2)`,{grade:4,mental:-2}),
E(2,s=>hi(s),s=>`도서관에서 마주치는 누군가에게 마음이 설렜다. (행복 +3, 인맥 +2)`,{happy:3,social:2}),
E(3,s=>s.male&&ag(s)>=13&&ag(s)<=19&&civ(s)&&!s.flags.circ,s=>`방학을 맞아 큰맘 먹고 비뇨기과에서 포경수술을 받았다. 며칠간은 걷는 것도 조심스러웠다. (체력 -4, 멘탈 -2)`,{health:-4,mental:-2,money:-30,social:2},s=>{s.flags.circ=1;s.hist.push(`${s.year} 포경수술 완료`)}),
E(2,s=>sch(s),s=>`반 대항 합창대회에서 지휘자를 맡게 됐다. (인맥 +3, 스펙 +2, 멘탈 -2)`,{social:3,spec:2,mental:-2}),
/* --- 힘든 시기 --- */
E(0,s=>false,s=>``),
E(4,s=>s.mental<=(hasT('sensitive')?55:hasT('optimistic')?35:45)&&s.happy<=(hasT('sensitive')?72:62)&&!(s.dep>0)&&!(s.crisis>0)&&(s.flags.dep||0)<2,s=>`${ga(s.name)} 이유 없이 무기력해졌다. 아무것도 하고 싶지 않고, 웃어도 웃는 게 아니다. 우울증이 찾아왔다. (멘탈 -6)`,{mental:-6},s=>{s.dep=ri(2,4);s.flags.dep=(s.flags.dep||0)+1;s.hist.push(`${s.year} 우울감으로 힘든 시기`)}),
E(5,s=>s.mental<=30&&s.happy<=35&&!(s.crisis>0)&&(s.flags.crisis||0)<2,s=>`${ga(s.name)} 문득 '다 사라지고 싶다'는 생각이 스쳤다. 아무에게도 말하지 못한 채 밤을 보냈다. 💌 응원을 보내주세요! (멘탈 -5)  ※ 현실에서 이런 마음이 든다면 혼자 견디지 말고 자살예방 상담전화 109 로 연락하세요.`,{mental:-5},s=>{s.crisis=3;s.flags.crisis=(s.flags.crisis||0)+1;s.hist.push(`${s.year} 가장 힘들었던 시기`)}),
E(3,s=>s.mental<=50,s=>`불면증으로 새벽 4시까지 천장만 봤다. (멘탈 -3, 체력 -3)`,{mental:-3,health:-3}),
E(3,s=>s.social<=30,s=>`갑자기 밀려드는 외로움. 연락할 사람이 떠오르지 않았다. (행복 -4, 멘탈 -3)`,{happy:-4,mental:-3}),
E(2,s=>s.mental<=55,s=>`면접·시험·발표 앞에서 심장이 쿵쾅거리고 손이 떨렸다. (멘탈 -3)`,{mental:-3}),
E(2,s=>civ(s),s=>`집안 분위기가 무거운 날들이 이어졌다. (멘탈 -4, 행복 -2)`,{mental:-4,happy:-2}),
E(2,s=>civ(s),s=>`가까웠던 친구가 갑자기 연락을 끊었다. (인맥 -6, 멘탈 -4)`,{social:-6,mental:-4}),
E(3,s=>s.partner&&!s.married&&s.happy<=60,s=>`연인에게 이별을 통보받았다. 며칠을 울었다. (행복 -10, 멘탈 -6)`,{happy:-10,mental:-6},s=>{s.partner=false;s.hist.push(`${s.year} 이별`)}),
E(3,s=>s.spec<=15&&s.grade<=45&&ag(s)>=17,s=>`자존감이 바닥을 쳤다. 나만 뒤처진 것 같다. (멘탈 -5, 행복 -3)`,{mental:-5,happy:-3}),
E(2,s=>s.mental<=50,s=>`하루종일 침대에서 못 일어났다. (멘탈 -3, 행복 -3)`,{mental:-3,happy:-3}),
E(3,s=>civ(s)&&ag(s)>=16,s=>`SNS에서 남들의 화려한 일상을 보며 괜히 우울해졌다. (멘탈 -4, 행복 -3)`,{mental:-4,happy:-3}),
E(4,s=>s.money<=0,s=>`통장이 텅 비었다. 월세와 공과금 독촉 문자가 쌓였다. (멘탈 -5)`,{mental:-5}),
E(4,s=>s.mental<=40&&s.money>=20,s=>`${ga(s.name)} 용기를 내 상담센터를 찾았다. 털어놓으니 한결 가벼워졌다. (멘탈 +10, -20만원)`,{mental:10,money:-20}),
E(2,s=>s.mental<=60,s=>`일기를 쓰며 복잡한 마음을 정리했다. (멘탈 +4)`,{mental:4}),
E(2,s=>uni(s),s=>`술에 취해 흑역사를 남겼다. 다음 날 단톡방이 불타올랐다. (인맥 -3, 행복 +1, 체력 -3)`,{social:-3,happy:1,health:-3}),
/* --- 성장/일상 --- */
E(3,s=>true,s=>`누군가에게 칭찬을 받았다. 괜히 하루종일 기분이 좋다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3}),
E(2,s=>civ(s),s=>`봉사활동에 참여했다. 뿌듯함이 밀려왔다. (행복 +3, 인맥 +3, 스펙 +2)`,{happy:3,social:3,spec:2}),
E(1,s=>ag(s)>=16,s=>`헌혈을 하고 빵과 음료수를 받았다. (행복 +2, 체력 -1)`,{happy:2,health:-1}),
E(3,s=>civ(s),s=>`자전거를 타고 강변을 달렸다. 바람이 시원했다. (체력 +4, 행복 +3)`,{health:4,happy:3}),
E(2,s=>civ(s),s=>`처음으로 요리에 도전했다. 계란말이가 스크램블이 됐지만 맛은 있었다. (행복 +3)`,{happy:3,money:-5}),
E(2,s=>civ(s)&&!s.flags.pet,s=>`길고양이와 인연이 닿았다. 매일 밥을 챙겨주는 게 일상이 됐다. (행복 +6, 멘탈 +4)`,{happy:6,mental:4,money:-10},s=>{s.flags.pet=1}),
E(2,s=>civ(s)&&ag(s)>=19,s=>`취미 동호회에 가입해 새 친구들을 사귀었다. (인맥 +5, 행복 +3)`,{social:5,happy:3}),
E(2,s=>true,s=>`책 한 권에 푹 빠져 밤을 새웠다. (학업 +3, 멘탈 +3)`,{grade:3,mental:3}),
E(2,s=>civ(s)&&ag(s)>=17,s=>`헬스장에 등록했다. 첫날은 의욕이 넘쳤다. (체력 +5)`,{health:5,money:-30}),
E(2,s=>civ(s)&&ag(s)>=15,s=>`다이어트에 도전했다. 닭가슴살은 맛이 없다. (체력 +2, 행복 -1)`,{health:2,happy:-1}),
E(3,s=>ag(s)>=18&&civ(s)&&!s.flags.lic,s=>`운전면허 시험에 합격했다! 도로주행은 간신히 통과했다. (스펙 +4, 행복 +4)`,{spec:4,happy:4,money:-100},s=>{s.flags.lic=1;s.hist.push(`${s.year} 운전면허 취득`)}),
E(2,s=>(uni(s)||isJob(s))&&!s.flags.moved,s=>`처음으로 자취를 시작했다. 자유롭지만 빨래는 누가 해주지 않는다. (행복 +4, 멘탈 -2)`,{happy:4,mental:-2,money:-100},s=>{s.flags.moved=1;s.hist.push(`${s.year} 자취 시작`)}),
E(3,s=>isJob(s)&&!s.flags.firstpay,s=>`첫 월급을 받았다! 부모님께 선물을 사드렸다. (행복 +6, -40만원)`,{happy:6,money:-40},s=>{s.flags.firstpay=1}),
E(2,s=>outs(s),s=>`알바 월급날! 통장에 찍힌 숫자가 반가웠다. (행복 +4, +40만원)`,{happy:4,money:40}),
E(2,s=>uni(s),s=>`선배가 밥을 사줬다. 나도 언젠간 후배에게 사줘야지. (행복 +3, 인맥 +3)`,{happy:3,social:3}),
E(2,s=>uni(s),s=>`교수님과 면담을 했다. 의외로 따뜻한 조언을 들었다. (학업 +3, 스펙 +2)`,{grade:3,spec:2}),
/* --- 대학 --- */
E(2,s=>uni(s),s=>`공모전에서 입상했다! 이력서 한 줄이 늘었다. (스펙 +7, 행복 +4)`,{spec:7,happy:4}),
E(3,s=>uni(s),s=>`학점 폭탄을 맞았다. 성적 정정 기간이 간절했다. (학업 -5, 멘탈 -4)`,{grade:-5,mental:-4}),
E(3,s=>uni(s),s=>`수강신청 전쟁에서 광클에 실패했다. 듣고 싶던 수업이 매진이다. (멘탈 -3)`,{mental:-3}),
E(2,s=>uni(s),s=>`시험기간에 카페에서 공부했다. 커피값이 학원비 수준이다. (학업 +3, -5만원)`,{grade:3,money:-5}),
E(2,s=>uni(s),s=>`OT와 MT를 다녀왔다. 밤새 게임을 하며 친해졌다. (인맥 +6, 행복 +4)`,{social:6,happy:4}),
E(2,s=>uni(s),s=>`학식과 맛집 중 뭘 먹을지 두고 친구들과 한 시간 논쟁했다. (행복 +2)`,{happy:2}),
E(3,s=>uni(s),s=>`과제를 위해 밤을 새웠다. 마감 5분 전에 제출했다. (학업 +3, 체력 -3, 멘탈 -2)`,{grade:3,health:-3,mental:-2}),
/* --- 군대 --- */
E(4,s=>arm(s),s=>`PX에서 먹은 냉동식품이 인생 최고의 맛이었다. (행복 +4, -10만원)`,{happy:4,money:-10}),
E(3,s=>arm(s),s=>`불침번을 서며 별을 보며 인생을 생각했다. (멘탈 -2, 체력 -2)`,{mental:-2,health:-2}),
E(3,s=>arm(s),s=>`혹한기 행군. 발에 물집이 터졌지만 끝까지 걸었다. (체력 -4, 멘탈 +3, 스펙 +1)`,{health:-4,mental:3,spec:1}),
E(3,s=>arm(s),s=>`가족과 친구에게서 편지와 전화가 왔다. 눈물이 핑 돌았다. (멘탈 +6, 행복 +3)`,{mental:6,happy:3}),
E(3,s=>arm(s),s=>`꿀 같은 휴가를 받았다. 짧아서 더 소중했다. (행복 +8, -30만원)`,{happy:8,money:-30}),
E(3,s=>arm(s),s=>`선임의 갈굼에 멘탈이 흔들렸다. (멘탈 -5)`,{mental:-5}),
E(3,s=>arm(s),s=>`함께 고생하는 동기들과 전우애가 생겼다. (인맥 +6, 행복 +3)`,{social:6,happy:3}),
E(2,s=>arm(s),s=>`사격 훈련에서 특등사수를 받았다! 포상휴가다. (스펙 +2, 행복 +5)`,{spec:2,happy:5}),
/* --- 직장 --- */
E(3,s=>isJob(s),s=>`월요병이 심하게 왔다. 알람 소리가 원수 같다. (멘탈 -3)`,{mental:-3}),
E(2,s=>isJob(s),s=>`칼퇴에 성공했다! 노을이 이렇게 예뻤나. (행복 +5, 멘탈 +3)`,{happy:5,mental:3}),
E(2,s=>isJob(s),s=>`이직 제안 메일이 왔다. 흔들린다. (스펙 +3, 멘탈 -2)`,{spec:3,mental:-2}),
E(2,s=>isJob(s),s=>`후배가 입사했다. 이제 나도 선배라니. (스펙 +2, 행복 +2)`,{spec:2,happy:2}),
E(2,s=>isJob(s),s=>`친구 따라 주식을 샀다가 손해를 봤다. 수업료라고 생각하기로 했다. (멘탈 -3, -80만원)`,{mental:-3,money:-80}),
E(3,s=>isJob(s),s=>`퇴사 충동이 하루에 세 번씩 찾아왔다. (멘탈 -4)`,{mental:-4}),
/* --- 취준 --- */
E(3,s=>hunt(s),s=>`취업 스터디에 합류했다. 서로 이력서를 봐주며 힘을 얻었다. (스펙 +4, 인맥 +3)`,{spec:4,social:3}),
E(3,s=>hunt(s),s=>`자기소개서를 백 번 고쳐 썼다. 이젠 나도 내가 누군지 모르겠다. (스펙 +3, 멘탈 -4)`,{spec:3,mental:-4}),
E(2,s=>hunt(s),s=>`취업한 선배의 현실적인 조언이 큰 도움이 됐다. (스펙 +3, 멘탈 +2)`,{spec:3,mental:2}),
E(2,s=>hunt(s),s=>`인턴에 합격했다! 출근길이 설렌다. (스펙 +6, +80만원)`,{spec:6,money:80}),
E(3,s=>hunt(s),s=>`부모님의 "취업은 언제 하니?"라는 말이 비수처럼 꽂혔다. (멘탈 -4)`,{mental:-4}),
/* --- 자퇴·방황 --- */
E(3,s=>outs(s),s=>`검정고시 학원에 등록했다. 늦었다고 생각했던 때가 가장 빠른 때다. (학업 +3)`,{grade:3,money:-30},s=>{s.prog++}),
E(3,s=>outs(s),s=>`'내 길이 맞나' 하는 생각에 잠 못 이뤘다. (멘탈 -3)`,{mental:-3}),
E(3,s=>outs(s),s=>`친구들이 대학 생활 사진을 올린 걸 보고 부러웠다. (멘탈 -4, 행복 -2)`,{mental:-4,happy:-2}),
E(2,s=>outs(s),s=>`알바 점장님이 일 잘한다고 인정해줬다. (스펙 +3, +30만원, 행복 +3)`,{spec:3,money:30,happy:3}),
E(2,s=>outs(s),s=>`PC방 알바를 하며 사장님 몰래 게임 한 판을 했다. 들키진 않았다. (행복 +4, +40만원)`,{happy:4,money:40}),
E(2,s=>outs(s),s=>`편의점 단골 할머니가 챙겨온 귤을 건네주셨다. 마음이 따뜻해졌다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3})
);
EVENTS.push(
E(3,s=>s.married,s=>`신혼집을 알아보러 다니느라 발품을 팔았다. (행복 +3, 멘탈 -3, -100만원)`,{happy:3,mental:-3,money:-100}),
E(3,s=>s.married,s=>`부부싸움을 했다. 발단은 설거지였다. (행복 -4, 멘탈 -4)`,{happy:-4,mental:-4}),
E(3,s=>s.married,s=>`결혼기념일을 챙겼다. (행복 +6, -30만원)`,{happy:6,money:-30}),
E(3,s=>s.married&&(s.kids||0)>0,s=>`육아로 잠 못 자는 날들이 이어졌다. (멘탈 -5, 체력 -3, 행복 +2)`,{mental:-5,health:-3,happy:2}),
E(3,s=>s.married&&s.money<100,s=>`생활비 걱정에 가계부를 붙들고 한숨을 쉬었다. (멘탈 -5)`,{mental:-5}),
E(3,s=>s.stage==='biz',s=>`SNS 입소문으로 손님이 몰렸다! (+400만원, 행복 +8)`,{money:400,happy:8}),
E(3,s=>s.stage==='biz',s=>`진상 손님 때문에 하루를 망쳤다. (멘탈 -5)`,{mental:-5}),
E(3,s=>s.stage==='biz',s=>`임대료가 올랐다. (-100만원, 멘탈 -3)`,{money:-100,mental:-3}),
E(3,s=>s.stage==='biz',s=>`단골 손님이 늘었다. (행복 +4, 인맥 +3, +60만원)`,{happy:4,social:3,money:60}),
E(1,s=>s.stage==='biz'&&s.biz&&s.biz.lvl>=2,s=>`프랜차이즈 제안이 들어왔다. 가게가 소문났다! (+300만원, 스펙 +5)`,{money:300,spec:5}),
E(2,s=>s.stage==='biz',s=>`위생 점검과 세금 신고에 정신이 없었다. (멘탈 -3, 스펙 +1)`,{mental:-3,spec:1}),
/* --- 일찍 결혼한 사람들의 이야기 --- */
E(3,s=>s.married&&ag(s)<=24,s=>`양가 부모님이 "너무 이르다"며 결혼을 크게 반대했다. 설득하느라 마음이 지쳤다. (멘탈 -5, 행복 -2)`,{mental:-5,happy:-2}),
E(3,s=>s.married&&ag(s)<=24,s=>`또래 친구들이 점점 연락이 뜸해졌다. 이야기가 맞지 않는다. (인맥 -5, 멘탈 -2)`,{social:-5,mental:-2}),
E(2,s=>s.married&&ag(s)<=24,s=>`친구들의 여행 사진을 보며 잠깐 부러웠다. 그래도 곁에 있는 사람이 소중하다. (멘탈 -3, 행복 -2)`,{mental:-3,happy:-2}),
E(2,s=>s.married&&ag(s)<=24,s=>`둘이서 월세 보증금을 마련하느라 아르바이트를 두 개씩 뛰었다. (+80만원, 체력 -4)`,{money:80,health:-4}),
E(2,s=>s.married&&ag(s)<=24,s=>`처음 하는 살림이 서툴러 웃지 못할 일이 연달아 터졌다. (행복 +3, 멘탈 -2)`,{happy:3,mental:-2}),
E(2,s=>s.married,s=>`처가·시댁 식구들과의 첫 명절. 어색했지만 따뜻하게 맞아주셨다. (인맥 +3, 멘탈 -2, 행복 +3)`,{social:3,mental:-2,happy:3}),
E(3,s=>s.married&&(s.kids||0)>0&&(sch(s)||uni(s)),s=>`육아와 학업을 병행하느라 수업에 집중하기가 어렵다. (학업 -4, 멘탈 -4, 행복 +3)`,{grade:-4,mental:-4,happy:3}),
E(2,s=>s.married&&(s.kids||0)>0,s=>`아이의 돌잔치를 열었다. 양가 가족이 모두 모였다. (행복 +8, 인맥 +3, -50만원)`,{happy:8,social:3,money:-50}),
E(2,s=>s.married&&(s.kids||0)>0,s=>`아이가 첫 걸음마를 뗐다! 이 맛에 산다. (행복 +8, 멘탈 +3)`,{happy:8,mental:3}),
E(2,s=>s.married&&ag(s)<=24&&s.mental>=40,s=>`반대하시던 부모님이 마음을 열고 "잘 살아라"며 응원해주셨다. (행복 +6, 멘탈 +4, +100만원)`,{happy:6,mental:4,money:100}),
E(1,s=>s.married&&ag(s)<=26,s=>`신혼부부 전세자금 대출이 승인됐다. 빚은 늘었지만 우리 집이 생겼다. (+300만원, 멘탈 -2)`,{money:300,mental:-2})
);
const R_=n=>s=>s.region===n;
EVENTS.push(
/* --- 지역 --- */
E(2,s=>R_('서울')(s)&&ag(s)>=14,s=>`지하철 2호선 출퇴근길이 지옥이었다. 사람에 밀려 내릴 곳을 지나쳤다. (멘탈 -3, 체력 -2)`,{mental:-3,health:-2}),
E(2,s=>R_('서울')(s)&&civ(s),s=>`한강 야경을 보며 친구와 오래 이야기했다. (행복 +4, 인맥 +2)`,{happy:4,social:2}),
E(2,s=>R_('경기')(s)||R_('인천')(s),s=>`광역버스에서 두 시간씩 졸며 통학·출근했다. (체력 -3, 멘탈 -2)`,{health:-3,mental:-2}),
E(3,s=>R_('부산')(s)&&civ(s),s=>`해운대 바다를 보며 돼지국밥을 먹었다. 이 맛에 부산이다. (행복 +5, 멘탈 +3)`,{happy:5,mental:3}),
E(2,s=>R_('대구')(s),s=>`대구의 폭염에 땀이 줄줄 흘렀다. 에어컨 없이는 못 산다. (체력 -3)`,{health:-3}),
E(2,s=>R_('대전')(s),s=>`성심당에서 튀김소보로를 줄 서서 사 먹었다. (행복 +4)`,{happy:4}),
E(2,s=>R_('광주')(s)||R_('전남')(s)||R_('전북')(s),s=>`고향의 밥상 인심에 감동했다. 반찬이 너무 많이 나왔다. (행복 +4, 체력 +2)`,{happy:4,health:2}),
E(2,s=>R_('강원')(s),s=>`폭설이 내려 온 동네가 하얗게 변했다. 스키장에 놀러 갔다. (행복 +4, 체력 -2)`,{happy:4,health:-2}),
E(3,s=>R_('제주')(s),s=>`오름에 올라 바다를 내려다보며 마음을 정리했다. (행복 +5, 멘탈 +4)`,{happy:5,mental:4}),
E(2,s=>R_('충남')(s)||R_('충북')(s)||R_('경남')(s)||R_('경북')(s)||R_('울산')(s),s=>`고향 친구들과 동네 PC방과 노래방을 돌며 놀았다. (행복 +4, 인맥 +3)`,{happy:4,social:3}),
E(3,s=>regOf().tier<=1&&ag(s)>=19&&civ(s),s=>`서울과의 격차가 느껴졌다. 대외활동과 인프라가 너무 다르다. (멘탈 -3, 스펙 -1)`,{mental:-3,spec:-1}),
/* --- 부유한 집안 --- */
E(3,s=>s.family==='rich'&&sch(s),s=>`비싼 과외와 학원 덕분에 성적이 올랐지만 숨이 막혔다. (학업 +5, 멘탈 -2)`,{grade:5,mental:-2}),
E(2,s=>s.family==='rich'&&civ(s),s=>`부모님이 두둑한 용돈을 입금해주셨다. (+100만원)`,{money:100}),
E(2,s=>s.family==='rich'&&civ(s),s=>`친구들에게 한턱 크게 쐈다. 인기가 폭발했다. (인맥 +4, -50만원)`,{social:4,money:-50}),
E(2,s=>s.family==='rich',s=>`돈은 많지만 부모님은 늘 바쁘다. 집이 너무 조용하다. (멘탈 -3, 행복 -2)`,{mental:-3,happy:-2}),
E(2,s=>s.family==='rich'&&s.stage==='biz',s=>`부모님이 가게 확장 자금을 흔쾌히 보태주셨다. (+300만원)`,{money:300}),
/* --- 평범한 집안 --- */
E(2,s=>s.family==='mid'&&civ(s),s=>`온 가족이 오랜만에 외식을 했다. 평범해서 더 소중한 하루였다. (행복 +4, -20만원)`,{happy:4,money:-20}),
E(2,s=>s.family==='mid'&&sch(s),s=>`부모님이 학원비를 마련하느라 야근하시는 걸 알게 됐다. 열심히 해야겠다. (학업 +2, 멘탈 -1)`,{grade:2,mental:-1}),
/* --- 어려운 집안 --- */
E(3,s=>s.family==='poor'&&sch(s),s=>`급식비와 교재비 걱정에 말을 꺼내지 못했다. (멘탈 -4)`,{mental:-4}),
E(3,s=>s.family==='poor',s=>`장마철에 낡은 집 천장에서 물이 샜다. 양동이를 받치고 밤을 새웠다. (멘탈 -3, 체력 -2, -20만원)`,{mental:-3,health:-2,money:-20}),
E(3,s=>s.family==='poor'&&(uni(s)||hi(s)),s=>`학비를 벌려고 알바를 늘렸다. (+60만원, 체력 -3, 학업 -2)`,{money:60,health:-3,grade:-2}),
E(2,s=>s.family==='poor'&&civ(s),s=>`친구가 새로 산 명품을 보며 괜히 마음이 작아졌다. (멘탈 -3, 행복 -2)`,{mental:-3,happy:-2}),
E(2,s=>s.family==='poor',s=>`난방비를 아끼려고 겨울을 두꺼운 옷으로 버텼다. (체력 -3)`,{health:-3}),
E(2,s=>s.family==='poor',s=>`복지 지원 대상에 선정돼 도움을 받았다. (+50만원, 행복 +3)`,{money:50,happy:3}),
E(2,s=>s.family==='poor',s=>`옆집 이웃이 반찬을 나눠주었다. 작은 정이 큰 힘이 된다. (행복 +3, 인맥 +2)`,{happy:3,social:2}),
E(2,s=>s.family==='poor'&&s.stage!=='biz',s=>`밀린 공과금과 대출 이자가 부담이다. (-30만원, 멘탈 -2)`,{money:-30,mental:-2})
);
const ES=(sc,...a)=>Object.assign(E(...a),{sc});
const boyS=s=>s.male&&sch(s)&&!s.delinqRoute, girlS=s=>!s.male&&ag(s)>=13&&civ(s), rt=s=>s.delinqRoute&&sch(s);
EVENTS.push(
/* --- 괴롭힘 (남학생) --- */
ES('bullied',3,s=>boyS(s)&&(s.bulliedT||0)<=0,s=>`교실에서 몇몇 아이들이 이유 없이 ${eul(s.name)} 놀려대기 시작했다. (멘탈 -3, 인맥 -2)`,{mental:-3,social:-2}),
ES('bullied',2,s=>boyS(s)&&(s.bulliedT||0)<=0,s=>`체육복과 가방이 사라졌다. 누군가 숨긴 것 같다. (멘탈 -4)`,{mental:-4}),
ES('bullied',3,s=>boyS(s)&&(s.health<=60||s.social<=45||hasT('shy'))&&!(s.bulliedT>0)&&(s.bulliedCnt||0)<2,s=>`${ga(s.name)} 같은 반 아이들의 표적이 됐다. 괴롭힘이 이어지고 있다… (멘탈 -4)`,{mental:-4},s=>{s.pending='bullied';s.bulliedCnt=(s.bulliedCnt||0)+1}),
E(2,s=>boyS(s)&&(s.bulliedT||0)<=0&&s.social<=50,s=>`점심시간에 혼자 앉아 밥을 먹었다. (멘탈 -3, 행복 -2)`,{mental:-3,happy:-2}),
/* --- 생리 (여학생) --- */
ES('period',4,girlS,s=>`생리통이 심해 하루종일 배를 움켜쥐고 있었다. 💌 따뜻한 응원이 필요하다. (체력 -4, 멘탈 -3, 행복 -2)`,{health:-4,mental:-3,happy:-2}),
ES('period',3,girlS,s=>`생리 전 증후군으로 감정 기복이 심했다. 사소한 일에도 눈물이 났다. (멘탈 -4)`,{mental:-4}),
E(3,s=>girlS(s)&&sch(s),s=>`체육 시간에 몸이 너무 무거워 조퇴했다. (체력 -3, 학업 -2)`,{health:-3,grade:-2}),
ES('period',3,girlS,s=>`친구가 몰래 핫팩과 초콜릿을 챙겨줬다. 마음이 따뜻해졌다. (멘탈 +4, 인맥 +2)`,{mental:4,social:2}),
E(2,s=>girlS(s),s=>`통증이 심해 병원에서 진료를 받았다. 이상은 없다는 말에 안심했다. (-10만원, 멘탈 +2)`,{money:-10,mental:2}),
E(2,s=>girlS(s)&&sch(s),s=>`시험 기간에 생리가 겹쳐 컨디션이 최악이었다. (학업 -3, 체력 -3)`,{grade:-3,health:-3}),
ES('period',3,girlS,s=>`따뜻한 차와 담요 속에서 푹 쉬었다. 한결 나아졌다. (체력 +3, 멘탈 +3)`,{health:3,mental:3}),
/* --- 힘센 남학생에게 접근한 무리 --- */
E(3,s=>s.male&&sch(s)&&s.health>=72&&!s.delinqRoute&&!s.toughOffered,s=>`체격이 좋은 ${eun(s.name)} 학교 무리의 눈에 띄었다. 어울려 볼까? (힘이 필요한 순간이 온다)`,{},s=>{s.pending='tough';s.toughOffered=1}),
/* --- 일탈(양아치) 루트 --- */
ES('bully',3,s=>rt(s)&&s.male,s=>`무리와 함께 약한 친구를 괴롭혔다. 웃음 뒤로 마음 한구석이 불편했다. (인맥 +2, 멘탈 -3)`,{social:2,mental:-3}),
ES('smoke',3,s=>rt(s),s=>`옥상에 모여 담배 연기를 뿜었다. 몸이 먼저 거부했다. (체력 -4)`,{health:-4},s=>{s.smoke=cl((s.smoke||0)+8)}),
ES('drink',2,s=>rt(s),s=>`편의점 앞에서 몰래 술을 마시다 필름이 끊겼다. (체력 -5, 학업 -3)`,{health:-5,grade:-3},s=>{s.drink=cl((s.drink||0)+8)}),
E(3,s=>rt(s),s=>`선생님께 불려가 한 시간 동안 훈계를 들었다. (멘탈 -3, 학업 -1)`,{mental:-3,grade:-1}),
E(2,s=>rt(s),s=>`싸움에 휘말려 크게 다쳤다. (체력 -8, 멘탈 -3)`,{health:-8,mental:-3}),
E(2,s=>rt(s),s=>`무리 안에서 서열 다툼이 벌어져 분위기가 험악해졌다. (인맥 -3, 멘탈 -3)`,{social:-3,mental:-3}),
E(2,s=>rt(s)&&(s.delinq||0)>=25&&(s.record||0)<3,s=>`학교폭력 신고가 접수되어 학폭위가 열렸다. (멘탈 -8, 생활기록부 +1)`,{mental:-8},s=>{s.record=(s.record||0)+1;s.pending='remorse'}),
E(2,s=>rt(s)&&s.male,s=>`피해 학생이 전학을 갔다는 소식을 들었다. 마음이 무거웠다. (멘탈 -4)`,{mental:-4}),
E(3,s=>rt(s)&&(s.delinq||0)>=15,s=>`담임 선생님이 포기하지 않고 손을 내밀었다. 마음이 흔들린다. (멘탈 +3, 일탈 지수 -8)`,{mental:3},s=>{s.delinq=Math.max(0,(s.delinq||0)-8)}),
E(2,s=>rt(s),s=>`부모님이 학교에 불려오셨다. 부모님의 눈물을 봤다. (멘탈 -6, 행복 -4)`,{mental:-6,happy:-4}),
E(4,s=>((s.smoke||0)>=35||(s.drink||0)>=35)&&!s.quitOffered,s=>`몸이 보내는 신호가 심상치 않다. 기침이 멎지 않고 숨이 찬다. (체력 -3)`,{health:-3},s=>{s.pending='quit';s.quitOffered=1})
);
const jt=(s,t)=>s.stage==='job'&&s.job&&s.job.tier===t, jj=(s,t)=>s.stage==='job'&&s.job&&s.job.title===t;
const inPrep=s=>s.stage==='prep'&&s.prep&&s.prep.kind==='exam', inArtist=s=>s.stage==='prep'&&s.prep&&s.prep.kind==='artist';
EVENTS.push(
/* --- 회사 종류별 --- */
E(2,s=>jt(s,'대기업'),s=>`연말 인사평가에서 좋은 평가를 받았다. (스펙 +4, +150만원)`,{spec:4,money:150}),
E(3,s=>jt(s,'대기업'),s=>`대형 프로젝트 마감으로 몇 주를 밤새웠다. (멘탈 -6, 체력 -4, +80만원)`,{mental:-6,health:-4,money:80}),
E(3,s=>jt(s,'공기업·공공기관'),s=>`칼퇴하고 취미 생활을 즐겼다. 이게 공기업의 맛이다. (행복 +5, 멘탈 +3)`,{happy:5,mental:3}),
E(2,s=>jt(s,'외국계 기업'),s=>`영어 화상회의에서 의견을 냈다. 동료들이 놀랐다. (스펙 +4, 멘탈 -2)`,{spec:4,mental:-2}),
E(3,s=>jt(s,'스타트업'),s=>`투자 유치 소식! 회사가 들썩인다. (스펙 +3, 행복 +5, +100만원)`,{spec:3,happy:5,money:100}),
E(2,s=>jt(s,'스타트업'),s=>`자금난으로 월급이 밀렸다. (멘탈 -6, -60만원)`,{mental:-6,money:-60}),
E(2,s=>jt(s,'중소기업'),s=>`사장님이 직접 일을 가르쳐 주셨다. 여러 업무를 배운다. (스펙 +4)`,{spec:4}),
E(2,s=>jt(s,'중견기업'),s=>`팀 회식에서 팀장님과 가까워졌다. (인맥 +4, 행복 +2)`,{social:4,happy:2}),
E(2,s=>jt(s,'계약직·프리랜서'),s=>`계약 연장 여부로 불안한 날들이 이어졌다. (멘탈 -5)`,{mental:-5}),
/* --- 직업별 --- */
E(3,s=>jj(s,'의사'),s=>`응급실 당직을 서며 며칠 밤을 새웠다. (체력 -5, 멘탈 -4, 스펙 +3)`,{health:-5,mental:-4,spec:3}),
E(2,s=>jj(s,'의사'),s=>`어려운 수술을 성공적으로 마치고 환자 가족의 감사 인사를 받았다. (행복 +8)`,{happy:8}),
E(3,s=>jj(s,'약사'),s=>`단골 어르신들이 건강 상담을 받으러 오셨다. (행복 +4, 인맥 +3)`,{happy:4,social:3}),
E(3,s=>jj(s,'간호사'),s=>`3교대 근무로 생활 리듬이 무너졌다. (체력 -5, 멘탈 -3, +50만원)`,{health:-5,mental:-3,money:50}),
E(2,s=>jj(s,'변호사'),s=>`어려운 재판에서 승소했다! (스펙 +6, 행복 +6, +150만원)`,{spec:6,happy:6,money:150}),
E(2,s=>jj(s,'공무원'),s=>`민원 폭탄에 시달렸지만 칼퇴는 지켰다. (멘탈 -3, 행복 +2)`,{mental:-3,happy:2}),
E(2,s=>jj(s,'회계사'),s=>`결산기라 야근의 연속이다. (멘탈 -5, +100만원)`,{mental:-5,money:100}),
E(2,s=>jj(s,'기자'),s=>`특종을 터뜨렸다! (스펙 +5, 행복 +6, 인맥 +3)`,{spec:5,happy:6,social:3}),
E(2,s=>jj(s,'교사')||jj(s,'체육교사'),s=>`제자가 감사 편지를 건넸다. 이 맛에 교사를 한다. (행복 +8, 멘탈 +3)`,{happy:8,mental:3}),
E(2,s=>jj(s,'교사'),s=>`학부모 상담으로 진땀을 뺐다. (멘탈 -4)`,{mental:-4}),
E(3,s=>jj(s,'개발자'),s=>`새벽에 터진 장애 대응으로 밤을 새웠다. (멘탈 -5, +60만원)`,{mental:-5,money:60}),
E(2,s=>jj(s,'개발자'),s=>`내가 만든 서비스가 사용자 1만 명을 돌파했다! (스펙 +5, 행복 +6)`,{spec:5,happy:6}),
E(2,s=>jj(s,'엔지니어'),s=>`신제품 양산 라인이 무사히 가동됐다. (스펙 +4, 행복 +4)`,{spec:4,happy:4}),
E(2,s=>jj(s,'연구원'),s=>`논문이 학회에 채택됐다! (스펙 +5, 행복 +6)`,{spec:5,happy:6}),
E(2,s=>jj(s,'아티스트'),s=>`첫 단독 공연 티켓이 매진됐다! (행복 +8, 인맥 +3, +100만원)`,{happy:8,social:3,money:100}),
E(2,s=>jj(s,'디자이너'),s=>`마감 직전에 클라이언트가 수정을 요구했다. (멘탈 -4)`,{mental:-4}),
E(3,s=>jj(s,'여행 가이드'),s=>`진상 관광객 때문에 일정이 꼬였지만 침착하게 수습했다. (멘탈 -3, 스펙 +3)`,{mental:-3,spec:3}),
E(3,s=>jj(s,'여행 가이드'),s=>`현지 맛집을 발굴해 손님들에게 큰 호응을 얻었다. (행복 +6, 인맥 +3, +50만원)`,{happy:6,social:3,money:50}),
E(2,s=>jj(s,'여행 가이드'),s=>`손님이 감사의 팁과 편지를 남겼다. (행복 +7, +40만원)`,{happy:7,money:40}),
E(3,s=>jj(s,'항공 승무원'),s=>`기내 난기류 속에서도 침착하게 승객을 안심시켰다. (스펙 +4, 멘탈 -2)`,{spec:4,mental:-2}),
E(3,s=>jj(s,'항공 승무원'),s=>`해외 도시에서 레이오버. 낯선 거리를 신나게 돌아다녔다. (행복 +7, 체력 -2)`,{happy:7,health:-2}),
E(2,s=>jj(s,'항공 승무원'),s=>`시차 적응에 실패해 며칠간 비몽사몽이었다. (체력 -5, 멘탈 -3)`,{health:-5,mental:-3}),
/* --- 대학원 --- */
E(3,s=>s.stage==='grad',s=>`교수님과의 면담에서 논문 방향을 잡았다. (스펙 +3, 멘탈 +2)`,{spec:3,mental:2}),
E(3,s=>s.stage==='grad',s=>`실험이 계속 실패해 연구실에서 밤을 새웠다. (멘탈 -5, 체력 -3)`,{mental:-5,health:-3}),
E(2,s=>s.stage==='grad',s=>`학회에서 첫 발표를 마쳤다. (스펙 +4, 인맥 +3)`,{spec:4,social:3}),
E(2,s=>s.stage==='grad',s=>`연구비 정산이 늦어져 생활비가 빠듯하다. (-20만원, 멘탈 -2)`,{money:-20,mental:-2}),
/* --- 시험 준비 --- */
E(3,inPrep,s=>`스터디 그룹에서 서로 힘이 되어주었다. (인맥 +3, 멘탈 +3)`,{social:3,mental:3}),
E(3,inPrep,s=>`모의고사 점수가 오르지 않아 슬럼프가 왔다. (멘탈 -5)`,{mental:-5}),
E(2,inPrep,s=>`모의고사에서 고득점을 받았다! (행복 +5, 학업 +2)`,{happy:5,grade:2}),
E(2,inPrep,s=>`부모님의 응원 문자에 눈물이 핑 돌았다. (멘탈 +4, 행복 +2)`,{mental:4,happy:2}),
E(3,inArtist,s=>`버스킹에 지나가던 사람들이 박수를 쳐줬다. (행복 +5, 인맥 +2)`,{happy:5,social:2}),
E(2,inArtist,s=>`오디션에서 탈락했다. 다시 연습실로. (멘탈 -4)`,{mental:-4}),
/* --- 여행 --- */
E(2,s=>(s.trips||0)>=1&&civ(s),s=>`여행 사진을 정리하다 추억에 잠겼다. 또 떠나고 싶다. (행복 +4)`,{happy:4}),
E(2,s=>(s.trips||0)>=2&&civ(s),s=>`여행에서 만난 외국인 친구와 연락을 이어가고 있다. (인맥 +4, 스펙 +2)`,{social:4,spec:2})
);
const bk=(s,k)=>s.stage==='biz'&&s.biz&&kindOf(s.biz)===k, trn=s=>s.stage==='trainee'&&s.trainee&&s.trainee.kind;
EVENTS.push(
/* --- 가게별 이벤트 --- */
E(3,s=>bk(s,'chicken'),s=>`치킨 배달 주문이 폭주했다! 닭이 모자랄 지경이다. (+200만원, 체력 -4)`,{money:200,health:-4}),
E(2,s=>bk(s,'chicken'),s=>`닭고기 원가가 갑자기 올랐다. 남는 게 별로 없다. (-120만원, 멘탈 -3)`,{money:-120,mental:-3}),
E(3,s=>bk(s,'pizza'),s=>`도우를 던지는 모습에 손님들이 박수를 쳤다. (행복 +5, 인맥 +3, +80만원)`,{happy:5,social:3,money:80}),
E(2,s=>bk(s,'pizza'),s=>`배달 기사님이 갑자기 그만뒀다. 직접 오토바이를 몰았다. (체력 -4, 멘탈 -3)`,{health:-4,mental:-3}),
E(3,s=>bk(s,'meat'),s=>`회사 회식 단체 예약이 들어왔다! 불판이 쉴 틈이 없었다. (+300만원, 체력 -4)`,{money:300,health:-4}),
E(2,s=>bk(s,'meat'),s=>`고깃값이 폭등했다. 메뉴 가격을 올릴지 고민이다. (-180만원, 멘탈 -3)`,{money:-180,mental:-3}),
E(3,s=>bk(s,'burger'),s=>`신메뉴 버거가 SNS에서 화제가 됐다! (+250만원, 행복 +6)`,{money:250,happy:6}),
E(2,s=>bk(s,'burger'),s=>`점심 피크 타임에 주문이 몰려 정신이 하나도 없었다. (체력 -3, 멘탈 -2, +70만원)`,{health:-3,mental:-2,money:70}),
E(3,s=>bk(s,'cafe'),s=>`시그니처 음료가 인기를 끌었다. 단골이 늘었다. (+100만원, 행복 +5)`,{money:100,happy:5}),
E(2,s=>bk(s,'cafe'),s=>`바로 옆에 대형 프랜차이즈 카페가 생겼다. (-120만원, 멘탈 -4)`,{money:-120,mental:-4}),
E(3,s=>bk(s,'snack'),s=>`하교 시간에 학생 손님이 줄을 섰다. 떡볶이가 순삭이다. (+90만원, 행복 +4)`,{money:90,happy:4}),
E(2,s=>bk(s,'snack'),s=>`떡볶이 소스 비법을 드디어 완성했다! (스펙 +3, 행복 +5)`,{spec:3,happy:5}),
E(3,s=>bk(s,'pcbang'),s=>`신작 게임 출시로 가게가 만석이다! (+250만원, 체력 -3)`,{money:250,health:-3}),
E(2,s=>bk(s,'pcbang'),s=>`컴퓨터 여러 대가 한꺼번에 고장 났다. 수리비가 만만치 않다. (-150만원, 멘탈 -3)`,{money:-150,mental:-3}),
E(3,s=>bk(s,'shop'),s=>`유명 인플루언서가 우리 제품을 소개했다! 주문이 폭주했다. (+350만원, 행복 +7)`,{money:350,happy:7}),
E(2,s=>bk(s,'shop'),s=>`반품 요청이 한꺼번에 몰려왔다. (-130만원, 멘탈 -4)`,{money:-130,mental:-4}),
E(2,s=>s.stage==='biz'&&s.biz&&s.biz.mode==='franchise',s=>`본사에서 신메뉴와 마케팅을 지원해 주었다. 든든하다. (+80만원, 멘탈 +3)`,{money:80,mental:3}),
E(2,s=>s.stage==='biz'&&s.biz&&s.biz.mode!=='franchise',s=>`나만의 메뉴로 단골들의 마음을 사로잡았다. (스펙 +3, 행복 +4)`,{spec:3,happy:4}),
/* --- 장사 수련 --- */
E(3,trn,s=>`사장님께 오랜 비법 레시피를 전수받았다. (스펙 +4, 행복 +4)`,{spec:4,happy:4},s=>{s.trainee.skill+=2}),
E(3,trn,s=>`새벽 장보기에 따라나섰다. 힘들지만 하나씩 배워간다. (체력 -3, 스펙 +2)`,{health:-3,spec:2}),
E(2,trn,s=>`진상 손님을 응대하는 법을 배웠다. 멘탈이 단단해진다. (멘탈 -2, 스펙 +3)`,{mental:-2,spec:3}),
E(2,trn,s=>`손님의 따뜻한 칭찬 한마디에 보람을 느꼈다. (행복 +6)`,{happy:6}),
E(2,trn,s=>`사장님과 가게 운영 이야기를 나누며 꿈이 구체적으로 그려졌다. (스펙 +3, 멘탈 +3)`,{spec:3,mental:3})
);
const EP=(...a)=>Object.assign(E(...a),{pr:true}), EPS=(sc,...a)=>Object.assign(E(...a),{pr:true,sc});
const loverOK=s=>s.partner&&!s.married&&(s.cheatSeen||0)<2&&!(s.cheatPending>0)&&ag(s)>=16&&civ(s);
const lv=s=>s.male?'여자친구':'남자친구';
EVENTS.push(
/* --- 연인의 바람 --- */
ES('cheat',3,loverOK,s=>`${lv(s)}의 휴대폰에서 수상한 메시지를 봤다. 요즘 연락이 뜸했던 이유가…? (멘탈 -5)`,{mental:-5},s=>{s.cheatTrue=Math.random()<.65;s.cheatSeen=(s.cheatSeen||0)+1;s.pending='cheat'}),
ES('cheat',2,loverOK,s=>`다른 사람과 나란히 걷는 ${lv(s)}를 우연히 목격했다. 심장이 쿵 내려앉았다. (멘탈 -6)`,{mental:-6},s=>{s.cheatTrue=Math.random()<.65;s.cheatSeen=(s.cheatSeen||0)+1;s.pending='cheat'}),
E(5,s=>s.cheatPending>0&&s.partner,s=>`모른 척했지만 결국 진실이 드러났다. ${lv(s)}는 다른 사람을 만나고 있었다… 이별했다. (행복 -10, 멘탈 -8)`,{happy:-10,mental:-8},s=>{s.partner=false;s.cheatPending=0;s.hist.push(`${s.year} 연인의 바람으로 이별`)}),
E(2,s=>s.cheated>0&&s.partner&&!s.married,s=>`용서했지만 가끔 불안이 밀려온다. 연락이 늦으면 마음이 조마조마하다. (멘탈 -3)`,{mental:-3}),
/* --- 일탈 루트의 위험 --- */
E(2,s=>s.delinqRoute&&civ(s)&&(s.delinq||0)>=30,s=>`경찰차가 지나가는 걸 보고 가슴이 철렁했다. (멘탈 -2)`,{mental:-2}),
/* --- 감옥(소년원) 생활 --- */
EPS('prison',3,s=>s.stage==='prison',s=>`동료 수감자들 사이에서 눈치껏 지내는 법을 배웠다. (멘탈 -2, 인맥 +1)`,{mental:-2,social:1}),
EPS('prison',3,s=>s.stage==='prison',s=>`면회 온 가족을 유리창 너머로 마주했다. 눈물이 쏟아졌다. (멘탈 +2, 행복 -3)`,{mental:2,happy:-3}),
EPS('prison',3,s=>s.stage==='prison',s=>`교육 과정에서 검정고시를 공부했다. (학업 +4, 스펙 +2)`,{grade:4,spec:2}),
EPS('prison',2,s=>s.stage==='prison',s=>`직업 훈련으로 기술을 배우기 시작했다. (스펙 +3)`,{spec:3}),
EPS('prison',3,s=>s.stage==='prison',s=>`반성문을 쓰며 지난날을 돌아봤다. (일탈 지수 -10, 멘탈 +2)`,{mental:2},s=>{s.delinq=Math.max(0,(s.delinq||0)-10)}),
EPS('prison',2,s=>s.stage==='prison',s=>`좁은 방에서 사소한 다툼에 휘말렸다. (체력 -4, 멘탈 -3)`,{health:-4,mental:-3}),
EPS('prison',2,s=>s.stage==='prison',s=>`출소 후의 삶을 생각하며 마음을 다잡았다. (멘탈 +3)`,{mental:3}),
EPS('prison',2,s=>s.stage==='prison',s=>`운동 시간에 몸을 만들며 체력을 길렀다. (체력 +3)`,{health:3}),
/* --- 전과의 낙인 --- */
E(3,s=>s.felony&&(s.stage==='hunt'||s.stage==='gap'),s=>`전과 때문에 면접에서 번번이 고배를 마셨다. (멘탈 -5)`,{mental:-5}),
E(2,s=>s.felony&&civ(s),s=>`과거의 낙인이 문득 떠올라 마음이 무거웠다. (멘탈 -3)`,{mental:-3}),
E(2,s=>s.felony&&civ(s),s=>`과거를 딛고 새 출발을 다짐했다. (멘탈 +3, 일탈 지수 -5)`,{mental:3},s=>{s.delinq=Math.max(0,(s.delinq||0)-5)})
);
const kidIn=(s,a,b)=>(s.kidsList||[]).find(k=>s.year-k.born>=a&&s.year-k.born<=b);
const gaN=k=>`${k.name}${batch(k.name)?'이':'가'}`;
EVENTS.push(
/* --- 아이와 함께하는 시간 --- */
ES('family',3,s=>kidIn(s,0,1)&&civ(s),s=>`${gaN(kidIn(s,0,1))} 밤새 울어서 한숨도 못 잤다. 그래도 품에 안으면 금세 잠잠해졌다. (체력 -5, 멘탈 -4)`,{health:-5,mental:-4}),
ES('family',2,s=>kidIn(s,0,1)&&civ(s),s=>`${gaN(kidIn(s,0,1))} 처음으로 활짝 웃어 주었다. 세상이 환해졌다. (행복 +8)`,{happy:8}),
ES('family',2,s=>kidIn(s,1,2)&&civ(s),s=>`${gaN(kidIn(s,1,2))} 처음으로 "아빠, 엄마"라고 불렀다. 눈물이 핑 돌았다. (행복 +10)`,{happy:10}),
ES('hospital',2,s=>kidIn(s,1,3)&&civ(s),s=>`${gaN(kidIn(s,1,3))} 열이 나서 응급실에 갔다. 가슴이 철렁했다. (-30만원, 멘탈 -5)`,{money:-30,mental:-5}),
ES('daycare',2,s=>kidIn(s,2,4)&&civ(s),s=>`${eun(kidIn(s,2,4).name)} 어린이집에 적응 중이다. 헤어질 때마다 눈물바다다. (멘탈 -3)`,{mental:-3}),
ES('family',3,s=>kidIn(s,2,5)&&civ(s),s=>`주말에 ${kidIn(s,2,5).name}와(과) 놀이터에서 하루를 보냈다. (행복 +6, 체력 -2)`,{happy:6,health:-2},s=>{(s.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+4))}),
ES('amuse',2,s=>kidIn(s,3,6)&&civ(s),s=>`어린이날, 온 가족이 놀이공원에 갔다. ${kidIn(s,3,6).name}의 웃음소리가 가득했다. (행복 +8, -40만원)`,{happy:8,money:-40},s=>{s.lv=0}),
ES('recital',2,s=>kidIn(s,4,6)&&civ(s),s=>`유치원 재롱잔치에서 ${gaN(kidIn(s,4,6))} 무대에 섰다. 눈물이 핑 돌았다. (행복 +9)`,{happy:9}),
ES('hangul',2,s=>kidIn(s,5,7)&&civ(s),s=>`${gaN(kidIn(s,5,7))} 한글을 깨쳐 삐뚤빼뚤한 편지를 써 주었다. (행복 +9)`,{happy:9}),
ES('schoolbag',2,s=>kidIn(s,5,8)&&civ(s),s=>`초등학교 입학 준비로 ${kidIn(s,5,8).name}의 책가방을 샀다. 시간이 참 빠르다. (행복 +4, -30만원)`,{happy:4,money:-30}),
ES('couplefight',3,s=>s.kidsList&&s.kidsList.length&&s.married&&civ(s),s=>`육아 문제로 부부 사이가 예민해졌다. (멘탈 -4, 행복 -2)`,{mental:-4,happy:-2}),
E(3,s=>(s.kidsList||[]).some(k=>k.bond<=15)&&civ(s),s=>`${eun((s.kidsList||[]).find(k=>k.bond<=15).name)} 요즘 나와 거리를 두는 것 같다. 아이와 시간을 더 내야겠다. (멘탈 -3)`,{mental:-3}),
E(3,s=>(s.kidsList||[]).some(k=>k.bond>=70)&&civ(s),s=>`${gaN((s.kidsList||[]).find(k=>k.bond>=70))} 세상에서 제일 좋아하는 사람이 나라고 말해 주었다. (행복 +8)`,{happy:8})
);
EVENTS.push(
/* --- 성격이 드러나는 이벤트 --- */
E(3,s=>hasT('diligent')&&(sch(s)||uni(s)),s=>`계획표대로 하루도 빠짐없이 공부했다. 꾸준함이 쌓인다. (학업 +4, 멘탈 -1)`,{grade:4,mental:-1}),
E(3,s=>hasT('lazy')&&(sch(s)||uni(s)),s=>`알람 열 개를 끄고 늦잠을 잤다. 지각이다. (학업 -2, 행복 +1)`,{grade:-2,happy:1}),
E(3,s=>hasT('extro')&&civ(s),s=>`처음 만난 사람과도 금세 친해졌다. 연락처가 늘었다. (인맥 +5, 행복 +3)`,{social:5,happy:3}),
E(3,s=>hasT('shy')&&civ(s),s=>`발표 시간에 목소리가 덜덜 떨렸다. 얼굴이 새빨개졌다. (멘탈 -3, 행복 -2)`,{mental:-3,happy:-2}),
E(3,s=>hasT('optimistic')&&civ(s),s=>`안 좋은 일이 있었지만 "그럴 수도 있지" 하며 웃어넘겼다. (멘탈 +4, 행복 +2)`,{mental:4,happy:2}),
E(3,s=>hasT('sensitive')&&civ(s),s=>`친구가 무심코 던진 한마디를 밤새 곱씹었다. (멘탈 -4, 체력 -1)`,{mental:-4,health:-1}),
E(3,s=>hasT('adventurous')&&civ(s)&&s.money>=60,s=>`충동적으로 기차표를 끊고 낯선 도시로 떠났다. (행복 +6, -50만원)`,{happy:6,money:-50}),
E(3,s=>hasT('careful')&&civ(s),s=>`꼼꼼하게 쓴 가계부 덕분에 새는 돈을 막았다. (+30만원, 스펙 +1)`,{money:30,spec:1}),
E(2,s=>hasT('extro')&&hasT('adventurous')&&civ(s),s=>`즉흥 모임에서 인생 친구를 만났다. (인맥 +6, 행복 +5)`,{social:6,happy:5}),
E(2,s=>hasT('shy')&&hasT('sensitive')&&civ(s),s=>`혼자 있는 시간이 길어지며 괜히 마음이 가라앉았다. (멘탈 -4, 행복 -3)`,{mental:-4,happy:-3}),
E(2,s=>hasT('diligent')&&hasT('careful')&&civ(s),s=>`철저한 준비 덕분에 큰 실수 없이 일을 마쳤다. (스펙 +3, 행복 +3)`,{spec:3,happy:3}),
E(2,s=>hasT('lazy')&&hasT('optimistic')&&civ(s),s=>`"내일 하지 뭐" 하며 하루를 푹 쉬었다. 마음은 편하다. (행복 +4, 학업 -1)`,{happy:4,grade:-1})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
/* 한 달 단위: 행동이 계속 주는 효과는 한 달에 1/3씩(frac). 소수는 확률로 올림·내림해서 평균이 그대로 유지된다 */
const EVP={m:.15,s:.5,two:.2};   /* 이벤트가 나올 확률: 첫째·둘째 달 / 셋째 달 / 셋째 달에 두 개가 나올 확률 */
const MF=1/3,MPF=.6;   /* MPF: 한 달에 한 번씩 굴리는 '한 번의 결과' 확률(연애·일탈 등)을 3배 늘지 않게 줄이는 비율 */
function applyFx(f,mul=1,frac=1){for(const k in f){let d=f[k];
    if(d>0&&(k==='happy'||k==='mental')){const x=d*(k==='happy'?BAL.happyGain:BAL.mentalGain);d=Math.floor(x)+(Math.random()<x%1?1:0)}if(mul!==1&&d>0&&k!=='money')d=Math.round(d*mul);
    if(k==='mental'&&d<0){if(hasT('sensitive'))d=Math.round(d*1.3);else if(hasT('optimistic'))d=Math.round(d*.75)}
    if(k==='social'&&d>0){if(hasT('extro'))d=Math.round(d*1.3);else if(hasT('shy'))d=Math.round(d*.7)}
    if(k==='grade'&&d>0){if(hasT('diligent'))d=Math.round(d*1.25);else if(hasT('lazy'))d=Math.round(d*.75)}
    if(k==='grade'&&d>0&&S.grade>=65)d=Math.max(1,Math.round(d*(S.grade>=82?.25:.5)));if(frac!==1){const x=d*frac;d=Math.trunc(x)+(Math.random()<Math.abs(x%1)?Math.sign(x):0)}
    S[k]=k==='money'?Math.max(0,S[k]+d):cl(S[k]+d)}}

/* 랜덤 이벤트 (최근 18개는 제외해 반복 방지). cnt번 굴리고, 첫 굴림은 p0 확률 */
function rollEvents(L,a,cnt,p0){
  S.recent=S.recent||[];
  for(let k=0;k<cnt;k++){
    if(Math.random()>(k===0?p0:1))continue;
    const okEv=o=>o.e.ok(S)&&(S.stage!=='prison'||o.e.pr);
    let pool=EVENTS.map((e,i)=>({e,i})).filter(o=>okEv(o)&&!S.recent.includes(o.i));
    if(!pool.length)pool=EVENTS.map((e,i)=>({e,i})).filter(okEv);
    if(!pool.length)continue;
    const tot=pool.reduce((s,o)=>s+o.e.w,0);let r=Math.random()*tot,c=pool[0];
    for(const o of pool){if((r-=o.e.w)<=0){c=o;break}}
    S.recent.push(c.i);if(S.recent.length>18)S.recent.shift();
    L(c.e.t(S),'ev');if(c.e.sc){const _l=S.log[0]&&S.log[0].l;if(_l&&_l.length)_l[_l.length-1].sc=c.e.sc}applyFx(c.e.f);if(c.e.after)c.e.after(S);
    const _app=c.e.sc&&(!V.act||V.act===a);
    if(_app){V.act=c.e.sc;V.start=performance.now();V.until=V.start+SCENE_MS}
    if((_app||!c.e.sc||V.act===a)&&typeof evUidAssign==='function')evUidAssign();
    if(_app||!c.e.sc||V.act===a)V.img={ids:[{kind:'events',id:c.e.imageId},{kind:'events',id:c.e.uid},{kind:'events',id:c.e.sc}],act:V.act,start:V.start};
  }
}
function burnoutCheck(L,n){
  if(S.mental<=8){(S.seen=S.seen||{}).burnout=S.seen.burnout||S.year;L(`${ga(n)} 번아웃으로 주저앉았다… 한동안 쉬어야 했다. (멘탈 +25, 행복 -8)`,'big');applyFx({mental:25,happy:-8,grade:-4})}
  if(S.health<=8){L(`${ga(n)} 쓰러져 입원했다. (체력 +30, -50만원)`,'big');applyFx({health:30,money:-50})}
}
/* 날짜: 봄 3~5월, 여름 6~8월, 가을 9~11월, 겨울 12~2월 */
const MONTH_N=[3,4,5,6,7,8,9,10,11,12,1,2];
const monthNo=()=>MONTH_N[S.season*3+(S.mo||0)];
const dispYear=()=>S.year+((S.season===3&&(S.mo||0)>=1)?1:0);
const dateLabel=()=>`${dispYear()}년 ${monthNo()}월`;
function tick(){
  if(S.over)return;
  if(S.pending)return;
  LAST=JSON.stringify(S);ensureKids();
  const n=S.name,head=`${dateLabel()} · ${label()}`;
  const turn={h:head,l:[]};S.log.unshift(turn);
  const L=(t,c)=>turn.l.push({t,c});
  window._L=L; // addLog가 현재 턴에 쓰도록
  let a=S.queued&&!invalid(S.queued)?S.queued:freeChoice();
  const wasFree=!S.queued;
  stockMonth(L);
  cwStep(a,L);
  jobStoryStep(a,L);
  lifeStoryStep(a,L);
  clubStep(a,L);
  if(typeof gangStep==='function')gangStep(a,L);
  if(typeof fameStep==='function')fameStep(a,L);
  if(typeof looksStep==='function'){looksStep(a,L);looksEvent(a,L)}
  if(typeof salonStep==='function')salonStep(a,L);
  if(typeof routeStep==='function')routeStep(a,L);
  if(typeof eraStep==='function')eraStep(a,L);
  honeymoonStep(a,L);
  calendarMoment(a,L);
  sfStep(a,L);
  S.queued=null;
  if(a==='die'){S.log.shift();endLife('order');return}
  if(a==='selfend'){S.log.shift();endLife('self');return}
  const mul=S.inspired?1.5:1;S.inspired=false;
  S.lastAct=a;playScene(a);if(a==='travel')pickDest();if(a==='exercise')pickSport();if(a==='amuse'||a==='pool')S.lv=Math.random()<.5?1:0;
  if(a==='dropout'){meetMomentStart(a,L,n)}
  else if(false){
    const was=S.stage;
    L(`${ga(n)} 부모님과 선생님의 만류에도 ${was==='univ'?'대학을 자퇴':'학교를 자퇴'}했다.`,'big');
    S.stage=was==='middle'?'dropM':was==='high'?'dropH':'gap';S.stageT=0;S.prog=0;S.tier=null;
    S.hist.push(`${S.year} ${was==='middle'?'중학교':was==='high'?'고등학교':'대학'} 자퇴`);
    applyFx({happy:5,mental:5,social:-5,grade:-8});
  }else{
    const det=pickDetailOpt(a);const NT=det?det.text(n,S):NARR[a](n);
    if(wasFree&&!['army'].includes(S.stage))L(WHISPER_TAG+NT,'');else L(NT,'');
    if(S.stage==='job'&&a==='parttime'){L('야근 수당을 챙겼다. 몸은 힘들다.','')}
    applyFx(a==='travel'?{...ACT[a].fx,money:-(S.destCost!=null?S.destCost:(DEST[S.dest]||DEST.kr).cost)}:a==='exercise'?(SPORTS[S.sport||'run']||SPORTS.run).fx:ACT[a].fx,mul,MF);
    if(det){applyFx(det.fx||{},mul,MF);if(det.after)det.after(S);if(det.sc){V.act=det.sc;V.start=performance.now();V.until=V.start+SCENE_MS}}
    if(!wasFree||Math.random()<.5)dailyMomentMaybe(a,L);
    withPartner(a,L);
    if(a==='travel'&&S.destNote){L(S.destNote,'');applyFx({mental:/모자라/.test(S.destNote)?-4:-1});S.destNote=''}
    if(S.stage==='army'){applyFx({money:25,mental:-2,health:3},1,MF);applyFx(ARMYFX[S.armyType]||{},1,MF);}
    if(S.stage==='job'&&['study','jobprep'].includes(a)){applyFx({spec:2,grade:0},1,MF)}
    if(a==='date'){
      if(S.partner){applyFx({happy:4});}
      else if(Math.random()<(.25+S.social/200+LB())*MPF){S.partner=true;L(`${ga(n)} 드디어 연인이 생겼다! 💕 (행복 +10)`,'big');applyFx({happy:10});S.hist.push(`${S.year} 연애 시작`)}
      else L(`마음은 있었지만 결국 아무 일도 없었다. (행복 -2)`,'');
    }
    if(a==='confess'&&!meetMomentStart(a,L,n)){
      const p=Math.min(.9,Math.max(.25,.45+S.social/250+S.happy/400+LB()+(hasT('extro')?.1:0)-(hasT('shy')?.1:0)))*(mul>1?1.15:1);
      if(Math.random()<p){S.partner=true;L(`떨리는 목소리로 고백했다… 돌아온 대답은 "응, 나도." 💕 (행복 +12)`,'big');applyFx({happy:12,social:3});S.hist.push(`${S.year} 고백 성공, 연애 시작`)}
      else{L(`용기를 내 고백했지만 거절당했다… (행복 -6, 멘탈 -8)`,'big');applyFx({happy:-6,mental:-8})}
    }
    if(a==='marry'&&!meetMomentStart(a,L,n)){
      S.married=true;S.money=Math.max(0,S.money-150);
      L(`${eun(n)} 연인과 결혼식을 올렸다! 💍 (행복 +15, -150만원)`,'big');applyFx({happy:15,mental:3});S.hist.push(`${S.year} 결혼 (${age()}세)`);
    }
    {const _d=S.lastDetailId;S.curDetail=_d;lifeAction(a,L,n);S.lastDetailId=_d;decisionAction(a,L,n);S.lastDetailId=_d;familyAction(a,L,n);S.lastDetailId=_d;politicsAction(a,L,n);S.lastDetailId=_d;proAction(a,L,n);S.lastDetailId=_d;tragedyAction(a,L,n);S.lastDetailId=_d;darkAction(a,L,n);S.lastDetailId=_d;clergyAction(a,L,n);S.lastDetailId=_d;prisonAction(a,L,n);S.lastDetailId=null}
    if(a==='startup'){S.pending='shopType';L(`${ga(n)} 자기 가게를 차리기로 마음먹었다. 어떤 가게를 열까?`,'big')}
    if(a==='smoke'||a==='drink'){
      S[a]=cl((S[a]||0)+Math.round((a==='smoke'?12:10)*MPF));
      if(S.stage==='army'&&a==='drink'&&Math.random()<.15){L(`부대 안에서 몰래 마시다 적발되어 징계를 받았다… (멘탈 -6, 행복 -5)`,'big');applyFx({mental:-6,happy:-5})}
      if(age()<19){
        S.delinq=cl((S.delinq||0)+Math.round(5*MPF));
        if(!S.warned){S.warned=1;L(`※ 미성년자의 음주·흡연은 건강에 해롭고 학교 징계 대상이에요.`,'ev')}
        if(Math.random()<.22){S.record=(S.record||0)+1;L(`선생님께 걸렸다… 징계를 받고 부모님께 연락이 갔다. (생활기록부 +1, 멘탈 -6, 학업 -4)`,'big');applyFx({mental:-6,grade:-4})}
      }
    }
    if(['club','hunting','blind','gwating'].includes(a)&&!meetMomentStart(a,L,n)){
      const base={club:.12,hunting:.18,blind:.35,gwating:.3}[a];
      const p=Math.min(.6,Math.max(.03,base*.75+S.social/350+S.happy/700+LB()*.5))*(mul>1?1.15:1)*MPF;
      const where={club:'클럽에서 눈이 맞은 사람과',hunting:'헌팅포차에서 말을 건 사람과',blind:'소개팅 상대와',gwating:'과팅에서 만난 사람과'}[a];
      if(!S.partner&&Math.random()<p){S.partner=true;L(`${where} 마음이 통했다! 💕 (행복 +10)`,'big');applyFx({happy:10});S.hist.push(`${S.year} ${a==='blind'?'소개팅':a==='gwating'?'과팅':a==='hunting'?'헌팅포차':'클럽'}에서 인연을 만났다`)}
      else if(!S.partner)L(a==='blind'?'소개팅 상대와는 어색한 분위기만 흐르다 끝났다. (행복 -1)':a==='gwating'?'과팅에서 이야기는 즐거웠지만 인연은 닿지 않았다.':'즐거운 밤이었지만 특별한 인연은 없었다.','');
      if((a==='club'||a==='hunting')&&Math.random()<.2){applyFx({health:-3,grade:-1});L('다음 날 숙취로 하루를 날렸다. (체력 -3)','ev')}
      if(S.partner&&Math.random()<.3){
        const who=S.married?'배우자':(S.male?'여자친구':'남자친구');
        S.sneak=(S.sneak||0)+1;L(`${who}에게 들켰다… 싸늘한 침묵이 흘렀다. (행복 -8, 멘탈 -6)`,'big');applyFx({happy:-8,mental:-6});
        if(S.sneak>=2){
          S.partner=false;
          if(S.married){S.married=false;S.hist.push(`${S.year} 이혼`)}else S.hist.push(`${S.year} 신뢰가 무너져 헤어졌다`);
          L(`신뢰가 무너져 결국 ${S.married===false&&S.kids?'이혼했다':'헤어졌다'}… (행복 -10)`,'big');applyFx({happy:-10});S.sneak=0;
        }
      }
    }
    if(a==='steal'){
      const g=ri(40,120);S.money+=g;S.delinq=cl((S.delinq||0)+Math.round(8*MPF));
      if(Math.random()<(hasT('careful')?.3:.45)*MPF)startCrime('theft');
      else L(`아무 일 없이 빠져나왔다. 가슴이 두근거린다. (+${g}만원) 하지만 언젠가 잡힐지도 모른다.`,'ev');
    }
    if(a==='murder'){S.delinq=100;startCrime('homicide');const _v=S.curDetail||'stranger';if(S.crime)S.crime.victim=_v;murderTrace(_v,L)}
    if(a==='family'){for(const k of (S.kidsList||[]))k.bond=cl((k.bond||40)+8)}
    if(a==='hit'&&S.stage==='army'&&!(S.curDetail&&HITT[S.curDetail])){
      S.delinq=cl((S.delinq||0)+Math.round(12*MPF));
      if(!S.warned3){S.warned3=1;L(`※ 군대 내 폭행·가혹행위는 영창 징계, 군사재판, 형사처벌 대상이에요.`,'ev')}
      const r=Math.random()/MPF;
      if(r<.15)startCrime('assault');
      else if(r<.5){S.record=(S.record||0)+1;L(`폭행 사실이 드러나 헌병대 조사 끝에 영창 징계를 받았다… (멘탈 -8, 행복 -6)`,'big');applyFx({mental:-8,happy:-6})}
      else L(`맞은 후임의 겁에 질린 표정이 마음에 남았다. 아직 보고되지는 않았지만… (멘탈 -3)`,'ev');
    }
    if(a==='hit'&&['middle','high'].includes(S.stage)&&!(S.curDetail&&HITT[S.curDetail])){
      S.delinq=cl((S.delinq||0)+Math.round(12*MPF));
      if(!S.warned2){S.warned2=1;L(`※ 학교폭력은 피해 학생에게 깊은 상처를 남기고, 학폭위·징계·전학·퇴학, 심하면 형사처벌로 이어질 수 있어요.`,'ev')}
      const r=Math.random()/MPF;
      if(r<.12)startCrime('assault');
      else if(r<.5){S.record=(S.record||0)+1;S.pending='remorse';playD('schoolcommittee');L(`학교폭력 신고가 접수되어 학폭위가 열렸다… (생활기록부 +1, 멘탈 -8)`,'big');applyFx({mental:-8})}
      else L(`맞은 친구의 겁에 질린 표정이 오래 마음에 남았다. 아직 신고는 되지 않았지만… (멘탈 -3)`,'ev');
    }
    if(a==='bully'&&S.stage==='army'){
      S.delinq=cl((S.delinq||0)+Math.round(10*MPF));
      if(!S.warned3){S.warned3=1;L(`※ 군대 내 가혹행위·괴롭힘은 징계, 군사재판, 형사처벌 대상이에요.`,'ev')}
      const r=Math.random()/MPF;
      if(r<.10)startCrime('assault');
      else if(r<.35){S.record=(S.record||0)+1;L(`후임이 군 인권센터에 신고해 영창 징계를 받았다… (멘탈 -8, 행복 -6)`,'big');applyFx({mental:-8,happy:-6})}
      else L(`후임의 겁먹은 눈빛이 오래 마음에 남았다. (멘탈 -2)`,'ev');
    }
    if(a==='bully'&&S.stage!=='army'){
      S.delinq=cl((S.delinq||0)+Math.round(10*MPF));
      if(Math.random()<.3){S.record=(S.record||0)+1;S.pending='remorse';L(`학교폭력 신고가 접수되어 학폭위가 열렸다… (생활기록부 +1, 멘탈 -8)`,'big');applyFx({mental:-8})}
      else L(`괴롭힘을 당한 친구의 어두운 표정이 오래 마음에 남았다. (멘탈 -2)`,'ev');
    }
    if(['dropM','dropH','gap'].includes(S.stage)&&a==='study'&&(S.mo||0)>=2){
      S.prog++;const need=S.stage==='dropM'?14:8;
      if(S.prog===Math.ceil(need/2)){L(`${eun(n)} 검정고시를 준비하며 공부 리듬을 되찾았다.`,'ev')}
      if(S.prog>=need){startAdmission(L,'late')}
    }
    if(a==='jobprep'&&['dropM','dropH','gap'].includes(S.stage)&&age()>=19&&(S.mo||0)>=2)trySearch(L);
  }
  /* ---- 한 달 단위 ----
   * 첫째·둘째 달: 행동 한 달분(위에서 처리)과 가벼운 우연 이벤트만 진행한다.
   * 셋째 달: 아래의 계절 단위 계산(학교·군대·직장·가게·월급·위기·큰 이벤트·시간 이동)까지 한꺼번에 한다. */
  if((S.mo||0)<2){
    S.mo=(S.mo||0)+1;
    rollEvents(L,a,1,EVP.m);burnoutCheck(L,n);
    S.power=MAX_POWER;S.cmds=0;
    window._L=null;save();render();return;
  }
  S.mo=0;
  S.stageT++;
  if(S.stage==='biz'&&S.biz&&a!=='startup'){
    const b=S.biz;b.t++;
    const sp=SHOPS[kindOf(b)]||SHOPS.cafe,fr=b.mode==='franchise';
    let inc=(S.spec+S.social*.6)*sp.inc+b.lvl*60+(b.staff||0)*110+(b.promo>0?100:0)+(b.menu||0)*40+(b.delivery?120:0)+(a==='parttime'?100:0)+ri(-380,330)*sp.vol*(fr?.6:1);
    if((b.branches||1)>1)inc*=1+(b.branches-1)*.7;
    if(b.group)inc*=2.5;
    const rl=Math.random();
    if(rl<.05){inc+=900;L(`SNS에서 입소문을 타 손님이 줄을 섰다! 🔥 (대박)`,'big')}
    else if(rl<.15){inc-=600*(fr?.7:1);L(`예상치 못한 악재로 손님이 뚝 끊겼다… (매출 급락)`,'ev')}
    inc=Math.round(inc)-150*(b.branches||1)-(b.staff||0)*60-(fr?40:0);
    if(b.promo>0)b.promo--;
    if((b.staff||0)>0)applyFx({mental:1});
    const raw=S.money+inc;
    if(raw<=0){S.money=0;b.neg++}else{S.money=raw;b.neg=0}
    L(`${b.type} 이번 계절 순이익 ${inc>=0?'+':''}${inc}만원 (잔고 ${S.money}만원)`,inc>=0?'ev':'');
    if(inc>350&&Math.random()<.3){b.lvl++;L(`단골이 늘며 가게가 자리를 잡아간다.`,'ev');applyFx({happy:3})}
    if(b.neg>=3){L(`${ga(n)} 결국 가게 문을 닫았다. 허탈함만 남았다… (멘탈 -15, 행복 -10)`,'big');S.biz=null;S.stage='gap';S.stageT=0;S.prog=0;applyFx({mental:-15,happy:-10});S.hist.push(`${S.year} 폐업`)}
    else if(b.t%4===0&&!S.pending)S.pending='bizManage';
  }
  if(S.stage==='prison'&&S.prison){
    const pz=S.prison;applyFx({health:-1,mental:-3,happy:-3});pz.left--;
    if(pz.left<=0){
      L(`${eun(n)} 마침내 ${prisonName(pz)}에서 나왔다. 세상은 그대로였지만 낙인은 남았다… (멘탈 +5)`,'big');
      S.stage='gap';S.stageT=0;S.prog=0;S.prison=null;S.milCase=false;applyFx({mental:5,happy:6});S.hist.push(`${S.year} 출소`);
    }
  }
  if(S.stage==='trainee'&&S.trainee){
    const tr=S.trainee;applyFx({money:140,health:-2,mental:-1,spec:1});tr.skill+=3+((a==='study'||a==='jobprep')?2:0);
    const sp=SHOPS[tr.kind]||SHOPS.cafe;
    if(tr.skill>=12&&S.money>=Math.round(sp.cost*.7)&&!S.pending)S.pending='traineeDone';
  }
  if(S.stage==='grad'){
    applyFx({spec:2,grade:2,money:30,mental:-1});S.gradLeft=(S.gradLeft||8)-1;
    if(S.gradLeft<=0){S.stage='hunt';S.stageT=0;S.degree='석사';S.hist.push(`${S.year} 석사 학위 취득`);L(`${eun(n)} 석사 논문을 통과하고 학위를 받았다! 🎓 (스펙 +6, 취업 가산점)`,'big');applyFx({spec:6,happy:8})}
  }
  if(S.stage==='prep'&&S.prep){
    const pr=S.prep;
    if(pr.kind==='artist'){
      artistTick(pr,L,n);
    }else{
      pr.prog+=(a==='study'||a==='jobprep'||(pr.mode==='travel'&&a==='travel'))?2:.8;applyFx({mental:-2});pr.left--;
      if(pr.left<=0){
        const tr=Math.min(.2,(S.trips||0)*.03);
        const p=Math.min(.92,Math.max(.1,pr.mode==='travel'?(.3+S.social/250+S.spec/200+tr+pr.prog/(pr.len*2.2)*.25-(pr.diff||0)):(.2+S.grade/160+pr.prog/(pr.len*2.2)*.35+(pr.tries?.05:0)-(pr.diff||0))));
        if(Math.random()<p){
          S.job={tier:'전문직',title:pr.title,pay:pr.pay||700};S.stage='job';S.stageT=0;S.prep=null;S.hist.push(`${S.year} ${pr.title} 합격·입사`);
          L(`${eun(n)} ${pr.title} 시험에 합격했다! 🎉 (행복 +20)`,'big');applyFx({happy:20,mental:10});
        }else{S.pending='prepFail';L(`${pr.title} 시험 결과는 불합격이었다… (멘탈 -10)`,'big');applyFx({mental:-10,happy:-8})}
      }
    }
  }
  if((S.trips||0)>=3&&!S.travelOffered&&['dropM','dropH','gap','hunt','job','biz'].includes(S.stage)&&S.year-2000>=19){S.travelOffered=1;S.pending='travelCareer'}
  /* 일탈·괴롭힘 후속 */
  if(S.smoke>0){if(a!=='smoke')S.smoke=Math.max(0,S.smoke-2);if(S.smoke>=20)applyFx({health:-Math.floor(S.smoke/20)});if(S.smoke>=50)applyFx({mental:-2})}
  if(S.drink>0){if(a!=='drink')S.drink=Math.max(0,S.drink-2);if(S.drink>=50)applyFx({health:-2,mental:-2})}
  if(!['bully','smoke','drink'].includes(a)&&S.delinq>0)S.delinq=Math.max(0,S.delinq-1);
  if(S.bulliedT>0){
    S.bulliedT--;
    if(S.bulliedT>0){L(`괴롭힘이 계속되고 있다. 학교에 가는 게 두렵다. (멘탈 -3, 행복 -3, 학업 -2)`,'ev');applyFx({mental:-3,happy:-3,grade:-2});V.act='bullied';V.start=performance.now();V.until=V.start+SCENE_MS}
    else L(`괴롭힘이 서서히 잦아들었다.`,'ev');
  }
  if((S.record||0)>=3&&['middle','high'].includes(S.stage)&&!S.expelled){
    S.expelled=1;const was=S.stage;S.stage=was==='middle'?'dropM':'dropH';S.stageT=0;S.prog=0;
    L(`거듭된 문제로 학교에서 퇴학 처분을 받았다… (멘탈 -10, 행복 -6)`,'big');applyFx({mental:-10,happy:-6});S.hist.push(`${S.year} 퇴학`);
  }
  if(S.kidsList&&S.kidsList.length&&S.stage!=='prison'){
    const nk=S.kidsList.length,md=S.parenting||'family';
    for(const k of S.kidsList)if(a!=='family')k.bond=Math.max(0,(k.bond||40)-2);
    applyFx({money:-15*nk});
    if(md==='self')applyFx({happy:2,mental:-1,spec:-1,money:-20});
    else if(md==='daycare')applyFx({money:-40});
    else applyFx({money:-10});
    if(S.kidsList.some(k=>k.bond<=10))applyFx({mental:-1});
  }
  petUpkeep(a);lifeUpkeep();decisionUpkeep();familyUpkeep();tragedyUpkeep();darkUpkeep();debtUpkeep();clergyUpkeep();prisonUpkeep();balanceUpkeep();hardshipUpkeep();proUpkeep(a);
  if(hasT('optimistic')&&S.mental<100)S.mental=cl(S.mental+1);
  if(S.married){applyFx({happy:1});if(S.stage!=='job'&&S.stage!=='biz')S.money=Math.max(0,S.money-20)}
  /* 월급/용돈 */
  const st=S.stage;
  if(['middle','high'].includes(st))S.money+=fam().allow[0];
  else if(st==='univ')S.money+=fam().allow[1];
  else if(['gap','hunt','dropM','dropH'].includes(st)&&S.family==='rich')S.money+=40;
  else if(st==='job'&&S.job){S.money+=S.job.pay+(S.job.title==='여행 가이드'?(S.trips||0)*10:0);applyFx(COMPFX[S.job.tier]||{});if(S.job.tier==='스타트업'&&Math.random()<.04){S.money+=1500;L(`스톡옵션이 터졌다! 회사가 대박을 쳤다. 🚀 (+1500만원)`,'big')}}
  if(S.money<=0){applyFx({mental:-3});}
  /* 연도 이벤트 */
  for(const e of YEAR_EVENTS)if(e.y===S.year&&e.s===S.season&&e.ok(S)){L(e.t(S),'ev');applyFx(e.f)}
  /* 랜덤 이벤트 */
  /* 힘든 시기: 위기 → 신의 응원이 닿으면 회복 */
  if(S.crisis>0){
    if(S.cheered){
      L(`누군가 곁에 있다는 따뜻한 기운이 닿았다. ${eun(n)} 용기를 내 속마음을 털어놓고 전문 상담을 받기 시작했다. (멘탈 +15, 행복 +10, 신뢰 +5)`,'big');
      applyFx({mental:15,happy:10});S.trust=cl(S.trust+5);S.crisis=0;S.dep=Math.max(S.dep||0,1);
    }else if(--S.crisis<=0){
      if(Math.random()<.4){endLife('crisis');return}
      L(`${eun(n)} 혼자 끙끙 앓았지만, 주변 사람이 이상함을 눈치채고 곁에 있어 주었다. 상담을 받기 시작했다. (멘탈 +8, 행복 +3)`,'big');
      applyFx({mental:8,happy:3});S.dep=Math.max(S.dep||0,1);
    }else{
      L(`${eun(n)} 여전히 아무에게도 말하지 못하고 있다. 💌 응원이 필요해 보인다. (멘탈 -3)  ※ 자살예방 상담전화 109`,'ev');applyFx({mental:-3});
    }
  }else if(S.dep>0){
    S.dep--;if(S.cheered)S.dep=Math.max(0,S.dep-1);
    if(S.dep>0){L(`우울한 날들이 이어진다. ${n}의 얼굴에서 웃음이 사라졌다. (멘탈 -4, 행복 -4)`,'ev');applyFx({mental:-4,happy:-4})}
    else{L(`${eun(n)} 조금씩 일상을 되찾았다. 오랜만에 웃음이 나왔다. (멘탈 +12, 행복 +8)`,'big');applyFx({mental:12,happy:8})}
  }
  rollEvents(L,a,Math.random()<EVP.two?2:1,EVP.s);
  burnoutCheck(L,n);
  /* 단계 전환 & 시간 */
  advance(L);
  S.power=MAX_POWER;S.cmds=0;S.cheered=false;
  window._L=null;
  save();render();
}
function addLog(t,c){
  if(window._L)return window._L(t,c);
  if(!S.log.length||S.log[0].h!=='__now'){S.log.unshift({h:'__now',l:[]})}
  S.log[0].l.push({t,c});
}
function tierOf(){
  const sc=S.grade+ri(-10,10)+S.spec/10+regT();
  return sc>=92?'서울대':sc>=85?pick(['고려대','연세대']):sc>=72?'서울권 대학':sc>=58?'경기권 대학':sc>=45?'지방권 대학':sc>=35?'2년제 대학':null;
}
const TIERS=[{n:'서울대',lv:0,b:35},{n:'고려대',lv:1,b:30},{n:'연세대',lv:1,b:30},{n:'서울권 대학',lv:2,b:18},{n:'경기권 대학',lv:3,b:9},{n:'지방권 대학',lv:4,b:3},{n:'2년제 대학',lv:5,b:-2}];
const TDESC={'서울대':'최고의 명문. 스펙·취업 최상, 경쟁도 최상이에요','고려대':'명문 사학. 강한 인맥과 높은 취업률','연세대':'명문 사학. 폭넓은 인맥과 높은 취업률','서울권 대학':'서울의 대학. 인프라와 취업에 유리해요','경기권 대학':'수도권 대학. 균형 잡힌 무난한 선택','지방권 대학':'지방 대학. 생활비 부담이 적고 학업에 집중하기 좋아요','2년제 대학':'전문대. 2년 만에 졸업하고 빠르게 취업해요'};
const lvOf=n=>(TIERS.find(t=>t.n===n)||{lv:5}).lv;
const uniBonus=()=>(TIERS.find(t=>t.n===S.tier)||{b:0}).b;
function startAdmission(L,mode){
  const t=tierOf()||'2년제 대학';S.admit=t;S.admitMode=mode;S.pending='admit';
  L(`${eun(S.name)} 입시 결과를 받아들었다. ${t}까지 합격선이다!`,'big');
}
function enterUniv(L,mode,major,forceTier){
  const tier=forceTier||tierOf()||'2년제 대학';
  S.stage='univ';S.tier=tier;S.stageT=0;S.univT=0;S.univLen=tier==='2년제 대학'?8:UNIV_LEN;
  L(mode==='late'?`${ga(S.name)} 검정고시와 수능을 거쳐 늦깎이로 ${tier}에 입학했다! 🎓`:`${ga(S.name)} ${tier}에 합격했다! 🎓`,'big');
  S.hist.push(`${S.year} ${tier} 입학${mode==='late'?' (늦깎이)':''}`);
  applyFx({happy:10,mental:5});if(major)S.major=major;else S.pending='major';
}
function trySearch(L,extra=0){
  const bonus=uniBonus()+jobBonus();
  const sc=S.spec*.55+S.grade*.28+S.social*.1+bonus+ri(-14,14)+(typeof extra==='number'?extra:0);
  if(sc<30)return false;
  S.offer=Math.round(sc);S.pending='company';
  L(`${eun(S.name)} 여러 회사에서 합격 소식을 받았다! 🎉 어디로 갈까?`,'big');
  return true;
}
function advance(L){
  const n=S.name;
  if(S.stage==='middle'&&S.stageT>=MIDDLE_LEN){S.stage='high';S.stageT=0;L(`${eun(n)} 중학교를 졸업했다. 어느 고등학교로 갈지 정해야 한다.`,'big');S.pending='hs';S.hist.push(`${S.year+(S.season===3?1:0)} 고등학교 입학`)}
  else if(S.stage==='high'&&S.stageT>=12){
    S.stageT=0;S.pending='after';L(`${eun(n)} 고등학교를 졸업했다. 이제 진로를 정해야 한다.`,'big');
  }
  else if(S.stage==='univ'&&S.onLeave>0){
    S.onLeave--;if(S.onLeave<=0){S.onLeave=0;L(`⏸️ 휴학 기간이 끝났다. 복학할 시간이다. 🎓`,'big');S.backT=3;S.hist.push(`${S.year} 복학`)}
  }
  else if(S.stage==='univ'){
    S.univT=(S.univT||0)+1;if(S.univT===Math.floor((S.univLen||16)*3/8))S.pending='univ2';
    if(S.univT>=(S.univLen||16)){S.stage='hunt';S.stageT=0;S.pending='career';
      /* 마을 판의 4년제: 학교 생활은 3년, 4학년부터는 일할 수 있고 졸업장은 1년 뒤에 받는다 */
      if(UNIV_LEN<16&&(S.univLen||16)>8){S.year4=5;L(`${eun(n)} 4학년이 됐다. 이제부터는 직장에 다닐 수 있다.`,'big');S.hist.push(`${S.year+(S.season===3?1:0)} 대학교 4학년`)}
      else{L(`${eun(n)} 대학을 졸업했다. 이제 진로를 정해야 한다.`,'big');S.hist.push(`${S.year+(S.season===3?1:0)} 대학 졸업`)}}
  }
  else if(S.stage==='army'){
    S.armyLeft--;
    if(S.armyLeft<=0){S.stage=S.prev||'univ';S.prev=null;L(`${eun(n)} 전역했다! 군대 밖 공기가 달다. 🎖️`,'big');S.hist.push(`${S.year} 전역`);applyFx({mental:6,spec:2,health:4})}
  }
  else if(S.stage==='hunt'){
    const bonus=uniBonus()+jobBonus();
    const sc=S.spec*.55+S.grade*.28+S.social*.1+bonus+ri(-14,14)+(typeof extra==='number'?extra:0);
    const tier=sc>=95?'대기업':sc>=66?'중견·공기업':sc>=46?'중소·스타트업':sc>=30?'계약직':null;
    if(tier&&Math.random()<.5){S.stage='hunt';trySearch(L)}
  }
  if(S.year4>0&&!['univ','army','prison'].includes(S.stage)&&--S.year4===0){L(`${eun(n)} 4학년을 마치고 대학을 졸업했다. 🎓`,'big');S.hist.push(`${S.year} 대학 졸업`)}
  /* 시간 */
  S.season++;
  if(S.season>3){S.season=0;S.year++}
  /* 입대: 남자 2021년 봄 */
  if(S.male&&!S.slArmy&&S.year===ARMY_YEAR&&S.season===0&&['univ','gap','hunt','job','dropM','dropH','biz'].includes(S.stage)){
    S.prev=S.stage;S.stage='army';S.armyLeft=ARMY_SEASONS;L(`${eun(n)} 입대했다. 🪖 (${ARMY_SEASONS}계절 동안 군 복무)`,'big');S.hist.push(`${ARMY_YEAR} 입대`);S.pending='army';
  }
  if(S.year>=END_YEAR)finish();
}

