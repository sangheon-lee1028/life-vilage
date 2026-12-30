/* ===== 휑한 바닥 꾸미기 =====
 * 아무것도 없이 한 색으로만 깔린 바닥에만 표식과 작은 물건을 놓는다. 이미 괜찮은 바닥은 건드리지 않는다.
 * FLOOR_BARE 에 적은 장면만 대상이고, 바닥이 그대로 보이는 자리에만 놓는다(위에서 광선을 쏴 확인). */
const FLOOR_BARE={};
([['deck','dnt_hospital_ship'],['grass','vet_wildrelease ar_rock_rubbing graduation vet_farmcall lighthouse_cliff festival_field vetn_sanctuary caravan_camp'],['road','ambulance_bay film_action live_van drive_in_cinema gang_turf orb_night_delivery'],['party','award_afterparty'],['sand','backlot_western nasa_engine_test field_camp vp_compound launch_pad'],['yard','prison_yard harbor aurora_field pharm_100th nurse_field orb_cold_dock vp_burn wr_drone mc_dock']]).forEach(([k,n])=>n.split(' ').forEach(s=>FLOOR_BARE[s]=k));
const FLOOR_TEX={};
function floorTex(kind){
  if(FLOOR_TEX[kind])return FLOOR_TEX[kind];
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let s=kind.length*131+kind.charCodeAt(0);const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const dot=(px,py,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(px,py,rx,ry,R()*3,0,7);x.fill()};
  const blob=col=>{for(let i=0;i<22;i++){const a=R()*6.28,r=R()*34;dot(64+Math.cos(a)*r,64+Math.sin(a)*r,10+R()*18,8+R()*14,col)}};
  const line=(col,w,pts)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.stroke()};
  if(kind==='dirt')blob('rgba(150,110,60,.16)');
  else if(kind==='lush')blob('rgba(40,110,40,.14)');
  else if(kind==='stain')blob('rgba(10,10,20,.1)');
  else if(kind==='puddle'){blob('rgba(120,170,220,.12)');dot(48,50,16,5,'rgba(255,255,255,.35)')}
  else if(kind==='crack'){let px=10,py=60;const p=[px,py];for(let i=0;i<8;i++){px+=12+R()*4;py+=(R()-.5)*34;p.push(px,py)}line('rgba(20,14,20,.5)',2.5,p);line('rgba(20,14,20,.4)',1.5,[p[6],p[7],p[6]+14,p[7]+30])}
  else if(kind==='manhole'){dot(64,64,58,58,'#4a4850');dot(64,64,48,48,'#6a6870');x.save();x.beginPath();x.arc(64,64,46,0,7);x.clip();for(let i=16;i<128;i+=16){line('#4a4850',5,[i,10,i,118])}x.restore()}
  else if(kind==='drain'){x.fillStyle='#55535c';x.fillRect(8,36,112,56);x.fillStyle='#1e1c24';for(let i=0;i<7;i++)x.fillRect(16+i*15,44,7,40)}
  else if(kind==='confetti'){for(let i=0;i<26;i++){x.save();x.translate(8+R()*112,8+R()*112);x.rotate(R()*3);x.fillStyle=['#ff6a8a','#ffd23f','#5ac8ff','#7ae07a','#c890ff'][i%5];x.fillRect(-5,-3,10,6);x.restore()}}
  else if(kind==='foot'){for(let i=0;i<4;i++){dot(28+i*24,i%2?78:50,9,6,'rgba(80,60,40,.22)')}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return FLOOR_TEX[kind]=t}
function dressFloor(root,O){
  const type=FLOOR_BARE[O&&O.key];if(!type||root.userData.floorDone)return;root.userData.floorDone=1;
  let seed=29;for(const ch of O.key)seed=(seed*31+ch.charCodeAt(0))%2147483646+1;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let i=0;i<4;i++)R();
  root.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),rc=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0),v=new THREE.Vector3();
  const solid=[];root.traverse(m=>{if(m.isMesh&&m.visible&&!m.userData.fx&&!m.isInstancedMesh)solid.push(m)});
  const hitAt=(x,z)=>{v.set(x,30,z).applyMatrix4(root.matrixWorld);rc.set(v,down);const h=rc.intersectObjects(solid,false)[0];return h?h.point.clone().applyMatrix4(inv).y:null};
  const L=O.cam&&O.cam.look||[0,0,0],P=O.cam&&O.cam.pos||[0,8,18],ang=Math.atan2(P[0]-L[0],P[2]-L[2]);
  const used=[];
  /* 카메라가 보는 곳 둘레에서, 바닥이 그대로 보이고 서로 겹치지 않는 자리를 고른다 */
  const spot=(rad,far)=>{for(let k=0;k<12;k++){const h=(far||17)*.75,t=R()*.55,x=L[0]+(P[0]-L[0])*t+(R()-.5)*2*h,z=L[2]+(P[2]-L[2])*t+(R()-.5)*2*h;
      if(used.some(u=>Math.hypot(u[0]-x,u[1]-z)<u[2]+rad))continue;
      const ys=[[0,0],[rad,0],[-rad,0],[0,rad],[0,-rad]].map(([i,j])=>hitAt(x+i,z+j));
      if(ys.some(y=>y===null||y>.12||y<-.4)||Math.max(...ys)-Math.min(...ys)>.03)continue;
      used.push([x,z,rad]);return [x,ys[0],z]}return null};
  const tag=m=>{m.userData.extra=1;m.userData.dressed=1;m.userData.fx=1;root.add(m);return m};
  const PG=new THREE.PlaneGeometry(1,1);PG.rotateX(-Math.PI/2);
  let lift=0;
  const decal=(kind,n,size,far,op)=>{const mt=new THREE.MeshLambertMaterial({map:floorTex(kind),transparent:true,depthWrite:false,opacity:op||1,polygonOffset:true,polygonOffsetFactor:-2});
    for(let i=0;i<n;i++){const s=size*(.75+R()*.6),p=spot(s*.35,far);if(!p)continue;const m=tag(new THREE.Mesh(PG,mt));m.position.set(p[0],p[1]+.012+(lift+=.0001),p[2]);m.scale.set(s,1,s);m.rotation.y=R()*6.28;m.receiveShadow=true}};
  const strip=(x,z,w,d,c,yaw)=>{const p=hitAt(x,z);if(p===null||p>.12)return;const m=tag(new THREE.Mesh(PG,mat(c)));m.position.set(x,p+.02,z);m.scale.set(w,1,d);m.rotation.y=yaw||0;m.receiveShadow=true};
  const bits=(geomk,cols,n,sc,far,clump)=>{for(let i=0;i<n;i++){const p=spot(.3,far);if(!p)continue;for(let k=0;k<(clump||1);k++){const m=tag(new THREE.Mesh(geomk,mat(cols[Math.floor(R()*cols.length)]))),s=sc*(.6+R()*.8);
        m.position.set(p[0]+(R()-.5)*.5*(clump?1:0),p[1]+s*.4,p[2]+(R()-.5)*.5*(clump?1:0));m.scale.set(s,s*.8,s);m.rotation.y=R()*6;m.castShadow=true}}};
  const pebble=new THREE.DodecahedronGeometry(1,0),blade=new THREE.ConeGeometry(.35,2.2,4),ball=new THREE.IcosahedronGeometry(1,0);
  /* 바닥이 보이는 토막만 잇는 선: 물건·단상 위로는 긋지 않는다 */
  const line=(x,z,dx,dz,len,c,w)=>{for(let d=0;d<len;d+=1){const px=x+dx*(d+.5),pz=z+dz*(d+.5),p=hitAt(px,pz);if(p===null||p>.05||p<-.4)continue;const m=tag(new THREE.Mesh(PG,mat(c)));m.position.set(px,p+.016,pz);m.scale.set(1.02,1,w);m.rotation.y=Math.atan2(-dz,dx);m.receiveShadow=true}};
  const cx=Math.cos(ang),sx=-Math.sin(ang),fx=Math.sin(ang),fz=Math.cos(ang);   /* 화면 가로 · 앞쪽 */
  if(type==='grass'){decal('dirt',4,3,12,.7);bits(blade,[0x4a8a34,0x66a84a,0x84c25c],90,.2,15,5);bits(ball,[0xffffff,0xffe25a,0xff9ab8,0xc8a0ff],45,.1,14,4);bits(pebble,[0xb8b4a8,0x9a968c],16,.22,14,2)}
  else if(type==='sand'){decal('foot',12,1.8,11);bits(pebble,[0xb89868,0x9a7a52,0xd0b488],34,.18,15,2);bits(blade,[0xb0a058,0x8a8a48],20,.16,15,6)}
  else if(type==='road'){decal('manhole',2,1.5,10);decal('drain',3,1.2,10);decal('crack',4,2.2,12,.6);if(O.key==='ambulance_bay')decal('puddle',4,2.2,11)
    if(O.key==='ambulance_bay'){for(let i=-4;i<=4;i++)line(L[0]+cx*i*3-fx*5.5,L[2]+sx*i*3-fz*5.5,fx,fz,4,0xd8d4c8,.14);line(L[0]-cx*12-fx*5.5,L[2]-sx*12-fz*5.5,cx,sx,24,0xd8d4c8,.14)}}
  else if(type==='deck'){for(let i=-12;i<=12;i++){const off=i*1.3;line(L[0]+fx*off-cx*16,L[2]+fz*off-sx*16,cx,sx,32,0xc4a478,.07)}decal('drain',3,1.2,11);bits(pebble,[0xc8a878,0xb09468],14,.11,12,2)}
  else if(type==='yard'){decal('crack',6,2.6,13,.7);decal('drain',3,1.2,11);bits(pebble,[0x6e6a74,0x827e88],30,.1,13,3);bits(blade,[0x7a8a4a,0x909a60],16,.14,14,5)}
  else if(type==='party'){decal('confetti',26,1.8,12)}
}
