/* ===== 화가·사진작가 4~5단계 장면 5개: 대형 작업실 · 개인전 · 경매 · 대표 작가 축하(4) · 거장 헌정식(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const ARTIST=()=>GKOUT(0xf4ecd8,0x3a3a4a,{jacket:0x6a4a3a,cap:0x2a2a32});
  const SMOCK=(c)=>GKOUT(c||0xe8e0d0,0x4a4a5a,{jacket:0xe8e0d0});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  /* 그림 한 점: seed 로 색과 구도가 정해진다 */
  const paint=(seed,style)=>(c,w,h)=>{const r=n=>{seed=(seed*9301+49297)%233280;return seed/233280*n};c.fillStyle=['#f4ecd8','#1a2a4a','#f8d8c8','#203a2a','#2a1a2a'][Math.floor(r(5))];c.fillRect(0,0,w,h);
    if(style===1){for(let i=0;i<9;i++){c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a','#e8608a','#f4f4f6'][i%6];c.fillRect(r(w),r(h),r(w*.5)+20,r(h*.4)+10)}}
    else if(style===2){for(let i=0;i<7;i++){c.fillStyle=['#e8a03a','#c83a3a','#3a8ac8','#f4e0a0'][i%4];c.beginPath();c.arc(r(w),r(h),r(h*.3)+10,0,PI*2);c.fill()}}
    else{c.strokeStyle='#f4d83a';c.lineWidth=8;for(let i=0;i<14;i++){c.strokeStyle=['#f4d83a','#e8403a','#4ac8ff','#ffffff'][i%4];c.beginPath();c.moveTo(r(w),r(h));c.bezierCurveTo(r(w),r(h),r(w),r(h),r(w),r(h));c.stroke()}}};
  const frame=(k,w,h,x,y,z,ry,seed,style,p)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;(p||k.root).add(g);Bx(g)(w+.24,h+.24,.1,0xb8944a,0,0,0,{ns:true});canvasPlane(w,h,Math.round(w*60),Math.round(h*60),paint(seed,style),g,0,0,.06);return g};

  /* ===== 🎨 4~5단계: 대형 창고 작업실 — 높이 6m 캔버스를 조수들이 함께 칠한다 ===== */
  (function(){
    const k=init(GK('art_big_studio',32,20,12,0x8a8478,0xe8e4dc,0x6a6a72,'concrete',{pos:[17,10,16],look:[0,3.6,-4]},{hemi:1,sun:.55},0xe4e0d8));const{B,M,zb}=k;
    for(let i=0;i<4;i++)k.M(new THREE.BoxGeometry(4,.1,2.4),0xffffff,-9+i*6,11.9,-2,0,.5);
    const beams=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(3,11,1.8),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.08,depthWrite:false}));m.position.set(-9+i*6,6,-2.6);m.rotation.z=.2;k.root.add(m);beams.push(m)}
    B(22,9,.2,0xf4f0e8,0,5,zb+.4);
    const strokes=[];for(let i=0;i<24;i++){const x=-10+(i%8)*2.8,y=1.8+Math.floor(i/8)*3;strokes.push(G(2.6,2.6,.04,PAL[(i*5)%8],x,y,zb+.54,k.root))}
    const scaf=[];for(const x of[-6,4]){const s=grp(k,x,0,zb+1.8);const b=Bx(s);for(const dx of[-1,1])for(const dz of[-.6,.6])b(.1,7,.1,0x8a8a94,dx,3.5,dz,{ns:true});for(const y of[2.4,4.8])b(2.2,.12,1.4,0x8a6a3a,0,y,0,{ns:true});scaf.push(s)}
    const pnt=[];[[-6,2.6,0xe8403a],[-6,5,0x3a6ae8],[4,2.6,0xf4d83a],[4,5,0x3aa86a]].forEach(([x,y,c],i)=>{const p=k.npc(x,zb+1.8,PI,'idle',i%2===0,26+i*3,SMOCK(c));if(p&&p.g)p.g.position.y=y;pnt.push(p)});
    for(let i=0;i<12;i++)k.M(new THREE.CylinderGeometry(.3,.3,.5,10),PAL[i%8],-12+(i%6)*.8,.25,4+Math.floor(i/6)*.8);
    for(let i=0;i<6;i++)frame(k,1.6,2,-14.4,1.4,-6+i*2.2,PI/2,i*37+5,i%3);
    k.M(new THREE.SphereGeometry(1,10,8),0xd8d4c8,10,3,3);B(1.2,2,1.2,0xd8d4c8,10,1,3);
    k.npc(2,3,PI,'wave',true,48,ARTIST());k.npc(-1,4,PI,'idle',false,30,SMOCK(0x8a3ac8));
    k.sign('대작 ‹빛의 강› 제작 중 · 가로 22m',0,10.4,zb+.6,10,.9,'#2a2a2a','#f4f0e8',34);
    k.lamp(0,9,0,0xfff8e8,1,40);
    k.ticks.push((T)=>{const n=10+Math.floor((T*1.2)%(strokes.length-8));strokes.forEach((s,i)=>{s.visible=i<n});scaf.forEach((s,i)=>{s.position.x=(i?4:-6)+Math.sin(T*.25+i*2)*3});pnt.forEach((p,i)=>{if(p&&p.g){p.g.position.x=k.root.position.x+scaf[i<2?0:1].position.x+(i%2?.4:-.4)}})});
    GFIN(k);
  })();

  /* ===== 🖼️ 4~5단계: 개인전 오프닝 — 화이트큐브 갤러리, 관람객이 벽을 따라 돈다 ===== */
  (function(){
    const k=init(GK('art_solo_exhibit',30,20,7,0xdcd8d0,0xfbfbf8,0xe8e8e8,'concrete',{pos:[16,8,15],look:[0,1.8,-3]},{hemi:1,sun:.5},0xf4f4f0));const{B,M,zb}=k;
    k.sign('○○○ 개인전 ‹시간의 결›',0,5.6,zb+.2,9,1,'#2a2a2a','#fbfbf8',44);
    for(let i=0;i<5;i++){frame(k,3,2.2,-11+i*5.5,2.6,zb+.25,0,i*53+11,i%3);if(i%2===0)G(.18,.18,.04,0xe8231a,-11+i*5.5+1.7,1.3,zb+.32,k.root);k.root.add((()=>{const m=new THREE.Mesh(new THREE.ConeGeometry(1.6,5,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false}));m.position.set(-11+i*5.5,4.4,zb+1.2);return m})())}
    for(let i=0;i<4;i++)frame(k,2.6,2,-14.6,2.6,-6+i*4,PI/2,i*71+3,(i+1)%3);
    B(6,3.6,.3,0xfbfbf8,4,1.8,1);frame(k,2.2,1.8,4,2.2,1.2,0,99,1);
    const sc=grp(k,-3,0,1.5);Bx(sc)(1.2,1.2,1.2,0xf4f4f4,0,.6,0);const top=new THREE.Mesh(new THREE.TorusKnotGeometry(.6,.18,60,8),new THREE.MeshLambertMaterial({color:0xd8b84a}));top.position.y=2;sc.add(top);
    const path=[[-12,-4.6],[12,-4.6],[12,4.4],[9,4.4],[9,-2],[-12,-2]];
    for(let i=0;i<9;i++)k.walk(path,.45,i*5,i%2===0,24+i*5,i%2?DRESS(PAL[i%8]):SUIT(0x2a2a3a,PAL[i%8]));
    k.npc(7,4.8,PI*1.1,'wave',true,46,ARTIST());k.npc(8.4,5,-PI*.9,'cheers',false,40,DRESS(0x14141a));k.npc(5.6,5.2,PI*.8,'film',false,30,GKOUT(0x6a6a7a,0x2a2a3a));
    B(2.4,1,.8,0xf4f4f4,10,.5,6.4);for(let i=0;i<6;i++)k.M(new THREE.CylinderGeometry(.08,.05,.26,8),0xf4f0e0,9.2+i*.3,1.12,6.4);
    k.lamp(0,6,0,0xffffff,.9,30);
    k.ticks.push((T)=>{top.rotation.y=T*.6;top.rotation.x=Math.sin(T*.4)*.3});
    GFIN(k);
  })();

  /* ===== 🔨 4~5단계: 세계 미술 경매 — 패들이 오르내리고 낙찰봉이 내려친다 ===== */
  (function(){
    const k=init(GK('art_auction',30,20,8,0x3a1a1e,0x2a1a20,0xb8944a,'carpet',{pos:[16,8,15],look:[0,2,-3.4]},{hemi:.7,sun:.3},0x14080c));const{B,M,zb}=k;
    B(24,6,.2,0x4a1a24,0,3.4,zb+.2,{ns:true});
    const art=frame(k,4.6,3.4,-3,3.6,zb+.5,0,777,1);k.lamp(-3,6,zb+3,0xfff0d0,1.4,10);
    B(.2,1.4,.2,0x6a4a2a,-3,.7,zb+1.4,{ns:true});
    const bd=k.sign('LOT 27 · ○○○ ‹붉은 정원›',-3,1.4,zb+.6,4.6,.5,'#ffe27a','#2a1a20',24);
    B(9,2.6,.2,0x0a0a10,7,3.6,zb+.4,{ns:true});const price=k.sign('₩ 12,800,000,000',7,4.2,zb+.55,8.4,1,'#ffe27a','#0a0a10',54);const sold=k.sign('낙찰!',7,3,zb+.55,3,.9,'#ff4a4a','#0a0a10',54);
    B(1.6,1.4,1,0x5a3a22,4,.7,-4.6);k.npc(4,-5.3,0,'idle',true,56,SUIT(0x14141a,0xd8b84a));const gav=grp(k,4.5,1.5,-4.4);Bx(gav)(.08,.4,.08,0x5a3a22,0,.2,0,{ns:true});Bx(gav)(.3,.14,.14,0x5a3a22,0,.4,0,{ns:true});
    B(4,1,1,0x5a3a22,-10,.5,-3);for(let i=0;i<3;i++){k.npc(-11.2+i*1.2,-3.8,0,'idle',i%2===0,30+i*4,SUIT(0x2a2a3a));B(.12,.3,.06,0x14141a,-11+i*1.2,1.7,-3.6,{ns:true})}
    const paddles=[];for(let r=0;r<4;r++)for(let c=0;c<8;c++){const x=-7+c*2,z=0+r*1.8;k.chair(x,z,0x6a1a24);if(!(r===1&&c===4))k.npc(x,z,PI,'sit',(r+c)%2===0,30+((r*7+c*5)%40),(r+c)%2?SUIT(0x14141a,PAL[(r+c)%8]):DRESS(PAL[(r*3+c)%8]));const pd=grp(k,x+.35,1.4,z-.1);Bx(pd)(.04,.5,.04,0x6a4a2a,0,.25,0,{ns:true});Bx(pd)(.36,.36,.04,0xf4f4f4,0,.6,0,{ns:true});paddles.push(pd)}
    for(let i=0;i<6;i++)G(.3,.3,.3,0xfff4d8,-10+i*4,7.6,-1,k.root);
    k.ticks.push((T)=>{const u=(T%8)/8;paddles.forEach((p,i)=>{const on=u<.7&&Math.sin(T*2+i*1.7)>.6;p.position.y=on?1.9:1.2;p.visible=u<.7||i===13});gav.rotation.z=u>.7&&u<.76?-.9:0;sold.visible=u>.72;price.visible=true});
    GFIN(k);
  })();

  /* ===== 🎉 4단계 전용: '올해의 대표 작가' 선정 — 작업실 깜짝 축하 파티 ===== */
  (function(){
    const k=init(GK('art_rep_party',24,16,6,0xa8875a,0xf2e8d8,0x8a6a4a,'wood',{pos:[13,7,12],look:[0,1.6,-2.4]},{hemi:.95,sun:.5},0xf4ecdc));const{B,M,zb}=k;
    for(let i=0;i<5;i++)frame(k,2.4,1.8,-9+i*4.5,2.8,zb+.25,0,i*29+17,i%3);
    k.sign('축! 올해의 대표 작가 선정',0,5,zb+.2,10,.9,'#fff','#e8403a',40);
    const ea=grp(k,6,0,-3,-.5);const eb=Bx(ea);for(const dx of[-.6,.6])eb(.08,2.4,.08,0x8a6a3a,dx,1.2,0,{ns:true});eb(1.6,.08,.3,0x8a6a3a,0,1,0,{ns:true});frame(k,1.4,1.1,0,1.7,.1,0,321,2,ea);
    B(2.2,.9,1.2,0xf4f4f4,0,.45,-2);const cake=k.M(new THREE.CylinderGeometry(.6,.6,.5,16),0xf8e8d8,0,1.15,-2);k.M(new THREE.CylinderGeometry(.42,.42,.4,16),0xe8608a,0,1.6,-2);for(let i=0;i<5;i++)glow(.05,.2,.05,0xffd23f,-.3+i*.15,1.95,-2,k.root);
    B(1.2,1.5,.08,0xd8b84a,-2,1.6,-2.6);k.sign('올해의 작가상',-2,1.8,-2.55,1,.4,'#4a3008','#f4e0a0',16);
    k.npc(0,-3.2,0,'wave',true,46,ARTIST());
    const pos=[[-3,-.6],[-1.6,.6],[0,1],[1.6,.6],[3,-.6],[-4.4,1.4],[4.4,1.4]];pos.forEach(([x,z],i)=>k.npc(x,z,face(x,z,0,-3),i%2?'cheers':'wave',i%2===0,26+i*4,i%3===0?SMOCK(PAL[i%8]):i%2?DRESS(PAL[i%8]):SUIT(0x3a3a4a,PAL[i%8])));
    const splash=[];for(let i=0;i<60;i++)splash.push(G(.18,.04,.18,PAL[i%8],0,0,0,k.root));
    for(const x of[-10.6,10.6])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.4,10,8),PAL[(i+2)%8],x+(i%2?.35:-.35),1.2+i*.45,-4);
    k.lamp(0,5,0,0xfff0e0,1,22);
    k.ticks.push((T)=>{splash.forEach((s,i)=>{const u=((T*.35+i/60)%1),a=i*2.39,r=1+(i%7)*.7;s.position.set(Math.cos(a)*r,5.4-u*5.2,-1+Math.sin(a)*r*.7);s.rotation.set(u*8,i,u*5)})});
    GFIN(k);
  })();

  /* ===== 👑 5단계 전용: 거장 헌정식 — 국립미술관 원형 홀, 대형 초상 · 현악 사중주 · 기립 박수 ===== */
  (function(){
    const k=init(GK('art_master_tribute',36,26,14,0xe8e2d4,0xf4f0e6,0xb8944a,'concrete',{pos:[13,8.5,15],look:[0,5,-8]},{hemi:1,sun:.5},0xece6d8));const{B,M,zb}=k;
    const N=18;for(let i=0;i<N;i++){const a=PI*(1+i/(N-1)),x=Math.cos(a)*12,z=-2+Math.sin(a)*9;if(Math.abs(Math.sin(a))>.55)continue;k.M(new THREE.CylinderGeometry(.5,.6,10,12),0xf4f0e6,x,5,z);B(1.4,.4,1.4,0xd8d0c0,x,10.2,z,{ns:true})}
    const dome=new THREE.Mesh(new THREE.SphereGeometry(12,24,10,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0xf4ecdc,side:THREE.BackSide}));dome.scale.set(1,.45,.8);dome.position.set(0,10.4,-2);dome.visible=false;k.root.add(dome);
    B(5,7.6,.3,0x8a1a2a,0,6.2,zb+.6);canvasPlane(4.4,5.4,330,405,(c,w,h)=>{c.fillStyle='#2a1a20';c.fillRect(0,0,w,h);c.fillStyle='#e8c8a8';c.beginPath();c.arc(w/2,h*.36,70,0,PI*2);c.fill();c.fillStyle='#f4f4f4';c.beginPath();c.arc(w/2,h*.36-40,62,PI,0);c.fill();c.fillStyle='#3a2a2a';c.fillRect(w/2-110,h*.55,220,h*.45)},k.root,0,6.8,zb+.78);k.sign('거장 ○○○ 헌정전',0,2.8,zb+.78,4.4,.7,'#ffe27a','#8a1a2a',30);
    /* 거장의 대표작들: 노을 바다 · 별이 소용돌이치는 밤 · 꽃 들판 · 호수와 설산 · 수련 연못 · 벚꽃 강 */
    const ART=[
      (c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1a5a');g.addColorStop(.45,'#e8603a');g.addColorStop(.6,'#ffc86a');g.addColorStop(.62,'#1a4a7a');g.addColorStop(1,'#0a2240');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe8a0';c.beginPath();c.arc(w*.5,h*.6,h*.12,PI,0);c.fill();for(let i=0;i<26;i++){c.fillStyle=`rgba(255,${180+i*2},120,${.7-i*.02})`;c.fillRect(w*.5-60+((i*37)%120),h*.63+i*h*.014,40+((i*13)%40),3)}c.fillStyle='#14102a';c.beginPath();c.moveTo(0,h*.6);c.lineTo(w*.18,h*.46);c.lineTo(w*.32,h*.6);c.fill()},
      (c,w,h)=>{c.fillStyle='#0e1a4a';c.fillRect(0,0,w,h);for(let r=0;r<9;r++){c.strokeStyle=['#3a6ae8','#6a9aff','#a8c8ff','#2a4ac8'][r%4];c.lineWidth=6;c.beginPath();for(let a=0;a<PI*3;a+=.1){const R=10+a*12+r*4;c.lineTo(w*.45+Math.cos(a+r)*R,h*.35+Math.sin(a+r)*R*.6)}c.stroke()}for(let i=0;i<11;i++){const x=((i*97)%w),y=((i*53)%(h*.6));c.fillStyle='#ffe27a';c.beginPath();c.arc(x,y,10,0,PI*2);c.fill();c.strokeStyle='rgba(255,226,122,.5)';c.lineWidth=4;c.beginPath();c.arc(x,y,18,0,PI*2);c.stroke()}c.fillStyle='#ffe8a0';c.beginPath();c.arc(w*.86,h*.16,26,0,PI*2);c.fill();c.fillStyle='#0a1a10';c.beginPath();c.moveTo(w*.12,h);c.quadraticCurveTo(w*.06,h*.4,w*.16,h*.12);c.quadraticCurveTo(w*.22,h*.5,w*.2,h);c.fill();c.fillStyle='#1a2a3a';c.fillRect(0,h*.82,w,h*.18);for(let i=0;i<8;i++){c.fillStyle='#ffd870';c.fillRect(w*.3+i*w*.07,h*.86,8,8)}},
      (c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ac8f0');g.addColorStop(.45,'#d8eef8');g.addColorStop(.46,'#6ab04a');g.addColorStop(1,'#3a8a3a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<220;i++){const y=h*.47+((i*31)%Math.floor(h*.53)),x=(i*73)%w,s=3+(y-h*.47)/h*14;c.fillStyle=['#e8403a','#f4d83a','#f4f4f6','#e8608a','#8a3ac8'][i%5];c.beginPath();c.arc(x,y,s,0,PI*2);c.fill()}c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<3;i++){c.beginPath();c.arc(w*(.2+i*.3),h*.15,24,0,PI*2);c.arc(w*(.2+i*.3)+26,h*.15,18,0,PI*2);c.fill()}},
      (c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#b8d8f8');g.addColorStop(1,'#e8f4fc');c.fillStyle=g;c.fillRect(0,0,w,h*.55);c.fillStyle='#6a7a9a';c.beginPath();c.moveTo(0,h*.55);c.lineTo(w*.25,h*.18);c.lineTo(w*.45,h*.4);c.lineTo(w*.65,h*.1);c.lineTo(w,h*.55);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(w*.19,h*.26);c.lineTo(w*.25,h*.18);c.lineTo(w*.31,h*.27);c.fill();c.beginPath();c.moveTo(w*.58,h*.2);c.lineTo(w*.65,h*.1);c.lineTo(w*.72,h*.21);c.fill();c.fillStyle='#2a6a8a';c.fillRect(0,h*.55,w,h*.45);c.globalAlpha=.4;c.scale(1,-1);c.fillStyle='#8a9ab8';c.beginPath();c.moveTo(0,-h*.55);c.lineTo(w*.25,-h*.9);c.lineTo(w*.45,-h*.7);c.lineTo(w*.65,-h);c.lineTo(w,-h*.55);c.fill();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#1a3a2a';for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*w/8,h*.58);c.lineTo(i*w/8+18,h*.42);c.lineTo(i*w/8+36,h*.58);c.fill()}},
      (c,w,h)=>{c.fillStyle='#2a5a6a';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=['rgba(120,200,180,.5)','rgba(80,140,200,.5)','rgba(200,220,240,.4)'][i%3];c.fillRect((i*47)%w,(i*29)%h,60,6)}for(let i=0;i<14;i++){const x=(i*83)%w,y=h*.2+((i*61)%(h*.7));c.fillStyle='#3a8a4a';c.beginPath();c.ellipse(x,y,34,14,0,0,PI*2);c.fill();c.fillStyle=i%2?'#f8b8d8':'#ffffff';c.beginPath();c.arc(x+6,y-6,9,0,PI*2);c.fill()}},
      (c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fde8f0');g.addColorStop(1,'#f8d0e0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#6ab8d8';c.beginPath();c.moveTo(0,h*.7);c.quadraticCurveTo(w*.5,h*.5,w,h*.75);c.lineTo(w,h);c.lineTo(0,h);c.fill();for(const tx of[.15,.5,.85]){c.fillStyle='#5a3a2a';c.fillRect(w*tx-6,h*.35,12,h*.35);for(let i=0;i<40;i++){c.fillStyle=['#ffb8d0','#ff9ac0','#ffe0ec'][i%3];c.beginPath();c.arc(w*tx+Math.cos(i*2.4)*((i%7)*9),h*.3+Math.sin(i*2.4)*((i%7)*6),12,0,PI*2);c.fill()}}for(let i=0;i<40;i++){c.fillStyle='#ffc8dc';c.fillRect((i*59)%w,(i*37)%h,5,5)}}];
    const big=(fn,w,h,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);Bx(g)(w+.5,h+.5,.16,0xd8b84a,0,0,0,{ns:true});Bx(g)(w+.2,h+.2,.18,0x8a6a2a,0,0,0,{ns:true});canvasPlane(w,h,Math.round(w*80),Math.round(h*80),fn,g,0,0,.1);return g};
    big(ART[0],5.2,3.6,-7,6.4,zb+.6);big(ART[1],5.2,3.6,7,6.4,zb+.6);
    for(const x of[-7,7]){const m=new THREE.Mesh(new THREE.ConeGeometry(2.4,6,18,1,true),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,9.6,zb+2);k.root.add(m)}
    for(let i=0;i<4;i++){const a=PI*(1.16+i*.22),x=Math.cos(a)*10.6,z=-2+Math.sin(a)*7.8;big(ART[2+i],2.8,2,x,3,z,Math.atan2(-x,-2-z))}
    B(5,.04,3,0x8a1a2a,0,.03,-5.6,{ns:true});k.npc(0,-6,0,'wave',true,74,GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x2a2a32,tie:0xd8b84a,cap:null}));
    for(let i=0;i<4;i++){const x=-6+i*1.3;k.chair(x,-4.6,0x2a2a32);k.npc(x,-4.6,face(x,-4.6,-4,0),'sit',i%2===0,30+i*6,GKOUT(0x14141a,0x14141a,{jacket:0x14141a}));B(.3,.8,.12,0x8a4a2a,x+.3,1.2,-4.4,{ns:true})}
    const bows=[];for(let i=0;i<4;i++){const b=G(.04,.04,.7,0xe8e0d0,-6+i*1.3+.3,1.6,-4.3,k.root);bows.push(b)}
    for(let i=0;i<4;i++){const x=2+i*1.2;k.npc(x,-4.2,face(x,-4.2,0,-6),'idle',i%2===0,22+i,GKOUT(0xf4f4f6,0x3a3a4a));M(new THREE.SphereGeometry(.26,8,6),PAL[(i+4)%8],x,1.3,-4.6)}
    GCROWD(k,{x0:-11,x1:11,z0:-1,rows:7,gx:.85,gz:1.1,y:0,rise:0,pal:[0x2a2a32,0xf4f4f6,0x8a1a2a,0x3a4a6a,0xd8b84a,0x6a4a3a]});
    const dust=[];for(let i=0;i<70;i++)dust.push(G(.08,.08,.08,0xffe27a,0,0,0,k.root));
    k.lamp(0,9,-4,0xfff0d0,1.3,30);k.lamp(0,7,4,0xfff4e0,.7,30);
    k.ticks.push((T)=>{bows.forEach((b,i)=>{b.rotation.y=Math.sin(T*3+i)*.6});dust.forEach((d,i)=>{const u=((T*.08+i/70)%1),a=i*2.39,r=1+(i%9)*1.2;d.position.set(Math.cos(a)*r,10-u*10,-3+Math.sin(a)*r*.6);d.visible=Math.sin(T*3+i)>-.3})});
    GFIN(k);
  })();
})();
