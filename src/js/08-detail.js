/* ===== 세부 선택: 행동 버튼을 누르면 "어디로?·무슨 알바?" 처럼 구체적으로 고른다 =====
 * DETAIL[행동] = { title, opts: ()=>[{id,label,desc,kw,lock,fx,text,sc,after,builtin}] }
 *  - builtin:true  여행(DEST)·운동(SPORTS)은 기존 로직이 처리한다(10-events.js tick).
 *  - 그 외는 text(대사)·fx(추가 효과)·sc(장면)를 tick 이 적용한다. 장면은 73-scenes-detail.js.
 *  - kw: 말로 명령할 때(예: "편의점 알바해") 세부를 알아듣는 단어.
 * 세부 없이 시킨 행동·자율 행동도 가능한 세부 중 하나가 무작위로 걸려서 장면이 다양해진다. */
const fxLine=f=>{const N={grade:'학업',health:'체력',mental:'멘탈',social:'인맥',happy:'행복',spec:'스펙',money:'돈'};return Object.keys(f).filter(k=>f[k]).map(k=>`${N[k]} ${f[k]>0?'+':''}${f[k]}`).join(', ')};
const minorNow=()=>!(S.year-2000>=19)&&S.family!=='rich';
const DETAIL={
 travel:{title:'✈️ 어디로 여행 갈까요?',builtin:true,opts:()=>Object.keys(DEST).map(k=>{const d=DEST[k];return{id:k,builtin:true,label:`${DFLAG[k]} ${d.n}`,desc:k==='kr'?`가볍게 · 약 ${d.cost}만원`:`약 ${d.cost}만원${S.money<d.cost?' · 돈이 모자라면 빚을 져요':''}${minorNow()?' · 어리면 가족 여행':''}`}})},
 exercise:{title:'🏃 어떤 운동을 할까요?',builtin:true,opts:()=>Object.keys(SPORTS).map(k=>({id:k,builtin:true,label:`${SPORTS[k].ico} ${SPORTS[k].n}`,desc:fxLine(SPORTS[k].fx)}))},
 parttime:{title:'💼 무슨 알바를 할까요?',opts:()=>[
  {id:'conv',label:'🏪 편의점',desc:'무난하고 안정적',kw:/편의점/,fx:{social:1},sc:'convstore',text:n=>`${ga(n)} 편의점 계산대를 지키며 야간 근무를 했다. 손님이 뜸한 새벽엔 진열대를 정리했다.`},
  {id:'cafe',label:'☕ 카페',desc:'돈 조금 더, 인맥 +',kw:/카페\s*알바|바리스타|카페에서\s*일/,fx:{money:20,social:2,happy:1},sc:'cafejob',text:n=>`${ga(n)} 카페에서 라떼 아트를 연습하며 주문을 받았다. 단골이 생겼다.`},
  {id:'serve',label:'🍲 식당 서빙',desc:'바쁘지만 팁이 쏠쏠',kw:/식당|서빙|홀\s*알바|음식점/,fx:{money:30,health:-2,social:1},sc:'serving',text:n=>`${ga(n)} 점심 피크타임에 쟁반을 들고 홀을 누볐다. 발이 퉁퉁 부었다.`},
  {id:'delivery',label:'🛵 배달',desc:'돈 많이, 체력 -',kw:/배달/,fx:{money:70,health:-3},sc:'delivery',text:n=>`${ga(n)} 배달 가방을 메고 골목골목을 달렸다. 비 오는 날엔 주문이 폭주했다.`},
  {id:'warehouse',label:'📦 택배 상하차',desc:'돈 많이, 체력 --',kw:/택배|상하차|물류/,fx:{money:110,health:-4,mental:-1},sc:'warehouse',text:n=>`${ga(n)} 물류센터에서 밤새 박스를 날랐다. 몸은 천근만근이지만 일당이 두둑하다.`},
  {id:'tutor',label:'📘 과외·학원 조교',desc:'돈 +, 학업 + (학업 60 이상)',kw:/과외|조교|학원\s*알바/,lock:s=>s.grade<60?'학업 60 이상 필요':null,fx:{money:90,grade:2,spec:1,health:2},sc:'tutor',text:n=>`${ga(n)} 아이에게 문제 풀이를 가르쳤다. 설명하다 보니 내 공부도 됐다.`},
  {id:'pcjob',label:'🖥️ PC방',desc:'한가해서 게임도 구경',kw:/피시방\s*알바|PC방\s*알바|pc방\s*알바/i,fx:{happy:2,grade:-1},sc:'pcjob',text:n=>`${ga(n)} PC방 카운터에서 라면을 끓여 주며 밤을 지켰다. 손님 게임 구경이 쏠쏠했다.`}]},
 study:{title:'📚 무엇을 공부할까요?',opts:()=>[
  {id:'kor',sc:'studykor',label:'📖 국어·독서',desc:'멘탈 +',kw:/국어|독서|책/,fx:{mental:2},text:n=>`${ga(n)} 지문을 꼼꼼히 읽으며 국어와 독서에 집중했다.`},
  {id:'math',sc:'studymath',label:'➗ 수학',desc:'학업 +, 멘탈 -',kw:/수학|미적|문제\s*풀/,fx:{grade:1,mental:-1},text:n=>`${ga(n)} 수학 문제집을 붙잡고 씨름했다. 한 문제에 삼십 분이 걸렸다.`},
  {id:'eng',sc:'studyeng',label:'🔤 영어',desc:'스펙 +',kw:/영어|토익|단어/,fx:{spec:1},text:n=>`${ga(n)} 영어 단어를 외우고 리스닝을 반복했다.`},
  {id:'sci',sc:'studysci',label:'🔬 과학·탐구',desc:'스펙 +',kw:/과학|물리|화학|생물|탐구/,fx:{spec:1},text:n=>`${ga(n)} 과학 실험 노트를 정리하며 개념을 되짚었다.`},
  {id:'soc',sc:'studysoc',label:'🌏 사회·역사',desc:'균형 있게',kw:/사회|역사|한국사/,fx:{mental:1},text:n=>`${ga(n)} 연표를 만들며 사회와 역사를 공부했다.`},
  {id:'code',sc:'studycode',label:'💻 코딩·자격증',desc:'스펙 ++, 학업 -',kw:/코딩|자격증|프로그래밍/,fx:{spec:2,grade:-2},text:n=>`${ga(n)} 코딩 연습과 자격증 공부에 빠졌다. 결과물이 눈에 보여 뿌듯하다.`}]},
 hangout:{title:'🍻 친구들과 뭘 할까요?',opts:()=>[
  {id:'pcroom',label:'🖥️ PC방',desc:'게임 + 라면',kw:/피시방|PC방|pc방|피씨방/i,fx:{happy:2,health:-1,grade:-1},sc:'pcroom',text:n=>`${ga(n)} 친구들과 PC방에서 팀 게임을 했다. 라면 국물까지 마셨다.`},
  {id:'bowling',label:'🎳 볼링',desc:'웃음 +, 인맥 +',kw:/볼링/,fx:{happy:2,social:1,money:-10},sc:'bowling',text:n=>`${ga(n)} 친구들과 볼링장에 갔다. 거터가 나도 서로 놀리며 웃었다.`},
  {id:'karaoke',label:'🎤 노래방',desc:'멘탈 +',kw:/노래방|코노/,fx:{mental:3,happy:2,money:-5},sc:'karaoke',text:n=>`${ga(n)} 코인노래방에서 목이 쉬도록 불렀다.`},
  {id:'hangang',label:'🍗 한강 치킨',desc:'여유롭게',kw:/한강|치킨|소풍|피크닉/,fx:{mental:2,happy:2,money:-5},sc:'hangang',text:n=>`${ga(n)} 한강 잔디밭에서 치킨을 뜯으며 수다를 떨었다.`},
  {id:'photo',label:'📸 인생네컷·구경',desc:'추억 쌓기',kw:/인생네컷|사진|쇼핑|구경/,fx:{happy:2,social:1,money:-5},sc:'photobooth',text:n=>`${ga(n)} 친구들과 인생네컷을 찍고 거리를 구경했다. 표정이 하나같이 이상하다.`},
  {id:'amuse',act:true,label:'🎢 놀이공원',desc:'행복 ++, 인맥 +',lock:()=>invalid('amuse')},
  {id:'pool',act:true,label:'🏖️ 수영장·워터파크',desc:'행복 +, 체력 +',lock:()=>invalid('pool')},
  {id:'homeparty',label:'🏠 집에 초대하기',desc:'집들이·치맥·수다',kw:/집에\s*초대|집들이|우리\s*집|집에서\s*놀|홈파티/,fx:{social:3,happy:3,mental:2,money:-8},sc:'homeparty',text:n=>`${ga(n)} 친구들을 집에 초대했다. 피자와 치킨을 시켜 놓고 밤새 수다를 떨었다.`},
  {id:'bff',label:'🤝 절친과 놀기',desc:'옥상에서 과자 나눠 먹기',kw:/절친|베프/,lock:s=>s.bff?null:'절친이 생기면 열려요',fx:{happy:4,mental:3,social:1,money:-3},sc:'bffhang',text:n=>`${ga(n)} 절친과 옥상 벤치에 나란히 앉아 과자를 나눠 먹으며 별것 아닌 얘기로 한참 웃었다.`},
  {id:'boardgame',label:'🎲 보드게임 카페',desc:'머리 쓰며 놀기',kw:/보드게임|방탈출/,fx:{social:2,happy:1,money:-10},sc:'boardgame',text:n=>`${ga(n)} 보드게임 카페에서 우정이 깨질 뻔한 승부를 펼쳤다.`}]},
 rest:{title:'🛌 어떻게 쉴까요?',opts:()=>[
  {id:'sleep',label:'😴 푹 자기',desc:'체력 +',kw:/잠|낮잠|자라/,fx:{health:2},text:n=>bagPick('d_sleep',[`${ga(n)} 알람을 끄고 오후까지 푹 잤다.`,`${eun(n)} 점심 냄새에 겨우 눈을 떴다.`,`${ga(n)} 커튼을 치고 꿈도 없이 잤다.`,`${eun(n)} 낮잠 한 번에 밀린 피로를 다 풀었다.`,`${ga(n)} 이불을 돌돌 말고 늦잠을 즐겼다.`,`${eun(n)} 일찍 누워 열두 시간을 내리 잤다.`])},
  {id:'walk',label:'🌳 산책',desc:'멘탈 +',kw:/산책|바람/,fx:{mental:2,health:1},sc:'parkwalk',text:n=>bagPick('d_walk',[`${ga(n)} 이어폰을 끼고 동네 공원을 천천히 걸었다.`,`${eun(n)} 해 질 무렵 골목을 따라 한참 걸었다.`,`${ga(n)} 공원 벤치에 앉아 사람 구경을 했다.`,`${eun(n)} 낯선 길로 돌아오며 새 빵집을 발견했다.`,`${ga(n)} 나뭇잎 밟는 소리를 들으며 걸었다.`,`${eun(n)} 복잡한 생각이 걸음마다 조금씩 가라앉았다.`])},
  {id:'drama',label:'📺 드라마 정주행',desc:'행복 +',kw:/드라마|넷플|정주행|영화/,fx:{happy:3,health:-1},sc:'drama',text:n=>bagPick('d_drama',[`${ga(n)} 이불 속에서 간식과 함께 드라마를 정주행했다.`,`${eun(n)} 다음 화 예고에 낚여 새벽까지 봤다.`,`${ga(n)} 영화 한 편을 보고 눈이 퉁퉁 부었다.`,`${eun(n)} 옛날 예능을 보며 배를 잡고 웃었다.`,`${ga(n)} 결말이 궁금해 밥도 화면 앞에서 먹었다.`,`${eun(n)} 좋아하는 장면을 세 번이나 돌려 봤다.`])}]},
 date:{title:'💕 어디서 데이트할까요?',opts:()=>[
  {id:'cinema',label:'🎬 영화관',desc:'둘이 팝콘 나눠 먹기',kw:/영화/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datecinema',fx:{happy:1,money:-5},text:n=>`${ga(n)} 연인과 영화관에서 손을 잡고 영화를 봤다.`},
  {id:'cafe',label:'☕ 카페',desc:'수다 떨기',kw:/카페/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datecafe',fx:{mental:1},text:n=>`${ga(n)} 연인과 카페에서 시간 가는 줄 모르고 이야기했다.`},
  {id:'river',label:'🌇 강변 산책',desc:'노을 보며 걷기',kw:/강변|산책|한강/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'dateriver',fx:{mental:2,money:5},text:n=>`${ga(n)} 연인과 노을 진 강변을 나란히 걸었다.`},
  {id:'dinner',label:'🍽️ 분위기 있는 레스토랑',desc:'촛불 아래 저녁',kw:/레스토랑|저녁|양식/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'daterestaurant',fx:{happy:3,money:-15},text:n=>`${ga(n)} 연인과 촛불이 켜진 레스토랑에서 마주 앉아 저녁을 먹었다.`},
  {id:'gallery',label:'🎨 미술관 전시',desc:'그림 앞을 나란히',kw:/미술관|전시|갤러리/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'dategallery',fx:{mental:3,happy:2,money:-8},text:n=>`${ga(n)} 연인과 미술관에서 그림 앞을 천천히 걸으며 서로의 취향을 알아 갔다.`},
  {id:'picnic',label:'🌸 공원 피크닉',desc:'돗자리 펴고 도시락',kw:/피크닉|돗자리|도시락/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datepicnic',fx:{mental:3,happy:3,money:-5},text:n=>`${ga(n)} 연인과 돗자리를 펴고 직접 싼 도시락을 나눠 먹었다. 벚꽃잎이 도시락 위로 떨어졌다.`},
  {id:'tower',label:'🌃 야경 전망대',desc:'반짝이는 도시 보기',kw:/야경|전망대|별/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datetower',fx:{happy:4,mental:2,money:-8},text:n=>`${ga(n)} 연인과 전망대에 올라 반짝이는 도시의 불빛을 한참 내려다봤다.`},
  {id:'bookcafe',label:'📚 북카페',desc:'조용히 책 읽기',kw:/북카페|책방|서점/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datebook',fx:{mental:3,grade:1,money:-5},text:n=>`${ga(n)} 연인과 북카페에서 각자 책을 펴 놓고 가끔 눈이 마주쳐 웃었다.`},
  {id:'event',label:'🎂 기념일 이벤트',desc:'특별한 하루',kw:/기념일|이벤트|케이크/,lock:s=>s.partner?null:'연인이 있어야 해요',sc:'anniversary',fx:{happy:3,money:-10},text:n=>`${ga(n)} 연인에게 서툰 솜씨로 기념일을 챙겨 주었다.`}]},
 jobprep:{title:'📝 무엇으로 스펙을 쌓을까요?',opts:()=>[
  {id:'toeic',sc:'prepexam',label:'🔤 어학·시험',desc:'스펙 +',kw:/토익|어학|영어\s*시험/,fx:{spec:1},text:n=>`${ga(n)} 어학 점수를 올리려 모의고사를 풀었다.`},
  {id:'cert',sc:'prepcert',label:'📜 자격증',desc:'스펙 ++',kw:/자격증/,fx:{spec:2,grade:-1},text:n=>`${ga(n)} 자격증 기출문제를 반복해서 풀었다.`},
  {id:'contest',sc:'prepcontest',label:'🏆 공모전·대회',desc:'인맥 +, 스펙 +',kw:/공모전|대회/,fx:{social:2,spec:1},text:n=>`${ga(n)} 공모전 팀을 꾸려 밤새 기획서를 썼다.`},
  {id:'intern',sc:'prepintern',label:'🪪 대외활동·인턴',desc:'돈 +, 스펙 +',kw:/인턴|대외활동|서포터즈/,fx:{money:20,social:1,spec:1},text:n=>`${ga(n)} 대외활동에 참여해 현장 경험을 쌓았다.`},
  {id:'portfolio',sc:'prepportfolio',label:'💼 포트폴리오',desc:'결과물 만들기',kw:/포트폴리오|프로젝트/,fx:{spec:2,mental:-1},text:n=>`${ga(n)} 포트폴리오를 한 장 한 장 다듬었다.`}]},
 game:{title:'🎮 어떤 게임을 할까요?',opts:()=>[
  {id:'pc',sc:'gamepc',label:'🖥️ PC 게임',desc:'랭크 도전',kw:/롤|pc\s*게임|랭크|피씨/i,fx:{happy:1},text:n=>`${ga(n)} 랭크 게임을 돌리다 해가 뜨는 걸 봤다.`},
  {id:'mobile',sc:'gamemobile',label:'📱 모바일 게임',desc:'틈틈이 가볍게',kw:/모바일|폰\s*게임/,fx:{mental:1,grade:1,health:1},text:n=>`${ga(n)} 침대에 누워 모바일 게임을 가볍게 즐겼다.`},
  {id:'console',sc:'gameconsole',label:'🕹️ 콘솔 게임',desc:'몰입해서',kw:/콘솔|스위치|플스/,fx:{happy:2,money:-5},text:n=>`${ga(n)} 콘솔 게임에 푹 빠져 엔딩을 봤다.`},
  {id:'stream',sc:'gamestream',label:'📺 방송·영상',desc:'구경하며 쉬기',kw:/유튜브|영상|방송|스트리밍/,fx:{mental:2,grade:1},text:n=>`${ga(n)} 유튜브 게임 영상을 보며 낄낄 웃었다.`}]}
};
/* 그룹 패널: 항목 하나가 곧 하나의 행동(act). 못 하는 행동은 invalid() 사유가 🔒로 뜬다. */
const GOPT=(act,label,desc)=>({id:act,act:true,label,desc,lock:()=>invalid(act)});
DETAIL.love={group:true,title:'💞 누구를 만날까요?',opts:()=>[GOPT('confess','💘 고백하기','마음을 전해요. 성공할지는 몰라요'),GOPT('blind','💝 소개팅','연인을 만날 기회 (19세~)'),GOPT('gwating','🎓 과팅','대학생 전용 단체 소개'),GOPT('club','🪩 클럽','행복·인맥 ↑, 체력 ↓ (19세~)'),GOPT('hunting','🍻 헌팅포차','새 인연을 찾아요 (19세~)'),GOPT('marry','💍 결혼하기','연인이 있고 18세 이상')]};
DETAIL.dark={group:true,title:'🕶️ 일탈 (결과가 따라와요)',opts:()=>[GOPT('smoke','🚬 흡연','건강이 나빠져요'),GOPT('drink','🍺 음주','학업·건강 ↓'),GOPT('bully','😠 괴롭히기','학교·군대에서'),GOPT('hit','👊 때리기','학교·군대에서')]};
const DFLAG={kr:'🇰🇷',jp:'🇯🇵',cn:'🇨🇳',eu:'🇪🇺',eg:'🇪🇬',us:'🇺🇸',ru:'🇷🇺',br:'🇧🇷',au:'🇦🇺'};
const detailLocked=a=>(a==='parttime'&&S.stage==='job')||(S.stage==='army'&&!['study','exercise','rest','jobprep'].includes(a));
const hasDetail=a=>!!DETAIL[a]&&!detailLocked(a);
function detailFromText(a,text){if(!hasDetail(a))return null;const o=DETAIL[a].opts().find(o=>!o.act&&o.kw&&o.kw.test(text));return o?o.id:null}
function detailLabel(a,id){const o=DETAIL[a]&&DETAIL[a].opts().find(o=>o.id===id);return o?o.label.replace(/^\S+\s/,''):id}
/* tick 이 호출: 이번 턴에 적용할 세부(없으면 가능한 것 중 무작위). builtin(여행·운동)은 null. */
function pickDetailOpt(a){
  const d=S.nextDetail;S.nextDetail=null;S.lastDetailId=d&&d.a===a?d.id:null;
  if(!DETAIL[a]||DETAIL[a].builtin||detailLocked(a))return null;
  const opts=DETAIL[a].opts();
  if(d&&d.a===a){const o=opts.find(o=>o.id===d.id);if(o&&!(o.lock&&o.lock(S)))return o}
  const ok=opts.filter(o=>!o.act&&!(o.lock&&o.lock(S)));
  if(a==='date'&&!S.partner)return null;
  return ok.length?pick(ok):null;
}
/* ---- 선택 패널 ---- */
function openPicker(a){
  if(!S||S.over)return;
  if(S.power<1)return toast('신력이 부족해요. 한 달 지켜보면 회복돼요.');
  const D=DETAIL[a];
  if(!D.group){const bad=invalid(a);if(bad){S.speech=bad;toast('지금은 할 수 없어요: '+bad+' (신력 소모 없음)');return render()}}
  const el=$('pick'),opts=D.opts();
  el.innerHTML=`<div class="pbox"><div class="ptitle"><b>${D.title}</b><button class="pclose" data-x="1" aria-label="닫기">✕</button></div>${D.group?'':''}<div class="pgrid">${opts.map((o,i)=>{const why=o.lock?o.lock(S):null;return `<button class="popt" data-i="${i}" ${why?'disabled':''}><b>${o.label}</b><span>${why?'🔒 '+why:o.desc}</span></button>`}).join('')}</div>${D.group?'':'<button class="pany" data-any="1">🎲 알아서 정해줘</button>'}</div>`;
  el.hidden=false;
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.x){el.hidden=true;return}
    let id=null,label=ACT[a]?ACT[a].n+'해':D.title,act=a;
    if(b.dataset.i!==undefined){const o=opts[+b.dataset.i];if(o.act){act=o.actId||o.id;id=o.detail||null;label=o.label.replace(/^\S+\s/,'')}else{id=o.id;label=`${o.label.replace(/^\S+\s/,'')} ${ACT[a].n}`}}
    el.hidden=true;
    issue({action:act},label,id);
  };
  try{el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}

/* ---- 행동 버튼 영역: 묶음별로 보여 준다 ---- */
/* 지금 상황에 맞을 때만 나오는 버튼: 연애 중=이별, 결혼=파혼·이혼, 직장=퇴사·이직, 성인=독립, 대학생=유학·편입 */
function ctxBtns(){
  const out=[],st=S.stage,live=!['army','prison'].includes(st);if(!live)return '';
  if(S.partner&&!S.married)out.push('<button data-a="breakup" class="qc">💔 이별</button>');
  if(S.married)out.push('<button data-a="divorce" class="qc">💔 파혼·이혼</button>');
  if(S.married&&S.year-2000>=19)out.push('<button data-g="plan" class="qc">👨‍👩‍👧 가족 계획</button>');
  if(st==='job')out.push('<button data-g="career" class="qc">💼 직장 결정</button>');
  if(st==='biz'&&S.biz)out.push('<button data-g="bizdec" class="qc">🏪 사업 결정</button>');
  if(S.year-2000>=19&&!S.married)out.push(`<button data-g="home" class="qc">🏠 ${S.home&&S.home!=='parents'?'이사':'독립'}</button>`);
  if(st==='univ'){out.push('<button data-g="campus" class="qc">🎓 휴학·전과</button>');out.push('<button data-g="abroad" class="qc">🌏 유학</button>');if(!invalid('transfer'))out.push('<button data-a="transfer" class="qc">🔁 편입</button>')}
  if(S.mental<=55||S.dep>0||S.crisis>0)out.push('<button data-g="therapy" class="qc">🩺 상담·치료</button>');
  if(S.delinqRoute||(S.delinq||0)>=8||S.felony)out.push('<button data-g="reform" class="qc">🕊️ 새 사람 되기</button>');
  if(S.year-2000>=19)out.push('<button data-g="asset" class="qc">🚗 면허·차·집</button>');
  if(S.year-2000>=18)out.push('<button data-g="politics" class="qc">🏛️ 정치</button>');
  if(S.lead)out.push('<button data-g="cultlead" class="qd">🌑 교단 운영</button>');
  else if(S.year-2000>=19&&((S.cl&&S.cl.path)||(S.faith&&S.rel&&(S.rel[S.faith]||0)>=3&&S.faith!=='catholic')))out.push('<button data-g="clergy" class="qc">🕊️ 성직 루트</button>');
  return out.join('');
}
function renderQuick(){
  if(S.stage==='prison'){   // 수감 중에는 수감 생활 메뉴만
    const g=(k,l,c)=>`<button data-g="${k}" class="${c||'qg'}">${l}</button>`;
    $('quick').innerHTML=`<div class="qrow"><span class="qlabel">수감</span>${g('prisonlife','⛓️ 수감 생활')}<button data-x="prlife" data-d="study">📚 공부</button><button data-x="prlife" data-d="sport">🏃 운동</button><button data-x="prlife" data-d="quiet">🛌 휴식</button></div><div class="qrow"><span class="qlabel">위험</span>${g('prisonrisk','🚨 탈옥·꾀병','qd')}</div>`;
    return;
  }
  const kids=S.kidsList&&S.kidsList.length&&!['prison','army'].includes(S.stage);
  const act=a=>invalid(a)?'':`<button data-a="${a}">${ACT[a].i} ${ACT[a].n}</button>`;
  const grp=(g,label)=>{const D=DETAIL[g];return D&&D.opts().some(o=>!(o.lock&&o.lock(S)))?`<button data-g="${g}" class="qg">${label}</button>`:''};
  const rows=[
    ['일상',['study','exercise','parttime','rest','game','jobprep','hobby','religion'].map(act).join('')],
    ['놀기·여행',['hangout','travel','date','shop','salon','concert'].map(act).join('')+(invalid('pet')?'':`<button data-a="pet">${S.pet?PET[S.pet.type].ico:'🐾'} 반려동물</button>`)],
    ['만남·결정',grp('love','💞 만남·고백')+grp('life','🧭 인생 결정')+ctxBtns()+(kids?`<button data-a="family">${ACT.family.i} 아이와 놀기</button>`:'')],
    ['프로',typeof proRow==='function'?proRow():''],
    ['일탈',S.delinqRoute?grp('dark','🕶️ 일탈'):''],
    ['비극',tragedyRow()]
  ].filter(r=>r[1]);
  $('quick').innerHTML=rows.map(([l,h])=>`<div class="qrow"><span class="qlabel">${l}</span>${h}</div>`).join('');
}
