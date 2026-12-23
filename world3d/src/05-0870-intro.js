/* ===== 🎬 자기소개 무대: 새 인생을 뽑을 때 주인공이 서 있는 따뜻한 저녁 마을 언덕 ===== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  const mat=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.9:r});
  const add=(m,x,y,z)=>{m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m};
  /* 하늘: 위는 푸른 저녁, 아래는 노을 */
  canvasPlane(120,60,640,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3d5a9e');g.addColorStop(.42,'#a58ac4');g.addColorStop(.7,'#ffa987');g.addColorStop(1,'#ffd9a3');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(255,246,220,.9)';c.beginPath();c.arc(w*.72,h*.62,h*.075,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.22)';for(const [x,y,s] of [[.2,.3,1],[.45,.2,.8],[.8,.28,1.1],[.62,.42,.7]]){for(let i=0;i<4;i++){c.beginPath();c.ellipse(w*x+i*18*s,h*y+(i%2)*5,34*s,12*s,0,0,7);c.fill()}}
  },root,2,16,-30);
  /* 땅: 잔디 언덕 + 먼 언덕 */
  add(new THREE.Mesh(new THREE.CylinderGeometry(70,70,.3,48),mat(0x5f9d58)),0,-.55,0);
  for(const [x,z,sx,sy,c] of [[-16,-17,16,3.6,0x4e8a5a],[10,-21,20,4.6,0x447d56],[26,-15,13,3,0x56935a],[-34,-25,22,5.4,0x3d7253]])add(new THREE.Mesh(new THREE.SphereGeometry(1,24,12),mat(c)),x,-.4,z).scale.set(sx,sy,sx*.45);
  /* 나무 */
  const tree=(x,z,s,c)=>{const g=new THREE.Group();const t=new THREE.Mesh(new THREE.CylinderGeometry(.12,.17,1,8),mat(0x7a5638));t.position.y=.5;g.add(t);for(let i=0;i<3;i++){const k=new THREE.Mesh(new THREE.ConeGeometry(.95-i*.2,1.15,10),mat(c));k.position.y=1.25+i*.65;g.add(k)}g.scale.setScalar(s);g.position.set(x,-.4,z);g.traverse(m=>{m.castShadow=true});root.add(g)};
  tree(-4.6,-4.2,1.3,0x3f8a4f);tree(-6.4,-2.2,1.05,0x4a9a58);tree(5.8,-4.8,1.5,0x3a804a);tree(7.6,-2.6,1.1,0x4a9a58);tree(-8.8,-6,1.7,0x347a47);tree(10.4,-6.5,1.6,0x347a47);
  /* 무대 받침: 크림색 원판 + 금빛 띠 */
  add(new THREE.Mesh(new THREE.CylinderGeometry(2.5,2.65,.34,48),mat(0x8f6e48,.85)),0,-.17,0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.1,.04,48),mat(0xa98a5e,.85)),0,.01,0);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.38,.05,10,64),new THREE.MeshBasicMaterial({color:0xffc94a}));ring.rotation.x=Math.PI/2;ring.position.y=.02;root.add(ring);
  /* 아래에서 올라오는 빛줄기 */
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.7,2.1,6,36,1,true),new THREE.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));beam.position.y=3;root.add(beam);
  /* 반딧불이 같은 빛 알갱이 */
  const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,248,210,1)');r.addColorStop(.35,'rgba(255,230,150,.55)');r.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
  const sp=[];for(let i=0;i<34;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,transparent:true,depthWrite:false,opacity:.9}));const sc=rand(.18,.5);s.scale.set(sc,sc,1);s.position.set(rand(-6,7),rand(.4,4.2),rand(-5,2.5));s.userData.b=s.position.y;s.userData.p=rand(0,6);root.add(s);sp.push(s)}
  /* 조명: 따뜻한 앞빛 + 뒤쪽 푸른 테두리빛 */
  const key=new THREE.SpotLight(0xfff0d8,.8,20,.7,.55);key.position.set(2.5,6,5);key.target.position.set(0,1,0);key.castShadow=true;root.add(key);root.add(key.target);
  const rim=new THREE.PointLight(0x9ac4ff,1.1,16);rim.position.set(-3,3.2,-3);root.add(rim);
  const warm=new THREE.PointLight(0xffb27a,.45,16);warm.position.set(4,2,3);root.add(warm);
  regScene('intro_stage',{root,cx,noTidy:true,meshList:[],   /* 정리(끼임·앉기) 계산을 건너뛴다: 서 있는 무대라 걸상이 필요 없다 */
    spots:{stand:{x:0,y:0,z:0,yaw:.28}},
    /* 몸 전체가 보이게 멀리서, 주인공이 왼쪽 가운데에 오도록 오른쪽(카드 쪽)을 바라본다 */
    cam:{pos:[1.4,1.05,3.7],look:[1.4,1.02,0]},env:{hemi:.75,sun:.4},bg:0xf2a97c,
    tick:T=>{sp.forEach((m,i)=>{const u=m.userData;m.position.y=u.b+Math.sin(T*.8+u.p)*.25;m.position.x+=Math.sin(T*.5+u.p)*.003;m.material.opacity=.45+.45*Math.sin(T*1.6+u.p)});beam.material.opacity=.09+.03*Math.sin(T*1.3)}});
})();
