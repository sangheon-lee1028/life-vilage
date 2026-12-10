/* ===== 🎬 특별 에피소드 전용 장면 5곳: 판사 「아이의 한마디」 — 에피소드가 나올 때만 만든다 ===== */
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

  /* ============ ⚖️ 판사 ============ */
  const office=(key,wall,env,bg,cam,spot)=>{const k=GK(key,14,10,4.4,0x5a3a26,wall,0x3a2416,'wood',cam||{pos:[8.4,5,8.4],look:[0,1.4,-1.2]},env,bg,spot);
    k.shelf(-5.8,-1.2,3.4,2.8,5,PI/2);k.desk(.2,-1.2,3.2,1.3,0x4a2a16);k.chair(.2,-2.4,0x3a1a14);B2(k);return k};
  const B2=k=>{k.B(.5,.06,.3,0x8a5a2a,-1,.86,-1);k.B(.14,.14,.34,0x6a3a1a,-1,.98,-1,{ns:true});for(let i=0;i<4;i++)k.B(.6,.09,.44,0xe8dcc0,1.2,.86+i*.1,-1.3+(i%2)*.05,{ns:true})};
  (function(){   // 1) 밤의 판사실 · 아이가 두고 간 그림
    const k=office('ep_jdg_drawing',0x4a4438,night,0x0c0e18,null,{x:1.9,y:0,z:.4,yaw:PI+.45});const {B,root,zb}=k;
    drawing(k,0,2.5,zb+.1,2.8,false);k.win(4.8,2.4,zb+.1,2,1.8,0x16213c);glow(.34,.34,.05,0xf4f0d0,5.2,2.9,zb+.22,root);
    B(.06,.5,.06,0xc8a84a,-.6,1.07,-1.5,{ns:true});B(.5,.16,.3,0x2a6a4a,-.6,1.38,-1.5,{ns:true});glow(.4,.04,.22,0xffe8a0,-.6,1.28,-1.5,root);
    const L=k.lamp(-.6,1.8,-1,0xffd890,1.2,8);k.lamp(0,3.2,zb+1.2,0xfff0d8,.5,6);run(k,T=>{L.intensity=1.15+Math.sin(T*2.2)*.06});
  })();
  (function(){   // 2) 판사실 · 화환과 상자, 울리는 전화
    const k=office('ep_jdg_pressure',0x7a6e58,{hemi:.7,sun:.25},0x6a6050,null,{x:-1.2,y:0,z:1,yaw:PI*.5+.3});const {B,M,root,zb}=k;
    for(const x of[3.4,5.4]){B(.1,1.4,.1,0x5a8a4a,x,.7,zb+.9,{ns:true});M(new THREE.TorusGeometry(.72,.22,8,20),0x3a8a4a,x,2.05,zb+.9);for(let i=0;i<14;i++){const a=i*PI/7;M(new THREE.SphereGeometry(.13,8,6),[0xffffff,0xf4c8d8,0xf4e08a][i%3],x+Math.cos(a)*.72,2.05+Math.sin(a)*.72,zb+1.1)}k.sign('謹 呈',x,1.05,zb+1,.5,.9,'#222','#fff',34)}
    for(const [x,y,z,c] of[[3.2,.3,.2,0xc83a3a],[4.1,.3,.5,0x2a4a8a],[3.6,.86,.3,0xd8a83a],[5,.3,-.4,0x3a6a4a]]){B(.8,.54,.7,c,x,y,z);B(.12,.56,.72,0xf4e8c8,x,y,z,{ns:true})}
    k.npc(2.4,1.6,-PI*.6,'idle',true,63,GKSUIT(0x4a4a52));
    B(.5,.18,.4,0x15151c,-.5,.91,-1.2);const p=glow(.1,.05,.1,0xff3a3a,-.34,1.03,-1.06,root),h=B(.46,.1,.14,0x2a2a32,-.5,1.05,-1.28,{ns:true});
    k.lamp(0,3.8,0,0xfff0d8,.6,12);run(k,T=>{const ring=(T%2.4)<1.4;p.visible=ring&&Math.sin(T*16)>0;h.rotation.z=ring?Math.sin(T*40)*.08:0});
  })();
  (function(){   // 3) 가정법원 법정 · 선고의 날
    const k=GK('ep_jdg_court',18,13,5.6,0x7a5a3a,0xd8ccb4,0x5a3a22,'wood',{pos:[10,7,11],look:[0,1.4,-1.4]},{hemi:.8,sun:.35},0xcfc4b0,{x:0,y:.7,z:-3.6,yaw:0,h:1.72});const {B,root,zb}=k;
    B(8,.7,2.4,0x6a4426,0,.35,-4);B(5,1.1,.4,0x5a3418,0,1.25,-2.9);B(5.2,.12,.6,0x8a5a2a,0,1.86,-2.9,{ns:true});B(1.2,2.2,.2,0x3a1a14,0,1.8,-4.3);B(1,.2,.9,0x3a1a14,0,1.28,-3.9,{ns:true});
    k.sign('가 정 법 원',0,4.4,zb+.1,4.4,.8,'#f4e8c8','#4a2a16');B(2.2,2.2,.1,0xc8a84a,0,3,zb+.08,{ns:true});k.sign('⚖',0,3,zb+.16,1.7,1.7,'#4a2a16','#c8a84a',120);
    for(const x of[-4.6,4.6]){B(3.6,.1,1.1,0x6a4426,x,.86,.2);B(3.6,.8,.1,0x5a3418,x,.42,.7,{ns:true})}
    for(let i=0;i<4;i++)k.npc(3.5+i*.75,-.5,0+PI,'sit',i!==2,40+i*5,GKSUIT([0x1a1a2a,0x2a2a3a][i%2]));k.npc(6.2,.9,PI+.3,'sit',true,47,GKSUIT(0x14141a));
    k.npc(-4.4,-.5,PI,'sit',false,36,GKOUT(0xb8a8a0,0x4a4048));k.npc(-5.6,-.5,PI,'sit',false,44,GKSUIT(0x3a3a46));
    for(let r=0;r<2;r++)for(let i=0;i<9;i++)if(i!==4)k.npc(-6+i*1.5,2.8+r*1.4,PI,'sit',(i+r)%2===0,28+((i*7+r*11)%32),GKOUT([0x8a8a92,0x5a6a7a,0x9a8a6a,0x6a5a6a][(i+r)%4],0x3a3a46));
    k.npc(-7.4,-2.6,PI*.4,'idle',true,38,GKCOP());k.lamp(0,5,-2,0xfff0d0,.7,14);run(k);
  })();
  (function(){   // 4) 활짝 열린 방문 · 새 그림이 온 아침
    const k=office('ep_jdg_open',0xf0e8d4,day,0xf8f0d8,null,{x:1.9,y:0,z:.6,yaw:.35});const {B,M,root,zb}=k;
    drawing(k,0,2.5,zb+.1,2.8,true);k.win(4.8,2.4,zb+.1,2.2,2,0xbfe4ff);glow(.5,.5,.05,0xfff2a8,5.2,3,zb+.22,root);
    for(const [x,c] of[[-1.2,0xff8aa8],[-.8,0xffd23a],[-1,0xffffff]]){M(new THREE.SphereGeometry(.14,8,6),c,x,1.35+(x===-1?.14:0),-1.6);B(.03,.4,.03,0x3a8a4a,x,1.1,-1.6,{ns:true})}B(.34,.3,.34,0x6a9ac8,-1,.97,-1.6);
    k.npc(3.4,1,-.3,'wave',false,8,kidC(0xffb84a,0x5a7ab8));k.npc(4.4,.6,-.3,'idle',false,36,GKOUT(0xd8c0a8,0x5a4a5a));k.plant(5.8,2.6,1.2);k.lamp(2,3.6,1,0xfff0c0,.8,12);run(k);
  })();
  (function(){   // 5) 비 오는 창 · 서랍에 넣은 그림
    const k=office('ep_jdg_rain',0x4a4e58,{hemi:.6,sun:.2},0x161c2a,null,{x:1.8,y:0,z:-.2,yaw:PI-.2});const {B,root,zb}=k;
    k.win(3.6,2.4,zb+.1,3,2.2,0x2a3a56);
    const drops=[];for(let i=0;i<40;i++)drops.push([glow(.02,.22,.01,0xa8c8e8,0,0,0,root),2.2+((i*37)%100/100)*2.8,(i*13)%100/100]);
    B(1.2,.3,.8,0x3a2010,-.6,.55,-.4);const d=canvasPlane(.9,.62,180,124,(c,cw,ch)=>{c.fillStyle='#fdf8ec';c.fillRect(0,0,cw,ch);c.strokeStyle='#c85a3a';c.lineWidth=5;c.strokeRect(40,52,100,60);c.beginPath();c.moveTo(32,54);c.lineTo(90,14);c.lineTo(148,54);c.stroke();c.fillStyle='#7a5a3a';c.fillRect(80,72,24,40)},root,-.6,.72,-.4);d.rotation.x=-PI/2;
    k.lamp(3.6,2.6,zb+1,0x7a9ad0,.8,9);k.lamp(-1,2,.4,0xffd8a0,.5,7);
    run(k,T=>{for(const [m,x,ph] of drops)m.position.set(x,3.45-((T*.8+ph)%1)*2.1,zb+.22)});
  })();
})();
