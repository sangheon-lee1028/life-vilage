/* ===== 간호사 전용 장면: 병동 회진(환자 상태·수액) · 간호사 스테이션 ===== */
(function(){
  const PI=Math.PI;
  const NURSE=(c)=>({top:c,bottom:c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf4f4f4,cap:null});
  const PAT=(c)=>({top:c,bottom:0xc8d8e8,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const mk=(root)=>{const M=(geo,c,x,y,z,em)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0}));m.position.set(x,y,z);root.add(m);return m};return {M}};
  /* 🩺 병동 회진: 침대 4개, 수액 걸이(떨어지는 방울), 바이탈 모니터 */
  (function(){
    const {root,B,o}=homeScene('ward_round',15,9,3.6,0xdfe8ec,0xf0f6f8,0xa8b8c0,'concrete',null,{stand:{x:1.4,y:0,z:.9,yaw:-PI*.5},sit:{x:1.4,y:0,z:.9,yaw:-PI*.5}},{pos:[8.6,5.6,8.2],look:[0,1.0,-.6]},{hemi:.95,sun:.4},0xe8f0f4);
    const {M}=mk(root);
    const drops=[];
    for(let i=0;i<4;i++){
      const x=-5.4+i*3.6;
      B(1.2,.5,2.2,0xffffff,x,.5,-2.3);B(1.2,.12,.5,0x5a8ac8,x,.8,-1.35,{ns:true});B(1.1,.3,1.0,0xf4f4f8,x,.85,-2.9,{ns:true});
      B(.9,.5,1.5,i%2?0x9ac8e0:0xe8c8d8,x,.95,-2.0,{ns:true});
      /* 수액 걸이 */
      B(.06,2.5,.06,0x9a9aa4,x+.95,1.25,-2.0,{ns:true});B(.6,.06,.06,0x9a9aa4,x+.95,2.5,-2.0,{ns:true});
      B(.28,.4,.1,0xcfe8f4,x+.8,2.25,-2.0,{ns:true});B(.2,.28,.04,0x9ad0e8,x+.8,2.25,-1.94,{ns:true});
      B(.02,.9,.02,0xdfeaf0,x+.8,1.6,-2.0,{ns:true});
      const d=M(new THREE.SphereGeometry(.035,8,8),0xaee0f8,x+.8,1.95,-2.0,0x6ac0e8);drops.push(d);
      /* 바이탈 모니터 */
      B(.7,.5,.12,0x1a1a22,x-.7,1.7,-3.9,{ns:true});glow(.6,.4,.04,0x2aff8a,x-.7,1.7,-3.82,root);
      addNpc(o,x,-2.0,0,{pose:'sleep',age:60-i*8,male:i%2===0,outfit:PAT(i%2?0xc8e0f0:0xf0d8e0)});
    }
    for(let i=0;i<4;i++)B(.04,2.4,1.9,0xe8f0e8,-3.6+i*3.6,1.8,-.9,{ns:true}).visible=false;
    B(6,.04,.2,0xd8e8e0,0,3.4,-1.2,{ns:true});
    o.tick=(T)=>{for(let i=0;i<drops.length;i++){const ph=(T*.9+i*.37)%1;drops[i].position.y=2.05-ph*.9;drops[i].visible=ph<.9}};
    /* 약 카트 + 차트 카트 */
    B(1.2,.8,.6,0xe8e8ee,-5.2,.5,2.2);B(1.2,.06,.7,0xcfd4dc,-5.2,.94,2.2,{ns:true});for(let i=0;i<5;i++)B(.16,.26,.16,[0xe84a4a,0x4a8ae8,0xf0c84a][i%3],-5.6+i*.24,1.12,2.2,{ns:true});
    B(1,.9,.5,0x9acbe8,-3.4,.5,2.6);B(.8,.5,.04,0x15151c,-3.4,1.2,2.4,{ns:true});glow(.7,.4,.02,0x9acbe8,-3.4,1.2,2.42,root);
    /* 간호사들: 한 명은 맥박 체크, 한 명은 수액 확인 */
    addNpc(o,-2.2,-1.0,0,{job:'간호사',tint:true,pose:'idle',age:29,male:false,outfit:NURSE(0xf8b8c8)});
    addNpc(o,2.8,-1.0,PI,{job:'간호사',tint:true,pose:'idle',age:34,male:false,outfit:NURSE(0xb8e0f0)});
  })();
  /* 🗂️ 간호사 스테이션: 카운터, 호출 램프판, 차트 선반, 약 서랍 */
  (function(){
    const {root,B,o}=homeScene('nurse_station',14,9,3.6,0xdfe8ec,0xeef4f6,0x9aa8b0,'concrete',null,{stand:{x:.8,y:0,z:-.6,yaw:0},sit:{x:.8,y:0,z:-.6,yaw:0}},{pos:[8.4,5.4,8.2],look:[0,1.2,-.4]},{hemi:.95,sun:.4},0xe8f0f4);
    const {M}=mk(root);
    B(8.6,1.0,1.1,0xf4f4f8,0,.5,1.1);B(8.8,.1,1.3,0x5a8ac8,0,1.05,1.1,{ns:true});
    for(const x of[-2.8,0,2.8]){B(.9,.55,.06,0x15151c,x,1.55,.9,{ns:true}).rotation.x=-.25;glow(.8,.45,.03,0x9acbe8,x,1.55,.93,root)}
    for(let i=0;i<8;i++)B(.4,.02,.3,0xffffff,-3.4+i*.95,1.12,1.4,{ns:true});
    /* 뒷벽: 호출 램프판 + 차트 선반 + 약 서랍 */
    B(5,1.4,.12,0x2a2e36,-2.2,2.5,-4.3,{ns:true});
    const lamps=[];for(let r=0;r<2;r++)for(let c=0;c<8;c++){const L=glow(.34,.34,.04,0x2aff6a,-4.4+c*.6,2.9-r*.7,-4.2,root);lamps.push(L)}
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(1,.5,.5,0xe4e8ee,3.6+i*0+0,.5+j*.62,-3.6+i*0,{ns:true}).visible=false;
    B(2.6,2.4,.6,0xdfe4ea,3.4,1.2,-4.0);for(let j=0;j<4;j++)for(let k=0;k<3;k++)B(.7,.4,.04,[0x4a8ae8,0xe8a04a,0x8ac87a][(j+k)%3],2.7+k*.7,.5+j*.55,-3.68,{ns:true});
    B(1.6,.6,.04,0xf6f6f8,-5.6,2.6,-4.3,{ns:true});canvasPlane(1.5,.5,150,50,(c,w,h)=>{c.fillStyle='#f6f6f8';c.fillRect(0,0,w,h);c.fillStyle='#c83a5a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('간호사 스테이션',w/2,h/2)},root,-5.6,2.6,-4.25);
    o.tick=(T)=>{for(let i=0;i<lamps.length;i++){const on=(Math.sin(T*.7+i*1.9)>.92);try{lamps[i].material.color.setHex(on?0xff4a3a:0x2aff6a)}catch(e){}}};
    /* 환자 침대 이동 베드 */
    B(1.1,.4,2.0,0xffffff,-5.4,.55,-1.2);B(1.1,.1,2.0,0x9ac8e0,-5.4,.9,-1.2,{ns:true});
    addNpc(o,-1.6,.2,PI,{job:'간호사',tint:true,pose:'idle',age:27,male:false,outfit:NURSE(0xf8b8c8)});
    addNpc(o,1.8,.2,PI,{job:'간호사',tint:true,pose:'idle',age:31,male:true,outfit:NURSE(0xb8e0f0)});
    addNpc(o,-3.8,-1.6,.4,{pose:'idle',age:52,male:true,outfit:PAT(0xe8d0a0)});
  })();
})();
