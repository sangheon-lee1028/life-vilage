/* ===== 📅 이번 달 무엇을 할까? (인생 마을 전용) =====
 * 지켜보기만 하지 않도록, 자동 진행이 한 걸음 나아가기 전에 카드 3장 중 하나를 고른다.
 *  · 카드는 그 시기에 할 수 있는 행동 중에서 뽑는다(주인공 성격·상황 가중치 = freeChoice).
 *  · 직장·사업 중이면 '💼 일에 집중' 카드가 항상 나온다: 일터 장면 + 승진 숙련도(근무 개월)가 두 배로 쌓인다.
 *  · 🎲 알아서: 주인공 마음대로(예전처럼).
 *  고른 행동은 이번 걸음의 모든 달에 적용된다(90-init.js autoPlay 가 window.__stepAct 를 쓴다). */
(function(){
  /* 일에 집중: 화면에서는 '집(평범한 장면)'으로 잡혀서 일터 장면 고르기(77-work-scenes)가 일터로 바꿔 준다 */
  ACT.work={n:'일에 집중',i:'💼',fx:{spec:3,money:40,mental:-2,happy:-1}};
  NARR.work=n=>{const t=(S&&S.job&&S.job.title)||'일';return pick([`${eun(n)} ${t} 일에 온 힘을 쏟았다. 야근도 마다하지 않았다.`,`${ga(n)} 이번에는 일에만 집중했다. 선배가 "요즘 달라졌네" 하고 웃었다.`,`${eun(n)} 맡은 일을 끝까지 파고들었다. 실력이 한 뼘 자랐다.`])};
  try{W3_MAP.work={scene:'home',pose:'idle'}}catch(e){}
  invalidRule('일터-없음',function(a){if(a==='work'){return (S&&S.stage==='job')?null:'일하는 곳이 없어요.'}},false,['work']);
  /* 일에 집중한 달은 승진 근무 개월이 한 번 더 쌓인다 */
  hookPost('routeStep','month-pick-2',function(a,L){try{if(a==='work'&&S.stage==='job'&&S.job&&ROUTES[S.job.title]){const t=S.job.title,o=rtOf(t);rtSet(t,{m:(o.m||0)+1})}}catch(e){}});

  /* 일에 집중했는데 장면이 집으로 남았으면, 지금 승진 단계에 맞는 일터 장면을 고른다 */
  tickStep('month-pick',function(){
    try{
      if(S&&S.lastAct==='work'&&!S.pending&&!S.over&&S.stage==='job'&&S.job&&SL_BLAND.includes(slSceneOf(V.act))){
        const t=S.job.title,pool=(SL_WORK[t]||[]),scenes=W3D&&W3D.scenes?W3D.scenes():null,plan=(typeof SL_STAGE_PLAN!=='undefined'&&SL_STAGE_PLAN[t])||null;
        const stg=(ROUTES[t]?rtOf(t).lv:0)+1;
        let ok=pool.filter(x=>(!scenes||scenes[x]||true)&&(!plan||!plan[x]||plan[x].includes(stg)));if(!ok.length)ok=pool;
        if(ok.length){const pk=ok[Math.floor(Math.random()*ok.length)],key='wk:'+pk;if(!W3_MAP[key])W3_MAP[key]={scene:pk,pose:'idle'};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS}
      }
    }catch(e){}
    });

  /* 🪖 군 복무 중에는 군대 카드·군대 장면·군대 이야기만 */
  const MIL={
    mil_train:{n:'훈련',i:'🎖️',fx:{health:4,mental:-2,spec:1},sc:['armyfield','mil_range','mil_trench','army_run'],t:['땡볕 아래에서 온종일 훈련을 받았다. 군화 속이 땀으로 흥건했다.','사격 훈련에서 표적 한가운데를 맞혔다. 조교가 고개를 끄덕였다.']},
    mil_pt:{n:'체력단련',i:'🏃',fx:{health:5,happy:1},sc:['mil_pt','army_run'],t:['동기들과 연병장을 돌았다. 마지막 바퀴는 서로 등을 밀어 주며 뛰었다.','팔굽혀펴기 개수가 부쩍 늘었다.']},
    mil_guard:{n:'경계근무',i:'🌙',fx:{mental:-2,social:2,spec:1},sc:['nco_night_guard'],t:['새벽 경계근무를 섰다. 선임과 별을 보며 사회 이야기를 나눴다.','졸음을 쫓아 가며 초소를 지켰다. 멀리서 고라니가 울었다.']},
    mil_gun:{n:'총기 손질',i:'🧰',fx:{spec:2,mental:1},sc:['nco_rifle_clean'],t:['생활관에 둘러앉아 총기를 닦았다. 먼지 한 톨 없어야 검사를 통과한다.']},
    mil_study:{n:'연등(자기계발)',i:'📚',fx:{grade:3,spec:2,mental:-1},sc:['barracks'],t:['취침 점호 뒤 연등 시간에 자격증 책을 폈다. 전역하면 쓸 데가 있을 것이다.']},
    mil_rest:{n:'개인정비',i:'🪖',fx:{mental:6,happy:4,health:2},sc:['barracks'],t:['개인정비 시간에 편지를 읽었다. 몇 번이고 다시 읽었다.','PX에서 사 온 냉동만두를 동기들과 나눠 먹었다.']}};
  for(const [k,m] of Object.entries(MIL)){
    ACT[k]={n:m.n,i:m.i,fx:m.fx};NARR[k]=n=>`${ga(n)} ${pick(m.t)}`;
    try{W3_MAP[k]={scene:m.sc[0],pose:slPoseOf(m.sc[0])}}catch(e){}}
  invalidRule('군대-카드',function(a){if(MIL[a])return S&&S.stage==='army'?null:'군대에 있을 때만 할 수 있어요.'},false,a=>!!MIL[a]);
  const milOpts=()=>Object.keys(MIL).map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);
  /* 군 복무 중 민간 이야기는 나오지 않게: 선택창은 군대·시대·사건 것만, 우연한 일은 군대 것만 */
  const MIL_EV=/^(army$|sl_bbq|sl_army|sf_|era_|gg_|police|trial|rt_off)/;
  tickStep('army-life',function(){
    try{
      if(!S||S.over||S.stage!=='army')return;
      for(const key of ['pending','heldEv'])if(S[key]&&!MIL_EV.test(String(S[key]))){S[key]=null;if(key==='heldEv')S.heldAt=0}
      const m=MIL[S.lastAct];
      if(m&&!S.pending){const sc=m.sc[Math.floor(Math.random()*m.sc.length)],key='wk:'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:slPoseOf(sc)};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;V.queue=[]}
    }catch(e){console.warn('army-life',e)}
  });
  for(const e of EVENTS){const o=e.ok;if(!o)continue;const mil=/(^|[^!\w])arm\(/.test(String(o));e.ok=function(s){return (s.stage!=='army'||mil)&&o.apply(this,arguments)}}

  const STN={grade:'학업',health:'체력',mental:'멘탈',social:'인맥',happy:'행복',spec:'스펙',money:'만원'};
  const fxText=a=>{const f=(ACT[a]&&ACT[a].fx)||{};return Object.entries(f).filter(([k,v])=>v&&STN[k]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,4).map(([k,v])=>k==='money'?`${v>0?'+':''}${v}만원`:`${STN[k]} ${v>0?'+':''}${v}`).join(' · ')};
  const DESC={work:'일터에서 실력과 돈을 쌓아요'};
  /* 여행·쇼핑·공연은 스무 살부터 */
  const grown=()=>S.year-2000>=20;
  invalidRule('여가-나이',function(a){if(['travel','shop','concert'].includes(a)&&S&&!grown())return '스무 살부터 할 수 있어요.'});
  function options(){
    const out=[],has=a=>out.includes(a),okq=a=>!window.__qAllow||__qAllow(a);   // 칸이 남은 종류만(89e)
    if(!invalid('work')&&okq('work'))out.push('work');
    if(!invalid('groupstudy')&&okq('groupstudy')&&Math.random()<.6)out.push('groupstudy');
    /* 중·고등학생은 취미·게임, 스무 살부터는 여행·공연 카드가 가끔 낀다. 쇼핑은 드물게 */
    const extra=(list,p)=>{const c=list.filter(a=>ACT[a]&&!has(a)&&!invalid(a)&&(grown()||okq(a)));if(c.length&&out.length<3&&Math.random()<p)out.push(c[Math.floor(Math.random()*c.length)])};
    if(['middle','high'].includes(S.stage))extra(['hobby','game'],.7);
    if(S.year-2000>=16)extra(['salon','looks'],.1);   /* 미용실·외모 가꾸기 */
    if(grown()){extra(['travel','concert'],.3);extra(['shop'],.08)}   /* 장면 칸과 상관없이 가끔(89e 에서 추가 장면으로 센다) */
    for(let i=0;i<40&&out.length<3;i++){let a;try{a=freeChoice()}catch(e){a='rest'}if(a==='shop')continue;if(a&&ACT[a]&&!has(a)&&!invalid(a)&&okq(a))out.push(a)}
    for(const a of ['rest','study','groupstudy','exercise','hangout','date','work'])if(out.length<3&&!has(a)&&!invalid(a)&&okq(a))out.push(a);
    if((S.mental<30||S.health<30)&&!has('rest')&&!invalid('rest')&&okq('rest')&&out.length)out[out.length-1]='rest';
    return out.slice(0,3);
  }
  const st=document.createElement('style');st.textContent=`
#monthPick{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:12;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:calc(100vw - 16px)}
#monthPick h3{margin:0;padding:6px 18px;border-radius:12px;background:var(--glass);color:#ffd447;font:400 21px 'Do Hyeon','Noto Sans KR',sans-serif}
#monthPick .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#monthPick .mc{width:164px;padding:16px 12px;border-radius:12px;border:1px solid var(--line);background:var(--glass);color:#f7f3ea;cursor:pointer;text-align:center}
#monthPick .mc:hover,#monthPick .mc:focus-visible{border-color:#ffd447;background:rgba(48,41,30,.86)}
#monthPick .mc .ic{display:none}#monthPick .mc b{display:block;font:400 21px 'Do Hyeon','Noto Sans KR',sans-serif;margin:0 0 8px}#monthPick .mc span{display:block;font-size:12.5px;line-height:1.6;color:#cfc8b8}
#monthPick .mc.sm{width:136px;padding:10px 8px}#monthPick .mc.sm b{font-size:17px;margin-bottom:4px}
#monthPick .row{max-width:min(720px,calc(100vw - 16px))}
#monthPick .mc.work{border-color:#ffd447}#monthPick .mc.work b{color:#ffd447}
#monthPick .auto{padding:6px 14px;border-radius:10px;border:0;background:var(--glass);color:#f7f3ea;font-size:12px;cursor:pointer}
@media (max-height:700px){#monthPick{bottom:84px;gap:5px}#monthPick .mc.sm{width:118px;padding:5px 6px}#monthPick .mc.sm .ic{font-size:18px}#monthPick .mc.sm b{font-size:13px;margin:0}#monthPick .mc.sm span{font-size:10px;line-height:1.25}}
  #monthPick{max-height:calc(100vh - 150px);overflow-y:auto;padding:4px 6px}
@media (max-width:560px){#monthPick{bottom:110px}#monthPick .mc{width:104px;padding:8px 6px}#monthPick .mc .ic{font-size:24px}}`;
  document.head.appendChild(st);
  let el=null;
  /* 💍 연애 안으로 한 단계 더: 20살부터 연인이 있으면 '데이트' 대신 결혼 이야기를 꺼낼 수 있다 */
  const canMarry=()=>!!(S.partner&&!S.noMarry&&!(S.marryT>0)&&S.slFaith!=='monk'&&!invalid('marry'));
  window.__pickDelayMs=5000;
  /* 고른 활동은 5초 보여 주고 다음 선택지 */
  const _cfg=window.__sceneCfg;if(_cfg)window.__sceneCfg=function(){const c=_cfg.apply(this,arguments);return c&&{...c,wait:window.__pickDelayMs}};
  /* 자동 진행이 다음 걸음 전에 부른다. 고를 때까지 기다리는 Promise를 돌려준다 */
  window.__beforeStep=function(){
    /* 단계별 장면 개수(89e-scene-quota.js): 꼭 채워야 할 칸이면 카드 대신 그 장면이 잡힌다 */
    /* 클릭 한 번에 장면 하나: 꼭 채울 행동·이벤트가 있어도 카드를 먼저 눌러야 넘어간다 */
    let dateStep=false,forced=null;
    {const f=window.__qStep?window.__qStep():null;if(f){
      if(f.ev){if(window.__noMonthPick)return Promise.resolve(null);
        if(S.heldEv){S.nextForced=S.heldEv;S.heldEv=null;S.heldAt=0;S.qEvOnly=false}}   // 고른 행동 장면을 먼저 보고, 그 뒤에 이 이벤트(90-init.js)
      else if(f.act){window.__stepAct=f.act;dateStep=f.act==='date'&&canMarry()&&!window.__noMonthPick;forced=dateStep?null:f.act}}}
    if(!S||S.over||S.pending||window.__noMonthPick)return null;
    const mil=S.stage==='army';if(mil){dateStep=false;forced=null;window.__stepAct=null}
    let opts=mil?milOpts():dateStep?[]:forced?[forced]:options();if(!dateStep&&!opts.length)opts=['rest'];
    return new Promise(res=>{
      if(el)el.remove();el=document.createElement('div');el.id='monthPick';
      const card=(a,ic,n,d,cls)=>`<button class="mc${cls||''}" data-a="${a}"><div class="ic">${ic}</div><b>${n}</b><span>${d}</span></button>`;
      /* 연애 안의 두 번째 선택 */
      /* 두 번째 선택: 운동·친구·알바·연애는 무엇을 할지 고른다(공부·일에 집중은 바로 진행) */
      const SUB={looks:'💉 어떻게 가꿀까?',exercise:'🏃 어떤 운동을 할까?',hangout:'🍻 친구들과 뭘 할까?',parttime:'💼 무슨 알바를 할까?',hobby:'🎨 어떤 취미를 할까?',game:'🎮 어떤 게임을 할까?',shop:'🛍️ 무엇을 살까?',concert:'🎤 어떤 공연을 볼까?',travel:'✈️ 어디로 여행 갈까?',love:'💞 연애 · 무엇을 할까?',date:'💑 어디서 데이트할까?'};
      const LOVE=['date','confess','blind','gwating','family','familyplan'];
      let subItems=[];
      const open_=m=>{const ok=o=>!(o.lock&&o.lock(S));subItems=[];
        const add=(ic,n,d,v)=>subItems.push({ic,n,d,v});
        const fromDetail=a=>{for(const o of DETAIL[a].opts()){if(!ok(o))continue;const ic=o.label.split(' ')[0],n=o.label.slice(ic.length+1);
          add(ic,n,o.desc||'',o.act?{act:o.actId||o.id,det:o.detail||null,once:!['amuse','pool'].includes(o.actId||o.id)}:{act:a,det:o.id,sport:a==='exercise'?o.id:null,dest:a==='travel'?o.id:null,once:a==='looks'})}};
        try{
          if(m==='love'){
            if(S.partner&&!invalid('date'))add('💑','데이트한다','어디서 만날지 골라요',{next:'date'});
            if(canMarry())add('💍','결혼 이야기를 꺼낸다','결혼할지 함께 정해요',{talk:1});
            if(S.married){fromDetail('plan');if(!invalid('family'))add('👨‍👩‍👧','가족과 보내기',fxText('family'),{act:'family'})}
            else for(const o of DETAIL.love.opts())if(ok(o)){const ic=o.label.split(' ')[0];add(ic,o.label.slice(ic.length+1),o.desc||'',{act:o.id,once:true})}
          }else fromDetail(m);
        }catch(e){console.warn('sub-menu',m,e)}
        if(!subItems.length)return false;
        el.innerHTML=`<h3>${SUB[m]}</h3><div class="row">${subItems.map((o,i)=>`<button class="mc sm" data-s="${i}"><div class="ic">${o.ic}</div><b>${o.n}</b><span>${o.d}</span></button>`).join('')}</div><button class="auto" data-back="1">← 뒤로</button>`;
        return true};
      const dateMenu=()=>open_('love');
      el.innerHTML=`<h3>📅 ${typeof dateLabel==='function'?dateLabel():''} · 이번에는 무엇을 할까?</h3><div class="row">${opts.map(a=>`<button class="mc${a==='work'?' work':''}" data-a="${a}"><div class="ic">${ACT[a].i}</div><b>${ACT[a].n}</b><span>${DESC[a]?DESC[a]+'<br>':''}${fxText(a)}</span></button>`).join('')}</div>${forced||mil?'':'<button class="auto" data-a="">🎲 알아서 (주인공 마음대로)</button>'}`;
      const mainHTML=el.innerHTML;
      if(dateStep)dateMenu();
      /* 장면이 시작되고 5초 동안은 장면만 보여 준다. 카드는 그 뒤에 뜬다 */
      const wait=Math.max(0,Math.min(window.__pickDelayMs,(V.start||0)+window.__pickDelayMs-performance.now()));
      const me=el;if(wait>0){me.style.display='none';setTimeout(()=>{if(el===me)me.style.display=''},wait)}
      document.body.appendChild(el);
      el.onclick=e=>{const b=e.target.closest('button');if(!b)return;
        window.__stepDetail=null;window.__stepOnce=false;
        if(b.dataset.back){if(dateStep){open_('love')}else el.innerHTML=mainHTML;return}
        if(b.dataset.s!==undefined){const v=subItems[+b.dataset.s].v;
          if(v.next){open_(v.next);return}
          el.remove();el=null;
          if(v.talk){window.__stepAct=null;S.qEvOnly=true;S.heldEv='sl_marry';S.heldAt=0;res(null);return}
          window.__stepAct=v.act;window.__stepOnce=!!v.once;
          window.__stepDetail=v.det?{a:v.act,id:v.det,sport:v.sport||null,dest:v.dest||null}:null;res(v.act);return}
        const a=b.dataset.a||null;
        if(a&&LOVE.includes(a)&&mil!==true&&open_('love'))return;
        if(a&&SUB[a]&&!mil&&open_(a))return;
        el.remove();el=null;
        if(a==='salon')window.__stepOnce=true;   // 미용실은 한 번만 간다
        window.__stepAct=a;res(a)};
      /* 멈춤을 누르거나 다른 창이 끼어들면 닫힌다 */
      const watch=setInterval(()=>{if(!el){clearInterval(watch);return}if(!window.__auto||(S&&S.pending)||(S&&S.over)){clearInterval(watch);if(el){el.remove();el=null}res(null)}},300);
    });
  };
})();
