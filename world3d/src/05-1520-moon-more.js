/* ===== NASA 연구원 5단계(달 탐사 사령관) 전용: 달에서 하는 활동 2개 =====
 *  ① 월면 탐사 — 월면차를 타고 돌며 샘플 채취·깃발·지진계 설치, 지구가 뜬 검은 하늘
 *  ② 달 기지 건설 — 돔 거주 모듈·태양광 패널·레골리스 3D 프린터가 벽을 쌓고 시추 장비가 땅을 판다 */
(function(){
  const PI=Math.PI;
  const SU=(c)=>({top:c||0xf4f4f6,bottom:c||0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const L=(c)=>new THREE.MeshLambertMaterial({color:c});
  function lunarSky(root,ex,ey,ez){
    const dome=new THREE.Mesh(new THREE.SphereGeometry(170,24,16),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.BackSide,fog:false}));root.add(dome);
    for(let i=0;i<420;i++){const th=Math.random()*PI*2,ph=Math.acos(Math.random()*.92+.04),R=150;const st=glow(.9+Math.random()*.9,.9+Math.random()*.9,.5,[0xffffff,0xfff4d8,0xcfe0ff][i%3],Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R,root);st.lookAt(0,0,0)}
    const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.fillStyle='#1f64c8';c.fillRect(0,0,512,256);c.fillStyle='#3a9a52';for(const [x,y,w,h] of[[60,70,110,70],[190,120,70,90],[320,60,130,60],[400,150,80,60],[250,40,50,30]]){c.beginPath();c.ellipse(x,y,w/2,h/2,.3,0,PI*2);c.fill()}c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<22;i++){c.beginPath();c.ellipse((i*97)%512,(i*53)%256,40,9,0,0,PI*2);c.fill()}c.fillStyle='#f4f8ff';c.fillRect(0,0,512,16);c.fillRect(0,240,512,16);
    const tex=new THREE.CanvasTexture(cv);const earth=new THREE.Mesh(new THREE.SphereGeometry(7,28,18),new THREE.MeshBasicMaterial({map:tex,fog:false}));earth.position.set(ex,ey,ez);root.add(earth);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(7.5,24,14),new THREE.MeshBasicMaterial({color:0x6ab0ff,transparent:true,opacity:.18,side:THREE.BackSide,fog:false}));halo.position.copy(earth.position);root.add(halo);
    return earth}
  const moonGround=(root,B)=>{ground(root,340,340,0x8a8a90,0,'asphalt');for(let i=0;i<22;i++){const x=-30+(i*7)%60+((i*13)%5),z=-26+((i*11)%34),r=1.2+(i%4)*1.1;const cr=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.04,22),L(0x6a6a70));cr.position.set(x,.03,z);root.add(cr);const rim=new THREE.Mesh(new THREE.TorusGeometry(r,.16,6,22),L(0xa0a0a6));rim.rotation.x=PI/2;rim.position.set(x,.09,z);root.add(rim)}for(let i=0;i<28;i++)B(.4+(i%3)*.3,.3+(i%2)*.3,.4+(i%4)*.2,0x6a6a70,-22+((i*9)%46),.2,-14+((i*5)%26),{ns:true})};

  /* ================= ① 월면 탐사 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    moonGround(root,B);const earth=lunarSky(root,-20,17,-44);
    const ld=grp(root,-9,0,-9);const lb=Bx(ld);lb(3,1.4,3,0xc8a850,0,2.5,0);lb(2.2,1.2,2.2,0xd8d8dc,0,3.9,0);lb(1.2,1,1.2,0xc8a850,0,5,0);for(const [x,z] of[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]]){const leg=lb(.2,2.6,.2,0x9a9a9e,x,1.3,z);leg.rotation.z=x>0?-.35:.35;leg.rotation.x=z>0?.35:-.35;lb(.9,.12,.9,0xc8c8cc,x*1.25,.06,z*1.25,{ns:true})}
    B(.08,3.8,.08,0xcfcfcf,4,1.9,-4,{ns:true});B(2,1.2,.04,0x2a5ac8,5,3.2,-4,{ns:true});B(2,.14,.05,0xffffff,5,2.9,-4,{ns:true});
    /* 지진계 · 태양광 장비 · 샘플 상자 */
    const t=grp(root,-3.4,0,-1.4),tb=Bx(t);for(const a of[0,2.1,4.2])tb(.06,1.3,.06,0x8a8a92,Math.cos(a)*.4,.6,Math.sin(a)*.4,{ns:true});tb(.7,.35,.7,0xe8c82a,0,1.4,0);tb(.5,.1,.5,0x2a4a9a,0,1.65,0,{ns:true});
    for(let i=0;i<3;i++){B(.9,.5,.7,0xcfd4dc,2.4+i*.4,.25+i*.5,-2,{ns:true})}
    /* 월면차 */
    const rv=grp(root,0,0,0),rb=Bx(rv);rb(2.8,.5,1.7,0x9a9aa0,0,.9,0);rb(.1,1.5,.1,0xcccccc,.9,1.7,-.4,{ns:true});const dish=new THREE.Mesh(new THREE.ConeGeometry(.55,.3,14),L(0xe8e8ec));dish.position.set(.9,2.5,-.4);dish.rotation.x=PI;rv.add(dish);rb(.5,.5,1.2,0xe8c82a,-.9,1.35,0);
    const wh=[];for(const x of[-1,1])for(const z of[-.95,.95]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,.3,14),L(0x4a4a52));w.rotation.x=PI/2;w.position.set(x,.46,z);rv.add(w);wh.push(w)}
    const o=regScene('moon_explore',{root,cx,spots:{stand:{x:2.4,y:0,z:3.6,yaw:PI*.85},sit:{x:2.4,y:0,z:3.6,yaw:PI*.85}},cam:{pos:[8,3.2,10.5],look:[-1,2.2,-3]},env:{hemi:.6,sun:1},bg:0x02030a});
    const lt=new THREE.PointLight(0xfff4e0,1,60);lt.position.set(10,14,6);root.add(lt);
    const riders=[0,1].map(i=>{addNpc(o,0,0,0,{pose:'idle',age:34+i*4,male:i===0,outfit:SU(i?0xffb870:0xf4f4f6)});return o.npcs[o.npcs.length-1].p});
    const col=addNpc(o,-1.6,1.4,.6,{pose:'carry',age:40,male:true,outfit:SU()});const kn=o.npcs[o.npcs.length-1].p;
    addNpc(o,4.4,-2,-.9,{pose:'wave',age:36,male:false,outfit:SU(0xffb870)});const wv=o.npcs[o.npcs.length-1].p;
    const dust=[];for(let i=0;i<14;i++)dust.push(G(.4,.3,.4,0x9a9aa0,0,0,0,root));
    ticks.push((T,pose,me)=>{earth.rotation.y=T*.06;
      const a=T*.35,rx=9,rz=5,x=Math.cos(a)*rx,z=-5+Math.sin(a)*rz,dx=-Math.sin(a)*rx,dz=Math.cos(a)*rz,yaw=Math.atan2(-dz,dx);rv.position.set(x,Math.abs(Math.sin(T*4))*.05,z);rv.rotation.y=yaw;wh.forEach(w=>w.rotation.y=T*6);
      riders.forEach((p,i)=>placePerson(p,cx+x+Math.cos(yaw)*(-.5)*(i?-1:1)*-1,1.05,z+Math.sin(yaw)*.5*(i?-1:1),yaw+PI/2));
      dust.forEach((d,i)=>{const u=(T*.9+i/14)%1,back=1+u*5,px=x-Math.cos(yaw)*back,pz=z+Math.sin(yaw)*back;d.position.set(px,.2+Math.sin(u*PI)*1.2,pz);d.scale.setScalar(.25+u*.5);d.visible=true});
      kn.g.position.y=Math.abs(Math.sin(T*1.2))*.12;wv.g.position.y=Math.abs(Math.sin(T*.9+1))*.5;
      if(me)placePerson(me,cx+2.4+Math.sin(T*.4)*.4,Math.abs(Math.sin(T*1.1))*.7,3.6,PI*.85)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= ② 달 기지 건설 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    moonGround(root,B);const earth=lunarSky(root,24,20,-50);
    const dome=(x,z,r,c)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,22,10,0,PI*2,0,PI/2),L(c||0xf0f2f6));m.position.set(x,0,z);root.add(m);B(r*.6,r*.5,.1,0x2a2a32,x,r*.3,z+r-.02,{ns:true});for(let i=0;i<8;i++){const a=i/8*PI*1.2-.6*PI+.4;G(.5,.3,.1,0xffd88a,x+Math.sin(a+PI/2)*r*.96*Math.cos(0),r*.55+(i%2)*.4,z+Math.cos(a)*r*.7,root)}return m};
    dome(-6,-8,3.6);dome(3,-10,4.4,0xe8ecf4);dome(11,-7,3);
    for(const [x1,z1,x2,z2] of[[-6,-8,3,-10],[3,-10,11,-7]]){const l=Math.hypot(x2-x1,z2-z1),t=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,l,10),L(0xcfd4dc));t.position.set((x1+x2)/2,.7,(z1+z2)/2);t.rotation.z=PI/2;t.rotation.y=-Math.atan2(z2-z1,x2-x1);root.add(t)}
    B(.3,5,.3,0xcfcfd8,3,6.8,-10,{ns:true});const dish=new THREE.Mesh(new THREE.ConeGeometry(1.6,.9,16),L(0xe8e8ee));dish.position.set(3,9.4,-10);dish.rotation.x=PI*.78;root.add(dish);
    const sol=[];for(let r=0;r<3;r++)for(let c=0;c<7;c++){const p=B(1.3,.06,.9,0x1a3a8a,-14+c*1.45,1+r*.15,2+r*1.1,{ns:true});p.rotation.x=-.5;B(1.28,.07,.04,0xcfd4dc,-14+c*1.45,1.02+r*.15,2+r*1.1,{ns:true}).rotation.x=-.5;sol.push(p)}
    B(11,.1,5.2,0x4a4a52,-8.6,.6,2.7,{ns:true});for(const x of[-14.2,-3.6])B(.12,1,.12,0x8a8a92,x,.55,4.6,{ns:true});
    /* 레골리스 3D 프린터: 벽을 한 층씩 쌓는다 */
    const bricks=[];const perim=[];const W0=6,D0=4;for(let layer=0;layer<5;layer++){for(let i=0;i<W0;i++)perim.push([ -2+i*1.05,layer,2.2]);for(let i=0;i<D0;i++)perim.push([-2+W0*1.05,layer,2.2+(i+1)*1.05]);for(let i=0;i<W0;i++)perim.push([-2+W0*1.05-(i+1)*1.05,layer,2.2+D0*1.05]);for(let i=0;i<D0;i++)perim.push([-2,layer,2.2+D0*1.05-(i+1)*1.05])}
    perim.forEach(([x,l,z])=>{const b=B(1,.42,1,0x7a7a80,x+3,.21+l*.43,z+1,{ns:true});b.visible=false;bricks.push(b)});
    const gx=grp(root,0,0,0),gb=Bx(gx);for(const dz of[0,5.2])for(const dx of[0,7.6]){gb(.3,3.4,.3,0xe8c82a,dx,1.7,dz,{ns:true})}gb(7.9,.3,.3,0xe8c82a,3.8,3.4,0,{ns:true});gb(7.9,.3,.3,0xe8c82a,3.8,3.4,5.2,{ns:true});gx.position.set(1.1,0,2.4);
    const head=grp(root,0,0,0);const hb=Bx(head);hb(.4,.6,.4,0xff8a2a,0,0,0,{ns:true});hb(.12,.5,.12,0xcfcfd8,0,-.5,0,{ns:true});hb(.1,2,.1,0x8a8a92,0,1.2,0,{ns:true});
    /* 시추 장비 */
    const rig=grp(root,9,0,3.6);const rgb=Bx(rig);rgb(1.6,.4,1.6,0x4a4a52,0,.2,0);for(const dx of[-.6,.6])for(const dz of[-.6,.6])rgb(.1,4,.1,0xe8c82a,dx,2.2,dz,{ns:true});rgb(1.5,.2,1.5,0xe8c82a,0,4.2,0,{ns:true});const bit=rgb(.16,3,.16,0xcfcfd8,0,2,0,{ns:true});
    const o=regScene('moon_base',{root,cx,spots:{stand:{x:6,y:0,z:6,yaw:PI*.95},sit:{x:6,y:0,z:6,yaw:PI*.95}},cam:{pos:[-5,5.6,17],look:[4,1.8,-4]},env:{hemi:.6,sun:1},bg:0x02030a});
    const lt=new THREE.PointLight(0xfff4e0,1.1,70);lt.position.set(14,16,8);root.add(lt);const lt2=new THREE.PointLight(0xffc880,.8,16);lt2.position.set(3,2,-6);root.add(lt2);
    addNpc(o,4,5.2,PI*.5,{pose:'wave',age:36,male:true,outfit:SU()});const a1=o.npcs[o.npcs.length-1].p;addNpc(o,2,6.4,PI*.7,{pose:'idle',age:30,male:false,outfit:SU(0xffb870)});addNpc(o,10.6,6,PI*1.1,{pose:'carry',age:38,male:true,outfit:SU()});addNpc(o,-1.4,1.2,PI*.2,{pose:'idle',age:33,male:false,outfit:SU(0xffb870)});
    const sp=[];for(let i=0;i<30;i++)sp.push(G(.1,.1,.1,0xffffff,0,0,0,root));
    ticks.push((T,pose,me)=>{earth.rotation.y=T*.05;dish.rotation.z=T*.5;sol.forEach((p,i)=>p.rotation.x=-.5+Math.sin(T*.3)*.08);
      const n=Math.floor(((T*2.4)%(perim.length+25)));bricks.forEach((b,i)=>b.visible=i<Math.min(n,perim.length));const idx=Math.min(n,perim.length-1),pp=perim[idx];head.position.set(pp[0]+3,pp[1]*.43+1.4,pp[2]+1);gx.position.x=pp[0]-2.9;
      bit.position.y=2+Math.sin(T*6)*.5;rig.rotation.y=Math.sin(T*.5)*.05;sp.forEach((s,i)=>{const u=((T*1.2+i*.11)%1);s.position.set(9+Math.cos(i*2)*u*1.6,.2+u*2,3.6+Math.sin(i*3)*u*1.6);s.visible=true});
      if(me)placePerson(me,cx+6+Math.sin(T*.4)*.3,Math.abs(Math.sin(T*1.1))*.6,6,PI*.95)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
  try{PLACE_N.moon_explore='월면 탐사';PLACE_N.moon_base='달 기지 건설'}catch(e){}
})();
