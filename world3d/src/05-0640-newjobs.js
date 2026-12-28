/* ===== 새 직업 장면 8곳: 🕶️ 정보요원(본부·비 오는 밤 골목) · ❄️ 극지 연구원(기지·연구동) · 🌊 해양 탐사원(잠수정·해저) · 🎩 마술사(무대·바) =====
 * 모든 장면은 분위기와 소품 중심이고, 위험·갈등은 몸짓과 연출로만 표현한다. */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||null});
  /* ===== 🕶️ 정보 기관 본부: 모니터 벽 · 암호 해독 테이블 · 작전 지도 ===== */
  (function(){
    const {root,B,o}=homeScene('spy_hq',18,12,5.6,0x20242c,0x161a22,0x0e1118,'carpet',null,{sit:{x:0,y:0,z:1.6,yaw:Math.PI},stand:{x:0,y:0,z:1.6,yaw:Math.PI}},{pos:[7,4.8,9],look:[0,1.8,-2]},{hemi:1,sun:.3},0x10141c);
    const mons=[];for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-6.5+i*2.6,y=2.4+r*1.7;B(2.3,1.5,.12,0x0a0e16,x,y,-5.9);mons.push(glow(2,1.2,.02,[0x4aff8a,0x4ab8ff,0xffd23f,0xff4a4a][(i+r)%4],x,y,-5.82,root))}
    canvasPlane(5,2.4,500,240,(c,w,h)=>{c.fillStyle='#04101a';c.fillRect(0,0,w,h);c.fillStyle='#1a5a3a';c.fillRect(60,60,170,100);c.fillRect(250,90,200,90);c.strokeStyle='#ffd23f';c.setLineDash([8,6]);c.lineWidth=3;c.beginPath();c.moveTo(80,150);c.lineTo(250,110);c.lineTo(420,150);c.stroke();c.fillStyle='#ff4a4a';[[80,150],[250,110],[420,150]].forEach(([x,y])=>c.fillRect(x-6,y-6,12,12));c.fillStyle='#7bdcff';c.font="bold 22px monospace";c.fillText('CLASSIFIED · OPERATION 7',20,34)},root,5.8,2.5,-3);
    B(5.4,.14,2.2,0x2a2e38,-1,1,-1.2);for(const x of[-3,1])B(.14,1,.14,0x555,x,.5,-1.2,{ns:true});
    for(let i=0;i<4;i++)B(.9,.04,.6,0xe8e0c8,-2.6+i*1.4,1.1,-1.2,{ns:true});B(.5,.3,.4,0x15151a,-.6,1.2,-1.3,{ns:true});glow(.4,.2,.02,0x4aff8a,-.6,1.24,-1.08,root);   // 서류와 암호 장비
    for(const x of[-8,8]){B(.8,2.2,.8,0x3a3e48,x,1.1,-4,{ns:true});glow(.5,.1,.04,0xff3a3a,x,1.9,-3.58,root)}   // 서버 랙
    const L=new THREE.PointLight(0x7bdcff,.8,26);L.position.set(0,4.6,-2);root.add(L);
    const gl=meshIn(root,sphOf(.7),0x4ab8ff,-1,2.1,-1.2,false);gl.material=gl.material.clone();gl.material.transparent=true;gl.material.opacity=.55;gl.material.wireframe=true;   // 홀로그램 지구본
    for(let i=0;i<5;i++)glow(2.4,.06,1.2,0xdff4ff,-7+i*3.6,5.5,-2,root);for(const x of[-5.5,5.5])glow(.12,.04,10,0x4ab8ff,x,.06,0,root);
    for(const [x,z,a,y] of[[-3,-.2,Math.PI/2,48],[1.8,-2.2,-Math.PI/2,41]])addNpc(o,x,z,a,{job:'정보요원',pose:'typing',age:y,male:true,outfit:OUT(0x2a2a32,0x2a2a32,0x2a2a32)});
    addNpc(o,4,0,-.6,{job:'정보요원',pose:'idle',age:36,male:false,outfit:OUT(0xe8e0d0,0x2a2a32,0x2a2a32)});
    o.tick=T=>{gl.rotation.y=T*.8;mons.forEach((m,i)=>setC(m,Math.sin(T*1.7+i*1.3)>-.4?[0x4aff8a,0x4ab8ff,0xffd23f,0xff4a4a][i%4]:0x16303a))};
  })();
  /* ===== 🌧️ 비 오는 밤의 골목: 가로등 · 네온 · 검은 세단 · 우산 쓴 사람들 (미행·접선) ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,70,50,0x1c1c24,0,'asphalt');B(24,.05,3.2,0x2a2a34,0,.05,0,{ns:true});
    for(let i=0;i<9;i++){const h=6+((i*7)%7);B(4.2,h,4,[0x2a2e40,0x30344a,0x262a3a][i%3],-17+i*4.4,h/2,-8);for(let k=0;k<h*.9;k++)if(RND()<.5)glow(.5,.5,.04,0xffe49a,-18.4+i*4.4+(k%3)*1.2,.8+Math.floor(k/3)*1.2,-5.95,root)}
    const neon=[0xff3a8a,0x3a8aff,0xffd23f,0x3aff9a],sg=[];
    ['BAR','호텔','24H','RAMEN'].forEach((t,i)=>{canvasPlane(2.6,.8,260,80,(c,w,h)=>{c.fillStyle='#12121a';c.fillRect(0,0,w,h);const col='#'+neon[i].toString(16).padStart(6,'0');c.fillStyle=col;c.shadowColor=col;c.shadowBlur=12;c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2)},root,-12+i*7.4,3.4,-5.9)});
    for(const x of[-12,-2,8])B(.14,5,.14,0x555a66,x,2.5,2.6,{ns:true});for(const x of[-12,-2,8])sg.push(glow(.6,.14,.3,0xfff2b0,x+.3,4.9,2.6,root));
    const car=new THREE.Group();car.position.set(7,0,4.2);root.add(car);box(4.4,.8,1.9,0x15151a,0,.8,0,car);box(2.4,.7,1.8,0x15151a,-.2,1.5,0,car);box(2,.5,1.84,0x2a3a4a,-.2,1.52,0,car,{ns:true});for(const wx of[-1.4,1.4])for(const wz of[-.95,.95]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.3,14),new THREE.MeshLambertMaterial({color:0x0a0a0e}));w.rotation.x=Math.PI/2;w.position.set(wx,.4,wz);car.add(w)}glow(.1,.2,.4,0xfff4d0,2.22,.9,.7,car);glow(.1,.2,.4,0xfff4d0,2.22,.9,-.7,car);
    const rain=[];for(let i=0;i<110;i++){const m=box(.03,.7,.03,0x9ab0cc,rand(-16,16),rand(.5,9),rand(-6,8),root,{ns:true});rain.push(m)}
    const o=regScene('spy_night',{root,cx,spots:{stand:{x:-3,y:0,z:3,yaw:Math.PI/2},sit:{x:-3,y:0,z:3,yaw:Math.PI/2}},cam:{pos:[2,3.4,12],look:[0,1.8,0]},env:{hemi:.4,sun:.05},bg:0x07080f});
    const L1=new THREE.PointLight(0xff4a9a,.9,24);L1.position.set(-8,3.4,-3);root.add(L1);const L2=new THREE.PointLight(0x4a8aff,.9,24);L2.position.set(8,3.4,-3);root.add(L2);
    const TC=(c)=>({top:c,bottom:0x1a1a22,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null});
    addNpc(o,-3,3,Math.PI/2,{job:'정보요원',tint:true,pose:'idle',age:34,male:true,outfit:TC(0x3a3a42)});addNpc(o,4.4,1.4,-Math.PI/2,{job:'정보요원',tint:true,pose:'idle',age:40,male:true,outfit:TC(0x2a2a30)});addNpc(o,-9,3,0,{job:'정보요원',tint:true,pose:'idle',age:28,male:false,outfit:TC(0x6a3a3a)});
    o.tick=T=>{rain.forEach((m,i)=>{m.position.y-=.34;if(m.position.y<.2)m.position.y=9});L1.intensity=.7+Math.abs(Math.sin(T*2))*.5;L2.intensity=.7+Math.abs(Math.cos(T*2.3))*.5;sg.forEach((m,i)=>setC(m,Math.sin(T*3+i)>-.7?0xfff2b0:0x7a6a30))};
  })();
  /* ===== ❄️ 극지 기지: 붉은 컨테이너 기지 · 눈 덮인 벌판 · 오로라 · 펭귄 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,160,120,0xe8f0fa,0,'asphalt');
    for(let i=0;i<14;i++){const x=-30+i*5+((i*7)%4),z=-14-((i*5)%12);const h=1.5+(i%3);B(3+(i%2),h,2,0xf6fbff,x,h/2,z,{ns:true})}   // 눈 언덕
    const mkBox=(x,z,w,d,c)=>{B(w,2.6,d,c,x,1.3,z);B(w+.2,.2,d+.2,0x9a2a2a,x,2.7,z,{ns:true});for(let i=0;i<Math.floor(w/1.4);i++)glow(.6,.5,.05,0xfff0b0,x-w/2+.9+i*1.4,1.5,z+d/2+.04,root)};
    mkBox(0,-4,8,3,0xcc3a2a);mkBox(-9,-3,6,3,0x3a5a8a);mkBox(8,-6,6,3,0xcc3a2a);B(.2,6,.2,0x888,12,3,-3,{ns:true});B(2.2,1.2,.05,0x3a8ae8,13.1,5.6,-3,{ns:true});   // 기지와 깃발
    B(.2,8,.2,0x999,-14,4,-2,{ns:true});B(2.4,.14,.14,0x999,-14,7.5,-2,{ns:true});   // 안테나
    const sled=new THREE.Group();sled.position.set(-4,0,3.4);root.add(sled);box(2.4,.3,1,0xe8a838,0,.3,0,sled);box(.8,.8,.8,0x3a4a5a,.4,.85,0,sled);box(2.4,.08,.14,0x666,0,.1,.5,sled,{ns:true});box(2.4,.08,.14,0x666,0,.1,-.5,sled,{ns:true});
    /* 오로라: 하늘의 초록·보라 리본 */
    const au=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(36,9),new THREE.MeshBasicMaterial({color:[0x3aff9a,0x6a8aff,0x9a4aff,0x3aff9a,0x4ad8ff][i],transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));m.position.set(-24+i*12,16+(i%2)*2,-36);m.rotation.y=(i-2)*.1;root.add(m);au.push(m)}
    for(let i=0;i<100;i++)glow(.2,.2,.04,0xffffff,rand(-50,50),rand(8,30),-42,root);
    /* 펭귄(상자로 만든 귀여운 펭귄들) */
    const peng=[];for(let i=0;i<7;i++){const g=new THREE.Group();g.position.set(-7+i*.8+(i%2)*.4,0,-1+(i%3)*.8);g.rotation.y=Math.PI*.9+(i-3)*.15;root.add(g);box(.5,.7,.4,0x15151a,0,.4,0,g);box(.36,.5,.1,0xf6f6f6,0,.38,.2,g,{ns:true});box(.34,.3,.34,0x15151a,0,.9,0,g);box(.1,.07,.16,0xff9a2a,0,.88,.22,g,{ns:true});box(.04,.04,.04,0xffffff,.08,.95,.18,g,{ns:true});box(.04,.04,.04,0xffffff,-.08,.95,.18,g,{ns:true});peng.push(g)}
    const dome=meshIn(root,sphOf(2.2),0xf4f6fa,14,0,-6,true);dome.scale.set(1,.9,1);   // 레이더 돔
    for(const [x,z] of[[-14,-8],[-16,-5],[-18,-9]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(1,1,3,14),new THREE.MeshLambertMaterial({color:0xe8a838}));t.position.set(x,1.5,z);root.add(t)}   // 연료 탱크
    for(let i=0;i<8;i++){B(.1,2.2,.1,0x666,-8+i*3.2,1.1,-1.6,{ns:true});glow(.4,.2,.4,0xffe8a0,-8+i*3.2,2.3,-1.6,root)}   // 기지 앞 조명 기둥
    glow(2.4,2.4,.2,0xfff0c0,-20,9,-40,root);
    const o=regScene('polar_base',{root,cx,spots:{stand:{x:2,y:0,z:3.4,yaw:Math.PI},sit:{x:2,y:0,z:3.4,yaw:Math.PI}},cam:{pos:[7,3.6,11],look:[0,2.2,-3]},env:{hemi:.7,sun:.4},bg:0x0a1230});
    const FUR=(c)=>({top:c,bottom:0x3a3a4a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xcc3a2a});
    addNpc(o,-1,3.8,Math.PI,{job:'극지 연구원',tint:true,pose:'idle',age:42,male:true,outfit:FUR(0xe8a838)});addNpc(o,5,2.6,Math.PI*1.2,{job:'극지 연구원',tint:true,pose:'wave',age:33,male:false,outfit:FUR(0x3a8ae8)});addNpc(o,-5,2.8,Math.PI*.8,{job:'극지 연구원',tint:true,pose:'idle',age:27,male:true,outfit:FUR(0xcc3a2a)});
    const snow=[];for(let i=0;i<120;i++)snow.push(glow(.08,.08,.04,0xffffff,rand(-14,14),rand(0,9),rand(-6,9),root));
    const L=new THREE.PointLight(0x9ad8ff,.6,40);L.position.set(0,8,2);root.add(L);
    o.tick=T=>{au.forEach((m,i)=>{m.material.opacity=.16+Math.abs(Math.sin(T*.6+i))*.14;m.position.x=-24+i*12+Math.sin(T*.3+i)*2.4});peng.forEach((g,i)=>{g.rotation.z=Math.sin(T*3+i)*.08;g.position.y=Math.abs(Math.sin(T*2.4+i*1.3))*.04});snow.forEach((m,i)=>{m.position.y-=.03+(i%3)*.01;m.position.x+=Math.sin(T+i)*.004;if(m.position.y<0)m.position.y=9})};
  })();
  /* ===== 🧊 극지 연구동: 시추 코어 · 현미경 · 눈보라 창 ===== */
  (function(){
    const {root,B,o}=homeScene('polar_lab',14,9,4.2,0xe8ecee,0xf2f4f6,0xcfd6da,'tile',null,{sit:{x:0,y:0,z:1.6,yaw:Math.PI},stand:{x:0,y:0,z:1.6,yaw:Math.PI}},{pos:[6,3.8,7.6],look:[0,1.4,-1.6]},{hemi:.85,sun:.3},0xdfe8f2);
    B(8,.14,1.6,0xdfe4e8,0,1,-2.6);B(8.2,.9,1.7,0xcfd6da,0,.5,-2.6);
    for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1.8,12),new THREE.MeshLambertMaterial({color:0xd8f0ff,transparent:true,opacity:.7}));m.rotation.z=Math.PI/2;m.position.set(-2.2+(i%4)*1.6,1.3+Math.floor(i/4)*.3,-2.6);root.add(m)}   // 얼음 코어 샘플
    B(.5,.8,.4,0x3a3e48,3.2,1.5,-2.6,{ns:true});glow(.3,.2,.02,0x7bdcff,3.2,1.8,-2.4,root);   // 현미경
    const win=canvasPlane(5,2.4,500,240,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a5a');g.addColorStop(1,'#8aa0c0');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<160;i++){c.fillStyle='rgba(255,255,255,.7)';c.fillRect(RND()*w,RND()*h,3,2)}},root,-4,2.4,-4.4);
    const flakes=[];for(let i=0;i<40;i++)flakes.push(glow(.1,.1,.04,0xffffff,rand(-6.4,-1.6),rand(1.4,3.6),-4.32,root));
    B(2.4,1.4,.1,0x20242c,4.4,2.6,-4.4);canvasPlane(2.2,1.2,220,120,(c,w,h)=>{c.fillStyle='#04101a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let i=0;i<w;i+=3){const y=h*.6-Math.sin(i*.06)*20-i*.1;i?c.lineTo(i,y):c.moveTo(i,y)}c.stroke();c.fillStyle='#7bdcff';c.font="14px monospace";c.fillText('ICE CORE · CO2 ppm',10,20)},root,4.4,2.6,-4.33);
    const L=new THREE.PointLight(0xe8f4ff,.8,22);L.position.set(0,3.6,-1);root.add(L);
    const FUR=(c)=>({top:c,bottom:0x3a3a4a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    addNpc(o,-1,-1.2,0,{job:'극지 연구원',tint:true,pose:'idle',age:45,male:true,outfit:FUR(0xe8e0d0)});addNpc(o,2.4,-1.2,0,{job:'극지 연구원',tint:true,pose:'typing',age:32,male:false,outfit:FUR(0x3a8ae8)});
    o.tick=T=>flakes.forEach((m,i)=>{m.position.y-=.03+(i%3)*.012;m.position.x+=.03+Math.sin(T+i)*.012;if(m.position.y<1.4||m.position.x>-1.6){m.position.y=3.6;m.position.x=-6.4+RND()*4}});
  })();
  /* ===== 🌊 잠수정 내부: 둥근 창으로 보이는 심해 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,40,40,0x0a1424,0,'asphalt');
    B(10,.3,8,0x4a4e58,0,-.14,0);B(.3,5,8,0x3a3e48,-5,2.6,0);B(10,5,.3,0x3a3e48,0,2.6,-4.4);
    /* 둥근 현창과 바다 */
    const sea=canvasPlane(8,4.2,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a3a6a');g.addColorStop(1,'#020a18');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<30;i++){c.fillStyle='rgba(120,200,255,.15)';c.beginPath();c.arc(RND()*w,RND()*h,2+RND()*3,0,7);c.fill()}},root,0,2.7,-4.2);
    const fish=[];for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set(rand(-3,3),rand(1,4.2),-4.1);root.add(g);box(.5,.2,.14,[0x6ad8ff,0x9affd8,0xffd8a0][i%3],0,0,0,g,{ns:true});box(.2,.2,.04,[0x6ad8ff,0x9affd8,0xffd8a0][i%3],-.34,0,0,g,{ns:true});fish.push({g,sp:.4+(i%5)*.15,y:g.position.y,ph:i})}
    const jel=[];for(let i=0;i<5;i++){const j=meshIn(root,sphOf(.4),[0xff8aff,0x8ad8ff,0xffe08a][i%3],-3+i*1.5,2+((i*3)%4)*.6,-3.9,false);j.scale.set(1,.7,1);j.material=j.material.clone();j.material.transparent=true;j.material.opacity=.6;jel.push(j)}
    /* 조종 패널 */
    B(7,.9,1.4,0x2a2e38,0,.75,-2.2);for(let i=0;i<12;i++)glow(.24,.12,.1,[0x4aff8a,0xffd23f,0xff4a4a,0x4ab8ff][i%4],-3+i*.55,1.25,-2.7,root);
    canvasPlane(1.8,1.1,180,110,(c,w,h)=>{c.fillStyle='#02100a';c.fillRect(0,0,w,h);c.fillStyle='#4aff8a';c.font="bold 22px monospace";c.fillText('DEPTH',10,30);c.font="bold 40px monospace";c.fillText('3,420m',10,80)},root,-2,1.8,-2.2);
    const o=regScene('ocean_sub',{root,cx,spots:{sit:{x:1.2,y:0,z:-.6,yaw:Math.PI},stand:{x:1.2,y:0,z:-.6,yaw:Math.PI}},cam:{pos:[4.2,3.2,3.4],look:[0,2.2,-3.2]},env:{hemi:.5,sun:.08},bg:0x010610});
    chair(root,1.2,-.6,0x3a4456,0x3a4456);   /* 조종석 의자: 바닥에 앉지 않게 */
    const L=new THREE.PointLight(0xffe8c0,.9,14);L.position.set(0,4.4,0);root.add(L);const L2=new THREE.PointLight(0x4aa8ff,.8,14);L2.position.set(0,2.6,-3.6);root.add(L2);
    const DS=(c)=>({top:c,bottom:0x2a3a5a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    addNpc(o,-1.4,-.8,Math.PI,{job:'해양 탐사원',tint:true,pose:'idle',age:38,male:true,outfit:DS(0xe8a838)});addNpc(o,-3.2,-.6,Math.PI,{job:'해양 탐사원',tint:true,pose:'typing',age:29,male:false,outfit:DS(0x3a8ae8)});
    o.tick=T=>{fish.forEach(f=>{f.g.position.x+=f.sp*.02;if(f.g.position.x>3.6)f.g.position.x=-3.6;f.g.position.y=f.y+Math.sin(T*1.4+f.ph)*.12});jel.forEach((j,i)=>{j.position.y=2+((i*3)%4)*.6+Math.sin(T*.8+i)*.3;j.scale.y=.7+Math.sin(T*2+i)*.12});L2.intensity=.7+Math.sin(T*1.2)*.2};
  })();
  /* ===== 🌌 해저: 난파선 · 산호 · 발광 해파리 · 잠수정과 잠수사 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,120,90,0x4a6a64,0,'asphalt');
    const wav=[];
    for(let i=0;i<26;i++){const x=-26+(i*7)%52,z=-12-((i*5)%16),c=[0xff6a8a,0xffa83a,0xb06aff,0x3aaaff,0xff8aff][i%5],h=1.6+(i%4)*.7;
      for(let k=0;k<4;k++){const a=k*1.57+i,hh=h*(.6+.15*k);B(.35,hh,.35,c,x+Math.cos(a)*.7,hh/2,z+Math.sin(a)*.7,{ns:true});B(.8,.4,.8,c,x+Math.cos(a)*.7,hh,z+Math.sin(a)*.7,{ns:true})}}
    for(let i=0;i<24;i++){const g=new THREE.Group();g.position.set(-14+(i*5)%30,0,i===9?-2:-4+(i*3)%10);root.add(g);for(let k=0;k<4;k++)box(.12,1.2+k*.35,.12,0x2aa86a,k*.12-.2,(1.2+k*.35)/2,0,g,{ns:true});wav.push(g)}   // 해초
    for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.ConeGeometry(2.2,16,12,1,true),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false}));r.position.set(-8+i*8,8,-4);r.rotation.z=.2;root.add(r)}   // 햇빛 줄기 // 산호
    /* 난파선 */
    const sh=new THREE.Group();sh.position.set(-6,.4,-6);sh.rotation.z=.12;sh.rotation.y=.4;root.add(sh);
    box(14,2.4,4,0x4a3a2a,0,1.2,0,sh);box(2.4,3.4,3.4,0x3a2e22,5,3.4,0,sh);for(let i=0;i<5;i++)box(.2,6,.2,0x2a2018,-4+i*1.8,5,0,sh,{ns:true});box(9,.12,.12,0x2a2018,-1,7.5,0,sh,{ns:true});box(1.6,1.4,.1,0x3a2e22,-1,6.4,.1,sh,{ns:true});
    for(let i=0;i<6;i++)glow(.5,.5,.5,0x3aaaff,rand(-10,10),rand(2,8),rand(-14,2),root);
    /* 잠수정 */
    const sub=new THREE.Group();sub.position.set(11,3.4,-4);root.add(sub);box(3,1.6,2,0xf4f4f6,0,0,0,sub);box(1.2,1,1.4,0xf4f4f6,0,1.1,0,sub);box(.9,.9,.1,0x8ad8ff,1.5,.2,0,sub,{ns:true});box(.3,.3,.3,0xcc3a3a,-1.7,0,0,sub,{ns:true});glow(1,.4,.4,0xfff4d0,1.7,-.3,0,sub);
    const bubbles=[];for(let i=0;i<40;i++)bubbles.push(glow(.14,.14,.14,0xbfe8ff,rand(-4,4),rand(0,8),rand(-4,6),root));
    const jf=[];for(let i=0;i<8;i++){const j=meshIn(root,sphOf(.6),[0xff8aff,0x8ad8ff,0xffe08a][i%3],-10+i*3,4+((i*3)%5)*.8,-8+((i*5)%9),false);j.scale.set(1,.7,1);j.material=j.material.clone();j.material.transparent=true;j.material.opacity=.55;jf.push(j)}
    const o=regScene('ocean_floor',{root,cx,spots:{stand:{x:1,y:.2,z:3,yaw:Math.PI},sit:{x:1,y:.2,z:3,yaw:Math.PI}},cam:{pos:[8,5,13],look:[-1,3,-4]},env:{hemi:.55,sun:.12},bg:0x02101c});
    const L=new THREE.PointLight(0x8ad8ff,1,40);L.position.set(0,9,0);root.add(L);const L2=new THREE.PointLight(0xffe8b0,1,24);L2.position.set(5,2.6,2);root.add(L2);
    const SUITD={top:0x2a3a5a,bottom:0x2a3a5a,jacket:0xe8a838,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8a838,helmet:true,pack:true};
    addNpc(o,-2,3,Math.PI,{job:'해양 탐사원',pose:'idle',age:36,male:true,outfit:SUITD,y:.4});addNpc(o,3,4,Math.PI,{job:'해양 탐사원',pose:'idle',age:30,male:false,outfit:SUITD,y:.6});
    const swimmers=o.npcs.map(n=>n.p);
    o.tick=T=>{wav.forEach((g,i)=>{g.rotation.z=Math.sin(T*1.2+i)*.12});bubbles.forEach((b,i)=>{b.position.y+=.03+(i%4)*.01;if(b.position.y>10)b.position.y=0});jf.forEach((j,i)=>{j.position.y=4+((i*3)%5)*.8+Math.sin(T*.7+i)*.5;j.scale.y=.7+Math.sin(T*2+i)*.1});sub.position.y=3.4+Math.sin(T*.7)*.2;swimmers.forEach((p,i)=>{p.g.position.y=.5+Math.sin(T*.8+i*2)*.25});L2.intensity=.9+Math.sin(T*3)*.1};
  })();
  /* ===== 🎩 마술 무대: 붉은 커튼 · 스포트라이트 · 객석 · 사라지는 상자 ===== */
  (function(){
    const {root,B,o}=homeScene('magic_stage',20,14,7,0x2a1020,0x3a1428,0x1a0a14,'carpet',null,{stand:{x:0,y:.57,z:-3.4,yaw:0},sit:{x:0,y:.57,z:-3.4,yaw:0}},{pos:[0,3.6,11],look:[0,2.2,-4]},{hemi:.45,sun:.06},0x0a0408);
    B(16,.5,6,0x4a2a1a,0,.25,-4);B(16.2,.1,6.2,0xc8a050,0,.52,-4,{ns:true});
    for(const s of[-1,1]){for(let i=0;i<5;i++)B(1.6,7,.5,0x8a1a2a,s*(7.4-i*.1)+0,3.5,-6.9+i*.25,{ns:true})}   // 커튼
    B(18,.8,.5,0x8a1a2a,0,6.6,-6.8,{ns:true});B(15,5,.2,0x2a0a14,0,3,-7.1);
    for(let i=0;i<16;i++)glow(.2,.2,.2,[0xffd23f,0xff8a3a,0xffffff][i%3],-7.5+i,6.1,-6.5,root);
    /* 소품: 마술 상자·테이블·모자·카드 */
    B(1.6,1.6,1.6,0x2a2a32,-2,1.3,-4,{ns:true});B(1.7,.14,1.7,0xc8a050,-2,2.15,-4,{ns:true});for(let i=0;i<5;i++)B(.4,.02,.6,[0xf4f4f4,0xcc3a3a][i%2],2+i*.12,1.05+i*.01,-4,{ns:true}).rotation.y=i*.4;
    B(1.2,.1,1.2,0x2a0a14,2.2,.9,-4);B(.14,.9,.14,0x555,2.2,.5,-4,{ns:true});B(.5,.6,.5,0x15151a,3.6,1.2,-4,{ns:true});B(.7,.06,.7,0x15151a,3.6,.9,-4,{ns:true});
    const spots=[0xfff0c0,0xff6aa8,0x6ad8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.4,22);l.position.set(-4+i*4,6,-2);root.add(l);return l});
    const doves=[];for(let i=0;i<6;i++){const g=new THREE.Group();root.add(g);box(.34,.18,.16,0xffffff,0,0,0,g,{ns:true});box(.4,.04,.2,0xffffff,0,.08,0,g,{ns:true});doves.push(g)}   // 비둘기처럼 보이는 하얀 종이 새(종이접기 소품)
    /* 객석 */
    for(let r=0;r<4;r++)for(let i=0;i<9;i++){if(Math.abs(-8+i*2)<2.5)continue;B(.8,.5,.7,0x6a1a2a,-8+i*2,.25+r*.35,2+r*1.5,{ns:true})}
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(let r=0;r<3;r++)for(let i=0;i<8;i++){if((i+r)%4===3||Math.abs(-7+i*2)<2.5)continue;addNpc(o,-7+i*2,2.4+r*1.5,Math.PI,{pose:i%3?'clap':'wave',y:.5+r*.3,age:18+((i*5+r*3)%30),male:(i+r)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])})}
    addNpc(o,-3.2,-3.6,.4,{pose:'wave',y:.57,age:25,male:false,outfit:{top:0xf0e0f0,bottom:0xf0e0f0,jacket:null,tie:null,skirt:true,ribbon:0xff6aa8,shoe:0xeee,cap:null}});   // 조수
    o.tick=T=>{spots.forEach((l,i)=>{l.intensity=1+Math.abs(Math.sin(T*1.6+i*2))*.8;l.position.x=Math.sin(T*.5+i*2)*5});doves.forEach((g,i)=>{const a=T*.9+i*1.1;g.position.set(Math.cos(a)*5,4+Math.sin(a*1.3)*1.2,-3+Math.sin(a)*2);g.rotation.y=-a+Math.PI/2;g.rotation.z=Math.sin(T*9+i)*.4})};
  })();
  /* ===== 🃏 클로즈업 마술 바: 카드 테이블 · 칵테일 · 지켜보는 손님 ===== */
  (function(){
    const {root,B,o}=homeScene('magic_bar',14,10,4.2,0x3a2a24,0x2a1c28,0x1a1220,'wood',null,{stand:{x:0,y:0,z:.8,yaw:Math.PI},sit:{x:0,y:0,z:.8,yaw:Math.PI}},{pos:[5.4,3.6,6.6],look:[0,1.2,-1.4]},{hemi:.4,sun:.06},0x120a14);
    B(6,.9,1.2,0x5a3a2a,0,.45,-4.1);B(6.2,.14,1.4,0x8a5a3a,0,.95,-4.1);for(let i=0;i<9;i++)B(.3,.5,.3,[0x3a8a4a,0x8a4a2a,0xcfa04a,0x4a6aaa][i%4],-2.4+i*.6,1.4,-4.6,{ns:true});
    B(3,.1,2,0x1f4a32,0,1,-1.2);B(3.2,.2,2.2,0x4a2a1a,0,.9,-1.2);for(const [x,z] of[[-1.4,-.2],[1.4,-.2],[-1.4,-2.2],[1.4,-2.2]])B(.14,.9,.14,0x3a2418,x,.45,z,{ns:true});
    for(let i=0;i<8;i++)B(.3,.02,.45,[0xf4f4f4,0xcc3a3a][i%2],-.8+i*.22,1.08+i*.006,-1.2,{ns:true}).rotation.y=(i-4)*.12;   // 펼쳐진 카드
    for(const [x,z,c] of[[-1.8,-2.8,0xffd070],[1.8,-2.6,0xff8aa8]])B(.2,.3,.2,c,x,1.15,z,{ns:true});
    const L=[0xffb040,0xff6aa8,0x6ad8ff].map((c,i)=>{const l=new THREE.PointLight(c,.8,12);l.position.set(-3+i*3,3.4,-1);root.add(l);return l});
    for(let i=0;i<8;i++)glow(.2,.2,.2,[0xffd23f,0xff4a6a,0xffffff][i%3],-4+i,3.8,-3,root);
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    addNpc(o,-1.6,-3.2,.2,{pose:'sit',age:27,male:true,outfit:D(0x6a8aa8)});addNpc(o,1.6,-3.2,-.2,{pose:'sit',age:25,male:false,outfit:D(0xe8a0b8)});addNpc(o,-2.8,-.6,1.2,{pose:'idle',age:34,male:true,outfit:D(0x3a4a6a)});addNpc(o,2.8,-.6,-1.2,{pose:'wave',age:30,male:false,outfit:D(0xc8b080)});
    addNpc(o,0,-5.3,0,{pose:'idle',age:40,male:true,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x15151a,tie:0xcc3a3a,skirt:false,ribbon:null,shoe:0x222,cap:null}});   // 바텐더
    o.tick=T=>L.forEach((l,i)=>{l.intensity=.6+Math.abs(Math.sin(T*1.3+i*2))*.5});
  })();
  /* ===== 👑 미스코리아 결선 무대: 긴 런웨이 · 반짝이는 배경 · 왕관 · 드레스 참가자들 · 심사석과 객석 · 꽃가루 ===== */
  (function(){
    const {root,B,o}=homeScene('miss_stage',26,18,9,0x1a1030,0x2a1a4a,0x120a24,'carpet',null,{stand:{x:0,y:.6,z:-1.2,yaw:Math.PI},sit:{x:0,y:.6,z:-1.2,yaw:Math.PI}},{pos:[0,4.2,13.5],look:[0,1.8,-3.5]},{hemi:.8,sun:.12},0x0a0618);
    B(18,.6,7,0x2a1a3a,0,.3,-5.5);B(18.2,.08,7.2,0xf0d890,0,.62,-5.5,{ns:true});
    B(3.2,.5,11,0xf6f2fa,0,.25,2);B(3.3,.06,11.1,0xe8d8a0,0,.52,2,{ns:true});   // 런웨이
    const rl=[];for(let i=0;i<11;i++){rl.push(glow(.22,.22,.22,0xffe8a0,-1.75,.62,-3.4+i,root));rl.push(glow(.22,.22,.22,0xffe8a0,1.75,.62,-3.4+i,root))}
    B(17,6.4,.3,0x1a0e30,0,4,-8.7);
    canvasPlane(11,2.6,880,208,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#4a1a7a');g.addColorStop(.5,'#c890f0');g.addColorStop(1,'#4a1a7a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.shadowColor='#ffe8a0';c.shadowBlur=20;c.font="bold 80px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('MISS KOREA',w/2,h/2)},root,0,5.8,-8.5);
    const stars=[];for(let i=0;i<60;i++)stars.push(glow(.16,.16,.04,[0xffffff,0xffe8a0,0xffb8f0][i%3],-8+RND()*16,1.4+RND()*3.2,-8.5,root));
    B(.9,1.3,.9,0xf6f2fa,-6.4,1.25,-4.6);B(.7,.14,.7,0xf0d890,-6.4,1.97,-4.6,{ns:true});B(.5,.3,.5,0xffd23f,-6.4,2.2,-4.6,{ns:true});for(let i=0;i<5;i++)B(.1,.28,.1,0xffd23f,-6.65+i*.13,2.5,-4.6,{ns:true});glow(.9,.9,.9,0xfff4b0,-6.4,2.3,-4.4,root);   // 왕관 받침
    for(const x of[-7.6,7.6])for(let k=0;k<4;k++)B(.5,.5,.5,[0xff8ab0,0xffc0d8,0xffffff,0xff6a9a][k],x+(k%2)*.4,.9+Math.floor(k/2)*.4,-3.6,{ns:true});   // 꽃다발
    /* 심사석(오른쪽) · 객석(왼쪽과 뒤쪽) */
    B(7,.8,1.2,0x3a2a4a,9,.4,3.4);for(let i=0;i<5;i++)B(.4,.02,.3,0xf6f2fa,6.6+i*1.1,.82,3.4,{ns:true});
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(let i=0;i<5;i++)addNpc(o,6.8+i*1.2,4.6,Math.PI,{pose:i%2?'clap':'idle',y:0,age:42+i*4,male:i%2===0,outfit:{...D(i%2?0xe8a0b8:0x2a2a38),jacket:i%2?null:0x2a2a38,tie:i%2?null:0xcc3a3a}});
    for(let r=0;r<3;r++)for(let i=0;i<8;i++)addNpc(o,-11+i*1.2,3+r*1.8,Math.PI*.5,{pose:(i+r)%3?'clap':'wave',y:.2+r*.3,age:20+((i*5+r*3)%35),male:(i+r)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])});
    /* 드레스 입은 참가자들 */
    const GOWN=[0xff6a9a,0x6ab8ff,0xffd23f,0xb06aff,0x3aff9a,0xff8a3a];
    for(let i=0;i<6;i++)addNpc(o,-6+i*2.4,-6.4,0,{job:'미스코리아',tint:true,pose:i%2?'wave':'idle',y:.62,age:21+i,male:false,outfit:{top:GOWN[i],bottom:GOWN[i],jacket:null,tie:null,skirt:true,ribbon:0xffd23f,shoe:0xeee,cap:null}});
    const spots=[0xfff0c0,0xff8ac8,0x8ad8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.3,26);l.position.set(-4+i*4,7,-2);root.add(l);return l});
    const beams=[0,1,2,3].map(i=>{const m=new THREE.Mesh(new THREE.ConeGeometry(1.8,9,14,1,true),new THREE.MeshBasicMaterial({color:[0xfff0c0,0xff8ac8,0x8ad8ff,0xffe08a][i],transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));m.position.set(-6+i*4,4.6,-4);root.add(m);return m});
    const conf=[];for(let i=0;i<70;i++)conf.push(glow(.12,.12,.02,[0xffd23f,0xff6a9a,0x6ad8ff,0xffffff][i%4],rand(-8,8),rand(1,9),rand(-8,6),root));
    o.tick=T=>{spots.forEach((l,i)=>{l.intensity=1+Math.abs(Math.sin(T*1.5+i*2))*.8;l.position.x=Math.sin(T*.6+i*2)*6});beams.forEach((m,i)=>{m.rotation.z=Math.sin(T*.7+i)*.4;m.rotation.x=Math.cos(T*.5+i*1.3)*.2});rl.forEach((m,i)=>setC(m,Math.sin(T*5-i*.6)>0?0xfff0b0:0x7a6a38));stars.forEach((m,i)=>setC(m,Math.sin(T*3+i*1.7)>-.3?[0xffffff,0xffe8a0,0xffb8f0][i%3]:0x4a3a6a));conf.forEach((m,i)=>{m.position.y-=.04+(i%4)*.012;m.position.x+=Math.sin(T+i)*.01;if(m.position.y<.6)m.position.y=9})};
  })();
  /* ===== 🪩 연습생 연습실: 거울 벽 · 스피커 · 춤추는 연습생들 · 노래하는 연습생 ===== */
  (function(){
    const {root,B,o}=homeScene('star_practice',18,12,4.6,0xc8a070,0x3a3a4a,0x24242e,'wood',null,{sit:{x:0,y:0,z:1.5,yaw:Math.PI},stand:{x:0,y:0,z:1.5,yaw:Math.PI}},{pos:[7,4.2,9],look:[0,1.6,-2.4]},{hemi:.95,sun:.3},0x20202a);
    canvasPlane(14,3.4,840,204,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#8aa0c0');g.addColorStop(.5,'#dfe8f4');g.addColorStop(1,'#7a90b0');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=4;for(let i=1;i<7;i++){c.beginPath();c.moveTo(i*w/7,0);c.lineTo(i*w/7,h);c.stroke()}},root,0,2.3,-5.8);   // 거울 벽
    B(14,.1,.1,0x8a7a62,0,1.1,-5.6,{ns:true});   // 발레 바
    for(const x of[-7,7]){B(.9,1.8,.7,0x15151a,x,.9,-4.8);glow(.5,.5,.04,0x3a3a42,x,1.2,-4.44,root)}   // 스피커
    B(.5,.9,.5,0x2a2a32,-2,.45,-1.2,{ns:true});glow(.3,.12,.3,0xff4a8a,-2,.95,-1.2,root);   // 마이크 스탠드 받침
    for(let i=0;i<5;i++){B(.5,.6,.35,[0x3a8ae8,0xcc3a3a,0x3aaa6a,0xe8a838,0xb06aff][i],-8+i*.7,.3,2.4,{ns:true})}   // 가방
    for(let i=0;i<8;i++)glow(.7,.06,.7,0xfff4e0,-6+i*1.7,4.55,-1,root);
    for(let i=0;i<12;i++)B(.08,.01,1.6,0xffe27a,-5.5+i,.02,.4,{ns:true});   // 바닥 테이프
    const W=(c)=>({top:c,bottom:0x15151a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeeeeee,cap:null});
    const CL=[0xffffff,0xff6a9a,0x6ab8ff,0xffd23f,0xb06aff];
    for(let i=0;i<5;i++)addNpc(o,-4+i*1.8,-2.6,0,{job:'아이돌',tint:true,pose:'dance',age:17+i,male:i%2===1,outfit:W(CL[i])});
    addNpc(o,-1,-.2,Math.PI*.2,{job:'아이돌',tint:true,pose:'sing',age:19,male:false,outfit:W(0xff6a9a)});
    addNpc(o,4.6,0,-Math.PI*.7,{pose:'clap',age:34,male:true,outfit:{...W(0x2a2a32),jacket:0x2a2a32}});
    const lights=[0xff6a9a,0x6ab8ff,0xffd23f].map((c,i)=>{const l=new THREE.PointLight(c,.7,12);l.position.set(-5+i*5,3.4,-2);root.add(l);return l});
    o.tick=T=>lights.forEach((l,i)=>{l.intensity=.5+Math.abs(Math.sin(T*2+i*2))*.7});
  })();
})();
