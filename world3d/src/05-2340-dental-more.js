/* ===== 🦷 치과의사 새 장면 4개 =====
 * dnt_phantom(1-2) 마네킹 치료 실습        dnt_kids(1-2) 어린이 구강 검진
 * dnt_nobel(4-5 웅장) 치아 재생 연구 노벨상   dnt_hospital_ship(4-5 웅장) 세계 무료 진료 병원선
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const COAT=(c)=>GKOUT(0xdfe8f0,c||0x2a3a5a,{jacket:0xf8f8fa,tie:0x3a6ae8});
  const SCRUB=(c)=>GKOUT(c,c,{});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const TUX=()=>GKOUT(0xf8f8fa,0x14141a,{jacket:0x14141a,tie:0x14141a});
  const GOWNDRESS=(c)=>GKOUT(c,c,{skirt:true});
  /* 함께 일하는 동료: 옷에 직업 이름을 달면 직업 전용 복장을 입힌다(손님·환자·관객은 달지 않는다) */
  const J=(job,of)=>(of._job=job,of);
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];
    /* 공용 키트의 npc 는 높이(y)를 받지 않아, 무대·2층에 세우려고 여기서 다시 만든다 */
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((k.o.snapSit=1),addNpc)(k.o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y:y});return k};
  const OUT=(key,gc,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,110,90,gc,0);
    if(sky)canvasPlane(320,170,640,340,sky,root,0,40,-62).material.fog=false;
    const o=regScene(key,{root,cx,spots:{stand:spot,sit:spot},cam,env:env||{hemi:1,sun:.9},bg:bgc||0xcfe4f8});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((o.snapSit=1),addNpc)(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y});
    k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};
    return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em,op)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em,op);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=bg||'#1a5a8a';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.44)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z);
  const beam=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('dental scene '+name,e)}};
  /* 어금니 모양: 둥근 머리 + 뿌리 둘 */
  const tooth=(p,x,y,z,s,c)=>{const g=grp(p,x,y,z),b=Bx(g);c=c||0xfbfbf6;b(1.15,.5,.85,c,0,.72,0);b(.85,.34,.68,c,0,.34,0);for(const [dx,dz] of[[-.33,-.2],[.33,-.2],[-.33,.2],[.33,.2]])b(.4,.18,.34,c,dx,1.04,dz,{ns:true});
    for(const q of[-1,1]){const r=b(.3,.6,.42,c,q*.3,-.08,0);r.rotation.z=q*.2;const t=b(.18,.45,.28,c,q*.43,-.55,0,{ns:true});t.rotation.z=q*.12}g.scale.setScalar(s||1);return g};
  /* 치과 진료 의자(눕는 의자) + 무영등 */
  const unit=(k,x,z,c)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(.8,.5,.8,0xc8ccd4,0,.25,0);b(1,.2,1.3,c||0x5ac8c0,0,.62,.15);const back=b(1,.2,1.1,c||0x5ac8c0,0,.95,-.85);back.rotation.x=.55;b(.6,.18,.5,c||0x5ac8c0,0,.5,1.05,{ns:true});
    b(.1,2.3,.1,0xb8bcc4,.9,1.15,-.6,{ns:true});b(.9,.1,.1,0xb8bcc4,.5,2.3,-.6,{ns:true});b(.5,.18,.35,0xf4f4f6,.1,2.2,-.6);glow(.4,.04,.25,0xfff6d8,.1,2.1,-.6,g);b(.7,.08,.45,0xe8ecf4,-1,1,.1,{ns:true});b(.08,1,.08,0xb8bcc4,-1,.5,.1,{ns:true});for(let i=0;i<4;i++)b(.04,.04,.28,0x8a98a8,-1.25+i*.15,1.08,.1,{ns:true});return g};

  /* ============ 1-2: 마네킹 머리로 치료 실습 ============ */
  W('dnt_phantom',()=>{
    const k=IN('dnt_phantom',16,11,5,0xc8d4d8,0xeef6f8,0x4a9ab8,'tile',{pos:[5,5,11],look:[0,1.4,-1.5]},{hemi:1,sun:.4},0xeef6f8,{x:1.4,y:0,z:.8,yaw:-2.6});const{B,M,zb}=k;
    k.sign('치과 임상 실습실 · 0.1mm를 배운다',0,4.45,zb+.2,7,.65,'#fff','#2a6a8a');
    /* 실습대 세 개: 마네킹 머리 + 확대경 모니터 */
    const drills=[];for(let i=0;i<3;i++){const x=-4.4+i*4.4,z=-1.6;B(2.6,.1,1.2,0xf4f6fa,x,.95,z);B(2.4,.86,1,0x8ab8c8,x,.45,z);
      B(.14,.4,.14,0xb8bcc4,x,1.2,z+.15,{ns:true});SPH(k,.36,0xf0c8a8,x,1.65,z+.15);B(.3,.1,.05,0x7a2a2a,x,1.55,z+.5,{ns:true});for(let j=0;j<4;j++)B(.05,.06,.04,0xfbfbf6,x-.1+j*.066,1.58,z+.53,{ns:true});
      k.mon(x+.85,1.45,z-.3,0x6ad0ff,-.3);const d=B(.06,.06,.4,0x8a98a8,x-.45,1.45,z+.4,{ns:true});drills.push([d,x]);
      k.npc(x-.1,z+1.15,PI,'idle',i!==1,23+i,J('치과의사',COAT(0x3a4a6a)))}
    /* 벽의 치아 단면도 */
    canvasPlane(2.2,2.6,220,260,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#2a4a6a';c.lineWidth=5;c.fillStyle='#f4f0e0';c.beginPath();c.moveTo(50,60);c.quadraticCurveTo(110,20,170,60);c.lineTo(160,130);c.lineTo(145,240);c.lineTo(118,150);c.lineTo(102,150);c.lineTo(75,240);c.lineTo(60,130);c.closePath();c.fill();c.stroke();c.fillStyle='#e87a7a';c.beginPath();c.moveTo(85,85);c.quadraticCurveTo(110,70,135,85);c.lineTo(125,130);c.lineTo(95,130);c.closePath();c.fill()},k.root,-6.3,2.6,zb+.2);
    tooth(k.root,6.4,1.45,zb+1.1,.9);B(.9,.9,.9,0x6a8a9a,6.4,.45,zb+1.1);
    k.npc(5.2,1.4,-2.2,'idle',false,50,J('치과의사',COAT(0x2a3a4a)));k.shelf(-7.4,1,2.4,2.4,4,PI/2);k.lamp(0,4.3,0,0xf0f8ff,.7,12);
    k.ticks.push(T=>drills.forEach(([d,x],i)=>{d.position.x=x-.3+Math.sin(T*9+i*2)*.04;d.position.y=1.5+Math.sin(T*13+i)*.015}));GFIN(k);
  });

  /* ============ 1-2: 어린이 구강 검진 ============ */
  W('dnt_kids',()=>{
    const k=IN('dnt_kids',15,11,5,0xf0d8b0,0xfff2d8,0xe8885a,'wood',{pos:[5.5,4.8,10.5],look:[0,1.3,-1]},{hemi:1,sun:.5},0xfff2d8,{x:-1.7,y:0,z:-.6,yaw:1.4});const{B,M,zb}=k;
    k.sign('치카치카 · 하나도 안 아파요!',0,4.4,zb+.2,6.4,.7,'#fff','#e8685a');
    unit(k,0,-.8,0xf49ab0);
    const kid=addNpc(k.o,0,-.55,0,{pose:'sit',age:7,male:true,outfit:CAS(0xf4d83a,0x3a6ae8),y:.32,scale:.66});
    /* 벽에 걸린 웃는 이 · 무지개 · 풍선 */
    for(let i=0;i<3;i++){const t=tooth(k.root,-4.6+i*4.6,2.7,zb+.5,.75);B(.1,.1,.02,0x14141a,-4.8+i*4.6,3.18,zb+.82,{ns:true});B(.1,.1,.02,0x14141a,-4.4+i*4.6,3.18,zb+.82,{ns:true});B(.36,.08,.02,0xe8685a,-4.6+i*4.6,2.98,zb+.82,{ns:true})}
    const bal=[];for(let i=0;i<5;i++){const x=(i<3?-6.6:5.8)+(i%3)*.5,y=2.8+(i%2)*.5;B(.02,y,.02,0x8a8a92,x,y/2,2,{ns:true});bal.push([SPH(k,.34,PAL[(i*3)%8],x,y,2),y])}
    /* 큰 칫솔과 이 모형 */
    B(.22,.22,2,0x3ac8e8,3.6,1.05,1.4);B(.3,.34,.5,0xf4f4f6,3.6,1.25,.4,{ns:true});B(1.6,.9,1.2,0xe8b86a,3.6,.45,1.3);
    k.npc(2.2,-.8,-1.4,'wave',false,33,CAS(0xe8a85a,0x4a3a4a));k.npc(-4.2,1.6,.9,'idle',false,27,J('치과의사',SCRUB(0x5ac8c0)));
    for(let i=0;i<2;i++){B(.8,.5,.8,PAL[i*3+1],-5.8+i*1.1,.25,2.8)}addNpc(k.o,-5.8,2.8,PI*.7,{pose:'sit',age:6,male:false,outfit:CAS(0xf49ab0),scale:.79,y:-.05});
    k.plant(6.6,zb+1,1.2);k.lamp(0,4.3,.6,0xfff0d0,.75,12);
    k.ticks.push(T=>bal.forEach(([m,y],i)=>m.position.y=y+Math.sin(T*1.4+i)*.14));GFIN(k);
  });

  /* ============ 4-5: 치아 재생 연구 노벨상 시상식 (웅장) ============ */
  W('dnt_nobel',()=>{
    const k=IN('dnt_nobel',36,26,13,0x2a1a3a,0x1a1428,0xd8b84a,'carpet',{pos:[0,8.8,23],look:[0,4.6,-5]},{hemi:.55,sun:.12},0x08050f,{x:0,y:1.4,z:-6,yaw:0});const{B,M,zb}=k;
    k.o.wide=1;k.ticks.push(()=>{scene.background.setHex(0x08050f);scene.fog.color.setHex(0x08050f)});
    B(22,1.4,8,0x14285a,0,.7,zb+4.6);B(22.4,.08,8.4,0xf4d83a,0,1.42,zb+4.6,{ns:true});for(let i=0;i<4;i++)B(7-i*.7,.34,.8,0x8a1a2a,0,.17+i*.34,zb+10.6-i*.7,{ns:true});
    BAN(k,'노벨 생리의학상 · 세계 최초 치아 재생 치료',0,11.2,zb+.4,22,1.6,'#0e1a3a','#ffe27a','#d8b84a');
    /* 황금 메달과 떠 있는 재생 치아 */
    const medal=grp(k.root,-7.5,6.4,zb+1.4);const disc=new THREE.Mesh(cylOf(2.2,2.2,.35,28),new THREE.MeshLambertMaterial({color:0xf4c83a,emissive:0x6a4a0a}));disc.rotation.x=PI/2;medal.add(disc);const rim=new THREE.Mesh(new THREE.TorusGeometry(2.2,.18,8,32),new THREE.MeshLambertMaterial({color:0xffe27a,emissive:0x8a6a1a}));medal.add(rim);tooth(medal,0,-.45,.4,1.45,0xfffdf2);
    B(4,.5,4,0x3a2a5a,7.5,2.2,-6.5);const holo=grp(k.root,7.5,5,-6.5);tooth(holo,0,0,0,2.4,0xaef4ff);const ring=M(new THREE.TorusGeometry(3,.06,8,48),0x6ae8ff,7.5,3.2,-6.5,0x2a8aaa);beam(k,7.5,8,-6.5,0x6ae8ff,.11,2.6);
    /* 황금 기둥 · 꽃 장식 */
    for(const x of[-13,13]){CYL(k,.7,.85,11,0xd8b84a,x,5.5,zb+2,0x3a2a0a);B(2.2,.6,2.2,0xf4d83a,x,11.3,zb+2)}
    for(let i=0;i<22;i++){const x=-10.5+i;SPH(k,.34,[0xf4f4f6,0xe8608a,0xf4d83a][i%3],x,1.7,zb+8.5);SPH(k,.26,0x3a8a4a,x+.5,1.55,zb+8.6)}
    /* 시상자와 귀빈 */
    k.npc(1.7,-6,-.5,'idle',true,70,TUX(),1.4);k.npc(-3,-7.2,0,'wave',false,44,GOWNDRESS(0x8a1a3a),1.4);k.npc(-4.8,-7.2,0,'wave',true,52,TUX(),1.4);k.npc(3.6,-7.2,0,'wave',false,39,GOWNDRESS(0x1a5a4a),1.4);
    B(.7,1,.7,0x8a1a2a,1.1,1.9,-5.2);B(.34,.34,.1,0xf4d83a,1.1,2.6,-5.2);
    /* 객석 */
    for(let r=0;r<5;r++){const z=1.6+r*2.2;for(let i=0;i<12;i++){const x=-13.2+i*2.4;if(Math.abs(x)<1.6)continue;B(1.1,.55,.9,0x6a1a3a,x,.28,z);B(1.1,.9,.16,0xd8b84a,x,1,z+.45,{ns:true});k.npc(x,z,PI,'sit',(i+r)%2===0,30+((i*7+r*11)%42),(i+r)%2===0?TUX():GOWNDRESS(PAL[(i*3+r)%8]))}}
    k.npc(-12,-1,.6,'film',true,31,CAS(0x2a2a2a));k.npc(12,-1,-.6,'film',false,29,CAS(0x2a2a2a));
    const sp=[];for(const x of[-7.5,0,7.5])sp.push(beam(k,x,11.5,zb+5,0xffe8b0,.08,2.4));
    GCONF(k,{x:0,z:-5,w:22,d:8,h:11,n:170,pal:[0xf4d83a,0xffe27a,0xffffff,0xd8b84a]});
    k.lamp(-9,10,-4,0xffd890,1.1,26);k.lamp(9,10,-4,0xbfe8ff,1.1,26);k.lamp(0,8,4,0xfff0d8,.7,22);
    k.ticks.push(T=>{medal.rotation.y=Math.sin(T*.7)*.5;holo.rotation.y=T*.6;holo.position.y=5+Math.sin(T*1.2)*.25;ring.rotation.x=PI/2+Math.sin(T*.6)*.3;sp.forEach((m,i)=>m.rotation.z=Math.sin(T*.6+i*2)*.12)});GFIN(k);
  });

  /* ============ 4-5: 세계를 도는 무료 진료 병원선 (웅장) ============ */
  W('dnt_hospital_ship',()=>{
    const SKY=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a7ac8');g.addColorStop(.65,'#a8d8f4');g.addColorStop(1,'#fff0d0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++){c.beginPath();c.arc((i*83)%w,h*.3+((i*47)%60),20+(i%3)*11,0,PI*2);c.fill()}};
    const k=OUT('dnt_hospital_ship',0xd8c49a,SKY,{pos:[9,11,28],look:[0,4.6,-9]},{x:0,y:0,z:1,yaw:0},{hemi:.75,sun:.55},0xa8d8f4);const{B,M}=k;
    k.o.wide=1;
    /* 바다 */
    B(120,.1,32,0x2a8ab8,0,.03,-30,{ns:true});const waves=[];for(let i=0;i<26;i++)waves.push(B(2.4,.12,.3,0x8ad8e8,-32+(i%9)*8,.16,-17-Math.floor(i/9)*6,{ns:true}));
    /* 거대한 흰 병원선 */
    const ship=grp(k.root,0,0,-18),s=Bx(ship);
    s(30,3.4,7,0xf8f8fa,0,2,0);s(30.4,.7,7.4,0xc82a2a,0,.6,0);const bow=s(5,3.4,5,0xf8f8fa,15.6,2,0);bow.rotation.y=PI/4;s(4,.7,5.2,0xc82a2a,15.6,.6,0).rotation.y=PI/4;
    s(22,2.4,6,0xf4f6fa,-1.5,4.9,0);s(16,2.2,5,0xe8ecf4,-2,7.2,0);s(7,1.8,4,0xf4f6fa,-4,9.2,0);
    for(let i=0;i<20;i++)glow(.7,.6,.08,0x6ab8e8,-13.5+i*1.45,2.4,3.55,ship);for(let i=0;i<14;i++)glow(.8,.8,.08,0x6ab8e8,-11.5+i*1.45,5,3.05,ship);for(let i=0;i<10;i++)glow(.9,.8,.08,0x6ab8e8,-8.8+i*1.45,7.3,2.55,ship);
    for(const x of[-9,3]){s(1.6,3.2,1.6,0xf8f8fa,x,11,0);s(1.7,.6,1.7,0x2a8ab8,x,11.9,0,{ns:true})}
    s(1,3,.14,0xe8403a,9.5,5,3.1,{ns:true});s(3,1,.14,0xe8403a,9.5,5,3.1,{ns:true});
    BAN(k,'WORLD SMILE · 세계 무료 치과 병원선 · 42개국',-1,8.6,-13.6,19,1.5,'#0e4a7a','#fff','#f4d83a');
    /* 만국기 줄 */
    const flags=[];for(let i=0;i<26;i++){const x=-14+i*1.14,y=12.4-Math.sin(i/25*PI)*1.4;flags.push(B(.6,.5,.05,PAL[i%8],x,y,-17.5,{ns:true}))}
    /* 부두 · 승선 다리 · 진료 천막 */
    B(34,.5,5,0x8a7a62,0,.25,-11.5);const ramp=B(2.6,.2,6,0xc8ccd4,6,1.5,-13,{ns:true});ramp.rotation.x=.36;
    for(const s2 of[-1,1]){const x=s2*10;B(6,.2,4.4,0xf8f8fa,x,3.3,-4);const r1=B(3.4,.2,4.6,s2<0?0x3a6ae8:0x3aa86a,x-1.6,3.9,-4,{ns:true});r1.rotation.z=.35;const r2=B(3.4,.2,4.6,s2<0?0x3a6ae8:0x3aa86a,x+1.6,3.9,-4,{ns:true});r2.rotation.z=-.35;for(const [dx,dz] of[[-2.8,-2],[2.8,-2],[-2.8,2],[2.8,2]])B(.14,3.2,.14,0x8a98a8,x+dx,1.6,-4+dz,{ns:true});
      unit(k,x,-4,0x5ac8c0);k.npc(x-1.6,-3.6,1.6,'idle',s2<0,34,J('치과의사',SCRUB(0x2a8a8a)));k.npc(x+1.8,-4.4,-1.6,'idle',s2>0,29,J('치과의사',SCRUB(0x3a6ab8)));addNpc(k.o,x,-3.7,0,{pose:'sit',age:9,male:s2<0,outfit:CAS(PAL[s2<0?3:5]),scale:.79,y:.17})}
    /* 큰 치아 상징 */
    B(2.4,1,2.4,0xf4f4f6,-17,.5,-8);const bt=tooth(k.root,-17,2.4,-8,2);
    /* 줄 선 사람들 · 환영하는 아이들 */
    for(let i=0;i<9;i++)k.npc(-6+i*.2+(i%2)*.5,-1+i*1.05,PI,'idle',i%2===0,8+(i*13)%55,CAS(PAL[(i+2)%8],[0x3a4a6a,0x8a5a3a][i%2]));
    for(let i=0;i<12;i++){const x=-13+i*2.4;if(x>-7.5&&x<3)continue;k.npc(x,4+(i%3)*1.5,PI,i%4===0?'film':'wave',i%2===1,7+(i*11)%50,CAS(PAL[(i+5)%8]))}
    for(let i=0;i<3;i++)k.npc(1.6+i*1.6,1.2,.1,'wave',i%2===0,42+i*4,J('치과의사',COAT([0x2a3a5a,0x3a4a3a,0x5a3a2a][i])));
    /* 날아가는 의료 헬기 */
    const heli=grp(k.root,0,14,-20),h=Bx(heli);h(2.4,1.1,1.2,0xf8f8fa,0,0,0);h(2,.3,.3,0xf8f8fa,-2,.1,0,{ns:true});h(.14,.8,.1,0xe8403a,-2.9,.4,0,{ns:true});h(.5,.14,.04,0xe8403a,0,0,.62,{ns:true});h(.14,.5,.04,0xe8403a,0,0,.62,{ns:true});const rotor=grp(heli,0,.75,0);Bx(rotor)(4.4,.06,.2,0x3a3a42,0,0,0);
    k.ticks.push(T=>{ship.position.y=Math.sin(T*.8)*.08;waves.forEach((w,i)=>w.position.x=-32+(i%9)*8+Math.sin(T*.7+i)*1.2);flags.forEach((f,i)=>f.rotation.y=Math.sin(T*3+i*.6)*.5);bt.rotation.y=T*.4;rotor.rotation.y=T*18;heli.position.set(Math.sin(T*.25)*17,13.5+Math.sin(T*.9)*.5,-21)});GFIN(k);
  });

  W('names',()=>{if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{dnt_phantom:'치과 임상 실습',dnt_kids:'어린이 구강 검진',dnt_nobel:'치아 재생 노벨상',dnt_hospital_ship:'세계 무료 진료 병원선'})});
})();
