/* ===== 무리 싸움(흉내): 두 무리가 뒤엉켜 다 같이 몸싸움 =====
 * 주인공 쪽과 상대 무리가 여러 쌍으로 맞붙어 주먹을 휘두르고 비틀거린다. 구경하는 아이들이 뒤에서 소리친다.
 * 몸짓과 충격 표시만 보여 주고 피·상처·쓰러진 몸은 나오지 않는다. 결과는 글로만 전한다. */
(function(){
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a32,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,40,0x3a3a42,0,'asphalt');
  for(let i=0;i<18;i++)B(2,6+((i*5)%4),.6,[0x6a4a3a,0x5a3f34,0x7a5a4a,0x4a3a34][i%4],-18+i*2.1,3.5,-6.6);
  for(let i=0;i<12;i++){const lit=(i*7)%3!==0;B(.8,.9,.06,lit?0xffd88a:0x1a1a24,-12+i*2.2,2+((i*3)%5)*1.3,-6.25,{ns:true})}
  B(3,1.6,1.4,0x2f6a4a,-9,.8,-5);B(3.2,.2,1.6,0x1f4a32,-9,1.7,-5);B(1,1.1,1,0x555a62,10,.55,-4.8);
  B(.16,5,.16,0x4a4e58,-3.6,2.5,-4);B(1.1,.16,.16,0x4a4e58,-3.1,5,-4);const lamp=glow(.6,.14,.3,0xfff2b0,-2.6,4.88,-4,root);
  for(let i=0;i<16;i++)B(.06,2.4,.06,0x777,-12+i*1.6,1.2,-2.4,{ns:true});B(24,.08,.08,0x777,0,2.3,-2.4,{ns:true});
  const o=regScene('fight_brawl',{root,cx,spots:{stand:{x:-.8,y:0,z:.2,yaw:Math.PI/2},sit:{x:-.8,y:0,z:.2,yaw:Math.PI/2}},cam:{pos:[0,3.6,11.6],look:[0,1.5,-.6]},env:{hemi:.72,sun:.2},bg:0x141828});
  const L1=new THREE.PointLight(0xfff0b0,1,24);L1.position.set(-2,4.6,-1);root.add(L1);
  const mk=()=>{const star=canvasPlane(1,1,100,100,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.fillStyle='#ffe060';c.strokeStyle='#ff9a2a';c.lineWidth=4;c.beginPath();for(let i=0;i<16;i++){const r=i%2?15:46,a=i*Math.PI/8;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke()},root,0,1.6,0);star.material.transparent=true;star.visible=false;return star};
  /* 쌍: [왼쪽 x, z, 위상, 공격자 옷, 상대 옷]  — 공격자는 오른쪽을, 상대는 왼쪽을 본다 */
  const pairs=[[-5.4,-1.2,.0,0xc23a3a,0x7a8aa8],[-2.8,1.6,.55,0x3a3a46,0x8a5a3a],[2.2,-.6,.9,0x2a6a4a,0x5a3a7a],[5,1.8,.25,0xe0b04a,0x3a5a8a]];
  const stars=[];
  pairs.forEach(([x,z,ph,ca,cb],i)=>{
    const a=addNpc(o,x,z,Math.PI/2,{pose:'punch',age:19,male:true,outfit:OUT(ca,0x1a1a22,0x2a2a32)});o.npcs[o.npcs.length-1].off=ph*1.6;
    const v=addNpc(o,x+.75,z,-Math.PI/2,{pose:'reel',age:19,male:true,outfit:OUT(cb,0x3a3f52)});o.npcs[o.npcs.length-1].off=ph*1.6;
    const s=mk();s.position.x=x+.4;s.position.z=z+.3;stars.push([s,ph])});
  /* 말리거나 구경하는 아이들 */
  for(const [x,z,ya,pose,m,out] of[[-8,-2.8,.3,'wave',true,OUT(0xf4d03a)],[8,-2.6,-.4,'wave',false,OUT(0xe85a8a)],[-.4,-3.2,0,'idle',true,OUT(0x2a2a32,0x1a1a22,0x2a2a32)],[3.4,-3.4,0,'wave',true,OUT(0x3a8a5a)],[-6.8,3.4,.6,'idle',false,OUT(0x8a6aaa)]])addNpc(o,x,z,ya,{pose,age:19,male:m,outfit:out});
  o.tick=T=>{
    stars.forEach(([s,ph])=>{const k=((T+ph*1.6)%1.6)/1.6,on=Math.abs(k-.11)<.05;s.visible=on;if(on){const z=1+(1-Math.abs(k-.11)/.05)*1.2;s.scale.set(z,z,1);s.rotation.z=T*3}});
    const f=Math.sin(T*13)>-.85;setC(lamp,f?0xfff2b0:0x6a5a30);L1.intensity=f?1:.4};
})();
