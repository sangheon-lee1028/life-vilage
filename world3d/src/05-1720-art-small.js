/* ===== 🖌️ 화가·사진작가 1~3단계 작은 장면 (크지 않게, 예쁘게) =====
 * art_rooftop  (1·2) 노을 지는 옥탑 화실 — 이젤 위 노을 그림, 반짝이는 줄전구, 화분·빨랫줄, 졸고 있는 고양이, 도시 실루엣
 * art_cafe_show (3)  동네 갤러리 카페 첫 개인전 — 핀 조명 아래 액자들, 오프닝 케이크·꽃다발, 커피 든 관람객
 * art_cosmos   (2·3) 코스모스 들판 출사 — 노을빛 분홍 꽃밭, 삼각대 카메라, 하얀 원피스 모델, 날아다니는 나비
 * 주인공 자세는 77-work-scenes.js slPoseOf (옥탑=그림 그리기, 카페=손 흔들기, 들판=촬영). */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('art-small scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.1,-k.D/2-k.D*.8,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.8,k.H*1.1,0,PI/2)};
  /* 액자 그림 (색 덩어리로 그린 작은 풍경·꽃·추상) */
  const ART=(k,x,y,z,w,h,kind,frame,ry)=>{if(ry)k.B(.06,h+.12,w+.12,frame||0xc8a060,x,y,z,{ns:true});else k.B(w+.12,h+.12,.06,frame||0xc8a060,x,y,z,{ns:true});
    canvasPlane(w,h,Math.round(w*90),Math.round(h*90),(c,cw,ch)=>{
      if(kind===0){const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#ff9a6a');g.addColorStop(.55,'#ffd2a0');g.addColorStop(.56,'#5a7aa8');g.addColorStop(1,'#2a3a6a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#fff2c8';c.beginPath();c.arc(cw*.65,ch*.5,ch*.12,0,PI*2);c.fill()}
      else if(kind===1){c.fillStyle='#f4ecd8';c.fillRect(0,0,cw,ch);c.fillStyle='#3a8a4a';c.fillRect(cw*.48,ch*.45,cw*.04,ch*.5);for(let i=0;i<7;i++){c.fillStyle=['#ff6a8a','#ffb4c8','#ffd23f'][i%3];c.beginPath();c.arc(cw*(.3+(i%4)*.14),ch*(.3+Math.floor(i/4)*.16),ch*.09,0,PI*2);c.fill()}}
      else if(kind===2){c.fillStyle='#14141a';c.fillRect(0,0,cw,ch);['#ff5a5f','#ffb400','#00a699','#2a5ad8'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(cw*(.1+i*.2),ch*(.2+(i%2)*.3),cw*.18,ch*.4)})}
      else{c.fillStyle='#cfe4f4';c.fillRect(0,0,cw,ch);c.fillStyle='#6a8a5a';c.beginPath();c.moveTo(0,ch);c.lineTo(cw*.3,ch*.45);c.lineTo(cw*.55,ch*.7);c.lineTo(cw*.8,ch*.35);c.lineTo(cw,ch);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cw*.2,ch*.25,ch*.08,0,PI*2);c.fill()}
    },k.root,x+(ry?.04:0),y,z+(ry?0:.04),ry)};

  /* ===================== 노을 지는 옥탑 화실 ===================== */
  W(()=>{const k=init(GK('art_rooftop',12,10,5,0xb8a890,0xf0b890,0x8a7a6a,'concrete',{pos:[6.2,4.4,7.4],look:[-.6,1.6,-1.6]},{hemi:.95,sun:.55},0xffc8a0,{x:-2.4,y:0,z:-.5,yaw:2.3}));/* 이젤 왼쪽에서 그림을 바라본다(그림을 가리지 않게) */const{B,M}=k;
    OPEN(k,['#6a5ab8','#e88aa0','#ffb87a','#ffe0a8']);
    /* 옥탑방(작은 집) + 문 + 창에 켜진 불 */
    B(4.2,2.8,3,0xf4ece0,-3.4,1.4,-3.2);B(4.6,.18,3.4,0x6a8aa8,-3.4,2.9,-3.2);B(.9,1.8,.06,0x6a4a3a,-2.2,.9,-1.68,{ns:true});G(k,1,.7,.04,0xffe2a0,-4.2,1.7,-1.66);
    /* 난간 + 멀리 도시 실루엣(창마다 불빛) */
    B(12,.9,.12,0xe8e0d0,0,.45,4.9);for(let i=0;i<13;i++)B(.05,.5,.05,0x8a8a8a,-6+i,1.1,4.9,{ns:true});
    const lights=[];[[-9,5,0x4a3a5a],[-5,7,0x3a3050],[0,4,0x4a3a5a],[4,6,0x3a3050],[8,5,0x4a3a5a]].forEach(([x,h,c])=>{B(3,h,2,c,x,h/2-3.5,-11,{ns:true});for(let r=0;r<h-1;r++)for(let q=0;q<2;q++)if((r+q+x)%3)lights.push(G(k,.32,.3,.04,0xffd88a,x-.6+q*1.2,-2.8+r,-9.96))});
    /* 이젤 + 노을 그림 + 팔레트 의자 */
    for(const dx of[-.35,.35])B(.06,1.9,.06,0x8a5a3a,-1.4+dx,.95,-1.1,{ns:true});B(.06,1.6,.06,0x8a5a3a,-1.4,.8,-.7,{ns:true});
    ART(k,-1.4,1.55,-1.2,1.3,1,0,0xf4ecd8);
    B(.6,.5,.6,0x6a8aa8,.6,.25,.4);B(.5,.04,.36,0xf4ecd8,.6,.52,.4,{ns:true});[0xff5a5f,0xffd23f,0x2a5ad8,0x3aa86a].forEach((c,i)=>B(.08,.03,.08,c,.45+i*.1,.55,.36,{ns:true}));
    /* 줄전구 (부드럽게 깜빡임) */
    const bulbs=[];for(let i=0;i<14;i++){const x=-5.4+i*.8,y=3.4-Math.sin(i/13*PI)*.6;bulbs.push(SPH(k,.09,0xfff0c8,x,y,.6,0xffd88a))}
    /* 화분들 · 빨랫줄 · 고양이 */
    [[4.6,-3.2,0xe86a6a],[5.2,-2.4,0xffd23f],[4.2,-2,0xff9ac8],[5.3,-1.2,0xb88ae8]].forEach(([x,z,c])=>{B(.5,.4,.5,0xc8784a,x,.2,z);SPH(k,.32,0x4a8a4a,x,.62,z,0x0a2a0a);for(let i=0;i<4;i++)SPH(k,.09,c,x+Math.cos(i*1.6)*.22,.82,z+Math.sin(i*1.6)*.22,c)});
    B(.04,2.2,.04,0x8a8a8a,1.4,1.1,-3.6,{ns:true});B(.04,2.2,.04,0x8a8a8a,4.6,1.1,-3.6,{ns:true});B(3.2,.02,.02,0xd8d8d8,3,2.2,-3.6,{ns:true});
    const cloth=[[0x8ac8e8,2],[0xffb4c8,2.8],[0xf4f4f6,3.6]].map(([c,x])=>B(.6,.7,.04,c,x,1.82,-3.6,{ns:true}));
    const cat=new THREE.Group();cat.position.set(2.4,0,1.6);k.root.add(cat);const CB=Bx(cat);CB(.6,.3,.34,0xf0a860,0,.17,0);CB(.3,.26,.28,0xf0a860,.36,.3,0);CB(.08,.1,.06,0xf0a860,.42,.48,-.08);CB(.08,.1,.06,0xf0a860,.42,.48,.08);const tail=CB(.4,.06,.06,0xf0a860,-.45,.22,0);
    /* 바닥에 놓인 캔버스들 · 물감 통 */
    ART(k,-5.4,.7,-1.4,.9,1.1,1,0xf4ecd8,PI/2);B(.1,1.2,1,0xf4ecd8,-5.6,.6,-.2,{ns:true});[0xff5a5f,0x2a5ad8].forEach((c,i)=>B(.24,.26,.24,c,-4.8+i*.35,.13,.6));
    const warm=new THREE.PointLight(0xffb07a,.9,14);warm.position.set(-2,3,2);k.root.add(warm);
    k.ticks.push(T=>{bulbs.forEach((b,i)=>b.material.emissiveIntensity=.6+.4*Math.sin(T*2+i*.8));lights.forEach((l,i)=>l.visible=Math.sin(T*.3+i*7.3)>-.92);
      cloth.forEach((c,i)=>c.rotation.x=Math.sin(T*1.6+i)*.15);tail.rotation.y=Math.sin(T*1.8)*.5;cat.children[0].scale.y=1+Math.sin(T*1.2)*.05});GFIN(k)});

  /* ===================== 동네 갤러리 카페 첫 개인전 ===================== */
  W(()=>{const k=init(GK('art_cafe_show',12,9,4.2,0xc8a070,0xfaf4ea,0xd8c8a8,'wood',{pos:[5.6,3.8,6.4],look:[-.8,1.6,-1.8]},{hemi:.9,sun:.45},0xfaf4ea,{x:.6,y:0,z:.2,yaw:-.4}));const{B,M,zb}=k;
    /* 핀 조명 아래 액자들 (뒤 벽 · 왼쪽 벽) */
    const spots=[];[[-4,0],[-1.6,1],[.8,3],[3.2,2]].forEach(([x,kd],i)=>{ART(k,x,2,zb+.05,1.6,1.15,kd);spots.push(SPH(k,.1,0x2a2a2a,x,3.9,zb+.6,0));B(.02,.4,.02,0x2a2a2a,x,4.05,zb+.6,{ns:true});const s=GBEAM(k,x,3.1,zb+.4,0xfff0c8,1.8,.7);s.rotation.x=-.35;spots.push(s)});
    [[-1.4,1],[1.4,0]].forEach(([z,kd])=>ART(k,-5.95,2,z,1.2,.9,kd,0x2a2a2a,PI/2));
    k.sign('첫 개인전 · 「작은 빛들」',-1.4,3.7,zb+.05,4,.5,'#5a3a2a','#faf4ea',28);
    /* 카페 바 + 커피 머신 + 디저트 진열장 */
    B(3.2,1.05,.8,0x8a5a3a,3.6,.52,2.2);B(3.3,.06,.9,0xf4ece0,3.6,1.08,2.2,{ns:true});B(.6,.5,.4,0x3a3a3a,2.6,1.36,2.2);G(k,.12,.12,.04,0xff6a4a,2.6,1.5,2.0);
    B(1.1,.5,.6,0xf4f8fa,4.2,1.36,2.2,{ns:true});[0xff9ac8,0xffd23f,0x8a5a3a].forEach((c,i)=>SPH(k,.1,c,3.9+i*.3,1.25,2.2,0));
    /* 오프닝 테이블: 케이크 + 꽃다발 + 와인잔 */
    B(1.6,.06,.9,0xfaf4ea,-1.6,.78,1.2);for(const [dx,dz] of[[-.7,-.35],[.7,-.35],[-.7,.35],[.7,.35]])B(.05,.76,.05,0xc8a070,-1.6+dx,.38,1.2+dz,{ns:true});
    M(new THREE.CylinderGeometry(.28,.28,.22,20),0xfff4f8,-1.9,.92,1.2);M(new THREE.CylinderGeometry(.18,.18,.16,20),0xffb4c8,-1.9,1.11,1.2);
    const cdl=[0,1,2].map(i=>G(k,.03,.08,.03,0xffd27a,-1.98+i*.08,1.25,1.2));
    for(let i=0;i<9;i++)SPH(k,.09,[0xff6a8a,0xfff0f4,0xffd23f][i%3],-1.1+Math.cos(i*.7)*.14,1.0+Math.floor(i/3)*.08,1.2+Math.sin(i*.7)*.14,[0x4a1a2a,0x3a3a3a,0x4a3a0a][i%3]);
    /* 관람객 (커피 들고 감상) + 화분 + 펜던트 */
    k.npc(-3.4,-1.6,PI*.95,'idle',false,28,GKOUT(0xf4e0c8,0x6a7a8a));k.npc(-.6,-1.5,PI*1.05,'idle',true,32,GKOUT(0x8ab0d8,0x3a3a46));k.npc(2.2,-1.4,PI,'idle',false,45,GKOUT(0xe8c8d8,0x4a4a56,{jacket:0xb8a090}));
    k.plant(-5.2,3.6,1);k.plant(5.4,-3.6,1.1);
    for(const x of[-3,0,3]){B(.02,1,.02,0x2a2a2a,x,3.7,.4,{ns:true});k.M(new THREE.SphereGeometry(.24,14,10,0,PI*2,0,PI/2),0xd8a860,x,3.2,.4,0x4a3010);G(k,.16,.04,.16,0xfff0c8,x,3.18,.4)}
    k.ticks.push(T=>{cdl.forEach((c,i)=>c.scale.y=.8+.4*Math.abs(Math.sin(T*7+i)));spots.forEach((s,i)=>{if(s.material&&s.material.opacity!=null&&s.material.transparent)s.material.opacity=.12+.04*Math.sin(T+i)})});GFIN(k)});

  /* ===================== 코스모스 들판 출사 ===================== */
  W(()=>{const k=init(GK('art_cosmos',22,16,8,0x7aa85a,0xffd0a8,0x6a8a4a,'grass',{pos:[8.4,4.6,9.6],look:[-1,1.4,-2]},{hemi:1,sun:.6},0xffd8b0,{x:1.6,y:0,z:1.4,yaw:-2.2}));const{B,M}=k;
    OPEN(k,['#8ab8e8','#ffc8b8','#ffe8c0']);
    /* 먼 언덕 + 노을 해 */
    [[-12,-14,5,0x8aa86a],[-3,-16,7,0x7a9a5a],[8,-15,6,0x8aa86a]].forEach(([x,z,h,c])=>{const m=k.M(new THREE.SphereGeometry(h,18,10,0,PI*2,0,PI/2),c,x,-1,z,0x1a2a10);m.scale.set(1.6,.5,1)});
    SPH(k,1.4,0xfff0c8,-6,3.4,-18,0xffd8a0);
    /* 코스모스 꽃밭: 줄기 + 분홍·흰·자주 꽃 (바람에 살랑) */
    const flowers=[];const cols=[0xff8ab8,0xffc8dc,0xffffff,0xc86ab8,0xff6aa0];
    for(let i=0;i<260;i++){const x=-10+((i*37)%200)/10,z=-7+((i*53)%140)/10;if(Math.hypot(x-1.6,z-1.4)<1.4||Math.hypot(x+1.2,z-.4)<1.2)continue;
      const h=.6+((i*13)%7)*.08,g=new THREE.Group();g.position.set(x,0,z);k.root.add(g);const BB=Bx(g);BB(.03,h,.03,0x4a8a3a,0,h/2,0,{ns:true});
      const c=cols[i%5];const head=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.03,8),new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(.15)}));head.position.y=h;head.rotation.x=.4;g.add(head);
      const core=new THREE.Mesh(new THREE.SphereGeometry(.04,6,4),new THREE.MeshLambertMaterial({color:0xffd23f}));core.position.y=h+.03;g.add(core);flowers.push({g,ph:i*.37})}
    /* 하얀 원피스 모델 + 밀짚모자 · 삼각대 카메라 · 반사판 */
    k.npc(-1.2,.4,.9,'wave',false,24,GKOUT(0xfafafa,0xfafafa,{skirt:true,cap:0xe8c878}));
    for(const a of[0,2.1,4.2])B(.03,1.3,.03,0x2a2a2a,.6+Math.cos(a)*.18,.62,.6+Math.sin(a)*.18,{ns:true});B(.34,.24,.2,0x14141a,.6,1.32,.6);M(new THREE.CylinderGeometry(.08,.08,.16,12),0x2a2a2a,.6,1.32,.45).rotation.x=PI/2;
    const ref=M(new THREE.CircleGeometry(.6,20),0xfff4d8,-2.6,1,1.2,0xc8b080);ref.rotation.y=.9;B(.03,1,.03,0x8a8a8a,-2.6,.5,1.2,{ns:true});
    /* 나비들 · 날리는 꽃잎 */
    const bfs=[];for(let i=0;i<7;i++){const g=new THREE.Group();k.root.add(g);const wl=Bx(g)(.16,.01,.12,[0xffd23f,0xff8ab8,0x8ad8ff][i%3],-.09,0,0,{ns:true}),wr=Bx(g)(.16,.01,.12,[0xffd23f,0xff8ab8,0x8ad8ff][i%3],.09,0,0,{ns:true});bfs.push({g,wl,wr,ph:i*1.3,r:1.5+(i%3)*.8,cx:-3+i*1.2})}
    GCONF(k,{n:70,x:0,w:20,z:-1,d:14,h:6,pal:[0xffc8dc,0xff8ab8,0xffffff]});
    k.sign('가을 출사 · 코스모스 들판',-6.4,2.6,-4,3.4,.5,'#5a3a2a','#ffe8c0',26);
    const sunl=new THREE.PointLight(0xffc890,.8,30);sunl.position.set(-6,5,-6);k.root.add(sunl);
    k.ticks.push(T=>{flowers.forEach(f=>f.g.rotation.z=Math.sin(T*1.4+f.ph)*.08);bfs.forEach(b=>{const a=T*.8+b.ph;b.g.position.set(b.cx+Math.cos(a)*b.r,1.3+Math.sin(T*2+b.ph)*.4,-1+Math.sin(a)*b.r*.6);b.g.rotation.y=-a;b.wl.rotation.z=Math.sin(T*14+b.ph)*.9;b.wr.rotation.z=-Math.sin(T*14+b.ph)*.9})});GFIN(k)});
})();
