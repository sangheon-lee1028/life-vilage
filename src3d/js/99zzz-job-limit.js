/* ===== 🧹 직업 고르기에는 장면 배치안의 직업만 (인생 마을 전용) =====
 * 직업 목록 기준은 94 의 DEX_JOB_KEEP. 뺀 직업의 길(PATHS · COMMON_PATHS)은 코드에 남아 있어도 선택지에 내지 않는다.
 * 파일 이름이 맨 뒤라야 한다: 재능 묶음(97b)을 나중에 불러와도 이 거르기가 가장 바깥에 남는다. */
(function(){
  /* ---- 나쁜 길: 조직에 들지 않았으면 조직 행동은 없다 ---- */
  invalidRule('조직-없음',function(a){if(a==='gang'&&!(S&&S.gang))return '그런 길은 없어졌어.'});

  /* ---- 돈 불리기는 취미처럼 가끔 찾아온다 (어른, 직장이 있고 여윳돈이 있을 때) ---- */
  CH.sl_jeonse={title:'🏢 전셋집 이야기',grid:2,text:s=>`부동산 앞을 지나던 ${s.name}의 눈에 전세 매물이 들어왔다. 모아 둔 돈으로 옮겨 볼까?`,opts:s=>[
    {id:'yes',label:'🏢 전셋집을 마련한다',desc:`-${s.family==='rich'?600:1500}만원 · 행복 ↑ 멘탈 ↑`},
    {id:'no',label:'🙂 지금 집에 그대로 산다',desc:'돈을 아껴요'}]};
  APPLY.sl_jeonse={
    yes:()=>{const c=S.family==='rich'?600:1500;applyFx({money:-c,happy:8,mental:5});S.home='jeonse';S.hist.push(`${S.year} 전셋집 마련`);try{playD('jeonse')}catch(e){}return `🏢 전셋집 열쇠를 받아 들었다. (행복 +8, 멘탈 +5, -${c}만원)`},
    no:()=>'지금 집도 나쁘지 않다고 생각하며 발걸음을 돌렸다.'};
  hookPost('clubStep','job-limit-2',function(a,L){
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
  });

})();
