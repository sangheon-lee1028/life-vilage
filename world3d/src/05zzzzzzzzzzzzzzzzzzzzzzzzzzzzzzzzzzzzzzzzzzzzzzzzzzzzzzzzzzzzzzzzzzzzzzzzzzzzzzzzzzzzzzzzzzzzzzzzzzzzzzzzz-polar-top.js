/* ===== 🧊 극지 연구원 3단계·5단계 전용 =====
 * polar_penguins (3) 황제펭귄 대군락 조사 — 노을빛 빙원에 펭귄 수백 마리, 아장아장 걷는 새끼들, 빙벽이 무너져 바다로 떨어지는 순간, 떠다니는 빙산, 관측 드론
 * polar_meteor   (5) 남극 빙원 거대 운석 발굴 — 밤하늘 은하수와 오로라 아래 얼음 구덩이, 푸른 혈관처럼 빛나는 운석, 투광등, 착륙하는 헬기, 세계 언론
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('polar-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*5,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*5,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const PARKA=(i)=>GKOUT([0xe8401a,0xf4c020,0x2a6ae8][i%3],0x2a2a38,{jacket:[0xe8401a,0xf4c020,0x2a6ae8][i%3],cap:0x2a2a38,shoe:0x3a2a1a});
  /* 오로라 띠 (흔들리는 투명 커튼) */
  const AURORA=(k,y,z,w)=>{const ribs=[];for(let i=0;i<3;i++){const cv=document.createElement('canvas');cv.width=256;cv.height=128;const c=cv.getContext('2d');const g=c.createLinearGradient(0,0,0,128);
      g.addColorStop(0,'rgba(180,90,255,0)');g.addColorStop(.35,['rgba(90,255,160,.8)','rgba(120,220,255,.7)','rgba(200,120,255,.7)'][i]);g.addColorStop(1,'rgba(40,255,140,0)');c.fillStyle=g;c.fillRect(0,0,256,128);
      const geo=new THREE.PlaneGeometry(w,14,40,1);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(0,y+i*2,z-i*6);k.root.add(m);ribs.push({m,base:geo.attributes.position.array.slice(),i})}
    return T=>ribs.forEach(r=>{const p=r.m.geometry.attributes.position;for(let j=0;j<p.count;j++){const x=r.base[j*3];p.array[j*3+2]=r.base[j*3+2]+Math.sin(x*.08+T*.6+r.i)*4;p.array[j*3+1]=r.base[j*3+1]+Math.sin(x*.05+T*.4)*1.2}p.needsUpdate=true})};

  /* ===================== 🐧 황제펭귄 대군락 조사 (3) ===================== */
  W(()=>{const k=init(GK('polar_penguins',60,46,24,0xeef4fa,0x8ab8e8,0xc8dcf0,'concrete',{pos:[11,4.6,14],look:[-3,2.4,-6]},{hemi:1,sun:.8},0x8ab8e8,{x:3,y:0,z:5,yaw:-2.6}));const{B,M}=k;
    OPEN(k,['#3a5aa8','#c88ab8','#ffb48a','#ffe0b8']);
    const sun=k.M(new THREE.SphereGeometry(3,20,14),0xffd09a,-24,6,-70,0xffa06a);
    /* 바다 · 떠다니는 빙산 · 거대한 빙벽 */
    const sea=k.M(new THREE.PlaneGeometry(300,80),0x2a5a8a,0,-.1,-60,0x0a1a3a);sea.rotation.x=-PI/2;
    const bergs=[];for(let i=0;i<6;i++){const b=k.M(new THREE.ConeGeometry(2+i%3,3+(i%2)*2,5),0xe8f4ff,-40+i*16,1,-34-(i%3)*8,0x4a6a8a);bergs.push(b)}
    const WZ=-20;for(let i=0;i<10;i++){const h=9+(i*7)%5;B(6,h,5,[0xdcecfa,0xc8e0f4,0xe8f4ff][i%3],-28+i*6,h/2,WZ+(i%2)*.8)}
    const chunk=B(4,6,3,0xb8d8f0,6,6,WZ+3);const splash=[];for(let i=0;i<16;i++)splash.push({m:SPH(k,.4,0xf4fcff,6,0,WZ+6,0x4a6a8a,.8),a:i/16*PI*2});
    /* 황제펭귄 수백 마리 (인스턴스: 몸 · 배 · 머리 · 노란 뺨 · 부리) */
    const pens=[];for(let i=0;i<320;i++){const r=Math.sqrt(i)*1.05,a=i*2.4;const x=-6+Math.cos(a)*r*1.4,z=-8+Math.sin(a)*r*.7;if(z>-1.4&&Math.abs(x-3)<3)continue;pens.push({x,z,s:.8+(i%5)*.06,ry:a,ph:i*.37,kid:i%9===0})}
    const mk=(geo,c)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:c}),pens.length);m.frustumCulled=false;k.root.add(m);return m};
    const body=mk(new THREE.SphereGeometry(.34,10,8),0x1a1c24),belly=mk(new THREE.SphereGeometry(.3,10,8),0xf4f4ee),head=mk(new THREE.SphereGeometry(.2,8,6),0x14161c),cheek=mk(new THREE.BoxGeometry(.1,.12,.06),0xffb42a),beak=mk(new THREE.BoxGeometry(.05,.05,.16),0xe8802a);
    const d=new THREE.Object3D();const put=(m,i,p,lx,ly,lz,sx,sy,sz,bob,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);d.position.set(p.x+lx*c+lz*s,ly*p.s+bob,p.z-lx*s+lz*c);d.rotation.set(0,ry,0);d.scale.set(sx*p.s,sy*p.s,sz*p.s);d.updateMatrix();m.setMatrixAt(i,d.matrix)};
    const kidC=new THREE.Color(0xb8b8c0);pens.forEach((p,i)=>{if(p.kid)body.setColorAt(i,kidC)});
    const upd=T=>{pens.forEach((p,i)=>{const w=p.kid?Math.abs(Math.sin(T*5+p.ph))*.05:0,ry=p.ry+Math.sin(T*.5+p.ph)*.3;const sc=p.kid?.6:1;
      put(body,i,p,0,.5*sc,0,sc,1.7*sc,sc,w,ry);put(belly,i,p,0,.5*sc,.08,sc*.9,1.6*sc,sc*.7,w,ry);put(head,i,p,0,1.18*sc,.02,sc,sc,sc,w,ry);put(cheek,i,p,.14*sc,1.1*sc,.06,p.kid?0:1,1,1,w,ry);put(beak,i,p,0,1.16*sc,.2*sc,sc,sc,sc,w,ry)});
      for(const m of[body,belly,head,cheek,beak])m.instanceMatrix.needsUpdate=true};upd(0);
    /* 관측 드론 · 연구진 · 썰매 · 깃발 */
    const drone=new THREE.Group();k.root.add(drone);const DB=Bx(drone);DB(.6,.16,.6,0x2a2a32,0,0,0);const props=[];for(const [x,z] of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]]){const p=new THREE.Mesh(new THREE.BoxGeometry(.5,.02,.06),new THREE.MeshBasicMaterial({color:0x6a6a72}));p.position.set(x,.1,z);drone.add(p);props.push(p)}const dl=G(k,.08,.08,.08,0xff3a3a,0,0,0);drone.add(dl);dl.position.set(0,-.1,.3);
    k.npc(6,4.4,-2.4,'readst',false,30,PARKA(1));k.npc(-.6,6,-2.8,'idle',true,44,PARKA(2));
    const sled=new THREE.Group();sled.position.set(8,0,7);sled.rotation.y=-.6;k.root.add(sled);const SB=Bx(sled);SB(2.4,.12,1,0xc8a060,0,.3,0);SB(2.6,.06,.08,0x6a6a72,0,.12,.45);SB(2.6,.06,.08,0x6a6a72,0,.12,-.45);SB(.8,.5,.7,0xe8401a,-.5,.6,0);SB(.6,.4,.6,0x2a6ae8,.4,.56,0);
    k.flag(9.6,6.4,'#fff','#c83a3a',2.4);
    const cnt=k.sign('황제펭귄 개체 수 조사 · 12,480마리',-4,9.4,-14,11,.9,'#fff','#2a4a7a',38);
    k.ticks.push(T=>{upd(T);const q=(T*.1)%1;
      /* 빙벽 붕괴: 덩어리가 앞으로 기울며 떨어지고 물보라 */
      const f=Math.max(0,(q-.4)/.25);chunk.visible=f<1;chunk.position.set(6,6-f*f*7,WZ+3+f*3);chunk.rotation.x=f*1.2;
      splash.forEach(o=>{const e=(q-.62)/.25;o.m.visible=e>0&&e<1;o.m.position.set(6+Math.cos(o.a)*e*5,e*5-e*e*5+.2,WZ+6+Math.sin(o.a)*e*2);o.m.scale.setScalar(1+e*2);o.m.material.opacity=.8*(1-e)});
      bergs.forEach((b,i)=>{b.position.y=1+Math.sin(T*.6+i)*.15;b.rotation.y=T*.03*(i%2?1:-1)});
      const a=T*.25;drone.position.set(-4+Math.cos(a)*8,6+Math.sin(T*.7)*.6,-8+Math.sin(a)*4);drone.rotation.y=-a;props.forEach((p,i)=>p.rotation.y=T*40+i);dl.visible=Math.floor(T*3)%2===0});GFIN(k)});

  /* ===================== ☄️ 남극 빙원 거대 운석 발굴 (5) ===================== */
  W(()=>{const k=init(GK('polar_meteor',70,56,30,0xdce8f4,0x05081a,0xb8c8dc,'concrete',{pos:[14,7.6,17],look:[-2,3,-6]},{hemi:.55,sun:.2},0x02040e,{x:3.4,y:0,z:3.6,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#01020a','#06102a','#0e1e3a']);
    /* 은하수 · 별 · 오로라 */
    const stars=[];for(let i=0;i<220;i++){const a=(i*.618)%1*PI*2,b=.15+((i*.37)%1)*.8;const r=90;stars.push(G(k,.25,.25,.25,0xffffff,Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r*.6+6,-30-Math.abs(Math.sin(a))*r*.6))}
    const milky=[];for(let i=0;i<120;i++){const t=i/120;milky.push(G(k,.4,.4,.4,[0xd8c8ff,0xffffff,0xb8d8ff][i%3],-60+t*120,22+Math.sin(t*3)*6+((i*13)%7)-3,-70+((i*11)%9)))}
    const aur=AURORA(k,20,-50,140);
    /* 얼음 구덩이 (계단식 단) + 운석 */
    const C={x:-3,z:-8};for(let r=0;r<3;r++){const rim=k.M(new THREE.TorusGeometry(8-r*2.2,1.1-r*.2,10,48),[0xe8f0f8,0xc8dcf0,0xa8c4e0][r],C.x,.1+r*.05,C.z,0x1a2a3a);rim.rotation.x=PI/2;rim.scale.z=.45}
    const pit=k.M(new THREE.CircleGeometry(4.6,32),0x7a9ab8,C.x,.04,C.z,0x0a3a5a);pit.rotation.x=-PI/2;
    const met=new THREE.Group();met.position.set(C.x,1.5,C.z);k.root.add(met);const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(2.6,1),new THREE.MeshLambertMaterial({color:0x2a2a34,emissive:0x0a0a14,flatShading:true}));rock.scale.set(1.3,.9,1);met.add(rock);
    const veins=[];for(let i=0;i<14;i++){const v=new THREE.Mesh(new THREE.BoxGeometry(.12,.1,1.6+(i%3)*.6),new THREE.MeshBasicMaterial({color:0x4ae8ff}));const a=i/14*PI*2,b=(i%4-1.5)*.4;v.position.set(Math.cos(a)*3.1*Math.cos(b),Math.sin(b)*2.2+.2,Math.sin(a)*2.5*Math.cos(b));v.lookAt(0,0,0);v.rotateX(PI/2*((i%2)));met.add(v);veins.push(v)}
    const mglow=new THREE.PointLight(0x4ae8ff,2,24);mglow.position.set(C.x,1,C.z);k.root.add(mglow);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,2.6,40,20,1,true),new THREE.MeshBasicMaterial({color:0x6ae8ff,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(C.x,18,C.z);k.root.add(beam);
    /* 투광등 탑 4개 · 발굴 장비 · 연구진 */
    const lights=[];[[-14,-16],[8,-18],[-14,2],[9,0]].forEach(([x,z])=>{B(.3,7,.3,0x6a6a72,x,3.5,z);B(2,.8,.4,0x3a3a42,x,7.2,z);const b=GBEAM(k,x,3.6,z,0xfff4d8,7.6,3);b.material.opacity=.1;lights.push(b)});
    const drill=new THREE.Group();drill.position.set(5,0,-12);k.root.add(drill);Bx(drill)(1.6,1,1.6,0xe8a020,0,.5,0);Bx(drill)(.3,5,.3,0xe8a020,0,3.5,0);const bit=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,3,8),new THREE.MeshLambertMaterial({color:0x8a8a92}));bit.position.y=1.5;drill.add(bit);
    for(let i=0;i<3;i++){const s=new THREE.Group();s.position.set(-16+i*4,0,6+i);s.rotation.y=.4;k.root.add(s);const SB=Bx(s);SB(3,1.2,1.8,[0xe8401a,0xf4c020,0x2a6ae8][i],0,1,0);SB(1.4,1,1.6,0x2a3a4a,-.6,2,0);SB(3.2,.4,.5,0x2a2a2a,0,.3,.9);SB(3.2,.4,.5,0x2a2a2a,0,.3,-.9)}
    const sci=[];for(let i=0;i<12;i++){const a=i/12*PI*1.3-.9;sci.push({x:C.x+Math.cos(a)*10.4,z:C.z+Math.sin(a)*8+1,yaw:Math.atan2(C.x-(C.x+Math.cos(a)*10.4),C.z-(C.z+Math.sin(a)*8+1)),top:[0xe8401a,0xf4c020,0x2a6ae8][i%3],bottom:0x2a2a38,cap:0x2a2a38,ph:i})}PEOPLE(k,sci,{anim:'cheer'});
    k.npc(.6,-2,-2.6,'readst',false,46,PARKA(2));k.npc(-7,-1.6,2.6,'film',true,36,PARKA(0));
    /* 착륙하는 헬기 · 세계 언론 위성 차량 · 자막 */
    const heli=new THREE.Group();k.root.add(heli);const HB=Bx(heli);HB(3.6,1.4,1.6,0xe8401a,0,0,0);HB(3,.3,.3,0xe8401a,3,.3,0);HB(2.4,.1,.2,0x3a3a3a,-.2,-1,.7);HB(2.4,.1,.2,0x3a3a3a,-.2,-1,-.7);const rot=new THREE.Group();rot.position.y=1;heli.add(rot);Bx(rot)(8,.05,.3,0x2a2a2a,0,0,0);Bx(rot)(.3,.05,8,0x2a2a2a,0,0,0);const hl=G(k,.3,.3,.3,0xff2a2a,0,0,0);heli.add(hl);hl.position.set(4.4,.5,0);
    const sat=new THREE.Group();sat.position.set(14,0,4);sat.rotation.y=-.8;k.root.add(sat);Bx(sat)(4,2,2,0xf4f4f6,0,1.2,0);const dish=new THREE.Mesh(new THREE.SphereGeometry(1,16,8,0,PI*2,0,PI/2.4),new THREE.MeshLambertMaterial({color:0xe8e8ec,side:THREE.DoubleSide}));dish.position.set(0,3,0);dish.rotation.x=-.8;sat.add(dish);
    k.sign('남극 빙원 · 세계 최대 운석 발굴 (무게 42톤 · 46억 년)',0,13,-24,20,1.2,'#6ae8ff','#02040e',48);
    k.ticks.push(T=>{aur(T);const pul=.5+.5*Math.sin(T*2.2);veins.forEach((v,i)=>{v.material.color.setHSL(.52,1,.45+.25*Math.max(0,Math.sin(T*2.2-i*.5)))});mglow.intensity=1.6+pul*1.6;beam.material.opacity=.08+pul*.08;met.rotation.y=Math.sin(T*.2)*.1;
      stars.forEach((s,i)=>s.visible=Math.sin(T*1.3+i*1.7)>-.85);bit.rotation.y=T*8;lights.forEach((b,i)=>b.rotation.z=Math.sin(T*.3+i)*.15);
      const q=(T*.08)%1,land=Math.min(1,q/.6);heli.position.set(-20+land*12,16-land*15.2+(land>=1?0:Math.sin(T*2)*.2),-20+land*6);rot.rotation.y=T*(land>=1&&q>.85?6:20);hl.visible=Math.floor(T*2)%2===0;dish.rotation.z=Math.sin(T*.4)*.3});GFIN(k)});
})();
