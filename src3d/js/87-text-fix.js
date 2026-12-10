/* ===== ✏️ 인생 마을 문구 정리: 13~30세 · 선택형 게임에 맞게 예전 글을 바꾼다 ===== */
(function(){
  try{
    for(const k of Object.keys(ENDING_DESC)){
      ENDING_DESC[k]=ENDING_DESC[k].replace(/26살/g,'30살').replace(/지난 13년/g,'지난 17년').replace(/신의 속삭임에 따라/g,'스스로 고른 선택에 따라')
    }
  }catch(e){console.warn('text-fix',e)}
})();
