/* ===== 청소년 장면 5곳: 🏟️ 체육 스카우트 현장 · 🎓 장학금 수여식 · 🏙️ 길거리 캐스팅 · 📸 모델 촬영 스튜디오 · 👗 청소년 패션쇼 ===== */
(function(){
  const CL=(c,j,sk)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:null});
  const SUIT=(c)=>({top:0xf4f0e8,bottom:c||0x2a2a32,jacket:c||0x2a2a32,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const UNI=(m)=>m?{top:0xf6f6f6,bottom:0x24305a,jacket:null,tie:0x24305a,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:null}:{top:0xf6f6f6,bottom:0x24305a,jacket:null,tie:null,skirt:true,ribbon:0xc0392b,shoe:0x2a2a2a,cap:null};
  /* ===== 🏟️ 체육 스카우트 현장: 실내 체육관 · 훈련하는 선수들 · 객석의 스카우터 ===== */
  (function(){
    const {root,B,o}=homeScene('scout_gym',32,22,11,0xd8a860,0xe8e4dc,0x8a8e98,'wood',null,{stand:{x:0,y:0,z:3,yaw:Math.PI},sit:{x:0,y:0,z:3,yaw:Math.PI}},{pos:[9,5.2,13],look:[0,1.8,-2]},{hemi:1,sun:.35},0x2a303a);
    for(const z of[-8,8])B(20,.03,.16,0xffffff,0,.03,z,{ns:true});for(const x of[-10,10])B(.16,.03,16,0xffffff,x,.03,0,{ns:true});B(.16,.03,16,0xffffff,0,.03,0,{ns:true});
    const ring=new THREE.Mesh(new THREE.TorusGeometry(2.4,.06,6,40),new THREE.MeshLambertMaterial({color:0xffffff}));ring.rotation.x=Math.PI/2;ring.position.set(0,.05,0);root.add(ring);
    for(const sx of[-1,1]){B(.14,4,.14,0x666,sx*10.4,2,0,{ns:true});B(.1,.1,1.4,0x444,sx*10,3.5,0,{ns:true});B(.1,1,1.8,0xffffff,sx*10.5,3.9,0,{ns:true});const rg=new THREE.Mesh(new THREE.TorusGeometry(.5,.04,6,20),new THREE.MeshLambertMaterial({color:0xff6a2a}));rg.rotation.x=Math.PI/2;rg.position.set(sx*9.6,3.3,0);root.add(rg)}
    B(.4,6,22,0x3a4a6a,-15,3,-1);for(let r=0;r<5;r++)B(5,.5,22,[0x4a5a8a,0x3a4a7a][r%2],-13-r*1.1,.35+r*.55,-1);   // 관람석(스카우터석)
    canvasPlane(14,2.4,980,168,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 72px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('전국 소년체전',w/2,h/2)},root,0,8.4,-10.6);
    canvasPlane(5,2,500,200,(c,w,h)=>{c.fillStyle='#050a14';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font="bold 90px monospace";c.textAlign='center';c.fillText('12 : 08',w/2,h*.58);c.fillStyle='#7bdcff';c.font="bold 30px monospace";c.fillText('PRELIM',w/2,h*.9)},root,10,7,-10.6);
    const sc=[0,1,2,3].map(i=>addNpc(o,-11.95-([1,2,3,0][i]-1)*1.1,3.6-i*3.4,Math.PI*.5,{pose:i%2?'read':'sit',y:.45+([1,2,3,0][i]-1)*.55,age:42+i*3,male:i%2===0,outfit:SUIT(i%2?0x3a4a6a:0x2a2a32)}));
    const ring2=[];for(let i=0;i<5;i++){const p=addNpc(o,0,0,0,{pose:'run',age:16,male:i%2===0,body:'fit',outfit:{top:[0xcc3a3a,0x3a8ae8,0x3aaa6a][i%3],bottom:0x1a1a2a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xffffff,cap:null}});ring2.push({p,ph:i/5*6.28})}
    addNpc(o,5,-3,Math.PI,{pose:'idle',age:45,male:true,outfit:{top:0xcc3a3a,bottom:0x2a2a38,jacket:0xcc3a3a,tie:null,skirt:false,ribbon:null,shoe:0xffffff,cap:null}});
    addNpc(o,-4,5.2,Math.PI*1.1,{pose:'wave',age:38,male:false,outfit:{top:0xf4f0e8,bottom:0x2a2a38,jacket:0x2a2a32,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    const fl=[0,1,2].map(i=>glow(2,.3,.6,0xfff4d0,-8+i*8,10.4,0,root));
    o.tick=T=>{ring2.forEach((r,i)=>{const a=T*.8+r.ph;r.p.g.position.set(o.cx+Math.cos(a)*7.5,0,-1+Math.sin(a)*4);r.p.g.rotation.y=-a-Math.PI/2;});fl.forEach((m,i)=>setC(m,Math.sin(T*1.1+i)>-.9?0xfff4d0:0xc8b890))};
  })();
  /* ===== 🎓 장학금 수여식: 강당 · 현수막 · 큰 수표 · 교장 선생님의 악수 · 박수와 플래시 ===== */
  (function(){
    const {root,B,o}=homeScene('scholarship_hall',28,20,9.5,0xc8a070,0xf0ece4,0x6a5a4a,'wood',null,{stand:{x:0,y:.5,z:-2.2,yaw:Math.PI},sit:{x:0,y:.5,z:-2.2,yaw:Math.PI}},{pos:[0,3.6,11],look:[0,2.2,-5]},{hemi:1,sun:.3},0x302a22);
    B(18,.5,7,0x7a4a2a,0,.25,-5.5);B(18.2,.06,7.2,0xe8c870,0,.52,-5.5,{ns:true});B(4,.2,1.4,0x5a3a22,-4,1.5,-6.4);B(.2,1.1,.2,0x5a3a22,-4,1,-6.4,{ns:true});B(1.8,.12,1,0x8a5a32,-4,2.1,-6.4,{ns:true});   // 연단
    canvasPlane(14,3,980,210,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#7a1a2a');g.addColorStop(.5,'#c02a4a');g.addColorStop(1,'#7a1a2a');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#e8c870';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ffe8a0';c.shadowColor='#ffd23f';c.shadowBlur=18;c.font="bold 62px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('체육 특기자 장학금 수여식',w/2,h/2)},root,0,6.8,-9.2);
    canvasPlane(5,2.4,500,240,(c,w,h)=>{c.fillStyle='#fff8e0';c.fillRect(0,0,w,h);c.strokeStyle='#c8a050';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#8a3a1a';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('장 학 금',w/2,70);c.fillStyle='#2a2a38';c.font="bold 78px 'Malgun Gothic',sans-serif";c.fillText('300만원',w/2,160);c.fillStyle='#8a3a1a';c.font="26px 'Malgun Gothic',sans-serif";c.fillText('— 체육 특기자 —',w/2,212)},root,3.6,2.5,-8.7);   // 큰 장학금 패널
    for(const sx of[-1,1]){B(.1,6,.1,0xcccccc,sx*7.4,3.6,-8.6,{ns:true});B(2.4,1.6,.05,sx<0?0xcc3a3a:0x3a8ae8,sx*7.4+(sx<0?1.2:-1.2),6.2,-8.6,{ns:true});for(let i=0;i<6;i++)meshIn(root,sphOf(.35),[0xff8ab0,0xffffff,0xffd23f][i%3],sx*6.2+(i%3)*.3*sx,.9+Math.floor(i/3)*.5,-4.2,false)}   // 국기·꽃
    B(1.2,1,.8,0xe8c870,6.4,.9,-3.8);meshIn(root,cylOf(.3,.2,.5,12),0xffd23f,6.4,1.7,-3.8,false);meshIn(root,sphOf(.28),0xffd23f,6.4,2.15,-3.8,false);   // 트로피
    for(let r=0;r<5;r++)for(let i=0;i<9;i++){B(.9,.5,.8,0x4a3a6a,-8+i*2,.25,1.4+r*1.7,{ns:true});}
    const GC=[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a];
    for(let r=0;r<4;r++)for(let i=0;i<9;i++){if((i+r)%5===4)continue;addNpc(o,-8+i*2,1.4+r*1.7,0,{pose:'clap',y:.5,age:(i+r)%3===0?42+((i*7+r)%12):14+((i*5+r*3)%4),male:(i+r)%2===0,outfit:(i+r)%3===0?CL(GC[(i+r)%5]):UNI((i+r)%2===0)})}
    addNpc(o,-.8,-4.3,0,{pose:'wave',y:.5,age:56,male:true,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x2a2a38,tie:0xc02a4a,skirt:false,ribbon:null,shoe:0x222,cap:null}});   // 교장 선생님
    addNpc(o,-4,-6.3,0,{pose:'idle',y:.5,age:34,male:false,outfit:{top:0xf4f0e8,bottom:0x2a2a38,jacket:0x2a2a32,tie:null,skirt:true,ribbon:null,shoe:0x222,cap:null}});
    const fl=[];addNpc(o,-9.4,3.6,Math.PI*.5,{pose:'film',age:33,male:true,outfit:CL(0x15151a,0x15151a)});fl.push(glow(.5,.5,.5,0xffffff,-8.4,2.1,3.6,root));addNpc(o,9.4,3.6,-Math.PI*.5,{pose:'film',age:28,male:false,outfit:CL(0x15151a,0x15151a)});fl.push(glow(.5,.5,.5,0xffffff,8.4,2.1,3.6,root));fl.forEach(f=>f.visible=false);
    const conf=[];for(let i=0;i<80;i++)conf.push(glow(.14,.14,.02,[0xffd23f,0xff6a9a,0x6ad8ff,0xffffff][i%4],rand(-7,7),rand(1,9),rand(-8,4),root));
    const L=new THREE.PointLight(0xfff0d0,1.1,30);L.position.set(0,8,-2);root.add(L);
    o.tick=T=>{fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*3)>.88);conf.forEach((m,i)=>{m.position.y-=.035+(i%4)*.012;m.position.x+=Math.sin(T+i)*.01;if(m.position.y<.5)m.position.y=9.5})};
  })();
  /* ===== 🏙️ 길거리 캐스팅: 번화한 쇼핑 거리 · 명함을 내미는 에이전트 · 돌아보는 사람들 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,120,90,0xcfc8bc,0,'stone');B(60,.06,9,0x8a8a92,0,.04,-5,{ns:true});for(let i=0;i<8;i++)B(2.4,.03,.5,0xffffff,-14+i*4,.07,-5,{ns:true});
    const wins=[];const SH=[0xf0b0c8,0xb0d0f0,0xf0e0a0,0xc0e8c0,0xe0c0f0];
    for(let i=0;i<8;i++){const x=-22+i*6.4,h=7+(i*3)%5;B(6,h,6,SH[i%5],x,h/2,-14);B(5,2.6,.2,0x9fd3f2,x,1.8,-10.9,{ns:true});B(6.2,.6,.5,[0xcc3a3a,0x3a8ae8,0x3aaa6a,0xff8a2a][i%4],x,3.4,-10.8,{ns:true});for(let k=0;k<3;k++)wins.push(glow(1.2,1.4,.05,0xfff0b0,x-1.8+k*1.8,5.2,-10.95,root))}
    canvasPlane(4,1.2,400,120,(c,w,h)=>{c.fillStyle='#ff4a8a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('FASHION',w/2,h/2)},root,-6.4,3.4,-10.52);
    canvasPlane(3,1,300,100,(c,w,h)=>{c.fillStyle='#3a2a1a';c.fillRect(0,0,w,h);c.fillStyle='#ffe8a0';c.font="bold 48px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('☕ CAFE',w/2,h/2)},root,6.4,3.4,-10.52);
    for(let i=0;i<5;i++)treeIn(root,-18+i*9,-8.2,1.2,0x3a8a3a,0x2f7a30);for(let i=0;i<5;i++)lampIn(root,-16+i*8,-7);
    for(let i=0;i<3;i++){B(2,.2,.6,0x8a6a42,-8+i*7,.5,6,{ns:true});B(2,.5,.1,0x8a6a42,-8+i*7,.9,6.3,{ns:true})}
    const o=regScene('model_street',{root,cx,spots:{stand:{x:-.4,y:0,z:2,yaw:Math.PI*.9},sit:{x:-.4,y:0,z:2,yaw:Math.PI*.9}},cam:{pos:[2.6,2.3,10.5],look:[0,1.7,0]},env:{hemi:1.05,sun:.9},bg:0xb8dcf8});
    addNpc(o,1.8,1.6,-Math.PI*.1,{pose:'wave',age:36,male:RND()<.5,outfit:{top:0xf4f0e8,bottom:0x2a2a32,jacket:0x2a2a32,tie:0xe8c870,skirt:false,ribbon:null,shoe:0x222,cap:null}});   // 에이전트
    const PS=[[-8,0,.4],[-5,3,.9],[6,4,2.5],[9,0,2],[-12,4,.2],[12,3,2.8]];PS.forEach(([x,z,yaw],i)=>addNpc(o,x,z,yaw,{pose:i%2?'idle':'wave',age:20+i*4,male:i%2===0,outfit:CL([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a,0xcc3a3a][i%6])}));
    const bird=[];for(let i=0;i<8;i++){const g=new THREE.Group();root.add(g);box(.3,.12,.2,0x888,0,0,0,g,{ns:true});box(.5,.03,.2,0x999,0,.04,0,g,{ns:true});bird.push(g)}
    o.tick=T=>{wins.forEach((w,i)=>{if(i%6===0)setC(w,Math.sin(T*1.3+i)>-.4?0xfff0b0:0xc8b070)});bird.forEach((g,i)=>{const a=T*.6+i;g.position.set(Math.cos(a)*10-2,9+Math.sin(a*2)*.6,-4+Math.sin(a)*6);g.rotation.y=-a;g.rotation.z=Math.sin(T*8+i)*.4})};
  })();
  /* ===== 📸 모델 촬영 스튜디오: 파스텔 배경지 · 소프트박스 · 카메라 · 스타일리스트와 의상 랙 ===== */
  (function(){
    const {root,B,o}=homeScene('model_studio',22,15,7.5,0x2a2a32,0x3a3a44,0x1a1a22,'concrete',null,{stand:{x:0,y:0,z:-2.4,yaw:0},sit:{x:0,y:0,z:-2.4,yaw:0}},{pos:[2,2.5,10.5],look:[0,1.6,-2.6]},{hemi:1,sun:.3},0x14141a);
    canvasPlane(12,6.6,720,396,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f8d0e8');g.addColorStop(.5,'#d0e0f8');g.addColorStop(1,'#f0e4b8');c.fillStyle=g;c.fillRect(0,0,w,h)},root,0,3.4,-6.8);
    B(12,.06,5,0xf4eef6,0,.04,-4.4,{ns:true});
    const sb=[];for(const [x,z,r] of[[-5.5,-1.2,.6],[5.8,-1.4,-.6],[0,1.8,0]]){B(.1,3.6,.1,0x333,x,1.8,z,{ns:true});const b=B(1.8,1.6,.5,0xf8f8fc,x,3.6,z,{ns:true});b.rotation.y=r;sb.push(glow(1.5,1.3,.08,0xffffff,x+Math.sin(r)*.3,3.6,z+Math.cos(r)*.3,root))}
    const cam=new THREE.Group();cam.position.set(1,0,2.6);root.add(cam);box(.14,1.4,.14,0x333,0,.7,0,cam,{ns:true});box(.5,.4,.6,0x15151a,0,1.5,0,cam);box(.24,.24,.4,0x15151a,0,1.5,-.5,cam,{ns:true});
    addNpc(o,1.7,3.2,Math.PI,{pose:'film',age:32,male:true,outfit:CL(0x15151a,0x15151a)});   // 포토그래퍼
    for(let i=0;i<7;i++)B(.1,1.8,.1,[0xcc3a3a,0x3a8ae8,0xffd23f,0x3aaa6a,0xff8ab0,0xb06aff,0xffffff][i],-8+(i%7)*.4,1.3,-1,{ns:true});B(3.4,.08,.08,0x888,-6.7,2.2,-1,{ns:true});B(.1,2.2,.1,0x888,-8.4,1.1,-1,{ns:true});B(.1,2.2,.1,0x888,-5,1.1,-1,{ns:true});   // 의상 랙
    B(1.2,.1,.8,0x3a2a22,-7,.8,2.2);B(.8,1.4,.1,0xd8f0ff,-7,1.8,1.8,{ns:true}).material.transparent=true;for(let i=0;i<5;i++)glow(.2,.2,.1,0xfff4d0,-7.4+i*.2,2.6,1.78,root);   // 메이크업 거울
    B(2.4,1.4,.1,0x20242c,7,2.2,-3,{ns:true});canvasPlane(2.2,1.2,220,120,(c,w,h)=>{c.fillStyle='#0a0e14';c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle=['#f8d0e8','#d0e0f8','#f0e4b8','#d0f0d8'][i];c.fillRect(8+i*52,14,46,60);c.fillStyle='#fff';c.fillRect(8+i*52,80,46,6)}c.fillStyle='#7bdcff';c.font="13px monospace";c.fillText('CONTACT SHEET',10,108)},root,7,2.2,-2.93);
    const FS=(c,sk)=>({top:c,bottom:sk?c:0x2a2a38,jacket:null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:null});
    addNpc(o,-6.4,0,Math.PI*.2,{pose:'wave',age:29,male:false,outfit:FS(0xe8a0b8,true)});addNpc(o,-4,2.4,Math.PI*.9,{pose:'idle',age:42,male:false,outfit:{...CL(0xc8b080),jacket:0xc8b080}});addNpc(o,6.6,2.4,Math.PI*1.1,{pose:'read',age:45,male:true,outfit:{...CL(0x3a4a6a),jacket:0x3a4a6a}});   // 스타일리스트 · 부모님 · 매니저
    const fl=glow(2.4,2.4,.1,0xffffff,0,2.2,3,root);fl.visible=false;
    o.tick=T=>{fl.visible=Math.sin(T*6)>.86;sb.forEach((m,i)=>setC(m,Math.sin(T*1.2+i)>-.95?0xffffff:0xd8d8e0))};
  })();
  /* ===== 👗 청소년 패션쇼: 긴 런웨이 · 포토 월 · 객석 · 워킹하는 모델들 ===== */
  (function(){
    const {root,B,o}=homeScene('teen_runway',28,20,9,0x15151e,0x1e1e2c,0x0e0e16,'concrete',null,{stand:{x:-.85,y:.6,z:-.8,yaw:Math.PI},sit:{x:-.85,y:.6,z:-.8,yaw:Math.PI}},{pos:[0,3.6,12.5],look:[0,2.2,-3]},{hemi:.85,sun:.2},0x0a0a12);
    B(3.6,.6,16,0xf4f0f8,0,.3,2);B(3.7,.06,16.1,0xe8d8ff,0,.62,2,{ns:true});B(8,.6,3,0xf4f0f8,0,.3,-7);B(8.1,.06,3.1,0xe8d8ff,0,.62,-7,{ns:true});
    canvasPlane(12,4.6,840,322,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#3a1a6a');g.addColorStop(.5,'#ff6aa8');g.addColorStop(1,'#6a8aff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<14;i++)c.fillRect(i*62,0,22,h);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=20;c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('YOUTH FASHION WEEK',w/2,h/2)},root,0,4.8,-8.8);
    for(const sx of[-1,1])for(let i=0;i<7;i++){B(.1,.1,.1,0xfff4d0,sx*2.1,.7,-4+i*2,{ns:true});B(.14,.1,2.2,0xffe8a0,sx*1.9,.66,-4+i*2,{ns:true})}
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(const sx of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<6;i++)addNpc(o,sx*(4+r*1.6),-4+i*2.3,sx<0?-Math.PI/2:Math.PI/2,{pose:(i+r)%3?'clap':'wave',y:.2+r*.35,age:18+((i*7+r*3)%30),male:(i+r)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])});
    const fl=[];for(const sx of[-1,1])for(let i=0;i<5;i++){addNpc(o,sx*3.1,-3+i*2.6,sx<0?-Math.PI/2:Math.PI/2,{pose:'film',age:29+i,male:i%2===0,outfit:CL(0x15151a,0x15151a)});fl.push(glow(.5,.5,.5,0xffffff,sx*2.7,2.2,-3+i*2.6,root));fl[fl.length-1].visible=false}
    const wk=[0,1,2].map(i=>{const p=addNpc(o,0,0,0,{pose:'walk',age:17+i,male:i%2===1,body:'fit',grade:'A',outfit:i===1?{...D(0x2a2a38),jacket:0xf4f0e8}:{top:[0xe8a0b8,0x6ab8ff][i%2],bottom:[0xe8a0b8,0x6ab8ff][i%2],jacket:null,tie:null,skirt:i!==1,ribbon:null,shoe:0xeee,cap:null}});return {p,ph:i*5.2}});
    const spots=[0xfff0c0,0xff6aa8,0x6ab8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.3,26);l.position.set(-4+i*4,7,0);root.add(l);return l});
    const conf=[];for(let i=0;i<60;i++)conf.push(glow(.12,.12,.02,[0xffd23f,0xff6a9a,0x6ad8ff,0xffffff][i%4],rand(-6,6),rand(1,8),rand(-8,8),root));
    o.tick=T=>{wk.forEach(w=>{const t=((T*.35+w.ph)%16)/16,z=-6+t*15.6;w.p.g.position.set(o.cx+.75,.62,z);w.p.g.rotation.y=Math.PI});fl.forEach((f,i)=>f.visible=Math.sin(T*10+i*3.3)>.9);spots.forEach((l,i)=>{l.intensity=1.1+Math.abs(Math.sin(T*1.7+i*2))*.8;l.position.x=Math.sin(T*.6+i*2)*5});conf.forEach((m,i)=>{m.position.y-=.035+(i%4)*.01;if(m.position.y<.5)m.position.y=8})};
  })();
})();
