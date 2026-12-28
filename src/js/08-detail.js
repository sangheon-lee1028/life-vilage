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
  {id:'conv',label:'🏪 편의점',desc:'무난하고 안정적',fx:{social:1},sc:'convstore',text:n=>`${ga(n)} 편의점 계산대를 지키며 야간 근무를 했다. 손님이 뜸한 새벽엔 진열대를 정리했다.`},
  {id:'cafe',label:'☕ 카페',desc:'돈 조금 더, 인맥 +',fx:{money:20,social:2,happy:1},sc:'cafejob',text:n=>`${ga(n)} 카페에서 라떼 아트를 연습하며 주문을 받았다. 단골이 생겼다.`},
  {id:'serve',label:'🍲 식당 서빙',desc:'바쁘지만 팁이 쏠쏠',fx:{money:30,health:-2,social:1},sc:'serving',text:n=>`${ga(n)} 점심 피크타임에 쟁반을 들고 홀을 누볐다. 발이 퉁퉁 부었다.`},
  {id:'delivery',label:'🛵 배달',desc:'돈 많이, 체력 -',fx:{money:70,health:-3},sc:'delivery',text:n=>`${ga(n)} 배달 가방을 메고 골목골목을 달렸다. 비 오는 날엔 주문이 폭주했다.`},
  {id:'warehouse',label:'📦 택배 상하차',desc:'돈 많이, 체력 --',fx:{money:110,health:-4,mental:-1},sc:'warehouse',text:n=>`${ga(n)} 물류센터에서 밤새 박스를 날랐다. 몸은 천근만근이지만 일당이 두둑하다.`},
  {id:'tutor',label:'📘 과외·학원 조교',desc:'돈 +, 학업 + (학업 60 이상)',lock:s=>s.grade<60?'학업 60 이상 필요':null,fx:{money:90,grade:2,spec:1,health:2},sc:'tutor',text:n=>`${ga(n)} 아이에게 문제 풀이를 가르쳤다. 설명하다 보니 내 공부도 됐다.`},
  {id:'pcjob',label:'🖥️ PC방',desc:'한가해서 게임도 구경',fx:{happy:2,grade:-1},sc:'pcjob',text:n=>`${ga(n)} PC방 카운터에서 라면을 끓여 주며 밤을 지켰다. 손님 게임 구경이 쏠쏠했다.`}]},
 hangout:{title:'🍻 친구들과 뭘 할까요?',opts:()=>[
  {id:'pcroom',label:'🖥️ PC방',desc:'게임 + 라면',fx:{happy:2,health:-1,grade:-1},sc:'pcroom',text:n=>`${ga(n)} 친구들과 PC방에서 팀 게임을 했다. 라면 국물까지 마셨다.`},
  {id:'bowling',label:'🎳 볼링',desc:'웃음 +, 인맥 +',fx:{happy:2,social:1,money:-10},sc:'bowling',text:n=>`${ga(n)} 친구들과 볼링장에 갔다. 거터가 나도 서로 놀리며 웃었다.`},
  {id:'karaoke',label:'🎤 노래방',desc:'멘탈 +',fx:{mental:3,happy:2,money:-5},sc:'karaoke',text:n=>`${ga(n)} 코인노래방에서 목이 쉬도록 불렀다.`},
  {id:'hangang',label:'🍗 한강 치킨',desc:'여유롭게',fx:{mental:2,happy:2,money:-5},sc:'hangang',text:n=>`${ga(n)} 한강 잔디밭에서 치킨을 뜯으며 수다를 떨었다.`},
  {id:'photo',label:'📸 인생네컷·구경',desc:'추억 쌓기',fx:{happy:2,social:1,money:-5},sc:'photobooth',text:n=>`${ga(n)} 친구들과 인생네컷을 찍고 거리를 구경했다. 표정이 하나같이 이상하다.`},
  {id:'amuse',act:true,label:'🎢 놀이공원',desc:'행복 ++, 인맥 +',lock:()=>invalid('amuse')},
  {id:'pool',act:true,label:'🏖️ 수영장·워터파크',desc:'행복 +, 체력 +',lock:()=>invalid('pool')},
  {id:'homeparty',label:'🏠 집에 초대하기',desc:'집들이·치맥·수다',fx:{social:3,happy:3,mental:2,money:-8},sc:'homeparty',text:n=>`${ga(n)} 친구들을 집에 초대했다. 피자와 치킨을 시켜 놓고 밤새 수다를 떨었다.`},
  {id:'bff',label:'🤝 절친과 놀기',desc:'옥상에서 과자 나눠 먹기',lock:s=>s.bff?null:'절친이 생기면 열려요',fx:{happy:4,mental:3,social:1,money:-3},sc:'bffhang',text:n=>`${ga(n)} 절친과 옥상 벤치에 나란히 앉아 과자를 나눠 먹으며 별것 아닌 얘기로 한참 웃었다.`},
  {id:'boardgame',label:'🎲 보드게임 카페',desc:'머리 쓰며 놀기',fx:{social:2,happy:1,money:-10},sc:'boardgame',text:n=>`${ga(n)} 보드게임 카페에서 우정이 깨질 뻔한 승부를 펼쳤다.`}]},
 rest:{title:'🛌 어떻게 쉴까요?',opts:()=>[
  {id:'sleep',label:'😴 푹 자기',desc:'체력 +',fx:{health:2},text:n=>bagPick('d_sleep',[`${ga(n)} 알람을 끄고 오후까지 푹 잤다.`,`${eun(n)} 점심 냄새에 겨우 눈을 떴다.`,`${ga(n)} 커튼을 치고 꿈도 없이 잤다.`,`${eun(n)} 낮잠 한 번에 밀린 피로를 다 풀었다.`,`${ga(n)} 이불을 돌돌 말고 늦잠을 즐겼다.`,`${eun(n)} 일찍 누워 열두 시간을 내리 잤다.`])},
  {id:'walk',label:'🌳 산책',desc:'멘탈 +',fx:{mental:2,health:1},sc:'parkwalk',text:n=>bagPick('d_walk',[`${ga(n)} 이어폰을 끼고 동네 공원을 천천히 걸었다.`,`${eun(n)} 해 질 무렵 골목을 따라 한참 걸었다.`,`${ga(n)} 공원 벤치에 앉아 사람 구경을 했다.`,`${eun(n)} 낯선 길로 돌아오며 새 빵집을 발견했다.`,`${ga(n)} 나뭇잎 밟는 소리를 들으며 걸었다.`,`${eun(n)} 복잡한 생각이 걸음마다 조금씩 가라앉았다.`])},
  {id:'drama',label:'📺 드라마 정주행',desc:'행복 +',fx:{happy:3,health:-1},sc:'drama',text:n=>bagPick('d_drama',[`${ga(n)} 이불 속에서 간식과 함께 드라마를 정주행했다.`,`${eun(n)} 다음 화 예고에 낚여 새벽까지 봤다.`,`${ga(n)} 영화 한 편을 보고 눈이 퉁퉁 부었다.`,`${eun(n)} 옛날 예능을 보며 배를 잡고 웃었다.`,`${ga(n)} 결말이 궁금해 밥도 화면 앞에서 먹었다.`,`${eun(n)} 좋아하는 장면을 세 번이나 돌려 봤다.`])}]},
 date:{title:'💕 어디서 데이트할까요?',opts:()=>[
  {id:'cinema',label:'🎬 영화관',desc:'둘이 팝콘 나눠 먹기',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datecinema',fx:{happy:1,money:-5},text:n=>`${ga(n)} 연인과 영화관에서 손을 잡고 영화를 봤다.`},
  {id:'cafe',label:'☕ 카페',desc:'수다 떨기',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datecafe',fx:{mental:1},text:n=>`${ga(n)} 연인과 카페에서 시간 가는 줄 모르고 이야기했다.`},
  {id:'river',label:'🌇 강변 산책',desc:'노을 보며 걷기',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'dateriver',fx:{mental:2,money:5},text:n=>`${ga(n)} 연인과 노을 진 강변을 나란히 걸었다.`},
  {id:'dinner',label:'🍽️ 분위기 있는 레스토랑',desc:'촛불 아래 저녁',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'daterestaurant',fx:{happy:3,money:-15},text:n=>`${ga(n)} 연인과 촛불이 켜진 레스토랑에서 마주 앉아 저녁을 먹었다.`},
  {id:'gallery',label:'🎨 미술관 전시',desc:'그림 앞을 나란히',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'dategallery',fx:{mental:3,happy:2,money:-8},text:n=>`${ga(n)} 연인과 미술관에서 그림 앞을 천천히 걸으며 서로의 취향을 알아 갔다.`},
  {id:'picnic',label:'🌸 공원 피크닉',desc:'돗자리 펴고 도시락',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datepicnic',fx:{mental:3,happy:3,money:-5},text:n=>`${ga(n)} 연인과 돗자리를 펴고 직접 싼 도시락을 나눠 먹었다. 벚꽃잎이 도시락 위로 떨어졌다.`},
  {id:'tower',label:'🌃 야경 전망대',desc:'반짝이는 도시 보기',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datetower',fx:{happy:4,mental:2,money:-8},text:n=>`${ga(n)} 연인과 전망대에 올라 반짝이는 도시의 불빛을 한참 내려다봤다.`},
  {id:'bookcafe',label:'📚 북카페',desc:'조용히 책 읽기',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'datebook',fx:{mental:3,grade:1,money:-5},text:n=>`${ga(n)} 연인과 북카페에서 각자 책을 펴 놓고 가끔 눈이 마주쳐 웃었다.`},
  {id:'event',label:'🎂 기념일 이벤트',desc:'특별한 하루',lock:s=>s.partner?null:'연인이 있어야 해요',sc:'anniversary',fx:{happy:3,money:-10},text:n=>`${ga(n)} 연인에게 서툰 솜씨로 기념일을 챙겨 주었다.`}]},
 game:{title:'🎮 어떤 게임을 할까요?',opts:()=>[
  {id:'pc',sc:'gamepc',label:'🖥️ PC 게임',desc:'랭크 도전',fx:{happy:1},text:n=>`${ga(n)} 랭크 게임을 돌리다 해가 뜨는 걸 봤다.`},
  {id:'mobile',sc:'gamemobile',label:'📱 모바일 게임',desc:'틈틈이 가볍게',fx:{mental:1,grade:1,health:1},text:n=>`${ga(n)} 침대에 누워 모바일 게임을 가볍게 즐겼다.`},
  {id:'console',sc:'gameconsole',label:'🕹️ 콘솔 게임',desc:'몰입해서',fx:{happy:2,money:-5},text:n=>`${ga(n)} 콘솔 게임에 푹 빠져 엔딩을 봤다.`},
  {id:'stream',sc:'gamestream',label:'📺 방송·영상',desc:'구경하며 쉬기',fx:{mental:2,grade:1},text:n=>`${ga(n)} 유튜브 게임 영상을 보며 낄낄 웃었다.`}]}
};
/* 그룹 패널: 항목 하나가 곧 하나의 행동(act). 못 하는 행동은 invalid() 사유가 🔒로 뜬다. */
const GOPT=(act,label,desc)=>({id:act,act:true,label,desc,lock:()=>invalid(act)});
DETAIL.love={group:true,title:'💞 누구를 만날까요?',opts:()=>[GOPT('confess','💘 고백하기','마음을 전해요. 성공할지는 몰라요'),GOPT('blind','💝 소개팅','연인을 만날 기회 (19세~)'),GOPT('gwating','🎓 과팅','대학생 전용 단체 소개'),GOPT('club','🪩 클럽','행복·인맥 ↑, 체력 ↓ (19세~)'),GOPT('hunting','🍻 헌팅포차','새 인연을 찾아요 (19세~)'),GOPT('marry','💍 결혼하기','연인이 있고 18세 이상')]};
const DFLAG={kr:'🇰🇷',jp:'🇯🇵',cn:'🇨🇳',eu:'🇪🇺',eg:'🇪🇬',us:'🇺🇸',ru:'🇷🇺',br:'🇧🇷',au:'🇦🇺'};
const detailLocked=a=>(a==='parttime'&&S.stage==='job')||(S.stage==='army'&&!['study','exercise','rest','jobprep'].includes(a));
const hasDetail=a=>!!DETAIL[a]&&!detailLocked(a);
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

