/* ===== 놀기·데이트 장소: 볼링장 · 노래방 · 한강 · 인생네컷 · 놀이공원 · 보드게임 카페 · 영화관 · 레스토랑 · 쇼핑몰 · 클럽 · 포장마차 ===== */
const CASUAL=(top,bottom)=>({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});

/* ---- 볼링장: 레인 3줄, 핀, 네온 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=14,H=5;
  roomShell(root,W,D,H,0x4a3a2a,0x23233a,0x2a2a4a,'wood');
  glow(W-1,.14,.1,0xff4fd8,0,4.4,-D/2+.1,root);glow(W-1,.14,.1,0x4fd8ff,0,.7,-D/2+.1,root);
  canvasPlane(4,1,512,128,(c,w,h)=>{c.fillStyle='#14141f';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 70px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('볼링',w/2,h/2+4)},root,0,3.4,-D/2+.15);
  const pinsAt=[];
  for(let i=0;i<3;i++){const x=-5+i*5;B(3,.08,10,0xd8a860,x,.05,-.5);B(3.4,.14,.5,0x2a2a32,x,.1,-5.6);for(let r=0;r<4;r++)for(let k=0;k<=r;k++){const pn=B(.3,.7,.3,0xffffff,x+(k-r/2)*.5,.5,-5.2+r*.5);B(.3,.12,.3,0xcc2f3f,x+(k-r/2)*.5,.7,-5.2+r*.5,{ns:true});pinsAt.push(pn)}
    B(3.2,.7,1.4,0x3a3a4a,x,.35,5.8);glow(2,.12,.6,[0x4fd8ff,0xff4fd8,0x7aff9a][i],x,.75,5.8,root);for(let b=0;b<3;b++)meshIn(root,sphOf(.3),[0xcc2f3f,0x2a5fa8,0xe0b04a][b],x-.9+b*.9,1,5.8)}
  B(2,2.4,.3,0x15151c,-8.3,2.4,-4);glow(1.7,1.9,.05,0x4fd8ff,-8.3,2.4,-3.84,root);
  const o=regScene('bowling',{root,cx,spots:{stand:{x:-.2,y:0,z:4.3,yaw:0},bowl:{x:-.2,y:0,z:4.3,yaw:0}},cam:{pos:[11,7,10],look:[0,1.2,0]},env:{hemi:.5,sun:.22},bg:0x1a1a2c});
  const l=new THREE.PointLight(0xffe0ff,.7,30);l.position.set(0,4.4,2);root.add(l);
  addNpc(o,-5.2,4.4,Math.PI,{pose:'idle',male:false});addNpc(o,4.8,4.4,Math.PI,{pose:'idle'});addNpc(o,-7,3,.7,{pose:'idle',male:false,outfit:CASUAL(0xf0a8c0,0x5a6a98)});
  o.tick=(T,pose)=>{pinsAt.forEach((p,i)=>{p.rotation.z=pose==='bowl'&&(T%4)>2.2?Math.sin(T*9+i)*.9:0})};
})();
/* ---- 코인노래방 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
  roomShell(root,W,D,H,0x2a1f33,0x3a2a4a,0x1a1426,'carpet');
  B(3.6,2.2,.2,0x0e0e14,0,2.7,-D/2+.1);glow(3.3,1.9,.05,0x8a5aff,0,2.7,-D/2+.22,root);canvasPlane(3.2,1.6,320,160,(c,w,h)=>{c.fillStyle='#1b1030';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 30px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('♪ 오늘의 노래 ♪',w/2,44);c.fillStyle='#fff';c.font="24px Jua,'Malgun Gothic',sans-serif";c.fillText('너와 나의 계절',w/2,90);c.fillStyle='#7ad8ff';c.fillText('♬ ♪ ♬ ♪',w/2,130)},root,0,2.7,-D/2+.26);
  sofaPair(B,6,.7,1.4,0x4a2a5a,0,.35,2.4,.9,.3,.9,3.2);B(2,.12,1.2,0x3a2a4a,0,1.0,0);
  const mic=B(.12,.5,.12,0x222,.8,1.35,.1,{ns:true});B(.2,.2,.2,0xc0c0c8,.8,1.7,.1,{ns:true});
  const disco=meshIn(root,sphOf(.5),0xe8e8f4,0,3.9,.5,false);disco.material=new THREE.MeshBasicMaterial({color:0xe8e8f4});
  for(const [c,x,z] of[[0xff4fd8,-3,-2],[0x4fd8ff,3,-2],[0xffd23f,0,1]]){const l=new THREE.PointLight(c,.9,16);l.position.set(x,3.6,z);root.add(l)}
  const o=regScene('karaoke',{root,cx,spots:{stand:{x:.2,y:0,z:1.1,yaw:0},sit:{x:-1.5,y:0,z:2.5,yaw:Math.PI}},cam:{pos:[9,6.4,8],look:[0,1.4,0]},env:{hemi:.32,sun:.1},bg:0x12091c});
  addNpc(o,2,1.4,-.5,{pose:'idle',male:false,outfit:CASUAL(0xf0a8c0,0x4a4a56)});addNpc(o,1.4,2.5,Math.PI+.4,{pose:'sit',y:0});
  o.tick=(T)=>{disco.rotation.y=T*.8};
})();
/* ---- 한강: 잔디 소풍 · 노을 · 다리 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,50,grassMat);
  const river=new THREE.Mesh(geo(70,.1,16),mat(0x4a9ad8));river.position.set(0,.04,-13);root.add(river);B(70,.4,1.4,0xb0a890,0,.2,-4.6);
  B(60,1.2,1.4,0x8a8a92,0,5.4,-18);for(let i=0;i<8;i++)B(.8,5.2,1,0x7a7a82,-24+i*7,2.6,-18);   // 한강 다리
  const path=[[-10,5],[10,5],[10,-1],[-10,-1]];
  B(26,.08,2.4,0xe2c9a0,0,.07,6.5,{ns:true});B(26,.08,2.4,0xe2c9a0,0,.07,-2.5,{ns:true});
  // 돗자리 + 치킨·맥주
  B(4,.06,3,0xe85a7a,-3,.1,2.5,{ns:true});B(4,.06,1.2,0xf4f0e0,-3,.11,2.5,{ns:true});
  for(let i=0;i<3;i++){B(.8,.4,.7,0xd9852a,-3.8+i*.9,.35,2.6,{ns:true});B(.25,.5,.25,0xe0b04a,-3.5+i*.6,.4,3.3,{ns:true})}
  for(const [x,z,s] of[[-14,8,1.3],[14,8,1.2],[-18,0,1.1],[17,-2,1.2],[0,11,1.2]])treeIn(root,x,z,s);
  for(const [x,z,c] of[[5,3,0x4a7acc],[8,6,0xcc4a4a]]){B(3,.06,2.4,c,x,.1,z,{ns:true})}
  lampIn(root,-10,7.4);lampIn(root,10,-3.6);benchIn(root,7,-2.2,Math.PI);
  const o=regScene('hangang',{root,cx,big:true,spots:{stand:{x:-3,y:0,z:5,yaw:Math.PI},sit:{x:-3.6,y:0,z:2.6,yaw:0,h:.55}},cam:{pos:[13,9,15],look:[-1,1,1]},env:{hemi:.8,sun:.8},bg:0xf6c8a8,path});
  addNpc(o,-2.2,2.5,-1.6,{pose:'sit',male:false,age:21});addNpc(o,-3.2,1.2,Math.PI-.4,{pose:'sit',age:22});
  addNpc(o,0,0,0,{path:[[-10,5.6],[10,5.6],[10,-1.4],[-10,-1.4]],sp:1.4,d:5,male:false});addNpc(o,6.5,3.4,.5,{pose:'idle',age:30,male:false});
})();
/* ---- 인생네컷 부스 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
  roomShell(root,W,D,H,0xf4dcec,0xfff0f6,0xf0b8d0,'checker');
  for(const [x,c] of[[-2.6,0xff8fb8],[2.6,0x8fd3ff]]){B(3,3.6,.3,c,x,1.8,-D/2+.7);B(3,.3,2,c,x,3.6,-D/2+1.6);B(.3,3.6,2,c,x-1.4,1.8,-D/2+1.6);B(.3,3.6,2,c,x+1.4,1.8,-D/2+1.6);B(2.4,3,.14,0xfff0f6,x,1.6,-D/2+.9);glow(1.1,.8,.05,0xffe0f0,x,2.3,-D/2+.82,root)}
  canvasPlane(5,1,640,128,(c,w,h)=>{c.fillStyle='#ff8fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 64px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('인생네컷',w/2,h/2+4)},root,0,4.1,-D/2+.15);
  for(let i=0;i<4;i++)B(.9,1.2,.05,[0xffd0e0,0xd0e8ff,0xfff0b0,0xd8f0d0][i],-4.5+i*.6,2.6-Math.floor(i/2)*.0,-D/2+.1,{ns:true});
  for(const [x,c] of[[-4,0xff8fb8],[4,0x8fd3ff],[0,0xffe08a]]){B(.8,.2,.5,c,x,.8+0,3,{ns:true})}
  B(2.2,.1,.5,0xf6f6f6,0,1.1,-1,{ns:true});for(let i=0;i<5;i++)B(.3,.3,.3,[0xff8fb8,0xffe08a,0x8fd3ff,0xb8e6a0,0xd8a8ff][i],-.8+i*.4,1.3,-1,{ns:true});
  const o=regScene('photobooth',{root,cx,spots:{stand:{x:-2.6,y:0,z:-1.2,yaw:0}},cam:{pos:[9.5,6.2,8.2],look:[0,1.6,-1.4]},env:{hemi:.85,sun:.5},bg:0xfde8f2});
  const fl=new THREE.PointLight(0xfff4f8,.4,18);fl.position.set(-2.6,3,-1);root.add(fl);o.fl=fl;
  addNpc(o,2.6,-1.2,0,{pose:'idle',male:false,age:21});
  o.tick=(T,pose)=>{fl.intensity=pose==='peace'?(Math.sin(T*3.2)>.88?3.5:.5):.5};
})();
/* ---- 놀이공원: 대관람차 · 회전목마 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,66,50,0xe0d4b0,0,'concrete');B(30,.08,6,0xf0e4c0,0,.06,4,{ns:true});
  const wheel=new THREE.Group();wheel.position.set(-6,8.2,-10);root.add(wheel);
  B(.5,.5,.5,0xcc2f3f,0,0,0,wheel);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,sp=box(.14,7.2,.14,0xffffff,0,0,0,wheel);sp.rotation.z=a;const g=box(1.2,1,1,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a][i%4],Math.sin(a)*3.6,Math.cos(a)*3.6,0,wheel)}
  B(.5,8,.5,0x888,-8,4,-10);B(.5,8,.5,0x888,-4,4,-10);B(.5,8,.5,0x888,-6,4,-11);
  const car=new THREE.Group();car.position.set(8,0,-4);root.add(car);const spin=new THREE.Group();car.add(spin);box(5,.3,5,0xe8b84a,0,.15,0,car);meshIn(car,coneOf(3.6,1.4,16),0xcc2f3f,0,4.2,0);box(.2,3.4,.2,0xfff,0,1.9,0,car);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2,h=new THREE.Group();h.position.set(Math.sin(a)*1.8,0,Math.cos(a)*1.8);spin.add(h);box(.12,2.6,.12,0xcaa75a,0,1.5,0,h);box(.9,.5,.5,0xffffff,0,1.2,0,h);}
  for(let i=0;i<9;i++){const x=-14+i*3.5;B(.3,2.4,.3,0xcc4a4a,x,1.2,-6,{ns:true});glow(.5,.5,.5,[0xff8fb8,0xffd23f,0x8fd3ff][i%3],x,2.6,-6,root)}
  for(let i=0;i<6;i++){const x=-12+i*2,y=3+(i%2);const bal=meshIn(root,sphOf(.5),[0xff4a6a,0xffd23f,0x4aa0ff,0x4add8a][i%4],x,y,6);B(.03,y-.4,.03,0xdddddd,x,y/2,6,{ns:true})}
  B(2,1.4,1.2,0xcc2f3f,12,.7,3);B(2.2,.2,1.4,0xf6f6f6,12,1.5,3,{ns:true});meshIn(root,coneOf(.9,1,8),0xffd23f,12,2.2,3);
  for(const [x,z,s] of[[-18,6,1.1],[18,4,1.2],[16,-9,1.1]])treeIn(root,x,z,s);
  const o=regScene('amuse',{root,cx,big:true,spots:{stand:{x:-2,y:0,z:4,yaw:.5}},cam:{pos:[15,10,16],look:[0,2,-1]},env:{hemi:.9,sun:.9},bg:0xbfe4ff,path:[[-10,4],[10,4],[10,0],[-10,0]]});
  addNpc(o,0,0,0,{path:[[-10,4.8],[10,4.8],[10,.4],[-10,.4]],sp:1.3,d:4,male:false});addNpc(o,4,5,3,{pose:'idle',age:22});addNpc(o,-8,2,1.2,{pose:'idle',male:false,age:19});
  o.tick=(T)=>{wheel.rotation.z=T*.25;spin.rotation.y=T*.7};
})();
/* ---- 보드게임·방탈출 카페 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=13,D=10,H=4.6;
  roomShell(root,W,D,H,0xb08a5a,0x3a2f4a,0x2a2238,'wood');
  for(let r=0;r<3;r++){B(7,.12,.9,0x6a4a2a,-1.5,1.2+r*1.1,-D/2+.6);for(let i=0;i<10;i++)B(.55,.8,.7,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc][(i+r)%5],-4.5+i*.62,1.65+r*1.1,-D/2+.6,{ns:true})}
  for(const [x,z] of[[-3,.5],[2.5,1],[-.5,3.6]]){B(2.4,.12,2.4,0x8a5a2b,x,1,z);B(.2,.95,.2,0x5a3a22,x,.5,z,{ns:true});B(1.8,.04,1.8,0x2f6a4a,x,1.08,z,{ns:true});for(let i=0;i<6;i++)B(.3,.14,.3,[0xcc4a4a,0x4a7acc,0xe0b04a][i%3],x-.6+(i%3)*.5,1.2,z-.5+Math.floor(i/3)*.5,{ns:true});
    for(const dz of[-1.5,1.5])chair(root,x,z+dz,0x6a3a22,0x6a3a22)}
  B(.1,2,.1,0xffe9a0,5,2,-3.5,{ns:true});glow(.4,.4,.4,0xffe9a0,5,3.2,-3.5,root);
  const o=regScene('boardcafe',{root,cx,spots:{sit:{x:-3,y:0,z:2,yaw:Math.PI},stand:{x:5,y:0,z:1,yaw:.5}},cam:{pos:[11,7.4,9.2],look:[-.4,1.4,0]},env:{hemi:.62,sun:.3},bg:0x2a2238});
  const l=new THREE.PointLight(0xffe0a0,.8,26);l.position.set(0,4,1);root.add(l);
  const bn0=addNpc(o,-3,-1,0,{pose:'sit',male:false});addNpc(o,2.5,-.5,0,{pose:'sit'});addNpc(o,2.5,2.5,Math.PI,{pose:'sit',male:false});addNpc(o,-.5,5.1,Math.PI,{pose:'sit'});
  o.couple={side:0,back:-3,turn:true};o.coupleHide=[bn0];   // 연인이 있으면 탁자 맞은편에 앉아 서로 마주 본다
})();
/* ---- 영화관 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=12,H=6;
  roomShell(root,W,D,H,0x3a1a22,0x1e1218,0x2a1a22,'carpet');
  B(10,5,.3,0xf4f4f0,0,3.4,-D/2+.2);glow(9.6,4.6,.05,0x6a8ab8,0,3.4,-D/2+.38,root);
  const seats=[];for(let r=0;r<5;r++)for(let c=-3;c<=3;c++){if(c===0)continue;const x=c*1.6,z=-.5+r*1.9,y=r*.35;B(.9,.2+y*.0,.54,0x9a2a3a,x,.5+y,z+.19);B(.9,.9,.16,0x9a2a3a,x,1.1+y,z+.44);B(.4,.42,.3,0x1a0f14,x,.21+y,z+.25,{ns:true});seats.push({x,z:z+.05,y:y+.1,r,c})}
  for(let r=1;r<5;r++)for(const s of[-1,1])B(5.4,r*.35-.05,1.9,0x2a1a22,s*3.5,(r*.35-.05)/2,-.5+r*1.9);   // 뒷줄일수록 한 단씩 높은 바닥
  const me=seats.find(s=>s.r===2&&s.c===-1);
  const o=regScene('cinema',{root,cx,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI,h:.55+me.y},stand:{x:0,y:0,z:D/2-1.5,yaw:Math.PI}},cam:{pos:[1.2,7.8,9.2],look:[-2.4,1,3.2]},env:{hemi:.3,sun:.1},bg:0x120a0e});
  const l=new THREE.PointLight(0x8ab8ff,.9,24);l.position.set(0,4.4,-3);root.add(l);
  o.couple={side:1.6,back:0};for(const s of seats){if(s===me||(s.r===2&&s.c===-2))continue;if(RND()<.45)addNpc(o,s.x,s.z,Math.PI,{pose:'sit',y:s.y-.15,age:Math.round(rand(16,40))})}
})();
/* ---- 레스토랑: 기념일 · 데이트 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.6;
  roomShell(root,W,D,H,0x5a3a2a,0x6a2a3a,0x3a1a1a,'wood');
  B(4,2.6,.2,0x15151c,2,2.9,-D/2+.1);glow(3.7,2.3,.05,0x1a2a58,2,2.9,-D/2+.2,root);for(const [x,h] of[[.8,1.2],[1.5,2],[2.2,1.5],[2.9,2.2],[3.4,1.1]])glow(.4,h,.04,0xffd870,x,1.8+h/2,-D/2+.24,root);
  for(const [x,z,s] of[[-2.6,1.2,0],[3,2.6,0]]){B(2,.12,2,0xf4f0e0,x,1,z);B(.2,.95,.2,0x5a3a22,x,.5,z,{ns:true});glow(.12,.34,.12,0xffa830,x,1.3,z,root);B(.5,.4,.5,0xf6f6f6,x+.4,1.2,z+.2,{ns:true});meshIn(root,coneOf(.22,.3,8),0xff8fb8,x+.4,1.55,z+.2)
    chair(root,x,z+1.3,0x7a2a3a,0x7a2a3a);chair(root,x,z-1.3,0x7a2a3a,0x7a2a3a)}
  const o=regScene('restaurant',{root,cx,spots:{sit:{x:-2.6,y:0,z:2.5,yaw:Math.PI},stand:{x:0,y:0,z:4,yaw:.4}},cam:{pos:[10,6.6,8],look:[-.4,1.4,.6]},env:{hemi:.4,sun:.15},bg:0x2a1418});
  const l=new THREE.PointLight(0xffc888,.9,22);l.position.set(0,3.8,1);root.add(l);
  o.couple={side:0,back:-2.65,turn:true};o.coupleHide=[addNpc(o,-2.6,-.15,0,{pose:'sit',male:false,age:23,outfit:CASUAL(0xd9a0b8,0x4a4a56)})];addNpc(o,3,1.3,Math.PI,{pose:'sit',male:false,age:30});addNpc(o,3,3.9,0,{pose:'sit',age:32});
})();
/* ---- 쇼핑몰: 아트리움 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=20,D=14,H=7;
  roomShell(root,W,D,H,0xe8e4dc,0xf6f2ec,0xcfc8b8,'tile');
  const cols=[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc,0xff8fb8];
  for(let i=0;i<6;i++){const x=-7.5+i*3;B(2.8,3.6,.3,cols[i],x,1.8,-D/2+.4);B(2,1.6,.1,0xdfeaf2,x,1.6,-D/2+.6,{ns:true});canvasPlane(2.4,.6,240,60,(c,w,h)=>{c.fillStyle='#fff';c.font="bold 34px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(['패션','신발','카페','서점','게임','화장품'][i],w/2,h/2)},root,x,3.4,-D/2+.58)}
  B(20,.3,3,0xc8c0b0,0,5,-D/2+1.5);B(.4,1.4,6,0x8a8a92,-W/2+1,.7,3);   // 2층 난간 · 벤치
  for(const x of[-4,4])B(2.4,.5,2.4,0x8a6a4a,x,.25,2);for(const x of[-4,4])meshIn(root,sphOf(.9),0x3f9a4a,x,1.2,2);
  B(2,.14,5,0x9a9aa2,8.5,1.4,-2);B(.1,2,5,0xc0c0c8,7.6,2,-2,{ns:true});   // 에스컬레이터
  const o=regScene('mall',{root,cx,spots:{stand:{x:-1,y:0,z:4,yaw:.5}},cam:{pos:[13,9.4,11],look:[0,1.8,-.4]},env:{hemi:.88,sun:.5},bg:0xeae6de,path:[[-8,4],[8,4],[8,-1],[-8,-1]]});
  const l=new THREE.PointLight(0xfff4e0,.6,40);l.position.set(0,6,1);root.add(l);
  addNpc(o,0,0,0,{path:[[-8,4.6],[8,4.6],[8,-.6],[-8,-.6]],sp:1.4,d:3,male:false});addNpc(o,0,0,0,{path:[[8,3.4],[-8,3.4],[-8,-1.4],[8,-1.4]],sp:1.2,d:10});addNpc(o,4,1,2,{pose:'idle',male:false});
})();
/* ---- 클럽 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=11,H=5.4;
  roomShell(root,W,D,H,0x1c1428,0x120c1c,0x2a1c3a,'checker');
  B(5,.8,2,0x2a2a38,0,.4,-D/2+1.5);B(3,1,.8,0x0e0e14,0,1.3,-D/2+1.4);glow(2.6,.14,.06,0x4fd8ff,0,1.8,-D/2+1.0,root);glow(.14,3.4,.06,0xff4fd8,-3,2.2,-D/2+.2,root);glow(.14,3.4,.06,0x4fd8ff,3,2.2,-D/2+.2,root);
  const lights=[];for(const [c,x,z] of[[0xff4fd8,-4,-2],[0x4fd8ff,4,-2],[0xffd23f,0,2],[0x7aff9a,-4,3],[0x8a5aff,4,3]]){const l=new THREE.PointLight(c,1.1,16);l.position.set(x,4,z);root.add(l);lights.push(l)}
  B(2.4,.7,.9,0x3a2a4a,-5.2,.35,3);B(.9,.7,2.4,0x3a2a4a,5.6,.35,1);for(const [x,z] of[[4.8,3.6],[-4.6,-1]]){B(.6,.12,.6,0x5a4a6a,x,1,z);B(.1,.95,.1,0x888,x,.5,z,{ns:true})}
  const o=regScene('club',{root,cx,spots:{stand:{x:0,y:0,z:1.6,yaw:Math.PI},dance:{x:0,y:0,z:1.6,yaw:Math.PI}},cam:{pos:[11,7.4,9],look:[0,1.4,-.2]},env:{hemi:.28,sun:.08},bg:0x0c0814});
  for(const [x,z,m] of[[-2,0,false],[2.2,.4,true],[-1.2,3.2,true],[3.2,2.6,false],[-3.4,1.6,false]])addNpc(o,x,z,Math.PI+(x*.1),{pose:'dance',male:m,age:Math.round(rand(20,28)),outfit:CASUAL(pick1([0x222222,0xcc2f6a,0x2a5fa8,0xe0b04a]),0x15151c)});
  addNpc(o,0,-D/2+.85,0,{pose:'dance',y:.8,age:26});
  o.tick=(T)=>{lights.forEach((l,i)=>{l.intensity=.7+Math.abs(Math.sin(T*3+i))*1.2})};
})();
/* ---- 포장마차·헌팅포차 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  const roofM=new THREE.MeshLambertMaterial({color:0xf2f0e8,transparent:true,opacity:.25});
  ground(root,56,40,0x5a5a62,0,'asphalt');B(40,.1,4,0x8a8a92,0,.07,5,{ns:true});
  for(let i=0;i<3;i++){const x=-8+i*8;B(6,.2,5,roofM,x,3.4,-2,{ns:true});B(.15,3.4,.15,0x888,x-2.8,1.7,-4.4,{ns:true});B(.15,3.4,.15,0x888,x+2.8,1.7,-4.4,{ns:true});B(.15,3.4,.15,0x888,x-2.8,1.7,.4,{ns:true});B(.15,3.4,.15,0x888,x+2.8,1.7,.4,{ns:true});
    for(const [dx,dz] of[[-1.4,-1],[1.4,-1],[-1.4,.7],[1.4,.7]]){B(1.2,.1,1.2,0xe85a3a,x+dx,.9,-2+dz);B(.15,.85,.15,0x444,x+dx,.45,-2+dz,{ns:true});B(.5,.4,.4,0xf0e4b0,x+dx,1.15,-2+dz,{ns:true});chair(root,x+dx,-2+dz+.9,0x3a6fb0,0x3a6fb0)}
    for(let k=0;k<6;k++)glow(.3,.3,.3,[0xffd23f,0xff4a4a,0xffffff][k%3],x-2.5+k,3.2,.6,root)}
  for(const x of[-14,14])lampIn(root,x,7);
  const o=regScene('pocha',{root,cx,big:true,spots:{sit:{x:-9.4,y:0,z:-1.1,yaw:Math.PI,h:.54},stand:{x:-4,y:0,z:3.4,yaw:Math.PI}},cam:{pos:[2,10,10],look:[-5,.8,-1]},env:{hemi:.4,sun:.18},bg:0x141a33});
  for(const [x,z,m] of[[-6.6,-2.1,true],[-1.4,-.4,false],[6.6,-2.1,true],[1.4,-.4,true],[9.4,-.4,false]])addNpc(o,x,z,Math.PI,{pose:'sit',male:m,age:Math.round(rand(21,30))});
})();
