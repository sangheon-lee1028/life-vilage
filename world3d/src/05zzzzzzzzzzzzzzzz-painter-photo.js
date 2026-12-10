/* ===== 화가·사진작가 갈래 전용 장면: 회화 전시장 · 사진 암실 ===== */
(function(){
  const PI=Math.PI;
  const ART=(t)=>({top:t,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:null});
  /* 🖼️ 회화 전시장: 흰 벽, 액자, 스포트라이트, 벤치, 관람객 */
  (function(){
    const {root,B,o}=homeScene('art_gallery',14,10,4.6,0xe8e4dc,0xf6f4f0,0xb8b4ac,'wood',null,{stand:{x:1.2,y:0,z:1.6,yaw:PI},sit:{x:1.2,y:0,z:1.6,yaw:PI}},{pos:[9,5.6,8.8],look:[0,1.6,-1.2]},{hemi:.95,sun:.45},0xece8e0);
    const frames=[[-4.6,0],[-2.3,1],[0,2],[2.3,3],[4.6,4]];
    for(const [x,i] of frames){
      B(1.7,2.2,.1,0x3a2a1a,x,2.35,-4.55,{ns:true});
      canvasPlane(1.5,2.0,150,200,artCanvas(i+3),root,x,2.35,-4.48);
      B(.5,.12,.06,0xfafafa,x,1.05,-4.5,{ns:true});
      glow(.3,.1,.04,0xfff4c8,x,4.2,-4.2,root);
      const l=new THREE.PointLight(0xfff0cc,.35,5);l.position.set(x,4.1,-3.4);root.add(l);
    }
    /* 이젤 위의 큰 작품 */
    B(.08,2.6,.08,0x7a5a3a,-3.2,1.3,-1.2,{ns:true});B(.08,2.6,.08,0x7a5a3a,-1.8,1.3,-1.2,{ns:true});B(1.7,.08,.5,0x7a5a3a,-2.5,.9,-1.1,{ns:true});
    B(1.5,1.8,.06,0xf4f0e0,-2.5,1.9,-1.3,{ns:true});canvasPlane(1.4,1.7,140,170,artCanvas(7),root,-2.5,1.9,-1.26);
    /* 관람 벤치 / 안내 데스크 */
    B(2.4,.5,.8,0x5a4a3a,2.2,.25,.2);B(1.6,.9,.6,0xf6f4f0,-5.4,.45,2.6);B(.8,.04,.4,0x222,-5.4,.92,2.6,{ns:true});
    for(let i=0;i<5;i++)B(.06,.4,.06,0xd8d4cc,-5.8+i*.2,.2,3.6,{ns:true});
    addNpc(o,-1.2,.8,PI*.5,{pose:'idle',age:42,male:false,outfit:ART(0xc0507a)});
    addNpc(o,2.2,-.2,-PI*.4,{pose:'idle',age:55,male:true,outfit:ART(0x3a5a8a)});
    addNpc(o,-4.2,-1.8,PI*.1,{pose:'idle',age:29,male:false,outfit:ART(0x88b878)});
  })();
  /* 📷 사진 암실: 붉은 안전등, 확대기, 현상 트레이, 빨랫줄에 걸린 인화지 */
  (function(){
    const {root,B,o}=homeScene('darkroom',12,9,4.2,0x2a1a1a,0x3a2222,0x1a1010,'concrete',null,{stand:{x:1.0,y:0,z:1.4,yaw:PI},sit:{x:1.0,y:0,z:1.4,yaw:PI}},{pos:[8,5.2,7.6],look:[0,1.3,-.8]},{hemi:.55,sun:.12},0x1a0e0e);
    const rl=new THREE.PointLight(0xff3a2a,1.1,14);rl.position.set(0,3.6,-1);root.add(rl);
    glow(.5,.28,.12,0xff3a2a,-4.4,3.4,-4.1,root);glow(.5,.28,.12,0xff3a2a,4.4,3.4,-4.1,root);
    /* 현상 작업대 + 트레이 3개 */
    B(6.4,.16,1.6,0x4a3a32,-1.4,1.0,-2.7);B(.2,1,1.4,0x2a2222,-4.3,.5,-2.7);B(.2,1,1.4,0x2a2222,1.5,.5,-2.7);
    for(let i=0;i<3;i++){B(1.5,.12,1.0,0x6a1a1a,-3.4+i*1.8,1.14,-2.7,{ns:true});B(1.3,.04,.8,[0xaa2a2a,0xcc4a3a,0x8a2a2a][i],-3.4+i*1.8,1.21,-2.7,{ns:true})}
    /* 인화지 빨랫줄 */
    B(8,.03,.03,0xaaa,-.2,3.5,-1.6,{ns:true});
    for(let i=0;i<7;i++){B(.5,.7,.03,0xe0c8c0,-3.6+i*1.1,3.1,-1.6,{ns:true});canvasPlane(.42,.6,50,70,artCanvas(i+11),root,-3.6+i*1.1,3.1,-1.57);B(.06,.1,.04,0x6a4a2a,-3.6+i*1.1,3.5,-1.6,{ns:true})}
    /* 확대기 */
    B(.5,.1,.5,0x3a3a3a,-5.2,1.1,1.2);B(.08,1.8,.08,0x555,-5.2,2.0,1.2,{ns:true});B(.5,.5,.5,0x2a2a2a,-5.2,3.0,1.2);glow(.3,.3,.05,0xffe8b0,-5.2,2.7,1.2,root);
    /* 벽 선반 약품 병 */
    B(3,.08,.4,0x4a3a32,3.4,2.2,-4.3,{ns:true});for(let i=0;i<6;i++)B(.2,.5,.2,[0x5a3a1a,0x2a4a2a,0x3a3a5a][i%3],2.4+i*.35,2.5,-4.3,{ns:true});
    /* 필름 걸이 */
    for(let i=0;i<4;i++)B(.12,1.1,.02,0x1a1a1a,4.6,2.8-.0,-3.0+i*.5,{ns:true});
    addNpc(o,-2.4,-.9,0,{pose:'idle',age:28,male:true,outfit:ART(0x1a1a22)});
  })();
})();
