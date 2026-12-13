/* ===== 학폭 처분: 교내 봉사 · 출석 정지(반성문) ===== */
(function(){   // 🧹 교내 봉사: 복도와 운동장을 쓸고 쓰레기를 줍는다
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,40,0xc9c3b4,0,'stone');
  B(30,6,1.2,0xe8d8b0,0,3,-12);for(let i=0;i<7;i++){B(2,2,.2,0x9fd3f2,-12+i*4,3.6,-11.3,{ns:true});B(2,2,.2,0x9fd3f2,-12+i*4,.4,-11.3,{ns:true}).visible=false}
  B(30,.5,2,0xd8c8a0,0,.25,-10);canvasPlane(6,1,600,100,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('교내 봉사 활동 중',w/2,h/2)},root,-4,1.8,-8.6);
  for(const [x,z] of[[-8,-6],[-2,-3],[3,-7],[7,-2],[-5,1],[2,2],[9,-6]]){B(.5,.05,.4,[0xffd23f,0xe85a3a,0xcfd8de,0x9be07a][Math.abs(x)%4],x,.04,z,{ns:true});B(.3,.05,.3,0xf4f4f0,x+.6,.04,z+.3,{ns:true})}
  B(.9,1,.9,0x4a6a8a,6,.5,-6);B(1,.14,1,0x3a5a7a,6,1.05,-6,{ns:true});B(.6,.6,.6,0x2a6a4a,-9,.3,-2);B(.5,.5,.5,0x2a6a4a,-8.4,.25,-1.4);   // 쓰레기통 · 봉투
  for(const x of[-14,12])treeIn(root,x,-4,1,0xe8a838,0xf0b848);
  const path=[[-8,-2],[8,-2],[8,1],[-8,1]];
  const o=regScene('school_service',{root,cx,big:true,spots:{stand:{x:-4,y:0,z:-.5,yaw:Math.PI/2}},cam:{pos:[2,9,13],look:[0,.8,-1.4]},env:{hemi:.9,sun:.7},bg:0xcfeaff,path});
  const VEST=(m)=>({top:0xffd23f,bottom:m?0x3a3f52:0x6a5a7a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee});
  addNpc(o,0,0,0,{path:[[-8,2.6],[8,2.6]],sp:.7,d:3,age:16,male:false,outfit:VEST(false)});
  addNpc(o,5.4,-4,Math.PI,{pose:'idle',age:42,male:true,outfit:{top:0x4a5a7a,jacket:0x2a3040,bottom:0x2a3040,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222}});   // 지켜보는 선생님
  addNpc(o,0,0,0,{path:[[10,6],[-10,6]],sp:1.3,d:2,age:16,male:true});addNpc(o,0,0,0,{path:[[-10,7.2],[10,7.2]],sp:1.1,d:5,age:16,male:false});
})();
(function(){   // ✍️ 출석 정지: 텅 빈 방에 혼자 앉아 반성문을 쓴다
  const {root,B,o}=homeScene('school_suspend',10,8,3.6,0xb8a880,0xe8e4d8,0x8a7a5a,'wood',null,{sit:{x:0,y:0,z:.2,yaw:0},stand:{x:0,y:0,z:1.6,yaw:0}},{pos:[5.4,4.2,6.6],look:[0,1.1,-.2]},{hemi:.55,sun:.25},0x9a9484);
  B(1.4,.14,1,0xcdb88a,0,.98,-.7);for(const [dx,dz] of[[-.6,-.4],[.6,-.4],[-.6,.4],[.6,.4]])B(.1,.95,.1,0x6a4a2a,dx,.5,-.7+dz,{ns:true});
  B(.7,.03,.5,0xfffdf0,0,1.06,-.7,{ns:true});B(.04,.03,.3,0x2a2a2a,.3,1.07,-.6,{ns:true});
  B(1,.5,1,0x8a6a42,0,.25,.5,{ns:true});
  for(let i=0;i<8;i++)B(.5,.03,.35,0xfffdf0,-1.2+i*.04,1.07+i*.03,-.4,{ns:true}).visible=false;
  B(.14,2,3,0x9fd3f2,4.9,2.2,-1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.45});
  canvasPlane(1.6,.6,200,75,(c,w,h)=>{c.fillStyle='#fffdf0';c.fillRect(0,0,w,h);c.fillStyle='#8a2a2a';c.font="bold 32px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('반 성 문',w/2,h/2)},root,0,2.5,-3.88);
  B(.9,.9,.1,0xf4f0e0,-3,2.6,-3.9);B(.4,.4,.06,0x333,-3,2.6,-3.82,{ns:true});   // 벽시계
  B(2.2,.8,1.1,0x6a4a2a,-3.2,.4,-3);B(.9,.5,.5,0xe8e4d8,-3.2,1.1,-3,{ns:true});
  const l=new THREE.PointLight(0xfff0d0,.6,16);l.position.set(0,3,1);root.add(l);
  addNpc(o,-3.2,-2,Math.PI,{pose:'sit',age:44,male:false,outfit:CASUAL(0x8a8a9a,0x3a3f52)});   // 지켜보는 선생님
  
})();
