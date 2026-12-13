/* ===== 전문직 장면 6곳: ⚖️ 대법정 · 🏢 로펌 · 🚔 경찰청 상황실 · 🚒 소방서 · 🦷 치과 · 🌿 한의원 ===== */
(function(){
  const CL=(c,j,sk)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:null});
  const SUIT=(c,t)=>({top:0xf4f0e8,bottom:c||0x2a2a32,jacket:c||0x2a2a32,tie:t||0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const ROBE={top:0x15151a,bottom:0x15151a,jacket:0x15151a,tie:0xf4f4f4,skirt:false,ribbon:null,shoe:0x222,cap:null};
  const WHITE={top:0xf4f4f4,bottom:0x4a5a6a,jacket:0xf4f4f4,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null};
  /* ===== ⚖️ 대법정: 높은 재판석 · 법복의 재판관들 · 변호인석 · 방청석 ===== */
  (function(){
    const {root,B,o}=homeScene('supreme_court',28,22,12,0x4a2e1c,0x6a4a2a,0x3a2412,'wood',null,{stand:{x:0,y:.2,z:1.6,yaw:Math.PI},sit:{x:0,y:.2,z:1.6,yaw:Math.PI}},{pos:[6,4.6,13],look:[0,2.6,-4]},{hemi:.85,sun:.2},0x140c06);
    B(14,.6,3.4,0x3a2412,0,.3,-7);B(15,2.2,1.8,0x4a2e1a,0,1.1,-8.2);B(15.2,.2,2,0x6a4a2a,0,2.3,-8.2,{ns:true});B(8,5,.4,0x3a2412,0,3.5,-10.6);
    canvasPlane(3,2.6,300,260,(c,w,h)=>{c.fillStyle='#e8c870';c.fillRect(0,0,w,h);c.strokeStyle='#5a3a1a';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#3a2412';c.font="bold 130px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('⚖',w/2,h/2)},root,0,5,-10.35);
    for(let i=0;i<5;i++)B(.5,.7,.5,0xe8c870,-5.6+i*2.8,2.7,-8,{ns:true});
    B(3,1.4,1.8,0x5a3a22,9,.7,-3);B(3.2,.14,2,0x7a5a32,9,1.45,-3,{ns:true});   // 증인석
    for(const x of[-3.4,3.4]){B(3.2,.9,1.2,0x5a3a22,x,.5,.6);B(3.4,.1,1.4,0x7a5a32,x,1,.6,{ns:true});for(let k=0;k<3;k++)B(.5,.04,.35,0xf4f4f4,x-.8+k*.8,1.07,.6,{ns:true})}
    for(let r=0;r<5;r++)for(const sx of[-1,1])B(3.4,.5,1,0x6a4a2a,sx*5.6,.3,5+r*1.6,{ns:true});
    for(const sx of[-1,1]){B(.1,6,.1,0xcccccc,sx*11,3.6,-9.6,{ns:true});B(2.4,1.6,.05,sx<0?0xcc3a3a:0x3a8ae8,sx*11+(sx<0?1.2:-1.2),6.4,-9.6,{ns:true})}
    const chand=[];for(let i=0;i<3;i++){for(let k=0;k<6;k++)chand.push(glow(.4,.4,.4,0xfff0c0,Math.cos(k)*1.1,10.6,-6+i*5+Math.sin(k)*1.1,root));B(.06,2,.06,0x888,0,11.5,-6+i*5,{ns:true})}
    [[-4,0],[0,0],[4,0]].forEach(([x],i)=>addNpc(o,x,-8.4,0,{job:'법조인',pose:'idle',y:1.4,age:55+i*4,male:i!==1,outfit:ROBE}));
    addNpc(o,-3.4,-.4,0,{pose:'read',age:42,male:true,outfit:SUIT(0x3a4a6a)});addNpc(o,3.4,-.4,0,{pose:'read',age:38,male:false,outfit:SUIT(0x2a2a32)});addNpc(o,9,-3.6,Math.PI*.5,{pose:'idle',y:.7,age:33,male:true,outfit:CL(0x6a8aa8)});
    for(let r=0;r<4;r++)for(const sx of[-1,1])for(let i=0;i<3;i++)addNpc(o,sx*(4.6+i*1.1),5+r*1.6,Math.PI,{pose:(r+i)%2?'idle':'read',y:.5,age:25+((i*7+r*3)%35),male:(i+r)%2===0,outfit:CL([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])});
    const L=new THREE.PointLight(0xfff0d0,1,32);L.position.set(0,9,-2);root.add(L);
    o.tick=T=>{chand.forEach((m,i)=>setC(m,Math.sin(T*1.4+i)>-.9?0xfff0c0:0xc8b070));L.intensity=.95+Math.sin(T*.8)*.06};
  })();
  /* ===== 🏢 로펌: 유리 회의실 · 긴 회의 테이블 · 책장 · 도시 전망 ===== */
  (function(){
    const {root,B,o}=homeScene('law_firm',24,15,5.2,0x6a5a4a,0xe8e8ee,0x4a4a56,'wood',null,{stand:{x:0,y:0,z:1.4,yaw:Math.PI},sit:{x:0,y:0,z:1.4,yaw:Math.PI}},{pos:[7,4.2,9.5],look:[0,1.6,-2]},{hemi:1,sun:.5},0x20242c);
    canvasPlane(12,3.2,960,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ac8f8');g.addColorStop(1,'#d8e8f8');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<28;i++){const bw=24+Math.random()*34,bh=40+Math.random()*130;c.fillStyle=`rgba(${70+i*3},${90+i*2},${120},.85)`;c.fillRect(i*36,h-bh,bw,bh)}},root,0,2.9,-7.2);
    B(8,.16,2.6,0x4a2e1a,0,1.1,-1.8);B(.3,1,.3,0x3a2412,-3.2,.55,-1.8,{ns:true});B(.3,1,.3,0x3a2412,3.2,.55,-1.8,{ns:true});
    for(let i=0;i<4;i++){B(.8,.5,.06,0x20242c,-2.8+i*1.9,1.4,-1.8,{ns:true});glow(.7,.4,.03,0x4ab8ff,-2.8+i*1.9,1.42,-1.75,root)}
    for(let i=0;i<4;i++)for(const dz of[-.2,-3.4])B(.6,.5,.6,0x15151a,-2.8+i*1.9,.45,dz,{ns:true});
    for(const sx of[-1,1]){B(.4,3.8,10,0x4a2e1a,sx*11,1.9,-1);for(let r=0;r<4;r++)for(let k=0;k<18;k++)B(.2,.5,.1,[0x8a1a2a,0x1a3a6a,0x2a5a3a,0xc8a050][(r+k)%4],sx*10.7,.8+r*.9,-5.5+k*.55,{ns:true})}
    {const gw=B(.1,3,6,0x9fd3f2,-4,1.5,2.4,{ns:true});gw.material=gw.material.clone();gw.material.transparent=true;gw.material.opacity=.22}
    const LM=[0,1,2].map(i=>glow(1.8,.2,.6,0xfff4d0,-6+i*6,5.1,-1,root));
    [[-2.8,-.2,Math.PI],[0,-.2,Math.PI],[2.8,-.2,Math.PI],[-1.4,-3.4,0],[1.4,-3.4,0]].forEach(([x,z,yaw],i)=>addNpc(o,x,z,yaw,{job:'법조인',pose:i<3?'typing':'read',y:.3,age:30+i*5,male:i%2===0,outfit:SUIT(i%2?0x3a4a6a:0x2a2a32,[0x8a1a2a,0x1a3a6a][i%2])}));
    o.tick=T=>LM.forEach((m,i)=>setC(m,Math.sin(T*1.1+i)>-.95?0xfff4d0:0xc8b890));
  })();
  /* ===== 🚔 경찰청 상황실: 대형 지도 화면 · CCTV 월 · 상황 근무자들 ===== */
  (function(){
    const {root,B,o}=homeScene('police_hq',26,17,7,0x2a2e38,0x3a3e4a,0x1a1c24,'concrete',null,{stand:{x:0,y:0,z:2.2,yaw:Math.PI},sit:{x:0,y:0,z:2.2,yaw:Math.PI}},{pos:[7,4.8,11],look:[0,2.2,-3]},{hemi:.9,sun:.2},0x0c0e14);
    canvasPlane(10,4,900,360,(c,w,h)=>{c.fillStyle='#04101c';c.fillRect(0,0,w,h);c.strokeStyle='#1a4a6a';c.lineWidth=1;for(let i=0;i<30;i++){c.beginPath();c.moveTo(i*30,0);c.lineTo(i*30,h);c.stroke()}for(let i=0;i<12;i++){c.beginPath();c.moveTo(0,i*30);c.lineTo(w,i*30);c.stroke()}c.fillStyle='#1a7a5a';c.fillRect(120,90,260,150);c.fillRect(420,60,300,200);c.fillStyle='#4aff8a';for(let i=0;i<14;i++){c.fillRect(100+Math.random()*700,50+Math.random()*250,8,8)}c.fillStyle='#7bdcff';c.font="bold 30px monospace";c.fillText('112 · REAL-TIME DISPATCH',24,40)},root,0,4,-7.4);
    const cc=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++){B(2.3,1.4,.1,0x0a0e14,-10+i*2.6-0,2+r*1.7,-7.3,{ns:true});cc.push(glow(2,1.2,.03,[0x4aff8a,0x4ab8ff,0xffd23f,0x4a8aff][(i+r)%4],-10+i*2.6,2+r*1.7,-7.22,root))}
    for(let i=0;i<4;i++)B(2.3,1.4,.1,0x0a0e14,6.6+(i%2)*2.6,2+Math.floor(i/2)*1.7,-7.3,{ns:true});
    for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-6+i*3.4,z=-1+r*3.4;B(2.6,.9,1.2,0x4a4e5a,x,.45,z);B(.9,.6,.06,0x15151a,x,1.35,z-.3,{ns:true});glow(.8,.5,.03,0x4ab8ff,x,1.37,z-.26,root)}
    B(5,1,1.8,0x3a3e4a,9,.5,3.4);canvasPlane(2.4,.8,240,80,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('경 찰',w/2,h/2)},root,9,1.8,2.5);
    const UN={top:0x2a4a8a,bottom:0x1a2a4a,jacket:0x2a4a8a,tie:0x1a2a4a,skirt:false,ribbon:null,shoe:0x15151a,cap:0x2a4a8a};
    for(let r=0;r<2;r++)for(let i=0;i<4;i++)if((i+r)%3!==2)addNpc(o,-6+i*3.4,-.2+r*3.4,Math.PI,{job:'경찰관',pose:'typing',y:.3,age:26+((i*5+r*3)%18),male:(i+r)%2===0,outfit:UN});
    addNpc(o,3,2.4,Math.PI*.8,{job:'경찰관',pose:'wave',age:48,male:true,outfit:{...UN,jacket:0x1a2a4a}});
    o.tick=T=>cc.forEach((m,i)=>setC(m,Math.sin(T*2.2+i*1.7)>-.5?[0x4aff8a,0x4ab8ff,0xffd23f,0x4a8aff][i%4]:0x16303a));
  })();
  /* ===== 🚒 소방서: 줄지은 소방차 · 장비 로커 · 훈련하는 소방관들 ===== */
  (function(){
    const {root,B,o}=homeScene('fire_station',32,20,9,0x6a6e78,0xe8e4dc,0x8a8e98,'concrete',null,{stand:{x:0,y:0,z:3,yaw:Math.PI},sit:{x:0,y:0,z:3,yaw:Math.PI}},{pos:[8,4.6,13],look:[0,2,-2]},{hemi:1,sun:.4},0x2a2e38);
    const truck=(x,z,col,ladder)=>{const g=new THREE.Group();g.position.set(x,0,z);root.add(g);box(7.4,1.8,2.6,col,0,1.5,0,g);box(2.2,1.7,2.5,col,3.1,2.4,0,g);box(1.8,1,.1,0x8affff,3.7,2.6,1.26,g,{ns:true});box(7.4,.3,2.7,0xf4f4f4,0,1.1,0,g,{ns:true});box(.3,.3,2.7,0xffd23f,-3.4,2.5,0,g,{ns:true});for(const wx of[-2.4,2.4,3.5])for(const wz of[-1.3,1.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,.4,16),new THREE.MeshLambertMaterial({color:0x15151a}));w.rotation.x=Math.PI/2;w.position.set(wx,.65,wz);g.add(w)}if(ladder)for(let i=0;i<10;i++){box(.08,.08,.5,0xcccccc,-3.2+i*.6,2.6,.7,g,{ns:true})}const sir=glow(.8,.3,.8,0xff3a3a,2.8,3.4,0,g);return {g,sir}};
    const T1=truck(-7,-5,0xcc2a2a,true),T2=truck(5,-6,0xcc2a2a,false);
    for(let i=0;i<10;i++){B(1,2.4,.8,0x3a3e4a,-14+i*1.4,1.2,-9.4);glow(.3,.06,.04,0xffd23f,-14+i*1.4,2.2,-8.98,root);for(let k=0;k<2;k++)B(.7,.5,.1,0xe8a838,-14+i*1.4,1.9-k*.7,-8.96,{ns:true})}
    B(.3,8,.3,0xcccccc,13,4,-6,{ns:true});B(2,.4,2,0x6a6e78,13,.2,-6);
    const hose=[];for(let i=0;i<5;i++){B(.5,.5,2.4,0xe8a838,-4+i*.9,.3,1.5,{ns:true});}
    const FF={top:0xe8a838,bottom:0x3a3e4a,jacket:0xe8a838,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:0xcc2a2a};
    [[-3,.4,0],[0,-1.4,.4],[4,.2,-.3],[8,1.8,Math.PI]].forEach(([x,z,yaw],i)=>addNpc(o,x,z,Math.PI+yaw,{job:'소방관',pose:i===0?'stir':i===1?'carry':'idle',age:28+i*4,male:i!==2,outfit:FF}));
    const lamps=[0,1,2].map(i=>glow(2,.3,.6,0xfff4d0,-9+i*9,8.6,0,root));
    o.tick=T=>{T1.sir.visible=T2.sir.visible=Math.sin(T*6)>0;lamps.forEach((m,i)=>setC(m,Math.sin(T*1.2+i)>-.9?0xfff4d0:0xc8b890))};
  })();
  /* ===== 🦷 치과: 진료 의자 · 무영등 · X-ray 모니터 · 의사와 위생사 ===== */
  (function(){
    const {root,B,o}=homeScene('dental_clinic',14,10,4,0xdfe8ee,0xf4f8fa,0xcfd8de,'tile',null,{stand:{x:1.4,y:0,z:1.2,yaw:Math.PI},sit:{x:1.4,y:0,z:1.2,yaw:Math.PI}},{pos:[5.4,3.4,6.6],look:[0,1.3,-1.4]},{hemi:1.05,sun:.4},0xdfe8f2);
    B(1.4,.4,2.6,0x6aa8c8,-1,.5,-1.4);B(1.2,1.4,.5,0x6aa8c8,-1,1.3,-2.5);B(.9,.3,1.2,0x6aa8c8,-1,.75,-.1,{ns:true});
    B(.12,2.2,.12,0xcccccc,-2.6,2.2,-.6,{ns:true});B(.12,.12,2,0xcccccc,-1.6,3.3,-.6,{ns:true});B(1.4,.3,1,0xffffff,-.6,3.1,-.6,{ns:true});glow(1.2,.1,.8,0xfffff0,-.6,2.92,-.6,root);
    B(1.6,.1,.9,0xe8f0f4,2.4,1.2,-2.2);B(1.6,1.2,.9,0xcfd8de,2.4,.6,-2.2);for(let i=0;i<6;i++)B(.12,.5,.06,0xcccccc,1.8+i*.2,1.55,-2.2,{ns:true});
    B(2.2,1.6,.1,0x20242c,3.2,2.6,-4.6,{ns:true});canvasPlane(2,1.4,200,140,(c,w,h)=>{c.fillStyle='#02060a';c.fillRect(0,0,w,h);c.fillStyle='#cfe8f4';for(let i=0;i<10;i++)c.fillRect(30+i*16,40+(i%3)*6,12,50);c.fillStyle='#7bdcff';c.font="13px monospace";c.fillText('PANORAMIC X-RAY',10,126)},root,3.2,2.6,-4.53);
    B(8,3.2,.1,0x9fd3f2,-2,2,-4.7,{ns:true});
    addNpc(o,-.4,-.9,Math.PI*1.1,{job:'치과의사',pose:'stir',age:38,male:true,outfit:{...WHITE,cap:0x6aa8c8}});addNpc(o,-1.9,-1.5,Math.PI*.7,{pose:'idle',age:28,male:false,outfit:{...WHITE,top:0x8ad0e8,jacket:0x8ad0e8}});
    const L=new THREE.PointLight(0xffffff,.8,10);L.position.set(-.6,2.8,-.6);root.add(L);
    o.tick=T=>{L.intensity=.8+Math.sin(T*.8)*.04};
  })();
  /* ===== 🌿 한의원: 약재 서랍장 · 침구 베드 · 약탕기와 김 · 족자 ===== */
  (function(){
    const {root,B,o}=homeScene('hanbang_clinic',15,10,4.2,0x8a6a42,0xe8dcc0,0x6a4a2a,'wood',null,{stand:{x:1.2,y:0,z:1.4,yaw:Math.PI},sit:{x:1.2,y:0,z:1.4,yaw:Math.PI}},{pos:[5.6,3.6,6.8],look:[0,1.4,-1.6]},{hemi:.85,sun:.35},0x2a2014);
    B(10,3.6,.8,0x5a3a22,-1,1.8,-4.4);for(let r=0;r<6;r++)for(let c=0;c<14;c++){B(.62,.46,.1,[0x8a5a32,0x7a4a28][(r+c)%2],-5.6+c*.72,.5+r*.58,-3.94,{ns:true});B(.1,.1,.04,0xe8c870,-5.6+c*.72,.5+r*.58,-3.86,{ns:true})}
    B(1.8,.5,2.6,0xd8c8a8,-1.4,.7,-.4);B(1.8,.14,2.6,0xf4efe4,-1.4,1,-.4,{ns:true});B(1.8,.4,.5,0xe8e0cc,-1.4,1.2,-1.6,{ns:true});
    const pot=meshIn(root,cylOf(.6,.5,.7,16),0x3a2a1a,3.4,.5,-1.8,true);B(.9,.9,.9,0x5a3a22,3.4,.45,-1.8,{ns:true});const st=steam(root,3.4,.95,-1.8,5,0xe8e8e8,1.4,1,.45);
    B(1.6,.14,.8,0x5a3a22,-5,1,2);B(.1,.9,.1,0x5a3a22,-5.6,.5,2.3,{ns:true});B(.1,.9,.1,0x5a3a22,-4.4,.5,2.3,{ns:true});
    canvasPlane(1.1,2.2,110,220,(c,w,h)=>{c.fillStyle='#f4ecd4';c.fillRect(0,0,w,h);c.strokeStyle='#5a3a1a';c.lineWidth=4;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#3a2412';c.font="bold 60px serif";c.textAlign='center';c.fillText('醫',w/2,90);c.fillText('心',w/2,170)},root,5.8,2.2,-3.9);
    for(let i=0;i<4;i++)meshIn(root,cylOf(.3,.3,.5,10),[0xc8a050,0x6a4a2a,0x3a6a3a,0x8a2a2a][i],-5+i*.5,1.3,2,false);
    addNpc(o,-1.4,.9,Math.PI*.9,{job:'한의사',pose:'stir',age:48,male:true,outfit:{top:0xf4f0e8,bottom:0x4a5a4a,jacket:0xf4f0e8,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});addNpc(o,-1.4,-.4,Math.PI*1.1,{pose:'sleep',y:1.0,age:52,male:false,outfit:CL(0xc8b080)});
    o.tick=T=>st(T);
  })();
})();
