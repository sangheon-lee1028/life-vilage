/* ===== 🪖 특수부대 3·4·5단계 전용 전투 장면 =====
 *  sf_firefight  (3 팀 선임)    : 무너진 도시 거리, 바리케이드 뒤에서 수많은 적과 총격전 — 예광탄이 오가고 연기가 피어오른다
 *  sf_bazooka    (4 팀장)       : 해외 파병 사막 작전, 바주카(로켓포)로 적 전차를 쏘아 폭발시킨다
 *  sf_northraid  (5 특전 사령관): 기밀 임무, 눈 덮인 밤 북측 적 기지 침투 — 헬기 강하, 탐조등, 기지 정문 폭파
 * 기존 교전 장면(sf_battle)처럼 적은 어두운 실루엣과 총구 섬광으로만 보여 준다. 피나 다친 모습은 없다. */
(function(){
  const PI=Math.PI;
  const SNOW=()=>({top:0xe8ecf0,bottom:0xd8dce4,shoe:0x2a2a2a,jacket:null,tie:null,skirt:false,ribbon:null,cap:0xe8ecf0});
  const DESERT=()=>({top:0xb8a070,bottom:0x9a8458,shoe:0x3a2a1a,jacket:null,tie:null,skirt:false,ribbon:null,cap:0xb8a070});
  const OUT=(key,gc,gk,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,110,80,gc,0,gk);
    if(sky)canvasPlane(360,190,720,380,sky,root,0,46,-70).material.fog=false;
    const o=regScene(key,{root,cx,big:true,spots:{stand:spot,sit:spot},cam,env,bg:bgc});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};k.npc=(x,z,yaw,pose,outfit,y)=>addNpc(o,x,z,yaw||0,{pose:pose||'aim',age:24+Math.floor(Math.random()*12),male:true,outfit,y});return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  /* 적 실루엣 + 총구 섬광 */
  const sil=(k,x,y,z,col)=>{const g=grp(k.root,x,y,z),b=Bx(g);b(.6,1.5,.4,col||0x15151a,0,.9,0,{ns:true});b(.4,.4,.4,col||0x15151a,0,1.85,0,{ns:true});b(.12,.12,.9,0x0a0a0a,.3,1.35,.4,{ns:true});const f=glow(.3,.3,.3,0xffd060,.3,1.35,.9,g);return f};
  /* 예광탄: a 에서 b 로 날아가는 빛줄기 */
  const TRACERS=(k,list,n,col)=>{const ts=[];for(let i=0;i<n;i++){const m=glow(.06,.06,1.2,col,0,0,0,k.root);ts.push([m,list[i%list.length],Math.random()])}
    k.ticks.push(T=>ts.forEach(([m,[a,b],o])=>{const u=(T*1.6+o)%1;m.position.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u);m.lookAt(b[0]+k.root.position.x,b[1],b[2]);m.visible=u<.92}))};
  /* 폭발: 커졌다 사라지는 불덩이 + 섬광 + 파편 */
  const BOOM=(k,x,y,z,period,offset,scale)=>{const s=scale||1,balls=[],deb=[];for(let i=0;i<7;i++)balls.push(k.M(sphOf(1),[0xffe07a,0xff9a2a,0xff5a1a,0x5a5a5a][i%4],x+(i%3-1)*.6*s,y+(i%2)*.5*s,z,[0xaa8a20,0xaa5000,0xaa2a00,0][i%4],.9));
    for(let i=0;i<10;i++)deb.push(box(.25*s,.25*s,.25*s,0x2a2a2a,x,y,z,k.root,{ns:true}));const L=new THREE.PointLight(0xff8a30,0,40*s);L.position.set(x,y+2,z);k.root.add(L);
    k.ticks.push(T=>{const u=((T+offset)%period)/period;const on=u<.32,v=u/.32;balls.forEach((b,i)=>{b.visible=on;if(on){b.scale.setScalar((.4+v*(2.2+i*.25))*s);b.material.opacity=.95*(1-v);b.position.y=y+v*(1+i*.4)*s}});
      deb.forEach((d,i)=>{d.visible=on;if(on){const a=i*.63;d.position.set(x+Math.cos(a)*v*6*s,y+Math.sin(v*PI)*3*s+.2,z+Math.sin(a)*v*4*s);d.rotation.set(T*5+i,T*4,0)}});L.intensity=on?6*(1-v):0})};
  const SMOKE=(k,pts,col,n)=>{const ss=[];pts.forEach(([x,y,z],j)=>{for(let i=0;i<(n||5);i++)ss.push([k.M(sphOf(1),col||0x4a4a4a,x,y,z,0,.45),x,y,z,i/(n||5)+j*.2])});
    k.ticks.push(T=>ss.forEach(([m,x,y,z,o])=>{const u=(T*.12+o)%1;m.position.set(x+u*3,y+u*10,z-u*2);m.scale.setScalar(.8+u*3);m.material.opacity=.5*(1-u)}))};

  /* ================= 3 · 도시 시가전: 수많은 적과의 총격전 ================= */
  try{(function(){
    const k=OUT('sf_firefight',0x5a5650,'stone',(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2030');g.addColorStop(.6,'#c8603a');g.addColorStop(1,'#f0a060');c.fillStyle=g;c.fillRect(0,0,w,h)},
      {pos:[3,5.2,11],look:[0,2.2,-8]},{x:0,y:0,z:2,yaw:PI},{hemi:.55,sun:.45},0xa85a3a);const{B,M}=k;
    /* 무너진 건물들: 창마다 적이 숨어 있다 */
    const flashes=[];
    [[-14,-16,8,10],[-4,-20,10,13],[8,-17,8,9],[17,-14,6,11]].forEach(([x,z,w,h],j)=>{B(w,h,4,[0x6a625a,0x5a544e,0x726a60,0x645c54][j],x,h/2,z);B(w*.4,1.6,4.2,0x3a3632,x+w*.25,h-.5,z,{ns:true});
      for(let r=0;r<Math.floor(h/3);r++)for(let i=0;i<Math.floor(w/2.6);i++){const wx=x-w/2+1.4+i*2.6,wy=2+r*3;B(1.4,1.6,.1,0x1a1614,wx,wy,z+2.05,{ns:true});if((i+r+j)%2===0)flashes.push(sil(k,wx,wy-1.2,z+1.8,0x0e0c0c))}});
    /* 거리의 잔해와 불타는 차 */
    for(let i=0;i<14;i++)B(1+Math.random()*1.6,.4+Math.random(),1+Math.random()*1.4,0x6a625a,-16+i*2.4,.4,-8+(i%3)*1.6).rotation.y=i;
    for(let i=0;i<8;i++)flashes.push(sil(k,-14+i*4,0,-9.6+(i%2)*.8,0x101010));
    const car=grp(k.root,6,0,-6),cb=Bx(car);cb(4,1,2,0x2a2a2a,0,.6,0);cb(2.2,.8,1.8,0x1a1a1a,-.2,1.4,0);car.rotation.y=.5;
    const fire=[];for(let i=0;i<5;i++)fire.push(M(new THREE.ConeGeometry(.5,1.6,5),[0xff6a1a,0xffb030][i%2],5+i*.5,2.2,-6+(i%2)*.4,[0xaa3000,0xaa6a00][i%2]));
    SMOKE(k,[[6,2.6,-6],[-8,1,-10],[12,8,-16]],0x3a3434,5);
    /* 우리 쪽: 모래주머니 바리케이드 + 팀원 */
    for(let i=0;i<9;i++)for(let r=0;r<3;r++)B(1.2,.4,.7,0x9a8a62,-6+i*1.3+(r%2)*.6,.2+r*.4,.6,{ns:true});
    [[-4.6,1.4],[-2,1.6],[2.4,1.6],[4.8,1.3],[6.8,2.4]].forEach(([x,z])=>k.npc(x,z,PI,'aim',DARKOPS()));
    const ours=[];for(let i=0;i<5;i++)ours.push(glow(.3,.3,.3,0xfff0a0,[-4.4,-1.8,2.6,5,7][i],1.45,.4,k.root));
    /* 예광탄: 적 → 우리(주황) · 우리 → 적(노랑) */
    const toUs=[],toThem=[];for(let i=0;i<10;i++){toUs.push([[-14+i*3.4,2+(i%4)*2.6,-14],[-5+i*1.2,1.2,.8]]);toThem.push([[-4+i*1.1,1.5,.4],[-14+i*3.2,1+(i%3)*3,-14]])}
    TRACERS(k,toUs,14,0xff7a2a);TRACERS(k,toThem,14,0xfff06a);
    const L=new THREE.PointLight(0xffa860,1.2,40);L.position.set(0,6,-6);k.root.add(L);
    k.ticks.push(T=>{flashes.forEach((f,i)=>f.visible=Math.sin(T*(7+i%5)+i*1.7)>.7);ours.forEach((f,i)=>f.visible=Math.sin(T*13+i*2)>.6);fire.forEach((f,i)=>f.scale.y=.8+.5*Math.abs(Math.sin(T*6+i)));L.intensity=1+.4*Math.sin(T*9)});
    GFIN(k);
  })()}catch(e){console.warn('sf scene',e)}

  /* ================= 4 · 해외 파병 사막 작전: 바주카로 적 전차 격파 ================= */
  try{(function(){
    const k=OUT('sf_bazooka',0xd8b878,'sand',(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c88a4a');g.addColorStop(.55,'#f0c070');g.addColorStop(1,'#f8e0a8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,240,200,.9)';c.beginPath();c.arc(w*.7,h*.35,40,0,PI*2);c.fill()},
      {pos:[4,5,12],look:[0,2,-9]},{x:1.4,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.85},0xe8b878);const{B,M}=k;
    for(let i=0;i<4;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(14+i*2,8+i,5),new THREE.MeshLambertMaterial({color:[0xc8986a,0xb8885a,0xd8a878,0xc89060][i]}));h.position.set(-36+i*24,3,-48);k.root.add(h)}
    /* 흙벽 마을 + 야자수 */
    [[-16,-18,7,5],[-7,-21,6,6],[10,-20,8,5],[19,-16,6,4]].forEach(([x,z,w,h])=>{B(w,h,5,0xc8a070,x,h/2,z);B(1.2,1.6,.1,0x3a2a1a,x,1,z+2.55,{ns:true});B(1,1,.1,0x2a1a10,x-w/4,h-1.4,z+2.55,{ns:true})});
    for(const [x,z] of[[-20,-12],[-12,-14],[14,-13],[22,-10]])palmIn(k.root,x,z,1.2);
    B(30,2,1,0xb89060,0,1,-12,{ns:true});
    /* 적 전차 + 무장 트럭 */
    const tank=grp(k.root,-2,0,-9),tb=Bx(tank);tb(6,1.4,3.4,0x6a6a4a,0,1,0);tb(6.4,.8,3.8,0x2a2a22,0,.4,0);const tur=grp(tank,0,2,0),ub=Bx(tur);ub(3,1,2.4,0x5a5a3a,0,0,0);ub(3.6,.3,.3,0x4a4a32,2.6,.1,0);
    const truck=grp(k.root,9,0,-10),trb=Bx(truck);trb(4,1.2,2,0xd8d0b8,0,.9,0);trb(1.6,1,1.9,0xd8d0b8,1.6,1.9,0);trb(.2,1,.2,0x2a2a2a,-1,2,0);trb(1,.2,.2,0x2a2a2a,-.6,2.5,0);truck.rotation.y=-.4;
    const flashes=[];for(let i=0;i<10;i++)flashes.push(sil(k,-14+i*3,i%3===0?2:0,-11.4+(i%2)*.6,0x1a140e));
    /* 우리 쪽: 바위 엄폐 + 바주카 든 팀원 */
    for(const [x,s] of[[-4,1.4],[4,1.2],[8,1]]){B(2.4*s,1.2*s,1.6*s,0xa88a5a,x,.6*s,.4);B(1.4*s,.8*s,1.2*s,0x987a4a,x+.4,1.4*s,.2,{ns:true})}
    const bz=[[-1.4,1.4],[3.6,1.8]];bz.forEach(([x,z])=>k.npc(x,z,PI,'aim',DESERT()));
    [[-5.6,1.8],[6.4,2],[8.6,2.6]].forEach(([x,z])=>k.npc(x,z,PI,'aim',DESERT()));
    /* 바주카 포신: 팀원 어깨 위 */
    const tubes=bz.map(([x,z])=>{const t=k.M(new THREE.CylinderGeometry(.16,.16,1.8,10),0x3a4a2a,x+.25,1.62,z-.2);t.rotation.x=PI/2;return t});
    /* 로켓: 포신에서 전차로, 연기 꼬리를 남기며 */
    const rk=k.M(new THREE.CylinderGeometry(.1,.14,.7,8),0x5a5a4a,0,0,0);const trail=[];for(let i=0;i<12;i++)trail.push(k.M(sphOf(.3),0xe8e0d0,0,0,0,0,.5));
    const P=4.2;const a=[-1.15,1.62,.6],b=[-2,2,-9];
    k.ticks.push(T=>{const u=(T%P)/P;const fly=u<.28,v=u/.28;rk.visible=fly;if(fly){rk.position.set(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v+Math.sin(v*PI)*.8,a[2]+(b[2]-a[2])*v);rk.rotation.x=PI/2}
      trail.forEach((m,i)=>{const w=v-i*.04;m.visible=fly&&w>0;if(m.visible){m.position.set(a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w+Math.sin(w*PI)*.8,a[2]+(b[2]-a[2])*w);m.scale.setScalar(.6+i*.12);m.material.opacity=.5-i*.035}});
      tur.rotation.y=u>.28&&u<.6?Math.sin(T*20)*.1:0;tank.position.y=u>.28&&u<.4?Math.abs(Math.sin(T*30))*.15:0;
      flashes.forEach((f,i)=>f.visible=Math.sin(T*(6+i%4)+i*2.1)>.75);tubes.forEach((t,i)=>t.position.z=bz[i][1]-.2+(i===0&&u<.05?.15:0))});
    BOOM(k,-2,2.2,-9,P,P-1.18,1.4);
    SMOKE(k,[[-2,2.4,-9],[9,2,-10]],0x5a4a3a,5);
    canvasPlane(9,1,900,100,(c,w,h)=>{c.fillStyle='rgba(20,16,10,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#ffe8a0';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('해외 파병 · 테러 조직 거점 소탕 작전',w/2,h/2+2)},k.root,0,9,-14);
    GFIN(k);
  })()}catch(e){console.warn('sf scene',e)}

  /* ================= 5 · 기밀 임무: 눈 덮인 밤, 북측 적 기지 침투 ================= */
  try{(function(){
    const k=OUT('sf_northraid',0xf4f8ff,'snow',(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#02040c');g.addColorStop(1,'#1a2a4a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<80;i++)c.fillRect((i*137)%w,(i*71)%(h*.7),2,2);c.fillStyle='#e8f0ff';c.beginPath();c.arc(w*.2,h*.22,26,0,PI*2);c.fill()},
      {pos:[2,9,20],look:[0,3,-8]},{x:-1,y:0,z:4,yaw:PI},{hemi:.42,sun:.15},0x0a1226);const{B,M}=k;
    for(let i=0;i<9;i++)pineIn(k.root,-30+i*7.5,-26+(i%2)*3,1.6,0x1a3a2a,true);
    for(let i=0;i<8;i++)pineIn(k.root,(i<4?-22:16)+(i%4)*2.4,2+(i%3)*3,1.2,0x1a3a2a,true);
    /* 철책 */
    for(let i=0;i<14;i++){B(.14,3,.14,0x444,-26+i*4,1.5,-6,{ns:true});for(const y of[.7,1.5,2.3,2.9])B(4.1,.04,.04,0x666,-24+i*4,y,-6,{ns:true})}
    /* 적 기지: 벙커 · 막사 · 정문 · 감시탑 */
    B(34,.3,14,0xc8d0d8,0,.15,-17,{ns:true});
    [[-12,-18,8,4],[12,-18,8,4],[0,-22,12,5]].forEach(([x,z,w,h])=>{B(w,h,5,0x5a6058,x,h/2,z);B(w+.4,.5,5.4,0xf4f8ff,x,h+.25,z,{ns:true});for(let i=0;i<Math.floor(w/2.4);i++)glow(.8,.5,.05,0xffe8a0,x-w/2+1.2+i*2.4,h*.6,z+2.53,k.root)});
    B(8,4,1,0x4a4e48,0,2,-10);B(4,3,.1,0x2a2a2a,0,1.5,-9.45,{ns:true});
    canvasPlane(5,1,500,100,(c,w,h)=>{c.fillStyle='#4a1a1a';c.fillRect(0,0,w,h);c.fillStyle='#f4d8a0';c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('북측 ○○ 전진 기지',w/2,h/2+2)},k.root,0,5.6,-9.3);
    const beams=[],sls=[];for(const x of[-16,16]){B(1.2,9,1.2,0x3a3a3a,x,4.5,-12);B(2.4,1.2,2.4,0x2a2a2a,x,9.4,-12);const sl=new THREE.SpotLight(0xfff4d0,2.4,50,.3,.4);sl.position.set(x,9.4,-12);k.root.add(sl);k.root.add(sl.target);sls.push(sl);
      const bm=new THREE.Mesh(new THREE.ConeGeometry(3,24,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide}));k.root.add(bm);beams.push([bm,x])}
    /* 적 실루엣 (기지 경계병) + 총구 섬광 */
    const flashes=[];for(let i=0;i<12;i++)flashes.push(sil(k,-14+i*2.6,0,-13+(i%3)*1.2,0x2a3020));
    /* 우리 팀: 하얀 설상 위장복, 철책 앞에 엎드리듯 겨눈다 */
    [[-6,0],[-3.4,.8],[2,.6],[4.6,0],[7.2,1.2]].forEach(([x,z])=>k.npc(x,z,PI,'aim',SNOW()));
    /* 헬기에서 밧줄 타고 내려오는 대원 2명 */
    const hg=grp(k.root,-9,10.5,-1),hb=Bx(hg);hb(4,1.6,1.8,0x1a1e22,0,0,0);hb(3.4,.4,.4,0x1a1e22,-3.4,.3,0);const rot=grp(hg,0,1,0);Bx(rot)(8,.06,.35,0x0a0a0a,0,0,0);Bx(rot)(.35,.06,8,0x0a0a0a,0,0,0);
    for(const dx of[-.6,.6])B(.04,10.5,.04,0x2a2a2a,-9+dx,5.25,-1,{ns:true});
    const rope=[addNpc(k.o,-9.6,-1,PI,{job:'특수부대',pose:'idle',age:30,male:true,outfit:SNOW(),y:8}),addNpc(k.o,-8.4,-1,PI,{job:'특수부대',pose:'idle',age:27,male:true,outfit:SNOW(),y:4})];
    /* 정문 폭파 */
    BOOM(k,0,2,-9.6,5,0,1.6);SMOKE(k,[[0,3,-10],[-12,4.5,-18]],0x3a3e44,5);
    /* 눈 */
    const sn=[];for(let i=0;i<120;i++)sn.push([box(.08,.08,.08,0xffffff,0,0,0,k.root,{ns:true}),Math.random()*40-20,Math.random()*16,Math.random()*30-22,Math.random()]);
    canvasPlane(7,1.2,700,120,(c,w,h)=>{c.fillStyle='rgba(4,8,6,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#c82a2a';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#ff4a4a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('■ TOP SECRET',18,36);c.fillStyle='#8aff9a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('기밀 임무 · 작전명 「새벽별」',w/2+40,h/2+12)},k.root,6,9.6,-6);
    const ml=new THREE.PointLight(0x8aaae0,1,60);ml.position.set(-6,14,6);k.root.add(ml);
    k.ticks.push(T=>{rot.rotation.y=T*16;hg.position.y=10.5+Math.sin(T*.8)*.2;
      rope.forEach((p,i)=>{const u=((T*.18+i*.5)%1);p.g.position.y=8.8-u*8.8});
      sls.forEach((sl,i)=>{const tx=(i?1:-1)*(8+Math.sin(T*.5+i*2)*10),tz=-4+Math.cos(T*.5+i)*5;sl.target.position.set(tx,0,tz);const [bm,x]=beams[i];bm.position.set((x+tx)/2,4.7,(-12+tz)/2);bm.lookAt(tx+k.root.position.x,0,tz);bm.rotateX(-PI/2)});
      flashes.forEach((f,i)=>f.visible=Math.sin(T*(7+i%5)+i*1.3)>.78);
      sn.forEach(([m,x,y0,z,o])=>{const y=(y0-T*1.6*(.6+o))%16;m.position.set(x+Math.sin(T+o*9)*.5,y<0?y+16:y,z)})});
    GFIN(k);
  })()}catch(e){console.warn('sf scene',e)}

  try{Object.assign(PLACE_N,{sf_firefight:'도시 시가전',sf_bazooka:'사막 작전 · 전차 격파',sf_northraid:'기밀 임무 · 적 기지 침투'})}catch(e){}
})();
