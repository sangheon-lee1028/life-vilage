/* ===== 🗓️ 첫 주 일정 짜기 (공통 미니게임 2-C) — 도트 게임판 =====
 * 신입의 첫 출근 주. 업무 블록이 하나씩 온다(회의 1시간 · 보고서 3시간 …). 월~금 중 한 요일을 골라 넣으면
 * 그날 아침(9시)부터 차곡차곡 쌓인다. 하루는 8시간(9시~17시).
 *   · 마감 요일 안에 넣으면 시간×20점, 늦게 넣으면 시간×5점(지각 처리)
 *   · 하루 8시간을 딱 채우면 '칼퇴!' +80
 *   · 블록마다 6초 제한 — 시간이 지나면 들어갈 수 있는 첫 요일로 저절로 들어간다
 *   · 어느 요일에도 안 들어가면 '포기' -20
 * 블록 18개를 다 넣거나 주간표가 꽉 차면 끝. 등급 S 900 · A 750 · B 550
 * 조작: ← → 로 요일 고르고 ↓/Space/Enter 로 넣기 · 터치/클릭은 요일 칸을 바로 누르기
 * 1-A·1-B·1-D·2-A·2-B 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400,DAYS=5,HOURS=8,ROW=26,GX=30,GY=60,CW=41,LIMIT=6,TOTAL=18;
const GRADES=[['S',900],['A',750],['B',550],['C',0]];   // 잘 짜는 봇이 약 950점
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  wall:'#cfd9e6',wall2:'#bccadb',desk:'#a8744a',desk2:'#8a5a36',sheet:'#fffdf6',grid:'#e3dccd'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const DAYN=['월','화','수','목','금'];
/* 업무 종류: 이름 · 시간 · 색 */
const TASKS=[{n:'메일 정리',h:1,c:'#7ec8e3',d:'#3a8cb0'},{n:'팀 회의',h:1,c:'#b8a4f0',d:'#6a4fc0'},{n:'거래처 미팅',h:2,c:'#ffb36b',d:'#c46a1f'},
  {n:'신입 교육',h:2,c:'#8ee0a8',d:'#2f9a58'},{n:'자료 조사',h:2,c:'#f6d06b',d:'#b88a1c'},{n:'보고서 작성',h:3,c:'#ff8fa3',d:'#c23a55'},{n:'기획안',h:3,c:'#7fb2ff',d:'#2f63c0'}];
const CSS=`#mgc2c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc2c canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc2c';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},move:()=>bl(700,.03,'square',.025),drop:()=>{bl(260,.06,'square',.06,130);bl(520,.05,'square',.04,0,.05)},
    ok:()=>bl(880,.07,'square',.045,1175),late:()=>bl(330,.15,'triangle',.05,220),full:()=>[523,659,784,1046,1318].forEach((f,i)=>bl(f,.08,'square',.05,0,i*.06)),
    no:()=>{bl(200,.2,'sawtooth',.07,120);bl(150,.22,'square',.05,90,.08)},tick:()=>bl(1300,.025,'square',.025),
    win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1))};
  /* ---------- 배경 ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  let BG=null;
  function buildArt(){BG=mk(VW,VH,x=>{
    R(x,0,0,VW,VH,P.wall);for(let yy=24;yy<VH;yy+=12)R(x,0,yy,VW,1,P.wall2);
    R(x,0,318,VW,2,P.ink);R(x,0,320,VW,VH-320,P.desk);for(let yy=328;yy<VH;yy+=10)R(x,0,yy,VW,1,P.desk2);R(x,0,320,VW,2,'#c99367');
    /* 주간 계획표(링 바인더) */
    R(x,4,28,232,286,P.ink);R(x,5,29,230,284,P.sheet);R(x,5,29,230,14,'#2f478f');x.font=`10px ${FK}`;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText('첫 주 업무 계획표',120,36);
    for(let i=0;i<9;i++){R(x,16+i*26,24,6,10,P.ink);R(x,17+i*26,25,4,8,'#c9c3d6')}
    for(let r=0;r<=HOURS;r++)R(x,GX,GY+r*ROW,CW*DAYS,1,P.grid);for(let c=0;c<=DAYS;c++)R(x,GX+c*CW,GY,1,HOURS*ROW,P.grid);
    x.font=`8px ${FN}`;x.fillStyle='#9a8fb0';x.textAlign='right';x.textBaseline='top';for(let r=0;r<=HOURS;r++)x.fillText(String(9+r),GX-3,GY+r*ROW-3);
    R(x,GX,GY+HOURS*ROW,CW*DAYS,2,P.red)})}
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let streakOk=0,phase='title',T=0,score=0,onTime=0,late=0,gaveUp=0,fullDays=0,best=0,cursor=0,taskT=0,flash=0,flashCol='255,212,71',shake=0,endT=0,isBest=false,countN=3,countT=0,ticked=-1,say='',sayT=0;
  try{best=+(localStorage.getItem('c2c_best')||0)}catch(e){}
  const walkers=[],used=[0,0,0,0,0],placed=[],queue=[],parts=[],pops=[],fullAnim=[0,0,0,0,0];let given=0;
  /* 블록 만들기: 마감은 앞쪽 요일일수록 빨리. 남은 칸 수에 맞춰 시간 조절 */
  function makeTask(){const k=TASKS[Math.floor(Math.random()*TASKS.length)];const dl=Math.min(4,Math.floor(Math.random()*5)+(Math.random()<.4?1:0));return{...k,dl}}
  function refill(){while(queue.length<3&&given+queue.length<TOTAL)queue.push(makeTask())}
  const cur=()=>queue[0];
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  function fits(day,t){return used[day]+t.h<=HOURS}
  function place(day,auto){const t=cur();if(!t||phase!=='play')return;
    if(!fits(day,t)){if(!auto){SFX.no();shake=3;pop('안 들어가요!',GX+day*CW+CW/2,GY+HOURS*ROW-20,P.red);return}
      const alt=[0,1,2,3,4].find(d=>fits(d,t));if(alt==null){queue.shift();given++;gaveUp++;score=Math.max(0,score-20);SFX.no();pop('포기… -20',VW/2,330,P.red,1);next();return}day=alt}
    queue.shift();given++;const y0=used[day];used[day]+=t.h;placed.push({...t,day,y0,fall:0,land:0});streakOk=day<=t.dl?streakOk+1:0;
    const ok=day<=t.dl;const pts=t.h*(ok?20:5);score+=pts;if(ok)onTime++;else late++;
    const cx=GX+day*CW+CW/2,cy=GY+(y0+t.h/2)*ROW;
    if(ok){SFX.ok();pop(`+${pts}`,cx,cy-6,P.gold);if(streakOk>=3)pop(`마감 준수 ${streakOk}연속!`,VW/2,GY+HOURS*ROW+12,P.green)}else{SFX.late();pop(`지각 +${pts}`,cx,cy-6,'#ffb0bc');say='앗, 마감 지났다…';sayT=1.6}
    SFX.drop();burst(cx,GY+(y0+t.h)*ROW,t.d,8,60);
    if(used[day]===HOURS){fullDays++;score+=80;fullAnim[day]=1.2;walkers.push({day,t:0});SFX.full();flash=.35;flashCol='255,212,71';pop('칼퇴! +80',cx,GY+HOURS*ROW-40,P.green,1);say=`${DAYN[day]}요일 칼퇴다!`;sayT=1.6;burst(cx,GY+HOURS*ROW/2,P.gold,24,110)}
    else if(auto){say='시간이 없어서 아무 데나…';sayT=1.6}
    next()}
  function next(){taskT=0;ticked=-1;refill();if(!cur()||used.every(u=>u>=HOURS))finishRun();   // 일을 다 넣었거나 주간표가 꽉 차면 끝
    else if(cur()&&!fits(cursor,cur())){const d=[0,1,2,3,4].find(d=>fits(d,cur()));if(d!=null)cursor=d}}
  /* ---------- 블록 그리기 ---------- */
  function block(t,x,y,w,h,alpha){g.save();g.globalAlpha=alpha==null?1:alpha;R(g,x,y,w,h,P.ink);R(g,x+1,y+1,w-2,h-2,t.c);R(g,x+1,y+1,w-2,2,'rgba(255,255,255,.45)');R(g,x+1,y+h-3,w-2,2,t.d);R(g,x+1,y+1,3,h-2,t.d);
    if(h>=14){g.font=`9px ${FK}`;g.fillStyle=P.ink;g.textAlign='center';g.textBaseline='top';const lines=t.n.length>4?[t.n.slice(0,t.n.indexOf(' ')>0?t.n.indexOf(' '):3),t.n.slice(t.n.indexOf(' ')>0?t.n.indexOf(' ')+1:3)]:[t.n];
      if(h<24)g.fillText(t.n.replace(' ',''),x+w/2+1,y+h/2-5);else lines.forEach((ln,i)=>g.fillText(ln,x+w/2+1,y+5+i*10))}
    g.restore()}
  function dlTag(t,x,y){R(g,x,y,26,10,P.ink);R(g,x+1,y+1,24,8,'#fff');text(`~${DAYN[t.dl]}`,x+13,y+1,8,P.red,{align:'center'})}
  /* ---------- 사람(신입, 2-A와 같은 모습) ---------- */
  function clerk(x,y,t){const r=(a,b,w,h,c)=>R(g,x+a,y+b,w,h,c);const sad=say&&say.includes('지났')&&sayT>0,happy=say&&say.includes('칼퇴')&&sayT>0;
    r(-9,-20,19,20,P.ink);r(-8,-19,17,19,'#fff');r(-8,-19,4,19,'#e6e1ef');r(-1,-19,3,10,'#2f478f');r(3,-14,5,6,P.ink);r(4,-13,3,4,P.cyan);
    r(-9,-36,19,17,P.ink);r(-8,-35,17,15,'#ffd9b8');r(-8,-35,17,5,'#2a1a2e');r(-9,-33,3,7,'#2a1a2e');r(8,-33,2,5,'#2a1a2e');
    if(sad){r(-4,-27,3,1,P.ink);r(3,-27,3,1,P.ink);r(-1,-23,3,1,P.ink);r(10,-34,2,4,P.cyan)}else if(happy){r(-4,-28,3,1,P.ink);r(3,-28,3,1,P.ink);r(-2,-23,5,1,P.ink);r(-1,-22,3,1,P.red)}else{r(-4,-28,2,2,P.ink);r(3,-28,2,2,P.ink);r(-1,-23,3,1,P.ink)}
    r(-7,-24,2,1,'#ff9aa8');r(6,-24,2,1,'#ff9aa8')}
  /* ---------- 화면 ---------- */
  const bounce=k=>{const n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984375};
  function drawBoard(t){g.drawImage(BG,0,0);
    const c=cur(),play=phase==='play';
    for(let d=0;d<DAYS;d++){const x=GX+d*CW;const full=used[d]>=HOURS,sel=d===cursor&&play;
      /* 지금 일 기준: 마감 안(초록) / 늦음(빨강 빗금) */
      if(c&&play&&!full){if(d<=c.dl){g.fillStyle='rgba(60,184,120,.09)';g.fillRect(x+1,GY,CW-1,HOURS*ROW)}
        else{g.fillStyle='rgba(232,74,95,.08)';g.fillRect(x+1,GY,CW-1,HOURS*ROW);g.fillStyle='rgba(232,74,95,.16)';for(let k=-HOURS*ROW;k<CW;k+=8)for(let yy=0;yy<HOURS*ROW;yy+=2){const xx=k+yy/2;if(xx>=1&&xx<CW-1)g.fillRect(x+Math.round(xx),GY+yy,1,1)}}}
      if(sel&&!full){g.fillStyle=`rgba(255,212,71,${.16+.06*Math.sin(t*6)})`;g.fillRect(x+1,GY,CW-1,HOURS*ROW)}
      if(fullAnim[d]>0){g.fillStyle=`rgba(120,230,160,${fullAnim[d]*.4})`;g.fillRect(x+1,GY,CW-1,HOURS*ROW)}
      /* 요일 탭: 칼퇴면 초록 · 고른 칸은 금색 · 늦는 날은 빨간 점 */
      const tabC=full?P.green:sel?P.gold:'#e8e2f4';R(g,x+1,GY-15,CW-1,14,P.ink);R(g,x+2,GY-14,CW-3,12,tabC);R(g,x+2,GY-14,CW-3,2,'rgba(255,255,255,.5)');
      text(DAYN[d],x+CW/2,GY-13,10,full?'#fff':P.ink,{align:'center'});
      if(c&&play&&!full&&d>c.dl)R(g,x+CW-7,GY-12,3,3,P.red);
      /* 남은 시간 막대 */
      const fr=used[d]/HOURS;R(g,x+3,GY+HOURS*ROW+3,CW-6,3,'#e3dccd');R(g,x+3,GY+HOURS*ROW+3,Math.round((CW-6)*fr),3,full?P.green:'#b8a4f0')}
    for(const b of placed){const k=bounce(b.fall),x=GX+b.day*CW+2,ty=GY+b.y0*ROW+1,y=ty-(1-k)*(ty-GY+40);const sq=b.land>0?Math.round(b.land*6):0;
      block(b,x-Math.floor(sq/2),y+sq,CW-4+sq,b.h*ROW-1-sq);if(b.fall>=1&&b.day>b.dl){text('지각',x+CW-6,y+b.h*ROW-12,8,P.red,{align:'right',outline:1,oc:'#fff'})}}
    /* 칼퇴 도장(쾅) */
    for(let d=0;d<DAYS;d++)if(used[d]>=HOURS){const x=GX+d*CW+CW/2,k=Math.max(0,fullAnim[d]-.8)/.4,sc=1+k*1.6;g.save();g.translate(x,GY+HOURS*ROW-18);g.rotate(-.22);g.scale(sc,sc);g.globalAlpha=1-k*.6;
      g.fillStyle='rgba(255,255,255,.7)';g.fillRect(-16,-8,32,16);g.strokeStyle=P.green;g.lineWidth=2;g.strokeRect(-16,-8,32,16);g.lineWidth=1;g.strokeRect(-13,-5,26,10);g.font=`10px ${FK}`;g.fillStyle=P.green;g.textAlign='center';g.textBaseline='middle';g.fillText('칼퇴',0,1);g.restore()}
    /* 퇴근하는 미니 신입 */
    for(const w of walkers){const x0=GX+w.day*CW+6,x=x0+w.t*34,y=GY+HOURS*ROW-2,f=Math.floor(w.t*8)%2;if(w.t>.3){R(g,x-3,y-14,7,8,P.ink);R(g,x-2,y-13,5,6,'#fff');R(g,x-3,y-20,7,7,P.ink);R(g,x-2,y-19,5,5,'#ffd9b8');R(g,x-2,y-19,5,2,'#2a1a2e');R(g,x-6,y-13,3,5,'#e07a3c');R(g,x-2+f,y-6,2,6,P.ink);R(g,x+1-f,y-6,2,6,P.ink);if(w.t<1.6)text('퇴근~',x+6,y-30,8,P.green,{outline:1,oc:'#fff'})}}
    /* 놓일 자리 미리보기 */
    if(c&&play){const ok=fits(cursor,c);const x=GX+cursor*CW+2,y=GY+used[cursor]*ROW+1;
      if(ok){g.save();g.globalAlpha=.3+.2*Math.sin(t*8);block(c,x,y,CW-4,c.h*ROW-1);g.restore();g.strokeStyle=cursor<=c.dl?P.green:P.red;g.setLineDash([3,2]);g.strokeRect(x+.5,y+.5,CW-5,c.h*ROW-2);g.setLineDash([]);
        text(cursor<=c.dl?`+${c.h*20}`:`지각 +${c.h*5}`,x+(CW-4)/2,y+c.h*ROW/2-6,9,cursor<=c.dl?'#1b6b3a':P.red,{align:'center',outline:1,oc:'#fff'})}
      else{text('✕',GX+cursor*CW+CW/2,GY+HOURS*ROW-24,18,P.red,{align:'center',outline:1})}
    }
    /* 계획표 아래 메모: 이번 주 목표 */
    R(g,GX,GY+HOURS*ROW+10,CW*DAYS,1,P.grid);
    R(g,150,284,80,26,P.ink);R(g,151,285,78,24,'#fff59a');R(g,151,285,78,3,'#ffe066');R(g,188,281,4,5,P.red);
    text('목표: 칼퇴 5일',190,289,9,'#6b5a20',{align:'center'});for(let i=0;i<5;i++){R(g,160+i*12,300,9,6,P.ink);R(g,161+i*12,301,7,4,i<fullDays?P.green:'#f3e6a8')}
    R(g,12,284,128,26,P.ink);R(g,13,285,126,24,'#fffdf6');text(c&&play?`${c.n} · ${c.h}시간 · ${DAYN[c.dl]}요일까지`:'월요일 아침 9시',76,291,9,P.ink,{align:'center'})}
  function drawTray(t){box(4,322,232,56,P.cream);
    const c=cur();if(c){/* 포스트잇 */const bob=Math.round(Math.sin(t*3)*1);R(g,9,326+bob,104,46,P.ink);R(g,10,327+bob,102,44,'#fff59a');R(g,10,327+bob,102,4,'#ffe066');R(g,58,323+bob,5,5,P.red);R(g,59,323+bob,2,2,'#ffb0bc');
      text('지금 넣을 일',14,332+bob,8,'#8a7a30');block(c,14,342+bob,44,Math.max(18,c.h*9));text(`${c.h}시간`,62,343+bob,11,P.ink);dlTag(c,62,357+bob);
      /* 원형 타이머 */const left=Math.max(0,LIMIT-taskT),fr=left/LIMIT,cx=101,cy=350+bob;g.fillStyle=P.ink;g.beginPath();g.arc(cx,cy,9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,8,0,7);g.fill();
      g.fillStyle=left<2?(Math.floor(t*8)%2?P.red:'#ff9aa8'):P.cyan;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,7,-Math.PI/2,-Math.PI/2+fr*Math.PI*2);g.closePath();g.fill();text(String(Math.ceil(left)),cx,cy-4,8,P.ink,{align:'center',num:1})}
    text('다음',122,327,9,'#6b5f80');for(let i=1;i<3;i++){const q=queue[i];if(!q)continue;const x=122+(i-1)*56;R(g,x-1,336,54,36,P.ink);R(g,x,337,52,34,'#fffdf6');block(q,x+3,340,46,Math.max(12,q.h*8),.9);text(`${q.h}h · ~${DAYN[q.dl]}`,x+26,340+Math.max(12,q.h*8)+1,8,P.red,{align:'center'})}
    text(`남은 일 ${Math.max(0,TOTAL-given)}`,VW-10,382,9,'#fff',{align:'right',outline:1});
    clerk(22,398,t);if(say&&sayT>0){box(36,380,120,18,'#fff');text(say,96,384,10,P.ink,{align:'center'})}
    else text('← → 요일 · ↓ 넣기',96,385,9,'rgba(255,240,220,.85)',{align:'center'})}
  function drawHUD(){R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.round(score)).padStart(4,'0'),5,11,10,'#fff',{num:1});
    text(`칼퇴 ${fullDays}/5`,VW/2,4,11,'#9ff0b8',{align:'center'});
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`○${onTime}`,VW-26,4,9,'#9ff0b8',{align:'right',num:1});text(`✕${late+gaveUp}`,VW-26,12,9,'#ffb0bc',{align:'right',num:1})}
  function drawPlay(t){drawBoard(t);drawTray(t);
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*16;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:11,p.col,{align:'center',outline:1})}}
  const demo=[{...TASKS[1],day:0,y0:0},{...TASKS[5],day:0,y0:1},{...TASKS[2],day:1,y0:0},{...TASKS[6],day:2,y0:0},{...TASKS[3],day:3,y0:0},{...TASKS[0],day:4,y0:0},{...TASKS[4],day:4,y0:1}];
  function drawTitle(t){g.drawImage(BG,0,0);for(const b of demo)block(b,GX+b.day*CW+2,GY+b.y0*ROW+1,CW-4,b.h*ROW-1);
    const bob=Math.round(Math.sin(t*2)*2);
    box(14,96,212,74,P.cream);text('신입사원 첫 출근!',VW/2,102+bob,11,'#6b5f80',{align:'center'});
    text('첫 주',74,116+bob,32,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('일정 짜기',158,116+bob,32,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    text(best?`BEST ${best}`:'S 900 · A 750 · B 550',VW/2,155,8,'#6b5f80',{align:'center',num:1});
    box(14,176,212,98,P.cream);
    [['일을 요일 칸에 넣으면 9시부터 쌓여요',P.ink],['마감 요일 안에 넣기 (~수 = 수요일까지)',P.red],['하루 8시간 딱 채우면 칼퇴! +80',P.green],['한 일에 6초 · 넘으면 아무 데나 들어가요',P.blue],['← → 요일 고르기 · ↓ 넣기 · 칸 누르기',P.purple]].forEach((l,i)=>text(l[0],22,182+i*17,10,l[1]));
    clerk(22,398,t);R(g,0,378,VW,22,'rgba(27,23,38,.45)');if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2+14,381,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){drawBoard(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,52,196,256,P.cream);text('첫 주 끝! 금요일 6시',VW/2,62,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,84,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'완벽한 일정! 팀장님이 칭찬했다',A:'일 잘하는 신입이 왔다!',B:'바빴지만 그럭저럭 해냈다',C:'첫 주부터 야근 지옥…'}[gr],VW/2,178,12,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),200);row('마감 지킴',String(onTime),216);row('지각 처리',String(late),232);row('포기',String(gaveUp),248);row('칼퇴한 날',`${fullDays}/5`,264);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,282,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,316,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'출근!';text(n,VW/2,150,countN>0?56:40,countN>0?'#fff':P.gold,{align:'center',num:countN>0?1:0,outline:3})}}
    g.restore();if(flash>0){g.fillStyle=`rgba(${flashCol},${Math.min(.4,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!BG&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!BG)buildArt();
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.sel();else if(countN<0){phase='play';refill();taskT=0}}}
    if(phase==='play'){taskT+=dt;const sec=Math.ceil(LIMIT-taskT);if(sec<=3&&sec!==ticked){ticked=sec;SFX.tick()}if(taskT>=LIMIT)place(cursor,true)}
    if(phase==='end')endT+=dt;
    sayT=Math.max(0,sayT-dt);for(let d=0;d<DAYS;d++)fullAnim[d]=Math.max(0,fullAnim[d]-dt);
    for(const b of placed){if(b.fall<1){b.fall=Math.min(1,b.fall+dt*4.2);if(b.fall>=1){b.land=.25;shake=Math.max(shake,1.5)}}b.land=Math.max(0,b.land-dt)}
    for(const w of walkers)w.t+=dt;for(let i=walkers.length-1;i>=0;i--)if(walkers[i].t>2.2)walkers.splice(i,1);
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function finishRun(){if(phase==='end')return;phase='end';endT=0;score=Math.round(score);isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c2c_best',score)}catch(e){}}SFX.win()}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{onTime,late,gaveUp,fullDays}})}
  /* ---------- 조작 ---------- */
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const onKey=e=>{const k=e.key;if(['ArrowLeft','a','A'].includes(k)){e.preventDefault();if(phase==='play'){cursor=Math.max(0,cursor-1);SFX.move()}return}
    if(['ArrowRight','d','D'].includes(k)){e.preventDefault();if(phase==='play'){cursor=Math.min(4,cursor+1);SFX.move()}return}
    if(['ArrowDown','s','S',' ','Enter'].includes(k)){e.preventDefault();if(e.repeat)return;if(!press()&&phase==='play')place(cursor,false);return}
    if('12345'.includes(k)&&k.length===1&&phase==='play'){cursor=+k-1;place(cursor,false)}
    if(k==='m'||k==='M'){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);
  cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*VW,py=(e.clientY-r.top)/r.height*VH;
    if(phase==='play'){if(py>=GY-16&&py<=GY+HOURS*ROW+4&&px>=GX&&px<GX+CW*DAYS){const d=Math.floor((px-GX)/CW);if(d!==cursor){cursor=d}place(d,false)}return}
    press()};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},cur,used:()=>used,place,press,get cursor(){return cursor}};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c2c={id:'c2c',title:'🗓️ 첫 주 일정 짜기',run};
})();
