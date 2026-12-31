/* ===== 가수·래퍼·아이돌 전용 장면: 음악방송 1위 무대 · 버스킹 거리 · 지하 랩 배틀 클럽 · 팬미팅 홀 · 예능 스튜디오 ===== */
(function(){
  const PI=Math.PI;
  const OUT=(t,b)=>({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a,cap:null});
  const mk=(root)=>{const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};return {M}};
  const crowd=(o,n,x0,x1,z0,z1,face,seed)=>{const cols=[0xf08aa8,0x8ac8f0,0xf0d870,0xa8e0a0,0xc8a0f0,0xffffff];for(let i=0;i<n;i++){const r=(Math.sin(i*12.9+seed)*43758.5)%1,q=(Math.sin(i*78.2+seed)*12345.6)%1;addNpc(o,x0+(x1-x0)*Math.abs(r),z0+(z1-z0)*Math.abs(q),face,{pose:'cheers',age:18+i%12,male:i%3===0,outfit:OUT(cols[i%6],0x2a2a38)})}};
  /* 📺 음악방송 1위 무대: LED 월, 1위 트로피, 응원봉 물결, 카메라, 꽃가루 */
  (function(){
    const {root,B,o}=homeScene('music_show',18,12,7,0x1a1a2a,0x14141e,0x0e0e16,'concrete',null,{stand:{x:0,y:0,z:-1.6,yaw:0},sit:{x:0,y:0,z:-1.6,yaw:0}},{pos:[7.2,2.9,6.6],look:[0,1.9,-3.4]},{hemi:.75,sun:.25},0x0a0a14);
    const {M}=mk(root);
    B(15,3.6,.3,0x101018,0,3.2,-5.6,{ns:true});
    canvasPlane(13.6,3.2,680,160,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#ff4fa8');g.addColorStop(.5,'#7a4fff');g.addColorStop(1,'#4fc8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🏆 오늘의 1위 🏆',w/2,h/2)},root,0,3.2,-5.4);
    B(10,.3,3.6,0x2a2a3a,0,.15,-3,{ns:true});B(8,.06,3,0xff5aa0,0,.34,-3,{ns:true});
    B(.5,1.2,.5,0xffd23f,3.8,.9,-3.4,{ns:true});M(new THREE.CylinderGeometry(.35,.2,.6,12),0xffd23f,3.8,1.8,-3.4,0x8a6a00);
    const bars=[];for(let i=0;i<9;i++)bars.push(glow(1,.12,.12,[0xff4fa8,0x4fc8ff,0xffd23f][i%3],-6+i*1.5,6.2,-4,root));
    for(const x of[-7,7]){B(.2,6,.2,0x222,x,3,-4.6,{ns:true});B(1,.7,.5,0x111,x,6.2,-4.5,{ns:true})}
    const L=[new THREE.PointLight(0xff4fa8,1.2,22),new THREE.PointLight(0x4fa8ff,1,22)];L[0].position.set(-4,5,-1);L[1].position.set(4,5,-1);L.forEach(l=>root.add(l));
    /* 카메라 */
    B(1,.8,.8,0x1a1a1a,-6,1.2,2,{ns:true});B(.1,1.2,.1,0x333,-6,.6,2,{ns:true});B(1,.8,.8,0x1a1a1a,6.2,1.2,1.2,{ns:true});B(.1,1.2,.1,0x333,6.2,.6,1.2,{ns:true});
    /* 응원봉 관객 */
    crowd(o,22,-6,6,.6,4.6,PI,3);
    /* 꽃가루 */
    const cf=[];for(let i=0;i<70;i++){const m=M(new THREE.BoxGeometry(.12,.02,.08),[0xff4fa8,0xffd23f,0x4fc8ff,0xffffff][i%4],(RND()-.5)*14,RND()*6,(RND()-.5)*8-1,0x222);m.userData.s=.4+RND()*.7;cf.push(m)}
    o.tick=(T)=>{bars.forEach((b,i)=>{try{b.material.color.setHSL(((T*.2+i*.1)%1),.9,.6)}catch(e){}});L[0].intensity=1+Math.sin(T*3)*.5;L[1].intensity=1+Math.cos(T*3)*.5;for(const m of cf){m.position.y-=.02*m.userData.s;m.rotation.x+=.05;if(m.position.y<.1)m.position.y=6}};
  })();
  /* 🎸 버스킹 거리: 밤 거리, 기타 케이스, 전구 줄, 구경하는 사람들 */
  (function(){
    const {root,B,o}=homeScene('busking_street',16,11,6,0x3a3a44,0x1a2238,0x14182a,'concrete',null,{stand:{x:0,y:0,z:-.6,yaw:0},sit:{x:0,y:0,z:-.6,yaw:0}},{pos:[7,3.6,7.2],look:[0,1.3,-1]},{hemi:.55,sun:.12},0x10162a);
    const {M}=mk(root);
    B(15,.06,3.2,0x4a4a54,0,.04,3.2,{ns:true});
    for(let i=0;i<3;i++){B(3.6,4.2,.4,[0x4a3a3a,0x3a4a5a,0x5a4a3a][i],-5+i*5,2.1,-4.6);for(let j=0;j<3;j++)glow(.6,.7,.04,0xffe8a0,-5.8+i*5+j*.9,2.6+(j%2)*.8,-4.38,root)}
    const bulbs=[];for(let i=0;i<14;i++)bulbs.push(glow(.18,.18,.18,0xffe08a,-6.5+i*1,4.6-Math.sin(i/13*PI)*.5*-1+.0,-2,root));
    B(.1,4.8,.1,0x333,-7,2.4,-2,{ns:true});B(.1,4.8,.1,0x333,7,2.4,-2,{ns:true});B(14,.03,.03,0x555,0,4.9,-2,{ns:true});
    B(.9,.2,.5,0x2a1a10,2.2,.1,-.4,{ns:true});for(let i=0;i<5;i++)B(.12,.02,.12,0xffd23f,1.9+i*.17,.22,-.4+(i%2)*.1,{ns:true});
    B(.05,1.4,.05,0x222,-1.4,.7,-1.1,{ns:true});B(.04,.4,.04,0x222,-1.4,1.5,-1.1,{ns:true});
    B(.9,1.0,.7,0x222,-3.4,.5,-1.8);B(.2,.2,.2,0xf0f0f0,-3.4,1.1,-1.8,{ns:true});
    for(const [x,z,c] of[[-1.8,1.4,0xf08aa8],[0,1.8,0x8ac8f0],[1.8,1.5,0xf0d870],[3.2,2.2,0xa8e0a0],[-3.2,2.1,0xc8a0f0]])addNpc(o,x,z,PI,{pose:'clap',age:22+((x*7)|0)%20,male:x>0,outfit:OUT(c,0x2a2a38)});
    const pl=new THREE.PointLight(0xffe0a0,1,10);pl.position.set(0,3.4,0);root.add(pl);
    o.tick=(T)=>{bulbs.forEach((b,i)=>{try{b.material.color.setHex(Math.sin(T*2+i)>0?0xffe08a:0xffc060)}catch(e){}})};
  })();
  /* 🎧 지하 랩 배틀 클럽: 그래피티 벽, 관객 원, 디제이 부스, 스트로브 */
  (function(){
    const {root,B,o}=homeScene('rap_battle',15,11,5,0x1a1a20,0x24242c,0x101014,'concrete',null,{stand:{x:0,y:0,z:-.4,yaw:0},sit:{x:0,y:0,z:-.4,yaw:0}},{pos:[7,4.4,7.4],look:[0,1.0,-.8]},{hemi:.55,sun:.1},0x0a0a10);
    const {M}=mk(root);
    for(let i=0;i<4;i++){B(3.4,3,.1,0x2a2a34,-5+i*3.4,2.2,-4.9,{ns:true});canvasPlane(3.2,2.8,320,280,(c,w,h)=>{c.fillStyle=['#2a1a3a','#1a3a3a','#3a2a1a','#1a1a3a'][i];c.fillRect(0,0,w,h);const cl=['#ff4fa8','#4fffd8','#ffd23f','#7a8aff'];for(let k=0;k<7;k++){c.fillStyle=cl[(i+k)%4];c.font=`bold ${40+k*8}px sans-serif`;c.fillText(['RAP','FLOW','VIBE','REAL','YO','MIC','BEAT'][(i+k)%7],10+k*30,50+k*36)}},root,-5+i*3.4,2.2,-4.84)}
    B(1.8,1.2,.8,0x14141a,4.8,.6,-3.6);B(1.6,.08,.6,0x333,4.8,1.24,-3.6,{ns:true});M(new THREE.CylinderGeometry(.3,.3,.06,14),0x1a1a1a,4.5,1.3,-3.6);M(new THREE.CylinderGeometry(.3,.3,.06,14),0x1a1a1a,5.1,1.3,-3.6);
    B(.9,.9,.7,0x111,-6.4,.45,-3.2);B(.9,.9,.7,0x111,6.4,.45,2.4);
    const sl=[new THREE.PointLight(0xff4fa8,1.2,14),new THREE.PointLight(0x4fffd8,1,14)];sl[0].position.set(-3,4,-1);sl[1].position.set(3,4,1);sl.forEach(l=>root.add(l));
    B(.08,.4,.08,0x222,0,1.55,-.3,{ns:true});B(.2,.2,.2,0x888,0,1.8,-.3,{ns:true});
    /* 관객 원: 상대 래퍼 + 환호 */
    addNpc(o,0,-2.0,0,{job:'래퍼',tint:true,pose:'idle',age:25,male:true,outfit:OUT(0x2a2a2a,0x1a1a22)});
    crowd(o,18,-5.4,5.4,1.2,4.6,PI,9);
    o.tick=(T)=>{sl[0].intensity=.8+Math.abs(Math.sin(T*8))*1.6;sl[1].intensity=.6+Math.abs(Math.cos(T*8))*1.4};
  })();
  /* 💖 팬미팅 홀: 하트 LED, 응원봉 물결, 이름 배너, 객석 */
  (function(){
    const {root,B,o}=homeScene('fan_meeting',18,12,6.4,0x2a1a30,0x3a2440,0x1a1022,'carpet',null,{stand:{x:0,y:0,z:-2.4,yaw:0},sit:{x:0,y:0,z:-2.4,yaw:0}},{pos:[7.6,3.2,7.2],look:[0,1.8,-2.6]},{hemi:.8,sun:.25},0x14081c);
    const {M}=mk(root);
    B(15,.4,4,0x4a2a5a,0,.2,-3.2,{ns:true});B(15,3.4,.3,0xffe8f0,0,2.9,-5.4,{ns:true});
    canvasPlane(12,3,720,180,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffd0e8');g.addColorStop(1,'#d0c8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#d83a7a';c.font="bold 76px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('💖 FAN MEETING 💖',w/2,h/2)},root,0,2.9,-5.2);
    const hearts=[];for(let i=0;i<7;i++)hearts.push(glow(.5,.5,.1,0xff6aa8,-4.5+i*1.5,5.2,-5,root));
    B(.2,6,.2,0x222,-7.4,3,-4.4,{ns:true});B(.2,6,.2,0x222,7.4,3,-4.4,{ns:true});
    for(let i=0;i<5;i++){B(2.6,.8,.1,[0xff8ab8,0x8ac8ff,0xffd23f,0xa8e0a0,0xc8a0f0][i],-6+i*3,.9,2.8,{ns:true})}
    const L=[new THREE.PointLight(0xff6aa8,1.1,20),new THREE.PointLight(0x8a8aff,.9,20)];L[0].position.set(-4,5,-1);L[1].position.set(4,5,-1);L.forEach(l=>root.add(l));
    /* 응원봉 팬들 */
    const sticks=[];
    for(let i=0;i<28;i++){const x=-6.4+(i%14)*.98,z=.4+Math.floor(i/14)*1.8;addNpc(o,x,z,PI,{pose:'cheers',age:17+i%14,male:i%5===0,outfit:OUT([0xf08aa8,0x8ac8f0,0xf0d870,0xa8e0a0,0xc8a0f0,0xffffff][i%6],0x2a2a38)});sticks.push(glow(.08,.5,.08,[0xff6aa8,0x6ac8ff,0xffe86a][i%3],x+.2,1.75,z-.2,root))}
    o.tick=(T)=>{hearts.forEach((h,i)=>{try{h.scale.setScalar(.8+Math.abs(Math.sin(T*2+i*.6))*.6)}catch(e){}});sticks.forEach((s,i)=>{try{s.position.y=1.75+Math.sin(T*4+i*.5)*.2;s.rotation.z=Math.sin(T*3+i*.4)*.4}catch(e){}});L[0].intensity=.9+Math.sin(T*2)*.4};
  })();
  /* 📺 예능 스튜디오: 알록달록 세트, 토크 소파, 자막 판, 웃음 표시판 */
  (function(){
    const {root,B,o}=homeScene('variety_set',16,11,5.6,0xe8d8c8,0xffe8a8,0xc89a4a,'wood',null,{stand:{x:0,y:0,z:-.2,yaw:0},sit:{x:0,y:0,z:-.2,yaw:0}},{pos:[8,4.6,8.2],look:[0,1.4,-1]},{hemi:.95,sun:.5},0xfff0c8);
    const {M}=mk(root);
    B(14,4,.2,0xff9ac8,0,2.6,-4.9);B(4.6,3,.1,0x7ad0ff,-4.2,2.2,-4.7,{ns:true});B(4.6,3,.1,0xffe27a,4.2,2.2,-4.7,{ns:true});
    canvasPlane(5,1,500,100,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e83a8a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🎉 대환장 예능쇼 🎉',w/2,h/2)},root,0,4.4,-4.6);
    sofaPair(B,6,.45,1.4,0xe84a6a,-1,.225,-2.4,1,.3,.95,-3);o.snapSit=1;B(1.2,.5,.9,0xf8c84a,3.4,.25,-1.2);
    B(2,.1,1,0xffffff,-4,.5,-.4,{ns:true});B(.1,.5,.1,0xaaa,-4,.25,-.4,{ns:true});
    const laugh=glow(2.6,.7,.1,0xff4a4a,5.6,3.8,-4.4,root);
    for(const x of[-7,7]){B(.2,5.6,.2,0x333,x,2.8,-3,{ns:true});B(1.2,.8,.5,0x222,x,5.2,-3,{ns:true});glow(1.1,.6,.05,0xfff4d8,x,5.2,-2.75,root)}
    B(1,.8,.8,0x1a1a1a,-6,1.1,2.4,{ns:true});B(.1,1,.1,0x333,-6,.55,2.4,{ns:true});
    addNpc(o,-2.4,-2.0,0,{pose:'sit',age:42,male:true,outfit:OUT(0x6a8aff,0x2a2a38)});addNpc(o,.8,-2.0,0,{pose:'cheers',age:36,male:false,outfit:OUT(0xff8ab0,0x3a3a4a)});
    for(let i=0;i<10;i++){addNpc(o,-5.6+i*1.2,3.4,PI,{pose:['clap','idle','wave','clap','idle'][i%5],age:20+i*2,male:i%3===0,outfit:OUT([0xf08aa8,0x8ac8f0,0xf0d870,0xa8e0a0][i%4],0x2a2a38)});o.npcs[o.npcs.length-1].off=i*.7}   // 박수·손 흔들기·구경을 섞고 박자를 어긋나게
    o.tick=(T)=>{try{laugh.material.color.setHex(Math.sin(T*3)>0?0xff4a4a:0xffe84a)}catch(e){}};
  })();
})();
