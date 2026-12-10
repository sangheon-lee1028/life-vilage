/* ===== 프로의 길: 프로게이머 · 축구선수 · 야구선수 · 농구선수 · 수영선수 · 헬스 트레이너 =====
 * 게임을 열심히 하거나 한 종목을 꾸준히 훈련하면 실력(S.sk)이 쌓인다.
 * 실력이 오르면 대회에 나가 명성을 쌓고, 입단 테스트를 통과하면 프로(직업)가 되어 월급과 시즌 경기를 치른다.
 * 헬스 트레이너는 자격증을 따고 센터에 취업한다. 수치는 감으로 정한 값. */
Object.assign(ACT,{pro:{n:'프로의 길',i:'🏆',fx:{}}});
Object.assign(SAY_OK,{pro:['프로가 되어 보고 싶어.','대회에 나가 볼게!','이 길에 인생을 걸어 볼게.']});
Object.assign(SAY_NO,{pro:['아직 실력이 부족해.','내 길이 맞는지 모르겠어.']});
Object.assign(NARR,{pro:n=>`${ga(n)} 프로의 길을 진지하게 고민했다.`});
KEY.unshift(['pro',/프로\s*게이머|프로\s*선수|프로\s*팀|e\s*스포츠|이스포츠|선수\s*(가|로)\s*되|트레이너|입단|드래프트|대회\s*(나가|출전)|선수\s*생활/]);
const PRO={
 esports:{n:'프로게이머',ico:'🎮',sk:'gaming',pay:430,tour:'e스포츠 대회',team:'프로게임단',sc:'proesports'},
 soccer:{n:'축구선수',ico:'⚽',sk:'soccer',pay:520,tour:'지역 리그 대회',team:'프로 구단',sc:'prosoccer'},
 baseball:{n:'야구선수',ico:'⚾',sk:'baseball',pay:560,tour:'아마추어 야구 대회',team:'프로 구단 드래프트',sc:'probaseball'},
 basketball:{n:'농구선수',ico:'🏀',sk:'basketball',pay:520,tour:'전국 농구 대회',team:'프로 구단',sc:'probasketball'},
 swim:{n:'수영선수',ico:'🏊',sk:'swim',pay:360,tour:'전국 수영 대회',team:'실업팀',sc:'proswim'}
};
const SK_NAME={gaming:'게임 실력',soccer:'축구 실력',baseball:'야구 실력',basketball:'농구 실력',swim:'수영 실력',gym:'운동 지식'};
const skOf=k=>((S.sk=S.sk||{}),S.sk[k]||0);
const skUp=(k,v)=>{S.sk=S.sk||{};S.sk[k]=Math.min(100,(S.sk[k]||0)+v)};
const fameOf=()=>S.fame||0;
const proOK=()=>!['army','prison'].includes(S.stage);
const isPro=()=>!!(S.job&&S.job.tier==='프로'&&S.pro);
/* 매달 행동에서 실력이 쌓인다 */
function proUpkeep(a){
  if(!S||S.over)return;
  S.sk=S.sk||{};
  if(S.stage==='army'||S.stage==='prison')return;
  if(a==='game'){const d=S.curDetail;skUp('gaming',d==='pc'?4:d==='console'?3:d==='mobile'?1:.6)}
  if(a==='exercise'){const k=S.sport||'run';const gain=S.health>=45?4:2;if(k==='gym')skUp('gym',gain);else if(PRO[k])skUp(k,gain)}
  // 프로 시즌: 계절마다 경기를 치른다
  if(isPro()){const K=PRO[S.pro.kind];if(K)seasonMatch(K)}
}
function seasonMatch(K){
  const p=.36+skOf(K.sk)/190+S.pro.rank*.03+(S.health-50)/400;const win=Math.random()<Math.max(.15,Math.min(.8,p));
  playD(K.sc);const bonus=win?ri(30,70):ri(0,15);
  if(win){S.pro.wins++;S.fame=cl(fameOf()+3);S.money+=bonus;applyFx({happy:3,mental:2});skUp(K.sk,1.5);
    addLog(`🏆 ${K.ico} ${K.n} 시즌 경기에서 승리했다! 경기장이 함성으로 가득 찼다. (+${bonus}만원 보너스, 명성 +3)`,'big')}
  else{S.pro.losses++;S.fame=cl(fameOf()+1);S.money+=bonus;applyFx({mental:-3});skUp(K.sk,2);
    addLog(`😣 ${K.ico} 시즌 경기에서 아쉽게 패했다. 라커룸 벤치에 앉아 영상을 돌려 보며 복기했다. (멘탈 -3, 실력 +2)`,'ev')}
  // 부상 위험
  if(S.pro.kind!=='esports'&&Math.random()<.07){applyFx({health:-14});S.hurtT=Math.max(S.hurtT||0,2);addLog('🩹 경기 중 발목을 다쳐 한동안 재활에 들어갔다. (체력 -14)','big')}
  if(S.pro.kind==='esports'&&Math.random()<.07){applyFx({health:-8,mental:-4});addLog('🩹 연습 과로로 손목에 무리가 왔다. 한동안 쉬며 치료받았다. (체력 -8, 멘탈 -4)','big')}
  // 승급: 승리가 쌓이면 연봉이 오른다
  if(S.pro.wins>=S.pro.rank*5&&S.pro.rank<5){S.pro.rank++;S.job.pay=Math.round(S.job.pay*1.18);S.hist.push(`${S.year} ${K.n} ${S.pro.rank}년차 계약 갱신`);addLog(`📈 ${S.pro.rank}년차로 올라 계약을 갱신했다. 연봉이 올랐다. (월급 ${S.job.pay}만원)`,'big')}
  if(win&&S.pro.wins===12){S.pro.titles++;S.hist.push(`${S.year} ${K.n}으로 우승 트로피를 들어 올렸다`);addLog(`🏆 결승전에서 우승! 트로피를 들고 팀원들과 얼싸안았다. (행복 +10)`,'big');applyFx({happy:10})}
}
/* 프로의 길 메뉴 */
const proKinds=()=>Object.keys(PRO).filter(k=>skOf(PRO[k].sk)>=8||(S.pro&&S.pro.kind===k));
DETAIL.pro={group:true,title:'🏆 프로의 길 (실력을 쌓아 대회와 입단에 도전해요)',opts:()=>{
  const out=[],age=S.year-2000,pro=isPro();
  for(const k of proKinds()){const K=PRO[k],sk=skOf(K.sk),f=fameOf();
    out.push(GOX('pro',`${K.ico} ${K.tour} 출전`,`${SK_NAME[K.sk]} ${sk}/25 · 명성 ↑ · 상금`,'tour_'+k,()=>sk<25?`${SK_NAME[K.sk]} ${sk}/25`:null));
    out.push(GOX('pro',`${K.ico} ${K.team} 입단 도전`,`${SK_NAME[K.sk]} 55 · 명성 12 · 만 18세부터`,'test_'+k,()=>pro?'이미 프로로 뛰고 있어요':(S.job?'먼저 지금 직장을 정리해야 해요':(age<18?'만 18세부터 도전할 수 있어요':(sk<55?`${SK_NAME[K.sk]} ${sk}/55`:(f<12?`명성 ${f}/12 (대회에 나가 보세요)`:null))))))}
  const gym=skOf('gym');
  if(gym>=8||S.flags&&S.flags.trainerLic){
    out.push(GOX('pro','📜 생활스포츠지도사 자격증','-50만원 · 운동 지식 25','license',()=>(S.flags&&S.flags.trainerLic)?'이미 자격증이 있어요':(gym<25?`운동 지식 ${gym}/25`:null)));
    out.push(GOX('pro','🏋️ 헬스 트레이너로 취업','월급 320 · 자격증 필요','trainer',()=>!(S.flags&&S.flags.trainerLic)?'먼저 자격증을 따야 해요':(S.job&&S.job.title==='트레이너'?'이미 트레이너예요':(S.job&&S.job.tier==='프로'?'프로 선수 활동 중이에요':null))))}
  if(pro){
    out.push(GOX('pro','🔥 시즌 훈련에 매달리기','실력 ↑↑ · 체력 ↓','train',()=>null));
    out.push(GOX('pro','🏁 선수 생활 마무리하기','은퇴하고 새 길을 찾아요','retire',()=>null))}
  return out}};
const proRow=()=>{
  const any=proKinds().length||(S.flags&&S.flags.trainerLic)||isPro()||skOf('gym')>=8;
  return any&&DETAIL.pro.opts().length?`<button data-g="pro" class="qg">🏆 프로의 길</button>`:''
};
/* 실행 */
function proAction(a,L,n){
  if(a!=='pro')return;
  let id=S.lastDetailId;S.lastDetailId=null;
  if(!id){const t=S.cmdText||'';id=/트레이너/.test(t)?'trainer':/자격증/.test(t)?'license':/입단|드래프트|프로/.test(t)?'test_'+(proKinds()[0]||'esports'):'tour_'+(proKinds()[0]||'esports')}
  const [kind,k]=id.split('_');const K=PRO[k];
  if(kind==='tour'&&K){S.proK=k;S.pending='pro_tour';playD(K.sc);L(`${K.ico} ${K.tour} 출전을 앞두고 선수 대기실에 앉았다. 어떻게 임할까?`,'big');return}
  if(kind==='test'&&K){S.proK=k;S.pending='pro_test';playD(K.sc);L(`${K.ico} ${K.team}의 입단 테스트 날이 왔다. 어떤 방식으로 도전할까?`,'big');return}
  if(id==='license'){S.money=Math.max(0,S.money-50);hdSet(S,'trainerLic');applyFx({spec:3,happy:4});S.hist.push(`${S.year} 생활스포츠지도사 자격증 취득`);playD('sport_gym');L('📜 필기와 실기를 모두 통과해 자격증을 땄다. 합격 문자를 받은 순간 손이 떨렸다. (스펙 +3, 행복 +4, -50만원)','big');return}
  if(id==='trainer'){S.job={tier:'전문직',title:'트레이너',pay:320};S.stage='job';S.stageT=0;S.prevJob=null;applyFx({happy:8,mental:3});S.hist.push(`${S.year} 헬스 트레이너로 취업했다`);playD('protrainer');L('🏋️ 동네 헬스장에 트레이너로 취업했다. 첫 회원의 자세를 교정해 주며 "잘하시네요!"라고 말하자 뿌듯했다. (행복 +8, 월급 320만원)','big');return}
  if(id==='train'&&isPro()){const KK=PRO[S.pro.kind];skUp(KK.sk,6);applyFx({health:-3,mental:-1});playD(KK.sc);L(`🔥 이번 시즌은 새벽 훈련부터 야간 연습까지 몰아쳤다. 몸은 힘들지만 실력이 눈에 띄게 늘었다. (${SK_NAME[KK.sk]} +6, 체력 -3)`,'big');return}
  if(id==='retire'&&isPro()){const KK=PRO[S.pro.kind];S.job=null;S.stage='hunt';S.stageT=0;S.quitT=3;applyFx({mental:-3,happy:-2});S.hist.push(`${S.year} ${KK.n} 은퇴`);S.pro=null;L('🏁 마지막 경기를 마치고 유니폼을 벗었다. 박수 소리를 들으며 경기장을 걸어 나왔다. 이제 새로운 길을 찾아야 한다.','big');return}
}
/* ---------- 대회 ---------- */
CH.pro_tour={title:'🏆 대회 출전',text:s=>{const K=PRO[s.proK];return K?`${K.tour}. 실력 ${skOf(K.sk)} · 명성 ${fameOf()}. 어떤 전략으로 나갈까?`:'대회에 나간다.'},opts:[
 {id:'safe',label:'🛡️ 안정적으로 실수 없이',desc:'변수가 적어요 · 중위권은 거의 확실'},
 {id:'bold',label:'🔥 승부수를 던진다',desc:'우승 가능성도, 일찍 탈락할 위험도 커요'},
 {id:'team',label:'🤝 동료와 호흡·컨디션에 집중',desc:'인맥이 높을수록 유리 · 안정적'}]};
function tourRun(strat){
  const K=PRO[S.proK],sk=skOf(K.sk);
  const bonus=strat==='bold'?4:strat==='team'?S.social/14:1,spread=strat==='bold'?26:strat==='safe'?10:14;
  const sc=sk*.9+bonus+(S.health-50)/10+(Math.random()*2-1)*spread+fameOf()/12;
  const r=sc>=72?'win':sc>=55?'semi':sc>=40?'r16':'out';
  const fx={win:{fame:14,prize:100,happy:8,mental:5},semi:{fame:8,prize:40,happy:4,mental:2},r16:{fame:4,prize:10,happy:1,mental:0},out:{fame:1,prize:0,happy:-2,mental:-4}}[r];
  S.fame=cl(fameOf()+fx.fame);S.money+=fx.prize;applyFx({happy:fx.happy,mental:fx.mental,health:-2});skUp(K.sk,3);playD(K.sc);
  S.tourWins=(S.tourWins||0)+(r==='win'?1:0);
  const txt={win:`🏆 ${K.tour} 결승에서 짜릿한 승리! 우승 트로피를 번쩍 들어 올렸다. 관중석에서 이름을 연호했다. (명성 +14, 상금 +100만원, 행복 +8)`,semi:`🥉 ${K.tour}에서 4강까지 올랐다. 아쉽게 결승 문턱에서 졌지만 스카우터가 명함을 건넸다. (명성 +8, 상금 +40만원)`,r16:`🙂 ${K.tour}에서 16강까지 올랐다. 큰 무대의 긴장을 처음 제대로 느꼈다. (명성 +4, 상금 +10만원)`,out:`😞 ${K.tour}에서 첫 경기에 탈락했다. 숙소에서 말없이 영상을 돌려 보았다. 다음엔 더 잘할 수 있을 것 같다. (명성 +1, 멘탈 -4)`}[r];
  if(r==='win')S.hist.push(`${S.year} ${K.tour}에서 우승했다`);
  return txt;
}
APPLY.pro_tour={safe:()=>tourRun('safe'),bold:()=>tourRun('bold'),team:()=>tourRun('team')};
/* ---------- 입단 테스트 ---------- */
CH.pro_test={title:'🏅 입단 테스트',text:s=>{const K=PRO[s.proK];return K?`${K.team}에 도전한다. 실력 ${skOf(K.sk)} · 명성 ${fameOf()}. 어떤 방식으로 문을 두드릴까?`:'입단 테스트'},opts:[
 {id:'open',label:'📋 공개 테스트에 응시한다',desc:'정직한 승부 · 실력과 명성이 곧 확률'},
 {id:'scout',label:'🎯 스카우터에게 영상을 보낸다',desc:'명성이 높으면 유리 · 낮으면 무시당해요'},
 {id:'trial',label:'🧳 직접 팀을 찾아가 체험 입단 (-100만원)',desc:'돈을 쓰고 기회를 만들어요',lock:s=>s.money<100?'100만원이 필요해요':null}]};
function testRun(mode){
  const K=PRO[S.proK],sk=skOf(K.sk);let p=(sk-40)/95+fameOf()/160+.08;
  if(mode==='scout')p+=fameOf()>=20?.08:-.1;if(mode==='trial'){S.money=Math.max(0,S.money-100);p+=.1}
  p=Math.max(.12,Math.min(.88,p));playD(K.sc);
  if(Math.random()<p){
    S.job={tier:'프로',title:K.n,pay:K.pay,kind:S.proK};S.pro={kind:S.proK,wins:0,losses:0,rank:1,titles:0};S.stage='job';S.stageT=0;S.prevJob=null;applyFx({happy:16,mental:8,social:4});S.hist.push(`${S.year} ${K.team}에 입단해 ${K.n}이 되었다`);
    return `${K.ico} 최종 합격! 입단 계약서에 사인하는 손이 떨렸다. 가족에게 전화를 걸자 어머니가 울음을 터뜨렸다. 이제 ${K.n}이다! (월급 ${K.pay}만원, 행복 +16)`}
  applyFx({mental:-7,happy:-5});skUp(K.sk,2);
  return `😔 아쉽게 불합격했다. "기량은 좋지만 조금만 더 다듬어 오세요"라는 말이 귓가에 남았다. 다시 도전할 날을 기약했다. (멘탈 -7)`;
}
APPLY.pro_test={open:()=>testRun('open'),scout:()=>testRun('scout'),trial:()=>testRun('trial')};
/* ---------- 프로 생활 이벤트 ---------- */
for(const k of Object.keys(PRO)){const K=PRO[k];
  EVENTS.push(
   ES(K.sc,2.4,s=>civ(s)&&isPro()&&s.pro.kind===k,s=>`${K.ico} 팬 사인회에서 어린 팬이 "저도 ${K.n}이 될 거예요!"라고 말했다. 가슴이 뭉클했다. (행복 +5, 인맥 +2)`,{happy:5,social:2}),
   ES(K.sc,2,s=>civ(s)&&isPro()&&s.pro.kind===k,s=>`${K.ico} 스폰서 계약 제의가 들어왔다. 광고 촬영이 어색했지만 통장이 두둑해졌다. (+80만원, 인맥 +2)`,{money:80,social:2}),
   ES(K.sc,2,s=>civ(s)&&isPro()&&s.pro.kind===k,s=>`${K.ico} 연패에 빠져 한동안 자신감이 바닥이었다. 감독님이 "너를 믿는다"며 어깨를 두드렸다. (멘탈 -5, 인맥 +1)`,{mental:-5,social:1}),
   ES(K.sc,1.8,s=>civ(s)&&isPro()&&s.pro.kind===k,s=>`${K.ico} 새벽 훈련을 끝내고 숙소에 돌아와 쓰러지듯 누웠다. 이 길을 택한 걸 후회하지 않는다. (실력 +2, 체력 -3)`,{health:-3},s=>{skUp(PRO[k].sk,2)})
  )}
EVENTS.push(
 ES('protrainer',2.4,s=>civ(s)&&s.job&&s.job.title==='트레이너',s=>'💪 회원 한 분이 3개월 만에 체지방 8kg을 감량했다며 감사 선물을 가져왔다. 이 일이 좋아졌다. (행복 +6, 인맥 +2)',{happy:6,social:2},s=>{skUp('gym',2)}),
 ES('protrainer',2,s=>civ(s)&&s.job&&s.job.title==='트레이너',s=>'🏋️ 새벽 반 수업이 연달아 있는 날, 목이 쉬도록 구호를 외쳤다. 몸은 고되지만 센터가 활기차다. (체력 -2, +30만원)',{health:-2,money:30}),
 ES('sport_gym',2.2,s=>civ(s)&&skOf('gym')>=15&&s.stage!=='job',s=>'🏋️ 헬스장에서 중량 기록을 경신했다. 거울 속 자신이 낯설 만큼 단단해졌다. (체력 +3, 멘탈 +2)',{health:3,mental:2})
);
/* 퀵버튼 '프로' 줄과 지금 하는 일 보고 */
const _inv0=hookIn('invalid');_inv0.wrap=function(a){if(a==='pro'){if(!proOK())return '지금은 프로 활동을 할 수 없어요.';return null}return _inv0.apply(this,arguments)};
