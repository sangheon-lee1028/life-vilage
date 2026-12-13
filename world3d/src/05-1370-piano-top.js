/* ===== 피아니스트 장면 5개: 음대 연습실 복도(1~2) · 호텔 라운지 연주(1~2) · 호숫가 야외 클래식 축제(4~5) · 세계 오케스트라 협연(4~5) · 세계적 피아니스트 시상(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const TUX=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x14141a});
  const GOWN=(c)=>GKOUT(c||0x14141a,c||0x14141a,{skirt:true});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  /* 그랜드 피아노(뚜껑 열림) */
  const grand=(k,x,z,ry,s)=>{s=s||1;const g=grp(k,x,0,z,ry);const b=Bx(g);b(1.6*s,.5*s,2.2*s,0x0a0a0e,0,.95*s,0);b(1.6*s,.05,2.1*s,0x14141a,.1,1.6*s,-.1,{ns:true}).rotation.z=-.5;for(const [dx,dz] of[[-.6,.8],[.6,.8],[0,-.9]])b(.14,.7*s,.14,0x0a0a0e,dx*s,.35*s,dz*s,{ns:true});b(1.5*s,.06,.36*s,0xf4f4f4,0,1.15*s,1.2*s,{ns:true});for(let i=0;i<10;i++)b(.06,.07,.2*s,0x14141a,-.65*s+i*.15*s,1.19*s,1.12*s,{ns:true});b(.8*s,.5*s,.4*s,0x0a0a0e,0,.25*s,1.8*s);return g};
  const upright=(k,x,z,ry,c)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(1.5,1.3,.6,c||0x3a2418,0,.65,0);b(1.5,.06,.3,0xf4f4f4,0,.8,.4,{ns:true});return g};
  /* 떠오르는 음표 */
  const notes=(k,n,x,y,z,w,col)=>{const ns=[];for(let i=0;i<n;i++){const m=canvasPlane(.5,.6,50,60,(c,cw,ch)=>{c.fillStyle=col||'#14141a';c.font='bold 52px serif';c.textAlign='center';c.fillText(['♪','♫','♩','♬'][i%4],cw/2,50)},k.root,x,y,z);ns.push([m,i])}k.ticks.push((T)=>ns.forEach(([m,i])=>{const u=((T*.25+i/n)%1);m.position.set(x+Math.sin(i*2.3+T*.8)*w,y+u*4,z+Math.cos(i*1.7)*.8);m.visible=u<.9}))};

  /* ===== 🎼 1~2단계: 음대 연습실 복도 — 작은 방마다 업라이트 피아노 ===== */
  (function(){
    const k=init(GK('piano_practice_hall',20,14,5,0xb8a888,0xeae4d8,0x6a5a4a,'wood',{pos:[10,6,9],look:[0,1.2,-2]},{hemi:.95,sun:.45},0xeae4d8));const{B,M,zb}=k;
    for(let i=0;i<4;i++){const x=-6.6+i*4.4;B(.15,3.2,4,0xd8d0c0,x-2.2,1.6,-4.6);upright(k,x,zb+.8,0,[0x3a2418,0x14141a,0x5a3a22,0x2a1a10][i]);k.chair(x,zb+1.8,0x3a3a46);k.npc(x,zb+1.8,PI,'sit',i%2===0,20+i,GKOUT(PAL[i+1],0x2a2a38));G(1.6,.5,.04,0x14141a,x,2.8,zb+.2,k.root);k.sign((101+i)+'호',x,2.8,zb+.24,1.2,.4,'#fff','#14141a',22)}
    B(.3,.3,.3,0x8a6a3a,-6.6,1.5,zb+.6);const met=grp(k,-6.6,1.65,zb+.6);Bx(met)(.04,.4,.04,0xd8b84a,0,.2,0,{ns:true});
    for(let i=0;i<3;i++)k.npc(-5+i*4,2,i%2?PI/2:-PI/2,'idle',i%2===0,21+i,GKOUT(PAL[(i+4)%8],0x2a2a38));
    for(let i=0;i<5;i++)B(.5,.04+i*.02,.7,0xf4f0e0,6,.04+i*.05,3,{ns:true});
    notes(k,10,0,1.6,-4,6);
    k.lamp(0,4,0,0xfff0d8,.9,16);
    k.ticks.push((T)=>{met.rotation.z=Math.sin(T*4)*.5});
    GFIN(k);
  })();

  /* ===== 🍸 1~2단계: 호텔 라운지 연주 — 손님 몇 명이 차를 마시며 듣는다 ===== */
  (function(){
    const k=init(GK('piano_lounge_gig',20,14,5,0x5a3a2a,0x2a2024,0xb8944a,'carpet',{pos:[10,5.6,9],look:[0,1.2,-1.8]},{hemi:.6,sun:.3},0x1a1214));const{B,M,zb}=k;
    grand(k,-3,-3,.5,.9);k.chair(-2.4,-1.7,0x14141a);k.npc(-2.4,-1.7,PI+.5,'sit',false,23,GOWN(0x3a1a4a));
    for(const [x,z] of[[2,-2],[5,-1],[2,2],[5.4,2.4],[-1,2.6]]){k.M(new THREE.CylinderGeometry(.5,.5,.06,14),0x14100a,x,.75,z);k.M(new THREE.CylinderGeometry(.06,.06,.75,8),0xb8944a,x,.37,z);k.M(new THREE.CylinderGeometry(.06,.05,.2,8),0xffe8a0,x+.2,.88,z);k.M(new THREE.CylinderGeometry(.06,.05,.2,8),0xffe8a0,x-.2,.88,z)}
    [[2.8,-2],[1.2,-2],[5,-.2],[2.8,2],[6.2,2.4],[-1.8,2.6]].forEach(([x,z],i)=>{k.chair(x,z,0x6a2a2a);k.npc(x,z,face(x,z,-3,-3),'sit',i%2===0,30+i*6,i%2?SUIT(0x2a2a3a,PAL[i]):DRESS(PAL[(i+3)%8]))});
    B(4,1.1,1,0x3a2418,6,.55,zb+1);for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.08,.08,.4,8),PAL[i],4.4+i*.4,1.8,zb+.5);k.npc(6,zb+.3,0,'idle',true,34,GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a}));
    k.sign('Lobby Lounge · Live Piano 19:00',-3,3.6,zb+.2,6,.6,'#ffe27a','#2a2024',26);
    for(let i=0;i<3;i++)G(.5,.3,.5,0xffd8a0,-4+i*4,4.6,-1,k.root);k.lamp(-3,3,-2,0xffd8a0,1.1,10);
    notes(k,8,-3,1.6,-2.4,1.6,'#ffe27a');
    GFIN(k);
  })();

  /* ===== 🌅 4~5단계: 호숫가 야외 클래식 축제 — 잔디밭 수천 명, 조개 무대, 불꽃 ===== */
  (function(){
    const k=init(GK('piano_open_air',50,34,20,0x5a8a3a,0x2a3a6a,0x3a5a2a,'grass',{pos:[27,14,26],look:[0,3,-6]},{hemi:.8,sun:.5},0x2a3a6a));const{B,M,zb}=k;
    canvasPlane(49,19,980,380,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2050');g.addColorStop(.6,'#e8705a');g.addColorStop(1,'#f4b870');c.fillStyle=g;c.fillRect(0,0,w,h)},k.root,0,9.6,zb+.15);
    B(50,.06,8,0x3a7ab8,0,.04,zb+5,{ns:true});
    const shell=new THREE.Mesh(new THREE.SphereGeometry(9,24,12,0,PI,0,PI/2),new THREE.MeshLambertMaterial({color:0xf4f0e8,side:THREE.DoubleSide}));shell.rotation.y=PI;shell.position.set(0,0,-6);shell.scale.set(1.2,1.1,.8);k.root.add(shell);
    B(22,1,9,0x3a2a1a,0,.5,-6);for(let i=0;i<10;i++)G(.3,.3,.3,0xffe8a0,-9+i*2,9.4-Math.abs(i-4.5)*.3,-6.4,k.root);
    grand(k,0,-4,PI*.15,1.2);k.chair(.6,-2.4,0x14141a);const me=k.npc(.6,-2.4,PI+.45,'sit',true,40,TUX());if(me&&me.g)me.g.position.y+=1;
    const orch=[];for(let r=0;r<3;r++)for(let c=0;c<12;c++){const a=PI*(.15+.7*c/11),rad=5+r*1.4;orch.push({x:Math.cos(a+PI)*rad*-1,y:1,z:-6-Math.sin(a)*rad*.5+1,yaw:0,top:0x14141a,bottom:0x14141a})}PEOPLE(k,orch,{anim:'still'});
    const lawn=[];for(let r=0;r<8;r++)for(let c=0;c<22;c++)lawn.push({x:-21+c*2+(r%2),z:3+r*1.6,yaw:PI,top:PAL[(c*3+r*5)%8],bottom:[0x2a2a38,0x3a4256,0xf4f4f6][(c+r)%3],ph:c*.4+r});PEOPLE(k,lawn,{anim:'cheer'});
    for(let i=0;i<12;i++)B(2,.04,1.6,PAL[i%8],-20+i*3.6,.04,3.8+((i*3)%4)*3,{ns:true});
    const fw=[];for(let b=0;b<4;b++){const cx=-15+b*10,cy=14+(b%2)*2;for(let i=0;i<26;i++){const a=Math.random()*PI*2,e=Math.acos(2*Math.random()-1);fw.push([G(.26,.26,.26,PAL[(i+b*2)%8],cx,cy,zb+4,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    k.sign('LAKESIDE CLASSIC FESTIVAL · 피아니스트 ○○○',0,12,-6.6,14,1.2,'#14141a','#f4f0e8',40);
    notes(k,16,0,3,-3,7,'#ffe27a');k.lamp(0,8,-4,0xffe0b0,1.6,30);
    k.ticks.push((T)=>fw.forEach(([m,cx,cy,d,b])=>{const u=(((T+b*.9)%3.6)/3.6),v=Math.min(1,u/.7);m.visible=u<.85;m.position.set(cx+d[0]*5*v,cy+d[1]*5*v-v*v*2.5,zb+4+d[2]*5*v)}));
    GFIN(k);
  })();

  /* ===== 🎻 4~5단계: 세계 오케스트라 협연 — 파이프오르간 벽, 3층 발코니 만석, 지휘봉 ===== */
  (function(){
    const k=init(GK('piano_symphony',44,32,18,0x6a3a24,0x3a1a14,0xd8b84a,'wood',{pos:[24,13,24],look:[0,4,-6]},{hemi:.85,sun:.35},0x1a0e0a));const{B,M,zb}=k;
    for(let i=0;i<40;i++){const h=4+Math.abs(Math.sin(i*.4))*7+(i%3);B(.6,h,.6,0xd8c890,-12+i*.62,8+h/2,zb+.8,{ns:true})}B(26,8,1,0x5a2a1a,0,4,zb+.6);
    B(30,1.2,12,0x8a5a32,0,.6,-8);
    grand(k,0,-3.4,PI,1.3);k.chair(0,-5.4,0x14141a);const me=k.npc(0,-5.4,0,'sit',false,38,GOWN(0xc8102a));if(me&&me.g)me.g.position.y+=1.2;
    const orch=[];for(let r=0;r<4;r++){const n=10+r*3;for(let c=0;c<n;c++){const a=PI*(.08+.84*c/(n-1)),rad=4+r*1.8;orch.push({x:Math.cos(a)*rad,y:1.2+r*.4,z:-6-Math.sin(a)*rad*.6,yaw:0,top:0x14141a,bottom:0x14141a})}}PEOPLE(k,orch,{anim:'still'});
    const bows=[];orch.forEach((p,i)=>{if(i%2===0)bows.push(G(.04,.04,.8,0xe8e0d0,p.x+.3,p.y+1.2,p.z+.2,k.root))});
    const cond=k.npc(-4,-2.4,PI*.75,'wave',true,62,TUX());if(cond&&cond.g)cond.g.position.y+=1.2;const baton=G(.04,.04,.6,0xffffff,-3.6,3.1,-2.2,k.root);
    for(let f=0;f<3;f++){const y=f*3.4;for(const s of[-1,1]){const x=s*(20.2-f*.3);B(3,.5,20,0x6a2a1a,x,y+3,0,{ns:true});B(.2,1,20,0xd8b84a,x-s*1.5,y+3.7,0,{ns:true});const l=[];for(let c=0;c<12;c++)l.push({x:x+s*.4,y:y+3.2,z:-8.6+c*1.6,yaw:-s*PI/2,top:PAL[(c*5+f+(s>0?3:0))%8],bottom:0x14141a});PEOPLE(k,l,{anim:'still'})}}
    const floor=[];for(let r=0;r<5;r++)for(let c=0;c<18;c++)floor.push({x:-17+c*2,z:2+r*1.4,yaw:PI,top:PAL[(c*3+r)%8],bottom:0x14141a});PEOPLE(k,floor,{anim:'still'});
    for(let i=0;i<5;i++){const x=-14+i*7;k.M(new THREE.SphereGeometry(1.1,10,8),0xfff4d8,x,16,2,0x8a7a40);k.lamp(x,15,2,0xffe8c0,.5,18)}
    k.sign('WORLD PHILHARMONIC · 협연 ○○○',0,17,zb+.6,16,1.2,'#ffe27a','#3a1a14',44);
    notes(k,18,0,3.4,-4,8,'#ffe27a');
    k.ticks.push((T)=>{bows.forEach((b,i)=>{b.rotation.y=Math.sin(T*4+i)*.5});baton.rotation.z=Math.sin(T*3)*.8;baton.position.y=3.1+Math.sin(T*3)*.2});
    GFIN(k);
  })();

  /* ===== 🏆 5단계 전용: 세계적 피아니스트 시상 — 금빛 트로피, 기립 박수, 꽃잎 비 ===== */
  (function(){
    const k=init(GK('piano_award',40,28,16,0x14141a,0x0a0a12,0xd8b84a,'carpet',{pos:[22,11,21],look:[0,3.4,-5]},{hemi:.7,sun:.3},0x05050a));const{B,M,zb}=k;
    B(30,10,.3,0x05050a,0,6,zb+.3,{ns:true});canvasPlane(28,9,1400,450,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,40,w/2,h/2,w/2);g.addColorStop(0,'#6a4a10');g.addColorStop(1,'#08060a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 70px serif';c.textAlign='center';c.fillText('WORLD MUSIC AWARDS',w/2,110);c.fillStyle='#fff';c.font='bold 110px serif';c.fillText('Best Pianist of the Year',w/2,260);c.fillStyle='#ffe27a';c.font='bold 80px sans-serif';c.fillText('○ ○ ○',w/2,380)},k.root,0,6,zb+.48);
    B(18,1.2,8,0x2a1a10,0,.6,-6);B(18.2,.1,8.2,0xd8b84a,0,1.22,-6,{ns:true});B(4,.06,16,0x8a1a2a,0,1.26,-3,{ns:true});
    grand(k,-6,-7,.3,1);
    const me=k.npc(0,-5.4,0,'wave',true,42,TUX());if(me&&me.g)me.g.position.y=1.2;
    const tro=grp(k,1,1.2,-5.4);Bx(tro)(.5,.3,.5,0x14141a,0,1.5,0,{ns:true});const cup=new THREE.Mesh(new THREE.CylinderGeometry(.4,.2,.8,16),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a5010}));cup.position.y=2.1;tro.add(cup);
    for(const x of[-3,3]){const p=k.npc(x,-6.4,face(x,-6.4,0,-5.4),'cheers',x<0,55,x<0?SUIT(0x14141a,0xd8b84a):GOWN(0xd8b84a));if(p&&p.g)p.g.position.y=1.2}
    const aud=[];for(let r=0;r<7;r++)for(let c=0;c<20;c++)aud.push({x:-19+c*2+(r%2)*.6,y:r*.25,z:1+r*1.5,yaw:PI,top:[0x14141a,0xf4f4f6,0x8a1a2a,0xd8b84a,0x3a3a4a][(c+r)%5],bottom:0x14141a,ph:c*.3+r*.8});PEOPLE(k,aud,{anim:'cheer'});for(let r=0;r<7;r++)B(40,.25*r+.1,1.5,0x2a1a1a,0,(.25*r)/2,1+r*1.5,{ns:true});
    const petals=[];for(let i=0;i<90;i++)petals.push(G(.18,.03,.14,[0xff8ab0,0xffd23f,0xffffff,0xe8403a][i%4],0,0,0,k.root));
    const bm=[];for(let i=0;i<4;i++)bm.push(GBEAM(k,-6+i*4,14,-5.4,0xfff0c8,13,1.4));const sp=k.lamp(0,8,-5,0xffe8b0,2,14);
    k.ticks.push((T)=>{petals.forEach((p,i)=>{const u=((T*.18+i/90)%1),a=i*2.39,r=1+(i%9)*1.6;p.position.set(Math.cos(a)*r+Math.sin(T+i)*.5,14-u*13,-2+Math.sin(a)*r*.5);p.rotation.set(T*2+i,T+i,i)});tro.rotation.y=T*.6;bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.25})});
    GFIN(k);
  })();
})();
