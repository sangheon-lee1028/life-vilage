/* ===== 성직 루트: 목사 · 승려 / 사이비 모임과 교주 루트 =====
 * 종교(25-religion.js)를 열심히 다니면 목사(개신교)·승려(불교) 루트가 열린다. 천주교 사제 루트는 아직 없다.
 * 사이비는 가상의 '새빛 구원회'만 쓰며 실제 종교·단체와 무관하다. 사이비는 신도와 가족의 삶을 무너뜨리는 해로운 것으로 그리고,
 * 위험 신호·탈퇴 선택·대가(체포·재판)를 함께 보여 준다. 교주 루트는 '어두운 길'의 하나다. 장면은 84-scenes-clergy.js. */
Object.assign(ACT,{});
Object.assign(NARR,{});

const PCOLD={cult:'새빛 구원회'};
const clS=s=>{s.cl=s.cl||{path:null,step:0,t:0,cap:0};return s.cl};
const setJob=(s,tier,title,pay)=>{s.job={tier,pay,title};s.stage='job';s.stageT=0};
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
/* ---------- 성직 루트 패널 ---------- */
const faithOK=(f,n)=>()=>S.faith===f&&S.rel&&(S.rel[f]||0)>=n?null:`${FAITH[f].n}를 ${n}번 이상 열심히 다녀야 해요`;
const needStep=(p,st,t)=>()=>{const c=clS(S);return c.path===p&&c.step===st?((c.t||0)>=(t||0)?null:`${t}계절 더 필요해요 (${c.t||0}/${t})`):'이전 단계를 먼저 거쳐요'};

/* ---------- 실행 ---------- */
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
