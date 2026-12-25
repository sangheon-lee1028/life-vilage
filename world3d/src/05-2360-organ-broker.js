/* ===== 🌑 장기매매 브로커(음지 직업) 장면 14개 — 허구의 범죄 이야기 =====
 * 1: orb_errand_office, orb_night_delivery      2: orb_station_recruit      3: orb_debt_office, orb_cold_dock
 * 1-2: orb_old_van, orb_soup_lesson             2-3: orb_fake_clinic
 * 3-4: orb_cellar                               4: orb_dirty_or
 * 4-5: orb_night_port, orb_vip_auction          5: orb_throne_hall, orb_endless_floor
 * 표현은 블록 모양 얼룩까지만: 몸속·장기는 그리지 않고, 잡힌 사람은 모두 어른이다.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI, JOBN='장기매매 브로커';
  const {CAS,DARKC,SURG,RAG,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,beg,splat,cooler,bulb,cage,money,lam,put,wheel,lightbox,plate,van,reefer,moto,streetlamp,pole,vending,bins,acunit,pipe,cone,pallet,drum,clock,calendar,files,cooler2,rack,fan,exting,board,sofa,lowtable,exambed,medcab,xray,sink,scale,wheelchair,curtain}=window.VILKIT;
  /* 부하·동료: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('broker scene '+name,e)}};

  /* ============ 1: 심부름센터 사무실 (평범) ============ */
  W('orb_errand_office',()=>{
    const k=IN('orb_errand_office',14,11,5,0xb89a72,0xe8ddc4,0x8a6a4a,'wood',{pos:[4.6,4.6,9.6],look:[-.2,1.3,-1.4]},{hemi:1,sun:.45},0xe8ddc4,{x:.6,y:0,z:1,yaw:-.3});const{B,M,zb}=k;
    k.sign('번개 심부름센터 · 무엇이든 해 드립니다',0,4.35,zb+.2,7.4,.7,'#fff','#2a6a4a');
    k.win(-4.6,2.7,zb+.2,2.4,1.5,0xbfd8ec);for(let i=0;i<7;i++)B(2.4,.06,.04,0xd8d4c8,-4.6,2.05+i*.22,zb+.33,{ns:true});
    for(const x of[-2.8,2.4]){B(2.6,.1,1.2,0x9a7a52,x,.95,-1.4);for(const s of[-1,1])B(.1,.9,1.1,0x6a4a2a,x+s*1.2,.45,-1.4);B(.8,.8,1,0x7a5a3a,x+.75,.45,-1.4);for(let j=0;j<3;j++)B(.3,.04,.03,0xd8b84a,x+.75,.2+j*.26,-.89,{ns:true});
      k.mon(x-.1,1.45,-1.7,0x6ad0ff);B(.1,.2,.1,0x22252a,x-.1,1.1,-1.72,{ns:true});B(.66,.04,.22,0x3a3d44,x-.1,1.02,-1.2,{ns:true});B(.16,.05,.22,0x22252a,x+.4,1.02,-1.15,{ns:true});
      B(.36,.14,.28,0xc82a2a,x-.95,1.07,-1.2);B(.36,.07,.1,0x8a1a1a,x-.95,1.18,-1.2,{ns:true});CYL(k,.13,.1,.2,0xf4f4f0,x+.95,1.1,-1.15);for(let i=0;i<4;i++)B(.42,.02,.56,0xf8f8f4,x-.55,1.01+i*.022,-1.5,{ns:true});{const g=grp(k.root,x,0,-2.45);g.rotation.y=PI;chair(g,0,0,0x3a4a5a,0x3a4a5a)}}
    board(k,4.4,2.6,zb+.18,2.2,1.6,'이번 주 일감',['월 · 택배 대리수령','화 · 줄 서 주기','수 · 이삿짐 2건','목 · 상자 배달 (?)']);
    files(k,.1,zb+.55,3);clock(k,1.4,3.3,zb+.18,9,40);calendar(k,-1.9,2.7,zb+.18,'3월');cooler2(k,5.9,zb+.6);rack(k,-6.2,zb+.7);
    sofa(k,-4.6,2,0x6a4a5a);lowtable(k,-4.6,.9);exting(k,6.5,3.6);fan(k,3.9,1.6);
    pallet(k,5.6,-1.6,4);pallet(k,5.6,-.2,2);k.shelf(-6.5,-2.2,2,2.2,3,PI/2);bins(k,3.4,3.9);
    for(let i=0;i<3;i++)B(.5,.36,.5,0xc8a878,2+i*.1,.18+i*.36,2.9-i*.04);
    k.npc(-2.8,-2.45,0,'study',true,44,J(CAS(0x6a8a6a)));k.npc(-5.18,2,PI,'sit',false,29,J(CAS(0xa86a5a)));
    k.plant(6.3,2.4,1);k.lamp(0,4.2,0,0xfff0d8,.7,12);GFIN(k);
  });

  /* ============ 1: 밤 배달 — 편의점 뒷골목에서 냉장 상자 ============ */
  W('orb_night_delivery',()=>{
    const k=OUT('orb_night_delivery',0x46464e,NIGHT,{pos:[5.4,3.9,9.4],look:[-.4,1.5,-1.8]},{x:-1.1,y:0,z:1.2,yaw:.5},{hemi:1,sun:.35},0x0a1020);const{B,M}=k;
    /* 편의점: 유리문 · 진열대 · 차양 */
    B(9,4.6,3,0x6a7a8a,-4,2.3,-6);B(6.4,2.7,.1,0x22303c,-4.6,1.55,-4.46,{ns:true});glow(6,2.4,.04,0xfff2c4,-4.6,1.5,-4.42,k.root);
    for(let r=0;r<3;r++){B(3.6,.05,.1,0x55585f,-5.8,.6+r*.7,-4.34,{ns:true});for(let i=0;i<13;i++)B(.2,.4-(i%3)*.07,.08,[0xe8403a,0x3a6ae8,0x3a9a5a,0xf4b81a,0x8a3ac8][(i+r)%5],-7.4+i*.27,.85+r*.7,-4.34,{ns:true})}
    for(const x of[-7.6,-3.4,-2.5,-1.55])B(.1,2.7,.14,0x3a3d44,x,1.55,-4.32,{ns:true});B(.05,.5,.06,0xd8dce4,-2.62,1.4,-4.22,{ns:true});
    for(let i=0;i<12;i++)B(.55,.14,.9,i%2?0x1a7a4a:0xf4f4f0,-7.6+i*.55,3.15,-4.1,{ns:true});BAN(k,'24시 편의점',-4.6,3.85,-4.4,5,.8,'#1a6a4a','#fff','#f4f4f6');
    B(6,6.4,3,0x5a4440,5.5,3.2,-7);for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=3.6+i*1.9,y=2.2+r*2.2;B(1.1,1,.05,0x8a8f98,x,y,-5.48,{ns:true});B(.95,.85,.06,(i+r)%2?0xf4d890:0x1a2030,x,y,-5.46,{ns:true});B(.05,.85,.07,0x3a3d44,x,y,-5.44,{ns:true});B(1.2,.1,.16,0x8a8f98,x,y-.56,-5.42,{ns:true})}
    acunit(k,3.2,1,-5.3);acunit(k,7.6,3.4,-5.35);pipe(k,2.75,-5.4,6);pipe(k,.4,-4.4,4.6);
    moto(k,1.3,.2,-.25,0xc82a2a);streetlamp(k,-1.4,-2.6);pole(k,-9,-3.4);vending(k,1.5,-4.1,0x1a5ac8);bins(k,3.3,-4.4);
    k.npc(3.4,.6,-1.8,'idle',true,51,CAS(0x3a3a46,0x26262e));B(.34,.24,.06,0xd8c8a0,2.95,1.15,.55,{ns:true});
    pallet(k,-7.4,-2.6,4);for(let i=0;i<3;i++){B(.7,.34,.5,[0xe8c040,0x3a6ae8,0x3a9a5a][i],-6,.17+i*.34,-3.3)}cone(k,4.6,-1.2);cone(k,5.3,.4);
    for(let i=0;i<8;i++)B(1,.02,.14,0xc8c8b0,-9+i*2.4,.02,3,{ns:true});CYL(k,.5,.5,.03,0x2a2c32,-2.6,.02,.6);splat(k,-3.4,.02,-1.6,.25);
    k.lamp(-4.6,2.4,-3.2,0xfff0c8,1.1,10);k.lamp(1.5,2,-3,0x9ac8ff,.6,6);GFIN(k);
  });

  /* ============ 2: 기차역 대합실 — 빚진 사람에게 내미는 명함 ============ */
  W('orb_station_recruit',()=>{
    const k=IN('orb_station_recruit',18,12,5,0xb8b0a0,0xc8ccc8,0x4a6a8a,'tile',{pos:[4.2,4.4,9.6],look:[-.4,1.4,-1.4]},{hemi:1,sun:.35},0xc8ccc8,{x:-.7,y:0,z:.8,yaw:1.4});const{B,M,zb}=k;DARK(k,0x1a2234);
    k.sign('○○역 대합실',-3.4,4.45,zb+.2,3.6,.65,'#fff','#1a3a6a');
    canvasPlane(5,1.5,500,150,(q,w,h)=>{q.fillStyle='#0a0e14';q.fillRect(0,0,w,h);q.font="bold 22px 'Malgun Gothic',sans-serif";q.textAlign='left';q.fillStyle='#f4d83a';q.fillText('열차     행선지     출발     타는곳',20,30);[['무궁화','부산','23:52','4'],['ITX','목포','23:58','2'],['무궁화','강릉','00:10','6 (지연)']].forEach((r,i)=>{q.fillStyle=i==2?'#ff6a4a':'#6aff9a';r.forEach((t,j)=>q.fillText(t,[20,118,220,320][j],66+i*32))})},k.root,1.6,3.85,zb+.2);
    clock(k,5.2,3.9,zb+.2,11,48);
    /* 매표창구와 개찰구 */
    B(3.6,2.6,.5,0x8a929c,-4.4,1.3,zb+.4);for(const x of[-5.3,-3.5]){B(1.4,1.1,.06,0x2a4a62,x,1.75,zb+.68,{ns:true});glow(1.2,.9,.03,0xfff0c4,x,1.75,zb+.72,k.root);for(let i=0;i<5;i++)B(.04,1,.03,0x55585f,x-.48+i*.24,1.75,zb+.75,{ns:true});B(1.5,.08,.3,0xd8dce4,x,1.14,zb+.8,{ns:true})}BAN(k,'승차권 · 매표',-4.4,2.85,zb+.72,3,.4,'#1a3a6a','#fff','#fff');
    for(let i=0;i<4;i++){const x=4.4+i*1.1;B(.3,1.05,1.2,0xc8ccd4,x,.52,-3.6);B(.32,.06,1.22,0x3a4048,x,1.08,-3.6,{ns:true});glow(.14,.04,.14,i%2?0x5aff8a:0xff5a4a,x,1.13,-3.1,k.root);if(i<3)B(.55,.05,.05,0xc82a2a,x+.55,.8,-3.6,{ns:true})}
    vending(k,-.9,zb+.6,0xc82a2a);vending(k,.4,zb+.6,0x1a5ac8);bins(k,6,zb+.7);exting(k,-7.9,zb+.6);
    /* 연결 의자 (다리와 팔걸이) */
    for(let r=0;r<2;r++){const z=-2+r*2.1;B(5.6,.08,.12,0x8a929c,3.8,.36,z,{ns:true});for(const x of[1.2,6.4])B(.1,.36,.6,0x8a929c,x,.18,z,{ns:true});for(let i=0;i<5;i++){const x=1.6+i*1.1;B(.9,.12,.8,0x2a5a8a,x,.55,z);B(.9,.7,.1,0x2a5a8a,x,.98,z-.42,{ns:true});B(.08,.3,.6,0x8a929c,x+.52,.7,z,{ns:true})}}
    k.npc(1.6,.1,0,'sit',true,47,CAS(0x6a6a5a));k.o.spots.stand=k.o.spots.sit={x:.7,y:0,z:1,yaw:2.35};
    B(.34,.03,.24,0xf8f8fa,1.12,1.12,.62,{ns:true});B(.75,.55,.34,0x4a3a2a,2.5,.28,.95);B(.3,.06,.06,0x2a1a10,2.5,.6,.95,{ns:true});CYL(k,.08,.08,.34,0x2a8a4a,2.15,.17,.75);CYL(k,.07,.07,.3,0x2a8a4a,3.2,.15,.8);
    k.B(.1,1.9,.1,0x55585f,-4.9,.95,.2,{ns:true});canvasPlane(1.9,1,260,130,(q,w,h)=>{q.fillStyle='#fff8d8';q.fillRect(0,0,w,h);q.fillStyle='#8a1a1a';q.font="bold 30px 'Malgun Gothic',sans-serif";q.textAlign='center';q.fillText('급전 · 당일 해결',w/2,52);q.fillStyle='#222';q.font="18px 'Malgun Gothic',sans-serif";q.fillText('신용 상관없음 · 010-●●●●',w/2,98)},k.root,-4.9,1.8,.27);
    for(const x of[-6.6,6.8]){B(.8,5,.8,0xa8aca8,x,2.5,-1);B(.86,.3,.86,0x4a6a8a,x,1.1,-1,{ns:true})}
    for(const [x,z] of[[2.6,2.9],[-2.2,3.2]]){B(.62,.66,.36,0x3a5a7a,x,.45,z);B(.3,.3,.04,0xc8ccd4,x,.92,z,{ns:true});for(const s of[-.22,.22])CYL(k,.07,.07,.06,0x17171b,x+s,.07,z).rotation.x=PI/2}
    B(16,.03,.3,0xf4c02a,0,.02,4.4,{ns:true});for(let i=0;i<10;i++)B(.2,.02,.28,i%2?0xd8d8d0:0x9a3a2a,-3+i*.6+(i%3)*.1,.02,2+((i*7)%5)*.2,{ns:true});
    k.npc(-6,-1,.9,'idle',false,33,J());k.npc(6,.1,0,'sit',false,58,CAS(0x8a7a9a));k.npc(-3.4,2.8,2.2,'walk',true,36,CAS(0x4a6a8a));
    k.lamp(-4,4,0,0xd8e8ff,.55,12);k.lamp(4,4,0,0xd8e8ff,.55,12);GFIN(k);
  });

  /* ============ 3: 사채 사무실 — 각서에 도장 (수상) ============ */
  W('orb_debt_office',()=>{
    const k=IN('orb_debt_office',14,11,5,0x5a4638,0x6a5850,0x2a1a14,'wood',{pos:[4.4,4.8,9.4],look:[0,1.3,-1.6]},{hemi:.75,sun:.25},0x0e0a0a,{x:-2.6,y:0,z:-.4,yaw:1.5});const{B,M,zb}=k;DARK(k,0x0e0a0a);
    k.sign('대박 금융 · 신용 걱정 마세요',0,4.4,zb+.2,6,.65,'#f4d83a','#5a1010');
    B(9,3.2,.05,0x3a2618,0,1.6,zb+.16,{ns:true});for(let i=0;i<12;i++)B(.05,3.2,.02,0x24160c,-4.4+i*.8,1.6,zb+.2,{ns:true});
    B(5,.02,3.4,0x5a1a1a,0,.02,-.8,{ns:true});B(4.2,.02,2.8,0x7a2a24,0,.035,-.8,{ns:true});
    B(4.2,.16,1.8,0x3a2014,0,.95,-1);B(3.9,.8,1.5,0x2a1810,0,.46,-1);for(let i=0;i<3;i++)B(1.1,.56,.04,0x3a2416,-1.3+i*1.3,.46,-.22,{ns:true});
    canvasPlane(1.1,.8,220,160,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('각  서',w/2,40);for(let i=0;i<5;i++)c.fillRect(20,62+i*18,w-40,3);c.strokeStyle='#c81a1a';c.lineWidth=5;c.beginPath();c.arc(w-46,132,18,0,PI*2);c.stroke()},k.root,-.3,1.5,-.7);
    money(k,.8,1.09,-1.25,18);CYL(k,.18,.18,.1,0xc81a1a,-1.5,1.08,-.8);CYL(k,.05,.05,.14,0x8a1a1a,-1.5,1.18,-.8);
    B(.8,.5,.06,0x14141a,-1.3,1.3,-1.6);B(.36,.14,.26,0x14141a,1.6,1.1,-.5);CYL(k,.16,.13,.08,0x8a929c,.4,1.07,-.5);
    B(1,1.6,.3,0x2a1410,0,1.2,-3.1);B(1,.16,.8,0x3a1a14,0,.62,-2.8);
    B(1.5,2,.9,0x34343c,5.4,1,zb+.8);B(1.3,1.8,.04,0x44444e,5.4,1,zb+1.27,{ns:true});CYL(k,.22,.22,.06,0xd8b84a,5.4,1.2,zb+1.32).rotation.x=PI/2;B(.3,.08,.08,0xd8b84a,5.4,.82,zb+1.33,{ns:true});for(let i=0;i<8;i++)B(.4,.1,.22,0xd8b84a,5+(i%3)*.4,2.06+Math.floor(i/3)*.11,zb+.8,{ns:true});
    files(k,-6.1,zb+.55,3);k.shelf(6.4,-1.8,2,2.4,3,-PI/2);sofa(k,-4.6,1.4,0x241c1c);lowtable(k,-4.6,.3);rack(k,3.4,zb+.7);
    canvasPlane(1.6,1,200,125,(q,w,h)=>{q.fillStyle='#f4ecd8';q.fillRect(0,0,w,h);q.strokeStyle='#8a6a1a';q.lineWidth=10;q.strokeRect(5,5,w-10,h-10);q.fillStyle='#14141a';q.font="bold 46px 'Batang','Malgun Gothic',serif";q.textAlign='center';q.textBaseline='middle';q.fillText('信 用 第 一',w/2,h/2)},k.root,-2.9,2.8,zb+.24);
    canvasPlane(1.2,.9,150,112,(q,w,h)=>{q.fillStyle='#14202a';q.fillRect(0,0,w,h);for(let i=0;i<4;i++){q.fillStyle='#2a4a5a';q.fillRect(6+(i%2)*72,6+Math.floor(i/2)*53,66,47);q.fillStyle='#6a8a9a';q.fillRect(24+(i%2)*72,26+Math.floor(i/2)*53,12,20)}q.fillStyle='#ff3a2a';q.fillRect(134,4,10,10)},k.root,2.9,2.8,zb+.24);
    for(const [a,z] of[[0,0],[.34,.1],[.16,.34]]){CYL(k,.09,.09,.36,0x2a7a4a,3+a,.18,1.4+z);CYL(k,.04,.04,.14,0x2a7a4a,3+a,.43,1.4+z)}B(.9,.08,.08,0x6a4a2a,3.2,.5,-2.3,{ns:true}).rotation.z=1.2;fan(k,-2.9,-2.6);exting(k,6.4,3.4);
    k.npc(0,-2.72,0,'sit',true,55,J(DARKC(0x3a1a1a)));k.npc(0,.5,PI,'pray',true,42,RAG(0x8a8a7a),-.16);
    k.npc(-2.6,-2,.7,'idle',true,31,J());k.npc(2.6,-2,-.7,'idle',true,27,J());
    cry(k,'갚을게요…',0,2.4,0.5);
    bulb(k,0,3.4,-.8,0xffd080,1.2);k.lamp(-4,3,1,0xffb870,.5,9);GFIN(k);
  });

  /* ============ 3: 새벽 냉동창고 하역장 — 돈가방과 냉장 상자 (수상) ============ */
  W('orb_cold_dock',()=>{
    const k=OUT('orb_cold_dock',0x3a424c,NIGHT,{pos:[6.6,4.6,10.6],look:[.2,1.7,-2]},{x:-2.4,y:0,z:1.4,yaw:1.2},{hemi:.95,sun:.4},0x0a1020);const{B,M}=k;
    B(20,6,2,0x7a8a9a,0,3,-8);for(let i=0;i<26;i++)B(.05,6,.03,0x66768a,-9.8+i*.8,3,-6.98,{ns:true});B(20.4,.3,2.4,0x4a5664,0,6.1,-8,{ns:true});
    B(20,.7,1.6,0x6a6e74,0,.35,-6.2);for(let i=0;i<20;i++)B(.5,.14,.04,i%2?0xf4c02a:0x1a1a1e,-9.5+i,.6,-5.38,{ns:true});
    for(let i=0;i<4;i++){const x=-7+i*4.6,open=i===1;B(3.6,3.4,.1,0x3a444e,x,2.4,-6.96,{ns:true});if(open){glow(3.2,2.9,.04,0xcfefff,x,2.2,-6.9,k.root);for(let j=0;j<5;j++)B(3.3,.12,.06,0x8a98a8,x,3.6+j*.1,-6.84,{ns:true});for(let j=0;j<6;j++)B(.7,.6,.1,0xd8e8f0,x-1.1+(j%3)*1.1,1.05+Math.floor(j/3)*.62,-6.86,{ns:true});for(let j=0;j<9;j++)B(.3,1.8,.02,0xbfe4ff,x-1.45+j*.36,2.7,-6.8,{ns:true}).material.opacity=.4}else for(let j=0;j<9;j++)B(3.3,.3,.08,j%2?0x8a98a8:0x9aa8b8,x,.95+j*.34,-6.88,{ns:true});
      for(const s of[-1,1])B(.3,.6,.3,0x14141a,x+s*1.95,.8,-5.5,{ns:true});BAN(k,'0'+(i+1),x,4.6,-6.9,.8,.5,'#1a1a22','#f4d83a','#f4d83a')}
    BAN(k,'제3 냉동창고 · 관계자 외 출입금지',0,5.4,-6.85,9,.8,'#14406a','#fff','#f4f4f6');
    reefer(k,4.4,-2.2,PI-.3);
    for(let i=0;i<5;i++)cooler(k.root,-.2+(i%3)*1,(i>2?.66:0),.2+(i>2?0:(i%2)*.2));
    B(1,.3,.7,0x3a2a1a,-1.6,1.05,1.2);B(1,.5,.06,0x2a1c10,-1.6,1.4,.82,{ns:true});money(k,-1.9,1.22,1.05,6);drum(k,-1.6,1.2,0x6a4a2a);
    /* 손수레 · 팔레트 · 드럼통 · 지게차 */
    B(.9,.08,.6,0xc82a2a,2.6,.2,1.6);B(.06,1.1,.6,0x55585f,3.05,.75,1.6,{ns:true});for(const s of[-.24,.24])CYL(k,.13,.13,.08,0x17171b,2.3,.13,1.6+s).rotation.x=PI/2;cooler(k.root,2.6,.24,1.6,.85);
    pallet(k,-5.4,-3.6,6);pallet(k,-6.9,-3.4,4);pallet(k,-6.2,-1.9,2);drum(k,-8.2,-3.8);drum(k,-9,-3.3,0x8a2a1a);drum(k,7.8,-5,0x3a6a4a);
    const f=grp(k.root,-6,0,.6),fb=Bx(f);f.rotation.y=.5;fb(1.6,.8,1.1,0xf4b81a,0,.75,0);fb(.5,.5,1,0x2a2c32,-.75,1.35,0);for(const [x,z] of[[-.6,-.45],[-.6,.45],[.45,-.45],[.45,.45]])fb(.07,1.3,.07,0x2a2c32,x,1.8,z);fb(1.2,.07,1.05,0x2a2c32,-.07,2.45,0);for(const z of[-.35,.35]){fb(.1,2.1,.08,0x55585f,.95,1.15,z);fb(.9,.06,.14,0x8a929c,1.4,.35,z)}for(const x of[-.55,.55])for(const z of[-.55,.55])wheel(f,x,z,.34,.24);
    k.npc(-2.6,1.2,1.57,'idle',true,46,J());k.npc(-.6,1.95,-1.85,'idle',true,52,DARKC(0x3a4a5a));k.npc(1.6,1.6,-2.4,'carry',false,28,J());k.npc(-7.6,-1,.6,'smoke',true,33,J());
    streetlamp(k,-4,-4.6);bulb(k,-2.4,5,-5.6,0xbfe0ff,1.2);k.lamp(4,4,1,0xd8e8ff,.7,12);cone(k,1.4,3);cone(k,6.6,1.4);
    const steam=[];for(let i=0;i<10;i++)steam.push(glow(.3,.12,.3,0xdff4ff,0,.5,0,k.root));
    k.ticks.push(T=>steam.forEach((s,i)=>{const u=(T*.25+i/10)%1;s.position.set(-.2+(i%4)*.7+u*.6,.7+u*1.4,.5)}));GFIN(k);
  });

  /* ============ 1-2: 낡은 승합차 손보기 (평범) ============ */
  W('orb_old_van',()=>{
    const SKY=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a86c0');g.addColorStop(1,'#f4d0a0');c.fillStyle=g;c.fillRect(0,0,w,h)};
    const k=OUT('orb_old_van',0x8a8072,SKY,{pos:[5.6,3.8,8.8],look:[0,1.3,-1.2]},{x:-2.8,y:0,z:1.6,yaw:1},{hemi:1,sun:.65},0xd8b890);const{B,M}=k;
    /* 정비소 건물: 셔터 · 간판 · 안쪽 공구벽 */
    B(12,4.2,2,0xa8968a,-2.4,2.1,-7);B(12.4,.34,2.6,0x7a4a3a,-2.4,4.35,-6.8);
    B(4,3,.1,0x22252a,-4.6,1.5,-5.96,{ns:true});for(let i=0;i<4;i++)B(4,.18,.14,0x8a929c,-4.6,2.95-i*.2,-5.9,{ns:true});B(3.4,1.4,.06,0xb89a62,-4.6,1.5,-5.9,{ns:true});for(let i=0;i<9;i++){B(.09,.5+(i%3)*.16,.05,0x55585f,-6+i*.36,1.55,-5.84,{ns:true});B(.22,.12,.06,i%2?0xc8ccd4:0xc82a2a,-6+i*.36,1.9,-5.84,{ns:true})}
    for(let i=0;i<9;i++)B(3.2,.26,.08,i%2?0x7a828c:0x8a929c,.4,.2+i*.28,-5.94,{ns:true});BAN(k,'○○ 카센터 (휴업)',-2,3.6,-5.94,5,.7,'#5a5a52','#fff','#3a3a3a');acunit(k,2.8,3,-5.8);pipe(k,3.4,-5.9,4.2);
    van(k,.8,-1.4,-.32,0xd8d4c8,true);
    /* 잭 · 공구함 · 타이어 더미 · 공기 압축기 · 오일통 */
    B(.9,.16,.36,0xc82a2a,2.4,.08,.6);B(.14,.3,.14,0x55585f,2.15,.3,.6,{ns:true});B(.9,.06,.06,0x55585f,3,.3,.6,{ns:true}).rotation.z=.35;
    B(1.1,.34,.55,0xc82a2a,-2,.17,2.3);B(1.14,.08,.59,0x8a1a1a,-2,.38,2.3,{ns:true});B(.5,.06,.06,0xc8ccd4,-2,.5,2.3,{ns:true});for(let i=0;i<5;i++){B(.08,.04,.5,0xa8b0ba,-3+i*.17,.03,2.8+(i%2)*.1,{ns:true});B(.16,.05,.12,0xa8b0ba,-3+i*.17,.03,3.08+(i%2)*.1,{ns:true})}
    const tire=(x,y,z)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.36,.17,10,20),lam(0x1c1c20));t.rotation.x=PI/2;t.position.set(x,y,z);k.root.add(t)};for(let i=0;i<4;i++)tire(5,.18+i*.33,-3);for(let i=0;i<2;i++)tire(6,.18+i*.33,-2.2);tire(4.6,.18,1.4);
    CYL(k,.36,.36,1.3,0x2a5aa8,-7,.55,-4.6).rotation.z=PI/2;B(.5,.4,.4,0x3a3d44,-7,1.1,-4.6);for(const x of[-7.5,-6.5])B(.1,.3,.5,0x55585f,x,.15,-4.6,{ns:true});
    drum(k,-8.4,-4.8,0x8a6a1a);drum(k,4.6,-4.9);for(let i=0;i<5;i++)B(.3,.38,.22,[0xf4c02a,0x2a7a4a,0xc82a2a][i%3],1.4+i*.34,.19,-4.9);
    pole(k,7,-4.6);pallet(k,-8,-1.6,2);cone(k,4,2.6);B(1.2,.02,.9,0x2a2824,1.6,.02,.2,{ns:true});B(.7,.025,.5,0x1a1814,1.9,.025,.5,{ns:true});
    for(let i=0;i<14;i++)B(.12+(i%3)*.08,.08,.12,0x6a645a,-6+((i*37)%120)/10,.04,.4+((i*13)%40)/10,{ns:true});
    k.npc(-1.6,.8,2.6,'water',true,38,J(CAS(0x4a6a8a)));k.npc(3.8,1.6,-2.2,'carry',false,26,J(CAS(0x8a8a5a)));
    GFIN(k);
  });

  /* ============ 1-2: 국밥집에서 선배에게 일 배우기 (평범) ============ */
  W('orb_soup_lesson',()=>{
    const k=IN('orb_soup_lesson',14,11,5,0xa87a52,0xf0e4cc,0x7a3a2a,'wood',{pos:[4.2,4.2,8.8],look:[-.3,1.2,-1.2]},{hemi:1,sun:.45},0xf0e4cc,{x:-1.6,y:0,z:0,yaw:PI/2,h:.55});const{B,M,zb}=k;
    k.sign('24시 소머리국밥',.4,4.4,zb+.2,4.4,.7,'#fff','#7a2a1a');
    B(13.6,1.2,.05,0x8a5a34,0,.6,zb+.16,{ns:true});for(let i=0;i<22;i++)B(.04,1.2,.02,0x6a4024,-6.6+i*.62,.6,zb+.2,{ns:true});
    for(const x of[-4.2,0,4.2]){B(2,.12,1.3,0x8a5a3a,x,.95,-.4);for(const s of[-.8,.8])B(.14,.9,.9,0x5a3a24,x+s,.45,-.4,{ns:true});
      for(const s of[-1,1]){CYL(k,.3,.22,.24,0x1c1c20,x+s*.45,1.13,-.35);CYL(k,.26,.26,.03,0xf4ecd8,x+s*.45,1.26,-.35);for(let i=0;i<4;i++)B(.06,.02,.06,0x3a9a3a,x+s*.45-.1+i*.07,1.29,-.4+(i%2)*.1,{ns:true});CYL(k,.15,.12,.14,0xd8d8d0,x+s*.45,1.08,.1);B(.3,.02,.04,0xc8ccd4,x+s*.45+.1,1.03,.16,{ns:true});B(.8,.14,.8,0x6a4a2a,x+s*1.5,.55,-.4);for(const t of[-.3,.3])B(.08,.5,.08,0x4a3020,x+s*1.5+t,.25,-.4,{ns:true})}
      CYL(k,.12,.14,.3,0xf4f4f0,x-.15,1.16,-.85);CYL(k,.08,.09,.26,0x3a9a5a,x+.2,1.14,-.8);CYL(k,.035,.035,.1,0x3a9a5a,x+.2,1.32,-.8);CYL(k,.14,.14,.09,0xc82a2a,x,1.06,-.65);B(.18,.2,.14,0xd8b84a,x-.45,1.11,-.85,{ns:true})}
    k.npc(1.5,-.4,-PI/2,'study',true,54,J(CAS(0x5a4a6a)));k.npc(-5.7,-.4,PI/2,'sit',true,63,CAS(0x7a7a6a));k.o.spots.sit={x:-1.5,z:-.4,yaw:PI/2,h:.62};k.o.spots.stand={x:-1.6,y:0,z:1.4,yaw:2.6};
    /* 주방: 조리대 · 큰 솥 · 환풍기 · 그릇 선반 */
    B(6,1.1,.8,0x9a6a42,3.4,.55,zb+1.4);B(6.1,.08,.9,0xc8ccd4,3.4,1.14,zb+1.4,{ns:true});for(let i=0;i<3;i++){const x=1.6+i*1.6;CYL(k,.5,.45,.6,0xb8bcc4,x,1.5,zb+1.4);CYL(k,.53,.53,.07,0x8a929c,x,1.83,zb+1.4);B(.12,.1,.12,0x2a2a30,x,1.92,zb+1.4,{ns:true})}
    B(5,.5,.9,0xa8b0ba,3.4,3.5,zb+.6);B(1,1,.5,0xa8b0ba,3.4,4.2,zb+.4,{ns:true});for(let i=0;i<10;i++)B(.3,.03,.02,0x55585f,1.4+i*.45,3.38,zb+1.06,{ns:true});
    B(2.6,.06,.4,0x6a4a2a,-1.6,2.3,zb+.35);B(2.6,.06,.4,0x6a4a2a,-1.6,2.9,zb+.35);for(let i=0;i<7;i++){CYL(k,.16,.11,.2,0x1c1c20,-2.7+i*.37,2.43,zb+.35);CYL(k,.15,.15,.14,0xf4f4f0,-2.7+i*.37,3,zb+.35)}
    k.npc(2.4,zb+.7,0,'stir',false,61,GKOUT(0xc85a5a,0x3a3a46,{jacket:0xf8f8fa}));
    canvasPlane(1.6,1.8,160,180,(c,w,h)=>{c.fillStyle='#fff8e0';c.fillRect(0,0,w,h);c.strokeStyle='#7a2a1a';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#3a1a0a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';['국밥 9,000','수육 25,000','소주 4,000','외상 사절'].forEach((t,i)=>c.fillText(t,w/2,40+i*38))},k.root,-4.8,2.5,zb+.24);
    clock(k,-3.2,3.4,zb+.22,2,10);calendar(k,6.4,2.4,zb+.22,'3월');cooler2(k,-6.2,zb+.7);fan(k,6.2,1.8);exting(k,6.4,-2.2);
    B(1.2,2.2,.8,0xd8dcde,-6,1.1,-2.4);B(1,1.3,.04,0x9ad0ee,-5.99,1.4,-1.98,{ns:true});for(let r=0;r<3;r++)for(let i=0;i<4;i++)CYL(k,.08,.08,.3,[0x3a9a5a,0x8a5a2a,0xe8403a][r],-6.35+i*.24,.95+r*.42,-2.02);
    B(2.6,1.2,.7,0x7a4a2a,-4.8,.6,2.9);B(.5,.36,.4,0x3a3d44,-5.2,1.38,2.9);B(.36,.14,.04,0x6aff9a,-5.2,1.46,3.11,{ns:true});CYL(k,.12,.12,.2,0xc8ccd4,-4.2,1.3,2.9);k.plant(6.2,3.4,1);
    k.lamp(0,3.8,0,0xffe0b0,.8,12);for(const x of[-4.2,0,4.2]){B(.03,.9,.03,0x2a2a30,x,4.4,-.4,{ns:true});CYL(k,.14,.34,.26,0x3a2418,x,3.9,-.4);glow(.3,.05,.3,0xfff0c0,x,3.76,-.4,k.root)}
    const st=[];for(let i=0;i<6;i++)st.push(glow(.11,.11,.11,0xffffff,0,1.4,0,k.root));
    k.ticks.push(T=>st.forEach((s,i)=>{const u=(T*.4+i/6)%1;s.position.set((i%2?-.45:.45)+Math.sin(T+i)*.08,1.4+u*.9,-.35)}));GFIN(k);
  });

  /* ============ 2-3: 겉만 멀쩡한 검진센터 — 뒤쪽 계단문 (수상) ============ */
  W('orb_fake_clinic',()=>{
    const k=IN('orb_fake_clinic',16,12,5,0xd8d8d0,0xeef2ee,0x6a9a8a,'tile',{pos:[3.8,4.8,10],look:[0,1.4,-1.8]},{hemi:1,sun:.35},0xeef2ee,{x:-1,y:0,z:.8,yaw:2.2});const{B,M,zb}=k;DARK(k,0x141c20);
    k.sign('행복 건강검진센터 · 무료 검진 이벤트',-2,4.45,zb+.2,7,.62,'#fff','#2a7a6a');
    B(13,1,.04,0xbcd8d0,-1.4,.5,zb+.16,{ns:true});B(13,.08,.06,0x6a9a8a,-1.4,1.04,zb+.17,{ns:true});
    /* 접수대 */
    B(3.4,1.05,1,0xe4ece8,-4.4,.53,-1.4);B(3.6,.1,1.2,0x4a8a7a,-4.4,1.1,-1.4);B(3.4,.3,.04,0x2a7a6a,-4.4,.7,-.89,{ns:true});BAN(k,'접 수',-4.4,.7,-.86,1.2,.3,'#2a7a6a','#fff','#fff');k.mon(-4.9,1.55,-1.6,0x6ad0ff);B(.5,.04,.2,0x3a3d44,-4.9,1.17,-1.2,{ns:true});B(.4,.3,.3,0xf4f4f6,-3.4,1.3,-1.5);for(let i=0;i<3;i++)B(.3,.02,.42,0xf8f8fa,-3.9+i*.02,1.17+i*.022,-1.1,{ns:true});CYL(k,.07,.07,.18,0x2a6ae8,-5.8,1.24,-1.2);
    /* 검진 구역 */
    curtain(k,-6.2,-3.6,2.6);exambed(k,-3.4,-4.4);medcab(k,-.9,zb+.45);medcab(k,.7,zb+.45);xray(k,-4.2,2.5,zb+.2);
    canvasPlane(.9,1.4,100,156,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#14141a';q.textAlign='center';[['ㄱ ㄴ',40],['ㄷ ㄹ ㅁ',28],['ㅂ ㅅ ㅇ ㅈ',19],['ㅊ ㅋ ㅌ ㅍ ㅎ',13]].forEach((r,i)=>{q.font=`bold ${r[1]}px 'Malgun Gothic',sans-serif`;q.fillText(r[0],w/2,44+i*32)})},k.root,2.3,2.4,zb+.2);
    sink(k,-7.2,-1.6);scale(k,-1.6,-3);wheelchair(k,-6.4,1.6,.7);
    B(.06,2.3,.06,0xc8ccd4,-2,1.15,-4.6,{ns:true});B(.4,.04,.04,0xc8ccd4,-2,2.3,-4.6,{ns:true});B(.22,.36,.1,0xd8f4ff,-1.82,2.05,-4.6);CYL(k,.3,.34,.06,0x8a929c,-2,.04,-4.6);
    B(.9,.1,.55,0xc8ccd4,-.6,.95,-2.6);B(.9,.08,.55,0xc8ccd4,-.6,.45,-2.6);for(const s of[-.38,.38])B(.05,.95,.05,0x8a929c,-.6+s,.48,-2.6,{ns:true});for(let i=0;i<5;i++)B(.1,.14,.1,[0x3a8ac8,0xf4f4f6,0xc82a2a][i%3],-.9+i*.15,1.07,-2.6,{ns:true});
    /* 대기석 · 정수기 · 안내판 */
    for(let i=0;i<3;i++){const x=.6+i*1.1;B(.9,.12,.8,0x5a9a8a,x,.55,2.4);B(.9,.7,.1,0x5a9a8a,x,.98,2.82,{ns:true});for(const s of[-.34,.34])B(.07,.5,.07,0x8a929c,x+s,.25,2.4,{ns:true})}
    lowtable(k,-1.1,2.6);cooler2(k,4.3,2.8);fan(k,-7.2,3.4);clock(k,1.2,4.3,zb+.2,4,35);
    B(.08,1.5,.08,0x8a929c,-3.4,.75,3,{ns:true});canvasPlane(1,.7,130,90,(q,w,h)=>{q.fillStyle='#fff8d8';q.fillRect(0,0,w,h);q.fillStyle='#2a7a6a';q.font="bold 24px 'Malgun Gothic',sans-serif";q.textAlign='center';q.fillText('무료 검진',w/2,36);q.fillStyle='#c82a2a';q.fillText('선착순!',w/2,70)},k.root,-3.4,1.6,3.06);
    /* 반쯤 열린 철문과 지하 계단, 새어 나오는 붉은 빛 */
    B(2.4,3.5,.1,0x0a0606,5,1.75,zb+.18,{ns:true});for(let i=0;i<5;i++)B(2.1,.14,.3,0x3a2a2a,5,.1+i*.16,zb+.3+(4-i)*.24,{ns:true});for(const s of[-1.25,1.25])B(.14,3.6,.3,0x55585f,5+s,1.8,zb+.25,{ns:true});
    const door=B(1.2,3.3,.14,0x6a6a72,3.55,1.65,zb+.75);door.rotation.y=1;for(const y of[.6,1.6,2.8])B(1.22,.08,.16,0x4a4a52,3.55,y,zb+.75,{ns:true}).rotation.y=1;
    glow(1.8,.08,.06,0xff3a1a,5,.16,zb+.3,k.root);const rl=k.lamp(5,1.2,zb+1,0xff2a1a,.9,6);BAN(k,'관계자 외 출입금지',5,3.9,zb+.25,2.8,.5,'#f4d83a','#14141a','#14141a');
    splat(k,5.7,.02,zb+1.5,.6);splat(k,4.6,.02,zb+2.3,.3);exting(k,6.8,zb+.6);bins(k,6,.2);drum(k,7,zb+1.4,0x6a6a5a);
    k.npc(-4.4,-2.6,0,'typing',false,34,J(GKOUT(0xf4f4f6,0x3a4a6a,{jacket:0xf4f4f6})));k.npc(1.7,2.4,PI,'sit',true,49,CAS(0x6a7a5a));k.npc(3.4,-2.2,-.5,'idle',true,39,J());k.npc(6.2,-2,-.9,'smoke',true,29,J());
    k.plant(-7.2,.4,1.1);k.lamp(-3,4,0,0xf0fff8,.6,12);
    for(const x of[-4,1]){B(1.6,.08,.5,0xd8dcde,x,4.8,-1.6,{ns:true});glow(1.4,.04,.36,0xf4fff8,x,4.74,-1.6,k.root)}
    k.ticks.push(T=>rl.intensity=.7+Math.sin(T*2.4)*.4);GFIN(k);
  });

  /* ============ 3-4: 지하 감금실 — 살려 달라고 비는 사람들 ============ */
  W('orb_cellar',()=>{
    const k=IN('orb_cellar',18,13,5.6,0x3e3a34,0x34302a,0x1a1612,'tile',{pos:[4.5,5.6,11.5],look:[0,1.3,-1.4]},{hemi:.34,sun:.06},0x040303,{x:.4,y:0,z:1.6,yaw:PI});const{B,M,zb}=k;DARK(k,0x040303);
    /* 녹슨 철창 두 칸 */
    cage(k,-5,-3.4,5,3.4,3.4);cage(k,5,-3.4,5,3.4,3.4);
    beg(k,-6,-3,.2,true,45,0x8a8478);beg(k,-4.2,-3.4,-.1,false,31,0x9a8a8a);beg(k,4,-3.2,.1,true,58,0x7a8a8a);beg(k,6,-3.6,-.3,false,27,0x9a9478);
    beg(k,-1.2,-.6,.5,true,36,0x8a7a6a);beg(k,.6,-1.2,-.2,false,42,0x8a8a94);beg(k,2.2,-.4,-.7,true,24,0x9a8a70);
    cry(k,'살려 주세요!',-1.2,1.6,-0.6,{tail:1});cry(k,'집에 애가…',2.2,1.6,-0.4,{tail:-1});cry(k,'뭐든 할게요!',-4.2,1.6,-3.4);
    k.npc(-2.8,1.8,2.4,'idle',true,44,J());k.npc(3.6,1.4,-2.3,'idle',true,37,J(DARKC(0x1a1a22)));k.npc(7.4,0,-1.57,'smoke',true,29,J());
    B(.14,1.1,.14,0x5a3a24,3.1,.9,1.6,{ns:true});
    /* 물 새는 배관, 얼룩, 양동이 */
    B(17,.24,.24,0x5a4a3a,0,4.6,zb+.4,{ns:true});B(.24,4.6,.24,0x5a4a3a,8.4,2.3,zb+.4,{ns:true});splat(k,-2,3,zb+.2,1.1,true);splat(k,6.8,1.6,zb+.2,.8,true);splat(k,-3,.02,.6,1);splat(k,3,.02,.4,.7);
    CYL(k,.35,.28,.55,0x6a6a72,-7.4,.28,1.4);B(2,.2,.9,0x5a5248,7,.3,2.6);B(.6,.14,.7,0x8a8478,6.4,.46,2.6,{ns:true});
    const drop=glow(.07,.16,.07,0x6ab8e8,-7.4,4,1.4,k.root);bulb(k,0,3.6,-.4,0xffd080,1.15);bulb(k,-5,3.9,-2.4,0xff9a5a,.6);
    k.ticks.push(T=>drop.position.y=4.4-((T*.8)%1)*3.8);GFIN(k);
  });

  /* ============ 4: 지하 불법 수술실 — 더럽고 피 튄 방 ============ */
  W('orb_dirty_or',()=>{
    const k=IN('orb_dirty_or',17,13,5.6,0x5a6a5a,0x6a7a68,0x2a3428,'tile',{pos:[4.8,5.8,11],look:[0,1.3,-1.4]},{hemi:.38,sun:.08},0x050705,{x:-3.4,y:0,z:1.2,yaw:2.2});const{B,M,zb}=k;DARK(k,0x050705);
    /* 깨진 타일과 곰팡이 얼룩 */
    for(let i=0;i<34;i++)B(.5+(i%3)*.2,.5+((i*5)%3)*.2,.02,[0x4a5a3a,0x3a4a34,0x7a7a5a][i%3],-8+(i*29)%16,.6+((i*17)%40)/10,zb+.16,{ns:true});
    splat(k,-3.6,2.6,zb+.2,1.5,true);splat(k,3.8,1.8,zb+.2,1.2,true);splat(k,1,3.8,zb+.2,.8,true);splat(k,-1.8,.02,.6,1.4);splat(k,1.8,.03,-.2,1.1);splat(k,3.6,.02,2.2,.8);
    /* 녹슨 수술대: 더러운 천을 덮은 형체 */
    B(3.2,.14,1.3,0x8a6a4a,0,.95,-1.6);for(const [x,z] of[[-1.4,-2.1],[1.4,-2.1],[-1.4,-1.1],[1.4,-1.1]])B(.14,.9,.14,0x6a4a30,x,.45,z,{ns:true});B(2.5,.3,.9,0xb8b4a0,.2,1.16,-1.6);B(.5,.34,.5,0xc89878,-1.35,1.2,-1.6,{ns:true});splat(k,.4,1.33,-1.6,.8);
    /* 녹슨 기구대와 톱·가위 */
    B(1.8,.08,.8,0x8a7a6a,2.9,1,-.2);B(.1,1,.1,0x6a5a48,2.9,.5,-.2,{ns:true});for(let i=0;i<7;i++)B(.07,.05,.3+(i%3)*.14,i%2?0x9a9a9a:0x8a5a3a,2.2+i*.22,1.08,-.2,{ns:true});B(.5,.04,.14,0x8a98a8,2.4,1.1,.16,{ns:true});
    for(let i=0;i<5;i++)cooler(k.root,-7+(i%2)*1.05,Math.floor(i/2)*.7,-2.6);
    CYL(k,.45,.36,.7,0x4a4a42,4.6,.35,-2.6);B(.5,.3,.4,0x8a1a1a,4.6,.75,-2.6,{ns:true});B(1.6,2.4,.7,0x6a6a5a,6.6,1.2,zb+.8);for(let i=0;i<9;i++)CYL(k,.1,.1,.3,[0x8a7a3a,0x3a6a5a,0x6a3a2a][i%3],6+(i%3)*.5,.9+Math.floor(i/3)*.6,zb+1.15);
    /* 링거 걸이, 선풍기, 쓰레기 봉투 */
    B(.06,2.4,.06,0x8a6a4a,-2.2,1.2,-2.4,{ns:true});B(.3,.46,.12,0x9a2a2a,-2.05,2.2,-2.4);for(let i=0;i<4;i++)B(.8,.6+(i%2)*.2,.7,0x1a1a1e,6+(i%2)*.8,.35,1.2+Math.floor(i/2)*.8);
    k.npc(0,-2.8,0,'stab',true,57,SURG(0x4a6a50));k.npc(1.8,-2.4,-.6,'idle',false,39,SURG(0x5a6a48));k.npc(-3,-1.4,1.4,'idle',true,33,J());k.npc(4.6,.8,-2.2,'carry',false,28,J());
    beg(k,-5.4,1.2,1.2,true,48,0x8a8478);beg(k,-6.4,2.6,1.4,false,35,0x9a8a8a);cry(k,'살려 주세요!',-5,2.7,1.4);
    bulb(k,0,3.4,-1.5,0xe8f4c0,1.5);bulb(k,-5.6,3.8,.4,0xffa060,.6);
    const flies=[];for(let i=0;i<9;i++)flies.push(B(.06,.06,.06,0x0a0a0a,0,2,0,{ns:true}));
    k.ticks.push(T=>flies.forEach((f,i)=>f.position.set((i%3)*1.6-1.6+Math.sin(T*5+i)*.5,1.9+Math.sin(T*7+i*2)*.4,-1.5+Math.cos(T*4+i*3)*.5)));GFIN(k);
  });

  /* ============ 4-5: 심야 밀수항 — 화물선에 싣는 냉장 상자 (웅장) ============ */
  W('orb_night_port',()=>{
    const k=OUT('orb_night_port',0x22262e,NIGHT,{pos:[9,11,28],look:[0,4,-8]},{x:-1,y:0,z:1.6,yaw:.2},{hemi:.85,sun:.35},0x0a1020);const{B,M}=k;k.o.wide=1;
    B(120,.1,30,0x0e2030,0,.03,-30,{ns:true});const waves=[];for(let i=0;i<24;i++)waves.push(B(2.2,.1,.2,0x2a4a6a,-32+(i%8)*9,.14,-18-Math.floor(i/8)*6,{ns:true}));
    const ship=grp(k.root,0,0,-19),s=Bx(ship);s(34,4,7,0x2a1a1a,0,2,0);s(34.4,.8,7.4,0x6a1a1a,0,.6,0);s(6,6,6,0xc8c4b8,-12,7,0);for(let i=0;i<8;i++)glow(.6,.5,.08,0xf4d890,-14.5+i*.8,8,3.05,ship);
    for(let i=0;i<15;i++)s(3.6,1.8,2.6,[0x8a3a2a,0x2a5a7a,0x6a6a3a,0x4a3a6a][i%4],-6+(i%5)*3.8,4.9+Math.floor(i/5)*1.85,.6);
    /* 크레인과 매달린 컨테이너 */
    B(.7,16,.7,0xc8982a,11,8,-12);B(13,.6,.6,0xc8982a,5.5,15.6,-12);const hang=grp(k.root,1,15.3,-12),h=Bx(hang);h(.08,5,.08,0x14141a,0,-2.5,0,{ns:true});h(4,1.9,2.4,0x8a2a2a,0,-6,0);
    for(let i=0;i<14;i++)cooler(k.root,-12+(i%5)*1.2,Math.floor(i/5)*.95,-6,1.3);
    for(let i=0;i<10;i++)B(2.8,1.6,2.2,[0x3a5a4a,0x5a3a2a,0x2a3a5a][i%3],12+(i%3)*3,.8+Math.floor(i/6)*1.65,-6+(Math.floor(i/3)%2)*2.6);
    for(const x of[-5,6]){const g=grp(k.root,x,0,3.6),b=Bx(g);b(3.6,1,1.8,0x0e0e12,0,.8,0);b(2,.8,1.7,0x0e0e12,-.2,1.6,0);b(.06,.6,1.5,0x3a5a7a,.82,1.6,0,{ns:true});for(const a of[-1.2,1.2])for(const c of[-.95,.95])b(.7,.7,.25,0x050505,a,.4,c);glow(.14,.2,.3,0xfff4c8,1.84,.9,.6,g);glow(.14,.2,.3,0xfff4c8,1.84,.9,-.6,g)}
    for(let i=0;i<12;i++)k.npc(-11+i*2,-3+(i%3)*1.1,(i%2)?0:PI,i%3===0?'carry':i%4===0?'aim':'idle',i%4!==1,24+(i*7)%30,J(DARKC([0x22222a,0x2a3a2a,0x3a1a1a][i%3])));
    k.npc(1,1.2,0,'idle',true,58,J(DARKC(0x3a1a1a)));
    beg(k,-8,1.6,.6,true,41,0x8a8478);beg(k,-6.6,2,.4,false,29,0x9a8a8a);cry(k,'보내 주세요!',-7.6,2.6,1.8);
    const lights=[beam(k,-9,16,-6,0xe8f0ff,.09,3),beam(k,7,16,-3,0xe8f0ff,.09,3)];k.lamp(-9,8,-4,0xd8e8ff,1,24);k.lamp(9,8,-4,0xffd890,1,24);
    k.ticks.push(T=>{ship.position.y=Math.sin(T*.7)*.08;hang.rotation.z=Math.sin(T*.9)*.06;waves.forEach((w,i)=>w.position.x=-32+(i%8)*9+Math.sin(T*.6+i));lights.forEach((l,i)=>l.rotation.z=Math.sin(T*.5+i*2)*.2)});GFIN(k);
  });

  /* ============ 4-5: 지하 VIP 비밀 경매장 (웅장) ============ */
  W('orb_vip_auction',()=>{
    const k=IN('orb_vip_auction',34,26,13,0x2a0e14,0x1a0a10,0x8a6a2a,'carpet',{pos:[0,9,23],look:[0,3.6,-5]},{hemi:.42,sun:.08},0x050204,{x:-3.4,y:1.4,z:-6,yaw:.3});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x050204);
    B(20,1.4,7.6,0x3a1018,0,.7,zb+4.4);B(20.4,.08,8,0xd8b84a,0,1.42,zb+4.4,{ns:true});
    BAN(k,'비 공 개 경 매 · 번호표 없는 자 출입 금지',0,10.6,zb+.4,20,1.5,'#14060a','#d8b84a','#d8b84a');
    for(const x of[-8,0,8]){B(2.4,1.6,2,0x14141a,x,2.2,zb+3.4);cooler(k.root,x,3,zb+3.4,1.7);beam(k,x,11,zb+3.4,0xffe0a0,.1,1.8)}
    money(k,4,1.46,zb+6.6,40);money(k,-6,1.46,zb+6.6,40);
    for(const x of[-13,13]){CYL(k,.8,.9,11,0x5a1a1a,x,5.5,zb+2);B(2.2,.5,2.2,0xd8b84a,x,11.2,zb+2)}
    k.npc(3.4,-6.4,0,'wave',true,49,J(DARKC(0x3a1a1a)),1.4);k.npc(6.4,-7.4,-.3,'idle',false,34,J(),1.4);k.npc(-6.4,-7.4,.3,'idle',true,40,J(),1.4);
    for(let r=0;r<4;r++){const z=1+r*2.6;for(let i=0;i<8;i++){const x=-11.2+i*3.2;if(Math.abs(x)<1.7)continue;CYL(k,.7,.7,.08,0x14141a,x,1,z-1);CYL(k,.1,.1,1,0x8a6a2a,x,.5,z-1);B(1,.55,.9,0x5a1a2a,x,.28,z);k.npc(x,z,PI,'sit',(i+r)%3!==0,38+(i*7+r*5)%30,RICH(),.02);if((i+r)%3===0)B(.34,.4,.04,0xf4f4f6,x+.5,2,z,{ns:true})}}
    for(const x of[-15,15])for(const z of[0,6])k.npc(x,z,x<0?PI/2:-PI/2,'idle',true,30+z,J());
    k.lamp(-9,9,-4,0xffc060,1,26);k.lamp(9,9,-4,0xff5a4a,.9,26);k.lamp(0,8,5,0xffe0b0,.5,22);GFIN(k);
  });

  /* ============ 5: 총책의 지하 본부 — 높은 자리와 겁에 질린 사람들 (웅장) ============ */
  W('orb_throne_hall',()=>{
    const k=IN('orb_throne_hall',36,28,15,0x1e1a1c,0x140e10,0x6a1a1a,'tile',{pos:[3.6,6.9,-11.7],look:[-2.3,1.5,-3.8],keep:1},{hemi:.62,sun:.16},0x030202,{x:0,y:2.76,z:-9.4,yaw:0});const{B,M,zb}=k;k.o.wide=1;   /* 카메라: 왕좌 옆 뒤에서 주인공 어깨 너머로 카펫 쪽 군중을 본다 */DARK(k,0x030202);
    /* 계단 단상과 높은 의자 */
    for(let i=0;i<6;i++)B(14-i*1.4,.55,8-i*1,i%2?0x2a2024:0x3a2a2c,0,.28+i*.55,zb+4.6-i*.4);B(2,.08,12,0x7a1010,0,.06,1,{ns:true});
    B(2.4,.5,1.4,0x8a6a2a,0,3.6,zb+2.2);B(2.4,3.4,.4,0x5a1010,0,5.3,zb+1.6);for(const x of[-1.4,1.4]){B(.4,4,.4,0xd8b84a,x,5.4,zb+1.6);B(.5,.9,1.4,0xd8b84a,x,3.9,zb+2.2)}
    BAN(k,'◆  총  책  ◆',0,11.6,zb+.4,10,1.8,'#14060a','#d8b84a','#8a1a1a');
    /* 타오르는 화로 */
    const fire=[];for(const x of[-8.6,8.6,-13,13]){const z=Math.abs(x)>10?3:zb+6;CYL(k,.8,.5,1.4,0x3a3a40,x,.7,z);for(let i=0;i<4;i++)fire.push([glow(.44,.7,.44,[0xff6a1a,0xffb02a,0xff3a0a][i%3],x+(i%2-.5)*.4,1.7,z+(Math.floor(i/2)-.5)*.4,k.root),i+x]);k.lamp(x,3,z,0xff6a2a,.85,14)}
    /* 늘어선 부하들 */
    for(const s of[-1,1])for(let i=0;i<7;i++)k.npc(s*4.6,-5.6+i*2,s<0?PI/2:-PI/2,'idle',i%5!==2,24+(i*7)%28,J(DARKC(i%2?0x22222a:0x3a1a1a)),i?0:.56);
    k.npc(-3,zb+4,0,'idle',true,35,J(),3.31);k.npc(3,zb+4,0,'idle',false,38,J(),3.31);
    /* 앞에서 무릎 꿇고 비는 사람들과 구석에서 떠는 사람들 */
    for(let i=0;i<5;i++)beg(k,-2.4+i*1.2,-1.4+(i%2)*.8,PI,i%2===0,26+i*7,[0x8a8478,0x9a8a8a,0x7a8a8a][i%3]);
    cry(k,'살려 주십시오!',-1.4,2.4,-.4);cry(k,'용서를…',2,3,-1.6);
    for(let i=0;i<6;i++){const x=(i<3?-10.5:9)+(i%3)*.8;k.npc(x,6+(i%3)*.5,i<3?.8:-.8,'kneel',i%2===0,30+i*5,RAG([0x8a8478,0x9a8a8a][i%2]))}
    splat(k,-2,.1,2.4,1.6);splat(k,8,4,zb+.2,2,true);splat(k,-9,5,zb+.2,1.6,true);
    for(const x of[-15,15]){B(1,12,1,0x2a2024,x,6,zb+1);B(3,5,.2,0x6a0e0e,x*.78,8,zb+.5,{ns:true})}
    k.lamp(0,9,zb+4,0xffe0b0,1.2,18);beam(k,0,12,zb+2.6,0xffd090,.11,3);
    k.ticks.push(T=>fire.forEach(([f,i])=>{f.scale.y=.8+Math.abs(Math.sin(T*7+i*2))*.8;f.position.y=1.5+Math.sin(T*9+i)*.12}));GFIN(k);
  });

  /* ============ 5: 저절로 돌아가는 조직 — 부하들의 끝없는 작업, 유리 전망대의 총책 (웅장) ============ */
  W('orb_endless_floor',()=>{
    const k=IN('orb_endless_floor',40,28,14,0x3a3e3a,0x1e2420,0x8a1a1a,'tile',{pos:[12,12,23],look:[-1,2.6,-4]},{hemi:.66,sun:.2},0x040604,{x:0,y:7.2,z:-11.4,yaw:0});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x040604);
    /* 유리 전망대 */
    B(14,.4,4,0x2a2a30,0,6.9,zb+2.2);for(const x of[-6.6,0,6.6])B(.5,6.8,.5,0x3a3a42,x,3.4,zb+.8,{ns:true});M(new THREE.BoxGeometry(14,1.1,.06),0x9ad8ff,0,7.65,zb+4.2,0x0a2a3a,.25);B(14,.1,.14,0xd8b84a,0,8.25,zb+4.2,{ns:true});B(1.8,2.2,.3,0x5a1010,0,8.2,zb+.9);
    k.npc(-3.4,zb+2.2,0,'idle',true,33,J(),7.1);k.npc(3.4,zb+2.2,0,'idle',false,36,J(),7.1);
    BAN(k,'오늘 할당량을 채우기 전에는 아무도 못 나간다',0,11.6,zb+.4,24,1.4,'#2a0606','#f4d8c0','#c81a1a');
    /* 똑같은 작업대가 끝없이 */
    const boxes=[];for(let r=0;r<3;r++){const z=-5.4+r*5;B(30,.3,1.3,0x1a1e1a,0,1,z);for(let i=0;i<10;i++)B(.24,1,1,0x5a6258,-14+i*3.1,.5,z,{ns:true});
      for(let i=0;i<9;i++){const g=cooler(k.root,0,1.15,z,.85);boxes.push([g,i/9,r%2?-.035:.035])}
      for(let i=0;i<6;i++){const x=-12.5+i*5;k.npc(x,z-1.5,0,i%2?'stir':'carry',i%3!==0,24+(i*7+r*9)%30,i%2?SURG(0x3a5a4a):J());splat(k,x+1.2,.02,z+1.3,.7);B(1.6,.12,.8,0x8a7a6a,x+2,1.1,z-1.6);B(.1,1,.1,0x6a5a48,x+2,.5,z-1.6,{ns:true});splat(k,x+2,1.18,z-1.6,.45)}
      bulb(k,-10,4.6,z,0xd8f0c0,.8);bulb(k,8,4.6,z,0xd8f0c0,.8)}
    /* 감시하는 부하와 겁에 질린 사람들 */
    for(const x of[-17,17])for(const z of[-6,2])k.npc(x,z,x<0?PI/2:-PI/2,'aim',true,30+Math.abs(z),J(DARKC(0x1a1a22)));
    cage(k,-15.5,8,6,3,3.2);for(let i=0;i<4;i++)beg(k,-17.4+i*1.3,8,.4,i%2===0,27+i*9,[0x8a8478,0x9a8a8a][i%2]);
    for(let i=0;i<4;i++)k.npc(13+i*1.1,8+(i%2)*.7,-.8,'kneel',i%2===1,33+i*6,RAG(0x8a8478));
    cry(k,'살려 줘요…',-13.5,1.6,8);cry(k,'무서워…',13,1.6,8);
    const alarm=[glow(.6,.4,.4,0xff2a1a,-12,9,zb+.6,k.root),glow(.6,.4,.4,0xff2a1a,12,9,zb+.6,k.root)];const al=k.lamp(0,9,zb+3,0xff3a2a,.8,30);k.lamp(0,9,zb+2,0xffe0b0,.6,12);
    k.ticks.push(T=>{boxes.forEach(([g,o,sp])=>g.position.x=-14.4+(((T*sp+o)%1)+1)%1*28.8);const on=Math.sin(T*4)>0;alarm.forEach(a=>a.visible=on);al.intensity=on?.9:.25});GFIN(k);
  });

  W('names',()=>{if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{orb_errand_office:'번개 심부름센터',orb_night_delivery:'밤의 상자 배달',orb_station_recruit:'역 대합실 접근',orb_debt_office:'사채 사무실',orb_cold_dock:'새벽 냉동창고',orb_old_van:'낡은 승합차',orb_soup_lesson:'국밥집 수업',orb_fake_clinic:'수상한 검진센터',orb_cellar:'지하 감금실',orb_dirty_or:'지하 불법 수술실',orb_night_port:'심야 밀수항',orb_vip_auction:'비밀 경매장',orb_throne_hall:'총책의 본부',orb_endless_floor:'쉬지 않는 작업장'})});
})();
