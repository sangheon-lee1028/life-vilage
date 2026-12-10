/* ===== 🤫 선생님 몰래 매점 가기 (공통 미니게임 1-C) — 도트 게임판 =====
 * 수업 시간. 선생님이 칠판에 판서하는 동안(분필 소리 딱딱) 누르고 있으면 살금살금 걷고, 떼면 멈춘다.
 * 자리 → 교실 뒤 → 뒷문까지 가면 매점에서 빵을 사 오고, 빵을 들고 다시 자리로 돌아오면 빵 +1.
 *   · 분필 소리가 멈추고 선생님 어깨가 들썩이면 곧 돌아본다(약 0.45초)
 *   · 돌아봤을 때 움직이고 있으면 걸린다 → 분필이 날아오고, 들고 있던 빵은 뺏기고, 자리로 돌아간다
 *   · 20초부터 '돌아보는 척'(페이크), 30초부터 빠르게 돌아보기, 반장이 손 들면(!) 곧 돌아본다
 * 점수: 빵 1개 100 · 아슬아슬하게 멈춤(돌아보기 직전 0.25초 안) +10 · 걸리면 -30. 1분.
 * 등급(가져온 빵): S 3개 이상 · A 2개 · B 1개 · C 0개
 * 조작: 누르고 있기(마우스·터치·Space·→) = 걷기, 떼기 = 멈추기
 * 1-A·1-B·1-D 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400,TIME=60;
const GRADES=[['S',3],['A',2],['B',1],['C',0]];   // 등급은 가져온 빵 개수로(점수는 따로 보여 준다)
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  wall:'#f0e6cc',wall2:'#ddcfae',board:'#2f5a46',board2:'#244a39',floor:'#c99a64',floor2:'#b5844f',desk:'#d9a86a',desk2:'#a8744a'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
/* 걷는 길: 자리 → 교실 뒤 → 오른쪽 통로 → 뒷문 */
const PATH=[[34,318],[34,334],[208,334],[208,214],[226,214]];
const SEGL=PATH.slice(1).map((p,i)=>Math.hypot(p[0]-PATH[i][0],p[1]-PATH[i][1]));const TOTL=SEGL.reduce((a,b)=>a+b,0);
const BOARD_TEXT='중간고사 범위: 1단원~7단원 · 수행평가 다음 주 · 숙제 꼭 해 오기 ';
const CSS=`#mgc1c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc1c canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc1c';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},chalk:()=>bl(2400+Math.random()*800,.02,'square',.018),step:()=>bl(160,.02,'triangle',.02),
    warn:()=>bl(420,.08,'triangle',.04,360),turn:()=>{bl(300,.08,'square',.05);bl(200,.1,'square',.05,0,.06)},caught:()=>{bl(880,.06,'square',.06);bl(220,.3,'sawtooth',.07,80,.05)},
    boing:()=>bl(600,.25,'triangle',.07,120),buy:()=>[784,988,1318].forEach((f,i)=>bl(f,.06,'square',.04,0,i*.05)),bread:()=>[523,659,784,1046].forEach((f,i)=>bl(f,.08,'square',.05,0,i*.06)),
    near:()=>bl(1200,.06,'triangle',.04,1600),hand:()=>{bl(900,.05,'square',.04);bl(900,.05,'square',.04,0,.1)},tick:()=>bl(1300,.025,'square',.025),
    win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1))};
  /* ---------- 배경(교실) ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  let BG=null;
  function buildArt(){BG=mk(VW,VH,x=>{
    R(x,0,0,VW,VH,P.wall);for(let yy=24;yy<120;yy+=10)R(x,0,yy,VW,1,P.wall2);
    /* 칠판 */
    R(x,36,30,168,58,P.ink);R(x,37,31,166,56,'#8a5a36');R(x,40,34,160,50,P.board);R(x,40,34,160,2,P.board2);R(x,40,82,160,4,'#7a5236');R(x,60,83,10,2,'#fff');R(x,80,83,6,2,'#ffd447');
    /* 시계 · 급훈 */
    R(x,210,34,20,20,P.ink);R(x,211,35,18,18,'#fff');R(x,219,38,2,7,P.ink);R(x,219,44,6,2,P.ink);
    R(x,6,34,24,40,P.ink);R(x,7,35,22,38,'#fff');x.font=`8px ${FK}`;x.fillStyle=P.ink;x.textAlign='center';x.textBaseline='top';x.fillText('급훈',18,37);x.fillText('성실',18,50);x.fillText('정직',18,60);
    /* 바닥 */
    R(x,0,118,VW,2,P.ink);R(x,0,120,VW,VH-120,P.floor);for(let yy=128;yy<VH;yy+=12)R(x,0,yy,VW,1,P.floor2);for(let yy=120;yy<VH;yy+=24)for(let xx=(yy/24)%2*20;xx<VW;xx+=40)R(x,xx,yy,1,12,P.floor2);
    /* 교탁 */
    R(x,98,120,44,22,P.ink);R(x,99,121,42,20,'#8a5a36');R(x,99,121,42,3,'#a8744a');
    /* 오른쪽 벽 뒷문 + 매점 표지 */
    R(x,228,186,12,52,P.ink);R(x,229,187,11,50,'#7a5236');R(x,231,210,3,3,'#ffd447');
    R(x,196,176,30,12,P.ink);R(x,197,177,28,10,P.green);x.font=`8px ${FK}`;x.fillStyle='#fff';x.textAlign='center';x.fillText('매점→',211,178);
    /* 아래 안내판 바탕 */
    R(x,0,350,VW,2,P.ink);R(x,0,352,VW,VH-352,'#3a2f4a')})}
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,breads=0,caught=0,nears=0,best=0,hold=false;
  let pos=0,dir=1,carry=false,shop=0,stun=0,walkT=0,stepT=0,lastMoveT=-9;
  let tstate='write',tT=0,tDur=2,boardN=0,chalkT=0,fake=false,snitch=0,thrown=null,shake=0,flash=0,endT=0,isBest=false,countN=3,countT=0,hurry=-1,say='',sayT=0;
  try{best=+(localStorage.getItem('c1c_best')||0)}catch(e){}
  const parts=[],pops=[];
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  const lv=()=>Math.min(1,elapsed/TIME);
  /* 길 위 위치 → 좌표 */
  function at(p){let d=p*TOTL;for(let i=0;i<SEGL.length;i++){if(d<=SEGL[i]){const a=PATH[i],b=PATH[i+1],k=d/SEGL[i];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}d-=SEGL[i]}return PATH[PATH.length-1]}
  /* 선생님 상태: write(판서) → warn(분필 멈춤·어깨 들썩) → look(돌아봄) → write …  (fake: warn 뒤에 다시 write) */
  function nextTeacher(){const L=lv();
    if(tstate==='write'){tstate='warn';tT=0;fake=elapsed>20&&Math.random()<.3;tDur=fake?.55:Math.max(.3,.48-.12*L);SFX.warn()}
    else if(tstate==='warn'){if(fake){tstate='write';tT=0;tDur=.8+Math.random()*1.6}else{tstate='look';tT=0;tDur=1.1+Math.random()*.9;SFX.turn();checkSeen()}}
    else if(tstate==='look'){tstate='write';tT=0;tDur=Math.max(1,2.6-1.2*L)+Math.random()*(elapsed>30?1.4:2)}}
  function checkSeen(){if(stun>0||shop>0)return;const moving=hold&&T-lastMoveT<.06;
    if(moving){getCaught()}else if(T-lastMoveT<.25&&pos>0.01){nears++;score+=10;SFX.near();const [x,y]=at(pos);pop('아슬아슬 +10',x,y-36,P.cyan)}}
  function getCaught(){caught++;const c=Math.min(30,score);score-=c;SFX.caught();shake=6;flash=.45;const [x,y]=at(pos);thrown={x0:120,y0:112,x1:x,y1:y-26,t:0};say='거기 너!';sayT=1.4;stun=1.4;
    if(carry){carry=false;pop('빵 압수…',x,y-44,P.red,1)}pop(c?`-${c}`:'걸렸다!',x,y-30,P.red,1)}
  /* ---------- 그림: 선생님(뒷모습/앞모습) ---------- */
  function teacher(t){const x=120,y=118;const look=tstate==='look',warn=tstate==='warn';const r=(a,b,w,h,c)=>R(g,x+a,y+b,w,h,c);
    const sh=warn?Math.round(Math.sin(t*40)):0;
    r(-9,-26,18,26,P.ink);r(-8,-25,16,24,'#5a6a8a');r(-8,-25,16,3,'#6f80a2');r(-10,-24+sh,3,12,P.ink);r(7,-24-sh,3,12,P.ink);                    // 몸·팔
    r(-8,-40,16,15,P.ink);r(-7,-39,14,13,'#ffd9b8');
    if(look){r(-7,-39,14,4,'#3a2620');r(-5,-33,4,3,P.ink);r(1,-33,4,3,P.ink);r(-4,-32,2,1,'#cfe9f5');r(2,-32,2,1,'#cfe9f5');r(-1,-32,2,1,P.ink);       // 안경
      if(stun>0&&say){r(-4,-36,3,1,P.ink);r(1,-36,3,1,P.ink);r(-3,-28,6,2,P.ink)}else r(-2,-28,4,1,P.ink);
      r(-2,-24,4,8,'#fff');r(-1,-24,2,6,P.red)}
    else{r(-7,-39,14,11,'#3a2620');r(-8,-34,2,4,'#ffd9b8');r(6,-34,2,4,'#ffd9b8');                                                                    // 뒷머리
      const armUp=tstate==='write'?Math.round(Math.sin(t*14)*2):0;R(g,x+9,y-34+armUp,3,10,P.ink);R(g,x+10,y-36+armUp,2,3,'#fff')}                       // 분필 든 손
    if(warn){text(fake?'?':'!?',x+12,y-52,12,P.yellow,{outline:1})}
    if(look&&!(stun>0&&say))text('…',x+10,y-50,11,'#fff',{outline:1})}
  /* 반 친구들(책상) */
  const DESKS=[[66,168],[120,168],[174,168],[66,214],[120,214],[174,214],[66,260],[120,260],[174,260]];
  function classmates(t){DESKS.forEach(([x,y],i)=>{const look=tstate==='look';const doze=i%4===1;const pres=i===4;
      R(g,x-14,y-2,28,12,P.ink);R(g,x-13,y-1,26,10,P.desk);R(g,x-13,y-1,26,2,'#e8c088');R(g,x-12,y+9,2,8,P.ink);R(g,x+10,y+9,2,8,P.ink);
      const hx=x,hy=y-12;R(g,hx-7,hy-9,14,13,P.ink);R(g,hx-6,hy-8,12,11,['#2a1a2e','#4a3226','#1a1a1a','#6b3a2a'][i%4]);
      if(doze&&!look){R(g,hx-6,hy-2,12,5,'#ffd9b8');text('z',hx+8,hy-14-Math.floor((t*3+i)%3)*3,8,'#9a8fb0')}
      else R(g,hx-4,hy+1,8,2,'#ffd9b8');
      R(g,x-8,y+1,10,6,'#fff');R(g,x-7,y+2,8,1,P.blue);
      if(pres){R(g,hx-11,hy-18,6,6,P.ink);R(g,hx-10,hy-17,4,4,P.gold);if(snitch>0){R(g,hx+6,hy-22,3,14,P.ink);R(g,hx+6,hy-24,4,4,'#ffd9b8');text('선생님!',hx+12,hy-34,9,P.red,{outline:1,oc:'#fff'})}}});}
  /* 주인공(살금살금) */
  function player(t){if(shop>0)return;const [x,y]=at(pos);const moving=hold&&stun<=0&&T-lastMoveT<.06;const f=moving?Math.floor(walkT*10)%2:0;const crouch=moving?2:0;
    const fx=dir;const r=(a,b,w,h,c)=>R(g,x+a*fx-(fx<0?w-1:0),y+b,w,h,c);
    R(g,x-6,y,13,2,'rgba(0,0,0,.25)');
    r(-3+f,-6,3,6,P.ink);r(1-f,-6,3,6,P.ink);
    r(-5,-15+crouch,10,9,P.ink);r(-4,-14+crouch,8,7,'#3d5aa8');r(1,-14+crouch,2,4,'#fff');r(-7,-14+crouch,3,7,P.ink);r(-6,-13+crouch,1,5,'#e07a3c');
    r(-5,-25+crouch,10,10,P.ink);r(-4,-24+crouch,8,8,'#ffd5b0');r(-5,-26+crouch,10,4,P.ink);r(-4,-25+crouch,8,3,'#4a3226');
    if(stun>0){r(1,-21+crouch,1,1,P.ink);r(3,-21+crouch,1,1,P.ink);r(2,-20+crouch,1,1,P.ink);for(let i=0;i<3;i++){const a=t*6+i*2.1;R(g,x+Math.cos(a)*8-1,y-30+Math.sin(a)*2,2,2,P.gold)}}
    else{r(2,-21+crouch,1,2,P.ink);if(moving)r(-1,-28+crouch,2,1,'rgba(255,255,255,.7)')}
    if(carry){R(g,x-6,y-36+crouch,13,7,P.ink);R(g,x-5,y-35+crouch,11,5,'#e0a050');R(g,x-4,y-35+crouch,9,2,'#f8d088')}
    if(moving&&Math.floor(t*8)%2)text('살금',x+8,y-30,8,'rgba(255,255,255,.85)')}
  /* ---------- 화면 ---------- */
  function drawPlay(t){g.drawImage(BG,0,0);
    /* 칠판 글씨(판서할수록 늘어난다) */
    g.font=`9px ${FK}`;g.fillStyle='#e8f4ec';g.textAlign='left';g.textBaseline='top';const s=BOARD_TEXT.slice(0,Math.floor(boardN)%BOARD_TEXT.length);const lines=[s.slice(0,16),s.slice(16,32),s.slice(32,48)];lines.forEach((ln,i)=>g.fillText(ln,46,38+i*14));
    teacher(t);classmates(t);
    /* 길 표시(희미한 점선) */
    for(let p=0;p<1;p+=.03){const [x,y]=at(p);R(g,x,y+3,2,1,'rgba(90,60,30,.25)')}
    /* 자리 */
    R(g,20,302,28,12,P.ink);R(g,21,303,26,10,P.desk);R(g,21,303,26,2,'#e8c088');text('내 자리',34,316,8,'#6b4a2a',{align:'center'});
    player(t);
    if(shop>0){text('매점 다녀오는 중…',200,240,9,'#fff',{align:'center',outline:1})}
    if(thrown){const k=Math.min(1,thrown.t/.35),x=thrown.x0+(thrown.x1-thrown.x0)*k,y=thrown.y0+(thrown.y1-thrown.y0)*k-Math.sin(k*Math.PI)*24;R(g,x-2,y-1,5,3,P.ink);R(g,x-1,y,3,1,'#fff')}
    if(say&&sayT>0){box(132,76,64,18,'#fff');text(say,164,80,10,P.red,{align:'center'})}
    for(const p of parts){g.fillStyle=p.col;const s2=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s2,s2)}
    for(const p of pops){const yy=p.y-(1-p.life)*16;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?13:10,p.col,{align:'center',outline:1})}
    drawPanel(t)}
  function drawPanel(t){
    /* 선생님 눈 표시 */
    const look=tstate==='look',warn=tstate==='warn';const ec=look?P.red:warn?P.yellow:P.green;
    R(g,8,358,44,34,P.ink);R(g,9,359,42,32,'#2b2440');R(g,14,366,32,16,P.ink);R(g,15,367,30,14,look?'#fff':'#5a5070');if(look){R(g,24,369,12,10,P.ink);R(g,26,371,4,4,'#fff')}else{R(g,15,373,30,2,'#8a80a0')}
    text(look?'보는 중!':warn?'위험!':'판서 중',30,382,8,ec,{align:'center'});
    /* 누르기 버튼 */
    const pressed=hold&&phase==='play';R(g,58,358,120,34,P.ink);R(g,59,359+(pressed?2:0),118,32-(pressed?2:0),pressed?'#4a8a5a':'#5a6a8a');R(g,59,359+(pressed?2:0),118,3,'rgba(255,255,255,.3)');
    text(pressed?'살금살금…':'누르고 있으면 걷기',118,368,11,'#fff',{align:'center',outline:1});
    /* 빵 개수 */
    R(g,184,358,48,34,P.ink);R(g,185,359,46,32,'#2b2440');R(g,190,366,14,8,P.ink);R(g,191,367,12,6,'#e0a050');R(g,192,367,10,2,'#f8d088');text(`×${breads}`,220,366,12,'#fff',{align:'center',num:1});
    text(carry?'빵 들고 귀환!':dir>0?'뒷문으로 →':'← 자리로',208,381,8,carry?P.gold:'#c8c0dc',{align:'center'})}
  function drawHUD(){R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    const left=Math.max(0,TIME-elapsed),bw=86,bx=VW/2-bw/2;R(g,bx,12,bw,5,P.ink2);R(g,bx,12,Math.round(bw*left/TIME),5,left<10&&Math.floor(T*6)%2?P.red:P.green);
    text(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,VW/2,2,10,left<10?'#ffb0bc':'#fff',{align:'center',num:1});
    const gr=gradeOf(breads);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`✕${caught}`,VW-26,8,9,'#ffb0bc',{align:'right',num:1})}
  function drawTitle(t){tstate=Math.floor(t/1.6)%3===2?'look':'write';boardN=t*4;drawPlay(t);
    const bob=Math.round(Math.sin(t*2)*2);box(12,128,216,170,P.cream);
    text('4교시 수학 시간… 배고프다',VW/2,136+bob,11,'#6b5f80',{align:'center'});
    text('선생님 몰래',VW/2,150+bob,30,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('매점 가기',VW/2,182+bob,30,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    [['누르고 있으면 살금살금 · 떼면 멈춤',P.ink],['분필 소리가 멈추면 위험!',P.yellow],['돌아볼 때 움직이면 걸려요',P.red],['빵 들고 자리로 돌아오면 +1',P.green],['반장이 손 들면 곧 돌아봐요',P.purple]].forEach((l,i)=>text(l[0],24,218+i*14,10,l[1]));
    text(best?`BEST ${best}`:'빵 S 3개 · A 2개 · B 1개',VW/2,288,8,'#6b5f80',{align:'center',num:1});
    R(g,0,352,VW,48,'#3a2f4a');if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,368,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){drawPlay(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(breads),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,48,196,252,P.cream);text('딩동댕~ 점심시간!',VW/2,58,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,78,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    for(let i=0;i<Math.min(8,breads);i++){const x=VW/2-((Math.min(8,breads)-1)*14)/2+i*14;R(g,x-6,174,13,8,P.ink);R(g,x-5,175,11,6,'#e0a050');R(g,x-4,175,9,2,'#f8d088')}
    text({S:'매점 VIP! 반 친구들 몫까지 챙겼다',A:'배부르게 먹었다!',B:'겨우 빵 몇 개…',C:'분필만 실컷 맞았다…'}[gr],VW/2,188,12,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),208);row('가져온 빵',String(breads),224);row('걸린 횟수',String(caught),240);row('아슬아슬',String(nears),256);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,274,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,308,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'시작!';text(n,VW/2,150,countN>0?56:40,countN>0?'#fff':P.gold,{align:'center',num:countN>0?1:0,outline:3})}
      if(elapsed>TIME-10&&elapsed<TIME-8.5&&Math.floor(t*8)%2)text('종 치기 10초 전!',VW/2,130,18,'#ffb0bc',{align:'center',outline:2})}
    g.restore();if(flash>0){g.fillStyle=`rgba(255,80,100,${Math.min(.45,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!BG&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!BG)buildArt();
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.sel();else if(countN<0){phase='play';tstate='write';tT=0;tDur=2.2}}}
    if(phase==='play')update(dt);
    if(phase==='end')endT+=dt;
    if(thrown){thrown.t+=dt;if(thrown.t>=.35&&!thrown.hit){thrown.hit=true;SFX.boing();burst(thrown.x1,thrown.y1,'#fff',10,70)}if(thrown.t>.8)thrown=null}
    sayT=Math.max(0,sayT-dt);
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function update(dt){elapsed+=dt;const left=TIME-elapsed;if(left<10&&Math.floor(left)!==hurry){hurry=Math.floor(left);SFX.tick()}
    if(elapsed>=TIME){elapsed=TIME;finishRun();return}
    /* 선생님 */
    tT+=dt;if(tstate==='write'){boardN+=dt*4;chalkT-=dt;if(chalkT<=0){chalkT=.09+Math.random()*.08;SFX.chalk()}}
    if(snitch>0){snitch-=dt;if(snitch<=0&&tstate==='write'){tstate='warn';tT=0;fake=false;tDur=.3;SFX.warn()}}
    else if(tstate==='write'&&elapsed>25&&tT>.8&&Math.random()<dt*.06){snitch=.6;SFX.hand()}
    if(tT>=tDur)nextTeacher();
    if(tstate==='look'&&hold&&stun<=0&&shop<=0&&pos>0.001&&!(say&&sayT>0))getCaught();
    /* 주인공 */
    if(stun>0){stun-=dt;if(stun<=0){pos=0;dir=1}return}
    if(shop>0){shop-=dt;if(shop<=0){carry=true;dir=-1;SFX.buy();const [x,y]=at(1);pop('빵 GET!',x-10,y-34,P.gold,1)}return}
    if(hold){const sp=.2;pos+=dir*sp*dt;lastMoveT=T;walkT+=dt;stepT-=dt;if(stepT<=0){stepT=.22;SFX.step()}
      if(dir>0&&pos>=1){pos=1;shop=1.1}
      if(dir<0&&pos<=0){pos=0;dir=1;if(carry){carry=false;breads++;score+=100;SFX.bread();burst(34,300,P.gold,20,90);pop('빵 +1! +100',34,280,P.gold,1)}}}}
  function finishRun(){if(phase==='end')return;phase='end';endT=0;hold=false;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c1c_best',score)}catch(e){}}SFX.win()}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('keyup',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(breads),stats:{breads,caught,nears}})}
  /* ---------- 조작: 누르고 있으면 걷기 ---------- */
  function start(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const onKey=e=>{if([' ','ArrowRight','ArrowUp','Enter','d','D'].includes(e.key)){e.preventDefault();if(e.type==='keydown'){if(e.repeat)return;if(!start())hold=true}else hold=false}
    if(e.type==='keydown'&&(e.key==='m'||e.key==='M')){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);window.addEventListener('keyup',onKey);
  cv.onpointerdown=e=>{e.preventDefault();if(start())return;hold=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}};
  cv.onpointerup=cv.onpointercancel=()=>{hold=false};
  window.addEventListener('blur',()=>{hold=false});
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},get tstate(){return tstate},setHold:v=>{hold=v},start,get breads(){return breads}};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c1c={id:'c1c',title:'🤫 선생님 몰래 매점 가기',run};
})();
