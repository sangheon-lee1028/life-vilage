/* ===== 마을 (산책할 때만 쓰는 작은 동네) =====
 * 건물 앞면은 +z 방향. 건물의 기준점은 '앞면 가운데 바닥'이라 문 앞에 서기 쉽다. */
const SEASONS=[
  {n:'봄',grass:0x8fd16a,top:0xffb7d0,top2:0xf59ac0,sky:0xbfe4ff,p:0xffc0d8,pn:260,sp:1.1,road:0xb9b4ad},
  {n:'여름',grass:0x55b84a,top:0x3fa84a,top2:0x2f8f3c,sky:0x8fd3ff,p:0xffffff,pn:0,sp:1,road:0xb4b0a8},
  {n:'가을',grass:0xb59a4e,top:0xe0762b,top2:0xc9531f,sky:0xd6e2ee,p:0xf08a2b,pn:200,sp:1.3,road:0xb3aea4},
  {n:'겨울',grass:0xf1f5f9,top:0xf4f8ff,top2:0xdfe8f4,sky:0xdfe7f1,p:0xffffff,pn:380,sp:.9,road:0xc8ccd2}
];
const grassMat=new THREE.MeshLambertMaterial({color:0x8fd16a}),roadMat=new THREE.MeshLambertMaterial({color:0xb9b4ad});
{const gt=new THREE.CanvasTexture(patternCanvas('grass',0xffffff));gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(26,26);grassMat.map=gt}   // 색은 계절이 바꾸고, 잎 무늬는 그대로
const topMat=new THREE.MeshLambertMaterial({color:0xffb7d0}),top2Mat=new THREE.MeshLambertMaterial({color:0xf59ac0});
const village=new THREE.Group();scene.add(village);
const VB=(w,h,d,c,x,y,z,p,o)=>box(w,h,d,c,x,y,z,p||village,o);

function tree(x,z,s){
  s=s||1;const g=new THREE.Group();g.position.set(x,0,z);village.add(g);
  box(.5*s,2.2*s,.5*s,0x7a5230,0,1.1*s,0,g);
  box(2.4*s,1.6*s,2.4*s,topMat,0,2.6*s,0,g);box(1.6*s,1.2*s,1.6*s,top2Mat,0,3.8*s,0,g);box(1.9*s,1.1*s,1.9*s,top2Mat,.3*s,3.0*s,.2*s,g);
  return g;
}
function lamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);village.add(g);box(.18,3.4,.18,0x4a4a56,0,1.7,0,g);box(.6,.22,.22,0x4a4a56,.25,3.4,0,g);glow(.4,.14,.2,0xfff2b0,.35,3.28,0,g)}
function bench(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;village.add(g);box(2,.14,.7,0x8a5a2b,0,.6,0,g);box(2,.5,.1,0x8a5a2b,0,.95,-.3,g);box(.12,.6,.6,0x333,-.8,.3,0,g);box(.12,.6,.6,0x333,.8,.3,0,g)}

/* 건물: 기준점 = 앞면 가운데 바닥, 뒤쪽이 -z */
function building(o){
  const g=new THREE.Group();village.add(g);
  const w=o.w,h=o.h,d=o.d;
  box(w,h,d,o.wall,0,h/2,-d/2,g);
  box(w+.7,.5,d+.7,o.roof,0,h+.25,-d/2,g);
  if(o.roof2)box(w*.6,.9,d*.6,o.roof2,0,h+.95,-d/2,g);
  const floors=Math.max(1,Math.round((h-.8)/2.6)),cols=Math.max(1,Math.floor((w-1.5)/2.6));
  for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){
    const x=(c-(cols-1)/2)*2.6;if(f===0&&Math.abs(x)<1.6&&!o.noDoor)continue;
    const y=1.6+f*2.6;box(1.2,1.2,.12,o.win||0x9fd3f2,x,y,.04,g,{ns:true});box(1.4,.12,.16,0xffffff,x,y-.66,.06,g,{ns:true});
  }
  if(!o.noDoor)box(1.6,2.4,.14,o.door||0x6a4a2a,0,1.2,.06,g);
  if(o.name)sign(o.name,o.sw||4,o.sh||1,o.signBg||'#3b2f5c',o.signFg||'#fff',g,0,o.sy||(h-.5),.07,0,{border:o.signBd});
  return g;
}

/* 집: 집안 형편에 따라 겉모습이 달라진다. 기준점 = 현관 앞 */
function houseExt(tier){
  const g=new THREE.Group();village.add(g);
  if(tier==='rich'){
    box(10,5.6,6.4,0xf7f2e8,0,2.8,-3.2,g);box(10.8,.6,7.2,0x3a3a48,0,5.9,-3.2,g);box(6,2.2,5,0x3a3a48,0,7.3,-3.6,g);box(5.5,1.8,.1,0x9fd3f2,0,7.3,-1.05,g,{ns:true});
    for(const s of[-1,1]){box(.6,4.6,.6,0xffffff,s*2.2,2.3,.4,g);box(3,2.2,.12,0x9fd3f2,s*3.6,3,.04,g,{ns:true})}
    box(3.2,.5,1.4,0xffffff,0,4.8,.5,g);box(1.8,2.8,.14,0x5a3a22,0,1.4,.06,g);box(.14,.14,.14,0xffd34d,.6,1.4,.16,g);
    sign('김',1.2,.6,'#caa75a','#3b2f5c',g,3.4,1.4,.1,0);
    for(const s of[-1,1])for(let i=0;i<5;i++)box(1.3,1,1.1,0x3f9a4a,s*(1.6+i*1.5),.5,2.6,g);   // 산울타리
    box(1.2,1.2,5,0xcaa75a,-6.2,.6,1,g);   // 대문 기둥 일부
    const car=new THREE.Group();car.position.set(7,0,3.2);g.add(car);box(4.2,.8,1.9,0xcc2f3f,0,.7,0,car);box(2.2,.7,1.7,0xcc2f3f,-.2,1.4,0,car);box(2,.5,1.74,0x9fd3f2,-.2,1.4,0,car,{ns:true});for(const x of[-1.4,1.4])for(const z of[-.95,.95])box(.7,.7,.3,0x222,x,.35,z,car);
  }else if(tier==='mid'){
    box(6.4,3.8,5,0xc4724a,0,1.9,-2.5,g);box(7,.5,5.6,0x7a3a2a,0,4.05,-2.5,g);box(5.4,1.2,4.4,0x7a3a2a,0,4.8,-2.6,g);box(.9,1.8,.9,0x9a5a3a,2,5.2,-3.5,g);
    box(1.4,2.3,.14,0x6a4a2a,0,1.15,.06,g);for(const s of[-1,1])box(1.5,1.3,.12,0x9fd3f2,s*2.1,2.1,.04,g,{ns:true});
    box(7.4,.8,.2,0xe8e2d0,0,.4,2.2,g);box(.5,1.2,.5,0x888,3.4,.6,2.2,g);   // 낮은 담장 · 우체통
    sign('박',1.1,.55,'#e8e2d0','#3b2f5c',g,-2.6,2.9,.1,0);
  }else{
    box(4.4,3,3.8,0x9c8f78,0,1.5,-1.9,g);
    box(5.2,.3,4.6,0x6f7b80,0,3.15,-1.9,g);g.children[g.children.length-1].rotation.z=.06;
    for(let i=0;i<8;i++)box(.1,.12,4.7,0x5d686c,-2.3+i*.65,3.3+i*.004,-1.9,g,{ns:true});
    box(1.3,2.1,.14,0x7a6a50,.3,1.05,.06,g);box(.8,.9,.1,0x8aa0b0,-1.6,1.9,.04,g,{ns:true});box(.1,1.2,.12,0xd8cfae,-1.6,1.9,.12,g,{ns:true});
    box(1.2,.9,.14,0x7d9a8f,1.7,2.2,.05,g);box(.9,.7,.14,0xb08a6a,1.2,1.0,.05,g);box(.7,1.1,.14,0xa07a5a,-1.4,.9,.05,g);   // 덧댄 판자
    const pipe=box(.3,1.8,.3,0x4a4a50,1.6,4.3,-2.4,g);pipe.rotation.z=.25;
    for(const [x,z,s] of[[-2.8,1.0,1],[-2.3,1.8,.8],[3.2,.9,.9]])box(.8*s,.9*s,.8*s,0x2a2a30,x,.45*s,z,g);   // 쓰레기 봉투
    box(1.8,.12,.5,0x7a3a2a,3.4,.9,1.6,g);box(.1,.8,.1,0x7a3a2a,2.6,.4,1.6,g);box(.1,.8,.1,0x7a3a2a,4.2,.4,1.6,g);   // 녹슨 자전거
    box(5.4,.08,1.8,0x9a9a90,0,.05,1.2,g,{ns:true});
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
  box(.3,5,.3,0x999,5.6,2.5,2.5,school);box(2,1.2,.05,0xffffff,6.6,4.4,2.5,school,{ns:true});box(2,.5,.05,0xcc2f3f,6.6,4.9,2.5,school,{ns:true});   // 깃발
  slots.school={x:-8,z:-13.6,face:0};
  const pc=building({w:9,h:5,d:7,wall:0x2a2a3c,roof:0x1a1a26,name:'PC방',sw:5,sh:1.3,sy:4,signBg:'#14141f',signFg:'#ff4fd8',signBd:'#4fd8ff',win:0x4fd8ff,door:0x3a3a5a});place(pc,9,-15);
  for(let i=0;i<3;i++)glow(.2,3,.1,i%2?0xff4fd8:0x4fd8ff,-3.6+i*3.6,2.4,.12,pc);
  slots.pcbang={x:9,z:-13.6,face:0};
  // 남쪽 줄 (앞면이 북쪽을 봄: 180도 회전)
  for(const t of['rich','mid','poor']){const h=houseExt(t);place(h,-10,15,Math.PI);houses[t]=h}
  slots.home={x:-10,z:13.6,face:Math.PI};
  const conv=building({w:7,h:4,d:6,wall:0xf4f4f0,roof:0x2f9a5a,name:'편의점',sw:4.6,sh:1.1,sy:3.4,signBg:'#2f9a5a',win:0xcfeeff});place(conv,3,15,Math.PI);
  box(7.2,.5,.12,0xffd23f,0,2.8,.12,conv,{ns:true});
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
  for(const [x,z,w,h] of[[-45,-35,26,14],[10,-50,40,18],[50,-30,28,12]]){VB(w,h,w*.7,0x8fb8a0,x,h/2-1,z);VB(w*.6,h*.6,w*.5,0xa8c9b4,x+3,h*.8,z)}
}
function showHouse(tier){for(const t in houses)houses[t].visible=(t===tier)}
function applySeasonVillage(si){
  const S=SEASONS[si];grassMat.color.setHex(S.grass);topMat.color.setHex(S.top);top2Mat.color.setHex(S.top2);roadMat.color.setHex(S.road);
  scene.background.setHex(S.sky);scene.fog.color.setHex(S.sky);
}
/* 길 위 산책 경로 (도로 중심선을 따라 한 바퀴) */
const LOOP=[[-18,13],[18,13],[18,-13],[-18,-13]];
function loopPos(d){   // d: 0부터 이어지는 거리 → 위치와 방향
  let L=0;const segs=[];for(let i=0;i<4;i++){const a=LOOP[i],b=LOOP[(i+1)%4],len=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,len});L+=len}
  d=((d%L)+L)%L;for(const s of segs){if(d<=s.len){const t=d/s.len;return{x:lerp(s.a[0],s.b[0],t),z:lerp(s.a[1],s.b[1],t),yaw:Math.atan2(s.b[0]-s.a[0],s.b[1]-s.a[1])}}d-=s.len}
  return{x:LOOP[0][0],z:LOOP[0][1],yaw:0};
}
