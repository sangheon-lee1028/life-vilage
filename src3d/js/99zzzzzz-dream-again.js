/* ===== 🎯 꿈 직업은 대학이 기본, 몇몇만 예외 (인생 마을) =====
 * 꿈 직업 선택지는 대학 졸업 뒤 진로 선택에서만 나온다. 대학에 안 가면 말없이 사라지던 것을 고친다.
 *  · 졸업 선택창에서 '바로 취업' 을 누르기 전에 꿈이 어떻게 되는지 알려 준다.
 *  · 대학에 안 갔다면 몇 년 안에 한 번 더 묻는다. 예외 직업은 바로 도전, 나머지는 늦깎이 대학 진학. */
(function(){
  /* 대학 없이 바로 도전하는 직업: 운동선수·아이돌·배우·가수·래퍼·프로게이머·크리에이터 */
  const DIRECT=['n_soccer','n_baseball','n_basket','n_swim','idol','actor','singer','rapper','n_gamer','creator'];
  const dream=()=>S&&S.slPlan&&S.slPlan.path?S.slPlan:null;
  const direct=d=>DIRECT.includes(d.path);
  const nm=d=>d.name.replace(/\s*\(.*\)$/,'');

  const base=CH.after.opts;
  CH.after.opts=s=>{
    const arr=typeof base==='function'?base(s):base,d=dream();
    if(!d)return arr;
    return arr.map(o=>{
      if(o.id==='univ')return {...o,desc:`${o.desc} · 꿈(${nm(d)})으로 가는 길`};
      if(o.id==='work')return {...o,desc:direct(d)?`고졸 취업 · ${nm(d)}의 꿈은 나중에 도전 가능`:`고졸 취업 · ⚠ ${eun(nm(d))} 대학이 필요해요`};
      return o;
    });
  };

  CH.sl_dream={title:'🌠 접어 둔 꿈, 다시 도전해 볼까?',
    text:s=>`${eun(s.name)} 문득 고등학교 때 품었던 ${nm(s.slPlan)}의 꿈을 떠올렸다. ${direct(s.slPlan)?'지금 바로 뛰어들 수 있다.':'이 일은 대학을 나와야 한다.'}${s.job?' 도전하려면 지금 하는 일은 그만둬야 한다.':''}`,
    opts:s=>{
      const d=s.slPlan;
      const go=direct(d)?{id:'go',label:`${d.ico} ${nm(d)}에 도전한다`,desc:'다시 오지 않을지도 모르는 기회예요'}
        :{id:'univ',label:'🎓 늦게라도 대학에 간다',desc:`졸업하면 ${nm(d)}에 도전할 수 있어요`,lock:()=>tierOf()||s.hsType==='tech'?null:'수능 점수가 모자라요. 학업을 더 쌓아야 해요'};
      return [go,{id:'keep',label:'지금 삶에 만족한다',desc:'꿈은 추억으로 남겨 둬요'}];
    }};
  const quit=()=>{S.dreamAsked=1;S.job=null;S.prep=null;S.stage='gap';S.stageT=0;S.prog=0};
  APPLY.sl_dream={
    go:()=>{
      const d=dream(),p=d&&cpFind(d.path);if(!p){S.dreamAsked=1;return '아직은 때가 아닌 것 같다.'}
      quit();applyFx({happy:4,mental:3});S.hist.push(`${S.year} 🌠 꿈에 다시 도전: ${nm(d)}`);return applyPath(p);
    },
    univ:()=>{
      quit();applyFx({mental:2});S.hist.push(`${S.year} 🌠 꿈을 위해 늦깎이 대학 진학`);
      startAdmission(addLog,'normal');return null;
    },
    keep:()=>{S.dreamAsked=1;applyFx({happy:2,mental:2});return '지금의 하루도 나쁘지 않다. 꿈은 마음 한쪽에 곱게 접어 두었다.'}
  };

  /* 대학에 안 간 채 스무 살이 넘으면 한 번 묻는다. 고른 뒤에야 '물었음'으로 적어서, 선택창이 밀려도 다음에 다시 뜬다 */
  const due=()=>{
    const d=dream();
    if(!d||S.over||S.dead||S.pending||S.heldEv||S.dreamAsked||S.tier||S.admit)return false;
    if(!['hunt','gap','job'].includes(S.stage)||S.year-2000<20||(S.stageT||0)<2)return false;
    if(S.job&&String(S.job.title||'').includes(nm(d)))return false;
    return !(S.year-2000>26);
  };
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{if(due()&&(S.year-2000>=22||Math.random()<.35)){S.pending='sl_dream';addLog('🌠 접어 두었던 꿈이 다시 고개를 들었다.','ev')}}catch(e){console.warn('dream-again',e)}
    return r;
  };
})();
