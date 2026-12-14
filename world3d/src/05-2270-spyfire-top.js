/* ===== 🕵️🚒 정보요원·소방관 새 장면 2개 =====
 * sp_tail_drill(정보요원 1-2) 시장통 미행 감지 훈련 · fr_tunnel_inferno(소방관 4) 터널 연쇄추돌 대형 화재 진압
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('fs-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,o.skin||0xeab88f,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};if(o.scale)g.scale.setScalar(o.scale);return r};
  const CAR=(k,x,z,ry,c,burn)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;k.root.add(g);bx(g,4,1,1.9,c,0,.8,0);bx(g,2.2,.8,1.7,burn?0x14141a:0x8aa0c8,-.2,1.7,0);for(const a of[-1.3,1.3])for(const b of[-.95,.95])bx(g,.8,.8,.2,0x14141a,a,.4,b);return g};

  /* ---------------------------------------------------------------- 정보요원 · 시장통 미행 감지 훈련 (1-2) */
  W('sp_tail_drill',()=>{const k=init(GK('sp_tail_drill',64,44,22,0x9a8a74,0xe8d8b8,0x6a5a4a,'stone',{pos:[12,9,22],look:[0,1.5,-6]},{hemi:.95,sun:.7},0xe8d8b8,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#7ab0e0','#c8e0f0','#f4ecd0']);FLOOR(k,260,200,0x9a8a74);
    /* 시장 골목 : 양쪽 점포 + 천막 + 과일 */
    k.B(60,.04,16,0x7a7064,0,.02,0,{ns:true});
    const cols=[0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xe8803a,0x8a3ac8];
    for(let i=0;i<8;i++){for(const s of[-1,1]){const x=-26+i*7.4,z=s*9.5;k.B(6,3,3.4,0xc8a878,x,1.5,s*12.5);k.B(6.6,.3,4,cols[(i+(s>0?2:0))%6],x,3.4,z+s*.2).rotation.x=s*.18;for(let j=0;j<5;j++)SPH(k,.35,[0xe8403a,0xf4d23a,0x6ac83a,0xe8803a][(i+j)%4],x-2+j*1,1.35,z-s*.8,0x201008);k.B(5.4,1.1,1.1,0x8a6a4a,x,.55,z-s*.8)}}
    /* 간판 : 시장 이름 */
    k.sign('남문 전통시장  ·  미행 감지 훈련 구간',0,7,-14,22,1.6,'#fff','#8a2a2a',32);
    /* 훈련생 : 붉은 목도리 · 쇼윈도 반사(거울)로 뒤 확인 */
    const tr=MAN(k,0x3a4a6a,0x2a2a32,{hair:0x14100c});tr.g.position.set(-4,0,2);tr.g.rotation.y=-PI/2;const scarf=bx(tr.g,.56,.2,.4,0xe8203a,0,1.34,0);const mir=k.B(.1,2.6,3.4,0xcfe8ff,-1,1.8,5.4,{ns:true});
    /* 미행자들 : 신문 · 선글라스 · 모자 */
    const tails=[];for(let i=0;i<3;i++){const m=MAN(k,[0x4a4a52,0x6a4a3a,0x3a5a4a][i],0x1a1a22,{hair:0x2a2a2a});m.g.position.set(-14-i*4,0,2+(i%2)*2.4);m.g.rotation.y=-PI/2;bx(m.g,.5,.12,.5,0x14141a,0,1.86,0);bx(m.g,.7,.5,.05,0xf4f0e0,.4,1.15,-.25);tails.push(m)}
    /* 교관 : 옥상에서 쌍안경 + 스톱워치 / 지붕 위 감시 카메라 */
    k.B(7,8.2,4,0x8a7a6a,8,4.1,-16.5);for(const x of[-2,0,2])for(const y of[2,4.4,6.6])k.B(1.1,1,.1,0x4a5a6a,8+x,y,-14.46,{ns:true});const ins=MAN(k,0x2a2a38,0x14141c,{hair:0x6a6a72});ins.g.position.set(8,8.2,-15.4);ins.g.rotation.y=PI*.1;bx(ins.g,.3,.2,.5,0x14141a,0,1.55,-.35);
    balloon('미행 3명 찾아!',k.root,8,10.3,-15.4,{s:2.4});
    /* 시장 사람들 : 지나가는 행인 */
    const ppl=[];for(let i=0;i<16;i++){const m=MAN(k,cols[i%6],[0x3a3a4a,0x5a4a3a][i%2],{hair:[0x14100c,0x6a3a1a,0x2c3856][i%3],scale:.95});m.g.position.set(-26+i*3.4,0,-4+(i%4)*2.4);m.g.rotation.y=i%2?PI/2:-PI/2;ppl.push(m)}
    /* 식별 선 : 훈련생→미행자 시선 점선 (깜빡) */
    const lines=[];for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(1,.06,.06),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.7}));k.root.add(l);lines.push(l)}
    const score=k.sign('발견 0 / 3',-4,5.4,2,5,1,'#ffd23f','#14141a',32);
    for(let i=0;i<10;i++){const b=SPH(k,.14,[0xff9ad0,0xffd23f,0x9ad8ff][i%3],-24+i*5,5.4,-10,0xaa8040)}
    const dove=[];for(let i=0;i<6;i++)dove.push(G(k,.5,.08,.2,0xf4f4f6,0,0,0));
    k.ticks.push(T=>{tr.g.position.x=-4+Math.sin(T*.35)*8;tr.g.position.z=2+Math.sin(T*.7)*.5;tr.g.rotation.y=-PI/2+(Math.sin(T*.35)>0?0:PI);tr.lL.rotation.x=Math.sin(T*6)*.5;tr.lR.rotation.x=-Math.sin(T*6)*.5;
      tails.forEach((m,i)=>{m.g.position.x=tr.g.position.x-8-i*4+Math.sin(T*.5+i)*1.2;m.g.position.z=2+(i%2)*2.4;m.lL.rotation.x=Math.sin(T*6+i)*.5;m.lR.rotation.x=-Math.sin(T*6+i)*.5;m.g.rotation.y=tr.g.rotation.y;
        const l=lines[i],ax=tr.g.position.x,az=tr.g.position.z,bx2=m.g.position.x,bz=m.g.position.z,d=Math.hypot(bx2-ax,bz-az);l.position.set((ax+bx2)/2,2.4,(az+bz)/2);l.scale.x=d;l.rotation.y=-Math.atan2(bz-az,bx2-ax);l.visible=Math.floor(T*2+i)%2===0});
      ppl.forEach((m,i)=>{m.g.position.x+=(i%2?1:-1)*.012;if(m.g.position.x>30)m.g.position.x=-30;if(m.g.position.x<-30)m.g.position.x=30;m.lL.rotation.x=Math.sin(T*5+i)*.4;m.lR.rotation.x=-Math.sin(T*5+i)*.4});
      ins.aR.rotation.x=-1.3;dove.forEach((d,i)=>d.position.set(-30+((T*3+i*12)%70),12+Math.sin(T+i)*2,-6-i))});GFIN(k)});

  /* ---------------------------------------------------------------- 소방관 · 터널 연쇄추돌 대형 화재 진압 (4) */
  W('fr_tunnel_inferno',()=>{const k=init(GK('fr_tunnel_inferno',60,100,22,0x3a3a42,0x5a5a62,0x2a2a32,'asphalt',{pos:[6,7,46],look:[0,3,-14]},{hemi:.55,sun:.2},0x14141a,{x:6,y:0,z:38,yaw:PI}));OPEN(k,['#08080c','#14141c','#22222c']);FLOOR(k,200,260,0x2a2a32);
    /* 터널 셸 : 양쪽 벽 + 아치 천장 + 줄지은 등 */
    k.B(1.2,10,130,0x6a6a72,-12,5,-4);for(let i=0;i<13;i++)k.B(25,.8,.8,0x5a5a62,0,10.6,-60+i*10,{ns:true});k.B(.6,.6,130,0x5a5a62,12,10.4,-4,{ns:true});k.B(24,.05,130,0x3a3a42,0,.03,-4,{ns:true});for(let i=0;i<9;i++)k.B(.3,.05,6,0xe8d84a,0,.06,-60+i*12,{ns:true});
    for(let i=0;i<10;i++){G(k,1.6,.2,.7,0xffe8b0,-6,9.8,30-i*10);G(k,1.6,.2,.7,0xffe8b0,6,9.8,30-i*10)}
    for(let i=0;i<5;i++){G(k,.6,.6,.12,0x3aff6a,-11.3,3.4,20-i*18);}k.sign('비상구 ← 120m',-11.2,4.6,-6,2.6,.7,'#fff','#2a8a4a',26).rotation.y=PI/2;
    /* 연쇄추돌 : 뒤엉킨 차량 + 전복 트럭 */
    const cars=[[-4,-12,.3,0xc8283a],[4,-14,-.4,0x3a6ac8],[-2,-20,1.1,0xe8e8ec],[5,-24,.2,0x2a2a32],[-6,-28,-.8,0xe8b83a],[0,-32,.6,0x3aa86a],[3,-8,.8,0xf4f4f6]];cars.forEach((c,i)=>CAR(k,c[0],c[1],c[2],c[3],i>2));
    const truck=new THREE.Group();truck.position.set(0,1.6,-38);truck.rotation.z=.3;k.root.add(truck);bx(truck,5,3.2,10,0xe8e8ec,0,0,0);bx(truck,4.4,2.6,2.2,0xc8402a,0,-.2,6);
    /* 불길 : 애니메이션 원뿔 + 연기 구체 */
    const flames=[];for(let i=0;i<46;i++){const m=k.M(new THREE.ConeGeometry(.7+Math.random()*.6,2.2,6),[0xff7a1a,0xffb02a,0xff4a1a][i%3],0,0,0,0xff6010,.88);flames.push(m)}
    const smoke=[];for(let i=0;i<40;i++)smoke.push(SPH(k,1.6+Math.random()*1.2,0x2a2a30,0,0,0,0x050505,.55));
    G(k,26,.3,2,0xff6a20,0,10.2,-30);for(let i=0;i<4;i++)GBEAM(k,-6+i*4,9,-32,0xff8a3a,8,2.4).material.opacity=.16;
    /* 소방차 4대 : 경광등 점멸 + 사다리 + 호스 */
    const eng=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(-7+i*4.6,0,20-i*1.2);g.rotation.y=PI;k.root.add(g);bx(g,3,2.6,8,0xd8283a,0,1.7,0);bx(g,2.6,2,2,0xd8283a,0,1.5,-4.8);bx(g,2.6,.5,.4,0xf4f4f6,0,2.9,-4.8);bx(g,.4,.5,6,0xc8c8d0,0,3.2,0);for(const z of[-3,3])for(const x of[-1.5,1.5])bx(g,.3,1,1,0x14141a,x,.5,z);const l1=G(k,.5,.3,.5,0xff3a3a,-.8,3.3,-4.8),l2=G(k,.5,.3,.5,0x3a6aff,.8,3.3,-4.8);eng.push([l1,l2])}
    k.sign('119  서울소방재난본부',0,5.2,22,6,1,'#fff','#c8283a',28);
    /* 소방관들 : 호스 방수 · 구조 업기 · 지휘 */
    const fire=[];for(let i=0;i<8;i++){const m=MAN(k,0xe8a83a,0x2a2a32,{hair:0x14141a,scale:1.05});bx(m.g,.5,.34,.4,0xe8a83a,0,1.86,0);bx(m.g,.5,.9,.3,0x8a8e98,0,1.1,.3);m.g.position.set(-5+(i%4)*3.2,0,6-Math.floor(i/4)*3);m.g.rotation.y=PI;fire.push(m)}
    const hoses=[];for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,6),new THREE.MeshBasicMaterial({color:0x9ad8ff,transparent:true,opacity:.7}));k.root.add(h);hoses.push(h)}
    const spray=[];for(let i=0;i<60;i++)spray.push(SPH(k,.16,0xcfeeff,0,0,0,0x3a6a9a,.8));
    /* 구조된 시민들 + 구급대 */
    for(let i=0;i<5;i++)addNpc(k.o,8+(i%3)*1.4,12-Math.floor(i/3)*1.8,PI*.8,{pose:i%2?'sit':'idle',age:20+i*8,male:i%2===0,outfit:GKOUT([0x8aa0c8,0xe8c898,0x3aa86a][i%3],0x3a3a4a,{})});k.B(1.8,.5,.9,0xf4f4f6,-10,.4,12);k.B(1.8,.5,.9,0xf4f4f6,-10,.4,13.4);
    const rescuer=MAN(k,0xe8a83a,0x2a2a32,{hair:0x14141a});rescuer.g.position.set(-8,0,-4);const vict=MAN(k,0x8a3aa8,0x3a3a4a,{hair:0x6a3a1a});
    k.npc(0,12,PI,'preach',true,48,GKOUT(0xffffff,0x2a2a38,{jacket:0xd8283a,tie:0x14141a}));balloon('4구역 진입!',k.root,0,2,12,{s:2,who:k.o});
    /* 제연 팬 + 스프링클러 물줄기 */
    for(let i=0;i<4;i++){const f=k.M(new THREE.CylinderGeometry(1.2,1.2,3,12),0x8a8e98,-6+i*4,9.2,-4-i*10,0x08080a);f.rotation.x=PI/2}
    const rotors=[];for(let i=0;i<4;i++)rotors.push(bx(k.root,.2,2.2,.1,0x3a3a42,-6+i*4,9.2,-2.4-i*10));
    k.ticks.push(T=>{flames.forEach((f,i)=>{const bx0=cars[i%cars.length],t=(T*1.4+i*.17)%1;f.position.set(bx0[0]+Math.sin(i*3+T*6)*1.1,.8+t*3.2,bx0[1]+Math.cos(i*2)*1);f.scale.set(1-t*.5,.6+Math.sin(T*9+i)*.4+t*.8,1-t*.5);f.material.opacity=.9*(1-t*.6)});
      smoke.forEach((s,i)=>{const t=(T*.12+i/40)%1;s.position.set(-6+Math.sin(i*2.3)*6,3+t*7,-34+t*18+Math.cos(i)*3);s.scale.setScalar(.8+t*1.4);s.material.opacity=.55*(1-t*.7)});
      eng.forEach((p,i)=>{const on=Math.floor(T*3+i)%2===0;p[0].visible=on;p[1].visible=!on});
      fire.forEach((m,i)=>{m.aR.rotation.x=-1.4;m.aL.rotation.x=-1.2;m.g.position.z=(6-Math.floor(i/4)*3)-Math.sin(T*.4+i)*.3});
      hoses.forEach((h,i)=>{const a=fire[i].g.position,bx2=-4+i*2.8,bz=-8-i*2;const dx=bx2-a.x,dz=bz-a.z,dy=-1.2,L=Math.hypot(dx,dy,dz);h.position.set(a.x+dx/2,2.3+dy/2,a.z+dz/2);h.scale.y=L;h.lookAt(a.x+dx,2.3+dy,a.z+dz);h.rotateX(PI/2)});
      spray.forEach((s,i)=>{const q=i%4,t=(T*1.6+i*.073)%1,a=fire[q].g.position;const tx=-4+q*2.8,tz=-8-q*2;s.position.set(a.x+(tx-a.x)*t,2.3+Math.sin(t*PI)*2.2-(1-t)*.0-t*1.6,a.z+(tz-a.z)*t);s.material.opacity=.8*(1-t*.3)});
      rotors.forEach((r,i)=>r.rotation.z=T*10+i);rescuer.g.position.set(-8+Math.sin(T*.3)*0,0,-4+((T*1.2)%16)*.9);vict.g.visible=false;rescuer.g.rotation.y=PI;rescuer.lL.rotation.x=Math.sin(T*6)*.5;rescuer.lR.rotation.x=-Math.sin(T*6)*.5;rescuer.aL.rotation.x=-1.3;rescuer.aR.rotation.x=-1.3});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{sp_tail_drill:'시장통 미행 감지 훈련',fr_tunnel_inferno:'터널 연쇄추돌 화재 진압'});
})();
