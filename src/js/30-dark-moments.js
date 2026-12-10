/* ===== 일탈·비극 2: 같은 '나쁜 선택'도 어떤 방식으로 하느냐에 따라 전혀 다른 하루가 된다 =====
 * 도박·음주운전·바람·사기 제안·가출·은둔은 누르면 한 번 더 묻는다. 방식마다 장소·위험·보상·후폭풍이 다르고,
 * 늘 "멈출 수 있는 길"이 하나는 있다(대리운전, 신고, 쉼터, 사과). 직접적인 묘사 없이 결과와 여파로만 전한다.
 * 도박은 가상의 이야기일 뿐 실제 돈·베팅은 없다. */
const playD=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
const DUI_CTX=['🍻 회식이 길어져 막차도 끊겼다. 차 열쇠가 주머니에서 짤랑거린다.','🎂 친구 생일 모임이 끝났다. 몇 잔 마신 뒤라 얼굴이 달아올랐다.','😔 속상해서 혼자 마시다 보니 새벽이 되었다. 집까지 차로 십 분이다.'];
function darkMomentStart(a,id,L,n){
  if(a==='gamble'){S.dkId=id||'light';S.pending='dk_gamble';L('🎰 한 판 하러 갈까 망설이는 중이다. 어디서 할까?','ev');return true}
  if(a==='dui'){S.dkCtx=pick(DUI_CTX);S.pending='dk_dui';L(S.dkCtx,'ev');return true}
  if(a==='affair'){S.pending='dk_affair';L('💔 흔들리는 마음이 한곳으로 기울고 있다. 누구에게 마음이 간 걸까?','ev');return true}
  if(a==='scam'){S.pending='dk_scam';L('📞 "하루 일하고 큰돈"이라는 솔깃한 제안이 도착했다.','ev');return true}
  if(a==='vanish'){
    if(id==='return'||S.hidT>0)return false;
    const k=id||'hermit';S.dkKind=k;S.pending=k==='runaway'?'dk_run':k==='disappear'?'dk_disap':'dk_hermit';
    L({runaway:'🚪 집이 답답해서 뛰쳐나왔다. 발길이 어디로 향할까?',disappear:'📵 모든 연락을 끊고 사라지고 싶다. 어디로 갈까?',hermit:'🕳️ 방에 틀어박히기로 했다. 그 안에서 무엇을 하며 지낼까?'}[k],'ev');return true}
  return false;
}
const gAfter=()=>{if((S.addict||0)>=4&&!S.gambling){S.gambling=true;if(!S.pending)S.pending='gambleHelp';S.hist.push(`${S.year} 도박에 빠졌다`)}};
const gWarn=L=>L('※ 도박은 중독과 빚, 가족의 해체로 이어질 수 있어요. 도박 문제로 힘들다면 한국도박문제예방치유원 상담전화(1336)에서 도움을 받을 수 있어요. (이 이야기에서는 가상의 도박만 다룹니다)','ev');

/* ---------- 도박 ---------- */
CH.dk_gamble={title:'🎰 어디서 해 볼까? (가상의 이야기)',text:s=>`${s.dkId==='big'?'이번에는 큰 판이다.':'가볍게 한 판만.'} 어디서, 어떤 게임을 할까? (중독 ${s.addict||0}${s.debt?` · 빚 ${s.debt}만원`:''})`,opts:[
 {id:'cards',label:'🃏 친구들과 포커 모임',desc:'승률 보통 · 중독 ↓ · 친구 사이가 틀어질 수 있어요'},
 {id:'sports',label:'⚽ 경기 결과에 베팅',desc:'공부한 만큼 맞혀요 · 연패하면 본전 생각이 커져요'},
 {id:'slot',label:'🎰 밤새 온라인 슬롯',desc:'잭팟 노림 · 중독 ↑↑ · 몸과 마음이 상해요'},
 {id:'stop',label:'🚪 그냥 돌아선다',desc:'발길을 돌려요 · 마음이 한결 가벼워져요'}]};
APPLY.dk_gamble={
 cards:()=>{const big=S.dkId==='big',stake=big?200:50;S.addict=(S.addict||0)+(big?2:1);let m;
  if(Math.random()<.45){S.money+=Math.round(stake*1.8);applyFx({happy:3,social:1});m=`🃏 친구들과 둘러앉아 포커를 쳤다. 마지막 판에 좋은 패가 들어와 ${Math.round(stake*1.8)}만원을 땄다. 웃고 떠드는 분위기가 좋아서 더 위험하다는 생각이 들었다. (+${Math.round(stake*1.8)}만원, 행복 +3)`}
  else{loseMoney(stake);applyFx({mental:-4,social:Math.random()<.25?-5:0});m=`🃏 판이 거듭될수록 말수가 줄었다. ${stake}만원을 잃었고, 누군가 "너 패 속이는 거 아니야?"라는 농담 같은 말을 던졌다. 웃어넘겼지만 분위기가 서늘했다. (-${stake}만원, 멘탈 -4)`}
  playD('hangout');gWarn(addLog);gAfter();return m},
 sports:()=>{const big=S.dkId==='big',streak=S.lossStreak||0,stake=Math.round((big?300:80)*(1+Math.min(streak,3)*.3)),p=Math.min(.55,.3+(S.spec||0)/300);S.addict=(S.addict||0)+(big?2:1);let m;
  if(Math.random()<p){S.money+=Math.round(stake*1.7);S.lossStreak=0;applyFx({happy:4});m=`⚽ 밤새 기록을 뒤져 고른 경기가 맞아떨어졌다. ${Math.round(stake*1.7)}만원이 손에 들어왔다. "역시 내가 읽었다"는 생각이 가장 위험한 순간이다. (+${Math.round(stake*1.7)}만원, 행복 +4)`}
  else{loseMoney(stake);S.lossStreak=streak+1;applyFx({mental:-5});m=`⚽ 응원하던 팀이 후반 막판에 골을 먹었다. ${stake}만원이 사라졌다. ${streak>=1?`${streak+1}연패다. 본전만 찾자는 생각에 판돈이 점점 불어났다.`:'다음 경기에서 만회하면 된다는 생각이 떠나지 않는다.'} (-${stake}만원, 멘탈 -5)`}
  playD('pcroom');gWarn(addLog);gAfter();return m},
 slot:()=>{const big=S.dkId==='big',stake=big?150:40;S.addict=(S.addict||0)+(big?3:2);let m;
  if(Math.random()<.04){S.money+=stake*8;applyFx({happy:6,health:-2});m=`🎰 새벽 네 시, 화면에 잭팟이 터졌다. ${stake*8}만원. 손이 떨렸다. 그 순간 이 늪에서 빠져나올 수 있는 확률이 얼마나 되는지는 생각하지 못했다. (+${stake*8}만원, 행복 +6, 체력 -2)`}
  else if(Math.random()<.3){S.money+=Math.round(stake*1.5);applyFx({health:-2});m=`🎰 밤새 화면을 눌렀다. 작게 몇 번 터졌지만 결국 본전 근처에서 아침이 밝았다. 눈은 빨갛고 시간은 사라졌다. (+${Math.round(stake*1.5)}만원, 체력 -2)`}
  else{loseMoney(stake);applyFx({mental:-5,health:-2});m=`🎰 "한 번만 더"를 몇 번이나 되뇌었는지 모른다. 아침 햇빛 아래서 ${stake}만원이 사라진 것을 확인했다. 어깨와 눈이 쑤셨다. (-${stake}만원, 멘탈 -5, 체력 -2)`}
  playD('game');gWarn(addLog);gAfter();return m},
 stop:()=>{S.addict=Math.max(0,(S.addict||0)-1);applyFx({mental:3});playD('street');return '🚪 문 앞까지 갔다가 돌아섰다. 주머니의 돈을 만지작거리다 근처 분식집에서 떡볶이를 사 먹었다. 별것 아닌 선택인데 이상하게 뿌듯했다. (멘탈 +3, 중독 -1)'}
};
/* ---------- 음주운전 ---------- */
CH.dk_dui={title:'🚗 열쇠를 쥔 손',text:s=>`${s.dkCtx||''} 어떻게 할까?`,opts:[
 {id:'call',label:'📱 대리운전을 부른다',desc:'-5만원 · 아무 일도 일어나지 않아요 · 가장 현명해요'},
 {id:'sleep',label:'🛏️ 차에 타지 않고 근처에서 자고 간다',desc:'-3만원 · 불편하지만 안전해요'},
 {id:'drive',label:'🔑 그냥 운전한다',desc:'사고·면허 취소·처벌 위험 · 남의 목숨까지 걸려요'}]};
APPLY.dk_dui={
 call:()=>{S.money=Math.max(0,S.money-5);applyFx({mental:1});playD('subway');return '📱 대리운전 앱을 눌렀다. 기사님을 기다리며 밤바람을 맞았다. 별일 아닌 5만원이 오늘 밤 가장 잘 쓴 돈이었다. (-5만원, 멘탈 +1)'},
 sleep:()=>{S.money=Math.max(0,S.money-3);applyFx({health:-1,mental:1});playD('rest');return '🛏️ 열쇠를 가방 깊숙이 넣고 근처 찜질방(모텔)으로 들어갔다. 쑤시는 몸으로 눕자 의외로 마음이 놓였다. (-3만원, 체력 -1)'},
 drive:()=>{S.delinq=cl((S.delinq||0)+12);applyFx({health:-2});const r=Math.random();
  addLog('※ 음주운전은 자신과 남의 목숨을 위협하는 중대한 범죄예요. 사고가 나지 않아도 처벌 대상이에요. 술을 마셨다면 대리운전이나 대중교통을 이용해 주세요.','ev');playD('duiroad');
  if(r<.3){S.license=false;if(S.car)S.car=false;startCrime('dui');return '🚔 도로 위에서 사고가 났다. 사이렌 소리와 함께 모든 것이 멈췄다… 상대방은 병원으로 옮겨졌다.'}
  if(r<.65){S.license=false;loseMoney(300);S.felony=true;applyFx({mental:-8,happy:-5});S.hist.push(`${S.year} 음주운전 단속에 적발되어 면허가 취소되었다`);return '🚔 음주 단속에 적발되었다. 면허가 취소되고 벌금과 처분으로 큰 대가를 치렀다. (멘탈 -8, 행복 -5, -300만원, 면허 취소, 전과)'}
  applyFx({mental:-3});return '아무 일 없이 집에 도착했지만, 운전대를 잡던 손이 계속 떨렸다. 운이 좋았을 뿐이다. (멘탈 -3)'}
};
/* ---------- 바람 ---------- */
CH.dk_affair={title:'💔 누구에게 마음이 갔을까',text:s=>`${s.married?'배우자':'연인'} 몰래 마음이 흔들리고 있다. 상대는 누구일까?`,opts:[
 {id:'coworker',label:'💼 같은 곳에서 매일 보는 사람',desc:'설렘은 가깝지만 소문과 일터가 걸려요'},
 {id:'ex',label:'💭 오랜만에 연락 온 옛 연인',desc:'추억이 앞서요 · 공통 친구를 통해 들통나기 쉬워요'},
 {id:'online',label:'📱 SNS에서 알게 된 사람',desc:'가볍게 시작해요 · 뜻밖의 함정이 있을 수 있어요'},
 {id:'stop',label:'🚪 마음을 접는다',desc:'아무 일도 없었던 일로 해요 · 가장 책임 있는 길'}]};
APPLY.dk_affair={
 coworker:()=>{S.affairT=5;S.affairN=(S.affairN||0)+1;applyFx({happy:2,mental:-4});S.hist.push(`${S.year} 연인 몰래 가까운 사람과 마음을 나눴다`);playD(S.stage==='job'?'office':'campus');S.pending='affair';
  let m=`💼 매일 마주치는 사람과 점심을 함께하는 날이 늘었다. 같은 농담에 웃는 순간이 설렜고, 그만큼 죄책감이 쌓였다.`;
  if(Math.random()<.3){applyFx({social:-4});m+=' 이미 몇몇 동료가 수군거리기 시작했다. (인맥 -4)'}return m+' (행복 +2, 멘탈 -4)'},
 ex:()=>{S.affairT=6;S.affairN=(S.affairN||0)+1;applyFx({happy:3,mental:-6});S.hist.push(`${S.year} 옛 연인과 다시 연락했다`);playD('datecafe');S.pending='affair';
  return '💭 "잘 지내?"로 시작한 메시지가 밤새 이어졌다. 오랜만에 만난 카페에서 옛날 이야기를 하다 마음이 먹먹해졌다. 공통 친구들이 이미 눈치를 챈 것 같다. (행복 +3, 멘탈 -6)'},
 online:()=>{S.affairT=4;S.affairN=(S.affairN||0)+1;S.pending='affair';playD('phone');
  if(Math.random()<.35){loseMoney(120);applyFx({mental:-7,happy:-3});S.hist.push(`${S.year} 온라인에서 만난 사람에게 속았다`);return '📱 다정한 말이 오가던 상대가 어느 날 급하게 돈이 필요하다고 했다. 송금하고 나서야 프로필 사진이 가짜였다는 걸 알았다. 창피해서 누구에게도 말하지 못한다. (-120만원, 멘탈 -7, 행복 -3)'}
  applyFx({happy:2,mental:-3});S.hist.push(`${S.year} 연인 몰래 온라인에서 사람을 만났다`);return '📱 휴대폰 속 다정한 말이 하루의 낙이 되었다. 알림이 올 때마다 가슴이 두근거리고, 연인의 메시지는 괜히 뒤로 미루게 된다. (행복 +2, 멘탈 -3)'},
 stop:()=>{applyFx({mental:2});playD('heartfelt');return '🚪 오래 망설이던 메시지를 지웠다. 연인의 얼굴이 떠올라 괜히 전화를 걸었다. 아무것도 모르는 목소리가 반가웠다. (멘탈 +2)'}
};
/* ---------- 사기 가담 제안 ---------- */
CH.dk_scam={title:'📞 수상한 제안',text:s=>`"고수익 알바"라는 제안이다. 하는 일은 말해 주지 않는다. 어떻게 할까?`,opts:[
 {id:'refuse',label:'🛑 거절하고 112에 신고한다',desc:'범죄를 막아요 · 마음이 떳떳해져요'},
 {id:'cash',label:'💵 현금을 받아 전달하는 일',desc:'큰돈 · 체포 위험 ↑↑'},
 {id:'bank',label:'🏦 내 통장을 빌려준다',desc:'조금 · 계좌가 범죄에 쓰이고 책임이 내게 와요'},
 {id:'call',label:'☎️ 전화로 사람을 속이는 일',desc:'가장 큰돈 · 가장 큰 피해 · 체포 위험 ↑↑↑'}]};
APPLY.dk_scam={
 refuse:()=>{applyFx({mental:4,spec:1});S.delinq=Math.max(0,(S.delinq||0)-3);if(Math.random()<.3){S.money+=10}playD('police');return '🛑 제안 메시지를 캡처해 112에 신고했다. 경찰관은 "이런 제안이 정말 많다"며 고맙다고 했다. 마음이 의외로 깨끗했다. (멘탈 +4, 스펙 +1)'},
 cash:()=>scamOutcome('cash',ri(150,300),.5),
 bank:()=>scamOutcome('bank',ri(30,80),.3),
 call:()=>scamOutcome('call',ri(400,800),.7)
};
function scamOutcome(kind,gain,base){
  addLog('※ 보이스피싱·사기 가담은 피해자의 삶을 무너뜨리는 중대한 범죄예요. "고수익 알바" 제안이 범죄 가담일 수 있어요. 의심되면 경찰(112)이나 금융감독원(1332)에 문의하세요.','ev');
  S.delinq=cl((S.delinq||0)+(kind==='bank'?12:25));S.scamN=(S.scamN||0)+1;
  playD(kind==='call'?'scamcall':kind==='bank'?'phone':'street');
  if(Math.random()<base+.1*(S.scamN-1)){startCrime('fraud');return '🚔 어느 날 경찰이 찾아왔다. 몇 번의 "알바"가 수많은 사람들의 삶을 흔들었다는 사실이 선명해졌다…'}
  S.money+=gain;applyFx({mental:-8,happy:-3});
  return `${{cash:'💵 모르는 번호가 알려 준 장소에서 봉투를 받아 전달했다.',bank:'🏦 통장과 카드를 건넸다. 이 계좌가 어디에 쓰이는지 묻지 않았다.',call:'☎️ 대본을 따라 전화를 걸었다. 목소리가 떨리는 누군가의 숨소리가 계속 귓가에 남았다.'}[kind]} 큰돈이 손에 들어왔지만 마음은 조금도 편하지 않다. 경찰차만 봐도 가슴이 철렁 내려앉는다. (+${gain}만원, 멘탈 -8, 행복 -3)`;
}
/* ---------- 가출 · 잠적 · 은둔 ---------- */
function setHide(kind,t){S.hidT=t;S.hidKind=kind;S.hist.push(`${S.year} ${{runaway:'가출',disappear:'잠적',hermit:'은둔'}[kind]}했다`)}
CH.dk_run={title:'🚪 집을 뛰쳐나왔다',text:()=>'밤거리에 서 있다. 어디로 갈까? (청소년전화 1388은 24시간 상담해요)',opts:[
 {id:'friend',label:'🏠 친한 친구 집으로 간다',desc:'따뜻한 밥 · 금방 가라앉아요'},
 {id:'night',label:'🌃 PC방·찜질방을 전전한다',desc:'자유롭지만 위험한 사람을 만날 수 있어요 · 학업 ↓'},
 {id:'shelter',label:'🛟 청소년 쉼터에 연락한다',desc:'도움을 받아요 · 가장 안전해요'}]};
APPLY.dk_run={
 friend:()=>{setHide('runaway',3);applyFx({mental:-1,social:1});playD('hangout');return '🏠 친구가 아무 말 없이 문을 열어 주었다. 친구 어머니가 끓여 주신 라면과 계란말이를 먹고 나서야 눈물이 났다. (멘탈 -1)'},
 night:()=>{setHide('runaway',5);S.delinq=cl((S.delinq||0)+6);applyFx({mental:-3,health:-2});playD('pcroom');
  let m='🌃 PC방에서 밤을 새우고 찜질방에서 눈을 붙였다. 자유로웠지만 몸이 점점 무거워졌다.';
  if(Math.random()<.3){S.delinq=cl((S.delinq||0)+8);m+=' 밤거리에서 말을 걸어온 형들이 "같이 놀자"며 담배와 술을 권했다. (일탈 지수 +8)'}return m+' (멘탈 -3, 체력 -2)'},
 shelter:()=>{setHide('runaway',2);applyFx({mental:3});S.delinq=Math.max(0,(S.delinq||0)-3);playD('counseling');return '🛟 1388에 전화하자 상담사가 차분히 이야기를 들어 주었다. 쉼터에서 따뜻한 이불과 밥, 그리고 이야기를 들어 줄 어른을 만났다. (멘탈 +3)'}
};
CH.dk_disap={title:'📵 연락을 끊고 사라진다',text:()=>'휴대폰은 꺼 두었다. 어디로 갈까?',opts:[
 {id:'hometown',label:'🌾 아무도 모르는 시골 외갓집',desc:'조용히 쉬어요 · 가족이 곧 찾아와요'},
 {id:'city',label:'🏙️ 낯선 도시의 게스트하우스',desc:'-80만원 · 자유롭지만 일터가 위험해요'},
 {id:'sauna',label:'♨️ 찜질방을 전전한다',desc:'-20만원 · 몸이 지쳐요'}]};
APPLY.dk_disap={
 hometown:()=>{setHide('disappear',3);applyFx({mental:2,health:1});playD('parkwalk');return '🌾 외할머니 댁 마루에 앉아 아무 말 없이 며칠을 보냈다. 할머니는 질문 대신 삶은 감자를 건넸다. (멘탈 +2, 체력 +1)'},
 city:()=>{setHide('disappear',5);S.money=Math.max(0,S.money-80);applyFx({mental:-3});playD('street');return '🏙️ 처음 가 보는 도시의 골목을 걷고, 게스트하우스 옥상에서 모르는 사람들과 맥주를 나눴다. 휴대폰엔 부재중 전화가 쌓여 갔다. (-80만원, 멘탈 -3)'},
 sauna:()=>{setHide('disappear',4);S.money=Math.max(0,S.money-20);applyFx({health:-2,mental:-3});playD('rest');return '♨️ 찜질방 수면실에서 몇 밤을 보냈다. 얇은 이불 아래에서 천장 불빛만 올려다보았다. (-20만원, 체력 -2, 멘탈 -3)'}
};
CH.dk_hermit={title:'🕳️ 방 안에서 무엇을 하며 지낼까',text:()=>'문을 닫고 커튼을 쳤다. 시간이 흐르는 방법은 하나가 아니다.',opts:[
 {id:'game',label:'🎮 게임에 빠져 지낸다',desc:'잠시 잊어요 · 체력과 마음이 닳아요'},
 {id:'food',label:'🍜 배달 음식으로 버틴다',desc:'-30만원 · 몸이 상해요'},
 {id:'write',label:'✍️ 익명으로 글을 쓴다',desc:'뜻밖의 위로를 만날 수도 있어요'}]};
APPLY.dk_hermit={
 game:()=>{setHide('hermit',5);applyFx({happy:2,mental:-3,health:-2});playD('game');return '🎮 서버 속에서는 아무도 내 이름을 묻지 않았다. 밤낮이 뒤바뀌고, 같은 팀 사람들의 채팅만 사람 목소리처럼 느껴졌다. (행복 +2, 멘탈 -3, 체력 -2)'},
 food:()=>{setHide('hermit',5);S.money=Math.max(0,S.money-30);applyFx({health:-2,mental:-3});playD('hermit');return '🍜 문고리에 걸려 오는 배달 봉투가 바깥세상과의 유일한 연결이었다. 식은 국물과 빈 용기가 쌓여 갔다. (-30만원, 체력 -2, 멘탈 -3)'},
 write:()=>{setHide('hermit',5);const lucky=Math.random()<.4;applyFx({mental:lucky?2:-3,social:lucky?3:0});playD('hobbywrite');
  return lucky?'✍️ 이름 없이 올린 짧은 글에 "저도 그랬어요"라는 댓글이 달렸다. 모르는 사람의 한 줄이 이상하게 오래 가슴에 남았다. (멘탈 +2, 인맥 +3)':'✍️ 밤새 쓴 글을 올렸지만 아무 반응이 없었다. 화면 속 커서만 깜빡였다. (멘탈 -3)'}
};
/* ---------- 비극 2: 때리고 난 뒤의 선택 ---------- */
CH.hitAfter={title:'👊 그 일 이후',text:s=>`${(HITT[s.hitId]||{n:'그 사람'}).n}을(를) 때린 일이 머리를 떠나지 않는다. 어떻게 할까?`,opts:[
 {id:'apology',label:'🙇 찾아가 진심으로 사과한다',desc:'-30만원 · 용서받을지는 몰라도 가장 책임 있는 길'},
 {id:'avoid',label:'📵 연락을 끊고 피한다',desc:'당장은 편해요 · 소문과 신고가 따라올 수 있어요'},
 {id:'justify',label:'🛡️ 내가 옳았다고 스스로를 설득한다',desc:'마음은 단단해져요 · 폭력이 습관이 될 수 있어요'}]};
APPLY.hitAfter={
 apology:()=>{S.money=Math.max(0,S.money-30);S.delinq=Math.max(0,(S.delinq||0)-8);applyFx({mental:2,social:3});S.hist.push(`${S.year} 폭행한 사람에게 사과했다`);playD('heartfelt');return '🙇 손에 들고 간 음료수가 떨렸다. 상대는 한참 말이 없었다. 그러다 "다시는 그러지 마"라고만 했다. 용서가 아니라 한 번의 기회였다. (-30만원, 일탈 지수 -8, 멘탈 +2, 인맥 +3)'},
 avoid:()=>{S.delinq=cl((S.delinq||0)+3);applyFx({mental:-2,social:-3});S.hitReport=(S.hitReport||0)+1;playD('sad');return '📵 메시지를 확인하지 않고 휴대폰을 꺼 두었다. 소문이 어디까지 퍼졌을지 상상하느라 며칠이 길었다. (일탈 지수 +3, 멘탈 -2, 인맥 -3)'},
 justify:()=>{S.delinq=cl((S.delinq||0)+6);S.angerPattern=(S.angerPattern||0)+1;applyFx({mental:2,social:-4,happy:1});playD('hit');return '🛡️ "그 사람이 먼저 건드렸으니까." 같은 문장을 몇 번이나 되뇌었다. 마음은 단단해졌지만 주변 사람들이 조금씩 거리를 두기 시작했다. (일탈 지수 +6, 인맥 -4)'}
};
EVENTS.push(
ES('hit',2,s=>civ(s)&&(s.hitReport||0)>0&&Math.random()<.5,s=>`연락을 끊어 둔 사이 폭행 사실이 주변에 퍼졌다. 사람들이 나를 보는 눈빛이 달라졌다. (인맥 -4, 멘탈 -3)`,{social:-4,mental:-3},s=>{s.hitReport=Math.max(0,(s.hitReport||0)-1)}),
ES('sad',2,s=>civ(s)&&(s.angerPattern||0)>=2,s=>`사소한 말다툼에도 주먹부터 쥐게 되는 자신이 낯설었다. 이렇게까지 변할 줄은 몰랐다. (멘탈 -3, 일탈 지수 +3)`,{mental:-3},s=>{s.delinq=Math.min(100,(s.delinq||0)+3)})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
