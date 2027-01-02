/* ===== 새 방 2: 무대·영상·음악·와인 8곳 =====
 * dressing_room 분장실 · backstage 무대 뒤 · screening_room 시사실 · location_street 촬영 거리 · dance_studio 안무실 · piano_studio 피아노실 · wine_tasting 시음실 · tea_room 다실 */
/* 💄 분장실 */
(function(){const {root,B}=rmR('dressing_room',13,10,3.6,0x8a5a4a,0xe8d0d0,0xd8b0a8,'wood');const bs=[];
  for(let i=0;i<4;i++){const x=-4.4+i*2.6;B(2,1.8,.12,0x9ac8e8,x,1.9,-4.6,{ns:true});B(2.2,2,.1,0xf4e8e0,x,1.9,-4.68,{ns:true});for(let k=0;k<6;k++){bs.push(glow(.22,.22,.1,0xfff0c0,x-.9+k*.36,3.05,-4.5,root));bs.push(glow(.22,.22,.1,0xfff0c0,x-1.05,1+k*.3,-4.5,root))}B(2,.12,.8,0xf4f0e8,x,.95,-4.2);for(let k=0;k<4;k++)B(.2,.3,.2,[0xe8a0b8,0xd8c060,0xc03a5a,0x7a5acc][k],x-.6+k*.4,1.15,-4.1,{ns:true});chair(root,x,-3.2,0xe8a0b8,0xe8a0b8)}
  B(.08,2,3,0x888,5.7,1,.6,{ns:true});for(let i=0;i<7;i++)B(.5,1.2,.1,[0xe8a0b8,0x6a8aa8,0xc03a5a,0x3a3a4a,0xf4f0e8,0xd8c060,0x7a5acc][i],5.6,1.3,-.6+i*.42,{ns:true});
  B(3,.7,1.2,0xe8d8c8,-3.6,.35,2.4);const l=new THREE.PointLight(0xfff0e0,1,16);l.position.set(0,3,-1);root.add(l)})();
/* 🎭 무대 뒤 */
(function(){const {root,B}=rmR('backstage',16,12,5.2,0x2a2630,0x1c1a22,0x15131a,'wood',{hemi:.5,sun:.2},0x0e0c12);
  for(let i=0;i<8;i++)B(2.2,4.8,.3,i%2?0x6a1a2a:0x8a2a3a,-7+i*2,2.4,-5.2);for(let i=0;i<4;i++){B(1.8,1.1,1,0x2a2a32,-5+i*3.2,.55,-1.5);B(1.8,.12,1.1,0x15151a,-5+i*3.2,1.12,-1.5,{ns:true});for(const dx of[-.7,.7])B(.1,.1,.1,0xcccccc,-5+i*3.2+dx,.8,-.93,{ns:true})}
  glow(4,3.2,.06,0xfff4d0,0,2.6,-4.8,root);const l=new THREE.PointLight(0xfff0c0,1.3,18);l.position.set(0,3.6,-4);root.add(l);B(1.4,.9,.1,0x15151a,5,1.5,2.8,{ns:true});glow(1.2,.7,.04,0x3a7aff,5,1.5,2.86,root);B(1.2,.06,2.5,0xffd23f,-6,.04,3,{ns:true})})();
/* 🎞️ 시사실 */
(function(){const {root,B}=rmR('screening_room',16,12,5,0x3a1c24,0x2a1a22,0x1a1016,'carpet',{hemi:.45,sun:.15},0x0e080c);
  canvasPlane(9,4,630,280,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a3a6a');g.addColorStop(1,'#8a4a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';c.font='bold 60px serif';c.textAlign='center';c.fillText('PREMIERE',w/2,h/2+16)},root,0,3,-5.8);
  for(let r=0;r<4;r++)for(let i=0;i<8;i++){B(.7,.5,.54,0x7a1a2a,-6.2+i*1.7,.25,.26+r*1.7,{ns:true});B(.7,.6,.13,0x7a1a2a,-6.2+i*1.7,.8,.48+r*1.7,{ns:true})}
  const m=new THREE.Mesh(new THREE.BoxGeometry(.6,.05,9),new THREE.MeshBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.12,depthWrite:false}));m.position.set(0,3.4,2);m.rotation.x=.18;root.add(m);const l=new THREE.PointLight(0x8aa8ff,.8,16);l.position.set(0,3,-2);root.add(l)})();
/* 🎬 촬영 거리 */
(function(){const {root,cx}=newRoot(),B=Bx(root);ground(root,40,30,0x5a5a62,0,'asphalt');for(let i=0;i<8;i++)B(2,.02,.5,0xf4f4f0,-14+i*4,.02,0,{ns:true});
  for(let i=0;i<5;i++){const h=5+(i%3)*2;B(5,h,3,[0xc8b8a0,0xa8b8c8,0xd8c0a0,0xb0a090,0xc0a8a8][i],-10+i*5.5,h/2,-9);for(let k=0;k<3;k++)B(.9,1,.1,0xffe8a0,-11.5+i*5.5+k*1.5,h*.6,-7.46,{ns:true})}
  B(.9,.9,2.4,0x3a3e48,5,.45,2);B(.1,1.4,.1,0xcccccc,5,1.1,3.1,{ns:true});B(.4,.3,.6,0x15151a,5,1.9,2,{ns:true});for(const [x,z] of[[-3,3],[8,-2],[-7,1]]){B(.08,2.6,.08,0x555,x,1.3,z,{ns:true});B(1.6,1.6,.08,0xe8e8e8,x,2.4,z+.1,{ns:true})}
  for(const x of[-6,2])glow(.9,.6,.5,0xfff8d8,x,3.6,3.5,root);for(const [x,z] of[[-11,4],[11,3]])lampIn(root,x,z);
  regScene('location_street',{root,cx,spots:{stand:{x:0,y:0,z:1.2,yaw:.6},sit:{x:0,y:0,z:1.2,yaw:.6}},cam:{pos:[8,5,9],look:[0,1.4,-1]},env:{hemi:.85,sun:.8},bg:0xbfe0ff,sky:true})})();
/* 💃 안무실 */
(function(){const {root,B}=rmR('dance_studio',14,10,3.8,0xc8a870,0xf0ece6,0xd8cfae,'wood');for(let i=0;i<4;i++){B(3,2.4,.08,0xbfe0f0,-5.2+i*3.4,1.4,-4.9,{ns:true});B(3.1,2.5,.06,0xdddddd,-5.2+i*3.4,1.4,-4.96,{ns:true})}
  B(10,.08,.1,0xb0a090,0,1.1,-4.6,{ns:true});B(.08,2,.08,0x888,-5.5,.5,-3.4);for(const x of[-6,6])B(.7,1.2,.6,0x15151a,x,.6,-4.4),glow(.4,.4,.04,0x4ab8ff,x,.8,-4.08,root);
  B(.8,.5,.8,0xe84a9a,5.6,.25,2);B(.8,.5,.8,0x4ab8e8,-5.6,.25,2.4);const l=new THREE.PointLight(0xfff4e0,1,18);l.position.set(0,3.4,0);root.add(l)})();
/* 🎹 피아노실 */
(function(){const {root,B}=rmR('piano_studio',12,9,3.8,0x6a4a2e,0x8a7a66,0x4a3220,'wood',{hemi:.6,sun:.3},0x2a2018);B(3.4,.2,2.2,0x15151a,-1.6,1,-1.8);B(3.4,.7,.1,0x15151a,-1.6,.65,-2.9);B(3.2,.14,.6,0xf6f6f0,-1.6,1.12,-.78,{ns:true});for(let i=0;i<9;i++)B(.12,.1,.36,0x15151a,-2.9+i*.34,1.2,-.84,{ns:true});for(const [dx,dz] of[[-1.4,-2.6],[1.4,-2.6],[0,-.9]])B(.14,1,.14,0x15151a,-1.6+dx,.5,-1.8+dz+ (dz>-1?0:0),{ns:true});
  B(1.4,.5,.6,0x15151a,-1.6,.5,.3);for(const [x,c] of[[3.6,0xcc4a4a],[4.6,0xcc4a4a]])B(.9,3.6,.2,c,x,1.9,-4.3);B(2.2,1.5,.1,0xffe8b0,-4,2.2,-4.4,{ns:true});glow(2,1.3,.04,0x1a2a5a,-4,2.2,-4.34,root);B(.5,.9,.5,0xdddddd,3.4,.45,1.2);const l=new THREE.PointLight(0xffe8c0,1,14);l.position.set(-1,3,-1);root.add(l)})();
/* 🍷 시음실 */
(function(){const {root,B}=rmR('wine_tasting',13,10,3.6,0x7a5a3a,0xc8a888,0x5a4028,'wood',{hemi:.6,sun:.3},0x2a1c14);B(7,1.1,1.1,0x4a2e1c,0,.55,-1.8);B(7.2,.1,1.2,0x6a4a2a,0,1.15,-1.8,{ns:true});for(let i=0;i<7;i++){B(.16,.3,.16,0xf0f4ff,-3+i,1.35,-1.8,{ns:true});B(.1,.4,.1,0x5a1a2a,-3+i*1,1.4,-1.5,{ns:true})}
  for(let i=0;i<4;i++){meshIn(root,cylOf(.7,.7,1.1,14),0x6a4a2a,-5+i*3.4,.55,-4.2);B(1.5,.06,.06,0x2a2a2a,-5+i*3.4,.4,-3.7,{ns:true})}canvasPlane(3,1.8,300,180,(c,w,h)=>{c.fillStyle='#1f2a22';c.fillRect(0,0,w,h);c.fillStyle='#f4f0e0';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('오늘의 시음',40,50);c.font="22px 'Malgun Gothic',sans-serif";c.fillText('샤르도네 2018',40,95);c.fillText('피노누아 2016',40,130)},root,4.6,2.4,-4.8);
  for(let i=0;i<3;i++){B(1.2,.1,1.2,0x6a4a2a,-3+i*3,.95,2.2);B(.1,.95,.1,0x4a3020,-3+i*3,.47,2.2,{ns:true})}const l=new THREE.PointLight(0xffd890,1.1,14);l.position.set(0,3,-.5);root.add(l)})();
/* 🍵 다실 */
(function(){const {root,B}=rmR('tea_room',12,9,3.4,0xc8a870,0xe8dcc0,0x8a6a42,'wood',{hemi:.75,sun:.35},0xd8d0b8);for(let i=0;i<3;i++){B(.1,2.2,2.4,0xf4efe0,-4.4+i*2.6,1.1,-4.3,{ns:true});B(2.4,.1,.1,0x6a4a2a,-4.4+i*2.6,2.2,-4.3,{ns:true})}
  B(2.6,.4,1.6,0x6a4a2a,-.4,.2,-.6);B(1.6,.05,1.6,0x4a6a4a,-.4,.42,.4,{ns:true});for(const [x,z] of[[-1.8,-.6],[1,-.6],[-.4,1.1]])B(.9,.12,.9,0xb04a3a,x,.1,z,{ns:true});B(.3,.2,.3,0x2a2a2a,-.2,.5,-.5,{ns:true});B(.2,.16,.2,0xf4f0e8,-.8,.48,-.4,{ns:true});
  for(let i=0;i<4;i++){box(.02,.8,.02,0x333,-5+i*3,3.1,0,root,{ns:true});glow(.5,.6,.5,0xffb868,-5+i*3,2.5,0,root)}for(const x of[4.6]){B(.7,.7,.7,0x8a6a4a,x,.35,2.4);B(.9,1.2,.9,0x3f9a4a,x,1.2,2.4)}})();
