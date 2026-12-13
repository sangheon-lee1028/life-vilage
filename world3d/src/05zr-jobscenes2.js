/* ===== 새 직업 전용 일터 장면 8곳: 베이커리 · 바 · 꽃집 · 타투 스튜디오 · 동물원 · 정비소 · 목공방 · 인테리어 쇼룸 ===== */
(function(){   // 🥐 베이커리
  const {root,B,o}=homeScene('work_bakery',13,9,4.2,0xe8d8b8,0xf8ecd8,0x8a6a4a,'tile',null,{stand:{x:0,y:0,z:.6,yaw:Math.PI},sit:{x:0,y:0,z:.6,yaw:Math.PI}},{pos:[7.6,5.4,7.4],look:[0,1.3,-.8]},{hemi:.9,sun:.45},0xf0e2c8);
  B(8,1.1,1.2,0xb98a5a,0,.55,-2.4);B(8,.12,1.3,0xe8d0a8,0,1.15,-2.4);
  for(let i=0;i<7;i++){const x=-3.4+i*1.15;B(.9,.3,.6,0xd8a050,x,1.4,-2.4,{ns:true});B(.5,.22,.4,[0xc88a3a,0xe8b868,0x9a5a2a][i%3],x,1.65,-2.4,{ns:true})}   // 진열대 빵
  B(9,.14,.5,0x8a6a4a,0,3,-4.6,{ns:true});for(let i=0;i<9;i++)B(.5,.4,.4,[0xe0a860,0xc87a3a,0xf0c888][i%3],-4+i*1,3.3,-4.6,{ns:true});   // 선반 위 빵
  B(2.6,2.2,1.4,0x7a7a82,-4.6,1.1,-3.6);glow(1.6,1.2,.06,0xff7a2a,-4.6,1.1,-2.88,root);B(2.6,.3,1.4,0x5a5a62,-4.6,2.3,-3.6);   // 오븐
  const st=[steam(root,-4.6,2.7,-3.4,3,0xf4f0e8,1,.2,.15),steam(root,1,1.9,-2.4,2,0xf4f0e8,.8,.15,.1)];
  B(1.8,1,1.2,0xd8d8dc,5.2,.5,-.6);B(.7,.5,.6,0xf6f2e8,5.2,1.25,-.6,{ns:true});B(.5,.1,1.2,0xcc8a4a,5.2,1.1,-.6,{ns:true});   // 작업대와 반죽
  B(2.6,.3,.06,0xffffff,0,3.9,-4.9,{ns:true});canvasPlane(2.6,.7,260,70,(c,w,h)=>{c.fillStyle='#8a4a2a';c.fillRect(0,0,w,h);c.fillStyle='#ffe6b8';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🥐 갓 구운 빵',w/2,h/2)},root,0,3.9,-4.84);
  o.tick=T=>st.forEach(f=>f(T));
  const AP=(c)=>({top:0xffffff,bottom:0x3a3a42,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:c||0xffffff});
  addNpc(o,2.6,-1.2,Math.PI,{job:'요리',pose:'idle',age:42,male:true,outfit:AP()});addNpc(o,-1.6,1.8,.4,{pose:'wave',age:30,male:false,outfit:{top:0xe86a8a,bottom:0x3a3a52,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0x222}});
})();
(function(){   // 🍸 바
  const {root,B,o}=homeScene('work_bar',13,9,4,0x3a2a22,0x5a3a2a,0x2a1a14,'wood',null,{stand:{x:0,y:0,z:-1.1,yaw:0},sit:{x:0,y:0,z:-1.1,yaw:0}},{pos:[7.2,5.2,9.4],look:[0,1.5,-1.8]},{hemi:.62,sun:.18},0x1a1210);
  B(8,1.1,1.1,0x6a3a22,0,.55,-.4);B(8.2,.16,1.3,0x2a1a14,0,1.14,-.4);   // 카운터
  for(const x of[-2.8,-1.4,0,1.4,2.8]){B(.14,.8,.14,0x333,x,.4,1.2,{ns:true});B(.7,.12,.7,0x8a2a2a,x,.86,1.2,{ns:true})}   // 바 스툴
  B(8,.14,.5,0x5a3a22,0,2.2,-4.5,{ns:true});B(8,.14,.5,0x5a3a22,0,3.1,-4.5,{ns:true});
  const cols=[0x7aff9a,0xffd23f,0xff7a5a,0x7ad8ff,0xd89aff];
  for(let i=0;i<14;i++){const x=-3.8+i*.58,y=i%2?3.1:2.2;B(.28,.7,.28,cols[i%5],x,y+.4,-4.45,{ns:true});glow(.24,.5,.04,cols[i%5],x,y+.4,-4.2,root)}   // 술병
  B(8,3,.2,0x2a1a14,0,1.6,-4.9);
  for(const x of[-2.5,0,2.5]){B(.04,1.2,.04,0x222,x,3.4,-.4,{ns:true});glow(.5,.4,.5,0xffc878,x,2.7,-.4,root)}   // 펜던트 조명
  B(.5,.3,.5,0xcfe8ff,-1,1.3,-.4,{ns:true});B(.4,.5,.4,0xff9a3a,.6,1.4,-.4,{ns:true});B(.12,.4,.12,0xffffff,.6,1.8,-.4,{ns:true});   // 칵테일
  canvasPlane(2.4,.6,240,60,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#ff4a8a';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff4a8a';c.shadowBlur=14;c.fillText('B A R',w/2,h/2)},root,0,4.3,-4.8);
  const AP2={top:0xffffff,bottom:0x1a1a22,jacket:0x1a1a22,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x111};
  addNpc(o,-1.4,1.9,Math.PI,{pose:'idle',age:33,male:true,outfit:CASUAL(0x3a4a6a,0x2a2a32)});addNpc(o,1.8,1.9,Math.PI+.2,{pose:'idle',age:29,male:false,outfit:CASUAL(0xc84a6a,0x2a2a32)});
})();
(function(){   // 💐 꽃집
  const {root,B,o}=homeScene('work_florist',12,9,4,0xe8e4d8,0xfaf6ee,0x8a7a62,'wood',null,{stand:{x:0,y:0,z:.2,yaw:Math.PI},sit:{x:0,y:0,z:.2,yaw:Math.PI}},{pos:[7,5,7],look:[0,1.3,-1]},{hemi:.95,sun:.5},0xf4eee2);
  B(.2,3,8,0xbfe4ff,-6,2.2,-1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.4});
  const fl=[0xff5a7a,0xffd23f,0xff8ae8,0xffffff,0xff7a3a,0xb48aff];
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=-4+i*2,z=-4+r*.0,y=.5+r*.9;B(1.6,.1,1,0x8a6a4a,x,y,-4.2);for(let k=0;k<4;k++){B(.08,.55,.08,0x3f9a4a,x-.55+k*.36,y+.35,-4.2,{ns:true});B(.28,.28,.28,fl[(i+k+r)%6],x-.55+k*.36,y+.75,-4.2,{ns:true})}}   // 꽃 선반
  B(3,.9,1.4,0xc89a68,3.4,.45,-.6);B(2.6,.1,1.2,0xf0e4d0,3.4,.95,-.6,{ns:true});
  for(let k=0;k<5;k++){B(.5,.45,.5,fl[k],2.4+k*.4,1.3,-.6,{ns:true})}   // 작업대 위 꽃다발
  B(.9,.5,.9,0x6a8a5a,-3,.25,1.6);for(let k=0;k<4;k++)B(.3,.3,.3,fl[k+1],-3.3+k*.2,.8,1.6,{ns:true});   // 양동이
  treeIn(root,-5,2.6,.5);
  canvasPlane(2.4,.6,240,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d8467a';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('💐 FLOWER',w/2,h/2)},root,0,3.4,-4.85);
  addNpc(o,2.4,.6,Math.PI,{pose:'idle',age:31,male:false,outfit:{top:0xffe6ee,bottom:0x6a8a5a,jacket:null,tie:null,skirt:false,ribbon:0xff6f9a,shoe:0x222}});addNpc(o,-1.6,2.4,.6,{pose:'wave',age:27,male:true,outfit:CASUAL(0x4a6a9a,0x2a2a38)});
})();
(function(){   // 🖋️ 타투 스튜디오
  const {root,B,o}=homeScene('work_tattoo',12,9,3.8,0x3a3a46,0x5a5a6a,0x2a2a34,'concrete',null,{sit:{x:-.6,y:0,z:.6,yaw:Math.PI},stand:{x:-.6,y:0,z:1.4,yaw:Math.PI}},{pos:[5.6,3.6,6.8],look:[0,1.7,-2.2]},{hemi:.9,sun:.35},0x1a1a20);
  B(3.2,.5,1.2,0x1a1a1a,.8,.5,-1.2);B(3,.2,1,0x8a2a2a,.8,.85,-1.2,{ns:true});B(1,.45,.9,0x2a2a2a,2.6,.6,-1.2,{ns:true});   // 시술 베드
  B(.1,2.2,.1,0x666,-2,1.1,-1.8,{ns:true});B(1.2,.12,.12,0x666,-1.4,2.2,-1.8,{ns:true});glow(.6,.1,.5,0xfff4e0,-.9,2.1,-1.8,root);   // 스탠드 조명
  B(7,.1,.4,0x4a4a52,0,1.6,-4.7,{ns:true});
  const designs=['#ff4a4a','#4a9aff','#ffd23f','#7aff9a','#ff8ae8','#fff'];
  for(let i=0;i<6;i++){canvasPlane(.9,1.2,90,120,(c,w,h)=>{c.fillStyle='#f4f0e8';c.fillRect(0,0,w,h);c.strokeStyle=designs[i];c.lineWidth=5;c.beginPath();if(i%3===0){c.arc(45,60,26,0,7)}else if(i%3===1){c.moveTo(15,100);c.lineTo(45,20);c.lineTo(75,100);c.closePath()}else{for(let k=0;k<5;k++){c.lineTo(45+Math.cos(k*2.513-1.57)*34,60+Math.sin(k*2.513-1.57)*34)}c.closePath()}c.stroke();c.lineWidth=2;c.strokeRect(4,4,w-8,h-8)},root,-4.2+i*1.4,2.7,-4.84)}   // 벽의 도안
  B(.2,.9,2,0x1a1a22,5.6,.45,2);B(.9,.12,.9,0x2a2a32,5.4,.9,2.2,{ns:true});
  glow(1.4,.4,.05,0xff2a6a,0,3.4,-4.8,root);
  canvasPlane(2,.5,200,50,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#ffd0e0';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('INK STUDIO',w/2,h/2)},root,0,3.4,-4.74);
  addNpc(o,.8,-.4,0,{pose:'idle',age:27,male:true,outfit:CASUAL(0x2a2a32,0x15151c)});
})();
(function(){   // 🦁 동물원
  const {root,B,o}=homeScene('work_zoo',16,12,5,0xa8c88a,0xd8ecc8,0x7a6a52,'grass',null,{stand:{x:-1.6,y:0,z:-1.6,yaw:Math.PI},sit:{x:-1.6,y:0,z:-1.6,yaw:Math.PI}},{pos:[5.4,3.6,6.4],look:[0,1.1,-3.6]},{hemi:.95,sun:.7},0xbfe4ff);
  B(9,.5,.3,0x6a6a72,0,.25,-3.2);for(let i=0;i<10;i++)B(.12,1.6,.12,0x4a4a52,-4.2+i*.93,1.5,-3.2,{ns:true});B(9,.1,.1,0x4a4a52,0,2.3,-3.2,{ns:true});   // 울타리
  B(9,.3,4,0xc8a868,0,.15,-5.4);B(9,.9,.2,0x8ab86a,0,.6,-7.4,{ns:true});B(2.4,1.2,1.4,0x8a6a4a,3,.6,-5.6);B(1.2,1,1,0x6a5a42,-3.2,.5,-5.2);   // 우리 안 바위
  const lion=(x,z,s)=>{B(1.6*s,.9*s,.8*s,0xf0a030,x,.6*s,z);B(.7*s,.7*s,.7*s,0xf0a030,x+.9*s,.9*s,z);B(.9*s,.9*s,.3*s,0x6a3a12,x+.9*s,.9*s,z-.15*s,{ns:true});for(const dx of[-.5,.5])for(const dz of[-.2,.2])B(.2*s,.5*s,.2*s,0xd8a858,x+dx*s,.25*s,z+dz*s,{ns:true});B(.12*s,.12*s,.6*s,0xe8b868,x-.9*s,.8*s,z,{ns:true})};
  lion(1,-4.1,1.5);lion(-2.6,-4.6,.9);
  treeIn(root,7,-5.4,.7);treeIn(root,-7,-5.4,.7);
  B(1.4,1,.2,0x8a5a2a,-5.4,1.5,2.4);canvasPlane(1.2,.8,120,80,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.fillStyle='#4a2a12';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('사 자',w/2,28);c.font="12px 'Malgun Gothic',sans-serif";c.fillText('서식지: 아프리카',w/2,50);c.fillText('가까이 가지 마세요',w/2,68)},root,-5.4,1.5,2.52);
  B(.08,1,.08,0x666,-5.4,.5,2.4,{ns:true});
  addNpc(o,-.4,-1,Math.PI,{pose:'idle',age:30,male:true,outfit:CASUAL(0x6a8a3a,0x6a5a42)});addNpc(o,4.6,-.4,Math.PI+.3,{pose:'wave',age:8,male:false,outfit:CASUAL(0xffd23f,0x4a6a9a)});
})();
(function(){   // 🔧 정비소
  const {root,B,o}=homeScene('work_garage',15,10,4.6,0x6a6a72,0x9a9aa2,0x4a4a52,'concrete',null,{stand:{x:-3,y:0,z:1.4,yaw:Math.PI},sit:{x:-3,y:0,z:1.4,yaw:Math.PI}},{pos:[8.2,5,7.8],look:[0,1.2,-1]},{hemi:.7,sun:.3},0x2a2a30);
  B(4.4,1.2,2.2,0xc23a3a,.6,1.4,-1.6);B(2.4,.8,2,0x8ab8e8,.4,2.3,-1.6);B(.6,.6,.2,0xffe8a8,2.7,1.4,-1.1,{ns:true});B(.6,.6,.2,0xffe8a8,2.7,1.4,-2.1,{ns:true});   // 차
  for(const dx of[-1.5,1.6])for(const dz of[-2.7,-.5]){meshIn(root,cylOf(.5,.5,.4,14),0x1a1a1a,.6+dx,.5,dz,false)}
  B(.5,.9,.5,0x3a3a42,.6,.45,-1.6,{ns:true});   // 리프트 받침
  B(.2,2.2,.2,0x8a8a92,-2,1.1,-1.6);B(.2,2.2,.2,0x8a8a92,3.4,1.1,-1.6);   // 리프트 기둥
  B(5,1,.9,0x3a3a42,-4.6,.5,-4.2);B(5,.12,1,0x6a6a72,-4.6,1.05,-4.2);for(let i=0;i<5;i++)B(.3,.14,.5,[0xe84a4a,0x4aa8e8,0xffd23f][i%3],-6.4+i*.7,1.2,-4.2,{ns:true});   // 공구 작업대
  B(.12,2,.12,0x888,-6.6,1,-4.8,{ns:true});B(2.6,2,.1,0x4a4a52,-4.6,3,-4.9);for(let i=0;i<8;i++)B(.12,.8,.06,0xc8c8d0,-5.7+i*.32,3,-4.8,{ns:true});   // 벽의 공구판
  B(.7,1.1,.7,0x3a3a82,6.2,.55,2.2);meshIn(root,cylOf(.4,.4,1,14),0x2a2a2a,5.3,.5,3,false);   // 공구함 · 드럼통
  const sp=[steam(root,2.7,2,-1.6,2,0xdddddd,.6,.15,.1)];o.tick=T=>sp.forEach(f=>f(T));
  const OV={top:0x2a4a8a,bottom:0x2a4a8a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8c83a};
  addNpc(o,-1,-.4,Math.PI,{job:'건축·정비',pose:'idle',age:45,male:true,outfit:OV});
})();
(function(){   // 🔨 목공방
  const {root,B,o}=homeScene('work_carpentry',14,10,4.4,0xc8a878,0xd8c298,0x8a6a42,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},{pos:[7.8,5.2,7.6],look:[0,1.2,-1]},{hemi:.85,sun:.5},0xe8d8b8);
  B(4.4,.2,1.6,0xe0b878,0,1.05,-1.6);for(const x of[-2,2])for(const z of[-2.2,-1])B(.2,1,.2,0x6a4a2a,x,.5,z,{ns:true});   // 작업대
  B(1.8,.25,.6,0xf0d098,-.4,1.3,-1.6,{ns:true});B(.7,.12,.3,0x8a8a92,1.4,1.2,-1.4,{ns:true});B(.3,.3,.3,0xe8b868,1.4,1.4,-1.4,{ns:true});   // 널빤지 · 대패
  for(let i=0;i<5;i++)B(5,.22,.5,[0xc89858,0xd8a868,0xb88848][i%3],-4.4,.2+i*.24,-4.2);   // 목재 더미
  B(2.6,2,.1,0x8a6a42,3.8,2.5,-4.9);for(let i=0;i<7;i++)B(.1,.9,.1,0xc8c8d0,2.8+i*.32,2.4,-4.8,{ns:true});   // 공구판
  B(1.4,1.1,1,0x6a6a72,5.2,.55,1.2);B(.14,.9,.14,0xb0b0b8,5.2,1.55,1.2,{ns:true});   // 탁상 톱
  for(let i=0;i<10;i++)B(.18,.05,.18,0xe8c888,-1.2+(i*.37)%3,.03,.6+(i%4)*.3,{ns:true});   // 톱밥
  B(1.5,1.6,.5,0xa87848,-5,.8,1.6);B(1.5,.2,.9,0xa87848,-5,1.7,1.6);   // 만들던 의자
  const dust=[];for(let i=0;i<10;i++){const m=glow(.05,.05,.05,0xf0d898,0,0,0,root);dust.push(m)}
  o.tick=T=>dust.forEach((m,i)=>{const k=(T*.2+i/10)%1;m.position.set(-.6+Math.sin(i*2.1+T)*.8,1.2+k*2,-1.4+Math.cos(i*1.7)*.5);m.material.opacity=1-k;m.material.transparent=true});
  addNpc(o,-.4,-.4,Math.PI,{job:'건축·정비',pose:'idle',age:48,male:true,outfit:{top:0xc8a878,bottom:0x6a5a42,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x3a2a1a,cap:0xe8e0d0}});
})();
(function(){   // 🛋️ 인테리어 쇼룸
  const {root,B,o}=homeScene('work_interior',15,10,4.4,0xe8e0d0,0xf6f2ea,0x9a8a72,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:2.6,y:0,z:1.8,yaw:Math.PI}},{pos:[8.6,5.4,7.8],look:[0,1.3,-1.2]},{hemi:.95,sun:.55},0xf2ece0);
  B(4,.5,1.4,0x6a8aa8,-2.8,.4,-2.2);B(4,.9,.4,0x6a8aa8,-2.8,.95,-2.9);B(.4,.7,1.4,0x5a7a98,-4.6,.6,-2.2);B(.4,.7,1.4,0x5a7a98,-1,.6,-2.2);   // 소파
  B(2,.3,1.2,0xc8a878,-2.8,.4,-.4);B(.1,.5,.1,0x6a4a2a,-3.5,.2,-.1,{ns:true});B(.4,.2,.4,0xe8f0e0,-2.8,.65,-.4,{ns:true});   // 테이블
  B(3,2.2,.2,0xf6f2ea,-2.8,2.6,-4.88);canvasPlane(2.6,1.8,260,180,(c,w,h)=>{c.fillStyle='#f0e8da';c.fillRect(0,0,w,h);const cols=['#e8a8a0','#a8c8b8','#e8d08a','#a8b8d8'];cols.forEach((cl,i)=>{c.fillStyle=cl;c.fillRect(20+i*58,30,50,60+i*14)});c.fillStyle='#8a7a62';c.fillRect(0,170,w,10)},root,-2.8,2.6,-4.77);   // 벽 그림
  B(.1,2.4,.1,0x555,-6,1.2,-3.5,{ns:true});glow(.9,.5,.9,0xfff0c8,-6,2.6,-3.5,root);   // 플로어 스탠드
  B(3.6,.4,2.2,0xe0d4bc,4.2,.2,-2.6);B(.7,.8,.7,0x8a5a3a,6,.4,-4,{ns:true});treeIn(root,6.2,-4,.8);
  canvasPlane(3.2,2,320,200,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#2a6ad8';c.lineWidth=3;c.strokeRect(20,20,w-40,h-40);c.beginPath();c.moveTo(20,100);c.lineTo(w-20,100);c.moveTo(150,20);c.lineTo(150,h-20);c.stroke();c.fillStyle='#2a6ad8';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('거실 평면도 A안',30,16+20);c.font="14px 'Malgun Gothic',sans-serif";c.fillText('소파 · TV · 서재',30,h-30)},root,5,2.4,-4.86);
  B(.7,1,.7,0xd8c298,2,.5,2.6,{ns:true});
  for(let i=0;i<5;i++)B(.5,.12,.34,[0xe8a8a0,0xa8c8b8,0xe8d08a,0xa8b8d8,0xd8b0e8][i],1.6+i*.2,1.06+i*.05,2.6,{ns:true});   // 색상 샘플
  addNpc(o,2.8,.4,Math.PI,{job:'건축·정비',pose:'idle',age:31,male:false,outfit:{top:0xf6f2ea,bottom:0x4a4a52,jacket:0xc8a878,tie:null,skirt:false,ribbon:null,shoe:0x222}});addNpc(o,-1,.6,.5,{pose:'wave',age:36,male:true,outfit:CASUAL(0x8a9ab8,0x4a4a52)});
})();
