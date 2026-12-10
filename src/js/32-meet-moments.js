/* ===== 만남·결정: 같은 '고백'도 방식에 따라, 같은 '소개팅'도 장소에 따라 전혀 다른 하루가 된다 =====
 * 고백·소개팅·과팅·클럽·헌팅포차·결혼·자퇴·이별은 누르면 한 번 더 묻는다. 방식마다 장소·확률·여파가 다르고
 * 늘 "그만두는 길"이 하나는 있다. 연인이 이미 있으면 소개팅 류는 기존 흐름(들킬 위험)대로 흘러간다. */
const loveP=b=>Math.min(.75,Math.max(.1,b+S.social/350+S.happy/700+(hasT('extro')?.06:0)-(hasT('shy')?.04:0)));
function winLove(how,msg,fx){S.partner=true;S.hist.push(`${S.year} ${how}`);applyFx(fx||{happy:10});return msg}
function meetMomentStart(a,L,n){
  if(a==='confess'){S.pending='mt_confess';L('💘 마음을 전하기로 했다. 가슴이 두근거린다. 어떻게 전할까?','ev');return true}
  if(S.partner&&['blind','gwating','club','hunting'].includes(a))return false;
  if(a==='blind'){S.pending='mt_blind';L('💝 소개팅이 잡혔다. 어디서 만날까?','ev');return true}
  if(a==='gwating'){S.pending='mt_gwa';L('🎓 과팅 자리다. 분위기를 어떻게 이끌까?','ev');return true}
  if(a==='club'){S.pending='mt_club';L('🪩 클럽 앞에 줄이 길다. 안에서 무엇을 할까?','ev');return true}
  if(a==='hunting'){S.pending='mt_hunt';L('🍻 포장마차 골목, 옆 테이블에서 말을 걸어왔다. 어떻게 할까?','ev');return true}
  if(a==='marry'){S.pending='mt_marry';L('💍 결혼을 결심했다. 어떤 결혼식을 올릴까?','ev');return true}
  if(a==='breakup'){S.pending='mt_breakup';L('💔 이별을 생각하고 있다. 어떻게 전할까?','ev');return true}
    return false;
}
/* ---------- 고백 ---------- */
CH.mt_confess={title:'💘 어떻게 마음을 전할까?',text:s=>'좋아하는 마음을 전할 방법을 골라요.',opts:[
 {id:'letter',label:'📝 손편지를 건넨다',desc:'수줍은 사람에게 유리 · 거절당해도 상처가 작아요'},
 {id:'direct',label:'🗣️ 노을 아래 직접 말한다',desc:'사교적일수록 유리 · 거절당하면 아파요'},
 {id:'event',label:'🎈 풍선·이벤트를 준비한다 (-20만원)',desc:'성공하면 크게 기쁘지만, 실패하면 모두가 지켜봐요',lock:s=>s.money<20?'돈이 모자라요':null},
 {id:'wait',label:'🚪 아직은 때가 아닌 것 같다',desc:'마음에 접어 둬요'}]};
APPLY.mt_confess={
 letter:()=>{const ok=Math.random()<loveP(.42+(hasT('shy')?.12:0));playD('datecafe');
  if(ok)return winLove('고백 성공, 연애 시작','📝 밤새 고쳐 쓴 편지를 책상 서랍에 넣어 두었다. 다음 날 답장이 왔다. "나도 사실… 기다렸어." 💕 (행복 +12)',{happy:12,social:2});
  applyFx({happy:-3,mental:-4});return '📝 편지는 읽혔지만 답은 오지 않았다. 며칠 뒤 복도에서 마주친 눈빛이 미안한 듯 흔들렸다. 그래도 마음을 전한 것만으로 조금은 후련하다. (행복 -3, 멘탈 -4)'},
 direct:()=>{const ok=Math.random()<loveP(.4+(hasT('extro')?.1:0)-(hasT('shy')?.1:0));playD('hangang');
  if(ok)return winLove('고백 성공, 연애 시작','🗣️ 강변에 해가 기울 무렵 용기를 냈다. 한참 뒤에 돌아온 대답은 "응, 나도." 노을이 유난히 붉었다. 💕 (행복 +12, 인맥 +3)',{happy:12,social:3});
  applyFx({happy:-6,mental:-8});return '🗣️ 떨리는 목소리로 마음을 전했지만 돌아온 건 미안하다는 말이었다. 돌아오는 길이 유난히 길었다. (행복 -6, 멘탈 -8)'},
 event:()=>{loseMoney(20);const ok=Math.random()<loveP(.3);playD('amuse');
  if(ok)return winLove('이벤트 고백에 성공했다','🎈 풍선 사이로 걸어 나온 마음에 상대가 웃음을 터뜨렸다. 주위에서 박수가 쏟아졌다. 오늘은 평생 기억할 것 같다. 💕 (행복 +16, 인맥 +4, -20만원)',{happy:16,social:4});
  applyFx({happy:-8,mental:-10,social:-3});return '🎈 풍선을 든 채 고백했지만 상대는 얼굴이 빨개져 고개를 저었다. 구경하던 사람들의 시선이 따가웠다. (행복 -8, 멘탈 -10, 인맥 -3, -20만원)'},
 wait:()=>{applyFx({mental:1});playD('parkwalk');return '🚪 편지를 만지작거리다 가방 속에 다시 넣었다. 조금 더 용기가 생기면 그때 전하기로 했다. (멘탈 +1)'}
};
/* ---------- 소개팅 ---------- */
CH.mt_blind={title:'💝 소개팅, 어디서 만날까?',text:s=>'장소가 분위기를 만들어요.',opts:[
 {id:'cafe',label:'☕ 조용한 카페',desc:'-5만원 · 대화가 잘 통하면 좋아요'},
 {id:'dinner',label:'🍝 분위기 좋은 레스토랑',desc:'-20만원 · 성공 확률 ↑'},
 {id:'movie',label:'🎬 영화관',desc:'-5만원 · 어색하지 않지만 대화는 적어요',lock:s=>ag(s)<19?'19세부터':null},
 {id:'skip',label:'🚪 약속을 취소한다',desc:'미안하지만 마음이 편해요'}]};
const blindEnd=(how,b,cost,sc,ok,no)=>{loseMoney(cost);playD(sc);return Math.random()<loveP(b)&&!S.partner?winLove(how,ok,{happy:10}):(applyFx({happy:-1}),no)};
APPLY.mt_blind={
 cafe:()=>blindEnd('소개팅에서 인연을 만났다',.3,5,'datecafe','☕ 서로 취향을 묻다 보니 두 시간이 훌쩍 지났다. 헤어질 때 "다음엔 내가 살게요"라는 말이 나왔다. 💕 (행복 +10, -5만원)','☕ 예의 바르게 이야기했지만 마음은 움직이지 않았다. 커피만 식어 갔다. (행복 -1, -5만원)'),
 dinner:()=>blindEnd('소개팅에서 인연을 만났다',.45,20,'anniversary','🍝 촛불이 놓인 테이블에서 이야기가 끊이지 않았다. 계산서를 보고 놀랐지만 상대의 웃음이 더 컸다. 💕 (행복 +10, -20만원)','🍝 분위기는 좋았지만 이야기는 겉돌았다. 영수증만 오래 기억에 남았다. (행복 -1, -20만원)'),
 movie:()=>blindEnd('소개팅에서 인연을 만났다',.22,5,'datecinema','🎬 영화가 끝나고 나눈 한마디 감상이 의외로 잘 맞았다. 팝콘 통이 비어 있었다. 💕 (행복 +10, -5만원)','🎬 영화는 재미있었지만 둘은 마지막까지 말을 아꼈다. (행복 -1, -5만원)'),
 skip:()=>{applyFx({mental:1,social:-1});playD('phone');return '🚪 "죄송해요, 일이 생겨서요."라고 문자를 보냈다. 후련하면서도 조금 미안하다. (멘탈 +1, 인맥 -1)'}
};
/* ---------- 과팅 ---------- */
CH.mt_gwa={title:'🎓 과팅, 분위기를 어떻게 이끌까?',text:s=>'테이블에 다섯 명이 둘러앉았다.',opts:[
 {id:'game',label:'🎲 게임으로 분위기를 띄운다',desc:'인맥 ↑ · 친해지기 쉬워요'},
 {id:'talk',label:'💬 한 사람과 진솔하게 이야기한다',desc:'마음이 통하면 연인으로'},
 {id:'drink',label:'🍺 술잔을 기울인다',desc:'인연 ↑ · 숙취와 실수 위험',lock:s=>ag(s)<19?'19세부터':null},
 {id:'leave',label:'🚪 먼저 일어난다',desc:'혼자만의 시간'}]};
APPLY.mt_gwa={
 game:()=>{playD('hangout');applyFx({social:4,happy:2});if(!S.partner&&Math.random()<loveP(.18))return winLove('과팅에서 인연을 만났다','🎲 게임에서 벌칙으로 걸린 사람과 눈이 마주쳤다. 웃음 끝에 번호를 주고받았다. 💕 (행복 +10, 인맥 +4)',{happy:10});return '🎲 벌칙에 걸려 우스꽝스러운 춤을 췄다. 모두가 배를 잡고 웃었다. 새 친구가 몇 생겼다. (인맥 +4, 행복 +2)'},
 talk:()=>{playD('datecafe');if(!S.partner&&Math.random()<loveP(.3))return winLove('과팅에서 인연을 만났다','💬 시끄러운 자리에서 둘만 조용히 이야기를 나눴다. 자리를 옮기자는 말에 웃으며 고개를 끄덕였다. 💕 (행복 +10)',{happy:10});applyFx({happy:1});return '💬 이야기는 즐거웠지만 서로 호감까지는 아니었다. 좋은 친구가 될지도 모른다. (행복 +1)'},
 drink:()=>{playD('drink');applyFx({social:3,health:-2,money:-8});S.drink=cl((S.drink||0)+6);if(!S.partner&&Math.random()<loveP(.25))return winLove('과팅에서 인연을 만났다','🍺 취기가 오르자 말이 술술 나왔다. 택시를 잡아 주던 사람과 번호를 교환했다. 💕 (행복 +10, 인맥 +3)',{happy:10});return '🍺 즐거운 밤이었지만 다음 날 머리가 깨질 듯 아팠다. (체력 -2, 인맥 +3, -8만원)'},
 leave:()=>{applyFx({mental:1});playD('street');return '🚪 "내일 일찍 일어나야 해서요." 인사를 하고 먼저 나왔다. 밤공기가 시원했다. (멘탈 +1)'}
};
/* ---------- 클럽 ---------- */
CH.mt_club={title:'🪩 클럽, 무엇을 할까?',text:s=>'붉은 조명과 낮게 울리는 베이스.',opts:[
 {id:'dance',label:'💃 플로어에서 춤춘다',desc:'행복·인맥 ↑ · 체력 ↓ · 인연의 가능성'},
 {id:'booth',label:'🥂 부스에서 친구들과 수다',desc:'안전하게 즐겨요'},
 {id:'home',label:'🚪 일찍 귀가한다',desc:'아쉽지만 몸이 편해요'}]};
APPLY.mt_club={
 dance:()=>{playD('club');applyFx({happy:4,social:4,health:-3});if(Math.random()<.2){applyFx({grade:-1});}if(!S.partner&&Math.random()<loveP(.1))return winLove('클럽에서 인연을 만났다','💃 눈을 마주친 사람과 박자에 맞춰 춤을 췄다. 소음 속에서 겨우 번호를 주고받았다. 💕 (행복 +10)',{happy:10});return '💃 땀에 흠뻑 젖도록 춤췄다. 스트레스가 날아갔지만 다음 날 다리가 후들거렸다. (행복 +4, 인맥 +4, 체력 -3)'},
 booth:()=>{playD('pocha');applyFx({happy:3,social:3,money:-10});return '🥂 부스에 앉아 음악 사이로 소리를 지르듯 수다를 떨었다. 평소 못 한 이야기를 했다. (행복 +3, 인맥 +3, -10만원)'},
 home:()=>{applyFx({health:1,mental:1});playD('subway');return '🚪 막차를 타고 돌아왔다. 귓속이 아직 웅웅거렸지만 오늘은 잘 잘 수 있을 것 같다. (체력 +1, 멘탈 +1)'}
};
/* ---------- 헌팅포차 ---------- */
CH.mt_hunt={title:'🍻 합석 제안이 왔다',text:s=>'웃는 얼굴로 옆 테이블에서 의자를 끌고 왔다.',opts:[
 {id:'join',label:'🤝 합석한다',desc:'-25만원 · 인연의 가능성 · 숙취 주의'},
 {id:'number',label:'📱 번호만 주고받는다',desc:'가볍게 · 확률은 낮아요'},
 {id:'refuse',label:'🙅 정중히 거절하고 친구들과 즐긴다',desc:'인맥 ↑ · 안전해요'}]};
APPLY.mt_hunt={
 join:()=>{playD('drink');loseMoney(25);applyFx({happy:4,social:3,health:-2});if(!S.partner&&Math.random()<loveP(.2))return winLove('헌팅포차에서 인연을 만났다','🤝 합석한 사람이 의외로 말이 잘 통했다. 마지막 잔을 비울 때쯤 "다음에 또 봐요"가 진심이 되었다. 💕 (행복 +10)',{happy:10});return '🤝 건배가 몇 번 오갔고 이야기는 재미있었지만 서로 연락처까진 묻지 않았다. 다음 날 숙취만 남았다. (행복 +4, 인맥 +3, 체력 -2, -25만원)'},
 number:()=>{playD('phone');if(!S.partner&&Math.random()<loveP(.1))return winLove('헌팅포차에서 인연을 만났다','📱 별 기대 없이 주고받은 번호로 며칠 뒤 안부가 왔다. 어느새 매일 연락하는 사이가 되었다. 💕 (행복 +10)',{happy:10});applyFx({happy:1});return '📱 번호를 저장했지만 연락은 오지 않았다. 그런 밤도 있다. (행복 +1)'},
 refuse:()=>{playD('pocha');applyFx({social:3,happy:3,money:-10});return '🙅 "친구들이랑 왔어요."라고 웃으며 거절했다. 어색함은 잠깐이었고 친구들과의 건배가 더 즐거웠다. (인맥 +3, 행복 +3, -10만원)'}
};
/* ---------- 결혼 ---------- */
const WED={grand:{c:3000,h:18,s:6,sc:'wedding',n:'💒 성대한 예식',m:(n)=>`💒 하객이 가득한 예식장에서 ${eun(n)} 버진로드를 걸었다. 축가와 박수 속에 눈물이 났다. (행복 +18, 인맥 +6, -3000만원)`},small:{c:1000,h:14,s:3,sc:'wedding',n:'🌿 스몰웨딩',m:(n)=>`🌿 가까운 사람들만 모인 작은 예식이었다. 서로의 서약이 한 줄 한 줄 또렷이 들렸다. (행복 +14, 인맥 +3, -1000만원)`},paper:{c:50,h:8,s:0,sc:'street',n:'📄 혼인신고만',m:(n)=>`📄 구청 창구에서 서류에 도장을 찍었다. 소박하지만 편한 시작이었다. 돌아오는 길에 둘이서 국밥을 먹었다. (행복 +8, -50만원)`}};
CH.mt_marry={title:'💍 어떤 결혼식을 올릴까?',text:s=>`가진 돈 ${s.money}만원. 어떤 방식이 둘에게 어울릴까?`,opts:[
 {id:'grand',label:'💒 성대한 결혼식 (-3000만원)',desc:'하객 가득 · 행복 +18 · 돈이 아주 많이 들어요',lock:s=>s.money<3000?'3000만원이 필요해요':null},
 {id:'small',label:'🌿 스몰웨딩 (-1000만원)',desc:'가까운 사람들만 · 행복 +14',lock:s=>s.money<1000?'1000만원이 필요해요':null},
 {id:'paper',label:'📄 혼인신고만 (-50만원)',desc:'소박하게 · 행복 +8'},
 {id:'wait',label:'🚪 조금 더 준비하기로 한다',desc:'결혼은 미뤄요'}]};
function weddingDo(k){const w=WED[k];S.married=true;loseMoney(w.c);applyFx({happy:w.h,social:w.s,mental:3});S.hist.push(`${S.year} 결혼 (${age()}세, ${w.n.replace(/^\S+\s/,'')})`);playD(w.sc);return w.m(S.name)}
APPLY.mt_marry={grand:()=>weddingDo('grand'),small:()=>weddingDo('small'),paper:()=>weddingDo('paper'),wait:()=>{applyFx({mental:1});playD('anniversary');return '🚪 둘은 서로의 손을 잡고 "조금만 더 준비하자"고 약속했다. 반지는 서랍 속에 그대로 있다. (멘탈 +1)'}};
/* ---------- 이별 ---------- */
CH.mt_breakup={title:'💔 어떻게 이별을 전할까?',text:s=>'마음을 정했다면, 방식도 중요해요.',opts:[
 {id:'face',label:'🤝 만나서 솔직하게 말한다',desc:'아프지만 서로 정리할 수 있어요'},
 {id:'text',label:'📱 문자로 통보한다',desc:'도망치듯 끝나요 · 인맥에 소문이 나요'},
 {id:'pause',label:'⏸️ "시간을 갖자"고 한다',desc:'헤어지지는 않아요 · 서로 지쳐요'},
 {id:'stay',label:'🚪 다시 생각해 본다',desc:'이별을 접어 둬요'}]};
function breakDo(how,fx,msg,sc){S.partner=false;S.brkT=4;applyFx(fx);S.hist.push(`${S.year} 연인과 이별 (${how})`);playD(sc);return msg}
APPLY.mt_breakup={
 face:()=>breakDo('만나서 이야기했다',{happy:-9,mental:-6},'🤝 마주 앉아 어렵게 말을 꺼냈다. 상대는 울먹이다 "고마웠어"라고 말했다. 집에 오는 길에 한참을 걸었다. 💔 (행복 -9, 멘탈 -6)','datecafe'),
 text:()=>{applyFx({social:-4});return breakDo('문자로 통보했다',{happy:-6,mental:-7},'📱 긴 문자를 쓰다 지우다 결국 전송을 눌렀다. 답장은 오지 않았고 공통 친구들 사이로 소문이 돌았다. 💔 (행복 -6, 멘탈 -7, 인맥 -4)','phone')},
 pause:()=>{applyFx({mental:-2});S.pauseT=3;playD('hangang');if(Math.random()<.35){return breakDo('시간을 갖다 자연스럽게',{happy:-6,mental:-5},'⏸️ "시간을 갖자"던 말이 서서히 연락이 뜸한 사이로 바뀌었다. 어느새 서로 이별을 받아들였다. 💔 (행복 -6, 멘탈 -5)','breakup')}return '⏸️ 한동안 연락을 줄이고 각자의 시간을 보냈다. 생각은 정리됐지만 마음은 여전히 복잡하다. (멘탈 -2)'},
 stay:()=>{applyFx({mental:1});playD('sunsetwalk');return '🚪 하고 싶은 말을 삼켰다. 오늘은 그냥 손을 잡고 걸었다. (멘탈 +1)'}
};
/* ---------- 자퇴 ---------- */
function dropoutNow(){
  const was=S.stage,n=S.name;
  S.stage=was==='middle'?'dropM':was==='high'?'dropH':'gap';S.stageT=0;S.prog=0;S.tier=null;
  S.hist.push(`${S.year} ${was==='middle'?'중학교':was==='high'?'고등학교':'대학'} 자퇴`);
  applyFx({happy:5,mental:5,social:-5,grade:-8});
}
