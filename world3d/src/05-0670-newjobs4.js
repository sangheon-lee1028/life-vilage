/* ===== 새 장면 4곳: 🏔️ 에베레스트 베이스캠프 · 🗻 에베레스트 능선 · 🏺 발굴 현장 · 🔬 유물 연구실 ===== */
(function(){
  const GEAR=(c,cap)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||0xcc3a3a,pack:true});
  /* ===== 🏔️ 베이스캠프: 에베레스트 봉우리 · 알록달록 텐트 · 만국기 · 야크 · 셰르파 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,200,160,0xf4f8ff);
    /* 산: 큰 에베레스트와 이웃 봉우리 */
    const pk=(x,z,r,h,c)=>{meshIn(root,coneOf(r,h,5),c,x,h/2-1,z,false);meshIn(root,coneOf(r*.45,h*.38,5),0xffffff,x,h*.81-1,z,false)};
    pk(0,-70,34,52,0x6a6a7a);pk(-38,-60,24,34,0x7a7a88);pk(40,-58,26,38,0x6a7080);pk(-70,-50,20,24,0x80808c);pk(72,-48,20,26,0x7a7a86);
    const plume=steam(root,0,48,-70,5,0xffffff,12,6,3);
    /* 쿰부 빙하: 푸른 얼음 덩어리들 */
    for(let i=0;i<22;i++)B(2+(i%3)*1.4,1.2+(i%4)*.9,2+(i%2)*1.6,[0xbfe0f4,0xa8d4ee,0xd8eef8][i%3],-22+(i*9)%44,.6,-24-(i*5)%16,{ns:true});
    /* 텐트 */
    const TC=[0xff8a2a,0x3a8ae8,0xcc3a3a,0x3aaa6a,0xffd23f];
    for(let i=0;i<9;i++){const x=-14+(i%5)*5.2+(i>4?2.6:0),z=-4-Math.floor(i/5)*5.5;meshIn(root,coneOf(1.9,1.8,4),TC[i%5],x,.9,z,true).rotation.y=Math.PI/4;B(2.2,.12,2.2,0xe8eef4,x,.06,z,{ns:true})}
    B(4,2.4,3,0xcc3a3a,12,1.2,-8);B(4.4,.3,3.4,0xf4f4f6,12,2.6,-8,{ns:true});   // 식당 텐트
    /* 만국기 */
    const fl=[];for(let r=0;r<2;r++)for(let i=0;i<18;i++)fl.push(B(.7,.5,.04,[0x3a8ae8,0xf4f4f6,0xcc3a3a,0x3aaa6a,0xffd23f][i%5],-12+i*1.4,3.6-r*.5,-1+r*1.2,{ns:true}));
    B(.14,4.6,.14,0x886644,-13,2.3,-1,{ns:true});B(.14,4.6,.14,0x886644,13,2.3,-1,{ns:true});
    /* 야크 */
    const yaks=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-8+i*2.6,0,7+i*.5);g.rotation.y=Math.PI*.8+i*.3;root.add(g);box(1.6,.9,.7,0x3a2a1a,0,.8,0,g);box(.5,.5,.5,0x3a2a1a,.95,1,0,g,{ns:true});box(.12,.12,.5,0xf4f4f6,1.1,1.35,.28,g,{ns:true});box(.12,.12,.5,0xf4f4f6,1.1,1.35,-.28,g,{ns:true});for(const [dx,dz] of[[-.6,-.25],[-.6,.25],[.6,-.25],[.6,.25]])box(.14,.6,.14,0x2a1c10,dx,.3,dz,g,{ns:true});box(.9,.5,.8,0xcc3a3a,0,1.35,0,g,{ns:true});yaks.push(g)}
    const o=regScene('everest_base',{root,cx,spots:{stand:{x:2,y:0,z:3,yaw:Math.PI},sit:{x:2,y:0,z:3,yaw:Math.PI}},cam:{pos:[9,4.2,12.5],look:[0,6,-20]},env:{hemi:1,sun:.9},bg:0x6ab4f0});
    addNpc(o,-2,3.4,Math.PI*.9,{pose:'idle',age:40,male:true,outfit:GEAR(0xcc3a3a)});addNpc(o,5,2.2,Math.PI*1.2,{pose:'wave',age:33,male:false,outfit:GEAR(0x3a8ae8)});addNpc(o,-5.6,2,Math.PI*.7,{pose:'carry',age:35,male:true,outfit:GEAR(0xe8a838,0x3a3a42)});addNpc(o,8.4,3,Math.PI*1.4,{pose:'idle',age:29,male:true,outfit:GEAR(0x3aaa6a)});
    const snow=[];for(let i=0;i<120;i++)snow.push(glow(.07,.07,.04,0xffffff,rand(-14,14),rand(0,10),rand(-8,10),root));
    o.tick=T=>{plume(T);fl.forEach((m,i)=>{m.rotation.z=Math.sin(T*3+i*.8)*.35});yaks.forEach((g,i)=>{g.position.y=Math.abs(Math.sin(T*1.4+i))*.03});snow.forEach((m,i)=>{m.position.y-=.025+(i%3)*.01;m.position.x+=Math.sin(T+i)*.005;if(m.position.y<0)m.position.y=10})};
  })();
  /* ===== 🗻 에베레스트 능선: 구름 위의 하얀 능선 · 정상 깃발 · 로프로 이어진 등반대 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,120,100,0xdce8f6);
    const pk2=(x,z,r,h,c)=>{meshIn(root,coneOf(r,h,5),c,x,h/2-3,z,false);meshIn(root,coneOf(r*.5,h*.4,5),0xffffff,x,h*.8-3,z,false)};pk2(-22,-34,14,22,0x6a6a7a);pk2(14,-40,18,30,0x70707e);pk2(40,-30,12,18,0x7a7a88);pk2(-46,-26,12,16,0x80808c);
    /* 능선: 완만한 눈 경사와 정상 */
    for(let i=0;i<14;i++){const x=-12+i*1.9,h=.6+Math.sin(i*.7)*.4;B(2.4,h,5,0xf4f8ff,x,h/2,-2+Math.sin(i*.5)*.4,{ns:true})}
    meshIn(root,coneOf(9,12,5),0xf4f8ff,12,5,-10,false);meshIn(root,coneOf(9,9,5),0xe4edf6,-16,3.5,-14,false);
    const flag=new THREE.Group();flag.position.set(5.5,1.2,-3);root.add(flag);box(.1,3.4,.1,0xcccccc,0,1.7,0,flag,{ns:true});const flags=[];for(let i=0;i<6;i++)flags.push(box(.9,.5,.05,[0x3a8ae8,0xf4f4f6,0xcc3a3a,0x3aaa6a,0xffd23f,0x3a8ae8][i],.5+i*.5,3.2-i*.05,0,flag,{ns:true}));
    /* 구름 바다 */
    const cl=[];for(let i=0;i<30;i++)cl.push(cloudify(B(1,1,1,0xffffff,-36+(i*11)%72,-4-(i%3)*.8,-20+(i*7)%40,{ns:true}),7+(i%4)*2,1.2,5+(i%3)*2));
    /* 로프 */
    const o=regScene('everest_summit',{root,cx,spots:{stand:{x:2,y:.7,z:2.4,yaw:Math.PI*1.1},sit:{x:2,y:.7,z:2.4,yaw:Math.PI*1.1}},cam:{pos:[8.5,3.6,10],look:[1,3.6,-8]},env:{hemi:1.1,sun:1.1},bg:0x2a68c8});
    const mt=[[-1.6,2.4,Math.PI*.9,0xcc3a3a],[-3.4,2.8,Math.PI*1.1,0x3a8ae8],[0.4,1.8,Math.PI*1.2,0xe8a838]];
    mt.forEach(([x,z,yaw,c],i)=>addNpc(o,x,z,yaw,{pose:i===1?'wave':'idle',age:30+i*5,male:i!==1,outfit:GEAR(c),y:.6}));
    B(6.4,.03,.03,0xff8a2a,-1.5,1.35,2.5,{ns:true});
    const sun=glow(2.6,2.6,.2,0xfff4c0,-20,16,-40,root);
    const ice=[];for(let i=0;i<70;i++)ice.push(glow(.06,.06,.04,0xffffff,rand(-8,12),rand(.4,6),rand(-6,6),root));
    o.tick=T=>{flags.forEach((m,i)=>{m.rotation.z=Math.sin(T*5+i)*.3;m.position.y=3.2-i*.05+Math.sin(T*5+i)*.04});cl.forEach((m,i)=>{m.position.x+=.01;if(m.position.x>36)m.position.x=-36});ice.forEach((m,i)=>{m.position.x+=.05+(i%4)*.01;if(m.position.x>12)m.position.x=-8})};
  })();
  /* ===== 🏺 발굴 현장: 사막의 유적 · 그리드 줄 · 체질 테이블 · 텐트 그늘 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,160,120,0xe8c878);
    /* 유적: 계단식 피라미드와 기둥 */
    for(let i=0;i<8;i++)B(30-i*3.4,1.6,26-i*3,0xd8b878,0,.8+i*1.6,-36,{ns:i>0});
    for(let i=0;i<7;i++){const h=3+(i%3)*1.4;B(1.2,h,1.2,0xe0c88a,-14+i*4.6,h/2,-18,{ns:true});if(i%2===0)B(1.6,.4,1.6,0xc8a868,-14+i*4.6,h+.2,-18,{ns:true})}
    B(1.4,9,1.4,0xd8b878,16,4.5,-14,{ns:true});meshIn(root,coneOf(1,1.4,4),0xe8c878,16,9.7,-14,false);
    /* 발굴 구덩이와 그리드 */
    for(let r=0;r<3;r++)for(let c=0;c<4;c++)B(3.4,.06,3.4,[0x9a7a48,0x8a6a3c,0xa88a58][(r+c)%3],-5.5+c*3.7,.05,-4+r*3.7,{ns:true});
    for(let i=0;i<5;i++){B(.06,1,.06,0xcc3a3a,-7.4+i*3.7,.5,-5.8,{ns:true});B(.06,1,.06,0xcc3a3a,-7.4+i*3.7,.5,5.6,{ns:true});B(.03,.03,11.4,0xf4f4f4,-7.4+i*3.7,.95,-.1,{ns:true})}
    for(let i=0;i<4;i++)B(14.8,.03,.03,0xf4f4f4,0,.95,-5.8+i*3.7,{ns:true});
    /* 체질 테이블·손수레·양동이 */
    B(2.4,.1,1.4,0x8a6a42,9,1,2,{ns:true});for(const [dx,dz] of[[-1,-.5],[1,-.5],[-1,.5],[1,.5]])B(.1,1,.1,0x6a4a2a,9+dx,.5,2+dz,{ns:true});B(1.8,.06,1,0x555,9,1.1,2,{ns:true});
    box(1.4,.5,.9,0x3a8aaa,-9,.4,3,root,{ns:true});box(.14,.14,1.6,0x666,-9.4,.4,3,root,{ns:true});for(let i=0;i<4;i++)box(.5,.5,.5,[0xff8a2a,0x3a8ae8][i%2],-8+i*.7,.25,5,root,{ns:true});
    /* 그늘막 텐트 */
    B(5,.14,4,0xf4efe4,-11,3.2,-6,{ns:true});for(const [dx,dz] of[[-2.3,-1.8],[2.3,-1.8],[-2.3,1.8],[2.3,1.8]])B(.12,3.2,.12,0x886644,-11+dx,1.6,-6+dz,{ns:true});
    B(1.8,.4,.9,0x8a6a42,-11,.2,-6,{ns:true});
    /* 발굴된 유물 표지판과 토기 */
    for(let i=0;i<6;i++){B(.5,.3,.04,0xf4f4f4,-6+i*2.2,.3,-1+(i%3)*1.2,{ns:true});meshIn(root,cylOf(.22,.28,.4,10),0xc8784a,-5.6+i*2.2,.25,-.8+(i%3)*1.2,false)}
    const o=regScene('dig_site',{root,cx,spots:{stand:{x:1,y:0,z:6,yaw:Math.PI},sit:{x:1,y:0,z:6,yaw:Math.PI}},cam:{pos:[8,4.6,13],look:[0,2,-6]},env:{hemi:1.05,sun:1},bg:0xb0d8f0});
    const DG=(c)=>({top:c,bottom:0x6a5a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x4a3a2a,cap:0xe8d8a8});
    addNpc(o,-5,-1.6,Math.PI*.2,{job:'고고학자',pose:'paint',age:32,male:false,outfit:DG(0x6a8aa8)});addNpc(o,-1.4,.4,-Math.PI*.1,{job:'고고학자',pose:'paint',age:28,male:true,outfit:DG(0xc8b080)});addNpc(o,2.4,-2,Math.PI*.8,{job:'고고학자',pose:'read',age:45,male:true,outfit:DG(0xf4f0e8)});addNpc(o,9,3.4,Math.PI,{job:'고고학자',pose:'stir',age:24,male:true,outfit:DG(0x8a6aaa)});addNpc(o,4,5,Math.PI,{job:'고고학자',pose:'wave',age:36,male:false,outfit:DG(0xe8a0b8)});
    const dust=steam(root,-1,.2,-1,6,0xe0c898,3,2.4,1.2);
    o.tick=T=>{dust(T)};
  })();
  /* ===== 🔬 유물 연구실: 작업대 · 토기 복원 · 현미경 · 유리 진열장 · 선반 ===== */
  (function(){
    const {root,B,o}=homeScene('dig_lab',16,10,4.6,0xc8b898,0xe8e0d0,0xcfc4b0,'wood',null,{sit:{x:1.2,y:0,z:1.2,yaw:Math.PI},stand:{x:1.2,y:0,z:1.2,yaw:Math.PI}},{pos:[6.8,4,8.2],look:[0,1.5,-2]},{hemi:1,sun:.4},0x302a24);
    B(7,.14,2,0x8a6a42,-1.5,1,-2.6);B(7.2,.9,2.1,0x6a4a2a,-1.5,.5,-2.6);
    meshIn(root,cylOf(.5,.7,1.1,14),0xc8784a,-3.2,1.65,-2.6,true);meshIn(root,cylOf(.25,.5,.5,14),0xc8784a,-3.2,2.4,-2.6,true);   // 복원 중인 큰 토기
    for(let i=0;i<7;i++)B(.3+(i%3)*.12,.05,.26,[0xc8784a,0xb86a3a,0xd8884a][i%3],-1.2+i*.45,1.1,-2.4+(i%2)*.5,{ns:true});   // 조각들
    B(.6,.8,.5,0x3a3e48,2,1.5,-2.6,{ns:true});glow(.36,.2,.02,0x7bdcff,2,1.9,-2.35,root);   // 현미경
    B(.7,.5,.5,0xf4f4f4,1.2,1.35,-2.8,{ns:true});
    for(let r=0;r<4;r++)for(let c=0;c<5;c++)B(.9,.5,.5,[0xc8a868,0xb8986a,0xd8b878][(r+c)%3],-7.2+c*1.1,.4+r*.7,-4.7,{ns:true});B(7,.1,.7,0x5a3a22,-4.5,3.4,-4.6,{ns:true});
    B(.12,2.8,.12,0x555,-7.5,1.4,-4.7,{ns:true});
    for(const x of[3.4,5.2]){B(1.4,.1,1,0x8a6a42,x,.9,.4);B(1.4,1.2,.14,0xd8f0ff,x,1.6,.4,{ns:true}).material.transparent=true;meshIn(root,cylOf(.18,.22,.4,12),0xe8c870,x,1.15,.4,false);meshIn(root,sphOf(.16),0x3aaa6a,x,1.5,.4,false)}   // 유리 진열장 속 유물
    B(2.4,1.2,.1,0x20242c,-6,2,-4.9,{ns:true});canvasPlane(2.2,1,220,100,(c,w,h)=>{c.fillStyle='#04101a';c.fillRect(0,0,w,h);c.strokeStyle='#e8c870';c.lineWidth=2;for(let i=0;i<5;i++)c.strokeRect(20+i*24,20+i*10,60,40);c.fillStyle='#7bdcff';c.font="13px monospace";c.fillText('RADIOCARBON 3,420 BP',10,92)},root,-6,2,-4.82);
    const L=new THREE.PointLight(0xfff0d0,.9,16);L.position.set(0,4,-1);root.add(L);
    const W=(c)=>({top:c,bottom:0x4a4a52,jacket:0xf4f4f4,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    addNpc(o,-2.8,-1.4,0,{job:'고고학자',pose:'paint',age:34,male:false,outfit:W(0xe8a0b8)});addNpc(o,0,-1.4,0,{job:'고고학자',pose:'typing',age:48,male:true,outfit:W(0x6a8aa8)});addNpc(o,4.3,1.4,Math.PI,{job:'고고학자',pose:'read',age:29,male:true,outfit:W(0xc8b080)});
    o.tick=T=>{L.intensity=.85+Math.sin(T*.7)*.05};
  })();
})();
