/* ===== 👀 윗자리 견학: 낮은 단계일 때 선배를 따라 높은 단계의 일터를 한 번 구경한다 (인생 마을 전용) =====
 * 4~5단계에서만 나오던 일터 장면을 초반에도 볼 수 있게 한다. 직업마다 한 단계에 한 번, 통틀어 두 번까지. */
(function(){
  /* 지금 직업에서 견학 갈 만한 곳: 4단계부터 나오는 장면, 없으면 3단계 장면 */
  /* 변호사는 자기 단계가 2까지라, 법조 사다리 윗자리(검사·판사)의 일터를 구경한다 */
  const UP={'변호사':['검사','판사']};
  const spots=t=>{const from=n=>(UP[t]||[t]).flatMap(j=>{const plan=SL_STAGE_PLAN[j]||{};
      return (SL_WORK[j]||[]).filter(x=>plan[x]&&Math.min(...plan[x])>=n&&!/retire|spaceship|space_/.test(x)).map(scene=>({scene,job:j,min:Math.min(...plan[scene])}))});
    const hi=from(4);return hi.length?hi:from(3)};
  CH.job_tour={title:'👀 선배가 구경 가자고 한다',grid:1,
    text:s=>`${s.name}의 일솜씨를 눈여겨본 선배가 말했다. "${(s.tourAt||{}).who||'윗자리'} 일하는 데, 한번 따라와 볼래? 미리 봐 두면 다를 거야."`,
    opts:()=>[
      {id:'note',label:'📝 유심히 보며 메모한다',desc:'실력 ↑ · 조금 지쳐요'},
      {id:'ask',label:'🙋 선배에게 이것저것 묻는다',desc:'인맥 ↑'},
      {id:'enjoy',label:'👀 편하게 구경한다',desc:'행복 ↑'}]};
  const go=(fx,msg)=>()=>{
    const at=S.tourAt||{};applyFx(fx);
    (S.tour=S.tour||{})[at.key]=1;   // 고른 뒤에 적는다: 다른 선택창에 밀리면 다음에 다시 뜬다
    try{if(at.scene){const key='wk:'+at.scene;if(!W3_MAP[key])W3_MAP[key]={scene:at.scene,pose:slPoseOf(at.scene)};playD(key)}}catch(e){}
    S.hist.push(`${S.year} 👀 ${at.who||'윗자리'} 일터 견학`);return msg};
  APPLY.job_tour={
    note:go({spec:3,mental:-1},'보이는 것마다 적었다. 언젠가 저 자리에 서 보고 싶다는 생각이 들었다. (스펙 +3, 멘탈 -1)'),
    ask:go({social:3},'질문이 많다며 웃던 선배가 아는 사람들을 하나씩 소개해 주었다. (인맥 +3)'),
    enjoy:go({happy:3},'같은 직업인데 보이는 풍경이 달랐다. 돌아오는 길이 괜히 설렜다. (행복 +3)')};
  tickStep('job-tour',function(){
    try{
      if(!S||S.over||S.dead||S.pending||S.heldEv||S.stage!=='job'||!S.job||!ROUTES[S.job.title])return;
      const t=S.job.title,lv=rtOf(t).lv,key=t+':'+lv;S.tour=S.tour||{};
      if(lv>1||S.tour[key]||Object.keys(S.tour).length>=2||Math.random()>.08)return;
      const list=spots(t);if(!list.length)return;
      const at=list[Math.floor(Math.random()*list.length)],st=ROUTES[at.job].stages;
      S.tourAt={key,scene:at.scene,who:st[Math.min(st.length,at.min)-1]};S.pending='job_tour';
    }catch(e){console.warn('job-tour',e)}
  });
})();
