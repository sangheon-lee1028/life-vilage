/* ===== 🎨 디자이너 3단계(시니어) 전용 2개 =====
 * design_clay   콘셉트카 클레이 모델 작업실 — 실물 크기 점토 자동차, 표면에 흐르는 줄조명 반사, 깎아 내는 디자이너들, 벽 가득한 스케치, 테이프 라인 보드
 * design_vrui   VR 인터페이스 디자인 리뷰 — 어두운 방, 공중에 떠 있는 빛나는 화면 조각들을 손짓으로 옮기는 디자이너, 색상 팔레트 큐브, 헤드셋 쓴 팀원들
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('design-senior scene',e)}};
  const DES=(i,f)=>GKOUT([0x2a2a32,0xf4f4f0,0x3a4a6a,0x8a5a3a][i%4],[0x2a2a38,0x4a4a52][i%2],{jacket:i%2?null:[0x14141a,0x3a3a42][i%2],skirt:!!f});

  /* ===================== 🚗 콘셉트카 클레이 모델 작업실 ===================== */
  W(()=>{const k=init(GK('design_clay',30,24,9,0xd8d8dc,0xeef0f2,0xb8bcc4,'tile',{pos:[7.6,4.6,8],look:[-1,1.2,-2]},{hemi:.9,sun:.4},0xeef0f2,{x:2.6,y:0,z:1.2,yaw:-2.2}));const{B,M,zb}=k;
    B(30,.2,24,0xf4f4f6,0,9,0,{ns:true});
    /* 천장 줄조명 (차 표면 반사용) */
    const bars=[];for(let i=0;i<9;i++)bars.push(G(k,.3,.08,16,0xffffff,-8+i*2,8.8,-1));
    /* 점토 콘셉트카: 낮고 길게 · 매끈한 곡면 (구 조각을 늘려 붙임) · 왼쪽 절반은 은색 필름 */
    const car=new THREE.Group();car.position.set(-1.6,0,-1.6);k.root.add(car);const clay=new THREE.MeshLambertMaterial({color:0xb87a4a}),film=new THREE.MeshLambertMaterial({color:0xd8dce4,emissive:0x2a2e36});
    const body=new THREE.Mesh(new THREE.SphereGeometry(1,40,20),clay);body.scale.set(4.6,.75,1.9);body.position.y=.95;car.add(body);
    const cab=new THREE.Mesh(new THREE.SphereGeometry(1,32,16,0,PI*2,0,PI/2),clay);cab.scale.set(2.2,.85,1.5);cab.position.set(-.4,1.35,0);car.add(cab);
    const half=new THREE.Mesh(new THREE.SphereGeometry(1.005,40,20,PI,PI),film);half.scale.copy(body.scale);half.position.copy(body.position);car.add(half);
    for(const [x,z] of[[-2.8,1.5],[2.8,1.5],[-2.8,-1.5],[2.8,-1.5]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.4,24),new THREE.MeshLambertMaterial({color:0x2a2a2e}));w.rotation.x=PI/2;w.position.set(x,.62,z*1.02);car.add(w);const r=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.42,6),new THREE.MeshLambertMaterial({color:0xc8ccd4}));r.rotation.x=PI/2;r.position.copy(w.position);car.add(r)}
    const hl=[];for(const z of[-.9,.9]){const h=new THREE.Mesh(new THREE.BoxGeometry(.1,.08,.7),new THREE.MeshBasicMaterial({color:0xe8f4ff}));h.position.set(4.5,1.1,z);car.add(h);hl.push(h)}
    /* 차 표면을 흐르는 빛 반사 띠 */
    const refl=[];for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.12,.02,3.6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.position.y=1.68;car.add(r);refl.push({r,ph:i/4})}
    /* 깎는 디자이너들 + 점토 부스러기 */
    for(const [x,z,y] of[[-4,.6,.4],[1.4,1.4,PI*.9],[-3,-3.6,0]])k.npc(x,z,y,'paint',x<0,30,DES(Math.abs(x|0)));
    const chips=[];for(let i=0;i<16;i++)chips.push({m:B(.06,.03,.06,0xa86a3a,0,0,0,{ns:true}),ph:i/16,src:[[-4,.2],[1.4,.8],[-3,-3]][i%3]});
    /* 스케치 벽 · 테이프 라인 보드 · 작업대 */
    for(let i=0;i<10;i++)canvasPlane(1.6,1,160,100,(c,w,h)=>{c.fillStyle='#f8f8f4';c.fillRect(0,0,w,h);c.strokeStyle='#2a2a32';c.lineWidth=2;c.beginPath();c.moveTo(10,70);c.bezierCurveTo(40,40-(i%3)*6,100,30,150,60);c.lineTo(150,72);c.lineTo(10,72);c.stroke();
      c.beginPath();c.arc(40,74,10,0,PI*2);c.arc(120,74,10,0,PI*2);c.stroke();c.strokeStyle=['#d8283a','#2a6ae8','#f4a020'][i%3];c.beginPath();c.moveTo(20,60);c.lineTo(140,50);c.stroke()},k.root,-12+(i%5)*2,5.6-Math.floor(i/5)*1.3,zb+.05);
    canvasPlane(6,2.4,360,144,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.strokeStyle='#f4f4f0';c.lineWidth=3;c.beginPath();c.moveTo(20,110);c.bezierCurveTo(80,60,200,40,340,90);c.lineTo(340,110);c.stroke();c.strokeStyle='#d8283a';c.beginPath();c.moveTo(40,90);c.lineTo(320,80);c.stroke()},k.root,5,4.4,zb+.05);
    k.sign('콘셉트카 「EVO-7」 1:1 클레이 모델',5,6.4,zb+.05,6,.6,'#fff','#2a2a32',28);
    B(3,.1,1.2,0x8a8a92,7,1,-3);for(let i=0;i<5;i++)B(.06,.04,.4,[0xc8ccd4,0x8a6a3a][i%2],6+i*.4,1.08,-3,{ns:true});
    k.ticks.push(T=>{refl.forEach(o=>{const q=(T*.15+o.ph)%1;o.r.position.x=-4.4+q*8.8;o.r.material.opacity=.6*Math.sin(q*PI)});hl.forEach(h=>h.visible=Math.floor(T*.5)%2===0);
      chips.forEach(o=>{const q=(T*.8+o.ph)%1;o.m.position.set(o.src[0]+Math.cos(o.ph*30)*q*.6,1.2-q*1.2,o.src[1]+Math.sin(o.ph*30)*q*.6);o.m.visible=q<.95})});GFIN(k)});

  /* ===================== 🥽 VR 인터페이스 디자인 리뷰 ===================== */
  W(()=>{const k=init(GK('design_vrui',22,18,7,0x14141c,0x0a0a14,0x1e1e28,'tile',{pos:[6,3.6,7],look:[-.6,2,-2]},{hemi:.4,sun:.1},0x05050a,{x:.4,y:0,z:.6,yaw:-.3}));const{B,M,zb}=k;
    B(22,.2,18,0x05050a,0,7,0,{ns:true});
    /* 바닥 빛 격자 · 벽 네온 줄 */
    for(let i=0;i<12;i++){G(k,22,.01,.03,0x3a2a6a,0,.01,-8+i*1.5);G(k,.03,.01,18,0x3a2a6a,-10+i*1.8,.01,0)}
    for(let i=0;i<3;i++)G(k,22,.04,.04,[0xff4ad8,0x4ad8ff,0x8a6aff][i],0,2+i*1.6,zb+.05);
    /* 공중에 떠 있는 UI 화면 조각들 (앱 화면 · 아이콘 · 버튼) */
    const pal=['#ff4ad8','#4ad8ff','#8a6aff','#ffd23f','#4aff8a'];const panels=[];
    for(let i=0;i<9;i++){const p=canvasPlane(1.2+(i%3)*.3,(1.2+(i%3)*.3)*1.6,120,192,(c,w,h)=>{c.fillStyle='rgba(20,20,40,.85)';c.fillRect(0,0,w,h);c.strokeStyle=pal[i%5];c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);
        c.fillStyle=pal[(i+1)%5];c.fillRect(10,10,w-20,30);for(let j=0;j<3;j++){c.fillStyle='rgba(255,255,255,.7)';c.fillRect(10,52+j*36,30,26);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(46,56+j*36,w-56,6);c.fillRect(46,68+j*36,w-80,5)}
        c.fillStyle=pal[i%5];c.beginPath();c.roundRect?c.roundRect(14,h-40,w-28,26,12):c.rect(14,h-40,w-28,26);c.fill()},k.root,0,0,0);p.material.side=THREE.DoubleSide;panels.push({p,a:i/9*PI*2,r:2.6+(i%3)*.6,y:1.6+(i%4)*.55})}
    /* 색상 팔레트 큐브 (돌면서 색이 바뀜) · 아이콘 구슬 */
    const cube=k.M(new THREE.BoxGeometry(.8,.8,.8),0xff4ad8,-3,2.4,-2,0x6a1a5a,.85);const orbs=[];for(let i=0;i<10;i++)orbs.push(SPH(k,.12,[0xff4ad8,0x4ad8ff,0xffd23f,0x4aff8a,0x8a6aff][i%5],0,0,0,[0xff4ad8,0x4ad8ff,0xffd23f,0x4aff8a,0x8a6aff][i%5]));
    /* 손끝에서 이어지는 빛 선 (주인공이 화면을 끌어다 놓음) */
    const ray=G(k,.03,.03,2.4,0x4ad8ff,.4,1.5,-.6);
    /* 헤드셋 쓴 팀원들 (헤드셋은 검은 상자) · 큰 벽 화면 */
    const tm=[[-4.4,1.6,1.8],[3.6,-1.6,-1.2],[-1.6,-3.2,.3]];const hs=[];tm.forEach(([x,z,y],i)=>{k.npc(x,z,y,i===1?'typing':'readst',i%2===0,26+i*4,DES(i,i===1));hs.push(B(.34,.14,.12,0x14141a,x+Math.sin(y)*.16,1.6,z+Math.cos(y)*.16,{ns:true}));G(k,.3,.04,.02,0x4ad8ff,x+Math.sin(y)*.23,1.6,z+Math.cos(y)*.23)});
    B(10,4,.2,0x05050a,0,3.4,zb+.2,{ns:true});const st={t:0};
    canvasPlane(9.6,3.6,480,180,(c,w,h)=>{c.fillStyle='#0a0a18';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('앱 리디자인 v3 · 사용성 점수',16,30);
      const v=[62,71,78,84,92];v.forEach((x,i)=>{const hh=x*1.2*Math.min(1,(st.t%8)/4);c.fillStyle=pal[i];c.fillRect(30+i*80,h-20-hh,50,hh);c.fillStyle='#fff';c.font="14px sans-serif";c.fillText(x,40+i*80,h-26-hh)})},k.root,0,3.4,zb+.32);const scr=CPS[CPS.length-1];
    k.sign('VR 디자인 리뷰 룸',0,6,zb+.2,5,.5,'#4ad8ff','#05050a',26);
    k.lamp(0,4,0,0x8a6aff,1,12);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);scr.run&&scr.run()}
      panels.forEach((o,i)=>{const a=o.a+T*.15;o.p.position.set(.4+Math.cos(a)*o.r,o.y+Math.sin(T*.8+i)*.12,-.6+Math.sin(a)*o.r*.7);o.p.rotation.y=-a+PI/2});
      cube.rotation.set(T*.5,T*.7,0);cube.material.color.setHSL((T*.08)%1,.8,.6);orbs.forEach((o,i)=>{const a=T*.6+i/10*PI*2;o.position.set(-3+Math.cos(a)*1,2.4+Math.sin(a*2)*.3,-2+Math.sin(a)*1)});
      ray.rotation.y=Math.sin(T*.6)*.8;ray.visible=Math.sin(T*1.3)>-.4});GFIN(k)});
})();
