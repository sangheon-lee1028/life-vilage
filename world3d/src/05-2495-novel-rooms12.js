/* ===== 🌟 새 바탕 장면 10곳 중 뒤 5곳 (10차) — 대기실·협상·학교·발굴·골목 자리에 변화 =====
 * night_bench_hall 심야 복도 대기석 · treaty_signing 조약 서명식장 · school_gym 학교 체육관 · cave_dig 동굴 발굴장 · pojangmacha 비 오는 포장마차 골목
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room12 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🛋️ 심야 복도 대기석 ============ */
  W('night_bench_hall',()=>{
    const k=IN('night_bench_hall',26,10,4.4,0xc8d0d4,0xe8eef0,0x8aa0a8,'concrete',{pos:[12.8,5,13.4],look:[0,1.6,-2.2]},{hemi:.8,sun:.15},0x1a2428,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 띠와 문, 표지판 */
    B(26,.5,.1,0x6ab0b8,0,1.6,zb+.1,{ns:true});for(const x of[-8,0,8]){B(2,3,.12,0x8a9aa0,x,1.5,zb+.14);glow(.6,.3,.04,0x4aff9a,x,3.4,zb+.22,root)}
    label(root,3.4,.5,'수술실 · 면회 대기','#ffffff','#2a6a7a',-4,3.9,zb+.12,32);
    /* 긴 벤치 두 줄 (좌우) + 사람들 */
    for(const x of[-7,7]){B(4.6,.16,.9,0x4a6a7a,x,.55,-3.4);B(4.6,.9,.14,0x4a6a7a,x,1,-3.9,{ns:true});for(const dx of[-2,2])B(.14,.5,.8,0x2a3a42,x+dx,.25,-3.4,{ns:true})}
    k.npc(-7.8,-3.4,0,'sit',false,48,out(0x8a6a8a,0x2a2a32));k.npc(7.4,-3.4,0,'sit',true,62,out(0x6a7a8a,0x2a2a32));
    /* 자판기·정수기 (오른쪽 끝) */
    B(1.4,2.4,1,0xc83a3a,11.4,1.2,-4.2);glow(1,1.4,.04,0xfff0d8,11.4,1.4,-3.66,root);B(.7,1.3,.6,0xa8c0c8,-11,.65,-4.4);
    /* 이동식 침대와 링거대 */
    B(2.2,.2,.9,0xe8eef0,-1.4,.9,-5.2);B(2,.14,.8,0x4a8aa8,-1.4,1.05,-5.2,{ns:true});for(const dx of[-.9,.9])B(.1,.8,.1,0x8a9aa0,-1.4+dx,.45,-5.2,{ns:true});CYL(k,.03,.03,2,0x8a9aa0,.4,1,-5.2);B(.3,.4,.1,0xc8e8f4,.4,2,-5.2,{ns:true});
    /* 길게 늘어선 천장 형광등 */
    const ls=[];for(let i=0;i<5;i++){const l=glow(3,.12,.5,0xf4fff8,-10+i*5,4.3,-2,root);ls.push(l);k.lamp(-10+i*5,4,-2,0xf0fff8,.5,10)}k.ticks.push(T=>ls.forEach((l,i)=>{l.visible=i!==2||Math.sin(T*9)>-.6}));
    /* 시계 */
    CYL(k,.5,.5,.08,0xf4f4f4,4,3.4,zb+.2).rotation.x=PI/2;
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🖋️ 조약 서명식장 ============ */
  W('treaty_signing',()=>{
    const k=IN('treaty_signing',24,13,6,0x6a3a3a,0xe8e0d0,0xc8a860,'carpet',{pos:[12,6,14.4],look:[0,2,-3.4]},{hemi:1,sun:.4},0x2a1e1a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 깃발 두 줄 + 금빛 몰딩 */
    const flag=(x,c1,c2,c3)=>{B(.1,3.4,.1,0xc8a860,x,3.2,zb+.3,{ns:true});canvasPlane(1.9,1.3,190,130,(c,w,h)=>{c.fillStyle=c1;c.fillRect(0,0,w,h/3);c.fillStyle=c2;c.fillRect(0,h/3,w,h/3);c.fillStyle=c3;c.fillRect(0,h*2/3,w,h/3)},root,x+1,4.3,zb+.4)};
    flag(-8,'#c82a2a','#f4f4f4','#2a4aa8');flag(-5,'#2a8a4a','#f4f4f4','#c82a2a');flag(5,'#2a4aa8','#f4d020','#2a4aa8');flag(8,'#f4f4f4','#c82a2a','#f4f4f4');
    B(24,.3,.2,0xc8a860,0,5.6,zb+.15,{ns:true});B(24,.2,.2,0xc8a860,0,1.4,zb+.15,{ns:true});
    /* 가운데 긴 서명 테이블(뒤쪽) + 의자와 양측 대표 */
    B(9,.14,1.6,0x4a2a1a,0,1,-4.8);for(const dx of[-4.2,4.2])B(.2,.95,1.4,0x3a1e12,dx,.48,-4.8,{ns:true});B(9.2,.04,1.7,0x2a5a3a,0,1.09,-4.8,{ns:true});
    for(const x of[-3,3]){B(.5,.04,.4,0xf4f0e0,x,1.13,-4.8,{ns:true});CYL(k,.03,.03,.3,0xc8a860,x+.4,1.2,-4.8)}
    B(.5,.5,.5,0xc8a860,0,1.4,-4.8);B(.4,.28,.04,0x2a4a8a,0,1.9,-4.8,{ns:true});
    chair(root,-3,-3.6,0x2a2a4a,0x2a2a4a);chair(root,3,-3.6,0x2a2a4a,0x2a2a4a);
    k.npc(-3,-3.6,PI,'sit',true,56,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0xc82a2a}));k.npc(3,-3.6,PI,'sit',false,49,out(0x3a3a4a,0x2a2a32,{jacket:0x3a3a4a}));
    /* 양쪽 보좌관 */
    k.npc(-7,-3.2,PI*.3,'idle',true,36,out(0x4a4a5a,0x2a2a32,{jacket:0x4a4a5a}));k.npc(7,-3.2,-PI*.3,'idle',false,33,out(0x5a4a5a,0x2a2a32,{jacket:0x5a4a5a}));
    /* 샴페인 테이블 + 카메라 삼각대 (옆) */
    B(1.6,.1,1,0xf4f0e8,-10.2,1,-.2);B(.12,.9,.9,0x6a5a4a,-10.2,.45,-.2,{ns:true});for(let i=0;i<4;i++)CYL(k,.07,.07,.34,0xe8d890,-10.6+i*.28,1.22,-.2);
    for(const x of[9.8,10.8]){B(.5,.4,.4,0x1a1a22,x,1.7,-1);for(const a of[0,2.1,4.2])B(.05,1.5,.05,0x3a3a42,x+Math.cos(a)*.3,.75,-1+Math.sin(a)*.3,{ns:true})}
    const fl=glow(.3,.3,.3,0xffffff,10.3,2.1,-1,root);k.ticks.push(T=>{fl.visible=(T%2.4)<.12});
    k.lamp(0,5.4,-2,0xfff0d0,1.1,22);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🏀 학교 체육관 ============ */
  W('school_gym',()=>{
    const k=IN('school_gym',28,16,8.4,0xc89a58,0xd8d4c8,0x4a6aa8,'wood',{pos:[14,7.4,16.6],look:[0,2.4,-4]},{hemi:1,sun:.45},0x2a2e38,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 바닥 라인 + 중앙원 (얇은 선) */
    B(16,.02,.1,0xf4f4f4,0,.02,-2,{ns:true});B(.1,.02,12,0xf4f4f4,-8,.02,-2,{ns:true});B(.1,.02,12,0xf4f4f4,8,.02,-2,{ns:true});B(16,.02,.1,0xf4f4f4,0,.02,-7.4,{ns:true});
    /* 뒷벽 농구 골대 둘 + 스코어보드 + 현수막 */
    for(const x of[-8,8]){B(.14,3.4,.14,0x3a3a42,x,1.7,zb+.6);B(2,1.3,.1,0xf4f4f4,x,3.6,zb+.9);B(.7,.5,.04,0xc83a3a,x,3.5,zb+.96,{ns:true});mesh(root,new THREE.TorusGeometry(.35,.03,6,14),0xe85a2a,x,3.2,zb+1.35,PI/2,0,0)}
    B(3,1.2,.2,0x1a1a22,0,6.2,zb+.2);canvasPlane(2.8,1,280,100,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.fillStyle='#ff4a2a';c.font='bold 60px monospace';c.textAlign='center';c.fillText('72 : 68',w/2,70)},root,0,6.2,zb+.32);
    label(root,8,.9,'우리 학교 졸업식  ·  축제','#ffffff','#2a4a9a',0,4.8,zb+.22,46);
    /* 접이식 관람석(옆) 두 줄 */
    for(const sx of[-12.6,12.6])for(let i=0;i<3;i++)B(1,.5+i*.5,8,0x8a6a42,sx+(sx>0?1:-1)*i*.0,.25+i*.25,-3);
    /* 농구공 카트와 매트 */
    B(1.4,.9,1,0x4a6aa8,-6,.45,-8.4);for(let i=0;i<4;i++)M(new THREE.SphereGeometry(.22,8,6),0xe85a2a,-6.4+i*.3,1.1,-8.4);B(3,.3,1.4,0x3a8a5a,6,.15,-8.6);
    /* 학생들과 선생님 */
    k.npc(-4.6,-3.6,PI*.2,'idle',false,11,out(0xe8e8f4,0x2a4a8a));k.npc(-3.4,-4.2,-PI*.3,'idle',true,12,out(0xe8e8f4,0x2a4a8a));k.npc(4.2,-3.8,-PI*.1,'idle',true,11,out(0xe8e8f4,0x2a4a8a));k.npc(5.2,-4.6,PI*.4,'idle',false,12,out(0xe8e8f4,0x2a4a8a));
    k.npc(.8,-5.6,0,'idle',true,38,out(0x2a4a8a,0x2a2a32,{jacket:0x2a4a8a}));
    /* 높은 창과 빛줄기 */
    for(let i=0;i<5;i++){B(2,2.2,.1,0x9ac8f0,-10+i*5,6.6,zb+.1,{ns:true})}
    k.lamp(0,7.4,-3,0xfff4e0,1,28);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ⛏️ 동굴 발굴장 ============ */
  W('cave_dig',()=>{
    const k=IN('cave_dig',24,14,6.4,0x5a4a3a,0x4a3e34,0x2a2018,'concrete',{pos:[12,6.4,14.6],look:[0,2,-3.6]},{hemi:.55,sun:.12},0x0c0a08,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 울퉁불퉁한 바위벽과 종유석 */
    for(let i=0;i<11;i++){if(i>=3&&i<=7)continue;M(new THREE.DodecahedronGeometry(1+rnd(i)*.6,0),[0x5a4e42,0x4a4036,0x6a5a4a][i%3],-10.5+i*2.1,1.8+rnd(i+3)*1.4,zb-.3)}
    for(let i=0;i<12;i++){cyl(root,.01,.12+rnd(i)*.1,.8+rnd(i+2)*1.2,0x8a7a6a,-9.6+i*1.75+rnd(i)*.6,6.1-.4,-4+rnd(i+4)*-2)}
    /* 봉인된 돌문(뒷벽 가운데) + 상형문자 */
    B(3.6,4.2,.5,0x7a6a58,0,2.1,zb+.7);canvasPlane(3,3.6,300,360,(c,w,h)=>{c.fillStyle='#7a6a58';c.fillRect(0,0,w,h);c.strokeStyle='#3a2e22';c.lineWidth=5;for(let r=0;r<7;r++)for(let q=0;q<4;q++){const x=30+q*65,y=30+r*48;c.beginPath();if((r+q)%3===0)c.arc(x+20,y+14,14,0,7);else if((r+q)%3===1){c.moveTo(x,y);c.lineTo(x+40,y+28)}else{c.rect(x,y,34,26)}c.stroke()}},root,0,2.1,zb+.98);
    B(.6,4.2,.6,0x6a5a48,-2.2,2.1,zb+.7);B(.6,4.2,.6,0x6a5a48,2.2,2.1,zb+.7);B(5,.6,.6,0x6a5a48,0,4.5,zb+.7);
    /* 격자 비계와 작업 등 */
    for(const x of[-6.6,-4.4]){B(.1,3,.1,0x8a6a3a,x,1.5,-4.6,{ns:true});}B(2.5,.1,.1,0x8a6a3a,-5.5,2.8,-4.6,{ns:true});B(2.5,.1,.1,0x8a6a3a,-5.5,1.2,-4.6,{ns:true});glow(.6,.4,.4,0xffe8b0,-5.5,3,-4.4,root);k.lamp(-5.5,3,-3.6,0xffd890,1,12);
    /* 발굴 구덩이와 격자줄(오른쪽) + 상자 */
    B(4,.12,3,0x3a2e22,6.8,.06,-3.2);for(let i=0;i<5;i++)B(.04,.04,3,0xe8d890,5+i*.8,.2,-3.2,{ns:true});B(.8,.6,.8,0x8a6a3a,9.6,.3,-1.4);B(.6,.5,.6,0x7a5a2a,9.4,.85,-1.4);
    /* 항아리·유물 */
    for(let i=0;i<3;i++)cyl(root,.28,.2,.5,[0xa86a3a,0x8a5a2a,0xc8884a][i],-9.6+i*.7,.25,-1.4);
    /* 발굴자 둘 (무릎 대신 서 있는 자세) + 헤드랜턴 불빛 */
    k.npc(-2.8,-2.8,PI*.3,'idle',true,44,out(0xc8a860,0x4a3a2a,{cap:0xe8c820}));k.npc(3,-2.4,-PI*.2,'idle',false,31,out(0x6a8a5a,0x4a3a2a,{cap:0xe8c820}));
    k.lamp(0,5,-1,0xffc880,.8,16);k.lamp(0,2,zb+2,0xffb870,.7,10);
    /* 먼지 입자 */
    const dp=[];for(let i=0;i<24;i++){const d=glow(.05,.05,.05,0xe8d0a0,0,0,0,root);d.userData.fx=1;dp.push(d)}k.ticks.push(T=>dp.forEach((d,i)=>{d.position.set(-8+rnd(i)*16+Math.sin(T*.4+i)*.5,1+((T*.15+rnd(i+1))%1)*4,-7+rnd(i+2)*9)}));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🍢 비 오는 포장마차 골목 ============ */
  W('pojangmacha',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0e1c');g.addColorStop(1,'#2a3250');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#10142a';for(let i=0;i<10;i++){const bh=90+rnd(i)*130;c.fillRect(i*(w/10),h-bh,w/10-3,bh);c.fillStyle='#ffe090';for(let j=0;j<12;j++)if(rnd(i*11+j)>.6)c.fillRect(i*(w/10)+6+(j%3)*14,h-bh+8+Math.floor(j/3)*18,6,9);c.fillStyle='#10142a'}};
    const k=OUT('pojangmacha',0x2a2c34,sky,{pos:[9.4,4.8,13.6],look:[0,1.6,-4.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.18},0x0a0e1c);const {B,M,root}=k;
    /* 양쪽 건물 벽 */
    B(.6,7,22,0x3a3a44,-12,3.5,-6);B(.6,7,22,0x3a3a44,12,3.5,-6);B(24,7,.6,0x34343e,0,3.5,-14);
    /* 포장마차 천막(주황) + 기둥 + 조리대 */
    const tn=grp(root,-1,0,-6);for(const [x,z] of[[-3.6,-1.2],[3.6,-1.2],[-3.6,1.6],[3.6,1.6]])box(.1,3,.1,0x6a6a72,x,1.5,z,tn,{ns:true});
    box(8.2,.14,3.4,0xe8742a,0,3.05,.2,tn);for(let i=0;i<9;i++)box(.5,.14,3.4,0xf4f0e8,-3.6+i*.9,3.08,.2,tn,{ns:true}).visible=i%2===0;
    box(7,.9,.9,0xb8bcc4,0,.45,-.9,tn);box(7.2,.1,1.1,0x8a8e96,0,.95,-.9,tn,{ns:true});
    for(let i=0;i<4;i++)box(.8,.18,.6,0xc8ccd4,-2.6+i*1.7,1.12,-.9,tn,{ns:true});
    const st=[];for(let i=0;i<3;i++){const s=glow(.14,.14,.14,0xf4f4f4,-2.6+i*2,1.5,-.9,tn);s.material.transparent=true;st.push(s)}k.ticks.push(T=>st.forEach((s,i)=>{const q=(T*.5+i*.33)%1;s.position.y=1.4+q*1;s.material.opacity=.6*(1-q)}));
    for(let i=0;i<5;i++){const b=glow(.34,.34,.34,0xffe0a0,-3+i*1.5,2.9,-1.1,tn)}k.lamp(-1,2.8,-6.4,0xffd890,1,10);
    /* 상 위쪽 */
    /* 손님 자리 (둥근 스툴 + 간이 탁자) */
    B(1.6,.1,1,0xd8dce4,4.2,.85,-2.8);B(.1,.8,.1,0x6a6a72,4.2,.4,-2.8,{ns:true});
    for(const x of[2.9,5.5]){B(.5,.5,.5,0x2a5a9a,x,.25,-2.8)}
    k.npc(5.5,-2.8,-PI/2,'sit',true,40,out(0x8a6a4a,0x2a2a32));
    k.npc(-1,-7.7,0,'idle',false,58,out(0xf4f4f4,0xc8c0a8,{jacket:0xf4f4f4}));
    /* 가로등과 빗줄기 */
    for(const x of[-8.6,8.6]){CYL(k,.08,.1,5.4,0x3a3a42,x,2.7,-2);glow(.7,.3,.7,0xffe8b0,x,5.5,-2,root);k.lamp(x,5.2,-2,0xffe0a0,.8,12)}
    const rn=[];for(let i=0;i<70;i++){const m=glow(.02,.6,.02,0xbfd8ff,0,0,0,root);m.material.transparent=true;m.material.opacity=.5;m.rotation.z=.1;rn.push([m,i])}k.ticks.push(T=>rn.forEach(([m,i])=>{const q=(T*1.2+rnd(i))%1;m.position.set(-11+rnd(i+7)*22-q*.8,9-q*9,-12+rnd(i+3)*18)}));
    for(const [x,z] of[[-4,2.4],[2,.4]]){const p=mesh(root,new THREE.CylinderGeometry(1.1,1.1,.02,16),0x4a5a78,x,.02,z);p.material.transparent=true;p.material.opacity=.6}
    k.o.snapSit=1;run(k,0x0a0e1c);
  });
})();
