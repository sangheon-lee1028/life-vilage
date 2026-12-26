/* ===== 회사 · 대학교 · 군대 ===== */
const FATIGUE={top:0x4f5f3a,bottom:0x3f4d2e,shoe:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,cap:0x3d4a2c};

/* ---- 회사: 칸막이 책상 2줄 x 3칸 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=13,H=5.6;
  roomShell(root,W,D,H,0x8d96a6,0xe9edf3,0xc9d0da,'carpet');
  // 큰 창 + 도시 전망
  for(let i=0;i<3;i++){const x=-5.5+i*5.5;B(4.2,3,.2,0xffffff,x,3.3,-D/2);B(3.8,2.6,.1,0x8ec9ee,x,3.3,-D/2+.06,{ns:true});
    for(const [dx,h] of[[-1.2,1.1],[-.4,1.9],[.4,1.4],[1.2,2.2]])B(.6,h,.1,0x4a5a78,x+dx,2.0+h/2,-D/2+.12,{ns:true})}
  // 화이트보드 · 시계 · 화분 · 정수기
  B(.2,2.4,4.4,0xffffff,-W/2+.1,2.8,-1.5);for(const [z,w] of[[-3,1.6],[-1.5,2.4],[.2,1.8]])B(.06,.08,w,0x4a7acc,-W/2+.22,3.4-(z+3)*.15,z,{ns:true});
  B(.9,.9,.1,0xf6f6f6,7,4.6,-D/2+.1,{ns:true});B(.06,.34,.04,0x222,7,4.7,-D/2+.16,{ns:true});
  B(.7,.9,.7,0xb06a3a,8,.45,-4.8);B(1.3,1.6,1.3,0x3f9a4a,8,1.7,-4.8);
  B(.8,1.6,.8,0xdfe8f0,8,.8,4);B(.5,.5,.5,0x6ab8e8,8,1.9,4,{ns:true});
  // 책상 칸
  const seats=[];
  for(let r=0;r<2;r++)for(let c=0;c<3;c++){
    const x=-5.5+c*5.5,z=-3.4+r*4.6;
    B(3.2,.12,1.7,0xb8a07a,x,1.1,z-.3);B(.12,1.05,1.5,0x8a7a5a,x-1.4,.55,z-.3,{ns:true});B(.12,1.05,1.5,0x8a7a5a,x+1.4,.55,z-.3,{ns:true});
    B(.1,2.2,2.2,0x9fb0c8,x-1.75,1.1,z-.2);B(.1,2.2,2.2,0x9fb0c8,x+1.75,1.1,z-.2);
    B(1.3,.85,.1,0x15151c,x,1.75,z-.85);glow(1.15,.7,.04,[0x7bdcff,0xffe08a,0x9aff9a][(r*3+c)%3],x,1.75,z-.79,root);
    B(.2,.5,.2,0x15151c,x,1.4,z-.85,{ns:true});B(.9,.05,.36,0x333,x,1.19,z+.05,{ns:true});B(.35,.3,.35,0xf4f0e8,x+1.1,1.3,z-.3,{ns:true});
    chair(root,x,z+1.3,0x2f4a7a,0x2f4a7a);
    seats.push({x,z:z+1.35,r,c});
  }
  const o=regScene('office',{root,cx,seats,spots:{sit:null,stand:{x:0,y:0,z:5,yaw:Math.PI+.5}},cam:{pos:[13.5,8.8,10.5],look:[0,1.6,-.4]},env:{hemi:.8,sun:.55},bg:0xe6edf5});
  const me=seats.find(s=>s.r===1&&s.c===1);o.spots.sit={x:me.x,y:0,z:me.z,yaw:Math.PI};o.me=me;
  const l=new THREE.PointLight(0xfff4e0,.6,34);l.position.set(0,5,1);root.add(l);
  for(const s of seats){if(s===me)continue;addNpc(o,s.x,s.z,Math.PI,{pose:'game',age:24+(s.c%3),outfit:{top:0xffffff,jacket:s.c===1?0x3a3f52:null,bottom:0x3a3f52,tie:s.c===0?0x7a1f2b:null,skirt:s.c===2,shoe:0x222222,ribbon:null}})}
})();

/* ---- 대학교 캠퍼스 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,44,grassMat);
  const path=[[-10,7],[10,7],[10,-4],[-10,-4]];
  B(23,.1,2.6,0xd9d2c0,0,.05,7,{ns:true});B(23,.1,2.6,0xd9d2c0,0,.05,-4,{ns:true});B(2.6,.1,13,0xd9d2c0,-10,.05,1.5,{ns:true});B(2.6,.1,13,0xd9d2c0,10,.05,1.5,{ns:true});B(2.6,.1,16,0xd9d2c0,0,.05,-8,{ns:true});
  const main=hutIn(root,0,-11,18,7.5,8,0xd8c9a8,0x6a4a3a,{noDoor:true});box(3,2.8,.14,0x6a4a3a,0,1.4,.06,main);box(3.4,.5,1,0xcaa75a,0,3,.4,main);
  box(2.4,4.6,2.4,0xd8c9a8,0,10,-6,main);box(1.6,1.6,.12,0xf6f6f6,0,10.2,-4.7,main,{ns:true});box(.08,.6,.06,0x222,0,10.4,-4.62,main,{ns:true});
  sign('○○대학교',7,1.2,'#2a5fa8','#ffffff',main,0,6.1,.08,0);
  hutIn(root,-15,-3,7,5,6,0xc4724a,0x7a3a2a,{ry:.5});hutIn(root,15,-3,7,5,6,0xcfd4dc,0x6f7b80,{ry:-.5});
  for(const [x,z,s] of[[-14,8,1.2],[14,8,1.2],[-6,-8,1.1],[6,-8,1.1],[-17,3,1],[17,3,1],[0,13,1.3]])treeIn(root,x,z,s);
  for(const [x,z] of[[-5,5.4],[5,5.4],[-5,-2.4],[5,-2.4]])benchIn(root,x,z,x<0?0:Math.PI);
  lampIn(root,-8,8.6);lampIn(root,8,8.6);
  const o=regScene('campus',{root,cx,big:true,spots:{stand:{x:-3,y:0,z:7,yaw:1.4}},cam:{pos:[14,11.5,15],look:[0,1,-1]},env:{hemi:.85,sun:.9},sky:true,path});
  addNpc(o,0,0,0,{path:[[-9,6.6],[9,6.6],[9,-3.6],[-9,-3.6]],sp:1.5,d:6,lane:.5});addNpc(o,0,0,0,{path:[[9,7.4],[-9,7.4],[-9,-4.4],[9,-4.4]],sp:1.3,d:20,lane:0});
  addNpc(o,-5,4,.5,{pose:'idle'});addNpc(o,-4,3.2,-1,{pose:'idle',male:false});addNpc(o,5,-1.4,2,{pose:'idle'});
})();

/* ---- 군대: 생활관 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=11,H=4.8;
  roomShell(root,W,D,H,0xa88a5a,0xcfd2c0,0xa8ad98,'wood');
  // 2층 침대 3개 (뒤쪽 벽을 따라)
  for(let i=0;i<3;i++){const x=-4.2+i*4.2;
    for(const [y,h] of[[.45,.4],[2.1,.4]]){B(2.2,h,4.2,0x5a5a4a,x,y,-D/2+2.3);B(2.1,.3,4.1,0x6a7a4a,x,y+.3,-D/2+2.3);B(1.2,.25,.9,0xe8e4d4,x,y+.55,-D/2+.8,{ns:true})}
    for(const dx of[-1,1])for(const dz of[-1.9,1.9])B(.12,2.4,.12,0x4a4a3e,x+dx,1.2,-D/2+2.3+dz,{ns:true});
  }
  // 관물대(사물함) · 탁자
  for(let i=0;i<4;i++)B(1.1,3.2,1,0x8a8f84,-W/2+.7,1.6,-3.4+i*1.3);
  B(3.4,.12,1.6,0xb8a07a,2.5,1.0,2.6);for(const dx of[-1.5,1.5])for(const dz of[-.6,.6])B(.12,.94,.12,0x6a5a3a,2.5+dx,.47,2.6+dz,{ns:true});
  chair(root,2.5,4.2,0x4a5a3a,0x4a5a3a);chair(root,1.2,3,0x4a5a3a,0x4a5a3a);
  for(const [x,h] of[[0,.9],[1.4,.5]])B(.5,h,.5,0xf4f0e8,3+x,1.2+h/2,2.6,{ns:true});
  // 태극기 비슷한 깃발 대신 단색 깃발, 시계
  B(2.2,1.4,.06,0xf4f4f4,0,3.6,-D/2+.1,{ns:true});B(.9,.9,.07,0xcc2f3f,0,3.6,-D/2+.14,{ns:true});B(.9,.9,.07,0x2a5fa8,0,3.2,-D/2+.14,{ns:true});
  B(.9,.9,.1,0xf6f6f6,5.2,4,-D/2+.1,{ns:true});
  const o=regScene('barracks',{root,cx,spots:{sit:{x:2.5,y:0,z:4.25,yaw:Math.PI},bed:{x:-4.2,y:1.2,z:-D/2+2.3},stand:{x:0,y:0,z:1.2,yaw:.6}},cam:{pos:[11.5,7.8,9],look:[-.4,1.4,-.6]},env:{hemi:.78,sun:.45},bg:0xdfe4d8});
  const l=new THREE.PointLight(0xfff4e0,.6,26);l.position.set(0,4,1);root.add(l);
  addNpc(o,4.2,-D/2+2.5,0,{pose:'sleep',y:1.4,outfit:FATIGUE,male:true,age:21});
  addNpc(o,1.2,3.05,Math.PI,{pose:'sit',outfit:FATIGUE,male:true,age:22});
  addNpc(o,-1,1.8,Math.PI-.5,{pose:'idle',outfit:FATIGUE,male:true,age:20});
})();

/* ---- 군대: 연병장 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,46,grassMat);
  B(30,.08,20,0xb09a6a,0,.04,2,{ns:true});
  const path=[[-12,9],[12,9],[12,-5],[-12,-5]];
  for(let i=-1;i<=1;i++)hutIn(root,i*10,-11,8,4,6,0x9aa08a,0x4a5a3a,{});
  hutIn(root,-22,3,6,3.6,10,0x9aa08a,0x4a5a3a,{ry:Math.PI/2});
  B(.3,9,.3,0xcfcfcf,16,4.5,-8);B(3,1.8,.06,0xf4f4f4,17.6,8.2,-8);B(1,1,.08,0xcc2f3f,17.4,8.4,-7.96,{ns:true});
  for(let i=0;i<30;i++)B(1.1,.9,.2,0x8a7a4a,-14+i,.45,13.5,{ns:true});   // 모래주머니 줄
  for(const [x,z] of[[16,6],[-17,8],[18,-2]])treeIn(root,x,z,1.2);
  const truck=new THREE.Group();truck.position.set(-16,0,-6);root.add(truck);box(5,1.6,2.4,0x4a5a3a,0,1.2,0,truck);box(1.8,1.7,2.3,0x3a4a2a,2.7,1.3,0,truck);for(const x of[-1.7,1.7,2.9])for(const z of[-1.2,1.2])box(.9,.9,.3,0x222,x,.45,z,truck);
  for(let i=0;i<7;i++)B(.2,.2,.2,0x9a9a8a,-18+i*.01,0,-14,{ns:true});
  const o=regScene('armyfield',{root,cx,big:true,spots:{stand:{x:0,y:0,z:4,yaw:.4}},cam:{pos:[15,12,17],look:[0,1,-1]},env:{hemi:.85,sun:.9},sky:true,path});
  /* 훈련 중인 대열 + 교관, 장애물 코스, 야전 천막 */
  for(const sx of[-1,1])for(let r=0;r<2;r++)for(let c=0;c<4;c++)addNpc(o,sx*(3+c*1.3),.2-r*1.6,0,{pose:'idle',outfit:FATIGUE,male:(c+r)%3!==0,age:20+c});
  addNpc(o,0,2,Math.PI,{pose:'wave',outfit:FATIGUE,male:true,age:34});
  for(let i=0;i<4;i++){const x=5+i*1.8;B(.14,.8,.14,0x7a5a3a,x,.4,3.4,{ns:true});B(.14,.8,.14,0x7a5a3a,x,.4,5,{ns:true});B(.12,.12,1.8,0xc8a060,x,.82,4.2,{ns:true})}
  for(let i=0;i<8;i++){const x=-9+(i%4)*1.05,z=3.6+Math.floor(i/4)*1.1;B(.8,.22,.8,0x1a1a1e,x,.19,z,{ns:true});B(.34,.23,.34,0xb09a6a,x,.2,z,{ns:true})}
  for(const x of[-6,6]){const t=new THREE.Group();t.position.set(x,0,-6.4);root.add(t);box(3.6,1.4,2.4,0x6a7a4a,0,.7,0,t);for(const s of[-1,1]){const r=box(2.1,.14,2.6,0x55653a,s*.95,1.72,0,t);r.rotation.z=-s*.34}box(.9,1.1,.06,0x2a3420,0,.55,1.22,t,{ns:true})}
  B(1.4,.6,.9,0x5a6a3a,9.6,.3,-1);B(1.2,.5,.8,0x6a7a4a,9.6,.85,-1);B(1.4,.6,.9,0x5a6a3a,11.2,.3,-1.6);
  for(const x of[-11.6,11.6]){B(.12,3.4,.12,0xcfcfcf,x,1.7,-3,{ns:true});B(1.3,.8,.06,0xcc2f3f,x+.7,2.9,-3,{ns:true})}
  for(let i=0;i<4;i++)addNpc(o,0,0,0,{path:[[-12,7.5-i*.01],[12,7.5],[12,-3.5],[-12,-3.5]],sp:1.9,d:i*1.6,lane:i*.0,outfit:FATIGUE,male:true,age:21});
})();
