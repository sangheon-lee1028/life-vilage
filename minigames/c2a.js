/* ===== 📝 서류 분류왕 (공통 미니게임 2-A) — 도트 게임판 =====
 * 서류 마감 1분 전! 위쪽 컨베이어로 서류가 흘러온다. 맨 앞 서류는 가운데 '검토 창'에 크게 보인다.
 * 아래 서랍 4칸 중 하나를 눌러 맨 앞 서류를 넣는다:  이력서 · 자기소개서 · 증명서 · 반려
 *   반려: 커피 얼룩 · 찢어짐 · 사진 없는 이력서 · 도장 없는 증명서 · 내용이 텅 빈 자소서
 *   (흠 있는 서류는 종류와 상관없이 반려가 정답)
 * 서류가 컨베이어 끝까지 가면 놓친 것(-20). 틀리면 -30. 맞히면 +20 + 빠를수록 최대 +10 + 연속 콤보.
 * 시간이 갈수록 빨라지고, 20초부터는 눈에 덜 띄는 흠(사진·도장 빠짐)이, 38초부터는 거꾸로 온 서류도 나온다.
 * 조작: 서랍 누르기 / 키 1 2 3 4 · A S D F · ← ↓ → ↑
 * 1-A·1-B·1-D 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400,TIME=60,BELT_Y=58,BELT_H=46;
const GRADES=[['S',2400],['A',1800],['B',1200],['C',0]];   // 1분에 서류 약 80장 · 0.6초에 다 맞히면 약 3200점
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  wall:'#dfe6ee',wall2:'#c9d3df',desk:'#a8744a',desk2:'#8a5a36',belt:'#3c3848',belt2:'#57526a',doc:'#fffdf6',line:'#c9c3d6'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const TYPES=[{n:'이력서',c:P.blue,d:'#1f5596'},{n:'자기소개서',c:P.green,d:'#21754a'},{n:'증명서',c:P.yellow,d:'#b5761c'}];
const TRAYS=[{n:'이력서',c:P.blue,d:'#1f5596',k:'1'},{n:'자소서',c:P.green,d:'#21754a',k:'2'},{n:'증명서',c:P.yellow,d:'#b5761c',k:'3'},{n:'반려',c:P.red,d:'#9e2638',k:'4'}];
const CSS=`#mgc2a{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc2a canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc2a';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},cnt:()=>bl(440,.1),go:()=>{bl(660,.08);bl(880,.12,'square',.05,0,.08)},
    ok:c=>{bl(700+Math.min(c,10)*40,.05,'square',.045);bl(1050+Math.min(c,10)*40,.06,'square',.04,0,.05)},stamp:()=>{bl(140,.06,'square',.08,70);bl(90,.08,'triangle',.06,0,.03)},
    no:()=>{bl(200,.2,'sawtooth',.07,120);bl(150,.22,'square',.05,90,.08)},miss:()=>bl(300,.25,'triangle',.06,90),
    combo:()=>[784,988,1318].forEach((f,i)=>bl(f,.06,'square',.045,0,i*.05)),tick:()=>bl(1200,.03,'square',.03),
    win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1))};
  /* ---------- 배경(사무실) ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  let BG=null;
  function buildArt(){BG=mk(VW,VH,x=>{
    R(x,0,0,VW,VH,P.wall);for(let yy=24;yy<VH;yy+=12)R(x,0,yy,VW,1,P.wall2);
    /* 창문(도시) */
    R(x,12,26,96,26,P.ink);R(x,13,27,94,24,'#9fd8f2');R(x,13,42,94,9,'#7fbfdf');for(let i=0;i<8;i++)R(x,16+i*11,34-(i%3)*4,8,17+(i%3)*4,'#5e93b8');R(x,59,27,2,24,P.ink);R(x,13,38,94,1,P.ink);
    /* 시계 */
    R(x,178,25,26,26,P.ink);R(x,179,26,24,24,'#fff');R(x,190,30,2,9,P.ink);R(x,190,38,7,2,P.ink);
    /* 화분 */
    R(x,214,36,16,16,P.ink);R(x,215,37,14,14,'#c0573f');R(x,212,22,20,16,'#3c8a46');R(x,215,18,6,6,'#5fb45a');R(x,224,20,6,6,'#5fb45a');
    /* 책상(검토 창과 서랍이 놓이는 곳) */
    R(x,0,286,VW,2,P.ink);R(x,0,288,VW,VH-288,P.desk);for(let yy=296;yy<VH;yy+=10)R(x,0,yy,VW,1,P.desk2);R(x,0,288,VW,2,'#c99367')})}
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 서류 그리기: 크기 k배(컨베이어 1배, 검토 창 2.4배) ---------- */
  function drawDoc(d,x,y,k,t){const S=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x+a*k),Math.round(y+b*k),Math.ceil(w*k),Math.ceil(h*k))};
    const Wd=28,Hd=36,T=TYPES[d.type];
    g.save();if(d.flip){g.translate(Math.round(x+Wd*k/2),Math.round(y+Hd*k/2));g.rotate(Math.PI);g.translate(-Math.round(x+Wd*k/2),-Math.round(y+Hd*k/2))}
    S(1,1,Wd,Hd,'rgba(0,0,0,.25)');S(-1,-1,Wd+2,Hd+2,P.ink);S(0,0,Wd,Hd,P.doc);
    /* 찢어진 귀퉁이 */
    S(0,0,Wd,5,T.c);S(0,4,Wd,1,T.d);
    if(k>1.5){g.font=`${Math.round(4.2*k)}px ${FK}`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(T.n,Math.round(x+Wd*k/2),Math.round(y+2.6*k))}
    if(d.type===0){   // 이력서: 사진 칸 + 줄
      S(3,8,9,11,P.ink);S(4,9,7,9,d.flaw==='nophoto'?'#fff':'#ffd5b0');
      if(d.flaw==='nophoto'){if(k>1.5){g.font=`${Math.round(6*k)}px ${FK}`;g.fillStyle='#b8b0c8';g.textAlign='center';g.textBaseline='middle';g.fillText('?',Math.round(x+7.5*k),Math.round(y+13.5*k))}}
      else{S(4,9,7,4,'#4a3226');S(5,11,1,1,P.ink);S(8,11,1,1,P.ink);S(4,16,7,2,'#3d5aa8')}
      for(let i=0;i<4;i++)S(14,9+i*3,11,1,P.line);for(let i=0;i<4;i++)S(3,22+i*3,22-(i%2)*5,1,P.line)}
    else if(d.type===1){   // 자기소개서: 글줄
      const lines=d.flaw==='blank'?2:9;for(let i=0;i<lines;i++)S(3,8+i*3,22-((i*7)%9),1,P.line);
      if(d.flaw==='blank'&&k>1.5){g.font=`${Math.round(3.4*k)}px ${FK}`;g.fillStyle='#c0b8d0';g.textAlign='center';g.textBaseline='middle';g.fillText('(내용 없음)',Math.round(x+14*k),Math.round(y+24*k))}}
    else{   // 증명서: 테두리 + 도장
      S(2,7,24,27,T.c);S(3,8,22,25,P.doc);for(let i=0;i<5;i++)S(5,11+i*3,18,1,P.line);
      if(d.flaw==='nostamp'){for(let i=0;i<8;i++)S(17+Math.round(Math.cos(i*.8)*4),27+Math.round(Math.sin(i*.8)*4),1,1,'#e0a0a8')}
      else{S(14,24,8,8,'#c92a3a');S(15,25,6,6,'#e84a5f');S(16,26,4,4,'#c92a3a')}}
    /* 찢어짐: 오른쪽 아래가 들쭉날쭉 뜯겨 나가고 뒷면(회색)이 접혀 보인다 */
    if(d.flaw==='torn'){const zz=[0,2,1,3,2,4,3,5,4,6,5,7];for(let i=0;i<11;i++){const yy=Hd-11+i;S(Wd-zz[i]-1,yy,zz[i]+2,1,'#6a6480');S(Wd-zz[i]-2,yy,1,1,P.ink)}
      for(let i=0;i<5;i++)S(Wd-8+i,Hd-5+i,5-i,1,'#b9b2c9')}
    if(d.flaw==='stain'){g.fillStyle='rgba(122,74,42,.75)';const cx=x+(d.sx||16)*k,cy=y+(d.sy||22)*k;for(let yy=-4;yy<=4;yy++){const w=Math.round(Math.sqrt(16-yy*yy)*1.1);g.fillRect(Math.round(cx-w*k),Math.round(cy+yy*k),Math.ceil(w*2*k),Math.ceil(k))}
      g.fillStyle='rgba(90,50,25,.8)';g.fillRect(Math.round(cx-4*k),Math.round(cy-4*k),Math.ceil(2*k),Math.ceil(k))}
    g.restore()}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,right=0,wrong=0,missed=0,combo=0,bestCombo=0,best=0;try{best=+(localStorage.getItem('c2a_best')||0)}catch(e){}
  let lastSortT=-9,lastWrongT=-9,feverBanner=0,spawnT=0,belt=0,shake=0,flash=0,flashCol='255,80,100',countN=3,countT=0,endT=0,isBest=false,hurry=-1,frontT=0,trayHit=[0,0,0,0],trayOk=[0,0,0,0];
  const docs=[],flying=[],parts=[],pops=[];
  const lv=()=>Math.min(1,elapsed/TIME);
  const speed=()=>34+40*lv();   // 더 빨리 흘러온다
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  function newDoc(){const type=Math.floor(Math.random()*3);const pFlaw=.26+.1*lv();let flaw=null;
    if(Math.random()<pFlaw){const pool=['stain','torn'];if(elapsed>20){if(type===0)pool.push('nophoto','nophoto');if(type===2)pool.push('nostamp','nostamp');if(type===1)pool.push('blank','blank')}flaw=pool[Math.floor(Math.random()*pool.length)]}
    return{type,flaw,flip:elapsed>38&&Math.random()<.22,x:-34,sx:8+Math.random()*12,sy:12+Math.random()*16,born:elapsed}}
  const answerOf=d=>d.flaw?3:d.type;
  const front=()=>docs.reduce((a,d)=>!a||d.x>a.x?d:a,null);
  /* ---------- 서랍(아래 4칸) ---------- */
  const trayRect=i=>({x:8+i*57,y:300,w:53,h:64});
  function drawTrays(t){for(let i=0;i<4;i++){const r=trayRect(i),tr=TRAYS[i],hit=trayHit[i]>0,ok=trayOk[i];const dy=hit?2:0;
      R(g,r.x-1,r.y-1+dy,r.w+2,r.h+2,P.ink);R(g,r.x,r.y+dy,r.w,r.h,tr.c);R(g,r.x,r.y+dy,r.w,4,'rgba(255,255,255,.35)');R(g,r.x,r.y+r.h-6+dy,r.w,6,tr.d);
      R(g,r.x+5,r.y+20+dy,r.w-10,20,P.ink);R(g,r.x+6,r.y+21+dy,r.w-12,18,'#2a2438');   // 넣는 구멍
      for(let s=0;s<Math.min(4,trayCount[i]);s++)R(g,r.x+8,r.y+36-s*2+dy,r.w-16,2,s%2?'#e8e2f4':P.doc);
      text(tr.n,r.x+r.w/2,r.y+5+dy,11,'#fff',{align:'center',outline:1});
      text(tr.k,r.x+r.w/2,r.y+44+dy,9,'rgba(255,255,255,.85)',{align:'center',num:1});
      if(trayCount[i]){const c=String(trayCount[i]);R(g,r.x+r.w-14,r.y-6+dy,16,10,P.ink);R(g,r.x+r.w-13,r.y-5+dy,14,8,'#fff');text(c,r.x+r.w-6,r.y-5+dy,8,P.ink,{align:'center',num:1})}
      if(i===3){g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.arc(r.x+r.w-9.5,r.y+48.5+dy,4,0,7);g.stroke()}
      if(hit){g.fillStyle=ok?'rgba(120,255,160,.35)':'rgba(255,80,100,.35)';g.fillRect(r.x,r.y+dy,r.w,r.h);text(ok?'○':'✕',r.x+r.w/2,r.y+16+dy,18,ok?'#d8ffe6':'#ffd0d8',{align:'center',outline:1})}}
    text('1 2 3 4 · A S D F · ← ↓ → ↑',VW/2,372,8,'rgba(255,240,220,.8)',{align:'center',num:1})}
  const trayCount=[0,0,0,0];
  /* ---------- 화면 ---------- */
  function drawBelt(t){const fever=combo>=10&&phase==='play';
    R(g,0,BELT_Y-6,VW,BELT_H+12,P.ink);
    R(g,0,BELT_Y-5,VW,4,'#8e88a6');R(g,0,BELT_Y-5,VW,1,'#c3bdd8');R(g,0,BELT_Y+BELT_H+1,VW,4,'#8e88a6');R(g,0,BELT_Y+BELT_H+4,VW,1,'#5e5874');   // 위아래 레일
    for(let i=6;i<VW;i+=24){R(g,i,BELT_Y-4,2,2,'#5e5874');R(g,i,BELT_Y+BELT_H+2,2,2,'#5e5874')}                                              // 볼트
    R(g,0,BELT_Y,VW,BELT_H,fever?'#4a3d28':P.belt);const off=Math.floor(belt)%10;
    for(let i=-10;i<VW+10;i+=10){R(g,i+off,BELT_Y,8,BELT_H,fever&&Math.floor(t*10+i/10)%2?'#6a5530':'#46425a');R(g,i+off,BELT_Y,8,1,'#5c5874');R(g,i+off+8,BELT_Y,2,BELT_H,'#2e2b3c')}   // 벨트 칸
    for(let i=12;i<VW;i+=28){const cx=i,cy=BELT_Y+BELT_H+9;R(g,cx-4,cy-4,9,9,P.ink);R(g,cx-3,cy-3,7,7,'#6a6480');const a=belt/6;R(g,cx+Math.round(Math.cos(a)*2),cy+Math.round(Math.sin(a)*2),1,1,'#c3bdd8');R(g,cx,cy,1,1,P.ink)}  // 롤러
    for(let y=BELT_Y;y<BELT_Y+BELT_H;y+=6)R(g,VW-12,y,12,3,Math.floor((y+t*30)/6)%2?P.yellow:P.ink);R(g,VW-12,BELT_Y,1,BELT_H,P.ink);                 // 끝 경고 줄무늬
    if(Math.floor(t*4)%2)R(g,VW-14,BELT_Y-6,2,BELT_H+12,P.red);
    if(fever){g.fillStyle=`rgba(255,212,71,${.12+.08*Math.sin(t*12)})`;g.fillRect(0,BELT_Y-6,VW,BELT_H+12)}}
  /* 도장 든 신입(정면). 서류를 넣을 때마다 도장을 쾅 내리찍는다 */
  function drawClerk(t){const x=46,y=268,r=(a,b,w,h,c)=>R(g,x+a,y+b,w,h,c);const since=T-lastSortT,down=since<.12,sad=T-lastWrongT<.7,happy=combo>=5&&!sad;
    r(-12,0,25,2,'rgba(0,0,0,.2)');
    r(-9,-20,19,20,P.ink);r(-8,-19,17,19,'#fff');r(-8,-19,4,19,'#e6e1ef');r(-1,-19,3,10,'#2f478f');r(0,-18,1,8,'#4a6bd0');
    r(3,-14,5,6,P.ink);r(4,-13,3,4,'#7ef2ff');r(5,-19,1,6,P.red);
    r(-9,-36,19,17,P.ink);r(-8,-35,17,15,'#ffd9b8');r(-8,-35,17,5,'#2a1a2e');r(-9,-33,3,7,'#2a1a2e');r(8,-33,2,5,'#2a1a2e');r(-3,-36,6,2,'#4a3040');
    if(sad){r(-4,-27,3,1,P.ink);r(3,-27,3,1,P.ink);r(-1,-23,3,1,P.ink);r(10,-34,2,4,'#7ef2ff')}
    else if(happy){r(-4,-28,3,1,P.ink);r(-5,-27,1,1,P.ink);r(-2,-27,1,1,P.ink);r(3,-28,3,1,P.ink);r(2,-27,1,1,P.ink);r(5,-27,1,1,P.ink);r(-2,-23,5,1,P.ink);r(-1,-22,3,1,'#e84a5f')}
    else{r(-4,-28,2,2,P.ink);r(3,-28,2,2,P.ink);r(-1,-23,3,1,P.ink)}
    r(-7,-24,2,1,'#ff9aa8');r(6,-24,2,1,'#ff9aa8');
    const ax=x+10,ay=y-16-(down?0:10);R(g,ax-1,ay-1,14,6,P.ink);R(g,ax,ay,12,4,'#fff');R(g,ax+12,ay-4,8,13,P.ink);R(g,ax+13,ay-3,6,4,'#c0573f');R(g,ax+13,ay+1,6,7,'#8a5a36');R(g,ax+12,ay+8,8,3,down?'#d6304a':'#5a3a26');
    if(down){for(let i=0;i<5;i++)R(g,ax+16+Math.round(Math.cos(i*1.3)*9),ay+10+Math.round(Math.sin(i*1.3)*4),2,1,'#fff')}}
  /* 콤보 게이지(오른쪽 세로): 5연속 x1.2 · 10연속 x1.5 = FEVER */
  function drawComboMeter(t){const x=198,y=126,h=128;R(g,x-1,y-1,16,h+2,P.ink);R(g,x,y,14,h,'#3a2f4a');
    const fill=Math.min(1,combo/10),fh=Math.round(h*fill),fever=combo>=10;
    for(let i=0;i<fh;i+=3){const c=fever?(Math.floor(t*12+i/3)%2?P.gold:'#ff9f43'):i<h*.5?P.green:P.purple;R(g,x+1,y+h-i-3,12,2,c)}
    R(g,x-2,y+h-Math.round(h*.5),18,1,'#fff');text('x1.2',x+7,y+h-Math.round(h*.5)-9,7,'#6b5f80',{align:'center',num:1});
    text(fever?'FEVER':String(combo),x+7,y+h+4,fever?8:10,fever?P.red:P.ink,{align:'center',num:1});
    if(fever){for(let i=0;i<3;i++){const fx=x+3+i*4,fy=y-4-((t*30+i*7)%10);R(g,fx,fy,3,3,i%2?P.gold:'#ff6b3d')}}}
  function drawPlay(t){
    g.drawImage(BG,0,0);drawBelt(t);
    const f=front();
    for(const d of docs){drawDoc(d,d.x,BELT_Y+5,1,t);if(d===f){g.strokeStyle=P.gold;g.lineWidth=1;g.strokeRect(Math.round(d.x)-2.5,BELT_Y+2.5,33,42)}}
    /* 검토 창 */
    const fever=combo>=10;box(14,112,212,170,P.cream);
    if(fever){g.strokeStyle=Math.floor(t*8)%2?P.gold:'#ff9f43';g.lineWidth=2;g.strokeRect(14,112,212,170)}
    text('검토 창',22,117,10,'#6b5f80');
    /* 클립보드 */
    R(g,79,121,82,118,P.ink);R(g,80,122,80,116,'#b07a4a');R(g,80,122,80,2,'#c99367');R(g,107,117,26,9,P.ink);R(g,108,118,24,7,'#c9c3d6');R(g,108,118,24,2,'#eeeaf6');
    if(f){const urgent=(f.x+28)/(VW-10);drawDoc(f,86,128,2.4,t);
      R(g,82,232,76,4,P.ink);R(g,83,233,Math.round(74*(1-Math.min(1,urgent))),2,urgent>.75?(Math.floor(t*8)%2?P.red:'#ff9aa8'):P.green)}
    else text('대기 중…',120,170,11,'#f0e0c8',{align:'center'});
    drawClerk(t);drawComboMeter(t);
    /* 도장 쾅 → 서랍으로 휙 */
    for(const fl of flying){const tr=trayRect(fl.tray);
      if(fl.t<.16){const k=fl.t/.16;drawDoc(fl.d,86,128,2.4,t);
        const sc=2.2-1.2*Math.min(1,k*1.4),sx=120,sy=176;g.save();g.translate(sx,sy);g.rotate(-.18);g.scale(sc,sc);
        const col=fl.tray===3?'#d6304a':TRAYS[fl.tray].d,label=fl.tray===3?'반려':'접수';g.globalAlpha=Math.min(1,k*3);
        g.strokeStyle=col;g.lineWidth=2;g.strokeRect(-17,-9,34,18);g.strokeRect(-15,-7,30,14);g.font=`13px ${FK}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(label,0,1);g.restore();
        if(!fl.ok&&k>.6)text('✕',120,150,44,P.red,{align:'center',outline:2})}
      else{const k=Math.min(1,(fl.t-.16)/.26),e=1-(1-k)*(1-k);const x0=86,y0=128,x1=tr.x+12,y1=tr.y+8,cx=(x0+x1)/2,cy=Math.min(y0,y1)-50;
        const bx=(1-e)*(1-e)*x0+2*(1-e)*e*cx+e*e*x1,by=(1-e)*(1-e)*y0+2*(1-e)*e*cy+e*e*y1;
        g.save();const sc=2.4-1.9*e;g.translate(bx+14*sc,by+18*sc);g.rotate(e*(fl.tray<2?-1:1)*1.2);g.translate(-(bx+14*sc),-(by+18*sc));drawDoc(fl.d,bx,by,sc,t);g.restore()}}
    drawTrays(t);
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*16;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:11,p.col,{align:'center',outline:1})}
    if(feverBanner>0){const k=1-feverBanner/1.4,x=-120+k*480;text('FEVER TIME! x1.5',x,190,22,P.gold,{align:'center',outline:2})}}
  function drawHUD(){
    R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    const left=Math.max(0,TIME-elapsed),bw=86,bx=VW/2-bw/2;R(g,bx,12,bw,5,P.ink2);R(g,bx,12,Math.round(bw*left/TIME),5,left<10&&Math.floor(T*6)%2?P.red:P.green);
    text(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,VW/2,2,10,left<10?'#ffb0bc':'#fff',{align:'center',num:1});
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`○${right}`,VW-26,4,9,'#9ff0b8',{align:'right',num:1});text(`✕${wrong+missed}`,VW-26,12,9,'#ffb0bc',{align:'right',num:1})}
  const demo=[{type:0,flaw:null},{type:1,flaw:null},{type:2,flaw:null},{type:0,flaw:'stain',sx:14,sy:24}];
  function drawTitle(t){
    g.drawImage(BG,0,0);drawBelt(t);belt+=.6;
    for(let i=0;i<4;i++)drawDoc(demo[i],((t*20+i*60)%300)-40,BELT_Y+5,1,t);
    const bob=Math.round(Math.sin(t*2)*2);
    box(14,112,212,74,P.cream);
    text('서류 마감 1분 전!',VW/2,118+bob,11,'#6b5f80',{align:'center'});
    text('서류',72,132+bob,34,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('분류왕',152,132+bob,34,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    box(14,192,212,96,P.cream);
    [['맨 앞 서류를 맞는 서랍에 넣기',P.ink],['얼룩·찢어짐·빠진 것 → 반려',P.red],['사진 없는 이력서, 도장 없는 증명서도!',P.purple],['틀리면 -30 · 놓치면 -20',P.blue],['연속으로 맞히면 콤보 보너스',P.green]].forEach((l,i)=>text(l[0],24,198+i*16,10,l[1]));
    drawTrays(t);
    R(g,0,378,VW,22,'rgba(27,23,38,.55)');
    if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,381,14,'#fff',{align:'center',outline:1});
    text(best?`BEST ${best}`:'S 2400 · A 1800 · B 1200',VW/2,172,8,'#6b5f80',{align:'center',num:1})}
  function drawResult(t){
    drawPlay(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,52,196,250,P.cream);
    text('마감! 서류 접수 끝',VW/2,62,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,84,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'인사팀이 스카우트하러 왔다!',A:'꼼꼼하고 빠르다!',B:'조금 헤맸지만 마감은 지켰다',C:'서류 더미에 파묻혔다…'}[gr],VW/2,178,13,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),202);row('맞게 넣음',String(right),218);row('잘못 넣음',String(wrong),234);row('놓친 서류',String(missed),250);row('최고 콤보',String(bestCombo),266);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,284,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,310,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'GO!';text(n,VW/2,170,countN>0?56:44,countN>0?'#fff':P.gold,{align:'center',num:1,outline:3})}
      if(elapsed>TIME-10&&elapsed<TIME-8.5&&Math.floor(t*8)%2)text('마감 10초 전!',VW/2,200,20,'#ffb0bc',{align:'center',outline:2})}
    g.restore();if(flash>0){g.fillStyle=`rgba(${flashCol},${Math.min(.45,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!BG&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!BG)buildArt();
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.cnt();else if(countN===0)SFX.go();else{phase='play';docs.push(newDoc());docs[0].x=40}}}
    if(phase==='play')update(dt);
    if(phase==='end')endT+=dt;
    for(let i=0;i<4;i++)trayHit[i]=Math.max(0,trayHit[i]-dt);
    for(const fl of flying)fl.t+=dt;for(let i=flying.length-1;i>=0;i--)if(flying[i].t>.44)flying.splice(i,1);feverBanner=Math.max(0,feverBanner-dt);
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function update(dt){
    elapsed+=dt;const left=TIME-elapsed;if(left<10&&Math.floor(left)!==hurry){hurry=Math.floor(left);SFX.tick()}
    if(elapsed>=TIME){elapsed=TIME;finishRun();return}
    const v=speed();belt+=v*dt*.5;
    for(const d of docs)d.x+=v*dt;
    spawnT-=dt;const gap=Math.max(.45,1.1-.65*lv());
    if(spawnT<=0){const lastD=docs.reduce((a,d)=>!a||d.x<a.x?d:a,null);if(!lastD||lastD.x>-2){docs.push(newDoc());spawnT=gap*(.85+Math.random()*.3)}}
    /* 끝까지 간 서류 = 놓침 */
    for(let i=docs.length-1;i>=0;i--){const d=docs[i];if(d.x>VW-6){docs.splice(i,1);missed++;combo=0;const c=Math.min(20,Math.floor(score));score-=c;SFX.miss();pop('놓쳤다! -20',VW-30,BELT_Y+50,P.red);flash=.25;flashCol='255,80,100'}}}
  function sort(i){if(phase!=='play')return;const d=front();if(!d)return;
    docs.splice(docs.indexOf(d),1);trayCount[i]++;lastSortT=T;
    const ok=answerOf(d)===i;flying.push({d,tray:i,t:0,ok});trayHit[i]=.35;trayOk[i]=ok;const r=trayRect(i);shake=Math.max(shake,2);
    if(ok){right++;combo++;bestCombo=Math.max(bestCombo,combo);const urgent=Math.min(1,(d.x+28)/(VW-10));const sp=Math.round(10*(1-urgent));const mult=combo>=10?1.5:combo>=5?1.2:1;const pts=Math.round((20+sp)*mult);score+=pts;
      if(i===3)SFX.stamp();else SFX.ok(combo);if(combo===10){feverBanner=1.4;flash=.35;flashCol='255,212,71'}if(combo%5===0){SFX.combo();pop(`콤보 ${combo}! x${mult}`,VW/2,250,P.purple,1)}burst(r.x+r.w/2,r.y+10,P.gold,10,80);pop(`+${pts}`,r.x+r.w/2,r.y-4,P.gold)}
    else{wrong++;lastWrongT=T;combo=0;const c=Math.min(30,Math.floor(score));score-=c;SFX.no();shake=4;flash=.3;flashCol='255,80,100';
      const why=d.flaw?{stain:'얼룩!',torn:'찢어짐!',nophoto:'사진 없음!',nostamp:'도장 없음!',blank:'내용 없음!'}[d.flaw]:`${TYPES[d.type].n}였다`;pop(`✕ ${why}`,VW/2,250,P.red,1)}
  }   // 서류는 시간에 맞춰서만 온다(빨리 치운다고 더 오지 않는다)
  function finishRun(){if(phase==='end')return;phase='end';endT=0;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c2a_best',score)}catch(e){}}SFX.win()}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{right,wrong,missed,bestCombo}})}
  /* ---------- 조작 ---------- */
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;SFX.cnt();return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const KEYMAP={'1':0,'2':1,'3':2,'4':3,a:0,s:1,d:2,f:3,A:0,S:1,D:2,F:3,ArrowLeft:0,ArrowDown:1,ArrowRight:2,ArrowUp:3};
  const onKey=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();press();return}
    if(KEYMAP[e.key]!=null){e.preventDefault();if(phase==='play')sort(KEYMAP[e.key]);else press()}
    if(e.key==='m'||e.key==='M'){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);
  cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*VW,py=(e.clientY-r.top)/r.height*VH;
    if(phase==='play'){for(let i=0;i<4;i++){const t=trayRect(i);if(px>=t.x-3&&px<t.x+t.w+3&&py>=t.y-6&&py<t.y+t.h+6){sort(i);return}}return}press()};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},front,answerOf,sort,press,setElapsed:v=>{elapsed=v}};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c2a={id:'c2a',title:'📝 서류 분류왕',run};
})();
