/* ===== 🌟 새 바탕 장면 5곳 (11차) — 많이 겹치던 법률·곡예·동물병원·약국·순찰 자리 보완 =====
 * skyline_boardroom 야경 유리 회의실 · caravan_camp 서커스 캐러밴 야영지 · mobile_vet_truck 들판의 이동 진료차 · night_pharmacy 심야 약국 · checkpoint_road 안개 낀 도로 검문소
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room13 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  const pines=(k,n,seed,x0,x1,z0,z1,c1,c2)=>{for(let i=0;i<n;i++){const x=x0+rnd(seed+i)*(x1-x0),z=z0+rnd(seed+i+40)*(z1-z0),h=2.4+rnd(seed+i+80)*2.2,g=grp(k.root,x,0,z);cyl(g,.16,.22,h*.35,0x5a3a22,0,h*.17,0);for(let j=0;j<3;j++)mesh(g,new THREE.ConeGeometry(1.2-j*.3,h*.5,8),c1||0x1f4a2a,0,h*.35+j*h*.22,0)}};

  /* ============ 🌃 야경 유리 회의실 ============ */
  W('skyline_boardroom',()=>{
    const k=IN('skyline_boardroom',22,12,5,0x2a2e3a,0x1a1e2a,0x0e1118,'carpet',{pos:[11,5.8,13.4],look:[0,1.8,-3.2]},{hemi:.6,sun:.12},0x060810,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 전체 유리 + 도시 야경 */
    canvasPlane(21,4.4,840,176,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04061a');g.addColorStop(1,'#2a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const bw=14+rnd(i)*28,bh=24+rnd(i+7)*90;c.fillStyle='#0a1024';c.fillRect(i*(w/46)-4,h-bh,bw,bh);c.fillStyle='#ffd878';for(let j=0;j<14;j++)if(rnd(i*17+j)>.55)c.fillRect(i*(w/46)+(j%3)*5,h-bh+4+Math.floor(j/3)*9,2,3)}c.fillStyle='#c83a3a';c.fillRect(w*.3,h*.2,3,3);c.fillRect(w*.74,h*.14,3,3)},root,0,3.2,zb+.2);
    for(let i=0;i<8;i++)B(.1,4.4,.12,0x1a1e2a,-10+i*2.85,3.2,zb+.26,{ns:true});B(21,.2,.2,0x1a1e2a,0,5.3,zb+.26,{ns:true});B(21,.2,.2,0x1a1e2a,0,1,zb+.26,{ns:true});
    /* 긴 타원 회의 테이블 + 의자 줄 + 서류 */
    B(9,.14,2.2,0x3a2418,0,1,-4.4);B(.8,.9,1.6,0x2a1810,0,.5,-4.4,{ns:true});B(9.4,.04,2.4,0x1a1210,0,1.08,-4.4,{ns:true});
    for(let i=0;i<4;i++){B(.5,.03,.38,0xf4f0e0,-3+i*2,1.12,-3.6,{ns:true});B(.5,.03,.38,0xf4f0e0,-3+i*2,1.12,-5.2,{ns:true})}
    B(1.2,.04,.8,0x6ab0e8,0,1.12,-4.4,{ns:true});
    for(const x of[-3,-1,1,3]){chair(root,x,-3,0x2a2a38,0x2a2a38)}
    k.npc(-3,-3,PI,'sit',true,52,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0xc82a2a}));k.npc(1,-3,PI,'sit',false,44,out(0x4a3a5a,0x2a2a32,{jacket:0x4a3a5a}));
    /* 도시 모형(홀로그램 느낌) */
    const md=grp(root,7.4,1.2,-2.6);for(let i=0;i<9;i++)box(.2,.4+rnd(i)*.8,.2,0x5a9ad8,-.5+(i%3)*.5,.2+rnd(i)*.4,-.5+Math.floor(i/3)*.5,md,{ns:true});B(1.8,1.1,1.8,0x2a2a32,7.4,.55,-2.6);const hg=glow(1.5,.04,1.5,0x4aa8ff,7.4,1.17,-2.6,root);hg.material.transparent=true;hg.material.opacity=.4;k.ticks.push(T=>{md.rotation.y=T*.4});
    /* 천장 라인 조명과 램프 */
    for(let i=0;i<3;i++)glow(.12,.06,7,0x9ac0ff,-5+i*5,4.9,-2,root);k.lamp(0,4.6,-3,0x8ab0ff,.7,16);
    
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🔥 서커스 캐러밴 야영지 ============ */
  W('caravan_camp',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a1448');g.addColorStop(.6,'#7a3a6a');g.addColorStop(1,'#f08a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<50;i++){c.globalAlpha=.3+rnd(i)*.6;c.fillRect(rnd(i)*w,rnd(i+9)*h*.45,1.4,1.4)}c.globalAlpha=1;c.fillStyle='#2a1a3a';c.fillRect(0,h*.82,w,h*.18);c.beginPath();c.moveTo(w*.6,h*.82);c.lineTo(w*.7,h*.5);c.lineTo(w*.8,h*.82);c.fill()};
    const k=OUT('caravan_camp',0x4a4a32,sky,{pos:[9.6,5,14],look:[0,2,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.8,sun:.3},0x2a1a3a);const {B,M,root}=k;
    /* 알록달록 캐러밴 마차 두 대 */
    const van=(x,z,ry,c1,c2)=>{const g=grp(root,x,0,z);g.rotation.y=ry;box(4.4,2.4,2.2,c1,0,1.9,0,g,{ns:true});box(4.6,.3,2.4,c2,0,3.3,0,g,{ns:true});box(.8,.9,.04,0xf4e0a0,-1,2.2,1.12,g,{ns:true});box(.8,.9,.04,0xf4e0a0,1,2.2,1.12,g,{ns:true});box(.9,1.7,.04,c2,1.7,1.7,1.12,g,{ns:true});for(const wx of[-1.4,1.4])for(const wz of[-1.1,1.1])cyl(g,.7,.7,.2,0x5a3a22,wx,.7,wz).rotation.x=PI/2;box(2,.2,.2,0x3a2a1a,-3.2,.7,0,g,{ns:true})};
    van(-7,-7,.35,0xc83a5a,0xf4c82a);van(7,-8,-.3,0x2a8a8a,0xe8742a);
    /* 모닥불 + 통나무 의자 */
    const fg=grp(root,0,0,-3.2);for(let i=0;i<5;i++){const a=i/5*PI*2;cyl(fg,.12,.12,.9,0x4a2a14,Math.cos(a)*.3,.3,Math.sin(a)*.3).rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6)}
    const fl=[];for(let i=0;i<4;i++){const f=glow(.3,.5,.3,[0xff7a2a,0xffb02a,0xff4a1a,0xffd04a][i],(i-1.5)*.12,.6,(i%2-.5)*.2,fg);fl.push(f)}k.ticks.push(T=>fl.forEach((f,i)=>{f.scale.y=1+Math.sin(T*9+i*2)*.4;f.position.y=.5+f.scale.y*.15}));k.lamp(0,1.2,-3.2,0xff9a4a,1.4,14);
    B(.5,.45,1.6,0x6a4a2a,-2.6,.23,-3.2);B(.5,.45,1.6,0x6a4a2a,2.6,.23,-3.2);B(1.6,.45,.5,0x6a4a2a,0,.23,-5.6);
    k.npc(-2.6,-3.2,PI/2,'sit',false,27,out(0xe83a8a,0x2a2a3a));k.npc(2.6,-3.2,-PI/2,'sit',true,52,out(0x2a8a6a,0x3a2a2a));
    /* 줄 전구와 공연 연습용 낮은 평균대, 훌라후프 */
    for(let i=0;i<9;i++){const b=glow(.22,.22,.22,[0xffd04a,0xff6a8a,0x6ad8ff][i%3],-8+i*2,4.4-Math.abs(i-4)*.05,-6.2,root);b.userData.fx=1}
    B(3.6,.5,.4,0x8a5a2a,-4.6,.25,-0.6);mesh(root,new THREE.TorusGeometry(.5,.05,6,16),0xe83a8a,5.4,.55,-.6,PI/2,0,0);
    /* 별 아래 말뚝 간판 */
    label(root,2.6,.6,'CIRCUS  ♥  CARAVAN','#ffe08a','#3a1a4a',0,3.4,-8.6,36);
    pines(k,14,3,-18,18,-17,-11);pines(k,5,60,-19,-13,-8,3);pines(k,5,90,13,19,-8,3);
    k.o.snapSit=1;run(k,0x2a1a3a);
  });

  /* ============ 🚐 들판의 이동 진료차 ============ */
  W('mobile_vet_truck',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#78b8f0');g.addColorStop(1,'#e8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<6;i++){const x=rnd(i)*w,y=20+rnd(i+3)*80;c.beginPath();c.ellipse(x,y,50,16,0,0,7);c.fill()}c.fillStyle='#8ac078';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.7);c.quadraticCurveTo(w*.3,h*.55,w*.5,h*.72);c.quadraticCurveTo(w*.8,h*.5,w,h*.68);c.lineTo(w,h);c.fill()};
    const k=OUT('mobile_vet_truck',0x6aa04a,sky,{pos:[9.4,4.8,13.6],look:[0,1.8,-4.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.7},0x9ac8f0);const {B,M,root}=k;
    /* 이동 진료차 */
    const tr=grp(root,2.6,0,-6.2);{const b=Bx(tr);b(6,2.6,2.4,0xf4f4f4,0,1.8,0,{ns:true});b(1.8,1.8,2.3,0xf4f4f4,3.8,1.4,0,{ns:true});b(1.2,.9,.04,0x2a3a4a,4,1.8,1.17,{ns:true});b(6,.5,.04,0x3aa86a,0,1.3,1.22,{ns:true});b(2.4,1.2,.04,0x9ad0e8,-1.4,2.4,1.22,{ns:true});b(1,1.8,.04,0x3aa86a,1.4,1.5,1.22,{ns:true});for(const x of[-2,2,4])for(const z of[-1.1,1.1])b(1,1,.3,0x1a1a1a,x,.5,z,{ns:true})}
    /* 옆 접이식 진료대 */
    B(2.4,.12,1.2,0xe8e8f0,-1.6,.95,-3.6);for(const dx of[-1,1])B(.1,.9,1,0x8a8a92,-1.6+dx,.45,-3.6,{ns:true});B(.4,.2,.6,0xc8884a,-1.6,1.12,-3.6,{ns:true});
    /* 울타리와 양·소 */
    for(let i=0;i<12;i++)B(.12,1,.12,0x8a6a3a,-9+i*1.6,.5,-9.8,{ns:true});B(18,.1,.1,0x8a6a3a,0,.9,-9.8,{ns:true});B(18,.1,.1,0x8a6a3a,0,.5,-9.8,{ns:true});
    for(const [x,z] of[[-7,-8.4],[-5.2,-8.8]]){const g=grp(root,x,0,z);box(1.1,.7,.6,0xf4f4f0,0,.7,0,g);box(.4,.4,.4,0xf4f4f0,.7,.9,0,g);for(const dx of[-.4,.4])for(const dz of[-.2,.2])box(.12,.4,.12,0x3a3a3a,dx,.2,dz,g,{ns:true})}
    const cw=grp(root,8,0,-2.4);box(1.8,1,.8,0xf4f4f0,0,1,0,cw);box(.6,.6,.6,0xf4f4f0,1.1,1.3,0,cw);box(.3,.3,.3,0x2a2a2a,1.2,1.2,0,cw,{ns:true});for(const dx of[-.6,.6])for(const dz of[-.25,.25])box(.14,.6,.14,0x3a3a3a,dx,.3,dz,cw,{ns:true});
    k.npc(-3.2,-3.6,PI*.8,'idle',false,34,out(0xf4f4f4,0x2a4a6a,{jacket:0xf4f4f4}));k.npc(-.4,-3.4,-PI*.8,'idle',true,57,out(0x6a8a4a,0x4a3a2a,{cap:0xc8a860}));
    M(new THREE.SphereGeometry(.9,7,5),0x3a8a4a,-9.6,.6,-2);M(new THREE.SphereGeometry(.7,7,5),0x4a9a5a,-8.6,.4,-1.4);
    k.o.snapSit=0;run(k,0x9ac8f0);
  });

  /* ============ 💊 심야 약국 ============ */
  W('night_pharmacy',()=>{
    const k=IN('night_pharmacy',18,11,4.4,0xdcdcd4,0xf0f4ec,0x3aa86a,'concrete',{pos:[9.4,5,12.6],look:[0,1.6,-2.6]},{hemi:.85,sun:.2},0x10161a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 약 진열 선반 + 초록 십자 네온 */
    B(14,3.6,.5,0xe8ece4,0,1.8,zb+.4);for(let j=0;j<5;j++){B(13.6,.06,.5,0xb8bcb4,0,.5+j*.7,zb+.42,{ns:true});for(let i=0;i<22;i++)B(.4,.36+rnd(i+j*9)*.1,.28,[0x3aa86a,0xe8e8f0,0x4a8ae8,0xe8a84a,0xe85a7a][(i+j)%5],-6.4+i*.6,.7+j*.7,zb+.46,{ns:true})}
    const cr=grp(root,5,3.9,zb+.5);const crm=glow(.4,1.2,.12,0x2aff8a,0,0,0,cr);const crm2=glow(1.2,.4,.12,0x2aff8a,0,0,0,cr);k.ticks.push(T=>{const on=Math.sin(T*6)>-.9;crm.visible=on;crm2.visible=on});k.lamp(5,3.6,zb+1.5,0x4aff9a,.7,9);
    label(root,3.2,.5,'24시간  약국','#ffffff','#2a8a5a',-3,4,zb+.5,34);
    /* 유리 카운터 + 약사 */
    B(7,1.1,1.1,0xe8ece4,-3,.55,-3.2);B(7.2,.08,1.3,0x9ad0e8,-3,1.14,-3.2,{ns:true});B(.5,.5,.4,0x2a2a32,-5,1.45,-3.2);glow(.4,.3,.04,0x6af0ff,-5,1.5,-3.0,root);
    k.npc(-3,-4.3,0,'idle',false,38,out(0xf4f4f4,0x2a3a4a,{jacket:0xf4f4f4}));
    /* 야간 벨 창구 (오른쪽) + 자판기 + 벤치 */
    B(2.4,2.6,.4,0x3a4a52,6.8,1.3,-4.6);B(1.4,.9,.06,0x9ad0e8,6.8,1.7,-4.4,{ns:true});B(.5,.3,.3,0xe8a84a,6.8,1.2,-4.3,{ns:true});B(1.1,2.2,.9,0x3aa86a,8.4,1.1,-3.6);glow(.8,1.2,.04,0xf4fff8,8.4,1.4,-3.12,root);
    B(2,.5,.6,0x4a5a62,2.6,.3,-1);B(2,.8,.12,0x4a5a62,2.6,.8,-1.3,{ns:true});
    /* 빗방울 맺힌 앞 유리창과 가로등 빛 */
    k.lamp(0,3.8,-2,0xeaffee,.8,14);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🚧 안개 낀 도로 검문소 ============ */
  W('checkpoint_road',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#10162a');g.addColorStop(1,'#4a5a7a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#0c1220';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.7);for(let i=0;i<=20;i++)c.lineTo(i*(w/20),h*(.6+rnd(i)*.18));c.lineTo(w,h);c.fill();c.fillStyle='rgba(180,200,230,.2)';c.fillRect(0,h*.6,w,h*.4)};
    const k=OUT('checkpoint_road',0x2a2e34,sky,{pos:[9.4,4.8,13.8],look:[0,1.6,-4.8]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.7,sun:.15},0x2a3248);const {B,M,root}=k;
    /* 도로 중앙선 (얇지 않게 띠 박스) */
    for(let i=0;i<8;i++)B(.2,.04,1.4,0xf4d020,0,.03,-14+i*2.6,{ns:true});
    /* 검문 차단봉과 반사 콘 */
    B(.3,1.2,.3,0x3a3a42,-4,.6,-2.4);B(.3,1.2,.3,0x3a3a42,4,.6,-2.4);B(8,.16,.16,0xf4f4f4,0,1.1,-2.4,{ns:true});for(let i=0;i<4;i++)B(.8,.16,.18,0xc82a2a,-3+i*2,1.1,-2.4,{ns:true});
    for(let i=0;i<8;i++){const x=-8+i*2.3;mesh(root,new THREE.ConeGeometry(.28,.8,10),0xff7a2a,x,.4,-3.6+Math.sin(i)*.3);mesh(root,new THREE.CylinderGeometry(.2,.26,.12,10),0xf4f4f4,x,.5,-3.6+Math.sin(i)*.3)}
    /* 순찰차 (뒤쪽 왼쪽) 점멸등 */
    const pc=grp(root,-5.4,0,-6.8);pc.rotation.y=.4;{const b=Bx(pc);b(4.4,1,2,0xf4f4f4,0,.8,0,{ns:true});b(2.4,.9,1.9,0x2a4a8a,.2,1.6,0,{ns:true});b(4.4,.5,2.02,0x2a4a8a,0,.7,0,{ns:true});b(1.6,.5,.04,0x9ad0e8,.2,1.7,.97,{ns:true});for(const x of[-1.4,1.4])for(const z of[-.95,.95])b(.9,.9,.3,0x1a1a1a,x,.45,z,{ns:true})}
    const rl=glow(.5,.18,.5,0xff2a2a,-.2,2.2,0,pc),bl=glow(.5,.18,.5,0x2a6aff,.7,2.2,0,pc);k.ticks.push(T=>{const s=Math.sin(T*10)>0;rl.visible=s;bl.visible=!s});k.lamp(-5.4,2.6,-6.8,0x6a7aff,.8,11);
    /* 이동식 조명탑 + 검문 부스 */
    CYL(k,.1,.12,5,0x3a3a42,6.4,2.5,-5);glow(1.6,.8,.5,0xfff4e0,6.4,5.2,-5,root);k.lamp(6.4,5,-4,0xfff0d8,1.1,14);
    B(2.4,2.4,1.8,0x3a4a5a,8.2,1.2,-6.6);B(1.4,.9,.06,0x9ad0e8,8.2,1.7,-5.7,{ns:true});B(2.6,.12,2,0x2a3a4a,8.2,2.5,-6.6);
    /* 경찰관 둘 */
    k.npc(-1.8,-1.4,PI*.15,'idle',true,34,out(0x2a4a8a,0x1a2a4a,{cap:0x2a4a8a,jacket:0x2a4a8a}));k.npc(2.4,-1.6,-PI*.2,'idle',false,29,out(0x2a4a8a,0x1a2a4a,{cap:0x2a4a8a,jacket:0x2a4a8a}));
    /* 안개 덩어리 */
    for(let i=0;i<4;i++){const f=mesh(root,new THREE.SphereGeometry(2.4,10,8),0xaabbd8,-8+i*5,.2,-8.6);f.material.transparent=true;f.material.opacity=.14;f.material.depthWrite=false;f.userData.fx=1;k.ticks.push(T=>{f.position.x=-8+i*5+Math.sin(T*.2+i)*1.2})}
    pines(k,8,5,-18,-12,-12,2,0x1a3a2a);pines(k,8,40,12,18,-12,2,0x1a3a2a);pines(k,8,70,-18,18,-17,-12,0x1a3a2a);
    k.o.snapSit=0;run(k,0x2a3248);
  });
})();
