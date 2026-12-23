/* ===== 🌟 새 바탕 장면 5곳 (4차) — 한의원·약국·개발팀·극지기지·동물병원·크리에이터 자리에 변화 =====
 * hanok_yard 약초 말리는 한옥 마당 · hackathon_hall 밤샘 해커톤 홀 · aurora_camp 오로라 아래 설원 캠프
 * farm_barn 시골 목장 헛간 진료 · neon_stream_room 네온 스트리밍 룸
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room4 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};
  const stars=(c,w,h,n)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.4+rnd(i+3)*.6;c.fillRect(rnd(i)*w,rnd(i+50)*h*.6,1+rnd(i+9)*1.5,1+rnd(i+9)*1.5)}c.globalAlpha=1};

  /* ============ 🏯 약초 말리는 한옥 마당 ============ */
  W('hanok_yard',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ec4ee');g.addColorStop(1,'#f4f0dc');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(70+i*120,60+(i%2)*30,60,11,0,0,PI*2);c.fill()}c.fillStyle='#6a8a6a';c.beginPath();c.moveTo(0,h*.8);for(let x=0;x<=w;x+=20)c.lineTo(x,h*.6-Math.max(0,Math.sin(x*.012+.6)*60));c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('hanok_yard',0xd6c8a6,sky,{pos:[9,5.4,13.4],look:[0,1.6,-4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.8},0xcfe6f4);const {B,M,root}=k;
    /* 한옥 본채: 기단, 마루, 기둥, 창호, 기와지붕 */
    B(22,.5,6,0xb8b0a0,0,.25,-9);B(21,.18,5,0x9a6a3a,0,.6,-9);
    for(let i=0;i<8;i++){const x=-10+i*2.85;B(.35,3.3,.35,0x5a3a22,x,2.3,-7.3)}
    for(const x of[-7.2,-1.5,4.2]){B(2.6,2.4,.1,0xf6f0dc,x,1.9,-7.4);for(let j=0;j<4;j++)B(.05,2.4,.12,0x6a4a2a,x-1.05+j*.7,1.9,-7.38,{ns:true});for(let j=0;j<4;j++)B(2.6,.05,.12,0x6a4a2a,x,.9+j*.8,-7.38,{ns:true})}
    glow(2.4,2.2,.04,0xffe8b0,-1.5,1.9,-7.5,root);
    B(23,.35,6.4,0x4a4a52,0,4.1,-8.6);M(new THREE.BoxGeometry(23.4,.3,3.5),0x3a3a42,0,4.75,-10.3,.45,0);M(new THREE.BoxGeometry(23.4,.3,3.5),0x3a3a42,0,4.75,-6.8,-.45,0);B(23.4,.4,.4,0x2a2a32,0,5.7,-8.6,{ns:true});
    for(let i=0;i<22;i++)B(.25,.3,.3,0x2a2a32,-11+i,3.88,-5.5,{ns:true});
    canvasPlane(3.6,.6,360,60,(c,w,h)=>{c.fillStyle='#3a2a1a';c.fillRect(0,0,w,h);c.fillStyle='#e8d8a0';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('保 命 堂',w/2,h/2)},root,0,3.7,-7.5);
    /* 약장(작은 서랍) */
    B(4,2.4,.7,0x5a3418,6.4,1.8,-8.4);for(let r=0;r<6;r++)for(let c=0;c<8;c++)B(.38,.3,.06,0x8a5a2a,5.0+c*.4,.95+r*.38+.05,-8.02,{ns:true});
    /* 마당: 약초 건조대 두 줄 */
    for(const x of[-6,3.6]){for(const dx of[-1.6,1.6])B(.12,2.2,.12,0x6a4a2a,x+dx,1.1,-2.6,{ns:true});B(3.6,.1,.1,0x6a4a2a,x,2.2,-2.6,{ns:true});for(let i=0;i<7;i++)B(.18,.9+rnd(i)*.3,.18,[0x8aa04a,0xc89a3a,0x6a8a3a,0x9a5a3a][i%4],x-1.4+i*.46,1.6,-2.6,{ns:true})}
    /* 대형 멍석과 약초 */
    for(const [x,z,c] of[[-9,1],[9.4,0.5]]){B(2.4,.05,2.4,0xc8a860,x,.04,z,{ns:true});for(let i=0;i<14;i++)M(new THREE.SphereGeometry(.12,5,4),[0x7a9a3a,0xb8802a,0xd8c060][i%3],x+(rnd(i+z)-.5)*2,.1,z+(rnd(i+z+7)-.5)*2)}
    /* 장독대 */
    for(let i=0;i<7;i++){const x=-10.4+(i%4)*1.1,z=-3.6-Math.floor(i/4)*1;const s=.7+rnd(i)*.4;CYL(k,.45*s,.55*s,.9*s,0x6a3a22,x,.45*s,z);CYL(k,.3*s,.4*s,.12,0x8a5a3a,x,.95*s,z)}
    /* 감나무 */
    CYL(k,.28,.4,3.4,0x4a3a2a,9.6,1.7,-3.4);for(let i=0;i<6;i++)M(new THREE.SphereGeometry(1.3+(i%3)*.3,8,6),0x5a8a3a,9.6+Math.cos(i)*1.2,3.8+(i%3)*.3,-3.4+Math.sin(i)*1.1);for(let i=0;i<10;i++)M(new THREE.SphereGeometry(.15,6,5),0xf08a2a,9.6+Math.cos(i*1.3)*1.8,3.4+(i%3)*.4,-3.4+Math.sin(i*1.3)*1.4);
    /* 마루에 앉은 어르신 */
    chair(root,-3.4,-5.3,0x9a6a3a,0x9a6a3a);k.npc(-3.4,-5.3,PI,'sit',false,72,out(0xf0e8d0,0x6a8a9a,{jacket:0xd8c8b0}));
    k.o.snapSit=1;
    /* 초롱불, 나비 */
    for(const x of[-9,-4,1,6]){B(.02,.6,.02,0x3a3a42,x,3.4,-6.4,{ns:true});glow(.36,.5,.36,0xf0502a,x,3,-6.4,root)}
    const bf=[];for(let i=0;i<5;i++)bf.push(glow(.18,.02,.14,[0xffe04a,0xffffff,0xf4a0c0][i%3],0,0,0,root));k.ticks.push(T=>bf.forEach((m,i)=>{m.position.set(-7+i*3.5+Math.sin(T*.6+i)*2,1.6+Math.sin(T*2+i)*.4,.5+Math.cos(T*.5+i)*2);m.rotation.z=Math.sin(T*14+i)*.7}));
    run(k,0xcfe6f4);
  });

  /* ============ 💻 밤샘 해커톤 홀 ============ */
  W('hackathon_hall',()=>{
    const k=IN('hackathon_hall',22,13,5.6,0x3a3a44,0x24242e,0x1a1a24,'concrete',{pos:[13,7,18],look:[0,1.8,-2.8]},{hemi:.85,sun:.2},0x14141e,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 거대한 카운트다운 화면 */
    B(12,3.6,.2,0x0a0a12,0,3.4,zb+.1);const cd=canvasPlane(11.4,3,570,150,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#0a1a3a');g.addColorStop(1,'#2a0a3a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#7bf0ff';c.font='bold 30px monospace';c.textAlign='left';c.fillText('48H  HACKATHON  /  DEMO DAY',22,44);c.fillStyle='#ffe04a';c.font='bold 66px monospace';c.fillText('03 : 12 : 45',22,118);c.fillStyle='#ff4a8a';c.font='bold 26px monospace';c.fillText('TEAMS 24',w-170,118)},root,0,3.4,zb+.22);
    for(const [x,c] of[[-5.6,0x7bf0ff],[5.6,0xff4a8a]])glow(.12,3.6,.1,c,x,3.4,zb+.28,root);glow(11.6,.1,.1,0x7bf0ff,0,5.2,zb+.28,root);glow(11.6,.1,.1,0xff4a8a,0,1.6,zb+.28,root);
    /* 팀 책상 세 줄: 노트북 · 피자 · 음료 */
    const mk=(x,z,seatN)=>{B(4.2,.1,1.4,0xc8c0b0,x,.9,z);for(const dx of[-1.9,1.9])for(const dz of[-.5,.5])B(.08,.9,.08,0x3a3a42,x+dx,.45,z+dz,{ns:true});
      for(let i=0;i<seatN;i++){const lx=x-1.4+i*1.4;B(.7,.04,.46,0x2a2a32,lx,.97,z-.1,{ns:true});B(.7,.45,.04,0x2a2a32,lx,1.2,z-.32,{ns:true});glow(.6,.36,.02,[0x7bdcff,0x9aff9a,0xffd27b][i%3],lx,1.2,z-.29,root);chair(root,lx,z+1.1,0x3a3a4a,0x3a3a4a)}
      B(.7,.06,.7,0xd8a860,x+.5,.98,z+.3,{ns:true});for(let i=0;i<3;i++)CYL(k,.07,.07,.2,[0xff4a4a,0x4aa0ff,0x4aff8a][i],x-.6+i*.18,1.05,z+.4)};
    mk(-7,-3.6,3);mk(7,-3.6,3);
    k.npc(-8.4,-2.5,PI,'typing',true,26,out(0x2a4a6a,0x2a2a34));k.npc(-7,-2.5,PI,'typing',false,24,out(0xe86a8a,0x2a2a34));k.npc(7,-2.5,PI,'typing',true,29,out(0x4a8a4a,0x2a2a34));k.npc(8.4,-2.5,PI,'typing',false,31,out(0xc8b060,0x2a2a34));
    /* 빈백과 자는 사람 */
    for(const [x,z,c] of[[-9.4,3.4,0xd8503a],[-8.4,4.5,0x3a7ac8],[9.6,4.2,0x6a3ac8]]){const m=M(new THREE.SphereGeometry(.66,10,8),c,x,.42,z);m.scale.set(1,.62,1)}
    /* 화이트보드와 포스트잇 */
    B(4,2.4,.1,0xf4f4f4,-9.6,2.4,zb+.3,{ns:true});for(let i=0;i<14;i++)B(.3,.3,.02,[0xffe04a,0xff9aca,0x7ae0ff,0x9aff9a][i%4],-11+.1+(i%5)*.6+(-8.2+11-.1)*0,1.7+Math.floor(i/5)*.5,zb+.37,{ns:true});
    /* 케이블과 천장 트러스, 네온 */
    B(21,.2,.2,0x2a2a32,0,5.2,-1,{ns:true});B(21,.2,.2,0x2a2a32,0,5.2,-6,{ns:true});const nl=[];for(let i=0;i<8;i++)nl.push(glow(2,.08,.08,[0x7bf0ff,0xff4a8a,0xffe04a][i%3],-8.5+i*2.4,5.05,-3.5,root));sparkle(k,nl,.6);k.lamp(0,4.8,-2,0x9ad0ff,.7,14);
    /* 커피 자판기와 스낵 테이블 */
    B(1.1,2.1,.9,0xc83a3a,10.2,1.05,zb+1.2);glow(.9,1.2,.05,0xfff0c0,10.2,1.3,zb+1.7,root);B(3,.1,1,0xd8d0c0,-3.4,.9,3.2);for(let i=0;i<4;i++)CYL(k,.18,.18,.3,[0xff4a4a,0xffe04a,0x4aa0ff,0x4aff8a][i],-4.3+i*.6,1.1,3.2);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌌 오로라 아래 설원 캠프 ============ */
  W('aurora_camp',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04061a');g.addColorStop(1,'#1a2a4a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,160);c.fillStyle='#d8e4f0';c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=24)c.lineTo(x,h*.78-Math.max(0,Math.sin(x*.011+.3))*60-Math.abs(Math.sin(x*.05))*10);c.lineTo(w,h);c.fill()};
    const k=OUT('aurora_camp',0xdfe8f2,sky,{pos:[8.6,5.2,13],look:[0,2.6,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.8,sun:.3},0x070a22);const {B,M,root}=k;
    /* 오로라 띠 */
    const au=[];for(let i=0;i<6;i++){const m=glow(6,8+i%3*2,.04,i%2?0x44ff88:0x66ffcc,-16+i*6.4,9,-28,root);m.material.transparent=true;m.material.opacity=.32;au.push([m,i])}
    k.ticks.push(T=>au.forEach(([m,i])=>{m.position.y=9+Math.sin(T*.5+i)*1.2;m.rotation.z=Math.sin(T*.3+i)*.1;m.scale.x=1+Math.sin(T*.4+i*2)*.25;m.material.opacity=.13+Math.sin(T*.7+i*1.7)*.08;m.material.color.setHSL(.38+Math.sin(T*.2+i)*.08,.9,.55)}));
    /* 텐트 */
    const tent=(x,z,c,s)=>{const m=M(new THREE.ConeGeometry(2*s,2.4*s,4),c,x,1.2*s,z);m.rotation.y=PI/4;B(.9*s,1.5*s,.1,0x1a1a22,x,.75*s,z+1.4*s,{ns:true});glow(.5*s,.5*s,.05,0xffd890,x,1.1*s,z+1.45*s,root)};
    tent(-7,-6,0xe8602a,1.2);tent(7.5,-7,0x3a7ac8,1.3);tent(-1.5,-10,0xf0c030,1.4);
    /* 모닥불 */
    for(let i=0;i<6;i++){const a=i/6*PI*2;M(new THREE.SphereGeometry(.16,6,5),0x6a6a72,5+Math.cos(a)*.55,.12,-3+Math.sin(a)*.55)}
    const fire=[];for(let i=0;i<4;i++)fire.push(glow(.2+i*.03,.5,.2,[0xff8a2a,0xffc040,0xff5a1a,0xffe080][i],5,.3,-3,root));k.ticks.push(T=>fire.forEach((m,i)=>{m.scale.y=1+Math.sin(T*9+i*2)*.4;m.position.x=5+Math.sin(T*6+i)*.06;m.position.y=.3+m.scale.y*.14}));k.lamp(5,.9,-3,0xff8a3a,1.1,9);
    /* 통나무 의자 둘레 */
    for(const [x,z] of[[3.2,-1.8],[3.2,-4.2],[6.8,-4.2],[6.8,-1.8]])CYL(k,.34,.34,.5,0x6a4a2a,x,.25,z);
    /* 눈썰매·스노모빌·깃발 */
    B(2.6,.15,.9,0x2a4a6a,-3,.3,-2.4);B(.1,.3,.9,0x2a4a6a,-4.2,.4,-2.4,{ns:true});B(2,.7,1,0xc83a3a,-9.6,.5,.6);B(.8,.5,.9,0x2a2a32,-9.7,1.1,.6);B(.1,.5,1.4,0x2a2a32,-8.3,.3,.6,{ns:true});
    B(.08,4.2,.08,0x8a8a92,2,2.1,-8);glow(1.2,.8,.04,0xff5a3a,2.6,3.7,-8,root);
    /* 눈밭에 서 있는 연구원들 (파카) */
    k.npc(-3.4,-6.2,PI,'idle',true,38,out(0xc83a2a,0x3a3a4a,{jacket:0xc83a2a}));k.npc(-2.4,-6.4,PI,'idle',false,31,out(0x3a8ac8,0x3a3a4a,{jacket:0x3a8ac8}));k.npc(8,-3.2,-PI*.8,'idle',true,45,out(0xe8a02a,0x3a3a4a,{jacket:0xe8a02a}));
    /* 눈 */
    const sn=[];for(let i=0;i<44;i++)sn.push(glow(.07,.07,.07,0xffffff,(rnd(i)-.5)*26,rnd(i+4)*8,(rnd(i+9)-.5)*16-3,root));k.ticks.push(T=>sn.forEach((m,i)=>{m.position.y-=.015+(i%4)*.004;m.position.x+=Math.sin(T*.7+i)*.004;if(m.position.y<0)m.position.y=8}));
    k.o.snapSit=0;run(k,0x070a22);
  });

  /* ============ 🐄 시골 목장 헛간 ============ */
  W('farm_barn',()=>{
    const k=IN('farm_barn',22,13,6.4,0xc8a060,0x8a4a30,0x6a3a24,'wood',{pos:[13,7.4,18],look:[-.5,1.6,-3.4]},{hemi:.95,sun:.4},0xd8a870,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 큰 문(열림): 노을이 보인다 */
    B(7,4.4,.16,0xffc880,0,2.4,zb+.04);glow(6.6,4.2,.04,0xffd890,0,2.4,zb+.14,root);for(const s of[-1,1]){B(1.6,4.4,.16,0x5a3220,s*4.2,2.2,zb+.22);B(.2,4.4,.2,0x3a2216,s*3.4,2.2,zb+.3,{ns:true})}
    /* 지붕 서까래 */
    for(let i=0;i<8;i++)B(.3,.3,13,0x4a2a18,-9+i*2.6,6,0,{ns:true});B(22,.3,.3,0x3a2216,0,5.6,0,{ns:true});
    /* 건초더미: 층층이 */
    for(let i=0;i<5;i++)for(let j=0;j<3-Math.floor(i/2);j++)B(1.6,.8,.9,[0xe0c060,0xd0b050][(i+j)%2],-9+j*1.65+(i%2)*.4,.4+Math.floor(i/2)*.8,zb+1.1+(i%2)*.1);
    for(let i=0;i<4;i++)B(1.6,.8,.9,0xe0c060,9.2-(i%2)*1.65,.4+Math.floor(i/2)*.8,zb+1.1);
    /* 외양간 칸막이와 소 */
    for(const x of[-8.6,-5]){B(3.2,1.2,.12,0x7a4a28,x,.6,-2.2);for(const dx of[-1.5,1.5])B(.14,1.6,.14,0x5a3418,x+dx,.8,-2.2,{ns:true});B(.1,1.2,3,0x7a4a28,x-1.6,.6,-3.7,{ns:true});}
    const cow=(x,z,y,col,spot)=>{const g=grp(root,x,0,z);g.rotation.y=y;const b=Bx(g);b(1.9,.9,.8,col,0,1.1,0);b(.5,.5,.5,col,1.15,1.2,0);for(const dx of[-.7,.7])for(const dz of[-.28,.28])b(.14,.7,.14,col,dx,.4,dz,{ns:true});if(spot)b(.7,.4,.82,0x1a1a1a,-.2,1.3,0,{ns:true});b(.08,.3,.08,0xf4e8d0,1.35,1.55,.15,{ns:true});b(.08,.3,.08,0xf4e8d0,1.35,1.55,-.15,{ns:true});const tl=b(.08,.7,.08,col,-1,1.05,0,{ns:true});return g};
    const c1=cow(-8.6,-4.4,.3,0xf4f0e8,1),c2=cow(-5,-4.6,-.2,0x8a5a32,0);const c3=cow(-6.8,-6,.1,0xf4f0e8,1);
    k.ticks.push(T=>{c1.rotation.z=Math.sin(T*1.1)*.012;c2.position.y=Math.max(0,Math.sin(T*.8))*.03});
    /* 말과 오른쪽 칸 */
    B(3.4,1.2,.12,0x7a4a28,7.2,.6,-2.2);for(const dx of[-1.6,1.6])B(.14,1.6,.14,0x5a3418,7.2+dx,.8,-2.2,{ns:true});
    {const g=grp(root,7.2,0,-4.4);g.rotation.y=-.2;const b=Bx(g);b(1.9,1,.7,0x6a3a1a,0,1.5,0);b(.45,1,.4,0x6a3a1a,1.1,2,0);b(.5,.4,.36,0x6a3a1a,1.5,1.7,0);for(const dx of[-.7,.7])for(const dz of[-.22,.22])b(.12,1.1,.12,0x6a3a1a,dx,.55,dz,{ns:true});b(.5,.1,.3,0x1a1a1a,-1.1,1.4,0,{ns:true})}
    /* 가운데: 진료용 바닥 짚과 양동이, 청진기 걸이 */
    for(let i=0;i<20;i++)B(.5+rnd(i)*.4,.03,.08,0xe0c060,(rnd(i)-.5)*6,.03,(rnd(i+7)-.5)*4-1.2,{ns:true});
    CYL(k,.28,.22,.4,0x8a8a92,-2.6,.2,-1.4);CYL(k,.28,.22,.4,0x8a8a92,3.2,.2,-.6);
    B(.9,.9,.5,0xf4f0e8,10,.45,2.6);B(.6,.14,.4,0xc83a3a,10,.95,2.6,{ns:true});
    /* 램프와 먼지 */
    for(const x of[-6,0,6]){B(.03,1.6,.03,0x3a3a42,x,5,-1.6,{ns:true});glow(.4,.5,.4,0xffe0a0,x,4.1,-1.6,root)}k.lamp(0,4,-1.6,0xffd890,1,15);
    const dust=[];for(let i=0;i<30;i++)dust.push(glow(.05,.05,.05,0xfff0c0,(rnd(i)-.5)*18,rnd(i+3)*4+.5,(rnd(i+7)-.5)*10,root));k.ticks.push(T=>dust.forEach((m,i)=>{m.position.y+=Math.sin(T*.6+i)*.003;m.position.x+=.003;if(m.position.x>9)m.position.x=-9}));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🎮 네온 스트리밍 룸 ============ */
  W('neon_stream_room',()=>{
    const k=IN('neon_stream_room',18,12,4.4,0x1c1c28,0x14141e,0x0e0e16,'carpet',{pos:[10,5.2,13],look:[0,1.6,-2.6]},{hemi:.95,sun:.2},0x0c0c16,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 벽 네온 띠 */
    const nl=[];for(const [y,c] of[[.3,0xff3aa8],[2.9,0x3aeaff],[4,0xa03aff]])nl.push(glow(17.2,.08,.1,c,0,y,zb+.1,root));for(const s of[-1,1])nl.push(glow(.1,.08,11,[0xff3aa8,0x3aeaff][s>0?0:1],s*8.7,3.2,0,root));
    k.ticks.push(T=>nl.forEach((m,i)=>{m.material.color.setHSL(((T*.05+i*.18)%1),.9,.55)}));
    /* 게이밍 책상: 모니터 3대 */
    B(6.4,.12,1.6,0x1a1a22,-5.2,.95,-4.2);for(const dx of[-3,3])for(const dz of[-.6,.6])B(.1,.95,.1,0x2a2a32,-5.2+dx,.48,-4.2+dz,{ns:true});
    for(const [dx,ry,c] of[[-2.2,.3,0x7bdcff],[0,0,0xff7ae0],[2.2,-.3,0x7bffb0]]){const g=grp(root,-5.2+dx,1.05,-4.5);g.rotation.y=ry;const b=Bx(g);b(2,1.2,.06,0x0a0a12,0,.7,0,{ns:true});const gp=glow(1.9,1.1,.03,c,0,.7,.04,g);gp.material.transparent=true;gp.material.opacity=.85}
    k.ticks.push(T=>{});chair(root,-5.2,-2.8,0x2a2a32,0xc8203a);k.npc(-5.2,-2.8,PI,'typing',true,24,out(0xe8e8f0,0x2a2a34));
    B(.6,.03,.22,0x3a3a42,-5.2,1.03,-3.7,{ns:true});B(.35,.03,.2,0x7a2ac8,-3.6,1.03,-3.7,{ns:true});
    /* 링라이트 삼각대 */
    for(let i=0;i<3;i++){const a=i*2.09;B(.04,1.7,.04,0x2a2a32,-8+Math.cos(a)*.3,.85,-1.2+Math.sin(a)*.3,{ns:true})}const rg=new THREE.Mesh(new THREE.TorusGeometry(.55,.07,8,24),new THREE.MeshBasicMaterial({color:0xffffff}));rg.position.set(-8,1.9,-1.2);rg.rotation.y=PI/2.4;root.add(rg);
    /* 오른쪽: 채팅 전광판 (움직이는 말풍선) */
    B(5.6,3,.14,0x0a0a12,6.2,2.6,zb+.1);const ch=glow(5.4,2.8,.03,0x0a0a24,6.2,2.6,zb+.2,root);const bub=[];for(let i=0;i<7;i++)bub.push(glow(3.4-rnd(i)*1.4,.28,.03,[0x7bdcff,0xff7ae0,0xffe07a,0x9aff9a][i%4],6.2-1+rnd(i+3),1.6+i*.34,zb+.24,root));
    k.ticks.push(T=>bub.forEach((m,i)=>{const q=(T*.12+i/7)%1;m.position.y=1.3+q*2.6;m.material.transparent=true;m.material.opacity=Math.min(1,(1-q)*3,q*6)}));
    canvasPlane(3.6,.5,360,50,(c,w,h)=>{c.fillStyle='#ff3a5a';c.font='bold 36px sans-serif';c.fillText('● LIVE  12,480 명 시청 중',6,38)},root,6.2,4.2,zb+.26);
    /* 그린스크린 패널과 선반 피규어 */
    B(.1,3.2,3.4,0x14c850,-8.6,1.6,1);B(.1,3.2,3.4,0x14c850,-8.6,1.6,-2.6);
    B(.4,2.4,3.2,0x2a2a32,8.4,1.2,3.6);for(let r=0;r<4;r++)for(let i=0;i<4;i++)B(.25,.35,.25,[0xff5a7a,0x5ab4ff,0xf4d04a,0x8af08a][(r+i)%4],8.28,.5+r*.55,2.4+i*.75,{ns:true});
    /* 빈백 */
    for(const [x,z,c] of[[-6.8,3.6,0xa03aff],[-5.6,4.8,0x3aeaff]]){const m=M(new THREE.SphereGeometry(.64,10,8),c,x,.4,z);m.scale.set(1,.62,1)}
    /* 천장 LED 띠 */
    const bl=[];for(let i=0;i<10;i++)bl.push(glow(.12,.12,.12,[0xff3aa8,0x3aeaff,0xa03aff][i%3],-8+i*1.8,4.2,-1,root));sparkle(k,bl,.9);
    k.lamp(0,3.8,-2,0xc08aff,.7,12);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
