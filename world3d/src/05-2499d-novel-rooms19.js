/* ===== 🌟 새 바탕 장면 6곳 (16차 ②) — 착공식장·커튼 처치실·염색 스튜디오·학교 텃밭·프라이빗 다이닝·유리 온실 피아노 =====
 * opening_ceremony_site · curtain_bay_room · beauty_color_studio · school_pet_garden · private_dining_salon · conservatory_piano
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room19 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);
  const fin=k=>{k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)}};
  const sky1=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6aa8e0');g.addColorStop(1,'#f0f4e8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.ellipse(100+i*230,70+rnd(i)*40,80,20,0,0,7);c.fill()}c.fillStyle='#8aa88a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.75);c.quadraticCurveTo(w*.5,h*.55,w,h*.78);c.lineTo(w,h);c.fill()};

  /* ============ 🎀 착공식장 ============ */
  W('opening_ceremony_site',()=>{
    const k=OUT('opening_ceremony_site',0xb8a888,sky1,{pos:[9.4,4.8,13.6],look:[0,2,-5.4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.75},0xb8d8f0);const {B,M,root}=k;
    /* 가림막 울타리 + 환영 현수막 + 건물 철골 */
    for(let i=0;i<14;i++)B(1.9,2.2,.12,[0xf4f4f0,0x2a6ac8][i%2],-12.4+i*1.9,1.1,-9);
    B(8,1.4,.1,0x2a5a8a,0,3.2,-8.9,{ns:true});label(root,7.6,1.2,'OPENING  CEREMONY','#ffffff','#2a5a8a',0,3.2,-8.82,52);
    const sf=grp(root,-8,0,-12);for(const x of[-2,0,2])for(let f=0;f<3;f++){box(.2,2.4,.2,0xd8442a,x,1.2+f*2.4,0,sf);box(4.4,.2,.2,0x8a8e96,0,2.4+f*2.4,0,sf,{ns:true})}
    cyl(root,.12,.12,8,0xd8442a,9,4,-12);B(5,.2,.2,0xd8442a,7,7.6,-12,{ns:true});B(.04,3,.04,0x2a2a2a,5,6.1,-12,{ns:true});B(1.4,.8,1,0xf4c82a,5,4.2,-12,{ns:true});
    /* 리본 + 가위 + 풍선 아치 */
    for(const x of[-3.6,3.6])cyl(root,.08,.08,1.2,0xc8a860,x,.6,-3.2);B(7.2,.22,.04,0xe82a2a,0,1.1,-3.2,{ns:true});
    B(.5,.1,.04,0xc8ccd4,0,1.34,-3.2,{ns:true});
    for(let i=0;i<9;i++)M(new THREE.SphereGeometry(.36,8,6),[0xf4c82a,0xe82a5a,0x2a8ae8][i%3],-4.4+i*1.1,3.4+Math.sin(i*.7)*.5,-2.6);
    /* 황금 삽 + 흙더미 + 안전모 */
    B(3,.5,1.4,0x6a4a2a,7,.25,-4.4);for(let i=0;i<3;i++){B(.1,1.4,.1,0xc8a860,6+i*.9,1.1,-4.4,{ns:true});B(.3,.4,.06,0xf4d84a,6+i*.9,.4,-4.1,{ns:true})}
    for(let i=0;i<4;i++)M(new THREE.SphereGeometry(.3,8,6,0,PI*2,0,PI/2),0xf4c82a,-8+i*.5,.05,-4.6);
    k.npc(-1.6,-1.6,PI*.9,'idle',true,52,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0xc82a2a,cap:0xf4c82a}));k.npc(1.8,-1.8,-PI*.85,'idle',false,46,out(0x2a3a5a,0x2a2a32,{jacket:0x2a3a5a,cap:0xf4c82a}));k.npc(5,-2.6,-PI*.7,'idle',true,40,out(0xf4f4f4,0x2a2a32,{jacket:0xf4f4f4,cap:0xf4c82a}));
    k.o.snapSit=0;run(k,0xb8d8f0);
  });

  /* ============ 🩺 커튼 처치실 ============ */
  W('curtain_bay_room',()=>{
    const k=IN('curtain_bay_room',22,11,4.2,0xe0e4e4,0xbcd4dc,0x5a8a9a,'concrete',{pos:[11,5,12.6],look:[0,1.6,-2.8]},{hemi:.95,sun:.2},0x10181c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 3개 칸: 침대·모니터·링거, 칸마다 하늘색 커튼 */
    for(let i=0;i<3;i++){const x=-6.4+i*6.4;
      B(3.6,.08,.08,0x8a8e96,x,3.6,-3.2,{ns:true});B(3.6,2.6,.05,[0x8ac8e0,0xa8d8c8,0x8ac8e0][i],x,2.3,-4.9);
      B(2.2,.35,1,0x8a8e96,x,.45,-4.2);B(2.2,.22,1,0xf4f4f0,x,.74,-4.2);B(.1,1,1,0x8a8e96,x-1.1,1,-4.2,{ns:true});
      B(.5,.7,.4,0x2a2e36,x+1.8,1.3,-4.6);glow(.4,.3,.02,0x4aff8a,x+1.8,1.5,-4.38,root);cyl(root,.03,.03,2,0x8a8e96,x+1.6,1,-3.6);B(.3,.4,.1,0xc8e8f4,x+1.6,2,-3.6,{ns:true})}
    /* 앞쪽 칸막이 커튼 일부 (측면) + 카트 */
    B(.05,2.6,3,0x8ac8e0,-9.6,1.3,-3);B(1.2,.9,.7,0xc8ccd4,6.4,.45,-2.4);B(1.3,.06,.8,0x8a8e96,6.4,.93,-2.4,{ns:true});for(let i=0;i<4;i++)B(.3,.12,.2,[0xe8e0d0,0x6a8a9a,0xc82a2a][i%3],6+i*.3,1.02,-2.4,{ns:true});
    k.npc(-2.4,-3,PI*.1,'idle',false,31,out(0x6aa8a8,0x2a3a3a));k.npc(3.4,-3,-PI*.2,'idle',true,28,out(0xe86a2a,0x2a2a32));
    for(let i=0;i<4;i++)glow(2.4,.1,.4,0xf4ffff,-7+i*4.6,4,-3,root);k.lamp(0,3.6,-3,0xeaf8ff,.8,16);
    fin(k);
  });

  /* ============ 🌈 염색 스튜디오 ============ */
  W('beauty_color_studio',()=>{
    const k=IN('beauty_color_studio',22,11,4.4,0xf0e8ec,0xf4d8e4,0x3a2a3a,'concrete',{pos:[11,5.2,12.8],look:[0,1.8,-2.8]},{hemi:.95,sun:.25},0x1a1218,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 색견본 타일 벽 */
    for(let r=0;r<5;r++)for(let c=0;c<14;c++)B(.6,.5,.06,new THREE.Color().setHSL((c/14+r*.07)%1,.7,.55).getHex(),-8.2+c*.64,.9+r*.58,zb+.38,{ns:true});
    B(9,.12,.3,0x3a2a3a,-3.6,.5,zb+.45,{ns:true});
    /* 거울 스테이션 3곳 (전구 테두리) + 미용 의자 */
    for(let i=0;i<3;i++){const x=-5+i*3.6;B(2.2,2,.08,0xdce8f0,x,2.4,-5.2);B(2.4,.12,.12,0xfff0c8,x,3.5,-5.12,{ns:true});B(2.4,.12,.12,0xfff0c8,x,1.4,-5.12,{ns:true});for(let j=0;j<5;j++)glow(.12,.12,.06,0xfff4c8,x-1.1+j*.55,3.5,-5.05,root);B(1.8,.8,.7,0xe8e0e4,x,.4,-5.1);
      chair(root,x,-3.9,[0xe82a5a,0x2a8ae8,0xf4c82a][i],0x2a2a32);if(i!==1)k.npc(x,-3.9,PI,'sit',false,28+i*6,out([0xf4d8e4,0xd8e8f4][i%2],0x3a3a4a))}
    /* 염색약 카트 + 마네킹 머리 */
    B(1.3,1,.8,0xc8ccd4,6.2,.5,-3.4);for(let i=0;i<4;i++)cyl(root,.18,.14,.16,[0xe82a8a,0x2ae8c8,0xf4c82a,0x8a2ae8][i],5.8+i*.28,1.08,-3.4);
    for(let i=0;i<3;i++){B(.12,.8,.12,0x8a8e96,7.4+i*.8,.4,-4.6,{ns:true});M(new THREE.SphereGeometry(.28,10,8),[0xe82a8a,0x2ae8c8,0x8a2ae8][i],7.4+i*.8,.98,-4.6)}
    k.npc(-1.4,-3.2,PI*.15,'idle',true,34,out(0x2a2a32,0x2a2a32,{jacket:0x2a2a32}));
    k.lamp(0,3.8,-3,0xfff4f8,.9,16);
    fin(k);
  });

  /* ============ 🐇 학교 텃밭 토끼장 ============ */
  W('school_pet_garden',()=>{
    const k=OUT('school_pet_garden',0x7ab860,sky1,{pos:[9.4,4.8,13.4],look:[0,1.6,-4.8]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.75},0xb8e0f0);const {B,M,root}=k;
    /* 울타리 + 학교 건물 일부 */
    for(let i=0;i<16;i++){B(.12,1.2,.12,0xe8d8b8,-14+i*1.9,.6,-9,{ns:true})}B(30,.1,.1,0xe8d8b8,0,1,-9,{ns:true});B(30,.1,.1,0xe8d8b8,0,.5,-9,{ns:true});
    B(12,4,2,0xe8c88a,-9,2,-13);for(let i=0;i<4;i++)B(1.4,1.2,.1,0x4a8ad8,-13+i*2.6,2.4,-11.95,{ns:true});
    /* 토끼장 */
    B(3,1.4,1.6,0x8a5a32,5,.7+.4,-5.2);B(3.4,.2,2,0x6a3a1a,5,2.2,-5.2);for(let i=0;i<6;i++)B(.04,1,.04,0x6a6e76,3.7+i*.5,1.1,-4.35,{ns:true});B(3,.1,.1,0x6a6e76,5,1.6,-4.35,{ns:true});for(let i=0;i<2;i++)M(new THREE.SphereGeometry(.28,8,6),[0xf4f0e8,0xa88a6a][i],4.5+i*.9,1.0,-5.2);
    for(let i=0;i<4;i++)B(.2,.8,.2,0x6a4a2a,3.7+i*1.2*.0,.4,-5.2,{ns:true});
    /* 텃밭 이랑 + 해바라기 + 물뿌리개 */
    for(let r=0;r<3;r++){B(5.5,.3,.7,0x6a4a2a,-6,.15,-2.6-r*1.4,{ns:true});for(let j=0;j<7;j++)M(new THREE.SphereGeometry(.18,6,5),[0x4a9a3a,0x6ab83a][(r+j)%2],-8.4+j*.8,.45,-2.6-r*1.4)}
    for(let i=0;i<4;i++){cyl(root,.04,.04,1.8,0x4a8a3a,-1.6+i*.8,.9,-8);M(new THREE.SphereGeometry(.28,8,6),0xf4c82a,-1.6+i*.8,1.9,-7.9)}
    cyl(root,.18,.22,.4,0x2a8ac8,-2.2,.2,-2);
    /* 아이들 + 교사 */
    k.npc(-2,-4,PI*.2,'idle',true,8,out(0xe86a4a,0x2a3a5a));k.npc(1.6,-3.6,-PI*.1,'idle',false,9,out(0x4a8ae8,0x3a3a4a));k.npc(.2,-4.8,0,'idle',false,34,out(0x6aa86a,0x2a2a32));
    k.o.snapSit=0;run(k,0xb8e0f0);
  });

  /* ============ 🕯️ 프라이빗 다이닝 살롱 ============ */
  W('private_dining_salon',()=>{
    const k=IN('private_dining_salon',22,12,5,0x3a1a1a,0x5a1a24,0xc8a860,'wood',{pos:[11,5.6,13.4],look:[0,1.8,-3.4]},{hemi:.8,sun:.15},0x0c0608,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 벽 장식: 금테 그림 + 와인 선반 */
    for(const x of[-6,6])B(2.4,3,.1,0xc8a860,x,2.8,zb+.2);for(const [x,c] of[[-6,0x3a5a8a],[6,0x8a5a3a]])B(2,2.6,.06,c,x,2.8,zb+.26,{ns:true});
    B(4,1.1,.9,0x2a1008,0,.55,zb+.8);B(4.2,.06,1,0xc8a860,0,1.12,zb+.8,{ns:true});for(let i=0;i<8;i++)cyl(root,.1,.12,.5,[0x1a3a1a,0x3a1a1a][i%2],-1.6+i*.46,1.4,zb+.8);
    /* 원탁 + 의자 + 촛불 */
    cyl(root,2,2,.12,0xf4f0e8,0,.95,-5);cyl(root,.2,.4,.9,0x6a4a2a,0,.45,-5);for(let i=0;i<3;i++){cyl(root,.04,.04,.35,0xf4e8c8,-.6+i*.6,1.2,-5);glow(.1,.14,.1,0xffc84a,-.6+i*.6,1.45,-5,root)}
    for(const x of[-2.4,0,2.4]){chair(root,x,-3.2,0x7a1f2b,0x7a1f2b);k.npc(x,-3.2,PI,'sit',x!==0,[38,44,52][(x/2.4+1)|0],out([0x2a2a3a,0xe8c8d0,0x3a2a2a][(x/2.4+1)|0],0x2a2a32,{jacket:x===0?null:0x2a2a3a}))}
    /* 카펫 + 샹들리에 */
    B(9,.03,5,0x6a1f2b,0,.02,-4.2,{ns:true});const ch=grp(root,0,4.2,-4.6);cyl(ch,.05,.05,1.2,0x8a6a3a,0,.6,0);for(let i=0;i<8;i++){const a=i/8*PI*2;glow(.22,.3,.22,0xffe8b0,Math.cos(a)*1.1,0,Math.sin(a)*1.1,ch)}k.lamp(0,4,-4.6,0xffd890,1.1,18);
    k.npc(7,-3.8,-PI*.4,'idle',true,30,out(0xf4f4f4,0x2a2a32,{tie:0x2a2a2a}));
    fin(k);
  });

  /* ============ 🎹 유리 온실 피아노 ============ */
  W('conservatory_piano',()=>{
    const k=IN('conservatory_piano',24,12,6.4,0xd8d4c8,0xe8f0e8,0x4a6a4a,'wood',{pos:[12,6,13.6],look:[0,2.2,-3.6]},{hemi:1,sun:.55},0xbfe0f0,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 유리 벽·유리 천장 틀 + 하늘 */
    canvasPlane(23,5.6,920,224,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ab8e8');g.addColorStop(1,'#e8f4f0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<5;i++){c.beginPath();c.ellipse(80+i*200,50+rnd(i)*40,70,20,0,0,7);c.fill()}c.fillStyle='#6a9a6a';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.7);c.quadraticCurveTo(w*.5,h*.5,w,h*.72);c.lineTo(w,h);c.fill()},root,0,3.4,zb+.2);
    for(let i=0;i<12;i++)B(.12,5.8,.14,0xf4f4f0,-11+i*2,3.4,zb+.26,{ns:true});B(23,.2,.2,0xf4f4f0,0,6,zb+.26,{ns:true});B(23,.2,.2,0xf4f4f0,0,1,zb+.26,{ns:true});
    /* 그랜드 피아노 + 연주자 */
    const pn=grp(root,0,0,-5.4);box(3.2,.3,2,0x14141a,0,1,0,pn);const lid=box(3.2,.08,1.9,0x14141a,0,1.7,-.2,pn);lid.rotation.z=.4;for(const [x,z] of[[-1.3,.7],[1.3,.7],[1.3,-.7]])box(.12,.9,.12,0x14141a,x,.5,z,pn);box(2.4,.12,.4,0xf4f0e8,0,1.2,1,pn);
    chair(root,0,-3.8,0x2a2a32,0x2a2a32);k.npc(0,-3.8,PI,'sit',false,29,out(0xf4f4f4,0x14141a,{jacket:0x14141a}));
    /* 식물 + 토분 + 등나무 의자 */
    for(const [x,z] of[[-8,-3],[-9.4,-6],[8.4,-2.6],[9.6,-6]]){cyl(root,.5,.4,.7,0xc8742a,x,.35,z);M(new THREE.SphereGeometry(.9,8,6),0x3a8a3a,x,1.5,z);M(new THREE.ConeGeometry(.7,1.6,6),0x4aa84a,x+.3,2.4,z)}
    for(let i=0;i<3;i++){B(.8,.1,.8,0xc8a870,-6+i*1.6,.5,-1.8);B(.8,.7,.1,0xc8a870,-6+i*1.6,.9,-2.2,{ns:true})}
    const hp=[];for(let i=0;i<4;i++){const g=grp(root,-6+i*4,5.4,-3);box(.02,.8,.02,0x6a6a6a,0,.4,0,g,{ns:true});M(new THREE.SphereGeometry(.4,8,6,0,PI*2,0,PI/2),0x4a9a4a,-6+i*4,5,-3);hp.push(g)}
    k.lamp(0,5,-3.6,0xffffff,.6,22);
    fin(k);
  });
})();
