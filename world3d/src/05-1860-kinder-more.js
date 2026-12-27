/* ===== 👶 어린이집 교사 단계 장면 10개 (보조 → 담임 → 주임 → 원장 → 재단 이사장) =====
 * 1   kinder_nap 낮잠 시간 · kinder_lunch 점심 배식과 양치
 * 1-2 kinder_rainy 비 오는 날 장화 물웅덩이 놀이
 * 2-3 kinder_recital 재롱잔치 무대
 * 3   kinder_farm 동물농장 현장 학습
 * 3-4 kinder_fire_drill 소방 대피 훈련
 * 4   kinder_my_open 내 어린이집 개원식
 * 4-5 kinder_christmas 크리스마스 산타 잔치 (공들인 장면)
 * 5   kinder_foundation 재단 본부 이사회 · kinder_union_entrance 재단 연합 입학식
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('kinder-more scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const TEACH=c=>GKOUT(c||0xf4c8d8,0x3a4a6a,{jacket:c||0xf4c8d8});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const kid=(k,x,z,yaw,pose,i,out)=>addNpc(k.o,x,z,yaw,{pose:pose||'idle',age:6,male:i%2===0,scale:.6,outfit:out||GKOUT(PAL[i%8],[0x3a4256,0x5a6a98][i%2],{skirt:i%2===1})});
  const kidRun=(k,path,i,d,sp,out)=>addNpc(k.o,0,0,0,{path,sp:sp||1.4,d:d||0,age:6,male:i%2===0,scale:.6,outfit:out||GKOUT(PAL[i%8],0x3a4256)});
  const garland=(k,x0,x1,y,z,n,cols)=>{const out=[];for(let i=0;i<n;i++){const u=i/(n-1),x=x0+(x1-x0)*u,yy=y-Math.sin(u*PI)*.35;out.push(G(k,.12,.16,.04,cols[i%cols.length],x,yy,z))}return out};

  /* ---------- 1: 낮잠 시간 — 블라인드 내린 방, 줄지어 깐 이불, 토닥토닥, 떠다니는 음표 ---------- */
  W(()=>{const k=init(GK('kinder_nap',14,11,3.6,0xe8d8b8,0xd8e4f0,0xa8b8c8,'wood',{pos:[5,4.4,6.6],look:[-.6,.4,-1.2]},{hemi:.45,sun:.15},0x8aa0b8,{x:-.2,y:0,z:-.3,yaw:-PI*.6,h:.4}));const{B,M,zb}=k;B(.55,.36,.55,0xe8b84a,-.2,.18,-.3);
    /* 블라인드 친 창 · 은은한 무드등 · 별 모빌 */
    for(let i=0;i<3;i++){const x=-4+i*4;k.win(x,2,zb+.2,2.2,1.4,0x6a88a8);for(let j=0;j<9;j++)B(2.2,.06,.04,0xe8e0d0,x,1.36+j*.16,zb+.32,{ns:true})}
    CYL(k,.18,.22,.3,0xf4f0e8,5.4,.95,-3.2);SPH(k,.2,0xffe0a0,5.4,1.25,-3.2,0x806030);k.lamp(5.4,1.3,-3.2,0xffc880,1.2,8);B(.5,.8,.5,0xd8c8a8,5.4,.4,-3.2);
    const mob=new THREE.Group();mob.position.set(-1,3.2,-1);k.root.add(mob);for(let i=0;i<6;i++){const a=i/6*PI*2;const s=new THREE.Mesh(new THREE.OctahedronGeometry(.12),new THREE.MeshBasicMaterial({color:[0xffe87a,0xfff4c8,0xbfe4ff][i%3]}));s.position.set(Math.cos(a)*.6,-.4-(i%2)*.2,Math.sin(a)*.6);mob.add(s)}
    /* 이불 두 줄 + 잠든 아이들 (누운 자세 대신 엎드린 이불 혹 모양) */
    const humps=[];
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-4.6+i*1.5,z=-2.6+r*2.4,c=PAL[(i+r*3)%8];
      B(1.1,.06,1.7,0xf4f0f8,x,.04,z,{ns:true});B(.6,.12,.36,0xfafaff,x,.1,z-.6,{ns:true});
      const b=B(1,.2,1.1,c,x,.16,z+.2);b.material=b.material.clone();b.material.color.lerp(new THREE.Color(0xffffff),.35);
      SPH(k,.17,[0x2b1d14,0x3a2418,0x151517][i%3],x,.24,z-.56);humps.push({b,ph:i*.7+r})}
    /* 잠 안 자는 아이 한 명(일어나 앉아 있다) — 내가 토닥이는 아이 */
    kid(k,.7,-.1,PI*.6,'sit',3);
    /* 낮잠 이불장 · 기저귀 선반 · 시계 */
    B(1.6,1.8,.6,0xe8d8c0,-6,.9,1.4);for(let j=0;j<3;j++)for(let i=0;i<3;i++)B(.45,.14,.5,PAL[(i+j*3)%8],-6.5+i*.5,.3+j*.55,1.4);
    canvasPlane(.5,.5,100,100,(c,w,h)=>{c.fillStyle='#fffaf0';c.beginPath();c.arc(50,50,46,0,PI*2);c.fill();c.strokeStyle='#8aa0b8';c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(50,50);c.lineTo(50,20);c.moveTo(50,50);c.lineTo(28,60);c.stroke()},k.root,0,2.9,zb+.08);
    k.sign('쉿! 낮잠 시간 (1:00 ~ 2:30)',0,3.3,zb+.08,3.6,.36,'#4a5a7a','#e8eef8',22);
    k.npc(-5,-2.2,PI*.3,'sit',false,27,TEACH(0xc8d8f0));
    /* 떠다니는 음표 (자장가) */
    const notes=[];for(let i=0;i<5;i++){const n=canvasPlane(.3,.3,60,60,(c,w,h)=>{c.fillStyle='#fff4c8';c.font='bold 48px sans-serif';c.fillText(i%2?'♪':'♫',8,50)},k.root,0,0,0);notes.push(k.root.children[k.root.children.length-1])}
    k.ticks.push(T=>{mob.rotation.y=T*.25;humps.forEach(h=>{h.b.scale.y=1+Math.sin(T*1.6+h.ph)*.12});
      notes.forEach((n,i)=>{const u=(T*.18+i/5)%1;n.position.set(.2+Math.sin(u*6+i)*.4,.9+u*2,-.3-u*.6);n.material.opacity=1-u;n.material.transparent=true})});GFIN(k)});

  /* ---------- 1: 점심 배식과 양치 — 꼬마 식탁, 식판, 흘린 국, 줄 선 칫솔 컵 ---------- */
  W(()=>{const k=init(GK('kinder_lunch',15,11,3.6,0xf0e4c8,0xfff4e0,0xe8b878,'wood',{pos:[5.4,4.4,7],look:[-.8,.6,-1.2]},{hemi:1,sun:.5},0xfff4e0,{x:1.6,y:0,z:-2.4,yaw:-PI*.3}));const{B,M,zb}=k;
    /* 배식대: 밥솥 · 국통 · 반찬통 (김이 오른다) */
    B(3.6,.8,.8,0xd8d8e0,2.4,.4,-3.4);CYL(k,.35,.35,.45,0xc8c8d0,1.2,1.02,-3.4);CYL(k,.32,.3,.4,0xe87a3a,2.2,1,-3.4);for(let i=0;i<3;i++)B(.4,.16,.3,0xf4f4f6,3.1+i*.45,.88,-3.4);
    const steam=[];for(let i=0;i<8;i++)steam.push(G(k,.08,.08,.08,0xffffff,1.2+(i%2),1.3,-3.4));
    /* 꼬마 식탁 2개 + 꼬마 의자 + 식판 + 아이들 */
    const spill=[];
    for(let t=0;t<2;t++){const tx=-3.2+t*3.6,tz=-.4;B(2.4,.06,1.2,[0xffd447,0x8ad0ff][t],tx,.5,tz);for(const [dx,dz] of[[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]])B(.06,.48,.06,0xf4f4f6,tx+dx,.24,tz+dz,{ns:true});
      for(let i=0;i<4;i++){const sx=tx-.75+(i%2)*1.5,sz=tz+(i<2?-.85:.85);B(.36,.26,.36,PAL[(i+t*4)%8],sx,.13,sz);
        B(.42,.03,.3,0xe8e8ee,sx,.55,tz+(i<2?-.32:.32),{ns:true});SPH(k,.06,0xffffff,sx-.1,.59,tz+(i<2?-.32:.32));SPH(k,.05,0xe87a3a,sx+.1,.58,tz+(i<2?-.32:.32));
        kid(k,sx,sz,i<2?0:PI,'sit',i+t*4)}}
    B(.3,.005,.2,0xe87a3a,-2.6,.535,-.1,{ns:true});   // 흘린 국
    /* 양치 코너: 이름표 칫솔 컵 줄 · 작은 세면대 · 줄 선 아이 */
    B(3,.7,.6,0xbfe4ff,-5.2,.35,zb+.5);for(let i=0;i<2;i++){CYL(k,.22,.18,.08,0xf4f4f6,-6+i*1.4,.74,zb+.5);B(.04,.2,.04,0xc8c8d0,-6+i*1.4,.86,zb+.36,{ns:true})}
    for(let i=0;i<10;i++){CYL(k,.07,.06,.16,PAL[i%8],-6.4+i*.3,1.5,zb+.15);B(.02,.2,.02,0xf4f4f6,-6.4+i*.3,1.66,zb+.15,{ns:true})}B(3.2,.04,.2,0xe8b878,-5,1.4,zb+.15,{ns:true});
    kid(k,-5.4,zb+1.2,PI,'idle',1);kid(k,-4.6,zb+1.4,PI,'idle',6);
    /* 메뉴판 · 앞치마 선생님 · 행주 */
    canvasPlane(2,1.2,200,120,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#e8b878';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#8a5a2a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('오늘의 점심',50,28);c.font="18px 'Malgun Gothic',sans-serif";['🍚 현미밥','🥣 미역국','🍗 닭조림','🥬 시금치나물'].forEach((t,i)=>c.fillText(t,24,54+i*18))},k.root,4.8,2.2,zb+.06);
    k.npc(3.4,-2.6,PI*.9,'idle',false,34,GKOUT(0xf4f4f6,0x3a4a6a,{jacket:0xffb8c8}));
    balloon('잘 먹겠습니다!',k.root,-3.95,1.3,-1.25,{who:k.o});
    k.ticks.push(T=>{steam.forEach((s,i)=>{const u=(T*.5+i/8)%1;s.position.y=1.3+u*1.2;s.position.x=(i%2?2.2:1.2)+Math.sin(u*6+i)*.1;s.scale.setScalar(1+u*1.5);s.visible=u<.9})});GFIN(k)});

  /* ---------- 1~2: 비 오는 날 장화 놀이 — 마당 물웅덩이, 우비·장화, 튀는 물방울, 우산 ---------- */
  W(()=>{const k=init(GK('kinder_rainy',24,18,8,0x7a8a6a,0xb8c8d8,0x6a7a6a,'stone',{pos:[9,5.4,10.6],look:[-1,.6,-1]},{hemi:.7,sun:.25},0x9aaabb,{x:2,y:0,z:1.6,yaw:-PI*.75}));const{B,M}=k;OPEN(k,'#7a8a9a','#c8d0d8');
    B(24,.02,18,0x8a9a6a,0,.01,0,{ns:true});
    /* 어린이집 건물 + 처마 */
    {const g=new THREE.Group();g.position.set(-2,0,-6.6);k.root.add(g);const s=Bx(g);s(14,3.4,3,0xfff0d8,0,1.7,0);s(14.6,.3,4,0xe8603a,0,3.5,.4);for(let i=0;i<5;i++)s(1.6,1.2,.04,0xbfe4ff,-5.4+i*2.6,2,1.52,{ns:true});
      canvasPlane(4.4,.6,440,60,(c,w,h)=>{c.fillStyle='#fff4e0';c.fillRect(0,0,w,h);c.fillStyle='#e8603a';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🌈 무지개 어린이집',w/2,44)},g,0,3.05,1.53)}
    /* 물웅덩이 (잔물결) */
    const pools=[];for(const [x,z,r] of[[-3,1,1.4],[1.5,-.6,1.1],[-.4,3.4,1]]){const p=new THREE.Mesh(new THREE.CircleGeometry(r,28),new THREE.MeshLambertMaterial({color:0x6a8ab0,transparent:true,opacity:.85}));p.rotation.x=-PI/2;p.position.set(x,.03,z);k.root.add(p);
      for(let j=0;j<2;j++){const ring=new THREE.Mesh(new THREE.RingGeometry(.1,.14,20),new THREE.MeshBasicMaterial({color:0xd8e8ff,transparent:true}));ring.rotation.x=-PI/2;ring.position.set(x+(j?.4:-.3),.04,z+(j?-.2:.3));k.root.add(ring);pools.push({ring,ph:j*.5+x})}}
    /* 우비 입고 첨벙첨벙 뛰는 아이들 */
    const RAIN=[0xffd447,0xff6a8a,0x6ab0ff,0x7ad07a,0xff9a4a,0xc88ae8];
    const jumpers=[];for(let i=0;i<6;i++){const [x,z]=[[-3.4,.6],[-2.4,1.5],[1.2,-.9],[2,-.2],[-.8,3.1],[0,3.8]][i];const n=kid(k,x,z,PI*(i%2?.2:-.3),'cheer',i,GKOUT(RAIN[i],RAIN[i],{jacket:RAIN[i],cap:RAIN[i]}));jumpers.push({n,ph:i*.9,x,z})}
    /* 장화 줄 · 우산 쓴 선생님 · 빨랫줄 우비 */
    for(let i=0;i<8;i++){B(.16,.3,.24,RAIN[i%6],-7+i*.4,.15,-4.4);}
    k.npc(-6,2,PI*.4,'idle',false,40,TEACH(0xa8d0e8));{const u=new THREE.Mesh(new THREE.ConeGeometry(.9,.45,10),new THREE.MeshLambertMaterial({color:0xff8ab8}));u.position.set(-6,2.4,2);k.root.add(u);B(.03,.8,.03,0x3a3a42,-6,1.9,2,{ns:true})}
    {const u=new THREE.Mesh(new THREE.ConeGeometry(.6,.3,8),new THREE.MeshLambertMaterial({color:0x6ab0ff}));u.position.set(1.4,1.25,-.8);k.root.add(u)}
    /* 미끄럼틀 · 모래놀이터 (비에 젖은) */
    B(.1,1.6,.1,0xe8603a,6,.8,-2,{ns:true});B(.1,1.6,.1,0xe8603a,6.8,.8,-2,{ns:true});B(.9,.08,.9,0xffd447,6.4,1.6,-2);const sl=B(.8,.06,2.6,0x6ab0ff,6.4,.85,-.6);sl.rotation.x=-.6;
    B(3,.2,3,0xd8c0a0,8,.1,3,{ns:true});
    /* 빗줄기 · 처마 물방울 */
    const rain=[];for(let i=0;i<180;i++)rain.push(G(k,.015,.45,.015,0xd8e4f4,((i*37)%22)-11,((i*13)%8),((i*29)%16)-7));
    k.ticks.push(T=>{rain.forEach((r,i)=>{r.position.y=8-((T*12+i*.41)%8)});pools.forEach(p=>{const u=(T*.8+p.ph)%1;p.ring.scale.setScalar(1+u*6);p.ring.material.opacity=1-u});
      jumpers.forEach(j=>{const h=Math.abs(Math.sin(T*3.2+j.ph));j.n&&j.n.position&&(j.n.position.y=h*.25)})});GFIN(k)});

  /* ---------- 2~3: 재롱잔치 — 작은 무대, 동물 머리띠, 객석 가득한 부모님 휴대폰 불빛 ---------- */
  W(()=>{const k=init(GK('kinder_recital',22,16,6,0x8a5a3a,0xf4ead8,0xc8a060,'wood',{pos:[0,4.6,10.4],look:[0,1.6,-2.6]},{hemi:.6,sun:.25},0x2a2a3a,{x:-4.2,y:.5,z:-3.2,yaw:PI*.15}));const{B,M,zb}=k;
    /* 무대 + 커튼 + 현수막 */
    B(12,.5,5,0x8a5a32,0,.25,-4.4);for(let i=0;i<8;i++){B(.8,5.4,.2,0xd83a5a,-6.6+i*.3,2.7,zb+.6,{ns:true});B(.8,5.4,.2,0xd83a5a,4.5+i*.3,2.7,zb+.6,{ns:true})}
    canvasPlane(8,1,800,100,(c,w,h)=>{c.fillStyle='#ffd447';c.fillRect(0,0,w,h);c.fillStyle='#d83a5a';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🐰 해님반 재롱잔치 🐻',w/2,70)},k.root,0,4.6,zb+.3);
    /* 무대 배경: 숲 그림 */
    canvasPlane(9,3.4,900,340,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9ad8ff');g.addColorStop(1,'#d8f4c8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe066';c.beginPath();c.arc(780,70,50,0,PI*2);c.fill();
      for(let i=0;i<9;i++){const x=40+i*105;c.fillStyle='#7a5a3a';c.fillRect(x+30,200,20,140);c.fillStyle=['#5ab05a','#4a9a4a','#6ac06a'][i%3];c.beginPath();c.arc(x+40,190,60,0,PI*2);c.fill()}},k.root,0,2.3,zb+.2);
    /* 동물 머리띠 아이들 (율동) */
    const EARS=[[0xf4f4f6,'rab'],[0x8a5a3a,'bear'],[0xffb040,'cat'],[0xf4f4f6,'rab'],[0x8a5a3a,'bear'],[0xffb040,'cat'],[0xf4f4f6,'rab']];
    const dancers=[];for(let i=0;i<7;i++){const x=-3+i*1,z=-4.2+(i%2)*.6;const n=kid(k,x,z,0,'cheer',i,GKOUT([0xf4f4f6,0x8a5a3a,0xffb040][i%3],0x3a4256));
      const ec=EARS[i][0],tall=EARS[i][1]==='rab';const e1=B(.08,tall?.34:.14,.06,ec,x-.12,1.32+(tall?.1:0),z,{ns:true}),e2=B(.08,tall?.34:.14,.06,ec,x+.12,1.32+(tall?.1:0),z,{ns:true});dancers.push({n,e:[e1,e2],x,i,y0:1.32+(tall?.1:0)})}
    /* 무대에 안 오르겠다고 우는 아이 (주임인 내가 달래는 아이) */
    kid(k,-4.6,-3.2,PI*.2,'idle',4,GKOUT(0xffb8c8,0x3a4256,{skirt:true}));
    /* 객석: 부모님 + 휴대폰 불빛 */
    const par=[];for(let r=0;r<3;r++)for(let i=0;i<11;i++)par.push({x:-7.5+i*1.5,z:2+r*1.6,yaw:PI,top:[0x3a3a46,0xf4f4f6,0x6a8ab8,0xd8a8c8,0x8a6a4a][(i+r)%5],bottom:0x2a2a32,ph:i*.4+r});PEOPLE(k,par,{anim:'cheer'});
    const phones=[];for(let i=0;i<14;i++)phones.push(G(k,.14,.24,.02,0xd8f0ff,-7.4+((i*7)%11)*1.5,2.2,2.6+((i*3)%3)*1.6-.4));
    /* 조명 */
    const spots=[];for(const x of[-4,0,4]){B(.3,.3,.4,0x14141a,x,5.6,0,{ns:true});spots.push(k.lamp(x,5,-2.6,[0xffd0e0,0xfff4c8,0xc8e8ff][(x+4)/4],1.2,9))}
    k.ticks.push(T=>{dancers.forEach(d=>{const s=Math.sin(T*4+d.i*.6);d.e.forEach((e,j)=>{e.position.y=d.y0+Math.abs(s)*.12;e.rotation.z=(j?-1:1)*.2*s})});phones.forEach((p,i)=>p.visible=Math.sin(T*.7+i*1.3)>-.4);spots.forEach((l,i)=>l.intensity=1+Math.sin(T*2+i*2)*.4)});GFIN(k)});

  /* ---------- 3: 동물농장 현장 학습 — 노란 버스, 줄 서서 걷는 아이들, 토끼 우리·염소·병아리 ---------- */
  W(()=>{const k=init(GK('kinder_farm',30,22,10,0x7ab05a,0x9ad0f0,0x6a8a4a,'stone',{pos:[11,6,13],look:[-1,1,-1]},{hemi:1,sun:.75},0x9ad0f0,{x:3,y:0,z:3.2,yaw:-PI*.6}));const{B,M}=k;OPEN(k,'#6ab8f0','#f4f8e8');
    B(30,.02,22,0x8ac06a,0,.01,0,{ns:true});B(4,.03,22,0xd8c09a,4.6,.02,0,{ns:true});
    /* 나무 울타리 + 축사 */
    for(let i=0;i<14;i++){B(.12,1,.12,0xc8a060,-12+i*1,.5,-2.6,{ns:true})}B(13,.1,.08,0xc8a060,-5.5,.8,-2.6,{ns:true});B(13,.1,.08,0xc8a060,-5.5,.4,-2.6,{ns:true});
    {const g=new THREE.Group();g.position.set(-6,0,-8);k.root.add(g);const s=Bx(g);s(8,3.4,4,0xc83a2a,0,1.7,0);s(8.4,.2,4.4,0xf4f4f6,0,3.5,0);const r=s(8.6,.2,2.6,0x5a3a2a,0,4.2,-1);r.rotation.x=.5;const r2=s(8.6,.2,2.6,0x5a3a2a,0,4.2,1);r2.rotation.x=-.5;s(2,2.4,.06,0xf4f4f6,0,1.2,2.02,{ns:true});s(.08,2.4,.08,0xc83a2a,0,1.2,2.04,{ns:true})}
    /* 염소 · 양 (풀 뜯기) */
    const anims=[];const animal=(x,z,c,s,horn)=>{const g=new THREE.Group();g.position.set(x,0,z);k.root.add(g);const b=Bx(g);b(1*s,.6*s,.5*s,c,0,.7*s,0);for(const [dx,dz] of[[-.35,-.18],[.35,-.18],[-.35,.18],[.35,.18]])b(.1*s,.45*s,.1*s,0x3a3a3a,dx*s,.22*s,dz*s,{ns:true});const h=new THREE.Group();h.position.set(.55*s,.9*s,0);g.add(h);Bx(h)(.36*s,.32*s,.3*s,c,.1*s,0,0);if(horn){Bx(h)(.05,.2,.05,0x8a7a6a,0,.22*s,-.08,{ns:true});Bx(h)(.05,.2,.05,0x8a7a6a,0,.22*s,.08,{ns:true})}anims.push({g,h,ph:x+z});return g};
    animal(-9,-5,0xf4f4f6,1,true).rotation.y=.6;animal(-6.6,-4.4,0xe8e4d8,1.2,false).rotation.y=-.8;animal(-3.8,-5.4,0x8a6a4a,1,true).rotation.y=2.2;animal(-2,-4,0xf4f4f6,.9,false).rotation.y=1.2;
    /* 토끼 우리 · 병아리 상자 (아이들이 쪼그려 앉아 본다) */
    B(3,.1,2,0xc8a060,-2.6,.05,2.6,{ns:true});for(let i=0;i<10;i++)B(.04,.8,.04,0x8a8a92,-4.1+(i%5)*.75,.4,i<5?1.6:3.6,{ns:true});
    const bun=[];for(let i=0;i<4;i++){const x=-3.6+i*.6,z=2.4+(i%2)*.4;SPH(k,.18,[0xf4f4f6,0xd8c8b8,0x5a4a3a,0xf4f4f6][i],x,.18,z);const e=B(.05,.2,.05,0xf4e4e4,x,.42,z,{ns:true});bun.push({e,ph:i,x,z})}
    B(1.4,.4,1,0xc8a060,1.2,.2,4.8);const chicks=[];for(let i=0;i<7;i++)chicks.push(SPH(k,.08,0xffe040,.7+(i%4)*.3,.46,4.5+Math.floor(i/4)*.4,0x403000));
    for(let i=0;i<5;i++)kid(k,-3.4+i*.6,1.2,PI*1,'idle',i);
    for(let i=0;i<3;i++)kid(k,.6+i*.6,5.6,PI,'cheer',i+5);
    /* 길을 따라 손잡고 걷는 줄 (가이드 줄) */
    for(let i=0;i<6;i++)kidRun(k,[[4.6,10],[4.6,-9],[3.6,-9],[3.6,10]],i,i*.9,1,GKOUT(0xffd447,0x3a4256,{cap:0xffd447}));
    /* 노란 어린이 버스 */
    {const g=new THREE.Group();g.position.set(12,0,-7);g.rotation.y=PI/2;k.root.add(g);const s=Bx(g);s(7,2.4,2.4,0xffd447,0,1.5,0);s(7.02,.3,2.42,0x14141a,0,.8,0,{ns:true});for(let i=0;i<5;i++)s(.9,.8,.04,0xbfe4ff,-2.4+i*1.2,2,1.22,{ns:true});
      for(const x of[-2.2,2.2])for(const z of[-1.2,1.2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.3,16),new THREE.MeshLambertMaterial({color:0x2a2a32}));w.rotation.x=PI/2;w.position.set(x,.45,z);g.add(w)}
      canvasPlane(3,.5,300,50,(c,w,h)=>{c.fillStyle='#ffd447';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('어린이 보호 차량',10,36)},g,0,1.3,1.22)}
    k.sign('꼬꼬 동물농장 · 만지기 체험장',-6,2.4,-2.5,5,.5,'#5a3a1a','#ffe8a0',26);
    k.npc(-1,1,PI*.8,'idle',true,50,GKOUT(0x6a8a4a,0x3a3a42,{cap:0xc8a060}));   // 농장 아저씨
    k.ticks.push(T=>{anims.forEach(a=>{a.h.rotation.z=-.3-Math.abs(Math.sin(T*1.2+a.ph))*.5});bun.forEach(b=>{b.e.rotation.z=Math.sin(T*3+b.ph)*.3});chicks.forEach((c,i)=>{c.position.y=.46+Math.abs(Math.sin(T*6+i))*.05})});GFIN(k)});

  /* ---------- 3~4: 소방 대피 훈련 — 비상벨, 손수건으로 입 막고 낮게 줄지어 나오는 아이들, 소방차와 물줄기 ---------- */
  W(()=>{const k=init(GK('kinder_fire_drill',30,22,10,0x9a9a92,0x9ac8e8,0x6a6a62,'stone',{pos:[11,6.4,12.6],look:[-1,1.2,-1.6]},{hemi:1,sun:.7},0x9ac8e8,{x:2.4,y:0,z:1.8,yaw:-PI*.7}));const{B,M}=k;OPEN(k,'#6ab0e8','#f0f4f8');
    B(30,.02,22,0xc8c0b0,0,.01,0,{ns:true});
    /* 어린이집 건물 (연기 효과) */
    const BX=-5,BZ=-6.4;{const g=new THREE.Group();g.position.set(BX,0,BZ);k.root.add(g);const s=Bx(g);s(12,5,4,0xfff0d8,0,2.5,0);s(12.4,.3,4.4,0x3a8ad8,0,5.15,0);for(let r=0;r<2;r++)for(let i=0;i<5;i++)s(1.4,1.1,.04,0xbfe4ff,-4.6+i*2.3,1.6+r*2.2,2.02,{ns:true});s(1.8,2.4,.06,0x3a8a4a,4.6,1.2,2.02,{ns:true});
      canvasPlane(.8,.5,80,50,(c,w,h)=>{c.fillStyle='#2a9a4a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.fillText('🏃',20,40)},g,4.6,2.7,2.05)}
    const smoke=[];for(let i=0;i<12;i++)smoke.push(k.M(new THREE.SphereGeometry(.5,10,8),0xb8b8c0,BX-3,4,BZ+2.2,0,.5));
    /* 비상벨 */
    const bell=G(k,.3,.3,.06,0xff2a2a,BX+3.2,2.4,BZ+2.05);
    /* 출구에서 줄지어 나오는 아이들 (몸을 낮추고 손수건) */
    for(let i=0;i<9;i++)kidRun(k,[[BX+4.6,BZ+2.4],[BX+4.6,BZ+5],[1,0],[-2,3.6],[-6,4]],i,i*.8,1.1,GKOUT(PAL[i%8],0x3a4256,{cap:0xffd447}));
    /* 운동장 집결지: 먼저 나온 아이들이 앉아 있다 + 인원 점검 */
    for(let i=0;i<8;i++)kid(k,-8+(i%4)*.7,4.2+Math.floor(i/4)*.8,PI*.1,'sit',i);
    canvasPlane(1.4,1.8,140,180,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('인원 점검',8,22);for(let i=0;i<8;i++){c.fillStyle='#8a8a8a';c.fillRect(8,36+i*18,w-16,1);c.fillStyle='#2a9a4a';c.fillText('✓',w-24,48+i*18)}},k.root,-4.2,1.4,4.8,-PI*.2);
    k.npc(-4.6,5,PI*.8,'idle',false,38,TEACH(0xffd8a8));
    k.sign('집결 장소',-7,2,3,1.8,.4,'#f4f4f6','#2a9a4a',26);B(.06,2,.06,0x5a5a62,-7,1,3,{ns:true});
    /* 소방차 + 물줄기 + 소방관 */
    {const g=new THREE.Group();g.position.set(7,0,-2);g.rotation.y=-PI*.15;k.root.add(g);const s=Bx(g);s(7,2.4,2.6,0xd82a2a,0,1.6,0);s(2.2,1.6,2.5,0xd82a2a,3.4,2.4,0);s(.04,1,2.2,0xbfe4ff,4.52,2.6,0,{ns:true});s(6,.2,.3,0xc8c8d0,-.5,3.1,0,{ns:true});
      for(const x of[-2.4,2.4])for(const z of[-1.3,1.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.32,18),new THREE.MeshLambertMaterial({color:0x2a2a32}));w.rotation.x=PI/2;w.position.set(x,.55,z);g.add(w)}
      canvasPlane(2.4,.5,240,50,(c,w,h)=>{c.fillStyle='#d82a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText('119 소방',10,38)},g,-1,1.8,1.32)}
    const lights=[G(k,.3,.2,.3,0xff2a2a,9.6,3.4,-2.6),G(k,.3,.2,.3,0x2a6aff,9.6,3.4,-1.6)];
    k.npc(3.6,-1,-PI*.75,'aim',true,35,GKOUT(0x3a3a42,0x3a3a42,{jacket:0xd8a82a,cap:0xd8a82a}));
    const jet=[];for(let i=0;i<20;i++)jet.push(G(k,.12,.12,.12,0xbfe4ff,0,0,0));
    k.ticks.push(T=>{bell.visible=Math.sin(T*12)>0;const f=Math.sin(T*8)>0;lights[0].visible=f;lights[1].visible=!f;
      smoke.forEach((s,i)=>{const u=(T*.15+i/12)%1;s.position.set(BX-3+Math.sin(i)*.5+u*1.5,4.6+u*4,BZ+1.4);s.scale.setScalar(.6+u*1.8);s.material.opacity=.6*(1-u)});
      jet.forEach((j,i)=>{const u=((T*1.4+i/20)%1);j.position.set(3.2-u*6,1.4+u*3.2-u*u*3.6,-1.4-u*3.6)})});GFIN(k)});

  /* ---------- 4: 내 어린이집 개원식 — 풍선 아치, 리본 커팅, 화환, 첫 원아와 학부모 ---------- */
  W(()=>{const k=init(GK('kinder_my_open',30,22,10,0xb8a888,0x9ad0f0,0x6a6a62,'stone',{pos:[0,6.6,15],look:[0,2.4,-2]},{hemi:1,sun:.75},0x9ad0f0,{x:0,y:0,z:-.6,yaw:0}));const{B,M}=k;OPEN(k,'#6ab8f0','#fff4e8');
    B(30,.02,22,0xd8c8a8,0,.01,0,{ns:true});
    /* 새 건물: 동화 같은 지붕 · 둥근 창 · 간판 */
    {const g=new THREE.Group();g.position.set(0,0,-6.6);k.root.add(g);const s=Bx(g);s(14,4.6,4,0xfff8ec,0,2.3,0);
      for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.ConeGeometry(1.9,2.2,4),new THREE.MeshLambertMaterial({color:PAL[i]}));r.position.set(-5.2+i*3.5,5.7,0);r.rotation.y=PI/4;g.add(r)}
      for(let i=0;i<4;i++){const w=new THREE.Mesh(new THREE.CircleGeometry(.6,24),new THREE.MeshLambertMaterial({color:0xbfe4ff}));w.position.set(-5.2+i*3.5,3,2.02);g.add(w)}
      s(2.4,2.6,.06,0xffd447,0,1.3,2.02,{ns:true});
      canvasPlane(7,.9,700,90,(c,w,h)=>{c.fillStyle='#fff8ec';c.fillRect(0,0,w,h);c.font="bold 60px 'Malgun Gothic',sans-serif";c.textAlign='center';const t='햇살나무 어린이집';const cols=['#e8403a','#e8883a','#d8b020','#3aa86a','#3a6ae8','#8a3ac8'];let x=w/2-c.measureText(t).width/2;c.textAlign='left';for(let i=0;i<t.length;i++){c.fillStyle=cols[i%6];c.fillText(t[i],x,68);x+=c.measureText(t[i]).width}},g,0,4.05,2.03)}
    /* 풍선 아치 */
    const balloons=[];for(let i=0;i<29;i++){const a=i/28*PI,x=Math.cos(a)*3.4,y=Math.sin(a)*3.4;balloons.push({m:SPH(k,.32,PAL[i%8],x,y+.2,-.2,0x1a1a1a),x,y})}
    /* 리본 커팅 줄 · 가위 · 나 · 내빈 */
    B(5.2,.08,.04,0xe8403a,0,1.1,.6,{ns:true});const bow=SPH(k,.18,0xe8403a,0,1.1,.62);bow.scale.x=1.8;
    for(let i=0;i<4;i++){const x=[-2.4,-1.2,1.2,2.4][i];k.npc(x,.9,PI,'idle',i%2===0,40+i*8,GKSUIT([0x2a2a3a,0x6a4a5a,0x2a3a5a,0x3a3a46][i]));B(.04,.02,.2,0xd8d8e0,x-.2,1.12,.75,{ns:true})}
    /* 축하 화환 */
    for(let i=0;i<6;i++){const x=i<3?-9+i*1.4:5.2+(i-3)*1.4;B(.06,2.4,.06,0x8a6a4a,x,1.2,-3.6,{ns:true});SPH(k,.55,[0xffffff,0xffb8c8,0xffe080][i%3],x,2.4,-3.5,0x2a1a1a);canvasPlane(.3,1.2,30,120,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.font="bold 18px 'Malgun Gothic'";['축','개','원'].forEach((t,j)=>c.fillText(t,6,30+j*36))},k.root,x,1.3,-3.4)}
    /* 첫 원아와 학부모 (손잡고) · 사진기자 */
    for(let i=0;i<8;i++){const xx=(i<4?-9:3.6)+(i%4)*1.5;kid(k,xx,3.2,PI*(i<4?.85:1.15),'cheer',i);k.npc(xx+.5,4,PI,'idle',i%2===0,33+i,GKOUT([0xf4f4f6,0xd8a8c8,0x6a8ab8,0x8a6a4a][i%4],0x3a3a46))}
    B(.4,.3,.3,0x14141a,7,1.6,5,{ns:true});k.npc(7,5.4,PI*1.1,'film',true,30,GKOUT(0x3a3a46,0x2a2a32));
    GCONF(k,{n:120,x:0,w:10,z:1,d:6,h:7,pal:[0xe8403a,0xffd447,0x3a6ae8,0x3aa86a,0xffffff]});
    k.ticks.push(T=>{balloons.forEach((b,i)=>{b.m.position.y=b.y+.2+Math.sin(T*1.5+i*.4)*.06});bow.rotation.z=Math.sin(T*2)*.15});GFIN(k)});

  /* ---------- 4~5: 크리스마스 산타 잔치 (공들인 장면) ----------
   * 눈 내리는 창밖 · 반짝이는 대형 트리 · 벽난로와 양말 · 썰매 탄 산타 등장 · 선물 · 종이 고리 장식 · 잠옷 입고 환호하는 아이들 */
  W(()=>{const k=init(GK('kinder_christmas',20,15,5.2,0x8a5a3a,0xfaf0e0,0xc89060,'wood',{pos:[0,5,10.6],look:[0,1.8,-2.6]},{hemi:.55,sun:.2},0x14203a,{x:-3.2,y:0,z:-1.2,yaw:PI*.25}));const{B,M,zb}=k;
    /* 바닥 러그 · 벽 아래 판넬 */
    {const r=new THREE.Mesh(new THREE.CylinderGeometry(5,5,.02,48),new THREE.MeshLambertMaterial({color:0xb83a3a}));r.position.set(0,.02,-.6);k.root.add(r);const r2=new THREE.Mesh(new THREE.RingGeometry(4.4,4.6,48),new THREE.MeshBasicMaterial({color:0xf4e0a0}));r2.rotation.x=-PI/2;r2.position.set(0,.04,-.6);k.root.add(r2)}
    B(20,1,.08,0x8a5a3a,0,.5,zb+.06,{ns:true});
    /* 창밖 밤 풍경 + 눈 */
    for(const x of[-6.2,6.2]){B(3.2,2.6,.1,0x3a2a1a,x,2.9,zb+.08);canvasPlane(3,2.4,300,240,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1430');g.addColorStop(1,'#2a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f4f8ff';c.beginPath();c.arc(230,60,26,0,PI*2);c.fill();c.fillStyle='#eaf2ff';c.beginPath();c.moveTo(0,h);c.quadraticCurveTo(w/2,h-70,w,h-20);c.lineTo(w,h);c.fill();
      c.fillStyle='#1a4a2a';for(const tx of[40,120,200]){c.beginPath();c.moveTo(tx,h-40);c.lineTo(tx+24,h-110);c.lineTo(tx+48,h-40);c.fill()}c.fillStyle='#fff';for(let i=0;i<40;i++)c.fillRect((i*67)%w,(i*41)%h,2,2)},k.root,x,2.9,zb+.15);B(3.2,.08,.1,0x3a2a1a,x,2.9,zb+.18,{ns:true});B(.08,2.6,.1,0x3a2a1a,x,2.9,zb+.18,{ns:true});B(3.4,.2,.4,0xf4f8ff,x,1.62,zb+.25)}
    const flakes=[];for(let i=0;i<40;i++){const x=(i%2?-6.2:6.2)+((i*37)%28)/10-1.4;flakes.push({m:G(k,.05,.05,.02,0xffffff,x,3,zb+.2),x,ph:i*.37})}
    /* 대형 트리: 층층 원뿔 · 반짝이 전구 · 장식볼 · 별 */
    const TX=0,TZ=zb+1.8;CYL(k,.25,.3,.6,0x6a3a1a,TX,.3,TZ);
    for(let i=0;i<4;i++){const r=1.9-i*.42,y=1.1+i*.85;k.M(new THREE.ConeGeometry(r,1.4,24),[0x1a6a3a,0x1e7a40,0x22884a,0x269450][i],TX,y,TZ,0x041a08)}
    const bulbs=[];for(let i=0;i<46;i++){const t=i/46,y=.6+t*3.3,r=1.85*(1-t*.85),a=t*PI*12;bulbs.push({m:G(k,.09,.09,.09,[0xffe060,0xff5a5a,0x5ab0ff,0x7aff8a,0xff8ae8][i%5],TX+Math.cos(a)*r,y,TZ+Math.sin(a)*r),c:[0xffe060,0xff5a5a,0x5ab0ff,0x7aff8a,0xff8ae8][i%5],i})}
    for(let i=0;i<16;i++){const t=(i*.37)%1,y=.8+t*2.8,r=1.6*(1-t*.8)+.08,a=i*2.4;SPH(k,.12,[0xd83a3a,0xe8c040,0xc8c8d8,0x3a6ae8][i%4],TX+Math.cos(a)*r,y,TZ+Math.sin(a)*r,0x201010)}
    const star=new THREE.Mesh(new THREE.OctahedronGeometry(.32),new THREE.MeshBasicMaterial({color:0xffe060}));star.position.set(TX,4.5,TZ);k.root.add(star);const starL=k.lamp(TX,4.3,TZ+.4,0xffe8a0,1.2,8);
    k.lamp(TX,2,TZ+1.6,0xffd8a0,.9,8);
    /* 트리 밑 선물 더미 */
    const gifts=[];for(let i=0;i<12;i++){const a=i/12*PI*2,r=1.3+(i%3)*.35,s=.3+(i%3)*.12,x=TX+Math.cos(a)*r,z=TZ+.8+Math.sin(a)*r*.5;const b=B(s,s*.8,s,[0xd83a3a,0x3a6ae8,0xe8c040,0x3aa86a,0xe8608a,0x8a3ac8][i%6],x,s*.4,z);B(s+.01,.05,.08,0xffffff,x,s*.8+.005,z,{ns:true});B(.08,.05,s+.01,0xffffff,x,s*.8+.005,z,{ns:true});gifts.push(b)}
    /* 벽난로 + 불 + 양말 */
    const FX=7.4,FZ=-1;B(2.4,2.2,.8,0xb8604a,FX,1.1,FZ);B(2.6,.2,1,0xf4ead8,FX,2.25,FZ);B(1.4,1.1,.2,0x14141a,FX,.75,FZ+.32,{ns:true});
    const fire=[G(k,.5,.4,.1,0xff6a1a,FX,.5,FZ+.38),G(k,.3,.5,.1,0xffc040,FX,.55,FZ+.4)];const fireL=k.lamp(FX,.9,FZ+1.2,0xff9a4a,1.4,7);
    for(let i=0;i<5;i++){const x=FX-.9+i*.45;B(.2,.34,.1,[0xd83a3a,0x3aa86a,0xd83a3a,0x3a6ae8,0xd83a3a][i],x,1.9,FZ+.46);B(.22,.08,.12,0xffffff,x,2.06,FZ+.46,{ns:true});B(.16,.1,.1,[0xd83a3a,0x3aa86a,0xd83a3a,0x3a6ae8,0xd83a3a][i],x+.08,1.72,FZ+.46,{ns:true})}
    /* 종이 고리 장식 (천장 가장자리) */
    const chains=[...garland(k,-9.6,-.4,4.7,zb+.2,22,[0xd83a3a,0x3aa86a,0xe8c040]),...garland(k,.4,9.6,4.7,zb+.2,22,[0xd83a3a,0x3aa86a,0xe8c040])];
    canvasPlane(5,.6,500,60,(c,w,h)=>{c.fillStyle='#d83a3a';c.fillRect(0,0,w,h);c.fillStyle='#fff8e0';c.font="bold 32px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🎄 메리 크리스마스! 🎅',w/2,45)},k.root,-5.6,4.2,zb+.12);
    /* 산타 (원장님이 몰래 변장) + 썰매 + 선물 자루 */
    const santa=new THREE.Group();santa.position.set(3.4,0,-1);k.root.add(santa);{const s=Bx(santa);s(1.8,.5,1,0xb82a2a,0,.35,0);s(1.9,.1,.1,0xe8c040,0,.1,.5,{ns:true});s(1.9,.1,.1,0xe8c040,0,.1,-.5,{ns:true});const r=s(.1,.7,1,0xb82a2a,-.95,.6,0);r.rotation.z=.3;
      const sack=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10),new THREE.MeshLambertMaterial({color:0x8a5a3a}));sack.position.set(.6,.9,0);sack.scale.y=1.2;santa.add(sack)}
    const santaNpc=k.npc(3.2,-1,PI*-.05,'wave',true,58,GKOUT(0xd82a2a,0xd82a2a,{jacket:0xd82a2a,cap:0xd82a2a}));
    const beard=SPH(k,.2,0xffffff,3.2,1.3,-.82);beard.scale.set(1,1.3,.6);const hatBall=SPH(k,.08,0xffffff,3.2,2.05,-1);
    /* 잠옷 입은 아이들: 반원으로 앉아 환호 */
    const kids=[];for(let i=0;i<12;i++){const a=PI*.15+i/11*PI*.7,x=Math.cos(a)*4.6,z=-1+Math.sin(a)*3.4;kids.push(kid(k,x,z,face(x,z,1.6,-1.2),i%3===0?'cheer':'sit',i,GKOUT([0xffd0e0,0xc8e0ff,0xfff0b0,0xd0f0d0][i%4],[0xffd0e0,0xc8e0ff,0xfff0b0,0xd0f0d0][i%4])))}
    /* 루돌프 머리띠 선생님 · 캐럴 피아노 */
    k.npc(-6,1.6,PI*.7,'idle',false,30,TEACH(0x3aa86a));B(.1,.24,.06,0x8a5a3a,-6.12,1.95,1.6,{ns:true});B(.1,.24,.06,0x8a5a3a,-5.88,1.95,1.6,{ns:true});SPH(k,.06,0xff2a2a,-6,1.68,1.85,0x600000);
    B(1.8,1.1,.7,0x14141a,-8,.55,-2.6);B(1.7,.05,.3,0xf4f4f6,-8,1.12,-2.3,{ns:true});
    const notes=[];for(let i=0;i<4;i++){canvasPlane(.32,.32,64,64,(c,w,h)=>{c.fillStyle='#ffe8a0';c.font='bold 50px sans-serif';c.fillText(i%2?'♪':'♫',8,52)},k.root,0,0,0);notes.push(k.root.children[k.root.children.length-1])}
    /* 반짝이 가루 */
    GCONF(k,{n:90,x:0,w:14,z:-1,d:8,h:5,pal:[0xffe060,0xffffff,0xd83a3a,0x3aa86a]});
    k.ticks.push(T=>{
      bulbs.forEach(b=>{const on=Math.sin(T*3+b.i*1.7)>-.2;b.m.material.color.setHex(on?b.c:0x2a2a2a)});
      star.rotation.y=T*1.2;star.scale.setScalar(1+Math.sin(T*4)*.12);starL.intensity=1+Math.sin(T*4)*.4;
      fire.forEach((f,i)=>{f.scale.y=.8+Math.abs(Math.sin(T*(7+i*3)))*.6});fireL.intensity=1.2+Math.sin(T*11)*.3;
      flakes.forEach(f=>{const u=(T*.15+f.ph)%1;f.m.position.y=4.1-u*2.4;f.m.position.x=f.x+Math.sin(T+f.ph*5)*.1});
      santa.position.y=Math.abs(Math.sin(T*1.2))*.06;santa.rotation.z=Math.sin(T*1.2)*.02;
      chains.forEach((c,i)=>{c.position.y+=Math.sin(T*1.5+i*.5)*.0015});
      gifts.forEach((g,i)=>{if(i%4===0)g.rotation.y=Math.sin(T*2+i)*.08});
      notes.forEach((n,i)=>{const u=(T*.25+i/4)%1;n.position.set(-8+Math.sin(u*5+i)*.4,1.4+u*2.4,-2.4);n.material.transparent=true;n.material.opacity=1-u})});GFIN(k)});

  /* ---------- 5: 재단 본부 이사회 — 전국 어린이집 지도, 원마다 불이 켜지는 상황판, 긴 이사회 테이블 ---------- */
  W(()=>{const k=init(GK('kinder_foundation',22,14,5.4,0x6a5a4a,0xf4ece0,0xa88a60,'wood',{pos:[7.6,5.4,9.6],look:[-1,2,-2.6]},{hemi:.95,sun:.45},0xf4ece0,{x:-6.6,y:0,z:-1.8,yaw:PI*.5}));const{B,M,zb}=k;
    /* 대형 한반도 지도 + 원마다 깜빡이는 점 */
    const st={t:0};const SITES=[[.42,.2],[.36,.28],[.44,.3],[.5,.25],[.4,.38],[.46,.42],[.52,.4],[.38,.48],[.44,.55],[.5,.52],[.56,.5],[.4,.62],[.47,.66],[.55,.62],[.6,.58],[.43,.74],[.5,.78],[.58,.72],[.38,.86],[.62,.82]];
    canvasPlane(6.4,4,640,400,(c,w,h)=>{c.fillStyle='#0e1a30';c.fillRect(0,0,w,h);c.fillStyle='#2a4a6a';c.beginPath();c.moveTo(w*.42,h*.08);c.bezierCurveTo(w*.6,h*.1,w*.66,h*.4,w*.62,h*.6);c.bezierCurveTo(w*.66,h*.8,w*.56,h*.92,w*.44,h*.9);c.bezierCurveTo(w*.34,h*.88,w*.3,h*.6,w*.34,h*.42);c.bezierCurveTo(w*.3,h*.2,w*.36,h*.1,w*.42,h*.08);c.fill();
      c.fillStyle='#2a4a6a';c.beginPath();c.ellipse(w*.4,h*.96,w*.05,h*.02,0,0,PI*2);c.fill();
      SITES.forEach(([x,y],i)=>{const on=((st.t*2+i*.31)%1)<.75;c.fillStyle=on?'#ffd447':'#8a7a3a';c.beginPath();c.arc(w*x,h*y,on?9:6,0,PI*2);c.fill();if(on){c.strokeStyle='rgba(255,212,71,.4)';c.lineWidth=3;c.beginPath();c.arc(w*x,h*y,16,0,PI*2);c.stroke()}});
      c.fillStyle='#f4f0e8';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('햇살나무 재단 · 전국 20개 원',20,40);c.font="20px 'Malgun Gothic',sans-serif";c.fillStyle='#ffd447';c.fillText('원아 2,140명 · 교사 312명',20,72);c.fillStyle='#8affb0';c.fillText('오늘 안전 점검 20/20 완료',20,h-24)},k.root,-1,2.7,zb+.06);const mapIt=CPS[CPS.length-1];
    /* 양옆: 원마다 실시간 교실 사진 패널 */
    const pics=[];for(let i=0;i<6;i++){const x=(i<3?-6.6:4.6)+(i%3)*1.3,y=3.6-Math.floor((i%3)/3)*1;canvasPlane(1.1,.8,110,80,(c,w,h)=>{c.fillStyle=['#ffe8c8','#d8f0ff','#e8ffd8'][i%3];c.fillRect(0,0,w,h);for(let j=0;j<5;j++){c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a','#e8608a'][j];c.beginPath();c.arc(14+j*20,56,8,0,PI*2);c.fill();c.fillRect(8+j*20,62,12,14)}c.fillStyle='#5a3a22';c.font="bold 13px 'Malgun Gothic'";c.fillText(['서울 1원','부산 3원','광주 2원','대전 1원','제주 1원','강릉 2원'][i],6,16)},k.root,x,y,zb+.06)}
    /* 긴 이사회 테이블 + 명패 + 이사들 */
    B(8,.1,2,0x4a3a2a,0,.82,-1.6);for(const [dx,dz] of[[-3.6,-.8],[3.6,-.8],[-3.6,.8],[3.6,.8]])B(.12,.8,.12,0x2a2a2a,dx,.4,-1.6+dz,{ns:true});
    for(let i=0;i<4;i++){for(const side of[-1,1]){const x=-2.7+i*1.8,z=-1.6+side*1.4;k.chair(x,z,0x3a2a22);k.npc(x,z,side<0?0:PI,'sit',(i+side)%2===0,45+i*4,GKSUIT([0x2a2a3a,0x4a3a4a,0x2a3a5a,0x3a3a46][i]));B(.4,.12,.04,0xe8d8b8,x,.94,-1.6+side*.6,{ns:true})}}
    for(let i=0;i<8;i++)B(.4,.02,.3,0xfafaf4,-2.7+(i%4)*1.8,.88,-1.6+(i<4?-.4:.4),{ns:true});
    /* 의장석 (주인공 자리) · 의사봉 */
    k.chair(-5,-1.6,0x6a1a22);B(.3,.08,.12,0x6a3a1a,-4.5,.92,-1.6,{ns:true});
    k.sign('재단 이사회 · 2040 아이 안심 프로젝트 의결',-1,5,zb+.08,6,.44,'#f4f0e8','#5a3a22',24);
    /* 창 · 화분 · 아이들이 보낸 감사 그림 */
    k.win(8.6,2.4,-1,.1,2,0xbfe4ff);k.plant(9.4,zb+.8,1.2);k.plant(-9.4,zb+.8,1.2);
    canvasPlane(1.4,1,140,100,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#e8403a';c.font="bold 16px 'Malgun Gothic'";c.fillText('이사장님 고마워요',8,24);c.fillStyle='#ffd447';c.beginPath();c.arc(110,70,20,0,PI*2);c.fill();c.fillStyle='#3a6ae8';c.fillRect(20,50,20,40);c.fillStyle='#ffdcc0';c.beginPath();c.arc(30,44,10,0,PI*2);c.fill()},k.root,9.6,2.2,-3,-PI/2);
    k.ticks.push(T=>{st.t=T*.4;if(Math.floor(T*4)%2===0)mapIt.run()});GFIN(k)});

  /* ---------- 5: 재단 연합 입학식 — 대형 체육관, 원마다 색깔 모자를 쓴 수백 명의 아이, 이사장 축사 ---------- */
  W(()=>{const k=init(GK('kinder_union_entrance',36,26,11,0xc8a878,0xf0ece4,0x8a7a6a,'wood',{pos:[0,9.6,19],look:[0,3.6,-5]},{hemi:1,sun:.5},0xf0ece4,{x:0,y:1.2,z:-8.2,yaw:0}));const{B,M,zb}=k;
    /* 무대 + 대형 스크린 + 현수막 */
    B(16,1.2,5,0x3a6ae8,0,.6,-9.6);B(16.2,.06,5.2,0xffd447,0,1.22,-9.6,{ns:true});
    const st={t:0};canvasPlane(12,4.4,1200,440,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffe8a0');g.addColorStop(1,'#ffc8d8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e8603a';c.textAlign='center';c.font="bold 92px 'Malgun Gothic',sans-serif";c.fillText('햇살나무 재단 연합 입학식',w/2,160);c.fillStyle='#3a6ae8';c.font="bold 54px 'Malgun Gothic',sans-serif";c.fillText('전국 20개 원 · 새 친구 640명을 환영해요!',w/2,260);
      for(let i=0;i<14;i++){const x=(i*97+st.t*60)%w,y=330+Math.sin(st.t*2+i)*30;c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a','#e8608a'][i%5];c.beginPath();c.ellipse(x,y,22,28,0,0,PI*2);c.fill();c.strokeStyle='#888';c.beginPath();c.moveTo(x,y+28);c.lineTo(x,y+80);c.stroke()}},k.root,0,6.4,zb+.1);const scr=CPS[CPS.length-1];
    /* 연단 + 꽃 */
    B(1.2,1.3,.7,0x8a5a32,0,1.85,-8.8);k.sign('재단 이사장',0,2.2,-8.44,.9,.22,'#ffd447','#5a3a22',16);for(let i=0;i<6;i++)SPH(k,.22,[0xffffff,0xffb8c8,0xffe080][i%3],-.5+i*.2,2.6,-8.7,0x2a1a1a);
    /* 무대 위 원장님들 (원마다) */
    for(let i=0;i<8;i++){const x=i<4?-6.6+i*1.2:2.4+(i-4)*1.2;addNpc(k.o,x,-9.4,0,{pose:i%3?'idle':'clap',y:1.2,age:40+i*3,male:i%2===0,outfit:TEACH(PAL[i])})}
    /* 원마다 색깔 모자를 쓴 아이들 블록 + 뒤에 부모님 */
    const kids=[];const CAP=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a];
    for(let b=0;b<5;b++)for(let r=0;r<5;r++)for(let i=0;i<6;i++){const x=-14+b*6+i*.9,z=-4+r*.9;kids.push({x,z,y:0,yaw:PI,top:CAP[b],bottom:0x3a4256,cap:CAP[b],ph:b+i*.3+r*.2})}
    /* 아이들은 키를 작게 (PEOPLE는 어른 크기라 그룹을 줄여서 그린다) */
    {const g={root:new THREE.Group(),ticks:k.ticks};g.root.scale.setScalar(.6);g.root.position.set(0,0,0);k.root.add(g.root);PEOPLE(g,kids.map(p=>({...p,x:p.x/.6,z:p.z/.6})),{anim:'wave'})}
    const par=[];for(let r=0;r<4;r++)for(let i=0;i<24;i++)par.push({x:-15+i*1.3,z:3.4+r*1.6,yaw:PI,top:[0x3a3a46,0xf4f4f6,0x6a8ab8,0xd8a8c8,0x8a6a4a][(i+r)%5],bottom:0x2a2a32,ph:i*.3+r});PEOPLE(k,par,{anim:'cheer'});
    /* 원 이름 깃발 */
    for(let b=0;b<5;b++){const x=-11.8+b*6;B(.05,2.6,.05,0xc8c8d0,x,1.3,-5,{ns:true});canvasPlane(1.6,.6,160,60,(c,w,h)=>{c.fillStyle='#'+CAP[b].toString(16).padStart(6,'0');c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 26px 'Malgun Gothic'";c.textAlign='center';c.fillText(['서울','부산','대구','광주','제주'][b]+' 햇살나무',w/2,40)},k.root,x+.82,2.3,-5)}
    /* 풍선 천장 · 조명 · 카메라 크레인 */
    const bal=[];for(let i=0;i<40;i++)bal.push({m:SPH(k,.35,PAL[i%8],(i%2?1:-1)*(14.6+((i*7)%3)*.9),4+((i*13)%6)*1,-10+((i*29)%22),0x1a1a1a),i});
    for(const x of[-10,0,10])k.lamp(x,9,-6,0xfff4e0,.9,18);
    B(.3,4,.3,0x2a2a32,12,2,6,{ns:true});const cam=B(.8,.5,.5,0x14141a,12,4.2,5);
    GCONF(k,{n:200,x:0,w:28,z:-2,d:14,h:10,pal:[0xe8403a,0xffd447,0x3a6ae8,0x3aa86a,0xffffff,0xe8608a]});
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)%2===0)scr.run();bal.forEach(b=>{b.m.position.y=4+((b.i*13)%6)+Math.sin(T*.8+b.i)*.25});cam.rotation.y=Math.sin(T*.4)*.6});GFIN(k)});
})();
