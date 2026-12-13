/* ===== 교도소 2: 독서실(공부) · 작업장 · 탈옥 시도(한밤 운동장) ===== */
/* ---- 수감자의 공부: 책상 · 스탠드 · 책더미 · 책을 든 모습 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=8,D=7,H=3.6;
  roomShell(root,W,D,H,0x6a6a72,0xa8a8ae,0x4a4a52,'concrete');
  B(.14,1.4,1.6,0x2a2a30,-W/2+.07,2.3,-.4,{ns:true});for(let i=0;i<5;i++)B(.06,1.5,.05,0x555,-W/2+.15,2.3,-1+i*.4,{ns:true});   // 철창 창문
  glow(.05,1.2,1.4,0xbfd8ff,-W/2+.05,2.3,-.4,root);
  // 책상 · 의자 · 스탠드 · 책
  B(2.6,.12,1.2,0x9a7a52,1,1.0,-1.2);B(.12,1,.12,0x6a4a2a,-.2,.5,-1.6,{ns:true});B(.12,1,.12,0x6a4a2a,2.2,.5,-1.6,{ns:true});B(.12,1,.12,0x6a4a2a,-.2,.5,-.8,{ns:true});B(.12,1,.12,0x6a4a2a,2.2,.5,-.8,{ns:true});
  for(let i=0;i<5;i++)B(.9,.14,.65,[0x2a5fa8,0xa83a3a,0x3a8a5a,0xc8a03a,0x6a4a9a][i],2.1,1.14+i*.14,-1.5+(i%2)*.1,{ns:true});
  B(1,.05,.7,0xf6f0dc,.7,1.08,-1.1,{ns:true});B(.04,.03,.7,0x555,.7,1.1,-1.1,{ns:true});   // 펼친 책
  B(.1,.7,.1,0x3a3a42,1.5,1.4,-1.5,{ns:true});B(.6,.12,.3,0x3a3a42,1.5,1.8,-1.4,{ns:true});glow(.5,.06,.25,0xfff2b0,1.5,1.72,-1.4,root);
  // 2층 침대와 선반
  B(2.2,.2,1,0x6a6a72,-1.8,.7,-2.4);B(2.2,.2,1,0x6a6a72,-1.8,1.7,-2.4);B(2.2,.12,.9,0xc8c0a8,-1.8,.86,-2.4,{ns:true});
  B(2.4,.1,.5,0x8a7a62,0,2.6,-3.4,{ns:true});for(let i=0;i<5;i++)B(.3,.6,.4,[0x2a5fa8,0xa83a3a,0x3a8a5a,0xc8a03a,0x6a4a9a][i],-.8+i*.45,2.95,-3.4,{ns:true});
  canvasPlane(1.6,1,160,100,(c,w,h)=>{c.fillStyle='#e8e0c8';c.fillRect(0,0,w,h);c.fillStyle='#2a3a6a';c.font="bold 22px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('검정고시',w/2,32);c.font="16px 'Malgun Gothic',sans-serif";c.fillStyle='#444';c.fillText('D-90  합격하자',w/2,62);c.fillText('하루 3시간',w/2,84)},root,2.4,2.8,-D/2+.08);
  const o=regScene('prison_study',{root,cx,spots:{sit:{x:1,y:0,z:-.15,yaw:Math.PI,h:.54},stand:{x:0,y:0,z:1.6,yaw:.5}},cam:{pos:[8.6,4.4,2.4],look:[.9,1.1,-.9]},env:{hemi:.42,sun:.12},bg:0x2a2a32});
  const l=new THREE.PointLight(0xfff0c8,.55,14);l.position.set(1.3,2.8,-1);root.add(l);
})();
/* ---- 교도소 작업장 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=10,H=4.6;
  roomShell(root,W,D,H,0x7a7a82,0xb4b4ba,0x4a4a52,'concrete');
  for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4+c*4,z=-1.6+r*3.4;
    B(3,.12,1.4,0xb8a07a,x,1.0,z);for(const dx of[-1.3,1.3])for(const dz of[-.55,.55])B(.12,1,.12,0x6a4a2a,x+dx,.5,z+dz,{ns:true});
    for(let k=0;k<4;k++)B(.5,.3,.4,[0x4a7acc,0xe0b04a,0xcc4a4a][(r+c+k)%3],x-.9+k*.6,1.22,z,{ns:true});
    B(.9,.1,.9,0x6a6a72,x,.55,z+1.2);B(.5,.55,.1,0x6a6a72,x,.9,z+1.6)}
  B(3,1.6,1,0x5a5a62,-5,.8,-D/2+1);B(2.4,2.4,.3,0xe0b04a,4.5,2.4,-D/2+.15);
  canvasPlane(2.2,.7,220,70,(c,w,h)=>{c.fillStyle='#e0b04a';c.fillRect(0,0,w,h);c.fillStyle='#3a2a1a';c.font="bold 30px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('작  업  장',w/2,h/2)},root,4.5,2.4,-D/2+.34);
  const o=regScene('prison_work',{root,cx,spots:{sit:{x:-4,y:0,z:-.1,yaw:Math.PI,h:.54},stand:{x:0,y:0,z:4,yaw:Math.PI}},cam:{pos:[13.5,9.4,10.6],look:[0,1.1,-.6]},env:{hemi:.55,sun:.2},bg:0x2a2a32});
  const l=new THREE.PointLight(0xfff4e0,.7,28);l.position.set(0,4,0);root.add(l);
  addNpc(o,0,-.1,Math.PI,{pose:'game',y:0,outfit:PRISONER_OUT,male:true,age:42});addNpc(o,4,-.1,Math.PI,{pose:'game',y:0,outfit:PRISONER_OUT,male:true,age:29});addNpc(o,-4,3.3,Math.PI,{pose:'game',y:0,outfit:PRISONER_OUT,male:true,age:35});addNpc(o,0,3.3,Math.PI,{pose:'game',y:0,outfit:PRISONER_OUT,male:true,age:51});
  addNpc(o,5.4,4.8,Math.PI,{pose:'idle',outfit:POLICE_OUT,male:true,age:40});
})();
/* ---- 탈옥 시도: 한밤의 운동장 — 서치라이트, 경보, 뒤쫓는 교도관 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,46,0x5a5a66,0,'concrete');
  for(const z of[-14,14])B(36,5,.6,0x6a6a66,0,2.5,z);for(const x of[-18,18])B(.6,5,28,0x6a6a66,x,2.5,0);
  for(let i=0;i<36;i++)B(.06,.9,.06,0x777,-18+i,5.4,-14,{ns:true});B(36,.06,.06,0x777,0,5.8,-14,{ns:true});
  // 이중 철조망 울타리 (탈출 구간)
  for(let i=0;i<22;i++){B(.1,4.4,.1,0x888,-11+i,2.2,-9.2,{ns:true})}B(22,.08,.08,0x888,0,4.4,-9.2,{ns:true});B(22,.08,.08,0x888,0,2.2,-9.2,{ns:true});
  for(let i=0;i<70;i++)B(.04,4.2,.04,0x666,-11+i*.32,2.2,-9.15,{ns:true});
  B(3,4,3,0x5a5a60,17,2,-12);B(3.6,.6,3.6,0x4a4a52,17,4.3,-12);B(3.2,1.2,3.2,0x3a4a5a,17,5.2,-12);glow(2,.5,.1,0xfff2b0,17,5.2,-10.4,root);
  B(18,6,6,0x5a5a60,-4,3,-18);
  // 서치라이트 (회전하는 빛기둥)
  const sw=new THREE.Group();sw.position.set(17,5.2,-12);root.add(sw);
  const cg=new THREE.ConeGeometry(2.2,12,20,1,true);cg.translate(0,-6,0);
  const cone=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide}));cone.rotation.z=Math.PI/2.3;sw.add(cone);
  const spot=new THREE.PointLight(0xfff2c0,1.4,22);spot.position.set(-8,1.2,0);sw.add(spot);
  // 경보등
  const alarm=new THREE.PointLight(0xff2a2a,0,40);alarm.position.set(0,5.4,-8);root.add(alarm);
  const alarmBox=glow(.6,.4,.6,0xff2a2a,-16,5,-8,root);
  const path=[[-9,4.2],[9,4.2],[9,-7.2],[-9,-7.2]];
  const o=regScene('prison_escape',{root,cx,big:true,spots:{stand:{x:0,y:0,z:6,yaw:.4}},cam:{pos:[12,10,10],look:[0,1,-3]},env:{hemi:.55,sun:.12},bg:0x10162c,path});
  const g1=addNpc(o,0,0,0,{path:[[-9,4.2],[9,4.2],[9,-7.2],[-9,-7.2]],sp:1.4,d:-6,outfit:POLICE_OUT,male:true,age:38});
  addNpc(o,0,0,0,{path:[[-9,4.2],[9,4.2],[9,-7.2],[-9,-7.2]],sp:1.4,d:-10,outfit:POLICE_OUT,male:true,age:44});
  addNpc(o,15,-9,0,{pose:'idle',y:0,outfit:POLICE_OUT,male:true,age:40});
  o.tick=(T)=>{sw.rotation.y=Math.sin(T*.5)*1.2-1.3;const f=Math.sin(T*9)>0;alarm.intensity=f?2.2:0;setC(alarmBox,f?0xff2a2a:0x551111)};
})();
