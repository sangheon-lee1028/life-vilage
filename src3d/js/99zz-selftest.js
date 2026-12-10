/* ===== 🩺 자동 점검 (인생 마을 전용) — 주소 뒤에 ?selftest=1 =====
 * 코드를 고친 뒤 한 번 열어 보면, 게임이 망가진 곳이 없는지 한꺼번에 확인한다.
 *  1) 부팅: 페이지를 여는 동안 난 오류
 *  2) 재능별 묶음: 모두 불러와지는지 (routes/*.js)
 *  3) 데이터 연결: 선택창마다 고르면 실행할 코드가 있는지, 직업 이야기·승진 이야기·명성 이야기·진로 길이 실제로 있는지
 *  4) 인생 한 판씩: 재능마다 새 인생을 처음부터 끝까지 (선택은 무작위로 실제로 고른다)
 *  5) 직업마다 60달: 모든 재능의 모든 직업을 직접 시켜 보며 그 직업 이벤트를 고른다
 *  6) 장면 개수 제한(89e)에 늘 막혀 한 번도 못 나오는 이벤트
 *  7) 저장 데이터: 저장했다 불러와도 그대로인지, 망가진 판을 고칠 수 있는지 (03b-save-safety.js)
 *  8) 적용되지 않은 설정: 없는 장면·선택창을 가리키는 설정, 대상을 못 찾은 덮어쓰기, id 가 겹쳐 빠진 진로, 아무도 못 갖는 직업의 남은 설정
 * 저장된 판은 점검 전에 따로 보관했다가 끝나면 되돌린다. 결과는 화면과 window.__selftest 에 남는다. */
(function(){
  if(!/[?&]selftest\b/.test(location.search)&&!/^#selftest\b/.test(location.hash))return;   // 올려 둔 Artifact 에서는 링크 끝에 #selftest
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const R={startedAt:new Date().toISOString(),sections:[]};window.__selftest=R;
  /* ---- 화면 ---- */
  const box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:99999;background:#0e1118;color:#e8eaf0;font:14px/1.55 "Malgun Gothic",system-ui,sans-serif;overflow:auto;padding:20px max(16px,env(safe-area-inset-left))';
  box.innerHTML='<h2 style="margin:0 0 6px;font-size:20px">🩺 인생 마을 자동 점검</h2><div id="stProg" style="color:#9aa3b5;margin-bottom:12px">준비 중…</div><div id="stOut"></div>';
  const prog=t=>{const e=box.querySelector('#stProg');if(e)e.textContent=t};
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
  function show(sec){
    R.sections.push(sec);
    const ok=!sec.errors.length,warn=sec.warnings&&sec.warnings.length;
    const d=document.createElement('div');d.style.cssText='background:#171b25;border:1px solid #262c3a;border-radius:10px;padding:10px 14px;margin:0 0 10px';
    d.innerHTML=`<b>${ok?(warn?'🟡':'✅'):'❌'} ${esc(sec.title)}</b> <span style="color:#9aa3b5">${esc(sec.summary||'')}</span>`+
      (sec.errors.length?`<ul style="margin:6px 0 0;padding-left:18px;color:#ff9a9a">${sec.errors.slice(0,30).map(x=>`<li>${esc(x)}</li>`).join('')}${sec.errors.length>30?`<li>…외 ${sec.errors.length-30}개</li>`:''}</ul>`:'')+
      (warn?`<ul style="margin:6px 0 0;padding-left:18px;color:#ffd27a">${sec.warnings.slice(0,15).map(x=>`<li>${esc(x)}</li>`).join('')}${sec.warnings.length>15?`<li>…외 ${sec.warnings.length-15}개</li>`:''}</ul>`:'')+
      (sec.table?`<div style="overflow-x:auto;margin-top:6px"><table style="border-collapse:collapse;font-size:12.5px">${sec.table.map((r,i)=>`<tr>${r.map(c=>`<${i?'td':'th'} style="border:1px solid #2a3040;padding:3px 8px;text-align:left;white-space:nowrap">${esc(c)}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</table></div>`:'');
    box.querySelector('#stOut').appendChild(d);
  }
  /* ---- 점검하는 동안 화면 그리기·저장·엔딩 창은 멈춘다 (저장된 판을 건드리지 않게) ---- */
  let backup=null;
  const stub={};
  function quiet(on){
    for(const n of ['render','save','endLife','finish']){
      if(on){stub[n]=window[n];try{window.eval(`${n}=function(){${n==='endLife'||n==='finish'?'if(S)S.over=true;':''}}`)}catch(e){}}
      else if(stub[n]){try{window.__stRestore=stub[n];window.eval(`${n}=window.__stRestore`)}catch(e){}}
    }
  }
  const optsSafe=c=>{try{return optsOf(c)||[]}catch(e){return null}};
  /* 지금 떠 있는 선택창에서 하나를 무작위로 고른다. 문제가 있으면 문자열로 알려 준다 */
  function choose(){
    const id=S.pending,c=CH[id];
    if(!c){S.pending=null;return '선택창이 없음: '+id}
    const os=optsSafe(c);if(!os){S.pending=null;return '선택지 목록 오류: '+id}
    const ok=os.map((o,i)=>[o,i]).filter(([o])=>{try{return !(o.lock&&o.lock(S))}catch(e){return false}});
    if(!ok.length){S.pending=null;return null}   // 모두 잠긴 선택창은 넘어간다(게임에서도 다른 길로 감)
    const [o,i]=ok[Math.floor(Math.random()*ok.length)];
    if(!APPLY[id]||typeof APPLY[id][o.id]!=='function'){S.pending=null;return `고르면 실행할 코드가 없음: ${id} → ${o.id}`}
    chooseOption(i);return null;
  }
  /* 달을 n 번 돌린다. 선택창이 뜨면 무작위로 고른다. 오류는 모아서 돌려준다 */
  const SEEN_TITLES=new Set();   // 점검하며 실제로 가져 본 직업 이름 (8번이 쓴다)
  async function run(n,ctx){
    const errs=[],seen=new Set(),ids=new Set();let picks=0,same=0;
    for(let m=0;m<n&&!S.over;m++){
      try{
        let guard=0;
        while(S.pending&&!S.over&&guard++<6){const p=S.pending;ids.add(p);const e=choose();picks++;if(e&&!seen.has(e)){seen.add(e);errs.push(e)}
          if(S.pending===p){same++;if(same>8){errs.push('같은 선택창이 계속 다시 뜸: '+p);S.pending=null;same=0}}else same=0}
        tick();if(S.job&&S.job.title)SEEN_TITLES.add(S.job.title);
      }catch(e){const k=String(e&&e.message||e).slice(0,140)+(S.pending?' (선택창 '+S.pending+')':'');if(!seen.has(k)){seen.add(k);errs.push(`${ctx} ${S.year}년 ${S.stage}: ${k}`)}}
      if(m%40===39)await sleep(0);
    }
    return {errs,picks,ids};
  }
  async function main(){
    await sleep(2500);   // 부팅이 끝날 때까지
    try{backup=localStorage.getItem('god_life_v1')}catch(e){}
    window.__auto=false;quiet(true);
    /* 1) 부팅 */
    show({title:'1. 페이지 열기',summary:(window.__bootErrs||[]).length?'':'오류 없음',errors:(window.__bootErrs||[]).map(String)});
    /* 2) 재능별 묶음 */
    prog('재능별 묶음 불러오는 중…');
    let modErr=[];
    if(window.routeLoadAll){try{await window.routeLoadAll()}catch(e){modErr.push(String(e))}
      const st=window.__routeStat();for(const m of st.mods)if(!st.loaded.includes(m))modErr.push(`routes/${m}.js 를 불러오지 못함`);
      /* 함수 덧씌우기(00a-hooks.js): 모든 묶음을 불러온 뒤에도 원래 파일 순서대로 쌓였는지, 옛날 방식으로 덮어쓴 곳은 없는지 */
      if(window.__hookStray){const st2=__hookStray().filter(k=>!(k in stub));/* 점검 중 잠시 멈춰 둔 render·finish 는 빼고 */for(const k of st2)modErr.push(`${k}: hookIn 을 거치지 않고 덮어썼어요 (const _x=hookIn('${k}'); _x.wrap=function… 로 바꿔 주세요)`)}
      show({title:'2. 재능별 묶음',summary:`${st.loaded.length}/${st.mods.length}개 불러옴`+(window.__hooks?` · 덧씌운 함수 ${Object.keys(__hooks()).length}개`:''),errors:modErr});
    }else show({title:'2. 재능별 묶음',summary:'묶음 없음(한 파일 판)',errors:[]});
    /* 3) 데이터 연결 */
    prog('데이터 연결 확인 중…');
    {const errs=[],warns=[];
      if(typeof S==='undefined'||!S)newLife();
      /* 가게·조직처럼 그 상황이 돼야만 선택지가 생기는 창은, 그 상황을 하나씩 만들어 보고 선택지를 모은다 */
      const base0=JSON.stringify(S);
      const SITU=[
        ...(typeof SHOPS!=='undefined'?Object.keys(SHOPS).map(k=>s=>{s.bizPick=k}):[]),
        ...(typeof GANG_T!=='undefined'?GANG_T.map((_,t)=>s=>{s.gang=Object.assign({rep:50,heat:20,turf:2},s.gang||{},{tier:t})}):[])];
      function optsAny(c){const r=optsSafe(c);if(r)return r;const seen=new Map();
        for(const f of SITU){S=JSON.parse(base0);try{f(S);for(const o of (optsOf(c)||[]))if(o&&o.id&&!seen.has(o.id))seen.set(o.id,o)}catch(e){}}
        S=JSON.parse(base0);return seen.size?[...seen.values()]:null}
      let nCh=0;for(const id of Object.keys(CH)){const c=CH[id];nCh++;const os=optsAny(c);if(os===null){warns.push(`선택지 목록을 만들 수 없음: ${id}`);continue}
        for(const o of os){if(!o||!o.id)continue;if(!APPLY[id]||typeof APPLY[id][o.id]!=='function')errs.push(`고르면 실행할 코드가 없음: ${id} → ${o.id} (${c.title||''})`)}}
      for(const [t,l] of Object.entries(JSTORY))for(const q of l)if(!CH[q.id])errs.push(`직업 이야기가 없음: ${t} → ${q.id}`);
      for(const [t,l] of Object.entries(RTID))(l||[]).forEach(id=>{if(id&&!CH[id])errs.push(`승진 이야기가 없음: ${t} → ${id}`)});
      for(const [t,l] of Object.entries(FAME_ID))(l||[]).forEach(id=>{if(!CH[id])errs.push(`명성 이야기가 없음: ${t} → ${id}`)});
      if(typeof CP_JOBS!=='undefined')for(const [tal,d] of Object.entries(CP_JOBS))for(const j of d.list){const p=cpFind(j[2]);if(!p)errs.push(`꿈의 길이 없음: ${tal} → ${j[0]} (${j[2]})`);else if(!APPLY.career||typeof APPLY.career[p.id]!=='function')errs.push(`꿈의 길을 고를 수 없음: ${j[0]}`)}
      if(typeof EVMISS!=='undefined'&&EVMISS.length)warns.push(...EVMISS.map(x=>'이벤트 장면을 잇지 못함: '+x));
      show({title:'3. 데이터 연결',summary:`선택창 ${nCh}개 · 직업 ${Object.keys(JSTORY).length}개`,errors:errs,warnings:warns});
    }
    /* 4) 재능마다 인생 한 판 */
    {const table=[['재능','결과','나이','마지막 단계','직업','고른 횟수','오류']],errs=[];
      for(const t of TALENTS){
        prog(`인생 한 판: ${t.ico} ${t.field}…`);
        newLife();S.talent=t.id;try{if(window.routeEnsure)await window.routeEnsure()}catch(e){}
        const r=await run(1400,`[${t.field}]`);
        r.errs.forEach(e=>errs.push(`${t.field}: ${e}`));
        /* 재능 전용 갈림길은 반드시 떠야 한다 (장면 개수 제한에 걸려 사라졌던 적이 있다) */
        const MUST={faith:'sl_faith',army:'sl_army'}[t.id];
        if(MUST&&!r.ids.has(MUST))errs.push(`${t.field}: 재능 전용 갈림길이 한 번도 뜨지 않음 (${MUST})`);
        table.push([t.ico+' '+t.field,S.over?(S.dead?'사망·'+S.dead:'끝'):'진행 중',String(S.year-2000),S.stage,S.job?S.job.title:'-',String(r.picks),String(r.errs.length)]);
        await sleep(0);
      }
      show({title:'4. 재능마다 인생 한 판 (선택은 무작위)',summary:`${TALENTS.length}개 재능`,errors:errs,table});
    }
    /* 5) 직업마다 60달 */
    {const table=[['재능','직업','묶음','60달 동안 고른 횟수','직접 눌러 본 선택지','오류']],errs=[];
      const TITLES={'법조인 (변호사부터)':['변호사','검사','판사'],'목사 (신학생부터)':['신학생'],'스님 (행자부터)':['행자'],'지역의 왕 (일진부터)':[]};
      for(const t of TALENTS)for(const jn of t.jobs){
        for(const title of (TITLES[jn]||[jn.replace(/\s*\(.*$/,'')])){
          prog(`직업 60달: ${title}…`);
          newLife();S.talent=t.id;S.stage='job';S.year=END_YEAR-6;S.season=0;S.job={tier:'전문',title,pay:500};   // 끝나는 해보다 6년 앞에서 시작
          try{if(window.routeEnsure)await window.routeEnsure()}catch(e){}
          const base=JSON.stringify(S);
          const r=await run(60,`[${title}]`);
          r.errs.forEach(e=>errs.push(`${title}: ${e}`));
          /* 이 직업의 이야기 선택창을 하나씩 띄워 모든 선택지를 직접 눌러 본다 (누를 때마다 처음 상태로 되돌림) */
          let tried=0,bad=0;
          for(const q of (JSTORY[title]||[])){const c=CH[q.id];const os=c&&optsSafe(c);if(!os)continue;
            os.forEach((o,i)=>{S=JSON.parse(base);S.pending=q.id;
              try{if(o.lock&&o.lock(S))return}catch(e){return}
              tried++;try{chooseOption(i)}catch(e){bad++;errs.push(`${title}: 「${c.title||q.id}」 → ${o.label||o.id}: ${String(e&&e.message||e).slice(0,120)}`)}});
          }
          table.push([t.field,title,window.__routeStat?(window.__routeStat().loaded.includes(t.id)?t.id:'-'):'-',String(r.picks),String(tried),String(r.errs.length+bad)]);
        }
        await sleep(0);
      }
      show({title:'5. 직업마다 60달',summary:`${table.length-1}개 직업`,errors:errs,table});
    }
    /* 6) 장면 개수 제한(89e)이 버리는 이벤트: 여러 판을 돌려, 매번 버려지고 한 번도 못 나온 이벤트를 찾는다
     *    (직업 이야기·특수부대 훈련·재능 갈림길이 종류를 잘못 받아 늘 버려지던 버그가 있었다) */
    if(typeof window.__qFilter==='function'){
      prog('장면 개수 제한 점검 중…');
      const qf=window.__qFilter,drop={},shown={};
      window.__qFilter=function(){const p=S.pending;qf.apply(this,arguments);if(p&&!S.pending){const k=String(p);(drop[k]=drop[k]||{n:0,st:new Set()}).n++;drop[k].st.add(S.stage)}};
      const REP=8;
      try{for(let rep=0;rep<REP;rep++)for(const t of TALENTS){newLife();S.talent=t.id;
        for(let m=0;m<1000&&!S.over;m++){try{let g=0;while(S.pending&&!S.over&&g++<6){shown[S.pending]=1;if(choose())break}tick()}catch(e){break}}
        await sleep(0)}}
      finally{window.__qFilter=qf}
      const js=new Set();for(const l of Object.values(JSTORY))for(const q of l)js.add(q.id);
      const errs=[],warns=[];
      for(const [k,d] of Object.entries(drop)){if(shown[k]||d.n<3)continue;
        const line=`${k} 「${(CH[k]&&CH[k].title)||''}」 ${[...d.st].join('·')} 단계에서 ${d.n}번 모두 버려짐`;
        /* 꼭 떠야 하는 갈림길·줄거리는 빨강, 직업 이야기 등은 노랑(판 수가 적으면 우연히 못 나올 수도 있다. 수십 개가 한꺼번에 뜨면 종류 나누기 버그) */
        (/^(sl_|sf_|rt|jd_|hs$|after$|career$)/.test(k)?errs:warns).push((js.has(k)?'직업 이야기 ':'')+line)}
      /* 아래 메뉴 버튼으로 직접 시킨 일(예: 교단 운영 → 포교)은 그 단계 장면 칸이 다 차도 결과 선택창이 떠야 한다 */
      try{
        const setup=()=>{newLife();S.stage='job';S.year=END_YEAR-4;S.job={tier:'종교',title:'교주',pay:0};startLead(S,'세움');const c=clS(S);c.path='cult';c.step=0;
          S.qb={};S.qb['job'+(window.__jobLvKey?__jobLvKey():0)]={used:{work:9,love:9,play:9},n:20,seen:{}}};
        setup();const os=DETAIL.cultlead.opts().filter(o=>o.act&&o.detail&&!(o.lock&&o.lock(S))).slice(0,3);
        for(const o of os){setup();S.queued=o.actId||o.id;S.nextDetail={a:o.actId||o.id,id:o.detail};tick();
          if(!S.pending)errs.push(`메뉴 버튼으로 시킨 "${o.label}"의 선택창이 장면 개수 제한에 막혀 안 떠요`)}
      }catch(e){warns.push('메뉴 버튼 점검을 못 함: '+e.message)}
      show({title:'6. 장면 개수 제한에 늘 막히는 이벤트',summary:`${REP*TALENTS.length}판 · 버려진 적 있는 이벤트 ${Object.keys(drop).length}개`,errors:errs,warnings:warns});
    }
    /* 7) 저장 데이터(03b-save-safety.js): 판을 저장했다가 다시 불러와도 그대로인지, 망가진 판을 고칠 수 있는지 */
    if(typeof saveRepair==='function'){
      prog('저장 데이터 점검 중…');
      const errs=[],warns=[];let maxLen=0,maxAt='';
      for(const t of TALENTS){
        newLife();S.talent=t.id;await run(400,`[${t.field}]`);
        const snap=JSON.stringify(Object.assign(S,{v:SAVE_V}));if(snap.length>maxLen){maxLen=snap.length;maxAt=t.field}
        S=JSON.parse(snap);window.__saveFix=[];
        if(!saveShapeOk(S))errs.push(`${t.field}: 저장한 판을 다시 읽으면 판 모양이 아님`);
        const f=await saveRepair();if(f.length)errs.push(`${t.field}: 멀쩡한 판인데 고칠 게 있다고 함 → ${f.join(' · ')}`);
        if(JSON.stringify(S)!==snap)errs.push(`${t.field}: 저장했다 불러오니 내용이 달라짐`);
      }
      /* 일부러 망가뜨린 판 */
      S.pending='zz_없는선택창';S.heldEv='zz_없는이벤트';S.chainQs=[{id:'zz_없는이야기',m:1}];S.talent='zz_없는재능';S.money=NaN;S.hist=null;window.__saveFix=[];
      const f=await saveRepair();
      if(S.pending||S.heldEv||(S.chainQs||[]).length||S.talent||!isFinite(S.money)||!Array.isArray(S.hist))errs.push('망가뜨린 판을 다 고치지 못함: '+JSON.stringify({p:S.pending,h:S.heldEv,c:S.chainQs,t:S.talent,m:S.money}));
      if(f.length<5)warns.push('고친 내용 기록이 적음: '+f.join(' · '));
      if(maxLen>1.5e6)warns.push(`저장 크기가 커요: ${maxAt} ${(maxLen/1e6).toFixed(1)}MB (브라우저 한도 약 5MB)`);
      show({title:'7. 저장 데이터',summary:`판 버전 ${SAVE_V} · 가장 큰 판 ${(maxLen/1024).toFixed(0)}KB (${maxAt}) · 망가진 판 고친 항목 ${f.length}개`,errors:errs,warnings:warns});
    }
    /* 8) 적용되지 않은 설정: 설정은 적어 두었지만 가리키는 대상(장면·선택창·직업)이 없어 아무 효과가 없는 줄
     *    (예: 가수 무대 장면을 장면이 아닌 이름 gcc_singer 로 적어 무대가 한 번도 안 나왔다 · 같은 id 가 이미 있어 새 진로가 조용히 빠졌다) */
    {
      prog('적용되지 않은 설정 찾는 중…');
      const errs=[],warns=[],g=n=>{try{return (0,eval)(n)}catch(e){return undefined}};
      /* 장면 이름 */
      if(window.__w3dAllNames){
        const all=new Set(__w3dAllNames());['home','village'].forEach(x=>all.add(x));   // 집·마을은 따로 그리는 장면
        const bad={};const chk=(where,sc,who)=>{if(sc&&typeof sc==='string'&&!all.has(sc))(bad[where+' → '+sc]=bad[where+' → '+sc]||[]).push(who)};
        for(const [k,v] of Object.entries(W3_MAP))chk('W3_MAP',v&&v.scene,k);
        for(const [j,p] of Object.entries(g('SL_STAGE_PLAN')||{}))for(const sc of Object.keys(p))chk('단계 장면(SL_STAGE_PLAN)',sc,j);
        for(const [j,l] of Object.entries(g('SL_WORK')||{}))(l||[]).forEach(sc=>chk('일터 장면(SL_WORK)',sc,j));
        for(const v of (g('EVV')||[]))chk('이벤트 장면(EVV)',v.base,v.key);
        for(const [k,w] of Object.entries(bad))errs.push(`없는 장면: ${k} (${w.slice(0,4).join(', ')}${w.length>4?' …':''})`);
      }
      /* 선택창 id 로 적은 설정 */
      const noCH=(name,keys)=>{const m=keys.filter(k=>!CH[k]);if(m.length)errs.push(`${name}: 없는 선택창 ${m.length}개 (${m.slice(0,5).join(', ')})`)};
      noCH('APPLY',Object.keys(APPLY));noCH('이벤트 장면 EVK',Object.keys(g('EVK')||{}));noCH('단계 제한 JS_MINLV',Object.keys(g('JS_MINLV')||{}));
      /* 대상을 못 찾아 기다리는 덮어쓰기 (재능별 묶음을 다 불러온 뒤에도 남아 있으면 영영 적용되지 않는다) */
      for(const n of ['EVO_WAIT','NX_WAIT','NX3_WAIT']){const w=g(n);if(w&&w.length)errs.push(`${n}: 대상을 못 찾은 덮어쓰기 ${w.length}개 (${w.slice(0,3).map(x=>JSON.stringify(x).slice(0,50)).join(' · ')})`)}
      /* 같은 id 가 이미 있어 조용히 빠진 새 진로 (50-more-jobs2 JOBS3) */
      const J=g('JOBS3'),P=g('PATHS');
      if(J&&P)for(const j of J){const [maj,id,,,title]=j;const ok=maj==='*'?(window.COMMON_PATHS||[]).some(p=>p.id===id&&p.title===title):maj.split('|').some(m=>P[m]&&P[m].some(p=>p.id===id&&p.title===title));
        if(!ok){const who=maj==='*'?((window.COMMON_PATHS||[]).find(p=>p.id===id)||{}).title:maj.split('|').map(m=>P[m]&&(P[m].find(p=>p.id===id)||{}).title).filter(Boolean).join('/');
          warns.push(`새 진로 "${title}"(${maj} · id ${id})가 추가되지 않았어요: 같은 id 를 이미 "${who||'?'}"가 쓰고 있어요`)}}
      /* 아무도 가질 수 없는 직업 이름에 적은 설정 (이름이 바뀌었거나 빠진 직업의 남은 설정) */
      const R=new Set(SEEN_TITLES);(window.COMMON_PATHS||[]).forEach(p=>p.title&&R.add(p.title));
      if(P)for(const v of Object.values(P))(Array.isArray(v)?v:[]).forEach(p=>p&&p.title&&R.add(p.title));
      Object.keys(ROUTES).forEach(k=>R.add(k));Object.keys(g('FA_TITLE')||{}).forEach(k=>R.add(k));(g('POLRANK')||[]).forEach(k=>R.add(k));
      for(const n of ['CREW_PATH','GUIDE_PATH']){const p=g(n);if(p&&p.title)R.add(p.title)}   // 따로 정의된 진로(항공 승무원 등)
      ['교주','목사','스님','지역의 왕','일용직 노동자','아티스트'].forEach(k=>R.add(k));
      const deadBy={};
      for(const n of ['JSTORY','JXACT','J3','JOB_PLACE','JOB_DESC','SL_WORK','SL_STAGE_PLAN','EVAUTO_BASES','FAME_ID','PROSCENE','JOB_KEY']){const o=g(n);if(!o||typeof o!=='object')continue;
        for(const k of Object.keys(o))if(!R.has(k))(deadBy[k]=deadBy[k]||[]).push(n)}
      for(const [t,ns] of Object.entries(deadBy))warns.push(`아무도 가질 수 없는 직업 "${t}"의 설정이 남아 있어요: ${ns.join(', ')}`);
      /* 모든 3D 장면을 한 번 만들어 보며 만들다 난 오류를 모은다 (장면 파일의 실수로 장면이 반쯤만 만들어지는 것을 잡는다) */
      if(window.__w3dFlushAll){const ow=console.warn,bad=[];console.warn=function(...a){if(a.some(x=>x instanceof Error))bad.push(a.map(x=>x instanceof Error?x.message:String(x)).join(' ').slice(0,160));return ow.apply(this,a)};
        try{__w3dFlushAll()}catch(e){bad.push('장면 만들기 멈춤: '+e.message)}finally{console.warn=ow}
        for(const b of bad)errs.push('3D 장면을 만들다 오류: '+b)}
      show({title:'8. 적용되지 않은 설정',summary:`장면 이름 · 선택창 id · 기다리는 덮어쓰기 · 빠진 진로 · 남은 직업 설정`,errors:errs,warnings:warns});
    }
    /* 끝: 저장된 판 되돌리기 */
    quiet(false);
    try{if(backup!==null)localStorage.setItem('god_life_v1',backup);else localStorage.removeItem('god_life_v1')}catch(e){}
    const bad=R.sections.reduce((a,s)=>a+s.errors.length,0);R.errors=bad;R.doneAt=new Date().toISOString();
    prog(bad?`끝 — 오류 ${bad}개를 찾았어요. 위 빨간 줄을 확인하세요.`:'끝 — 오류 없음 ✅');
    const b=document.createElement('button');b.textContent='게임으로 돌아가기 (저장된 판 그대로)';b.style.cssText='margin:6px 0 30px;padding:9px 14px;border-radius:8px;border:0;background:#3a6ae8;color:#fff;font:inherit;cursor:pointer';
    b.onclick=()=>{location.href=location.pathname};box.appendChild(b);
  }
  document.addEventListener('DOMContentLoaded',()=>{});
  setTimeout(()=>{document.body.appendChild(box);main().catch(e=>{prog('점검 자체가 멈췄어요: '+e);console.error(e)})},0);
})();
