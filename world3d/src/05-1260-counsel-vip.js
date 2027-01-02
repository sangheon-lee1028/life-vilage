/* ===== 상담원 4~5단계 · 5단계: 아무나 못 하는 상담 — 아이돌 · 국가대표 · 대통령 · 우주비행사 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const COUN=()=>GKOUT(0xf4ecd8,0x4a4a5a,{jacket:0x8a6a4a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const pouf=(k,x,z,c)=>{k.B(.9,.5,.9,c,x,.25,z)};
  const arm=(k,x,z,ry,c)=>{const g=grp(k,x,0,z);g.rotation.y=ry;const b=Bx(g);b(1.2,.5,1.1,c,0,.25,0);b(1.2,.9,.25,c,0,.9,.5);b(.22,.4,1.1,c,-.6,.65,0);b(.22,.4,1.1,c,.6,.65,0)};

  /* ===== 💖 4~5단계: 아이돌 숙소 단체 상담 — 컴백 직전 멤버들 ===== */
  (function(){
    const k=init(GK('counsel_idol',24,16,6,0xe8d8c8,0xf4e8f4,0xd8a8d8,'wood',{pos:[8,5,7.5],look:[0,1,-2]},{hemi:.9,sun:.45},0xfaf0fa));const{B,M,zb}=k;
    canvasPlane(9,3.6,540,216,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ff8ad8');g.addColorStop(1,'#7a5aff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<5;i++){c.beginPath();c.arc(70+i*100,90,32,0,PI*2);c.fill();c.fillRect(42+i*100,124,56,70)}c.fillStyle='#fff';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('COMEBACK  D-3',w/2,40)},k.root,-4,3.3,zb+.2);
    B(7,4,.12,0xcfe8f8,6.5,2.6,zb+.18,{ns:true});for(let i=0;i<8;i++)G(.16,.16,.16,0xfff4c8,3.2+i*.95,4.7,zb+.3,k.root);
    k.shelf(10.6,zb+1,2,2.4,3);for(let i=0;i<4;i++){B(.3,.5,.3,0xffd23f,9.9+i*.45,2.75,zb+1.1,{ns:true})}
    for(let i=0;i<14;i++)B(.5,.04+((i*3)%4)*.02,.36,[0xffd8e8,0xd8e8ff,0xfff0c8][i%3],-10+(i%5)*.55,.04+Math.floor(i/5)*.1,3+(i%2)*.4,{ns:true});
    for(let i=0;i<5;i++)B(.7,.5,.7,PAL[i],-10.6+i*.75,.25,1.4);
    k.M(new THREE.CylinderGeometry(3.4,3.4,.04,24),0xf4d8e8,0,.03,-1.6);
    const seats=[];for(let i=0;i<5;i++){const a=PI*(.2+.6*i/4),x=Math.cos(a+PI)*2.6,z=-1.6-Math.sin(a)*1.6+1.6;seats.push([x,z])}
    const idolC=[0xff8ad8,0x8ad8ff,0xf4f4f6,0xd8b0ff,0xffe08a];
    seats.forEach(([x,z],i)=>{pouf(k,x,z,PAL[(i+4)%8]);k.npc(x,z,face(x,z,0,-3),'sit',i%2===0,20+i,GKOUT(idolC[i],0x2a2a3a,{jacket:i%2?null:idolC[i]}))});
    k.chair(0,-3.2,0x8a6a4a);k.npc(0,-3.2,0,'sit',false,44,COUN());B(.4,.04,.5,0xf4f4f4,.5,1.1,-3,{ns:true});
    k.npc(-9,5,PI*.8,'idle',true,34,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a}));B(.12,2.4,1.2,0xa8784a,-11.9,1.2,5,{ns:true});
    k.sign('오늘은 마음 이야기만 해요',0,5.3,zb+.2,7,.6,'#7a3a8a','#fff',26);
    const leds=[];for(let i=0;i<24;i++)leds.push(G(.9,.08,.08,0xff8ad8,-11.5+i,5.9,zb+.3,k.root));
    k.plant(11,4,1.6);k.lamp(0,4,-1,0xffe8f8,.9,18);
    k.ticks.push((T)=>{leds.forEach((l,i)=>{const h=((T*.15+i/24)%1);l.material.color.setHSL(h,.7,.65)})});
    GFIN(k);
  })();

  /* ===== 🏅 4~5단계: 국가대표 선수단 — 결승 전 멘탈 코칭 (호흡 원이 커졌다 작아진다) ===== */
  (function(){
    const k=init(GK('counsel_athlete',26,16,7,0x4a5a7a,0xdfe8f0,0x2a4a9a,'concrete',{pos:[14,8,13],look:[0,1.6,-2.8]},{hemi:.95,sun:.45},0xdfe6ee));const{B,M,zb}=k;
    for(let i=0;i<14;i++){const x=-11.5+i*1.1;B(1,3,.8,0x3a5a8a,x,1.5,zb+.5);B(.8,1,.04,i%2?0xc83a3a:0xf4f4f6,x,1.9,zb+.92,{ns:true});B(.1,.1,.04,0xd8b84a,x+.3,1.3,zb+.92,{ns:true})}
    [0x3a6ae8,0x14141a,0xe8403a,0xf4d83a,0x3aa86a].forEach((c,i)=>{const t=M(new THREE.TorusGeometry(.42,.07,8,20),c,-2+i*.95-(i>2?.5:0)+(i>2?.05:0),5.4-(i>2?.4:0),zb+.3);});
    k.sign('국가대표 선수단 · 결승 전 멘탈 코칭',0,6.4,zb+.2,11,.8,'#fff','#2a4a9a',30);
    B(5.6,3.4,.15,0x14141a,6,2.6,-4.2,{ns:true});canvasPlane(5.4,3.2,540,320,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#cfe8ff';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('들숨 4초 · 멈춤 4초 · 날숨 6초',w/2,40)},k.root,6,2.6,-4.1);
    const ring=M(new THREE.TorusGeometry(.8,.08,10,30),0x6af0ff,6,2.4,-4);const dot=G(.5,.5,.05,0x6af0ff,6,2.4,-4,k.root);
    k.sign('결승 D-DAY',-8,5.5,zb+.95,3,.7,'#ff4a4a','#14141a',30);
    for(let r=0;r<2;r++){for(let i=0;i<5;i++){const x=-5+i*1.8,z=-1.2+r*2.4;const ya=face(x,z,6,-4);if(!(r===0&&i===2))B(.66,.5,.46,0x8a6a4a,x-Math.sin(ya)*.12,.25,z-Math.cos(ya)*.12).rotation.y=ya;/* 화면 쪽으로 돌린 걸상 */k.npc(x,z,ya,r===0&&i===2?'idle':'sit',(i+r)%2===0,19+i*2+r,GKOUT(0xf4f4f6,0xc83a3a,{jacket:(i+r)%2?0xc83a3a:0xf4f4f6}))}}
    k.npc(4,-3,face(4,-3,-1,0),'wave',false,46,COUN());
    k.npc(-10,4,PI*.8,'idle',true,52,GKOUT(0x2a4a9a,0x2a2a3a,{jacket:0x2a4a9a}));
    for(let i=0;i<5;i++)B(.3,.5,.3,0x3aa8e8,9+i*.4,.25,3.5,{ns:true});
    k.lamp(0,6,0,0xf4f8ff,1,24);
    k.ticks.push((T)=>{const ph=(T%14)/14,s=ph<4/14?.6+ph/(4/14)*.9:ph<8/14?1.5:1.5-(ph-8/14)/(6/14)*.9;ring.scale.setScalar(s);dot.scale.setScalar(s*.9)});
    GFIN(k);
  })();

  /* ===== 🏛️ 5단계: 대통령 심야 상담 — 집무실 벽난로 앞 두 사람 ===== */
  (function(){
    const k=init(GK('counsel_president',22,16,6,0x5a3a2a,0xf0e6d0,0xb8944a,'carpet',{pos:[7.5,4.6,6.5],look:[0,1.2,-2.4]},{hemi:.55,sun:.2},0x1a1620));const{B,M,zb}=k;
    B(5,3.4,.12,0x14183a,-6,2.8,zb+.18,{ns:true});const moon=k.M(new THREE.CylinderGeometry(.5,.5,.05,16),0xfff4d0,-4.8,3.8,zb+.28,0x6a6040);moon.rotation.x=PI/2;for(let i=0;i<10;i++)G(.06,.06,.04,0xffffff,-8+((i*7)%40)/10,2+((i*13)%14)/10,zb+.27,k.root);B(.12,3.4,.14,0xb8944a,-6,2.8,zb+.26,{ns:true});B(5,.12,.14,0xb8944a,-6,2.8,zb+.26,{ns:true});
    B(3.4,2.4,1,0x8a6a4a,0,1.2,zb+.6);B(1.8,1.2,.4,0x14100a,0,.8,zb+1);const fire=[];for(let i=0;i<5;i++)fire.push(G(.3,.4,.2,i%2?0xff8a1a:0xffd23f,-.6+i*.3,.6,zb+1.05,k.root));const fl=k.lamp(0,1,zb+1.6,0xff9a4a,1.2,10);B(4,.2,1.2,0x6a4a2a,0,2.5,zb+.6);
    const em=k.M(new THREE.CylinderGeometry(.7,.7,.06,20),0xd8b84a,0,4.2,zb+.25,0x4a3a10);em.rotation.x=PI/2;k.sign('봉황',0,4.2,zb+.3,.9,.4,'#5a3a08','#d8b84a',22);
    k.flag(4,zb+.6,'#fff','#c83a3a',3.2);k.flag(5.4,zb+.6,'#fff','#2a4a9a',3.2);
    k.shelf(8.6,zb+.8,3,3.2,5);
    arm(k,-1.4,-1.8,PI/2,0x8a2a2a);arm(k,1.4,-1.8,-PI/2,0x8a2a2a);
    k.npc(-1.4,-1.8,PI/2,'sit',true,62,GKOUT(0xf4f4f6,0x14141a,{jacket:0x14142a,tie:0x2a4a9a}));k.npc(1.4,-1.8,-PI/2,'sit',false,50,COUN());
    B(1,.5,.8,0x5a3a22,0,.25,-1.8);for(const dx of[-.2,.2])k.M(new THREE.CylinderGeometry(.1,.08,.16,10),0xf4f4f4,dx,.58,-1.8);const steam=[];for(let i=0;i<6;i++)steam.push(G(.06,.06,.06,0xffffff,0,0,0,k.root));
    for(const x of[-8,8]){k.npc(x,4.6,face(x,4.6,0,0),'idle',true,38,GKOUT(0x14141a,0x14141a,{jacket:0x14141a}))}B(1.6,2.6,.1,0x5a3a22,0,1.3,7.6,{ns:true});
    B(.8,2.4,.4,0x5a3a22,10.2,1.2,1);const pend=grp(k,10.2,1.8,1.25);Bx(pend)(.04,.8,.04,0xd8b84a,0,-.4,0,{ns:true});Bx(pend)(.2,.2,.04,0xd8b84a,0,-.85,0,{ns:true});
    k.lamp(0,4,0,0xffd8a0,.5,16);
    k.ticks.push((T)=>{fire.forEach((f,i)=>{f.scale.y=.6+Math.abs(Math.sin(T*9+i*2))*.9;f.position.y=.5+f.scale.y*.2});fl.intensity=1+Math.sin(T*13)*.25;pend.rotation.z=Math.sin(T*2.2)*.35;steam.forEach((s,i)=>{const u=((T*.5+i/6)%1);s.position.set((i%2?.2:-.2)+Math.sin(T*2+i)*.05,.7+u*.8,-1.8);s.scale.setScalar(1-u)})});
    GFIN(k);
  })();

  /* ===== 🚀 5단계: 우주비행사 귀환 격리 상담 — 유리벽 너머 인터컴 상담 ===== */
  (function(){
    const k=init(GK('counsel_astronaut',26,18,7,0xdfe4ea,0xeef2f6,0x2a4a8a,'concrete',{pos:[8.5,5.5,8.5],look:[0,1.5,-2.6]},{hemi:1,sun:.5},0xe8eef4));const{B,M,zb}=k;
    k.sign('귀환 우주비행사 격리 관찰실',0,6.2,zb+.2,10,.8,'#fff','#2a4a8a',32);
    k.M(new THREE.BoxGeometry(14,4.4,.1),0x9ad0ff,0,2.2,-2.4,0,.22);B(14,.2,.3,0xcfd4dc,0,4.4,-2.4);for(const x of[-7,7])B(.3,4.4,.3,0xcfd4dc,x,2.2,-2.4);
    B(2.2,.5,1.2,0xf4f4f6,-4,.5,-5.6);B(2,.2,1,0xffffff,-4,.8,-5.6,{ns:true});
    k.chair(0,-4.4,0xe8ecf4);k.npc(0,-4.4,0,'sit',true,41,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,cap:null}));B(.5,.3,.2,0x2a4a8a,.3,1.5,-4.2,{ns:true});
    B(1.8,1.2,.1,0x14141a,4,2.4,zb+.5,{ns:true});const vit=[];for(let i=0;i<16;i++)vit.push(G(.08,.08,.04,0x3aff8a,3.2+i*.1,2.4,zb+.58,k.root));
    const earth=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,14),new THREE.MeshLambertMaterial({color:0x3a7ad8,emissive:0x0a1a3a}));earth.position.set(-1,3.4,zb+1.2);k.root.add(earth);const land=new THREE.Mesh(new THREE.SphereGeometry(1.12,8,6),new THREE.MeshLambertMaterial({color:0x3aa86a,wireframe:true}));earth.add(land);
    k.desk(0,-.4,2.6,.9,0x8a8a94,false);B(.1,.4,.1,0x2a2a2a,0,1.05,-.6,{ns:true});B(.2,.12,.2,0x14141a,0,1.3,-.6,{ns:true});const rec=G(.12,.12,.12,0xff2a2a,.9,1.05,-.6,k.root);
    k.chair(0,.8,0x2a4a8a);k.npc(0,.8,PI,'sit',false,52,COUN());
    for(const [x,z] of[[-4,1.6],[4,1.8],[-6,3]])k.npc(x,z,face(x,z,0,-4),'idle',x>0,40+Math.abs(x),GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6}));
    k.sign('MISSION COMPLETE · 180일',8,4.6,zb+.2,5,.6,'#fff','#c83a3a',24);
    k.lamp(0,6,-4,0xf4f8ff,1,20);k.lamp(0,6,2,0xf4f8ff,.8,20);
    k.ticks.push((T)=>{earth.rotation.y=T*.3;rec.visible=Math.sin(T*3)>0;vit.forEach((v,i)=>{const p=((T*1.2)%1.6),d=Math.abs(i*.1-p);v.position.y=2.4+(d<.1?.35*(1-d*10):0)})});
    GFIN(k);
  })();
})();
