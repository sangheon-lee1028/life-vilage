/* ===== 배경 꾸밈: 질감 · 살짝 둥근 모서리 · 바닥 그늘 =====
 * 장면을 처음 보여 줄 때 한 번 입힌다(dressScene). 사람은 건드리지 않는다.
 * 색은 장면이 정한 그대로 두고, 흰색에 가까운 무늬를 곱해 나뭇결 · 타일 · 벽 · 천처럼 보이게 한다. */
const STYLE_TEX={};
function styleTex(kind){
  if(STYLE_TEX[kind])return STYLE_TEX[kind];
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  let s=kind.length*977+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const gray=(v,a)=>`rgba(${v},${v},${v},${a==null?1:a})`;
  const specks=(n,lo,hi,a,r)=>{for(let i=0;i<n;i++){x.fillStyle=gray(R()<.5?lo:hi,a);x.fillRect(R()*256,R()*256,1+R()*r,1+R()*r)}};
  x.fillStyle=gray(244);x.fillRect(0,0,256,256);
  if(kind==='wood'||kind==='grain'){
    const n=kind==='wood'?6:1,h=256/n;
    for(let i=0;i<n;i++){x.fillStyle=gray(228+Math.floor(R()*27));x.fillRect(0,i*h,256,h);
      for(let k=0;k<26/n*2;k++){const y=i*h+R()*h,w=R()*4;x.strokeStyle=gray(150+Math.floor(R()*60),.3);x.lineWidth=.6+R()*1.4;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(70,y+w,180,y-w,256,y);x.stroke()}
      if(kind==='wood'){x.fillStyle=gray(120,.55);x.fillRect(0,i*h,256,2);x.fillRect((i*97)%256,i*h,2,h)}}
  }else if(kind==='tile'){
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=gray(236+Math.floor(R()*19));x.fillRect(i*64,j*64,64,64)}
    specks(900,200,255,.35,2);x.fillStyle=gray(170,.8);for(let i=0;i<=4;i++){x.fillRect(i*64-1,0,2,256);x.fillRect(0,i*64-1,256,2)}
  }else if(kind==='brick'){
    x.fillStyle=gray(190);x.fillRect(0,0,256,256);
    for(let r=0;r<8;r++)for(let i=-1;i<4;i++){x.fillStyle=gray(218+Math.floor(R()*37));x.fillRect(i*64+(r%2)*32+2,r*32+2,60,28)}
    specks(1200,170,255,.25,2);
  }else if(kind==='roof'){
    for(let r=0;r<8;r++){for(let i=-1;i<8;i++){x.fillStyle=gray(214+Math.floor(R()*40));x.beginPath();x.arc(i*32+(r%2)*16+16,r*32+16,17,0,Math.PI);x.fill();x.fillRect(i*32+(r%2)*16,r*32,31,18)}
      x.fillStyle=gray(110,.35);x.fillRect(0,r*32,256,3)}
  }else if(kind==='fabric'){
    for(let i=0;i<256;i+=4){x.fillStyle=gray(200,.16);x.fillRect(i,0,2,256);x.fillRect(0,i,256,2)}specks(2600,190,255,.3,2);
  }else if(kind==='asphalt'){
    x.fillStyle=gray(228);x.fillRect(0,0,256,256);specks(5200,150,255,.5,3);
  }else{   // 'plaster' · 'wall'
    for(let i=0;i<220;i++){x.fillStyle=gray(R()<.5?222:255,.16);x.beginPath();x.arc(R()*256,R()*256,3+R()*16,0,7);x.fill()}specks(1600,205,255,.25,2);
    if(kind==='wall'){const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,240,220,0)');g.addColorStop(.7,'rgba(70,45,60,0)');g.addColorStop(1,'rgba(70,45,60,.3)');
      x.fillStyle=g;x.fillRect(0,0,256,256)}   // 벽 아래쪽이 살짝 어둡다
  }
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return STYLE_TEX[kind]=t;
}
const TILE_M={wood:2.2,grain:1.4,tile:2,brick:1.6,roof:1.6,fabric:.8,asphalt:4,plaster:3,wall:3};
const texMats={};
const texMat=(hex,kind)=>texMats[hex+kind]||(texMats[hex+kind]=new THREE.MeshLambertMaterial({color:hex,map:styleTex(kind)}));
/* 모서리를 살짝 깎은 상자. kind 를 주면 무늬가 실제 크기에 맞게 반복되도록 uv 를 잡는다. */
const SG={};
function softGeo(w,h,d,r,kind){
  const key=[w,h,d,r,kind||''].join('_');if(SG[key])return SG[key];
  const k=r>0?(r>.12?2:1):0,n=k?k*2+1:1,g=new THREE.BoxGeometry(w,h,d,n,n,n),p=g.attributes.position,nm=g.attributes.normal,uv=g.attributes.uv,v=new THREE.Vector3();
  const remap=(x,s)=>{if(!k)return x;const i=Math.round((x/s+.5)*n);return i<=k?-s/2+r*i/k:s/2-r*(n-i)/k};
  const hx=w/2-r,hy=h/2-r,hz=d/2-r,T=kind?TILE_M[kind]:0;
  for(let i=0;i<p.count;i++){
    const fx=Math.abs(nm.getX(i))>.5,fy=Math.abs(nm.getY(i))>.5;
    const x=remap(p.getX(i),w),y=remap(p.getY(i),h),z=remap(p.getZ(i),d);
    if(k){const ix=Math.max(-hx,Math.min(hx,x)),iy=Math.max(-hy,Math.min(hy,y)),iz=Math.max(-hz,Math.min(hz,z));
      v.set(x-ix,y-iy,z-iz);if(v.lengthSq()>1e-10){v.normalize();p.setXYZ(i,ix+v.x*r,iy+v.y*r,iz+v.z*r);nm.setXYZ(i,v.x,v.y,v.z)}else p.setXYZ(i,x,y,z)}
    if(T){
      if(kind==='wall')uv.setXY(i,(fx?z:x)/T,y/h+.5);                       // 세로는 한 번만: 아래 그늘
      else if(kind==='grain'){const along=fy?(w>=d?x:z):(fx?z:x),across=fy?(w>=d?z:x):y;uv.setXY(i,along/T,across/T)}
      else uv.setXY(i,(fx?z:x)/T,(fy?z:y)/T);
    }
  }
  return SG[key]=g;
}
const hsl_={h:0,s:0,l:0};
function toneOf(c){c.getHSL(hsl_);const h=hsl_.h*360,s=hsl_.s,l=hsl_.l;
  return {wood:h>=14&&h<=44&&s>=.22&&s<=.85&&l>=.18&&l<=.72,green:h>70&&h<170&&s>.2,gray:s<.14,h,s,l}}
/* 바닥에 닿은 물건 밑의 옅은 그늘 */
const blobMat=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,63);
  g.addColorStop(0,'rgba(30,18,30,.42)');g.addColorStop(.6,'rgba(30,18,30,.2)');g.addColorStop(1,'rgba(30,18,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})})();
/* 창밖 풍경 그림. kind: 'town' 동네 · 'city' 높은 건물 · 'alley' 좁은 골목 */
function winView(kind){return(c,w,h)=>{
  let s=kind.length*131+w;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const g=c.createLinearGradient(0,0,0,h);
  if(kind==='alley'){g.addColorStop(0,'#aab4bc');g.addColorStop(1,'#c9c4ba')}else{g.addColorStop(0,'#6fb4ee');g.addColorStop(.7,'#cfeaff');g.addColorStop(1,'#fdf1dc')}
  c.fillStyle=g;c.fillRect(0,0,w,h);
  const cloud=(x,y,r)=>{c.fillStyle='rgba(255,255,255,.9)';for(const [dx,dy,k] of[[0,0,1],[r*.9,r*.15,.75],[-r*.9,r*.2,.65],[r*.2,-r*.45,.7]]){c.beginPath();c.arc(x+dx,y+dy,r*k,0,7);c.fill()}};
  if(kind==='alley'){
    c.fillStyle='#9a7664';c.fillRect(0,h*.3,w,h*.7);c.fillStyle='rgba(60,40,36,.35)';for(let y=h*.3;y<h;y+=14){c.fillRect(0,y,w,2);for(let x=((y/14)%2)*18;x<w;x+=36)c.fillRect(x,y,2,14)}
    c.strokeStyle='#3a3438';c.lineWidth=2;for(const y of[h*.12,h*.2]){c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(w/2,y+18,w,y-4);c.stroke()}
    c.fillStyle='#4a4650';c.fillRect(w*.62,h*.45,w*.22,h*.24);c.fillStyle='#e8d890';c.fillRect(w*.65,h*.48,w*.16,h*.18);
    return;
  }
  cloud(w*.22,h*.2,h*.08);cloud(w*.7,h*.13,h*.065);
  const n=kind==='city'?9:6;
  for(let i=0;i<n;i++){const bw=w/n*1.05,x=i*w/n,bh=h*(kind==='city'?.28+R()*.38:.16+R()*.18),y=h*.82-bh;
    c.fillStyle=(kind==='city'?['#7f93b8','#98a8c8','#6f7fa6']:['#f0d8b8','#d8a890','#b8c8d8','#e8c890'])[Math.floor(R()*(kind==='city'?3:4))];c.fillRect(x,y,bw,h-y);
    if(kind==='town'){c.fillStyle=['#b85a48','#6a7ea8','#8a6a5a'][i%3];c.beginPath();c.moveTo(x-4,y);c.lineTo(x+bw/2,y-h*.09);c.lineTo(x+bw+4,y);c.fill()}
    c.fillStyle='rgba(255,252,220,.8)';for(let yy=y+8;yy<h*.8;yy+=18)for(let xx=x+6;xx<x+bw-10;xx+=16)if(R()>.3)c.fillRect(xx,yy,8,9)}
  for(let i=0;i<16;i++){const x=R()*w,r=h*(.06+R()*.06);c.fillStyle=['#4f9a58','#6ab45e','#3f8a52','#86c466'][i%4];c.beginPath();c.arc(x,h*.86+R()*h*.06,r,0,7);c.arc(x+r*.7,h*.9,r*.8,0,7);c.fill()}
  c.fillStyle='#5fa055';c.fillRect(0,h*.92,w,h*.08);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=w*.05;c.beginPath();c.moveTo(w*.1,h);c.lineTo(w*.42,0);c.stroke();   // 유리 반사
}}
/* 바닥에 비친 햇빛 */
const sunTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');
  for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,.07)';c.fillRect(i,i,128-i*2,128-i*2)}
  c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,.6)';c.fillRect(60,0,8,128);return new THREE.CanvasTexture(cv)})();
const sunMat=new THREE.MeshBasicMaterial({map:sunTex,color:0xffc880,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false});
function sunPatch(root,pts,y){   // pts: 바닥 네 모서리 [x,z]
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flatMap(([x,z])=>[x,y||.05,z]),3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();
  const m=new THREE.Mesh(g,sunMat);m.renderOrder=2;root.add(m);
}
/* 창밖 풍경 판: 크기 · 종류가 같으면 그림을 함께 쓴다 */
const VIEW_MAT={};
function viewPlane(kind,w,h){
  const k=kind+w.toFixed(2)+'_'+h.toFixed(2);
  if(!VIEW_MAT[k]){const c=document.createElement('canvas');c.width=Math.min(512,Math.round(w*110));c.height=Math.min(384,Math.round(h*110));winView(kind)(c.getContext('2d'),c.width,c.height);
    VIEW_MAT[k]=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),VIEW_MAT[k]);m.userData.extra=1;return m;
}
const GLASS={0x9fd3f2:'town',0xbfe4ff:'town',0xbfe8ff:'town',0x8ec9ee:'city'};
/* 방 장면: 벽을 찾아 창에는 바깥 풍경과 햇빛을, 벽 아래에는 판넬을 두른다 */
function dressRoom(root,walls,glass,floorBox){
  const cx=floorBox?floorBox.x:0,cz=floorBox?floorBox.z:0;
  let hasPanel=false;root.traverse(o=>{if(o.userData.panel)hasPanel=true});
  for(const g of glass){
    const back=g.D<=g.W,along=back?g.W:g.D;
    const wl=walls.find(w=>w.back===back&&Math.abs((back?w.z:w.x)-(back?g.z:g.x))<.6&&Math.abs((back?g.x-w.x:g.z-w.z))<w.len/2);
    if(!wl)continue;
    const dir=Math.sign((back?cz-wl.z:cx-wl.x))||1,off=(back?g.D:g.W)/2+.012;
    const v=viewPlane(g.kind,along,g.H);v.position.set(g.x+(back?0:dir*off),g.y,g.z+(back?dir*off:0));v.rotation.y=back?(dir>0?0:Math.PI):dir*Math.PI/2;root.add(v);
    if(floorBox&&g.y-g.H/2>.8){
      const a=(back?wl.z:wl.x)+dir*.35,b=a+dir*2.4,u=back?g.x:g.z,half=Math.min(1.4,along*.45);
      const pts=back?[[u-half,a],[u+half,a],[u+half-.9,b],[u-half-.9,b]]:[[a,u+half],[a,u-half],[b,u-half+.9],[b,u+half+.9]];
      sunPatch(root,pts,floorBox.top+.047);
    }
  }
  if(hasPanel)return;
  const col=new THREE.Color();
  for(const w of walls){
    w.color.getHSL(hsl_);if(hsl_.l<.34||w.len<5)continue;   // 어두운 가게 · 작은 칸막이는 그대로
    const dir=Math.sign((w.back?cz-w.z:cx-w.x))||1,face=(w.back?w.z:w.x)+dir*w.thick/2;
    const base=col.copy(w.color).multiplyScalar(.78).getHex(),cap=col.copy(w.color).lerp(new THREE.Color(0xffffff),.45).getHex();
    const part=(len,h,d,c,u,y,out)=>{const m=new THREE.Mesh(softGeo(w.back?len:d,h,w.back?d:len,Math.min(.03,d*.3),null),mat(c));
      m.position.set(w.back?w.x+u:face+dir*out,y,w.back?face+dir*out:w.z+u);m.userData.dressed=1;m.userData.extra=1;m.receiveShadow=true;root.add(m)};
    const L=w.len-.1,H=1.05,y0=floorBox?floorBox.top:0;
    part(L,H,.05,base,0,y0+H/2,.025);part(L,.09,.1,cap,0,y0+H+.045,.05);
    const n=Math.max(1,Math.round(L/1.4));for(let i=1;i<n;i++)part(.045,H-.26,.02,cap,-L/2+i*L/n,y0+H/2+.04,.058);
  }
}
/* 바깥 장면: 풀밭에는 풀포기 · 들꽃 · 덤불 · 먼 나무, 흙바닥에는 잔돌. 물건 · 길 · 사람 자리는 피한다. */
const OUT_GEO={};
function outGeo(k){
  if(OUT_GEO[k])return OUT_GEO[k];
  if(k==='tuft'){const pos=[],nor=[],idx=[];for(let i=0;i<5;i++){const a=i*1.26,r=i?.09:0,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.2+(i%3)*.06,w=.035,b=pos.length/3;
      pos.push(x-w,0,z, x+w,0,z, x+Math.cos(a)*.07,h,z+Math.sin(a)*.07, x,0,z-w, x,0,z+w);
      for(let j=0;j<5;j++)nor.push(0,1,0);idx.push(b,b+1,b+2, b+1,b,b+2, b+3,b+4,b+2, b+4,b+3,b+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);return OUT_GEO[k]=g}
  if(k==='flower')return OUT_GEO[k]=new THREE.IcosahedronGeometry(.07,0);
  if(k==='pebble')return OUT_GEO[k]=new THREE.DodecahedronGeometry(.1,0);
  if(k==='bush')return OUT_GEO[k]=clumpGeo([[0,.3,0,.42],[.34,.22,.1,.3],[-.32,.24,-.06,.32],[.05,.5,-.05,.28],[-.1,.18,.3,.26]]);
  if(k==='crown'){let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647,a=[[0,2.5,0,.95]];for(let i=0;i<46;i++){const t=R()*6.283,u=Math.acos(2*R()-1),m=.8+R()*.4;a.push([Math.sin(u)*Math.cos(t)*1.05*m,2.5+Math.cos(u)*1.05*m,Math.sin(u)*Math.sin(t)*1.05*m,.22+R()*.2])}return OUT_GEO[k]=clumpGeo(a)}
  return OUT_GEO[k]=new THREE.CylinderGeometry(.16,.26,1.9,8);
}
function dressOutdoor(root,o,inv){
  const box=new THREE.Box3(),ms=[];
  const walk=m=>{if(m.userData.person||!m.visible&&m!==root)return;for(const c of m.children)walk(c);
    if(!m.isMesh||m.isInstancedMesh||!m.geometry||!m.material||m.userData.extra)return;
    if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
    const b=m.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));ms.push({m,b})};
  walk(root);
  let gr=null,area=0;
  for(const e of ms){const b=e.b,w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(b.max.y-b.min.y<=1.2&&b.max.y<=.3&&w>=14&&d>=14&&e.m.material.color){const a=w*d;
      if(!gr||b.max.y>gr.b.max.y+.02||(b.max.y>gr.b.max.y-.02&&a>area)){gr=e;area=a}}}
  if(!gr)return;
  const gm=gr.m.material,tint=gm.userData.tint!=null?new THREE.Color(gm.userData.tint):gm.color,hs={h:0,s:0,l:0};tint.getHSL(hs);
  const hue=hs.h*360,green=hue>65&&hue<165&&hs.s>.22&&hs.l>.18&&hs.l<.75,soil=hue>=18&&hue<=50&&hs.s>.2&&hs.l>.3&&hs.l<.75;
  if(!green&&!soil)return;
  const top=gr.b.max.y,look=o&&o.cam?o.cam.look:[0,0,0],cam=o&&o.cam?o.cam.pos:[20,14,20];
  const x0=Math.max(gr.b.min.x+.6,look[0]-24),x1=Math.min(gr.b.max.x-.6,look[0]+24),z0=Math.max(gr.b.min.z+.6,look[2]-22),z1=Math.min(gr.b.max.z-.6,look[2]+16);
  if(x1-x0<6||z1-z0<6)return;
  const CS=.5,nx=Math.ceil((x1-x0)/CS),nz=Math.ceil((z1-z0)/CS),used=new Uint8Array(nx*nz);
  const mark=(ax,az,bx,bz)=>{for(let i=Math.max(0,Math.floor((ax-x0)/CS));i<=Math.min(nx-1,Math.floor((bx-x0)/CS));i++)for(let j=Math.max(0,Math.floor((az-z0)/CS));j<=Math.min(nz-1,Math.floor((bz-z0)/CS));j++)used[i*nz+j]=1};
  for(const e of ms){if(e===gr||e.b.max.y<top-.02||e.b.min.y>top+3.5)continue;mark(e.b.min.x-.1,e.b.min.z-.1,e.b.max.x+.1,e.b.max.z+.1)}
  const cx=o&&o.cx||0;
  if(o&&o.spots)for(const k in o.spots){const sp=o.spots[k];if(sp&&sp.x!=null)mark(sp.x-1.4,sp.z-1.4,sp.x+1.4,sp.z+1.4)}
  if(o&&o.npcs)for(const n of o.npcs){const q=n.p.g.position;mark(q.x-cx-.9,q.z-.9,q.x-cx+.9,q.z+.9)}
  const paths=[];if(o){if(o.path)paths.push(o.path);if(typeof WALKERS2!=='undefined')for(const w of WALKERS2)if(w.o===o&&w.path)paths.push(w.path)}
  for(const pa of paths)for(let i=0;i<pa.length;i++){const a=pa[i],b=pa[(i+1)%pa.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.4)+1;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;mark(x-1,z-1,x+1,z+1)}}
  let seed=12345;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const free=(x,z,r)=>{if(x-r<x0||x+r>x1||z-r<z0||z+r>z1)return false;for(let i=Math.floor((x-r-x0)/CS);i<=Math.floor((x+r-x0)/CS);i++)for(let j=Math.floor((z-r-z0)/CS);j<=Math.floor((z+r-z0)/CS);j++)if(used[i*nz+j])return false;return true};
  const pick=(n,r,extra,take)=>{const out=[];for(let t=0;t<n*8&&out.length<n;t++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0);if(!free(x,z,r)||(extra&&!extra(x,z)))continue;out.push([x,z]);if(take)mark(x-r,z-r,x+r,z+r)}return out};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),SC=new THREE.Vector3(),C=new THREE.Color();
  const inst=(geo,pts,mtl,y,s0,s1,cols)=>{if(!pts.length)return null;const im=new THREE.InstancedMesh(geo,mtl,pts.length);
    pts.forEach(([x,z],i)=>{const s=s0+R()*(s1-s0);E.set(0,R()*6.28,0);im.setMatrixAt(i,M.compose(V.set(x,top+y*s,z),Q.setFromEuler(E),SC.set(s,s,s)));if(cols)im.setColorAt(i,C.setHex(cols[Math.floor(R()*cols.length)]))});
    im.frustumCulled=false;im.receiveShadow=true;im.userData.extra=1;im.userData.dressed=1;root.add(im);return im};
  const follow=(mesh,mtl,k)=>{if(mesh)mesh.onBeforeRender=()=>mtl.color.copy(gm.userData.tint!=null?tint:gm.color).multiplyScalar(k)};
  const dense=Math.min(1,(x1-x0)*(z1-z0)/1600);
  if(soil){const pm=new THREE.MeshLambertMaterial({color:tint});follow(inst(outGeo('pebble'),pick(Math.round(150*dense),.15),pm,.03,.4,1.1),pm,.82);return}
  const tm=new THREE.MeshLambertMaterial({color:tint,side:THREE.DoubleSide});follow(inst(outGeo('tuft'),pick(Math.round(520*dense),.15),tm,0,.7,1.4),tm,1.12);
  if(/sport|soccer|baseball|tennis|golf|stadium|rink|armyfield|drill|racetrack|field/.test(S.scene))return;
  const white=new THREE.MeshLambertMaterial({color:0xffffff}),fl=[];
  for(const c of pick(Math.round(26*dense),.4))for(let i=0;i<6;i++)fl.push([c[0]+R()*.8-.4,c[1]+R()*.8-.4]);
  inst(outGeo('flower'),fl,white,.13,.7,1.2,[0xfff6e0,0xffd85a,0xff9ab8,0xc8a8ff]);
  if(!o)return;   // 마을에는 이미 나무가 있다
  const fx=look[0]-cam[0],fz=look[2]-cam[2],fl2=Math.hypot(fx,fz)||1,far=(x,z)=>((x-look[0])*fx+(z-look[2])*fz)/fl2>7;
  const trees=pick(Math.round(14*dense)+3,1.5,far,true);
  const bark=new THREE.MeshLambertMaterial({color:0x7a5232}),crown=new THREE.MeshLambertMaterial({color:tint}),bm=new THREE.MeshLambertMaterial({color:tint});
  const tr=inst(outGeo('trunk'),trees,bark,.95,1,1),cr=trees.length?new THREE.InstancedMesh(outGeo('crown'),crown,trees.length):null;
  if(cr){const tmp=new THREE.Matrix4();for(let i=0;i<trees.length;i++){tr.getMatrixAt(i,tmp);const k=.85+R()*.4;E.set(0,R()*6.28,0);cr.setMatrixAt(i,M.compose(V.set(trees[i][0],top+1.9-1.6*k,trees[i][1]),Q.setFromEuler(E),SC.set(k,k,k)))}
    cr.frustumCulled=false;cr.castShadow=true;cr.userData.extra=1;cr.userData.dressed=1;root.add(cr);follow(cr,crown,.72);tr.castShadow=true}
  follow(inst(outGeo('bush'),pick(Math.round(22*dense),.8,(x,z)=>((x-look[0])*fx+(z-look[2])*fz)/fl2>2,true),bm,-.05,.6,1.1),bm,.82);
}
/* 어두운 장면: 빛나는 물건(네온 · 모니터 · 전등)마다 번짐 빛과 바닥의 빛 웅덩이를 달아 준다. 물건에 붙이므로 움직여도 함께 간다. */
const haloTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.25,'rgba(255,255,255,.42)');g.addColorStop(.6,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const HALO_M={};
const haloMat=(hex,k,op,sprite)=>{const id=hex+'_'+k;return HALO_M[id]||(HALO_M[id]=sprite?new THREE.SpriteMaterial({map:haloTex,color:hex,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false}):
  new THREE.MeshBasicMaterial({map:haloTex,color:hex,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false}))};
const POOL_G=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
function dressGlow(root,O,inv,floorTop){
  const bgl=O&&O.bg!=null?((O.bg>>16&255)*.3+(O.bg>>8&255)*.59+(O.bg&255)*.11)/255:1;
  if(!(O&&((O.env&&O.env.hemi<.62)||bgl<.4)))return;
  const mx=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),list=[];
  root.traverse(m=>{
    if(!m.isMesh||!m.visible||m.userData.extra||m.userData.person||!m.geometry||m.geometry.type!=='BoxGeometry'||!m.material||!m.material.isMeshBasicMaterial||m.material.map||m.material.transparent)return;
    const c=m.material.color,lum=c.r*.3+c.g*.59+c.b*.11;if(lum<.5)return;
    mx.multiplyMatrices(inv,m.matrixWorld);mx.decompose(p,q,sc);
    const P=m.geometry.parameters,d=[P.width*sc.x,P.height*sc.y,P.depth*sc.z].sort((a,b)=>b-a);
    if(d[0]<.25||d[0]>7||d[1]>3.5)return;
    list.push({m,c,w:d[0]*Math.max(d[1],.3)*lum,big:d[0],y:p.y,q:Math.abs(q.x)+Math.abs(q.y)+Math.abs(q.z)<.01})});
  list.sort((a,b)=>b.w-a.w);
  for(const e of list.slice(0,22)){
    const hex=e.c.getHex(),size=Math.min(5.5,Math.max(1.4,e.big*1.7+.9));
    const sp=new THREE.Sprite(haloMat(hex,'s',.55,true));sp.scale.set(size,size,1);sp.userData.extra=1;sp.userData.dressed=1;e.m.add(sp);
    if(e.q&&e.y>1&&floorTop!=null&&e.big<4){const pool=new THREE.Mesh(POOL_G,haloMat(hex,'p',.3,false));pool.scale.set(size*1.5,1,size*1.5);pool.position.set(0,-(e.y-floorTop)+.056,0);pool.renderOrder=2;pool.userData.extra=1;pool.userData.dressed=1;e.m.add(pool)}
  }
}
function dressScene(root,O){
  if(!root||root.userData.dressed)return;root.userData.dressed=1;
  try{
    root.updateMatrixWorld(true);
    const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),mx=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),blobs=[];
    /* 벽이 있어야 실내. 바깥의 누런 바닥은 흙이라 마루를 깔지 않는다 */
    const walls=[],glass=[];let floorBox=null;
    root.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry||o.geometry.type!=='BoxGeometry'||!o.material||!o.material.color)return;
      mx.multiplyMatrices(inv,o.matrixWorld);mx.decompose(p,q,sc);if(Math.abs(q.x)+Math.abs(q.y)+Math.abs(q.z)>.01)return;
      const P=o.geometry.parameters,w=P.width*Math.abs(sc.x),h=P.height*Math.abs(sc.y),d=P.depth*Math.abs(sc.z),kind=GLASS[o.material.color.getHex()];
      if(kind&&Math.min(w,d)<=.2&&Math.max(w,d)>=.9&&h>=.8&&p.y>1){glass.push({kind,x:p.x,y:p.y,z:p.z,W:w,H:h,D:d});return}
      if(h>=2.4&&((d<=.6&&w>=5)||(w<=.6&&d>=5))&&!o.material.transparent){const back=d<=w;walls.push({back,x:p.x,z:p.z,len:back?w:d,thick:back?d:w,color:o.material.userData.tint!=null?new THREE.Color(o.material.userData.tint):o.material.color})}
      if(h<=.45&&w>=5&&d>=5&&p.y+h/2<=.2&&(!floorBox||w*d>floorBox.area))floorBox={x:p.x,z:p.z,top:p.y+h/2,area:w*d}});
    const indoor=walls.some(w=>w.len>=6);
    const walk=o=>{
      if(o.userData.person||o.userData.noDress)return;
      for(const c of o.children)walk(c);
      if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.userData.dressed||o.userData.extra)return;
      const m=o.material,g=o.geometry;
      if(!g||g.type!=='BoxGeometry'||!m||!m.isMeshLambertMaterial||m.map||m.transparent||m.vertexColors||matCache[m.color.getHex()]!==m)return;
      const P=g.parameters;if(P.widthSegments>1||P.heightSegments>1)return;
      const w=P.width,h=P.height,d=P.depth,min=Math.min(w,h,d),max=Math.max(w,h,d);if(max<.12)return;
      mx.multiplyMatrices(inv,o.matrixWorld);mx.decompose(p,q,sc);
      const W=w*Math.abs(sc.x),H=h*Math.abs(sc.y),D=d*Math.abs(sc.z),t=toneOf(m.color);
      const floor=H<=.45&&W>=2.6&&D>=2.6&&p.y+H/2<=.45;
      const wall=!floor&&H>=1.8&&((D<=.6&&W>=3)||(W<=.6&&D>=3));
      let kind=null,r=0;
      if(floor)kind=(H<=.06&&p.y>.005)?'fabric':!indoor?'asphalt':t.wood?'wood':t.green?'fabric':(t.gray&&t.l<.45)?'asphalt':'tile';
      else if(wall)kind='wall';
      else{
        r=min>=.05?Math.min(.06,min*.28):0;
        if(t.wood&&max>=.35)kind='grain';
        else if(!t.gray&&min>=.08&&max>=.6&&h<=.7&&d>=.5&&t.s>.25)kind='fabric';   // 이불 · 방석 · 소파
        else if(max>=1.6&&min>=.3)kind='plaster';
      }
      if(!kind&&!r)return;
      o.geometry=softGeo(w,h,d,r,kind);if(kind)o.material=texMat(m.color.getHex(),kind);o.userData.dressed=1;
      /* 바닥에 놓인 가구 크기의 물건에는 그늘을 깐다 */
      const bottom=p.y-H/2;
      if(!floor&&!wall&&bottom>-.05&&bottom<.12&&W>=.3&&D>=.3&&W<=4&&D<=4&&H>=.25&&blobs.length<60)blobs.push([p.x,p.z,W*1.55+.15,D*1.55+.15]);
    };
    walk(root);
    if(indoor)dressRoom(root,walls,glass,floorBox);else dressOutdoor(root,O,inv);
    dressGlow(root,O,inv,floorBox?floorBox.top:null);
    if(blobs.length){
      const pos=[],uvs=[],idx=[];
      blobs.forEach(([x,z,w,d],i)=>{const y=.022+i*.00012;pos.push(x-w/2,y,z-d/2, x+w/2,y,z-d/2, x+w/2,y,z+d/2, x-w/2,y,z+d/2);uvs.push(0,0,1,0,1,1,0,1);const a=i*4;idx.push(a,a+2,a+1,a,a+3,a+2)});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();
      const b=new THREE.Mesh(g,blobMat);b.renderOrder=1;b.userData.dressed=1;b.userData.extra=1;root.add(b);
    }
  }catch(e){console.warn('dressScene',e)}
}
