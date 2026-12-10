/* ===== 친구를 집에 초대: 거실 파티 (피자 · 보드게임 · TV) ===== */
(function(){
  const {root,B,o}=homeScene('home_party',14,11,4.6,0xc8a878,0xf8eedc,0xb89a68,'wood',null,{sit:{x:-1.2,y:0,z:1.6,yaw:Math.PI},stand:{x:0,y:0,z:2.4,yaw:Math.PI},bed:{x:-5,y:.96,z:-2}},{pos:[10.5,7.5,9.5],look:[0,1,0]},{hemi:.85,sun:.5});
  // TV + 장
  B(3,.8,.6,0x6a4a2a,0,.4,-4.7);B(2.4,1.3,.1,0x15151c,0,1.8,-4.8,{ns:true});const tv=glow(2.2,1.1,.04,0x3a7aff,0,1.8,-4.74,root);
  // 소파 (TV 맞은편 아님, 옆으로)
  B(3.8,.7,1.2,0x7a8aa8,-4.6,.35,.6,{ns:true}).rotation.y=Math.PI/2;B(.3,.9,3.8,0x7a8aa8,-5.3,.9,.6);
  // 러그 + 낮은 테이블 + 간식
  B(5,.1,4,0xd8905a,0,.06,.8,{ns:true});B(2.4,.14,1.6,0x8a5a2b,0,.5,.8);for(const [dx,dz] of[[-1,-.6],[1,-.6],[-1,.6],[1,.6]])B(.14,.5,.14,0x6a4a2a,dx,.25,.8+dz,{ns:true});
  B(.9,.06,.9,0xf2c94c,-.5,.62,.8,{ns:true});B(.6,.05,.6,0xd23a3a,-.5,.67,.8,{ns:true});   // 피자
  B(.35,.4,.35,0xe8e8e8,.7,.7,.5,{ns:true});B(.3,.35,.3,0x4aa8ff,.9,.68,1.1,{ns:true});B(.3,.35,.3,0xff6a8a,.4,.68,1.2,{ns:true});   // 음료
  B(.9,.05,.9,0x2a8a6a,.9,.62,.5,{ns:true}).visible=false;
  // 방석 4개
  for(const [x,z,c] of[[-1.8,1.6,0xff8fb8],[1.8,1.6,0x6ad0a0],[-1.2,-.4,0xffd23f],[1.4,-.5,0x8a9aff]])B(.8,.18,.8,c,x,.15,z,{ns:true});
  // 풍선 + 가랜드
  for(const [x,y,z,c] of[[4.6,3.2,-4,0xff5a7a],[5.2,3.6,-3.6,0xffd23f],[4.2,3.7,-3.4,0x4aa8ff],[-5.4,3.4,-4,0x9be07a]]){const m=new THREE.Mesh(new THREE.SphereGeometry(.34,10,8),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);root.add(m);B(.02,1.2,.02,0xdddddd,x,y-.9,z,{ns:true})}
  canvasPlane(5,.7,500,70,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const cs=['#ff5a7a','#ffd23f','#4aa8ff','#9be07a'];for(let i=0;i<10;i++){c.fillStyle=cs[i%4];c.beginPath();c.moveTo(i*50,0);c.lineTo(i*50+50,0);c.lineTo(i*50+25,60);c.fill()}},root,0,3.6,-4.85);
  // 창문 + 화분 + 현관
  B(.1,2.4,1.1,0x8a5a2b,6.9,1.2,3.6);B(.04,.5,.3,0xe8e0c8,6.82,2,3.6,{ns:true});
  for(const [x,z] of[[5.8,-4],[-6,4.2]]){B(.8,.7,.8,0xb06a3a,x,.35,z);B(1,1.3,1,0x3f9a4a,x,1.3,z)}
  const l=new THREE.PointLight(0xffe2b0,.8,26);l.position.set(0,4,.5);root.add(l);
  o.tick=T=>setC(tv,Math.sin(T*1.5)>0?0x3a7aff:0xe85a8a);
  // 친구 셋: 앉아서 웃고, 한 명은 손 흔들고, 한 명은 춤
  addNpc(o,-1.8,1.6,Math.PI/2,{pose:'sit',age:22,male:false,outfit:CASUAL(0xff8fb8,0x4a7acc)});
  addNpc(o,1.8,1.6,-Math.PI/2,{pose:'sit',age:23,outfit:CASUAL(0x6ad0a0,0x3a3f52)});
  addNpc(o,1.4,-.5,-Math.PI/2,{pose:'wave',age:21,male:false,outfit:CASUAL(0xffd23f,0x4a4a56)});
  addNpc(o,-2.6,-3,.4,{pose:'dance',age:24,outfit:CASUAL(0x8a9aff,0x2a2a38)});
})();
