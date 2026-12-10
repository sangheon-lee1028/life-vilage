/* ===== 💇 미용사 단계 장면 6개 (스태프 → 스타일리스트 → 디자이너 → 헤어 아티스트 → 원장) =====
 * 1 hair_exam 국가자격 실기시험장 · 2 hair_perm_day 동네 어르신 파마 데이 · 3 hair_volunteer 요양원 출장 미용 봉사
 * 4 hair_sageuk 사극 촬영장 가채 담당 · 5 hair_academy 헤어 아카데미 시연 강의 · 5 hair_worldcup 세계 헤어 월드컵 금메달
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const HAIR=[0x2b1d14,0x6a3d1e,0x2c3856,0x151517,0x8a2a3a,0xc87a3a];
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('hair-more scene',e)}};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const APRON=c=>GKOUT(0x2a2a32,0x2a2a32,{jacket:c||0x2a2a32});
  /* 미용 의자 + 거울 (거울은 z- 쪽 벽을 본다) */
  const seat=(k,x,z,c,mirror)=>{k.B(.7,.12,.7,c||0x2a2a32,x,.62,z);k.B(.7,.7,.12,c||0x2a2a32,x,.98,z+.3);CYL(k,.08,.2,.5,0xb8b8c0,x,.3,z);if(mirror!==false){k.B(1,1.4,.06,0xd8e8f0,x,1.7,z-1.2,{ns:true});k.B(1.1,1.5,.04,0xc8a060,x,1.7,z-1.24,{ns:true});k.B(1.1,.06,.4,0xe8e8ec,x,.95,z-1)}};
  /* 마네킹 머리 (받침대 위) — 머리카락 색 */
  const head=(k,x,y,z,hc,long)=>{SPH(k,.18,0xf0d8c0,x,y,z);const h=SPH(k,.2,hc,x,y+.05,z-.03);h.scale.set(1,long?1.4:1,1);if(long)k.B(.32,.4,.12,hc,x,y-.2,z-.12,{ns:true});return h};

  /* ---------- 1: 국가자격 실기시험장 — 번호표 붙은 마네킹 줄, 감독관, 큰 타이머, 떨리는 손 ---------- */
  W(()=>{const k=init(GK('hair_exam',18,13,4,0xd8d8d0,0xeeeeea,0x8a8a92,'concrete',{pos:[7,4.8,8.2],look:[-.6,1.2,-1.6]},{hemi:1,sun:.5},0xeeeeea,{x:0,y:0,z:-1.5,yaw:PI}));const{B,M,zb}=k;
    /* 시험 부스 2줄 × 5: 작업대 · 마네킹 · 번호표 · 가위 */
    const cuts=[];
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-6+i*3,z=-2.4+r*3.4,n=r*5+i+1;
      B(1.4,.06,.7,0xe8e8ec,x,.9,z);B(.06,.88,.06,0x8a8a92,x,.45,z,{ns:true});CYL(k,.04,.04,.3,0x8a8a92,x,1.08,z,0);
      const h=head(k,x,1.38,z,HAIR[(i+r)%6],(i+r)%2===0);cuts.push(h);
      k.sign(String(n).padStart(2,'0'),x+.55,1.05,z+.36,.3,.2,'#14141a','#ffd447',16);
      B(.14,.02,.06,0xc8c8d0,x-.45,.94,z+.2,{ns:true});B(.2,.03,.12,0x2a2a32,x+.4,.94,z+.15,{ns:true});
      if(!(r===0&&i===2))k.npc(x,z+.9,PI,'idle',(i+r)%2===0,20+i,APRON([0x2a2a32,0x3a3a46,0x4a3a4a][i%3]))}
    /* 큰 디지털 타이머 · 과제 안내 */
    const st={t:0};canvasPlane(3.6,1.2,360,120,(c,w,h)=>{c.fillStyle='#08080c';c.fillRect(0,0,w,h);const left=Math.max(0,1500-Math.floor(st.t));const m=Math.floor(left/60),s=left%60;c.fillStyle=left<300?'#ff4a4a':'#7aff8a';c.font='bold 80px monospace';c.textAlign='center';c.fillText(`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`,w/2,92)},k.root,-2,3,zb+.06);const tm=CPS[CPS.length-1];
    canvasPlane(3,1.4,300,140,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('미용사(일반) 실기',14,30);c.font="18px 'Malgun Gothic',sans-serif";['과제 1  이너 그래듀에이션 커트','과제 2  롤 스트레이트 블로드라이','과제 3  베이직 헤어 퍼머넌트'].forEach((t,i)=>c.fillText(t,14,64+i*26))},k.root,3.6,2.8,zb+.06);
    /* 감독관 2명 (클립보드) */
    k.npc(-7.6,.9,PI/2,'readst',true,52,GKSUIT(0x3a3a46));k.npc(7.4,-.6,-PI/2,'readst',false,48,GKSUIT(0x4a3a4a));
    k.sign('한국산업인력공단 · 국가기술자격 실기시험장',0,3.7,zb+.08,6,.34,'#f4f4f6','#2a4a7a',20);
    /* 떨어지는 머리카락 조각 */
    const bits=[];for(let i=0;i<20;i++)bits.push({m:B(.03,.08,.01,HAIR[i%6],0,0,0,{ns:true}),i});
    k.ticks.push(T=>{st.t=T*6+300;if(Math.floor(T*2)%2===0)tm.run();bits.forEach(b=>{const n=b.i%10,x=-6+(n%5)*3,z=-2.4+Math.floor(n/5)*3.4,u=(T*.6+b.i/20)%1;b.m.position.set(x+Math.sin(b.i)*.2,1.3-u*1.25,z+.1);b.m.rotation.z=T*3+b.i})});GFIN(k)});

  /* ---------- 2: 동네 어르신 파마 데이 — 롤을 만 할머니들, 열기계, 믹스커피, 수다 ---------- */
  W(()=>{const k=init(GK('hair_perm_day',15,11,3.6,0xd8c8b0,0xfff0e0,0xc8a080,'wood',{pos:[5.6,4.2,7],look:[-.8,1.1,-1.4]},{hemi:1,sun:.5},0xfff0e0,{x:.4,y:0,z:-.6,yaw:PI}));const{B,M,zb}=k;
    /* 의자 4개 + 롤 만 할머니들 + 열 기계(둥근 갓) */
    const hoods=[];for(let i=0;i<4;i++){const x=-4.4+i*2.4,z=-1.6;seat(k,x,z,0xc84a6a);
      k.npc(x,z,PI,'sit',false,70+i*3,GKOUT([0xb8a0c8,0xd8b0a0,0xa0b8c8,0xc8c0a0][i],0x4a4a56));
      for(let j=0;j<8;j++){const a=j/8*PI*2;const r=CYL(k,.04,.04,.16,PAL[(j+i)%8],x+Math.cos(a)*.16,1.92+Math.sin(j)*.04,z+Math.sin(a)*.14,0);r.rotation.z=PI/2;r.rotation.y=a}
      if(i%2===0){B(.06,1.4,.06,0xb8b8c0,x+.5,.7,z+.4,{ns:true});const h=k.M(new THREE.SphereGeometry(.38,16,10,0,PI*2,0,PI/2),0xe8e0f0,x,2.05,z,0x101020);h.rotation.x=PI;h.position.y=2.25;hoods.push(G(k,.5,.02,.5,0xff8a4a,x,2.1,z))}}
    /* 파마 약 · 롤 바구니 · 타이머 */
    B(1,.8,.5,0xe8e8ec,5.6,.4,-1);for(let i=0;i<12;i++)CYL(k,.04,.04,.16,PAL[i%8],5.3+(i%6)*.12,.86,-1.1+Math.floor(i/6)*.14,0).rotation.z=PI/2;for(let i=0;i<3;i++)CYL(k,.07,.07,.22,[0xf4f4f6,0xffd447,0x8ad0ff][i],5.3+i*.25,.92,-.8,0);
    /* 대기 소파 · 믹스커피 · 신문 · TV 드라마 */
    B(3,.5,.8,0xb84a4a,-3,.25,2.4);B(3,.6,.2,0xb84a4a,-3,.7,2.8);for(let i=0;i<3;i++)k.npc(-4+i*1,2.4,PI,'sit',false,68+i*4,GKOUT([0x8a6a9a,0xc8a0a0,0x6a8aa8][i],0x3a3a42));
    B(.8,.05,.5,0x8a6a4a,-3,.42,1.6);for(let i=0;i<3;i++)CYL(k,.05,.04,.1,0xfafaf4,-3.3+i*.3,.5,1.6,0);
    B(1.6,1,.1,0x14141a,4.4,2.6,zb+.1);const tv=canvasPlane(1.5,.9,150,90,(c,w,h)=>{c.fillStyle='#6a8ab8';c.fillRect(0,0,w,h);c.fillStyle='#ffdcc0';c.beginPath();c.arc(60,46,16,0,PI*2);c.fill();c.fillStyle='#3a2a2a';c.fillRect(46,24,28,10);c.fillStyle='#fff';c.font="bold 12px 'Malgun Gothic'";c.fillText('주말 드라마',80,80)},k.root,4.4,2.6,zb+.16);
    /* 말풍선 (웃음) · 간판 · 달력 */
    const bubbles=[];for(let i=0;i<3;i++){canvasPlane(.7,.4,70,40,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.ellipse(35,18,32,16,0,0,PI*2);c.fill();c.fillStyle='#e8603a';c.font="bold 16px 'Malgun Gothic'";c.textAlign='center';c.fillText(['호호호','그랬대~','아이고'][i],35,24)},k.root,-4.4+i*2.4,2.6,-1.4);bubbles.push(k.root.children[k.root.children.length-1])}
    k.sign('행복미용실 · 매주 화요일 어르신 파마 할인',-1,3.2,zb+.08,5.4,.34,'#c84a6a','#fff4f0',20);
    k.ticks.push(T=>{hoods.forEach((h,i)=>h.visible=Math.sin(T*2+i)>-.3);bubbles.forEach((b,i)=>{const on=Math.sin(T*.9+i*2.1)>.2;b.visible=on;b.position.y=2.6+(on?Math.sin(T*3)*.03:0)})});GFIN(k)});

  /* ---------- 3: 요양원 출장 미용 봉사 — 휠체어 어르신들, 가운 두르고 커트, 꽃 핀, 단체 사진 ---------- */
  W(()=>{const k=init(GK('hair_volunteer',18,13,4,0xd8c8a8,0xf4ecd8,0xa89070,'wood',{pos:[6.6,4.6,8.4],look:[-.8,1.1,-1.6]},{hemi:1,sun:.55},0xf4ecd8,{x:-1.2,y:0,z:-1,yaw:PI*.7}));const{B,M,zb}=k;
    /* 창 · 화분 · 현수막 */
    for(let i=0;i<3;i++)k.win(-5+i*5,2.2,zb+.2,2.6,1.4,0xbfe4ff);
    canvasPlane(6,.8,600,80,(c,w,h)=>{c.fillStyle='#fff4c8';c.fillRect(0,0,w,h);c.fillStyle='#c84a2a';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('♥ 햇살요양원 찾아가는 미용 봉사 ♥',w/2,54)},k.root,0,3.4,zb+.08);
    /* 휠체어 3대 + 가운 두른 어르신 */
    const wc=(x,z,yaw,cape)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;k.root.add(g);const s=Bx(g);s(.6,.08,.6,0x3a3a42,0,.55,0);s(.6,.6,.08,0x3a3a42,0,.9,.3);for(const sx of[-.34,.34]){const w=new THREE.Mesh(new THREE.TorusGeometry(.3,.03,6,18),new THREE.MeshLambertMaterial({color:0x8a8a92}));w.rotation.y=PI/2;w.position.set(sx,.32,.05);g.add(w)}if(cape){const c=new THREE.Mesh(new THREE.ConeGeometry(.5,.8,16),new THREE.MeshLambertMaterial({color:cape}));c.position.set(0,1.1,0);g.add(c)}};
    wc(-1.8,-1.6,PI,0x6ab0d8);k.npc(-1.8,-1.6,PI,'sit',true,82,GKOUT(0xd8d0c0,0x4a4a56));
    wc(1.6,-1.6,PI,0xe8a0b8);k.npc(1.6,-1.6,PI,'sit',false,86,GKOUT(0xc8a8c8,0x4a4a56));
    wc(4.8,-1.2,PI*.9,null);k.npc(4.8,-1.2,PI*.9,'sit',false,79,GKOUT(0xa8c8a8,0x4a4a56));
    /* 동료 봉사자 · 거울 들고 보여 주기 · 꽃 핀 */
    k.npc(2.4,-.8,-PI*.6,'idle',false,32,APRON(0xc84a6a));B(.4,.5,.04,0xd8e8f0,2.1,1.3,-1,{ns:true});
    SPH(k,.06,0xff8ab8,1.75,1.9,-1.55,0x401020);
    /* 기다리는 어르신들 (소파) · 간식 쟁반 · 요양보호사 */
    B(4,.5,.8,0x8a9a6a,-4.6,.25,2.6);for(let i=0;i<4;i++)k.npc(-6+i*1,2.6,PI,'sit',i%2===0,75+i*3,GKOUT([0xc8b8a0,0xb8a8c8,0xa8b8c8,0xd8c0b0][i],0x4a4a56));
    B(.8,.04,.5,0xc8a060,4.6,.82,2);for(let i=0;i<5;i++)SPH(k,.07,[0xffe0a0,0xffb8c8,0xffffff][i%3],4.3+i*.15,.88,2);B(.8,.8,.5,0xe8e0d0,4.6,.4,2);
    k.npc(6.8,1.4,-PI*.7,'wave',false,45,GKOUT(0x8ad0b0,0x3a4a5a));
    /* 출장 가방 · 바닥 가운 깔개 · 떨어진 흰머리 */
    B(.8,.5,.4,0x3a3a42,-4.4,.25,-3);B(.8,.04,.4,0xc8a060,-4.4,.52,-3,{ns:true});
    for(const x of[-1.8,1.6]){B(1.4,.01,1.4,0xd8e8f0,x,.02,-1.6,{ns:true});for(let i=0;i<8;i++)B(.04,.01,.1,0xe8e8e8,x-.4+(i%4)*.25,.03,-1.9+Math.floor(i/4)*.5,{ns:true}).rotation.y=i}
    /* 휴대폰으로 단체 사진 찍는 손녀 */
    k.npc(-6.6,-1,PI*.4,'film',false,24,GKOUT(0xffd0a0,0x3a4a6a));
    k.ticks.push(T=>{});GFIN(k)});

  /* ---------- 4: 사극 촬영장 가채 담당 — 한옥 세트, 가채를 얹은 배우, 가발 진열대, 조명과 카메라 ---------- */
  W(()=>{const k=init(GK('hair_sageuk',24,16,8,0x6a5a4a,0x2a2a32,0x4a3a2a,'wood',{pos:[9,5.6,11],look:[-1,1.8,-2]},{hemi:.85,sun:.4},0x1a1a22,{x:-.4,y:0,z:-1.9,yaw:PI*.9}));const{B,M,zb}=k;
    /* 한옥 세트 (뒤쪽) */
    {const g=new THREE.Group();g.position.set(-2,0,-5);k.root.add(g);const s=Bx(g);s(11,.6,3.4,0xc8c0a8,0,.3,0);for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.14,.16,2.8,12),new THREE.MeshLambertMaterial({color:0x8a4a2a}));p.position.set(-4.4+i*2.2,2,1.4);g.add(p)}
      s(11.4,.3,.3,0x5a2a1a,0,3.5,1.4);s(11.4,.15,.3,0x2a8a6a,0,3.3,1.45,{ns:true});const r=s(12,.2,4.4,0x3a3a42,0,4.1,0);r.rotation.x=.12;
      for(let i=0;i<4;i++)canvasPlane(1.8,2.2,90,110,(c,w,h)=>{c.fillStyle='#f0e4c8';c.fillRect(0,0,w,h);c.strokeStyle='#6a3a1a';c.lineWidth=3;for(let x=0;x<5;x++){c.beginPath();c.moveTo(x*w/4,0);c.lineTo(x*w/4,h);c.stroke()}for(let y=0;y<6;y++){c.beginPath();c.moveTo(0,y*h/5);c.lineTo(w,y*h/5);c.stroke()}},g,-3.3+i*2.2,1.9,1.3)}
    /* 가채 얹은 여배우(궁중 복식) + 왕 역 배우 */
    k.npc(-1,-2.6,0,'idle',false,28,GKOUT(0xd84a6a,0x6a2a8a,{jacket:0xe8c040,skirt:true}));
    const gache=SPH(k,.36,0x14141a,-1,2.05,-2.7);gache.scale.set(1.4,.7,1.1);B(.7,.06,.06,0xe8c040,-1,2.1,-2.4,{ns:true});SPH(k,.06,0xe8403a,-.7,2.12,-2.4);
    k.npc(2.4,-2.8,0,'idle',true,45,GKOUT(0xd83a3a,0xd83a3a,{jacket:0xd83a3a,cap:0x14141a}));
    /* 분장 텐트: 가발 진열대 · 거울 · 빗 · 비녀 */
    B(4,.06,1,0x8a6a4a,-6.6,.9,1.6);B(.06,.88,.06,0x5a4a3a,-8.4,.45,1.6,{ns:true});B(.06,.88,.06,0x5a4a3a,-4.8,.45,1.6,{ns:true});
    for(let i=0;i<5;i++){const x=-8.2+i*.8;CYL(k,.04,.05,.3,0xc8c0a8,x,1.08,1.4,0);SPH(k,.16,0xf0d8c0,x,1.36,1.4);const w=SPH(k,.2,0x14141a,x,1.46,1.36);w.scale.set(1.3,i%2?.7:1.1,1.1);if(i%2)B(.4,.04,.04,0xe8c040,x,1.5,1.56,{ns:true})}
    for(let i=0;i<4;i++)B(.2,.02,.04,[0xe8c040,0xc8c8d0,0x8a5a2a,0xe8403a][i],-5.6+i*.25,.94,1.9,{ns:true});
    B(1.2,1.6,.06,0xd8e8f0,-6.6,1.8,.9,{ns:true});for(let i=0;i<8;i++){const a=i/8*PI*2;G(k,.06,.06,.04,0xfff4c8,-6.6+Math.cos(a)*.62,1.8+Math.sin(a)*.84,.94)}
    /* 촬영 장비: 카메라 · 레일 · 조명 · 붐 마이크 · 슬레이트 */
    for(let i=0;i<8;i++)B(.1,.06,1.2,0x5a5a62,4+i*.6,.03,1.6,{ns:true});B(5,.04,.1,0x8a8a92,6.1,.08,1.1,{ns:true});B(5,.04,.1,0x8a8a92,6.1,.08,2.1,{ns:true});
    const cam=new THREE.Group();cam.position.set(5,0,1.6);k.root.add(cam);{const s=Bx(cam);s(.8,.3,.8,0x3a3a42,0,.3,0);s(.1,1.2,.1,0x3a3a42,0,1,0,{ns:true});s(.7,.5,1,0x14141a,0,1.7,0);const l=new THREE.Mesh(new THREE.CylinderGeometry(.16,.2,.4,14),new THREE.MeshLambertMaterial({color:0x14141a}));l.rotation.x=PI/2;l.position.set(0,1.7,-.65);cam.add(l)}
    for(const [x,z] of[[-5,-1.6],[6,-3]]){B(.06,2.6,.06,0x3a3a42,x,1.3,z,{ns:true});B(.9,.7,.4,0x2a2a32,x,2.7,z);G(k,.8,.6,.02,0xfff0d0,x,2.7,z+.21);k.lamp(x,2.6,z+.8,0xfff0d0,1.2,10)}
    const boom=B(3,.06,.06,0x8a8a92,2.4,3.6,-1);
    k.npc(6.2,2.6,-PI*.8,'film',true,40,GKOUT(0x3a3a42,0x2a2a32,{cap:0x14141a}));k.npc(3.6,2.2,PI*1.1,'idle',false,36,GKOUT(0xf4f4f6,0x3a3a42,{cap:0x3a3a42}));
    k.sign('KBS 대하사극 〈왕의 정원〉 · 14부 촬영',-7,4.6,zb+.08,5,.4,'#f4f0e8','#4a2a1a',22);
    k.ticks.push(T=>{cam.rotation.y=Math.sin(T*.5)*.3;cam.position.x=5+Math.sin(T*.3)*1.2;boom.rotation.y=Math.sin(T*.4)*.1});GFIN(k)});

  /* ---------- 5: 헤어 아카데미 시연 강의 — 계단식 강의실, 대형 스크린 클로즈업, 수강생 100명 ---------- */
  W(()=>{const k=init(GK('hair_academy',24,18,7,0x3a3a46,0x2a2a32,0x1a1a22,'wood',{pos:[0,7,12],look:[0,2,-3]},{hemi:.6,sun:.25},0x14141a,{x:-.8,y:.6,z:-5.1,yaw:PI*.6}));const{B,M,zb}=k;
    /* 무대 + 시연 의자 + 모델 */
    B(10,.6,4,0x5a5a62,0,.3,-5.6);B(10.1,.04,4.1,0xc8a060,0,.62,-5.6,{ns:true});
    B(.7,.12,.7,0x14141a,0,1.22,-5.4);B(.7,.7,.12,0x14141a,0,1.58,-5.1);CYL(k,.08,.2,.5,0xb8b8c0,0,.9,-5.4);
    k.npc(0,-5.4,0,'sit',false,25,GKOUT(0x14141a,0x14141a));const hair=SPH(k,.24,0xc87a3a,0,2.34,-5.44);hair.scale.set(1,1.3,1);
    /* 대형 스크린: 손 클로즈업 (가위가 움직인다) */
    const st={t:0};canvasPlane(9,4,900,400,(c,w,h)=>{c.fillStyle='#1a1a22';c.fillRect(0,0,w,h);c.fillStyle='#c87a3a';for(let i=0;i<60;i++){c.fillRect(200+i*8,60+Math.sin(i*.3)*20,5,260-Math.abs(i-30)*3)}
      const a=Math.sin(st.t*6)*.25;c.save();c.translate(560,200);c.strokeStyle='#d8d8e0';c.lineWidth=12;c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(180,-30);c.stroke();c.rotate(-2*a);c.beginPath();c.moveTo(0,0);c.lineTo(180,30);c.stroke();c.restore();c.fillStyle='#ffdcc0';c.beginPath();c.ellipse(520,220,60,40,0,0,PI*2);c.fill();
      c.fillStyle='#ffd447';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('LIVE · 원장님 시그니처 레이어드 컷',20,h-24)},k.root,0,4.4,zb+.06);const scr=CPS[CPS.length-1];
    /* 계단식 좌석 + 수강생 (메모하는 손) */
    for(let r=0;r<5;r++){B(22,.4,1.4,0x3a3a46,0,.2+r*.4,-.6+r*1.6);}
    const stu=[];for(let r=0;r<5;r++)for(let i=0;i<18;i++)stu.push({x:-10.2+i*1.2,y:r*.4+.4,z:-.6+r*1.6,yaw:PI,top:[0x14141a,0xf4f4f6,0x2a2a3a,0xc8a8c8,0x8a6a5a][(i+r)%5],bottom:0x2a2a32,hair:HAIR[(i*3+r)%6],ph:i*.3+r});
    PEOPLE(k,stu,{anim:'still'});
    /* 스포트라이트 · 아카데미 로고 · 조교 */
    const spot=k.lamp(0,6,-4,0xfff4e0,2,10);B(.4,.4,.4,0x14141a,0,6.6,-2,{ns:true});
    k.sign('○○ HAIR ACADEMY · 원장 특강',-7.5,6,zb+.08,5,.5,'#ffd447','#14141a',26);
    k.npc(3,-5.2,-PI*.4,'idle',true,27,APRON(0x14141a));B(.5,.7,.3,0x2a2a32,3.6,.95,-6);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*6)%2===0)scr.run();spot.intensity=1.8+Math.sin(T*1.5)*.2});GFIN(k)});

  /* ---------- 5: 세계 헤어 월드컵 금메달 — 시상대, 작품 모델 3명, 국기 게양, 은빛 꽃가루 ---------- */
  W(()=>{const k=init(GK('hair_worldcup',30,20,10,0x14141a,0x14141a,0x2a2a32,'wood',{pos:[0,5.6,13.6],look:[0,2.8,-3]},{hemi:.55,sun:.25},0x0a0a12,{x:0,y:1.2,z:-3.2,yaw:0}));const{B,M,zb}=k;
    /* 시상대 1·2·3 */
    const pod=[[0,1.2,0xe8c040,'1'],[-2.4,.8,0xc8c8d0,'2'],[2.4,.5,0xb87a4a,'3']];
    pod.forEach(([x,h,c,n])=>{B(2.2,h,1.6,0xf4f4f6,x,h/2,-3.2);B(2.22,.1,1.62,c,x,h-.05,-3.2,{ns:true});k.sign(n,x,h/2,-2.38,.6,.6,'#14141a','#'+c.toString(16).padStart(6,'0'),40)});
    k.npc(-2.4,-3.2,0,'wave',true,40,GKSUIT(0x14141a));k.npc(2.4,-3.2,0,'wave',false,38,GKSUIT(0x2a2a3a));
    /* 금메달 반짝 */
    const medal=SPH(k,.1,0xe8c040,0,2.75,-2.95,0x605000);
    /* 국기 3개 (가운데 태극기가 가장 높이) */
    const flags=[];[[0,3.6,'kr'],[-3.4,3.2,'fr'],[3.4,3.1,'jp']].forEach(([x,y,t])=>{B(.06,y,.06,0xc8c8d0,x,y/2,zb+1.2,{ns:true});canvasPlane(1.5,1,150,100,(c,w,h)=>{c.fillStyle='#fafafa';c.fillRect(0,0,w,h);if(t==='kr'){c.fillStyle='#c8302a';c.beginPath();c.arc(w/2,h/2,26,PI,0);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(w/2,h/2,26,0,PI);c.fill();c.fillStyle='#14141a';for(const [px,py] of[[.18,.22],[.82,.22],[.18,.78],[.82,.78]])c.fillRect(w*px-6,h*py-9,12,18)}else if(t==='fr'){c.fillStyle='#2a4a9a';c.fillRect(0,0,w/3,h);c.fillStyle='#c8302a';c.fillRect(w*2/3,0,w/3,h)}else{c.fillStyle='#c8302a';c.beginPath();c.arc(w/2,h/2,26,0,PI*2);c.fill()}},k.root,x+.8,y-.6,zb+1.2);flags.push(k.root.children[k.root.children.length-1])});
    /* 작품 모델 3명 (조각 같은 머리) — 시상대 옆 */
    const sculpt=[];[[-6.6,0xd8b070],[-5.2,0x8a2a3a],[6,0x6ab0d8]].forEach(([x,c],i)=>{k.npc(x,-2.6,0,'idle',false,24,GKOUT(0x14141a,0x14141a,{skirt:true}));const h=k.M(new THREE.TorusKnotGeometry(.24,.08,60,8),c,x,2.3,-2.66,0x101010);h.scale.set(1,1.2,.8);sculpt.push(h)});
    /* 대형 LED 무대 배경 */
    const st={t:0};canvasPlane(22,6,1100,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#1a0a2a');g.addColorStop(.5,'#2a1a4a');g.addColorStop(1,'#0a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<30;i++){c.fillStyle=`rgba(232,192,64,${.2+.3*Math.abs(Math.sin(st.t+i))})`;c.beginPath();c.arc((i*137)%w,(i*71)%h,3,0,PI*2);c.fill()}
      c.fillStyle='#e8c040';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('WORLD HAIR CUP 2040 · PARIS',w/2,110);c.fillStyle='#f4f4f6';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText('🥇 GOLD — KOREA',w/2,180)},k.root,0,4,zb+.06);const bg=CPS[CPS.length-1];
    /* 관객 · 카메라 플래시 */
    const aud=[];for(let r=0;r<3;r++)for(let i=0;i<18;i++)aud.push({x:-11.9+i*1.4,z:2.6+r*1.5,yaw:PI,top:[0x14141a,0xf4f4f6,0x3a3a46,0x8a2a3a][(i+r)%4],bottom:0x2a2a32,ph:i*.4+r});PEOPLE(k,aud,{anim:'cheer'});
    const fl=[];for(let i=0;i<10;i++)fl.push(G(k,.14,.14,.06,0xffffff,-9+i*2,2,2));
    for(const x of[-8,0,8]){B(.4,.4,.4,0x14141a,x,9,0,{ns:true});k.lamp(x,8,-2,0xfff0d0,1.3,14)}
    GCONF(k,{n:220,x:0,w:18,z:-2,d:8,h:10,pal:[0xe8c040,0xc8c8d0,0xffffff]});
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)%2===0)bg.run();medal.rotation.y=T*2;sculpt.forEach((s,i)=>s.rotation.y=T*.6+i);fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*2.7)>.9);flags.forEach((f,i)=>f.rotation.y=Math.sin(T*2+i)*.15)});GFIN(k)});
})();
