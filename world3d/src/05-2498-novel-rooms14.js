/* ===== 🌟 새 바탕 장면 5곳 (12차) — 시상식·강의·한방·간호사실·법정 자리에 변화 =====
 * award_afterparty 시상식 애프터파티 루프탑 · tiered_lecture_hall 계단식 대강의실 · herbal_pavilion 약초 정자 · nurse_station_night 야간 간호사실 · dusk_courtroom 해질녘 빈 법정
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room14 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🥂 시상식 애프터파티 루프탑 ============ */
  W('award_afterparty',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14083a');g.addColorStop(1,'#6a3a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#1a1038';for(let i=0;i<14;i++){const bh=60+rnd(i)*130;c.fillRect(i*(w/14),h-bh,w/14-3,bh);c.fillStyle='#ffd878';for(let j=0;j<12;j++)if(rnd(i*9+j)>.55)c.fillRect(i*(w/14)+6+(j%3)*10,h-bh+8+Math.floor(j/3)*16,5,8);c.fillStyle='#1a1038'}};
    const k=OUT('award_afterparty',0x3a2a4a,sky,{pos:[9.4,5,13.8],look:[0,2,-4.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.2},0x14083a);const {B,M,root}=k;
    /* 난간 */
    for(let i=0;i<12;i++)B(.1,1,.1,0xc8a860,-10+i*1.8,.5,-10.8,{ns:true});B(21,.1,.1,0xc8a860,0,1,-10.8,{ns:true});
    /* 트로피 진열대 + 스포트라이트 + 금빛 풍선 */
    B(2.4,1.2,1.2,0x2a1a3a,-5,.6,-8.4);for(let i=0;i<3;i++){const t=grp(root,-5.8+i*.8,1.2,-8.4);cyl(t,.2,.12,.3,0xf4c82a,0,.15,0);cyl(t,.05,.05,.4,0xf4c82a,0,.5,0);M(new THREE.SphereGeometry(.2,8,6),0xf4c82a,-5.8+i*.8,2,-8.4)}
    for(let i=0;i<8;i++){const b=grp(root,-9+i*2.6,4+rnd(i)*1,-9.8);M(new THREE.SphereGeometry(.45,10,8),[0xf4c82a,0xe8e8f0,0xc8a860][i%3],-9+i*2.6,4+rnd(i)*1,-9.8);box(.02,2,.02,0xcccccc,-9+i*2.6,3,-9.8,root,{ns:true})}
    /* 바 카운터 (오른쪽) + 샴페인 탑 */
    B(5,1.1,1.1,0x2a1a3a,8,.55,-6);B(5.2,.1,1.3,0xc8a860,8,1.15,-6,{ns:true});for(let i=0;i<10;i++)CYL(k,.12,.1,.3,0xe8d890,6.2+i*.4,1.35,-6);
    k.npc(8,-7.2,0,'idle',true,30,out(0xf4f4f4,0x2a2a32,{jacket:0x2a2a32,tie:0x2a2a32}));
    /* 하객 + 붉은 카펫 줄 */
    
    k.npc(-3.6,-3,PI*.15,'idle',false,29,out(0xe8d0f0,0x2a2a3a,{skirt:true}));k.npc(-1.8,-4.6,-PI*.1,'idle',true,44,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0xc82a2a}));k.npc(3.6,-3.8,-PI*.2,'idle',false,36,out(0xf4c82a,0x2a2a3a,{skirt:true}));
    /* 반짝 조명 */
    for(let i=0;i<9;i++){const b=glow(.2,.2,.2,[0xffd04a,0xff6a8a,0x9ad0ff][i%3],-10+i*2.5,4.6,-10.6,root);b.userData.fx=1}
    k.lamp(0,4,-4,0xffd8f0,1,16);
    k.o.snapSit=0;run(k,0x14083a);
  });

  /* ============ 🎓 계단식 대강의실 ============ */
  W('tiered_lecture_hall',()=>{
    const k=IN('tiered_lecture_hall',28,16,8.4,0x6a5a48,0x4a4a54,0x2a2a32,'wood',{pos:[14,8,16.4],look:[0,2.4,-4.6]},{hemi:.9,sun:.3},0x14141c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒤로 갈수록 높아지는 객석 계단 (좌우 날개) */
    for(const sx of[-1,1])for(let r=0;r<5;r++){B(6,.4+r*.4,1.3,0x5a4a3a,sx*9.4,.2+r*.2,-1.4-r*1.4);B(5.6,.08,.6,0x8a7a62,sx*9.4,.45+r*.4,-1.2-r*1.4,{ns:true})}
    /* 가운데 교단 + 대형 칠판·스크린 */
    B(10,.4,3,0x7a5a3a,0,.2,-4.8);B(8,3.4,.2,0x1a3a2a,0,3.2,zb+.2);B(8.4,.2,.3,0x8a6a42,0,1.4,zb+.3,{ns:true});canvasPlane(7.4,3,740,300,(c,w,h)=>{c.fillStyle='#1a3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#f0f0e0';c.lineWidth=3;c.font="bold 34px 'Malgun Gothic'";c.fillStyle='#f0f0e0';c.fillText('제 3 강  기본 원칙',30,50);for(let i=0;i<5;i++){c.beginPath();c.moveTo(30,90+i*40);c.lineTo(80+rnd(i)*500,90+i*40);c.stroke()}},root,0,3.2,zb+.32);
    B(2.4,1.1,1,0x4a3018,-2.6,.95,-4.4);B(.5,.04,.4,0xf4f0e0,-2.8,1.52,-4.4,{ns:true});
    k.npc(0,-4.2,0,'idle',true,46,out(0x4a5a6a,0x2a2a32,{jacket:0x4a5a6a,tie:0x7a1f2b}));
    /* 객석 학생들 (바닥 계단 위) */
    const st=[[-10.6,.8,-2.8,-PI*.3],[-8.8,.8,-2.8,-PI*.3],[-10,1.2,-4.2,-PI*.3],[10.6,.8,-2.8,PI*.3],[8.8,1.2,-4.2,PI*.3]];
    for(const [x,y,z,ry] of st)k.npc(x,z,ry,'idle',rnd(x)>.5,20+Math.floor(rnd(z)*6),out(0x8a9ab8,0x2a2a3a),y);
    /* 천장 조명 줄 */
    for(let i=0;i<4;i++)glow(.2,.1,12,0xfff4e0,-9+i*6,7.8,-2,root);k.lamp(0,7,-2,0xfff0d8,1,26);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌿 약초 정자 ============ */
  W('herbal_pavilion',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9ac8e8');g.addColorStop(1,'#f4f0d8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#8aa88a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.6);c.quadraticCurveTo(w*.25,h*.4,w*.5,h*.65);c.quadraticCurveTo(w*.75,h*.35,w,h*.6);c.lineTo(w,h);c.fill();c.fillStyle='#6a8a6a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.8);c.quadraticCurveTo(w*.4,h*.62,w,h*.82);c.lineTo(w,h);c.fill()};
    const k=OUT('herbal_pavilion',0x7aa860,sky,{pos:[9.4,4.8,13.4],look:[0,1.8,-4.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.7},0xbfe0f0);const {B,M,root}=k;
    /* 정자(한옥 지붕) */
    const pv=grp(root,0,0,-6);for(const [x,z] of[[-3,-2],[3,-2],[-3,2],[3,2]])cyl(pv,.22,.26,3.6,0x8a3a22,x,1.8,z);
    box(7.6,.3,5.6,0x6a3a22,0,3.7,0,pv);box(8.6,.4,6.6,0x2a2a32,0,4.1,0,pv);box(6,.5,4.6,0x2a2a32,0,4.5,0,pv);box(3.4,.4,2.6,0x2a2a32,0,4.9,0,pv);box(7,.3,5,0xb8905a,0,.15,0,pv);
    box(7.2,.2,.3,0xc8a860,0,3.2,2.1,pv,{ns:true});
    /* 마루 위 약상 + 뜸 + 환자 */
    B(2.4,.12,1.1,0x6a4a2a,-1,1,-6.4);for(const dx of[-1,1])B(.1,.7,1,0x4a3018,-1+dx,.65,-6.4,{ns:true});for(let i=0;i<5;i++)CYL(k,.1,.08,.14,[0xc8a860,0x6a8a3a,0x8a3a2a,0xe8e0c8,0x4a6a3a][i],-1.9+i*.45,1.13,-6.4);
    k.npc(2.2,-6.6,-PI*.3,'sit',false,63,out(0xe8e0c8,0x4a3a2a));B(1,.1,1,0xb82a22,2.2,.36,-6.6);
    k.npc(-1,-5.2,PI,'idle',true,52,out(0xf4f0e0,0x4a3a2a,{jacket:0xf4f0e0}),.3);
    /* 약초밭 이랑 + 건조대 */
    for(let i=0;i<6;i++){B(5,.35,.6,0x6a4a2a,-8,.17,-1.4-i*1.3,{ns:true});for(let j=0;j<6;j++)M(new THREE.SphereGeometry(.22,6,5),[0x4a8a3a,0x6aa83a,0x8aa83a][(i+j)%3],-9.8+j*.7,.5,-1.4-i*1.3)}
    for(const x of[6,8.4]){B(.1,2.4,.1,0x6a4a2a,x,1.2,-1.4,{ns:true});B(.1,2.4,.1,0x6a4a2a,x,1.2,-3,{ns:true})}B(2.6,.1,.1,0x6a4a2a,7.2,2.3,-1.4,{ns:true});B(2.6,.1,.1,0x6a4a2a,7.2,2.3,-3,{ns:true});for(let i=0;i<6;i++)box(.3,.5,.3,[0x8a6a3a,0x6a8a3a][i%2],6.3+i*.4,1.9,-1.4,root,{ns:true});
    /* 나무 */
    for(const [x,z] of[[-11,-8],[11,-8],[-12,-3],[12,-4]]){cyl(root,.25,.32,2.4,0x6a4a2a,x,1.2,z);M(new THREE.SphereGeometry(1.8,8,6),0x4a8a4a,x,3.2,z)}
    k.o.snapSit=1;run(k,0xbfe0f0);
  });

  /* ============ 🏥 야간 간호사실 ============ */
  W('nurse_station_night',()=>{
    const k=IN('nurse_station_night',22,11,4.2,0xd8dcd8,0xcad4d0,0x6a9a9a,'concrete',{pos:[11,5,12.6],look:[0,1.6,-2.4]},{hemi:.55,sun:.1},0x0c1214,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 약 카트·서랍·병실 호출 표시판 */
    B(10,3,.5,0xe8ece8,-4,1.5,zb+.4);for(let r=0;r<4;r++)for(let c=0;c<12;c++)B(.7,.5,.06,[0xc8d4d0,0xb8c8c4][(r+c)%2],-8.4+c*.8,.4+r*.7,zb+.72,{ns:true});
    B(3.4,1.6,.1,0x0a0c10,5.6,2.6,zb+.1);const cb=canvasPlane(3.2,1.4,320,140,(c,w,h)=>{c.fillStyle='#04141a';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=i===3?'#ff4a3a':'#2aff8a';c.fillRect(14+(i%4)*76,16+Math.floor(i/4)*62,60,44);c.fillStyle='#04141a';c.font='bold 26px monospace';c.fillText(String(301+i),24+(i%4)*76,46+Math.floor(i/4)*62)}},root,5.6,2.6,zb+.2);
    /* ㄷ자 간호사 데스크 + 모니터 + 램프 */
    B(8,1.1,1.1,0xe8ece8,0,.55,-4.4);B(1.1,1.1,3.4,0xe8ece8,-4.4,.55,-2.7);B(1.1,1.1,3.4,0xe8ece8,4.4,.55,-2.7);B(8.2,.08,1.3,0x9ac8c8,0,1.14,-4.4,{ns:true});B(1.3,.08,3.6,0x9ac8c8,-4.4,1.14,-2.7,{ns:true});B(1.3,.08,3.6,0x9ac8c8,4.4,1.14,-2.7,{ns:true});
    for(const x of[-2,0,2]){B(.8,.5,.08,0x14161a,x,1.5,-4.7);glow(.7,.4,.04,0x6ae8c8,x,1.5,-4.64,root)}
    B(.4,.04,.3,0xf4f0e0,-4.4,1.2,-2.6,{ns:true});CYL(k,.04,.04,.4,0x3a3a3a,4.4,1.35,-2);glow(.5,.12,.4,0xfff0c0,4.4,1.6,-2,root);k.lamp(4.4,1.8,-2,0xffe8b8,.7,8);
    /* 간호사 둘(안쪽, 데스크 뒤쪽이 아닌 열린 안쪽 공간) */
    chair(root,-1,-3,0x4a6a6a,0x4a6a6a);k.npc(-1,-3,PI,'typing',false,29,out(0x6aa8a8,0x2a3a3a));k.npc(2.2,-2.2,-PI*.4,'idle',true,33,out(0x6aa8a8,0x2a3a3a));
    /* 복도 쪽 링거 폴과 휠체어 */
    CYL(k,.03,.03,2,0x8a8e92,-8.6,1,-1);B(.3,.4,.1,0xc8e8f4,-8.6,2,-1,{ns:true});B(.9,.1,.9,0x4a4a52,-7.4,.5,.4);B(.1,.8,.9,0x4a4a52,-7.8,.9,.4,{ns:true});B(.1,.5,.9,0x4a4a52,-6.9,.75,.4,{ns:true});
    /* 야간 형광등 일부만 */
    for(let i=0;i<4;i++){const l=glow(2.4,.1,.4,i===1?0x2a3a3a:0xeaffee,-6+i*4,4,-2,root)}k.lamp(0,3.6,-2,0xdaf4ec,.5,12);
    label(root,3,.5,'NURSE  STATION','#ffffff','#2a6a6a',-4,3.6,zb+.2,32);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ⚖️ 해질녘 빈 법정 ============ */
  W('dusk_courtroom',()=>{
    const k=IN('dusk_courtroom',24,15,6.6,0x5a3a26,0x6a4a34,0x2a1a10,'wood',{pos:[12,6.4,14.4],look:[0,2,-3.8]},{hemi:.55,sun:.25},0x140a06,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 판사석 단상 + 법원 문장 */
    B(9,.8,2,0x3a2216,0,.4,zb+1.4);B(7,1.4,.3,0x3a2216,0,1.5,zb+.9);B(5,.12,1,0x4a2e1c,0,1.2,zb+1.6,{ns:true});B(2.4,.1,.5,0x6a4a2a,0,1.3,zb+1.2,{ns:true});
    cyl(root,.9,.9,.1,0xc8a860,0,4.4,zb+.3).rotation.x=PI/2;label(root,1,1,'⚖','#2a1a10','#c8a860',0,4.4,zb+.38,70);
    /* 높은 서쪽 창 + 길게 드리운 석양빛 */
    for(const z of[-5.2,-1.6]){B(.12,3.6,2.2,0xffa860,-11.6,3.6,z,{ns:true});B(.14,3.8,.14,0x2a1a10,-11.55,3.6,z-1.1,{ns:true});B(.14,3.8,.14,0x2a1a10,-11.55,3.6,z+1.1,{ns:true});const r=mesh(root,new THREE.BoxGeometry(9,.3,2),0xffb070,-6,1,z);r.material=new THREE.MeshBasicMaterial({color:0xffb070,transparent:true,opacity:.14,depthWrite:false});r.rotation.z=.2;r.rotation.y=0;r.userData.fx=1}
    k.lamp(-9,3.6,-3,0xff9a50,1.3,16);
    /* 변호인석·검사석 (좌우 앞쪽 책상) */
    for(const sx of[-1,1]){B(4,.12,1.4,0x4a2e1c,sx*5,.95,-3);for(const dx of[-1.8,1.8])B(.12,.9,1.3,0x2a1810,sx*5+dx,.45,-3,{ns:true});for(let i=0;i<3;i++)B(.45,.04,.35,0xf4f0e0,sx*5-1+i,1.03,-3,{ns:true});chair(root,sx*5-1,-1.8,0x2a1810,0x2a1810);chair(root,sx*5+1,-1.8,0x2a1810,0x2a1810)}
    /* 방청석 의자줄 (뒤쪽은 비워 둠) + 난간 */
    /* 정리하는 서기관 한 명 */
    k.npc(2.8,-3.9,-PI*.6,'idle',false,41,out(0x2a2a32,0x2a2a32,{jacket:0x2a2a32}));
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
