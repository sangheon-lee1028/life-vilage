/* ===== 집 5종 · 병원 3종 · 교회/성당 강화 =====
 * 집: 고시원 · 쉐어하우스 · 원룸 · 전셋집 · 신혼집 (본가 3단계와 별개로, 독립·결혼하면 이 공간들로)
 * 병원: 입원 병실 · 상담실 · 약국 */
function homeScene(key,W,D,H,fl,wl,tr,fk,wk,spots,cam,env,bg){
  const {root,cx}=newRoot(),B=Bx(root);roomShell(root,W,D,H,fl,wl,tr,fk||'wood',wk);
  const o=regScene(key,{root,cx,spots,cam,env:env||{hemi:.75,sun:.45},bg:bg||0xe8e0d0});return {root,cx,B,o}}
const bedAt=(B,x,z,w,l,frame,sheet,pillow)=>{const pl=pillow||0xf4f0e8;B(w,.3,l,frame,x,.25,z);for(const a of[-1,1])for(const b of[-1,1])B(.14,.12,.14,0x2a1c12,x+a*(w/2-.1),.06,z+b*(l/2-.1),{ns:true});   // 틀과 다리
  B(w-.16,.3,l-.16,0xf6f2ea,x,.55,z);B(w-.1,.12,l*.62,sheet,x,.73,z+l*.17);B(w-.08,.06,.3,pl,x,.8,z-l*.14,{ns:true});   // 매트리스 · 이불 · 접은 깃
  B(w*.45,.18,.7,pl,x,.79,z-l/2+.62,{ns:true});B(w+.06,.86,.14,frame,x,.7,z-l/2+.02);B(w+.14,.1,.2,frame,x,1.16,z-l/2+.02,{ns:true});B(w+.06,.42,.12,frame,x,.45,z+l/2-.02)};
const winAt=(B,x,y,z,w,h,c)=>{B(w,h,.2,0xffffff,x,y,z);B(w-.4,h-.4,.1,c||0x9fd3f2,x,y,z+.06,{ns:true})};
/* ---- 고시원: 좁고 어두운 한 칸 방 ---- */
(function(){
  const {root,B,o}=homeScene('home_goshiwon',6,8,3.8,0x6a5a46,0xa8a08a,0x5a5040,'concrete',null,{sit:{x:-.9,y:0,z:-1.5,yaw:Math.PI},bed:{x:1.6,y:.96,z:-.1},stand:{x:0,y:0,z:2,yaw:.5}},{pos:[6.2,5,7],look:[0,1.3,-.6]},{hemi:.45,sun:.2},0x3a342a);
  bedAt(B,1.7,-1.7,1.6,4.2,0x7a6a52,0x8aa0b8);B(1.4,.1,1.3,0xe8e0c8,-1.7,1.0,-3.2);for(const [dx,dz] of[[-.6,-.5],[.6,-.5],[-.6,.5],[.6,.5]])B(.1,.9,.1,0x5a4a38,-1.7+dx,.5,-3.2+dz,{ns:true});
  B(.7,.5,.5,0x20222a,-1.7,1.35,-3.4,{ns:true});glow(.6,.35,.04,0x7bdcff,-1.7,1.35,-3.14,root);
  chair(root,-1.7,-1.9,0x555a66,0x555a66);
  B(.14,.06,.5,0x2a2a2a,-3,1.2,-3.5,{ns:true});B(1.3,1.6,.1,0x7a6a52,-2.4,2,-3.96);   // 좁은 선반
  B(.1,2,.8,0x8a7a62,3,1,2.2);B(.04,.5,.3,0xe8e0c8,3,2.2,2.2,{ns:true});   // 방 번호 문
  canvasPlane(.9,.4,90,40,(c,w,h)=>{c.fillStyle='#e8e0c8';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('305호',w/2,30)},root,2.95,2.3,2.2,-Math.PI/2);
  B(.5,.6,.4,0x8a8a8a,-2.5,.3,2.4);B(.4,.1,.4,0xb04a3a,-2.5,.65,2.4,{ns:true});   // 라면 냄비 · 미니 가스버너 느낌
  B(.04,.06,5,0x444,-2.8,3,0,{ns:true});for(const [z,c] of[[-2,0xdd6a6a],[0,0x6aa0dd]])B(.06,.7,.5,c,-2.8,2.6,z,{ns:true});
  const l=new THREE.PointLight(0xffcf7a,.6,12);l.position.set(0,2.8,-.6);root.add(l);
})();
/* ---- 쉐어하우스: 공용 거실 + 문 세 개 ---- */
(function(){
  const {root,B,o}=homeScene('home_share',15,11,4.8,0xc8a878,0xf4ead2,0xb89a68,'wood',null,{sit:{x:-4.8,y:0,z:-3.3,yaw:Math.PI},bed:{x:-5.6,y:.96,z:1.1},stand:{x:1,y:0,z:2.5,yaw:.5}},{pos:[12,8,10],look:[0,1.4,-.4]},{hemi:.8,sun:.5});
  // 내 방 구획 (왼쪽): 낮은 칸막이 + 침대 + 책상
  B(.15,2.6,5,0xe8e0c8,-2.5,1.3,.5);B(.15,2.6,5,0xe8e0c8,-2.5,1.3,-5.2,{ns:true}).visible=false;
  bedAt(B,-5.6,-.2,2.2,4.4,0x8a6a3a,0x6aa0c8);B(3,.12,1.4,0xb89a68,-5,1.1,-4.6);for(const [dx,dz] of[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]])B(.12,1.05,.12,0x6a4a2a,-5+dx,.55,-4.6+dz,{ns:true});B(.9,.7,.06,0x20222a,-5,1.6,-5.1,{ns:true});glow(.8,.55,.03,0x7bdcff,-5,1.6,-5.06,root);chair(root,-4.8,-3.3+0,0x4a5a7a,0x4a5a7a);
  // 공용 거실: 소파 · TV · 러그
  B(4.4,.12,3.2,0xd8905a,3.4,.07,.4,{ns:true});sofaPair(B,3.6,.7,1.2,0x7a8aa8,3.4,.35,2.4,.9,.3,.9,2.9);B(2,.8,.3,0x4a5a7a,5.4,.4,.6,{ns:true});
  B(2.6,.8,.5,0x6a4a2a,3.4,.4,-4.8);B(2.2,1.2,.1,0x15151c,3.4,1.8,-4.9,{ns:true});glow(2,1,.04,0x3a7aff,3.4,1.8,-4.84,root);
  // 공용 주방 식탁 + 청소 당번표
  B(2.4,.12,1.6,0xe8d8b0,6,1.0,-1.8);for(let i=0;i<4;i++)chair(root,5.2+(i%2)*1.6,-1.8+(i<2?-1.2:1.2)+ (i<2?0:0),0x8a5a2b,0x8a5a2b);
  canvasPlane(2.2,1.5,220,150,(c,w,h)=>{c.fillStyle='#fff8d8';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('청소 당번표',40,34);c.font="18px 'Malgun Gothic',sans-serif";['월 민수','화 지연','수 나','목 현우','금 다같이'].forEach((t,i)=>c.fillText(t,24,64+i*20))},root,6.8,3,-5.2);
  for(const z of[-3.4,-1.4,.6])B(.12,3.2,1.5,[0xcfa070,0xa8c0d8,0xd8a8c0][Math.abs(Math.floor(z))%3],-7.4,1.6,z+.3);
  for(const [x,z,c] of[[-1.4,4.6,0x3f9a4a],[7,4,0x3f9a4a]]){B(.8,.7,.8,0xb06a3a,x,.35,z);B(1,1.3,1,c,x,1.3,z)}
  const l=new THREE.PointLight(0xfff0d0,.7,28);l.position.set(0,4.2,0);root.add(l);
  addNpc(o,3.4,2.6,Math.PI,{pose:'sit',y:.35,age:24,male:false});addNpc(o,6.8,-3.0,Math.PI,{pose:'game',age:23});
})();
/* ---- 원룸: 침대 · 주방 일체 · 빨래 건조대 ---- */
(function(){
  const {root,B,o}=homeScene('home_oneroom',10,8.5,4.4,0xe8e0d0,0xfafaf6,0xd8d0be,'wood',null,{sit:{x:-3,y:0,z:-2.9,yaw:Math.PI},bed:{x:3.2,y:.96,z:-.2},stand:{x:0,y:0,z:2,yaw:.5}},{pos:[9,6.6,7.8],look:[-.2,1.3,-.8]},{hemi:.85,sun:.5});
  winAt(B,.2,3.0,-4.25,3,2.2);B(.9,2.6,.2,0xb8d0e8,-1.4,3,-4.1,{ns:true});B(.9,2.6,.2,0xb8d0e8,1.8,3,-4.1,{ns:true});
  bedAt(B,3.3,-1.7,2.4,4.6,0xb8a888,0xf2f2f6,0xffffff);B(2.4,.2,2.4,0x88a8d0,3.3,.75,-.8,{ns:true});
  B(3,.12,1.4,0xf4f0e8,-3,1.1,-3.5);for(const [dx,dz] of[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]])B(.12,1.05,.12,0xb8a888,-3+dx,.55,-3.5+dz,{ns:true});B(1,.7,.06,0x20222a,-3.2,1.6,-3.95,{ns:true});glow(.9,.6,.03,0x7bdcff,-3.2,1.6,-3.9,root);chair(root,-3,-2.1,0xe0a030,0xe0a030);
  // 일체형 주방: 싱크대 · 미니 냉장고 · 인덕션
  B(3.2,1.1,.8,0xf4f4f0,-3.4,.55,3.6);B(3.3,.1,.9,0x6a6a72,-3.4,1.15,3.6);B(.7,.1,.5,0xc0c4cc,-4.2,1.25,3.6,{ns:true});B(.6,.04,.6,0x15151c,-2.8,1.2,3.6,{ns:true});B(.9,1.2,.8,0xe8eaee,-5,.6,3.6);
  // 빨래 건조대 · 현관 신발
  B(.08,1.6,.08,0x888,2.2,.8,3);B(.08,1.6,.08,0x888,3.8,.8,3);B(1.7,.06,.06,0x888,3,1.6,3,{ns:true});for(const [x,c] of[[2.5,0xdd6a6a],[3,0xf4f0e8],[3.5,0x6aa0dd]])B(.4,.8,.05,c,x,1.15,3,{ns:true});
  for(const x of[-.2,.3])B(.45,.2,.2,0x555,x,.1,4,{ns:true});
  const l=new THREE.PointLight(0xfff8f0,.6,22);l.position.set(0,3.8,0);root.add(l);
})();
/* ---- 전셋집(아파트): 거실 · 소파 · TV · 식탁 · 큰 창 ---- */
(function(){
  const {root,B,o}=homeScene('home_jeonse',17,13,5.4,0xc8b08a,0xf6f1e6,0xd8c8a8,'wood',null,{sit:{x:-6,y:0,z:-4.8,yaw:Math.PI},bed:{x:6.2,y:.96,z:-2.2},stand:{x:-.4,y:0,z:1.8,yaw:.5}},{pos:[13.5,9,11],look:[-.2,1.6,-.8]},{hemi:.85,sun:.55},0xeee8dc);
  winAt(B,-1.4,3.2,-6.4,5,3,0x9fd3f2);B(1.2,3.4,.3,0xe8d0b0,-4.3,3.2,-6.2,{ns:true});B(1.2,3.4,.3,0xe8d0b0,1.5,3.2,-6.2,{ns:true});
  for(const [x,h] of[[-2.6,1.3],[-2,2],[-1.4,1.6],[-.8,2.4],[-.2,1.2]])B(.5,h,.1,0x6a7a96,x,1.9+h/2,-6.34,{ns:true});
  B(5.6,.12,3.6,0xb8a078,-1.4,.07,.4,{ns:true});sofaPair(B,4.4,.7,1.3,0x7a8aa8,-1.4,.35,2.6,1,.3,.95,3.2);B(2.4,.14,1.2,0x8a5a2b,-1.4,.66,.4);B(2.1,.06,.95,0x6a4a2a,-1.4,.3,.4,{ns:true});for(const dx of[-1.05,1.05])for(const dz of[-.45,.45])B(.12,.6,.12,0x4a3018,-1.4+dx,.3,.4+dz,{ns:true});B(.2,.22,.2,0xf4f4f0,-.8,.84,.3,{ns:true});B(.6,.07,.42,0xcc4a4a,-1.9,.77,.5,{ns:true});
  B(3.4,.8,.6,0x3a2a22,-1.4,.4,-5.6);B(3,1.6,.12,0x15151c,-1.4,2.0,-5.9,{ns:true});glow(2.8,1.3,.04,0x2a4a8a,-1.4,2.0,-5.84,root);
  // 식탁 + 주방 아일랜드
  B(2.8,.12,1.6,0xe8d8b0,6,1.0,2);for(let i=0;i<4;i++)chair(root,5.1+(i%2)*1.8,2+(i<2?-1.3:1.3),0x8a5a2b,0x8a5a2b);
  B(4.2,1.1,1.2,0xf4f4f0,6.4,.55,-3.6);B(4.4,.1,1.3,0x6a6a72,6.4,1.15,-3.6);
  // 안방(오른쪽 위): 침대
  bedAt(B,6.4,-4,3,4.4,0x6a3d1e,0xffffff);
  // 서재 코너: 책상 + 책장
  B(3.2,.12,1.5,0x8a5a2b,-6,1.1,-5.6);for(const [dx,dz] of[[-1.4,-.55],[1.4,-.55],[-1.4,.55],[1.4,.55]])B(.14,1.05,.14,0x6f4720,-6+dx,.55,-5.6+dz,{ns:true});B(1,.7,.06,0x20222a,-6,1.6,-6.15,{ns:true});glow(.9,.6,.03,0x7bdcff,-6,1.6,-6.1,root);chair(root,-6,-4.3,0x23232b,0x23232b);
  B(1,4,3.4,0x6a3d1e,-8,2,-1.2);for(let r=0;r<4;r++){const y=.3+r*.92;B(.08,.07,3.2,0x8a5a2b,-7.46,y,-1.2,{ns:true});let z=-2.72;for(let i=0;z<.2;i++){const t=.14+((i*5+r*3)%3)*.04,h=.5+((i*7+r*2)%4)*.08;if((i+r*4)%11!==7)B(.1,h,t,[0xb84a4a,0x3a5a9a,0x3a8a6a,0xc8a84a,0x6a4a7a,0xe8e0d0][(i*3+r)%6],-7.45,y+.035+h/2,z+t/2,{ns:true});z+=t+.02}}B(.08,.07,3.2,0x8a5a2b,-7.46,3.98,-1.2,{ns:true});
  for(const [x,z,c] of[[-7.6,4.4,0x3f9a4a],[3,4.6,0x3f9a4a]]){B(1,.8,1,0xb06a3a,x,.4,z);B(1.4,1.8,1.4,c,x,1.7,z)}
  const l=new THREE.PointLight(0xfff0d8,.9,36);l.position.set(0,4.8,1);root.add(l);
})();
/* ---- 신혼집: 더블 침대 · 웨딩 사진 · 작은 소파 ---- */
(function(){
  const {root,B,o}=homeScene('home_newly',14,11,4.8,0xd8b88a,0xfff0f0,0xe8c8c8,'wood',null,{sit:{x:-4.2,y:0,z:-3.6,yaw:Math.PI},bed:{x:4.4,y:.96,z:-1.8},stand:{x:0,y:0,z:2,yaw:.5}},{pos:[11.5,8,9.5],look:[-.2,1.5,-.8]},{hemi:.85,sun:.55},0xf4e8e0);
  winAt(B,-1.6,3.2,-5.45,3.2,2.4,0xbfe4ff);B(.9,2.8,.2,0xf4b8c8,-3.6,3,-5.3,{ns:true});B(.9,2.8,.2,0xf4b8c8,.4,3,-5.3,{ns:true});
  bedAt(B,4.4,-3.2,3.2,4.6,0xb88a5a,0xfff6f6,0xffffff);B(3,.18,2.6,0xf48aa8,4.4,.8,-2.4,{ns:true});B(.7,.7,.7,0xb88a5a,2.3,.35,-5.0);B(.7,.7,.7,0xb88a5a,6.5,.35,-5.0);glow(.3,.3,.3,0xfff2b0,2.3,.95,-5.0,root);glow(.3,.3,.3,0xfff2b0,6.5,.95,-5.0,root);
  canvasPlane(2.2,1.6,220,160,(c,w,h)=>{c.fillStyle='#fff6f0';c.fillRect(0,0,w,h);c.fillStyle='#e8a8b8';c.font='70px serif';c.textAlign='center';c.fillText('♥',w/2,100);c.fillStyle='#8a6a5a';c.font="22px 'Malgun Gothic',sans-serif";c.fillText('우리의 첫날',w/2,140)},root,4.4,3.2,-D11()+.1);
  function D11(){return 5.5}
  B(3,.12,1.4,0xf4e8d8,-4.2,1.1,-4.6);for(const [dx,dz] of[[-1.3,-.5],[1.3,-.5],[-1.3,.5],[1.3,.5]])B(.12,1.05,.12,0xb88a5a,-4.2+dx,.55,-4.6+dz,{ns:true});B(.9,.7,.06,0x20222a,-4.2,1.6,-5.1,{ns:true});glow(.8,.55,.03,0x7bdcff,-4.2,1.6,-5.06,root);chair(root,-4.2,-3.4,0xe08aa8,0xe08aa8);
  sofaPair(B,3.2,.7,1.2,0xd8a8b8,-1.4,.35,2.6,.9,.3,.9,3.1);B(2.2,.5,1,0xe8d8b0,-1.4,.3,.6);B(2.4,.1,1.6,0xf4c8c8,-1.4,.07,.9,{ns:true});
  B(2.2,.12,1.4,0xe8d8b0,4.6,1.0,3);for(let i=0;i<2;i++)chair(root,4+i*1.2,3+1.1,0x8a5a2b,0x8a5a2b);
  B(.6,.4,.4,0xffffff,4.6,1.3,3,{ns:true});B(.5,.6,.5,0xf48aa8,4.6,1.65,3,{ns:true});   // 꽃병
  const l=new THREE.PointLight(0xffe8d8,.8,28);l.position.set(0,4,0);root.add(l);
})();
/* ================= 병원 3곳 추가 ================= */
(function(){   // 입원 병실: 침대, 링거, 모니터
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
  roomShell(root,W,D,H,0xe0e8e8,0xf2f6f6,0xb8c8c8,'tile');
  winAt(B,3,3.2,-D/2,2.6,2.2,0xbfe4ff);
  B(2.2,.7,4.6,0xcfd8e0,-2.6,.4,-1.8);B(2,.3,4.4,0xffffff,-2.6,.88,-1.8);B(2.2,.3,1.2,0x9ac8d8,-2.6,1.05,-.9);B(1.2,.2,.9,0xf6f6f6,-2.6,1.1,-3.6,{ns:true});B(2.2,1.4,.2,0xcfd8e0,-2.6,1,-4.2);
  B(.08,3,.08,0x888,-.8,1.5,-3.6);B(1.4,.06,.06,0x888,-1.3,3,-3.6,{ns:true});B(.4,.7,.2,0xbfe8ff,-1.7,2.5,-3.6,{ns:true});B(.03,1.6,.03,0xcfe8f4,-1.7,1.6,-3.5,{ns:true});
  B(1.3,.9,.7,0x20222a,-.4,1.6,-4.2);const mon=glow(1,.6,.04,0x4ad08a,-.4,1.6,-3.82,root);
  B(.9,1.6,.9,0xc8d4d8,2.4,.8,-3.8);B(.5,.5,.5,0xffffff,2.4,1.85,-3.8,{ns:true});B(.35,.5,.35,0xf48aa8,2.4,2.3,-3.8,{ns:true});   // 보호자 의자 옆 꽃
  chair(root,1,.4,0x7aa8b8,0x7aa8b8);
  const o=regScene('hospital_ward',{root,cx,spots:{sit:{x:1,y:0,z:.45,yaw:Math.PI},bed:{x:-2.6,y:1.0,z:.4},stand:{x:1,y:0,z:2.4,yaw:.5}},cam:{pos:[8.6,6.2,7.8],look:[-1,1.2,-1.4]},env:{hemi:.8,sun:.4},bg:0xe8f0f0});
  const l=new THREE.PointLight(0xf4fcff,.6,22);l.position.set(0,3.8,0);root.add(l);
  o.tick=(T)=>{setC(mon,Math.sin(T*5)>.6?0xffffff:0x4ad08a)};
})();
(function(){   // 상담실: 소파·화분·휴지·따뜻한 조명
  const {root,cx}=newRoot(),B=Bx(root),W=10,D=8,H=4.2;
  roomShell(root,W,D,H,0xcaa97a,0xf2e4cc,0xb08a5a,'wood');
  winAt(B,-2,3,-D/2,2.8,2.2,0xe8f0d8);B(1,2.6,.2,0xe8c8a0,-3.8,3,-3.9,{ns:true});B(1,2.6,.2,0xe8c8a0,-.2,3,-3.9,{ns:true});
  B(3.4,.8,1.3,0x8aa88a,2,.4,-2.4);B(3.4,1,.3,0x8aa88a,2,.95,-3);B(1.6,.7,1.2,0xc8a878,-2,.35,.6);B(1.4,.55,1.2,0xd8c8a8,-.2,.45,.6,{ns:true});
  B(1.2,.1,.8,0x9a7a52,.5,.5,-1.2);B(.3,.2,.3,0xffffff,.5,.65,-1.2,{ns:true});B(.4,.3,.3,0xe8dcc4,.8,.7,-1.2,{ns:true});   // 휴지곽·차
  for(const [x,z,c] of[[-4,2,0x3f9a4a],[4,2.6,0x3f9a4a],[4,-3.2,0x4aaa5a]]){B(.8,.7,.8,0xb06a3a,x,.35,z);B(1.1,1.6,1.1,c,x,1.5,z)}
  B(2,2.8,.5,0x6a4a2a,-4.2,1.4,.6);for(let r=0;r<4;r++)for(let i=0;i<8;i++)B(.1,.55,.3,[0xcc4a4a,0x4a7acc,0xe0b04a,0x6aaa7a][(r+i)%4],-3.92,.5+r*.62,-.1+i*.3,{ns:true}).rotation.y=0;
  const o=regScene('counsel_room',{root,cx,spots:{sit:{x:-2,y:0,z:.6,yaw:Math.PI,h:.7},stand:{x:0,y:0,z:2,yaw:.5}},cam:{pos:[7.6,5.2,6.4],look:[0,1.2,-1]},env:{hemi:.7,sun:.35},bg:0xe8dcc4});
  const l=new THREE.PointLight(0xffd8a0,.8,16);l.position.set(0,3.4,0);root.add(l);
  addNpc(o,2,-2.2,0,{job:'정신과 의사',pose:'sit',age:44,male:false,y:.3,outfit:{top:0xf4f0e8,jacket:0x8a7a9a,bottom:0x4a4a56,skirt:false,tie:null,ribbon:null,shoe:0x222}});
})();
(function(){   // 약국: 약 진열장, 계산대, 녹색 십자
  const {root,cx}=newRoot(),B=Bx(root),W=12,D=8.5,H=4.4;
  roomShell(root,W,D,H,0xe8f0e8,0xf8fcf6,0x3a9a5a,'tile');
  for(let i=0;i<4;i++){B(2.6,3.4,.7,0xf4f8f4,-4.2+i*2.8,1.7,-D/2+.6);for(let r=0;r<5;r++)for(let c=0;c<6;c++)B(.32,.4,.4,[0xffffff,0x3a9a5a,0xe0b04a,0x4a7acc,0xcc4a4a][(r+c+i)%5],-5.3+i*2.8+c*.42,.45+r*.65,-D/2+.95,{ns:true})}
  B(5,1.2,1.2,0xf4f8f4,0,.6,-1.4);B(5.2,.1,1.3,0xc8e0d0,0,1.25,-1.4);B(.9,.7,.7,0x20222a,1.6,1.7,-1.4);glow(.7,.45,.04,0x7aff9a,1.6,1.75,-1.04,root);
  B(.3,1.2,.1,0x3a9a5a,-4.6,3.4,D/2-.1,{ns:true});B(1.2,.3,.1,0x3a9a5a,-4.6,3.4,D/2-.1,{ns:true});
  for(let r=0;r<2;r++)for(let c=0;c<3;c++)B(1.6,2,.6,0xe8f0e8,-3+c*3,1,2.4+r*.0).visible=false;
  B(1.6,1.8,.6,0xe8f0e8,4.6,.9,2.8);for(let r=0;r<4;r++)B(1.4,.3,.5,[0xe0b04a,0x4a7acc,0xcc4a4a,0x3a9a5a][r],4.6,.4+r*.45,2.9,{ns:true});
  B(1.4,.8,1,0xc8e0d0,-4,.4,2.8);B(.5,.7,.5,0xffffff,-4,1.15,2.8,{ns:true});
  const o=regScene('pharmacy',{root,cx,spots:{stand:{x:-1,y:0,z:-2.8,yaw:0},sit:null},cam:{pos:[9.4,6.4,7.8],look:[0,1.3,-1.4]},env:{hemi:.85,sun:.5},bg:0xeef6ee});
  const l=new THREE.PointLight(0xf4fff4,.6,24);l.position.set(0,4,0);root.add(l);
  addNpc(o,2.4,-.4,Math.PI,{pose:'idle',age:42,male:false});addNpc(o,-3,1.4,.4,{pose:'idle',age:30});
})();
/* ================= 교회·성당·산사 강화 (aug 는 05-0180-places-extra 에 있음) ================= */
aug('church',(root,B,o,tick)=>{   // 개신교: 찬양팀 무대 · 대형 스크린 · 헌금함
  B(7,.7,2.4,0x4a3a2a,3.8,.35,-4.6);B(1.5,1,1,0x1a1a22,5.4,.9,-4.6);glow(1.3,.5,.1,0x7bdcff,5.4,1.2,-4.1,root);   // 드럼/키보드 느낌
  for(const [x,c] of[[2.4,0x333],[3.8,0x444]]){B(.08,1.8,.08,0x222,x,1.6,-3.7,{ns:true});B(.14,.3,.14,c,x,2.5,-3.7,{ns:true})}
  B(3.8,2,.14,0x15151c,-5.4,3.6,-6.8,{ns:true});const sc=glow(3.6,1.8,.05,0x2a4a8a,-5.4,3.6,-6.72,root);
  B(.7,.9,.5,0xd8c8a0,-3,.45,5.4);B(.4,.08,.3,0x8a6a4a,-3,.95,5.4,{ns:true});
  tick(T=>{setC(sc,Math.floor(T*.4)%2?0x2a4a8a:0x6a3a8a)});
});
aug('cathedral',(root,B,o,tick)=>{   // 성당: 오르간 파이프 · 고해소 · 촛불 선반 · 성수대
  for(let i=0;i<9;i++)B(.4,2.6+Math.sin(i*.7)*1.4,.4,0xd8c890,-3.6+i*.9,5.6+Math.sin(i*.7)*.7,-6.9);
  for(const x of[-6.9,6.9])B(1.4,3.2,1.8,0x4a2a1a,x,1.6,2);B(.06,2.8,.2,0xcaa75a,-6.15,1.9,2,{ns:true});B(.06,2.8,.2,0xcaa75a,6.15,1.9,2,{ns:true});
  const cds=[];for(let i=0;i<14;i++)cds.push(glow(.1,.28,.1,0xffd23f,5.6+(i%7)*.28,.9+Math.floor(i/7)*.5,-5,root));B(2.2,1.6,.6,0x4a2a1a,6.4,.8,-5);
  meshIn(root,cylOf(.3,.4,.9,10),0xd8d0c4,-5.8,.5,-4.6);B(.7,.1,.7,0xbfe4ff,-5.8,1,-4.6,{ns:true});
  B(.6,2.8,.4,0xf2f2f2,-7.6,1.6,-3);meshIn(root,sphOf(.35),0xf2dcc8,-7.6,3.3,-3);
  tick(T=>cds.forEach((c,i)=>setC(c,Math.sin(T*6+i*1.7)>.7?0xffb040:0xffd23f)));
});
aug('temple',(root,B,o,tick)=>{   // 산사: 범종각 · 향 연기 · 흔들리는 연등
  B(3.4,.4,3.4,0x6a4a2a,-10,.2,2);for(const [dx,dz] of[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])B(.3,3.6,.3,0xc0392b,-10+dx,1.9,2+dz);B(4,.5,4,0x3a3a3f,-10,4,2);meshIn(root,coneOf(2.6,1.2,4),0x3a3a3f,-10,4.8,2).rotation.y=Math.PI/4;
  meshIn(root,cylOf(.9,1.1,1.6,12),0x8a6a3a,-10,2.6,2);
  const smoke=[];for(let i=0;i<10;i++)smoke.push(box(.14,.14,.14,0xe8e8f0,4,1,6,root,{ns:true}));
  tick(T=>{smoke.forEach((s,i)=>{const k=((T*.5+i*.1)%1);s.position.set(4+Math.sin(T+i)*.25*k,.7+k*3,6+Math.cos(T*.8+i)*.2*k);s.scale.setScalar(.6+k*1.4);s.material=s.material});});
});
