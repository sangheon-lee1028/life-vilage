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
  const _inv=hookIn('invalid');_inv.wrap=function(a){if(a==='work'){return (S&&(S.stage==='job'||S.stage==='biz'))?null:'일하는 곳이 없어요.'}return _inv.apply(this,arguments)};
  /* 일에 집중한 달은 승진 근무 개월이 한 번 더 쌓인다 */
  const _rs=hookIn('routeStep');
  _rs.wrap=function(a,L){const r=_rs.apply(this,arguments);try{if(a==='work'&&S.stage==='job'&&S.job&&ROUTES[S.job.title]){const t=S.job.title,o=rtOf(t);rtSet(t,{m:(o.m||0)+1})}}catch(e){}return r};

  /* 일에 집중했는데 장면이 집으로 남았으면, 지금 승진 단계에 맞는 일터 장면을 고른다 */
  const _tk=hookIn('tick');_tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(S&&S.lastAct==='work'&&!S.pending&&!S.over&&S.stage==='job'&&S.job&&SL_BLAND.includes(slSceneOf(V.act))){
        const t=S.job.title,pool=(SL_WORK[t]||[]),scenes=W3D&&W3D.scenes?W3D.scenes():null,plan=(typeof SL_STAGE_PLAN!=='undefined'&&SL_STAGE_PLAN[t])||null;
        const stg=(ROUTES[t]?rtOf(t).lv:0)+1;
        let ok=pool.filter(x=>(!scenes||scenes[x]||true)&&(!plan||!plan[x]||plan[x].includes(stg)));if(!ok.length)ok=pool;
        if(ok.length){const pk=ok[Math.floor(Math.random()*ok.length)],key='wk:'+pk;if(!W3_MAP[key])W3_MAP[key]={scene:pk,pose:'idle'};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS}
      }
    }catch(e){}
    return r};

  const STN={grade:'학업',health:'체력',mental:'멘탈',social:'인맥',happy:'행복',spec:'스펙',money:'만원'};
  const fxText=a=>{const f=(ACT[a]&&ACT[a].fx)||{};return Object.entries(f).filter(([k,v])=>v&&STN[k]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,4).map(([k,v])=>k==='money'?`${v>0?'+':''}${v}만원`:`${STN[k]} ${v>0?'+':''}${v}`).join(' · ')};
  const DESC={work:'일터에서 실력과 돈을 쌓아요'};
  function options(){
    const out=[],has=a=>out.includes(a),okq=a=>!window.__qAllow||__qAllow(a);   // 칸이 남은 종류만(89e)
    if(!invalid('work')&&okq('work'))out.push('work');
    if(!invalid('groupstudy')&&okq('groupstudy')&&Math.random()<.6)out.push('groupstudy');
    for(let i=0;i<40&&out.length<3;i++){let a;try{a=freeChoice()}catch(e){a='rest'}if(a&&ACT[a]&&!has(a)&&!invalid(a)&&okq(a))out.push(a)}
    for(const a of ['rest','study','groupstudy','exercise','hangout','date','drink','work'])if(out.length<3&&!has(a)&&!invalid(a)&&okq(a))out.push(a);
    if((S.mental<30||S.health<30)&&!has('rest')&&!invalid('rest')&&okq('rest')&&out.length)out[out.length-1]='rest';
    return out.slice(0,3);
  }
  const st=document.createElement('style');st.textContent=`
#monthPick{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:12;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:calc(100vw - 16px)}
#monthPick h3{margin:0;padding:4px 14px;border-radius:99px;background:rgba(14,14,26,.82);color:#fff;font-size:14px}
#monthPick .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#monthPick .mc{width:150px;padding:10px 10px;border-radius:14px;border:2px solid rgba(255,255,255,.2);background:rgba(20,20,36,.9);color:#fff;cursor:pointer;text-align:center;transition:transform .12s,border-color .12s}
#monthPick .mc:hover{transform:translateY(-3px);border-color:#ffd23f}
#monthPick .mc .ic{font-size:30px;line-height:1.1}#monthPick .mc b{display:block;font-size:14px;margin:2px 0}#monthPick .mc span{display:block;font-size:11px;opacity:.85;line-height:1.35}
#monthPick .mc.work{border-color:rgba(122,224,138,.6)}
#monthPick .auto{padding:4px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.25);background:rgba(14,14,26,.7);color:#fff;font-size:12px;cursor:pointer}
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
    let dateStep=false;
    {const f=window.__qStep?window.__qStep():null;if(f){if(f.ev)return Promise.resolve(null);if(f.act){window.__stepAct=f.act;dateStep=f.act==='date'&&canMarry()&&!window.__noMonthPick;if(!dateStep){if(window.__mixToast&&!window.__noMonthPick)__mixToast(f.act);return null}}}}
    if(!S||S.over||S.pending||window.__noMonthPick)return null;
    if(window.__skipPickOnce){window.__skipPickOnce=false;return null}   // 방금 선택창에 답했다: 바로 다음 활동 장면으로(89b)
    const opts=dateStep?[]:options();if(!dateStep&&!opts.length)return null;
    return new Promise(res=>{
      if(el)el.remove();el=document.createElement('div');el.id='monthPick';
      const card=(a,ic,n,d,cls)=>`<button class="mc${cls||''}" data-a="${a}"><div class="ic">${ic}</div><b>${n}</b><span>${d}</span></button>`;
      /* 연애 안의 두 번째 선택 */
      const dateMenu=()=>{el.innerHTML=`<h3>💞 연애 · 무엇을 할까?</h3><div class="row">${card('date','💑','데이트한다',fxText('date'))}${card('talk','💍','결혼 이야기를 꺼낸다','결혼할지 함께 정해요')}</div>`};
      el.innerHTML=`<h3>📅 ${typeof dateLabel==='function'?dateLabel():''} · 이번에는 무엇을 할까?</h3><div class="row">${opts.map(a=>`<button class="mc${a==='work'?' work':''}" data-a="${a}"><div class="ic">${ACT[a].i}</div><b>${ACT[a].n}</b><span>${DESC[a]?DESC[a]+'<br>':''}${fxText(a)}</span></button>`).join('')}</div><button class="auto" data-a="">🎲 알아서 (주인공 마음대로)</button>`;
      if(dateStep)dateMenu();
      /* 장면이 시작되고 5초 동안은 장면만 보여 준다. 카드는 그 뒤에 뜬다 */
      const wait=Math.max(0,Math.min(window.__pickDelayMs,(V.start||0)+window.__pickDelayMs-performance.now()));
      const me=el;if(wait>0){me.style.display='none';setTimeout(()=>{if(el===me)me.style.display=''},wait)}
      document.body.appendChild(el);
      el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a||null;
        if(a==='date'&&!el.querySelector('[data-a="talk"]')&&canMarry()){dateMenu();return}
        el.remove();el=null;
        if(a==='talk'){window.__stepAct=null;S.qEvOnly=true;S.pending='sl_marry';V.act='proposal';V.start=performance.now();V.until=V.start+120000;V.queue=[];try{render()}catch(x){}res(null);return}
        window.__stepAct=a;res(a)};
      /* 멈춤을 누르거나 다른 창이 끼어들면 닫힌다 */
      const watch=setInterval(()=>{if(!el){clearInterval(watch);return}if(!window.__auto||(S&&S.pending)||(S&&S.over)){clearInterval(watch);if(el){el.remove();el=null}res(null)}},300);
    });
  };
})();
