/* ===== 특수부대 루트: 사격장 · 유격 · 공수 강하 · 생존 · 작전 브리핑 · 야간 침투 · 교전 · 훈장 수여 ===== */
const CAMO=(t,b)=>({top:t||0x4f5f3a,bottom:b||0x3f4d2e,shoe:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,cap:0x3d4a2c});
const DARKOPS=()=>({top:0x2a2f2a,bottom:0x22262a,shoe:0x111111,jacket:null,tie:null,skirt:false,ribbon:null,cap:0x1a1f1a});
const DRESS=()=>({top:0xf4f4f4,jacket:0x2a3a2a,bottom:0x2a3a2a,tie:0x222,skirt:false,ribbon:null,shoe:0x111});
const targetPanel=(root,x,z)=>{box(1.3,1.9,.1,0xeeeeee,x,1.5,z,root,{ns:true});canvasPlane(1.1,1.7,110,170,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#222';c.beginPath();c.arc(55,45,22,0,7);c.fill();c.fillRect(30,70,50,90);c.strokeStyle='#d23a3a';c.lineWidth=3;for(const r of[10,18]){c.beginPath();c.arc(55,110,r,0,7);c.stroke()}},root,x,1.5,z+.07);box(.1,.7,.1,0x6a4a2a,x,.35,z,root,{ns:true})};
(function(){   // 🔫 사격장
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,44,34,0xc8b48a,0,'sand');
  B(44,4.5,3,0x7a6a42,0,2.2,-17);
  for(let i=0;i<7;i++)targetPanel(root,-9+i*3,-13);
  for(let i=0;i<8;i++){B(2.4,.7,.6,0x9a8a5a,-9.4+i*2.7,.35,3.9);B(2.4,.1,1,0x6a5a3a,-9.4+i*2.7,.05,4.6,{ns:true})}
  B(.12,3,.12,0xcfcfcf,-14,1.5,-2,{ns:true});B(1.4,.9,.06,0xcc2f2f,-13.3,2.6,-2,{ns:true});B(.12,3,.12,0xcfcfcf,14,1.5,-2,{ns:true});B(1.4,.9,.06,0xcc2f2f,14.7,2.6,-2,{ns:true});
  B(7,3,3,0x8a7a52,-12,1.5,8);B(7.4,.3,3.4,0x4a3a22,-12,3.1,8);signT(root,'사 격 장',-12,3.7,8.2,4,'#4a5a3a','#fff',0);
  const o=regScene('sf_range',{root,cx,big:true,spots:{stand:{x:0,y:0,z:3.4,yaw:Math.PI}},cam:{pos:[5.2,3.4,9.6],look:[0,1.3,-5]},env:{hemi:.88,sun:.85},bg:0xcfe4f4});
  const flash=glow(.3,.3,.3,0xffd060,0,1.3,2.4,root);o.tick=T=>{flash.visible=Math.sin(T*9)>.82;flash.position.set(0,1.45,2.2)};
  [[-2.7,0],[2.7,0],[-5.4,1],[5.4,1]].forEach(([x,k])=>addNpc(o,x,3.4,Math.PI,{job:'특수부대',pose:'aim',age:21,male:true,outfit:CAMO()}));
  addNpc(o,2,6,Math.PI,{job:'특수부대',pose:'idle',age:38,male:true,outfit:{top:0x3d4a2c,bottom:0x3f4d2e,shoe:0x111,jacket:null,tie:null,skirt:false,ribbon:null,cap:0x222}});
})();
(function(){   // 🧗 유격 · 극기 훈련장
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0x7a6a4a,0,'sand');
  B(6,.06,4,0x4a3a22,-8,.04,-5,{ns:true});B(6,.4,.3,0x6a4a2a,-8,.2,-7,{ns:true});   // 진흙 구덩이
  B(7,3.4,.4,0x8a6a3a,0,1.7,-6);for(let i=0;i<4;i++)B(.12,3.2,.12,0xd8c8a0,-2.4+i*1.6,1.6,-5.7,{ns:true});   // 밧줄 벽
  for(const x of[-14,-9])B(.2,3.6,.2,0x888,x,1.8,2);B(5.6,.15,.15,0x888,-11.5,3.5,2,{ns:true});for(let i=0;i<5;i++)B(.06,.5,.06,0x888,-13.4+i*1.2,3.2,2,{ns:true});   // 철봉
  B(6,.05,3,0x3f6a3a,7,1.4,-3,{ns:true});for(const [x,z] of[[4,-4.4],[10,-4.4],[4,-1.6],[10,-1.6]])B(.14,1.4,.14,0x555,x,.7,z,{ns:true});   // 낮은 그물 포복
  B(.5,9,.5,0x6a4a2a,14,4.5,-8);B(.5,9,.5,0x6a4a2a,17,4.5,-8);B(4,.3,1.4,0x8a6a3a,15.5,9,-8);B(.12,.12,9,0xe8d8a8,15.5,4,-8,{ns:true}).visible=false;   // 레펠 탑
  for(let i=0;i<6;i++)B(1,.3,1,0x15151c,-6+i*1.1,.15,4.4+(i%2)*.3,{ns:true});   // 타이어 행렬
  signT(root,'극 기 훈 련',0,4.6,-9,6,'#4a5a3a','#ffd23f',0);
  const path=[[-10,3.4],[10,3.4],[10,.4],[-10,.4]];
  const o=regScene('sf_yugyuk',{root,cx,big:true,spots:{stand:{x:-6,y:0,z:3.4,yaw:Math.PI/2}},cam:{pos:[4,9.4,17.5],look:[0,1,-1]},env:{hemi:.88,sun:.85},bg:0xcfe4f4,path});
  addNpc(o,0,0,0,{job:'특수부대',path:[[-10,5.6],[10,5.6]],sp:2.6,d:2,age:21,male:true,outfit:CAMO()});addNpc(o,0,0,0,{job:'특수부대',path:[[10,6.8],[-10,6.8]],sp:2.2,d:6,age:22,male:true,outfit:CAMO()});
  addNpc(o,5,7.8,Math.PI,{job:'특수부대',pose:'idle',age:40,male:true,outfit:{top:0x3d4a2c,bottom:0x3f4d2e,shoe:0x111,jacket:null,tie:null,skirt:false,ribbon:null,cap:0x222}});
})();
(function(){   // 🪂 공수 강하
  const {root,cx}=newRoot(),B=Bx(root);
  const land=new THREE.Mesh(geo(200,1,200),mat(0x6ab85a));land.position.set(0,-40,0);root.add(land);
  for(let i=0;i<30;i++){const w=rand(6,20),d=rand(6,20);const m=new THREE.Mesh(geo(w,.4,d),mat([0xc8b050,0x4a9a4a,0x8a6a3a,0x9acb6a][i%4]));m.position.set(rand(-70,70),-39.4,rand(-70,70));root.add(m)}
  for(let i=0;i<5;i++){const r=new THREE.Mesh(geo(4,.3,60),mat(0x9a9aa2));r.position.set(-60+i*30,-39.2,0);root.add(r)}
  const clouds=[];for(let i=0;i<10;i++){const c=new THREE.Group();c.position.set(rand(-30,30),rand(-6,16),rand(-40,-5));root.add(c);for(let k=0;k<4;k++)box(rand(3,6),rand(1.5,2.5),rand(3,5),0xffffff,k*2.2-3,rand(0,.6),rand(-1,1),c,{ns:true});clouds.push(c)}
  const can=new THREE.Group();root.add(can);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(3,18,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x6a8a4a,side:THREE.DoubleSide}));dome.position.y=6.2;can.add(dome);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const l=box(.02,5.8,.02,0xeeeeee,Math.cos(a)*1.5,3,Math.sin(a)*1.5,can,{ns:true});l.rotation.z=Math.cos(a)*.26;l.rotation.x=-Math.sin(a)*.26}
  const o=regScene('sf_jump',{root,cx,big:true,spots:{stand:{x:0,y:8,z:0,yaw:0}},cam:{pos:[9,11.5,15],look:[0,10,0]},env:{hemi:1,sun:.9},bg:0x6ab8ff});
  o.tick=T=>{can.position.set(0,8,0);can.rotation.z=Math.sin(T*1.1)*.05;can.rotation.x=Math.sin(T*.9)*.04;clouds.forEach((c,i)=>{c.position.y+=.05;if(c.position.y>18)c.position.y=-8})};
  [[-6,10,-4],[7,12,-3],[-3,14,5]].forEach(([x,y,z])=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);const d=new THREE.Mesh(new THREE.SphereGeometry(2.2,14,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x6a8a4a,side:THREE.DoubleSide}));d.position.y=4.5;g.add(d);box(.5,1,.4,0x4f5f3a,0,0,0,g,{ns:true});sphOf&&meshIn(g,sphOf(.3),0xf0d0b0,0,.8,0,false);for(let i=0;i<4;i++){const a=i*Math.PI/2;const l=box(.02,4.4,.02,0xeeeeee,Math.cos(a)*1.1,2.3,Math.sin(a)*1.1,g,{ns:true});l.rotation.z=Math.cos(a)*.24;l.rotation.x=-Math.sin(a)*.24}});
})();
(function(){   // 🔥 생존 · 도피 훈련
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0x2a4a2a,0,'grass');
  for(const [x,z,s] of[[-12,-6,1.4],[-8,-10,1.2],[8,-9,1.5],[13,-4,1.2],[-15,4,1.3],[15,6,1.3],[0,-14,1.4],[-4,-12,1.1]])pineIn(root,x,z,s);
  B(5,.18,3,0x3f5a3a,-3.4,2,-3,{ns:true}).rotation.z=.4;B(.12,2.4,.12,0x6a4a2a,-5.6,1.2,-4.4,{ns:true});B(.12,1.2,.12,0x6a4a2a,-1.2,.6,-4.4,{ns:true});   // 위장 천막
  B(1.4,.5,.5,0x5a3a22,-1.2,.25,.2);B(1.4,.5,.5,0x5a3a22,1.6,.25,.4);B(.7,.9,.4,0x4f5f3a,2.2,.45,-2.6,{ns:true});   // 통나무 의자 · 배낭
  for(let i=0;i<6;i++)B(.18,.12,.5,0x4a3a22,-.5+Math.cos(i)*.4,.1,-1.4+Math.sin(i)*.4,{ns:true}).rotation.y=i;
  const fire=glow(.5,.5,.5,0xff8a2a,0,.4,-1.4,root);const fl=new THREE.PointLight(0xff8a30,1.4,16);fl.position.set(0,1,-1.4);root.add(fl);const st=steam(root,0,.8,-1.4,3,0xcfcfcf,1.2,.15,.1);
  for(let i=0;i<40;i++)glow(.08,.08,.04,0xffffff,rand(-14,14),rand(6,12),-18,root);
  const o=regScene('sf_survive',{root,cx,big:true,spots:{sit:{x:-.4,y:0,z:1,yaw:Math.PI,h:.54},stand:{x:-.4,y:0,z:2.4,yaw:Math.PI}},cam:{pos:[5.4,3.8,7],look:[0,1.1,-.6]},env:{hemi:.3,sun:.1},bg:0x0c1424});
  o.tick=T=>{setC(fire,Math.sin(T*11)>0?0xff8a2a:0xffc040);fl.intensity=1.1+Math.sin(T*13)*.4;st(T)};
  addNpc(o,1.6,.4,Math.PI,{job:'특수부대',pose:'sit',age:22,male:true,outfit:CAMO()});addNpc(o,-2.8,-2.4,.5,{job:'특수부대',pose:'idle',age:23,male:false,outfit:CAMO()});
})();
(function(){   // 🗺️ 작전 브리핑
  const {root,B,o}=homeScene('sf_brief',13,10,4.4,0x4a4e48,0x6a6e66,0x2a2e28,'concrete',null,{stand:{x:-1.6,y:0,z:1.8,yaw:Math.PI},sit:{x:-1.6,y:0,z:1.8,yaw:Math.PI}},{pos:[8,6.4,7.4],look:[0,1.1,-.4]},{hemi:.5,sun:.15},0x2a2e28);
  B(5.4,.16,3,0x3a3e38,0,1.0,-.4);for(const [dx,dz] of[[-2.4,-1.3],[2.4,-1.3],[-2.4,.5],[2.4,.5]])B(.18,1,.18,0x222,dx,.5,-.4+dz,{ns:true});
  canvasPlane(4.8,2.6,480,260,(c,w,h)=>{c.fillStyle='#d8d0a8';c.fillRect(0,0,w,h);c.strokeStyle='#a8a078';c.lineWidth=1.5;for(let i=0;i<14;i++){c.beginPath();c.ellipse(240+i*3,140,40+i*14,22+i*8,i*.05,0,7);c.stroke()}c.strokeStyle='#d23a3a';c.lineWidth=5;c.setLineDash([14,8]);c.beginPath();c.moveTo(60,230);c.bezierCurveTo(160,190,250,200,300,120);c.lineTo(390,60);c.stroke();c.setLineDash([]);c.fillStyle='#d23a3a';c.beginPath();c.arc(390,60,9,0,7);c.fill();c.fillStyle='#2a5fa8';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('작전 구역',300,40)},root,0,1.09,-.4).rotation.x=-Math.PI/2;
  B(5,2.4,.2,0x15151c,0,2.6,-4.8);canvasPlane(4.6,2.1,460,210,(c,w,h)=>{c.fillStyle='#0c1a14';c.fillRect(0,0,w,h);c.fillStyle='#4aff8a';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText('작전 브리핑',20,50);c.font="22px 'Malgun Gothic',sans-serif";['● 목표: 적 지역 핵심 시설 확보','● 침투: 야간 · 소수 정예','● 철수: 06:00 집결지','● 암호명: 새벽'].forEach((t,i)=>c.fillText(t,24,100+i*34))},root,0,2.6,-4.68);
  const l=new THREE.PointLight(0xcfe8ff,.8,20);l.position.set(0,3.6,0);root.add(l);
  const OFF=()=>({top:0xf4f4f4,jacket:0x2a3a2a,bottom:0x2a3a2a,tie:0x222,skirt:false,ribbon:null,shoe:0x111});
  addNpc(o,-2.8,-1.6,Math.PI/2,{job:'장교',pose:'idle',age:46,male:true,outfit:OFF()});addNpc(o,2.8,-1.6,-Math.PI/2,{job:'장교',pose:'idle',age:41,male:true,outfit:OFF()});addNpc(o,1.4,1.8,Math.PI,{job:'특수부대',pose:'aim',age:23,male:true,outfit:CAMO()});addNpc(o,3.2,1.6,Math.PI,{job:'특수부대',pose:'idle',age:24,male:true,outfit:CAMO()});
})();
(function(){   // 🌑 야간 침투: 철책선
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,40,0x1c2a1c,0,'grass');
  for(let i=0;i<10;i++){B(.14,3,.14,0x333,-18+i*4,1.5,-4,{ns:true});for(const y of[.6,1.4,2.2,2.9]){B(4.1,.04,.04,0x555,-16+i*4,y,-4,{ns:true})}}
  for(let i=0;i<9;i++){const z=B(.5,.5,.04,0x444,-16+i*4,2.1,-4.1,{ns:true});z.rotation.z=i}   // 가시 철조망 느낌
  for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(rand(6,10),rand(5,9),5),mat(0x0f1a14));h.position.set(-24+i*8,rand(2,4),-17);root.add(h)}
  B(1.4,9,1.4,0x2a2a2a,18,4.5,-12);B(2.2,1,2.2,0x3a3a3a,18,9.2,-12);const sl=new THREE.SpotLight(0xfff4d0,2.2,60,.35,.4,1);sl.position.set(18,9.2,-12);root.add(sl);root.add(sl.target);
  const beam=new THREE.Mesh(new THREE.ConeGeometry(4,26,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.1,side:THREE.DoubleSide}));beam.position.set(18,9.2,-12);root.add(beam);
  const moon=glow(2,2,.2,0xdfe8ff,-14,16,-24,root);const ml=new THREE.PointLight(0x8aaae0,1.1,60);ml.position.set(-4,10,4);root.add(ml);
  const o=regScene('sf_infiltrate',{root,cx,big:true,spots:{stand:{x:-4,y:0,z:1,yaw:Math.PI}},cam:{pos:[2.6,3.4,6.6],look:[-3.4,1.2,-2]},env:{hemi:.42,sun:.12},bg:0x0b1226});
  o.tick=T=>{const a=Math.sin(T*.5)*1.1;sl.target.position.set(18+Math.sin(T*.5)*-16,0,-4+Math.cos(T*.5)*4);beam.lookAt(sl.target.position);beam.rotateX(Math.PI/2)};
  [[-6.4,.4],[-2,2]].forEach(([x,z])=>addNpc(o,x,z,Math.PI,{job:'특수부대',pose:'aim',age:23,male:true,outfit:DARKOPS()}));addNpc(o,-8.4,-1.6,Math.PI/2,{job:'특수부대',pose:'aim',age:24,male:true,outfit:DARKOPS()});
})();
(function(){   // 💥 교전 (연기와 섬광, 실루엣만)
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,40,0x6a5a42,0,'sand');
  for(const [x,z,s] of[[-6,-4,1.2],[4,-6,1.5],[-10,-8,1],[9,-3,1.1]]){B(2*s,1.2*s,1.6*s,0x5a5448,x,.6*s,z);B(1.3*s,.8*s,1.2*s,0x4a4438,x+.4,1.4*s,z-.2,{ns:true})}
  for(let i=0;i<5;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(rand(6,9),rand(5,8),5),mat(0x3a3028));h.position.set(-22+i*10,rand(2,3.5),-20);root.add(h)}
  const smoke=[];for(let i=0;i<14;i++){const m=box(rand(1.4,2.6),rand(1.2,2),rand(1.4,2.4),0x8a8a8a,rand(-12,12),rand(.6,2.5),rand(-10,-2),root,{ns:true});m.material=new THREE.MeshLambertMaterial({color:0x9a9a98,transparent:true,opacity:.35});smoke.push(m)}
  const sil=[];for(let i=0;i<6;i++){const g=new THREE.Group();g.position.set(-12+i*4.4,0,-13+(i%2)*1.6);root.add(g);box(.6,1.5,.4,0x15151a,0,.9,0,g,{ns:true});box(.4,.4,.4,0x15151a,0,1.8,0,g,{ns:true});const f=glow(.25,.25,.25,0xffd060,.5,1.3,.4,g);sil.push(f)}   // 멀리 보이는 실루엣과 총구 섬광
  const exp=new THREE.PointLight(0xff8a30,0,40);exp.position.set(2,3,-8);root.add(exp);
  const o=regScene('sf_battle',{root,cx,big:true,spots:{stand:{x:0,y:0,z:1.4,yaw:Math.PI}},cam:{pos:[5,3.8,7.4],look:[0,1.2,-3]},env:{hemi:.45,sun:.35},bg:0x8a6a48});
  const mf=glow(.3,.3,.3,0xffe080,0,1.4,.6,root);
  o.tick=T=>{smoke.forEach((m,i)=>{m.position.y=1+((T*.3+i*.4)%1)*2.2;m.material.opacity=.4-((T*.3+i*.4)%1)*.3});sil.forEach((f,i)=>{f.visible=Math.sin(T*(8+i)+i*2)>.78});mf.visible=Math.sin(T*12)>.7;mf.position.set(0,1.42,.5);exp.intensity=Math.max(0,Math.sin(T*1.7)*Math.sin(T*1.7)*Math.sin(T*1.7)>.9?3:0)};
  [[-2.8,1.6],[2.8,1.2],[-5.4,.6]].forEach(([x,z])=>addNpc(o,x,z,Math.PI,{job:'특수부대',pose:'aim',age:23,male:true,outfit:DARKOPS()}));
})();
(function(){   // 🎖️ 훈장 수여식
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,36,0xc9c3b4,0,'stone');
  B(30,6,1.4,0x6a7a62,0,3,-12);signT(root,'무 공 훈 장 수 여 식',0,5.4,-11.2,9,'#2a3a2a','#ffd23f',0);
  B(6,.5,3,0x6a4a2a,0,.25,-6);B(.14,6,.14,0xcfcfcf,-5,3,-6,{ns:true});B(.14,6,.14,0xcfcfcf,5,3,-6,{ns:true});B(2.4,1.5,.06,0x2a5fa8,-6.2,5,-6,{ns:true});B(2.4,1.5,.06,0xcc2f2f,6.2,5,-6,{ns:true});
  const o=regScene('sf_ceremony',{root,cx,big:true,spots:{stand:{x:0,y:.5,z:-5.2,yaw:Math.PI}},cam:{pos:[4,4.6,5.8],look:[0,1.6,-6]},env:{hemi:.95,sun:.85},bg:0xcfeaff});
  addNpc(o,0,-6.8,0,{pose:'idle',y:.5,age:52,male:true,outfit:DRESS()});
  for(let r=0;r<3;r++)for(let c=0;c<7;c++)addNpc(o,-9+c*3,-1+r*2.4,0,{pose:'idle',age:22,male:true,outfit:DRESS()});
})();
