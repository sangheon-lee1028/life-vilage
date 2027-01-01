/* ===== 🔫 불법 용병 게임 — 사일런트 트리거: 암시장 청부 (음지 직업 전용 미니게임) =====
 * 밤의 컨테이너 야적장(밀거래 조직의 구역)에 들어가 검은 장부를 빼내 온다. 군대와는 상관없다.
 * 조작: W A S D 이동 · K 행동(휴대폰은 조이스틱과 K 버튼).
 *   K 는 상황에 따라 다르다: 눈치 못 챈 상대의 등 뒤 = 조용히 제압 / 멈춰서 = 정밀 사격 / 움직이며 = 난사(시끄럽고 덜 맞는다).
 *   바닥의 탄피는 밟으면 줍는다(흔적 감소). 장부를 들고 정문 또는 하수로로 빠져나간다.
 * 실패: 체력 0 · 흔적 100(수사·보복). 경보 100 이면 증원이 몰려온다. */
(function(){
const T=2.4,COLS=21,ROWS=27,GOAL=3000,PAY=4200,AMMO=12;
const G=[];for(let r=0;r<ROWS;r++)G.push(new Array(COLS).fill('#'));
const road=(c0,c1,r0,r1)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)G[r][c]='.'};
road(1,2,1,25);road(7,7,1,12);road(7,7,16,25);road(13,14,6,20);road(18,19,1,25);          /* 세로 통로 */
road(1,10,1,1);road(2,18,6,6);road(1,13,12,12);road(7,19,16,16);road(2,14,20,20);road(1,19,25,25);   /* 가로 통로 */
road(4,4,7,10);road(10,10,8,11);road(16,16,2,5);road(4,4,17,19);road(10,10,21,23);road(16,16,21,24);road(9,11,3,3); /* 막다른 틈 */
road(15,19,1,3);                                                                           /* 두목의 작업장 */
const tx=c=>(c-(COLS-1)/2)*T,tz=r=>(r-(ROWS-1)/2)*T;
const cOf=x=>Math.round(x/T+(COLS-1)/2),rOf=z=>Math.round(z/T+(ROWS-1)/2);
const tile=(r,c)=>(G[r]&&G[r][c])||'#';
const START=[1,25],LEDGER=[16,1];
const EXITS=[{c:19,r:25,n:'정문',cost:0,clean:0,col:0xffd23a},{c:1,r:1,n:'하수로',cost:300,clean:35,col:0x5ae8ff}];
/* 순찰 [시작, 끝] · boss 는 두 발 */
const GUARDS=[[[3,6],[11,6]],[[13,8],[13,18]],[[18,8],[18,15]],[[8,12],[12,12]],[[9,16],[17,16]],[[3,20],[12,20]],[[2,3],[2,10]],[[19,18],[19,23]],[[18,4],[18,6]]];

const CSS=`#mgMerc{position:absolute;inset:0;background:#05070a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;color:#e8fff0;word-break:keep-all}
#mgMerc canvas{display:block;width:100%;height:100%}
#mgMerc .top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:center;gap:8px;padding:max(8px,env(safe-area-inset-top)) 8px 0;pointer-events:none;font-weight:800;font-size:14px}
#mgMerc .top span{background:rgba(4,12,10,.8);border:1px solid #1f6a4a;border-radius:8px;padding:4px 10px}
#mgMerc .side{position:absolute;left:max(8px,env(safe-area-inset-left));top:52px;width:200px;background:rgba(4,12,10,.8);border:1px solid #1f6a4a;border-radius:10px;padding:8px 10px;font-size:13px;pointer-events:none}
#mgMerc .g{margin:5px 0}#mgMerc .g b{float:right}
#mgMerc .bar{clear:both;height:7px;border-radius:4px;background:#12281e;overflow:hidden}#mgMerc .bar i{display:block;height:100%;width:0}
#mgMerc .msg{position:absolute;left:0;right:0;top:17%;text-align:center;font-size:20px;font-weight:800;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 14px}
#mgMerc .msg.on{opacity:1}
#mgMerc .alarm{position:absolute;inset:0;pointer-events:none;opacity:0}
#mgMerc.alarmed .alarm{opacity:1;animation:mercA .6s infinite alternate}
@keyframes mercA{from{box-shadow:inset 0 0 60px rgba(255,40,40,.3)}to{box-shadow:inset 0 0 100px rgba(255,40,40,.8)}}
#mgMerc button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:12px 30px;cursor:pointer}
#mgMerc .kbtn{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));width:92px;height:92px;border-radius:50%;padding:0;font-size:15px;background:rgba(90,255,160,.85);color:#04140c}
#mgMerc .stick{display:none;position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.28)}
#mgMerc .stick i{position:absolute;left:36px;top:36px;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgMerc .ov{position:absolute;inset:0;background:rgba(2,8,6,.92);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:22px 18px 40px;overflow:auto;box-sizing:border-box}
#mgMerc .ov>*{max-width:520px;margin:0}#mgMerc .ov>:first-child{margin-top:auto}#mgMerc .ov>:last-child{margin-bottom:auto}
#mgMerc .ov h2{font-size:30px;color:#5affa0;text-shadow:0 0 16px #1a8a4a}#mgMerc .ov p{line-height:1.65;font-size:15px}
#mgMerc .ov .go{font-size:19px;background:#5affa0;color:#04140c;flex:0 0 auto}
@media (pointer:coarse){#mgMerc .stick{display:block}}
@media (max-width:600px){#mgMerc .side{width:146px;font-size:11px}#mgMerc .top{font-size:12px}#mgMerc .msg{top:33%;font-size:16px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMercCss')){const s=document.createElement('style');s.id='mgMercCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgMerc';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a10);scene.fog=new THREE.Fog(0x070a10,32,66);
  const cam=new THREE.PerspectiveCamera(50,1,.1,140);
  scene.add(new THREE.HemisphereLight(0xb8d0e0,0x2a2a30,1.1));const moon=new THREE.DirectionalLight(0xaabcff,.45);moon.position.set(-8,20,6);scene.add(moon);
  const mats={},ML=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 야적장 ---- */
  BX(COLS*T,.2,ROWS*T,ML(0x42484c),0,-.11,0);
  const ccol=[0x8a3a2a,0x2a5a7a,0x3a6a4a,0x8a6a2a,0x5a4a6a],fadeMat={},FM=c=>fadeMat[c]||(fadeMat[c]=new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.22,depthWrite:false}));
  const walls=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    if(tile(r,c)!=='#')continue;let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(tile(r+a,c+b)!=='#')near=true;if(!near)continue;
    const x=tx(c),z=tz(r),h=(r*5+c*11)%9,H=1.7+(h%3)*.5,col=ccol[(Math.floor(r/2)*3+Math.floor(c/2))%5];
    const m=BX(T*.98,H,T*.98,ML(col),x,H/2,z),extra=[];for(let k=-1;k<=1;k++)extra.push(BX(.08,H*.86,.05,ML(0x1a1e22),x+k*.6,H/2,z+T/2));
    walls.push({m,x,z,col,extra})}
  /* 야적장 바닥: 콘크리트 판 · 노란 선 · 기름 얼룩 · 웅덩이 · 맨홀 */
  {const PX=40,c=document.createElement('canvas');c.width=COLS*PX;c.height=ROWS*PX;const g=c.getContext('2d');g.fillStyle='#4a5056';g.fillRect(0,0,c.width,c.height);
    for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.2)';g.fillRect((i*137.51)%c.width,(i*71.37)%c.height,2,2)}
    g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2;for(let x=0;x<=c.width;x+=PX*2){g.beginPath();g.moveTo(x,0);g.lineTo(x,c.height);g.stroke()}for(let y=0;y<=c.height;y+=PX*2){g.beginPath();g.moveTo(0,y);g.lineTo(c.width,y);g.stroke()}
    const solid=(r,k)=>r<0||k<0||r>=ROWS||k>=COLS||tile(r,k)==='#';
    for(let r=0;r<ROWS;r++)for(let k=0;k<COLS;k++){if(solid(r,k))continue;const x=k*PX,y=r*PX;g.fillStyle='rgba(240,190,40,.55)';
      if(solid(r-1,k))g.fillRect(x,y+3,PX,3);if(solid(r+1,k))g.fillRect(x,y+PX-6,PX,3);if(solid(r,k-1))g.fillRect(x+3,y,3,PX);if(solid(r,k+1))g.fillRect(x+PX-6,y,3,PX);
      const h=(r*31+k*17)%23;if(h===2){g.fillStyle='rgba(10,8,6,.5)';g.beginPath();g.ellipse(x+20,y+20,15,11,.7,0,7);g.fill()}
      else if(h===6){g.fillStyle='rgba(110,160,220,.34)';g.beginPath();g.ellipse(x+20,y+20,17,9,.3,0,7);g.fill()}
      else if(h===10){g.fillStyle='#262a30';g.beginPath();g.arc(x+20,y+20,9,0,7);g.fill();g.strokeStyle='#6a7078';g.lineWidth=2;g.stroke()}
      else if(h===15){g.strokeStyle='rgba(240,190,40,.45)';g.lineWidth=5;for(let q=0;q<4;q++){g.beginPath();g.moveTo(x+4+q*10,y+30);g.lineTo(x+14+q*10,y+10);g.stroke()}}
      else if(h===19){g.fillStyle='rgba(235,235,225,.35)';g.font='bold 22px monospace';g.textAlign='center';g.fillText(String.fromCharCode(65+(r%6))+(k%9),x+20,y+28)}}
    const f=new THREE.Mesh(new THREE.PlaneGeometry(COLS*T,ROWS*T),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)}));f.rotation.x=-Math.PI/2;f.position.y=.005;scene.add(f)}
  /* 컨테이너 지붕 골 · 테두리 (가릴 때 함께 사라지게 extra 에 담는다) */
  walls.forEach((w,i)=>{const H=w.m.position.y*2,x=w.x,z=w.z,add=m=>(w.extra.push(m),m),rim=ML(0x2a2e34),rib=ML(w.col);
    for(const s of[-1,1]){add(BX(T*.98,.12,.14,rim,x,H+.06,z+s*(T*.49-.07)));add(BX(.14,.12,T*.98,rim,x+s*(T*.49-.07),H+.06,z))}
    for(let k=-2;k<=2;k++)add(BX(.16,.07,T*.8,rib,x+k*.44,H+.035,z));
    if(i%7===3)add(BX(1.1,.5,.8,ML(0x8a6a3a),x,H+.3,z))});
  for(const [c,r] of[[1,6],[7,12],[13,6],[18,16],[2,20],[14,20],[18,1],[7,25]]){const x=tx(c)-T*.45,z=tz(r)-T*.45;BX(.1,3,.1,ML(0x3a3e48),x,1.5,z);BX(.4,.16,.4,MB(0xfff0c0),x,3.05,z);
    const d=new THREE.Mesh(new THREE.CircleGeometry(2.4,18),MB(0xfff0c0,{transparent:true,opacity:.1,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.set(x+1,.02,z+1);scene.add(d)}
  const lx=tx(LEDGER[0]),lz=tz(LEDGER[1]);BX(1.3,.7,.8,ML(0x5a4030),lx,.35,lz);const ledger=BX(.6,.18,.45,MB(0xff4a5a),lx,.8,lz);
  const lbeam=new THREE.Mesh(new THREE.CylinderGeometry(.8,1,7,14,1,true),MB(0xff4a5a,{transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));lbeam.position.set(lx,3.5,lz);scene.add(lbeam);
  const exits=EXITS.map(e=>{const x=tx(e.c),z=tz(e.r);BX(1.6,.06,1.6,MB(e.col),x,.04,z);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.1,7,14,1,true),MB(e.col,{transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(x,3.5,z);beam.visible=false;scene.add(beam);return Object.assign({x,z,beam},e)});

  /* ---- 사람 ---- */
  const person=o=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.7,1.1,.4,ML((o.outfit&&o.outfit.top)||0x3a6fb0),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    scene.add(p.g);return p};
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const gun=p=>{const g=new THREE.Group();g.position.set(.18,1.05,.55);p.g.add(g);BX(.14,.16,.55,ML(0x14141a),0,0,0,g);BX(.12,.24,.14,ML(0x2a2a30),0,-.15,-.14,g)};
  const aimArms=p=>{if(p.arms&&p.arms[0]){p.arms[0].rotation.x=-1.35;p.arms[1].rotation.x=-1.35}};
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const me=person({male,age:30,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'불법 용병',noProp:true,outfit:{top:0x6a7a70,bottom:0x3a4440,shoe:0x101014,jacket:0x4a5a50,tie:null,ribbon:null,skirt:false}});gun(me);
  const self=new THREE.PointLight(0xdde6ff,1,7);self.position.set(0,2.8,0);me.g.add(self);
  const flash=new THREE.PointLight(0xffd070,0,9);scene.add(flash);
  const tracers=[],tracer=(ax,az,bx,bz,col)=>{const L=Math.hypot(bx-ax,bz-az),m=BX(.07,.07,L,MB(col,{transparent:true}),(ax+bx)/2,1.15,(az+bz)/2);m.rotation.y=Math.atan2(bx-ax,bz-az);tracers.push({m,t:.16})};

  const guards=[];
  function addGuard(path,boss){
    const p=person({male:true,age:boss?48:30+guards.length,outfit:{top:boss?0xc8a040:0x6a2a2a,bottom:0x222228,shoe:0x101014,cap:boss?null:0x1a1a20,jacket:boss?0x2a1a1a:null,skirt:false}});gun(p);if(boss)p.g.scale.setScalar(1.12);
    const cg=new THREE.Group(),cm=new THREE.Mesh(new THREE.CircleGeometry(7.5,22,-.6,1.2),MB(0xffc83a,{transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));cm.rotation.x=-Math.PI/2;cm.rotation.z=-Math.PI/2;cg.add(cm);scene.add(cg);
    const bang=BX(.16,.5,.16,MB(0xff3a3a),0,3,0,p.g);bang.visible=false;
    const g={p,cg,cm,bang,path:path.map(([c,r])=>[tx(c),tz(r)]),i:1,x:tx(path[0][0]),z:tz(path[0][1]),yaw:0,hp:boss?2:1,boss,see:0,aggro:false,goto:null,wait:0,down:false,found:false,shotT:1,field:null,ft:0};
    guards.push(g);return g}
  GUARDS.forEach(p=>addGuard(p));const boss=addGuard([[17,1],[19,1]],true);
  const casings=[];

  /* ---- 화면 ---- */
  const div=(cls,html,par)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html||'';(par||wrap).appendChild(d);return d};
  div('alarm');
  const top=div('top','<span class="hp"></span><span class="am"></span><span class="goal"></span>');
  const side=div('side',['heat|🔥 총열 과열','noise|🔔 경보','trace|🧬 흔적'].map(s=>{const [k,n]=s.split('|');return `<div class="g ${k}">${n}<b></b><div class="bar"><i></i></div></div>`}).join('')+'<div class="pay"></div>');
  const msg=div('msg');let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2};
  const stick=div('stick','<i></i>'),kb=document.createElement('button');kb.className='kbtn';kb.textContent='K';wrap.appendChild(kb);

  /* 방향 화살표: 가야 할 곳 쪽을 가리킨다(길은 직접 찾는다) */
  const chev=new THREE.Shape();[[0,.6],[.6,-.08],[.6,-.48],[0,.18],[-.6,-.48],[-.6,-.08]].forEach(([x,y],i)=>i?chev.lineTo(x,y):chev.moveTo(x,y));
  const chevGeo=new THREE.ShapeGeometry(chev);chevGeo.rotateX(-Math.PI/2);
  const arrows=Array.from({length:6},()=>{const m=new THREE.Mesh(chevGeo,MB(0xff4a5a,{transparent:true,depthTest:false,depthWrite:false}));m.renderOrder=9;m.visible=false;scene.add(m);return m});

  /* ---- 상태 ---- */
  const P={x:tx(START[0]),z:tz(START[1]),yaw:Math.PI,hp:3,ammo:AMMO,heat:0,jam:0,noise:0,trace:0,has:false,shots:0,takedowns:0,downs:0,inv:0,recoil:0,moving:false};
  let state='ready',clock=0,shake=0,end=null,alarmed=false,flashT=0;
  cam.position.set(P.x,13,P.z+8);
  const keys={};let joy={x:0,y:0};
  const kmap={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
  const kd=e=>{if(kmap[e.code])keys[kmap[e.code]]=1;else if(e.code==='KeyK'){if(!e.repeat)act()}else return;if(state!=='over'){e.preventDefault();e.stopPropagation()}};
  const ku=e=>{if(kmap[e.code])keys[kmap[e.code]]=0},blur=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();act()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/44);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let ovOff=null;
  function overlay(html,btn,cb){const o=div('ov',html+`<button class="go">${btn}</button>`);const go=()=>{ovOff();o.remove();cb()};
    const kk=e=>{if((e.code==='KeyK'||e.code==='Enter')&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();go()}};
    removeEventListener('keydown',kd,true);addEventListener('keydown',kk,true);ovOff=()=>{removeEventListener('keydown',kk,true);if(!cleaned)addEventListener('keydown',kd,true)};o.querySelector('.go').onclick=go}

  /* ---- 판정 ---- */
  const solid=(x,z,R)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const r=rOf(z)+a,c=cOf(x)+b;if(tile(r,c)!=='#')continue;const nx=Math.max(tx(c)-T/2,Math.min(x,tx(c)+T/2)),nz=Math.max(tz(r)-T/2,Math.min(z,tz(r)+T/2));if((x-nx)**2+(z-nz)**2<R*R)return true}return false};
  const sight=(ax,az,bx,bz)=>{const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.5);for(let i=1;i<n;i++){const k=i/n;if(tile(rOf(az+(bz-az)*k),cOf(ax+(bx-ax)*k))==='#')return false}return true};
  const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
  const field=(c0,r0)=>{const d=Array.from({length:ROWS},()=>new Array(COLS).fill(999));if(tile(r0,c0)==='#')return d;d[r0][c0]=0;const q=[[r0,c0]];
    for(let i=0;i<q.length;i++){const [r,c]=q[i];for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+a,nc=c+b;if(tile(nr,nc)==='#'||d[nr][nc]<=d[r][c]+1)continue;d[nr][nc]=d[r][c]+1;q.push([nr,nc])}}return d};

  /* ---- K: 제압 또는 사격 ---- */
  const behind=g=>!g.aggro&&!g.boss&&g.see<.6&&Math.hypot(g.x-P.x,g.z-P.z)<1.9&&Math.abs(angDiff(Math.atan2(P.x-g.x,P.z-g.z),g.yaw))>1.7;
  function target(){let best=null,bd=11.5;for(const g of guards){if(g.down)continue;const d=Math.hypot(g.x-P.x,g.z-P.z);
      if(d<bd&&sight(P.x,P.z,g.x,g.z)&&(d<2.5||Math.abs(angDiff(Math.atan2(g.x-P.x,g.z-P.z),P.yaw))<1.9)){best=g;bd=d}}return best}
  function down(g){g.down=true;g.aggro=false;g.bang.visible=false;g.cg.visible=false;g.p.g.rotation.x=-Math.PI/2;g.p.g.position.y=.35;P.downs++}
  function act(){
    if(state!=='play'||wrap.querySelector('.ov'))return;
    const s=guards.find(g=>!g.down&&behind(g));
    if(s){down(s);P.takedowns++;P.trace+=2;say('🤫 조용히 제압했다',1.2);return}
    const g=target();if(!g){say('겨눌 상대가 없다',.9);return}
    if(P.jam>0){say('🔥 총이 걸렸다!',1);return}
    if(P.ammo<=0){say('총알이 없다. 피해 다녀라!',1.6);return}
    P.ammo--;P.shots++;P.yaw=Math.atan2(g.x-P.x,g.z-P.z);
    const d=Math.hypot(g.x-P.x,g.z-P.z),still=!P.moving,p=(still?.97:.6)-d*.018-P.heat*.003-P.recoil*.12;
    P.heat+=still?22:34;P.recoil=Math.min(2,P.recoil+1);P.noise+=still?19:28;P.trace+=6;
    if(P.heat>=100){P.heat=100;P.jam=3.5;say('🔥 총열이 과열돼 걸렸다!',1.6)}
    casings.push({x:P.x+(Math.random()-.5)*1.6,z:P.z+(Math.random()-.5)*1.6,m:null,t:.5});
    const c=casings[casings.length-1];if(solid(c.x,c.z,.2)){c.x=P.x;c.z=P.z}c.m=BX(.2,.12,.34,MB(0xffd24a),c.x,.1,c.z);c.m.rotation.y=Math.random()*3;
    flash.position.set(P.x,1.6,P.z);flashT=.1;shake=.18;
    const hit=Math.random()<p;tracer(P.x,P.z,hit?g.x:g.x+(Math.random()-.5)*2.6,hit?g.z:g.z+(Math.random()-.5)*2.6,0xfff0a0);
    if(hit){g.hp--;if(g.hp<=0)down(g);else{g.aggro=true;say('두목이 버틴다! 한 발 더',1.2)}}else{g.aggro=true;say('빗나갔다!',.8)}
    for(const q of guards)if(!q.down&&!q.aggro&&Math.hypot(q.x-P.x,q.z-P.z)<14){q.goto=[P.x,P.z];q.field=field(cOf(P.x),rOf(P.z));q.wait=2.5}
  }

  function raiseAlarm(){
    if(alarmed)return;alarmed=true;wrap.classList.add('alarmed');say('🚨 경보! 증원이 몰려온다!',2.6);
    for(const [c,r] of[[19,12],[1,16],[10,25]]){if(Math.hypot(tx(c)-P.x,tz(r)-P.z)<8)continue;const g=addGuard([[c,r],[c,r]]);g.aggro=true}
    for(const g of guards)if(!g.down)g.aggro=true;
  }
  function hurt(){if(P.inv>0||state!=='play')return;P.hp--;P.inv=1.3;shake=.35;say('💥 맞았다!',1);if(P.hp<=0)finish(false,'dead')}
  const reward=(exit)=>Math.max(0,Math.round(PAY-P.shots*80-(3-P.hp)*450-P.trace*8-(exit?exit.cost:0)));
  function finish(ok,why,exit){
    if(end)return;state='over';wrap.classList.remove('alarmed');
    if(ok&&exit&&exit.clean)P.trace=Math.max(0,P.trace-exit.clean);
    const pay=ok?reward(exit):0,enough=ok&&pay>=GOAL;
    const grade=!ok?'C':pay>=3600&&!alarmed?'S':enough?'A':'B';
    const score=ok?Math.round(pay/4+(alarmed?0:400)+P.takedowns*80):100;
    end={score,grade,stats:{escaped:ok,pay,shots:P.shots,takedowns:P.takedowns,hearts:P.hp,trace:Math.round(P.trace),alarm:alarmed,exit:exit?exit.n:null,reason:why||'out'}};
    const [h,p]=why==='dead'?['💀 작업 실패','야적장 바닥에서 의식이 흐려졌다. 의뢰인은 당신을 모른다고 할 것이다.']:why==='trace'?['🧬 덜미','현장에 남긴 게 너무 많았다. 며칠 뒤 문 앞에 손님들이 찾아왔다.']:enough?['💼 청부 완료',`${exit.n}(으)로 빠져나와 장부를 넘겼다.`]:['📒 빠듯한 정산',`장부는 넘겼지만 경비를 빼니 손에 남은 게 적다. 윗선이 인상을 쓴다.`];
    setTimeout(()=>overlay(`<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:30px;color:#ffd447">${grade}</b><br>검은돈 <b>+${pay.toLocaleString()}만원</b> · 발사 ${P.shots} · 조용한 제압 ${P.takedowns} · 흔적 ${Math.round(P.trace)}${alarmed?' · 경보 울림':''}</p><p style="color:#ff9aa8">📉 도덕성·평판 하락 — ${ok?'돈을 받을수록 거절할 수 있는 일이 줄어든다.':'이 바닥에서는 실패한 사람의 이름이 빨리 지워진다.'}</p>`,'돌아가기 (K)',done),700);
  }
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);ovOff&&ovOff();removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  function walk(g,x,z,spd,dt){const dx=x-g.x,dz=z-g.z,L=Math.hypot(dx,dz);if(L<.2)return true;
    const nx=g.x+dx/L*spd*dt,nz=g.z+dz/L*spd*dt;if(!solid(nx,g.z,.35))g.x=nx;if(!solid(g.x,nz,.35))g.z=nz;g.yaw+=angDiff(Math.atan2(dx,dz),g.yaw)*Math.min(1,dt*6);return false}
  function follow(g,d,x,z,spd,dt){const r=rOf(g.z),c=cOf(g.x);if(!d||!d[r]||d[r][c]<=1)return walk(g,x,z,spd,dt);
    const n=[[r+1,c],[r-1,c],[r,c+1],[r,c-1]].find(([a,b])=>d[a]&&d[a][b]<d[r][c]);return n?walk(g,tx(n[1]),tz(n[0]),spd,dt):walk(g,x,z,spd,dt)}

  let pf=null,pfT=0;
  function step(dt){
    clock+=dt;
    if(state==='play'){
      P.inv-=dt;P.jam-=dt;P.heat=Math.max(0,P.heat-16*dt);P.recoil=Math.max(0,P.recoil-dt*1.3);
      let ix=(keys.r||0)-(keys.l||0)+joy.x,iz=(keys.d||0)-(keys.u||0)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.moving=L>.12;const nx=P.x+ix*4.3*dt,nz=P.z+iz*4.3*dt;if(!solid(nx,P.z,.42))P.x=nx;if(!solid(P.x,nz,.42))P.z=nz;
      if(P.moving)P.yaw+=angDiff(Math.atan2(ix,iz),P.yaw)*Math.min(1,dt*13);
      for(let i=casings.length-1;i>=0;i--){const c=casings[i];c.t-=dt;if(c.t<=0&&Math.hypot(c.x-P.x,c.z-P.z)<1){scene.remove(c.m);casings.splice(i,1);P.trace=Math.max(0,P.trace-5);say('탄피를 주웠다',.7)}}
      if(!P.has&&Math.hypot(P.x-lx,P.z-lz)<1.7){P.has=true;ledger.visible=false;lbeam.visible=false;exits.forEach(e=>e.beam.visible=true);say('📕 장부 확보! 노랑=정문(공짜) · 파랑=하수로(300만, 흔적 −35)',3.6)}
      if(P.has){const e=exits.find(e=>Math.hypot(P.x-e.x,P.z-e.z)<1.3);if(e)finish(true,null,e)}
      pfT-=dt;if(pfT<=0){pf=field(cOf(P.x),rOf(P.z));pfT=.3}
    }
    let watched=false;
    for(const g of guards){
      if(g.down)continue;
      const live=state==='play';
      const d=Math.hypot(P.x-g.x,P.z-g.z),sees=live&&d<7.5&&Math.abs(angDiff(Math.atan2(P.x-g.x,P.z-g.z),g.yaw))<.6&&sight(g.x,g.z,P.x,P.z);
      if(live){
        if(sees){g.see=Math.min(1,g.see+dt*(1.5-d/8));watched=true;if(g.see>=1)g.aggro=true}else g.see=Math.max(0,g.see-dt*.5);
        /* 쓰러진 동료를 보면 */
        for(const q of guards)if(q.down&&!q.found){const dq=Math.hypot(q.x-g.x,q.z-g.z);if(dq<6&&Math.abs(angDiff(Math.atan2(q.x-g.x,q.z-g.z),g.yaw))<.7&&sight(g.x,g.z,q.x,q.z)){q.found=true;P.noise+=24;P.trace+=7;g.goto=[q.x,q.z];g.field=field(cOf(q.x),rOf(q.z));g.wait=3;say('👀 쓰러진 부하가 발견됐다!',1.6)}}
      }
      let moving=false;
      if(live&&g.aggro){
        P.noise+=dt*5;const clear=d<8.5&&sight(g.x,g.z,P.x,P.z);
        if(clear){g.yaw=Math.atan2(P.x-g.x,P.z-g.z);g.shotT-=dt;watched=true;
          if(g.shotT<=0){g.shotT=g.boss?1.1:1.5;const hit=Math.random()<(P.moving?.3:.6)-d*.025;tracer(g.x,g.z,hit?P.x:P.x+(Math.random()-.5)*3,hit?P.z:P.z+(Math.random()-.5)*3,0xff6a4a);if(hit)hurt()}
          if(d>5&&!g.boss){walk(g,P.x,P.z,2.8,dt);moving=true}}
        else{g.shotT=Math.max(g.shotT,.7);if(!g.boss){follow(g,pf,P.x,P.z,3.3,dt);moving=true}
          if(!alarmed&&d>16)g.aggro=false}
      }else if(g.goto){if(follow(g,g.field,g.goto[0],g.goto[1],2.8,dt)){g.wait-=dt;g.yaw+=dt*1.8;if(g.wait<=0){g.goto=null;g.field=field(cOf(g.path[g.i][0]),rOf(g.path[g.i][1]));g.back=true}}else moving=true}
      else if(state!=='ready'){const t=g.path[g.i];if(g.back){if(follow(g,g.field,t[0],t[1],1.8,dt))g.back=false;moving=true}else if(g.see<.15){if(walk(g,t[0],t[1],1.7,dt)){g.i=(g.i+1)%g.path.length}else moving=true}}
      g.p.g.position.set(g.x,0,g.z);g.p.g.rotation.y=g.yaw;pose(g.p,moving?'walk':'idle',clock*1.1+g.x);aimArms(g.p);
      g.cg.position.set(g.x,.06,g.z);g.cg.rotation.y=g.yaw;g.cm.material.color.setHex(g.aggro?0xff3a3a:g.see>0?0xff8a3a:0xffc83a);g.cm.material.opacity=g.aggro?.32:.18+g.see*.2;
      g.bang.visible=g.aggro||g.see>.2;g.bang.scale.y=g.aggro?1:g.see;
    }
    if(state==='play'){
      if(!watched)P.noise-=dt*(alarmed?0:3.5);P.noise=Math.max(0,Math.min(100,P.noise));
      if(P.noise>=100)raiseAlarm();
      if(P.trace>=100){P.trace=100;finish(false,'trace')}
    }
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;pose(me,P.moving&&state==='play'?'walk':'idle',clock);aimArms(me);
    flashT-=dt;flash.intensity=flashT>0?2.5:0;
    for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];t.t-=dt;t.m.material.opacity=Math.max(0,t.t/.16);if(t.t<=0){scene.remove(t.m);tracers.splice(i,1)}}
    /* 화살표 */
    const goals=state!=='play'?[]:P.has?exits.map(e=>[e.x,e.z,e.col]):[[lx,lz,0xff4a5a]];
    arrows.forEach((m,i)=>{const g=goals[Math.floor(i/3)],k=i%3;m.visible=!!g&&Math.hypot(g[0]-P.x,g[1]-P.z)>4;if(!m.visible)return;const dx=g[0]-P.x,dz=g[1]-P.z,L=Math.hypot(dx,dz),f=(clock*1.2)%1,len=1.6+(k+f)*.95;
      m.position.set(P.x+dx/L*len,.14,P.z+dz/L*len);m.rotation.y=Math.atan2(dx,dz)+Math.PI;m.scale.setScalar(.85-k*.1);m.material.color.setHex(g[2]);m.material.opacity=Math.max(0,(k===0?f:1)*(1-(k+f)/3.3))});
    for(const w of walls){const fade=w.z>P.z+.8&&w.z<P.z+7&&Math.abs(w.x-P.x)<4.5;if(fade!==w.f){w.f=fade;w.m.material=fade?FM(w.col):ML(w.col);w.extra.forEach(x=>x.visible=!fade)}}
    shake=Math.max(0,shake-dt);const k=Math.min(1,dt*6);
    cam.position.x+=(P.x-cam.position.x)*k;cam.position.z+=(P.z+8-cam.position.z)*k;cam.position.y=13.5;
    cam.lookAt(cam.position.x+(Math.random()-.5)*shake,0,cam.position.z-7.6+(Math.random()-.5)*shake);
    hud();
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  const set=(k,v,txt,col)=>{const e=side.querySelector('.'+k);e.querySelector('b').textContent=txt;const i=e.querySelector('i');i.style.width=Math.max(0,Math.min(100,v))+'%';i.style.background=col};
  const hpE=top.querySelector('.hp'),amE=top.querySelector('.am'),goE=top.querySelector('.goal'),payE=side.querySelector('.pay');
  function hud(){
    hpE.textContent='❤️'.repeat(Math.max(0,P.hp))+'🖤'.repeat(3-Math.max(0,P.hp));amE.textContent=`🔫 ${P.ammo}`;
    goE.textContent=P.has?'🚪 빠져나가라':`📕 장부 ${Math.round(Math.hypot(P.x-lx,P.z-lz))}m`;
    set('heat',P.heat,P.jam>0?'걸림!':Math.round(P.heat)+'%',P.heat<55?'#5affa0':P.heat<85?'#ffb84a':'#ff4a5a');
    set('noise',P.noise,alarmed?'경보!':Math.round(P.noise)+'%',P.noise<50?'#5affa0':P.noise<80?'#ffb84a':'#ff4a5a');
    set('trace',P.trace,Math.round(P.trace)+'%',P.trace<50?'#5affa0':P.trace<80?'#ffb84a':'#ff4a5a');
    payE.innerHTML=`💰 예상 정산 <b>${reward().toLocaleString()}만</b><br>목표 ${GOAL.toLocaleString()}만`;
    const near=guards.some(g=>!g.down&&behind(g));kb.textContent=near?'🤫 K':P.moving?'난사 K':'조준 K';
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);renderer.render(scene,cam);raf=requestAnimationFrame(frame)}
  wrap.__test={P,guards,grid:G,exits,ledger:[lx,lz],tx,tz,cOf,rOf,keys,step,act,behind,target,field,get state(){return state},get alarmed(){return alarmed},draw:()=>renderer.render(scene,cam)};
  step(0);raf=requestAnimationFrame(frame);
  overlay(`<h2 class="howh">🔫 사일런트 트리거</h2><p>밀거래 야적장에서 검은 장부를 빼내라.<br>총알과 흔적은 모두 돈에서 깎인다.</p><p>W A S D 이동 · K 등 뒤 제압 / 멈춰서 정밀 사격<br>시끄러우면 증원이 온다. 흔적이 100%면 끝.</p>`,'시작하기 (K)',()=>{state='play';say('📕 장부는 북동쪽 두목의 작업장에 있다',3)});
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_merc={title:'사일런트 트리거',run};
})();
