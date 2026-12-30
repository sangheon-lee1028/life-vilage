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
};
const EVPROP_LIVE={};
function evPropTick(act,o,T){
  const at=String(act||'').indexOf('@'),name=at<0?'':String(act).slice(at+1);
  for(const k in EVPROP_LIVE)if(k!==name)EVPROP_LIVE[k].g.visible=false;
  const d=EVPROPS[name];if(!d||!o)return;
  let p=EVPROP_LIVE[name];
  if(!p){const g=new THREE.Group();p=EVPROP_LIVE[name]={g,tick:d.make(g)};scene.add(g)}
  p.g.position.set((o.cx||0)+d.at[0],d.at[1],d.at[2]);p.g.rotation.y=d.yaw||0;p.g.scale.setScalar(d.size||1);p.g.visible=true;p.tick(T);
}
