/* ===== IT·공학 3/4/5단계 전용 장면 9개 — 장면마다 공간 구조와 움직이는 장치가 다르다 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const HELM=(c)=>GKOUT(0xe8e8ee,0x4a4a5a,{jacket:0xe88a3a,cap:c||0xf4d83a});
  const LAB=()=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6});
  const HOOD=(c)=>GKOUT(c,0x2a2a3a,{jacket:c});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x2a4a9a});
  const DRESS=(c)=>GKOUT(c||0xe8608a,c||0xe8608a,{skirt:true});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em,op);
  const car=(p,x,y,z,c)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);const b=Bx(g);b(2.2,.55,1.1,c,0,.45,0,{ns:true});b(1.1,.5,.95,c,-.1,.95,0,{ns:true});b(.9,.34,.97,0xbfe4ff,-.1,.95,0,{ns:true});for(const dx of[-.7,.7])for(const dz of[-.55,.55])b(.45,.45,.2,0x1a1a1a,dx,.22,dz,{ns:true});return g};
  const FW=(k,cx,cy,cz,col,n,R,per,off)=>{const ps=[];for(let i=0;i<n;i++){const a=Math.random()*PI*2,e=Math.acos(2*Math.random()-1);ps.push({m:G(.22,.22,.22,col[i%col.length],cx,cy,cz,k.root),d:[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3]})}
    k.ticks.push((T)=>{const t=(((T+off)%per)+per)%per/per;const u=Math.min(1,t/.7);for(const p of ps){if(t>.85){p.m.visible=false;continue}p.m.visible=true;p.m.position.set(cx+p.d[0]*R*u,cy+p.d[1]*R*u-u*u*2.2,cz+p.d[2]*R*u);const s=1-u*.7;p.m.scale.set(s,s,s)}})};
  const ROBOT=(k,x,z,col,ph,yaw)=>{const g=grp(k,x,0,z);if(yaw)g.rotation.y=yaw;const b=Bx(g);b(1.2,.4,1.2,0x2a2a32,0,.2,0);const j0=new THREE.Group();j0.position.y=.4;g.add(j0);Bx(j0)(.8,.6,.8,col,0,.3,0);const j1=new THREE.Group();j1.position.y=.6;j0.add(j1);Bx(j1)(.4,2,.4,col,0,1,0);const j2=new THREE.Group();j2.position.y=2;j1.add(j2);const b2=Bx(j2);b2(.35,.35,1.8,col,0,0,.8);b2(.5,.2,.5,0x2a2a32,0,0,1.8);
    k.ticks.push((T)=>{j0.rotation.y=Math.sin(T*.8+ph)*1.0;j1.rotation.x=.3+Math.sin(T*1.3+ph)*.4;j2.rotation.x=-.4+Math.sin(T*1.7+ph)*.5});return g};
  const flagLine=(k,x0,x1,y,z,n)=>{for(let i=0;i<n;i++){const t=i/(n-1),x=x0+(x1-x0)*t,sag=1.1*(1-Math.pow(2*t-1,2));G(.5,.4,.04,PAL[i%PAL.length],x,y-sag,z,k.root)}};

  /* ============ 💻 개발자 3단계 (시니어·팀 리드): 새벽 장애 대응 워룸 ============ */
  (function(){
    const k=init(GK('dev_war_room',26,16,6,0x1a1a2a,0x1a2036,0x0e1220,'carpet',{pos:[15,8.5,13],look:[0,1.4,-3]},{hemi:.55,sun:.25},0x0a0e18));const{B,M,zb}=k;
    B(20,4.4,.2,0x0a0a12,0,3.3,zb+.2,{ns:true});
    const red=G(19.2,3.8,.04,0x5a1414,0,3.3,zb+.34,k.root),grn=G(19.2,3.8,.04,0x14502a,0,3.3,zb+.34,k.root);
    const sr=k.sign('서비스 장애 발생 · 오류율 98%',0,3.6,zb+.38,15,1.2,'#ffd0c8','rgba(0,0,0,0)',46),sg=k.sign('복구 완료 · 정상 운영 중',0,3.6,zb+.38,15,1.2,'#d0ffd8','rgba(0,0,0,0)',46);
    const chips=[];for(let i=0;i<12;i++)chips.push(G(1.1,.5,.04,0xff3a3a,-7.6+i*1.38,2.3,zb+.4,k.root));
    k.sign('AM 03:12',10.6,5.4,zb+.2,2.6,.7,'#ff6a5a','#14141a',30);
    const beacon=G(.5,.5,.5,0xff2a2a,-11,5.5,zb+.5,k.root);
    const mons=[];
    for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=-7.5+c*5,z=-2.6+r*4;B(3.4,.08,1.1,0x3a3a46,x,.78,z);for(const dx of[-1.5,1.5])B(.08,.76,.08,0x2a2a32,x+dx,.38,z,{ns:true});for(const dx of[-.9,.9]){B(.9,.6,.06,0x15151c,x+dx,1.25,z-.3,{ns:true});mons.push(G(.8,.5,.03,0xff4a4a,x+dx,1.25,z-.26,k.root))}
      B(.6,.06,.5,0x8a5a2a,x-1.4,.84,z+.2,{ns:true});B(.16,.3,.16,0xf4f4f4,x+1.4,.97,z+.2,{ns:true});
      k.chair(x,z+1.1,0x2a2a4a);k.npc(x,z+1.1,PI,'sit',(c+r)%3!==0,24+c*3+r*2,HOOD([0x3a5aa8,0x4a8a6a,0x8a4a6a,0x6a6a7a][(c+r)%4]))}
    B(.1,2.6,6,0xf4f4f4,-12.6,2.2,-1.5,{ns:true});k.sign('원인: 캐시 만료 → DB 과부하',-12.52,2.8,-1.5,4.2,.7,'#2a2a8a','#f4f4f4',20,PI/2);k.sign('롤백 → 핫픽스 배포',-12.52,2,-1.5,4.2,.7,'#2a2a8a','#f4f4f4',20,PI/2);
    k.npc(0,-5.2,0,'wave',true,38,HOOD(0x2a2a3a));k.npc(2.2,-5.2,0,'cheers',false,30,HOOD(0x8a3a6a));k.npc(-2.2,-5.2,0,'cheers',true,27,HOOD(0x3a6a8a));
    k.plant(11.5,-6,2);k.lamp(0,5,0,0x8aa8ff,.9,24);
    k.ticks.push((T)=>{const rec=(T%10)/10>.5;red.visible=sr.visible=!rec;grn.visible=sg.visible=rec;chips.forEach((c,i)=>c.material.color.setHex(rec?0x3aff8a:((Math.floor(T*3)+i)%3===0?0xff3a3a:0xff8a3a)));mons.forEach((m,i)=>m.material.color.setHex(rec?0x6aff9a:(Math.sin(T*6+i)>0?0xff5a4a:0xffa04a)));beacon.visible=!rec&&Math.sin(T*8)>0});
    GFIN(k);
  })();

  /* ============ 🛰️ 개발자 4단계 (CTO): 글로벌 서비스 런칭 관제센터 ============ */
  (function(){
    const k=init(GK('dev_launch_control',32,22,9,0x14161e,0x0e1626,0x0a1020,'carpet',{pos:[17,11,19],look:[0,2.2,-5]},{hemi:.6,sun:.25},0x080c16));const{B,M,zb}=k;
    B(27,7,.2,0x080a12,0,4.6,zb+.2,{ns:true});
    canvasPlane(9,5.2,450,260,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#1c4a6a';const bl=[[60,70,90,50],[110,150,50,70],[220,60,110,60],[250,130,60,70],[340,80,60,40],[370,160,40,40]];for(const b of bl)c.fillRect(b[0],b[1],b[2],b[3])},k.root,-8.5,4.9,zb+.34);
    const pings=[[-10.8,5.9],[-9.4,4.2],[-7.4,5.7],[-6.9,4.3],[-5.6,6.1],[-5,4.6]].map(p=>G(.3,.3,.04,0x4af0ff,p[0],p[1],zb+.4,k.root));
    B(11,.9,.1,0x1a2030,2.2,3.2,zb+.36,{ns:true});const fill=G(10.6,.6,.06,0x3aff8a,2.2,3.2,zb+.44,k.root);
    k.sign('글로벌 런칭 · 동시 접속자',2.2,4.4,zb+.34,10,.9,'#cfe8f0','rgba(0,0,0,0)',34);
    const goal=k.sign('100만 명 돌파!',2.2,5.9,zb+.34,8,1.2,'#ffe27a','rgba(0,0,0,0)',54);
    k.sign('LIVE',10.8,6.4,zb+.34,2,.8,'#ff4a4a','rgba(0,0,0,0)',40);
    for(let r=0;r<3;r++){const z=-2+r*4.2;for(let c=0;c<7;c++){const x=-9+c*3;B(2.6,.08,1,0x2a3040,x,.78,z);for(const dx of[-1.2,1.2])B(.08,.76,.08,0x1a1a24,x+dx,.38,z,{ns:true});B(.9,.55,.05,0x15151c,x,1.25,z-.3,{ns:true});G(.8,.45,.03,[0x4af0ff,0x3aff8a,0xffd23f][(r+c)%3],x,1.25,z-.26,k.root);
      if(r===0){k.chair(x,z+1.1,0x2a2a4a);k.npc(x,z+1.1,PI,'sit',c%2===0,26+c*2,HOOD(PAL[(c+r)%8]))}else k.npc(x,z+1.1,PI,'cheers',(c+r)%2===0,25+c*2+r,HOOD(PAL[(c*3+r)%8]))}}
    k.npc(0,-5,0,'cheers',true,45,SUIT(0x14142a,0x3a8aff));k.npc(-2.6,-5,0,'cheers',false,38,DRESS(0xe8608a));k.npc(2.6,-5,0,'wave',true,41,SUIT(0x2a2a3a));
    for(const x of[-14,14])k.plant(x,-8,2);k.lamp(0,7,0,0x8aa8ff,1,30);
    k.ticks.push((T)=>{const f=(T%12)/12,ff=Math.min(1,f/.88);fill.scale.x=Math.max(.02,ff);fill.position.x=2.2-5.3+10.6*ff/2;fill.material.color.setHex(f>.88?(Math.sin(T*10)>0?0xffe27a:0xffffff):0x3aff8a);goal.visible=f>.88;pings.forEach((p,i)=>{const s=.6+Math.abs(Math.sin(T*2+i))*1.2;p.scale.set(s,s,1)})});
    GFIN(k);
  })();

  /* ============ 🦄 개발자 5단계 (스타트업 대표): 유니콘 달성 — 밤 옥상 파티 ============ */
  (function(){
    const k=init(GK('startup_unicorn',30,20,12,0x3a3a4a,0x0a1030,0x1a1a30,'concrete',{pos:[17,8.5,15],look:[0,3.2,-4]},{hemi:.55,sun:.2},0x060a20));const{B,M,zb}=k;
    for(let i=0;i<22;i++){const h=4+((i*7)%9),x=-14+i*1.3,w=1.1;B(w,h,1,0x141a38,x,h/2+1,-9.3,{ns:true});for(let j=0;j<h*1.2;j++)if((i*5+j*3)%4===0)G(.16,.2,.04,0xffd870,x+((j%2)-.5)*.5,1.6+j*.8,-8.78,k.root)}
    B(30,1,.4,0x2a2a3a,0,.5,-8.4);
    for(const x of[-12,12])B(.14,4.4,.14,0x2a2a2a,x,2.2,-3);
    for(let i=0;i<26;i++){const t=i/25,x=-12+t*24,sag=1.3*(1-Math.pow(2*t-1,2));G(.2,.2,.2,[0xffe0a0,0xffc86a,0xfff4c8][i%3],x,4.3-sag,-3,k.root)}
    const un=grp(k,0,0,-5),u=Bx(un);u(5,.5,2.6,0x3a3a4a,0,.25,0);u(3,1.3,1.3,0xf8f8ff,0,2.1,0);for(const dx of[-1.1,1.1])for(const dz of[-.4,.4])u(.4,1.4,.4,0xf8f8ff,dx,.95+.25,dz);u(.9,1.6,.9,0xf8f8ff,1.5,3.1,0);u(1.3,.8,.9,0xf8f8ff,2.3,3.7,0);u(.14,.14,.2,0x1a1a2a,2.6,3.9,.5);
    const horn=new THREE.Mesh(new THREE.ConeGeometry(.2,1,8),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x5a4000}));horn.position.set(2.5,4.5,0);horn.rotation.z=-.35;un.add(horn);
    [0xe8403a,0xf4d83a,0x3aa86a,0x3a6ae8,0x8a3ac8].forEach((c,i)=>{u(.3,.5,.9,c,1.1-i*.05,3.9-i*.28,0);u(.5,.3,.4,c,-1.6-i*.18,2.5-i*.3,0)});
    k.sign('UNICORN · 기업가치 1조',0,.7,-3.65,4.4,.6,'#ffe27a','#1a1a30',24);k.lamp(0,5,-3,0xffb8e8,1.1,16);
    const col=[0xff4a6a,0xffd23f,0x4af0ff,0x6aff8a,0xffffff];FW(k,-9,9,-8.5,col,30,4.2,3.6,0);FW(k,9,10,-8.5,col.slice().reverse(),30,4.6,3.9,1.3);FW(k,0,11,-8.5,col,34,5.2,4.4,2.4);FW(k,-4,8,-8.5,col,24,3.4,3.3,.7);
    B(3.4,.1,3.4,0xf4f4f6,7,.95,2.5);cyl(k,.14,.14,.9,0x4a3a2a,7,.45,2.5);for(let i=0;i<3;i++){cyl(k,.12,.1,.5,0x3aa86a,6.3+i*.7,1.25,2.5)}B(.8,.04,.55,0xf4f0e0,7.6,1.03,2.5,{ns:true});
    k.npc(7,.9,0,'wave',false,33,DRESS(0x2a2a3a));k.npc(5.4,3.8,PI*.7,'wave',true,52,SUIT(0x14142a,0xd8b84a));k.npc(8.6,3.8,-PI*.7,'wave',true,48,SUIT(0x3a3a4a));
    for(let i=0;i<9;i++){const a=PI*(.15+i*.08),x=-9+i*1.8;k.npc(x,2.2+(i%3)*1.1,face(x,2.2,0,-5),'cheers',i%2===0,23+i*2,HOOD(PAL[i%8]))}
    for(const x of[-13,13])k.plant(x,3,3);
    GCONF(k,{x:0,z:0,w:24,d:14,h:10,n:150,pal:[0xffd23f,0xff6a9a,0x6aa8ff,0xffffff]});GFIN(k);
  })();

  /* ============ ⚙️ 엔지니어 3단계 (수석): 로봇 셀 시제품 가동 시험 ============ */
  (function(){
    const k=init(GK('eng_robot_cell',28,18,7,0x7a7a82,0xdfe3ea,0xe8c83a,'concrete',{pos:[16,9.5,15],look:[0,1.2,-3]},{hemi:.95,sun:.5},0xd8dce4));const{B,M,zb}=k;
    for(let i=0;i<16;i++){B(1,.04,.5,i%2?0x1a1a1a:0xf4d83a,-7.5+i,.03,.6,{ns:true});B(1,.04,.5,i%2?0x1a1a1a:0xf4d83a,-7.5+i,.03,-7,{ns:true})}
    for(let i=0;i<9;i++){B(.12,1.2,.12,0xf4d83a,-8+i*2,.6,.6,{ns:true});B(.12,1.2,.12,0xf4d83a,-8+i*2,.6,-7,{ns:true})}B(16,.1,.1,0xf4d83a,0,1.1,.6,{ns:true});B(16,.1,.1,0xf4d83a,0,.6,.6,{ns:true});B(.1,.1,7.6,0xf4d83a,-8,1.1,-3.2,{ns:true});B(.1,.1,7.6,0xf4d83a,8,1.1,-3.2,{ns:true});
    M(new THREE.BoxGeometry(16,1.6,.05),0x9ad0ff,0,1.5,.7,0,.18);
    B(12,.5,1.8,0x3a3a42,0,.5,-3.2);B(12.2,.1,.1,0xf4d83a,0,.82,-2.3,{ns:true});for(let i=0;i<13;i++)B(.4,.12,1.9,0x5a5a62,-6+i,.78,-3.2,{ns:true});
    const crates=[];for(let i=0;i<4;i++){const g=grp(k,0,.85,-3.2);Bx(g)(1,.8,1,[0x8a6a3a,0x3a8aa8,0xa8663a,0x6a8a3a][i],0,.4,0,{ns:true});Bx(g)(.6,.1,.6,0xf4f4f4,0,.82,0,{ns:true});crates.push(g)}
    ROBOT(k,-3.5,-5.6,0xe8601a,0);ROBOT(k,3.5,-5.6,0xe8601a,1.8);ROBOT(k,0,-.2,0x3a7ae8,.9,PI);
    B(.2,4.4,.2,0x4a4a52,-9.4,2.2,-6);const lA=G(.5,.4,.5,0xff3a2a,-9.4,4.6,-6,k.root),lB=G(.5,.4,.5,0xffd23f,-9.4,5,-6,k.root),lC=G(.5,.4,.5,0x3aff8a,-9.4,5.4,-6,k.root);
    B(12,2.4,.2,0x15151c,0,5.4,zb+.2,{ns:true});k.sign('시제품 가동 시험 · 불량률 0.02%',0,5.7,zb+.34,11,.9,'#cfe8f0','#0a1626',34);k.sign('PASS',0,4.7,zb+.34,3,.8,'#3aff8a','#0a1626',40);
    k.npc(6,2,PI*.9,'idle',true,50,LAB());k.npc(7.6,2.2,PI*1.1,'idle',false,38,HELM(0xf4f4f6));k.npc(-6,2,face(-6,2,0,-3),'idle',true,34,HELM());k.npc(-7.6,2.4,face(-7.6,2.4,0,-3),'idle',false,31,LAB());k.npc(-4.6,2.8,face(-4.6,2.8,0,-3),'wave',true,29,HELM());k.npc(4.4,2.8,face(4.4,2.8,0,-3),'cheers',false,33,HELM(0xf4f4f6));
    k.npc(0,3.4,0,'wave',true,52,GKOUT(0xe8e8ee,0x3a3a4a,{jacket:0xf4f4f6,cap:0xf4f4f6,tie:0x2a4a9a}));
    k.plant(-12.8,3,2);k.plant(12.8,3,2);k.lamp(0,6,0,0xfff8e8,1.1,24);
    k.ticks.push((T)=>{crates.forEach((g,i)=>{g.position.x=(((i*3.4+T*1.4+6)%13.6)+13.6)%13.6-6.8});const ph=Math.floor(T*1.2)%3;lA.visible=false;lB.visible=ph===1;lC.visible=ph!==1});
    GFIN(k);
  })();

  /* ============ 🔬 엔지니어 4단계 (연구소장): 신기술 공개 시연 ============ */
  (function(){
    const k=init(GK('eng_lab_unveil',28,20,8,0xc8ccd4,0xeef2f8,0x3a6ab8,'concrete',{pos:[15,9,15],look:[0,1.8,-3.4]},{hemi:.95,sun:.4},0xdfe6ee));const{B,M,zb}=k;
    k.sign('특허 등록 · 차세대 구동 기술 공개',0,6.6,zb+.2,12,.9,'#fff','#2a4a8a',34);
    canvasPlane(7,3,420,180,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#6af0ff';c.font='bold 26px sans-serif';c.fillText('E = mc²   η = 0.94',20,50);c.fillText('∇·B = 0   τ = Iα',20,95);c.fillText('PATENT No. 10-2031-0042',20,140)},k.root,-7,3.6,zb+.2);
    B(7.4,3.4,.12,0x2a2a32,-7,3.6,zb+.12,{ns:true});
    B(5.6,.4,5.6,0x8a8a94,0,.2,-3.4);cyl(k,2.4,2.4,4.4,0x8ad0ff,0,2.6,-3.4,0,.2);B(5.6,.3,5.6,0x8a8a94,0,4.9,-3.4,{ns:true});
    const rotor=grp(k,0,2.6,-3.4);const rb=Bx(rotor);rb(3.6,.2,.4,0x4a8ad8,0,0,0,{ns:true});rb(.4,.2,3.6,0x4a8ad8,0,.3,0,{ns:true});rb(3.2,.2,.4,0x6ab0ff,0,-.4,0,{ns:true});const core=G(.9,.9,.9,0x6af0ff,0,2.6,-3.4,k.root);
    const coil=grp(k,-8.6,0,-4);const cb=Bx(coil);cb(1.4,.5,1.4,0x3a3a42,0,.25,0);cyl(k,.2,.7,2.6,0xb87333,-8.6,1.8,-4);const top=M(new THREE.TorusGeometry(.7,.25,10,20),0xcfcfd8,-8.6,3.3,-4);top.rotation.x=PI/2;
    const arcs=[];for(let i=0;i<6;i++)arcs.push(G(.06,1.6,.06,0xb8e8ff,-8.6,3.6,-4,k.root));
    B(4,.9,2.2,0x3a3a46,8.4,.45,-3.6);const holo=grp(k,8.4,2.6,-3.6);const hm=new THREE.Mesh(new THREE.OctahedronGeometry(1.3),new THREE.MeshBasicMaterial({color:0x6af0ff,wireframe:true}));holo.add(hm);const hm2=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.4,1.4),new THREE.MeshBasicMaterial({color:0xffe27a,wireframe:true}));holo.add(hm2);G(2.4,.05,2.4,0x3a8aff,8.4,.95,-3.6,k.root);
    const lo=[];const N=12;for(let i=0;i<N;i++){const a=PI*(.08+.84*i/(N-1)),r=6.2,x=Math.cos(a+PI)*r*(i%2?1:1),z=-3.4+Math.sin(a)*r*(i%2?1:-.5);const px=Math.cos(PI+a)*r,pz=-3.4+(i<6?Math.sin(a)*r*.65+1.5:-Math.sin(a)*r*.45-1);k.npc(px,pz,face(px,pz,0,-3.4),i%3===0?'cheers':'idle',i%2===0,28+i*3,LAB())}
    k.npc(0,2.2,0,'wave',true,56,GKOUT(0xf4f4f6,0x1a1a2a,{jacket:0xf4f4f6,tie:0x2a4a9a}));k.npc(2.2,2.4,PI,'cheers',false,40,LAB());
    k.plant(-12.8,4,2);k.plant(12.8,4,2);k.lamp(0,6,-3,0xcfe8ff,1.1,22);k.lamp(0,2.6,-3.4,0x6ab8ff,1.4,12);
    k.ticks.push((T)=>{rotor.rotation.y=T*3;holo.rotation.y=T*.9;holo.rotation.x=Math.sin(T*.6)*.4;hm2.rotation.z=T*1.3;core.scale.setScalar(.8+Math.abs(Math.sin(T*4))*.5);arcs.forEach((a,i)=>{const on=Math.sin(T*18+i*2.1)>-.1,ang=Math.sin(T*13+i*5)*PI*2,len=1+Math.abs(Math.sin(T*21+i))*1.2;a.visible=on;a.scale.y=len;a.position.set(-8.6+Math.cos(ang)*.9,3.3+Math.sin(ang*.7)*.6,-4+Math.sin(ang)*.9);a.rotation.z=ang;a.rotation.x=ang*.5})});
    GFIN(k);
  })();

  /* ============ 🚗 엔지니어 5단계 (총괄 사장): 신제품 첫 출고식 — 컨베이어 라인 ============ */
  (function(){
    const k=init(GK('eng_factory_rollout',42,20,9,0x6a6a72,0xcfd4dc,0xe8c83a,'concrete',{pos:[22,10,17],look:[0,1.6,-3.4]},{hemi:.95,sun:.5},0xd0d4dc));const{B,M,zb}=k;
    B(38,.5,3,0x3a3a42,0,.25,-3.6);B(38,.12,.2,0xf4d83a,0,.56,-2.1,{ns:true});B(38,.12,.2,0xf4d83a,0,.56,-5.1,{ns:true});
    for(let i=0;i<38;i++)B(.3,.1,3.1,0x5a5a62,-18.5+i,.52,-3.6,{ns:true});
    const cars=[];const cc=[0xe8403a,0x3a6ae8,0xf4d83a,0xf4f4f6,0x3aa86a,0xe88a3a,0x8a3ac8,0x2a2a3a];for(let i=0;i<8;i++)cars.push(car(k.root,0,.55,-3.6,cc[i]));
    ROBOT(k,-14,-6.4,0xe8601a,0);ROBOT(k,-9,-6.4,0xe8601a,1.2);ROBOT(k,-14,-.9,0x3a7ae8,2.2,PI);ROBOT(k,-9,-.9,0x3a7ae8,3.1,PI);
    const rib=G(.1,.5,3.4,0xe8303a,11,1.8,-3.6,k.root);B(.12,2.6,.12,0xcfcfd8,11,1.3,-1.8,{ns:true});B(.12,2.6,.12,0xcfcfd8,11,1.3,-5.4,{ns:true});
    k.sign('NEW MODEL · 첫 출고식',0,7.4,zb+.2,16,1.4,'#ffe27a','#8a1a1a',56);k.sign('총괄 사장 · 신제품 발표',0,5.7,zb+.2,10,.8,'#fff','#2a3a5a',30);
    const sc=grp(k,10,1.4,-.6);const sb=Bx(sc);sb(.2,1.4,.1,0xd8b84a,-.2,.4,0,{ns:true});sb(.2,1.4,.1,0xd8b84a,.2,.4,0,{ns:true});sc.rotation.z=.3;
    k.npc(10,.5,0,'wave',true,56,SUIT(0x14142a,0xc83a3a));k.npc(12.2,.7,0,'cheers',false,48,DRESS(0xe8608a));k.npc(7.8,.7,0,'cheers',true,50,SUIT(0x3a3a4a));
    const VEST=(c)=>GKOUT(0xe8e8ee,0x3a3a4a,{jacket:c||0xe88a3a,cap:c||0xf4f4f6});
    for(let i=0;i<20;i++){const x=-17+i*1.75;k.npc(x,.3+(i%2)*1.1,0,i%3===0?'wave':'cheers',i%2===0,25+i,VEST(i%2?0xe88a3a:0xf4d83a))}
    for(let i=0;i<14;i++){const x=-16+i*2.5;G(.12,6,.12,0x4a4a52,x,3,-9,k.root);}for(let i=0;i<8;i++){const m=M(new THREE.SphereGeometry(.45,10,8),PAL[i%8],-14+i*4,7.6+(i%2)*.5,-1);}
    const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-15+i*6,8.4,-3,[0xfff0c8,0xff9a6a][i%2],8,1.3));
    GCONF(k,{x:2,z:-1,w:30,d:14,h:9,n:220,pal:[0xffd23f,0xe8403a,0xffffff,0x3a6ae8]});
    k.ticks.push((T)=>{cars.forEach((c,i)=>{c.position.x=(((-18+i*4.6+T*2.4+18)%36)+36)%36-18});rib.visible=(T%12)<8;sc.rotation.z=.3+Math.sin(T*3)*.25;bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.8+i)*.4})});
    GFIN(k);
  })();

  /* ============ 🏗️ 건축·정비 3단계 (숙련 기술자): 상량식 — 골조 + 타워크레인 ============ */
  (function(){
    const k=init(GK('build_topping',34,22,16,0x8a8478,0xbfe4ff,0xa89a78,'concrete',{pos:[19,9,18],look:[0,4.2,-5]},{hemi:1,sun:.8},0xbfe4ff));const{B,M,zb}=k;
    for(const x of[-6,0,6])for(const z of[-8.4,-3.6]){B(.6,9.2,.6,0x8a9ab0,x,4.6,z)}
    for(const y of[3,6,9]){for(const z of[-8.4,-3.6])B(12.6,.4,.4,0xa8b8d0,0,y,z,{ns:true});for(const x of[-6,0,6])B(.4,.4,5.2,0xa8b8d0,x,y,-6,{ns:true})}
    B(12.8,.3,5.2,0x9a9a9a,0,3.2,-6);B(12.8,.3,5.2,0x9a9a9a,0,6.2,-6);B(6.4,.3,5.2,0x9a9a9a,-3.2,9.2,-6);
    B(.08,3,.08,0x6a4a2a,0,10.7,-6,{ns:true});canvasPlane(1.6,.9,160,90,(c,w,h)=>{c.fillStyle='#d83a3a';c.fillRect(0,0,w/2,h);c.fillStyle='#3a6ad8';c.fillRect(w/2,0,w/2,h)},k.root,.9,11.8,-6);
    B(1,.7,.7,0xd8a82a,-5,4,-7,{ns:true});B(1,.7,.7,0xd8a82a,-5.6,6.8,-7,{ns:true});
    B(.9,14.4,.9,0xe8a81a,10,7.2,-7);for(let i=0;i<7;i++)B(.12,.12,1.2,0xcf8a0a,10,1+i*2,-7,{ns:true});
    const jib=grp(k,10,14.6,-7);const jb=Bx(jib);jb(18,.6,.7,0xe8a81a,-8,0,0);jb(5,.5,.7,0xe8a81a,3,0,0);jb(2,1.6,1.2,0x6a6a72,4.4,-.8,0);jb(.7,2.4,.7,0xe8a81a,0,1.2,0,{ns:true});
    const hook=grp(k,-7,0,0);jib.add(hook);const hb=Bx(hook);hb(.06,5.6,.06,0x2a2a2a,0,-2.8,0,{ns:true});hb(4,.35,.35,0x8a9ab0,0,-5.8,0,{ns:true});hb(.3,.5,.3,0xe8a81a,0,-5.4,0,{ns:true});
    B(5,1.2,2.4,0xa83a3a,-3,.6,3);B(5.2,.1,2.6,0xd8a82a,-3,1.25,3,{ns:true});k.sign('상량식',-3,2.6,2.4,3.2,1,'#fff','#a83a3a',44);
    for(let i=0;i<3;i++)M(new THREE.SphereGeometry(.3,8,6),[0xe83a3a,0xf4a83a,0x6ac84a][i],-4.4+i*.7,1.5,3);B(.9,.5,.7,0xf4f4f6,-1.8,1.45,3,{ns:true});cyl(k,.18,.18,.6,0xe8e0c8,-.9,1.5,3);cyl(k,.18,.18,.6,0xe8e0c8,-.5,1.5,3);
    k.sign('무사 안전 · 번영 기원',3.5,5.4,2,6,.9,'#fff','#2a4a9a',30);B(.12,5,.12,0x6a4a2a,.7,2.5,2,{ns:true});B(.12,5,.12,0x6a4a2a,6.3,2.5,2,{ns:true});
    flagLine(k,-12,13,8,3.6,20);B(.14,8.4,.14,0x6a4a2a,-12,4.2,3.6,{ns:true});B(.14,8.4,.14,0x6a4a2a,13,4.2,3.6,{ns:true});
    for(let i=0;i<14;i++)B(.5,.3,.25,0xb8503a,8+(i%5)*.52,.2+Math.floor(i/5)*.3,5.5,{ns:true});
    for(let i=0;i<3;i++){cyl(k,.25,.3,.7,0xff7a1a,-10+i*1.2,.35,6)}
    k.npc(-3,.3,0,'wave',true,54,HELM(0xf4f4f6));k.npc(-.8,.8,0,'cheers',true,38,HELM());k.npc(-5.4,.8,0,'cheers',false,33,HELM(0xe83a3a));
    for(let i=0;i<9;i++){const x=-9.5+i*1.9;k.npc(x,3.6+(i%2)*1.5,PI*.9+i*.04,i%2?'cheers':'idle',i%3!==0,27+i*3,HELM([0xf4d83a,0xf4f4f6,0xe83a3a][i%3]))}
    k.lamp(0,12,0,0xfff8e8,.6,40);
    k.ticks.push((T)=>{jib.rotation.y=Math.sin(T*.22)*.34;hook.rotation.z=Math.sin(T*.9)*.06;hook.rotation.x=Math.sin(T*.7)*.04});
    GFIN(k);
  })();

  /* ============ 🌉 건축·정비 4단계 (현장 소장): 대형 교량 준공·개통 ============ */
  (function(){
    const k=init(GK('build_bridge',44,24,18,0x6aa84a,0xbfe4ff,0x4a7a3a,'grass',{pos:[25,10,22],look:[0,3.4,-6]},{hemi:1,sun:.9},0xbfe4ff));const{B,M,zb}=k;
    B(44,.06,9,0x3a90e0,0,.03,-8.6,{ns:true});
    B(44,.5,3.4,0x6a6a72,0,3.4,-8.6);for(let i=0;i<22;i++)B(1,.04,.14,0xf4f4f4,-21.5+i*2,3.67,-8.6,{ns:true});B(44,.7,.14,0xcfcfd8,0,4.1,-10.2,{ns:true});B(44,.7,.14,0xcfcfd8,0,4.1,-7,{ns:true});
    for(const x of[-14,0,14])B(1.4,3.4,3,0x9a9a9a,x,1.7,-8.6);
    for(const px of[-7,7]){B(.9,12,.9,0xe8e8ee,px,6.4,-10);B(.9,12,.9,0xe8e8ee,px,6.4,-7.2);B(.9,.8,3.7,0xe8e8ee,px,12.6,-8.6);
      for(let i=1;i<=5;i++)for(const s of[-1,1]){const x2=px+s*i*2.6,y2=3.8,y1=11.6-i*.35,len=Math.hypot(x2-px,y2-y1);for(const z of[-10,-7.2]){const m=B(len,.07,.07,0xdfe3ea,(px+x2)/2,(y1+y2)/2,z,{ns:true});m.rotation.z=Math.atan2(y2-y1,x2-px)}}}
    const cs=[];for(let i=0;i<8;i++){const c=car(k.root,0,3.7,i%2?-9.3:-7.9,PAL[i%8]);if(i%2)c.rotation.y=PI;cs.push(c)}
    const boats=[];for(let i=0;i<3;i++){const g=grp(k,0,.1,-4.8-i*1.1);const b=Bx(g);b(2.6,.5,1,0xf4f4f6,0,.25,0,{ns:true});b(.1,2.2,.1,0x6a4a2a,0,1.3,0,{ns:true});b(1.2,1.6,.05,[0xe8403a,0xf4d83a,0x3a6ae8][i],.5,1.4,0,{ns:true});boats.push(g)}
    B(5.6,.05,22,0xa81a2a,0,.04,4,{ns:true});
    for(const x of[-3,3]){B(.16,1.8,.16,0xd8b84a,x,.9,1.6,{ns:true});M(new THREE.SphereGeometry(.2,8,6),0xd8b84a,x,1.9,1.6)}
    const rib=G(5.8,.2,.06,0xe8303a,0,1.5,1.6,k.root);
    const sc=grp(k,0,1.5,2.4);const sb=Bx(sc);sb(.16,1.1,.08,0xd8b84a,-.18,.2,0,{ns:true});sb(.16,1.1,.08,0xd8b84a,.18,.2,0,{ns:true});
    k.sign('교량 준공 · 개통식',0,6,3.4,9,1,'#fff','#2a4a9a',36);B(.14,6,.14,0x6a4a2a,-4.6,3,3.4,{ns:true});B(.14,6,.14,0x6a4a2a,4.6,3,3.4,{ns:true});
    k.npc(0,3.2,0,'wave',true,50,HELM(0xf4f4f6));k.npc(2.2,3.4,0,'wave',true,58,SUIT(0x14142a,0xc83a3a));k.npc(-2.2,3.4,0,'wave',false,46,DRESS(0x3a6ae8));
    for(let i=0;i<16;i++){const side=i%2?1:-1,x=side*(5+Math.floor(i/2)*1.3),z=4+((i*5)%4)*.8;k.npc(x,z,face(x,z,0,2),i%3===0?'cheers':'wave',i%2===0,24+i*2,i<5?HELM():SUIT(PAL[i%8]===0xf4f4f6?0x3a3a4a:0x2a2a3a,PAL[i%8]))}
    for(let i=0;i<6;i++){const x=-15+i*6;k.flag(x,6.5,['#fff','#2a4a9a','#c83a3a'][i%3],['#c83a3a','#f4e8a8','#fff'][i%3],5)}
    for(const x of[-16,16])for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.45,10,8),PAL[i%8],x+(i%2?.4:-.4),1+i*.45,3);
    GCONF(k,{x:0,z:0,w:30,d:14,h:12,n:160,pal:[0xffd23f,0xffffff,0xe8403a,0x3a6ae8]});
    k.ticks.push((T)=>{cs.forEach((c,i)=>{const dir=i%2?-1:1;c.position.x=(((i*5.5+T*dir*3.2+22)%44)+44)%44-22});boats.forEach((b,i)=>{b.position.x=(((i*14+T*.8+22)%44)+44)%44-22;b.rotation.z=Math.sin(T*1.5+i)*.03});rib.visible=(T%10)<7;sc.rotation.z=Math.sin(T*3)*.25});
    GFIN(k);
  })();

  /* ============ 🗼 건축·정비 5단계 (회사 대표): 랜드마크 타워 준공식 ============ */
  (function(){
    const k=init(GK('build_tower_plaza',40,26,34,0xd8d4c8,0xa8d0f0,0xb8b4a8,'concrete',{pos:[32,17,38],look:[0,15,-6]},{hemi:1,sun:.9},0xa8d0f0));const{B,M,zb}=k;
    const win=(w,h,x,y,z,sd)=>canvasPlane(w,h,Math.round(w*30),Math.round(h*30),(c,cw,ch)=>{c.fillStyle='#2a5a8a';c.fillRect(0,0,cw,ch);for(let i=0;i<Math.floor(w*1.6);i++)for(let j=0;j<Math.floor(h*1.1);j++){c.fillStyle=((i*7+j*13+sd)%5===0)?'#ffe8a0':'#8ac8f0';c.fillRect(8+i*(cw-16)/Math.floor(w*1.6),8+j*(ch-16)/Math.floor(h*1.1),(cw-16)/Math.floor(w*1.6)-5,(ch-16)/Math.floor(h*1.1)-5)}},k.root,x,y,z);
    B(14,16,9,0x4a7aaa,0,8,-9);win(13.4,15.4,0,8,-4.46,1);B(10.6,11,7,0x5a8aba,0,21.5,-9);win(10,10.4,0,21.5,-5.46,3);B(6.6,8,5,0x6a9aca,0,31,-9);win(6,7.4,0,31,-6.46,5);B(.4,7,.4,0xcfcfd8,0,38.5,-9);const lamp=G(.6,.6,.6,0xff2a2a,0,42.2,-9,k.root);
    B(5,3.4,.4,0x2a2a32,0,1.7,-4.4);k.sign('랜드마크 타워',0,3.8,-4.18,6.4,.9,'#ffe27a','#1a1a2a',32);
    B(5,.05,22,0xa81a2a,0,.04,2,{ns:true});
    for(const x of[-8,8]){cyl(k,2.6,2.6,.5,0x9a9aa4,x,.25,2);cyl(k,2.2,2.2,.3,0x3a90e0,x,.5,2)}
    const jets=[];for(const x of[-8,8])for(let i=0;i<5;i++){const a=i/5*PI*2;jets.push(G(.18,2,.18,0xdff0ff,x+Math.cos(a)*(i?1:0),1.5,2+Math.sin(a)*(i?1:0),k.root))}
    for(const x of[-3.4,3.4]){B(.16,1.8,.16,0xd8b84a,x,.9,4,{ns:true});M(new THREE.SphereGeometry(.2,8,6),0xd8b84a,x,1.9,4)}
    const rib=G(6.8,.2,.06,0xe8303a,0,1.5,4,k.root);const sc=grp(k,0,1.5,4.9);const sb=Bx(sc);sb(.16,1.2,.08,0xd8b84a,-.2,.2,0,{ns:true});sb(.16,1.2,.08,0xd8b84a,.2,.2,0,{ns:true});
    B(3,1.2,1,0x8a8a94,7,.6,6);k.sign('랜드마크 타워 준공',7,.9,6.54,2.8,.6,'#ffe27a','#2a2a32',22);
    k.npc(0,4.8,0,'wave',true,54,SUIT(0x14142a,0xc83a3a));k.npc(2.4,4.9,0,'cheers',false,46,DRESS(0xe8608a));k.npc(-2.4,4.9,0,'cheers',true,58,SUIT(0x3a3a4a));k.npc(4.6,5,0,'wave',true,40,HELM(0xf4f4f6));k.npc(-4.6,5,0,'wave',false,36,HELM());
    for(let i=0;i<14;i++){const side=i%2?1:-1,x=side*(5.6+Math.floor(i/2)*1.2),z=2+Math.floor(i/2)*1.5-3;k.npc(x,z+4,face(x,z+4,0,2),i%3?'cheers':'wave',i%2===0,24+i*2,i%3===0?HELM([0xf4d83a,0xf4f4f6][i%2]):SUIT(0x2a2a3a,PAL[i%8]))}
    for(let i=0;i<5;i++)for(const s of[-1,1])k.flag(s*(7+i*2.6),-1.5-i*.4,['#fff','#2a4a9a','#c83a3a'][i%3],['#c83a3a','#f4e8a8','#fff'][i%3],6);
    const bl=[];for(let i=0;i<40;i++){const m=M(new THREE.SphereGeometry(.5,10,8),PAL[i%8],-16+Math.random()*32,Math.random()*30,-2+Math.random()*10);m.userData.sp=.8+Math.random()*1.2;bl.push(m)}
    GCONF(k,{x:0,z:3,w:24,d:12,h:14,n:200,pal:[0xffd23f,0xffffff,0xe8403a,0x3a6ae8]});
    k.ticks.push((T)=>{lamp.visible=Math.sin(T*3)>0;rib.visible=(T%10)<7;sc.rotation.z=Math.sin(T*3)*.25;jets.forEach((j,i)=>{const h=1.2+Math.abs(Math.sin(T*2.2+i*1.3))*2.2;j.scale.y=h/2;j.position.y=.6+h/2});bl.forEach((m)=>{m.position.y=(m.position.y+.012*m.userData.sp)%30})});
    GFIN(k);
  })();
})();
