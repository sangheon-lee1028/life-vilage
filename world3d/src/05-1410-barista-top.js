/* ===== 바리스타 장면 6개: 출근길 러시(1~2) · 로스터리(1~2) · 대회 입상(3) · 커피 엑스포 라떼아트 쇼(3~4) · 월드 챔피언십 결승(4~5) · 글로벌 1000호점(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const BAR=(c)=>GKOUT(0xf4f4f6,0x2a2a32,{jacket:c||0x5a3a22});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const machine=(k,x,z,ry)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(1.6,.8,.7,0xcfd4dc,0,1.3,0);b(1.6,.1,.7,0x8a8a94,0,1.75,0,{ns:true});for(const dx of[-.45,.45])b(.12,.25,.12,0x2a2a32,dx,.98,.25,{ns:true});return g};
  const steam=(k,arr,x,y,z,n)=>{for(let i=0;i<(n||3);i++)arr.push([G(.16,.16,.16,0xffffff,x,y,z,k.root),x,y,z,i])};
  const steamT=(arr,T)=>arr.forEach(([s,x,y,z,i],j)=>{const u=((T*.6+i/3+j*.05)%1);s.position.set(x+Math.sin(T*2+j)*.1,y+u*1.2,z);s.scale.setScalar(1-u*.8)});
  const cup=(k,x,y,z,c)=>{k.M(new THREE.CylinderGeometry(.14,.1,.24,10),c||0xffffff,x,y+.12,z);k.M(new THREE.CylinderGeometry(.12,.12,.02,10),0x8a5a2a,x,y+.25,z)};

  /* ===== ☕ 1~2단계: 출근길 아침 러시 — 줄은 길고, 영수증은 쌓인다 ===== */
  (function(){
    const k=init(GK('barista_rush',18,13,5,0xa87a52,0xf2e8d8,0x5a3a22,'wood',{pos:[9,5.6,8.5],look:[0,1.2,-1.8]},{hemi:.95,sun:.5},0xf2e8d8));const{B,M,zb}=k;
    B(10,1.1,1.2,0x5a3a22,0,.55,-3);B(10.2,.08,1.3,0x2a2a2a,0,1.14,-3,{ns:true});machine(k,-2,-3.2);machine(k,1,-3.2);B(.6,.9,.5,0x14141a,3.6,1.6,-3.2,{ns:true});
    canvasPlane(5,1.6,500,160,(c,w,h)=>{c.fillStyle='#2a1a14';c.fillRect(0,0,w,h);c.fillStyle='#f4e8d0';c.font='bold 30px sans-serif';c.fillText('아메리카노 4,500 · 라떼 5,000',20,50);c.fillText('카푸치노 5,000 · 콜드브루 5,500',20,110)},k.root,0,3.4,zb+.2);
    const st=[];steam(k,st,-2,1.9,-3);steam(k,st,1,1.9,-3);
    k.npc(-2,-4.2,0,'idle',true,23,BAR());k.npc(1,-4.2,0,'wave',false,25,BAR(0x3a5a3a));k.npc(3.6,-4.2,0,'idle',true,22,BAR());
    for(let i=0;i<8;i++)k.walk([[3.4,6],[3.4,-1.6],[2.6,-1.6],[-4,3],[-6,6]].map(p=>[p[0],p[1]]),.55,i*3.5,i%2===0,24+i*3,i%2?SUIT(PAL[i%8]===0xf4f4f6?0x2a2a3a:0x2a2a3a,PAL[i%8]):DRESS(PAL[(i+3)%8]));
    const tk=[];for(let i=0;i<8;i++)tk.push(G(.3,.4,.02,0xffffff,-4+i*.36,2.4,-2.38,k.root));
    for(let i=0;i<6;i++)cup(k,-4.4+i*.3,1.14,-2.6);
    k.lamp(0,4,-1,0xfff0d8,.9,14);
    k.ticks.push((T)=>{steamT(st,T);tk.forEach((t,i)=>{t.visible=i<2+Math.floor((T*.5)%7)})});
    GFIN(k);
  })();

  /* ===== 🫘 1~2단계: 로스터리 — 드럼 로스터가 돌고 원두가 식는다 ===== */
  (function(){
    const k=init(GK('barista_roastery',18,13,6,0x6a6a72,0xd8ccb8,0x3a2a1a,'concrete',{pos:[9,6,8.5],look:[0,1.4,-1.8]},{hemi:.95,sun:.45},0xd8ccb8));const{B,M,zb}=k;
    B(2.6,1.6,2,0x3a3a42,-2.6,.8,-2.6);const drum=k.M(new THREE.CylinderGeometry(.9,.9,1.8,16),0xb8502a,-2.6,2.2,-2.6);drum.rotation.z=PI/2;k.M(new THREE.CylinderGeometry(.3,.5,1,10),0x8a8a94,-2.6,3.6,-2.6);B(.3,1.6,.3,0x8a8a94,-2.6,4.8,-3,{ns:true});
    k.M(new THREE.CylinderGeometry(1.2,1.2,.3,20),0x8a8a94,.2,1,-2.4);const tray=grp(k,.2,1.18,-2.4);for(let i=0;i<40;i++){const a=i*2.39,r=(i%8)*.14;Bx(tray)(.1,.06,.14,0x5a3218,Math.cos(a)*r,0,Math.sin(a)*r,{ns:true})}Bx(tray)(1.8,.06,.08,0x2a2a32,0,.06,0,{ns:true});
    for(let i=0;i<8;i++){B(.8,.9,.6,0xc8a878,4+(i%4)*.85,.45+Math.floor(i/4)*.9,-3.6);k.sign('BRAZIL',4+(i%4)*.85,.5+Math.floor(i/4)*.9,-3.28,.6,.2,'#3a2a1a','#c8a878',10)}
    const smoke=[];for(let i=0;i<5;i++)smoke.push(G(.4,.4,.4,0xb8b0a8,-2.6,5.6,-3,k.root));
    k.npc(-1,-1.4,face(-1,-1.4,-2.6,-2.6),'idle',true,26,BAR(0x3a2a1a));k.npc(1.6,-1,face(1.6,-1,.2,-2.4),'wave',false,24,BAR());
    B(2,.9,.8,0x5a3a22,-5.6,.45,1);for(let i=0;i<4;i++)cup(k,-6.2+i*.4,.9,1);k.npc(-5.6,2,PI,'idle',true,38,GKOUT(0x6a8aa8,0x2a2a32));
    k.lamp(0,4.5,-1,0xffd8a0,1,14);
    k.ticks.push((T)=>{drum.rotation.y=T*2;tray.rotation.y=T*.8;smoke.forEach((s,i)=>{const u=((T*.3+i/5)%1);s.position.set(-2.6+Math.sin(T+i)*.3,5.6+u*1.6,-3);s.scale.setScalar(.5+u)})});
    GFIN(k);
  })();

  /* ===== 🥈 3단계 전용: 바리스타 대회 입상 — 시상대 위 메달, 심사위원 박수 ===== */
  (function(){
    const k=init(GK('barista_medal',24,16,7,0x3a3a44,0xf0ece4,0x8a5a2a,'concrete',{pos:[12,6.5,11],look:[0,1.8,-2.6]},{hemi:.95,sun:.45},0xf0ece4));const{B,M,zb}=k;
    k.sign('○○ 바리스타 챔피언십 · 시상식',0,5.4,zb+.2,10,.8,'#fff','#5a3a22',34);
    B(2,1.2,1.6,0xd8b84a,0,.6,-4);B(2,.8,1.6,0xcfd4dc,-2.2,.4,-4);B(2,.5,1.6,0xb87333,2.2,.25,-4);k.sign('1',0,.7,-3.18,.6,.6,'#5a3a08','#d8b84a',40);k.sign('2',-2.2,.45,-3.18,.6,.6,'#3a3a3a','#cfd4dc',40);k.sign('3',2.2,.3,-3.18,.6,.6,'#3a1a08','#b87333',40);
    lift(k.npc(-2.2,-4,0,'wave',true,26,BAR(0x5a3a22)),.8);lift(k.npc(0,-4,0,'cheers',false,29,BAR(0x3a5a3a)),1.2);lift(k.npc(2.2,-4,0,'idle',true,31,BAR(0x3a3a5a)),.5);
    const medal=k.M(new THREE.CylinderGeometry(.2,.2,.04,14),0xcfd4dc,-2.2,2.1,-3.7,0x3a3a3a);medal.rotation.x=PI/2;
    B(5,.9,1,0xf4f4f6,0,.45,1.6);for(let i=0;i<4;i++){k.chair(-1.8+i*1.2,2.6,0x5a3a22);k.npc(-1.8+i*1.2,2.6,PI,'cheers',i%2===0,40+i*5,SUIT(0x2a2a3a,PAL[i]));cup(k,-1.8+i*1.2,.9,1.4)}
    for(let i=0;i<10;i++)k.npc(-9+i*2,5,PI,i%3===0?'film':'cheers',i%2===0,22+i*3,GKOUT(PAL[i%8],0x2a2a38));
    const conf=[];for(let i=0;i<50;i++)conf.push(G(.14,.03,.1,[0xd8b84a,0xffffff,0x8a5a2a][i%3],0,0,0,k.root));
    k.ticks.push((T)=>{medal.rotation.z=Math.sin(T*2)*.4;conf.forEach((c,i)=>{const u=((T*.25+i/50)%1),a=i*2.39;c.position.set(Math.cos(a)*(1+(i%6)),6-u*6,-3+Math.sin(a)*2);c.rotation.set(T+i,T*2,i)})});
    GFIN(k);
  })();

  /* ===== 🎨 3~4단계: 커피 엑스포 라떼아트 쇼 — 대형 화면에 그려지는 라떼아트, 구름 관중 ===== */
  (function(){
    const k=init(GK('barista_expo',40,28,12,0x5a4a3a,0x2a1e18,0xd8b84a,'concrete',{pos:[22,11,20],look:[0,2.4,-4]},{hemi:.8,sun:.35},0x140e0a));const{B,M,zb}=k;
    B(16,9,.3,0x0a0a0a,0,5.4,zb+.4,{ns:true});k.M(new THREE.CylinderGeometry(3.6,3.6,.1,32),0xf4e8d0,0,5.4,zb+.6).rotation.x=PI/2;const ring=k.M(new THREE.TorusGeometry(3.7,.25,10,40),0xffffff,0,5.4,zb+.62);
    const art=[];for(let i=0;i<9;i++){const m=k.M(new THREE.CylinderGeometry(1.6-i*.14,1.6-i*.14,.02,20),i%2?0x8a5a2a:0xf8f0e0,0,5.4-i*.25,zb+.66+i*.01);m.rotation.x=PI/2;m.scale.set(1,1,.7);art.push(m)}
    k.sign('WORLD COFFEE EXPO · LATTE ART LIVE',0,10.4,zb+.6,16,1.1,'#ffe27a','#2a1e18',44);
    B(8,1,2,0x5a3a22,0,.5,-6);B(8.2,.08,2.1,0x2a2a2a,0,1.04,-6,{ns:true});machine(k,-2.4,-6.4);const me=k.npc(0,-7.2,0,'idle',true,30,BAR(0x14141a));const pitcher=k.M(new THREE.CylinderGeometry(.12,.1,.3,10),0xcfd4dc,.4,1.6,-5.6);cup(k,.2,1.04,-5.6);
    for(let i=0;i<4;i++){const cr=grp(k,-12+i*8,0,-2);Bx(cr)(.06,1.6,.06,0x3a3a42,0,.8,0,{ns:true});Bx(cr)(.5,.4,.6,0x14141a,0,1.8,0,{ns:true})}
    const aud=[];for(let r=0;r<7;r++)for(let c=0;c<20;c++)aud.push({x:-19+c*2+(r%2)*.7,y:r*.3,z:-1+r*1.6,yaw:PI,top:PAL[(c*3+r)%8],bottom:0x2a2a38,ph:c*.4+r});PEOPLE(k,aud,{anim:'cheer'});for(let r=0;r<7;r++)B(40,r*.3+.1,1.6,0x3a2a1e,0,r*.15,-1+r*1.6,{ns:true});
    for(const x of[-17,17])for(let i=0;i<4;i++){B(2.4,2.4,1,0x5a3a22,x,1.2+i*0,-8+i*3);k.sign('BOOTH',x,2.6,-7.48+i*3,1.6,.4,'#fff','#5a3a22',16)}
    k.ticks.push((T)=>{const u=(T%8)/8;art.forEach((m,i)=>{m.visible=i<Math.floor(u*12)});ring.rotation.z=T*.3;pitcher.rotation.z=u<.8?-.8:0;pitcher.position.y=1.6+Math.sin(T*6)*.03});
    GFIN(k);
  })();

  /* ===== 🌍 4~5단계: 월드 바리스타 챔피언십 결승 — 국가별 스테이션, 국기 응원단, 우승 발표 ===== */
  (function(){
    const k=init(GK('barista_world',46,32,16,0x14141a,0x0a0a12,0xd8b84a,'concrete',{pos:[25,14,24],look:[0,3,-5]},{hemi:.7,sun:.3},0x05050a));const{B,M,zb}=k;
    B(30,10,.3,0x05050a,0,7,zb+.3,{ns:true});canvasPlane(29,9.6,1450,480,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a1a0a');g.addColorStop(1,'#5a3a10');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 90px sans-serif';c.textAlign='center';c.fillText('WORLD BARISTA CHAMPIONSHIP',w/2,130);c.fillStyle='#fff';c.font='bold 150px sans-serif';c.fillText('CHAMPION',w/2,310);c.font='bold 70px sans-serif';c.fillText('KOREA · ○○○',w/2,420)},k.root,0,7,zb+.48);
    const cc=[0xc83a3a,0x2a4a9a,0x3aa86a,0xf4d83a,0x8a3ac8,0xe88a3a];for(let i=0;i<6;i++){const x=-15+i*6;B(4.4,1,1.8,0x2a2a32,x,.5,-6);machine(k,x-.8,-6.4);B(4.4,2.6,.1,cc[i],x,2.4,-7.1,{ns:true});k.npc(x,-7.2,0,i===0?'cheers':'idle',i%2===0,28+i*2,BAR(cc[i]))}
    for(let i=0;i<4;i++){k.chair(-4.5+i*3,-2,0x14141a);k.npc(-4.5+i*3,-2,PI,'sit',i%2===0,45+i*4,SUIT(0x14141a,0xd8b84a))}B(13,.9,1,0xf4f4f6,0,.45,-2.8);for(let i=0;i<8;i++)cup(k,-5.5+i*1.5,.9,-2.8);
    const tro=grp(k,-15,1,-5.4);const tc=new THREE.Mesh(new THREE.CylinderGeometry(.35,.18,.9,16),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a5010}));tc.position.y=.9;tro.add(tc);
    const fans=[];for(let r=0;r<6;r++)for(let c=0;c<22;c++)fans.push({x:-21+c*2+(r%2)*.7,y:r*.35,z:3+r*1.6,yaw:PI,top:cc[Math.floor(c/4)%6],bottom:0x14141a,ph:c*.4+r});PEOPLE(k,fans,{anim:'cheer'});for(let r=0;r<6;r++)B(46,r*.35+.1,1.6,0x2a2a32,0,r*.17,3+r*1.6,{ns:true});
    const flags=[];for(let i=0;i<14;i++){const p=fans[(i*9)%fans.length];const f=grp(k,p.x,p.y+1.9,p.z);Bx(f)(.04,1,.04,0xcfcfd4,0,.5,0,{ns:true});G(.7,.45,.04,cc[Math.floor(((i*9)%22)/4)%6],.37,.8,0,f);flags.push(f)}
    const conf=[];for(let i=0;i<110;i++)conf.push(G(.16,.03,.1,[0xffd23f,0xffffff,0xc83a3a][i%3],0,0,0,k.root));
    const bm=[];for(let i=0;i<8;i++)bm.push(GBEAM(k,-14+i*4,15,-5,[0xffe27a,0xffffff][i%2],14,1.6));
    k.ticks.push((T)=>{tro.rotation.y=T;flags.forEach((f,i)=>f.rotation.z=Math.sin(T*4+i)*.4);conf.forEach((c,i)=>{const u=((T*.15+i/110)%1),a=i*2.39,r=1+(i%11)*1.8;c.position.set(-6+Math.cos(a)*r,15-u*14,-3+Math.sin(a)*r*.6);c.rotation.set(T*3+i,T+i,i)});bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.8+i)*.4)});
    GFIN(k);
  })();

  /* ===== 🏪 5단계 전용: 글로벌 1000호점 — 플래그십 매장 앞 행렬, 세계지도에 매장 불이 켜진다 ===== */
  (function(){
    const k=init(GK('barista_ceo',40,28,16,0xc8c0b0,0x8ab0d8,0x5a3a22,'concrete',{pos:[22,10,20],look:[0,3,-5]},{hemi:1,sun:.8},0x8ab0d8));const{B,M,zb}=k;
    B(24,10,6,0xe8dcc8,0,5,-9);B(24,.6,6.4,0x5a3a22,0,10.3,-9);for(let i=0;i<5;i++)B(3.6,5,.1,0xbfe4ff,-9.6+i*4.8,3,-5.95,{ns:true});B(4,1.2,.4,0x5a3a22,0,8.4,-5.8);k.sign('○○ COFFEE',0,8.4,-5.56,3.6,.9,'#f4e8d0','#5a3a22',40);
    B(14,7,.3,0x0a1a2e,0,13.6+0,-11.8,{ns:true});canvasPlane(13.6,6.6,1360,660,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#1c4a6a';for(const b of[[140,120,260,160],[260,300,140,220],[520,110,240,160],[560,280,140,240],[820,120,320,220],[1060,420,180,120]])c.fillRect(b[0],b[1],b[2],b[3]);c.fillStyle='#ffe27a';c.font='bold 54px sans-serif';c.fillText('GLOBAL 1,000 STORES',40,70)},k.root,0,13.6,-11.6);
    const pins=[];for(let i=0;i<60;i++){const x=-6.2+((i*37)%120)/120*12.2,y=11+((i*53)%100)/100*4.6;pins.push(G(.14,.14,.04,0xffd23f,x,y,-11.5,k.root))}
    k.sign('글로벌 1000호점 오픈 · 대표 ○○○',0,1.4,-5.4,9,.7,'#fff','#c8281a',32);
    k.npc(0,-4.6,0,'wave',false,44,SUIT(0x5a3a22,0xd8b84a));for(const x of[-2,2])k.npc(x,-4.6,face(x,-4.6,0,-3),'cheers',x<0,34,BAR(0x5a3a22));
    const q=[];for(let i=0;i<40;i++){const t=i/40,x=-16+((i%20)*1.6),z=i<20?-1:1.4;q.push({x,z,yaw:face(x,z,0,-6),top:PAL[i%8],bottom:[0x2a2a38,0x3a4256][i%2],ph:i*.5})}PEOPLE(k,q,{anim:'cheer'});
    for(let i=0;i<8;i++){const x=-14+i*4;k.npc(x,4,face(x,4,0,-5),'film',i%2===0,26+i*3,GKOUT(0x2a2a32,0x2a2a32))}
    for(const x of[-13,13])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.45,10,8),[0x5a3a22,0xf4e8d0,0xd8b84a][i%3],x+(i%2?.35:-.35),1.2+i*.45,-5);
    const balloons=[];for(let i=0;i<30;i++){const m=M(new THREE.SphereGeometry(.4,8,6),[0x5a3a22,0xf4e8d0,0xd8b84a,0xc8281a][i%4],-12+Math.random()*24,Math.random()*14,-4+Math.random()*6);m.userData.sp=.6+Math.random();balloons.push(m)}
    k.ticks.push((T)=>{const n=Math.floor((T*4)%(pins.length+20));pins.forEach((p,i)=>p.visible=i<n);balloons.forEach(m=>{m.position.y=(m.position.y+.012*m.userData.sp)%15})});
    GFIN(k);
  })();
})();
