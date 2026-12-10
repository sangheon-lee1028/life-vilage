/* ===== 🙏 믿음 · 🌑 카리스마 · 🎖️ 군 재능의 길 (인생 마을 전용) =====
 *  · 믿음 재능   : 중학교 때 기독교(목사)·불교(스님) 길을 정한다 → 고등학교를 마치면 신학대학원·출가로 곧장 이어진다.
 *  · 카리스마 재능: 중학교 때 지역의 왕(일진부터)·교주 길을 정한다. 이 길에는 법적 책임이 따르고 손을 씻는 길도 있지만,
 *                  일반 직업으로 돌아오는 길은 없다. (지역의 왕은 대학 대신 조직의 길, 교주는 교단을 세운다)
 *  · 군 재능     : 20살(고등학교 졸업 직후)에 입대한다. 부사관(조건 없음) · 장교(학업 60) · 전투기 조종사(체력 70·학업 70) · 특수부대(체력 90).
 *                  복무는 1년(4계절)이고, 복무를 마치면 대학으로 이어진다. */
const SL_FAITH_CH=(id,title,text,opts)=>{CH[id]={title,grid:2,text:()=>text,opts:opts.map((o,i)=>({id:'c'+i,label:o[0],desc:o[1]}))};APPLY[id]={};opts.forEach((o,i)=>APPLY[id]['c'+i]=o[2])};
SL_FAITH_CH('sl_faith','🙏 마음이 향하는 곳','교회 종소리와 절의 풍경 소리가 번갈아 마음에 남는다. 열네 살의 나는 어디에 마음이 기울까?',[
 ['✝️ 교회, 목사의 길','신학을 공부하고 사람들 곁에 서요',()=>{S.slFaith='pastor';S.hist.push(`${S.year} 🙏 목사의 길을 마음에 품었다`);applyFx({mental:3,happy:2});return '교회 청년부 선생님의 한마디가 오래 남았다. "사람 곁에 있는 일이야." 목사의 길을 마음에 품었다. (멘탈 +3, 행복 +2)'}],
 ['🪷 절, 스님의 길','출가하여 수행하는 길이에요',()=>{S.slFaith='monk';S.hist.push(`${S.year} 🙏 스님의 길을 마음에 품었다`);applyFx({mental:4,happy:1});return '템플스테이에서 새벽 종소리를 들었다. 마음이 이상하리만치 고요해졌다. 스님의 길을 마음에 품었다. (멘탈 +4, 행복 +1)'}]]);
SL_FAITH_CH('sl_aura','🌑 사람들이 따르는 기세','말 한마디에 분위기가 바뀐다. 아이들이 나를 보며 눈치를 본다. 이 힘을 어디에 쓸까? 이 길에는 늘 법적 책임이 따르고, 손을 씻는 길도 있다.',[
 ['👑 지역의 왕, 일진에서 시작','무리를 이끄는 길 · 법적 책임이 따라요',()=>{S.slAura='gang';try{gangJoin(1,'우리 반 애들')}catch(e){S.delinqRoute=true}applyFx({social:5,mental:-2,grade:-3});return '복도에서 아이들이 길을 열어 주었다. 무리의 중심에 서는 순간 짜릿했지만, 어딘가 서늘했다. (인맥 +5, 멘탈 -2, 학업 -3)'}],
 ['🕯️ 교주, 사람들의 마음을 모으는 길','교단을 세우는 길 · 선을 넘기 쉬워요',()=>{S.slAura='cult';S.hist.push(`${S.year} 🌑 사람의 마음을 모으는 일에 눈을 떴다`);applyFx({social:4,mental:-1});return '내 말에 귀 기울이는 아이들의 눈빛을 보았다. 사람의 마음을 움직이는 일에 눈을 떴다. (인맥 +4, 멘탈 -1)'}]]);
/* 중학교 때 길을 정한다 */
(function(){
  const _cs=clubStep;
  clubStep=function(a,L){
    _cs.apply(this,arguments);
    try{
      if(S.stage==='middle'&&S.stageT>=5&&!S.slChoice&&!S.pending&&(S.talent==='faith'||S.talent==='aura')){
        S.slChoice=1;S.pending=S.talent==='faith'?'sl_faith':'sl_aura';L(S.talent==='faith'?'🙏 문득 마음이 향하는 곳이 있다.':'🌑 사람들이 나를 대하는 눈빛이 달라졌다.','big');
      }
    }catch(e){}
  };
})();
/* 군 입대 선택 (20살) */
const SL_ARMY=[
 ['🪖 부사관','nco',0,0,'체력·학업 조건 없음'],
 ['🎖️ 장교','officer',60,0,'학업 60 이상'],
 ['✈️ 전투기 조종사','air',70,70,'체력 70 · 학업 70 이상'],
 ['🦅 특수부대','sf',0,90,'체력 90 이상']
];
const slArmyOpts=()=>SL_ARMY.map((j,i)=>({id:'a'+i,label:j[0],desc:j[4],lock:()=>{const g=j[2],h=j[3];if(j[1]==='air')return (S.health<70||S.grade<70)?'체력 70 · 학업 70 이상 필요':null;if(j[1]==='sf')return S.health<90?`체력 90 이상 필요 (지금 ${Math.round(S.health)})`:null;if(g)return S.grade<g?`학업 ${g} 이상 필요 (지금 ${Math.round(S.grade)})`:null;return null},_j:j}));
CH.sl_army={title:'🎖️ 스무 살, 입대한다. 어떤 길로 갈까?',grid:2,text:s=>`${s.name}에게 입영통지서가 날아왔다. 「군: 명령에 흔들리지 않는 강단」을 타고난 만큼 군에서 길을 찾는다. 복무는 1년이다.`,opts:s=>slArmyOpts()};
APPLY.sl_army=new Proxy({},{get:(t,k)=>()=>{
  const o=slArmyOpts().find(x=>x.id===k);if(!o)return '입대했다.';
  const j=o._j,type=j[1];
  S.prev='high';S.stage='army';S.slArmy=true;S.slArmyType=type;
  const fn=APPLY.army[type];let msg=fn?fn():'입대했다.';
  S.armyLeft=4;S.hist.push(`${S.year} 🎖️ ${j[0].replace(/^\S+\s/,'')}(으)로 입대 (1년)`);
  if(type==='air'){S.slPlan={name:'전투기 조종사',ico:'✈️',path:'fighter',tier:2}}
  S.pending=null;
  applyFx({health:4,money:60,mental:-1});
  return `${msg} 복무는 1년이다. 몸이 단단해지고 월급도 모였다. (체력 +4, +60만원)`;
}});
/* 고등학교를 마치는 시점에 길이 갈린다 */
(function(){
  const _ad=advance;
  advance=function(L){
    const wasStage=S.stage;
    _ad.apply(this,arguments);
    try{
      const log=(t,c)=>addLog(t,c);
      if(S.pending==='after'&&S.stage==='high'&&!S.slEntered){
        if(S.talent==='army'){S.slEntered=1;S.pending='sl_army';return}
        if(S.talent==='faith'&&S.slFaith){
          S.slEntered=1;S.pending=null;slFaithEnter(log);return}
        if(S.talent==='aura'&&S.slAura==='cult'){
          S.slEntered=1;S.pending=null;
          try{startLead(S,'세움');const c=clS(S);c.path='cult';c.step=0;S.hist.push(`${S.year} 🌑 사람들을 모아 교단을 세웠다`);log('🌑 사람들의 마음을 모아 작은 교단을 세웠다. 이 길에는 늘 법적 책임이 따른다.','big')}catch(e){}
          S.stage='gap';S.stageT=0;
          return}
        if(S.talent==='aura'&&S.slAura==='gang'){
          S.slEntered=1;S.pending=null;S.stage='gap';S.stageT=0;try{if(!S.gang)gangJoin(2,'동네 조직')}catch(e){}
          log('🌑 대학 대신 조직의 일을 택했다. 이 길에는 늘 대가가 따르지만, 손을 씻는 순간은 올 것이다.','big');S.hist.push(`${S.year} 🌑 대학 대신 조직의 길을 택했다`);return}
      }
      /* 전역 뒤에는 대학으로 이어진다 */
      if(S.slArmy&&!S.slArmyDone&&S.stage!=='army'&&!S.pending&&wasStage==='army'){
        S.slArmyDone=1;
        const np=S.slArmyType==='nco'?'n_nco':S.slArmyType==='sf'?'n_sf':null;
        if(np){try{const nm=np==='n_nco'?'부사관':'특수부대',pay=np==='n_nco'?560:620;setJob(S,'국방부',nm,pay);S.title=nm;S.path=np;S.slPlan={name:nm,ico:np==='n_nco'?'🎖️':'🪖',path:np,tier:1};try{rtSet(nm,{lv:0})}catch(e){}S.hist.push(`${S.year} 🎖️ 전역 대신 ${nm}(으)로 군에 남았다`);addLog(`🎖️ 전역 대신 군에 남기로 했다. ${nm}의 길이 시작된다.`,'big');return}catch(e){console.warn('army-job',e)}}
        if(S.stage==='high'||S.stage==='gap'){S.stage='high';S.stageT=0;S.pending='after'}
      }
    }catch(e){console.warn('sl-faith/army',e)}
  };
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
  const _cs=clubStep;
  clubStep=function(a,L){
    _cs.apply(this,arguments);
    try{
      if(S.talent!=='faith'||!S.slFaith||!S.job||!['종교','수행'].includes(S.job.tier))return;
      const c=clS(S);if(!c||!c.path)return;c.t=(c.t||0)+1;
      const st=(SL_FAITH_STEPS[c.path]||[]).find(x=>x[0]===c.step);
      if(st&&c.t>=st[1])L(st[2](),'big');
    }catch(e){}
  };
})();
