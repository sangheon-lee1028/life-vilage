/* ===== 🌟 새 바탕 장면 5곳 (13차) — 빙하·장비실·수중·공연 통로·로스터리 =====
 * glacier_crossing 빙하 크레바스 사다리 · flight_gear_room 비행 장비실 · undersea_dome 수중 전망 돔 · arena_tunnel 공연장 입장 통로 · bean_roastery 로스터리
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room15 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🧊 빙하 크레바스 사다리 ============ */
  W('glacier_crossing',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a9ae0');g.addColorStop(1,'#e8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.65);c.lineTo(w*.2,h*.35);c.lineTo(w*.32,h*.55);c.lineTo(w*.5,h*.2);c.lineTo(w*.68,h*.5);c.lineTo(w*.82,h*.3);c.lineTo(w,h*.6);c.lineTo(w,h);c.fill();c.fillStyle='#b8d0e8';c.beginPath();c.moveTo(w*.5,h*.2);c.lineTo(w*.58,h*.38);c.lineTo(w*.44,h*.4);c.fill()};
    const k=OUT('glacier_crossing',0xe8f0f8,sky,{pos:[9.4,4.8,13.6],look:[0,1.6,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1.05,sun:.8},0xcfe4f8);const {B,M,root}=k;
    /* 크레바스: 양쪽 얼음 단 + 가운데 푸른 어둠 + 알루미늄 사다리 */
    B(7,1.2,5,0xd8ecf8,-7,.6,-6.4);B(7,1.2,5,0xd8ecf8,7,.6,-6.4);B(7,.9,5,0x1a3a6a,0,.45,-6.4);
    for(const z of[-6.9,-5.9]){B(7.2,.08,.1,0xc8ccd4,0,1.25,z);}for(let i=0;i<13;i++)B(.08,.08,1.1,0xc8ccd4,-3.3+i*.55,1.27,-6.4,{ns:true});
    /* 얼음 탑 */
    for(let i=0;i<7;i++){const h=2+rnd(i)*3.4;M(new THREE.ConeGeometry(.9+rnd(i+3)*.7,h,5),0xb8dcf4,-12+i*4,h/2,-11.6)}
    /* 텐트와 얼음도끼·로프 */
    const tn=grp(root,-8,0,-1);M(new THREE.ConeGeometry(1.5,1.7,4),0xe8742a,-8,.85,-1).rotation.y=PI/4;
    for(const [x,z] of[[-4.6,-2.4],[4.4,-2.2]]){cyl(root,.04,.04,1.4,0x8a8e96,x,.7,z)}B(9,.04,.04,0xc83a3a,0,1.1,-2.3,{ns:true});
    B(1.2,.7,.8,0x3a5a8a,6.6,.35,-.6);B(.9,.5,.7,0xc82a2a,7.2,.95,-.6);
    /* 사람들: 가이드 + 등반객 */
    k.npc(-2.4,-1.2,PI*.9,'idle',true,38,out(0xe84a2a,0x2a3a5a,{jacket:0xe84a2a,cap:0x2a3a5a}));k.npc(1.8,-1.4,-PI*.85,'idle',false,31,out(0x2a6ae8,0x2a3a5a,{jacket:0x2a6ae8,cap:0xf4f4f4}));
    /* 눈 */
    const sn=[];for(let i=0;i<60;i++){const m=glow(.07,.07,.07,0xffffff,0,0,0,root);m.userData.fx=1;sn.push([m,i])}k.ticks.push(T=>sn.forEach(([m,i])=>{const q=(T*.12+rnd(i))%1;m.position.set(-12+rnd(i+5)*24+Math.sin(T+i)*.4,7-q*7,-10+rnd(i+9)*16)}));
    k.o.snapSit=0;run(k,0xcfe4f8);
  });

  /* ============ 🪖 비행 장비실 ============ */
  W('flight_gear_room',()=>{
    const k=IN('flight_gear_room',22,11,4.4,0x6a7078,0x8a9098,0x3a4a5a,'concrete',{pos:[11,5,12.6],look:[0,1.6,-2.6]},{hemi:.9,sun:.25},0x14181c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 사물함 열 + 번호 */
    for(let i=0;i<14;i++){B(1.2,3,.7,[0x4a5a6a,0x5a6a7a][i%2],-8.4+i*1.3,1.5,zb+.5);B(.9,1.4,.06,0x8a9aaa,-8.4+i*1.3,1.9,zb+.88,{ns:true});label(root,.4,.2,String(i+1),'#ffffff','#2a3a4a',-8.4+i*1.3,3,zb+.9,22)}
    /* 헬멧 선반 + G슈트 옷걸이 */
    for(let i=0;i<5;i++){M(new THREE.SphereGeometry(.28,10,8),i%2?0xe8e8f0:0xe8b82a,-8+i*1.4,3.55,zb+.6)}B(8,.1,.5,0x3a3a42,-5,3.3,zb+.6,{ns:true});
    for(let i=0;i<4;i++){cyl(root,.03,.03,2,0x6a6a72,4+i*1.1,1.3,-4.6);B(.4,1.1,.14,[0x4a6a3a,0x3a5a2a][i%2],4+i*1.1,1.5,-4.4,{ns:true});B(.14,.8,.14,0x2a2a32,4+i*1.1,.9,-4.4,{ns:true})}
    B(4.8,.12,.12,0x6a6a72,5.6,2.3,-4.6,{ns:true});
    /* 가운데 벤치 + 비행 가방 */
    B(4.2,.5,.7,0x4a4e56,-3,.25,-2.4);B(.5,.5,.4,0x2a3a2a,-4.2,.8,-2.4);B(.5,.35,.3,0x2a2a32,-2.6,.7,-2.4);
    k.npc(-1.6,-3.8,-PI*.2,'idle',true,34,out(0x4a6a3a,0x3a3a2a,{jacket:0x4a6a3a}));k.npc(5.6,-2.6,PI*.9,'idle',false,29,out(0x4a6a3a,0x3a3a2a,{jacket:0x4a6a3a}));
    /* 브리핑 보드 */
    B(3.6,1.8,.1,0xf4f4ee,-8.8,2,-2.2);B(.1,.1,1.6,0x6a6a72,-8.8,2,-2.2,{ns:true});
    for(let i=0;i<4;i++)glow(2.4,.1,.4,0xf0fff8,-7.5+i*5,4.1,-2,root);k.lamp(0,3.8,-2,0xeaf4ff,.8,16);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🐋 수중 전망 돔 ============ */
  W('undersea_dome',()=>{
    const k=IN('undersea_dome',22,12,5,0x1a2a3a,0x1a3040,0x0e1a24,'concrete',{pos:[11,5.8,13.4],look:[0,1.8,-3.2]},{hemi:.55,sun:.1},0x04101c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 전체 수중 풍경 + 고래 실루엣 */
    canvasPlane(21,4.4,840,176,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a8ac8');g.addColorStop(1,'#04203a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<6;i++){c.beginPath();c.moveTo(60+i*140,0);c.lineTo(100+i*140,0);c.lineTo(20+i*140+60,h);c.lineTo(i*140,h);c.fill()}c.fillStyle='#0a3a5a';c.beginPath();c.ellipse(w*.62,h*.5,120,34,0,0,7);c.fill();c.beginPath();c.moveTo(w*.62+110,h*.5);c.lineTo(w*.62+170,h*.38);c.lineTo(w*.62+170,h*.62);c.fill();c.fillStyle='#e8f4ff';for(let i=0;i<40;i++)c.fillRect(rnd(i)*w,rnd(i+3)*h,2,2)},root,0,3.2,zb+.2);
    for(let i=0;i<8;i++)B(.12,4.4,.14,0x2a3a48,-10+i*2.85,3.2,zb+.26,{ns:true});B(21,.2,.2,0x2a3a48,0,5.3,zb+.26,{ns:true});B(21,.3,.3,0x2a3a48,0,1,zb+.26,{ns:true});
    /* 물고기 떼 */
    const fs=[];for(let i=0;i<14;i++){const f=glow(.3,.12,.06,[0xff8a2a,0xffe04a,0x6ad8ff][i%3],0,0,0,root);f.userData.fx=1;fs.push([f,i])}k.ticks.push(T=>fs.forEach(([f,i])=>{f.position.set(-8+((T*.5+rnd(i)*3+i*.7)%1)*16,2+rnd(i+3)*2.4+Math.sin(T+i)*.3,zb+.5)}));
    /* 관람 벤치 2개 (창 쪽으로 향함) */
    for(const x of[-2.4,2.4]){B(3.4,.2,.9,0x3a4a5a,x,.45,-5);B(.2,.4,.8,0x1a2a3a,x-1.5,.2,-5,{ns:true});B(.2,.4,.8,0x1a2a3a,x+1.5,.2,-5,{ns:true})}
    k.npc(-2.4,-5,PI,'sit',true,41,out(0xf4f4f4,0x2a3a4a,{jacket:0x3a5a8a}));
    /* 오른쪽 조종 콘솔 + 계측기 */
    B(3,1.1,1.1,0x2a3a4a,7.6,.55,-3.4);B(3.2,.08,1.3,0x4a5a6a,7.6,1.14,-3.4,{ns:true});for(let i=0;i<4;i++)glow(.5,.35,.04,[0x4aff8a,0xff6a2a,0x4aa8ff,0xffe04a][i],6.6+i*.65,1.55,-3.8,root);
    k.npc(7.6,-2.4,PI,'idle',false,33,out(0x3a8ad8,0x2a3a4a,{jacket:0xf4f4f4}));
    /* 왼쪽 산소통과 장비 */
    for(let i=0;i<3;i++)CYL(k,.22,.22,1.3,[0xe8e82a,0x3a8ad8,0xf4f4f4][i],-9.2+i*.6,.65,-3.4);
    k.lamp(0,4.4,-2,0x6ac0ff,.8,18);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🎤 공연장 입장 통로 ============ */
  W('arena_tunnel',()=>{
    const k=IN('arena_tunnel',26,10,4.6,0x3a3a42,0x24242c,0x14141a,'concrete',{pos:[12.8,4.8,13.2],look:[0,1.6,-2.4]},{hemi:.55,sun:.12},0x08080c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 중앙: 무대 쪽으로 열린 밝은 문 + 관객 실루엣 */
    B(5,3.6,.4,0x14141a,0,1.8,zb+.2);canvasPlane(3.6,3,360,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff4aa8');g.addColorStop(.5,'#8a4aff');g.addColorStop(1,'#4ac8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#0a0a14';for(let i=0;i<40;i++){const x=rnd(i)*w,y=h*.55+rnd(i+4)*h*.4;c.beginPath();c.arc(x,y,14+rnd(i+8)*8,0,7);c.fill();c.fillRect(x-12,y,24,h)}c.fillStyle='#fff';for(let i=0;i<20;i++){c.fillRect(rnd(i+20)*w,h*.5+rnd(i+30)*h*.3,3,10)}},root,0,1.8,zb+.42);
    const lt=glow(4.4,.3,.1,0xfff4ff,0,3.7,zb+.45,root);k.ticks.push(T=>{lt.material.color.setHSL((T*.2)%1,.8,.7)});k.lamp(0,2,zb+2,0xff7ad8,1.4,12);
    /* 양쪽 로드케이스(이동용 장비 상자)와 케이블 */
    for(const sx of[-1,1])for(let i=0;i<4;i++){B(1.8,.9+rnd(i+sx)*.6,1.1,0x2a2a32,sx*(9+i*.3),.5+rnd(i+sx)*.3,-1.5-i*1.5);B(1.8,.08,1.14,0xc82a2a,sx*(9+i*.3),.9+rnd(i+sx)*.3,-1.5-i*1.5,{ns:true})}
    B(.15,.06,10,0x1a1a20,-3,.03,-4,{ns:true});B(.15,.06,10,0x1a1a20,3.2,.03,-4,{ns:true});
    /* 안내 표지와 스태프 */
    label(root,3,.45,'STAGE  →  1분 전','#ffffff','#c82a5a',-5,3.2,zb+.5,30);
    k.npc(-3.6,-3,PI*.3,'idle',false,28,out(0x1a1a22,0x1a1a22,{jacket:0x1a1a22}));k.npc(3.6,-3.2,-PI*.3,'idle',true,35,out(0x1a1a22,0x1a1a22,{jacket:0x1a1a22}));
    /* 천장 스트립 */
    for(let i=0;i<4;i++)glow(.2,.08,8,0x7a8aff,-9+i*6,4.4,-2,root);k.lamp(0,3.8,-2,0x7a6aff,.5,16);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ☕ 로스터리 ============ */
  W('bean_roastery',()=>{
    const k=IN('bean_roastery',20,11,5.2,0x6a4a32,0x8a6a52,0x3a281a,'wood',{pos:[10,5.4,12.8],look:[0,1.8,-2.8]},{hemi:.85,sun:.3},0x1a120c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 대형 로스팅 기계 (오른쪽 뒤) */
    const rs=grp(root,6,0,zb+1.6);cyl(rs,1.1,1.1,2.4,0x7a7e86,0,1.4,0).rotation.x=0;cyl(rs,1.2,1.2,.2,0x3a3a42,0,2.7,0);cyl(rs,.5,.2,.8,0x9a9ea6,0,3.2,0);cyl(rs,.3,.3,.8,0x6a6a72,-1.4,2.2,0).rotation.z=PI/2;box(2.4,.7,1.4,0x3a3a42,0,.35,0,rs);const dr=cyl(rs,.6,.6,.6,0xe8e8f0,0,1.5,1.1);dr.rotation.x=PI/2;const fl=glow(.4,.4,.06,0xff7a2a,0,1.5,1.45,rs);k.ticks.push(T=>{fl.visible=Math.sin(T*7)>-.5});k.lamp(6,1.6,zb+3.2,0xff9a4a,.9,9);
    cyl(root,.18,.18,3.8,0x8a8e96,3.4,3.2,zb+1.6);
    /* 생두 자루 더미 (왼쪽) + 나무 상자 */
    for(let i=0;i<7;i++)B(1.2,.7,.8,[0xc8a870,0xb89860][i%2],-8+(i%4)*1.3,.35+Math.floor(i/4)*.72,zb+1.2);for(let i=0;i<3;i++)B(1,.6,.8,0x7a5a32,-3.6+i*1.1,.3,zb+1.2);
    /* 원두 포장 선반 */
    B(6,.1,.6,0x5a3a22,-2,2.8,zb+.5);B(6,.1,.6,0x5a3a22,-2,2.1,zb+.5);for(let i=0;i<12;i++)B(.4,.55,.3,[0x3a281a,0xc8a860,0x8a3a22,0x2a5a3a][i%4],-4.5+(i%6)*.9,2.4+Math.floor(i/6)*.7,zb+.52,{ns:true});
    /* 카운터 + 그라인더 + 바리스타 */
    B(5.2,1.1,1.1,0x5a3a22,-4.6,.55,-3.2);B(5.4,.08,1.3,0xc8a870,-4.6,1.14,-3.2,{ns:true});B(.6,.7,.5,0x2a2a32,-6.2,1.5,-3.2);B(.8,.5,.6,0xc8ccd4,-4.4,1.4,-3.2);
    k.npc(-4.6,-4.3,0,'idle',false,31,out(0x8a4a2a,0x2a2a32,{jacket:0xe8d8b8}));
    /* 손님 테이블 한 곳(오른쪽 앞쪽 비움) */
    B(1.3,.1,1.3,0x6a4a2a,5.9,.85,-2.3);B(.12,.8,.12,0x4a3018,5.9,.42,-2.3,{ns:true});chair(root,5.9,-1.1,0x5a3a22,0x5a3a22);k.npc(5.9,-1.1,PI,'sit',true,38,out(0x4a6a8a,0x2a2a32));
    /* 매달린 펜던트 램프 */
    for(let i=0;i<5;i++){const g=grp(root,-6+i*3,4.2,-2.6);box(.02,1,.02,0x2a2a2a,0,.5,0,g,{ns:true});glow(.5,.4,.5,0xffd89a,0,0,0,g)}k.lamp(0,3.6,-2.4,0xffc880,1,16);
    label(root,3,.55,'ROASTERY','#f4d890','#2a1a0e',-2,4.3,zb+.3,40);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
