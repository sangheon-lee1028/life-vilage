/* ===== 🌑 일이 안 풀릴 때 갈리는 반대 길 (인생 마을 전용) =====
 *  법·행정 재능 → 지역의 왕, 교육 재능 → 교주. (믿음 재능은 목사가 된 뒤 교단을 만드는 길이 따로 있다)
 *  갈리는 때: 졸업할 때 꿈 직업이 전부 잠겼거나, 시험에 두 번 떨어졌을 때. 고르면 되돌아올 수 없다. */
(function(){
  const OPP={law:['gang','👑 지역의 왕의 길'],edu:['cult','🕯️ 교주의 길']};
  const opt=s=>({id:'dark',label:OPP[s.talent][1],desc:'일이 풀리지 않을 때의 길 · 한번 들어서면 돌아올 수 없고 법적 책임이 따라요'});
  const go=()=>{const [kind,label]=OPP[S.talent];darkStart(kind);S.hist.push(`${S.year} 🌑 ${label}에 들어섰다`);applyFx({mental:-4,social:3});return `🌑 ${label}에 들어섰다. 돌아가는 문은 닫혔다. (인맥 +3, 멘탈 -4)`};
  /* 졸업 때: 꿈 직업이 전부 잠겨 있으면 */
  const plan=CH.sl_plan.opts,planApply=APPLY.sl_plan;
  CH.sl_plan.opts=s=>{
    const a=typeof plan==='function'?plan(s):plan;
    if(!OPP[s.talent]||cpOptions().some(o=>!(o.lock&&o.lock())))return a;
    return [...a,opt(s)];
  };
  APPLY.sl_plan=new Proxy({},{get:(t,k)=>k==='dark'?go:planApply[k]});
  /* 시험에 두 번 떨어지면 */
  const fail=CH.prepFail.opts;
  CH.prepFail.opts=s=>{
    const a=typeof fail==='function'?fail(s):fail;
    return OPP[s.talent]&&((s.prep||{}).tries||0)>=1?[...a,opt(s)]:a;
  };
  APPLY.prepFail.dark=go;
})();
