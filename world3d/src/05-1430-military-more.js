/* ===== 군 장면 추가: 1단계 공용 단체 뜀걸음(연병장) · 전투기 조종사 하늘 비행 훈련 ===== */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const FAT=(c)=>({top:c||0x4a5a3a,bottom:0x3a4a2a,jacket:c||0x4a5a3a,tie:null,skirt:false,ribbon:null,shoe:0x1a1a14,cap:0x3a4a2a});
  const grp=(root,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);return g};

  /* ================= 🏃 1단계 공용: 연병장 단체 뜀걸음 ================= */
  (function(){
    const k=GK('army_run',46,26,10,0xb8a878,0xbfd8f0,0x6a7a6a,'concrete',{pos:[0,14,19],look:[0,0,0]},{hemi:1,sun:.9},0xbfd8f0,{x:-15,y:0,z:3,yaw:PI/2});const{B,M,zb}=k;k.ticks=[];
    const P1=[[-14,4],[14,4],[16.4,2.6],[16.4,-2.6],[14,-4],[-14,-4],[-16.4,-2.6],[-16.4,2.6]];
    const P2=P1.map(([x,z])=>[x*1.1,z*1.18]);
    k.o.path=P1;
    for(let i=0;i<30;i++)B(1.2,.04,.4,0xf4f4ee,-14+i*.96,.05,5.9,{ns:true});
    B(30,.04,.3,0xf4f4ee,0,.05,-6.1,{ns:true});
    B(34,5.4,4,0x7a8a6a,0,2.7,zb+1.2);for(let i=0;i<9;i++)B(1.6,1.4,.1,0xcfe0d0,-13+i*3.3,3.4,zb+3.28,{ns:true});B(7,3,.4,0x4a5a3a,0,1.5,zb+3.3);
    k.sign('○○사단 신병교육대',0,6.4,zb+3.3,12,1,'#fff','#2a3a2a',34);
    B(.18,9,.18,0xcfcfd8,-19,4.5,-9,{ns:true});k.flag(-19,-9,'#fff','#c83a3a',9);B(.18,9,.18,0xcfcfd8,19,4.5,-9,{ns:true});k.flag(19,-9,'#fff','#2a4a9a',9);
    B(5,.6,2.6,0x8a8a7a,0,.3,-9);B(5,2.4,.3,0x6a7a5a,0,1.8,-10.2);
    /* 교관 + 맨 앞 인솔 */
    k.npc(0,-7.4,0,'wave',true,38,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));k.npc(2,-7.6,0,'idle',true,34,FAT(0x4a5a3a));
    /* 따라 달리는 대열: 안쪽·바깥쪽 두 줄 */
    for(let i=0;i<9;i++)addNpc(k.o,0,0,0,{path:P1,follow:-(1.7+i*1.55),age:20+(i*3)%8,male:i%5!==4,outfit:FAT()});
    for(let i=0;i<10;i++)addNpc(k.o,0,0,0,{path:P2,follow:-(.3+i*1.55),age:20+(i*3)%8,male:i%6!==5,outfit:FAT(0x5a6a4a)});
    /* 구호 자막 + 먼지 */
    const shouts=['하나 둘 셋 넷!','군인 정신! 충성!','발 맞춰!','파이팅!'];
    const caps=shouts.map(t=>balloon(t,k.root,0,2,-7.4,{s:1.6,who:k.o}));caps.forEach(c=>c.visible=false);
    const dust=[];for(let i=0;i<10;i++)dust.push(G(.7,.5,.7,0xd8c898,0,.3,0,k.root));
    for(let i=0;i<6;i++)k.plant(-20+i*8,-10.2,2.4);
    k.lamp(0,10,0,0xfff8e8,.9,48);
    k.ticks.push((T)=>{const c=Math.floor(T/2.6)%caps.length;caps.forEach((s,i)=>{s.visible=i===c;s.scale.setScalar(1.6*(1+Math.sin(T*8)*.03))});if(typeof S==='undefined')return;dust.forEach((d,i)=>{const q=pathPos(P1,S.walkD-1.2-i*1.5),u=((T*1.6+i*.17)%1);d.position.set(q.x,.2+u*.9,q.z);d.scale.setScalar(.5+u*1.2);d.visible=S.pose==='run'||S.pose==='walk'})});
    GFIN(k);
  })();

  /* ================= ✈️ 1~3단계 전투기 조종사: 하늘 비행 훈련 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const env=grp(root,0,3,0);const eb=Bx(env);
    const sky=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a2a8a');g.addColorStop(.55,'#4a9ae8');g.addColorStop(.8,'#a8d8f8');g.addColorStop(1,'#f4f0e0');c.fillStyle=g;c.fillRect(0,0,w,h);const sg=c.createRadialGradient(w*.78,h*.4,4,w*.78,h*.4,150);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)},env,0,60,-110);sky.material.fog=false;
    const cl=[];for(let i=0;i<40;i++)cl.push(cloudify(eb(1,1,1,0xffffff,-70+(i*29)%140,-15-(i%4)*.9,-80+(i*17)%100,{ns:true}),10+(i%4)*4,1.4+(i%3),8+(i%3)*4));
    for(let i=0;i<10;i++)cl.push(cloudify(eb(1,1,1,0xf4f8ff,-60+i*13,6+(i%3)*6,-90,{ns:true}),6,2,5));
    const jet=(g,col)=>{const j=sharpJet(g,col);j.g.rotation.y=PI/2;return j.eng};
    const lead=grp(root,0,3,0);const fl0=jet(lead,0x7c848e);
    const wm=[];[[-9,1.2,1.5],[9,.6,2.5],[-17,2.0,4]].forEach(([x,y,z],i)=>{const g=grp(root,x,3+y,z);wm.push({g,f:jet(g,0x5c646e),y:3+y,i})});
    const trail=[];for(let i=0;i<22;i++)trail.push(G(.5,.5,.5,0xffffff,0,0,0,root));
    B(0,0,0,0,0,0,0);
    canvasPlane(7,.8,700,80,(c,w,h)=>{c.fillStyle='rgba(10,20,50,.78)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('편대 비행 훈련 · 고도 12,000ft',w/2,h/2+2)},root,-5.2,8,-6);
    box(.8,.12,.9,0x2a2f3a,0,3.14,-1.2,root);box(.8,.7,.12,0x2a2f3a,0,3.55,-0.7,root);   // 조종석(앉는 면 3.2)
    const o=regScene('jet_flight_training',{root,cx,spots:{stand:{x:0,y:3,z:-.5,yaw:PI},sit:{x:0,y:0,h:3.2,z:-1.2,yaw:PI}},cam:{pos:[3.2,5.6,13.5],look:[-2,3.5,-7]},env:{hemi:1.15,sun:1.2},bg:0x4a9ae8});
    ticks.push((T)=>{env.rotation.z=Math.sin(T*.35)*.14;cl.forEach(m=>{m.position.z+=.6;if(m.position.z>9)m.position.z=-95});fl0.scale.setScalar(.8+Math.abs(Math.sin(T*22))*.5);wm.forEach(w=>{w.g.position.y=w.y+Math.sin(T*1.1+w.i*2)*.25;w.g.rotation.z=Math.sin(T*.9+w.i)*.06;w.f.scale.setScalar(.8+Math.abs(Math.sin(T*20+w.i))*.5)});trail.forEach((t,i)=>{const u=(T*.9+i/22)%1,src=i%2?lead.position:wm[i%3].g.position,s=1-u;t.position.set(src.x,src.y,src.z+5+u*10);t.scale.setScalar(.4+u*.6);t.visible=true})});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();
  try{PLACE_N.army_run='연병장 단체 뜀걸음';PLACE_N.jet_flight_training='비행 훈련(하늘)'}catch(e){}
})();
