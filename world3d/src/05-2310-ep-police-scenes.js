/* ===== 🎬 특별 에피소드 전용 장면 5곳: 경찰관 「열다섯의 가방」 — 에피소드가 나올 때만 만든다 ===== */
(function(){
  const PI=Math.PI;
  const kidC=(t,b)=>GKOUT(t,b||0x2a3a5a,{shoe:0xf0f0f0});
  const night={hemi:.62,sun:.22},day={hemi:1,sun:.6};
  /* 계절 하늘이 덮어쓰지 않게 이 장면의 바깥색을 매번 다시 칠한다 */
  const run=(k,f)=>{k.o.tick=T=>{scene.background.setHex(k.o.bg);scene.fog.color.setHex(k.o.bg);if(f)f(T);for(const g of k.ticks||[])g(T)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  /* 바닥에 놓는 종이 상자 더미 */
  const crates=(k,x,z,n)=>{for(let i=0;i<n;i++){const r=i%3,c=Math.floor(i/3);k.B(.9,.7,.8,[0xb08a5a,0xcfb07a,0x9a7440][(i+c)%3],x+r*.95-(c%2)*.2,.36+c*.72,z,{ns:c>0})}};
  const car=(k,x,z,col,lights)=>{const {B,M,root}=k;B(2.8,1,1.4,col,x,.75,z);B(1.8,.8,1.3,col,x-.2,1.6,z,{ns:true});B(.06,.5,1.1,0x9ac8e8,x+.72,1.62,z,{ns:true});for(const dx of[-.9,.9])for(const dz of[-.72,.72])M(new THREE.CylinderGeometry(.3,.3,.18,12),0x15151c,x+dx,.3,z+dz).rotation.x=PI/2;
    if(lights)for(const dz of[-.45,.45])glow(.06,.18,.26,0xfff2b0,x+1.43,.8,z+dz,root)};
  const rain=(k,n,w,d,h)=>{const l=[];for(let i=0;i<n;i++)l.push([glow(.015,.34,.015,0x8ab0d8,0,0,0,k.root),(rnd(i+1)-.5)*w,(rnd(i+201)-.5)*d,rnd(i+401)]);return T=>{for(const [m,x,z,ph] of l)m.position.set(x,h-((T*1.7+ph)%1)*h,z)}};
  /* 아이가 그린 그림 (open: 방문이 열려 있다) */
  const drawing=(k,x,y,z,w,open)=>{k.B(w+.22,w*.72+.22,.08,0x6a4a2a,x,y,z,{ns:true});canvasPlane(w,w*.72,500,360,(c,cw,ch)=>{
    c.fillStyle='#fdf8ec';c.fillRect(0,0,cw,ch);c.lineWidth=9;c.lineCap='round';c.lineJoin='round';
    if(open){c.fillStyle='#ffd23a';c.beginPath();c.arc(430,70,34,0,7);c.fill()}
    c.strokeStyle='#c85a3a';c.strokeRect(80,130,320,190);c.beginPath();c.moveTo(60,135);c.lineTo(240,40);c.lineTo(420,135);c.stroke();
    c.strokeStyle='#3a5a9a';
    if(open){c.fillStyle='#fff0a8';c.fillRect(200,190,80,130);c.strokeRect(200,190,80,130);c.beginPath();c.moveTo(280,190);c.lineTo(326,172);c.lineTo(326,338);c.lineTo(280,320);c.stroke()}
    else{c.fillStyle='#7a5a3a';c.fillRect(200,190,80,130);c.strokeRect(200,190,80,130);c.fillStyle='#222';c.beginPath();c.arc(262,258,7,0,7);c.fill()}
    const kx=open?240:130;c.strokeStyle='#222';c.beginPath();c.arc(kx,225,19,0,7);c.moveTo(kx,244);c.lineTo(kx,290);c.moveTo(kx-24,262);c.lineTo(kx+24,262);c.moveTo(kx,290);c.lineTo(kx-18,318);c.moveTo(kx,290);c.lineTo(kx+18,318);c.stroke();
    c.beginPath();c.arc(kx,230,8,open?0.2:PI+.2,open?PI-.2:2*PI-.2);c.stroke();
  },k.root,x,y,z+.07)};

  /* ============ 🚔 경찰관 ============ */
  (function(){   // 1) 밤의 편의점 앞 · 가방을 안은 소년
    const k=GK('ep_pol_boy',16,11,5,0x5a5a62,0x2a3048,0x1a2238,'concrete',{pos:[9,5.2,9],look:[0,1.2,-.8]},night,0x0b1020,{x:1.2,y:0,z:1,yaw:-PI*.55});const {B,root,zb}=k;
    B(9,3.4,.2,0xf4f4f0,-1.6,1.7,zb+.2);glow(8.2,2.2,.06,0xfff2c8,-1.6,1.5,zb+.34,root);for(let i=0;i<5;i++)B(.08,2.2,.1,0x3a8a6a,-5.7+i*2.05,1.5,zb+.4,{ns:true});
    for(let r=0;r<3;r++)for(let i=0;i<14;i++)B(.34,.34,.1,[0xd84a4a,0x4a8ad8,0xe8b83a,0x4aa86a][(i+r)%4],-5.4+i*.56,.8+r*.62,zb+.38,{ns:true});
    k.sign('24시 편의점',-1.6,3.9,zb+.34,7,.9,'#fff','#2a8a6a');
    B(.9,.8,.9,0xd8d8e0,4.2,.4,-1.4);B(.9,.1,.9,0x3a8a6a,4.2,.84,-1.4,{ns:true});
    k.npc(-.5,.9,PI*.45,'idle',true,14,kidC(0x4a4a58));B(.5,.6,.35,0xc84a3a,-.45,.78,1.2);for(let i=0;i<4;i++)B(.26,.02,.18,0xf8f8f0,-.9+i*.34,.07,1.8+(i%2)*.3,{ns:true});
    const L=k.lamp(-1.6,3,zb+2,0xfff0c0,1.1,13);lampIn(root,6.2,1.8);k.lamp(6.4,3.2,1.8,0xfff2b0,.7,9);
    run(k,T=>{L.intensity=1.05+Math.sin(T*9)*.05});
  })();
  (function(){   // 2) 과장실 · 지도에 줄을 이은 자료와 덮인 서류
    const k=GK('ep_pol_chief',14,10,4.2,0x6a5a46,0xd8d0c0,0x4a3a2a,'wood',{pos:[8.6,5,8.4],look:[0,1.3,-1]},{hemi:.75,sun:.3},0x3a342c,{x:.9,y:0,z:1.3,yaw:PI});const {B,root,zb}=k;
    canvasPlane(5,2.4,500,240,(c,cw,ch)=>{c.fillStyle='#c8a878';c.fillRect(0,0,cw,ch);c.strokeStyle='#8a7a5a';c.lineWidth=4;for(let i=0;i<8;i++){c.beginPath();c.moveTo(i*70,0);c.lineTo(i*70+30,ch);c.stroke()}const p=[[70,60],[190,150],[300,70],[420,160],[250,200]];c.strokeStyle='#d83a3a';c.lineWidth=3;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();for(const [x,y] of p){c.fillStyle='#fff';c.fillRect(x-22,y-28,44,52);c.fillStyle='#555';c.fillRect(x-16,y-22,32,28);c.fillStyle='#d83a3a';c.beginPath();c.arc(x,y-28,7,0,7);c.fill()}},root,-2.6,2.3,zb+.1);
    k.sign('형 사 과 장',3.6,3.4,zb+.1,3,.6,'#fff','#2a3a6a');for(let i=0;i<9;i++)B(2.6,.1,.08,0xf0ece0,3.6,1.4+i*.18,zb+.1,{ns:true});
    k.desk(.9,-.9,3,1.2,0x5a3a22);k.chair(.9,-2,0x2a2a30);k.npc(.9,-2,0,'sit',true,54,GKSUIT(0x3a3a46));B(.9,.14,.7,0x3a5a9a,.5,.9,-.75);B(.7,.1,.5,0xf4f0e0,1.7,.88,-.7,{ns:true});k.sign('과장',1.9,.95,-.32,.7,.22,'#222','#d8b84a');
    k.shelf(-5.8,-1.4,2.6,2.4,4,PI/2);k.flag(6,-3.8,'#fff','#c83a3a');k.plant(5.8,2.4,1);k.lamp(0,3.8,0,0xfff0d8,.7,12);run(k);
  })();
  (function(){   // 3) 한밤의 창고 · 훔친 물건과 아이들, 경광등
    const k=GK('ep_pol_hideout',18,12,5.4,0x4a4a50,0x3a3a42,0x24242a,'concrete',{pos:[10.4,6,10],look:[0,1.1,-.8]},{hemi:.7,sun:.22},0x07090f,{x:1.2,y:0,z:1.6,yaw:PI+.5});const {B,root,zb}=k;
    crates(k,-7,zb+.8,9);crates(k,3,zb+.8,6);crates(k,-7.4,1.2,3);
    for(const [x,col] of[[-3.4,0x6a5a8a],[-2,0x4a6a8a],[-.6,0x8a5a4a]]){B(1.2,.1,1.6,col,x,.07,zb+2.2,{ns:true});k.npc(x,zb+2.2,0,'sit',x!==-2,x===-2?9:11,kidC([0x8a8a92,0x5a6a5a,0x9a6a5a][Math.round((x+3.4)/1.4)]))}
    k.npc(3.6,-1.2,-PI*.4,'idle',true,41,GKOUT(0x1a1a1a,0x2a2a2a,{jacket:0x3a2a22}));k.npc(5,-.4,-PI*.6,'idle',true,29,GKOUT(0x2a2a2a,0x1a1a1a,{jacket:0x22222a,cap:0x111111}));
    car(k,6,2.6,0x5a5a66,true);
    B(.1,4,2.6,0x0a0c14,8.8,2,-1.6,{ns:true});
    B(.5,.1,.5,0x222228,0,5,-1,{ns:true});glow(.3,.1,.3,0xffe0a0,0,4.9,-1,root);k.lamp(0,4.4,-1,0xffd890,.8,15);
    const R=k.lamp(-8,2.4,3,0xff2a2a,0,16),Bl=k.lamp(8,2.4,4,0x2a6aff,0,16),r=glow(.4,.2,.4,0xff2a2a,-8.2,2.4,3,root),b=glow(.4,.2,.4,0x2a6aff,-8.2,2.8,3,root);
    run(k,T=>{const on=Math.sin(T*7)>0;R.intensity=on?1.6:.1;Bl.intensity=on?.1:1.6;r.visible=on;b.visible=!on});
  })();
  (function(){   // 4) 아침의 파출소 · 집으로 돌아가는 아이들, 책상 위 캔커피
    const k=GK('ep_pol_home',16,11,4.4,0xb8a888,0xf0ece0,0x2a4a7a,'wood',{pos:[9,5.4,9],look:[0,1.1,-.8]},day,0xf4ecd8,{x:.2,y:0,z:1.4,yaw:.3});const {B,M,root,zb}=k;
    k.sign('아이들이 안전한 동네 · ○○파출소',0,3.7,zb+.1,8,.6,'#fff','#2a4a7a');k.win(-5,2.2,zb+.1,3,1.8,0xffe8b0);k.win(5,2.2,zb+.1,3,1.8,0xffe8b0);
    k.desk(-3.6,-.6,2.8,1,0x8a6a4a,true);M(new THREE.CylinderGeometry(.09,.09,.26,12),0x7a4a2a,-2.9,.95,-.4);k.desk(4.4,-2,2.6,1,0x8a6a4a,true);
    k.npc(-1.4,.7,.2,'idle',true,14,kidC(0x4a7ac8));
    k.npc(2.2,-1.2,0,'wave',false,38,GKOUT(0xd8a8a0,0x5a4a4a));k.npc(3,-1,0,'idle',true,9,kidC(0xe8b84a));k.npc(4.6,.6,-.4,'wave',true,43,GKOUT(0x6a8a6a,0x3a3a46));k.npc(5.4,.9,-.4,'idle',false,11,kidC(0xd86a8a));
    k.npc(-5.2,.8,.5,'wave',true,45,GKCOP());k.npc(-3.6,-1.7,0,'idle',false,28,GKCOP());
    k.plant(-7,2.6,1.2);k.plant(7,-3.6,1.2);k.lamp(0,4,1,0xfff0c8,.7,14);run(k);
  })();
  (function(){   // 5) 비 오는 밤 · 비어 버린 창고
    const k=GK('ep_pol_empty',17,11,5,0x3a3e48,0x2a2e3a,0x1a1e28,'concrete',{pos:[9.6,5.8,9.6],look:[0,1,-.8]},{hemi:.7,sun:.22},0x080c16,{x:0,y:0,z:1.2,yaw:PI*.8});const {B,root,zb}=k;
    B(3,3.6,.08,0x0a0e18,2.6,1.8,zb+.12,{ns:true});B(.14,3.6,1.5,0x4a4a56,4.2,1.8,zb+.8);
    crates(k,-6.6,zb+.8,5);B(.9,.7,.8,0xb08a5a,-1.6,.4,-.4).rotation.set(0,.5,1.57);
    for(const x of[-3.4,-1.8])B(1.2,.1,1.6,0x5a4a6a,x,.07,zb+2.4,{ns:true});B(.3,.26,.3,0xd8c8a8,-2.6,.2,zb+3.2,{ns:true});
    for(let i=0;i<7;i++)B(.3,.02,.2,0xe8e8e0,-.4+(i%4)*.7,.07,.2+(i%3)*.6,{ns:true});
    run(k,rain(k,90,15,9,5));k.lamp(2.6,2.6,zb+1.4,0x6a8ac8,.8,10);k.lamp(-3,3.8,1,0x8a98b8,.5,12);
  })();

})();
