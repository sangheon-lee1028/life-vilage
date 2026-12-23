/* ===== 🛤️ 길별 자동 플레이: 조직·군대·결혼·연예인·정치·목사·스님·감옥 길을 일부러 골라 여러 판 돌린다 =====
 * 쓰는 법(빌드한 게임을 미리보기로 연 뒤, 새 페이지에서 — 게임 시작 화면에서 바로 불러도 된다):
 *   (0,eval)(await (await fetch('tools/life_audit.js')).text());
 *   (0,eval)(await (await fetch('tools/route_audit.js')).text());
 *   __routes({lives:20});            // 백그라운드로 돈다. 끝났는지: __ROUTES.done
 *   JSON.stringify(__routesReport()) // 길마다 {lives, reached(그 길에 실제로 닿은 판 수), errs, rows(어색한 상황)}
 * 길마다 선택창에서 그 길 쪽 선택지를 우선 고르고(없으면 무작위), 결혼은 그 달 행동(고백·결혼)을 예약해 넣고, 매 달 그 길에 닿았는지 센다.
 * reached 가 0 이면 길 자체가 막힌 것이다(선택지 이름이 바뀌었거나 조건이 안 맞음) — 경고로 알려 준다.
 * 판 돌리기와 오류·상태·글 규칙 검사는 tools/life_audit.js 가 한다. 길을 더하려면 아래 ROUTES 에 한 줄 더하면 된다.
 * (사업/가게 창업 길은 인생 마을 판에서 없앴다 — src/js/04-obedience.js 의 'startup' — 그래서 넣지 않았다.) */
(function(){
  if(!window.__life){console.warn('tools/life_audit.js 를 먼저 불러오세요');}
  const txt=o=>String((o&&(o.label||o.n||o.name))||(Array.isArray(o)?o[0]:'')||'');
  /* 선택지 이름에 낱말이 들어 있으면 그 번호를 고른다(여러 개면 첫 번째) */
  const like=re=>(os,ok)=>{for(const ix of ok){if(re.test(txt(os[ix])))return ix}return null};
  const ROUTES={
    '조직':{talents:null,pick:like(/함께 다니기|따라간다|조직|무리에 끼|아지트|스카우트/),reach:s=>!!s.gang||!!s.delinqRoute,note:'조직에 몸담음'},
    '군대':{talents:['army'],pick:like(/입대|육군|현역|특수부대|부사관|장교|군 /),reach:s=>s.stage==='army'||!!s.slArmy,note:'입대해 복무'},
    '결혼':{talents:null,pick:like(/결혼|청혼|프로포즈|예식|웨딩/),act:s=>{if(s.married)return null;const f=a=>!invalid(a)?a:null;return s.partner?f('marry'):(f('confess')||f('date'))},reach:s=>!!s.married,note:'결혼함'},
    '연예인':{talents:['star'],pick:like(/오디션|연습생|데뷔|아이돌|배우|가수|스타/),reach:s=>!!s.celeb||(typeof CM_TITLES!=='undefined'&&!!s.job&&CM_TITLES.includes(s.job.title)),note:'연예계에서 활동'},
    '정치':{talents:['law'],pick:like(/정치|의원|국회|출마|선거|당/),reach:s=>!!s.job&&/의원|정치|시장|장관|대통령|당대표/.test(String(s.job.title)),note:'정치인이 됨'},
    '목사':{talents:['faith'],pick:like(/목사|교회/),reach:s=>!!s.job&&['신학생','전도사','목사','담임 목사','교단 총회장'].includes(s.job.title),note:'목사의 길'},
    '스님':{talents:['faith'],pick:like(/스님|절/),reach:s=>!!s.job&&s.job.tier==='수행',note:'스님의 길'},
    '감옥':{talents:null,pick:like(/조직|훔|범죄|함께 다니기/),act:s=>s.stage==='prison'?null:(typeof invalid==='function'&&!invalid('steal')?'steal':null),reach:s=>s.stage==='prison'||!!s.prisonT,note:'수감 생활'},
  };
  const R=window.__ROUTES={done:false,per:{}};
  window.__routes=async function(cfg){
    cfg=Object.assign({lives:20,maxMonths:900},cfg||{});R.done=false;R.per={};R.cfg=cfg;
    const names=cfg.only||Object.keys(ROUTES);
    for(const name of names){
      const rt=ROUTES[name];if(!rt)continue;let reached=0,cur=false;
      const seed0=(Math.random()*1e9)|0;
      /* 한 판이 끝날 때마다 그 길에 닿았는지 모은다: 판마다 onTick 으로 표시 → __life 가 한 판씩 부르는 동안 합산 */
      const marks=[];let mk=false,lastLives=0;
      await window.__life({lives:cfg.lives,maxMonths:cfg.maxMonths,seed0,talents:rt.talents,pick:rt.pick,onTick:s=>{
        if(window.__LIFE.lives!==lastLives){marks.push(mk);mk=false;lastLives=window.__LIFE.lives}
        if(!mk&&rt.reach(s))mk=true;
        if(rt.act&&!S.queued&&!S.pending){const a=rt.act(S);if(a)S.queued=a}}});   // 달마다 그 길의 행동을 예약한다(마을 판은 행동을 골라 넣는 식이라, 선택창만 고르면 닿지 않는 길이 있다)
      marks.push(mk);   // 마지막 판
      reached=marks.slice(1).filter(Boolean).length+(marks[0]?1:0);
      const rep=window.__lifeReport();
      R.per[name]={lives:rep.lives,reached,errs:rep.errs,errSeeds:rep.errSeeds,rows:rep.rows.slice(0,10),stepErrs:rep.stepErrs,seed0};
    }
    R.done=true;
  };
  window.__routesReport=function(){
    const out={},warn=[];
    for(const [n,r] of Object.entries(R.per)){
      out[n]={lives:r.lives,reached:r.reached,errs:r.errs,rows:r.rows.map(x=>x.k+' ×'+x.n),seed0:r.seed0};
      if(!r.reached)warn.push(n+' 길에 한 번도 닿지 못함(길이 막혔거나 선택지 이름이 바뀜)');
      if(Object.keys(r.errs).length)warn.push(n+' 길에서 오류 '+Object.keys(r.errs).length+'종');
    }
    return {done:R.done,warn,routes:out};
  };
})();
