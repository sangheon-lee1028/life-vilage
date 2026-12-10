/* ===== 📚 과목 피하기 (공통 미니게임 1-A) — 도트 게임판 =====
 * 240×400 저해상도 캔버스 하나에 모든 것(배경·캐릭터·글자·메뉴·결과창)을 그리고, 화면에 맞춰 도트 그대로 키운다.
 * 규칙: 하늘에서 국·영·수·사·과 책이 떨어진다. 좌우로 피한다. 맞으면 -80점(잠깐 무적). 1분.
 *   국어 곧게 · 영어 지그재그 · 수학 커다랗게 · 과학 따라옴 · 사회 한 줄로(틈 하나, 미리 표시)
 *   아슬아슬하게 피하면 +15×콤보 · 가끔 ⭐방패 / 커피(느려짐)
 * 등급: S 700 · A 500 · B 300 · C 그 아래
 * 조작: ← → / A D · 마우스 따라가기 · 터치: 화면 왼쪽/오른쪽 누르고 있기 · Enter/Space/탭: 시작·다음 */
(function(){
const VW=240,VH=400,GROUND=356,TIME=60,HIT_COST=80;
const GRADES=[['S',700],['A',500],['B',300],['C',0]];   // 1분 = 기본 600점
/* 팔레트(직접 고른 16색) */
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  sky1:'#7fd3f0',sky2:'#b5ecf7',cloud:'#ffffff',wall:'#f3c98b',wall2:'#d99c5c',roof:'#b8473a',roof2:'#8c3230',win:'#4a7fb5',win2:'#8fc4e8',
  grass:'#5fb45a',grass2:'#3f8c45',dirt:'#c98f5a',dirt2:'#a86f43',line:'#f6ead0',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff'};
const SUBJ=[{k:'국',n:'국어',c:P.red,d:'#9e2638'},{k:'영',n:'영어',c:P.blue,d:'#1f5596'},{k:'수',n:'수학',c:P.yellow,d:'#b5761c'},{k:'사',n:'사회',c:P.purple,d:'#583599'},{k:'과',n:'과학',c:P.green,d:'#21754a'}];
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const CSS=`#mgc1a{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc1a canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc1a';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리(칩튠) ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},cnt:()=>bl(440,.1),go:()=>{bl(660,.08);bl(880,.12,'square',.05,0,.08)},
    near:c=>bl(1046+c*60,.05,'square',.035,1568),hit:()=>{bl(220,.18,'sawtooth',.08,60);bl(110,.2,'square',.05,50,.04)},item:()=>[523,659,784,1046].forEach((f,i)=>bl(f,.07,'square',.045,0,i*.05)),
    shield:()=>bl(300,.2,'square',.06,120),warn:()=>bl(880,.05,'square',.03),tick:()=>bl(1200,.03,'square',.03),
    win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1)),thud:()=>bl(90,.05,'triangle',.05,60)};
  /* ---------- 미리 그려 두는 그림(도트) ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  function bookSprite(s,big){const w=big?26:14,h=big?30:16,S=SUBJ[s];return mk(w,h,x=>{
    x.fillStyle=P.ink;x.fillRect(1,0,w-2,h);x.fillRect(0,1,w,h-2);                    // 테두리
    x.fillStyle=S.c;x.fillRect(1,1,w-2,h-3);x.fillStyle=S.d;x.fillRect(1,1,big?5:3,h-3); // 표지 · 책등
    x.fillStyle=P.cream;x.fillRect(2,h-3,w-3,2);x.fillStyle=P.paper2;x.fillRect(2,h-2,w-3,1);  // 책장
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(big?7:4,2,w-(big?9:6),1);
    x.font=`${big?17:10}px ${FK}`;x.textAlign='center';x.textBaseline='middle';const cx=(w+(big?5:3))/2,cy=(h-3)/2+1;
    x.fillStyle=S.d;x.fillText(S.k,cx+1,cy+1);x.fillStyle='#fff';x.fillText(S.k,cx,cy)})}
  let BOOKS=null,BIG=null;
  function buildSprites(){BOOKS=SUBJ.map((_,i)=>bookSprite(i,false));BIG=SUBJ.map((_,i)=>bookSprite(i,true))}
  const STAR=mk(11,11,x=>{const m=['....k....','...kyk...','...kyk...','kkkkyykkk','kyyyyyyyk','.kyyyyyk.','..kyyyk..','.kyykyyk.','.kyk.kyk.','kkk...kkk'];m.forEach((r,y)=>[...r].forEach((ch,X)=>{if(ch==='.')return;x.fillStyle=ch==='k'?P.ink:P.gold;x.fillRect(X+1,y+1,1,1)}))});
  const CUP=mk(11,11,x=>{x.fillStyle=P.ink;x.fillRect(1,3,7,7);x.fillRect(8,4,2,4);x.fillStyle=P.cream;x.fillRect(2,4,5,5);x.fillStyle='#7a4a2a';x.fillRect(2,4,5,2);x.fillStyle=P.ink;x.fillRect(9,5,1,2);x.fillStyle='#fff';x.fillRect(3,0,1,2);x.fillRect(5,1,1,2)});
  /* 배경(학교 운동장) */
  let BG=null;
  function buildBG(){BG=mk(VW,VH,x=>{
    for(let y=0;y<240;y++){x.fillStyle=y<120?P.sky1:P.sky2;if(y>=120&&y<128&&(y%2))x.fillStyle=P.sky1;x.fillRect(0,y,VW,1)}
    const cloud=(cx,cy,w)=>{x.fillStyle=P.cloud;x.fillRect(cx,cy,w,6);x.fillRect(cx+4,cy-4,w-10,4);x.fillRect(cx+8,cy-7,w-20,3);x.fillStyle='#dff6fb';x.fillRect(cx,cy+5,w,1)};
    cloud(18,60,44);cloud(150,40,56);cloud(96,96,34);
    /* 학교 건물 */
    const bx=24,by=170,bw=192,bh=118;
    x.fillStyle=P.ink;x.fillRect(bx-1,by-1,bw+2,bh+2);x.fillStyle=P.wall;x.fillRect(bx,by,bw,bh);x.fillStyle=P.wall2;for(let yy=by+8;yy<by+bh;yy+=12)x.fillRect(bx,yy,bw,1);
    x.fillStyle=P.ink;x.fillRect(bx-6,by-10,bw+12,11);x.fillStyle=P.roof;x.fillRect(bx-5,by-9,bw+10,8);x.fillStyle=P.roof2;x.fillRect(bx-5,by-3,bw+10,2);
    x.fillStyle=P.ink;x.fillRect(bx+bw/2-16,by-36,32,27);x.fillStyle=P.wall;x.fillRect(bx+bw/2-15,by-35,30,25);x.fillStyle=P.roof;x.fillRect(bx+bw/2-18,by-40,36,6);
    x.fillStyle=P.ink;x.beginPath();x.arc(bx+bw/2,by-22,8,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(bx+bw/2,by-22,7,0,7);x.fill();x.fillStyle=P.ink;x.fillRect(bx+bw/2,by-28,1,6);x.fillRect(bx+bw/2,by-22,4,1);
    for(let r=0;r<3;r++)for(let c=0;c<8;c++){const wx=bx+10+c*23,wy=by+10+r*30;if(c===3||c===4){if(r===2)continue}x.fillStyle=P.ink;x.fillRect(wx-1,wy-1,16,16);x.fillStyle=P.win;x.fillRect(wx,wy,14,14);x.fillStyle=P.win2;x.fillRect(wx+1,wy+1,5,5);x.fillStyle=P.ink;x.fillRect(wx+7,wy,1,14);x.fillRect(wx,wy+7,14,1)}
    x.fillStyle=P.ink;x.fillRect(bx+bw/2-15,by+bh-30,30,30);x.fillStyle='#7a5236';x.fillRect(bx+bw/2-14,by+bh-29,13,29);x.fillRect(bx+bw/2+1,by+bh-29,13,29);
    x.font=`9px ${FK}`;x.fillStyle=P.ink;x.textAlign='center';x.fillText('인생중학교',bx+bw/2,by+bh-34);
    /* 나무 */
    const tree=(tx,ty)=>{x.fillStyle=P.ink;x.fillRect(tx+5,ty+12,5,14);x.fillStyle='#7a5236';x.fillRect(tx+6,ty+12,3,14);x.fillStyle=P.ink;x.fillRect(tx-1,ty-1,17,15);x.fillStyle=P.grass2;x.fillRect(tx,ty,15,13);x.fillStyle=P.grass;x.fillRect(tx+1,ty+1,9,7)};
    tree(2,262);tree(222,258);
    /* 울타리 · 잔디 · 운동장 */
    x.fillStyle=P.grass2;x.fillRect(0,288,VW,6);x.fillStyle=P.grass;x.fillRect(0,288,VW,3);
    for(let i=0;i<VW;i+=8){x.fillStyle=P.ink;x.fillRect(i,280,2,10);x.fillStyle='#fff';x.fillRect(i,280,1,9)}x.fillStyle=P.ink;x.fillRect(0,283,VW,1);
    x.fillStyle=P.dirt;x.fillRect(0,294,VW,VH-294);
    for(let i=0;i<260;i++){x.fillStyle=Math.random()<.5?P.dirt2:'#d9a46c';x.fillRect(Math.floor(Math.random()*VW),294+Math.floor(Math.random()*(VH-294)),1,1)}
    x.fillStyle=P.line;x.fillRect(0,GROUND+2,VW,1);x.fillRect(0,318,VW,1);for(let i=0;i<VW;i+=6)x.fillRect(i,338,3,1)})}
  /* ---------- 글자(도트 느낌으로 테두리) ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}
    g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,near=0,combo=0,items=0,hits=0,lost=0,best=0;try{best=+(localStorage.getItem('c1a_best')||0)}catch(e){}
  let px=VW/2,vx=0,targetX=null,keyL=false,keyR=false,face=1,step=0,invT=0,shield=0,slowT=0,spawnT=.5,waveT=5,itemT=16,shake=0,flash=0,hitStop=0,hurry=-1,countN=3,countT=0,endT=0,isBest=false;
  const falls=[],parts=[],pops=[],warns=[];const titleBooks=[];
  const lv=()=>Math.min(1,elapsed/TIME);
  function pickKind(){const t=elapsed,p=[0,0];if(t>7)p.push(1,1);if(t>15)p.push(2);if(t>23)p.push(4,4);if(t>32)p.push(2,1);return p[Math.floor(Math.random()*p.length)]}
  function spawn(){const L=lv(),s=pickKind(),f={s,x:10+Math.random()*(VW-20),y:-20,vy:(92+132*L)*(.85+Math.random()*.35),big:false,t:Math.random()*6,passed:false};
    if(s===1){f.amp=18+Math.random()*18;f.fr=2+Math.random()*1.5;f.x0=f.x}if(s===2){f.big=true;f.vy*=.7}if(s===4)f.home=1+L;falls.push(f)}
  function wave(){const n=8,gap=1+Math.floor(Math.random()*(n-2)),w=VW/n;warns.push({gap,n,w,t:1.1});SFX.warn();
    setTimeout(()=>{if(phase!=='play')return;for(let i=0;i<n;i++)if(i!==gap)falls.push({s:3,x:i*w+w/2,y:-20-(i%2)*6,vy:100+80*lv(),big:false,t:i,passed:false})},1100)}
  const hw=f=>f.item?6:f.big?13:7;
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  /* ---------- 캐릭터(도트) ---------- */
  function drawKid(x,y,fr,hurt,blink){x=Math.round(x);y=Math.round(y);const f=face;
    const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?x+a:x-a-w+1,y+b,w,h)};
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-6,y,13,2);
    const lg=fr===1?1:fr===2?-1:0;
    R(-4,-6,3,6+(lg>0?0:-1),P.ink);R(1,-6,3,6+(lg<0?0:-1),P.ink);R(-3,-6,1,5+(lg>0?0:-1),'#3a3a5c');R(2,-6,1,5+(lg<0?0:-1),'#3a3a5c');  // 다리
    R(-5,-14,10,9,P.ink);R(-4,-13,8,7,'#3d5aa8');R(-1,-13,2,4,'#fff');R(0,-12,1,3,P.red);R(-7,-13,3,7,P.ink);R(-6,-12,1,5,'#e07a3c');  // 몸·넥타이·가방
    R(-5,-24,10,10,P.ink);R(-4,-23,8,8,'#ffd5b0');R(-5,-25,10,4,P.ink);R(-4,-24,8,3,'#4a3226');R(-5,-21,2,3,'#4a3226');R(3,-22,2,1,'#4a3226');  // 머리
    if(hurt){R(-2,-20,1,1,P.ink);R(-3,-21,1,1,P.ink);R(-1,-21,1,1,P.ink);R(1,-21,1,1,P.ink);R(3,-21,1,1,P.ink);R(2,-20,1,1,P.ink)}
    else if(blink){R(-2,-19,2,1,P.ink);R(2,-19,2,1,P.ink)}else{R(-2,-20,1,2,P.ink);R(2,-20,1,2,P.ink)}
    R(-3,-17,1,1,'#ff9aa8');R(3,-17,1,1,'#ff9aa8')}
  /* ---------- 그리기 ---------- */
  function drawWorld(t){
    g.drawImage(BG,0,0);
    for(const w of warns){const on=Math.floor(t*10)%2;for(let i=0;i<w.n;i++){const x0=Math.round(i*w.w);if(i===w.gap){g.fillStyle='rgba(60,184,120,.28)';g.fillRect(x0,24,Math.round(w.w),GROUND-24);if(on)text('SAFE',x0+w.w/2,GROUND-14,10,'#d8ffe6',{align:'center',num:1,outline:1});continue}
      if(on){g.fillStyle='rgba(232,74,95,.18)';g.fillRect(x0+1,24,Math.round(w.w)-2,GROUND-24)}g.fillStyle=on?P.red:'#fff';g.fillRect(x0+w.w/2-1,26,3,6);g.fillRect(x0+w.w/2-1,34,3,2)}}
    for(const f of falls){if(!f.item){const k=Math.max(.2,Math.min(1,f.y/GROUND)),sw=Math.round((f.big?22:12)*k);g.fillStyle='rgba(60,30,10,.25)';g.fillRect(Math.round(f.x-sw/2),GROUND+1,sw,2)}}
    const hurt=invT>0;if(!(hurt&&Math.floor(invT*16)%2)){drawKid(px,GROUND,Math.abs(vx)>20?(Math.floor(step)%2?1:2):0,hurt,Math.sin(t*1.7)>.96)}
    if(shield>0){const r=15+(Math.floor(t*8)%2);g.strokeStyle=P.gold;g.lineWidth=1;g.beginPath();g.arc(Math.round(px)+.5,GROUND-12.5,r,0,7);g.stroke();g.fillStyle='rgba(255,212,71,.15)';g.fill()}
    if(hurt){for(let i=0;i<3;i++){const a=t*6+i*2.1;g.drawImage(STAR,Math.round(px+Math.cos(a)*9-5),Math.round(GROUND-32+Math.sin(a)*2-5))}}
    for(const f of falls){const xx=Math.round(f.x),yy=Math.round(f.y);
      if(f.item){const im=f.item==='star'?STAR:CUP;const b=Math.floor(t*6)%2;g.drawImage(im,xx-5,yy-5-b);continue}
      const im=f.big?BIG[f.s]:BOOKS[f.s];const wob=Math.floor(Math.sin(t*6+f.t)*1.4);g.drawImage(im,xx-Math.floor(im.width/2)+wob,yy-Math.floor(im.height/2))}
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*18;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:10,p.col,{align:'center',outline:1})}}
  function drawHUD(){
    g.fillStyle=P.ink;g.fillRect(0,0,VW,22);g.fillStyle=P.ink2;g.fillRect(0,21,VW,1);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    const left=Math.max(0,TIME-elapsed),bw=86,bx=VW/2-bw/2;g.fillStyle=P.ink2;g.fillRect(bx,12,bw,5);g.fillStyle=left<10&&Math.floor(T*6)%2?P.red:P.green;g.fillRect(bx,12,Math.round(bw*left/TIME),5);
    text(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,VW/2,2,10,left<10?'#ffb0bc':'#fff',{align:'center',num:1});
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`✕${hits}`,VW-26,4,9,'#ffb0bc',{align:'right',num:1});text(combo>1?`x${combo}`:'',VW-26,12,9,P.cyan,{align:'right',num:1});
    if(slowT>0){g.drawImage(CUP,VW/2+48,5)}if(muted)text('♪×',VW/2-60,5,9,'#9a8fb0',{num:1})}
  function drawTitle(t){
    g.drawImage(BG,0,0);
    for(const b of titleBooks){g.drawImage(BOOKS[b.s],Math.round(b.x)-7,Math.round(b.y)-8)}
    drawKid(VW/2,GROUND,Math.floor(t*4)%2?1:2,false,Math.sin(t*1.7)>.96);
    const bob=Math.round(Math.sin(t*2)*2);
    text('중간고사 D-1',VW/2,62+bob,12,P.cream,{align:'center',outline:1});
    text('과목',VW/2,80+bob,38,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('피하기',VW/2,118+bob,38,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    box(26,172,188,92,P.cream);
    const L=[['← → 로 피하기','#1b1726'],['맞으면 -80점!',P.red],['스치듯 피하면 보너스',P.blue],['⚠ 사회는 SAFE 칸으로',P.purple],['1분 버티기','#1b1726']];
    L.forEach((l,i)=>text(l[0],38,180+i*16,12,l[1]));
    if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,282,14,'#fff',{align:'center',outline:1});
    text(best?`BEST ${best}`:'S 700  A 500  B 300',VW/2,304,9,P.ink,{align:'center',num:1});
    text(muted?'M: 소리 켜기':'M: 소리 끄기',VW-4,VH-12,9,P.ink,{align:'right'})}
  function drawResult(t){
    drawWorld(t);g.fillStyle='rgba(27,23,38,.55)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,70,196,226,P.cream);
    text(hits?`시험 끝! ${hits}번 맞았다`:'퍼펙트! 한 번도 안 맞았다',VW/2,80,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,104+(1-k)*-10,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'시험 정복!',A:'잘 피했다!',B:'조금만 더!',C:'과목 폭탄에 휩쓸렸다…'}[gr],VW/2,196,14,P.ink,{align:'center'});
    const row=(lb,v,y)=>{text(lb,40,y,11,'#6b5f80');text(v,VW-40,y,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),222);row('맞은 횟수',`${hits} (-${lost})`,238);row('아슬아슬',String(near),254);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,272,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,308,14,'#fff',{align:'center',outline:1})}
  function render(t){
    g.save();if(shake){g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake))}
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawWorld(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'GO!';text(n,VW/2,150,countN>0?56:44,countN>0?'#fff':P.gold,{align:'center',num:1,outline:3})}
      if(elapsed>TIME-10&&elapsed<TIME-8.5&&Math.floor(t*8)%2)text('마지막 10초!',VW/2,120,20,'#ffb0bc',{align:'center',outline:2})}
    g.restore();
    if(slowT>0&&phase==='play'){g.fillStyle='rgba(126,242,255,.1)';g.fillRect(0,0,VW,VH)}
    if(flash>0){g.fillStyle=`rgba(255,255,255,${Math.min(.8,flash)})`;g.fillRect(0,0,VW,VH)}}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!BOOKS&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!BOOKS){buildSprites();buildBG()}
    if(hitStop>0){hitStop-=dt;render(T);return}
    if(phase==='title'){if(Math.random()<dt*2.2)titleBooks.push({s:Math.floor(Math.random()*5),x:10+Math.random()*(VW-20),y:-10,vy:40+Math.random()*30});for(const b of titleBooks)b.y+=b.vy*dt;for(let i=titleBooks.length-1;i>=0;i--)if(titleBooks[i].y>GROUND-4)titleBooks.splice(i,1)}
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.cnt();else if(countN===0)SFX.go();else phase='play'}}
    if(phase==='play')update(dt);
    if(phase==='end')endT+=dt;
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*5);
    render(T)}
  function update(dt){
    const tdt=slowT>0?dt*.45:dt;slowT=Math.max(0,slowT-dt);invT=Math.max(0,invT-dt);
    elapsed+=dt;score+=dt*10;if(elapsed>=TIME){elapsed=TIME;finishRun();return}
    const sp=160,want=(keyR?1:0)-(keyL?1:0);
    if(want){vx+=(want*sp-vx)*Math.min(1,dt*16);targetX=null}else if(targetX!=null){const d=targetX-px;vx=Math.max(-sp*1.3,Math.min(sp*1.3,d*12))}else vx*=Math.pow(.0005,dt);
    px=Math.max(8,Math.min(VW-8,px+vx*dt));if(Math.abs(vx)>20){face=vx>0?1:-1;step+=dt*10}
    spawnT-=tdt;if(spawnT<=0){spawnT=Math.max(.11,.55-.42*lv())*(.7+Math.random()*.6);spawn()}
    waveT-=tdt;if(elapsed>8&&waveT<=0){waveT=Math.max(3.5,8-4.5*lv());wave()}
    itemT-=tdt;if(itemT<=0){itemT=17+Math.random()*6;falls.push({item:Math.random()<.55?'star':'cup',x:16+Math.random()*(VW-32),y:-10,vy:70,t:0})}
    for(const w of warns)w.t-=dt;for(let i=warns.length-1;i>=0;i--)if(warns[i].t<=0)warns.splice(i,1);
    const left=TIME-elapsed;if(left<10&&Math.floor(left)!==hurry){hurry=Math.floor(left);SFX.tick()}
    for(const f of falls){f.t+=tdt;f.y+=f.vy*tdt;if(f.amp!=null)f.x=f.x0+Math.sin(f.t*f.fr)*f.amp;
      if(f.home&&f.y<GROUND-60)f.x+=Math.sign(px-f.x)*Math.min(Math.abs(px-f.x),f.home*26*tdt);
      const h=hw(f);f.x=Math.max(h,Math.min(VW-h,f.x));
      const dx=f.x-px,dy=f.y-(GROUND-12),r=h+6;
      if(dx*dx+dy*dy<r*r){
        if(f.item){f.dead=true;items++;SFX.item();score+=30;burst(f.x,f.y,P.gold,14,90);if(f.item==='star'){shield=1;pop('방패!',px,GROUND-44,P.gold)}else{slowT=3;pop('느려진다!',px,GROUND-44,P.cyan)}}
        else if(invT>0){}
        else if(shield>0){shield=0;f.dead=true;SFX.shield();flash=.4;shake=4;burst(f.x,f.y,SUBJ[f.s].c,16,110);pop('막았다!',px,GROUND-44,P.gold)}
        else{f.dead=true;hits++;combo=0;const c=Math.min(HIT_COST,Math.floor(score));score-=c;lost+=c;invT=1.2;hitStop=.07;shake=7;flash=.5;SFX.hit();burst(px,GROUND-14,SUBJ[f.s].c,22,130);pop(`-${HIT_COST}`,px,GROUND-48,P.red,1)}}
      if(!f.item&&!f.dead&&!f.passed&&f.y>GROUND-12){f.passed=true;const gap=Math.abs(f.x-px)-h-6;if(gap<8&&invT<=0){near++;combo=Math.min(9,combo+1);const b=15*combo;score+=b;SFX.near(combo);pop(combo>1?`아슬! x${combo}`:'아슬!',f.x,GROUND-36,P.cyan);burst(f.x,GROUND-12,P.cyan,5,60)}}
      if(!f.dead&&f.y>=GROUND-4){f.dead=true;if(!f.item){burst(f.x,GROUND-2,SUBJ[f.s].c,5,60);if(f.big){shake=Math.max(shake,2);SFX.thud()}}}}
    for(let i=falls.length-1;i>=0;i--)if(falls[i].dead)falls.splice(i,1)}
  function finishRun(){phase='end';endT=0;if(!hits)score+=100;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c1a_best',score)}catch(e){}}SFX.win();
    for(let i=0;i<40;i++)burst(Math.random()*VW,40+Math.random()*80,[P.red,P.blue,P.yellow,P.purple,P.green,P.gold][i%6],1,140)}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('keyup',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{hits,lost,near,items}})}
  /* ---------- 조작 ---------- */
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;SFX.cnt();return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const onKey=e=>{const d=e.type==='keydown';
    if(['ArrowLeft','a','A'].includes(e.key)){keyL=d;e.preventDefault()}if(['ArrowRight','d','D'].includes(e.key)){keyR=d;e.preventDefault()}
    if(d&&(e.key==='Enter'||e.key===' ')){if(press())e.preventDefault()}
    if(d&&(e.key==='m'||e.key==='M')){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);window.addEventListener('keyup',onKey);
  const toX=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width*VW};
  cv.onpointerdown=e=>{if(press())return;try{cv.setPointerCapture(e.pointerId)}catch(x){}
    if(e.pointerType==='mouse')targetX=toX(e);else{const x=toX(e);keyL=x<VW/2;keyR=x>=VW/2}};
  cv.onpointermove=e=>{if(e.pointerType==='mouse')targetX=toX(e);else if(e.buttons){const x=toX(e);keyL=x<VW/2;keyR=x>=VW/2}};
  cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerType!=='mouse'){keyL=keyR=false}};
  cv.onpointerleave=e=>{if(e.pointerType==='mouse')targetX=null};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},get px(){return px},falls:()=>falls,setX:v=>{targetX=v},setElapsed:v=>{elapsed=v},press};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c1a={id:'c1a',title:'📚 과목 피하기',run};
})();
