/* ===== 갑작스러운 병 11종: 각자 전혀 다른 장면 ===== */
const SCRUB=c=>({top:c,bottom:c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeeeeee});
const COATW=(b)=>({top:0xf6f6f6,bottom:b||0x4a5a7a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xdddddd});
const PJ=c=>({top:c,bottom:c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xdddddd});
const dots=(root,pts,c)=>pts.forEach(([x,y,z])=>{const m=new THREE.Mesh(geo(.06,.06,.02),new THREE.MeshBasicMaterial({color:c||0xd23a3a}));m.position.set(x,y,z);root.add(m)});
/* 1. 급성 맹장염 → 수술실 */
(function(){
  const {root,B,o}=homeScene('ill_appendix',9,8,4,0x6a9a8a,0xc8e0d8,0x4a7a6a,'concrete',null,{sit:{x:0,y:0,z:2,yaw:Math.PI},bed:{x:0,y:1.12,z:0},stand:{x:0,y:0,z:2,yaw:Math.PI}},{pos:[6,5.8,6],look:[0,1.1,0]},{hemi:.85,sun:.4},0x8ab0a0);
  B(1.3,.18,3.2,0xdfe6ea,0,.95,0);B(.5,.9,.5,0x9aa6ae,0,.45,0);B(1.8,.1,1.8,0x8a96a0,0,.05,0);
  B(.08,1.8,.08,0x999,-.3,3.1,0);B(1.8,.2,1.8,0xf0f0f0,-.3,3.9,0);glow(1.4,.1,1.4,0xffffee,-.3,3.7,0,root);
  const l=new THREE.PointLight(0xffffff,1.3,14);l.position.set(0,3.4,0);root.add(l);
  B(1.2,.9,.5,0xcfd8de,3.4,.45,-3.2);B(1.1,.7,.1,0x15151c,3.4,1.5,-3.2);const mon=glow(.9,.5,.04,0x3aff9a,3.4,1.5,-3.14,root);o.tick=T=>setC(mon,Math.sin(T*6)>.5?0xffffff:0x3aff9a);
  B(1.6,.1,.9,0xd0d8de,-3.2,1.1,-1.8);for(let i=0;i<5;i++)B(.06,.04,.5,0xc8c8d0,-3.5+i*.18,1.2,-1.8,{ns:true});
  addNpc(o,-1.4,.6,Math.PI/2,{pose:'idle',age:44,male:true,outfit:SCRUB(0x2f8f78)});addNpc(o,1.4,-.6,-Math.PI/2,{pose:'idle',age:36,male:false,outfit:SCRUB(0x2f8f78)});
})();
/* 2. 수두 → 격리된 방 · 붉은 반점 · 마스크 쓴 엄마 */
(function(){
  const {root,B,o}=homeScene('ill_pox',9,8,3.8,0xe8c8c0,0xfff0ec,0xd8a8a0,'wood',null,{sit:{x:2,y:0,z:1.6,yaw:Math.PI},bed:{x:-1.8,y:.96,z:-1.2},stand:{x:2,y:0,z:1.6,yaw:Math.PI}},{pos:[6.8,5.2,6.4],look:[-.8,1.1,-.6]},{hemi:.8,sun:.45},0xf0d8d0);
  bedAt(B,-1.8,-1.8,2.2,4.2,0xe8a8a0,0xfff4f0);B(.8,.5,.6,0xf4f4f4,1.8,.25,-3.2);B(.28,.45,.28,0xf08aa0,1.6,.75,-3.2);B(.26,.3,.26,0xffd23f,2,.65,-3.2);   // 칼라민 로션·약
  B(.9,1.2,.1,0xffe0e0,0,2.2,-3.9);canvasPlane(.9,1.2,180,240,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d23a3a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('격리',w/2,110);c.font="26px 'Malgun Gothic',sans-serif";c.fillText('수두 · 7일',w/2,160)},root,0,2.2,-3.82);
  for(const [x,z] of[[-3,2.8],[3.6,-2]]){B(.7,.6,.7,0xb06a3a,x,.3,z);B(.9,1.1,.9,0x3f9a4a,x,1.15,z)}
  addNpc(o,3.4,1.2,-Math.PI/2.4,{pose:'wave',age:46,male:false,outfit:CASUAL(0xf0a8c0,0x6a5a6a)});
  B(.3,.12,.12,0xdfe8f0,3.4,1.7,1.2,{ns:true});   // 엄마 마스크
  const l=new THREE.PointLight(0xffe4d8,.7,18);l.position.set(0,3.2,0);root.add(l);
})();
/* 3. 독감 → 열 · 수액 · 이불 · 차 */
(function(){
  const {root,B,o}=homeScene('ill_flu',9,8,3.8,0xb8c4d0,0xdfe8f2,0x8a98ac,'wood',null,{sit:{x:2,y:0,z:1.6,yaw:Math.PI},bed:{x:-1.2,y:.96,z:-1},stand:{x:2,y:0,z:1.6,yaw:Math.PI}},{pos:[6.6,5,6.4],look:[-.6,1,-.6]},{hemi:.6,sun:.2},0x8a98aa);
  bedAt(B,-1.2,-1.6,2.2,4.2,0x4a6a9a,0x8aa8d8);
  B(.08,2.6,.08,0xcfcfcf,1,1.3,-1.6);B(.5,.08,.08,0xcfcfcf,1,2.6,-1.6);B(.3,.5,.18,0xe8f4ff,.85,2.3,-1.6,{ns:true});
  B(.7,.6,.6,0x8a5a2b,2.4,.3,-2.8);const th=glow(.12,.4,.06,0xff4a3a,2.4,.9,-2.6,root);o.tick=T=>setC(th,Math.sin(T*3)>0?0xff4a3a:0xff8a6a);
  B(.25,.2,.25,0xffffff,2.2,.7,-2.9,{ns:true});
  for(let i=0;i<4;i++)B(.22,.14,.22,0xffffff,-3.4+i*.3,.1+i*.12,2.4,{ns:true});   // 휴지 뭉치
  for(let i=0;i<5;i++)B(.04,.5,.04,0x7aa8e8,-2.8+i*.6,3.4,-3.9,{ns:true});
  const l=new THREE.PointLight(0xc8d8ff,.6,16);l.position.set(0,3.2,0);root.add(l);
})();
/* 4. 급성 장염 → 응급실 커튼 침상 · 수액 · 양동이 */
(function(){
  const {root,B,o}=homeScene('ill_gastro',10,8,3.8,0xc8d4cc,0xe8f0ec,0x8aa49a,'concrete',null,{sit:{x:2.6,y:0,z:1.6,yaw:Math.PI},bed:{x:-1.4,y:.96,z:-.6},stand:{x:2.6,y:0,z:1.6,yaw:Math.PI}},{pos:[7,5.4,6.8],look:[-1,1,-.8]},{hemi:.75,sun:.35},0xb8c8c0);
  bedAt(B,-1.4,-1.2,2.2,4,0x9aa6ae,0xeaf0f4);B(.5,.5,.5,0x4aa8e8,.9,.25,.4);B(.4,.1,.4,0x2a6a9a,.9,.55,.4,{ns:true});   // 양동이
  B(.08,2.6,.08,0xcfcfcf,.8,1.3,-1.8);B(.3,.5,.18,0xe8ffe8,.7,2.3,-1.8,{ns:true});
  for(let i=0;i<2;i++){B(.06,3,3.8,0x7ab88a,-4.7,1.6,-1.8+i*2.6,{ns:true})}B(4.4,.06,.06,0x888,-4.7,3.1,0,{ns:true});   // 초록 커튼
  B(.9,.8,.5,0xcfd8de,3.6,.4,-3.3);canvasPlane(.9,.5,180,100,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d23a3a';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('응급실',w/2,70)},root,0,3.1,-3.88);
  addNpc(o,-.2,1.2,Math.PI,{pose:'idle',age:30,male:false,outfit:SCRUB(0xe86a8a)});
  const l=new THREE.PointLight(0xf0fff8,.7,18);l.position.set(0,3.3,0);root.add(l);
})();
/* 5. 알레르기 → 구급차 안 */
(function(){
  const {root,B,o}=homeScene('ill_allergy',9,6,3.2,0xdadada,0xf4f4f4,0xcc3a3a,'concrete',null,{sit:{x:2.4,y:0,z:1.4,yaw:Math.PI},bed:{x:-.6,y:.9,z:-.4},stand:{x:2.4,y:0,z:1.4,yaw:Math.PI}},{pos:[6.4,4.2,5.4],look:[-.2,1.1,-.4]},{hemi:.8,sun:.3},0xc8c8cc);
  B(.1,.1,8.6,0xcc3a3a,0,.9,-2.9).visible=false;B(2,.3,4,0xdfe6ea,-.6,.7,-.4);B(1.8,.1,3.8,0x6a8aaa,-.6,.9,-.4,{ns:true});
  const r=glow(.5,.18,.5,0xff3a3a,0,3,0,root),b=glow(.5,.18,.5,0x3a6aff,.8,3,0,root);
  o.tick=T=>{setC(r,Math.sin(T*8)>0?0xff3a3a:0x501010);setC(b,Math.sin(T*8)>0?0x101050:0x3a6aff)};
  B(1.4,1.8,.5,0xc8d0d4,-3.6,.9,-2.5);B(.5,.5,.1,0xcc3a3a,-3.6,2.2,-2.2,{ns:true});B(.1,.35,.1,0xffffff,-3.6,2.2,-2.14,{ns:true});
  B(.6,.5,.4,0xe8e8e8,3.4,.25,-2.5);canvasPlane(1.4,.4,210,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d23a3a';c.font="bold 36px sans-serif";c.textAlign='center';c.fillText('119',w/2,44)},root,0,2.7,-2.9);
  addNpc(o,-1.9,1,Math.PI/2,{pose:'idle',age:33,male:true,outfit:SCRUB(0xff7a2a)});addNpc(o,.8,1.2,-Math.PI/2,{pose:'idle',age:29,male:false,outfit:SCRUB(0xff7a2a)});
})();
/* 6. 빈혈 · 쓰러짐 → 사무실 바닥 · 놀란 동료들 */
(function(){
  const {root,B,o}=homeScene('ill_faint',11,9,3.8,0x9a9a9e,0xe0e0e4,0x6a6a72,'concrete',null,{sit:{x:0,y:0,z:1,yaw:Math.PI},bed:{x:0,y:.09,z:.4},stand:{x:0,y:0,z:1,yaw:Math.PI}},{pos:[6.4,6.6,7],look:[0,.6,0]},{hemi:.8,sun:.3},0xcacace);
  for(const x of[-3.6,3.6])for(const z of[-3.2,-.4]){B(2,.1,1.1,0xb8956a,x,.95,z);B(.12,.9,.12,0x555,x-.9,.5,z,{ns:true});B(.12,.9,.12,0x555,x+.9,.5,z,{ns:true});B(.9,.65,.06,0x20222a,x,1.5,z-.4,{ns:true});glow(.8,.5,.03,0x7bdcff,x,1.5,z-.36,root);chair(root,x,z+.9,0x4a5a7a,0x4a5a7a)}
  B(1.6,.5,.7,0xf4f4f0,-1,.25,.4,{ns:true}).visible=false;B(.3,.4,.3,0xffffff,.2,.4,2.2,{ns:true});   // 쓰러진 서류·컵
  B(.5,.02,.5,0xf0f0f0,-.8,.03,1.2,{ns:true});B(.4,.02,.4,0xf0f0f0,.9,.03,-.8,{ns:true});
  addNpc(o,-1.6,1.4,.3,{pose:'wave',age:36,male:false,outfit:CASUAL(0xe86a8a,0x3a3f52)});addNpc(o,1.6,1.2,-.3,{pose:'wave',age:41,male:true,outfit:CASUAL(0x4a7acc,0x2a2a38)});addNpc(o,.2,-1.4,Math.PI,{pose:'idle',age:29,male:true,outfit:CASUAL(0x4ad0a0,0x3a3f52)});
})();
/* 7. 이석증 → 이비인후과 진료실 */
(function(){
  const {root,B,o}=homeScene('ill_ear',9,8,3.8,0xd8e4ec,0xeaf4f8,0x9ab4c4,'wood',null,{sit:{x:0,y:0,z:.9,yaw:0},stand:{x:0,y:0,z:1.4,yaw:0},bed:{x:0,y:.96,z:0}},{pos:[3.6,4.6,6.2],look:[0,1.1,-.2],near:[3.6,4.6,6.2]},{hemi:.85,sun:.4},0xdbe8f0);
  B(1.2,.5,1.2,0x3a8ab8,0,.25,.9);B(1.2,.9,.3,0x3a8ab8,0,.9,.4);B(.5,1.4,.12,0x8aa4b4,0,.7,.1,{ns:true}).visible=false;
  B(2.2,.12,1.1,0xe8e8e0,0,1.0,-1.8);B(.1,1,.1,0x888,-1,.5,-1.8,{ns:true});B(.1,1,.1,0x888,1,.5,-1.8,{ns:true});
  B(.14,.14,.8,0x8a8a92,-.4,1.15,-1.6,{ns:true});glow(.2,.2,.2,0xffffff,-.4,1.15,-1.2,root);   // 검이경
  canvasPlane(2,2.4,200,240,(c,w,h)=>{c.fillStyle='#fff8f0';c.fillRect(0,0,w,h);c.strokeStyle='#d88a7a';c.lineWidth=14;c.beginPath();c.arc(100,120,70,Math.PI*.2,Math.PI*1.7);c.stroke();c.lineWidth=10;c.beginPath();c.arc(100,120,36,Math.PI*.4,Math.PI*1.5);c.stroke();c.fillStyle='#333';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('귀의 구조',100,225)},root,3,2.5,-3.88);
  B(.6,.6,.6,0xcfd8de,-3.5,.3,-3);B(.2,.8,.2,0x6a8aa8,-3.5,1,-3,{ns:true});
  addNpc(o,-1.4,1,Math.PI/2.5,{pose:'idle',age:48,male:true,outfit:COATW(0x4a5a7a)});
})();
/* 8. 스트레스성 가슴통증 → 야근 사무실 + 심전도 */
(function(){
  const {root,B,o}=homeScene('ill_chest',11,9,3.8,0x4a4a56,0x6a6a7a,0x3a3a46,'concrete',null,{sit:{x:-1,y:0,z:.9,yaw:0},stand:{x:-1,y:0,z:1.6,yaw:0},bed:{x:-1,y:.96,z:0}},{pos:[3.6,4.6,6.4],look:[-.6,1.1,-.2],near:[3.6,4.6,6.4]},{hemi:.35,sun:.1},0x1a1a26);
  B(3,.12,1.4,0x8a6a4a,-1,1.0,-.6);for(const dx of[-1.3,1.3])B(.12,1,.12,0x555,-1+dx,.5,-.6,{ns:true});
  for(const [x,c] of[[-1.8,0x7bdcff],[-.2,0x7bdcff]]){B(1,.7,.06,0x20222a,x,1.6,-1,{ns:true});glow(.9,.55,.03,c,x,1.6,-.96,root)}
  for(let i=0;i<4;i++)B(.2,.22,.2,0xfff,-2.4+i*.4,1.17,-.2,{ns:true}).material=new THREE.MeshLambertMaterial({color:[0xffffff,0x8a5a2b][i%2]});   // 컵 더미
  B(1.4,1.6,.6,0x3a3a44,3.6,.8,-3.4);B(1.2,.8,.1,0x15151c,3.6,1.5,-3.06,{ns:true});
  const ecg=canvasPlane(1.1,.7,330,210,(c,w,h)=>{c.fillStyle='#021';c.fillRect(0,0,w,h);c.strokeStyle='#3aff7a';c.lineWidth=5;c.beginPath();c.moveTo(0,110);for(let x=0;x<w;x+=66){c.lineTo(x+20,110);c.lineTo(x+28,40);c.lineTo(x+38,170);c.lineTo(x+46,110);c.lineTo(x+66,110)}c.stroke()},root,3.6,1.5,-3.0);
  const lamp=new THREE.PointLight(0x9ab8ff,.6,10);lamp.position.set(-1,2.6,.4);root.add(lamp);
  for(let i=0;i<4;i++)glow(.9,.1,.9,0xfff8d8,-4+i*2.4,3.7,-2,root);
})();
/* 9. 사랑니 → 치과 */
(function(){
  const {root,B,o}=homeScene('ill_dental',9,8,3.8,0xe8f0f4,0xf4fafc,0x9ad0e0,'wood',null,{sit:{x:0,y:.35,z:.6,yaw:0,h:.62},stand:{x:0,y:0,z:1.8,yaw:0},bed:{x:0,y:.96,z:0}},{pos:[3.4,4.4,6],look:[0,1,.2],near:[3.4,4.4,6]},{hemi:.9,sun:.5},0xe0eef4);
  B(1.4,.3,1.6,0x2a9ac8,0,.55,.4);B(1.2,1.4,.4,0x2a9ac8,0,1.2,-.35);B(.8,.3,.6,0x2a9ac8,0,1.95,-.4,{ns:true});B(.25,.55,.25,0x888,0,.28,.4);
  B(.1,2.2,.1,0x999,-1.2,1.9,-.2);B(1.5,.1,.1,0x999,-.5,3,-.2);B(.6,.3,.5,0xf4f4f0,0,2.9,-.2);glow(.5,.06,.4,0xffffee,0,2.72,-.2,root);
  const l=new THREE.PointLight(0xffffff,1,10);l.position.set(0,2.8,-.2);root.add(l);
  B(1.2,1.1,.6,0xcfd8de,-3.2,.55,-2.4);B(.5,.06,.3,0xaaaaaa,-3.2,1.2,-2.4,{ns:true});B(.14,.14,.4,0x8a8a92,-3,1.3,-2.4,{ns:true});
  canvasPlane(1.6,1.6,160,160,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#f4f0e8';c.strokeStyle='#999';c.lineWidth=5;c.beginPath();c.moveTo(30,40);c.quadraticCurveTo(80,0,130,40);c.lineTo(110,130);c.lineTo(85,95);c.lineTo(70,95);c.lineTo(50,130);c.closePath();c.fill();c.stroke();c.fillStyle='#d23a3a';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('치아',80,152)},root,2.8,2.4,-3.88);
  addNpc(o,-1.3,.9,Math.PI/2.2,{pose:'idle',age:42,male:false,outfit:SCRUB(0x4ab8d8)});
})();
/* 10. 결막염 → 안과 · 시력표 · 안대 */
(function(){
  const {root,B,o}=homeScene('ill_eye',9,8,3.8,0xe0e0f0,0xf4f4fc,0x9a9ad0,'wood',null,{sit:{x:0,y:0,z:1,yaw:0},stand:{x:0,y:0,z:1.8,yaw:0},bed:{x:0,y:.96,z:0}},{pos:[3.4,4.2,6],look:[0,1.1,-.1],near:[3.4,4.2,6]},{hemi:.85,sun:.4},0xe4e4f4);
  B(1,.5,1,0x6a6ab0,0,.25,1);B(1,1,.2,0x6a6ab0,0,.9,.5);B(1.4,.12,.8,0xdfe0e8,0,1.05,-.4);B(.8,.9,.6,0x5a5a6a,0,1.55,-.5,{ns:true});B(.2,.3,.3,0x15151c,0,1.4,-.1,{ns:true});glow(.14,.14,.04,0x9affc8,0,1.4,.06,root);   // 세극등
  canvasPlane(1.6,2.2,160,220,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#222';c.textAlign='center';[['E',70],['F P',54],['T O Z',40],['L P E D',30],['P E C F D',22]].forEach(([t,s],i)=>{c.font=`bold ${s}px sans-serif`;c.fillText(t,80,20+[0,70,120,160,196][i]+s*.7)})},root,3,2.3,-3.88);
  canvasPlane(1.1,.7,110,70,(c,w,h)=>{c.fillStyle='#f8e8e8';c.fillRect(0,0,w,h);c.fillStyle='#d23a3a';c.beginPath();c.arc(35,35,22,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(35,35,9,0,7);c.fill();c.fillStyle='#333';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('결막염',68,40)},root,-3,2.4,-3.88);
  B(.6,.5,.4,0xcfd8de,-3.4,.25,-2.8);B(.2,.38,.2,0x4a8af0,-3.4,.7,-2.8,{ns:true});B(.18,.3,.18,0xffd23f,-3.1,.67,-2.8,{ns:true});   // 안약
  addNpc(o,-1.5,1,Math.PI/2.4,{pose:'idle',age:39,male:true,outfit:COATW(0x4a5a7a)});
})();
/* 11. 건강검진 재검 → MRI · CT 촬영실 */
(function(){
  const {root,B,o}=homeScene('ill_checkup',11,9,4,0xdcdcdc,0xf0f2f4,0x8a96a4,'concrete',null,{sit:{x:3,y:0,z:2.2,yaw:Math.PI},stand:{x:3,y:0,z:2.2,yaw:Math.PI},bed:{x:-.6,y:.9,z:.4}},{pos:[6.6,5.2,6.2],look:[-.8,1.2,-.6]},{hemi:.75,sun:.3},0xc8ced6);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.3,.55,12,28),new THREE.MeshLambertMaterial({color:0xf4f4f4}));ring.position.set(-1.4,1.7,-1.4);ring.rotation.y=Math.PI/2;root.add(ring);
  glow(.1,1.9,1.9,0x3a6aff,-1.4,1.7,-1.4,root).visible=false;
  B(1.1,.2,4.6,0xdfe6ea,-.6,.9,.4,{ns:true});B(.8,.9,.8,0x9aa6ae,-.6,.45,2.2);B(.6,1.3,.6,0xd8e0e8,-1.4,.65,-1.4,{ns:true}).visible=false;
  B(2.8,.1,.1,0x2a6aff,-1.4,2.9,-1.4,{ns:true}).visible=false;
  B(3,1.2,.3,0x7a8a9a,3.4,.6,-3.4);B(3.2,.7,.06,0x15151c,3.4,2,-3.5);const con=glow(2.6,.5,.04,0x4ac8ff,3.4,2,-3.44,root);o.tick=T=>setC(con,Math.sin(T*1.2)>0?0x4ac8ff:0x7a9aff);
  B(.1,2.8,4,0x8ac8e0,1.6,1.4,-1.4,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8f2,transparent:true,opacity:.25});   // 조작실 유리
  canvasPlane(1.6,.5,200,60,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('MRI 촬영 중',w/2,42)},root,-1.4,3.1,-2.7);
  addNpc(o,3.4,-2.2,Math.PI,{pose:'idle',age:38,male:false,outfit:COATW(0x4a5a7a)});
})();
