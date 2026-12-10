/* ===== 📦 재능별 게임 코드 따로 불러오기 (인생 마을 전용) =====
 * 직업 루트·사건 코드 가운데 특정 재능에서만 쓰는 것은 본 파일에서 빼서 routes/<묶음>.js 로 따로 둔다(build.py · tools/route_modules.json).
 * - 새 인생이 시작되어 재능이 정해지면, 그 재능의 묶음만 불러온다(취업은 한참 뒤라 넉넉하다).
 * - 이어하기·이직처럼 재능이나 직업이 바뀌면 그 순간 필요한 묶음을 불러온다.
 * - 도감은 모든 직업 칸을 보여 줘야 하므로, 도감을 열 때는 전부 불러온 뒤 연다.
 * - 불러오는 동안에는 자동 진행이 잠깐 기다린다(90-init __routeBusy).
 * 신의 관전(index.html)에는 __ROUTE_MODS 가 없으므로 이 파일은 아무것도 하지 않는다(코드가 이미 다 들어 있음). */
(function(){
  if(typeof __ROUTE_MODS==='undefined')return;
  const MODS=__ROUTE_MODS,loading={},failed={};
  const done=()=>(window.__routeDone=window.__routeDone||{});
  function load(id){
    if(done()[id])return Promise.resolve(true);
    if(loading[id])return loading[id];
    /* 게시본의 글자 덩어리는 게임 본체 뒤에 있다: 아직 다 안 받았으면 받은 다음에 */
    if(window.__inlineMod&&document.readyState==='loading')return loading[id]=new Promise(res=>document.addEventListener('DOMContentLoaded',()=>{delete loading[id];load(id).then(res)},{once:true}));
    if(window.__inlineMod&&__inlineMod('routes/'+id+'.js'))return Promise.resolve(!!done()[id]);   // 게시본: 페이지 안에 든 것
    return loading[id]=new Promise(res=>{
      const s=document.createElement('script');s.async=false;s.src=`routes/${id}.js?v=${MODS[id].v}`;
      s.onload=()=>{delete loading[id];res(!!done()[id])};
      s.onerror=()=>{delete loading[id];failed[id]=1;console.warn('[routes] 불러오지 못함:',id);res(false)};
      document.head.appendChild(s);
    });
  }
  /* 지금 상태에 필요한 묶음: 재능이 같거나, 지금 가진 직업이 그 묶음의 직업이면 */
  function need(){
    if(typeof S==='undefined'||!S)return[];
    const tal=S.talent,job=S.job&&S.job.title,out=[];
    for(const id in MODS){const m=MODS[id];if((tal&&m.tal.includes(tal))||(job&&m.jobs.includes(job))||(m.flags||[]).some(f=>S[f]))out.push(id)}
    return out;
  }
  /* 불러온 뒤 (처음 시작할 때 한 번만 하던 일을 새로 생긴 것에 다시 한다):
   새 직업의 명성 이야기(64b fameMore) → 새 직업 이벤트 장면 자동 생성(74y evAutoMore) → 미뤄 둔 장면 고치기(74 evoRetry) → 이벤트와 장면 잇기(74z) → 마을에서 뺀 도감 칸 지우기(94 dexPrune) → 직업 그림 id(85) → 다시 그리기 */
  function afterLoad(){try{if(typeof nxRetry==='function')nxRetry();if(typeof nx3Retry==='function')nx3Retry()}catch(e){console.warn('[routes] 후속 이야기',e)}try{if(typeof fameMore==='function')fameMore()}catch(e){console.warn('[routes] 명성 이야기',e)}try{if(typeof evAutoMore==='function')evAutoMore();if(typeof evoRetry==='function')evoRetry();if(window.evResolveMore)window.evResolveMore()}catch(e){console.warn('[routes] 장면 잇기',e)}try{if(typeof dexPrune==='function')dexPrune()}catch(e){}try{if(typeof bindJobImages==='function')bindJobImages()}catch(e){}try{render()}catch(e){}}
  let busy=0;
  window.routeEnsure=function(ids){
    const todo=(ids||need()).filter(id=>MODS[id]&&!done()[id]&&!failed[id]);
    if(!todo.length)return Promise.resolve();
    busy++;
    return Promise.all(todo.map(load)).then(()=>{busy--;afterLoad()},()=>{busy--});
  };
  window.routeLoadAll=()=>window.routeEnsure(Object.keys(MODS));
  window.__routeBusy=()=>busy>0;
  window.__routeStat=()=>({mods:Object.keys(MODS),loaded:Object.keys(done()),busy});
  /* 새 인생: 97-talent 가 재능을 정한 뒤(이 파일이 그 뒤에 감싼다) */
  const _nl=hookIn('newLife');_nl.wrap=function(){const r=_nl.apply(this,arguments);try{routeEnsure()}catch(e){}return r};
  /* 매달: 재능·직업이 바뀌었으면 */
  let key='';
  const _tk=hookIn('tick');_tk.wrap=function(){const r=_tk.apply(this,arguments);try{const k=(S.talent||'')+'|'+((S.job&&S.job.title)||'')+'|'+(S.gang?1:0)+(S.cult?1:0)+(S.lead?1:0);if(k!==key){key=k;routeEnsure()}}catch(e){}return r};
  /* 도감: 모든 묶음을 불러온 뒤 연다 */
  if(typeof dexOpen==='function'){
    const _d=hookIn('dexOpen');
    _d.wrap=function(){const t=this,a=arguments;routeLoadAll().then(()=>_d.apply(t,a))};
    setTimeout(()=>{const b=document.getElementById('bDex');if(b)b.onclick=dexOpen},0);
  }
  /* 페이지를 열었을 때(이어하기) */
  setTimeout(()=>{try{routeEnsure()}catch(e){}},0);
})();
