/* ===== 우주 루트 장면 3곳: 🛰️ 관제센터 · 🚀 발사대 · 🌍 우주정거장 ===== */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:cap||null});
  const SUIT=(c)=>OUT(c||0xff8a3a,c||0xff8a3a);
  /* 🛰️ 미션 컨트롤 */
  (function(){
    const {root,B,o}=homeScene('mission_control',20,14,6.4,0x1c2230,0x141a28,0x0a0e18,'carpet',null,{sit:{x:0,y:0,z:1.2,yaw:Math.PI},stand:{x:0,y:0,z:1.2,yaw:Math.PI}},{pos:[6.2,4.6,9.4],look:[0,2.2,-3]},{hemi:.55,sun:.08},0x080b14);
    canvasPlane(12,5,720,300,(c,w,h)=>{c.fillStyle='#04101c';c.fillRect(0,0,w,h);c.strokeStyle='#1a5a8a';c.lineWidth=1;for(let i=0;i<w;i+=40){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}for(let j=0;j<h;j+=40){c.beginPath();c.moveTo(0,j);c.lineTo(w,j);c.stroke()}
      c.fillStyle='#1a7a5a';for(const [x,y,rw,rh] of[[80,70,150,90],[260,50,110,80],[420,90,130,110],[210,160,90,70],[520,60,100,60]])c.fillRect(x,y,rw,rh);
      c.strokeStyle='#ffd23f';c.lineWidth=3;c.beginPath();c.moveTo(20,200);c.bezierCurveTo(200,40,420,260,700,70);c.stroke();c.fillStyle='#ff4a4a';c.beginPath();c.arc(430,150,8,0,7);c.fill();
      c.fillStyle='#7bdcff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('MISSION CONTROL · ORBIT 03',20,34)},root,0,3.6,-6.8);
    const mons=[];
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=-6+i*3,z=-3+r*2.6;B(2.4,.9,1,0x2a3042,x,.45,z);B(2.2,.06,.9,0x3a4258,x,.92,z,{ns:true});B(1.2,.7,.08,0x0a0e18,x,1.5,z-.3,{ns:true});mons.push(glow(1.05,.55,.02,[0x4aff8a,0x4ab8ff,0xffd23f][(i+r)%3],x,1.52,z-.25,root))}
    const L=new THREE.PointLight(0x7bdcff,.8,26);L.position.set(0,5,-1);root.add(L);
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){if(r===2&&i===2)continue;addNpc(o,-6+i*3,-2.1+r*2.6,Math.PI,{job:'NASA 연구원',tint:true,pose:'typing',y:undefined,age:28+i*3,male:(i+r)%2===0,outfit:OUT([0xf4f4f6,0x6ab8e8,0xe8e0d0][(i+r)%3],0x2a2a38)})}
    o.tick=T=>{mons.forEach((m,i)=>setC(m,Math.sin(T*2+i*1.7)>-.5?[0x4aff8a,0x4ab8ff,0xffd23f][i%3]:0x1a3a4a))};
  })();
  /* 🚀 발사대 */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,70,50,0x9a9488,0,'asphalt');B(12,.3,12,0x6a6a72,0,.15,-2,{ns:true});
    /* 로켓 */
    const rk=new THREE.Group();rk.position.set(0,0,-2);root.add(rk);
    const cy=(r,h,c,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,18),new THREE.MeshLambertMaterial({color:c}));m.position.y=y;rk.add(m);return m};
    cy(1.2,9,0xf6f6f8,5.3);cy(1.22,.8,0x222226,2);cy(1.22,.8,0x222226,6.4);
    const nose=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.6,18),new THREE.MeshLambertMaterial({color:0xcc3a3a}));nose.position.y=11.1;rk.add(nose);
    for(const a of[0,Math.PI/2,Math.PI,Math.PI*1.5])box(.2,2.2,1.4,0xcc3a3a,Math.cos(a)*1.4,1.6,Math.sin(a)*1.4,rk,{ns:true});
    for(const [x,z] of[[-1.8,0],[1.8,0]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,7,12),new THREE.MeshLambertMaterial({color:0xf0f0f2}));m.position.set(x,4,z);rk.add(m)}
    /* 발사탑 */
    for(let i=0;i<10;i++){B(.25,.25,.25,0x8a2a2a,3.6,i*1.2+.6,-2,{ns:true});B(.25,.25,.25,0x8a2a2a,3.6,i*1.2+.6,-1,{ns:true})}B(.22,12,.22,0x8a2a2a,3.6,6,-2,{ns:true});B(.22,12,.22,0x8a2a2a,3.6,6,-1,{ns:true});for(let i=0;i<5;i++)B(2.4,.12,.2,0x8a2a2a,2.5,2+i*2,-1.5,{ns:true});
    const fl=glow(1.2,2,1.2,0xffa83a,0,.4,-2,root);fl.visible=false;
    const steamF=steam(root,0,.6,-2,14,0xf0ece0,2.6,2.6,1.1);
    const clock=canvasPlane(2.4,.9,240,90,(c,w,h)=>{c.fillStyle='#050a10';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font="bold 54px monospace";c.textAlign='center';c.textBaseline='middle';c.fillText('T-00:10',w/2,h/2)},root,-5,2.4,3);
    B(.2,2,.2,0x888,-5,1,3,{ns:true});
    const o=regScene('launch_pad',{root,cx,spots:{stand:{x:-2.4,y:0,z:5,yaw:Math.PI},sit:{x:-2.4,y:0,z:5,yaw:Math.PI}},cam:{pos:[8,4.6,14],look:[0,4,-2]},env:{hemi:.75,sun:.5},bg:0xf0a870});
    for(const [x,z] of[[2,5.4],[-5,5],[5.4,3.6],[-6,6.4]])addNpc(o,x,z,Math.PI+.3,{job:'NASA 연구원',pose:'wave',age:30,male:(x>0),outfit:OUT(0xffffff,0x2a2a38,0xffffff)});
    addNpc(o,-1.2,5.4,Math.PI,{pose:'idle',age:42,male:true,outfit:SUIT(0xff8a3a)});
    o.tick=T=>{const k=(T%6);fl.visible=k>3.2;if(fl.visible){const q=(k-3.2)/2.8;fl.scale.set(1+q*.6,1+q*2,1+q*.6);fl.position.y=.4-q*.2}steamF(T);rk.position.y=k>3.2?(k-3.2)*.08:0};
  })();
  /* 🌕 달 표면: 달 착륙선, 월면차, 지구가 떠 있는 검은 하늘, 가볍게 튀는 걸음 */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,320,320,0x8a8a90,0,'asphalt');
    for(let i=0;i<14;i++){const cx0=-24+(i*7)%48+((i*13)%5),cz=-18+((i*11)%30);const cr=new THREE.Mesh(new THREE.CylinderGeometry(1.2+(i%4)*.9,1.2+(i%4)*.9,.04,22),new THREE.MeshLambertMaterial({color:0x6a6a70}));cr.position.set(cx0,.03,cz);root.add(cr);
      const rim=new THREE.Mesh(new THREE.TorusGeometry(1.2+(i%4)*.9,.14,6,22),new THREE.MeshLambertMaterial({color:0xa0a0a6}));rim.rotation.x=Math.PI/2;rim.position.set(cx0,.08,cz);root.add(rim)}   // 크레이터
    for(let i=0;i<20;i++)B(.4+(i%3)*.3,.3+(i%2)*.3,.4+(i%4)*.2,0x6a6a70,-16+((i*9)%34),.2,-8+((i*5)%16),{ns:true});   // 바위
    for(let i=0;i<10;i++)glow(.12,.04,.2,0x55555a,-3+i*.5,.04,5-(i%2)*.4,root);   // 발자국
    /* 하늘: 별과 큰 지구 */
    /* 칠흑 같은 하늘: 큰 검은 돔과 수백 개의 별 */
    {const dome=new THREE.Mesh(new THREE.SphereGeometry(170,24,16),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.BackSide,fog:false}));root.add(dome);
     for(let i=0;i<420;i++){const th=Math.random()*Math.PI*2,ph=Math.acos(Math.random()*.92+.04),R=150;const st=glow(.9+Math.random()*.9,.9+Math.random()*.9,.5,[0xffffff,0xfff4d8,0xcfe0ff][i%3],Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R,root);st.lookAt(0,0,0)}}
    const earth=meshIn(root,sphOf(5),0x2a6ac8,-12,14,-32,false);for(const [x,y,z,c] of[[-14,15,-27,0x3a9a5a],[-9,12,-28,0x3a9a5a]]){const l=meshIn(root,sphOf(1.8),c,x,y,z,false);l.scale.set(1.6,1,.3)}
    for(const [x,y] of[[-11,16],[-14,13],[-8,14]]){const cl=B(2.6,.5,.2,0xf4f8ff,x,y,-27.5,{ns:true})}
    /* 달 착륙선 */
    const ld=new THREE.Group();ld.position.set(-6,0,-4);root.add(ld);
    box(3,1.4,3,0xc8a850,0,2.5,0,ld);box(2.2,1.2,2.2,0xd8d8dc,0,3.9,0,ld);box(1.2,1,1.2,0xc8a850,0,5,0,ld);
    for(const [x,z] of[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]]){const leg=box(.2,2.6,.2,0x9a9a9e,x,1.3,z,ld);leg.rotation.z=x>0?-.35:.35;leg.rotation.x=z>0?.35:-.35;box(.9,.12,.9,0xc8c8cc,x*1.25,.06,z*1.25,ld,{ns:true})}
    box(.12,2.6,.5,0xe8e8ec,1.6,1.4,.4,ld,{ns:true});
    /* 월면차 */
    const rv=new THREE.Group();rv.position.set(5,0,-2);rv.rotation.y=-.6;root.add(rv);
    box(2.8,.5,1.6,0x9a9aa0,0,.8,0,rv);box(.1,1.4,.1,0xcccccc,.9,1.5,-.4,rv,{ns:true});const dish=new THREE.Mesh(new THREE.ConeGeometry(.5,.3,14),new THREE.MeshLambertMaterial({color:0xe8e8ec}));dish.position.set(.9,2.3,-.4);rv.add(dish);
    for(const x of[-1,1])for(const z of[-.85,.85]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,14),new THREE.MeshLambertMaterial({color:0x4a4a52}));w.rotation.x=Math.PI/2;w.position.set(x,.42,z);rv.add(w)}
    /* 깃발(특정 국가 없이 파랑·흰색) */
    B(.08,3.4,.08,0xcfcfcf,2,1.7,-5,{ns:true});B(1.8,1.1,.04,0x2a5ac8,2.9,3,-5,{ns:true});B(1.8,.12,.05,0xffffff,2.9,2.7,-5,{ns:true});
    const o=regScene('moon_surface',{root,cx,spots:{stand:{x:1,y:0,z:3,yaw:Math.PI*.85},sit:{x:1,y:0,z:3,yaw:Math.PI*.85}},cam:{pos:[8,3.4,10],look:[-1,2.4,-3]},env:{hemi:.55,sun:.9},bg:0x02030a});
    const L=new THREE.PointLight(0xfff4e0,.9,50);L.position.set(10,12,6);root.add(L);
    const SU=(c)=>({top:c||0xf4f4f6,bottom:c||0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
    const peers=[[-2.4,2.2,.4,'wave'],[3.6,-.6,-1.2,'idle']].map(([x,z,yw,pose])=>{addNpc(o,x,z,yw,{pose,age:38,male:z>0,outfit:SU()});return o.npcs[o.npcs.length-1].p});
    o.tick=(T,pose,me)=>{
      if(me)placePerson(me,cx+1+Math.sin(T*.4)*.4,Math.abs(Math.sin(T*1.1))*.7,3,Math.PI*.85);   // 낮은 중력: 느리게 오래 뜬다
      peers.forEach((p,i)=>{p.g.position.y=Math.abs(Math.sin(T*.9+i*2))*.6});
      earth.rotation.y=T*.05};
  })();
})();
