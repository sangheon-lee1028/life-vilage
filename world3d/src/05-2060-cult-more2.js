/* ===== 🕯️ 교주 1단계 · 4·5단계 =====
 * cult_lasttrain (1)   자정 지하철 막차 '마음 건강 설문' — 깜빡이는 형광등, 졸고 있는 승객들, 터널 불빛이 스쳐 가고, 웃는 얼굴로 설문지를 내미는 사람들, 창에 비친 눈 문양
 * cult_pyramid   (4·5) 교단의 섬 · 유리 피라미드 성전 봉헌식 — 밤바다 위 섬, 꼭대기에서 하늘로 쏘는 빛기둥, 흰옷 신도 수천이 '눈' 모양으로 늘어서고, 탐조등과 헬기가 돈다
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('cult-more2 scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const EYE=(c,cx,cy,r,col)=>{c.strokeStyle=col;c.fillStyle=col;c.lineWidth=r*.06;c.beginPath();c.arc(cx,cy,r,0,PI*2);c.stroke();c.beginPath();c.moveTo(cx-r*.7,cy);c.quadraticCurveTo(cx,cy-r*.6,cx+r*.7,cy);c.quadraticCurveTo(cx,cy+r*.6,cx-r*.7,cy);c.stroke();c.beginPath();c.arc(cx,cy,r*.2,0,PI*2);c.fill()};

  /* ===================== 🚇 자정 지하철 막차 '설문' (1) ===================== */
  W(()=>{const k=init(GK('cult_lasttrain',16,6,3.2,0x8a8a82,0xc8ccc0,0x6a6e66,'tile',{pos:[5.6,2.2,1.6],look:[-2,1.3,-.6]},{hemi:.4,sun:.05},0x05060a,{x:-.4,y:0,z:.2,yaw:-1.4}));const{B,M,zb}=k;
    B(16,.2,6,0xc8ccc0,0,3.2,0,{ns:true});
    /* 양쪽 긴 의자 (초록 쿠션) · 손잡이 줄 · 기둥 */
    for(const s of[-1,1]){B(14,.45,.8,0x3a6a4a,0,.45,s*2.4);B(14,.6,.12,0x3a6a4a,0,.9,s*2.78)}
    const straps=[];for(let i=0;i<10;i++)for(const s of[-1,1]){const g=new THREE.Group();g.position.set(-6.3+i*1.4,2.9,s*1.6);k.root.add(g);Bx(g)(.03,.4,.03,0xd8d8d0,0,-.2,0,{ns:true});const r=new THREE.Mesh(new THREE.TorusGeometry(.08,.02,6,12),new THREE.MeshLambertMaterial({color:0xf4d23a}));r.position.y=-.45;g.add(r);straps.push(g)}
    for(const x of[-4,0,4])B(.06,3,.06,0xd8d8d0,x,1.5,0,{ns:true});
    /* 형광등 (깜빡) · 창 (터널 불빛이 스쳐 감, 창에 비친 눈) */
    const lamps=[];for(let i=0;i<5;i++)lamps.push(G(k,2,.06,.3,0xe8f4ff,-6+i*3,3.08,0));const ll=new THREE.PointLight(0xd8f0ff,1,10);ll.position.set(0,2.8,0);k.root.add(ll);
    for(const s of[-1,1])for(let i=0;i<5;i++)B(2,1,.04,0x0a0c14,-6+i*3,1.9,s*2.92,{ns:true});
    const tl=[];for(let i=0;i<6;i++)for(const s of[-1,1])tl.push({m:G(k,.5,.1,.02,0xffb050,0,1.9,s*2.95),s,ph:i/6});
    const ghost=canvasPlane(.9,.9,90,90,(c,w,h)=>{c.clearRect(0,0,w,h);EYE(c,45,45,30,'rgba(216,40,58,.55)')},k.root,-3,1.9,-2.88);
    /* 승객 (졸거나 휴대폰) · 웃으며 설문지 내미는 두 사람 */
    [[-5,2.2,0],[-2,2.2,0],[3.6,2.2,0],[5.6,-2.2,PI],[1.2,-2.2,PI]].forEach(([x,z,y],i)=>addNpc(k.o,x,z,y,{pose:i%2?'sit':'game',age:24+i*9,male:i%2===0,outfit:GKOUT([0x3a3a42,0x6a6a72,0x8a5a3a][i%3],0x2a2a32,{})}));
    for(const [x,z,f] of[[-1.4,-.4,true],[.8,.4,false]])k.npc(x,z,f?-PI/2:PI/2,'readst',!f,30,GKOUT(0xf4f4f0,0x3a3a42,{skirt:f}));
    const clip=canvasPlane(.4,.5,60,75,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);c.fillStyle='#2a2a2a';c.font="bold 8px 'Malgun Gothic',sans-serif";c.fillText('마음 건강 설문',4,12);for(let i=0;i<6;i++)c.fillRect(4,20+i*8,40+(i%3)*6,2);EYE(c,46,62,8,'#8a1a1a')},k.root,-.9,1.2,-.4);clip.rotation.y=-PI/2;
    /* 노선도 · 안내판 */
    canvasPlane(3,.5,300,50,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);c.strokeStyle='#3a8a4a';c.lineWidth=5;c.beginPath();c.moveTo(10,25);c.lineTo(290,25);c.stroke();for(let i=0;i<8;i++){c.fillStyle=i===5?'#d8283a':'#fff';c.beginPath();c.arc(20+i*37,25,6,0,PI*2);c.fill();c.stroke()}},k.root,0,2.6,-2.9);
    k.sign('다음 역은 … 종착역입니다',4.4,2.6,-2.88,2.6,.3,'#ff6a4a','#14141a',18);
    k.ticks.push(T=>{const fl=Math.sin(T*17)>.88;lamps.forEach((l,i)=>l.visible=!(fl&&i===2)&&!(Math.sin(T*5.3+i)>.97));ll.intensity=fl?.4:1;
      straps.forEach((g,i)=>g.rotation.x=Math.sin(T*2+i*.3)*.15);tl.forEach(o=>{const q=(T*1.4+o.ph)%1;o.m.position.x=7-q*14});ghost.visible=Math.sin(T*.6)>.6;
      k.root.position.y=Math.sin(T*9)*.005});GFIN(k)});

  /* ===================== 🔺 교단의 섬 · 유리 피라미드 성전 봉헌식 (4·5) ===================== */
  W(()=>{const k=init(GK('cult_pyramid',80,70,40,0x2a2a2e,0x02030a,0x1e1e24,'concrete',{pos:[24,14,30],look:[-2,8,-8]},{hemi:.35,sun:.08},0x02030a,{x:0,y:2.4,z:3,yaw:0}));const{B,M}=k;
    OPEN(k,['#01010a','#0a0614','#2a0a1a']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 밤바다 · 섬 · 붉은 달 */
    const sea=k.M(new THREE.PlaneGeometry(500,400),0x04060e,0,-2,-60,0x020308);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<40;i++)gl.push(G(k,1.4,.03,.2,0xd83a4a,-60+(i*37)%120,-1.9,-90+(i*23)%60));
    const isl=k.M(new THREE.CylinderGeometry(34,40,4,40),0x2a2a2e,0,0,-6,0x050508);k.M(new THREE.CylinderGeometry(34,34,.1,40),0x3a3a40,0,2.04,-6,0x0a0a10);
    k.M(new THREE.SphereGeometry(4,20,14),0xc83a3a,-30,30,-90,0x6a1010);
    /* 유리 피라미드 성전 (모서리 금빛 · 안에서 붉은 빛) + 꼭대기 빛기둥 */
    const PZ=-18;const pyr=new THREE.Mesh(new THREE.ConeGeometry(16,22,4,1),new THREE.MeshLambertMaterial({color:0x3a1a2a,emissive:0x2a0a14,transparent:true,opacity:.75}));pyr.rotation.y=PI/4;pyr.position.set(0,2+11,PZ);k.root.add(pyr);
    const edges=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.ConeGeometry(16.05,22.05,4,1)),new THREE.LineBasicMaterial({color:0xd8b048}));edges.rotation.y=PI/4;edges.position.copy(pyr.position);k.root.add(edges);
    const inner=new THREE.PointLight(0xff2a3a,3,40);inner.position.set(0,8,PZ);k.root.add(inner);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.8,1.4,120,16,1,true),new THREE.MeshBasicMaterial({color:0xffe8c8,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(0,24+60,PZ);k.root.add(beam);
    const cap=k.M(new THREE.OctahedronGeometry(1.4),0xffe8a0,0,24.6,PZ,0xffd870);
    const eyeP=canvasPlane(8,8,240,240,(c,w,h)=>{c.clearRect(0,0,w,h);EYE(c,120,120,80,'#ffd870')},k.root,0,12,PZ+8.1);
    /* 흰옷 신도 수천 (거대한 '눈' 모양으로 늘어섬) — 인스턴스 */
    const pts=[];for(let i=0;i<900;i++){const t=i/900*PI*2;const ring=i%3;let x,z;if(ring===0){x=Math.cos(t)*18;z=Math.sin(t)*7}else if(ring===1){x=Math.cos(t)*4;z=Math.sin(t)*4}else{x=Math.cos(t)*11;z=Math.sin(t)*4.4}pts.push([x,z+8])}
    const fm=new THREE.InstancedMesh(new THREE.BoxGeometry(.4,1.6,.3),new THREE.MeshLambertMaterial({color:0xe8e4dc}),pts.length);fm.frustumCulled=false;k.root.add(fm);const hm=new THREE.InstancedMesh(new THREE.BoxGeometry(.32,.32,.32),new THREE.MeshLambertMaterial({color:0x1a1a1a}),pts.length);hm.frustumCulled=false;k.root.add(hm);
    const cm=new THREE.InstancedMesh(new THREE.BoxGeometry(.08,.14,.08),new THREE.MeshBasicMaterial({color:0xffb050}),pts.length);cm.frustumCulled=false;k.root.add(cm);
    const d=new THREE.Object3D();const putAll=T=>{pts.forEach(([x,z],i)=>{const b=Math.max(0,Math.sin(T*1.2-i*.02))*.05;d.position.set(x,2.9+b,z);d.rotation.set(0,Math.atan2(-x,PZ-z),0);d.updateMatrix();fm.setMatrixAt(i,d.matrix);d.position.y=3.85+b;d.updateMatrix();hm.setMatrixAt(i,d.matrix);d.position.set(x+.2,3.2+b,z+.2);d.updateMatrix();cm.setMatrixAt(i,d.matrix)});fm.instanceMatrix.needsUpdate=hm.instanceMatrix.needsUpdate=cm.instanceMatrix.needsUpdate=true};putAll(0);
    /* 단상 (주인공) · 검은 옷 근위대 · 탐조등 · 헬기 · 쪽배 행렬 */
    B(6,.4,4,0x14141a,0,2.2,3);for(let i=0;i<8;i++){const a=i/8*PI*2;k.npc(Math.cos(a)*4.6,3+Math.sin(a)*3.2,Math.atan2(-Math.cos(a),-Math.sin(a))+PI,'idle',true,36,GKOUT(0x0a0a0e,0x0a0a0e,{jacket:0x0a0a0e,cap:0x0a0a0e}))}k.o.npcs.forEach(n=>n.p.g.position.y=2.09);   // 섬 윗면(2.09)에 선다
    const sl=[];for(const [x,z] of[[-30,-30],[30,-30],[-34,20],[34,20]]){B(1.6,2,1.6,0x2a2a2e,x,3,z);const b=GBEAM(k,x,22,z,0xf4f0ff,40,4);b.material.opacity=.07;sl.push(b)}
    const heli=new THREE.Group();k.root.add(heli);const HB=Bx(heli);HB(3.4,1.2,1.4,0x0a0a0e,0,0,0);HB(3,.3,.3,0x0a0a0e,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);Bx(rot)(7,.05,.25,0x2a2a2a,0,0,0);Bx(rot)(.25,.05,7,0x2a2a2a,0,0,0);const hl=G(k,.3,.3,.3,0xff2a2a,0,0,0);heli.add(hl);hl.position.set(-1.6,-.4,0);
    const boats=[];for(let i=0;i<10;i++){const b=new THREE.Group();k.root.add(b);Bx(b)(1.6,.4,.7,0x3a2a1a,0,0,0);boats.push({b,l:G(k,.1,.16,.1,0xffb050,0,0,0),ph:i/10})}
    k.sign('「새 하늘」 성전 봉헌식 · 신도 3만',0,34,PZ-10,22,1.8,'#ffd870','#02030a',72);
    k.ticks.push(T=>{putAll(T);inner.intensity=2.4+1.2*Math.sin(T*1.1);beam.material.opacity=.22+.1*Math.sin(T*1.1);cap.rotation.y=T*.6;eyeP.scale.setScalar(1+.04*Math.sin(T*1.1));
      sl.forEach((b,i)=>{b.rotation.z=Math.sin(T*.4+i*1.6)*.5;b.rotation.x=Math.cos(T*.3+i)*.3});const a=T*.18;heli.position.set(Math.cos(a)*36,26,-6+Math.sin(a)*26);heli.rotation.y=-a;rot.rotation.y=T*20;hl.visible=Math.floor(T*2)%2===0;
      boats.forEach(o=>{const q=(T*.03+o.ph)%1,x=-70+q*40,z=30-q*12;o.b.position.set(x,-1.7+Math.sin(T+o.ph*9)*.1,z);o.l.position.set(x,-1.2,z)});gl.forEach((g,i)=>g.visible=Math.sin(T*1.2+i*1.3)>0)});GFIN(k)});
})();
