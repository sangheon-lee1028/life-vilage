/* ===== 🌟 새 바탕 장면 6곳 (16차 ①) — 색보정실·오디션 블랙박스·마술 소품 공방·소방 훈련탑·데이터센터·벽난로 서재 =====
 * grading_bay · audition_blackbox · illusion_prop_shop · training_tower_yard · data_center_aisle · cabin_study_fireplace
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room18 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);
  const fin=k=>{k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)}};

  /* ============ 🎞️ 색보정실 ============ */
  W('grading_bay',()=>{
    const k=IN('grading_bay',22,11,4.2,0x14141a,0x1c1c24,0x0a0a0e,'carpet',{pos:[11,5,12.8],look:[0,1.8,-2.8]},{hemi:.75,sun:.12},0x06060a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 대형 보정 화면 + 파형 스코프 */
    B(9,3.2,.14,0x050508,-1,2.6,zb+.1);canvasPlane(8.6,2.8,860,280,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#e87a3a');g.addColorStop(.5,'#3a7ae8');g.addColorStop(1,'#3ae8a8');c.fillStyle=g;c.fillRect(0,0,w*.7,h);c.fillStyle='#0a0a12';c.fillRect(w*.7,0,w*.3,h);c.strokeStyle='#4aff8a';c.lineWidth=2;for(let r=0;r<2;r++){c.beginPath();for(let i=0;i<60;i++){const x=w*.72+i*4,y=40+r*120+Math.sin(i*.4+r)*30+rnd(i)*10;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.fillStyle='#ff4a4a';c.fillRect(w*.72,250,40,10);c.fillStyle='#4aff8a';c.fillRect(w*.72+50,250,40,10);c.fillStyle='#4a8aff';c.fillRect(w*.72+100,250,40,10)},root,-1,2.6,zb+.2);
    /* 보정 콘솔 (노브 줄) + 콜러리스트 */
    B(6,.9,1.4,0x24242c,-3,.45,-4.6);B(6,.12,1.6,0x34343e,-3,.95,-4.7,{ns:true});for(let i=0;i<16;i++)B(.14,.1,.14,[0xe84a4a,0x4ae84a,0x4a4ae8,0xe8e84a][i%4],-5.4+i*.32,1.06,-4.8,{ns:true});
    for(const x of[-4.2,-1.8]){chair(root,x,-3.4,0x2a2a32,0x2a2a32);k.npc(x,-3.4,PI,'typing',x<-3,30+(x|0)%4,out(0x3a3a4a,0x14141a))}
    /* 뒷줄 의뢰인 소파 + 하드 드라이브 선반 */
    B(3.2,.5,1,0x3a1a2a,5.4,.25,-4.2);B(3.2,.7,.2,0x3a1a2a,5.4,.75,-4.7,{ns:true});
    for(let r=0;r<3;r++)for(let i=0;i<6;i++){B(.5,.3,.5,0x1c1c24,-9.2+i*.6,.3+r*.4,-3.4+(r*0),{ns:true})}
    for(let i=0;i<8;i++)glow(.1,.06,.04,[0x4aff8a,0xff4a4a][i%2],-9.4+i*.45,1.65,-3.1,root);
    for(let i=0;i<4;i++)glow(2,.06,.1,[0x6a4aff,0xff4a8a][i%2],-7+i*4.6,4,-3,root);k.lamp(0,3.4,-3,0x6a5aff,.6,14);
    fin(k);
  });

  /* ============ 🔦 오디션 블랙박스 ============ */
  W('audition_blackbox',()=>{
    const k=IN('audition_blackbox',22,13,5.4,0x101014,0x0a0a0e,0x1a1a22,'wood',{pos:[11,5.6,13.6],look:[0,1.8,-3.4]},{hemi:.6,sun:.1},0x040406,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 스포트라이트 원 + X 표시 */
    const sp=mesh(root,new THREE.CylinderGeometry(2.6,2.6,.03,32),0xfff4d8,-.2,.04,-4);sp.material=new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.28,depthWrite:false});
    B(.9,.02,.12,0xf4f4f0,-.2,.07,-4,{ns:true});B(.12,.02,.9,0xf4f4f0,-.2,.07,-4,{ns:true});
    /* 조명 스탠드 + 검은 커튼 */
    for(const x of[-5,5]){B(.1,3.4,.1,0x2a2a32,x,1.7,-6,{ns:true});B(.7,.4,.5,0x14141a,x,3.5,-5.8);glow(.5,.3,.05,0xfff8e0,x,3.5,-5.55,root)}
    for(let i=0;i<9;i++)B(1.2,4.6,.12,0x08080c,-9.6+i*2.4,2.5,zb+.15,{ns:true});
    /* 심사위원 테이블 (오른쪽 앞 모서리를 피해 뒤쪽 오른쪽) */
    B(4.6,.8,1.1,0x2a2a32,5.2,.4,-5.2);B(4.8,.06,1.3,0x4a4a54,5.2,.83,-5.2,{ns:true});for(let i=0;i<3;i++){B(.5,.04,.4,0xf4f0e0,4+i*1.2,.89,-5.2,{ns:true});B(.25,.25,.25,0xff4a4a,4.2+i*1.2,.96,-5.4,{ns:true})}
    for(const x of[4,5.2,6.4])k.npc(x,-6.2,0,'idle',x===5.2,36+(x|0)%7,out(0x2a2a3a,0x14141a,{jacket:0x2a2a3a}));
    /* 번호표 의자 줄 */
    for(let i=0;i<4;i++){B(.5,.08,.5,0x6a6a74,-7.4+i*.9,.45,-1.8);B(.5,.5,.08,0x6a6a74,-7.4+i*.9,.76,-2.05,{ns:true});B(.4,.5,.04,0xf4f4f0,-7.4+i*.9,1.4,-1.4,{ns:true})}
    k.npc(-6.2,-1.4,PI*.15,'idle',false,22,out(0xe8d0f0,0x2a2a3a,{skirt:true}));
    k.lamp(0,4.8,-4,0xfff4d8,1.1,12);
    fin(k);
  });

  /* ============ 🎩 마술 소품 공방 ============ */
  W('illusion_prop_shop',()=>{
    const k=IN('illusion_prop_shop',20,11,4.6,0x4a2a1a,0x3a1a2a,0x1a0a10,'wood',{pos:[10,5.2,12.8],look:[0,1.8,-2.8]},{hemi:.95,sun:.2},0x0e060a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 선반: 모자·지팡이·카드 */
    for(let r=0;r<3;r++){B(14,.1,.6,0x2a1208,-.5,1.1+r*1.1,zb+.5,{ns:true});for(let i=0;i<9;i++){const x=-6.4+i*1.5;if(r===0)cyl(root,.28,.28,.4,0x14141a,x,1.5,zb+.5),cyl(root,.4,.4,.05,0x14141a,x,1.3,zb+.5);else if(r===1)B(.5,.4,.4,[0xc82a3a,0xf4c82a,0x2a5ae8][i%3],x,2.5,zb+.5,{ns:true});else{cyl(root,.04,.04,.9,0x1a1a1a,x,3.6,zb+.5);B(.05,.2,.05,0xf4f4f0,x,4.1,zb+.5,{ns:true})}}}
    /* 작업대 + 속임수 상자(별무늬) + 토끼장 */
    B(4.4,1,1.3,0x5a3a22,-4.6,.5,-4.4);B(4.6,.08,1.5,0x8a5a32,-4.6,1.04,-4.4,{ns:true});B(1.6,1,1.2,0x7a1f2b,-4.6,1.6,-4.4);for(let i=0;i<5;i++)glow(.16,.16,.04,0xf4d84a,-5.2+i*.3,1.6+(i%2)*.3,-3.78,root);
    B(1.8,.9,1.1,0xc8a870,3.6,.45,-4.6);for(let i=0;i<8;i++)B(.04,.8,.04,0x6a6e76,2.8+i*.2,.9,-4.1,{ns:true});M(new THREE.SphereGeometry(.3,8,6),0xf4f0e8,3.6,.55,-4.6);
    /* 매달린 카드(흔들림) + 트렁크 */
    const cs=[];for(let i=0;i<7;i++){const g=grp(root,-6+i*2,4,-2.8);box(.02,1,.02,0x3a3a3a,0,.5,0,g,{ns:true});box(.5,.7,.03,[0xf4f4f0,0xc82a2a][i%2],0,-.1,0,g);cs.push([g,i])}k.ticks.push(T=>cs.forEach(([g,i])=>{g.rotation.y=Math.sin(T*.8+i)*.5}));
    B(1.6,.8,1,0x3a1a10,7,.4,-2.2);B(1.6,.12,1,0xc8a860,7,.86,-2.2,{ns:true});
    k.npc(-1.6,-3.6,PI*.1,'idle',true,46,out(0x14141a,0x14141a,{jacket:0x14141a,tie:0xc82a2a}));
    k.lamp(0,3.8,-2.6,0xffc880,.9,16);
    fin(k);
  });

  /* ============ 🧯 소방 훈련탑 ============ */
  W('training_tower_yard',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6aa8e0');g.addColorStop(1,'#eaf2f8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.ellipse(100+i*230,70+rnd(i)*40,80,20,0,0,7);c.fill()}};
    const k=OUT('training_tower_yard',0x7a7a80,sky,{pos:[9.4,5,13.6],look:[0,2.6,-5.6]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.7},0xb8d8f0);const {B,M,root}=k;
    /* 훈련탑: 5층 콘크리트 + 붉은 띠 + 창구멍 + 옥상 난간 */
    const tw=grp(root,4.2,0,-9);box(4,9,3.4,0xb8b4aa,0,4.5,0,tw);for(let f=0;f<4;f++){box(4.06,.3,3.46,0xc82a2a,0,1.6+f*2.2,0,tw);for(const dx of[-1.1,1.1])box(.9,1,.06,0x1a1a22,dx,2.4+f*2.2,1.72,tw)}box(4.2,.2,3.6,0x8a8a90,0,9.1,0,tw);for(let i=0;i<7;i++)box(.08,.9,.08,0x6a6a72,-1.9+i*.63,9.6,1.7,tw,{ns:true});box(.2,.2,.2,0x6a6a72,0,9.8,0,tw);
    cyl(root,.08,.08,9,0xc8ccd4,1.6,4.5,-7.2);for(let f=0;f<4;f++)B(.6,.06,.5,0xc8ccd4,1.6,1.6+f*2.2,-7.1,{ns:true});
    /* 호스 말이 + 소화전 + 콘 + 매트 */
    for(let i=0;i<3;i++)mesh(root,new THREE.TorusGeometry(.5,.14,8,18),i%2?0xe8c82a:0xc8a82a,-7+i*1.3,.2,-4.4,PI/2);
    cyl(root,.2,.24,.9,0xd82a2a,-4.4,.45,-5.6);M(new THREE.SphereGeometry(.22,8,6),0xd82a2a,-4.4,.95,-5.6);
    for(let i=0;i<5;i++)M(new THREE.ConeGeometry(.2,.5,8),0xff7a2a,-10+i*1.3,.25,-1.2);
    B(3,.12,2,0x2a6ac8,-1.4,.06,-6.4,{ns:true});
    /* 불꽃 훈련 장치 */
    const fl=glow(.5,.7,.3,0xff6a1a,1.2,.45,-6.8,root);B(1.2,.3,.8,0x2a2a32,1.2,.15,-6.8);k.ticks.push(T=>{fl.scale.y=.8+Math.sin(T*9)*.3});
    k.npc(-2,-2.6,PI*.9,'idle',true,34,out(0xe8742a,0x2a2a32,{jacket:0xe8742a,cap:0xf4c82a}));k.npc(2.8,-2.8,-PI*.85,'idle',false,28,out(0xe8742a,0x2a2a32,{jacket:0xe8742a,cap:0xf4c82a}));
    k.o.snapSit=0;run(k,0xb8d8f0);
  });

  /* ============ 🖥️ 데이터센터 통로 ============ */
  W('data_center_aisle',()=>{
    const k=IN('data_center_aisle',24,12,4.8,0x24282e,0x1a1e24,0x0a0c10,'concrete',{pos:[12,5.4,13.2],look:[0,1.8,-3.4]},{hemi:.65,sun:.1},0x04060a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 양쪽 서버 랙 줄 (가운데 통로 비움) */
    const leds=[];
    for(const sx of[-1,1])for(let i=0;i<5;i++){const x=sx*(sx<0?7:7.6),z=-1.4-i*1.0;B(1,3,1.1,0x1c2028,x,1.5,z);for(let r=0;r<10;r++){const l=glow(.05,.08,.04,[0x4aff8a,0x4a8aff,0xffb02a][(i+r)%3],x-sx*.52,.4+r*.26,z+(r%3-1)*.25,root);leds.push([l,i*10+r])}}
    k.ticks.push(T=>leds.forEach(([l,i])=>{l.visible=Math.sin(T*(3+i%5)+i)>-.4}));
    /* 천장 케이블 트레이 + 냉각 유닛 */
    B(24,.2,.6,0x4a4e56,0,4.4,-3,{ns:true});B(24,.2,.6,0x4a4e56,0,4.4,-6,{ns:true});for(let i=0;i<6;i++)B(.08,.5,2.6,0x2a2e36,-9+i*3.6,4.1,-4.5,{ns:true});
    B(8,3.4,1,0x2a2e36,0,1.7,zb+.6);for(let i=0;i<4;i++){mesh(root,new THREE.CylinderGeometry(.7,.7,.06,18),0x14161c,-3+i*2,1.9,zb+1.14,PI/2)}
    canvasPlane(5,1.2,500,120,(c,w,h)=>{c.fillStyle='#04141a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;for(let i=0;i<14;i++){const x=rnd(i)*w,y=rnd(i+2)*h;c.beginPath();c.arc(x,y,6,0,7);c.stroke();c.beginPath();c.moveTo(x,y);c.lineTo(rnd(i+5)*w,rnd(i+9)*h);c.stroke()}},root,0,3.9,zb+1.2);
    /* 이동식 노트북 카트 + 기술자 */
    B(1.2,.9,.7,0x4a4e56,-2.6,.45,-5.6);B(.8,.04,.5,0x14161c,-2.6,.93,-5.6,{ns:true});B(.7,.45,.04,0x14161c,-2.6,1.2,-5.8);glow(.6,.35,.02,0x8ad0ff,-2.6,1.2,-5.77,root);
    k.npc(-2.6,-4.6,PI,'typing',true,32,out(0x3a4a6a,0x14161c));k.npc(1.8,-4.2,-PI*.2,'idle',false,29,out(0x2a2a32,0x14161c,{jacket:0x2a2a32}));
    k.lamp(0,3.6,-3,0x6a8aff,.6,14);
    fin(k);
  });

  /* ============ 🔥 벽난로 서재 ============ */
  W('cabin_study_fireplace',()=>{
    const k=IN('cabin_study_fireplace',20,11,4.6,0x5a3a22,0x6a4426,0x2a1608,'wood',{pos:[10,5.2,12.6],look:[0,1.8,-2.8]},{hemi:.85,sun:.15},0x0a0604,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 돌 벽난로 + 불 */
    B(4.6,3.6,1.2,0x7a766e,-5.4,1.8,zb+.8);B(2.4,1.6,.6,0x120a06,-5.4,.9,zb+1.2);const fl=glow(1.2,.9,.2,0xff7a1a,-5.4,.7,zb+1.2,root);k.ticks.push(T=>{fl.scale.y=.85+Math.sin(T*7)*.2;fl.scale.x=.9+Math.sin(T*5+1)*.1});k.lamp(-5.4,1,zb+2,0xff8a3a,1.2,10);
    /* 책장 + 사다리 */
    B(5.6,4,.7,0x3a2210,2.8,2,zb+.5);for(let r=0;r<4;r++){B(5.4,.06,.6,0x5a3a22,2.8,.5+r*.95,zb+.55,{ns:true});for(let i=0;i<18;i++)B(.22,.6+rnd(i+r)*.2,.4,[0x7a2a2a,0x2a4a6a,0x5a6a2a,0xc8a860,0x4a3a6a][(i+r)%5],.3+i*.28,.85+r*.95,zb+.55,{ns:true})}
    /* 비 내리는 창 */
    B(2.8,2.4,.1,0x1a2a3a,8.6,2.6,-3);canvasPlane(2.4,2,240,200,(c,w,h)=>{c.fillStyle='#0a1828';c.fillRect(0,0,w,h);c.strokeStyle='rgba(170,200,230,.5)';for(let i=0;i<40;i++){const x=rnd(i)*w,y=rnd(i+3)*h;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+22);c.stroke()}},root,8.6,2.6,-2.93);
    /* 책상 + 서류 + 램프 + 의자 */
    B(3.6,.12,1.4,0x5a3a22,4.6,.95,-3.6);for(const dx of[-1.6,1.6])B(.12,.9,1.3,0x3a2210,4.6+dx,.45,-3.6,{ns:true});for(let i=0;i<4;i++)B(.5,.04,.4,0xf4f0e0,3.6+i*.5,1.03,-3.6,{ns:true});B(.14,.5,.14,0x2a2a2a,5.9,1.3,-3.6,{ns:true});glow(.4,.2,.4,0xffe8a8,5.9,1.6,-3.6,root);
    chair(root,4.6,-2.4,0x4a2a18,0x4a2a18);k.npc(4.6,-2.4,PI,'sit',true,52,out(0x6a4a3a,0x2a2a32,{jacket:0x6a4a3a}));
    /* 안락의자 + 러그 */
    B(5,.03,3,0x7a2a22,-2.4,.03,-3,{ns:true});B(1.4,.7,1.2,0x5a2a22,-4.6,.35,-2.6);B(1.4,.9,.3,0x5a2a22,-4.6,.8,-3.2,{ns:true});
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
