/* ===== 직업 루트 장면: 🏥 수술실 · 🚑 응급실 · 💇 헤어쇼 =====
 * 수술실은 몸이 드러나지 않는다: 녹색 수술포가 덮인 수술대, 무영등, 모니터, 마스크와 수술복의 의료진만 보여 준다.
 * 응급실은 구급차가 닿는 입구와 커튼 베드, 헤어쇼는 런웨이와 객석, 스포트라이트. */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:cap||null});
  const SCRUB=(c)=>OUT(c||0x4a9a8a,c||0x4a9a8a,null,c||0x4a9a8a);
  /* 🏥 수술실 */
  (function(){
    const {root,B,o}=homeScene('op_room',14,10,5,0xd8ece6,0xe4f2ee,0xb8d8d0,'tile',null,{stand:{x:0,y:0,z:1.6,yaw:Math.PI},sit:{x:0,y:0,z:1.6,yaw:Math.PI}},{pos:[6.4,5,6.8],look:[0,1.3,-.4]},{hemi:.9,sun:.3},0xe8f4f0);
    B(1.4,.12,3.4,0xcfd6da,0,.95,-.6);B(1.5,.06,3.5,0x3a9a7a,0,1.03,-.6,{ns:true});B(.3,.95,.3,0x9aa4aa,0,.48,-.6,{ns:true});B(1.2,.1,1.2,0x9aa4aa,0,.06,-.6,{ns:true});   // 수술대와 녹색 수술포(몸은 보이지 않는다)
    for(const x of[-.6,.6]){meshIn(root,cylOf(.9,.9,.12,24),0xf4f6f8,x,4,-.6,false);glow(1.4,.05,1.4,0xfff8e8,x,3.9,-.6,root);B(.06,1.6,.06,0x888,x,4.8,-.6,{ns:true})}   // 무영등
    for(const [x,z] of[[-3.4,-3.8],[3.2,-3.8]]){B(1.2,.9,.12,0x15151a,x,2,z);canvasPlane(1.1,.8,110,80,(c,w,h)=>{c.fillStyle='#02100a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let i=0;i<w;i+=2){const y=h*.5+(i%40<6?-26:0)+Math.sin(i*.2)*3;i?c.lineTo(i,y):c.moveTo(i,y)}c.stroke()},root,x,2,z+.08)}   // 모니터
    B(1.6,.1,.8,0xe8eaee,-3.2,1.1,1.2);for(let i=0;i<6;i++)B(.5,.04,.06,0xc8ccd2,-3.7+i*.18,1.17,1.1,{ns:true});   // 기구 트레이
    B(3,2,.12,0xf0f4f4,0,2.6,-4.95);canvasPlane(2.6,.5,260,50,(c,w,h)=>{c.fillStyle='#f0f4f4';c.fillRect(0,0,w,h);c.fillStyle='#3a9a7a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수술실 3',w/2,h/2)},root,0,3.4,-4.88);
    const L=new THREE.PointLight(0xfff8f0,1.1,22);L.position.set(0,4,-.6);root.add(L);
    addNpc(o,-1.6,-.6,Math.PI/2,{job:'의사',pose:'stir',age:44,male:true,outfit:SCRUB()});addNpc(o,1.6,-.6,-Math.PI/2,{pose:'idle',age:38,male:false,outfit:SCRUB(0x3a6aa8)});addNpc(o,0,-2.8,0,{pose:'idle',age:31,male:false,outfit:SCRUB(0x4a9a8a)});addNpc(o,-3.2,.4,.6,{pose:'idle',age:28,male:false,outfit:SCRUB(0x8a6aaa)});
    o.tick=T=>{L.intensity=1.05+Math.sin(T*2)*.04};
  })();
  /* 🚑 응급실 */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,40,26,0xe4e8ec,0,'tile');B(18,.2,12,0xdfe6ea,0,.0,0,{ns:true});
    B(18,4.2,.4,0xe8f0f4,0,2.1,-6);B(.4,4.2,12,0xe8f0f4,-9,2.1,0);B(.4,4.2,12,0xe8f0f4,9,2.1,0);
    canvasPlane(4,.9,400,90,(c,w,h)=>{c.fillStyle='#cc2a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 50px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('응급실  EMERGENCY',w/2,h/2)},root,0,3.5,-5.78);
    for(const x of[-5.4,-2,1.4]){B(1.2,.5,2.2,0xf4f4f6,x,.5,-3.6);B(1.0,.2,1.9,0x6aaad8,x,.85,-3.6,{ns:true});B(.7,.14,.4,0xffffff,x,.98,-4.4,{ns:true});B(.08,2.4,.08,0x888,x+.8,1.6,-4.4,{ns:true});B(.3,.4,.06,0xbfe8ff,x+.8,2.5,-4.4,{ns:true});B(2.6,.08,.08,0xc8d0d4,x,3.2,-2.4,{ns:true});B(2.4,1.8,.04,0xa8d8c8,x,2.3,-2.4,{ns:true})}   // 베드 · 링거 · 커튼
    B(4,1,1.2,0xdfe6ea,5.4,.5,-3.4);B(4.2,.1,1.3,0x3a7aa8,5.4,1.05,-3.4,{ns:true});B(.8,.5,.1,0x15151a,6.2,1.5,-3.6,{ns:true});glow(.7,.4,.02,0x7bdcff,6.2,1.52,-3.55,root);   // 간호사 데스크
    const amb=new THREE.Group();amb.position.set(0,0,9);root.add(amb);box(6.4,2.4,2.8,0xf6f6f6,0,1.5,0,amb);box(2.2,2,2.7,0xf6f6f6,4,1.3,0,amb);box(6.4,.3,2.82,0xcc2a2a,0,1.2,0,amb,{ns:true});for(const x of[-2.4,2.4,4.2])for(const z of[-1.4,1.4]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.3,16),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(x,.5,z);amb.add(w)}
    const r1=glow(.6,.16,.45,0xff2b2b,1.2,2.8,0,amb),b1=glow(.6,.16,.45,0x2b6aff,2.4,2.8,0,amb);
    const o=regScene('er_ward',{root,cx,spots:{stand:{x:-.2,y:0,z:-.4,yaw:Math.PI},sit:{x:-.2,y:0,z:-.4,yaw:Math.PI}},cam:{pos:[6.2,4.6,6.8],look:[0,1.2,-2.4]},env:{hemi:.9,sun:.3},bg:0xdde8f0});
    const L=new THREE.PointLight(0xfff8f0,1,24);L.position.set(0,3.8,-1);root.add(L);
    addNpc(o,0,0,0,{job:'간호사',path:[[-6,1.4],[6,1.4],[6,2.4],[-6,2.4]],sp:2.4,d:3,age:27,male:false,outfit:OUT(0xf4a8c0,0xf4a8c0)});
    addNpc(o,2.4,-1.4,-.5,{job:'의사',pose:'idle',age:41,male:true,outfit:OUT(0xffffff,0x2a2a38,0xffffff)});addNpc(o,-3.8,-2.2,.4,{job:'간호사',tint:true,pose:'idle',age:30,male:false,outfit:OUT(0x6aaad8,0x6aaad8)});
    addNpc(o,-5.4,-3.6,Math.PI/2,{pose:'sleep',y:1.0,age:60,male:true});
    addNpc(o,5.4,-2.2,Math.PI,{job:'간호사',tint:true,pose:'typing',age:34,male:false,outfit:OUT(0xf4a8c0,0xf4a8c0)});
    o.tick=T=>{setC(r1,Math.sin(T*8)>0?0xff2b2b:0x551111);setC(b1,Math.sin(T*8)>0?0x112255:0x2b6aff)};
  })();
  /* 💇 헤어쇼 */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,50,36,0x1a1622,0,'asphalt');
    B(16,.5,3.2,0xf4f0f4,0,.25,-1);B(16,.1,.3,0xff8ac0,0,.55,.5,{ns:true});   // 런웨이
    B(18,.3,.3,0x666a76,0,5.6,-4);for(const x of[-8.8,8.8])B(.3,5.6,.3,0x555a66,x,2.8,-4,{ns:true});
    const lamps=[];for(let i=0;i<8;i++)lamps.push([glow(.5,.5,.5,[0xff6aa8,0x6ad8ff,0xffe08a,0xb06aff][i%4],-7+i*2,5.3,-4,root),[0xff6aa8,0x6ad8ff,0xffe08a,0xb06aff][i%4]]);
    const scr=canvasPlane(10,4,600,240,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a0a38');g.addColorStop(1,'#ff5a9a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('HAIR COLLECTION',w/2,h*.45);c.font="30px 'Malgun Gothic',sans-serif";c.fillText('헤어 쇼 · 올해의 스타일',w/2,h*.72)},root,0,3.2,-5.3);
    for(let r=0;r<3;r++)for(const s of[-1,1]){for(let i=0;i<4;i++)B(.7,.1,.6,0x8a6aaa,s*(5.4+r*1.4),.5,-2.4+i*1.1)}   // 객석
    const o=regScene('hair_show',{root,cx,spots:{stand:{x:0,y:.5,z:-.4,yaw:Math.PI},sit:{x:0,y:.5,z:-.4,yaw:Math.PI}},cam:{pos:[0,3.4,9.4],look:[0,1.8,-2]},env:{hemi:.55,sun:.1},bg:0x120a1c});
    const spots=[0xff6aa8,0x6ad8ff,0xffe08a].map((c,i)=>{const l=new THREE.PointLight(c,1.3,22);l.position.set(-4+i*4,5,-1);root.add(l);return l});
    const MODELS=[['bun',0xffb0d0],['afro',0x2b1d14],['twinbun',0x8ac8f0],['pixie',0xf08ab8],['mohawk',0x9a6ad8],['hippie',0xe8c868]];
    const D=(t,b)=>({top:t,bottom:b||0x15151c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    MODELS.forEach(([st,hc],i)=>addNpc(o,0,0,0,{path:[[-7.4,.6],[7.4,.6],[7.4,-2.4],[-7.4,-2.4]],sp:.9,d:i*5.2,age:22,male:i%3===1,hair:hc,look:{style:st,hair:hc},outfit:D([0xf4f0e0,0xe85a6a,0x2a2a32,0x6ad8ff,0xffd23f,0x7aff9a][i],0x15151c)}));
    for(const s of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<3;i++)addNpc(o,s*(5.4+r*1.4),-2.4+i*1.1+.1,s>0?Math.PI/2+.2:-Math.PI/2-.2,{pose:'clap',y:.45,age:22+i*4,male:(r+i)%2===0,outfit:D([0xff9ac8,0x6a8ad8,0xe8c868][r%3])});
    o.tick=T=>{lamps.forEach(([m,c],i)=>setC(m,Math.sin(T*4+i)>-.2?c:0x333344));spots.forEach((l,i)=>{l.intensity=.8+Math.abs(Math.sin(T*2+i*2))*1.2;l.position.x=Math.sin(T*.7+i*2)*5})};
  })();
})();
