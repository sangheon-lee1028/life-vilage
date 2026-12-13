/* ===== 여행지 9곳·운동장 6곳을 더 독특하게: 상징 건물 · 날씨 · 움직이는 소품 =====
 * 이미 있는 장면(05-0060-travel, 05-0070-sports)에 덧붙인다. 장면마다 분위기가 완전히 다르게 보이도록 배경·움직임을 얹는다. */
/* aug(장면, 꾸미기): 이미 있는 장면에 소품·조명을 덧붙인다.
 * ⚡ 아직 안 만든 장면이면(나중 단계 장면) 지금 만들지 않고 꾸미기만 기억해 두었다가, 그 장면이 만들어진 직후에 붙인다(build.py w3dRun).
 *    예전에는 꾸미려고 장면을 바로 만들어서, 중학생 때 우주센터·병원장실 같은 장면까지 미리 만들어졌다. */
function augApply(key,fn){const o=SCENES_RAW[key]||SCENES[key];if(!o)return;const prev=o.tick,fns=[];fn(o.root,Bx(o.root),o,f=>fns.push(f));o.tick=(T,pose,me)=>{if(prev)prev(T,pose,me);for(const f of fns)f(T,pose,me)}}
function aug(key,fn){if(W3AUGQ.on&&!W3DREC&&!(key in SCENES_RAW)){(W3AUGQ.q[key]=W3AUGQ.q[key]||[]).push(fn);return}augApply(key,fn)}
/* 떨어지는 입자(꽃잎·눈·낙엽): 위에서 아래로, 좌우로 살랑 */
function fall(root,n,color,size,area,top,speed,sway){
  const m=[];for(let i=0;i<n;i++){const b=box(size,size,size*.6,color,0,0,0,root,{ns:true});b.userData={x:rand(-area,area),z:rand(-area*.7,area*.5),o:rand(0,50),s:speed*rand(.7,1.3)};m.push(b)}
  return T=>{for(const b of m){const u=b.userData,k=((T*u.s+u.o)%top+top)%top;b.position.set(u.x+Math.sin(T*.9+u.o)*sway,top-k,u.z+Math.cos(T*.7+u.o)*sway*.5);b.rotation.set(T+u.o,T*.6,0)}}}
const tower=(root,x,z,w,h,c,steps)=>{for(let i=0;i<steps;i++){const k=1-i/steps*.8;box(w*k,h/steps,w*k,c,x,h/steps*(i+.5),z,root)}};
/* ================= 여행지 ================= */
aug('travel_kr',(root,B,o,tick)=>{   // 한옥마을: 남산타워 풍경 + 은행잎
  B(26,3,10,0x6a9a5a,0,1.5,-28);tower(root,0,-28,1.2,12,0xe8e8e8,3);box(2.6,1.2,2.6,0xcfd2d8,0,13.4,-28,root);glow(.2,.2,.2,0xff4a4a,0,15,-28,root);
  tick(fall(root,34,0xf0c230,.28,14,9,1.1,1.6));
});
aug('travel_jp',(root,B,o,tick)=>{   // 일본: 후지산 + 흩날리는 벚꽃잎
  const f=meshIn(root,coneOf(16,13,4),0x7a8fb8,6,6.5,-34);f.rotation.y=Math.PI/4;const cap=meshIn(root,coneOf(6,5,4),0xf6f8ff,6,10.7,-34);cap.rotation.y=Math.PI/4;
  tick(fall(root,70,0xffb7d0,.2,16,9,.9,2.2));
});
aug('travel_cn',(root,B,o,tick)=>{   // 중국: 만리장성 + 흔들리는 등롱
  for(let i=0;i<16;i++){const x=-22+i*3,y=3+Math.sin(i*.5)*1.2;B(3,y,1.6,0x9a8a72,x,y/2,-24);B(.6,.6,.5,0x9a8a72,x-1,y+.3,-24.5,{ns:true});B(.6,.6,.5,0x9a8a72,x+1,y+.3,-24.5,{ns:true})}
  for(const x of[-14,0,14]){B(3,5,3,0x8a7a62,x,2.5,-24);B(3.6,.6,3.6,0xc0392b,x,5.3,-24);B(2.4,.8,2.4,0xc0392b,x,5.9,-24)}
  const lamps=[];for(let i=0;i<5;i++)lamps.push(glow(.8,1,.8,0xe0302a,-8+i*4,5.6,4.6,root));
  tick(T=>lamps.forEach((l,i)=>{l.position.x=-8+i*4+Math.sin(T*1.4+i)*.25;l.rotation.z=Math.sin(T*1.4+i)*.12}));
});
aug('travel_eu',(root,B,o,tick)=>{   // 유럽: 에펠탑 풍 철골 탑 + 분수 물줄기 + 비둘기
  for(let i=0;i<6;i++){const w=7-i*1.1;box(w,2.2,w,0x6a5a4a,-18,1.1+i*2.2,-15,root,{ns:i>2})}box(.4,3,.4,0x6a5a4a,-18,14.6,-15,root);for(const dx of[-2.6,2.6])box(.6,6,.6,0x6a5a4a,-18+dx,3,-15+dx,root);
  const jets=[];for(let i=0;i<5;i++)jets.push(box(.14,1,.14,0xbfe8ff,-8,1.6,2,root,{ns:true}));
  const pig=[];for(let i=0;i<5;i++)pig.push(box(.3,.25,.4,0xb8b8c0,0,.2,0,root,{ns:true}));
  tick(T=>{jets.forEach((j,i)=>{const k=(T*1.2+i*.2)%1,a=i/5*6.28;j.position.set(-8+Math.cos(a)*k*1.2,1.6+Math.sin(k*3.1)*2,2+Math.sin(a)*k*1.2);j.scale.y=.6+Math.sin(k*3.1)});pig.forEach((p,i)=>{p.position.set(4+Math.sin(T*.5+i)*3.2,.2+Math.max(0,Math.sin(T*3+i))*.2,3+Math.cos(T*.4+i*1.3)*2)})});
});
aug('travel_eg',(root,B,o,tick)=>{   // 이집트: 큰 태양 · 모래언덕 · 날리는 모래
  for(const [x,z,s] of[[-20,-4,1.5],[20,-8,1.8],[-6,-22,2.2]]){const d=meshIn(root,sphOf(4*s),0xe0be72,x,0,z);d.scale.set(1.4,.45,1)}
  glow(5,5,.4,0xffe08a,16,18,-30,root);
  tick(fall(root,40,0xe8cf90,.14,18,3,.6,3));
  for(const [x,z] of[[6,7],[-8,-6]])meshIn(root,cylOf(.35,.45,.06,12),0x5ab8e8,x,.1,z,false);
});
aug('travel_us',(root,B,o,tick)=>{   // 미국: 엠파이어 스테이트 풍 첨탑 + 달리는 택시 + 전광판
  for(let i=0;i<5;i++){const w=6-i*.9;box(w,3.4,w,0x9aa8b8,-24,1.7+i*3.4,-16,root)}box(.5,6,.5,0x8a98a8,-24,20,-16,root);glow(.9,.5,.9,0xff4a4a,-24,23.4,-16,root);
  canvasPlane(5,2.6,500,260,(c,w,h)=>{c.fillStyle='#10152a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 64px sans-serif";c.textAlign='center';c.fillText('NEW',w/2,100);c.fillStyle='#ff4a9a';c.fillText('YORK',w/2,180)},root,12,8,-4.2);
  const taxis=[0,1,2].map(i=>{const t=new THREE.Group();root.add(t);box(3.4,.8,1.6,0xf2c230,0,.7,0,t);box(1.8,.7,1.5,0xf2c230,-.2,1.4,0,t);return t});
  tick(T=>taxis.forEach((t,i)=>{const x=((T*3.2+i*14)%40)-20;t.position.set(i%2?-x:x,0,i%2?1.2:4.6);t.rotation.y=i%2?Math.PI:0}));
});
aug('travel_ru',(root,B,o,tick)=>{   // 러시아: 크렘린 성벽 + 폭설
  for(let i=0;i<20;i++){B(2,2.6,1.4,0x9a3a2a,-19+i*2,1.3,-20);B(.9,.9,.9,0x9a3a2a,-19+i*2,3,-20,{ns:true})}
  for(const x of[-14,0,14]){B(2.4,6,2.4,0x9a3a2a,x,3,-20);meshIn(root,coneOf(1.6,2.4,4),0x2f7a4a,x,7.2,-20)}
  tick(fall(root,120,0xffffff,.16,18,12,2.2,1.4));
});
aug('travel_br',(root,B,o,tick)=>{   // 브라질: 일렁이는 파도 + 비치발리볼
  const waves=[];for(let i=0;i<5;i++)waves.push(B(40,.12,.5,0xffffff,0,.2,6+i*1.6,{ns:true}));
  for(const x of[-2.5,2.5])B(.14,2.6,.14,0x6a4a2a,x,1.3,9.5,{ns:true});B(5,.7,.05,0xf6f6f6,0,2.2,9.5,{ns:true});
  const ball=meshIn(root,sphOf(.28),0xffd23f,0,2,9.5);
  addNpc(o,-3,10.4,0,{pose:'wave',age:22});addNpc(o,3,8.6,Math.PI,{pose:'shoot',age:24,male:false});
  tick(T=>{waves.forEach((w,i)=>{w.position.z=6+i*1.6+Math.sin(T*1.1+i)*.8;w.material.opacity=.7});ball.position.set(Math.sin(T*1.4)*2.3,2+Math.abs(Math.cos(T*1.4))*1.4,9.5)});
});
aug('travel_au',(root,B,o,tick)=>{   // 호주: 돛단배 + 폴짝 뛰는 캥거루
  const boat=new THREE.Group();root.add(boat);box(2.4,.5,1,0x8a5a2b,0,.3,0,boat);box(.1,2.6,.1,0x555,0,1.7,0,boat);box(1.4,2,.05,0xffffff,.5,1.8,0,boat);
  const kang=box(.1,.1,.1,0x000000,0,0,0,root,{ns:true});kang.visible=false;
  tick(T=>{boat.position.set(((T*1.2)%40)-20,.15+Math.sin(T*2)*.06,-12);boat.rotation.z=Math.sin(T*2)*.05;const k=SCENES['travel_au'];});
  const roo=new THREE.Group();roo.position.set(10,0,3);roo.rotation.y=-1;root.add(roo);box(1.2,1.5,.8,0xb88a5a,0,1.4,0,roo);box(.5,1,.5,0xb88a5a,.5,2.4,0,roo);box(.6,.5,.4,0xb88a5a,.8,3.0,0,roo);
  tick(T=>{roo.position.y=Math.abs(Math.sin(T*2.2))*1.4;roo.position.x=10-((T*1.2)%10)+.0});
});
/* ================= 운동 ================= */
aug('sport_gym',(root,B,o,tick)=>{   // 헬스장: 스쿼트랙 · 케이블머신 · 케틀벨 · 벽 TV
  B(.14,2.8,.14,0x888,5.4,1.4,3);B(.14,2.8,.14,0x888,7,1.4,3);B(1.8,.14,.14,0x888,6.2,2.7,3);B(2.4,.12,.12,0xcfcfcf,6.2,2.1,3);B(.5,.5,.5,0x222,5.1,2.1,3,{ns:true});B(.5,.5,.5,0x222,7.3,2.1,3,{ns:true});
  B(1,3.4,.8,0x2a2a32,-7,1.7,2);B(.1,.1,2,0xcfcfcf,-7,3,2,{ns:true});B(.4,.6,.4,0x15151c,-6.6,1.3,2.7,{ns:true});
  for(let i=0;i<5;i++)meshIn(root,sphOf(.3),[0xcc4a4a,0x4a7acc,0xe0b04a][i%3],4.4+i*.7,.4,-5.2);
  B(2.4,1.4,.12,0x15151c,5.5,3.4,-5.9,{ns:true});const tv=glow(2.2,1.2,.04,0x3a7aff,5.5,3.4,-5.84,root);
  const bar=box(2.4,.12,.12,0xcfcfcf,6.2,2.1,3,root);
  tick(T=>{setC(tv,Math.floor(T)%2?0x3a7aff:0xff6a3a);bar.position.y=2.1+(Math.sin(T*2)+1)*.15});
});
aug('sport_soccer',(root,B,o,tick)=>{   // 축구장: 관중석 · 전광판 · 코너 깃발 · 조명탑
  for(const s of[-1,1])for(let r=0;r<4;r++){B(34,.8,1.6,0x4a5a7a,0,.4+r*.8,s*(14+r*1.6));for(let i=0;i<28;i++)B(.5,.7,.4,[0xcc2f3f,0x2a5fa8,0xf6f6f6,0xe0b04a][(i+r)%4],-16+i*1.2,1.1+r*.8,s*(14+r*1.6)-s*.4,{ns:true})}
  canvasPlane(5,1.6,500,160,(c,w,h)=>{c.fillStyle='#10152a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 70px sans-serif";c.textAlign='center';c.fillText('HOME 2 : 1 AWAY',w/2,100)},root,0,5.4,-20);
  for(const [x,z] of[[-15,-10],[15,-10],[-15,10],[15,10]]){B(.1,1.4,.1,0xffffff,x,.7,z,{ns:true});B(.7,.45,.04,0xffd23f,x+.3,1.3,z,{ns:true})}
  for(const x of[-18,18]){B(.4,9,.4,0x888,x,4.5,-12);B(2.6,1.2,.4,0xfff2b0,x,9.2,-12,{ns:true});glow(2.4,1,.1,0xfff8d0,x,9.2,-11.7,root)}
  tick(T=>{});
});
aug('sport_baseball',(root,B,o,tick)=>{   // 야구장: 백네트 · 더그아웃 · 전광판 · 관중
  B(.1,5,.1,0x666,-4,2.5,9);B(.1,5,.1,0x666,4,2.5,9);B(8,5,.04,0xcfd2d8,0,2.5,9,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfd2d8,transparent:true,opacity:.22});
  for(const s of[-1,1]){B(5,1.6,2,0x3a4a6a,s*9,.8,6.4);B(5.4,.2,2.4,0x2a3a5a,s*9,1.8,6.4)}
  canvasPlane(7,2.4,700,240,(c,w,h)=>{c.fillStyle='#143a22';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 44px sans-serif";c.fillText('1 2 3 4 5 6 7 8 9   R',24,70);c.fillStyle='#ffd23f';c.fillText('H 0 1 0 2 0 0 1 3 ·  7',24,130);c.fillText('A 1 0 0 0 1 2 0 0 ·  4',24,190)},root,0,4.6,-16.7);
  for(let r=0;r<3;r++)for(let i=0;i<20;i++)B(.5,.7,.4,[0x2a5fa8,0xf6f6f6,0xcc2f3f][(i+r)%3],-10+i*1.05,1.2+r*.8,-18-r*1.4,{ns:true});
  for(const x of[-8,8]){B(.3,8,.3,0x888,x,4,-14);glow(2,1,.1,0xfff8d0,x,8.4,-13.8,root)}
});
aug('sport_basketball',(root,B,o,tick)=>{   // 농구 코트: 철망 펜스 · 낙서 벽 · 가로등 · 야간 조명
  for(let i=0;i<34;i++)B(.06,4,.06,0x888,-17+i,2,9,{ns:true});B(34,.1,.1,0x888,0,4,9,{ns:true});
  canvasPlane(10,3,500,150,(c,w,h)=>{c.fillStyle='#2a2f3c';c.fillRect(0,0,w,h);const cs=['#ff4a9a','#4ad8ff','#ffd23f','#9be07a'];for(let i=0;i<8;i++){c.fillStyle=cs[i%4];c.font=`bold ${40+i%3*14}px sans-serif`;c.fillText(['HOOP','DREAM','ONE ON ONE','GO','3PT','HOME'][i%6],10+i*58,60+(i%3)*30)}},root,-4,2.2,-8.8);
  for(const x of[-12,12]){B(.2,6.4,.2,0x4a4a52,x,3.2,-6);B(1.6,.3,.5,0x4a4a52,x,6.5,-6,{ns:true});glow(1.4,.14,.4,0xfff2c0,x,6.34,-6,root)}
  for(const [x,z] of[[-8,8],[8,8]]){B(1.8,.12,.6,0x9a7a52,x,.5,z);B(.4,.5,.3,0x4a7acc,x-.5,.9,z,{ns:true})}
});
aug('sport_swim',(root,B,o,tick)=>{   // 수영장: 미끄럼틀 · 다이빙대 · 안전요원 의자 · 튜브
  B(.4,6,.4,0xe0b04a,12.5,3,-7);B(3,.3,1,0x4a9aff,10.5,5.6,-7);const sl=B(7,.3,1.4,0x4aa0ff,9,3,-5);sl.rotation.z=.5;
  B(.4,3,.4,0xcfd2d8,-13,1.5,-9);B(1.8,.14,.9,0xf6f6f6,-13,3.1,-9);B(.9,1,.8,0xcc2f3f,-13,3.7,-9);
  const ring=meshIn(root,new THREE.TorusGeometry(.7,.28,10,18),0xff6a8a,-3,.5,-1);ring.rotation.x=Math.PI/2;
  const ring2=meshIn(root,new THREE.TorusGeometry(.7,.28,10,18),0xffd23f,5,.5,-4);ring2.rotation.x=Math.PI/2;
  tick(T=>{ring.position.set(-3+Math.sin(T*.5)*2,.5+Math.sin(T*2)*.04,-1+Math.cos(T*.4)*1.6);ring2.position.set(5+Math.cos(T*.4)*1.5,.5+Math.sin(T*1.8)*.04,-4+Math.sin(T*.5)*1.2)});
});
aug('sport_run',(root,B,o,tick)=>{   // 달리기: 결승 게이트 · 급수대 · 다리 · 멀리 보이는 도시
  B(.5,4,.5,0x888,-8,2,-4);B(.5,4,.5,0x888,-8,2,5);B(.5,.6,9.6,0xcc2f3f,-8,4.2,.5);canvasPlane(8.8,.55,440,28,(c,w,h)=>{c.fillStyle='#cc2f3f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 22px sans-serif";c.textAlign='center';c.fillText('FINISH · 10K RUN',w/2,22)},root,-7.7,4.2,.5,Math.PI/2);
  for(const z of[-7,-4,-1])B(2,.8,.8,0xf4f4f0,-14,.4,z);for(let i=0;i<3;i++)B(.3,.3,.3,0x4a9aff,-14.5+i*.5,1,-4,{ns:true});
  B(18,.4,3,0x9a9aa2,10,1.6,-14);for(let i=0;i<9;i++)B(.3,2.4,.3,0x7a7a82,2+i*2,1.2,-14,{ns:true});
  for(let i=0;i<16;i++)box(2+(i%3),6+(i*7%9),2,[0x8a98a8,0xa8b4c0,0x7a8a9a][i%3],-30+i*4,(6+(i*7%9))/2,-26,root);
});
