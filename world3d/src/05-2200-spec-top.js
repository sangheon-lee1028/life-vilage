/* ===== 🪖 특수부대(특수전 사령관) 4·5단계 장면 3개 =====
 * spec_halo     (4·5) 고도 9,000m 야간 고공 강하 — 수송기 뒤 문이 열리고, 산소마스크 쓴 대원들이 차례로 구름바다 아래로 뛰어내린다, 붉은 조명 · 별 · 둥근 지평선
 * spec_tanker   (5)   한밤 해상 인질 구출 — 거대한 유조선 갑판으로 헬기 줄타기 강하, 고속정 침투, 탐조등과 조명탄, 구출된 선원들
 * spec_mountain (5)   산속 비밀 특수전 사령부 — 폭포 뒤로 열리는 거대한 방폭문, 붉은 터널 안 헬기 격납고, 경례로 맞이하는 대원들
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('spec-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const OP=()=>GKOUT(0x2a2e26,0x2a2e26,{jacket:0x1a1e16,cap:0x14141a,shoe:0x0a0a0a});
  const HELI=(k,col)=>{const g=new THREE.Group();k.root.add(g);const HB=Bx(g);HB(4,1.6,1.8,col||0x1a1e16,0,0,0);HB(4,.4,.4,col||0x1a1e16,3.4,.3,0);HB(.2,1.2,.6,col||0x1a1e16,5.3,.8,0);const rot=new THREE.Group();rot.position.y=1.1;g.add(rot);Bx(rot)(9,.06,.3,0x2a2a2a,0,0,0);Bx(rot)(.3,.06,9,0x2a2a2a,0,0,0);return{g,rot}};

  /* ===================== 🪂 고도 9,000m 야간 고공 강하 (4·5) ===================== */
  W(()=>{const k=init(GK('spec_halo',60,50,40,0x2a2e26,0x02040e,0x1a1e16,'concrete',{pos:[0,3.2,10.4],look:[0,1.4,-8]},{hemi:.35,sun:.05},0x02040e,{x:0,y:0,z:4.6,yaw:PI}));const{B,M}=k;
    OPEN(k,['#000008','#020820','#0a1a40','#3a5a8a']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 수송기 화물칸 (둥근 동체 · 붉은 조명 · 열린 뒷문 램프) */
    const hull=new THREE.Mesh(new THREE.CylinderGeometry(3,3,14,24,1,true,PI*.1,PI*1.8),new THREE.MeshLambertMaterial({color:0x3a3e36,side:THREE.BackSide}));hull.rotation.x=PI/2;hull.position.set(0,2.4,6);k.root.add(hull);
    B(5.6,.2,14,0x2a2e26,0,-.1,6);const ramp=B(5.6,.2,6,0x3a3e36,0,-1.4,-3.6);ramp.rotation.x=-.45;
    const reds=[];for(let i=0;i<5;i++){reds.push(G(k,.3,.1,.3,0xff2a2a,0,5.2,10-i*2.6))}const rl=new THREE.PointLight(0xff3a2a,1.6,14);rl.position.set(0,4,4);k.root.add(rl);const go=G(k,.4,.4,.1,0x2aff4a,2,3.4,-.4);
    for(const s of[-1,1])for(let i=0;i<5;i++)B(.5,.5,1.4,0x4a4e46,s*2.4,.25,8-i*1.6);
    /* 구름바다 · 둥근 지평선 · 별 · 아래 도시 불빛 */
    const clouds=[];for(let i=0;i<30;i++){const c=SPH(k,6,0xa8b8d8,-60+(i*37)%120,-30-(i%3)*2,-40-(i*23)%80,0x101828,.85);c.scale.set(2,.4,1.4);clouds.push(c)}
    const earth=k.M(new THREE.SphereGeometry(300,48,24),0x0a1a3a,0,-330,-160,0x041020);const rim=new THREE.Mesh(new THREE.SphereGeometry(302,48,24),new THREE.MeshBasicMaterial({color:0x4a8ad8,transparent:true,opacity:.2,side:THREE.BackSide}));rim.position.copy(earth.position);k.root.add(rim);
    for(let i=0;i<200;i++)G(k,.3,.3,.3,0xffffff,-120+(i*37)%240,10+((i*13)%60),-150-(i%7)*3);
    /* 강하 대원들: 뒷문으로 달려 나가 떨어진다 (헬멧 라이트 깜빡) */
    const jumpers=[];for(let i=0;i<6;i++){const p=addNpc(k.o,0,0,0,{job:'특수부대',pose:'run',age:26+i,male:true,outfit:OP()});const lt=G(k,.12,.12,.12,0x4aff8a,0,0,0);jumpers.push({p,lt,ph:i/6})}
    for(const [x,z] of[[-1.6,6],[1.6,7]])k.npc(x,z,PI,'idle',true,30,OP());
    k.sign('작전명 「검은 하늘」 · 고도 9,000m',0,6.4,12.9,6,.6,'#ff6a5a','#0a0a0a',26).rotation.y=PI;
    k.ticks.push(T=>{const q=(T*.3)%1;reds.forEach(r=>r.visible=q<.5);go.visible=q>=.5;rl.color.setHex(q<.5?0xff3a2a:0x2aff4a);
      jumpers.forEach((j,i)=>{const p=((T*.12)+j.ph)%1;let x=(i%2?.8:-.8),y=0,z=4-p*8*1.4;if(z<-3){const f=(-3-z)/8;y=-f*f*60;z=-3-f*18;x+=Math.sin(i)*f*6}j.p.g.position.set(k.o.cx+x,y,z);j.p.g.rotation.x=z<-3?-.9:0;j.lt.position.set(x,y+1.9,z);j.lt.visible=Math.floor(T*4+i)%2===0});
      clouds.forEach((c,i)=>c.position.z=-40-(i*23)%80+((T*3)%20))});GFIN(k)});

  /* ===================== 🚢 한밤 해상 인질 구출 (5) ===================== */
  W(()=>{const k=init(GK('spec_tanker',90,70,40,0x3a2a22,0x05060e,0x2a1a12,'concrete',{pos:[26,14,24],look:[-2,6,-8]},{hemi:.4,sun:.08},0x02030a,{x:2,y:5.2,z:-4,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#01020a','#06102a','#0e1a3a']);if(k.root.children[0])k.root.children[0].visible=false;
    const sea=k.M(new THREE.PlaneGeometry(500,400),0x04081a,0,-.2,-40,0x020410);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<50;i++)gl.push(G(k,1.4,.03,.2,0x6a8aa8,-100+(i*37)%200,-.1,-100+(i*23)%160));
    /* 거대한 유조선 (붉은 선체 · 갑판 배관 · 선교) */
    B(70,5,14,0x8a2a1a,0,2.5,-6);B(70,.3,14,0x6a5a4a,0,5.1,-6);for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.3,.3,60,8),0x8a8a7a,-30+i*.0,5.6,-10+i*1.2).rotation.z=PI/2;
    B(10,10,12,0xe8e8e0,28,10,-6);B(11,.6,13,0x8a2a1a,28,15.3,-6);for(let i=0;i<4;i++)B(2,1,.1,0x2a3a5a,24+i*2.6,12,-.04,{ns:true});
    /* 헬기 3대 (줄타기 강하 · 탐조등) + 내려오는 대원 */
    const helis=[[-14,22,-6],[0,24,-4],[14,22,-7]].map(([x,y,z],i)=>{const h=HELI(k);h.g.position.set(x,y,z);const b=GBEAM(k,x,y/2+2,z,0xf4f8ff,y,3);b.material.opacity=.1;const rope=B(.05,y-5,.05,0x2a2a2a,x+.6,(y+5)/2,z,{ns:true});const op=[];for(let j=0;j<2;j++)op.push(addNpc(k.o,x+.6,z,0,{job:'특수부대',pose:'idle',y:6,age:28,male:true,outfit:OP()}));return{h,b,op,x,y,z,ph:i}});
    /* 고속정 2척 (물보라) · 조명탄 · 구출된 선원 · 갑판 대원 */
    const boats=[];for(let i=0;i<2;i++){const g=new THREE.Group();k.root.add(g);Bx(g)(6,1,2,0x1a1e16,0,.5,0);Bx(g)(2,.8,1.6,0x2a2e26,-1,1.4,0);const sp=[];for(let j=0;j<8;j++)sp.push(SPH(k,.4,0xe8f4ff,0,0,0,0x4a6a8a,.6));boats.push({g,sp,ph:i*PI})}
    const flares=[];for(let i=0;i<3;i++){const f=SPH(k,.5,0xff6a2a,0,0,0,0xff4a0a);const l=new THREE.PointLight(0xff6a2a,2,40);k.root.add(l);flares.push({f,l,ph:i/3})}
    const crew=[];for(let i=0;i<6;i++)crew.push({x:14+(i%3)*1.2,y:5.2,z:-2+Math.floor(i/3)*1.2,yaw:-PI/2,top:0xe8601a,bottom:0x2a2a32,cap:0xf4f4f0,ph:i});PEOPLE(k,crew,{anim:'wave'});
    for(const [x,z] of[[-4,-4],[0,-8],[6,-5],[-10,-7]])addNpc(k.o,x,z,PI*.5,{job:'특수부대',pose:'aim',y:5.2,age:30,male:true,outfit:OP()});
    k.sign('작전 「바다의 방패」 · 인질 24명 전원 구출',0,22,-30,18,1.4,'#4aff8a','#02030a',52);
    k.ticks.push(T=>{helis.forEach(o=>{o.h.g.position.y=o.y+Math.sin(T*1.1+o.ph)*.3;o.h.rot.rotation.y=T*20;o.b.rotation.z=Math.sin(T*.6+o.ph)*.3;o.op.forEach((p,j)=>{const q=(T*.25+j*.5+o.ph*.2)%1;p.g.position.y=o.y-1-q*(o.y-6)})});
      boats.forEach((b,i)=>{const a=T*.25+b.ph;b.g.position.set(Math.cos(a)*44,.1,10+Math.sin(a)*12);b.g.rotation.y=-a-PI/2;b.sp.forEach((s,j)=>{s.position.set(b.g.position.x-Math.cos(a+PI/2)*(3+j*.8),.3,b.g.position.z-Math.sin(a+PI/2)*(3+j*.8));s.scale.setScalar(1-j*.1)})});
      flares.forEach(o=>{const q=(T*.08+o.ph)%1;o.f.position.set(-30+o.ph*60,40-q*30,-30);o.l.position.copy(o.f.position);o.l.intensity=2*(1-q)});gl.forEach((g,i)=>g.visible=Math.sin(T*1.3+i*1.3)>0)});GFIN(k)});

  /* ===================== ⛰️ 산속 비밀 특수전 사령부 (5) ===================== */
  W(()=>{const k=init(GK('spec_mountain',70,60,40,0x3a3a36,0x1a2a3a,0x2a2a26,'concrete',{pos:[14,7,24],look:[-1,7,-12]},{hemi:.55,sun:.3},0x1a2a3a,{x:0,y:0,z:8,yaw:PI}));const{B,M}=k;
    OPEN(k,['#0a1424','#2a4060','#6a8aa8']);
    /* 거대한 바위산 · 폭포 (가운데가 갈라져 문이 보임) */
    for(const s of[-1,1]){const m=k.M(new THREE.ConeGeometry(30,44,7),0x4a4a42,s*26,20,-30,0x0a0a08);m.scale.z=.5}B(30,40,12,0x4a4a42,0,26,-30);
    const fall=[];for(let i=0;i<40;i++)fall.push({m:G(k,.5,2,.3,0xcfe8ff,-6+(i%10)*1.3,0,-23.5),ph:(i*.137)%1});const pool=k.M(new THREE.CircleGeometry(10,32),0x3a6a8a,0,.04,-18,0x0a2a3a);pool.rotation.x=-PI/2;
    const mist=[];for(let i=0;i<10;i++){const m=SPH(k,2.4,0xffffff,0,1,0,0x606070,.3);m.scale.set(2,.4,1);mist.push({m,ph:i/10})}
    /* 방폭문 (양쪽으로 열림) · 붉은 터널 · 격납고 안 헬기 */
    const doorL=B(7,12,1.4,0x6a6a62,-3.5,6,-24),doorR=B(7,12,1.4,0x6a6a62,3.5,6,-24);for(const d of[doorL,doorR])for(let i=0;i<4;i++)B(.2,12,1.5,0xd8b048,d.position.x+(i-1.5)*1.6,6,-24,{ns:true});
    B(14,14,24,0x14100e,0,7,-38);const tl=[];for(let i=0;i<10;i++){tl.push(G(k,.4,.2,.4,0xff2a2a,-5.6,12,-26-i*2.2));tl.push(G(k,.4,.2,.4,0xff2a2a,5.6,12,-26-i*2.2))}
    const h1=HELI(k);h1.g.position.set(-2.4,1.6,-34);h1.g.rotation.y=PI/2;const h2=HELI(k);h2.g.position.set(3,1.6,-42);h2.g.rotation.y=PI/2;
    /* 경례로 맞이하는 대원 대열 (도로 양옆) · 전술 차량 · 깃발 */
    const ops=[];for(const s of[-1,1])for(let r=0;r<2;r++)for(let i=0;i<10;i++)ops.push({x:s*(3+r*1.2),z:-16+i*2.2,yaw:s>0?-PI/2:PI/2,top:0x2a2e26,bottom:0x2a2e26,cap:0x14141a,ph:0});PEOPLE(k,ops,{anim:'still'});
    const salute=ops.map(p=>{const a=B(.15,.55,.15,0x2a2e26,p.x+(p.x>0?-.15:.15),1.65,p.z+(p.x>0?.0:0),{ns:true});a.rotation.z=p.x>0?.9:-.9;return a});
    for(const [x,z] of[[-10,4],[10,2]]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=x<0?.4:-.4;k.root.add(g);Bx(g)(2.4,1.4,4.6,0x2a2e26,0,1.1,0);Bx(g)(2.2,1,2,0x1a1e16,0,2.2,-.4);for(const [wx,wz] of[[-1.1,1.4],[1.1,1.4],[-1.1,-1.4],[1.1,-1.4]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.4,12),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.z=PI/2;w.position.set(wx,.5,wz);g.add(w)}}
    k.flag(-14,-14,'#14141a','#d8b048',9);k.flag(14,-14,'#2a2e26','#c8283a',9);
    k.sign('특수전 사령부 · 비밀 기지 「용의 둥지」',0,13.6,-23.2,12,1,'#d8b048','#14100e',40);
    k.ticks.push(T=>{const q=(T*.07)%1,o=q<.15?0:q<.4?(q-.15)/.25:q<.8?1:1-(q-.8)/.2;doorL.position.x=-3.5-o*6.6;doorR.position.x=3.5+o*6.6;
      fall.forEach(f=>{const p=(T*.8+f.ph)%1;f.m.position.y=24-p*24;f.m.visible=o<.5||Math.abs(f.m.position.x)>6});tl.forEach((l,i)=>l.visible=o>.2&&Math.floor(T*2+i*.5)%2===0);
      mist.forEach(m=>{const p=(T*.1+m.ph)%1;m.m.position.set(-8+m.ph*16,1+p*2,-20+p*2);m.m.material.opacity=.3*(1-p)});h1.rot.rotation.y=o>.9?T*12:0});GFIN(k)});
})();
