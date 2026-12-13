/* ===== 🎶 음악방송 무대(뮤직 라이브): LED 벽 · 계단 무대 · 크레인 카메라 · 응원봉 팬석 · 군무 ===== */
(function(){
  const {root,B,o}=homeScene('music_show',28,18,9.5,0x1a1430,0x201a3a,0x0e0a1e,'carpet',null,{stand:{x:0,y:.7,z:-3.4,yaw:Math.PI},sit:{x:0,y:.7,z:-3.4,yaw:Math.PI}},{pos:[0,4.6,13.5],look:[0,2.4,-4.5]},{hemi:.85,sun:.15},0x0a0618);
  B(20,.7,8,0x2a2048,0,.35,-5.6);B(20.2,.08,8.2,0xe8e0ff,0,.74,-5.6,{ns:true});
  for(let i=0;i<4;i++)B(14-i*.8,.2,1,0x3a2c68,0,.2+i*.2,-1.4+i*.5,{ns:true});   // 무대 앞 계단
  /* LED 벽 */
  B(19,7,.3,0x0e0a1e,0,4.6,-9.2);
  canvasPlane(18,6.4,900,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a0a6a');g.addColorStop(.5,'#ff3a9a');g.addColorStop(1,'#2a6aff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<20;i++)c.fillRect(i*48,0,16,h);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=22;c.font="bold 92px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('MUSIC LIVE',w/2,h/2-20);c.font="bold 36px 'Malgun Gothic',sans-serif";c.fillText('이번 주 1위 후보',w/2,h/2+60)},root,0,4.6,-9);
  const bulbs=[];for(let i=0;i<22;i++)bulbs.push(glow(.4,.4,.4,[0xff4a9a,0x4ab8ff,0xffd23f][i%3],-9+i*.86,8.4,-8.7,root));
  /* 크레인 카메라와 지상 카메라 */
  const tl=[];
  const jib=new THREE.Group();jib.position.set(-6,0,4);root.add(jib);box(.2,3,.2,0x333,0,1.5,0,jib,{ns:true});box(.2,.2,6,0x333,0,3,-2,jib,{ns:true});box(.9,.7,1.2,0x15151a,0,3,-5,jib);tl.push(glow(.12,.12,.12,0xff3a3a,.3,3.4,-4.4,jib));
  for(const x of[6,0]){const c=new THREE.Group();c.position.set(x,0,x===0?6:5);c.rotation.y=x===0?Math.PI:Math.PI+.3;root.add(c);box(.14,1.2,.14,0x333,0,.9,0,c,{ns:true});box(.9,.7,1.3,0x15151a,0,1.8,0,c);box(.5,.5,.5,0x15151a,0,1.8,.8,c,{ns:true});tl.push(glow(.12,.12,.12,0xff3a3a,.3,2.2,-.3,c))}
  /* 팬석: 양옆 계단 객석과 응원봉 */
  const sticks=[];
  for(const sx of[-1,1])for(let r=0;r<3;r++){B(4,.5+r*.4,2.4,0x2a2048,sx*10.4,.25+r*.2,-1.4+r*2.2,{ns:true})}
  const FC=[0xff6a9a,0x6ab8ff,0xffd23f,0xb06aff,0x3aff9a];
  for(const sx of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=sx*(9+i*.9),z=-2.2+r*2.2;addNpc(o,x,z,sx<0?Math.PI*.5:-Math.PI*.5,{pose:(i+r)%3?'cheers':'wave',y:.5+r*.4,age:16+((i*5+r*3)%14),male:(i+r)%3===0,outfit:{top:FC[(i+r)%5],bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});sticks.push(glow(.18,.8,.18,FC[(i+r*2)%5],x+(sx<0?.4:-.4),1.9+r*.4,z,root))}
  /* 무대 위: 노래하는 가운데와 군무 */
  const GP=[0xff6a9a,0x6ab8ff,0xffd23f,0xb06aff,0x3aff9a,0xffffff];
  for(let i=0;i<6;i++){const x=-6+i*2.4;addNpc(o,x,-6.4+(i%2)*1,0,{job:'아이돌',tint:true,pose:'dance',y:.74,age:19+i,male:i%3===1,outfit:{top:GP[i],bottom:i%2?0x15151a:GP[i],jacket:null,tie:null,skirt:i%2===0&&i!==2,ribbon:null,shoe:0xeee,cap:null}})}
  /* MC 데스크 */
  B(5,.9,1.1,0xe8e0ff,9,.45,3.6);for(let i=0;i<3;i++)B(.3,.02,.2,0x2a2a32,7.6+i*1.2,.92,3.6,{ns:true});
  addNpc(o,8.2,5,Math.PI,{pose:'idle',age:30,male:true,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x2a2a4a,tie:0xcc3a3a,skirt:false,ribbon:null,shoe:0x222,cap:null}});addNpc(o,9.8,5,Math.PI,{pose:'wave',age:27,male:false,outfit:{top:0xff6a9a,bottom:0xff6a9a,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee,cap:null}});
  const spots=[0xfff0c0,0xff6aa8,0x6ad8ff,0xb06aff].map((c,i)=>{const l=new THREE.PointLight(c,1.4,28);l.position.set(-6+i*4,8,-3);root.add(l);return l});
  const beams=[0,1,2,3,4].map(i=>{const m=new THREE.Mesh(new THREE.ConeGeometry(1.6,10,14,1,true),new THREE.MeshBasicMaterial({color:[0xff6aa8,0x6ad8ff,0xfff0c0,0xb06aff,0x3aff9a][i],transparent:true,opacity:.11,side:THREE.DoubleSide,depthWrite:false}));m.position.set(-8+i*4,5.4,-5);root.add(m);return m});
  const jets=[steam(root,-8,.8,-7.6,5,0xffffff,5,3.4,1.4),steam(root,8,.8,-7.6,5,0xffffff,5,3.4,1.4)];
  o.tick=T=>{spots.forEach((l,i)=>{l.intensity=1.1+Math.abs(Math.sin(T*1.8+i*2))*.9;l.position.x=Math.sin(T*.8+i*2)*6});beams.forEach((m,i)=>{m.rotation.z=Math.sin(T*.9+i)*.5;m.rotation.x=Math.cos(T*.7+i*1.3)*.25});bulbs.forEach((m,i)=>setC(m,Math.sin(T*5-i*.5)>0?[0xff4a9a,0x4ab8ff,0xffd23f][i%3]:0x3a2a58));sticks.forEach((m,i)=>{m.position.y+=Math.sin(T*6+i)*.012;setC(m,Math.sin(T*4+i*1.3)>-.5?FC[i%5]:0x3a2a58)});tl.forEach(m=>setC(m,Math.sin(T*3)>0?0xff3a3a:0x5a1a1a));jets.forEach(f=>f(T));jib.rotation.y=Math.sin(T*.5)*.4};
})();
