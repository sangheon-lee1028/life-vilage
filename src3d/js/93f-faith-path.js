/* ===== 🙏 믿음 재능의 길 (인생 마을 전용 · 재능별 묶음 routes/faith.js) =====
 *  중학교 때 기독교(목사)·불교(스님) 길을 정한다 → 고등학교를 마치면 신학대학원·출가로 곧장 이어진다.
 *  그 뒤에는 시간이 지나면 자연스럽게 한 단계씩 올라간다. (예전 93-faith-aura-army.js 에서 나눔) */
SL_FAITH_CH('sl_faith','🙏 마음이 향하는 곳','교회 종소리와 절의 풍경 소리가 번갈아 마음에 남는다. 열네 살의 나는 어디에 마음이 기울까?',[
 ['✝️ 교회, 목사의 길','신학을 공부하고 사람들 곁에 서요',()=>{S.slFaith='pastor';S.hist.push(`${S.year} 🙏 목사의 길을 마음에 품었다`);applyFx({mental:3,happy:2});return '교회 청년부 선생님의 한마디가 오래 남았다. "사람 곁에 있는 일이야." 목사의 길을 마음에 품었다. (멘탈 +3, 행복 +2)'}],
 ['🪷 절, 스님의 길','출가하여 수행하는 길이에요',()=>{S.slFaith='monk';S.hist.push(`${S.year} 🙏 스님의 길을 마음에 품었다`);applyFx({mental:4,happy:1});return '템플스테이에서 새벽 종소리를 들었다. 마음이 이상하리만치 고요해졌다. 스님의 길을 마음에 품었다. (멘탈 +4, 행복 +1)'}]]);
/* 중학교 때 길을 정한다 */
(function(){
  hookPost('clubStep','faith-path',function(a,L){
    try{
      if(S.stage==='middle'&&S.stageT>=5&&!S.slChoice&&!S.pending&&S.talent==='faith'){
        S.slChoice=1;S.pending='sl_faith';L('🙏 문득 마음이 향하는 곳이 있다.','big');
      }
    }catch(e){}
  });
})();
/* 고등학교를 마치는 시점에 길이 갈린다 (군 재능의 입대는 93-army-enlist.js) */
(function(){
  hookPost('advance','faith-path-2',function(L){
    try{
      const log=(t,c)=>addLog(t,c);
      if(S.pending==='after'&&S.stage==='high'&&!S.slEntered){
        if(S.talent==='faith'&&S.slFaith==='monk'&&(S.partner||S.married)){   // 연인이나 가정이 있으면 출가하지 않는다: 이별 없이 목사의 길로 바꾼다
          S.slFaith='pastor';S.hist.push(`${S.year} 🙏 소중한 사람 곁에 남기로 하고 출가 대신 목사의 길을 택했다`);log('🙏 소중한 사람을 두고 떠날 수는 없었다. 출가 대신, 사람들 곁에 서는 목사의 길을 걷기로 했다.','big')}
        if(S.talent==='faith'&&S.slFaith){
          S.slEntered=1;S.pending=null;slFaithEnter(log);return}
      }
    }catch(e){console.warn('sl-path',e)}
  });
})();

/* 믿음의 길: 고등학교를 마치면 곧장 들어가고, 시간이 지나면 자연스럽게 한 단계씩 올라간다 */
function slFaithEnter(log){
  const c=clS(S);c.t=0;
  if(S.slFaith==='pastor'){c.path='pastor';c.step=1;S.money=Math.max(0,S.money-150);setJob(S,'종교','신학생',40);S.hist.push(`${S.year} 🙏 신학대학원에 진학했다`);applyFx({mental:2,spec:3});log('🎓 신학대학원에 진학했다. 성경과 신학, 그리고 사람 곁에 서는 법을 배우기 시작한다. (멘탈 +2, 스펙 +3, -150만원)','big')}
  else{c.path='monk';c.step=1;S.partner=false;S.married=false;setJob(S,'수행','행자',0);S.hist.push(`${S.year} 🙏 출가하여 행자가 되었다`);applyFx({mental:4,social:-6});log('🛕 세속의 인연을 내려놓고 출가했다. 머리를 깎고 회색 옷을 입은 순간, 이상하리만치 마음이 고요해졌다. (멘탈 +4, 인맥 -6)','big')}
}
const SL_FAITH_STEPS={
 pastor:[[1,10,()=>{const c=clS(S);c.step=2;c.t=0;setJob(S,'종교','전도사',120);S.hist.push(`${S.year} 📖 전도사로 사역을 시작했다`);applyFx({happy:3,spec:2});return '📖 교육전도사가 되어 아이들과 청년들을 가르치기 시작했다. (행복 +3, 스펙 +2)'}],
  [2,12,()=>{const c=clS(S);c.step=3;c.t=0;setJob(S,'종교','목사',400);S.hist.push(`${S.year} ✝️ 목사 안수를 받았다`);applyFx({happy:12,mental:6,spec:4});return '✝️ 목사 안수를 받았다. 원로 목사님들의 안수 아래 무릎을 꿇은 순간, 오래 걸어온 길이 한눈에 보였다. (행복 +12, 멘탈 +6, 스펙 +4)'}],
  [3,18,()=>{const c=clS(S);c.step=4;c.t=0;S.money=Math.max(0,S.money-300);setJob(S,'종교','담임 목사',550);S.hist.push(`${S.year} ⛪ 교회를 개척했다`);applyFx({happy:8,mental:3});return '⛪ 작은 상가 한 칸에서 교회를 열었다. 첫 예배에 온 성도는 열두 명이었다. (행복 +8, 멘탈 +3, -300만원)'}],
  [4,24,()=>{const c=clS(S);c.step=5;c.t=0;setJob(S,'종교','교단 총회장',700);S.hist.push(`${S.year} 🏛️ 교단 총회장으로 뽑혔다`);applyFx({happy:6,mental:2,spec:4});return '🏛️ 열두 명으로 시작한 교회가 자리를 잡았고, 교단 총회에서 총회장으로 뽑혔다. 단상에 서니 처음 개척하던 상가 한 칸이 떠올랐다. (행복 +6, 스펙 +4)'}]],
 monk:[[1,8,()=>{const c=clS(S);c.step=2;c.t=0;setJob(S,'수행',S.male?'사미':'사미니',0);S.hist.push(`${S.year} 📿 사미계를 받았다`);applyFx({mental:5,happy:3});return '📿 사미계를 받고 정식 수행자의 첫걸음을 내디뎠다. (멘탈 +5, 행복 +3)'}],
  [2,14,()=>{const c=clS(S);c.step=3;c.t=0;setJob(S,'수행',S.male?'스님 (비구)':'스님 (비구니)',0);S.hist.push(`${S.year} 🪷 구족계를 받고 스님이 되었다`);applyFx({mental:8,happy:6});return '🪷 구족계를 받아 정식 스님이 되었다. 오래 닦은 마음이 한결 가벼워졌다. (멘탈 +8, 행복 +6)'}],
  [3,16,()=>{const c=clS(S);c.step=4;c.t=0;setJob(S,'수행','주지 스님',0);S.hist.push(`${S.year} 🛕 작은 절의 주지가 되었다`);applyFx({mental:4,happy:4,social:3});return '🛕 산속 작은 절의 주지를 맡았다. 이제 수행만이 아니라 절 살림과 찾아오는 사람들의 마음까지 돌봐야 한다. (멘탈 +4, 행복 +4)'}],
  [4,24,()=>{const c=clS(S);c.step=5;c.t=0;setJob(S,'수행','큰스님',0);S.hist.push(`${S.year} 🪷 큰스님으로 모셔졌다`);applyFx({mental:8,happy:4});return '🪷 오랜 수행 끝에 사람들이 큰스님이라 부르기 시작했다. 법문을 들으러 먼 곳에서 찾아오는 사람들이 생겼다. (멘탈 +8, 행복 +4)'}]]
};
(function(){
  hookPost('clubStep','faith-path-3',function(a,L){
    try{
      if(S.talent!=='faith'||!S.slFaith||!S.job||!['종교','수행'].includes(S.job.tier))return;
      const c=clS(S);if(!c||!c.path)return;c.t=(c.t||0)+1;
      const st=(SL_FAITH_STEPS[c.path]||[]).find(x=>x[0]===c.step);
      if(st&&c.t>=st[1])L(st[2](),'big');
    }catch(e){}
  });
})();

/* 스님의 길을 걷는 동안에는 연애·결혼이 막힌다(이별이 없는 판이라 인연을 만들었다 끊는 일이 없게) */
invalidRule('수행자-인연',function(a){
  if(!S||!(S.slFaith==='monk'||(S.job&&S.job.tier==='수행')))return;
  if(a==='marry')return '출가한 몸이라 결혼할 수 없어.';
  if(a==='date'||a==='confess'||a==='blind'||a==='club'||a==='hunting'||a==='gwating')return '수행하는 동안에는 세속의 인연을 만들지 않기로 했어.';
},false,['marry','date','confess','blind','club','hunting','gwating']);
