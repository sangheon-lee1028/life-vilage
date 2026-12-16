/* ===== 배달 알바: 비 오는 골목을 배달 가방 메고 달린다 ===== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,30,0x3a3e4a,0,'asphalt');
  B(64,.06,6,0x2a2e3a,0,.03,.8,{ns:true});
  // 양쪽 건물 · 간판
  const cols=[0xb89a82,0x9aa8b8,0xc8a8a0,0x8a9a8a,0xd0b890,0xa89ab8];
  for(let i=0;i<9;i++){const x=-24+i*6.2,h=5+(i*7%4)*1.6;B(5.6,h,3,cols[i%6],x,h/2,-6);
    for(let k=0;k<3;k++){glow(.8,.8,.05,[0xffe08a,0x8ad8ff,0xfff6d0][(i+k)%3],x-1.6+k*1.6,2.6+(k%2)*1.8,-4.45,root)}}
  const neon=[['치킨',0xff4a4a,-18],['분식',0xffd23f,-9],['24H',0x4fd8ff,0],['피자',0xff8a3a,9],['족발',0xff4fd8,17]];
  neon.forEach(([t,c,x])=>{canvasPlane(2.6,.9,260,90,(g,w,h)=>{g.fillStyle='#15101c';g.fillRect(0,0,w,h);g.fillStyle='#'+c.toString(16).padStart(6,'0');g.font="bold 54px 'Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2)},root,x,3.4,-4.4);glow(2.7,.05,.05,c,x,2.9,-4.38,root)});
  for(const x of[-14,-2,10,22]){B(.12,4,.12,0x555a66,x,2,-3.6,{ns:true});glow(.5,.18,.3,0xfff2b0,x+.2,3.9,-3.6,root);const l=new THREE.PointLight(0xffe8b0,.6,12);l.position.set(x,3.7,-3);root.add(l)}
  // 오토바이 · 쓰레기 · 물웅덩이
  for(const x of[-12,6,16]){B(1.6,.5,.5,0x3a3a46,x,.5,-3);B(.5,.7,.4,0xe85a3a,x-.5,.85,-3,{ns:true});B(.4,.3,.4,0x2a8a6a,x+.7,.9,-3,{ns:true})}
  const pud=[[-6,1.4],[3,.6],[12,1.8],[-16,.4]];pud.forEach(([x,z])=>{const m=new THREE.Mesh(geo(2.2,.02,1.1),new THREE.MeshBasicMaterial({color:0x5a6a9a,transparent:true,opacity:.55}));m.position.set(x,.06,z);root.add(m)});
  // 비
  const drops=[];for(let i=0;i<140;i++){const m=new THREE.Mesh(geo(.02,.6,.02),new THREE.MeshBasicMaterial({color:0xb8d0ff,transparent:true,opacity:.6}));m.position.set(rand(-14,14),rand(0,9),rand(-5,6));root.add(m);drops.push(m)}
  // 주문 폭주 말풍선
  const alert=canvasPlane(2.4,.8,300,100,(g,w,h)=>{g.fillStyle='#ff4a3a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font="bold 40px 'Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('🔔 주문 폭주!',w/2,h/2)},root,0,3,3);
  // 배달 가방 (주인공 등에)
  const bag=new THREE.Group();bag.userData.carried=true;root.add(bag);   // 주인공이 메고 있는 가방: 검사에서 가구로 치지 않음
  const bx=(w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,bag,{ns:true});
  bx(.7,.7,.5,0x2ad0c8,0,0,0);bx(.72,.12,.52,0x1aa8a0,0,.34,0);bx(.4,.25,.02,0xffffff,0,0,-.26);
  const path=[[-12,1],[12,1],[12,3.4],[-12,3.4]];
  const o=regScene('delivery_run',{root,cx,big:true,spots:{stand:{x:-5.8,y:0,z:1,yaw:Math.PI/2}},cam:{pos:[2,5.4,12],look:[0,1.3,.4]},env:{hemi:.45,sun:.1},bg:0x2a2e44,path});
  const rain=new THREE.PointLight(0x8ab0ff,.5,40);rain.position.set(0,6,2);root.add(rain);
  o.tick=(T,pose,me)=>{
    drops.forEach((m,i)=>{m.position.y-=.45;m.position.x-=.05;if(m.position.y<0){m.position.y=9;m.position.x=rand(-14,14)}});
    if(me&&me.g){const y=me.g.rotation.y,m=me.g.position;bag.visible=true;bag.position.set(m.x-o.cx-Math.sin(y)*.34,m.y+1.12,m.z-Math.cos(y)*.34);bag.rotation.y=y;
      alert.position.set(m.x-o.cx,3.1+Math.sin(T*5)*.06,m.z+.4)}
  };
  addNpc(o,0,0,0,{path:[[14,5.6],[-14,5.6]],sp:4.2,d:3,age:28,male:true,outfit:{top:0xff8a3a,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222}});   // 지나가는 다른 배달원
  addNpc(o,8,-3.2,Math.PI,{pose:'wave',age:48,male:false,outfit:CASUAL(0xffffff,0x3a3f52)});   // 가게 사장님
})();
