/* ===== 🌟 새 바탕 장면 5곳 (8차) — 녹음실·격납고·경찰청·병원·서재 자리에 변화 =====
 * tape_studio 아날로그 녹음실 · carrier_deck 항공모함 갑판 · night_precinct 야간 형사과 · director_suite 병원장실 · rain_study 빗소리 서재
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room8 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🎚️ 아날로그 녹음실 ============ */
  W('tape_studio',()=>{
    const k=IN('tape_studio',22,13,5.4,0x6a4a30,0x3a2a24,0x2a1c18,'wood',{pos:[11.4,6,14.6],look:[0,1.8,-3]},{hemi:.85,sun:.2},0x1a1210,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 방음 패널 벽 */
    for(let i=0;i<14;i++)for(let j=0;j<3;j++)B(1.2,1.2,.16,[0x7a3a2a,0x3a5a6a,0x8a6a3a][(i+j)%3],-9.1+i*1.4,1.4+j*1.4,zb+.1);
    /* 믹싱 콘솔 (왼쪽 뒤) */
    B(6,.9,1.6,0x2a2020,-6,.45,-4.6);B(6,.12,1.9,0x3a2e2a,-6,.98,-4.6,{ns:true});
    const kn=[];for(let i=0;i<16;i++){B(.1,.04,.5,0xd8d0c0,-8.4+i*.32,1.06,-4.6,{ns:true});kn.push(glow(.08,.04,.08,i%3?0x4aff8a:0xffe04a,-8.4+i*.32,1.1,-4.9,root))}
    k.ticks.push(T=>kn.forEach((m,i)=>{m.visible=Math.sin(T*3+i*1.3)>-.4}));
    chair(root,-6,-2.9,0x2a2a2a,0x2a2a2a);k.npc(-6,-2.9,PI,'typing',true,36,out(0x5a4a3a,0x2a2a32));
    /* 오른쪽 뒤: 릴 테이프 기계 두 대 */
    const reels=[];for(const x of[4.4,7.6]){B(2.2,1.6,1.1,0x3a3a40,x,.8,-5.2);B(2,.06,1,0x8a8a92,x,1.62,-5.2,{ns:true});for(const dx of[-.5,.5]){const r=CYL(k,.46,.46,.08,0xc8c8d0,x+dx,1.9,-4.64);r.rotation.x=PI/2;reels.push(r);CYL(k,.12,.12,.1,0x1a1a1a,x+dx,1.9,-4.6).rotation.x=PI/2}B(.5,.2,.1,0x1a1a22,x,1.2,-4.62,{ns:true});glow(.3,.1,.04,0xff3a3a,x,1.2,-4.56,root)}
    k.ticks.push(T=>reels.forEach((r,i)=>{r.rotation.y=T*2+i}));
    /* 오른쪽 끝: 유리 보컬 부스 */
    for(const dz of[-1.4,1.4]){B(.12,3.2,.12,0x4a3a2a,10,1.6,-1+dz)}B(.12,.12,2.9,0x4a3a2a,10,3.2,-1);const gl=glow(.05,2.8,2.7,0x9ad0e8,10,1.6,-1,root);gl.material.transparent=true;gl.material.opacity=.2;
    CYL(k,.03,.03,1.6,0x2a2a2a,10.6,.8,-1);CYL(k,.1,.1,.02,0x1a1a1a,10.6,1.5,-1.1);
    /* 왼쪽 끝: 업라이트 피아노 */
    B(1.6,1.5,.7,0x2a1c14,-9.4,.75,-1.6);B(1.5,.08,.5,0xf4f0e0,-9.4,1.05,-1.2,{ns:true});
    /* 녹음 중 표시등 */
    B(2,.5,.1,0x1a1010,0,4.3,zb+.2,{ns:true});const rec=glow(1.8,.4,.06,0xff2a2a,0,4.3,zb+.3,root);k.ticks.push(T=>{rec.visible=(T%2)<1.4});label(root,1.7,.36,'ON AIR  REC','#ffe8e8','#00000000',0,4.3,zb+.34,28);
    k.lamp(0,4.6,-2,0xffc880,.8,16);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ✈️ 항공모함 갑판 ============ */
  W('carrier_deck',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h*.62);g.addColorStop(0,'#3a78c8');g.addColorStop(1,'#c8e4f8');c.fillStyle=g;c.fillRect(0,0,w,h*.62);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(70+i*130,50+(i%2)*34,64,11,0,0,PI*2);c.fill()}const s=c.createLinearGradient(0,h*.62,0,h);s.addColorStop(0,'#2a6a9a');s.addColorStop(1,'#144a78');c.fillStyle=s;c.fillRect(0,h*.62,w,h*.38);c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<30;i++)c.fillRect(rnd(i)*w,h*.64+rnd(i+5)*h*.3,14+rnd(i+9)*26,2)};
    const k=OUT('carrier_deck',0x6a7078,sky,{pos:[9.6,5.8,14],look:[0,1.6,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.9},0xb8d8f0);const {B,M,root}=k;
    /* 갑판 표시선 */
    B(.3,.02,26,0xf4d040,0,.02,-6,{ns:true});for(const x of[-5.5,5.5])B(.2,.02,26,0xeeeeee,x,.02,-6,{ns:true});for(let i=0;i<6;i++)B(2.4,.02,.3,0xeeeeee,0,.02,-16+i*3,{ns:true});
    /* 함교 탑 (오른쪽 뒤) */
    B(4,6.4,3,0x8a9098,11,3.2,-9);B(4.6,.5,3.6,0x6a7078,11,6.6,-9);for(let i=0;i<3;i++)B(.9,.7,.1,0x2a4a6a,9.8+i*1.2,5.2,-7.45,{ns:true});B(.2,3,.2,0x4a4a52,12.4,8.4,-9);
    const rad=B(2.6,.14,.4,0x4a4a52,11,8.8,-9,{ns:true});k.ticks.push(T=>{rad.rotation.y=T*2.4});
    /* 전투기 (왼쪽 뒤) */
    const jet=grp(root,-7,0,-6);{const b=Bx(jet);b(1.2,1,7,0x7a8088,0,1.4,0,{ns:true});b(.9,.6,1.8,0x3a5a7a,0,2,-1.6,{ns:true});b(7,.12,2.2,0x6a7078,0,1.3,.6,{ns:true});b(2.8,.1,1,0x6a7078,0,1.4,3,{ns:true});b(.1,1.4,1,0x5a6068,-.5,2.2,3.2,{ns:true});b(.1,1.4,1,0x5a6068,.5,2.2,3.2,{ns:true});b(.5,.5,.5,0x4a4a52,-.9,.9,0,{ns:true});b(.5,.5,.5,0x4a4a52,.9,.9,0,{ns:true});b(.3,.5,.3,0x1a1a22,0,.5,-2,{ns:true})}jet.rotation.y=.3;jet.scale.set(1.5,1.5,1.5);jet.position.set(-8,0,-7);
    /* 갑판 사람들 (색 조끼) */
    k.npc(-2.8,-7.4,PI*.9,'idle',true,30,out(0xf4d020,0x2a3a5a,{cap:0xf4d020}));k.npc(4.2,-5.4,-PI*.8,'idle',false,27,out(0xe83a2a,0x2a3a5a,{cap:0xe83a2a}));k.npc(-3.6,-2.6,PI*.7,'idle',true,35,out(0x3aa83a,0x2a3a5a,{cap:0x3aa83a}));
    /* 연료 호스 / 사다리 / 난간 */
    B(.2,.2,3,0x2a2a2a,-3.4,.2,-4.6,{ns:true});for(let i=0;i<12;i++)B(.08,1,.08,0x8a8a92,-12+i*2.2,.5,3.8,{ns:true});B(26,.08,.08,0x8a8a92,0,1,3.8,{ns:true});
    /* 갈매기 */
    const bd=[];for(let i=0;i<5;i++)bd.push(glow(.4,.04,.12,0xf4f4f4,0,0,0,root));k.ticks.push(T=>bd.forEach((m,i)=>{const q=(T*.05+i*.2)%1;m.position.set(-22+q*44,8+Math.sin(T*1.4+i)*.5+i*.7,-18);m.rotation.z=Math.sin(T*6+i)*.4}));
    k.o.snapSit=0;run(k,0xb8d8f0);
  });

  /* ============ 🕵️ 야간 형사과 ============ */
  W('night_precinct',()=>{
    const k=IN('night_precinct',22,13,5,0x4a4e56,0x3a424e,0x262a34,'concrete',{pos:[11.2,6,14.4],look:[0,1.8,-3]},{hemi:.8,sun:.18},0x0e121c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 사건 게시판 + 붉은 실 */
    B(7,3,.14,0x8a6a42,0,3,zb+.1);const ph=[];for(let i=0;i<8;i++){const x=-3+i*.86,y=3.4+(i%2)*-.9;B(.6,.7,.04,[0xf4f0e0,0xe8e0c8][i%2],x,y,zb+.2,{ns:true});ph.push([x,y])}
    for(let i=0;i<7;i++){const a=ph[i],b=ph[i+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);B(len,.025,.02,0xe02a2a,(a[0]+b[0])/2,(a[1]+b[1])/2,zb+.24,{ns:true}).rotation.z=Math.atan2(dy,dx)}
    /* 책상 두 줄 (왼쪽·오른쪽 뒤) + 모니터 + 형사 */
    for(const x of[-7,6.6]){B(3.2,.1,1.4,0x7a7a82,x,.9,-4.2);B(3.2,.9,.1,0x4a4a52,x,.45,-3.6,{ns:true});B(.8,.6,.06,0x0a0c14,x,1.4,-4.5);glow(.7,.5,.03,0x4a9aff,x,1.4,-4.46,root);B(.5,.03,.3,0x2a2a30,x,.97,-3.9,{ns:true});chair(root,x,-2.8,0x3a3a44,0x3a3a44)}
    k.npc(-7,-2.8,PI,'typing',true,41,out(0x6a5a4a,0x2a2a32,{tie:0x8a2a2a}));k.npc(6.6,-2.8,PI,'typing',false,29,out(0x4a6a7a,0x2a2a32));
    /* 오른쪽 벽: 커피 머신과 캐비닛 */
    B(1.2,2,.8,0x4a4a52,10.2,1,-5.6);B(.6,.3,.1,0x1a1a1a,10.2,1.7,-5.18,{ns:true});glow(.2,.08,.04,0xff6a2a,10.2,1.9,-5.14,root);for(let i=0;i<3;i++)B(1,2.2,.7,0x6a7078,-10.4+0,1.1,-1.8-i*1.2).rotation.y=0;
    /* 벽시계와 깜빡이는 형광등 */
    mesh(root,new THREE.CylinderGeometry(.5,.5,.08,20),0xf4f0e8,-8.6,4,zb+.16,PI/2,0,0);B(.04,.34,.04,0x1a1a1a,-8.6,4.12,zb+.22,{ns:true});
    const tb=glow(3,.1,.3,0xdce8ff,0,4.8,-2.4,root);k.ticks.push(T=>{tb.visible=!(Math.sin(T*9)>.93)});
    k.lamp(0,4.4,-1,0xc8d8ff,.7,16);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🩺 병원장실 ============ */
  W('director_suite',()=>{
    const k=IN('director_suite',20,12,4.8,0x6a4a34,0xd8d2c4,0x8a7a64,'wood',{pos:[10.4,5.6,13.4],look:[0,1.8,-2.8]},{hemi:1,sun:.4},0x4a5a6a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 큰 창 + 도시 */
    B(9,3.4,.12,0x3a3a40,2,2.8,zb+.1);canvasPlane(8.6,3,430,150,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9ad0f0');g.addColorStop(1,'#e8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<22;i++){const bw=12+rnd(i)*30,bh=30+rnd(i+20)*80;c.fillStyle=['#7a8aa8','#8a98b4','#6a7a98'][i%3];c.fillRect(i*(w/22),h-bh,bw,bh)}c.fillStyle='#fff';c.fillRect(w*.5-1,0,3,h)},root,2,2.8,zb+.2);
    /* 학위·감사패 벽 (왼쪽 뒤) */
    for(let i=0;i<6;i++)B(.9,1.2,.08,[0x6a4a2a,0x3a3a4a][i%2],-9.2+(i%3)*1.2,3+Math.floor(i/3)*-1.5,zb+.12);for(let i=0;i<6;i++)B(.7,.9,.04,0xf4f0e0,-9.2+(i%3)*1.2,3+Math.floor(i/3)*-1.5,zb+.18,{ns:true});
    /* 원장 책상 (왼쪽 뒤) */
    B(4,.12,1.6,0x4a2e1c,-5,.95,-4.2);B(4,.9,.12,0x3a2414,-5,.45,-3.5,{ns:true});B(.12,.9,1.5,0x3a2414,-6.9,.45,-4.2,{ns:true});B(.12,.9,1.5,0x3a2414,-3.1,.45,-4.2,{ns:true});B(.8,.5,.05,0x0a0c14,-5.6,1.3,-4.4);glow(.7,.42,.03,0x7ab8ff,-5.6,1.3,-4.36,root);CYL(k,.06,.06,.3,0xc89a3a,-4.2,1.15,-4.2);
    chair(root,-5,-2.8,0x2a2a32,0x2a2a32);k.npc(-5,-2.8,PI,'sit',true,56,out(0xf4f4f4,0x2a2a32,{jacket:0xf4f4f4}));
    /* 오른쪽: 책장과 골격 모형, 화분 */
    for(let i=0;i<2;i++)B(1.1,3.2,.6,0x5a3a22,8.8+0,1.6,-5.8+i*1.2);B(.5,1.6,.5,0xeee8dc,6,.8,-5.6);mesh(root,new THREE.SphereGeometry(.28,8,6),0xeee8dc,6,1.9,-5.6);
    CYL(k,.34,.3,.5,0x8a5a3a,-9.4,.25,-1);M(new THREE.SphereGeometry(.6,8,6),0x3a8a4a,-9.4,1.2,-1);
    /* 벽 장식: 십자 엠블럼 */
    B(1.4,.4,.1,0xc83a3a,-1,4.2,zb+.16,{ns:true});B(.4,1.4,.1,0xc83a3a,-1,4.2,zb+.16,{ns:true});
    k.lamp(0,4.2,-2,0xfff0d8,.9,16);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌧️ 빗소리 서재 ============ */
  W('rain_study',()=>{
    const k=IN('rain_study',18,12,4.6,0x5a3e2a,0x3a2c26,0x2a2018,'wood',{pos:[9.6,5.4,13],look:[0,1.8,-2.6]},{hemi:.75,sun:.15},0x121a24,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 아치창과 빗줄기 */
    B(6,3.6,.12,0x2a2018,2,2.7,zb+.1);B(5.6,3.2,.04,0x16202e,2,2.7,zb+.18,{ns:true});B(.1,3.2,.06,0x4a3a2a,2,2.7,zb+.24,{ns:true});B(5.6,.1,.06,0x4a3a2a,2,2.7,zb+.24,{ns:true});
    const dr=[];for(let i=0;i<34;i++)dr.push(glow(.03,.5,.02,0xa8c8f0,0,0,zb+.3,root));k.ticks.push(T=>dr.forEach((m,i)=>{const q=(T*(.9+rnd(i)*.5)+rnd(i+3))%1;m.position.set(-.6+rnd(i+11)*5.2,4.3-q*3.4,zb+.3)}));
    const fl=glow(5.4,3,.02,0xcfe0ff,2,2.7,zb+.26,root);fl.material.transparent=true;fl.material.opacity=0;k.ticks.push(T=>{const s=(T%9);fl.material.opacity=s>8.5?.35*Math.max(0,Math.sin((s-8.5)*20)):0});
    /* 책장 (양옆 벽) */
    for(let i=0;i<5;i++){B(1.4,3.6,.5,0x4a3220,-8.2+i*1.5-1.5,1.8,zb+.4);for(let j=0;j<4;j++)B(1.2,.5,.3,[0x8a3a3a,0x3a5a8a,0x6a8a4a,0xc8a04a][(i+j)%4],-8.2+i*1.5-1.5,.7+j*.8,zb+.42,{ns:true})}
    /* 책상과 스탠드 (왼쪽) */
    B(3.4,.12,1.5,0x6a4a2a,-5.2,.95,-3.6);B(.12,.9,1.4,0x4a3018,-6.8,.45,-3.6,{ns:true});B(.12,.9,1.4,0x4a3018,-3.6,.45,-3.6,{ns:true});B(.8,.05,.5,0x2a2a32,-5.2,1.04,-3.8,{ns:true});B(.8,.5,.04,0x1a1a22,-5.2,1.3,-4.1,{ns:true});glow(.7,.42,.03,0x9ad0ff,-5.2,1.3,-4.06,root);
    for(let i=0;i<4;i++)B(.5,.12,.4,[0x8a3a3a,0x3a5a8a][i%2],-4.2,1.06+i*.12,-3.6,{ns:true});
    CYL(k,.05,.05,.7,0x4a4a52,-6.2,1.3,-3.8);glow(.5,.2,.5,0xffd890,-6.2,1.7,-3.8,root);k.lamp(-6.2,1.9,-3.8,0xffd890,.9,8);
    chair(root,-5.2,-2.3,0x6a2a2a,0x6a2a2a);k.npc(-5.2,-2.3,PI,'study',true,33,out(0x5a6a8a,0x2a2a32));
    /* 오른쪽: 안락의자 + 플로어 램프 + 고양이 방석 */
    B(1.6,.5,1.4,0x7a3a3a,6.6,.45,-4);B(1.6,1.2,.3,0x7a3a3a,6.6,1,-4.6);CYL(k,.05,.05,2.4,0x3a3a3a,8.4,1.2,-4.6);glow(.6,.4,.6,0xffc880,8.4,2.5,-4.6,root);k.lamp(8.4,2.5,-4.6,0xffc880,.8,9);
    mesh(root,new THREE.SphereGeometry(.28,8,6),0xe8a860,5.6,.2,-1.8);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
