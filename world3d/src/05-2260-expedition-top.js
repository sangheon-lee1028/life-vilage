/* ===== 🌊🏺 해양 탐사원·고고학자 새 장면 4개 =====
 * oc_tidepool(해양1) 새벽 갯벌 생물 조사 · oc_coral_nursery(해양2) 수중 산호 이식장 · ar_star_survey(고고1) 별빛 아래 측량 · ar_rock_rubbing(고고2) 암각화 탁본
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('expedition-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,o.skin||0xeab88f,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};if(o.scale)g.scale.setScalar(o.scale);return r};
  const STARS=(k,n,y0,y1,R)=>{const pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*PI*2,h=y0+Math.random()*(y1-y0);pos[i*3]=Math.cos(a)*R*(.4+Math.random()*.6);pos[i*3+1]=h;pos[i*3+2]=-Math.abs(Math.sin(a))*R};
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const p=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:1.4,transparent:true,opacity:.9,depthWrite:false}));p.frustumCulled=false;k.root.add(p);return p};
  const BUBBLES=(k,cx,cz,w,d,h,n)=>{const b=[];for(let i=0;i<n;i++)b.push([cx+(Math.random()-.5)*w,Math.random(),cz+(Math.random()-.5)*d,.5+Math.random()*.8]);
    const pos=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const p=new THREE.Points(geo,new THREE.PointsMaterial({color:0xdff6ff,size:.7,transparent:true,opacity:.8,depthWrite:false}));p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{for(let i=0;i<n;i++){const q=b[i],t=(q[1]+T*.08*q[3])%1;pos[i*3]=q[0]+Math.sin(T*2+i)*.3;pos[i*3+1]=1+t*h;pos[i*3+2]=q[2]}geo.attributes.position.needsUpdate=true})};

  /* ---------------------------------------------------------------- 해양 탐사원 · 새벽 갯벌 생물 조사 (1) */
  W('oc_tidepool',()=>{const k=init(GK('oc_tidepool',80,60,24,0x8a7a62,0xf0c8b0,0x6a5a4a,'sand',{pos:[10,9,24],look:[0,.5,-6]},{hemi:.95,sun:.7},0xf0c8b0,{x:12,y:0,z:14,yaw:PI*1.15}));OPEN(k,['#5a8ad0','#f0a88a','#ffe0b0']);FLOOR(k,260,200,0x8a7a62);
    /* 물 빠진 갯벌 + 멀리 바다 */
    k.B(90,.05,26,0x6a5a48,0,.03,-4,{ns:true});for(let i=0;i<7;i++){const p=k.M(new THREE.CircleGeometry(2+i%3,14),0x7ab0c8,-24+i*8,.07,-2+((i*5)%9)-4,0x0a2a3a,.75);p.rotation.x=-PI/2}
    const sea=k.B(260,.06,60,0x3a7aba,0,.06,-52,{ns:true});SPH(k,6,0xffe0a0,-20,5,-100,0xff9a40);
    /* 방형구(1m 격자) + 줄 + 표지 깃발 */
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-8+c*4.6,z=-8+r*4.2;for(const [dx,dz,w,d] of[[0,-1.6,3.4,.12],[0,1.6,3.4,.12],[-1.7,0,.12,3.2],[1.7,0,.12,3.2]])k.B(w,.12,d,0xf4d23a,x+dx,.14,z+dz,{ns:true});k.B(.08,1.6,.08,0xc8283a,x+1.7,.9,z+1.6,{ns:true});G(k,.7,.45,.04,0xc8283a,x+2,1.5,z+1.6)}
    /* 갯벌 생물 : 게 · 불가사리 · 소라 · 조개 */
    const crabs=[];for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set(-12+(i*5.3)%26,.22,-9+(i*3.7)%12);k.root.add(g);bx(g,.55,.25,.4,0xe8603a,0,0,0);bx(g,.2,.2,.7,0xe8603a,-.42,.1,.2);bx(g,.2,.2,.7,0xe8603a,.42,.1,.2);crabs.push(g)}
    for(let i=0;i<10;i++){const s=k.M(new THREE.ConeGeometry(.35,.6,6),[0xf4f0e0,0xe8a87a,0xd8c8a8][i%3],-14+(i*6.1)%28,.3,-10+(i*2.9)%14,0x1a1008);s.rotation.z=.5}
    for(let i=0;i<6;i++){k.M(new THREE.CylinderGeometry(.45,.45,.1,5),0xe8803a,-10+i*3.4,.12,-3+(i%2)*3,0x2a1008)}
    /* 조사팀 : 쪼그려 기록 · 양동이 · 채집망 · 노트 */
    const crew=[];const tops=[0xffd23f,0xff7a3a,0x3a9ae8,0x3aa86a,0xe8403a];for(let i=0;i<5;i++){const m=MAN(k,tops[i],0x2a3a5a,{hair:[0x2b1d14,0x6a3a1a,0x14100c][i%3]});m.g.position.set(-10+i*4.6,0,-6+(i%2)*4);m.g.rotation.y=PI*.15*(i-2);crew.push(m);bx(m.g,.5,.12,.4,0x6a9ac8,.7,.6,.3)}
    for(let i=0;i<5;i++)k.B(.8,.6,.8,[0xe8403a,0x3a9ae8,0xf4d23a][i%3],-11+i*5,.3,5+(i%2)*.8,{ns:true});
    k.npc(8,6,PI*1.1,'wave',false,34,GKOUT(0xffffff,0x2a3a5a,{jacket:0x3a9ae8}));k.sign('🦀 갯벌 생물 조사  ·  1㎡ 방형구',-2,3.2,9,12,1.2,'#fff','#2a6a8a',30);
    /* 갈매기 · 새벽 안개 · 작은 어선 */
    const gull=[];for(let i=0;i<7;i++)gull.push(G(k,.7,.1,.25,0xf4f4f6,0,0,0));const boat=new THREE.Group();boat.position.set(-30,.3,-40);k.root.add(boat);bx(boat,5,1.2,2,0x8a3a2a,0,.5,0);bx(boat,1.4,1.6,1.4,0xf4f0e8,-.6,1.6,0);
    k.ticks.push(T=>{crabs.forEach((c,i)=>{c.position.x+=Math.sin(T*1.5+i)*.012;c.position.z+=Math.cos(T*1.1+i*2)*.006;c.rotation.y=Math.sin(T+i)*.5});crew.forEach((m,i)=>{m.aR.rotation.x=-1.1+Math.sin(T*2+i)*.3;m.aL.rotation.x=-.7;m.g.position.y=-.35+Math.sin(T*.8+i)*.02;m.lL.rotation.x=-1.2;m.lR.rotation.x=-1.2});
      gull.forEach((g,i)=>{g.position.set(-40+((T*3+i*13)%90),14+Math.sin(T*1.2+i)*2,-18-i*4);g.rotation.z=Math.sin(T*8+i)*.3});boat.position.x=-30+Math.sin(T*.15)*18;sea.position.y=.06+Math.sin(T*.8)*.04});GFIN(k)});

  /* ---------------------------------------------------------------- 해양 탐사원 · 수중 산호 이식장 (2) */
  W('oc_coral_nursery',()=>{const k=init(GK('oc_coral_nursery',70,50,26,0xd8c8a0,0x1a6aa8,0x0a3a6a,'sand',{pos:[10,8,22],look:[0,3,-6]},{hemi:.9,sun:.5},0x1a6aa8,{x:10,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#0a2a5a','#1a6aa8','#4ac0d8']);FLOOR(k,260,200,0x6a98a8);
    /* 바닥 물결무늬 + 햇살 빔 */
    for(let i=0;i<9;i++)GBEAM(k,-30+i*8,24,-14+(i%3)*4,0xcff4ff,24,2.2).material.opacity=.09;
    /* 산호 양식 틀 (철제 사다리꼴 + 산호 조각) */
    const colors=[0xff7a9a,0xffa83a,0xc84aff,0x4ae8c8,0xff4a4a,0xf4e84a];
    for(let f=0;f<4;f++){const x=-18+f*10,z=-10;for(const dx of[-3.4,3.4])k.B(.25,3.6,.25,0x8a8e98,x+dx,1.8,z,{ns:true});for(let r=0;r<3;r++){k.B(7,.2,.2,0x8a8e98,x,.8+r*1.2,z,{ns:true});for(let c=0;c<6;c++){const cc=colors[(f+r+c)%6];const m=k.M(new THREE.ConeGeometry(.28,.8,5),cc,x-2.8+c*1.1,1.3+r*1.2,z,0x201020);if(c%2)m.scale.set(1.4,.8,1.4)}}}
    /* 바닥 자연 산호 군락 + 말미잘 + 불가사리 */
    for(let i=0;i<30;i++){const cc=colors[i%6],x=-34+(i*7.7)%68,z=-24+(i*3.3)%16;const m=k.M(new THREE.DodecahedronGeometry(.9+(i%3)*.4,0),cc,x,.8,z,0x180818);m.scale.y=.9;if(i%4===0)k.M(new THREE.ConeGeometry(.35,2.4,6),colors[(i+2)%6],x+1,1.4,z,0x180818)}
    for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.9,.1,.9,8),0xff4a8a,-24+i*7,.5,2+(i%3)*2,0x300818);
    /* 잠수부 : 산호를 케이블타이로 고정 / 사진 촬영 / 신호 */
    const divers=[];for(let i=0;i<3;i++){const m=MAN(k,[0xf4d23a,0x3a9ae8,0xff7a3a][i],0x14141c,{hair:0x14141c,skin:0x14141c});m.g.position.set(-10+i*8,3.6-i*.3,-6+(i%2)*3);m.g.rotation.y=PI*.2;bx(m.g,.5,.9,.3,0x8a8e98,0,1.1,.3);bx(m.g,.38,.3,.12,0xa0e8ff,0,1.56,-.2);divers.push(m)}
    const cam=bx(divers[1].g,.5,.35,.3,0x2a2a32,.5,1.1,-.3);
    /* 물고기 떼 · 바다거북 · 가오리 */
    const fish=[];for(let i=0;i<46;i++)fish.push(bx(k.root,.5,.22,.1,[0xffa83a,0x4ac8ff,0xf4f4f6,0xff6a8a][i%4],0,0,0));
    const turtle=new THREE.Group();k.root.add(turtle);bx(turtle,2,.5,1.5,0x4a8a4a,0,0,0);bx(turtle,.6,.35,.5,0x6aa86a,1.2,0,0);bx(turtle,1.1,.1,.5,0x4a8a4a,0,-.1,.9);bx(turtle,1.1,.1,.5,0x4a8a4a,0,-.1,-.9);
    k.sign('산호 이식  ·  생존율 92%',0,10,-14,12,1.2,'#fff','#0a4a8a',30);k.sign('🐠 오늘 심은 산호 48조각',-10,7,-9,10,1,'#0a2a4a','#cff4ff',28);
    BUBBLES(k,-4,-4,34,10,18,70);
    k.ticks.push(T=>{fish.forEach((f,i)=>{const a=T*.6+i*.14,R=14+(i%5)*2;f.position.set(Math.cos(a)*R,5+Math.sin(T*.9+i)*2+(i%6)*.7,-6+Math.sin(a)*R*.5);f.rotation.y=-a+PI/2});
      divers.forEach((m,i)=>{m.g.position.y=3.6-i*.3+Math.sin(T*1.1+i)*.2;m.aR.rotation.x=-1.4+Math.sin(T*2+i)*.2;m.lL.rotation.x=Math.sin(T*2+i)*.4;m.lR.rotation.x=-Math.sin(T*2+i)*.4});turtle.position.set(-26+((T*1.2)%60),9+Math.sin(T*.7)*.8,-12);turtle.rotation.y=0;cam.position.x=.5+Math.sin(T*3)*.03});GFIN(k)});

  /* ---------------------------------------------------------------- 고고학자 · 별빛 아래 측량 (1) */
  W('ar_star_survey',()=>{const k=init(GK('ar_star_survey',70,50,22,0x8a6a4a,0x0a1230,0x14182a,'dirt',{pos:[10,7,22],look:[0,1.5,-6]},{hemi:.55,sun:.2},0x0a1230,{x:10,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#02040e','#0a1438','#1a2a58']);FLOOR(k,260,200,0x6a5036);
    const st=STARS(k,260,22,80,90);
    /* 발굴 격자 구덩이 + 끈 + 흙더미 */
    k.B(26,.1,18,0x4a3a28,0,.05,-6,{ns:true});for(let i=0;i<=6;i++)k.B(.06,.06,18,0xf4f0e8,-13+i*4.33,.3,-6,{ns:true});for(let i=0;i<=4;i++)k.B(26,.06,.06,0xf4f0e8,0,.3,-15+i*4.5,{ns:true});
    for(let i=0;i<5;i++)k.M(new THREE.DodecahedronGeometry(1.2+i%3*.5,0),0x7a5a3a,-18+i*2.6,.7,-18,0x080402);
    /* 노출된 유구 : 석렬 · 토기 조각 · 기둥 초석 */
    for(let i=0;i<8;i++)k.B(2.4,.5,.9,0x9a9486,-8+i*1.5,.35,-9+(i%2)*.4,{ns:true});for(let i=0;i<4;i++)k.M(new THREE.CylinderGeometry(.7,.8,.5,10),0x8a8478,-6+i*4,.3,-3,0x08080a);
    for(let i=0;i<9;i++){const p=k.M(new THREE.BoxGeometry(.5,.08,.35),0xb86a3a,-10+i*2.4,.36,-12+(i%3)*2.6,0x1a0a04);p.rotation.y=i}
    /* 토탈스테이션 삼각대 + 레이저 빔 + 반사 프리즘 막대 */
    const ts=new THREE.Group();ts.position.set(-16,0,4);k.root.add(ts);for(const a of[0,2.1,4.2])bx(ts,.14,3,.14,0x8a8e98,Math.cos(a)*.7,1.5,Math.sin(a)*.7).rotation.z=Math.cos(a)*.2;bx(ts,.6,.9,.5,0xf4d23a,0,3.3,0);G(k,.2,.2,.2,0xff2a2a,.35,3.4,0);
    const pole=new THREE.Group();pole.position.set(2,0,-8);k.root.add(pole);bx(pole,.1,3.4,.1,0xe8e8f0,0,1.7,0);bx(pole,.5,.4,.1,0xff4a2a,0,3.4,0);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1,6),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.8}));k.root.add(beam);
    /* 측량사 + 노트 기록 학자 + 랜턴 + 천막 + 모닥불 */
    k.npc(-14,6,PI*.85,'idle',true,31,GKOUT(0xe8a83a,0x3a4a2a,{jacket:0xe8a83a}));const rec=MAN(k,0xf4f4f6,0x3a4a2a,{hair:0x6a3a1a});rec.g.position.set(4,0,-6);rec.g.rotation.y=PI*.3;bx(rec.g,.5,.6,.1,0x3a6aa8,.4,1.1,-.3);
    for(let i=0;i<4;i++){const x=-12+i*9;k.B(.1,2.4,.1,0x6a4a2a,x,1.2,6,{ns:true});SPH(k,.35,0xffe0a0,x,2.7,6,0xffb040);const b=GBEAM(k,x,2.4,6,0xffe0a0,5,2);b.material.opacity=.1}
    k.B(8,.2,6,0xd8d0b8,20,3.4,-10);for(const [x,z] of[[16.5,-7.5],[23.5,-7.5],[16.5,-12.5],[23.5,-12.5]])k.B(.12,3.4,.12,0x6a4a2a,x,1.7,z,{ns:true});
    const fire=[];for(let i=0;i<6;i++)fire.push(SPH(k,.35,0xff8a2a,18+(i%3)*.2,.6,-4,0xff6a10,.9));k.M(new THREE.CylinderGeometry(.9,1.1,.4,10),0x4a4a52,18,.2,-4);
    k.sign('Trench 4 · 3D 측량  오차 ±2mm',0,5.6,-20,14,1.1,'#cfe8ff','#14305a',28);
    k.ticks.push(T=>{pole.position.x=2+Math.sin(T*.4)*10;pole.position.z=-8+Math.cos(T*.3)*4;const sx=-16.3,sy=3.4,sz=4,ex=pole.position.x,ey=3.4,ez=pole.position.z;const dx=ex-sx,dy=ey-sy,dz=ez-sz,L=Math.hypot(dx,dy,dz);beam.position.set(sx+dx/2,sy+dy/2,sz+dz/2);beam.scale.set(1,L,1);beam.lookAt(ex,ey,ez);beam.rotateX(PI/2);
      rec.aR.rotation.x=-1.1+Math.sin(T*3)*.15;fire.forEach((f,i)=>{const t=(T*.9+i/6)%1;f.position.set(18+Math.sin(i*2+T*3)*.3,.6+t*2.2,-4);f.scale.setScalar(1-t*.7);f.material.opacity=.9*(1-t)});st.material.opacity=.7+Math.sin(T*2)*.2});GFIN(k)});

  /* ---------------------------------------------------------------- 고고학자 · 암각화 탁본 (2) */
  W('ar_rock_rubbing',()=>{const k=init(GK('ar_rock_rubbing',70,50,26,0x6a7a4a,0xc8e0f0,0x4a5a3a,'grass',{pos:[10,8,22],look:[0,5,-10]},{hemi:1,sun:.9},0xc8e0f0,{x:10,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#6aa8e0','#a8d0f0','#f0e8c8']);FLOOR(k,260,200,0x5a7a3a);
    /* 큰 절벽 바위 + 새겨진 그림(고래·사슴·사냥꾼) */
    k.B(40,16,6,0x8a8478,0,8,-22);k.B(12,20,6,0x7a7468,-24,10,-22);k.B(12,12,6,0x7a7468,25,6,-22);
    const art=canvasPlane(30,12,600,240,(c,w,h)=>{c.fillStyle='#8f897c';c.fillRect(0,0,w,h);c.strokeStyle='#4a463c';c.lineWidth=5;c.lineCap='round';
      const whale=(x,y,s)=>{c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+60*s,y-45*s,x+140*s,y-10*s);c.lineTo(x+175*s,y-35*s);c.lineTo(x+170*s,y+10*s);c.quadraticCurveTo(x+80*s,y+50*s,x,y);c.stroke();c.beginPath();c.moveTo(x+70*s,y-30*s);c.lineTo(x+70*s,y-60*s);c.stroke()};
      whale(40,130,1);whale(250,80,1.2);whale(120,190,.7);
      const deer=(x,y)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+40,y-5);c.lineTo(x+48,y-34);c.lineTo(x+60,y-42);c.moveTo(x+48,y-34);c.lineTo(x+40,y-52);c.moveTo(x+4,y);c.lineTo(x+2,y+30);c.moveTo(x+36,y-3);c.lineTo(x+36,y+30);c.stroke()};
      deer(470,150);deer(520,130);deer(430,100);
      c.beginPath();c.arc(560,60,10,0,7);c.moveTo(560,70);c.lineTo(560,110);c.moveTo(560,85);c.lineTo(540,100);c.moveTo(560,85);c.lineTo(588,70);c.moveTo(560,110);c.lineTo(545,140);c.moveTo(560,110);c.lineTo(575,140);c.stroke();
      for(let i=0;i<1500;i++){c.fillStyle='rgba(60,56,46,'+(Math.random()*.12)+')';c.fillRect(Math.random()*w,Math.random()*h,3,3)}},k.root,0,8.5,-18.9,0);
    /* 비계(발판) + 사다리 */
    for(const x of[-12,-2,8,16]){k.B(.25,13,.25,0x8a8e98,x,6.5,-17,{ns:true});}for(const y of[2.5,6.5,10.5])k.B(30,.25,1.6,0x6a4a2a,2,y,-17,{ns:true});for(const y of[1,4.5,8.5])k.B(30,.12,.12,0x8a8e98,2,y+.9,-16.2,{ns:true});
    /* 탁본 : 한지를 바위에 대고 먹 묻힌 솜방망이로 두드리기 */
    const paper=k.B(6,3.4,.08,0xf4f0e0,6,7.6,-18.2,{ns:true});const paperDark=canvasPlane(5.6,3,200,110,(c,w,h)=>{c.fillStyle='rgba(30,26,20,.0)';c.fillRect(0,0,w,h)},k.root,6,7.6,-18.1,0);
    const rub=canvasPlane(5.6,3,224,120,(c,w,h)=>{c.fillStyle='#1a1812';c.fillRect(0,0,w,h);c.strokeStyle='#e8e4d4';c.lineWidth=4;c.beginPath();c.moveTo(20,70);c.quadraticCurveTo(70,25,130,55);c.lineTo(160,30);c.lineTo(155,75);c.quadraticCurveTo(80,100,20,70);c.stroke();c.beginPath();c.arc(185,40,6,0,7);c.moveTo(185,46);c.lineTo(185,80);c.stroke()},k.root,6,7.6,-18.05,0);
    const sc=MAN(k,0x2a3a5a,0x4a4a52,{hair:0x6a6a72});sc.g.position.set(6,6.6,-16.6);sc.g.rotation.y=PI;sc.g.scale.setScalar(1.1);const pad=bx(sc.g,.25,.25,.25,0x14141a,0,0,0);
    const sc2=MAN(k,0xe8d8b8,0x3a3a3a,{hair:0x14100c});sc2.g.position.set(-2,2.6,-16.6);sc2.g.rotation.y=PI;
    /* 아래 학생들 + 큐레이터 + 측정 장비 */
    for(let i=0;i<6;i++){addNpc(k.o,-10+i*3.5,0+(i%2)*2,PI*.25*(i%3-1),{pose:i%2?'study':'idle',age:20+i*2,male:i%2===0,outfit:GKOUT([0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0,0xffffff][i],0x3a3a4a,{})})}
    k.npc(2,5,PI,'preach',true,46,GKOUT(0xe8d8b8,0x4a4a3a,{jacket:0xb89a58}));k.sign('울산 반구대 암각화 · 고래 사냥 6천 년',2,16.5,-18.6,24,1.6,'#fff','#3a3a2a',32);
    k.B(1.2,.9,.9,0xb89a58,-14,.45,8,{ns:true});k.B(1.2,.9,.9,0xb89a58,-14,1.35,8,{ns:true});
    /* 가을 숲 + 낙엽 + 새 */
    for(let i=0;i<14;i++){const x=-46+i*7,z=-30-(i*5%12);k.B(.7,5,.7,0x6a4a2a,x,2.5,z,{ns:true});k.M(new THREE.SphereGeometry(3.2,8,6),[0xe8803a,0xd8a83a,0xc8402a,0x6a9a3a][i%4],x,6.5,z,0x1a0a04)}
    const leaf=[];for(let i=0;i<34;i++)leaf.push(G(k,.3,.04,.3,[0xe8803a,0xd8a83a,0xc8402a][i%3],0,0,0));const bird=[];for(let i=0;i<5;i++)bird.push(G(k,.6,.08,.2,0x14141a,0,0,0));
    k.ticks.push(T=>{pad.position.set(Math.sin(T*6)*.3,.5+Math.abs(Math.sin(T*6))*.5,.3);sc.aR.rotation.z=-1.5+Math.sin(T*6)*.25;sc.aR.rotation.x=-.4;sc2.aR.rotation.x=-1.2+Math.sin(T*4)*.2;
      leaf.forEach((l,i)=>{const t=(T*.12+i/34)%1;l.position.set(-30+(i*7.3%60)+Math.sin(T+i)*2,16-t*16,-4+(i*3.1%12));l.rotation.y=T*2+i});bird.forEach((b,i)=>b.position.set(-40+((T*4+i*17)%90),24+Math.sin(T+i)*2,-26))});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{oc_tidepool:'새벽 갯벌 생물 조사',oc_coral_nursery:'수중 산호 이식장',ar_star_survey:'별빛 아래 유적 측량',ar_rock_rubbing:'암각화 탁본 작업'});
})();
