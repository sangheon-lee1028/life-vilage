/* ===== 직업 루트 추가분 일터: 소방서 · 주방 · 미용실 · 농장 · 촬영장 · 1인 방송실 ===== */
const WHITEC=(c)=>({top:c||0xf6f6f6,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});
(function(){   // 🚒 소방서
  const {root,B,o}=homeScene('work_fire',16,10,5.4,0x8a8a92,0xd8d8dc,0x6a6a72,'concrete',null,{stand:{x:-4.4,y:0,z:2.6,yaw:Math.PI/2},sit:{x:-4.4,y:0,z:2.6,yaw:Math.PI/2}},{pos:[11,7,10],look:[0,1.6,-.4]},{hemi:.85,sun:.4},0xc8c8cc);
  const truck=makeFireTruck();truck.position.set(.6,0,-2.2);root.add(truck);o.truck=truck;   // 소방차
  B(.3,2.6,.3,0xcfcfd4,7.2,1.3,-.4,{ns:true});for(let i=0;i<4;i++)B(.5,.6,.2,0xe8b020,-7,1.2+i*.7,-4.6+i*.0,{ns:true});   // 방화복 걸이
  B(5,3.4,.3,0x9a9aa2,-5,1.7,-4.8);signT(root,'119 안전센터',-5,4,-4.7,5.4,'#d8362a','#fff',0);
  o.tick=T=>truck.userData.flash(T);
  addNpc(o,-1.8,2,-.5,{job:'소방관',pose:'idle',age:36,male:true,outfit:{top:0xe8b020,bottom:0x3a3a42,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8b020}});
})();
(function(){   // 👨‍🍳 주방
  const {root,B,o}=homeScene('work_kitchen',13,9,4.4,0xd8d8dc,0xf4f4f6,0x8a8a92,'tile',null,{stand:{x:0,y:0,z:1.2,yaw:Math.PI},sit:{x:0,y:0,z:1.2,yaw:Math.PI}},{pos:[8,6.2,7.6],look:[0,1.3,-.8]},{hemi:.85,sun:.4},0xe0e0e4);
  B(9,.16,1.6,0xc0c4cc,0,1.0,-1.6);B(9,1,1.5,0x9aa0a8,0,.5,-1.6);for(const x of[-3,-1,1,3]){meshIn(root,cylOf(.55,.55,.3,16),0x2a2a30,x,1.2,-1.6,false);glow(.8,.05,.8,[0xff6a3a,0x3a3a3a][Math.abs(x)%2],x,1.38,-1.6,root)}
  const st=[steam(root,-3,1.5,-1.6,3,0xf4f4f0,1,.2,.15),steam(root,1,1.5,-1.6,3,0xf4f4f0,1,.2,.15)];
  B(9,.12,.3,0x888,0,3.2,-4.6,{ns:true});for(let i=0;i<8;i++){B(.04,.5,.04,0x666,-4+i*1.1,2.8,-4.55,{ns:true});B(.4,.4,.06,0xb0b4bc,-4+i*1.1,2.4,-4.55,{ns:true})}
  B(2.4,1.2,1,0xdadde4,-5.2,.6,1);B(2,1.6,.9,0xdadde4,5.2,.8,1);B(.7,.7,.6,0xf4f4f0,-5.2,1.5,1,{ns:true});
  B(.7,.3,.7,0xe8e0c8,0,1.2,-.6,{ns:true});B(.5,.1,.5,0xcc4a4a,0,1.4,-.6,{ns:true});
  o.tick=T=>st.forEach(f=>f(T));
  const CH_=(c)=>({top:0xffffff,bottom:0x2a2a32,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xffffff});
  addNpc(o,-2.4,-.4,Math.PI,{job:'요리',pose:'idle',age:40,male:true,outfit:CH_()});addNpc(o,2.8,-.6,Math.PI,{job:'요리',pose:'wave',age:28,male:false,outfit:CH_()});
})();
(function(){   // 💇 미용실
  const {root,B,o}=homeScene('work_salon',13,9,4,0xe8dcd0,0xf8f0ec,0xd0b8a8,'wood',null,{stand:{x:1,y:0,z:.2,yaw:Math.PI},sit:{x:1,y:0,z:.2,yaw:Math.PI}},{pos:[8,5.4,7],look:[0,1.3,-.8]},{hemi:.9,sun:.5},0xf0e4dc);
  for(const x of[-3.4,-.4,2.6]){B(2,2.2,.12,0x7ab0cc,x,2.4,-4.4,{ns:true});glow(1.8,2,.04,0xe8f4ff,x,2.4,-4.34,root);B(1.2,.7,.5,0xf4f0e8,x,.6,-3.6);B(.8,.8,.8,0x2a2a30,x,.4,-2.4);B(.8,.7,.12,0x2a2a30,x,1.1,-2.0);B(.14,.14,.14,0xe8e8e8,x+.5,1.3,-3.6,{ns:true})}
  B(2.4,.5,.9,0xcfc0b0,-5.2,.25,1.6);B(.8,.8,.8,0xd4c4b4,-5.2,.9,1.6,{ns:true});
  for(let i=0;i<4;i++)B(.2,.6,.2,[0xff6a8a,0x4aa8ff,0xffd23f,0x9be07a][i],4.8+i*.3,1.4,-1.4,{ns:true});B(1.2,1,.6,0xe8e0d8,5.2,.5,-1.4);
  addNpc(o,-.4,-1.2,0,{pose:'sit',age:44,male:false,outfit:CASUAL(0xf0a8c0,0x6a5a7a)});addNpc(o,-.4,-.4,Math.PI,{job:'미용사',pose:'idle',age:30,male:true,outfit:{top:0x15151c,bottom:0x15151c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x111}});
})();
(function(){   // 🌾 농장 · 비닐하우스
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0x7a5a3a,0,'sand');
  for(let r=0;r<5;r++)B(26,.35,1.2,0x5a3a22,-1,.18,-10+r*2.2);for(let r=0;r<5;r++)for(let i=0;i<14;i++)B(.6,.6+Math.random()*.3,.6,[0x3f9a4a,0x4aaa3a,0xe85a3a,0x9a4aaa][r%4],-12+i*1.8,.55,-10+r*2.2,{ns:true});
  const ho=new THREE.Mesh(new THREE.CylinderGeometry(4,4,12,12,1,true,0,Math.PI),new THREE.MeshLambertMaterial({color:0xe8f4ff,transparent:true,opacity:.35,side:THREE.DoubleSide}));ho.rotation.z=Math.PI/2;ho.rotation.y=Math.PI/2;ho.position.set(12,0,-2);root.add(ho);
  B(5,.2,12,0x6a4a2a,12,.1,-2,{ns:true});B(.2,6,5,0x8a6a3a,-3,3,-16);B(14,.5,.4,0x8a6a3a,-4,.25,6);
  B(4,2.4,3.2,0xc8884a,-16,1.2,-14);B(4.4,.4,3.6,0x7a3a2a,-16,2.6,-14);B(1.2,1.2,2,0x3a6ac8,-8,.6,8);   // 창고 · 트랙터 몸통
  B(.9,.9,.9,0x2a2a2a,-8.6,.45,9,{ns:true});B(.9,.9,.9,0x2a2a2a,-7.4,.45,9,{ns:true});B(.4,2,.4,0x888,-7.4,1.8,7.6,{ns:true});
  for(const [x,z,s] of[[-20,-6,1.3],[20,6,1.2],[-18,10,1.1]])treeIn(root,x,z,s);
  const o=regScene('work_farm',{root,cx,big:true,spots:{stand:{x:0,y:0,z:2,yaw:Math.PI},sit:{x:0,y:0,z:2,yaw:Math.PI}},cam:{pos:[9,6.4,12],look:[0,1,-4]},env:{hemi:.95,sun:.9},bg:0xcfeaff});
  addNpc(o,-5,-3.5,.3,{pose:'idle',age:62,male:false,outfit:{top:0xc87a8a,bottom:0x5a4a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x3a3a3a,cap:0xf0e0b0}});addNpc(o,6,.6,-.6,{pose:'wave',age:58,male:true,outfit:{top:0x8aa8c8,bottom:0x5a4a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x3a3a3a,cap:0xf0e0b0}});
})();
(function(){   // 🎬 촬영장
  const {root,B,o}=homeScene('work_set',16,11,5.6,0x2a2a32,0x3a3a44,0x1a1a22,'concrete',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},{pos:[10,6.8,9.8],look:[0,1.5,-.8]},{hemi:.5,sun:.15},0x15151c);
  B(7,3.6,.2,0xc8a878,0,1.8,-4.8);B(2,2.4,.14,0x8a6a4a,-1.6,1.4,-4.6);B(1.8,.6,.9,0x7a5a3a,2,.3,-4.2);B(1.2,.7,.5,0x9a2a2a,-2.6,.35,-3.6);   // 세트 벽 · 문 · 소파
  for(const x of[-5.6,5.6]){B(.12,3.4,.12,0x333,x,1.7,-1,{ns:true});B(1.1,.9,.4,0x222,x,3.5,-1,{ns:true});glow(1,.8,.06,0xfff4d8,x,3.5,-.78,root)}
  B(.12,1.6,.12,0x333,1,.8,4,{ns:true});B(.12,1.6,.12,0x333,.6,.8,4.3,{ns:true});B(.12,1.6,.12,0x333,1.4,.8,4.3,{ns:true});B(.9,.7,.6,0x111,1,1.8,4);B(.5,.5,.5,0x2a2a2a,1,1.8,3.5);
  B(.8,.5,.06,0xf4f4f4,3.4,1.5,4,{ns:true});canvasPlane(.8,.5,160,100,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 28px sans-serif';c.fillText('SC 12 / TAKE 3',8,38);c.fillRect(0,50,w,6);for(let i=0;i<8;i++)c.fillRect(i*20,60,10,12)},root,3.4,1.5,4.04);
  const lt=new THREE.PointLight(0xfff0d8,1,22);lt.position.set(0,5,0);root.add(lt);
  addNpc(o,-2.6,2.4,.5,{pose:'idle',age:45,male:true,outfit:CASUAL(0x2a2a38,0x15151c)});addNpc(o,2.4,2.8,-.4,{pose:'wave',age:28,male:false,outfit:CASUAL(0xf0f0f0,0x2a2a38)});addNpc(o,3.2,-.6,-1,{pose:'idle',age:32,male:true,outfit:CASUAL(0x4a6a9a,0x2a2a38)});
})();
(function(){   // 📹 1인 방송·크리에이터 방
  const {root,B,o}=homeScene('work_creator',12,8,3.8,0x3a3048,0x5a4a68,0x2a2038,'carpet',null,{sit:{x:0,y:0,z:-.2,yaw:Math.PI},stand:{x:0,y:0,z:.6,yaw:Math.PI}},{pos:[5.6,4.2,5.4],look:[0,1.4,-1.2]},{hemi:.55,sun:.1},0x1a1428);
  B(3.4,.14,1.4,0x2a2a32,0,1.0,-1.6);for(const dx of[-1.5,1.5])B(.12,1,.12,0x222,dx,.5,-1.6,{ns:true});
  for(const [x,c] of[[-.9,0xff4fd8],[.9,0x4fd8ff]]){B(1.1,.7,.06,0x15151c,x,1.7,-2);glow(1,.6,.03,c,x,1.7,-1.96,root)}
  B(.04,.04,.7,0xffffff,0,2.7,-.9,{ns:true}).visible=false;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,8,24),new THREE.MeshBasicMaterial({color:0xffffff}));ring.position.set(0,2.2,-.8);root.add(ring);B(.08,1.4,.08,0x222,0,1.4,-.8,{ns:true});B(.4,.25,.2,0x111,0,2.2,-.8,{ns:true});
  for(let i=0;i<6;i++)glow(.1,.1,.1,[0xff4fd8,0x4fd8ff,0xffd23f][i%3],-5+i*2,3.4,-3.8,root);
  canvasPlane(3,.8,300,80,(c,w,h)=>{c.fillStyle='#ff2a4a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('● LIVE  12,483명',w/2,h/2)},root,0,3,-3.88);
  B(.8,.14,.8,0x1c1c24,0,.62,-.05,{ns:true});B(.8,1.1,.14,0xc2263a,0,1.2,.35,{ns:true});B(.12,.6,.12,0x333,0,.3,-.05,{ns:true});   // 게이밍 의자
  canvasPlane(2.2,1.2,220,120,(g,w,h)=>{g.fillStyle='#14101c';g.fillRect(0,0,w,h);g.font="13px 'Malgun Gothic',sans-serif";g.textBaseline='top';const L=['ㅋㅋㅋㅋ 개웃기네','후원 감사합니다!','오늘도 달린다','ㄹㅇ 레전드','구독 눌렀어요','형 힘내요 ♥','와 방금 뭐야','첫 방송부터 봤음'];L.forEach((t,i)=>{g.fillStyle=['#ff8ae8','#8ae8ff','#ffd23f','#9aff9a'][i%4];g.fillText(t,8,6+i*14)})},root,4.2,2.3,-1.2).rotation.y=-Math.PI/2.4;   // 채팅창
  B(.6,.6,.6,0xe8e8e8,-3.6,.3,-2);B(.6,.6,.6,0xcfcfd4,-3.6,.9,-2);
  const lt=new THREE.PointLight(0xff8ae8,.8,10);lt.position.set(0,2.6,-.5);root.add(lt);
})();
