/* ===== 직업 이벤트 장면: 화재 현장 · 야간 순찰 · 사극 세트 · 공포 영화 세트 · 액션 영화 세트 ===== */
const FIREGEAR={top:0xe8b020,bottom:0x3a3a42,shoe:0x222,jacket:null,tie:null,skirt:false,ribbon:null,cap:0xe8b020};
const POLICEU={top:0x3a4a6a,bottom:0x2a3248,shoe:0x111,jacket:null,tie:0x1a1a22,skirt:false,ribbon:null,cap:0x2a3248};
(function(){   // 🔥 화재 현장
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,40,0x3a3a42,0,'asphalt');
  B(12,16,7,0x9a9aa2,0,8,-10);for(let f=0;f<5;f++)for(let i=0;i<4;i++){B(1.8,1.8,.1,0x2a2a32,-4.2+i*2.8,1.8+f*3.1,-6.45,{ns:true})}
  const flames=[],smoke=[];[[1,2,0],[2,2,1],[1,3,2],[3,3,1],[2,4,0]].forEach(([i,f,k])=>{const x=-4.2+i*2.8,y=1.8+f*3.1;const fl=glow(1.5,1.6,.2,0xff7a20,x,y,-6.3,root);flames.push(fl);const l=new THREE.PointLight(0xff6a20,1.1,14);l.position.set(x,y,-4);root.add(l);flames.push(l)});
  for(let i=0;i<16;i++){const m=box(rand(1.4,2.4),rand(1.2,2),rand(1.4,2.2),0x6a6a70,rand(-4,5),rand(6,16),-6.5,root,{ns:true});m.material=new THREE.MeshLambertMaterial({color:0x707078,transparent:true,opacity:.5});smoke.push(m)}
  const truck=makeFireTruck();truck.position.set(-8.6,0,2);root.add(truck);const amb=makeAmbulance();amb.position.set(7.5,0,-2.6);amb.rotation.y=Math.PI;root.add(amb);
  for(let i=0;i<6;i++){const m=B(.16,.16,6,0x4aa8ff,-4+i*.1,1+i*.05,-3+i*0.0,{ns:true});m.rotation.x=.1;m.material=new THREE.MeshLambertMaterial({color:0x7ac8ff,transparent:true,opacity:.55})}
  for(let i=0;i<10;i++)B(.14,.9,.14,0xff8a20,-12+i*2.6,.45,6,{ns:true});B(26,.04,.04,0xffe040,0,.9,6,{ns:true});
  const o=regScene('fire_scene',{root,cx,big:true,spots:{stand:{x:2.4,y:0,z:1.6,yaw:Math.PI}},cam:{pos:[16,9.4,21],look:[0,4.4,-5]},env:{hemi:.38,sun:.1},bg:0x1a1218});
  o.tick=T=>{truck.userData.flash(T);amb.userData.flash(T);flames.forEach((f,i)=>{if(f.isLight)f.intensity=.8+Math.abs(Math.sin(T*9+i))*.9;else setC(f,Math.sin(T*10+i*2)>0?0xff7a20:0xffc040)});smoke.forEach((m,i)=>{m.position.y=6+((T*.5+i*.3)%1)*10;m.material.opacity=.5-((T*.5+i*.3)%1)*.45})};
  for(const [x,z,ry] of[[-1,2.6,.3],[-3,1.8,.6],[4.8,1.8,-.4]])addNpc(o,x,z,Math.PI+ry,{job:'소방관',pose:'aim',age:32,male:true,outfit:FIREGEAR});
  addNpc(o,9,3,-2.5,{pose:'wave',age:47,male:false,outfit:CASUAL(0x8a6a4a,0x3a3f52)});
})();
(function(){   // 🚓 야간 순찰
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,34,0x2a2a32,0,'asphalt');for(let i=0;i<10;i++)B(2,.02,.3,0xffe08a,-12+i*3,.03,0,{ns:true});
  for(let i=0;i<8;i++){const h=rand(5,9);B(5,h,4,[0x3a3a48,0x4a3a3a,0x3a4a4a][i%3],-22+i*6,h/2,-9);for(let k=0;k<3;k++)glow(.8,.8,.06,[0xffe08a,0x8ad8ff,0x15151c][(i+k)%3],-23+i*6+k*1.4,2.4,-6.95,root)}
  signT(root,'편의점',-10,3.6,-6.9,3,'#2f9a5a','#fff',0);signT(root,'치킨',2,3.6,-6.9,3,'#d84a2a','#fff',0);signT(root,'24H',14,3.6,-6.9,3,'#2a5fa8','#fff',0);
  for(const x of[-14,-2,10,22]){B(.14,4.4,.14,0x555a66,x,2.2,-5.4,{ns:true});glow(.5,.18,.3,0xfff2b0,x+.2,4.3,-5.4,root);const l=new THREE.PointLight(0xffe8b0,.7,14);l.position.set(x,4,-4.6);root.add(l)}
  const car=makePoliceCar();car.position.set(-1.4,0,2.4);root.add(car);
  const pl=new THREE.PointLight(0xff2a2a,1,16);pl.position.set(-1.7,2.4,2.4);root.add(pl);const pl2=new THREE.PointLight(0x2a6aff,1,16);pl2.position.set(-1.7,2.4,3.4);root.add(pl2);
  const o=regScene('patrol',{root,cx,big:true,spots:{stand:{x:3.2,y:0,z:2.4,yaw:Math.PI}},cam:{pos:[8,5,11],look:[0,1.4,.6]},env:{hemi:.4,sun:.1},bg:0x0e1220});
  o.tick=T=>{const a=Math.sin(T*9)>0;car.userData.flash(T);pl.intensity=a?1.4:.1;pl2.intensity=a?.1:1.4};
  addNpc(o,6.4,2.8,-1.8,{pose:'wave',age:55,male:false,outfit:CASUAL(0xc88a8a,0x4a4a56)});addNpc(o,-7,1,1.2,{pose:'idle',age:24,male:true,outfit:CASUAL(0x15151c,0x2a2a38)});addNpc(o,-5,3.4,2,{job:'경찰관',pose:'idle',age:30,male:false,outfit:POLICEU});
})();
function hanokBuild(root,B,x,z,w,d,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);box(w,2.6,d,0xe8d8b8,0,1.4,0,g);box(w+1.6,.3,d+1.6,0x3a3a3e,0,3.2,0,g);box(w+.6,.6,d+.6,0x4a4a50,0,3.7,0,g);box(w*.8,.5,d*.8,0x3a3a3e,0,4.2,0,g);for(const dx of[-w/3,0,w/3]){box(w/4,1.6,.1,0x8a6a4a,dx,1.2,d/2+.03,g,{ns:true});box(w/4-.2,1.4,.06,0xf4ecd8,dx,1.2,d/2+.08,g,{ns:true})}for(const dx of[-w/2,w/2])box(.3,2.8,.3,0x7a3a1a,dx,1.4,d/2,g,{ns:true});return g}
(function(){   // 🏯 사극 세트
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0xc8b890,0,'sand');
  hanokBuild(root,B,0,-9,16,6,0);hanokBuild(root,B,-14,-3,10,5,Math.PI/2.4);hanokBuild(root,B,14,-3,10,5,-Math.PI/2.4);
  B(40,1.4,.6,0x8a8a82,0,.7,-16,{ns:true});B(.6,1.4,24,0x8a8a82,-20,.7,-4,{ns:true});B(.6,1.4,24,0x8a8a82,20,.7,-4,{ns:true});
  for(let i=0;i<6;i++){B(.1,1.4,.1,0x7a5a3a,-8+i*3.2,.9,-5,{ns:true});const l=glow(.5,.7,.5,0xff5a3a,-8+i*3.2,2.2,-5,root)}
  for(const x of[-12,12])treeIn(root,x,3,1.4,0x3a7a3a,0x2f6f3a);
  B(1.2,.5,3,0x4a4a52,-5,.4,6);B(.3,2.6,.3,0x222,-5,1.6,6,{ns:true});B(1.1,.9,.8,0x15151a,-5,3.2,6.4);   // 카메라 돌리
  B(.12,2.8,.12,0x333,5,1.4,7,{ns:true});B(.12,.12,2.2,0x333,5,2.8,6,{ns:true});B(.4,.4,.3,0x15151a,5,2.8,5,{ns:true});   // 붐마이크
  B(.9,.6,.06,0x15151a,2.4,1.6,7,{ns:true});canvasPlane(.9,.6,180,120,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 26px sans-serif';c.fillText('사극 SC 04 · TAKE 2',6,36);for(let i=0;i<9;i++)c.fillRect(i*20,56,10,14)},root,2.4,1.6,7.04);
  const lt=new THREE.PointLight(0xfff0d0,1,30);lt.position.set(0,8,4);root.add(lt);
  const o=regScene('film_period',{root,cx,big:true,spots:{stand:{x:-.6,y:0,z:2.4,yaw:Math.PI}},cam:{pos:[10,7,13],look:[0,1.6,-2]},env:{hemi:.9,sun:.85},bg:0xcfe4f4});
  const HB=(t,b,sk)=>({top:t,bottom:b,jacket:null,tie:null,skirt:!!sk,ribbon:null,shoe:0xf4f0e0,cap:null});
  addNpc(o,2,1.2,Math.PI+.4,{pose:'wave',age:30,male:true,outfit:HB(0x4a6a9a,0x4a6a9a)});addNpc(o,-3.4,0,Math.PI-.5,{pose:'idle',age:26,male:false,outfit:HB(0xe8a0b8,0xc8486a,true),hair:0x15151a});addNpc(o,4,-1.6,Math.PI+1,{pose:'aim',age:34,male:true,outfit:HB(0x2a2a3a,0x2a2a3a)});
  addNpc(o,-6,6.4,Math.PI,{pose:'idle',age:42,male:true,outfit:CASUAL(0x2a2a38,0x15151c)});addNpc(o,6.4,6.2,Math.PI,{pose:'wave',age:28,male:false,outfit:CASUAL(0xf0f0f0,0x2a2a38)});
})();
(function(){   // 👻 공포 영화 세트
  const {root,B,o}=homeScene('film_horror',13,10,4.4,0x2a2622,0x3a3630,0x1a1612,'wood',null,{stand:{x:0,y:0,z:2.2,yaw:Math.PI},sit:{x:0,y:0,z:2.2,yaw:Math.PI}},{pos:[8,5,7.6],look:[0,1.3,-.8]},{hemi:.26,sun:.04},0x0a0808);
  for(let i=0;i<7;i++){const c=B(.04,rand(1,2.6),.02,0x5a5650,rand(-5,5),rand(1.4,3),-4.84,{ns:true});c.rotation.z=rand(-.5,.5)}
  B(1.6,.1,2,0x4a3020,-3,.5,-3);B(2.4,1.4,.5,0x3a3034,3.6,.7,-3.6);B(.9,2.4,.1,0x1a1a1a,-.4,1.2,-4.8,{ns:true});B(.8,2.3,.1,0x2a2a2a,.5,1.2,-4.8,{ns:true});
  const lamp=glow(.3,.3,.3,0xffe0a0,0,3.6,-.5,root);const pl=new THREE.PointLight(0xffd890,.8,12);pl.position.set(0,3.4,-.5);root.add(pl);const gl=new THREE.PointLight(0x30ff80,.4,10);gl.position.set(-3,1.4,-3);root.add(gl);
  for(let i=0;i<10;i++){const m=box(rand(1.2,2.6),.05,rand(.6,1.4),0x9a9a9a,rand(-5,5),.1+Math.random()*.4,rand(-4,3),root,{ns:true});m.material=new THREE.MeshLambertMaterial({color:0xaaaaaa,transparent:true,opacity:.2})}
  B(.12,2.4,.12,0x222,-4.8,1.2,3.4,{ns:true});B(1.1,.9,.9,0x111,-4.8,2.6,3.6);glow(.34,.3,.02,0x2a4a2a,-4.8,2.6,3.14,root);B(.14,2.8,.14,0x333,4.8,1.4,3.2,{ns:true});B(1,.4,1,0xeeeeee,4.8,2.9,3,{ns:true});glow(.9,.3,.06,0xe8f4ff,4.8,2.9,2.45,root);
  o.tick=T=>{const f=Math.sin(T*17)*Math.sin(T*5.3)>.55;setC(lamp,f?0x302010:0xffe0a0);pl.intensity=f?.1:.9};
  addNpc(o,2.4,-1.8,Math.PI,{pose:'idle',age:24,male:false,hair:0x15151a,outfit:{top:0xf4f4f0,bottom:0xf4f4f0,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xf4f4f0}});addNpc(o,-3.6,3.2,2.6,{pose:'idle',age:44,male:true,outfit:CASUAL(0x2a2a38,0x15151c)});
})();
(function(){   // 💥 액션 영화 세트
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,36,0x3a3a42,0,'asphalt');for(let i=0;i<10;i++)B(2,.02,.3,0xffe08a,-14+i*3,.03,0,{ns:true});
  for(let i=0;i<7;i++){const h=rand(8,16);B(6,h,5,[0x4a4a58,0x5a4a4a,0x3a4a5a][i%3],-24+i*8,h/2,-12);for(let k=0;k<Math.floor(h/2.6);k++)for(let j=0;j<2;j++)glow(.9,.9,.06,Math.random()<.4?0xffe08a:0x2a3a4a,-25.4+i*8+j*2,1.8+k*2.4,-9.45,root)}
  const mk=(x,z,c,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);box(4.2,.8,1.9,c,0,.6,0,g);box(2.2,.7,1.7,c,-.3,1.3,0,g);box(2,.5,1.6,0x9ec8e0,-.3,1.35,0,g,{ns:true});for(const [dx,dz] of[[-1.4,.95],[1.4,.95],[-1.4,-.95],[1.4,-.95]])box(.7,.7,.3,0x111,dx,.35,dz,g,{ns:true})};
  mk(-6,-3,0xd8362a,.4);mk(8,-5,0x3a6ac8,-1.2);mk(2,-8,0xe8b020,.2);
  const fl=glow(2.2,2.6,.3,0xff7a20,2,1.4,-8,root);const fp=new THREE.PointLight(0xff7a20,1.6,26);fp.position.set(2,2,-7);root.add(fp);
  const sm=[];for(let i=0;i<12;i++){const m=box(rand(1.2,2.2),rand(1.2,2),rand(1.2,2),0x606066,2+rand(-2,2),rand(2,10),-8,root,{ns:true});m.material=new THREE.MeshLambertMaterial({color:0x606066,transparent:true,opacity:.5});sm.push(m)}
  B(.4,8,.4,0x888,-12,4,4,{ns:true});B(10,.3,.3,0x888,-8,8,4,{ns:true});B(1.2,.9,1.2,0x15151a,-4,7.4,4);B(.08,.08,6,0xcfcfd4,-4,4.4,4,{ns:true});   // 크레인 카메라
  for(const x of[-9,9]){B(.12,3.2,.12,0x333,x,1.6,5,{ns:true});B(1,.9,.4,0x222,x,3.4,5,{ns:true});glow(.9,.8,.06,0xfff4d8,x,3.4,5.22,root)}
  const o=regScene('film_action',{root,cx,big:true,spots:{stand:{x:-1,y:0,z:4,yaw:Math.PI}},cam:{pos:[10,6,15],look:[0,1.6,-2]},env:{hemi:.55,sun:.5},bg:0x2a2438});
  o.tick=T=>{setC(fl,Math.sin(T*11)>0?0xff7a20:0xffc040);fp.intensity=1.2+Math.sin(T*13)*.5;sm.forEach((m,i)=>{m.position.y=2+((T*.4+i*.25)%1)*9;m.material.opacity=.5-((T*.4+i*.25)%1)*.45})};
  addNpc(o,3,2,Math.PI+.5,{pose:'aim',age:30,male:true,outfit:{top:0x15151c,bottom:0x15151c,shoe:0x111,jacket:0x2a2a30,tie:null,skirt:false,ribbon:null}});addNpc(o,-5,6.4,Math.PI,{pose:'idle',age:44,male:true,outfit:CASUAL(0x2a2a38,0x15151c)});addNpc(o,6,6,Math.PI,{pose:'wave',age:29,male:false,outfit:CASUAL(0xf0f0f0,0x2a2a38)});
})();
