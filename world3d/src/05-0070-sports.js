/* ===== 운동 구역 6곳: 헬스장 · 축구 · 야구 · 농구 · 수영 · 달리기 =====
 * 키는 sport_gym / sport_soccer / sport_baseball / sport_basketball / sport_swim / sport_run.
 * o.tick(T,pose,me) 로 공·소품을 움직인다. */
function sportZone(key,gcol,bg,w,d,cam,build,path){
  const {root,cx}=newRoot(),B=Bx(root);
  if(gcol!==null)ground(root,w,d,gcol);
  const o=regScene(key,{root,cx,big:true,spots:{stand:{x:0,y:0,z:4,yaw:.4}},cam:cam||{pos:[14,11,16],look:[0,1.2,0]},env:{hemi:.85,sun:.9},bg,path});
  build(root,B,o,cx);return o;
}
const lineB=(B,w,d,x,z)=>B(w,.04,d,0xffffff,x,.1,z,{ns:true});

/* 헬스장 (단면 방) */
(function(){
  const {root,cx}=newRoot();const W=16,D=12,H=5.2,B=roomShell(root,W,D,H,0x3a3a44,0xdfe3ea,0x5a5a66,'carpet');
  B(W-1,1.2,.1,0x8ec9ee,0,2.4,-D/2+.1,{ns:true});   // 거울 벽
  for(let i=0;i<6;i++)B(.06,1.3,.04,0xffffff,-6+i*2.4,2.4,-D/2+.16,{ns:true});
  B(W-3,.9,.12,0xcc2f3f,0,4.5,-D/2+.1,{ns:true});
  // 러닝머신 2대
  for(const x of[-5,-1.8]){B(1.2,.3,3,0x2a2a32,x,.35,-2.4);B(1.1,.04,2.8,0x15151c,x,.52,-2.4,{ns:true});B(.1,1.6,.1,0x888,x-.5,1.3,-3.8);B(.1,1.6,.1,0x888,x+.5,1.3,-3.8);B(1.2,.5,.3,0x2a2a32,x,2.1,-3.8);glow(.9,.3,.05,0x4fd8ff,x,2.1,-3.62,root)}
  // 벤치프레스
  B(.5,.6,2,0x3a3a44,3.8,.3,-.4);B(1.1,.3,3,0x15151c,3.8,.75,-.4);B(.12,1.4,.12,0x888,2.8,1.4,-1.6);B(.12,1.4,.12,0x888,4.8,1.4,-1.6);B(3.2,.14,.14,0xcfcfcf,3.8,2.2,-1.6);B(.5,.9,.5,0x222,2.4,2.2,-1.6,{ns:true});B(.5,.9,.5,0x222,5.2,2.2,-1.6,{ns:true});
  // 덤벨 선반 · 매트
  B(5,1.4,.9,0x2a2a32,-4.5,.7,-5.2);for(let i=0;i<7;i++){B(.5,.4,.5,[0xcc4a4a,0x4a7acc,0xe0b04a][i%3],-6.4+i*.65,1.6,-5.2,{ns:true})}
  B(4,.06,3,0x5a6a98,-3,.03,2.8,{ns:true});B(4,.06,3,0x6a8ab8,2,.03,3,{ns:true});
  const o=regScene('sport_gym',{root,cx,spots:{stand:{x:-3,y:0,z:2.8,yaw:.6}},cam:{pos:[11.5,7.8,10],look:[-.6,1.4,.4]},env:{hemi:.75,sun:.4},bg:0x3a3a44});
  const l=new THREE.PointLight(0xfff4e0,.9,30);l.position.set(0,4.5,1);root.add(l);
  addNpc(o,-1.8,-1.2,Math.PI,{pose:'walk',age:24});addNpc(o,3.8,-3.2,0,{pose:'idle',age:25,male:false});
})();
/* 축구장 */
sportZone('sport_soccer',grassMat,null,56,40,{pos:[15,12,17],look:[0,1,0]},(root,B,o)=>{
  B(32,.05,20,0x5aaa4a,0,.08,0,{ns:true});lineB(B,30,.15,0,10);lineB(B,30,.15,0,-10);lineB(B,.15,20,15,0);lineB(B,.15,20,-15,0);lineB(B,.15,20,0,0);
  meshIn(root,cylOf(3,3,.04,24),0xffffff,0,.12,0,false).scale.set(1,1,1);meshIn(root,cylOf(2.9,2.9,.06,24),0x5aaa4a,0,.13,0,false);
  for(const s of[-1,1]){B(.2,2.4,.2,0xf6f6f6,s*15.2,1.2,-2.2);B(.2,2.4,.2,0xf6f6f6,s*15.2,1.2,2.2);B(.2,.2,4.6,0xf6f6f6,s*15.2,2.4,0);B(1.6,.05,4.4,0xe8e8e8,s*16,1.2,0,{ns:true})}
  for(const [x,z] of[[-4,12],[4,12]])benchIn(root,x,z,Math.PI);for(const [x,z] of[[-20,8],[20,-8],[-20,-8],[20,8]])treeIn(root,x,z,1.2);
  const ball=meshIn(root,sphOf(.45),0xf6f6f6,3,.45,2);o.ball=ball;
  o.tick=(T,pose)=>{const k=(T*.9)%1;ball.position.set(3+Math.sin(T*.9)*2.2*(pose==='kick'?1:0),.45+Math.abs(Math.sin(T*3))*(pose==='kick'?.5:0),2-k*(pose==='kick'?0:0))};
  o.spots.kick={x:1,y:0,z:2.5,yaw:Math.PI/2};
  addNpc(o,-6,-3,1.5,{pose:'walk',outfit:{top:0xcc2f3f,bottom:0xffffff,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222}});addNpc(o,6,-2,-1.5,{pose:'idle',outfit:{top:0x2a5fa8,bottom:0xffffff,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222}});
});
/* 야구장 */
sportZone('sport_baseball',grassMat,null,60,44,{pos:[13,10,15],look:[0,1,-2]},(root,B,o)=>{
  const dirt=0xc0956a;
  B(18,.06,18,dirt,0,.06,-2,{ns:true});B(10,.07,10,0x5aaa4a,0,.1,-3,{ns:true});
  for(const [x,z] of[[0,5],[-6.2,-1],[6.2,-1],[0,-8.4]]){B(1.1,.14,1.1,0xffffff,x,.17,z,{ns:true})}
  B(1.4,.1,.6,0xffffff,0,.16,-3,{ns:true});meshIn(root,cylOf(1.4,1.4,.06,16),dirt,0,.1,-3,false);
  // 펜스 · 외야
  B(40,2,.3,0x2a5a3a,0,1,-17);B(.3,2,22,0x2a5a3a,-20,1,-6);B(.3,2,22,0x2a5a3a,20,1,-6);for(let i=0;i<10;i++)B(3,.6,.12,0xffd23f,-18+i*4,2.3,-16.8,{ns:true});
  for(const s of[-1,1])B(3,.8,5,0x9a9a90,s*10,.4,9);
  B(.12,2.6,.12,0xffd23f,-2.6,1.3,-1.6);B(.12,2.6,.12,0xffd23f,2.6,1.3,-1.6);
  const ball=meshIn(root,sphOf(.22),0xffffff,0,1.4,-3);o.tick=(T,pose)=>{ball.position.set(Math.sin(T*2)*(pose==='swing'?4:0),1.4+(pose==='swing'?Math.abs(Math.sin(T*2))*2.2:0),-3-(pose==='swing'?(Math.sin(T*2)+1)*3:0))};
  o.spots.stand={x:0,y:0,z:5.8,yaw:Math.PI};o.cam={pos:[11,8.5,13],look:[0,1.2,0]};
  addNpc(o,0,-3.4,0,{pose:'idle',outfit:{top:0xffffff,bottom:0xffffff,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:0x2a5fa8}});addNpc(o,-6,-1.6,1,{pose:'idle',outfit:{top:0x2a5fa8,bottom:0xffffff,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:0x2a5fa8}});
});
/* 농구 코트 (야외) */
sportZone('sport_basketball',0x8a8a92,0xcfe4f6,50,40,{pos:[14,10,14],look:[0,1.4,0]},(root,B,o)=>{
  B(24,.08,14,0xd0782a,0,.06,0,{ns:true});lineB(B,22,.15,0,6.4);lineB(B,22,.15,0,-6.4);lineB(B,.15,13,11,0);lineB(B,.15,13,-11,0);lineB(B,.15,13,0,0);meshIn(root,cylOf(1.8,1.8,.04,20),0xffffff,0,.1,0,false);meshIn(root,cylOf(1.7,1.7,.06,20),0xd0782a,0,.11,0,false);
  for(const s of[-1,1]){B(.2,4.4,.2,0x555,s*11.6,2.2,0);B(.15,.15,1.6,0x555,s*11,4.2,0);B(.15,1.8,2.6,0xffffff,s*10.6,4.6,0);B(.15,.9,1.2,0xcc3a2a,s*10.5,4.4,0,{ns:true});B(.15,.15,1.2,0xff7a2a,s*10.1,4.1,0,{ns:true})}
  B(34,2.6,.3,0x4a4a52,0,1.3,-9);B(.3,2.6,18,0x4a4a52,-17,1.3,0);for(const [x,z] of[[-14,8],[14,8],[16,-6]])treeIn(root,x,z,1.2);benchIn(root,-5,8,Math.PI);benchIn(root,5,8,Math.PI);
  const ball=meshIn(root,sphOf(.4),0xe07a2a,2,.4,2);o.tick=(T,pose)=>{const k=(T*1.1)%1,up=pose==='shoot';ball.position.set(up?lerp(0,10.1,k):2,up?.8+Math.sin(k*Math.PI)*5.2:.4+Math.abs(Math.sin(T*4))*.9,up?lerp(2,0,k):2)};
  o.spots.stand={x:3,y:0,z:2,yaw:Math.PI/2};
  addNpc(o,-4,-1,1.2,{pose:'walk',outfit:{top:0xcc2f3f,bottom:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xffffff}});
});
/* 수영장 */
sportZone('sport_swim',0xd8d4c6,0xcfe8f4,52,40,{pos:[13,10,13],look:[0,.6,-1]},(root,B,o)=>{
  const water=new THREE.Mesh(geo(22,.1,12),new THREE.MeshLambertMaterial({color:0x4fb8f0,transparent:true,opacity:.88}));water.position.set(0,.35,-1);root.add(water);o.water=water;
  B(23,.7,.5,0xf4f4f0,0,.35,-7.4);B(23,.7,.5,0xf4f4f0,0,.35,5.4);B(.5,.7,13,0xf4f4f0,-11.4,.35,-1);B(.5,.7,13,0xf4f4f0,11.4,.35,-1);
  for(let i=0;i<5;i++){const z=-5+i*2.4;for(let k=0;k<22;k++)B(.5,.14,.14,k%2?0xcc4a4a:0xf4f4f0,-10.5+k,.48,z,{ns:true})}
  for(const x of[-8,0,8]){B(2.4,.12,1,0xe8e8e0,x,.2,8);B(1.6,.14,.6,0xe8b84a,x,.25,10,{ns:true})}
  B(1,2,.8,0x888,-10,1.4,-8);B(1.5,.14,.6,0xe8e8e0,-10,2.2,-7.6);
  for(const [x,z,c] of[[-4,8.2,0xcc4a4a],[6,7.6,0x4a7acc]]){B(.1,2,.1,0x555,x,1,z,{ns:true});meshIn(root,coneOf(1.6,.8,10),c,x,2.1,z)}
  for(const [x,z] of[[-15,6],[15,6],[-15,-9],[15,-9]])palmIn(root,x,z,1);
  o.spots.stand={x:-3,y:0,z:7,yaw:Math.PI};o.spots.swim={x:-9,y:.62,z:-2.4};
  o.tick=(T,pose)=>{water.position.y=.35+Math.sin(T*1.6)*.02};
  addNpc(o,4,8,Math.PI,{pose:'idle',male:false});
});
/* 달리기: 강변 트랙 */
sportZone('sport_run',grassMat,null,64,44,{pos:[16,12,16],look:[0,1,0]},(root,B,o)=>{
  const path=[[-12,5],[12,5],[12,-4],[-12,-4]];
  B(28,.12,3,0xc0572a,0,.07,5,{ns:true});B(28,.12,3,0xc0572a,0,.07,-4,{ns:true});B(3,.12,12,0xc0572a,-12,.07,.5,{ns:true});B(3,.12,12,0xc0572a,12,.07,.5,{ns:true});
  for(let i=0;i<12;i++){B(.08,.04,3,0xffffff,-12+i*2.2,.14,5,{ns:true})}
  const river=new THREE.Mesh(geo(70,.1,10),mat(0x4fb8f0));river.position.set(0,.05,-14);root.add(river);B(70,.4,1,0xb0a890,0,.2,-8.6);
  for(const [x,z] of[[-16,8],[-6,9],[8,9],[16,8],[-17,-5],[17,-5]])treeIn(root,x,z,1.2);lampIn(root,-8,7.4);lampIn(root,8,-6);
  benchIn(root,0,2,0);
  o.path=path;o.spots.stand={x:-6,y:0,z:5,yaw:Math.PI/2};
  addNpc(o,0,0,0,{path:[[-12,4.4],[12,4.4],[12,-3.4],[-12,-3.4]],sp:3,d:6,outfit:{top:0xe0a050,bottom:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xffffff}});addNpc(o,0,0,0,{path:[[12,5.6],[-12,5.6],[-12,-4.6],[12,-4.6]],sp:2.2,d:14,male:false,outfit:{top:0xf0a8c0,bottom:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xffffff}});
},[[-12,5],[12,5],[12,-4],[-12,-4]]);
