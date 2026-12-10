/* ===== 🎤 면접 타이밍 (공통 미니게임 2-B) — 도트 게임판 =====
 * 면접관 세 명이 질문 8개를 차례로 던진다. 질문이 끝나면 아래 게이지 바늘이 왔다 갔다 한다.
 * 바늘이 초록 '자신감' 칸에 있을 때 누르면 좋은 대답. 가운데 금색 줄에 딱 맞추면 PERFECT.
 *   빨강(긴장·오버) → 망한 대답 · 노랑(무난) → 그럭저럭 · 5초 안에 안 누르면 '침묵…'
 * 뒤로 갈수록 바늘이 빨라지고, 자신감 칸이 좁아지고, 칸이 움직이고(4번부터), 바늘이 들쭉날쭉해진다(압박 질문 7·8번).
 * 점수: PERFECT 150 · GOOD 100 · OK 50 · BAD 0 (연속 보너스 없음). 등급 S 800 · A 700 · B 500
 * 조작: 아무 데나 누르기 / Space / Enter
 * 1-A·1-B·1-D·2-A 와 같은 240×400 도트 판·팔레트·글꼴·점수판·결과창. */
(function(){
const VW=240,VH=400;
const GRADES=[['S',800],['A',700],['B',500],['C',0]];   // 다 GOOD=800 · 다 PERFECT=1200
const P={ink:'#1b1726',ink2:'#3a2f4a',cream:'#fbf1d6',paper:'#efdcb0',paper2:'#d8bd85',
  red:'#e84a5f',blue:'#3c8fe0',yellow:'#f6b93b',purple:'#8f63d9',green:'#3cb878',gold:'#ffd447',cyan:'#7ef2ff',
  wall:'#e9e2d4',wall2:'#d9cfbd',floor:'#6b5a7a',floor2:'#5c4c6a',table:'#7a4e34',table2:'#5e3a26'};
const FK="'Do Hyeon','Noto Sans KR',sans-serif",FN="'DotGothic16','Do Hyeon',monospace";
const QS=[
  {who:1,q:'간단하게 자기소개 부탁드립니다.',a:'성실함 하나로 여기까지 온 지원자입니다!'},
  {who:0,q:'우리 회사에 지원한 이유는요?',a:'이 회사의 꿈이 제 꿈과 같아서입니다.'},
  {who:2,q:'본인의 장점과 단점은 뭔가요?',a:'끈기가 장점, 너무 꼼꼼한 게 단점입니다.'},
  {who:0,q:'가장 힘들었던 경험은요?',a:'포기하고 싶을 때 한 번 더 해 봤습니다.'},
  {who:2,q:'5년 뒤 본인 모습을 말해 보세요.',a:'후배를 이끄는 든든한 선배가 되겠습니다.'},
  {who:1,q:'왜 당신을 뽑아야 하죠?',a:'누구보다 빨리 배우고 오래 남겠습니다!'},
  {who:0,q:'(압박) 학점이 좀 낮은데요?',a:'그만큼 현장 경험으로 채웠습니다.',hard:1},
  {who:1,q:'(압박) 마지막으로 할 말 있나요?',a:'꼭 함께 일하고 싶습니다. 감사합니다!',hard:1}];
const BAD_A=['어… 그게… 음…','저, 저는… 그러니까…','(목소리가 갈라졌다)','죄송합니다, 다시… 아닙니다…'];
const OK_A=['네, 열심히 하겠습니다.','그, 그런 편입니다.','음… 노력하겠습니다.'];
const CSS=`#mgc2b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#141019;touch-action:none;user-select:none;-webkit-user-select:none}
#mgc2b canvas{image-rendering:pixelated;image-rendering:crisp-edges;display:block;box-shadow:0 0 0 4px #000,0 20px 60px rgba(0,0,0,.6);cursor:pointer;touch-action:none}`;
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFontPx')){const l=document.createElement('link');l.id='mgFontPx';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=DotGothic16&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;root.appendChild(st);
  const W=document.createElement('div');W.id='mgc2b';root.appendChild(W);
  const cv=document.createElement('canvas');cv.width=VW;cv.height=VH;W.appendChild(cv);
  const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  function fit(){const r=W.getBoundingClientRect();const k=Math.max(1,Math.min(r.width/VW,r.height/VH));const kk=k>=2?Math.floor(k*2)/2:k;cv.style.width=Math.floor(VW*kk)+'px';cv.style.height=Math.floor(VH*kk)+'px'}
  fit();window.addEventListener('resize',fit);
  /* ---------- 소리 ---------- */
  let AC=null,muted=false;try{muted=localStorage.getItem('mg_mute')==='1'}catch(e){}
  function bl(f,d,type,v,slide,delay){if(muted||!AC)return;try{const t=AC.currentTime+(delay||0),o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(slide,t+d);gn.gain.setValueAtTime(v||.05,t);gn.gain.linearRampToValueAtTime(0,t+d);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}}
  const SFX={sel:()=>{bl(660,.06);bl(990,.08,'square',.05,0,.06)},talk:p=>bl(p,.03,'square',.025),
    perfect:()=>[784,988,1175,1568].forEach((f,i)=>bl(f,.08,'square',.05,0,i*.05)),good:()=>{bl(784,.07,'square',.045);bl(1046,.09,'square',.045,0,.06)},
    ok:()=>bl(523,.12,'triangle',.05),bad:()=>{bl(220,.25,'sawtooth',.07,110);bl(160,.25,'square',.04,80,.1)},tick:()=>bl(1400,.02,'square',.02),
    win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>bl(f,.12,'square',.05,0,i*.1)),stamp:()=>{bl(140,.08,'square',.09,70);bl(90,.1,'triangle',.06,0,.04)}};
  /* ---------- 배경(면접실) ---------- */
  function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;fn(x);return c}
  let BG=null;
  function buildArt(){BG=mk(VW,VH,x=>{
    R(x,0,0,VW,VH,P.wall);for(let i=0;i<VW;i+=20)R(x,i,22,1,170,P.wall2);
    R(x,0,186,VW,3,P.ink);R(x,0,189,VW,VH-189,P.floor);for(let yy=196;yy<VH;yy+=12)R(x,0,yy,VW,1,P.floor2);
    /* 창문 블라인드 */
    R(x,8,30,62,52,P.ink);R(x,9,31,60,50,'#a6d8f0');for(let yy=33;yy<81;yy+=4)R(x,9,yy,60,2,'#e8f4fa');R(x,38,31,1,50,P.ink);
    /* 회사 로고 */
    R(x,150,34,82,30,P.ink);R(x,151,35,80,28,'#2f478f');x.font=`12px ${FK}`;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText('(주)인생상사',191,44);R(x,166,54,50,2,P.gold);
    /* 화분 */
    R(x,84,64,14,18,P.ink);R(x,85,65,12,16,'#c0573f');R(x,82,48,18,18,'#3c8a46');R(x,85,44,6,6,'#5fb45a')})}
  /* ---------- 글자·상자 ---------- */
  function text(t,x,y,size,col,opt){opt=opt||{};g.font=`${size}px ${opt.num?FN:FK}`;g.textAlign=opt.align||'left';g.textBaseline='top';
    const o=opt.outline||0;if(o){g.fillStyle=opt.oc||P.ink;for(let dx=-o;dx<=o;dx++)for(let dy=-o;dy<=o;dy++)if(dx||dy)g.fillText(t,Math.round(x)+dx,Math.round(y)+dy)}
    if(opt.shadow){g.fillStyle=opt.shadow;g.fillText(t,Math.round(x)+1,Math.round(y)+(o||0)+1)}g.fillStyle=col;g.fillText(t,Math.round(x),Math.round(y))}
  function box(x,y,w,h,fill){g.fillStyle=P.ink;g.fillRect(x+2,y,w-4,h);g.fillRect(x,y+2,w,h-4);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||P.cream;g.fillRect(x+2,y+2,w-4,h-4);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+3,y+2,w-6,1);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+3,y+h-3,w-6,1)}
  function wrap(t,max,size){g.font=`${size}px ${FK}`;const out=[];let line='';for(const ch of t){if(g.measureText(line+ch).width>max){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out}
  /* ---------- 상태 ---------- */
  let phase='title',T=0,score=0,qi=0,sub='ask',subT=0,typed=0,needle=0,ndir=1,zone={c:.5,w:.2},nspeed=.8,results=[],streak=0,bestStreak=0,best=0,flash=0,flashCol='255,212,71',shake=0,endT=0,isBest=false,react=null,reactT=0,answerText='',countN=3,countT=0,ticked=-1,stampT=0;
  try{best=+(localStorage.getItem('c2b_best')||0)}catch(e){}
  const parts=[],pops=[];
  const gradeOf=s=>GRADES.find(x=>s>=x[1])[0];
  /* 문제마다 바늘 속도·칸 너비·칸 움직임 */
  function setupQ(){const q=QS[qi];nspeed=.75+qi*.16;zone={c:.3+Math.random()*.4,w:Math.max(.11,.24-qi*.017),move:qi>=3?(.12+qi*.02):0,base:0};zone.base=zone.c;needle=Math.random()<.5?0:1;ndir=needle?-1:1;sub='ask';subT=0;typed=0;answerText='';react=null;ticked=-1}
  function judge(){const d=Math.abs(needle-zone.c),hw=zone.w/2;if(d<=.022)return'PERFECT';if(d<=hw)return'GOOD';if(d<=hw+.13)return'OK';return'BAD'}
  /* ---------- 사람 그리기 ---------- */
  function interviewer(i,x,y,t){const act=QS[qi]&&QS[qi].who===i&&sub==='ask'&&phase==='play';const rx=react&&reactT<1.2?react:null;
    const nod=rx==='good'||rx==='perfect'?Math.round(Math.abs(Math.sin(t*10))*2):0;const r=(a,b,w,h,c)=>R(g,x+a,y+b+nod*(b<-12?1:0),w,h,c);
    const suit=['#3a3f52','#22263a','#5a4a3a'][i],hair=['#9aa0a8','#2a1a2e','#3a2620'][i];
    r(-11,-12,22,14,P.ink);r(-10,-11,20,13,suit);r(-2,-11,4,7,'#fff');r(-1,-10,2,6,['#c92a3a','#2f478f','#3cb878'][i]);                           // 몸
    r(-8,-28,16,16,P.ink);r(-7,-27,14,14,'#ffd9b8');r(-7,-27,14,4,hair);if(i===0){r(-8,-25,2,6,hair);r(6,-25,2,6,hair);r(-3,-27,6,2,'#ffd9b8')}if(i===1)r(-7,-27,14,6,hair);if(i===2){r(-7,-27,4,8,hair);r(-8,-23,2,6,hair)}
    if(i===2){r(-6,-21,5,3,P.ink);r(1,-21,5,3,P.ink);r(-5,-20,3,1,'#cfe9f5');r(2,-20,3,1,'#cfe9f5');r(-1,-20,2,1,P.ink)}                       // 안경
    else{r(-4,-20,2,2,P.ink);r(2,-20,2,2,P.ink)}
    if(rx==='bad'){r(-4,-23,3,1,P.ink);r(1,-23,3,1,P.ink);r(-2,-16,4,1,P.ink);r(-3,-15,1,1,P.ink);r(2,-15,1,1,P.ink)}                         // 찡그림
    else if(rx==='good'||rx==='perfect'){r(-3,-16,6,1,P.ink);r(-2,-15,4,1,'#e84a5f')}else r(-2,-16,4,1,P.ink);
    if(i===1)r(-5,-15,10,3,'#3a2620');                                                                                                       // 사장 콧수염
    if(act&&Math.floor(t*8)%2)r(-1,-15,2,2,'#7a2a3a');                                                                                       // 말하는 입
    if(rx==='perfect'&&i===1){R(g,x+12,y-18,3,8,P.ink);R(g,x+11,y-12,5,4,P.ink);R(g,x+12,y-17,1,6,'#ffd9b8');R(g,x+12,y-11,3,2,'#ffd9b8')}}       // 엄지척
  function player(t){const x=120,y=262,nerv=sub==='gauge'?Math.round(Math.sin(t*30)*.6):0,rx=react&&reactT<1.2?react:null;const r=(a,b,w,h,c)=>R(g,x+a+nerv,y+b,w,h,c);
    /* 뒤에서 본 모습: 의자 등받이 + 어깨 + 뒤통수 */
    R(g,x-22,y-36,44,40,P.ink);R(g,x-21,y-35,42,38,'#2b2440');R(g,x-21,y-35,42,3,'#4a3e66');
    r(-18,-34,36,22,P.ink);r(-17,-33,34,21,'#2f3550');r(-17,-33,6,21,'#252a40');r(11,-33,6,21,'#3d4566');
    r(-9,-52,18,19,P.ink);r(-8,-51,16,17,'#2a1a2e');r(-8,-51,16,3,'#4a3040');r(-9,-44,1,4,'#ffd9b8');r(8,-44,1,4,'#ffd9b8');r(-3,-35,6,3,'#ffd9b8');
    if(rx==='bad'){for(let i=0;i<3;i++)R(g,x+12+i*4,y-56+((t*20+i*5)%10),2,3,P.cyan)}
    if(rx==='perfect'||rx==='good'){for(let i=0;i<4;i++){const a=t*3+i*1.6;R(g,x+Math.round(Math.cos(a)*16),y-58+Math.round(Math.sin(a)*4),2,2,P.gold)}}}
  /* ---------- 장면 ---------- */
  function drawRoom(t){g.drawImage(BG,0,0);
    interviewer(0,60,142,t);interviewer(1,120,140,t);interviewer(2,180,142,t);
    R(g,8,140,224,6,P.ink);R(g,8,141,224,4,'#9a6a46');R(g,10,146,220,40,P.ink);R(g,11,146,218,38,P.table);R(g,11,146,218,3,'#a8744a');for(let i=0;i<3;i++)R(g,11+i*73+24,154,26,10,P.ink);
    [['부장',60],['사장',120],['과장',180]].forEach(([n,x])=>{R(g,x-13,154,26,10,P.ink);R(g,x-12,155,24,8,P.cream);text(n,x,155,8,P.ink,{align:'center'})});
    R(g,26,141,8,4,'#fff');R(g,196,141,10,4,'#fff');R(g,90,138,6,6,P.ink);R(g,91,139,4,4,'#cfe9f5');   // 서류·물컵
    player(t)}
  function drawBubble(t){const q=QS[qi];if(!q)return;const sx=[60,120,180][q.who];
    const txt=q.q.slice(0,Math.floor(typed));const lines=wrap(q.q,196,13);
    box(14,28,212,20+lines.length*16,'#fff');R(g,sx-4,46+lines.length*16,8,6,P.ink);R(g,sx-3,46+lines.length*16,6,4,'#fff');
    let shown=0;lines.forEach((ln,i)=>{const n=Math.max(0,Math.min(ln.length,txt.length-shown));text(ln.slice(0,n),VW/2,36+i*16,13,q.hard?P.red:P.ink,{align:'center'});shown+=ln.length})}
  function drawAnswer(){if(!answerText)return;const lines=wrap(answerText,196,12);box(14,196,212,14+lines.length*15,P.cream);lines.forEach((ln,i)=>text(ln,VW/2,201+i*15,12,react==='bad'?P.red:P.ink,{align:'center'}))}
  function drawGauge(t){const x0=16,y0=290,w=208,h=58;box(x0-4,y0-14,w+8,h+18,'#2b2440');
    text(sub==='gauge'?'지금이다! 누르기':sub==='ask'?'질문을 듣는 중…':'',VW/2,y0-10,10,sub==='gauge'?P.gold:'#9a8fb0',{align:'center'});
    const by=y0+8,bh=18;R(g,x0-1,by-1,w+2,bh+2,P.ink);
    const zc=zone.c,zw=zone.w;
    for(let i=0;i<w;i++){const v=i/w,d=Math.abs(v-zc);let c;if(d<=zw/2)c=P.green;else if(d<=zw/2+.13)c=P.yellow;else c=P.red;R(g,x0+i,by,1,bh,c)}
    R(g,x0+Math.round(zc*w)-1,by,2,bh,P.gold);R(g,x0,by,w,3,'rgba(255,255,255,.35)');
    text('긴장',x0+2,by+bh+3,8,'#ffb0bc');text('자신감',x0+Math.round(zc*w),by+bh+3,8,'#9ff0b8',{align:'center'});text('오버',x0+w-2,by+bh+3,8,'#ffb0bc',{align:'right'});
    if(sub==='gauge'||sub==='react'){const nx=x0+Math.round(needle*w);R(g,nx-2,by-7,5,bh+12,P.ink);R(g,nx-1,by-6,3,bh+10,'#fff');R(g,nx-3,by-9,7,4,P.ink);R(g,nx-2,by-8,5,2,P.gold)}
    if(sub==='gauge'){const left=Math.max(0,5-subT);R(g,x0,by+bh+14,w,3,P.ink2);R(g,x0,by+bh+14,Math.round(w*left/5),3,left<1.5?P.red:P.cyan)}}
  function drawHUD(){R(g,0,0,VW,22,P.ink);R(g,0,21,VW,1,P.ink2);
    text('SCORE',5,3,8,'#9a8fb0',{num:1});text(String(Math.round(score)).padStart(4,'0'),5,11,10,'#fff',{num:1});
    text(`질문 ${Math.min(qi+1,8)}/8`,VW/2,4,11,'#fff',{align:'center'});
    for(let i=0;i<8;i++){const rr=results[i],c=!rr?P.ink2:rr==='PERFECT'?P.gold:rr==='GOOD'?P.green:rr==='OK'?P.yellow:P.red;R(g,VW/2-36+i*9,16,7,3,c)}
    const gr=gradeOf(score);text(gr,VW-6,3,16,{S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#b8b0c8'}[gr],{align:'right',num:1,outline:1});
    if(streak>=2)text(`연속 ${streak}`,VW-26,8,9,P.gold,{align:'right'})}
  function drawPlay(t){drawRoom(t);if(sub==='ask'||sub==='gauge')drawBubble(t);drawAnswer();drawGauge(t);
    for(const p of parts){g.fillStyle=p.col;const s=p.life>.5?2:1;g.fillRect(Math.round(p.x),Math.round(p.y),s,s)}
    for(const p of pops){const yy=p.y-(1-p.life)*14;if(p.life<.25&&Math.floor(p.life*40)%2)continue;const k=1+Math.max(0,p.life-.85)*3;g.save();g.translate(p.x,yy);g.scale(k,k);text(p.t,0,0,p.big?22:12,p.col,{align:'center',outline:2});g.restore()}}
  function drawTitle(t){g.drawImage(BG,0,0);interviewer(0,60,142,t);interviewer(1,120,140,t);interviewer(2,180,142,t);
    R(g,8,140,224,6,P.ink);R(g,8,141,224,4,'#9a6a46');R(g,10,146,220,40,P.ink);R(g,11,146,218,38,P.table);player(t);
    const bob=Math.round(Math.sin(t*2)*2);
    box(14,26,212,92,P.cream);text('최종 면접 D-DAY',VW/2,32+bob,11,'#6b5f80',{align:'center'});
    text('면접',72,48+bob,34,P.gold,{align:'center',outline:2,shadow:'#7a4a10'});text('타이밍',156,48+bob,34,'#fff',{align:'center',outline:2,shadow:'#5b4a7a'});
    text(best?`BEST ${best}`:'S 800 · A 700 · B 500',VW/2,98,8,'#6b5f80',{align:'center',num:1});
    box(14,276,212,96,P.cream);
    [['질문이 끝나면 바늘이 움직여요',P.ink],['초록 자신감 칸에서 누르기!',P.green],['금색 줄에 딱 → PERFECT',P.yellow],['빨강은 긴장·오버 → 망한 대답',P.red],['뒤로 갈수록 압박 질문!',P.purple]].forEach((l,i)=>text(l[0],24,282+i*17,11,l[1]));
    R(g,0,378,VW,22,'rgba(27,23,38,.55)');if(Math.floor(t*2.5)%2)text('▶ 누르면 시작',VW/2,381,14,'#fff',{align:'center',outline:1})}
  function drawResult(t){drawRoom(t);g.fillStyle='rgba(27,23,38,.6)';g.fillRect(0,0,VW,VH);
    const gr=gradeOf(score),col={S:P.gold,A:'#c9a8ff',B:'#8fd0ff',C:'#d8d0e4'}[gr];
    box(22,40,196,268,P.cream);text('면접 결과 발표',VW/2,50,12,P.ink,{align:'center'});
    const k=Math.min(1,endT*3),sz=Math.round(80+40*(1-k));text(gr,VW/2,70,sz,col,{align:'center',num:1,outline:3,shadow:P.ink2});
    /* 합격 도장 */
    if(endT>.6){const sk=Math.min(1,(endT-.6)*5),sc=2.2-1.2*sk;g.save();g.translate(176,104);g.rotate(-.25);g.scale(sc,sc);g.globalAlpha=sk;const c2=gr==='C'?'#7a6f8f':'#d6304a';g.strokeStyle=c2;g.lineWidth=2;g.strokeRect(-24,-11,48,22);g.strokeRect(-21,-8,42,16);g.font=`13px ${FK}`;g.fillStyle=c2;g.textAlign='center';g.textBaseline='middle';g.fillText({S:'최종합격',A:'합격',B:'예비합격',C:'보류'}[gr],0,1);g.restore()}
    text({S:'면접관 모두 박수! 연봉 협상까지 갔다',A:'자신감 있는 대답이 좋았다',B:'아슬아슬… 연락을 기다린다',C:'너무 떨려서 기억이 안 난다…'}[gr],VW/2,164,12,P.ink,{align:'center'});
    const cnt=n=>results.filter(r=>r===n).length;const row=(lb,v,yy,c)=>{text(lb,40,yy,11,c||'#6b5f80');text(v,VW-40,yy,11,P.ink,{align:'right',num:1})};
    row('점수',String(Math.round(score)),186);row('PERFECT',String(cnt('PERFECT')),202,'#b08a10');row('GOOD',String(cnt('GOOD')),218,P.green);row('OK',String(cnt('OK')),234,'#b5761c');row('BAD',String(cnt('BAD')),250,P.red);row('최고 연속',String(bestStreak),266);
    if(isBest&&Math.floor(t*3)%2)text('★ NEW BEST ★',VW/2,284,10,P.red,{align:'center',num:1});
    if(endT>.9&&Math.floor(t*2.5)%2)text(ctx.again?'▶ 다시 하기':'▶ 결과 받기',VW/2,316,14,'#fff',{align:'center',outline:1})}
  function render(t){g.save();if(shake)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
    if(phase==='title')drawTitle(t);else if(phase==='end')drawResult(t);else{drawPlay(t);drawHUD();
      if(phase==='count'){const n=countN>0?String(countN):'면접 시작!';text(n,VW/2,210,countN>0?50:28,countN>0?'#fff':P.gold,{align:'center',num:countN>0?1:0,outline:3})}}
    g.restore();if(flash>0){g.fillStyle=`rgba(${flashCol},${Math.min(.45,flash)})`;g.fillRect(0,0,VW,VH)}}
  function burst(x,y,col,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(.3+Math.random())*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,life:1,col})}}
  function pop(t,x,y,col,big){pops.push({t,x,y,col,big,life:1})}
  /* ---------- 진행 ---------- */
  let last=0,raf=0;
  function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-(last||now))/1000);last=now;T+=dt;
    if(!BG&&document.fonts&&document.fonts.status!=='loaded'&&T<1.5){g.fillStyle='#141019';g.fillRect(0,0,VW,VH);return}
    if(!BG)buildArt();
    if(phase==='count'){countT+=dt;if(countT>=.7){countT=0;countN--;if(countN>0)SFX.sel();else if(countN<0){phase='play';setupQ()}}}
    if(phase==='play')update(dt);
    if(phase==='end'){endT+=dt;if(endT>.6&&!stampT){stampT=1;SFX.stamp()}}
    reactT+=dt;
    for(const p of parts){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*1.6}for(let i=parts.length-1;i>=0;i--)if(parts[i].life<=0)parts.splice(i,1);
    for(const p of pops)p.life-=dt*.9;for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*3);
    render(T)}
  function update(dt){subT+=dt;const q=QS[qi];
    if(sub==='ask'){const prev=Math.floor(typed);typed+=dt*22;if(Math.floor(typed)>prev&&Math.floor(typed)%2)SFX.talk([300,180,240][q.who]+Math.random()*60);if(typed>=q.q.length+8){sub='gauge';subT=0}}
    else if(sub==='gauge'){
      let sp=nspeed;if(q.hard)sp*=1+.6*Math.sin(subT*5.3)+.3*Math.sin(subT*11.7);   // 압박 질문: 바늘이 들쭉날쭉
      needle+=ndir*sp*dt;if(needle>1){needle=1;ndir=-1}if(needle<0){needle=0;ndir=1}
      if(zone.move)zone.c=Math.max(zone.w/2+.05,Math.min(.95-zone.w/2,zone.base+Math.sin(subT*1.6)*zone.move));
      const sec=Math.ceil(5-subT);if(sec<=3&&sec!==ticked){ticked=sec;SFX.tick()}
      if(subT>=5)answer(true)}
    else if(sub==='react'){if(subT>=1.9){qi++;if(qi>=QS.length)finishRun();else setupQ()}}}
  function answer(timeout){if(sub!=='gauge')return;const q=QS[qi];const r=timeout?'BAD':judge();results[qi]=r;sub='react';subT=0;reactT=0;
    if(r==='PERFECT'||r==='GOOD'){streak++;bestStreak=Math.max(bestStreak,streak)}else streak=0;
    const pts={PERFECT:150,GOOD:100,OK:50,BAD:0}[r];score+=pts;   // 연속 보너스 없음
    react=r==='PERFECT'?'perfect':r==='GOOD'?'good':r==='OK'?'ok':'bad';
    answerText=r==='PERFECT'||r==='GOOD'?q.a:r==='OK'?OK_A[qi%OK_A.length]:timeout?'(…… 침묵 ……)':BAD_A[qi%BAD_A.length];
    if(r==='PERFECT'){SFX.perfect();flash=.4;flashCol='255,212,71';burst(120,120,P.gold,26,120);pop('PERFECT!',VW/2,240,P.gold,1)}
    else if(r==='GOOD'){SFX.good();burst(120,120,P.green,14,90);pop('GOOD!',VW/2,240,'#9ff0b8',1)}
    else if(r==='OK'){SFX.ok();pop('OK…',VW/2,240,'#ffe08a',1)}
    else{SFX.bad();flash=.35;flashCol='255,80,100';shake=5;pop(timeout?'침묵…':'BAD…',VW/2,240,'#ffb0bc',1)}
    if(pts)pop(`+${pts}`,VW/2,262,'#fff')}
  function finishRun(){phase='end';endT=0;stampT=0;score=Math.round(score);isBest=score>best;if(isBest){best=score;try{localStorage.setItem('c2b_best',score)}catch(e){}}SFX.win()}
  function done(){cancelAnimationFrame(raf);window.removeEventListener('keydown',onKey);window.removeEventListener('resize',fit);try{AC&&AC.close()}catch(e){}
    resolve({score:Math.round(score),grade:gradeOf(score),stats:{results:results.slice(),bestStreak}})}
  /* ---------- 조작 ---------- */
  function press(){if(phase==='title'){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}SFX.sel();phase='count';countN=3;countT=0;return}
    if(phase==='play'){if(sub==='gauge')answer(false);else if(sub==='ask'){typed=Math.max(typed,QS[qi].q.length)}return}
    if(phase==='end'&&endT>.9){SFX.sel();done()}}
  const onKey=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)press()}if(e.key==='m'||e.key==='M'){muted=!muted;try{localStorage.setItem('mg_mute',muted?'1':'')}catch(x){}}};
  window.addEventListener('keydown',onKey);
  cv.onpointerdown=e=>{e.preventDefault();press()};
  raf=requestAnimationFrame(frame);
  W.__dbg={get score(){return score},get phase(){return phase},get sub(){return sub},get needle(){return needle},get zone(){return zone},press,judge};
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.c2b={id:'c2b',title:'🎤 면접 타이밍',run};
})();
