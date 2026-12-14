/* ===== 💉 간호사 새 장면 4개 =====
 * nrs_call_bells(1) 콜벨 폭주 야간 근무     nrs_isolation(1-2) 방호복 격리병동
 * nrs_blackout_or(3-4) 태풍 정전 속 수술     nrs_quake_camp(5 웅장) 해외 지진 구호 야전병원
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const NURSE=(c)=>GKOUT(c||0xbfe0f4,c||0xbfe0f4,{shoe:0xf4f4f6});
  const DOC=()=>GKOUT(0xdfe8f0,0x2a3a5a,{jacket:0xf8f8fa,tie:0x3a6ae8});
  const SURG=(c)=>GKOUT(c||0x2a7a6a,c||0x2a7a6a,{cap:c||0x2a7a6a});
  const SEAL=()=>GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,cap:0xf4f4f6,shoe:0x3aa86a});
  const AID=()=>GKOUT(0x2a5aa8,0x8a7a5a,{jacket:0xf4a81a,cap:0xf4f4f6});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  /* 함께 일하는 동료: 옷에 직업 이름을 달면 직업 전용 복장을 입힌다(손님·환자·관객은 달지 않는다) */
  const J=(job,of)=>(of._job=job,of);
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];
    /* 공용 키트의 npc 는 높이(y)를 받지 않아 여기서 다시 만든다 */
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((k.o.snapSit=1),addNpc)(k.o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y:y});return k};
  const OUT=(key,gc,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,110,90,gc,0);
    if(sky)canvasPlane(320,170,640,340,sky,root,0,40,-62).material.fog=false;
    const o=regScene(key,{root,cx,spots:{stand:spot,sit:spot},cam,env:env||{hemi:1,sun:.9},bg:bgc||0xcfe4f8});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((o.snapSit=1),addNpc)(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y:y});
    k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};
    return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em,op)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em,op);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=bg||'#1a5a8a';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.44)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z);
  const beam=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  /* 방 위로 비치는 계절 하늘색 대신 어두운 색 */
  const DARK=(k,c)=>{k.ticks.push(()=>{scene.background.setHex(c);scene.fog.color.setHex(c)})};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('nurse scene '+name,e)}};
  /* 누운 환자가 있는 병상: 머리는 -x 쪽 */
  const bed=(k,x,z,c,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);if(ry)g.rotation.y=ry;b(2.6,.2,1.2,0xc8ccd4,0,.6,0);b(2.5,.22,1.1,0xf4f6fa,0,.8,0);b(1.6,.3,1,c||0x6ab8d8,.4,.98,0);b(.5,.18,.7,0xfbfbfd,-.95,.98,0,{ns:true});
    const h=new THREE.Mesh(sphOf(.27),new THREE.MeshLambertMaterial({color:0xf0c8a8}));h.position.set(-.85,1.2,0);g.add(h);b(.3,.14,.5,0x3a2a22,-1.02,1.34,0,{ns:true});
    for(const [dx,dz] of[[-1.15,-.5],[1.15,-.5],[-1.15,.5],[1.15,.5]])b(.12,.55,.12,0x8a98a8,dx,.28,dz,{ns:true});b(.14,.8,1.25,0x8a98a8,-1.36,1,0,{ns:true});return g};
  /* 수액 걸이 */
  const iv=(k,x,z)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(.06,2.3,.06,0xcfd4dc,0,1.15,0,{ns:true});b(.5,.05,.05,0xcfd4dc,0,2.3,0,{ns:true});b(.26,.42,.1,0xd8f4ff,.18,2.02,0);b(.5,.06,.5,0x8a98a8,0,.05,0,{ns:true});return g};

  /* ============ 1: 콜벨이 한꺼번에 — 신규의 야간 근무 ============ */
  W('nrs_call_bells',()=>{
    const k=IN('nrs_call_bells',20,12,5,0x9aa8b8,0x5a6a86,0x3a4a6a,'tile',{pos:[5.5,5.4,12],look:[0,1.6,-2]},{hemi:.7,sun:.2},0x10162a,{x:0,y:0,z:1,yaw:.5});const{B,M,zb}=k;DARK(k,0x10162a);
    k.sign('내과 병동 · 새벽 3시 12분 · 담당 환자 18명',0,4.55,zb+.2,8.4,.65,'#fff','#2a3a5a');
    /* 병실 문 여섯 개와 빨갛게 깜박이는 호출등 */
    const lamps=[];for(let i=0;i<6;i++){const x=-7.5+i*3;B(1.8,3,.2,0xe8dcc8,x,1.5,zb+.25);B(1.5,2.7,.08,0xb89a78,x,1.4,zb+.38,{ns:true});B(.12,.12,.1,0x3a3a42,x+.5,1.4,zb+.46,{ns:true});
      canvasPlane(.8,.4,80,40,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#1a2a4a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(301+i+'호',w/2,h/2+2)},k.root,x,2.5,zb+.44);
      lamps.push(glow(.34,.34,.2,0xff3a2a,x,3.35,zb+.45,k.root))}
    /* 간호사 스테이션: 전화·모니터·차트 산더미·식은 컵라면 */
    B(6,1.05,1.2,0x8ab0c8,-3.6,.52,1.6);B(6.3,.1,1.45,0xe8ecf4,-3.6,1.1,1.6);k.mon(-5,1.55,1.5,0x5aff8a);k.mon(-3.6,1.55,1.5,0xff8a5a);
    for(let i=0;i<9;i++)B(.55,.07,.42,PAL[(i*3)%8],-2.2+(i%2)*.06,1.2+i*.075,1.6,{ns:true});CYL(k,.17,.13,.28,0xe8403a,-1.2,1.3,1.8);
    const phone=B(.4,.14,.24,0x14141a,-6,1.22,1.8);
    /* 뛰어가는 신규, 전화받는 선배, 당직 의사 */
    k.npc(2.4,-1.4,-2.2,'wave',false,24,J('간호사',NURSE()));k.npc(-4.6,.5,0,'idle',false,38,J('간호사',NURSE(0x8ac0e8)));k.npc(4.6,.2,-1,'idle',true,33,DOC());k.npc(-7.8,-2.6,1.2,'idle',true,72,CAS(0xbfd8c8,0x9ab8a8));iv(k,-7,-2.6);
    B(1,.9,.6,0xf4f4f6,3.6,.5,-.8);for(let i=0;i<3;i++)B(1,.04,.6,0x8a98a8,3.6,.3+i*.3,-.8,{ns:true});for(let i=0;i<6;i++)CYL(k,.07,.07,.24,PAL[i%8],3.2+i*.16,1.1,-.8);
    k.lamp(-3.6,3,2,0xffe8c0,.8,10);k.lamp(3,4,-2,0x9ac0ff,.6,14);
    k.ticks.push(T=>{lamps.forEach((l,i)=>l.visible=(T*2.6+i*.37)%1<.62);phone.position.x=-6+((T*1.5)%2<1?Math.sin(T*40)*.03:0)});GFIN(k);
  });

  /* ============ 1-2: 방호복 입고 격리병동 — 감염내과 의사와 ============ */
  W('nrs_isolation',()=>{
    const k=IN('nrs_isolation',18,12,5,0xc8d0d0,0xe4ecec,0xe8b81a,'tile',{pos:[5.5,5.2,11.5],look:[0,1.5,-1.6]},{hemi:1,sun:.35},0xe4ecec,{x:.2,y:0,z:1.4,yaw:2.8});const{B,M,zb}=k;DARK(k,0x18222a);
    k.sign('⚠ 음압 격리병동 · 방호복 착용 4시간째',0,4.55,zb+.2,8,.65,'#14141a','#f4d83a');
    for(let i=0;i<3;i++){const x=-5.4+i*5.4;bed(k,x,-2.6,PAL[[1,4,5][i]]);iv(k,x+1.2,-3.6);k.mon(x-1.3,2,-3.8,0x5aff8a);
      /* 병상 사이 투명 비닐막 */
      if(i<2){M(new THREE.BoxGeometry(.06,3,3.4),0xaee4ff,x+2.7,1.6,-2.8,0x0a2a3a,.22);B(.1,.1,3.5,0x8a98a8,x+2.7,3.15,-2.8,{ns:true})}}
    /* 바닥의 노란 경계선과 음압기 */
    B(17,.03,.22,0xf4b81a,0,.03,2.6,{ns:true});for(const x of[-7.6,7.6]){B(1.1,2,1,0xc8ccd4,x,1,-.4);for(let j=0;j<5;j++)B(.9,.08,.05,0x4a5260,x,.6+j*.24,.12,{ns:true})}
    B(1.8,.9,.8,0xe8ecf4,-4.6,.45,2);for(let i=0;i<10;i++)B(.2,.24,.2,PAL[(i*3)%8],-5.3+(i%5)*.35,1.05,1.8+Math.floor(i/5)*.35,{ns:true});
    k.npc(-5.4,-1.1,PI,'idle',false,27,SEAL());k.npc(.4,-1.1,PI,'idle',true,45,SEAL());k.npc(5.2,-1.2,PI,'idle',false,31,SEAL());k.npc(-3.2,2.4,2.4,'carry',false,29,SEAL());
    k.npc(6.6,3.8,-2.4,'sit',false,26,SEAL(),.16);B(.8,.5,.8,0x8a98a8,6.6,.25,3.8);
    k.lamp(0,4.2,0,0xf0f8ff,.6,14);
    const lines=[];for(let i=0;i<8;i++)lines.push(B(.1,.3,.1,0xdff4ff,-7+i*2,3.8,zb+.6,{ns:true}));
    k.ticks.push(T=>lines.forEach((l,i)=>l.position.y=3.8-((T*.5+i*.13)%1)*.8));GFIN(k);
  });

  /* ============ 3-4: 태풍 정전 — 손전등 아래 응급 수술 ============ */
  W('nrs_blackout_or',()=>{
    const k=IN('nrs_blackout_or',18,13,6,0x3a4a52,0x243038,0x2a5a5a,'tile',{pos:[5,5.6,11.5],look:[0,1.5,-1]},{hemi:.45,sun:.08},0x05080c,{x:-2.2,y:0,z:1,yaw:2.4});const{B,M,zb}=k;DARK(k,0x05080c);
    k.sign('태풍 정전 · 비상 발전기 재가동까지 40분',0,5.4,zb+.2,8,.65,'#fff','#8a2a1a');
    /* 비바람 치는 창 */
    const rain=[];for(const x of[-5.4,5.4]){B(4,2.4,.15,0x0a1424,x,2.8,zb+.3);for(const s of[-1,0,1])B(.1,2.4,.1,0x8a98a8,x+s*2,2.8,zb+.42,{ns:true});B(4,.1,.1,0x8a98a8,x,2.8,zb+.42,{ns:true});
      for(let i=0;i<16;i++)rain.push([glow(.03,.34,.03,0x8ab8e8,x-1.8+(i%8)*.5,3,zb+.45,k.root),i])}
    bed(k,0,-1.2,0x2a7a6a);iv(k,-2,-2.2);iv(k,2,-2.2);k.mon(2.6,1.7,-1.6,0xff5a3a,-.5);
    /* 수술 기구대 */
    B(1.6,.08,.8,0xd8dce4,2.6,1,.4);B(.08,1,.08,0x8a98a8,2.6,.5,.4,{ns:true});for(let i=0;i<7;i++)B(.06,.05,.4,0xeef2f8,2+i*.2,1.08,.4,{ns:true});
    /* 의료진: 집도의, 마취의, 간호사 셋 */
    k.npc(-.3,-2.4,0,'idle',true,48,SURG());k.npc(1.3,-2.4,-.3,'idle',false,36,SURG(0x3a6ab8));k.npc(-2,-1.2,1.57,'idle',true,41,SURG(0x6a5a9a));
    k.npc(-.8,.1,PI,'wave',false,33,SURG(0x4a9ad8));k.npc(3.6,.2,-1.8,'carry',false,29,SURG(0x4a9ad8));
    /* 손전등 빛줄기 */
    const torches=[];for(const [x,z,c] of[[-1.2,-.4,0xfff4c8],[1.2,-.6,0xe8f4ff],[0,-2.2,0xfff4c8]]){const m=beam(k,x,3.6,z,c,.14,1.1);torches.push([m,x,z])}
    const red=glow(.5,.3,.3,0xff2a1a,-8,4.6,zb+.5,k.root);const rl=k.lamp(-7,4,zb+2,0xff3a2a,.7,14);const hand=k.lamp(0,3.2,-.8,0xfff0d0,1.3,8);k.lamp(5,4,3,0x6a9ae8,.4,14);
    B(1.4,1,1,0x8a7a2a,-7,.5,2.8);B(.5,.3,.5,0x3a3a42,-7,1.15,2.8,{ns:true});
    k.ticks.push(T=>{rain.forEach(([d,i])=>d.position.y=3.9-((T*2+i*.171)%1)*2.1);torches.forEach(([m,x,z],i)=>{m.position.x=x+Math.sin(T*1.7+i*2)*.12});
      const on=Math.sin(T*3)>0;red.visible=on;rl.intensity=on?.8:.15;hand.intensity=1.2+Math.sin(T*11)*.12});GFIN(k);
  });

  /* ============ 5: 해외 지진 구호 — 야전병원 (웅장) ============ */
  W('nrs_quake_camp',()=>{
    const SKY=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a5a8a');g.addColorStop(.6,'#c87a5a');g.addColorStop(1,'#f4c07a');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle='rgba(90,70,80,.55)';for(let i=0;i<7;i++){c.beginPath();c.moveTo(i*110-60,h);c.lineTo(i*110+30,h*.55+((i*37)%50));c.lineTo(i*110+130,h);c.fill()}};
    const k=OUT('nrs_quake_camp',0x9a7a52,SKY,{pos:[8,11,27],look:[0,3.4,-7]},{x:0,y:0,z:1.6,yaw:0},{hemi:.7,sun:.5},0xc87a5a);const{B,M}=k;
    k.o.wide=1;
    /* 무너진 도시 */
    for(let i=0;i<16;i++){const x=-42+i*5.6+((i*7)%3),h=3+((i*5)%7),z=-30-((i%3)*4),c=[0x8a7a6a,0x9a8a7a,0x6a5a52][i%3];const t=B(3.6,h,3,c,x,h/2-.3,z);t.rotation.z=((i%5)-2)*.07;
      for(let j=0;j<Math.floor(h/1.3);j++)for(const s of[-1,1])B(.7,.6,.06,0x2a2228,x+s*.8,.9+j*1.2,z+1.55,{ns:true});B(1.6,.8,2,c,x+1.4,h+.1,z,{ns:true}).rotation.z=.5}
    for(let i=0;i<40;i++){const x=-34+(i*17)%68,z=-20-((i*7)%6),s=.5+(i%4)*.3;B(s*1.6,s*.7,s,[0x8a7a6a,0x6a5a52,0xa89a88][i%3],x,s*.3,z,{ns:true}).rotation.set(0,(i*1.3)%3,((i%3)-1)*.3)}
    /* 대형 구호 천막 세 동 */
    const tent=(x,z,w,c)=>{B(w,2.6,5,0xf4f2ea,x,1.3,z);for(const s of[-1,1]){const r=B(w*.56,.22,5.4,c,x+s*w*.25,3.3,z);r.rotation.z=-s*.46}B(w*.42,2.1,.1,0x3a3430,x,1.05,z+2.52,{ns:true});
      B(1.2,.34,.06,0xe8201a,x+w*.32,1.6,z+2.54,{ns:true});B(.34,1.2,.06,0xe8201a,x+w*.32,1.6,z+2.54,{ns:true})};
    tent(-13,-11,9,0xe8e4d8);tent(0,-13,12,0xf4f2ea);tent(13,-11,9,0xe8e4d8);
    BAN(k,'대한민국 긴급구호대 · 국경 없는 야전병원',0,6.8,-12,18,1.5,'#14306a','#fff','#f4d83a');for(const s of[-1,1])B(.2,6.6,.2,0x8a8a92,s*9.2,3.3,-12.1,{ns:true});
    /* 환자 침상 줄과 의료진 */
    const beds=[[-10,-4.5],[-5.5,-5.5],[5.5,-5.5],[10,-4.5],[-12.5,0],[12.5,0]];beds.forEach(([x,z],i)=>{bed(k,x,z,PAL[[6,1,4,5,3,1][i]]);iv(k,x-1.7,z-.4);k.npc(x+.2,z+1.3,PI,'idle',i%3===0,27+i*4,i%2?DOC():J('간호사',NURSE(0x8ac8e8)))});
    /* 들것을 옮기는 구조대 */
    const str=grp(k.root,4,0,3.4),sb=Bx(str);sb(2.4,.12,.9,0xe88a3a,0,1,0);sb(1.4,.26,.7,0x8a98a8,.2,1.18,0);const hd=new THREE.Mesh(sphOf(.22),new THREE.MeshLambertMaterial({color:0xc89878}));hd.position.set(-.75,1.3,0);str.add(hd);
    k.npc(2.4,3.4,1.57,'carry',true,36,AID());k.npc(5.6,3.4,-1.57,'carry',false,31,AID());
    /* 현지 주민과 다른 나라 의사들 */
    k.npc(-1.8,.4,.5,'idle',false,42,J('간호사',NURSE(0x3a8ac8)));k.npc(-.4,-.6,.2,'idle',true,55,DOC());k.npc(1.9,.3,-.6,'idle',true,39,AID());
    for(let i=0;i<10;i++)k.npc(-9+i*.95+(i%2)*.2,5.4+(i%3)*.5,PI,'idle',i%2===0,7+(i*13)%60,CAS([0x8a5a3a,0x5a6a4a,0x9a4a3a,0x4a5a7a][i%4],0x3a3230));
    for(let i=0;i<7;i++)k.npc(7+i*1.25,5+(i%2)*1.2,-2.7,i%3===0?'wave':'idle',i%2===1,9+(i*11)%45,CAS([0x6a7a8a,0xa86a3a,0x7a4a6a][i%3],0x4a3a32));
    /* 구호품 상자·급수 탱크·발전기 */
    for(let i=0;i<20;i++){const x=-18+(i%4)*1.2,y=.5+Math.floor(i/8)*1,z=2.5+(Math.floor(i/4)%2)*1.2;B(1.1,.95,1.05,i%3?0xc8a060:0x3a6ab8,x,y,z);B(.4,.12,.02,0xf4f4f6,x,y,z+.54,{ns:true})}
    CYL(k,1.3,1.3,2.6,0x3a7ac8,18,2.3,-2);for(const [dx,dz] of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])B(.18,1,.18,0x6a6a72,18+dx,.5,-2+dz,{ns:true});
    /* 구호 헬기와 내려오는 보급품 */
    const heli=grp(k.root,-9,11,-16),h=Bx(heli);h(3,1.4,1.5,0xf4f4f6,0,0,0);h(2.6,.34,.34,0xf4f4f6,-2.6,.15,0,{ns:true});h(.18,1,.12,0xe8403a,-3.8,.55,0,{ns:true});h(.7,.2,.04,0xe8201a,0,0,.78,{ns:true});h(.2,.7,.04,0xe8201a,0,0,.78,{ns:true});const rotor=grp(heli,0,.95,0);Bx(rotor)(5.6,.07,.24,0x2a2a32,0,0,0);
    const rope=grp(heli,.3,0,0),rb=Bx(rope);rb(.04,3.4,.04,0x3a3a42,0,-2.4,0,{ns:true});rb(1.1,.9,1.1,0xc8a060,0,-4.4,0);
    /* 조명탑 */
    for(const x of[-17,17]){B(.3,8,.3,0x6a6a72,x,4,-7,{ns:true});glow(1.6,.8,.3,0xfff4c8,x,8.2,-6.8,k.root);k.lamp(x*.8,7,-4,0xffe8b8,.8,22)}
    k.ticks.push(T=>{rotor.rotation.y=T*20;heli.position.set(-9+Math.sin(T*.4)*2,11+Math.sin(T*1.1)*.3,-16);rope.rotation.z=Math.sin(T*1.3)*.08;const s=Math.sin(T*3)*.03;str.position.y=s});GFIN(k);
  });

  W('names',()=>{if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{nrs_call_bells:'콜벨 폭주 야간 근무',nrs_isolation:'음압 격리병동',nrs_blackout_or:'정전 속 응급 수술',nrs_quake_camp:'해외 지진 야전병원'})});
})();
