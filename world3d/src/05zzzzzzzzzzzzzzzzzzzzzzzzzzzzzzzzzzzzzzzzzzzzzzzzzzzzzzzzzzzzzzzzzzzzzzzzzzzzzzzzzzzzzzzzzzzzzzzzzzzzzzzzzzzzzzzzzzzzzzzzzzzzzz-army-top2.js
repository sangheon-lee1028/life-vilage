/* ===== 🎖️ 군 직업 새 장면 9개 =====
 * 특수부대 sf_rappel(2)
 * 전투기 조종사 jet_centrifuge(1) jet_night_land(3-4) jet_air_refuel(3-4)
 * 장교 off_cadet_drill(1-2) off_sandtable(2) off_joint_landing(4 · 웅장)
 * 부사관 nco_rifle_clean(1) nco_night_guard(3)
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('army-top2 scene '+name,e)}};
  const OPEN=(k,stops,keepGround)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(!keepGround&&k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);const sk=o.skin||0xeab88f;
    bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,sk,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    return {g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)}};
  const FW=(k,x,y,z,col,per,ph,R)=>{const N=50,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  const JETM=(g,col,s)=>{bx(g,5*s,.6*s,.8*s,col,0,0,0);bx(g,2.4*s,.12*s,5*s,col,-.4*s,0,0);bx(g,1*s,.1*s,2*s,col,-2.2*s,0,0);bx(g,.8*s,1.2*s,.1*s,col,-2.2*s,.6*s,.4*s);bx(g,.8*s,1.2*s,.1*s,col,-2.2*s,.6*s,-.4*s);bx(g,1.2*s,.4*s,.5*s,0x2a3a5a,1.4*s,.4*s,0);const n=new THREE.Mesh(new THREE.ConeGeometry(.4*s,1.2*s,8),new THREE.MeshLambertMaterial({color:col}));n.rotation.z=-PI/2;n.position.x=3.1*s;g.add(n)};
  const JET=(k,col,s)=>{const g=new THREE.Group();k.root.add(g);JETM(g,col||0x8a909a,s||1);return g};
  const STAND=(k,cx,cz,len,rows,pal,yaw)=>{const l=[],cols=Math.floor(len/1.1);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)l.push({x:cx-len/2+(c+.5)*1.1,y:0,z:cz-r*1.1,yaw:yaw||0,top:pal[(c*5+r*3)%pal.length],bottom:0x2a2a38});return PEOPLE(k,l,{anim:'cheer'})};
  const ARMY=()=>GKOUT(0x4a5a3a,0x3a4a2a,{jacket:0x4a5a3a,cap:0x3a4a2a});
  const DRESS=()=>GKOUT(0xf4f4f6,0x2a3a2a,{jacket:0x2a3a2a,tie:0x14141a,cap:0x2a3a2a,shoe:0x0a0a0a});
  const PIL=()=>GKOUT(0x4a5a3a,0x4a5a3a,{jacket:null,cap:null});

  /* ---- 특수부대 · 헬기 레펠 강하 탑 훈련 (2) ---- */
  W('sf_rappel',()=>{const k=init(GK('sf_rappel',50,40,30,0x6a5a42,0x8ac0f0,0x3a3a42,'sand',{pos:[10,10,26],look:[0,7,-4]},{hemi:.95,sun:.85},0x8ac0f0,{x:0,y:0,z:12,yaw:PI}));OPEN(k,['#3a7ad8','#8ac0f0','#e8f0f4']);FLOOR(k,120,100,0x7a6a4a);
    /* 강하 탑 (철골 · 벽면) */
    k.B(14,18,6,0x6a6e76,0,9,-6);for(let i=0;i<6;i++)k.B(14.2,.25,6.2,0x4a4e56,0,3+i*3,-6,{ns:true});k.B(16,.6,8,0x3a3e46,0,18.3,-6);for(let i=0;i<4;i++)k.B(.3,18,.3,0xd8b84a,-6.5+i*4.3,9,-2.8,{ns:true});
    k.sign('SPECIAL FORCES  RAPPEL',0,15,-2.8,9,1,'#ffd23f','#2a2a32',34);
    /* 로프 + 강하 중인 대원 3명 */
    const ropes=[],men=[];for(let i=0;i<3;i++){const x=-3.5+i*3.5;const r=k.B(.06,17,.06,0xe8d8a8,x,9,-2.4,{ns:true});ropes.push(r);const m=MAN(k,0x4a5a3a,0x3a4a2a);m.g.position.set(x,10,-2.2);m.g.rotation.x=-.3;m.aL.rotation.x=-1.6;m.aR.rotation.x=-1.6;m.lL.rotation.x=-1.3;m.lR.rotation.x=-1.3;men.push(m)}
    /* 헬기 (호버링) + 지상 대기 대원 + 교관 */
    const heli=new THREE.Group();heli.position.set(14,20,-4);k.root.add(heli);bx(heli,5,1.8,2,0x3a4a3a,0,0,0);bx(heli,5,.4,.4,0x3a4a3a,4.5,.3,0);bx(heli,2.4,1,1.6,0x1a2a3a,-1.6,.3,0);const rot=new THREE.Group();rot.position.y=1.3;heli.add(rot);bx(rot,12,.07,.4,0x14141a,0,0,0);bx(rot,.4,.07,12,0x14141a,0,0,0);
    for(let i=0;i<8;i++)k.npc(-14+i*1.6,6+(i%2)*1.2,PI,i%3?'idle':'wave',true,24+i,ARMY());k.npc(10,5,PI*1.1,'preach',true,42,GKOUT(0x3a4a2a,0x3a4a2a,{jacket:0x3a4a2a,cap:0x14141a}));
    for(let i=0;i<5;i++)k.B(.8,.6,.5,0x4a5a3a,16+i*1,.3,8,{ns:true});const dust=[];for(let i=0;i<16;i++)dust.push(SPH(k,1.6,0xc8b890,0,0,0,0x4a3a1a,.25));
    k.ticks.push(T=>{rot.rotation.y=T*25;heli.position.y=20+Math.sin(T*1.4)*.3;men.forEach((m,i)=>{const t=((T*.28+i*.3)%1);m.g.position.y=16.5-t*15.6;m.lL.rotation.x=-1.3+Math.sin(T*6+i)*.3;m.lR.rotation.x=-1.3-Math.sin(T*6+i)*.3});dust.forEach((d,i)=>{const t=(T*.5+i/16)%1;d.position.set(14+Math.cos(i*2.1)*t*14,.6+t*2,-4+Math.sin(i*2.1)*t*10);d.material.opacity=.25*(1-t)})});GFIN(k)});

  /* ---- 전투기 조종사 · G 내성 원심분리기 (1) ---- */
  W('jet_centrifuge',()=>{const k=init(GK('jet_centrifuge',34,30,12,0x8a8e96,0xcfd4dc,0x4a4e56,'concrete',{pos:[8,7,18],look:[0,2,-3]},{hemi:.85,sun:.4},0xcfd4dc,{x:-9,y:0,z:8,yaw:PI*.8}));
    /* 중앙 기둥 + 회전 암 + 끝의 캡슐 */
    k.B(3,10,3,0x5a5e66,0,5,-2);k.B(5,.6,5,0x3a3e46,0,.3,-2);const arm=new THREE.Group();arm.position.set(0,9,-2);k.root.add(arm);bx(arm,14,.6,.9,0x7a7e86,0,0,0);const cap=new THREE.Group();cap.position.set(7,-.6,0);arm.add(cap);bx(cap,2.2,1.8,1.8,0xe8e8f0,0,0,0);bx(cap,1.4,.9,.1,0x2a3a5a,.5,.2,.95);G(k,.3,.3,.1,0xff4a4a,-1,.9,.95);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(7,.08,6,48),new THREE.MeshBasicMaterial({color:0xffd23f}));ring.rotation.x=PI/2;ring.position.set(0,8.4,-2);k.root.add(ring);
    /* 관제석: 모니터 · 의무관 · 교관 */
    k.B(14,1,2,0x2a2e34,-8,.5,-10);for(let i=0;i<5;i++)k.mon(-13+i*2.2,1.6,-10.8,[0x4ad8ff,0x4aff8a,0xffd23f][i%3]);for(let i=0;i<3;i++)addNpc(k.o,-12+i*3.5,-8.4,PI,{pose:'typing',age:35+i,male:i!==1,outfit:GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0xf4f4f6})});
    k.npc(-9,8,PI*.8,'idle',true,23,PIL());k.npc(-6,6,PI*.9,'preach',true,46,GKOUT(0x2a3a5a,0x2a3a5a,{jacket:0x2a3a5a}));k.npc(12,8,PI,'idle',false,26,PIL());
    canvasPlane(7,2,280,80,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 40px monospace';c.textAlign='center';c.fillText('G-FORCE  ',w/2,34);c.fillStyle='#ff4a4a';c.fillText('7.0 G  HOLD',w/2,70)},k.root,6,8,-11.9,0);
    const gl=G(k,.4,.4,.1,0xff2a2a,0,10.4,-2);
    k.ticks.push(T=>{arm.rotation.y=T*1.6;ring.material.opacity=1;gl.visible=Math.floor(T*3)%2===0});GFIN(k)});

  /* ---- 전투기 · 야간 항모 착함 (3-4) ---- */
  W('jet_night_land',()=>{const k=init(GK('jet_night_land',90,60,30,0x3a3e46,0x0a1020,0x2a2e36,'concrete',{pos:[-8,6,26],look:[4,3,-10]},{hemi:.8,sun:.3},0x0a1020,{x:6,y:0,z:6,yaw:-1.8}));OPEN(k,['#02040c','#0a1430','#1a2a50']);
    const sea=k.M(new THREE.PlaneGeometry(500,400),0x0a2a4a,0,-6,-60,0x03101c);sea.rotation.x=-PI/2;
    k.B(80,6,20,0x3a3e46,0,-3,-2);for(let i=0;i<22;i++){G(k,.3,.1,.3,0x6aff8a,-36+i*3.4,.15,-12);G(k,.3,.1,.3,0x6aff8a,-36+i*3.4,.15,8)}k.B(.3,.04,18,0xf4f4f0,-30,.03,-2,{ns:true});
    for(let i=0;i<6;i++)G(k,.6,.2,.3,i%2?0xff4a4a:0xffe08a,-30+i*1.2,.4,-2);   /* 광학 착함 유도등 */
    k.B(8,10,5,0x4a4e56,22,5,6);for(let i=0;i<5;i++)G(k,.8,.5,.1,0xffe8a0,19+i*1.6,6,3.4);
    const jet=JET(k,0xb8bec8,1.2);G(k,.3,.3,.3,0xff4a4a,0,0,0);
    for(let i=0;i<8;i++){const m=MAN(k,[0xf4d23a,0xc8283a,0x3aa86a][i%3],0x2a2a32);m.g.position.set(-14+i*3.4,0,-9.5);m.g.rotation.y=PI*.5*(i%2?1:-1)}
    const wires=[];for(let i=0;i<4;i++){wires.push(k.B(.08,.05,19,0x8a8a92,-6+i*3,.12,-2,{ns:true}))}
    const spark=[];for(let i=0;i<14;i++)spark.push(SPH(k,.12,0xffa83a,0,0,0,0xff6a1a,.9));
    k.sign('NIGHT  TRAP',0,12,-24,14,1.4,'#6aff8a','#02060c',46);
    k.ticks.push(T=>{const t=(T*.16)%1;const x=-60+t*88;jet.position.set(x,Math.max(.7,14*Math.pow(1-t,2.2)+.7),-2+Math.sin(T)*.1*(1-t));jet.rotation.z=-.08*(1-t);const land=t>.62;spark.forEach((s,i)=>{if(land&&t<.78){const u=((t-.62)/.16*6+i*.3)%1;s.visible=true;s.position.set(x-1+u*-2,.3+u*1,-2+Math.sin(i)*.6)}else s.visible=false})});GFIN(k)});

  /* ---- 전투기 · 공중 급유 (3-4) ---- */
  W('jet_air_refuel',()=>{const k=init(GK('jet_air_refuel',80,60,60,0x2a6ad8,0x7ab8f0,0x2a3a5a,'concrete',{pos:[16,8,30],look:[0,4,-4]},{hemi:1,sun:.95},0x7ab8f0,{x:0,y:0,z:10,yaw:PI}));OPEN(k,['#1a5ad8','#6aaaf0','#d8ecf8']);
    /* 구름 바다 + 하늘 */
    for(let i=0;i<30;i++)SPH(k,5+(i%4)*2,0xffffff,-60+(i*17)%120,-14-(i%3)*3,-40+(i*29)%90,0xe0e8f0,.9);
    /* 급유기 (큰 비행기) */
    k.M(new THREE.CylinderGeometry(7,7,.4,20),0xf4f8ff,0,-.25,10);const tank=new THREE.Group();tank.position.set(0,10,-12);k.root.add(tank);bx(tank,22,3,3,0xcfd4dc,0,0,0);bx(tank,3,.3,24,0xcfd4dc,2,0,0);bx(tank,2,.3,8,0xcfd4dc,-9,0,0);bx(tank,2,3.4,.3,0xcfd4dc,-10,1.8,0);bx(tank,1,1,3,0x8a909a,3,-1.8,6);bx(tank,1,1,3,0x8a909a,3,-1.8,-6);bx(tank,1.4,.8,2,0x2a3a5a,10,.8,0);
    const boom=new THREE.Group();boom.position.set(-10,-1.4,0);tank.add(boom);bx(boom,.18,.18,9,0x8a909a,0,-.6,4.6).rotation.x=.4;
    /* 급유받는 전투기 + 호위 2대 */
    const j1=JET(k,0x7a808a,1);const j2=JET(k,0x6a707a,1);const j3=JET(k,0x6a707a,1);const stream=[];for(let i=0;i<12;i++)stream.push(SPH(k,.12,0xffe08a,0,0,0,0xffa020,.8));
    const trail=[];for(let i=0;i<30;i++)trail.push(SPH(k,.5,0xffffff,0,0,0,0xcccccc,.4));const sun=SPH(k,6,0xfff4c0,24,34,-60,0xffe080);
    k.ticks.push(T=>{tank.position.y=10+Math.sin(T*.6)*.3;tank.rotation.z=Math.sin(T*.5)*.02;j1.position.set(-14+Math.sin(T*.7)*.4,5.4+Math.sin(T*.9)*.25,-8);j1.rotation.y=PI;j2.position.set(-30,8+Math.sin(T*.6)*.5,-24);j2.rotation.y=PI;j3.position.set(14,6.5+Math.sin(T*.5+1)*.5,-24);j3.rotation.y=PI;
      stream.forEach((s,i)=>{const t=(T*1.6+i/12)%1;s.position.set(-10-t*3.4,9.2-t*3.4+1.2,-12+t*4*0-(-.4));s.position.z=-12+t*3.6*0.0-.0;s.position.z=-8+(-4)*(1-t)*0-0});
      trail.forEach((s,i)=>{const j=i%3,t=((T*.8+i/10)%1);const src=[j1,j2,j3][j];s.position.set(src.position.x-3-t*20,src.position.y,src.position.z);s.material.opacity=.4*(1-t)})});GFIN(k)});

  /* ---- 장교 · 사관학교 분열 훈련 (1-2) ---- */
  W('off_cadet_drill',()=>{const k=init(GK('off_cadet_drill',70,50,24,0x6a7a4a,0x8ac0f0,0x3a4a3a,'grass',{pos:[10,7,26],look:[0,2,-6]},{hemi:.95,sun:.8},0x8ac0f0,{x:0,y:0,z:14,yaw:PI}));OPEN(k,['#3a7ad8','#8ac0f0','#f0e8d0']);FLOOR(k,160,130,0x6a8a4a);
    k.B(60,.05,30,0xb8a888,0,.03,-6,{ns:true});/* 연병장 */
    /* 생도 대열 (제복) */
    const cad=[];for(let r=0;r<6;r++)for(let c=0;c<14;c++)cad.push({x:-14+c*2,z:-18+r*2.2,yaw:0,top:0xf4f4f6,bottom:0x1a2a4a,cap:0xf4f4f6});PEOPLE(k,cad,{anim:'still'});
    /* 사관학교 본관 + 시계탑 + 국기 게양대 + 사열대 */
    k.B(46,10,8,0xd8d0c0,0,5,-34);k.B(8,18,8,0xe8e0d0,0,9,-34);for(let i=0;i<12;i++)k.B(1.6,2.4,.1,0x3a5a7a,-20+i*3.6,5,-29.9,{ns:true});k.sign('육군 사관학교',0,12.5,-29.8,10,1.2,'#fff','#1a2a4a',34);
    k.B(.3,16,.3,0xcfcfd8,24,8,-6);k.flag(24,-6,'#fff','#c83a3a',16);k.B(10,1.4,3,0xf4f4f0,0,.7,12);k.B(10.2,.1,3.2,0xc8283a,0,1.44,12,{ns:true});
    for(let i=0;i<4;i++)k.npc(-3+i*2,12.6,PI,'idle',true,40+i*3,DRESS());
    k.npc(0,-12.4,0,'preach',true,35,GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,cap:0xf4f4f6}));
    const band=[];for(let i=0;i<12;i++)band.push({x:-26+(i%6)*1.6,z:2+Math.floor(i/6)*1.6,yaw:0,top:0x1a2a6a,bottom:0xf4f4f6,cap:0xf4f4f6});PEOPLE(k,band,{anim:'jack'});
    const flagm=G(k,.4,.3,.04,0xffffff,0,0,0);flagm.visible=false;const bird=[];for(let i=0;i<5;i++)bird.push(G(k,.4,.1,.2,0xffffff,0,0,0));
    k.ticks.push(T=>{bird.forEach((b,i)=>b.position.set(-40+((T*3+i*17)%90),22+Math.sin(T+i)*2,-30))});GFIN(k)});

  /* ---- 장교 · 모래판 전술 토의 (2) ---- */
  W('off_sandtable',()=>{const k=init(GK('off_sandtable',30,24,10,0x6a5a42,0x4a5a4a,0x2a3a2a,'wood',{pos:[8,8,14],look:[0,1.5,-1]},{hemi:.8,sun:.4},0x2a3a2a,{x:0,y:0,z:8,yaw:PI}));const zb=k.zb;
    /* 지형 모래판 : 산 · 강 · 도로 · 부대 표식 */
    k.B(14,.9,9,0x5a4a32,0,.45,-1);const sand=k.B(13.4,.2,8.4,0xc8a868,0,.95,-1);for(let i=0;i<6;i++)k.M(new THREE.ConeGeometry(1+(i%3)*.5,1.4+(i%2),5),0x6a8a4a,-5+i*2,1.6,-3+((i*7)%5)*.6,0x0a1a0a);
    k.B(1.2,.06,8.4,0x3a7ac8,2,1.07,-1,{ns:true});k.B(.4,.05,8,0x8a8a92,-2,1.07,-1,{ns:true});
    const pins=[];for(let i=0;i<10;i++){pins.push(k.B(.5,.4,.5,i<5?0x3a6ae8:0xe8403a,-5+i*1.1,1.3,-2+(i%3)*1.4))}
    /* 둘러선 장교들 + 지휘봉 */
    const pos=[[-6,2],[-3,3.2],[0,3.4],[3,3.2],[6,2],[-7.8,-1],[7.8,-1],[-5,-4.4],[5,-4.4]];pos.forEach(([x,z],i)=>k.npc(x,z,Math.atan2(-x,-(z+1))+PI,i%3===0?'preach':'idle',i%4!==3,28+i*2,i<5?ARMY():DRESS()));
    k.B(.08,.08,2.4,0xc8a060,2.6,1.6,.4);k.lamp(0,8,0,0xffe8c8,1.1,24);k.sign('작전 지도 토의 · 모의 전술',0,7,zb+.2,10,1,'#ffd23f','#14201a',32);
    canvasPlane(7,4,280,160,(c,w,h)=>{c.fillStyle='#1a2a1a';c.fillRect(0,0,w,h);c.strokeStyle='#6aff8a';c.lineWidth=3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(20,30+i*22);c.bezierCurveTo(90,10+i*30,180,60+i*10,260,20+i*24);c.stroke()}},k.root,-9,4.5,zb+.3,0);
    k.ticks.push(T=>{pins.forEach((p,i)=>{p.position.x=-5+i*1.1+(i<5?Math.sin(T*.5+i)*.15:-Math.sin(T*.5+i)*.15)})});GFIN(k)});

  /* ---- 장교 · 🌊 합동 상륙 훈련 사열 (4 · 웅장) ---- */
  W('off_joint_landing',()=>{const k=init(GK('off_joint_landing',120,90,50,0xc8b888,0x8ac0f0,0x3a4a5a,'sand',{pos:[22,14,44],look:[0,4,-18]},{hemi:1,sun:.95},0x8ac0f0,{x:0,y:0,z:20,yaw:PI}));OPEN(k,['#2a6ad8','#8ac8f4','#f0ecd8']);
    /* 해안 + 바다 */
    const sea=k.M(new THREE.PlaneGeometry(400,200),0x14508a,0,.05,-130,0x061c30);sea.rotation.x=-PI/2;FLOOR(k,300,70,0xd8c898,.04).position.z=22;
    /* 함정 대열 */
    const ships=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(-50+i*34,.3,-70-(i%2)*14);k.root.add(g);bx(g,30,4,6,0x7a7e86,0,1,0);bx(g,9,5,4,0x8a8e96,3,5,0);bx(g,1,5,1,0x8a8e96,3,9,0);bx(g,7,1.4,3,0x6a6e76,-9,3,0);ships.push(g)}
    /* 상륙정 + 상륙하는 병력 + 전차 */
    const boats=[];for(let i=0;i<5;i++){const g=new THREE.Group();k.root.add(g);bx(g,7,1.4,3,0x4a5a3a,0,.6,0);bx(g,.4,1.2,3,0x3a4a2a,3.5,1.4,0);for(let j=0;j<4;j++)bx(g,.6,1.2,.6,0x3a4a2a,-2+j*1.2,1.8,0);boats.push(g)}
    const tanks=[];for(let i=0;i<6;i++){const g=new THREE.Group();k.root.add(g);bx(g,5,1.2,3,0x4a5a3a,0,.8,0);bx(g,2.4,.9,2,0x3a4a2a,-.4,1.7,0);bx(g,3.6,.3,.3,0x2a3a1a,1.8,1.8,0);bx(g,5.4,.5,.4,0x2a2a2a,0,.3,1.5);bx(g,5.4,.5,.4,0x2a2a2a,0,.3,-1.5);tanks.push(g)}
    const sold=[];for(let i=0;i<30;i++)sold.push({x:-40+(i%15)*5.4,z:8+Math.floor(i/15)*2,yaw:PI,top:0x4a5a3a,bottom:0x3a4a2a,cap:0x3a4a2a});PEOPLE(k,sold,{anim:'jack'});
    /* 헬기 편대 + 연막 + 포격 불꽃 + 지휘 단상 */
    const hel=[];for(let i=0;i<5;i++){const g=new THREE.Group();k.root.add(g);bx(g,3.2,1.2,1.4,0x3a4a3a,0,0,0);bx(g,3,.3,.3,0x3a4a3a,2.6,.2,0);const r=new THREE.Group();r.position.y=.8;g.add(r);bx(r,8,.05,.3,0x14141a,0,0,0);bx(r,.3,.05,8,0x14141a,0,0,0);hel.push({g,r})}
    const smoke=[];for(let i=0;i<24;i++)smoke.push(SPH(k,3,[0xe8403a,0xf4f4f0,0x3aa8e8,0xf4d83a][i%4],0,0,0,0x303030,.5));
    for(let i=0;i<5;i++)FW(k,-40+i*20,22+(i%2)*6,-60,[0xff8a2a,0xffd23f,0xff4a4a][i%3],2.8,i*.5,9);
    k.B(16,3,6,0xf4f4f0,0,1.5,26);k.B(16.2,.2,6.2,0xc8283a,0,3.1,26,{ns:true});k.B(.4,6,.4,0xd8d8e0,-7.6,6,24);k.B(.4,6,.4,0xd8d8e0,7.6,6,24);k.B(16.4,.5,6.4,0x2a3a5a,0,9,26);for(let i=0;i<7;i++)k.npc(-6+i*2,26.8,PI,'idle',i%3!==0,45+i,DRESS());
    k.sign('연합 합동 상륙 훈련 · 사열',0,15,26,20,1.4,'#fff','#1a3a6a',46);for(let i=0;i<8;i++)k.flag(-34+i*10,20,'#fff','#c83a3a',9);
    k.ticks.push(T=>{ships.forEach((s,i)=>s.position.y=.3+Math.sin(T*.6+i)*.25);boats.forEach((b,i)=>{const t=((T*.07+i*.2)%1);b.position.set(-44+i*22,.5+Math.sin(T*2+i)*.1,-52+t*60);b.rotation.y=PI/2*0});tanks.forEach((t,i)=>{const u=((T*.05+i*.16)%1);t.position.set(-40+i*15,0,2+u*14-14*0);t.position.z=-4+u*20;t.rotation.y=-PI/2*0});hel.forEach((h,i)=>{h.g.position.set(-60+((T*5+i*22)%130),18+(i%2)*3,-30+(i-2)*4);h.g.rotation.y=PI;h.r.rotation.y=T*20});smoke.forEach((s,i)=>{const t=(T*.3+i/24)%1;s.position.set(-30+i*2.6,t*10,-54+Math.sin(i)*4);s.material.opacity=.5*(1-t)})});GFIN(k)});

  /* ---- 부사관 · 총기 분해 수입 (1) ---- */
  W('nco_rifle_clean',()=>{const k=init(GK('nco_rifle_clean',26,20,9,0x7a6a52,0x6a7a5a,0x3a4a2a,'wood',{pos:[7,6,12],look:[0,1.2,-2]},{hemi:.8,sun:.4},0x3a4a2a,{x:0,y:0,z:7,yaw:PI}));const zb=k.zb;
    /* 긴 작업대 + 분해된 총 + 청소 도구 */
    k.B(18,.12,3.2,0x6a4a2a,0,.9,-1);for(const x of[-8,8])for(const z of[-2,0])k.B(.2,.9,.2,0x4a3a22,x,.45,z,{ns:true});
    for(let i=0;i<4;i++){const x=-6.6+i*4.2;k.B(1.6,.12,.3,0x2a2a32,x,1,-1.8,{ns:true});k.B(.9,.12,.2,0x3a3a42,x-.2,1.02,-1,{ns:true});k.B(.3,.3,.1,0x4a4a52,x+.6,1.06,-.4,{ns:true});k.B(.5,.4,.2,0x1a1a22,x+1.1,1.08,-1.4,{ns:true});G(k,.04,.5,.04,0xd8b84a,x-.6,1.1,-.2)}
    /* 병사 4명이 앉아 닦는 중 + 부사관 */
    for(let i=0;i<4;i++)addNpc(k.o,-6.6+i*4.2,1.6,PI,{pose:'sit',age:20+i,male:true,outfit:ARMY()});k.B(18,.1,.8,0x5a3a22,0,.6,2,{ns:true});
    k.npc(8,-5,PI*.8,'preach',true,34,GKOUT(0x4a5a3a,0x3a4a2a,{jacket:0x4a5a3a,cap:0x14141a}));
    /* 벽 : 총기 보관함 · 구호 · 시계 */
    for(let i=0;i<6;i++){k.B(1.2,3,.5,0x3a4a3a,-11+i*1.5,1.5,zb+.3);G(k,.8,.12,.04,0x6aff8a,-11+i*1.5,2.8,zb+.6)}k.sign('총은 병사의 생명  ·  오늘의 수입',4,6.4,zb+.2,10,1,'#ffd23f','#2a3a2a',32);
    k.lamp(0,7,0,0xfff4d8,1.1,20);const pt=[];for(let i=0;i<8;i++)pt.push(G(k,.06,.06,.06,0xffffff,0,0,0));
    k.ticks.push(T=>{pt.forEach((p,i)=>p.position.set(-8+Math.sin(T*.3+i)*8,2+((i*1.3+T*.2)%5),-2+Math.cos(T*.4+i)*3))});GFIN(k)});

  /* ---- 부사관 · 야간 경계 근무 (3) ---- */
  W('nco_night_guard',()=>{const k=init(GK('nco_night_guard',60,46,24,0x2a3a2a,0x0a1424,0x1a2a1a,'grass',{pos:[10,8,22],look:[0,3,-8]},{hemi:.6,sun:.2},0x0a1020,{x:0,y:0,z:10,yaw:PI}));OPEN(k,['#02040c','#0a1432','#1a2a4a']);FLOOR(k,150,130,0x1e3022);
    /* 철조망 울타리 + 초소 + 서치라이트 */
    const fence=new THREE.Mesh(new THREE.BoxGeometry(80,4,.05),new THREE.MeshBasicMaterial({color:0x8a9ab0,transparent:true,opacity:.28,wireframe:true}));fence.position.set(0,2,-14);k.root.add(fence);for(let i=0;i<14;i++)k.B(.2,4.4,.2,0x4a4e56,-36+i*5.5,2.2,-14,{ns:true});
    k.B(7,.5,7,0x3a3e46,-14,5,-6);for(const [x,z] of[[-16.8,-8.8],[-11.2,-8.8],[-16.8,-3.2],[-11.2,-3.2]])k.B(.4,5,.4,0x3a3e46,x,2.5,z,{ns:true});k.B(8,.5,8,0x2a2e36,-14,9.4,-6);k.B(7,3.2,.2,0x4a5a3a,-14,7,-9.5);G(k,5,.6,.1,0xffe8a0,-14,7.6,-9.3);
    const sl=new THREE.SpotLight(0xfff4d8,2.6,70,.3,.4);sl.position.set(-14,9,-6);const tg=new THREE.Object3D();k.root.add(tg);sl.target=tg;k.root.add(sl);const beam=GBEAM(k,0,0,0,0xfff4d8,36,3.6);beam.material.opacity=.18;
    /* 근무자 + 사수 + 초소 불빛 + 눈 대신 반딧불 */
    k.npc(-14,-5,PI*.1,'idle',true,26,GKOUT(0x3a4a2a,0x3a4a2a,{jacket:0x3a4a2a,cap:0x14141a}));k.npc(-6,4,PI*.7,'preach',true,36,GKOUT(0x4a5a3a,0x3a4a2a,{jacket:0x4a5a3a,cap:0x14141a}));
    for(let i=0;i<3;i++)k.B(.9,.7,.9,0x2a3a2a,10+i*1.4,.35,-6,{ns:true});const pat=[];for(let i=0;i<2;i++){const m=MAN(k,0x3a4a2a,0x2a3a1a);pat.push(m)}
    for(let i=0;i<30;i++)SPH(k,.12,0xd8ff8a,-30+(i*13)%60,.8+(i%4)*.5,-20+(i*7)%40,0xaaff4a,.8);
    const stars=[];for(let i=0;i<60;i++)stars.push(G(k,.2,.2,.04,0xffffff,-70+(i*29)%140,24+(i%9)*3,-60));const moon=SPH(k,3.4,0xf4f0d8,26,30,-60,0xe8e0b0);
    k.ticks.push(T=>{const a=Math.sin(T*.5)*1.3;tg.position.set(-14+Math.sin(a)*26,0,-6-Math.cos(a)*26);beam.position.set((-14+tg.position.x)/2,3.5,(-6+tg.position.z)/2);beam.lookAt(tg.position);beam.rotateX(PI/2);
      pat.forEach((m,i)=>{const t=(T*.12+i*.5)%1;m.g.position.set(-30+t*60,0,-11+i*1.4);m.g.rotation.y=PI/2;const s=Math.sin(T*6+i);m.lL.rotation.x=s*.6;m.lR.rotation.x=-s*.6;m.aL.rotation.x=-s*.4;m.aR.rotation.x=s*.4});stars.forEach((s,i)=>s.visible=Math.sin(T*2+i*1.7)>-.5)});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{sf_rappel:'헬기 레펠 강하 훈련',jet_centrifuge:'G 내성 원심분리기',jet_night_land:'야간 항모 착함',jet_air_refuel:'공중 급유',off_cadet_drill:'사관학교 분열 훈련',off_sandtable:'모래판 전술 토의',off_joint_landing:'합동 상륙 훈련 사열',nco_rifle_clean:'총기 분해 수입',nco_night_guard:'야간 경계 근무'});
})();
