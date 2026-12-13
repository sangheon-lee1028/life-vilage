/* ===== 직장 · 가게 · 집 · 병원 디테일 2차 보강: 움직이는 소품(김·연기·깜빡이는 화면)과 생활 소품 ===== */
/* 위로 피어오르는 김·연기: 입자 n 개 */
function steam(root,x,y,z,n,col,h,spread,size){
  const m=[];for(let i=0;i<n;i++){const b=box(size||.16,size||.16,size||.16,col,x,y,z,root,{ns:true});b.userData.o=Math.random()*10;m.push(b)}
  return T=>{for(const b of m){const k=((T*.6+b.userData.o)%1);b.position.set(x+Math.sin(T*1.3+b.userData.o)*(spread||.25)*k,y+k*(h||1.6),z+Math.cos(T+b.userData.o)*(spread||.25)*k);b.scale.setScalar(.5+k*1.2)}}}
/* 두 색을 오가는 화면(모니터·TV) */
const flick=(m,a,b,per)=>T=>setC(m,Math.floor(T/(per||1))%2?a:b);
const homeAug=(tier,fn)=>LATE.push(()=>{const h=WORLD.home[tier];if(!h)return;const prev=h.tick,fns=[];fn(h.root,Bx(h.root),h,f=>fns.push(f));h.tick=(T,pose,me)=>{if(prev)prev(T,pose,me);for(const f of fns)f(T,pose,me)}});
/* ======================= 직장 ======================= */
aug('office',(root,B,o,tick)=>{   // 중견·중소기업 사무실
  B(1,1.4,.8,0xdfe6ee,7,.7,-5);B(.5,.5,.5,0x6ab8e8,7,1.7,-5,{ns:true});B(1.4,1,.9,0x4a4a52,5.4,.5,-5.2);const pr=glow(.9,.08,.6,0x7aff9a,5.4,1.05,-5.2,root);   // 정수기·복합기
  canvasPlane(3,1.8,300,180,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#2a5fa8';c.lineWidth=4;c.beginPath();c.moveTo(20,150);for(let x=20;x<280;x+=20)c.lineTo(x,150-Math.random()*100);c.stroke();c.fillStyle='#333';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('이번 분기 목표 120%',20,34)},root,-6,3.4,-6.5+.1);
  for(const [x,z,c] of[[-7.6,4,0x3f9a4a],[7.4,3,0x3f9a4a]]){B(.8,.7,.8,0xb06a3a,x,.35,z);B(1.2,1.6,1.2,c,x,1.5,z)}
  tick(T=>setC(pr,Math.sin(T*4)>.3?0x7aff9a:0x3a8a4a));
});
aug('work_corp',(root,B,o,tick)=>{
  canvasPlane(4.4,2.4,440,240,(c,w,h)=>{c.fillStyle='#10203a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('2분기 실적 보고',20,44);const bars=[.4,.55,.5,.72,.9];bars.forEach((v,i)=>{c.fillStyle=['#4ad08a','#6ab0e8','#ffd23f','#ff8f6a','#b08aff'][i];c.fillRect(30+i*80,200-v*140,56,v*140)})},root,-5.4,3.6,-6.5+.12);   // 회의실 스크린 실적 막대
  B(1.2,1.4,1,0x4a4a52,8.4,.7,-4.6);B(.5,.5,.5,0xcc4a4a,8.4,1.7,-4.6,{ns:true});B(1.4,.9,.9,0xdfe6ee,7,.45,-4.6);   // 커피 스테이션
  tick(steam(root,8.4,1.9,-4.6,5,0xf0f0f0,1.2,.2,.12));
  for(const [x,z] of[[-8.6,3],[8.6,4.4]]){B(.8,.7,.8,0xb06a3a,x,.35,z);B(1.2,1.8,1.2,0x3f9a4a,x,1.6,z)}
});
aug('work_dev',(root,B,o,tick)=>{   // 서버 랙 LED · 테이블 축구
  B(1.4,3,1,0x2a2a32,-7.4,1.5,-4);const leds=[];for(let i=0;i<10;i++)leds.push(glow(.12,.12,.04,0x4ad08a,-7.8+(i%5)*.2,1+Math.floor(i/5)*1.2+i*.12,-3.48,root));
  tick(T=>leds.forEach((l,i)=>setC(l,Math.sin(T*6+i*2.1)>.2?0x4ad08a:0xff4a4a)));
  B(3,.8,1.8,0x2f7a4a,5,.8,3.6);B(3.2,.2,2,0x5a3a22,5,1.3,3.6);const rods=[0,1,2].map(i=>B(.06,.06,2.2,0xcfcfcf,4+i*1,1.45,3.6,{ns:true}));tick(T=>rods.forEach((r,i)=>{r.position.z=3.6+Math.sin(T*2+i*1.3)*.35}));   // 테이블 축구
  B(.8,.8,.8,0xff8f6a,-1.2,.4,5.2);B(.7,.7,.7,0x4a90e2,-.2,.35,5.4);   // 간식 박스
});
aug('work_law',(root,B,o,tick)=>{
  for(let i=0;i<3;i++)B(1.3,1.9,.7,0x6a6a72,5.4+i*1.4,.95,-4.4);for(let i=0;i<3;i++)B(1.1,.1,.06,0xcaa75a,5.4+i*1.4,1.5,-4.02,{ns:true});   // 서류 캐비닛
  B(.5,.14,.3,0x3a2418,-.5,1.22,-1.5,{ns:true});B(.2,.5,.2,0x6a4a2a,-.5,1.5,-1.5,{ns:true});B(.7,.18,.28,0x3a2418,-.5,1.8,-1.5,{ns:true});   // 법봉
  canvasPlane(1.2,1.6,120,160,(c,w,h)=>{c.fillStyle='#fff6d8';c.fillRect(0,0,w,h);c.strokeStyle='#caa75a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#333';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('변호사',w/2,60);c.fillText('자격증',w/2,90);c.beginPath();c.arc(w/2,125,16,0,7);c.fillStyle='#cc2f3f';c.fill()},root,-4,3,-5.0+.1);
  const clock=B(.9,.9,.1,0xf6f6f6,.5,4.1,-5+.1,{ns:true});const hand=B(.06,.4,.04,0x222,.5,4.3,-4.88,{ns:true});tick(T=>{hand.rotation.z=-T*.2});
});
aug('work_gov',(root,B,o,tick)=>{   // 대기줄 · 서류 작성대 · 번호 깜빡
  for(let i=0;i<4;i++){B(.1,1.1,.1,0x6a7a9a,-1.2+i*1.1,.55,2,{ns:true})}B(3.4,.06,.06,0xcc2f3f,.5,1.05,2,{ns:true});
  B(2.4,.12,1,0xb8a07a,-7.5,1.1,-1);B(.3,.5,.3,0xf6f6f0,-7.5,1.4,-1,{ns:true});B(.1,1,.1,0x6a7a9a,-8.5,.5,-1,{ns:true});
  const nm=glow(.7,.4,.05,0xffd23f,0,3.7,-D12()+.2,root);function D12(){return 6}
  tick(T=>setC(nm,Math.floor(T*.6)%2?0xffd23f:0xffe88a));
  addNpc(o,0,0,0,{path:[[-1.2,3.4],[2,3.4],[2,2.4],[-1.2,2.4]],sp:.6,d:2,age:35,male:false});
});
aug('work_news',(root,B,o,tick)=>{   // 뉴스 앵커석 세트
  B(4.6,1.1,1.4,0x2a3a5a,-6,.55,3.6);B(4.8,.1,1.5,0xcfd2d8,-6,1.15,3.6);B(5,2.8,.14,0x1a5fb8,-6,2.6,2.8);canvasPlane(4.6,2.2,460,220,(c,w,h)=>{c.fillStyle='#1a5fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('NEWS 9',w/2,90);c.font="28px 'Malgun Gothic',sans-serif";c.fillText('오늘의 주요 뉴스',w/2,150)},root,-6,2.6,2.9);
  B(.12,2.4,.12,0x333,-8.6,1.2,6,{ns:true});B(1,.7,.7,0x15151c,-8.6,2.6,6,{ns:true});const rec=glow(.12,.12,.12,0xff2a2a,-8.2,2.8,5.7,root);tick(T=>setC(rec,Math.floor(T*1.5)%2?0xff2a2a:0x551111));
  addNpc(o,-6,2.4,Math.PI,{job:'아나운서',pose:'sit',y:.0,age:34,male:false,outfit:{top:0xffffff,jacket:0xcc2f3f,bottom:0x3a3f52,tie:null,skirt:true,ribbon:null,shoe:0x222}});
});
aug('work_studio',(root,B,o,tick)=>{   // 도자기 물레 · 마네킹 · 물감 튄 바닥
  const wheel=meshIn(root,cylOf(.7,.7,.16,16),0xd8c8a8,5.6,.95,-3);B(1.6,.9,1.4,0x8a6a4a,5.6,.45,-3);const pot=meshIn(root,cylOf(.28,.38,.7,12),0xc8784a,5.6,1.4,-3);
  tick(T=>{wheel.rotation.y=T*3;pot.rotation.y=T*3});
  B(.1,1.6,.1,0x6a4a2a,-6.6,.8,-2);meshIn(root,sphOf(.3),0xe8d8c0,-6.6,1.9,-2);B(.8,1.3,.4,0xf4a8c0,-6.6,1.2,-2,{ns:true});   // 드레스 마네킹
  for(let i=0;i<14;i++)B(.5+Math.random()*.6,.02,.4+Math.random()*.5,[0xff6a8a,0x4a8ae8,0xffd23f,0x3add8a][i%4],-4+Math.random()*8,.04,.5+Math.random()*4,{ns:true});
});
aug('work_lab',(root,B,o,tick)=>{   // 끓는 플라스크 · 원심분리기 · 경고 표지
  const fl=meshIn(root,cylOf(.2,.36,.6,10),0x4acc8a,-2.6,1.45,-2);tick(T=>{fl.scale.set(1,1+Math.sin(T*5)*.04,1)});tick(steam(root,-2.6,1.9,-2,6,0xd8f4e4,1.3,.25,.12));
  const cf=meshIn(root,cylOf(.5,.5,.3,16),0x8a8a92,1.6,1.28,-2);const arm=B(.8,.05,.1,0xcfd2d8,1.6,1.46,-2,{ns:true});tick(T=>{arm.rotation.y=T*12});
  canvasPlane(1,1,100,100,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 70px sans-serif";c.textAlign='center';c.fillText('⚠',w/2,76)},root,-5.6,3.2,-4.9);
});
aug('work_fin',(root,B,o,tick)=>{   // 황소 조각상 · 전화 · 커피
  B(1.4,.8,.8,0x3a3f4a,-7.4,.4,-3.4);B(1.1,.6,.5,0xcaa75a,-7.4,1.1,-3.4);B(.4,.4,.5,0xcaa75a,-6.9,1.2,-3.4);B(.1,.3,.1,0xcaa75a,-6.8,1.5,-3.4,{ns:true});   // 불 상(황소)
  B(.8,.5,.8,0x2a2a32,4.2,1.3,-.2,{ns:true});B(.4,.4,.4,0xf6f6f6,3.6,1.28,-.5,{ns:true});
  tick(steam(root,3.6,1.5,-.5,4,0xf0f0f0,.9,.12,.1));
});
/* ======================= 가게 ======================= */
aug('shop_chicken',(root,B,o,tick)=>{   // 튀김기 김 · 기름 반짝 · 포장 박스 탑
  tick(steam(root,-7,1.4,-3.9,6,0xf4f0e0,2.2,.4,.18));tick(steam(root,-5.3,1.4,-3.9,6,0xf4f0e0,2.2,.4,.18));
  for(let i=0;i<6;i++)B(.9,.5,.7,[0xe8d8b0,0xf4f0e0][i%2],-9.4,.3+i*.5,-2.6,{ns:true});   // 포장 박스 탑
  canvasPlane(1.4,.7,140,70,(c,w,h)=>{c.fillStyle='#cc2f3f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('배달 접수',w/2,44)},root,-1,3.1,-4.45);
  addNpc(o,0,0,0,{path:[[-8.2,3.8],[-8.2,1],[-5,1],[-5,3.8]],sp:1.6,d:2,age:24,outfit:{top:0xcc2f3f,bottom:0x222,jacket:0x222,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0x222}});   // 배달 기사
});
aug('shop_pizza',(root,B,o,tick)=>{   // 화덕 불꽃 · 굴뚝 연기 · 바질 화분
  const fire=glow(1,.8,.1,0xff7a2a,-2.4,1.3,-2.32,root);tick(T=>setC(fire,Math.sin(T*9)>0?0xff7a2a:0xffa23a));tick(steam(root,-2.4,4.4,-3.9,7,0xc8c8cc,2.4,.5,.2));
  for(let i=0;i<3;i++){B(.5,.4,.5,0xb06a3a,-5.8+i*.7,2.7,-1.2,{ns:true});B(.4,.4,.4,0x3f9a4a,-5.8+i*.7,3.1,-1.2,{ns:true})}
});
aug('shop_meat',(root,B,o,tick)=>{   // 불판 연기 · 지글지글 불씨
  for(const [x,z] of[[-5,1.8],[-1.5,1.4],[2,1.8],[-4.6,-1.4],[-1,-1.6],[2.6,-1.4]])tick(steam(root,x,1.2,z,4,0xd0d0d4,1.3,.3,.14));
  const emb=[];for(const [x,z] of[[-5,1.8],[-1.5,1.4],[2,1.8]])emb.push(glow(.55,.05,.55,0xff4a1a,x,1.15,z,root));tick(T=>emb.forEach((e,i)=>setC(e,Math.sin(T*8+i)>0?0xff4a1a:0xff7a3a)));
});
aug('shop_burger',(root,B,o,tick)=>{   // 네온 깜빡 · 주크박스 음표
  const neon=glow(2.6,.14,.06,0xff4fd8,-3.5,3.3,-4.7,root);tick(T=>setC(neon,Math.sin(T*3)>-.2?0xff4fd8:0x6a2a5a));
  tick(steam(root,-2.5,1.1,-3.7,5,0xe8e8e0,1.3,.3,.12));
  const notes=[];for(let i=0;i<3;i++)notes.push(glow(.18,.18,.04,0xffd23f,6.2,3,-3.6,root));tick(T=>notes.forEach((n,i)=>{const k=(T*.6+i/3)%1;n.position.set(6.2+Math.sin(k*6)*.5,3+k*1.4,-3.6)}));
});
aug('shop_cafe',(root,B,o,tick)=>{   // 에스프레소 김 · 펜던트 조명 · 칠판 메뉴
  tick(steam(root,-4.6,2.7,-2.1,6,0xffffff,1.1,.2,.12));
  for(const x of[-3,0,3]){B(.04,1.2,.04,0x222,x,4,-1,{ns:true});glow(.5,.4,.5,0xffe0a0,x,3.3,-1,root)}
  canvasPlane(2.6,1.5,260,150,(c,w,h)=>{c.fillStyle='#2a2a30';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('아메리카노  4,000',16,40);c.fillText('카페라떼    4,500',16,78);c.fillText('딸기 케이크  6,500',16,116)},root,5.4,3.6,-5.4+.1);
});
aug('shop_snack',(root,B,o,tick)=>{   // 떡볶이 끓는 김 · 어묵 국물
  tick(steam(root,-2.4,1.5,-3.2,7,0xf4f0e0,1.8,.4,.16));tick(steam(root,-.4,2,-3.2,5,0xf4f0e0,1.4,.3,.14));
  for(let i=0;i<5;i++)B(.32,.32,.32,[0xfff6f6,0xf4e8d0][i%2],3+(i%3)*.4,.4+Math.floor(i/3)*.34,-3.4,{ns:true});   // 종이컵 탑
});
aug('shop_conv',(root,B,o,tick)=>{   // 세일 표지 · 핫푸드 워머 · 손님 동선
  canvasPlane(1.6,1,160,100,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#cc2f3f';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('1+1',w/2,64)},root,-1.6,2.6,.2);
  B(1.2,.8,.8,0xf4f6fa,-7.5,.4,-3.4);glow(1,.5,.05,0xff8a3a,-7.5,.85,-3,root);B(.5,.5,.5,0x4a4a52,6,.25,-4.2,{ns:true});
  addNpc(o,0,0,0,{path:[[-3,5.4],[3,5.4],[3,1.6],[-3,1.6]],sp:1,d:1,age:22,male:false});
});
aug('shop_shop',(root,B,o,tick)=>{   // 컨베이어로 흘러가는 택배 · 배송 라벨
  B(7,.3,1,0x4a4a52,2,.5,2.6);const bx=[];for(let i=0;i<4;i++)bx.push(box(.8,.6,.7,[0xb08a5a,0xcfb07a,0xa07a4a][i%3],0,.95,2.6,root));
  tick(T=>bx.forEach((b,i)=>{b.position.x=-1.2+(((T*.8+i*1.7)%7))}));
  B(.8,.5,.5,0xffd23f,-3,1.2,-3.9,{ns:true});
});
/* ======================= 집 (본가 3단계) ======================= */
homeAug('rich',(root,B,h,tick)=>{   // 수족관 · 피아노 · 벽난로
  B(3,1.2,.8,0x2a2a32,-3,.6,4.6);B(2.8,1,.6,0x4aa8e8,-3,1.1,4.6,{ns:true});const fish=[0,1,2].map(i=>box(.28,.14,.14,[0xff8f3a,0xffd23f,0xff6a8a][i],-3,1.1,4.4,root,{ns:true}));tick(T=>fish.forEach((f,i)=>{f.position.set(-3+Math.sin(T*.8+i*2)*1.1,1.05+Math.sin(T*1.6+i)*.15,4.45)}));
  B(2.4,1.4,.9,0x15151c,3.6,.7,4.8);B(2.2,.12,.5,0xf6f6f0,3.6,1.5,4.5,{ns:true});B(.8,.5,.5,0x15151c,3.6,.3,4.1,{ns:true});
});
homeAug('mid',(root,B,h,tick)=>{   // TV 불빛 · 가족사진 · 고양이
  const tv=glow(.8,.5,.05,0x6ab0e8,-2,1.2,-D5()+.2,root);function D5(){return 5.5}tick(flick(tv,0x6ab0e8,0xe8a84a,2));
  canvasPlane(1.2,.9,120,90,(c,w,h)=>{c.fillStyle='#f4e8d0';c.fillRect(0,0,w,h);c.fillStyle='#8a5a3a';c.beginPath();c.arc(30,40,12,0,7);c.arc(60,36,14,0,7);c.arc(90,42,10,0,7);c.fill()},root,-5.2,3.4,-5.4+.1);
  const cat=new THREE.Group();cat.position.set(2.4,0,2.8);root.add(cat);box(.8,.4,.4,0xc8a070,0,.3,0,cat);box(.3,.3,.3,0xc8a070,.5,.45,0,cat);tick(T=>{cat.scale.y=1+Math.sin(T*1.6)*.04});
});
homeAug('poor',(root,B,h,tick)=>{   // 천장 물방울 · 깜빡이는 전구 · 바퀴벌레 대신 쥐 발소리 느낌의 먼지
  const drip=box(.08,.18,.08,0x6ab0e8,-3,3.5,1.6,root,{ns:true});tick(T=>{const k=(T*.8)%1;drip.position.y=3.6-k*3.3;drip.visible=k<.92});
  box(.5,.14,.5,0x6ab0e8,-3,.1,1.6,root,{ns:true});
  const bulb=glow(.18,.22,.18,0xffe9a0,0,3.4,-.5,root);tick(T=>setC(bulb,Math.sin(T*11)>-.7?0xffe9a0:0x6a5a30));
  tick(steam(root,2.6,.6,-1.9,3,0xb0a890,1,.2,.1));
});
/* ======================= 독립·결혼 집 ======================= */
aug('home_goshiwon',(root,B,o,tick)=>{const b=glow(.2,.2,.2,0xffe09a,0,3.2,-.6,root);tick(T=>setC(b,Math.sin(T*7)>-.5?0xffe09a:0x7a6a40));B(.5,.7,.5,0x8a8a8a,-2.4,.35,2.6);tick(steam(root,-2.4,.8,2.4,3,0xf0f0f0,.8,.15,.1))});
aug('home_share',(root,B,o,tick)=>{const tv=glow(2,1,.04,0x3a7aff,3.4,1.8,-4.84,root);tick(flick(tv,0x3a7aff,0xe85a8a,2));addNpc(o,0,0,0,{path:[[0,3.6],[5,3.6],[5,2.4],[0,2.4]],sp:.9,d:2,age:24,male:false})});
aug('home_oneroom',(root,B,o,tick)=>{const s=glow(.9,.6,.03,0x7bdcff,-3.2,1.6,-3.9,root);tick(flick(s,0x7bdcff,0x9aa8ff,3));tick(steam(root,-4.4,1.4,3.6,3,0xf0f0f0,.8,.12,.1))});
aug('home_jeonse',(root,B,o,tick)=>{const tv=glow(2.8,1.3,.04,0x2a4a8a,-1.4,2.0,-5.84,root);tick(flick(tv,0x2a4a8a,0x8a5a2a,2));B(3,1.2,.8,0x2a2a32,6.2,.6,5);B(2.8,1,.6,0x4aa8e8,6.2,1.1,5,{ns:true});const f=[0,1].map(i=>box(.26,.13,.13,[0xff8f3a,0xffd23f][i],6.2,1.1,4.8,root,{ns:true}));tick(T=>f.forEach((m,i)=>{m.position.set(6.2+Math.sin(T*.9+i*2)*1,1.05+Math.sin(T*1.5+i)*.12,4.85)}))});
aug('home_newly',(root,B,o,tick)=>{B(.5,.6,.5,0xb06a3a,-5.8,.3,3.6);B(.9,.8,.9,0xff8fb8,-5.8,.9,3.6,{ns:true});const c=glow(.26,.26,.26,0xfff2b0,2.3,.95,-5.0,root);tick(T=>setC(c,Math.sin(T*3)>-.4?0xfff2b0:0xffd070))});
/* ======================= 병원 ======================= */
aug('hospital',(root,B,o,tick)=>{   // 대기 번호 전광판 · 휠체어 · 링거대 · 환자
  canvasPlane(3,.8,300,80,(c,w,h)=>{c.fillStyle='#10203a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('대기 12번 → 3번 진료실',w/2,52)},root,2,3.8,-5.4+.1);
  B(.7,.14,.7,0x4a4a52,6.4,.55,3.4);B(.1,.6,.7,0x4a4a52,6.1,.9,3.4,{ns:true});for(const dz of[-.35,.35])meshIn(root,cylOf(.4,.4,.06,12),0x222,6.4,.4,3.4+dz).rotation.x=Math.PI/2;
  B(.08,2.6,.08,0x888,-7,1.3,-1);B(1.2,.06,.06,0x888,-7,2.6,-1,{ns:true});B(.3,.5,.1,0xbfe8ff,-6.5,2.3,-1,{ns:true});
  addNpc(o,0,0,0,{job:'간호사',path:[[-5,2],[6,2],[6,-2],[-5,-2]],sp:1.2,d:3,age:26,male:false,outfit:{top:0xffffff,jacket:0xf4a8c0,bottom:0xf4a8c0,skirt:true,tie:null,ribbon:null,shoe:0xf4f4f4}});   // 간호사 순회
});
aug('clinic',(root,B,o,tick)=>{   // 해골 모형 · 시력표 · 혈압계
  B(.1,2,.1,0x888,6,1,-4,{ns:true});meshIn(root,sphOf(.3),0xf4f0e0,6,2.2,-4);B(.5,1,.3,0xf4f0e0,6,1.4,-4,{ns:true});
  canvasPlane(1.2,1.6,120,160,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#222';c.textAlign='center';[['E',60],['F P',44],['T O Z',34],['L P E D',26]].forEach(([t,s],i)=>{c.font=`bold ${s}px sans-serif`;c.fillText(t,60,40+i*32)})},root,-4,3,-4.9);
  B(.8,.4,.6,0xcfd2d8,1.2,1.35,-3.4,{ns:true});B(.2,.2,.2,0xcc4a4a,1.6,1.5,-3.4,{ns:true});
});
aug('vet',(root,B,o,tick)=>{   // 고양이 이동장 · 저울 · 간식 병
  B(1,.7,.7,0x5a8ac8,-4,.35,2.6);B(.9,.5,.04,0xbfe8ff,-4,.45,2.96,{ns:true});const cat=box(.5,.4,.4,0xc8a070,-4,.35,2.6,root,{ns:true});tick(T=>{cat.position.y=.35+Math.abs(Math.sin(T*2))*.03});
  B(1.4,.12,1,0xcfd2d8,5,.1,2.8);B(.8,.2,.2,0x2a2a32,5,.35,2.2,{ns:true});
  for(let i=0;i<4;i++)B(.3,.5,.3,[0xff8f3a,0x4a8ae8,0x4acc8a,0xffd23f][i],3.8+i*.4,1.7,-4.8,{ns:true});
});
aug('hospital_ward',(root,B,o,tick)=>{   // 옆 침대 · 커튼 · 쾌유 카드 · 창밖 비
  B(2.2,.7,4.6,0xcfd8e0,2.8,.4,-1.8);B(2,.3,4.4,0xffffff,2.8,.88,-1.8);   // 옆 침대+커튼
  canvasPlane(1.2,.8,120,80,(c,w,h)=>{c.fillStyle='#fff6d8';c.fillRect(0,0,w,h);c.fillStyle='#e8788a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('빨리 나으세요',w/2,34);c.fillText('♥',w/2,64)},root,-2.6,3.2,-4.4+.1);
  tick(fall(root,26,0x9ad0f0,.07,1.5,3.4,2.4,.1));
});
aug('counsel_room',(root,B,o,tick)=>{   // 모래상자 · 탁상시계 · 백색소음기
  B(1.2,.2,.9,0xc8a878,3.6,.55,2.4);B(1,.08,.7,0xe8d8b0,3.6,.7,2.4,{ns:true});B(.14,.14,.14,0x4a8ae8,3.4,.8,2.4,{ns:true});B(.12,.12,.12,0xcc4a4a,3.8,.78,2.5,{ns:true});
  B(.5,.5,.5,0xe8e8e8,-3.6,1.2,-3.6,{ns:true});tick(steam(root,-3.6,1.5,-3.6,3,0xe8f0f8,.6,.1,.08));
});
aug('pharmacy',(root,B,o,tick)=>{   // 조제 알약 · 번호표 · 대기 손님
  B(1.6,.12,1,0xe8f0e8,-2.6,1.0,2.4);for(let i=0;i<6;i++)B(.12,.06,.12,[0xff8f8f,0x8fd3ff,0xffffff][i%3],-3+i*.2,1.1,2.4,{ns:true});
  B(.5,.7,.5,0xffffff,-1.8,1.4,2.4,{ns:true});
  for(let i=0;i<3;i++)B(1.6,.5,.4,0xc8e0d0,-4.8,.25,-2+i*1.3,{ns:true});   // 대기 의자
  addNpc(o,-4.8,-1.9,Math.PI/2,{pose:'sit',age:62,y:.0});
});
