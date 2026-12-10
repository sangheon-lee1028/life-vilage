/* ===== 수감: 편지 쓰기 · 면회 ===== */
(function(){   // 독방 책상에서 편지를 쓴다
  const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=3.6;
  roomShell(root,W,D,H,0x6a6a72,0xa8a8b0,0x4a4a52,'concrete');
  B(2.4,.5,4.2,0x555a66,-3,.25,-1.2);B(2.2,.3,4,0x8a94a8,-3,.65,-1.2,{ns:true});   // 철제 침대
  B(3.2,.14,1.5,0x9a7a52,.6,1.0,-1.4);for(const [dx,dz] of[[-1.4,-.6],[1.4,-.6],[-1.4,.6],[1.4,.6]])B(.12,.95,.12,0x6a4a2a,.6+dx,.5,-1.4+dz,{ns:true});
  B(.9,.03,.65,0xfffdf0,.2,1.09,-1.1,{ns:true});B(.04,.03,.4,0x2a2a2a,.65,1.1,-1.1,{ns:true});   // 편지지 · 펜
  for(let i=0;i<3;i++)B(.5,.03,.35,[0xf6f0dc,0xe8f0f8,0xf8e8e8][i],1.5,1.1+i*.04,-1.5,{ns:true});   // 받은 편지 더미
  B(.06,.55,.06,0x555,1.9,1.3,-1.9,{ns:true});glow(.34,.06,.34,0xffe4a0,1.9,1.6,-1.9,root);
  B(.14,1.2,1.6,0x2a2a30,W/2-.07,2.3,-1,{ns:true});for(let i=0;i<5;i++)B(.06,1.3,.05,0x555,W/2-.13,2.3,-1.7+i*.35,{ns:true});glow(.05,1.1,1.5,0xbfd8ff,W/2-.05,2.3,-1,root);
  // 벽에 붙인 가족사진 · 달력
  for(const [x,y,c] of[[-1.2,2.4,0xf0d8a8],[-.4,2.1,0xa8c8f0],[.4,2.5,0xf0a8b8]])B(.55,.7,.04,c,x,y,-D/2+.3,{ns:true});
  const o=regScene('prison_letter',{root,cx,spots:{sit:{x:.2,y:0,z:-2.8,yaw:0,h:.5},stand:{x:0,y:0,z:1,yaw:0}},cam:{pos:[3.6,3.9,3.4],look:[.3,1.1,-2.4]},env:{hemi:.55,sun:.2},bg:0x2a2a32});
  const l=new THREE.PointLight(0xffe4b0,.9,12);l.position.set(1.8,2.4,-1.6);root.add(l);
})();
(function(){   // 면회실: 유리 칸막이와 수화기
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=8,H=3.6;
  roomShell(root,W,D,H,0x8a8a92,0xc8c8cc,0x5a5a62,'concrete');
  const glass=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.3});
  const g=new THREE.Mesh(geo(.12,2.6,6.6),glass);g.position.set(0,2.0,0);root.add(g);
  B(.5,.14,6.6,0x7a7a82,0,1.05,0);B(.14,.8,6.6,0x6a6a72,0,.4,0);B(.2,.2,6.8,0x5a5a62,0,3.4,0,{ns:true});   // 카운터 · 틀
  for(const z of[-1.6,1.6])for(const s of[-1,1]){B(.14,.3,.14,0x2a2a2a,s*.14,1.28,z,{ns:true});B(.12,.3,.3,0x2a2a2a,s*.14,1.5,z,{ns:true})}   // 수화기
  B(.05,.08,.5,0x444,0,2.9,-1.6,{ns:true});
  canvasPlane(3,.8,300,80,(c,w,h)=>{c.fillStyle='#e8e8e0';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('면 회 실',w/2,h/2)},root,0,3.0,-D/2+.25);
  for(const x of[-2.4,2.4])B(.7,.14,.7,0x4a4a52,x,.45,0).visible=false;
  B(.7,.5,.7,0x6a6a72,-1.5,.25,0,{ns:true});B(.7,.5,.7,0x8a6a4a,1.5,.25,0,{ns:true});   // 의자(수감자 쪽 · 가족 쪽)
  B(.1,2,.8,0x333,-W/2+.1,1,-2.8,{ns:true});   // 철문
  const o=regScene('prison_visit',{root,cx,spots:{sit:{x:-1.5,y:0,z:0,yaw:Math.PI/2,h:.5},stand:{x:-1.5,y:0,z:0,yaw:Math.PI/2}},cam:{pos:[0,4.2,7.6],look:[0,1.3,0]},env:{hemi:.7,sun:.3},bg:0x3a3a42});
  const l=new THREE.PointLight(0xfff0d0,.8,18);l.position.set(0,3.2,1.5);root.add(l);
  // 유리 너머 가족: 어머니와 아이
  addNpc(o,1.5,0,-Math.PI/2,{pose:'sit',y:0,age:57,male:false,hair:0xb8b8c0,outfit:{top:0xc87a8a,jacket:null,bottom:0x4a4a56,tie:null,skirt:false,ribbon:null,shoe:0x333}});
  addNpc(o,1.5,1.2,-Math.PI/2,{pose:'idle',age:8,male:false,outfit:{top:0xffd23f,jacket:null,bottom:0x4a7acc,tie:null,skirt:true,ribbon:0xff5a7a,shoe:0xeee}});
  addNpc(o,-4.2,-2.2,Math.PI/2,{pose:'idle',age:40,male:true,outfit:{top:0x2a3a5a,jacket:null,bottom:0x2a3a5a,tie:null,skirt:false,ribbon:null,shoe:0x222}});   // 교도관
})();
