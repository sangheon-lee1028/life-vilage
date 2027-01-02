/* ===== 🎬 이벤트 장면 변형 엔진 =====
 * 기존 장면(base) 위에 "소품·사람·조명·카메라"를 얹은 변형 장면을 만든다.
 * 변형 하나 = {base, mood, kits[], sign, cam, pose} (게임 쪽 EVV 목록에서 읽는다). 처음 들어갈 때 만들고, 오래 안 쓰면 치운다.
 * SCENES[key] = Object.create(base) 에 root(소품 묶음)·npcs(추가 인물)·cam·tick 만 덮어쓴다. */
const VX={lru:[],MAX:9};
const vxHash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const vxRng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const vxOut=(c,tie)=>({top:c,bottom:0x2a2a38,jacket:null,tie:tie||null,skirt:false,ribbon:null,shoe:0x222,cap:null});
const vxSuit=(c,t)=>({top:0xf4f0e8,bottom:c||0x2a2a32,jacket:c||0x2a2a32,tie:t||0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
const VX_COL=[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a,0xcc3a3a,0x6aa07a,0xd8c060];
/* 카메라 변형: 주인공(서 있는 자리)을 중심으로 돌리거나 다가가거나 물러난다 */
const VZOOM={fire_scene:.5,airshow:.25,road:.2,patrol:.2,hangang:.2,airport:.3,stadium_soccer:.3,stadium_baseball:.3,arena_basketball:.25,polar_base:.2,everest_base:.2,everest_summit:.2,vineyard:.25,coffee_farm:.25,dig_site:.25,ocean_deck:.15,park:.2,sport_run:.2,olympic_arena:.2,work_farm:.2,circus_tent:.1};
/* 좁은 방은 카메라를 옮기면 옆벽 뒤로 나가 주인공이 가린다: 원래 장면의 카메라를 그대로 쓴다 */
const VXPLAIN=new Set(['meeting_room','counsel_room','pharmacy']);
function vxCam(cam,sp,nm,base){
  if(VXPLAIN.has(base))return cam;
  const zk=VZOOM[base];if(zk){const st0=(sp&&(sp.stand||sp.sit));if(st0){cam={pos:[cam.pos[0]+(st0.x-cam.pos[0])*zk,cam.pos[1]-(cam.pos[1]-2.6)*zk*.8,cam.pos[2]+(st0.z-cam.pos[2])*zk],look:cam.look,near:cam.near,follow:cam.follow}}}
  const st=(sp&&(sp.stand||sp.sit))||{x:cam.look[0],z:cam.look[2]},sx=st.x,sz=st.z;
  let [px,py,pz]=cam.pos,[lx,ly,lz]=cam.look;
  {const fx=lx-px,fz=lz-pz,fl=Math.hypot(fx,fz)||1,rx=-fz/fl,rz=fx/fl,lat=((sx-px)*rx+(sz-pz)*rz),fw=((sx-px)*fx+(sz-pz)*fz)/fl||1;   // 주인공이 화면 옆으로 치우쳐 있으면 카메라를 옆으로 옮겨 가운데로 맞춘다
   if(Math.abs(lat/Math.max(4,fw))>.2){px+=rx*lat*.9;pz+=rz*lat*.9;lx+=rx*lat*.9;lz+=rz*lat*.9}}
  const dx=px-sx,dz=pz-sz;
  const rot=a=>[sx+dx*Math.cos(a)-dz*Math.sin(a),sz+dx*Math.sin(a)+dz*Math.cos(a)];
  if(nm==='low'&&base==='airshow')nm='left';
  if(nm==='wide'&&(base==='circus_tent'||base==='ocean_sub'))nm='left';
  let p=[px,py,pz],l=[lx,ly,lz];
  if(nm==='close'){p=[px+(sx-px)*.3,py+(1.7-py)*.3,pz+(sz-pz)*.3];l=[(lx+sx)/2,(ly+1.5)/2,(lz+sz)/2]}
  else if(nm==='wide'){p=[sx+dx*1.2,py*1.12,sz+dz*1.2]}
  else if(nm==='left'){const q=rot(.4);p=[q[0],py,q[1]]}
  else if(nm==='right'){const q=rot(-.4);p=[q[0],py,q[1]]}
  else if(nm==='low'){p=[px+(sx-px)*.2,Math.max(1.5,py*.52),pz+(sz-pz)*.2]}
  else if(nm==='high'){p=[px+(sx-px)*.15,py*1.5,pz+(sz-pz)*.15]}
  return {pos:p,look:l,near:cam.near,follow:cam.follow}
}
/* 평평한 그림판(칠판·화면·시계)에 두께·테두리·그림자를 붙여 입체로 만든다 */
function vxFrame(g,w,h,x,y,z,ry,col,deep){
  const f=new THREE.Group();f.position.set(x,y,z);f.rotation.y=ry||0;g.add(f);
  const d=deep||.16;box(w+.18,h+.18,d,col||0x2a2a32,0,0,-d/2-.02,f);
  for(const s of[-1,1]){box(.09,h+.18,d+.08,0x8a8a94,s*(w/2+.09),0,-d/2,f,{ns:true});box(w+.18,.09,d+.08,0x8a8a94,0,s*(h/2+.09),-d/2,f,{ns:true})}
  return f}
/* 흩날리는 조각: 세 방향으로 구르는 작은 3D 조각 */
function vxBit(g,w,h,d,col,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,z);m.castShadow=false;g.add(m);return m}
/* 🧍 군중·기자 같은 덤 인물이 가구 속에 끼지 않게, 놓으려는 자리 둘레에서 비어 있는 자리를 찾는다
 * (바탕 장면 가구와 소품을 사선으로 쏴서 본다: tools/scene_audit.js 의 '끼임' 검사와 같은 방식) */
const vxRay=new THREE.Raycaster();vxRay.layers.enableAll();const vxV=(x,y,z)=>new THREE.Vector3(x,y,z);
function vxFree(C,p0,offs,prop){
  const o=C.o,b=o.base,cx=b.cx||0,st=C.st;
  const roots=[o.root,b.root].filter(Boolean);roots.forEach(r=>r.updateMatrixWorld(true));
  const ms=[];roots.forEach(rt=>rt.traverse(m=>{if(m.isMesh&&m.visible&&!m.userData.fx&&!(m.material&&m.material.transparent&&m.material.opacity<.6)&&!(m.parent&&m.parent.userData&&m.parent.userData.carried))ms.push(m)}));
  const cast=(x,y,z,d,far)=>{vxRay.set(vxV(x,y,z),d);vxRay.far=far;const h=vxRay.intersectObjects(ms,false)[0];return h?h.distance:null};
  const others=[];(b.npcs||[]).forEach(n=>others.push({x:n.p.g.position.x-cx,z:n.p.g.position.z}));(C.taken||(C.taken=[])).forEach(q=>others.push(q));
  /* 바닥 높이: 위에서 내려 쏴 닿는 면. 둘레 네 곳이 같은 높이일 때만 '서 있을 수 있는 넓은 면'(무대 단 등)으로 본다 */
  const ground=(x,z)=>{const wx=cx+x;const c0=cast(wx,3,z,vxV(0,-1,0),3.4);if(c0==null)return null;const g0=3-c0;if(g0>.7)return null;
    for(const [dx,dz] of[[.35,0],[-.35,0],[0,.35],[0,-.35]]){const d=cast(wx+dx,3,z+dz,vxV(0,-1,0),3.4);if(d==null||Math.abs((3-d)-g0)>.04)return null}return g0};
  const ok=(x,z)=>{
    if(Math.hypot(x-st.x,z-st.z)<(prop?1.5:1.0))return null;
    for(const q of others)if(Math.hypot(x-q.x,z-q.z)<1.1)return null;
    const gy=ground(x,z);if(gy==null)return null;const wx=cx+x;
    for(const h of[.45,.85,1.25]){let n=0;for(let i=0;i<8;i++){const a=i*Math.PI/4;if(cast(wx,gy+h,z,vxV(Math.cos(a),0,Math.sin(a)),.45)!=null)n++}if(n>=1)return null}
    const dn=cast(wx,gy+1.3,z,vxV(0,-1,0),1.0);if(dn!=null&&1.3-dn>.25)return null;
    const up=cast(wx,gy+.2,z,vxV(0,1,0),2.0);if(up!=null)return null;
    return gy};
  let best=null;
  const okAll=(x,z)=>{const g=ok(x,z);if(g==null)return null;if(offs)for(const [dx,dz] of offs)if(ok(x+dx,z+dz)==null)return null;return g};
  {const g=okAll(p0.x,p0.z);if(g!=null)best={x:p0.x,z:p0.z,y:g};
  else out:for(let r=.5;r<=7;r+=.5)for(let i=0;i<20;i++){const a=i*Math.PI/10+r,x=p0.x+Math.cos(a)*r,z=p0.z+Math.sin(a)*r,g2=okAll(x,z);if(g2!=null){best={x,z,y:g2};break out}}}
  if(!best){C.o.vxMiss=(C.o.vxMiss||0)+1;if(prop)return null;best=p0}
  if(!prop)C.taken.push({x:best.x,z:best.z});return best}
/* 큰 소품(서류 탁자·상자 등)도 바탕 가구·인물과 겹치지 않는 자리에 첫 프레임에 만든다 */
const VX_PROPS={docs:[2.7,-.4,[[.7,0],[-.7,0],[0,.35],[0,-.35]]],food:[2.8,-.4,[[.8,0],[-.8,0],[0,.4],[0,-.4]]],desk:[0,-1.8,[[.9,0],[-.9,0],[0,.35],[0,-.35]]],crate:[3.6,2.2,[[.8,0],[0,.6]]],suitcase:[3.3,-.3,[[.7,0],[-.7,0]]],lamp:[-2.4,.8,[]],trophy:[3,-.2,[[.5,0],[-.5,0]]],gavelbox:[3.2,-.4,[[.5,0],[-.5,0]]],bed:[3.4,1.2,[[0,1.0],[0,-1.0]]],
 tape:[-3.4,-1.6,[[1.7,0],[3.4,0],[5.1,0],[6.8,0]]],stack:[-3.4,.2,[[-.7,.5],[-1.4,1.0]]],plant:[4.8,.8,[[-9.6,0]]]};   // [옆, 앞뒤, 같이 비어 있어야 할 다른 점들(옆,앞뒤)]
function vxLate(){for(const nm in VX_PROPS){const orig=VKITS[nm],[a,b,offs]=VX_PROPS[nm];if(!orig)continue;
  VKITS[nm]=C=>{(C.laters||(C.laters=[])).push(()=>{const p0=C.W(a,b),w=offs.map(([la,de])=>[C.r.x*la+C.f.x*de,C.r.z*la+C.f.z*de]),p=vxFree(C,p0,w,true);if(!p)return;const dx=p.x-p0.x,dz=p.z-p0.z,Cf=Object.create(C);Cf.W=(u,v)=>{const q=C.W(u,v);return {x:q.x+dx,z:q.z+dz}};orig(Cf)});C.o.vxHas=true}}}
/* 덤 인물은 일단 놓고, 바탕 장면이 다 만들어진 첫 화면 프레임에 빈자리로 옮긴다(처음 들어갈 땐 바탕 가구가 아직 없을 수 있다) */
function vxNpc(C,p0,yaw,opt){const person=addNpc(C.o,p0.x,p0.z,yaw,opt);C.o.vxHas=true;(C.pend||(C.pend=[])).push({person,p0});return person}
function vxSettle(C){const cx=C.o.base.cx||0;C.taken=[];for(const q of C.pend||[]){const b=vxFree(C,q.p0);q.person.g.position.set(cx+b.x,b.y!=null?b.y:0,b.z)}}
const VX_FX=new Set(['flash','press','rain','snow','fire','smoke','confetti','heart','star','money','dust','rays','sparkle','balloon','lantern','moon','sunrise']);   // 날리거나 떠다니는 장식(검사에서 가구로 치지 않는다)
const VKITS={
 docs:C=>{const p=C.W(2.7,-.4),g=C.g;box(1.7,.1,.9,0x8a6a45,p.x,.95,p.z,g);for(const dx of[-.7,.7])for(const dz of[-.35,.35])box(.08,.95,.08,0x5a4028,p.x+dx,.47,p.z+dz,g,{ns:true});for(let i=0;i<4;i++)box(.5,.05+i*.04,.4,0xf4f4f0,p.x-.55+i*.28,1.03,p.z+(i%2?.12:-.12),g,{ns:true});box(.6,.04,.4,0x333,p.x+.5,1.02,p.z,g,{ns:true});box(.55,.4,.04,0x222,p.x+.5,1.24,p.z+.2,g,{ns:true});glow(.5,.32,.02,0x7bdcff,p.x+.5,1.24,p.z+.17,g)},
 flash:C=>{const g=C.g,ms=[];for(let i=0;i<7;i++){const p=C.W(-4.5+i*1.5,4.6+(i%2)*1.2);const m=glow(.5,.5,.5,0xffffff,p.x,1.9+(i%3)*.4,p.z,g);m.visible=false;ms.push(m)}C.tick(T=>ms.forEach((m,i)=>m.visible=Math.sin(T*8+i*2.9)>.88))},
 crowd:C=>{for(let i=0;i<6;i++){const a=-4.2+i*1.7,p=C.W(a,3.4+(i%2)*1.1);vxNpc(C,p,C.faceCam-a*.06,{y:p.y,pose:i%3===0?'wave':'idle',age:20+((i*7)%30),male:i%2===0,outfit:vxOut(VX_COL[(i+C.seed)%8])})}},
 clap:C=>{for(let i=0;i<5;i++){const a=-3.6+i*1.8,p=C.W(a,3.2+(i%2)*1.0);vxNpc(C,p,C.faceCam-a*.06,{y:p.y,pose:'clap',age:24+i*4,male:i%2===1,outfit:vxOut(VX_COL[(i*3+C.seed)%8])})}},
 press:C=>{const g=C.g,ms=[];for(let i=0;i<5;i++){const a=-4+i*2,p=C.W(a,3.6+(i%2)*.9);vxNpc(C,p,C.faceCam-a*.06,{y:p.y,pose:'film',age:26+i*3,male:i%2===0,outfit:vxOut(VX_COL[(i+C.seed)%8])});const m=glow(.45,.45,.45,0xffffff,p.x,2.1,p.z-.4,g);m.visible=false;ms.push(m)}C.tick(T=>ms.forEach((m,i)=>m.visible=Math.sin(T*9+i*2.3)>.86))},
 chat:C=>{const a=C.W(-3.2,1.6),b=C.W(-2.2,1.7);vxNpc(C,a,Math.atan2(C.r.x,C.r.z),{y:a.y,pose:'idle',age:36,male:true,outfit:vxSuit(0x3a3e4a)});vxNpc(C,b,Math.atan2(-C.r.x,-C.r.z),{y:b.y,pose:'wave',age:32,male:false,outfit:vxSuit(0x6a4a5a,0xffd23f)})},
 boss:C=>{const p=C.W(-2.6,-1.2);vxNpc(C,p,Math.atan2(C.f.x,C.f.z),{y:p.y,pose:'idle',age:52,male:true,outfit:vxSuit(0x22262e,0x3a3a3a)})},
 team:C=>{for(let i=0;i<3;i++){const p=C.W(-3.6+i*1.3,2.4+i*.4);vxNpc(C,p,C.faceCam,{y:p.y,pose:i===1?'typing':'idle',age:27+i*4,male:i!==1,outfit:vxOut(VX_COL[(i*2+C.seed)%8])})}},
 mic:C=>{const g=C.g;for(const a of[-2.2,2.2]){const p=C.W(a,-.2);box(.05,1.5,.05,0x333,p.x,.75,p.z,g,{ns:true});box(.2,.14,.2,0x15151a,p.x,1.55,p.z,g,{ns:true});glow(.05,.05,.05,0xff3a3a,p.x,1.55,p.z+.1,g)}},
 rain:C=>{const g=C.g,ms=[];for(let i=0;i<70;i++){const p=C.W(C.rnd()*16-8,C.rnd()*14-5);const m=glow(.018,.55,.018,0xcfe2ff,p.x,C.rnd()*9,p.z,g);m.rotation.z=.14;m.material.transparent=true;m.material.opacity=.55;ms.push(m)}C.tick(T=>ms.forEach(m=>{m.position.y-=.34;m.position.x-=.045;if(m.position.y<0){m.position.y=9;m.position.x+=.4}}));C.tint(0x6a88c0,.5,3.2)},
 snow:C=>{const g=C.g,ms=[];for(let i=0;i<60;i++){const p=C.W(C.rnd()*16-8,C.rnd()*14-5);const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.06+C.rnd()*.04,0),new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x8a9ab0}));m.position.set(p.x,C.rnd()*8,p.z);g.add(m);ms.push(m)}C.tick(T=>ms.forEach((m,i)=>{m.rotation.x=T+i;m.position.y-=.05;m.position.x+=Math.sin(T+i)*.01;if(m.position.y<0)m.position.y=8}))},
 fire:C=>{const g=C.g,p=C.W(3.4,2.6),ms=[];for(let i=0;i<7;i++)ms.push(glow(.55-i*.04,.55,.55-i*.04,i%2?0xff8a1a:0xffd23f,p.x+(i%3-1)*.3,.3+i*.32,p.z+(i%2)*.2,g));const l=new THREE.PointLight(0xff7a2a,1.4,16);l.position.set(p.x,1.6,p.z);g.add(l);C.tick(T=>{ms.forEach((m,i)=>{m.position.y=.3+((T*1.6+i*.4)%2.4);m.scale.setScalar(1-((T*1.6+i*.4)%2.4)/3)});l.intensity=1.2+Math.sin(T*18)*.35})},
 smoke:C=>{const g=C.g,p=C.W(-3.4,3),ms=[];for(let i=0;i<8;i++)ms.push(glow(.8,.8,.8,0x5a5a62,p.x+(i%3-1)*.4,.5+i*.5,p.z,g));C.tick(T=>ms.forEach((m,i)=>{const k=(T*.5+i*.12)%1;m.position.y=.5+k*4;m.scale.setScalar(.6+k*1.4)}))},
 confetti:C=>{const g=C.g,ms=[];for(let i=0;i<55;i++){const p=C.W(C.rnd()*14-7,C.rnd()*12-4);ms.push(vxBit(g,.14,.1,.015,VX_COL[i%8],p.x,C.rnd()*8,p.z))}C.tick(T=>ms.forEach((m,i)=>{m.position.y-=.035+(i%4)*.012;m.position.x+=Math.sin(T*1.3+i)*.008;if(m.position.y<.3)m.position.y=8;m.rotation.set(T*2+i,T*1.5+i*.7,T+i)}))},
 spot:C=>{const g=C.g,p=C.W(0,0),l=new THREE.PointLight(0xfff4d8,1.6,12);l.position.set(p.x,6,p.z);g.add(l);const cone=new THREE.Mesh(new THREE.ConeGeometry(2.2,6,18,1,true),new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));cone.position.set(p.x,3.1,p.z);g.add(cone)},
 flag:C=>{const g=C.g,cs=[[0xcc3a3a,0xffffff],[0x3a8ae8,0xffffff]];[-1,1].forEach((s,i)=>{const p=C.W(s*5,3.2);box(.1,4.2,.1,0xdddddd,p.x,2.1,p.z,g,{ns:true});box(1.5,.95,.05,cs[i][0],p.x+s*-.8,3.7,p.z,g,{ns:true});box(1.5,.2,.06,cs[i][1],p.x+s*-.8,3.7,p.z+.01,g,{ns:true})})},
 board:C=>{const g=C.g,p=C.W(-3.6,1.2);box(.08,2,.08,0x666,p.x-1,1,p.z,g,{ns:true});box(.08,2,.08,0x666,p.x+1,1,p.z,g,{ns:true});canvasPlane(2.4,1.5,240,150,(c,w,h)=>{c.fillStyle='#f6f6f2';c.fillRect(0,0,w,h);c.strokeStyle='#2a5aaa';c.lineWidth=4;c.beginPath();c.moveTo(20,120);c.lineTo(70,80);c.lineTo(110,95);c.lineTo(170,40);c.lineTo(220,25);c.stroke();c.fillStyle='#c33';c.fillRect(30,20,60,8);c.fillRect(30,36,100,6)},g,p.x,2.1,p.z+.05,C.faceCamY);vxFrame(g,2.4,1.5,p.x,2.1,p.z+.05,C.faceCamY,0x6a6a72,.08)},
 screen:C=>{const g=C.g,p=C.W(0,4.6);canvasPlane(6,3,420,210,(c,w,h)=>{c.fillStyle='#07101f';c.fillRect(0,0,w,h);const gr=c.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#4a8aff');gr.addColorStop(1,'#ff4a9a');c.fillStyle=gr;for(let i=0;i<12;i++){const bh=20+i*9+Math.sin(i*1.7)*22;c.fillRect(24+i*32,h-30-bh,20,bh)}c.fillStyle='#8fe0ff';c.font='bold 24px sans-serif';c.fillText('▲ 128%',26,36)},g,p.x,4.2,p.z,C.faceCamY);vxFrame(g,6,3,p.x,4.2,p.z,C.faceCamY,0x15151a,.3)},
 server:C=>{const g=C.g,ms=[];for(let i=0;i<4;i++){const p=C.W(-5.2+i*1.15,4.4);box(1,2.6,.9,0x23262e,p.x,1.3,p.z,g);for(let k=0;k<6;k++)ms.push(glow(.12,.1,.04,[0x4aff8a,0xffd23f,0x4ab8ff][k%3],p.x-.3+(k%3)*.3,.7+Math.floor(k/3)*.8,p.z-.46,g))}C.tick(T=>ms.forEach((m,i)=>m.visible=Math.sin(T*5+i*1.9)>-.5))},
 phone:C=>{const g=C.g,p=C.W(-2.8,-.2);box(.4,.06,.7,0x15151a,p.x,.98,p.z,g,{ns:true});const m=glow(.3,.04,.55,0x7bdcff,p.x,1.02,p.z,g);C.tick(T=>{m.visible=Math.sin(T*10)>-.2;p.x})},
 lamp:C=>{const g=C.g,p=C.W(-2.4,.8);box(.4,.06,.4,0x3a3a42,p.x,.03,p.z,g,{ns:true});box(.05,1.7,.05,0x3a3a42,p.x,.9,p.z,g,{ns:true});glow(.5,.22,.5,0xffe8b0,p.x,1.8,p.z,g);const l=new THREE.PointLight(0xffd890,1.1,10);l.position.set(p.x,1.7,p.z);g.add(l)},
 books:C=>{const g=C.g,p=C.W(-5.6,3.4);box(2.6,3.2,.5,0x5a4028,p.x,1.6,p.z,g);for(let r=0;r<4;r++)for(let i=0;i<10;i++)box(.18,.55,.34,VX_COL[(i+r)%8],p.x-1.1+i*.24,.5+r*.75,p.z-.04,g,{ns:true})},
 crate:C=>{const g=C.g,p=C.W(3.6,2.2);box(1,1,1,0x9a7a4a,p.x,.5,p.z,g);box(.9,.9,.9,0xb08a55,p.x+1,.45,p.z+.2,g);box(.8,.8,.8,0x8a6a3a,p.x+.3,1.4,p.z,g)},
 heart:C=>{const g=C.g,ms=[];for(let i=0;i<14;i++){const p=C.W(C.rnd()*8-4,C.rnd()*6-1);ms.push(glow(.22,.22,.04,i%2?0xff6a9a:0xff9ab8,p.x,C.rnd()*5,p.z,g))}C.tick(T=>ms.forEach((m,i)=>{m.position.y+=.02+(i%3)*.006;m.position.x+=Math.sin(T*2+i)*.006;if(m.position.y>5.5)m.position.y=.4}))},
 star:C=>{const g=C.g,ms=[];for(let i=0;i<16;i++){const p=C.W(C.rnd()*10-5,C.rnd()*8-2);const m=new THREE.Mesh(new THREE.OctahedronGeometry(.15,0),new THREE.MeshLambertMaterial({color:0xffe36a,emissive:0xb88a1a}));m.position.set(p.x,1+C.rnd()*5,p.z);g.add(m);ms.push(m)}C.tick(T=>ms.forEach((m,i)=>{m.rotation.y=T*2+i;m.rotation.x=T*.8+i;m.scale.setScalar(.7+Math.abs(Math.sin(T*3+i))*.7)}))},
 alarm:C=>{const g=C.g,p=C.W(0,3),m=glow(.5,.4,.5,0xff2a2a,p.x,5.8,p.z,g),l=new THREE.PointLight(0xff2a2a,1.6,18);l.position.set(p.x,5,p.z);g.add(l);C.tick(T=>{const k=Math.sin(T*6)>0;l.intensity=k?2.2:.2;m.visible=k})},
 food:C=>{const g=C.g,p=C.W(2.8,-.4);box(2,.1,1.1,0xf2e8d0,p.x,.95,p.z,g);for(const dx of[-.8,.8])for(const dz of[-.4,.4])box(.08,.95,.08,0x8a6a45,p.x+dx,.47,p.z+dz,g,{ns:true});for(let i=0;i<5;i++)box(.3,.05,.3,[0xffffff,0xe8d0a0,0xcc5a3a][i%3],p.x-.7+i*.36,1.03,p.z+(i%2?.2:-.2),g,{ns:true});box(.12,.3,.12,0x7a1a2a,p.x,1.15,p.z,g,{ns:true})},
 tv:C=>{const g=C.g,p=C.W(-3.4,3.2);box(2.4,1.5,.15,0x15151a,p.x,1.8,p.z,g);const m=glow(2.2,1.3,.04,0x4a7aff,p.x,1.8,p.z-.1,g);C.tick(T=>setC(m,Math.sin(T*3)>0?0x4a7aff:0x6a8aff))},
 carpet:C=>{const g=C.g,p=C.W(0,-2.4);box(2.6,.04,8,0xaa1a2a,p.x,.02,p.z+3,g,{ns:true});for(const s of[-1,1])for(let i=0;i<3;i++){const q=C.W(s*1.5,-2+i*2.4);box(.08,1,.08,0xd8b050,q.x,.5,q.z,g,{ns:true})}},
 trophy:C=>{const g=C.g,p=C.W(3,-.2);box(1.2,.9,1,0xd8d0b8,p.x,.45,p.z,g);box(.28,.4,.28,0xffd23f,p.x,1.15,p.z,g);box(.5,.3,.5,0xffd23f,p.x,1.5,p.z,g);glow(.1,.1,.1,0xffffff,p.x+.2,1.6,p.z+.2,g)},
 money:C=>{const g=C.g,ms=[];for(let i=0;i<20;i++){const p=C.W(C.rnd()*8-4,C.rnd()*6-1);ms.push(vxBit(g,.4,.015,.2,0x5ac878,p.x,C.rnd()*5,p.z))}C.tick(T=>ms.forEach((m,i)=>{m.position.y-=.03;m.rotation.set(T*1.4+i,T+i,T*.6);if(m.position.y<.2)m.position.y=5.5}))},
 balloon:C=>{const g=C.g;for(let i=0;i<7;i++){const p=C.W(-4+i*1.3,3.6+(i%3)*.7);if(Math.hypot(p.x-C.st.x,p.z-C.st.z)<1.3)continue;box(.02,1.8,.02,0xcccccc,p.x,1.8,p.z,g,{ns:true});glow(.5,.62,.5,VX_COL[i%8],p.x,3,p.z,g)}},
 lantern:C=>{const g=C.g;for(let i=0;i<6;i++){const p=C.W(-5+i*2,2+(i%2)*1.5);box(.02,.8,.02,0x333,p.x,6.2,p.z,g,{ns:true});glow(.5,.65,.5,0xff9a3a,p.x,5.5,p.z,g)}},
 tape:C=>{const g=C.g;for(const s of[-1,1]){const p=C.W(s*3.4,-1.6);box(.08,1.2,.08,0x555,p.x,.6,p.z,g,{ns:true})}const a=C.W(-3.4,-1.6),b=C.W(3.4,-1.6);const tm=box(Math.hypot(b.x-a.x,b.z-a.z),.14,.05,0xffd23f,(a.x+b.x)/2,1,(a.z+b.z)/2,g,{ns:true});if(tm)tm.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x)},
 cone:C=>{const g=C.g;for(let i=0;i<4;i++){const p=C.W(-3.6+i*2.4,-1.4);meshIn(g,coneOf(.32,.8,10),0xff7a1a,p.x,.4,p.z,false);box(.5,.04,.5,0x222,p.x,.02,p.z,g,{ns:true})}},
 plant:C=>{const g=C.g;for(const a of[-4.8,4.8]){const p=C.W(a,.8);box(.7,.7,.7,0xb06a3a,p.x,.35,p.z,g);box(.9,1.1,.9,0x3f9a4a,p.x,1.2,p.z,g)}},
 clock:C=>{const g=C.g,p=C.W(3.4,4.6);canvasPlane(1.8,1.8,180,180,(c,w,h)=>{c.fillStyle='#f4f0e8';c.beginPath();c.arc(90,90,84,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=5;c.stroke();c.beginPath();c.moveTo(90,90);c.lineTo(90,34);c.moveTo(90,90);c.lineTo(126,100);c.stroke();c.fillStyle='#c33';c.fillRect(86,14,8,16)},g,p.x,4.2,p.z,C.faceCamY);vxFrame(g,1.8,1.8,p.x,4.2,p.z,C.faceCamY,0xd8d0c0,.16)},
 stack:C=>{const g=C.g;for(let i=0;i<3;i++){const p=C.W(-3.4-i*.7,.2+i*.5);for(let k=0;k<5+i*2;k++)box(.7,.08,.5,0xf4f4f0,p.x,.05+k*.09,p.z,g,{ns:true})}},
 dust:C=>{const g=C.g,ms=[];for(let i=0;i<30;i++){const p=C.W(C.rnd()*10-5,C.rnd()*8-2);ms.push(glow(.05,.05,.05,0xfff0c0,p.x,C.rnd()*5,p.z,g))}C.tick(T=>ms.forEach((m,i)=>{m.position.y+=Math.sin(T*.6+i)*.004;m.position.x+=Math.cos(T*.5+i)*.004}))},
 rays:C=>{const g=C.g;for(let i=0;i<3;i++){const p=C.W(-4+i*3.2,2.4);const m=new THREE.Mesh(new THREE.BoxGeometry(.9,9,.2),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.09,depthWrite:false}));m.position.set(p.x,4,p.z);m.rotation.z=.25;g.add(m)}},
 chatbub:C=>{const g=C.g,o=C.o,cx=o.base.cx,V=new THREE.Vector3(),mk=(t,d)=>{const b=balloon(t,g,0,2,0,{s:.85,tail:d});b.visible=false;return b},a=mk('…',-1),q=mk('?',1);
   let who;const at=(b,p,dy)=>{const h=p.getObjectByName('hd');if(h){h.getWorldPosition(V);b.position.set(V.x-cx,V.y+.62*p.scale.y,V.z)}else b.position.set(p.position.x-cx,p.position.y+dy,p.position.z);b.visible=true};
   C.tick((T,pose,me)=>{if(!me||!me.g)return;at(a,me.g,1.95);
     if(!who){let best=7;for(const n of[...(o.npcs||[]),...(o.base.npcs||[])]){if(!n.p.g.visible)continue;const d=n.p.g.position.distanceTo(me.g.position);if(d>.5&&d<best){best=d;who=n}}}
     if(who)at(q,who.p.g,1.95);else q.visible=false})},
 camera:C=>{const g=C.g,p=C.W(-3.2,2.4);for(let i=0;i<3;i++){const a=i*2.1;box(.05,1.5,.05,0x333,p.x+Math.cos(a)*.35,.75,p.z+Math.sin(a)*.35,g,{ns:true})}box(.5,.35,.35,0x15151a,p.x,1.65,p.z,g);glow(.2,.2,.1,0x9ad8ff,p.x,1.65,p.z+.2,g);const q=C.W(3.4,2.4);box(.06,2.4,.06,0x333,q.x,1.2,q.z,g,{ns:true});glow(.9,.5,.4,0xfff4d0,q.x,2.5,q.z,g)},
 bed:C=>{const g=C.g,p=C.W(3.4,1.2);box(1.1,.5,2.4,0xcfd8e0,p.x,.45,p.z,g);box(1,.2,2.2,0xffffff,p.x,.78,p.z,g,{ns:true});box(.8,.18,.5,0xf4f0e8,p.x,.95,p.z-.8,g,{ns:true});box(.04,1.4,.04,0x888,p.x+.7,1.2,p.z,g,{ns:true});glow(.12,.3,.12,0x7bdcff,p.x+.7,1.9,p.z,g)},
 desk:C=>{const g=C.g,p=C.W(0,-1.8);box(2.2,.12,.9,0x8a6a45,p.x,.9,p.z,g);box(.1,.9,.8,0x5a4028,p.x-1,.45,p.z,g);box(.1,.9,.8,0x5a4028,p.x+1,.45,p.z,g);box(.7,.04,.4,0x333,p.x,.98,p.z,g,{ns:true});box(.6,.4,.04,0x222,p.x,1.2,p.z+.22,g,{ns:true});glow(.5,.32,.02,0x7bdcff,p.x,1.2,p.z+.19,g)},
 gavelbox:C=>{const g=C.g,p=C.W(3.2,-.4);box(1.3,.9,.9,0x4a2e18,p.x,.45,p.z,g);box(.6,.1,.2,0x6a4224,p.x,1,p.z,g,{ns:true});box(.1,.4,.1,0x3a2010,p.x+.1,1.2,p.z,g,{ns:true})},
 moon:C=>{const g=C.g,p=C.W(-5,6);glow(1.6,1.6,.3,0xfff4d8,p.x,6.5,p.z,g)},
 sunrise:C=>{const g=C.g,p=C.W(4,7);glow(2.4,2.4,.3,0xffb84a,p.x,2.6,p.z,g);C.tint(0xffb870,.7,4)},
 sparkle:C=>{const g=C.g,ms=[];for(let i=0;i<24;i++){const p=C.W(C.rnd()*7-3.5,C.rnd()*5-1.5);ms.push(glow(.1,.1,.1,0xffffff,p.x,.8+C.rnd()*3.2,p.z,g))}C.tick(T=>ms.forEach((m,i)=>m.visible=Math.sin(T*4+i*1.7)>.2))},
 neon:C=>{const g=C.g,p=C.W(0,4.4),cs=[0xff3a9a,0x3ad8ff,0xb04aff];for(let i=0;i<3;i++)glow(5.4-i*1.2,.12,.1,cs[i],p.x,2.2+i*.7,p.z,g);const l=new THREE.PointLight(0xc04aff,1,12);l.position.set(p.x,3,p.z-1);g.add(l)},
 ship:C=>{const g=C.g,p=C.W(-4,6);box(4,.8,1.4,0x2a3e5a,p.x,.4,p.z,g);box(1.4,1.2,1.1,0xe8e8f0,p.x+.6,1.4,p.z,g);box(.1,2.4,.1,0x888,p.x-1,2,p.z,g,{ns:true})},
 suitcase:C=>{const g=C.g;for(let i=0;i<3;i++){const p=C.W(2.6+i*.7,-.3+(i%2)*.3);box(.6,.8-i*.08,.3,[0x3a4a6a,0x8a2a2a,0x2a6a4a][i],p.x,.4,p.z,g);box(.3,.05,.06,0xcccccc,p.x,.88,p.z,g,{ns:true})}},
 ticker:C=>{const g=C.g,p=C.W(0,4.5);canvasPlane(7,.6,700,60,(c,w,h)=>{c.fillStyle='#b01a1a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText('● 속보   BREAKING NEWS   ● 속보   BREAKING NEWS   ● 속보',16,42)},g,p.x,1.4,p.z,C.faceCamY);vxFrame(g,7,.6,p.x,1.4,p.z,C.faceCamY,0x15151a,.3)},
 empty:C=>{C.o.empty=true},
 night:C=>{C.o.mood='night'}
};
vxLate();
/* 가운데 위쪽에 걸리는 작은 안내 팻말(이벤트마다 다른 문구) */
/* 팻말 설명글: 짧은 이름표(EVS 의 팻말) → [제목, 장면 설명 한 줄]. 표에 없으면 이름표만 건다 */
const VX_DESC={
 "마지막 레이스":["마지막 레이스","마지막 출발선 앞, 숨을 고른다"],
 "새벽 훈련":["새벽 훈련","아무도 없는 새벽, 땀이 먼저 깬다"],
 "식단 관리":["식단 관리","치킨 냄새를 뒤로하고 닭가슴살"],
 "부상":["부상","뛰고 싶은데 몸이 말린다"],
 "스폰서":["스폰서","내 이름 옆에 로고가 붙을지도"],
 "인터뷰":["인터뷰","마이크 앞, 첫마디가 제일 어렵다"],
 "모교 특강":["모교 특강","그때 그 강당, 이번엔 단상 위"],
 "전지훈련":["전지훈련","캐리어 가득 각오를 싣고 떠난다"],
 "재대결":["재대결","그날의 패배를 갚을 차례"],
 "응원":["응원","내 이름을 부르는 소리가 들린다"],
 "개막식":["개막식","깃발을 들고 맨 앞에 선다"],
 "학업과 훈련":["학업과 훈련","한 손엔 책, 한 손엔 운동화"],
 "첫 전국대회":["첫 전국대회","전국에서 모인 얼굴들, 심장이 뛴다"],
 "선발전":["선발전","태극마크까지 딱 한 번"],
 "세계선수권":["세계선수권","세계의 벽이 눈앞에 있다"],
 "올림픽 결승":["올림픽 결승","4년을 걸고 서는 단 한 번의 무대"],
 "새벽 전화":["새벽 전화","잠든 도시에서 울리는 전화 한 통"],
 "이웃 할머니":["이웃 할머니","복도 끝, 짐 앞에서 한숨 쉬는 할머니"],
 "월세 인상":["월세 인상","문자 한 통에 통장이 먼저 떨린다"],
 "층간소음":["층간소음","새벽 두 시, 위층은 아직도 뛴다"],
 "꿈 vs 현실":["꿈 vs 현실","옥상 위로 해가 뜨고 고민도 뜬다"],
 "투표소":["투표소","작은 종이 한 장의 무게"],
 "소개팅":["소개팅","식어 가는 커피, 뜨거운 귀"],
 "그 사람의 연락":["그 사람의 연락","비 오는 밤, 화면에 뜬 낯익은 이름"],
 "마라톤":["마라톤","출발선에 서면 되돌릴 수 없다"],
 "병문안":["병문안","하얀 병실에 과일 바구니 하나"],
 "한강 치맥":["한강 치맥","강바람에 치킨, 오늘은 다 괜찮다"],
 "동창회":["동창회","다들 변했는데 웃음소리는 그대로"],
 "룸메이트":["룸메이트","냉장고 푸딩은 누가 먹었을까"],
 "키오스크":["키오스크","뒤에 선 줄이 자꾸 길어진다"],
 "주운 지갑":["주운 지갑","골목에 떨어진 지갑, 주위엔 아무도 없다"],
 "중고거래":["중고거래","역 앞 3번 출구, 시세보다 너무 싸다"],
 "로또 한 장":["로또 한 장","천 원어치 꿈을 지갑에 넣는다"],
 "투자자":["투자자","돈을 대는 사람의 표정이 굳었다"],
 "영화제 초청":["영화제 초청","봉투 속에서 나온 초청장"],
 "캐스팅":["캐스팅","이 얼굴일까, 저 얼굴일까"],
 "엑스트라":["엑스트라","이름 없는 배역에도 사연은 있다"],
 "촬영 첫날":["촬영 첫날","첫 슬레이트 소리가 울린다"],
 "우천 촬영":["우천 촬영","비는 내리고 해는 기다려 주지 않는다"],
 "영화제 본선":["영화제 본선","레드카펫 끝에 내 이름이 있다"],
 "투자 유치":["투자 유치","시나리오 한 권으로 설득해야 한다"],
 "편집실":["편집실","모니터 불빛만 남은 새벽"],
 "시리즈 제안":["시리즈 제안","이야기를 더 길게 해 볼 기회"],
 "관객과의 대화":["관객과의 대화","불이 켜지고 질문이 날아온다"],
 "거장":["거장","내 이름 앞에 붙기 시작한 두 글자"],
 "단편 영화":["단편 영화","짧지만 전부를 담은 한 편"],
 "장편 데뷔":["장편 데뷔","초록 배경 앞, 첫 장편의 막이 오른다"],
 "흥행 감독":["흥행 감독","숫자를 좇을까, 하고 싶은 걸 할까"],
 "영화제의 밤":["영화제의 밤","샴페인 거품처럼 들뜬 밤"],
 "첫 시안":["첫 시안","하얀 화면에 첫 선을 긋는다"],
 "마감 압박":["마감 압박","시계는 가고 시안은 그대로"],
 "브랜드 리뉴얼":["브랜드 리뉴얼","익숙한 얼굴을 새로 그린다"],
 "디렉터 제안":["디렉터 제안","이제는 그리는 사람에서 이끄는 사람"],
 "디자인 스튜디오 대":["디자인 스튜디오 대표","내 이름을 건 스튜디오가 열린다"],
 "색의 논쟁":["색의 논쟁","파랑이냐 남색이냐, 회의는 두 시간째"],
 "앱 첫 화면":["앱 첫 화면","첫 화면 하나에 모두가 달라붙었다"],
 "공모전":["공모전","마감 전날, 마지막 픽셀을 다듬는다"],
 "까다로운 의뢰인":["까다로운 의뢰인","“느낌은 좋은데 느낌이 아니에요”"],
 "TV 인터뷰":["TV 인터뷰","카메라가 켜지면 손끝부터 굳는다"],
 "학생 멘토링":["학생 멘토링","헤매던 내가 길을 알려 준다"],
 "독립 제안":["독립 제안","회사 밖에서 불어오는 바람"],
 "번아웃":["번아웃","켜 둔 모니터 앞, 손이 움직이지 않는다"],
 "클라이언트의 \"느낌":["클라이언트의 “느낌”","그 ‘느낌’을 찾아 열일곱 번째 수정"],
 "첫 전시":["첫 전시","빈 벽에 첫 작품을 건다"],
 "평단의 혹평":["평단의 혹평","짧은 평 한 줄이 오래 남는다"],
 "비엔날레 초청":["비엔날레 초청","세계가 모이는 전시장에서 온 편지"],
 "대표 작가의 길":["대표 작가의 길","오로라처럼 번지는 내 이름"],
 "미술관 설립":["미술관 설립","내 그림이 머물 집을 짓는다"],
 "빛을 기다리다":["빛을 기다리다","단 한 번의 빛을 위해 몇 시간째"],
 "작품이 안 팔린다":["작품이 안 팔린다","거리의 발길은 그냥 지나간다"],
 "큐레이터 제안":["큐레이터 제안","다른 작가를 빛낼 자리가 왔다"],
 "인물 사진":["인물 사진","셔터보다 먼저 마음이 열려야 한다"],
 "공모전 대상":["공모전 대상","내 이름이 가장 마지막에 불렸다"],
 "학생 지도":["학생 지도","서툰 손끝에서 옛날의 내가 보인다"],
 "해외 레지던시":["해외 레지던시","낯선 하늘 아래에서 그리는 몇 달"],
 "창작의 벽":["창작의 벽","흰 캔버스가 벽처럼 서 있다"],
 "첫 손님":["첫 손님","가위를 쥔 손이 살짝 떨린다"],
 "불만 손님":["불만 손님","거울 속 손님의 눈썹이 올라간다"],
 "웨딩 의뢰":["웨딩 의뢰","인생에서 가장 예쁜 날을 맡았다"],
 "내 샵 오픈":["내 샵 오픈","간판에 불이 켜지는 첫날"],
 "뷰티 브랜드 론칭":["뷰티 브랜드 론칭","내 손맛을 병에 담아 세상에"],
 "단골의 부탁":["단골의 부탁","늘 오던 분이 어렵게 말을 꺼낸다"],
 "눈물의 손님":["눈물의 손님","머리를 자르다 말고 눈물이 떨어진다"],
 "화보 촬영":["화보 촬영","조명 아래서 한 올까지 살아야 한다"],
 "임대료 인상":["임대료 인상","오른 월세 고지서가 거울 옆에 놓였다"],
 "신입 교육":["신입 교육","가위 잡는 법부터 다시 함께"],
 "대회 출전":["대회 출전","타이머가 돌고 가위가 춤춘다"],
 "SNS 후기":["SNS 후기","별점 하나에 하루가 오르내린다"],
 "손목 통증":["손목 통증","가위를 내려놓고 손목을 주무른다"]
};
function vxSign(C,text){
  if(!text)return;const d=VX_DESC[text],title=d?d[0]:text,desc=d?d[1]:'',p=C.W(0,3.2),w=Math.max(2.6,title.length*.42+.8,desc.length*.27+1),h=desc?1.35:.9;
  const m=canvasPlane(w,h,Math.round(w*90),Math.round(h*90),(c,cw,ch)=>{c.fillStyle='rgba(18,22,34,.88)';c.fillRect(2,2,cw-4,ch-4);c.strokeStyle='#ffd23f';c.lineWidth=4;c.strokeRect(5,5,cw-10,ch-10);c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=desc?'#ffd23f':'#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText(title,cw/2,desc?38:ch/2+2,cw-28);
    if(desc){c.fillStyle='#fff';c.font="24px 'Malgun Gothic',sans-serif";c.fillText(desc,cw/2,86,cw-28)}},C.g,p.x+C.r.x*-2.7,3.3,p.z+C.r.z*-2.7,C.faceCamY);m.scale.setScalar(.85);m.material.depthTest=false;m.renderOrder=1050;
    /* 두께 있는 걸개판: 살짝 비스듬히 걸고 위에서 줄로 매단다 */
    const sx=p.x+C.r.x*-2.7,sz=p.z+C.r.z*-2.7,tilt=.2,ry=C.faceCamY+tilt;m.rotation.y=ry;
    const f=vxFrame(C.g,w*.85,h*.85,sx,3.3,sz,ry,0x141826,.16);
    for(const s of[-1,1])box(.04,2.2,.04,0x8a8a94,s*(w*.85/2-.15),h*.85/2+1.1,-.08,f,{ns:true});
    f.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=1049;o.castShadow=false}})}
/* 변형 장면 만들기 */
function vxBuild(o){
  const b=o.base,g=o.root,sp=b.spots,st=(sp&&(sp.stand||sp.sit))||{x:0,z:0};
  const cdx=b.cam.look[0]-b.cam.pos[0],cdz=b.cam.look[2]-b.cam.pos[2],cl=Math.hypot(cdx,cdz)||1,f={x:cdx/cl,z:cdz/cl},r={x:-f.z,z:f.x};
  const seed=vxHash(o.key),rng=vxRng(seed),ticks=[];
  const C={o,g,f,r,seed:seed%8,rnd:rng,faceCam:Math.atan2(-f.x,-f.z),faceCamY:Math.atan2(-f.x,-f.z),
    st,W:(a,bb)=>({x:st.x+r.x*a+f.x*bb,z:st.z+r.z*a+f.z*bb}),tick:fn=>ticks.push(fn),
    tint:(col,k,h)=>{const l=new THREE.PointLight(col,k,16);l.position.set(st.x,h||3,st.z);g.add(l)}};
  g.position.x=b.cx;scene.add(g);o.npcs=[];o.empty=false;o.mood=null;
  for(const k of o.kits){const nm=k.split(':')[0],arg=k.split(':')[1],n0=g.children.length;try{if(nm==='tint')C.tint(parseInt(arg,16),1.1,3);else if(VKITS[nm])VKITS[nm](C)}catch(e){console.warn('kit',nm,e.message)}if(VX_FX.has(nm))for(let i=n0;i<g.children.length;i++)g.children[i].userData.fx=1}
  try{vxSign(C,o.sign)}catch(e){}
  o.tick=(T,pose,me)=>{if(C.laters){const L=C.laters;C.laters=null;L.forEach(f=>{try{f()}catch(e){console.warn('later',e.message)}});C.fr=0}if(C.o.vxHas){C.fr=(C.fr||0)+1;C.o.vxFr=C.fr;if(C.pend&&C.pend.length&&(C.fr===1||C.fr===30||C.fr===150))vxSettle(C)}if(b.tick)b.tick(T,pose,me);for(let i=0;i<ticks.length;i++)ticks[i](T,pose,me)};
  o.built=true;
}
function vxDispose(o){
  if(!o.built)return;if(typeof batchDrop==='function')batchDrop(o.root);scene.remove(o.root);o.root.traverse(m=>{if(m.isMesh&&m.geometry&&m.userData.vxg)m.geometry.dispose()});
  while(o.root.children.length)o.root.remove(o.root.children[0]);
  (o.npcs||[]).forEach(n=>scene.remove(n.p.g));o.npcs=[];o.built=false;o.tick=undefined;
}
function vxEnsure(o){
  if(!o||!o.vx)return;
  if(!o.built)vxBuild(o);
  const i=VX.lru.indexOf(o);if(i>=0)VX.lru.splice(i,1);VX.lru.push(o);
  while(VX.lru.length>VX.MAX){const old=VX.lru.shift();if(old!==o)vxDispose(old);else VX.lru.push(old)}
}
/* 게임 쪽 EVV 목록을 읽어 변형 장면을 등록한다(가볍게: 처음 들어갈 때까지 아무것도 만들지 않는다) */
/* ⚡ 바탕 장면이 나중에(화면이 뜬 뒤) 만들어질 수 있어서, 등록을 여러 번 불러도 되게 했다: 아직 바탕이 없으면 건너뛰고 다음에 다시 시도한다 */
const VX_DONE=new Set();
function vxRegister(){
  if(typeof EVV==='undefined')return;
  for(const v of EVV){
    if(VX_DONE.has(v.key))continue;const b=SCENES_RAW[v.base];if(!b)continue;VX_DONE.add(v.key);
    const o=Object.create(b);o.vx=true;o.key=v.key;o.base=b;o.baseKey=v.base;o.__fx=0;o.kits=v.kits;o.sign=v.sign;o.root=new THREE.Group();o.root.visible=false;o.npcs=[];o.built=false;o.tick=undefined;
    o.cam=vxCam(b.cam,b.spots,v.cam,v.base);if(v.env)o.env=v.env;
    SCENES[v.key]=o;
  }
}
vxRegister();
