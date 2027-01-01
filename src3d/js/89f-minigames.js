/* ===== 🎮 미니게임 틀 (인생 마을 전용) =====
 * 한 판에 미니게임은 4번: 중→고(공통1) · 고→대(재능별1) · 대→취업(공통2) · 직장 3→4단계(재능별2).
 * 게임 파일은 minigames/<id>.js 로 따로 있고, 그 순간이 왔을 때만 하나를 불러온다(처음 접속 때는 하나도 안 불러온다).
 * 각 게임 파일은 MINIGAMES[id] = { title, run(root, ctx) → Promise<{score, grade, stats}> } 를 등록한다.
 * 등급(S/A/B/C)은 그 슬롯의 성취율이 되어 다음 단계에서 쭉쭉 올라가게 한다(S.mgBoost). */
window.MINIGAMES=window.MINIGAMES||{};
/* 미니게임 대화 말풍선(HTML): 이름표·3D 장면 말풍선과 같은 쪽지 팻말 모양 */
{const st=document.createElement('style');st.textContent=`
body [id^="mg"] .bub,body [id^="mg"] .bubble{background:linear-gradient(#c8784a 0 7px,#fff6df 7px)!important;color:#3a2214!important;border:3px solid #8a5a34!important;border-radius:18px!important;box-shadow:4px 6px 0 rgba(0,0,0,.26)!important}
body [id^="mg"] .bub::after,body [id^="mg"] .bubble::after{content:'';position:absolute;left:50%;bottom:-10px;width:15px;height:15px;background:#fff6df;border-right:3px solid #8a5a34;border-bottom:3px solid #8a5a34;transform:translateX(-50%) rotate(45deg)}
body #mgAg .bub.calm{border-color:#4ac87a!important}`;document.head.appendChild(st)}
/* 크기가 정해진 캔버스에 같은 쪽지 팻말을 그린다(글자 길이에 맞춰 가운데). accent 는 테두리·윗줄 색 */
window.mgPill=function(g,w,h,t,o){o=o||{};t=String(t||'');let fs=Math.round(h*.52);const font=()=>`900 ${fs}px 'Noto Sans KR','Malgun Gothic',sans-serif`;
  g.clearRect(0,0,w,h);g.font=font();while(fs>10&&g.measureText(t).width>w-34){fs-=2;g.font=font()}
  const bw=Math.min(w-8,Math.ceil(g.measureText(t).width)+34),bh=h-13,x=(w-bw)/2,y=2,r=Math.min(16,bh/2),lw=Math.max(3,Math.round(h*.065)),line=o.accent||'#8a5a34',fill=o.fill||'#fff6df';
  const box=(dx,dy)=>{g.beginPath();g.moveTo(x+dx+r,y+dy);g.arcTo(x+dx+bw,y+dy,x+dx+bw,y+dy+bh,r);g.arcTo(x+dx+bw,y+dy+bh,x+dx,y+dy+bh,r);g.arcTo(x+dx,y+dy+bh,x+dx,y+dy,r);g.arcTo(x+dx,y+dy,x+dx+bw,y+dy,r);g.closePath()};
  const tip=()=>{g.beginPath();g.moveTo(w/2-9,y+bh-2);g.lineTo(w/2,h-2);g.lineTo(w/2+9,y+bh-2)};
  g.lineJoin='round';g.fillStyle='rgba(0,0,0,.3)';box(3,4);g.fill();
  g.fillStyle=fill;tip();g.fill();g.strokeStyle=line;g.lineWidth=lw;tip();g.stroke();
  box(0,0);g.fillStyle=fill;g.fill();g.save();g.clip();if(!o.fill){g.fillStyle=o.accent||'#c8784a';g.fillRect(x,y,bw,Math.round(h*.15))}g.restore();box(0,0);g.stroke();
  g.fillStyle=o.fg||'#3a2214';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,y+bh/2+Math.round(h*.06))};
/* 미니게임 주인공을 밝게: 재질을 따로 복사해 색을 올리고 스스로 조금 빛나게 한다(다른 사람 재질은 그대로) */
window.mgBright=function(root){root.traverse(o=>{if(!o.isMesh||!o.material)return;const f=m=>{const c=m.clone();if(c.color&&c.emissive){if(c.map){c.emissive.setScalar(.22);c.emissiveMap=c.map}else{c.color.offsetHSL(0,.08,.1);c.emissive.copy(c.color).multiplyScalar(.28)}}return c};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)})};
/* 미니게임 이름표: 글자 길이에 맞는 둥근 팻말 + 아래 꼬리. theme: note(쪽지)·wood(나무)·lab(실험실 라벨)
   글에 ': ' 가 있으면 이름(작게)과 내용(크게) 두 줄로 나눠 옆으로 덜 퍼지게 한다 */
window.mgTag=function(THREE,s,o){o=o||{};
  const TH={note:{fill:'#fff6df',fg:'#4a2a18',line:'#8a5a34',top:'#c8784a'},wood:{fill:'#6a3a20',fg:'#fff0d0',line:'#2e180c',top:'#e8b060'},lab:{fill:'#ffffff',fg:'#12404a',line:'#1c6a70',top:'#3ac0b0'}}[o.theme||'note'];
  const c=document.createElement('canvas'),g=c.getContext('2d');
  const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true}));sp.renderOrder=5;
  const font=px=>`900 ${px}px 'Noto Sans KR','Malgun Gothic',sans-serif`;
  const paint=(t,bg,fg)=>{t=String(t||' ');const i=t.indexOf(': '),head=i>0?t.slice(0,i):null,body=i>0?t.slice(i+2):t;
    g.font=font(48);let w=g.measureText(body).width;if(head){g.font=font(32);w=Math.max(w,g.measureText(head).width)}
    const W=Math.ceil(w)+56,H=head?132:92;c.width=W;c.height=H+22;
    const box=(x,y,bw,bh,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+bw,y,x+bw,y+bh,r);g.arcTo(x+bw,y+bh,x,y+bh,r);g.arcTo(x,y+bh,x,y,r);g.arcTo(x,y,x+bw,y,r);g.closePath()};
    const fill=bg||TH.fill;
    g.fillStyle='rgba(0,0,0,.28)';box(7,10,W-10,H-6,22);g.fill();
    g.fillStyle=fill;g.beginPath();g.moveTo(W/2-16,H-8);g.lineTo(W/2,H+18);g.lineTo(W/2+16,H-8);g.fill();g.strokeStyle=TH.line;g.lineWidth=6;g.beginPath();g.moveTo(W/2-15,H-4);g.lineTo(W/2,H+18);g.lineTo(W/2+15,H-4);g.stroke();
    box(4,4,W-8,H-8,22);g.fillStyle=fill;g.fill();
    g.save();g.clip();g.fillStyle=TH.top;g.fillRect(0,0,W,bg?0:14);g.restore();
    box(4,4,W-8,H-8,22);g.strokeStyle=TH.line;g.lineWidth=6;g.stroke();
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg||TH.fg;
    if(head){g.globalAlpha=.75;g.font=font(32);g.fillText(head,W/2,42);g.globalAlpha=1;g.font=font(48);g.fillText(body,W/2,90)}else{g.font=font(48);g.fillText(body,W/2,H/2+5)}
    const u=(o.h||.62)/114;sp.scale.set(c.width*u,c.height*u,1);sp.center.set(.5,.3*114/c.height);tx.dispose();tx.needsUpdate=true};
  paint(s,o.bg,o.fg);sp.set=paint;return sp};
(function(){
  const MG_VER='127';   // 미니게임 파일을 고치면 올린다(브라우저가 옛 파일을 쓰지 않게)
  /* 슬롯마다 고를 수 있는 게임(만들어진 것만). 공통은 무작위 하나, 재능별은 그 재능 것 */
  const MG_LIST={c1:['c1_paper','c1_lab','c1_library','c1_museum','c1_proverb'],c2:['c2_dress','c2_late','c2_coffee','c2_copier','c2_dinner'],c3:['c3_drive','c3_airport','c3_market','c3_idcard','c3_movein'],t1:{},t2:{'고고학자':['t2_arch'],'지역의 왕':['t2_king'],'교주':['t2_cult'],'소믈리에':['t2_wine'],'요리':['t2_cook'],'요리사':['t2_cook'],'바리스타':['t2_barista'],'마술사':['t2_magic'],'곡예사':['t2_acrobat'],'래퍼':['t2_rapper'],'가수':['t2_singer'],'목사':['t2_pastor'],'스님':['t2_monk'],'특수부대':['t2_sf'],'전투기 조종사':['t2_pilot'],'장교':['t2_officer'],'부사관':['t2_nco'],'소방관':['t2_fire'],'경찰관':['t2_police'],'피아니스트':['t2_piano'],'축구선수':['t2_soccer'],'농구선수':['t2_basketball'],'수영선수':['t2_swim'],'미스코리아':['t2_missk'],'프로게이머':['t2_progamer'],'기자':['t2_reporter'],'크리에이터':['t2_creator'],'화가·사진작가':['t2_painter'],'디자이너':['t2_designer'],'극지 연구원':['t2_polar'],'NASA 연구원':['t2_nasa'],'해양 탐사원':['t2_ocean'],'교사':['t2_teacher'],'미용사':['t2_hair'],'승무원':['t2_cabin'],'영화감독':['t2_film'],'배우':['t2_actor'],'농부':['t2_farm'],'상담원':['t2_agent'],'어린이집 교사':['t2_daycare'],'아이돌':['t2_idol'],'법조인 (변호사부터)':['t2_lawyer'],'법조인':['t2_lawyer'],'외교관':['t2_diplomat'],'정보요원':['t2_spy'],'정치인':['t2_politician'],'회계·세무사':['t2_tax'],'금융인':['t2_fin'],'건축·정비':['t2_heavy'],'개발자':['t2_dev'],'엔지니어':['t2_eng'],'정신과 의사':['t2_psy'],'치과의사':['t2_dent'],'한의사':['t2_hanmed'],'수의사':['t2_vet'],'약사':['t2_pharm'],'여행 가이드':['t2_guide'],'야구선수':['t2_baseball'],'장기매매 브로커':['t2_organ'],'로맨스 스캠 사기꾼':['t2_scam'],'승부조작 브로커':['t2_odds'],'불법 용병':['t2_merc'],'보이스피싱 총책':['t2_voice'],'사이버 렉카':['t2_wreck'],'도굴·밀렵꾼':['t2_tomb'],'가짜 식품업자':['t2_blend']}};   // t2 = 직업 3→4단계(직업 이름으로 고른다)
  const GRADE_FX={   // 슬롯별 등급 보상 (성취율 = 다음 단계에서 쓰는 배율)
    c1:{S:{fx:{grade:12,spec:4,mental:3},boost:1.5,t:'고등학교 출발이 아주 좋다'},A:{fx:{grade:8,spec:2},boost:1.3,t:'고등학교 출발이 좋다'},B:{fx:{grade:4},boost:1.15,t:'무난하게 고등학생이 됐다'},C:{fx:{grade:1},boost:1,t:'조금 아쉬운 출발이다'}},
    c2:{S:{fx:{spec:10,mental:3,happy:4},boost:1.5,t:'서류부터 눈에 띄어 최고의 출발을 했다'},A:{fx:{spec:6,happy:2},boost:1.3,t:'든든하게 첫 출근을 했다'},B:{fx:{spec:3},boost:1.15,t:'무난하게 사회생활을 시작했다'},C:{fx:{spec:1},boost:1,t:'정신없는 첫 출근이었다'}},
    c3:{S:{fx:{spec:6,happy:6,mental:3},boost:1.5,t:'스무 살을 멋지게 시작했다'},A:{fx:{spec:4,happy:4},boost:1.3,t:'기분 좋은 스무 살의 시작'},B:{fx:{happy:2},boost:1.15,t:'무난하게 스무 살을 시작했다'},C:{fx:{happy:1},boost:1,t:'정신없이 스무 살이 시작됐다'}},
    t2:{S:{fx:{spec:10,mental:3,happy:4},boost:1.5,t:'현장에서 이름을 날렸다'},A:{fx:{spec:6,happy:2},boost:1.3,t:'든든한 실력을 인정받았다'},B:{fx:{spec:3},boost:1.15,t:'무난하게 한 단계 올랐다'},C:{fx:{spec:1},boost:1,t:'아슬아슬한 현장이었다'}}};
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  /* 이 판에서 쓸 게임을 정한다(이어하기를 해도 같은 게임) */
  function choose(slot){
    S.mgPick=S.mgPick||{};
    let L=MG_LIST[slot];if(L&&!Array.isArray(L))L=L[slot==='t2'?t2Key():S.talent]||[];
    if(slot!=='t2'&&L&&L.includes(S.mgPick[slot]))return S.mgPick[slot];   /* 지운 게임이 저장에 남아 있으면 버린다 */
    const id=L&&L.length?pick(L):null;if(id)S.mgPick[slot]=id;return id};
  /* 필요할 때만 파일을 불러온다 */
  function load(id){
    if(MINIGAMES[id])return Promise.resolve(MINIGAMES[id]);
    if(window.__inlineMod&&document.readyState==='loading')return new Promise(res=>document.addEventListener('DOMContentLoaded',res,{once:true})).then(()=>load(id));   // 덩어리가 아직 오는 중
    if(window.__inlineMod&&__inlineMod('minigames/'+id+'.js')&&MINIGAMES[id])return Promise.resolve(MINIGAMES[id]);   // 게시본: 페이지 안에 든 것
    return new Promise((res,rej)=>{const s=document.createElement('script');s.src='minigames/'+id+'.js?v='+MG_VER;
      s.onload=()=>MINIGAMES[id]?res(MINIGAMES[id]):rej(new Error('등록 안 됨: '+id));s.onerror=()=>rej(new Error('불러오기 실패: '+id));document.head.appendChild(s)})};
  const st=document.createElement('style');st.textContent=`
#mgRoot{position:fixed;inset:0;z-index:300;background:rgba(8,8,18,.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));animation:mgIn .35s ease}
@keyframes mgIn{from{opacity:0}to{opacity:1}}
#mgRoot .mgload{color:#fff;font:600 16px/1.4 system-ui,sans-serif;opacity:.85}
/* 안내·결과 화면이 떠 있는 동안은 큰 알림 글씨를 감춘다(뒤에 비쳐 글자가 겹쳤다) */
#mgRoot:has(.ov) .bigmsg,#mgRoot:has(.ov) .msg{display:none!important}
#mgRoot .ov:has(>.howh){display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:16px;padding:20px;box-sizing:border-box;overflow:auto;background:rgba(20,12,6,.66);text-align:center;word-break:keep-all;color:#fff}
#mgRoot .ov:has(>.howh)>*{margin:0;flex:0 0 auto}
#mgRoot .ov:has(>.howh) h2{margin:0;font:400 44px/1.25 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffd447;text-shadow:0 3px 0 rgba(0,0,0,.5)}
#mgRoot .ov:has(>.howh) p{margin:0;max-width:720px;font:500 20px/1.7 'Noto Sans KR','Malgun Gothic',sans-serif;text-shadow:0 2px 6px #000}
#mgRoot .ov:has(>.howh) button{margin:6px 0 0;width:auto;font:400 24px 'Do Hyeon','Noto Sans KR',sans-serif;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;box-shadow:none;animation:none;outline:0;text-align:center;cursor:pointer}
#mgRoot div:has(>.ov>.howh)>:not(.ov):not(canvas):not(:has(canvas)){opacity:0!important}
#mgRoot#mgRoot .hud{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;word-break:keep-all}
#mgRoot#mgRoot .hud b{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgRoot#mgRoot .ov:not(:has(>.howh)){background:rgba(22,19,16,.86);word-break:keep-all}
#mgRoot#mgRoot .ov:not(:has(>.howh)) h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400;color:#ffd447;text-shadow:none}
#mgRoot#mgRoot .ov:not(:has(>.howh))>button{font:400 22px 'Do Hyeon','Noto Sans KR',sans-serif;background:#ffd447;color:#2a1a08;border:0;border-radius:14px;box-shadow:none;animation:none}`;
  document.head.appendChild(st);
  /* 설명 화면은 어느 직업 게임이든 K 로 시작 (게임마다 다른 키 처리보다 먼저 받는다) */
  addEventListener('keydown',e=>{if(e.code!=='KeyK')return;const b=document.querySelector('#mgRoot .ov:has(>.howh) button');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b.click()},true);
  /* 넓은 판에서 주인공이 작게 보이는 게임: 몸만 이 배수로 키우고 밝게 한다(1440x810 화면 키 120px 안팎 기준) */
  const HERO_K={t2_baseball:1.7,t2_guide:1.7,t2_ocean:1.7,t2_teacher:1.7,t2_politician:1.6,t2_tax:1.6,t2_heavy:1.6,t2_farm:1.6,t2_lawyer:1.6,t2_piano:1.35,
    t2_daycare:1.5,t2_designer:1.5,t2_idol:1.15,t2_spy:1.45,t2_nasa:1.45,t2_diplomat:1.4,t2_cabin:1.4,t2_fin:1.35,t2_sf:1.35,t2_actor:1.35,t2_painter:1.35,t2_dev:1.35,t2_reporter:1.3,t2_eng:1.25,t2_progamer:1.2};
  /* 게임이 키를 맞춘 뒤에(다음 박자에) 키워야 배수가 지워지지 않는다. 몸 조각을 안쪽 묶음으로 옮겨 그 묶음만 키운다 */
  function heroGrow(id){const k=HERO_K[id],W=window.W3D;if(!k||!W||!W.person)return()=>{};const orig=W.person;
    W.person=function(a){const p=orig.apply(this,arguments);
      if(p&&p.g&&a&&a.noProp&&'look' in a)setTimeout(()=>{const inner=new THREE.Group();[...p.g.children].forEach(c=>inner.add(c));inner.scale.setScalar(k);p.g.add(inner);window.mgBright(inner)},0);
      return p};
    return()=>{W.person=orig}}
  /* 미니게임 하나를 실행한다. test=true 면 결과를 인생에 반영하지 않는다(개발용 ?mg=id) */
  window.__runMinigame=async function(slot,opt){
    opt=opt||{};
    const id=opt.id||choose(slot);
    if(!id){if(S&&S.mgDue===slot)S.mgDue=null;return null}
    if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}
    const root=document.createElement('div');root.id='mgRoot';root.innerHTML='<div class="mgload">🎮 미니게임 준비 중…</div>';document.body.appendChild(root);
    let res=null;
    try{const g=await load(id);root.innerHTML='';
      try{const tk=await load('_talk');if(tk&&tk.play)await tk.play(root,id,{male:S&&S.male});}catch(e){console.warn('대화 장면 오류',e)}   // 게임 전 대화 장면(minigames/_talk.js)
      root.innerHTML='';
      const done=heroGrow(id);
      try{res=await g.run(root,{name:(S&&S.name)||'주인공',male:S&&S.male,talent:S&&S.talent})}finally{done()}
    }catch(e){console.warn('미니게임 오류',id,e);res=null}
    root.style.transition='opacity .3s';root.style.opacity='0';setTimeout(()=>root.remove(),320);
    if(opt.test||!S)return res;
    S.mgDone=S.mgDone||{};S.mgDone[slot]=1;if(S.mgDue===slot)S.mgDue=null;
    if(res&&res.grade){
      S.mgRes=S.mgRes||{};S.mgRes[slot]={id,grade:res.grade,score:res.score};
      const G=(GRADE_FX[slot]||{})[res.grade];
      if(G){applyFx(G.fx);S.mgBoost=S.mgBoost||{};S.mgBoost[slot]=G.boost;
        try{addLog(`🎮 미니게임 「${(MINIGAMES[id]&&MINIGAMES[id].title)||id}」 ${res.grade}등급 (${res.score}점) — ${G.t}. (${fxLine(G.fx)})`,'big')}catch(e){}}
      try{S.hist.push(`${S.year} 🎮 ${(MINIGAMES[id]&&MINIGAMES[id].title)||id} ${res.grade}등급`)}catch(e){}
    }
    try{render();save&&save()}catch(e){}
    return res};
  /* 단계가 바뀌는 순간을 잡는다: 중학생 → 고등학생 = 공통1 */
  tickAround('minigames',function(next){
    const st0=S&&S.stage;const r=next();
    try{if(S&&!S.over&&st0==='middle'&&S.stage==='high'&&!(S.mgDone&&S.mgDone.c1)&&choose('c1'))S.mgDue='c1'}catch(e){}
    /* 처음 직장인이 되는 순간(대학·취업 준비·시험 준비 등 어디서 왔든) = 공통2 */
    try{if(S&&!S.over&&st0!=='job'&&S.stage==='job'&&!(S.mgDone&&S.mgDone.c2)&&choose('c2'))S.mgDue='c2'}catch(e){}
    /* 고등학교를 벗어나는 순간(대학·재수·취업·입대) = 스무 살 공통3 */
    try{if(S&&st0==='high'){S.mgHigh=1}if(S)leftHigh()}catch(e){}
    return r});
  function leftHigh(){const d=S.mgDone||{};if(S.over||d.c3||!S.mgHigh||S.stage==='high'||S.stage==='middle'||S.stage==='prison'||!choose('c3'))return false;S.mgDue='c3';return true}
  /* 자동 진행이 부른다: 지금 해야 할 미니게임이 있으면 한다 */
  /* 직업 3→4단계(루트 lv 2→3)가 되는 순간 = 직업별 게임(t2) */
  /* 직업 이름표와 지금 단계(0부터): 지역의 왕은 조직 서열(tier 2~6 = 1~5단계), 나머지는 직업 루트 */
  function t2Info(){if(!S)return null;if(gangIsJob())return{key:'지역의 왕',lv:Math.max(0,Math.min(4,S.gang.tier-2))};
    if(S.job&&S.job.title==='교주'&&S.lead)return{key:'교주',lv:Math.max(0,Math.min(4,(S.lead.rk||1)-1))};   // 교주: 교단 서열(rk 1~5)
    const j=S.job&&S.job.title;if(j&&typeof rtOf==='function')return{key:j,lv:rtOf(j).lv};return null}
  function t2Key(){const i=t2Info();return i&&i.key}
  function t2Watch(){try{const i=t2Info();if(!i||S.over||(S.mgDone&&S.mgDone.t2)||!MG_LIST.t2[i.key])return;
    S.mgLv=S.mgLv||{};const p=S.mgLv[i.key];if(p!=null&&p<3&&i.lv>=3&&!S.mgDue&&choose('t2'))S.mgDue='t2';S.mgLv[i.key]=i.lv}catch(e){}}
  /* 단계는 tick 말고 선택창에서도 바뀐다(조직 가입·취업 선택 등): 아직 안 한 공통 게임이 있으면 지금 단계를 보고 띄운다 */
  function stageWatch(){try{if(S&&S.stage==='high')S.mgHigh=1;if(!S||S.over||S.mgDue)return;const d=S.mgDone||{};
    if(leftHigh())return;
    if(S.stage==='high'&&!d.c1&&choose('c1'))S.mgDue='c1';
    else if(S.stage==='job'&&!d.c2&&choose('c2'))S.mgDue='c2'}catch(e){}}
  window.__mgDue=()=>{stageWatch();t2Watch();return !!(S&&!S.over&&S.mgDue&&!S.pending)};
  /* 개발용: 주소에 ?mg=c1a 를 붙이면 바로 그 게임을 해 본다 */
  try{const m=new URLSearchParams(location.search).get('mg');if(m)setTimeout(()=>{document.querySelectorAll('#opening').forEach(e=>e.remove());window.__runMinigame('test',{id:m,test:true}).then(r=>console.log('미니게임 결과',r))},1500)}catch(e){}
})();
