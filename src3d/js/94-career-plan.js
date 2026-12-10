/* ===== 🎯 고등학교 졸업: 직업이 정해진다 (인생 마을 전용) =====
 * 재능 분야 안의 직업 후보 중에서 지금 실력(학업·체력·외모·인맥 등)으로 갈 수 있는 길을 고른다.
 *  · 상 티어는 실력 70 이상, 중 티어는 40 이상, 하 티어는 조건이 없다. (분야마다 실력의 종류가 다르다)
 *  · 고른 직업은 대학 졸업 뒤 진로 선택에서 그 길 하나로 이어진다. (조건을 못 채우면 '일반 취업 준비'가 열려 있다)
 *  · 군·믿음 재능은 이 선택을 하지 않는다. (군은 20살 입대, 믿음은 중학교 때 길을 정한다 — 다음 단계) */
/* 분야별 '실력' 점수 (0~100) */
const CP_KEY={
  grade:{n:'학업',f:s=>s.grade},
  health:{n:'체력',f:s=>s.health},
  look:{n:'외모와 인맥',f:s=>Math.min(100,({S:90,A:78,B:52,C:28})[(s.look&&s.look.grade)||'B']+(s.social-50)*.4)},
  social:{n:'인맥',f:s=>s.social},
  mental:{n:'멘탈',f:s=>s.mental},
  sense:{n:'감각',f:s=>Math.min(100,s.mental*.6+(s.spec||0)*2)},
  hands:{n:'손재주와 인맥',f:s=>Math.min(100,(s.mental+s.social)/2+(s.spec||0))}
};
/* [직업 이름, 이모지, 실제 진로 길 id, 티어(2=상,1=중,0=하)] */
const CP_JOBS={
 med:{key:'grade',list:[['정신과 의사','🧠','psychiatrist',2,null,[['grade',80],['mental',50]]],['치과의사','🦷','dentist',2,null,[['grade',80],['health',50]]],['한의사','🌿','oriental',2,null,[['grade',80]]],['수의사','🐾','vetdoc',1,null,[['grade',60],['health',50]]],['약사','💊','pharm',1,null,[['grade',60]]],['간호사','💉','nurse',0,null,[['grade',30],['health',50]]]]},
 law:{key:'grade',list:[['법조인 (변호사부터)','⚖️','bar',2,null,[['grade',90]]],['외교관','🌐','diplomat',0,null,[['grade',30],['social',30]]],['정보요원','🕵️','spy',1,null,[['grade',60],['health',60]]],['경찰관','🚓','police',1,null,[['grade',50],['health',50]]],['소방관','🚒','firefighter',1,null,[['health',80]]],['정치인 (공무원부터)','🏛️','n_politician',1]]},
 fin:{key:'grade',list:[['회계·세무사','🧾','n_acct',2,null,[['grade',80]]],['금융인','💰','fin',1,null,[['grade',50]]]]},
 it:{key:'grade',list:[['개발자','💻','it',2,null,[['grade',80]]],['엔지니어','⚙️','eng',1,null,[['grade',60],['health',40]]],['건축·정비','🛠️','n_build',0,null,[['health',40]]]]},
 sport:{key:'health',list:[['축구선수','⚽','n_soccer',1,null,[['health',60],['social',40]]],['야구선수','⚾','n_baseball',1,null,[['health',60],['mental',50]]],['농구선수','🏀','n_basket',1,null,[['health',60],['social',40]]],['수영선수','🏊','n_swim',2,null,[['health',80]]]]},
 star:{key:'look',list:[['미스코리아','👑','miss',2,null,[['look',80],['health',80]],'female'],['아이돌','💫','idol',2,null,[['look',60],['health',60]]],['배우','🎭','actor',1,null,[['look',50]]],['마술사','🎩','magic',1,null,[['social',40]]],['곡예사','🎪','acro',0,null,[['health',40]]]]},
 music:{key:'sense',list:[['가수','🎤','singer',0,null,[]],['피아니스트','🎹','pianist',1,null,[['grade',50]]],['래퍼','🎧','rapper',1,null,[['social',50]]]]},
 media:{key:'social',list:[['크리에이터','📹','creator',1,null,[['social',40]]],['기자','📰','press',1,null,[['grade',60],['social',40]]],['프로게이머','🎮','n_gamer',0,null,[]]]},
 art:{key:'sense',list:[['영화감독','🎬','director',2,null,[['grade',50],['social',50]]],['화가·사진작가','🎨','n_paint',1,null,[]],['디자이너','🖌️','design',0,null,[['grade',50]]]]},
 sci:{key:'grade',list:[['극지 연구원','🧊','polar',2,null,[['grade',75]]],['해양 탐사원','🌊','ocean',2,null,[['grade',60]]],['NASA 연구원','🚀','n_nasa',2,null,[['grade',90]]]]},
 trip:{key:'grade',list:[['고고학자','🏺','arch',1,null,[['grade',60],['health',60]]],['승무원','✈️','n_air',1,null,[['grade',40],['health',40]]],['여행 가이드','🧳','guide',0,null,[]]]},
 edu:{key:'grade',list:[['교사','📚','teacher',2,null,[['grade',70]]],['상담원','💬','n_lib',0,null,[]]]},
 cook:{key:'hands',list:[['소믈리에','🍷','somm',2,null,[['grade',60],['social',50]]],['요리','🍳','n_cook',1,null,[['health',40]]],['바리스타','☕','barista',0,null,[]]]},
 care:{key:'hands',list:[['미용사','💇','stylist',1,null,[['grade',40],['health',40]]],['농부','🌾','n_farm',1,null,[['health',60]]],['어린이집 교사','👶','n_child',0,null,[]]]}
};
const CP_TIER=['기본 길','중간 길','상위 길'],CP_NEED=[0,40,70];
function cpAllPaths(){const a=[];for(const ps of Object.values(PATHS))a.push(...ps);return a.concat(window.COMMON_PATHS||[])}
const cpFind=id=>cpAllPaths().find(p=>p.id===id);
function cpOptions(){
  const def=CP_JOBS[S.talent];if(!def)return [];
  return def.list.map((j,i)=>{
    if(j[5]){const RN={grade:'학업',health:'체력',social:'인맥',mental:'멘탈',look:'외모'};const reqs=j[5];const miss=reqs.filter(([k,v])=>Math.round(CP_KEY[k].f(S))<v);
      const need=reqs.length?reqs.map(([k,v])=>`${RN[k]} ${v} 이상`).join(' · '):'조건 없음';const cur=reqs.map(([k])=>`${RN[k]} ${Math.round(CP_KEY[k].f(S))}`).join(' · ');
      const fOnly=j[6]==='female';return {id:'j'+i,label:`${j[1]} ${j[0]}`,desc:`${CP_TIER[j[3]]} · ${fOnly?'여성만 · ':''}${need}${reqs.length?` (지금 ${cur})`:''}`,lock:()=>fOnly&&S.male!==false?'여성만 도전할 수 있어요':(miss.length?`${need} 필요해요 (지금 ${cur})`:null),_j:j}}
    const ks=j[4]||[def.key];const K=ks.length>1?{n:'운동·외모',f:s=>(CP_KEY[ks[0]].f(s)+CP_KEY[ks[1]].f(s))/2}:CP_KEY[ks[0]];const val=Math.round(K.f(S));
    return {id:'j'+i,label:`${j[1]} ${j[0]}`,desc:`${CP_TIER[j[3]]} · ${K.n} ${CP_NEED[j[3]]?CP_NEED[j[3]]+' 이상 필요':'조건 없음'} (지금 ${val})`,lock:()=>val<CP_NEED[j[3]]?`${K.n} ${CP_NEED[j[3]]} 이상 필요해요 (지금 ${val})`:null,_j:j}});
}
CH.sl_plan={title:'🎯 고등학교를 졸업한다. 어떤 직업을 꿈꿀까?',grid:3,text:s=>{const t=(typeof TALENT_BY!=='undefined'&&TALENT_BY[s.talent])||{};return `${s.name}의 재능은 「${t.field}: ${t.name}」이다. 지금까지 쌓은 실력으로 갈 수 있는 길이 보인다. 조건을 못 채운 길은 잠겨 있다.`},opts:s=>cpOptions()};
APPLY.sl_plan=new Proxy({},{get:(t,k)=>()=>{
  const o=cpOptions().find(x=>x.id===k);if(!o)return '꿈을 정하지 못한 채 졸업했다.';
  const j=o._j;S.slPlan={name:j[0],ico:j[1],path:j[2],tier:j[3]};S.pending='after';
  S.hist.push(`${S.year} 🎯 진로 결정: ${j[0]}`);applyFx({happy:3,mental:2});
  return `${j[1]} ${j[0]}의 꿈을 품고 고등학교를 졸업했다. (${CP_TIER[j[3]]}) 이제 어떤 대학으로 갈지 정해야 한다. (행복 +3, 멘탈 +2)`;
}});
/* 고등학교 졸업 직전에 직업 선택을 끼워 넣는다 */
(function(){
  const _ad=hookIn('advance');
  _ad.wrap=function(L){
    _ad.apply(this,arguments);
    try{if(S.pending==='after'&&!S.slPlan&&S.stage==='high'&&CP_JOBS[S.talent]){S.pending='sl_plan'}}catch(e){}
  };
})();
/* 대학 졸업 뒤 진로: 꿈꾼 길 하나로 이어진다 */
(function(){
  const _co=hookProp(CH.career,'opts');
  _co.wrap=function(s){
    const arr=_co.apply(this,arguments);
    if(!s.slPlan||!s.slPlan.path)return arr;
    const p=cpFind(s.slPlan.path);if(!p||!APPLY.career[p.id])return arr;
    return [{id:p.id,label:`${s.slPlan.ico} ${s.slPlan.name} (꿈꿔 온 길)`,desc:p.desc,lock:()=>null},{id:'general',label:'일반 취업 준비',desc:'꿈과 다른 길을 찾아 다양한 회사에 지원해요'}];
  };
})();

/* 🚀 NASA 연구원: 과학 재능의 상위 길 (예전에는 우연한 제안으로만 만날 수 있었다) */
(function(){
  const p={id:'n_nasa',label:'🚀 NASA 연구원 도전 (우주비행사까지)',kind:'exam',title:'NASA 연구원',seasons:5,need:0,diff:.3,pay:900,bonus:4,hp:0,desc:'합격하면 NASA 연구원 · 달 탐사선과 우주비행사의 길 · 가장 높고 어려운 길이에요'};
  (window.COMMON_PATHS=window.COMMON_PATHS||[]).push(p);APPLY.career[p.id]=()=>applyPath(p);
})();
/* 도감의 직업 칸은 장면 배치안의 직업만 남긴다. 법조인은 변호사·검사·판사 사다리라 셋 다 남긴다.
   재능별 묶음(97b)을 불러오면 직업 칸이 다시 생기므로 그때도 부른다 */
const DEX_JOB_KEEP=new Set(['정신과 의사','치과의사','한의사','수의사','약사','간호사','변호사','검사','판사','외교관','정보요원','경찰관','소방관','정치인',
 '회계·세무사','금융인','개발자','엔지니어','건축·정비','축구선수','야구선수','농구선수','수영선수','특수부대','전투기 조종사','장교','부사관',
 '미스코리아','아이돌','배우','마술사','곡예사','가수','래퍼','피아니스트','크리에이터','기자','프로게이머','영화감독','화가·사진작가','디자이너',
 'NASA 연구원','극지 연구원','해양 탐사원','고고학자','승무원','여행 가이드','교사','상담원','소믈리에','요리','바리스타','미용사','농부','어린이집 교사']);
/* 기본 직업 칸이 없던 네 직업 */
for(const [t,ico,rar,hint] of [['엔지니어','⚙️',2,'설비와 제품을 만드는 길'],['디자이너','🖌️',2,'보이는 것을 새로 만드는 길'],['장교','🎖️',3,'군에 남아 지휘하는 길'],['NASA 연구원','🚀',5,'우주를 향한 가장 어려운 길']])
  if(!DEX.some(d=>d.id==='job:'+t))DEX.push({id:'job:'+t,cat:'직업',ico,name:t,rar,hint,desc:`${t}의 길을 걷게 되었다.`,test:JT(t)});
/* 뺀 직업 이름: 예전 저장 기록에 남아 있어도 '경험한 직업'에 세지 않는다 */
const GONE_JOBS=new Set('연구원,게임 개발자,데이터 분석가,보안 전문가,게임 기획자,건축가,항공 정비사,파일럿,전기차 엔지니어,로봇 공학자,의사,물리치료사,응급구조사,영양사,방사선사,심리상담사,회계사,세무사,감정평가사,마케터,경영 컨설턴트,인사 담당자,공인중개사,은행원,아나운서,통역사,사서,큐레이터,성우,공무원,출입국 심사관,변리사,화가,소설가,사진작가,웹툰 작가,작곡가,패션 디자이너,인테리어 디자이너,애니메이터,체육교사,트레이너,강사,유치원 교사,특수교사,상담교사,요리사,택배기사,타투이스트,플로리스트,제빵사,바텐더,운전강사,반려동물 미용사,게임 코치,수영 강사,목수,사육사,자동차 정비사,연예인,운동선수,미용·뷰티,항공 승무원'.split(','));
/* 뺀 직업의 승진 칸 (의사 · 연예인 · 미용·뷰티 · 경영 컨설턴트 등) */
const DEX_ID_DROP=/^(franchise$|chaebol$|reform$|gangq$|abroad$|dropout1$|car$|x:fender$|x:dui$|councilor$|assembly$|president$|rt_coup$|rt_doc\d|rt_star\d|rt_ath\d|n20_(n_beauty|아나운서|n_toon|경영 컨설턴트|n_medtech|n_voice)_top$)/;
function dexPrune(){try{const seen=new Set();for(let i=DEX.length-1;i>=0;i--){const d=DEX[i];if(!d)continue;const id=String(d.id);
  if(seen.has(id)||DEX_ID_DROP.test(id)||(id.startsWith('job:')&&!DEX_JOB_KEEP.has(d.name))){DEX.splice(i,1);continue}seen.add(id)}}catch(e){console.warn('[도감 정리]',e)}}
dexPrune();
