/* ===== 학교 2: 고등학교 야간자율학습실 · 대학 강의실 (중학교 교실과 다르게) ===== */
(function(){   // 고등학교: 칸막이 책상, 수능 카운트다운, 형광등
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  roomShell(root,W,D,H,0xcfc8b4,0xe6e8e4,0x9aa0a8,'tile');
  canvasPlane(7,2.4,700,240,(c,w,h)=>{c.fillStyle='#1f3a2f';c.fillRect(0,0,w,h);c.fillStyle='#ffe9a0';c.font="bold 90px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수능 D-100',w/2,90);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText('지금의 한 문제가 내일의 나를 만든다',w/2,180)},root,0,3.4,-D/2+.1);
  B(.9,.9,.1,0xf6f6f6,6.4,4.4,-D/2+.1,{ns:true});
  // 창밖 밤하늘
  for(let i=0;i<3;i++){const z=-3.6+i*3.6;B(.2,2.4,2.6,0xffffff,-W/2,3.3,z);B(.1,2,2.2,0x16204a,-W/2+.07,3.3,z,{ns:true});glow(.4,.4,.05,0xfff2b0,-W/2+.1,3.8,z+.5,root)}
  const seats=[];
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-5.4+c*3.6,z=-2.2+r*3.2;
    B(2.2,.1,1.3,0xe0d0a8,x,1.1,z);for(const dx of[-.95,.95])for(const dz of[-.5,.5])B(.1,1.05,.1,0x666,x+dx,.55,z+dz,{ns:true});
    B(2.2,.8,.08,0xc8b88a,x,1.55,z-.6,{ns:true});B(.08,.6,1.3,0xc8b88a,x-1.1,1.4,z,{ns:true});B(.08,.6,1.3,0xc8b88a,x+1.1,1.4,z,{ns:true});   // 칸막이
    B(.6,.06,.45,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a][(r+c)%4],x-.4,1.18,z+.05,{ns:true});B(.1,.5,.1,0x333,x+.7,1.4,z-.3,{ns:true});glow(.5,.06,.2,0xfff2b0,x+.7,1.66,z-.3,root);
    chair(root,x,z+1.3,0x4a5a7a,0x4a5a7a);seats.push({x,z:z+1.35,r,c})}
  const me=seats.find(s=>s.r===1&&s.c===1);
  const o=regScene('school_high',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:0,y:0,z:5,yaw:Math.PI}},cam:{near:[10,6.4,7.6],pos:[12,8.2,9.6],look:[0,1.6,-.6]},env:{hemi:.7,sun:.2},bg:0x20284a});o.me=me;
  const l=new THREE.PointLight(0xf4f8ff,.8,32);l.position.set(0,4.6,.5);root.add(l);
  for(const s of seats){if(s===me)continue;addNpc(o,s.x,s.z,Math.PI,{pose:Math.random()<.2?'nap':'study',age:Math.round(rand(16,18)),male:Math.random()<.5,outfit:{top:0xf4f4f0,bottom:0x3a3f52,jacket:0x2a3358,tie:0xcc3a3a,skirt:false,ribbon:null,shoe:0x222}})}
})();
(function(){   // 대학 강의실: 계단식 좌석, 프로젝터, 교수
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=14,H=6.6;
  roomShell(root,W,D,H,0x8a7a6a,0xeeeae0,0x6a5a4a,'carpet');
  canvasPlane(9,4.6,720,370,(c,w,h)=>{c.fillStyle='#f6f8ff';c.fillRect(0,0,w,h);c.fillStyle='#1f3a8a';c.fillRect(0,0,w,70);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('경제학원론  ·  3주차',30,48);c.fillStyle='#333';c.font="34px 'Malgun Gothic',sans-serif";c.fillText('● 수요와 공급의 균형',40,130);c.fillText('● 탄력성과 소비자 잉여',40,190);c.strokeStyle='#cc2f3f';c.lineWidth=5;c.beginPath();c.moveTo(430,330);c.lineTo(660,150);c.stroke();c.strokeStyle='#2a5fa8';c.beginPath();c.moveTo(430,160);c.lineTo(660,330);c.stroke()},root,0,3.6,-D/2+.1);
  B(10,.2,.4,0x333,0,6,-D/2+.2,{ns:true});
  B(3.2,1.2,1.2,0x6a4a2a,4.4,.6,-4.6);B(3.4,.1,1.4,0x9a7a52,4.4,1.25,-4.6);B(.8,.55,.06,0x15151c,4.4,1.6,-4.7,{ns:true});
  const seats=[];
  for(let r=0;r<5;r++){const y=r*.55,z=-1.4+r*2;B(17,.55,1.9,0x7a6a5a,0,y+.27-.5+.5,z+.4);B(16.4,.1,.9,0xa88a5a,0,y+1.15,z+.2);
    for(let c=0;c<7;c++){const x=-6.6+c*2.2;B(.8,.5,.6,0x3a4a8a,x,y+.78,z+.95,{ns:true});seats.push({x,z:z+.95,r,c,y})}}
  const me=seats.find(s=>s.r===2&&s.c===3);
  const o=regScene('lecture',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI,h:me.y+.78},stand:{x:0,y:0,z:6,yaw:Math.PI}},cam:{near:[9,5.5,-8],pos:[15,9,-5.5],look:[0,1.8,2]},env:{hemi:.8,sun:.4},bg:0xe4e0d6});o.me=me;
  const l=new THREE.PointLight(0xfff4e0,.7,40);l.position.set(0,6,1);root.add(l);
  addNpc(o,4.4,-5.5,0,{job:'교사',pose:'preach',age:48,male:true,outfit:{top:0xf0f0f0,jacket:0x5a4a3a,bottom:0x3a3a46,tie:0x2a5fa8,skirt:false,ribbon:null,shoe:0x222}});
  for(const s of seats){if(s===me||Math.random()<.45)continue;addNpc(o,s.x,s.z,Math.PI,{pose:Math.random()<.3?'game':'study',y:s.y+.28,age:Math.round(rand(19,25)),male:Math.random()<.5})}
})();
