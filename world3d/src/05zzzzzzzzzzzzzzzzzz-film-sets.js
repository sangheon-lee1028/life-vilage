/* ===== 영화감독 장르 촬영 세트: 전쟁 영화 세트 · 로맨스 영화 세트 ===== */
(function(){
  const PI=Math.PI;
  const OUT=(t,b)=>({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a,cap:null});
  const SOL=()=>({top:0x5a6a3a,bottom:0x4a5a30,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2218,cap:0x4a5a30});
  const mk=(root)=>{const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};return {M}};
  /* 💥 전쟁 영화 세트: 참호, 모래주머니, 철조망, 부서진 탱크, 연기, 폭발 섬광, 크레인 카메라 */
  (function(){
    const {root,B,o}=homeScene('war_set',18,12,6,0x6a5a3a,0x8a8a7a,0x4a4a3a,'concrete',null,{stand:{x:1.4,y:0,z:2.0,yaw:PI},sit:{x:1.4,y:0,z:2.0,yaw:PI}},{pos:[10.5,6.2,9.6],look:[0,1.2,-1.0]},{hemi:.85,sun:.55},0xb8c0c8);
    const {M}=mk(root);
    B(17,.1,11,0x7a6a44,0,.06,0,{ns:true});   // 흙바닥
    for(let i=0;i<12;i++)B(1.1,.5,.6,0xb8a878,-6.5+i*1.15,.3,-1.6+Math.sin(i)*.15);   // 모래주머니 벽
    for(let i=0;i<10;i++)B(1.1,.5,.6,0xc0b080,-5.8+i*1.15,.8,-1.6+Math.sin(i*2)*.1);
    for(let i=0;i<6;i++){B(.06,1.2,.06,0x5a5a5a,-6+i*2.4,.7,1.6,{ns:true});B(2.4,.04,.04,0x9a9a9a,-4.8+i*2.4,1.1,1.6,{ns:true});B(2.4,.04,.04,0x9a9a9a,-4.8+i*2.4,.7,1.6,{ns:true})}   // 철조망
    /* 부서진 탱크 */
    B(4,.9,2,0x4a5a3a,-5,.7,-4);B(2,.7,1.6,0x4a5a3a,-5.2,1.5,-4);const gun=B(2.6,.2,.2,0x3a4a2a,-3.4,1.7,-4,{ns:true});gun.rotation.z=.18;
    B(.5,.5,.5,0x1a1a1a,-6.4,1.2,-4,{ns:true});
    /* 폐건물 벽 + 불탄 흔적 */
    B(4,3.4,.4,0x8a8478,4.8,1.7,-5);B(1.6,2,.4,0x1a1612,4.8,2.2,-4.8,{ns:true});B(2,1.2,.4,0x7a7468,7.2,.6,-5);
    /* 연기 (올라가며 사라짐) */
    const sm=[];for(let i=0;i<8;i++){const m=M(new THREE.SphereGeometry(.6,10,8),0x6a6a70,-2+i*.2,1,-3.4,0,.55);sm.push(m)}
    /* 폭발 섬광 */
    const fl=new THREE.PointLight(0xffa030,0,14);fl.position.set(0,2,-3.6);root.add(fl);const orb=M(new THREE.SphereGeometry(.9,12,10),0xffb040,0,1.4,-3.6,0xff8a20,.0);
    o.tick=(T)=>{sm.forEach((m,i)=>{const ph=(T*.35+i*.13)%1;m.position.y=1+ph*4;m.position.x=-2+i*.2+Math.sin(T+i)*.4;m.scale.setScalar(.6+ph*1.6);m.material.opacity=.55*(1-ph)});
      const c=(T%6);const on=c<.35;fl.intensity=on?3.4*(1-c/.35):0;orb.material.opacity=on?.9*(1-c/.35):0;orb.scale.setScalar(.8+c*3)};
    /* 촬영 장비: 크레인 카메라 + 레일 + 조명 */
    B(.3,2.6,.3,0x2a2a2a,-8,1.3,-4.6,{ns:true});B(.9,.7,.7,0x111,-7.2,2.7,-4.2,{ns:true});B(.4,.4,.5,0x2a2a2a,-6.8,2.7,-4.2,{ns:true});
    
    for(const x of[-6.5,6.5]){B(.1,4,.1,0x333,x,2,3,{ns:true});B(1.1,.7,.4,0x222,x,4.1,3,{ns:true});glow(1,.6,.05,0xfff4d8,x,4.1,3.22,root)}
    /* 사람들: 군복 배우, 감독 의자 */
    addNpc(o,-1.2,-.6,.3,{pose:'idle',age:25,male:true,outfit:SOL()});addNpc(o,.2,-.4,-.3,{pose:'idle',age:27,male:true,outfit:SOL()});addNpc(o,2.4,-.9,PI,{pose:'idle',age:30,male:true,outfit:SOL()});
    addNpc(o,4.4,1.0,PI,{pose:'wave',age:36,male:false,outfit:OUT(0x2a2a38,0x1a1a22)});
    B(.5,.6,.5,0x2a2a2a,3.4,.3,2.6);B(.5,.9,.1,0x2a2a2a,3.4,.9,2.8,{ns:true});
  })();
  /* 🌸 로맨스 영화 세트: 벚꽃 거리 세트, 가로등, 벤치, 리플렉터, 레일 카메라, 흩날리는 꽃잎 */
  (function(){
    const {root,B,o}=homeScene('romance_set',16,11,5.4,0xb8b4ac,0xf4e8ec,0xd0c4c8,'wood',null,{stand:{x:1.2,y:0,z:1.8,yaw:PI},sit:{x:1.2,y:0,z:1.8,yaw:PI}},{pos:[9.6,5.8,9.2],look:[0,1.3,-1.0]},{hemi:.95,sun:.5},0xf8e8ee);
    const {M}=mk(root);
    /* 배경 건물 세트(카페 파사드) */
    B(7,3.6,.3,0xe8d8c8,-3.4,1.8,-4.9);B(2,2,.1,0x9ac8e8,-3.4,1.8,-4.7,{ns:true});B(2.4,.3,.5,0xc87a5a,-3.4,3.2,-4.6,{ns:true});B(1.1,2.2,.1,0x7a4a2a,-5.6,1.1,-4.7,{ns:true});
    canvasPlane(1.8,.5,180,50,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c84a6a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('봄날 카페',w/2,h/2)},root,-3.4,3.5,-4.4);
    /* 벚꽃나무 */
    for(const [x,z] of[[3.6,-3.6],[6,-2.4],[-7,-1.6]]){B(.4,2.6,.4,0x5a3a2a,x,1.3,z,{ns:true});for(let k=0;k<5;k++)M(new THREE.SphereGeometry(1.2-k*.05,10,8),0xf8b8cc,x+Math.sin(k*2)*.9,3.0+Math.cos(k)*.4,z+Math.cos(k*2)*.7,0x3a1a24)}
    /* 가로등 + 벤치 */
    B(.1,3.2,.1,0x2a2a2a,.2,1.6,-3.2,{ns:true});glow(.5,.5,.1,0xfff0c0,.2,3.3,-3.2,root);B(2,.14,.7,0x7a5a3a,2,.55,-3.0);B(2,.7,.12,0x7a5a3a,2,1,-3.3,{ns:true});
    /* 리플렉터 + 조명 + 레일 카메라 */
    for(const x of[-1.4,3.4]){B(.06,1.6,.06,0x333,x,.8,1.0,{ns:true});B(1.3,1.5,.05,0xe8e8ee,x,1.8,.8,{ns:true}).rotation.y=x<0?.5:-.5}
    B(.12,.12,7,0x555,.8,.15,2.4,{ns:true}).rotation.y=PI/2;B(1,.3,1,0x2a2a2a,0,.3,2.4,{ns:true});B(.1,1.2,.1,0x222,0,1,2.4,{ns:true});B(.8,.6,.6,0x111,0,1.8,2.4,{ns:true});
    for(const x of[-5.4,6]){B(.1,4,.1,0x333,x,2,2.6,{ns:true});B(1,.7,.4,0x222,x,4.1,2.6,{ns:true});glow(.9,.6,.05,0xffe8d8,x,4.1,2.82,root)}
    /* 우산 쓴 주연 커플 */
    M(new THREE.ConeGeometry(.9,.4,16),0xd8506a,-.2,2.55,-1.1);B(.04,1.1,.04,0x3a2a2a,-.2,2.0,-1.1,{ns:true});
    addNpc(o,-.5,-1.1,0,{pose:'idle',age:27,male:false,outfit:OUT(0xf8d0dc,0x6a5a7a)});addNpc(o,.2,-1.1,PI,{pose:'idle',age:30,male:true,outfit:OUT(0x6a7a9a,0x3a3a4a)});
    addNpc(o,3.8,1.4,PI,{pose:'wave',age:38,male:true,outfit:OUT(0x2a2a38,0x1a1a22)});addNpc(o,-2.6,.4,.5,{pose:'idle',age:24,male:false,outfit:OUT(0xe8e8ee,0x3a3a3a)});
    B(.5,.6,.5,0x2a2a2a,3.0,.3,1.4);
    /* 흩날리는 꽃잎 */
    const pet=[];for(let i=0;i<50;i++){const m=M(new THREE.BoxGeometry(.1,.02,.07),0xffc8d8,(Math.random()-.5)*14,Math.random()*4.5,(Math.random()-.5)*8-1,0x3a1a24);m.userData.s=.3+Math.random()*.5;m.userData.ph=Math.random()*6;pet.push(m)}
    o.tick=(T)=>{for(const m of pet){m.position.y-=.012*m.userData.s;m.position.x+=Math.sin(T*1.3+m.userData.ph)*.008;m.rotation.x+=.03;if(m.position.y<.1)m.position.y=4.6}};
  })();
})();
