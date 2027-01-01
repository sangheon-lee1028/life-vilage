/* ===== ⏳ 갈림길 앞뒤 장면 정리 (인생 마을 전용) =====
 * 한 판의 장면 수를 줄이고(약 290 → 150) 겹치는 장면을 없앤다.
 *  ① 갈림길(선택 이벤트)이 생긴 달은 그 달의 활동 장면을 건너뛰고 곧바로 이벤트 장면을 보여 준다.
 *     (예전에는 활동 장면이 0.5초 번쩍였다가 사라졌고, 그 뒤에는 4초씩 붙잡아 두어서 한 달에 장면이 두 개였다)
 *  ② 고른 뒤 결과 장면이 이벤트 장면과 똑같으면 따로 기다리지 않고 다음으로 넘어간다.
 *     결과 장면이 다르면 4초 보여 준 다음 넘어간다(90-init.js autoPlay · __afterChoiceMs). */
window.__afterChoiceMs=4000;
(function(){
  /* 학교 행사·명절은 고르기 전부터 그 행사 장면을 보여 주고, 고른 뒤에도 장면은 그대로 두고 주인공 동작만 바꾼다 */
  const EV_ACT={cl_sports:'sportsday',cl_sports_u:'sportsday',cl_trip:'ev:trip',cl_festival:'festival',cl_chuseok:'chuseok',cl_gradMid:'gradalone',cl_gradHigh:'gradalone'};
  try{W3_MAP['ev:trip']={scene:'trip_stage',pose:'idle'}}catch(e){}
  /* 모든 갈림길: 고르기 전에 보여 줄 장면을 찾는다 — 정해 둔 장면 → 이벤트 장면표(EVK·LSCENE·EVSC) → 첫 선택지가 여는 장면 */
  /* 전용 장면이 없어 직전 화면 위에 뜨던 선택창: 내용에 맞는 3D 장면을 붙인다 [선택창 → 장면] */
  const SHOW={tm_job_0:'model_studio',tm_job_1:'model_studio',tm_scout:'model_street',
    hs:'teacher_office',sl_plan:'teacher_office',after:'school_hall',univ2:'campus',career:'graduation',
    lt_club_univ:'campus_fair',job_life:'office',
    era_covid:'covid_news',cl_stock_kind:'stock_up',
    dm_group:'studygroup',dm_allnight:'study_room',dm_slump:'library',dm_show:'work_studio',
    dm_offer:'shop_conv',dm_coworker:'shop_conv',dm_customer:'shop_conv',
    tough:'rooftop',cultInvite:'park',lt_exam_help_l:'teacher_office',
    lt_cafe:'study_cafe',police:'police',trial:'court',
    /* 교실만 되풀이되던 학교 선택창은 내용에 맞는 다른 곳에서 */
    gg_invite:'rooftop',gg_family:'familymeal',
    jm_class:'school',cultCross:'cult',cultOffer:'cult_boardroom',lt_secret:'playground',lt_secret_w:'playground',lt_secret_l:'school',lt_secret_end:'school_gate',
    hd_debt:'familymeal',lt_pet:'alley_cat',lt_trip_w:'travel_kr',lt_trip_end:'harbor_pier',lt_rain:'school_gate',
    lt_blind_end:'bridge_dusk',lt_exam_help_w:'library',cbg_mt:'caravan_camp',
    lt_club:'campus_fair',lt_newkid:'school_hall',lt_newkid_w:'school_cafeteria',lt_newkid_l:'rooftop',lt_newkid_end:'playground',cbg_senior:'playground',lt_pet_w:'vet_consult'};
  /* 집에서 겪는 일은 활동 이름으로 잡아야 지금 사는 집이 나온다 */
  Object.assign(EV_ACT,{cheat:'cheat',dm_lonely:'rest',parenting:'familytalk@cradle',army:'cheat'});
  try{Object.defineProperty(W3_MAP,'familytalk@cradle',{get:()=>W3_MAP.familytalk,enumerable:true,configurable:true})}catch(e){}   // 아기를 곁에 둔 집 장면
  try{for(const [k,sc] of Object.entries(SHOW)){const key='ev:'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:typeof slPoseOf==='function'?slPoseOf(sc):'idle'};EV_ACT[k]=key}}catch(e){console.warn('ev-show',e)}
  /* 조직 일로 마음 아파하는 사람: 연인이 있으면 밖에서 만난 연인, 없으면 식탁에 앉은 부모님 */
  try{if(!W3_MAP['ev:park'])W3_MAP['ev:park']={scene:'park',pose:'idle'};const fam=EV_ACT.gg_family;Object.defineProperty(EV_ACT,'gg_family',{get:()=>S&&S.partner?'ev:park':fam,enumerable:true,configurable:true})}catch(e){}
  /* 동아리 선배의 졸업식: 중·고등학생은 운동장, 대학생은 캠퍼스 */
  try{const yard=EV_ACT.cbg_senior;if(!W3_MAP['ev:campus'])W3_MAP['ev:campus']={scene:'campus',pose:'idle'};Object.defineProperty(EV_ACT,'cbg_senior',{get:()=>S&&S.stage==='univ'?'ev:campus':yard,enumerable:true,configurable:true})}catch(e){}
  /* 게임·쇼핑·반려동물 갈림길은 그 일을 하던 곳에서(집은 지금 사는 집이 나온다) */
  Object.assign(EV_ACT,{dm_rank:'game',dm_friend:'game',dm_pay:'game',dm_impulse:'shopmall',dm_walkmeet:'parkwalk',dm_sick:'rest',lt_pet_l:'rest',lt_pet_end:'rest'});
  /* 일하는 도중에 온 전화는 지금 있는 일터·학교에서 */
  Object.defineProperty(EV_ACT,'lt_parent',{get:()=>hereScene(),enumerable:true,configurable:true});
  const PARSED={};
  const fromApply=k=>{if(k in PARSED)return PARSED[k];let r=null;try{const a=APPLY[k];const fs=typeof a==='function'?[a]:a?Object.values(a):[];for(const f of fs){if(typeof f!=='function')continue;const m=/playD\('([^']+)'\)/.exec(f.toString());if(m){r=m[1];break}}}catch(e){}return PARSED[k]=r};
  /* 사건 전용 장면이 없으면 지금 다니는 일터·학교를 보여 준다(그냥 두면 직전에 하던 데이트·운동 화면 위에 선택창이 뜬다) */
  const hereScene=()=>{const a=!S?null:S.stage==='job'?(S.title&&actOfJob(S.title)):S.stage==='middle'||S.stage==='high'?'ev:school_hall':S.stage==='univ'?'ev:campus':null;if(a&&W3_MAP[a])return a;
    const p=S&&S.stage==='job'&&typeof JOB_PLACE!=='undefined'&&JOB_PLACE[S.title];if(!p)return null;   // 일터 번호가 없는 직업은 일터 표에서
    const key='ev:'+p[0];if(!W3_MAP[key])W3_MAP[key]={scene:p[0],pose:p[1]};return key};
  /* 화면으로 훑어서 글과 안 맞던 곳: 전용 장면·어두운 길 장면보다 먼저 고른다 */
  const FIX={rt4_dk3_1iaer5z:'tr_market',rt3_dk2_1iaer5z:'tr_market',ne_1l31eky:'museum_gala',rt2_dk1_oz695f:'fd_door',rt3_dk2_oz695f:'fd_angel',
    rt3_dk2_160gkfq:'vp_floor',rt4_dk3_160gkfq:'vp_vault',
    hd_rehab:'hospital_ward'};
  const fixed=sc=>{const key='ev:'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:typeof slPoseOf==='function'?slPoseOf(sc):'idle'};return key};
  /* 담배·술을 끊을지는 집에서, 방송·언론에 나가는 기회는 방송국에서 */
  const fixPick=k=>FIX[k]?fixed(FIX[k]):k==='quit'?'rest':/^fm2_/.test(k)?fixed('tv_studio'):null;
  const evPick=k=>{try{const f=fixPick(k);if(f)return f;if(window.__darkScene&&__darkScene[k])return __darkScene[k];return EV_ACT[k]||(typeof EVK!=='undefined'&&EVK[k]&&EVK[k][3])||(typeof LSCENE!=='undefined'&&LSCENE[k])||(window.EVSC&&EVSC[k]&&EVSC[k][0])||fromApply(k)||hereScene()}catch(e){return null}};
  const evScene=k=>actOf(evPick(k));
  window.__evScene=evScene;
  /* 저장해 둔 판을 이어서 할 때: 고르던 선택창이 남아 있으면 그 사건 장면부터 보여 준다(그냥 두면 평소 장면 위에 선택창이 뜬다) */
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#opCont'))setTimeout(()=>{if(S&&!S.over&&S.pending)showEvScene()},0)},true);
  const CHAIN=/_(w|l|end)$/;
  function showEvScene(){const sc=evScene(S.pending);if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;S.evSet=String(S.pending)}}
  /* 맡아 둔 이벤트를 꺼낸다: 이벤트 장면으로 바꾸고 선택창을 띄운다 */
  /* 두 단계로 꺼낸다: ① 이벤트 장면만 먼저 보여 주고(선택창 없이) ② __evPreviewMs 뒤에 선택창을 띄운다.
   * now=true 면(멈춤·한 달 버튼) 바로 선택창까지 */
  window.__evPreviewMs=5000;   // 이벤트 장면을 5초 보여 준 뒤에 선택창
  window.__releaseHeld=function(now){
    if(!S||!S.heldEv||S.over)return false;
    const k=S.heldEv;
    if(S.heldSame===k){   // 선택창에서 고른 데서 바로 이어지는 선택지: 장면을 바꾸지 않고 방금 본 결과 장면 위에 띄운다
      S.pending=k;S.heldEv=null;S.heldAt=0;S.heldSame=null;S.evSet=String(k);window._lastChoice=S.pending;V.until=performance.now()+120000;V.queue=[];
      try{render()}catch(e){}
      return true}
    const seen=!S.heldAt&&V.act===evScene(k)&&performance.now()-V.start>=window.__evPreviewMs-500;   // 방금 5초 본 활동 장면이 곧 이벤트 장면이면 또 기다리지 않는다
    if(seen)now=true;
    if(!now&&!S.heldAt){S.heldAt=performance.now();const sc=evScene(k);if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;V.queue=[]}return true}
    if(!now&&performance.now()-S.heldAt<window.__evPreviewMs)return true;
    S.pending=k;S.heldEv=null;S.heldAt=0;showEvScene();
    try{render()}catch(e){}
    return true};
  /* ① 이벤트가 생기면 같은 순간에 이벤트 장면으로 바꾼다(화면이 그리기 전이라 활동 장면이 보이지 않는다) */
  /* ③ 선택적인 작은 갈림길(생활·일상·10대 순간)은 하나를 고른 뒤 몇 달 쉰다 — 매달 카드를 고르므로 선택이 너무 잦지 않게.
   *    졸업·진학·취업·승진 같은 필수 갈림길은 막지 않는다 */
  const OPTIONAL=/^(lt_|dm_|tm_)/;
  window.__EV_QUIET=window.__EV_QUIET||6;   // 개월
  const ESSENTIAL=/^(era_covid$|hs$|sl_|after$|cl_grad|ath_|gg_|lt_newkid_|cult)/;
  const SCHOOL_EV={middle:{opt:5,gap:3},high:{opt:5,gap:5}};   // opt=필수 말고 나올 수 있는 횟수, gap=그 사이 최소 개월
  const JOB_EV={opt:2,gap:4};
  const JOB_ESSENTIAL=/^(era_covid$|rt|jd_|jgd_|j3_|jc_|fm\d|gg_|police|trial|army|cheat|tempt|hd_|parenting)/;   // 승진·이직·사업·사건 줄거리는 막지 않는다
  /* 승진 단계 열쇠: 승진 길이 없는 직업은 1년 반마다 한 단계로 친다 */
  const jobLvKey=inc=>{try{if(S.job&&typeof ROUTES!=='undefined'&&ROUTES[S.job.title])return rtOf(S.job.title).lv}catch(e){}if(inc)S.jobMc=(S.jobMc||0)+1;return 'y'+Math.floor((S.jobMc||0)/18)};
  window.__jobLvKey=()=>jobLvKey(false);
  tickAround('choice-hold',function(next){
    if(S&&S.heldEv){window.__releaseHeld(true);return}   // 맡아 둔 이벤트가 있으면 다음 달로 가기 전에 먼저 꺼낸다
    const pre=S&&S.pending;const sv=S?{a:V.act,s:V.start,u:V.until}:null;
    const cmd=!!(S&&S.nextDetail);   /* 아래 메뉴 버튼(교단 운영·정치·성형 등)으로 직접 시킨 일: 그 결과 선택창은 장면 개수 제한으로 막지 않는다 */
    window.__qLog0=(S&&S.log&&S.log[0])||null;window.__qLogN=window.__qLog0&&window.__qLog0.l?window.__qLog0.l.length:0;
    const r=next();
    try{
      if(S&&!S.over){
        if(S.evQuiet>0)S.evQuiet--;
        /* 기다리던 이어지는 이야기가 때가 되면 이번 달 이벤트로 찾아온다 */
        if(S.chainQs&&S.chainQs.length){for(const q of S.chainQs)q.m--;
          if(!S.pending){const i=S.chainQs.findIndex(q=>q.m<=0);if(i>=0){const q=S.chainQs.splice(i,1)[0];if(CH[q.id]){S.pending=q.id;try{addLog('📖 '+(CH[q.id].title||'그 뒤 이야기'),'big')}catch(e){}}}}}
        /* ⑥ 장면 개수를 정해 둔 단계(중·고·대학·군대·직장)는 89e-scene-quota.js 가 이벤트를 거른다 */
        if(S.qSilent&&S.pending&&!pre&&!(window.__qEss&&__qEss(String(S.pending))))S.pending=null;   // 조용히 넘기는 달에는 필수 갈림길만 남긴다
        const qOn=window.__qOn&&__qOn();
        if(qOn){if(S.stage==='job')jobLvKey(true);if(S.pending&&!pre)__qFilter(cmd)}   // 승진 길이 없는 직업은 1년 반마다 한 단계로 센다
        else{
        if(S.pending&&!pre&&!cmd&&S.evQuiet>0&&OPTIONAL.test(String(S.pending))){S.pending=null;try{const l=S.log&&S.log[0]&&S.log[0].l;if(l&&l.length&&/^✨/.test(l[l.length-1].t))l.pop()}catch(e){}}   // 쉬는 중이면 이번 작은 갈림길은 건너뛴다
        /* ④ 중·고등학교는 선택 이벤트를 10번 정도로: 졸업·진학·입시 같은 필수 갈림길은 그대로,
         *    나머지(학교 행사·생활 이벤트)는 횟수 한도 안에서 고르게 띄엄띄엄 */
        /* ⑤ 직장: 승진 단계마다 장면 8개 정도 — 선택 이벤트는 단계마다 필수 + 작은 것 2개까지, 4개월 이상 띄워서 */
        const L=SCHOOL_EV[S.stage]||(S.stage==='job'?JOB_EV:null);
        const bk=S.stage==='job'?'job'+jobLvKey(true):S.stage;
        if(L){S.mc=(S.mc||0)+1;if(S.pending&&!pre&&!cmd){const k=String(S.pending);
          if(!(S.stage==='job'?JOB_ESSENTIAL:ESSENTIAL).test(k)){const o=S.schOpt=S.schOpt||{};const c=o[bk]||{n:0,last:-99};
            if(c.n>=L.opt||S.mc-c.last<L.gap){S.pending=null;try{const l=S.log&&S.log[0]&&S.log[0].l;if(l&&l.length&&/^✨/.test(l[l.length-1].t))l.pop()}catch(e){}}
            else{c.n++;c.last=S.mc;o[bk]=c}}}}
        }
        /* ⑦ 자동 진행 중에는 새 이벤트를 잠깐 맡아 둔다: 이번 달 장면(고른 카드)을 먼저 끝까지 보여 주고,
         *    그 뒤에 이벤트를 꺼낸다(90-init.js autoPlay → __releaseHeld) */
        if(S.pending&&!pre&&window.__auto&&!S.heldEv){S.heldEv=String(S.pending);S.pending=null;try{render()}catch(e){}}
        else if(S.pending)showEvScene();
      }
    }catch(e){}
    return r});
  /* 계절마다 장면 하나: 갈림길이 나온 만큼, 그리고 계절 중간에 끊긴 달은 장면 없이 넘긴다(90-init.js autoPlay) */
  const quiet=n=>{
    const sv={a:V.act,s:V.start,u:V.until},last=S.lastAct;
    S.qSilent=1;
    try{while(n-->0){
      if(!S.queued)S.queued=window.__quietAct();
      tick();V.act=sv.a;V.start=sv.s;V.until=sv.u;V.queue=[];
      if(S.over||S.pending||S.heldEv)break}}
    finally{S.qSilent=0;S.lastAct=last}};
  window.__silentStep=function(){
    if(!S||S.over||S.pending||S.heldEv)return false;
    const n=(S.mo?3-S.mo:0)+(S.evOwes?3:0);S.evOwes=0;if(!n)return false;
    quiet(n);return true};
  /* 계절 중간에 갈림길이 생기면 남은 달을 먼저 넘기고, 갈림길은 다음 계절의 장면으로 보여 준다 */
  window.__finishSeason=function(){
    if(!S||S.over||!S.heldEv||!S.mo)return;
    const held=S.heldEv;S.heldEv=null;quiet(3-S.mo);
    if(S.heldEv||S.pending)(S.chainQs=S.chainQs||[]).push({id:held,m:1});   // 그 사이 필수 갈림길이 생기면 그것 먼저
    else{S.heldEv=held;S.heldAt=0}};
  /* 선택창은 어디서 생겼든 장면이 바뀌고(또는 방금 무언가를 누르고) 5초 뒤에만 보인다. 보인 뒤에 누르면 바로 처리된다 */
  {const st=document.createElement('style');st.textContent='body.choicewait #choice{visibility:hidden;pointer-events:none}body:has(#monthPick) #choice{display:none}';document.head.appendChild(st);
  let act=null,since=0,pend=null,showAt=0;
  const gate=()=>{const now=performance.now();if(V.act!==act){act=V.act;since=now}
    const p=S&&!S.over&&S.pending&&S.pending!=='salon_ui'&&!window.__noMonthPick?String(S.pending):null;
    if(p!==pend){pend=p;showAt=p?Math.max(since,window.__choiceDoneAt||0)+window.__evPreviewMs:0}
    /* 맡아 둔(아직 누를 수 없는) 이벤트의 창은 아예 가린다: tick() 이 창을 그린 뒤에 이벤트를 S.heldEv 로 옮기기 때문 */
    document.body.classList.toggle('choicewait',!(S&&S.pending)||(!!p&&now<showAt))};
  setInterval(gate,100);
  {const el=document.getElementById('choice');if(el)new MutationObserver(gate).observe(el,{childList:true,attributes:true})}   // 화면에 그려지기 전에 바로 가린다
  setTimeout(()=>hookPost('render','choice-wait',gate),0)}   // 창이 그려지는 순간에도 바로 가린다(번쩍임 방지)
  /* ② 결과 장면이 이벤트 장면과 같으면 결과를 위해 따로 기다리지 않는다 */
  hookAround('chooseOption','choice-hold',_co=>function(){
    const ev=S&&String(S.pending);const r=_co.apply(this,arguments);
    /* ⑧ 이어지는 이야기(2편·엔딩)는 바로 붙이지 않고 3~5달 뒤에 찾아오게 한다 */
    try{if(S.pending&&String(S.pending)!==ev&&CHAIN.test(String(S.pending))){(S.chainQs=S.chainQs||[]).push({id:String(S.pending),m:3+Math.floor(Math.random()*3)});S.pending=null}}catch(e){}
    try{if(S.pending&&String(S.pending)!==ev&&window.__qOn&&__qOn())__qFilter(true)}catch(e){}   // 이어지는 이벤트도 장면 개수에 센다
    /* ⑨ 고른 뒤에는 늘 결과를 보여 줄 시간을 둔다(__afterChoiceMs). 고른 선택에서 바로 이어지는 선택지(신혼여행·회사 고르기 등)도
     *    곧바로 띄우지 않고 맡아 두었다가, 결과를 본 뒤 → 그 장면 3초 → 선택창 순서로 꺼낸다 */
    /* 고른 뒤에는 결과 장면(없으면 보던 장면)을 5초 보여 주고, 그 장면 그대로 다음 선택지를 띄운다 */
    window.__afterChoiceMs=5000;V.queue=[];
    try{window.__choiceDoneAt=performance.now();
      if(S.pending&&String(S.pending)!==ev&&window.__auto&&!S.heldEv){S.heldEv=String(S.pending);S.heldSame=S.heldEv;S.heldAt=0;S.pending=null}
      S.evQuiet=window.__EV_QUIET;
      if(window.__auto&&!S.pending&&!S.heldEv)S.evOwes=1}catch(e){}   // 이 갈림길이 한 계절의 장면이었다
    return r});
})();
