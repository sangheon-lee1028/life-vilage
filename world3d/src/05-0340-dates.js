/* ===== 데이트 코스 5종 + 강변 산책 + 헌팅포차 + 스터디 · 직업 박람회 · MBTI · 절친 ===== */
const TXTP=(w,h,pw,ph,fn,root,x,y,z,ry)=>canvasPlane(w,h,pw,ph,fn,root,x,y,z,ry);
const signT=(root,txt,x,y,z,w,bg,fg,ry)=>TXTP(w,.8,w*100,80,(c,pw,ph)=>{c.fillStyle=bg;c.fillRect(0,0,pw,ph);c.fillStyle=fg;c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,pw/2,ph/2)},root,x,y,z,ry);
/* 마주 앉는 테이블 장면 (카페 · 북카페): 주인공은 -z 쪽에서 +z 를 보고, 연인은 맞은편 */
function tableFor2(key,W,D,H,fl,wl,tr,cam,env,bg,decor){
  const {root,B,o}=homeScene(key,W,D,H,fl,wl,tr,'wood',null,{sit:{x:0,y:0,z:-1.15,yaw:0},stand:{x:0,y:0,z:-1.15,yaw:0}},cam,env,bg);
  B(2.2,.12,1.6,0x8a5a2b,0,1.0,0);B(.2,.95,.2,0x5a3a22,0,.5,0,{ns:true});
  B(.5,.2,.5,0xf6f6f2,-.5,1.16,.1,{ns:true});B(.5,.2,.5,0xf6f6f2,.6,1.16,-.1,{ns:true});B(.36,.1,.36,0xffd0e0,.05,1.12,0,{ns:true});   // 컵 · 케이크
  B(.9,.5,.9,0x6a3a22,0,.25,-1.9,{ns:true}).visible=false;
  B(1,.12,1,0x6a3a22,0,.5,-1.7);B(1,.9,.12,0x6a3a22,0,1,-2.2);B(1,.12,1,0x6a3a22,0,.5,1.7);B(1,.9,.12,0x6a3a22,0,1,2.2);   // 의자
  const l=new THREE.PointLight(0xffe2b0,.9,20);l.position.set(0,3.2,0);root.add(l);
  decor&&decor(root,B,o);return {root,B,o}}
(function(){   // ☕ 카페 데이트
  const {root,B,o}=tableFor2('date_cafe',11,9,4,0xc89a62,0xf4ecdc,0x9a7a4a,{pos:[8,4.8,3.2],look:[0,1,0]},{hemi:.8,sun:.5},0xe8dcc8,(root,B,o)=>{
    B(.2,2.6,5,0x9fd3f2,-5.4,2.3,0,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.5});B(.12,.12,5.2,0x8a5a2b,-5.4,3.6,0,{ns:true});
    signT(root,'오늘의 메뉴',3.4,3,-4.4,2.6,'#2a2420','#fff',0);
    for(const [x,z] of[[-4.2,3.4],[4.4,3.2]]){B(.7,.6,.7,0xb06a3a,x,.3,z);B(.9,1.1,.9,0x3f9a4a,x,1.15,z)}
    for(const x of[-1.4,1.4])glow(.3,.3,.3,0xffd070,x,3.3,0,root);
    B(3,1,1,0x6a4a2a,3.6,.5,-3.6);B(.5,.4,.5,0xcfcfd4,3.6,1.2,-3.6,{ns:true});
    addNpc(o,4,1.4,-Math.PI/2,{pose:'sit',age:27,male:false});addNpc(o,-3.8,-2.6,Math.PI/2,{pose:'sit',age:30});
  });
  o.couple={side:0,back:-2.3,turn:true};
})();
(function(){   // 📚 북카페 데이트
  const {root,B,o}=tableFor2('date_book',11,9,4,0x9a7a52,0xe8dcc4,0x6a4a2a,{pos:[8,4.8,3.2],look:[0,1,0]},{hemi:.75,sun:.4},0xdccfb4,(root,B,o)=>{
    for(let k=0;k<1;k++){B(.5,3.6,6,0x6a4a2a,-5.2+k*10.4,1.8,-.4);for(let r=0;r<5;r++)for(let i=0;i<9;i++)B(.2,.6,.42,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc,0x8a8a8a][(i+r)%6],-4.9+k*9.8,.5+r*.7,-2.8+i*.62,{ns:true})}
    B(.1,.5,.1,0x555,.9,1.4,.3,{ns:true});glow(.4,.06,.4,0xffe8a8,.9,1.7,.3,root);
    B(.6,.06,.45,0xf4f0e0,-.6,1.1,0,{ns:true});B(.55,.06,.42,0xf0e8d0,.5,1.1,.1,{ns:true});   // 펼친 책
    addNpc(o,3.4,2.4,-Math.PI/2,{pose:'study',age:23,male:false});
  });
  o.couple={side:0,back:-2.3,turn:true};
})();
(function(){   // 🌇 강변 산책: 진짜로 걷는다
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,40,0xc9c3b4,0,'stone');
  const wm=new THREE.MeshLambertMaterial({color:0xf0a060,transparent:true,opacity:.9});const rv=new THREE.Mesh(geo(64,.1,12),wm);rv.position.set(0,.02,-14);root.add(rv);
  B(64,.5,.6,0x8a8a92,0,.25,-7.8);B(64,.1,6,0xd8b898,0,.06,2.4,{ns:true});
  for(let i=0;i<7;i++){const x=-14+i*5;lampIn(root,x,-6.8);treeIn(root,x+2,15,1)}
  for(const x of[-9,3,12]){B(2,.14,.8,0x8a5a2b,x,.6,-5.8);B(2,.5,.12,0x8a5a2b,x,.95,-6.1);B(.14,.5,.6,0x555,x-.9,.3,-5.8,{ns:true});B(.14,.5,.6,0x555,x+.9,.3,-5.8,{ns:true})}
  const sun=new THREE.Mesh(sphOf(4),new THREE.MeshBasicMaterial({color:0xffb040}));sun.position.set(-8,5,-30);root.add(sun);
  B(26,1.2,.7,0x7a7a8a,10,3.2,-22);for(let i=0;i<6;i++)B(.5,3,.5,0x6a6a7a,i*5-2,1.6,-22,{ns:true});   // 다리
  const path=[[-12,2.4],[12,2.4],[12,.8],[-12,.8]];
  const o=regScene('date_river',{root,cx,big:true,spots:{stand:{x:-6,y:0,z:2.4,yaw:Math.PI/2},sit:{x:-9,y:0,z:-5.4,yaw:Math.PI,h:.5}},cam:{pos:[0,8.2,15],look:[0,.8,1.2]},env:{hemi:.85,sun:.8},bg:0xf6b27a,path});
  o.couple={side:1.25,back:0};
  addNpc(o,0,0,0,{path:[[-14,5],[14,5]],sp:2.4,d:4,age:24});addNpc(o,0,0,0,{path:[[14,5.8],[-14,5.8]],sp:1.2,d:2,age:30,male:false});
  addNpc(o,6,-5.5,Math.PI,{pose:'idle',age:40,male:false});
})();
(function(){   // 🎨 미술관 데이트: 그림 앞을 나란히 걷는다
  const {root,B,o}=homeScene('date_gallery',16,9,4.6,0xe8e4dc,0xf6f4f0,0xc8c0b0,'tile',null,{stand:{x:-4,y:0,z:1.6,yaw:Math.PI/2}},{pos:[3,5,9],look:[0,1.4,-.6]},{hemi:.9,sun:.5},0xece8e0);
  const cols=[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc,0xff8fb8];
  for(let i=0;i<5;i++){const x=-6+i*3;B(2.2,1.7,.12,0x2a2420,x,2.3,-4.3);TXTP(2,1.5,200,150,(c,w,h)=>{c.fillStyle=['#e8d8b0','#bfd8f0','#f0c0c0','#c8e0c0','#d8c0e8'][i];c.fillRect(0,0,w,h);for(let k=0;k<7;k++){c.fillStyle=['#cc4a4a','#4a7acc','#e0b04a','#3a8a5a','#7a4aaa','#222'][(k+i)%6];c.globalAlpha=.8;c.beginPath();c.arc(30+(k*37+i*23)%140,25+(k*53+i*17)%100,10+(k*7)%26,0,7);c.fill()}},root,x,2.3,-4.22);B(.5,.2,.04,0xf4f0e0,x,1.2,-4.2,{ns:true})}
  B(1,1.6,1,cols[1],-2,.8,-.3);B(.8,.8,.8,cols[0],-2,2,-.3,{ns:true}).rotation.y=.8;B(.9,1.2,.9,cols[3],4,.6,.3);meshIn(root,sphOf(.55),0xe0b04a,4,1.7,.3);   // 조각 작품
  B(2.4,.5,.9,0x2a2a32,0,.25,3.6);
  for(const x of[-6,0,6])glow(.7,.1,.7,0xfff4d8,x,4.5,-1.4,root);
  const l=new THREE.PointLight(0xfff4e0,.8,30);l.position.set(0,4,0);root.add(l);
  o.path=[[-6,1.6],[6,1.6]];o.couple={side:1.2,back:0};
  addNpc(o,2,-1.8,0,{pose:'idle',age:33,male:false});addNpc(o,-5.4,-1.2,.3,{pose:'idle',age:60,male:true});
})();
(function(){   // 🌸 공원 피크닉: 돗자리
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0x6ab85a,0,'grass');
  B(5,.06,3.6,0xff8fa0,0,.04,.8,{ns:true});B(5,.06,.5,0xfff0f0,0,.05,-.9,{ns:true});B(.7,.4,.5,0x9a6a3a,-.2,.22,-.2,{ns:true});B(.8,.14,.6,0xf0f0f0,-.2,.5,-.2,{ns:true});   // 돗자리 · 바구니
  for(let i=0;i<3;i++)B(.4,.3,.4,[0xffd23f,0xe85a3a,0x9be07a][i],.8+i*.5,.2,.2,{ns:true});
  for(const [x,z,s] of[[-9,-8,1.4],[8,-9,1.2],[-14,3,1],[13,2,1.3],[-4,-12,1.1]]){const t=treeIn(root,x,z,s,0xff9ab8,0xffb8d0)}
  B(40,.1,3,0xd8c8a0,0,.05,9,{ns:true});
  const petals=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(geo(.14,.02,.14),new THREE.MeshBasicMaterial({color:0xffc8d8}));m.position.set(rand(-8,8),rand(.5,6),rand(-6,5));root.add(m);petals.push(m)}
  const o=regScene('date_picnic',{root,cx,big:true,spots:{sit:{x:-.6,y:0,z:.8,yaw:0,h:.12},stand:{x:-.6,y:0,z:2.6,yaw:0}},cam:{pos:[5.6,3.4,7.4],look:[.2,1,.6]},env:{hemi:.95,sun:.8},bg:0xcfeaff});
  o.couple={side:-1.5,back:0};
  o.tick=T=>petals.forEach((m,i)=>{m.position.y-=.012;m.position.x+=Math.sin(T+i)*.004;if(m.position.y<0)m.position.y=6})
  addNpc(o,6,2,Math.PI,{pose:'sit',age:34,male:false});addNpc(o,-6,4,Math.PI/2,{pose:'idle',age:8,male:true,scale:.6});
})();
/* ---- 🍻 헌팅포차: 번화가 대신 네온 간판과 높은 테이블, 합석이 오가는 실내 술집 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  roomShell(root,W,D,H,0x3a2a24,0x2a1c28,0x1a1220,'wood');
  B(12,.9,1.2,0x5a3a2a,0,.45,-D/2+1.2);B(12,.14,1.4,0x8a5a3a,0,.95,-D/2+1.2);   // 바
  for(let i=0;i<6;i++){B(.1,.5,.1,0x888,-4.6+i*1.8,1.2,-D/2+1.3,{ns:true});B(.34,.28,.34,[0xffd23f,0xe85a3a,0x7ad0ff][i%3],-4.6+i*1.8,1.4,-D/2+1.3,{ns:true})}
  for(let r=0;r<3;r++)for(let i=0;i<12;i++)B(.3,.5,.3,[0x3a8a4a,0x8a4a2a,0xcfa04a,0x4a6aaa][(i+r)%4],-5.4+i*.98,1.4+r*.7,-D/2+.35,{ns:true});
  signT(root,'헌팅포차',0,4.2,-D/2+.15,5,'#1a0a24','#ff4fd8',0);
  glow(5.2,.1,.1,0xff4fd8,0,3.75,-D/2+.2,root);glow(5.2,.1,.1,0x4fd8ff,0,4.7,-D/2+.2,root);
  const lights=[];for(const [c,x,z] of[[0xff4fd8,-5,-1],[0x4fd8ff,5,-1],[0xffb040,0,2],[0xff4a6a,-5,3],[0x8a5aff,5,3]]){const l=new THREE.PointLight(c,.9,14);l.position.set(x,3.8,z);root.add(l);lights.push(l)}
  for(let i=0;i<14;i++)glow(.2,.2,.2,[0xffd23f,0xff4a6a,0x4fd8ff,0xffffff][i%4],-7+i*1.1,4.6,-1+Math.sin(i)*.4,root);   // 전구 줄
  const tabs=[[-4.5,.6],[0,1],[4.6,.6],[-4,4],[4.2,4]];
  for(const [x,z] of tabs){B(1.3,.1,1.3,0x6a4a3a,x,1.3,z);B(.14,1.25,.14,0x555,x,.65,z,{ns:true});B(.5,.25,.5,0xf0e4b0,x,1.5,z,{ns:true});B(.2,.3,.2,0x2a8a5a,x+.3,1.5,z+.3,{ns:true})}
  for(let i=0;i<3;i++)B(1.6,.8,.8,0x6a2a3a,-6.6,.4,-1.4+i*2.6);   // 벽 소파
  const o=regScene('hunting_bar',{root,cx,spots:{stand:{x:0,y:0,z:2.6,yaw:Math.PI},sit:{x:0,y:0,z:2.6,yaw:Math.PI}},cam:{pos:[8.6,6.2,9],look:[0,1.3,.4]},env:{hemi:.34,sun:.08},bg:0x120a1c});
  o.tick=T=>lights.forEach((l,i)=>{l.intensity=.6+Math.abs(Math.sin(T*1.6+i))*.8});
  // 합석을 오가는 사람들: 테이블마다 서서 이야기 / 건배 / 말 걸기
  const G=[[-4.5,.6,[[-.9,0,.6],[.9,0,-.6]],['wave','idle']],[0,1,[[-.9,0,.6],[.9,0,-.6]],['wave','idle']],[4.6,.6,[[-.9,0,.6],[.9,0,-.6]],['idle','wave']],[-4,4,[[-.9,0,.6]],['dance']],[4.2,4,[[-.9,0,.6],[.9,0,-.6]],['idle','idle']]];
  let m=false;for(const [x,z,ps,po] of G)ps.forEach((p,i)=>{m=!m;addNpc(o,x+p[0],z+(i?-.9:.9),i?Math.PI:0,{pose:po[i]||'idle',male:m,age:Math.round(rand(21,29)),outfit:CASUAL(pick1([0xcc2f6a,0x2a5fa8,0xe0b04a,0x222222,0x8a5aff]),0x1c1c26)})});
  addNpc(o,2.6,-D/2+2.4,Math.PI,{pose:'idle',age:30,male:false,outfit:CASUAL(0xf0f0f0,0x2a2a2a)});
})();
/* ---- 📚 스터디 모임: 큰 테이블 하나에 모여 앉아 같이 공부 ---- */
(function(){
  const {root,B,o}=homeScene('studygroup',13,10,4.2,0xc8a878,0xf2ead8,0xb08a58,'wood',null,{sit:{x:-1.4,y:0,z:1.2,yaw:Math.PI},stand:{x:-1.4,y:0,z:1.2,yaw:Math.PI}},{pos:[7.8,6,6.2],look:[0,1.1,-.2]},{hemi:.85,sun:.45},0xe0d4bc);
  B(5.4,.14,2.4,0x9a7a52,0,1.0,-.2);for(const [dx,dz] of[[-2.5,-.9],[2.5,-.9],[-2.5,.9],[2.5,.9]])B(.14,1,.14,0x6a4a2a,dx,.5,-.2+dz,{ns:true});
  for(const [x,z,c] of[[-1.6,-.6,0xf4f4f0],[0,-.7,0xfffbe0],[1.6,-.6,0xf4f4f0],[-.8,.3,0xe8f0ff],[.9,.3,0xf4f4f0]]){B(.7,.05,.5,c,x,1.09,z,{ns:true});B(.12,.1,.12,0xdd3a3a,x+.3,1.12,z,{ns:true})}
  B(.5,.4,.4,0x3a3a44,2,1.3,-.6,{ns:true});glow(.45,.3,.03,0x7bdcff,2,1.34,-.4,root);
  B(.26,.3,.26,0xffffff,-2,1.2,.2,{ns:true});B(.26,.3,.26,0x8a5a2b,.2,1.2,.1,{ns:true});
  for(const x of[-2.2,-.6,1,2.6]){B(.9,.12,.9,0x6a4a2a,x,.5,1.9);B(.9,.9,.12,0x6a4a2a,x,1,2.35)}
  // 화이트보드 + 책장
  B(4,2.2,.12,0xf8f8f8,0,2.5,-4.9);TXTP(3.6,2,360,200,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('이번 주 스터디',20,36);c.fillStyle='#333';c.font="22px 'Malgun Gothic',sans-serif";['1. 개념 정리 발표','2. 모의고사 풀이','3. 오답 같이 보기','다음 모임 토 14시'].forEach((t,i)=>c.fillText(t,24,80+i*34))},root,0,2.5,-4.82);
  B(.5,3.4,5,0x6a4a2a,-6,1.7,-1);for(let r=0;r<4;r++)for(let i=0;i<8;i++)B(.2,.6,.4,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a][(i+r)%4],-5.7,.6+r*.8,-3.2+i*.62,{ns:true});
  const l=new THREE.PointLight(0xfff0d0,.9,24);l.position.set(0,3.4,0);root.add(l);
  addNpc(o,-2.4,-.4,0,{pose:'study',age:21,male:false});addNpc(o,-.6,-1.6,0,{pose:'study',age:22,male:true});addNpc(o,1.2,-1.6,0,{pose:'study',age:21,male:false});addNpc(o,2.8,-.4,0,{pose:'study',age:23,male:true});addNpc(o,.8,1.4,Math.PI,{pose:'study',age:22,male:false});
})();
/* ---- 🧑‍💼 직업 박람회: 부스 · 현수막 · 줄 서는 지원자 · 접수대 · 증명사진 · 모의 면접 ---- */
(function(){
  const {root,B,o}=homeScene('jobfair',20,12,5.4,0xdcdcdc,0xf4f4f6,0x8a96a8,'tile',null,{stand:{x:-6,y:0,z:2.4,yaw:Math.PI/2}},{pos:[4,7.4,11.6],look:[0,1.2,-.4]},{hemi:.9,sun:.5},0xe8ecf2);
  const hex=c=>'#'+c.toString(16).padStart(6,'0');
  const names=['대기업','IT·스타트업','금융','공공기관','의료·바이오','디자인'];
  const subs=['신입 공채','개발자 채용','공채 설명회','청년 인턴','연구직 상담','포트폴리오'];
  const cols=[0x2a5fa8,0x3aaa7a,0xe0a02a,0x7a5aaa,0xe85a7a,0x2aa8c8];
  /* 바닥: 복도 카펫 + 안내 화살표 */
  B(19,.03,1.8,0x2a3f6a,0,.03,2.6,{ns:true});for(let i=0;i<9;i++)B(.5,.035,.18,0xffd23f,-8+i*2,.05,2.6,{ns:true});
  /* 부스 6개: 앞 카운터 · 뒤 패널 · 모니터 · 안내 책자 · 이름표 · 천장 간판 */
  for(let i=0;i<6;i++){const x=-7.5+i*3,c=cols[i];
    B(2.6,.9,1.2,c,x,.45,-3.4);B(2.6,.08,1.4,0xf4f4f0,x,.95,-3.4,{ns:true});
    B(2.8,2.2,.15,c,x,2.8,-4.4);B(2.4,1.0,.08,0x15151c,x,2.5,-4.3,{ns:true});glow(2.2,.82,.04,[0x7bdcff,0xa8ffd0,0xffe8a0,0xd8c8ff,0xffc8d8,0xa8f0ff][i],x,2.5,-4.24,root);   // 뒤 모니터(회사 소개 영상)
    signT(root,names[i],x,3.95,-4.3,2.6,hex(c),'#fff',0);signT(root,subs[i],x,3.45,-4.28,2.2,'#ffffff',hex(c),0);
    B(.12,1.8,.12,0x888,x-1.3,1,-3.4,{ns:true});B(.12,1.8,.12,0x888,x+1.3,1,-3.4,{ns:true});
    for(let k=0;k<3;k++)B(.34,.03,.44,[0xffffff,0xffe8a0,0xd8f0ff][k],x-.7+k*.22,1.0+k*.03,-3.3,{ns:true});   // 안내 책자 더미
    B(.3,.2,.3,0xffd23f,x+.8,1.1,-3.3,{ns:true});B(.5,.12,.04,0xffffff,x,.78,-2.78,{ns:true});}   // 사탕 그릇 · 카운터 앞 이름 팻말
  signT(root,'직업 박람회',0,5,-5.8,7,'#15305a','#ffd23f',0);for(let i=0;i<12;i++)glow(.3,.3,.04,[0xff4a6a,0xffd23f,0x4aa8ff][i%3],-6+i,4.6,-5.7,root);
  /* 천장 트러스 + 스포트라이트, 천장에서 내려온 현수막 */
  B(19,.12,.12,0x4a4a52,0,5.1,-1.2,{ns:true});B(19,.12,.12,0x4a4a52,0,5.1,3.4,{ns:true});for(const x of[-9.4,9.4])B(.12,.12,4.7,0x4a4a52,x,5.1,1.1,{ns:true});
  for(let i=0;i<7;i++)glow(.26,.22,.26,0xfff4d8,-9+i*3,4.95,-1.2,root);
  /* 세워 둔 X배너 */
  for(const [x,t,c] of[[-6,'면접 꿀팁',0x3aaa7a],[-3,'채용 일정표',0x2a5fa8],[3,'이력서 첨삭',0xe0a02a],[6,'현직자 멘토링',0x7a5aaa]]){B(.9,1.7,.06,0x2a2a32,x,.85,-.5,{ns:true});signT(root,t,x,1.35,-.46,.8,hex(c),'#fff',0)}
  /* 왼쪽 앞: 줄 서는 지원자 + 기둥줄 */
  for(const z of[-1.9,1]){B(.08,.9,.08,0x888,-8.3,.45,z,{ns:true});B(.08,.9,.08,0x888,-6.7,.45,z,{ns:true})}
  B(.04,.04,2.9,0xcc2a2a,-8.3,.85,-.45,{ns:true});B(.04,.04,2.9,0xcc2a2a,-6.7,.85,-.45,{ns:true});
  /* 오른쪽: 접수대 · 증명사진 부스 */
  B(1.2,1,3,0x2a3a5a,9.3,.5,-3.2);B(1.3,.08,3.1,0xf4f4f0,9.3,1.03,-3.2,{ns:true});signT(root,'접수·안내',9.3,2.3,-3.2,2,'#2a3a5a','#ffd23f',Math.PI/2);
  for(let k=0;k<4;k++)B(.4,.03,.3,0xffffff,9.2,1.06,-4.2+k*.6,{ns:true});   // 접수 명단
  B(.15,2.5,2.4,0xf4f4f6,9.9,1.25,.2);B(.06,2.4,2.2,0x6aa8e8,9.8,1.25,.2,{ns:true});B(.5,.6,.5,0x222,8.9,1.5,.2,{ns:true});glow(.3,.3,.04,0xffffff,8.7,2.2,.2,root);   // 사진 배경지 · 카메라 · 조명
  signT(root,'무료 증명사진',9.5,2.9,.2,1.8,'#6aa8e8','#fff',Math.PI/2);
  /* 왼쪽 벽: 채용 동향 보드 + 모의 면접 코너 */
  B(.1,2.2,4,0xf4f4f6,-9.9,1.6,.4);for(let k=0;k<3;k++){B(.06,.9,1.1,[0xe8f0ff,0xfff0d8,0xe8ffe8][k],-9.8,1.8,-1+k*1.35,{ns:true});for(let j=0;j<3;j++)B(.05,.1,.8,[0x2a5fa8,0x3aaa7a,0xe0a02a][(j+k)%3],-9.77,1.5+j*.28,-1+k*1.35,{ns:true})}
  signT(root,'올해 채용 동향',-9.8,3.1,.4,2.6,'#15305a','#fff',-Math.PI/2);
  B(1.8,.08,1,0xf4f4f0,-9,.92,-4.7,{ns:true});B(.1,.9,.1,0x888,-9.7,.45,-4.7,{ns:true});B(.1,.9,.1,0x888,-8.3,.45,-4.7,{ns:true});signT(root,'모의 면접',-9,1.8,-5.4,1.8,'#7a5aaa','#fff',0);
  const l=new THREE.PointLight(0xffffff,.8,40);l.position.set(0,5,1);root.add(l);
  o.path=[[-8,2.4],[8,2.4],[8,.2],[-8,.2]];
  const S2=(c)=>({top:c,jacket:0x222a3a,bottom:0x222a3a,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222});
  const SF=(c)=>({top:c,jacket:0x2a3a5a,bottom:0x2a3a5a,tie:null,skirt:true,ribbon:null,shoe:0x222});
  const STF=(c)=>({top:0xffffff,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222});
  addNpc(o,0,0,0,{path:[[-8,3],[8,3],[8,1],[-8,1]],sp:1.1,d:4,age:24,outfit:S2(0xf4f4f4)});addNpc(o,0,0,0,{path:[[8,3.8],[-8,3.8]],sp:1.3,d:3,age:25,male:false,outfit:S2(0xf4f4f4)});
  /* 부스마다 현직자: 회사 색 조끼 */
  const rec=[];for(let i=0;i<6;i++){const x=-7.5+i*3;rec.push(addNpc(o,x,-2.5,0,{pose:i%2?'wave':'idle',age:30+i*2,male:i%2===0,outfit:STF(cols[i])}))}
  /* 지원자: 부스 앞에서 이력서를 내밀며 대화 */
  addNpc(o,-1.5,-1.6,Math.PI,{pose:'idle',age:23,male:false,outfit:S2(0xf4f4f4)});addNpc(o,4.5,-1.5,Math.PI,{pose:'wave',age:22,male:true,outfit:S2(0xf4f4f4)});
  addNpc(o,1.5,-1.6,Math.PI,{pose:'idle',age:24,male:true,outfit:SF(0xffffff)});addNpc(o,-4.5,-1.6,Math.PI,{pose:'idle',age:22,male:false,outfit:SF(0xf4f4f4)});
  /* 대기업 줄: 3명이 차례를 기다린다 */
  [[-7.5,-1.4],[-7.5,-.45],[-7.5,.5]].forEach(([x,z],i)=>addNpc(o,x,z,Math.PI,{pose:'idle',age:22+i,male:i!==1,outfit:S2(0xf4f4f4)}));
  /* 접수대 직원 + 사진 부스 줄 + 모의 면접 */
  addNpc(o,8.2,-3.8,-Math.PI/2,{pose:'idle',age:27,male:false,outfit:STF(0x2a3a5a)});addNpc(o,8.2,-2.6,-Math.PI/2,{pose:'wave',age:29,male:true,outfit:STF(0x2a3a5a)});
  addNpc(o,8.4,.2,Math.PI/2,{pose:'idle',age:23,male:false,outfit:SF(0xffffff)});
  addNpc(o,-9,-3.7,0,{pose:'idle',age:38,male:true,outfit:{top:0xffffff,bottom:0x222a3a,jacket:0x4a3a6a,tie:0x7a5aaa,skirt:false,ribbon:null,shoe:0x222}});addNpc(o,-9,-5.3,Math.PI,{pose:'idle',age:22,male:false,outfit:SF(0xffffff)});
  /* 말풍선: 하는 말은 짧게 */
  balloon('이력서 주세요!',root,-7.5,2.15,-2.5,{who:o});balloon('저, 질문이…',root,-1.5,2.15,-1.6,{who:o});balloon('연봉이 얼마예요?',root,1.5,2.15,-1.6,{who:o});balloon('공고 보고 왔어요',root,-4.5,2.15,-1.6,{who:o});
  balloon('(떨린다…)',root,-7.5,2.15,.5,{who:o});balloon('다음 분 오세요',root,8.2,2.15,-2.6,{who:o});balloon('지원 동기는요?',root,-9,2.15,-3.7,{who:o});
})();
/* ---- 🧩 MBTI 열풍: 카페 테이블에서 서로의 유형을 맞혀 본다 ---- */
(function(){
  const {root,B,o}=homeScene('mbti',12,9,4,0xd8b888,0xfff0f4,0xc8a078,'wood',null,{sit:{x:-1,y:0,z:1.75,yaw:Math.PI},stand:{x:-4.2,y:0,z:.5,yaw:1.7}},{pos:[7.8,5.8,6.4],look:[0,1.2,-.3]},{hemi:.85,sun:.45},0xf4e4e0);
  B(4,.14,2,0xf4f0e8,0,1.0,-.2);B(.2,.95,.2,0x6a5a4a,0,.5,-.2,{ns:true});
  const types=['ENFP','INTJ','ISFJ','ESTP','INFP','ENTJ','ISTP','ESFJ'];   // 벽 간판 대신 탁자 위 유형 카드와 사람들의 말풍선으로 보여 준다
  for(let i=0;i<4;i++){const c=['#e8a838','#7a5aaa','#3aaa7a','#4aa8e8'][i];TXTP(.5,.34,100,68,(cx2,w,h)=>{cx2.fillStyle=c;cx2.fillRect(0,0,w,h);cx2.fillStyle='#fff';cx2.font="bold 22px sans-serif";cx2.textAlign='center';cx2.fillText(types[i],w/2,44)},root,-1.2+i*.8,1.09,-.2).rotation.x=-Math.PI/2}
  for(const x of[-2.7,-1,.7,2.4]){B(.9,.12,.9,0x6a4a2a,x,.5,1.7);B(.9,.9,.12,0x6a4a2a,x,1,2.1)}
  const l=new THREE.PointLight(0xffe8e0,.9,24);l.position.set(0,3.4,0);root.add(l);
  addNpc(o,-2.6,-.9,0,{pose:'wave',age:21,male:false});o.snapSit=1;   // 주인공이 앉을 때 높이를 의자 면에 맞춘다
  addNpc(o,-.4,-2,0,{pose:'idle',age:22,male:true});addNpc(o,1.6,-2.1,0,{pose:'wave',age:21,male:false});addNpc(o,2.9,-.2,-Math.PI/2,{pose:'idle',age:23,male:true});
  balloon('너 MBTI 뭐야?',root,-2.6,2.15,-.9,{who:o});balloon('나 ENFP야!',root,-.4,2.15,-2,{who:o});balloon('헐, 나 T인데?',root,1.6,2.15,-2.1,{who:o});balloon('난 I라서…',root,2.9,2.15,-.2,{who:o});
})();
/* ---- 🤝 절친: 옥상 벤치, 나란히 앉아 과자를 나눈다 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,46,36,0x9aa8b0,0,'concrete');B(18,1,.5,0x7a8a92,0,.5,-8);B(.5,1,16,0x7a8a92,-9,.5,0);B(.5,1,16,0x7a8a92,9,.5,0);
  B(3.4,.14,1,0x8a5a2b,0,.6,-1);B(3.4,.6,.14,0x8a5a2b,0,1,-1.5);B(.14,.6,.9,0x555,-1.5,.3,-1,{ns:true});B(.14,.6,.9,0x555,1.5,.3,-1,{ns:true});
  B(.6,.3,.5,0xe85a3a,0,.9,.5,{ns:true});for(let i=0;i<3;i++)B(.22,.3,.22,[0xffd23f,0x4aa8ff,0xff8fb8][i],-.6+i*.5,.78,.3,{ns:true});
  for(let i=0;i<6;i++){const x=-12+i*5;B(1.4,2.6,1.4,0xb0b8c0,x,1.3,-18);for(let k=0;k<4;k++)B(.3,.3,.04,0xffe08a,x-.3+(k%2)*.6,1+Math.floor(k/2)*.8,-17.28,{ns:true})}
  for(const [x,z] of[[-14,-2],[14,-2]])B(1,2.4,1,0x555a66,x,1.2,z);
  const sun=new THREE.Mesh(sphOf(3),new THREE.MeshBasicMaterial({color:0xffc070}));sun.position.set(10,5,-28);root.add(sun);
  const o=regScene('bff_hang',{root,cx,big:true,spots:{sit:{x:-.7,y:0,z:-.6,yaw:0,h:.5},stand:{x:-.7,y:0,z:1.8,yaw:0}},cam:{pos:[4.6,3.6,6.4],look:[0,1.1,-.5]},env:{hemi:.85,sun:.7},bg:0xf6c89a});
  addNpc(o,.7,-.6,0,{pose:'sit',age:20,male:undefined,outfit:CASUAL(0xff8a4a,0x3a3f52)});
  addNpc(o,-6,2,.5,{pose:'wave',age:21,male:true});
})();
