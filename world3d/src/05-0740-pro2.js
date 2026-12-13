/* ===== 장면 3곳: 🤝 외교 회담장 · 🎤 기자회견장 · 🚀 스타트업 데모데이 ===== */
(function(){
  const CL=(c,j,sk)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:null});
  const SUIT=(c,t)=>({top:0xf4f0e8,bottom:c||0x2a2a32,jacket:c||0x2a2a32,tie:t||0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* ===== 🤝 회담장: 긴 테이블 · 양국 국기 · 통역석 · 카메라 ===== */
  (function(){
    const {root,B,o}=homeScene('negotiation',26,18,8,0x3a2a1c,0x6a5a4a,0x2a2018,'wood',null,{stand:{x:0,y:0,z:1.2,yaw:Math.PI},sit:{x:0,y:0,z:1.2,yaw:Math.PI}},{pos:[7,4.4,11],look:[0,1.9,-2.6]},{hemi:.9,sun:.3},0x1a1410);
    B(10,.2,2.8,0x5a3a22,0,1.1,-2.4);B(10.2,.06,3,0x7a5232,0,1.22,-2.4,{ns:true});for(const x of[-4.4,4.4]){B(.3,1.1,2.4,0x3a2412,x,.55,-2.4)}
    for(const [x,c] of[[-1.2,0xcc3a3a],[1.2,0x3a8ae8]]){B(.9,.02,.6,0xf4f4f4,x,1.26,-2.4,{ns:true});B(.04,.22,.04,0x555,x,1.38,-2.4,{ns:true});B(.34,.2,.04,c,x,1.52,-2.4,{ns:true})}
    for(const sx of[-1,1]){B(.1,5.6,.1,0xcccccc,sx*5.6,3.4,-8.3,{ns:true});B(3,1.9,.05,sx<0?0xcc3a3a:0x3a8ae8,sx*5.6+(sx<0?1.5:-1.5),6,-8.3,{ns:true});for(let k=0;k<5;k++)B(3.2,.14,.04,[0xffffff,0xffd23f,0x15151a][k%3],sx*5.6+(sx<0?1.6:-1.6),5.2+k*.34,-8.28,{ns:true})}
    canvasPlane(5,1.4,500,140,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('양자 정상회담',w/2,h/2)},root,0,6.4,-8.3);
    B(1.4,.9,.8,0x3a3e48,-7.5,.45,-3);B(1.4,.9,.8,0x3a3e48,7.5,.45,-3);
    const fl=[];
    const D=SUIT(0x2a2a32,0x8a1a2a),D2=SUIT(0x1a2a4a,0x3a8ae8);
    [[-3.4,Math.PI*0],[-1.2,0],[1.2,0],[3.4,0]].forEach(([x],i)=>addNpc(o,x,-3.8,0,{pose:'sit',age:44+i*3,male:i%2===0,outfit:i<2?D:D2}));
    [[-3.4],[-1.2],[1.2],[3.4]].forEach(([x],i)=>addNpc(o,x,-1.2,Math.PI,{pose:i===1?'idle':'sit',age:40+i*4,male:i!==2,outfit:i<2?D:D2,y:i===1?0:undefined}));
    addNpc(o,-7.5,-3.8,Math.PI*.5,{pose:'typing',age:30,male:false,outfit:CL(0x6a8aa8)});addNpc(o,7.5,-3.8,-Math.PI*.5,{pose:'typing',age:34,male:true,outfit:CL(0xc8b080)});
    for(const sx of[-1,1]){addNpc(o,sx*10,1,sx<0?Math.PI*.5:-Math.PI*.5,{pose:'film',age:30,male:sx<0,outfit:CL(0x15151a,0x15151a)});fl.push(glow(.5,.5,.5,0xffffff,sx*9,2.2,1,root));fl[fl.length-1].visible=false}
    const chand=[];for(let i=0;i<3;i++){for(let k=0;k<5;k++)chand.push(glow(.4,.4,.4,0xfff0c0,Math.cos(k*1.2)*1.1,7.3,-6+i*4.2+Math.sin(k*1.2)*1.1,root));B(.06,1.6,.06,0x888,0,7.8,-6+i*4.2,{ns:true})}
    const L=new THREE.PointLight(0xfff0d8,1,28);L.position.set(0,6.4,-2);root.add(L);
    o.tick=T=>{fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*3)>.9);chand.forEach((m,i)=>setC(m,Math.sin(T*1.3+i)>-.9?0xfff0c0:0xc8b070))};
  })();
  /* ===== 🎤 기자회견장: 연단 · 마이크 · 기자석 · 플래시 ===== */
  (function(){
    const {root,B,o}=homeScene('press_conf',26,18,8,0x2a2e3a,0x3a3e4a,0x1a1c24,'carpet',null,{stand:{x:0,y:.4,z:-3.4,yaw:Math.PI},sit:{x:0,y:.4,z:-3.4,yaw:Math.PI}},{pos:[0,3.8,11],look:[0,2.2,-5]},{hemi:.85,sun:.2},0x0e1018);
    B(10,.4,4,0x3a3e4a,0,.2,-5.4);B(10.2,.06,4.2,0x8a8e9a,0,.43,-5.4,{ns:true});
    B(1.6,1.2,.7,0x4a3a2a,0,1,-4.4);B(.04,.5,.04,0x333,-.2,1.9,-4.4,{ns:true});B(.04,.5,.04,0x333,.2,1.9,-4.4,{ns:true});for(const x of[-.2,.2])meshIn(root,sphOf(.1),0x15151a,x,2.2,-4.4,false);
    canvasPlane(12,3.4,960,272,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#14234a');g.addColorStop(.5,'#2a4a9a');g.addColorStop(1,'#14234a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=14;c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('기 자 회 견',w/2,h/2)},root,0,5,-7.4);
    for(let r=0;r<4;r++)for(let i=0;i<9;i++)B(.9,.5,.8,0x3a3e4a,-8+i*2,.25+r*.3,1+r*1.6,{ns:true});
    const fl=[];const RC=[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a,0xcc3a3a];
    for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=-7+i*2;addNpc(o,x,1+r*1.6,0,{job:'기자',tint:true,pose:(i+r)%3===0?'film':'typing',y:.5+r*.3,age:26+((i*5+r*3)%24),male:(i+r)%2===0,outfit:CL(RC[(i+r)%6])});if((i+r)%3===0){fl.push(glow(.5,.5,.5,0xffffff,x,2+r*.3,1.4+r*1.6,root));fl[fl.length-1].visible=false}}
    for(let i=0;i<4;i++){B(.5,.4,.3,0x15151a,-6+i*4,2.4,3.4,{ns:true});B(.2,.2,.3,0x555,-6+i*4,2.4,3.6,{ns:true})}
    const L=[0xfff0c0,0x8ab8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.1,24);l.position.set(-4+i*8,6.4,-3);root.add(l);return l});
    o.tick=T=>{fl.forEach((f,i)=>f.visible=Math.sin(T*8+i*2.7)>.9);L.forEach((l,i)=>l.intensity=1+Math.abs(Math.sin(T*1.2+i))*.4)};
  })();
  /* ===== 🚀 데모데이: 무대 · 대형 화면 · 투자자석 · 개발자 팀 ===== */
  (function(){
    const {root,B,o}=homeScene('demo_day',26,18,8.5,0x1a1630,0x241c44,0x0e0a22,'carpet',null,{stand:{x:0,y:.4,z:-3.6,yaw:Math.PI},sit:{x:0,y:.4,z:-3.6,yaw:Math.PI}},{pos:[0,4,12],look:[0,2.4,-5]},{hemi:.85,sun:.2},0x0a0818);
    B(12,.4,5,0x2a2048,0,.2,-5.2);B(12.2,.06,5.2,0xe8e0ff,0,.43,-5.2,{ns:true});
    canvasPlane(13,5.2,910,364,(c,w,h)=>{c.fillStyle='#050a18';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#4a8aff');g.addColorStop(1,'#ff4a9a');c.fillStyle=g;for(let i=0;i<16;i++){const bh=40+i*14+Math.sin(i*1.3)*30;c.fillRect(60+i*34,h-60-bh,22,bh)}c.fillStyle='#7bdcff';c.font="bold 64px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('DEMO DAY',w/2,100);c.fillStyle='#fff';c.font="bold 30px sans-serif";c.fillText('MAU 1,200,000  ▲ 340%',w/2,150)},root,0,5.2,-7.5);
    for(let r=0;r<4;r++)for(let i=0;i<9;i++)B(.9,.5,.8,0x2a2048,-8+i*2,.25+r*.3,1+r*1.6,{ns:true});
    const IV=[0x2a2a32,0x3a4a6a,0xe8a0b8,0x6a8aa8,0xc8b080];
    for(let r=0;r<3;r++)for(let i=0;i<8;i++)addNpc(o,-7+i*2,1+r*1.6,0,{pose:(i+r)%3?'clap':'idle',y:.5+r*.3,age:30+((i*7+r*3)%25),male:(i+r)%2===0,outfit:SUIT(IV[(i+r)%5],0x3a8ae8)});
    const DV=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    [[-4,-4],[-2.4,-6.2],[3.6,-4.4],[5,-6.2]].forEach(([x,z],i)=>addNpc(o,x,z,0,{job:'개발자',tint:true,pose:i%2?'wave':'idle',y:.43,age:26+i*2,male:i%2===0,outfit:DV([0x3a8ae8,0xff6a9a,0x3aaa6a,0xffd23f][i])}));
    const bars=[];for(let i=0;i<20;i++)bars.push(glow(.2,.2,.2,[0x4aff8a,0x4ab8ff,0xffd23f,0xff6a9a][i%4],-9.5+i,7.6,-7.2,root));
    const spots=[0x6ab8ff,0xff6aa8,0xfff0c0].map((c,i)=>{const l=new THREE.PointLight(c,1.2,26);l.position.set(-4+i*4,7,-3);root.add(l);return l});
    const conf=[];for(let i=0;i<50;i++)conf.push(glow(.12,.12,.02,[0x4ab8ff,0xff6a9a,0xffd23f,0xffffff][i%4],rand(-6,6),rand(1,8),rand(-8,4),root));
    o.tick=T=>{bars.forEach((m,i)=>setC(m,Math.sin(T*4-i*.5)>0?[0x4aff8a,0x4ab8ff,0xffd23f,0xff6a9a][i%4]:0x2a2048));spots.forEach((l,i)=>{l.intensity=1+Math.abs(Math.sin(T*1.6+i*2))*.8;l.position.x=Math.sin(T*.7+i*2)*5});conf.forEach((m,i)=>{m.position.y-=.03+(i%4)*.01;if(m.position.y<.5)m.position.y=8})};
  })();
})();
