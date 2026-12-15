/* ===== 새 장면 6곳: ✈️ 전투기 격납고 · ☁️ 콕핏 · 🎆 에어쇼 · 🏅 시상대 · 🎹 콘서트홀 · 🎼 피아노 연습실 ===== */
/* ===== 전투기 모델(각지고 날카로운 쌍발 전투기): +x 가 기수, +y 위, ±z 가 날개. 기체 색(col)만 바꿔 쓴다 ===== */
function sharpJet(parent,col,x,y,z){
  const PI=Math.PI,g=new THREE.Group();g.position.set(x||0,y||0,z||0);parent.add(g);
  const C=new THREE.Color(col),dk=C.clone().multiplyScalar(.7).getHex(),lt=C.clone().multiplyScalar(1.18).getHex();
  const mat=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const add=(geo,c,px,py,pz,rx,ry,rz,em)=>{const m=new THREE.Mesh(geo,mat(c,em));m.position.set(px,py,pz);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;g.add(m);return m};
  const slab=(pts,depth,c,px,py,pz,flat,rx)=>{const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));sh.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),mat(c));m.position.set(px,py,pz);if(flat)m.rotation.x=-PI/2;if(rx)m.rotation.x=rx;m.castShadow=true;g.add(m);return m};
  /* 동체: 육각 기둥 + 뾰족한 노즈콘 + 레이돔 */
  add(new THREE.CylinderGeometry(.5,.64,5.4,6),col,-.4,0,0,0,0,PI/2);
  add(new THREE.ConeGeometry(.6,3.8,6),lt,4.0,0,0,0,0,-PI/2);
  add(new THREE.ConeGeometry(.16,1.1,6),0x1a1a20,6.2,0,0,0,0,-PI/2);
  add(new THREE.BoxGeometry(3.6,.34,.8),dk,-1.4,.5,0);
  /* 조종석 덮개 */
  const cp=add(new THREE.SphereGeometry(.5,6,4),0x14202c,1.2,.56,0,0,0,0,0x0a1a2a);cp.scale.set(2.5,.75,.78);
  add(new THREE.BoxGeometry(.08,.08,1.0),0x2a3038,1.0,.88,0);
  /* 공기 흡입구(양옆의 각진 쐐기) */
  for(const s of[-1,1]){add(new THREE.BoxGeometry(2.0,.62,.42),dk,.5,-.12,s*.74,0,s*.1,0);add(new THREE.BoxGeometry(.12,.46,.3),0x0a0a0e,1.55,-.12,s*.8)}
  /* 주날개: 크게 뒤로 젖힌 날카로운 삼각 날개(앞전 연장 포함) */
  slab([[2.6,-.55],[1.5,-1.0],[-1.3,-4.7],[-2.5,-4.7],[-3.2,-.55]],.13,dk,0,-.22,0,true);
  slab([[2.6,.55],[1.5,1.0],[-1.3,4.7],[-2.5,4.7],[-3.2,.55]],.13,dk,0,-.22,0,true);
  /* 수평 꼬리날개 */
  slab([[-2.3,-.5],[-3.8,-2.4],[-4.5,-2.4],[-4.3,-.5]],.1,dk,0,-.12,0,true);
  slab([[-2.3,.5],[-3.8,2.4],[-4.5,2.4],[-4.3,.5]],.1,dk,0,-.12,0,true);
  /* 바깥으로 기운 쌍수직꼬리 */
  for(const s of[-1,1]){const t=slab([[-2.2,0],[-3.5,2.4],[-4.6,2.4],[-4.3,0]],.1,lt,0,.45,s*.55-.05,false);t.rotation.x=s*.34;add(new THREE.BoxGeometry(.8,.2,.12),0xe8c82a,-3.9,2.7,s*(.55+.9),s*.34,0,0)}
  /* 엔진 노즐 + 후연소기 불꽃 */
  const eng=new THREE.Group();g.add(eng);
  for(const s of[-1,1]){add(new THREE.CylinderGeometry(.36,.3,1.0,6),0x2a2a30,-3.4,0,s*.36,0,0,PI/2);add(new THREE.CylinderGeometry(.27,.27,.08,6),0xff7a1a,-3.95,0,s*.36,0,0,PI/2,0xff5a0a);
    const f1=new THREE.Mesh(new THREE.ConeGeometry(.3,2.8,6),new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:.85}));f1.position.set(-5.4,0,s*.36);f1.rotation.z=PI/2;eng.add(f1);
    const f2=new THREE.Mesh(new THREE.ConeGeometry(.16,1.8,6),new THREE.MeshBasicMaterial({color:0x9ad8ff}));f2.position.set(-4.9,0,s*.36);f2.rotation.z=PI/2;eng.add(f2)}
  /* 무장: 날개 아래 미사일 · 날개 끝 레일 · 동체 아래 미사일 */
  for(const s of[-1,1]){for(const zz of[2.0,3.4]){add(new THREE.BoxGeometry(.5,.22,.14),0x2a2a30,-.3-zz*.15,-.34,s*zz);add(new THREE.CylinderGeometry(.11,.11,2.0,6),0xe8ecf2,-.3-zz*.15,-.52,s*zz,0,0,PI/2);add(new THREE.ConeGeometry(.11,.5,6),0xd8283a,.9-zz*.15,-.52,s*zz,0,0,-PI/2)}
    add(new THREE.CylinderGeometry(.08,.08,1.5,6),0xe8ecf2,-2.1,-.1,s*4.75,0,0,PI/2);add(new THREE.ConeGeometry(.08,.3,6),0xd8283a,-1.3,-.1,s*4.75,0,0,-PI/2)}
  for(const s of[-1,1])add(new THREE.CylinderGeometry(.1,.1,1.7,6),0xe8ecf2,.5,-.62,s*.34,0,0,PI/2);
  return {g,eng};
}
(function(){
  const CL=(c,j)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const FS=(c)=>({top:c,bottom:c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* 전투기 모델(상자와 원뿔): +x 방향이 기수 */
  function jet(parent,col,x,y,z){return sharpJet(parent,col,x,y,z)}
  /* ===== ✈️ 격납고: 전투기 두 대 · 정비 요원 · 활주로로 열린 큰 문 ===== */
  (function(){
    const {root,B,o}=homeScene('jet_hangar',32,22,11,0x6a6e78,0x8a8e98,0x555a64,'concrete',null,{stand:{x:0,y:0,z:2,yaw:Math.PI},sit:{x:0,y:0,z:2,yaw:Math.PI}},{pos:[9,4.8,12],look:[0,2.2,-3]},{hemi:.9,sun:.3},0x2a3038);
    const j1=jet(root,0x6a7a8a,-5,1.5,-4),j2=jet(root,0x5a6a7a,6,1.5,-7);j1.g.rotation.y=.4;j2.g.rotation.y=-.5;
    B(2.4,1.5,.1,0x3a3e48,-5,.75,-4,{ns:true});B(.14,1.5,.14,0x555,-6.4,.75,-2,{ns:true});B(.14,1.5,.14,0x555,-3.6,.75,-2.4,{ns:true});
    B(24,5,.3,0xe8a838,0,2.5,-10.8);glow(18,.4,.1,0xffd070,0,5.2,-10.6,root);
    canvasPlane(10,2,800,160,(c,w,h)=>{c.fillStyle='#1a1e28';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('✈ FIGHTER WING',w/2,h/2)},root,0,7,-10.6);
    for(let i=0;i<5;i++){B(.8,.8,.8,[0xcc3a3a,0xe8a838,0x3a8ae8][i%3],-12+i*1.6,.4,-9,{ns:true})}
    B(3,1.2,1.2,0xcc3a3a,12,.6,-2);B(3.2,.14,1.3,0x2a2a2e,12,1.3,-2,{ns:true});
    const lamps=[];for(let i=0;i<6;i++)lamps.push(glow(2,.3,.6,0xfff4d0,-10+i*4,10.6,-2,root));
    const L=new THREE.PointLight(0xfff0d8,1,40);L.position.set(0,9,0);root.add(L);
    const OR={top:0xff8a2a,bottom:0xff8a2a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6};
    addNpc(o,-3,-1.6,Math.PI*.2,{pose:'stir',age:34,male:true,outfit:OR});addNpc(o,5,-3.6,Math.PI*1.2,{pose:'idle',age:29,male:false,outfit:OR});addNpc(o,2,.4,Math.PI,{job:'전투기 조종사',pose:'wave',age:38,male:true,outfit:{...CL(0x4a5a3a),jacket:0x4a5a3a}});
    o.tick=T=>{j1.eng.visible=j2.eng.visible=Math.sin(T*8)>-.5;lamps.forEach((m,i)=>setC(m,Math.sin(T*1.4+i)>-.9?0xfff4d0:0xa89a70))};
  })();
  /* ===== ☁️ 콕핏: 구름 위 편대 비행 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    const dome=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({color:0x4a8ae0,side:THREE.BackSide,fog:false}));root.add(dome);
    ground(root,400,400,0xdfe9f6,-30);
    const clouds=[];for(let i=0;i<50;i++)clouds.push(B(10+(i%5)*3,2+(i%3),8+(i%4)*3,0xffffff,-90+(i*17)%180,-12-(i%4)*1.5,-80+(i*23)%160,{ns:true}));
    glow(7,7,.2,0xfff4c0,60,60,-110,root);
    /* 콕핏 */
    B(3,.3,5,0x3a3e48,0,-.4,0);B(1.1,.5,1.1,0x2a2e38,-.1,.1,.6);B(.9,.9,.2,0x3a3e48,-.1,.7,1.1);   // 좌석
    B(3,1,.4,0x2a2e38,2.2,.5,-.2);for(let i=0;i<5;i++)glow(.4,.3,.04,[0x4aff8a,0x4ab8ff,0xffd23f][i%3],1.2+i*.4,.8,-.4,root);
    B(.1,1.4,.1,0x555,.8,.6,.2,{ns:true});
    for(let i=0;i<5;i++){const a=-1.2+i*.6;B(.14,1.4,.14,0x2a2e38,2.8,1.2,Math.sin(a)*2.2,{ns:true})}B(.14,.14,5,0x2a2e38,2.8,1.8,0,{ns:true});
    box(5,.14,7,0x7a8a9a,3,-.2,0,root,{ns:true}).rotation.z=-.05;
    const w1=jet(root,0x6a7a8a,12,.4,-7),w2=jet(root,0x5a6a7a,16,-.4,-14);
    const o=regScene('jet_cockpit',{root,cx,spots:{stand:{x:0,y:.1,z:.6,yaw:-Math.PI/2},sit:{x:0,y:.1,z:.6,yaw:-Math.PI/2}},cam:{pos:[-5,3.4,4.4],look:[8,.2,-4]},env:{hemi:1,sun:1},bg:0x4a8ae0});
    o.tick=T=>{clouds.forEach((m,i)=>{m.position.x-=.25;if(m.position.x<-90)m.position.x=90});w1.g.position.y=.6+Math.sin(T*.9)*.3;w2.g.position.y=.2+Math.sin(T*.7+1)*.3;w1.g.rotation.x=Math.sin(T*.8)*.05;w1.eng.visible=Math.sin(T*9)>-.4;w2.eng.visible=Math.sin(T*9+2)>-.4};
  })();
  /* ===== 🎆 에어쇼: 다이아몬드 편대 · 연막 · 관람석 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,200,160,0x5a5e68);B(60,.05,10,0x3a3e48,0,.04,2,{ns:true});for(let i=0;i<10;i++)B(3,.03,.4,0xffffff,-26+i*6,.07,2,{ns:true});
    B(30,10,6,0xd8d8e0,-26,5,-26);B(30,.8,7,0x8a8e98,-26,10.4,-26,{ns:true});B(4,14,4,0xcfcfd8,14,7,-24);B(6,3,6,0x9fd3f2,14,15,-24);
    for(const sx of[-1,1])for(let r=0;r<4;r++)B(14,.6,2,[0x4a5a8a,0x3a4a7a][r%2],sx*18,.6+r*.8,9+r*1.4,{ns:true});
    for(let i=0;i<8;i++){B(.1,3.6,.1,0x888,-12+i*3.4,1.8,12,{ns:true});B(1.4,.9,.04,[0xcc3a3a,0x3a8ae8,0xf4f4f6,0xffd23f][i%4],-11.3+i*3.4,3.2,12,{ns:true})}
    const o=regScene('airshow',{root,cx,spots:{stand:{x:-4,y:0,z:6,yaw:Math.PI},sit:{x:-4,y:0,z:6,yaw:Math.PI}},cam:{pos:[6,3.6,15],look:[0,6.5,-8]},env:{hemi:1,sun:1},bg:0x7ab8f4});
    const fm=[[0,0],[-3,-3],[3,-3],[0,-6],[0,-3]].map(([dx,dz],i)=>jet(root,[0xcc3a3a,0xf4f4f6,0xf4f4f6,0xcc3a3a,0xf4f4f6][i],0,8,0));
        const CR=[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a];
    for(const sx of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<4;i++)addNpc(o,sx*(14+i*2),9+r*1.4+.3,Math.PI,{pose:(i+r)%3?'cheers':'wave',y:(i+r)%3?.2+r*.8:.9+r*.8,age:8+((i*7+r*5)%50),male:(i+r)%2===0,outfit:FS(CR[(i+r)%5])});
    addNpc(o,-1.4,6.5,Math.PI,{job:'전투기 조종사',pose:'wave',age:34,male:true,outfit:{...CL(0x4a5a3a),jacket:0x4a5a3a}});
    o.tick=T=>{fm.forEach((f,i)=>{const [dx,dz]=[[0,0],[-3,-3],[3,-3],[0,-6],[0,-3]][i],a=T*.45,R=13;f.g.position.set(Math.cos(a)*R+dz*Math.cos(a+1.57)*-1,9+Math.sin(a*2)*2.4+dx*.2,-8+Math.sin(a)*8+dx*.2*Math.sin(a));f.g.rotation.y=-a-Math.PI/2+Math.PI;f.g.rotation.x=Math.sin(a)*.2;f.eng.visible=Math.sin(T*10+i)>-.5})};
  })();
  /* ===== 🏅 시상대: 월드 게임스 · 메달 수여 · 국기 · 플래시 ===== */
  (function(){
    const {root,B,o}=homeScene('podium',28,18,11,0x3a4a6a,0x2a3252,0x1a2038,'concrete',null,{stand:{x:0,y:1.3,z:-3.6,yaw:Math.PI},sit:{x:0,y:1.3,z:-3.6,yaw:Math.PI}},{pos:[0,4.4,12],look:[0,2.6,-5]},{hemi:.85,sun:.3},0x0a0e1a);
    B(3.6,1.3,2.8,0xe8c870,0,.65,-3.6);B(3.4,1,2.6,0xdcdce4,-3.6,.5,-3.2);B(3.4,.8,2.6,0xc8884a,3.6,.4,-3.2);
    canvasPlane(1.6,1,160,100,(c,w,h)=>{c.fillStyle='#e8c870';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 80px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('1',w/2,h/2)},root,0,.8,-2.2);
    canvasPlane(1.6,.8,160,80,(c,w,h)=>{c.fillStyle='#dcdce4';c.fillRect(0,0,w,h);c.fillStyle='#444';c.font="bold 60px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('2',w/2,h/2)},root,-3.6,.6,-1.8);
    canvasPlane(1.6,.7,160,70,(c,w,h)=>{c.fillStyle='#c8884a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 54px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('3',w/2,h/2)},root,3.6,.5,-1.8);
    for(let i=0;i<3;i++){B(.1,7,.1,0xcccccc,-5+i*5,3.5,-8,{ns:true});B(2.4,1.5,.05,[0xcc3a3a,0x3a8ae8,0xffd23f][i],-3.8+i*5,6.2,-8,{ns:true})}
    canvasPlane(14,3,840,180,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#1a3a8a');g.addColorStop(.5,'#3a6aff');g.addColorStop(1,'#1a3a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=18;c.font="bold 80px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('WORLD GAMES',w/2,h/2)},root,0,8.8,-8.6);
    const fl=[];
    for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=-11+i*2.7;addNpc(o,x,3+r*1.8,Math.PI,{pose:(i+r)%3?'cheers':'wave',y:.3+r*.5,age:12+((i*7+r*5)%50),male:(i+r)%2===0,outfit:FS([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0xcc3a3a,0x3a8ae8][(i+r)%6])});if(i%2===0)fl.push(glow(.5,.5,.5,0xffffff,x,2+r*.5,2.4+r*1.8,root))}
    fl.forEach(f=>f.visible=false);
    const T3=[[-3.6,1,.4,0xdcdce4],[3.6,.8,.3,0xc8884a]];T3.forEach(([x,y,yaw,c],i)=>addNpc(o,x,-3.2,0,{pose:'wave',y:y,age:25+i*3,male:i===0,outfit:{top:c,bottom:0x2a3a6a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}}));
    const conf=[];for(let i=0;i<80;i++)conf.push(glow(.14,.14,.02,[0xffd23f,0xff6a9a,0x6ad8ff,0xffffff][i%4],rand(-8,8),rand(1,10),rand(-8,6),root));
    const spots=[0xfff0c0,0x6ab8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.2,30);l.position.set(-4+i*8,8,-2);root.add(l);return l});
    o.tick=T=>{fl.forEach((f,i)=>f.visible=Math.sin(T*10+i*3.1)>.9);conf.forEach((m,i)=>{m.position.y-=.04+(i%4)*.012;m.position.x+=Math.sin(T+i)*.01;if(m.position.y<.4)m.position.y=10});spots.forEach((l,i)=>l.intensity=1+Math.abs(Math.sin(T*1.6+i*2))*.7)};
  })();
  /* ===== 🎹 콘서트홀: 그랜드 피아노 · 객석 · 발코니 · 샹들리에 ===== */
  (function(){
    const {root,B,o}=homeScene('concert_hall',30,22,12,0x4a2e1c,0x6a4a2a,0x3a2412,'wood',null,{stand:{x:0,y:.5,z:-3,yaw:Math.PI*.5},sit:{x:0,y:.5,z:-3,yaw:Math.PI*.5}},{pos:[3,4.6,12],look:[0,2.2,-4]},{hemi:.8,sun:.15},0x140a06);
    B(18,.5,9,0x5a3a22,0,.25,-5.5);B(18.2,.06,9.2,0x8a5a32,0,.52,-5.5,{ns:true});
    /* 그랜드 피아노 */
    B(3.6,.14,2,0x15151a,-.4,1.6,-3.4);B(.14,1.5,.14,0x15151a,-1.8,.8,-3.4,{ns:true});B(.14,1.5,.14,0x15151a,1.2,.8,-4.2,{ns:true});B(.14,1.5,.14,0x15151a,1.2,.8,-2.6,{ns:true});
    const lid=B(3.4,.1,1.8,0x15151a,-.4,2.7,-4.2,{ns:true});lid.rotation.x=-.6;B(1.4,.18,2,0xf4f4f4,-2.5,1.4,-3.4);for(let i=0;i<12;i++)B(.06,.12,.7,0x15151a,-2.9+i*.09,1.52,-3.4,{ns:true});
    B(.9,.12,.5,0x3a2412,-3.6,.9,-3.4);
    /* 오케스트라 의자와 보면대 */
    for(let r=0;r<2;r++)for(let i=0;i<6;i++){B(.6,.1,.6,0x3a2412,-6.5+i*1.6,.9,-7+r*1.4,{ns:true});B(.04,1.2,.04,0x555,-6.5+i*1.6,1.1,-7.4+r*1.4,{ns:true})}
    /* 발코니와 객석 */
    for(const sx of[-1,1])for(let k=0;k<2;k++){B(3,.3,16,0x6a4a2a,sx*13,3.6+k*2.4,-2);B(.2,1,16,0xe8c870,sx*11.6,4.4+k*2.4,-2,{ns:true})}
    for(let r=0;r<7;r++)for(let i=0;i<8;i++)B(1,.5,.9,0x8a1a2a,-7+i*2,.25,2+r*1.5,{ns:true});
    B(2,3,.4,0xe8c870,0,6,-9.8,{ns:true});for(let i=0;i<20;i++)B(.2,5+(i%4),.2,0xe8c870,-5+i*.52,4,-9.5,{ns:true});   // 파이프 오르간
    const chand=[];for(let i=0;i<3;i++){for(let k=0;k<6;k++)chand.push(glow(.4,.4,.4,0xfff0c0,-1.2+Math.cos(k)*1.2,10.4,-6+i*5+Math.sin(k)*1.2,root));B(.06,2,.06,0x888,0,11.4,-6+i*5,{ns:true})}
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(let r=0;r<4;r++)for(let i=0;i<8;i++){if((i+r)%5===4)continue;addNpc(o,-7+i*2,2+r*1.5,0,{pose:'clap',y:.5,age:20+((i*7+r*3)%50),male:(i+r)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])})}
    for(let i=0;i<6;i++)addNpc(o,-6.5+i*1.6,-7.4,Math.PI,{pose:'strum',y:.9,age:30+i,male:i%2===0,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x15151a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    const spots=[0xfff0c0,0xffd070].map((c,i)=>{const l=new THREE.PointLight(c,1.4,26);l.position.set(-3+i*6,9,-4);root.add(l);return l});
    o.tick=T=>{chand.forEach((m,i)=>setC(m,Math.sin(T*1.5+i)>-.9?0xfff0c0:0xc8b070));spots.forEach((l,i)=>l.intensity=1.2+Math.sin(T*.8+i)*.15)};
  })();
  /* ===== 🎼 피아노 연습실: 그랜드 피아노 · 악보 · 메트로놈 · 밤 창문 ===== */
  (function(){
    const {root,B,o}=homeScene('practice_room',12,9,4,0x6a4a32,0x7a6a58,0x5a4a3a,'wood',null,{stand:{x:0,y:.5,z:-.4,yaw:Math.PI*.5},sit:{x:0,y:.5,z:-.4,yaw:Math.PI*.5}},{pos:[5.4,3.6,6],look:[-.5,1.4,-1.6]},{hemi:.7,sun:.15},0x1a1410);
    B(3.2,.14,1.8,0x15151a,-.6,1.5,-1.6);for(const [x,z] of[[-1.8,-1.6],[.6,-2.2],[.6,-1]])B(.14,1.4,.14,0x15151a,x,.75,z,{ns:true});
    const lid=B(3,.1,1.6,0x15151a,-.6,2.4,-2.3,{ns:true});lid.rotation.x=-.6;B(1.2,.16,1.8,0xf4f4f4,-2.2,1.35,-1.6);B(.8,.1,.5,0x3a2412,-3,.9,-1.6);
    B(.9,.5,.04,0xf4f0e8,-2.5,2.2,-1.6,{ns:true});B(.14,.4,.14,0xe8c870,-4.8,1.1,-.8,{ns:true});B(.4,.5,.4,0xcc8a3a,-4.8,.5,-.8,{ns:true});   // 메트로놈
    for(let i=0;i<5;i++)B(.4,.02,.3,0xf4f0e8,-1+i*.4,1.55,.6+(i%2)*.2,{ns:true});
    const win=canvasPlane(4,2.2,400,220,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0e2a');g.addColorStop(1,'#2a2a5a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<80;i++){c.fillStyle='rgba(255,255,255,.8)';c.fillRect(Math.random()*w,Math.random()*h*.7,2,2)}c.fillStyle='#ffe8a0';c.beginPath();c.arc(320,50,22,0,7);c.fill()},root,2,2.2,-4.45);
    const L=new THREE.PointLight(0xffd8a0,1,10);L.position.set(-1,3.2,-1);root.add(L);
    const nt=[];for(let i=0;i<6;i++)nt.push(glow(.16,.16,.04,0xffe8a0,-2.6+i*.5,2.6+(i%2)*.3,-1,root));
    o.tick=T=>{nt.forEach((m,i)=>{m.position.y=2.6+(i%2)*.3+Math.abs(Math.sin(T*1.4+i))*.5;m.position.x+=.008;if(m.position.x>1.5)m.position.x=-2.6});L.intensity=.9+Math.sin(T*3)*.06};
  })();
})();
