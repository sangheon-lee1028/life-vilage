/* ===== 성직 루트: 목사 · 승려 / 사이비 모임과 교주 루트 =====
 * 종교(25-religion.js)를 열심히 다니면 목사(개신교)·승려(불교) 루트가 열린다. 천주교 사제 루트는 아직 없다.
 * 사이비는 가상의 '새빛 구원회'만 쓰며 실제 종교·단체와 무관하다. 사이비는 신도와 가족의 삶을 무너뜨리는 해로운 것으로 그리고,
 * 위험 신호·탈퇴 선택·대가(체포·재판)를 함께 보여 준다. 교주 루트는 '어두운 길'의 하나다. 장면은 84-scenes-clergy.js. */
Object.assign(ACT,{clergy:{n:'성직 루트',i:'🕊️',fx:{}},cultlead:{n:'교단 운영',i:'🌑',fx:{}}});
Object.assign(SAY_OK,{clergy:['이 길이 내 소명인 것 같아.','마음을 정했어.'],cultlead:['사람들이 나를 따르고 있어…']});
Object.assign(SAY_NO,{clergy:['아직 확신이 서지 않아.'],cultlead:['이건 옳지 않아…']});
Object.assign(NARR,{clergy:n=>`${ga(n)} 자신의 소명에 대해 오래 생각했다.`,cultlead:n=>`${ga(n)} 교단의 일을 살폈다.`});
KEY.unshift(['clergy',/교주\s*(가|되|돼|만들)|목사\s*(가|되|돼|루트)|신학|전도사|출가|스님\s*(이|되|돼)|승려|행자|수계|환속|성직/],['cultlead',/교단\s*(운영|해산)|포교|헌금\s*(독려|걷|모)|합숙|신도\s*(상담|돌봄)|교단.*(수련|집필|돌봄|봉사)|사이비\s*교단\s*운영/]);

const PCOLD={cult:'새빛 구원회'};
const clS=s=>{s.cl=s.cl||{path:null,step:0,t:0,cap:0};return s.cl};
const setJob=(s,tier,title,pay)=>{s.job={tier,pay,title};s.stage='job';s.stageT=0};
const isCl=s=>s.job&&(s.job.tier==='종교'||s.job.tier==='수행');
const WARN_CULT='※ 처음엔 지나치게 친절하고, 가족·친구와 멀어지게 하거나 큰 헌금과 합숙을 요구하는 모임은 위험 신호예요. 의심되면 가족과 상담하고, 피해를 겪고 있다면 112에 도움을 요청할 수 있어요.';

/* ---------- 사이비 모임 (신도 쪽): 달콤한 환대 → 헌금 → 고립 → 탈퇴/간부 ---------- */
function cultVisit(s){
  s.cult=s.cult||{lvl:0};s.cult.lvl=Math.min(6,s.cult.lvl+1);const l=s.cult.lvl;
  if(l===1)addLog('🌑 "새빛 구원회" 모임은 놀랍도록 따뜻했다. 모두가 이름을 불러 주고 안아 주었다. 처음 받아 보는 환대에 마음이 풀렸다. (행복 +4, 인맥 +3)','big');
  if(l===2){loseMoney(60);addLog('🌑 "구원을 위한 정성"이라며 헌금을 권했다. 거절하기 어려운 분위기였다. (-60만원)','ev');addLog(WARN_CULT,'ev')}
  if(l===3){applyFx({social:-8,mental:-3});addLog('🌑 "세상 사람들은 우리를 이해하지 못한다"며 가족·친구와의 연락을 줄이라는 말을 들었다. 마음 한구석이 불편했다. (인맥 -8)','big');s.pending='cultCross'}
  if(l===4){loseMoney(250);applyFx({health:-3,mental:-4});(s.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-10));addLog('🌑 합숙 수련과 큰 헌금을 요구받았다. 잠도 못 자고 휴대폰도 맡겨야 했다. (-250만원, 체력 -3, 멘탈 -4)','big');s.pending='cultCross'}
  if(l===5){addLog('🌑 모임의 간부들이 "당신은 선택받은 사람"이라며 간부 자리를 제안했다. 달콤하지만 서늘했다.','big');s.pending='cultOffer'}
}
CH.cultInvite={title:'🌑 낯선 초대',text:s=>`길에서 환한 얼굴의 사람들이 다가와 "마음이 힘들어 보여요. 잠깐 이야기해요"라며 모임에 초대했다. ${eun(s.name)} 어떻게 할까?\n${WARN_CULT}`,opts:()=>[
 {id:'go',label:'따라가 본다',desc:'따뜻한 환대… 하지만 조심해야 해요'},
 {id:'no',label:'정중히 거절한다',desc:'낯선 호의는 한 번 더 의심해 봐요'}]};
APPLY.cultInvite={go:()=>{cultVisit(S);return null},no:()=>{applyFx({mental:1});return '정중히 거절하고 자리를 떴다. 괜히 마음이 놓였다. (멘탈 +1)'}};
CH.cultCross={title:'🌑 갈림길',text:s=>`모임에서 점점 더 많은 것을 요구한다. 가족과 친구는 걱정하며 연락해 오고, 나는 흔들리고 있다. ${eun(s.name)} 어떻게 할까?`,opts:()=>[
 {id:'exit',label:'모임을 그만두고 도움을 구한다',desc:'가족·상담의 도움 · 후폭풍이 있어도 가장 안전한 길'},
 {id:'family',label:'가족에게 모든 것을 털어놓는다',desc:'가족이 곁에서 도와줘요'},
 {id:'stay',label:'조금만 더 남는다',desc:'더 깊이 빠져들어요'}]};
APPLY.cultCross={
 exit:()=>{const l=S.cult.lvl;S.cult=null;applyFx({mental:-3,social:2});S.hist.push(`${S.year} 수상한 모임에서 빠져나왔다`);return `모임을 그만두겠다고 말했다. 한동안 협박성 연락이 이어졌지만 가족과 상담의 도움으로 끊어 낼 수 있었다. 용기를 낸 자신이 자랑스러웠다. (멘탈 -3, 인맥 +2) 어려우면 112와 가족·상담 기관의 도움을 받으세요.`},
 family:()=>{S.cult=null;applyFx({mental:2,social:3});(S.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+5));S.hist.push(`${S.year} 가족의 도움으로 수상한 모임에서 벗어났다`);return '가족에게 모든 것을 털어놓았다. 걱정과 눈물 끝에 가족이 함께 맞서 주었다. 혼자가 아니라는 사실이 큰 힘이 됐다. (멘탈 +2, 인맥 +3)'},
 stay:()=>{applyFx({mental:-2});return '조금만 더 남아 보기로 했다. 불편한 마음은 점점 무뎌져 갔다. (멘탈 -2)'}};
CH.cultOffer={title:'🌑 간부 제안',text:s=>`"새빛 구원회" 간부들이 ${s.name}에게 간부 자리와 더 큰 역할을 제안했다. 이 길은 사람들을 대하는 쪽에 서는 길이다. 어떻게 할까?`,opts:()=>[
 {id:'refuse',label:'제안을 거절하고 모임을 떠난다',desc:'지금이라도 빠져나와요'},
 {id:'accept',label:'간부가 되겠다고 한다',desc:'교단 운영 루트로 이어져요 · 신도들의 삶이 걸려 있어요'}]};
APPLY.cultOffer={refuse:()=>{S.cult=null;applyFx({mental:-2,social:2});S.hist.push(`${S.year} 간부 제안을 뿌리치고 모임을 떠났다`);return '간부 제안을 뿌리치고 모임을 떠났다. 서늘한 시선이 따라붙었지만 마음은 가벼웠다. (멘탈 -2, 인맥 +2)'},
 accept:()=>{startLead(S,'간부');return null}};

/* ---------- 사이비 교주 루트 ---------- */
function startLead(s,how){
  s.lead={followers:how==='세움'?4:12,loyalty:55,risk:how==='세움'?6:12,fund:0,name:PCOLD.cult};
  s.lead.mem=[];s.lead.rep=0;s.lead.charm=10;if(typeof newMember==='function')for(let i=0;i<Math.min(4,s.lead.followers);i++)s.lead.mem.push(newMember());
  else if(window.routeEnsure)routeEnsure(['cult']);
  setJob(s,'종교','교주',0);s.hist.push(`${s.year} 교단 "${s.lead.name}" ${how==='간부'?'간부에서 교주로':'을(를) 세웠다'}`);
  addLog(`🌑 "${s.lead.name}"의 교주가 되었다. 신도들은 나를 믿고 따른다. 그 믿음 위에 삶을 걸었다는 사실이 무겁다. ※ 사이비 교단은 신도와 가족의 삶을 무너뜨리는 범죄가 되기 쉬워요.`,'big');
}
DETAIL.cultlead={group:true,title:'🌑 교단 운영 (신도의 삶이 걸려 있어요)',opts:()=>{const L=S.lead||{};return [
 GOX('cultlead','📣 포교','신도를 늘려요 · 위험 ↑','preach'),
 GOX('cultlead','💰 헌금 독려','큰돈 · 신도의 생활이 무너져요 · 위험 ↑↑','collect'),
 GOX('cultlead','🏕️ 합숙 수련','충성심 ↑ · 위험 ↑','camp'),
 GOX('cultlead','🤝 신도 상담·돌봄','위험 ↓ · 양심이 조금 편해져요','care'),
 GOX('cultlead','🏳️ 교단 해산·자수','신도에게 피해를 돌려주고 책임져요','dissolve')]}};
/* ---------- 성직 루트 패널 ---------- */
const faithOK=(f,n)=>()=>S.faith===f&&S.rel&&(S.rel[f]||0)>=n?null:`${FAITH[f].n}를 ${n}번 이상 열심히 다녀야 해요`;
const needStep=(p,st,t)=>()=>{const c=clS(S);return c.path===p&&c.step===st?((c.t||0)>=(t||0)?null:`${t}계절 더 필요해요 (${c.t||0}/${t})`):'이전 단계를 먼저 거쳐요'};
DETAIL.clergy={group:true,title:'🕊️ 성직 루트 (소명을 따라 걷는 길)',opts:()=>{const c=clS(S),age=S.year-2000;return [
 GOX('clergy','🎓 신학대학원 진학 (목사 루트)','-150만원 · 개신교를 열심히 다녀야 해요 · 19세부터','seminary',()=>c.path?'이미 성직의 길을 걷고 있어요':(age<19?'만 19세부터 입학할 수 있어요':faithOK('christian',3)())),
 GOX('clergy','📖 전도사로 사역','월급 120 · 신학생 2계절 뒤','evangelist',needStep('pastor',1,2)),
 GOX('clergy','✝️ 목사 안수','월급 400 · 전도사 4계절 뒤 · 24세부터','ordain',()=>age<24?'만 24세부터 받을 수 있어요':needStep('pastor',2,4)()),
 GOX('clergy','⛪ 교회 개척','-300만원 · 담임 목사 · 월급 550','plant',()=>S.money<300?'자금 300만원 필요':needStep('pastor',3,0)()),
 GOX('clergy','🙏 설교 준비·심방','정치적 자본 아닌 마음의 자본 ↑ · 멘탈 ↑','pduty',()=>clS(S).path==='pastor'?null:'목사 루트에서만'),
 GOX('clergy','🛕 출가 (승려 루트)','가정이 없을 때 · 불교를 열심히 다녀야 해요 · 19세부터','monkenter',()=>c.path?'이미 성직의 길을 걷고 있어요':(age<19?'만 19세부터 출가할 수 있어요':(S.married||(S.kidsList||[]).length?'가정이 있으면 출가하기 어려워요':faithOK('buddhist',3)()))),
 GOX('clergy','📿 사미(니)계 수계','출가 2계절 뒤 · 정식 수행자의 첫걸음','novice',needStep('monk',1,2)),
 GOX('clergy','🪷 구족계 수계 (스님)','사미 5계절 뒤 · 20세부터','full',()=>age<20?'만 20세부터 받을 수 있어요':needStep('monk',2,5)()),
 GOX('clergy','🧘 안거 수행·정진','묵언과 참선 · 멘탈 ↑↑','zen',()=>clS(S).path==='monk'?null:'승려 루트에서만'),
 GOX('clergy','⚠️ 교리를 왜곡해 개인 교단을 만든다','타락의 길 · 신도의 삶이 걸려요 · 큰 위험','corrupt',()=>(clS(S).path==='pastor'&&clS(S).step>=3)?null:'목사가 된 뒤에만 보이는 유혹이에요'),
 GOX('clergy','🚪 성직을 내려놓기 (환속·사임)','일상으로 돌아와요','leave',()=>c.path?null:'성직의 길을 걷고 있지 않아요')]}};

/* ---------- 실행 ---------- */
function clergyAction(a,L,n){
  if(a!=='clergy'&&a!=='cultlead')return;
  let id=S.lastDetailId;S.lastDetailId=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  const c=clS(S);
  if(a==='clergy'){
    if(!id){const t=S.cmdText||'';id=/교주|교단/.test(t)?'found':/스님|출가|승려|행자/.test(t)?'monkenter':/환속|내려놓/.test(t)?'leave':/목사|신학|전도사/.test(t)?'seminary':null}
    const o=[...DETAIL.clergy.opts(),...DETAIL.dark2.opts()].find(o=>o.actId==='clergy'&&o.detail===id),why=o&&o.lock&&o.lock();
    if(!o||why){L(`지금은 할 수 없다${why?': '+why:''}`,'');return}
  }
  if(a==='cultlead'&&S.lead){if(typeof cultOps==='function')cultOps(id,L,n);return}
  if(a==='cultlead'&&!S.lead)return;
  if(a!=='clergy')return;
  if((id==='pduty'||id==='zen')&&clMomentStart(id,L,c)){S.cl=c;return}
  if(id==='seminary'){c.path='pastor';c.step=1;c.t=0;S.money=Math.max(0,S.money-150);setJob(S,'종교','신학생',40);S.hist.push(`${S.year} 신학대학원에 진학했다`);applyFx({mental:2,spec:3});L('🎓 신학대학원에 진학했다. 성경과 신학, 사람을 섬기는 일을 배워 가는 길이 시작됐다. (스펙 +3, 멘탈 +2, -150만원)','big');play('seminary')}
  if(id==='evangelist'){c.step=2;c.t=0;setJob(S,'종교','전도사',120);S.hist.push(`${S.year} 전도사로 사역을 시작했다`);applyFx({happy:3,spec:2});L('📖 교육전도사가 되어 아이들과 청년들을 만나기 시작했다. (행복 +3, 스펙 +2)','big');play('pulpit')}
  if(id==='ordain'){c.step=3;c.t=0;setJob(S,'종교','목사',400);S.hist.push(`${S.year} 목사 안수를 받았다`);applyFx({happy:12,mental:6,spec:4});L('✝️ 목사 안수를 받았다. 원로 목사님들의 안수 기도 아래 무릎을 꿇은 순간 눈물이 흘렀다. 이제 성도들을 섬기는 목사다. (행복 +12, 멘탈 +6, 스펙 +4)','big');play('ordination')}
  if(id==='plant'){c.step=4;S.money=Math.max(0,S.money-300);setJob(S,'종교','담임 목사',550);S.hist.push(`${S.year} 교회를 개척했다`);applyFx({happy:8,mental:3});L('⛪ 작은 상가 한 칸에서 교회를 개척했다. 첫 주일 예배에는 열두 명이 모였다. (행복 +8, 멘탈 +3, -300만원)','big');play('pulpit')}
  if(id==='pduty'){c.cap=(c.cap||0)+3;applyFx({mental:3,social:3,happy:2});L('🙏 새벽에 설교를 준비하고 오후에는 어르신 댁을 찾아 심방했다. 작은 위로가 큰 힘이 되는 걸 보았다. (멘탈 +3, 인맥 +3, 행복 +2)','big');play('pulpit')}
  if(id==='monkenter'){
    const was=S.partner;S.partner=false;S.married=false;c.path='monk';c.step=1;c.t=0;setJob(S,'수행','행자',0);S.hist.push(`${S.year} 출가하여 행자가 되었다`);
    applyFx({mental:4,social:-8,happy:-2});L(`🛕 세속의 인연을 내려놓고 출가했다. ${was?'연인과 이별하는 일은 마음이 아팠지만 ':''}머리를 깎고 회색 옷을 입은 순간, 이상하게 마음이 고요해졌다. (멘탈 +4, 인맥 -8)`,'big');play('monkenter')}
  if(id==='novice'){c.step=2;c.t=0;setJob(S,'수행',S.male?'사미':'사미니',0);S.hist.push(`${S.year} 사미계를 받았다`);applyFx({mental:5,happy:3});L('📿 사미계를 받고 정식 수행자의 첫걸음을 내디뎠다. 계율을 지켜 가겠다고 다짐했다. (멘탈 +5, 행복 +3)','big');play('monkenter')}
  if(id==='full'){c.step=3;c.t=0;setJob(S,'수행',S.male?'스님 (비구)':'스님 (비구니)',0);S.hist.push(`${S.year} 구족계를 받고 스님이 되었다`);applyFx({mental:8,happy:6});L('🪷 구족계를 받아 정식 스님이 되었다. 계단에서 울려 퍼진 독경 소리가 오래 귓가에 남았다. (멘탈 +8, 행복 +6)','big');play('zenhall')}
  if(id==='zen'){c.cap=(c.cap||0)+4;applyFx({mental:5,health:-1,social:-1});L('🧘 선방에서 안거에 들어 말없이 앉아 있었다. 처음엔 다리가 저렸지만 어느 순간 생각이 잠잠해졌다. (멘탈 +5, 체력 -1)','big');play('zenhall')}
  if(id==='corrupt'){startLead(S,'세움');c.path='cult';c.step=0;L('⚠️ 교리를 자기 입맛대로 바꾸어 개인 교단을 세웠다. 성도들을 위하던 마음은 어느새 사라지고 있었다.','big');play('cultsermon')}
  if(id==='found'){startLead(S,'세움');c.path='cult';c.step=0;play('cultsermon')}
  if(id==='leave'){const was=S.job&&S.job.title;c.path=null;c.step=0;c.t=0;S.job=null;S.stage='hunt';S.stageT=0;S.hist.push(`${S.year} ${was}의 길을 내려놓고 일상으로 돌아왔다`);applyFx({mental:-3});L(`🚪 ${was||'성직'}의 길을 내려놓고 일상으로 돌아왔다. 아쉬움과 홀가분함이 함께 밀려왔다. (멘탈 -3)`,'big');play('heartfelt')}
  S.cl=c;
}
/* tick: 성직 단계 시간, 교주 수입과 위험, 사이비 모임 후폭풍 */
function clergyUpkeep(){
  const c=S.cl;if(c&&c.path&&c.path!=='cult')c.t=(c.t||0)+1;
  if(S.job&&S.job.tier==='수행'&&Math.random()<.4)S.mental=cl(S.mental+1);
  const ld=S.lead;
  if(ld&&!['army','prison'].includes(S.stage)){
    S.money+=ld.followers*3;ld.risk+=1;ld.loyalty=cl(ld.loyalty-2);if(ld.loyalty<30&&ld.followers>0)ld.followers=Math.max(0,ld.followers-ri(1,3));
    if(ld.followers<=0){addLog('신도들이 모두 떠났다. 교단은 흔적도 없이 사라졌다. 남은 것은 신도들의 상처와 후회뿐이다. (멘탈 -8)','big');S.lead=null;S.job=null;S.stage='hunt';S.stageT=0;applyFx({mental:-8});S.hist.push(`${S.year} 교단이 무너졌다`)}
    else if(Math.random()<Math.min(.45,Math.max(0,(typeof cultHeat==='function'?cultHeat(ld):ld.risk)-15)/260+.003)){addLog('🚔 신도 가족들의 신고로 경찰 수사가 시작되었다. 헌금과 합숙, 가족 단절의 피해가 드러났다…','big');S.lead=null;S.job=null;S.stage='hunt';S.stageT=0;startCrime('fraud');if(S.crime)S.crime.victim='followers';S.hist.push(`${S.year} 교단이 수사를 받고 무너졌다`)}
  }
  if(S.cult&&!S.lead&&Math.random()<.35&&S.cult.lvl<5){S.cult.lvl+=0;addLog('모임에서 연락이 왔다. "왜 안 나오느냐"는 메시지가 쉴 새 없이 이어진다. (멘탈 -2)','ev');S.mental=cl(S.mental-2)}
}
/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('cultrecruit',2,s=>civ(s)&&s.year-2000>=15&&(s.mental<=50||s.social<=35)&&!(s.flags&&s.flags.cultInv)&&!s.cult&&!s.lead,s=>`길에서 환한 얼굴의 사람들이 다가와 "마음이 힘들어 보여요"라며 모임에 오라고 했다. 따뜻한 말투가 오히려 낯설었다.`,{},s=>{s.flags=s.flags||{};s.flags.cultInv=1;s.pending='cultInvite'}),
ES('cultsermon',3,s=>civ(s)&&s.cult&&!s.lead,s=>`모임에서 "새빛 구원회" 사람들이 둥글게 앉아 박수를 치고 내 이름을 불러 주었다. 따뜻하지만 어딘가 연극 같았다. (행복 +2, 멘탈 -1)`,{happy:2,mental:-1}),
ES('quarrel',3,s=>civ(s)&&s.cult&&!s.lead,s=>`가족이 "요즘 모임에 너무 빠져 있다"며 걱정했다. 순간 화가 치밀었지만 돌아서서 마음이 무거워졌다. (멘탈 -3, 인맥 -3)`,{mental:-3,social:-3}),
ES('seminary',3,s=>civ(s)&&clS(s).path==='pastor'&&clS(s).step===1,s=>`신학 강의에서 헬라어 동사 변화에 머리를 싸맸다. 도서관 불이 꺼질 때까지 남아 있었다. (학업 +2, 체력 -1)`,{grade:2,health:-1}),
ES('pulpit',3,s=>civ(s)&&clS(s).path==='pastor'&&clS(s).step>=2,s=>`주일 설교를 마치고 한 성도님이 "오늘 말씀에 위로받았어요"라며 손을 꼭 잡아 주셨다. 이 길을 걷길 잘했다 싶었다. (행복 +4, 멘탈 +3)`,{happy:4,mental:3}),
ES('sad',2,s=>civ(s)&&clS(s).path==='pastor'&&clS(s).step>=3,s=>`성도들 사이 의견 다툼으로 중재에 나섰다. 어느 편도 들 수 없어 마음이 지쳤다. (멘탈 -4, 인맥 +1)`,{mental:-4,social:1}),
ES('tuition',2,s=>civ(s)&&clS(s).path==='pastor'&&clS(s).step===4,s=>`교회 월세와 운영비 걱정에 새벽 기도 중에도 계산기를 두드리게 된다. 개척의 현실은 만만치 않다. (멘탈 -3, -40만원)`,{mental:-3,money:-40}),
ES('zenhall',3,s=>civ(s)&&clS(s).path==='monk',s=>`새벽 3시 예불. 졸음과 싸우며 목탁 소리에 맞춰 절을 올렸다. 108배를 마치니 온몸이 땀에 젖고 마음이 가벼워졌다. (멘탈 +3, 체력 -1)`,{mental:3,health:-1}),
ES('temple',3,s=>civ(s)&&clS(s).path==='monk',s=>`선배 스님과 차를 마시며 "서두르지 마라"는 한마디를 들었다. 그 말이 오래 남았다. (멘탈 +3)`,{mental:3}),
ES('heartfelt',2,s=>civ(s)&&clS(s).path==='monk',s=>`가족이 절을 찾아와 멀리서 나를 바라보다 돌아갔다. 합장으로 인사했지만 가슴 한쪽이 먹먹했다. (멘탈 -2, 행복 +1)`,{mental:-2,happy:1}),
ES('cultsermon',3,s=>civ(s)&&s.lead,s=>`교단 집회에서 신도들이 눈물을 흘리며 나를 바라봤다. 그 눈빛이 존경인지 의존인지 알 수 없어 등이 서늘했다. (멘탈 -2)`,{mental:-2}),
ES('sad',3,s=>civ(s)&&s.lead,s=>`한 신도의 가족이 교단 앞에 찾아와 아이를 돌려 달라고 울었다. 문을 닫는 손이 떨렸다. (멘탈 -5)`,{mental:-5}),
ES('dorm',3,s=>civ(s)&&s.lead,s=>`밤마다 신도들의 얼굴이 떠올라 잠을 이루지 못했다. 이 길이 정말 옳은 걸까. (멘탈 -4, 체력 -2)`,{mental:-4,health:-2},s=>{if(s.lead)s.lead.risk+=2}),
ES('phone',2,s=>civ(s)&&s.lead&&s.lead.followers>=20,s=>`한 언론사에서 교단 취재를 요청해 왔다. 거절했지만 불안이 가시지 않았다. (멘탈 -3)`,{mental:-3},s=>{if(s.lead)s.lead.risk+=6})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
