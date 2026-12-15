/* ===== 🎖️ 군 재능의 길 (인생 마을 전용) =====
 *  · 군 재능     : 20살(고등학교 졸업 직후)에 입대한다. 부사관(조건 없음) · 장교(학업 60) · 전투기 조종사(체력 70·학업 70) · 특수부대(체력 90).
 *                  복무는 1년(4계절)이고, 복무를 마치면 대학으로 이어진다.
 * 믿음 재능의 길은 재능별 묶음(routes/faith.js · routes/aura.js)으로 나중에 불러온다: 93f-faith-path.js · 93g-aura-path.js
 * SL_FAITH_CH 는 두 묶음이 함께 쓰는 선택창 도우미라 여기(본 묶음)에 둔다. */
const SL_FAITH_CH=(id,title,text,opts)=>{CH[id]={title,grid:2,text:()=>text,opts:opts.map((o,i)=>({id:'c'+i,label:o[0],desc:o[1]}))};APPLY[id]={};opts.forEach((o,i)=>APPLY[id]['c'+i]=o[2])};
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
/* 고등학교를 마치면 입대하고, 전역 뒤에는 대학으로 이어진다 */
(function(){
  hookAround('advance','army-enlist',_ad=>function(L){
    const wasStage=S.stage;
    _ad.apply(this,arguments);
    try{
      if(S.pending==='after'&&S.stage==='high'&&!S.slEntered&&S.talent==='army'){S.slEntered=1;S.pending='sl_army';return}
      /* 전역 뒤에는 대학으로 이어진다 */
      if(S.slArmy&&!S.slArmyDone&&S.stage!=='army'&&!S.pending&&wasStage==='army'){
        S.slArmyDone=1;
        const np=S.slArmyType==='nco'?'n_nco':S.slArmyType==='sf'?'n_sf':null;
        if(np){try{const nm=np==='n_nco'?'부사관':'특수부대',pay=np==='n_nco'?560:620;setJob(S,'국방부',nm,pay);S.title=nm;S.path=np;S.slPlan={name:nm,ico:np==='n_nco'?'🎖️':'🪖',path:np,tier:1};try{rtSet(nm,{lv:0})}catch(e){}S.hist.push(`${S.year} 🎖️ 전역 대신 ${nm}(으)로 군에 남았다`);addLog(`🎖️ 전역 대신 군에 남기로 했다. ${nm}의 길이 시작된다.`,'big');return}catch(e){console.warn('army-job',e)}}
        if(S.stage==='high'||S.stage==='gap'){S.stage='high';S.stageT=0;S.pending='after'}
      }
    }catch(e){console.warn('sl-faith/army',e)}
  });
})();
/* 🦅 특수부대 단계를 1년(12달) 복무에 맞춘다. 원래 일정(40-special-forces.js)은 22달짜리라
 * 마을에서는 생존 훈련·작전 브리핑·야간 침투·교전·훈장이 한 번도 오지 않았다. 순서와 내용은 그대로, 달만 앞당긴다. */
for(const k of Object.keys(SF_STEPS))delete SF_STEPS[k];
Object.assign(SF_STEPS,{1:'sf_hell',2:'sf_range',3:'sf_yugyuk',4:'sf_jump',5:'sf_survive',7:'sf_brief',8:'sf_infil',9:'sf_battle',11:'sf_medal'});
