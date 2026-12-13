/* ===== 병원 3곳(대기실 · 진료실 · 동물병원) + 종교 5곳(교회 · 성당 · 산사 · 선방 · 사이비 강당) ===== */
const DOC_OUT={top:0xffffff,jacket:0xffffff,bottom:0x3a4a6a,tie:null,skirt:false,ribbon:null,shoe:0xf4f4f4};
const ROBE_DARK={top:0x1e1e24,jacket:null,bottom:0x1e1e24,tie:null,skirt:false,ribbon:null,shoe:0x15151c};
const ROBE_MONK={top:0x8a8a7a,jacket:null,bottom:0x8a8a7a,tie:null,skirt:false,ribbon:null,shoe:0x6a6a5a,bald:true};
const ROBE_WHITE={top:0xf2f2f2,jacket:null,bottom:0xf2f2f2,tie:null,skirt:false,ribbon:null,shoe:0xf2f2f2};

/* ---- 병원 대기실 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=11,H=4.8;
  roomShell(root,W,D,H,0xdfe8e8,0xf4f8f8,0xc8d4d4,'tile');
  B(5,1.2,1.4,0xf4f8f8,-3,.6,-3.8);B(5.2,.12,1.6,0x9ab8c8,-3,1.26,-3.8);B(1.2,.8,.1,0x15151c,-4,1.8,-4.1);glow(1,.6,.04,0x7bdcff,-4,1.8,-4.04,root);
  B(.3,1.2,.1,0x2f9a8a,-3,4.2,-D/2+.1,{ns:true});B(1.2,.3,.1,0x2f9a8a,-3,4.2,-D/2+.1,{ns:true});
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=-1+c*3.2,z=0+r*2.8;B(2.6,.14,.8,0x9ab8c8,x,.55,z);B(2.6,.7,.12,0x9ab8c8,x,.95,z+.4);for(const dx of[-1.1,1.1])B(.14,.5,.6,0x5a6a7a,x+dx,.25,z,{ns:true})}
  B(.9,.9,.1,0xf6f6f6,5.8,4.2,-D/2+.1,{ns:true});B(.06,.34,.04,0x222,5.8,4.3,-D/2+.16,{ns:true});
  B(.8,1.4,.8,0xdfe8f0,7.2,.7,-4);B(.5,.6,.5,0x6ab8e8,7.2,1.7,-4,{ns:true});B(1,.9,1,0xb06a3a,-7,.45,3);B(1.4,1.6,1.4,0x3f9a4a,-7,1.7,3);
  const o=regScene('hospital',{root,cx,spots:{sit:{x:2.2,y:0,z:3.2,yaw:Math.PI},stand:{x:-6,y:0,z:-1.5,yaw:.6}},cam:{pos:[12.5,8.4,10],look:[0,1.4,-.4]},env:{hemi:.85,sun:.5},bg:0xe8eef0});
  const l=new THREE.PointLight(0xf4fcff,.6,28);l.position.set(0,4.4,1);root.add(l);
  addNpc(o,-3,-5.2,0,{job:'간호사',pose:'idle',age:25,male:false,outfit:{top:0xffffff,jacket:0xf4a8c0,bottom:0xf4a8c0,skirt:true,tie:null,ribbon:null,shoe:0xf4f4f4}});
  addNpc(o,-1.2,3.2,Math.PI,{pose:'sit',age:24});addNpc(o,5.2,3.2,Math.PI,{pose:'sit',age:23,male:false});
})();
/* ---- 진료실 · 동물병원 ---- */
function clinicRoom(key,vet){
  const {root,cx}=newRoot(),B=Bx(root),W=13,D=10,H=4.6;
  roomShell(root,W,D,H,0xdfe8e4,vet?0xf8f2dc:0xf4f8f8,0xc8d4d0,'tile');
  B(3.4,.12,1.6,0xb8a07a,-1,1.1,-3.4);for(const dx of[-1.5,1.5])B(.14,1.05,1.4,0x8a7a5a,-1+dx,.55,-3.4,{ns:true});
  B(1.1,.8,.1,0x15151c,-1.6,1.7,-3.8);glow(.95,.65,.04,0x7bdcff,-1.6,1.7,-3.74,root);
  B(2,.5,4.4,0xf4f8f8,5,.55,-1.4);B(1.9,.2,4.3,0x7ab8c8,5,.9,-1.4);
  B(1.4,3.4,.8,0xe8eef0,-5.4,1.7,-4);B(1.2,.1,.5,0x9ab8c8,-5.4,1.9,-3.6,{ns:true});
  B(.06,3,1.8,0xffffff,-W/2+.08,3,0,{ns:true});for(let i=0;i<4;i++)B(.04,.5,.4,0x8ec9a8,-W/2+.14,3.6-i*.5,-.4+i*.3,{ns:true});
  B(.9,.9,.1,0xf6f6f6,4,4.2,-D/2+.1,{ns:true});
  B(.4,1.2,.4,0xe0a030,-5,.6,2.6,{ns:true});
  const o=regScene(key,{root,cx,spots:{sit:{x:-1,y:0,z:-.9,yaw:Math.PI},stand:{x:1.5,y:0,z:1.6,yaw:.6}},cam:{pos:[10.5,7.2,9.2],look:[0,1.5,-.6]},env:{hemi:.85,sun:.5},bg:0xe4ece8});
  chair(root,-1,-.8,0x4a7a9a,0x4a7a9a);chair(root,-1,-4.7,0x2a2a32,0x2a2a32);
  const l=new THREE.PointLight(0xf4fcff,.6,26);l.position.set(0,4,0);root.add(l);
  addNpc(o,-1,-4.65,0,{pose:'sit',age:34,outfit:DOC_OUT,male:!vet,job:vet?'수의사':'의사'});
  if(vet){const dog=new THREE.Group();dog.position.set(5,1.15,-1.4);root.add(dog);box(1.2,.6,.6,0xc89a5a,0,.3,0,dog);box(.6,.6,.6,0xc89a5a,.8,.7,0,dog);box(.5,.2,.4,0xa07a4a,1.2,.7,0,dog,{ns:true});for(const x of[-.4,.4])for(const z of[-.2,.2])box(.15,.5,.15,0xa07a4a,x,-.1,z,dog);o.dog=dog;o.tick=(T)=>{dog.rotation.y=Math.sin(T*.8)*.2}}
  return o;
}
clinicRoom('clinic',false);clinicRoom('vet',true);

/* ---- 교회·성당: 긴 의자, 설교대, 색유리 ---- */
function churchRoom(key,cathedral){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=15,H=cathedral?8:6.4;
  roomShell(root,W,D,H,cathedral?0xb8b0a4:0xb08a5a,cathedral?0xd8d0c4:0xf4ecd8,cathedral?0x9a9288:0xcaa75a,cathedral?'stone':'wood');
  // 중앙 통로 카펫, 단상, 설교대
  B(2.4,.04,D-3,0x9a2a3a,0,.03,.8,{ns:true});B(10,.5,3.2,0x8a6a4a,0,.25,-D/2+1.8);B(1.6,1.6,1,0x6a4a2a,0,1.3,-D/2+1.9);B(1.7,.1,1.2,0x8a6a4a,0,2.15,-D/2+1.9,{ns:true});
  // 십자가
  B(.35,3.6,.3,0xcaa75a,0,4.2,-D/2+.2);B(2,.35,.3,0xcaa75a,0,4.8,-D/2+.2);
  // 색유리 창 (왼쪽 벽)
  const cols=[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc];
  for(let i=0;i<4;i++){const z=-4+i*3.2;B(.2,H*.55,1.8,0xf4ecd8,-W/2,H*.55,z);for(let k=0;k<4;k++)B(.1,.7,.7,cols[(i+k)%5],-W/2+.1,H*.42+Math.floor(k/2)*.75,z-.45+(k%2)*.9,{ns:true})}
  if(cathedral){for(const x of[-7.2,7.2])for(const z of[-2,2.4,6])B(.7,H,.7,0xd8d0c4,x,H/2,z);for(let i=0;i<6;i++)glow(.18,.5,.18,0xffd23f,-3+i*1.2,1.4,-D/2+1.6,root)}
  // 신도석 2열 x 5줄 (앞쪽을 향함)
  const seats=[];
  for(let r=0;r<5;r++)for(const c of[-1,1]){const x=c*3.4,z=-1+r*2.2;B(4.2,.14,.9,0x7a5232,x,.55,z);B(4.2,.8,.14,0x7a5232,x,1,z+.45);for(const dx of[-1.9,1.9])B(.16,.5,.7,0x5a3a22,x+dx,.25,z,{ns:true});seats.push({x:x+(r%2?-.8:.8),z:z-.05,r,c})}
  const me=seats.find(s=>s.r===2&&s.c===-1);
  const o=regScene(key,{root,cx,seats,spots:{sit:{x:me.x,y:.1,z:me.z,yaw:Math.PI},stand:{x:me.x,y:0,z:me.z+1.6,yaw:Math.PI},pulpit:{x:0,y:.5,z:-D/2+2.9,yaw:0}},cam:{pos:[13.5,9,12.5],look:[0,1.6,.2]},env:{hemi:cathedral?.7:.85,sun:cathedral?.4:.5},bg:cathedral?0xcfc8bc:0xe9e2d2});
  o.me=me;const l=new THREE.PointLight(cathedral?0xffd9a0:0xfff4e0,.7,34);l.position.set(0,5,1);root.add(l);
  for(const s of seats){if(s===me)continue;if(Math.random()<.6)addNpc(o,s.x,s.z,Math.PI,{pose:Math.random()<.5?'pray':'sit',y:.1,age:Math.round(rand(16,60)),outfit:{top:pick1([0xe8e0d0,0x6a8ab8,0xb86a6a,0x7aa87a]),jacket:null,bottom:0x3a3a46,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a}})}
  o.preacher=addNpc(o,0,-D/2+2.9,0,{pose:'preach',job:cathedral?null:'목사',y:.5,age:45,outfit:cathedral?{top:0xf2f2f2,jacket:0xf2f2f2,bottom:0xf2f2f2,tie:null,skirt:false,ribbon:null,shoe:0x222222}:ROBE_DARK});
  return o;
}
churchRoom('church',false);churchRoom('cathedral',true);

/* ---- 산사: 법당 마당 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,50,0x9aa88a);B(40,.1,12,0xc8c0ac,0,.05,4,{ns:true});
  const hall=new THREE.Group();hall.position.set(0,0,-8);root.add(hall);
  box(12,4.4,7,0xc0392b,0,2.2,-3.5,hall);box(12.2,.5,7.2,0x2f6a5a,0,4.6,-3.5,hall);for(let i=0;i<5;i++)box(.5,4.4,.5,0xd9a83a,-5+i*2.5,2.2,.2,hall);
  box(15,.8,9.4,0x3a3a3f,0,5.3,-3.5,hall);box(11,.8,8,0x3a3a3f,0,6.1,-3.5,hall);box(7,.7,6,0x3a3a3f,0,6.8,-3.5,hall);
  for(const x of[-14,14]){const e=box(2,.5,10,0x3a3a3f,x,5,-3.5,hall);e.rotation.z=x<0?.3:-.3}
  box(4,2.4,.15,0x8a5a2b,0,1.3,.1,hall);for(let i=0;i<2;i++)box(1.6,2.4,.12,0xd8c890,-3.6+i*7.2,1.3,.08,hall,{ns:true});
  // 석탑
  for(let i=0;i<5;i++)B(2.2-i*.35,.9,2.2-i*.35,0xb0aca0,-6,.5+i*1,0);meshIn(root,coneOf(.4,.9,6),0xb0aca0,-6,5.5,0);
  // 연등
  for(let i=0;i<10;i++){const c=[0xe0302a,0xe0b04a,0x3a8a4a,0xd9528a,0x4a7acc][i%5];glow(.7,.9,.7,c,-12+i*2.6,4.6,6,root)}B(30,.08,.08,0x6a4a2a,0,5.2,6,{ns:true});
  for(const [x,z,s] of[[-16,-2,1.5],[16,-3,1.4],[-18,8,1.2],[18,9,1.3],[10,-14,1.5]])pineIn(root,x,z,s,0x2f6f3a);
  for(const [x,z,w,h] of[[-34,-22,30,16],[8,-34,44,18],[40,-20,26,12]]){B(w,h,w*.7,0x7a9a88,x,h/2-1,z);B(w*.6,h*.55,w*.5,0x90b09c,x+3,h*.75,z)}
  B(2.4,.3,2.4,0x6a4a2a,4,.15,6);B(.5,.5,.5,0xd8c890,4,.5,6,{ns:true});
  const o=regScene('temple',{root,cx,big:true,spots:{stand:{x:0,y:0,z:5.6,yaw:Math.PI},sit:{x:4,y:.3,z:6,yaw:Math.PI}},cam:{pos:[15,11,20],look:[0,2.4,-1]},env:{hemi:.9,sun:.9},bg:0xcfe4ee});
  addNpc(o,-4,2.5,.8,{pose:'pray',job:'스님',outfit:ROBE_MONK,male:true,age:40});addNpc(o,6,3.4,-2.2,{pose:'idle',job:'스님',outfit:ROBE_MONK,male:false,age:30});
  addNpc(o,0,0,0,{path:[[-10,5],[10,5],[10,9],[-10,9]],sp:1.1,d:3});
})();
/* ---- 선방(참선방) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=11,H=4.6;
  roomShell(root,W,D,H,0xb89a68,0xe8dcc0,0x8a6a42,'wood');
  for(let i=0;i<4;i++){B(.15,3.2,1.9,0xf0e6c8,-W/2+.1,2,-3.6+i*2.4);B(.1,2.8,1.7,0xfaf4de,-W/2+.17,2,-3.6+i*2.4,{ns:true});B(.12,.06,1.7,0x8a6a42,-W/2+.2,2,-3.6+i*2.4,{ns:true});B(.12,2.8,.06,0x8a6a42,-W/2+.2,2,-3.6+i*2.4,{ns:true})}
  B(2.2,2.8,.3,0x8a5a2b,0,2.2,-D/2+.2);B(1.4,1.6,.3,0xd9a83a,0,2.8,-D/2+.35);glow(.2,.6,.2,0xffe08a,-1.6,1.1,-D/2+.8,root);glow(.2,.6,.2,0xffe08a,1.6,1.1,-D/2+.8,root);
  const seats=[];for(let r=0;r<2;r++)for(let c=-2;c<=2;c++){const x=c*2.3,z=-.4+r*3;B(1,.22,1,0x6a5a8a,x,.12,z);seats.push({x,z:z+.05,r,c})}
  const me=seats.find(s=>s.r===1&&s.c===0);
  const o=regScene('zenhall',{root,cx,seats,spots:{sit:{x:me.x,y:-.1,z:me.z,yaw:Math.PI},stand:{x:0,y:0,z:4,yaw:Math.PI}},cam:{pos:[11.5,7.6,9.6],look:[0,1.2,0]},env:{hemi:.75,sun:.4},bg:0xe4d8bc});
  o.me=me;const l=new THREE.PointLight(0xffe9b0,.7,26);l.position.set(0,4,1);root.add(l);
  for(const s of seats){if(s===me)continue;addNpc(o,s.x,s.z,Math.PI,{pose:'sit',job:'스님',y:-.1,outfit:ROBE_MONK,male:s.c%2===0,age:30+s.c*3})}
})();
/* ---- 사이비 강당: 어두운 조명, 흰 옷의 사람들 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=13,H=6;
  roomShell(root,W,D,H,0x2a2433,0x3a3248,0x4a4058,'carpet');
  B(10,.7,3.4,0x6a5a8a,0,.35,-D/2+2);B(5,3.6,.2,0xf2f2f2,0,2.8,-D/2+.2);meshIn(root,cylOf(1.6,1.6,.1,24),0xffe9a0,0,4.6,-D/2+.35,false).rotation.x=Math.PI/2;glow(2.8,2.8,.06,0xe8d8ff,0,4.6,-D/2+.3,root);
  const seats=[];for(let r=0;r<4;r++)for(let c=-3;c<=3;c++){if(c===0)continue;const x=c*1.9,z=-1+r*2.2;B(1.4,.16,.9,0x4a4058,x,.5,z);seats.push({x,z:z+.1,r,c})}
  const me=seats.find(s=>s.r===2&&s.c===-1);
  const o=regScene('cult',{root,cx,seats,spots:{sit:{x:me.x,y:.02,z:me.z,yaw:Math.PI},stand:{x:me.x,y:0,z:me.z+1.8,yaw:Math.PI},pulpit:{x:0,y:.7,z:-D/2+2.2,yaw:0}},cam:{pos:[13,9,11.5],look:[0,1.6,0]},env:{hemi:.35,sun:.12},bg:0x1a1626});
  o.me=me;
  for(const [c,i,x,z] of[[0xb48cff,1,-4,-2],[0xff7ad8,.9,4,-2],[0xffffff,.8,0,-5]]){const l=new THREE.PointLight(c,i,22);l.position.set(x,4.5,z);root.add(l)}
  for(const s of seats){if(s===me)continue;if(Math.random()<.85)addNpc(o,s.x,s.z,Math.PI,{pose:'sit',y:.02,outfit:ROBE_WHITE,age:Math.round(rand(20,50)),male:Math.random()<.5})}
  o.preacher=addNpc(o,0,-D/2+2.2,0,{pose:'preach',job:'교주',y:.7,outfit:Object.assign({},ROBE_WHITE,{jacket:0xe8d8ff}),age:46});
})();
