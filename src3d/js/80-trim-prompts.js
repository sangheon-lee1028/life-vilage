/* ===== ✂️ 선택창 줄이기 (인생 마을 전용) =====
 *  · "문득 외로워진다"는 한 인생에 2번만 나온다.
 *  · (두바이 초콜릿 열풍 이벤트는 한때 뺐지만, 유행한 기간(2024.5~2025.4)에만 확률로 나오게 다시 살렸다. 72-eras.js) */
(function(){
  tickStep('trim-prompts',function(){
    try{
      if(S&&S.pending==='dm_lonely'){
        S.slLonely=(S.slLonely||0)+1;
        if(S.slLonely>2)S.pending=null;
      }
    }catch(e){console.warn('trim-prompts',e)}
    });
})();
