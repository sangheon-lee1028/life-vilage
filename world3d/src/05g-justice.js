/* ===== 경찰서 · 법정 · 교도소(독방 · 운동장) =====
 * 직접적인 폭력 장면은 없다. 분위기·조명·소품으로만 무게를 전한다. */
const POLICE_OUT={top:0x3a5a9a,jacket:0x2a3a6a,bottom:0x2a3a6a,tie:0x15151c,skirt:false,ribbon:null,shoe:0x15151c,cap:0x2a3a6a};
const JUDGE_OUT={top:0xffffff,jacket:0x15151c,bottom:0x15151c,tie:null,skirt:false,ribbon:null,shoe:0x15151c};
const LAWYER_OUT={top:0xffffff,jacket:0x3a3f52,bottom:0x2d3148,tie:0x7a1f2b,skirt:false,ribbon:null,shoe:0x2a2a2a};
const PRISONER_OUT={top:0x9a8a5a,jacket:null,bottom:0x8a7a4a,tie:null,skirt:false,ribbon:null,shoe:0x3a3a3a};

/* ---- 경찰서: 조사실 + 사무 공간 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  roomShell(root,W,D,H,0x9aa0aa,0xdfe4ea,0xb8c0cc,'tile');
  B(W-1,.12,.12,0x2a3a6a,0,.9,-D/2+.2,{ns:true});
  canvasPlane(3.4,.8,512,120,(c,w,h)=>{c.fillStyle='#2a3a6a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 56px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('경찰서',w/2,h/2+3)},root,0,4.2,-D/2+.12);
  // 게시판(수배 전단 대신 안내문 느낌) · 시계
  B(3,1.8,.08,0xc8b88a,-5.5,3.2,-D/2+.1,{ns:true});for(let i=0;i<4;i++)B(.7,.9,.04,[0xf4f4f0,0xffe08a,0xf4f4f0,0xcfe8ff][i],-6.5+i*.75,3.2,-D/2+.15,{ns:true});
  B(.9,.9,.1,0xf6f6f6,5.8,4.0,-D/2+.1,{ns:true});B(.06,.34,.04,0x222,5.8,4.1,-D/2+.16,{ns:true});
  // 접수 책상 2개 + 모니터 + 경찰관
  for(const x of[-4,3]){B(3.2,.12,1.6,0xb8a07a,x,1.1,-3.8);for(const dx of[-1.4,1.4])B(.12,1.05,1.4,0x8a7a5a,x+dx,.55,-3.8,{ns:true});B(1.1,.8,.1,0x15151c,x,1.7,-4.2);glow(.95,.65,.04,0x7bdcff,x,1.7,-4.14,root);chair(root,x,-2.4,0x2a3a6a,0x2a3a6a);B(.5,.5,.5,0xf4f0e8,x+1.1,1.4,-3.6,{ns:true})}
  // 조사실 (유리벽 느낌의 작은 방): 책상 + 의자 2개 + 스탠드
  B(4.2,.12,2,0x7a7a82,.3,1.1,1.8);for(const dx of[-1.8,1.8])for(const dz of[-.8,.8])B(.12,1.05,.12,0x4a4a52,.3+dx,.55,1.8+dz,{ns:true});
  B(.5,.9,.5,0xffe9a0,1.6,1.6,1.8,{ns:true});glow(.4,.14,.4,0xfff0b0,1.6,2.15,1.8,root);B(.8,.04,.6,0xffffff,-.6,1.17,1.8,{ns:true});
  chair(root,.3,3.5,0x4a4a52,0x4a4a52);chair(root,.3,0,0x4a4a52,0x4a4a52);
  B(.2,3,3,0xcfe2ee,-3.2,1.5,1.8);B(.1,2.8,2.8,0xb0d0e4,-3.2,1.5,1.8,{ns:true});   // 반투명 유리 느낌의 칸막이
  const o=regScene('police',{root,cx,spots:{sit:{x:.3,y:0,z:3.6,yaw:Math.PI},stand:{x:5,y:0,z:3.4,yaw:.6}},cam:{pos:[12.5,8.2,10.5],look:[0,1.4,.6]},env:{hemi:.7,sun:.4},bg:0xc6ccd4});
  const l=new THREE.PointLight(0xe8f4ff,.7,28);l.position.set(0,4.4,1);root.add(l);
  addNpc(o,.3,-.15,0,{job:'경찰관',pose:'sit',age:38,outfit:POLICE_OUT,male:true});addNpc(o,-4,-2.35,0,{job:'경찰관',pose:'game',age:30,outfit:POLICE_OUT,male:false});addNpc(o,3,-2.35,0,{job:'경찰관',pose:'game',age:34,outfit:POLICE_OUT,male:true});
})();

/* ---- 법정: 판사석 · 증인석 · 피고인석 · 방청석 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=17,D=14,H=6.4;
  roomShell(root,W,D,H,0x7a5a3a,0xe8dcc8,0x6a4a2a,'wood');
  B(7,1.2,2.4,0x5a3a22,0,.6,-D/2+1.6);B(7.4,.14,2.6,0x8a5a32,0,1.27,-D/2+1.6);B(2,3.4,.3,0x4a2a18,0,2.5,-D/2+.4);   // 판사석과 뒤 장식
  B(.14,1.8,.14,0xcaa75a,0,5,-D/2+.3);B(2.6,.12,.12,0xcaa75a,0,5.9,-D/2+.3);B(.4,.4,.4,0xcaa75a,-1.2,5.6,-D/2+.3);B(.4,.4,.4,0xcaa75a,1.2,5.6,-D/2+.3);   // 저울 모양 장식
  B(1.6,1.1,1.4,0x6a4a2a,-5,.55,-3.4);B(1.8,.12,1.5,0x8a5a32,-5,1.17,-3.4);   // 증인석
  for(const x of[-2.6,2.6]){B(3,.12,1.4,0x8a5a32,x,1.0,-1.2);for(const dx of[-1.3,1.3])B(.12,.95,1.2,0x5a3a22,x+dx,.5,-1.2,{ns:true});chair(root,x,.2,0x2a2a32,0x2a2a32)}
  B(5.6,.9,.14,0x6a4a2a,0,.45,1.6);   // 방청석 앞 난간
  const seats=[];for(let r=0;r<3;r++)for(const c of[-1,1]){const x=c*3.2,z=3.2+r*1.9;B(4.4,.14,.9,0x6a4a2a,x,.55,z);B(4.4,.8,.14,0x6a4a2a,x,1,z+.45);for(const dx of[-2,2])B(.16,.5,.7,0x4a2a18,x+dx,.25,z,{ns:true});seats.push({x:x+(r%2?-.8:.8),z:z-.05})}
  B(.2,3.6,2,0x6a4a2a,-W/2+.1,1.8,2);
  const o=regScene('court',{root,cx,spots:{stand:{x:-2.6,y:0,z:.7,yaw:Math.PI},sit:{x:-2.6,y:0,z:.25,yaw:Math.PI}},cam:{pos:[13,9,12],look:[0,1.6,-.4]},env:{hemi:.65,sun:.35},bg:0xcfc4b0});
  const l=new THREE.PointLight(0xffe9c8,.8,34);l.position.set(0,5.4,.5);root.add(l);
  addNpc(o,0,-D/2+1.65,0,{job:'법조인',pose:'idle',y:1.2,age:52,outfit:JUDGE_OUT,male:true});
  addNpc(o,2.6,.15,Math.PI,{job:'법조인',pose:'sit',age:40,outfit:LAWYER_OUT,male:false});addNpc(o,-5,-3.3,.6,{job:'법조인',pose:'idle',y:0,age:44,outfit:LAWYER_OUT,male:true});
  for(const s of seats){if(Math.random()<.6)addNpc(o,s.x,s.z,Math.PI,{pose:'sit',age:Math.round(rand(20,60))})}
})();

/* ---- 교도소: 독방 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=4.4;
  roomShell(root,W,D,H,0x6a6a70,0x9a9ca4,0x4a4a52,'concrete','concrete');
  // 철창 (앞쪽은 열린 단면이라 안쪽에 쇠창살 문)
  for(let i=0;i<9;i++)B(.12,H-.4,.12,0x3a3a42,-W/2+.5+i*.95,H/2-.1,D/2-.6,{ns:true});B(W-.4,.16,.16,0x3a3a42,0,H-.5,D/2-.6,{ns:true});B(W-.4,.16,.16,0x3a3a42,0,.9,D/2-.6,{ns:true});
  // 높은 작은 창 + 빛줄기
  B(1.8,1.2,.2,0x3a3a42,1.5,3.1,-D/2);B(1.4,.8,.1,0xcfe2f0,1.5,3.1,-D/2+.06,{ns:true});for(let i=0;i<3;i++)B(.06,.8,.12,0x3a3a42,1.1+i*.4,3.1,-D/2+.1,{ns:true});
  const beam=new THREE.Mesh(geo(1.4,.04,5),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.22}));beam.position.set(1.5,.05,-1.5);root.add(beam);
  // 침상 · 이불 · 변기 · 세면대 · 작은 책상과 책
  B(2.2,.5,4.2,0x4a4a52,-2.6,.25,-1.6);B(2.1,.2,4,0x8a8a78,-2.6,.6,-1.6);B(2.1,.14,2.6,0x6a7a8a,-2.6,.78,-.9);B(1.1,.2,.8,0xe8e4d4,-2.6,.82,-3.3,{ns:true});
  B(.9,.7,.9,0xd0d0d4,3.4,.35,-3);B(.7,.15,.7,0xe8e8ec,3.4,.8,-3.1,{ns:true});B(.8,.14,.6,0xd0d0d4,3.5,1.2,-1.2);B(.1,.3,.1,0x888,3.5,1.4,-1.2,{ns:true});
  B(1.8,.12,1.1,0x6a6a72,.5,1.0,-3.6);B(.14,.95,.14,0x4a4a52,-.3,.5,-3.6,{ns:true});B(.14,.95,.14,0x4a4a52,1.3,.5,-3.6,{ns:true});B(.7,.12,.5,0x4a7acc,.2,1.12,-3.6,{ns:true});B(.5,.08,.4,0xe0b04a,.9,1.12,-3.5,{ns:true});
  // 달력에 그은 줄 (벽)
  canvasPlane(1.3,1.5,130,150,(c,w,h)=>{c.fillStyle='rgba(30,30,36,.8)';c.lineWidth=4;c.strokeStyle='rgba(20,20,24,.85)';for(let r=0;r<4;r++)for(let k=0;k<4;k++){const x=14+k*28,y=20+r*34;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+22);c.stroke();if(k===3){c.beginPath();c.moveTo(x-80,y+16);c.lineTo(x+6,y+4);c.stroke()}}},root,-W/2+.04,2.4,1.2,Math.PI/2);
  const o=regScene('prison',{root,cx,spots:{sit:{x:-2.6,y:0,z:-.3,yaw:Math.PI/2,h:.84},stand:{x:.2,y:0,z:1.6,yaw:.5},bed:{x:-2.6,y:.96,z:-.4}},cam:{pos:[8.5,6.2,7.6],look:[-.2,1.3,-.9]},env:{hemi:.4,sun:.12},bg:0x2a2a32});
  const l=new THREE.PointLight(0xdfe8f0,.5,18);l.position.set(1,3.4,-1);root.add(l);
})();

/* ---- 교도소: 운동장 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,46,0x8a8a92,0,'concrete');
  B(30,.06,22,0x9a9aa2,0,.05,0,{ns:true});
  // 담장 · 철조망 · 망루 · 건물
  for(const z of[-14,14])B(36,5,.6,0xb8b8b0,0,2.5,z);for(const x of[-18,18])B(.6,5,28,0xb8b8b0,x,2.5,0);
  for(let i=0;i<36;i++)B(.06,.9,.06,0x555,-18+i,5.4,-14,{ns:true});B(36,.06,.06,0x555,0,5.8,-14,{ns:true});
  B(3,4,3,0xa8a8a0,17,2,-12);B(3.6,.6,3.6,0x6a6a72,17,4.3,-12);B(3.2,1.2,3.2,0x4a5a6a,17,5.2,-12);
  B(18,6,6,0xa8a8a0,-4,3,-18);for(let i=0;i<6;i++)B(1,1,.1,0xcfe2f0,-11+i*2.6,3.8,-14.9,{ns:true});
  B(.2,3.6,.2,0x3a3a42,-8,1.8,6);B(.2,3.6,.2,0x3a3a42,-8,1.8,9);B(.2,.2,3.2,0x3a3a42,-8,3.5,7.5);B(.1,1.2,.8,0xd9852a,-8,3.2,7.5,{ns:true});   // 농구대 비슷한 골대
  for(let i=0;i<4;i++)B(2,.4,.7,0x6a6a72,8,.2+i*.01,-2+i*1.2,{ns:true});
  const path=[[-8,5],[8,5],[8,-8],[-8,-8]];
  const o=regScene('prison_yard',{root,cx,big:true,spots:{stand:{x:0,y:0,z:6,yaw:.4},sit:{x:8,y:.5,z:0,yaw:-Math.PI/2}},cam:{pos:[14,12,16],look:[0,1,-1]},env:{hemi:.75,sun:.7},bg:0xcdd4de,path});
  for(const [x,z,yaw] of[[-4,-4,.5],[5,-6,-1],[2,2,2]])addNpc(o,x,z,yaw,{pose:'idle',outfit:PRISONER_OUT,male:true,age:Math.round(rand(24,50))});
  addNpc(o,0,0,0,{path:[[-9,4.2],[9,4.2],[9,-7.2],[-9,-7.2]],sp:1.1,d:6,outfit:PRISONER_OUT,male:true,age:33});
  addNpc(o,15,-9,0,{job:'경찰관',pose:'idle',y:0,outfit:POLICE_OUT,male:true,age:40});
})();
