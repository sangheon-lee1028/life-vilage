/* ===== 승무원 전용 장면 2곳: 기내 객실 · 기내 갤리(주방) ===== */
(function(){
  const PI=Math.PI;
  const CREW=()=>({top:0xf4f4f6,bottom:0x1a2a4a,jacket:0x1a2a4a,tie:0xd83a3a,skirt:false,ribbon:null,shoe:0x111118,cap:null});
  const PAX=(t)=>({top:t,bottom:0x3a3a4a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const mk=(root)=>{const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};return {M,cyl:(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||14),sph:r=>new THREE.SphereGeometry(r,12,9)}};

  /* ✈️ 기내 객실 (16x6x3.4): 3-3 좌석 줄, 짐칸, 둥근 창문, 서비스 카트 */
  (function(){
    const {root,B,o}=homeScene('aircraft_cabin',16,6,3.4,0x2a4a7a,0xe8ecf2,0x8a9ab0,'carpet',null,{stand:{x:-1.4,y:0,z:-.25,yaw:PI*.5},sit:{x:-1.4,y:0,z:-.25,yaw:PI*.5}},{pos:[11,3.0,19],look:[-1.2,.2,2.0]},{hemi:.95,sun:.3},0xdfe8f4);
    const {M,cyl,sph}=mk(root);
    /* 비행기 바깥: 동체 옆면(빨간 띠·로고), 날개(밑면과 플랩), 엔진, 윙렛, 구름 */
    B(16.4,1.1,.16,0xf4f6fa,0,-.55,3.1);B(16.4,.12,.18,0xd83a3a,0,-.2,3.12,{ns:true});B(16.4,.05,.18,0x1a3a8a,0,-.32,3.12,{ns:true});
    canvasPlane(3.0,.45,300,45,(c,w,h)=>{c.fillStyle='#f4f6fa';c.fillRect(0,0,w,h);c.fillStyle='#1a3a8a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('SKY AIR 스카이항공',w/2,h/2)},root,-2.0,-.62,3.2);
    const W=(w,h,d,c,x,y,z,ry,rz)=>{const m=B(w,h,d,c,x,y,z,{ns:true});m.rotation.y=ry||0;m.rotation.z=rz||0;return m};
    W(3.8,.22,5.6,0xe4e9ef,-2.4,-.5,6.0,-.5,.05);W(2.7,.2,4.6,0xdfe4ea,-.4,-.4,10.2,-.55,.07);
    W(.5,.24,5.4,0x2a3a5a,-4.0,-.45,6.3,-.5,.05);W(.4,.22,4.4,0x2a3a5a,-2.0,-.35,10.5,-.55,.07);
    for(let k=0;k<5;k++)W(.08,.26,.9,0x8a9098,-3.4-k*.25,-.5,4.0+k*1.2,-.5,.05);
    W(.1,1.3,1.0,0xd83a3a,-1.5,.2,12.5,-.55,0);
    M(sph(.14),0xff3a3a,-1.0,-.34,12.7,0xff2a2a);M(sph(.14),0x3aff5a,-3.6,-.5,3.3,0x2aff4a);
    const eng=M(cyl(.78,2.8,22),0xe8ecf2,-1.9,-1.4,7.8);eng.rotation.z=PI/2;M(cyl(.8,.5,22),0xcfd4dc,-3.4,-1.4,7.8).rotation.z=PI/2;M(cyl(.55,.04,18),0x1a1a20,-3.66,-1.4,7.8).rotation.z=PI/2;M(sph(.2),0x4a4e56,-3.66,-1.4,7.8);for(let k=0;k<8;k++){const a=k/8*PI*2;B(.04,.45,.05,0x6a6e76,-3.7,-1.4+Math.sin(a)*.3,7.8+Math.cos(a)*.3,{ns:true}).rotation.x=a}
    B(.7,.7,.3,0xe4e9ef,-1.9,-.9,7.8,{ns:true});
    for(const [x,y,z,r] of[[-7,-4.2,8,2.6],[-2,-4.6,12,3],[6,-4.2,9,2.4],[10,-5,14,3.2],[-10,-4.6,13,2.8],[2,-4.8,16,3.4]]){M(sph(r),0xffffff,x,y,z,0xdfe8f4,.9).scale.set(1.4,.5,1);M(sph(r*.7),0xffffff,x+r*.9,y+.2,z+.3,0xdfe8f4,.9).scale.set(1.2,.5,1)}
    /* 바닥 통로 띠, 벽면 */
    B(16,.04,.9,0x6a1a2a,0,.03,-.25,{ns:true});B(16,.06,.1,0xffd23f,0,.05,-.72,{ns:true});B(16,.06,.1,0xffd23f,0,.05,.22,{ns:true});
    B(16,.3,.2,0xcfd6e0,0,3.0,-3.05);
    /* 창문(둥근 모서리 느낌) + 창밖 구름 */
    for(let k=0;k<10;k++){const x=-7+k*1.5;B(.6,.8,.1,0xf4f4f6,x,1.7,-3.0);B(.45,.62,.06,0x9fd0ff,x,1.7,-2.95,{ns:true});glow(.42,.58,.03,0xcfe8ff,x,1.7,-2.93,root)}
    B(16,.7,.12,0xcfd6e0,0,.35,-3.04);
    /* 좌석 줄: 왼쪽 3석 / 통로 / 오른쪽 3석 */
    const cols=[0x2a5aa8,0x1f4a8a];
    for(let r=0;r<9;r++){const x=-6.4+r*1.6;
      for(const z of[-2.5,-1.95,-1.4,.6,1.15,1.7]){const c=cols[r%2];B(.8,.35,.52,c,x,.45,z);B(.14,.95,.5,c,x-.34,.95,z);B(.12,.3,.4,0xe8ecf2,x-.36,1.5,z,{ns:true});B(.82,.06,.08,0x8a9ab0,x,.28,z,{ns:true})}
      B(.1,.4,2.1,0x8a9ab0,x-.1,.72,-1.95,{ns:true});B(.1,.4,2.1,0x8a9ab0,x-.1,.72,1.15,{ns:true})}
    /* 승객들 */
    const pc=[0xe8a0a0,0xa0c8e8,0xe8d08a,0xa0d8b0,0xc8a8e8,0xf0c8a0];
    for(const [r,z,i] of[[1,-2.5,0],[1,-1.4,1],[2,-1.95,2],[3,-2.5,3],[3,.6,4],[4,1.15,5],[5,-1.4,0],[5,1.7,1],[6,-1.95,2],[7,.6,3],[7,-2.5,4],[8,1.15,5]])addNpc(o,-6.4+r*1.6,z,-PI/2,{pose:'sit',age:20+(r*7+i*5)%45,male:(r+i)%2===0,outfit:PAX(pc[i])});
    /* 머리 위 짐칸 + 독서등 + 안내 표지 */
    for(const z of[-2.1]){B(16,.55,1.4,0xf4f6fa,0,2.5,z);B(16,.06,1.4,0xcfd6e0,0,2.2,z,{ns:true});for(let k=0;k<9;k++){B(.06,.4,1.2,0xcfd6e0,-6.4+k*1.6,2.5,z,{ns:true});glow(.14,.04,.14,0xfff4d0,-6.4+k*1.6,2.18,z,root)}}
    B(.9,.3,.1,0x1a8a3a,-7.4,2.4,-.25,{ns:true});glow(.8,.2,.04,0x4aff7a,-7.4,2.4,-.2,root);
    canvasPlane(1.2,.3,160,40,(c,w,h)=>{c.fillStyle='#0a3a1a';c.fillRect(0,0,w,h);c.fillStyle='#7aff9a';c.font="bold 24px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('EXIT',w/2,h/2)},root,-7.4,2.4,-.19,PI/2);
    canvasPlane(1.6,.3,200,40,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('좌석벨트를 매 주세요',w/2,h/2)},root,2.4,3.0,-2.95);
    /* 서비스 카트와 승무원들 */
    B(.7,1.0,.55,0xc8ccd4,1.2,.5,-.25);B(.74,.06,.6,0x8a8e96,1.2,1.02,-.25,{ns:true});for(let k=0;k<3;k++)B(.62,.12,.46,[0xe8a838,0x3a8a4a,0xd83a3a][k],1.2,.2+k*.28,-.25+0,{ns:true});for(let k=0;k<4;k++)M(cyl(.04,.14,8),[0xf4ecdc,0xc8a070,0x9fd8ff,0xf4ecdc][k],.98+k*.14,1.12,-.25);
    for(const dz of[-.2,.2])M(cyl(.06,.05,10),0x2a2a30,1.2,.06,-.25+dz).rotation.x=PI/2;
    addNpc(o,2.2,-.25,PI/2,{job:'승무원',pose:'idle',age:28,male:false,outfit:CREW()});addNpc(o,-3.6,-.25,PI*1.5,{job:'승무원',pose:'idle',age:34,male:true,outfit:CREW()});
    /* 천장 조명 띠 */
    for(const x of[-5,0,5])glow(3.0,.05,.3,0xfff8e8,x,3.2,-.25,root);
    const L=new THREE.PointLight(0xffe8d0,.8,14);L.position.set(0,2.8,-.25);root.add(L);
  })();

  /* 🍽️ 기내 갤리 (8x6x3.2): 오븐·카트 수납·커피 머신·트레이 */
  (function(){
    const {root,B,o}=homeScene('aircraft_galley',9,6,3.2,0x8a8e96,0xe0e6ee,0x8a9ab0,'tile',null,{stand:{x:0,y:0,z:1.4,yaw:PI},sit:{x:0,y:0,z:1.4,yaw:PI}},{pos:[4.6,3.4,5.2],look:[0,1.2,-.8]},{hemi:1.0,sun:.3},0xdfe8f4);
    const {M,cyl,sph}=mk(root);
    /* 뒷벽 스테인리스 수납과 오븐 */
    B(8.4,2.4,.5,0xb8bec8,0,1.2,-2.7);for(let k=0;k<4;k++){B(1.8,1.0,.08,0x8a9098,-3+k*2.0,1.5,-2.42,{ns:true});B(1.4,.5,.04,0x2a2a30,-3+k*2.0,1.5,-2.38,{ns:true});glow(1.2,.4,.02,0xff8a3a,-3+k*2.0,1.5,-2.36,root);B(.2,.1,.08,0xd83a3a,-2.2+k*2.0,1.1,-2.4,{ns:true})}
    for(let k=0;k<4;k++){B(1.8,.7,.08,0x8a9098,-3+k*2.0,.5,-2.42,{ns:true});B(.6,.04,.06,0x2a2a30,-3+k*2.0,.6,-2.38,{ns:true})}
    B(8.4,.12,.9,0xd8dce4,0,1.0,-2.3);
    /* 커피 머신, 주전자, 컵, 트레이 */
    B(.6,.7,.5,0x2a2a32,-3.4,1.4,-2.3);glow(.4,.2,.02,0x7aff9a,-3.4,1.5,-2.04,root);M(cyl(.06,.1,10),0xf4ecdc,-3.4,1.1,-2.0);M(cyl(.18,.22,14),0xc8ccd4,-2.4,1.2,-2.3);M(new THREE.ConeGeometry(.12,.2,10),0xc8ccd4,-2.4,1.4,-2.3);
    for(let k=0;k<6;k++)B(.6,.04,.4,0x4a5a6a,-1.2+k*.0,1.08+k*.05,-2.1,{ns:true});for(let k=0;k<4;k++){B(.5,.05,.32,0xf4f4f0,.2+k*.7,1.07,-2.1,{ns:true});M(sph(.07),[0xe8a838,0x3a8a4a,0xd83a3a,0xf4ecdc][k],.1+k*.7,1.14,-2.1)}
    /* 카트 수납칸(쌓인 카트) */
    for(let k=0;k<3;k++){B(.9,1.8,.6,0xc8ccd4,3.8,.9,-1.6+k*1.1);B(.8,.04,.5,0x8a8e96,3.8,1.5,-1.6+k*1.1,{ns:true});for(let r=0;r<4;r++)B(.8,.04,.5,0xdcdfe6,3.8,.4+r*.4,-1.6+k*1.1,{ns:true})}
    /* 객실 쪽 파란 커튼과 승무원 접이 의자 */
    for(let k=0;k<6;k++)B(.14,2.6,.1,k%2?0x2a5aa8:0x3a6ab8,-4.2+0,1.3,-1.4+k*.4,{ns:true});B(.1,.08,2.6,0x8a9ab0,-4.2,2.7,.0,{ns:true});
    B(.6,.1,.5,0x1a2a4a,-3.2,.9,2.0);B(.5,.6,.06,0x1a2a4a,-3.2,1.2,2.28,{ns:true});
    canvasPlane(1.4,.5,200,70,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('GALLEY 후방',w/2,h/2)},root,0,2.7,-2.4);
    addNpc(o,-1.2,-1.6,0,{job:'승무원',pose:'idle',age:29,male:false,outfit:CREW()});addNpc(o,1.4,-1.5,0,{job:'승무원',pose:'idle',age:33,male:true,outfit:CREW()});
    for(const x of[-2,2])glow(2.2,.05,.4,0xfff8e8,x,3.1,-.6,root);
  })();
})();
