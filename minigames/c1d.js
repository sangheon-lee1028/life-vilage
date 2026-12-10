/* ===== 🎒 사물함 기억력 (공통 미니게임 1-D) — 도트 게임판 =====
 * 복도 사물함이 잠깐 열려 안에 든 물건을 보여 준다 → 문이 닫힌다 → "체육복 어디 있었지?" 그 사물함을 누른다.
 * 라운드가 갈수록 사물함이 늘고(1~2라운드 6 · 3~4라운드 8 · 5~6라운드 9), 보여 주는 시간이 짧아지고, 4라운드부터는 닫힌 사물함끼리 자리를 바꾼다(섞기).
 * 점수: 정답 40 + 빠를수록 최대 +30 + 연속 정답 보너스 · 오답 -30 · 한 라운드 다 맞히면 +40. 시간 제한 없이 6라운드(18문제).
 * 등급(맞힌 개수, 18문제 중): S 16개 이상 · A 13~15개 · B 10~12개 · C 9개 이하
 * 조작: 마우스·터치로 사물함 누르기 / 방향키로 고르고 Enter
 * 1-A·1-B 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400,ROUNDS=6;   // 시간 제한 없이 6라운드
const GRADES=[['S',16],['A',13],['B',10],['C',0]];   // 등급은 18문제 중 맞힌 개수로(점수는 속도·연속 보너스까지 따로 보여 준다)
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  wall:'#e9dcc4',wall2:'#d6c3a2',floor:'#b98a5e',floor2:'#a3784f',lk:'#4d8fb8',lk2:'#36708f',lk3:'#7fb6d8',lkIn:'#24303f'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const CSS=`#mgc1d{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc1d canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
/* 물건 12가지: 이름 + 14×14 도트 그림 */
const ITEMS=[
  ['체육복',x=>{R(x,2,2,10,9,P.ink);R(x,0,3,3,3,P.ink);R(x,11,3,3,3,P.ink);R(x,3,3,8,8,'#4fbf6b');R(x,1,4,2,2,'#4fbf6b');R(x,11,4,2,2,'#4fbf6b');R(x,6,3,2,2,'#fff');R(x,5,7,4,2,'#fff')}],
  ['축구공',x=>{C(x,7,7,6,P.ink);C(x,7,7,5,'#fff');R(x,6,5,3,3,P.ink);R(x,3,8,2,2,P.ink);R(x,9,9,2,2,P.ink);R(x,5,11,2,1,P.ink)}],
  ['도시락',x=>{R(x,1,4,12,8,P.ink);R(x,2,5,10,6,'#e84a5f');R(x,2,5,10,2,'#ff8fa3');R(x,6,2,2,3,P.ink);R(x,4,2,6,1,P.ink);R(x,2,8,10,1,'#9e2638')}],
  ['리코더',x=>{R(x,5,0,4,14,P.ink);R(x,6,1,2,12,'#fff3d6');R(x,6,1,2,2,'#c98a4a');R(x,6,4,1,1,P.ink);R(x,6,6,1,1,P.ink);R(x,6,8,1,1,P.ink);R(x,6,10,1,1,P.ink)}],
  ['우산',x=>{R(x,1,4,12,4,P.ink);R(x,3,2,8,2,P.ink);R(x,2,5,10,2,'#3c8fe0');R(x,4,3,6,2,'#6fb0f0');R(x,7,7,1,6,P.ink);R(x,5,12,3,1,P.ink)}],
  ['실내화',x=>{R(x,1,7,12,6,P.ink);R(x,2,8,10,4,'#fff');R(x,7,5,5,3,P.ink);R(x,8,6,3,2,'#fff');R(x,2,11,10,1,'#3c8fe0')}],
  ['교과서',x=>{R(x,2,1,10,12,P.ink);R(x,3,2,8,10,'#8f63d9');R(x,3,2,2,10,'#583599');R(x,6,4,4,1,'#fff');R(x,6,6,4,1,'#fff');R(x,4,12,8,1,'#fff')}],
  ['필통',x=>{R(x,0,5,14,6,P.ink);R(x,1,6,12,4,'#f6b93b');R(x,1,6,12,1,'#ffe08a');R(x,9,2,2,5,P.ink);R(x,9,3,1,3,'#e84a5f')}],
  ['줄넘기',x=>{R(x,1,1,3,5,P.ink);R(x,10,1,3,5,P.ink);R(x,2,2,1,3,'#e84a5f');R(x,11,2,1,3,'#e84a5f');R(x,2,6,1,4,P.ink);R(x,11,6,1,4,P.ink);R(x,3,10,8,1,P.ink);R(x,2,9,1,1,P.ink);R(x,11,9,1,1,P.ink)}],
  ['휴대폰',x=>{R(x,3,0,8,14,P.ink);R(x,4,1,6,11,'#7ef2ff');R(x,4,1,6,3,'#bff8ff');R(x,6,12,2,1,'#888')}],
  ['우유',x=>{R(x,3,1,8,13,P.ink);R(x,4,4,6,9,'#fff');R(x,4,2,6,2,'#3c8fe0');R(x,5,7,4,3,'#3c8fe0');R(x,6,0,2,2,P.ink)}],
  ['사과',x=>{C(x,7,8,5,P.ink);C(x,7,8,4,'#e84a5f');R(x,5,6,2,2,'#ff9aa8');R(x,7,1,1,3,P.ink);R(x,8,2,3,2,'#3cb878')}]];
function R(x,a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)}
function C(x,cx,cy,r,c){x.fillStyle=c;for(let yy=-r;yy<=r;yy++){const w=Math.round(Math.sqrt(r*r-yy*yy));x.fillRect(cx-w,cy+yy,w*2+1,1)}}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc1d';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},cnt:()=>bl(440,.1),go:()=>{bl(660,.08);bl(880,.12,'square',.05,0,.08)},
    open:()=>bl(300,.08,'square',.035,520),close:()=>{bl(200,.05,'square',.05,120);bl(140,.06,'triangle',.05,0,.04)},
    ok:c=>[784,988,1318].forEach((f,i)=>bl(f+c*20,.07,'square',.045,0,i*.05)),no:()=>{bl(200,.2,'sawtooth',.07,120);bl(150,.22,'square',.05,90,.08)},
    swap:()=>bl(500,.12,'triangle',.05,300),move:()=>bl(700,.03,'square',.025),perfect:()=>[523,659,784,1046].forEach((f,i)=>bl(f,.09,'square',.05,0,i*.07)),
    tick:()=>bl(1200,.03,'square',.03),win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1))};
  /* ---------- 미리 그린 그림 ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  let ICONS=null,BG=null;
  function buildArt(){
    ICONS=ITEMS.map(it=>mk(14,14,x=>it[1](x)));
    BG=mk(VW,VH,x=>{   // 복도: 벽·창문·게시판·바닥
      R(x,0,0,VW,VH,P.wall);for(let yy=24;yy<VH;yy+=10)R(x,0,yy,VW,1,P.wall2);
      R(x,0,22,VW,64,'#cfe9f5');R(x,0,22,VW,2,P.ink);R(x,0,84,VW,2,P.ink);for(let i=0;i<VW;i+=48){R(x,i,22,2,64,P.ink);R(x,i+24,22,1,64,'#9cc9de')}
      R(x,0,30,VW,1,'#e6f6fc');
      R(x,0,338,VW,62,P.floor);for(let yy=342;yy<VH;yy+=8)R(x,0,yy,VW,1,P.floor2);R(x,0,336,VW,3,P.ink);R(x,0,339,VW,1,'#d9a978')});
  }
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,right=0,wrong=0,streak=0,bestStreak=0,best=0;try{best=+(localStorage.getItem('c1d_best')||0)}catch(e){}
  let round=0,sub='show',subT=0,showFor=3,lockers=[],cols=3,rows=2,asks=[],askI=0,askT=0,roundMiss=0,cursor=0,flash=0,shake=0,countN=3,countT=0,endT=0,isBest=false,hurry=-1,swaps=[],swapT=0,feedback=null;
  const parts=[],pops=[];
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  /* 라운드 구성 */
  function layoutFor(r){if(r<=2)return[3,2];if(r<=4)return[4,2];return[3,3]}   // 1~2라운드 6개 · 3~4라운드 8개 · 5~6라운드 9개
  function cellRect(i){const lw=cols===3?50:44,lh=rows<=3?62:52,gx=cols===3?8:6,gy=6,tw=cols*lw+(cols-1)*gx,th=rows*lh+(rows-1)*gy,x0=Math.round((VW-tw)/2),y0=Math.round(108+(228-th)/2);
    const c=i%cols,r=Math.floor(i/cols);return{x:x0+c*(lw+gx),y:y0+r*(lh+gy),w:lw,h:lh}}
  function newRound(){round++;[cols,rows]=layoutFor(round);const n=cols*rows;
    const pool=[...ITEMS.keys()].sort(()=>Math.random()-.5);const nItems=Math.min(n,12);
    const content=[...pool.slice(0,nItems),...Array(n-nItems).fill(-1)].sort(()=>Math.random()-.5);
    lockers=content.map((it,i)=>{const r=cellRect(i);return{item:it,slot:i,x:r.x,y:r.y,open:0,want:1,num:i+1,mark:0}});
    showFor=Math.max(1.5,3.2-.22*(round-1))+(n>=12?.4:0);
    const nQ=Math.min(4,2+Math.floor((round-1)/2));const withItem=lockers.filter(l=>l.item>=0).sort(()=>Math.random()-.5);asks=withItem.slice(0,nQ).map(l=>l.item);askI=0;roundMiss=0;
    swaps=[];if(round>=4){const ns=round>=7?3:round>=5?2:1;for(let s=0;s<ns;s++){const a=Math.floor(Math.random()*n);let b=Math.floor(Math.random()*n);if(b===a)b=(a+1)%n;swaps.push([a,b])}}
    sub='show';subT=0;SFX.open();cursor=0;feedback=null}
  function lockerAtSlot(s){return lockers.find(l=>l.slot===s)}
  /* ---------- 사물함 그리기 ---------- */
  function drawLocker(l,t){const r=cellRect(l.slot);let x=Math.round(l.x),y=Math.round(l.y);const w=r.w,h=r.h;
    if(l.lift)y-=l.lift;
    R(g,x-1,y-1,w+2,h+2,P.ink);R(g,x,y,w,h,'#2b3a4d');R(g,x+2,y+2,w-4,h-4,'#cdd5e0');R(g,x+2,y+2,w-4,3,'#a9b4c4');   // 안쪽은 밝게(물건이 잘 보이게)
    R(g,x+2,(y+h*.62)|0,w-4,2,'#9aa6b8');   // 선반
    if(l.item>=0&&l.open>0){const ic=ICONS[l.item],k=w>=48?2:2;g.drawImage(ic,x+(w-14*k)/2|0,y+(h/2-14*k/2)-3|0,14*k,14*k)}
    else if(l.open>0&&l.item<0){text('텅',x+w/2,y+h/2-9,11,'#8a96a8',{align:'center'})}
    /* 문(열리면 왼쪽으로 접히듯 좁아진다) */
    const dw=Math.max(3,Math.round(w*(1-l.open*.86)));
    const hl=l.mark===1?'#6fe39a':l.mark===2?'#ff8fa3':null;
    R(g,x,y,dw,h,P.ink);R(g,x+1,y+1,dw-2,h-2,hl&&l.open<.1?hl:P.lk);
    if(dw>10){R(g,x+1,y+1,dw-2,2,P.lk3);R(g,x+dw-3,y+1,2,h-2,P.lk2);
      for(let i=0;i<3;i++)R(g,x+5,y+6+i*4,dw-10,2,P.lk2);                 // 환기구
      R(g,x+dw-7,y+h/2-4|0,2,8,P.ink);R(g,x+dw-7,y+h/2-4|0,1,7,'#d8dde8'); // 손잡이
      R(g,x+5,y+h-14,12,8,P.ink);R(g,x+6,y+h-13,10,6,P.cream);g.font=`7px ${FN}`;g.fillStyle=P.ink;g.textAlign='center';g.textBaseline='top';g.fillText(String(l.slot+1).padStart(2,'0'),x+11,y+h-13)}   // 번호는 자리 번호(섞이면 자리를 따라 바뀐다)
    if(phase==='play'&&sub==='ask'&&lockers.indexOf(l)===cursor&&usingKeys){const b=Math.floor(t*6)%2;g.strokeStyle=b?P.gold:'#fff';g.lineWidth=1;g.strokeRect(x-2.5,y-2.5,w+5,h+5)}}
  let usingKeys=false;
  /* ---------- 학생(정면) ---------- */
  function drawKid(x,y,think,t){x=Math.round(x);y=Math.round(y);const r=(a,b,w,h,c)=>R(g,x+a,y+b,w,h,c);
    r(-6,0,13,2,'rgba(0,0,0,.25)');r(-4,-7,3,7,P.ink);r(1,-7,3,7,P.ink);r(-3,-6,1,5,'#3a3a5c');r(2,-6,1,5,'#3a3a5c');
    r(-6,-16,12,10,P.ink);r(-5,-15,10,8,'#3d5aa8');r(-1,-15,2,4,'#fff');r(0,-14,1,3,P.red);r(-8,-15,3,8,P.ink);r(-7,-14,1,6,'#e07a3c');
    r(-6,-27,12,12,P.ink);r(-5,-26,10,10,'#ffd5b0');r(-6,-28,12,5,P.ink);r(-5,-27,10,3,'#4a3226');r(-6,-24,2,4,'#4a3226');r(4,-24,2,4,'#4a3226');
    const lk=think?Math.floor(t*1.5)%2:0;r(-3+lk,-21,2,2,P.ink);r(2+lk,-21,2,2,P.ink);r(-4,-18,1,1,'#ff9aa8');r(4,-18,1,1,'#ff9aa8');r(-1,-17,3,1,P.ink)}
  /* ---------- 화면 ---------- */
  function drawPlay(t){
    g.drawImage(BG,0,0);
    for(const l of lockers)drawLocker(l,t);
    /* 위쪽 말풍선: 지금 무엇을 해야 하는지 */
    box(10,30,VW-20,62,P.cream);
    if(sub==='show'){const left=Math.max(0,showFor-subT);text('기억해!',VW/2,38,18,P.ink,{align:'center'});
      R(g,30,68,VW-60,6,P.ink);R(g,31,69,Math.round((VW-62)*left/showFor),4,left<1?P.red:P.green);text(`${left.toFixed(1)}초`,VW/2,77,9,'#6b5f80',{align:'center',num:1})}
    else if(sub==='close'||sub==='swap'){text(sub==='swap'?'섞는다! 눈 떼지 마!':'문이 닫힌다…',VW/2,48,16,sub==='swap'?P.red:P.ink,{align:'center'})}
    else if(sub==='ask'||sub==='fb'){const it=asks[askI];if(it!=null){g.drawImage(ICONS[it],22,40,28,28);text(`${ITEMS[it][0]}`,58,38,18,P.ink);text('어디 있었지?',58,60,13,'#6b5f80');
        text(`${askI+1}/${asks.length}`,VW-20,40,10,'#6b5f80',{align:'right',num:1});const sp=Math.max(0,30-12*askT);R(g,VW-70,58,48,4,P.paper2);R(g,VW-70,58,Math.round(48*sp/30),4,P.gold)}}
    /* 아래: 학생 + 라운드 */
    drawKid(28,VH-10,sub==='ask',t);
    if(sub==='ask'&&Math.floor(t*2)%2){box(38,VH-58,16,16,'#fff');text('?',46,VH-56,12,P.ink,{align:'center'})}
    text(`ROUND ${round}`,VW-12,VH-50,12,'#fff',{align:'right',num:1,outline:1});
    if(streak>=2)text(`연속 ${streak}!`,VW-12,VH-32,12,P.gold,{align:'right',outline:1});
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*16;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:11,p.col,{align:'center',outline:1})}}
  function drawHUD(){
    R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    /* 시간 대신 라운드 진행(6칸) */
    const bx=VW/2-45;for(let i=0;i<ROUNDS;i++){R(g,bx+i*15,12,13,5,P.ink2);if(i<round-1||(i===round-1&&sub==='next'))R(g,bx+i*15,12,13,5,P.green);else if(i===round-1)R(g,bx+i*15,12,13,5,Math.floor(T*3)%2?P.gold:'#b8902a')}
    text(`ROUND ${Math.max(1,round)}/${ROUNDS}`,VW/2,2,10,'#fff',{align:'center',num:1});
    const gr=gradeOf(right);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`○${right}`,VW-26,4,9,'#9ff0b8',{align:'right',num:1});text(`✕${wrong}`,VW-26,12,9,'#ffb0bc',{align:'right',num:1})}
  function drawTitle(t){
    g.drawImage(BG,0,0);
    /* 장식용 사물함 한 줄(번갈아 열렸다 닫힘) */
    for(let i=0;i<4;i++){const x=16+i*54,y=200;const o=(Math.sin(t*1.6+i*1.3)+1)/2;R(g,x-1,y-1,46,58,P.ink);R(g,x,y,44,56,'#cdd5e0');g.drawImage(ICONS[(i*3+1)%12],x+8,y+14,28,28);
      const dw=Math.max(3,Math.round(44*(1-o*.86)));R(g,x,y,dw,56,P.ink);R(g,x+1,y+1,dw-2,54,P.lk);if(dw>10){for(let k=0;k<3;k++)R(g,x+5,y+6+k*4,dw-10,2,P.lk2);R(g,x+dw-7,y+24,2,8,'#d8dde8')}}
    const bob=Math.round(Math.sin(t*2)*2);
    text('쉬는 시간 10분!',VW/2,32+bob,12,'#fff',{align:'center',outline:1});
    text('사물함',VW/2,48+bob,38,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('기억력',VW/2,86+bob,38,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    box(22,262,196,98,P.cream);
    [['사물함이 열리면 물건을 기억!',P.ink],['닫히면 물건이 있던 곳을 누르기',P.blue],['빨리 맞힐수록 점수 UP',P.green],['4라운드부터 섞여요 · 6라운드까지',P.red]].forEach((l,i)=>text(l[0],32,270+i*16,11,l[1]));
    R(g,32,336,176,1,P.paper2);text(best?`BEST ${best}`:'S 16개  A 13개  B 10개 (18문제)',VW/2,340,9,'#6b5f80',{align:'center',num:1});
    drawKid(28,VH-6,false,t);
    if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2+14,VH-30,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){
    drawPlay(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(right),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,52,196,246,P.cream);
    text(`6라운드 완주! (${right}/${right+wrong} 정답)`,VW/2,62,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,84,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'사진처럼 다 기억한다!',A:'기억력 좋은데?',B:'반쯤은 기억났다',C:'내 체육복 어디 갔지…'}[gr],VW/2,178,13,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),204);row('맞힘',String(right),220);row('틀림',String(wrong),236);row('최고 연속',String(bestStreak),252);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,270,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,308,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'GO!';text(n,VW/2,150,countN>0?56:44,countN>0?'#fff':P.gold,{align:'center',num:1,outline:3})}}
    g.restore();if(flash>0){g.fillStyle=`rgba(255,80,100,${Math.min(.5,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!ICONS&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!ICONS)buildArt();
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.cnt();else if(countN===0)SFX.go();else{phase='play';newRound()}}}
    if(phase==='play')update(dt);
    if(phase==='end')endT+=dt;
    for(const l of lockers){l.open+=(l.want-l.open)*Math.min(1,dt*14);if(Math.abs(l.want-l.open)<.01)l.open=l.want;
      const r=cellRect(l.slot);if(!l.swapping){l.x+=(r.x-l.x)*Math.min(1,dt*12);l.y+=(r.y-l.y)*Math.min(1,dt*12)}}
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function update(dt){
    elapsed+=dt;subT+=dt;
    if(sub==='show'){if(subT>=showFor){sub='close';subT=0;for(const l of lockers)l.want=0;SFX.close()}}
    else if(sub==='close'){if(subT>=.45){if(swaps.length){sub='swap';subT=0;swapT=0;startSwap()}else{sub='ask';subT=0;askT=0}}}
    else if(sub==='swap'){swapT+=dt;const sw=swaps[0];const A=lockerAtSlot(sw.a0),B=lockerAtSlot(sw.b0);
      const k=Math.min(1,swapT/.55),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      const ra=cellRect(sw.a0),rb=cellRect(sw.b0);A.x=ra.x+(rb.x-ra.x)*e;A.y=ra.y+(rb.y-ra.y)*e;A.lift=Math.round(Math.sin(k*Math.PI)*10);B.x=rb.x+(ra.x-rb.x)*e;B.y=rb.y+(ra.y-rb.y)*e;B.lift=-Math.round(Math.sin(k*Math.PI)*6);
      if(k>=1){A.slot=sw.b0;B.slot=sw.a0;A.swapping=B.swapping=false;A.lift=B.lift=0;swaps.shift();swapT=0;if(swaps.length)startSwap();else{sub='ask';subT=0;askT=0}}}
    else if(sub==='ask'){askT+=dt}
    else if(sub==='fb'){if(subT>=.7){for(const l of lockers){if(l.mark&&l.want===1&&!l.keep)l.want=0;l.mark=0}
        askI++;
        if(askI>=asks.length){if(!roundMiss){score+=40;SFX.perfect();pop('PERFECT +40',VW/2,110,P.gold,1)}sub='next';subT=0;for(const l of lockers)l.want=1}
        else{sub='ask';subT=0;askT=0}}}
    else if(sub==='next'){if(subT>=.9){for(const l of lockers)l.want=0;sub='wait';subT=0}}
    else if(sub==='wait'){if(subT>=.35){if(round>=ROUNDS)finishRun();else newRound()}}}   // 6라운드를 마치면 끝
  function startSwap(){const [a,b]=swaps[0];swaps[0]={a0:a,b0:b};const A=lockerAtSlot(a),B=lockerAtSlot(b);A.swapping=B.swapping=true;SFX.swap()}
  function answer(idx){if(phase!=='play'||sub!=='ask')return;const l=lockers[idx];if(!l)return;const want=asks[askI];
    l.want=1;sub='fb';subT=0;
    const r=cellRect(l.slot);
    if(l.item===want){right++;streak++;bestStreak=Math.max(bestStreak,streak);const sp=Math.round(Math.max(0,30-12*askT)),bonus=Math.min(50,streak*5);const pts=40+sp+bonus;score+=pts;l.mark=1;SFX.ok(streak);
      burst(r.x+r.w/2,r.y+r.h/2,P.gold,14,90);pop(`+${pts}`,r.x+r.w/2,r.y,P.gold,1)}
    else{wrong++;streak=0;roundMiss++;const c=Math.min(30,Math.floor(score));score-=c;l.mark=2;SFX.no();flash=.35;shake=4;pop(c?`-${c}`:'땡!',r.x+r.w/2,r.y,P.red,1);
      const ok=lockers.find(x=>x.item===want);if(ok){ok.want=1;ok.mark=1}}}
  function finishRun(){if(phase==='end')return;phase='end';endT=0;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c1d_best',score)}catch(e){}}SFX.win();
    for(const l of lockers)l.want=1}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(right),stats:{right,wrong,bestStreak,round}})}
  /* ---------- 조작 ---------- */
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;SFX.cnt();return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const onKey=e=>{if(e.type!=='keydown')return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!press()&&sub==='ask'){const l=lockers.find(x=>x.slot===cursorSlot());if(l)answer(lockers.indexOf(l))}return}
    const mv={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
    if(mv!=null&&phase==='play'){e.preventDefault();usingKeys=true;let s=cursorSlot()+mv;const n=cols*rows;if(s<0||s>=n)return;const l=lockers.find(x=>x.slot===s);cursor=lockers.indexOf(l);SFX.move()}
    if(e.key==='m'||e.key==='M'){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  const cursorSlot=()=>lockers[cursor]?lockers[cursor].slot:0;
  window.addEventListener('keydown',onKey);
  cv.onpointerdown=e=>{if(press())return;usingKeys=false;const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*VW,py=(e.clientY-r.top)/r.height*VH;
    for(let i=0;i<lockers.length;i++){const l=lockers[i],c=cellRect(l.slot);if(px>=c.x&&px<c.x+c.w&&py>=c.y&&py<c.y+c.h){answer(i);return}}};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},get sub(){return sub},get ask(){return asks[askI]},lockers:()=>lockers,answer,press,setElapsed:v=>{elapsed=v}};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c1d={id:'c1d',title:'🎒 사물함 기억력',run};
})();
