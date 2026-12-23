/* ===== 🌟 새 바탕 장면 5곳 (6차) — 치과·공항·연습실·공원·휴게실 자리에 변화 =====
 * toy_dental 소아 치과 놀이방 · harbor_pier 야간 항구 부두 · attic_studio 빗소리 다락방 작업실 · night_market 등불 야시장 · dining_car 열차 식당칸
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room6 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};
  const stars=(c,w,h,n)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=.4+rnd(i+3)*.6;c.fillRect(rnd(i)*w,rnd(i+50)*h*.6,1+rnd(i+9)*1.5,1+rnd(i+9)*1.5)}c.globalAlpha=1};
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};

  /* ============ 🦷 소아 치과 놀이방 ============ */
  W('toy_dental',()=>{
    const k=IN('toy_dental',20,12,4.6,0xf4e4b8,0xcfe8f4,0xf4a8c0,'wood',{pos:[11,5.8,14],look:[0,1.5,-2.6]},{hemi:1.05,sun:.4},0xcfe8f4,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 무지개 줄무늬와 구름 */
    ['#ff6a6a','#ffb04a','#ffe04a','#6ad86a','#4aaaff','#9a6aff'].forEach((c,i)=>B(19.6,.4,.06,parseInt(c.slice(1),16),0,1+i*.4,zb+.05,{ns:true}));
    for(const [x,y] of[[-6,3.8],[1,4],[7,3.7]]){for(let i=0;i<3;i++)M(new THREE.SphereGeometry(.5+(i%2)*.2,8,6),0xffffff,x+i*.7,y+(i%2)*.15,zb+.15)}
    /* 큰 이빨 마스코트 */
    {const g=grp(root,-5.4,0,-4.2);const mt=new THREE.MeshLambertMaterial({color:0xffffff});const bd=new THREE.Mesh(new THREE.SphereGeometry(1.25,14,10),mt);bd.position.y=2.2;bd.scale.set(1,1.1,.9);g.add(bd);for(const dx of[-.5,.5]){const lg=new THREE.Mesh(new THREE.CylinderGeometry(.34,.3,1.1,8),mt);lg.position.set(dx,.55,0);g.add(lg)}
      for(const dx of[-.4,.4])glow(.16,.2,.05,0x1a1a22,dx,2.5,1.05,g);glow(.6,.1,.05,0xff6a8a,0,2,1.1,g);for(const s of[-1,1])glow(.14,.1,.05,0xffb0b8,s*.7,2.15,1,g);
      k.ticks.push(T=>{g.rotation.z=Math.sin(T*1.6)*.05;g.position.y=Math.abs(Math.sin(T*1.6))*.06})}
    /* 공 놀이 풀장 + 미끄럼틀 */
    B(4.4,.5,3,0x4aaaff,-8,.25,2.4);const balls=[];for(let i=0;i<34;i++)balls.push(mesh(root,new THREE.SphereGeometry(.2,6,5),[0xff6a6a,0xffe04a,0x6ad86a,0xffffff,0x9a6aff][i%5],-9.8+rnd(i)*3.6,.62+rnd(i+3)*.08,1.2+rnd(i+7)*2.4));
    mesh(root,new THREE.BoxGeometry(.9,.12,3.6),0xff9a3a,-6.2,1.6,-1.4,.6,0,0);for(const dz of[-3,-.8])B(.1,1.8,.1,0xffffff,-6.2-.5,.9,dz,{ns:true});B(1.2,.12,1.2,0xffffff,-6.2,2.3,-3.1);
    /* 소아용 치과 의자(분홍) */
    B(1.2,.3,1.8,0xff8aaa,7,.55,-4.2);B(1.2,1.4,.3,0xff8aaa,7,1.3,-5.2);B(.3,.9,.3,0x8a8a96,7,.4,-4.2);B(.3,.1,.5,0xcfd0d8,7,2.4,-3.4,{ns:true});B(.08,1.8,.08,0x8a8a96,7.9,1.6,-4.5,{ns:true});glow(.9,.18,.5,0xfff8d0,7.9,2.5,-4.4,root);
    /* 장난감 블록 */
    for(let i=0;i<10;i++)B(.5,.5,.5,[0xff6a6a,0xffe04a,0x6ad86a,0x4aaaff][i%4],1+i*.6%4+3,.25+(i>6?.5:0),2.4+(i%3)*.3,{ns:true});
    /* 풍선 */
    const bl=[];for(let i=0;i<8;i++){const b=mesh(root,new THREE.SphereGeometry(.34,8,6),[0xff6a6a,0xffe04a,0x6ad86a,0x4aaaff][i%4],-2+i*1.3,3.4+(i%3)*.3,-2-(i%3));B(.01,1.2,.01,0xffffff,-2+i*1.3,2.7+(i%3)*.3,-2-(i%3),{ns:true});bl.push([b,i])}k.ticks.push(T=>bl.forEach(([b,i])=>{b.position.y=3.4+(i%3)*.3+Math.sin(T*1.2+i)*.12}));
    /* 그림책 선반과 어린이 의자 */
    k.shelf(8.4,zb+.4,2.4,1.6,3);for(const x of[2.6,3.6])B(.5,.4,.5,0xff9a6a,x,.2,-1.2,{ns:true});
    k.plant(9,3.6,1.2);k.lamp(0,3.8,-1,0xfff4d0,.9,14);
    k.npc(3,-3.4,PI*.8,'idle',false,34,out(0xf4a0b8,0xf4f0e8,{jacket:0xf8f8f8}));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ⚓ 야간 항구 부두 ============ */
  W('harbor_pier',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#08102a');g.addColorStop(1,'#3a4a6a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,80);c.fillStyle='#10182a';c.beginPath();c.moveTo(0,h*.82);for(let x=0;x<=w;x+=26)c.lineTo(x,h*.78-Math.abs(Math.sin(x*.03))*16);c.lineTo(w,h);c.lineTo(0,h);c.fill();for(let i=0;i<30;i++){c.fillStyle='#ffe090';c.fillRect(rnd(i)*w,h*.74+rnd(i+4)*10,2,2)}};
    const k=OUT('harbor_pier',0x3a3e48,sky,{pos:[9.6,5.6,13.6],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.85,sun:.25},0x0c1228);const {B,M,root}=k;
    /* 바다와 부두 */
    B(60,.05,26,0x14305a,0,-.2,-22,{ns:true});B(14,.4,40,0x5a5a62,0,.0,-2);for(let i=0;i<20;i++)B(.04,.01,40,0x3a3a42,-6.5+i*.7,.21,-2,{ns:true});
    const wv=[];for(let i=0;i<14;i++)wv.push(glow(3,.02,.1,0x6a8ac8,(rnd(i)-.5)*40,-.15,-12-rnd(i+8)*18,root));k.ticks.push(T=>wv.forEach((m,i)=>{m.visible=Math.sin(T*1.3+i*2)>-.4}));
    /* 컨테이너 더미 */
    const cs=[0xc84a3a,0x3a6ac8,0xe8b030,0x3a8a5a,0x8a4ac8,0xf4f0e8];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const h=1+(c+r)%3;for(let y=0;y<h;y++)B(2.6,1.2,1.2,cs[(r*4+c+y)%6],-10.5+c*2.8,.6+y*1.25,-4-r*1.5)}
    for(let c=0;c<3;c++)for(let y=0;y<2;y++)B(2.6,1.2,1.2,cs[(c+y+2)%6],8.4+c*0,.6+y*1.25,-5-c*1.4);
    /* 크레인 */
    for(const x of[-2,5.5]){B(.3,9,.3,0xe8a030,x,4.5,-9);B(.3,9,.3,0xe8a030,x,4.5,-11)}B(8,.4,.4,0xe8a030,1.8,9,-10);{const tr=B(.5,.5,.5,0x3a3a42,0,8.6,-10,{ns:true});B(.04,3.6,.04,0x3a3a42,0,6.8,-10,{ns:true});const hk=B(1.6,.3,.8,0xc84a3a,0,5,-10,{ns:true});k.ticks.push(T=>{const x=Math.sin(T*.3)*3+1.8;tr.position.x=x;hk.position.x=x})}
    glow(.3,.3,.3,0xff3a3a,1.8,9.4,-10,root);
    /* 커다란 선박 */
    B(22,3.2,5,0x2a3a5a,-3,1.4,-17);B(22,.3,5.2,0xc83a3a,-3,.0,-17,{ns:true});B(6,3.6,4,0xe8e4dc,6,4.8,-17);for(let i=0;i<9;i++)glow(.4,.4,.05,0xffe090,3.4+(i%5)*.8,4.2+Math.floor(i/5)*1,-14.98,root);B(1,3,1,0xc84a3a,2.6,7.6,-17);
    /* 계선주 · 가로등 · 부표 */
    for(const [x,z] of[[-6.4,1],[6.4,1],[-6.4,-5],[6.4,-5]]){CYL(k,.2,.3,.7,0x3a3a42,x,.35,z)}
    for(const [x,z] of[[-6.2,2.6],[6.2,-1],[-6.2,-7],[6.2,-8]]){B(.1,4,.1,0x3a3a42,x,2,z);glow(.5,.3,.5,0xffe0a0,x,4,z,root);k.lamp(x,3.9,z,0xffd890,.7,10)}
    /* 부두 일꾼 */
    k.npc(-4.4,-.8,PI*.9,'idle',true,46,out(0xe8a030,0x3a3a4a,{jacket:0xe8a030,cap:0xe8e030}));k.npc(4.6,-1.4,-PI*.8,'idle',false,31,out(0x3a8ac8,0x3a3a4a,{jacket:0x3a8ac8}));
    /* 카고 팔레트와 지게차 느낌 */
    B(1.8,.15,1.4,0x8a6a3a,-3,.28,-2.6);B(1.4,.8,1,0xd8b060,-3,.7,-2.6);B(2,1.1,1.4,0xe8b030,3.4,.6,-3);B(1.3,.9,1,0x2a2a32,3.2,1.6,-3.1,{ns:true});
    k.o.snapSit=0;run(k,0x0c1228);
  });

  /* ============ 🌧️ 빗소리 다락방 작업실 ============ */
  W('attic_studio',()=>{
    const k=IN('attic_studio',20,12,5.8,0x7a5a3a,0x6a4a30,0x4a3220,'wood',{pos:[11,5.8,14],look:[0,1.8,-3]},{hemi:.85,sun:.2},0x2a1e16,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 경사 지붕 느낌: 양옆 서까래 */
    for(const sx of[-1,1])for(let i=0;i<9;i++)mesh(root,new THREE.BoxGeometry(.25,.25,9),0x3a2616,sx*8.2,5.2,-4+i*1.3,0,0,sx*.52).rotation.set(0,0,sx*.52);
    for(let i=0;i<9;i++)B(16.6,.25,.25,0x3a2616,0,5.9,-5+i*1.1,{ns:true});
    /* 둥근 큰 창과 빗줄기, 번개 */
    mesh(root,new THREE.CylinderGeometry(2.4,2.4,.2,28),0x2a1e16,0,3.2,zb+.1,PI/2,0,0);const win=mesh(root,new THREE.CylinderGeometry(2.1,2.1,.1,28),0x2a3a5a,0,3.2,zb+.22,PI/2,0,0);
    B(.12,4.2,.1,0x2a1e16,0,3.2,zb+.3,{ns:true});B(4.2,.12,.1,0x2a1e16,0,3.2,zb+.3,{ns:true});
    const rain=[];for(let i=0;i<26;i++)rain.push(glow(.04,.5,.02,0xbfd8ff,(rnd(i)-.5)*3.6,3.2+(rnd(i+3)-.5)*3.6,zb+.34,root));k.ticks.push(T=>rain.forEach((m,i)=>{m.position.y-=.05+(i%3)*.01;if(m.position.y<1.1)m.position.y=5.2}));
    k.ticks.push(T=>{const f=(Math.sin(T*.9)>.97)?1:0;win.material.color.setHex(f?0xdfeaff:0x2a3a5a)});
    /* 업라이트 피아노 */
    B(2.6,1.6,.9,0x1a1a22,-6,.8,zb+1.1);B(2.6,.08,.5,0xe8e4dc,-6,1.1,zb+1.65,{ns:true});for(let i=0;i<14;i++)B(.05,.06,.46,0x1a1a22,-7.2+i*.17,1.16,zb+1.66,{ns:true});B(2.6,.1,1,0x1a1a22,-6,1.65,zb+1.1,{ns:true});
    chair(root,-6,-2,0x5a3a22,0x5a3a22);k.npc(-6,-2,PI,'sit',false,29,out(0xc8d0e0,0x3a3a4a));
    /* 책상: 악보 더미 · 램프 */
    B(3.8,.1,1.4,0x6a4a2a,5,.92,-3.4);for(const dx of[-1.7,1.7])for(const dz of[-.5,.5])B(.1,.92,.1,0x3a2616,5+dx,.46,-3.4+dz,{ns:true});
    for(let i=0;i<7;i++)B(.5,.03+rnd(i)*.04,.7,[0xf4f0e0,0xe8dcc0][i%2],3.9+i*.4,.99+i*.01,-3.4+(i%2)*.2,{ns:true});B(.3,.5,.3,0x2a2a32,6.4,1.2,-3.6,{ns:true});glow(.5,.18,.4,0xffe0a0,6.4,1.5,-3.6,root);k.lamp(6.4,1.6,-3.2,0xffd890,.7,7);
    /* 이젤과 기타, 턴테이블 */
    for(let i=0;i<3;i++){const a=i*2.09;B(.05,1.6,.05,0x6a4a2a,-2+Math.cos(a)*.3,.8,-4+Math.sin(a)*.3,{ns:true})}B(1.2,.9,.04,0xf4f0e8,-2,1.7,-4.1,{ns:true});
    B(.5,1.2,.18,0xc88a4a,9.2,1.6,-2);B(.1,.8,.06,0x3a2616,9.2,2.6,-2,{ns:true});B(1.4,.9,.7,0x4a3220,-9,.45,-1);mesh(root,new THREE.CylinderGeometry(.35,.35,.04,14),0x1a1a22,-9,.92,-1);
    /* 줄 전구와 램프 */
    const bl=[];for(let i=0;i<10;i++)bl.push(glow(.18,.18,.18,0xffd890,-6.5+i*1.4,4.3-Math.abs(i-4.5)*.12,-1.2,root));sparkle(k,bl,.8);k.lamp(0,4.4,-2,0xffd890,.7,13);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🏮 등불 야시장 ============ */
  W('night_market',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0820');g.addColorStop(1,'#3a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h);stars(c,w,h,70);c.fillStyle='#1a1028';for(let i=0;i<14;i++){const bw=40+rnd(i)*60,bh=40+rnd(i+9)*90;c.fillRect(i*w/14,h*.82-bh,bw,bh+80);for(let j=0;j<6;j++)if(rnd(i*7+j)>.5){c.fillStyle='#ffd070';c.fillRect(i*w/14+8+(j%3)*14,h*.82-bh+10+Math.floor(j/3)*22,6,8);c.fillStyle='#1a1028'}}};
    const k=OUT('night_market',0x3a3238,sky,{pos:[9,5.4,13.4],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.9,sun:.2},0x120a22);const {B,M,root}=k;
    /* 바닥 무늬 */
    for(let i=0;i<12;i++)B(14,.01,.06,0x4a4248,0,.012,-12+i*2,{ns:true});
    /* 좌우 노점 줄 */
    const cols=[0xe84a4a,0xe8b030,0x4a9ae8,0x6ad86a,0xe84ab0];
    for(const sx of[-1,1])for(let i=0;i<4;i++){const x=sx*7.6,z=-1.4-i*3.2,c=cols[(i+(sx>0?2:0))%5];B(2.8,1,1.8,0x4a3a2a,x,.5,z);B(3,.2,2.2,c,x,2.6,z-.2,{ns:true});for(const dz of[-.9,.9])B(.1,2.5,.1,0x2a2a32,x-sx*1.2,1.25,z+dz,{ns:true});
      for(let j=0;j<4;j++){const food=mesh(root,new THREE.SphereGeometry(.2,6,5),[0xe8802a,0xf4d060,0xc84a3a,0x8a5a2a][j],x+(j-1.5)*.55*-1,1.15,z+.2)}
      glow(.4,.5,.4,0xff4a2a,x+sx*-1.3,2.3,z+.9,root);k.lamp(x,2.2,z+.4,0xffb860,.6,6)}
    /* 증기 */
    const sm=[];for(let i=0;i<10;i++)sm.push(glow(.3,.3,.3,0xe8e0e8,(i%2?7.6:-7.6),1.3,-1.4-(i%4)*3.2,root));k.ticks.push(T=>sm.forEach((m,i)=>{const q=(T*.4+i*.19)%1;m.position.y=1.3+q*1.4;m.material.transparent=true;m.material.opacity=(1-q)*.35}));
    /* 머리 위 등불 줄 */
    const bl=[];for(let r=0;r<5;r++)for(let i=0;i<10;i++){const x=-6.6+i*1.47,z=-1-r*3;bl.push(glow(.4,.5,.4,[0xff3a2a,0xffb030,0xff6a2a][(i+r)%3],x,3.7-Math.sin(i/9*PI)*-.1,z,root))}for(let r=0;r<5;r++)B(15,.02,.02,0x2a2a32,0,3.9,-1-r*3,{ns:true});sparkle(k,bl,.7);
    /* 입구 아치와 간판 */
    for(const x of[-5,5])B(.4,6,.4,0xb82a2a,x,3,-14);B(11,.5,.6,0xb82a2a,0,6.2,-14);B(11.4,.3,1,0x2a2a32,0,6.6,-14,{ns:true});canvasPlane(5,1,500,100,(c,w,h)=>{c.fillStyle='#2a0a0a';c.fillRect(0,0,w,h);c.fillStyle='#ffd070';c.font="bold 60px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('밤 도 깨 비 시 장',w/2,h/2)},root,0,5.6,-13.6);
    /* 사람들: 가운데 길은 비워 둠 */
    k.npc(-4,-2.2,PI*.9,'idle',true,34,out(0x3a9a6a,0x3a3a4a));k.npc(-3,-2,-PI*.9,'idle',false,29,out(0xe86a9a,0x3a3a4a));k.npc(4.2,-4.4,PI*.8,'idle',false,41,out(0xe8b030,0x3a3a4a));k.npc(-4.6,-7,PI*.9,'idle',true,52,out(0x6a6ac8,0x3a3a4a));k.npc(3.2,-8,-PI*.8,'idle',true,23,out(0xc84a3a,0x3a3a4a));
    k.o.snapSit=0;run(k,0x120a22);
  });

  /* ============ 🚂 열차 식당칸 ============ */
  W('dining_car',()=>{
    const k=IN('dining_car',22,10,4.2,0x5a3a26,0x7a2a30,0x3a2214,'wood',{pos:[11,5.2,12.4],look:[0,1.5,-2.2]},{hemi:.95,sun:.3},0x1a1016,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 큰 창들과 스크롤하는 풍경 */
    for(let i=0;i<5;i++){const x=-8.4+i*4.2;B(3.2,2.4,.14,0x3a2214,x,2,zb+.1);B(2.9,2.1,.06,0x8ab8ee,x,2,zb+.17,{ns:true})}
    const scenery=[];for(let i=0;i<14;i++){const x0=-10+i*1.6;const t=glow(.7+rnd(i)*.5,.5+rnd(i+9)*.7,.04,[0x2a6a3a,0x3a7a4a,0x1a5a3a,0x6a5a3a][i%4],x0,1.35,zb+.22,root);scenery.push(t)}
    for(let i=0;i<5;i++){B(3.1,2.2,.03,0x6a9ae0,-8.4+i*4.2,2,zb+.1,{ns:true})}
    k.ticks.push(T=>scenery.forEach((m,i)=>{let x=((-10+i*1.6)-T*3.2);x=((x+10)%22.4+22.4)%22.4-10;m.position.x=x;m.visible=[0,1,2,3,4].some(j=>Math.abs(x-(-8.4+j*4.2))<1.2)}));
    for(let i=0;i<5;i++){B(3.4,.2,.16,0x3a2214,-8.4+i*4.2,3.3,zb+.24,{ns:true});B(.16,2.4,.12,0x3a2214,-6.8+i*4.2-4.2+.0,2,zb+.24,{ns:true})}
    /* 식탁(양쪽 줄) + 흰 천 + 램프 + 의자 */
    const tb=(x,z,sit)=>{B(1.5,.1,1.1,0xf4f0e8,x,.92,z);B(.1,.9,.1,0x4a3a2a,x,.46,z,{ns:true});B(.4,.26,.16,0xe8e0d0,x,1.05,z,{ns:true});B(.14,.34,.14,0xe8c060,x+.4,1.1,z,{ns:true});glow(.2,.04,.2,0xffe090,x+.4,1.28,z,root);CYL(k,.06,.06,.3,0xffffff,x-.4,1.1,z);if(sit){chair(root,x-.4,z+.8,0x7a2a30,0x7a2a30);}};
    tb(-8,-3.4,1);tb(-5.2,-3.4,1);tb(8.4,-3.4,1);
    k.npc(-8.4,-2.6,PI,'sit',false,41,out(0xd8a0c0,0x3a3a4a));k.npc(-5.6,-2.6,PI,'sit',true,56,out(0x5a6a8a,0x3a3a4a));k.npc(8,-2.6,PI,'sit',true,33,out(0x8a4a3a,0x3a3a4a));
    /* 바 카운터 */
    B(4.6,1.1,.9,0x4a2a18,3,.55,-3.8);B(4.8,.1,1.1,0xd8c8a0,3,1.15,-3.8,{ns:true});for(let i=0;i<5;i++)CYL(k,.07,.07,.4,[0x3a8a4a,0x8a4a2a,0xe8c060,0x3a4a9a,0xc84a4a][i],1.7+i*.45,1.4,-3.9);
    k.npc(3,-4.5,0,'idle',true,36,out(0xffffff,0x1a1a22,{tie:0xc83a3a}));
    /* 샹들리에 · 선반 */
    for(const x of[-6,0,6]){B(.04,.8,.04,0x3a3a42,x,3.8,-1,{ns:true});glow(.5,.4,.5,0xffd890,x,3.3,-1,root)}k.lamp(0,3.2,-1,0xffd890,.9,14);
    /* 진동 */
    const sh=grp(root,0,0,0);k.ticks.push(T=>{});
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
