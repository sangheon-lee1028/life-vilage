/* ===== 데이트 장면 다시 만들기: 🎨 미술관 · 🌃 야경 전망대 =====
 * 미술관: 다섯 점의 그림 앞에 번갈아 서서 고개를 갸웃하며 감상하고, 다음 그림으로 걸어간다 (로프·조각 작품·관람객·경비원).
 * 전망대: 유리 벽 너머 겹겹의 도시 불빛과 강·다리·탑, 망원경, 나란히 서서 야경을 바라본다. */
(function(){   // 🎨 미술관
  const W=18,D=9;
  const {root,cx,B,o}=homeScene('date_gallery2',W,D,4.8,0xd8d2c6,0xf4f1ea,0xb8b0a0,'tile',null,{stand:{x:-7.2,y:0,z:-2.3,yaw:Math.PI},sit:{x:-7.2,y:0,z:-2.3,yaw:Math.PI}},{pos:[0,4.2,11],look:[0,1.9,-2.6]},{hemi:.95,sun:.5},0xece8e0);
  const art=[
   (c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4a860');g.addColorStop(.55,'#f08a6a');g.addColorStop(1,'#5a6aa8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe9a8';c.beginPath();c.arc(w*.6,h*.48,22,0,7);c.fill();c.fillStyle='#2a3a6a';c.fillRect(0,h*.62,w,h*.38);c.fillStyle='rgba(255,233,168,.5)';for(let i=0;i<6;i++)c.fillRect(w*.6-18+i*2,h*.64+i*10,36-i*5,3)},   // 노을 바다
   (c,w,h)=>{c.fillStyle='#d8c8a8';c.fillRect(0,0,w,h);c.fillStyle='#6a4a3a';c.beginPath();c.ellipse(w/2,h*.92,60,50,0,0,7);c.fill();c.fillStyle='#e8c8a0';c.beginPath();c.ellipse(w/2,h*.45,34,42,0,0,7);c.fill();c.fillStyle='#3a2a20';c.beginPath();c.ellipse(w/2,h*.3,38,26,0,Math.PI,0);c.fill();c.fillStyle='#222';c.fillRect(w/2-18,h*.45,10,4);c.fillRect(w/2+8,h*.45,10,4)},   // 초상화
   (c,w,h)=>{c.fillStyle='#14204a';c.fillRect(0,0,w,h);for(let k=0;k<5;k++){c.strokeStyle=['#5a8ad8','#9ac8ff','#f4e070','#3a5ab0','#7aa8e8'][k];c.lineWidth=4;c.beginPath();for(let x=0;x<=w;x+=6){const y=h*(.25+k*.12)+Math.sin(x*.05+k*1.3)*14;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.fillStyle='#f4e070';c.beginPath();c.arc(w*.78,h*.2,15,0,7);c.fill()},   // 별이 빛나는 밤
   (c,w,h)=>{c.fillStyle='#f4eee0';c.fillRect(0,0,w,h);[['#d8483a',20,20,70,70],['#2a58a8',110,30,60,80],['#f0c030',60,90,80,40],['#222',150,100,30,30]].forEach(([f,x,y,ww,hh])=>{c.fillStyle=f;c.fillRect(x,y,ww,hh)});c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.moveTo(0,88);c.lineTo(w,88);c.moveTo(100,0);c.lineTo(100,h);c.stroke()},   // 추상화
   (c,w,h)=>{c.fillStyle='#e8d8b8';c.fillRect(0,0,w,h);c.fillStyle='#a8602a';c.fillRect(0,h*.72,w,h*.28);c.fillStyle='#3a8a7a';c.beginPath();c.ellipse(w/2,h*.55,26,34,0,0,7);c.fill();c.fillStyle='#c83a3a';c.beginPath();c.arc(w/2-40,h*.7,13,0,7);c.fill();c.fillStyle='#e8a030';c.beginPath();c.arc(w/2+40,h*.72,12,0,7);c.fill();c.strokeStyle='#3a6a2a';c.lineWidth=4;c.beginPath();c.moveTo(w/2,h*.3);c.quadraticCurveTo(w/2-30,h*.1,w/2-46,h*.18);c.moveTo(w/2,h*.3);c.quadraticCurveTo(w/2+30,h*.1,w/2+46,h*.2);c.stroke()}   // 정물
  ];
  const names=['노을 바다','초상','별이 빛나는 밤','구성 No.7','정물'];
  const px=[-7.2,-3.6,0,3.6,7.2];
  px.forEach((x,i)=>{
    B(2.7,2.1,.12,0xc8a050,x,2.5,-D/2+.1);B(2.4,1.8,.06,0x2a2018,x,2.5,-D/2+.16,{ns:true});
    canvasPlane(2.3,1.7,230,170,art[i],root,x,2.5,-D/2+.2);
    B(.8,.22,.04,0xf4f0e0,x,1.3,-D/2+.12,{ns:true});
    glow(1.6,.06,.3,0xfff0cc,x,3.7,-D/2+.55,root);
  });
  canvasPlane(5,.6,500,60,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);c.fillStyle='#f4e8c0';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('빛과 색 · 특별전',w/2,h/2)},root,0,4.3,-D/2+.1);
  /* 관람 로프 */
  for(let i=0;i<6;i++)B(.08,.9,.08,0xc8a050,-9+i*3.6,.45,-3.4,{ns:true});B(18,.04,.04,0xaa2a3a,0,.85,-3.4,{ns:true});
  /* 조각 작품 (유리 진열장) */
  for(const [x,z,c] of[[-5.4,.8,0xe0b04a],[5.4,.6,0x9ac8e8]]){B(1.1,1.1,1.1,0xf4f0ea,x,.55,z);const gl=new THREE.Mesh(geo(1,1.2,1),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.22}));gl.position.set(x,1.7,z);root.add(gl);B(.5,.9,.4,c,x,1.55,z,{ns:true}).rotation.y=.5;meshIn(root,sphOf(.28),c,x,2.2,z)}
  B(2.4,.45,.8,0x4a3a2a,-1.6,.23,1.2);B(2.4,.45,.8,0x4a3a2a,1.6,.23,1.2);   // 벤치
  const l1=new THREE.PointLight(0xfff4e0,.9,40);l1.position.set(0,4.2,0);root.add(l1);
  /* 관람객과 경비원 */
  const OUT=(t,b)=>({top:t,bottom:b||0x3a3a46,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  addNpc(o,-1.4,-1.6,Math.PI,{pose:'gaze',age:34,male:false,outfit:OUT(0xe8a0b8)});addNpc(o,5.8,-1.6,Math.PI,{pose:'gaze',age:62,male:true,outfit:OUT(0x5a6a8a)});
  addNpc(o,-1.6,.9,0,{pose:'sit',age:28,male:true,outfit:OUT(0x4a8acc),y:.5});   // 벤치에 앉은 사람 (의자 높이)
  addNpc(o,8.2,-2.8,-Math.PI/2,{pose:'idle',age:45,male:true,outfit:{top:0x1a2a4a,bottom:0x1a2a4a,jacket:0x1a2a4a,tie:null,skirt:false,ribbon:null,shoe:0x111,cap:0x1a2a4a}});
  addNpc(o,0,0,0,{path:[[-8,1.9],[8,1.9],[8,2.6],[-8,2.6]],sp:.55,d:6,age:40,male:false,outfit:OUT(0x8a6aaa)});
  /* 우리 둘: 한 점 앞에서 오래 감상하고 다음 그림으로 걸어간다 */
  o.couple={side:1.2,back:0};
  const seq=[0,1,2,3,4,3,2,1],SEG=7.6,ST=5.4,TW=SEG-ST,Z=-2.3;
  const ease=u=>u*u*(3-2*u),ang=(a,b,k)=>{const d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k};
  o.tick=(T,pose,me)=>{
    if(pose!=='gaze'||!me)return;
    const i=Math.floor(T/SEG)%seq.length,t=T%SEG,x0=px[seq[i]],x1=px[seq[(i+1)%seq.length]];
    let x=x0,yaw=Math.PI,walking=false;
    if(t>ST){walking=true;const u=(t-ST)/TW,dir=x1>x0?1:-1,wy=dir>0?Math.PI/2:-Math.PI/2;x=x0+(x1-x0)*ease(u);yaw=u<.2?ang(Math.PI,wy,u/.2):u>.8?ang(wy,Math.PI,(u-.8)/.2):wy}
    placePerson(me,cx+x,0,Z,yaw);
    if(walking){poseTick(me,'walk',T);buddies.forEach(b=>{if(b.p.g.visible)poseTick(b.p,'walk',T+b.off)})}
  };
})();
(function(){   // 🌃 야경 전망대
  const W=18,D=10;
  const {root,cx}=newRoot(),B=Bx(root);
  B(W,.2,D,0x24243a,0,-.1,0);B(.3,4.8,D,0x15152a,-W/2,2.4,0);B(.3,4.8,D,0x15152a,W/2,2.4,0);B(W,.3,.3,0x15152a,0,4.6,-D/2+.8,{ns:true});   // 바닥과 옆벽 (뒷벽은 유리창이라 없음)
  const o=regScene('date_tower2',{root,cx,spots:{stand:{x:-.6,y:0,z:-2.9,yaw:Math.PI},sit:{x:-.6,y:0,z:-2.9,yaw:Math.PI}},cam:{pos:[.8,2.6,9],look:[0,3.6,-8]},env:{hemi:.55,sun:.18},bg:0x070916});
  const gl=new THREE.MeshLambertMaterial({color:0x6a8aff,transparent:true,opacity:.14});const gw=new THREE.Mesh(geo(W-.4,3.6,.08),gl);gw.position.set(0,2.4,-D/2+.8);root.add(gw);
  for(let i=-4;i<=4;i++)B(.1,3.6,.1,0x2a2a3c,i*2.2,2.4,-D/2+.8,{ns:true});B(W-.4,.12,.12,0x2a2a3c,0,.62,-D/2+.8,{ns:true});B(W-.4,.12,.12,0x2a2a3c,0,4.2,-D/2+.8,{ns:true});
  B(W-.4,.12,.14,0x8a8aa0,0,1.25,-D/2+1.4,{ns:true});for(let i=-4;i<=4;i++)B(.06,.62,.06,0x8a8aa0,i*2.2,.95,-D/2+1.4,{ns:true});   // 난간
  /* 도시: 먼 층은 한 장의 스카이라인, 가까운 층은 창문이 켜진 건물 */
  const sky=(wd,ht,seed,dim)=>(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);let x=0,s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280};while(x<w){const bw=18+r()*40,bh=30+r()*(h-50);c.fillStyle=dim;c.fillRect(x,h-bh,bw,bh);for(let yy=h-bh+6;yy<h-4;yy+=9)for(let xx=x+4;xx<x+bw-4;xx+=8)if(r()<.45){c.fillStyle=['#ffe08a','#fff6d0','#8ad8ff','#ffb870'][Math.floor(r()*4)];c.fillRect(xx,yy,3,4)}x+=bw+2+r()*6}};
  canvasPlane(120,22,1200,220,sky(120,22,7,'#0f1224'),root,0,8,-46);canvasPlane(90,16,900,160,sky(90,16,19,'#14183a'),root,-6,5.6,-30);
  const cars=[];
  for(let i=0;i<16;i++){const w=rand(1.6,3.4),h=rand(3,9),x=-24+i*3+rand(-.6,.6);B(w,h,2,i%3?0x14183a:0x1a1e44,x,h/2-1,-16,{ns:true});for(let k=0;k<Math.min(10,h*1.4);k++)if(Math.random()<.55)glow(.2,.22,.04,[0xffe08a,0xfff6d0,0x8ad8ff][k%3],x+rand(-w/2+.3,w/2-.3),k*.62-.4,-14.96,root)}
  /* 강과 다리, 지나가는 차의 불빛 */
  B(80,.1,16,0x0c1430,0,-1.1,-9,{ns:true});B(40,.3,1.6,0x2a2e48,0,.3,-9,{ns:true});for(let i=0;i<14;i++){B(.14,1.4,.14,0x3a3e58,-18+i*2.8,.9,-9.7,{ns:true});glow(.22,.14,.22,0xffe0a0,-18+i*2.8,1.7,-9.7,root)}
  for(let i=0;i<10;i++){const m=glow(.3,.16,.16,i%2?0xfff0c0:0xff4a4a,0,.7,i%2?-8.6:-9.4,root);cars.push(m)}
  /* 랜드마크 탑 */
  B(1.6,7,1.6,0x2a2e50,12,3.5-1,-24,{ns:true});B(.6,5,.6,0x3a3e60,12,9,-24,{ns:true});B(2.4,.8,2.4,0x4a4e70,12,6.6,-24,{ns:true});const beacon=glow(.4,.4,.4,0xff3a3a,12,11.8,-24,root);
  const moon=meshIn(root,sphOf(1.1),0xfff2c8,-9,10.5,-40,false);
  const st=[];for(let i=0;i<70;i++)st.push(glow(.1,.1,.04,0xffffff,rand(-30,30),rand(6,14),-44,root));
  /* 실내: 망원경, 벤치, 작은 카페 테이블 */
  B(.12,1.4,.12,0x555a66,-5,.7,-3.6,{ns:true});B(.5,.4,.9,0x3a3e50,-5,1.5,-3.8,{ns:true}).rotation.x=-.25;B(.3,.3,.3,0xffd070,-5,1.15,-3.3,{ns:true});
  B(2.4,.45,.8,0x3a3a4a,5.6,.23,-2.6);B(.1,.5,.8,0x3a3a4a,6.8,.5,-2.6);
  B(1,.1,1,0x4a3a5a,6.2,1.0,0);B(.1,.9,.1,0x555,6.2,.5,0,{ns:true});B(.3,.2,.3,0xf4f0e8,6,1.15,0,{ns:true});B(.3,.2,.3,0xf4f0e8,6.4,1.15,0,{ns:true});glow(.1,.1,.1,0xffd890,6.2,1.15,.2,root);
  for(const x of[-7,7])glow(.4,.1,.4,0xfff0d0,x,4.6,-1,root);
  const l=new THREE.PointLight(0xffd8a0,.7,18);l.position.set(0,3.6,1);root.add(l);const lb=new THREE.PointLight(0x7a8aff,.5,22);lb.position.set(0,3,-6);root.add(lb);
  o.couple={side:1.3,back:0};
  const OUT=(t)=>({top:t,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  addNpc(o,4.8,-2.9,Math.PI,{pose:'gaze',age:27,male:true,outfit:OUT(0x3a5a8a)});addNpc(o,5.9,-2.9,Math.PI,{pose:'gaze',age:26,male:false,outfit:OUT(0xe8a0b8)});addNpc(o,-5.4,-2.8,Math.PI,{pose:'gaze',age:31,male:false,outfit:OUT(0x8a6aaa)});
  o.tick=T=>{
    st.forEach((m,i)=>setC(m,Math.sin(T*2+i)>0?0xffffff:0x8a9ac8));
    setC(beacon,Math.sin(T*3)>0?0xff3a3a:0x4a1a1a);
    cars.forEach((m,i)=>{const dir=i%2?1:-1;m.position.x=((T*(3+i*.4)*dir+i*7)%44+44)%44-22})};
})();
