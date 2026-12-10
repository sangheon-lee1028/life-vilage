/* ===== 🎖️ 전역 뒤 진로 선택 (인생 마을 전용) =====
 * 대학을 마치는 해에 입대하면(남자 23살), 예전에는 전역하자마자 '진로 선택' 없이 바로 취업 시장으로 들어가 버렸다.
 * 그래서 고등학교 때 꿈꾼 직업이 사라졌다. 이제 전역한 뒤 한 번 진로 선택이 뜬다. */
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const was=S&&S.stage;
    const r=_tk.apply(this,arguments);
    try{
      if(S&&!S.over&&was==='army'&&S.stage==='hunt'&&!S.slArmy&&!S.slCareerAsked&&S.univT>=(S.univLen||12)&&!S.pending&&!S.job){
        S.slCareerAsked=1;S.pending='career';
        addLog('🎖️ 전역했다. 이제 사회로 돌아갈 시간이다. 어떤 길로 갈지 정해야 한다.','big');
      }
    }catch(e){console.warn('army-career',e)}
    return r;
  };
})();
