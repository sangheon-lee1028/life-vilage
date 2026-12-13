/* ===== 🛰️ 선외 활동 장면 2곳: 우주정거장 바깥 — ① 블랙홀의 위협 ② 정체불명의 비행체(UFO)가 나타나 도와준다 ===== */
(function(){
  const SU=(c)=>({top:c,bottom:c,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
  function build(key,ufo){
    const {root,cx}=newRoot(),B=Bx(root);
    /* 칠흑의 하늘과 별 */
    const dome=new THREE.Mesh(new THREE.SphereGeometry(190,24,16),new THREE.MeshBasicMaterial({color:0x000002,side:THREE.BackSide,fog:false}));root.add(dome);
    for(let i=0;i<460;i++){const th=Math.random()*Math.PI*2,ph=Math.acos(Math.random()*1.8-.9),R=160;glow(.8+Math.random()*.9,.8+Math.random()*.9,.5,[0xffffff,0xfff4d8,0xcfe0ff][i%3],Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R,root)}
    /* 지구: 발아래의 푸른 행성 */
    const earth=meshIn(root,sphOf(26),0x2a6ac8,-8,-30,-34,false);for(const [x,y,z,s,c] of[[-14,-8,-9,9,0x3a9a5a],[6,-10,-9,7,0x3a9a5a],[-4,-4,-6,5,0x4aaa6a]]){const l=meshIn(root,sphOf(s),c,x,y,z-14,false);l.scale.set(1.6,.5,.4)}
    const cloud=new THREE.Mesh(sphOf(26.5),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.18,depthWrite:false}));cloud.position.copy(earth.position);root.add(cloud);
    const atmo=new THREE.Mesh(sphOf(28),new THREE.MeshBasicMaterial({color:0x6ab8ff,transparent:true,opacity:.14,side:THREE.BackSide,depthWrite:false}));atmo.position.copy(earth.position);root.add(atmo);
    /* 우주정거장 외벽: 작업 발판·트러스·태양광 패널·모듈 */
    B(9,.3,5,0xcfd2d8,0,-.15,0);for(let i=0;i<8;i++)B(1,.06,1,i%2?0xe8e8ec:0xaaaeb8,-3.5+i,.02,-1.8,{ns:true});
    const ext=issExterior(root,B);
    /* 로봇 팔 */
    /* 해치와 안전줄 */
    B(1.6,2.2,.3,0xaaaeb8,-3.6,1.2,-2.5);B(1.2,1.8,.1,0x6a6e78,-3.6,1.2,-2.32,{ns:true});
    for(let i=0;i<10;i++)B(.08,.08,.4,0xff8a2a,-3.2+i*.34,.5+Math.sin(i*.4)*.12,-1.2+i*.12,{ns:true});
    /* 블랙홀 */
    const hole=new THREE.Group();hole.position.set(ufo?-15:-11,ufo?8.5:8.5,ufo?-24:-23);root.add(hole);
    const hs=ufo?.85:1;
    const core=new THREE.Mesh(sphOf(3*hs),new THREE.MeshBasicMaterial({color:0x000000,fog:false}));hole.add(core);
    const disk1=new THREE.Mesh(new THREE.TorusGeometry(5.6*hs,.7*hs,8,48),new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:.9,fog:false}));disk1.scale.set(1,1,.08);disk1.rotation.x=1.2;hole.add(disk1);
    const disk2=new THREE.Mesh(new THREE.TorusGeometry(7.4*hs,.9*hs,8,48),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.55,fog:false}));disk2.scale.set(1,1,.08);disk2.rotation.x=1.2;hole.add(disk2);
    const ph=new THREE.Mesh(new THREE.TorusGeometry(3.6*hs,.12*hs,8,48),new THREE.MeshBasicMaterial({color:0xffe8a0,fog:false}));hole.add(ph);
    const halo=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry((9+i*3)*hs,.1,6,48),new THREE.MeshBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.2,fog:false}));hole.add(m);return m});
    const deb=[];for(let i=0;i<36;i++)deb.push(box(.3+(i%3)*.2,.2,.3,[0x8a8a92,0xaaaeb8,0x6a6a72][i%3],0,0,0,root,{ns:true}));
    const hl=new THREE.PointLight(0xff8a3a,ufo?.5:1.4,60);hl.position.copy(hole.position);root.add(hl);
    /* UFO */
    let ufoG=null,beam=null,rim=[],spark=[];
    if(ufo){ufoG=new THREE.Group();ufoG.position.set(3.4,6.6,-3);root.add(ufoG);
      const disc=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.5,32),new THREE.MeshLambertMaterial({color:0xc8ced8}));ufoG.add(disc);
      const top=new THREE.Mesh(new THREE.CylinderGeometry(2,3.4,.6,32),new THREE.MeshLambertMaterial({color:0xdde3ec}));top.position.y=.5;ufoG.add(top);
      const dm=new THREE.Mesh(sphOf(1.5),new THREE.MeshLambertMaterial({color:0x8affff,transparent:true,opacity:.6}));dm.scale.set(1,.7,1);dm.position.y=1.1;ufoG.add(dm);
      const bt=new THREE.Mesh(new THREE.CylinderGeometry(1.4,2,.4,24),new THREE.MeshLambertMaterial({color:0xa8aeb8}));bt.position.y=-.45;ufoG.add(bt);
      for(let i=0;i<10;i++){const a=i/10*Math.PI*2;rim.push(glow(.4,.4,.4,[0x6affc8,0xffffff,0x6ac8ff][i%3],Math.cos(a)*3.2,0,Math.sin(a)*3.2,ufoG))}
      glow(1.4,.3,1.4,0xaaffee,0,-.8,0,ufoG);
      beam=new THREE.Mesh(new THREE.ConeGeometry(2.8,9,28,1,true),new THREE.MeshBasicMaterial({color:0x9affd8,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false,fog:false}));beam.rotation.z=Math.PI;beam.position.set(0,-5.2,0);ufoG.add(beam);
      for(let i=0;i<30;i++)spark.push(glow(.1,.1,.1,0xcfffee,rand(-1.6,1.6),rand(-9,-1),rand(-1.6,1.6),ufoG));
      const bl=new THREE.PointLight(0x9affd8,1.3,30);bl.position.set(0,-3,0);ufoG.add(bl)}
    const L=new THREE.PointLight(0xfff4e0,1.2,30);L.position.set(6,8,10);root.add(L);
    const o=regScene(key,{root,cx,spots:{stand:{x:0,y:.2,z:.8,yaw:Math.PI},sit:{x:0,y:.2,z:.8,yaw:Math.PI}},cam:{pos:[5.4,3.6,11],look:[-1,4.8,-8]},env:{hemi:.5,sun:.4},bg:0x000003,big:true});
    const cols=[0xf4f4f6,0xff8a3a,0x4a8ad8];
    const mates=[[3.4,.3,.4],[-1.8,1.4,-2.8]].map(([x,y,z],i)=>{addNpc(o,x,z,Math.PI,{pose:ufo?'wave':'idle',y:y,age:36+i*4,male:i!==1,outfit:SU(cols[i])});return o.npcs[o.npcs.length-1].p});
    o.tick=T=>{
      ext(T);hole.rotation.y=T*.2;disk1.rotation.z=T*.9;disk2.rotation.z=-T*.6;halo.forEach((m,i)=>{m.material.opacity=.12+Math.abs(Math.sin(T*1.2+i))*.16;m.scale.setScalar(1+Math.sin(T*1.5+i)*.04)});hl.intensity=(ufo?.5:1.4)+Math.sin(T*3)*.2;
      deb.forEach((b,i)=>{const ph=(T*(ufo?.05:.14)+i/deb.length)%1,r=(ufo?30:26)*(1-ph)+2,a=i*.9+ph*(ufo?3:7);b.position.set(hole.position.x+Math.cos(a)*r,hole.position.y+Math.sin(a)*r*.45,hole.position.z+Math.sin(a*.8)*r*.6);b.rotation.set(T+i,T*.7,0)});
      mates.forEach((p,i)=>{p.g.position.y=(i?1.4:.3)+Math.sin(T*.8+i*2)*.25;p.g.rotation.z=Math.sin(T*.5+i)*(ufo?.2:.6)});
      if(ufo){ufoG.position.y=6.6+Math.sin(T*.8)*.3;ufoG.rotation.y=T*.3;rim.forEach((m,i)=>setC(m,Math.sin(T*6-i*.7)>0?[0x6affc8,0xffffff,0x6ac8ff][i%3]:0x1a4a3a));beam.material.opacity=.16+Math.abs(Math.sin(T*2))*.1;spark.forEach((m,i)=>{m.position.y+=.04+(i%3)*.012;if(m.position.y>-1)m.position.y=-9})}
    };
    /* ===== UFO 구조 연출(약 10초): 블랙홀에 끌려감 → UFO 등장 → 빛줄기가 붙잡음 → 빛의 길로 정거장 해치까지 → 블랙홀 소멸, UFO 떠남 ===== */
    if(ufo){
      const base=o.tick,V3=THREE.Vector3;
      const clamp=(x)=>Math.max(0,Math.min(1,x)),ease=(x)=>{x=clamp(x);return x*x*(3-2*x)};
      const H0=new V3(-.4,.8,.7),A=new V3(-7.6,4.4,-8.4),A2=new V3(-7.6,5.5,-8.4),C=new V3(-6.4,8.2,-4.6),H1=new V3(-2.9,.3,.6);
      const FAR=new V3(16,14,-18),HOV=new V3(-3.4,9.2,-5.2),OUT=new V3(26,18,-36);
      const bez=(a,c,b,u)=>new V3((1-u)*(1-u)*a.x+2*(1-u)*u*c.x+u*u*b.x,(1-u)*(1-u)*a.y+2*(1-u)*u*c.y+u*u*b.y,(1-u)*(1-u)*a.z+2*(1-u)*u*c.z+u*u*b.z);
      hole.position.set(-15,8.5,-24);hole.scale.setScalar(1);beam.visible=false;spark.forEach(m=>m.visible=false);
      const aura=new THREE.Mesh(new THREE.SphereGeometry(1.5,16,12),new THREE.MeshBasicMaterial({color:0xaaffee,transparent:true,opacity:.3,depthWrite:false,fog:false}));aura.visible=false;root.add(aura);
      const bg=new THREE.CylinderGeometry(2.1,.9,1,22,1,true);bg.rotateX(Math.PI/2);bg.translate(0,0,.5);
      const bm=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0x9affd8,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,fog:false}));bm.visible=false;root.add(bm);
      const bm2=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false,fog:false}));bm2.visible=false;root.add(bm2);
      const trail=[];for(let i=0;i<34;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:i%3?0xcfffee:0xffffff,fog:false}));m.visible=false;root.add(m);trail.push(m)}
      const sp2=[];for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),new THREE.MeshBasicMaterial({color:0xe8fff6,fog:false}));m.visible=false;root.add(m);sp2.push(m)}
      const flash=new THREE.PointLight(0xaaffee,0,50);root.add(flash);
      const capT=['블랙홀이 끌어당긴다 …','어둠 속에서 빛이 나타났다','빛이 나를 붙잡았다','빛의 길을 따라 정거장으로','무사 귀환 · 그리고 사라진 빛'];
      const caps=capT.map(t=>{const m=canvasPlane(6.4,.8,640,80,(c,w,h)=>{c.fillStyle='rgba(8,14,30,.82)';c.fillRect(0,0,w,h);c.strokeStyle='#8affd8';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#e8fff6';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+2)},root,2.4,9.8,-1);m.visible=false;return m});
      let t0=-99,last=-99;const Z=new V3(0,0,1),q=new THREE.Quaternion(),tmp=new V3();
      o.tick=(T,pose,me)=>{
        base(T);if(T-last>.4)t0=T;last=T;const t=T-t0;
        /* 블랙홀: 처음엔 크게, 구조 뒤엔 접히듯 사라진다 */
        const hs2=t<4.6?1+Math.sin(t*3)*.03:Math.max(.0001,1-ease((t-4.6)/3.2));hole.scale.setScalar(hs2);hole.visible=hs2>.02;hl.intensity=1.5*hs2;
        /* 주인공 위치 */
        let P=new V3();let tumble=0;
        if(t<2.7){const u=Math.pow(t/2.7,1.7);P.copy(H0).lerp(A,u);tumble=u*2.4}
        else if(t<4.4){const u=ease((t-2.7)/1.7);P.copy(A).lerp(A2,u);tumble=2.4*(1-u)}
        else if(t<8){const u=ease((t-4.4)/3.6);P.copy(bez(A2,C,H1,u));tumble=Math.sin(u*Math.PI*2)*.4}
        else{P.copy(H1)}
        if(me&&me.g){placePerson(me,cx+P.x,P.y,P.z,Math.PI*.9);me.g.rotation.z=Math.sin(t*2.2)*.5*tumble;me.g.rotation.x=tumble*.5}
        /* UFO: 번쩍이며 등장 → 위에 머무름 → 떠남 */
        const ap=ease((t-2)/2.2),dep=ease((t-8.4)/1.5);
        const U=new V3();if(t<8.4)U.copy(FAR).lerp(HOV,ap);else U.copy(HOV).lerp(OUT,dep);
        U.y+=Math.sin(T*.9)*.25;ufoG.position.copy(U);ufoG.scale.setScalar(Math.max(.001,(t<8.4?ease((t-2)/.7):1-dep*.95)));ufoG.visible=t>2&&t<10;
        flash.position.copy(U);flash.intensity=(t>2&&t<2.7?6*(1-(t-2)/.7):0)+(t>9.2&&t<9.8?5*(1-(t-9.2)/.6):0);
        /* 빛줄기: UFO → 주인공 */
        const bOn=t>2.7&&t<8.6;bm.visible=bm2.visible=bOn;
        if(bOn){tmp.set(P.x,P.y+.6,P.z).sub(U);const len=tmp.length();q.setFromUnitVectors(Z,tmp.clone().normalize());[bm,bm2].forEach(b=>{b.position.copy(U);b.quaternion.copy(q);b.scale.set(1,1,len)});bm.material.opacity=.14+Math.abs(Math.sin(T*3))*.12+ease((t-2.7)/.8)*.14;bm2.material.opacity=.08+Math.abs(Math.sin(T*5))*.06;bm2.scale.x=bm2.scale.y=1.35}
        aura.visible=t>3&&t<8.4;if(aura.visible){aura.position.set(P.x,P.y+.7,P.z);aura.scale.setScalar(1+Math.sin(T*6)*.1);aura.material.opacity=.16+ease((t-3)/.8)*.22}
        /* 빛의 길: 주인공이 지나온 자리를 따라 반짝이는 입자 */
        trail.forEach((m,i)=>{const u=ease((t-4.4)/3.6)-i*.022,on=t>4.4&&t<9&&u>0;m.visible=on;if(on){const p=bez(A2,C,H1,Math.min(1,u));m.position.set(p.x+Math.sin(i*2+T*4)*.3,p.y+Math.cos(i*3+T*3)*.3,p.z+Math.sin(i)*.2);m.scale.setScalar(1.2-i*.03)}});
        sp2.forEach((m,i)=>{m.visible=bOn;if(bOn){const s=((T*.9+i/46)%1),a=i*.9+s*9,r=.6+(1-s)*.9;tmp.set(P.x,P.y+.6,P.z);m.position.set(U.x+(tmp.x-U.x)*s+Math.cos(a)*r,U.y+(tmp.y-U.y)*s+Math.sin(a)*r,U.z+(tmp.z-U.z)*s+Math.sin(a*.7)*r*.5)}});
        /* 자막 */
        const ci=t<2.2?0:t<4.4?1:t<4.7?2:t<8.2?3:4;const cj=t<2.2?0:t<3.2?1:t<4.7?2:t<8.2?3:4;caps.forEach((c,i)=>c.visible=i===cj&&t<10)
      };
    }
    return o;
  }
  build('space_walk',false);
  build('space_ufo',true);
})();
