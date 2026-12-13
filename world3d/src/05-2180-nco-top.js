/* ===== 🎖️ 부사관(원사) 4·5단계 장면 3개 =====
 * nco_gop     (4·5) 새벽 최전방 철책 순찰 — 안개 낀 능선 철책, 경계 초소 탐조등, 줄지어 걷는 순찰조, 동트는 하늘, 철새
 * nco_flood   (4·5) 수해 마을 대민 지원 — 빗속 물에 잠긴 마을, 모래주머니 둑 쌓기, 고무보트 구조, 헬기, 주민들의 박수
 * nco_retire  (5)   원사 전역식 '30년 감사합니다' — 밤 부대 정문 길 양옆 경례하는 장병들, 불빛 터널, 꽃다발과 가족, 마지막 경례
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('nco-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const SOLD=(c)=>GKOUT(c||0x4a5a3a,0x3a4a2a,{jacket:c||0x4a5a3a,cap:0x3a4a2a,shoe:0x1a1a14});

  /* ===================== 🌫️ 새벽 최전방 철책 순찰 (4·5) ===================== */
  W(()=>{const k=init(GK('nco_gop',50,40,20,0x5a6a4a,0x6a7aa8,0x4a5a3a,'grass',{pos:[10,4.6,12],look:[-2,3,-4]},{hemi:.6,sun:.4},0x6a7aa8,{x:2,y:0,z:1,yaw:-1.6}));const{B,M}=k;
    OPEN(k,['#2a3a6a','#8a8ab8','#f0b8a0','#ffe0b8']);
    /* 겹겹 능선 · 안개 · 해 */
    for(let i=0;i<4;i++){const m=k.M(new THREE.CylinderGeometry(40+i*10,44+i*10,6+i*3,8,1),[0x3a4a3a,0x4a5a5a,0x6a7a8a,0x8a8ab0][i],-10+i*6,-2,-40-i*14,0x0a0a14);m.scale.z=.25}
    k.M(new THREE.SphereGeometry(3,20,14),0xffe0b0,20,6,-90,0xffa070);
    const fog=[];for(let i=0;i<14;i++){const f=SPH(k,4,0xffffff,0,1,0,0x606070,.3);f.scale.set(3,.3,1.4);fog.push({m:f,ph:i/14,z:-18+(i%5)*5})}
    /* 철책 (기둥 · 철조망 · 경고 표지판) */
    for(let i=0;i<22;i++){const x=-24+i*2.3;B(.15,3.2,.15,0x5a5a52,x,1.6,-3,{ns:true});for(let j=0;j<5;j++)B(2.3,.03,.03,0x8a8a82,x+1.15,.6+j*.6,-3,{ns:true})}
    for(let i=0;i<22;i++){const c=k.M(new THREE.TorusGeometry(.35,.03,4,10),0x9a9a92,-24+i*2.3,3.4,-3,0x202020);c.rotation.y=PI/2}
    for(const x of[-14,4,18])k.sign('경계 구역',x,1.4,-2.9,1.4,.5,'#fff','#c8283a',22);
    /* 경계 초소 + 탐조등 */
    B(3,6,3,0x5a6a4a,-16,3,-6);B(3.6,.4,3.6,0x3a4a2a,-16,6.2,-6);B(2.4,1,.1,0x2a3a4a,-16,4.6,-4.48,{ns:true});const beam=GBEAM(k,-16,5.6,-2,0xfff4d8,10,2.2);beam.material.opacity=.15;
    /* 순찰조 (줄지어 걷는) · 철새 떼 */
    const path=[[-22,-1],[22,-1]];for(let i=0;i<5;i++)k.walk(path,1,i*2.2,true,22+i,SOLD());
    const birds=[];for(let i=0;i<12;i++)birds.push(G(k,.5,.04,.12,0x2a2a32,0,0,0));
    k.sign('최전방 GOP · 새벽 수색 정찰',-2,9,-12,10,.9,'#fff','#2a3a2a',36);
    k.ticks.push(T=>{fog.forEach(o=>{const q=(T*.02+o.ph)%1;o.m.position.set(-30+q*60,1+Math.sin(T*.3+o.ph*9)*.4,o.z)});beam.rotation.z=Math.sin(T*.5)*.6;
      birds.forEach((b,i)=>{const r=i%4,c=Math.floor(i/4);b.position.set(-30+((T*2.4)%60)+c*.9+r*.6,12+r*.4-Math.abs(c-1)*.3,-20);b.scale.x=.6+.4*Math.abs(Math.sin(T*6+i))})});GFIN(k)});

  /* ===================== 🌊 수해 마을 대민 지원 (4·5) ===================== */
  W(()=>{const k=init(GK('nco_flood',44,34,16,0x6a6050,0x6a7a8a,0x5a5040,'concrete',{pos:[10,5,12],look:[-2,1.6,-4]},{hemi:.6,sun:.25},0x6a7a8a,{x:2.4,y:0,z:2.4,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#3a4a5a','#6a7a8a','#9aa8b8']);
    /* 물에 잠긴 마을 (흙탕물 · 지붕만 보이는 집 · 떠다니는 물건) */
    const water=k.M(new THREE.PlaneGeometry(80,40),0x8a7a5a,0,.6,-14,0x2a2010,.92);water.rotation.x=-PI/2;
    for(let i=0;i<6;i++){const x=-18+i*7;B(4,1.2,3,0xe8e0d0,x,1,-12-(i%2)*4);k.M(new THREE.ConeGeometry(3.2,1.6,4),[0xc8402a,0x3a6ab8,0x5a8a4a][i%3],x,2.4,-12-(i%2)*4,0x101010).rotation.y=PI/4}
    const floats=[];for(let i=0;i<8;i++)floats.push(B(.6,.2,.4,[0x8a6a3a,0x3a6ab8,0xe8a020][i%3],0,.7,0));
    /* 모래주머니 둑 (점점 높아짐) · 모래주머니 나르는 장병들 */
    const bags=[];for(let r=0;r<4;r++)for(let i=0;i<20;i++)bags.push(B(.9,.32,.5,[0xc8b488,0xbca878][(i+r)%2],-9+i*.92+(r%2)*.46,.16+r*.33,-3,{ns:true}));
    for(let i=0;i<6;i++)k.npc(-6+i*2.4,-1.6+(i%2)*.6,PI,'carry',true,21+i,SOLD());
    /* 고무보트 구조 (주민 태움) · 헬기 · 빗줄기 */
    const boat=new THREE.Group();k.root.add(boat);Bx(boat)(3,.5,1.4,0xe8601a,0,0,0);boat.position.y=.85;const bp=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-.8+i*.8,.2,0);boat.add(g);Bx(g)(.36,.6,.3,[0x4a5a3a,0xc87a9a,0x8a6a4a][i],0,.4,0);Bx(g)(.3,.3,.3,0xf0c8a0,0,.85,0)}
    const heli=new THREE.Group();k.root.add(heli);Bx(heli)(3.2,1.2,1.4,0x4a5a3a,0,0,0);Bx(heli)(3,.3,.3,0x4a5a3a,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);Bx(rot)(7,.05,.25,0x2a2a2a,0,0,0);Bx(rot)(.25,.05,7,0x2a2a2a,0,0,0);
    const rope=B(.03,6,.03,0x2a2a2a,0,0,0,{ns:true});
    const rain=[];for(let i=0;i<140;i++)rain.push({m:G(k,.03,.8,.03,0xb8c8d8,-20+(i*37)%40,0,-16+(i*23)%28),ph:(i*.137)%1});
    /* 주민들 (박수 · 담요) · 천막 · 급식 */
    const res=[];for(let i=0;i<10;i++)res.push({x:4+(i%5)*1.2,z:5+Math.floor(i/5)*1.3,yaw:-2.6,top:[0xc87a9a,0x8a6a4a,0x6a8ab8,0xe8d8c0][i%4],bottom:0x4a4a52,hair:i%3?null:0xd8d8d0,ph:i});PEOPLE(k,res,{anim:'cheer'});
    B(6,.1,4,0x4a5a3a,-6,2.6,6);for(const [x,z] of[[-8.8,4.2],[-3.2,4.2],[-8.8,7.8],[-3.2,7.8]])B(.1,2.6,.1,0x3a4a2a,x,1.3,z,{ns:true});k.sign('국군 대민 지원 · 급식소',-6,3.1,4,4,.5,'#fff','#2a3a2a',22);
    k.ticks.push(T=>{water.position.y=.6+Math.sin(T*.4)*.05;const g=(T*.04)%1;bags.forEach((b,i)=>b.visible=i<20+Math.floor(g*60));
      floats.forEach((f,i)=>{f.position.set(-20+((T*.6+i*5)%40),.7+Math.sin(T*2+i)*.05,-8-(i%3)*2);f.rotation.y=T*.3+i});
      const bq=(T*.05)%1;boat.position.set(-14+bq*20,.85+Math.sin(T*2)*.08,-7+Math.sin(bq*PI)*2);
      const a=T*.2;heli.position.set(Math.cos(a)*10,12,-10+Math.sin(a)*4);heli.rotation.y=-a;rot.rotation.y=T*20;rope.position.set(heli.position.x,9,heli.position.z);
      rain.forEach(o=>{const q=(T*1.8+o.ph)%1;o.m.position.y=16-q*16})});GFIN(k)});

  /* ===================== 🌟 원사 전역식 '30년 감사합니다' (5) ===================== */
  W(()=>{const k=init(GK('nco_retire',40,50,16,0x5a5a52,0x0a0e24,0x4a4a42,'concrete',{pos:[6,4.4,14],look:[-.5,2.2,-6]},{hemi:.5,sun:.1},0x05081a,{x:0,y:0,z:4,yaw:0}));const{B,M}=k;
    OPEN(k,['#02040e','#0a1430','#1a2448']);
    /* 부대 정문 (아치 · 부대 마크) · 길 */
    B(4,.04,50,0x3a3a42,0,.02,-4,{ns:true});for(const x of[-3,3])B(1.4,7,1.4,0x8a8a82,x,3.5,-20);B(8,1.6,1.4,0x8a8a82,0,7.6,-20);k.sign('○○사단',0,7.6,-19.28,4,1,'#ffd23f','#2a3a2a',40);
    /* 길 양옆 경례하는 장병 (불빛 막대를 든 터널) */
    const sal=[];for(let i=0;i<16;i++)for(const s of[-1,1])sal.push({x:s*2.6,z:-18+i*1.6,yaw:s>0?-PI/2:PI/2,top:0x4a5a3a,bottom:0x3a4a2a,cap:0x3a4a2a,ph:0});const up=PEOPLE(k,sal,{anim:'still'});
    const lights=sal.map(p=>G(k,.08,.6,.08,0xfff0a0,p.x+(p.x>0?-.3:.3),1.6,p.z));
    /* 현수막 · 별빛 · 등불 · 꽃다발 든 가족 · 부대장 */
    k.sign('원사 ○○○ 님, 30년 감사합니다',0,10,-20.8,12,1.1,'#fff','#8a1a2a',44);
    for(let i=0;i<100;i++)G(k,.15,.15,.15,0xffffff,-40+(i*37)%80,14+((i*13)%26),-40-(i%5));
    const fam=[[-1.2,6.4,false,48],[1,6.6,false,20],[1.8,6.2,true,16]];fam.forEach(([x,z,m,a])=>{k.npc(x,z,PI,'wave',m,a,GKOUT(m?0x2a3a5a:0xf4e4ec,0x2a2a32,{jacket:m?0x2a3a5a:0xe88aa8,skirt:!m}));for(let i=0;i<5;i++)SPH(k,.1,[0xff4a6a,0xffffff,0xffd23f][i%3],x-.2+(i%3)*.12,1.25+Math.floor(i/3)*.12,z-.35,0x301010)});
    k.npc(-1.4,1.6,.4,'idle',true,52,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));
    /* 위로 오르는 소원 등불 · 꽃잎 */
    const lan=[];for(let i=0;i<20;i++)lan.push({m:G(k,.3,.4,.3,0xffb84a,0,0,0),ph:i/20,x:-8+(i*7)%16});
    const pet=[];for(let i=0;i<40;i++)pet.push({m:G(k,.1,.02,.08,[0xff8ab8,0xffffff][i%2],0,0,0),ph:(i*.137)%1,x:-4+(i*13)%8,z:-14+(i*7)%20});
    k.ticks.push(T=>{const q=(T*.08)%1,salute=q>.3&&q<.8;sal.forEach(p=>p.y=0);lights.forEach((l,i)=>{l.position.y=salute?2.2:1.6;l.rotation.z=salute?(l.position.x>0?.5:-.5):0;l.material.color.setHSL(.13,.9,.6+.15*Math.sin(T*3+i*.3))});
      lan.forEach(o=>{const p=(T*.05+o.ph)%1;o.m.position.set(o.x+Math.sin(T*.4+o.ph*9)*.6,1+p*20,-10+o.ph*6);o.m.visible=p<.95});pet.forEach(o=>{const p=(T*.1+o.ph)%1;o.m.position.set(o.x+Math.sin(T+o.ph*20)*.6,5-p*5,o.z);o.m.rotation.set(T*2,T,0)})});GFIN(k)});
})();
