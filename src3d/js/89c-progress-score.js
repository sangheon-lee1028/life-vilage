/* ===== 📈 다음 단계 숙련도 막대 + 🏆 인생 점수(S~F) (인생 마을 전용) =====
 * ① 직업 루트가 있는 직업이면 화면 위쪽에 '지금 단계 → 다음 단계'와 숙련도 막대를 보여 준다.
 *    숙련도 = 승진 조건(이 단계 근무 개월 수 · 스펙 · 체력)을 얼마나 채웠는지의 평균.
 *    다 채우면 '승진 기회 대기 중'(매달 22% 확률로 승진 이벤트가 온다 — 69-job-routes.js routeStep).
 * ② 인생 점수: 커리어 30 · 자산 25 · 스펙 15 · 행복 15 · 관계 10 · 건강 5 = 100점, 범죄 기록은 감점.
 *    S 90+ · A 80+ · B 65+ · C 50+ · D 35+ · F 그 아래. 위쪽 막대에 지금 예상 등급, 엔딩 화면에 자세한 내역. */
(function(){
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* ---------- 숙련도 ---------- */
  function promoInfo(){
    if(!S||S.over||S.stage!=='job'||!S.job)return null;
    const t=S.job.title,R=typeof ROUTES!=='undefined'&&ROUTES[t];if(!R)return null;
    const r=rtOf(t),last=R.stages.length-1;
    const cur=R.stages[r.lv];
    if(r.lv>=last)return {t,ico:R.ico,cur,next:null,pct:100,top:true,parts:[]};
    if(R.branchId&&r.lv===R.branchLv&&!r.branch)return {t,ico:R.ico,cur,next:R.stages[r.lv+1],pct:100,branch:true,parts:[]};
    let need=(R.need||RT_NEED)[r.lv]||{spec:0,m:1},done=r.m||0;if(rtFast()){const w=rtPlan(r.lv),mo=Math.round((w.to-w.from)*12);need={spec:0,m:mo};done=Math.max(0,Math.min(mo,Math.round((rtAge()-w.from)*12)))}
    const parts=[['근무',Math.min(done,need.m),need.m,'개월'],...(need.spec?[['스펙',Math.min(S.spec||0,need.spec),need.spec,'']]:[])];
    if(need.health)parts.push(['체력',Math.min(S.health||0,need.health),need.health,'']);
    const pct=Math.round(parts.reduce((a,p)=>a+(p[2]?p[1]/p[2]:1),0)/parts.length*100);
    return {t,ico:R.ico,cur,next:R.stages[r.lv+1],pct,parts,cool:(r.cool||0)>0};
  }
  /* ---------- 인생 점수 ---------- */
  function lifeScore(){
    if(!S)return null;
    const parts=[];
    // 커리어 30: 직업 루트 단계(1~5단계) 또는 지금 처지
    let car=0,carTxt='';
    if(S.stage==='job'&&S.job){const R=typeof ROUTES!=='undefined'&&ROUTES[S.job.title];if(R){const lv=rtOf(S.job.title).lv;car=8+lv/(R.stages.length-1)*22;carTxt=`${S.job.title} · ${R.stages[lv]}`}else{car=12;carTxt=S.job.title||'직장인'}}
    else if(S.stage==='biz'&&S.biz){car=S.biz.group?30:14+Math.min(12,(S.biz.branches||1)*2);carTxt=`${S.biz.type||'가게'} 사장`}
    else if(['univ','grad','hunt','prep','trainee','army'].includes(S.stage)){car=6;carTxt='준비 중'}
    else if(S.stage==='prison'){car=0;carTxt='수감 중'}
    else{car=3;carTxt='방황 중'}
    parts.push(['커리어',car,30,carTxt]);
    // 자산 25: 자금(만원)을 로그 눈금으로 — 1억(10,000만원)이면 약 20점, 5억이면 25점
    const mny=Math.max(0,S.money||0),ast=mny<=0?0:cl(Math.log10(mny+1)/Math.log10(50001)*25,0,25);
    parts.push(['자산',ast,25,`${mny.toLocaleString()}만원`]);
    parts.push(['스펙',cl((S.spec||0)/100*15,0,15),15,`${S.spec||0}`]);
    parts.push(['행복',cl((S.happy||0)/100*15,0,15),15,`${S.happy||0}`]);
    const rel=cl((S.social||0)/100*6+(S.married?2.5:S.partner?1.2:0)+Math.min(1.5,((S.kidsList&&S.kidsList.length)||S.kids||0)*.75),0,10);
    parts.push(['관계',rel,10,`인맥 ${S.social||0}${S.married?' · 결혼':S.partner?' · 연애':''}`]);
    parts.push(['건강',cl((S.health||0)/100*5,0,5),5,`${S.health||0}`]);
    let pen=0;if(S.felony)pen+=10;if((S.record||0)>0)pen+=Math.min(5,S.record);if(S.stage==='prison')pen+=5;
    if(pen)parts.push(['감점',-pen,0,'범죄 기록']);
    const score=Math.round(cl(parts.reduce((a,p)=>a+p[1],0),0,100));
    const grade=score>=90?'S':score>=80?'A':score>=65?'B':score>=50?'C':score>=35?'D':'F';
    return {score,grade,parts};
  }
  window.lifeScore=lifeScore;window.promoInfo=promoInfo;
  const GCOL={S:'#ffd23f',A:'#7ae08a',B:'#6ac8ff',C:'#c8c8d8',D:'#f0a060',F:'#ff6a6a'};
  /* ---------- 위쪽 막대 ---------- */
  const st=document.createElement('style');st.textContent=`
#promoHud{position:fixed;top:56px;left:50%;transform:translateX(-50%);z-index:8;display:flex;align-items:center;gap:10px;padding:5px 12px;border-radius:99px;background:var(--glass,rgba(20,20,34,.72));border:1px solid rgba(255,255,255,.14);color:#fff;font-size:12px;white-space:nowrap;backdrop-filter:blur(6px);cursor:default;max-width:calc(100vw - 16px)}
#promoHud .pb{width:120px;height:8px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden}
#promoHud .pb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#6ad8ff,#7ae08a);transition:width .6s}
#promoHud .pb i.full{background:linear-gradient(90deg,#ffd23f,#ff9a3a)}
#promoHud .gr{font-weight:800;padding:0 7px;border-radius:7px;background:rgba(0,0,0,.35)}
#promoHud .sep{opacity:.35}
#promoTip{position:fixed;top:88px;left:50%;transform:translateX(-50%);z-index:9;background:rgba(14,14,26,.94);color:#fff;border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:10px 14px;font-size:12px;line-height:1.7;min-width:220px;display:none}
#promoHud:hover+#promoTip,#promoTip:hover{display:block}
body.oping #promoHud,body.isheet #promoHud{visibility:hidden}
@media (max-width:560px){#promoHud{top:48px;font-size:11px;gap:6px}#promoHud .pb{width:70px}}
.lsbox{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.25);text-align:left}
.lsbox .big{font-size:40px;font-weight:900;line-height:1}
.lsbox table{width:100%;font-size:12px;border-collapse:collapse;margin-top:6px}.lsbox td{padding:2px 4px}.lsbox td.n{text-align:right;font-variant-numeric:tabular-nums}`;
  document.head.appendChild(st);
  const hud=document.createElement('div');hud.id='promoHud';hud.hidden=true;const tip=document.createElement('div');tip.id='promoTip';
  document.body.appendChild(hud);document.body.appendChild(tip);
  let lastKey='';
  /* 학창 시절·군대: 졸업(전역)까지 남은 기간. 게임은 한 번 진행에 한 계절(3개월)씩 흐른다 */
  const ymText=t=>{const mo=Math.max(0,t)*3,y=Math.floor(mo/12),m=mo%12;return (y?`${y}년 `:'')+(m||!y?`${m}개월`:'')};
  function schoolInfo(){
    if(!S||S.over)return null;
    const st=S.stage,T=S.stageT||0;
    if(st==='middle'){
      if(S.year===2013&&T<4)return {ico:'🎒',lbl:'초등학교 6학년',goal:'중학교 입학',left:4-T,done:T,total:4};
      const mt=Math.max(0,T-4),tot=Math.max(1,MIDDLE_LEN-4);return {ico:'🏫',lbl:`중학교 ${Math.min(3,Math.floor(mt/4)+1)}학년`,goal:'중학교 졸업',left:MIDDLE_LEN-T,done:mt,total:tot};
    }
    if(st==='high')return {ico:'🏫',lbl:`고등학교 ${Math.min(3,Math.floor(T/4)+1)}학년`,goal:'고등학교 졸업',left:12-T,done:T,total:12};
    if(st==='univ'){const L=S.univLen||UNIV_LEN||16,u=S.univT||0;if(S.onLeave>0)return {ico:'⏸️',lbl:'대학교 휴학 중',goal:'복학',left:S.onLeave,done:0,total:S.onLeave};return {ico:'🎓',lbl:`대학교 ${Math.floor(u/4)+1}학년`,goal:L>8?'4학년(취업)':'대학 졸업',left:L-u,done:u,total:L}}
    if(st==='army'){const tot=ARMY_SEASONS||4,l=S.armyLeft||0;return {ico:'🪖',lbl:'군 복무 중',goal:'전역',left:l,done:tot-l,total:tot}}
    return null;
  }
  window.schoolInfo=schoolInfo;
  function paint(){
    try{
      if(!S||S.over){if(!hud.hidden)hud.hidden=true;return}
      const sc=schoolInfo();
      if(sc){const pct=Math.round(Math.min(1,sc.done/Math.max(1,sc.total))*100);
        const html=`<span>${sc.ico} ${sc.lbl}</span><span class="pb"><i style="width:${pct}%"></i></span><span>${sc.goal}까지 <b>${ymText(sc.left)}</b></span>`;
        const tipHtml=`<b>${sc.lbl}</b><br>${sc.goal}까지 ${ymText(sc.left)} 남았다 (한 계절 = 3개월)`;
        const key=html+tipHtml;if(key!==lastKey){lastKey=key;hud.innerHTML=html;tip.innerHTML=tipHtml}
        if(hud.hidden)hud.hidden=false;return}
      if(['middle','high'].includes(S.stage)&&!S.job){if(!hud.hidden)hud.hidden=true;return}
      const p=promoInfo(),ls=lifeScore();if(!ls){hud.hidden=true;return}
      let left='';
      if(p){const lbl=p.top?`${p.ico} ${p.cur} · 최고 단계`:p.branch?`${p.ico} ${p.cur} → 갈림길 선택 대기`:`${p.ico} ${p.cur} → ${p.next}`;
        left=`<span>${lbl}</span>${(p.top||p.branch)?'':`<span class="pb"><i class="${p.pct>=100?'full':''}" style="width:${p.pct}%"></i></span><b>${p.pct}%</b>`}<span class="sep">|</span>`}
      const html=`${left}<span>인생 점수</span><span class="gr" style="color:${GCOL[ls.grade]}">${ls.grade}</span><span>${ls.score}</span>`;
      const tipHtml=(p&&!p.top&&!p.branch?`<b>다음 단계: ${p.next}</b><br>${p.parts.map(x=>`${x[0]} ${Math.round(x[1])}/${x[2]}${x[3]} ${x[1]>=x[2]?'✅':''}`).join('<br>')}<br>${p.pct>=100?(p.cool?'⏳ 잠시 숨 고르는 중':'🎯 조건 충족! 승진 기회가 곧 찾아온다'):'조건을 모두 채우면 승진 기회가 온다'}<hr style="border:0;border-top:1px solid rgba(255,255,255,.15)">`:'')+
        `<b>인생 점수 ${ls.grade} (${ls.score}/100)</b><br>${ls.parts.map(x=>`${x[0]} ${x[1].toFixed(1)}${x[2]?'/'+x[2]:''} · ${x[3]}`).join('<br>')}`;
      const key=html+tipHtml;if(key!==lastKey){lastKey=key;hud.innerHTML=html;tip.innerHTML=tipHtml}
      if(hud.hidden)hud.hidden=false;
    }catch(e){}
  }
  setInterval(paint,600);
  /* ---------- 엔딩 화면에 인생 점수 ---------- */
  const box=ls=>`<div class="lsbox"><div style="display:flex;align-items:center;gap:14px"><div class="big" style="color:${GCOL[ls.grade]}">${ls.grade}</div><div><b>인생 점수 ${ls.score} / 100</b><br><span class="hint">S 90 · A 80 · B 65 · C 50 · D 35 · F 그 아래</span></div></div>
    <table>${ls.parts.map(x=>`<tr><td>${x[0]}</td><td>${x[3]}</td><td class="n">${x[1].toFixed(1)}${x[2]?' / '+x[2]:''}</td></tr>`).join('')}</table></div>`;
  const _fin=hookIn('finish');_fin.wrap=function(){const r=_fin.apply(this,arguments);try{const ls=lifeScore();const b=document.querySelector('#end .box');if(ls&&b){const h=b.querySelector('h1');(h||b.firstChild).insertAdjacentHTML('afterend',box(ls));S.lifeScore=ls.score;S.lifeGrade=ls.grade;save()}}catch(e){}return r};
})();
