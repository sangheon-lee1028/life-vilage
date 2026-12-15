/* ===== 도시 (수도권·광역시 출신일 때 마을 대신 나오는 거리) =====
 * S.city: 0=마을 · 1=광역시(중층 건물) · 2=수도권(고층 빌딩 숲).
 * 산책 경로(마을 도로와 같은 사각 순환길)는 그대로 인도가 되고, 그 바깥에 차도·상가·고층 빌딩이 둘러싼다. 안쪽은 광장 공원. */
const city=new THREE.Group();scene.add(city);city.visible=false;
const CB=(w,h,d,c,x,y,z,p,o)=>cbox(w,h,d,c,x,y,z,p||city,o);
let _cs=20250117;const crr=()=>{_cs=(_cs*16807)%2147483647;return (_cs-1)/2147483646};
const crand=(a,b)=>a+crr()*(b-a),cpick=a=>a[Math.floor(crr()*a.length)];
const CITY={towers:[],cars:[],lights:[],jets:[],screens:[],heli:null,level:2};
const AX=18,AZ=13;   // 순환길(인도 중심선)의 반폭
/* 사각 순환길 위의 위치: 바깥으로 o만큼 띄운 사각형 위를 d만큼 간 곳 */
function rectPos(d,o){
  const ax=AX+o,az=AZ+o,W=2*ax,H=2*az,P=2*(W+H);d=((d%P)+P)%P;
  if(d<W)return{x:-ax+d,z:az,yaw:Math.PI/2};d-=W;
  if(d<H)return{x:ax,z:az-d,yaw:Math.PI};d-=H;
  if(d<W)return{x:ax-d,z:-az,yaw:-Math.PI/2};d-=W;
  return{x:-ax,z:-az+d,yaw:0};
}
const rectLen=o=>2*(2*(AX+o)+2*(AZ+o));
/* 건물 외벽 무늬 */
const FACADE={glass:['#6f9fc0','#b9d6ee','#557fa6'],steel:['#8d7fa8','#c3b4da','#6c5f88'],beige:['#e3c9a0','#a7c0d8','#c29f78'],white:['#f1e6dc','#a9c4da','#cdb9ac'],dark:['#6a5478','#a98fc0','#4c3a5a'],brick:['#c8765c','#f2d9b0','#8e5446']};
const _ftex={};
function facadeTex(kind){
  if(_ftex[kind])return _ftex[kind];
  const K=FACADE[kind],c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=K[0];g.fillRect(0,0,128,128);
  for(let r=0;r<4;r++)for(let q=0;q<4;q++){const x=q*32+4,y=r*32+5,lit=crr()<.2;g.fillStyle=lit?'#ffe8a0':(crr()<.5?K[1]:K[2]);g.fillRect(x,y,24,21);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,24,5)}
  g.fillStyle='rgba(0,0,0,.18)';for(let r=0;r<4;r++)g.fillRect(0,r*32,128,2);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;return _ftex[kind]=t;
}
/* 건물: 바닥 중심 (x,z), 가로 w, 깊이 d, 높이 h */
function cityTower(x,z,w,d,h,kind,far){
  const g=new THREE.Group();g.position.set(x,0,z);city.add(g);
  const base=facadeTex(kind),a=base.clone(),b=base.clone();a.needsUpdate=b.needsUpdate=true;
  a.repeat.set(Math.max(1,Math.round(w/3.4)),Math.max(1,Math.round(h/3.4)));b.repeat.set(Math.max(1,Math.round(d/3.4)),Math.max(1,Math.round(h/3.4)));
  const ma=new THREE.MeshLambertMaterial({map:a}),mb=new THREE.MeshLambertMaterial({map:b}),mt=new THREE.MeshLambertMaterial({color:0x8c919c});
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[mb,mb,mt,mt,ma,ma]);m.position.y=h/2;g.add(m);
  CB(w*.7,1.1,d*.7,0x7c828e,0,h+.55,0,g,{ns:true});CB(.3,h>40?6:2.6,.3,0x4a4e58,w*.15,h+(h>40?4:2),0,g,{ns:true});   // 옥상 설비 · 안테나
  if(h>36){CB(w*.72,h*.12,d*.72,0x6a7a8e,0,h+h*.06+1.1,0,g,{ns:true});}
  CITY.towers.push({g,h,tall:h>22,far:!!far,i:CITY.towers.length});return g;
}
/* 상가(저층): 간판과 쇼윈도. dir = 정면이 향하는 방향 'N'(−z를 봄) 'S' 'E' 'W' */
const SHOPNAMES=[['카페','#7a4a2a'],['치킨','#d84a2a'],['편의점 24','#2a8a5a'],['약국','#2aa86a'],['PC방','#6a3ad8'],['노래방','#d83a8a'],['은행','#2a5fa8'],['안경','#4a4a58'],['베이커리','#d8883a'],['네일','#e86a9a'],['부동산','#4a6a8a'],['학원','#3a7ad8'],['마트','#d83a3a'],['헬스','#3a3a48'],['미용실','#a83a8a'],['분식','#d8a02a']];
function shop(x,z,w,d,h,dir){
  const [nm,col]=cpick(SHOPNAMES),g=new THREE.Group();g.position.set(x,0,z);city.add(g);
  CB(w,h,d,cpick([0xe8dcc8,0xd8d8e0,0xe8c8b8,0xc8d8e8,0xf0e8d0]),0,h/2,0,g);CB(w+.4,.3,d+.4,0x6a6a74,0,h+.15,0,g,{ns:true});
  const ry={N:Math.PI,S:0,E:-Math.PI/2,W:Math.PI/2}[dir],fx={N:[0,-1],S:[0,1],E:[-1,0],W:[1,0]}[dir],hd=(dir==='N'||dir==='S')?d:w,hw=(dir==='N'||dir==='S')?w:d;
  const px=fx[0]*(hd/2+.06),pz=fx[1]*(hd/2+.06);
  canvasPlane(Math.min(hw*.8,5),1,300,60,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(nm,W/2,H/2+2)},g,px,2.4,pz,ry);
  canvasPlane(Math.min(hw*.8,5),1.3,260,110,(c,W,H)=>{c.fillStyle='#2a3a4a';c.fillRect(0,0,W,H);const gr=c.createLinearGradient(0,0,W,H);gr.addColorStop(0,'rgba(255,240,190,.75)');gr.addColorStop(1,'rgba(255,200,120,.35)');c.fillStyle=gr;c.fillRect(6,6,W-12,H-12)},g,px*1.01,1.0,pz*1.01,ry);
  return g;
}
(function buildCity(){
  /* ---- 바닥 · 도로 ---- */
  CB(190,.2,170,0xb4b4b0,0,-.1,0,null,{ns:true});
  CB(31,.14,21,grassMat,0,.07,0,null,{ns:true});   // 안쪽 광장 잔디
  const SW=0xdcdcd4,AS=0x3c3c44;
  CB(2*AX+3,.1,3,SW,0,.07,AZ,null,{ns:true});CB(2*AX+3,.1,3,SW,0,.07,-AZ,null,{ns:true});CB(3,.1,2*AZ,SW,AX,.07,0,null,{ns:true});CB(3,.1,2*AZ,SW,-AX,.07,0,null,{ns:true});   // 인도 순환길
  const R0=1.5,RW=8,RC=R0+RW/2;   // 차도: 인도 중심에서 바깥으로 1.5~9.5
  CB(2*(AX+R0+RW)+1,.08,RW,AS,0,.06,AZ+RC,null,{ns:true});CB(2*(AX+R0+RW)+1,.08,RW,AS,0,.06,-AZ-RC,null,{ns:true});CB(RW,.08,2*(AZ+R0+RW)+1,AS,AX+RC,.06,0,null,{ns:true});CB(RW,.08,2*(AZ+R0+RW)+1,AS,-AX-RC,.06,0,null,{ns:true});
  CB(2*(AX+R0+RW+3)+1,.1,3,SW,0,.07,AZ+R0+RW+1.5,null,{ns:true});CB(2*(AX+R0+RW+3)+1,.1,3,SW,0,.07,-AZ-R0-RW-1.5,null,{ns:true});CB(3,.1,2*(AZ+R0+RW+3)+1,SW,AX+R0+RW+1.5,.07,0,null,{ns:true});CB(3,.1,2*(AZ+R0+RW+3)+1,SW,-AX-R0-RW-1.5,.07,0,null,{ns:true});   // 바깥 인도
  /* 차선 */
  for(let i=-24;i<=24;i+=3){for(const s of[1,-1]){CB(1.4,.03,.12,0xf4d020,i,.12,s*(AZ+RC),null,{ns:true});CB(1.4,.03,.12,0xffffff,i,.12,s*(AZ+R0+2),null,{ns:true});CB(1.4,.03,.12,0xffffff,i,.12,s*(AZ+R0+6),null,{ns:true})}}
  for(let i=-18;i<=18;i+=3){for(const s of[1,-1]){CB(.12,.03,1.4,0xf4d020,s*(AX+RC),.12,i,null,{ns:true});CB(.12,.03,1.4,0xffffff,s*(AX+R0+2),.12,i,null,{ns:true});CB(.12,.03,1.4,0xffffff,s*(AX+R0+6),.12,i,null,{ns:true})}}
  /* 횡단보도 + 보행 신호등 */
  for(const [cx,cz,hor] of[[-9,AZ+RC,0],[9,-AZ-RC,0],[AX+RC,-5,1],[-AX-RC,5,1]]){
    for(let k=0;k<8;k++){if(hor)CB(RW-1,.03,.5,0xffffff,cx,.13,cz-2+k*.6,null,{ns:true});else CB(.5,.03,RW-1,0xffffff,cx-2+k*.6,.13,cz,null,{ns:true})}
    for(const s of[-1,1]){const px=hor?cx+s*(RW/2+.4):cx+s*2.8,pz=hor?cz+s*2.8:cz+s*(RW/2+.4);CB(.14,3.2,.14,0x444a54,px,1.6,pz,null,{ns:true});CB(.5,.9,.3,0x22252c,px,3.2,pz,null,{ns:true});const rd=glow(.22,.22,.06,0xff3a3a,px,3.4,pz+.16,city),gn=glow(.22,.22,.06,0x3aff6a,px,3.0,pz+.16,city);CITY.lights.push([rd,gn])}
  }
  /* ---- 가로등 · 가로수 · 벤치 ---- */
  const lampAt=(x,z,ry)=>{CB(.16,4.2,.16,0x4a4e58,x,2.1,z,null,{ns:true});CB(.9,.16,.16,0x4a4e58,x+Math.sin(ry)*.4,4.2,z+Math.cos(ry)*.4,null,{ns:true});glow(.5,.14,.3,0xfff2b0,x+Math.sin(ry)*.7,4.08,z+Math.cos(ry)*.7,city)};
  for(let i=-16;i<=16;i+=4){lampAt(i,AZ-1.9,Math.PI);lampAt(i,-AZ+1.9,0)}for(let j=-12;j<=12;j+=4){lampAt(AX-1.9,j,-Math.PI/2);lampAt(-AX+1.9,j,Math.PI/2)}
  const ctree=(x,z,s)=>{const g=new THREE.Group();g.position.set(x,0,z);city.add(g);CB(.7*s,.5*s,.7*s,0x9a8a86,0,.25*s,0,g,{ns:true});const l=new THREE.Group();l.scale.setScalar(.86*s);l.position.y=.2*s;g.add(l);
    clayMesh(trunkGeo,0x8a5a38,0,1.15,0,l);clayMesh(LEAVES[0],topMat,0,0,0,l);clayMesh(LEAVES[1],top2Mat,0,0,0,l)};
  for(let i=-24;i<=24;i+=6){ctree(i,AZ+R0+RW+3.2,.9);ctree(i,-AZ-R0-RW-3.2,.9)}for(let j=-20;j<=20;j+=6){ctree(AX+R0+RW+3.2,j,.9);ctree(-AX-R0-RW-3.2,j,.9)}
  for(const [x,z] of[[-12,-7],[12,7],[-12,7],[12,-7]])ctree(x,z,1)
  const bench=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;city.add(g);CB(2,.14,.7,0x8a5a2b,0,.6,0,g,{ns:true});CB(2,.5,.1,0x8a5a2b,0,.95,-.3,g,{ns:true});CB(.12,.6,.6,0x333,-.8,.3,0,g,{ns:true});CB(.12,.6,.6,0x333,.8,.3,0,g,{ns:true})};
  bench(-6,AZ-2.4,Math.PI);bench(6,-AZ+2.4,0);bench(AX-2.4,3,-Math.PI/2);bench(-AX+2.4,-3,Math.PI/2);
  /* ---- 안쪽 광장 공원: 분수 · 산책로 · 꽃밭 · 키오스크 ---- */
  CB(7,.5,7,0xd8d8d0,0,.3,0,null,{ns:true});CB(6.2,.42,6.2,0x7ad8ff,0,.36,0,null,{ns:true});
  for(let i=0;i<5;i++){const j=glow(.3,1,.3,0xdff4ff,[0,1.6,-1.6,1.6,-1.6][i],1,[0,1.6,1.6,-1.6,-1.6][i],city);CITY.jets.push(j)}
  CB(.8,1.4,.8,0xd8d8d0,0,1.2,0,null,{ns:true});
  for(const [x,z] of[[-10,-6],[10,6],[-10,6],[10,-6]]){CB(3.2,.3,2,0x8a6a4a,x,.2,z,null,{ns:true});for(let k=0;k<6;k++)CB(.34,.4,.34,[0xff7aa8,0xffd23f,0xffffff,0xff8a3a,0xd88aff,0xff5a5a][k],x-1.2+k*.5,.55,z+(k%2?.3:-.3),null,{ns:true})}   // 꽃밭
  CB(2.6,2.4,2.6,0xf0e8d8,-8,1.2,5,null,{ns:true});CB(3.2,.3,3.2,0xd84a3a,-8,2.6,5,null,{ns:true});canvasPlane(2.2,.5,220,50,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#7a4a2a';c.font="bold 28px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('☕ 광장 카페',W/2,H/2)},city,-8,2.0,3.66,0);
  for(const [x,z] of[[-8,0],[8,0]])for(let k=0;k<3;k++)ctree(x+(k-1)*2.4,z+(k%2)*1.2,.9);
  for(let i=-12;i<=12;i+=4)CB(2,.06,.06,0xaaa,i,.1,-5.5,null,{ns:true});
  /* ---- 상가(저층) 띠 ---- */
  const OUT=R0+RW+3;   // 바깥 인도 끝까지의 거리
  for(let x=-44;x<=44;x+=7.2){shop(x,AZ+OUT+3,6.4,5,rrr(4.2,8.6),'N');shop(x,-AZ-OUT-3,6.4,5,rrr(4.2,8.6),'S')}
  for(let z=-30;z<=30;z+=7.2){shop(AX+OUT+3,z,5,6.4,rrr(4.2,8.6),'E');shop(-AX-OUT-3,z,5,6.4,rrr(4.2,8.6),'W')}
  function rrr(a,b){return crand(a,b)}
  /* ---- 고층 빌딩 띠 (가까운 띠 + 먼 스카이라인) ---- */
  const kinds=['glass','steel','beige','white','dark','brick','glass','steel'];
  const belt=(dist,hmin,hmax,wmin,wmax,far,step)=>{
    for(let x=-60;x<=60;x+=step){for(const s of[1,-1]){const w=crand(wmin,wmax),d=crand(wmin,wmax),h=crand(hmin,hmax);cityTower(x+crand(-1,1),s*(AZ+OUT+dist+d/2),w,d,h,cpick(kinds),far)}}
    for(let z=-44;z<=44;z+=step){for(const s of[1,-1]){const w=crand(wmin,wmax),d=crand(wmin,wmax),h=crand(hmin,hmax);cityTower(s*(AX+OUT+dist+w/2),z+crand(-1,1),w,d,h,cpick(kinds),far)}}
  };
  belt(8,14,34,7,11,false,12);   // 가까운 띠: 중고층
  belt(24,30,70,8,13,true,14);   // 먼 띠: 초고층
  belt(46,48,95,10,16,true,18);   // 스카이라인
  cityTower(-34,-62,14,14,128,'glass',true);cityTower(40,56,13,13,118,'steel',true);cityTower(62,-30,12,12,104,'dark',true);   // 랜드마크 타워
  /* 전광판 */
  for(const [x,z,ry,w] of[[-12,AZ+OUT+5.6,Math.PI,6],[14,-AZ-OUT-5.6,0,6],[AX+OUT+5.6,-8,-Math.PI/2,6],[-AX-OUT-5.6,10,Math.PI/2,6]]){
    CB(w+.4,3.6,.3,0x15151c,x,10.5,z,null,{ns:true});
    const sc=canvasPlane(w,3.2,360,160,(c,W,H)=>{const gr=c.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#ff4a8a');gr.addColorStop(.5,'#8a4aff');gr.addColorStop(1,'#2ad8ff');c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('서울 라이브 ✦ 오늘의 핫딜',W/2,H/2)},city,x+(ry===-Math.PI/2?-.25:ry===Math.PI/2?.25:0),10.5,z+(ry===Math.PI?-.25:ry===0?.25:0),ry);CITY.screens.push(sc);
  }
  /* 지하철 입구 */
  CB(3,.4,3.4,0x6a6a74,0,.2,-AZ+4.4,null,{ns:true});CB(.2,2.6,3.4,0xbfe4ff,-1.5,1.4,-AZ+4.4,null,{ns:true});CB(.2,2.6,3.4,0xbfe4ff,1.5,1.4,-AZ+4.4,null,{ns:true});CB(3.4,.2,3.6,0x2a5fa8,0,2.8,-AZ+4.4,null,{ns:true});
  canvasPlane(1.6,.6,160,60,(c,W,H)=>{c.fillStyle='#2a5fa8';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('Ⓜ 지하철',W/2,H/2)},city,0,3.3,-AZ+6.2,0);
  /* 헬리콥터 */
  const heli=new THREE.Group();city.add(heli);CB(3,1.1,1.1,0xd8dce4,0,0,0,heli,{ns:true});CB(1.8,.3,.3,0xd8dce4,-2,.2,0,heli,{ns:true});CB(.12,.9,.12,0x333,0,.9,0,heli,{ns:true});const rot=CB(5,.06,.3,0x2a2a32,0,1.35,0,heli,{ns:true});glow(.2,.2,.2,0xff3a3a,0,-.6,0,heli);CITY.heli={g:heli,rot};
})();
/* 도시 단계 적용: 1=광역시(건물 낮고 성김) 2=수도권(고층) */
function setCityLevel(l){
  CITY.level=l;
  for(const t of CITY.towers){
    if(l>=2){t.g.visible=true;t.g.scale.y=1}
    else{t.g.visible=!(t.far&&t.i%2);t.g.scale.y=t.tall?(t.far?.4:.55):1}
  }
  if(CITY.heli)CITY.heli.g.visible=l>=2;
}
/* 일반 승용차 · 택시 · 버스 */
function simpleCar(col,kind){
  const g=new THREE.Group(),B=(w,h,d,c,x,y,z,o)=>cbox(w,h,d,c,x,y,z,g,o);
  if(kind==='bus'){B(7,2.2,2.2,col,0,1.4,0);B(7.02,.3,2.24,0xf4f4f4,0,.7,0,{ns:true});for(let i=0;i<5;i++){B(1,.7,.06,0x8ac8e8,-2.6+i*1.3,1.8,1.12,{ns:true});B(1,.7,.06,0x8ac8e8,-2.6+i*1.3,1.8,-1.12,{ns:true})}B(.1,.9,2,0x8ac8e8,3.5,1.7,0,{ns:true});for(const x of[-2.3,2.3])for(const z of[-1.1,1.1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.3,14),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(x,.5,z);g.add(w)}return g}
  B(4.2,.6,1.8,col,0,.7,0);B(2.2,.7,1.7,col,-.2,1.3,0);B(1.1,.5,.06,0x2a3a4a,-.2,1.4,.87,{ns:true});B(1.1,.5,.06,0x2a3a4a,-.2,1.4,-.87,{ns:true});const ws=B(.08,.5,1.5,0x2a3a4a,.95,1.4,0,{ns:true});ws.rotation.z=-.5;
  glow(.06,.2,.35,0xfff4d0,2.1,.8,.6,g);glow(.06,.2,.35,0xfff4d0,2.1,.8,-.6,g);glow(.06,.2,.3,0xff3a3a,-2.1,.8,.6,g);glow(.06,.2,.3,0xff3a3a,-2.1,.8,-.6,g);
  if(kind==='taxi'){B(.7,.25,.35,0xffd23f,-.2,1.78,0,{ns:true})}
  for(const x of[-1.4,1.4])for(const z of[-.9,.9]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.28,14),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(x,.38,z);g.add(w)}
  return g}
(function(){   // 도로 위 차량: 순환길 방향 차선(안쪽 2개)과 반대 방향 차선(바깥 2개)
  const spec=[['#e8402a','car',2.5,0,1],['#2a6ab0','car',4.5,60,1],['#f4f4f4','car',2.5,150,1],['#ffd23f','taxi',4.5,200,1],['#3a8a5a','bus',2.5,95,1],['#8a8a92','car',6.5,30,-1],['#ffd23f','taxi',8.5,100,-1],['#d88a2a','car',6.5,220,-1],['#2a2a32','car',8.5,170,-1],['#2a6ab0','bus',8.5,20,-1]];
  for(const [c,k,o,d0,dir] of spec){const g=simpleCar(parseInt(c.slice(1),16),k);g.visible=false;city.add(g);CITY.cars.push({g,o,d:d0,dir,sp:rand(5.5,8.5)})}
})();
function cityTick(T,dt){
  for(const c of CITY.cars){c.d+=c.dir*c.sp*dt;const q=rectPos(c.d,c.o);c.g.visible=true;const yaw=c.dir>0?q.yaw:q.yaw+Math.PI;c.g.position.set(q.x,0,q.z);c.g.rotation.y=yaw-Math.PI/2}
  const ph=Math.floor(T/9)%2;for(const [rd,gn] of CITY.lights){setC(rd,ph?0xff3a3a:0x3a1010);setC(gn,ph?0x103a1a:0x3aff6a)}
  CITY.jets.forEach((j,i)=>{j.scale.y=.7+Math.abs(Math.sin(T*3+i))*.9;j.position.y=.8+j.scale.y*.5});
  CITY.screens.forEach((s,i)=>{s.material.transparent=true;s.material.opacity=.85+Math.sin(T*3+i*2)*.12});
  if(CITY.heli){const h=CITY.heli;h.rot.rotation.y=T*30;const a=T*.18;h.g.position.set(Math.cos(a)*48,34+Math.sin(T*.5)*1.5,Math.sin(a)*40);h.g.rotation.y=-a+Math.PI}
}
