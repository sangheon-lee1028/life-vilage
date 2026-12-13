/* ===== 더 많은 장소: 골목(싸움 뒤) · 이삿날 · 펫숍 · 무료급식 봉사 ===== */
(function(){   // 어두운 골목: 직접적인 장면 없이 분위기만
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,40,30,0x3a3a42,0,'asphalt');
  B(30,7,.8,0x6a4a42,0,3.5,-9);B(.8,7,16,0x5a4640,-14,3.5,0);B(.8,7,16,0x5a4640,14,3.5,0);
  for(let i=0;i<14;i++){B(1.8,.5,.06,[0x4a3a34,0x7a5a4a][i%2],-12+i*1.8,1+((i*3)%5),-8.55,{ns:true})}
  canvasPlane(4,2,400,200,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);const cs=['#ff4a9a','#4ad8ff','#ffd23f','#9be07a'];c.lineWidth=10;for(let i=0;i<5;i++){c.strokeStyle=cs[i%4];c.beginPath();c.moveTo(20+i*70,170);c.quadraticCurveTo(60+i*70,20,100+i*70,170);c.stroke()}},root,-5,2.6,-8.5);
  B(2.2,1.6,1.2,0x2f6a4a,6,.8,-7.6);B(2.4,.2,1.4,0x1f4a32,6,1.7,-7.6);B(1.4,1,1,0x4a4a52,-8,.5,-7.4);for(let i=0;i<6;i++)B(.4,.3,.3,[0xcfcfcf,0x8a6a4a,0xe8e8e0][i%3],-6+i*1.2,.15,-6.6+(i%2)*.4,{ns:true});
  lampIn(root,0,-6);const lamp=glow(.5,.14,.2,0xfff2b0,.3,3.28,-6,root);
  const cat=new THREE.Group();cat.position.set(9,0,-4);root.add(cat);box(.5,.3,.3,0x333,0,.2,0,cat);box(.24,.24,.24,0x333,.3,.3,0,cat);box(.4,.06,.06,0x333,-.4,.3,0,cat);
  const o=regScene('alley',{root,cx,spots:{stand:{x:-2,y:0,z:1,yaw:Math.PI}},cam:{pos:[9,6,9],look:[0,1.3,-2]},env:{hemi:.5,sun:.12},bg:0x141828});
  const l=new THREE.PointLight(0xfff0b0,.7,16);l.position.set(.3,3.2,-6);root.add(l);
  addNpc(o,4.5,-2.4,-.6,{pose:'idle',age:20,outfit:{top:0x2a2a32,jacket:0x1a1a22,bottom:0x2a2a32,tie:null,skirt:false,ribbon:null,shoe:0x111}});
  o.tick=(T)=>{const f=Math.sin(T*13)>-.8;setC(lamp,f?0xfff2b0:0x6a5a30);l.intensity=f?.7:.2;cat.rotation.y=Math.sin(T*.7)*.4};
})();
(function(){   // 이삿날: 쌓인 박스와 이삿짐 트럭
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
  roomShell(root,W,D,H,0xd8c8a8,0xf4f0e6,0xc8bca0,'wood');
  const cols=[0xc8a070,0xb88a58,0xd8b888];
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){B(1.2,.9,1.0,cols[(r+c)%3],-3.8+c*1.3,.45+(r>1?0:0),-3+r*.0+ (r*.0),{ns:false}).visible=r===0}
  for(let i=0;i<10;i++)B(1.1,.9,.9,cols[i%3],-4+(i%5)*1.25,.45+Math.floor(i/5)*.9,-3.6);
  B(1.1,.9,.9,cols[1],-1.2,2.2,-3.6);B(2.6,1.6,.4,0xe8dcc4,3,.8,-4);B(.14,1.4,.14,0x8a6a3a,3,.7,-3.7);   // 접힌 매트리스·분리된 가구
  B(1.6,.1,1.2,0xfff0c0,-1,.06,1.6,{ns:true});B(.4,.04,.4,0xcc4a4a,-1,.12,1.6,{ns:true});   // 테이프
  B(1.4,.5,.9,0x8a8a92,3,.25,2);B(.8,.6,.2,0xbfe8ff,3,.9,2);
  const truck=new THREE.Group();truck.position.set(0,0,10);root.add(truck);box(7,3,3,0xf6f6f0,0,1.9,0,truck);box(1.8,2,2.8,0xcc4a3a,4.4,1.3,0,truck);box(.3,.5,2.9,0x222,-2.7,.4,0,truck,{ns:true});for(const x of[-2.4,2.4,4.4])for(const z of[-1.5,1.5])box(.8,.8,.3,0x111,x,.4,z,truck,{ns:true});
  winAt(B,0,3,-D/2,3,2.4,0x9fd3f2);
  const o=regScene('moving',{root,cx,spots:{stand:{x:1,y:0,z:1.4,yaw:Math.PI}},cam:{pos:[9,6.2,8],look:[0,1.2,-.4]},env:{hemi:.85,sun:.5},bg:0xeee8dc});
  addNpc(o,-3,1.4,Math.PI,{pose:'lift',age:30,outfit:{top:0x2a5fa8,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0x2a5fa8}});addNpc(o,4,.4,Math.PI,{pose:'idle',age:52,male:false});
})();
(function(){   // 펫숍·보호소: 유리 케이지 속 강아지·고양이·햄스터
  const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.4;
  roomShell(root,W,D,H,0xf0e4d0,0xfff8ee,0xe8c8a0,'tile');
  const glassM=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.25});
  for(let r=0;r<2;r++)for(let c=0;c<4;c++){const x=-4.4+c*2.9,y=.5+r*1.5;B(2.5,.1,1.5,0xe8f0f4,x,y-.35,-3.6);B(2.5,1.3,1.5,glassM,x,y+.3,-3.6,{ns:true});
  }
  B(4,1.1,1.2,0xf4e8d0,3,.55,2.2);B(4.2,.1,1.3,0xcaa070,3,1.15,2.2);B(.8,.6,.7,0x20222a,4.4,1.5,2.2);
  for(let i=0;i<6;i++)B(.5,.7,.4,[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a,0xff8f3a,0xb08aff][i],-5.2+i*.55,.35,3.6,{ns:true});B(2.2,.2,.8,0xe8d8b0,-4,.1,3.6,{ns:true});   // 사료 포대
  canvasPlane(3,.9,300,90,(c,w,h)=>{c.fillStyle='#ff8fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('새 가족 찾아요',w/2,h/2)},root,0,3.6,-D/2+.1);
  const o=regScene('petshop',{root,cx,spots:{stand:{x:-1,y:0,z:-.8,yaw:0}},cam:{pos:[4.6,3.4,3.6],look:[0,1.3,-3.6]},env:{hemi:.85,sun:.5},bg:0xfff4e8});
  addNpc(o,3,1.2,Math.PI,{pose:'idle',age:34,male:false,outfit:{top:0xffffff,jacket:null,bottom:0x4a4a56,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  /* 케이지 속 진짜 동물들: 강아지 · 고양이 · 햄스터 (makeAnimal 은 뒤 파일에서 정의되므로 처음 그릴 때 만든다) */
  let pets=null;const kinds=[['dog',0],['cat',2],['hamster',0],['cat',1],['hamster',1],['dog',1],['cat',0],['dog',2]],sc=[.5,.7,1,.7,1,.5,.7,.5];
  const base=['idle','sit','idle','sleep','idle','sit','play','sleep'];
  o.tick=T=>{
    if(!pets){pets=[];kinds.forEach(([k,ci],i)=>{const r=Math.floor(i/4),c=i%4,x=-4.4+c*2.9,y=.5+r*1.5;const a=makeAnimal(k,ci);a.g.scale.setScalar(sc[i]);a.g.position.set(x+(i%2?.25:-.25),y-.3,-3.6);a.g.rotation.y=(i%3-1)*.5;root.add(a.g);pets.push(a)})}
    pets.forEach((a,i)=>{const m=((T/9+i*1.7)%4)<.55&&base[i]!=='sleep'?'play':base[i];a.tick(T,m,i*1.9)})};
})();
(function(){   // 무료 급식 봉사
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=10,H=4.6;
  roomShell(root,W,D,H,0xcfc8b4,0xeeeae0,0xa8a090,'tile');
  B(8,1.1,1.2,0xcfd2d8,-1,.55,-3);B(8.2,.1,1.3,0xe8eaee,-1,1.15,-3);for(let i=0;i<4;i++){meshIn(root,cylOf(.5,.5,.5,14),0xb0b4ba,-3.6+i*1.8,1.5,-3);meshIn(root,cylOf(.52,.52,.06,14),0xcc4a4a,-3.6+i*1.8,1.78,-3,false)}
  for(let i=0;i<4;i++)B(.9,.12,.6,0xe8e4dc,-4+i*1.5,1.3,-2.3,{ns:true});
  canvasPlane(5,1.2,500,120,(c,w,h)=>{c.fillStyle='#3f9a4a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 50px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('따뜻한 한 끼',w/2,h/2)},root,-1,3.4,-D/2+.1);
  for(const z of[1.6,3.8])for(let i=0;i<3;i++){B(2.6,.12,1,0xd8c8a0,-5+i*4,.9,z);B(.12,.85,.12,0x6a5a42,-5+i*4,.45,z,{ns:true})}
  const o=regScene('volunteer',{root,cx,spots:{stand:{x:-1.4,y:0,z:-4.2,yaw:0}},cam:{pos:[11,7.2,8.6],look:[0,1.3,-1]},env:{hemi:.85,sun:.4},bg:0xefeadd});
  const APR={top:0xfaf4e0,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333};
  addNpc(o,-3.6,-4.2,0,{pose:'idle',age:42,male:false,outfit:APR});addNpc(o,1.4,-4.2,0,{pose:'idle',age:28,outfit:APR});
  for(const [x,z,a,m] of[[-5,1.6,72,false],[-1,1.6,68,true],[3,1.6,75,false],[-5,3.8,65,true],[3,3.8,70,true]])addNpc(o,x,z,Math.PI,{pose:'sit',age:a,male:m});
})();
