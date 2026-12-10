/* ===== 🎬 자기소개 무대: 새 인생을 뽑을 때 왼쪽에 주인공의 모습을 보여 주는 작은 스튜디오 ===== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  const floor=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.6,.3,40),new THREE.MeshStandardMaterial({color:0x3a3060,roughness:.8}));floor.position.set(0,-.15,0);floor.receiveShadow=true;root.add(floor);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(70,70,.2,40),new THREE.MeshBasicMaterial({color:0x120c24}));base.position.set(0,-.4,0);root.add(base);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(3.2,.06,8,48),new THREE.MeshBasicMaterial({color:0xf0c040}));ring.rotation.x=Math.PI/2;ring.position.y=.02;root.add(ring);
  canvasPlane(60,30,800,400,(c,w,h)=>{const g=c.createRadialGradient(w*.4,h*.55,20,w*.5,h*.5,w*.6);g.addColorStop(0,'#5a3f9a');g.addColorStop(.5,'#2a2050');g.addColorStop(1,'#0e0a1e');c.fillStyle=g;c.fillRect(0,0,w,h)},root,2,10,-9);
  const sp=[];for(let i=0;i<40;i++)sp.push(glow(.08,.08,.08,[0xffe9a0,0xffffff,0x9ad8ff][i%3],rand(-9,12),rand(.5,9),rand(-6,-1),root));
  for(const [c,x] of[[0xffe0b0,-2],[0xb0c8ff,5]]){const l=new THREE.PointLight(c,1.1,20);l.position.set(x,4,5);root.add(l)}
  const sp2=new THREE.SpotLight(0xfff0d8,1.3,18,.6,.5);sp2.position.set(0,7,4);sp2.target.position.set(0,1,0);root.add(sp2);root.add(sp2.target);
  regScene('intro_stage',{root,cx,spots:{stand:{x:0,y:0,z:0,yaw:.35},sit:{x:0,y:0,z:0,yaw:.35}},cam:{pos:[1.75,1.15,2.55],look:[1.1,.92,0]},env:{hemi:.9,sun:.5},bg:0x120c24,tick:T=>sp.forEach((m,i)=>{m.position.y+=Math.sin(T+i)*.002;m.visible=Math.sin(T*2+i*1.7)>-.5})});
})();
