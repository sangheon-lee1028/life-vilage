/* ===== 수감자와 어울리기: 세 가지 선택이 전혀 다른 하루가 된다 =====
 * 노인과 지낸다 → 교도소 도서 코너(체스와 낡은 책) · 목소리 큰 무리 → 운동장 구석 역기 구역 · 혼자 지낸다 → 철조망 옆 외딴 벤치 */
const GRAY=0xd8d8dc;
const INM=(c,b)=>({top:c||0x9a8a5a,jacket:null,bottom:b||0x8a7a4a,tie:null,skirt:false,ribbon:null,shoe:0x3a3a3a});
/* ---- 노인과: 도서 코너, 체스, 낡은 책 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=8,H=3.8;
  roomShell(root,W,D,H,0x7a7a82,0xb0b0b6,0x4a4a52,'concrete');
  // 책장: 낡은 책들
  for(let i=0;i<3;i++){B(2.8,3.2,.6,0x6a5a4a,-3.4+i*3.4,1.6,-D/2+.5);for(let r=0;r<5;r++)for(let k=0;k<7;k++)B(.3,.5,.4,[0x6a4a3a,0x4a5a6a,0x7a6a3a,0x5a4a4a,0x3a4a3a][(r+k+i)%5],-4.5+i*3.4+k*.37,.5+r*.62,-D/2+.85,{ns:true})}
  // 창문(철창) 빛줄기
  B(.14,1.3,1.8,0x2a2a30,W/2-.07,2.4,-.6,{ns:true});for(let i=0;i<5;i++)B(.06,1.4,.05,0x555,W/2-.13,2.4,-1.3+i*.35,{ns:true});glow(.05,1.2,1.6,0xbfd8ff,W/2-.05,2.4,-.6,root);
  for(let i=0;i<4;i++)B(.04,.04,3.6,0xfff4c0,W/2-1.6-i*.5,.1,-.6+i*.0,{ns:true}).visible=false;
  const ray=B(.05,.05,.05,0xfff4c0,0,0,0,{ns:true});ray.visible=false;
  // 테이블 + 체스판 + 책더미 + 스탠드
  B(3.4,.14,1.7,0x9a7a52,0,1.0,.6);for(const [dx,dz] of[[-1.5,-.7],[1.5,-.7],[-1.5,.7],[1.5,.7]])B(.12,.95,.12,0x6a4a2a,dx,.5,.6+dz,{ns:true});
  canvasPlane(1.1,1.1,220,220,(c,w,h)=>{for(let r=0;r<8;r++)for(let k=0;k<8;k++){c.fillStyle=(r+k)%2?'#3a2a1a':'#e8d8b0';c.fillRect(k*27.5,r*27.5,27.5,27.5)}c.fillStyle='#222';for(let i=0;i<6;i++)c.fillRect(30+i*28,30,16,16);c.fillStyle='#fff';for(let i=0;i<6;i++)c.fillRect(30+i*28,170,16,16)},root,0,1.09,.6).rotation.x=-Math.PI/2;
  for(let i=0;i<4;i++)B(.7,.08,.5,[0x6a4a3a,0x4a5a6a,0x7a6a3a,0x5a4a4a][i],-1.2,1.1+i*.09,.7,{ns:true});
  B(.06,.5,.06,0x555,1.2,1.3,.2,{ns:true});glow(.3,.05,.3,0xffe8b0,1.2,1.58,.2,root);
  chair(root,0,1.85,0x6a5a4a,0x6a5a4a);
  const o=regScene('prison_old',{root,cx,spots:{sit:{x:0,y:0,z:1.95,yaw:Math.PI,h:.54},stand:{x:0,y:0,z:2.6,yaw:Math.PI}},cam:{near:[6.8,3.6,3.6],pos:[7.4,4.6,5.6],look:[0,1.2,.5]},env:{hemi:.5,sun:.15},bg:0x2a2a32});
  const l=new THREE.PointLight(0xffe8b0,.8,14);l.position.set(1.2,2.6,.3);root.add(l);
  addNpc(o,0,-.5,0,{pose:'sit',y:0,age:74,male:true,hair:GRAY,outfit:INM(0xa8987a,0x8a7a58)});   // 맞은편에서 체스를 두는 노인
  addNpc(o,-3.6,.8,.9,{pose:'sit',y:0,age:62,male:true,hair:0xb8b8c0,outfit:INM()});   // 책 읽는 다른 노인
})();
/* ---- 목소리 큰 무리: 운동장 구석, 역기, 둘러선 거친 사람들 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,44,34,0x8a8a92,0,'concrete');
  B(30,5,.6,0x9a9a92,0,2.5,-12);B(.6,5,24,0x9a9a92,-15,2.5,0);for(let i=0;i<30;i++)B(.06,.9,.06,0x555,-15+i,5.4,-12,{ns:true});B(30,.06,.06,0x555,0,5.8,-12,{ns:true});
  B(.2,3.6,.2,0x3a3a42,10,1.8,-8);B(.2,.2,3,0x3a3a42,10,3.5,-8);   // 철봉
  // 역기 구역
  B(.8,.5,2.6,0x3a3a42,-5,.5,-5);B(.12,1.4,.12,0x555,-6.2,1.2,-5);B(.12,1.4,.12,0x555,-3.8,1.2,-5);B(2.8,.12,.12,0xcfcfcf,-5,2,-5);B(.5,.9,.5,0x222,-6.4,2,-5,{ns:true});B(.5,.9,.5,0x222,-3.6,2,-5,{ns:true});
  B(2,.3,1.4,0x6a6a72,5,.15,-6);for(let i=0;i<3;i++)B(1.2-i*.2,.2,1.2-i*.2,0x333,5,.4+i*.2,-6,{ns:true});
  // 낙서·쓰레기·콘크리트 벤치
  B(2.6,.5,.7,0x8a8a92,0,.35,-9.6);B(2.6,.9,.14,0x8a8a92,0,.8,-10);
  for(const [x,z] of[[-12,-8],[12,-9],[-11,6]])B(.5,.4,.5,[0xcfcfcf,0x8a6a4a][x>0?0:1],x,.2,z,{ns:true});
  const o=regScene('prison_gang',{root,cx,big:false,spots:{stand:{x:0,y:0,z:.2,yaw:Math.PI},sit:{x:0,y:0,z:.2,yaw:Math.PI,h:.5}},cam:{pos:[9,7,10],look:[0,1.2,-2.2]},env:{hemi:.55,sun:.35},bg:0x8aa0b8});
  const T=(c)=>INM(c,0x6a6a4a);
  // 주인공을 반원으로 둘러싼 거친 무리: 덩치 큰 우두머리 + 팔짱 낀 수하들
  addNpc(o,0,-2.3,0,{pose:'idle',scale:1.18,age:42,male:true,hair:0x151517,outfit:INM(0x7a6a4a,0x6a5a3a)});   // 우두머리
  addNpc(o,-2.4,-1.4,.5,{pose:'idle',scale:1.08,age:33,male:true,outfit:T(0x8a7a4a)});addNpc(o,2.4,-1.4,-.5,{pose:'idle',scale:1.1,age:36,male:true,outfit:T(0x8a7a4a)});
  addNpc(o,-3.8,.2,1.1,{pose:'sit',y:0,age:28,male:true,outfit:T(0x9a8a5a)});addNpc(o,3.8,.2,-1.1,{pose:'sit',y:0,age:31,male:true,outfit:T(0x9a8a5a)});
  addNpc(o,-5,-5,0,{pose:'lift',age:30,male:true,outfit:INM(0xcfcfcf,0x6a6a4a)});   // 역기 드는 사람
  addNpc(o,13,3,Math.PI,{pose:'idle',age:40,male:true,outfit:POLICE_OUT});   // 멀리서 지켜보는 교도관
})();
/* ---- 혼자: 철조망 옆 외딴 벤치, 멀리서 들리는 운동장 소리 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,44,34,0x7a7a82,0,'concrete');
  B(30,5.5,.6,0x8a8a8c,0,2.7,-9);for(let i=0;i<30;i++)B(.06,.9,.06,0x555,-15+i,5.9,-9,{ns:true});B(30,.06,.06,0x555,0,6.3,-9,{ns:true});
  for(let i=0;i<34;i++)B(.04,4,.04,0x666,-14+i*.85,2,6.8,{ns:true});B(30,.06,.06,0x666,0,4,6.8,{ns:true});B(30,.06,.06,0x666,0,.1,6.8,{ns:true});   // 앞쪽 철조망 울타리
  B(2.6,.5,.8,0x8a8a92,-3,.35,-6.6);B(2.6,.9,.14,0x8a8a92,-3,.8,-7.1);   // 외딴 벤치
  // 길게 드리운 햇빛 줄무늬 (창살 그림자)
  for(let i=0;i<6;i++)B(.5,.02,16,0x6a6a72,-9+i*1.6,.05,-1,{ns:true});
  // 멀리 운동장: 사람들이 모여 놀고 있다 (작게)
  const o=regScene('prison_alone',{root,cx,spots:{sit:{x:-3,y:0,z:-6.2,yaw:0,h:.5},stand:{x:-3,y:0,z:-5,yaw:0}},cam:{pos:[3.5,6.5,2.5],look:[-3,.9,-6.5]},env:{hemi:.75,sun:.5},bg:0x8a9ab2});
  for(const [x,z] of[[8,2],[10,.5],[9,3.6],[12,3],[-12,4],[-10,2.6]])addNpc(o,x,z,Math.random()*6,{pose:'idle',age:Math.round(rand(24,50)),male:true,outfit:INM()});
  addNpc(o,13,-3,Math.PI,{pose:'idle',age:40,male:true,outfit:POLICE_OUT});
  const lamp=B(.5,.5,.5,0x555,0,0,0,{ns:true});lamp.visible=false;
  o.tick=(T)=>{};
})();
