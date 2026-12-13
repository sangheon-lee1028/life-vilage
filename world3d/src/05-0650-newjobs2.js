/* ===== 새 장면 3곳: 🎬 영화 촬영장 · 📺 방송 스튜디오 · 🚢 해양 탐사선 갑판 ===== */
(function(){
  const CL=(c,j)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* ===== 🎬 촬영장: 돌리 카메라 · 조명 스탠드 · 붐 마이크 · 세트 골목 · 감독 의자 ===== */
  (function(){
    const {root,B,o}=homeScene('film_set',24,16,9,0x2a2a32,0x1c1c24,0x14141a,'concrete',null,{stand:{x:1,y:0,z:1.6,yaw:Math.PI},sit:{x:1,y:0,z:1.6,yaw:Math.PI}},{pos:[8,4.8,11],look:[0,1.8,-2.5]},{hemi:.85,sun:.25},0x101016);
    B(15,6.4,.3,0x6a4a3a,-1,3.2,-6.8);for(let i=0;i<4;i++)for(let k=0;k<2;k++)B(1.6,1.8,.1,0xffe8a0,-7+i*3.6,2.4+k*2.4,-6.6,{ns:true});
    B(2.6,3.2,.2,0x3a5a8a,6,1.6,-6.6,{ns:true});B(.4,.2,.1,0xffd23f,5.2,1.7,-6.4,{ns:true});
    canvasPlane(3.4,.9,340,90,(c,w,h)=>{c.fillStyle='#12121a';c.fillRect(0,0,w,h);c.fillStyle='#ff4a8a';c.shadowColor='#ff4a8a';c.shadowBlur=14;c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('CINEMA',w/2,h/2)},root,-2,5.6,-6.55);
    B(.2,.1,10,0x666,-3.4,.08,-1,{ns:true});B(.2,.1,10,0x666,-1.8,.08,-1,{ns:true});
    const cam=new THREE.Group();cam.position.set(-2.6,0,-1);root.add(cam);box(1.4,.4,1,0x3a3a42,0,.45,0,cam);box(.14,.9,.14,0x555,0,.9,0,cam,{ns:true});box(.7,.6,1.2,0x15151a,0,1.6,.1,cam);box(.34,.34,.6,0x15151a,0,1.6,.85,cam,{ns:true});const tally=glow(.12,.12,.12,0xff3a3a,.3,1.95,-.3,cam);
    const lamps=[];for(const [x,z] of[[-7,1],[7,0],[0,4],[-4,-3.5]]){B(.1,3.8,.1,0x333,x,1.9,z,{ns:true});B(1.1,.8,.3,0x15151a,x,4,z,{ns:true});lamps.push(glow(1,.7,.1,0xfff4d0,x,4,z+.2,root))}
    B(.06,.06,4,0x222,2,3.7,-1.5,{ns:true});B(.34,.34,.55,0x555,2,3.65,.5,{ns:true});B(.06,2.2,.06,0x333,2,1.1,-1.5,{ns:true});
    B(.8,.5,.06,0x15151a,4.2,1.15,1.4,{ns:true});B(.8,.14,.06,0xf4f4f4,4.2,1.5,1.45,{ns:true});
    B(.8,.1,.7,0x3a2a1a,-6.5,.9,2.4,{ns:true});B(.8,.8,.06,0xc83a3a,-6.5,1.3,2.05,{ns:true});for(const dx of[-.35,.35])B(.06,.9,.06,0x333,-6.5+dx,.45,2.4,{ns:true});
    B(1.6,1,.1,0x15151a,-5,1.7,3.9,{ns:true});glow(1.4,.8,.04,0x4ab8ff,-5,1.7,3.96,root);
    for(let i=0;i<6;i++)B(.5,.5,.5,[0x3a3a42,0x5a4a3a][i%2],5+i*.2,.25+Math.floor(i/3)*.5,-4.8,{ns:true});
    addNpc(o,-2.6,-2.1,0,{pose:'film',age:38,male:true,outfit:CL(0x3a3a42)});addNpc(o,1.2,-1,Math.PI*.9,{pose:'idle',age:42,male:true,outfit:CL(0x2a4a6a,0x2a4a6a)});
    addNpc(o,3,-3,Math.PI,{pose:'wave',age:29,male:false,outfit:{top:0xe8a0b8,bottom:0xe8a0b8,jacket:null,tie:null,skirt:true,ribbon:0xcc3a3a,shoe:0xeee,cap:null}});
    addNpc(o,-6,1.2,Math.PI*.3,{pose:'idle',age:45,male:true,outfit:CL(0xc8b080,0x15151a)});addNpc(o,5,2,Math.PI*1.1,{pose:'clap',age:24,male:false,outfit:CL(0x6a8aa8)});
    o.tick=T=>{setC(tally,Math.sin(T*3)>0?0xff3a3a:0x5a1a1a);lamps.forEach((m,i)=>setC(m,Math.sin(T*1.3+i*2)>-.8?0xfff4d0:0xa89a70));cam.position.x=-2.6+Math.sin(T*.4)*.6};
  })();
  /* ===== 📺 방송 스튜디오: LED 벽 · 소파 토크 세트 · 카메라 · 방청객 ===== */
  (function(){
    const {root,B,o}=homeScene('tv_studio',24,16,8.5,0x24203a,0x1a1630,0x100e20,'carpet',null,{stand:{x:1.6,y:.3,z:-.6,yaw:Math.PI},sit:{x:1.6,y:.3,z:-.6,yaw:Math.PI}},{pos:[2,5.6,15],look:[0,3,-4]},{hemi:.85,sun:.2},0x0a0818);
    B(20,.4,8,0x3a2a5a,0,.2,-4.2);B(20.2,.06,8.2,0xe8d8ff,0,.43,-4.2,{ns:true});
    canvasPlane(15,4.6,900,276,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a1a6a');g.addColorStop(.5,'#ff4a9a');g.addColorStop(1,'#2a6aff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<14;i++)c.fillRect(i*66,0,28,h);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=18;c.font="bold 96px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('ON AIR',w/2,h/2)},root,0,4.6,-7.7);
    B(4.4,.6,1.4,0xf4e8f8,-4,.8,-3.2);B(4.4,1.1,.4,0xf4e8f8,-4,1.3,-3.8);B(2.6,.5,1.2,0xcc3a6a,1.6,.8,-3.2);B(2.6,.9,.3,0xcc3a6a,1.6,1.2,-3.7);B(1.6,.1,1.6,0x3a3a42,-1.2,.85,-2.2);
    const tl=[];for(const x of[-7,7]){const c=new THREE.Group();c.position.set(x,.43,2.4);c.rotation.y=x<0?-.4:.4;root.add(c);box(.14,1.2,.14,0x333,0,.9,0,c,{ns:true});box(.9,.7,1.3,0x15151a,0,1.8,0,c);box(.5,.5,.5,0x15151a,0,1.8,.8,c,{ns:true});tl.push(glow(.12,.12,.12,0xff3a3a,.3,2.2,-.3,c))}
    for(let i=0;i<10;i++)glow(.5,.3,.2,[0xff8ac8,0x8ad8ff,0xffd23f][i%3],-9+i*2,7.6,-6,root);
    for(let r=0;r<3;r++)for(const x of[-10.5,-9,9,10.5])B(1.3,.5,.9,0x4a3a6a,x,.3+r*.4,.4+r*1.6,{ns:true});
    for(let r=0;r<3;r++)for(const x of[-10.5,-9,9,10.5]){const i=Math.round(x+10);addNpc(o,x,.9+r*1.6,x<0?.6:-.6,{pose:(i+r)%2?'clap':'wave',y:.5+r*.4,age:20+((i*7+r*3)%30),male:(i+r)%2===0,outfit:CL([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])})}
    addNpc(o,-4,-3,Math.PI,{pose:'sit',age:37,male:true,outfit:CL(0x2a2a32,0x2a2a32)});addNpc(o,-5.6,-3,Math.PI,{pose:'sit',age:30,male:false,outfit:CL(0xe8a0b8)});
    const L=[0xff4a9a,0x4a8aff,0xffd23f].map((c,i)=>{const l=new THREE.PointLight(c,1,22);l.position.set(-5+i*5,6.5,-2);root.add(l);return l});
    o.tick=T=>{L.forEach((l,i)=>l.intensity=.8+Math.abs(Math.sin(T*1.8+i*2))*.8);tl.forEach(m=>setC(m,Math.sin(T*2.5)>0?0xff3a3a:0x5a1a1a))};
  })();
  /* ===== 🚢 해양 탐사선 갑판: 바다 · 크레인 · 주황색 잠수정 · 갈매기 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,260,260,0x2a78c8);
    const wv=[];for(let i=0;i<40;i++)wv.push(B(3+(i%3),.06,.5,0xcfe8ff,-40+(i*13)%80,.03,-30+(i*7)%70,{ns:true}));
    B(16,1.2,9,0x4a5a6a,0,.6,0);B(15.6,.2,8.6,0xb08a5a,0,1.3,0,{ns:true});B(5,3.6,5,0xf4f4f6,-5.5,3,-1.2);B(5.2,.3,5.2,0xcc3a3a,-5.5,4.9,-1.2);for(let i=0;i<4;i++)glow(.9,.7,.05,0x9fd3f2,-7.4+i*1.1,3.6,1.34,root);
    B(.3,5.4,.3,0x888,-3,3.5,-1.2);for(const [x,z] of[[8,-4.2],[8,4.2],[-8,4.2],[-8,-4.2]])B(.12,.9,.12,0xf4f4f6,x,1.8,z,{ns:true});B(16,.1,.1,0xf4f4f6,0,2.2,4.3,{ns:true});B(16,.1,.1,0xf4f4f6,0,2.2,-4.3,{ns:true});
    const crane=new THREE.Group();crane.position.set(5.6,1.4,-2.6);root.add(crane);box(.5,6,.5,0xe8a838,0,3,0,crane);box(.4,.4,6,0xe8a838,0,6,2.6,crane,{ns:true});const hook=box(.14,2,.14,0x333,0,4.8,5,crane,{ns:true});
    const sub=new THREE.Group();sub.position.set(1.6,1.4,2.2);root.add(sub);box(3,1.4,1.8,0xff8a2a,0,.9,0,sub);box(1,.8,1.2,0xff8a2a,0,1.9,0,sub);box(.9,.8,.1,0x8ad8ff,1.52,1,0,sub,{ns:true});box(1.8,.14,.14,0x555,0,.18,.6,sub,{ns:true});box(1.8,.14,.14,0x555,0,.18,-.6,sub,{ns:true});
    for(let i=0;i<8;i++){B(.5,.5,.5,[0xcc3a3a,0x3a8ae8,0xf4f4f6][i%3],-1+i*.3,1.7+Math.floor(i/4)*.5,-3.2,{ns:true})}
    const gulls=[];for(let i=0;i<7;i++){const g=new THREE.Group();root.add(g);box(.5,.18,.2,0xf4f4f6,0,0,0,g,{ns:true});box(.9,.04,.3,0xf4f4f6,0,.08,0,g,{ns:true});gulls.push(g)}
    const o=regScene('ocean_deck',{root,cx,spots:{stand:{x:3,y:1.4,z:2.8,yaw:Math.PI},sit:{x:3,y:1.4,z:2.8,yaw:Math.PI}},cam:{pos:[9,5,13],look:[0,2.4,-1]},env:{hemi:1,sun:.9},bg:0x9ad8ff});
    const DS=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8a838});
    addNpc(o,-1,2.4,Math.PI,{job:'해양 탐사원',tint:true,pose:'idle',age:44,male:true,outfit:DS(0xff8a2a),y:1.4});addNpc(o,5.4,1,Math.PI*1.3,{job:'해양 탐사원',tint:true,pose:'wave',age:31,male:false,outfit:DS(0x3a8ae8),y:1.4});addNpc(o,.6,-1.6,Math.PI*.2,{job:'해양 탐사원',tint:true,pose:'idle',age:27,male:true,outfit:DS(0xf4f4f6),y:1.4});
    o.tick=T=>{wv.forEach((m,i)=>{m.position.x+=.01;if(m.position.x>40)m.position.x=-40;m.position.y=.03+Math.abs(Math.sin(T+i))*.05});root.position.y=Math.sin(T*.8)*.06;hook.position.y=4.8+Math.sin(T*.9)*.3;gulls.forEach((g,i)=>{const a=T*.5+i*.9;g.position.set(Math.cos(a)*14,9+Math.sin(a*2)*.6+i%3,Math.sin(a)*8-6);g.rotation.y=-a;g.rotation.z=Math.sin(T*6+i)*.3})};
  })();
})();
