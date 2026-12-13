/* ===== 성형외과·미용 상담실 =====
 * 파스텔 톤의 깔끔한 클리닉: 링 라이트 거울, 상담 데스크의 의사, 전후 비교 패널(얼굴 일러스트), 화분과 소파.
 * 수술 장면은 보여 주지 않고 상담과 거울 앞 모습으로만 표현한다. */
(function(){
  const {root,B,o}=homeScene('beauty_clinic',14,10,4.4,0xf0e6e0,0xfaf2ee,0xe6d0c8,'tile',null,{sit:{x:0,y:0,z:1.6,yaw:Math.PI},stand:{x:0,y:0,z:1.6,yaw:Math.PI}},{pos:[6.8,4.4,7.6],look:[0,1.4,-1]},{hemi:.95,sun:.4},0xf8eee8);
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  canvasPlane(4,.8,400,80,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d8788a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('BEAUTY CLINIC',w/2,h/2)},root,0,3.6,-4.9);
  /* 링 라이트 거울 */
  meshIn(root,cylOf(.9,.9,.12,24),0xffffff,-4.2,2.2,-4.8,false).rotation.x=Math.PI/2;
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;glow(.14,.14,.06,0xfff4e0,-4.2+Math.cos(a)*.95,2.2+Math.sin(a)*.95,-4.72,root)}
  canvasPlane(1.6,1.6,100,100,(c,w,h)=>{const g=c.createRadialGradient(w*.35,h*.3,5,w/2,h/2,w/2);g.addColorStop(0,'#fff');g.addColorStop(1,'#c8dcec');c.fillStyle=g;c.fillRect(0,0,w,h)},root,-4.2,2.2,-4.74);
  /* 전후 비교 패널: 간단한 얼굴 일러스트 두 점 */
  const face=(c,x,y,r,mood)=>{c.fillStyle='#f6d4b8';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#4a3224';c.fillRect(x-r*.5,y-r*.15,r*.28,r*.12);c.fillRect(x+r*.22,y-r*.15,r*.28,r*.12);c.strokeStyle='#a8505e';c.lineWidth=3;c.beginPath();c.arc(x,y+r*.25,r*.3,mood?0.1*Math.PI:1.1*Math.PI,mood?0.9*Math.PI:1.9*Math.PI);c.stroke()};
  canvasPlane(3.6,1.8,360,180,(c,w,h)=>{c.fillStyle='#fffaf6';c.fillRect(0,0,w,h);c.fillStyle='#8a6a60';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('Before',w*.27,28);c.fillText('After',w*.73,28);face(c,w*.27,h*.62,48,false);face(c,w*.73,h*.62,48,true);c.strokeStyle='#e8c8bc';c.lineWidth=3;c.beginPath();c.moveTo(w/2,40);c.lineTo(w/2,h-12);c.stroke()},root,3.8,2.6,-4.88);
  /* 상담 데스크와 의사 */
  B(3,.12,1.4,0xffffff,0,1.0,-1.6);for(const [dx,dz] of[[-1.3,-.6],[1.3,-.6],[-1.3,.6],[1.3,.6]])B(.1,1,.1,0xe8d8d0,dx,.5,-1.6+dz,{ns:true});
  B(.7,.5,.05,0x2a2a32,.4,1.25,-1.5,{ns:true});glow(.62,.4,.02,0xbfe4ff,.4,1.27,-1.46,root);B(.3,.04,.2,0xe8a0b0,-.6,1.08,-1.4,{ns:true});
  addNpc(o,0,-2.8,0,{pose:'sit',age:42,male:false,outfit:OUT(0xffffff,0x2a2a38,0xffffff)});
  addNpc(o,-1.2,-3.6,0,{pose:'idle',age:27,male:false,outfit:OUT(0xf4a8c0,0xffffff)});
  /* 장식: 화분 · 소파 · 선반 */
  for(const x of[-6,6]){B(.5,.5,.5,0xc8a888,x,.25,-3.6);meshIn(root,sphOf(.7),0x5aa86a,x,1.1,-3.6,false)}
  B(3,.5,1,0xf0c8d0,5,.25,1.8);B(3,.7,.3,0xe8b8c4,5,.6,2.2);
  B(2.4,.1,.5,0xe8d8d0,-5.2,1.6,-4.4);for(let i=0;i<5;i++)B(.2,.34,.2,[0xf0a0b0,0xffe0a0,0xbfe4ff,0xd8c8f4,0xffffff][i],-6+i*.45,1.8,-4.4,{ns:true});
  const L=new THREE.PointLight(0xfff4ea,.9,22);L.position.set(0,3.6,0);root.add(L);
})();
/* ---- 외모·체형 비교용 진열 장면(개발 확인용): 맨 뒷줄은 남자 A·B·C, 앞줄은 여자 A·B·C, 가운데는 체형 fit·normal·fat ---- */
(function(){
  const {root,B,o}=homeScene('face_lab',16,10,4.4,0xe8e4f0,0xf4f0fa,0xd0c8e0,'tile',null,{stand:{x:0,y:0,z:4,yaw:Math.PI}},{pos:[-2.5,1.9,3.2],look:[-2.5,1.55,-1]},{hemi:1,sun:.5},0xf0eef8);
  const OUT=(t,b)=>({top:t,bottom:b||0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const set=[[-5,-1.6,true,'A','normal'],[-3,-1.6,true,'B','normal'],[-1,-1.6,true,'C','normal'],[1,-1.6,true,'B','fit'],[3,-1.6,true,'B','fat'],[5,-1.6,true,'A','fit'],
             [-5,1,false,'A','normal'],[-3,1,false,'B','normal'],[-1,1,false,'C','normal'],[1,1,false,'B','fit'],[3,1,false,'B','fat'],[5,1,false,'A','fit']];
  set.forEach(([x,z,m,g,b],i)=>addNpc(o,x,z,0,{pose:'idle',male:m,age:20,grade:g,body:b,hair:m?0x2b1d14:0x3a2418,outfit:OUT([0x6a8ad8,0xe8a0b8,0x8ac8a0][i%3])}));
})();
/* ---- 💇 미용실: 거울 앞 의자에 앉아 머리를 맡긴다 ---- */
(function(){
  const {root,B,o}=homeScene('beauty_salon',16,10,4.4,0xe8e0dc,0xfaf2f0,0xd8c4bc,'wood',null,{sit:{x:0,y:0,z:-.2,yaw:Math.PI},stand:{x:0,y:0,z:-.2,yaw:Math.PI}},{pos:[3.4,2.3,2.6],look:[0,1.5,-.5]},{hemi:.95,sun:.4},0xf8eeea);
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  /* 거울 세 개: 링 전구 */
  for(const x of[-4.6,0,4.6]){B(2.2,2.6,.12,0xc8a888,x,2.2,-4.9);B(1.9,2.3,.08,0xdfeaf2,x,2.2,-4.82,{ns:true});glow(1.7,2,.02,0xf0f8ff,x,2.2,-4.76,root);for(let i=0;i<8;i++){glow(.12,.12,.06,0xfff0d0,x-1+i*.28,3.6,-4.78,root)}
    B(3,.12,.8,0xffffff,x,1.0,-4.4);for(let k=0;k<4;k++)B(.2,.34,.2,[0xf0a0b0,0xffe0a0,0xbfe4ff,0xd8c8f4][k],x-1+k*.55,1.2,-4.4,{ns:true})}   // 화장대 선반과 제품
  /* 색 견본(염색 차트) */
  canvasPlane(3.6,1.4,360,140,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const cols=['#15151a','#2b1d14','#5a3a22','#7a4a2a','#8a3a22','#e8c868','#b8b8c4','#f08ab8','#8ac8f0','#7ad8c0','#9a6ad8','#4a8ad8'];cols.forEach((cc,i)=>{c.fillStyle=cc;c.fillRect(14+(i%6)*57,24+Math.floor(i/6)*54,48,44)});c.fillStyle='#8a6a60';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('HAIR COLOR',14,16)},root,-7.2,2.4,-1);
  /* 손님 의자(주인공) 주변 장비 */
  meshIn(root,cylOf(.5,.5,.1,16),0xe8d0d0,0,.05,-.2,false);   // 의자 받침
  B(.9,.12,.9,0xc23a5a,0,.46,-.2);B(.9,.7,.14,0xc23a5a,0,.9,.28,{ns:true});   // 가죽 의자 느낌(앉는 사람 뒤쪽)
  B(.6,1.1,.6,0xffffff,2.2,.55,-.2,{ns:true});B(.5,.4,.3,0x2a2a32,2.2,1.3,-.2,{ns:true});   // 카트
  for(let i=0;i<5;i++)B(.06,.4,.06,[0xcc4a6a,0x4a8acc,0xe8c040,0x222,0xf4f4f4][i],2.0+i*.1,1.5,-.2,{ns:true});   // 빗·가위
  /* 샴푸대 · 드라이 의자 */
  B(1.6,.9,1.2,0xffffff,-6.4,.45,2.2);B(.5,.3,.5,0xdfeaf2,-6.4,1,2.2,{ns:true});
  B(.9,.12,.9,0xd8d0d0,6.2,.46,1.4);meshIn(root,sphOf(.7),0xf0d8e0,6.2,1.7,1.0,false);   // 드라이 후드
  const L=new THREE.PointLight(0xfff4ea,.9,22);L.position.set(0,3.6,0);root.add(L);
  addNpc(o,0,-1.2,0,{job:'미용사',pose:'idle',age:30,male:false,outfit:OUT(0x2a2a38,0x2a2a38,0xf4f0ea)});   // 스타일리스트(주인공 뒤에서 머리를 만져 준다)
  addNpc(o,4.6,-2.6,0,{job:'미용사',pose:'idle',age:27,male:true,outfit:OUT(0x222,0x222)});addNpc(o,-4.6,-1.6,Math.PI,{pose:'sit',y:.5,age:34,male:false,outfit:OUT(0xe8a0b8)});
})();
