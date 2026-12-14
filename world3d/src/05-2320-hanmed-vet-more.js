/* ===== 🌿🐾 한의사·수의사 새 장면 8개 =====
 * 한의사  hanm_herb_lesson(1-2) 약장 약재 수업      hanm_acu_practice(1-2) 경혈 인형 침 실습
 *         hanm_congress(4-5 웅장) 세계 전통의학 대회  hanm_medical_town(5 웅장) 한방 의료원 준공식(밤)
 * 수의사  vetn_night_er(1-2) 야간 응급 당직          vetn_hydro_rehab(2-3) 재활 수중 치료
 *         vetn_elephant(4-5 웅장) 코끼리 대수술      vetn_sanctuary(5 웅장) 야생동물 보호구역 개원
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const COAT=(c)=>GKOUT(0xdfe8f0,c||0x2a3a5a,{jacket:0xf8f8fa,tie:0x3a6ae8});
  const SCRUB=(c)=>GKOUT(c,c,{});
  const WHITE=()=>GKOUT(0xf8f8fa,0xf8f8fa,{shoe:0xf4f4f6});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const HANBOK=(c)=>GKOUT(c,0xf4ead8,{});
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
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd,ry)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=bg||'#1a5a8a';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.44)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z,ry);
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const beam=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('hanmed-vet scene '+name,e)}};
  const DARK=(k,c)=>{k.ticks.push(()=>{scene.background.setHex(c);scene.fog.color.setHex(c)})};
  /* 웅장한 장면: 주인공 쪽으로 당기지 않고 처음 잡은 넓은 구도 그대로 보여 준다 */
  const WIDE=k=>{k.o.wide=1};
  /* 네 발 동물(개·기린 등)은 makeAnimal, 코끼리는 여기서 만든다 */
  const elephant=(k,x,y,z,s,ry)=>{const g=grp(k.root,x,y,z),b=Bx(g),C=0x8a8a96,D=0x7a7a86;g.scale.setScalar(s||1);g.rotation.y=ry||0;
    b(3.4,2,1.8,C,0,2.1,0);b(1.5,1.5,1.5,C,2.2,2.6,0);for(const q of[-1,1]){b(.25,1.4,1.1,D,1.9,2.6,q*1.15);b(.12,.12,.12,0x14141a,2.96,2.9,q*.45,{ns:true});b(.7,.14,.14,0xf4f0e0,3.2,1.9,q*.45,{ns:true})}
    const tr=grp(g,2.95,2.4,0),tb=Bx(tr);tb(.5,.9,.5,C,.12,-.4,0);tb(.4,.8,.4,C,.22,-1.15,0);tb(.3,.5,.3,D,.4,-1.7,0);
    for(const [lx,lz] of[[-1.2,-.6],[-1.2,.6],[1.2,-.6],[1.2,.6]])b(.6,1.2,.6,D,lx,.6,lz);b(.14,.9,.14,D,-1.78,2,0,{ns:true});return {g,tr}};

  /* ============ 한의사 1-2: 약장 앞 약재 수업 ============ */
  W('hanm_herb_lesson',()=>{
    const k=IN('hanm_herb_lesson',18,13,6,0xa8784a,0xe8d8b8,0x6a4a2a,'wood',{pos:[5,5,12],look:[0,1.6,-2]},{hemi:.9,sun:.45},0xe8dcc0,{x:1.8,y:0,z:1.6,yaw:-2.5});const{B,M,zb}=k;
    /* 벽 한 면 가득한 약장 */
    B(13,4.4,.8,0x6a3a1a,0,2.2,zb+.4);
    for(let r=0;r<6;r++)for(let i=0;i<14;i++){const x=-5.9+i*.91,y=.55+r*.68;B(.8,.58,.1,0x9a6a3a,x,y,zb+.84,{ns:true});B(.34,.2,.03,0xf4ead8,x,y+.08,zb+.91,{ns:true});B(.12,.08,.06,0xd8b84a,x,y-.16,zb+.92,{ns:true})}
    k.sign('百草藥欌',0,4.95,zb+.2,4,.8,'#f4d83a','#3a1a0a');
    /* 천장에 말리는 약초 묶음 */
    for(let i=0;i<12;i++){const x=-7.5+i*1.35,z=(i%2)?-3:-1.2;B(.03,.7,.03,0x8a6a4a,x,5.4,z,{ns:true});M(new THREE.ConeGeometry(.28,.8,7),[0x6a8a3a,0x8a7a3a,0x5a6a3a,0xa8783a][i%4],x,4.75,z).rotation.x=PI}
    /* 긴 작업대: 약재 더미 · 저울 · 약연 */
    B(6,.14,1.6,0x7a4a22,-.6,.86,0);for(const x of[-3.3,2.1])B(.2,.82,1.3,0x5a3a1a,x,.42,0,{ns:true});
    for(let i=0;i<6;i++){const x=-3+i*.8;B(.62,.05,.62,0xf4ead8,x,.96,-.2,{ns:true});M(new THREE.ConeGeometry(.24,.22,8),[0x8a5a2a,0x5a7a3a,0xc8a868,0x6a3a2a,0xa84a3a,0xd8c8a0][i],x,1.1,-.2)}
    B(.06,.7,.06,0xd8b84a,1.8,1.3,.2,{ns:true});B(1,.04,.04,0xd8b84a,1.8,1.64,.2,{ns:true});for(const s of[-1,1])CYL(k,.18,.12,.08,0xd8b84a,1.8+s*.48,1.38,.2);
    CYL(k,.32,.22,.22,0x4a4a52,-2.4,1.04,.45);const roller=CYL(k,.2,.2,.1,0x8a8a92,-2.4,1.2,.45);roller.rotation.x=PI/2;
    k.npc(-1.4,-1.2,0,'idle',true,64,J('한의사',HANBOK(0x5a6a8a)));k.npc(-3.4,1.5,2.5,'stir',false,24,J('한의사',WHITE()));k.npc(.2,1.7,PI,'idle',true,25,J('한의사',WHITE()));
    B(.6,2.6,.08,0x7a5230,6.6,1.3,zb+1.1,{ns:true}).rotation.z=-.18;for(let i=0;i<5;i++)B(.7,.06,.3,0x7a5230,6.4+i*.09,.4+i*.5,zb+1.15,{ns:true});
    k.plant(-7.6,3.6,1.2);k.lamp(0,4.4,.6,0xffe8b8,.9,13);
    k.ticks.push(T=>roller.position.x=-2.4+Math.sin(T*3)*.12);GFIN(k);
  });

  /* ============ 한의사 1-2: 경혈 인형 침 실습실 ============ */
  W('hanm_acu_practice',()=>{
    const k=IN('hanm_acu_practice',16,12,5,0xc8a878,0xf0ece0,0x8a6a4a,'wood',{pos:[6,5,11],look:[0,1.4,-2]},{hemi:1,sun:.45},0xeee8d8,{x:1.1,y:0,z:.2,yaw:-2.2});const{B,M,zb}=k;
    k.win(5,2.7,zb+.1,3,2.2,0xd8f0ff);
    /* 큰 경혈 인형 */
    const dx=-.6,dz=-1;B(1.6,.2,1,0x6a4a2a,dx,.1,dz);B(.2,1,.2,0x6a4a2a,dx,.6,dz,{ns:true});
    B(.8,1.2,.44,0xf0d8b8,dx,1.7,dz);SPH(k,.34,0xf0d8b8,dx,2.62,dz);for(const s of[-1,1]){B(.22,1.1,.24,0xf0d8b8,dx+s*.58,1.7,dz,{ns:true});B(.28,.8,.28,0xf0d8b8,dx+s*.22,.75,dz,{ns:true})}
    const dots=[];for(let i=0;i<22;i++){const x=dx+((i%5)-2)*.17,y=1.2+Math.floor(i/5)*.24;const d=glow(.06,.06,.04,[0xff5a4a,0x4a8aff,0x4aff8a][i%3],x,y,dz+.24,k.root);dots.push(d)}
    for(let i=0;i<4;i++)dots.push(glow(.06,.06,.04,0xff5a4a,dx,2.4+i*.14,dz+.34,k.root));
    /* 벽의 경락 그림 두 장 */
    for(const x of[-5.4,-3]){canvasPlane(1.9,3.4,190,340,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='#5a3a22';c.lineWidth=4;c.beginPath();c.arc(w/2,52,28,0,PI*2);c.stroke();c.strokeRect(w*.32,86,w*.36,120);c.strokeRect(w*.34,206,w*.13,100);c.strokeRect(w*.53,206,w*.13,100);
      c.strokeStyle='#c83a3a';c.lineWidth=3;for(let i=0;i<3;i++){c.beginPath();c.moveTo(w*.4+i*18,80);c.lineTo(w*.38+i*22,300);c.stroke()}c.fillStyle='#c83a3a';for(let i=0;i<14;i++){c.beginPath();c.arc(w*.38+(i%3)*22,100+i*14,4,0,PI*2);c.fill()}},k.root,x,2.6,zb+.2)}
    k.sign('경혈 실습 — 천 번 찔러 한 번 고친다',.9,4.55,zb+.2,6,.6,'#6a3a1a','#f4ecd8');
    /* 실습 탁자: 팔 모형과 침통 */
    for(let i=0;i<2;i++){const x=-4+i*7.6,z=1.8;k.desk(x,z,2,1,0x8a6a4a);B(1,.2,.26,0xf0d8b8,x,.93,z);for(let j=0;j<6;j++)B(.02,.2,.02,0xd8d8e0,x-.35+j*.14,1.12,z,{ns:true});B(.3,.34,.3,0x5a3a22,x+.7,1,z-.2,{ns:true});
      k.npc(x,z+1,PI,'sit',i===0,23+i*3,J('한의사',WHITE()))}
    k.npc(-2.2,-.8,1.2,'idle',false,52,J('한의사',COAT(0x3a4a3a)));k.npc(4.6,-1.6,-1,'idle',true,24,J('한의사',WHITE()));
    k.shelf(7.5,-1,2.6,2.6,4,-PI/2);k.plant(-7,zb+1,1.3);k.lamp(0,4.3,0,0xfff0d0,.85,12);
    k.ticks.push(T=>dots.forEach((d,i)=>d.scale.setScalar(.8+.6*Math.max(0,Math.sin(T*2.2-i*.45)))));GFIN(k);
  });

  /* ============ 한의사 4-5: 세계 전통의학 학술대회 (웅장) ============ */
  W('hanm_congress',()=>{
    const k=IN('hanm_congress',36,26,13,0x3a1a1a,0x241418,0x6a4a2a,'carpet',{pos:[0,8.5,23],look:[0,4.6,-5]},{hemi:.5,sun:.12},0x0c0608,{x:0,y:1.2,z:-6.4,yaw:0});const{B,M,zb}=k;WIDE(k);DARK(k,0x0c0608);
    B(24,1.2,8,0x4a2a1a,0,.6,zb+4.6);B(24.4,.08,8.4,0xd8a82a,0,1.22,zb+4.6,{ns:true});for(let i=0;i<3;i++)B(6-i*.8,.3,.8,0x6a3a2a,0,.15+i*.3,zb+10-i*.7,{ns:true});
    /* 초대형 화면: 빛나는 경락 인체 */
    const st={t:0};canvasPlane(22,9,1100,450,(c,w,h)=>{c.fillStyle='#0a1420';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,230,190,.7)';c.lineWidth=4;const x=w*.2;c.beginPath();c.arc(x,70,34,0,PI*2);c.stroke();c.beginPath();c.moveTo(x,104);c.lineTo(x,270);c.moveTo(x-80,170);c.lineTo(x,130);c.lineTo(x+80,170);c.moveTo(x-50,400);c.lineTo(x,270);c.lineTo(x+50,400);c.stroke();
      for(let i=0;i<26;i++){const on=Math.sin(st.t*3-i*.5)>.3;c.fillStyle=on?'#ffe08a':'#2a8a6a';c.beginPath();c.arc(x+Math.sin(i*2.1)*26,70+i*13,on?8:4,0,PI*2);c.fill()}
      c.fillStyle='#fff';c.font="bold 52px 'Malgun Gothic',sans-serif";c.fillText('세계 전통의학 학술대회',w*.38,h*.36);c.font="34px 'Malgun Gothic',sans-serif";c.fillStyle='#f4d83a';c.fillText('東醫, 세계의 처방이 되다',w*.38,h*.54);c.fillStyle='#b8d8c8';c.fillText('기조 발표 · 임상 30년의 기록',w*.38,h*.68)},k.root,0,6.9,zb+.35);
    /* 금빛 기둥과 용 구슬 */
    for(const x of[-14,14]){CYL(k,.8,.95,11,0xc89a2a,x,5.5,zb+2.4);for(let i=0;i<14;i++){const a=i*.9;SPH(k,.28,0x2a8a6a,x+Math.cos(a)*.95,1+i*.7,zb+2.4+Math.sin(a)*.95,0x0a2a1a)}SPH(k,.9,0xf4d83a,x,11.6,zb+2.4,0x8a6a1a)}
    /* 만국기 */
    const fc=[0xe8403a,0x3a6ae8,0x3aa86a,0xf4f4f6,0xf4d83a,0x8a3ac8];const flags=[];
    for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*16.4,z=zb+5+i*3;B(.1,6,.1,0xd8d8e0,x,3,z,{ns:true});const f=B(.08,1.4,2,fc[i],x-s*.1,5.2,z+1,{ns:true});B(.1,.4,.6,fc[(i+2)%6],x-s*.12,5.2,z+1,{ns:true});flags.push(f)}
    /* 연단 */
    B(1.8,1.3,.9,0x8a5a2a,2.6,1.9,zb+6.4);B(1.4,.5,.06,0xf4d83a,2.6,2,zb+6.9,{ns:true});for(const s of[-1,1])B(.05,.6,.05,0x2a2a2a,2.6+s*.4,2.8,zb+6.4,{ns:true});
    for(let i=0;i<4;i++)k.npc(-8+i*2.4+(i>1?9:0),zb+3,0,'idle',i%2===0,46+i*6,J('한의사',i%2?HANBOK(0x3a5a4a):COAT(0x2a2a3a)),1.22);
    /* 객석: 줄마다 앉은 청중 */
    for(let r=0;r<5;r++){const z=1+r*2.3;for(let i=0;i<12;i++){const x=-13.2+i*2.4;if(Math.abs(x)<1.6)continue;B(1.1,.55,.9,0x8a1a2a,x,.28,z);B(1.1,.9,.16,0x8a1a2a,x,1,z+.45,{ns:true});k.npc(x,z,PI,'sit',(i+r)%2===0,28+((i*7+r*11)%36),[COAT(0x2a3a5a),CAS(PAL[(i+r)%8]),HANBOK(0x6a5a8a),GKSUIT()][(i+r*3)%4])}}
    k.npc(-12,-2,.6,'film',true,31,CAS(0x2a2a2a));k.npc(12,-2,-.6,'film',false,29,CAS(0x2a2a2a));
    const sp=[];for(const x of[-9,0,9])sp.push(beam(k,x,11,zb+5,x?0x9ae8c8:0xfff0c0,.09,2.4));
    k.lamp(-9,10,-4,0xffd890,1.1,26);k.lamp(9,10,-4,0xffd890,1.1,26);k.lamp(0,8,4,0xfff0d8,.7,22);
    let n=0;k.ticks.push(T=>{st.t=T;sp.forEach((m,i)=>m.rotation.z=Math.sin(T*.6+i*2)*.14);flags.forEach((f,i)=>f.scale.z=1+.06*Math.sin(T*2+i))});GFIN(k);
  });

  /* ============ 한의사 5: 한방 의료원 준공식 — 밤의 5층 목탑 (웅장) ============ */
  W('hanm_medical_town',()=>{
    const NIGHT=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#070a22');g.addColorStop(.7,'#232a5a');g.addColorStop(1,'#5a3a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<120;i++)c.fillRect((i*137)%w,(i*71)%(h*.75),2,2);c.fillStyle='#fff6d0';c.beginPath();c.arc(w*.82,h*.18,26,0,PI*2);c.fill()};
    const k=OUT('hanm_medical_town',0x8a8478,NIGHT,{pos:[0,8,27],look:[0,7.5,-10]},{x:0,y:0,z:-2,yaw:0},{hemi:.55,sun:.2},0x141a3a);const{B,M}=k;WIDE(k);
    /* 5층 목탑 본관 */
    B(20,.8,10,0xc8c0b0,0,.4,-18);let y=.8;
    for(let f=0;f<5;f++){const w=16-f*2.4,d=8-f*1.1;B(w,2.2,d,0xf0e4cc,0,y+1.1,-18);for(let i=0;i<=Math.floor(w/2);i++)B(.3,2.2,.3,0x9a2a1a,-w/2+i*2,y+1.1,-18+d/2+.1,{ns:true});
      for(let i=0;i<Math.floor(w/2);i++)glow(1.1,1.2,.08,0xffd070,-w/2+1+i*2,y+1.05,-18+d/2+.06,k.root);
      y+=2.2;B(w+3,.3,d+2.6,0x2a2e3a,0,y+.15,-18);B(w+1.4,.3,d+1.2,0x3a3e4a,0,y+.45,-18,{ns:true});for(const s of[-1,1]){const e=B(1.4,.25,d+2.6,0x2a2e3a,s*(w/2+1.8),y+.4,-18,{ns:true});e.rotation.z=s*.45;glow(.3,.4,.3,0xff8a3a,s*(w/2+1.6),y-.35,-18+d/2+1,k.root)}y+=.6}
    CYL(k,.12,.12,3,0xd8b84a,0,y+1.5,-18);for(let i=0;i<4;i++)CYL(k,.6-i*.1,.6-i*.1,.2,0xf4d83a,0,y+.6+i*.55,-18);SPH(k,.45,0xf4d83a,0,y+3.2,-18,0x8a6a1a);
    BAN(k,'새봄 한방 의료원 준공',0,5.6,-12.5,13,1.7,'#3a1a0a','#f4d83a','#d8b84a');
    /* 양옆 별관 */
    for(const s of[-1,1]){B(9,4,5,0xf0e4cc,s*17,2,-16);B(11,.4,7,0x2a2e3a,s*17,4.3,-16);B(9,.4,5,0x3a3e4a,s*17,4.7,-16,{ns:true});for(let i=0;i<4;i++)glow(1,1.4,.08,0xffd070,s*17-3+i*2,1.8,-13.45,k.root)}
    /* 붉은 비단길 + 청사초롱 줄 */
    B(5,.04,16,0x9a1a2a,0,.02,-5,{ns:true});
    const lan=[];for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*4.6,z=-11+i*2.6;B(.07,2.2,.07,0x5a3a22,x,1.1,z,{ns:true});const g=grp(k.root,x,2.4,z),b=Bx(g);b(.3,.22,.3,0xe8403a,0,.11,0,{ns:true});b(.3,.22,.3,0x3a5ae8,0,-.11,0,{ns:true});glow(.2,.2,.2,0xfff0b0,0,0,0,g);lan.push(g)}
    /* 대형 약탕기 조형물 두 개에서 김 */
    const steam=[];for(const x of[-9,9]){CYL(k,1.8,1.5,2.6,0x8a6a4a,x,1.3,-8);CYL(k,1.9,1.9,.3,0x5a3a22,x,2.75,-8);for(let i=0;i<7;i++){const m=SPH(k,.6,0xffffff,x,3,-8,0x333333,.3);steam.push([m,x,i/7])}}
    /* 풍물패와 하객 */
    for(let i=0;i<4;i++)k.npc((i<2?-6.5:6.5)+(i%2)*1.6,-3.5,0,'drum',i%2===0,30+i*5,HANBOK(PAL[i]));
    for(let i=0;i<4;i++)k.npc(-3+i*2,-4.6,0,'wave',i%2===1,50+i*5,HANBOK([0x6a8ac8,0xe8a8b8,0x8ac8a8,0xd8b84a][i]));
    for(let i=0;i<16;i++){const x=-15+i*2;if(Math.abs(x)<3)continue;k.npc(x,3+(i%3)*1.6,PI,i%4===0?'film':'wave',i%2===0,12+(i*9)%55,i%3===0?J('한의사',WHITE()):CAS(PAL[(i+2)%8]))}
    /* 불꽃놀이 */
    const fw=[];for(let j=0;j<4;j++){const ps=[];const col=[0xffd23a,0xff6a8a,0x6ae8ff,0x8aff8a][j];for(let i=0;i<22;i++)ps.push(glow(.28,.28,.28,col,0,0,0,k.root));fw.push({ps,x:[-20,18,-11,12][j],y:[17,19,22,16][j],o:j*.27})}
    k.lamp(0,4,-10,0xffb060,1.3,24);k.lamp(-9,4,-6,0xff8a40,.8,14);k.lamp(9,4,-6,0xff8a40,.8,14);
    k.ticks.push(T=>{lan.forEach((g,i)=>g.rotation.z=Math.sin(T*1.6+i)*.1);
      steam.forEach(([m,x,o])=>{const u=(T*.25+o)%1;m.position.set(x+Math.sin(T+o*8)*.4,2.9+u*4,-8);m.scale.setScalar(.5+u*1.3);m.material.opacity=.45*(1-u)});
      fw.forEach(f=>{const u=(T*.45+f.o)%1,r=u*4.6;f.ps.forEach((p,i)=>{const a=i*2.4,b=Math.acos(1-2*(i+.5)/22);p.position.set(f.x+Math.cos(a)*Math.sin(b)*r,f.y+Math.cos(b)*r-u*u*2,-28+Math.sin(a)*Math.sin(b)*r);p.scale.setScalar(Math.max(.05,1-u))})})});GFIN(k);
  });

  /* ============ 수의사 1-2: 야간 응급 당직 ============ */
  W('vetn_night_er',()=>{
    const k=IN('vetn_night_er',15,12,5,0x9aa8b0,0x6a7a8a,0x4a5a6a,'tile',{pos:[5,5,10.5],look:[0,1.3,-1.2]},{hemi:.55,sun:.12},0x1a2030,{x:.1,y:0,z:-1.5,yaw:0});const{B,M,zb}=k;DARK(k,0x1a2030);
    /* 비 오는 밤 창문 */
    B(3.6,2.4,.1,0xd8dce4,-4,2.7,zb+.08,{ns:true});B(3.3,2.1,.08,0x101a3a,-4,2.7,zb+.14,{ns:true});
    const rain=[];for(let i=0;i<26;i++)rain.push([glow(.02,.22,.02,0x8ab8ff,-4,2.7,zb+.2,k.root),(i*.37)%3.1,(i*.61)%1]);
    k.sign('24시 응급',3.6,4.2,zb+.2,3,.8,'#fff','#c82a2a');
    /* 시계 */
    CYL(k,.5,.5,.08,0xf4f4f6,.4,3.9,zb+.16).rotation.x=PI/2;B(.05,.3,.04,0x14141a,.4,4.03,zb+.22,{ns:true});B(.26,.05,.04,0x14141a,.52,3.9,zb+.22,{ns:true});
    /* 처치대 위의 강아지 */
    B(2.4,.12,1.2,0xc8ccd4,0,.94,0);for(const [x,z] of[[-1,-.4],[1,-.4],[-1,.4],[1,.4]])B(.1,.9,.1,0x8a8e98,x,.45,z,{ns:true});B(2,.05,1,0x6ac8c0,0,1.02,0,{ns:true});
    const dog=makeAnimal('dog',1);dog.g.scale.setScalar(.8);dog.g.position.set(0,1.05,0);dog.g.rotation.y=PI/2;k.root.add(dog.g);
    /* 수액 · 감시 화면 · 무영등 */
    B(.06,2.4,.06,0xcfd4dc,-1.7,1.2,-.3,{ns:true});B(.4,.55,.14,0xd8f0ff,-1.7,2.2,-.3);B(.02,1,.02,0xd8f0ff,-1.2,1.6,-.15,{ns:true}).rotation.z=.9;
    B(.12,1.4,.12,0x6a6e78,2.1,.7,-.6,{ns:true});k.mon(2.1,1.6,-.6,0x0a2a18,-.3);const beat=glow(.09,.09,.04,0x5aff8a,2.1,1.6,-.53,k.root);
    B(.08,1.2,.08,0x8a8e98,0,4.4,0,{ns:true});CYL(k,.6,.3,.3,0xe8ecf4,0,3.7,0);glow(.7,.05,.7,0xfff6d8,0,3.53,0,k.root);
    k.npc(-1.7,.9,2.2,'idle',false,27,J('수의사',SCRUB(0x3a8a8a)));k.npc(2.4,1.5,-2.2,'idle',true,41,CAS(0x8a6a4a));k.npc(5,-2.6,-.9,'idle',false,25,J('수의사',SCRUB(0x4a6ac8)));
    k.shelf(6.9,-.4,2.6,2.4,4,-PI/2);for(let i=0;i<3;i++){B(1.1,.8,.8,0xb8bcc4,-6.5,.4,-1+i*1.1);for(let j=0;j<4;j++)B(.04,.7,.04,0x5a5e68,-5.93,.45,-1.3+i*1.1+j*.2,{ns:true})}
    k.lamp(0,3.2,.4,0xfff0d0,1.1,8);k.lamp(-4,2.8,zb+1,0x6a8aff,.5,6);
    k.ticks.push(T=>{dog.tick(T*.6,'sleep',0);rain.forEach(([m,x,o])=>m.position.set(-5.55+x,3.7-((T*1.4+o)%1)*2,zb+.2));beat.position.x=1.82+((T*.6)%1)*.56;beat.position.y=1.6+(((T*.6)%1)>.45&&((T*.6)%1)<.55?.14:0)});GFIN(k);
  });

  /* ============ 수의사 2-3: 재활 수중 치료 ============ */
  W('vetn_hydro_rehab',()=>{
    const k=IN('vetn_hydro_rehab',17,12,5.5,0xb8d8d8,0xe4f4f4,0x5aa8a8,'tile',{pos:[4,5,11.5],look:[0,1.4,-1.5]},{hemi:1,sun:.45},0xe0f0f0,{x:-2.6,y:0,z:.9,yaw:2.1});const{B,M,zb}=k;
    k.win(-4.5,3,zb+.1,3.4,2.4,0xd8f4ff);k.sign('재활 치료실 · 한 걸음씩 다시',2.4,4.3,zb+.2,6.4,.7,'#fff','#2a7a7a');
    /* 유리 수조 속 걷기 기계 */
    B(4.4,.4,2.2,0x5a6a7a,0,.2,-.6);B(4,.08,1.8,0x2a2a32,0,.45,-.6,{ns:true});
    for(const [x,z] of[[-2.15,-1.65],[2.15,-1.65],[-2.15,.45],[2.15,.45]])B(.12,1.6,.12,0xcfd4dc,x,1.2,z,{ns:true});
    for(const z of[-1.65,.45])B(4.4,.1,.1,0xcfd4dc,0,2,z,{ns:true});
    const water=M(new THREE.BoxGeometry(4.2,.85,2),0x4ac8e8,0,.9,-.6,0x0a3a4a,.32);
    const dog=makeAnimal('dog',0);dog.g.scale.setScalar(.95);dog.g.position.set(0,.48,-.6);dog.g.rotation.y=PI/2;k.root.add(dog.g);
    const bub=[];for(let i=0;i<16;i++)bub.push([SPH(k,.07,0xffffff,0,0,0,0x446666,.7),-1.9+(i*.53)%3.8,-1.4+(i*.29)%1.6,(i*.17)%1]);
    k.mon(2.9,1.5,-1.2,0x6ad0ff,-.5);B(.12,1.2,.12,0x6a6e78,2.9,.6,-1.2,{ns:true});
    /* 균형 공과 매트 */
    B(3,.1,2,0x6ac88a,4.8,.05,1.4,{ns:true});const ball=SPH(k,.6,0xe8608a,4.4,.65,1.2);SPH(k,.35,0xf4d83a,5.6,.4,2);
    const cat=makeAnimal('cat',0);cat.g.position.set(5.4,.1,.8);cat.g.rotation.y=-1;k.root.add(cat.g);
    k.npc(2.9,.6,-1.9,'idle',false,31,J('수의사',SCRUB(0x3a8a8a)));k.npc(-1.2,-2.4,0,'idle',true,29,J('수의사',SCRUB(0x4a6ac8)));k.npc(5,2.6,-2.6,'sit',false,36,CAS(0xe8a85a));
    for(let i=0;i<4;i++){B(.9,.14,.6,PAL[i],-6.8,.5+i*.18,-2.6,{ns:true})}B(1,.5,.7,0x8a6a4a,-6.8,.25,-2.6);k.plant(7.4,zb+1,1.3);k.lamp(0,4.6,.5,0xf0ffff,.7,12);
    k.ticks.push(T=>{dog.tick(T,'walk',0);cat.tick(T,'sit',1);water.scale.y=1+.03*Math.sin(T*3);ball.rotation.x=Math.sin(T)*.4;bub.forEach(([m,x,z,o])=>{const u=(T*.6+o)%1;m.position.set(x,.55+u*.75,z)})});GFIN(k);
  });

  /* ============ 수의사 4-5: 코끼리 대수술 (웅장) ============ */
  W('vetn_elephant',()=>{
    const k=IN('vetn_elephant',36,26,13,0x8a949c,0x3a4a5a,0x2a3a4a,'tile',{pos:[8.5,9,20],look:[.6,3,-4]},{hemi:.62,sun:.15},0x0e1622,{x:-1,y:0,z:1.6,yaw:2.9});const{B,M,zb}=k;WIDE(k);DARK(k,0x0e1622);
    BAN(k,'국립 동물의료원 · 아시아 코끼리 대수술',0,11.2,zb+.4,18,1.4,'#0e2a3a','#fff','#6ae8d8');
    /* 2층 참관석 */
    B(34,.4,3,0x4a5a6a,0,6.2,zb+1.6);B(34,1,.12,0x8ab8d8,0,6.9,zb+3.1,{ns:true});for(let i=0;i<9;i++)B(.5,6.2,.5,0x6a7a8a,-16+i*4,3.1,zb+2.6,{ns:true});
    for(let i=0;i<15;i++)k.npc(-15+i*2.15,zb+2,0,i%5===0?'film':'idle',i%2===0,22+(i*7)%40,i%3?J('수의사',COAT(0x2a3a5a)):CAS(PAL[i%8]),6.4);
    /* 거대한 수술 받침과 잠든 코끼리 */
    B(11,.7,6,0x2a6a7a,.5,.35,-3);B(11.4,.12,6.4,0x6ae8d8,.5,.74,-3,{ns:true});
    const e=(()=>{const g=grp(k.root,-1,.8,-3),b=Bx(g),C=0x8a8a96,D=0x74747e;g.scale.setScalar(1.6);
      const body=grp(g,0,0,0),bb=Bx(body);bb(3.4,1.8,1.8,C,0,.9,0);bb(2.8,.3,1.6,C,0,1.9,0,{ns:true});bb(.14,.8,.14,D,-1.78,.7,0,{ns:true});
      b(1.5,1.5,1.5,C,2.35,.85,0);
      for(const q of[-1,1]){const ear=grp(g,1.85,1.05,q*.82),eb=Bx(ear);eb(1.15,1.7,.16,D,-.3,0,0);eb(.85,1.35,.04,0xc89aa0,-.3,0,q*.1,{ns:true});ear.rotation.y=q*.18;
        b(.16,.07,.05,0x14141a,2.85,1.15,q*.77,{ns:true});b(.95,.13,.13,0xf4f0e0,3.35,.3,q*.55,{ns:true});b(1.5,.45,.5,C,1.9,.22,q*.95);b(1.3,.55,.6,D,-1.1,.27,q*.95)}
      const tr=grp(g,3.05,.8,0),tb=Bx(tr);tb(.55,.6,.55,C,.1,-.05,0);tb(.45,.6,.45,C,.35,-.45,.1);tb(.4,.36,.75,C,.4,-.62,.6);tb(.34,.3,.7,D,.3,-.66,1.2);tb(.55,.24,.3,D,0,-.66,1.55);return {g,body,tr}})();B(2,.08,2.7,0x3aa89a,-2,4.14,-3,{ns:true});
    /* 크레인 */
    for(const x of[-9.5,10.5])B(.6,9.4,.6,0xf4b81a,x,4.7,-5.4);B(21,.6,.6,0xf4b81a,.5,9.4,-5.4);const hook=grp(k.root,4,9.2,-5.4),hb=Bx(hook);hb(.08,2.6,.08,0x3a3a42,0,-1.3,0,{ns:true});hb(.5,.4,.5,0x3a3a42,0,-2.7,0,{ns:true});
    /* 무영등 세 개 */
    const sp=[];for(const [x,z] of[[-4,-2],[1,-1.4],[6,-2.4]]){B(.14,1.6,.14,0x8a8e98,x,9,z,{ns:true});CYL(k,1.2,.7,.5,0xe8ecf4,x,8,z);glow(1.5,.06,1.5,0xfff8e0,x,7.73,z,k.root);sp.push(beam(k,x,7.6,z,0xfff6d8,.08,2.2))}
    /* 감시 장비 */
    for(const s of[-1,1]){const x=s*9;B(2.6,1,1.4,0xc8ccd4,x,.5,-1.4);k.mon(x-.6,1.5,-1.4,0x0a2a18,-s*.4);k.mon(x+.5,1.5,-1.4,0x0a1a3a,-s*.4);for(let i=0;i<3;i++)CYL(k,.3,.3,2,[0x3a8ac8,0x3aa86a,0x3a8ac8][i],x+s*2+i*.7*s,1,-4)}
    canvasPlane(6,3,600,300,(c,w,h)=>{c.fillStyle='#04141a';c.fillRect(0,0,w,h);c.strokeStyle='#5aff8a';c.lineWidth=5;c.beginPath();for(let x=0;x<w;x+=6){const y=h*.6-(x%150>60&&x%150<84?80:0)+Math.sin(x*.05)*6;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText('심박 32 · 안정',30,60)},k.root,-13,3.6,zb+3.4);
    /* 수술팀 */
    const team=[[-5,0,2.6],[-2.6,.6,3.0],[3,.6,-2.9],[5.6,0,-2.4],[7.6,-3,-1.7],[-7,-3,1.6]];
    team.forEach(([x,z,y],i)=>k.npc(x,z,y,i%3===0?'carry':'idle',i%2===0,30+i*4,J('수의사',SCRUB([0x2a8a8a,0x3a6ab8,0x2a7a5a][i%3]))));
    for(let i=0;i<8;i++){const x=-13+i*3.7;B(1.4,.9,1,0xb8bcc4,x,.45,6.4);for(let j=0;j<4;j++)B(.08,.3,.08,0xe8ecf4,x-.45+j*.3,1.05,6.4,{ns:true})}
    k.lamp(-4,7,-1,0xfff4e0,1.2,18);k.lamp(6,7,-1,0xfff4e0,1.2,18);k.lamp(0,9,-9,0x6ab8ff,.8,20);
    k.ticks.push(T=>{e.body.scale.y=1+.035*Math.sin(T*1.3);e.tr.rotation.y=.08*Math.sin(T*.5);hook.position.x=4+Math.sin(T*.4)*2.5;sp.forEach((m,i)=>m.material.opacity=.07+.02*Math.sin(T*2+i))});GFIN(k);
  });

  /* ============ 수의사 5: 야생동물 보호구역 개원 — 노을 초원 (웅장) ============ */
  W('vetn_sanctuary',()=>{
    const DUSK=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a3a8a');g.addColorStop(.45,'#e86a4a');g.addColorStop(.75,'#f8b85a');g.addColorStop(1,'#fff0b8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff2c0';c.beginPath();c.arc(w*.5,h*.66,26,0,PI*2);c.fill()};
    const k=OUT('vetn_sanctuary',0x8a7a3a,DUSK,{pos:[0,9,26],look:[0,4.6,-9]},{x:0,y:0,z:-1,yaw:0},{hemi:.55,sun:.35},0xf4a868);const{B,M}=k;WIDE(k);
    /* 먼 산과 아카시아 */
    for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(16+i%2*5,9+i%3*3,6),new THREE.MeshLambertMaterial({color:i%2?0x8a5a6a:0x7a4a6a}));m.position.set(-44+i*22,3,-52-i%2*4);k.root.add(m)}
    for(const [x,z,s] of[[-22,-16,1.3],[23,-20,1.5],[-30,-30,1.1],[14,-32,1.2],[-9,-34,.9]]){B(.5*s,5*s,.5*s,0x6a4a2a,x,2.5*s,z);B(7*s,.8*s,4*s,0x4a6a2a,x,5.4*s,z);B(4.4*s,.6*s,2.8*s,0x5a7a32,x+.6,6*s,z,{ns:true})}
    /* 큰 나무 문 */
    for(const x of[-9,9]){B(1.4,9,1.4,0x7a4a22,x,4.5,-12);B(1.8,.5,1.8,0x5a3a1a,x,9.2,-12,{ns:true})}B(21,1.2,1,0x8a5a2a,0,8.6,-12);
    BAN(k,'새봄 야생동물 보호구역 · 개원',0,10.2,-11.6,17,1.7,'#3a5a2a','#fff4d0','#f4d83a');
    B(8,.16,.06,0xe8403a,0,1.7,-3.6,{ns:true});for(const x of[-4.2,4.2])B(.14,1.8,.14,0xe8c25a,x,.9,-3.6,{ns:true});
    /* 코끼리 가족 · 기린 */
    const e1=elephant(k,-15,0,-13,1.7,.35),e2=elephant(k,-10,0,-19,1.25,.2),e3=elephant(k,-19,0,-8,.8,.6);
    const giraffe=(x,z,s,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g),C=0xe8b84a,D=0x8a5a22;g.scale.setScalar(s);g.rotation.y=ry;for(const [lx,lz] of[[-.8,-.35],[-.8,.35],[.8,-.35],[.8,.35]])b(.25,2.4,.25,C,lx,1.2,lz);b(2.2,1.1,.9,C,0,2.9,0);for(let i=0;i<5;i++)b(.34,.34,.05,D,-.8+i*.4,2.7+(i%2)*.4,.48,{ns:true});
      const n=grp(g,.95,3.2,0),nb=Bx(n);nb(.42,2.8,.42,C,.2,1.3,0);nb(.9,.45,.42,C,.55,2.8,0);nb(.1,.35,.1,D,.3,3.15,.12,{ns:true});nb(.1,.35,.1,D,.3,3.15,-.12,{ns:true});nb(.25,.25,.05,D,.22,1,.23,{ns:true});nb(.25,.25,.05,D,.22,1.9,.23,{ns:true});n.rotation.z=-.22;return n};
    const n1=giraffe(14,-13,1.2,PI-.35),n2=giraffe(19,-18,.95,PI-.1);
    /* 날아오르는 새 떼 */
    const birds=[];for(let i=0;i<22;i++){const g=grp(k.root,0,0,0),a=grp(g,-.06,0,0),b=grp(g,.06,0,0);Bx(a)(.7,.05,.22,0xf8f4f0,-.35,0,0);Bx(b)(.7,.05,.22,0xf8f4f0,.35,0,0);birds.push({g,a,b,o:i/22,x:(i*7)%30-15,h:8+(i*5)%9})}
    for(let i=0;i<5;i++)k.npc(-3.6+i*1.8,-4.6,0,i===2?'idle':'wave',i%2===0,34+i*6,i===2?J('수의사',COAT(0x4a5a2a)):GKOUT(0x5a6a3a,0x4a4a32,{cap:0x5a6a3a}));
    for(let i=0;i<14;i++){const x=-13+i*2;if(Math.abs(x)<2)continue;k.npc(x,4+(i%3)*1.5,PI,i%4===0?'film':'wave',i%2===1,8+(i*11)%60,CAS(PAL[(i+4)%8]))}
    GCONF(k,{x:0,z:-4,w:22,d:12,h:11,n:150,pal:[0xf4d83a,0xffffff,0x6ac86a,0xe8883a,0xe8608a]});
    const sunL=new THREE.PointLight(0xffa050,.6,70);sunL.position.set(0,10,-30);k.root.add(sunL);
    k.ticks.push(T=>{[e1,e2,e3].forEach((e,i)=>e.tr.rotation.z=.18*Math.sin(T*1.1+i*2));n1.rotation.z=-.22+.07*Math.sin(T*.6);n2.rotation.z=-.22+.07*Math.sin(T*.6+2);
      birds.forEach((q,i)=>{const u=(T*.07+q.o)%1;q.g.position.set(q.x+Math.sin(u*6+i)*3+u*8,q.h+u*7,-18-u*12+(i%4));const f=Math.sin(T*7+i)*.6;q.a.rotation.z=-f;q.b.rotation.z=f})});GFIN(k);
  });

  W('names',()=>{if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{hanm_herb_lesson:'약장 약재 수업',hanm_acu_practice:'경혈 침 실습',hanm_congress:'세계 전통의학 학술대회',hanm_medical_town:'한방 의료원 준공식',vetn_night_er:'야간 응급 당직',vetn_hydro_rehab:'수중 재활 치료',vetn_elephant:'코끼리 대수술',vetn_sanctuary:'야생동물 보호구역 개원'})});
})();
