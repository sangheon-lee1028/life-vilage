/* ===== 🏢 아파트 복도 (apt_corridor) + 이웃 할머니 결과 장면 3개 =====
 * 복도식 아파트 12층 복도. 생활 사건 '👵 이웃 할머니의 짐'(src/js/54-life-stories.js · 74i-ev-life.js)의 무대.
 *  · apt_corridor : 처음 만나는 장면. 1202호 앞에 폐지 박스 더미와 손수레, 그 곁에 할머니
 *  · apt_carry    : 💪 박스를 들어 집 앞까지 → 주인공이 박스를 안고, 1201호 문이 열려 있고 할머니가 문 앞에서 반긴다
 *  · apt_elev     : 🛗 엘리베이터 문을 잡아 드린다 → 문이 열린 엘리베이터 안에 할머니와 손수레
 *  · apt_staff    : 📞 관리사무소에 연락 → 관리 직원이 손수레를 밀고, 할머니가 곁에서 인사한다
 * 뒤 벽: 엘리베이터 · 현관문 4개(1201~1204호) · 소화전 / 앞쪽: 허리 높이 난간 너머 바깥 단지 */
(function(){
  const W=18,D=6,H=3.6,BACK=-D/2+.08;
  const GRANDMA={age:76,male:false,body:'normal',scale:.93,hair:0xdcd8d0,   // 흰머리 · 보라 카디건 · 짙은 바지
    outfit:{top:0xe8dcc8,jacket:0x9a5a8a,bottom:0x5a4a52,skirt:false,shoe:0x3a3430,tie:null,ribbon:null}};
  const STAFF={age:48,male:true,body:'normal',hair:0x2b2b2b,outfit:{top:0xe8eef4,jacket:0x2a4a7a,bottom:0x2a3040,shoe:0x222222,tie:null}};
  const box=(B,x,y,z,w,h,d)=>B(w||.62,h||.44,d||.55,0xc8a26a,x,y,z);
  const cart=(B,x,z,load)=>{B(.7,.06,.5,0x555a62,x,.2,z);B(.05,.9,.05,0x555a62,x+.3,.6,z-.2,{ns:true});B(.05,.9,.05,0x555a62,x+.3,.6,z+.2,{ns:true});
    for(const dz of[-.2,.2])B(.08,.18,.18,0x222,x-.3,.09,z+dz,{ns:true});if(load){box(B,x,.38,z,.6,.3,.45);box(B,x-.05,.66,z,.5,.26,.4)}};
  /* 복도 기본: 모든 장면이 같은 복도를 쓴다. opt.elevOpen · opt.door1201Open */
  function corridor(key,spots,cam,opt){
    opt=opt||{};
    const r=homeScene(key,W,D,H,0xb9b3a6,0xeee6d6,0xc8b896,'tile',null,spots,cam||{pos:[6.2,5.2,8.6],look:[-1.2,1.2,-1.2]},{hemi:.85,sun:.45},0xa8cbe6);
    const {root,B}=r;
    /* 엘리베이터 (열려 있으면 문이 양옆으로 밀리고 안쪽이 밝다) */
    B(2.4,2.8,.16,0x8a9098,-7,1.4,BACK);
    if(opt.elevOpen){B(1.9,2.4,1.6,0xd8dce2,-7,1.2,BACK-.9);glow(1.6,.06,1.2,0xfff8e8,-7,2.36,BACK-.9,root);for(const dx of[-.98,.98])B(.5,2.4,.08,0xc4c9d0,-7+dx,1.2,BACK+.1,{ns:true})}
    else{for(const dx of[-.5,.5])B(.96,2.4,.08,0xc4c9d0,-7+dx,1.2,BACK+.1,{ns:true});B(.04,2.4,.1,0x6a7078,-7,1.2,BACK+.12,{ns:true})}
    canvasPlane(.9,.32,120,44,(c,w,h)=>{c.fillStyle='#111';c.fillRect(0,0,w,h);c.fillStyle='#ff5a3a';c.font='bold 32px sans-serif';c.textAlign='center';c.fillText('12 ▲',w/2,33)},root,-7,2.95,BACK+.1);
    B(.22,.4,.06,0x9aa0a8,-5.5,1.25,BACK+.06,{ns:true});glow(.1,.1,.03,0xffd23f,-5.5,1.33,BACK+.1,root);glow(.1,.1,.03,0x7bdcff,-5.5,1.15,BACK+.1,root);
    /* 현관문 4개 */
    [[-3.2,'1201'],[0,'1202'],[3.4,'1203'],[6.8,'1204']].forEach(([x,n],i)=>{
      B(1.36,2.46,.14,0x9a8a78,x,1.23,BACK);
      const col=[0x6a5444,0x5a6068,0x6a5444,0x4e5866][i];
      if(opt.door1201Open&&n==='1201'){B(.1,2.3,1.16,col,x-.58,1.15,BACK+.62,{ns:true});B(1.16,2.3,.05,0x3a3028,x,1.15,BACK+.02,{ns:true});glow(1,2.1,.02,0xffe6b0,x,1.1,BACK+.04,root)}   // 열린 문 · 집 안 불빛
      else{B(1.16,2.3,.1,col,x,1.15,BACK+.08,{ns:true});B(.06,.32,.1,0xd8c080,x+.42,1.1,BACK+.16,{ns:true})}
      B(.16,.24,.05,0x2a2a2e,x+.42,1.45,BACK+.15,{ns:true});glow(.1,.04,.02,0x4aff8a,x+.42,1.5,BACK+.18,root);
      canvasPlane(.5,.2,90,36,(c,w,h)=>{c.fillStyle='#f4f0e6';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText(n+'호',w/2,27)},root,x,2.55,BACK+.1);
      B(.7,.04,.5,0x6a7a5a,x,.02,BACK+.5,{ns:true});
    });
    /* 1203호 앞: 우산·택배 상자 / 1204호 앞: 유모차 / 소화전 · 화분 */
    B(.06,.9,.06,0x2a5aaa,3.9,.45,BACK+.35,{ns:true});box(B,2.7,.18,BACK+.45,.5,.35,.4);
    B(.7,.5,.9,0x3a3e48,7.6,.55,BACK+.8);for(const dz of[-.3,.3])B(.08,.3,.3,0x222,7.95,.15,BACK+.8+dz,{ns:true});
    B(.6,.9,.2,0xd8382a,1.7,1.2,BACK+.06);canvasPlane(.5,.16,80,26,(c,w,h)=>{c.fillStyle='#d8382a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 18px sans-serif';c.textAlign='center';c.fillText('소화전',w/2,19)},root,1.7,1.78,BACK+.17);
    B(.5,.5,.5,0x8a6a4a,-8.4,.25,BACK+.6);B(.7,.9,.7,0x4a8a4a,-8.4,.95,BACK+.6,{ns:true});
    /* 앞쪽 난간 + 바깥 단지 */
    B(W,1.05,.18,0xd8d0c0,0,.52,D/2-.1);
    for(let i=0;i<19;i++)B(.04,.5,.04,0x8a9098,-W/2+.5+i,1.3,D/2-.1,{ns:true});B(W,.06,.08,0x8a9098,0,1.56,D/2-.1,{ns:true});
    for(const [x,h,c] of[[-7,9,0xe8e0d0],[-2,12,0xd8d4cc],[4,10,0xe4dccc],[9,8,0xdcd6c8]]){B(3.6,h,3,c,x,h/2-6,D/2+7,{ns:true});for(let k=0;k<Math.floor(h/1.6);k++)B(2.8,.4,.05,0x9fc3e0,x,-5.2+k*1.6,D/2+5.47,{ns:true})}
    for(let i=0;i<5;i++)glow(1.4,.05,.3,0xfff8e8,-7+i*3.5,H-.04,-.4,root);
    const l=new THREE.PointLight(0xfff4e0,.7,26);l.position.set(0,H-.6,0);root.add(l);
    return r;
  }
  const npc=(o,x,z,yaw,base,pose)=>{try{addNpc(o,x,z,yaw,Object.assign({pose:pose||'idle'},base))}catch(e){}};

  /* 처음 만나는 장면: 1202호 앞 박스 더미 + 손수레, 곁에 할머니 */
  {const {B,o}=corridor('apt_corridor',{stand:{x:1.3,y:0,z:.5,yaw:-1.3},sit:{x:1.3,y:0,z:.5,yaw:-1.3}});   // 주인공은 할머니를 가리지 않게 손수레 오른쪽에서 바라본다
    for(const [dx,dy,dz,w,h] of[[-.9,.25,0,.8,.5],[-.9,.7,0,.7,.4],[-.15,.22,.15,.6,.44],[-.5,1.05,.05,.55,.3]])box(B,dx-1.2,dy,BACK+1.3+dz,w,h,.6);
    B(.04,.5,.6,0xa07a4a,-1.75,.55,BACK+1.62,{ns:true});cart(B,.2,BACK+1.5,true);
    npc(o,-2.4,-1.0,.5,GRANDMA)}

  /* 💪 박스를 들어 집 앞까지: 주인공이 박스를 안고 1201호 앞에, 문이 열려 있고 할머니가 반긴다. 박스 몇 개는 벌써 문 앞에 */
  {const {B,o}=corridor('apt_carry',{stand:{x:-1.6,y:0,z:-1.1,yaw:-1.35},sit:{x:-1.6,y:0,z:-1.1,yaw:-1.35}},{pos:[3.2,4.6,6.6],look:[-3,1.2,-1.6]},{door1201Open:true});
    for(const [dx,dy,w,h] of[[-.5,.25,.8,.5],[.25,.22,.6,.44],[-.15,.62,.6,.36]])box(B,-3.2+dx-.9,dy,BACK+.75,w,h,.55);   // 문 옆에 내려놓은 박스
    cart(B,.4,BACK+1.5,false);   // 빈 손수레
    npc(o,-3.1,-1.5,1.25,GRANDMA,'wave')}   // 주인공 쪽을 보며 손을 흔든다

  /* 🛗 엘리베이터 문을 잡아 드린다: 열린 엘리베이터 안에 할머니와 손수레, 주인공은 문 옆에서 버튼을 누르고 있다 */
  {const {B,o}=corridor('apt_elev',{stand:{x:-5.4,y:0,z:-1.4,yaw:-1.9},sit:{x:-5.4,y:0,z:-1.4,yaw:-1.9}},{pos:[-.4,4.4,6.4],look:[-6.4,1.3,-2]},{elevOpen:true});
    cart(B,-6.4,BACK+.55,true);                 // 문턱에 걸친 손수레
    npc(o,-7.3,BACK+.45,-.3,GRANDMA,'wave');    // 엘리베이터에 막 타는 할머니 (안쪽은 벽에 가려 문턱에 세운다)
    box(B,-.9,.22,BACK+1.3,.6,.44,.55)}   // 아직 남은 박스 하나

  /* 📞 관리사무소에 연락: 관리 직원이 손수레를 밀고, 할머니가 곁에서 고개 숙여 인사. 주인공은 한 걸음 뒤에서 지켜본다 */
  {const {B,o}=corridor('apt_staff',{stand:{x:2.6,y:0,z:.1,yaw:-1.3},sit:{x:2.6,y:0,z:.1,yaw:-1.3}},{pos:[5.6,4.8,7.6],look:[-1.6,1.2,-1.2]});
    cart(B,-1.4,BACK+1.6,true);box(B,-1.4,1.0,BACK+1.6,.5,.3,.4);
    npc(o,-.6,BACK+1.6,-1.6,STAFF,'carry');
    npc(o,-2.8,-.9,.6,GRANDMA,'idle')}
})();
