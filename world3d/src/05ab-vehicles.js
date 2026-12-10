/* ===== 긴급차량 모델: 소방차 · 경찰차 · 구급차 =====
 * makeFireTruck() / makePoliceCar() / makeAmbulance() → THREE.Group (앞쪽이 +x, 바닥이 y=0). group.userData.flash(T) 로 경광등을 깜빡인다. */
(function(){
  const wheel=(g,x,z,r,w)=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,18),new THREE.MeshLambertMaterial({color:0x16161c}));t.rotation.x=Math.PI/2;t.position.set(x,r,z);g.add(t);
    const h=new THREE.Mesh(new THREE.CylinderGeometry(r*.55,r*.55,w+.04,14),new THREE.MeshLambertMaterial({color:0xcfd0d6}));h.rotation.x=Math.PI/2;h.position.set(x,r,z);g.add(h);
    const c=new THREE.Mesh(new THREE.CylinderGeometry(r*.22,r*.22,w+.08,10),new THREE.MeshLambertMaterial({color:0x6a6a72}));c.rotation.x=Math.PI/2;c.position.set(x,r,z);g.add(c)};
  const lab=(g,txt,col,bg,x,y,z,w,h,fs)=>{for(const s of[1,-1])canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,W,H)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}else c.clearRect(0,0,W,H);c.fillStyle=col;c.font=`bold ${fs||48}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+2)},g,x,y,s*z,s>0?0:Math.PI)};
  const flasher=(g,pairs)=>{g.userData.flash=T=>{const f=Math.floor(T*4)%2;pairs.forEach(([m,on,off],i)=>setC(m,(i%2?f:!f)?on:off))}};
  /* 🚒 소방차 (길이 8.4) */
  window.makeFireTruck=function(){
    const g=new THREE.Group(),B=(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,g,o);
    B(8.2,.5,2.5,0x2a2a30,0,.62,0);   // 차대
    B(2.7,2.1,2.7,0xd8362a,2.75,1.65,0);B(2.7,.16,2.75,0xb82a20,2.75,2.72,0,{ns:true});B(.2,1.0,2.7,0xd8362a,4.2,1.2,0);   // 운전석 · 지붕 · 앞 범퍼 상단
    B(.1,.95,2.3,0x8ac8e8,4.08,2.1,0,{ns:true});for(const s of[1,-1]){B(1.5,.85,.08,0x8ac8e8,2.95,2.1,s*1.36,{ns:true});B(.1,.5,.3,0x222,3.95,2.25,s*1.6,{ns:true});B(.05,.7,.05,0x222,3.95,2.0,s*1.5,{ns:true})}   // 유리 · 사이드미러
    B(.12,.8,1.9,0xcfd0d6,4.31,1.0,0,{ns:true});for(let i=0;i<4;i++)B(.05,.08,1.7,0x2a2a30,4.38,.72+i*.16,0,{ns:true});   // 그릴
    for(const s of[1,-1]){glow(.08,.3,.4,0xfff4d0,4.33,1.4,s*.85,g);B(.14,.12,.5,0xff9a2a,4.3,1.12,s*1.1,{ns:true})}   // 헤드라이트 · 방향등
    B(.5,.35,2.7,0xcfd0d6,4.42,.5,0);   // 범퍼
    B(5.5,2.1,2.7,0xd8362a,-1.6,1.65,0);B(5.5,.28,2.74,0xf4f4f4,-1.6,1.1,0,{ns:true});B(5.5,.1,2.74,0xe8b020,-1.6,.86,0,{ns:true});   // 몸통 · 흰 띠 · 금 띠
    for(const s of[1,-1])for(let i=0;i<4;i++){B(1.05,1.0,.08,0xb8bcc4,-3.5+i*1.3,1.75,s*1.38,{ns:true});for(let k=0;k<4;k++)B(.95,.03,.02,0x8a8e98,-3.5+i*1.3,1.4+k*.22,s*1.43,{ns:true});B(.2,.06,.05,0x333,-3.5+i*1.3,1.3,s*1.43,{ns:true})}   // 장비함 셔터
    for(const s of[1,-1])B(.8,.06,.4,0x888,-4.4+0,.85,s*1.2,{ns:true});
    B(5.2,.1,.1,0xcfcfd4,-1.6,2.95,.5,{ns:true});B(5.2,.1,.1,0xcfcfd4,-1.6,2.95,-.5,{ns:true});for(let i=0;i<13;i++)B(.06,.06,1.1,0xcfcfd4,-4+i*.4,2.92,0,{ns:true});B(.12,.35,1.4,0x8a8a92,-4.3,2.85,0,{ns:true});B(.12,.35,1.4,0x8a8a92,.9,2.85,0,{ns:true});   // 지붕 사다리
    meshIn(g,cylOf(.35,.35,.5,12),0x8a8a92,-1.6,3.0,.9,false);meshIn(g,cylOf(.3,.3,.4,12),0x8a8a92,-2.6,3.0,-.9,false);   // 지붕 장비
    B(1.8,.2,.6,0x222,2.75,2.9,0,{ns:true});const rb=glow(.6,.16,.45,0xff2b2b,2.3,3.0,0,g),bb=glow(.6,.16,.45,0x2b6aff,3.1,3.0,0,g);
    const rl=glow(.12,.14,.14,0xff2c2c,4.34,.95,-.9,g);   // 보조 경고등(고정)
    B(.4,.15,2.4,0xcfcfd4,-4.3,.78,0,{ns:true});for(const s of[1,-1]){glow(.08,.3,.3,0xff4040,-4.12,1.45,s*1.1,g);B(.1,.4,.3,0xff9a2a,-4.1,1.0,s*1.1,{ns:true})}   // 뒤 범퍼 · 후미등
    meshIn(g,cylOf(.5,.5,.5,14),0x2a2a30,-3.6,1.3,0,false);   // 호스 릴
    lab(g,'119 소방','#ffffff',null,-1.6,2.15,1.4,2.6,.6,46);
    canvasPlane(1.6,.5,170,55,(c,W,H)=>{c.fillStyle='#ffffff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('119',W/2,H/2)},g,4.45,1.9,0,Math.PI/2);
    for(const x of[2.9,-.6,-2.8]){wheel(g,x,1.4,.62,.5);wheel(g,x,-1.4,.62,.5)}
    for(const x of[2.9,-.6,-2.8])for(const s of[1,-1])B(1.3,.14,.6,0x16161c,x,1.28,s*1.38,{ns:true});   // 휠 아치
    flasher(g,[[rb,0xff2b2b,0x401010],[bb,0x2b6aff,0x101840]]);
    return g};
  /* 🚓 경찰차 (길이 4.8) */
  window.makePoliceCar=function(){
    const g=new THREE.Group(),B=(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,g,o);
    B(4.7,.45,1.9,0x2a5fa8,0,.52,0);B(4.7,.42,1.92,0xf4f4f8,0,.92,0);   // 하단 파랑 · 상단 흰색
    B(1.4,.1,1.84,0xf4f4f8,1.55,1.18,0,{ns:true});B(1.1,.1,1.84,0xf4f4f8,-1.75,1.18,0,{ns:true});   // 보닛 · 트렁크
    B(2.3,.72,1.78,0xf4f4f8,-.1,1.55,0);   // 캐빈
    for(const s of[1,-1]){B(1.0,.5,.06,0x2a3a4a,.35,1.6,s*.9,{ns:true});B(.9,.5,.06,0x2a3a4a,-.7,1.6,s*.9,{ns:true});B(.04,.75,.04,0x15151c,-.1,1.5,s*.93,{ns:true});B(.04,.4,.04,0x15151c,.75,.95,s*.96,{ns:true});B(.04,.4,.04,0x15151c,-.2,.95,s*.96,{ns:true});B(.12,.14,.22,0x222,.92,1.35,s*1.0,{ns:true})}   // 창문 · 문틈 · 사이드미러
    const ws=B(.08,.55,1.6,0x2a3a4a,1.05,1.58,0,{ns:true});ws.rotation.z=-.5;const rw=B(.08,.5,1.6,0x2a3a4a,-1.25,1.58,0,{ns:true});rw.rotation.z=.5;   // 앞·뒷 유리
    B(1.3,.16,.55,0x222,-.1,1.97,0,{ns:true});const rl=glow(.45,.14,.4,0xff2b2b,-.45,2.1,0,g),bl=glow(.45,.14,.4,0x2b6aff,.25,2.1,0,g);
    B(.06,.28,1.0,0x15151c,2.37,.62,0,{ns:true});B(.1,.35,1.4,0x222,2.45,.5,0);   // 그릴 · 범퍼 가드
    for(const s of[1,-1]){glow(.06,.2,.4,0xfff4d0,2.36,.86,s*.62,g);glow(.06,.2,.34,0xff3a3a,-2.36,.86,s*.66,g);B(.5,.08,.12,0x888890,2.0,.34,s*.96,{ns:true})}
    B(.05,.18,.5,0xf4f4f0,-2.38,.6,0,{ns:true});B(.05,.18,.5,0xf4f4f0,2.38,.35,0,{ns:true});
    lab(g,'경찰 POLICE','#ffffff','#2a5fa8',.0,.74,.97,1.9,.34,32);
    for(const x of[-1.5,1.5]){wheel(g,x,.95,.4,.34);wheel(g,x,-.95,.4,.34)}
    flasher(g,[[rl,0xff2b2b,0x401010],[bl,0x2b6aff,0x101840]]);
    return g};
  /* 🚑 구급차 (길이 6) */
  window.makeAmbulance=function(){
    const g=new THREE.Group(),B=(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,g,o);
    B(6,.5,2.0,0xf6f6f6,0,.62,0);B(3.7,2.0,2.1,0xf6f6f6,-1.1,1.75,0);   // 차대 · 환자실
    B(1.9,1.5,2.0,0xf6f6f6,1.95,1.4,0);B(1.0,.8,2.0,0xf6f6f6,3.0,1.0,0);   // 운전석 · 보닛
    const ws=B(.08,.75,1.7,0x8ac8e8,2.88,1.7,0,{ns:true});ws.rotation.z=-.35;
    for(const s of[1,-1]){B(1.1,.62,.06,0x8ac8e8,2.0,1.72,s*1.02,{ns:true});B(.9,.52,.06,0x3a4a58,-.3,2.15,s*1.07,{ns:true});B(.9,.52,.06,0x3a4a58,-1.7,2.15,s*1.07,{ns:true});B(.12,.4,.22,0x222,3.0,1.8,s*1.15,{ns:true});B(.04,1.7,.04,0xcfd0d6,1.05,1.4,s*1.03,{ns:true});B(.9,.12,.28,0x888890,.6,.62,s*1.14,{ns:true})}   // 창문 · 사이드미러 · 발판
    B(6.02,.3,2.04,0xe84a2a,0,1.15,0,{ns:true});B(3.72,.1,2.14,0xe84a2a,-1.1,2.72,0,{ns:true});   // 주황 띠
    B(.08,1.7,.04,0xcfd0d6,-2.95,1.8,0,{ns:true});
    B(1.4,.16,.5,0x222,1.0,2.85,0,{ns:true});const rl=glow(.5,.14,.4,0xff2b2b,.6,2.95,0,g),bl=glow(.5,.14,.4,0x2b6aff,1.4,2.95,0,g);
    B(.9,.14,.6,0xcfd0d6,-1.6,2.8,0,{ns:true});B(.14,.14,2.0,0x888,-3.0,2.85,0,{ns:true});   // 지붕 환기구
    B(.1,.8,2.0,0xcfd0d6,3.55,1.0,0,{ns:true});for(let i=0;i<3;i++)B(.05,.07,1.7,0x2a2a30,3.6,.82+i*.16,0,{ns:true});   // 그릴
    for(const s of[1,-1]){glow(.08,.3,.4,0xfff4d0,3.53,1.2,s*.8,g);glow(.08,.3,.3,0xff4040,-3.05,1.5,s*.9,g);B(.1,.3,.3,0xff9a2a,3.52,.8,s*1.0,{ns:true})}
    B(.4,.3,2.1,0x888890,3.6,.45,0);B(.4,.3,2.1,0x888890,-3.1,.45,0);
    canvasPlane(1.0,1.0,110,110,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.strokeStyle='#2a5fa8';c.lineWidth=10;c.lineCap='round';c.translate(W/2,H/2);for(let k=0;k<3;k++){c.save();c.rotate(k*Math.PI/3);c.beginPath();c.moveTo(0,-38);c.lineTo(0,38);c.stroke();c.restore()}},g,-1.1,2.0,1.08,0);
    canvasPlane(1.0,1.0,110,110,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.strokeStyle='#2a5fa8';c.lineWidth=10;c.lineCap='round';c.translate(W/2,H/2);for(let k=0;k<3;k++){c.save();c.rotate(k*Math.PI/3);c.beginPath();c.moveTo(0,-38);c.lineTo(0,38);c.stroke();c.restore()}},g,-1.1,2.0,-1.08,Math.PI);
    lab(g,'119 구급','#d8362a',null,.75,1.45,1.06,1.8,.46,46);
    canvasPlane(1.4,.6,140,60,(c,W,H)=>{c.fillStyle='#d8362a';c.font="bold 36px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('119',W/2,H/2)},g,3.58,1.6,0,Math.PI/2);
    for(const x of[2.1,-1.8]){wheel(g,x,1.02,.5,.4);wheel(g,x,-1.02,.5,.4)}
    for(const x of[2.1,-1.8])for(const s of[1,-1])B(1.1,.12,.5,0x16161c,x,1.0,s*1.0,{ns:true});
    flasher(g,[[rl,0xff2b2b,0x401010],[bl,0x2b6aff,0x101840]]);
    return g};
})();
