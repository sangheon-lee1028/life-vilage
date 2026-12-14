/* ===== 🧭 이미 직업이 있으면 진로를 다시 묻지 않는다 =====
 * 학생 때 선거에 당선되는 것처럼 먼저 직업을 얻으면, 졸업·전역 때 "어떤 길로 갈까?" 를 띄우지 않고 그 일을 이어 간다.
 * 저장해 둔 판에 이미 떠 있는 선택창도 걷어 내도록 화면을 그릴 때 본다. */
(function(){
  const ASK=['sl_plan','after','career','travelCareer'];
  function skip(){
    if(!S||S.over||!S.job)return;
    const p=ASK.includes(S.pending),h=ASK.includes(S.heldEv);if(!p&&!h)return;
    if(p)S.pending=null;
    if(h){S.heldEv=null;S.heldAt=0}
    if(['high','univ','hunt','prep','grad','gap'].includes(S.stage)){S.stage='job';S.stageT=0;S.prep=null}
    try{addLog(`🧭 ${eun(S.name)} 이미 ${S.job.title||'일'}의 길을 걷고 있다. 진로 고민 없이 그 길을 이어 간다.`,'big')}catch(e){}
  }
  const _rd=hookIn('render');
  _rd.wrap=function(){try{skip()}catch(e){console.warn('job-done',e)}return _rd.apply(this,arguments)};
})();
