/* ===== 🌟 새 바탕 장면 5곳 (3차) — 회의실·콘서트홀·방송국·영화·상담실 자리에 변화 =====
 * yacht_deck 노을 요트 갑판 · festival_field 한밤 야외 페스티벌 · tv_dressing 방송국 분장 대기실
 * drive_in_cinema 야외 자동차 극장 · lakeside_bench 달밤 호숫가 벤치
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 에서 바탕 이름만 바꾼다.
 * 주인공은 앞쪽 가운데에 서고 소품(kits)이 주위에 생기므로, 가운데 앞쪽은 비워 둔다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room3 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};
  const stars=(c,w,h,n)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.4+rnd(i+3)*.6;c.fillRect(rnd(i)*w,rnd(i+50)*h*.6,1+rnd(i+9)*1.5,1+rnd(i+9)*1.5)}c.globalAlpha=1};

  /* ============ ⛵ 노을 요트 갑판 ============ */
  W('yacht_deck',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a4a8a');g.addColorStop(.45,'#e0708a');g.addColorStop(.72,'#ffb060');g.addColorStop(1,'#ffe0a0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe8b0';c.beginPath();c.arc(w*.7,h*.7,34,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(60+i*120,70+(i%2)*40,70,10,0,0,PI*2);c.fill()}c.fillStyle='#4a3a5a';c.beginPath();c.moveTo(0,h*.8);for(let x=0;x<=w;x+=20)c.lineTo(x,h*.78-Math.max(0,Math.sin(x*.012+1)*26));c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('yacht_deck',0x2a78b0,sky,{pos:[10.5,6.4,16],look:[.6,1.6,-3.4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.7},0xf4b88a);const {B,M,root}=k;
    /* 바다 물결 */
    const wv=[];for(let i=0;i<16;i++)wv.push(glow(3+rnd(i)*3,.02,.12,0xbfe4ff,(rnd(i+4)-.5)*50,.03,-12-rnd(i+8)*22,root));k.ticks.push(T=>wv.forEach((m,i)=>{m.position.x+=Math.sin(T*.4+i)*.01;m.visible=Math.sin(T*1.3+i*2)>-.5}));
    /* 갑판과 선체 */
    B(14,.5,24,0xf2f0ea,0,.0,.0,{ns:true});B(13.2,.06,23.2,0xc89a66,0,.27,0);for(let i=0;i<14;i++)B(.03,.01,23.2,0x9a7040,-6.5+i*1,.31,0,{ns:true});
    for(const s of[-1,1]){B(.25,.9,24,0xffffff,s*6.9,.9,0);B(.3,.1,24,0xc89a66,s*6.9,1.4,0,{ns:true})}
    B(14,.9,.25,0xffffff,0,.9,-11.8);B(14,.1,.3,0xc89a66,0,1.4,-11.8,{ns:true});
    /* 돛대와 돛 */
    CYL(k,.12,.16,10,0xe8e4dc,-9,5.3,-8.5);B(.1,.1,5.4,0xe8e4dc,-9,3.2,-6,{ns:true});
    {const g=grp(root,-9.1,3.4,-6);const m=new THREE.Mesh(new THREE.PlaneGeometry(.04,.04),new THREE.MeshLambertMaterial({color:0xffffff}));g.add(m);const sail=new THREE.Mesh(new THREE.PlaneGeometry(5,6.4),new THREE.MeshLambertMaterial({color:0xfff6e8,side:THREE.DoubleSide}));sail.rotation.y=PI/2;sail.position.set(0,2.8,-.2);g.add(sail);k.ticks.push(T=>{sail.rotation.z=Math.sin(T*.8)*.02;sail.position.y=2.8+Math.sin(T*.8)*.04})}
    /* 깃발 */
    {const f=glow(.9,.5,.04,0xff5a4a,-9,10,-8.5,root);k.ticks.push(T=>{f.rotation.y=Math.sin(T*3)*.35})}
    /* 오른쪽 탁자: 샴페인 · 앉은 사람 */
    CYL(k,.8,.8,.08,0xf4f0e8,-3.4,.95,-3.2);CYL(k,.08,.2,.65,0x6a6a72,-3.4,.6,-3.2);
    for(const [dx,dz] of[[-.3,-.1],[.3,.1],[0,.35]]){B(.1,.3,.1,0x9ad0a8,-3.4+dx,1.14,-3.2+dz,{ns:true});}
    chair(root,-4.2,-1.8,0xf0ece4,0xf0ece4);chair(root,-2.6,-1.8,0xf0ece4,0xf0ece4);k.npc(-4.2,-1.8,PI,'sit',true,45,out(0xf0f0f4,0x3a4a6a,{jacket:0x1a2a4a}));k.npc(-2.6,-1.8,PI,'sit',false,38,out(0xe8708a,0xf4f0e8));
    /* 선수 쪽 구명튜브와 의자 */
    for(const [x,z] of[[-6.5,-1],[-6.5,-8]]){const t=new THREE.Mesh(new THREE.TorusGeometry(.4,.12,8,16),new THREE.MeshLambertMaterial({color:0xff5a3a}));t.position.set(x,1.1,z);t.rotation.y=PI/2;root.add(t)}
    for(const z of[-5,-3.8]){M(new THREE.BoxGeometry(1.4,.12,.55),0xf4f0e8,3.4,.5,z).rotation.z=.18}
    /* 서 있는 사람 (난간 쪽) */
    k.npc(-5,-9.8,PI,'idle',true,36,out(0x4a6a9a,0xe8e4dc));k.npc(-3.8,-9.8,PI,'idle',false,32,out(0xf4d8a8,0x3a3a4a));
    /* 줄 전구 */
    const bl=[];for(let i=0;i<10;i++)bl.push(glow(.18,.18,.18,0xffe090,-5.5+i*1.2,3.3-Math.abs(i-4.5)*.05,-9.8,root));B(12,.02,.02,0x3a3a42,0,3.4,-9.8,{ns:true});sparkle(k,bl,.9);
    /* 갈매기 */
    const bd=[];for(let i=0;i<4;i++)bd.push(glow(.4,.04,.12,0xffffff,0,0,0,root));k.ticks.push(T=>bd.forEach((m,i)=>{const q=(T*.05+i*.25)%1;m.position.set(-22+q*44,8+Math.sin(T*1.5+i)*.5+i*.8,-16-i*2);m.rotation.z=Math.sin(T*6+i)*.4}));
    run(k,0xf4b88a);
  });

  /* ============ 🎆 한밤 야외 페스티벌 ============ */
  W('festival_field',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0a2a');g.addColorStop(1,'#3a1a5a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,90);c.fillStyle='#1a1030';c.beginPath();c.moveTo(0,h*.8);for(let x=0;x<=w;x+=22)c.lineTo(x,h*.72+Math.sin(x*.03)*10);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('festival_field',0x2a3a2a,sky,{pos:[9.5,5.2,12.5],look:[0,2.3,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.9,sun:.2},0x14102a);const {B,M,root}=k;
    /* 큰 무대 */
    B(20,1.2,7,0x1a1a24,0,.6,-12);B(20,.1,7.2,0x2a2a38,0,1.25,-12,{ns:true});
    for(const x of[-9.6,9.6]){B(.5,11,.5,0x2a2a32,x,5.5,-14.4);B(.5,.5,6,0x2a2a32,x,10.6,-12)}B(19.8,.5,.5,0x2a2a32,0,10.8,-14.4,{ns:true});B(19.8,.5,.5,0x2a2a32,0,8.6,-9.6,{ns:true});
    const led=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++)led.push(glow(3.6,2.6,.1,0x4a2aff,-8+i*4,5.2+j*1.5*0+ (j-1)*0,-14.1,root));
    for(let i=0;i<5;i++)led[i*3].position.y=6;for(let i=0;i<5;i++){led[i*3+1].visible=false;led[i*3+2].visible=false}
    k.ticks.push(T=>led.forEach((m,i)=>{if(i%3)return;m.material.color.setHSL((T*.08+i*.07)%1,.9,.5)}));
    /* 무대 조명 빔 */
    const lz=[];for(let i=0;i<8;i++){const x=-8+i*2.3;const b=glow(.35,.35,.35,0xffffff,x,9.6,-9.6,root);const bm=glow(.08,9,.08,0xaaccff,x,5,-8.2,root);bm.material.transparent=true;bm.material.opacity=.28;lz.push([bm,i])}
    k.ticks.push(T=>lz.forEach(([m,i])=>{m.rotation.z=Math.sin(T*1.1+i)*.55;m.rotation.x=Math.cos(T*.9+i*1.3)*.3;m.material.color.setHSL((T*.1+i*.12)%1,.8,.65)}));
    /* 스피커 탑 */
    for(const x of[-11.5,11.5]){B(1.8,3.4,1.6,0x1a1a22,x,1.7,-10);CYL(k,.5,.5,.1,0x3a3a44,x,1,-9.15);CYL(k,.5,.5,.1,0x3a3a44,x,2.4,-9.15)}
    /* 관객 실루엣: 가운데 길을 비우고 양옆에 */
    const arms=[];for(let i=0;i<64;i++){const side=i%2?1:-1;const x=side*(3.6+rnd(i)*7);const z=-1.5-rnd(i+20)*5.5;const c=[0x1e1a2e,0x261c34,0x1a2234][i%3];M(new THREE.CylinderGeometry(.22,.26,.9,6),c,x,.55,z);M(new THREE.SphereGeometry(.2,6,5),0x2a2030,x,1.15,z);if(i%3===0){const s=glow(.06,.5,.06,[0xff4a8a,0x4aff8a,0x4adaff,0xffe04a][i%4],x+.2,1.5,z,root);arms.push([s,i])}}
    k.ticks.push(T=>arms.forEach(([s,i])=>{s.position.y=1.5+Math.sin(T*3+i)*.18;s.rotation.z=Math.sin(T*3+i)*.4}));
    /* 바닥 줄 조명과 깃발 */
    for(const s of[-1,1])for(let i=0;i<8;i++)glow(.2,.06,.2,0xffd060,s*2.6,.06,3-i*1.6,root);
    for(let i=0;i<6;i++){const x=-12+i*4.8;B(.1,3,.1,0x6a6a72,x,1.5,-2.2,{ns:true});glow(.9,.5,.04,[0xff5a8a,0x5adaff,0xffe05a][i%3],x+.5,2.8,-2.2,root)}
    /* 푸드트럭 */
    B(3.4,2.2,2,0xf0e8d0,-10.5,1.1,1.5);B(2.6,.8,.1,0xff5a3a,-10.5,1.6,.45,{ns:true});glow(2.4,.5,.04,0xffd060,-10.5,2.5,.4,root);
    /* 꽃가루 / 불꽃 */
    const fl=[];for(let i=0;i<24;i++)fl.push(glow(.12,.12,.12,[0xff4a8a,0xffe04a,0x4adaff][i%3],(rnd(i)-.5)*18,6+rnd(i+9)*4,-9-rnd(i+4)*2,root));k.ticks.push(T=>fl.forEach((m,i)=>{m.position.y-=.02+(i%3)*.01;m.position.x+=Math.sin(T+i)*.01;if(m.position.y<2)m.position.y=10}));
    run(k,0x14102a);
  });

  /* ============ 💡 방송국 분장 대기실 ============ */
  W('tv_dressing',()=>{
    const k=IN('tv_dressing',18,12,4.4,0x9a7a5a,0xd8c0b0,0xe8e0d8,'wood',{pos:[11.5,6,14.4],look:[.4,1.6,-2.8]},{hemi:1,sun:.35},0xe8dcd0,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 전구 거울 세 개와 화장대 */
    B(17.4,.9,.9,0xf4f0e8,0,.45,zb+.5);B(17.4,.06,1,0xe0d4c8,0,.93,zb+.5,{ns:true});
    for(const x of[-5.6,0,5.6]){B(4.2,2.4,.08,0x2a2230,x,2.2,zb+.1,{ns:true});M(new THREE.BoxGeometry(3.8,2,.04),0xcfe8f4,x,2.2,zb+.16);for(let i=0;i<9;i++){glow(.16,.16,.1,0xfff0b0,x-2+i*.5,3.35,zb+.2,root);glow(.16,.16,.1,0xfff0b0,x-2+i*.5,1.05,zb+.2,root)}for(let j=0;j<3;j++){glow(.16,.16,.1,0xfff0b0,x-2,1.5+j*.7,zb+.2,root);glow(.16,.16,.1,0xfff0b0,x+2,1.5+j*.7,zb+.2,root)}
      for(let i=0;i<5;i++)B(.18,.3,.18,[0xe85a7a,0xd8a050,0x7a9ac8,0xf4c8d8,0x3a3a42][i],x-1.2+i*.5,1.1,zb+.55,{ns:true})}
    k.lamp(0,3.7,-1,0xfff4e0,.9,14);
    /* 화장 의자 두 개, 한 명은 분장 받는 중 */
    for(const x of[-5.6,0]){chair(root,x,-3.2,0x2a2a32,0x2a2a32)}
    k.npc(-5.6,-3.2,PI,'sit',false,27,out(0xf4a0c0,0x2a2a38));k.npc(-5.6,-4.6,0,'idle',false,34,out(0x3a3a42,0x3a3a42));
    /* 의상 행거 */
    B(.08,2.2,.08,0x8a8a92,-8,1.1,-1.2,{ns:true});B(.08,2.2,.08,0x8a8a92,-5.6,1.1,-1.2,{ns:true});B(2.5,.06,.06,0x8a8a92,-6.8,2.2,-1.2,{ns:true});
    for(let i=0;i<9;i++)B(.2,1.2+rnd(i)*.4,.5,[0xe85a7a,0x4a7ac8,0xf4c840,0x3a9a6a,0x9a5ac8,0xffffff,0x2a2a32][i%7],-7.8+i*.28,1.4,-1.2,{ns:true});
    /* 오른쪽: 대기실 소파와 모니터 (생방송 화면) */
    chair(root,6,-1.6,0x7a3a4a,0x7a3a4a);chair(root,7,-1.6,0x7a3a4a,0x7a3a4a);k.npc(6.5,-1.6,PI,'sit',true,31,out(0x6a8ab0,0x2a2a38));
    B(3.2,1.9,.12,0x1a1a22,7.8,2.6,zb+.1);canvasPlane(3,1.7,300,170,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a4a8a');g.addColorStop(1,'#8a2a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.fillText('LIVE',20,50);c.fillStyle='#ff3a3a';c.beginPath();c.arc(w-30,30,10,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(20,h-44,w-40,24)},root,7.8,2.6,zb+.18);
    /* 출연 시간표와 문 */
    B(1.6,2.8,.14,0x6a4a30,-8.5,1.4,zb+.1);k.sign('출연자 대기실',-8.5,3.1,zb+.2,2,.34,'#f4e8c8','#3a2a20');
    {const e=glow(1.6,.4,.06,0xff2a2a,-8.5,3.7,zb+.2,root);k.ticks.push(T=>{e.visible=(T%4)<3})}
    /* 꽃다발과 화분 */
    for(const x of[-2.8,2.8]){B(.5,.4,.5,0xd8d0c4,x,1.2,zb+.5,{ns:true});for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.16,6,5),[0xe85a7a,0xf4c840,0xffffff,0xc84a9a,0xf4a0c0][i],x+(i-2)*.12,1.55+(i%2)*.1,zb+.5)}
    k.plant(-8.2,3.6,1.4);k.plant(8.2,4,1.3);
    /* 스태프가 서류를 들고 지나감 */
    k.walk([[-3,.4],[3,.4],[3,1],[-3,1]],.6,0,false,28,out(0x2a2a32,0x2a2a32));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🚗 야외 자동차 극장 ============ */
  W('drive_in_cinema',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0e2a');g.addColorStop(1,'#2a2a4a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,110);c.fillStyle='#f4f0d8';c.beginPath();c.arc(w*.82,h*.2,22,0,PI*2);c.fill();c.fillStyle='#14182a';c.beginPath();c.moveTo(0,h*.78);for(let x=0;x<=w;x+=20)c.lineTo(x,h*.74+Math.sin(x*.025)*12);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('drive_in_cinema',0x3a3a46,sky,{pos:[7,6,16],look:[0,2.4,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.9,sun:.2},0x10142a);const {B,M,root}=k;
    /* 대형 스크린 */
    B(.5,9.5,.5,0x5a5a62,-6.6,4.75,-14.6);B(.5,9.5,.5,0x5a5a62,6.6,4.75,-14.6);B(14.4,6.6,.4,0x1a1a22,0,6.6,-14.5);
    canvasPlane(13.4,5.7,670,285,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffcf80');g.addColorStop(.6,'#e0708a');g.addColorStop(1,'#3a2a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#2a1a3a';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=30)c.lineTo(x,h*.72-Math.abs(Math.sin(x*.01))*60);c.lineTo(w,h);c.fill();c.fillStyle='#fff3d0';c.beginPath();c.arc(w*.7,h*.38,48,0,PI*2);c.fill();c.fillStyle='#fff';c.font='bold 44px sans-serif';c.textAlign='center';c.fillText('THE  LAST  SUMMER',w/2,70)},root,0,6.6,-14.27);
    {const gl=glow(14,6.4,.04,0xffe8c0,0,6.6,-14.2,root);gl.material.transparent=true;gl.material.opacity=.1;k.ticks.push(T=>{gl.material.opacity=.08+Math.sin(T*2)*.03})}
    /* 영사실 (뒤쪽 낮은 건물) 아닌 앞쪽 영사기 빛줄기 */
    
    /* 자동차들: 뒷모습 (미등) */
    const car=(x,z,col,s)=>{const g=grp(root,x,0,z);const b=Bx(g);b(2.6*s,.7,1.2,col,0,.55,0);b(1.5*s,.6,1.0,col,-.1,1.1,0,{ns:true});b(1.4*s,.4,.95,0x8ac0e0,-.1,1.12,0,{ns:true});for(const dz of[-.5,.5]){const t=glow(.12,.14,.04,0xff2a2a,1.31*s,.6,dz,g);const w1=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.2,10),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w1.rotation.x=PI/2;w1.position.set(.8*s,.3,dz*1.1);g.add(w1);const w2=w1.clone();w2.position.x=-.8*s;g.add(w2)}return g};
    const cols=[0xc84a3a,0x3a6ac8,0xe8c040,0xf4f0e8,0x3a8a5a,0x8a4ac8];
    [[-6,-2,0],[-9.2,-5,1],[-5.4,-8,2],[7,-2.4,3],[9.6,-6,4],[5.8,-9.6,5]].forEach(([x,z,c],i)=>{const g=car(x,z,cols[c],1);g.rotation.y=PI/2*(x<0?-1:1)*0+(x<0?-PI/2:PI/2)*0;g.rotation.y=-PI/2})
    /* 차 지붕/트렁크에 앉은 사람 대신 서 있는 관객 */
    k.npc(-7.8,-.2,PI,'idle',true,28,out(0x6a4a8a,0x3a3a4a));k.npc(-6.9,-.1,PI,'idle',false,27,out(0xf4a0b8,0x3a3a4a));k.npc(8,-.4,PI,'idle',true,35,out(0x4a7a5a,0x2a2a38));
    /* 팝콘 가판 */
    B(2.6,1.2,1.6,0xf0e8d0,-10.6,.6,3.4);B(2.9,.2,1.9,0xe0402a,-10.6,2.2,3.4,{ns:true});for(let i=0;i<5;i++)B(.5,.1,1.9,0xffffff,-11.8+i*.6,2.12,3.4,{ns:true});B(.1,1.0,.1,0x8a8a92,-11.7,1.7,2.55,{ns:true});B(.1,1.0,.1,0x8a8a92,-9.5,1.7,2.55,{ns:true});glow(2,.3,.04,0xffd060,-10.6,1.7,2.5,root);
    /* 줄 전구 기둥 */
    const bl=[];for(const x of[-12,0,12]){B(.12,4.2,.12,0x3a3a42,x,2.1,-4);for(let i=0;i<6;i++)bl.push(glow(.18,.18,.18,0xffd890,x+(i-2.5)*.9*(x>=12?-1:1)*.9,3.9-(i%2)*.1,-4,root))}sparkle(k,bl,.8);
    run(k,0x10142a);
  });

  /* ============ 🌙 달밤 호숫가 벤치 ============ */
  W('lakeside_bench',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1230');g.addColorStop(1,'#2a4a6a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,100);const mg=c.createRadialGradient(w*.68,h*.28,2,w*.68,h*.28,80);mg.addColorStop(0,'rgba(255,250,220,.95)');mg.addColorStop(.25,'rgba(255,250,220,.5)');mg.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=mg;c.fillRect(0,0,w,h);c.fillStyle='#f8f4dc';c.beginPath();c.arc(w*.68,h*.28,26,0,PI*2);c.fill();c.fillStyle='#0e1a2a';c.beginPath();c.moveTo(0,h*.8);for(let x=0;x<=w;x+=20)c.lineTo(x,h*.72-Math.max(0,Math.sin(x*.016+.5))*50);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('lakeside_bench',0x2a4a3a,sky,{pos:[8.6,5,12.2],look:[0,1.3,-4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.25},0x0e1830);const {B,M,root}=k;
    /* 호수 */
    B(40,.05,22,0x1a3a5a,0,.03,-16,{ns:true});
    const rf=[];for(let i=0;i<9;i++)rf.push(glow(2.4-i*.18,.02,.14,0xfff4c8,9-i*.06,.07,-6-i*1.6,root));k.ticks.push(T=>rf.forEach((m,i)=>{m.position.x=9+Math.sin(T*.8+i)*.35;m.visible=Math.sin(T*1.7+i*1.4)>-.6}));
    /* 호숫가 산책로와 나무 데크 */
    B(26,.05,2.6,0x8a6a4a,0,.05,-1.4,{ns:true});for(let i=0;i<26;i++)B(.03,.01,2.6,0x6a4a30,-12.5+i,.08,-1.4,{ns:true});
    for(let i=0;i<14;i++){B(.1,.6,.1,0x4a3220,-11+i*1.7,.3,-2.8,{ns:true})}B(23,.05,.05,0x4a3220,0,.62,-2.8,{ns:true});
    /* 가로등 */
    for(const x of[-6,6]){B(.1,3.2,.1,0x2a2a32,x,1.6,-.4);glow(.5,.4,.5,0xffe8b0,x,3.3,-.4,root);k.lamp(x,3.2,-.4,0xffd890,.7,8)}
    /* 벤치 (두 칸) + 앉은 사람 */
    for(const x of[5.2,6.2])chair(root,x,-.9,0x6a4a30,0x6a4a30);k.npc(5.7,-.9,PI,'sit',false,67,out(0xc8a0b8,0x3a3a4a,{jacket:0x6a5a7a}));
    for(const x of[-6.8,-5.8])chair(root,x,-.9,0x6a4a30,0x6a4a30);
    /* 수양버들 */
    CYL(k,.35,.5,4,0x4a3a2a,-10,2,-2.6);for(let i=0;i<22;i++){const a=i/22*PI*2;const x=-10+Math.cos(a)*1.9,z=-2.6+Math.sin(a)*1.9;B(.08,3.2,.08,0x3a6a4a,x,2.3,z,{ns:true})}M(new THREE.SphereGeometry(1.6,8,6),0x3a7a4a,-10,4.3,-2.6);
    /* 갈대 */
    for(let i=0;i<30;i++){const x=-12+rnd(i)*24,z=-4-rnd(i+3)*1.6;B(.05,1.2+rnd(i+6)*.8,.05,0x6a8a4a,x,.7,z,{ns:true});if(i%3===0)M(new THREE.SphereGeometry(.07,5,4),0x8a6a3a,x,1.5,z)}
    /* 반딧불이 */
    const ff=[];for(let i=0;i<28;i++)ff.push(glow(.1,.1,.1,0xe8ff7a,(rnd(i)-.5)*22,.6+rnd(i+5)*2.4,-6+rnd(i+11)*8,root));k.ticks.push(T=>ff.forEach((m,i)=>{m.visible=Math.sin(T*1.6+i*2.3)>-.1;m.position.x+=Math.sin(T*.5+i)*.006;m.position.y+=Math.cos(T*.7+i)*.004}));
    /* 오리 */
    const dk=[];for(let i=0;i<3;i++){const m=glow(.5,.22,.3,0xe8e4dc,0,.1,0,root);dk.push(m)}k.ticks.push(T=>dk.forEach((m,i)=>{const q=(T*.03+i*.3)%1;m.position.set(-10+q*20,.15,-8-i*1.5)}));
    run(k,0x0e1830);
  });
})();
