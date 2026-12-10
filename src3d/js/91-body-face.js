/* ===== 🪞 스무 살의 선택: 몸과 얼굴 (인생 마을 전용) =====
 *  · 운동이 귀찮아서 몸이 불어난 채 스무 살이 되면 → 약을 먹을지 말지 고민한다 (날씬해지는 약 / 몸을 만드는 약 / 안 한다)
 *  · 외모가 평범하거나 못생긴 편이면 → 성형외과에 갈지 말지 고민한다 (몸 선택이 먼저, 몇 달 뒤 얼굴)
 *  비용은 집안과 모아 둔 돈에 달려 있어서, 형편이 어려우면 잠겨 있다. 약과 성형에는 늘 부작용의 가능성이 따른다. */
const SL_BODY_COST={slim:100,build:250},SL_FACE_COST={surgery:400,care:60};
const slBodyFat=()=>!!(S.look&&['obese','fat'].includes(S.look.tier||S.look.body));
const slNeedFace=()=>!!(S.look&&['B','C'].includes(S.look.grade));
CH.sl_body={title:'💊 스무 살, 거울 앞에 서다',grid:3,text:s=>`${s.name}은(는) 거울 앞에서 한참 서 있었다. 운동을 미루며 지내다 보니 몸이 많이 불었다. 병원에서는 약 처방을 권한다. 약은 도움이 되지만 부작용이 있을 수 있고, 끊으면 다시 돌아오기 쉽다.`,opts:s=>[
 {id:'slim',label:'💊 날씬해지는 약을 처방받는다',desc:`체중이 빠져요 · -${SL_BODY_COST.slim}만원 · 속 불편 같은 부작용이 있을 수 있어요`,lock:()=>s.money<SL_BODY_COST.slim?`${SL_BODY_COST.slim}만원이 필요해요`:null},
 {id:'build',label:'💪 약과 PT로 몸을 만든다',desc:`살을 빼고 근육까지 붙여요 · -${SL_BODY_COST.build}만원 · 몸이 훨씬 좋아져요`,lock:()=>s.money<SL_BODY_COST.build?`${SL_BODY_COST.build}만원이 필요해요`:null},
 {id:'skip',label:'🙅 약은 먹지 않는다',desc:'있는 그대로 두고 천천히 움직여 봐요'}]};
APPLY.sl_body={
 slim:()=>{S.money-=SL_BODY_COST.slim;S.fit=Math.max(S.fit||0,48);S.look.tier='normal';S.look.body='normal';S.slBodyDone=1;
   const side=Math.random()<.25;applyFx({happy:6,mental:3,health:side?-3:1});S.hist.push(`${S.year} 💊 약 처방으로 살을 뺐다`);
   return `💊 처방받은 약을 꾸준히 먹었다. 몇 달 뒤 옷이 헐렁해지고 걸음이 가벼워졌다.${side?' 속이 불편한 날도 있었다.':''} (행복 +6, 멘탈 +3${side?', 체력 -3':', 체력 +1'}, -${SL_BODY_COST.slim}만원)`},
 build:()=>{S.money-=SL_BODY_COST.build;S.fit=Math.max(S.fit||0,66);S.look.tier='fit';S.look.body='fit';S.slBodyDone=1;
   applyFx({happy:9,mental:4,health:5});S.hist.push(`${S.year} 💪 약과 PT로 몸을 만들었다`);
   return `💪 약 처방과 PT를 병행했다. 석 달 뒤, 거울 속 몸의 선이 또렷해졌다. 사람들이 달라졌다고 말한다. (행복 +9, 멘탈 +4, 체력 +5, -${SL_BODY_COST.build}만원)`},
 skip:()=>{S.slBodyDone=1;applyFx({mental:1});return '약은 먹지 않기로 했다. 대신 오늘부터 조금씩 걸어 보기로 했다. 마음먹는 것부터가 시작이다. (멘탈 +1)'}
};
CH.sl_face={title:'💉 스무 살, 얼굴에 대한 고민',grid:3,text:s=>`${s.name}은(는) 거울 속 얼굴을 한참 바라보았다. 친구가 성형외과 이야기를 꺼냈다. 얼굴을 다듬을 수도, 그대로 갈 수도 있다. 수술에는 비용과 부작용의 가능성이 따른다.`,opts:s=>[
 {id:'surgery',label:'💉 성형외과에서 얼굴을 다듬는다',desc:`인상이 한 단계 좋아질 수 있어요 · -${SL_FACE_COST.surgery}만원 · 부작용 위험`,lock:()=>s.money<SL_FACE_COST.surgery?`${SL_FACE_COST.surgery}만원이 필요해요`:null},
 {id:'care',label:'🌿 피부 관리와 스타일로 가꾼다',desc:`부담 없이 인상을 정돈해요 · -${SL_FACE_COST.care}만원`,lock:()=>s.money<SL_FACE_COST.care?`${SL_FACE_COST.care}만원이 필요해요`:null},
 {id:'skip',label:'🙂 이 얼굴 그대로 간다',desc:'있는 그대로의 나를 받아들여요'}]};
APPLY.sl_face={
 surgery:()=>{S.money-=SL_FACE_COST.surgery;S.slFaceDone=1;
   if(Math.random()<.18){applyFx({mental:-4,happy:-3,health:-2});S.hist.push(`${S.year} 💉 성형 후 붓기와 불만족을 겪었다`);return `💉 수술은 무사히 끝났지만 붓기가 오래 빠지지 않았고, 결과도 기대와 조금 달랐다. 마음이 복잡했다. (멘탈 -4, 행복 -3, 체력 -2, -${SL_FACE_COST.surgery}만원)`}
   const up=gradeUp(S.look,'성형');applyFx({happy:8,mental:3});S.hist.push(`${S.year} 💉 성형외과에서 얼굴을 다듬었다`);
   return `💉 붓기가 빠지고 거울을 봤다. 내 얼굴인데 낯설도록 달라 보였다.${up?` 외모는 이제 ${gradeName(S.look.grade,S.male)} 쪽이다.`:' 크게 달라지진 않았지만 마음은 가벼워졌다.'} (행복 +8, 멘탈 +3, -${SL_FACE_COST.surgery}만원)`},
 care:()=>{S.money-=SL_FACE_COST.care;S.slFaceDone=1;const up=Math.random()<.3&&gradeUp(S.look,'피부 관리와 스타일');applyFx({happy:4,mental:2});S.hist.push(`${S.year} 🌿 피부 관리와 스타일로 가꿨다`);
   return `🌿 피부과와 미용실을 오가며 나에게 맞는 스타일을 찾았다.${up?` 한결 인상이 좋아졌다. 외모는 이제 ${gradeName(S.look.grade,S.male)} 쪽이다.`:' 꾸준히 가꾸니 표정이 밝아졌다.'} (행복 +4, 멘탈 +2, -${SL_FACE_COST.care}만원)`},
 skip:()=>{S.slFaceDone=1;applyFx({mental:3,happy:1});return '🙂 거울을 보며 피식 웃었다. "그래, 이게 나지." 마음이 오히려 편해졌다. (멘탈 +3, 행복 +1)'}
};
/* 20살이 되면 몸 → 몇 달 뒤 얼굴 순서로 고민이 찾아온다 */
(function(){
  const _cs=hookIn('clubStep');
  _cs.wrap=function(a,L){
    _cs.apply(this,arguments);
    try{
      if(S.pending||S.over||S.dead||!S.look||!S.talent||['army','prison'].includes(S.stage)||S.year<2020)return;
      if(S.slBodyDone==null&&S.slBodyAsk==null){S.slBodyAsk=1;if(slBodyFat()){S.pending='sl_body';L('🪞 스무 살이 되었다. 문득 거울 속 모습이 낯설다.','big');return}S.slBodyDone=1}
      if(S.slBodyDone&&S.slFaceDone==null&&!S.slFaceAsk){
        S.slFaceWait=(S.slFaceWait||0)+1;
        if(S.slFaceWait>=3){S.slFaceAsk=1;if(slNeedFace()){S.pending='sl_face';L('💄 요즘 들어 얼굴에 대한 생각이 부쩍 많아졌다.','big');return}S.slFaceDone=1}
      }
    }catch(e){}
  };
})();
/* 몸의 흐름: 운동을 좋아하면 몸이 점점 좋아지고, 귀찮아하면 천천히 불어난다 (기존에는 누구나 서서히 불어났다) */
(function(){
  const _ls=hookIn('looksStep');
  _ls.wrap=function(a,L){
    try{if(S&&S.look&&S.talent&&typeof S.sportLike==='boolean'&&!['army','prison'].includes(S.stage)){S.fit=cl((S.fit==null?50:S.fit)+(S.sportLike?1.25:1.6))}}catch(e){}
    return _ls.apply(this,arguments);
  };
})();
