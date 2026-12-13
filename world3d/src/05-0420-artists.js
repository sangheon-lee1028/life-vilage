/* ===== 예술가·재벌 루트 일터: 화실 · 서재 · 사진 스튜디오 · 녹음실 · 힙합 스튜디오 · 회장실 ===== */
const artCanvas=(seed)=>(c,w,h)=>{c.fillStyle=['#f4e8d0','#d8e8f4','#f4d8e0','#e0f0d8'][seed%4];c.fillRect(0,0,w,h);for(let i=0;i<14;i++){c.fillStyle=['#e0503a','#3a7ae0','#f0c030','#3aa870','#8a4ac0','#222'][(i+seed)%6];c.globalAlpha=.75;c.beginPath();c.arc((i*53+seed*31)%w,(i*37+seed*17)%h,14+(i*7)%40,0,7);c.fill()}c.globalAlpha=1};
(function(){   // 🎨 화실
  const {root,B,o}=homeScene('work_atelier',14,10,4.8,0xc8b090,0xf4f0e8,0x9a8a6a,'wood',null,{stand:{x:-.6,y:0,z:1.4,yaw:Math.PI},sit:{x:-.6,y:0,z:1.4,yaw:Math.PI}},{pos:[9.4,6.4,8],look:[0,1.5,-.6]},{hemi:.9,sun:.6},0xe8e0d0);
  B(.2,3.4,6.4,0xbfe4ff,-6.9,2.6,-.4,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfeaff,transparent:true,opacity:.55});
  for(const [x,z,sd] of[[-.6,-1.2,1],[2.6,-2.4,2],[-3.6,-2.8,3]]){B(.12,2.6,.12,0x8a6a3a,x-.7,1.3,z,{ns:true});B(.12,2.6,.12,0x8a6a3a,x+.7,1.3,z,{ns:true});B(.12,2.2,.12,0x8a6a3a,x,1.1,z-.8,{ns:true});B(1.8,1.4,.08,0xfafaf5,x,1.9,z+.05,{ns:true});canvasPlane(1.7,1.3,170,130,artCanvas(sd),root,x,1.9,z+.1)}
  for(let i=0;i<5;i++){B(1.4,1,.08,0xf4f0e0,-5.5+i*2.2,3.4,-4.9);canvasPlane(1.3,.9,130,90,artCanvas(i+4),root,-5.5+i*2.2,3.4,-4.84)}
  for(const [x,z,c] of[[3.6,1.4,0xe0503a],[4.2,1.8,0x3a7ae0],[3.2,2.2,0xf0c030]]){B(.5,.5,.5,0xcfcfd4,x,.25,z,{ns:true});B(.4,.1,.4,c,x,.55,z,{ns:true})}
  B(2,.14,1,0x8a6a3a,4,1.1,-3.2);for(let i=0;i<5;i++)B(.12,.4,.12,[0xe0503a,0x3a7ae0,0xf0c030,0x3aa870,0x8a4ac0][i],3.4+i*.3,1.35,-3.2,{ns:true});
  for(let i=0;i<8;i++){const sp=B(.4+Math.random()*.4,.02,.4,[0xe0503a,0x3a7ae0,0xf0c030,0x3aa870][i%4],-3+Math.sin(i*2)*3,.02,1+Math.cos(i*3)*2,{ns:true});sp.rotation.y=i}
  addNpc(o,4.6,.6,-.9,{pose:'idle',age:32,male:false,outfit:CASUAL(0xf0f0f0,0x3a3f52)});
})();
(function(){   // ✍️ 소설가의 서재
  const {root,B,o}=homeScene('work_writer',12,9,4.4,0x7a5a3a,0xe0d4b8,0x5a4228,'wood',null,{sit:{x:0,y:0,z:.2,yaw:Math.PI},stand:{x:0,y:0,z:.2,yaw:Math.PI}},{pos:[7,5.2,6],look:[0,1.3,-.4]},{hemi:.55,sun:.2},0x2a2018);
  B(3,.14,1.6,0x5a3a22,0,1.0,-1.4);for(const [dx,dz] of[[-1.3,-.6],[1.3,-.6],[-1.3,.6],[1.3,.6]])B(.14,1,.14,0x3a2412,dx,.5,-1.4+dz,{ns:true});
  B(.9,.5,.06,0x15151c,0,1.4,-1.7,{ns:true});glow(.8,.42,.03,0x7bdcff,0,1.4,-1.66,root);B(.8,.04,.5,0xfffdf0,-1,1.08,-1.2,{ns:true});for(let i=0;i<5;i++)B(.7,.05,.5,0xfffdf0,1,1.1+i*.05,-1.2,{ns:true});B(.14,.14,.14,0xe8e8e8,.4,1.15,-1.1,{ns:true});
  B(.1,.6,.1,0x555,1.4,1.3,-1.7,{ns:true});glow(.4,.06,.4,0xffe8a0,1.4,1.62,-1.7,root);const l=new THREE.PointLight(0xffd890,.9,12);l.position.set(1.4,1.8,-1.2);root.add(l);
  for(const x of[-5.2,5.2]){B(.5,3.8,5.4,0x4a3018,x,1.9,-.6);for(let r=0;r<5;r++)for(let i=0;i<8;i++)B(.2,.6,.4,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x8a8a8a][(i+r)%5],x*.96,.5+r*.7,-2.8+i*.62,{ns:true})}
  B(1.2,.9,.9,0x7a5a3a,0,.45,1.5);B(.9,.9,.12,0x6a3a22,0,1,1.9);   // 안락의자 느낌
  B(.2,2.6,2,0x1a2a4a,0,2.6,-4.4,{ns:true});for(let i=0;i<30;i++)glow(.05,.5,.02,0xaac8ff,-.9+Math.random()*1.8,2.6+Math.random()*1.2,-4.34,root);   // 창밖 빗줄기
  B(1,.4,.5,0x5a3a22,-3.4,.2,3);
})();
(function(){   // 📷 사진 스튜디오
  const {root,B,o}=homeScene('work_photo',14,10,4.6,0xd8d8dc,0xf4f4f6,0x8a8a92,'concrete',null,{stand:{x:1.6,y:0,z:1.6,yaw:Math.PI},sit:{x:1.6,y:0,z:1.6,yaw:Math.PI}},{pos:[9,6,8.6],look:[0,1.4,-.8]},{hemi:.85,sun:.5},0xe0e0e4);
  B(6,4,.1,0xfafafa,0,2,-4.6,{ns:true});B(6,.06,3.4,0xfafafa,0,.04,-3,{ns:true});
  for(const [x,z] of[[-3.4,-2],[3.4,-2],[-3.8,.6]]){B(.1,2.6,.1,0x333,x,1.3,z,{ns:true});B(1,1,.4,0x222,x,2.7,z,{ns:true});glow(.9,.9,.06,0xffffff,x,2.7,z+.22,root)}
  B(.1,1.6,.1,0x333,1,.8,-.4,{ns:true});B(.1,1.6,.1,0x333,.6,.8,-.1,{ns:true});B(.1,1.6,.1,0x333,1.4,.8,-.1,{ns:true});B(.7,.55,.5,0x1a1a1a,1,1.8,-.4);B(.4,.4,.5,0x2a2a2a,1,1.8,-.8);glow(.26,.26,.04,0x2a4a8a,1,1.8,-1.07,root);
  B(.6,.5,.5,0xdedede,-1.4,.25,.6,{ns:true});
  for(let i=0;i<6;i++){B(.04,.04,6,0x888,-3+i*.0,3.8,-4.4,{ns:true}).visible=false;B(.8,1.1,.04,0xf4f0e0,-4+i*1.3,3.4,-4.4,{ns:true});canvasPlane(.7,1,70,100,artCanvas(i+9),root,-4+i*1.3,3.4,-4.36)}
  B(2,.14,1,0x5a5a62,-5,1.1,1.6);B(.8,.5,.04,0x15151c,-5,1.5,1.4,{ns:true});glow(.7,.4,.02,0x9acbe8,-5,1.5,1.42,root);
  addNpc(o,0,-2.6,0,{pose:'wave',age:24,male:false,outfit:CASUAL(0xf0a8c0,0x2a2a38)});
})();
(function(){   // 🎤 녹음실
  const {root,B,o}=homeScene('work_record',13,9,4.2,0x3a3a44,0x2a2a32,0x1a1a22,'carpet',null,{stand:{x:2.4,y:0,z:-1.4,yaw:0},sit:{x:2.4,y:0,z:-1.4,yaw:0}},{pos:[8.4,5.2,7.6],look:[1,1.4,-.8]},{hemi:.85,sun:.3},0x2a2a34);
  for(let i=0;i<12;i++)B(1.2,1.2,.3,i%2?0x3a3a44:0x2a2a32,-6+i*1.1,2.2+Math.floor(i/6)*1.3,-4.4,{ns:true});   // 방음 폼
  B(5,3,.2,0x9ec8e0,-.4,1.6,-.2,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9ec8e0,transparent:true,opacity:.28});   // 부스 유리
  B(.08,1.9,.08,0x222,2.4,.95,-2.4,{ns:true});B(.5,.5,.04,0x222,2.4,1.9,-2.3,{ns:true});B(.18,.18,.3,0x111,2.4,1.85,-2.1,{ns:true});
  B(4,.2,1.4,0x2a2a32,-3.4,1.05,1.6);for(let i=0;i<20;i++){glow(.08,.3,.04,[0x4aff8a,0xffd23f,0xff4a4a][i%3],-5+i*.2,1.3,1.4,root)}for(let i=0;i<4;i++)B(.5,.7,.04,0x111,-4.4+i*1.1,1.9,1.1,{ns:true}).rotation.x=-.5;
  B(.8,1.8,.7,0x1a1a22,-6,.9,-1);B(.8,1.8,.7,0x1a1a22,-6,.9,.8);glow(.5,.5,.04,0xffffff,-6,1.1,-.6,root);
  const lt=[new THREE.PointLight(0xff4fa8,.8,10),new THREE.PointLight(0x4fa8ff,.6,10)];lt[0].position.set(2,3,-2);lt[1].position.set(-3,3,1);lt.forEach(l=>root.add(l));
  glow(2.4,.1,.1,0xff3a3a,2.4,3.4,-4.4,root);signT(root,'ON AIR',0,3.2,-4.3,2.2,'#2a0a0a','#ff3a3a',0);
  addNpc(o,-3.2,2.8,Math.PI,{pose:'sit',age:34,male:true,outfit:CASUAL(0x2a2a38,0x15151c)});
})();
(function(){   // 🎧 힙합 스튜디오 · 사이퍼
  const {root,B,o}=homeScene('work_rap',14,10,4.6,0x3a3a40,0x4a4a52,0x2a2a30,'concrete',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},{pos:[8.4,5.4,8],look:[0,1.4,-.4]},{hemi:.5,sun:.15},0x15151a);
  B(10,4,.2,0x2a2a32,0,2,-4.8);canvasPlane(9.6,3.8,960,380,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);const cs=['#ff4a8a','#4ad8ff','#ffd23f','#7aff9a','#b08aff'];c.font="bold 150px 'Malgun Gothic',sans-serif";c.textAlign='center';c.lineWidth=10;c.strokeStyle='#111';c.strokeText('FLOW',w/2,200);const g=c.createLinearGradient(0,0,w,0);cs.forEach((x,i)=>g.addColorStop(i/4,x));c.fillStyle=g;c.fillText('FLOW',w/2,200);c.font="bold 56px sans-serif";c.fillStyle='#fff';c.fillText('HIP HOP · CYPHER',w/2,300);for(let i=0;i<30;i++){c.fillStyle=cs[i%5];c.globalAlpha=.4;c.fillRect((i*83)%w,(i*47)%h,10+i%5*6,6);}c.globalAlpha=1},root,0,2,-4.68);
  B(1.8,1.2,.8,0x15151a,-4.8,.6,-3.6);B(1.8,1.2,.8,0x15151a,4.8,.6,-3.6);for(const x of[-4.8,4.8]){meshIn(root,cylOf(.5,.5,.1,16),0x222,x,1.25,-3.2,false).rotation.x=Math.PI/2;glow(.3,.3,.04,0xff4a8a,x,.6,-3.18,root)}
  B(2.4,.14,.8,0x222,0,1.1,-3.4);for(const dx of[-.7,.7])meshIn(root,cylOf(.4,.4,.05,16),0x111,dx,1.2,-3.4,false);
  const ls=[new THREE.PointLight(0xff4a8a,1,12),new THREE.PointLight(0x4ad8ff,1,12),new THREE.PointLight(0xffd23f,.8,12)];[[-3,3,0],[3,3,0],[0,3,-3]].forEach((p,i)=>{ls[i].position.set(...p);root.add(ls[i])});
  o.tick=T=>ls.forEach((l,i)=>{l.intensity=.7+Math.abs(Math.sin(T*2+i*2))*1.2});
  for(const [x,z,ry] of[[-2.6,.4,.6],[2.6,.4,-.6],[-2.2,-1.8,.3],[2.2,-1.8,-.3],[0,-2.4,0]])addNpc(o,x,z,ry,{job:'래퍼',tint:true,pose:'wave',age:25,male:z>-2,outfit:CASUAL(pick1([0x15151c,0xcc2f3f,0xe0b04a]),0x2a2a38),hair:0x15151c});
})();
(function(){   // 🏙️ 회장실
  const {root,B,o}=homeScene('chairman',16,11,5,0x3a2a22,0x4a3a30,0x2a1a14,'wood',null,{sit:{x:0,y:0,z:-2.6,yaw:0},stand:{x:0,y:0,z:-2.6,yaw:0}},{pos:[10,6.4,9.8],look:[0,1.6,-1]},{hemi:.55,sun:.2},0x0a0a18);
  B(14,3.8,.2,0x0a0f2a,0,2.5,-5.4,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x1a2a5a,transparent:true,opacity:.5});
  for(let i=0;i<36;i++){const h=rand(2,8);B(rand(.8,1.6),h,.6,0x15152a,-7+i*.4,h/2-1,-9,{ns:true});for(let k=0;k<Math.min(8,h*1.4);k++)if(Math.random()<.5)glow(.12,.14,.04,[0xffe08a,0xfff6d0,0x8ad8ff][k%3],-7+i*.4+rand(-.1,.1),.6+k*.7-.4,-8.65,root)}
  B(4.4,.2,2,0x2a1a10,0,1.1,-3.8);B(4.2,.9,1.8,0x1a0e08,0,.5,-3.8);B(.8,.04,.5,0xfffdf0,-.6,1.22,-3.7,{ns:true});B(.14,.1,.14,0xd4af37,.9,1.28,-3.7,{ns:true});
  B(1.2,.16,1.2,0x7a1f1f,0,.5,-2.6);B(1.2,1.2,.2,0x7a1f1f,0,1.1,-2.0);   // 가죽 의자
  B(.2,2,6,0x5a3a22,-7.7,1,-1);for(let i=0;i<4;i++)B(.4,.3+i*.15,.4,[0xd4af37,0xcfcfd4,0x8aa8c8,0xe0b04a][i],-7.4,2.2+i*.3,-3+i*1.2,{ns:true});   // 사옥 모형 · 트로피
  B(2.6,.14,3.4,0x5a1a1a,0,.07,.4,{ns:true});B(.7,.7,.7,0x7a5a3a,-4,.35,1.6);B(.7,.7,.7,0x7a5a3a,4,.35,1.6);
  signT(root,'CHAIRMAN',-4.6,3.6,-5.3,2.4,'#1a1208','#d4af37',0);
  const l=new THREE.PointLight(0xffd890,1,22);l.position.set(0,4,-1);root.add(l);
  const SEC=(c)=>({top:0xf4f4f4,jacket:c,bottom:c,tie:0xd4af37,skirt:false,ribbon:null,shoe:0x111});
  addNpc(o,-4.8,1.8,.6,{pose:'idle',age:35,male:false,outfit:SEC(0x2a2a38)});addNpc(o,4.8,1.8,-.6,{pose:'idle',age:42,male:true,outfit:SEC(0x1a2a3a)});
})();
