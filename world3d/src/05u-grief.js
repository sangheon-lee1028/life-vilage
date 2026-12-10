/* ===== 슬픔의 장면 3곳: 장례식장 · 사고 현장 · 추모 공간 (직접적인 묘사 없이 분위기와 소품으로) ===== */
const MOURN_M={top:0xf4f4f4,jacket:0x15151c,bottom:0x15151c,tie:0x15151c,skirt:false,ribbon:null,shoe:0x0a0a0e};
const MOURN_F={top:0xf4f4f4,jacket:0x15151c,bottom:0x15151c,tie:null,skirt:true,ribbon:null,shoe:0x0a0a0e};
const MOURN_NPC=(m)=>m?MOURN_M:MOURN_F;
/* ---- 장례식장: 영정과 국화, 촛불, 조화 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=13,H=5;
  roomShell(root,W,D,H,0xc8c0b0,0xe8e4dc,0x6a6458,'tile');
  // 제단: 흰 국화 단 + 영정
  B(9,.5,2.6,0xf4f4f0,0,.25,-D/2+1.8);B(8.2,.9,.4,0xfafaf5,0,.95,-D/2+1.2);
  for(let r=0;r<3;r++)for(let i=0;i<14;i++)meshIn(root,sphOf(.26),0xfdfdf8,-3.9+i*.6,.9+r*.45,-D/2+1.1-r*.05,false);
  for(let i=0;i<8;i++)meshIn(root,sphOf(.2),0xf0e8a0,-2.1+i*.6,1.2,-D/2+1.0,false);
  canvasPlane(2.2,2.8,220,280,(c,w,h)=>{c.fillStyle='#e8e4dc';c.fillRect(0,0,w,h);c.fillStyle='#f0d8b8';c.beginPath();c.arc(110,110,56,0,7);c.fill();c.fillStyle='#d8d8d8';c.beginPath();c.arc(110,80,56,3.14,6.28);c.fill();c.fillStyle='#333';c.beginPath();c.arc(90,112,5,0,7);c.arc(130,112,5,0,7);c.fill();c.strokeStyle='#a0523a';c.lineWidth=4;c.beginPath();c.arc(110,128,18,.3,2.8);c.stroke();c.fillStyle='#6a6a72';c.beginPath();c.moveTo(40,280);c.lineTo(60,190);c.lineTo(160,190);c.lineTo(180,280);c.fill()},root,0,2.7,-D/2+.55);
  B(2.4,3,.14,0x15151c,0,2.7,-D/2+.45,{ns:true});B(.3,.3,.04,0x15151c,-.9,4.1,-D/2+.6,{ns:true});B(.3,.3,.04,0x15151c,.9,4.1,-D/2+.6,{ns:true});   // 검은 리본
  B(.9,.5,.9,0x3a3a42,0,1.4,-D/2+2.5,{ns:true});for(let i=0;i<3;i++)B(.04,.5+i*.05,.04,0x8a6a3a,-.2+i*.2,1.8,-D/2+2.5,{ns:true});   // 향로
  const cds=[glow(.12,.3,.12,0xffd23f,-1.4,1.8,-D/2+2.5,root),glow(.12,.3,.12,0xffd23f,1.4,1.8,-D/2+2.5,root)];
  // 조화(근조 화환)
  for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*7.8,z=-3.5+i*2.8;B(.1,2.6,.1,0x888,x,1.3,z,{ns:true});B(1.3,1.5,.3,0xf6f6f0,x-s*.1,2.8,z,{ns:true}).rotation.y=s*Math.PI/2;for(let k=0;k<6;k++)meshIn(root,sphOf(.2),k%2?0xfdfdf8:0xe8e8d8,x-s*.3,2.3+(k%3)*.4,z-.5+(k>2?.5:0)+k*.1,false);B(.14,1.2,.04,0x15151c,x-s*.2,1.1,z,{ns:true})}
  // 접객실: 낮은 상과 음식
  for(const [x,z] of[[-5,2.8],[5,2.6],[-1.6,4.8],[2.6,4.4]]){B(2.2,.5,1,0xb89a68,x,.25,z);B(2.4,.06,1.1,0xe8dcc4,x,.5,z,{ns:true});for(let i=0;i<5;i++)B(.4,.12,.4,[0xcc4a4a,0xe8b04a,0x8aa070,0xf4f0e0,0x8a5a2b][i],x-.8+i*.4,.58,z,{ns:true})}
  const o=regScene('funeral',{root,cx,spots:{stand:{x:0,y:0,z:-1.2,yaw:0},sit:{x:0,y:0,z:-1.2,yaw:0,h:.54}},cam:{pos:[9.5,6.4,7.4],look:[0,1.4,-2.4]},env:{hemi:.5,sun:.18},bg:0x2a2830});
  const l=new THREE.PointLight(0xffe8c8,.8,24);l.position.set(0,3.8,-1);root.add(l);
  for(const [x,z,p,m,ya] of[[-2.4,-1.8,'pray',false,0],[2.4,-1.8,'pray',true,0],[-5,3.8,'sit',true,Math.PI/2],[5,3.6,'sit',false,-Math.PI/2],[-1.6,5.8,'sit',false,Math.PI],[2.6,5.4,'sit',true,Math.PI],[-6.4,.6,'idle',true,1.5]])addNpc(o,x,z,ya,{pose:p,age:Math.round(rand(24,62)),male:m,outfit:MOURN_NPC(m)});
  o.tick=(T)=>{cds.forEach((c,i)=>setC(c,Math.sin(T*6+i*2)>.3?0xffd23f:0xffb040))};
})();
/* ---- 사고 현장(밤): 구급차와 경광등, 통제선 — 피해자는 보이지 않는다 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,40,0x3a3a42,0,'asphalt');B(60,.15,3,0x8a8a92,0,.07,-8,{ns:true});B(60,.15,3,0x8a8a92,0,.07,8,{ns:true});for(let i=-14;i<=14;i+=3)B(1.6,.05,.2,0xf4f4f4,i,.12,0,{ns:true});
  for(const x of[-14,-4,6,16]){lampIn(root,x,-9);}
  const amb=makeAmbulance();amb.position.set(2.5,0,-2);root.add(amb);
  const pol=makePoliceCar();pol.position.set(-9,0,3);root.add(pol);
  for(let i=0;i<14;i++)B(.06,1.1,.06,0xffd23f,-12+i*1.5,.55,-5.6,{ns:true});B(21,.14,.06,0xffd23f,-1.5,1.1,-5.6,{ns:true});B(21,.14,.06,0x15151c,-1.5,.8,-5.6,{ns:true});   // 통제선
  const sky=new THREE.PointLight(0xff2a2a,0,40);sky.position.set(2,3,-2);root.add(sky);const sky2=new THREE.PointLight(0x2a6aff,0,40);sky2.position.set(2,3,-2);root.add(sky2);
  const o=regScene('accident',{root,cx,spots:{stand:{x:-4,y:0,z:5,yaw:Math.PI}},cam:{pos:[11,6.6,12],look:[-1,1.2,0]},env:{hemi:.28,sun:.08},bg:0x0a0e1c});
  for(const [x,z,ya] of[[-6,-3.6,0],[-2.6,-4.2,.3],[-12,-3.8,0]])addNpc(o,x,z,ya,{pose:'idle',age:Math.round(rand(22,50)),male:Math.random()<.5});
  addNpc(o,-7.6,.6,.8,{pose:'idle',age:38,outfit:POLICE_OUT});addNpc(o,5.8,1.4,2.6,{pose:'idle',age:30,male:false,outfit:{top:0xf6f6f6,jacket:0xf0a030,bottom:0x3a3f52,tie:null,skirt:false,ribbon:null,shoe:0x222}});
  o.tick=(T)=>{const f=Math.floor(T*4)%2;amb.userData.flash(T);pol.userData.flash(T);sky.intensity=f?1.6:0;sky2.intensity=f?0:1.6};
})();
/* ---- 추모 공간: 흰 국화, 촛불, 메모 벽 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,42,0xb8b8b0,0,'stone');
  B(14,3.6,.3,0x6a6a72,0,1.8,-8);const cols=['#fff6a0','#ffd0e0','#cfe8ff','#d8ffd8'];
  canvasPlane(13.4,3.2,1340,320,(c,w,h)=>{c.fillStyle='#3a3a44';c.fillRect(0,0,w,h);for(let i=0;i<110;i++){c.fillStyle=cols[i%4];c.save();c.translate(14+(i%22)*60,12+Math.floor(i/22)*58);c.rotate((Math.random()-.5)*.14);c.fillRect(0,0,46,46);c.fillStyle='#555';c.font='10px sans-serif';c.fillText('…',8,26);c.restore()}},root,0,1.9,-7.82);
  // 분향소 천막 + 국화 헌화대
  B(10,.2,5,0xf4f4f0,0,3.8,-2.4);for(const [x,z] of[[-4.8,-4.8],[4.8,-4.8],[-4.8,0],[4.8,0]])B(.2,3.8,.2,0xcfcfd4,x,1.9,z,{ns:true});
  B(6,.7,1.6,0x2a2a32,0,.35,-3);for(let i=0;i<22;i++)meshIn(root,sphOf(.26),i%3?0xfdfdf8:0xf0e8a0,-2.7+(i%11)*.54,.95+Math.floor(i/11)*.3,-3.2+Math.floor(i/11)*.4,false);
  // 바닥 촛불 하트
  const cds=[];for(let i=0;i<36;i++){const t=i/36*Math.PI*2,hx=16*Math.pow(Math.sin(t),3),hz=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));cds.push(glow(.12,.2,.12,0xffd23f,hx*.2,.2,hz*.2+4,root))}
  for(const [x,z] of[[-6,2],[6,2.6],[-4,6],[4,6.4]])for(let i=0;i<5;i++)meshIn(root,sphOf(.22),0xfdfdf8,x+(i%3)*.4,.3+Math.floor(i/3)*.3,z+(i%2)*.3,false);
  const path=[[-9,6],[9,6],[9,-.2],[-9,-.2]];
  const o=regScene('memorial',{root,cx,big:true,spots:{stand:{x:0,y:0,z:1.6,yaw:Math.PI}},cam:{pos:[13,8.6,12],look:[0,1.2,-2]},env:{hemi:.55,sun:.3},bg:0xc8c8d4,path});
  const blk={top:0xf4f4f4,jacket:0x15151c,bottom:0x15151c,tie:0x15151c,skirt:false,ribbon:null,shoe:0x0a0a0e};
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,.4],[-9,.4]],sp:.8,d:3,age:34,outfit:blk});addNpc(o,0,0,0,{path:[[9,4.4],[-9,4.4],[-9,.8],[9,.8]],sp:.7,d:12,age:28,male:false,outfit:MOURN_F});
  addNpc(o,-3,2.4,Math.PI,{pose:'pray',age:40,outfit:blk});addNpc(o,3,2.2,Math.PI,{pose:'pray',age:30,male:false,outfit:MOURN_F});
  o.tick=(T)=>cds.forEach((c,i)=>setC(c,Math.sin(T*5+i*.9)>.4?0xffd23f:0xffb040));
})();
/* ---- 성묘: 언덕 위 소나무와 비석, 국화와 과일 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,46,38,grassMat);
  const hill=meshIn(root,sphOf(9),0x7fbf6a,0,-4.2,-4);hill.scale.set(1.5,.6,1.1);
  B(2.8,1.5,.5,0x8a8a92,0,1.1,-3.2);B(3.2,.4,1,0x6a6a72,0,.2,-3.1);B(2.4,.1,.1,0x9a9aa2,0,1.9,-3.2,{ns:true});
  meshIn(root,sphOf(2.2),0x8fc878,0,.2,-5.4).scale.set(1.5,.55,1);   // 봉분
  B(2,.6,1.2,0xf4e8d0,0,.3,-1.4);for(let i=0;i<5;i++)meshIn(root,sphOf(.2),[0xe8584a,0xe8b04a,0xf4f0e0,0xc8e07a,0xcc6a3a][i],-.7+i*.35,.8,-1.4);B(.3,.3,.3,0xf6f6f6,.9,.8,-1.4,{ns:true});   // 상
  for(let i=0;i<8;i++)meshIn(root,sphOf(.24),i%3?0xfdfdf8:0xf0e8a0,-1.2+i*.34,.65,-2.4,false);
  for(const [x,z,s] of[[-6,-2,1.6],[6.5,-3,1.8],[-8,3,1.3],[8,4,1.2],[-3,-7,1.5],[4,-8,1.6]])pineIn(root,x,z,s);
  for(const [x,z] of[[-9,-6],[10,-6]])B(1.4,.6,1,0x8a8a92,x,.3,z);
  const o=regScene('gravesite',{root,cx,spots:{stand:{x:0,y:0,z:.2,yaw:Math.PI}},cam:{pos:[8.4,5,7.6],look:[0,1.2,-2]},env:{hemi:.75,sun:.7},bg:0xcfe4f2});
  addNpc(o,-2.2,.6,Math.PI,{pose:'pray',age:52,male:false,outfit:MOURN_F});addNpc(o,2.2,.5,Math.PI,{pose:'pray',age:55,male:true,outfit:MOURN_M});
  o.tick=(T)=>{};
})();
