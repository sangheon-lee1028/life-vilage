/* ===== 📐 거대 시험지 (중학교 → 고등학교 공통 미니게임) =====
 * 3D 게임. 마지막 시험 날 깜빡 졸았더니, 손톱만 해져서 책상 위 수학 시험지에 떨어졌다. 주인공은 인생 마을 캐릭터 그대로.
 * 시험지 위의 빈칸(□)에 숫자 블록을 날라 넣어 식을 완성한다. 문제 5개.
 * W A S D : 걷기 / K : 블록 들기 · 빈칸에 넣기 · 빈칸에서 빼기 · 내려놓기
 * 방해: 거대 지우개가 빨간 줄을 따라 미끄러진다. 치이면 실수 1 + 들던 블록을 놓친다. 빈칸의 블록도 쓸어 간다.
 * 시간 제한 없음. 실수 = 틀린 답 · 지우개에 치임. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const CSS=`#mgPaper{position:absolute;inset:0;background:#3a2718;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgPaper canvas{display:block;width:100%;height:100%}
#mgPaper .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgPaper .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(20,12,6,.7);text-align:center;font-size:16px;pointer-events:none}
#mgPaper .msg{position:absolute;left:0;right:0;top:15%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}
#mgPaper .msg.on{opacity:1}
#mgPaper .ov{position:absolute;inset:0;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgPaper .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgPaper .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgPaper .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgPaper .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

/* 문제 5개: 칸 하나에 숫자 블록 하나(1~9, 하나씩만 있다). '□' 자리가 빈칸 */
function makeQuestions(){
  const a=ri(5,9),x=ri(3,9);
  const b=ri(4,9),y=ri(3,9);
  let p,q;do{p=ri(4,9);q=ri(2,8)}while(p===q||p+q<10);
  let m,n;do{m=ri(3,9);n=ri(2,8)}while(m===n||m*n<12);
  let u,v,w;do{u=ri(2,7);v=ri(3,8);w=ri(1,9)}while(u===v||u===w||v===w);
  return [
    {t:[a,'+','□','=',a+x],tip:'빈칸에 알맞은 숫자 블록을 넣어라'},
    {t:['□','×',b,'=',y*b],tip:'곱해서 맞춰라'},
    {t:[p+q,'−','□','=','□'],tip:'빈칸 두 개! 블록은 숫자마다 하나뿐'},
    {t:['□','×','□','=',m*n],tip:'곱해서 '+(m*n)+'이 되는 두 수'},
    {t:['□','×','□','+','□','=',u*v+w],tip:'곱셈 먼저, 덧셈 나중!'}];
}
/* 빈칸을 채운 식이 맞는가 (곱셈 먼저) */
function evalSide(tok){const terms=[];let sign=1,cur=null;
  for(let i=0;i<tok.length;i++){const k=tok[i];if(typeof k==='number'){cur=cur==null?k:cur*k}else if(k==='+'||k==='−'){terms.push(sign*cur);sign=k==='+'?1:-1;cur=null}}
  terms.push(sign*cur);return terms.reduce((s,v)=>s+v,0)}
function isRight(tok){const i=tok.indexOf('=');return evalSide(tok.slice(0,i))===evalSide(tok.slice(i+1))}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPaperCss')){const s=document.createElement('style');s.id='mgPaperCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPaper';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x4a3422);scene.fog=new THREE.Fog(0x4a3422,26,55);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff6e8,0x6a4a30,.75));
  const sun=new THREE.DirectionalLight(0xfff0d0,.65);sun.position.set(-6,14,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-16,right:16,top:14,bottom:-14});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const flat=(w,d,t,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false}));m.renderOrder=1;m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;(par||scene).add(m);return m};

  /* ---- 책상과 거대한 시험지, 학용품 ---- */
  BX(44,.4,32,0x7a4f2e,0,-.32,0);
  for(let i=-5;i<=5;i++)BX(44,.02,.06,0x5a3820,0,-.11,i*2.9);
  const paper=tex(1024,760,(g,w,h)=>{g.fillStyle='#fbf8ee';g.fillRect(0,0,w,h);
    g.strokeStyle='#cfe0f0';g.lineWidth=2;for(let y=130;y<h;y+=42){g.beginPath();g.moveTo(30,y);g.lineTo(w-30,y);g.stroke()}
    g.strokeStyle='#e88a8a';g.beginPath();g.moveTo(70,0);g.lineTo(70,h);g.stroke();
    g.fillStyle='#222';g.textAlign='center';g.font="900 46px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText('중학교 마지막 수학 시험',w/2,62);
    g.font="700 22px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText('3학년 (   )반   이름 (            )',w/2,104);
    g.lineWidth=4;g.strokeStyle='#222';g.strokeRect(14,14,w-28,h-28)});
  {const pm=flat(22,16,paper,0,-.08,-.4);pm.material.transparent=false;pm.material.depthWrite=true;pm.renderOrder=0}   // 시험지 바닥은 불투명(글자판이 비쳐 책상이 보이지 않게)
  /* 연필 · 자 · 지우개 가루 · 컵 */
  {const pc=new THREE.Group();pc.position.set(-12.6,.5,0);pc.rotation.y=.18;scene.add(pc);
    CY(.55,.55,11,0xf2b42a,0,0,0,pc,6).rotation.x=Math.PI/2;const tip=CY(0,.55,1.3,0xe8c89a,0,0,-6.15,pc,6);tip.rotation.x=-Math.PI/2;CY(.57,.57,1,0xe87a8a,0,0,6,pc,12).rotation.x=Math.PI/2}
  {const r=BX(1.7,.2,13,0x6ac0e0,12.6,0,-.5);r.rotation.y=-.08;for(let i=-12;i<=12;i++)BX(i%4?.35:.6,.02,.05,0x14485a,-.6,.12,i*.5,r)}
  CY(1.8,1.6,3,0xe8504a,11.5,1.4,-9.6);{const h=new THREE.Mesh(new THREE.TorusGeometry(.9,.26,10,20),M(0xe8504a));h.position.set(13.4,1.5,-9.6);scene.add(h)}
  for(let i=0;i<40;i++)BX(rnd(.08,.3),.06,.08,0xd8a0a8,rnd(-10,10),-.05,rnd(-7,7)).rotation.y=rnd(0,3);

  /* 책상 위 살림: 공책 · 책 더미 · 각도기 · 클립 · 쪽지 · 지우개 · 색연필, 시험지 귀퉁이 낙서 */
  {const put=(w,d,t,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.position.set(x,y,z);scene.add(m);return m};
    const doodle=tex(256,256,g=>{g.strokeStyle='rgba(220,60,60,.75)';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(80,90,52,.3,6.4);g.stroke();g.strokeStyle='rgba(60,90,180,.6)';g.lineWidth=5;g.beginPath();for(let i=0;i<=10;i++){const a=-1.57+i*.628,r=i%2?20:46;g.lineTo(180+Math.cos(a)*r,176+Math.sin(a)*r)}g.stroke();g.beginPath();g.moveTo(40,200);g.bezierCurveTo(60,170,80,230,104,200);g.stroke()});
    put(2.4,2.4,doodle,-9.4,-.06,-6.4,.3);put(2,2,doodle,9.3,-.06,5.8,2.6);
    const note=(c,t)=>tex(128,128,g=>{g.fillStyle=c;g.fillRect(4,4,120,120);g.fillStyle='#3a3020';g.font="900 30px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';t.split('/').forEach((s,i)=>g.fillText(s,64,52+i*38))});
    put(2,2,note('#ffe880','파이팅!/100점'),-13.8,-.09,-7.4,.22);put(1.8,1.8,note('#ffb8d0','검산/꼭!'),14.6,-.09,5.6,-.3);put(1.7,1.7,note('#b8ecc8','급식/카레'),-14.4,-.09,6.4,.14);
    for(const [x,z,ry,c] of[[-7.5,-10.4,.12,0x3a6ab0],[-7.2,-10.3,-.08,0xc85a4a],[-7.4,-10.4,.2,0x4a8a5a]].map((a,i)=>[a[0],a[1],a[2],a[3]])){const i=c===0x3a6ab0?0:c===0xc85a4a?1:2;const b=BX(5,.5,3.4,c,x,.14+i*.52,z);b.rotation.y=ry;BX(4.9,.34,.06,0xfaf4e4,0,0,1.7,b)}
    {const n=BX(4.6,.14,5.6,0x2a2a34,14.8,-.03,-4);n.rotation.y=-.14;BX(4.2,.06,5.2,0xfaf6ea,0,.09,0,n);for(let i=0;i<9;i++)BX(3.4,.02,.06,0x9ac0e0,.2,.13,-2+i*.5,n);for(let i=0;i<10;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.18,.045,6,12),M(0xc0c4cc));t.position.set(-2.15,.16,-2.25+i*.5);t.rotation.y=Math.PI/2;n.add(t)}}
    const pro=tex(256,140,g=>{g.fillStyle='rgba(180,230,240,.6)';g.beginPath();g.arc(128,128,120,Math.PI,0);g.fill();g.strokeStyle='rgba(20,90,100,.8)';g.lineWidth=3;g.stroke();for(let i=0;i<=18;i++){const a=Math.PI+i*Math.PI/18;g.beginPath();g.moveTo(128+Math.cos(a)*118,128+Math.sin(a)*118);g.lineTo(128+Math.cos(a)*(i%3?106:92),128+Math.sin(a)*(i%3?106:92));g.stroke()}});
    put(5,2.7,pro,3,-.08,-10.2,.06);
    for(const [x,z,ry] of[[-2,-9.6,.5],[-1.2,-10.3,2.1],[-13.6,3.4,1.1]]){const c=new THREE.Mesh(new THREE.TorusGeometry(.34,.05,6,20),M(0x9aa4b0));c.scale.y=.55;c.rotation.x=-Math.PI/2;c.rotation.z=ry;c.position.set(x,-.05,z);scene.add(c)}
    const pencil=[0xe8503a,0x3a8ae8,0x4ab05a,0xf0c030,0x9a5ac8];for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(-14.2+i*.16,.06,-1.6+i*.55);g.rotation.y=1.1+i*.05;scene.add(g);CY(.18,.18,3.6,pencil[i],0,0,0,g,6).rotation.x=Math.PI/2;CY(0,.18,.4,0xe8c89a,0,0,-2,g,6).rotation.x=-Math.PI/2}
    {const e=BX(2,.7,1.1,0xf4f4f8,8.6,.23,-10);e.rotation.y=.3;BX(1.2,.72,1.12,0x3a7ad8,.42,0,0,e)}}

  /* ---- 숫자 블록 1~9 ---- */
  const COL=['#e85a5a','#f08a3a','#e8b820','#6ab84a','#2aa890','#3a9ae0','#5a6ae0','#9a5ad8','#d85a9a'];
  const numTex=(n,col)=>tex(128,128,g=>{g.fillStyle=col;g.fillRect(0,0,128,128);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=9;g.strokeRect(10,10,108,108);g.fillStyle='#fff';g.font="900 86px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70)});
  const blocks=COL.map((c,i)=>{const n=i+1,mt=new THREE.MeshLambertMaterial({map:numTex(n,c)});const m=BX(1,1,1,mt,0,.5,0);
    const home={x:-7.2+(i%5)*3.6+(i>=5?1.8:0),z:i<5?2.9:5.1};m.position.set(home.x,.5,home.z);return{n,m,home,slot:null,fly:0,from:null}});

  /* ---- 식(숫자·기호는 인쇄, □ 는 빈칸) ---- */
  const eq=new THREE.Group();scene.add(eq);
  const EZ=-2.6;let slots=[],tokens=[],qx=[];
  const symTex=(s,size)=>tex(128,128,g=>{g.fillStyle='#1c2440';g.font=`900 ${size||92}px 'Noto Sans KR','Malgun Gothic',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,64,70)});
  const slotTex=tex(128,128,g=>{g.fillStyle='rgba(255,214,70,.35)';g.fillRect(4,4,120,120);g.strokeStyle='#e8920a';g.lineWidth=10;g.setLineDash([20,12]);g.strokeRect(8,8,112,112)});
  const titleC=document.createElement('canvas');titleC.width=1024;titleC.height=96;const titleT=new THREE.CanvasTexture(titleC);flat(14,1.3,titleT,0,-.04,-5);
  function drawTitle(s){const g=titleC.getContext('2d');g.clearRect(0,0,1024,96);g.fillStyle='#22305a';g.font="900 50px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,512,50);titleT.needsUpdate=true}
  function buildQ(q){
    while(eq.children.length)eq.remove(eq.children[0]);slots=[];tokens=q.t.slice();
    const gap=q.t.length>5?1.75:2.2,x0=-(q.t.length-1)*gap/2;
    q.t.forEach((t,i)=>{const x=x0+i*gap;
      if(t==='□'){const pad=flat(1.45,1.45,slotTex,x,-.03,EZ,eq);slots.push({i,x,z:EZ,pad,b:null})}
      else flat(1.7,1.7,symTex(String(t),String(t).length>1?78:92),x,-.03,EZ,eq)});
    drawTitle('문제 '+(qi+1)+'.  '+q.tip);
    blocks.forEach(b=>{if(b.slot||carry===b||Math.abs(b.m.position.z-EZ)<1.4)sendHome(b)});carry=null;
  }
  /* 채점 표시: 빨간 동그라미 / 빗금 */
  const mark=new THREE.Group();scene.add(mark);mark.visible=false;
  function showMark(ok){while(mark.children.length)mark.remove(mark.children[0]);
    if(ok){const t=new THREE.Mesh(new THREE.TorusGeometry(2.3,.18,8,48),new THREE.MeshBasicMaterial({color:0xe83a2a}));t.rotation.x=-Math.PI/2;t.scale.x=1.9;mark.add(t)}
    else for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(6,.16,.34),new THREE.MeshBasicMaterial({color:0xe83a2a}));m.rotation.y=s*.55;mark.add(m)}
    mark.position.set(0,1.25,EZ);mark.visible=true}

  /* ---- 주인공 ---- */
  let me=null;try{me=W3.person({noProp:true,male:ctx.male!==false,age:16,look:ctx.look,outfit:Object.assign({},SS.outfit||{})})}catch(e){}
  if(!me){const g=new THREE.Group();BX(.5,.9,.34,0x2a3a6a,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);me={g}}
  else{const hb=new THREE.Box3().setFromObject(me.g),H=Math.max(1,hb.max.y-hb.min.y);me.g.scale.multiplyScalar(2.85/H)}
  window.mgBright(me.g);scene.add(me.g);
  const P={x:0,z:1,yaw:Math.PI,stun:0,safe:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.76,.1,8,32),new THREE.MeshBasicMaterial({color:0x2ac8ff}));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.TorusGeometry(.85,.08,8,4),new THREE.MeshBasicMaterial({color:0xff7a1a}));aim.rotation.x=-Math.PI/2;aim.rotation.z=Math.PI/4;aim.visible=false;scene.add(aim);

  /* ---- 거대 지우개 ---- */
  const eraser=new THREE.Group();scene.add(eraser);eraser.visible=false;
  BX(2.6,1.5,1.5,0xf49aa8,0,.75,0,eraser);BX(1.4,1.56,1.56,0x3a5ac0,.3,.75,0,eraser);BX(1.1,.5,1.58,0xfafafa,.3,.75,0,eraser);
  const lane=new THREE.Mesh(new THREE.PlaneGeometry(24,1.6),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.3,depthWrite:false}));lane.rotation.x=-Math.PI/2;lane.visible=false;scene.add(lane);
  const er={st:'wait',t:7,z:0,dir:1,x:0};

  /* ---- 화면 글자 ---- */
  const hud=document.createElement('div');hud.className='hud';wrap.appendChild(hud);
  const legend=document.createElement('div');legend.className='legend';legend.textContent='W A S D 걷기 · K 블록 들기 / 빈칸에 넣기 / 내려놓기 · 빨간 줄은 지우개가 지나갈 자리';wrap.appendChild(legend);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  let ov=null,ovGo=null;
  function overlay(html,label,go){ov=document.createElement('div');ov.className='ov';ov.innerHTML=html+`<button>${label} (K)</button>`;wrap.appendChild(ov);ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  const Q=makeQuestions();let qi=0,carry=null,fails=0,state='ready',wait=0,t=0,raf=0,last=performance.now(),done=false,result=null;
  const hudUp=()=>{hud.innerHTML=`<span>📄 문제 ${Math.min(qi+1,Q.length)} / ${Q.length}</span><span>✏️ 실수 ${fails}</span>`};
  function sendHome(b){if(b.slot){b.slot.b=null;b.slot=null}b.fly=.001;b.from={x:b.m.position.x,y:b.m.position.y,z:b.m.position.z}}
  const near=()=>{const fx=P.x+Math.sin(P.yaw)*.8,fz=P.z+Math.cos(P.yaw)*.8;let best=null,bd=1.5;
    const see=(o,x,z,kind)=>{const d=Math.min(Math.hypot(x-fx,z-fz),Math.hypot(x-P.x,z-P.z));if(d<bd){bd=d;best={kind,o,x,z}}};
    if(carry){slots.forEach(s=>see(s,s.x,s.z,'slot'))}
    else blocks.forEach(b=>{if(!b.fly)see(b,b.m.position.x,b.m.position.z,'block')});
    return best};
  function act(){
    if(state!=='play'||P.stun>0)return;
    const n=near();
    if(!carry){if(!n)return;const b=n.o;if(b.slot){b.slot.b=null;b.slot=null}carry=b;return}
    const b=carry;
    if(n){const s=n.o;if(s.b)sendHome(s.b);s.b=b;b.slot=s;carry=null;b.m.position.set(s.x,.5,s.z);b.m.rotation.y=0;check();return}
    carry=null;b.m.position.set(clamp(P.x+Math.sin(P.yaw)*1.1,-9.5,9.5),.5,clamp(P.z+Math.cos(P.yaw)*1.1,-4,6.6))}
  function check(){
    if(slots.some(s=>!s.b))return;
    const tk=tokens.slice();slots.forEach(s=>tk[s.i]=s.b.n);
    const ok=isRight(tk);showMark(ok);state=ok?'good':'bad';wait=1.7;
    if(ok)say('⭕ 정답!');else{fails++;say('❌ 틀렸다! 다시 계산해 보자');hudUp()}}
  function finish(){
    state='over';er.st='wait';eraser.visible=false;lane.visible=false;
    const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>📄 시험 끝!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'실수 없이 완벽했다. '}눈을 떠 보니 시험지에 답이 빼곡히 적혀 있다.</p>`,'계속하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.1?66:48;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const L=Math.hypot(ix,iz);
      if(L>0){ix/=L;iz/=L;moving=true;const sp=carry?4.6:5.8;P.x=clamp(P.x+ix*sp*dt,-10,10);P.z=clamp(P.z+iz*sp*dt,-4.3,6.8);P.yaw=Math.atan2(ix,iz)}
    }
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.25:0;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,carry?'carry':moving?'walk':'idle',t)}catch(e){}
    ring.position.set(P.x,.03,P.z);
    blocks.forEach(b=>{
      if(b===carry){b.m.position.set(P.x,3.45+(moving?Math.abs(Math.sin(t*9))*.08:0),P.z);b.m.rotation.y=P.yaw}
      else if(b.fly){b.fly=Math.min(1,b.fly+dt*1.8);const k=b.fly,f=b.from;b.m.position.set(f.x+(b.home.x-f.x)*k,f.y+(.5-f.y)*k+Math.sin(k*Math.PI)*3,f.z+(b.home.z-f.z)*k);b.m.rotation.y+=dt*9;if(k>=1){b.fly=0;b.m.rotation.y=0}}});
    const n=state==='play'?near():null;aim.visible=!!n;if(n){aim.position.set(n.x,.06+(n.kind==='block'?1.15:0),n.z);aim.scale.setScalar(1+Math.sin(t*8)*.06)}
    /* 지우개: 기다림 → 빨간 줄 예고 → 지나감 */
    if(state==='play'){
      if(er.st==='wait'){er.t-=dt;if(er.t<=0){er.st='warn';er.t=1.4;const r=Math.random();er.z=r<.4?clamp(P.z,-4,6.4):r<.7&&slots.some(s=>s.b)?EZ:[.3,2.9,5.1][ri(0,2)];er.dir=Math.random()<.5?1:-1;lane.position.set(0,.02,er.z);lane.visible=true}}
      else if(er.st==='warn'){er.t-=dt;lane.material.opacity=.22+Math.abs(Math.sin(t*10))*.25;if(er.t<=0){er.st='go';er.x=-14*er.dir;eraser.visible=true}}
      else{er.x+=er.dir*(9+qi*1.1)*dt;eraser.position.set(er.x,0,er.z);eraser.rotation.y=Math.sin(t*14)*.08;
        blocks.forEach(b=>{if(b!==carry&&!b.fly&&Math.abs(b.m.position.z-er.z)<1.2&&Math.abs(b.m.position.x-er.x)<1.6&&b.slot)sendHome(b)});
        if(P.safe<=0&&Math.abs(P.z-er.z)<1.05&&Math.abs(P.x-er.x)<1.6){fails++;hudUp();P.stun=1;P.safe=2.4;P.z=clamp(P.z+(P.z<er.z?-1.2:1.2),-4.3,6.8);if(carry){const b=carry;carry=null;sendHome(b)}say('💥 지우개에 치였다!')}
        if(Math.abs(er.x)>14){er.st='wait';er.t=rnd(5.5,8)-qi*.7;eraser.visible=false;lane.visible=false}}
    }
    if(state==='good'||state==='bad'){wait-=dt;if(wait<=0){mark.visible=false;
      if(state==='bad'){slots.forEach(s=>{if(s.b)sendHome(s.b)});state='play'}
      else{qi++;if(qi>=Q.length){finish()}else{state='play';er.st='wait';er.t=4.5;eraser.visible=false;lane.visible=false;buildQ(Q[qi]);hudUp()}}}}
    const cx=P.x*.3,cz=P.z*.2;cam.position.set(cx,11.2,cz+10.4);cam.lookAt(cx,0,cz-.6);
  }
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[거대 시험지]',e);end(null);return}raf=requestAnimationFrame(loop)}
  buildQ(Q[0]);hudUp();
  overlay(`<h2>📐 거대 시험지</h2><p>시험 시간에 깜빡 졸았다. 눈을 떠 보니 손톱만 해져서 시험지 위에 서 있다!<br>숫자 블록을 날라 빈칸을 채우면 깨어날 수 있다.</p><p>W A S D 걷기 · K 들기 / 넣기 / 내려놓기<br>빨간 줄이 깜빡이면 지우개가 지나간다. 비켜라!</p>`,'시작하기',()=>{state='play'});
  window.__paperDbg={P,blocks,keys,er,act,step,isRight,get slots(){return slots},get q(){return Q[qi]},get state(){return state},get fails(){return fails},get carry(){return carry}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c1_paper={title:'거대 시험지',run};
})();
