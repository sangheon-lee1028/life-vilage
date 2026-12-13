/* ===== 사내 연애: 옆자리 동료가 나를 계속 쳐다본다 (눈에 하트, 머리 위로 떠오르는 하트) ===== */
(function(){
  const {root,B,o}=homeScene('office_crush',15,10,4.4,0xc8c4b8,0xeeece6,0x9a9aa2,'carpet',null,{sit:{x:-1.2,y:0,z:-.1,yaw:Math.PI},stand:{x:-1.2,y:0,z:.8,yaw:Math.PI}},{pos:[8.4,5.2,7.2],look:[0,1.4,-.6]},{hemi:.85,sun:.5},0xe0e0e6);
  for(const x of[-4.6,-1.2,2.2,5.6]){B(2.4,.14,1.3,0xc8a878,x,1.0,-1.6);B(.14,1,.14,0x666,x-1.1,.5,-1.6,{ns:true});B(.14,1,.14,0x666,x+1.1,.5,-1.6,{ns:true});B(.9,.6,.06,0x15151c,x,1.55,-1.95,{ns:true});glow(.8,.5,.03,0x7bdcff,x,1.55,-1.91,root);B(.14,.14,.14,0xf4f4f0,x+.9,1.15,-1.5,{ns:true})}
  B(.6,.7,.6,0xb06a3a,-6.4,.35,-3.6);B(.8,1,.8,0x3f9a4a,-6.4,1.2,-3.6,{ns:true});B(.6,1.4,.6,0xd8e8f0,6.8,.7,-3.6);B(.3,.5,.3,0x4aa8e8,6.8,1.6,-3.6,{ns:true});   // 화분 · 정수기
  B(.2,3,8,0x9fd3f2,-7.4,2.4,-1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.45});
  B(.4,.35,.4,0xf4f0e8,-1.2,1.18,-1.1,{ns:true});B(.34,.04,.3,0xffd0e0,-.5,1.1,-1.3,{ns:true});   // 책상 위에 놓인 간식과 쪽지
  B(4.2,2.1,.1,0xf6f6f2,-3,2.7,-4.9);canvasPlane(4,1.9,320,150,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='#2a6ad8';g.lineWidth=4;g.beginPath();g.moveTo(20,120);g.lineTo(90,80);g.lineTo(150,95);g.lineTo(220,40);g.lineTo(300,20);g.stroke();g.fillStyle='#d83a3a';g.font="bold 20px 'Malgun Gothic',sans-serif";g.fillText('3분기 목표',20,28);g.fillStyle='#555';g.font="14px 'Malgun Gothic',sans-serif";g.fillText('신규 계약 +24%',150,138)},root,-3,2.7,-4.83);   // 화이트보드
  B(.9,.9,.1,0xffffff,3.4,3,-4.9);canvasPlane(.8,.8,100,100,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(50,50,46,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.stroke();g.beginPath();g.moveTo(50,50);g.lineTo(50,18);g.moveTo(50,50);g.lineTo(72,58);g.stroke()},root,3.4,3,-4.83);   // 벽시계
  for(const x of[-4,0,4])for(const z of[-2.5,1.5]){B(1.6,.06,.8,0xfffff0,x,4.3,z,{ns:true});glow(1.5,.04,.7,0xfffff0,x,4.25,z,root)}   // 천장 조명
  B(.8,.9,.7,0xd8d8d8,-6.4,.45,2.6);B(.7,.1,.5,0xf0f0f0,-6.4,1,2.6,{ns:true});B(1,.6,.7,0x6a6a72,5.8,.3,3);B(.5,.9,.5,0x2a2a32,5.8,1.05,3,{ns:true});   // 복합기 · 커피머신
  const heartTex=(c)=>(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=c;g.font=Math.floor(h*.85)+"px 'Segoe UI Emoji','Apple Color Emoji',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('❤',w/2,h/2+4)};
  const hearts=[];for(let i=0;i<6;i++){const m=canvasPlane(.42,.42,64,64,heartTex(['#ff4a7a','#ff8fb8','#ff2a5a'][i%3]),root,0,0,0);hearts.push(m)}
  const eyeL=canvasPlane(.17,.17,48,48,heartTex('#ff2a5a'),root,0,0,0),eyeR=canvasPlane(.17,.17,48,48,heartTex('#ff2a5a'),root,0,0,0);
  const mk=(male)=>addNpc(o,.9,-.1,-Math.PI/4,{pose:'wave',age:25,male,outfit:male?{top:0xffffff,jacket:0x3a3f52,bottom:0x2d3148,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222}:{top:0xf6f6f6,jacket:0x4a3a52,bottom:0x4a3a52,tie:null,skirt:true,ribbon:0xff6f9a,shoe:0x222}});
  const NM=mk(true),NF=mk(false);
  const base=new THREE.Vector3(.9,0,-.1);
  o.tick=(T)=>{
    const show=S.male?NF:NM,hide=S.male?NM:NF;show.g.visible=true;hide.g.visible=false;
    const cx0=o.cx||0,yaw=Math.atan2(camera.position.x-(cx0+base.x),camera.position.z-base.z);
    hearts.forEach((h,i)=>{const k=((T*.35+i/6)%1);h.position.set(base.x+Math.sin(T*1.7+i*2)*.5-.1,2.35+k*1.1,base.z+Math.cos(i*1.9)*.3);h.rotation.y=yaw;h.scale.setScalar(.6+k*.7);h.material.opacity=1-k*.8;h.material.transparent=true});
    const p=show.g.position,sc=show.g.scale.x,hy=1.78*sc*1.0,fx=-.2*sc,fz=.2*sc;
    eyeL.position.set(p.x-cx0+fx-.07,hy,p.z+fz+.07);eyeR.position.set(p.x-cx0+fx+.07,hy,p.z+fz-.07);eyeL.rotation.y=eyeR.rotation.y=yaw;
    const beat=1+Math.sin(T*8)*.18;eyeL.scale.setScalar(beat);eyeR.scale.setScalar(beat);
  };
})();
