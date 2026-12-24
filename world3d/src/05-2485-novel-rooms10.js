/* ===== 🌟 새 바탕 장면 10곳 중 뒤 5곳 (9차) — 미용실·정보기관·탐사선·천막·소방서 자리에 변화 =====
 * barber_vintage 옛날 이발소 · safehouse_cipher 암호 안가 · expedition_hold 탐사선 선내 실험실 · trapeze_loft 공중그네 연습장 · firehouse_pole 소방서 차고와 미끄럼 봉
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room10 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ ✂️ 옛날 이발소 ============ */
  W('barber_vintage',()=>{
    const k=IN('barber_vintage',18,11,4.6,0xe8e0d0,0x3a6a5a,0xc8a860,'wood',{pos:[9.4,5.2,12.6],look:[0,1.6,-2.6]},{hemi:1,sun:.4},0x2a3a34,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 큰 거울 둘 + 선반 */
    for(const x of[-4,4]){B(5,2.8,.12,0xc8a860,x,2.6,zb+.1);const m=glow(4.6,2.4,.04,0xb8d8e8,x,2.6,zb+.18,root);m.material.transparent=true;m.material.opacity=.8;B(5,.5,.5,0x6a4a2a,x,.9,zb+.3);for(let i=0;i<7;i++)B(.2,.45,.2,[0x3a8a6a,0xc8a04a,0x6a4a8a,0x4a7ab8][i%4],x-2+i*.65,1.35,zb+.32,{ns:true})}
    /* 이발 의자 둘 + 손님 + 이발사 */
    for(const x of[-4,4]){chair(root,x,-3.2,0xa82a2a,0xa82a2a);B(.9,.1,.6,0xc8ccd4,x,.15,-2.2,{ns:true});B(.1,.5,.1,0xc8ccd4,x,.4,-2.2,{ns:true});}
    k.npc(-4,-3.2,PI,'sit',true,52,out(0x8a7a6a,0x2a2a32));k.npc(-2.9,-3.2,-PI/2,'idle',true,38,out(0xf4f4f4,0x2a2a32,{jacket:0xf4f4f4}));
    k.npc(4,-3.2,PI,'sit',false,27,out(0x4a8ad8,0x2a2a32));
    /* 회전 간판 */
    const ps=grp(root,-8,0,-1.2);cyl(ps,.34,.34,2,0xf4f4f4,0,1.2,0);const st=[];for(let i=0;i<5;i++){st.push(cyl(ps,.36,.36,.14,i%2?0xc82a2a:0x2a5ac8,0,.4+i*.4,0))}cyl(ps,.4,.4,.2,0xc8a860,0,2.3,0);k.ticks.push(T=>st.forEach((r,i)=>{r.position.y=.4+((i*.4+T*.3)%2)}));
    /* 대기 벤치와 신문 걸이 */
    B(2.6,.5,.8,0x6a3a2a,7.2,.35,.2);B(2.6,.8,.14,0x6a3a2a,7.2,.9,-.2,{ns:true});B(.1,1.8,.8,0x6a4a2a,8.6,.9,-3);for(let i=0;i<3;i++)B(.5,.04,.4,[0xe8e0c8,0xd8c8a8][i%2],8.5,1+i*.3,-3,{ns:true});
    label(root,3,.6,'BARBER  SHOP','#f4e8c0','#2a2a22',0,4,zb+.2,38);
    k.lamp(0,4,-2,0xffe0b0,.9,14);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🕶️ 암호 안가 ============ */
  W('safehouse_cipher',()=>{
    const k=IN('safehouse_cipher',16,11,4.2,0x4a3a2e,0x5a4a3c,0x2a2018,'wood',{pos:[8.6,5,12.4],look:[0,1.6,-2.6]},{hemi:.65,sun:.12},0x0c0a0a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 블라인드 창과 빛줄기 */
    B(4.4,2.6,.1,0x2a2018,3.4,2.6,zb+.1);for(let i=0;i<10;i++)B(4,.14,.06,0x1a1410,3.4,1.6+i*.2,zb+.2,{ns:true});for(let i=0;i<6;i++)glow(4,.08,.05,0x8ab0e8,3.4,1.72+i*.36,zb+.18,root).material.transparent=true;
    /* 코르크 지도와 붉은 핀 */
    B(4,2.4,.1,0x9a7a4a,-4.4,2.6,zb+.1);canvasPlane(3.6,2,360,200,(c,w,h)=>{c.fillStyle='#b8c8d8';c.fillRect(0,0,w,h);c.fillStyle='#8aa88a';for(let i=0;i<9;i++)c.fillRect(rnd(i)*w*.8,rnd(i+4)*h*.7,40+rnd(i+9)*80,30+rnd(i+13)*50);c.fillStyle='#d02a2a';for(let i=0;i<7;i++){c.beginPath();c.arc(30+rnd(i+20)*300,20+rnd(i+30)*160,6,0,7);c.fill()}c.strokeStyle='#d02a2a';c.lineWidth=2;c.beginPath();c.moveTo(60,60);c.lineTo(180,120);c.lineTo(280,40);c.stroke()},root,-4.4,2.6,zb+.2);
    /* 에니그마식 암호기 책상 (왼쪽) */
    B(3.4,.12,1.5,0x4a3220,-4,.95,-3.4);B(.12,.9,1.4,0x3a2414,-5.6,.45,-3.4,{ns:true});B(.12,.9,1.4,0x3a2414,-2.4,.45,-3.4,{ns:true});
    B(1.1,.4,.8,0x2a2a2e,-4.4,1.2,-3.5);for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(.1,.04,.1,0xe8e0c8,-4.8+i*.25,1.42,-3.3-j*.2+.2,{ns:true});for(let i=0;i<3;i++)CYL(k,.16,.16,.08,0xc8a860,-4.7+i*.3,1.5,-3.8);
    B(.6,.4,.6,0x3a3a3e,-3.2,1.2,-3.3);B(.5,.04,.4,0xf4f0e0,-3.2,1.42,-3.3,{ns:true});
    chair(root,-4,-2.3,0x4a2a1a,0x4a2a1a);k.npc(-4,-2.3,PI,'typing',true,36,out(0x5a5a62,0x2a2a32,{jacket:0x3a3a42}));
    /* 오른쪽: 라디오·옷장·전화 */
    B(1.2,2.8,.9,0x3a2a1e,6.4,1.4,-4.6);B(.8,.5,.4,0x6a4a2a,6,1.2,-1.6);glow(.4,.25,.04,0x8aff8a,6,1.3,-1.38,root);B(.3,.3,.3,0x1a1a1a,6.5,1.1,-1.6);
    /* 매달린 전구 */
    const bg=grp(root,0,3.6,-2.4);box(.02,1,.02,0x2a2a2a,0,.5,0,bg,{ns:true});const b=glow(.3,.36,.3,0xffe0a0,0,0,0,bg);k.ticks.push(T=>{bg.rotation.z=Math.sin(T*1.1)*.06;b.visible=Math.sin(T*14)>-.95});k.lamp(0,3.4,-2.4,0xffd890,1,12);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌊 탐사선 선내 실험실 ============ */
  W('expedition_hold',()=>{
    const k=IN('expedition_hold',22,12,5.2,0x6a727a,0x4a5662,0x2a343e,'concrete',{pos:[11.2,5.8,13.6],look:[0,1.8,-3]},{hemi:.85,sun:.2},0x0e1a24,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 둥근 창(바다) */
    const pw=[];for(let i=0;i<4;i++){const x=-7.5+i*5;CYL(k,.9,.9,.2,0x8a6a3a,x,3.2,zb+.2).rotation.x=PI/2;const s=glow(1.5,1.5,.04,0x2a78b8,x,3.2,zb+.32,root);pw.push(s)}k.ticks.push(T=>pw.forEach((m,i)=>{m.material.color.setHex(Math.sin(T*1.5+i)>0?0x2a78b8:0x3a88c8)}));
    /* 수조 선반 (뒷벽) + 물고기 */
    for(let i=0;i<3;i++){const x=-6+i*6;B(3,.9,1.1,0x3a4650,x,.45,zb+.7);const g=glow(2.8,1.6,.9,0x6ac0e0,x,1.7,zb+.7,root);g.material.transparent=true;g.material.opacity=.35;B(3,.08,1.1,0x3a4650,x,2.55,zb+.7);const f=glow(.3,.14,.1,[0xff8a2a,0xffe04a,0xff5a8a][i],x,1.7,zb+.7,root);k.ticks.push(T=>{f.position.x=x+Math.sin(T*.8+i)*1;f.position.y=1.7+Math.sin(T*1.6+i)*.3})}
    /* 오른쪽 현미경 작업대 + 연구원 */
    B(4,.12,1.4,0xa8b0b8,6.6,.95,-3.3);B(.12,.9,1.3,0x6a727a,4.8,.45,-3.3,{ns:true});B(.12,.9,1.3,0x6a727a,8.4,.45,-3.3,{ns:true});B(.4,.7,.4,0x2a2a32,6.6,1.4,-3.4);B(.2,.2,.5,0x4a4a52,6.6,1.8,-3.2,{ns:true});
    for(let i=0;i<4;i++)CYL(k,.12,.12,.3,[0x3a9ad8,0xe8a02a,0x6ad88a,0xd85a8a][i],7.6+i*.1,1.2,-2.9+i*.1);
    k.npc(6.6,-1.8,PI,'idle',false,32,out(0xf4f4f4,0x2a3a4a,{jacket:0xf4f4f4}));
    /* 왼쪽 해도 테이블과 스탠드 */
    B(3.6,.12,2,0xc8b890,-5,.95,-3);B(.14,.9,1.9,0x5a4a32,-6.6,.45,-3,{ns:true});B(.14,.9,1.9,0x5a4a32,-3.4,.45,-3,{ns:true});canvasPlane(3.2,1.7,320,170,(c,w,h)=>{c.fillStyle='#d8e4e8';c.fillRect(0,0,w,h);c.strokeStyle='#4a7a9a';c.lineWidth=2;for(let i=0;i<8;i++){c.beginPath();c.arc(160,85,20+i*18,0,7);c.stroke()}c.fillStyle='#c83a3a';c.fillRect(150,75,20,20)},root,-5,1.02,-3).rotation.x=-PI/2;
    CYL(k,.04,.04,.6,0x3a3a3a,-3.6,1.3,-3.6);glow(.4,.14,.4,0xffe0a0,-3.6,1.65,-3.6,root);k.lamp(-3.6,1.8,-3.6,0xffe0a8,.7,8);
    /* 밧줄 뭉치·상자 */
    B(1.2,1.1,1.2,0x9a7a4a,-9.6,.55,-1.6);B(1,.9,1,0x8a6a3a,-9.4,1.5,-1.6);mesh(root,new THREE.TorusGeometry(.5,.16,6,14),0xc8a860,9.4,.2,.8,PI/2,0,0);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🎪 공중그네 연습장 ============ */
  W('trapeze_loft',()=>{
    const k=IN('trapeze_loft',24,14,9.6,0x8a5a3a,0xb8383a,0xe8d8a8,'wood',{pos:[12,7,15.6],look:[0,3,-3.6]},{hemi:.95,sun:.3},0x2a1418,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 줄무늬 천막벽 */
    for(let i=0;i<14;i++)B(1.7,7.6,.1,i%2?0xf4ecd8:0xc83a3a,-11.9+i*1.84,3.8,zb+.1,{ns:true});
    /* 천장 리깅과 공중그네 두 개 */
    B(20,.3,.3,0x3a3a42,0,8.4,-3,{ns:true});B(.3,.3,10,0x3a3a42,-8,8.4,-3,{ns:true});B(.3,.3,10,0x3a3a42,8,8.4,-3,{ns:true});
    const sw=[];for(const [x,ph] of[[-2.6,0],[2.6,2]]){const g=grp(root,x,8.2,-3.4);box(.04,4.6,.04,0xd8d0b8,-.7,-2.3,0,g,{ns:true});box(.04,4.6,.04,0xd8d0b8,.7,-2.3,0,g,{ns:true});box(1.8,.1,.1,0x8a6a3a,0,-4.6,0,g,{ns:true});sw.push([g,ph])}k.ticks.push(T=>sw.forEach(([g,ph])=>{g.rotation.x=Math.sin(T*1.2+ph)*.5}));
    /* 안전망 (격자 줄) */
    for(let i=0;i<13;i++)B(.04,.04,9,0x6a5a4a,-8+i*1.33,3,-3,{ns:true});for(let i=0;i<8;i++)B(18,.04,.04,0x6a5a4a,0,3,-7+i*1.3,{ns:true});
    /* 매트와 분필 통 */
    B(5,.3,3,0x3a5aa8,-8,.15,-5.4);B(5,.3,3,0x3a5aa8,8,.15,-5.4);B(.6,.5,.6,0xf4f4f4,-4.4,.25,-1);
    /* 연습생과 코치 */
    k.npc(-6.4,-1.6,PI*.8,'idle',false,22,out(0xe83a8a,0x2a2a3a));k.npc(6.8,-1.8,-PI*.8,'idle',true,46,out(0x2a2a32,0x2a2a32,{jacket:0xc83a3a}));
    /* 조명 */
    const sp=[];for(const x of[-6,0,6]){sp.push(glow(.8,.2,.8,[0xffe8c0,0xff9ac0,0x9ad0ff][sp.length],x,9,-1,root))}k.lamp(0,8,-2,0xffe8c8,1.1,22);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🚒 소방서 차고와 미끄럼 봉 ============ */
  W('firehouse_pole',()=>{
    const k=IN('firehouse_pole',24,13,6.4,0x8a8e96,0xc8c2b4,0xa82a2a,'concrete',{pos:[12,6.2,14.6],look:[0,2,-3.4]},{hemi:1,sun:.35},0x2a2e38,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 셔터 문 */
    for(const x of[-6,6]){B(7,4.6,.14,0xe8e4dc,x,2.4,zb+.1);for(let i=0;i<9;i++)B(7,.04,.04,0xa8a49c,x,.6+i*.5,zb+.2,{ns:true})}
    /* 소방차 (오른쪽 뒤) */
    const tr=grp(root,6,0,-4.6);{const b=Bx(tr);b(7,2.2,2.6,0xc82a2a,0,1.7,0,{ns:true});b(7.1,.3,2.7,0xf4f4f4,0,1,0,{ns:true});b(2,1.8,2.5,0xc82a2a,-3.4,2.8,0,{ns:true});b(1.8,.9,.04,0x9ad0e8,-3.4,3,1.28,{ns:true});b(5.4,.2,.5,0xc8ccd4,.6,3.1,0,{ns:true});b(5.4,.2,.5,0xc8ccd4,.6,3.5,.6,{ns:true});b(.1,.8,.5,0xc8ccd4,0,3.3,.3,{ns:true});for(const x of[-2.4,2.2])for(const z of[-1.3,1.3])b(1.1,1.1,.4,0x1a1a1a,x,.55,z,{ns:true})}
    const al=glow(.5,.3,.7,0xff2a2a,-3.4,4,0,tr);k.ticks.push(T=>{al.visible=Math.sin(T*8)>0});
    /* 왼쪽: 2층 난간과 황동 미끄럼 봉 */
    B(5,.3,4,0x6a6e76,-8.6,3.8,-4);B(.1,1,4,0x8a8e96,-6.1,4.5,-4,{ns:true});for(let i=0;i<5;i++)B(.06,1,.06,0x8a8e96,-6.1,4.5,-6+i,{ns:true});
    CYL(k,.07,.07,3.8,0xd8b04a,-6.4,1.9,-3.4);
    /* 장비 사물함과 방화복·장화 */
    for(let i=0;i<4;i++){B(1.1,2.6,.8,0x4a4e56,-3.4+i*1.2,1.3,zb+1);B(.9,1.6,.1,0xe8a02a,-3.4+i*1.2,1.7,zb+1.5,{ns:true})}
    for(let i=0;i<6;i++){B(.34,.4,.5,0x1a1a1a,-9+i*.6,.2,-1.2,{ns:true})}
    /* 호스 뭉치와 소화기 */
    mesh(root,new THREE.TorusGeometry(.8,.22,6,16),0xe8d8a8,.2,.25,-3.8,PI/2,0,0);B(.3,.8,.3,0xc82a2a,-4.6,.4,-4.8);
    /* 소방관 */
    k.npc(2.2,-.6,PI*.8,'idle',true,36,out(0x2a2a32,0xe8a02a,{jacket:0xe8a02a,cap:0xe8a02a}));k.npc(-2.4,-2.4,PI*.4,'idle',false,29,out(0x3a3a42,0x2a2a32));
    label(root,4,.7,'FIRE  STATION  7','#ffffff','#a82a2a',0,5.3,zb+.26,40);
    k.lamp(0,5.4,-2,0xfff0d8,1,20);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
