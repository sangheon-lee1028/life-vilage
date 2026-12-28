/* ===== 폭력 뒤의 처분과 교육: 학폭위 · 분노 조절 교육 ===== */
(function(){   // ⚖️ 학교폭력대책심의위원회: 긴 책상 앞에 서서 이야기를 듣는다
  const {root,B,o}=homeScene('school_committee',13,9,4.2,0xb8a88a,0xe8e2d4,0x6a5a42,'wood',null,{stand:{x:-1.2,y:0,z:1.6,yaw:Math.PI},sit:{x:-1.2,y:0,z:1.6,yaw:Math.PI}},{pos:[7.6,4.6,5.6],look:[0,1.4,-.4]},{hemi:.7,sun:.35},0xd8d0bc);
  B(8.6,.14,1.5,0x6a4a2a,0,1.05,-2.1);B(8.6,.9,.2,0x5a3a22,0,.55,-1.4,{ns:true});
  for(let i=0;i<5;i++){const x=-3.2+i*1.6;B(.7,.1,.3,0xf4f0e0,x,1.15,-1.9,{ns:true});B(.5,.04,.4,0xffffff,x+.1,1.14,-2.3,{ns:true});B(.9,.5,.8,0x4a3a2a,x,.3,-3.1,{ns:true});B(.9,1,.12,0x4a3a2a,x,1,-3.5,{ns:true})}
  canvasPlane(5.4,.9,540,90,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a3a5a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('학교폭력대책심의위원회',w/2,h/2)},root,0,3.4,-4.38);
  B(.12,2.4,.12,0x666,-5.2,1.2,-4.2,{ns:true});B(1.4,.9,.06,0x2a5fa8,-4.6,2.7,-4.2,{ns:true});   // 태극기 느낌의 깃발
  B(2.2,.5,1.2,0x8a6a4a,-5,.25,1.5,{ns:true});
  const l=new THREE.PointLight(0xfff4e0,.8,24);l.position.set(0,3.6,0);root.add(l);
  const SUIT=(c)=>({top:0xf6f6f6,jacket:c,bottom:c,tie:0x7a2a2a,skirt:false,ribbon:null,shoe:0x222});
  [[-3.2,true,52],[-1.6,false,45],[0,true,58],[1.6,false,41],[3.2,true,49]].forEach(([x,m,a])=>addNpc(o,x,-3.18,0,{pose:'sit',male:m,age:a,outfit:SUIT(0x2a3040)}));
  addNpc(o,.4,1.6,Math.PI,{pose:'idle',age:44,male:false,outfit:CASUAL(0xc8a0b0,0x4a4a56)});   // 함께 불려 온 보호자
})();
