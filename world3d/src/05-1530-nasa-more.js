/* ===== NASA 연구원 추가 장면 3개 =====
 *  4~5단계: 우주정거장 안에서 무중력 식사
 *  1~2단계: 중성부력 수조 훈련 / 로켓 엔진 연소 시험 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op});
  const POLO=(c)=>GKOUT(c,0x8a8a94,{jacket:null});
  const ORG=()=>({top:0xff7a1a,bottom:0xff7a1a,jacket:0xff7a1a,tie:null,skirt:false,ribbon:null,shoe:0x333,cap:null,helmet:true,pack:true});
  const DIV=()=>({top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x111,cap:null,pack:true});

  /* ================= 🍽️ 4~5단계: 우주정거장 무중력 식사 ================= */
  (function(){
    const k=GK('space_meal',22,12,8,0xcfd4dc,0xdfe4ec,0x8a9ab0,'tile',{pos:[2.5,3.8,14],look:[0,2.7,-2.4]},{hemi:.95,sun:.2},0x060a14,{x:2.8,y:1.6,z:1.6,yaw:PI});const{B,M,zb}=k;k.ticks=[];
    B(22,.4,12,0xd8dce4,0,-.2,0,{ns:true});
    const earth=canvasPlane(9,4.6,900,460,(c,w,h)=>{c.fillStyle='#02040a';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){c.fillStyle='#fff';c.fillRect(Math.random()*w,Math.random()*h*.5,2,2)}const g=c.createRadialGradient(w/2,h*1.7,10,w/2,h*1.7,h*1.3);g.addColorStop(0,'#2a8aea');g.addColorStop(.75,'#1a5ab0');g.addColorStop(1,'#8ad8ff');c.fillStyle=g;c.fillRect(0,h*.4,w,h);c.fillStyle='rgba(60,170,90,.85)';c.beginPath();c.ellipse(260,h*.72,120,32,.2,0,PI*2);c.fill();c.beginPath();c.ellipse(620,h*.8,150,34,-.15,0,PI*2);c.fill();c.fillStyle='#8ad8ff';c.fillRect(0,h*.4-3,w,5)},k.root,0,3.8,zb+.05);
    B(10.4,.5,.3,0x5a6272,0,6.2,zb+.2,{ns:true});B(10.4,.5,.3,0x5a6272,0,1.35,zb+.2,{ns:true});B(.5,5.2,.3,0x5a6272,-5.1,3.8,zb+.2,{ns:true});B(.5,5.2,.3,0x5a6272,5.1,3.8,zb+.2,{ns:true});
    const cl=[];for(let i=0;i<9;i++)cl.push(G(1.2+(i%3)*.5,.12,.5,0xffffff,-4+i*1,2.2+(i%3)*.15,zb+.12,k.root));
    for(let r=0;r<4;r++){B(.4,1.6,10.4,0x8a92a2,-10.7,.9+r*1.7,0,{ns:true});for(let i=0;i<7;i++)G(.14,.14,.06,[0x4aff8a,0xffd23f,0x4ab8ff][(i+r)%3],-10.45,.5+r*1.7+(i%3)*.3,-4.6+i*1.4,k.root)}
    for(let i=0;i<4;i++)B(22,.08,.08,[0xcc3a3a,0x3a8ad8,0x2a2a32,0xf4d23f][i],0,.9+i*.3,zb+.4,{ns:true});
    for(const x of[-8,8]){B(.14,4,.14,0xe8c82a,x,2.2,-3.4,{ns:true})}
    B(5.6,.28,2.4,0xe8ecf2,0,1.55,-2.2);for(const dz of[-.7,.7])B(.4,.3,.9,0xf4f4f0,-1.6,1.76,-2.2+dz,{ns:true});
    const foods=[];const addF=(w,h,d,c,x,y,z,ph)=>{const m=B(w,h,d,c,x,y,z,{ns:true});foods.push({m,x,y,z,ph});return m};
    [[-2,1.9,-2.5,0xe8a838],[-1,2.0,-1.9,0x6ac85a],[.2,1.9,-2.6,0xe86a4a],[1.4,2.1,-2,0xf4d23f],[2.2,1.9,-2.6,0x8a5a2a]].forEach(([x,y,z,c],i)=>addF(.5,.22,.36,c,x,y,z,i));
    for(let i=0;i<5;i++){const m=k.M(new THREE.CylinderGeometry(.3,.3,.04,14),0xe8c890,-3.4+i*1.7,2.4+(i%2)*.7,-.6+(i%3)*.5);foods.push({m,x:m.position.x,y:m.position.y,z:m.position.z,ph:i+7})}
    const bubbles=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.22+i*.05,12,10),MB(0x9ad8ff,.55));m.position.set(-2.6+i*1.3,2.8+(i%2)*.5,-1+i*.15);k.root.add(m);bubbles.push({m,x:m.position.x,y:m.position.y,z:m.position.z,ph:i*1.3})}
    const crumb=[];for(let i=0;i<26;i++)crumb.push(G(.06,.06,.06,0xe8c890,-5+(i*37%100)/10,1.6+(i*13%40)/10,-3+(i*17%60)/10,k.root));
    const strawL=B(.05,.05,1.6,0xff6a6a,.4,2.7,-1.1,{ns:true});
    const fl=[];const crew=[[-3.6,-2.0,PI/2,'idle',0x2a4a9a,2.3,-.9,.1],[3.6,-1.6,-PI/2,'wave',0xd83a3a,3.5,1.2,0],[-.6,-4.3,0,'carry',0x3aa86a,1.8,PI,0],[1.2,.3,PI,'idle',0xe8a838,3.9,.3,.2]];
    crew.forEach(([x,z,yw,po,c,y,rz,rx],i)=>{addNpc(k.o,x,z,yw,{job:'NASA 연구원',pose:po,y:y,age:34+i*3,male:i%2===0,outfit:POLO(c)});fl.push([k.o.npcs[k.o.npcs.length-1].p,y,rz,i,rx||0])});
    k.sign('우주 식사 시간 · 무중력',0,7.3,zb+.2,9,.8,'#fff','#14234a',28);
    k.ticks.push((T)=>{foods.forEach(f=>{f.m.position.set(f.x+Math.sin(T*.7+f.ph)*.18,f.y+Math.sin(T*.9+f.ph*2)*.25,f.z+Math.cos(T*.6+f.ph)*.15);f.m.rotation.set(T*.4+f.ph,T*.3,T*.5)});bubbles.forEach(b=>{b.m.position.set(b.x+Math.sin(T*.6+b.ph)*.4,b.y+Math.cos(T*.8+b.ph)*.3,b.z);b.m.scale.set(1+Math.sin(T*3+b.ph)*.1,1-Math.sin(T*3+b.ph)*.1,1)});crumb.forEach((c,i)=>{c.position.x+=Math.sin(T+i)*.002;c.position.y+=Math.cos(T*.8+i)*.002});cl.forEach((c,i)=>{c.position.x+=.01;if(c.position.x>5)c.position.x=-5});
      fl.forEach(([p,y,rz,i,rx])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.35;p.g.rotation.z=rz+Math.sin(T*.5+i)*.12;p.g.rotation.x=rx+Math.cos(T*.4+i)*.08});strawL.rotation.y=Math.sin(T*.5)*.3});
    if(typeof issDetail==='function')issDetail(k,{garden:false});
    GFIN(k);const base=k.o.tick;k.o.tick=(T,pose,me)=>{base(T);if(me){placePerson(me,k.o.cx-1.8,2.8+Math.sin(T*.8+9)*.35,1.2,PI*.9);me.g.rotation.z=-PI/2*.9+Math.sin(T*.5+3)*.1}};
  })();

  /* ================= 🏊 1~2단계: 중성부력 수조 훈련 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const dome=new THREE.Mesh(new THREE.SphereGeometry(120,24,16),new THREE.MeshBasicMaterial({color:0x1a6ab0,side:THREE.BackSide,fog:false}));root.add(dome);
    ground(root,160,120,0x6aa8d8,0,'asphalt');
    B(80,22,.6,0x3a8ac8,0,11,-28,{ns:true});for(let i=0;i<12;i++)B(.2,22,.1,0x6ab0e0,-30+i*5.4,11,-27.6,{ns:true});
    canvasPlane(20,2.4,1000,120,(c,w,h)=>{c.fillStyle='#0a2a5a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('중성부력 훈련 수조 · NBL',w/2,h/2+4)},root,0,13,-27.6);
    const mod=grp(root,0,5,-6),mb=Bx(mod);const cy=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,15,22),Lm(0xf0f2f6));cy.rotation.z=PI/2;mod.add(cy);for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(2.45,2.45,.4,22),Lm(0x8a92a2));r.rotation.z=PI/2;r.position.x=-6+i*3;mod.add(r)}
    mb(.4,2.2,.4,0xe8c82a,-7.5,2.4,1,{ns:true});for(let i=0;i<6;i++)mb(.18,.18,2,0xe8c82a,-6+i*2.4,2.5,0,{ns:true});
    for(const s of[-1,1]){mb(.2,.3,8,0x1a3a8a,-1,0,s*6,{ns:true});mb(.2,.3,8,0x2a4aaa,3,0,s*6,{ns:true})}
    B(3,3.4,3,0x6a6a72,0,1.7,-6);B(.14,9,.14,0x8a8a92,-9,9,-8,{ns:true});B(.14,.14,16,0x8a8a92,-9,13.5,0,{ns:true});
    const cab=G(.06,8,.06,0x2a2a2a,-9,9,-3,root);
    for(let i=0;i<7;i++){const sh=new THREE.Mesh(new THREE.ConeGeometry(2.2,24,12,1,true),MB(0xcfe8ff,.1));sh.material.side=THREE.DoubleSide;sh.material.depthWrite=false;sh.position.set(-16+i*5.4,11,-12);root.add(sh);ticks.push((T)=>{sh.rotation.z=Math.sin(T*.4+i)*.08})}
    const bub=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.1+(i%4)*.05,8,6),MB(0xe8f8ff,.55));m.position.set(-14+(i*37)%28,(i*13)%14,-14+(i*7)%20);root.add(m);bub.push(m)}
    const o=regScene('nasa_neutral_buoyancy',{root,cx,spots:{stand:{x:3,y:4.4,z:-1,yaw:PI*.9},sit:{x:3,y:4.4,z:-1,yaw:PI*.9}},cam:{pos:[11,5.8,15],look:[0,4.6,-5]},env:{hemi:1.05,sun:.5},bg:0x1a6ab0});
    const fl=[];[[-4,4.2,-1,.3,'carry',1],[5,6,-3,-.6,'wave',0]].forEach(([x,y,z,yw,po,o2],i)=>{addNpc(o,x,z,yw,{pose:po,y:y,age:36+i*4,male:i===0,outfit:ORG()});fl.push([o.npcs[o.npcs.length-1].p,y,i])});
    [[-7,3,2,'idle'],[7,3.4,1,'idle'],[1,2.6,-10,'idle'],[-2,7,-2,'wave']].forEach(([x,y,z,po],i)=>{addNpc(o,x,z,PI*.2*i,{pose:po,y:y,age:30+i*3,male:i%2===0,outfit:DIV()});fl.push([o.npcs[o.npcs.length-1].p,y,i+2])});
    ticks.push((T,pose,me)=>{bub.forEach((m,i)=>{m.position.y+=.03+(i%4)*.008;m.position.x+=Math.sin(T+i)*.004;if(m.position.y>16)m.position.y=0});fl.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.7+i*1.7)*.35;p.g.rotation.z=Math.sin(T*.5+i)*.35;p.g.rotation.x=Math.cos(T*.4+i)*.2});cab.position.x=-9+Math.sin(T*.4)*.1;
      if(me){placePerson(me,cx+3,4.4+Math.sin(T*.7+5)*.4,-1,PI*.9);me.g.rotation.z=Math.sin(T*.5+2)*.3}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🔥 1~2단계: 로켓 엔진 연소 시험 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,200,160,0xc8a878,0,'asphalt');
    const dome=new THREE.Mesh(new THREE.SphereGeometry(150,24,16),new THREE.MeshBasicMaterial({color:0x7ab4e8,side:THREE.BackSide,fog:false}));root.add(dome);
    for(let i=0;i<8;i++)B(10+(i%3)*4,6+(i%4)*3,6,0xb08a5a,-50+i*14,3+(i%4)*1.5,-48-(i%3)*6,{ns:true});
    B(8,1,14,0x6a6a72,0,.5,-14);B(4,.4,16,0x2a2a30,0,.2,-6,{ns:true});
    const tw=grp(root,0,0,-14),tb=Bx(tw);for(const dx of[-2.6,2.6])for(const dz of[-2.6,2.6])tb(.5,15,.5,0xe8c82a,dx,8,dz,{ns:true});for(let i=0;i<8;i++){tb(5.7,.3,.3,0x8a8a92,0,1+i*2,-2.6,{ns:true});tb(5.7,.3,.3,0x8a8a92,0,1+i*2,2.6,{ns:true});tb(.3,.3,5.7,0x8a8a92,-2.6,1+i*2,0,{ns:true});tb(.3,.3,5.7,0x8a8a92,2.6,1+i*2,0,{ns:true})}
    const eng=grp(tw,0,7,0);const eb=Bx(eng);eb(3.4,2.6,2.6,0xd8dce4,0,0,0);const nz=new THREE.Mesh(new THREE.CylinderGeometry(1.2,2.2,3,16),Lm(0x6a6e78));nz.rotation.z=PI/2;nz.position.x=2.2;eng.add(nz);
    const flame=grp(tw,3.4,7,0);const fcs=[];[[2.1,12,0xff7a1a,.9],[1.4,15,0xffc84a,.85],[.8,18,0xfff4c0,.9]].forEach(([r,h,c,o2],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),MB(c,o2));m.rotation.z=-PI/2;m.position.x=h/2;flame.add(m);fcs.push(m)});flame.visible=false;
    const glowP=new THREE.PointLight(0xffa04a,0,70);glowP.position.set(0,3,-12);root.add(glowP);
    const steam=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1.8,10,8),MB(0xf4f4f6,.75));m.visible=false;root.add(m);steam.push(m)}
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.15,6,24),MB(0xffe8b0,.8));ring.rotation.x=PI/2;ring.position.set(0,.4,-14);ring.visible=false;root.add(ring);
    /* 관제 벙커 */
    B(14,4.4,6,0x7a7a82,-19,2.2,9);B(14.4,.6,6.4,0x5a5a62,-19,4.6,9);B(10,1.6,.2,0x9ad0ff,-19,3,6.05,{ns:true});
    for(let i=0;i<5;i++)B(.9,.7,.5,0x2a3042,-23+i*2.2,.35,7.4,{ns:true});
    const phases=['T-10  점검 완료','T-5  점화 준비','T-0  점화!','연소 시험 진행 중','T+12  연소 종료','시험 데이터 분석'];
    const sg=phases.map(t=>{const s=canvasPlane(7,.9,700,90,(c,w,h)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.fillStyle='#ff6a4a';c.font="bold 48px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+3)},root,3,19,-8);s.visible=false;return s});
    const sir=G(.5,.4,.5,0xff2a2a,-25,5.2,6.1,root);
    const o=regScene('nasa_engine_test',{root,cx,spots:{stand:{x:-12,y:0,z:11,yaw:PI},sit:{x:-12,y:0,z:11,yaw:PI}},cam:{pos:[-2,8.5,27],look:[4,7.5,-14]},env:{hemi:1,sun:1},bg:0x7ab4e8});
    [[-22,9.8,.2],[-17,10.2,-.2],[-12,10.4,.4],[-20,12,PI]].forEach(([x,z,yw],i)=>addNpc(o,x,z,yw,{job:'NASA 연구원',pose:i%2?'idle':'wave',age:32+i*4,male:i%2===0,outfit:{top:0xf4f4f6,bottom:0x3a3a4a,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8c82a}}));
    ticks.push((T)=>{const p=T%12;const ph=p<1.2?0:p<2.4?1:p<3.2?2:p<9.5?3:p<11?4:5;sg.forEach((s,i)=>s.visible=i===ph);
      const burn=p>=3.2&&p<9.5;flame.visible=burn;glowP.intensity=burn?2.6+Math.sin(T*30)*.7:0;sir.visible=(p<9.8)&&Math.sin(T*8)>0;
      if(burn){const k2=Math.min(1,(p-3.2)/.6);flame.scale.set(k2*(.95+Math.sin(T*33)*.07),.9+Math.sin(T*28)*.08,.9+Math.sin(T*25)*.08);fcs.forEach((m,i)=>m.rotation.x=T*5+i)}
      tw.position.x=burn?Math.sin(T*60)*.035:0;ring.visible=p>3.2&&p<4.8;if(ring.visible){const u=(p-3.2)/1.6;ring.scale.setScalar(1+u*16);ring.material.opacity=.8*(1-u)}
      steam.forEach((m,i)=>{const on=p>3.3&&p<12,u=((p-3.3)/8+i*.06);m.visible=on&&u<1.1&&u>0;if(m.visible){const dir=i%2?1:-1;m.position.set(dir*(3+u*(10+i*.4)),.8+u*5+(i%3),-14+Math.sin(i)*3);m.scale.setScalar(.8+u*2.2);m.material.opacity=.7*(1-Math.min(1,u/1.1))}})});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();
  try{PLACE_N.space_meal='우주정거장 식사';PLACE_N.nasa_neutral_buoyancy='중성부력 수조 훈련';PLACE_N.nasa_engine_test='로켓 엔진 연소 시험'}catch(e){}
})();
