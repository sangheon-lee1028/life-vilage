/* ===== 마을 (산책할 때만 쓰는 작은 동네) =====
 * 건물 앞면은 +z 방향. 건물의 기준점은 '앞면 가운데 바닥'이라 문 앞에 서기 쉽다. */
const SEASONS=[
  {n:'봄',grass:0x93bd74,top:0xffb7d0,top2:0xf59ac0,sky:0xbfe4ff,p:0xffc0d8,pn:260,sp:1.1,road:0xb9b4ad},
  {n:'여름',grass:0x6aa656,top:0x3fa84a,top2:0x2f8f3c,sky:0x8fd3ff,p:0xffffff,pn:0,sp:1,road:0xb4b0a8},
  {n:'가을',grass:0xac9862,top:0xe0762b,top2:0xc9531f,sky:0xd6e2ee,p:0xf08a2b,pn:200,sp:1.3,road:0xb3aea4},
  {n:'겨울',grass:0xf1f5f9,top:0xf4f8ff,top2:0xdfe8f4,sky:0xdfe7f1,p:0xffffff,pn:380,sp:.9,road:0xc8ccd2}
];
const grassMat=new THREE.MeshLambertMaterial({color:0x8fd16a}),roadMat=new THREE.MeshLambertMaterial({color:0xb9b4ad});
roadMat.map=styleTex('asphalt').clone();roadMat.map.needsUpdate=true;roadMat.map.repeat.set(12,3);
{const gt=new THREE.CanvasTexture(patternCanvas('grass',0xffffff));gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(26,26);grassMat.map=gt}   // 색은 계절이 바꾸고, 잎 무늬는 그대로
const topMat=new THREE.MeshLambertMaterial({color:0xffb7d0}),top2Mat=new THREE.MeshLambertMaterial({color:0xf59ac0});
const village=new THREE.Group();scene.add(village);
const VB=(w,h,d,c,x,y,z,p,o)=>box(w,h,d,c,x,y,z,p||village,o);

/* ---- 점토 느낌: 모서리를 둥글게 깎은 상자와 잎 덩어리 (마을 배경용) ----
 * 모서리 쪽에만 면을 촘촘히 두어, 벽처럼 큰 상자도 적은 면으로 둥글게 보인다. */
const CG={};
function clayGeo(w,h,d,r){
  const key=[w,h,d,r].join('_');if(CG[key])return CG[key];
  const k=r>.14?3:2,n=k*2+1,g=new THREE.BoxGeometry(w,h,d,n,n,n),p=g.attributes.position,nm=g.attributes.normal,v=new THREE.Vector3();
  const remap=(x,s)=>{const i=Math.round((x/s+.5)*n);return i<=k?-s/2+r*i/k:s/2-r*(n-i)/k};
  const hx=w/2-r,hy=h/2-r,hz=d/2-r;
  for(let i=0;i<p.count;i++){
    const x=remap(p.getX(i),w),y=remap(p.getY(i),h),z=remap(p.getZ(i),d);
    const ix=Math.max(-hx,Math.min(hx,x)),iy=Math.max(-hy,Math.min(hy,y)),iz=Math.max(-hz,Math.min(hz,z));
    v.set(x-ix,y-iy,z-iz);if(v.lengthSq()>1e-10){v.normalize();p.setXYZ(i,ix+v.x*r,iy+v.y*r,iz+v.z*r);nm.setXYZ(i,v.x,v.y,v.z)}else p.setXYZ(i,x,y,z)}
  return CG[key]=g;
}
function cbox(w,h,d,c,x,y,z,parent,opt){
  const r=Math.min(.17,Math.min(w,h,d)*.36);
  if(r<.035)return box(w,h,d,c,x,y,z,parent,opt);
  const m=new THREE.Mesh(clayGeo(w,h,d,r),typeof c==='number'?mat(c):c);m.position.set(x||0,y||0,z||0);
  if(!(opt&&opt.ns))m.castShadow=true;m.receiveShadow=true;if(parent)parent.add(m);return m;
}
function clayMesh(geom,c,x,y,z,parent){const m=new THREE.Mesh(geom,typeof c==='number'?mat(c):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
/* 공 여러 개를 한 덩어리로 합친 모양: 나무 잎 (나무마다 그리기 두 번이면 된다) */
function clumpGeo(list){
  const base=new THREE.IcosahedronGeometry(1,1),bp=base.attributes.position,bn=base.attributes.normal,bi=base.index?base.index.array:[...Array(bp.count).keys()],pos=[],nor=[],idx=[];
  list.forEach(([x,y,z,r],j)=>{for(let i=0;i<bp.count;i++){pos.push(x+bp.getX(i)*r,y+bp.getY(i)*r,z+bp.getZ(i)*r);nor.push(bn.getX(i),bn.getY(i),bn.getZ(i))}
    for(const q of bi)idx.push(q+j*bp.count)});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);return g;
}
const LEAVES=(()=>{let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647,a=[[0,2.95,0,1.05]],b=[[.15,3.75,.05,.55]];
  for(let i=0;i<110;i++){const t=R()*6.283,u=Math.acos(2*R()-1),k=.82+R()*.45,x=Math.sin(u)*Math.cos(t)*1.3*k,y=2.95+Math.cos(u)*1.2*k,z=Math.sin(u)*Math.sin(t)*1.3*k;(R()*1.6+(y-2.9)>.75?b:a).push([x,y,z,.16+R()*.17])}
  return [clumpGeo(a),clumpGeo(b)]})();
const trunkGeo=new THREE.CylinderGeometry(.24,.38,2.3,12);

/* 창문: 두툼한 창틀 · 유리 · 십자 창살 · 창턱 */
function villWin(g,x,y,w,h,pane){
  cbox(w+.24,h+.24,.18,0xf3e0bc,x,y,.03,g,{ns:true});box(w,h,.06,pane,x,y,.12,g,{ns:true});
  box(.09,h,.05,0xf3e0bc,x,y,.165,g,{ns:true});box(w,.09,.05,0xf3e0bc,x,y,.165,g,{ns:true});cbox(w+.4,.16,.32,0xf3e0bc,x,y-h/2-.18,.12,g,{ns:true})}
function tree(x,z,s){
  s=s||1;const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);village.add(g);
  clayMesh(trunkGeo,0x8a5a38,0,1.15,0,g);clayMesh(LEAVES[0],topMat,0,0,0,g);clayMesh(LEAVES[1],top2Mat,0,0,0,g);
  return g;
}
function lamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);village.add(g);
  clayMesh(new THREE.CylinderGeometry(.09,.15,3.3,10),0x4a3a46,0,1.65,0,g);cbox(1.1,.14,.16,0x4a3a46,0,3.2,0,g);
  for(const s of[-.5,.5]){glow(.3,.36,.3,0xffd98a,s,2.9,0,g);cbox(.44,.14,.44,0x4a3a46,s,3.14,0,g)}}
function bench(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;village.add(g);cbox(2,.16,.7,0x9a6438,0,.6,0,g);cbox(2,.5,.14,0x9a6438,0,.95,-.3,g);cbox(.16,.6,.6,0x4a3a42,-.8,.3,0,g);cbox(.16,.6,.6,0x4a3a42,.8,.3,0,g)}
/* 가게 차양: 둥근 줄무늬 */
function awning(g,y,w,a){const n=Math.round(w/.6),sw=w/n,cg=new THREE.CylinderGeometry(sw/2,sw/2,.95,12),sg=new THREE.SphereGeometry(sw/2,12,8);
  for(let i=0;i<n;i++){const c=i%2?a:0xfbeedb,x=-w/2+sw*(i+.5),m=clayMesh(cg,c,x,y,.42,g);m.rotation.x=Math.PI/2+.42;clayMesh(sg,c,x,y-.2,.85,g)}}

/* 건물: 기준점 = 앞면 가운데 바닥, 뒤쪽이 -z */
function building(o){
  const g=new THREE.Group();village.add(g);
  const w=o.w,h=o.h,d=o.d;
  const part=(w2,h2,d2,col,y2,kind)=>clayMesh(softGeo(w2,h2,d2,.14,kind),texMat(col,kind),0,y2,-d/2,g);
  part(w,h,d,o.wall,h/2,h<=7?'brick':'plaster');
  part(w+.7,.5,d+.7,o.roof,h+.25,'roof');
  if(o.roof2)part(w*.6,.9,d*.6,o.roof2,h+.95,'roof');
  const floors=Math.max(1,Math.round((h-.8)/2.6)),cols=Math.max(1,Math.floor((w-1.5)/2.6));
  for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){
    const x=(c-(cols-1)/2)*2.6;if(f===0&&Math.abs(x)<1.6&&!o.noDoor)continue;
    const y=1.6+f*2.6;villWin(g,x,y,1.2,1.2,o.win||0x9fd3f2);
  }
  if(!o.noDoor)cbox(1.6,2.4,.14,o.door||0x6a4a2a,0,1.2,.06,g);
  if(o.awn)awning(g,2.85,w*.86,o.awn);
  if(o.name)sign(o.name,o.sw||4,o.sh||1,o.signBg||'#3b2f5c',o.signFg||'#fff',g,0,o.sy||(h-.5),.07,0,{border:o.signBd});
  return g;
}

/* 집: 집안 형편에 따라 겉모습이 달라진다. 기준점 = 현관 앞 */
function houseExt(tier){
  const g=new THREE.Group();village.add(g);
  if(tier==='rich'){
    cbox(10,5.6,6.4,0xf7f2e8,0,2.8,-3.2,g);cbox(10.8,.6,7.2,0x3a3a48,0,5.9,-3.2,g);cbox(6,2.2,5,0x3a3a48,0,7.3,-3.6,g);cbox(5.5,1.8,.1,0x9fd3f2,0,7.3,-1.05,g,{ns:true});
    for(const s of[-1,1]){cbox(.6,4.6,.6,0xffffff,s*2.2,2.3,.4,g);cbox(3,2.2,.12,0x9fd3f2,s*3.6,3,.04,g,{ns:true})}
    cbox(3.2,.5,1.4,0xffffff,0,4.8,.5,g);cbox(1.8,2.8,.14,0x5a3a22,0,1.4,.06,g);cbox(.14,.14,.14,0xffd34d,.6,1.4,.16,g);
    sign('김',1.2,.6,'#caa75a','#3b2f5c',g,3.4,1.4,.1,0);
    for(const s of[-1,1])for(let i=0;i<5;i++)cbox(1.3,1,1.1,0x3f9a4a,s*(1.6+i*1.5),.5,2.6,g);   // 산울타리
    cbox(1.2,1.2,5,0xcaa75a,-6.2,.6,1,g);   // 대문 기둥 일부
    const car=new THREE.Group();car.position.set(7,0,3.2);g.add(car);cbox(4.2,.8,1.9,0xcc2f3f,0,.7,0,car);cbox(2.2,.7,1.7,0xcc2f3f,-.2,1.4,0,car);cbox(2,.5,1.74,0x9fd3f2,-.2,1.4,0,car,{ns:true});for(const x of[-1.4,1.4])for(const z of[-.95,.95])cbox(.7,.7,.3,0x222,x,.35,z,car);
  }else if(tier==='mid'){
    cbox(6.4,3.8,5,0xc4724a,0,1.9,-2.5,g);cbox(7,.5,5.6,0x7a3a2a,0,4.05,-2.5,g);cbox(5.4,1.2,4.4,0x7a3a2a,0,4.8,-2.6,g);cbox(.9,1.8,.9,0x9a5a3a,2,5.2,-3.5,g);
    cbox(1.4,2.3,.14,0x6a4a2a,0,1.15,.06,g);for(const s of[-1,1])villWin(g,s*2.1,2.1,1.5,1.3,0xffd58a);
    cbox(7.4,.8,.2,0xe8e2d0,0,.4,2.2,g);cbox(.5,1.2,.5,0x888,3.4,.6,2.2,g);   // 낮은 담장 · 우체통
    sign('박',1.1,.55,'#e8e2d0','#3b2f5c',g,-2.6,2.9,.1,0);
  }else{
    cbox(4.4,3,3.8,0x9c8f78,0,1.5,-1.9,g);
    cbox(5.2,.3,4.6,0x6f7b80,0,3.15,-1.9,g);g.children[g.children.length-1].rotation.z=.06;
    for(let i=0;i<8;i++)cbox(.1,.12,4.7,0x5d686c,-2.3+i*.65,3.3+i*.004,-1.9,g,{ns:true});
    cbox(1.3,2.1,.14,0x7a6a50,.3,1.05,.06,g);cbox(.8,.9,.1,0x8aa0b0,-1.6,1.9,.04,g,{ns:true});cbox(.1,1.2,.12,0xd8cfae,-1.6,1.9,.12,g,{ns:true});
    cbox(1.2,.9,.14,0x7d9a8f,1.7,2.2,.05,g);cbox(.9,.7,.14,0xb08a6a,1.2,1.0,.05,g);cbox(.7,1.1,.14,0xa07a5a,-1.4,.9,.05,g);   // 덧댄 판자
    const pipe=cbox(.3,1.8,.3,0x4a4a50,1.6,4.3,-2.4,g);pipe.rotation.z=.25;
    for(const [x,z,s] of[[-2.8,1.0,1],[-2.3,1.8,.8],[3.2,.9,.9]])cbox(.8*s,.9*s,.8*s,0x2a2a30,x,.45*s,z,g);   // 쓰레기 봉투
    cbox(1.8,.12,.5,0x7a3a2a,3.4,.9,1.6,g);cbox(.1,.8,.1,0x7a3a2a,2.6,.4,1.6,g);cbox(.1,.8,.1,0x7a3a2a,4.2,.4,1.6,g);   // 녹슨 자전거
    cbox(5.4,.08,1.8,0x9a9a90,0,.05,1.2,g,{ns:true});
  }
  return g;
}

const slots={};   // 문 앞 위치
const houses={};
const road={x0:-18,x1:18,z0:-13,z1:13,w:3};
function buildVillage(){
  VB(90,1,90,grassMat,0,-.5,0);
  const rb=(w,d,x,z)=>VB(w,.12,d,roadMat,x,.06,z,null,{ns:true});
  rb(39,road.w,0,road.z0);rb(39,road.w,0,road.z1);rb(road.w,26,road.x0,0);rb(road.w,26,road.x1,0);
  for(let i=-17;i<=17;i+=3){VB(1.2,.04,.16,0xffffff,i,.14,road.z0,null,{ns:true});VB(1.2,.04,.16,0xffffff,i,.14,road.z1,null,{ns:true})}
  for(const z of[-12,-6,0,6,12]){VB(.16,.04,1.2,0xffffff,road.x0,.14,z,null,{ns:true});VB(.16,.04,1.2,0xffffff,road.x1,.14,z,null,{ns:true})}

  const place=(g,x,z,ry)=>{g.position.set(x,0,z);g.rotation.y=ry||0;return g};
  // 북쪽 줄 (앞면이 남쪽을 봄)
  const school=building({w:15,h:6.4,d:9,wall:0xf0dfb4,roof:0x8a4a3a,name:'○○학교',sw:6,sh:1.2,sy:5.4,roof2:0xd9c08c,signBg:'#2a5fa8'});place(school,-8,-15);
  cbox(.3,5,.3,0x999,5.6,2.5,2.5,school);cbox(2,1.2,.05,0xffffff,6.6,4.4,2.5,school,{ns:true});box(2,.5,.05,0xcc2f3f,6.6,4.9,2.5,school,{ns:true});   // 깃발
  slots.school={x:-8,z:-13.6,face:0};
  const pc=building({w:9,h:5,d:7,wall:0x2a2a3c,roof:0x1a1a26,name:'PC방',sw:5,sh:1.3,sy:4,signBg:'#14141f',signFg:'#ff4fd8',signBd:'#4fd8ff',win:0x4fd8ff,awn:0x8a5ad0,door:0x3a3a5a});place(pc,9,-15);
  for(let i=0;i<3;i++)glow(.2,3,.1,i%2?0xff4fd8:0x4fd8ff,-3.6+i*3.6,2.4,.12,pc);
  slots.pcbang={x:9,z:-13.6,face:0};
  // 남쪽 줄 (앞면이 북쪽을 봄: 180도 회전)
  for(const t of['rich','mid','poor']){const h=houseExt(t);place(h,-10,15,Math.PI);houses[t]=h}
  slots.home={x:-10,z:13.6,face:Math.PI};
  const conv=building({w:7,h:4,d:6,wall:0xf4f4f0,roof:0x2f9a5a,name:'편의점',sw:4.6,sh:1.1,sy:3.4,signBg:'#2f9a5a',win:0xcfeeff,awn:0x2f9a5a});place(conv,3,15,Math.PI);
  const apt=building({w:8,h:12.8,d:7,wall:0xdadfe6,roof:0x8a93a3,name:'아파트',sw:4,sh:1,sy:11.7,noDoor:false});place(apt,14,15,Math.PI);
  // 공원 (도로 안쪽)
  VB(8,.12,5.6,0x5ab8ff,0,.08,0,null,{ns:true});VB(1.2,.06,1,0x3fa84a,1.4,.16,.5,null,{ns:true});VB(1,.06,.8,0x3fa84a,-2,.16,-.8,null,{ns:true});
  // 나무는 길 바깥쪽에만 (길 안쪽 공원에는 두지 않아서 따라가는 카메라를 가리지 않는다)
  for(const [x,z,s] of[[-21.5,-8,1.2],[-21.5,0,1],[-21.5,8,1.3],[21.5,-8,1.1],[21.5,0,1.2],[21.5,8,1],[-20,-20,1.2],[20,-21,1.3],[0,-24,1.1],[-22,20,1.2],[22,22,1],[-3,-12.5,.9]])tree(x,z,s);
  // 공원 꽃밭 (낮은 꽃)
  for(const [x,z,c] of[[-6,-2,0xff8fb8],[-5,-1.4,0xffe08a],[6,2.4,0xff8fb8],[5,1.6,0xc78cff],[-2.5,2,0xffe08a],[2.5,-2.4,0xff8fb8],[0,4,0xffe08a],[0,-4,0xc78cff]]){VB(.9,.1,.9,0x3fa84a,x,.1,z,null,{ns:true});VB(.3,.4,.3,c,x-.2,.3,z,null,{ns:true});VB(.3,.5,.3,c,x+.2,.35,z+.1,null,{ns:true})}
  for(const [x,z] of[[-15,10],[15,-10],[-15,-10],[15,10],[0,11.3],[0,-11.3],[-7,11.3],[7,-11.3]])lamp(x,z);
  bench(-3,-3.8,0);bench(3,3.8,Math.PI);bench(-8,0,Math.PI/2);bench(8,0,-Math.PI/2);
  for(let i=0,n=0;i<60&&n<12;i++){const a=rand(0,6.28),r=rand(28,42),x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<26&&Math.abs(z)<28)continue;tree(x,z,rand(1.1,1.8));n++}
  // 먼 산
  for(const [x,z,w,h] of[[-45,-35,26,14],[10,-50,40,18],[50,-30,28,12]]){const hg=new THREE.SphereGeometry(1,20,14);for(const [ww,hh,dd,col,dx,y] of[[w,h,w*.7,0x8fb8a0,0,-1],[w*.6,h*.62,w*.5,0xa8c9b4,4,h*.25]]){const m=clayMesh(hg,col,x+dx,y,z,village);m.scale.set(ww*.62,hh,dd*.62);m.castShadow=false}}
}
function showHouse(tier){for(const t in houses)houses[t].visible=(t===tier)}
function applySeasonVillage(si){
  const S=SEASONS[si];grassMat.color.setHex(S.grass);topMat.color.setHex(S.top);top2Mat.color.setHex(S.top2);roadMat.color.setHex(S.road);
}
/* 길 위 산책 경로 (도로 중심선을 따라 한 바퀴) */
const LOOP=[[-18,13],[18,13],[18,-13],[-18,-13]];
function loopPos(d){   // d: 0부터 이어지는 거리 → 위치와 방향
  let L=0;const segs=[];for(let i=0;i<4;i++){const a=LOOP[i],b=LOOP[(i+1)%4],len=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,len});L+=len}
  d=((d%L)+L)%L;for(const s of segs){if(d<=s.len){const t=d/s.len;return{x:lerp(s.a[0],s.b[0],t),z:lerp(s.a[1],s.b[1],t),yaw:Math.atan2(s.b[0]-s.a[0],s.b[1]-s.a[1])}}d-=s.len}
  return{x:LOOP[0][0],z:LOOP[0][1],yaw:0};
}
