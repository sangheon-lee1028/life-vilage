/* ===== 🌟 새 바탕 장면 8곳 — 사건이 몰리던 방 나누기 (개인 방송·봉사·비행·회의) =====
 * creator_first_room · creator_unbox_party · overseas_clinic_tent · stray_dog_shelter
 * pilot_briefing_class · relief_airlift_apron · interview_hall · mediation_room
 * 사건 쪽 연결: src/js/74*.js 의 EVS/EVO('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름. */
(function(){
  const {IN,OUT,grp,wrap,rnd,run,out,cyl,label,fin}=window.VILKIT;
  const PI=Math.PI;
  const W=wrap('novel room20');
  const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ab4e4');g.addColorStop(1,'#f4ecd8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.ellipse(90+i*240,70+rnd(i)*40,80,20,0,0,7);c.fill()}c.fillStyle='#8aa07a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.76);c.quadraticCurveTo(w*.5,h*.58,w,h*.8);c.lineTo(w,h);c.fill()};
  /* 원하는 쪽을 보고 앉는 의자: ry=0 이면 앉은 사람이 -z 를 본다 (앉는 사람 yaw = PI+ry) */
  const seat=(root,x,z,ry,c)=>{const g=grp(root,x,0,z);g.rotation.y=ry||0;chair(g,0,0,c||0x3a3a46,c||0x3a3a46);return g};

  /* ============ 🎥 첫 촬영을 하는 작은 방 ============ */
  W('creator_first_room',()=>{
    const k=IN('creator_first_room',16,10,3.8,0xc8a878,0xe8e4f0,0x6a5a8a,'wood',{pos:[7.6,4.4,9.6],look:[0,1.4,-2]},{hemi:.95,sun:.3},0x14121c,{x:0,y:0,z:1.6,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 포스터 + 선반 */
    for(let i=0;i<3;i++)B(1.3,1.7,.06,[0xe86a5a,0x4a9ad8,0xf4c84a][i],-5+i*1.6,2.2,zb+.36,{ns:true});
    B(3,.1,.4,0x8a6a4a,3.6,2.6,zb+.5,{ns:true});for(let i=0;i<5;i++)B(.3,.5,.28,[0xd84a4a,0x3a7ac8,0x4aa86a,0xf4a84a,0x8a5ac8][i],2.4+i*.55,2.9,zb+.5,{ns:true});
    /* 책상 + 모니터 + 링 조명 + 삼각대 카메라 */
    B(3,.1,1.1,0x8a6a4a,0,.8,-3.4);for(const x of[-1.4,1.4])B(.1,.78,1,0x6a4a2a,x,.39,-3.4,{ns:true});B(1.3,.8,.07,0x16161e,-.5,1.35,-3.7,{ns:true});glow(1.16,.66,.02,0x6ac8ff,-.5,1.35,-3.65,root);B(.8,.05,.3,0x2a2a32,-.5,.88,-3.2,{ns:true});
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.42,.07,8,24),new THREE.MeshBasicMaterial({color:0xfff4d8}));ring.position.set(2.2,2,-2.6);root.add(ring);cyl(root,.03,.03,1.6,0x2a2a32,2.2,.8,-2.6);
    cyl(root,.03,.03,1.3,0x2a2a32,-2.6,.65,-1.8);B(.5,.34,.4,0x2a2a32,-2.6,1.46,-1.8);B(.14,.14,.2,0x14141a,-2.45,1.46,-1.55,{ns:true});
    /* 침대 + 택배 상자 */
    B(2.6,.45,1.8,0x6a7ab8,-5.6,.3,-2.6);B(.8,.2,1.4,0xf4f4f0,-6.4,.62,-2.6);
    B(.8,.7,.8,0xc8a070,5.6,.35,-3.2);B(.6,.5,.6,0xb89060,5.7,.95,-3.1);
    k.npc(5,-.6,-PI*.6,'idle',false,46,out(0xd87a8a,0x4a4a5a));
    k.lamp(0,3.4,-2,0xfff0d8,.85,14);
    fin(k);
  });

  /* ============ 🏆 실버 버튼 개봉 파티 ============ */
  W('creator_unbox_party',()=>{
    const k=IN('creator_unbox_party',20,11,4.2,0x8a6a5a,0x3a3450,0xf4c84a,'wood',{pos:[9,4.8,11],look:[0,1.6,-2.4]},{hemi:.95,sun:.25},0x14101c,{x:0,y:0,z:1.8,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    B(7,1.2,.08,0xf4c84a,0,3.1,zb+.36,{ns:true});label(root,6.6,1,'100,000 SUBSCRIBERS','#3a2a10','#f4c84a',0,3.1,zb+.43,52);
    /* 실버 버튼 진열대 */
    B(1.4,1,.9,0x2a2a36,0,.5,-3.4);B(1.1,1.3,.1,0xd8dce4,0,1.66,-3.4,{ns:true});B(.5,.34,.04,0xe84a4a,0,1.7,-3.34,{ns:true});
    /* 케이크 탁자 + 풍선 */
    B(2,.1,1.1,0xf4f4f0,4.8,.8,-2.8);cyl(root,.08,.08,.76,0x8a8e96,4.8,.4,-2.8);cyl(root,.5,.5,.3,0xfff4e8,4.8,1,-2.8);cyl(root,.34,.34,.24,0xf4a8b8,4.8,1.27,-2.8);
    for(let i=0;i<10;i++)M(new THREE.SphereGeometry(.34,8,6),[0xf4c84a,0xe84a8a,0x4ac8e8,0x8ae86a][i%4],(i<5?-8+i*.5:6+(i-5)*.5),2.4+(i%3)*.55,-4.4);
    k.npc(-2.6,-3,PI*.12,'clap',false,27,out(0xe86a5a,0x3a3a4a));k.npc(2.4,-3.2,-PI*.1,'clap',true,30,out(0x4a7ac8,0x2a2a32));
    k.npc(-4.4,-2,PI*.25,'cheers',true,26,out(0x5aa86a,0x3a3a4a));k.npc(6.6,-1.8,-PI*.35,'film',false,29,out(0x8a5ac8,0x2a2a32));
    k.lamp(0,3.6,-2,0xffe8c0,.9,16);
    fin(k);
  });

  /* ============ ⛑️ 해외 의료 봉사 천막 ============ */
  W('overseas_clinic_tent',()=>{
    const k=OUT('overseas_clinic_tent',0xc8a06a,sky,{pos:[9.6,4.8,12.6],look:[0,1.4,-3.6]},{x:0,y:0,z:2.2,yaw:PI},{hemi:1,sun:.8},0xd8d0b8);const {B,M,root}=k;
    /* 천막: 기둥 4개 + 지붕 + 뒷막 + 빨간 십자 */
    for(const x of[-4.6,4.6])for(const z of[-6.4,-3])cyl(root,.07,.07,3,0x8a8e96,x,1.5,z);
    B(10,.18,4.2,0xf4f4f0,0,3.08,-4.7);B(10,2.6,.1,0xe8e4d8,0,1.4,-6.6);
    B(1.2,.34,.06,0xd82a2a,0,2.3,-6.52,{ns:true});B(.34,1.2,.06,0xd82a2a,0,2.3,-6.52,{ns:true});
    /* 진료 탁자 + 약 상자 */
    B(3.4,.1,1,0x8a6a4a,0,.82,-4.6);for(const x of[-1.6,1.6])B(.1,.8,.9,0x6a4a2a,x,.4,-4.6,{ns:true});
    for(let i=0;i<6;i++)B(.34,.24,.3,[0xf4f4f0,0x4a9ad8,0xe8c84a][i%3],-1.3+i*.52,1,-4.6,{ns:true});
    for(let i=0;i<5;i++)B(.9,.7,.8,0xb88a58,6.2+(i%2)*.95,.35+Math.floor(i/2)*.72,-4.6);
    k.npc(-2.6,-5.4,PI*.1,'idle',false,34,out(0xf4f4f0,0x4a6a5a));
    k.npc(-6.4,-3,PI*.5,'idle',false,52,out(0xc86a3a,0x6a4a3a));k.npc(-7.6,-2.6,PI*.5,'idle',true,44,out(0x5a8a6a,0x4a3a2a));k.npc(-8.8,-2.3,PI*.5,'idle',false,30,out(0x8a5a8a,0x4a3a3a));
    k.npc(4,-2.8,-PI*.75,'carry',true,28,out(0x4a7ac8,0x2a2a32));
    run(k,0xd8d0b8);
  });

  /* ============ 🐶 유기견 보호소 마당 ============ */
  W('stray_dog_shelter',()=>{
    const k=OUT('stray_dog_shelter',0x9a8a62,sky,{pos:[9.6,4.8,12.6],look:[0,1.2,-3.6]},{x:0,y:0,z:2.2,yaw:PI},{hemi:1,sun:.75},0xc8e0e8);const {B,M,root}=k;
    for(let i=0;i<17;i++)B(.14,1.3,.14,0xa8784a,-15.2+i*1.9,.65,-8.6,{ns:true});B(31,.1,.1,0xa8784a,0,1.1,-8.6,{ns:true});B(31,.1,.1,0xa8784a,0,.6,-8.6,{ns:true});
    B(9,2.8,1.6,0xd8c8a8,-7,1.4,-11);B(9.6,.3,2.2,0x8a4a3a,-7,2.95,-11);label(root,4.2,.8,'행복 보호소','#3a2a1a','#f4e4c0',-7,2.1,-10.17,56);
    /* 개 모형 */
    const dog=(x,z,c,ry)=>{const g=grp(root,x,0,z),b=Bx(g);g.rotation.y=ry||0;b(.8,.4,.38,c,0,.46,0);b(.38,.36,.36,c,.5,.76,0);b(.2,.18,.22,0xf4e8d8,.76,.7,0,{ns:true});b(.1,.2,.1,0x3a2a1a,.42,1,.14,{ns:true});b(.1,.2,.1,0x3a2a1a,.42,1,-.14,{ns:true});b(.3,.08,.08,c,-.52,.66,0,{ns:true});for(const dx of[-.28,.28])for(const dz of[-.12,.12])b(.1,.3,.1,c,dx,.15,dz,{ns:true})};
    /* 견사 3칸 */
    for(let i=0;i<3;i++){const x=1.6+i*2.6;B(2.3,.12,1.8,0x6a4a2a,x,1.75,-6);B(2.3,1.6,.1,0x8a6a4a,x,.85,-6.85);for(let j=0;j<6;j++)B(.04,1.6,.04,0x6a6e76,x-1.1+j*.44,.85,-5.15,{ns:true});dog(x,-6,[0xc8904a,0xf4f0e8,0x4a3a30][i],-PI/2)}
    dog(-3.2,-2.6,0xd8a860,.4);dog(3.8,-2,0xe8e0d0,PI*.85);
    for(let i=0;i<3;i++){cyl(root,.26,.2,.14,0xc82a2a,-2.4+i*.9,.07,-1.7);cyl(root,.2,.2,.04,0x8a5a32,-2.4+i*.9,.15,-1.7)}
    B(1.2,.9,.8,0xe8c84a,-6,.45,-3.6);B(1,.6,.7,0xd8b44a,-6,1.2,-3.6);
    k.npc(-4.4,-2.6,PI*.4,'idle',false,36,out(0x6a9a5a,0x3a4a5a));k.npc(5.4,-3.4,-PI*.2,'carry',true,24,out(0xe8823a,0x3a4a5a));
    run(k,0xc8e0e8);
  });

  /* ============ ✈️ 조종사 브리핑 교실 ============ */
  W('pilot_briefing_class',()=>{
    const k=IN('pilot_briefing_class',20,12,4.2,0x4a5260,0x8a98a8,0x1a2a4a,'concrete',{pos:[9,5,11.4],look:[0,1.6,-2.6]},{hemi:.95,sun:.2},0x0c121c,{x:-3,y:0,z:-2.2,yaw:PI*.2});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 대형 비행 지도 화면 */
    B(9,2.8,.1,0x101828,0,2.4,zb+.36,{ns:true});for(let i=0;i<8;i++)glow(.03,2.5,.02,0x2a5a7a,-4+i*1.14,2.4,zb+.43,root);for(let i=0;i<5;i++)glow(8.6,.03,.02,0x2a5a7a,0,1.3+i*.55,zb+.43,root);
    for(let i=0;i<7;i++)glow(.55,.08,.03,0x4aff9a,-2.8+i*.8,1.6+i*.24,zb+.46,root);glow(.3,.3,.03,0xff5a4a,2.9,3.2,zb+.46,root);
    /* 모형 전투기 받침대 */
    B(1,1,.8,0x3a4250,5.6,.5,-3.6);B(1.3,.18,.24,0xb8c0cc,5.6,1.35,-3.6,{ns:true});B(.4,.08,1.2,0xb8c0cc,5.5,1.33,-3.6,{ns:true});B(.2,.4,.06,0xb8c0cc,5,1.55,-3.6,{ns:true});cyl(root,.04,.04,.3,0x8a8e96,5.6,1.12,-3.6);
    /* 후배 조종사 좌석 2줄 (화면을 보고 앉는다) */
    let n=0;for(const z of[.2,2.2])for(const x of[-2.2,0,2.2]){seat(root,x,z,0,0x2a3a5a);B(.9,.07,.45,0x6a5a4a,x,.82,z-.62,{ns:true});B(.06,.8,.06,0x3a3a42,x,.4,z-.62,{ns:true});k.npc(x,z,PI,'study',n%3!==1,24+n,out(0x4a5a3a,0x3a4a32,{jacket:0x4a5a3a}));n++}
    for(let i=0;i<4;i++)glow(2,.08,.4,0xf4f8ff,-6+i*4,4,-2,root);
    k.lamp(0,3.6,-2,0xeaf2ff,.85,16);
    fin(k);
  });

  /* ============ 📦 구호 수송기 활주로 ============ */
  W('relief_airlift_apron',()=>{
    const k=OUT('relief_airlift_apron',0x6a6e74,sky,{pos:[10.4,5,13],look:[0,1.8,-4.4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.9,sun:.6},0x9aa8b8);const {B,M,root}=k;
    for(let i=0;i<9;i++)B(1.6,.02,.3,0xf4d84a,-12+i*3,.03,-1.6,{ns:true});
    /* 수송기: 동체 + 날개 + 꼬리 + 열린 뒷문 */
    B(12,2.8,2.8,0x8a9484,-2,2.6,-9.6);B(1.8,2.2,2.4,0x7a8474,-8.7,2.4,-9.6);B(1,1,.1,0x2a3a4a,-8.6,3.1,-8.35,{ns:true});
    B(3.4,.3,12,0x7a8474,-2,4.2,-9.6,{ns:true});for(const z of[-13,-6.2]){B(1.8,.9,.9,0x5a6254,-1.4,3.6,z);B(.1,1.6,.16,0x2a2a2a,-.45,3.6,z,{ns:true})}
    B(1.6,3,.3,0x7a8474,4.4,5.2,-9.6);B(1.4,.2,4,0x7a8474,4.6,4.2,-9.6,{ns:true});
    const ramp=B(3,.16,2.4,0x6a7264,5.4,.75,-9.6);ramp.rotation.z=-.42;
    for(const x of[-5,0,1.6])cyl(root,.55,.55,.4,0x1a1a1e,x,.55,-8.3).rotation.x=PI/2;
    /* 구호물자 팔레트 */
    const pal=(x,z,h)=>{B(1.7,.16,1.3,0x8a6a42,x,.08,z);for(let i=0;i<h;i++){B(1.5,.55,1.1,i%2?0xc8a070:0xb88a58,x,.44+i*.57,z);B(.5,.2,.04,0xf4f4f0,x,.46+i*.57,z+.57,{ns:true});B(.3,.08,.05,0xd82a2a,x,.46+i*.57,z+.58,{ns:true})}};
    pal(7,-4.4,3);pal(8.8,-3.4,2);pal(-7,-4.4,2);
    k.npc(3.4,-4.4,PI*.55,'carry',true,27,out(0x4a5a3a,0x3a4a32,{jacket:0x4a5a3a}));k.npc(5.2,-3.2,-PI*.6,'carry',false,25,out(0x4a5a3a,0x3a4a32,{jacket:0x4a5a3a}));
    k.npc(-4.6,-3.6,PI*.25,'wave',true,45,out(0xe8823a,0x2a2a32,{jacket:0xe8823a}));
    run(k,0x9aa8b8);
  });

  /* ============ 🪪 면접장 ============ */
  W('interview_hall',()=>{
    const k=IN('interview_hall',18,11,4,0xb89a72,0xe4e8ec,0x3a4a6a,'wood',{pos:[9,4.8,10.4],look:[0,1.2,-1.8]},{hemi:.95,sun:.3},0x101420,{x:3.4,y:0,z:-1.2,yaw:-PI*.3});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    for(let i=0;i<3;i++){B(2.6,2,.08,0xbcdcf0,-4.4+i*4.4,2.3,zb+.36,{ns:true});B(.08,2,.1,0x8a8e96,-4.4+i*4.4,2.3,zb+.42,{ns:true})}
    /* 면접관 긴 탁자 + 명패 */
    B(4.6,.1,1.1,0x6a4a32,-.4,.82,-2.8);B(4.6,.72,.08,0x5a3a22,-.4,.42,-2.28);
    for(let i=0;i<3;i++){const x=-1.9+i*1.5;seat(root,x,-3.8,PI,0x2a2a32);B(.4,.04,.3,0xf4f4f0,x,.9,-2.9,{ns:true});B(.34,.14,.08,0xd8b84a,x,.95,-2.42,{ns:true});
      if(i<2)k.npc(x,-3.8,0,'sit',i===0,44+i*5,out(0x2a3a5a,0x2a2a32,{jacket:0x2a3a5a,tie:0x8a2a2a}))}
    /* 지원자 의자 */
    seat(root,-.4,-.4,0,0x8a8e96);k.npc(-.4,-.4,PI,'sit',false,24,out(0x2a2a32,0x2a2a32,{jacket:0x2a2a32}));
    B(.6,.6,.6,0x8a5a3a,-6.6,.3,-4);M(new THREE.SphereGeometry(.55,9,7),0x3a8a4a,-6.6,1.05,-4);
    k.lamp(0,3.6,-2,0xfff4e0,.85,15);
    fin(k);
  });

  /* ============ 🤝 조정실 ============ */
  W('mediation_room',()=>{
    const k=IN('mediation_room',17,11,4,0x8a6a4a,0xd8d0bc,0x4a3a2a,'wood',{pos:[7.4,4.8,10],look:[0,1.1,-2]},{hemi:.95,sun:.3},0x14100c,{x:0,y:0,z:-.3,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    B(3.6,.9,.08,0x3a2a1a,0,3,zb+.36,{ns:true});label(root,3.3,.7,'조 정 실','#f4e4b8','#3a2a1a',0,3,zb+.43,58);
    for(const x of[-5.6,5.6]){B(2,2.8,.5,0x5a3a22,x,1.4,zb+.55);for(let r=0;r<3;r++)for(let i=0;i<6;i++)B(.22,.55,.3,[0x8a2a2a,0x2a4a6a,0x3a6a3a][(r+i)%3],x-.7+i*.28,.6+r*.85,zb+.72,{ns:true})}
    /* 둥근 탁자 + 양쪽 당사자 + 가운데 조정 위원 */
    cyl(root,1.5,1.5,.1,0x6a4a32,0,.82,-2.4);cyl(root,.25,.4,.78,0x4a3220,0,.39,-2.4);
    B(.5,.05,.36,0xf4f4f0,-.6,.9,-2.3,{ns:true});B(.5,.05,.36,0xf4f4f0,.6,.9,-2.3,{ns:true});
    seat(root,-2.3,-2.4,-PI/2,0x4a2a2a);k.npc(-2.3,-2.4,PI/2,'sit',true,49,out(0x4a5a6a,0x2a2a32));
    seat(root,2.3,-2.4,PI/2,0x2a3a4a);k.npc(2.3,-2.4,-PI/2,'sit',false,41,out(0x8a4a5a,0x3a3a4a));
    seat(root,0,-4.5,PI,0x2a2a32);k.npc(0,-4.5,0,'sit',false,58,out(0x2a2a32,0x2a2a32,{jacket:0x2a2a32}));
    k.lamp(0,3.6,-2.4,0xffecc8,.9,14);
    fin(k);
  });
})();
