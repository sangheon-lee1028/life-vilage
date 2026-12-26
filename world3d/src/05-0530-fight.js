/* ===== 싸움 장면(흉내): 주먹을 휘두르는 척 · 칼로 찌르는 척. 피·상처·쓰러진 몸은 나오지 않는다 =====
 * 'fight_hit'  : 주먹을 뻗고 상대가 비틀거리며 뒤로 물러난다 (별 모양 충격 표시와 "퍽!")
 * 'fight_stab' : 어두운 골목, 짧은 칼(연극 소품처럼 보이는 흉내)을 내밀고 상대가 움찔하며 물러난다 (흰 섬광과 "!")
 * 두 장면 모두 몸짓과 효과 표시만 보여 주고, 결과는 글로만 전한다. */
(function(){
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a32,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  function build(key,stab,crowd){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,60,40,0x3a3a42,0,'asphalt');
    for(let i=0;i<16;i++)B(2,6+((i*5)%4),.6,[0x6a4a3a,0x5a3f34,0x7a5a4a,0x4a3a34][i%4],-16+i*2.1,3.5,-6.2);   // 벽돌 담
    for(let i=0;i<12;i++){const lit=(i*7)%3!==0;B(.8,.9,.06,lit?0xffd88a:0x1a1a24,-12+i*2.2,2+((i*3)%5)*1.3,-5.85,{ns:true})}
    B(3,1.6,1.4,0x2f6a4a,-6,.8,-4.5);B(3.2,.2,1.6,0x1f4a32,-6,1.7,-4.5);B(1,1.1,1,0x555a62,7,.55,-4.3);B(.9,.9,.9,0x8a6a4a,8.4,.45,-3.8);B(.9,.9,.9,0x7a5a3a,8.4,1.35,-3.8);
    B(.16,5,.16,0x4a4e58,-3.2,2.5,-3.6);B(1.1,.16,.16,0x4a4e58,-2.7,5,-3.6);const lamp=glow(.6,.14,.3,0xfff2b0,-2.2,4.88,-3.6,root);
    for(let i=0;i<14;i++)B(.06,2.4,.06,0x777,-10+i*1.5,1.2,-1.8,{ns:true});B(21,.08,.08,0x777,0,2.3,-1.8,{ns:true});   // 철망 울타리
    B(3,.02,1.2,0x2a3a4a,2.6,.03,-2.2,{ns:true});   // 물웅덩이
    canvasPlane(3.4,1.8,340,180,(c,w,h)=>{c.fillStyle='#4a3a34';c.fillRect(0,0,w,h);c.strokeStyle='#ff4a9a';c.lineWidth=9;c.beginPath();c.moveTo(30,140);c.quadraticCurveTo(100,10,170,120);c.stroke();c.strokeStyle='#4ad8ff';c.beginPath();c.moveTo(150,150);c.quadraticCurveTo(230,30,310,130);c.stroke()},root,5,2.4,-5.82);   // 낙서
    const st=steam(root,-8,.4,-4.6,3,0xdfe4ee,1,.25,.18);
    const sp=stab?{x:-.9,y:0,z:0,yaw:Math.PI/2}:{x:-.8,y:0,z:0,yaw:Math.PI/2};
    const o=regScene(key,{root,cx,spots:{stand:sp,sit:sp},cam:{pos:[1.4,3.0,9.8],look:[0,1.35,0]},env:stab?{hemi:.8,sun:.22}:{hemi:.7,sun:.2},bg:stab?0x0a0e1c:0x141828});
    const L1=new THREE.PointLight(stab?0xdfe8ff:0xfff0b0,stab?1.4:1,18);L1.position.set(-2.2,4.5,-2);root.add(L1);
    const star=canvasPlane(stab?.7:1.1,stab?.7:1.1,110,110,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.fillStyle=stab?'#ffffff':'#ffe060';c.strokeStyle=stab?'#9ac8ff':'#ff9a2a';c.lineWidth=4;c.beginPath();for(let i=0;i<16;i++){const r=i%2?16:50,a=i*Math.PI/8;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke()},root,0,1.45,.35);star.material.transparent=true;star.visible=false;
    const txt=canvasPlane(1.5,.8,150,80,(c,w,h)=>{c.clearRect(0,0,w,h);c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.lineWidth=8;c.strokeStyle='#222';c.strokeText(stab?'!':'퍽!',w/2,h/2);c.fillStyle=stab?'#ffffff':'#ffe060';c.fillText(stab?'!':'퍽!',w/2,h/2)},root,.1,2.5,.2);txt.material.transparent=true;txt.visible=false;
    const vic=addNpc(o,stab?.75:.7,0,-Math.PI/2,{pose:stab?'flinch':'reel',age:19,male:true,outfit:stab?OUT(0x3a3a46,0x1f1f2a,0x2a2a38):OUT(0x7a8aa8,0x3a3f52)});
    o.npcs[o.npcs.length-1].off=0;
    if(crowd)for(const [x,z,ya,pose,m,out] of[[-3.2,-2.6,.4,'wave',true,OUT(0xc23a3a)],[3.4,-2.8,-.5,'wave',false,OUT(0xf4d03a)],[-1.4,-3.4,0,'idle',true,OUT(0x2a2a32,0x1a1a22,0x2a2a32)],[2.2,-3.4,0,'idle',false,OUT(0x3a3a52)]])addNpc(o,x,z,ya,{pose,age:19,male:m,outfit:out});
    /* 골목 잡동사니: 싸우는 두 사람과 카메라 사이(가운데)는 비워 둔다 */
    for(const [x,z,s] of[[-6.4,.4,1],[-5.6,1.1,.7],[6,-.6,.9],[6.8,.2,.7],[-7.2,-.6,.8]]){const b=B(.9*s,.6*s,.8*s,0x1a1a20,x,.3*s,z,{ns:true});B(.3*s,.18*s,.3*s,0x26262e,x,.69*s,z,{ns:true})}
    for(const [x,z,c] of[[5,-1.1,0x8a3a2a],[-4.8,-1,0x2a5a8a]]){B(.72,1.1,.72,c,x,.55,z);B(.78,.08,.78,0x22222a,x,.86,z,{ns:true});B(.78,.08,.78,0x22222a,x,.26,z,{ns:true})}
    for(let i=0;i<3;i++)B(1,.24,1,0x17171b,8,.12+i*.25,1.4,{ns:true});
    B(1.3,.9,.9,0xb89060,-7.4,.45,1.8);B(.9,.6,.7,0xc8a070,-7.3,1.2,1.8);
    for(const [x,z] of[[-2.6,2.6],[3.2,1.6],[.6,4.2]])B(1,.02,1,0x2a2a30,x,.02,z,{ns:true});
    for(let i=0;i<22;i++)B(.2,.02,.14,[0xd8d0c0,0x8a6a4a,0x6a7a5a][i%3],-6+((i*37)%120)/10,.02,-.9+((i*53)%60)/10,{ns:true});
    for(const x of[-5.6,5.8]){B(.14,2.6,.14,0x4a4e58,x,1.3,-1.4,{ns:true});glow(.3,.3,.3,0xffb060,x,2.75,-1.4,root)}
    const per=stab?2:1.6,peak=stab?.125:.11;
    o.tick=T=>{
      const k=(T%per)/per,on=Math.abs(k-peak)<.05;
      star.visible=on;if(on){const s=1+(1-Math.abs(k-peak)/.05)*1.4;star.scale.set(s,s,1);star.rotation.z=T*3;star.position.x=stab?.1:0}
      txt.visible=k>peak-.03&&k<peak+.2;if(txt.visible){txt.material.opacity=Math.max(0,1-(k-peak)/.2);txt.position.y=2.5+(k-peak)*1.2}
      const f=Math.sin(T*13)>-.85;setC(lamp,f?0xfff2b0:0x6a5a30);L1.intensity=(stab?1.4:1)*(f?1:.35);st(T)};
    return o}
  build('fight_hit',false,true);
  build('fight_stab',true,false);
})();
