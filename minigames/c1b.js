/* ===== 🔔 등교 달리기 (공통 미니게임 1-B) — 도트 게임판 =====
 * 지각 3분 전! 집에서 학교까지 골목길을 달린다. 1분 뒤 교문에 도착한다.
 * 점프(↑·스페이스·화면 위쪽 탭)와 슬라이딩(↓·화면 아래쪽 누르기)으로 장애물을 피한다.
 *   낮은 것(라바콘·강아지·자전거·물웅덩이) → 점프 / 높은 것(빨래줄·간판·비둘기) → 슬라이딩
 * 부딪히면 -80점, 잠깐 비틀거림(무적). 물웅덩이는 -40. 떨어진 숙제를 주우면 +20. 가끔 🍞토스트 = 3초 무적 질주.
 * 점수: 1초 10점 + 장애물을 넘을 때마다 +5(연속이면 콤보) + 숙제. 등급 S 1200 · A 950 · B 650
 * 1-A(과목 피하기)와 같은 240×400 도트 판·같은 팔레트·같은 글꼴. */
(function(){
const VW=240,VH=400,GY=292,TIME=60,HIT_COST=80,PX=58;
const GRADES=[['S',1200],['A',950],['B',650],['C',0]];   // 1분에 거의 완벽하면 약 1400점
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  sky1:'#7fd3f0',sky2:'#b5ecf7',cloud:'#ffffff',wall:'#f3c98b',wall2:'#d99c5c',roof:'#b8473a',roof2:'#8c3230',win:'#4a7fb5',win2:'#8fc4e8',
  grass:'#5fb45a',grass2:'#3f8c45',dirt:'#c98f5a',dirt2:'#a86f43',line:'#f6ead0',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  road:'#5a5468',road2:'#4a4558',walk:'#c9c0d6',walk2:'#aaa0bc'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const CSS=`#mgc1b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc1b canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc1b';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},cnt:()=>bl(440,.1),go:()=>{bl(660,.08);bl(880,.12,'square',.05,0,.08)},
    jump:()=>bl(380,.12,'square',.045,760),slide:()=>bl(260,.12,'triangle',.05,140),clear:c=>bl(880+c*50,.05,'square',.03),
    paper:()=>{bl(988,.05,'square',.04);bl(1318,.07,'square',.04,0,.05)},hit:()=>{bl(220,.18,'sawtooth',.08,60);bl(110,.2,'square',.05,50,.04)},
    splash:()=>bl(500,.15,'triangle',.05,120),toast:()=>[523,659,784,1046].forEach((f,i)=>bl(f,.07,'square',.045,0,i*.05)),
    bark:()=>{bl(620,.05,'square',.04,420);bl(620,.05,'square',.04,420,.09)},tick:()=>bl(1200,.03,'square',.03),
    bell:()=>[1046,784,880,587].forEach((f,i)=>bl(f,.35,'triangle',.07,0,i*.3)),step:()=>bl(120,.02,'triangle',.02)};
  /* ---------- 도트 그림 미리 만들기 ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  const rnd=(a,b)=>a+Math.random()*(b-a);
  let FAR=null,NEAR=null,GROUNDT=null,SCHOOL=null;
  function buildArt(){
    /* 먼 동네(아파트 실루엣) — 가로로 이어 붙는 띠 */
    FAR=mk(480,120,x=>{let px=0;while(px<480){const w=rnd(26,44)|0,h=rnd(50,110)|0;x.fillStyle='#a9d9ee';x.fillRect(px,120-h,w,h);x.fillStyle='#93c9e2';for(let wy=120-h+6;wy<118;wy+=8)for(let wx=px+4;wx<px+w-4;wx+=7)x.fillRect(wx,wy,3,4);px+=w+2}});
    /* 가까운 골목(주택·가게) */
    NEAR=mk(480,110,x=>{let px=0,i=0;const cols=[[P.wall,P.wall2,P.roof],['#e8b4c0','#c98a9a','#6a4f8f'],['#c7e3b0','#9cc483','#3c7a8c'],['#f7e3a3','#d9bd6c','#c0573f']];
      while(px<480){const [w1,w2,rf]=cols[i%4],w=(rnd(56,76))|0,h=(rnd(62,94))|0,top=110-h;
        x.fillStyle=P.ink;x.fillRect(px,top-1,w,h+1);x.fillStyle=w1;x.fillRect(px+1,top,w-2,h);x.fillStyle=w2;x.fillRect(px+1,top+h-4,w-2,4);
        x.fillStyle=P.ink;x.fillRect(px-2,top-7,w+4,8);x.fillStyle=rf;x.fillRect(px-1,top-6,w+2,6);
        for(let r=0;r<2;r++)for(let c=0;c<2;c++){const wx=px+8+c*(w/2-4),wy=top+8+r*20;x.fillStyle=P.ink;x.fillRect(wx-1,wy-1,12,12);x.fillStyle=P.win;x.fillRect(wx,wy,10,10);x.fillStyle=P.win2;x.fillRect(wx+1,wy+1,4,4)}
        if(i%3===1){x.fillStyle=P.ink;x.fillRect(px+6,top+h-22,w-12,12);x.fillStyle=['#e84a5f','#3c8fe0','#3cb878'][i%3];x.fillRect(px+7,top+h-21,w-14,10);x.font=`8px ${FK}`;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(['분식','문구','편의점','빵집'][i%4],px+w/2,top+h-16)}
        else{x.fillStyle=P.ink;x.fillRect(px+w/2-6,top+h-18,12,18);x.fillStyle='#7a5236';x.fillRect(px+w/2-5,top+h-17,10,17)}
        px+=w+4;i++}});
    /* 길바닥(보도블록+도로) */
    GROUNDT=mk(32,VH-GY,x=>{x.fillStyle=P.walk;x.fillRect(0,0,32,26);x.fillStyle=P.walk2;x.fillRect(0,0,32,2);for(let i=0;i<32;i+=16){x.fillRect(i,2,1,24)}x.fillRect(0,13,32,1);x.fillStyle='#e7e0ef';x.fillRect(1,3,14,1);
      x.fillStyle=P.ink;x.fillRect(0,26,32,2);x.fillStyle=P.road;x.fillRect(0,28,32,VH-GY-28);x.fillStyle=P.road2;for(let i=0;i<14;i++)x.fillRect((i*7)%32,30+((i*13)%(VH-GY-32)),2,1);
      x.fillStyle=P.line;x.fillRect(4,60,14,3)});
    /* 도착 학교 정문 */
    SCHOOL=mk(150,130,x=>{x.fillStyle=P.ink;x.fillRect(10,20,130,111);x.fillStyle=P.wall;x.fillRect(11,21,128,110);x.fillStyle=P.ink;x.fillRect(4,12,142,10);x.fillStyle=P.roof;x.fillRect(5,13,140,8);
      for(let c=0;c<5;c++){const wx=18+c*25;x.fillStyle=P.ink;x.fillRect(wx-1,32,18,18);x.fillStyle=P.win;x.fillRect(wx,33,16,16);x.fillStyle=P.win2;x.fillRect(wx+1,34,6,6)}
      x.fillStyle=P.ink;x.fillRect(0,62,24,68);x.fillRect(126,62,24,68);x.fillStyle='#c9c0d6';x.fillRect(1,63,22,67);x.fillRect(127,63,22,67);
      x.fillStyle=P.ink;x.fillRect(4,70,16,22);x.fillStyle=P.cream;x.fillRect(5,71,14,20);x.font=`7px ${FK}`;x.fillStyle=P.ink;x.textAlign='center';x.fillText('인생',12,80);x.fillText('중학교',12,88);
      x.fillStyle='#7a5236';for(let i=28;i<124;i+=8)x.fillRect(i,96,3,34);x.fillRect(26,96,98,3)})}
  /* ---------- 글자·상자 (1-A와 같은 방식) ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,elapsed=0,score=0,papers=0,cleared=0,combo=0,hits=0,lost=0,best=0;try{best=+(localStorage.getItem('c1b_best')||0)}catch(e){}
  let y=0,vy=0,onGround=true,slideT=0,holdSlide=false,invT=0,toastT=0,stumbleT=0,dist=0,step=0,shake=0,flash=0,hitStop=0,hurry=-1,countN=3,countT=0,endT=0,isBest=false,nextObs=1.2,nextPaper=2,nextToast=20,arriveX=null,stepT=0;
  const obs=[],parts=[],pops=[],clouds=[{x:30,y:50,w:40},{x:150,y:34,w:52},{x:220,y:80,w:30}];
  const lv=()=>Math.min(1,elapsed/TIME);
  const speed=()=>(toastT>0?1.35:1)*(stumbleT>0?.55:1)*(115+95*lv());
  /* 장애물 종류: kind, w, h, 높이(바닥에서 띄운 정도), 낮은지(점프)/높은지(슬라이딩) */
  /* 모든 장애물은 길과 같은 속도로 다가온다(강아지·비둘기가 따로 빨라지거나 느려지면 앞뒤 장애물과 겹쳐 못 피하게 된다) */
  const KINDS={cone:{w:9,h:12,lift:0,low:1},dog:{w:16,h:11,lift:0,low:1},bike:{w:24,h:18,lift:0,low:1},puddle:{w:22,h:3,lift:0,low:1,soft:1},
    sign:{w:22,h:14,lift:20,low:0},laundry:{w:30,h:12,lift:21,low:0},birds:{w:24,h:10,lift:22,low:0}};
  /* 앞 장애물과의 최소 간격(픽셀): 점프 한 번에 공중에 떠 있는 거리(약 0.68초 × 속도)를 기준으로 정한다 */
  function needGap(prevLow,nextLow){const air=.7*(115+95*lv())*1.05;   // 비틀거림·토스트와 상관없는 기본 속도로(느릴 때 좁게 놓였다가 빨라지면 못 피한다)
    if(prevLow&&!nextLow)return air+52;      // 넘고 내려와서 슬라이딩할 틈(사람 반응 시간 여유)
    if(prevLow&&nextLow)return air*.95;       // 착지하고 다시 점프할 틈
    if(!prevLow&&nextLow)return 44;           // 일어나서 점프할 틈
    return 24}
  let lastObs=null;
  function place(k){const d=KINDS[k];let x=VW+10;if(lastObs){const end=lastObs.x+lastObs.w;x=Math.max(x,end+needGap(lastObs.low,d.low))}
    const o={k,x,w:d.w,h:d.h,lift:d.lift,low:d.low,run:0,soft:d.soft,t:0,passed:false};obs.push(o);lastObs=o;return o}
  function spawnObs(){if(lastObs&&lastObs.x>VW+30)return;   // 아직 화면 밖에 줄 서 있으면 이번엔 쉰다
    const t=elapsed,pool=['cone','cone','puddle'];if(t>5)pool.push('sign','dog');if(t>12)pool.push('bike','laundry');if(t>20)pool.push('birds','dog','sign');if(t>33)pool.push('bike','birds');
    const k=pool[Math.floor(Math.random()*pool.length)];place(k);if(k==='dog')SFX.bark();
    /* 가끔 짝으로(낮은 것 뒤에 높은 것 — 간격은 needGap 이 지켜 준다) */
    if(t>27&&Math.random()<.25)place(KINDS[k].low?'sign':'cone')}
  function burst(x,yy,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y:yy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,yy,col,big){pops.push({t,x,y:yy,col,big,life:1})}
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  /* ---------- 주인공(옆모습) ---------- */
  /* 옆모습 학생(오른쪽 보기). 발 가운데가 (x,gy). 부위마다 검은 테두리 → 색 → 그늘·하이라이트 순서로 그린다.
   * 달리기 4프레임(다리·팔 번갈아, 몸 들썩) · 점프(무릎 접고 팔 위로) · 슬라이딩(한 발 쭉 뻗고 뒤로 기대기) · 부딪힘(× 눈·땀) */
  const K={k:P.ink,h:'#3a2620',H:'#76503f',s:'#ffd9b8',d:'#e7ad86',b:'#4a6bd0',B:'#2f478f',L:'#7d97ea',w:'#ffffff',r:P.red,p:'#3b3b5a',q:'#28283f',o:'#2b2236',x:'#f4f0ff',gb:'#f08a3c',G:'#b65e28',c:'#ff9aa8'};
  function drawKid(x,gy,fr,pose,hurt){x=Math.round(x);gy=Math.round(gy);
    const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,gy+b,w,h)};
    const O=(a,b,w,h,c)=>{R(a-1,b-1,w+2,h+2,K.k);R(a,b,w,h,c)};   // 테두리 있는 덩어리
    const sh=Math.round(13*(1+Math.min(0,(gy-GY))/80));g.fillStyle='rgba(30,20,40,.28)';g.fillRect(x-Math.round(sh/2),GY,sh,2);
    if(pose==='slide'){
      /* 속도선 */
      g.fillStyle='rgba(255,255,255,.75)';R(-22,-10,7,1,'rgba(255,255,255,.75)');R(-26,-6,9,1,'rgba(255,255,255,.6)');R(-20,-2,5,1,'rgba(255,255,255,.75)');
      O(-11,-9,4,6,K.gb);R(-11,-5,4,2,K.G);                                   // 가방(뒤로 깔림)
      O(-9,-3,3,2,K.B);R(-11,-2,2,2,K.s);R(-12,-2,1,1,K.k);                  // 뒷팔로 땅 짚기
      O(-2,-4,5,3,K.q);                                                       // 접은 뒷다리
      O(1,-4,9,3,K.p);R(1,-4,9,1,'#4d4d70');R(10,-4,1,3,K.x);O(11,-6,3,5,K.o);R(12,-6,2,1,'#5a4a66');  // 쭉 뻗은 앞다리·양말·신발
      O(-6,-10,8,7,K.b);R(-6,-10,2,7,K.B);R(1,-10,1,6,K.L);R(-1,-10,2,2,K.w);R(0,-9,1,3,K.r);           // 뒤로 기댄 몸
      O(1,-8,4,2,K.b);R(5,-8,2,2,K.s);                                        // 앞팔 앞으로
      O(-8,-17,8,8,K.s);R(-8,-17,8,3,K.h);R(-8,-17,2,7,K.h);R(-6,-17,3,1,K.H);R(-1,-15,1,1,K.h);       // 머리(뒤로 젖힘)
      R(-10,-16,2,1,K.h);R(-11,-14,2,1,K.h);R(-10,-12,1,1,K.h);              // 날리는 머리카락
      if(hurt){R(-3,-13,1,1,K.k);R(-1,-13,1,1,K.k);R(-2,-12,1,1,K.k)}else{R(-3,-13,2,1,K.k)}             // 질끈 감은 눈
      R(-2,-11,1,1,K.c);R(-1,-10,2,1,K.k);return}
    const air=pose==='jump';
    const F=[[3,-3,0,1,0],[1,-1,1,0,-1],[-3,3,1,0,0],[-1,1,0,1,-1]][fr%4];
    const bob=air?0:F[4];
    /* 뒷팔 */
    if(air){O(-3,-20+bob,2,4,K.B);R(-3,-16+bob,2,2,K.d)}else{const s=-F[0];O(-1+Math.round(s*.6),-16+bob,2,5,K.B);R(-1+Math.round(s*.6),-11+bob,2,2,K.d)}
    /* 다리 */
    if(air){O(-5,-8,3,4,K.q);O(-7,-5,4,2,K.o);                               // 뒷다리 뒤로
            O(0,-9,4,3,K.p);O(3,-7,3,4,K.p);O(4,-3,4,2,K.o);R(3,-4,3,1,K.x)} // 앞다리 무릎 접고 앞으로
    else{const leg=(dx,lift,c)=>{O(-1+dx,-9-lift,3,7,c);R(-1+dx,-3-lift,3,1,K.x);O(-1+dx,-2-lift,4,2,K.o);R(-1+dx,-2-lift,4,1,'#5a4a66')};
         leg(F[1],F[3],K.q);leg(F[0],F[2],K.p)}
    /* 가방 */
    O(-9,-19+bob,4,9,K.gb);R(-9,-12+bob,4,2,K.G);R(-8,-18+bob,1,1,'#ffb978');R(-5,-19+bob,4,1,K.k);
    /* 몸(교복 자켓) */
    O(-4,-19+bob,9,10,K.b);R(-4,-19+bob,2,10,K.B);R(4,-18+bob,1,8,K.L);R(-4,-10+bob,9,1,K.B);
    R(2,-19+bob,3,1,K.w);R(3,-18+bob,2,1,K.w);R(3,-17+bob,1,4,K.r);R(1,-14+bob,1,1,K.k);R(1,-12+bob,1,1,K.k);
    /* 앞팔 */
    if(air){O(2,-24+bob,2,5,K.b);R(2,-26+bob,2,2,K.s)}else{const s=F[0];O(1+Math.round(s*.7),-17+bob,2,5,K.b);R(1+Math.round(s*.7),-12+bob,2,2,K.s)}
    /* 머리 */
    const hy=-30+bob;
    O(-4,hy,10,10,K.s);R(-4,hy+9,10,1,K.d);
    R(-4,hy,10,3,K.h);R(-4,hy+3,3,4,K.h);R(4,hy+3,2,1,K.h);R(5,hy+3,1,2,K.h);R(-5,hy+1,1,5,K.k);R(-4,hy-1,10,1,K.k);
    R(-2,hy,4,1,K.H);R(0,hy+1,2,1,K.H);
    const fl=Math.floor(fr/2)%2;R(-6,hy+2+fl,1,1,K.h);R(-7,hy+3+fl,1,1,K.h);                              // 뒤로 날리는 머리카락
    R(-1,hy+5,1,2,K.d);                                                                                    // 귀
    if(hurt){R(2,hy+4,1,1,K.k);R(4,hy+4,1,1,K.k);R(3,hy+5,1,1,K.k);R(2,hy+6,1,1,K.k);R(4,hy+6,1,1,K.k);R(-6,hy-1,2,3,P.cyan);R(-6,hy-1,1,1,'#fff')}
    else{R(2,hy+4,2,3,K.k);R(3,hy+4,1,1,K.w)}
    R(4,hy+7,1,1,K.c);R(5,hy+8,1,1,K.k);if(!air)R(4,hy+8,1,1,K.k);
    if(toastT>0){O(5,hy+7,6,4,'#f0c070');R(6,hy+8,4,2,'#fff2c8')}}                                         // 토스트 물기
  /* ---------- 장애물 그리기 ---------- */
  function drawObs(o,t){const x=Math.round(o.x),b=GY-o.lift,top=b-o.h;g.fillStyle=P.ink;
    switch(o.k){
      case 'cone':g.fillRect(x-1,b-12,11,12);g.fillStyle='#ff8a3d';g.fillRect(x,b-11,9,10);g.fillStyle='#fff';g.fillRect(x+2,b-7,5,2);g.fillStyle=P.ink;g.fillRect(x-2,b-2,13,2);break;
      case 'puddle':{   // 물웅덩이: 보도블록 위에서 잘 보이게 진한 파랑 + 검은 테두리 + 출렁이는 물결·반짝임
        const r=Math.floor(t*6)%3;g.fillStyle=P.ink;g.fillRect(x+2,b-6,o.w-4,7);g.fillRect(x,b-5,o.w,5);
        g.fillStyle='#1f5fb0';g.fillRect(x+1,b-5,o.w-2,4);g.fillRect(x+3,b-6+1,o.w-6,1);
        g.fillStyle='#3c8fe0';g.fillRect(x+2,b-5,o.w-4,2);
        g.fillStyle='#bfe8ff';g.fillRect(x+4+r*2,b-4,5,1);g.fillRect(x+13-r,b-3,4,1);
        if(Math.floor(t*4)%2){g.fillStyle='#fff';g.fillRect(x+6,b-8,1,1);g.fillRect(x+16,b-9,1,1)}break}
      case 'dog':{const f=Math.floor(t*12)%2;g.fillRect(x,b-10,16,7);g.fillRect(x-2,b-13,7,7);g.fillStyle='#c98a4a';g.fillRect(x+1,b-9,14,5);g.fillRect(x-1,b-12,5,5);g.fillStyle=P.ink;g.fillRect(x,b-10,1,1);g.fillRect(x-2,b-9,1,1);
        g.fillRect(x+1,b-4,2,4-f);g.fillRect(x+12,b-4,2,3+f);g.fillRect(x+15,b-11,3,2);break}
      case 'bike':{g.strokeStyle=P.ink;g.lineWidth=2;g.beginPath();g.arc(x+5,b-5,5,0,7);g.arc(x+19,b-5,5,0,7);g.stroke();g.fillRect(x+5,b-10,14,2);g.fillRect(x+11,b-16,2,8);g.fillStyle=P.red;g.fillRect(x+6,b-9,12,1);g.fillStyle=P.ink;g.fillRect(x+8,b-17,6,2);g.fillRect(x+17,b-15,4,2);break}
      case 'sign':g.fillRect(x+10,top-28,2,28);g.fillRect(x-1,top-1,o.w+2,o.h+2);g.fillStyle='#ffd447';g.fillRect(x,top,o.w,o.h);g.fillStyle=P.ink;g.font=`8px ${FK}`;g.textAlign='center';g.textBaseline='middle';g.fillText('공사중',x+o.w/2,top+o.h/2+1);break;
      case 'laundry':g.fillRect(x-2,top-30,2,44);g.fillRect(x+o.w,top-30,2,44);g.fillRect(x,top-2,o.w,1);
        [['#ff8fa3',0],['#8fd0ff',10],['#fff',20]].forEach(([c,dx])=>{g.fillStyle=P.ink;g.fillRect(x+dx,top-1,9,o.h+1);g.fillStyle=c;g.fillRect(x+dx+1,top,7,o.h-1)});break;
      case 'birds':{const f=Math.floor(t*10)%2;for(let i=0;i<3;i++){const bx=x+i*8,by=top+(i%2)*4;g.fillStyle=P.ink;g.fillRect(bx,by+2,6,3);g.fillStyle='#b8b8c8';g.fillRect(bx+1,by+2,4,2);g.fillStyle=P.ink;if(f){g.fillRect(bx-1,by,3,2);g.fillRect(bx+4,by,3,2)}else{g.fillRect(bx-1,by+4,3,2);g.fillRect(bx+4,by+4,3,2)}g.fillStyle=P.yellow;g.fillRect(bx+6,by+3,1,1)}break}}}
  /* ---------- 세상 그리기 ---------- */
  function drawWorld(t){
    for(let yy=0;yy<GY;yy++){g.fillStyle=yy<140?P.sky1:P.sky2;if(yy>=140&&yy<148&&(yy%2))g.fillStyle=P.sky1;g.fillRect(0,yy,VW,1)}
    for(const c of clouds){const cx=Math.round(c.x);g.fillStyle=P.cloud;g.fillRect(cx,c.y,c.w,6);g.fillRect(cx+4,c.y-4,c.w-10,4);g.fillRect(cx+8,c.y-7,Math.max(4,c.w-20),3)}
    const fo=Math.floor(dist*.2)%480,no=Math.floor(dist*.55)%480;
    g.drawImage(FAR,-fo,GY-150);g.drawImage(FAR,480-fo,GY-150);
    g.drawImage(NEAR,-no,GY-110);g.drawImage(NEAR,480-no,GY-110);
    if(arriveX!=null)g.drawImage(SCHOOL,Math.round(arriveX),GY-130);
    const go=Math.floor(dist)%32;for(let x=-go;x<VW;x+=32)g.drawImage(GROUNDT,x,GY);
    for(const o of obs)drawObs(o,t);
    const pose=slideT>0?'slide':(!onGround?'jump':'run');
    if(!(invT>0&&stumbleT<=0&&Math.floor(invT*16)%2))drawKid(PX,GY+y,Math.floor(step),pose,stumbleT>0);
    if(toastT>0&&Math.floor(t*12)%2){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<3;i++)g.fillRect(PX-14-i*6,GY+y-18+i*5,4,1)}
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*18;if(p.life<.25&&Math.floor(p.life*40)%2)continue;text(p.t,p.x,yy,p.big?14:10,p.col,{align:'center',outline:1})}
    /* 아래: 학교까지 가는 길 지도 */
    box(10,VH-52,VW-20,40,P.cream);text('집',20,VH-40,11,P.ink);text('학교',VW-22,VH-40,11,P.ink,{align:'right'});
    const mx0=40,mx1=VW-54;g.fillStyle=P.paper2;g.fillRect(mx0,VH-34,mx1-mx0,3);for(let i=mx0;i<mx1;i+=10){g.fillStyle=P.paper;g.fillRect(i,VH-34,5,3)}
    const kx=Math.round(mx0+(mx1-mx0)*Math.min(1,elapsed/TIME));g.fillStyle=P.ink;g.fillRect(kx-3,VH-41,7,8);g.fillStyle='#3d5aa8';g.fillRect(kx-2,VH-40,5,6);g.fillStyle='#ffd5b0';g.fillRect(kx-2,VH-44,5,4);
    g.fillStyle=P.roof;g.fillRect(mx1+2,VH-40,8,6)}
  function drawHUD(){
    g.fillStyle=P.ink;g.fillRect(0,0,VW,22);g.fillStyle=P.ink2;g.fillRect(0,21,VW,1);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.max(0,Math.round(score))).padStart(4,'0'),5,11,10,'#fff',{num:1});
    const left=Math.max(0,TIME-elapsed),bw=86,bx=VW/2-bw/2;g.fillStyle=P.ink2;g.fillRect(bx,12,bw,5);g.fillStyle=left<10&&Math.floor(T*6)%2?P.red:P.green;g.fillRect(bx,12,Math.round(bw*left/TIME),5);
    text(`${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,VW/2,2,10,left<10?'#ffb0bc':'#fff',{align:'center',num:1});
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    text(`✕${hits}`,VW-26,4,9,'#ffb0bc',{align:'right',num:1});text(`📄${papers}`,VW-26,12,9,'#fff',{align:'right',num:1})}
  function drawTitle(t){
    dist+=0;drawWorld(t);
    const bob=Math.round(Math.sin(t*2)*2);
    text('지각 3분 전!',VW/2,46+bob,12,P.cream,{align:'center',outline:1});
    text('등교',VW/2,62+bob,38,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('달리기',VW/2,100+bob,38,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    box(22,148,196,106,P.cream);
    [['↑ 점프 · ↓ 슬라이딩',P.ink],['낮은 건 점프로 넘기',P.blue],['높은 건 슬라이딩으로',P.purple],['부딪히면 -80점!',P.red],['떨어진 숙제를 주워라',P.green]].forEach((l,i)=>text(l[0],34,156+i*16,12,l[1]));
    g.fillStyle=P.paper2;g.fillRect(32,238,176,1);text(best?`BEST ${best}`:'S 1200  A 950  B 650',VW/2,242,9,'#6b5f80',{align:'center',num:1});
    if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,262,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){
    drawWorld(t);g.fillStyle='rgba(27,23,38,.55)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,56,196,236,P.cream);
    text(hits?`교문 통과! ${hits}번 부딪혔다`:'퍼펙트 등교! 한 번도 안 부딪혔다',VW/2,66,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,90,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    text({S:'종 치기 전에 여유 있게 도착!',A:'아슬아슬 세이프!',B:'겨우 세이프…',C:'교문 앞에서 선생님과 눈이 마주쳤다…'}[gr],VW/2,182,13,P.ink,{align:'center'});
    const row=(lb,v,yy)=>{text(lb,40,yy,11,'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),208);row('부딪힌 횟수',`${hits} (-${lost})`,224);row('넘은 장애물',String(cleared),240);row('주운 숙제',String(papers),256);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,274,10,P.red,{align:'center',num:1});
    if(endT>.8&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,302,14,'#fff',{align:'center',outline:1})}
  function render(t){
    g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawWorld(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'GO!';text(n,VW/2,120,countN>0?56:44,countN>0?'#fff':P.gold,{align:'center',num:1,outline:3})}
      if(elapsed>TIME-10&&elapsed<TIME-8.5&&Math.floor(t*8)%2)text('교문이 보인다!',VW/2,100,20,'#fff',{align:'center',outline:2})}
    g.restore();if(flash>0){g.fillStyle=`rgba(255,255,255,${Math.min(.8,flash)})`;g.fillRect(0,0,VW,VH)}}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!FAR&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!FAR)buildArt();
    if(hitStop>0){hitStop-=dt;render(T);return}
    for(const c of clouds){c.x-=dt*(phase==='play'?8:4);if(c.x<-60)c.x=VW+10}
    if(phase==='title'){dist+=dt*60;step+=dt*8}
    if(phase==='count'){dist+=dt*30;step+=dt*6;countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.cnt();else if(countN===0)SFX.go();else phase='play'}}
    if(phase==='play')update(dt);
    if(phase==='end'){endT+=dt;if(arriveX!=null&&arriveX>PX-70){const v=60*dt;arriveX-=v;dist+=v}}
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*1.1;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*5);
    render(T)}
  function update(dt){
    invT=Math.max(0,invT-dt);toastT=Math.max(0,toastT-dt);stumbleT=Math.max(0,stumbleT-dt);
    elapsed+=dt;score+=dt*10;const v=speed();dist+=v*dt;step+=dt*(v/14);
    stepT-=dt;if(onGround&&slideT<=0&&stepT<=0){stepT=.18;SFX.step()}
    const left=TIME-elapsed;if(left<10&&Math.floor(left)!==hurry){hurry=Math.floor(left);SFX.tick()}
    if(left<=6&&arriveX==null)arriveX=VW+40;if(arriveX!=null)arriveX-=v*dt*.9;
    if(elapsed>=TIME){elapsed=TIME;finishRun();return}
    /* 점프·슬라이딩 물리 */
    if(!onGround){vy+=980*dt;y+=vy*dt;if(y>=0){y=0;vy=0;onGround=true;burst(PX,GY,P.walk2,4,40)}}
    if(slideT>0){slideT-=dt;if(holdSlide&&onGround)slideT=Math.max(slideT,.05);
      if(onGround&&Math.random()<dt*40)parts.push({x:PX-6+Math.random()*4,y:GY-1-Math.random()*3,vx:-40-Math.random()*50,vy:-20-Math.random()*30,life:.7,col:Math.random()<.5?'#e6dcef':P.walk2})}   // 슬라이딩 흙먼지
    /* 장애물·숙제 만들기 */
    if(left>7){nextObs-=dt;if(nextObs<=0){nextObs=Math.max(.55,1.35-.7*lv())*rnd(.8,1.35);spawnObs()}
      nextPaper-=dt;if(nextPaper<=0){nextPaper=rnd(1.6,3.2);obs.push({k:'paper',x:VW+10,w:8,h:9,lift:Math.random()<.5?4:44,paper:1,t:0})}
      nextToast-=dt;if(nextToast<=0){nextToast=rnd(18,24);obs.push({k:'toast',x:VW+10,w:10,h:8,lift:30,toast:1,t:0})}}
    const sliding=slideT>0,kh=sliding?13:22,ky0=GY+y-kh,ky1=GY+y,kx0=PX-5,kx1=PX+6;
    for(const o of obs){o.t+=dt;o.x-=(v+(o.run||0))*dt;
      const b=GY-o.lift,top=b-o.h,ox0=o.x+1,ox1=o.x+o.w-1;
      const overlap=kx1>ox0&&kx0<ox1&&ky1>top+1&&ky0<b-1;
      if(o.paper||o.toast){if(!o.dead&&overlap){o.dead=true;if(o.paper){papers++;score+=20;SFX.paper();pop('+20',o.x+4,top-6,P.cream)}else{toastT=3;invT=Math.max(invT,3);score+=30;SFX.toast();pop('토스트 질주!',PX+20,GY-60,P.gold,1)}burst(o.x+4,top+4,P.gold,10,70)}
        else if(!o.dead)drawLater(o)}
      else if(!o.dead&&overlap){
        if(toastT>0){o.dead=true;burst(o.x+o.w/2,top+o.h/2,P.yellow,10,90);pop('비켜!',o.x,top-8,P.gold);continue}
        if(invT>0)continue;
        if(o.soft){o.dead=true;hits++;combo=0;const c=Math.min(40,Math.floor(score));score-=c;lost+=c;stumbleT=.5;invT=.6;SFX.splash();burst(o.x+o.w/2,b-2,'#9fd3f5',14,80);pop('철퍽! -40',PX,GY-40,'#9fd3f5')}
        else{o.dead=true;hits++;combo=0;const c=Math.min(HIT_COST,Math.floor(score));score-=c;lost+=c;stumbleT=.8;invT=1.2;hitStop=.07;shake=6;flash=.45;SFX.hit();burst(PX,GY+y-12,P.red,18,110);pop(`-${HIT_COST}`,PX,GY-50,P.red,1)}}
      if(!o.paper&&!o.toast&&!o.dead&&!o.passed&&o.x+o.w<kx0){o.passed=true;cleared++;combo=Math.min(9,combo+1);score+=5*Math.min(3,combo);SFX.clear(combo);if(combo>=3)pop(`x${combo}`,PX,GY-46,P.cyan)}}
    for(let i=obs.length-1;i>=0;i--)if(obs[i].x<-60||obs[i].dead&&!(obs[i].paper||obs[i].toast)&&false)obs.splice(i,1);
    for(let i=obs.length-1;i>=0;i--)if(obs[i].dead&&(obs[i].paper||obs[i].toast))obs.splice(i,1)}
  function drawLater(){} // 숙제·토스트는 drawObs 다음에 drawPickups 로 그린다
  /* 숙제·토스트 그림 — drawObs 에 없는 것 */
  const _drawObs=drawObs;drawObs=function(o,t){if(o.dead&&!(o.paper||o.toast))return;
    if(o.paper){const x=Math.round(o.x),b=GY-o.lift-o.h+Math.round(Math.sin(t*4+o.x)*1.5);g.fillStyle=P.ink;g.fillRect(x-1,b-1,10,11);g.fillStyle='#fff';g.fillRect(x,b,8,9);g.fillStyle=P.blue;g.fillRect(x+1,b+2,6,1);g.fillRect(x+1,b+4,6,1);g.fillStyle=P.red;g.fillRect(x+1,b+6,4,1);return}
    if(o.toast){const x=Math.round(o.x),b=GY-o.lift-o.h+Math.round(Math.sin(t*4)*2);g.fillStyle=P.ink;g.fillRect(x-1,b-1,12,10);g.fillStyle='#f0c070';g.fillRect(x,b,10,8);g.fillStyle='#fff2c8';g.fillRect(x+2,b+2,6,4);if(Math.floor(t*8)%2){g.fillStyle='#fff';g.fillRect(x+3,b-4,1,2);g.fillRect(x+6,b-5,1,2)}return}
    _drawObs(o,t)};
  function finishRun(){phase='end';endT=0;if(!hits)score+=100;score=Math.max(0,Math.round(score));isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c1b_best',score)}catch(e){}}SFX.bell();
    for(let i=0;i<40;i++)burst(Math.random()*VW,40+Math.random()*80,[P.red,P.blue,P.yellow,P.purple,P.green,P.gold][i%6],1,140)}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('keyup',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{hits,lost,cleared,papers}})}
  /* ---------- 조작 ---------- */
  function jump(){if(phase!=='play')return;if(onGround){vy=-330;onGround=false;slideT=0;SFX.jump();burst(PX,GY,P.walk2,4,40)}}
  function slide(on){if(phase!=='play')return;holdSlide=on;if(on){if(!onGround){vy=Math.max(vy,260)}if(slideT<=0)SFX.slide();slideT=Math.max(slideT,.55)}}
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;SFX.cnt();return true}
    if(phase==='end'&&endT>.8){SFX.sel();done();return true}return false}
  const onKey=e=>{const d=e.type==='keydown';
    if(['ArrowUp','w','W',' '].includes(e.key)){e.preventDefault();if(d&&!e.repeat){if(!press())jump()}}
    if(['ArrowDown','s','S'].includes(e.key)){e.preventDefault();slide(d)}
    if(d&&e.key==='Enter'){if(press())e.preventDefault()}
    if(d&&(e.key==='m'||e.key==='M')){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);window.addEventListener('keyup',onKey);
  /* 터치·클릭: 화면 위쪽 = 점프 · 아래쪽 = 슬라이딩(누르고 있는 동안) */
  const toY=e=>{const r=cv.getBoundingClientRect();return (e.clientY-r.top)/r.height*VH};
  cv.onpointerdown=e=>{if(press())return;try{cv.setPointerCapture(e.pointerId)}catch(x){}if(toY(e)<GY-20)jump();else slide(true)};
  cv.onpointerup=cv.onpointercancel=()=>slide(false);
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},obs:()=>obs,jump,slide,press,setElapsed:v=>{elapsed=v},get onGround(){return onGround}};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c1b={id:'c1b',title:'🔔 등교 달리기',run};
})();
