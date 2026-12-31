/* ===== 🎁 사건 소품: 그 사건이 떠 있을 때만 장면 위에 얹는 것 =====
 * 장면 열쇠가 'cr_장면@소품' 꼴이면 그 소품을 만든다. 평소 근무하는 날에는 보이지 않는다.
 * 소품은 장면(scene)에 바로 붙인다: 장면 묶음에 넣으면 합치기(batchTick)에 섞인다. */
/* 함께 쓰는 도구: 상자·원기둥·공·글씨판·말풍선 */
const evMesh=(par,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=true;m.userData.extra=1;par.add(m);return m};
const evB=(par,w,h,d,c,x,y,z)=>evMesh(par,new THREE.BoxGeometry(w,h,d),c,x,y,z);
const evC=(par,rt,rb,h,c,x,y,z,n)=>evMesh(par,new THREE.CylinderGeometry(rt,rb,h,n||16),c,x,y,z);
const evS=(par,r,c,x,y,z)=>evMesh(par,new THREE.SphereGeometry(r,14,10),c,x,y,z);
/* 빈 종이 상자: 앞이 열려 안이 보인다 */
const evBox=(g,w,h,d)=>{const C=0xb8854a,D=0x8a5f30;evB(g,w,.06,d,D,0,.03,0);evB(g,w,h,.07,C,0,h/2,-d/2);evB(g,.07,h,d,C,-w/2,h/2,0);evB(g,.07,h,d,C,w/2,h/2,0);evB(g,w,h*.6,.07,C,0,h*.3,d/2);
  const f=evB(g,w,.05,d*.45,C,0,h+.12,-d/2-.16);f.rotation.x=.6;evB(g,w*.3,.01,.08,0xf0e0b0,0,h*.3,d/2+.045)};
const evText=(txt,w,h,bg,fg,bubble)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=Math.round(256*h/w);const c=cv.getContext('2d'),H=cv.height;
  if(bubble){c.fillStyle=bg;c.strokeStyle='#333';c.lineWidth=6;c.beginPath();c.ellipse(128,H*.42,122,H*.38,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(100,H*.76);c.lineTo(82,H);c.lineTo(140,H*.79);c.fill()}
  else{c.fillStyle=bg;c.fillRect(0,0,256,H);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(6,6,244,H-12)}
  c.fillStyle=fg;let px=Math.round(H*(bubble?.38:.5));c.textAlign='center';c.textBaseline='middle';do{c.font='bold '+px+'px "Jua",sans-serif';px-=2}while(c.measureText(txt).width>216&&px>12);c.fillText(txt,128,H*(bubble?.43:.52));
  const t=new THREE.CanvasTexture(cv);
  if(bubble){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(w,h,1);sp.renderOrder=900;sp.userData.extra=1;return sp}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.userData.extra=1;return m};
const EVPROPS={
  /* 🍖 비밀 상자를 열었더니 족발 (orb_night_delivery) */
  jokbal:{at:[.3,0,2.1],make(g){
    evBox(g,1.3,.55,.9);evC(g,.5,.5,.07,0xf4f0e8,0,.36,0,24);
    for(let i=0;i<9;i++){const a=i*.7,m=evB(g,.26,.1,.17,i%3?0x9a5424:0x7a3a14,Math.cos(a)*(.12+(i%3)*.1),.45+(i%3)*.05,Math.sin(a)*.24);m.rotation.y=a;evB(g,.2,.03,.13,0xe8c8a0,m.position.x,m.position.y+.06,m.position.z).rotation.y=a}
    for(const [x,z] of[[-.42,.2],[.4,-.22]]){evS(g,.09,0x4a9a3a,x,.45,z);evS(g,.07,0xd83a2a,x+.1,.44,z+.08)}
    const tag=evText('야식 · 족발 대(大)',1.1,.3,'#fff6c8','#8a2a10');tag.position.set(0,.19,.5);g.add(tag);
    const sp=evText('내 족발!',.85,.5,'#fff','#222',true);sp.position.set(-.1,1.35,0);g.add(sp);
    return T=>{sp.visible=(T%3.4)<1.8;sp.position.y=1.35+Math.sin(T*5)*.03}}},
  /* 🐝 가짜 꿀 작업장에 몰려온 진짜 벌 떼 (fd_bee) */
  bees:{at:[-2.1,1.9,-.9],make(g){
    const bees=[...Array(16)].map((_,i)=>{const b=new THREE.Group();evS(b,.09,0xf4c020,0,0,0).scale.x=1.4;evB(b,.04,.19,.19,0x1a1408,-.02,0,0);evS(b,.06,0x1a1408,.13,.01,0);
      const w=[-1,1].map(s=>evB(b,.12,.015,.14,0xf0f8ff,-.02,.1,s*.09));g.add(b);return{b,w,r:.55+(i%5)*.28,h:((i*7)%9)*.14-.5,v:1.4+(i%4)*.35,o:i*.79}});
    const sp=evText('부우웅~',.9,.52,'#fff4c0','#4a3000',true);sp.position.set(1.1,.9,.4);g.add(sp);
    return T=>{for(const e of bees){const a=T*e.v+e.o;e.b.position.set(Math.cos(a)*e.r,e.h+Math.sin(T*3+e.o)*.18,Math.sin(a)*e.r*.7);e.b.rotation.y=-a-Math.PI/2;e.w.forEach((w,i)=>w.rotation.x=(i?1:-1)*(.3+Math.abs(Math.sin(T*30+e.o))*.6))}sp.visible=(T%3)<1.8}}},
  /* 🏺 왕의 술잔인 줄 알았던 요강 (tr_grave) */
  yogang:{at:[-.3,0,1.4],make(g){
    const G=0xd8a830,L=0xf4d470;evB(g,.8,.5,.8,0x5a1a2a,0,.25,0);evB(g,.9,.08,.9,0xc8a838,0,.54,0);
    evC(g,.24,.2,.1,G,0,.63,0);const body=evS(g,.34,G,0,.9,0);body.scale.y=.82;evC(g,.27,.27,.07,L,0,1.17,0);evC(g,.22,.27,.1,G,0,1.24,0);evS(g,.07,L,0,1.34,0);
    const h=evMesh(g,new THREE.TorusGeometry(.14,.035,8,18),G,.38,.93,0);
    const stars=[[-.45,1.35,.2],[.5,1.2,.25],[.15,1.55,-.2]].map(([x,y,z])=>{const s=new THREE.Group();s.position.set(x,y,z);for(const r of[0,Math.PI/2])evB(s,.22,.035,.035,0xfff6b0,0,0,0).rotation.z=r;g.add(s);return s});
    const sp=evText('…요강?',.85,.5,'#fff','#222',true);sp.position.set(.2,2,0);g.add(sp);
    return T=>{stars.forEach((s,i)=>s.scale.setScalar(Math.max(0,Math.sin(T*3+i*2.1))));sp.visible=(T%3.6)<1.8}}},
  /* 🗺️ 보물 지도 끝에 있던 "속았지?" 항아리 (tr_traps) */
  jar:{at:[.4,0,1.3],make(g){
    const C=0x8a4a2a,D=0x6a341c,j=new THREE.Group();g.add(j);
    evC(j,.34,.26,.28,C,0,.14,0);evC(j,.5,.34,.42,C,0,.49,0);evC(j,.3,.5,.3,C,0,.85,0);evC(j,.34,.3,.1,D,0,1.04,0);evC(j,.26,.26,.02,0x14100c,0,1.1,0);
    const t=evText('속았지?',.82,.36,'#f4ead0','#b01a10');t.position.set(0,.56,.52);j.add(t);
    const map=evB(g,.7,.02,.5,0xe8d8a8,.85,.02,.3);map.rotation.y=.5;for(const r of[-.7,.7])evB(g,.3,.01,.05,0xc81a1a,.85,.04,.3).rotation.y=r+.5;
    return T=>{const q=T%3;j.rotation.z=q<.6?Math.sin(q*31)*.1*(1-q/.6):0}}},
  /* 🧣 한여름에 온 손뜨개 목도리 택배 (rs_shutter_office) */
  scarf:{at:[2.3,0,-1.5],size:1.15,make(g){
    evBox(g,1.1,.6,.8);const R=0xd83a4a,W=0xf4efe6;
    for(let i=0;i<5;i++)evB(g,.16,.14,.6,i%2?W:R,-.32+i*.16,.58+Math.sin(i*1.3)*.04,0);
    for(let i=0;i<5;i++)evB(g,.24,.13,.08,i%2?R:W,.34,.58-i*.12,.44);for(let i=0;i<4;i++)evB(g,.03,.14,.03,R,.25+i*.06,-.02+.04,.44);
    const h=evMesh(g,new THREE.TorusGeometry(.11,.05,8,16),0xff6a8a,-.3,.78,.05);
    const tag=evText('To. 내 사랑 ♥',.8,.26,'#fff','#c81a4a');tag.position.set(-.12,.24,.45);g.add(tag);
    const sp=evText('지금 35도…',.95,.55,'#fff','#222',true);sp.position.set(0,1.55,0);g.add(sp);
    return T=>{h.position.y=.82+Math.sin(T*3)*.06;sp.visible=(T%3.4)<1.8}}},
  /* 🥫 산처럼 쌓인 콩 통조림 (mc_gym) */
  cans:{at:[.3,0,2],make(g){
    const can=(x,y,z)=>{evC(g,.15,.15,.3,0xb8bec8,x,y,z);evC(g,.155,.155,.17,0x3a7a3a,x,y,z);evS(g,.045,0xd8c060,x,y,z+.15)};
    for(let row=0;row<5;row++)for(let i=0;i<5-row;i++)for(let d=0;d<(row<2?2:1);d++)can((i-(4-row)/2)*.34,.15+row*.3,-d*.33);
    can(1.1,.15,.2);const f=evC(g,.15,.15,.3,0xb8bec8,-1.1,.15,.25);f.rotation.z=Math.PI/2;
    const tag=evText('콩 · 90일째',1,.34,'#f4f0d8','#2a5a2a');tag.position.set(0,.3,.24);g.add(tag);
    const sp=evText('또 콩…',.85,.5,'#fff','#222',true);sp.position.set(-.3,2,0);g.add(sp);
    return T=>{sp.visible=(T%3.4)<1.8}}},
  /* 🏆 사무실 주소가 적힌 택배 속 상패 (vp_tower) */
  plaque:{at:[-1.05,1.1,-.95],yaw:.45,size:.68,   /* 책상 위: 선택창에 가리지 않는 높이 */make(g){
    evBox(g,1.5,.6,1);const G=0xf0c030;
    evB(g,.6,.16,.34,0x3a1a10,0,.55,0);evC(g,.06,.1,.28,G,0,.77,0);const cup=evC(g,.36,.14,.46,G,0,1.14,0);for(const s of[-1,1])evMesh(g,new THREE.TorusGeometry(.14,.035,8,16),G,s*.36,1.18,0);
    const star=evMesh(g,new THREE.OctahedronGeometry(.14),0xfff0a0,0,1.58,0);
    const t=evText('올해의 콜센터',.8,.24,'#fff6c8','#6a4a00');t.position.set(0,.55,.18);g.add(t);
    const tag=evText('받는 곳: 우리 사무실 3층',1.35,.28,'#fff','#c81a1a');tag.position.set(0,.2,.56);g.add(tag);
    return T=>{star.rotation.y=T*2;star.position.y=1.6+Math.sin(T*3)*.05}}},
  /* 🐐 행군 대열을 졸졸 따라오는 새끼 염소 (mc_march) */
  goat:{at:[4.6,0,1.9],yaw:2.55,make(g){   // 주인공 앞에서 뒤돌아보며 깡충거린다(화면에 얼굴이 보이게)
    const W=0xf4efe6,D=0x6a5a4a,P=0xe8a0a0;
    const add=(par,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.userData.extra=1;par.add(m);return m};
    const hop=new THREE.Group();g.add(hop);
    add(hop,.95,.5,.46,W,0,.66,0);add(hop,.3,.2,.4,0xd8c8b0,-.2,.9,0);                       // 몸통·등 얼룩
    const tail=add(hop,.1,.22,.1,W,-.52,.95,0);
    const head=new THREE.Group();head.position.set(.56,1.02,0);hop.add(head);
    add(head,.4,.38,.38,W,.04,.06,0);add(head,.22,.2,.26,0xe8ddd0,.3,-.02,0);add(head,.04,.07,.16,P,.42,0,0);
    for(const s of[-1,1]){add(head,.07,.07,.04,0x14141a,.25,.12,s*.19);const e=add(head,.1,.09,.26,D,-.05,.12,s*.29);e.rotation.x=s*.45;const h=add(head,.07,.24,.07,0xc8a878,0,.34,s*.1);h.rotation.z=.35}
    add(head,.07,.16,.08,0xe8ddd0,.26,-.2,0);                                              // 턱수염
    add(hop,.09,.1,.4,0xd84a3a,.4,.82,0);add(hop,.1,.12,.1,0xf0c030,.46,.72,0);              // 빨간 목줄·방울
    const legs=[[.32,.15],[.32,-.15],[-.32,.15],[-.32,-.15]].map(([x,z])=>{const l=new THREE.Group();l.position.set(x,.46,z);hop.add(l);add(l,.13,.42,.13,W,0,-.2,0);add(l,.15,.09,.15,D,0,-.42,0);return l});
    /* 말풍선 */
    const cv=document.createElement('canvas');cv.width=160;cv.height=96;const c=cv.getContext('2d');
    c.fillStyle='#fff';c.strokeStyle='#333';c.lineWidth=4;c.beginPath();c.ellipse(80,40,72,34,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(62,70);c.lineTo(50,92);c.lineTo(86,73);c.fill();
    c.fillStyle='#222';c.font='bold 36px "Jua",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('메에~',80,42);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),depthTest:false,transparent:true}));sp.scale.set(.8,.48,1);sp.position.set(.5,1.9,0);sp.renderOrder=900;sp.userData.extra=1;g.add(sp);
    return T=>{const q=T*7;hop.position.y=Math.abs(Math.sin(q))*.13;legs.forEach((l,i)=>l.rotation.z=Math.sin(q+(i===1||i===2?Math.PI:0))*.5);
      head.rotation.z=Math.sin(T*2.3)*.14;tail.rotation.x=Math.sin(T*11)*.6;sp.visible=(T%3.2)<1.7}}}
,
  /* ---- 일반 직업 사건: 일터가 여러 곳이라 주인공 옆(rel)에 놓는다 ---- */
  /* 🏦 100원짜리 동전 3천 개 */
  coins:{rel:[1.2,0,.5],make(g){
    evB(g,1.3,.06,1,0x2a6a4a,0,.03,0);for(let i=0;i<110;i++){const r=Math.sqrt((i*.618)%1)*.55,a=i*2.4,y=.09+Math.max(0,.55-r)*.9*((i*.37)%1);const c=evC(g,.09,.09,.035,i%4?0xc8ced8:0xe8ecf4,Math.cos(a)*r,y,Math.sin(a)*r*.8,12);c.rotation.z=((i*.29)%1-.5)*.7}
    for(const [x,col] of[[-.62,0xf08ab0],[.62,0x8ac0f0]]){const b=evS(g,.22,col,x,.3,.25);b.scale.x=1.25;evC(g,.07,.07,.08,col,x+.28,.3,.25).rotation.z=Math.PI/2;for(const s of[-1,1])evB(g,.08,.1,.05,col,x+.1,.52,.25+s*.1)}
    const sp=evText('짤랑~',.85,.5,'#fff','#222',true);sp.position.set(0,1.4,0);g.add(sp);return T=>{sp.visible=(T%3)<1.7}}},
  /* 🥐 통을 넘친 반죽 */
  dough:{rel:[1.3,0,.3],make(g){
    evC(g,.55,.45,.6,0x8a929c,0,.3,0,24);const D=0xf4e2bc,balls=[[0,.72,0,.52],[.34,.82,.12,.3],[-.32,.86,-.08,.34],[.08,1.06,-.1,.3],[.52,.5,.22,.2],[.6,.2,.34,.17],[-.55,.55,.2,.18],[.72,.07,.5,.2]].map(([x,y,z,r])=>({m:evS(g,r,D,x,y,z),r}));
    const sp=evText('부글부글',.95,.55,'#fff','#222',true);sp.position.set(0,1.85,0);g.add(sp);
    return T=>{balls.forEach((b,i)=>b.m.scale.setScalar(1+Math.sin(T*2.4+i*1.3)*.07));sp.visible=(T%3)<1.7}}},
  /* 🖼️ 거꾸로 걸린 그림 · 🎨 파리가 앉은 그림 · 🖍️ 눈이 짝짝이인 원화: 이젤에 얹은 큰 그림 */
  upside:{rel:[1.3,0,.2],make(g){const tick=evEasel(g,(c,w,h)=>{c.translate(w,h);c.rotate(Math.PI);c.fillStyle='#9ad0f4';c.fillRect(0,0,w,h);c.fillStyle='#5aa84a';c.fillRect(0,h*.68,w,h*.32);c.fillStyle='#f4d030';c.beginPath();c.arc(w*.8,h*.2,26,0,7);c.fill();
      c.fillStyle='#e8d0a0';c.fillRect(w*.22,h*.42,w*.36,h*.32);c.fillStyle='#c8402a';c.beginPath();c.moveTo(w*.17,h*.43);c.lineTo(w*.4,h*.2);c.lineTo(w*.63,h*.43);c.fill();c.fillStyle='#6a3a1a';c.fillRect(w*.36,h*.56,w*.09,h*.18)});
    const sp=evText('거꾸로…?',1,.55,'#fff','#222',true);sp.position.set(0,2.45,0);g.add(sp);return T=>{tick(T);sp.visible=(T%3)<1.8}}},
  fly:{rel:[1.3,0,.2],make(g){evEasel(g,(c,w,h)=>{c.fillStyle='#f4efe2';c.fillRect(0,0,w,h);for(const [col,x,y,r] of[['#d8402a',.3,.35,46],['#2a5ab8',.66,.6,58],['#f0b820',.56,.26,28]]){c.fillStyle=col;c.beginPath();c.arc(w*x,h*y,r,0,7);c.fill()}c.strokeStyle='#222';c.lineWidth=7;c.beginPath();c.moveTo(20,h*.8);c.bezierCurveTo(w*.3,h*.4,w*.6,h,w-20,h*.3);c.stroke()});
    const f=new THREE.Group();evS(f,.1,0x14141a,0,0,0).scale.x=1.4;evS(f,.06,0xc8302a,.14,.02,0);const wg=[-1,1].map(s=>evB(f,.13,.012,.16,0xdcecff,-.02,.08,s*.1));g.add(f);
    const sp=evText('윙~',.7,.44,'#fff','#222',true);g.add(sp);
    return T=>{const q=T%5,a=T*3;if(q<2.6)f.position.set(Math.cos(a)*.75,1.5+Math.sin(a*1.7)*.35,.45+Math.sin(a)*.25);else f.position.set(.12,1.42,.13);wg.forEach((w,i)=>w.rotation.x=(i?1:-1)*(q<2.6?.3+Math.abs(Math.sin(T*30))*.6:.15));sp.position.set(f.position.x+.3,f.position.y+.45,f.position.z);sp.visible=q<2.6}}},
  eyes:{rel:[-.5,0,1.5],make(g){evEasel(g,(c,w,h)=>{c.fillStyle='#fdfaf2';c.fillRect(0,0,w,h);c.fillStyle='#5a3418';c.beginPath();c.arc(w/2,h*.46,86,Math.PI,0);c.fill();c.fillStyle='#ffd8b0';c.beginPath();c.arc(w/2,h*.52,74,0,7);c.fill();
      const eye=(x,r)=>{c.fillStyle='#fff';c.beginPath();c.arc(x,h*.48,r,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=4;c.stroke();c.fillStyle='#222';c.beginPath();c.arc(x,h*.49,r*.5,0,7);c.fill()};eye(w*.39,34);eye(w*.63,12);c.strokeStyle='#a83a3a';c.lineWidth=5;c.beginPath();c.arc(w/2,h*.66,20,.2,Math.PI-.2);c.stroke()});
    const sp=evText('앗, 짝눈!',1,.55,'#fff','#222',true);sp.position.set(0,2.45,0);g.add(sp);return T=>{sp.visible=(T%3)<1.8}}},
  /* 🛋️ 인사를 받는 상담실 화분 */
  plant:{rel:[-.6,0,1.2],make(g){
    evC(g,.3,.22,.42,0xc86a3a,0,.21,0);evC(g,.33,.33,.08,0xa8502a,0,.44,0);const top=new THREE.Group();top.position.y=.48;g.add(top);
    for(let i=0;i<9;i++){const a=i*.7,l=evS(top,.2,i%2?0x3a9a4a:0x52b45a,Math.cos(a)*.2,.2+(i%3)*.17,Math.sin(a)*.15);l.scale.set(1.2,.7,.8)}evS(top,.24,0x46a850,0,.62,0);
    for(const s of[-1,1]){evS(top,.07,0xffffff,s*.1,.62,.22);evS(top,.035,0x14141a,s*.1,.62,.28)}
    const sp=evText('안녕~',.85,.5,'#fff','#222',true);sp.position.set(0,1.65,0);g.add(sp);return T=>{top.rotation.z=Math.sin(T*2.2)*.12;sp.visible=(T%3)<1.7}}},
  /* ✈️ 기내에서 노래하는 아기 */
  baby:{rel:[1.35,0,0],size:1.5,make(g){
    evB(g,.6,.45,.6,0x2a4a8a,0,.22,0);evB(g,.6,.6,.12,0x2a4a8a,0,.72,-.3);const b=new THREE.Group();b.position.y=.45;g.add(b);
    const body=evS(b,.24,0xfff0b0,0,.2,0);body.scale.y=1.15;const head=evS(b,.22,0xffd8b0,0,.62,0);evS(b,.04,0x14141a,-.08,.66,.19);evS(b,.04,0x14141a,.08,.66,.19);evS(b,.06,0xa83a3a,0,.55,.2);evS(b,.06,0x5a3418,0,.86,0);
    const notes=[0,1,2].map(i=>{const n=evText(i%2?'♬':'♪',.42,.36,'#fff','#c83a8a',true);g.add(n);return n});
    return T=>{b.rotation.z=Math.sin(T*4)*.1;notes.forEach((n,i)=>{const q=(T*.4+i/3)%1;n.position.set(Math.sin(i*2.4+q*4)*.6,1.35+q*1.1,.1);n.visible=q<.85})}}},
  /* 👶 집에 놓는 아기 침대 (새 식구, 어떻게 키울까) */
  cradle:{rel:[1.25,0,.2],make(g){
    const W=0xc89a5a;for(const x of[-.6,.6])for(const z of[-.32,.32])evB(g,.07,.8,.07,W,x,.4,z);
    evB(g,1.2,.08,.64,W,0,.3,0);evB(g,1.14,.12,.58,0xf8f4ee,0,.4,0);
    for(const z of[-.32,.32]){evB(g,1.2,.06,.05,W,0,.76,z);for(let i=1;i<6;i++)evB(g,.03,.42,.03,W,-.6+i*.2,.54,z)}
    for(const x of[-.6,.6])evB(g,.06,.34,.64,W,x,.62,0);
    const body=evS(g,.2,0xf4a8c0,.1,.52,0);body.scale.set(1.9,.75,1.15);const head=evS(g,.19,0xffd8b0,-.34,.6,0);
    for(const z of[-.07,.07])evB(g,.02,.012,.05,0x3a2418,-.34,.79,z);evS(g,.035,0x8ac0f0,-.25,.77,0);evS(g,.07,0x5a3418,-.5,.66,0);
    const sp=evText('응애!',.8,.48,'#fff','#c83a8a',true);sp.position.set(0,1.45,0);g.add(sp);
    return T=>{head.position.y=.6+Math.sin(T*2)*.01;sp.visible=(T%3)<1.7}}},
  /* 🐩 새 머리가 마음에 안 드는 푸들 */
  poodle:{rel:[1.2,0,.5],make(g){
    const W=0xf8f4ee,P=0xe8a0b8;for(const [x,z] of[[-.24,.14],[-.24,-.14],[.24,.14],[.24,-.14]]){evC(g,.045,.045,.36,0xe8d8cc,x,.22,z);evS(g,.1,W,x,.08,z)}
    evS(g,.27,W,-.14,.48,0).scale.x=1.2;evS(g,.3,W,.22,.56,0);evC(g,.03,.03,.3,0xe8d8cc,-.48,.66,0).rotation.z=.6;evS(g,.11,W,-.58,.8,0);
    const head=new THREE.Group();head.position.set(.42,.86,0);g.add(head);evS(head,.19,0xfaf6f0,0,.05,0);evS(head,.15,W,0,.27,0);evS(head,.09,0xe8d8cc,.19,-.01,0);evS(head,.035,0x14141a,.28,.01,0);for(const s of[-1,1]){evS(head,.12,W,-.04,.02,s*.2);evS(head,.028,0x14141a,.15,.1,s*.09)}
    evB(head,.14,.08,.05,P,-.02,.4,.08);evB(head,.14,.08,.05,P,-.02,.4,-.08);
    const sp=evText('흥!',.7,.44,'#fff','#222',true);sp.position.set(.2,1.75,0);g.add(sp);return T=>{const q=T%3.2,away=q<1.8;head.rotation.y+=((away?-1.4:0)-head.rotation.y)*.2;sp.visible=away}}}
};
/* 이젤에 얹은 큰 그림 */
function evEasel(g,paint){const W=0x8a5f30;for(const x of[-.5,.5]){const l=evB(g,.07,1.7,.07,W,x,.82,0);l.rotation.z=x>0?.14:-.14}evB(g,.07,1.6,.07,W,0,.75,-.35).rotation.x=.3;evB(g,1.2,.07,.16,W,0,.68,.06);
  evB(g,1.24,.96,.08,0x3a2410,0,1.2,.04);const cv=document.createElement('canvas');cv.width=256;cv.height=192;paint(cv.getContext('2d'),256,192);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1.12,.84),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));m.position.set(0,1.2,.09);m.userData.extra=1;g.add(m);return ()=>{}}
const EVPROP_LIVE={};
function evPropTick(act,o,T){
  const at=String(act||'').indexOf('@'),name=at<0?'':String(act).slice(at+1);
  for(const k in EVPROP_LIVE)if(k!==name)EVPROP_LIVE[k].g.visible=false;
  const d=EVPROPS[name];if(!d||!o)return;
  let p=EVPROP_LIVE[name];
  if(!p){const g=new THREE.Group();p=EVPROP_LIVE[name]={g,tick:d.make(g)};scene.add(g)}
  if(d.rel){if(!me)return;p.g.position.set(me.g.position.x+d.rel[0],d.rel[1],me.g.position.z+d.rel[2])}else p.g.position.set((o.cx||0)+d.at[0],d.at[1],d.at[2]);p.g.rotation.y=d.yaw||0;p.g.scale.setScalar(d.size||1);p.g.visible=true;p.tick(T);
}
