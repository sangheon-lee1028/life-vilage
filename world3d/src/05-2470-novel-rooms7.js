/* ===== 🌟 새 바탕 장면 5곳 (7차) — 회의실·콘서트홀·촬영장·학교·스튜디오 자리에 변화 =====
 * bunker_ops 지하 상황실 · ruin_amphitheater 노을 원형극장 유적 · backlot_western 서부극 야외 세트 · field_trip_hill 소풍 언덕 · talk_show_set 토크쇼 스튜디오
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room7 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 🛰️ 지하 상황실 ============ */
  W('bunker_ops',()=>{
    const k=IN('bunker_ops',22,13,5.6,0x2a2e3a,0x1c2230,0x141824,'concrete',{pos:[11.4,6.2,14.8],look:[0,1.8,-3]},{hemi:.85,sun:.2},0x0e1220,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 영상 벽 6면 + 움직이는 점 */
    const blips=[];for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-6+c*6,y=3.9-r*1.9;B(5.6,1.7,.16,0x0a0c14,x,y,zb+.1);const g=glow(5.3,1.5,.03,[0x0a2a4a,0x0a3a2a,0x2a0a3a][(r+c)%3],x,y,zb+.2,root);for(let i=0;i<5;i++)blips.push(glow(.16,.16,.04,[0x7bf0ff,0xffe04a,0xff4a8a][i%3],x-2+i*.8,y+(i%2?.3:-.3),zb+.24,root))}
    k.ticks.push(T=>blips.forEach((m,i)=>{m.position.x+=Math.sin(T*.5+i)*.004;m.visible=Math.sin(T*2+i*1.7)>-.5}));
    for(let i=0;i<3;i++)label(root,2,.28,['SECTOR 07','LINK 98%','STANDBY'][i],'#7bf0ff','#0a1a2a',-6+i*6,5,zb+.22,30);
    /* 가운데 왼쪽: 홀로그램 지도 테이블 */
    B(7,.9,3.2,0x1a2230,-6,.45,-4.6);B(6.6,.06,2.8,0x0a2a4a,-6,.93,-4.6,{ns:true});const gl=glow(6.2,.04,2.4,0x2aa0ff,-6,.98,-4.6,root);gl.material.transparent=true;gl.material.opacity=.55;
    for(let i=0;i<7;i++)B(.04,.005,2.4,0x7bf0ff,-8.6+i*.85,1.01,-4.6,{ns:true});for(let j=0;j<4;j++)B(6.2,.005,.04,0x7bf0ff,-6,1.01,-5.6+j*.7,{ns:true});
    const mk=[];for(let i=0;i<5;i++)mk.push(glow(.2,.5,.2,[0xff4a4a,0xffe04a,0x4aff8a][i%3],-8+i*1.1,1.3,-4.6+(i%2-.5),root));k.ticks.push(T=>mk.forEach((m,i)=>{m.position.y=1.3+Math.sin(T*2+i)*.1}));
    /* 오른쪽 콘솔 두 줄과 앉은 요원 */
    for(const x of[4.2,7.4]){B(2.6,.1,1.2,0x2a3040,x,.92,-3.6);B(2.6,.92,.12,0x1a2030,x,.46,-3.1,{ns:true});B(.8,.6,.06,0x0a0c14,x,1.35,-4);glow(.7,.5,.03,0x4aff8a,x,1.35,-3.96,root);B(.6,.03,.3,0x3a4050,x,1,-3.4,{ns:true});chair(root,x,-2.5,0x2a2a34,0x2a2a34)}
    k.npc(4.2,-2.5,PI,'typing',true,33,out(0x3a4a6a,0x1a1a22));k.npc(7.4,-2.5,PI,'typing',false,28,out(0x4a6a5a,0x1a1a22));
    /* 회전 경광등 */
    const red=grp(root,9.8,4.6,zb+.6);const rl=glow(.4,.4,.4,0xff2a2a,0,0,0,red);const rb=glow(.1,.1,3,0xff4a4a,0,0,1.5,red);rb.material.transparent=true;rb.material.opacity=.3;k.ticks.push(T=>{red.rotation.y=T*3});
    for(let i=0;i<6;i++)B(.18,.18,.18,0x2a2a32,-10.2,.3+i*.7,2+i*.001,{ns:true});
    for(const x of[-9.8,9.8])B(.4,5.6,.4,0x2a3040,x,2.8,-3);k.lamp(0,4.8,-2,0x7bb8ff,.6,16);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🏛️ 노을 원형극장 유적 ============ */
  W('ruin_amphitheater',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a6ab8');g.addColorStop(.5,'#f0907a');g.addColorStop(1,'#ffd890');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe8b8';c.beginPath();c.arc(w*.3,h*.72,38,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(80+i*120,60+(i%2)*40,64,10,0,0,PI*2);c.fill()}c.fillStyle='#6a5a6a';c.beginPath();c.moveTo(0,h*.8);for(let x=0;x<=w;x+=22)c.lineTo(x,h*.72-Math.max(0,Math.sin(x*.014+.4))*30);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('ruin_amphitheater',0xd8c498,sky,{pos:[9.6,5.8,14.4],look:[0,1.6,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.9},0xf0b890);const {B,M,root}=k;
    /* 반원 계단식 관람석 (아치 모양으로 층층이) */
    const cx=0,cz=-4;for(let r=0;r<7;r++){const R=7+r*1.25,h=.45*(r+1),n=22;for(let i=0;i<n;i++){const a=-PI*.46+i/(n-1)*PI*.92-PI/2*0;const ang=a-PI/2+PI;const x=cx+Math.sin(a)*R*1.15,z=cz-Math.cos(a)*R;if(rnd(r*31+i)>.9)continue;const m=mesh(root,new THREE.BoxGeometry(R*PI*.92/n*1.12,h,1.25),[0xcfc0a0,0xc4b490,0xd8c8a8][(r+i)%3],x,h/2,z,0,-a,0);}}
    /* 무대 원반 */
    CYL(k,5.4,5.6,.25,0xd8ccb0,0,.12,-3.4);for(let i=0;i<16;i++){const a=i/16*PI*2;B(.08,.02,5,0xb8a888,0,.26,-3.4,{ns:true}).rotation.y=a}
    /* 기둥(부러진 것 포함) */
    const col=(x,z,h)=>{CYL(k,.5,.62,h,0xe8dcc4,x,h/2,z);B(1.4,.3,1.4,0xd8ccb0,x,h+.15,z);B(1.2,.3,1.2,0xcfc0a0,x,.15,z)};
    col(-6,-2.2,5.2);col(-4.2,-2.2,3.2);col(6,-2.2,5.4);col(7.6,-2.4,2.2);col(-9.6,-5,4.4);col(9.8,-6,4.6);B(2.6,.6,1.2,0xd8ccb0,-5.1,5.5,-2.2);
    /* 사이프러스 나무 */
    for(const [x,z] of[[-12,-3],[11.6,-1.8],[-10.8,1.6]]){CYL(k,.12,.2,.8,0x4a3a2a,x,.4,z);const t=mesh(root,new THREE.ConeGeometry(.8,4.6,8),0x2a5a3a,x,3,z)}
    /* 횃불 */
    const fl=[];for(const x of[-3,3]){CYL(k,.06,.08,1.8,0x4a3220,x,.9,1.2);fl.push(glow(.3,.5,.3,0xff8a2a,x,2,1.2,root));k.lamp(x,2,1.2,0xff9a4a,.8,7)}k.ticks.push(T=>fl.forEach((m,i)=>{m.scale.y=1+Math.sin(T*10+i*2)*.3;m.position.y=2+m.scale.y*.1}));
    /* 연주자 의자와 악기 받침(뒤쪽 무대 위) */
    for(const dx of[-1.4,0,1.4]){B(.9,.06,.9,0xc8a060,dx,.4,-3.2,{ns:true})}
    /* 먼지와 새 */
    const bd=[];for(let i=0;i<5;i++)bd.push(glow(.4,.04,.12,0x3a3a42,0,0,0,root));k.ticks.push(T=>bd.forEach((m,i)=>{const q=(T*.04+i*.2)%1;m.position.set(-20+q*40,9+Math.sin(T*1.5+i)*.5+i*.8,-20);m.rotation.z=Math.sin(T*6+i)*.4}));
    k.npc(-7.6,.6,PI*.8,'idle',false,34,out(0xc88a5a,0x3a3a4a));k.npc(8,.2,-PI*.8,'idle',true,47,out(0x4a6a8a,0x3a3a4a));
    k.o.snapSit=0;run(k,0xf0b890);
  });

  /* ============ 🤠 서부극 야외 세트 ============ */
  W('backlot_western',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a8ad8');g.addColorStop(.7,'#ffc88a');g.addColorStop(1,'#ffe0a8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<4;i++){c.beginPath();c.ellipse(70+i*140,60+(i%2)*30,66,11,0,0,PI*2);c.fill()}c.fillStyle='#c8683a';c.beginPath();c.moveTo(0,h*.8);c.lineTo(w*.1,h*.55);c.lineTo(w*.2,h*.55);c.lineTo(w*.26,h*.8);c.lineTo(w*.5,h*.8);c.lineTo(w*.62,h*.5);c.lineTo(w*.74,h*.5);c.lineTo(w*.82,h*.8);c.lineTo(w,h*.8);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('backlot_western',0xd8b078,sky,{pos:[9.4,5.6,13.8],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.95},0xf4c890);const {B,M,root}=k;
    /* 거리 양쪽 가짜 건물 */
    const bld=(x,z,w,h,c,txt)=>{B(w,h,.4,c,x,h/2,z);B(w+.6,.5,.7,0x6a4a2a,x,h+.25,z);for(let i=0;i<2;i++){B(.9,1.2,.1,0x3a2a1a,x-w*.25+i*w*.5,2.4,z+.25,{ns:true});}B(1,2.2,.12,0x4a2a16,x,1.1,z+.25);label(root,Math.min(w-.4,3.4),.6,txt,'#3a1a0a','#e8d0a0',x,h-.7,z+.27,38);B(w,.14,1.6,0x8a5a2a,x,.35,z+.9);for(const dx of[-w*.4,w*.4])B(.14,.9,.14,0x6a4a2a,x+dx,.55,z+1.5,{ns:true});B(w,.14,1.6,0x7a4a22,x,2.9,z+.9,{ns:true})};
    bld(-9,-3,5.4,5.2,0xc8884a,'SALOON');bld(-9,-8.4,5.4,4.6,0xb8a078,'BANK');bld(9,-3.6,5.4,5.4,0xa86a4a,'HOTEL');bld(9,-9,5.4,4.8,0x8aa0a8,'GENERAL STORE');
    /* 뒷배경: 교회 첨탑과 물탑 */
    B(4,6,2.4,0xe8e0d0,-1,3,-18);mesh(root,new THREE.ConeGeometry(2.4,2.6,4),0x8a3a2a,-1,7.2,-18,0,PI/4,0);B(.2,1.4,.2,0x4a3a2a,-1,9.2,-18);
    CYL(k,1.6,1.6,2.6,0x8a5a3a,-8,6.6,-16);for(const dx of[-1.1,1.1])for(const dz of[-1.1,1.1])B(.2,5.6,.2,0x6a4a2a,-8+dx,2.8,-16+dz,{ns:true});
    /* 촬영 장비: 레일 위 카메라, 붐마이크, 조명 반사판 */
    B(.2,.1,6,0x4a4a52,-3,.1,-1.8);B(.2,.1,6,0x4a4a52,-2.2,.1,-1.8);const cam=grp(root,-2.6,0,-3.6);{const b=Bx(cam);b(1,.2,1,0x2a2a32,0,.3,0,{ns:true});b(.2,1.2,.2,0x2a2a32,0,.9,0,{ns:true});b(.8,.6,1,0x2a2a32,0,1.7,0,{ns:true});b(.4,.4,.5,0x1a1a22,0,1.7,-.7,{ns:true})}k.ticks.push(T=>{cam.position.z=-2.8+Math.sin(T*.4)*1.1});
    B(.05,3,.05,0x4a4a52,4.6,1.5,-2,{ns:true});B(.05,.05,2.4,0x4a4a52,4.6,3,-1,{ns:true});B(.1,.14,.5,0x1a1a22,4.6,3,.2,{ns:true});
    {const g=grp(root,-5.8,0,.6);const r=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.05,16),new THREE.MeshLambertMaterial({color:0xe8e8f0}));r.rotation.x=PI/2.4;r.position.y=1.3;g.add(r);B(.06,1.3,.06,0x4a4a52,-5.8,.65,.6,{ns:true})}
    /* 감독 의자 두 개와 앉은 감독 */
    for(const x of[2.6,3.7])chair(root,x,-.2,0xc84a3a,0xc84a3a);k.npc(3.15,-.2,PI,'sit',true,52,out(0x2a2a32,0xc8b890,{cap:0x2a2a32}));
    /* 카우보이 엑스트라 */
    k.npc(-3.4,-6,PI*.9,'idle',true,38,out(0xc8a070,0x3a4a6a,{cap:0x6a4a2a}));k.npc(4.6,-7,-PI*.9,'idle',false,30,out(0xe8d8c0,0x8a3a3a,{skirt:true}));
    /* 말 매는 기둥, 통, 선인장 */
    B(2.2,.14,.14,0x6a4a2a,-5.6,1,-5.3,{ns:true});for(const dx of[-1,1])B(.14,1.1,.14,0x6a4a2a,-5.6+dx,.55,-5.3,{ns:true});CYL(k,.5,.5,.7,0x7a5a32,6,.35,-1.2);
    for(const [x,z] of[[11,2],[-12,-1]]){CYL(k,.3,.3,2.2,0x3a8a4a,x,1.1,z);B(.6,.18,.18,0x3a8a4a,x-.4,1.4,z,{ns:true});B(.18,.7,.18,0x3a8a4a,x-.7,1.7,z,{ns:true})}
    /* 구르는 풀뭉치 */
    const tw=mesh(root,new THREE.IcosahedronGeometry(.5,0),0xb8984a,0,.5,-1);k.ticks.push(T=>{const q=(T*.12)%1;tw.position.set(-14+q*28,.5+Math.abs(Math.sin(T*3))*.3,-7);tw.rotation.z=-T*3});
    k.o.snapSit=1;run(k,0xf4c890);
  });

  /* ============ 🪁 소풍 언덕 ============ */
  W('field_trip_hill',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6ab0f0');g.addColorStop(1,'#e8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(60+i*110,50+(i%3)*34,58,12,0,0,PI*2);c.fill()}c.fillStyle='#8ac078';c.beginPath();c.moveTo(0,h*.84);for(let x=0;x<=w;x+=20)c.lineTo(x,h*.7+Math.sin(x*.02)*14);c.lineTo(w,h);c.lineTo(0,h);c.fill()};
    const k=OUT('field_trip_hill',0x6ac060,sky,{pos:[9,5.4,13],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1.05,sun:.9},0xbfe0f8);const {B,M,root}=k;
    /* 언덕 */
    {const h=new THREE.Mesh(new THREE.SphereGeometry(14,24,10,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0x78c868}));h.position.set(0,-2.4,-16);h.scale.set(1.6,.5,.9);root.add(h)}
    /* 큰 나무 */
    CYL(k,.5,.7,4.6,0x6a4a2a,6.8,2.3,-5.6);for(let i=0;i<7;i++)M(new THREE.SphereGeometry(1.9+(i%3)*.4,9,7),[0x3a9a4a,0x4aaa52,0x2e8a3e][i%3],6.8+Math.cos(i*1.1)*1.9,5.4+(i%3)*.6,-5.6+Math.sin(i*1.1)*1.7);
    /* 도시락 바구니와 보온병 */
    for(const [x,z,c] of[[-2.6,-2.4,0xc89a5a],[2.4,-3.2,0xc89a5a]]){B(.8,.4,.6,c,x,.2,z);B(.9,.08,.7,0xe8d8a8,x,.44,z,{ns:true});CYL(k,.1,.1,.4,0xc83a3a,x+.7,.2,z)}
    /* 연 날리기 */
    const kt=[];for(let i=0;i<3;i++){const g=grp(root,0,0,0);const d=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshLambertMaterial({color:[0xff5a5a,0xffe04a,0x4aaaff][i],side:THREE.DoubleSide}));d.rotation.z=PI/4;g.add(d);B(.02,2.4,.02,0xffffff,0,-1.2,0,{ns:true});kt.push([g,i]);g.position.set(-6+i*2.6,6+i*.6,-8-i)}
    k.ticks.push(T=>kt.forEach(([g,i])=>{g.position.y=6+i*.6+Math.sin(T*1.2+i)*.4;g.position.x=-6+i*2.6+Math.sin(T*.7+i)*.8;g.rotation.z=Math.sin(T*1.5+i)*.2}));
    /* 꽃밭과 나비 */
    for(let i=0;i<40;i++)M(new THREE.SphereGeometry(.11,5,4),[0xffe04a,0xffffff,0xff8aaa,0xaa8aff][i%4],-11+rnd(i)*22,.12,-1-rnd(i+4)*5);
    const bf=[];for(let i=0;i<6;i++)bf.push(glow(.16,.02,.14,[0xffe04a,0xffffff,0xf4a0c0][i%3],0,0,0,root));k.ticks.push(T=>bf.forEach((m,i)=>{m.position.set(-6+i*2.4+Math.sin(T*.6+i)*2,1.4+Math.sin(T*2+i)*.4,-2+Math.cos(T*.5+i)*2);m.rotation.z=Math.sin(T*14+i)*.7}));
    /* 아이들(작게) + 선생님 */
    const kid=(x,z,yaw,c,pose)=>{const p=k.npc(x,z,yaw,pose||'idle',i2(x),11,out(c,0x3a3a4a));return p};const i2=x=>x>0;
    for(const [x,z,yw,c] of[[-4.6,-3.4,PI*.8,0xff6a6a],[-3.6,-4.4,PI,0x4aaaff],[-5.6,-4.6,PI*.9,0xffe04a],[4.2,-1.8,-PI*.8,0x6ad86a],[3.2,-5,PI*.8,0xaa6aff]])kid(x,z,yw,c);
    k.npc(-7.6,-.4,PI*.8,'idle',false,32,out(0x3a8a6a,0x3a3a4a));
    /* 풍선 아치 */
    for(const x of[-3,3]){B(.1,3,.1,0xe8e4dc,x*2.2,1.5,-9);}for(let i=0;i<11;i++){const a=i/10*PI;mesh(root,new THREE.SphereGeometry(.26,7,5),[0xff5a5a,0xffe04a,0x4aaaff,0x6ad86a][i%4],Math.cos(a)*-6.6,3+Math.sin(a)*1.1,-9)}
    k.o.snapSit=0;run(k,0xbfe0f8);
  });

  /* ============ 🎙️ 토크쇼 스튜디오 ============ */
  W('talk_show_set',()=>{
    const k=IN('talk_show_set',24,13,6.8,0x2a2a38,0x1a1a28,0x14141e,'carpet',{pos:[12,6.4,15],look:[0,2,-3.4]},{hemi:.95,sun:.25},0x10101c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 야경 LED 패널 */
    B(14,4.4,.2,0x0a0a14,0,3.2,zb+.1);canvasPlane(13.4,4,670,200,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14143a');g.addColorStop(1,'#5a2a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<70;i++){c.globalAlpha=.3+rnd(i)*.7;c.fillRect(rnd(i)*w,rnd(i+9)*h*.4,1.4,1.4)}c.globalAlpha=1;for(let i=0;i<26;i++){const bw=14+rnd(i)*40,bh=40+rnd(i+30)*120,x=i*(w/26);c.fillStyle='#14102a';c.fillRect(x,h-bh,bw,bh);for(let j=0;j<Math.floor(bh/14);j++)for(let m=0;m<Math.floor(bw/10);m++)if(rnd(i*97+j*7+m)>.55){c.fillStyle='#ffd878';c.fillRect(x+3+m*10,h-bh+4+j*14,4,7)}}},root,0,3.2,zb+.22);
    for(const [x,c] of[[-7,0xff3aa8],[7,0x3aeaff]])glow(.14,4.4,.1,c,x,3.2,zb+.3,root);glow(14,.1,.1,0xa03aff,0,5.4,zb+.3,root);
    /* 진행자 책상 (왼쪽 뒤) */
    B(4.4,1.1,1.2,0x3a2a4a,-6,.55,-4.2);B(4.6,.1,1.4,0xe8e0f0,-6,1.15,-4.2,{ns:true});CYL(k,.1,.1,.2,0xffffff,-5,1.3,-4.2);B(.6,.04,.4,0x0a0a14,-7,1.2,-4.2,{ns:true});
    chair(root,-6,-2.8,0x4a3a6a,0x4a3a6a);k.npc(-6,-2.8,PI,'sit',true,42,GKSUIT(0x1a1a3a));
    /* 게스트 소파 (오른쪽 뒤) */
    for(const x of[4,5.2,6.4])chair(root,x,-3.2,0xc83a5a,0xc83a5a);k.npc(4.6,-3.2,PI,'sit',false,31,out(0xf4c840,0x2a2a38));k.npc(5.8,-3.2,PI,'sit',true,36,out(0x3a8ac8,0x2a2a38));
    B(1.4,.1,.9,0xe8e0f0,5.2,.5,-4.4);B(.1,.5,.1,0x6a6a72,5.2,.25,-4.4,{ns:true});
    /* 방청석 (오른쪽 계단) */
    for(let r=0;r<3;r++){B(5,.4*(r+1),1.2,0x2a2a3a,10,.2*(r+1),-1.2-r*1.4);for(let i=0;i<5;i++)for(const s of[0]){CYL(k,.22,.24,.6,[0xe85a7a,0x4a8ae8,0xf4c840,0x6ad88a,0xaa6ae8][(i+r)%5],8+i*.9,.4*(r+1)+.3,-1.2-r*1.4);M(new THREE.SphereGeometry(.2,6,5),0xd8b898,8+i*.9,.4*(r+1)+.8,-1.2-r*1.4)}}
    /* 조명 트러스와 카메라 */
    B(20,.3,.3,0x2a2a32,0,6.2,-1,{ns:true});B(20,.3,.3,0x2a2a32,0,6.2,-6,{ns:true});const sp=[];for(let i=0;i<9;i++)sp.push(glow(.7,.2,.7,[0xffe8c0,0xff7ad8,0x7ad8ff][i%3],-8+i*2,6,-3.5,root));k.ticks.push(T=>sp.forEach((m,i)=>{m.visible=Math.sin(T*1.5+i)>-.8}));
    for(const x of[-8,8.6]){const g=grp(root,x,0,2.8);const b=Bx(g);b(.4,1.4,.4,0x2a2a32,0,.7,0,{ns:true});b(.8,.6,1.2,0x1a1a22,0,1.7,0,{ns:true});b(.4,.4,.5,0x0a0a14,0,1.7,-.8,{ns:true});glow(.1,.1,.06,0xff2a2a,.3,1.9,-.62,g);g.rotation.y=x<0?-.4:.4}
    B(2.6,.7,.16,0x1a1a22,0,5.4,zb+1.2,{ns:true});{const air=glow(2.4,.54,.06,0xff2a2a,0,5.4,zb+1.3,root);k.ticks.push(T=>{air.visible=(T%6)<5})}label(root,2.3,.5,'ON  AIR','#ffe8e8','#00000000',0,5.4,zb+1.34,36);
    k.lamp(0,5.4,-1,0xffe8d0,1,18);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
