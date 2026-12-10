/* ===== 상태 ===== */
let S=null,AI_ON=false,LAST=null;
const SURN=['김','이','박','최','정','강','조','윤','장','임'];
const BOY=['민준','서준','도윤','지훈','현우','준호','시우','건우','우진','태양'];
const GIRL=['서연','지우','하은','수빈','지민','예린','서윤','채원','다은','하린'];
const REGIONS=[
 {n:'서울',w:9,fx:{spec:3,social:2},tier:6,job:6},{n:'경기',w:25,fx:{spec:2},tier:4,job:4},{n:'인천',w:6,fx:{spec:1},tier:3,job:3},
 {n:'부산',w:7,fx:{happy:2},tier:1,job:1},{n:'대구',w:5,fx:{},tier:0,job:0},{n:'광주',w:3,fx:{},tier:0,job:0},
 {n:'대전',w:3,fx:{spec:1},tier:1,job:1},{n:'울산',w:2,fx:{},tier:0,job:1},{n:'강원',w:3,fx:{health:2,happy:1},tier:-2,job:-3},
 {n:'충북',w:3,fx:{},tier:-1,job:-1},{n:'충남',w:4,fx:{},tier:-1,job:-1},{n:'전북',w:3,fx:{},tier:-1,job:-2},
 {n:'전남',w:3,fx:{health:1},tier:-2,job:-3},{n:'경북',w:5,fx:{},tier:-1,job:-1},{n:'경남',w:6,fx:{},tier:-1,job:-1},
 {n:'제주',w:1,fx:{happy:3},tier:-3,job:-4}
];
const FAM={
 rich:{label:'부유한 집안',icon:'🏰',money:150,fx:{grade:5,spec:4,happy:5,mental:4,health:2},allow:[50,150],hist:'부유한 집안에서 태어난',say:'부잣집에서 태어났어. 부족한 건 없는데… 뭘 하며 살아야 할까.'},
 mid:{label:'평범한 집안',icon:'🏠',money:30,fx:{},allow:[20,60],hist:'평범한 집안에서 태어난',say:'평범한 집에서 컸어. 그래서 더 잘 살고 싶어.'},
 poor:{label:'어려운 집안',icon:'🏚️',money:5,fx:{grade:-3,mental:-5,happy:-4,health:-2},allow:[8,20],hist:'넉넉하지 않은 집안에서 태어난',say:'집이 많이 낡았어. 그래도 잘 살아볼 거야.'}
};
const fam=()=>FAM[S.family]||FAM.mid;
const regOf=()=>REGIONS.find(r=>r.n===S.region)||{tier:0,job:0};
const regT=()=>regOf().tier*.8;
const jobBonus=()=>regOf().job+({rich:6,mid:0,poor:-3}[S.family]||0)+((MAJ[S.major]||{}).job||0)+(S.hsType==='tech'&&!S.tier?8:0)+(S.pathBonus||0)+(S.degree?10:0)-(S.record||0)*4-((S.delinq||0)>=50?8:0)-(S.felony?30:0);
let pickFamily=()=>{const r=Math.random();return r<.2?'rich':r<.75?'mid':'poor'};
let pickRegion=()=>{let t=REGIONS.reduce((s,r)=>s+r.w,0)*Math.random();for(const r of REGIONS){if((t-=r.w)<=0)return r}return REGIONS[1]};
const TRAITS={
 extro:{n:'활발함',ico:'😄',desc:'사람을 좋아하고 금방 친해져요'},
 shy:{n:'소심함',ico:'😳',desc:'낯을 가리고 마음이 여려요'},
 diligent:{n:'성실함',ico:'📚',desc:'계획을 세우고 꾸준히 해요'},
 lazy:{n:'게으름',ico:'😴',desc:'귀찮은 건 질색이에요'},
 optimistic:{n:'낙천적',ico:'🌈',desc:'힘든 일도 금방 털어내요'},
 sensitive:{n:'예민함',ico:'🥀',desc:'작은 일에도 마음이 크게 흔들려요'},
 adventurous:{n:'모험심',ico:'🧭',desc:'새로운 것에 끌리고 충동적이에요'},
 careful:{n:'신중함',ico:'🔍',desc:'꼼꼼하고 위험을 피해요'}
};
const hasT=id=>!!(S&&S.traits&&S.traits.includes(id));
const DREAMS=['간호사','개발자','크리에이터','경찰관','요리사','디자이너','교사','배우','축구선수','가수'];

function newLife(){
  const male=Math.random()<.5, g=pick(male?BOY:GIRL), full=pick(SURN)+g;
  const all=['study','exercise','parttime','rest','hangout','travel','date','game','jobprep'];
  const likes=[],pool=[...all];
  for(let i=0;i<3;i++){likes.push(pool.splice(ri(0,pool.length-1),1)[0])}
  const dislikes=[pool.splice(ri(0,pool.length-1),1)[0]];
  S={male,name:g,full,year:START_YEAR,season:0,mo:0,stage:'middle',stageT:0,prev:null,armyLeft:0,
    grade:ri(35,60),health:ri(55,80),mental:ri(55,80),social:ri(35,65),happy:ri(50,75),spec:ri(0,8),money:30,
    docile:ri(15,80),trust:30,likes,dislikes,partner:false,married:false,kids:0,biz:null,dead:null,dep:0,crisis:0,cheered:false,recent:[],dream:null,tier:null,job:null,prog:0,
    power:MAX_POWER,cmds:0,queued:null,inspired:false,flags:{},hist:[`2013 ${full}, 중학교 입학`],log:[],speech:null,over:false};
  S.look=randomLook(male);
  const reg=pickRegion(),fb=FAM[pickFamily()];
  S.family=Object.keys(FAM).find(k=>FAM[k]===fb);S.region=reg.n;
  for(const k in fb.fx)S[k]=cl(S[k]+fb.fx[k]);
  for(const k in reg.fx)S[k]=cl(S[k]+reg.fx[k]);
  S.money=fb.money;
  const pairs=[['extro','shy'],['diligent','lazy'],['optimistic','sensitive'],['adventurous','careful']];
  S.traits=[...pairs].sort(()=>Math.random()-.5).slice(0,2).map(p=>pick(p));
  const TS={extro:{social:8},shy:{social:-8},diligent:{grade:5},lazy:{grade:-4},optimistic:{mental:6},sensitive:{mental:-6},adventurous:{happy:2},careful:{money:10}};
  for(const t of S.traits)for(const k in TS[t])S[k]=k==='money'?S[k]+TS[t][k]:cl(S[k]+TS[t][k]);
  S.hist[0]=`2013 ${reg.n}에서 ${fb.hist} ${full}, 중학교 입학`;
  S.speech=`(교복이 크다…) 안녕, 나는 ${g}. ${reg.n}에서 태어났어. ${fb.say} 내 성격은 ${S.traits.map(t=>TRAITS[t].n).join(', ')}이래. 어디선가 누가 보고 있는 느낌이 들어.`;
  save();render();
}
/* 💾 저장·불러오기. 판 버전(SAVE_V)·깨진 판 보관·불러온 판 고치기는 03b-save-safety.js */
function save(){
  try{if(S)S.v=SAVE_V}catch(e){}
  try{localStorage.setItem('god_life_v1',JSON.stringify(S));window.__saveFail=0}
  catch(e){   /* 저장 공간이 꽉 찼을 때 조용히 멈추지 않고 한 번 알린다 */
    if(!window.__saveFail){window.__saveFail=1;console.warn('save failed',e);
      try{addLog('⚠️ 저장 공간이 부족해 이번 달을 저장하지 못했어요. 브라우저의 사이트 데이터를 조금 비우면 다시 저장돼요.','big')}catch(_){}}
  }
}
function load(){
  let raw=null;try{raw=localStorage.getItem('god_life_v1')}catch(e){return false}
  if(!raw)return false;
  let s=null;try{s=JSON.parse(raw)}catch(e){}
  if(!saveShapeOk(s)){   /* 깨진 판은 버리지 않고 따로 보관한 뒤 새 인생으로 */
    try{localStorage.setItem('god_life_v1_bad',raw);localStorage.removeItem('god_life_v1')}catch(e){}
    window.__saveFix=['저장된 판을 읽을 수 없어 따로 보관하고(god_life_v1_bad) 새 인생을 시작했어요.'];
    console.warn('[save] 깨진 판을 god_life_v1_bad 에 보관했어요');return false;
  }
  S=s;return true;
}

const STAGE_N={middle:'중학생',high:'고등학생',dropM:'중퇴 · 사회 초년생',dropH:'자퇴생 · 알바 인생',gap:'입시 실패 · 방황 중',univ:'대학생',army:'군 복무 중',hunt:'취업 준비생',job:'직장인'};
const age=()=>S.year-2000;
let label0=()=>S.stage==='prison'&&S.prison?`${prisonName(S.prison)} 수감 중`:S.stage==='trainee'&&S.trainee?`${S.trainee.kind&&SHOPS[S.trainee.kind]?SHOPS[S.trainee.kind].n+' ':''}가게 수련생`:S.stage==='prep'&&S.prep?`${S.prep.title} ${S.prep.kind==='artist'?'지망생':'시험 준비생'}`:S.stage==='grad'?'대학원생 (석사)':S.stage==='job'&&S.job&&S.job.title?`${S.job.tier==='전문직'?'':S.job.tier+' '}${S.job.title}`:S.stage==='hunt'&&S.title?`취업 준비생 (${S.title} 지망)`:S.stage==='high'&&S.hsType?`${STAGE_N.high} (${HS[S.hsType].n})`:S.stage==='biz'&&S.biz?`${S.biz.type} 사장님`:S.stage==='univ'&&S.tier?`${STAGE_N.univ} (${S.tier}${S.major?' · '+S.major:''})`:S.stage==='job'&&S.job?`${S.job.tier} 직장인`:STAGE_N[S.stage];
const label=()=>label0()+(S.stage==='univ'&&S.onLeave>0?' · 휴학 중':'');

