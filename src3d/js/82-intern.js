/* ===== 🧑‍💼 인턴 단계 (인생 마을 전용) =====
 * 처음 직장을 얻으면 1년(12달) 동안은 '인턴'이다. 월급은 6할만 받고, 그 시간이 지나면 정규직으로 전환된다.
 * 스펙이 낮으면 반년 더 인턴으로 지낸다(한 번). 군·성직·노동·조직의 길은 인턴이 없다. */
const INTERN_SKIP=/^(국방부|종교|수행|노동)$/;
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over)return r;
      /* 첫 직장을 얻은 순간 */
      if(S.job&&!S.slHired&&S.stage==='job'){
        S.slHired=1;
        if(!INTERN_SKIP.test(S.job.tier||'')&&!S.slAura){
          S.intern={t:12,pay:S.job.pay,ext:0};S.job.pay=Math.round((S.job.pay||300)*.6);
          const nm=S.job.title||S.job.tier||'회사';
          S.hist.push(`${S.year} 🧑‍💼 ${nm} 인턴으로 사회생활을 시작했다`);
          addLog(`🧑‍💼 ${nm}의 인턴으로 첫 출근했다. 1년 동안 일을 배우며 정규직 전환을 노린다. (월급 6할)`,'big');
        }
      }
      /* 인턴 기간 */
      if(S.intern&&S.job&&S.stage==='job'){
        if(--S.intern.t<=0){
          if(S.spec<20&&!S.intern.ext){S.intern.ext=1;S.intern.t=6;applyFx({mental:-2});addLog('🧑‍💼 정규직 전환 심사에서 반년 더 지켜보자는 말을 들었다. 조금 더 배우기로 했다. (멘탈 -2)','');}
          else{
            S.job.pay=S.intern.pay;S.intern=null;applyFx({happy:6,spec:2,mental:2});
            S.hist.push(`${S.year} 🎉 정규직으로 전환되었다`);
            addLog('🎉 정규직 전환 통보를 받았다! 사원증의 "인턴" 글씨가 사라졌다. (행복 +6, 스펙 +2, 멘탈 +2, 월급 100%)','big');
          }
        }
      }else if(S.intern&&!S.job){S.intern=null}
    }catch(e){console.warn('intern',e)}
    return r;
  };
  const _rd=hookIn('render');
  _rd.wrap=function(){
    const v=_rd.apply(this,arguments);
    try{if(S&&S.intern){const m=document.getElementById('meta');if(m&&!/인턴/.test(m.textContent))m.textContent+=' · 🧑‍💼 인턴'}}catch(e){}
    return v;
  };
})();
DEX.push({id:'sl_intern_done',cat:'직업',ico:'🎉',name:'정규직 전환',rar:2,hint:'인턴에서 정규직이 되기',desc:'1년의 인턴 생활을 마치고 정규직이 되었다.',test:()=>!!(S&&S.slHired&&!S.intern&&S.job&&(S.hist||[]).some(h=>/정규직으로 전환/.test(h)))});
