/* ===== 🧭 인생 흐름 (인생 마을 전용): 한 판의 흐름을 잡는 덧씌우기 모음 =====
 * 아래 8개 구역은 예전에 파일 8개(99zzzzzzzz-… ~ 99zzzzzzzzzzzzzzz-…)였고, 한 파일로 합쳤다.
 * 순서가 곧 덧씌우는 순서(위가 안쪽, 아래가 바깥)이므로 구역 순서를 바꾸지 말 것. 어떤 함수에 뭐가 걸려 있는지는 __hooks() 로 본다.
 *  1) 선택은 한 번만(choice-once)   2) 졸업 합치기(grad-merge)   3) 단계별 연출(stage-acts)   4) 대학생 운전면허(license)
 *  5) 고1 일진 제안(gang-invite)   6) 대학생 문화 장면 6편(univ-culture)   7) 직업 이벤트 장면 한 번 보장(job-scene-once)
 *  8) 이벤트 자격 검사 GATE(gate) — 가장 바깥에서 나이·상황이 안 맞는 행동·이벤트·선택창을 거른다 */

/* ################ 구역 1: choice-once ################ */
/* ===== 선택 사건은 한 인생에 한 번만 =====
 * 한 번 고른 선택창은 같은 인생에서 다시 뜨지 않는다. 그 자리는 아직 안 본 사건이 차지한다.
 * 사건이 아닌 것(승진 시험 재도전, 진로 고르기, 직접 누른 행동의 '어떻게 할까', 조직 활동, 가게·수감 생활)은 다시 뜬다. */
(()=>{
  const AGAIN=/^(mt_|gg_|pr_|biz|shop|job_life$|hs$|after$|admit$|major$|career$|univ2$|sl_(plan|army|debt)|police|trial)/;
  let PROMO=null;
  const promo=id=>{if(!PROMO){PROMO=new Set();try{for(const v of Object.values(RTID))for(const x of [].concat(v))PROMO.add(x);
    for(const R of Object.values(ROUTES))if(R.branchId)PROMO.add(R.branchId)}catch(e){PROMO=null;return false}}
    return PROMO.has(id)};
  const done=id=>!!(S&&S.chDone&&S.chDone[id])&&!AGAIN.test(id)&&!promo(id);
  window.__chDone=done;

  const dropNote=()=>{const l=S.log&&S.log[0]&&S.log[0].l;if(!l)return;for(let i=l.length-1;i>=0;i--)if((l[i].c==='ev'||l[i].c==='big')&&!/[+-]\s*\d/.test(l[i].t)){l.splice(i,1);return}};

  /* 뒤에 오는 파일들이 모두 감싼 다음 맨 바깥에서 감싼다 */
  setTimeout(()=>{
    PROMO=null;   // 재능별 묶음이 더 불려 와도 승진 시험 목록을 다시 만든다
    hookAround('chooseOption','선택-기록',_co=>function(){
      const id=S&&S.pending&&String(S.pending),r=_co.apply(this,arguments);
      if(id&&S.pending!==id){(S.chDone=S.chDone||{})[id]=1;PROMO=null}
      return r});
    tickAround('선택-한번만',function(next){
      const pre=S&&(S.pending||S.heldEv);
      const r=next();
      try{if(S&&!pre){
        const id=String(S.pending||S.heldEv||'');
        if(id&&done(id)){S.pending=null;S.heldEv=null;dropNote()}
      }}catch(e){}
      return r});
    /* 일상 순간: 본 것은 빼고 뽑는다 */
    for(const list of Object.values(DM_POOL))for(const m of list){const ok=m.ok,id=m.id;m.ok=s=>!done(id)&&(!ok||ok(s))}
  },0);
})();

/* ################ 구역 2: grad-merge ################ */
/* ===== 🎓 졸업 후 길은 하나로 + 취업 준비 진로 선택 없애기 (인생 마을 전용) =====
 * 예전에는 고등학교를 마치면 재능에 따라 '직업 정하기'(sl_plan) 아니면 '졸업 후 길'(after)이 따로 떴고,
 * 대학·전역 뒤에는 '취업 준비 진로 선택'(career)이 한 번 더 떴다. (150판을 돌려 보니 after 4번 · career 1번뿐이었다)
 *  · 졸업 후 길 : 모든 재능이 같은 선택창(sl_plan) 하나로 간다.
 *      직업 후보가 있는 재능은 그대로(직업 · 어두운 길), 군·믿음 재능은 [대학 입시 · 어두운 길].
 *      군 재능이 전역한 뒤에도 같은 창이 뜬다.
 *  · 취업 준비 진로 선택 : 없앴다. 고등학교 때 정한 꿈이 있으면 바로 시작하고(99zzzzzzz), 없으면 지금 실력에 맞는 길로 저절로 간다.
 * 옛 저장 판에 남아 있을 수 있어 CH.after · CH.career 정의는 그대로 둔다. */
(function(){
  const dk=window.__darkJobs;if(!dk||typeof CH==='undefined'||!CH.sl_plan)return;
  const hasList=s=>!!(typeof CP_JOBS!=='undefined'&&CP_JOBS[s.talent]);

  /* ---- 졸업 후 길 선택창 하나 ---- */
  CH.sl_plan.title='🎓 졸업 후, 어떤 길로 갈까?';
  const baseOpts=CH.sl_plan.opts,baseText=CH.sl_plan.text;
  CH.sl_plan.opts=s=>{
    const a=typeof baseOpts==='function'?baseOpts(s):baseOpts;
    if(hasList(s))return a;
    return [{id:'univ',label:'🎓 대학 입시',desc:'합격하면 대학 생활, 떨어지면 나쁜 길'},...a.filter(o=>o.id==='dark')];
  };
  CH.sl_plan.text=s=>{
    if(hasList(s))return '고등학교를 졸업한다. 어떤 직업을 꿈꿀까? '+(typeof baseText==='function'?baseText(s):baseText);
    const back=s.slArmyDone?'전역했다. 이제 사회로 돌아갈 시간이다.':'고등학교를 졸업했다.';
    return `${eun(s.name)} ${back} 대학에 도전할지, 다른 길로 갈지 정해야 한다. 대학에 합격하면 대학 생활이 이어지고, 떨어지면 나쁜 길로 흘러간다.`;
  };
  const basePlan=APPLY.sl_plan;
  APPLY.sl_plan=new Proxy({},{get:(t,k)=>k==='univ'
    ?()=>{if(tierOf()||S.hsType==='tech'){startAdmission(addLog,'normal');return null}return '합격한 곳이 없었다… '+dk.enterDark('')}
    :basePlan[k]});

  /* 새로 생기는 '졸업 후 길'(after)은 모두 sl_plan 으로 바꾼다. 군 재능의 첫 입대(sl_army)와 믿음의 길 바로 시작은 앞 파일들이 먼저 처리한다 */
  hookPost('advance','졸업-합치기',function(L){
    try{if(S.pending==='after'&&S.stage==='high')S.pending='sl_plan'}catch(e){console.warn('grad-merge',e)}
  });

  /* ---- 취업 준비 진로 선택(career)은 창을 띄우지 않는다 ---- */
  const autoPlan=()=>{
    if(S.slPlan)return true;
    let best=null;
    if(hasList(S)){
      const ok=cpOptions().filter(o=>!(o.lock&&o.lock(S)));
      for(const o of ok)if(!best||o._j[3]>best._j[3])best=o;
      if(best){const j=best._j;S.slPlan={name:j[0],ico:j[1],path:j[2],tier:j[3]};return true}
    }
    const ps=(PATHS[S.major]||[]).filter(p=>p.title);
    let bp=null;for(const p of ps)if(!bp||(p.pay||0)>(bp.pay||0))bp=p;
    if(bp){S.slPlan={name:bp.title,ico:'',path:bp.id,tier:1};return true}
    return false;
  };
  tickStep('졸업-자동진로',function(){
    try{
      if(S&&!S.over&&S.pending==='career'&&!S.slAura){
        S.pending=null;
        if(autoPlan()){
          addLog(`🧭 ${eun(S.name)} 지금 실력에 맞는 길을 찾아 일을 시작하기로 했다.`,'big');
          const m=dk.startDream();if(m)addLog(m,'big');
        }else addLog(dk.enterDark('갈 곳을 찾지 못해 '),'big');
      }
    }catch(e){console.warn('grad-merge',e)}
    });
})();

/* ################ 구역 3: stage-acts ################ */
/* ===== 🎒 중·고·대학 때 할 수 있는 일 나누기 (인생 마을 전용) =====
 *  · 중학교 : 놀기 (친구·게임·놀이동산·수영장·여행). 알바·스펙·술자리는 못 한다.
 *  · 고등학교 : 공부 (여행·놀이동산·수영장은 입시 때문에 안 간다). 알바는 17살부터. 술자리는 못 한다.
 *  · 대학교 : 술자리(클럽·헌팅포차·과팅·소개팅)·연애·여행·알바·스펙. 대학 졸업 뒤 일상 행동은 그대로.
 *  · 공부·운동·휴식·연애·취미·쇼핑은 세 단계 모두 한다.
 * 나이 제한(알바 17살·술 19살)은 04-obedience.js 의 것을 그대로 쓰고, 여기서는 단계 제한만 더한다. */
(function(){
  const NO={
    middle:{jobprep:'스펙은 대학교 때 쌓아도 늦지 않아…',club:'중학생은 갈 수 없는 곳이야…',hunting:'중학생은 갈 수 없는 곳이야…',blind:'중학생에게는 이른 일이야…',gwating:'과팅은 대학생이 되어야 해…',concert:'중학생에게는 콘서트가 아직 멀어…'},
    high:{travel:'입시가 코앞이야. 여행은 대학생이 되면 가자…',amuse:'입시 공부가 먼저야. 놀이동산은 나중에…',pool:'입시 공부가 먼저야. 수영장은 나중에…',club:'고등학생은 갈 수 없는 곳이야…',hunting:'고등학생은 갈 수 없는 곳이야…',blind:'고등학생에게는 이른 일이야…',gwating:'과팅은 대학생이 되어야 해…'}
  };
  invalidRule('단계별-활동-막기',function(a){
    try{const t=NO[S&&S.stage];if(t&&t[a])return t[a]}catch(e){}
  });
  /* 대학교: 술자리·연애·공부가 더 자주 카드에 오른다 */
  hookAround('freeChoice','졸업-자유선택',_fc=>function(){
    try{
      if(S&&S.stage==='univ'&&Math.random()<.4){
        const opts=[],add=(a,w)=>{if(ACT[a]&&!invalid(a))opts.push([a,w])};
        add('hunting',2);add('club',1.5);add('gwating',S.partner?0:3);add('blind',S.partner?0:2);
        add('date',S.partner?3:0);add('study',1.5);add('travel',1);add('parttime',2);add('jobprep',1);
        const tot=opts.reduce((x,o)=>x+o[1],0);let r=Math.random()*tot;
        for(const [a,w] of opts){if((r-=w)<=0)return a}
      }
    }catch(e){}
    return _fc.apply(this,arguments);
  });
})();

/* ################ 구역 4: license ################ */
/* ===== 🚗 운전면허: 대학생 때 따 볼까? (인생 마을 전용) =====
 * 예전엔 면허·차를 얻는 선택이 없어서 운전 연수(driving)·driving_school 장면이 한 번도 못 나왔다.
 * 대학생(19~23살)에게 일상 선택 이야기(54-life-stories.js)로 한 번 찾아온다. 따기로 하면 S.license=true, 6달 동안 S.licT>0(도로 연수 이벤트).
 * 차(S.car)를 사는 선택은 아직 없다. */
LQ('lt_license','🚗 운전면허, 딸까 말까','대학 생활이 한창이다. 친구들이 하나둘 운전면허 학원에 등록한다. "방학 때 같이 따자"는 말에 마음이 흔들린다. 어떻게 할까?',[19,23],()=>S.stage==='univ'&&!S.license,[
 ['📝 운전면허 학원에 등록한다','학원비 · -60만원','mental',.75,'📝 필기는 한 번에 붙었다. 도로 연수 때 식은땀을 흘렸지만 결국 합격증을 받았다. 지갑에 면허증이 생겼다.',{spec:3,happy:6,money:-60},'📝 필기에 한 번 떨어지고 재시험 끝에 합격했다. 학원비가 조금 더 들었지만 면허증이 생겼다.',{spec:2,mental:-2,money:-75}],
 ['🤔 지금은 안 따고 나중에 생각한다','귀찮음 · 돈 아낌','mental',.6,'🤔 "필요하면 그때 따지 뭐." 마음이 편해졌다. 친구들이 면허 이야기를 할 때 조금 부러웠다.',{mental:1},null],
 ['🚌 대중교통으로 충분하다고 생각한다','안 딴다','mental',.6,'🚌 지하철이 잘 되어 있는데 굳이 필요 없다고 정했다. 돈이 굳어서 기분이 좋았다.',{money:5,happy:2},null]],'licenseschool');
{const _a=APPLY.lt_license.o0;APPLY.lt_license.o0=function(){const r=_a.apply(this,arguments);S.license=true;S.licT=6;return r}}
/* 대학생이면 거의 한 번은 만나게: 후보 목록에 여러 번 넣어 뽑힐 확률을 높이고,
 * 선택창이 칸 부족으로 버려졌으면(안 보고 지나갔으면) 다시 후보로 돌려놓는다 */
{const q=LSTORY.find(x=>x.id==='lt_license');for(let i=0;i<14;i++)LSTORY.push(q);
 for(const k of ['o0','o1','o2']){const f=APPLY.lt_license[k];APPLY.lt_license[k]=function(){S.licSeen=1;return f.apply(this,arguments)}}
 tickStep('면허',function(){
  try{if(S&&S.stage==='univ'&&!S.licSeen&&!S.pending&&!S.heldEv&&(S.ldone||[]).includes('lt_license')){S.ldone=S.ldone.filter(x=>x!=='lt_license')}}catch(e){}
  /* 직접 굴리기: 대학생이 면허를 아직 안 봤으면 달마다 25% 로 이 선택창을 띄운다(칸이 없으면 필터가 버리고 다음에 다시) */
  try{if(S&&S.stage==='univ'&&!S.licSeen&&!S.license&&!S.pending&&!S.heldEv&&!S.over&&!S.dead&&!(S.ldone||[]).includes('lt_license')&&Math.random()<.25){
    (S.ldone=S.ldone||[]).push('lt_license');S.pending='lt_license';
    /* 장면 칸을 쓰지 않는 덤 장면으로 보여 준다(칸 필터를 거치지 않음) */
    if(S.pending==='lt_license'){
      if(window.__auto){S.heldEv='lt_license';S.heldAt=0;S.pending=null}
      else{const sc=window.__evScene&&__evScene('lt_license');if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;S.evSet='lt_license'}}}}}catch(e){}
  })}

/* ################ 구역 5: gang-invite ################ */
/* ===== 🥊 고1 때 일진 무리의 제안 (인생 마을 전용) =====
 * 예전엔 학생 때 제안이 자동으로 뜨지 않아서(63-gang.js 의 `if(false)`), 비행 청소년 길(학폭위·봉사·정학·분노 조절 수업·싸움 장면)이 한 번도 열리지 않았다.
 * 고등학교 1학년 때(단계 앞 3분의 1) 한 인생에 한 번 'gg_invite'(일진 무리의 제안)가 찾아온다.
 *  · 함께 다니기로 하면 gangJoin(1) → 비행 청소년 길 시작(63-gang.js 가 그 뒤 이야기를 이어 간다)
 *  · 거절하거나 선생님께 알리면 평범한 길로 간다 */
{tickStep('일진-제안',function(){
  try{if(S&&S.stage==='high'&&!S.gang&&!S.gangAsked&&!S.pending&&!S.heldEv&&!S.over&&!S.dead&&S.stageT>=1&&S.stageT<=8&&(S.stageT>=6||Math.random()<.4)){
    /* 일진 길 코드(63-gang.js)는 재능별 묶음이라 법·행정 재능이 아니면 아직 안 불러와 있다 → 불러오고 다음 달에 다시 시도 */
    if(!CH.gg_invite){try{routeEnsure(['gang'])}catch(e){}return}
    S.gangAsked=1;S.pending='gg_invite';
    try{addLog('🥊 교실 뒤쪽 무리가 눈여겨보고 있다.','ev')}catch(e){}
    if(window.__auto){S.heldEv='gg_invite';S.heldAt=0;S.pending=null}
    else{const sc=window.__evScene&&__evScene('gg_invite');if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;S.evSet='gg_invite'}}}}catch(e){}
  })}

/* ################ 구역 6: univ-culture ################ */
/* ===== 🎓 대학생 때 한 번씩 만나는 장면 4편 (인생 마을 전용) =====
 * 전시회(date_gallery) · 성당(cathedral) · 공포 영화 촬영(film_horror) · 유명인 사진 촬영(photo_celeb)은
 * 예전엔 화가·사진작가 / 가톨릭 신자 / 영화감독 / 사진작가 길에서만 나와서 거의 못 봤다.
 * 대학생이면 누구나 한 인생에 각각 한 번씩 만난다(대학 단계가 끝나기 전에 모두 나오도록 남은 걸음에 맞춰 확률을 올린다).
 * 장면 칸을 쓰지 않는 덤 장면이다(면허 선택창과 같은 방식). */
const UCQ=['uq_gallery','uq_cathedral','uq_mbti','uq_horror','uq_celeb','uq_jobfair'];
LQ('uq_gallery','🖼️ 전시회 데이트','학과 친구가 "주말에 작은 갤러리에서 전시회 하는데 같이 갈래?"라고 묻는다. 그림은 잘 모르지만 왠지 끌린다. 어떻게 할까?',[19,23],()=>false,[
 ['🖼️ 같이 가서 천천히 둘러본다','잔잔한 주말','mental',.8,'🖼️ 그림 앞에 한참 서 있었다. 친구와 "이건 무슨 뜻일까" 이야기하며 걷는 시간이 오래 남았다.',{happy:7,mental:3,social:2,money:-2},'🖼️ 그림은 어려웠지만 친구와 나눈 수다가 즐거웠다.',{happy:4,social:2}],
 ['📷 사진만 잔뜩 찍고 나온다','기록파','social',.7,'📷 작품보다 친구가 더 잘 나온 사진이 쌓였다. 단톡방에서 한참 얘기가 오갔다.',{happy:5,social:3},null],
 ['🛌 피곤해서 다음에 간다고 한다','집콕','mental',.6,'🛌 낮잠을 자고 일어나니 저녁이었다. 조금 미안했지만 몸은 가벼웠다.',{health:3,happy:2},null]],'exhibition');
LQ('uq_cathedral','⛪ 언덕 위 성당','캠퍼스 뒤쪽 언덕을 오르다 보니 성당 종소리가 들린다. 문이 열려 있고 안은 조용하다. 어떻게 할까?',[19,23],()=>false,[
 ['🕯️ 조용히 들어가 앉아 본다','고요한 시간','mental',.85,'🕯️ 높은 천장 아래 앉아 있으니 머릿속이 비워졌다. 나오는 길에 마음이 한결 가벼웠다.',{mental:6,happy:3},'🕯️ 앉아 있는 동안 걱정이 더 떠올랐다. 그래도 나오니 공기가 달았다.',{mental:2}],
 ['📸 건물 구경만 하고 나온다','스테인드글라스','social',.7,'📸 스테인드글라스를 올려다보며 사진을 찍었다. 색유리 빛이 바닥에 번지는 걸 한참 구경했다.',{happy:4,mental:2},null],
 ['🚶 그냥 지나가던 길을 간다','수업 늦겠다','mental',.6,'🚶 종소리를 뒤로 하고 강의실로 뛰었다. 이상하게 그 소리가 하루 종일 맴돌았다.',{mental:1},null]],'cathedral');
LQ('uq_horror','👻 영화 동아리 단편 촬영','영화 동아리 선배가 단편 공포영화 엑스트라를 찾는다. 촬영지는 폐가 세트이고, 새벽 촬영이다. "지나가는 사람 역할이야, 쉬워!" 어떻게 할까?',[19,23],()=>false,[
 ['🎬 하겠다고 한다','무서워도 한번','social',.7,'🎬 새벽 폐가에서 몇 번이나 다시 찍었다. 조명이 깜빡일 때마다 다 같이 비명을 질렀고, 끝나고 먹은 라면이 꿀맛이었다.',{happy:8,social:5,health:-2},'🎬 컷 소리를 놓치고 카메라 앞을 걸어가 버렸다. 모두 웃음이 터졌고 그것도 영상에 남았다.',{happy:5,social:3,health:-2}],
 ['🎥 스태프로 조명을 든다','무대 뒤','spec',.7,'🎥 조명을 들고 서서 촬영을 봤다. 결과물이 하나씩 만들어지는 걸 가까이서 보는 일이 신기했다.',{spec:3,happy:4,social:2},null],
 ['🙅 무서워서 거절한다','잠은 자야지','mental',.6,'🙅 "나는 못 해요!" 하고 도망쳤다. 시사회에서 영상을 보니 안 하길 잘했다 싶었다.',{mental:2,happy:1},null]],'film_horror');
LQ('uq_celeb','📸 축제 무대 사진 보조','학교 축제에 유명한 연예인이 온다. 사진 동아리가 촬영 보조를 구한다. 카메라 가방을 들고 포토라인 가까이 설 수 있다. 어떻게 할까?',[19,23],()=>false,[
 ['📸 보조로 참여한다','가까이서 본다','social',.7,'📸 플래시가 터지는 포토라인에서 가방을 들고 뛰었다. 연예인이 "수고하세요"라고 인사해 줘서 하루 종일 기분이 좋았다.',{happy:8,social:4,spec:2},'📸 렌즈를 바꾸다 한 컷을 놓쳤다. 선배가 "괜찮아, 다음에"라고 웃어 줬다.',{happy:4,social:2}],
 ['🙌 관객으로 즐긴다','응원봉','social',.7,'🙌 무대 앞에서 목이 쉬도록 함께 불렀다. 집에 가는 길에도 노래가 흘러나왔다.',{happy:9,social:3,health:-1},null],
 ['📚 시험 기간이라 도서관에 간다','공부가 먼저','mental',.6,'📚 멀리서 환호가 들렸지만 책에 집중했다. 점수는 올랐지만 뭔가 놓친 기분도 있었다.',{grade:3,mental:-1},null]],'fm_photo_celeb');

/* ---- 🧩 MBTI 열풍 (대학 초·중반) ---- */
LQ('uq_mbti','🧩 단톡방에 올라온 MBTI 검사','개강 첫 주, 동기 단톡방에 링크가 하나 올라왔다. "다들 MBTI 뭐야? 검사하고 결과 올려!" 알림이 쉴 새 없이 울린다. 어떻게 할까?',[19,23],()=>false,[
 ['🧪 바로 검사하고 결과를 올린다','첫 인사는 유형으로','social',.8,'🧪 문항을 다 풀고 결과를 올리자 "역시 {T}일 줄 알았어!"라는 답이 줄줄이 달렸다. 처음 이야기해 보는 동기도 "나도 {T}인데!"라며 말을 걸어 왔다.',{social:6,happy:5},'🧪 결과를 올렸더니 "어, 의외다"라는 반응뿐이었다. 그래도 서로 웃으면서 대화가 이어졌다.',{social:3,happy:3},{flag:'mbti_chat'}],
 ['🤔 "그거 과학적이야?"라고 한발 물러선다','관찰자','mental',.65,'🤔 한 걸음 떨어져 지켜보니 사람들이 유형으로 서로를 이해하려는 마음이 보였다. 나는 웃으며 "재밌긴 하네"라고만 했다.',{mental:4,happy:2},'🤔 분위기에 끼지 못하고 휴대폰만 내려다봤다. 단톡방에 혼자 남겨진 기분이 들었다.',{mental:-3,social:-2}],
 ['🎉 유형별 테이블로 MBTI 번개 모임을 연다','주도적','social',.55,'🎉 같은 유형끼리 앉게 하고 다른 유형과 섞이는 게임까지 짜 봤다. 어색했던 동기들이 한 시간 만에 서로 이름을 외웠고 "네가 모임장 해라"는 말이 나왔다.',{social:9,happy:7,spec:2,money:-5},'🎉 신청자가 몇 명 없어 썰렁했다. 그래도 온 사람들과 밤늦게까지 떡볶이를 먹으며 수다를 떨었다.',{social:3,happy:3,money:-5}],
 ['💘 마음에 두던 사람에게 "우리 궁합은 어때?"라고 물어본다','핑계 삼아','social',.5,'💘 "나는 {T}, 너는?" 가볍게 던진 말이 한 시간짜리 대화가 됐다. 헤어질 때 "다음에 또 얘기하자"는 말을 들었다.',{happy:10,social:4,mental:2},'💘 "난 그런 거 안 믿어서…"라는 답이 돌아왔다. 얼굴이 화끈거렸지만 나중에 웃으며 넘길 수 있었다.',{happy:-2,mental:-3}]],'mbti');
{const _t=CH.uq_mbti;_t.text=()=>`개강 첫 주, 동기 단톡방에 링크가 하나 올라왔다. "다들 MBTI 뭐야? 검사하고 결과 올려!" 알림이 쉴 새 없이 울린다. 해 보니 나는 ${(S.mbti=S.mbti||MBTI_LIST[Math.floor(Math.random()*MBTI_LIST.length)])}로 나온다. 어떻게 할까?`;
 for(const k of ['o0','o1','o2','o3']){const f=APPLY.uq_mbti[k];APPLY.uq_mbti[k]=function(){const r=f.apply(this,arguments);return String(r).replace(/\{T\}/g,S.mbti||'ENFP')}}}
LCBK('mbti_chat','🧩 그때 MBTI 이야기로 친해진 동기가 시험 기간에 "같이 스터디할래? 우리 유형 잘 맞잖아"라며 연락해 왔다. 덕분에 공부가 덜 외로웠다. (인맥 +2, 학업 +2)',{social:2,grade:2});

/* ---- 🏢 취업박람회 (대학 후반) ---- */
LQ('uq_jobfair','🏢 대학 취업박람회','캠퍼스 근처 컨벤션센터에서 취업박람회가 열렸다. 대기업 부스는 줄이 길고, 구석에는 작은 회사와 스타트업 부스가 모여 있다. 증명사진 촬영과 모의 면접 코너도 있다. 이력서 몇 장을 챙겨 들고 입구에 섰다. 어떻게 할까?',[19,24],()=>false,[
 ['📄 이력서를 들고 대기업 부스부터 줄을 선다','정면 승부','spec',.6,'📄 한 시간 줄을 선 끝에 인사 담당자와 마주 앉았다. 이력서를 읽던 담당자가 "이 경험, 더 말해 주실래요?"라고 물었다. 명함과 함께 "공고가 뜨면 꼭 지원하세요"라는 말을 받았다.',{spec:6,social:3,mental:2},'📄 두 시간을 서서 겨우 차례가 왔는데 "지원은 온라인으로만 받아요"라는 말만 들었다. 다리가 퉁퉁 부었지만 회사 분위기는 눈으로 확인했다.',{spec:2,mental:-3,health:-1},{flag:'jobfair_card'}],
 ['🔎 작은 회사와 스타트업 부스를 돌며 현직자 이야기를 듣는다','숨은 보석 찾기','social',.7,'🔎 구석 부스의 대표가 "우린 사람이 필요해요"라며 사무실 사진까지 보여 줬다. 현직자 두 명과 연락처를 주고받고 생각지도 못한 업계의 이야기를 들었다.',{social:6,spec:4,happy:3},'🔎 부스마다 설명이 비슷해서 헷갈렸다. 그래도 명함이 한 줌 쌓여 막연했던 방향이 조금 구체적으로 보였다.',{social:3,spec:2},{flag:'jobfair_card'}],
 ['🎯 직무 상담과 모의 면접 코너를 받는다','실전 연습','mental',.7,'🎯 모의 면접관이 "지원 동기가 너무 평범해요, 본인만의 이야기를 넣어 봐요"라고 짚어 줬다. 이력서도 첨삭받아 처음으로 "이거면 되겠다" 싶은 문장이 생겼다.',{spec:7,mental:4},'🎯 첫 질문에서 말이 꼬여 얼굴이 빨개졌다. 면접관이 "처음엔 다들 그래요"라며 웃어 줬다. 부끄러웠지만 약점은 확실히 알았다.',{spec:3,mental:-2}],
 ['🎁 증명사진과 경품 이벤트만 챙기고 구경한다','가볍게','mental',.6,'🎁 무료 증명사진을 찍고 경품 추첨에서 텀블러까지 받았다. 사진 속 내가 의외로 괜찮아 보여서 기분이 좋았다.',{happy:6,spec:1},null]],'jobfair');
LCBK('jobfair_card','🏢 박람회에서 받은 명함의 담당자에게 문자가 왔다. "이번에 채용 공고가 났어요. 지원해 보세요." 이력서를 다시 꺼내 들었다. (스펙 +3, 인맥 +2)',{spec:3,social:2});
{const SEQ=UCQ.slice();
 for(const id of SEQ)for(const o of ['o0','o1','o2','o3']){const f=APPLY[id][o];if(!f)continue;APPLY[id][o]=function(){(S.uqSeen=S.uqSeen||{})[id]=1;return f.apply(this,arguments)}}
 tickStep('대학문화-장면',function(){
  try{if(S&&S.stage==='univ'&&!S.pending&&!S.heldEv&&!S.over&&!S.dead&&(S.uqAsk=S.uqAsk||{})){
    const un=SEQ.filter(id=>!S.uqAsk[id]);
    const len=S.univLen||16,at=S.stageT||0,left=Math.max(1,len-at);
    const ready=un.filter(id=>id!=='uq_jobfair'||at>=Math.floor(len*.5));   // 취업박람회는 대학 후반에만
    if(ready.length){
      const p=Math.min(1,Math.max(.25,un.length/Math.max(1,left-1)));
      if(Math.random()<p){
        const id=ready[0];S.uqAsk[id]=1;S.pending=id;
        if(window.__auto){S.heldEv=id;S.heldAt=0;S.pending=null}
        else{const sc=window.__evScene&&__evScene(id);if(sc){V.act=sc;V.start=performance.now();V.until=V.start+120000;S.evSet=id}}}}}}catch(e){}
  })}

/* ################ 구역 7: job-scene-once ################ */
/* ===== 🎬 직업 이벤트 장면은 그 직업을 가지면 평생 한 번은 꼭 나온다 =====
 * 대상: 직업 이야기(JSTORY)에서 아래 장면을 쓰는 이벤트. 직업마다 장면당 하나씩 골라 일하는 동안 한 번씩 꺼낸다.
 * 48b 에서 '뺀' 이야기라도 그 장면을 쓰는 것이 이것뿐이면 이 장면을 보이기 위해 한 번은 꺼낸다(안 뺀 이야기가 있으면 그쪽을 먼저 고른다).
 * 우주·특수부대 장면(moon_surface · sf_northraid)은 승진 단계와 상관없이 볼 수 있게 전용 이야기를 새로 넣었다. */
(function(){
  const TARGET=new Set(['flight_simulator','tarmac','sky_terrace','home_study','orchestra_rehearsal','wine_auction','op_room','ocean_floor','everest_base','everest_summit','chef_contest','film_set','photo_wedding','moon_surface','sf_northraid']);
  /* --- 우주·특수부대 전용 이야기 --- */
  W3_MAP.jg_moon={scene:'moon_surface',pose:'idle'};W3_MOOD.jg_moon='space';
  W3_MAP.jg_sfnorth={scene:'sf_northraid',pose:'idle'};
  NE('NASA 연구원','🌕 달 표면의 첫 발자국','착륙선 해치가 열렸다. 달 표면의 회색 먼지 위로 지구가 작게 떠 있다. 관제센터가 "첫 발을 내딛어 주세요"라고 한다. 숨소리가 헬멧 안에서 크게 울린다.',[
    ['👣 천천히 한 걸음, 또 한 걸음 내딛는다','침착하게','mental','발자국이 먼지 위에 또렷이 찍혔다. 관제센터가 환호했고, 나는 한참 지구를 올려다봤다.','발이 미끄러져 한 번 휘청였다. 다행히 안전줄이 잡아 줬고, 첫 발자국은 조금 삐뚤어졌다.'],
    ['🔬 먼저 시료부터 채취한다','과학자답게','spec','암석 시료를 완벽하게 채취했다. 지구에서 "역사적인 샘플"이라는 연락이 왔다.','시료 용기가 먼지에 막혀 다시 해야 했다. 시간이 빠듯해졌지만 끝까지 마쳤다.'],
    ['📻 지구에 인사를 전한다','같이 기뻐하며','social','"지구에 있는 모두에게 안부를 전합니다." 무전기 너머에서 박수 소리가 이어졌다.','통신이 끊겨 말이 닿지 않았다. 그래도 지구가 보이는 쪽으로 손을 흔들었다.']],500,'jg_moon');
  NE('특수부대','🎯 북부 급습 작전','새벽, 작전 브리핑이 끝났다. 북쪽 능선 너머의 목표 시설을 급습하는 임무다. 팀원들이 말없이 장비를 확인한다. 어떻게 임하겠나?',[
    ['🧭 선두에서 길을 열며 침투한다','선봉','health','선두에서 길을 열어 팀이 아무 소리 없이 목표 앞에 닿았다. 작전은 예정보다 빨리 끝났다.','어둠 속에서 길을 잠깐 잃어 모두가 숨을 죽였다. 간신히 방향을 되찾아 임무를 마쳤다.'],
    ['📡 후방에서 정보를 읽고 신호를 맡는다','두뇌','spec','무전과 지도를 계속 맞추며 팀의 눈이 되어 줬다. 작전이 계획대로 맞아떨어졌다.','신호가 한 번 어긋나 팀이 잠시 멈췄다. 다시 맞춰 무사히 마무리했다.'],
    ['🤝 팀원 한 명 한 명 마음을 다잡아 준다','팀워크','social','출발 직전 모두의 어깨를 두드려 줬다. 작전 뒤 "너 덕분에 믿고 움직였다"는 말을 들었다.','분위기를 풀려다 오히려 긴장이 커졌다. 그래도 끝까지 서로를 믿고 움직였다.']],600,'jg_sfnorth');
  /* --- 직업별 한 번씩 꺼내기 --- */
  const lvOf=(job)=>typeof rtOf==='function'?rtOf(job).lv:0;
  const rank=(job,id)=>(typeof jsCut==='function'&&jsCut(job,id)?2:0)+((JS_MINLV[id]||0)>lvOf(job)?1:0);
  const baseOf=(job)=>{const m={};for(const [j,qt,spec] of EVD){if(j!==job)continue;const b=spec.split('|')[0];if(!TARGET.has(b))continue;
    const id=(JSTORY[job]||[]).map(q=>q.id).find(i=>CH[i]&&CH[i].title.includes(qt));if(id)(m[b]=m[b]||[]).push(id)}
    const jm={'NASA 연구원':['moon_surface','jg_moon'],'특수부대':['sf_northraid','jg_sfnorth']}[job];
    if(jm){const q=(JSTORY[job]||[]).find(q=>CH[q.id]&&CH[q.id].title.includes(jm[1]==='jg_moon'?'달 표면의 첫 발자국':'북부 급습 작전'));if(q)m[jm[0]]=[q.id]}
    return m};
    const _j=jobStoryStep;
  jobStoryStep=function(a,L){
    const r=_j.apply(this,arguments);
    try{
      if(S&&S.stage==='job'&&S.job&&!S.pending&&!S.over&&!S.dead&&!((S.jfCool||0)>0)){
        const job=S.job.title;
        if(!S.jgp||S.jgp.job!==job||(!S.jgp.ids.length&&S.jgp.n<6)){const m=baseOf(job),n0=S.jgp&&S.jgp.job===job?S.jgp.n:0;S.jgp={job,ids:Object.keys(m).map(b=>{const r=m[b].map(id=>[rank(job,id),Math.random(),id]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);return r[0][2]}),n:n0}}
        const P=S.jgp;P.n++;S.jgD=S.jgD||{};
        const todo=P.ids.filter(id=>!S.jgD[id]&&!(S.jdone||[]).includes(id)); 
        P.ids.forEach(id=>{if((S.jdone||[]).includes(id))S.jgD[id]=1});   // 이미 자연히 나온 것은 센다
        if(todo.length&&P.n>=1){
          const left=Math.max(1,(END_YEAR-S.year)*4+(3-(S.season||0)));
          if(Math.random()<Math.min(1,Math.max(.35,1.5*todo.length/Math.max(1,left-1)))){
            const id=todo[0],q=(JSTORY[job]||[]).find(x=>x.id===id);S.jgD[id]=1;(S.jdone=S.jdone||[]).push(id);
            S.pending=id;S.jfCool=1;if(q&&L)L(q.intro,'big')}}}
    }catch(e){console.warn('job-scene-once',e)}
    return r};
})();

/* ################ 구역 8: gate ################ */
/* ===== 🚧 이벤트 자격 검사 (한 곳에서 "지금 나이·상황에 말이 되는가"를 본다) =====
 * 게임이 스스로 뽑는 것은 세 갈래다. 각각 들어가는 길목에 이 검사를 건다.
 *   1) 행동(알바·결혼·클럽…)            → invalid(a) 뒤에 GATE.act 표를 본다
 *   2) 랜덤 이벤트(EVENTS)               → rollEvents 가 뽑기 전에 GATE.event 로 거른다
 *   3) 선택창(S.pending, 퀘스트·이야기)   → tick 이 끝난 뒤 GATE.pend 표와 글 규칙으로 걸러 안 맞으면 없던 일로 한다
 * 규칙을 더하고 싶으면 아래 세 표(ACT·PEND·TEXT)에 한 줄만 쓰면 된다. 막힌 기록은 GATE.log 에 센다. */
const GATE=(function(){
  const age=()=>S.year-2000,hasJob=s=>s.stage==='job'||s.stage==='biz';
  const log={};const hit=(kind,id,why)=>{const k=kind+':'+id+' · '+why;log[k]=(log[k]||0)+1};
  /* 1) 행동: 이름 → s=>막는 이유(글)나 null */
  const ACT={
    marry:s=>age()<20?'아직 결혼할 나이가 아니야. (20살부터)':null,
    familyplan:s=>age()<19?'아직 가족을 늘리기엔 일러… (19세부터)':null,
    parttime:s=>age()<17?'아직 알바를 할 나이가 아니야… (고등학생부터)':null,
    club:s=>age()<19?'아직 성인이 아니야… (19세부터)':null,
    hunting:s=>age()<19?'아직 성인이 아니야… (19세부터)':null,
    blind:s=>age()<19?'아직 성인이 아니야… (19세부터)':null,
    gwating:s=>s.stage!=='univ'?'과팅은 대학생이 되어야 할 수 있어…':null,
  };
  /* 2)·3) 선택창: id → s=>막으면 true.  (id 가 'xxx_' 로 끝나면 그 앞이 같은 것 모두) */
  const PEND={
    sl_marry:s=>age()<20||s.married||!s.partner,
    mt_marry:s=>age()<20||s.married||!s.partner,
    mt_confess:s=>!!s.partner,
    mt_breakup:s=>!s.partner||!!s.married,
    mt_blind:s=>age()<19,mt_club:s=>age()<19,mt_hunt:s=>age()<19,
    mt_gwa:s=>s.stage!=='univ',
    cheat:s=>!s.partner,
    career:s=>hasJob(s)&&s.stage!=='hunt',          // 이미 일하는 사람(의원·성직자 포함)에게 진로를 묻지 않는다
    after:s=>hasJob(s)&&s.stage!=='hunt',
    sl_plan:s=>hasJob(s)&&s.stage!=='hunt',
    sl_body:s=>age()<19,sl_face:s=>age()<19,sl_army:s=>s.stage==='army'||age()<19,
    jc_hint:s=>s.stage!=='job',jc_confess:s=>s.stage!=='job',jc_secret:s=>s.stage!=='job',jc_keep:s=>s.stage!=='job',
    gg_invite:s=>!['high','middle'].includes(s.stage),
  };
  /* 글 규칙(이벤트 글·선택창 설명에서 낱말을 찾는다): [이름, 낱말, 이 나이·상황이면 막는다] */
  const TEXT=[
    ['알바',/알바|아르바이트/,s=>age()<17],
    ['혼인',/신혼|남편|아내|배우자|육아|출산/,s=>age()<20&&!s.married],
    ['술담배',/소주|맥주|막걸리|와인|칵테일|음주|담배|흡연/,s=>age()<19&&!s.delinqRoute&&!(s.stage==='army'||s.stage==='prison')],
    ['직장말',/^(?!.*부모님).*(출근|퇴근|야근|사수|상사|회식|연봉)/,s=>['middle','high'].includes(s.stage)&&!s.delinqRoute],
  ];
  const textBlock=(txt,s)=>{for(const [n,re,f] of TEXT){if(re.test(txt)&&f(s))return n}return null};
  const pendRule=id=>PEND[id]||(()=>{for(const k in PEND)if(k.endsWith('_')&&id.startsWith(k))return PEND[k];return null})();
  return {log,ACT,PEND,TEXT,hit,textBlock,
    pend(id){            // 선택창 id 가 지금 말이 되는가 → 막는 이유나 null
      try{const r=pendRule(id);if(r&&r(S))return '표:'+id;
        const c=CH[id];if(c){const why=textBlock(String(c.title||'')+' '+String(c.setup||''),S);if(why)return '글:'+why}}catch(e){}return null},
    event(e,s){          // 랜덤 이벤트가 지금 말이 되는가
      try{if(e.__src==null)e.__src=String(e.t);const why=textBlock(e.__src,s);if(why){hit('event',e.sc||'-',why);return false}}catch(er){}return true},
  };
})();
(function(){
  /* 1) 행동 */
  invalidRule('자격검사-GATE',function(a){try{const f=GATE.ACT[a];const m=f&&f(S);if(m){GATE.hit('act',a,'표');return m}}catch(e){}},true);
  /* 2) 랜덤 이벤트: 뽑기 전에 새로 생긴 이벤트에도 검사를 입힌다 */
  const _re=rollEvents;
  rollEvents=function(){try{for(const e of EVENTS){if(e.__g)continue;e.__g=1;const o=e.ok;e.ok=function(s){return o(s)&&GATE.event(e,s)}}}catch(er){}return _re.apply(this,arguments)};
  /* 3) 선택창: 틱이 끝났을 때 열려 있는 선택창이 안 맞으면 없던 일로 한다 */
  tickStep('자격검사-GATE',function(){
    try{
      if(S&&!S.over){
        for(const key of ['pending','heldEv']){const id=S[key];if(!id||typeof id!=='string')continue;const why=!CH[id]?'없는 선택창':GATE.pend(id);
          if(why){GATE.hit('pend',id,why);S[key]=null;if(key==='heldEv')S.heldAt=0;if(S.evSet===id)S.evSet=null}}
      }
    }catch(e){console.warn('gate',e)}
    });
})();
