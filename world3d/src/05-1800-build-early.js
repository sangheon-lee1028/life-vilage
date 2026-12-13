/* ===== 🔧 건축·정비 단계 장면 4개 =====
 * build_trainee(1) 직업훈련원 실습장 · build_roadside(1-2) 비 오는 밤 도로 긴급 출동
 * build_hanok(3) 한옥 기와지붕 복원 · build_rail_depot(3-4) 철도 차량기지 기관차 정비
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('build-early scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const WORK=(c,cap)=>GKOUT(c||0x3a5a8a,0x2a2a3a,{jacket:c||0x3a5a8a,cap:cap===undefined?0xf4b020:cap});

  /* 1단계: 직업훈련원 실습장 — 칸마다 벽돌 쌓기, 용접 부스의 불꽃, 칠판의 도면, 교관 */
  W(()=>{const k=init(GK('build_trainee',22,15,6,0x8a8a88,0xe0dccf,0x5a5a62,'concrete',{pos:[8.6,5.6,10.6],look:[-1,1.4,-2.4]},{hemi:.95,sun:.5},0xe0dccf,{x:-.6,y:0,z:.2,yaw:PI}));const{B,M,zb}=k;
    /* 벽돌 실습 칸 4개: 높이가 다 다른 연습 벽 + 모르타르 통 + 흙손 */
    const BR=[0xb85a3a,0xa84a30,0xc8643e];
    for(let i=0;i<4;i++){const x=-7+i*3.4,z=-1.6;B(2.8,.06,2,0xb8b4a8,x,.03,z,{ns:true});
      const rows=2+i*2;for(let r=0;r<rows;r++)for(let j=0;j<5-(r%2);j++)B(.46,.22,.22,BR[(i+r+j)%3],x-1+j*.5+(r%2)*.25,.13+r*.24,z-.6);
      CYL(k,.25,.22,.35,0x5a5a62,x+.9,.18,z+.3);CYL(k,.23,.23,.02,0xa8a49a,x+.9,.36,z+.3);
      for(let j=0;j<6;j++)B(.46,.22,.22,BR[j%3],x-.9+(j%3)*.5,.12+Math.floor(j/3)*.24,z+.6);
      if(i!==1)k.npc(x+.2,z+.4,PI,'idle',i%2===0,19+i,WORK([0x3a5a8a,0x5a7a3a,0x8a4a3a,0x3a5a8a][i]))}
    /* 내 칸(왼쪽 두 번째): 수평자 */
    B(.9,.05,.06,0xffd447,-3.6,1.2,-2.2,{ns:true});G(k,.12,.04,.06,0x7aff7a,-3.6,1.24,-2.2);
    /* 용접 부스 3칸: 커튼 + 불꽃 */
    const sparks=[];
    for(let i=0;i<3;i++){const x=-6+i*3,z=zb+1.2;B(2.6,2.2,.06,0x8a2a1a,x,1.1,z+1.2,{ns:true}).material.transparent=true;B(.06,2.2,2.4,0x5a5a62,x-1.3,1.1,z,{ns:true});
      B(1.4,.08,.8,0x4a4a52,x,.9,z);B(.08,.9,.08,0x3a3a42,x,.45,z,{ns:true});
      const fl=G(k,.12,.12,.12,0xfff0a0,x,1,z);sparks.push(fl);k.lamp(x,1.2,z,0xffb84a,.0,4);
      for(let j=0;j<6;j++)sparks.push(G(k,.03,.03,.03,0xffc84a,x,1,z))}
    const wl=k.root.children.filter(c=>c.isPointLight).slice(-3);
    /* 칠판 · 도면 · 실습 일지 */
    canvasPlane(5,2,500,200,(c,w,h)=>{c.fillStyle='#1e3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#e8f0e8';c.lineWidth=3;c.strokeRect(40,40,200,110);for(let i=0;i<5;i++){c.beginPath();c.moveTo(40,62+i*22);c.lineTo(240,62+i*22);c.stroke()}
      c.fillStyle='#e8f0e8';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('오늘: 영롱쌓기',270,70);c.font="20px 'Malgun Gothic',sans-serif";c.fillText('· 줄눈 10mm 지키기',270,110);c.fillText('· 수평 · 수직 확인',270,140);c.fillText('· 모르타르 비율 1:3',270,170)},k.root,5,2.8,zb+.06);
    k.npc(4.2,-2.6,-PI*.75,'preach',true,52,GKOUT(0xe8e4dc,0x3a3a42,{jacket:0x3a5a8a,cap:0xf4f4f6}));   // 교관
    for(let i=0;i<8;i++)B(.4,.5,.3,0xc8302a,8.8,.25,-5+i*.5).rotation.y=.1;
    k.sign('국가기술자격 실습장 · 안전모 착용',-1,5.2,zb+.08,6,.5,'#14141a','#ffd447',30);
    k.ticks.push(T=>{for(let i=0;i<3;i++){const on=Math.sin(T*7+i*2)>-.2;const base=i*7;sparks[base].visible=on;wl[i]&&(wl[i].intensity=on?1.2+Math.random()*.8:0);
      for(let j=1;j<7;j++){const s=sparks[base+j],u=((T*2.4+j/6)%1);s.visible=on;s.position.set(-6+i*3+Math.cos(j*1.1)*u*.6,1+u*.4-u*u*1.2,zb+1.2+Math.sin(j*1.1)*u*.4)}}});GFIN(k)});

  /* 1~2단계: 비 오는 밤 도로 긴급 출동 — 견인차 경광등, 바퀴 빠진 차, 삼각대, 빗줄기 */
  W(()=>{const k=init(GK('build_roadside',30,20,10,0x2a2a30,0x1a2030,0x2a2a32,'stone',{pos:[9,4.6,11],look:[-1,1,-1]},{hemi:.35,sun:.15},0x0a0e18,{x:.6,y:0,z:1.4,yaw:PI*.75}));const{B,M}=k;OPEN(k,'#05070e','#1a2236');
    /* 도로: 차선 · 갓길 · 가드레일 · 가로등 */
    for(let i=0;i<10;i++)B(1.8,.02,.16,0xf4f4f6,-14+i*3.2,.02,-2.2,{ns:true});B(30,.02,.16,0xf4d020,0,.02,3.4,{ns:true});
    for(let i=0;i<12;i++)B(.12,.6,.12,0x8a8a92,-14+i*2.6,.3,4.4,{ns:true});B(30,.2,.06,0xb8b8c0,0,.55,4.4,{ns:true});
    for(const x of[-10,4]){B(.14,6,.14,0x5a5a62,x,3,5,{ns:true});B(1.4,.12,.3,0x5a5a62,x-.6,6,5,{ns:true});G(k,.5,.06,.24,0xffd890,x-1.1,5.92,5);k.lamp(x-1.1,5.6,4,0xffc870,1,12)}
    /* 고장 차: 앞바퀴 하나를 뺐고 잭으로 들어 올림 */
    {const g=new THREE.Group();g.position.set(-1.4,0,1.6);g.rotation.y=.05;k.root.add(g);const s=Bx(g);s(4,1,1.9,0x8a2a2a,0,.85,0);s(2.2,.7,1.8,0x6a1a1a,-.2,1.6,0);s(2.1,.6,1.82,0x3a4a5a,-.2,1.6,0,{ns:true});
      for(const [x,z,on] of[[-1.3,-.95,1],[1.3,-.95,1],[-1.3,.95,1],[1.3,.95,0]]){if(!on)continue;const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,18),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.x=PI/2;w.position.set(x,.42,z);g.add(w)}
      g.rotation.z=.04;G(k,.2,.12,.3,0xffb84a,0.65,.95,1.6-.96);G(k,.2,.12,.3,0xffb84a,0.65,.95,1.6+.96)}
    const blink=[k.root.children[k.root.children.length-1],k.root.children[k.root.children.length-2]];
    B(.3,.5,.3,0xc8302a,-.1,.25,2.6);   // 잭
    {const w=CYL(k,.42,.42,.3,0x14141a,1.2,.42,3);w.rotation.x=PI/2;w.rotation.z=.4}   // 빼 놓은 바퀴
    {const w=CYL(k,.42,.42,.28,0x22222a,1.9,.15,2.6);}   // 새 타이어(눕힘)
    for(let i=0;i<4;i++)B(.12,.06,.4,0x8a8a92,1.4+i*.2,.03,2.2,{ns:true});
    /* 삼각대 · 라바콘 */
    for(let i=0;i<5;i++)k.M(new THREE.ConeGeometry(.2,.6,10),0xff6a1a,-6-i*1.6,.3,.8+i*.1,0x401800);
    k.M(new THREE.ConeGeometry(.4,.7,3),0xff2a2a,-12,.35,.8,0x400000);
    /* 견인차 + 경광등 */
    const TX=5.2;{const g=new THREE.Group();g.position.set(TX,0,1);k.root.add(g);const s=Bx(g);s(5.4,1.1,2.2,0xf4f4f6,0,1,0);s(1.8,1.4,2.1,0xf4f4f6,1.9,2.2,0);s(.4,.6,2.12,0x3a4a5a,2.75,2.3,0,{ns:true});s(2.4,.2,.3,0x3a3a42,-2,1.9,0).rotation.z=.4;s(.2,1.6,.2,0x3a3a42,-3.2,1.6,0,{ns:true});
      for(const x of[-1.8,1.8])for(const z of[-1.05,1.05]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.32,18),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.x=PI/2;w.position.set(x,.48,z);g.add(w)}
      s(2.2,.12,.24,0xff6a1a,0,1.4,1.12,{ns:true});canvasPlane(2.2,.5,220,50,(c,w,h)=>{c.fillStyle='#f4f4f6';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('24시 긴급 출동',8,38)},g,-.6,.9,1.12)}
    const bar=[G(k,.4,.16,.3,0xff2a2a,TX+1.6,3,1),G(k,.4,.16,.3,0x2a6aff,TX+2.2,3,1)];const bl=[k.lamp(TX+1.6,3.4,1,0xff2a2a,1,9),k.lamp(TX+2.2,3.4,1,0x2a6aff,1,9)];
    /* 차 주인 · 선배 기사 (우비) · 손전등 */
    k.npc(-3.6,3.6,PI*.2,'idle',false,34,GKOUT(0xe8d8c8,0x3a3a42,{jacket:0x8a6a9a}));
    k.npc(2.8,2.4,-PI*.6,'idle',true,48,GKOUT(0xf4d020,0x2a2a3a,{jacket:0xf4d020,cap:0xf4d020}));
    const torch=G(k,.08,.08,1.6,0xfff4c8,2.2,1.2,2.4);torch.rotation.y=.8;
    /* 빗줄기 */
    const rain=[];for(let i=0;i<160;i++)rain.push(G(k,.015,.5,.015,0x9ab8e8,((i*37)%28)-14,((i*13)%9),((i*29)%14)-5));
    k.ticks.push(T=>{const f=Math.sin(T*9)>0;bar[0].visible=f;bar[1].visible=!f;bl[0].intensity=f?1.6:.1;bl[1].intensity=f?.1:1.6;blink.forEach(b=>b.visible=Math.sin(T*5)>0);
      rain.forEach((r,i)=>{r.position.y=9-((T*14+i*.37)%9)})});GFIN(k)});

  /* 3단계: 한옥 기와지붕 복원 — 비계 위의 기와 지붕, 기와를 올리는 도르래, 대패질하는 대목장 */
  W(()=>{const k=init(GK('build_hanok',28,20,10,0x9a8a6a,0xa8c8e8,0x6a5a42,'stone',{pos:[10,6.6,12.6],look:[-1,3,-3]},{hemi:1,sun:.7},0xa8c8e8,{x:2.4,y:0,z:1.8,yaw:-PI*.75}));const{B,M}=k;OPEN(k,'#6aa8e0','#f0e8d0');
    /* 기단 · 기둥 · 창호 */
    const HX=-2,HZ=-4;B(13,.8,6,0xc8c0a8,HX,.4,HZ);
    for(let i=0;i<6;i++)CYL(k,.18,.2,3,0x8a5a32,HX-5+i*2,2.3,HZ+2.2);for(let i=0;i<6;i++)CYL(k,.18,.2,3,0x8a5a32,HX-5+i*2,2.3,HZ-2.2);
    for(let i=0;i<5;i++)canvasPlane(1.7,2.2,170,220,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a32';c.lineWidth=5;c.strokeRect(3,3,w-6,h-6);for(let x=1;x<5;x++){c.beginPath();c.moveTo(x*w/5,0);c.lineTo(x*w/5,h);c.stroke()}for(let y=1;y<7;y++){c.beginPath();c.moveTo(0,y*h/7);c.lineTo(w,y*h/7);c.stroke()}},k.root,HX-4+i*2,2,HZ+2.05);
    B(12.4,.4,.4,0x6a3a22,HX,3.9,HZ+2.2);B(12.4,.4,.4,0x6a3a22,HX,3.9,HZ-2.2);B(12.4,.3,.3,0x2a8a6a,HX,4.15,HZ+2.25,{ns:true});   // 단청 띠
    /* 기와 지붕: 왼쪽 반은 새 기와, 오른쪽 반은 벗겨서 서까래가 보인다 */
    const roof=new THREE.Group();roof.position.set(HX,4.3,HZ);k.root.add(roof);const R=Bx(roof);
    for(const sgn of[-1,1]){const side=new THREE.Group();side.position.z=sgn*1.6;side.rotation.x=sgn*.5;roof.add(side);const S2=Bx(side);
      S2(14,.12,3.8,0x6a4a2a,0,0,0);
      for(let i=0;i<28;i++){const x=-6.75+i*.5;if(i<16){for(let j=0;j<7;j++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.5,10,1,false,0,PI),new THREE.MeshLambertMaterial({color:j%2?0x3a3a42:0x4a4a52}));t.rotation.x=PI/2;t.rotation.z=PI/2*0+0;t.position.set(x,.14,-1.6+j*.52);side.add(t)}}else{S2(.1,.14,3.8,0x9a6a3a,x,.14,0)}}}
    R(14.2,.4,.5,0x3a3a42,0,1.1,0);for(const x of[-7.1,7.1]){R(.5,.8,.5,0x3a3a42,x,1.3,0).rotation.z=x>0?-.4:.4}
    /* 비계 · 도르래 · 올라가는 기와 */
    for(let i=0;i<5;i++)for(const z of[HZ+3.6]){B(.08,6.5,.08,0x8a8a92,HX+1+i*1.6,3.25,z,{ns:true})}
    for(let l=0;l<3;l++){B(7,.06,.8,0xc89a5a,HX+4.2,1.8+l*2,HZ+3.8,{ns:true});B(7,.05,.05,0x8a8a92,HX+4.2,2.8+l*2,HZ+4.2,{ns:true})}
    B(.1,1.4,.1,0x5a5a62,HX+8,7.2,HZ+3.6,{ns:true});CYL(k,.2,.2,.1,0x3a3a42,HX+8,7.8,HZ+3.8).rotation.x=PI/2;B(.02,7.6,.02,0x14141a,HX+8,3.9,HZ+3.95,{ns:true});
    const basket=B(.6,.4,.4,0x8a6a3a,HX+8,1,HZ+3.95);for(let j=0;j<3;j++)B(.5,.08,.3,0x3a3a42,HX+8,1.24+j*.06,HZ+3.95,{ns:true});
    /* 기와 더미 · 마당 작업대 · 대패질하는 대목장 · 지붕 위 동료 */
    for(let r=0;r<4;r++)for(let i=0;i<6;i++)B(.4,.08,.5,i%2?0x3a3a42:0x4a4a52,6+i*.45,.06+r*.09,3);
    B(3,.12,.8,0xc89a5a,5,.8,-.2);for(const dx of[-1.3,1.3])B(.12,.8,.7,0x8a6a3a,5+dx,.4,-.2,{ns:true});
    const log=B(2.6,.3,.3,0xd8b07a,5,1,-.2);const plane=B(.3,.14,.12,0x5a3a22,5,1.2,-.2);
    k.npc(5,.6,PI,'idle',true,63,GKOUT(0xe8dcc8,0x6a5a4a,{cap:0xe8dcc8}));
    k.npc(HX+3,5.9,0,'idle',true,38,WORK(0x5a7a3a));
    k.sign('문화재 보수 공사 중 · 경복궁 ○○각',-9,1.2,1.6,4,.5,'#f4f0e8','#6a3a22',26);B(.1,1.6,.1,0x5a3a22,-10.8,.8,1.6,{ns:true});B(.1,1.6,.1,0x5a3a22,-7.2,.8,1.6,{ns:true});
    /* 소나무 */
    for(const [x,z] of[[-12,-7],[10,-8],[12,2]]){CYL(k,.2,.28,3,0x6a4a2a,x,1.5,z);SPH(k,1.4,0x2a6a3a,x,3.6,z,0x0a1a0a).scale.y=.6;SPH(k,1,0x2a6a3a,x+.6,4.4,z,0x0a1a0a).scale.y=.6}
    k.ticks.push(T=>{const u=(T*.15)%1;basket.position.y=1+u*6;plane.position.x=5-1+Math.abs(((T*.8)%2)-1)*2});GFIN(k)});

  /* 3~4단계: 철도 차량기지 — 리프트로 들어 올린 기관차, 빼낸 대차(바퀴), 정비 피트, 천장 크레인 */
  W(()=>{const k=init(GK('build_rail_depot',30,18,10,0x6a6a6e,0xc8c4b8,0x4a4a52,'concrete',{pos:[11,6.4,11.4],look:[-1,2.4,-2]},{hemi:.9,sun:.45},0xc8c4b8,{x:1.4,y:0,z:1.6,yaw:-PI*.7}));const{B,M,zb}=k;
    /* 선로 2줄 + 정비 피트 */
    for(const z of[-3.6,2.6]){for(const dz of[-.72,.72])B(28,.12,.12,0x8a8a92,0,.08,z+dz,{ns:true});for(let i=0;i<28;i++)B(.3,.06,2,0x5a4a3a,-13.5+i,.03,z,{ns:true})}
    B(14,.04,1.2,0x14141a,-2,.02,-3.6,{ns:true});k.lamp(-2,.4,-3.6,0xfff0c8,.8,6);
    /* 들어 올린 기관차 (대차가 빠져 있다) */
    const LX=-2,LZ=-3.6,LY=1.8;
    {const g=new THREE.Group();g.position.set(LX,LY,LZ);k.root.add(g);const s=Bx(g);s(12,2.6,2.8,0x2a5aa8,0,1.3,0);s(12.02,.4,2.82,0xf4f4f6,0,.6,0,{ns:true});s(12.02,.15,2.82,0xc8302a,0,1.0,0,{ns:true});
      for(let i=0;i<8;i++)s(.9,.7,.04,0x9ac8e8,-4.6+i*1.3,1.9,1.42,{ns:true});s(1.4,2,2.6,0x2a5aa8,6.6,1,0);s(.04,.9,2,0x9ac8e8,7.31,1.6,0,{ns:true});
      canvasPlane(2.4,.4,240,40,(c,w,h)=>{c.fillStyle='#2a5aa8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 28px sans-serif";c.fillText('KR 7502',20,30)},g,-3,.95,1.43)}
    for(const x of[-6,-2,2,6]){B(.5,LY,.5,0xf4b020,LX+x,LY/2,LZ-1.7);B(.5,LY,.5,0xf4b020,LX+x,LY/2,LZ+1.7);G(k,.3,.08,.04,0x7aff7a,LX+x,LY*.6,LZ+1.96)}
    /* 빼낸 대차: 바퀴 네 개짜리 틀 */
    const bogie=new THREE.Group();bogie.position.set(5.6,0,-.2);k.root.add(bogie);{const s=Bx(bogie);s(3,.4,2,0x3a3a42,0,.8,0);for(const x of[-.9,.9])for(const z of[-.8,.8]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.16,20),new THREE.MeshLambertMaterial({color:0x5a5a62}));w.rotation.x=PI/2;w.position.set(x,.5,z);bogie.add(w)}for(const x of[-.9,.9])s(.12,.12,1.9,0xc8c8d0,x,.5,0,{ns:true});s(.5,.6,.5,0xc8302a,0,1.2,0)}
    /* 바퀴 깎는 선반(휠 선반) */
    B(2.4,1.2,1.4,0x2a6a4a,9,.6,-4.4);const lathe=CYL(k,.55,.55,.14,0xb8b8c0,9,1.8,-4.4);lathe.rotation.x=PI/2;const chip=G(k,.06,.06,.06,0xffd890,9.4,1.6,-4);
    /* 천장 크레인 + 고리 */
    B(28,.5,.5,0xf4b020,0,8.6,-5.6);B(28,.5,.5,0xf4b020,0,8.6,4.4);const crane=new THREE.Group();crane.position.set(0,8.2,0);k.root.add(crane);{const s=Bx(crane);s(1,.7,10.4,0xe87a2a,0,0,-.6);s(1,.6,1,0x3a3a42,0,-.5,0);s(.04,4,.04,0x14141a,0,-2.6,0,{ns:true});s(.4,.3,.2,0xf4b020,0,-4.7,0)}
    /* 공구 카트 · 점검표 태블릿 · 동료들 */
    B(1,1,.6,0xc8302a,2.6,.5,.4);for(let i=0;i<4;i++)B(.9,.04,.5,0x8a8a92,2.6,.3+i*.22,.4,{ns:true});
    k.npc(-4,-1.2,PI*.1,'idle',true,44,WORK(0x2a4a7a,0xf4f4f6));k.npc(4.6,1.4,-PI*.4,'idle',false,29,WORK(0x2a4a7a));
    k.npc(-7.6,-3.6,PI/2,'idle',true,36,WORK(0x2a4a7a));   // 피트 안을 들여다보는 기사
    /* 다른 선로의 대기 열차 */
    {const g=new THREE.Group();g.position.set(-11.5,0,2.6);k.root.add(g);const s=Bx(g);s(7,2.8,2.8,0xd8d8e0,0,1.9,0);s(7.02,.3,2.82,0x2a8a4a,0,1.2,0,{ns:true});for(let i=0;i<5;i++)s(.9,.8,.04,0x3a4a5a,-2.6+i*1.3,2.4,1.42,{ns:true})}
    k.sign('차량기지 중정비 고 · 3번 선 리프트 작업 중',-2,6.4,zb+.08,7,.5,'#14141a','#ffd447',28);
    k.ticks.push(T=>{lathe.rotation.y=T*6;chip.visible=Math.sin(T*20)>0;crane.position.x=Math.sin(T*.25)*8;bogie.children.forEach((c,i)=>{if(c.geometry&&c.geometry.type==='CylinderGeometry')c.rotation.y=T*1.5})});GFIN(k)});
})();
