/* ===== ✂️ 선택창 줄이기 (인생 마을 전용) =====
 *  · "문득 외로워진다"는 한 인생에 2번만 나온다.
 *  · 두바이 초콜릿 열풍 이벤트는 뺐다. */
try{const i=ERA_EVENTS.findIndex(e=>e&&e.id==='dubaichoco');if(i>=0)ERA_EVENTS.splice(i,1)}catch(e){}
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(S&&S.pending==='dm_lonely'){
        S.slLonely=(S.slLonely||0)+1;
        if(S.slLonely>2)S.pending=null;
      }
    }catch(e){console.warn('trim-prompts',e)}
    return r;
  };
})();
