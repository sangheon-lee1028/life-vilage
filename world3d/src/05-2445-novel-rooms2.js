/* ===== 🌟 새 바탕 장면 5곳 (2차) — 많이 겹치던 방송국·법정·사무실·병원·강의실 자리에 변화 =====
 * radio_booth 심야 라디오 부스 · court_corridor 법원 복도 · coworking_loft 공유 오피스 라운지
 * hospital_garden 병원 옥상 정원 · lecture_courtyard 캠퍼스 야외 강의장
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 에서 바탕 이름만 바꾼다.
 * 사람(주인공)은 앞쪽 가운데에 서고 소품(kits)이 그 주위에 생기므로, 가운데 앞쪽은 비워 둔다. */
(function(){
  const {IN,OUT,grp,CYL,beam}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room2 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};

  /* ============ 🎙️ 심야 라디오 부스 ============ */
  W('radio_booth',()=>{
    const k=IN('radio_booth',16,14,4.2,0x3a3446,0x2a2a38,0x1e1e2a,'carpet',{pos:[9.6,4.8,13],look:[-.4,1.5,-3.2]},{hemi:1,sun:.35},0x14121e,{x:1.4,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 방음 패널(양옆 벽) */
    for(const s of[-1,1])for(let i=0;i<9;i++)for(let j=0;j<3;j++)B(.2,.9,.9,[0x4a3a6a,0x3a4a6a,0x6a3a5a][(i+j)%3],s*7.85,.7+j*1.05,-5+i*1.15,{ns:true});
    /* 뒤쪽: 조정실 유리창과 조정실 */
    B(16,1,.2,0x2a2a38,0,.5,-5.1);B(16,1.4,.2,0x2a2a38,0,3.5,-5.1);for(const x of[-7.5,7.5])B(1.1,1.8,.2,0x2a2a38,x,1.9,-5.1);M(new THREE.BoxGeometry(13.8,1.8,.06),0x9ad0e8,0,1.9,-5.04,0,.22);B(16,2.4,.2,0x1e1e2a,0,1.2,-7.2);B(.2,2.4,2.4,0x2a2a38,-7.9,1.2,-6.2);B(.2,2.4,2.4,0x2a2a38,7.9,1.2,-6.2);k.lamp(0,3.4,-6.2,0xffc890,.9,9);for(const x of[-6.4,-1.7,1.8,5.2])B(.12,1.8,.12,0x1a1a24,x,1.9,-5.0,{ns:true});
    B(5.4,.1,1.2,0x2a2a32,0,.82,-6.4);for(const dx of[-2.6,2.6])B(.1,.8,1.1,0x1a1a22,dx,.4,-6.4,{ns:true});
    const knobs=[];for(let r=0;r<2;r++)for(let i=0;i<10;i++)knobs.push(glow(.14,.04,.14,[0x4aff8a,0xffd23f,0xff6a4a][(i+r)%3],-2.2+i*.48,.9+r*.2,-6.2-r*.15,root));sparkle(k,knobs,.7);
    k.mon(-1.6,1.25,-6.75,0x7bdcff);k.mon(0,1.25,-6.75,0xff9a4a);k.mon(1.6,1.25,-6.75,0x7bdcff);
    k.npc(2.6,-5.6,0,'typing',true,31,out(0x7a4a4a,0x2a2a34,{jacket:0x2a2a34}));
    B(.6,.6,.04,0x1a1a22,-6.6,1.2,-6.6);glow(.5,.5,.02,0x3a3a50,-6.6,1.2,-6.57,root);
    /* ON AIR 표지 */
    B(2.6,.7,.16,0x1a1a22,0,3.45,-5.0,{ns:true});const air=glow(2.4,.54,.06,0xff2a2a,0,3.45,-4.9,root);
    canvasPlane(2.3,.5,230,50,(c,w,h)=>{c.fillStyle='#ffe8e8';c.font='bold 36px sans-serif';c.textAlign='center';c.fillText('ON  AIR',w/2,38)},root,0,3.45,-4.86);
    const L=k.lamp(0,3.2,-3.8,0xff3a3a,.5,7);k.ticks.push(T=>{air.visible=(T%6)<5.2;L.intensity=air.visible?.55:.1});
    /* 스튜디오 쪽: 둥근 탁자에 마이크 세 대 */
    CYL(k,1.5,1.5,.1,0x6a4a3a,-6,.95,-1.8);CYL(k,.12,.3,.9,0x2a2a32,-6,.45,-1.8);
    for(const [dx,dz] of[[-.6,-.5],[.6,-.5],[0,.7]]){B(.04,.55,.04,0x9a9aa4,-6+dx,1.28,-1.8+dz,{ns:true});B(.1,.14,.1,0x1a1a22,-6+dx,1.6,-1.8+dz,{ns:true});B(.34,.03,.28,0x1a1a22,-6+dx,1.05,-1.8+dz+.3,{ns:true})}
    chair(root,-6.6,-.5,0x6a4a6a,0x6a4a6a);k.npc(-6.6,-.5,PI,'sit',false,34,out(0xd8a0b8,0x2a2a38));
    /* 벽: 네온 간판, 음반 선반, 스피커 */
    k.sign('밤의 라디오',-5.4,3.2,zb+.12,3,.7,'#ffd8ff','#3a1a4a');glow(3.1,.1,.06,0xff6ad8,-5.4,2.82,zb+.1,root);k.lamp(-5.4,3,zb+1,0xff6ad8,.5,6);
    k.shelf(6,zb+.4,3.6,2.4,4);for(const x of[-7.2,7.2])B(.8,1.6,.7,0x1a1a22,x,.8,-2.6);
    for(const x of[-7.2,7.2]){CYL(k,.28,.28,.06,0x2a2a32,x*.995,1.1,-2.25*(x>0?1:1));}
    /* 헤드폰 걸이와 화분 */
    k.plant(7,4,1.3);k.plant(-7,4.4,1.1);
    run(k,0x14121e);
  });

  /* ============ ⚖️ 법원 복도 ============ */
  W('court_corridor',()=>{
    const k=IN('court_corridor',22,11,5.2,0xcfc6b0,0xe8e0cc,0xd8cdb4,'tile',{pos:[11.4,5.4,11.6],look:[-.6,1.9,-2.2]},{hemi:.95,sun:.45},0xd8d0bc,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 나무 패널과 법정 문들 */
    B(21.6,1.5,.16,0x6a4426,0,.75,zb+.08,{ns:true});B(21.6,.1,.2,0x8a5a30,0,1.52,zb+.1,{ns:true});
    for(const [x,t,on] of[[-7.5,'제 3 법 정',0],[-1,'제 5 법 정',1],[5.5,'제 7 법 정',0]]){B(2.6,3.3,.2,0x4a2a16,x,1.65,zb+.1);for(const dx of[-.65,.65]){B(1.1,3,.1,0x6a4020,x+dx,1.6,zb+.22,{ns:true});B(.08,.3,.08,0xd8b84a,x+dx*.2,1.5,zb+.3,{ns:true})}
      B(.8,.6,.06,0x5a3418,x,3.2,zb+.2);k.sign(t,x,3.5,zb+.24,2.2,.4,'#f4e8c8','#2a1a10');
      const lamp=glow(.3,.3,.08,on?0xff2a2a:0x2a6a2a,x+1.7,2.3,zb+.26,root);B(.4,.4,.06,0x1a1a1a,x+1.7,2.3,zb+.2,{ns:true});if(on)k.ticks.push(T=>{lamp.visible=Math.sin(T*3)>-.7})}
    /* 오른쪽 창과 햇살 */
    for(let i=0;i<4;i++){const x=-8+i*5.4;B(2,2.6,.12,0xeeeeee,x,3,zb+.12,{ns:true});B(1.7,2.3,.08,0xbfe0f4,x,3,zb+.18,{ns:true})}
    for(const x of[-5.3,.1,5.5])beam(k,x,5,-2.6,0xfff4c8,.07,1.5);
    /* 정의의 여신상 (받침 위) */
    {const x=9.2,z=-3.6;B(1.2,1.1,1.2,0xcfcfd6,x,.55,z);B(1.4,.12,1.4,0xa8a8b4,x,1.16,z,{ns:true});CYL(k,.22,.4,1.3,0xe8e4dc,x,1.85,z);M(new THREE.SphereGeometry(.2,10,8),0xe8e4dc,x,2.62,z);B(.8,.05,.05,0xd8b84a,x,2.2,z+.1,{ns:true});for(const dx of[-.4,.4]){B(.28,.03,.18,0xd8b84a,x+dx,1.95,z+.1,{ns:true})}B(.04,.9,.04,0xd8b84a,x+.3,2.2,z+.22,{ns:true})}
    /* 공고문 게시판 */
    B(3,2,.12,0x6a4426,-9,2.2,zb+.14,{ns:true});canvasPlane(2.8,1.8,280,180,(c,w,h)=>{c.fillStyle='#d8c8a0';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=['#fff','#f4f0e0','#e8f0f8'][i%3];c.fillRect(14+(i%4)*66,12+Math.floor(i/4)*84,56,72);c.fillStyle='#555';for(let j=0;j<6;j++)c.fillRect(20+(i%4)*66,22+Math.floor(i/4)*84+j*10,40,2)}},root,-9,2.2,zb+.22);
    /* 대기 의자(등받이 있는 긴 의자): 뒤쪽에 두 줄 */
    for(const [x0,n] of[[3,3],[8.2,2]])for(let i=0;i<n;i++)chair(root,x0+i*.85,-2.4,0x5a3a22,0x5a3a22);
    k.npc(3.85,-2.4,PI,'sit',true,52,out(0xd8d0c0,0x3a3a48,{jacket:0x4a4a58}));k.npc(8.2,-2.4,PI,'sit',false,38,out(0xd89aa8,0x2a2a38));
    /* 서성이는 사람들 */
    k.walk([[-7,-1.5],[-3,-1.5],[-3,-.9],[-7,-.9]],.5,0,true,45,GKSUIT(0x2a2a3a));k.npc(-8.2,.6,PI*.7,'idle',false,29,GKSUIT(0x4a3a4a));k.npc(-7.2,.9,-PI*.7,'idle',true,34,GKSUIT(0x3a4a5a));
    /* 천장 샹들리에 줄 */
    for(const x of[-6,0,6]){B(.04,1.2,.04,0x3a3a42,x,4.6,0,{ns:true});glow(1.2,.12,1.2,0xffecc0,x,3.95,0,root)}k.lamp(0,3.7,0,0xfff0d0,.8,16);
    k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🛋️ 공유 오피스 라운지 ============ */
  W('coworking_loft',()=>{
    const k=IN('coworking_loft',20,13,5.4,0x8a6a48,0xb26a4a,0x7a4a34,'wood',{pos:[11,5.8,12.4],look:[-.4,1.8,-2.4]},{hemi:.85,sun:.3},0xe4d8c8,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 붉은 벽돌 뒷벽: 벽돌 줄무늬와 네온 */
    for(let r=0;r<12;r++)B(19.6,.04,.04,0x8a4a34,0,.3+r*.42,zb+.04,{ns:true});
    B(5.4,1.5,.14,0x14121c,-2,3.5,zb+.1,{ns:true});glow(5,1.2,.04,0x2a0a2a,-2,3.5,zb+.2,root);k.sign('MAKE  IT  HAPPEN',-2,3.5,zb+.24,4.8,.9,'#ff9ae8','#1a0a24');glow(5.2,.06,.06,0xff6ad8,-2,2.7,zb+.2,root);glow(5.2,.06,.06,0xff6ad8,-2,4.3,zb+.2,root);k.lamp(-2,3.4,zb+1.4,0xff6ad8,.7,9);
    /* 전화 부스 두 개 */
    for(const x of[-9.2,-7.8]){for(const [dx,dz] of[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]])B(.08,2.5,.08,0x2a2a34,x+dx,1.25,-4.6+dz,{ns:true});B(1.4,.1,1.4,0x2a2a34,x,2.52,-4.6,{ns:true});M(new THREE.BoxGeometry(1.2,2.3,1.2),0xbfe0f4,x,1.2,-4.6,0,.22);B(.9,.04,.5,0x6a4a2a,x,.95,-4.9,{ns:true});glow(.5,.04,.3,0xffe8b0,x,2.4,-4.6,root)}
    /* 주방 섬과 의자 */
    B(4.4,1,1.2,0x3a3a44,6.6,.5,-4.2);B(4.6,.1,1.4,0xe8e4dc,6.6,1.02,-4.2,{ns:true});B(.5,.4,.4,0xb8bcc4,5.2,1.28,-4.3,{ns:true});B(.34,.5,.3,0x2a2a32,5.2,1.55,-4.3,{ns:true});
    for(let i=0;i<3;i++)chair(root,5.6+i*1.1,-2.9,0xc8602a,0xc8602a);k.npc(6.7,-2.9,PI,'sit',true,30,out(0x5a7a8a,0x2a2a34));
    /* 긴 공용 탁자 */
    B(5,.1,1.4,0xc8a070,-4.2,.92,-3.4);for(const dx of[-2.2,2.2])for(const dz of[-.5,.5])B(.1,.92,.1,0x4a3a2a,-4.2+dx,.46,-3.4+dz,{ns:true});
    for(const x of[-5.8,-4.2,-2.6]){chair(root,x,-2.2,0x3a5a7a,0x3a5a7a)}
    for(const x of[-5.8,-2.6]){B(.7,.04,.46,0x2a2a32,x,1,-3.4,{ns:true});B(.7,.45,.04,0x2a2a32,x,1.22,-3.6,{ns:true});glow(.6,.36,.02,0x7bdcff,x,1.22,-3.57,root)}
    k.npc(-5.8,-2.2,PI,'sit',false,27,out(0xe8d8a0,0x3a3a4a));k.npc(-2.6,-2.2,PI,'sit',true,35,out(0x8a8a9a,0x2a2a34));
    /* 빈백과 낮은 탁자 */
    for(const [x,z,c] of[[-8,2,0xd8503a],[-6.8,3.4,0x3a7ac8],[-8.4,4.3,0xe8c038]]){const m=M(new THREE.SphereGeometry(.62,10,8),c,x,.4,z);m.scale.set(1,.65,1)}
    B(1.3,.1,1.3,0x6a4a2a,-6.6,.4,1.6);CYL(k,.08,.08,.4,0x4a3220,-6.6,.2,1.6);
    /* 탁구대(가장자리) */
    B(2.7,.1,1.5,0x2a6a4a,8.2,.78,3.8);B(.04,.18,1.5,0xf4f4f4,8.2,.9,3.8,{ns:true});for(const dx of[-1.2,1.2])for(const dz of[-.6,.6])B(.08,.78,.08,0x3a3a42,8.2+dx,.39,3.8+dz,{ns:true});
    /* 에디슨 전구 */
    const bl=[];for(let i=0;i<9;i++){const x=-7+i*1.8,z=-1+((i*3)%4)*.8;B(.02,2.2,.02,0x2a2a32,x,4.3,z,{ns:true});bl.push(glow(.2,.32,.2,0xffc870,x,3.1,z,root))}sparkle(k,bl,.8);k.lamp(0,3.4,-1,0xffd8a0,.9,15);
    k.plant(-9,-1,1.5);k.plant(9,.6,1.6);k.plant(2.6,-5.6,1.2);
    k.walk([[-4,.6],[4,.6],[4,1.2],[-4,1.2]],.55,2,false,28,out(0xc8d8b0,0x3a3a4a));
    k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🧺 병원 옥상 정원 ============ */
  W('hospital_garden',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ab8f0');g.addColorStop(.7,'#cfe8f8');g.addColorStop(1,'#e8f4fa');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<7;i++){c.beginPath();c.ellipse(40+i*95,50+(i%3)*34,50,12,0,0,PI*2);c.fill()}
      c.fillStyle='#8aa8c8';c.beginPath();c.moveTo(0,h*.75);for(let x=0;x<=w;x+=30)c.lineTo(x,h*.62+Math.sin(x*.02)*22);c.lineTo(w,h*.75);c.fill();for(let i=0;i<40;i++){const bw=14+rnd(i)*22,bh=14+rnd(i+30)*40,x=i*(w/40);c.fillStyle=i%2?'#b8c8d8':'#a8bccc';c.fillRect(x,h*.74-bh,bw,bh+30)}};
    const k=OUT('hospital_garden',0x9ec4a8,sky,{pos:[9,5.4,12],look:[0,1.4,-2.4]},{x:0,y:0,z:2.2,yaw:PI},{hemi:1,sun:.8},0xbfe0f4);const {B,M,root}=k;
    /* 옥상 바닥과 난간 */
    B(30,.04,24,0xd8d4c8,0,.02,2);for(let i=0;i<10;i++)B(.04,.006,22,0xc0bcb0,-13.5+i*3,.044,2,{ns:true});
    B(30,1,.4,0xe8e8ec,0,.52,-8.2);B(30,.1,.6,0xcfd0d8,0,1.06,-8.2,{ns:true});for(const s of[-1,1])B(.4,1,18,0xe8e8ec,s*14.8,.52,.9);
    for(let i=0;i<30;i++)B(.05,.6,.05,0xb8bcc8,-14.5+i*1,1.4,-8.2,{ns:true});B(30,.05,.05,0xb8bcc8,0,1.7,-8.2,{ns:true});
    /* 병원 건물 쪽 벽과 옥상 출입문(뒤쪽 오른편) */
    B(7,4.4,1.2,0xe4e0d8,9,2.2,-7.4);B(1.3,2.3,.14,0x6a8aa8,8,1.2,-6.75,{ns:true});canvasPlane(3.4,.6,340,60,(c,w,h)=>{c.fillStyle='#f4f8f0';c.fillRect(0,0,w,h);c.fillStyle='#1a5a3a';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('옥 상 정 원',w/2,h/2)},root,9,3.7,-6.74);
    /* 빨래처럼 널린 흰 시트 (살랑) */
    const sheets=[];for(const z of[-5.6]){for(const x of[-11.6,11.6])B(.1,2.4,.1,0x8a8e98,x,1.2,z,{ns:true});B(23.2,.03,.03,0x8a8e98,0,2.3,z,{ns:true})}
    for(let i=0;i<7;i++){const x=-9.6+i*3.2;const g=grp(root,x,2.28,-5.6);const m=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.3,.03),new THREE.MeshLambertMaterial({color:i%3===0?0xe8f0f8:0xffffff}));m.position.y=-.65;g.add(m);sheets.push([g,i])}
    k.ticks.push(T=>sheets.forEach(([g,i])=>{g.rotation.y=Math.sin(T*1.1+i)*.12;g.rotation.z=Math.sin(T*1.7+i*2)*.03}));
    /* 화단과 허브 정원 */
    for(const [x,z] of[[-8.4,-3.4],[-5.2,-3.4],[4,-3.6]]){B(2.8,.7,1.2,0x9a7a5a,x,.37,z);B(2.6,.1,1,0x4a3220,x,.74,z,{ns:true});for(let i=0;i<9;i++){const c=[0x3a9a4a,0x56b05a,0xf0a0c0,0xf4e060,0xffffff][i%5];const m=M(new THREE.SphereGeometry(.17+(i%3)*.04,7,5),c,x-1.1+i*.27,.95+(i%2)*.12,z+(i%3-1)*.2);m.scale.y=1.1}}
    /* 물탱크와 옥상 시설 */
    B(2.4,2.2,2.4,0xb8bcc8,-11.4,1.1,-5);CYL(k,.15,.15,2.4,0x9a9ea8,-12.3,1.2,-6.2);
    /* 벤치 (의자 두 개를 나란히) */
    for(const x of[7.6,8.5])chair(root,x,-3.2,0xb0845a,0xb0845a);k.npc(8.05,-3.2,PI,'sit',true,71,out(0xa8c8d8,0xd8d4c8,{jacket:0xe8f0f4}));
    for(const x of[-2.9,-2])chair(root,x,-2.6,0xb0845a,0xb0845a);
    /* 링거대를 끄는 환자와 휠체어 */
    k.npc(-9.5,-1.6,-PI*.65,'idle',false,64,out(0xc8dcec,0xc8dcec,{jacket:null}));B(.05,1.6,.05,0xb8bcc8,-8.85,.8,-1.2,{ns:true});B(.36,.05,.05,0xb8bcc8,-8.85,1.6,-1.2,{ns:true});B(.12,.2,.08,0xe8f4ff,-8.85,1.45,-1.2,{ns:true});
    {const g=grp(root,-4.2,0,1.8);g.rotation.y=.3;const b=Bx(g);b(.7,.1,.7,0x3a4a6a,0,.5,0,{ns:true});b(.7,.55,.08,0x3a4a6a,0,.82,-.32,{ns:true});for(const dx of[-.4,.4]){const w=new THREE.Mesh(new THREE.TorusGeometry(.32,.03,6,14),new THREE.MeshLambertMaterial({color:0x2a2a32}));w.position.set(dx,.34,0);w.rotation.y=PI/2;g.add(w)}}
    /* 새와 햇살 */
    const bd=[];for(let i=0;i<4;i++)bd.push(glow(.14,.05,.28,0x4a4a52,0,0,0,root));k.ticks.push(T=>bd.forEach((m,i)=>{const q=(T*.06+i*.25)%1;m.position.set(-24+q*48,7+Math.sin(T*2+i)*.4+i,-14-i*3);m.rotation.z=Math.sin(T*9+i)*.5}));
    k.o.snapSit=1;run(k,0xbfe0f4);
  });

  /* ============ 🍂 캠퍼스 야외 강의장 ============ */
  W('lecture_courtyard',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6aaae8');g.addColorStop(.75,'#cde8f8');g.addColorStop(1,'#e8f4e0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(60+i*110,56+(i%3)*30,56,13,0,0,PI*2);c.fill()};c.fillStyle='#7aa890';c.beginPath();c.moveTo(0,h*.76);for(let x=0;x<=w;x+=24)c.lineTo(x,h*.64+Math.sin(x*.035)*18);c.lineTo(w,h*.76);c.fill()};
    const k=OUT('lecture_courtyard',0x6aa860,sky,{pos:[10,5.6,12.4],look:[-.4,1.4,-3]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.9},0xbfe0f4);const {B,M,root}=k;
    /* 뒤: 벽돌 본관과 시계탑 */
    B(26,8,2.4,0xa6583c,0,4,-16);for(let i=0;i<8;i++)for(let j=0;j<2;j++){const x=-10.5+i*3;B(1.3,1.9,.14,0x2a3a4a,x,2.2+j*3,-14.7,{ns:true});B(1.1,1.7,.06,0xbfe0f4,x,2.2+j*3,-14.64,{ns:true})}
    B(1.2,.14,.3,0xe8e0d0,0,.8,-14.5,{ns:true});B(4,3,2.4,0xe0d4bc,0,1.5,-14.7);B(1.8,2.4,.14,0x4a2a16,0,1.2,-13.4);B(5,12,3,0xa6583c,10,6,-16);
    canvasPlane(2.2,2.2,160,160,(c,w,h)=>{c.fillStyle='#f6f0e0';c.beginPath();c.arc(w/2,h/2,w*.46,0,PI*2);c.fill();c.strokeStyle='#2a2a2a';c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,w*.46,0,PI*2);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+18,h/2-22);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2-6,h/2-46);c.stroke()},root,10,9.6,-14.45);
    /* 잔디 위 돌길과 반원 계단식 강의석 */
    for(let i=0;i<5;i++)B(3.4,.35*(i+1),1,[0xcfc8b8,0xc4bcac][i%2],0,.18*(i+1),-5.2-i*1.0);for(const s of[-1,1])for(let i=0;i<4;i++)B(4.6,.35*(i+1),1,[0xcfc8b8,0xc4bcac][i%2],s*5.2,.18*(i+1),-5.2-i*1.0);
    B(1.6,.04,14,0xd8d0be,0,.02,1,{ns:true});
    /* 큰 나무(왼쪽)와 벚꽃나무(오른쪽) */
    const tree=(x,z,s,cols)=>{CYL(k,.3*s,.42*s,3.4*s,0x6a4a2a,x,1.7*s,z);for(let i=0;i<7;i++){const m=M(new THREE.SphereGeometry((1.3+(i%3)*.3)*s,9,7),cols[i%cols.length],x+Math.cos(i*1.1)*1.3*s,3.6*s+(i%3)*.5*s,z+Math.sin(i*1.1)*1.2*s)}};
    tree(-9.4,-3.2,1.2,[0x3a8a4a,0x4a9a52,0x2e7a3e]);tree(9.8,-4.4,1.1,[0xf4b8c8,0xf8d0dc,0xe89ab0]);
    /* 영사막과 교탁 */
    {const g=grp(root,7.2,0,-1.2);g.rotation.y=-.55;const b=Bx(g);b(.08,2.4,.08,0x7a7e88,-1.8,1.2,0,{ns:true});b(.08,2.4,.08,0x7a7e88,1.8,1.2,0,{ns:true});b(3.8,.1,.1,0x5a5e68,0,2.45,0,{ns:true});
      canvasPlane(3.6,2.1,330,190,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#fff8e8');gr.addColorStop(1,'#e8f0ff');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#2a3a6a';c.font='bold 34px sans-serif';c.fillText('오늘의 특강',24,56);c.fillStyle='#6a7aa8';for(let i=0;i<4;i++)c.fillRect(24,76+i*14,150+i*20,5);c.fillStyle='#d8503a';c.fillRect(230,36,64,70)},g,0,1.4,.03)}
    {const g=grp(root,-3.6,0,-1.8),b=Bx(g);g.rotation.y=.3;b(.9,1.1,.6,0x7a5232,0,.55,0);b(1,.06,.7,0x8a6242,0,1.13,0,{ns:true});b(.3,.02,.2,0xf4f0e0,0,1.17,0,{ns:true})}
    /* 모여 선 학생들 (계단식 앞) */
    for(const [x,z,y,p,m,a] of[[-4.4,-3.1,PI,'idle',true,21],[-3.5,-3,PI,'wave',false,20],[-6.8,-3.2,PI,'idle',false,22],[5.4,-3.2,PI,'idle',true,23],[6.5,-3.1,PI,'idle',false,21]])k.npc(x,z,y,p,m,a,out([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x6aa07a][Math.abs(Math.round(x))%5],0x3a3a4a));
    /* 가로등·자전거 거치대·화단 */
    for(const x of[-7.2,7.2]){B(.12,3.4,.12,0x3a3a42,x,1.7,-1);B(.7,.1,.3,0x3a3a42,x,3.4,-1,{ns:true});glow(.5,.1,.24,0xfff4d0,x,3.32,-1,root)}
    B(2.4,.1,.5,0x5a5e68,-11,.5,-6);for(let i=0;i<6;i++)B(.04,.7,.04,0x5a5e68,-12+i*.4,.4,-6,{ns:true});
    /* 흩날리는 꽃잎 */
    const pt=[];for(let i=0;i<30;i++)pt.push(glow(.1,.02,.1,i%2?0xf8c8d8:0xfff0f4,(rnd(i)-.5)*22,rnd(i+7)*6,(rnd(i+17)-.5)*12-2,root));k.ticks.push(T=>pt.forEach((m,i)=>{m.position.y-=.012+(i%4)*.004;m.position.x+=Math.sin(T+i)*.01+.01;if(m.position.y<.1)m.position.y=6;if(m.position.x>12)m.position.x=-12;m.rotation.y=T+i}));
    run(k,0xbfe0f4);
  });
})();
