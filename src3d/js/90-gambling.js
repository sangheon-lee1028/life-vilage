/* ===== 🎰 도박 성향 (인생 마을 전용) =====
 * 시작할 때 10%의 아이는 '도박을 좋아하는' 성향을 갖는다. (화면에는 보이지 않는다)
 *  · 19살부터 가끔 "한 판 할까?"가 찾아오고, 따고 잃는 일이 쌓인다. 잃은 돈은 빚이 되고, 빚은 달마다 불어난다.
 *  · 빚이 커지면 위기가 온다: 가족에게 털어놓기 / 상담·치료 / 더 큰 판 / 불법으로 돈 마련하기.
 *  · 마지막 길을 택하면 경찰 조사 → 재판 → 수감으로 이어진다. 돌아오는 길(가족·상담)은 언제나 열려 있다.
 * 이 이야기는 가상의 도박만 다루며, 도박은 빚과 중독, 가족의 해체로 이어질 수 있다는 점을 늘 함께 보여 준다. */
CH.sl_gamble={title:'🎰 불 켜진 간판 앞',grid:3,text:s=>{const first=!s.slGambleSeen;return first?`${s.name}은(는) 친구의 권유로 불 켜진 간판 앞에 섰다. 한 판만 해 볼까? ※ 도박은 중독과 빚, 가족의 해체로 이어질 수 있어요. 도박 문제로 힘들다면 한국도박문제예방치유원(1336)에서 도움을 받을 수 있어요. (이 이야기에서는 가상의 도박만 다룹니다)`:`손이 또 간판 쪽으로 향한다. ${s.debt?`지금 빚은 ${s.debt}만원이다. `:''}한 판 할까?`},opts:s=>[
 {id:'light',label:'🎰 가볍게 한 판',desc:'60만원 · 따면 짜릿, 잃으면 쓰려요'},
 {id:'big',label:'🎲 큰 판에 건다',desc:'250만원 · 크게 따거나 크게 잃어요 · 빚 위험 ↑↑'},
 {id:'skip',label:'🚶 돌아선다',desc:'마음을 다잡고 발길을 돌려요'}]};
APPLY.sl_gamble={
 light:()=>slBet(60,.42,false),
 big:()=>slBet(250,.38,true),
 skip:()=>{S.slGambleSeen=1;S.addict=Math.max(0,(S.addict||0)-1);applyFx({mental:2});return '🚶 간판을 한참 바라보다 돌아섰다. 주머니 속 돈이 그대로여서 마음이 놓였다. (멘탈 +2)'}
};
function slBet(stake,p,big){
  S.slGambleSeen=1;S.addict=(S.addict||0)+(big?2:1);let msg;
  if(Math.random()<p){S.money+=stake*2;S.addict+=1;applyFx({happy:3});msg=`🎰 운이 따라 ${stake*2}만원을 땄다. 짜릿했다… 그래서 더 위험하다. (+${stake*2}만원, 행복 +3)`}
  else{loseMoney(stake);applyFx({mental:-5,happy:-2});msg=`🎰 순식간에 ${stake}만원이 사라졌다. "다음엔 딸 수 있다"는 생각이 떠나지 않는다. (-${stake}만원, 멘탈 -5${S.debt?`, 빚 ${S.debt}만원`:''})`}
  S.hist.push(`${S.year} 🎰 도박에 손을 댔다`);
  if((S.addict||0)>=4&&!S.gambling){S.gambling=true;S.hist.push(`${S.year} 🎰 도박에 빠졌다`)}
  return msg;
}
/* 빚이 커졌을 때의 위기 */
CH.sl_debt={title:'💸 빚이 목을 조인다',grid:2,text:s=>`빚이 ${s.debt}만원까지 불었다. 독촉 전화가 쉴 새 없이 오고, 잠을 이루기 어렵다. 이 상황에서 ${s.name}은(는) 어떻게 할까?`,opts:s=>[
 {id:'family',label:'🏠 가족에게 모든 것을 털어놓는다',desc:'빚 일부를 도와줘요 · 관계는 흔들려요 · 돌아오는 길'},
 {id:'again',label:'🎲 한 번에 만회해 본다',desc:'큰 판 · 25%로 크게 따지만 대부분 더 깊어져요'},
 {id:'crime',label:'🕶️ 불법적인 방법으로 돈을 마련한다',desc:'서류를 속이거나 남의 돈에 손대요 · 적발되면 수감 위험 ↑↑'}]};
APPLY.sl_debt={
 family:()=>{const h=Math.min(S.debt||0,300);S.debt=Math.max(0,(S.debt||0)-h);S.addict=Math.max(0,(S.addict||0)-3);S.gambling=false;applyFx({mental:-4,social:-2,happy:1});S.hist.push(`${S.year} 🏠 가족에게 도박 사실을 털어놓았다`);return `🏠 가족 앞에서 처음으로 모든 걸 털어놓았다. 긴 침묵 끝에 부모님이 ${h}만원을 보태 주셨다. 눈물 섞인 꾸지람을 오래 들었다. (빚 -${h}만원, 멘탈 -4, 인맥 -2)`},
 again:()=>{S.addict=(S.addict||0)+2;if(Math.random()<.25){const d0=S.debt||0,w=Math.round(d0*1.2);S.debt=0;S.money+=Math.max(0,w-d0);applyFx({happy:4});return `🎲 믿기지 않게 큰 판에서 이겼다. 빚을 모두 갚고도 돈이 남았다. 하지만 이 달콤함이 더 깊은 늪이라는 걸 마음 한구석은 알고 있다. (빚 해결)`}
   addDebt(300);applyFx({mental:-8,happy:-4});return `🎲 만회하려던 판에서 또 졌다. 빚이 ${S.debt}만원으로 늘었다. 손이 떨렸다. (빚 +300만원, 멘탈 -8)`},
 crime:()=>{S.slCrime=1;S.hist.push(`${S.year} 💸 빚을 갚으려 불법에 손을 댔다`);try{startCrime('fraud')}catch(e){}return '🕶️ 서류를 꾸며 돈을 빌리고 남의 돈에 손을 댔다. 한동안은 숨통이 트였지만, 오래가지 않았다…'}
};
/* 19살부터 가끔 한 판이 찾아오고, 빚이 커지면 위기가 온다 */
(function(){
  const _cs=hookIn('clubStep');
  _cs.wrap=function(a,L){
    _cs.apply(this,arguments);
    try{
      return;   // 도박 갈래는 없앴다
      if(S.pending||S.over||S.dead||!S.gambleLike||['army','prison','middle','high'].includes(S.stage)||(S.year-2000)<19)return;
      const q=S.year*4+S.season;
      if((S.debt||0)>=500&&q-(S.slDebtQ||-99)>=6&&Math.random()<.6){S.slDebtQ=q;S.pending='sl_debt';L('💸 독촉 문자가 연달아 도착했다. 더는 모른 척할 수 없다.','big');return}
      if(Math.random()<(S.gambling?.18:.09)){S.pending='sl_gamble';L('🎰 퇴근길에 친구가 "한 판 할래?"라고 물었다.','ev')}
    }catch(e){}
  };
})();
