/* ===== 👔 직업·역할마다 알맞은 옷 (인생 마을) =====
 * 예전에는 직업이 있으면 무엇이든 정장(의사·요리사·운동선수·군인·모델 모두)이었고, 어른은 집에서도 정장이었다.
 * 이제:
 *  · 일하는 장면(그 직업의 일터·단계 장면, 직업 이야기·승진·사건 장면)에서는 직업 옷
 *  · 쉬는 장면(집·공원·카페·데이트…)에서는 평상복
 *  · 학생은 교복(나이로 정해지던 그대로), 대학생은 캐주얼, 모델 촬영·런웨이 장면은 모델 옷
 *  · 조직원은 검은 옷, 어른 양아치·일진이 패거리 장면에 있으면 양아치 차림, 교주는 금빛 겉옷을 두른 흰 옷
 *  · 군 복무·스님·목사·소방·경찰·잠수·우주복·상복·수영복은 원래대로(62-world3d.js) 먼저 정해진다
 * 옷은 몸 색(top) · 바지/치마(bottom, skirt) · 겉옷(jacket) · 넥타이(tie) · 모자(cap) · 리본(ribbon)으로 그린다(02-person.js). */
const OF=(top,bottom,x)=>Object.assign({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
const OUTFIT_SET={
  /* 의료 */
  doctor:OF(0xdfe8f0,0x3a4256,{jacket:0xfafafa,tie:0x2a4a8a}),
  nurse:OF(0x8ac8e8,0x8ac8e8,{shoe:0xf4f4f4}),
  vet:OF(0x5aa88a,0x5aa88a,{jacket:0xf4f4f4}),
  scrubs:OF(0x5a8ac8,0x5a8ac8,{shoe:0xf4f4f4}),
  pharm:OF(0xf4f4f6,0x3a3a46,{jacket:0xfafafa}),
  emt:OF(0xe8682a,0x2a3a5a,{jacket:0x2a3a5a}),
  /* 연구 · 과학 */
  lab:OF(0x8ab0d8,0x3a3a46,{jacket:0xf8f8f8}),
  nasa:OF(0x2a4aa8,0x2a4aa8,{shoe:0xf4f4f4}),
  polar:OF(0x3a3a46,0x2a2a3a,{jacket:0xd8302a,cap:0xd8302a}),
  ocean:OF(0x2a3a5a,0x2a3a5a,{jacket:0xe8782a,cap:0x2a3a5a}),
  archaeo:OF(0xc8b080,0x8a7a5a,{cap:0xa89a6a,shoe:0x5a4a3a}),
  /* 사무 · 법 · 행정 */
  suit:OF(0xf4f4f6,0x2d3148,{jacket:0x3a3f52,tie:0x7a1f2b,f:{skirt:true,tie:null}}),
  politician:OF(0xf4f4f6,0x1a2240,{jacket:0x1a2240,tie:0xc8202a,f:{skirt:true,tie:null,ribbon:0xc8202a}}),
  judge:OF(0xf4f4f6,0x14141a,{jacket:0x14141a}),
  spy:OF(0x1a1a22,0x14141a,{jacket:0x14141a,tie:0x14141a}),
  immig:OF(0x2a3a6a,0x1a2440,{tie:0x14141a,cap:0x1a2440}),
  police:OF(0x3a4a6a,0x2a3248,{tie:0x1a1a22,cap:0x2a3248,shoe:0x111111}),   // 경찰서·상황실 등 (순찰·사건 현장은 62-world3d 의 경찰 정복)
  fire_duty:OF(0x1a2a4a,0x1a2a4a,{jacket:0xd8782a,cap:0x1a2a4a}),                // 소방서 근무복 (화재 현장은 방화복)
  announcer:OF(0xf4f4f6,0x2a2a3a,{jacket:0x2a6ae8,f:{skirt:true}}),
  /* IT · 공학 · 기술 */
  dev:OF(0x5a6a7a,0x3a4a6a,{jacket:0x3a4250,shoe:0xf4f4f4}),
  engineer:OF(0xf4f4f6,0x2a3a5a,{jacket:0x2a5aa8,cap:0xf4c02a}),
  mechanic:OF(0x2a4a7a,0x2a4a7a,{cap:0x2a4a7a}),
  carpenter:OF(0xc89a5a,0x5a4a3a,{jacket:0x8a6a3a,cap:0x8a6a3a}),
  courier:OF(0x2a6a3a,0x3a3a46,{cap:0x2a6a3a}),
  driver:OF(0x3a6ae8,0x2a2a3a,{}),
  laborer:OF(0x6a6a5a,0x4a4a42,{cap:0x8a8a7a,shoe:0x4a3a2a}),
  /* 운동 */
  soccer:OF(0xd8202a,0xf4f4f6,{shoe:0x14141a}),
  baseball:OF(0xf4f4f6,0xf4f4f6,{cap:0x1a2a5a,tie:null}),
  basketball:OF(0xe8a02a,0xe8a02a,{shoe:0xf4f4f4}),
  swim:OF(0x2a6ae8,0x1a2a4a,{cap:0x2a6ae8,shoe:0xf4f4f4}),
  athlete:OF(0x2a6ae8,0x1a2a4a,{shoe:0xf4f4f4}),
  coach:OF(0x2a8a6a,0x2a2a3a,{shoe:0xf4f4f4}),
  gamer:OF(0x14141a,0x2a2a3a,{jacket:0x8a3ac8,shoe:0xf4f4f4}),
  /* 군 */
  sf:OF(0x2a2e2a,0x2a2e2a,{cap:0x1a1a1a,shoe:0x14141a}),
  fighter:OF(0x5a6a4a,0x5a6a4a,{shoe:0x14141a}),
  airline:OF(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0x14141a,cap:0x1a2a4a}),
  officer:OF(0xf4f4f6,0x3d4a2c,{jacket:0x3d4a2c,tie:0x2a2a2a,cap:0x3d4a2c}),
  nco:OF(0x4f5f3a,0x3f4d2e,{cap:0x3d4a2c}),
  /* 스타 · 공연 · 방송 */
  miss:OF(0xe84a7a,0xe84a7a,{skirt:true,ribbon:0xffd23f,shoe:0xf4f4f4}),
  model:OF(0x14141a,0x14141a,{jacket:0xf4f4f6,f:{skirt:true}}),
  idol:OF(0xf4f4f6,0x14141a,{jacket:0xd8b84a,f:{skirt:true}}),
  singer:OF(0x14141a,0x14141a,{jacket:0x3a3ac8}),
  rapper:OF(0xe8402a,0x2a2a2a,{cap:0x14141a,shoe:0xf4f4f4}),
  pianist:OF(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x14141a,f:{top:0x14141a,skirt:true,tie:null,jacket:null}}),
  actor:OF(0x14141a,0x14141a,{jacket:0x8a2a3a}),
  magician:OF(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0xd8202a,cap:0x14141a}),
  acrobat:OF(0x8a3ac8,0x8a3ac8,{ribbon:0xffd23f,shoe:0xf4f4f4}),
  creator:OF(0xf4c02a,0x3a4a6a,{cap:0x2a2a2a,shoe:0xf4f4f4}),
  reporter:OF(0xf4f4f6,0x3a3a46,{jacket:0xc8b080}),
  director:OF(0x2a2a2a,0x3a3a46,{jacket:0x4a5a3a,cap:0x2a2a2a}),
  artist:OF(0x6a8aa8,0x5a5a6a,{jacket:0xe8e0c8}),
  designer:OF(0x14141a,0x2a2a2a,{}),
  writer:OF(0xf4f0e0,0x4a4a56,{jacket:0x3f6a7a}),
  quietcasual:OF(0x4a4a5a,0x2a2a3a,{jacket:0x6a6a7a}),
  /* 교육 · 돌봄 · 상담 */
  teacher:OF(0xf4f4f6,0x3a3a46,{jacket:0x4a5a8a,f:{skirt:true}}),
  counsel:OF(0xf4f0e8,0x4a4a56,{jacket:0x6a8a7a}),
  kinder:OF(0xfff8e0,0x5a6a8a,{jacket:0xf4a0c0}),
  /* 요리 · 서비스 */
  chef:OF(0xfafafa,0x2a2a2a,{jacket:0xfafafa,cap:0xfafafa}),
  barista:OF(0xf4f4f6,0x2a2a2a,{jacket:0x6a4a2a}),
  vest:OF(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x6a1a2a}),
  florist:OF(0xf4f4f6,0x4a4a56,{jacket:0x4a8a5a}),
  stylist:OF(0x14141a,0x14141a,{jacket:0x2a2a2a}),
  tattoo:OF(0x14141a,0x2a2a2a,{cap:0x14141a}),
  zoo:OF(0x8a7a4a,0x8a7a4a,{cap:0x5a6a3a,shoe:0x4a3a2a}),
  farmer:OF(0x6a8a3a,0x4a3a2a,{cap:0xd8c070,shoe:0x4a3a2a}),
  crew:OF(0xf4f4f6,0x1a2a5a,{jacket:0x1a2a5a,tie:0xd8202a,f:{skirt:true,tie:null,ribbon:0xd8202a}}),
  guide:OF(0x2aa88a,0xb8a070,{cap:0x2aa88a,shoe:0x5a4a3a}),
  /* 어두운 길 */
  gang:OF(0x14141a,0x14141a,{jacket:0x14141a,shoe:0x0a0a0a}),
  thug:OF(0x1a1a1a,0x1a1a1a,{jacket:0x8a1a2a,cap:0xd8202a,shoe:0xf4f4f4}),
  cult_leader:OF(0xf2f2f2,0xf2f2f2,{jacket:0xd8b84a,shoe:0xf2f2f2}),
  /* 쉬는 날 평상복 (어른) */
  casual:OF(0x5a8de0,0x3a4a6a,{shoe:0xf4f4f4,f:{top:0xf0a8c0}})
};
/* 직업 이름 → 옷 */
const OUTFIT_OF_TITLE={
  '의사':'doctor','정신과 의사':'doctor','치과의사':'doctor','한의사':'doctor','수의사':'vet','약사':'pharm','간호사':'nurse','물리치료사':'scrubs','방사선사':'scrubs','응급구조사':'emt','영양사':'chef',
  'NASA 연구원':'nasa','로봇 공학자':'lab','데이터 분석가':'dev','극지 연구원':'polar','해양 탐사원':'ocean','고고학자':'archaeo',
  '변호사':'suit','검사':'suit','판사':'judge','외교관':'suit','정보요원':'spy','정치인':'politician','지방의원':'politician','국회의원':'politician','출입국 심사관':'immig',
  '회계·세무사':'suit','세무사':'suit','금융인':'suit','은행원':'suit','감정평가사':'suit','공인중개사':'suit','경영 컨설턴트':'suit','인사 담당자':'suit','마케터':'suit','변리사':'suit','통역사':'suit','아나운서':'announcer',
  '개발자':'dev','게임 개발자':'dev','게임 기획자':'dev','보안 전문가':'dev','엔지니어':'engineer','건축가':'engineer','건축·정비':'mechanic','항공 정비사':'mechanic','목수':'carpenter','택배기사':'courier','일용직 노동자':'laborer',
  '축구선수':'soccer','야구선수':'baseball','농구선수':'basketball','수영선수':'swim','운동선수':'athlete','수영 강사':'coach','트레이너':'coach','체육교사':'coach','프로게이머':'gamer','게임 코치':'gamer',
  '특수부대':'sf','전투기 조종사':'fighter','파일럿':'airline','장교':'officer','부사관':'nco',
  '미스코리아':'miss','아이돌':'idol','가수':'singer','래퍼':'rapper','피아니스트':'pianist','작곡가':'quietcasual','성우':'quietcasual','배우':'actor','연예인':'actor','마술사':'magician','곡예사':'acrobat','크리에이터':'creator','기자':'reporter','영화감독':'director',
  '화가':'artist','사진작가':'artist','화가·사진작가':'artist','웹툰 작가':'artist','애니메이터':'artist','디자이너':'designer','패션 디자이너':'designer','인테리어 디자이너':'designer','소설가':'writer','사서':'writer','큐레이터':'writer',
  '교사':'teacher','강사':'teacher','특수교사':'teacher','상담교사':'counsel','상담원':'counsel','심리상담사':'counsel','어린이집 교사':'kinder','유치원 교사':'kinder',
  '요리':'chef','요리사':'chef','제빵사':'chef','바리스타':'barista','소믈리에':'vest','바텐더':'vest','플로리스트':'florist','미용사':'stylist','미용·뷰티':'stylist','반려동물 미용사':'stylist','타투이스트':'tattoo','사육사':'zoo','농부':'farmer',
  '승무원':'crew','여행 가이드':'guide','교주':'cult_leader','경찰관':'police','소방관':'fire_duty'
};
/* 모델 촬영·런웨이 장면: 누구든 모델 옷 */
const MODEL_SCENES=new Set(['model_studio','teen_runway','model_street','photo_celeb','design_runway','red_carpet']);
/* 패거리 장면: 일진·양아치가 이 장면에 있으면 양아치 차림 */
const GANG_SCENES=/^(gang_|fight_|smoke_alley|alley|club$|pocha|gamble)/;
/* 교복·정장을 벗는 곳(집·아플 때·나들이·데이트)과, 취준생도 차려입는 곳 */
const OFF_SCENES=/^(home(_newly|_jeonse|_party)?$|hospital_ward$|ill_|date_|(amuse|hangang|cinema|bowling|park|photobooth|mall|restaurant|familymeal|birthdayparty|chuseok)$)/;
const DRESS_SCENES=/^(wedding$|court$|school|lecture|academy)|interview|lobby|ceremony/;
/* 일터로 치는 장면: 그 직업의 일터 장면 + 단계 장면 + 사무실 */
const outfitWorkSet=(()=>{const c={};return t=>{if(c[t])return c[t];const s=new Set(['office']);try{(SL_WORK[t]||[]).forEach(k=>s.add(k))}catch(e){}try{Object.keys((SL_STAGE_PLAN||{})[t]||{}).forEach(k=>s.add(k))}catch(e){}return c[t]=s}})();
/* 지금 보이는 장면이 직업 이야기·승진·사건 장면인지 (이벤트 장면 키 → 선택창 id) */
const outfitEvOf=(()=>{let rev=null,n=-1;return sc=>{try{const ks=Object.keys(EVK);if(ks.length!==n){rev={};for(const id of ks)for(const k of EVK[id]||[])rev[k]=id;n=ks.length}return rev[sc]||null}catch(e){return null}}})();
function outfitKeyFor(scene,sc){
  try{
    const adult=(S.year-2000)>=19&&!['middle','high'].includes(S.stage);
    if(MODEL_SCENES.has(scene))return 'j:model';
    /* 조직원(일진) 옷은 19살까지, 직장이 없을 때만. 직장을 얻은 뒤에는 그 직업 옷 */
    const gangAge=(S.year-2000)<=19&&!(S.stage==='job'&&S.job);
    if(gangAge&&S.gang&&S.gang.tier>=3)return 'j:gang';                       // 조직원·간부·지역왕의 검은 옷
    if(gangAge&&(S.gang||S.delinqRoute)&&GANG_SCENES.test(scene))return 'j:thug';      // 일진·양아치가 패거리 장면에
    if(S.stage!=='job'||!S.job){
      if(['dropM','dropH'].includes(S.stage))return 'casual';                      // 학교를 그만두면 교복을 벗는다
      if(S.stage==='hunt')return sc==='interview'||DRESS_SCENES.test(scene)?'':'casual';   // 취준생 정장은 면접·시험·예식에서만
      if(!['army','prison'].includes(S.stage)&&OFF_SCENES.test(scene))return 'casual';     // 집·아플 때·나들이는 교복을 벗는다
    }
    if(S.stage!=='job'||!S.job)return adult&&!['hunt','army','prison'].includes(S.stage)?'casual':'';   // 학생·대학생은 나이대로(교복·캐주얼), 취준생은 정장
    const J=S.job,title=J.title||'';
    const key=OUTFIT_OF_TITLE[title]||(J.tier&&/기업|공기업|공공|은행|사무|정규|계약/.test(J.tier)?'suit':null);
    const ev=outfitEvOf(sc);
    const work=outfitWorkSet(title).has(scene)||sc==='work'||/^(rt\d|case_|jx_|job_)/.test(sc||'')||(ev&&((JSTORY[title]||[]).some(q=>q.id===ev)||/^(rt\d|case_)/.test(ev)));
    if(work&&typeof costumeName==='function'&&costumeName(title))return 'c:'+costumeName(title);   // 직업 전용 옷
    if(work)return key?'j:'+key:'suit';
    return 'casual';                                                              // 쉬는 장면은 평상복
  }catch(e){return S&&S.stage==='job'?'suit':''}
}
/* 3D 쪽(06-stage outfitOf)이 쓰는 옷 꺼내기 */
function outfitByKey(k,male){if(k.slice(0,2)==='c:')return window.costumeOutfit?costumeOutfit(k.slice(2),male):null;const o=OUTFIT_SET[k];if(!o)return null;const {f,...base}=o;return male||!f?base:Object.assign({},base,f)}
window.outfitKeyFor=outfitKeyFor;window.outfitByKey=outfitByKey;
