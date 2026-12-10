/* ===== 정치·성직: 같은 '활동'도 무엇을 하느냐에 따라 전혀 다른 하루가 된다 =====
 * 정치: 정당 선택 · 정책 연구 · 선거 캠프 · 출마(선거 전략) · 의정 활동
 * 성직: 목회 활동(설교·심방·상담·봉사) · 수행(참선·108배·울력·탁발)
 * 늘 "이번엔 쉬어 가기"가 하나는 있다. 결과는 묘사 없이 여파로만 전한다. */
const _pp=()=>polOf(S);
function polMomentStart(id,L,n,p){
  const age=S.year-2000;
  if(id==='join'&&age>=18&&p.rank<1){S.pending='pl_join';L('🧾 어느 정당의 문을 두드릴까?','ev');return true}
  if(id==='study'&&p.rank>=1){S.pending='pl_study';L('📚 정책을 어떻게 공부할까?','ev');return true}
  if(id==='camp'&&p.rank>=1){S.pending='pl_camp';L('📣 캠프에서 무슨 일을 맡을까?','ev');return true}
  if(id==='duty'&&p.rank>=2){S.pending='pl_duty';L('🗣️ 오늘의 의정 활동은?','ev');return true}
  if(id==='local'&&p.rank<2&&p.rank>=1&&p.cap>=35){S.polKind='local';S.pending='pl_elect';L('🏛️ 지방선거 출마를 선언했다. 어떤 선거운동을 펼칠까?','ev');return true}
  if(id==='national'&&age>=25&&p.rank<3&&(p.rank>=2||p.cap>=75)){S.polKind='national';S.pending='pl_elect';L('🏛️ 총선 출마를 선언했다. 어떤 선거운동을 펼칠까?','ev');return true}
  return false;
}
/* ---------- 정당 ---------- */
const PARTY_INFO={'한결당':'안정과 경험을 앞세워요 · 인맥 ↑','미래시민당':'청년 정책을 앞세워요 · 정치 자본 ↑','국민연대':'현장과 서민을 앞세워요 · 행복 ↑'};
CH.pl_join={title:'🧾 어느 정당에 가입할까?',text:s=>'정당마다 분위기와 색깔이 달라요.',opts:[
 ...PARTIES.map(k=>({id:k,label:`🏷️ ${k}`,desc:PARTY_INFO[k]})),
 {id:'no',label:'🚪 조금 더 지켜본다',desc:'가입을 미뤄요'}]};
APPLY.pl_join={
 '한결당':()=>polJoin('한결당',{social:5,happy:1},'🧾 한결당 당사에서 원로 당원들과 차를 마셨다. 오래된 사무실에 오래된 신뢰가 쌓여 있었다.'),
 '미래시민당':()=>polJoin('미래시민당',{social:2,spec:2},'🧾 미래시민당의 청년위원회는 토론으로 시끌시끌했다. 첫날부터 정책 제안서를 쓰라는 숙제를 받았다.',4),
 '국민연대':()=>polJoin('국민연대',{social:3,happy:3},'🧾 국민연대 당원들과 시장 골목 봉사를 같이 했다. 김밥 한 줄에 정치가 가까워 보였다.'),
 no:()=>{applyFx({mental:1});playD('parkwalk');return '🚪 당사 앞에서 한참 서 있다가 발걸음을 돌렸다. 조금 더 공부하고 정하기로 했다. (멘탈 +1)'}
};
function polJoin(party,fx,msg,capBonus){const p=_pp();p.rank=Math.max(p.rank,1);p.party=party;p.cap+=10+(capBonus||0);applyFx(fx);S.hist.push(`${S.year} ${party}에 가입했다`);playD('partyroom');return msg+` (정치 자본 +${10+(capBonus||0)})`}
/* ---------- 정책 연구 ---------- */
CH.pl_study={title:'📚 정책을 어떻게 공부할까?',text:s=>'같은 정책도 어디서 배우느냐에 따라 달라져요.',opts:[
 {id:'report',label:'📖 도서관에서 정책 보고서를 쓴다',desc:'스펙 ↑ · 학업 ↑ · 조용히 쌓아요'},
 {id:'debate',label:'🎤 정책 토론회에 나가 발언한다',desc:'정치 자본 ↑↑ · 긴장 때문에 멘탈 ↓'},
 {id:'field',label:'🏘️ 주민 현장을 직접 돌며 듣는다',desc:'인맥 ↑ · 체력 ↓ · 민원이 쌓여요'},
 {id:'rest',label:'🚪 이번엔 쉬어 간다',desc:'머리를 식혀요'}]};
APPLY.pl_study={
 report:()=>{_pp().cap+=6;applyFx({spec:3,grade:1,money:-5});playD('library');return '📖 도서관 구석에서 통계표를 펼치고 밤까지 보고서를 썼다. 마지막 문단을 쓰고 나서야 허리를 폈다. (정치 자본 +6, 스펙 +3, 학업 +1, -5만원)'},
 debate:()=>{_pp().cap+=9;const bad=Math.random()<.3;applyFx(bad?{social:1,mental:-3}:{social:2,spec:2});playD('campaign');return bad?'🎤 토론회에서 질문 하나에 말이 막혔다. 얼굴이 달아올랐지만 끝까지 답을 이어 갔다. 돌아오는 길에 가슴이 쿵쾅거렸다. (정치 자본 +9, 멘탈 -3, 인맥 +1)':'🎤 토론회에서 준비한 수치로 반론을 펼치자 객석에서 고개를 끄덕이는 모습이 보였다. 끝나고 명함을 몇 장 받았다. (정치 자본 +9, 인맥 +2, 스펙 +2)'},
 field:()=>{_pp().cap+=6;applyFx({social:4,health:-2});playD('street');return '🏘️ 골목마다 주민들의 이야기를 들었다. 가로등이 고장 났고 버스가 줄었다는 이야기였다. 수첩이 빼곡해졌다. (정치 자본 +6, 인맥 +4, 체력 -2)'},
 rest:()=>{applyFx({mental:2});playD('parkwalk');return '🚪 오늘은 서류를 덮고 공원에 갔다. 머리가 맑아졌다. (멘탈 +2)'}
};
/* ---------- 선거 캠프 ---------- */
CH.pl_camp={title:'📣 캠프에서 무슨 일을 맡을까?',text:s=>'캠프의 일은 많고 역할은 다양해요.',opts:[
 {id:'flyer',label:'📋 전단지·명함 돌리기',desc:'인맥 ↑ · 체력 ↓ · 얼굴을 알려요'},
 {id:'speech',label:'🎤 유세차 위에서 연설한다',desc:'정치 자본 ↑↑ · 목이 쉬어요'},
 {id:'office',label:'🗂️ 사무실에서 일정·자료를 관리한다',desc:'스펙 ↑ · 차분하게 쌓아요'},
 {id:'rest',label:'🚪 오늘은 쉰다',desc:'체력을 아껴요'}]};
APPLY.pl_camp={
 flyer:()=>{_pp().cap+=8;applyFx({social:4,health:-2});playD('street');return '📋 역 앞에서 전단지를 건넸다. 열 명 중 한 명이 받아 줬고 그중 한 명은 "수고하세요"라고 했다. 그 한마디가 하루를 버티게 했다. (정치 자본 +8, 인맥 +4, 체력 -2)'},
 speech:()=>{_pp().cap+=10;applyFx({social:3,health:-1,mental:-1});playD('campaign');return '🎤 유세차에 올라 마이크를 잡았다. 처음 몇 문장은 떨렸지만 환호가 이어지자 목소리가 단단해졌다. 저녁에는 목이 쉬어 있었다. (정치 자본 +10, 인맥 +3, 체력 -1)'},
 office:()=>{_pp().cap+=7;applyFx({spec:2,money:-3});playD('partyroom');return '🗂️ 일정표를 짜고 후보의 연설문을 다듬었다. 눈에 띄지 않는 일이었지만 캠프가 굴러가는 걸 보는 재미가 있었다. (정치 자본 +7, 스펙 +2)'},
 rest:()=>{applyFx({health:2});playD('rest');return '🚪 하루 쉬었다. 몸이 가벼워졌다. (체력 +2)'}
};
/* ---------- 출마: 선거 전략 ---------- */
CH.pl_elect={title:'🏛️ 어떤 선거운동을 펼칠까?',text:s=>`${s.polKind==='national'?'총선':'지방선거'}는 전략에 따라 결과가 갈려요. (정치 자본 ${_pp().cap})`,opts:[
 {id:'street',label:'🚶 골목·시장 발품 유세',desc:'당선 확률 ↑ · 체력 ↓ · 인맥 ↑'},
 {id:'debate',label:'🎤 토론회 승부수',desc:'스펙·학업이 높을수록 유리 · 실패하면 타격'},
 {id:'sns',label:'📱 온라인 캠페인 (-30만원)',desc:'터지면 크게, 안 터지면 헛돈',lock:s=>s.money<30?'30만원이 필요해요':null},
 {id:'policy',label:'📜 공약 발표·정책 승부',desc:'정치 자본이 높을수록 유리'},
 {id:'cancel',label:'🚪 이번엔 출마하지 않는다',desc:'다음을 기약해요'}]};
function electDo(bonus,sc,intro,extra){
  const p=_pp(),nat=S.polKind==='national',poor=S.family==='rich';
  const cost=nat?(poor?400:800):(poor?150:300);S.money=Math.max(0,S.money-cost);
  const pw=Math.max(.05,Math.min(nat?.7:.8,(nat?.04+p.cap/300+S.social/600+(p.rank>=2?.1:0):.08+p.cap/260+S.social/500)+bonus));
  playD(sc);
  if(Math.random()<pw){
    p.rank=nat?3:2;p.wins++;p.cap+=nat?25:15;S.lastElection='win';S.prevJob=S.job;S.job={tier:'정치',pay:nat?1500:600,title:nat?'국회의원':'지방의원'};S.stage='job';S.stageT=0;
    applyFx(nat?{happy:20,mental:6,spec:6}:{happy:15,mental:5,spec:4});S.hist.push(`${S.year} ${nat?'국회의원':'지방의원'} 당선`);
    return `${intro}\n🏛️ 개표가 끝나 가는 새벽, 이름 옆에 "당선"이 떴다. ${nat?'금배지를 단 순간 지금까지의 시간이 스쳐 갔다.':'당선증을 받아 든 손이 떨렸다.'} (행복 +${nat?20:15}, -${cost}만원) 이제 의원 월급을 받는다.`;
  }
  p.losses++;p.cap=Math.max(0,p.cap-(nat?15:10));S.lastElection='lose';applyFx(nat?{mental:-10,happy:-8}:{mental:-8,happy:-6});S.hist.push(`${S.year} ${nat?'총선':'지방선거'} 낙선`);
  return `${intro}\n🏛️ 개표 방송을 지켜보다 아침을 맞았다. 표 차이는 ${ri(2,9)}%p. 아쉬움이 크지만 캠프 식구들이 어깨를 두드려 줬다. (정치 자본 -${nat?15:10}, 멘탈 -${nat?10:8}, -${cost}만원)`;
}
APPLY.pl_elect={
 street:()=>{applyFx({social:3,health:-3});return electDo(.07,'fleamarket','🚶 시장 골목을 몇 바퀴씩 돌며 상인들의 손을 잡았다. 순대 한 접시를 얻어먹었다. (인맥 +3, 체력 -3)')},
 debate:()=>{const sk=Math.min(.14,(S.spec+S.grade)/700),flop=Math.random()<.25;
  if(flop){applyFx({mental:-4});return electDo(-.05,'campaign','🎤 토론회 중 질문에 말이 막혔다. 영상이 온라인에 퍼졌다. (멘탈 -4)')}
  return electDo(sk,'campaign','🎤 토론회에서 준비한 수치로 상대 후보의 약점을 짚자 객석에서 박수가 터졌다.')},
 sns:()=>{loseMoney(30);const r=Math.random();
  if(r<.15)return electDo(.14,'phone','📱 짧은 영상 하나가 터져 몇십만 조회수를 기록했다. 캠프 전화기가 불이 났다. (-30만원)');
  if(r<.3)return electDo(-.08,'phone','📱 오래된 게시물이 캡처되어 돌며 구설에 올랐다. 해명 영상을 올렸지만 분위기가 싸늘했다. (-30만원)');
  return electDo(.03,'phone','📱 카드뉴스와 짧은 영상을 꾸준히 올렸다. 반응은 조용했지만 팔로워가 조금씩 늘었다. (-30만원)')},
 policy:()=>{const p=_pp();return electDo(Math.min(.14,p.cap/700),'assembly','📜 공약집을 들고 주민 설명회를 열었다. "그래서 우리 동네는 뭐가 달라지나요?"라는 질문에 숫자로 답했다.')},
 cancel:()=>{S.polKind=null;applyFx({mental:1});playD('parkwalk');return '🚪 출마 선언문을 서랍에 넣어 두었다. 다음 기회를 위해 더 준비하기로 했다. (멘탈 +1)'}
};
/* ---------- 의정 활동 ---------- */
CH.pl_duty={title:'🗣️ 오늘의 의정 활동은?',text:s=>'의원의 하루에는 여러 얼굴이 있어요.',opts:[
 {id:'petition',label:'📞 주민 민원을 직접 해결한다',desc:'인맥 ↑ · 행복 ↑ · 작은 변화를 봐요'},
 {id:'bill',label:'📜 조례안을 발의한다',desc:'정치 자본 ↑↑ · 스펙 ↑ · 반대에 부딪히기도 해요'},
 {id:'event',label:'🎪 지역 행사에 참석한다',desc:'인맥 ↑↑ · 얼굴을 알려요'},
 {id:'probe',label:'🔍 현안을 질의하고 따진다',desc:'정치 자본 ↑ · 반발이 따라와요'},
 {id:'rest',label:'🚪 오늘은 일정을 줄인다',desc:'재충전'}]};
APPLY.pl_duty={
 petition:()=>{_pp().cap+=6;applyFx({social:3,happy:3});playD('street');return '📞 가로등 고장과 쓰레기 무단투기 민원을 직접 구청에 전달했다. 며칠 뒤 주민이 "고쳐졌어요"라며 사진을 보내 왔다. (정치 자본 +6, 인맥 +3, 행복 +3)'},
 bill:()=>{_pp().cap+=9;applyFx({spec:3,mental:-2});playD('assembly');return Math.random()<.35?'📜 조례안을 발의했지만 상임위에서 수정 의견이 쏟아졌다. 밤새 문구를 고쳤다. (정치 자본 +9, 스펙 +3, 멘탈 -2)':'📜 조례안이 상임위를 무사히 통과했다. 작은 문장 하나가 동네를 바꿀 수 있다는 걸 실감했다. (정치 자본 +9, 스펙 +3, 멘탈 -2)'},
 event:()=>{_pp().cap+=4;applyFx({social:5,happy:2,money:-5});playD('festival');return '🎪 지역 축제 개막식에서 축사를 하고 어르신들께 인사했다. 막걸리 한 잔을 받아 들었다. (정치 자본 +4, 인맥 +5, 행복 +2, -5만원)'},
 probe:()=>{_pp().cap+=8;const hit=Math.random()<.35;applyFx(hit?{social:-3,mental:-3}:{social:1});playD('campaign');return hit?'🔍 시 집행부에 날카로운 질의를 던졌다. 회의장이 술렁였고 복도에서 눈총이 따가웠다. (정치 자본 +8, 인맥 -3, 멘탈 -3)':'🔍 예산 항목을 짚으며 질의하자 담당 국장이 자료를 다시 내겠다고 했다. 한 가지는 바로 잡았다. (정치 자본 +8, 인맥 +1)'},
 rest:()=>{applyFx({mental:2,health:1});playD('parkwalk');return '🚪 오늘은 의정 일정을 줄이고 동네를 걸었다. 주민들이 알아보고 인사를 건넸다. (멘탈 +2, 체력 +1)'}
};
/* ===================== 성직 ===================== */
function clMomentStart(id,L,c){
  if(id==='pduty'&&c.path==='pastor'){S.pending='cl_pduty';L('🙏 이번 주 목회는 무엇에 마음을 쏟을까?','ev');return true}
  if(id==='zen'&&c.path==='monk'){S.pending='cl_zen';L('🧘 오늘의 수행은 무엇으로 이어 갈까?','ev');return true}
  return false;
}
const _cc=()=>clS(S);
CH.cl_pduty={title:'🙏 이번 주 목회',text:s=>'목회의 일은 설교대 위보다 아래에 더 많아요.',opts:[
 {id:'sermon',label:'📖 설교를 깊이 준비한다',desc:'멘탈 ↑ · 교회에서 말씀이 전해져요'},
 {id:'visit',label:'🏥 아픈 성도를 심방한다',desc:'인맥 ↑ · 행복 ↑ · 병원과 가정을 돌아요'},
 {id:'counsel',label:'🕯️ 지친 성도를 상담한다',desc:'마음이 무거워도 큰 위로가 돼요'},
 {id:'serve',label:'🍲 이웃을 위한 봉사·나눔',desc:'-10만원 · 행복 ↑ · 지역 인맥 ↑'},
 {id:'rest',label:'🚪 하루 쉬며 기도한다',desc:'몸과 마음을 돌봐요'}]};
APPLY.cl_pduty={
 sermon:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:3,spec:1});playD('pulpit');return '📖 새벽부터 본문을 읽고 설교 원고를 고쳐 썼다. 주일에 말씀을 전하자 몇몇 성도의 눈이 촉촉해졌다. (멘탈 +3, 스펙 +1)'},
 visit:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:4,happy:3});playD('hospital');return '🏥 병원 침대 옆에서 손을 잡고 기도했다. 어르신이 "와 줘서 고마워요"라며 웃으셨다. (인맥 +4, 행복 +3)'},
 counsel:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:-2,happy:3,social:2});playD('counseling');return '🕯️ 직장을 잃은 성도의 이야기를 두 시간 동안 들었다. 해결책은 없었지만 돌아갈 때 그의 어깨가 조금 가벼워 보였다. (멘탈 -2, 행복 +3, 인맥 +2)'},
 serve:()=>{_cc().cap=(_cc().cap||0)+3;loseMoney(10);applyFx({happy:4,social:3});playD('festival');return '🍲 교회 마당에서 이웃들과 국밥을 나눴다. 줄을 선 어르신들의 웃음이 따뜻한 김처럼 퍼졌다. (행복 +4, 인맥 +3, -10만원)'},
 rest:()=>{applyFx({health:2,mental:3});playD('church');return '🚪 빈 예배당에 혼자 앉아 조용히 기도했다. 아무 말 없이 있는 시간이 가장 큰 기도였다. (체력 +2, 멘탈 +3)'}
};
CH.cl_zen={title:'🧘 오늘의 수행',text:s=>'수행의 방식은 여럿이고 각자의 맛이 달라요.',opts:[
 {id:'seon',label:'🧘 선방에서 참선한다',desc:'멘탈 ↑↑ · 다리가 저려요'},
 {id:'bow',label:'🙇 108배를 올린다',desc:'체력 ↓ · 멘탈 ↑ · 땀에 젖어요'},
 {id:'work',label:'🧹 울력(대중 노동)에 나선다',desc:'인맥 ↑ · 몸을 움직이며 마음을 비워요'},
 {id:'beg',label:'🍚 탁발·공양 나눔에 나선다',desc:'인맥 ↑ · 세상과 맞닿아요'},
 {id:'rest',label:'🚪 차 한 잔으로 쉬어 간다',desc:'작은 쉼'}]};
APPLY.cl_zen={
 seon:()=>{_cc().cap=(_cc().cap||0)+4;applyFx({mental:5,health:-1,social:-1});playD('zenhall');return '🧘 선방 방석에 앉아 숨을 헤아렸다. 처음엔 다리가 저렸지만 어느 순간 생각이 잠잠해졌다. 죽비 소리가 맑게 울렸다. (멘탈 +5, 체력 -1)'},
 bow:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:3,health:-1});playD('temple');return '🙇 새벽 법당에서 108배를 올렸다. 마지막 절을 마치자 온몸이 땀에 젖고 마음이 가벼워졌다. (멘탈 +3, 체력 -1)'},
 work:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:3,health:1,mental:2});playD('lantern');return '🧹 대중 스님들과 마당을 쓸고 배추를 다듬었다. 말없이 같이 일하는 시간이 이상하게 든든했다. (인맥 +3, 체력 +1, 멘탈 +2)'},
 beg:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:4,mental:2});playD('park');return '🍚 마을로 내려가 공양미를 나누고 사람들의 사연을 들었다. 합장하는 손들이 많았다. (인맥 +4, 멘탈 +2)'},
 rest:()=>{applyFx({mental:2,health:1});playD('lantern');return '🚪 툇마루에 앉아 차를 마셨다. 바람 소리만으로 충분한 하루였다. (멘탈 +2, 체력 +1)'}
};
