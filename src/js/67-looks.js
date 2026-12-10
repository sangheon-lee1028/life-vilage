/* ===== 외모와 몸매 =====
 * 외모 등급(S.look.grade): A 잘생김·예쁨 / B 평범 / C 못생김 — 연애 성공 확률에 영향(LB)
 * 체형(S.look.body): 운동하면 fit(남자는 어깨가 넓고 근육이 붙고, 여자는 날씬해진다), 운동을 안 하면 fat(살이 붙는다)
 * 꾸준히 운동하면 외모도 한 단계 좋아지고, 19세부터는 성형외과·피부 관리로 외모를 가꿀 수 있다(비용과 부작용 위험이 따른다). */
Object.assign(ACT,{looks:{n:'외모 가꾸기',i:'💉',fx:{happy:2}}});
Object.assign(SAY_OK,{looks:['좀 더 예뻐지고 싶어.','거울 앞에서 한숨 쉬던 것도 오늘까지야.']});
Object.assign(SAY_NO,{looks:['지금은 외모에 쓸 돈이 없어.']});
NARR.looks=n=>`${ga(n)} 거울 앞에 서서 오랫동안 자기 모습을 바라봤다.`;
W3_MAP.looksclinic={scene:'beauty_clinic',pose:'sit'};
W3_MAP.looksspa={scene:'beauty_clinic',pose:'sit'};
const GR_UP={C:'B',B:'A'};
function gradeUp(L,why){
  const g=S.look.grade;if(!GR_UP[g])return false;
  S.look.grade=GR_UP[g];S.hist.push(`${S.year} ${gradeIco(S.look.grade)} 외모가 달라졌다 (${gradeName(S.look.grade,S.male)}) — ${why}`);
  return true}
/* 외모 가꾸기: 성형외과에서는 고칠 부위와 모양을 내가 직접 고른다 (비용 · 부작용 위험이 따른다) */
const LOOK_PARTS={
 eye:{ico:'👁️',n:'눈',cost:250,opts:[{id:'round',n:'동글동글한 눈',k:'eyeShape'},{id:'narrow',n:'가늘고 긴 눈',k:'eyeShape'},{id:'big',n:'크고 또렷한 눈',k:'eyeShape'},{id:'sleepy',n:'졸린 듯한 눈',k:'eyeShape'},{id:'double',n:'쌍꺼풀 라인',k:'lid'},{id:'single',n:'쌍꺼풀 없애기',k:'lid'}]},
 nose:{ico:'👃',n:'코',cost:300,opts:[{id:'high',n:'오똑한 코',k:'nose'},{id:'small',n:'작고 귀여운 코',k:'nose'},{id:'normal',n:'자연스러운 코',k:'nose'}]},
 jaw:{ico:'🫦',n:'턱선(윤곽)',cost:600,opts:[{id:'vline',n:'갸름한 V라인',k:'jaw'},{id:'soft',n:'부드럽고 둥근 턱',k:'jaw'},{id:'normal',n:'자연스러운 턱',k:'jaw'}]},
 lips:{ico:'👄',n:'입술',cost:150,opts:[{id:'full',n:'도톰한 입술',k:'lips'},{id:'thin',n:'얇고 단정한 입술',k:'lips'},{id:'normal',n:'자연스러운 입술',k:'lips'}]},
 brow:{ico:'🪮',n:'눈썹',cost:80,opts:[{id:'thin',n:'가늘고 깔끔한 눈썹',k:'brow'},{id:'normal',n:'자연스러운 눈썹',k:'brow'},{id:'thick',n:'숱 많은 진한 눈썹',k:'brow'}]},
 skin:{ico:'✨',n:'피부 톤',cost:60,opts:LOOK_SKIN.map((x,i)=>({id:'s'+i,n:x.n,k:'skin',c:x.c,sn:x.n}))}
};
const PART_MIN=Object.fromEntries(Object.entries(LOOK_PARTS).map(([k,v])=>[k,v.cost]));
const partLock=k=>()=>S.year-2000<19?'만 19세부터 가능해요':S.money<LOOK_PARTS[k].cost?`자금 ${LOOK_PARTS[k].cost}만원 필요`:null;
/* 어느 부위를 고칠지 고르는 창 → 모양을 고르는 창 */
const dispOpt=(L,k,x)=>{if(k==='skin')return L.skin===x.c;return L[x.k]===x.id||(!L[x.k]&&x.id==='normal')||(x.k==='eyeShape'&&(L.eyeShape||'round')===x.id)};
DETAIL.looks={title:'💉 외모 가꾸기 (성형·관리는 내 선택이에요)',opts:()=>[
 {id:'care',label:'✂️ 헤어·피부 관리',desc:'-30만원 · 이미지가 좋아져요',kw:/피부\s*관리|스킨케어/,sc:'looksspa',fx:{money:-30,happy:3,social:1},lock:()=>S.money<30?'자금 30만원 필요':null,
  text:n=>`${ga(n)} 피부과에서 피부 관리를 받았다. 거울 속 인상이 한결 산뜻해졌다.`,
  after:s=>{s.glowN=(s.glowN||0)+1;if(s.glowN%4===0&&Math.random()<(s.look.grade==='C'?.35:.15)&&gradeUp(s.look,'꾸준한 관리')){addLog('✨ 꾸준히 관리한 보람이 있다. "요즘 뭔가 달라졌다"는 말을 들었다!','big')}}},
 ...Object.entries(LOOK_PARTS).map(([k,v])=>({id:'p_'+k,label:`${v.ico} ${v.n} 성형`,desc:`${v.n} 모양을 직접 골라요 · -${v.cost}만원 · 19세~`,kw:new RegExp(v.n.replace(/\(.*\)/,'')),sc:'looksclinic',fx:{},lock:partLock(k),
  text:n=>`${ga(n)} 성형외과 상담실에서 ${v.n}에 대해 의사와 오래 이야기를 나눴다. "어떤 모습을 원하세요?"`,after:s=>{s.pending='lkpart_'+k}}))
]};
for(const [k,v] of Object.entries(LOOK_PARTS)){
  CH['lkpart_'+k]={title:`${v.ico} ${v.n}, 어떤 모습으로 할까요?`,grid:3,text:()=>`의사가 태블릿으로 시뮬레이션을 보여 줬다. 원하는 ${v.n} 모양을 골라 보자. (비용 ${v.cost}만원, 결과가 기대와 다를 수 있어요)`,
    opts:()=>[...v.opts.map(x=>({id:x.id,label:(dispOpt(S.look,k,x)?'✅ ':'')+x.n,desc:dispOpt(S.look,k,x)?'지금 모양':'이 모양으로 바꿔요',lock:()=>S.money<v.cost?`자금 ${v.cost}만원 필요`:null})),{id:'cancel',label:'🙅 그만둘래요',desc:'상담만 받고 돌아가요'}]};
  APPLY['lkpart_'+k]={cancel:()=>'생각할 시간이 필요하다며 상담만 받고 병원을 나왔다. 괜찮다. 서두르지 않아도 된다.'};
  for(const x of v.opts)APPLY['lkpart_'+k][x.id]=()=>{
    playD('looksclinic');
    if(dispOpt(S.look,k,x))return '이미 그 모양이다. 의사가 "지금도 충분히 자연스러워요"라고 웃었다.';
    applyFx({money:-v.cost});
    if(Math.random()<.9){
      S.look=k==='skin'?{...S.look,skin:x.c,skinN:x.sn}:{...S.look,[x.k]:x.id};
      S.look.polish=(S.look.polish||0)+1;
      let up='';if(S.look.polish%2===0&&gradeUp(S.look,'성형')){up=` ✨ 전체적인 인상이 한결 좋아져 외모는 이제 ${gradeName(S.look.grade,S.male)} 쪽이다.`}
      S.hist.push(`${S.year} 💉 ${v.n} 성형 (${x.n})`);applyFx({happy:8,mental:3});
      return `붓기가 가라앉자 거울 속에 마음에 드는 ${v.n}이 있었다. "자연스러워요"라는 말을 들었다.${up} (행복 +8, 멘탈 +3, -${v.cost}만원)`}
    applyFx({happy:-3,mental:-6,health:-2});
    return `결과가 기대와 달랐다. 붓기가 오래갔고 어색한 느낌이 남았다. 시간이 지나면 나아질 거라는 말을 들었다. (멘탈 -6, 체력 -2, -${v.cost}만원)`}
}
{const _cb=ctxBtns;ctxBtns=()=>_cb()+((S&&S.year-2000>=16&&!['army','prison'].includes(S.stage))?'<button data-a="looks" class="qc">💉 외모 가꾸기</button>':'')}
/* 몸매: 운동·생활에 따라 달라진다 */
const JOB_FIT={'운동선수':5,'소방관':3};   // 직업별 매달 최소 운동 점수 (운동선수는 운동과 같은 +5, 소방관은 +3)
function looksStep(a,L){
  if(!S||!S.look||S.over)return;
  if(S.fit==null)S.fit=50;
  const hard=['exercise','pro'].includes(a)||S.stage==='army';
  let d=a==='exercise'?5:S.stage==='army'?0:['rest','game'].includes(a)?-3:['hangout','date','drink','smoke'].includes(a)?-2.4:['parttime','travel'].includes(a)?-1:-2;
  if(S.stage==='job'&&S.job&&JOB_FIT[S.job.title]!=null)d=Math.max(d,JOB_FIT[S.job.title]);   // 몸 쓰는 직업은 일(훈련)만으로도 운동 점수가 오른다
  S.fit=cl(S.fit+d);
  const fv=S.fit,tier=fv>=80?'elite':fv>=60?'fit':fv<20?'obese':fv<40?'fat':'normal',cat=(tier==='elite'||tier==='fit')?'fit':(tier==='obese'||tier==='fat')?'fat':'normal',was=S.look.tier||S.look.body||'normal';   // 0~20 초고도비만 · 20~40 비만 · 40~60 보통 · 60~80 마름·몸좋음 · 80~100 몸매(몸) 엄청 좋음
  if(tier!==was){
    S.look.body=cat;S.look.tier=tier;
    if(tier==='elite'){L(S.male?'💪 철저하게 관리한 몸이 완성됐다. 어깨와 가슴, 복근의 선이 또렷하다. 거울 앞에서 한참을 서 있었다. 몸이 엄청 좋아졌다!':'✨ 철저하게 관리한 몸이 완성됐다. 잘록한 허리와 길게 뻗은 라인, 사람들이 돌아볼 만큼 몸매가 엄청 좋아졌다!','big');applyFx({happy:8,mental:3,social:2});S.hist.push(`${S.year} ${S.male?'몸이 엄청 좋아졌다':'몸매가 엄청 좋아졌다'}`)}
    else if(tier==='obese'){L('🍔 살이 크게 불어 걷기만 해도 숨이 찬다. 건강이 걱정될 정도다… 이제는 정말 움직여야 한다. (행복 -4, 체력 -3)','big');applyFx({happy:-4,health:-3})}
    else if(tier==='fat'&&was==='obese'){L('조금씩 살이 빠지기 시작했다. 아직 갈 길은 멀지만 한결 가벼워졌다.','')}
    else if(tier==='fit'&&was==='elite'){L('완벽했던 몸이 조금 느슨해졌다. 그래도 여전히 건강하고 탄탄하다.','')}
    else if(tier==='fit'){L(S.male?'🏋️ 꾸준히 운동한 덕에 몸이 눈에 띄게 좋아졌다. 어깨가 넓어지고 팔과 가슴에 근육이 붙었다. 옷맵시가 달라 보인다!':'🏃 꾸준히 운동한 덕에 몸이 눈에 띄게 날씬해졌다. 라인이 살아나고 옷맵시가 달라 보인다!','big');applyFx({happy:6,mental:3});S.hist.push(`${S.year} 운동으로 몸이 좋아졌다`)}
    else if(tier==='fat'){L('🍔 운동을 안 하고 지냈더니 살이 붙었다. 거울 속 모습이 낯설다… 이제는 움직여 볼 때다. (행복 -3)','big');applyFx({happy:-3})}
    else if(was==='fit'||was==='elite')L('몸이 예전만큼 단단하지는 않지만 건강한 체형으로 돌아왔다.','');
    else L('살이 빠지고 평범한 체형으로 돌아왔다. 한결 가볍다.','')}
  S.fitStreak=(tier==='fit'||tier==='elite')?(S.fitStreak||0)+1:0;
  if(S.fitStreak>=12&&GR_UP[S.look.grade]&&gradeUp(S.look,'꾸준한 운동')){S.fitStreak=0;L('✨ 꾸준한 운동으로 자신감이 붙고 얼굴 인상까지 좋아졌다. 사람들이 "요즘 부쩍 멋져졌다(예뻐졌다)"고 말한다!','big');applyFx({happy:8,social:3})}
}
/* 가끔 외모 때문에 겪는 일들 */
function looksEvent(a,L){
  if(!S.look||S.pending||S.over||['prison','army'].includes(S.stage)||Math.random()>.035)return;
  const g=S.look.grade;
  if(g==='A'||g==='S'){const t=pick([['길을 걷는데 낯선 사람이 "혹시 모델 해 보실래요?"라며 명함을 건넸다. (행복 +6, 인맥 +2)',{happy:6,social:2}],['누군가 용기를 내 연락처를 물어봤다. 괜히 얼굴이 붉어졌다. (행복 +5)',{happy:5}],['사진 한 장을 올렸는데 좋아요가 줄줄이 달렸다. (행복 +4, 인맥 +3)',{happy:4,social:3}]]);L('✨ '+t[0],'');applyFx(t[1])}
  else if(g==='C'){const t=pick([['거울을 보다 문득 외모에 자신이 없어졌다. 그런데 친구가 "너는 웃을 때 제일 좋아"라고 말해 줬다. (멘탈 -2, 행복 +2)',{mental:-2,happy:2}],['사진 찍는 일이 괜히 싫어졌다. 하지만 성격 좋다는 말이 오늘은 위로가 됐다. (멘탈 -2, 인맥 +1)',{mental:-2,social:1}],['외모보다 잘하는 걸로 승부하겠다고 마음먹고 하루를 알차게 보냈다. (스펙 +2, 멘탈 +2)',{spec:2,mental:2}]]);L('😅 '+t[0],'');applyFx(t[1])}
  else{const t=pick([['동네 카페에서 우연히 마주친 사람이 따뜻하게 웃어 주었다. (행복 +3)',{happy:3}],['새 옷을 입고 나갔더니 "오늘 좋아 보이네"라는 말을 들었다. (행복 +4)',{happy:4}]]);L('🙂 '+t[0],'');applyFx(t[1])}
}
/* 도감 */
DEX.push(
 {id:'looks1',cat:'특별한 순간',ico:'💉',name:'새로운 얼굴',rar:2,hint:'성형외과나 꾸준한 관리로 외모 등급을 올리기',desc:'거울 속 얼굴이 마음에 들게 달라졌다.',test:()=>(S.glowN||0)>0||(S.hist||[]).some(h=>/외모가 달라졌다/.test(h))},
 {id:'fit1',cat:'특별한 순간',ico:'🏋️',name:'운동으로 만든 몸',rar:2,hint:'꾸준한 운동으로 몸을 만들기',desc:'땀의 결과로 몸이 눈에 띄게 달라졌다.',test:()=>(S.hist||[]).some(h=>/운동으로 몸이 좋아졌다/.test(h))},
 {id:'looksA',cat:'특별한 순간',ico:'✨',name:'눈부신 외모',rar:3,hint:'외모 등급 A(잘생김·예쁨)가 되기',desc:'사람들이 한 번 더 돌아볼 만큼 눈부신 모습이 되었다.',test:()=>!!(S.look&&(S.look.grade==='A'||S.look.grade==='S'))}
);
W3_MAP.facelab={scene:'face_lab',pose:'idle'};
