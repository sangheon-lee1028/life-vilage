/* ===== 💍 결혼과 아이: 선택으로 정한다 (인생 마을 전용) =====
 *  · 결혼: 20살부터, 연인이 있을 때 가끔 "결혼할까?" 선택창이 뜬다. (결혼한다 / 조금 더 사귄다 / 결혼하지 않는다)
 *  · 아이: 결혼한 뒤 가끔 "아이를 가질까?" 선택창이 뜬다. 자녀는 최대 2명. (갖기로 한다 / 입양 / 아직은 둘이 / 아이 없이)
 *  · 예전의 '저절로 프러포즈 결혼' 이벤트는 끈다. */
const SL_KID_MAX=2;
const slKids=()=>(S.kidsList||[]).length;
const slBusy=()=>!S||S.over||S.pending||['army','prison','middle','high'].includes(S.stage)||S.slFaith==='monk';
/* 예전 자동 프러포즈 이벤트 끄기 */
try{for(const e of EVENTS){if(e&&e.ok&&e.t&&/프러포즈|새 식구가 생겼다/.test(String(e.t)))e.ok=()=>false}}catch(e){}

CH.sl_marry={title:'💍 결혼 이야기가 나왔다',grid:1,
 text:s=>`${s.name}의 연인이 조심스럽게 말을 꺼냈다. "우리, 앞으로를 같이 생각해 볼까?" 함께한 시간이 쌓였다. 결혼은 기쁜 일이지만 비용과 책임이 따른다. (결혼식 약 1000만원 · 가진 돈 ${s.money}만원)`,
 opts:s=>[
  {id:'yes',label:'💍 결혼한다',desc:`행복 ↑ · 둘이 가정을 이뤄요 · 약 1000만원${s.money<1000?' (모자라면 빚)':''}`},
  {id:'later',label:'⏳ 조금 더 사귄다',desc:'서두르지 않아요 · 나중에 다시 이야기가 나와요'},
  {id:'no',label:'💞 결혼은 하지 않는다',desc:'연애만 이어 가요 · 결혼 이야기는 더 나오지 않아요'}]};
EVK.sl_marry=[null,null,null,'proposal'];
APPLY.sl_marry={
 yes:()=>{const c=1000;let note='';if(S.money>=c)S.money-=c;else{const short=c-S.money;S.money=0;S.debt=(S.debt||0)+short;note=` 모자란 ${short}만원은 빚으로 남았다.`}S.married=true;S.hist.push(`${S.year} 💍 결혼 (${age()}세)`);applyFx({happy:15,mental:3});playD('proposal');return `연인과 결혼식을 올렸다! 하객들의 박수 속에서 서로의 손을 꼭 잡았다. 이제 둘이 가정을 꾸려 간다.${note} (행복 +15, 멘탈 +3, -1000만원)`},
 later:()=>{S.marryT=8;applyFx({happy:2});return '아직은 서두르지 않기로 했다. 서로 웃으며 손을 잡았다. 시간이 필요한 사랑도 있다. (행복 +2)'},
 no:()=>{S.noMarry=true;S.hist.push(`${S.year} 💞 결혼 대신 연애를 이어 가기로 했다`);applyFx({mental:1});return '결혼이라는 형식 없이 지금처럼 서로를 아끼기로 했다. 각자의 방식으로 사랑한다. (멘탈 +1)'}};

CH.sl_kid={title:'👶 아이 이야기가 나왔다',grid:1,
 text:s=>{const n=slKids();return n?`가족이 된 ${(s.kidsList[0]||{}).name||'아이'}에게 동생이 있으면 어떨까, 배우자와 이야기를 나눴다. 아이는 최대 ${SL_KID_MAX}명까지 가질 수 있다.`:`배우자와 앞으로의 가족에 대해 이야기를 나눴다. 아이를 맞이하면 행복도 책임도 커진다. 아이는 최대 ${SL_KID_MAX}명까지 가질 수 있다.`},
 opts:s=>[
  {id:'try',label:'💞 아이를 갖기로 한다',desc:'몇 계절 안에 새 식구가 찾아와요 · 비용 약 100만원'},
  {id:'adopt',label:'🤝 입양을 알아본다',desc:'-150만원 · 3계절 뒤 새 식구를 맞이해요'},
  {id:'wait',label:'💑 아직은 둘이 지낸다',desc:'행복 ↑ · 나중에 다시 이야기가 나와요'},
  {id:'none',label:'🌿 아이 없이 살기로 한다',desc:'둘의 삶을 가꿔요 · 아이 이야기는 더 나오지 않아요'}]};
EVK.sl_kid=[null,null,null,'newlyhome'];
APPLY.sl_kid={
 try:()=>{S.planT=6;S.waitT=0;applyFx({happy:4,mental:1});S.hist.push(`${S.year} 💞 아이를 갖기로 마음먹었다`);return '배우자와 마주 앉아 아이를 맞이하기로 마음먹었다. 서로 손을 꼭 잡았다. 앞으로 몇 계절 안에 소식이 올 것이다. (행복 +4, 멘탈 +1)'},
 adopt:()=>{S.adoptT=3;S.waitT=0;applyFx({money:-150,mental:-1,happy:2});S.hist.push(`${S.year} 🤝 입양을 알아보기 시작했다`);return '입양 기관에서 상담을 받았다. 서류와 교육을 거쳐 몇 계절 뒤 새 식구를 만날 수 있다. (-150만원, 행복 +2)'},
 wait:()=>{S.waitT=10;applyFx({happy:3});return '아직은 둘이 시간을 보내기로 했다. 여유로운 신혼의 시간이 이어진다. (행복 +3)'},
 none:()=>{S.noKids=true;S.hist.push(`${S.year} 🌿 아이 없이 살기로 했다`);applyFx({mental:2});return '아이 없이 둘의 삶을 가꾸기로 했다. 각자의 방식으로 행복한 가정이다. (멘탈 +2)'}};

/* 아이는 최대 2명: 더 이상 오지 않도록 막는다 */
(function(){
  const _ak=hookIn('addKid');
  _ak.wrap=function(s){if(((s||S).kidsList||[]).length>=SL_KID_MAX)return;return _ak.apply(this,arguments)};
  const _fu=hookIn('familyUpkeep');
  _fu.wrap=function(){
    if(slKids()>=SL_KID_MAX){S.planT=0;S.adoptT=0}
    return _fu.apply(this,arguments);
  };
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(slBusy())return r;
      if(S.marryT>0)S.marryT--;
      /* 결혼: 20살부터, 연인이 있고 마음이 안정돼 있을 때 */
      if(S.partner&&!S.married&&!S.noMarry&&age()>=20&&!(S.marryT>0)&&S.happy>=45&&S.stage!=='dropM'&&Math.random()<.07){S.pending='sl_marry';return r}
      /* 아이: 결혼한 뒤, 2명까지 */
      if(S.married&&!S.noKids&&slKids()<SL_KID_MAX&&!(S.planT>0)&&!(S.adoptT>0)&&!(S.waitT>0)&&!(S.kidAskT>0)&&Math.random()<.08){S.pending='sl_kid';S.kidAskT=6;return r}
      if(S.kidAskT>0)S.kidAskT--;
    }catch(e){console.warn('marry-kids',e)}
    return r;
  };
})();
DEX.push({id:'sl_married',cat:'가족',ico:'💍',name:'결혼',rar:2,hint:'연인과 평생을 약속하기',desc:'서로의 손을 꼭 잡고 가정을 이뤘다.',test:()=>!!(S&&S.married)});
DEX.push({id:'sl_two_kids',cat:'가족',ico:'👨‍👩‍👧‍👦',name:'두 아이의 부모',rar:3,hint:'아이 둘을 가족으로 맞이하기',desc:'집 안이 두 아이의 웃음소리로 가득하다.',test:()=>!!(S&&(S.kidsList||[]).length>=2)});

/* ===== 🐾 반려동물: 중학교 때 한 판에 한 번, 입양할지 묻는다 ===== */
CH.sl_pet={title:'🐾 반려동물을 데려올까?',grid:2,
 text:s=>`${s.name}은(는) 집으로 가는 길에 유기동물 보호소 앞에서 발을 멈췄다. "엄마, 아빠… 우리도 같이 살면 안 돼요?" 데려오면 산책과 돌봄을 책임져야 한다.`,
 opts:()=>[
  ...['dog','cat','hamster'].map(t=>({id:t,label:`${PET[t].ico} ${PET[t].n}를 입양한다`,desc:(t==='dog'?'산책이 필요해요 · 유대가 깊어져요':t==='cat'?'독립적이고 포근해요':'작고 손이 덜 가요')+' · 돌봄비가 들어요'})),
  {id:'none',label:'🙅 지금은 데려오지 않는다',desc:'이번 인생에서는 다시 묻지 않아요'}]};
EVK.sl_pet=[null,null,null,'petadopt'];
APPLY.sl_pet={none:()=>{S.slPetAsked=1;return '아쉽지만 발걸음을 돌렸다. 책임질 준비가 되면 그때 생각하기로 했다.'}};
for(const t of ['dog','cat','hamster'])APPLY.sl_pet[t]=()=>{
  S.slPetAsked=1;petAdopt(t)(S);applyFx({happy:6,mental:3});try{playD('petadopt')}catch(e){}
  return `${PET[t].ico} ${S.pet.name}${batch(S.pet.name)?'이':'가'} 우리 집 식구가 되었다. (행복 +6, 멘탈 +3)`};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(S&&!S.over&&!S.dead&&!S.pending&&S.stage==='middle'&&!S.slPetAsked&&!S.pet&&(S.stageT||0)>=1&&((S.stageT||0)>=7||Math.random()<.2)){
        S.pending='sl_pet';addLog('🐾 보호소 유리창 너머로 눈이 마주쳤다.','ev')}
    }catch(e){console.warn('pet-ask',e)}
    return r;
  };
})();
