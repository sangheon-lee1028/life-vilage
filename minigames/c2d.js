/* ===== 🛗 첫 출근 엘리베이터 (공통 미니게임 2-D) — 도트 게임판 =====
 * 출근 시간 엘리베이터. 1층에서 사람들이 한 명씩 타면서 "7층이요!" 하고 말한다(말풍선은 잠깐 뒤 사라진다).
 * 다 타면 버튼판에서 그 층들을 눌러 불을 켠다(순서 상관없음). '출발'을 누르거나 시간이 다 되면 올라간다.
 *   · 한 명 내릴 때마다 +30
 *   · 아무도 안 내리는 층에 서면 '엉뚱한 층' -20
 *   · 버튼을 안 눌러서 못 내린 사람 -40 (부장님 -100)
 * 1분 동안 여러 번 오르내린다. 갈수록 타는 사람이 늘고, 말풍선이 빨리 사라진다.
 * 등급 S 800 · A 650 · B 500
 * 조작: 버튼 누르기 / 키보드 숫자(1~9, 0=10, -=11, ==12) · Enter=출발
 * 1-A·1-B·1-D·2-A·2-B·2-C 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400,TIME=60,FLOORS=12;
const GRADES=[['S',800],['A',650],['B',500],['C',0]];
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  steel:'#b9bfcc',steel2:'#8e95a6',steel3:'#d9dde6',panel:'#3a3f52',floor:'#6b5a7a'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const CSS=`#mgc2d{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc2d canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};
const LOOKS=[{s:'#3d5aa8',h:'#2a1a2e',sk:'#ffd9b8'},{s:'#5a4a3a',h:'#4a3226',sk:'#f0c8a0'},{s:'#2f7a5a',h:'#1a1a1a',sk:'#ffd9b8'},{s:'#8a3a5a',h:'#6b3a2a',sk:'#ffe0c8',f:1},{s:'#46506a',h:'#c98a4a',sk:'#ffd9b8',f:1},{s:'#7a5a9a',h:'#2a1a2e',sk:'#e8b48e'}];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc2d';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},btn:()=>bl(1046,.05,'square',.04),ding:()=>{bl(1318,.18,'triangle',.06);bl(1046,.25,'triangle',.05,0,.12)},
    talk:p=>{bl(p,.04,'square',.03);bl(p*1.2,.04,'square',.025,0,.05)},ok:()=>bl(880,.07,'square',.045,1175),bad:()=>{bl(200,.2,'sawtooth',.07,120);bl(150,.22,'square',.05,90,.08)},
    door:()=>bl(180,.2,'triangle',.04,120),hum:()=>bl(90,.1,'triangle',.02),perfect:()=>[784,988,1175,1568].forEach((f,i)=>bl(f,.08,'square',.05,0,i*.05)),
    tick:()=>bl(1300,.025,'square',.025),win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1))};
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,best=0,ride=0,sub='board',subT=0,floor=1,doors=1,people=[],lit=new Set(),boardI=0,stops=[],stopI=0,rideMiss=0,
      delivered=0,missedP=0,wrongStops=0,perfects=0,flash=0,flashCol='255,212,71',shake=0,endT=0,isBest=false,countN=3,countT=0,ticked=-1,pressT=0;
  try{best=+(localStorage.getItem('c2d_best')||0)}catch(e){}
  const parts=[],pops=[];
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  const lv=()=>Math.min(1,elapsed/TIME);
  /* 한 번 오를 사람들: 갈수록 많아지고, 가끔 부장님 */
  function newRide(){ride++;const n=Math.min(5,2+Math.floor(ride/2));const fl=[...Array(FLOORS-1)].map((_,i)=>i+2).sort(()=>Math.random()-.5);
    people=[];for(let i=0;i<n;i++){const boss=ride>=2&&i===n-1&&Math.random()<.6;people.push({f:fl[i],boss,look:LOOKS[Math.floor(Math.random()*LOOKS.length)],x:-20,tx:0,said:-1,out:false,mood:0,bubble:0})}
    lit=new Set();boardI=0;sub='board';subT=0;floor=1;doors=1;stops=[];stopI=0;rideMiss=0;pressT=0}
  /* 엘리베이터 안 자리 */
  const slotX=i=>40+i*34;
  const bubbleTime=()=>Math.max(1.1,1.9-.7*lv());
  /* ---------- 그림 ---------- */
  function person(p,x,y,t){const L=p.boss?{s:'#22263a',h:'#9aa0a8',sk:'#ffd9b8'}:p.look;const r=(a,b,w,h,c)=>R(g,x+a,y+b,w,h,c);
    r(-7,-24,14,24,P.ink);r(-6,-23,12,22,L.s);r(-2,-23,4,6,'#fff');r(-1,-22,2,6,p.boss?'#c92a3a':'#2f478f');r(-6,-3,5,3,'#2b2236');r(1,-3,5,3,'#2b2236');
    r(-7,-38,14,15,P.ink);r(-6,-37,12,13,L.sk);r(-6,-37,12,4,L.h);if(L.f){r(-7,-35,2,9,L.h);r(5,-35,2,9,L.h)}if(p.boss){r(-6,-37,12,2,L.h);r(-6,-37,2,5,L.h);r(4,-37,2,5,L.h)}
    const md=p.mood;if(md<0){r(-4,-31,3,1,P.ink);r(1,-31,3,1,P.ink);r(-2,-26,4,1,P.ink)}else if(md>0){r(-4,-30,2,1,P.ink);r(2,-30,2,1,P.ink);r(-2,-27,4,1,P.ink);r(-1,-26,2,1,P.red)}else{r(-3,-30,2,2,P.ink);r(2,-30,2,2,P.ink);r(-1,-26,3,1,P.ink)}
    if(p.boss){R(g,x-11,y-48,22,9,P.ink);R(g,x-10,y-47,20,7,P.gold);text('부장',x,y-47,7,P.ink,{align:'center'})}
    if(md<0&&Math.floor(t*6)%2)R(g,x+7,y-40,2,3,P.cyan)}
  function drawCar(t){
    /* 벽·바닥 */
    R(g,0,22,VW,206,P.ink);R(g,4,26,VW-8,198,P.steel);for(let x=4;x<VW-4;x+=26)R(g,x,26,1,170,P.steel2);R(g,4,26,VW-8,2,P.steel3);
    R(g,4,196,VW-8,28,P.floor);for(let x=4;x<VW-4;x+=12)R(g,x,196,6,28,'#5c4c6a');R(g,4,196,VW-8,2,P.ink);
    /* 층 표시 */
    R(g,90,30,60,22,P.ink);R(g,91,31,58,20,'#1a0e12');text(String(floor).padStart(2,' '),120,33,16,'#ff5a4a',{align:'center',num:1});
    if(sub==='ride'&&doors<.5){R(g,140,36,6,4,'#ff5a4a');R(g,141,33,4,3,'#ff5a4a')}
    /* 손잡이·거울 */
    R(g,8,140,224,4,P.ink);R(g,9,141,222,2,P.steel3);
    for(const p of people){if(p.out)continue;person(p,p.x,192,t)}
    /* 문(열리면 양옆으로) */
    const dw=Math.round(116*(1-doors));
    if(dw>0){R(g,4,26,dw,170,P.ink);R(g,5,27,dw-2,168,'#c7ccd8');R(g,VW-4-dw,26,dw,170,P.ink);R(g,VW-3-dw,27,dw-2,168,'#c7ccd8');for(let i=0;i<3;i++){R(g,5,60+i*40,dw-2,1,P.steel2);R(g,VW-3-dw,60+i*40,dw-2,1,P.steel2)}}
    /* 말풍선 */
    for(const p of people){if(p.out||p.bubble<=0)continue;const x=p.x,y=136;const a=Math.min(1,p.bubble*3);g.save();g.globalAlpha=a;const w=p.boss?44:36;
      R(g,x-w/2-1,y-21,w+2,18,P.ink);R(g,x-w/2,y-20,w,16,'#fff');R(g,x-2,y-4,4,3,P.ink);R(g,x-1,y-4,2,2,'#fff');
      text(`${p.f}층${p.boss?'!!':'이요'}`,x,y-18,11,p.boss?P.red:P.ink,{align:'center'});g.restore()}}
  /* 버튼판 */
  const btnRect=f=>{const i=f-1,c=i%4,r=Math.floor(i/4);return{x:40+c*42,y:244+(2-r)*30,w:34,h:24}};
  const goRect={x:40,y:334,w:160,h:26};
  function drawPanel(t){R(g,0,228,VW,VH-228,P.panel);R(g,0,228,VW,2,P.ink);for(let y=236;y<VH;y+=8)R(g,0,y,VW,1,'#343849');
    box(30,236,180,130,'#4a5066');
    for(let f=1;f<=FLOORS;f++){const b=btnRect(f),on=lit.has(f),here=f===floor&&sub==='ride';
      R(g,b.x-1,b.y-1,b.w+2,b.h+2,P.ink);R(g,b.x,b.y,b.w,b.h,on?'#ffe08a':P.steel);R(g,b.x,b.y,b.w,2,on?'#fff6c8':P.steel3);R(g,b.x,b.y+b.h-3,b.w,3,on?'#d9a83a':P.steel2);
      if(on){g.fillStyle='rgba(255,212,71,.35)';g.fillRect(b.x-2,b.y-2,b.w+4,b.h+4)}
      text(String(f),b.x+b.w/2,b.y+6,12,on?'#7a4a10':P.ink,{align:'center',num:1});if(here)R(g,b.x+b.w-6,b.y+3,3,3,P.red)}
    const go=sub==='press';R(g,goRect.x-1,goRect.y-1,goRect.w+2,goRect.h+2,P.ink);R(g,goRect.x,goRect.y,goRect.w,goRect.h,go?P.green:'#5a6074');R(g,goRect.x,goRect.y,goRect.w,2,'rgba(255,255,255,.35)');
    text(sub==='board'?'타는 중… 잘 들어 두기':sub==='press'?`▲ 출발 (${Math.max(0,Math.ceil(pressLimit()-subT))})`:'운행 중',VW/2,goRect.y+7,11,'#fff',{align:'center',outline:1});
    text('숫자키 1~9 · 0=10 · -=11 · ==12 · Enter 출발',VW/2,374,7,'rgba(230,235,250,.75)',{align:'center',num:1})}
  const pressLimit=()=>3+people.length*.9;
  function drawHUD(){R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    const left=Math.max(0,TIME-elapsed),bw=86,bx=VW/2-bw/2;R(g,bx,12,bw,5,P.ink2);R(g,bx,12,Math.round(bw*left/TIME),5,left<10&&Math.floor(T*6)%2?P.red:P.green);
    text(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,VW/2,2,10,left<10?'#ffb0bc':'#fff',{align:'center',num:1});
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`○${delivered}`,VW-26,4,9,'#9ff0b8',{align:'right',num:1});text(`✕${missedP+wrongStops}`,VW-26,12,9,'#ffb0bc',{align:'right',num:1})}
  function drawPlay(t){drawCar(t);drawPanel(t);
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*16;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:11,p.col,{align:'center',outline:1})}}
  const demoP=[{f:7,look:LOOKS[0],x:60},{f:3,look:LOOKS[3],x:110},{f:12,boss:1,x:170}];
  function drawTitle(t){floor=1+Math.floor(t*1.5)%12;doors=1;people=[];drawCar(t);for(const p of demoP){p.mood=0;person(p,p.x,192,t)}
    const bob=Math.round(Math.sin(t*2)*2);
    box(14,48,212,74,P.cream);text('출근 시간 8시 58분!',VW/2,54+bob,11,'#6b5f80',{align:'center'});
    text('출근',62,68+bob,32,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('엘리베이터',148,68+bob,32,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    text(best?`BEST ${best}`:'S 800 · A 650 · B 500',VW/2,106,8,'#6b5f80',{align:'center',num:1});
    R(g,0,228,VW,VH-228,P.panel);box(14,236,212,112,P.cream);
    [['탄 사람이 말하는 층을 기억!',P.ink],['말풍선은 금방 사라져요',P.purple],['다 타면 그 층 버튼 누르기 → 출발',P.blue],['엉뚱한 층 -20 · 못 내린 사람 -40',P.red],['부장님을 못 내리면 -100!',P.yellow]].forEach((l,i)=>text(l[0],24,242+i*20,11,l[1]));
    if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,360,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){drawCar(t);drawPanel(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,48,196,264,P.cream);text('9시 정각! 출근 완료',VW/2,58,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,80,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'엘리베이터 달인! 부장님이 이름을 외웠다',A:'첫날부터 센스 있다!',B:'몇 번 헷갈렸지만 무사 출근',C:'부장님과 함께 꼭대기까지…'}[gr],VW/2,176,11,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),198);row('운행 횟수',String(ride),214);row('제대로 내림',String(delivered),230);row('못 내린 사람',String(missedP),246);row('엉뚱한 층',String(wrongStops),262);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,294,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,320,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'문 열립니다!';text(n,VW/2,100,countN>0?56:24,countN>0?'#fff':P.gold,{align:'center',num:countN>0?1:0,outline:3})}}
    g.restore();if(flash>0){g.fillStyle=`rgba(${flashCol},${Math.min(.4,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.sel();else if(countN<0){phase='play';newRound()}}}
    if(phase==='play')update(dt);
    if(phase==='end')endT+=dt;
    for(const p of people){p.x+=(p.tx-p.x)*Math.min(1,dt*8);p.bubble=Math.max(0,p.bubble-dt)}
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function newRound(){newRide();SFX.door()}
  function update(dt){elapsed+=dt;subT+=dt;const left=TIME-elapsed;if(left<10&&Math.floor(left)!==ticked){ticked=Math.floor(left);SFX.tick()}
    if(elapsed>=TIME&&(sub==='board'||sub==='press'||sub==='back')){elapsed=TIME;finishRun();return}
    if(sub==='board'){doors=Math.min(1,doors+dt*3);
      if(boardI<people.length&&subT>=.35+boardI*.95){const p=people[boardI];p.x=-20;p.tx=slotX(boardI);p.bubble=bubbleTime();SFX.talk(p.boss?160:260+Math.random()*120);boardI++}
      if(boardI>=people.length&&subT>=.35+people.length*.95+.4){sub='press';subT=0;SFX.door()}}
    else if(sub==='press'){doors=Math.max(0,doors-dt*3);if(subT>=pressLimit())depart()}
    else if(sub==='ride'){
      if(stopI>=stops.length){sub='settle';subT=0;return}
      const target=stops[stopI];
      if(floor<target){if(subT>=.16){floor++;subT=0;SFX.hum()}}
      else{ /* 도착: 문 열고 내림 */
        if(subT<.05){SFX.ding()}doors=Math.min(1,doors+dt*4);
        if(subT>=.2&&!stops.handled){stops.handled=true;arrive(target)}
        if(subT>=.75){doors=0;stops.handled=false;stopI++;subT=0}}}
    else if(sub==='settle'){
      if(subT<.05){const left=people.filter(p=>!p.out);for(const p of left){missedP++;rideMiss++;const c=p.boss?100:40;score=Math.max(0,score-c);p.mood=-1;pop(`${p.f}층 못 내림 -${c}`,p.x,120,P.red,1)}
        if(left.length){SFX.bad();shake=4;flash=.3;flashCol='255,80,100'}
        else if(!rideMiss){perfects++;SFX.perfect()}   /* PERFECT 보너스 없음 */}
      if(subT>=1.1){sub='back';subT=0}}
    else if(sub==='back'){if(subT>=.08&&floor>1){floor--;subT=0}if(floor<=1&&subT>=.3){people=[];newRide()}}}
  function arrive(f){const out=people.filter(p=>!p.out&&p.f===f);
    if(!out.length){wrongStops++;rideMiss++;score=Math.max(0,score-20);SFX.bad();shake=3;pop(`${f}층 엉뚱한 층 -20`,VW/2,110,P.red);for(const p of people)if(!p.out)p.mood=-1}
    else for(const p of out){p.out=true;delivered++;const c=30;score+=c;   /* 한 명 내릴 때마다 30점(부장님도 같음) */SFX.ok();pop(`+${c}`,p.x,110,P.gold,p.boss);burst(p.x,150,P.gold,10,70);for(const q of people)if(!q.out&&q.mood>=0)q.mood=1}}
  function depart(){if(sub!=='press')return;stops=[...lit].sort((a,b)=>a-b);stopI=0;stops.handled=false;sub='ride';subT=0;doors=0;SFX.door()}
  function press(f){if(phase!=='play'||sub!=='press'&&sub!=='board')return;if(lit.has(f))return;lit.add(f);SFX.btn()}
  function finishRun(){if(phase==='end')return;phase='end';endT=0;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c2d_best',score)}catch(e){}}SFX.win()}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{ride,delivered,missedP,wrongStops,perfects}})}
  /* ---------- 조작 ---------- */
  function start(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const KEYF={'1':1,'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9,'0':10,'-':11,'=':12};
  const onKey=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!start()&&phase==='play')depart();return}
    if(KEYF[e.key]){e.preventDefault();press(KEYF[e.key])}
    if(e.key==='m'||e.key==='M'){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);
  cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*VW,py=(e.clientY-r.top)/r.height*VH;
    if(phase==='play'){for(let f=1;f<=FLOORS;f++){const b=btnRect(f);if(px>=b.x-2&&px<b.x+b.w+2&&py>=b.y-2&&py<b.y+b.h+2){press(f);return}}
      if(px>=goRect.x&&px<goRect.x+goRect.w&&py>=goRect.y&&py<goRect.y+goRect.h)depart();return}
    start()};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},get sub(){return sub},people:()=>people,press,depart,start};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c2d={id:'c2d',title:'🛗 첫 출근 엘리베이터',run};
})();
