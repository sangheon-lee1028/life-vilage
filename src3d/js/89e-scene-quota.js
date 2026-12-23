/* ===== 🧮 단계별 장면 개수 고정 (인생 마을 전용) =====
 * 한 판에 나오는 장면을 단계·종류별로 정해 둔다. 장면 하나 = 자동 진행 한 걸음(이번 달 장면) 또는 선택 이벤트 하나.
 *  · 이번 달 카드는 아직 칸이 남은 종류만 나온다.
 *  · 선택 이벤트도 그 종류 칸이 다 찼으면 나오지 않는다(진학·입시·졸업·승진·사건 줄거리처럼 꼭 필요한 건 예외).
 *  · 남은 걸음이 남은 칸 수와 같아지면, 비어 있는 종류(학교 행사·추석·연애 등)를 그 걸음에 채워 넣는다.
 *  · 한 걸음이 몇 달인지는 '남은 개월 ÷ 남은 칸'으로 정해서, 단계가 끝날 때 칸 수가 딱 맞게 한다.
 *  · 직장: 승진 단계마다 일 5 + (연애·가족 3 또는 친구·놀기 3). 처음 취업할 때 어느 쪽으로 살지 고른다. */
(function(){
  /* ---- 정해 둔 개수 ---- */
  const QUOTA={
    middle:{study:1,fstudy:1,school:3,pw:1,play:1,love:1,career:1},                        // 9 (15세 중2 시작: 중학교 2년)
    high:  {study:4,fstudy:2,school:4,pw:2,play:1,love:1,family:1,career:3,health:1},   // 19
    univ:  {fstudy:2,school:2,pw:5,drink:2,love:3,family:1,career:1},                   // 16
    army:  {work:2,school:1,play:1,health:1}                                             // 5
  };
  /* pw = 친구와 놀기 + 알바를 합친 칸. 집안에 따라 나눈다(95-school-life.js 와 같은 비율):
   * 잘사는 집 알바 10% · 적당한 집 50% · 못사는 집 90% */
  const WORK_SHARE={rich:.1,mid:.5,poor:.9};
  const splitPW=q=>{if(!q||!q.pw)return q;const o={...q};delete o.pw;const w=S.stage==='middle'?0:Math.round(q.pw*(WORK_SHARE[S.family]??.5));   /* 중학생은 알바를 못 한다 */o.work=(o.work||0)+w;o.play=(o.play||0)+q.pw-w;return o};
  /* 승진 단계마다: 일 장면 1~3단계 3개 · 4~5단계 4개 + 연애·가족(또는 친구·놀기) 3개.
   * 승진 길이 없는 직업은 1년 반을 한 단계로 쳐서 같은 규칙(y0~y2 → 3개, 그 뒤 4개) */
  const JOBQ=k=>{const lv=String(k||'').replace(/^job/,'').replace(/^y/,'');const w=(+lv||0)>=3?4:3;return S.lovePath==='friends'?{work:w,play:3}:{work:w,love:3}};
  const NAME={study:'혼자 공부',fstudy:'친구랑 공부',school:'학교·단체활동',play:'친구·놀기',drink:'술자리',love:'연애',family:'가족',career:'진로·입시',health:'운동·휴식',work:'일',life:'생활 사건'};
  window.__QNAME=NAME;

  /* ---- 새 행동: 👥 친구랑 공부 ---- */
  ACT.groupstudy={n:'친구랑 공부',i:'👥',fx:{grade:3,social:2,mental:-1}};
  NARR.groupstudy=n=>pick([`${eun(n)} 친구들과 모여 앉아 서로 모르는 문제를 물어봤다.`,`${ga(n)} 친구와 시험 범위를 나눠 요약 노트를 만들었다.`,`${eun(n)} 친구들과 문제를 내고 맞히며 공부했다. 웃다가 혼나기도 했다.`]);
  try{W3_MAP.groupstudy={scene:'study_cafe',pose:'study'}}catch(e){}
  invalidRule('같이공부-친구없음',function(a){
    if(a==='groupstudy')return (S&&['middle','high','univ'].includes(S.stage))?null:'같이 공부할 친구가 없어요.';
  },false,['groupstudy']);

  /* ---- 직장 생활 방향(처음 취업할 때 한 번) ---- */
  /* 결혼했든 안 했든 늘 묻는다. 처지에 맞게 말만 바꾼다 */
  CH.job_life={title:'🧭 직장인이 됐다. 일 말고는 어떻게 살까?',text:s=>`${eun(s.name)} 첫 출근을 앞두고 있다. 일 말고 남는 시간은 어떻게 쓸까?`,opts:s=>[
    {id:'love',label:s.married?'👨‍👩‍👧 가족과 보내는 시간을 챙긴다':s.partner?'💘 연인과 결혼까지 생각한다':'💘 연애하고 결혼도 하고 싶다',desc:'승진 단계마다 연애·가족 장면 3번'},
    {id:'friends',label:s.married?'🍻 퇴근 후엔 친구들과 어울린다':'🍻 친구들과 자유롭게 놀래',desc:'승진 단계마다 친구·놀기 장면 3번'}]};
  APPLY.job_life={love:()=>{S.lovePath='love';return '💘 일도 사랑도 놓치지 않기로 했다.'},friends:()=>{S.lovePath='friends';return '🍻 퇴근 후엔 친구들과 자유롭게 지내기로 했다.'}};

  /* ---- 종류 나누기 ---- */
  const ESS=[   // 꼭 필요한 이벤트 → [모양, 종류]
    [/^era_covid$/,null],                                                                     // 2020년 1월에 무조건
    [/_(w|l|end)$/,null],                                                                     // 이어지는 이야기(종류는 아래에서)
    [/^(hs|sl_plan|after|admit|major|career|univ2|army|sl_army|sl_faith|sl_aura|job_life)$/,'career'],
    [/^cl_grad/,'school'],
    [/^(rt|jd_|jgd_|j3_|jfn_|jt_|js_|md_|fm\d|sl_mu|sl_film|tm_job)/,'work'],
    [/^(ath_|tm_scout|cb\d*_band)/,'school'],
    [/^sf_/,'work'],
    [/^case_/,'work'],                                                                        // 법조·경찰·소방 사건(73q·73s): 예전엔 '생활 사건'으로 떨어져 55개가 한 번도 못 나왔다                                                                          // 특수부대 훈련·작전 줄거리(40-special-forces): 군대 칸(5)이 다 차도 막지 않는다                                                  // 운동부 스카우트·길거리 캐스팅·밴드 데뷔 줄거리는 진로가 걸려 있어 막지 않는다(동아리 MT·모집 같은 cbg_ 는 막을 수 있다)
    [/^(gg_|police|trial|tough|remorse|cheat|hd_|cult|tempt|lt_newkid)/,'life']];
  const CAT=[
    [/^(ne_|nv_|dm_offer|dm_customer|dm_coworker|lt_lunch|sl_nu_)/,'work'],   // sl_nu_ = 간호사 병동 일(76b)
    [/^cm_/,'love'],               // 스타의 연애(73i): 같은 이유로 한 번도 못 나왔다
    [/^(lt_allow)/,'family'],      // 용돈 한 달 살기: 중·고등학교에는 생활 사건 칸이 없어 한 번도 못 나왔다
    [/^(bullied)/,'school'],       // 괴롭힘: 학교 안의 일이라 학교 칸으로 센다(같은 이유로 한 번도 못 나왔다)
    [/^(dm_group|lt_group|lt_exam_help)/,'fstudy'],
    [/^(dm_allnight|dm_slump|lt_cafe)/,'study'],
    [/^(cl_chuseok|lt_parent|gg_family)/,'family'],
    [/^(sl_kid|parenting)/,'love'],
    [/^sl_pet$/,'family'],
    [/^case_pol_teen$/,'work'],
    [/^(cl_|lt_club|cb|ath_|tm_scout|sl_bbq)/,'school'],
    [/^(mt_hunt|mt_club)/,'drink'],
    [/^(mt_|jc_|sl_marry|hm_pick|lt_wedding)/,'love'],
    [/^(dm_friend|dm_rank|dm_pay|dm_impulse|dm_show|lt_trip|lt_bday|lt_phone|lt_secret|lt_rain|lt_pet|dm_walkmeet|dm_lonely)/,'play']];
  /* 지금 직업의 이야기(JSTORY)와 직업 전용 이벤트(j…_ 로 시작: jp_ 경찰 · ja_ 배우 · jm_ 승무원 …)는 '일' 칸으로 센다.
   * 예전에는 위 목록에 없는 머리글자면 '생활 사건'으로 떨어졌는데, 직장 단계에는 생활 사건 칸이 0이라 이 이야기들이 한 번도 나오지 못했다. */
  const jobStory=k=>{try{return !!(S.job&&(JSTORY[S.job.title]||[]).some(q=>q.id===k))}catch(e){return false}};
  const evCat=k=>{if(S.stage==='job'&&jobStory(k))return 'work';
    let c=null;for(const [re,v] of ESS)if(re.test(k)&&v){c=v;break}if(!c)for(const [re,v] of CAT)if(re.test(k)){c=v;break}c=c||'life';
    if(c==='life'&&S.stage==='job'&&/^j[a-z0-9]*_/.test(k))c='work';
    if(c==='life'&&/^(lt_|era_)/.test(k))return lifeCat(k);   /* 시대 이벤트(era_)도 직장에서 '연애·가족/친구·놀기' 칸을 쓴다: 예전엔 놀기 칸이 없어 직장 나이에 걸린 유행 이벤트가 거의 버려졌다 */
    if(S.stage==='job'){if(c==='family'||c==='drink')c=S.lovePath==='friends'?'play':'love';if(c==='study'||c==='fstudy'||c==='school'||c==='career')c='work'}
    return c};
  /* 🏘️ 생활 사건(이웃 할머니·로또·동창회·한강 치맥 …): 중·고·대학·직장에는 '생활 사건' 칸이 없어 거의 늘 버려졌다(360판에 210번 나오고 약 1,900번 버려짐).
   * 장면 수는 그대로 두고, 이야기와 가장 어울리는 기존 칸에 섞어 다른 이벤트와 번갈아 나오게 한다.
   * 이벤트마다 어울리는 칸을 차례로 적어 두고, 지금 단계에 있는 첫 칸을 쓴다(예: 형편이 어려운 집 아이는 '놀기' 칸이 알바로 다 바뀌어 있다). */
  const LIFE_CAT={
    lt_elder:['family','play'],      lt_rent:['family','play'],        lt_neighbor:['family','play'],     // 집·이웃 일
    lt_dream:['career','play'],      lt_vote:['career','play'],                                              // 진로·어른이 되는 일
    lt_blind:['love','play'],        lt_exgf:['love','play'],                                                // 연애
    lt_marathon:['health','play'],                                                                            // 운동
    lt_hosp:['play','family'],       lt_hangang:['play','drink'],      lt_reunion:['play','drink'],       // 친구
    lt_roommate:['play','family'],   lt_kiosk:['play','family'],       lt_wallet:['play','family'],
    lt_scamsale:['play','family'],   lt_lottery:['play','family']};
  function lifeCat(k){
    const base=k.replace(/_(w|l|end)$/,''),want=(LIFE_CAT[base]||['play','family']).slice();
    if(S.stage==='job'){   /* 직장은 일 칸 + (연애·가족 또는 친구·놀기) 칸뿐이다: 내 생활 칸 하나로 모은다 */
      return S.lovePath==='friends'?'play':'love'}
    let q=null;try{q=quota(key())}catch(e){}
    if(!q)return want[0];
    for(const c of want.concat(['play','family','love','school']))if((q[c]||0)>0)return c;
    return want[0]}
  const isEss=k=>ESS.some(([re])=>re.test(k));
  const ACTCAT={mil_train:'health',mil_pt:'health',mil_rest:'health',mil_guard:'work',mil_gun:'work',mil_study:'work',study:'study',jobprep:'study',groupstudy:'fstudy',exercise:'health',rest:'health',hangout:'play',game:'play',travel:'play',amuse:'play',pool:'play',shop:'play',hobby:'play',concert:'play',pet:'play',looks:'play',salon:'play',
    date:'love',confess:'love',blind:'love',gwating:'love',marry:'love',familyplan:'love',family:'love',drink:'drink',club:'drink',hunting:'drink',parttime:'work',work:'work',sidejob:'work'};
  const actCat=a=>{let c=ACTCAT[a]||'life';const st=S.stage;
    if(a==='exercise'&&S.sportLike&&SPORT[st])return 'exercise';
    if(st==='army'){if(c==='study')c='work';if(c==='drink')c='play'}
    if(st==='job'){if(c==='study'||c==='fstudy')c='work';if(c==='drink')c='play';if(c==='health')c=S.lovePath==='friends'?'play':'health'}
    return c};

  /* ---- 단계 열쇠·칸 ---- */
  const key=()=>{const st=S.stage;if(QUOTA[st])return st;if(st==='job')return 'job'+(window.__jobLvKey?__jobLvKey():0);return null};
  /* 운동을 좋아하는 아이: 중·고·대학 각각 운동 장면 2번(인생에 6번). 장면을 늘리지 않고 놀기·공부 시간에서 가져온다
   *  · 중학생: 운동·휴식 2칸이 운동 2칸이 된다 · 고등학생: 운동·휴식 1 + 공부 1 → 운동 2 · 대학생: 놀기·알바 2 → 운동 2 */
  const SPORT={middle:{health:-1,pw:-1,exercise:2},high:{health:-1,study:-1,exercise:2},univ:{pw:-2,exercise:2}};
  const sporty=(q,k)=>{if(!q||!S.sportLike||!SPORT[k])return q;const o={...q};for(const [c,d] of Object.entries(SPORT[k]))o[c]=(o[c]||0)+d;for(const c in o)if(o[c]<=0)delete o[c];return o};
  const quota=k=>k&&k.startsWith('job')?JOBQ(k):splitPW(sporty(QUOTA[k],k));
  const book=()=>{const k=key();if(!k)return null;const B=S.qb=S.qb||{};return B[k]=B[k]||{used:{},n:0,seen:{}}};
  const left=(b,q,c)=>(q[c]||0)-(b.used[c]||0);
  const sumLeft=(b,q)=>Object.keys(q).reduce((a,c)=>a+Math.max(0,left(b,q,c)),0);
  const total=q=>Object.values(q).reduce((a,b)=>a+b,0);
  /* 이 단계에서 지금까지 보여 준 장면 수(칸 + 꼭 필요해서 붙은 추가 장면). 단계 합계는 이것으로 맞춘다 */
  const shownN=b=>b.n+Object.values(b.extra||{}).reduce((a,x)=>a+x,0);
  window.__qOn=()=>!!(S&&!S.over&&key());
  /* 칸을 쓴다. 꼭 필요한 이벤트가 칸이 다 찬 종류면 '추가'로만 센다(다른 칸을 빼앗지 않게) */
  const use=(b,c,ess)=>{S.qEvStep=true;const q=quota(key());if(ess&&left(b,q,c)<=0){b.extra=b.extra||{};b.extra[c]=(b.extra[c]||0)+1;return}b.used[c]=(b.used[c]||0)+1;b.n++};
  /* 중·고 졸업식 자리는 학교 칸에서 남겨 둔다 */
  const reserve=(b,k,c)=>(c==='school'&&(k==='middle'||k==='high')&&!b.seen.cl_gradMid&&!b.seen.cl_gradHigh)?1:0;
  /* 89b 가 부른다: 방금 생긴 이벤트를 세거나 막는다 */
  /* 선택창을 취소하면 "문득 선택의 순간이…" 같은 이번 달 안내 문장도 걷는다(수치가 바뀐 글은 남긴다) */
  const dropNote=()=>{const l=S.log&&S.log[0]&&S.log[0].l;if(!l)return;for(let i=l.length-1;i>=0;i--)if(l[i].c==='ev'&&!/[+-]\s*\d/.test(l[i].t)){l.splice(i,1);return}};
  window.__qFilter=function(chain){
    if(!S.pending)return;const k=String(S.pending);
    if(k==='job_life'||/^(cl_grad|sl_gradUniv)/.test(k))return;
    /* 고등학교 고르기는 중학교 장면으로 센다(중학교 졸업 무렵 나온다) */
    if(k==='hs'&&S.qb&&S.qb.middle){const m=S.qb.middle;m.used.career=(m.used.career||0)+1;m.n++;m.seen.hs=1;S.qEvStep=true;return}
    const b=book();if(!b)return;const q=quota(key());const c=evCat(k);
    const ess=chain||isEss(k);
    /* 뒤 이야기가 있는 이야기(1편)는 이 단계에 남은 장면이 3개 이상일 때만 시작한다 — 끝 무렵에 시작하면 2편·엔딩이 넘친다 */
    const head=!ess&&(CH[k+'_w']||CH[k+'_l']);const room=k&&key()&&!key().startsWith('job')?total(q)-shownN(b)-saved(b,q,key()):99;
    if(head&&room<3){S.pending=null;try{dropNote()}catch(e){}return}
    if(!ess&&(left(b,q,c)-reserve(b,key(),c)<=0||b.seen[k])){
      S.pending=null;
      try{dropNote()}catch(e){}
      return}
    b.seen[k]=1;use(b,c,ess)};

  /* ---- 한 걸음 길이: 남은 개월 ÷ 남은 칸 ---- */
  const monthsLeft=()=>{const st=S.stage,T=S.stageT||0;try{
    if(st==='middle')return (MIDDLE_LEN-T)*3;
    if(st==='high')return (12-T)*3;
    if(st==='univ')return ((S.univLen||UNIV_LEN||16)-(S.univT||0))*3;
    if(st==='army')return (S.armyLeft||0)*3}catch(e){}return null};
  window.__qTps=function(){
    const k=key();if(!k)return null;const b=book(),q=quota(k);
    if(k.startsWith('job'))return null;
    const m=monthsLeft();if(m==null)return null;const sl=total(q)-shownN(b)-saved(b,q,k);
    if(sl<=1)return Math.max(1,m);
    /* 한 걸음에 이벤트까지 장면이 1.5개쯤 나오므로, 지금까지의 '걸음당 장면 수'를 곱해 걸음 길이를 정한다 */
    const r=b.steps>=3?Math.max(1,Math.min(2.5,b.n/b.steps)):1.5;
    return Math.max(1,Math.min(12,Math.round(m*r/sl)))};
  /* 칸을 다 채웠으면 남은 기간은 조용히 빨리 넘긴다(중요한 이벤트가 오면 멈춘다) — 90-init.js autoPlay */
  /* 단계 끝에 저절로 오는 필수 장면(진학·입시 선택, 졸업식) 자리는 미리 남겨 둔다 */
  function saved(b,q,k){return k.startsWith('job')?0:Math.max(0,left(b,q,'career'))+reserve(b,k,'school')}
  window.__qSkip=function(){const k=key();if(!k||!S||S.over)return false;const b=book(),q=quota(k);return total(q)-shownN(b)-saved(b,q,k)<=0};

  /* ---- 카드에 나와도 되는 행동인가 ---- */
  /* 칸과 상관없이 늘 할 수 있는 것: 일탈·진로·인생 결정 같은 행동(흡연·괴롭힘·프로의 길·종교·이직…), 지쳤을 때 쉬기 */
  const freeAct=a=>actCat(a)==='life'||((a==='rest'||a==='therapy')&&S&&(S.mental<35||S.health<35));
  window.__qAllow=function(a){const b=book();if(!b)return true;if(freeAct(a))return true;
    if(actCat(a)==='love'&&S.stage==='middle'&&Math.max(13,S.year-2000)<15)return false;   /* 연애는 15살부터(95-school-life 규칙) */
    const q=quota(key());if(sumLeft(b,q)<=0)return ['work','rest','exercise'].includes(a)||!key().startsWith('job');return left(b,q,actCat(a))>0};

  /* ---- 칸 채우기에 쓰는 이벤트·행동 ---- */
  const EVFILL={school:{middle:['cl_sports','cl_trip','cl_festival','lt_club'],high:['cl_sports','cl_trip','cl_festival'],univ:['cl_sports_u','lt_club_univ'],army:['sl_bbq']},family:{middle:['cl_chuseok'],high:['cl_chuseok'],univ:['lt_parent']}   /* 대학생은 추석이 없다(81-calendar-trim) → 부모님의 전화 */,fstudy:{}};
  const ok=a=>{try{return ACT[a]&&!invalid(a)}catch(e){return false}};
  const pickAct=c=>{const L={exercise:['exercise'],study:['study','jobprep'],fstudy:['groupstudy'],health:['exercise','rest'],play:['hangout','game','travel','amuse','concert','hobby','pool','shop'],drink:['hunting','club'],
      love:S.married?['family','date']:S.partner?['date']:['confess','blind','gwating','date'],work:S.stage==='job'?['work']:['parttime','study','jobprep']}[c]||[];
    const c2=L.filter(ok).filter(a=>actCat(a)===c);if(!c2.length)return null;
    if(c==='love'&&!S.partner&&!S.married)return c2[0];
    return c2[Math.floor(Math.random()*c2.length)]};
  /* 다음 걸음 전에 부른다: 지난 걸음을 세고, 이번 걸음에 꼭 채워야 할 게 있으면 돌려준다 {act} 또는 {ev} */
  window.__qStep=function(){
    if(!S||S.over||S.pending)return null;
    if(S.stage==='job'&&!S.lovePath){force('job_life');return {ev:'job_life'}}
    const b=book();if(!b){S.qPrev=null;return null}
    const k=key(),q=quota(k);
    /* 지난 걸음의 이번 달 장면을 센다. 자동 진행에서는 이벤트가 생겨도 이번 달 장면을 먼저 보여 주므로 함께 센다(89b ⑦).
     * 카드 대신 바로 띄운 이벤트 걸음(qEvOnly)만 이번 달 장면이 없다 */
    if(S.qPrev===k&&!S.qEvOnly&&(window.__auto||!S.qEvStep)){const c=actCat(S.lastAct||'rest');use(b,c,c==='life'||c==='health'||['travel','shop','concert'].includes(S.lastAct))}   // 일탈 행동·지쳐서 쉰 달은 칸이 다 찼으면 '추가'로 센다
    S.qPrev=k;S.qEvStep=false;S.qEvOnly=false;
    const isJob=k.startsWith('job');
    const sl=total(q)-shownN(b),need=sumLeft(b,q);
    /* 꼭 채울 칸: 학교 행사·추석 같은 이벤트 칸은 남은 걸음이 빠듯해지면 넣는다(졸업식 자리는 남겨 둔다) */
    /* 카드로는 못 채우는 칸(학교 행사·추석·진로·생활 사건)만 남은 걸음이 그만큼으로 줄면 이벤트를 띄운다.
     * 나머지 칸은 카드가 남은 종류만 보여 주므로 저절로 맞는다 */
    const evOnly=['school','family','career','life'].reduce((a,c)=>a+Math.max(0,left(b,q,c)),0);
    if(!isJob){
      for(const c of ['school','family']){
        const rem=left(b,q,c)-reserve(b,k,c);
        if(rem>0&&sl<=evOnly){const L=((EVFILL[c]||{})[k]||[]).filter(e=>CH[e]&&!b.seen[e]);if(L.length){const e=L[0];b.seen[e]=1;use(b,c);force(e);return {ev:e}}}
      }
    }
    /* 행동 칸: 남은 걸음이 남은 칸과 같아지면 비어 있는 종류를 고른다.
     * 직장은 2·4·6번째 걸음(또는 일 칸이 다 찼을 때)에 연애·가족 / 친구·놀기 칸을 채운다 */
    const must=Object.keys(q).filter(c=>left(b,q,c)>0&&!['school','career','family','life'].includes(c));
    let want=null;
    if(isJob){const other=must.filter(c=>c!=='work');if(other.length&&b.n>=1&&(!b.lastForced||left(b,q,'work')<=0))want=other[0]}   // 일 → 연애/놀기 → 일 → … 번갈아
    else if(must.length===1&&sl<=need)want=must[0];   // 남은 행동 칸이 한 종류뿐이면 그걸로
    b.lastForced=false;b.steps=(b.steps||0)+1;
    if(want){const a=pickAct(want);if(a){b.lastForced=true;return {act:a,forced:true}}}
    return null};
  /* 이벤트를 바로 띄운다(장면도 그 이벤트 장면으로) */
  function force(e){S.qEvOnly=true;if(window.__auto){S.heldEv=e;S.heldAt=0;return}   // 자동 진행: 장면 먼저, 선택창은 조금 뒤(89b __releaseHeld)
    S.pending=e;try{const sc=window.__evScene&&__evScene(e);if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;S.evSet=e}}catch(x){}}

  /* '알아서'도 칸이 남은 종류에서만 고른다 */
  /* 뒤에 있는 파일들도 freeChoice 를 감싸므로, 모든 스크립트가 끝난 뒤 맨 바깥에서 감싼다 */
  setTimeout(()=>{
  hookAround('freeChoice','scene-quota-2',_fc=>function(){
    let a=_fc.apply(this,arguments);
    try{if(window.__qOn()&&!__qAllow(a)){for(let i=0;i<25;i++){const b2=_fc.apply(this,arguments);if(__qAllow(b2)){a=b2;break}}
      if(!__qAllow(a)){const b=book(),q=quota(key());const cs=Object.keys(q).filter(c=>left(b,q,c)>0);for(const c of cs){const x=pickAct(c);if(x){a=x;break}}}}}catch(e){}
    return a});
  },0);

  /* 잡힌 장면을 알려 주는 짧은 안내 */
  const st=document.createElement('style');st.textContent=`#mixToast{position:fixed;left:50%;bottom:140px;transform:translateX(-50%);z-index:12;padding:8px 16px;border-radius:99px;background:rgba(14,14,26,.85);color:#fff;font-size:14px;pointer-events:none;animation:mixT 2.4s ease forwards}@keyframes mixT{0%{opacity:0;transform:translate(-50%,8px)}12%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0}}`;
  document.head.appendChild(st);
  window.__mixToast=function(a){try{const old=document.getElementById('mixToast');if(old)old.remove();const el=document.createElement('div');el.id='mixToast';el.textContent=`${ACT[a].i} 이번에는 ${ACT[a].n}`;document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}catch(e){}};

  /* 빨리 넘길 때 안내(한 번만) */
  let skipShown=0;
  window.__skipToast=function(){if(window.__noMonthPick)return;const now=performance.now();if(now-skipShown<4000){skipShown=now;return}skipShown=now;try{const old=document.getElementById('mixToast');if(old)old.remove();const el=document.createElement('div');el.id='mixToast';el.textContent='⏩ 시간이 흘렀다…';document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}catch(e){}};
  /* 칸 현황(개발용): __qReport() */
  window.__qReport=()=>JSON.stringify(S.qb||{});
})();
