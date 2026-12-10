/* ===== 음주운전 장면 · 밤의 포차 골목 =====
 * 포차 앞 야외 테이블(소주병·안주·술잔)에 일행이 의자에 제대로 앉아 있고, 주인공은 차 문 앞에서 열쇠를 쥔 채 비틀거린다.
 * 길 건너로 "대리" 표시등을 단 차가 지나가 — 맨정신의 선택지를 눈에 보여 준다. */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,70,44,0x2a2a32,0,'asphalt');
  for(let i=0;i<14;i++)B(2,.04,.3,0xf0e060,-16+i*2.4,.05,5.6,{ns:true});
  B(70,.18,1.2,0x70727c,0,.09,-1.8);   // 인도 가장자리
  /* 포차 건물 */
  B(16,6.4,2,0x4a3a34,-5,3.2,-9);B(15,.4,.8,0x6a2a2a,-5,5.8,-7.8,{ns:true});
  for(let i=0;i<5;i++){B(2,1.7,.1,0xffd88a,-10.2+i*2.5,2.6,-7.95,{ns:true});glow(2.2,1.9,.05,0xffc060,-10.2+i*2.5,2.6,-7.9,root)}
  signT(root,'포차',-5,5.4,-7.7,3.6,'#1a0a14','#ff5a8a',0);glow(3.8,.1,.1,0xff5a8a,-5,4.6,-7.7,root);
  for(let i=0;i<16;i++)glow(.18,.18,.18,[0xffd23f,0xff4a6a,0x4fd8ff,0xffffff][i%4],-12.5+i*1.1,4.1+Math.sin(i)*.15,-7.2,root);   // 전구 줄
  for(const x of[-14,4]){B(.18,5,.18,0x555a66,x,2.5,-3.2,{ns:true});glow(.6,.14,.3,0xfff2b0,x+.3,4.9,-3.2,root)}
  /* 야외 테이블 세 개 — 의자는 테이블 양쪽에 마주 놓는다 (앉은 사람은 테이블을 바라본다) */
  const tables=[[-9.6,-2.9],[-5.6,-2.9],[-1.6,-2.9]];
  const bot=[0x2fa05a,0x2fa05a,0x8a5a2a,0xe8e0c0];
  for(const [x,z] of tables){
    B(1.5,.1,1.3,0xb88a58,x,.98,z);B(.14,.9,.14,0x555,x,.5,z,{ns:true});B(.7,.05,.7,0x555,x,.04,z,{ns:true});
    B(.5,.2,.5,0xf0e4b0,x,1.12,z-.1,{ns:true});B(.3,.12,.3,0xe85a3a,x+.4,1.1,z+.2,{ns:true});   // 안주 접시
    for(let i=0;i<4;i++)B(.12,.4,.12,bot[i],x-.5+i*.26,1.25,z+.35,{ns:true});   // 술병
    for(let i=0;i<3;i++)B(.1,.14,.1,0xdfe8f0,x-.3+i*.3,1.1,z-.35,{ns:true});   // 술잔
    for(const dz of[-1.1,1.1]){B(.7,.1,.7,0x6a4a3a,x,.52,z+dz);B(.7,.8,.1,0x6a4a3a,x,.95,z+dz+(dz<0?-.3:.3));for(const dx of[-.28,.28])for(const ez of[-.28,.28])B(.07,.5,.07,0x444,x+dx,.25,z+dz+ez,{ns:true})}
  }
  /* 차 */
  const car=new THREE.Group();car.position.set(6.2,0,-.6);root.add(car);
  box(4,.8,1.9,0x2a4a8a,0,.7,0,car);box(2.2,.75,1.8,0x2a4a8a,-.3,1.45,0,car);box(1.9,.55,1.84,0x9ac8e8,-.3,1.48,0,car,{ns:true});
  box(.08,.28,.45,0xfff4c0,2.02,.8,.62,car,{ns:true});box(.08,.28,.45,0xfff4c0,2.02,.8,-.62,car,{ns:true});box(.08,.2,.4,0xcc2a2a,-2.02,.8,.62,car,{ns:true});box(.08,.2,.4,0xcc2a2a,-2.02,.8,-.62,car,{ns:true});
  for(const wx of[-1.35,1.35])for(const wz of[-.95,.95]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.3,16),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(wx,.4,wz);car.add(w)}
  const hl=new THREE.PointLight(0xfff0c0,.9,12);hl.position.set(2.6,1,0);car.add(hl);
  /* 대리운전 차량: 지붕에 표시등 */
  const dr=new THREE.Group();dr.position.set(-20,0,3.4);root.add(dr);
  box(3.8,.7,1.7,0xf0f0f0,0,.65,0,dr);box(2,.7,1.6,0xf0f0f0,-.2,1.3,0,dr);box(1.7,.5,1.64,0x2a3a4a,-.2,1.32,0,dr,{ns:true});
  for(const wx of[-1.2,1.2])for(const wz of[-.85,.85]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.28,14),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(wx,.36,wz);dr.add(w)}
  const drs=canvasPlane(1.2,.5,160,64,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('대리',w/2,h/2)},dr,-.2,1.95,0);
  glow(.06,.06,.06,0xffd23f,-.2,1.75,.6,dr);
  const o=regScene('dui_night',{root,cx,spots:{stand:{x:4.0,y:0,z:1.0,yaw:Math.PI},sit:{x:4.0,y:0,z:1.0,yaw:Math.PI}},cam:{pos:[0,4.4,12.4],look:[-.6,1.5,-2.2]},env:{hemi:.75,sun:.25},bg:0x0a0e1c});
  /* 일행: 테이블마다 마주 앉아 있다 */
  const CAS=(t)=>({top:t,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const seat=[[-9.6,0,0xcc4a4a,true],[-9.6,1,0x4a8acc,false],[-5.6,0,0xe0b04a,true],[-5.6,1,0xcc2f6a,false],[-1.6,0,0x3a3a46,true]];
  seat.forEach(([x,s,c,m],i)=>addNpc(o,x,-2.9+(s?1.1:-1.1),s?Math.PI:0,{pose:'sit',age:23+i,male:m,outfit:CAS(c)}));
  addNpc(o,-1.6,-2.9+1.1,Math.PI,{pose:'sit',age:24,male:false,outfit:CAS(0xf4a8c0)});
  const pl=new THREE.PointLight(0xffc880,1.3,22);pl.position.set(-6,4.2,-2);root.add(pl);const pl2=new THREE.PointLight(0xdfe8ff,.9,16);pl2.position.set(5,4,3);root.add(pl2);
  /* 딸꾹 표시와 흔들리는 시야 */
  const hic=canvasPlane(1.5,.7,150,70,(c,w,h)=>{c.clearRect(0,0,w,h);c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.lineWidth=7;c.strokeStyle='#222';c.strokeText('딸꾹… 😵',w/2,h/2);c.fillStyle='#ffe9a0';c.fillText('딸꾹… 😵',w/2,h/2)},root,4.0,2.9,1.0);hic.material.transparent=true;
  const lamps=[];
  o.tick=T=>{
    dr.position.x=-24+((T*3.2)%60);dr.rotation.y=0;
    hic.position.y=2.9+Math.sin(T*3)*.08;hic.material.opacity=.6+Math.sin(T*2.4)*.4;
    hl.intensity=.8+Math.sin(T*5)*.12;
  };
})();
