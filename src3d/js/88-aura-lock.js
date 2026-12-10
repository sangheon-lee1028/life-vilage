/* ===== 🌑 나쁜 길 잠금 (인생 마을 전용) =====
 * 지역의 왕 · 교주의 길(S.slAura)에 들어선 사람은 처음부터 끝까지 그 길이다.
 * 대학·취업 준비·대학원·일반 회사 입사는 닫혀 있고, 손을 씻는 길도 없다. 붙잡혀 다녀와도 다시 그 길로 돌아간다. */
const AURA_OK=/교주|교단|조직|왕|간부|두목/;
const auraOn=()=>!!(S&&S.slAura);
const auraAdult=()=>(S.year-2000)>=15&&!['middle','high'].includes(S.stage);
const auraJobOk=j=>!j||j.tier==='종교'||AURA_OK.test(j.title||'');
/* 나쁜 길 시작 (kind: 'gang' 지역의 왕 · 'cult' 교주) */
function darkStart(kind){
  S.slAura=kind;S.slEntered=1;S.prep=null;S.job=null;S.title=null;
  if(kind==='cult'){startLead(S,'세움');const c=clS(S);c.path='cult';c.step=0}
  S.stage='gap';S.stageT=0;
  if(kind==='gang'&&!S.gang)gangJoin(2,'동네 조직');
}
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!auraOn()||S.over)return r;
      let closed=false;
      if(S.pending==='career'||S.pending==='travelCareer'){S.pending=null;closed=true}
      if(['hunt','prep','grad','univ'].includes(S.stage)){S.stage='gap';S.stageT=0;S.prep=null;closed=true}
      if(S.job&&!auraJobOk(S.job)){const t=S.job.title;S.job=null;S.stage='gap';S.stageT=0;closed=true;S.hist.push(`${S.year} 🚪 ${t}의 문이 닫혔다`)}
      if(closed&&!S.auraWarned){S.auraWarned=1;addLog('🚪 이 길을 걸어온 사람에게 번듯한 직장의 문은 열리지 않는다. 면접장에서 이름을 말하는 순간 분위기가 식었다.','big')}
      if(auraAdult()&&!S.dead&&!S.pending&&!['prison','army','dropM','dropH'].includes(S.stage)){
        if(S.slAura==='gang'&&!S.gang){gangJoin(2,'동네 조직');addLog('🌑 갈 곳은 결국 그곳뿐이었다. 다시 조직의 문을 열었다.','big')}
        else if(S.slAura==='cult'&&!S.lead){darkStart('cult');addLog('🌑 흩어진 사람들을 다시 불러 모았다. 이 길에서 내려올 수는 없었다.','big')}
      }
    }catch(e){console.warn('aura-lock',e)}
    return r;
  };
  /* 일부러 취업 준비를 시도해도 문이 닫혀 있다 */
  const _ts=hookIn('trySearch');
  _ts.wrap=function(){
    if(auraOn()){try{addLog('🚪 이력서를 내도 답이 없다. 이 길에서 나온 사람에게 일반 회사의 문은 열리지 않는다.','')}catch(e){}return false}
    return _ts.apply(this,arguments);
  };
})();
