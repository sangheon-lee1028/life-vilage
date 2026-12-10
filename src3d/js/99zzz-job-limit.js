/* ===== 🧹 직업 고르기에는 장면 배치안의 직업만 (인생 마을 전용) =====
 * 직업 목록 기준은 94 의 DEX_JOB_KEEP. 뺀 직업의 길(PATHS · COMMON_PATHS)은 코드에 남아 있어도 선택지에 내지 않는다.
 * 파일 이름이 맨 뒤라야 한다: 재능 묶음(97b)을 나중에 불러와도 이 거르기가 가장 바깥에 남는다. */
(function(){
  /* 졸업 뒤 진로: 뺀 직업의 길과 대학원은 내지 않는다. 일반 취업·창업은 직업 이름이 없어 그대로 둔다 */
  const dropped=id=>{if(id==='crew'||id==='grad')return true;const p=cpFind(id);return !!(p&&(p.kind==='grad'||(p.title&&!DEX_JOB_KEEP.has(p.title))))};
  const _co=hookProp(CH.career,'opts');
  _co.wrap=function(s){return _co.apply(this,arguments).filter(o=>!dropped(o.id))};
  /* 여행에 빠진 인생: 항공 승무원은 뺀 직업 (승무원은 진로 선택에 따로 있다) */
  if(CH.travelCareer)CH.travelCareer.opts=CH.travelCareer.opts.filter(o=>o.id!=='crew');

  /* ---- 부업 · 유학 · 일탈 · 새 사람 되기는 없앴다. 나쁜 길에 들어서면 끝까지 간다 ---- */
  const GONE_ACT=new Set(['sidejob','abroad','smoke','drink','bully','hit','steal','murder','gamble','dui','affair','scam','vanish','reform',
    'dropout','campus','leave','comeback','changemajor',
    'jobchange','quit','moveout','religion','therapy','pro',
    'asset','license','car','politics']);   // 면허 · 중고차 (주식 · 전셋집은 아래의 취미 선택창으로만)   // 휴학 · 전과 · 복수전공 · 자퇴도 없앴다
  const _inv=hookIn('invalid');
  _inv.wrap=function(a){if(GONE_ACT.has(a)||(a==='gang'&&!(S&&S.gang)))return '그런 길은 없어졌어.';return _inv.apply(this,arguments)};
  const cut=(c,pat)=>{if(!c)return;const keep=l=>{const a=l.filter(o=>!pat.test(o.id+' '+o.label));return a.length?a:l};
    if(Array.isArray(c.opts))c.opts=keep(c.opts);
    else if(typeof c.opts==='function'){const done=c.cutBy||(c.cutBy={});if(done[pat.source])return;done[pat.source]=1;const fp=__FILEPOS;__FILEPOS=1e9;const o=hookProp(c,'opts');o.wrap=function(){const r=o.apply(this,arguments);return Array.isArray(r)?keep(r):r};__FILEPOS=fp}};
  /* 재능 묶음(97b)이 나중에 선택창 · 사건을 더하므로, 늘어났을 때마다 다시 거른다 */
  let seen='';
  /* 한 번짜리 상담 · 이직 선택: 선택지는 빼고, 이직 제안 이야기(와 남는 선택지가 하나뿐인 이야기)는 통째로 나오지 않는다 */
  const GONE_PICK=/상담센터|심리 상담|멘탈 코치와 상담|상담·치료를 받|몰래 이직|이직·부서 이동|이사를 간다/;
  const GONE_STORY=new Set();
  const prune=()=>{
    /* 교단 해산·자수는 없다 (교단 묶음은 나중에 불러올 수 있다) */
    const dc=DETAIL.cultlead;if(dc&&!dc.noQuit){const o=dc.opts;dc.noQuit=1;dc.opts=function(){return o.apply(this,arguments).filter(x=>!/해산|자수/.test(x.label||x.n||''))}}
    const key=EVENTS.length+'/'+Object.keys(CH).length;if(key===seen)return;seen=key;
    cut(CH.univ2,/^abroad /);cut(CH.tough,/^join /);
    for(const k of Object.keys(CH))cut(CH[k],/휴학|자퇴|복수전공/);
    for(const k of Object.keys(CH)){
      const t=String(CH[k].title);if(/이직 제안|스카우트/.test(t)&&!/조직/.test(t))GONE_STORY.add(k);
      if(!GONE_STORY.has(k))cut(CH[k],GONE_PICK);
    }
    for(const k of Object.keys(CH))if(/^(gg_|sl_)/.test(k))cut(CH[k],/손을 씻|그만둘까|은퇴를 생각|해산|책임지고 자수/);
    /* 그 갈래로 이어지는 사건은 일어나지 않게 */
    for(const e of EVENTS)if(e&&e.ok&&/어학연수|워킹홀리데이|교환학생|부업|투잡|휴학|복학|복수전공|자퇴|tempted=1/.test(String(e.t)+String(e.after||'')))e.ok=()=>false;
  };
  prune();
  if(typeof jsCut==='function'){const _jc=hookIn('jsCut');_jc.wrap=function(title,id){return GONE_STORY.has(id)||_jc.apply(this,arguments)}}
  const _rd=hookIn('render');_rd.wrap=function(){try{prune();if(S&&GONE_STORY.has(S.pending))S.pending=null}catch(e){console.warn('[갈래 정리]',e)}return _rd.apply(this,arguments)};

  /* ---- 돈 불리기는 취미처럼 가끔 찾아온다 (어른, 직장이 있고 여윳돈이 있을 때) ---- */
  CH.sl_jeonse={title:'🏢 전셋집 이야기',grid:2,text:s=>`부동산 앞을 지나던 ${s.name}의 눈에 전세 매물이 들어왔다. 모아 둔 돈으로 옮겨 볼까?`,opts:s=>[
    {id:'yes',label:'🏢 전셋집을 마련한다',desc:`-${s.family==='rich'?600:1500}만원 · 행복 ↑ 멘탈 ↑`},
    {id:'no',label:'🙂 지금 집에 그대로 산다',desc:'돈을 아껴요'}]};
  APPLY.sl_jeonse={
    yes:()=>{const c=S.family==='rich'?600:1500;applyFx({money:-c,happy:8,mental:5});S.home='jeonse';S.hist.push(`${S.year} 전셋집 마련`);try{playD('jeonse')}catch(e){}return `🏢 전셋집 열쇠를 받아 들었다. (행복 +8, 멘탈 +5, -${c}만원)`},
    no:()=>'지금 집도 나쁘지 않다고 생각하며 발걸음을 돌렸다.'};
  const _cs=hookIn('clubStep');
  _cs.wrap=function(a,L){
    _cs.apply(this,arguments);
    try{
      if(S.pending||S.over||S.dead||S.stage!=='job'||S.year-2000<20)return;
      const q=S.year*4+S.season;if(q-(S.slMoneyQ||-99)<12||Math.random()>.05)return;
      const stock=S.stk&&S.stk.val>0,need=S.family==='rich'?600:1500;
      if(stock&&Math.random()<.5)S.pending='cl_stock_sell';
      else if(S.home!=='jeonse'&&S.money>=need&&Math.random()<.4)S.pending='sl_jeonse';
      else if(S.money>=200)S.pending='cl_stock_amt';
      else return;
      S.slMoneyQ=q;L('💹 쉬는 날, 취미 삼아 돈 굴리는 이야기가 눈에 들어왔다.','ev');
    }catch(e){console.warn('[돈 취미]',e)}
  };

  /* 휴학 · 자퇴 · 이직 · 퇴사 · 이사 · 예배 · 상담/병원 · 프로 대회/입단/트레이너 메뉴는 없다 */
  for(const g of ['campus','life','career','home','religion','therapy','pro','asset','politics'])if(DETAIL[g])DETAIL[g].opts=()=>[];
})();
