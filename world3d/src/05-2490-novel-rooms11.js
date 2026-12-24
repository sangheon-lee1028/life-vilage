/* ===== 🌟 새 바탕 장면 10곳 중 앞 5곳 (10차) — 갑판·강연장·상담실·한방·취재 자리에 변화 =====
 * lighthouse_cliff 절벽 등대 · poster_session 학회 포스터 발표장 · dream_clinic 수면 클리닉 · herb_apothecary 약재 약방 · live_van 생중계 차량
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room11 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  const pines=(k,n,seed,x0,x1,z0,z1,c1,c2)=>{for(let i=0;i<n;i++){const x=x0+rnd(seed+i)*(x1-x0),z=z0+rnd(seed+i+40)*(z1-z0),h=2.4+rnd(seed+i+80)*2.2,g=grp(k.root,x,0,z);cyl(g,.16,.22,h*.35,0x5a3a22,0,h*.17,0);for(let j=0;j<3;j++)mesh(g,new THREE.ConeGeometry(1.2-j*.3,h*.5,8),c1||0x1f4a2a,0,h*.35+j*h*.22,0)}};

  /* ============ 🗼 절벽 등대 ============ */
  W('lighthouse_cliff',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2a5a');g.addColorStop(.55,'#e88a6a');g.addColorStop(1,'#ffd09a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe8b0';c.beginPath();c.arc(w*.72,h*.7,34,0,7);c.fill();c.fillStyle='#3a5a8a';c.fillRect(0,h*.78,w,h*.22);c.fillStyle='rgba(255,232,176,.5)';for(let i=0;i<10;i++)c.fillRect(w*.72-40+rnd(i)*20,h*.8+i*5,50-i*3,2)};
    const k=OUT('lighthouse_cliff',0x6a7a52,sky,{pos:[9.4,5,14],look:[0,2.6,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.95,sun:.5},0x3a5a8a);const {B,M,root}=k;
    /* 등대 탑 */
    const tw=grp(root,-5.4,0,-9.5);tw.scale.set(.62,.62,.62);cyl(tw,1.7,2.2,.8,0x7a6a5a,0,.4,0);
    for(let i=0;i<5;i++)cyl(tw,1.6-i*.12,1.7-i*.12,1.6,i%2?0xc82a2a:0xf4f0e8,0,1.6+i*1.6,0);
    cyl(tw,1.4,1.2,.3,0x3a3a42,0,8.5,0);const lg=cyl(tw,.9,.9,1.3,0xfff0b0,0,9.3,0);lg.material.transparent=true;lg.material.opacity=.8;cyl(tw,1.3,.2,.9,0x3a3a42,0,10.4,0);
    const beam=glow(8,.5,.5,0xfff0a0,4.2,9.3,0,tw);beam.material.transparent=true;beam.material.opacity=.25;k.ticks.push(T=>{tw.children.forEach(()=>{});beam.parent.rotation.y=0;beam.position.set(Math.cos(T*.8)*4.2,9.3,Math.sin(T*.8)*4.2);beam.rotation.y=-T*.8});
    B(.9,1.5,.15,0x5a3a22,-5.4,.75,-7.85);
    /* 절벽 가장자리 난간과 바위 */
    for(let i=0;i<8;i++)B(.12,1,.12,0x5a4a3a,-8+i*2.2,.5,-9,{ns:true});B(16,.12,.12,0x5a4a3a,0,1,-9,{ns:true});
    M(new THREE.SphereGeometry(1.3,6,5),0x7a7a82,6,.5,-6);M(new THREE.SphereGeometry(.9,6,5),0x8a8a92,7.6,.3,-4.6);M(new THREE.SphereGeometry(.8,6,5),0x7a7a82,-8.6,.3,-3);
    /* 벤치와 전망 망원경 */
    B(2.4,.12,.7,0x6a4a2a,3.6,.55,-3.2);B(.12,.5,.6,0x4a3018,2.6,.25,-3.2,{ns:true});B(.12,.5,.6,0x4a3018,4.6,.25,-3.2,{ns:true});B(2.4,.7,.1,0x6a4a2a,3.6,.95,-3.6,{ns:true});
    cyl(root,.06,.06,1.3,0x3a3a42,-1.4,.65,-3);mesh(root,new THREE.CylinderGeometry(.14,.1,.7,10),0x2a2a32,-1.4,1.4,-3,.5,0,0);
    k.npc(3.6,-3.2,PI,'sit',true,60,out(0x6a5a8a,0x2a2a32));
    /* 갈매기 */
    const gs=[];for(let i=0;i<4;i++){const m=glow(.5,.04,.2,0xf4f4f4,0,0,0,root);gs.push(m)}k.ticks.push(T=>gs.forEach((m,i)=>{m.position.set(Math.cos(T*.4+i*1.6)*8,8+Math.sin(T*.9+i)*.8+i*.4,-12+Math.sin(T*.4+i*1.6)*3);m.rotation.z=Math.sin(T*6+i)*.4}));
    pines(k,6,11,-18,-11,-8,3,0x2a5a3a);pines(k,6,31,11,18,-6,3,0x2a5a3a);
    k.o.snapSit=1;run(k,0x3a5a8a);
  });

  /* ============ 🧾 학회 포스터 발표장 ============ */
  W('poster_session',()=>{
    const k=IN('poster_session',26,13,5.6,0xb8b4ac,0xe8e4dc,0x8a8a92,'carpet',{pos:[12.8,6.2,14.6],look:[0,1.8,-3.6]},{hemi:1,sun:.35},0x2a2e38,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 포스터 판 세 줄 */
    const poster=(x,z,ry,seed)=>{const g=grp(root,x,0,z);g.rotation.y=ry;box(.1,2.6,.1,0x6a6a72,-1.1,1.3,0,g,{ns:true});box(.1,2.6,.1,0x6a6a72,1.1,1.3,0,g,{ns:true});box(2.4,2,.08,0xf4f4f0,0,1.9,0,g,{ns:true});
      canvasPlane(2.2,1.8,220,180,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a4a8a';c.fillRect(0,0,w,26);c.fillStyle='#c8c8d0';for(let i=0;i<5;i++)c.fillRect(10,40+i*14,90-rnd(seed+i)*30,6);c.fillStyle=['#e86a4a','#4aa86a','#4a8ae8'][seed%3];c.fillRect(120,40,86,50);c.fillStyle='#8a8a92';c.fillRect(120,100,86,40)},g,0,1.9,.06)};
    for(let i=0;i<5;i++)poster(-9+i*4.5,zb+1.4,0,i+1);
    poster(-8,-3.4,PI/2,7);poster(8,-3.4,-PI/2,9);poster(-3,-5.6,0,11);poster(3,-5.6,0,13);
    /* 커피 테이블 (오른쪽) */
    B(3,.12,1.2,0xf4f0e8,9.6,1,-.4);B(.12,.9,1,0x6a6a72,8.2,.45,-.4,{ns:true});B(.12,.9,1,0x6a6a72,11,.45,-.4,{ns:true});for(let i=0;i<5;i++)CYL(k,.12,.1,.2,[0xf4f4f4,0xe8c8a0][i%2],8.6+i*.45,1.2,-.4);
    /* 발표자·참석자 */
    k.npc(-5.6,-2.2,PI*.9,'idle',true,35,out(0x4a6a9a,0x2a2a32,{jacket:0x2a2a32}));k.npc(-4.4,-2.1,-PI*.8,'idle',false,29,out(0x8a4a6a,0x2a2a32));
    k.npc(5.4,-2.4,PI*1.1,'idle',false,52,out(0x5a8a6a,0x2a2a32));k.npc(7.2,-2.2,-PI*.9,'idle',true,44,out(0x8a8a5a,0x2a2a32));
    label(root,6,.7,'POSTER  SESSION  B-4','#ffffff','#2a4a8a',0,4.6,zb+.2,40);
    k.lamp(0,5.2,-2,0xfff4e0,.9,22);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌙 수면 클리닉 ============ */
  W('dream_clinic',()=>{
    const k=IN('dream_clinic',18,11,4.4,0x3a3e5a,0x2a2e48,0x1a1e30,'carpet',{pos:[9.4,5,12.6],look:[0,1.6,-2.8]},{hemi:.55,sun:.1},0x0a0c18,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 달·별 벽등 */
    for(let i=0;i<18;i++){const s=glow(.1,.1,.06,0xfff0b0,-6+rnd(i)*12,2.2+rnd(i+5)*1.8,zb+.2,root);s.userData.fx=1}
    cyl(root,.7,.7,.1,0xfff0c0,5,3.4,zb+.18).rotation.x=PI/2;const mn=glow(.8,.8,.04,0xfff0c0,5,3.4,zb+.22,root);
    /* 침대 둘 + 센서 장비 (뒤쪽) */
    for(const x of[-5.4,-1.8]){B(2.2,.5,3.2,0x4a4e6a,x,.3,-3.2);B(2,.3,2.9,0xe8e8f4,x,.65,-3.2,{ns:true});B(1.2,.2,.7,0xf4f4ff,x,.9,-4.3,{ns:true});B(2.2,1,.2,0x3a3e5a,x,.8,-4.9);B(.6,.9,.5,0x2a2e48,x+1.5,.45,-4.6);glow(.4,.3,.04,0x4aff9a,x+1.5,1,-4.34,root)}
    /* 환자 */
    B(.8,.1,.8,0x3a3e5a,5.8,.5,-4.6);B(.8,.9,.1,0x3a3e5a,5.8,.95,-5);for(const dx of[-.3,.3])for(const dz of[-.3,.3])B(.08,.5,.08,0x2a2e48,5.8+dx,.25,-4.6+dz,{ns:true});k.npc(5.8,-4.6,0,'sit',false,23,out(0x8a8aaa,0x2a2a3a));
    /* 파형 모니터 */
    B(2.4,1.2,.14,0x0a0c14,-3.6,3,zb+.1);const wv=canvasPlane(2.2,1,220,100,(c,w,h)=>{c.fillStyle='#04141a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff9a';c.lineWidth=2;c.beginPath();for(let x=0;x<w;x++){const y=h/2+Math.sin(x*.08)*18*Math.sin(x*.01)+Math.sin(x*.3)*4;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()},root,-3.6,3,zb+.2);
    /* 오른쪽 책상 의사 + 암체어 */
    B(3,.12,1.3,0x6a6a8a,5.8,.95,-3.4);B(.12,.9,1.2,0x4a4a6a,4.4,.45,-3.4,{ns:true});B(.12,.9,1.2,0x4a4a6a,7.2,.45,-3.4,{ns:true});B(.5,.3,.4,0xe8e8f0,6.6,1.2,-3.5,{ns:true});
    chair(root,5.8,-2.3,0x3a3e5a,0x3a3e5a);k.npc(5.8,-2.3,PI,'study',false,41,out(0xf4f4f4,0x2a2a3a,{jacket:0xf4f4f4}));
    /* 램프와 푸른 조명 */
    CYL(k,.05,.05,.7,0x3a3a4a,1.6,.35,-4.6);glow(.5,.4,.5,0xffd8a0,1.6,.9,-4.6,root);k.lamp(1.6,1.2,-4.6,0xffc890,.7,9);k.lamp(0,3.8,-2,0x7a8aff,.5,14);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌿 약재 약방 ============ */
  W('herb_apothecary',()=>{
    const k=IN('herb_apothecary',18,11,4.6,0x7a5a3a,0x8a6a48,0x4a3018,'wood',{pos:[9.4,5.2,12.6],look:[0,1.7,-2.8]},{hemi:.85,sun:.25},0x1a120a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 약재 서랍장 (작은 서랍 격자) */
    B(14,3.6,.7,0x5a3a1e,0,1.8,zb+.5);for(let r=0;r<8;r++)for(let c=0;c<14;c++){B(.84,.4,.06,[0x6a4a2a,0x7a5a34][(r+c)%2],-6.5+c*1,.3+r*.44,zb+.88,{ns:true});B(.12,.06,.06,0xc8a860,-6.5+c*1,.38+r*.44,zb+.92,{ns:true})}
    /* 매달린 약초 다발 */
    for(let i=0;i<9;i++){const x=-6.4+i*1.6,g=grp(root,x,4.3,-3.6);box(.02,.7,.02,0x6a5a3a,0,-.35,0,g,{ns:true});box(.3,.5,.14,[0x6a8a3a,0x8a7a3a,0x4a7a4a][i%3],0,-.9,0,g,{ns:true});k.ticks.push(T=>{g.rotation.z=Math.sin(T*.8+i)*.04})}
    B(14,.1,.1,0x4a3018,0,4.35,-3.6,{ns:true});
    /* 약 다리는 약탕기와 불 (오른쪽) */
    for(const x of[5.2,7.2]){B(1.2,.8,1,0x4a3a2a,x,.4,-3.4);const p=mesh(root,new THREE.CylinderGeometry(.45,.38,.5,12),0x2a2a2e,x,1.05,-3.4);glow(.3,.1,.3,0xff7a2a,x,.82,-3.0,root);const st=glow(.12,.12,.12,0xf0f0f0,x,1.5,-3.4,root);st.material.transparent=true;st.material.opacity=.45;k.ticks.push(T=>{st.position.y=1.4+((T*.5+x)%1)*.8;st.material.opacity=.5*(1-((T*.5+x)%1))})}
    /* 약방 카운터와 약사 (왼쪽) + 저울 */
    B(5,1.1,1.2,0x6a4a2a,-4.6,.55,-3.2);B(5.2,.1,1.4,0x8a6a42,-4.6,1.15,-3.2,{ns:true});B(.1,.5,.1,0xc8a860,-5.4,1.45,-3.2,{ns:true});B(1,.05,.05,0xc8a860,-5.4,1.7,-3.2,{ns:true});B(.3,.04,.3,0xc8a860,-5.9,1.5,-3.2,{ns:true});B(.3,.04,.3,0xc8a860,-4.9,1.5,-3.2,{ns:true});
    k.npc(-4.6,-4.3,0,'idle',false,56,out(0xe8e0c8,0x4a3a2a,{jacket:0x5a3a22}));
    /* 환자용 둥근 의자 */
    chair(root,-1,-1,0x6a4a2a,0x6a4a2a);
    label(root,3,.6,'藥  房','#f4d890','#2a1a0e',0,4.1,zb+.26,44);
    k.lamp(0,4,-2,0xffd8a0,.9,14);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 📡 생중계 차량 ============ */
  W('live_van',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#10162a');g.addColorStop(1,'#3a4a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#0c1020';for(let i=0;i<12;i++){const bh=80+rnd(i)*120;c.fillRect(i*(w/12),h-bh,w/12-4,bh);c.fillStyle='#ffd878';for(let j=0;j<10;j++)if(rnd(i*7+j)>.55)c.fillRect(i*(w/12)+6+(j%3)*12,h-bh+8+Math.floor(j/3)*18,6,9);c.fillStyle='#0c1020'}};
    const k=OUT('live_van',0x2e323c,sky,{pos:[9.6,4.8,13.6],look:[0,1.8,-4.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.2},0x10162a);const {B,M,root}=k;
    /* 중계차 (뒤쪽, 오른쪽) */
    const vn=grp(root,3.6,0,-6.4);{const b=Bx(vn);b(6.4,2.8,2.6,0xf4f4f4,0,1.9,0,{ns:true});b(1.9,1.8,2.5,0xf4f4f4,3.9,1.4,0,{ns:true});b(1.4,.9,.04,0x2a3a4a,4.1,1.8,1.27,{ns:true});b(6.4,.5,.04,0xc82a2a,0,1.3,1.32,{ns:true});b(5,.9,.04,0x2a4a9a,-.4,2.6,1.32,{ns:true});for(const x of[-2,2.2,4.1])for(const z of[-1.2,1.2])b(1,1,.3,0x1a1a1a,x,.5,z,{ns:true})}
    cyl(vn,.9,.9,.12,0xe8e8f0,-1.6,3.4,0).rotation.x=.9;cyl(vn,.06,.06,1.4,0x8a8a92,-1.6,3,0);
    const lt=glow(.5,.5,.5,0xff3a3a,-3,3.5,0,vn);k.ticks.push(T=>{lt.visible=(T%1)<.55});
    label(vn,4.2,.7,'LIVE  ON  AIR','#ffffff','#c82a2a',-.4,2.6,1.4,34);
    /* 삼각대 카메라 + 조명 + 케이블 */
    const cam=grp(root,-2.6,0,-3);for(const a of[0,2.1,4.2])box(.05,1.5,.05,0x3a3a42,Math.cos(a)*.4,.7,Math.sin(a)*.4,cam,{ns:true}).rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2);box(.7,.5,.6,0x1a1a22,0,1.7,0,cam,{ns:true});glow(.3,.3,.2,0x4aa8ff,0,1.7,.4,cam);
    CYL(k,.04,.04,2.6,0x3a3a42,-5.6,1.3,-2.6);glow(1.2,1,.3,0xfff4e0,-5.6,2.8,-2.4,root);k.lamp(-5.6,3,-2,0xfff0d8,1,12);
    /* 기자와 PD */
    k.npc(-1.2,-3.6,0,'idle',false,31,out(0xc82a2a,0x2a2a32,{jacket:0x2a2a3a}));k.npc(2.2,-3.8,-PI*.1,'idle',true,38,out(0x4a4a52,0x2a2a32));
    B(.4,.3,.3,0x2a2a32,-.8,.15,-4.6);
    for(const x of[-9,9]){CYL(k,.08,.1,6,0x3a3a42,x,3,-2);glow(.8,.3,.8,0xffe8b0,x,6.1,-2,root);k.lamp(x,5.8,-2,0xffe0a0,.8,12)}
    k.o.snapSit=0;run(k,0x10162a);
  });
})();
