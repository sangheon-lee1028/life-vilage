/* ===== 수감 생활: 교도소에서도 선택이 있다 =====
 * 모범수가 되는 길(공부·작업·종교·가석방)과 위험한 길(미친 척하기·탈옥 시도)이 있고, 위험한 길은 대개 추가 형량으로 돌아온다.
 * 품행(conduct)이 높으면 가석방이 가능하고, 징벌을 받으면 독방에 갇힌다. 직접적인 폭력 묘사 없이 결과 위주. */
Object.assign(ACT,{prlife:{n:'수감 생활',i:'⛓️',fx:{}}});
Object.assign(SAY_OK,{prlife:['여기서도 할 수 있는 일을 해 보자.']});Object.assign(SAY_NO,{prlife:['지금은 아무것도 못 하겠어…']});
Object.assign(NARR,{prlife:n=>`${ga(n)} 좁은 방에서 하루를 보냈다.`});
KEY.unshift(['prlife',/탈옥|탈출\s*시도|미친\s*(척|짓)|정신\s*이상\s*(인\s*)?척|꾀병|가석방|감형|면회|교도소\s*(생활|공부)/]);
const prz=()=>S.prison;
function prInit(){const p=prz();if(p){if(p.conduct===undefined)p.conduct=50;if(p.hole===undefined)p.hole=0;if(p.added===undefined)p.added=0}return p}
const prPlay=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
function addTerm(n,L,why){const p=prInit();if(!p)return;p.left+=n;p.total+=n;p.added+=n;S.hist.push(`${S.year} ${why}로 형기가 ${n}계절 늘었다`);L(`⚖️ ${why}(으)로 추가 형량이 붙었다. 형기 +${n}계절 (남은 형기 ${p.left}계절)`,'big')}
function punish(seasons,L){const p=prInit();p.hole=Math.max(p.hole,seasons);p.conduct=Math.max(0,p.conduct-18);L(`🔒 징벌로 독방에 갇혔다. ${seasons}계절 동안 활동이 제한된다. (품행 -18)`,'big')}
const prRank=c=>c>=75?'모범':c>=55?'양호':c>=35?'보통':'불량';

/* ---------- 메뉴 ---------- */
const prOnly=()=>S.stage==='prison'?null:'수감 중에만 할 수 있어요';
const prFree=()=>{const p=prInit();return p&&p.hole>0?'독방에 있는 동안은 할 수 없어요':null};
DETAIL.prisonlife={group:true,title:'⛓️ 수감 생활 (품행이 가석방을 좌우해요)',opts:()=>[
 GOX('prlife','📚 교육·자격증 공부','스펙 ↑ · 품행 ↑','study',()=>prOnly()||prFree()),
 GOX('prlife','🔨 작업장 노동','영치금 ↑ · 품행 ↑ · 다칠 수 있어요','work',()=>prOnly()||prFree()),
 GOX('prlife','🙏 종교·상담 모임','멘탈 ↑ · 품행 ↑','faith',()=>prOnly()||prFree()),
 GOX('prlife','🏃 운동장에서 운동','체력 ↑','sport',()=>prOnly()||prFree()),
 GOX('prlife','🤝 수감자들과 어울리기','누구와 어울리느냐에 따라 달라요','friend',()=>prOnly()||prFree()),
 GOX('prlife','✉️ 편지·면회','가족과 이어져요 · 슬픈 소식이 올 수도 있어요','letter',()=>prOnly()),
 GOX('prlife','📜 가석방·감형 신청','품행이 좋고 형기를 절반 채워야 해요','parole',()=>{const p=prInit();if(!p)return '수감 중에만';if(p.hole>0)return '독방 중에는 신청할 수 없어요';if(p.total-p.left<p.total/2)return '형기의 절반을 채워야 해요';if(p.conduct<55)return '품행이 더 좋아야 해요 (55 이상)';return null}),
 GOX('prlife','🧘 조용히 지낸다','멘탈 조금 ↑','quiet',()=>prOnly())]};
DETAIL.prisonrisk={group:true,title:'🚨 위험한 선택 (추가 형량이 따라와요)',opts:()=>[
 GOX('prlife','🎭 미친 척하기 (정신이상 연기)','통할 수도 있지만 들키면 징벌과 추가 형량','feign',()=>prOnly()||prFree()),
 GOX('prlife','🚪 탈옥 시도','거의 실패해요 · 독방과 큰 추가 형량','escape',()=>prOnly()||prFree())]};

function prReadLetter(){
  const bad=S.partner&&Math.random()<.25;prPlay('pr_letter');
  if(bad){S.partner=false;applyFx({mental:-8,happy:-6});return '✉️ 기다리던 편지가 왔다. "더는 기다릴 수 없을 것 같아"라는 한 줄에 눈앞이 흐려졌다. (멘탈 -8, 행복 -6, 이별)'}
  applyFx({happy:4,mental:3});(S.kidsList||[]).forEach(k=>k.bond=Math.min(100,(k.bond||40)+4));
  return '✉️ 가족의 편지가 왔다. 서툰 글씨의 안부와 "밥 잘 먹고 있어?"라는 한 줄을 몇 번이나 다시 읽었다. (행복 +4, 멘탈 +3)'}
/* ---------- 실행 ---------- */
function prisonAction(a,L,n){
  if(a!=='prlife')return;
  let id=S.lastDetailId;S.lastDetailId=null;
  const p=prInit();if(!p||S.stage!=='prison'){L('지금은 수감 중이 아니다.','');return}
  if(!id){const t=S.cmdText||'';id=/탈옥|탈출/.test(t)?'escape':/미친|정신|꾀병/.test(t)?'feign':/가석방|감형/.test(t)?'parole':/편지|면회/.test(t)?'letter':/작업|노동/.test(t)?'work':/종교|상담/.test(t)?'faith':/운동/.test(t)?'sport':'study'}
  if(p.hole>0&&!['quiet','letter'].includes(id)){L('독방에 있는 동안은 할 수 없다. 조용히 시간이 가기를 기다린다.','ev');prPlay('pr_hole');return}
  const c=v=>{p.conduct=Math.max(0,Math.min(100,p.conduct+v))};
  if(id==='study'){c(4);applyFx({spec:3,mental:1});L('📚 교도소 교육 과정에서 검정고시·자격증 공부를 했다. 책장 넘기는 소리가 철문 소리보다 크게 들렸다. (스펙 +3, 품행 +4)','big');prPlay('pr_study')}
  else if(id==='work'){c(3);const w=ri(12,30);S.money+=w;applyFx({health:-1});if(Math.random()<.1){applyFx({health:-4});L(`🔨 작업장 일을 하다 손을 다쳤다. 의무실에서 붕대를 감았다. (체력 -4, +${w}만원, 품행 +3)`,'big')}else L(`🔨 작업장에서 하루 종일 일하고 영치금을 조금 모았다. 몸은 고되지만 시간이 빨리 갔다. (+${w}만원, 품행 +3)`,'big');prPlay('pr_work')}
  else if(id==='faith'){c(2);applyFx({mental:4});L('🙏 종교·상담 모임에 앉아 처음으로 속마음을 조금 꺼냈다. 같은 방에서 우는 사람이 나만은 아니라는 사실이 위안이 됐다. (멘탈 +4, 품행 +2)','big');prPlay('pr_chapel')}
  else if(id==='sport'){applyFx({health:3,mental:1});L('🏃 운동장을 몇 바퀴 돌았다. 철조망 너머 하늘이 평소보다 넓어 보였다. (체력 +3, 멘탈 +1)','big');prPlay('pr_run')}
  else if(id==='quiet'){applyFx({mental:1});L('🧘 좁은 방 안에서 아무 말 없이 앉아 시간을 보냈다. 천장의 얼룩만 세었다. (멘탈 +1)','ev');prPlay('pr_cell')}
  else if(id==='friend'){S.pending='pr_friend';L('🤝 운동 시간에 말을 걸어오는 사람들이 있다. 누구와 어울릴까?','ev')}
  else if(id==='letter'){S.pending='pr_letter';L('✉️ 편지지를 꺼냈다. 이번에는 무엇을 할까?','ev')}
  else if(id==='letter_old'){L(prReadLetter(),'big')}
  else if(id==='parole'){
    const pr=Math.min(.8,p.conduct/120);
    if(Math.random()<pr){const cut=Math.min(p.left-1,ri(2,4));p.left=Math.max(1,p.left-cut);applyFx({happy:8,mental:5});S.hist.push(`${S.year} 가석방 심사를 통과했다`);L(`📜 가석방 심사 위원회가 "품행이 좋다"고 평가했다. 형기가 ${cut}계절 줄었다. (남은 형기 ${p.left}계절, 행복 +8, 멘탈 +5)`,'big')}
    else{c(-5);applyFx({mental:-4});L('📜 가석방은 이번에는 받아들여지지 않았다. "조금 더 지켜보자"는 말만 남았다. (품행 -5, 멘탈 -4)','big')}
    prPlay('pr_hearing')}
  else if(id==='feign'||id==='escape'){S.pending=id==='feign'?'pr_feign':'pr_escape';L(id==='feign'?'🎭 정신이상인 척해 이곳에서 벗어날 수 있을까 하는 생각이 든다. 어떻게 할까?':'🚪 이곳을 벗어날 수 있을까 하는 생각이 머리를 떠나지 않는다. 어떻게 할까?','ev')}
}
/* ---------- 선택창 ---------- */
CH.pr_letter={title:'✉️ 편지·면회',text:()=>'가족에게 닿을 수 있는 길이 둘 있다. 종이 한 장, 그리고 유리창 너머 15분.',opts:[
 {id:'write',label:'✍️ 편지 쓰기',desc:'속마음을 적어요 · 멘탈 ↑ · 답장이 올 수도'},
 {id:'visit',label:'🪟 면회 신청',desc:'유리 너머 얼굴을 봐요 · 행복 ↑ · 슬픈 소식도 있어요'},
 {id:'wait',label:'📬 온 편지 읽기',desc:'기다리던 소식 · 좋을지 나쁠지 몰라요'}]};
APPLY.pr_letter={
 write:()=>{const p=prInit()||{conduct:0};applyFx({mental:3,happy:1});p.conduct=Math.min(100,p.conduct+1);prPlay('pr_letter');if(Math.random()<.5){applyFx({happy:2});return '✍️ 밤늦게까지 편지를 썼다. 쓰다 지우다를 반복하다 "잘 지내고 있어"라는 거짓말만 남겼다. 며칠 뒤 짧은 답장이 왔다. (멘탈 +3, 행복 +3)'}return '✍️ 하고 싶은 말을 꾹꾹 눌러 썼다. 부치고 나니 마음이 조금 가벼워졌다. (멘탈 +3, 행복 +1)'},
 visit:()=>{prPlay('pr_visit');
if(Math.random()<.18){applyFx({mental:-6,happy:-3});return '🪟 면회실 유리 너머에서 어머니는 말없이 눈가만 훔쳤다. "다음엔 건강하게 보자"라는 말에 15분이 순식간에 지나갔다. (멘탈 -6, 행복 -3)'}
  applyFx({happy:5,mental:4});(S.kidsList||[]).forEach(k=>k.bond=Math.min(100,(k.bond||40)+5));return '🪟 수화기를 들자 유리 너머로 가족의 얼굴이 보였다. 서로 손바닥을 유리에 마주 댔다. 15분은 너무 짧았다. (행복 +5, 멘탈 +4)'},
 wait:()=>prReadLetter()
};
CH.pr_friend={title:'🤝 누구와 어울릴까',text:()=>'운동장 구석에서 세 부류가 눈에 들어온다.',opts:[
 {id:'old',label:'📖 늘 책을 읽는 노인 수감자',desc:'배울 게 많아요 · 품행 ↑ · 스펙 ↑'},
 {id:'gang',label:'💪 목소리 큰 무리',desc:'든든하지만 품행이 떨어지고 일탈 ↑'},
 {id:'alone',label:'🙂 혼자 지낸다',desc:'외롭지만 문제가 없어요'}]};
APPLY.pr_friend={
 old:()=>{const p=prInit();p.conduct=Math.min(100,p.conduct+4);applyFx({spec:2,social:2,mental:2});prPlay('pr_old');return '📖 "여기서도 책은 읽을 수 있어." 노인은 낡은 문고본을 건넸다. 같은 이야기를 몇 번이나 읽으며 서로 다른 감상을 나눴다. (품행 +4, 스펙 +2, 인맥 +2, 멘탈 +2)'},
 gang:()=>{const p=prInit();p.conduct=Math.max(0,p.conduct-8);S.delinq=cl((S.delinq||0)+8);applyFx({social:3,mental:-2});prPlay('pr_gang');return '💪 무리에 끼니 눈치 볼 일이 줄었다. 그러나 곧 "다음에는 네가 해 줘야지"라는 말이 따라왔다. (품행 -8, 일탈 지수 +8, 인맥 +3)'},
 alone:()=>{applyFx({mental:1});prPlay('pr_alone');return '🙂 구석 벤치에 혼자 앉아 철조망 너머 하늘만 봤다. 아무 일도 없었다. (멘탈 +1)'}
};
CH.pr_feign={title:'🎭 어떻게 연기할까',text:()=>'꾀병은 들통나기 쉽다. 들키면 징벌과 추가 형량이 따른다.',opts:[
 {id:'voice',label:'👂 환청이 들리는 척한다',desc:'정신 감정을 받아요 · 들키면 큰 대가'},
 {id:'noise',label:'🧼 이상한 행동으로 소란을 피운다',desc:'눈에 띄어요 · 징벌 위험 ↑'},
 {id:'silent',label:'😶 말을 하지 않는다',desc:'조용히 버텨요 · 들키기 어렵지만 마음이 상해요'},
 {id:'stop',label:'🚪 그만둔다',desc:'다른 길을 찾아요'}]};
APPLY.pr_feign={
 voice:()=>feignResult(.18,'환청이 들리는 척했다. "벽 너머에서 누가 속삭인다"고 말하자 교도관이 수첩에 무언가를 적었다.',4),
 noise:()=>feignResult(.1,'식판을 엎고 알아들을 수 없는 노래를 부르며 복도를 돌아다녔다.',5),
 silent:()=>feignResult(.22,'며칠째 한마디도 하지 않았다. 식사도 반만 먹었다.',3),
 stop:()=>{applyFx({mental:1});prPlay('pr_cell');return '🚪 생각을 접었다. 연기는 생각보다 힘든 일이라는 걸 알았다. (멘탈 +1)'}
};
function feignResult(pOK,txt,pen){
  const p=prInit(),L=addLog;
  if(Math.random()<pOK){prPlay('pr_ward');p.conduct=Math.max(0,p.conduct-10);applyFx({health:2,mental:-6});S.hist.push(`${S.year} 정신 감정으로 치료 병동에 옮겨졌다`);return `🎭 ${txt} 정신 감정 끝에 "치료가 필요하다"는 소견이 나왔고 치료 병동으로 옮겨졌다. 노동은 면제됐지만 연기가 길어질수록 어디까지가 연기인지 흐려졌다. (품행 -10, 체력 +2, 멘탈 -6)`}
  prPlay('pr_hole');punish(1,L);addTerm(pen,L,'교도관 업무 방해와 허위 행동');applyFx({mental:-6});
  return `🎭 ${txt} 하지만 의사는 몇 번의 면담 끝에 "꾀병"이라고 판단했다. 징벌이 내려졌다. (멘탈 -6)`;
}
CH.pr_escape={title:'🚪 어떻게 시도할까',text:()=>'성공하는 사람은 거의 없다. 실패하면 독방과 추가 형량이 붙는다.',opts:[
 {id:'work',label:'🔨 작업 중 틈을 노린다',desc:'혼자 · 곧 붙잡히기 쉬워요'},
 {id:'plot',label:'🤝 동료와 함께 모의한다',desc:'동료의 배신이 변수예요 · 가중처벌'},
 {id:'medical',label:'🏥 외부 진료 이송 중 도주를 노린다',desc:'가장 큰 추가 형량'},
 {id:'stop',label:'✋ 생각을 접는다',desc:'남은 형기를 견뎌요'}]};
APPLY.pr_escape={
 work:()=>escapeResult('작업장 구석에서 담 쪽으로 몸을 숨겼다.',3,.06),
 plot:()=>escapeResult('동료들과 몰래 계획을 세웠다. 그러나 한 사람이 교도관에게 이를 알렸다.',6,.0),
 medical:()=>escapeResult('외부 병원으로 이송되던 중 도주를 시도했다.',8,.05),
 stop:()=>{applyFx({mental:2});prPlay('pr_cell');return '✋ 철창 밖 하늘을 보며 생각을 접었다. 남은 시간을 세는 일이 조금 덜 무겁게 느껴졌다. (멘탈 +2)'}
};
function escapeResult(txt,pen,luck){
  const p=prInit(),L=addLog;prPlay('pr_escape');
  addLog(`🚨 ${txt} 곧 경보가 울렸고 교도관들이 달려왔다. 잡히는 데는 오래 걸리지 않았다.`,'big');
  punish(2,L);addTerm(pen+ri(0,2),L,'도주 미수');applyFx({mental:-8,health:-3,happy:-6});S.felony=true;
  return '🚪 철문이 다시 닫히던 소리가 오래 귓가에 남았다. 아무것도 얻지 못한 채 시간만 늘어났다. (멘탈 -8, 체력 -3, 행복 -6)';
}
/* 시간: 독방 줄이기, 품행은 평소엔 조금씩 올라간다 */
function prisonUpkeep(){
  if(S.stage!=='prison'||!S.prison)return;
  const p=prInit();if(p.hole>0)p.hole--;
  if(p.conduct<70&&Math.random()<.5)p.conduct=Math.min(100,p.conduct+1);
}
