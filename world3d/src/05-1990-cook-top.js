/* ===== 👨‍🍳 요리 4단계·5단계 전용: 새로운 장소 =====
 * cook_palace  (4) 천년 궁궐 수라간 국빈 만찬 — 달밤 전각과 청사초롱, 김 오르는 가마솥, 12첩 반상을 든 요리사 행렬, 신선로, 12개국 정상
 * cook_desert  (5) 사막 별빛 만찬 — 모래언덕 위 100m 긴 식탁, 거대한 장작 화로의 통구이, 등불 수백 개, 은하수, 낙타 행렬, 드론이 그리는 셰프 모자
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('cook-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};

  /* ===================== 🏯 천년 궁궐 수라간 국빈 만찬 (4) ===================== */
  W(()=>{const k=init(GK('cook_palace',50,40,20,0xc8b898,0x0a0e24,0xa89878,'concrete',{pos:[11,6.4,13],look:[-2,2.6,-5]},{hemi:.6,sun:.25},0x05081a,{x:2,y:0,z:2.6,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#02040e','#0a1030','#2a2a5a']);
    const moon=k.M(new THREE.SphereGeometry(2.4,20,14),0xfff4d8,16,18,-40,0xe8dcb8);
    /* 한옥 전각: 기단 · 붉은 기둥 · 단청 띠 · 기와 지붕 (처마가 휘어 오름) */
    const HALL=(x,z,w,d,h,s)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s||1);k.root.add(g);const HB=Bx(g);HB(w+1.4,.8,d+1.4,0xc8c0b0,0,.4,0);
      for(let i=0;i<6;i++)for(const sz of[-1,1])HB(.35,h,.35,0xa83a2a,-w/2+i*w/5,.8+h/2,sz*d/2);HB(w,.5,d,0x3a8a7a,0,.8+h+.25,0);HB(w+.2,.18,d+.2,0xe8c040,0,.8+h+.05,0,{ns:true});
      const roof=new THREE.Mesh(new THREE.CylinderGeometry(.01,1,1,4,1),new THREE.MeshLambertMaterial({color:0x2a2a32}));roof.scale.set((w+3.4)*.72,2.4,(d+3)*.72);roof.rotation.y=PI/4;roof.position.y=.8+h+1.6;g.add(roof);
      for(const sx of[-1,1])for(const sz of[-1,1]){const t=HB(.6,.2,.6,0x2a2a32,sx*(w/2+1.4),.8+h+.6,sz*(d/2+1.3));t.rotation.z=sx*.4}
      const win=[];for(let i=0;i<4;i++){const w2=new THREE.Mesh(new THREE.PlaneGeometry(w/5-.4,h*.6),new THREE.MeshBasicMaterial({color:0xffd88a}));w2.position.set(-w/2+w/10+i*w/5+w/10,.8+h*.5,d/2+.01);g.add(w2);win.push(w2)}return win};
    const w1=HALL(-6,-12,14,6,4,1.1);const w2=HALL(12,-14,10,5,3.4,.9);
    k.sign('국빈 만찬 · 12개국 정상',-6,8.6,-8.3,8,.8,'#ffe8a0','#5a1a1a',36);
    /* 마당 등불 · 청사초롱 줄 */
    const lan=[];for(let i=0;i<24;i++){const x=-20+i*1.8,y=4.6-Math.sin(i/23*PI)*.8;lan.push(G(k,.3,.42,.3,i%2?0x3a6ae8:0xe83a3a,x,y,-4));G(k,.32,.08,.32,0xffe8a0,x,y+.25,-4)}
    for(const x of[-21,21])B(.12,5,.12,0x5a3a2a,x,2.5,-4,{ns:true});
    for(let i=0;i<8;i++){const x=-16+i*4.6;B(.5,.9,.5,0x8a8a82,x,.45,4);lan.push(G(k,.4,.5,.4,0xffc870,x,1.2,4))}
    /* 수라간 (지붕 있는 부엌): 큰 가마솥 4개 · 김 · 아궁이 불 */
    const SG=new THREE.Group();SG.position.set(2,0,-2);k.root.add(SG);const SB=Bx(SG);SB(12,.3,5,0xb8a888,0,.15,0);for(let i=0;i<4;i++)for(const sz of[-1,1])SB(.3,3.4,.3,0x8a4a2a,-5.6+i*3.7,1.85,sz*2.3);SB(12.6,.2,5.6,0x2a2a32,0,3.6,0);
    const steam=[],fires=[];for(let i=0;i<4;i++){const x=2-4.5+i*3,z=-2.6;B(1.6,.8,1.6,0x8a7a6a,x,.55,z);k.M(new THREE.SphereGeometry(.8,14,8,0,PI*2,PI/2,PI/2),0x2a2a2a,x,1.2,z);k.M(new THREE.CylinderGeometry(.85,.85,.08,16),0x3a3a3a,x,1.22,z);
      fires.push(G(k,.6,.3,.08,0xff7a1a,x,.4,z+.82));for(let j=0;j<4;j++)steam.push({m:SPH(k,.35,0xffffff,x,1.6,z,0x505050,.45),ph:(i*.25+j*.25)%1,x,z})}
    /* 12첩 반상 행렬: 상을 든 궁중 요리사들이 전각으로 줄지어 간다 */
    const COOK=(i)=>GKOUT(0xf4f4f0,0xf4f4f0,{jacket:[0xf4f4f0,0xe8e0c8][i%2],cap:0xf4f4f0,shoe:0x3a2a1a});
    const trays=[];for(let i=0;i<6;i++){const p=addNpc(k.o,0,0,0,{job:'요리',pose:'carry',age:24+i*3,male:i%3!==1,outfit:COOK(i)});const t=new THREE.Group();k.root.add(t);Bx(t)(1,.08,.7,0x8a2a1a,0,0,0);for(let j=0;j<6;j++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.08,10),new THREE.MeshLambertMaterial({color:[0xe8e4d8,0xd8a040,0x3a8a4a,0xc8402a][j%4]}));b.position.set(-.3+(j%3)*.3,.08,-.15+Math.floor(j/3)*.3);t.add(b)}trays.push({p,t,ph:i/6})}
    /* 신선로 (가운데 굴뚝에서 불빛) · 구절판 · 요리사들 */
    B(3,.1,1.6,0x6a3a1a,5,1,2.4);k.M(new THREE.CylinderGeometry(.06,.4,.5,12),0xd8b048,4.4,1.3,2.4,0x4a3008);const sx=G(k,.08,.12,.08,0xff8a2a,4.4,1.62,2.4);
    const gj=k.M(new THREE.CylinderGeometry(.4,.4,.12,8),0x8a1a1a,5.6,1.12,2.4,0x200404);for(let i=0;i<8;i++){const a=i/8*PI*2;k.M(new THREE.BoxGeometry(.18,.04,.18),[0xf4d23a,0x3a8a4a,0xc8402a,0xf4f4ee][i%4],5.6+Math.cos(a)*.25,1.2,2.4+Math.sin(a)*.25)}
    for(const [x,z,y] of[[-1,0,PI*.9],[4,-.4,PI],[7.4,1,-2.4]])k.npc(x,z,y,'stir',x<0,36,COOK(x>0?1:0));
    /* 정상들 실루엣 (전각 안) · 경호원 */
    const vip=[];for(let i=0;i<12;i++)vip.push({x:-11.6+i*1,y:.8,z:-11,yaw:0,top:[0x14141a,0x2a3a5a,0xc8283a,0xf4f4f6][i%4],bottom:0x14141a,ph:i});PEOPLE(k,vip,{anim:'still'});
    for(const x of[-12,0])k.npc(x,-7.6,0,'idle',true,36,GKOUT(0x0a0a0e,0x0a0a0e,{jacket:0x0a0a0e,tie:0x0a0a0e}));
    k.ticks.push(T=>{w1.concat(w2).forEach((w,i)=>w.material.color.setHSL(.11,.8,.62+.08*Math.sin(T*1.5+i)));lan.forEach((l,i)=>l.position.y+=Math.sin(T*1.4+i)*.002);
      fires.forEach((f,i)=>f.scale.y=.7+.5*Math.abs(Math.sin(T*8+i)));sx.scale.y=.8+.4*Math.abs(Math.sin(T*7));gj.rotation.y=T*.3;
      steam.forEach(o=>{const q=(T*.35+o.ph)%1;o.m.position.set(o.x+Math.sin(q*5+o.ph*9)*.4,1.6+q*3.6,o.z);o.m.scale.setScalar(.8+q*2.4);o.m.material.opacity=.45*(1-q)});
      trays.forEach(o=>{/* 수라간 남쪽 마당을 따라 서쪽으로 갔다가 수라간 서쪽 길로 전각을 향해 올라간다(수라간 안을 가로지르지 않는다) */const q=(T*.06+o.ph)%1,L1=21,L2=8.1,d=q*(L1+L2);let x,z,yw;if(d<L1){x=12-d;z=3.3;yw=-PI/2}else{x=-9;z=3.3-(d-L1);yw=PI}
      o.p.g.position.set(k.o.cx+x,0,z);o.p.g.rotation.y=yw;o.t.position.set(x+Math.sin(yw)*.45,1.36,z+Math.cos(yw)*.45);o.t.rotation.y=yw})});GFIN(k)});

  /* ===================== 🏜️ 사막 별빛 만찬 (5) ===================== */
  W(()=>{const k=init(GK('cook_desert',70,56,30,0xd8a868,0x0a0a2a,0xc89858,'concrete',{pos:[12,7,16],look:[-3,2.4,-6]},{hemi:.6,sun:.2},0x05051a,{x:2,y:0,z:4.6,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#02020e','#0a0a2a','#3a2a4a','#8a4a3a']);
    /* 모래언덕 · 은하수 · 달 */
    for(let i=0;i<10;i++){const d=k.M(new THREE.SphereGeometry(10+(i%3)*4,20,10,0,PI*2,0,PI/2),[0xc8985a,0xb8884a,0xd8a868][i%3],-50+i*11,-2,-34-(i%2)*10,0x2a1a0a);d.scale.y=.35}
    for(let i=0;i<150;i++){const t=i/150;G(k,.3,.3,.3,[0xffffff,0xd8c8ff,0xffe8c8][i%3],-70+t*140+((i*7)%5),20+Math.sin(t*3)*8+((i*13)%9)-4,-60-((i*11)%9))}
    for(let i=0;i<80;i++)G(k,.2,.2,.2,0xffffff,-60+(i*37)%120,14+((i*13)%26),-55-(i%6));
    k.M(new THREE.SphereGeometry(2.4,20,14),0xfff4d8,24,22,-58,0xe8dcb8);
    /* 100m 긴 식탁 · 흰 식탁보 · 촛불 · 손님 */
    const T0=-6;B(46,.12,2.4,0xf4f0e8,-6,.9,T0);for(let i=0;i<12;i++)B(.12,.86,.12,0x6a4a2a,-28+i*4,.44,T0,{ns:true});
    const candles=[];for(let i=0;i<30;i++){const x=-28.5+i*1.55;B(.08,.3,.08,0xfff8e8,x,1.1,T0,{ns:true});candles.push(G(k,.08,.14,.08,0xffc060,x,1.32,T0))}
    for(let i=0;i<18;i++){k.M(new THREE.CylinderGeometry(.36,.36,.03,16),0xf4f4f6,-27+i*2.6,.98,T0-.7);k.M(new THREE.CylinderGeometry(.36,.36,.03,16),0xf4f4f6,-27+i*2.6,.98,T0+.7)}
    const guests=[];for(let i=0;i<36;i++){const s=i%2?1:-1;guests.push({x:-27+Math.floor(i/2)*2.6,z:T0+s*1.6,yaw:s>0?PI:0,top:[0x14141a,0xc8283a,0xf4f4f6,0x1a3a8a,0xd8b048,0x5a1a6a][i%6],bottom:0x14141a,ph:i})}PEOPLE(k,guests,{anim:'cheer'});
    /* 등불 줄 (수백 개) · 모래 위 랜턴 */
    const lan=[];for(let r=0;r<3;r++)for(let i=0;i<30;i++){const x=-30+i*2.1,y=4.2+r*.4-Math.sin(i/29*PI)*.8,z=T0-3+r*3;lan.push(G(k,.22,.28,.22,[0xffb84a,0xff8a3a,0xffd88a][(i+r)%3],x,y,z))}
    for(let i=0;i<16;i++){const x=-30+i*4;B(.06,4.4,.06,0x5a3a2a,x,2.2,T0-3,{ns:true});B(.06,4.4,.06,0x5a3a2a,x,2.2,T0+3,{ns:true})}
    /* 거대한 장작 화로 + 통구이 꼬치 · 불꽃 · 불티 */
    const FX=-13,FZ=2;k.M(new THREE.CylinderGeometry(2.2,1.8,1.2,20),0x3a3a3a,FX,.6,FZ);const flames=[0,1,2,3].map(i=>k.M(new THREE.ConeGeometry(1.2-i*.22,2.4-i*.3,12),[0xff4a0a,0xff8a1a,0xffc04a,0xfff0a0][i],FX+(i%2?.3:-.3),2+i*.1,FZ,[0xff3a0a,0xff6a1a,0xffa02a,0xffe08a][i]));
    const fireL=new THREE.PointLight(0xff8a3a,3,30);fireL.position.set(FX,3,FZ);k.root.add(fireL);
    for(const s of[-1,1])B(.2,3.4,.2,0x2a2a2a,FX+s*2.4,1.7,FZ,{ns:true});const spit=B(5,.1,.1,0x8a8a92,FX,3.3,FZ,{ns:true});const roast=SPH(k,.8,0xa8501a,FX,3.3,FZ,0x401808);roast.scale.set(1.8,.9,.9);
    const emb=[];for(let i=0;i<24;i++)emb.push({m:G(k,.08,.08,.08,0xffb84a,0,0,0),ph:i/24});
    /* 셰프 팀 (흰 옷 · 높은 모자) */
    const CHEF=()=>GKOUT(0xf4f4f6,0x2a2a32,{jacket:0xf4f4f6,cap:0xf4f4f6});for(const [x,z,y] of[[-15,-.2,-2.4],[-10.4,.4,-2.2],[-14.4,4.6,-2.8],[-1,1.6,2.8]])k.npc(x,z,y,'stir',true,32,CHEF());
    /* 낙타 행렬 (언덕 능선) */
    const camels=[];for(let i=0;i<5;i++){const g=new THREE.Group();g.scale.setScalar(.9);k.root.add(g);const CB=Bx(g);CB(1.6,.8,.6,0xc89858,0,1.6,0);CB(.6,.5,.55,0xb8884a,0,2.2,0);CB(.3,1,.3,0xc89858,.9,2,0);CB(.4,.3,.3,0xc89858,1.1,2.5,0);for(const [x,z] of[[-.6,.2],[-.6,-.2],[.6,.2],[.6,-.2]])CB(.16,1.2,.16,0xb8884a,x,.6,z);camels.push(g)}
    /* 드론 수백 대: 셰프 모자 → 별 (밤하늘) */
    const N=160,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.18,6,4),new THREE.MeshBasicMaterial({color:0xffffff}),N);im.frustumCulled=false;k.root.add(im);const d=new THREE.Object3D();
    const hat=[],star=[];for(let i=0;i<N;i++){const t=i/N;
      if(i<100){const a=t/(100/N)*PI*2;const cx=[[-4,0],[0,1.5],[4,0]][i%3];hat.push([cx[0]+Math.cos(a)*3.2,22+cx[1]+Math.sin(a)*2.6])}else{const u=(i-100)/60;hat.push([-4.5+u*9,16])}
      const a=t*PI*2,r=(i%2?7:3);const b=a*5;star.push([Math.cos(a)*(4+Math.abs(Math.sin(a*2.5))*4),20+Math.sin(a)*(4+Math.abs(Math.sin(a*2.5))*4)])}
    k.sign('세계 최고 셰프 특별 만찬 · 사막 별빛 100인 정찬',-4,10,-24,22,1.4,'#ffd88a','#05051a',56);
    k.ticks.push(T=>{flames.forEach((f,i)=>{f.scale.set(1+.1*Math.sin(T*11+i),.8+.35*Math.abs(Math.sin(T*7+i*1.7)),1)});fireL.intensity=2.6+.8*Math.sin(T*9);spit.rotation.x=T*.8;roast.rotation.x=T*.8;
      emb.forEach(o=>{const q=(T*.4+o.ph)%1;o.m.position.set(FX+Math.sin(o.ph*30+T)*q*1.6,2.4+q*7,FZ+Math.cos(o.ph*20)*q*1.2);o.m.visible=q<.9});
      candles.forEach((c,i)=>c.scale.y=.8+.3*Math.abs(Math.sin(T*6+i*1.3)));lan.forEach((l,i)=>l.position.y+=Math.sin(T*1.2+i)*.002);
      camels.forEach((c,i)=>{const x=-40+((T*1.2+i*3.2)%80);c.position.set(x,2.6+Math.sin(x*.12)*1.2,-26);c.rotation.y=0;c.position.y+=Math.abs(Math.sin(T*3+i))*.1});
      const cyc=(T*.08)%1,m=cyc<.45?0:cyc<.55?(cyc-.45)/.1:cyc<.9?1:1-(cyc-.9)/.1;for(let i=0;i<N;i++){const a=hat[i],b=star[i];d.position.set(a[0]+(b[0]-a[0])*m-4,a[1]+(b[1]-a[1])*m+Math.sin(T*2+i)*.05,-20);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true});GFIN(k)});
})();
