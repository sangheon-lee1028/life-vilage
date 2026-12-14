/* ===== 💊 약사 새 장면 5개 =====
 * phm_first_dispense(1) 첫 조제 실습      phm_counsel(2-3) 복약 지도 창구       phm_cleanroom(2-3) 병원 무균 조제실
 * phm_research(4-5 웅장) 신약 연구소       phm_factory(4-5 웅장) 제약 자동화 공장
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const PILL=[0xf4f4f6,0xe8403a,0xf4d83a,0x6ac8e8,0xe8a0b8,0x8ad87a];
  const GOWN=(c)=>GKOUT(0xf8f8fa,c||0x3a4a6a,{jacket:0xf8f8fa,tie:0x3aa86a});
  const SEAL=(c)=>GKOUT(c,c,{jacket:c,cap:c,shoe:0xf4f4f6});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  /* 함께 일하는 동료: 옷에 직업 이름을 달면 직업 전용 복장을 입힌다(손님·환자·관객은 달지 않는다) */
  const J=(job,of)=>(of._job=job,of);
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];
    k.npc=(x,z,yaw,pose,male,age,outfit)=>addNpc(k.o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job});return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em,op)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em,op);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=bg||'#1a5a8a';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.44)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z);
  const beam=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  /* 웅장한 장면: 당기지 않고 넓은 구도 그대로, 방 위로는 어두운 색 */
  const GRAND=(k,c)=>{k.o.wide=1;k.ticks.push(()=>{scene.background.setHex(c);scene.fog.color.setHex(c)})};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('pharm scene '+name,e)}};
  /* 약 상자·약병이 빼곡한 진열장 */
  const STOCK=(k,x,z,w,rows,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);if(ry)g.rotation.y=ry;b(w,rows*.7+.3,.3,0xe8e4dc,0,(rows*.7+.3)/2,-.2,{ns:true});
    for(let r=0;r<rows;r++){b(w,.06,.55,0xc8c4bc,0,.25+r*.7,0,{ns:true});for(let i=0;i<Math.floor(w/.42);i++){const c=PILL[(i*5+r*3)%PILL.length],px=-w/2+.28+i*.42;
      if((i+r)%3===0){b(.2,.32,.2,0xb8742a,px,.45+r*.7,0,{ns:true});b(.14,.08,.14,0xf4f4f6,px,.65+r*.7,0,{ns:true})}else{b(.32,.42,.3,c,px,.5+r*.7,0,{ns:true});b(.22,.1,.02,0xffffff,px,.5+r*.7,.17,{ns:true})}}}};
  /* 알약 한 알(캡슐): 두 색 */
  const capsule=(p,c1,c2,x,y,z,s)=>{const g=grp(p,x,y,z),b=Bx(g);b(.2,.2,.2,c1,-.1,0,0,{ns:true});b(.2,.2,.2,c2,.1,0,0,{ns:true});g.scale.setScalar(s||1);return g};

  /* ============ 1: 첫 조제 실습 — 알약 세는 판 앞에서 ============ */
  W('phm_first_dispense',()=>{
    const k=IN('phm_first_dispense',15,11,5,0xd8d0c0,0xeef4ee,0x5a9a7a,'tile',{pos:[5,4.8,10.5],look:[0,1.4,-1.8]},{hemi:1,sun:.45},0xeef4ee,{x:-1,y:0,z:.9,yaw:2.6});const{B,M,zb}=k;
    STOCK(k,-3.6,zb+.55,6,5);STOCK(k,3.6,zb+.55,6,5);
    k.sign('조 제 실',0,4.45,zb+.2,3,.7,'#fff','#2a7a5a');
    /* 조제대: 알약 세는 판 · 약 포장기 · 저울 */
    B(6.4,.14,1.5,0xf4f4f6,0,.96,-.4);B(6.2,.86,1.3,0x8ab8a0,0,.45,-.4);
    for(let i=0;i<2;i++){const x=-2.2+i*1.7;B(1.1,.06,.8,0x3a6ae8,x,1.07,-.3,{ns:true});for(let j=0;j<18;j++)B(.09,.07,.09,PILL[(j+i*2)%PILL.length],x-.42+(j%6)*.17,1.13,-.52+Math.floor(j/6)*.19,{ns:true})}
    B(1.3,.8,.8,0xc8ccd4,1.9,1.43,-.5);k.mon(1.9,1.6,-.08,0x6ad0ff);
    const strip=[];for(let i=0;i<7;i++){const p=B(.24,.04,.34,0xf8f8fa,1.9,1.1,.3,{ns:true});strip.push(p)}
    B(.6,.12,.5,0xb8bcc4,.6,1.09,-.3,{ns:true});CYL(k,.22,.22,.05,0xd8d8e0,.6,1.18,-.3);
    k.npc(-2.2,-1.5,0,'idle',true,24,J('약사',GOWN()));k.npc(.4,-1.5,0,'idle',false,46,J('약사',GOWN(0x2a3a5a)));k.npc(3.9,1.2,-1.9,'carry',false,26,J('약사',GOWN()));
    B(1,1,.8,0xc8a878,-6,.5,2);B(.9,.8,.7,0xc8a878,-6,1.4,2);k.plant(6.6,3.6,1.1);k.lamp(0,4.3,.6,0xfff4e0,.8,12);
    k.ticks.push(T=>strip.forEach((p,i)=>{const u=(T*.35+i/7)%1;p.position.set(2.55+u*.9,1.1,-.2)}));GFIN(k);
  });

  /* ============ 2-3: 복약 지도 — 창구에서 어르신께 설명 ============ */
  W('phm_counsel',()=>{
    const k=IN('phm_counsel',15,11,5,0xe4d8c4,0xfaf4e8,0xc8784a,'wood',{pos:[3.5,5,11.5],look:[0,1.6,-1]},{hemi:1,sun:.5},0xfaf4e8,{x:-.6,y:0,z:-1.6,yaw:.2});const{B,M,zb}=k;
    STOCK(k,-3.8,zb+.55,6,4);STOCK(k,3.8,zb+.55,6,4);
    k.sign('복약 지도 · 궁금한 건 다 물어보세요',0,4.3,zb+.2,7,.7,'#fff','#c8603a');
    /* 상담 창구 */
    B(6,1.1,1.1,0xb87a4a,0,.55,.2);B(6.3,.1,1.35,0xf4ead8,0,1.15,.2);
    /* 약 봉투와 물컵, 복약 그림표 */
    for(let i=0;i<3;i++){const x=-1.4+i*.6;B(.42,.04,.56,0xf8f8fa,x,1.23,.25,{ns:true});B(.3,.02,.12,[0xe8403a,0x3a6ae8,0x3aa86a][i],x,1.27,.1,{ns:true})}
    CYL(k,.13,.11,.3,0xbfe4f4,.9,1.35,.35,0x0a1a2a,.6);
    canvasPlane(2.4,1.6,360,240,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#c8603a';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.textAlign='center';c.textBaseline='middle';
      [['🌅','아침 식후'],['☀️','점심 식후'],['🌙','저녁 식후']].forEach(([e,t],i)=>{const x=w*(i+.5)/3;c.font='54px sans-serif';c.fillText(e,x,h*.34);c.fillStyle='#2a2a2a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText(t,x,h*.66);['#e8403a','#3a6ae8','#3aa86a'].slice(0,3-i%2).forEach((col,j)=>{c.fillStyle=col;c.beginPath();c.arc(x-24+j*24,h*.83,9,0,PI*2);c.fill()});c.fillStyle='#000'})},k.root,3.9,2.4,zb+1.1);
    k.npc(-.4,1.8,PI,'sit',false,76,CAS(0x8a6ac8,0x4a3a4a));B(.8,.5,.8,0x8a5a3a,-.4,.25,1.9);
    k.npc(-3,2.6,2.6,'idle',true,38,CAS(0x4a8ac8));k.npc(4.2,-1.4,.4,'idle',true,27,J('약사',GOWN()));
    /* 대기 의자 · 혈압계 · 화분 */
    for(let i=0;i<3;i++){B(.8,.14,.7,0x5a9a7a,-6.3,.55,.4+i*1.1);B(.14,.8,.7,0x5a9a7a,-6.7,.95,.4+i*1.1,{ns:true})}
    k.npc(-6.2,1.5,PI/2,'sit',true,63,CAS(0x6a8a5a));B(.7,1,.6,0xe8ecf4,5.8,.5,2.6);k.mon(5.8,1.3,2.6,0x0a2a18,-.6);
    k.plant(6.7,zb+1,1.3);k.plant(-6.7,zb+1,1.3);k.lamp(0,4.3,.6,0xfff0d0,.8,12);
    const bub=canvasPlane(2.4,.7,240,70,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#2a7a5a';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#2a7a5a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('하루 세 번 💊',w/2,h/2+2)},k.root,-2.2,2.85,-1.5);
    k.ticks.push(T=>{if(bub&&bub.position)bub.position.y=2.75+.06*Math.sin(T*2)});GFIN(k);
  });

  /* ============ 2-3: 병원 약제부 무균 조제실 ============ */
  W('phm_cleanroom',()=>{
    const k=IN('phm_cleanroom',16,12,5,0xc8d4dc,0xdcecf4,0x6a9ab8,'tile',{pos:[5.5,5,11],look:[0,1.5,-2]},{hemi:1,sun:.3},0xdcecf4,{x:2,y:0,z:.6,yaw:-2.7});const{B,M,zb}=k;
    k.sign('무균 조제실 — 손 소독 후 입실',0,4.6,zb+.2,6.4,.65,'#fff','#2a6a9a');
    /* 무균 작업대(클린벤치) 두 대: 유리창 · 환기 덕트 · 푸른 살균등 */
    const uv=[];for(const x of[-3.6,2]){B(4,1,1.6,0xe8ecf4,x,.5,zb+1.3);B(4,.08,1.7,0xc8ccd4,x,1.04,zb+1.3);B(4,2,.15,0xf4f6fa,x,2.1,zb+.6);B(4.1,.5,1.7,0xd8dce4,x,3.3,zb+1.3);B(.7,.6,.7,0xb8bcc4,x,3.8,zb+.9,{ns:true});
      for(const s of[-1,1])B(.1,2,1.6,0xd8dce4,x+s*2,2.1,zb+1.3,{ns:true});M(new THREE.BoxGeometry(3.9,1.1,.05),0xaee4ff,x,2.45,zb+2.12,0x0a2a3a,.25);uv.push(glow(3.6,.08,.2,0x8ad8ff,x,3.02,zb+1.6,k.root));
      for(let i=0;i<6;i++){CYL(k,.09,.09,.28,0xf4f4f6,x-1.5+i*.55,1.22,zb+.95);B(.11,.08,.11,PILL[(i+1)%6],x-1.5+i*.55,1.4,zb+.95,{ns:true})}}
    /* 수액 걸이와 주사제 수레 */
    const drops=[];for(const x of[5.4,6.6]){B(.06,2.6,.06,0xcfd4dc,x,1.3,-1,{ns:true});B(.9,.05,.05,0xcfd4dc,x,2.6,-1,{ns:true});for(const s of[-.35,.35]){B(.36,.52,.14,0xd8f4ff,x+s,2.25,-1);drops.push([glow(.05,.09,.05,0x6ac8ff,x+s,1.9,-1,k.root),x+s])}}
    B(1.8,.1,.9,0xc8ccd4,-5.8,.9,.8);B(1.8,.1,.9,0xc8ccd4,-5.8,.4,.8);for(let i=0;i<8;i++)B(.16,.26,.16,PILL[i%6],-6.4+(i%4)*.4,1.08,.6+Math.floor(i/4)*.4,{ns:true});
    k.npc(-3.6,zb+2.9,PI,'idle',false,31,SEAL(0x5ab4d8));k.npc(2,zb+2.9,PI,'idle',true,29,SEAL(0x5ab4d8));k.npc(-5.8,2,PI,'carry',false,35,SEAL(0x7ac8a8));
    /* 입실 에어샤워 문 */
    B(.2,3.4,.3,0x8a98a8,6.4,1.7,3.6);B(.2,3.4,.3,0x8a98a8,7.8,1.7,3.6);B(1.6,.3,.3,0x8a98a8,7.1,3.5,3.6);
    k.lamp(0,4.3,0,0xf0f8ff,.7,12);
    k.ticks.push(T=>{uv.forEach((u,i)=>u.scale.y=1+.4*Math.sin(T*3+i));drops.forEach(([d,x],i)=>d.position.y=2-((T*.8+i*.23)%1)*.7)});GFIN(k);
  });

  /* ============ 4-5: 신약 연구소 (웅장) ============ */
  W('phm_research',()=>{
    const k=IN('phm_research',36,26,13,0x2a3442,0x141c2c,0x2a4a6a,'tile',{pos:[0,9,23],look:[0,4,-4]},{hemi:.6,sun:.12},0x070c18,{x:0,y:0,z:4.2,yaw:PI});const{B,M,zb}=k;GRAND(k,0x070c18);
    BAN(k,'새봄 제약 중앙연구소 · 신약 후보 SB-401',0,11.3,zb+.4,20,1.4,'#0a2a44','#fff','#6ae8ff');
    /* 거대한 분자 홀로그램 */
    B(8,.5,8,0x1a2a3a,0,.25,-4);CYL(k,3.4,3.8,.4,0x2a6a8a,0,.7,-4);CYL(k,2.8,2.8,.1,0x6ae8ff,0,.96,-4,0x2a8aaa);
    const mol=grp(k.root,0,5.6,-4),pts=[[0,0,0],[2,1,0],[-2,1,.5],[0,-2,1],[1,2.2,-1],[-1.4,-1,-1.8],[2.8,-.8,1],[-3,2.4,-.4],[3.2,2.6,-1],[0,.6,2.2]],bonds=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,6],[2,7],[1,8],[0,9]];
    pts.forEach((p,i)=>glow(i?.7:1.1,i?.7:1.1,i?.7:1.1,[0x6ae8ff,0xff6a8a,0x8aff8a,0xffe06a][i%4],p[0],p[1],p[2],mol));
    bonds.forEach(([a,b])=>{const A=new THREE.Vector3(...pts[a]),Bv=new THREE.Vector3(...pts[b]),d=Bv.clone().sub(A),m=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,d.length()),new THREE.MeshBasicMaterial({color:0xbfd8ff}));m.position.copy(A).addScaledVector(d,.5);m.lookAt(Bv.clone().add(mol.position));mol.add(m)});
    const ring=M(new THREE.TorusGeometry(4.2,.07,8,60),0x6ae8ff,0,5.6,-4,0x2a8aaa);beam(k,0,9,-4,0x6ae8ff,.1,3.6);
    /* 양옆의 배양 탱크와 거품 */
    const bub=[];for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*(9+i*3.2),z=-9+i*1.6,col=[0x4ae8a8,0x6ab8ff,0xc87aff][i];CYL(k,1.2,1.2,.5,0x8a98a8,x,.25,z);CYL(k,1,1,4.4,col,x,2.7,z,0x123a3a,.45);CYL(k,1.2,1.2,.4,0x8a98a8,x,5.1,z);B(.2,3,.2,0x8a98a8,x,6.8,z,{ns:true});
      for(let j=0;j<5;j++)bub.push([SPH(k,.13,0xffffff,x,1,z,0x668888,.7),x,z,j/5+i*.13])}
    /* 분석 화면 벽 */
    for(const x of[-9,9])canvasPlane(7,3.4,560,272,(c,w,h)=>{c.fillStyle='#04141f';c.fillRect(0,0,w,h);c.strokeStyle='#2a6a8a';c.lineWidth=2;for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,h*i/6);c.lineTo(w,h*i/6);c.stroke()}
      c.strokeStyle=x<0?'#5aff8a':'#ffd23a';c.lineWidth=5;c.beginPath();for(let px=0;px<=w;px+=8){const y=h*.75-Math.exp(-Math.pow((px-w*(x<0?.35:.6))/60,2))*h*.5-Math.sin(px*.07)*6;px?c.lineTo(px,y):c.moveTo(px,y)}c.stroke();c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText(x<0?'효능 분석 ▲ 92%':'임상 3상 · 안전성 통과',20,40)},k.root,x,7.6,zb+.4);
    /* 실험대 · 로봇 팔 · 연구원 */
    const arms=[];for(const s of[-1,1])for(let i=0;i<2;i++){const x=s*(6.5+i*5),z=1.5+i*1.2;B(3.4,.12,1.4,0xe8ecf4,x,.95,z);B(3.2,.86,1.2,0x3a5a7a,x,.45,z);for(let j=0;j<5;j++){CYL(k,.1,.14,.4,PILL[(j+i)%6],x-1.2+j*.6,1.2,z,0x1a1a1a,.8)}
      const a=grp(k.root,x-s*1.4,1,z-.4),ab=Bx(a);ab(.3,1.2,.3,0xf4b81a,0,.6,0);const f=grp(a,0,1.2,0),fb=Bx(f);fb(1.2,.22,.22,0xf4b81a,s*.6,0,0);fb(.16,.4,.16,0x3a3a42,s*1.15,-.2,0,{ns:true});arms.push([a,f,s])
      ;k.npc(x,z+1.3,PI,'idle',(i+s)%2===0,28+i*7+(s+1)*2,J('약사',GOWN(s<0?0x2a3a5a:0x3a4a3a)))}
    k.npc(-3.2,3.4,2.7,'idle',false,45,J('약사',GOWN()));k.npc(3.2,3.4,-2.7,'film',true,33,CAS(0x2a2a2a));
    k.lamp(0,6,-3,0x6ae8ff,1.3,22);k.lamp(-10,8,2,0xdfe8ff,.9,24);k.lamp(10,8,2,0xdfe8ff,.9,24);
    k.ticks.push(T=>{mol.rotation.y=T*.5;ring.rotation.x=PI/2+Math.sin(T*.6)*.35;ring.rotation.y=T*.3;bub.forEach(([m,x,z,o])=>{const u=(T*.3+o)%1;m.position.set(x+Math.sin(T*2+o*9)*.3,.7+u*4,z+Math.cos(T*2+o*7)*.3)});
      arms.forEach(([a,f,s],i)=>{a.rotation.y=Math.sin(T*.9+i)*.6;f.rotation.z=s*Math.sin(T*1.4+i)*.3})});GFIN(k);
  });

  /* ============ 4-5: 제약 자동화 공장 (웅장) ============ */
  W('phm_factory',()=>{
    const k=IN('phm_factory',38,26,13,0x8a929c,0x3a4656,0xf4b81a,'tile',{pos:[11,10,22],look:[-1,3,-3]},{hemi:.75,sun:.3},0x10182a,{x:3,y:0,z:5.2,yaw:-2.8});const{B,M,zb}=k;GRAND(k,0x10182a);
    BAN(k,'새봄 제약 스마트 공장 · 필수의약품 하루 100만 정',0,11.2,zb+.4,24,1.5,'#14406a','#fff','#f4d83a');
    /* 거대한 원료 탱크 */
    for(let i=0;i<5;i++){const x=-14+i*7;CYL(k,2,2,5,0xc8ced8,x,4.4,zb+3);CYL(k,.4,2,1.2,0xc8ced8,x,1.3,zb+3);CYL(k,2.05,2.05,.3,[0xe8403a,0x3a6ae8,0x3aa86a,0xf4d83a,0x8a3ac8][i],x,5.6,zb+3);SPH(k,1.95,0xd8dee8,x,6.7,zb+3).scale.y=.45;
      for(const s of[-1,1])B(.24,1.6,.24,0x6a7280,x+s*1.3,.8,zb+3,{ns:true});B(.4,3,.4,0x9aa2ae,x,9.4,zb+3,{ns:true})}
    B(31,.5,.5,0x9aa2ae,0,9,zb+3,{ns:true});
    /* 컨베이어 3줄: 알약 → 병 → 상자 */
    const moving=[];const belt=(z,n,make,sp,y)=>{B(28,.3,1.6,0x2a2e36,0,y||1,z);for(let i=0;i<9;i++)B(.3,y||1,1.3,0x6a7280,-13+i*3.25,(y||1)/2,z,{ns:true});for(const s of[-.85,.85])B(28,.16,.1,0xf4b81a,0,(y||1)+.22,z+s,{ns:true});
      for(let i=0;i<n;i++){const g=grp(k.root,0,(y||1)+.15,z);make(Bx(g),g,i);moving.push([g,i/n,sp])}};
    belt(-4.6,56,(b,g,i)=>capsule(g,PILL[i%6],0xf4f4f6,0,.12,(i%3-1)*.4,1.5),.05);
    belt(-.8,26,(b,g,i)=>{b(.55,.8,.55,0xf4f4f6,0,.4,0);b(.58,.3,.58,[0x3a6ae8,0x3aa86a,0xe8403a][i%3],0,.38,0,{ns:true});b(.36,.2,.36,0xe8403a,0,.9,0,{ns:true})},.04);
    belt(3,14,(b,g,i)=>{b(1.1,.8,1,0xc8a060,0,.4,0);b(.5,.5,.04,0xf4f4f6,0,.4,.52,{ns:true});b(.3,.08,.02,0x3aa86a,0,.4,.55,{ns:true});b(.08,.3,.02,0x3aa86a,0,.4,.55,{ns:true})},.035);
    /* 정제기와 로봇 팔 */
    const press=[];for(const x of[-8,0,8]){B(2.6,3,2.2,0xe8ecf4,x,2.8,-4.6);B(2.7,.5,2.3,0x2a6a9a,x,4.5,-4.6,{ns:true});k.mon(x,3.2,-3.45,0x0a2a18);press.push(glow(.3,.3,.08,0x5aff8a,x+.9,3.9,-3.46,k.root))}
    const arms=[];for(const x of[-4.5,4.5]){CYL(k,.6,.7,.6,0x3a3a42,x,.3,1.1);const a=grp(k.root,x,.6,1.1),ab=Bx(a);ab(.4,1.8,.4,0xf4b81a,0,.9,0);const f=grp(a,0,1.8,0),fb=Bx(f);fb(.3,.3,2,0xf4b81a,0,0,1);fb(.5,.3,.3,0x3a3a42,0,-.2,1.95,{ns:true});arms.push([a,f])}
    /* 출하 상자 더미와 지게차 */
    for(let i=0;i<18;i++)B(1.3,1,1.1,0xc8a060,-17+(i%3)*1.4,.5+Math.floor(i/6)*1.02,3+(Math.floor(i/3)%2)*1.2);
    const lift=grp(k.root,14,0,6.6),lb=Bx(lift);lb(2,1,1.3,0xf4b81a,0,.9,0);lb(1,1.2,1.2,0x3a3a42,.4,1.9,0,{ns:true});lb(.2,2.6,1,0x3a3a42,-1.15,1.5,0,{ns:true});lb(1.2,.9,1,0xc8a060,-1.85,.9,0);for(const [x,z] of[[-.7,.7],[.7,.7],[-.7,-.7],[.7,-.7]])lb(.55,.55,.3,0x14141a,x,.3,z);
    /* 작업자 */
    for(let i=0;i<6;i++)k.npc(-12+i*4.6,1.1+((i%2)?-3.8:4),(i%2)?0:PI,i%3===0?'carry':'idle',i%2===0,26+i*5,SEAL([0x5ab4d8,0x7ac8a8][i%2]));
    k.npc(.6,6.2,2.8,'idle',false,52,J('약사',GOWN(0x2a2a3a)));k.npc(5.4,6,-2.6,'idle',true,44,GKSUIT());
    k.lamp(-10,9,0,0xfff4e0,1,24);k.lamp(10,9,0,0xfff4e0,1,24);k.lamp(0,9,6,0xe0ecff,.7,20);
    k.ticks.push(T=>{moving.forEach(([g,o,sp])=>g.position.x=-13.6+((T*sp+o)%1)*27.2);press.forEach((p,i)=>p.scale.setScalar(1+.5*Math.max(0,Math.sin(T*5+i*2))));arms.forEach(([a,f],i)=>{a.rotation.y=Math.sin(T*.8+i*PI)*1.3;f.rotation.x=.3+Math.sin(T*1.6+i)*.3});lift.position.x=12+Math.sin(T*.35)*3});GFIN(k);
  });

  W('names',()=>{if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{phm_first_dispense:'첫 조제 실습',phm_counsel:'복약 지도 창구',phm_cleanroom:'병원 무균 조제실',phm_research:'신약 중앙연구소',phm_factory:'제약 스마트 공장'})});
})();
