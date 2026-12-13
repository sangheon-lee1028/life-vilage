/* ===== ☕ 바리스타 1단계·2단계 전용 장면 =====
 * bar_latte   (1단계) 라떼아트 연습 — 이른 아침 연습 바, 우유 피처로 하트를 붓는 신입, 망친 연습 잔이 쭉 늘어서 있고 선배가 팔짱 끼고 코칭. 증기·떠오르는 하트
 * bar_cupping (2단계) 커핑 시음 수업 — 둥근 커핑 테이블에 컵 10개가 원형으로, 스푼으로 소리 내어 시음, 점수표·향 휠 포스터·모래시계, 수석 바리스타가 평가
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('bar-early scene',e)}};
  /* 하트 모양 그림 */
  const heartPlane=(k,sz,x,y,z,col)=>{const p=canvasPlane(sz,sz,64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=col||'#fff8ec';c.beginPath();c.moveTo(w/2,h*.82);c.bezierCurveTo(w*.02,h*.52,w*.14,h*.12,w/2,h*.34);c.bezierCurveTo(w*.86,h*.12,w*.98,h*.52,w/2,h*.82);c.fill()},k.root,x,y,z,0);p.rotation.x=-PI/2;return p};
  /* 커피잔(받침 포함) + 윗면 크레마 */
  const CUP=(k,x,y,z,top,foam)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);
    const m=new THREE.MeshLambertMaterial({color:0xf8f4ec});const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.11,.18,14),m);c.position.y=.09;g.add(c);const sa=new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,.02,16),m);g.add(sa);
    const t=new THREE.Mesh(new THREE.CircleGeometry(.145,14),new THREE.MeshBasicMaterial({color:top||0x6a3c1e}));t.rotation.x=-PI/2;t.position.y=.185;g.add(t);
    if(foam){const f=new THREE.Mesh(new THREE.CircleGeometry(.07+Math.random()*.05,10),new THREE.MeshBasicMaterial({color:0xf8ecd8}));f.rotation.x=-PI/2;f.position.set((Math.random()-.5)*.1,.188,(Math.random()-.5)*.1);g.add(f)}return g};

  /* ===================== 🥛 라떼아트 연습 (1단계) ===================== */
  W(()=>{const k=init(GK('bar_latte',16,12,5.4,0xb48a5a,0xf0e0c8,0x7a4a2a,'wood',{pos:[6.2,3.7,7.4],look:[-.6,1.3,-1.8]},{hemi:.9,sun:.45},0xf0e0c8,{x:.2,y:0,z:1.9,yaw:3.14}));const{B,M}=k;
    /* 뒷벽: 벽돌 띠 + 선반(원두 병·머그) + 칠판 */
    for(let r=0;r<3;r++){B(11,.12,.6,0x6a4426,0,1.6+r*1.1,-5.3,{ns:true});for(let i=0;i<16;i++){const x=-5+i*.66;CYL(k,.17,.17,.4,[0xc8a878,0xd8b888,0xb89868,0xe8d0a8][(i+r)%4],x,1.85+r*1.1,-5.3,0x140a04);CYL(k,.18,.18,.07,0x3a2a1a,x,2.1+r*1.1,-5.3)}}
    canvasPlane(3.4,2.3,300,200,(c,w,h)=>{c.fillStyle='#22302a';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a2e';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#f4ecd8';c.textAlign='center';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('오늘의 라떼아트 연습',w/2,40);c.font="21px 'Malgun Gothic',sans-serif";c.textAlign='left';['하트  ✔ ✔ ✔','튤립  ✔ ✔','로제타  ✔','백조  …'].forEach((t,i)=>c.fillText(t,38,84+i*34));c.strokeStyle='#ffb0b0';c.lineWidth=3;c.beginPath();c.moveTo(w-90,40);c.lineTo(w-30,40);c.stroke()},k.root,-3.9,3.2,-5.15,0);
    /* 연습 바: 긴 나무 바 + 에스프레소 머신 + 연습 잔 12개(하트가 점점 나아진다) */
    B(8.4,1.1,1.7,0x6a4020,0,.55,-1.5);B(8.8,.14,2,0xe8d4b0,0,1.17,-1.5);
    const mach=new THREE.Group();mach.position.set(-2.8,1.24,-1.5);k.root.add(mach);const mb=new THREE.Mesh(new THREE.BoxGeometry(1.8,.9,1),new THREE.MeshLambertMaterial({color:0xc8ccd0}));mb.position.y=.45;mach.add(mb);const mt=new THREE.Mesh(new THREE.BoxGeometry(1.9,.1,1.1),new THREE.MeshLambertMaterial({color:0x4a4a52}));mt.position.y=.95;mach.add(mt);
    for(const x of[-.5,.5]){const ph=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.12,10),new THREE.MeshLambertMaterial({color:0x2a2a30}));ph.position.set(x,.32,.55);mach.add(ph);const hd=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.5),new THREE.MeshLambertMaterial({color:0x2a1a10}));hd.position.set(x,.32,.9);mach.add(hd)}
    const wand=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.7,6),new THREE.MeshLambertMaterial({color:0xaab0b6}));wand.position.set(.85,.5,.3);wand.rotation.z=.25;mach.add(wand);
    const cups=[];for(let i=0;i<12;i++){const x=-1.2+(i%6)*.62,z=-1.95+Math.floor(i/6)*.62;const g=CUP(k,x,1.24,z,[0x7a4a26,0x6a3c1e,0x8a5a30][i%3],false);cups.push(g);
      if(i<8){const h=heartPlane(k,.2+i*.012,x,1.43,z,i<3?'#e8d4b8':'#fff6e8');h.rotation.z=(i%3-1)*.5-(i<3?.4:0);h.scale.set(1+(i<3?.5:0),1-(i<3?.2:0),1)}
      else{heartPlane(k,.26,x,1.434,z,'#fffaf0')}}
    /* 우유 피처(증기) 3개 + 하트를 붓는 피처 */
    for(const [x,z] of[[1.9,-1.1],[2.5,-1.4],[3.1,-1.1]]){const p=CYL(k,.17,.12,.3,0xc8ccd0,x,1.39,z);k.M(new THREE.BoxGeometry(.06,.06,.18),0xc8ccd0,x,1.46,z+.2)}
    const pitch=new THREE.Group();pitch.position.set(-.5,1.75,-.6);k.root.add(pitch);const pb=new THREE.Mesh(new THREE.CylinderGeometry(.19,.14,.34,14),new THREE.MeshLambertMaterial({color:0xd8dce0}));pb.position.y=0;pitch.add(pb);const ps=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.22),new THREE.MeshLambertMaterial({color:0xd8dce0}));ps.position.set(0,.14,.16);pitch.add(ps);pitch.rotation.x=.55;
    const pour=G(k,.03,.36,.03,0xfff8ec,-.5,1.58,-.4);
    /* 앞 연습 테이블 · 사람 */
    B(2.6,.1,1.2,0xc8986a,3.6,.95,2.6);for(const sx of[-1,1])for(const sz of[-1,1])B(.1,.95,.1,0x6a4020,3.6+sx*1.1,.48,2.6+sz*.45,{ns:true});
    for(let i=0;i<4;i++)CUP(k,2.9+i*.45,1,2.6,0x6a3c1e,false);heartPlane(k,.22,3.35,1.04,2.6,'#fff6e8');
    k.npc(2.9,-.2,.1,'carry',false,36,GKOUT(0x3a2a22,0x2a2a32,{jacket:0x2a2a32,cap:0xf4f0e6,shoe:0x2a1a10}));
    /* 하트 떠오름 · 증기 */
    const hearts=[];for(let i=0;i<7;i++){const h=heartPlane(k,.26,0,0,0,'#ff8aa8');h.rotation.x=0;hearts.push({m:h,ph:i/7})}
    const steam=[];for(let i=0;i<12;i++)steam.push({m:SPH(k,.1,0xffffff,0,0,0,0x404040,.35),ph:i/12,x:i%2?-1.95:2.5});
    for(const [x,y,z] of[[-2.2,4.8,0],[0,4.8,1],[2.2,4.8,-.5]]){const wire=CYL(k,.02,.02,1.6,0x2a2a2a,x,5.5,z);const sh=k.M(new THREE.ConeGeometry(.5,.4,12),0xd8a860,x,y,z,0x301808);G(k,.2,.2,.2,0xffe0a0,x,y-.2,z)}
    k.sign('라떼아트 연습 — 오늘은 하트부터',0,4.6,-5.2,6.4,.8,'#5a3a1e','#f8ecd8',34);
    k.ticks.push(T=>{pitch.rotation.x=.55+Math.sin(T*1.6)*.1;pitch.position.x=-.5+Math.sin(T*1.6)*.12;pour.scale.y=.8+.2*Math.sin(T*8);pour.material&&0;
      hearts.forEach(o=>{const q=(T*.25+o.ph)%1;o.m.position.set(-1.2+Math.sin(q*5+o.ph*9)*.5+o.ph*2.6,1.7+q*1.6,-1.3);o.m.material.opacity=1-q});
      steam.forEach(o=>{const q=(T*.5+o.ph)%1;o.m.position.set(o.x+Math.sin(q*6)*.12,1.55+q*1,o.x<0?-1.2:-1.2);o.m.scale.setScalar(.6+q*1.8);o.m.material.opacity=.35*(1-q)})});GFIN(k)});

  /* ===================== 🥄 커핑 시음 수업 (2단계) ===================== */
  W(()=>{const k=init(GK('bar_cupping',16,12,5.4,0x8a6a44,0xece0cc,0x6a4428,'wood',{pos:[6.4,4.2,7.2],look:[-.4,1.1,-.8]},{hemi:.92,sun:.45},0xece0cc,{x:1.6,y:0,z:2.4,yaw:3.4}));const{B,M}=k;
    /* 둥근 커핑 테이블: 컵 10개 + 스푼 + 점수표 + 모래시계 */
    CYL(k,.7,.9,1,0x5a3a1e,0,.5,-.4);const tb=CYL(k,3,3,.14,0xe8d4b0,0,1.06,-.4);tb.geometry=new THREE.CylinderGeometry(3,3,.14,36);
    const lazy=new THREE.Group();lazy.position.set(0,1.18,-.4);k.root.add(lazy);
    const cupsG=[];for(let i=0;i<10;i++){const a=i/10*PI*2,x=Math.cos(a)*2.1,z=Math.sin(a)*2.1;const g=new THREE.Group();g.position.set(x,0,z);lazy.add(g);const m=new THREE.MeshLambertMaterial({color:0xf8f4ec});const c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.24,14),m);c.position.y=.12;g.add(c);
      const col=[0x7a4a26,0x5a3016,0x8a5a30,0x4a2610][i%4];const top=new THREE.Mesh(new THREE.CircleGeometry(.2,14),new THREE.MeshBasicMaterial({color:col}));top.rotation.x=-PI/2;top.position.y=.245;g.add(top);
      const crust=new THREE.Mesh(new THREE.CircleGeometry(.17,12),new THREE.MeshBasicMaterial({color:0x2a1608}));crust.rotation.x=-PI/2;crust.position.y=.25;g.add(crust);
      const sp=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.5,5),new THREE.MeshLambertMaterial({color:0xc0c4ca}));sp.position.set(.2,.3,0);sp.rotation.z=-.7;g.add(sp);cupsG.push(g)}
    for(let i=0;i<10;i++){const a=i/10*PI*2,x=Math.cos(a)*2.75,z=-.4+Math.sin(a)*2.75;const sheet=k.M(new THREE.BoxGeometry(.5,.02,.38),0xfdf9ee,x,1.14,z);sheet.rotation.y=-a}
    for(const [x,z] of[[-1,-1.2],[1.1,-1.6]]){const hg=new THREE.Group();hg.position.set(x,1.13,z);k.root.add(hg);const gm=new THREE.MeshLambertMaterial({color:0xe0eaf0,transparent:true,opacity:.55});const b1=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),gm);b1.position.y=.12;hg.add(b1);const b2=b1.clone();b2.position.y=.32;hg.add(b2);const sand=new THREE.Mesh(new THREE.ConeGeometry(.06,.14,6),new THREE.MeshBasicMaterial({color:0xe8c878}));sand.position.y=.1;hg.add(sand)}
    /* 뒷벽: 향 휠 포스터 + 점수 보드 + 선반(생두 자루) */
    canvasPlane(3,3,240,240,(c,w,h)=>{c.clearRect(0,0,w,h);const cols=['#e84a5f','#f6b93b','#8f63d9','#3cb878','#e8d8a8','#8a5a2a','#3c8fe0','#ff8a5c','#c8c040','#7a9a3a','#e07a4a','#a0522d'];cols.forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(120,120);c.arc(120,120,112,i/12*PI*2,(i+1)/12*PI*2);c.fill()});c.fillStyle='#f8f0dc';c.beginPath();c.arc(120,120,48,0,PI*2);c.fill();c.fillStyle='#3a2a1a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('커피',120,118);c.fillText('향 휠',120,142)},k.root,-4.2,3.1,-5.15,0);
    canvasPlane(3.4,2.2,300,190,(c,w,h)=>{c.fillStyle='#22302a';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a2e';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#f4ecd8';c.textAlign='center';c.font="bold 25px 'Malgun Gothic',sans-serif";c.fillText('커핑 점수표',w/2,40);c.font="20px 'Malgun Gothic',sans-serif";c.textAlign='left';[['향','8.5'],['산미','8.0'],['바디','7.5'],['밸런스','8.5']].forEach(([a,b],i)=>{c.fillText(a,50,78+i*30);c.textAlign='right';c.fillText(b,w-50,78+i*30);c.textAlign='left'})},k.root,3.2,3.1,-5.15,0);
    for(let r=0;r<2;r++){B(5,.12,.7,0x6a4426,0,1.4+r*1.2,-5.3,{ns:true});for(let i=0;i<8;i++){CYL(k,.3,.34,.6,0xc8a46a,-2.2+i*.62,1.75+r*1.2,-5.3,0x140a04)}}
    /* 사람: 수석 바리스타(점수표) + 나(스푼으로 시음) + 동료 */
    k.npc(-3.6,.6,-1.2,'carry',false,44,GKOUT(0x3a2a22,0x2a2a32,{jacket:0x3a2a22,cap:0xf4f0e6,shoe:0x2a1a10}));
    k.npc(3.9,-.4,1.9,'idle',true,30,GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x6a3a22}));
    k.npc(-.6,-3.7,0,'idle',false,28,GKOUT(0xf0e0d0,0x3a3a46,{jacket:0xc8a878}));
    /* 향 · 증기 */
    const steam=[];for(let i=0;i<20;i++)steam.push({m:SPH(k,.08,0xffffff,0,0,0,0x404040,.32),ph:i/20,a:(i%10)/10*PI*2});
    for(const [x,z] of[[-3,0],[0,2.6],[3,0]]){const wire=CYL(k,.02,.02,1.4,0x2a2a2a,x,5.6,z);k.M(new THREE.ConeGeometry(.55,.4,12),0xd8a860,x,4.9,z,0x301808);G(k,.2,.2,.2,0xffe0a0,x,4.7,z)}
    k.sign('커핑 시음 수업 — 향 · 산미 · 바디 · 밸런스',0,4.7,-5.2,8.6,.8,'#5a3a1e','#f8ecd8',34);
    k.ticks.push(T=>{lazy.rotation.y=T*.12;steam.forEach(o=>{const q=(T*.45+o.ph)%1,x=Math.cos(o.a+T*.12)*2.1,z=-.4+Math.sin(o.a+T*.12)*2.1;o.m.position.set(x+Math.sin(q*7+o.ph*9)*.1,1.5+q*1.2,z);o.m.scale.setScalar(.6+q*1.7);o.m.material.opacity=.32*(1-q)})});GFIN(k)});
})();
