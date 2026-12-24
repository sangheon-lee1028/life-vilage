/* ===== 🌟 새 바탕 장면 10곳 중 앞 5곳 (9차) — 로비·병원·보관실·서재·활주로 자리에 변화 =====
 * grand_hotel_lobby 호텔 대리석 로비 · ambulance_bay 비 오는 응급 승강장 · evidence_room 증거 보관실 · reading_hall 도서관 열람실 · control_tower 야간 관제탑
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room9 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🏨 호텔 대리석 로비 ============ */
  W('grand_hotel_lobby',()=>{
    const k=IN('grand_hotel_lobby',24,14,7,0xd8d0c0,0xf0e8d8,0xc8a860,'carpet',{pos:[12,6.4,15],look:[0,2.2,-3.6]},{hemi:1,sun:.45},0x8a7a68,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 금빛 기둥과 뒷벽 장식 */
    for(const x of[-3,3]){CYL(k,.5,.56,6.4,0xf4eee0,x,3.2,zb+1.4);B(1.3,.3,1.3,0xc8a860,x,6.5,zb+1.4);B(1.3,.4,1.3,0xc8a860,x,.2,zb+1.4)}
    B(20,.4,.3,0xc8a860,0,6.4,zb+.2);B(20,.2,.2,0xc8a860,0,4.2,zb+.18);
    /* 회전문 */
    {const g=grp(root,0,0,zb+.8);cyl(g,1.5,1.5,.1,0x4a4a52,0,.05,0);cyl(g,1.5,1.5,.1,0x4a4a52,0,3.2,0);const gl=glow(.04,3,1.4,0x9ad0e8,0,1.6,0,g);gl.material.transparent=true;gl.material.opacity=.3;const gl2=glow(1.4,3,.04,0x9ad0e8,0,1.6,0,g);gl2.material.transparent=true;gl2.material.opacity=.3;k.ticks.push(T=>{g.rotation.y=T*.5})}
    /* 샹들리에 */
    {const ch=grp(root,0,5.7,-3);cyl(ch,.04,.04,1.2,0x8a7a5a,0,.6,0);const L=[];for(let i=0;i<10;i++){const a=i/10*PI*2;L.push(glow(.24,.4,.24,0xfff0c0,Math.cos(a)*1.4,-.2,Math.sin(a)*1.4,ch));box(.04,.5,.04,0xc8a860,Math.cos(a)*1.4,-.1,Math.sin(a)*1.4,ch,{ns:true});}cyl(ch,1.5,1.5,.08,0xc8a860,0,-.4,0);k.ticks.push(T=>L.forEach((m,i)=>{m.visible=Math.sin(T*3+i*1.7)>-.7}));k.lamp(0,5,-3,0xffe8c0,1.1,18)}
    /* 접수 데스크 (왼쪽 뒤) + 직원 */
    B(5.6,1.1,1.4,0x5a3a22,-6.6,.55,-5.2);B(5.8,.12,1.6,0xe8e0d0,-6.6,1.16,-5.2,{ns:true});B(.4,.3,.2,0xc8a860,-5.4,1.4,-5);B(.5,.4,.04,0x1a1a22,-7.6,1.5,-5.3,{ns:true});
    k.npc(-6.6,-6.2,0,'idle',false,34,out(0xf4f0e8,0x1a1a3a,{jacket:0x1a1a3a,tie:0xc8a860}));
    /* 오른쪽: 대계단 */
    for(let i=0;i<5;i++)B(5,.3*(i+1),.8,0xf4efe4,9,.15*(i+1),-2.4-i*.8);
    
    /* 짐 카트와 벨보이 */
    B(1.4,.12,.9,0xc8a860,4.6,.5,-1.2);for(const dx of[-.6,.6])B(.06,1.5,.06,0xc8a860,4.6+dx,.9,-1.6,{ns:true});B(.7,.5,.5,0x6a3a2a,4.4,.85,-1.2);B(.5,.4,.4,0x2a3a5a,4.9,.8,-1.2);
    k.npc(3.6,-.4,PI*.8,'idle',true,28,out(0xa82a2a,0x2a2a32,{cap:0xa82a2a,jacket:0xa82a2a}));
    /* 소파 라운지 (왼쪽 앞) + 화분 */
    for(const x of[-8,-6.4])chair(root,x,-1,0x2a4a6a,0x2a4a6a);
    CYL(k,.4,.34,.6,0x8a5a3a,-10,.3,-2);M(new THREE.SphereGeometry(.9,8,6),0x3a8a4a,-10,1.5,-2);CYL(k,.4,.34,.6,0x8a5a3a,10.4,.3,2);M(new THREE.SphereGeometry(.9,8,6),0x3a8a4a,10.4,1.5,2);
    label(root,3,.6,'GRAND  HOTEL','#c8a860','#1a1a22',0,5.2,zb+.26,40);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🚑 비 오는 응급 승강장 ============ */
  W('ambulance_bay',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1020');g.addColorStop(1,'#2a3a58');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#10182a';for(let i=0;i<14;i++){const bw=22+rnd(i)*40,bh=70+rnd(i+9)*110;c.fillRect(i*(w/14),h-bh,bw,bh);c.fillStyle='#ffd878';for(let j=0;j<8;j++)if(rnd(i*13+j)>.6)c.fillRect(i*(w/14)+4+(j%3)*10,h-bh+8+Math.floor(j/3)*16,5,8);c.fillStyle='#10182a'}};
    const k=OUT('ambulance_bay',0x2a2e3a,sky,{pos:[9.6,5.4,14],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.2},0x141c30);const {B,M,root}=k;
    /* 응급실 건물과 처마 */
    B(26,6,.6,0xd8dce4,0,3,-12);B(9,.3,5,0xe8eaf0,0,4.4,-9.4);for(const x of[-4,4])B(.4,4.4,.4,0xb8bcc4,x,2.2,-7);
    B(5,3.2,.1,0x9ad0e8,0,1.8,-11.6,{ns:true});const dr=glow(4.8,3,.04,0xe8f8ff,0,1.8,-11.5,root);dr.material.transparent=true;dr.material.opacity=.55;
    B(5.2,.9,.2,0xc82a2a,0,5.3,-9.1);label(root,4.6,.7,'EMERGENCY  응급실','#ffffff','#c82a2a',0,5.3,-8.98,46);
    /* 구급차 (오른쪽) */
    const am=grp(root,6,0,-4);{const b=Bx(am);b(5,1.9,2.2,0xf4f4f4,0,1.4,0,{ns:true});b(1.6,1.2,2.1,0xf4f4f4,2.7,1,0,{ns:true});b(.1,.5,1.9,0xc82a2a,0,1.4,1.12,{ns:true});b(5,.4,.04,0xc82a2a,0,1.2,1.12,{ns:true});b(1.2,.8,.04,0x2a3a4a,2.7,1.5,1.06,{ns:true});for(const x of[-1.6,1.6,2.8])for(const z of[-1.1,1.1])b(.9,.9,.3,0x1a1a1a,x,.45,z,{ns:true})}am.rotation.y=-.25;
    const rl=glow(.9,.2,.5,0xff2a2a,0,2.5,0,am),bl=glow(.9,.2,.5,0x2a6aff,.9,2.5,0,am);k.ticks.push(T=>{const s=Math.sin(T*9)>0;rl.visible=s;bl.visible=!s});k.lamp(6,3,-3,0xff4a4a,.6,10);
    /* 들것과 구급대원 */
    B(2.2,.2,.9,0xc8ccd4,-2.8,.9,-5.4);for(const dx of[-.9,.9])B(.1,.8,.1,0x8a8e96,-2.8+dx,.45,-5.4,{ns:true});B(2,.12,.8,0x2a6a9a,-2.8,1.05,-5.4,{ns:true});
    k.npc(-4.6,-5.8,PI*.7,'idle',true,33,out(0x3a8a4a,0x2a3a4a,{cap:0x3a8a4a}));k.npc(-1,-6.4,-PI*.6,'idle',false,29,out(0x3a8a4a,0x2a3a4a,{cap:0x3a8a4a}));
    /* 가로등과 빗줄기, 물웅덩이 */
    for(const x of[-9,9]){CYL(k,.08,.1,6,0x3a3a42,x,3,-1);glow(.8,.3,.8,0xffe8b0,x,6.1,-1,root);k.lamp(x,5.8,-1,0xffe0a0,.9,12)}
    const rn=[];for(let i=0;i<70;i++){const m=glow(.02,.6,.02,0xbfd8ff,0,0,0,root);m.material.transparent=true;m.material.opacity=.5;m.rotation.z=.1;rn.push([m,i])}k.ticks.push(T=>rn.forEach(([m,i])=>{const q=(T*1.2+rnd(i))%1;m.position.set(-14+rnd(i+7)*28-q*.8,9-q*9,-10+rnd(i+3)*18)}));
    for(const [x,z] of[[-1,2.2],[3,-1]]){const p=mesh(root,new THREE.CylinderGeometry(1.2,1.2,.02,16),0x4a5a78,x,.02,z);p.material.transparent=true;p.material.opacity=.6}
    k.o.snapSit=0;run(k,0x141c30);
  });

  /* ============ 🗃️ 증거 보관실 ============ */
  W('evidence_room',()=>{
    const k=IN('evidence_room',20,12,4.6,0x5a5e66,0x3e444e,0x2a2e36,'concrete',{pos:[10.4,5.6,13.4],look:[0,1.7,-3]},{hemi:.75,sun:.18},0x0e1118,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 선반 두 줄 + 증거 봉투 */
    for(const x of[-6,0,6]){B(4,3.6,.7,0x6a7078,x,1.8,zb+.5);for(let j=0;j<4;j++){B(3.8,.08,.66,0x8a9098,x,.4+j*.9,zb+.5,{ns:true});for(let i=0;i<7;i++)B(.4,.3+rnd(i+j)*.2,.3,[0xf4f0e0,0xe8d890,0xc8d8e8,0xe8b0a0][(i+j)%4],x-1.5+i*.5,.6+j*.9,zb+.5,{ns:true})}}
    for(let i=0;i<9;i++)label(root,.3,.2,String(100+i*7),'#1a1a1a','#f4f0d8',-6+i*1.5,3.4,zb+.9,26);
    /* 오른쪽: 철망 우리 */
    for(let i=0;i<9;i++)B(.05,3,.05,0x8a9098,8.6,1.5,-1.6-i*.55,{ns:true});B(.05,.05,5,0x8a9098,8.6,3,-4,{ns:true});B(.05,.05,5,0x8a9098,8.6,.1,-4,{ns:true});B(1.6,1.2,1.6,0x7a8088,9.4,.6,-4);label(root,1.4,.3,'EVIDENCE','#f4d020','#1a1a22',8.5,3.4,-1,24);
    /* 왼쪽: 조사 테이블 + 스탠드 + 형사 */
    B(3,.12,1.4,0x7a7a82,-5,.95,-3.6);B(.12,.9,1.3,0x5a5a62,-6.4,.45,-3.6,{ns:true});B(.12,.9,1.3,0x5a5a62,-3.6,.45,-3.6,{ns:true});
    B(.5,.04,.4,0xf4f0e0,-5.6,1.03,-3.6,{ns:true});B(.3,.18,.2,0x6a5a3a,-4.8,1.1,-3.8,{ns:true});CYL(k,.04,.04,.7,0x3a3a42,-4.2,1.3,-4);glow(.5,.18,.4,0xfff0c0,-4.2,1.75,-3.9,root);k.lamp(-4.2,1.8,-3.9,0xfff0c8,.8,7);
    k.npc(-5,-2.7,PI,'idle',true,42,out(0x8a8a92,0x2a2a32,{jacket:0x4a4a52}));
    /* 노란 테이프 + 흔들리는 전구 */
    B(.12,.12,3.6,0xf4d020,-2.2,.6,-1.4,{ns:true});
    const bl=[];for(const x of[-5,2,7]){const g=grp(root,x,4.5,-2);box(.02,1,.02,0x2a2a2a,0,-.5,0,g,{ns:true});glow(.24,.3,.24,0xfff0c0,0,-1.1,0,g);k.lamp(x,3.4,-2,0xffe8b0,.55,9);bl.push(g)}k.ticks.push(T=>bl.forEach((g,i)=>{g.rotation.z=Math.sin(T*1.2+i)*.05}));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 📚 도서관 열람실 ============ */
  W('reading_hall',()=>{
    const k=IN('reading_hall',26,14,8.4,0x6a4a30,0x5a4a3a,0x3a2a1e,'wood',{pos:[12.8,7,15.4],look:[0,2.6,-3.6]},{hemi:.85,sun:.3},0x1a1410,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 2층 서가 + 이동식 사다리 */
    for(let f=0;f<2;f++)for(let i=0;i<9;i++){if(f===1&&(i<2||i>6))continue;B(1.3,3,.6,0x4a3220,-10.4+i*2.6,1.6+f*3.8,zb+.4);for(let j=0;j<4;j++)B(1.1,.5,.4,[0x8a3a3a,0x3a5a8a,0x6a8a4a,0xc8a04a,0x6a4a7a][(i+j+f)%5],-10.4+i*2.6,.6+j*.7+f*3.8,zb+.42,{ns:true})}
    B(26,.3,1,0x3a2a1e,0,3.2,zb+.8);B(26,.12,.12,0xc8a860,0,3.8,zb+1.3,{ns:true});
    B(.12,4,.12,0x6a4a2a,-3,2,zb+1.1,{ns:true});B(.12,4,.12,0x6a4a2a,-2.2,2,zb+1.1,{ns:true});for(let i=0;i<6;i++)B(.8,.06,.14,0x6a4a2a,-2.6,.5+i*.6,zb+1.1,{ns:true});
    /* 높은 아치창과 빛줄기 */
    for(const x of[-9,9]){B(2.2,3,.12,0x6a8ab8,x,5.4,zb+.2,{ns:true});B(.12,3,.14,0x3a2a1e,x,5.4,zb+.26,{ns:true});B(2.2,.12,.14,0x3a2a1e,x,5.4,zb+.26,{ns:true});const r=mesh(root,new THREE.BoxGeometry(1.6,9,.3),0xfff0c0,x*.6,4.5,-1);r.material=new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.08,depthWrite:false});r.rotation.z=x<0?-.35:.35}
    /* 긴 열람 책상 두 개 + 초록 램프 + 독서하는 사람 */
    const reader=(x,z,age,m,c)=>{chair(root,x,z,0x5a3a22,0x5a3a22);k.npc(x,z,PI,'study',m,age,out(c,0x2a2a32))};
    for(const tx of[-7.4,7.2]){B(6,.12,1.5,0x6a4a2a,tx,.95,-5);for(const dx of[-2.8,2.8])B(.14,.9,1.3,0x4a3018,tx+dx,.45,-5,{ns:true});for(let i=0;i<3;i++){const x=tx-1.9+i*1.9;CYL(k,.04,.04,.5,0x3a3a3a,x,1.25,-5.2);B(.5,.18,.3,0x2a8a4a,x,1.6,-5.2,{ns:true});glow(.4,.06,.26,0xffe8a0,x,1.5,-5.18,root)}}
    reader(-8.4,-3.5,24,true,0x8a5a5a);reader(-6.4,-3.5,67,false,0x5a6a8a);reader(8.3,-3.5,31,false,0x6a8a5a);reader(6.2,-3.5,45,true,0x8a8a5a);
    for(let i=0;i<4;i++)B(.5,.05,.4,[0xe8e0c8,0xc8d8e8][i%2],-7.4-1.9+i*1.9,1.03,-5,{ns:true});
    /* 지구본 */
    CYL(k,.05,.05,1,0x6a4a2a,-.2,.5,-5.8);M(new THREE.SphereGeometry(.5,10,8),0x3a7ab8,-.2,1.4,-5.8);
    k.lamp(0,6.4,-3,0xffe8c0,.9,20);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🛫 야간 관제탑 ============ */
  W('control_tower',()=>{
    const k=IN('control_tower',20,12,5.4,0x2a2e3a,0x1a2030,0x12161e,'concrete',{pos:[10.2,6,14],look:[0,1.8,-3]},{hemi:.7,sun:.15},0x080c18,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 전체가 유리: 야간 활주로 풍경 */
    canvasPlane(19,4.2,760,168,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04081a');g.addColorStop(1,'#1a2a4a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<60;i++){c.globalAlpha=.3+rnd(i)*.7;c.fillRect(rnd(i)*w,rnd(i+8)*h*.5,1.4,1.4)}c.globalAlpha=1;c.fillStyle='#0c1220';c.fillRect(0,h*.72,w,h*.28);for(let i=0;i<18;i++){const t=i/17,y=h*.74+t*h*.24,x1=w*.5-w*(.04+t*.22),x2=w*.5+w*(.04+t*.22);c.fillStyle='#ffe8a0';c.fillRect(x1,y,3+t*4,2+t*3);c.fillRect(x2,y,3+t*4,2+t*3);c.fillStyle='#ff4a4a';if(i%4===0)c.fillRect(w*.5-1,y,3,2+t*3)}c.fillStyle='#4aa8ff';for(let i=0;i<8;i++)c.fillRect(30+i*36,h*.7,3,3);c.fillStyle='#ff3a3a';c.fillRect(w*.8,h*.4,4,4);c.fillStyle='#fff';c.fillRect(w*.82,h*.38,3,3)},root,0,3,zb+.2);
    for(let i=0;i<7;i++)B(.12,4.2,.14,0x2a3040,-9+i*3,3,zb+.28,{ns:true});B(19.4,.2,.2,0x2a3040,0,5.1,zb+.28,{ns:true});B(19.4,.2,.2,0x2a3040,0,.9,zb+.28,{ns:true});
    /* 활 모양 관제 콘솔 + 레이더 */
    B(14,.9,1.4,0x2a3040,0,.45,-4.4);B(14,.1,1.6,0x3a4050,0,.95,-4.4,{ns:true});
    const sw=[];for(const x of[-4.5,0,4.5]){B(1.8,1.1,.14,0x0a0c14,x,1.7,-4.9);const sc=glow(1.6,.95,.04,0x0a3a1a,x,1.7,-4.82,root);const sg=glow(.05,.8,.04,0x4aff8a,x,1.7,-4.78,root);sw.push([sg,x])}k.ticks.push(T=>sw.forEach(([m,x],i)=>{m.position.x=x+Math.sin(T*1.6+i)*.6;m.rotation.z=Math.sin(T*1.6+i)*.5}));
    for(let i=0;i<14;i++)B(.16,.04,.2,[0xff6a2a,0x4aff8a,0x4aa8ff][i%3],-5.6+i*.8,1.02,-4.1,{ns:true});
    /* 앉은 관제사 두 명 */
    chair(root,-2.2,-3,0x2a2a34,0x2a2a34);chair(root,2.2,-3,0x2a2a34,0x2a2a34);
    k.npc(-2.2,-3,PI,'typing',true,38,out(0x3a4a6a,0x1a1a22));k.npc(2.2,-3,PI,'typing',false,31,out(0x6a3a4a,0x1a1a22));
    /* 쌍안경 거치대, 무전기, 지도 */
    CYL(k,.04,.04,1.4,0x4a4a52,-7.6,.7,-2.4);B(.4,.2,.3,0x1a1a22,-7.6,1.5,-2.4);B(.9,.04,.7,0x9a8a5a,7.6,1.1,-2.6,{ns:true});B(1.1,1.4,.9,0x2a3040,7.6,.7,-2.6);
    const bl=glow(.3,.3,.3,0xff2a2a,0,5.3,zb+.4,root);k.ticks.push(T=>{bl.visible=(T%1.6)<.5});
    k.lamp(0,4.6,-2,0x7ab0ff,.55,14);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
