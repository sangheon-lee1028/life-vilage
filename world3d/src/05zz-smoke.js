/* ===== 흡연 장면 · 건물 뒤 골목 =====
 * 혼자 벽에 기대어 선 채 담배를 입으로 가져갔다 내리고, 고개를 젖히며 연기를 내뱉는다. 쓸쓸한 분위기(연기와 몸짓으로만 표현).
 * 담배는 손에 든 작은 소품이고 끝이 붉게 타며, 연기는 입 위치에서 피어올라 흩어진다. */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,50,30,0x34343c,0,'asphalt');
  B(30,7,.8,0x6a4a3a,0,3.5,-3.4);for(let i=0;i<30;i++)B(1,.3,.05,i%3?0x7a5a4a:0x5a3f34,-14.5+i,1+(i*7)%6,-2.96,{ns:true});   // 벽돌 벽
  B(1.6,2.8,.2,0x555a62,-5.2,1.4,-3);B(.14,.14,.14,0x999,-4.7,1.4,-2.85,{ns:true});   // 뒷문
  B(1.5,2.2,1.2,0x2a6aa8,5,1.1,-2.4);glow(1.1,1.2,.05,0xfff2c0,5,1.5,-1.76,root);B(.6,.5,.1,0x222,5,1.5,-1.74,{ns:true});   // 자판기
  for(const x of[-8.4,-7.6]){B(.7,1,.7,0x4a5a4a,x,.5,-2.2);B(.8,.12,.8,0x3a4a3a,x,1.04,-2.2,{ns:true})}   // 쓰레기통
  B(.5,.4,.5,0x888,-2.2,.2,-1.8);for(let i=0;i<6;i++)B(.05,.05,.12,0xe8e0d0,-2.34+(i%3)*.14,.42,-1.9+Math.floor(i/3)*.16,{ns:true});   // 재떨이 양동이와 꽁초
  for(let i=0;i<7;i++)B(.04,.04,.1,0xe8e0d0,-1+i*.37%3,.03,.2+(i*.6)%1.6,{ns:true});   // 바닥 꽁초
  B(.1,5,.1,0x555a66,-2.8,2.5,-2.6,{ns:true});B(1.2,.1,.1,0x555a66,-2.3,5,-2.6,{ns:true});glow(.5,.14,.3,0xffd890,-1.8,4.9,-2.6,root);
  canvasPlane(3,1.8,300,180,(c,w,h)=>{c.fillStyle='#5a4034';c.fillRect(0,0,w,h);c.strokeStyle='#4ad8ff';c.lineWidth=8;c.beginPath();c.moveTo(20,130);c.quadraticCurveTo(90,10,160,110);c.stroke();c.strokeStyle='#ff4a9a';c.beginPath();c.moveTo(150,140);c.quadraticCurveTo(220,20,285,120);c.stroke()},root,2.2,2.6,-2.95);   // 낙서
  B(4,.04,1.4,0x24242c,-2,.03,1.2,{ns:true});   // 물웅덩이
  const o=regScene('smoke_alley',{root,cx,spots:{stand:{x:0,y:0,z:-1.4,yaw:0},sit:{x:0,y:0,z:-1.4,yaw:0}},cam:{pos:[1.6,3.4,10.4],look:[.2,1.9,-1.4]},env:{hemi:.55,sun:.12},bg:0x10141f});
  const L1=new THREE.PointLight(0xffd8a0,1.2,16);L1.position.set(-1.8,4.4,-1.6);root.add(L1);
  const L2=new THREE.PointLight(0xaec8ff,.5,16);L2.position.set(4,3.6,2);root.add(L2);
  const sm=[];for(let i=0;i<9;i++){const b=box(.26,.26,.26,0xf0f4fa,0,1.8,-1.1,root,{ns:true});b.userData.o=i/9;b.material=b.material.clone();b.material.transparent=true;sm.push(b)}
  const vent=steam(root,-10,.2,-2.2,3,0xdfe4ee,1.4,.2,.18);
  o.tick=T=>{
    const k=(T%7)/7,ex=(k>.46&&k<.8)?1:0;
    for(const b of sm){const u=((T-3.2)/7%1+1)%1;  /* 내쉬는 구간에만 피어오른다 */
      const age=((T%7)-3.2+7)%7,tt=age-b.userData.o*2.4;
      if(tt<0||tt>3.2){b.visible=false;continue}b.visible=true;const q=tt/3.2;
      b.position.set(.12+Math.sin(T*1.3+b.userData.o*6)*.2*q+q*.45,1.78+q*1.5,-1.0+q*.3);b.scale.setScalar(.5+q*2.2);b.material.opacity=.8*(1-q)}
    L1.intensity=1.1+Math.sin(T*9)*.08;vent(T)};
})();
