/* ===== 🚩 최고 지휘관의 마지막 결단: 쿠데타 작전 시나리오 (가상의 나라) =====
 * 국방부 장관(장교 5단계) · 특수전 사령관(특수부대 5단계)이 그 자리에 오른 지 몇 달 뒤, 꼭 한 번 결단의 선택이 온다.
 *  · 일으키지 않는다 → 헌법의 수호자로 남는다.
 *  · 일으킨다 → 세 번의 작전 선택(첫 수 · 반격 대응 · 최후의 관문)이 점수를 쌓고, 마지막에 성패가 갈린다.
 *      이기면 대통령(정치인 루트 5단계로 이어짐), 지면 내란죄로 감옥.
 * 쿠데타는 불법이며 폭력 장면은 나오지 않고 결과는 글로만 전한다. 선택창 id는 rt_ 로 시작해 장면 개수 제한에 걸리지 않는다.
 * (69c-officer.js 의 '심야의 제안'은 장군 단계에서만 드물게 온다) */
for(const [k,sc,po] of [['rt_coupx_decide','off_bunker','preach'],['rt_coupx_1','coup_night','wave'],['rt_coupx_2','coup_night','wave'],['rt_coupx_3','coup_night','wave'],['rt_coupx_win','pol_inauguration','wave'],['rt_coupx_lose','court','idle']])W3_MAP[k]={scene:sc,pose:po};
W3_MOOD.rt_coupx_1=W3_MOOD.rt_coupx_2=W3_MOOD.rt_coupx_3='night';
const coupRole=()=>S.job&&S.job.title==='특수부대'?'sf':'off';
const coupWarn='\n\n⚠️ 쿠데타는 헌법을 어기는 중대한 범죄(내란)입니다. 성공하든 실패하든 큰 대가가 따릅니다.';
const coupAdd=(n,why)=>{S.coupOp.pts+=n;(S.coupOp.log=S.coupOp.log||[]).push(why)};
const coupGauge=()=>{const p=S.coupOp?S.coupOp.pts:0;return `\n\n📊 지금 형세: ${p>=6?'🟢 우세':p>=3?'🟡 팽팽':'🔴 불리'}`};

/* ---------- 0. 결단 ---------- */
CH.rt_coupx_decide={title:'🌑 마지막 결단',text:()=>(coupRole()==='sf'
  ?'특수전 사령관에 오른 지 반년. 정권이 선거를 무기한 미루고 언론을 막기 시작했다. 깊은 밤, 직속 지휘관들이 사령관실에 모였다. "사령관님이 움직이시면 전 부대가 따릅니다. 명령만 내려 주십시오."'
  :'국방부 장관에 오른 지 반년. 대통령이 비상 조치를 핑계로 선거를 미루고 언론을 막기 시작했다. 깊은 밤, 장성 몇 명이 집무실 문을 닫았다. "장관님이 명령만 내리시면 됩니다. 전차와 병력은 준비돼 있습니다."')+coupWarn,opts:[
 {id:'rise',label:'🚩 쿠데타를 일으킨다',desc:'세 번의 작전 결정이 성패를 가른다 · 이기면 대통령, 지면 감옥 · 불법이에요'},
 {id:'stay',label:'🛡️ 일으키지 않는다 · 헌법을 지킨다',desc:'군은 정치에 칼을 겨누지 않는다 · 존경을 얻어요'}]};
APPLY.rt_coupx_decide={
 rise:()=>{S.coupTried=S.year;S.felony=true;S.coupOp={pts:0,role:coupRole(),step:1};S.hist.push(`${S.year} 🚩 쿠데타를 결심했다`);applyFx({mental:-4});playD('rt_coupx_1');S.pending='rt_coupx_1';
   return '"오늘 밤이다." 짧게 말했다. 방 안의 모두가 숨을 삼켰다. 작전명은 「새벽」. 지휘관들이 흩어져 무전기를 들었다. 이제 돌이킬 수 없다. (멘탈 -4)'},
 stay:()=>{S.coupTried=S.year;S.constLoyal=1;applyFx({social:6,mental:5,happy:3});S.hist.push(`${S.year} 🛡️ 최고 지휘관으로서 쿠데타를 거부하고 헌법을 지켰다`);
   return '"군은 국민에게 총을 겨누지 않습니다. 해산하십시오." 지휘관들이 고개를 숙이고 돌아갔다. 다음 날 아침, 나는 모든 과정을 국회에 보고했다. 언론은 나를 "헌법을 지킨 장군"이라 불렀다. (인맥 +6, 멘탈 +5, 행복 +3)'}};

/* ---------- 1. D-데이 자정: 첫 수 ---------- */
CH.rt_coupx_1={title:'🌃 D-데이 자정 · 첫 수',text:()=>'자정, 작전이 시작됐다. 수도는 아직 잠들어 있다. 가장 먼저 무엇을 움직일까?'+coupWarn,opts:[
 {id:'tank',label:'🛞 전차 부대로 수도 진입로를 막는다',desc:'정면 · 강하지만 눈에 띈다'+(coupRole()==='off'?' · 장관의 지휘가 빛나요':'')},
 {id:'sf',label:'🪖 특수부대를 보내 방송국과 통신망을 장악한다',desc:'조용하고 빠르다'+(coupRole()==='sf'?' · 사령관의 주특기예요':'')},
 {id:'truck',label:'🚚 병사들을 트럭에 태워 정부 청사를 포위한다',desc:'인원으로 압박한다 · 결과가 들쭉날쭉'}]};
APPLY.rt_coupx_1={
 tank:()=>{const ok=Math.random()<(coupRole()==='off'?.8:.6);coupAdd(ok?3:1,'전차');playD('rt_coupx_2');S.pending='rt_coupx_2';
   return (ok?'전차 30대가 굉음을 내며 한강 다리를 막아섰다. 수도로 들어오는 길이 모두 우리 손에 들어왔다.':'전차가 진입로를 막았지만 한 대대가 지휘를 거부하고 돌아섰다. 길 하나가 뚫려 있다.')+coupGauge()},
 sf:()=>{const ok=Math.random()<(coupRole()==='sf'?.85:.6);coupAdd(ok?3:1,'특수부대');playD('rt_coupx_2');S.pending='rt_coupx_2';
   return (ok?'검은 옷의 대원들이 소리 없이 방송국 옥상으로 내려섰다. 10분 만에 송출실과 통신망이 멈췄다. 정부는 눈과 귀를 잃었다.':'방송국은 장악했지만 예비 송출망이 살아 있었다. 정부의 긴급 방송이 새어 나간다.')+coupGauge()},
 truck:()=>{const r=Math.random();coupAdd(r<.45?3:r<.8?2:0,'병력');playD('rt_coupx_2');S.pending='rt_coupx_2';
   return (r<.45?'트럭 백여 대가 청사를 빙 둘러쌌다. 경비 병력이 총을 내려놓았다.':r<.8?'청사를 포위했지만 안쪽 경비대가 문을 걸어 잠갔다. 대치가 시작됐다.':'트럭 행렬이 시민들에게 막혀 길 한가운데서 멈춰 섰다. 시간이 흘러간다.')+coupGauge()}};

/* ---------- 2. 정부군의 반격 ---------- */
CH.rt_coupx_2={title:'⚔️ 새벽 3시 · 정부군의 반격',text:()=>'수도방위 부대가 움직였다. 정부를 지키려는 병력이 광장 건너편에 진을 쳤다. 무전기 너머로 지휘관들이 명령을 기다린다.'+coupGauge()+coupWarn,opts:[
 {id:'fight',label:'🔥 정면으로 맞서 싸운다',desc:'크게 이기거나 크게 무너진다 · 운에 달렸어요'},
 {id:'flank',label:'🪖 병사들을 보내 뒤로 돌아 포위한다',desc:'시간이 걸리지만 확실한 편'},
 {id:'tankpush',label:'🛞 전차를 보내 광장을 밀어붙인다',desc:'위압으로 물러나게 한다'+(coupRole()==='off'?' · 장관의 지휘가 빛나요':'')},
 {id:'talk',label:'📻 무전으로 상대 지휘관에게 투항을 설득한다',desc:'인맥이 높을수록 잘 통해요'}]};
APPLY.rt_coupx_2={
 fight:()=>{const ok=Math.random()<.5;coupAdd(ok?4:-2,'정면전');playD('rt_coupx_3');S.pending='rt_coupx_3';applyFx({mental:-3});
   return (ok?'짧고 격렬한 충돌 끝에 정부군이 무너졌다. 광장이 우리 손에 들어왔다.':'정면 충돌은 수렁이 됐다. 아군 부대 몇이 흩어졌고 사기가 바닥으로 떨어졌다.')+' (결과는 글로만 전해요 · 멘탈 -3)'+coupGauge()},
 flank:()=>{const ok=Math.random()<.75;coupAdd(ok?3:1,'포위');playD('rt_coupx_3');S.pending='rt_coupx_3';
   return (ok?'병사들이 골목을 따라 크게 돌아 정부군의 뒤를 막았다. 고립된 정부군이 하나둘 무기를 내려놓았다.':'포위망을 짰지만 시간이 너무 걸렸다. 정부군 일부가 빠져나가 관저로 향했다.')+coupGauge()},
 tankpush:()=>{const ok=Math.random()<(coupRole()==='off'?.75:.55);coupAdd(ok?3:0,'전차 압박');playD('rt_coupx_3');S.pending='rt_coupx_3';
   return (ok?'전차 대열이 천천히 광장으로 굴러 들어가자 정부군이 뒷걸음질 쳤다. 싸우지 않고 길이 열렸다.':'전차가 광장 앞에서 멈췄다. 정부군은 물러서지 않았고 날이 밝아 오기 시작했다.')+coupGauge()},
 talk:()=>{const p=Math.min(.85,.3+S.social/150);const ok=Math.random()<p;coupAdd(ok?4:0,'설득');playD('rt_coupx_3');S.pending='rt_coupx_3';
   return (ok?'"선배님, 이 나라를 위해서입니다." 긴 침묵 끝에 상대 지휘관이 답했다. "…길을 열겠네." 정부군 한 부대가 통째로 우리 편이 됐다.':'설득은 통하지 않았다. "반란군과 할 이야기는 없다." 무전이 끊겼다.')+coupGauge()}};

/* ---------- 3. 최후의 관문 ---------- */
CH.rt_coupx_3={title:'🏛️ 새벽 5시 · 관저 앞 최후의 관문',text:()=>'동이 트기 직전. 대통령 관저만 남았다. 경호 부대가 마지막 방어선을 쳤다. 이 한 수로 모든 것이 결정된다.'+coupGauge()+coupWarn,opts:[
 {id:'breach',label:'🛞 전차를 앞세워 정문을 돌파한다',desc:'가장 빠르고 가장 거칠다'},
 {id:'night',label:'🌙 특수부대를 뒷산으로 침투시킨다',desc:'조용히 끝낸다'+(coupRole()==='sf'?' · 사령관의 주특기예요':'')},
 {id:'speech',label:'📺 방송으로 국민에게 직접 호소한다',desc:'민심을 얻으면 단번에 뒤집혀요 · 스펙이 높을수록 유리'},
 {id:'wait',label:'⏳ 포위만 한 채 상대가 지치길 기다린다',desc:'안전하지만 시간이 적의 편일 수 있어요'}]};
const coupFinish=(n,why,line)=>{coupAdd(n,why);const o=S.coupOp,ch=Math.max(.1,Math.min(.85,.18+o.pts*.075+(S.spec-60)/300));const win=Math.random()<ch;
  if(win){S.coupOp=null;S.coupPres=1;S.slHired=1;S.intern=null;S.job={tier:'국가',title:'정치인',pay:900};S.title='정치인';S.stage='job';S.stageT=0;rtSet('정치인',{lv:4,m:0,cool:0});
    S.hist.push(`${S.year} 👑 쿠데타에 성공해 대통령이 되었다`);applyFx({money:5000,happy:8,mental:-6,social:-8});playD('rt_coupx_win');
    return `${line}\n\n아침 7시, 전국에 방송이 나갔다. "오늘부로 내가 이 나라를 책임진다." 하룻밤 만에 나는 대통령 집무실의 의자에 앉았다. 그러나 창밖 광장에는 침묵하는 시민들이 서 있었다. 이제 이 자리를 어떻게 지킬지는 나에게 달렸다. 👑 (+5000만원, 행복 +8, 멘탈 -6, 인맥 -8)`}
  const seasons=Math.round(100+Math.random()*40);S.coupOp=null;S.job=null;S.title=null;S.stage='prison';S.stageT=0;S.prison={left:seasons,total:seasons,kind:'prison'};
  S.hist.push(`${S.year} ⛓️ 쿠데타가 실패해 내란죄로 수감됐다`);applyFx({mental:-14,happy:-14,social:-12});playD('rt_coupx_lose');
  return `${line}\n\n그러나 해가 뜨자 형세가 뒤집혔다. 이탈한 부대들이 하나둘 정부 편으로 돌아섰고, 아침 9시 헌병이 사령부 문을 열고 들어왔다. 법정은 내란 수괴 혐의로 징역 ${seasons}계절(약 ${(seasons/4).toFixed(1)}년)을 선고했다. 군복의 별이 떼어졌다. ⛓️ (멘탈 -14, 행복 -14, 인맥 -12)`};
APPLY.rt_coupx_3={
 breach:()=>{const ok=Math.random()<.55;return coupFinish(ok?3:0,'정문 돌파',ok?'전차가 정문을 밀고 들어갔다. 경호 부대가 물러섰다.':'정문 앞에서 전차가 멈춰 섰다. 바리케이드가 생각보다 단단했다.')},
 night:()=>{const ok=Math.random()<(coupRole()==='sf'?.8:.55);return coupFinish(ok?4:0,'침투',ok?'대원들이 뒷산 능선을 타고 소리 없이 관저 안으로 스며들었다. 통제실이 조용히 넘어왔다.':'침투조가 경호 부대의 열화상 감시에 걸렸다. 작전이 노출됐다.')},
 speech:()=>{const p=Math.min(.85,.25+(S.spec-50)/120);const ok=Math.random()<p;return coupFinish(ok?5:-1,'방송 호소',ok?'카메라 앞에서 "부패를 끝내고 반드시 선거로 돌려드리겠다"고 약속했다. 거리의 분위기가 바뀌기 시작했다.':'연설은 차갑게 식었다. 시민들은 "군은 병영으로 돌아가라"고 외쳤다.')},
 wait:()=>{const ok=Math.random()<.45;return coupFinish(ok?2:-1,'대기',ok?'관저를 겹겹이 둘러싸고 기다렸다. 해가 뜰 무렵 관저의 불이 하나둘 꺼졌다.':'기다리는 사이 외국 정부들의 규탄 성명이 쏟아졌고, 아군 사이에 동요가 번졌다.')}};

/* ---------- 진행: 최고 지휘관 몇 달 뒤 꼭 한 번 ---------- */
const _rsCoup=hookIn('routeStep');
_rsCoup.wrap=function(a,L){
  _rsCoup(a,L);
  if(S.over||S.dead||S.pending||S.coupTried||S.coupOp||S.stage!=='job'||!S.job)return;
  const t=S.job.title;if(t!=='장교'&&t!=='특수부대')return;const r=rtOf(t);
  if(r.lv>=4&&(r.m||0)>=4){S.pending='rt_coupx_decide';L(t==='장교'?'🌑 장관 집무실의 문이 조용히 닫혔다.':'🌑 사령관실에 지휘관들이 모였다.','big')}
};
DEX.push(
 {id:'rt_coupx_pres',cat:'어두운 길',ico:'👑',name:'하룻밤의 대통령',rar:5,hint:'최고 지휘관이 되어 쿠데타를 끝까지 성공시키기 (불법이에요)',desc:'전차와 무전기로 대통령 집무실에 앉았다. 그 의자는 생각보다 차가웠다.',test:()=>!!S.coupPres},
 {id:'rt_coupx_fail',cat:'어두운 길',ico:'⛓️',name:'새벽에 끝난 혁명',rar:4,hint:'최고 지휘관이 되어 쿠데타를 일으켰다가 실패하기',desc:'해가 뜨자 모든 것이 끝났다.',test:()=>(S.hist||[]).some(h=>/쿠데타가 실패해 내란죄/.test(h))}
);
