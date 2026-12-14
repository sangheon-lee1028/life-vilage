/* ===== 인생의 갈림길 (선택지) ===== */
const HS={general:{n:'일반고'},tech:{n:'특성화고'},sports:{n:'체육고'},special:{n:'특목고'}};
const MAJ={
 '컴퓨터공학':{fx:{spec:4,grade:1},job:10,desc:'코딩과 개발. 취업에 매우 유리하지만 밤샘이 많아요'},
 '기계·전자공학':{fx:{spec:3,grade:2},job:8,desc:'설계와 제작. 제조업 취업에 강해요'},
 '의학·약학':{fx:{grade:6,mental:-3},job:14,desc:'전문직의 길. 공부량이 어마어마해요',need:65,four:true},
 '간호·보건':{fx:{grade:3,health:1},job:10,desc:'병원 실습. 취업이 안정적이에요'},
 '경영·경제':{fx:{spec:2,social:2},job:4,desc:'무난하게 취업에 도움이 돼요'},
 '인문·어문':{fx:{social:3,happy:2,grade:1},job:-1,desc:'문학과 어학. 폭넓은 교양, 취업은 노력이 필요해요'},
 '법·행정':{fx:{grade:4,spec:2,mental:-2},job:6,desc:'법학·행정학. 고시와 공무원 준비에 유리해요',four:true},
 '예체능':{fx:{happy:4,health:2,social:1},job:-4,desc:'미술·음악·디자인. 재능과 열정의 길, 취업은 불확실해요'},
 '체육':{fx:{health:6,social:2},job:1,desc:'체육학과. 체력이 오르고 인맥이 넓어져요'},
 '교육':{fx:{mental:2,spec:1,grade:1},job:3,desc:'사범대. 안정적이지만 임용 경쟁이 있어요',four:true}
};
const MAJC={'컴퓨터공학':'#2ecc71','기계·전자공학':'#4a7bd0','의학·약학':'#e06a6a','간호·보건':'#f8a0c0','경영·경제':'#e0b24a','인문·어문':'#a378d8','법·행정':'#8a5a2b','예체능':'#e84aa0','체육':'#d33','교육':'#f2a02a'};
const ARMYFX={sf:{money:35,health:-1,mental:-1},air:{mental:1,happy:1},katusa:{spec:2},social:{money:40,happy:1},nco:{money:40}};
const CH={
 hs:{title:'🏫 어느 고등학교로 갈까?',text:s=>`${s.name}의 중학교 졸업식. 진학할 고등학교를 정해야 한다.`,opts:[
  {id:'general',label:'일반고',desc:'입시 중심의 무난한 코스. 대학 진학에 유리해요'},
  {id:'tech',label:'특성화고 (기술)',desc:'자격증과 현장 실습. 고졸 취업에 유리하지만 성적은 불리해요'},
  {id:'sports',label:'체육고',desc:'체력과 운동 특기. 체대 진학이나 운동의 길을 노려요'},
  {id:'special',label:'특목고 (외고·과학고)',desc:'치열한 공부 경쟁. 스펙과 학업에 유리하지만 멘탈 부담이 커요',lock:s=>s.grade<58?'학업 58 이상이어야 입학할 수 있어요':null}]},
 after:{title:'🎓 졸업 후, 어떤 길로 갈까?',text:s=>`${eun(s.name)} 고등학교(${HS[s.hsType||'general'].n})를 졸업했다. 앞으로의 진로를 정해야 한다.`,opts:[
  {id:'univ',label:'대학 진학',desc:'수능 점수로 갈 수 있는 대학이 정해져요'},
  {id:'work',label:'바로 취업',desc:'고졸 취업. 특성화고 출신이 특히 유리해요'},
  {id:'sports',label:'체대 입시',desc:'체력과 실기로 체육 계열 대학을 노려요',lock:s=>s.hsType==='sports'?null:'체육고 출신만 지원할 수 있어요'}]},
 admit:{title:'🎓 어느 대학에 갈까?',text:s=>`수능 결과, ${s.admit}까지 합격선이다. 합격한 대학 중에서 골라야 한다.`,opts:s=>TIERS.map(t=>({id:t.n,label:t.n,desc:TDESC[t.n],lock:()=>t.lv<lvOf(s.admit)?'합격선 미달':null}))},
 major:{title:'📚 어떤 학과를 선택할까?',text:s=>`${eun(s.name)} ${s.tier||'대학'}에 입학했다. 학과를 골라야 한다.`,opts:s=>
  Object.keys(MAJ).map(k=>({id:k,label:k,desc:MAJ[k].desc,lock:()=>{
    if(MAJ[k].need&&s.grade<MAJ[k].need)return `학업 ${MAJ[k].need} 이상 필요`;
    if(MAJ[k].four&&s.tier==='2년제 대학')return '4년제 대학에만 있어요';
    return null}}))},
 univ2:{title:'🌱 대학 생활의 중반, 무엇에 집중할까?',text:s=>`${eun(s.name)} 어느덧 대학 2학년이다. 남은 시간을 어떻게 쓸까?`,opts:[
  {id:'grind',label:'학점 올인',desc:'학업을 크게 올려요. 멘탈 소모가 커요'},
  {id:'contest',label:'대외활동·공모전',desc:'스펙과 인맥을 쌓아요'},
  {id:'fun',label:'마음껏 놀고 즐기기',desc:'행복과 인맥은 오르지만 학업이 떨어져요'}]},
 army:{title:'🪖 입대! 어떤 복무를 선택할까?',text:s=>`${s.name}에게 입영통지서가 날아왔다. 복무 형태를 고를 수 있다.`,opts:[
  {id:'army',label:'육군 현역',desc:'정석 코스. 6계절 복무'},
  {id:'sf',label:'🦅 특수부대 지원 (특전사·수색)',desc:'혹독한 훈련과 실전 임무 · 8계절',lock:s=>s.health<70?'체력 70 이상 필요':null},
  {id:'air',label:'공군·해군',desc:'조금 더 길지만 환경이 좋아요. 7계절'},
  {id:'katusa',label:'카투사',desc:'영어와 스펙에 도움이 돼요',lock:s=>(s.grade<55||s.spec<8)?'학업 55 · 스펙 8 이상 필요':null},
  {id:'social',label:'사회복무요원',desc:'출퇴근하며 돈도 벌어요. 신체등급 판정 필요',lock:s=>s.health>60?'체력 60 이하일 때만 가능해요':null},
  {id:'nco',label:'부사관 지원',desc:'복무가 길어지지만 월급이 높아요. 10계절'}]}
};
const APPLY={
 hs:{
  general:()=>{S.hsType='general';S.hist.push(`${S.year} 일반고 입학`);return '일반고에 입학했다. 무난한 입시 코스다.'},
  tech:()=>{S.hsType='tech';applyFx({spec:8,grade:-5,health:2});S.hist.push(`${S.year} 특성화고 입학`);return '특성화고에 입학했다. 자격증과 현장 실습이 기다린다. (스펙 +8, 학업 -5)'},
  sports:()=>{S.hsType='sports';applyFx({health:10,grade:-5,social:3,happy:3});S.hist.push(`${S.year} 체육고 입학`);return '체육고에 입학했다. 매일 땀 흘리는 학교생활이 시작됐다. (체력 +10, 학업 -5)'},
  special:()=>{S.hsType='special';applyFx({grade:8,spec:4,mental:-5,social:-2});S.hist.push(`${S.year} 특목고 입학`);return '특목고에 입학했다. 치열한 경쟁이 시작된다. (학업 +8, 스펙 +4, 멘탈 -5)'}
 },
 after:{
  univ:()=>{const t=tierOf();if(t||S.hsType==='tech'){startAdmission(addLog,'normal');return null}
    S.stage='gap';S.prog=0;applyFx({mental:-12,happy:-8});S.hist.push(`${S.year} 입시 실패, 방황`);return '수능을 망쳤다… 일단 알바를 하며 다시 길을 찾기로 했다.'},
  work:()=>{const ok=trySearch(addLog,S.hsType==='tech'?22:S.hsType==='special'?4:0);if(ok)return null;
    S.stage='gap';S.prog=0;applyFx({mental:-6});S.hist.push(`${S.year} 고졸 취업 실패`);return '취업문이 좁았다. 일단 알바를 하며 다시 준비하기로 했다.'},
  sports:()=>{const sc=S.health+S.grade*.5+ri(-12,12)+regT();const tier=sc>=100?'서울권 대학':sc>=82?'경기권 대학':sc>=62?'지방권 대학':sc>=45?'2년제 대학':null;
    if(tier){enterUniv(addLog,'normal','체육',tier);return null}
    S.stage='gap';S.prog=0;applyFx({mental:-10,happy:-6});S.hist.push(`${S.year} 체대 입시 실패`);return '체대 입시에 실패했다… 다시 길을 찾아야 한다.'},
  shop:()=>{S.stage='trainee';S.stageT=0;S.trainee={kind:null,skill:0};S.pending='shopLearn';S.hist.push(`${S.year} 장사의 길을 택했다`);return '대학 대신 장사의 길을 택했다. 어떤 가게에서 일을 배울까?'},
  retry:()=>{S.stage='gap';S.prog=Math.max(S.prog||0,3);applyFx({mental:-3});S.hist.push(`${S.year} 재수 결심`);return '재수를 결심했다. 공부에 집중하면 대학 입학이 빨라진다.'}
 },
 major:{},
 admit:{},
 univ2:{
  grind:()=>{applyFx({grade:10,mental:-5,happy:-3});S.hist.push(`${S.year} 학점 올인`);return '도서관에 살며 학점에 올인했다. (학업 +10, 멘탈 -5)'},
  contest:()=>{applyFx({spec:6,social:4,mental:-2});S.hist.push(`${S.year} 대외활동·공모전`);return '대외활동과 공모전에 도전했다. (스펙 +6, 인맥 +4)'},
  fun:()=>{applyFx({happy:8,social:4,grade:-5,health:-1});S.hist.push(`${S.year} 청춘을 즐겼다`);return '마음껏 놀고 즐겼다. 청춘이다! (행복 +8, 인맥 +4, 학업 -5)'}
 },
 army:{
  army:()=>{S.armyType='army';return '육군 현역으로 복무한다. 정석 코스다.'},
  sf:()=>{S.armyType='sf';S.armyLeft=8;S.sf={m:0,skill:0,route:0,ok:true,hurt:false};applyFx({health:3,mental:-2,happy:2});S.hist.push(`${S.year} 특수부대 지원`);return '🦅 특수부대에 지원했다. 선발 단계부터 몸이 부서질 듯한 훈련이 시작된다. (8계절 복무)'},
  air:()=>{S.armyType='air';S.armyLeft=7;return '공군·해군으로 복무한다. 환경은 좋지만 조금 더 길다. (7계절)'},
  katusa:()=>{S.armyType='katusa';applyFx({spec:4});return '카투사로 복무한다. 영어 실력이 쑥쑥 는다. (스펙 +4)'},
  social:()=>{S.armyType='social';return '사회복무요원으로 출퇴근하며 복무한다. 돈도 조금 번다.'},
  nco:()=>{S.armyType='nco';S.armyLeft=10;S.hist.push('부사관 지원');return '부사관에 지원했다. 복무가 길어지지만 월급이 높다. (10계절)'}
 }
};
for(const k of Object.keys(MAJ))APPLY.major[k]=()=>{S.major=k;applyFx(MAJ[k].fx);if(k==='의학·약학'&&S.univLen>8)S.univLen=(UNIV_LEN<16?UNIV_LEN:20);S.hist.push(`${S.year} 학과: ${k}`);return `${k}과(와) 학과를 선택했다.`};
for(const t of TIERS)APPLY.admit[t.n]=()=>{enterUniv(addLog,S.admitMode||'normal',null,t.n);return null};
const optsOf=c=>typeof c.opts==='function'?c.opts(S):c.opts;
/* ---- 졸업 이후 진로 · 전문직 · 대학원 · 회사 선택 ---- */
const remain=()=>(END_YEAR-S.year)*4-S.season;
const PATHS={
 '컴퓨터공학':[
  {id:'it',label:'IT 기업 개발자로 취업',kind:'hunt',title:'개발자',bonus:8,desc:'개발자 직군으로 취업을 준비해요'},
  {id:'ai',label:'대학원 진학 → AI 연구원',kind:'grad',title:'연구원',bonus:4,desc:'석사 과정(8계절) 후 연구직을 노려요'}],
 '기계·전자공학':[
  {id:'eng',label:'제조·반도체 엔지니어로 취업',kind:'hunt',title:'엔지니어',bonus:8,desc:'엔지니어 직군으로 취업을 준비해요'},
  {id:'res',label:'대학원 진학 → 연구원',kind:'grad',title:'연구원',bonus:4,desc:'석사 과정(8계절) 후 연구직을 노려요'}],
 '의학·약학':[
  {id:'doctor',label:'의사 국가고시',kind:'exam',title:'의사',seasons:4,need:60,diff:.12,pay:1200,desc:'합격하면 의사! 어렵지만 보상이 가장 커요'},
  {id:'pharm',label:'약사 국가고시',kind:'exam',title:'약사',seasons:3,need:55,diff:.06,pay:750,desc:'합격하면 약사. 안정적인 전문직이에요'},
  {id:'bio',label:'대학원 진학 → 제약·바이오 연구원',kind:'grad',title:'연구원',bonus:4,desc:'석사 과정(8계절) 후 연구직을 노려요'}],
 '간호·보건':[
  {id:'nurse',label:'간호사 국가고시 → 병원 취업',kind:'exam',title:'간호사',seasons:1,need:35,diff:-.15,pay:480,desc:'합격률이 높고 취업이 안정적이에요'}],
 '경영·경제':[
  {id:'cpa',label:'회계사 시험 준비',kind:'exam',title:'회계사',seasons:6,need:50,diff:.14,pay:850,desc:'합격하면 회계사. 장기전이에요'},
  {id:'fin',label:'금융·마케팅 직군 취업',kind:'hunt',title:'금융인',bonus:4,desc:'금융권과 기업 기획직을 노려요'}],
 '인문·어문':[
  {id:'press',label:'언론고시 → 기자·PD',kind:'exam',title:'기자',seasons:5,need:45,diff:.12,pay:520,desc:'합격하면 기자. 필기와 면접이 까다로워요'}],
 '법·행정':[
  {id:'bar',label:'변호사 시험 (로스쿨 포함)',kind:'exam',title:'변호사',seasons:7,need:60,diff:.18,pay:1000,desc:'합격하면 변호사. 가장 긴 장기전이에요'},
  {id:'civil',label:'공무원 시험',kind:'exam',title:'공무원',seasons:5,need:40,diff:.08,pay:520,desc:'합격하면 공무원. 안정적인 삶이에요'}],
 '예체능':[
  {id:'painter',label:'🎨 화가로 데뷔 도전',kind:'artist',sub:'painter',title:'화가',desc:'개인전을 여는 날을 꿈꿔요 · 확률은 낮아요'},
  {id:'novelist',label:'✍️ 소설가로 데뷔 도전',kind:'artist',sub:'novelist',title:'소설가',desc:'투고와 신춘문예에 도전해요 · 확률은 낮아요'},
  {id:'photog',label:'📷 사진작가로 데뷔 도전',kind:'artist',sub:'photog',title:'사진작가',desc:'공모전과 전시를 꿈꿔요 · 확률은 낮아요'},
  {id:'singer',label:'🎤 가수로 데뷔 도전',kind:'artist',sub:'singer',title:'가수',desc:'오디션과 무대를 꿈꿔요 · 확률은 낮아요'},
  {id:'rapper',label:'🎧 래퍼로 데뷔 도전',kind:'artist',sub:'rapper',title:'래퍼',desc:'랩 배틀과 음원을 꿈꿔요 · 확률은 낮아요'},
  {id:'design',label:'디자인·제작사 취업',kind:'hunt',title:'디자이너',bonus:2,desc:'디자인 직군으로 취업을 준비해요'}],
 '체육':[
  {id:'pe',label:'체육교사 임용시험',kind:'exam',title:'체육교사',seasons:5,need:40,diff:.05,pay:480,desc:'합격하면 체육교사. 운동장이 일터예요'},
  {id:'trainer',label:'트레이너·지도자로 취업',kind:'hunt',title:'트레이너',bonus:2,desc:'스포츠·피트니스 직군으로 취업해요'}],
 '교육':[
  {id:'teacher',label:'교사 임용시험',kind:'exam',title:'교사',seasons:5,need:45,diff:.08,pay:500,desc:'합격하면 교사. 안정적이고 보람 있어요'},
  {id:'tutor',label:'학원 강사로 취업',kind:'hunt',title:'강사',bonus:2,desc:'교육 직군으로 취업을 준비해요'}]
};
function lockPath(s,p){
  if(p.kind==='grad'){if(s.tier==='2년제 대학')return '4년제 졸업자만 가능해요';if(s.grade<45)return '학업 45 이상 필요';if(remain()<10)return '남은 시간이 부족해요 (석사 8계절)'}
  if(p.kind==='exam'&&p.need&&s.grade<p.need)return `학업 ${p.need} 이상 필요`;
  return null;
}
CH.career={title:'🧭 이제 어떤 길로 갈까?',text:s=>s.year4>0?`${eun(s.name)} ${s.tier||'대학'} ${s.major||''} 4학년이 됐다. 학교를 마무리하면서 일을 시작할 수 있다.`:`${eun(s.name)} ${s.tier||'대학'} ${s.major||''}을(를) 졸업했다. 앞으로의 진로를 정해야 한다.`,opts:s=>{
  const ps=PATHS[s.major]||[];
  const arr=ps.map(p=>({id:p.id,label:p.label,desc:p.desc,lock:()=>lockPath(s,p)}));
  if((s.trips||0)>=2){
    arr.push({id:'guide',label:'여행 가이드 도전',desc:'여행 경험을 살려 해외 가이드가 돼요 (해외여행 3회 이상)',lock:()=>(s.trips||0)<3?'해외여행 3회 이상 필요':null});
    arr.push({id:'crew',label:'항공 승무원 도전',desc:'하늘 위가 일터. 사교 45·체력 45·스펙 12 이상',lock:()=>crewLock(s)});
  }
  arr.push({id:'general',label:'일반 취업 준비',desc:'전공에 얽매이지 않고 다양한 회사에 지원해요'});
  if(!ps.some(p=>p.kind==='grad'))arr.push({id:'grad',label:'대학원 진학',desc:'석사 과정(8계절). 졸업 후 취업에 큰 가산점',lock:()=>lockPath(s,{kind:'grad'})});
  return arr;}};
APPLY.career={};
function applyPath(p){
  S.path=p.id;S.title=p.title;S.pathBonus=p.bonus||0;
  if(p.kind==='hunt'){S.stage='hunt';S.stageT=0;S.hist.push(`${S.year} 진로: ${p.title} 취업 준비`);return `${p.title} 직군으로 취업 준비를 시작한다.`}
  if(p.kind==='grad'){S.stage='grad';S.stageT=0;S.gradLeft=8;S.hist.push(`${S.year} 대학원 진학`);return `대학원에 진학했다. 연구실 생활이 시작된다. (8계절)`}
  if(p.kind==='artist'){S.stage='prep';S.stageT=0;S.prep={id:'artist',title:p.title||'아티스트',kind:'artist',sub:p.sub||'singer',left:99,prog:0};S.hist.push(`${S.year} ${p.title||'아티스트'} 데뷔에 도전`);return `${p.title||'아티스트'}의 꿈을 안고 무대를 향해 달린다.`}
  S.stage='prep';S.stageT=0;S.prep={id:p.id,title:p.title,kind:'exam',mode:p.mode,len:p.seasons,left:p.seasons,prog:0,tries:0,diff:p.diff||0,pay:p.pay||700};
  S.hist.push(`${S.year} ${p.title} 시험 준비`);return `${p.title} 시험 준비를 시작했다. (${p.seasons}계절)`;
}
for(const ps of Object.values(PATHS))for(const p of ps)APPLY.career[p.id]=()=>applyPath(p);
APPLY.career.general=()=>{S.stage='hunt';S.stageT=0;S.title=null;S.pathBonus=0;S.hist.push(`${S.year} 일반 취업 준비`);return '다양한 회사에 지원하기로 했다.'};
APPLY.career.grad=()=>applyPath({id:'grad',kind:'grad',title:null,bonus:3});
APPLY.career.startup=()=>{S.pending='shopType';return '창업을 결심했다. 어떤 가게를 열까?'};
/* ---- 해외여행(일본·중국·유럽·이집트·미국)과 여행 가이드·승무원 루트 ---- */
const DEST={
 kr:{n:'국내',cost:80},
 jp:{n:'일본',cost:150,ov:true,kw:/일본|도쿄|오사카|교토|후지/},
 cn:{n:'중국',cost:130,ov:true,kw:/중국|베이징|상하이|만리장성/},
 eu:{n:'유럽',cost:300,ov:true,kw:/유럽|파리|런던|로마|에펠/},
 eg:{n:'이집트',cost:250,ov:true,kw:/이집트|피라미드|카이로/},
 us:{n:'미국',cost:350,ov:true,kw:/미국|뉴욕|하와이|LA/},
 ru:{n:'러시아',cost:280,ov:true,kw:/러시아|모스크바|시베리아/},
 br:{n:'브라질',cost:330,ov:true,kw:/브라질|리우|삼바/},
 au:{n:'호주',cost:300,ov:true,kw:/호주|시드니|오스트레일리아/}
};
function pickDest(){
  /* 신이 목적지를 말했으면 무조건 간다(나이·돈이 모자라도). 대신 대가를 치른다. 말하지 않았을 때만 형편에 맞게 고른다. */
  let d=S.nextDest;const asked=!!d;S.nextDest=null;S.destNote='';
  const adult=(S.year-2000>=19);const canOv=adult||S.family==='rich';
  if(!d)d=pick(canOv?['kr','jp','jp','cn','eu','eg','us','us','ru','br','au']:['kr']);
  if(DEST[d].ov&&!asked&&(!canOv||S.money<DEST[d].cost))d='kr';
  const cost=DEST[d].cost;S.destCost=cost;
  if(DEST[d].ov){
    if(!adult&&S.family!=='rich'){S.destCost=Math.round(cost*.25);S.destNote=`아직 어려서 부모님을 졸라 가족 여행으로 다녀왔다. (부모님이 비용 대부분 부담, 멘탈 -1)`}
    else if(S.money<cost){S.destCost=S.money;S.destNote=`여비가 모자라 부모님·친구에게 손을 벌려 겨우 다녀왔다. 마음이 무겁다. (멘탈 -4)`}
    S.trips=(S.trips||0)+1;S.visited=S.visited||{};if(!S.visited[d]){S.visited[d]=1;S.hist.push(`${S.year} ${DEST[d].n} 첫 해외여행`)}
  }
  S.dest=d;S.destVar=Math.random()<.5?1:0;
}
NARR.travel=n=>{
  const T={
   kr:[`${ga(n)} 바다가 보이는 곳으로 훌쩍 떠났다.`,`${eun(n)} 제주 올레길을 걸으며 생각을 정리했다.`],
   jp:[`${ga(n)} 도쿄 시부야 거리를 누비며 라멘을 먹었다. 🇯🇵 (일본)`,`${eun(n)} 교토의 단풍길과 도리이 사이를 걸었다. 🇯🇵 (일본)`],
   cn:[`${ga(n)} 만리장성에 올라 끝없는 능선을 바라봤다. 🇨🇳 (중국)`,`${eun(n)} 상하이 야경과 훠궈에 푹 빠졌다. 🇨🇳 (중국)`],
   eu:[`${ga(n)} 파리 에펠탑 아래서 노을을 봤다. 🇪🇺 (유럽)`,`${eun(n)} 로마 골목에서 젤라또를 먹으며 길을 잃었다. 🇪🇺 (유럽)`],
   eg:[`${ga(n)} 기자의 피라미드 앞에서 낙타를 탔다. 🇪🇬 (이집트)`,`${eun(n)} 나일강 크루즈에서 쏟아지는 별을 봤다. 🇪🇬 (이집트)`],
   us:[`${ga(n)} 뉴욕 타임스퀘어의 불빛 속을 걸었다. 🇺🇸 (미국)`,`${eun(n)} 자유의 여신상을 보러 페리에 올랐다. 🇺🇸 (미국)`],
   ru:[`${ga(n)} 붉은광장에서 알록달록한 성 바실리 대성당을 올려다봤다. 🇷🇺 (러시아)`,`${eun(n)} 시베리아 횡단열차 창밖으로 끝없는 설원을 바라봤다. 🇷🇺 (러시아)`],
   br:[`${ga(n)} 리우 코르코바도 언덕에 올라 예수상을 마주했다. 🇧🇷 (브라질)`,`${eun(n)} 삼바 카니발의 열기 속에서 밤새 춤을 췄다. 🇧🇷 (브라질)`],
   au:[`${ga(n)} 시드니 오페라하우스 앞에서 항구의 노을을 봤다. 🇦🇺 (호주)`,`${eun(n)} 아웃백에서 캥거루가 뛰노는 걸 구경했다. 🇦🇺 (호주)`]
  };
  return pick(T[S.dest||'kr']);
};
const crewLock=s=>((s.trips||0)<3)?'해외여행 3회 이상 필요':(s.social<45||s.health<45||s.spec<12)?'사교 45 · 체력 45 · 스펙 12 이상 필요':null;
const GUIDE_PATH={id:'guide',kind:'exam',mode:'travel',title:'여행 가이드',seasons:2,diff:-.1,pay:420};
const CREW_PATH={id:'crew',kind:'exam',mode:'travel',title:'항공 승무원',seasons:3,diff:.1,pay:650};
APPLY.career.guide=()=>applyPath(GUIDE_PATH);
APPLY.career.crew=()=>applyPath(CREW_PATH);
CH.travelCareer={title:'✈️ 여행에 푹 빠진 인생',text:s=>`${eun(s.name)} 벌써 해외를 ${s.trips}번이나 다녀왔다. 여행을 직업으로 삼아볼까?`,opts:[
  {id:'guide',label:'여행 가이드',desc:'세계 곳곳을 안내하는 사람. 자격 준비 2계절',lock:s=>(s.trips||0)<3?'해외여행 3회 이상 필요':null},
  {id:'crew',label:'항공 승무원',desc:'하늘 위가 일터. 준비 3계절 · 사교 45·체력 45·스펙 12 이상',lock:s=>crewLock(s)},
  {id:'keep',label:'지금처럼 취미로 즐긴다',desc:'하던 일을 계속해요'}]};
APPLY.travelCareer={
 guide:()=>applyPath(GUIDE_PATH),
 crew:()=>applyPath(CREW_PATH),
 keep:()=>'여행은 취미로 즐기기로 했다.'
};
/* ---- 놀이공원·수영장 / 괴롭힘·일탈 루트 ---- */
Object.assign(SAY_OK,{
 amuse:['놀이공원이라니! 완전 신난다!','롤러코스터 타러 가자!'],
 pool:['수영장 가자! 물놀이 최고지!','시원하게 놀다 와야겠다.'],
 bully:['…그래. 시키는 대로 할게.'],
 smoke:['…몰래 한 대만.'],
 drink:['…딱 한 잔만.']
});
Object.assign(SAY_NO,{amuse:['오늘은 사람 많은 데 싫어.'],pool:['물은 별로야.'],bully:['그건 좀…'],smoke:['그건 안 돼.'],drink:['그건 안 돼.']});
NARR.amuse=n=>pick([`${ga(n)} 놀이공원에서 롤러코스터를 연달아 탔다! 🎢`,`${eun(n)} 대관람차 위에서 도시의 야경을 내려다봤다. 🎡`,`${ga(n)} 솜사탕을 들고 퍼레이드를 구경했다. 🎠`]);
NARR.pool=n=>pick([`${ga(n)} 워터파크 슬라이드를 신나게 타고 내려왔다. 💦`,`${eun(n)} 튜브를 타고 유수풀을 둥둥 떠다녔다. 🏖️`,`${ga(n)} 파도풀에서 친구들과 물장구를 쳤다. 🌊`]);
NARR.bully=n=>`${eun(n)} 무리와 함께 약한 친구를 괴롭혔다. 😠 (일탈)`;
NARR.smoke=n=>`${ga(n)} 몰래 담배를 피웠다. 몸에 해롭다는 걸 알지만… 🚬 (일탈)`;
NARR.drink=n=>`${ga(n)} 몰래 술을 마셨다. 다음 날 속이 쓰렸다. 🍺 (일탈)`;
CH.bullied={title:'😞 괴롭힘을 당하고 있다',text:s=>`${eun(s.name)} 같은 반 아이들에게 괴롭힘을 당하고 있다. 어떻게 할까?`,opts:[
  {id:'tell',label:'선생님·부모님께 알린다',desc:'용기가 필요해요. 해결될 수도, 더 힘들어질 수도 있어요'},
  {id:'fight',label:'맞서 싸운다',desc:'체력이 받쳐줘야 해요. 다치면 더 힘들어져요',lock:s=>s.health<35?'체력 35 이상 필요':null},
  {id:'endure',label:'참고 견딘다',desc:'시간이 지나면 괜찮아질지도… 마음이 많이 상할 수 있어요'},
  {id:'transfer',label:'전학을 간다',desc:'새 출발. 전학 준비금 50만원과 적응이 필요해요',lock:s=>s.money<50?'전학 준비금 50만원이 필요해요':null}]};
APPLY.bullied={
 tell:()=>{if(Math.random()<.45+S.trust/200){S.bulliedT=0;applyFx({mental:6,social:2});return '어른들이 나서 주었다. 괴롭힘이 멈췄다. 용기를 내길 잘했다. (멘탈 +6)'}S.bulliedT=2;applyFx({mental:-4});return '알렸지만 오히려 더 심해졌다… (멘탈 -4)'},
 fight:()=>{if(Math.random()<.3+S.health/150){S.bulliedT=0;applyFx({social:6,health:-3,mental:3});S.delinq=cl((S.delinq||0)+4);return '용기를 내 맞섰다. 아이들이 더는 건드리지 않았다. (인맥 +6)'}S.bulliedT=2;applyFx({health:-12,mental:-6});return '맞섰지만 역부족이었다. 크게 다치고 말았다. (체력 -12, 멘탈 -6)'},
 endure:()=>{S.bulliedT=3;applyFx({mental:-8});if(S.mental<45)S.dep=Math.max(S.dep||0,2);return '참고 견디기로 했다. 마음이 조금씩 닳아간다. (멘탈 -8) 💌 응원이 큰 힘이 돼요.'},
 transfer:()=>{S.money=Math.max(0,S.money-50);S.bulliedT=0;applyFx({social:-8,grade:-3,mental:4});S.hist.push(`${S.year} 전학`);return '전학을 갔다. 낯설지만 새롭게 시작할 수 있다. (인맥 -8, 멘탈 +4)'}
};
CH.tough={title:'💪 힘 좀 쓰는 아이',text:s=>`${eun(s.name)} 또래보다 체격이 월등하다. 학교 무리가 접근해 왔다.`,opts:[
  {id:'sport',label:'운동부에서 힘을 쓴다',desc:'건강하게 에너지를 쏟아요. 체력과 인맥이 올라요'},
  {id:'decline',label:'거절하고 평범하게 지낸다',desc:'조용히 학교생활에 집중해요'}]};
APPLY.tough={
 sport:()=>{applyFx({health:8,social:4,mental:2});S.hist.push(`${S.year} 운동부에서 힘을 쓰기 시작`);return '운동부에서 땀을 흘리기로 했다. 힘을 좋은 곳에 쓰기로 했다. (체력 +8, 인맥 +4)'},
 decline:()=>{applyFx({mental:2,social:-2});return '무리의 제안을 거절했다. 조용한 학교생활을 택했다.'}
};
CH.remorse={title:'⚖️ 학폭위 이후',text:s=>`${eun(s.name)} 피해 학생의 이야기를 듣게 됐다. 어떻게 할까?`,opts:[
  {id:'apologize',label:'진심으로 사과한다',desc:'마음이 무겁지만 앞으로 나아갈 수 있어요'},
  {id:'deny',label:'모르쇠로 버틴다',desc:'당장은 편하지만 문제는 남아요'},
  {id:'rage',label:'오히려 화를 낸다',desc:'일이 더 커지고 기록이 늘어나요'}]};
APPLY.remorse={
 apologize:()=>{playD('schoolcommittee');S.delinq=Math.max(0,(S.delinq||0)-15);applyFx({mental:2});S.hist.push(`${S.year} 진심으로 사과했다`);return `진심으로 사과했다. 마음이 조금 가벼워졌다. (일탈 지수 -15) 학교 처분: ${penalize()}`},
 deny:()=>{playD('schoolcommittee');S.delinq=cl((S.delinq||0)+3);return `모르쇠로 버텼다. 찜찜함이 가시지 않는다. 학교 처분: ${penalize()}`},
 rage:()=>{playD('schoolcommittee');S.delinq=cl((S.delinq||0)+8);S.record=(S.record||0)+1;applyFx({mental:-3});return `화를 냈다가 일이 더 커졌다. (생활기록부 +1, 일탈 지수 +8) 학교 처분: ${penalize()}`}
};
CH.quit={title:'🚭 이대로 괜찮을까?',text:s=>`${s.name}의 몸이 보내는 경고가 심상치 않다. 끊어볼까?`,opts:[
  {id:'try',label:'끊어본다',desc:'의지가 필요해요. 💌 응원이 큰 힘이 돼요'},
  {id:'keep',label:'그냥 계속한다',desc:'몸이 점점 상할 수 있어요'}]};
APPLY.quit={
 try:()=>{const p=.5-((S.smoke||0)+(S.drink||0))/300+S.trust/300;if(Math.random()<p){S.smoke=0;S.drink=0;applyFx({mental:3,happy:2,health:3});S.hist.push(`${S.year} 담배와 술을 끊었다`);return '독하게 마음먹고 끊어냈다! 몸이 한결 가벼워졌다. (건강 +3)'}S.smoke=Math.max(0,(S.smoke||0)-10);S.drink=Math.max(0,(S.drink||0)-10);applyFx({mental:-3});return '끊으려 했지만 쉽지 않았다. 그래도 조금은 줄었다. (멘탈 -3)'},
 keep:()=>'계속하기로 했다. 몸이 보내는 신호는 외면한 채…'
};
/* ---- 자영업·사업 루트: 가게 8종 ---- */
const SHOPS={
 chicken:{n:'치킨집',ico:'🍗',cost:150,inc:1.0,vol:1.0,desc:'배달과 야식 수요가 꾸준해요. 경쟁이 치열해요'},
 pizza:{n:'피자집',ico:'🍕',cost:180,inc:1.05,vol:.9,desc:'단가가 높고 배달·포장이 강해요'},
 meat:{n:'고기집',ico:'🥩',cost:300,inc:1.35,vol:1.3,desc:'큰 투자, 큰 수익. 회식 손님이 핵심이에요'},
 burger:{n:'햄버거집',ico:'🍔',cost:200,inc:1.1,vol:.9,desc:'젊은 손님이 많고 회전율이 높아요'},
 cafe:{n:'카페',ico:'☕',cost:200,inc:.95,vol:.8,desc:'분위기와 단골이 중요해요'},
 snack:{n:'분식집',ico:'🍢',cost:100,inc:.8,vol:.7,desc:'적은 비용으로 시작할 수 있어요'},
 pcbang:{n:'PC방',ico:'🖥️',cost:400,inc:1.4,vol:1.1,desc:'큰 투자. 밤 손님이 많아요'},
 shop:{n:'온라인 쇼핑몰',ico:'📦',cost:80,inc:.9,vol:1.6,desc:'적은 비용, 대박과 쪽박의 폭이 커요'}
};
function kindOf(b){return (b&&b.kind)||Object.keys(SHOPS).find(k=>SHOPS[k].n===(b&&b.type))||'cafe'}
function bizKindNow(){return S.biz?kindOf(S.biz):(S.stage==='trainee'&&S.trainee&&S.trainee.kind)||null}
const BIZEND={
 chicken:['치킨 프랜차이즈의 신화, 가맹점이 늘고 있다','동네 치킨 맛집, 단골이 줄을 선다','치킨 한 마리에 인생을 걸고 버티는 중'],
 pizza:['화덕 피자로 줄 서는 맛집이 되었다','동네 사람들이 사랑하는 피자집','도우를 반죽하며 하루하루 버틴다'],
 meat:['불판 앞에서 번 돈으로 건물까지 올렸다','회식 단골이 가득한 동네 고깃집','고깃값과 싸우며 불판을 지킨다'],
 burger:['줄 서는 수제버거로 체인을 꿈꾼다','학생들이 몰려드는 동네 버거집','치열한 햄버거 전쟁 속에서 버틴다'],
 cafe:['감성 가득한 카페가 지역 명소가 되었다','단골이 아끼는 동네 카페','커피 향 속에서 힘겹게 버틴다'],
 snack:['떡볶이 한 접시가 전설이 된 분식집','학생들의 추억이 된 동네 분식집','작은 분식집을 힘겹게 이어간다'],
 pcbang:['게이머들의 성지가 된 PC방','밤마다 불이 꺼지지 않는 PC방','손님 걱정에 밤을 새우는 PC방'],
 shop:['쇼핑몰이 대박을 터뜨려 사업가가 되었다','단골 고객이 늘어난 온라인 사장님','택배 박스 속에서 버티는 중']
};
const shopCost=(s,k)=>Math.round(SHOPS[k].cost*((s.trainee&&s.trainee.kind===k)?.7:1));
CH.shopType={title:'🏪 어떤 가게를 열까?',text:s=>'가게 종류를 고르고 창업 자금을 확인해야 한다.',opts:s=>Object.keys(SHOPS).map(k=>({id:k,label:`${SHOPS[k].ico} ${SHOPS[k].n} · ${shopCost(s,k)}만원`,desc:SHOPS[k].desc,lock:()=>(s.money<shopCost(s,k)&&s.family!=='rich')?`자금 ${shopCost(s,k)}만원이 필요해요`:null}))};
APPLY.shopType={};for(const k of Object.keys(SHOPS))APPLY.shopType[k]=()=>{S.bizPick=k;S.pending='shopMode';return `${SHOPS[k].ico} ${eul(SHOPS[k].n)} 열기로 했다.`};
CH.shopMode={title:'🤝 어떻게 시작할까?',text:s=>`${SHOPS[s.bizPick].n} 운영 방식을 정해야 한다.`,opts:s=>{const base=shopCost(s,s.bizPick);return [
 {id:'solo',label:`내 가게로 독립 창업 · ${base}만원`,desc:'비용이 적게 들지만 매출 변동이 커요',lock:()=>(s.money<base&&s.family!=='rich')?`자금 ${base}만원 필요`:null},
 {id:'franchise',label:`프랜차이즈 가맹 · ${base+100}만원`,desc:'가맹비가 들지만 본사 지원으로 안정적이에요',lock:()=>(s.money<base+100&&s.family!=='rich')?`자금 ${base+100}만원 필요`:null}]}};
function openShop(mode){
  const k=S.bizPick,sp=SHOPS[k],disc=!!(S.trainee&&S.trainee.kind===k);
  const cost=shopCost(S,k)+(mode==='franchise'?100:0);
  S.money=Math.max(0,S.money-cost);
  S.biz={kind:k,type:sp.n,mode,lvl:disc?1:0,neg:0,t:0,staff:0,promo:0,menu:0,delivery:0,branches:1};
  S.stage='biz';S.stageT=0;S.trainee=null;S.bizPick=null;
  S.hist.push(`${S.year} ${sp.n} ${mode==='franchise'?'프랜차이즈 가맹':'독립'} 창업`);
  applyFx({happy:5,spec:4});
  return `${sp.ico} ${eul(sp.n)} 열었다! 이제 사장님이다. (-${cost}만원${disc?', 수련 경력 인정':''})`;
}
APPLY.shopMode={solo:()=>openShop('solo'),franchise:()=>openShop('franchise')};
CH.shopLearn={title:'🍳 어떤 가게에서 일을 배울까?',text:s=>'대학 대신 장사의 길을 택했다. 일을 배울 가게를 골라야 한다.',opts:Object.keys(SHOPS).map(k=>({id:k,label:`${SHOPS[k].ico} ${SHOPS[k].n}`,desc:SHOPS[k].desc}))};
APPLY.shopLearn={};for(const k of Object.keys(SHOPS))APPLY.shopLearn[k]=()=>{S.trainee.kind=k;S.hist.push(`${S.year} ${SHOPS[k].n}에서 일을 배우기 시작`);return `${SHOPS[k].ico} ${SHOPS[k].n}에서 일을 배우기 시작했다. 월급을 모아 내 가게를 꿈꾼다.`};
CH.traineeDone={title:'🎓 장사 수련을 마쳤다',text:s=>`${eun(s.name)} 이제 가게 운영을 어느 정도 배웠다. 어떻게 할까?`,opts:[
 {id:'open',label:'독립해서 내 가게를 연다',desc:'수련 경력으로 창업 비용이 30% 줄고 시작 레벨이 올라요'},
 {id:'more',label:'조금 더 배운다',desc:'기술과 자금을 더 쌓아요'}]};
APPLY.traineeDone={
 open:()=>{S.bizPick=S.trainee.kind;S.pending='shopMode';return '독립을 결심했다. 어떤 방식으로 시작할까?'},
 more:()=>{S.trainee.skill=6;applyFx({spec:2});return '조금 더 배우기로 했다. 서두르지 않기로 했다.'}
};
CH.bizManage={title:'🏪 가게 운영 회의',text:s=>`${s.biz?s.biz.type:'가게'} 운영 ${Math.floor((s.biz?s.biz.t:0)/4)}년 차. 이번에 힘을 쏟을 곳은?`,opts:s=>{const b=s.biz||{};return [
 {id:'hire',label:'직원 고용',desc:'계절당 인건비 60만원, 매출 +110. 사장님의 멘탈이 편해져요',lock:()=>(b.staff||0)>=3?'직원은 최대 3명':null},
 {id:'sns',label:'SNS·광고 홍보',desc:'-40만원. 4계절 동안 매출이 올라요',lock:()=>s.money<40?'자금 40만원 필요':null},
 {id:'menu',label:'신메뉴·상품 개발',desc:'-30만원. 매출이 영구히 조금 늘어요',lock:()=>s.money<30?'자금 30만원 필요':null},
 {id:'delivery',label:'배달앱 입점',desc:'배달 매출 +120 (수수료 포함). 음식점만 가능해요',lock:()=>b.delivery?'이미 입점했어요':(['shop','pcbang'].includes(kindOf(b))?'이 업종은 배달이 어려워요':null)},
 {id:'expand',label:'2호점 확장',desc:'-400만원. 매출이 크게 늘지만 관리 부담이 커져요',lock:()=>(b.branches||1)>=(b.group?8:3)?(b.group?'최대 8호점':'최대 3호점'):(s.money<400?'자금 400만원 필요':null)},
 {id:'group',label:'🏙️ 그룹 설립 (재벌 루트)',desc:'-3000만원 · 매출이 몇 배로 · 계열사를 거느려요',lock:()=>b.group?'이미 그룹을 세웠어요':((b.branches||1)<3?'3호점까지 확장해야 해요':(s.money<3000?'자금 3000만원 필요':null))},
 {id:'keep',label:'지금처럼 운영',desc:'특별한 변화 없이 안정적으로'}]}};
APPLY.bizManage={
 hire:()=>{S.biz.staff=(S.biz.staff||0)+1;applyFx({mental:2});return '직원을 고용했다. 혼자일 때보다 숨통이 트였다. (매출 +110, 인건비 60)'},
 sns:()=>{S.money=Math.max(0,S.money-40);S.biz.promo=4;applyFx({social:2});return 'SNS와 광고에 투자했다. 손님이 늘어날 것 같다. (-40만원)'},
 menu:()=>{S.money=Math.max(0,S.money-30);S.biz.menu=(S.biz.menu||0)+1;applyFx({spec:2});return '신메뉴를 개발했다. 단골들의 반응이 뜨겁다. (-30만원)'},
 delivery:()=>{S.biz.delivery=1;return '배달앱에 입점했다. 주문 알림이 쉴 새 없이 울린다.'},
 expand:()=>{S.money=Math.max(0,S.money-400);S.biz.branches=(S.biz.branches||1)+1;applyFx({spec:4,mental:-3,happy:4});S.hist.push(`${S.year} ${S.biz.branches}호점 오픈`);return `${S.biz.branches}호점을 열었다! 사업가가 된 기분이다. (-400만원)`},
 group:()=>{S.money=Math.max(0,S.money-3000);S.biz.group=1;applyFx({spec:8,happy:12,mental:-3});S.hist.push(`${S.year} 그룹 설립, 재벌의 길`);return '🏙️ 3천만 원을 들여 그룹을 세웠다. 계열사 간판이 하나둘 올라가고, 사옥 꼭대기 층에 회장실이 생겼다. 이제 한 가게의 사장이 아니라 그룹의 총수다. (행복 +12, 스펙 +8)'},
 keep:()=>'지금처럼 안정적으로 운영하기로 했다.'
};
/* ---- 밤 문화 · 소개팅 · 과팅 · 연인의 바람 · 범죄와 처벌 ---- */
Object.assign(SAY_OK,{
 club:['클럽? 한번 가보자!','오늘은 음악에 취해볼래.'],hunting:['한잔하러 가볼까.','오늘 분위기 좋은데?'],
 blind:['소개팅… 떨리지만 나가볼게.','좋은 사람이면 좋겠다.'],gwating:['과팅이라니, 설렌다!','우리 과 친구들이랑 같이 가자.'],
 steal:['…한 번만이야.'],murder:['…돌이킬 수 없겠지.']
});
Object.assign(SAY_NO,{club:['시끄러운 건 싫어.'],hunting:['그런 데는 좀…'],blind:['소개팅은 부담돼.'],gwating:['과팅은 쑥스러워.'],steal:['그건 안 돼.'],murder:['그것만은 안 돼.']});
NARR.club=n=>pick([`${ga(n)} 클럽에서 음악에 몸을 맡기고 밤새 춤췄다. 🪩`,`${eun(n)} 친구들과 클럽 입구에서 줄을 서 들어갔다. 🪩`]);
NARR.hunting=n=>pick([`${ga(n)} 헌팅포차에서 친구들과 어울렸다. 말을 거는 사람들도 있었다. 🍻`,`${eun(n)} 포장마차 같은 포차에서 시끌벅적한 밤을 보냈다. 🍻`]);
NARR.blind=n=>pick([`${ga(n)} 소개팅에 나갔다. 어색한 인사가 오갔다. 💝`,`${eun(n)} 떨리는 마음으로 소개팅 카페에 앉았다. 💝`]);
NARR.gwating=n=>pick([`${ga(n)} 과 친구들과 함께 과팅에 나갔다. 🎓`,`${eun(n)} 3대3 과팅에서 게임을 하며 분위기를 풀었다. 🎓`]);
NARR.steal=n=>`${eun(n)} 무리와 어울려 남의 물건에 손을 댔다. 🕶️ (범죄)`;
NARR.murder=n=>`${ga(n)} 돌이킬 수 없는 선을 넘었다… ⛓️ (중범죄)`;
CH.cheat={title:'💔 연인이 바람을 피우는 걸까?',text:s=>`${s.male?'여자친구':'남자친구'}의 행동이 수상하다. 어떻게 할까?`,opts:[
 {id:'confront',label:'직접 따져 묻는다',desc:'진실을 확인해요. 마음의 준비가 필요해요'},
 {id:'ignore',label:'모른 척하며 지켜본다',desc:'당장은 평화롭지만 마음이 곪을 수 있어요'},
 {id:'leave',label:'바로 이별을 통보한다',desc:'깔끔하게 끊어내요. 오해였다면 후회할 수도 있어요'},
 {id:'forgive',label:'믿어보기로 한다',desc:'사실이라면 상처가 남을 수 있어요'}]};
APPLY.cheat={
 confront:()=>{if(S.cheatTrue){S.partner=false;applyFx({mental:-10,happy:-12});S.hist.push(`${S.year} 연인의 바람으로 이별`);return '따져 묻자 결국 인정했다… 이별했다. (행복 -12, 멘탈 -10)'}applyFx({mental:3,happy:2});return '오해였다. 서로 마음을 확인하고 더 가까워졌다. (멘탈 +3)'},
 ignore:()=>{S.cheatPending=2;applyFx({mental:-4});return '모른 척했다. 마음 한구석이 계속 불편하다. (멘탈 -4)'},
 leave:()=>{S.partner=false;if(S.cheatTrue){applyFx({mental:-6,happy:-6});S.hist.push(`${S.year} 연인의 바람으로 이별`);return '이별을 통보했다. 상처는 깊지만 후회는 없다. (행복 -6, 멘탈 -6)'}applyFx({mental:-6,happy:-10});S.hist.push(`${S.year} 오해로 이별`);return '알고 보니 오해였다… 이별을 통보한 걸 후회한다. (행복 -10)'},
 forgive:()=>{if(S.cheatTrue){S.cheated=(S.cheated||0)+1;applyFx({happy:-6,mental:-5});return '믿어보기로 했지만 마음에 균열이 생겼다. (행복 -6, 멘탈 -5)'}applyFx({happy:3,mental:2});return '믿어준 덕분에 오해가 풀렸다. (행복 +3)'}
};
/* ---- 가족: 결혼 후 아이 ---- */
const KID_M=['하준','도현','이안','지호','민재','서진'],KID_F=['서아','지안','하윤','이서','수아','아린'];
function addKid(s){
  s.kidsList=s.kidsList||[];const male=Math.random()<.5,nm=pick(male?KID_M:KID_F);
  s.kidsList.push({name:nm,male,born:s.year,bond:40});s.kids=s.kidsList.length;
  s.hist.push(`${s.year} 새 식구 ${nm}${batch(nm)?'이':''}가 생겼다`);
  if(!s.pending&&s.kidsList.length===1)s.pending='parenting';
}
function ensureKids(){
  if(!S)return;S.kidsList=S.kidsList||[];
  while(S.kids>S.kidsList.length){const male=Math.random()<.5;S.kidsList.push({name:pick(male?KID_M:KID_F),male,born:Math.max(2019,S.year-1),bond:40})}
}
Object.assign(SAY_OK,{family:['오늘은 아이랑 놀아줘야지.','아이 웃음소리가 제일 좋아.']});Object.assign(SAY_NO,{family:['오늘은 좀 피곤해…']});
NARR.family=n=>pick([`${ga(n)} 아이와 블록을 쌓으며 하루종일 놀아줬다. 👨‍👩‍👧`,`${eun(n)} 아이에게 동화책을 읽어줬다. 📖`,`${ga(n)} 아이 손을 잡고 동네를 산책했다. 🌳`]);
CH.parenting={title:'👶 새 식구, 어떻게 키울까?',text:s=>{const k=(s.kidsList||[])[0];return `${k?k.name:'아이'}${k&&batch(k.name)?'이':'가'} 가족이 되었다. 육아 방식을 정해야 한다.`},opts:[
 {id:'self',label:'직접 돌본다 (육아휴직·전업 육아)',desc:'아이와 유대가 깊어지지만 수입과 커리어가 줄어요'},
 {id:'daycare',label:'어린이집·돌봄 서비스를 이용한다',desc:'비용이 들지만 일과 육아를 병행할 수 있어요'},
 {id:'family',label:'양가 부모님께 도움을 받는다',desc:'비용은 적지만 가족 간 갈등이 생길 수 있어요'}]};
APPLY.parenting={
 self:()=>{S.parenting='self';for(const k of S.kidsList)k.bond=cl(k.bond+12);S.hist.push(`${S.year} 직접 육아를 택했다`);return '직접 아이를 돌보기로 했다. 힘들지만 소중한 시간이다. (유대 +12)'},
 daycare:()=>{S.parenting='daycare';S.hist.push(`${S.year} 돌봄 서비스를 이용하기로 했다`);return '어린이집과 돌봄 서비스를 이용하기로 했다. 일과 육아의 균형을 찾아간다.'},
 family:()=>{S.parenting='family';S.hist.push(`${S.year} 양가 도움으로 육아`);return '양가 부모님께 도움을 받기로 했다. 든든하지만 조율이 필요하다.'}
};
Object.assign(SAY_OK,{hit:['…한 대만 때리면 돼.']});Object.assign(SAY_NO,{hit:['그건 안 돼.']});
NARR.hit=n=>`${ga(n)} 홧김에 옆에 있던 친구를 때렸다. 👊 (학교폭력)`;
const PEN=['서면 사과와 교내 봉사','학교 봉사와 출석 정지','강제 전학 처분'];
function penalize(){const r=Math.min(Math.max(S.record||1,1),3);if(r===1)playD('schoolservice');else if(r===2)playD('schoolsuspend');if(r===1)applyFx({mental:-2});else if(r===2)applyFx({grade:-4,mental:-3});else applyFx({grade:-6,mental:-5,social:-6});return PEN[r-1]}
function prisonName(p){return !p?'교도소':p.kind==='juvie'?'소년원':p.kind==='army'?'육군교도소':'교도소'}
function startCrime(kind){
  S.crime={kind,att:null,army:S.stage==='army'};S.milCase=S.stage==='army';S.crimeRec=(S.crimeRec||0)+1;S.pending='police';
  V.act='police';V.start=performance.now();V.until=V.start+SCENE_MS;
  addLog(kind==='theft'?'🚔 도둑질하다 경찰에 붙잡혔다…':kind==='assault'?'🚔 친구를 크게 다치게 해 경찰에 신고됐다. 피해 학생은 병원에 실려 갔다…':kind==='fraud'?'🚔 사기 가담 혐의로 경찰에 붙잡혔다…':kind==='dui'?'🚔 음주운전 사고로 경찰에 붙잡혔다. 큰 사고였다…':'🚔 돌이킬 수 없는 일이 벌어졌다. 한 사람의 목숨이 사라졌고, 경찰이 찾아왔다…','big');
  applyFx({mental:-10,happy:-8});
}
CH.police={title:'🚔 경찰서에서 조사를 받는다',text:s=>{const k=(s.crime||{}).kind;if(k==='fraud')return '사기 가담 혐의로 경찰서에 연행됐다. 많은 사람의 삶을 무너뜨린 책임이 무겁게 다가온다.';if(k==='dui')return '음주운전 사고로 경찰서에 연행됐다. 피해자의 상태가 마음을 짓누른다.';if((s.crime||{}).army)return '헌병대에 연행되어 조사를 받는다. 군 형법에 따라 군사법원에서 재판을 받게 된다. 모든 것이 무너지는 순간이다.';return k==='theft'?'절도 혐의로 경찰서에 연행됐다. 조사를 받는 태도에 따라 결과가 달라질 수 있다.':k==='assault'?'폭행·상해 혐의로 경찰서에 불려 왔다. 피해 학생의 부모님이 고소했다.':'중대한 범죄 혐의로 경찰서에 연행됐다. 모든 것이 무너지는 순간이다.'},opts:[
 {id:'confess',label:'모든 것을 자백하고 반성한다',desc:'형량이 줄어들 수 있어요'},
 {id:'lawyer',label:'변호사를 선임한다',desc:'-300만원. 형량이 크게 줄어들어요',lock:s=>(s.money<300&&s.family!=='rich')?'변호사 선임비 300만원 필요':null},
 {id:'silent',label:'묵비권을 행사한다',desc:'불리하게 작용할 수도 있어요'},
 {id:'deny',label:'혐의를 부인한다',desc:'증거가 있다면 형량이 더 늘어나요'}]};
APPLY.police={
 confess:()=>{S.crime.att='confess';S.pending='trial';applyFx({mental:-4});return '모든 것을 자백했다. 눈물이 앞을 가렸다.'},
 lawyer:()=>{S.crime.att='lawyer';S.money=Math.max(0,S.money-300);S.pending='trial';return '변호사를 선임했다. (-300만원)'},
 silent:()=>{S.crime.att='silent';S.pending='trial';applyFx({mental:-2});return '묵비권을 행사했다. 차가운 조사실의 시간이 길게 흘렀다.'},
 deny:()=>{S.crime.att='deny';S.pending='trial';applyFx({mental:-3});return '혐의를 부인했다. 하지만 증거가 쌓여 간다…'}
};
CH.trial={title:'⚖️ 재판',text:s=>(s.crime&&s.crime.army)?'군사법원에서 재판이 열렸다. 결과를 받아들일 시간이다.':'재판 날이 왔다. 결과를 받아들일 시간이다.',opts:[{id:'attend',label:'재판에 출석한다',desc:'판결을 기다려요'}]};
function verdict(){
  const c=S.crime,juv=(S.year-2000)<19,wasSchool=['middle','high'].includes(S.stage);
  const base=juv?({theft:2,assault:3,homicide:10,fraud:5,dui:3}[c.kind]||2):({theft:4,assault:6,homicide:28,fraud:10,dui:6}[c.kind]||4);
  const f=({confess:.7,lawyer:.55,deny:1.25,silent:1.1}[c.att]||1)*(['parent','partner'].includes(c.victim)?1.25:1);
  const years=Math.max(1,Math.round(base*f*(.8+Math.random()*.5)*(1+((S.crimeRec||1)-1)*.2)));
  V.act='court';V.start=performance.now();V.until=V.start+SCENE_MS;
  if((c.kind==='theft'||c.kind==='assault'||c.kind==='dui')&&years<=2&&(c.att==='confess'||c.att==='lawyer')){
    S.felony=true;S.crime=null;applyFx({mental:-6,happy:-6});S.hist.push(`${S.year} ${({assault:'상해',dui:'음주운전'}[c.kind]||'절도')}로 재판을 받고 ${juv?'보호관찰 처분':'집행유예'}`);
    return juv?'재판 결과 보호관찰 처분을 받았다. 다시는 같은 일을 반복하지 않겠다고 다짐했다. (멘탈 -6)':'재판부는 집행유예를 선고했다. 감옥에는 가지 않았지만 전과가 남는다. (멘탈 -6)';
  }
  if(wasSchool)S.hist.push(`${S.year} 학교를 떠나게 되었다`);
  const mil=!!c.army;
  S.biz=null;S.job=null;S.stage='prison';S.stageT=0;S.felony=true;S.crime=null;
  if(mil){S.armyLeft=0;S.prev=null}
  S.prison={left:years,total:years,kind:mil?'army':juv?'juvie':'prison'};
  applyFx({mental:-12,happy:-12});
  S.hist.push(`${S.year} ${mil?'군사법원 재판, 육군교도소 수감':juv?'소년원 송치':'징역형 선고'} (${years}계절)`);
  if(mil)return `군사법원은 징역 ${years}계절(약 ${(years/4).toFixed(1)}년)을 선고했다… 육군교도소로 이송됐다. (멘탈 -12, 행복 -12)`;
  return `${juv?'소년원 송치':'징역'} ${years}계절(약 ${(years/4).toFixed(1)}년)을 선고받았다… ${juv?'소년원':'교도소'}의 문이 닫혔다. (멘탈 -12, 행복 -12)`;
}
APPLY.trial={attend:()=>verdict()};
CH.tempt={title:'😈 무리의 제안',text:s=>`무리가 돈이 되는 "큰 건"을 제안했다. ${eun(s.name)} 어떻게 할까?`,opts:[
 {id:'join',label:'함께 훔친다',desc:'돈이 되지만 경찰에 잡힐 위험이 커요'},
 {id:'refuse',label:'거절하고 발을 뺀다',desc:'위험한 일에서 한 발 물러나요'}]};
APPLY.tempt={
 join:()=>{const g=ri(60,140);S.money+=g;S.delinq=cl((S.delinq||0)+8);if(Math.random()<.5){startCrime('theft');return `남의 물건에 손을 댔다. (+${g}만원)`}return `무사히 넘어갔다. (+${g}만원) 하지만 불안이 가시지 않는다.`},
 refuse:()=>{S.delinq=Math.max(0,(S.delinq||0)-5);applyFx({mental:2});return '거절했다. 무리의 눈초리가 따가웠지만 마음은 편했다. (일탈 지수 -5)'}
};
CH.prepFail={title:'😔 불합격… 어떻게 할까?',text:s=>`${eun(s.name)} ${(s.prep||{}).title||''} 시험에서 떨어졌다. 다시 도전할 수도, 다른 길을 찾을 수도 있다.`,opts:[
  {id:'retry',label:'한 번 더 도전',desc:'3계절 더 준비해요. 이전 공부가 일부 남아요',lock:s=>remain()<3?'남은 시간이 부족해요':null},
  {id:'giveup',label:'시험을 접고 취업 준비',desc:'다른 길로 방향을 틀어요'}]};
APPLY.prepFail={
 retry:()=>{S.prep.left=3;S.prep.tries=(S.prep.tries||0)+1;S.prep.prog*=.6;applyFx({mental:-3});return '한 번 더 도전하기로 했다. 이를 악물었다.'},
 giveup:()=>{S.stage='hunt';S.stageT=0;S.title=null;S.pathBonus=0;S.prep=null;applyFx({mental:-4});S.hist.push(`${S.year} 시험을 접고 취업 준비`);return '시험을 접고 취업을 준비하기로 했다.'}
};
const COMP=[
 {n:'대기업',pay:700,req:95,desc:'높은 연봉과 간판. 야근과 경쟁이 심해요'},
 {n:'외국계 기업',pay:650,req:85,desc:'수평적 문화와 높은 연봉',lock:s=>s.spec<20?'스펙 20 이상 필요':null},
 {n:'공기업·공공기관',pay:560,req:76,desc:'안정적이고 칼퇴가 가능해요'},
 {n:'중견기업',pay:500,req:66,desc:'균형 잡힌 연봉과 안정성'},
 {n:'중소기업',pay:380,req:46,desc:'작지만 폭넓게 배워요'},
 {n:'스타트업',pay:320,req:38,desc:'적은 월급, 큰 성장. 대박이 날 수도 있어요!'},
 {n:'계약직·프리랜서',pay:260,req:30,desc:'일단 경력부터 쌓아요'}
];
const COMPFX={'대기업':{mental:-1},'외국계 기업':{spec:1},'공기업·공공기관':{mental:1,happy:1},'스타트업':{mental:-1,spec:1},'계약직·프리랜서':{mental:-1}};
CH.company={title:'🏢 어느 회사로 갈까?',text:s=>`여러 곳에서 합격 통보를 받았다.${s.title?` (${s.title} 직무)`:''} 회사 종류를 골라야 한다.`,opts:s=>COMP.map(c=>({id:c.n,label:`${c.n} · 월 ${c.pay}만원`,desc:c.desc,lock:()=>(s.offer||0)<c.req?'서류 탈락 (점수 부족)':(c.lock?c.lock(s):null)}))};
APPLY.company={};
for(const c of COMP)APPLY.company[c.n]=()=>{S.job={tier:c.n,pay:c.pay,title:S.title||null};S.stage='job';S.stageT=0;S.offer=null;S.hist.push(`${S.year} ${c.n}${S.title?' '+S.title:''} 입사`);applyFx({happy:12,mental:6});return `${c.n}${S.title?' '+S.title:''}(으)로 입사했다! 🎉`};
function showChoice(){
  const el=$('choice');
  if(!S||!S.pending||S.over){el.hidden=true;window._lastChoice=null;return}
  const c=CH[S.pending];if(!c){S.pending=null;el.hidden=true;return}
  const os0=optsOf(c);
  if(os0.length&&os0.every(o=>o.lock&&o.lock(S))){S.pending=null;addLog('(선택할 수 있는 항목이 없어 다음으로 넘어갔다)','');save();el.hidden=true;return}
  el.hidden=false;
  el.innerHTML=`<div class="box${c.grid?' grid'+c.grid:''}"><h2>${c.title}</h2><p>${c.text(S)}</p>${optsOf(c).map((o,i)=>{const why=o.lock?o.lock(S):null;return `<button class="opt" data-i="${i}" title="${(why?'🔒 '+why:o.desc||'').replace(/"/g,'&quot;')}" ${why?'disabled':''}><b>${o.label}</b><br><span>${why?'🔒 '+why:o.desc}</span></button>`}).join('')}</div>`;
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>chooseOption(+b.dataset.i));
  if(window._lastChoice!==S.pending){window._lastChoice=S.pending;if(typeof EVK!=='undefined'&&EVK[S.pending]&&EVK[S.pending][3]){V.act=EVK[S.pending][3];V.start=performance.now();V.until=V.start+120000}try{el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
}
function chooseOption(i){
  const id=S.pending,c=CH[id],o=c&&optsOf(c)[i];
  if(!o||(o.lock&&o.lock(S)))return;
  S.pending=null;window.__choiceDoneAt=performance.now();
  const msg=APPLY[id][o.id]();
  addLog(`🧭 ${o.label}`,'god');
  if(msg)addLog(msg,'big');
  save();render();
}

