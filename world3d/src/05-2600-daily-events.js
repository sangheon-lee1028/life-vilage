/* ===== 일상 사건 장면: 방탈출 카페 · 분식집 · 골목 길고양이 · 신혼집 보러 가기 · 공군 비행장 ===== */
(function(){
  const J="Jua,'Malgun Gothic',sans-serif";
  const casual=(top,bottom)=>({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});
  const sign=(root,txt,x,y,z,w,h,bg,fg,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,pw,ph)=>{c.fillStyle=bg;c.fillRect(0,0,pw,ph);c.fillStyle=fg;c.font='bold '+Math.round(ph*.56)+'px '+J;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,pw/2,ph/2+3,pw*.92)},root,x,y,z,ry);
  const seat=(root,x,z,yaw,col)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw-Math.PI;root.add(g);chair(g,0,0,col,col)};

  /* ---- 방탈출 카페 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.6;
    roomShell(root,W,D,H,0x5a4632,0x6a3f34,0x3a2620,'wood');
    // 열린 탈출문과 남은 시간
    B(2.6,3.5,.2,0x2a1c14,2.6,1.75,-D/2+.1);glow(2.2,3.2,.05,0xfff1b8,2.6,1.62,-D/2+.22,root);
    const door=new THREE.Group();door.position.set(1.5,0,-D/2+.3);door.rotation.y=-1.15;root.add(door);box(2.2,3.2,.14,0x8a5a2b,1.1,1.62,0,door);box(.16,.16,.16,0xe0b04a,1.9,1.6,.14,door);
    sign(root,'남은 시간 00:12',-1,3.5,-D/2+.16,3,.8,'#14141a','#ff5a4a');
    for(let r=0;r<3;r++){B(2.6,.12,.6,0x4a3020,-4,1+r*.95,-D/2+.4);for(let i=0;i<7;i++)B(.24,.62,.4,[0x9a3a3a,0x3a5a8a,0x5a7a4a,0xc0a050][(i+r)%4],-5+i*.33,1.38+r*.95,-D/2+.4,{ns:true})}
    B(1.6,.8,1,0x6a4422,-3.6,.4,-.8);B(1.7,.2,1.1,0x4a3020,-3.6,.9,-.8);B(.3,.34,.1,0xe0b04a,-3.6,.66,-.26,{ns:true});   // 보물 상자
    B(.3,.06,.12,0xe0b04a,4.6,2.2,-D/2+.1,{ns:true});B(.1,.3,.1,0xe0b04a,4.6,2.05,-D/2+.1,{ns:true});
    const o=regScene('escape_room',{root,cx,spots:{stand:{x:.2,y:0,z:.6,yaw:.35}},cam:{keep:1,pos:[4.2,4.2,8.4],look:[0,1.6,-1.4]},env:{hemi:.6,sun:.25},bg:0x1c1410});
    const l=new THREE.PointLight(0xffd8a0,.9,20);l.position.set(0,3.8,1.5);root.add(l);
    addNpc(o,-1.6,.2,.5,{pose:'wave',male:false,age:21,outfit:casual(0xf0a8c0,0x4a5a7a)});addNpc(o,1.9,-.1,0,{pose:'clap',age:22,outfit:casual(0x6a9ad8,0x333844)});
  })();

  /* ---- 분식집 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
    roomShell(root,W,D,H,0xd8c4a0,0xfff0d0,0xe85a4a,'checker');
    sign(root,'할매 떡볶이',0,3.6,-D/2+.16,4,.9,'#e8483a','#fff');
    sign(root,'떡볶이 3,000 · 튀김 2,000',-3.4,2.5,-D/2+.16,3.2,.6,'#fff8e8','#5a3a22');
    B(5,1.1,1,0xc85a3a,1.6,.55,-2.9);B(5.2,.1,1.1,0xd8d8dc,1.6,1.15,-2.9);
    for(const [x,c] of[[.2,0xd8301a],[1.8,0xe8a83a],[3.4,0xf0e0b0]]){B(1.2,.18,.7,0x8a8a92,x,1.29,-2.9);B(1.05,.08,.55,c,x,1.4,-2.9,{ns:true})}
    B(2.2,.12,1.3,0xf4ead8,0,1.0,.8);B(.18,.95,.18,0x8a8a92,0,.48,.8,{ns:true});
    B(.9,.1,.7,0xffffff,0,1.11,.8,{ns:true});for(let i=0;i<8;i++)B(.12,.1,.34,0xd8301a,-.3+(i%4)*.2,1.2,.62+Math.floor(i/4)*.32,{ns:true});
    for(const x of[-.75,.75])B(.18,.24,.18,0x8fd3ff,x,1.18,1.2,{ns:true});
    seat(root,-1.6,.8,Math.PI/2,0xe85a4a);seat(root,1.6,.8,-Math.PI/2,0xe85a4a);
    const o=regScene('bunsik_shop',{root,cx,spots:{sit:{x:-1.6,y:0,z:.8,yaw:Math.PI/2},stand:{x:-3,y:0,z:2,yaw:.5}},cam:{keep:1,pos:[1.8,3.6,7.4],look:[0,1.5,-.6]},env:{hemi:.85,sun:.45},bg:0xf4dcb0});
    o.snapSit=1;
    addNpc(o,1.6,.8,-Math.PI/2,{pose:'sit',male:false,age:17});
    addNpc(o,2.9,-3.7,0,{pose:'idle',male:false,age:58,outfit:casual(0xf4f0e8,0x5a5a66)});
  })();

  /* ---- 골목 길고양이 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,30,24,0xb8b0a0,0,'concrete');
    B(14,3.2,.5,0xa85a42,0,1.6,-3.4);B(14.2,.24,.7,0x6a6a72,0,3.3,-3.4);
    for(let r=0;r<6;r++)B(14,.05,.04,0xd8b8a0,0,.4+r*.5,-3.13,{ns:true});
    B(.5,2.6,6,0xc8c0b0,-6,1.3,-.6);
    lampIn(root,4.6,-2.4);treeIn(root,-4.6,-4.6,1);treeIn(root,5.6,-4.8,1.1);
    B(1.5,.1,1.1,0xc09058,-2.6,.06,-1.8);B(1.5,.8,.1,0xc09058,-2.6,.45,-2.35);for(const x of[-3.32,-1.88])B(.1,.55,1.1,0xb08048,x,.32,-1.8);B(1.2,.14,.8,0xd86a6a,-2.6,.17,-1.8,{ns:true});   // 고양이 집
    B(.55,.16,.4,0x4aa0d8,.55,.1,.35,{ns:true});B(.42,.06,.28,0x9a6a3a,.55,.2,.35,{ns:true});   // 밥그릇
    B(.3,.44,.3,0xe8b83a,-1.3,.24,.9,{ns:true});B(.34,.06,.34,0xd8d8dc,-1.3,.49,.9,{ns:true});   // 사료 통
    const cat=makeAnimal('cat',0);cat.g.position.set(1.25,0,.35);cat.g.rotation.y=-Math.PI/2;cat.g.scale.multiplyScalar(1.3);root.add(cat.g);
    const cat2=makeAnimal('cat',1);cat2.g.position.set(-2.6,.2,-1.7);cat2.g.rotation.y=.6;root.add(cat2.g);
    const o=regScene('alley_cat',{root,cx,spots:{stand:{x:-.4,y:0,z:.35,yaw:Math.PI/2}},cam:{pos:[2.8,3.4,7],look:[0,.9,-.6]},env:{hemi:.75,sun:.6},bg:0xf6c890});
    o.tick=(T)=>{cat.tick(T,'sit',0);cat2.tick(T,'sleep',3)};
  })();

  /* ---- 신혼집 보러 가기 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.4;
    roomShell(root,W,D,H,0xd8b888,0xf4f0e4,0xc8b898,'wood');
    B(3.4,2.4,.12,0x8fd3ff,-2.6,2.4,-D/2+.06,{ns:true});for(const x of[-4.3,-2.6,-.9])B(.12,2.5,.18,0xffffff,x,2.4,-D/2+.1,{ns:true});for(const y of[1.18,3.62])B(3.5,.12,.18,0xffffff,-2.6,y,-D/2+.1,{ns:true});
    B(3.4,1,.9,0xf8f8f6,3.6,.5,-D/2+.55);B(3.5,.1,1,0x8a8a92,3.6,1.05,-D/2+.55);B(3.4,1,.6,0xe8e0d0,3.6,2.9,-D/2+.4);B(.8,.04,.5,0x333844,4.2,1.12,-D/2+.55,{ns:true});
    for(const [x,z] of[[-4.6,1.6],[-3.6,2.4]]){B(1,.8,.9,0xc09058,x,.4,z);B(1.02,.06,.2,0xa87840,x,.82,z,{ns:true})}
    sign(root,'전세 2억 8천',.4,3.4,-D/2+.16,2.2,.7,'#fff8e8','#c0392b');
    const o=regScene('house_view',{root,cx,spots:{stand:{x:-.7,y:0,z:.4,yaw:.45}},cam:{keep:1,pos:[3.6,3.9,8.4],look:[0,1.6,-1.2]},env:{hemi:.85,sun:.55},bg:0xe8e4d8});
    addNpc(o,.7,.3,.1,{pose:'idle',male:false,age:29,outfit:casual(0xf0a8c0,0x5a6a98)});
    addNpc(o,2.7,-.4,-.75,{pose:'wave',age:45,outfit:casual(0x3a4a6a,0x2a2a32)});
  })();

  /* ---- 공군 비행장: 전투기 이륙 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,70,50,0x9aa08a,0,'concrete');
    B(60,.08,7,0x4a4c54,0,.06,-7,{ns:true});for(let i=0;i<12;i++)B(2.4,.1,.24,0xf4f4f0,-27+i*5,.07,-7,{ns:true});
    for(const x of[-14,13]){B(8,3.6,4,0x8a9298,x,1.8,-16);B(8.4,.5,4.4,0x6a7278,x,3.8,-16);B(5,2.8,.1,0x3a4048,x,1.4,-13.9,{ns:true})}
    B(1,6,1,0xd8d8d0,0,3,-18);B(2.4,1.4,2.4,0x6ac0e0,0,6.6,-18);B(2.8,.3,2.8,0xd8d8d0,0,7.5,-18);
    const jet=new THREE.Group();root.add(jet);
    const P=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,jet);
    P(4.4,.6,.7,0x8a949e,0,0,0);const nose=meshIn(jet,coneOf(.36,1.3,10),0x6a747e,2.85,0,0);nose.rotation.z=-Math.PI/2;
    P(1.3,.14,4,0x7a848e,-.5,-.1,0);P(.8,.12,2.2,0x7a848e,-1.9,0,0);P(.9,1.1,.14,0x6a747e,-1.8,.8,0);P(.9,.3,.44,0x2a5a8a,1.1,.42,0);
    const fire=glow(.9,.34,.34,0xffa030,-2.65,0,0,jet);
    for(let i=0;i<9;i++)B(.14,1.1,.14,0x6a6a72,-12+i*3,.55,-1.6,{ns:true});for(const y of[.5,1])B(24.2,.08,.08,0x8a8a92,0,y,-1.6,{ns:true});
    const o=regScene('air_base',{root,cx,big:true,spots:{stand:{x:-.6,y:0,z:1.4,yaw:2.7}},cam:{keep:1,pos:[3.2,3.4,9.6],look:[-.4,2.2,-4]},env:{hemi:.9,sun:.85},bg:0xbfe0ff});
    addNpc(o,1,1.2,-2.8,{pose:'idle',age:22,outfit:casual(0x4a6a9a,0x2a3a5a)});addNpc(o,-2.4,.8,2.6,{pose:'wave',age:23,outfit:casual(0x4a6a9a,0x2a3a5a)});
    o.tick=(T)=>{const t=(T%7)/7,k=Math.max(0,t-.3);jet.position.set(-11+t*24,.9+k*k*11,-7);jet.rotation.z=Math.min(.34,k*.9);fire.scale.x=1+Math.sin(T*30)*.25};
  })();

  const win=(root,x,y,z,c)=>{box(2.2,1.7,.1,c,x,y,z,root,{ns:true});for(const dx of[-1.1,0,1.1])box(.1,1.8,.14,0xf4f0e4,x+dx,y,z+.03,root,{ns:true});for(const dy of[-.85,.85])box(2.3,.1,.14,0xf4f0e4,x,y+dy,z+.03,root,{ns:true})};
  const mom={top:0xc86a8a,bottom:0x5a4a6a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x8a6a4a},dad={top:0x6a8a5a,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x5a4a3a};

  /* ---- 거실: 부모님 잔소리 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
    roomShell(root,W,D,H,0xc89868,0xfaecd4,0xc8a878,'wood');
    win(root,-2.8,2.5,-D/2+.08,0x8fd3ff);
    B(3.4,.6,1.1,0x6a8a9a,2.4,.3,-3.4);B(3.4,.8,.3,0x5a7a8a,2.4,.9,-3.95);for(const x of[.8,4])B(.3,.5,1.1,0x5a7a8a,x,.8,-3.4);
    B(2,.1,1,0x8a5a2b,2.4,.5,-1.6);for(const x of[1.6,3.2])B(.1,.46,.8,0x5a3a22,x,.23,-1.6,{ns:true});
    B(.9,1.1,.5,0x8a5a2b,-4.6,.55,-3.6);meshIn(root,sphOf(.4),0x4a9a4a,-4.6,1.4,-3.6);
    const o=regScene('home_scold',{root,cx,spots:{stand:{x:1.2,y:0,z:.6,yaw:-1.25}},cam:{keep:1,pos:[1.2,3.5,6.8],look:[-.1,1.3,-.4]},env:{hemi:.8,sun:.5},bg:0xf0dcc0});
    addNpc(o,-1,.3,1.3,{pose:'wave',male:false,age:46,outfit:mom});addNpc(o,-.3,-1.3,.6,{pose:'idle',male:true,age:49,outfit:dad});
  })();

  /* ---- 잠 못 드는 밤 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=4.2;
    roomShell(root,W,D,H,0x4a4458,0x3a3c5a,0x2a2c44,'wood');
    win(root,1.8,2.5,-D/2+.08,0x1a2450);const moon=glow(.5,.5,.05,0xfff2b0,2.3,2.9,-D/2+.2,root);
    B(2.6,.3,3.6,0x5a4030,-1.2,.15,-1.9);B(2.5,.22,3.5,0xc8ccdc,-1.2,.41,-1.9);B(2.6,1.1,.2,0x5a4030,-1.2,.75,-3.75);B(1.2,.22,.7,0xf0f0f8,-1.2,.63,-3.2);B(2.55,.06,1.5,0x5a6a9a,-1.2,.53,-1.9,{ns:true});
    B(.8,.7,.8,0x5a4030,1,.35,-3.4);B(.14,.3,.14,0x8a8a92,1,.85,-3.4,{ns:true});glow(.46,.34,.46,0xffd890,1,1.15,-3.4,root);
    B(.3,.05,.16,0x14141a,-.1,.55,-.9,{ns:true});
    const o=regScene('night_bed',{root,cx,spots:{sit:{x:-1.2,y:0,z:-.35,yaw:0,h:.52},stand:{x:1.2,y:0,z:.4,yaw:0}},cam:{keep:1,pos:[2.6,3,5.6],look:[-.6,1.1,-1.4]},env:{hemi:.42,sun:.1},bg:0x161830});
    const l=new THREE.PointLight(0xffc880,.8,12);l.position.set(1,1.8,-3);root.add(l);
  })();

  /* ---- 교문: 지각 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,40,30,0xd8d0bc,0,'concrete');
    for(const x of[-3.4,3.4]){B(1,3.2,1,0xa85a42,x,1.6,-2);B(1.2,.3,1.2,0x6a6a72,x,3.35,-2)}
    for(const x of[-8,8])B(8,2,.5,0xc8b8a0,x,1,-2);
    for(let i=0;i<5;i++)B(.1,2.2,.1,0x3a4a5a,-2.7+i*.45,1.1,-2,{ns:true});B(2.2,.12,.12,0x3a4a5a,-1.8,2.2,-2,{ns:true});
    sign(root,'푸른중학교',3.4,2.6,-1.45,1.6,.6,'#f4f0e0','#22304a');
    B(14,5,3,0xf0e4cc,0,2.5,-12);for(let r=0;r<2;r++)for(let i=0;i<6;i++)B(1.3,1.1,.1,0x8fc8f0,-5+i*2,1.6+r*1.9,-10.45,{ns:true});
    treeIn(root,-6,-4,1.1);treeIn(root,6.4,-4,1);
    const o=regScene('school_gate',{root,cx,big:true,spots:{stand:{x:.9,y:0,z:1,yaw:-1.35}},cam:{keep:1,pos:[1.4,3.2,7.6],look:[0,1.7,-1.6]},env:{hemi:.9,sun:.85},bg:0xbfe4ff});
    addNpc(o,-.9,.9,1.4,{pose:'wave',age:44,outfit:{top:0x4a5a7a,bottom:0x2a2a32,jacket:0x3a4a6a,tie:0x8a2a2a,skirt:false,ribbon:null,shoe:0x222222}});
  })();

  /* ---- 합창대회 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=13,D=10,H=5.4;
    roomShell(root,W,D,H,0xb8804a,0x8a3a4a,0x5a2430,'wood');
    for(const x of[-5.6,5.6])B(1.4,4.6,.4,0xb82a3a,x,2.3,-D/2+.3);
    sign(root,'반 대항 합창대회',0,4.4,-D/2+.16,5,.8,'#fff4d8','#8a2030');
    B(7.4,.5,1.2,0x9a6a3a,0,.25,-3.2);B(7.4,.5,1.2,0x8a5a30,0,.25,-2);
    B(7.4,.5,1.2,0x9a6a3a,0,.75,-3.2);
    const o=regScene('choir_stage',{root,cx,spots:{stand:{x:0,y:0,z:.9,yaw:Math.PI}},cam:{keep:1,pos:[5,3.6,6.2],look:[-.3,1.7,-1.6]},env:{hemi:.75,sun:.4},bg:0x2a1a20});
    const U={top:0xf4f4f4,bottom:0x2a3050,jacket:null,tie:null,skirt:false,ribbon:0xcc4a4a,shoe:0x222222};
    for(let i=0;i<5;i++){addNpc(o,-2.8+i*1.4,-3.2,0,{pose:'idle',male:i%2===0,age:15,y:1,outfit:U});addNpc(o,-2.1+i*1.1,-2,0,{pose:'idle',male:i%2===1,age:15,y:.5,outfit:U})}
  })();

  /* ---- 강변 자전거길 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,60,30,0x8ac070);
    B(60,.08,3.2,0x6a6c74,0,.06,.4,{ns:true});for(let i=0;i<14;i++)B(1.6,.1,.12,0xffe070,-26+i*4,.07,.4,{ns:true});
    B(60,.1,9,0x4a9ad8,0,.05,-8,{ns:true});B(60,.4,.8,0xb0a890,0,.2,-3.2);
    B(50,.9,1.2,0x8a8a92,0,3.6,-12);for(let i=0;i<7;i++)B(.7,3.4,.8,0x7a7a82,-20+i*7,1.7,-12);
    for(const [x,z] of[[-9,3.6],[7,4],[12,-2.4],[-13,-2.4]])treeIn(root,x,z,1);
    const bike=(x,z,col)=>{const g=new THREE.Group();g.position.set(x,0,z);root.add(g);
      for(const wx of[-.62,.62]){const w=meshIn(g,new THREE.TorusGeometry(.4,.06,8,22),0x22242a,wx,.46,0);w.castShadow=true}
      box(1.1,.08,.08,col,0,.66,0,g);box(.08,.6,.08,col,-.3,.75,0,g);box(.34,.08,.16,0x22242a,-.34,1.06,0,g);box(.08,.75,.08,col,.55,.8,0,g);box(.1,.08,.6,0x22242a,.52,1.2,0,g);return g};
    bike(-.2,.5,0xd8402a);bike(-3.2,1.1,0x2a70c0);
    const o=regScene('bike_path',{root,cx,big:true,spots:{stand:{x:1,y:0,z:1.2,yaw:.25}},cam:{keep:1,pos:[2.6,3,7.4],look:[-.6,1.2,-1]},env:{hemi:.9,sun:.85},bg:0xbfe4ff});
    addNpc(o,-2.4,1.7,.4,{pose:'wave',male:false,age:22,outfit:casual(0xf0d050,0x333844)});
  })();

  /* ---- 눈길 행군 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,50,40,0xe8ecf4,0,'concrete');B(3.4,.06,34,0xc8ccd8,0,.05,-6,{ns:true});
    for(const [x,z] of[[-6,-3],[-8,-10],[6,-6],[7,-13],[-5,-17],[5,2]]){B(.4,1,.4,0x6a4a30,x,.5,z);for(let i=0;i<3;i++)meshIn(root,coneOf(1.5-i*.35,1.3,8),0x3a6a4a,x,1.4+i*.75,z);meshIn(root,coneOf(.6,.55,8),0xffffff,x,3.3,z)}
    B(30,4,2,0xd8dce8,0,1,-24);
    const o=regScene('snow_march',{root,cx,big:true,spots:{stand:{x:.5,y:0,z:1.4,yaw:.15}},cam:{keep:1,pos:[3.4,3.4,8],look:[-.2,1.3,-2]},env:{hemi:.85,sun:.45},bg:0xc8d4e8});
    const G={top:0x55603a,bottom:0x46502e,jacket:0x55603a,tie:null,skirt:false,ribbon:null,shoe:0x222018};
    for(const [x,z] of[[-.6,.2],[.7,-1],[-.5,-2.4],[.6,-3.8],[-.6,-5.2]]){addNpc(o,x,z,0,{pose:'idle',male:true,age:22,outfit:G});B(.5,.6,.3,0x3a4428,x,1.15,z-.3,{ns:true})}
  })();

  /* ---- 기차역 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,44,24,0xc8c4bc,0,'concrete');
    B(44,.06,.3,0xffd23f,0,.05,-1.4,{ns:true});B(44,.12,3,0x5a5248,0,.04,-3.8,{ns:true});for(const z of[-4.5,-3.1])B(44,.16,.14,0x9aa0a8,0,.16,z,{ns:true});
    for(const x of[-9,.2,9.4]){B(8.6,2.6,2,0xf4f4f0,x,1.75,-3.8);B(8.7,.4,2.05,0x2a5fa8,x,1.35,-3.8);for(let i=0;i<5;i++)B(1.1,.8,.06,0x8fc8f0,x-3+i*1.5,2.25,-2.77,{ns:true})}
    for(const x of[-6,6]){B(.3,4,.3,0x6a7278,x,2,2.4)}B(14,.2,.3,0x6a7278,0,4,2.4);
    sign(root,'서울 → 부산 10:40',-3,3.4,2.5,3,.7,'#14141a','#ffd23f');
    B(.9,1,.5,0x3a7a5a,1.9,.5,1);B(.08,.4,.08,0x8a8a92,1.9,1.2,1,{ns:true});
    const o=regScene('train_station',{root,cx,big:true,spots:{stand:{x:.8,y:0,z:.8,yaw:.35}},cam:{keep:1,pos:[2.6,3.2,8.2],look:[-.4,1.8,-1.4]},env:{hemi:.9,sun:.75},bg:0xbfe0ff});
    addNpc(o,-4,.2,3,{pose:'idle',male:false,age:33});addNpc(o,4.6,-.2,-2.8,{pose:'idle',age:52});
  })();

  /* ---- 현관: 이웃이 나눠준 반찬 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=4.2;
    roomShell(root,W,D,H,0xb89870,0xf4ecdc,0xb8a888,'wood');
    B(2.4,3.4,.2,0x2a1c14,-1.4,1.7,-D/2+.1);glow(2.1,3.2,.05,0xdff0ff,-1.4,1.62,-D/2+.22,root);
    const door=new THREE.Group();door.position.set(-2.5,0,-D/2+.3);door.rotation.y=-1.3;root.add(door);box(2,3.1,.14,0x8a5a2b,1,1.58,0,door);box(.16,.16,.16,0xe0b04a,1.75,1.5,.14,door);
    B(1.8,.9,.7,0x8a6a4a,2.6,.45,-3.5);for(let i=0;i<3;i++)B(.42,.16,.2,[0x2a2a32,0xd85a4a,0xf4f4f0][i],2+i*.6,.99,-3.5,{ns:true});
    B(1.8,.04,1,0x8a8a78,-1.2,.03,-2.2,{ns:true});
    const o=regScene('front_door',{root,cx,spots:{stand:{x:.5,y:0,z:-1.2,yaw:-1.35}},cam:{keep:1,pos:[2.4,3.2,5.4],look:[-.3,1.4,-1.8]},env:{hemi:.85,sun:.5},bg:0xefe4d0});
    addNpc(o,-1.1,-1.4,1.45,{pose:'idle',male:false,age:56,outfit:mom});
    B(.46,.24,.36,0x4aa0d8,-.45,1.28,-1.3,{ns:true});B(.5,.06,.4,0xf4f4f0,-.45,1.43,-1.3,{ns:true});
  })();

  /* ---- 경찰차가 지나가는 거리 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,50,30,0xc0bcb4,0,'concrete');B(50,.08,4.6,0x4a4c54,0,.06,-3,{ns:true});for(let i=0;i<10;i++)B(1.8,.1,.14,0xf4f4f0,-22+i*5,.07,-3,{ns:true});
    for(let i=0;i<6;i++){const x=-15+i*6;B(5,5+(i%3),3,[0xc8a890,0xa8b8c8,0xd8c8a0][i%3],x,(5+(i%3))/2,-8.5);for(let r=0;r<3;r++)for(let k=0;k<3;k++)B(.9,.8,.1,0x5a7a9a,x-1.4+k*1.4,1.2+r*1.4,-6.95,{ns:true})}
    lampIn(root,-5,0);lampIn(root,7,0);
    const car=new THREE.Group();root.add(car);const P=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,car);
    P(3.4,.7,1.6,0xf4f4f0,0,.75,0);P(1.8,.65,1.5,0xf4f4f0,-.2,1.42,0);P(1.6,.45,1.54,0x22344a,-.2,1.45,0);P(3.42,.2,1.62,0x1a3a8a,0,.7,0);
    for(const x of[-1.1,1.1])for(const z of[-.8,.8])P(.6,.6,.2,0x14141a,x,.35,z);
    const lr=glow(.4,.22,.5,0xff3030,-.45,1.87,0,car),lb=glow(.4,.22,.5,0x3060ff,.05,1.87,0,car);
    const o=regScene('police_pass',{root,cx,big:true,spots:{stand:{x:1.2,y:0,z:1.4,yaw:-2.6}},cam:{keep:1,pos:[4,3.4,8],look:[-.6,1.3,-2]},env:{hemi:.75,sun:.6},bg:0xf0c8a0});
    addNpc(o,-4,1.6,1.6,{pose:'idle',male:false,age:30});
    o.tick=(T)=>{car.position.set(-9+((T*3)%20),0,-3);const k=Math.floor(T*5)%2===0;lr.visible=k;lb.visible=!k};
  })();

  /* ---- 비 새는 방 ---- */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=3.8;
    roomShell(root,W,D,H,0x8a6a4a,0xc8bca0,0x8a7a60,'wood');
    win(root,-2,2.3,-D/2+.08,0x4a5a7a);for(let i=0;i<9;i++)B(.04,.4,.02,0xb8d8ff,-2.9+i*.23,2+((i*3)%5)*.2,-D/2+.2,{ns:true});
    B(1.8,1.2,.05,0x9a8a68,2.4,3,-D/2+.04,{ns:true});B(.9,.7,.05,0x8a7858,2.8,2.4,-D/2+.05,{ns:true});
    const drops=[];for(const [x,z] of[[1.6,-1.6],[-2.2,-.8],[2.8,.4]]){meshIn(root,cylOf(.42,.32,.5,12),0x4a8ad8,x,.25,z);meshIn(root,cylOf(.36,.36,.03,12),0x9ad0ff,x,.5,z);drops.push({m:B(.07,.18,.07,0x9ad0ff,x,3,z,{ns:true}),o:x})}
    B(2,.16,2.6,0x7a8ab0,-3,.08,-2.4);B(.8,.16,.5,0xf0f0f0,-3,.24,-3.3,{ns:true});
    const o=regScene('leak_room',{root,cx,spots:{stand:{x:.4,y:0,z:-.6,yaw:.5}},cam:{keep:1,pos:[2.4,3.4,5.8],look:[0,1.3,-1.4]},env:{hemi:.55,sun:.2},bg:0x4a5060});
    o.tick=(T)=>drops.forEach((d,i)=>{d.m.position.y=3.4-((T*2.6+i*1.1)%2.9)});
  })();

  /* ---- 부엌: 요리와 살림 / 설거지 부부싸움 ---- */
  const kitchen=(key,fight)=>{
    const {root,cx}=newRoot(),B=Bx(root),W=10,D=8,H=4.2;
    roomShell(root,W,D,H,0xd8c0a0,0xf4f4ec,0xa8c8c0,'checker');
    win(root,-2.6,2.6,-D/2+.08,0x8fd3ff);
    B(5.4,1,.9,0xf8f8f4,.6,.5,-3.4);B(5.5,.1,1,0x8a8a92,.6,1.05,-3.4);B(2.4,.9,.5,0x7ab8b0,2,2.9,-3.7);
    B(.9,.06,.6,0xb8c0c8,-1,1.12,-3.4,{ns:true});B(.08,.4,.08,0x9aa0a8,-1,1.3,-3.75,{ns:true});for(let i=0;i<6;i++)B(.5,.07,.5,[0xffffff,0x8fd3ff,0xffd0a0][i%3],-.15+(i%2)*.06,1.14+i*.075,-3.4,{ns:true});
    B(1.1,.08,.7,0x22242a,1.8,1.12,-3.4,{ns:true});B(.6,.3,.5,0xd85a3a,1.8,1.3,-3.4,{ns:true});
    B(1.2,2.6,1,0xe8ecf0,4.2,1.3,-3.3);B(.08,.8,.08,0x8a8a92,3.75,1.7,-2.76,{ns:true});
    const o=regScene(key,{root,cx,spots:{stand:fight?{x:1.1,y:0,z:-.9,yaw:-1.35}:{x:1.7,y:0,z:-2.2,yaw:.55}},cam:{keep:1,pos:[2.6,3.4,5.6],look:[.2,1.4,-2]},env:{hemi:.85,sun:.5},bg:0xf0e8d8});
    if(fight)addNpc(o,-1.1,-1,1.4,{fam:'mate',pose:'wave',male:false,age:30,outfit:mom});
  };
  kitchen('home_kitchen',false);kitchen('kitchen_fight',true);
})();
