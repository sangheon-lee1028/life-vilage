/* ===== 고수입 루트 장면 4곳 =====
 * chef_contest : 요리경연대회 (조리대 여섯 개, 심사위원석, 객석)
 * chef_tv      : 방송 스튜디오 주방 (카메라, ON AIR, 진행자)
 * photo_wedding: 결혼식장 촬영 (꽃 아치, 하객, 신랑·신부)
 * photo_celeb  : 연예인 화보 촬영 (배경지, 소프트박스, 플래시) */
(function(){
  const OUT=(t,b,j,sk,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:cap||null});
  const WHITE=0xf6f6f6;
  /* 🍳 요리경연대회 */
  (function(){
    const {root,cx,B,o}=homeScene('chef_contest',24,16,7,0x3a3a44,0x24242e,0x15151c,'tile',null,{stand:{x:0,y:0,z:-1,yaw:Math.PI},sit:{x:0,y:0,z:-1,yaw:Math.PI}},{pos:[0,4.6,9.4],look:[0,1.8,-4]},{hemi:.7,sun:.1},0x101018);
    canvasPlane(10,1.4,700,100,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#c8322a');g.addColorStop(1,'#e8a030');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('전국 요리 경연대회 결선',w/2,h/2)},root,0,5.6,-7.9);
    const burners=[];
    for(let i=0;i<6;i++){const x=-7.5+i*3;B(2.4,.9,1.4,0xcfd2d8,x,.45,-2.4);B(2.5,.08,1.5,0xe8eaee,x,.94,-2.4,{ns:true});B(.7,.2,.7,0x2a2a32,x-.5,1.08,-2.4,{ns:true});burners.push(glow(.6,.1,.6,0xff8a3a,x-.5,1.2,-2.4,root));B(.4,.3,.4,0xcc4a4a,x+.6,1.15,-2.1,{ns:true});B(.6,.04,.4,0xe8d8b0,x+.6,1.0,-2.7,{ns:true})}
    B(10,.9,1.3,0xf4ecd8,0,.45,-6.2);B(10.2,.1,1.4,0x8a2a2a,0,.95,-6.2,{ns:true});for(let i=0;i<3;i++){B(.4,.3,.3,0xe8e0d0,-3+i*3,1.15,-6.2,{ns:true})}   // 심사위원석
    B(4,.15,4,0x555a66,-11,1,2.5);B(4,.15,4,0x555a66,11,1,2.5);   // 객석 계단
    const lights=[];for(let i=0;i<7;i++)lights.push(glow(.5,.1,.5,[0xfff2c0,0xffe08a,0xffd0a0][i%3],-9+i*3,6.4,-2,root));
    const lp=new THREE.PointLight(0xfff0d0,1.2,34);lp.position.set(0,6,-1);root.add(lp);
    const st=steam(root,-7,1.3,-2.4,3,0xe8ecf4,1.4,.3,.22);
    for(let i=0;i<6;i++){if(i===3)continue;addNpc(o,-7.5+i*3,-3.4,0,{pose:'stir',age:24+i*3,male:i%2===0,outfit:OUT(WHITE,0x2a2a32,WHITE,false,0xf4f4f0)});o.npcs[o.npcs.length-1].off=i*.7}
    addNpc(o,-3,-7,0,{pose:'idle',age:55,male:true,outfit:OUT(0xf0e8d8,0x2a2a38,0x2a2a38)});addNpc(o,0,-7,0,{pose:'idle',age:48,male:false,outfit:OUT(0x8a1a2a,0x2a2a38)});addNpc(o,3,-7,0,{pose:'idle',age:60,male:true,outfit:OUT(0x2a3a5a,0x2a2a38,0x2a3a5a)});
    [[-11,3.2],[-12.2,3.2],[-9.8,3.2],[11,3.2],[12.2,3.2],[9.8,3.2]].forEach(([x,z],i)=>addNpc(o,x,z,Math.PI/2*(x<0?-1:1)*-1+Math.PI,{pose:i%2?'wave':'clap',y:1.1,age:20+i*3,male:i%3!==1,outfit:OUT([0xe85a8a,0x4a8acc,0xffe08a][i%3],0x2a2a38)}));
    o.tick=T=>{burners.forEach((m,i)=>setC(m,Math.sin(T*9+i*1.7)>0?0xff8a3a:0xff5a1a));lights.forEach((m,i)=>setC(m,Math.sin(T*3+i)>-.3?0xfff2c0:0xffd890));st(T)};
  })();
  /* 📺 방송 스튜디오 주방 */
  (function(){
    const {root,cx,B,o}=homeScene('chef_tv',22,14,6.4,0xe8dcc4,0xf4a860,0x8a5a2a,'wood',null,{stand:{x:0,y:0,z:-.6,yaw:Math.PI},sit:{x:0,y:0,z:-.6,yaw:Math.PI}},{pos:[7,4,9.4],look:[0,1.6,-3]},{hemi:.85,sun:.2},0x1a1a22);
    B(16,3.4,.5,0xf2e6d0,0,1.7,-6.6);for(let i=0;i<8;i++){B(1.8,1.2,.4,[0xd85a3a,0x3a8a7a,0xe8a838][i%3],-7+i*2,2.4,-6.3,{ns:true});B(1.8,.8,.5,0xf8f4ea,-7+i*2,.5,-6.3,{ns:true})}   // 벽 수납장
    B(7,1.1,2.4,0xf8f6f0,0,.55,-3);B(7.2,.14,2.6,0xcc8a4a,0,1.14,-3,{ns:true});   // 조리 아일랜드
    for(let i=0;i<5;i++)B(.4,.3,.3,[0xcc3a3a,0x3aaa4a,0xe8c040,0xf4e8d0,0xe07a3a][i],-2.5+i*1.1,1.4,-2.7,{ns:true});B(.9,.6,.9,0x8a8a92,2.4,1.5,-3,{ns:true});
    for(let i=0;i<5;i++){B(.04,1.2,.04,0x666,-5+i*2.5,5.4,-4.6,{ns:true});meshIn(root,cylOf(.35,.28,.4,12),0xc87a3a,-5+i*2.5,4.5,-4.6,false)}   // 매달린 구리 냄비
    const onair=glow(2.4,.6,.3,0xff2a2a,-7,5,-6.2,root);canvasPlane(2.2,.5,220,50,(c,w,h)=>{c.fillStyle='#220';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('ON AIR',w/2,h/2)},root,-7,5,-6.02);
    const tallies=[];
    for(const [x,z,r] of[[-5.4,3,.5],[0,5,0],[5.8,2.4,-.6]]){B(.1,1.6,.1,0x333,x,.8,z,{ns:true});B(.9,.7,.9,0x2a2a32,x,1.9,z,{ns:true}).rotation.y=r;B(.5,.5,.6,0x15151a,x,1.9,z-.55,{ns:true}).rotation.y=r;tallies.push(glow(.18,.18,.18,0xff2a2a,x,2.35,z-.1,root))}
    for(const x of[-8,8]){B(.2,4,.2,0x555,x,2,-1,{ns:true});glow(1.2,.2,.6,0xfff4d8,x,4.2,-1,root)}
    const lp=new THREE.PointLight(0xfff0d0,1.4,30);lp.position.set(0,5,0);root.add(lp);
    addNpc(o,2.6,-4.4,0,{pose:'wave',age:34,male:false,outfit:OUT(0xe8408a,0x2a2a38,0xe8408a)});   // 진행자
    for(const [x,z] of[[-5.4,3.8],[0,5.8],[5.8,3.2]])addNpc(o,x,z,Math.PI,{pose:'film',age:30,male:true,outfit:OUT(0x222,0x15151c)});
    addNpc(o,-1.8,-4.2,0,{job:'요리',pose:'stir',age:28,male:true,outfit:OUT(WHITE,0x2a2a32,WHITE,false,0xf4f4f0)});
    o.tick=T=>{setC(onair,Math.sin(T*2)>-.3?0xff2a2a:0x6a1a1a);tallies.forEach((m,i)=>setC(m,Math.sin(T*2+i)>0?0xff2a2a:0x551111))};
  })();
  /* 💒 결혼식장 촬영 */
  (function(){
    const {root,cx,B,o}=homeScene('photo_wedding',22,18,7,0xf4ecec,0xfaf4f4,0xe8d8d8,'tile',null,{stand:{x:0,y:0,z:3.4,yaw:Math.PI},sit:{x:0,y:0,z:3.4,yaw:Math.PI}},{pos:[8,3.6,10],look:[0,1.6,-3]},{hemi:.95,sun:.3},0xf4eef0);
    B(3.2,.18,12,0xcc3a4a,0,.1,-1,{ns:true});   // 버진로드
    for(let r=0;r<6;r++)for(const s of[-1,1]){const x=s*3.6,z=-4+r*2.2;B(2.4,.12,.8,0xf4f0ea,x,.5,z);B(2.4,.8,.1,0xf4f0ea,x,.95,z-.4);B(.1,.5,.1,0x888,x-1,.25,z,{ns:true});B(.1,.5,.1,0x888,x+1,.25,z,{ns:true})}
    B(8,.4,3.2,0xf0e4e4,0,.2,-8);   // 단상
    for(let i=0;i<3;i++){B(.3,5,.3,WHITE,-2.6+i*2.6,2.5,-8.4,{ns:true});}B(8.4,.4,.5,WHITE,0,5.2,-8.4,{ns:true});
    for(let i=0;i<22;i++)glow(.4,.4,.4,[0xffb8cc,0xffffff,0xffd8e0,0xc8e8b0][i%4],-4+(i%11)*.8,.6+Math.floor(i/11)*1.6+.4+(i*3%4)*.5,-8.1,root);   // 꽃장식
    for(const s of[-1,1])for(let i=0;i<4;i++){B(.5,.5,.5,0xe8b0c0,s*1.9,.4+i*.9,-3+i*-2.4+0,{ns:true});B(.12,1.2,.12,0x8aaa6a,s*1.9,.4,-3-i*2.4,{ns:true})}   // 길가 꽃
    for(let i=0;i<3;i++){const x=-6+i*6;B(.1,3,.1,0x888,x,5.5,-2,{ns:true});glow(1.2,.2,1.2,0xfff4e0,x,4.2,-2,root);for(let k=0;k<8;k++)glow(.08,.4,.08,0xfff4e0,x+Math.cos(k)*.7,3.8,-2+Math.sin(k)*.7,root)}   // 샹들리에
    canvasPlane(4,.8,400,80,(c,w,h)=>{c.fillStyle='#fff8f6';c.fillRect(0,0,w,h);c.fillStyle='#b8506a';c.font="italic bold 38px serif";c.textAlign='center';c.textBaseline='middle';c.fillText('Wedding Day',w/2,h/2)},root,0,4.4,-9.25);
    const L=new THREE.PointLight(0xfff0e0,1.1,34);L.position.set(0,5.5,1);root.add(L);
    addNpc(o,-.8,-7.3,0,{pose:'idle',age:30,male:true,outfit:OUT(0x222,0x222,0x222)});addNpc(o,.8,-7.3,0,{pose:'idle',age:28,male:false,outfit:OUT(WHITE,WHITE,null,true)});   // 신랑·신부
    addNpc(o,0,-8.6,0,{pose:'idle',age:55,male:true,outfit:OUT(0x2a2a38,0x2a2a38,0x2a2a38)});
    for(let r=0;r<5;r++)for(const s of[-1,1]){if(Math.random()<.2)continue;addNpc(o,s*3.9,-3.3+r*2.2,Math.PI,{pose:'clap',y:.45,age:25+r*6,male:(r+s)%2===0,outfit:OUT([0xe8a0b8,0x4a6a98,0xc8b080,0x6a8a6a,0x8a6aaa][r%5],0x2a2a38)});o.npcs[o.npcs.length-1].off=r*.9}
    const flash=glow(1.2,1.2,1.2,0xffffff,2.5,1.8,4.4,root);flash.visible=false;
    o.tick=T=>{const k=T%3.4;flash.visible=k<.07||(k>.5&&k<.56)};
  })();
  /* 📸 연예인 화보 촬영 */
  (function(){
    const {root,cx,B,o}=homeScene('photo_celeb',20,14,6,0x2a2a32,0x1a1a22,0x15151c,'concrete',null,{stand:{x:0,y:0,z:3.4,yaw:Math.PI},sit:{x:0,y:0,z:3.4,yaw:Math.PI}},{pos:[6.4,3.4,9.6],look:[0,1.7,-1.6]},{hemi:.75,sun:.1},0x0c0c12);
    canvasPlane(10,5,200,100,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4a8c8');g.addColorStop(1,'#a8c8f4');c.fillStyle=g;c.fillRect(0,0,w,h)},root,0,2.8,-6.6);B(10,.05,4,0xf4d0e0,0,.04,-4.4,{ns:true});   // 배경지
    const boxes=[];for(const [x,z,c] of[[-4.2,0,0xfff4e0],[4.4,-.6,0xe0f0ff],[0,-4.6,0xffffff]]){B(.1,2.6,.1,0x555,x,1.3,z,{ns:true});B(1.4,1.4,.5,0x20202a,x,2.8,z,{ns:true});boxes.push(glow(1.2,1.2,.1,c,x,2.8,z+.3,root))}
    B(.1,2.2,.1,0x666,-2,1.1,1,{ns:true});B(1.6,2,.06,0xf4f4f6,-2,1.2,1.2,{ns:true});   // 반사판
    B(3,1.6,.2,0x15151c,6.4,1.4,-1.6,{ns:true});canvasPlane(2.6,1.3,260,130,(c,w,h)=>{c.fillStyle='#e8c8d8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(w*.38,h*.15,w*.24,h*.7)},root,6.4,1.4,-1.48);   // 모니터
    B(.1,1.8,.1,0x888,-7.4,.9,-2,{ns:true});B(2.6,.08,.08,0x888,-6.2,1.7,-2,{ns:true});for(let i=0;i<5;i++)B(.06,1,.4,[0xcc4a6a,0x3a5a8a,0xe8c040,0x222,0xf4f4f4][i],-6.8+i*.5,1.1,-2,{ns:true});   // 의상 행거
    const L=new THREE.PointLight(0xffe8f0,1.2,26);L.position.set(0,5,1);root.add(L);
    addNpc(o,0,-4.4,0,{pose:'peace',age:24,male:false,outfit:OUT(0xcc2f5a,0xcc2f5a,null,true)});o.npcs[o.npcs.length-1].off=0;   // 모델(연예인)
    addNpc(o,-5.6,-2.2,Math.PI/2,{pose:'idle',age:31,male:false,outfit:OUT(0x222,0x222)});addNpc(o,5.2,-2.6,-Math.PI/2,{pose:'idle',age:28,male:true,outfit:OUT(0x2a2a32,0x222)});
    const fl=glow(2,2,2,0xffffff,0,2,4.4,root);fl.visible=false;
    o.tick=T=>{const k=T%2.4;fl.visible=k<.06||(k>.3&&k<.35)||(k>.6&&k<.66);boxes.forEach((m,i)=>setC(m,fl.visible?0xffffff:[0xfff4e0,0xe0f0ff,0xffffff][i]))};
  })();
})();
