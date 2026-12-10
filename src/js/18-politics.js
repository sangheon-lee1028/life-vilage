/* ===== 정치 루트: 정당 활동 → 지방의원 → 국회의원 → (엔딩 에필로그) 대통령 =====
 * 가상의 정당만 쓴다. 정치 자본(S.pol.cap)을 쌓아 출마한다. 당선되면 직장(job)처럼 월급을 받는다.
 * 대통령은 만 40세부터 출마할 수 있어 26세까지의 인생 안에서는 에필로그로 이어진다(politicsEpilogue).
 * 장면은 78-scenes-politics.js. 수치는 감으로 정한 값. */
Object.assign(ACT,{politics:{n:'정치',i:'🏛️',fx:{}}});
Object.assign(SAY_OK,{politics:['세상을 바꿔 보고 싶어.','정치라… 도전해 볼게.','내가 직접 나서 보겠어.']});
Object.assign(SAY_NO,{politics:['정치는 너무 멀게 느껴져.','내 길이 아닌 것 같아.']});
Object.assign(NARR,{politics:n=>`${ga(n)} 세상을 바꿀 방법을 고민하며 정치를 생각했다.`});
KEY.unshift(['politics',/정치|정당|국회의원|지방의원|시의원|도의원|구의원|대통령|출마|당원|선거\s*(캠프|운동)|유세/]);
const PARTIES=['한결당','미래시민당','국민연대'];
const polOf=s=>{s.pol=s.pol||{rank:0,cap:0,party:null,wins:0,losses:0};return s.pol};
const POLRANK=['정치 무관','정당 활동가','지방의원','국회의원'];


function politicsAction(a,L,n){
  if(a!=='politics')return;
  const p=polOf(S),age=S.year-2000,txt=S.cmdText||'';
  let id=S.lastDetailId;S.lastDetailId=null;
  if(!id){id=/대통령/.test(txt)?'president':/국회/.test(txt)?'national':/지방|시의원|도의원|구의원/.test(txt)?'local':/가입|당원/.test(txt)?'join':/캠프|유세|선거/.test(txt)?'camp':p.rank<1?'join':p.rank>=2?'duty':'study'}
  S.cmdText=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  const poor=S.family==='rich';
  if(polMomentStart(id,L,n,p)){S.pol=p;return}
  if(id==='join'){
    if(age<18){L('아직 정당 활동을 하기엔 이르다. (18세부터)','');return}
    p.rank=Math.max(p.rank,1);p.party=p.party||pick(PARTIES);p.cap+=10;applyFx({social:3,happy:2});S.hist.push(`${S.year} ${p.party}에 가입했다`);
    L(`🧾 ${p.party}에 가입해 청년 당원이 되었다. 당직자들과 인사를 나누며 정치의 문을 열었다. (정치 자본 +10, 인맥 +3, 행복 +2)`,'big');play('partyroom')}
  else if(id==='study'){p.cap+=7;applyFx({spec:2,grade:1,money:-10});L('📚 정책 토론회에 참여해 논문과 통계를 파고들었다. 발언이 한결 날카로워졌다. (정치 자본 +7, 스펙 +2, 학업 +1)','big');play(Math.random()<.5?'debate':'partyroom')}
  else if(id==='camp'){p.cap+=9;applyFx({social:4,health:-1,money:-5});L('📣 선거 캠프에서 전단지를 돌리고 유세 차량을 따라다녔다. 목이 쉬었지만 사람들의 얼굴을 기억하게 됐다. (정치 자본 +9, 인맥 +4, 체력 -1)','big');play('campaign')}
  else if(id==='local'){
    if(p.rank>=2||p.cap<35){L('출마 요건을 아직 채우지 못했다.','');return}
    const cost=poor?150:300;S.money=Math.max(0,S.money-cost);
    const pw=Math.max(.1,Math.min(.75,.08+p.cap/260+S.social/500));
    if(Math.random()<pw){p.rank=2;p.wins++;p.cap+=15;S.lastElection='win';S.prevJob=S.job;S.job={tier:'정치',pay:600,title:'지방의원'};S.stage='job';S.stageT=0;applyFx({happy:15,mental:5,spec:4});S.hist.push(`${S.year} 지방의원 당선`);
      L(`🏛️ 지방선거에서 당선되었다! 당선증을 받아 든 손이 떨렸다. 이제 지역의 목소리를 전하는 지방의원이다. (행복 +15, 멘탈 +5, 스펙 +4, -${cost}만원) 이제 의원 월급을 받는다.`,'big')}
    else{p.losses++;p.cap=Math.max(0,p.cap-10);S.lastElection='lose';applyFx({mental:-8,happy:-6});S.hist.push(`${S.year} 지방선거 낙선`);L(`🏛️ 지방선거에서 아깝게 낙선했다. 밤새 개표 방송을 지켜보다 아침을 맞았다. 그래도 다시 일어서기로 했다. (정치 자본 -10, 멘탈 -8, 행복 -6, -${cost}만원)`,'big')}
    play('electionnight')}
  else if(id==='national'){
    if(age<25){L('국회의원은 만 25세부터 출마할 수 있다.','');return}
    if(p.rank>=3||(p.rank<2&&p.cap<75)){L('출마 요건을 아직 채우지 못했다.','');return}
    const cost=poor?400:800;S.money=Math.max(0,S.money-cost);
    const pw=Math.max(.05,Math.min(.65,.04+p.cap/300+S.social/600+(p.rank>=2?.1:0)));
    if(Math.random()<pw){p.rank=3;p.wins++;p.cap+=25;S.lastElection='win';S.prevJob=S.job;S.job={tier:'정치',pay:1500,title:'국회의원'};S.stage='job';S.stageT=0;applyFx({happy:20,mental:6,spec:6});S.hist.push(`${S.year} 국회의원 당선`);
      L(`🏛️ 총선에서 당선되었다! 금배지를 단 순간, 지금까지의 모든 시간이 스쳐 갔다. (행복 +20, 멘탈 +6, 스펙 +6, -${cost}만원) 국회의원 월급을 받는다.`,'big')}
    else{p.losses++;p.cap=Math.max(0,p.cap-15);S.lastElection='lose';applyFx({mental:-10,happy:-8});S.hist.push(`${S.year} 총선 낙선`);L(`🏛️ 총선에서 낙선했다. 큰 도전이었던 만큼 상처도 컸다. (정치 자본 -15, 멘탈 -10, 행복 -8, -${cost}만원)`,'big')}
    play('electionnight')}
  else if(id==='duty'){p.cap+=6;applyFx({spec:2,social:3,happy:2});L('🗣️ 주민 민원을 하나하나 들으며 조례안을 다듬었다. 작은 변화가 생기는 걸 보며 보람을 느꼈다. (정치 자본 +6, 스펙 +2, 인맥 +3, 행복 +2)','big');play(p.rank>=2?'assembly':'debate')}
  else if(id==='president'){p.cap+=3;applyFx({mental:2});L('👑 대통령의 꿈을 마음속에 새겼다. 하지만 출마는 만 40세부터다. 먼 훗날 이야기로 남겨 두기로 했다. (정치 자본 +3)','big');play('debate')}
  S.pol=p;
}
/* 엔딩 에필로그: 26세 이후의 정치 이야기 (대통령 도전 포함) */
function politicsEpilogue(){
  const p=S.pol;if(!p||p.rank<1)return '';
  if(S.polEpi)return S.polEpi;
  let t;
  if(p.rank>=3){
    const pw=Math.max(.04,Math.min(.45,.04+p.cap/330)),r=Math.random();if(r<pw)S.presWin=true;
    t=r<pw?`👑 에필로그 — 마흔을 넘긴 어느 해, ${S.name}${batch(S.name)?'은':'는'} 거대한 선거를 이겨 내고 대통령에 당선되었다. 젊은 날 금배지를 달던 순간부터 이어진 긴 길의 끝이었다.`
      :r<pw+.35?`👑 에필로그 — 마흔을 넘겨 대선 후보 경선에 나섰다. 아쉽게 최종 후보가 되지는 못했지만 ${S.name}${batch(S.name)?'은':'는'} 다선 의원으로서 오래도록 정치 한복판에서 목소리를 냈다.`
      :`🏛️ 에필로그 — ${S.name}${batch(S.name)?'은':'는'} 다선 국회의원으로 꾸준히 의정 활동을 이어 가며 대통령의 꿈을 가슴 한편에 품고 있다.`;
  }else if(p.rank===2)t=`🏛️ 에필로그 — 지방의원으로 지역의 현안을 챙기며 신뢰를 쌓았다. 훗날 국회 진출에 도전해 볼 이야기가 이어질 것이다.`;
  else t=`🧾 에필로그 — ${p.party||'정당'}에서 활동하며 정치의 길을 걷고 있다. 언젠가 직접 출마하는 날이 올지도 모른다.`;
  S.polEpi=t;return t;
}
/* ---------- 이어지는 이벤트 ---------- */
const polOK=s=>s.pol&&s.pol.rank>=1&&civ(s);
EVENTS.push(
ES('partyroom',3,s=>polOK(s),s=>`당 선배가 "정치는 마라톤"이라며 경험담을 들려줬다. 가슴에 새겼다. (정치 자본 +3, 멘탈 +1)`,{mental:1},s=>{s.pol.cap+=3}),
ES('campaign',3,s=>polOK(s),s=>`시장 골목에서 악수를 청하던 할머니가 "젊은 사람이 애쓴다"며 손을 잡아 주셨다. (정치 자본 +3, 행복 +3)`,{happy:3},s=>{s.pol.cap+=3}),
ES('debate',2,s=>polOK(s),s=>`토론회에서 상대의 날카로운 질문에 말문이 막혔다. 밤새 자료를 다시 정리했다. (멘탈 -2, 스펙 +1, 정치 자본 +2)`,{mental:-2,spec:1},s=>{s.pol.cap+=2}),
ES('sad',2,s=>polOK(s)&&s.mental<=60,s=>`온라인에 악성 댓글이 달려 마음이 무거웠다. 그래도 응원 메시지 몇 개에 기운을 냈다. (멘탈 -3)`,{mental:-3}),
ES('assembly',3,s=>s.pol&&s.pol.rank>=2&&civ(s),s=>`상임위원회에서 지역 예산 질의를 마쳤다. 준비한 만큼 답변이 돌아왔다. (스펙 +2, 정치 자본 +3)`,{spec:2},s=>{s.pol.cap+=3}),
ES('assembly',2,s=>s.pol&&s.pol.rank>=2&&civ(s),s=>`민원인을 만나 이야기를 오래 들어 드렸다. "고맙다"는 한마디가 힘이 됐다. (행복 +3, 인맥 +2)`,{happy:3,social:2}),
ES('debate',2,s=>s.pol&&s.pol.rank>=3&&civ(s),s=>`법안을 놓고 여야 의원들과 격렬한 토론을 벌였다. 숨 가쁜 하루였다. (체력 -2, 정치 자본 +4)`,{health:-2},s=>{s.pol.cap+=4})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
