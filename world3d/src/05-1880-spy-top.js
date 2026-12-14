/* ===== 🕶️ 정보요원 5단계(정보기관 국장) 전용 장면 2개 =====
 * spy_globe_ops    세계 정보 연합 합동 작전 본부 — 방 한가운데 떠 있는 거대한 홀로그램 지구, 궤도를 도는 위성과 감시 빛줄기,
 *                  대륙을 잇는 붉은 추적 경로, 반원형 계단석의 각국 분석관, 위성 영상 벽 8면, '작전 개시' 카운트다운
 * spy_rooftop_op   세계 정상회의 테러 저지 작전 — 보름달 아래 초고층 옥상, 탐조등을 비추며 떠 있는 스텔스 헬기,
 *                  되찾은 빛나는 가방, 레이저 조준선, 발아래 반짝이는 대도시와 하늘을 훑는 탐조등
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const W=fn=>{try{fn()}catch(e){console.warn('spy-top scene',e)}};
  const DS=(geo,c,em)=>new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide}));
  const AGENT=(f)=>GKOUT(0x14141a,0x0a0a0e,{jacket:0x0a0a0e,tie:f?null:0x0a0a0e,skirt:!!f,shoe:0x050505});
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*5,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*5,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  /* 위도·경도 → 구 위 좌표 */
  const LL=(lat,lon,r)=>{const a=lat*PI/180,b=lon*PI/180;return new THREE.Vector3(Math.cos(a)*Math.sin(b)*r,Math.sin(a)*r,Math.cos(a)*Math.cos(b)*r)};

  /* ===================== 🌍 세계 정보 연합 합동 작전 본부 ===================== */
  W(()=>{const k=init(GK('spy_globe_ops',44,36,18,0x0a0c12,0x05070c,0x14181e,'tile',{pos:[13,8.6,16.4],look:[0,5,-3]},{hemi:.45,sun:.1},0x020306,{x:2.6,y:1,z:3.2,yaw:-2.6}));const{B,M,zb}=k;
    B(44,.3,36,0x05070c,0,18,0,{ns:true});
    const GY=7,GR=4.2,earth=new THREE.Group();earth.position.set(0,GY,-3);k.root.add(earth);
    /* 지구: 어두운 구 + 격자 + 대륙 점 */
    earth.add(new THREE.Mesh(new THREE.SphereGeometry(GR*.98,32,22),new THREE.MeshBasicMaterial({color:0x04162a})));
    earth.add(new THREE.Mesh(new THREE.SphereGeometry(GR,24,16),new THREE.MeshBasicMaterial({color:0x2a8ad8,wireframe:true,transparent:true,opacity:.25})));
    const lands=[[30,60,-130,-60],[-55,10,-80,-35],[35,70,-10,40],[-35,35,-15,50],[10,70,40,140],[-40,-12,112,154],[60,80,-60,-20]];
    const dots=[];lands.forEach(([a1,a2,b1,b2])=>{for(let la=a1;la<=a2;la+=3.2)for(let lo=b1;lo<=b2;lo+=3.2)if(Math.sin(la*.31+lo*.17)>-.55)dots.push(LL(la,lo,GR*1.01))});
    const dm=new THREE.InstancedMesh(new THREE.BoxGeometry(.07,.07,.07),new THREE.MeshBasicMaterial({color:0x6ad8ff}),dots.length);const d=new THREE.Object3D();dots.forEach((p,i)=>{d.position.copy(p);d.updateMatrix();dm.setMatrixAt(i,d.matrix)});earth.add(dm);
    /* 도시 거점 + 붉은 추적 경로 (움직이는 표적) */
    const cities=[[37.5,127],[51.5,0],[40.7,-74],[35.7,139.7],[-33.9,151],[25.2,55.3],[1.3,103.8],[55.7,37.6],[-23.5,-46.6],[30,31]];
    cities.forEach(([la,lo])=>{const p=LL(la,lo,GR*1.03);const m=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:0xffd23f}));m.position.copy(p);earth.add(m)});
    const routes=[[0,5],[5,1],[1,2],[6,0],[7,5],[9,8],[3,4]].map(([a,b])=>{const p1=LL(...cities[a],GR*1.03),p2=LL(...cities[b],GR*1.03),mid=p1.clone().add(p2).multiplyScalar(.5).normalize().multiplyScalar(GR*1.45);
      const curve=new THREE.QuadraticBezierCurve3(p1,mid,p2);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),new THREE.LineBasicMaterial({color:0xff3a4a,transparent:true,opacity:.7}));earth.add(line);
      const dot=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:0xff2a3a}));earth.add(dot);return{curve,dot}});
    /* 위성 3기 + 감시 빛줄기 */
    const sats=[];for(let i=0;i<3;i++){const g=new THREE.Group();k.root.add(g);const SB=Bx(g);SB(.3,.3,.5,0xd8d8e0,0,0,0);SB(1.4,.03,.4,0x2a4aa8,0,0,0);
      const beam=new THREE.Mesh(new THREE.ConeGeometry(.6,1,16,1,true),new THREE.MeshBasicMaterial({color:0x6ad0ff,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}));k.root.add(beam);sats.push({g,beam,r:GR+1.6+i*.5,tilt:.4+i*.5,ph:i*2.1})}
    /* 아래 원형 받침 + 빛 고리 */
    k.M(new THREE.CylinderGeometry(3,3.4,1,40),0x14181e,0,.5,-3);const ring=k.M(new THREE.TorusGeometry(3.2,.06,6,64),0x4ad8ff,0,1.02,-3,0x2a8aaa);ring.rotation.x=PI/2;
    const ring2=k.M(new THREE.TorusGeometry(GR+.9,.03,6,80),0x4ad8ff,0,GY,-3,0x2a8aaa);
    /* 위성 영상 벽 8면 (도시 지도 + 훑는 선 + 표적 상자) */
    const st={t:0};const feeds=[];for(let i=0;i<8;i++){const col=i%4,row=Math.floor(i/4),x=-13.5+col*9,y=5.6+row*5;B(8.6,4.6,.2,0x020306,x,y,zb+.15,{ns:true});
      canvasPlane(8.4,4.4,240,126,(c,w,h)=>{c.fillStyle='#021208';c.fillRect(0,0,w,h);c.strokeStyle='rgba(74,255,138,.35)';c.lineWidth=1;for(let j=0;j<12;j++){c.beginPath();c.moveTo(0,(j*23+i*7)%h);c.lineTo(w,(j*31+i*11)%h);c.stroke();c.beginPath();c.moveTo((j*29+i*13)%w,0);c.lineTo((j*17+i*5)%w,h);c.stroke()}
        const sy=(st.t*40+i*20)%h;c.fillStyle='rgba(74,255,138,.25)';c.fillRect(0,sy,w,4);const tx=60+((i*47+Math.floor(st.t*.5)*31)%120),ty=30+((i*29+Math.floor(st.t*.5)*17)%60);
        c.strokeStyle=Math.floor(st.t*3)%2?'#ff3a4a':'#ffd23f';c.lineWidth=2;c.strokeRect(tx,ty,30,22);c.fillStyle='#4aff8a';c.font="10px monospace";c.fillText(['SEOUL','LONDON','NEW YORK','TOKYO','DUBAI','SINGAPORE','CAIRO','SAO PAULO'][i]+' · SAT-'+(i+1),6,12);c.fillText('TRACK '+(tx*13+ty).toString(16).toUpperCase(),6,h-6)},k.root,x,y,zb+.27);feeds.push(CPS[CPS.length-1])}
    canvasPlane(12,1.2,600,60,(c,w,h)=>{c.fillStyle='#020306';c.fillRect(0,0,w,h);c.fillStyle='#ff3a4a';c.font="bold 44px 'Malgun Gothic',monospace";c.textAlign='center';c.textBaseline='middle';const s=Math.max(0,192-Math.floor(st.t));c.fillText('작전 개시  00:0'+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),w/2,h/2)},k.root,0,15.6,zb+.3);const cdIt=CPS[CPS.length-1];
    k.sign('세계 정보 연합 · 합동 작전 본부',0,17,zb+.3,14,.9,'#6ad0ff','#020306',44);
    /* 반원형 계단석의 각국 분석관 (모니터 불빛) */
    const ppl=[];const mons=[];for(let r=0;r<3;r++){const R=11+r*2.6,y=r*.7;const A0=-1.1,AL=2.2;
      const top=DS(new THREE.RingGeometry(R-1.2,R+1.2,48,1,-PI/2+A0,AL),0x10141c);top.rotation.x=-PI/2;top.position.set(0,y+.01,-3);k.root.add(top);
      if(r){const ri=DS(new THREE.CylinderGeometry(R-1.2,R-1.2,.7,48,1,true,A0,AL),0x0a0c12);ri.position.set(0,y-.35,-3);k.root.add(ri)}
      const n=12+r*3;for(let i=0;i<n;i++){const a=A0+AL*(i+.5)/n;if(r===0&&a>.2&&a<.5)continue;const x=Math.sin(a)*R,z=-3+Math.cos(a)*R;ppl.push({x,y,z,yaw:a+PI,top:[0x14141a,0x2a3a5a,0x3a3a42,0xf4f4f6][(i+r)%4],bottom:0x0a0a10,ph:i});
        const mx=Math.sin(a)*(R-.7),mz=-3+Math.cos(a)*(R-.7);const m=G(k,.6,.36,.04,[0x4ad8ff,0x4aff8a,0xff3a4a][(i+r)%3],mx,y+1.15,mz);m.rotation.y=a;mons.push(m)}}
    PEOPLE(k,ppl,{anim:'still'});
    /* 주인공 옆 참모 */
    k.npc(4.2,2.4,-2.4,'readst',false,40,AGENT(true));k.npc(1.2,4.4,-2.8,'idle',true,52,AGENT());
    k.lamp(0,GY,-3,0x4ad8ff,1.4,16);k.lamp(0,14,6,0x6a8aff,.5,40);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);feeds.forEach(f=>f.run&&f.run());if(st.l%4===0)cdIt.run&&cdIt.run()}
      earth.rotation.y=T*.12;routes.forEach((r,i)=>{const q=(T*.18+i*.23)%1;r.dot.position.copy(r.curve.getPoint(q));r.dot.scale.setScalar(1+.4*Math.sin(T*8))});
      sats.forEach(s=>{const a=T*.35+s.ph;const p=new THREE.Vector3(Math.cos(a)*s.r,Math.sin(a)*Math.sin(s.tilt)*s.r*.5,Math.sin(a)*s.r*Math.cos(s.tilt*.3));s.g.position.set(p.x,GY+p.y,-3+p.z);s.g.lookAt(0,GY,-3);
        const mid=new THREE.Vector3(p.x*.8,GY+p.y*.8,-3+p.z*.8);s.beam.position.copy(mid);s.beam.scale.set(1,p.length()*.4,1);s.beam.lookAt(0,GY,-3);s.beam.rotateX(-PI/2)});
      ring.rotation.z=T*.5;ring2.rotation.x=PI/2+Math.sin(T*.3)*.2;ring2.rotation.y=T*.2;mons.forEach((m,i)=>m.visible=Math.sin(T*2+i*1.9)>-.9)});GFIN(k)});

  /* ===================== 🚁 세계 정상회의 테러 저지 작전 ===================== */
  W(()=>{const k=init(GK('spy_rooftop_op',36,30,30,0x2a2a32,0x05060e,0x1a1a22,'concrete',{pos:[10,4.4,11],look:[-1,4.6,-6]},{hemi:.4,sun:.12},0x02030a,{x:-.4,y:0,z:1.2,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#02030c','#0a1230','#1a2a5a','#3a3a6a']);
    /* 옥상 · 헬기장 원 · 난간 · 환기구 */
    const pad=k.M(new THREE.CircleGeometry(5,40),0x3a3a44,1,.02,-4);pad.rotation.x=-PI/2;const pr=k.M(new THREE.TorusGeometry(4.6,.08,6,48),0xffd23f,1,.05,-4,0x8a6a10);pr.rotation.x=PI/2;
    k.sign('H',1,.06,-4,2.4,2.4,'#ffd23f','#3a3a44',200).rotation.x=-PI/2;
    for(const [x,z] of[[-8,5],[8,6]]){B(2,1.4,2,0x4a4a52,x,.7,z);G(k,1.6,.04,1.6,0x2a2a32,x,1.42,z)}
    const pl=[];for(let i=0;i<20;i++){const a=i/20*PI*2;pl.push(G(k,.16,.12,.16,0xff2a2a,1+Math.cos(a)*5.2,.08,-4+Math.sin(a)*5.2))}
    /* 발아래 대도시 (불 켜진 빌딩 수백 개) */
    const lights=[];for(let i=0;i<120;i++){const a=i/120*PI*2*3,r=22+(i%9)*4,x=Math.cos(a)*r,z=Math.sin(a)*r-10;if(z>8)continue;const h=10+(i*13)%24;B(3,h,3,0x0a0c18,x,-h/2-2,z,{ns:true});
      for(let j=0;j<3;j++)lights.push(G(k,.5,.3,.05,[0xffd88a,0x8ad8ff,0xffb4d8][(i+j)%3],x,-3-j*3,z+1.52))}
    /* 보름달 + 구름 + 하늘을 훑는 탐조등 */
    const moon=k.M(new THREE.SphereGeometry(3.2,24,16),0xfff4d8,-14,22,-44,0xfff0c0);
    const clouds=[];for(let i=0;i<6;i++){const c=k.M(new THREE.SphereGeometry(3,10,8),0x2a2a48,-30+i*12,18+(i%3)*2,-40,0x0a0a1a,.6);c.scale.set(2.4,.5,1);clouds.push(c)}
    const sl=[];for(const x of[-24,20,34]){const b=GBEAM(k,x,10,-30,0xc8d8ff,40,3);b.material.opacity=.08;sl.push(b)}
    /* 스텔스 헬기 (떠 있음 · 프로펠러 · 탐조등) */
    const heli=new THREE.Group();heli.position.set(-4,8.6,-9);heli.rotation.y=.5;k.root.add(heli);const HB=Bx(heli);
    const body=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshLambertMaterial({color:0x1a1c22}));body.scale.set(2.6,1,1.2);heli.add(body);
    HB(4,.3,.3,0x14161c,3.4,.2,0);HB(.2,1,.8,0x14161c,5.3,.6,0);HB(1.6,.08,.5,0x14161c,-.2,-1.1,.7);HB(1.6,.08,.5,0x14161c,-.2,-1.1,-.7);
    const glass=new THREE.Mesh(new THREE.SphereGeometry(.7,12,8),new THREE.MeshBasicMaterial({color:0x4ad8ff,transparent:true,opacity:.6}));glass.position.set(-1.8,.2,0);glass.scale.set(1,.7,1);heli.add(glass);
    const rot=new THREE.Group();rot.position.y=1.15;heli.add(rot);const RB=Bx(rot);RB(9,.06,.3,0x2a2a2a,0,0,0);RB(.3,.06,9,0x2a2a2a,0,0,0);
    const trot=new THREE.Group();trot.position.set(5.4,.6,.3);heli.add(trot);Bx(trot)(.06,1.6,.2,0x2a2a2a,0,0,0);
    const nav=G(k,.15,.15,.15,0xff2a2a,0,0,0);heli.add(nav);nav.position.set(5.4,1.2,0);
    const hb=new THREE.Mesh(new THREE.ConeGeometry(2.2,8.6,20,1,true),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}));hb.position.set(-3.2,4.3,-8);k.root.add(hb);
    const spot=k.M(new THREE.CircleGeometry(2.2,24),0xfff4d8,-3.2,.04,-8,0xfff0c0,.35);spot.rotation.x=-PI/2;
    /* 요원 4명 (조준) + 되찾은 가방 (빛나는 핵심 장치) + 레이저 */
    const ag=[[-6,-1,-2.2],[-3,3.6,2.8],[3.6,2.4,-1],[5,-5.4,-.6]];const lasers=[];
    ag.forEach(([x,z,y],i)=>{k.npc(x,z,y,'aim',i!==2,34+i*4,AGENT(i===2));const l=G(k,.02,.02,9,0xff2a2a,x+Math.sin(y)*4.8,1.4,z+Math.cos(y)*4.8);l.rotation.y=y;lasers.push(l)});
    B(.9,.12,.6,0x2a2a2a,1.6,.06,.4);const lid=B(.9,.6,.04,0x2a2a2a,1.6,.4,.12,{ns:true});lid.rotation.x=-.3;const core=k.M(new THREE.OctahedronGeometry(.18),0x4ad8ff,1.6,.32,.4,0x4ad8ff);
    const cl=k.lamp(1.6,.8,.4,0x4ad8ff,1.2,4);
    /* 작전 자막 */
    const caps=['작전명 「새벽별」 · 세계 정상회의 테러 저지','폭발 장치 회수 완료 · 피해 0','세계 정상 12명 전원 안전 확보','작전 성공!'].map(t=>{const s=t[0]==='국'?balloon(t,k.root,-3,2,3.6,{s:1.6,tail:-1,who:k.o}):k.sign(t,0,12.6,-14.4,14,1,'#6ad0ff','#02030a',40);s.visible=false;return s});
    k.lamp(-4,7,-9,0xfff4d8,1.2,14);k.lamp(0,10,6,0x8aa8ff,.4,40);
    k.ticks.push(T=>{const c=Math.floor(T/3)%caps.length;caps.forEach((s,i)=>s.visible=i===c);
      rot.rotation.y=T*18;trot.rotation.x=T*24;heli.position.y=8.6+Math.sin(T*1.1)*.25;heli.rotation.z=Math.sin(T*.7)*.04;nav.visible=Math.floor(T*2)%2===0;
      hb.rotation.z=Math.sin(T*.6)*.12;spot.position.x=-3.2-Math.sin(T*.6)*1;sl.forEach((b,i)=>b.rotation.z=Math.sin(T*.4+i*2)*.6);
      core.rotation.y=T*2;core.position.y=.34+Math.sin(T*3)*.04;cl.intensity=1+.4*Math.sin(T*5);lasers.forEach((l,i)=>l.visible=Math.sin(T*3+i)>-.3);
      pl.forEach((p,i)=>p.visible=Math.floor(T*4+i)%5!==0);lights.forEach((l,i)=>l.visible=Math.sin(T*.3+i*2.7)>-.88);clouds.forEach((c,i)=>c.position.x=-30+i*12+Math.sin(T*.05+i)*4)});GFIN(k)});
})();
