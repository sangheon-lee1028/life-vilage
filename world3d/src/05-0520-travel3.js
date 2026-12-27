/* ===== 여행 3차: 진짜 여행하는 것처럼 =====
 * · 카메라가 주인공을 따라가고, 길이 3배로 길어진다(가운데 대표 명소 → 서쪽 · 동쪽 새 구역을 한 바퀴)
 * · 나라마다 구역 2곳이 새로 생긴다(랜드마크 · 현지 탈것 · 동물 · 공연하는 사람 · 사진 찍는 관광객)
 * · 낙타는 목·혹·다리가 있는 진짜 낙타로, 캥거루·판다·코알라 등 동물도 움직인다 */
(function(){
  const ZG=(root,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y||0,z);g.rotation.y=ry||0;root.add(g);return g};
  const bg=g=>(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,g,o);
  const WP=(c,o)=>({top:c,bottom:o||0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:null});
  const SK=(c,o)=>({top:c,bottom:o||0x4a4a66,jacket:null,tie:null,skirt:true,ribbon:0xff7aa8,shoe:0xf0f0f0,cap:null});
  /* ---------- 진짜 낙타 ---------- */
  function makeCamel(col,rider){
    col=col||0xc8a064;const dk=0xa88050,g=new THREE.Group(),b=bg(g);
    b(2.6,1.15,1.05,col,0,2.15,0);b(2.3,.4,.98,dk,0,1.65,0,{ns:true});
    for(const hx of[-.35,.65]){const h=meshIn(g,sphOf(.5),col,hx,2.95,0);h.scale.set(.9,1.1,.9)}
    const n1=b(.55,1.0,.5,col,1.45,2.65,0);n1.rotation.z=-.5;const n2=b(.45,1.05,.45,col,1.9,3.4,0);n2.rotation.z=.18;
    b(.95,.5,.52,col,2.38,3.98,0);b(.5,.34,.44,0xdcc090,2.92,3.82,0);b(.1,.1,.1,0x222,2.6,4.1,.27,{ns:true});b(.1,.1,.1,0x222,2.6,4.1,-.27,{ns:true});b(.1,.1,.1,0x6a4a3a,3.12,3.86,.12,{ns:true});b(.1,.1,.1,0x6a4a3a,3.12,3.86,-.12,{ns:true});
    for(const s of[1,-1])b(.14,.28,.12,dk,2.08,4.32,s*.2,{ns:true});
    b(.08,.5,.58,0xcc2a2a,2.45,3.95,0,{ns:true});
    const tl=b(.14,.85,.14,dk,-1.4,2.15,0,{ns:true});tl.rotation.z=.25;b(.2,.2,.2,0x6a4a3a,-1.52,1.75,0,{ns:true});
    b(1.15,.12,1.3,0xcc3a3a,.15,2.78,0,{ns:true});b(1.15,.04,1.34,0xf4d03a,.15,2.84,0,{ns:true});for(const s of[1,-1])b(.1,.5,.1,0xf4d03a,.15,2.5,s*.66,{ns:true});
    const legs=[];for(const [lx,lz,ph] of[[.9,.38,0],[.9,-.38,Math.PI],[-.9,.38,Math.PI],[-.9,-.38,0]]){const lg=new THREE.Group();lg.position.set(lx,1.7,lz);g.add(lg);box(.34,.95,.34,col,0,-.45,0,lg);box(.26,.9,.26,dk,0,-1.1,0,lg);box(.34,.12,.46,0x4a3a2a,.04,-1.58,0,lg,{ns:true});legs.push([lg,ph])}
    g.userData.legs=legs;
    if(rider){const p=buildPerson({male:RND()<.5,age:25,skin:NPC_SKIN[1],hair:NPC_HAIR[0],outfit:{top:0xf4f0d8,bottom:0xd8c090,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xaa8a5a,cap:0xf4f0d8}});p.g.scale.setScalar(.78);p.g.position.set(.15,2.4,0);p.g.rotation.y=Math.PI/2;g.add(p.g);g.userData.rider=p}
    return g}
  const animCamel=(g,T,sp)=>{for(const [lg,ph] of g.userData.legs)lg.rotation.z=Math.sin(T*sp+ph)*.42;g.position.y=Math.abs(Math.sin(T*sp))*.07;if(g.userData.rider)poseTick(g.userData.rider,'sit',T)};
  /* ---------- 캥거루 · 판다 · 코알라 ---------- */
  function makeKangaroo(){const g=new THREE.Group(),b=bg(g),col=0xc8844a,lt=0xe8c898;
    const t=new THREE.Group();t.rotation.z=-.5;t.position.y=.3;g.add(t);box(.9,1.5,.7,col,0,1.6,0,t);box(.6,.9,.5,lt,.18,1.4,0,t,{ns:true});box(.55,.55,.5,col,.1,2.55,0,t);box(.4,.3,.4,0xdcb090,.42,2.4,0,t,{ns:true});for(const s of[1,-1]){box(.1,.5,.12,col,-.1,2.95,s*.17,t,{ns:true});box(.1,.1,.1,0x222,.3,2.65,s*.27,t,{ns:true});box(.2,.65,.18,col,.5,1.8,s*.4,t,{ns:true})}
    const tail=b(1.7,.34,.34,col,-1.1,.55,0,{ns:true});tail.rotation.z=.12;
    for(const s of[1,-1]){b(.5,.8,.34,col,-.2,.95,s*.42);b(.3,.2,.34,col,.1,.1,s*.42,{ns:true});const f=b(.9,.18,.28,col,.45,.1,s*.42,{ns:true})}
    g.userData.torso=t;return g}
  function makePanda(){const g=new THREE.Group(),b=bg(g);b(1.2,.9,1.6,0xf6f6f6,0,.8,0);b(1.22,.5,.5,0x222,0,.9,.4,{ns:true});b(.8,.7,.7,0xf6f6f6,0,1.25,.95);b(.3,.3,.1,0x222,.22,1.3,1.32,{ns:true});b(.3,.3,.1,0x222,-.22,1.3,1.32,{ns:true});b(.22,.22,.12,0x222,0,1.12,1.32,{ns:true});for(const s of[1,-1]){b(.25,.25,.12,0x222,s*.34,1.65,.9,{ns:true});b(.3,.5,.3,0x222,s*.5,.25,.5);b(.3,.5,.3,0x222,s*.5,.25,-.5)}
    const bam=ZG(g,0,.9,1.3);for(let i=0;i<3;i++)box(.1,1.2,.1,0x4aa84a,-.15+i*.15,.1,.3,bam,{ns:true});return g}
  function makeKoala(){const g=new THREE.Group(),b=bg(g);b(.55,.7,.4,0x8a8a92,0,.5,0);b(.5,.45,.4,0x8a8a92,0,1.0,.1);b(.14,.14,.1,0x333,.1,1.05,.3,{ns:true});b(.14,.14,.1,0x333,-.1,1.05,.3,{ns:true});b(.2,.24,.12,0x222,0,.95,.32,{ns:true});for(const s of[1,-1])b(.22,.22,.1,0xc8c8d0,s*.28,1.25,.1,{ns:true});return g}
  /* ---------- 탈것 ---------- */
  function makeBus2(){const g=new THREE.Group(),b=bg(g);b(6.2,2.4,2.2,0xd8362a,0,1.7,0);b(6.24,.24,2.24,0xf4f4f4,0,2.55,0,{ns:true});for(let i=0;i<5;i++)for(const s of[1,-1]){b(.9,.7,.06,0x8ac8e8,-2.2+i*1.1,1.4,s*1.12,{ns:true});b(.9,.7,.06,0x8ac8e8,-2.2+i*1.1,3.0,s*1.12,{ns:true})}b(6.2,.5,2.2,0xc8c8d0,0,.5,0,{ns:true});for(const x of[-2,2])for(const s of[1,-1]){const w=meshIn(g,cylOf(.5,.5,.3,14),0x16161c,x,.5,s*1.1,false);w.rotation.x=Math.PI/2}return g}
  function makeTrain(c1,c2,n){const g=new THREE.Group(),b=bg(g);for(let i=0;i<n;i++){const x=-i*5.4;b(5,2.1,2.4,i===0?c2:c1,x,1.7,0);b(5.02,.4,2.42,c2,x,1.4,0,{ns:true});for(let k=0;k<4;k++)for(const s of[1,-1])b(.8,.6,.06,0x8ac8e8,x-1.8+k*1.2,2.0,s*1.22,{ns:true})}
    const nose=b(2.4,1.9,2.1,c2,2.9,1.5,0);nose.rotation.z=0;b(1.4,1.2,1.9,c2,4.0,1.2,0);b(.3,.6,1.4,0x2a3a4a,4.7,1.5,0,{ns:true});glow(.2,.3,.4,0xfff4d0,4.8,1.1,.5,g);glow(.2,.3,.4,0xfff4d0,4.8,1.1,-.5,g);return g}
  function makeBoat(sail,hull){const g=new THREE.Group(),b=bg(g);b(5,.6,1.6,hull||0x8a5a2b,0,.4,0);b(1.2,.6,1.4,hull||0x8a5a2b,2.8,.7,0);b(.14,4.6,.14,0x5a3a22,0,2.8,0);const s=b(.06,3.4,2.4,sail||0xf6f2e6,0,3.0,.5,{ns:true});s.rotation.y=.2;return g}
  function makeFerry(){const g=new THREE.Group(),b=bg(g);b(8,.9,2.6,0xf4f4f0,0,.6,0);b(8.02,.3,2.62,0x2a5fa8,0,.35,0,{ns:true});b(5,.9,2.2,0xf4f4f0,-.5,1.5,0);b(3,.8,2,0xf4f4f0,-.5,2.3,0);for(let i=0;i<5;i++){b(.7,.4,.06,0x4a7aa8,-2.3+i*.9,1.55,1.12,{ns:true});b(.7,.4,.06,0x4a7aa8,-2.3+i*.9,1.55,-1.12,{ns:true})}b(.6,1.3,.6,0xd8362a,-1.5,3.3,0);return g}
  function makePlane(){const g=new THREE.Group(),b=bg(g);b(5,.8,.8,0xf4f4f8,0,0,0);b(.5,.2,5,0xe8ecf4,.4,0,0);b(.3,1.1,.12,0x2a5fa8,-2.3,.7,0);b(1,.1,1.8,0xe8ecf4,-2.2,.1,0);return g}
  /* ---------- 랜드마크 ---------- */
  function lmBigBen(root,x,z,s){const g=ZG(root,x,0,z),b=bg(g);s=s||1;b(3.6*s,6*s,3.6*s,0xc8b078,0,3*s,0);b(3*s,7*s,3*s,0xd0bc88,0,9.5*s,0);b(3.2*s,3.2*s,3.2*s,0xb8a068,0,14.6*s,0);for(const [dx,dz,ry] of[[0,1.62,0],[0,-1.62,Math.PI],[1.62,0,Math.PI/2],[-1.62,0,-Math.PI/2]]){canvasPlane(2.4*s,2.4*s,100,100,(c,w,h)=>{c.fillStyle='#f4ecd0';c.beginPath();c.arc(50,50,46,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=5;c.beginPath();c.moveTo(50,50);c.lineTo(50,18);c.moveTo(50,50);c.lineTo(72,58);c.stroke()},g,dx*s,14.6*s,dz*s,ry)}meshIn(g,coneOf(1.8*s,4*s,4),0x4a5a58,0,18.2*s,0);return g}
  function lmColosseum(root,x,z){const g=ZG(root,x,0,z);const n=28;for(let t=0;t<3;t++)for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=8-t*.25;const w=box(2.1,2.2,.8,t===2?0xe0c898:0xdcc490,Math.cos(a)*r,1.1+t*2.2,Math.sin(a)*r,g);w.rotation.y=-a+Math.PI/2;box(1,1.5,.9,0x3a3022,Math.cos(a)*r,1.0+t*2.2,Math.sin(a)*r,g,{ns:true}).rotation.y=-a+Math.PI/2}return g}
  function lmLiberty(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(6,1.2,6,0x8a8a84,0,.6,0);b(4,3,4,0xb8b8b0,0,2.7,0);b(2.4,2,2.4,0xc8c8c0,0,5.2,0);const rb=meshIn(g,coneOf(1.9,6,8),0x6ab8a0,0,9,0);b(.7,2.6,.7,0x6ab8a0,1.1,12,0).rotation.z=-.35;b(.5,1.2,.5,0xffd23f,1.7,13.9,0,{ns:true});glow(.5,.7,.5,0xffb040,1.75,14.6,0,g);b(1.3,1.3,1.3,0x6ab8a0,0,12.4,0);for(let i=0;i<7;i++){const a=(i-3)*.32;b(.12,1.1,.12,0x6ab8a0,Math.sin(a)*.8,13.4+Math.cos(a)*.2,Math.cos(a)*.5,{ns:true}).rotation.z=a*.6}return g}
  function lmBridge(root,x,z,len){const g=ZG(root,x,0,z),b=bg(g);len=len||30;for(const px of[-len/2+3,len/2-3]){b(2.2,12,2.6,0xb89a78,px,6,0);b(1.4,4,2.7,0x3a2f24,px,3,0,{ns:true});b(1.4,3,2.7,0x3a2f24,px,9,0,{ns:true})}b(len+4,.6,2.8,0x6a6a72,0,2.2,0);for(const s of[1,-1])for(let i=0;i<=16;i++){const t=i/16,px=-len/2+3+t*(len-6),py=2.2+9*Math.pow(Math.abs(t*2-1),2)+.4;b(.08,py-2.2,.08,0xcfcfd4,px,2.2+(py-2.2)/2,s*1.1,{ns:true})}return g}
  function lmChrist(root,x,z){const g=ZG(root,x,0,z),b=bg(g);meshIn(g,coneOf(9,10,6),0x5a9a4a,0,5,0);b(2.6,2.4,2.6,0xcfcfc8,0,11.2,0);b(1.4,5.2,1.1,0xf2f0ea,0,15,0);b(9,.9,.9,0xf2f0ea,0,17,0);b(1.1,1.2,1.1,0xf2f0ea,0,18.4,0);return g}
  function lmOpera(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(18,1.6,10,0xe8e0d0,0,.8,0);for(const [dx,dz,s,h] of[[-5.5,0,1,7],[-1.5,0,1.2,9],[2.8,0,1.4,10],[6.4,0,1,6]]){const sh=meshIn(g,coneOf(3*s,h,4),0xf6f2ea,dx,1.6+h/2,dz);sh.rotation.y=Math.PI/4;sh.scale.set(1,1,.55);sh.rotation.z=-.15}return g}
  function lmHarbour(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(46,.8,3.4,0x6a6a72,0,2.5,0);for(let i=0;i<24;i++){const t=i/23,px=-20+t*40,py=2.5+10*Math.sin(t*Math.PI);b(1.4,1.4,1.2,0x8a8a92,px,py,0,{ns:true});if(i%2===0)b(.12,py-2.5,.12,0x8a8a92,px,2.5+(py-2.5)/2,0,{ns:true})}for(const px of[-22,22])b(2,4,3.6,0xb89a78,px,2,0);return g}
  function lmUluru(root,x,z){const g=ZG(root,x,0,z);const r=meshIn(g,sphOf(10),0xb5532a,0,0,0);r.scale.set(1.9,.55,1);box(5,.4,3,0xa8452a,3,5,.5,g,{ns:true});return g}
  function lmPearl(root,x,z){const g=ZG(root,x,0,z),b=bg(g);for(const dx of[-1.2,1.2])for(const dz of[-1.2,1.2])b(.4,10,.4,0x8a8a92,dx,5,dz,{ns:true});meshIn(g,sphOf(2.4),0xe06a9a,0,10,0);b(.5,10,.5,0xcfcfd4,0,16,0);meshIn(g,sphOf(1.4),0xe06a9a,0,19,0);b(.2,5,.2,0xcfcfd4,0,24,0,{ns:true});return g}
  function lmTokyoTower(root,x,z){const g=ZG(root,x,0,z),b=bg(g);for(let t=0;t<5;t++){const w=7-t*1.3,h=4;b(w,.35,w,t%2?0xf4f4f0:0xe8542a,0,t*3.6+1,0);for(const dx of[-1,1])for(const dz of[-1,1])b(.4,3.8,.4,t%2?0xf4f4f0:0xe8542a,dx*w/2.2,t*3.6+2.6,dz*w/2.2,{ns:true})}b(.3,6,.3,0xe8542a,0,21,0,{ns:true});return g}
  function lmSeoulTower(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(1.4,16,1.4,0xe8e8f0,0,8,0);b(4.2,1.2,4.2,0xcfd4dc,0,15,0);b(3.6,.8,3.6,0x8ab8e8,0,16,0,{ns:true});b(.3,6,.3,0xcfd4dc,0,19.4,0,{ns:true});return g}
  function lmGate(root,x,z,wallC,roofC,rw){const g=ZG(root,x,0,z),b=bg(g);rw=rw||14;b(rw,4,3.4,wallC,0,2,0);for(const dx of[-4,0,4])b(2.6,3,3.5,0x3a2418,dx,1.5,0,{ns:true});b(rw*.9,2.4,3,0xcc3a2a,0,5.2,0);b(rw+1.6,.7,4.4,roofC,0,6.7,0);b(rw*.62,2,2.6,0xcc3a2a,0,8,0);b(rw*.62+1.6,.7,3.8,roofC,0,9.2,0);return g}
  function lmPagoda(root,x,z){const g=ZG(root,x,0,z),b=bg(g);for(let i=0;i<5;i++){const w=6-i*.9;b(w*.7,1.8,w*.7,0xb8503a,0,1+i*2.4,0);b(w+1,.4,w+1,0x3a2f2a,0,2+i*2.4,0);}b(.3,3,.3,0xd8b848,0,13.4,0,{ns:true});return g}
  function lmSpasskaya(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(5,10,5,0xa8432a,0,5,0);b(4.4,3,4.4,0xb8532a,0,11.5,0);for(const [dx,dz,ry] of[[0,2.26,0],[0,-2.26,Math.PI],[2.26,0,Math.PI/2],[-2.26,0,-Math.PI/2]])canvasPlane(2.6,2.6,100,100,(c,w,h)=>{c.fillStyle='#f4ecd0';c.beginPath();c.arc(50,50,46,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=5;c.beginPath();c.moveTo(50,50);c.lineTo(50,18);c.moveTo(50,50);c.lineTo(72,58);c.stroke()},g,dx,11.5,dz,ry);meshIn(g,coneOf(2.6,5.5,4),0x2f8a5a,0,16.2,0).rotation.y=Math.PI/4;b(.6,.6,.2,0xd8362a,0,19.3,0,{ns:true});return g}
  function lmDolhareubang(root,x,z){const g=ZG(root,x,0,z),b=bg(g);b(1.4,2,1,0x5a5a60,0,1,0);b(1.2,.9,1,0x5a5a60,0,2.5,0);b(1.8,.6,1.4,0x4a4a50,0,3.1,0);b(.3,.3,.2,0x2a2a30,.25,2.6,.5,{ns:true});b(.3,.3,.2,0x2a2a30,-.25,2.6,.5,{ns:true});return g}
  /* ---------- 사진 찍는 관광객 · 공연자 ---------- */
  const TICK=[];   // 현재 구성 중인 장면의 틱
  function npcs(o,list){for(const [x,z,ya,pose,male,out] of list)addNpc(o,x,z,ya,{pose,age:rand(20,40),male,outfit:out})}
  function walkers(o,loops){for(const [pth,sp,d,male,out] of loops)addNpc(o,0,0,0,{path:pth,sp,d,age:rand(20,45),male,outfit:out})}
  /* ---------- 구역 연결 ---------- */
  const PATH=[[-6,8],[22,8],[44,8],[44,-2],[22,-2],[-22,-2],[-44,-2],[-44,8]];
  /* 유럽·러시아는 길 위에 분수·자전거·나무·가게가 있어 몸이 뚫고 지나갔다: 피해서 도는 길 */
  const DETOUR={
    travel_kr:[[-6,8],[22,8],[44,8],[44,-2],[22,-2],[-22,-2],[-44,-2],[-44,8],[-16,8],[-14,7],[-10,7],[-8,8]],
    travel_eu:[[-6,8],[-5.5,9.5],[-4,11],[5,11.5],[22,8],[32.5,8.5],[44,8],[44,-2],[22,-2],[12,-3.5],[-22,-2],[-26.5,-3.5],[-44,-3.5],[-45.5,-2],[-44,8],[-12.5,10]],
    travel_ru:[[-5,8.5],[-1,7.5],[0,6.5],[18,6],[22,8],[44,8],[42,6.5],[43.5,-1.5],[44,-2],[22,-2],[15,5],[9,4.5],[8,3.5],[-9,2],[-13,6],[-14,6.5],[-15,6],[-21.5,-.5],[-22,-2],[-44,-2],[-46.5,5.5],[-44,8],[-11,12],[-6,9.5]]
  };
  function zone(key,gcol,fn){
    const o=SCENES[key];if(!o)return;const root=o.root,B=Bx(root),ticks=[];
    const gg=new THREE.Mesh(new THREE.BoxGeometry(190,.2,120),typeof gcol==='number'?new THREE.MeshLambertMaterial({color:gcol}):gcol);gg.position.set(0,-.12,-6);root.add(gg);
    o.path=DETOUR[key]||PATH;o.follow=[7,11,15];
    fn({o,root,B,ticks});
    const prev=o.tick;o.tick=(T,a,b)=>{if(prev)prev(T,a,b);for(const f of ticks)f(T)};
  }
  /* ===== 🇰🇷 국내 ===== */
  zone('travel_kr',grassMat,({o,root,B,ticks})=>{
    lmSeoulTower(root,-36,-12);lmGate(root,-30,-8,0xbab2a0,0x3a3a44,16);B(20,3,.8,0xbab2a0,-42,1.5,-8);
    for(const x of[-34,-26])addNpc(o,x,-5,Math.PI,{pose:'idle',age:30,male:true,outfit:{top:0xc23a3a,bottom:0x2a5fa8,jacket:0xc23a3a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0x2a2a30}});   // 수문장
    for(let i=0;i<4;i++)B(1.6,.1,1.2,0xd2ccc0,-40+i*3.2,.06,4,{ns:true});
    for(const [x,z] of[[-38,5],[-30,5],[-24,6]])stall(root,x,z,[0xcc4a3a,0xf4d03a,0xe8402a][Math.floor(Math.abs(x))%3]);
    lmDolhareubang(root,34,-6);lmDolhareubang(root,38,-6);
    for(let i=0;i<12;i++)treeIn(root,26+(i%6)*4.2,-12-Math.floor(i/6)*4,1,new THREE.MeshLambertMaterial({color:0xf08a2a}),new THREE.MeshLambertMaterial({color:0xe07a1a}));   // 감귤나무
    B(40,.1,14,0x3a8acb,40,.06,-30,{ns:true});
    npcs(o,[[-30,6,.4,'film',true,WP(0xf4a8c0)],[-26,5.5,-.3,'wave',false,SK(0xf4d03a)],[32,6,Math.PI,'film',false,SK(0x6ab8a0)],[38,5,.5,'idle',true,WP(0xe8d8b8)]]);
    walkers(o,[[[[-40,6],[-24,6],[-24,0],[-40,0]],1.2,0,false,SK(0xf0f0f0)],[[[26,6],[42,6],[42,0],[26,0]],1.2,3,true,WP(0xffffff)]]);
  });
  function stall(root,x,z,awn){const g=ZG(root,x,0,z),b=bg(g);b(2.6,1.1,1.2,0x8a6a3a,0,.55,0);b(2.8,.14,1.7,awn,0,2.5,.1,{ns:true});for(const dx of[-1.3,1.3])b(.1,2.4,.1,0x777,dx,1.2,.6,{ns:true});for(let i=0;i<5;i++)b(.34,.34,.34,[0xe8402a,0xf4d03a,0xfff6e0,0x8a4a2a][i%4],-1+i*.5,1.3,0,{ns:true});return g}
  /* ===== 🇯🇵 일본 ===== */
  zone('travel_jp',0xa8b890,({o,root,B,ticks})=>{
    // 도쿄: 시부야 횡단보도 + 도쿄타워
    lmTokyoTower(root,-38,-14);for(let i=0;i<10;i++)B(.6,.04,7,0xffffff,-44+i*1.2,.1,3,{ns:true});B(30,.06,8,0x4a4a52,-34,.04,3,{ns:true});
    for(const [x,c] of[[-46,'#ff4a8a'],[-34,'#4aaaff'],[-24,'#ffd23f']])canvasPlane(6,3.4,300,170,(cv,w,h)=>{const g=cv.createLinearGradient(0,0,w,h);g.addColorStop(0,c);g.addColorStop(1,'#220a44');cv.fillStyle=g;cv.fillRect(0,0,w,h);cv.fillStyle='#fff';cv.font="bold 40px 'Malgun Gothic',sans-serif";cv.textAlign='center';cv.textBaseline='middle';cv.fillText('SHIBUYA',w/2,h/2)},root,x,8,-8);
    for(let i=0;i<4;i++){B(.9,1.8,.8,[0xe8402a,0x2a8ae8,0xf4f4f0,0x3aa86a][i],-30+i*1.1,.9,-5,{ns:true})}   // 자판기
    walkers(o,[[[[-44,5],[-24,5],[-24,1.5],[-44,1.5]],1.4,0,true,WP(0x2a2a38)],[[[-24,1],[-44,1],[-44,5],[-24,5]],1.5,6,false,SK(0xe8402a)],[[[-34,6],[-34,0],[-30,0],[-30,6]],1.3,2,true,WP(0xf4f4f0)]]);
    // 교토/오사카: 오층탑 + 신칸센
    lmPagoda(root,34,-12);B(180,.5,2.2,0x6a6a72,5,4.9,-4,{ns:true});for(const dz of[-.8,.8])B(180,.12,.16,0xcfcfd4,5,5.2,-4+dz,{ns:true});for(let i=0;i<31;i++){B(.9,4.6,.9,0x8a8a92,-80+i*5.8,2.3,-4);B(1.2,.3,2.6,0x7a7a84,-80+i*5.8,4.6,-4,{ns:true})}   // 고가 선로: 지도 끝에서 끝까지 이어진다
    const sk=makeTrain(0xf4f6fa,0x2a6ac8,4);sk.position.set(0,5.4,-4);root.add(sk);ticks.push(T=>{sk.position.x=((T*16)%165)-76});
    for(const [x,z] of[[26,-14],[42,-16],[30,2],[44,4]])treeIn(root,x,z,1.3,new THREE.MeshLambertMaterial({color:0xffb7d0}),new THREE.MeshLambertMaterial({color:0xf59ac0}));
    npcs(o,[[-30,6,.3,'film',false,SK(0xf4a8c0)],[-38,7,-.4,'wave',true,WP(0x2a8ae8)],[34,6,Math.PI,'film',true,WP(0xe8402a)],[28,5,.8,'idle',false,SK(0xffffff)]]);
    walkers(o,[[[[26,5],[44,5],[44,1],[26,1]],1.1,0,false,SK(0xf4d03a)]]);
  });
  /* ===== 🇨🇳 중국 ===== */
  zone('travel_cn',0xc9c3b4,({o,root,B,ticks})=>{
    lmGate(root,-36,-10,0xb8402a,0xe8c040,22);for(const dx of[-9,9]){const l=ZG(root,-36+dx,0,-4),b=bg(l);b(1.6,1.2,1.4,0xd8d0c0,0,.6,0);b(1,1.4,1,0xd8d0c0,0,1.9,.1);b(.9,.8,.8,0xd8d0c0,0,3,.3)}   // 석사자
    for(const [x,z] of[[-46,-1],[-26,-1]]){const p=makePanda();p.position.set(x,0,z-8);p.rotation.y=.4;root.add(p);ticks.push(T=>{p.position.y=Math.abs(Math.sin(T*1.4+x))*.05})}
    for(let i=0;i<14;i++)B(.2,3+Math.sin(i)*1,.2,0x4aa84a,-50+i*.5,1.8,-6,{ns:true});   // 대나무
    for(let i=0;i<12;i++)glow(.6,.9,.6,0xff3a3a,-46+i*2.6,5,2,root);B(32,.06,.06,0x3a2a22,-30,5.6,2,{ns:true});
    // 상하이: 동방명주 + 강 + 배
    lmPearl(root,36,-14);for(let i=0;i<8;i++){const h=rand(8,22);B(rand(2.5,4),h,3,[0x4a6a8a,0x6a8aa8,0x3a4a68][i%3],24+i*3.4,h/2,-22-(i%2)*3)}
    B(50,.1,9,0x3a7ab0,36,.06,-5,{ns:true});const bt=makeBoat(0xf4f0e0,0xc23a2a);bt.position.set(0,.2,-5);bt.scale.setScalar(.8);root.add(bt);ticks.push(T=>{bt.position.x=((T*3)%60)+12;bt.rotation.z=Math.sin(T*2)*.04});
    const bt2=makeFerry();bt2.position.set(0,.1,-7);bt2.rotation.y=Math.PI;root.add(bt2);ticks.push(T=>{bt2.position.x=56-((T*2.4)%50)});
    npcs(o,[[-34,6,.4,'film',true,WP(0xe8402a)],[-40,6.5,-.5,'wave',false,SK(0xf4d03a)],[32,6,Math.PI,'film',false,SK(0x2a8ae8)],[40,6,.6,'idle',true,WP(0x2a2a38)]]);
    walkers(o,[[[[-46,5],[-24,5],[-24,1],[-46,1]],1.1,0,true,WP(0xc23a3a)],[[[26,5],[46,5],[46,1],[26,1]],1.2,2,false,SK(0xf4f4f0)]]);
  });
  /* ===== 🇪🇺 유럽 ===== */
  zone('travel_eu',0xbab2a2,({o,root,B,ticks})=>{
    // 런던: 빅벤 + 이층버스 + 전화부스
    lmBigBen(root,-36,-12,1);B(30,.1,7,0x4a4a52,-34,.05,2,{ns:true});for(let i=0;i<10;i++)B(1.4,.03,.14,0xffffff,-48+i*3,.12,2,{ns:true});
    const bus=makeBus2();bus.position.set(0,0,2.5);root.add(bus);ticks.push(T=>{bus.position.x=((T*6)%90)-50});
    for(const x of[-44,-26]){B(.9,2.4,.9,0xd8362a,x,1.2,-2,{ns:true});B(.7,1.3,.06,0x8ac8e8,x,1.4,-1.52,{ns:true})}
    // 로마: 콜로세움 + 분수 + 베스파
    lmColosseum(root,36,-16);const f=ZG(root,34,0,3),fb=bg(f);fb(6,.7,6,0xd8d0c0,0,.35,0);fb(5,.5,5,0x7ad8ff,0,.7,0,{ns:true});fb(.8,2.6,.8,0xd8d0c0,0,1.5,0);const jets=[0,1,2].map(i=>glow(.2,1,.2,0xdff4ff,[0,1.2,-1.2][i],1.4,[0,1.2,-1.2][i],f));ticks.push(T=>jets.forEach((j,i)=>{j.scale.y=.6+Math.abs(Math.sin(T*3+i))*.8}));
    const vp=g=>{const v=new THREE.Group(),b=bg(v);b(1.6,.7,.6,0x2a8a5a,0,.7,0);b(.5,.8,.5,0x2a8a5a,.6,1.2,0);b(.1,.5,.8,0x222,.8,1.4,0,{ns:true});for(const x of[-.5,.6]){const w=meshIn(v,cylOf(.3,.3,.2,12),0x222,x,.3,0,false);w.rotation.x=Math.PI/2}return v};
    for(let i=0;i<2;i++){const v=vp();root.add(v);ticks.push(T=>{const a=(T*.35+i*3.14);v.position.set(34+Math.cos(a)*9,0,3+Math.sin(a)*3.8);v.rotation.y=-a-Math.PI/2})}
    for(const [x,z] of[[-40,6],[28,7],[42,5]])B(1.6,.3,.7,0x8a5a2b,x,.5,z);
    npcs(o,[[-34,6,.3,'film',true,WP(0x2a5fa8)],[-28,6,-.3,'wave',false,SK(0xffffff)],[30,6,Math.PI,'strum',true,WP(0xe8402a)],[40,6,.5,'film',false,SK(0xf4d03a)]]);
    walkers(o,[[[[-46,6],[-24,6],[-24,0],[-46,0]],1.2,0,false,SK(0x2a5fa8)],[[[26,7],[46,7],[46,-1],[26,-1]],1.1,4,true,WP(0x2a2a38)]]);
  });
  /* ===== 🇪🇬 이집트 ===== */
  zone('travel_eg',0xe8c878,({o,root,B,ticks})=>{
    // 옛 낙타(박스형) 숨기기
    root.children.forEach(c=>{if(c.isGroup&&((c.userData&&c.userData.i!==undefined)||(Math.abs(c.position.x+5)<.01&&Math.abs(c.position.z-1)<.01)))c.visible=false});
    // 중앙 낙타: 진짜 낙타 + 타는 사람
    const cc=makeCamel(0xc8a064,true);cc.position.set(-8,0,3);cc.rotation.y=.5;root.add(cc);ticks.push(T=>animCamel(cc,T,2.4));
    const car=[];for(let i=0;i<4;i++){const c=makeCamel(i%2?0xb8905a:0xc8a064,i===1);root.add(c);car.push(c);ticks.push(T=>{const x=((T*1.5+i*-7)%70)-35;c.position.set(x,0,2.6+Math.sin(i)*.4);c.rotation.y=0;animCamel(c,T+i,2.3)})}
    // 서쪽: 나일강 + 팰루카 + 야자
    B(46,.1,10,0x2a8ac8,-36,.07,-8,{ns:true});for(const [dx,t] of[[0,0],[10,3],[-12,6]]){const bt=makeBoat(0xf8f4e8,0x8a5a2b);root.add(bt);ticks.push(T=>{bt.position.set(-36+dx+Math.sin(T*.4+t)*9,.2,-8+Math.cos(T*.5+t)*1.5);bt.rotation.y=Math.cos(T*.4+t)>0?0:Math.PI;bt.rotation.z=Math.sin(T*2+t)*.04})}
    for(let i=0;i<8;i++)palmIn(root,-54+i*5,-1,1.2+((i*37)%3)*.1);for(let i=0;i<8;i++)palmIn(root,-54+i*5,-15,1.2);
    // 동쪽: 스핑크스 + 바자르 + 오아시스
    const sp=ZG(root,36,0,-10),sb=bg(sp);sb(8,2.4,3,0xd8b068,0,1.2,0);sb(2.6,2.6,2.4,0xd8b068,-4.6,3,0);sb(2.9,.6,2.6,0x4a7acc,-4.6,4.5,0);sb(2.4,1.8,2.2,0xdcb470,-4.6,3.7,0);sb(2,.9,1.6,0xd8b068,4.4,.45,0);
    for(const [x,c] of[[-4.5,0xcc4a3a],[0,0x2f8a8a],[4.5,0xe0b04a]]){stall(root,40+x,5,c)}
    B(6,.1,4,0x2a8ac8,26,.06,3,{ns:true});palmIn(root,24,2,1.3);palmIn(root,28,4,1.2);palmIn(root,25,5,1);
    const tent=meshIn(root,coneOf(3,3.4,4),0xf0e4c8,46,1.7,-3);tent.rotation.y=Math.PI/4;
    npcs(o,[[-30,7,.3,'film',false,SK(0xf4a8c0)],[-24,6,-.4,'wave',true,WP(0xf4f0d8,0xd8c090)],[30,7,Math.PI,'film',true,WP(0x2a8ae8)],[42,6,.5,'idle',false,SK(0xffffff)]]);
    walkers(o,[[[[-46,6],[-24,6],[-24,0],[-46,0]],1.1,0,true,WP(0xf4f0d8,0xd8c090)],[[[28,6],[48,6],[48,0],[28,0]],1.0,3,false,SK(0xf4f0d8,0xd8c090)]]);
  });
  /* ===== 🇺🇸 미국 ===== */
  zone('travel_us',0x5a5a62,({o,root,B,ticks})=>{
    // 서쪽: 자유의 여신상 섬 + 페리
    B(46,.1,26,0x2a78b8,-36,.05,-14,{ns:true});B(14,.5,10,0x7ab85a,-36,.3,-16);lmLiberty(root,-36,-16);
    const fy=makeFerry();root.add(fy);ticks.push(T=>{fy.position.set(-60+((T*2.6)%50),.15,-6);});
    B(24,.3,5,0xa8a8a0,-36,.15,3,{ns:true});for(const [x,z] of[[-44,5],[-28,5.5]])stall(root,x,z,0xe8402a);   // 핫도그 노점
    // 동쪽: 센트럴 파크 + 브루클린 브리지
    B(30,.1,24,0x6ab84a,38,.06,-4,{ns:true});B(7,.1,5,0x4aa8e8,40,.1,-6,{ns:true});for(let i=0;i<10;i++)treeIn(root,26+(i%5)*5,-12-Math.floor(i/5)*5,1.2);
    lmBridge(root,40,-26,40);
    const cab=simpleCar(0xffd23f,'taxi');root.add(cab);ticks.push(T=>{cab.position.set(20+((T*5)%46),0,10.4);cab.rotation.y=0});
    const cab2=simpleCar(0xffd23f,'taxi');root.add(cab2);ticks.push(T=>{cab2.position.set(70-((T*5.5)%90),0,12);cab2.rotation.y=Math.PI});
    npcs(o,[[-36,7,.4,'film',true,WP(0xe8402a)],[-28,8.4,-.3,'film',false,SK(0x2a5fa8)],[30,7,Math.PI,'strum',true,WP(0x2a2a38)],[38,6,.5,'wave',false,SK(0xf4d03a)]]);
    walkers(o,[[[[24,5],[50,5],[50,1],[24,1]],2.4,0,true,WP(0x3a8a4a,0x2a2a38)],[[[26,6],[50,6],[50,2],[26,2]],1.2,5,false,SK(0xe8a8c0)],[[[-46,6],[-24,6],[-24,0],[-46,0]],1.2,2,true,WP(0x2a5fa8)]]);
  });
  /* ===== 🇷🇺 러시아 ===== */
  zone('travel_ru',0xf4f8ff,({o,root,B,ticks})=>{
    const sn=new THREE.MeshLambertMaterial({color:0xf4f8ff});
    // 서쪽: 모스크바 — 스파스카야 시계탑 + 지하철 입구 + GUM 상점
    lmSpasskaya(root,-34,-12);B(24,5,5,0xe8d8c0,-48,2.5,-8);for(let i=0;i<8;i++)glow(.5,.5,.1,0xffe8a0,-58+i*3,3,-5.4,root);
    B(3,2.6,3,0xc8c8d0,-26,1.3,3);canvasPlane(2,.8,200,80,(c,w,h)=>{c.fillStyle='#d8362a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 44px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('M',w/2,h/2)},root,-26,3.2,4.55,0);
    for(const x of[-44,-38,-30])stall(root,x,5.5,0xd8362a);
    // 동쪽: 시베리아 — 기차 + 통나무집 + 모닥불
    B(175,.4,2.4,0x4a4a52,5,.2,-8,{ns:true});for(let i=0;i<86;i++)B(.4,.15,3,0x6a4a2a,-80+i*2,.1,-8,{ns:true});for(const dz of[-.8,.8])B(175,.12,.14,0x9a9aa2,5,.48,-8+dz,{ns:true});   // 선로: 지도 끝에서 끝까지
    const tr=makeTrain(0x2f8a5a,0xc23a2a,5);tr.position.set(0,.5,-8);root.add(tr);ticks.push(T=>{tr.position.x=((T*7)%170)-80});
    for(const [x,z] of[[32,-16],[40,-14],[48,-16]]){const g=ZG(root,x,0,z),b=bg(g);b(6,3.4,5,0x8a5a2b,0,1.7,0);b(7,.5,5.6,0xf4f8ff,0,3.7,0);b(6.4,.4,5.2,0xf4f8ff,0,4.2,0);b(1.2,1.6,.2,0x5a3a22,0,.9,2.6,{ns:true});for(const dx of[-2,2])b(1,1,.2,0xe8d88a,dx,1.9,2.6,{ns:true})}
    const fire=glow(1.2,1.6,1.2,0xff7a20,38,.9,5,root);const lt=new THREE.PointLight(0xff8a30,1,14);lt.position.set(38,1.5,5);root.add(lt);for(let i=0;i<6;i++)B(.3,.3,1.4,0x6a4a2a,38+Math.cos(i)*.9,.2,5+Math.sin(i)*.9,{ns:true}).rotation.y=i;
    ticks.push(T=>{setC(fire,Math.sin(T*11)>0?0xff7a20:0xffc040);fire.scale.y=.8+Math.abs(Math.sin(T*6))*.5;lt.intensity=.8+Math.abs(Math.sin(T*9))*.6});
    for(const [x,z] of[[44,6],[48,3]]){const s=ZG(root,x,0,z),b=bg(s);b(1.5,1.5,1.5,0xf4f8ff,0,.75,0);b(1.1,1.1,1.1,0xf4f8ff,0,1.9,0);b(.8,.8,.8,0xf4f8ff,0,2.8,0);b(.12,.12,.12,0x222,.2,2.9,.4,{ns:true});b(.5,.1,.1,0xff8a2a,0,2.8,.45,{ns:true})}   // 눈사람
    B(10,.1,6,0xcfe8f8,44,.06,0,{ns:true});   // 스케이트장
    for(const [x,z,w,d] of[[-60,0,8,2]])pineIn(root,x,z,1.4,null,true);for(let i=0;i<10;i++){pineIn(root,18+(i%5)*10,-20-(i%2)*4,1.5,null,true);pineIn(root,-58+(i%5)*9,-20,1.5,null,true)}
    const WARM=(c)=>({top:c,bottom:0x3a3f52,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x2a2a30,cap:0x6a4a3a});
    npcs(o,[[-34,6,.3,'film',true,WARM(0x8a2a2a)],[-28,6,-.3,'wave',false,WARM(0x2a5fa8)],[38,7,Math.PI,'idle',true,WARM(0x4a6a4a)],[34,6,.6,'film',false,WARM(0xc23a6a)]]);
    walkers(o,[[[[44,3],[48,-1],[40,-1],[40,3]],1.8,0,true,WARM(0x2a8ae8)],[[[-46,6],[-24,6],[-24,0],[-46,0]],1.1,0,false,WARM(0x8a2a2a)]]);
  });
  /* ===== 🇧🇷 브라질 ===== */
  zone('travel_br',0xf2d9a0,({o,root,B,ticks})=>{
    // 서쪽: 리우 — 예수상 + 케이블카
    lmChrist(root,-36,-20);meshIn(root,coneOf(7,12,5),0x5a9a4a,-54,6,-22);meshIn(root,coneOf(6,9,5),0x6aaa5a,-20,4.5,-20);
    B(30,.15,.15,0x2a2a32,-36,9,-10,{ns:true});const cab=ZG(root,-36,8,-10);box(1.6,1.2,1.4,0xe8402a,0,-.8,0,cab);box(.1,.7,.1,0x2a2a32,0,0,0,cab,{ns:true});ticks.push(T=>{cab.position.x=-50+((T*3)%28)});
    for(const [x,z] of[[-48,5],[-30,6]])stall(root,x,z,0x2a8a5a);
    // 동쪽: 코파카바나 해변 — 파도 · 비치발리볼 · 삼바
    B(60,.06,16,0xf6e4b0,40,.04,-4,{ns:true});B(60,.1,18,0x2ab8e8,40,.08,-22,{ns:true});
    const waves=[];for(let i=0;i<6;i++){const w=B(60,.12,.5,0xffffff,40,.14,-16-i*.5,{ns:true});w.material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true});waves.push(w)}ticks.push(T=>waves.forEach((w,i)=>{w.position.z=-14-((T*.6+i/6)%1)*5;w.material.opacity=1-((T*.6+i/6)%1)}));
    for(const [x,z,c] of[[28,0,0xe8402a],[34,1,0xf4d03a],[42,-1,0x2a8ae8],[48,0,0x3aa86a]]){B(.1,2.2,.1,0x8a6a3a,x,1.1,z,{ns:true});meshIn(root,coneOf(2,.8,8),c,x,2.4,z)}
    for(let i=0;i<7;i++)palmIn(root,24+i*4,-9,1.2);
    B(.12,2.4,.12,0x8a6a3a,36,1.2,-4);B(.12,2.4,.12,0x8a6a3a,42,1.2,-4);B(6,.9,.04,0xf4f4f0,39,2,-4,{ns:true});
    const parrots=[0,1,2].map(i=>{const p=ZG(root,0,0,0),b=bg(p);b(.5,.3,.3,[0xe8402a,0x2a8ae8,0xf4d03a][i],0,0,0);b(.2,.2,.2,[0xe8402a,0x2a8ae8,0xf4d03a][i],.3,.1,0);const w=b(.9,.06,.3,0x2a8a5a,0,.1,0,{ns:true});return {p,w}});
    ticks.push(T=>parrots.forEach(({p,w},i)=>{const a=T*.5+i*2;p.position.set(36+Math.cos(a)*12,6+Math.sin(T+i)*1.2,-6+Math.sin(a)*6);p.rotation.y=-a;w.rotation.z=Math.sin(T*14)*.7}));
    const FEA=(c)=>({top:c,bottom:0xf4d03a,jacket:null,tie:null,skirt:true,ribbon:0xff2a8a,shoe:0xf4d03a,cap:null});
    npcs(o,[[30,5,.2,'dance',false,FEA(0x2a8a5a)],[33,5.5,-.2,'dance',true,WP(0xf4d03a,0x2a8a5a)],[37,5,.3,'dance',false,FEA(0xe8402a)],[40,5.5,-.3,'dance',true,WP(0x2a8ae8,0xf4f4f0)],[-34,6,.3,'film',true,WP(0xe8402a)],[-28,6,-.3,'wave',false,SK(0xf4d03a)]]);
    walkers(o,[[[[24,6],[50,6],[50,2],[24,2]],1.2,0,false,FEA(0x2a8ae8)],[[[-46,6],[-24,6],[-24,0],[-46,0]],1.1,4,true,WP(0x2a8a5a,0xf4d03a)]]);
  });
  /* ===== 🇦🇺 호주 ===== */
  zone('travel_au',0x6ab85a,({o,root,B,ticks})=>{
    // 서쪽: 시드니 — 오페라하우스 + 하버브리지 + 페리
    B(60,.1,30,0x2a8ac8,-38,.05,-14,{ns:true});B(24,.6,12,0xd8d0c0,-34,.3,-8);lmOpera(root,-34,-8);lmHarbour(root,-52,-24);
    const fy=makeFerry();root.add(fy);ticks.push(T=>{fy.position.set(-66+((T*2.4)%60),.2,-16);});
    for(let i=0;i<6;i++)palmIn(root,-46+i*5,4,1.1);for(const x of[-44,-26])stall(root,x,5.5,0x3a8ac8);
    // 동쪽: 아웃백 — 울룰루 + 캥거루 + 코알라
    lmUluru(root,40,-18);for(let i=0;i<10;i++)B(rand(1.5,3),.2,rand(1.5,3),0xc87a4a,24+rand(0,26),.1,rand(-10,3),{ns:true});
    const ks=[];for(let i=0;i<4;i++){const k=makeKangaroo();root.add(k);ks.push(k)}
    ticks.push(T=>ks.forEach((k,i)=>{const ph=T*1.6+i*1.7,hop=Math.abs(Math.sin(ph));k.position.set(34+Math.sin(T*.3+i*2)*9+i*1.2,hop*1.1,-2+Math.cos(T*.25+i)*3);k.rotation.y=Math.cos(T*.3+i*2)>0?0:Math.PI;k.userData.torso.rotation.z=-.5+Math.sin(ph)*.12}));
    for(const [x,z] of[[28,-8],[44,-8]]){const t=ZG(root,x,0,z),b=bg(t);b(.5,5,.5,0x8a7a6a,0,2.5,0);b(3,1.4,3,0x6a8a5a,0,5.4,0);b(2.2,1,2.2,0x7a9a6a,0,6.4,0);const ko=makeKoala();ko.position.set(0,2.5,.35);t.add(ko)}
    const em=ZG(root,46,0,2),eb=bg(em);eb(.7,1.1,.5,0x6a5a4a,0,1.5,0);eb(.2,1.2,.2,0x6a5a4a,.4,2.4,0);eb(.35,.3,.2,0x6a5a4a,.5,3.0,0);for(const s of[1,-1])eb(.14,1,.14,0x8a7a6a,0,.5,s*.15);
    npcs(o,[[-36,7,.3,'film',false,SK(0xf4d03a)],[-30,6,-.3,'wave',true,WP(0x2a8ae8)],[36,7,Math.PI,'film',true,WP(0xc8a060,0x6a5a3a)],[44,6,.5,'idle',false,SK(0xf4f4f0)]]);
    walkers(o,[[[[-46,6],[-24,6],[-24,0],[-46,0]],1.2,0,true,WP(0xf4d03a,0x2a5fa8)],[[[26,6],[48,6],[48,0],[26,0]],1.0,3,false,SK(0xc8a060)]]);
  });
  /* 낮 하늘을 가로지르는 비행기 (모든 여행지) */
  for(const k of Object.keys(SCENES)){if(!k.startsWith('travel_'))continue;const o=SCENES[k],p=makePlane();p.scale.setScalar(1.3);o.root.add(p);const prev=o.tick;o.tick=(T,a,b)=>{if(prev)prev(T,a,b);const x=((T*9)%260)-130;p.position.set(x,38+Math.sin(T*.2)*2,-30)}}
})();
