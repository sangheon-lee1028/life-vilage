/* ===== 기타 장소: 지하철 · 타로 · 헌혈 · 드라이브 · 카지노(가상) · 개표 방송 ===== */
/* ---- 지하철 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=6,H=3.6;
  roomShell(root,W,D,H,0x8a8a92,0xdadce4,0x6a6a72,'tile');
  B(W-.4,.5,.8,0x3a6fb0,0,.35,-D/2+.8);B(W-.4,.5,.8,0x3a6fb0,0,.35,D/2-.8);B(W-.4,.8,.15,0x3a6fb0,0,.85,-D/2+.45,{ns:true});
  const win=[];for(let i=0;i<5;i++){const m=glow(2.2,1.3,.05,0x6ab0e8,-6.4+i*3.2,2,-D/2+.06,root);win.push(m)}
  for(let i=0;i<8;i++){B(.04,.9,.04,0x999,-7+i*2,2.8,0,{ns:true});B(.4,.5,.1,0xffe08a,-7+i*2,2.3,0,{ns:true})}B(W-.4,.05,.05,0x999,0,3.2,0,{ns:true});
  const o=regScene('subway',{root,cx,spots:{sit:{x:1,y:0,z:-1.9,yaw:0,h:.7},stand:{x:0,y:0,z:0,yaw:Math.PI}},cam:{pos:[2,3.6,6.8],look:[0,1.3,-1.4]},env:{hemi:.85,sun:.4},bg:0xaab4c0});
  const l=new THREE.PointLight(0xfff8f0,.7,22);l.position.set(0,3,0);root.add(l);
  for(const [x,z,m] of[[-5,-1.9,true],[-2.6,-1.9,false],[5,-1.9,false],[-4,1.9,true],[3,1.9,false]])addNpc(o,x,z,z<0?0:Math.PI,{pose:'sit',y:.2,male:m,age:Math.round(rand(18,60))});
  o.tick=(T)=>{win.forEach((m,i)=>{setC(m,Math.floor(T*2+i)%3===0?0x9ad06a:0x6ab0e8)})};
})();
/* ---- 타로 점집 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=8,D=7,H=3.8;
  roomShell(root,W,D,H,0x3a2a4a,0x5a3a6a,0x2a1a3a,'wood');
  B(2.4,.12,1.6,0x6a2a4a,0,1,-1);B(2.6,.04,1.8,0xcaa75a,0,1.08,-1,{ns:true});
  meshIn(root,sphOf(.35),0x9ad0ff,.3,1.5,-1);glow(.6,.1,.6,0x2a2a5a,.3,1.16,-1,root);
  for(let i=0;i<5;i++)B(.3,.02,.45,[0xf6e6c0,0xe0c890][i%2],-.9+i*.34,1.1,-1.2+(i%2)*.1,{ns:true});
  for(let i=0;i<8;i++)glow(.12,.12,.12,[0xffd23f,0xff8fb8,0x9ad0ff][i%3],-3.4+i*.95,3.2,-D/2+.3,root);
  canvasPlane(2,1.2,200,120,(c,w,h)=>{c.fillStyle='#1a1230';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 34px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('✦ 타로 ✦',w/2,52);c.font="20px 'Malgun Gothic',sans-serif";c.fillStyle='#ddd';c.fillText('오늘의 운세',w/2,92)},root,-2.6,2.4,-D/2+.08);
  const o=regScene('tarot',{root,cx,spots:{sit:{x:0,y:0,z:.4,yaw:Math.PI,h:.54},stand:{x:0,y:0,z:2,yaw:Math.PI}},cam:{pos:[5.5,4,4.2],look:[0,1.2,-1]},env:{hemi:.35,sun:.1},bg:0x1a1230});
  const l=new THREE.PointLight(0xb08aff,.9,12);l.position.set(.3,2,-1);root.add(l);
  addNpc(o,0,-2.4,0,{pose:'sit',male:false,age:50,y:0,outfit:{top:0x5a2a7a,jacket:0x3a1a5a,bottom:0x2a1a3a,tie:null,skirt:true,ribbon:null,shoe:0x222}});
  o.tick=(T)=>{l.intensity=.8+Math.sin(T*2)*.25};
})();
/* ---- 헌혈 버스 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=10,D=6,H=3.4;
  roomShell(root,W,D,H,0xdfe4ea,0xf6f8fa,0xcc3a4a,'tile');
  for(const x of[-2.5,.5,3.5]){B(2.2,.5,1.2,0xcc3a4a,x,.5,-1.4);B(2.2,.12,.5,0xcc3a4a,x,1.0,-1.9);B(.12,1.2,.12,0xaaa,x+1,.9,-1.0);B(.7,.5,.5,0xffffff,x-.4,1.1,-.9,{ns:true})}
  B(.4,.6,.4,0xcc2f3f,-4.2,1.2,1.6);canvasPlane(1.8,.6,200,66,(c,w,h)=>{c.fillStyle='#cc2f3f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('헌혈의 집',w/2,h/2)},root,0,2.9,-D/2+.08);
  const o=regScene('blooddrive',{root,cx,spots:{sit:{x:.5,y:0,z:-1.4,yaw:Math.PI,h:.72},stand:{x:0,y:0,z:1.4,yaw:Math.PI}},cam:{pos:[8.4,5.4,6.4],look:[.4,1,-1]},env:{hemi:.85,sun:.4},bg:0xe8f0f6});
  addNpc(o,3.5,-1.4,Math.PI,{pose:'sit',y:.18,age:33});addNpc(o,-1.4,.6,Math.PI,{pose:'idle',male:false,age:29,outfit:{top:0xf6f6f6,jacket:0xf6f6f6,bottom:0xcc3a4a,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
})();
/* ---- 드라이브 (새 차 · 운전) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,40,0x4a4a52,0,'asphalt');const stripes=[];for(let i=0;i<14;i++)stripes.push(B(2,.04,.3,0xf0f0e0,-14+i*2.2,.06,4,{ns:true}));
  for(const z of[-8,16])B(60,.2,1,0x8a8a92,0,.1,z);
  for(const [x,z] of[[-8,-9],[0,-9],[8,-9]])lampIn(root,x,z);
  const car=new THREE.Group();car.position.set(0,0,0);root.add(car);
  box(3.6,.7,1.7,0xd0302f,0,.55,0,car);for(const x of[-1,.6])for(const z of[-.72,.72])box(.1,.9,.1,0xd0302f,x,1.5,z,car,{ns:true});box(.1,.7,1.4,0xbfe2ff,.62,1.4,0,car,{ns:true});box(.1,.2,.4,0xfff2b0,1.8,.6,.5,car,{ns:true});box(.1,.2,.4,0xfff2b0,1.8,.6,-.5,car,{ns:true});
  for(const x of[-1.1,1.1])for(const z of[-.9,.9])box(.6,.6,.2,0x222,x,.3,z,car,{ns:true});
  const o=regScene('road',{root,cx,spots:{sit:{x:0,y:0,z:0,yaw:0,h:.95},stand:{x:-2.2,y:0,z:1.6,yaw:.6}},cam:{pos:[3.5,3.4,6.5],look:[0,1.1,0]},env:{hemi:.5,sun:.4},bg:0x7aa8d8});
  /* 길 건너 인도와 가게들, 버스 정류장, 세워 둔 차 */
  B(60,.16,4.4,0xb8b4ac,0,.08,-10.6,{ns:true});
  for(let i=0;i<11;i++){const x=-25+i*5,h=4+(i*7)%4,c=[0xc86a5a,0x5a7ab8,0xd8b05a,0x6a9a7a,0x9a7ab0][i%5];
    B(4.6,h,2,c,x,h/2,-13.8);B(3.4,1.5,.08,0xbfe2ff,x,1.1,-12.76,{ns:true});B(4,.3,.7,[0xd8444a,0x2a6ac8,0x2a8a5a][i%3],x,2.15,-12.5,{ns:true});
    for(let j=0;j<3;j++)B(.8,.8,.06,(i+j)%3?0xffe8a0:0x3a4a60,x-1.4+j*1.4,h-1,-12.76,{ns:true})}
  for(const x of[-7.4,-4.6])B(.1,2.4,.1,0x55585f,x,1.3,-9.6,{ns:true});B(3.2,.14,1.3,0x2a6ac8,-6,2.55,-9.8,{ns:true});B(2.6,.14,.5,0x8a6a42,-6,.6,-10.1,{ns:true});
  for(const x of[-12,-2.5,4,11])treeIn(root,x,-9.4,.8);
  const car2=(x,z,c)=>{B(3.2,.66,1.6,c,x,.62,z);B(1.8,.6,1.5,c,x-.2,1.25,z,{ns:true});B(1.5,.4,1.52,0xbfe2ff,x-.2,1.28,z,{ns:true});for(const dx of[-1,1])for(const dz of[-.82,.82])B(.58,.58,.2,0x222222,x+dx,.29,z+dz,{ns:true})};
  car2(-9,-6,0x3a6ab8);car2(8.4,-5.4,0xe8e8ec);
  B(.3,.7,.3,0xd8442a,-4.6,.35,-6.8,{ns:true});for(let i=0;i<5;i++)B(.3,.6,.3,0xe8842a,3.4+i*1.1,.3,-3.4,{ns:true});
  for(const [x,z,ya,m,c] of[[-6.6,-10.6,0,false,0xd87a8a],[-4.9,-10.4,.3,true,0x4a7ac8],[1.5,-10.8,Math.PI/2,true,0x5a8a6a],[6.5,-10.2,-Math.PI/2,false,0xe8a04a]])addNpc(o,x,z,ya,{pose:'idle',male:m,age:28,outfit:{top:c,bottom:0x2a2a32,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
  const hl=new THREE.PointLight(0xfff2c0,.8,14);hl.position.set(3,1,0);car.add(hl);
  o.tick=(T)=>{stripes.forEach((s,i)=>{s.position.x=-14+((i*2.2-T*9)%30+30)%30-0});car.position.y=Math.sin(T*14)*.01};
})();
/* ---- 가상의 도박장 (이야기 속 장면) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=9,H=4.2;
  roomShell(root,W,D,H,0x4a1a2a,0x2a1a3a,0x1a1020,'checker');
  const lights=[];for(let i=0;i<5;i++){const x=-5+i*2.5;B(1.4,2.2,1,0x2a2a3a,x,1.1,-D/2+1);const sc=glow(1,.8,.08,[0xff4f4f,0x4fff8f,0xffd23f,0x4fd8ff,0xff4fd8][i],x,1.7,-D/2+1.55,root);lights.push(sc);B(1,.1,.6,0x555,x,1,-D/2+1.9,{ns:true})}
  B(4,.2,2.4,0x1f6a3f,-2,1.0,2);B(4.2,.1,2.6,0x6a2a1a,-2,.95,2);for(let i=0;i<6;i++)B(.4,.06,.4,[0xcc2f3f,0xf6f6f6,0x2a2a2a][i%3],-3+i*.5,1.14,2,{ns:true});
  canvasPlane(3,.8,300,80,(c,w,h)=>{c.fillStyle='#1a1020';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 34px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('★ 가상의 오락실 ★',w/2,h/2)},root,3.5,3.4,-D/2+.08);
  const o=regScene('gamble',{root,cx,spots:{sit:{x:0,y:0,z:-D/2+2.5,yaw:Math.PI,h:.54},stand:{x:3,y:0,z:1.8,yaw:Math.PI}},cam:{pos:[8.5,6,7.5],look:[0,1.2,-1.2]},env:{hemi:.55,sun:.1},bg:0x14081c});
  const l=new THREE.PointLight(0xff8fd8,.8,16);l.position.set(0,3,0);root.add(l);
  o.tick=(T)=>{lights.forEach((m,i)=>setC(m,Math.floor(T*6+i)%2?[0xff4f4f,0x4fff8f,0xffd23f,0x4fd8ff,0xff4fd8][i]:0x333344))};
})();
/* ---- 개표 방송 (선거의 밤) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=10,H=5.4;
  roomShell(root,W,D,H,0x4a4a52,0x2a2e44,0x1a1c2a,'carpet');
  canvasPlane(9,3.4,540,200,(c,w,h)=>{c.fillStyle='#101a3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px Jua,'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('개표 현황  78.4%',24,44);c.fillStyle='#3a8aff';c.fillRect(24,70,280,34);c.fillStyle='#ff5a5a';c.fillRect(24,120,260,34);c.fillStyle='#fff';c.font='22px sans-serif';c.fillText('기호 1  48.7%',320,96);c.fillText('기호 2  46.2%',320,146)},root,0,3.4,-D/2+.1);
  for(let r=0;r<2;r++)for(let c=0;c<4;c++)B(1.6,.12,.9,0x6a5a4a,-4.5+c*3,.9,1.2+r*2.2);
  const o=regScene('electionnight',{root,cx,spots:{sit:{x:-1.5,y:0,z:2.2,yaw:Math.PI,h:.54},stand:{x:0,y:0,z:4,yaw:Math.PI}},cam:{pos:[8.5,5.8,9.2],look:[0,1.6,-.8]},env:{hemi:.5,sun:.2},bg:0x1a1c2a});
  const l=new THREE.PointLight(0x9ac0ff,.8,26);l.position.set(0,4,-2);root.add(l);
  for(const [x,z,p] of[[-4.5,2.4,'wave'],[1.5,2.4,'idle'],[4.5,4.4,'wave'],[-4.5,5,'idle']])addNpc(o,x,z,Math.PI,{pose:p,age:Math.round(rand(24,50))});
})();
