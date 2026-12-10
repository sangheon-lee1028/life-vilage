/* ===== ☸️ 스님 새 장면 4개 =====
 * mk_dawn_chant(1) 새벽 도량석 · mk_sagyeong(1-2) 사경(경전 필사) · mk_balwoo(2) 발우공양 · mk_snow_hermitage(3) 설경 산사 수행
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('monk-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MONK=(c)=>({top:c||0x8a8a7a,jacket:null,bottom:c||0x8a8a7a,tie:null,skirt:false,ribbon:null,shoe:0x6a6a5a,bald:true});
  const MONKJ=()=>({top:0x8a8a7a,jacket:0xb8742a,bottom:0x8a8a7a,tie:null,skirt:false,ribbon:null,shoe:0x6a6a5a,bald:true});
  const MANM=(k,robe)=>{const g=new THREE.Group();k.root.add(g);bx(g,.5,.9,.3,robe||0x8a8a7a,0,1.0,0);bx(g,.36,.36,.34,0xeab88f,0,1.55,0);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    return {g,aL:pv(-.34,1.32,.15,.6,robe||0x8a8a7a),aR:pv(.34,1.32,.15,.6,robe||0x8a8a7a),lL:pv(-.13,.6,.2,.6,0x6a6a5a),lR:pv(.13,.6,.2,.6,0x6a6a5a)}};
  const LANTERN=(k,x,y,z,c)=>{const m=SPH(k,.34,c||0xffb04a,x,y,z,c||0xff8a1a);m.scale.y=1.3;G(k,.04,.7,.04,0x2a2a2a,x,y+.8,z);return m};
  const PINE=(k,x,z,s)=>{s=s||1;k.B(.5*s,3*s,.5*s,0x5a3a22,x,1.5*s,z,{ns:true});for(let i=0;i<3;i++)k.M(new THREE.ConeGeometry((2.4-i*.6)*s,2*s,7),0x2a5a3a,x,(3.2+i*1.3)*s,z,0x0a1a0a)};

  /* ---- 새벽 도량석 : 목탁 두드리며 도량을 도는 행자 (1) ---- */
  W('mk_dawn_chant',()=>{const k=init(GK('mk_dawn_chant',50,40,20,0x6a6a62,0x1a2236,0x3a3a42,'stone',{pos:[10,7,22],look:[0,2.5,-6]},{hemi:.5,sun:.15},0x14182a,{x:0,y:0,z:10,yaw:PI}));OPEN(k,['#0a1030','#2a3a6a','#c8826a']);FLOOR(k,150,120,0x5a5a52);
    /* 대웅전 (기와 지붕 + 기둥 + 붉은 문) */
    k.B(22,6,10,0x8a2a1a,0,3,-18);for(let i=0;i<6;i++)k.B(.8,6.2,.8,0xb83a22,-10+i*4,3.1,-12.8,{ns:true});k.B(26,1.2,14,0x2a2e3a,0,7,-18);k.B(18,1.2,12,0x2a2e3a,0,8.2,-18);k.B(10,1.2,10,0x2a2e3a,0,9.4,-18);k.B(.5,1.2,.5,0xffd23f,0,10.6,-18,{ns:true});
    for(let i=0;i<4;i++){k.B(2,4,.2,0x6a3a1a,-6+i*4,2.4,-12.9,{ns:true});G(k,1.6,3.4,.05,0xffd88a,-6+i*4,2.4,-12.82)}k.sign('大雄殿',0,6.2,-12.6,3,.9,'#ffd23f','#2a2e3a',36);
    /* 석탑 + 석등 + 연등 줄 */
    for(let i=0;i<5;i++)k.B(3-i*.4,.9,3-i*.4,0xb8b4a8,0,.45+i*1,-4,{ns:true});k.B(.3,1.6,.3,0xb8b4a8,0,5.6,-4,{ns:true});
    for(const x of[-10,10]){k.B(1,2,1,0xb8b4a8,x,1,-6,{ns:true});k.B(1.8,.4,1.8,0xb8b4a8,x,2.2,-6,{ns:true});G(k,.9,.9,.9,0xffd88a,x,1.7,-6)}
    const lan=[];for(let i=0;i<12;i++)lan.push(LANTERN(k,-14+i*2.5,5+Math.sin(i)*.3,-8,[0xff8a3a,0xffd23f,0xff6a6a][i%3]));k.B(30,.05,.05,0x2a2a2a,0,5.9,-8,{ns:true});
    /* 목탁 치며 도는 행자 + 뒤따르는 스님들 */
    const lead=MANM(k,0x8a8a7a);bx(lead.g,.45,.35,.35,0xb8742a,.2,1.2,.45);const tr=[];for(let i=0;i<3;i++)tr.push(MANM(k,0x8a8a7a));
    const mist=[];for(let i=0;i<12;i++)mist.push(SPH(k,3,0xdce4f0,-30+i*5.5,.6,-8+(i%4)*7,0x808898,.07));const st=[];for(let i=0;i<50;i++)st.push(G(k,.2,.2,.04,0xffffff,-60+(i*29)%120,20+(i%8)*3,-70));const moon=SPH(k,3,0xf4f0d8,30,26,-70,0xe8e0b0);
    k.npc(-12,6,PI*.8,'idle',true,50,MONKJ());for(let i=0;i<4;i++)addNpc(k.o,-5+i*3,8,PI,{pose:'idle',age:30+i,male:true,outfit:MONK()});
    k.ticks.push(T=>{const a=T*.35;lead.g.position.set(Math.cos(a)*9,0,-4+Math.sin(a)*7+0);lead.g.rotation.y=-a+PI;lead.aR.rotation.x=-.9+Math.sin(T*8)*.35;lead.aL.rotation.x=-.5;const s=Math.sin(T*5);lead.lL.rotation.x=s*.4;lead.lR.rotation.x=-s*.4;
      tr.forEach((m,i)=>{const b=a-.45*(i+1);m.g.position.set(Math.cos(b)*9,0,-4+Math.sin(b)*7);m.g.rotation.y=-b+PI;m.aL.rotation.x=-.8;m.aR.rotation.x=-.8;m.lL.rotation.x=s*.4;m.lR.rotation.x=-s*.4});lan.forEach((l,i)=>{l.position.y=5+Math.sin(T*1.5+i)*.12});st.forEach((s2,i)=>s2.visible=Math.sin(T*2+i*1.7)>-.4);mist.forEach((m,i)=>m.position.x=-30+i*5.5+Math.sin(T*.2+i)*2)});GFIN(k)});

  /* ---- 사경 : 경전을 붓으로 옮겨 쓰는 방 (1-2) ---- */
  W('mk_sagyeong',()=>{const k=init(GK('mk_sagyeong',26,20,7,0xb89a68,0xe8dcc0,0x6a4a2a,'wood',{pos:[8,6,14],look:[0,1.2,-2]},{hemi:.8,sun:.4},0xe8dcc0,{x:0,y:0,z:7,yaw:PI}));const zb=k.zb;
    /* 창호문 + 불단 + 향 */
    for(let i=0;i<5;i++){k.B(3,4,.1,0xf4ecd8,-10+i*5,2.6,zb+.2,{ns:true});for(let j=0;j<4;j++)k.B(3,.06,.14,0x6a4a2a,-10+i*5,.9+j*1,zb+.28,{ns:true});k.B(.06,4,.14,0x6a4a2a,-10+i*5,2.6,zb+.28,{ns:true})}
    k.B(5,1,2,0x6a3a1a,0,.5,zb+2);const bd=k.B(1.8,2.2,1.4,0xc89a2a,0,2.1,zb+2);SPH(k,.5,0xe8c84a,0,3.6,zb+2,0xa88a1a);for(let i=0;i<2;i++){LANTERN(k,-2.2+i*4.4,2.4,zb+2,0xffd88a)}
    const smoke=[];for(let i=0;i<10;i++)smoke.push(SPH(k,.14,0xe8e8f0,0,0,0,0xaaaaaa,.4));k.B(.3,.4,.3,0x2a2a2a,1.9,1.1,zb+2.6,{ns:true});
    /* 낮은 책상 + 붓 + 종이 + 앉은 스님/행자들 */
    for(let i=0;i<6;i++){const x=-7.5+(i%3)*6,z=-1+Math.floor(i/3)*4.4;k.B(2,.5,1.2,0x5a3a22,x,.25,z,{ns:true});k.B(1.2,.04,.8,0xf4f0e0,x,.52,z,{ns:true});k.B(.5,.1,.3,0x14141a,x+.6,.56,z,{ns:true});k.B(.05,.5,.05,0xb8742a,x-.3,.7,z,{ns:true}).rotation.z=.4;
      addNpc(k.o,x,z+1.1,PI,{pose:'sit',age:20+i*6,male:i%3!==1,outfit:i%2?MONK():MONKJ(),y:.14})}
    /* 경전 족자 + 두루마리 + 목탁 + 방석 */
    for(let i=0;i<3;i++)canvasPlane(2.4,4.4,60,110,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.fillStyle='#2a1a0a';c.font='bold 16px serif';c.textAlign='center';const t='般若波羅蜜多心經觀自在菩薩'.split('');t.slice(0,12).forEach((ch,j)=>c.fillText(ch,w/2,20+j*8))},k.root,-11+i*.0,3.4,-5+i*2.6,PI/2);
    k.B(.7,.5,.5,0xb8742a,-9,.25,8,{ns:true});k.B(.5,.1,.5,0xc83a3a,9,.06,8,{ns:true});k.npc(10,3,-PI*.6,'preach',true,62,MONKJ());k.sign('사경 · 마음을 쓰다',4,6,zb+.2,8,.9,'#ffd23f','#3a2a1a',32);k.lamp(0,6,0,0xffe8c0,.9,18);
    k.ticks.push(T=>{smoke.forEach((s,i)=>{const t=(T*.3+i/10)%1;s.position.set(1.9+Math.sin(t*6+i)*.2,1.4+t*3.2,zb+2.6);s.material.opacity=.4*(1-t)})});GFIN(k)});

  /* ---- 발우공양 : 침묵 속 한 그릇 식사 (2) ---- */
  W('mk_balwoo',()=>{const k=init(GK('mk_balwoo',32,22,7.5,0xa88a5a,0xe8dcc0,0x5a3a1a,'wood',{pos:[9,6.5,15],look:[0,1,-2]},{hemi:.8,sun:.4},0xe8dcc0,{x:0,y:0,z:8,yaw:PI}));const zb=k.zb;
    /* 긴 마루 + 두 줄 마주 앉은 스님 + 발우(4개 그릇) */
    for(const s of[-1,1]){k.B(26,.04,2,0x6a4a2a,0,.05,s*3.2,{ns:true});for(let i=0;i<9;i++){const x=-11+i*2.7;const z=s*3.2;addNpc(k.o,x,z+s*1.5,s>0?PI:0,{pose:'sit',age:22+i*4,male:i%4!==3,outfit:i%2?MONK():MONKJ(),y:.2});
      k.B(.1,.12,.1,0x1a1a1a,x,.12,z+s*.3,{ns:true});for(let j=0;j<4;j++)k.M(new THREE.CylinderGeometry(.32-j*.04,.22-j*.03,.18,12),0x6a1a1a,x-.3+j*.2,.14+j*.08,z-s*.4,0x200808)}}
    /* 죽비 든 어른 스님 + 큰 솥(공양간) + 배식 */
    k.npc(-13,0,-PI/2,'preach',true,64,MONKJ());for(let i=0;i<2;i++)k.B(1.4,1.2,1.4,0x2a2a2a,12+i*2,.6,-7);k.B(5,.9,1.6,0x6a4a2a,12.5,.45,-5.6);
    for(let i=0;i<3;i++)addNpc(k.o,11+i*1.8,-4.4,PI,{pose:'idle',age:30+i*8,male:i!==1,outfit:MONK()});
    /* 창 + 현판 + 연등 + 김 */
    for(let i=0;i<4;i++){k.B(3.4,3.6,.1,0xf4ecd8,-10+i*6.6,3,zb+.2,{ns:true});k.B(.07,3.6,.14,0x6a4a2a,-10+i*6.6,3,zb+.28,{ns:true})}k.sign('발우공양 · 한 톨도 남기지 않습니다',0,6.4,zb+.2,14,.9,'#ffd23f','#3a2a1a',30);
    for(let i=0;i<5;i++)LANTERN(k,-10+i*5,5.8,-2,[0xff8a3a,0xffd23f][i%2]);const steam=[];for(let i=0;i<14;i++)steam.push(SPH(k,.35,0xffffff,0,0,0,0xcccccc,.35));k.lamp(0,6,0,0xffe8c0,.9,22);
    k.ticks.push(T=>{steam.forEach((s,i)=>{const t=(T*.25+i/14)%1;s.position.set(12+(i%2)*2+Math.sin(t*5+i)*.3,1.5+t*3.5,-7);s.scale.setScalar(1+t);s.material.opacity=.35*(1-t)})});GFIN(k)});

  /* ---- 설경 산사 : 눈 내리는 겨울 안거 (3) ---- */
  W('mk_snow_hermitage',()=>{const k=init(GK('mk_snow_hermitage',60,44,22,0xf4f8ff,0xcfd8e8,0x6a7a8a,'snow',{pos:[11,8,24],look:[0,3,-8]},{hemi:.95,sun:.6},0xcfd8e8,{x:0,y:0,z:10,yaw:PI}));OPEN(k,['#8a98b0','#c8d0e0','#f0f2f8']);FLOOR(k,160,130,0xf4f8ff);
    /* 설산 + 소나무 숲 */
    for(let i=0;i<6;i++)k.M(new THREE.ConeGeometry(20+(i%3)*6,26+(i%2)*10,5),[0xe8eef8,0xd8e0ee][i%2],-70+i*28,12,-70,0xa8b0c0);
    for(let i=0;i<14;i++)PINE(k,-30+(i*13)%60,-26-((i*7)%12),1+(i%3)*.2);for(const x of[-18,20])PINE(k,x,2,1.3);
    /* 눈 덮인 선방 (작은 한옥) + 굴뚝 연기 + 불 켜진 창 */
    k.B(14,4.5,8,0x6a3a1a,0,2.25,-14);k.B(17,1.4,11,0xf4f8ff,0,5.2,-14);k.B(11,1.2,9,0xf4f8ff,0,6.3,-14);k.B(.8,3,.8,0x5a5a62,5,7.5,-15);G(k,2.4,2.2,.05,0xffd88a,-3,2.4,-9.95);G(k,2.4,2.2,.05,0xffd88a,3,2.4,-9.95);k.sign('禪房',0,4.4,-9.9,3,.8,'#ffd23f','#2a1a0a',34);
    const smoke=[];for(let i=0;i<12;i++)smoke.push(SPH(k,.5,0xe8e8f0,5,9,-15,0xaaaaaa,.4));
    /* 돌탑 · 장독대 · 장작 */
    for(let i=0;i<7;i++)k.M(new THREE.SphereGeometry(1.1-i*.12,8,6),0x8a8a92,-12,.7+i*.9,-4+0,0x202026);for(let i=0;i<4;i++)k.M(new THREE.CylinderGeometry(.6,.45,1,10),0x4a3a2a,10+i*1.4,.5,-8,0x100c08);
    for(let i=0;i<8;i++)k.B(2,.4,.4,0x6a4a2a,14+(i%3)*.1,.25+Math.floor(i/3)*.4,-12+(i%2)*.0,{ns:true});
    /* 눈 쓸기 + 수행 정진 */
    const sweep=MANM(k,0x8a8a7a);bx(sweep.g,.08,2,.08,0x6a4a2a,.5,.9,.6).rotation.x=.4;sweep.g.position.set(-6,0,4);const wk=MANM(k,0x8a8a7a);
    k.npc(6,4,PI*.8,'sit',true,60,MONKJ());k.B(2.6,.3,2.6,0x8a2a1a,6,.2,4,{ns:true});addNpc(k.o,-14,6,PI*.9,{pose:'idle',age:28,male:true,outfit:MONK()});
    /* 눈송이 */
    const N=500,pos=new Float32Array(N*3),b=[];for(let i=0;i<N;i++)b.push([(Math.random()-.5)*80,Math.random()*30,-30+Math.random()*60,.5+Math.random()]);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const snow=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:.28,transparent:true,opacity:.9,depthWrite:false}));snow.frustumCulled=false;k.root.add(snow);
    /* 발자국 */
    for(let i=0;i<10;i++)k.B(.3,.02,.5,0xb8c0d0,-6+i*.7,.03,4-i*.8,{ns:true});
    k.ticks.push(T=>{for(let i=0;i<N;i++){const q=b[i];pos[i*3]=q[0]+Math.sin(T*.7+i)*1;pos[i*3+1]=((q[1]-T*q[3]*1.6)%30+30)%30;pos[i*3+2]=q[2]}geo.attributes.position.needsUpdate=true;
      smoke.forEach((s,i)=>{const t=(T*.2+i/12)%1;s.position.set(5+Math.sin(t*4+i)*.5+t*2,8.6+t*6,-15);s.scale.setScalar(1+t*1.6);s.material.opacity=.4*(1-t)});sweep.g.rotation.y=PI*.5;sweep.g.position.x=-6+Math.sin(T*.8)*1.5;sweep.aR.rotation.x=-.8+Math.sin(T*3)*.3;sweep.aL.rotation.x=-.6;const s=Math.sin(T*3);sweep.lL.rotation.x=s*.3;sweep.lR.rotation.x=-s*.3});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{mk_dawn_chant:'새벽 도량석',mk_sagyeong:'사경(경전 필사)',mk_balwoo:'발우공양',mk_snow_hermitage:'설경 산사 안거'});
})();
