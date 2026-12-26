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
})();
