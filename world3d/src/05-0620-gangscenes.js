/* ===== 일진·조직 장면: 아지트(당구대·소파·네온) · 나와바리(밤거리 네온) =====
 * 싸움 장면은 05-0530-fight.js (fight_hit · fight_stab). 이 파일은 모여 있는 모습과 거리 모습만 담는다. */
(function(){
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a32,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* 🎱 아지트 */
  (function(){
    const {root,B,o}=homeScene('gang_hq',14,10,4.2,0x3a3040,0x2a2433,0x1a1622,'wood',null,{stand:{x:1.2,y:0,z:2.4,yaw:Math.PI},sit:{x:1.2,y:0,z:2.4,yaw:Math.PI}},{pos:[7.4,4.6,7.6],look:[0,1.2,-.6]},{hemi:.5,sun:.1},0x0e0a14);
    B(3.4,.2,1.8,0x1f6a3a,-1,1.0,-1.2);B(3.6,.3,2,0x4a2a1a,-1,.85,-1.2);for(const dx of[-1.6,1.6])for(const dz of[-.8,.8])B(.2,.9,.2,0x3a2418,-1+dx,.45,-1.2+dz,{ns:true});for(let i=0;i<5;i++)B(.18,.18,.18,[0xe8402a,0xf4f0e0,0x2a8ae8,0xf4d03a,0x222][i],-1.8+i*.4,1.16,-1.2+((i*7)%3-1)*.3,{ns:true});   // 당구대
    B(.05,2,.05,0x6a4a2a,2.5,1.2,-2,{ns:true});   // 큐대
    B(4,.5,1.2,0x5a2a3a,-4.2,.25,-3.8);B(4,1.1,.3,0x5a2a3a,-4.2,.8,-4.3);B(1.4,.5,3,0x5a2a3a,-6,.25,-2.4);   // 소파
    B(2.6,1.1,.8,0x2a2a32,5,.55,-4.2);for(let i=0;i<6;i++)B(.2,.5,.2,[0x2a8a5a,0x8a4a2a,0xc8c8d0][i%3],4.2+i*.3,1.4,-4.2,{ns:true});   // 바 선반
    const neon=canvasPlane(3,.9,300,90,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#ff3a8a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff3a8a';c.shadowBlur=18;c.fillText('NIGHT',w/2,h/2)},root,-1,3.4,-4.9);neon.material.transparent=true;
    const g1=glow(.6,.6,.6,0xff3a8a,-3,3.3,-3,root),g2=glow(.6,.6,.6,0x3a8aff,3,3.3,-3,root);const l1=new THREE.PointLight(0xff4a9a,.8,12);l1.position.set(-3,3,-2);root.add(l1);const l2=new THREE.PointLight(0x3a8aff,.8,12);l2.position.set(3,3,-2);root.add(l2);
    o.tick=T=>{const f=Math.sin(T*1.6)>0;l1.intensity=f?1:.3;l2.intensity=f?.3:1;neon.material.opacity=.7+Math.sin(T*7)*.3};
    const J=(c)=>OUT(c,0x1a1a22,0x2a2a32);
    addNpc(o,-4.2,-2.8,0,{pose:'sit',age:24,male:true,outfit:J(0x3a3a46)});addNpc(o,-1,-3,0,{pose:'idle',age:22,male:true,outfit:J(0xc23a3a)});addNpc(o,2.4,-2.2,-.6,{pose:'idle',age:27,male:true,outfit:J(0x2a2a32)});addNpc(o,4.6,-3.4,0,{pose:'wave',age:20,male:false,outfit:OUT(0xf4d03a,0x3a3a52)});
  })();
  /* 🌃 나와바리: 네온 거리 */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,70,44,0x2e2e36,0,'asphalt');for(let i=-12;i<=12;i+=3)B(1.6,.03,.14,0xf4d020,i,.04,0,{ns:true});
    const cols=[0xff3a8a,0x3a8aff,0xffd23f,0x3aff9a];
    const names=['호프','노래방','PC방','포차','당구장','24시 국밥','안마','24H'];
    for(let i=0;i<8;i++){const x=-15+i*4.3,h=5+((i*5)%4);B(4,h,4,[0x3a3a48,0x4a3a3a,0x3a4a4a][i%3],x,h/2,-8);const c='#'+cols[i%4].toString(16).padStart(6,'0');canvasPlane(3.4,1,300,90,(cv,w,hh)=>{cv.fillStyle='#15151c';cv.fillRect(0,0,w,hh);cv.fillStyle=c;cv.font="bold 40px 'Malgun Gothic',sans-serif";cv.textAlign='center';cv.textBaseline='middle';cv.shadowColor=c;cv.shadowBlur=14;cv.fillText(names[i],w/2,hh/2)},root,x,3.2,-5.95);glow(.8,.8,.05,0xffe08a,x-1,1.6,-5.95,root)}
    for(const x of[-12,-3,6,15]){B(.16,4.4,.16,0x555a66,x,2.2,-4,{ns:true});glow(.5,.14,.3,0xfff2b0,x+.2,4.3,-4,root)}
    const car=(x,z,c,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;root.add(g);box(4.2,.8,1.8,c,0,.7,0,g);box(2.2,.7,1.7,c,-.2,1.4,0,g);box(1.9,.5,1.7,0x2a3a4a,-.2,1.42,0,g,{ns:true});for(const [wx,wz] of[[-1.4,.9],[1.4,.9],[-1.4,-.9],[1.4,-.9]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.28,14),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(wx,.38,wz);g.add(w)}glow(.06,.2,.35,0xfff4d0,2.1,.8,.6,g);glow(.06,.2,.35,0xfff4d0,2.1,.8,-.6,g)};
    car(-8,3.6,0x1a1a22,0.1);car(9,4,0x2a2a32,-.15);
    const o=regScene('gang_turf',{root,cx,spots:{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},cam:{pos:[8,3.8,9.5],look:[0,1.5,-2]},env:{hemi:.5,sun:.1},bg:0x0a0e1c});
    const l1=new THREE.PointLight(0xff4a9a,.9,22);l1.position.set(-4,4,-3);root.add(l1);const l2=new THREE.PointLight(0x3a8aff,.9,22);l2.position.set(5,4,-3);root.add(l2);
    o.tick=T=>{const f=Math.sin(T*1.3)>0;l1.intensity=f?1.1:.4;l2.intensity=f?.4:1.1};
    const J=(c)=>OUT(c,0x1a1a22,0x2a2a32);
    addNpc(o,-2.6,.4,.5,{pose:'idle',age:26,male:true,outfit:J(0xc23a3a)});addNpc(o,2.6,.6,-.5,{pose:'idle',age:24,male:true,outfit:J(0x3a3a46)});addNpc(o,-4.6,-1.2,.9,{pose:'wave',age:22,male:true,outfit:J(0x2a2a32)});addNpc(o,4.8,-1,-.8,{pose:'idle',age:30,male:true,outfit:OUT(0xf6f6f6,0x15151c,0x15151c)});
    addNpc(o,0,0,0,{path:[[-12,3],[12,3],[12,5.4],[-12,5.4]],sp:1.2,d:0,age:28,male:false,outfit:OUT(0xf4a8c0,0x3a3a52)});
  })();
  /* 👏 인정 의식: 식구들이 둘러서서 박수를 쳐 준다 */
  (function(){
    const {root,B,o}=homeScene('gang_ceremony',18,12,4.8,0x3a3040,0x2a2433,0x1a1622,'wood',null,{stand:{x:0,y:0,z:1.6,yaw:Math.PI},sit:{x:0,y:0,z:1.6,yaw:Math.PI}},{pos:[0,3.8,10],look:[0,1.7,-1.6]},{hemi:.55,sun:.1},0x0e0a14);
    B(3.4,.05,6,0x8a1a2a,0,.04,-.6,{ns:true});B(3.6,.03,.3,0xe0b04a,0,.07,-3.4,{ns:true});   // 붉은 카펫
    B(5,.9,.9,0x3a2418,0,.45,-4.2);B(5.2,.1,1.1,0x5a3a28,0,.95,-4.2,{ns:true});for(let i=0;i<5;i++)B(.16,.16,.16,0xe8e0d0,-1.6+i*.8,1.08,-4.2,{ns:true});B(.2,.5,.2,0x2fa05a,0,1.25,-4.2,{ns:true});   // 의식 탁자와 술잔
    canvasPlane(5.2,1.1,520,110,(c,w,h)=>{c.fillStyle='#8a1a2a';c.fillRect(0,0,w,h);c.strokeStyle='#e0b04a';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#f4e8c0';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('한 식구',w/2,h/2)},root,0,3.4,-5.88);
    for(const x of[-6,6]){B(.7,.9,.7,0xe8402a,x,3.8,-5,{ns:true});glow(.5,.7,.5,0xffb060,x,3.8,-5,root)}
    const lp=new THREE.PointLight(0xffc880,1.2,26);lp.position.set(0,4,-1);root.add(lp);const lq=new THREE.PointLight(0xff5a8a,.6,20);lq.position.set(-5,3,1);root.add(lq);
    const J=(c)=>OUT(c,0x1a1a22,0x2a2a32);
    const arc=[[-6.4,-1.2],[-4.8,-2.4],[-3.2,-3.3],[3.2,-3.3],[4.8,-2.4],[6.4,-1.2],[-5.6,.4],[5.6,.4]];
    arc.forEach(([x,z],i)=>addNpc(o,x,z,Math.atan2(-x,2-z)*-1+0,{pose:i%4===3?'wave':'clap',age:20+i*2,male:i%3!==2,outfit:J([0x3a3a46,0xc23a3a,0x2a2a32,0x3a5a8a][i%4])}));
    addNpc(o,0,-3.2,0,{pose:'idle',age:46,male:true,outfit:OUT(0xf6f6f6,0x15151c,0x15151c)});
  })();
})();
