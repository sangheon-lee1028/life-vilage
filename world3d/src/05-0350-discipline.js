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
(function(){   // 🪑 분노 조절 교육: 둥글게 앉아 숨 고르기
  const {root,B,o}=homeScene('anger_class',12,9,4,0xd8c8a8,0xf6f0e0,0x9a8a6a,'wood',null,{sit:{x:0,y:0,z:2.3,yaw:Math.PI},stand:{x:0,y:0,z:2.3,yaw:Math.PI}},{pos:[7.4,6.2,7.2],look:[0,.9,0]},{hemi:.85,sun:.45},0xe8e0cc);
  B(4,.04,4,0xe8d8b8,0,.03,0,{ns:true});
  const R=2.3,pos=[];for(let i=0;i<6;i++){const a=i*Math.PI/3,x=Math.sin(a)*R,z=Math.cos(a)*R;pos.push([x,z,a]);B(.8,.14,.8,0x6a8a8a,x,.5,z);B(.8,.7,.12,0x6a8a8a,x+Math.sin(a)*.4,.9,z+Math.cos(a)*.4);B(.12,.5,.12,0x555,x,.25,z,{ns:true})}
  B(2.4,1.6,.12,0xf8f8f8,0,2.4,-4.4);canvasPlane(2.2,1.5,330,225,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#d23a3a';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('화가 날 때',w/2,50);c.fillStyle='#2a5fa8';c.font="26px 'Malgun Gothic',sans-serif";['1. 멈춘다','2. 숨을 4초 들이쉰다','3. 4초 내쉰다','4. 말로 표현한다'].forEach((t,i)=>c.fillText(t,w/2,95+i*34))},root,0,2.4,-4.32);
  B(.5,.5,.5,0xb06a3a,-4.8,.25,-3);B(.7,.8,.7,0x3f9a4a,-4.8,.9,-3,{ns:true});B(.5,.5,.5,0xb06a3a,4.8,.25,-3);B(.7,.8,.7,0x3f9a4a,4.8,.9,-3,{ns:true});
  B(.5,.4,.5,0xf4f4f0,0,.1,0,{ns:true}).visible=false;
  const l=new THREE.PointLight(0xfff2d8,.8,22);l.position.set(0,3.4,0);root.add(l);
  addNpc(o,pos[3][0],pos[3][1],pos[3][2]+Math.PI,{pose:'sit',age:38,male:false,outfit:{top:0xf6f6f6,bottom:0x4a5a7a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xddd}});   // 상담사
  [[1,24,true],[2,19,true],[4,31,false],[5,22,true]].forEach(([k,a,m])=>addNpc(o,pos[k][0],pos[k][1],pos[k][2]+Math.PI,{pose:'sit',age:a,male:m}));
})();
