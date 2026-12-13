/* ===== e스포츠 경기장: 거대한 LED 화면, 팀 부스, 관중석, 조명 ===== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=24,D=18,H=9;
  roomShell(root,W,D,H,0x1a1a2a,0x10101c,0x2a2a42,'carpet');
  // 무대와 LED 스크린
  B(16,.7,5,0x2a2a3a,0,.35,-D/2+3);
  const screen=glow(14,5,.3,0x2a4aff,0,5.2,-D/2+.6,root);B(14.6,5.6,.3,0x0a0a12,0,5.2,-D/2+.4);
  canvasPlane(13,4.4,1040,350,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#1a2aff');g.addColorStop(.5,'#8a2aff');g.addColorStop(1,'#ff2a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.9)';c.font="bold 130px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('FINAL LEAGUE',w/2,h*.4);c.font="bold 60px sans-serif";c.fillText('TEAM A   VS   TEAM B',w/2,h*.75)},root,0,5.2,-D/2+.8);
  // 두 팀 부스 (책상 + 모니터 + 의자)
  const seats=[];for(const side of[-1,1])for(let i=0;i<3;i++){const x=side*4.6+(i-1)*1.9*(side),z=-D/2+3.4;B(1.6,.1,1,0x2a2a38,x,1.1,z);B(.8,.5,.06,0x15151c,x,1.5,z-.3);glow(.7,.4,.03,side<0?0x4a8aff:0xff4a8a,x,1.5,z-.26,root);B(.5,.4,.5,side<0?0x1a3a8a:0x8a1a3a,x,.5,z+.9);seats.push({x,z:z+.95,side,i})}
  // 해설석
  B(5,1.1,1.2,0x2a2a38,-9.5,.55,-D/2+5.2);B(5.2,.1,1.3,0x4a4a5a,-9.5,1.15,-D/2+5.2);
  // 관중석: 계단식
  for(let r=0;r<5;r++){B(18,.5,1.5,0x2a2a3a,0,.25+r*.5,2.2+r*1.4);for(let c=0;c<14;c++){B(.7,.7,.5,[0x4a8aff,0xff4a8a,0xf6f6f0][c%3],-8+c*1.25,.85+r*.5,2.4+r*1.4,{ns:true})}}
  // 조명 빔
  const beams=[];for(const [x,c] of[[-7,0x4a8aff],[-3,0xff4a8a],[3,0x8aff4a],[7,0xffd23f]]){const cg=new THREE.ConeGeometry(1.6,12,16,1,true);cg.translate(0,-6,0);const m=new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,H-.4,-2);root.add(m);beams.push(m)}
  const o=regScene('esports',{root,cx,seats,spots:{sit:{x:-4.6,y:0,z:-D/2+4.35,yaw:0},stand:{x:0,y:0,z:-1.5,yaw:Math.PI}},cam:{near:[12.5,8.4,11],pos:[15,10,13],look:[0,2.4,-2.5]},env:{hemi:.45,sun:.1},bg:0x0a0a14});
  const l=new THREE.PointLight(0xb08aff,1,40);l.position.set(0,6,-2);root.add(l);const l2=new THREE.PointLight(0x4a8aff,.8,30);l2.position.set(-6,4,-3);root.add(l2);
  const TEAM_A={top:0x2a4aff,bottom:0x15151c,jacket:0x2a4aff,tie:null,skirt:false,ribbon:null,shoe:0x222},TEAM_B={top:0xff2a8a,bottom:0x15151c,jacket:0xff2a8a,tie:null,skirt:false,ribbon:null,shoe:0x222};
  for(const s of seats){if(s.side<0&&s.i===1)continue;addNpc(o,s.x,s.z,0,{job:'프로게이머',tint:true,pose:'game',y:0,age:21,male:true,outfit:s.side<0?TEAM_A:TEAM_B})}
  for(const [x,z] of[[-6,2.4],[-3,2.4],[0,3.8],[3,3.8],[6,2.4],[-5,5.2],[2,5.2],[5.5,6.6]])addNpc(o,x,z,Math.PI,{pose:'wave',age:Math.round(rand(16,28)),male:Math.random()<.5,outfit:{top:Math.random()<.5?0x4a8aff:0xff4a8a,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  o.tick=(T)=>{setC(screen,[0x2a4aff,0x8a2aff,0xff2a8a][Math.floor(T*.7)%3]);beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*.8+i)*.5;b.rotation.x=Math.cos(T*.6+i)*.25});l.intensity=.8+Math.abs(Math.sin(T*3))*.6};
})();
