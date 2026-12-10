/* ===== 🎬 연애 · 알바 · 운동 '끼어들기' 정리 (인생 마을 전용) =====
 * 학교를 졸업한 뒤에는 달마다 하는 일 중 연애(데이트·소개팅·미팅)·알바·운동이 너무 자주, 몰려서 나오곤 했다.
 * 이제 이 셋은 '가끔 끼어드는' 일이다: 한 번 나오면 한동안은 다시 나오지 않고, 서로 연달아 나오지도 않는다.
 *  · 연애: 연인이 없으면 반년에 한 번쯤, 연인이 있으면 넉 달에 한 번쯤 (데이트·소개팅 모두 포함)
 *  · 알바: 돈이 부족하거나 대학생일 때 위주로, 석 달에 한 번쯤
 *  · 운동: 운동을 좋아하면 석 달에 한 번, 아니면 여섯 달에 한 번쯤
 *  · 도박은 도박 성향(10%)일 때만 따로 찾아온다 (90-gambling.js).
 * 학교 시절(중·고)의 달마다 하는 일은 95-school-life.js 가 맡는다. */
const INT_KIND={club:'love',date:'love',blind:'love',hunting:'love',gwating:'love',concert:'love',parttime:'work',exercise:'sport',pool:'sport'};
const INT_GAP={love:{partner:4,single:6},work:{any:3},sport:{like:3,lazy:6}};
(function(){
  const _fc=hookIn('freeChoice');
  _fc.wrap=function(){
    let a=_fc.apply(this,arguments);
    try{
      if(!S||!S.talent||['middle','high'].includes(S.stage))return a;
      S.slInt=S.slInt||{};const I=S.slInt;
      for(const k of Object.keys(I))if(I[k]>0)I[k]--;
      /* 헌팅포차는 대학생 때 위주. 직장인이 되면 평소 노는 곳이 클럽이다 */
      if(a==='hunting'&&['job','biz'].includes(S.stage))a='club';
      const kind=INT_KIND[a];
      if(kind){
        /* 한 번 나온 종류는 한동안 쉬고, 방금 다른 끼어들기가 있었다면 한 달 쉰다 */
        const blocked=(I[kind]>0)||(I.any>0)||(kind==='work'&&S.money>=300&&S.stage!=='univ'&&Math.random()<.7);
        if(blocked){
          for(let i=0;i<10;i++){a=_fc.apply(this,arguments);if(!INT_KIND[a])break}
          if(INT_KIND[a])a='rest';
        }else{
          const g=kind==='love'?(S.partner?INT_GAP.love.partner:INT_GAP.love.single):kind==='work'?INT_GAP.work.any:(S.sportLike?INT_GAP.sport.like:INT_GAP.sport.lazy);
          I[kind]=g;I.any=2;
        }
      }
    }catch(e){console.warn('interrupts',e)}
    return a;
  };
})();
