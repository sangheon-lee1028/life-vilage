/* ===== 새 일터 장면 14개 =====
 * 래퍼 3~4      : rap_mv_garage 네온 차고 뮤직비디오 촬영 · rap_club_show 꽉 찬 힙합 클럽 공연
 * 피아니스트 3~4 : piano_competition 국제 콩쿠르 결선 · piano_cathedral 유럽 대성당 독주회
 * 교사 2~3      : teacher_field_trip 수학여행 인솔 · teacher_festival 학교 축제 우리 반 부스
 * 상담원 3~4    : counsel_crisis_line 24시간 위기 상담 전화 · counsel_forest 숲 치유 캠프
 * 요리 3 전용   : cook_service_rush 파인다이닝 저녁 서비스 · cook_omakase 오마카세 카운터
 * 교주 4 전용   : cult_drug_deal 폐항구 마약 거래 · cult_dark_rite 지하 광신 의식
 * 교주 5 전용   : cult_compound 산속 교단 요새 · cult_vault 지하 금고와 황금 옥좌
 * 교주 장면은 범죄와 착취를 어둡고 서늘하게 그린다(미화하지 않음). 약물은 하얀 꾸러미로만 보이고 만드는 법 같은 건 없다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const UNI=(g)=>GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0x2a3a5a,tie:g?0xc82a3a:0x2a5aa8,skirt:!g});
  const CHEF=()=>GKOUT(0xf8f8fa,0x2a2a2a,{cap:0xf8f8fa});
  const BLACK=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0x14141a,shoe:0x080808});
  const ROBE=(c)=>GKOUT(c||0x2a0a14,c||0x2a0a14,{cap:c||0x2a0a14});
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];k.npcY=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(k.o,x,z,yaw||0,{pose,age,male,outfit,y});return k};
  const OUT=(key,gc,gk,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,110,80,gc,0,gk);
    if(sky)canvasPlane(360,190,720,380,sky,root,0,46,-70).material.fog=false;
    const o=regScene(key,{root,cx,big:true,spots:{stand:spot,sit:spot},cam,env,bg:bgc});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};k.npc=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(o,x,z,yaw||0,{pose:pose||'idle',age:age||28,male:male!==false,outfit:outfit||CAS(PAL[(Math.abs(x*7+z*3)|0)%8]),y});
    k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em);
  const SPOT=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.12,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.46)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z,ry);
  const SKY=(stops,stars)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);if(stars){c.fillStyle='#fff';for(let i=0;i<80;i++)c.fillRect((i*137)%w,(i*71)%(h*.7),2,2)}else{c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){c.beginPath();c.arc((i*97)%w,h*.25+((i*41)%60),24+(i%3)*10,0,PI*2);c.fill()}}};
  const STEAM=(k,pts,n,hgt,col,op)=>{const s=[];pts.forEach(([x,y,z],j)=>{for(let i=0;i<(n||4);i++)s.push([SPH(k,.3,col||0xffffff,x,y,z,0x222222,op||.4),x,y,z,i/(n||4)+j*.17])});
    k.ticks.push(T=>s.forEach(([m,x,y,z,o])=>{const u=(T*.35+o)%1;m.position.set(x+Math.sin(T+o*9)*.2,y+u*(hgt||2),z);m.scale.setScalar(.5+u*1.4);m.material.opacity=(op||.4)*(1-u)}))};
  const CANDLES=(k,pts)=>{const fl=pts.map(([x,y,z])=>{B0(k,.1,.4,.1,0xf4f0e0,x,y+.2,z);return glow(.08,.16,.08,0xffb84a,x,y+.5,z,k.root)});k.ticks.push(T=>fl.forEach((f,i)=>f.scale.y=.8+.4*Math.abs(Math.sin(T*8+i*1.7))))};
  const B0=(k,w,h,d,c,x,y,z)=>k.B(w,h,d,c,x,y,z,{ns:true});
  const W=(fn)=>{try{fn()}catch(e){console.warn('mix scene',e)}};

  /* ============ 래퍼: 네온 차고 뮤직비디오 촬영 ============ */
  W(()=>{const k=IN('rap_mv_garage',24,16,7,0x1a1a20,0x14141a,0x2a2a32,'concrete',{pos:[0,5.5,14],look:[0,2,-3]},{hemi:.35,sun:.05},0x08080c,{x:-2.4,y:0,z:1.6,yaw:.2});const{B,M,zb}=k;
    const neon=[];[['#ff3ad8',-6,4.6],['#3af4ff',6,4.6],['#f4ff3a',0,5.8]].forEach(([c,x,y],i)=>{const g=glow(i===2?10:5,.2,.1,parseInt(c.slice(1),16),x,y,zb+.2,k.root);neon.push(g)});
    canvasPlane(6,1.2,600,120,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.shadowColor='#ff3ad8';c.shadowBlur=24;c.fillStyle='#ffb0f0';c.font="bold 84px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('NO LIMIT',w/2,h/2)},k.root,0,4.2,zb+.25);
    /* 슈퍼카: 들썩들썩 */
    const car=grp(k.root,2.4,0,-2),cb=Bx(car);cb(5,.8,2.2,0xf4d83a,0,.7,0);cb(2.6,.6,2,0x14141a,-.3,1.3,0);cb(5.04,.12,2.24,0x14141a,0,.4,0,{ns:true});for(const [wx,wz] of[[-1.7,-1.1],[-1.7,1.1],[1.7,-1.1],[1.7,1.1]])cb(.8,.8,.3,0x0a0a0a,wx,.4,wz);glow(.4,.2,1.6,0xfff4c0,2.52,.8,0,car);glow(.1,.2,1.8,0xff2a2a,-2.52,.8,0,car);car.rotation.y=-.35;
    const under=glow(4.6,.02,2,0x3af4ff,2.4,.02,-2,k.root);
    /* 카메라 레일 + 스태프 */
    B(.1,.1,10,0x6a6a72,-6,.05,0,{ns:true});B(.1,.1,10,0x6a6a72,-5,.05,0,{ns:true});const dolly=grp(k.root,-5.5,0,0);Bx(dolly)(1.2,.4,1.2,0x2a2a2a,0,.3,0);Bx(dolly)(.8,.6,.6,0x14141a,0,1.6,0);k.npc(-4.1,.8,-.6,'film',true,32,CAS(0x2a2a2a));
    for(let i=0;i<4;i++)k.npcY(-1+i*1.6,3+(i%2)*.6,PI*(.9+(i%2)*.15),i%2?'peace':'wave',i%2===0,24+i*2,CAS([0x14141a,0xe8e8ee,0xd8302a,0x3a3a6a][i]),0);
    const smoke=[];for(let i=0;i<10;i++)smoke.push(SPH(k,1.2,0x8a6aa8,-8+i*1.8,.6,-4+(i%3),0,.25));
    k.ticks.push(T=>{car.position.y=Math.abs(Math.sin(T*4))*.35;car.rotation.z=Math.sin(T*4)*.05;neon.forEach((n,i)=>n.visible=Math.sin(T*6+i*2)>-.7);under.visible=Math.sin(T*3)>-.3;dolly.position.z=Math.sin(T*.5)*4;smoke.forEach((s,i)=>{s.position.y=.6+Math.sin(T*.5+i)*.3;s.material.opacity=.2+.08*Math.sin(T+i)})});GFIN(k)});

  /* ============ 래퍼: 꽉 찬 힙합 클럽 공연 ============ */
  W(()=>{const k=IN('rap_club_show',26,18,7,0x0e0e14,0x0a0a10,0x1a1a24,'tile',{pos:[0,6,15],look:[0,2.6,-4]},{hemi:.25,sun:.04},0x040406,{x:0,y:1,z:-5.6,yaw:0});const{B,M,zb}=k;
    B(14,1,5,0x1a1a24,0,.5,zb+3.2);B(14.2,.05,5.2,0xff3a5a,0,1.03,zb+3.2,{ns:true});
    /* DJ 부스 + 턴테이블 */
    B(4,1.2,1.2,0x2a2a32,3.6,1.6,zb+1.6);const tt=[];for(const x of[2.8,4.4]){const d=CYL(k,.4,.4,.06,0x14141a,x,2.24,zb+1.6);tt.push(d)}k.npcY(3.6,zb+.8,0,'idle',true,30,CAS(0x14141a),1);
    const led=[];for(let i=0;i<12;i++){const g=glow(.9,4,.1,PAL[i%8],-9.9+i*1.8,3.4,zb+.2,k.root);led.push(g)}
    /* 레이저 */
    const lz=[];for(let i=0;i<8;i++){const g=grp(k.root,-6+i*1.7,5.6,zb+1.2);glow(.05,.05,9,[0x3aff6a,0xff3ad8,0x3af4ff][i%3],0,0,4.5,g);lz.push(g)}
    /* 손 든 관객 */
    for(let r=0;r<4;r++)for(let i=0;i<10;i++)k.npcY(-9+i*2+(r%2),1+r*1.8,PI,(i+r)%3===0?'peace':'wave',(i+r)%2===0,19+((i*5+r*3)%14),CAS(PAL[(i+r)%8],0x14141a),0);
    const fog=[];for(let i=0;i<14;i++)fog.push(SPH(k,1.1,0xd8d8ff,-10+i*1.6,.4,zb+4+(i%3)*2,0,.18));
    const pl=[];[[0xff3ad8,-6],[0x3af4ff,6]].forEach(([c,x])=>{const l=new THREE.PointLight(c,1.6,20);l.position.set(x,5,0);k.root.add(l);pl.push(l)});
    BAN(k,'HIP-HOP NIGHT · SOLD OUT',0,6.2,zb+.3,10,.9,'#0a0a10','#ff6ad8','#3af4ff');
    k.ticks.push(T=>{tt.forEach(d=>d.rotation.y=T*4);led.forEach((g,i)=>g.scale.y=.3+.7*Math.abs(Math.sin(T*5+i*.8)));lz.forEach((m,i)=>{m.rotation.y=Math.sin(T*1.5+i)*.6;m.rotation.x=.35+Math.cos(T+i)*.15;m.visible=Math.sin(T*3+i)>-.2});pl.forEach((l,i)=>l.intensity=1+Math.abs(Math.sin(T*6+i*3)));fog.forEach((f,i)=>f.position.x=-10+i*1.6+Math.sin(T*.4+i)*.6)});GFIN(k)});

  /* ============ 피아니스트: 국제 콩쿠르 결선 ============ */
  const piano=(k,x,z,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(2,.5,1.6,0x0a0a0e,0,1.2,0);b(1.6,.5,.8,0x0a0a0e,-.2,1.2,1);b(1.9,.06,.4,0xf4f4f6,0,1.5,-.85,{ns:true});for(let i=0;i<14;i++)b(.08,.07,.22,0x14141a,-.85+i*.13,1.54,-.9,{ns:true});
    b(.1,1,.1,0x0a0a0e,-.8,.5,-.5,{ns:true});b(.1,1,.1,0x0a0a0e,.8,.5,-.5,{ns:true});b(.1,1,.1,0x0a0a0e,0,.5,1.2,{ns:true});const lid=grp(g,0,1.48,.2);Bx(lid)(2,.04,2.2,0x0a0a0e,0,0,.4);lid.rotation.x=-.5;b(1,.5,.5,0x1a1a1e,0,.25,-1.6);g.rotation.y=ry||0;return g};
  W(()=>{const k=IN('piano_competition',28,20,10,0x5a3a2a,0x3a2418,0x8a6a4a,'wood',{pos:[0,6.5,16],look:[0,2.6,-4]},{hemi:.4,sun:.08},0x100a06,{x:1.6,y:1,z:-5.3,yaw:-PI/2});const{B,M,zb}=k;
    B(16,1,7,0x6a4a2a,0,.5,zb+4);B(16,8,.4,0x3a2418,0,5,zb+.4,{ns:true});for(let i=0;i<12;i++)CYL(k,.18,.18,7,0xc8a868,-7.5+i*1.36,4.5,zb+.8);
    piano(k,0,zb+4.4,-PI/2);
    BAN(k,'제○○회 국제 피아노 콩쿠르 · 결선',0,8.6,zb+.65,12,1,'#2a1408','#f4d8a0','#d8b84a');
    /* 심사위원석 + 점수판 */
    B(10,1,1,0x2a1a10,0,.5,4);for(let i=0;i<5;i++){k.npc(-4+i*2,4.9,PI,'read',i%2===0,50+i*5,GKSUIT([0x2a2a3a,0x3a2a2a,0x2a3a2a][i%3]));glow(.3,.2,.05,0xfff0c0,-4+i*2,1.1,3.48,k.root)}
    const st={t:0};canvasPlane(5,2,500,200,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.fillStyle='#f4d8a0';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('결선 진출자 6명',20,40);['1  ●●●●●  9.8','2  ●●●●○  9.1','3  ●●●○○  8.6'].forEach((s,i)=>{c.fillStyle=i===0&&Math.sin(st.t*3)>0?'#fff':'#a8c8ff';c.fillText(s,20,90+i*40)})},k.root,-9,5,zb+.65);const sb=CPS[CPS.length-1];
    const sp=SPOT(k,0,9,zb+4.4,0xfff4d8,.16,2.4);const sl=new THREE.SpotLight(0xfff4d8,2,20,.35,.4);sl.position.set(0,9,zb+5);sl.target.position.set(0,1,zb+4.4);k.root.add(sl);k.root.add(sl.target);
    for(let r=0;r<3;r++)for(let i=0;i<10;i++)if((i+r)%2===0)k.npc(-9+i*2,7+r*1.8,PI,'sit',(i+r)%3===0,30+((i*7+r*5)%35),GKSUIT([0x2a2a3a,0x5a2a3a,0x2a4a5a][(i+r)%3]));
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){sb.run();nr=T+.3}sp.material.opacity=.13+.03*Math.sin(T*2)});GFIN(k)});

  /* ============ 피아니스트: 유럽 대성당 독주회 ============ */
  W(()=>{const k=IN('piano_cathedral',26,24,14,0xb8a888,0xc8b898,0x8a7a62,'tile',{pos:[0,6,18],look:[0,4.4,-6]},{hemi:.45,sun:.1},0x1a140c,{x:1.6,y:0,z:-6.7,yaw:-PI/2});const{B,M,zb}=k;
    /* 기둥 줄 + 아치 */
    for(let i=0;i<3;i++)for(const s of[-1,1]){B(1.2,12,1.2,0xd8c8a8,s*8,6,-10+i*5);const a=new THREE.Mesh(new THREE.TorusGeometry(2.5,.3,6,16,PI),new THREE.MeshLambertMaterial({color:0xd8c8a8}));a.position.set(s*8,12,-7.5+i*5);a.rotation.y=PI/2;k.root.add(a)}
    /* 장미창 스테인드글라스 */
    const st={t:0};canvasPlane(8,8,600,600,(c,w,h)=>{c.fillStyle='#1a1008';c.fillRect(0,0,w,h);const cx2=w/2,cy=h/2;for(let r=0;r<4;r++)for(let i=0;i<16;i++){const a=i/16*PI*2,a2=(i+1)/16*PI*2,r1=40+r*60,r2=r1+60;c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a','#8a3ac8'][(i+r)%5];c.globalAlpha=.6+.4*Math.abs(Math.sin(st.t*.5+i*.3+r));c.beginPath();c.arc(cx2,cy,r2,a,a2);c.arc(cx2,cy,r1,a2,a,true);c.fill()}c.globalAlpha=1;c.strokeStyle='#2a1a0a';c.lineWidth=8;for(let r=0;r<5;r++){c.beginPath();c.arc(cx2,cy,40+r*60,0,PI*2);c.stroke()}},k.root,0,9,zb+.3);const rw=CPS[CPS.length-1];
    for(const x of[-5,5]){canvasPlane(2.4,7,120,350,(c,w,h)=>{for(let j=0;j<10;j++){c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a'][j%4];c.fillRect(0,j*35,w,35)}c.strokeStyle='#2a1a0a';c.lineWidth=6;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke()},k.root,x,7,zb+.3)}
    const beams=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(3,16),new THREE.MeshBasicMaterial({color:[0xff8a6a,0x8ab8ff,0xf4e08a][i],transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(-3+i*3,6,zb+5);m.rotation.x=-.6;k.root.add(m);beams.push(m)}
    piano(k,0,zb+5,-PI/2);
    const cp=[];for(let i=0;i<14;i++)cp.push([-6+i*.9+(i>6?.4:0),0,zb+3.4+(i%2)*.4]);CANDLES(k,cp.map(([x,y,z])=>[x,y,z]));
    for(let r=0;r<5;r++){B(12,.5,.8,0x5a3a22,0,.25,-1+r*2.4,{ns:true});for(let i=0;i<6;i++)if((i+r)%2===0)k.npcY(-5+i*2,-.6+r*2.4,PI,'sit',(i+r)%3===0,26+((i*7+r*5)%45),GKSUIT([0x2a2a3a,0x5a3a2a,0x2a3a4a][(i+r)%3]),.0)}
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){rw.run();nr=T+.4}beams.forEach((b,i)=>b.material.opacity=.07+.04*Math.sin(T*.6+i))});GFIN(k)});

  /* ============ 교사: 수학여행 인솔 (고궁 앞) ============ */
  W(()=>{const k=OUT('teacher_field_trip',0xc9c3b4,'stone',SKY([[0,'#5a9ad8'],[.7,'#dcecf8'],[1,'#fff0d8']]),{pos:[0,6,18],look:[0,3,-5]},{x:0,y:0,z:-1,yaw:0},{hemi:1,sun:.9},0xdcecf8);const{B,M}=k;
    /* 고궁 대문 + 기와지붕 */
    B(26,5,2,0xe8d8c0,0,2.5,-14);for(let i=0;i<9;i++)B(.6,5,.6,0x8a2a1a,-12+i*3,2.5,-12.9);
    const l=B(15,.4,4,0x2a2a32,-6.6,6.6,-13.4,{ns:true});l.rotation.z=.18;const r=B(15,.4,4,0x2a2a32,6.6,6.6,-13.4,{ns:true});r.rotation.z=-.18;B(29,.3,4.2,0x2a2a32,0,5.4,-13.4,{ns:true});
    for(let i=0;i<5;i++)B(2.4,.1,.1,[0x3aa86a,0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i],-6+i*3,4.8,-12.5,{ns:true});
    /* 관광버스 2대 */
    for(const x of[-14,14]){const g=grp(k.root,x,0,-2),b=Bx(g);b(3,3,9,0xf4f4f6,0,1.9,0);b(3.02,.8,9.02,0x3a8ae8,0,1.6,0,{ns:true});b(3.04,1,8.4,0x6a9ab8,0,2.8,0,{ns:true});for(const wz of[-3,3])for(const s of[-1,1])b(.4,.9,.9,0x14141a,s*1.4,.45,wz);canvasPlane(2.6,.6,260,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a5aa8';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('새봄고 2학년 '+(x<0?'1':'2')+'호차',w/2,h/2)},g,0,3.6,4.52)}
    /* 깃발 든 선생님 = 나, 반 깃발 */
    B(.06,3,.06,0xcfcfd8,.6,1.5,-.8,{ns:true});const flag=canvasPlane(1.2,.8,120,80,(c,w,h)=>{c.fillStyle='#f4d83a';c.fillRect(0,0,w,h);c.fillStyle='#2a2a2a';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('2-3',w/2,h/2)},k.root,1.2,2.6,-.8);
    /* 두 줄로 선 학생들 */
    for(let r=0;r<2;r++)for(let i=0;i<9;i++)k.npc(-5+i*1.3,2+r*1.4,PI*(1+(i%3-1)*.08),(i+r)%4===0?'peace':(i+r)%5===0?'film':'idle',(i+r)%2===0,17,UNI((i+r)%2===0));
    k.npc(-7,-3,.4,'film',true,40,CAS(0x6a8a6a));for(const x of[-18,18])treeIn(k.root,x,-10,1.2);
    k.ticks.push(T=>{flag.rotation.y=Math.sin(T*2)*.3});GFIN(k)});

  /* ============ 교사: 학교 축제, 우리 반 교실 카페 부스 ============ */
  W(()=>{const k=IN('teacher_festival',18,13,4.6,0xc8a878,0xf4ecd8,0xb89868,'wood',{pos:[0,6,12],look:[0,1.4,-2]},{hemi:1,sun:.5},0xf4ecd8,{x:-4.6,y:0,z:-.4,yaw:.5});const{B,M,zb}=k;
    /* 가랜드 + 풍선 */
    const gar=[];for(let i=0;i<20;i++){const m=B(.5,.5,.04,PAL[i%8],-8.5+i*.9,4.1-Math.sin(i/19*PI)*.5,zb+.6,{ns:true});m.rotation.z=PI/4;gar.push(m)}
    for(let i=0;i<8;i++)SPH(k,.35,PAL[(i+2)%8],-8+(i%4)*.4+(i>3?16:0)-(i>3?1.2:0),3+(i%2)*.4,zb+1);
    canvasPlane(6,1,600,100,(c,w,h)=>{c.fillStyle='#fff8e0';c.fillRect(0,0,w,h);c.fillStyle='#e8608a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('☕ 2-3 별빛 카페',w/2,h/2+4)},k.root,0,2.7,zb+.15);
    /* 카페 테이블 + 손님 + 서빙하는 학생들 */
    for(let i=0;i<6;i++){const x=-5+(i%3)*4,z=-2+Math.floor(i/3)*3.4;B(1.4,.08,1.4,0xf4f4f6,x,.8,z);B(.12,.8,.12,0xd8d8d8,x,.4,z,{ns:true});B(1.5,.02,1.5,0xe8a8c8,x,.85,z,{ns:true});CYL(k,.12,.1,.25,0xf4f4f6,x+.3,.98,z);for(const s of[-1,1]){B(.6,.45,.6,0xe8d8b8,x+s*1.1,.22,z);k.npcY(x+s*1.1,z,s>0?-PI/2:PI/2,'sit',(i+s)%2===0,(i%3)?16:40,(i%3)?UNI((i+s)%2===0):CAS(PAL[i%8]))}}
    B(5,1,1,0xf4f4f6,3,.5,zb+1.6);B(5.2,.1,1.2,0xe8608a,3,1.05,zb+1.6,{ns:true});
    for(let i=0;i<3;i++)k.npc(1.6+i*1.4,zb+.9,0,i===1?'stir':'idle',i!==1,17,GKOUT(0xf4f4f6,0x2a3a5a,{jacket:null,tie:null}));
    k.npc(0,1.4,PI*.8,'carry',false,17,GKOUT(0xf4f4f6,0x2a3a5a,{skirt:true}));
    k.lamp(0,4,0,0xfff4e0,.9,14);STEAM(k,[[3,1.3,zb+1.6]],3,1.2);
    k.ticks.push(T=>gar.forEach((m,i)=>m.rotation.x=Math.sin(T*2+i)*.2));GFIN(k)});

  /* ============ 상담원: 24시간 위기 상담 전화 (밤) ============ */
  W(()=>{const k=IN('counsel_crisis_line',22,16,5,0x2a3040,0x1e2432,0x3a4050,'tile',{pos:[0,7,14],look:[0,1.5,-2]},{hemi:.4,sun:.05},0x080c18,{x:0,y:0,z:-5,yaw:0});const{B,M,zb}=k;
    canvasPlane(9,1.4,900,140,(c,w,h)=>{c.fillStyle='#0e1a2a';c.fillRect(0,0,w,h);c.fillStyle='#8ae8ff';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('☎ 생명의 전화 · 24시간',w/2,h/2+4)},k.root,0,4,zb+.2);
    /* 창밖 밤 도시 */
    canvasPlane(20,2.4,1400,170,(c,w,h)=>{c.fillStyle='#04060e';c.fillRect(0,0,w,h);for(let i=0;i<30;i++){c.fillStyle='#141a2a';const bh=40+(i*37)%110;c.fillRect(i*48,h-bh,40,bh);c.fillStyle='#f4d86a';for(let j=0;j<4;j++)if((i+j)%3)c.fillRect(i*48+8+(j%2)*16,h-bh+10+Math.floor(j/2)*20,8,10)}c.fillStyle='#fff6d0';c.beginPath();c.arc(w*.85,30,16,0,6.3);c.fill()},k.root,0,2.2,zb+.18);
    /* 칸막이 책상 3×4 + 헤드셋 상담원 + 깜빡이는 전화 */
    const ph=[];for(let r=0;r<3;r++)for(let i=0;i<4;i++){const x=-7.2+i*4.8,z=-3+r*3;B(3,.08,1.2,0xd8d8e0,x,.8,z);B(3,1,.08,0x4a5a7a,x,1.3,z-.6,{ns:true});k.mon(x-.6,1.1,z-.2,0x8ae8ff);const p=glow(.24,.08,.16,0xff4a4a,x+.8,.9,z,k.root);ph.push(p);k.npcY(x,z+.8,PI,(i+r)%2?'typing':'sit',(i+r)%2===0,28+((i*7+r*5)%25),CAS([0x5a6a8a,0x8a6a5a,0x6a8a6a,0x8a8aa8][(i+r)%4]))}
    /* 통화 대기 현황판 */
    const st={t:0};canvasPlane(4,2,400,200,(c,w,h)=>{c.fillStyle='#04080e';c.fillRect(0,0,w,h);c.fillStyle='#8ae8ff';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('오늘 받은 전화',16,40);c.fillStyle='#fff';c.font="bold 70px sans-serif";c.fillText(String(312+Math.floor(st.t/3)),16,120);c.fillStyle='#6aff9a';c.font="24px 'Malgun Gothic',sans-serif";c.fillText('● 대기 '+(2+Math.floor(st.t)%4)+'명',16,170)},k.root,8.4,3.4,zb+.25);const bd=CPS[CPS.length-1];
    k.lamp(0,4.4,0,0xcfe8ff,.8,16);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){bd.run();nr=T+.5}ph.forEach((p,i)=>p.visible=Math.sin(T*5+i*1.9)>.3)});GFIN(k)});

  /* ============ 상담원: 숲 치유 캠프 ============ */
  W(()=>{const k=OUT('counsel_forest',0x6ab85a,'grass',SKY([[0,'#6aaae8'],[.7,'#d8f0f8'],[1,'#f4fff0']]),{pos:[0,6,15],look:[0,1.4,-3]},{x:0,y:0,z:-3.4,yaw:0},{hemi:1.05,sun:.9},0xd8f0f8);const{B,M}=k;
    for(let i=0;i<14;i++)pineIn(k.root,-22+i*3.4,-12-(i%3)*3,1.4+(i%2)*.4,0x2a6a3a,false);for(let i=0;i<8;i++)treeIn(k.root,(i<4?-16:12)+(i%4)*1.8,-2+(i%3)*4,1.1);
    /* 시냇물 */
    const brook=[];for(let i=0;i<16;i++){const m=B(3,.06,1.6,0x6ac8e8,-24+i*3,.05,-7+Math.sin(i*.6)*1.2,{ns:true});brook.push(m)}
    /* 매트 위 둥글게 명상 */
    const N=8;for(let i=0;i<N;i++){const a=i/N*PI*2+PI/2;if(i===2)continue;const x=Math.cos(a)*3.2,z=Math.sin(a)*2.4;B(1,.04,1.6,[0x8ac8a8,0xe8c8a8,0xa8b8e8,0xe8a8b8][i%4],x,.02,z,{ns:true});k.npc(x,z,-a-PI/2,'sit',i%2===0,24+i*6,CAS([0xf4f0e8,0xd8e8d8,0xe8e0f0][i%3],0x8a9a8a),0.06-.5+.5)}
    /* 햇살 기둥 + 나비 */
    const sun=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,14),new THREE.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));m.position.set(-6+i*4,6,-4+i);m.rotation.z=.3;k.root.add(m);sun.push(m)}
    const bf=[];for(let i=0;i<6;i++){const g=grp(k.root,0,2,0);const w1=B0({B:(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,g,o)},.3,.02,.2,[0xf4d83a,0xe8a8c8,0x8ac8ff][i%3],-.15,0,0);const w2=box(.3,.02,.2,[0xf4d83a,0xe8a8c8,0x8ac8ff][i%3],.15,0,0,g,{ns:true});bf.push([g,w1,w2,i])}
    canvasPlane(3.6,.8,360,80,(c,w,h)=>{c.fillStyle='#5a3a1a';c.fillRect(0,0,w,h);c.fillStyle='#f4e8c8';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🌿 마음 쉼 숲 캠프',w/2,h/2)},k.root,-6,1.6,-1);B(.12,1.6,.12,0x5a3a1a,-6,.8,-1.1,{ns:true});
    k.ticks.push(T=>{brook.forEach((m,i)=>m.material.color&&(m.position.y=.05+Math.sin(T*2+i)*.01));sun.forEach((m,i)=>m.material.opacity=.1+.05*Math.sin(T*.7+i));bf.forEach(([g,a,b,i])=>{g.position.set(Math.sin(T*.5+i)*6,1.6+Math.sin(T*1.3+i)*.6,Math.cos(T*.4+i*2)*3-1);const f=Math.sin(T*14+i)*.8;if(a)a.rotation.z=f;b.rotation.z=-f})});GFIN(k)});

  /* ============ 요리 3: 파인다이닝 저녁 서비스 러시 ============ */
  W(()=>{const k=IN('cook_service_rush',22,14,5,0x9a9aa2,0xe8e8ec,0x6a6a72,'tile',{pos:[0,6.4,13],look:[0,1.6,-2]},{hemi:.85,sun:.3},0xe8e8ec,{x:0,y:0,z:-.6,yaw:PI});const{B,M,zb}=k;
    /* 스테인리스 화구 줄 + 불꽃 */
    B(18,1,1.6,0xb8bcc4,0,.5,zb+1.4);B(18,2,.2,0xc8ccd4,0,3,zb+.4,{ns:true});const flames=[];
    for(let i=0;i<6;i++){const x=-7.5+i*3;CYL(k,.5,.5,.2,0x2a2a2a,x,1.1,zb+1.4);const f=glow(.5,.9,.5,[0xff7a1a,0xffb02a][i%2],x,1.65,zb+1.3,k.root);flames.push(f);const fl=new THREE.PointLight(0xff8a3a,.6,4);fl.position.set(x,2,zb+1.6);k.root.add(fl);flames.push(fl);B(.9,.2,.9,0x3a3a3a,x+.1,1.3,zb+1.2)}
    STEAM(k,[[-6,1.6,zb+1.2],[0,1.6,zb+1.2],[6,1.6,zb+1.2]],3,1.6);
    /* 패스(음식 내보내는 선반) + 접시 + 주문표 */
    B(12,1,1,0xd8dce0,0,.5,0);B(12,.06,1.2,0xf4f4f6,0,1.03,0,{ns:true});glow(12,.1,.6,0xffe0a0,0,2.6,0,k.root);for(const x of[-5.9,5.9])B(.1,1.56,.1,0x8a8e98,x,1.84,0,{ns:true});   // 보온등 받침 기둥
    for(let i=0;i<7;i++){CYL(k,.32,.28,.06,0xf8f8fa,-5+i*1.6,1.1,0);SPH(k,.14,PAL[(i+2)%8],-5+i*1.6,1.22,0)}
    const tk=[];for(let i=0;i<8;i++){const t=B(.4,.5,.02,0xfff8e0,-5.6+i*1.5,2.2,-.5,{ns:true});tk.push(t)}
    for(let i=0;i<5;i++)k.npc(-6+i*3,zb+2.6,PI,i===2?'stir':(i%2?'stir':'idle'),i!==1,24+i*5,CHEF());
    k.npc(-3,1.4,0,'carry',false,26,GKSUIT(0x14141a));k.npc(3,1.6,0,'carry',true,30,GKSUIT(0x14141a));
    k.lamp(0,4.4,0,0xfff4e0,1,16);
    k.ticks.push(T=>{flames.forEach((f,i)=>{if(f.isLight)f.intensity=.4+.5*Math.abs(Math.sin(T*9+i));else f.scale.set(1,.5+.9*Math.abs(Math.sin(T*7+i*2)),1)});tk.forEach((t,i)=>t.rotation.z=Math.sin(T*3+i)*.08)});GFIN(k)});

  /* ============ 요리 3: 오마카세 카운터 ============ */
  W(()=>{const k=IN('cook_omakase',16,11,4.2,0x4a3a2a,0x2a2018,0x6a5a42,'wood',{pos:[0,5,9.4],look:[0,1.4,-1.6]},{hemi:.5,sun:.1},0x0e0a06,{x:0,y:0,z:-2.6,yaw:0});const{B,M,zb}=k;
    /* 히노키 카운터 + 조명 */
    B(12,1,1.4,0xe8d4a8,0,.5,-1);B(12.4,.1,1.6,0xf0dcb0,0,1.05,-1,{ns:true});
    const ls=[];for(let i=0;i<5;i++){B(.04,1.4,.04,0x2a2a2a,-4+i*2,3.5,-1,{ns:true});const g=glow(.5,.3,.5,0xffe0a0,-4+i*2,2.7,-1,k.root);ls.push(g);const l=new THREE.PointLight(0xffd8a0,.5,4);l.position.set(-4+i*2,2.5,-1);k.root.add(l)}
    /* 도마 + 생선 + 초밥 접시 */
    B(2.6,.08,.9,0xe0c898,0,1.12,-1.9,{ns:true});const fish=grp(k.root,-.4,1.22,-1.9);Bx(fish)(1.2,.18,.36,0xc8d0d8,0,0,0);Bx(fish)(.3,.3,.06,0xa8b0b8,-.7,.04,0);
    for(let i=0;i<6;i++){const x=-5+i*2;B(1,.04,.5,0x1a1a1a,x,1.12,-.6,{ns:true});for(let j=0;j<3;j++){B(.22,.1,.12,0xf8f8f0,x-.3+j*.3,1.19,-.6,{ns:true});B(.24,.05,.13,[0xf47a5a,0xf4a88a,0xe8e8e0][j],x-.3+j*.3,1.26,-.6,{ns:true})}}
    /* 손님 6명 (카운터 앞) */
    for(let i=0;i<6;i++){B(.6,.8,.6,0x3a2418,-5+i*2,.4,.6);k.npcY(-5+i*2,.6,PI,i%3===1?'film':'sit',i%2===0,30+i*6,GKSUIT([0x2a2a3a,0x5a3a2a,0xe8e0d8][i%3]),.26)}
    /* 뒤쪽 술병 선반 + 노렌 */
    for(let r=0;r<2;r++)for(let i=0;i<10;i++)CYL(k,.12,.14,.6,[0x2a6a3a,0xe8e8e0,0x6a3a1a][i%3],-4.5+i,2+r*.9,zb+.4);B(10,.06,.4,0x5a3a22,0,1.65,zb+.4,{ns:true});B(10,.06,.4,0x5a3a22,0,2.55,zb+.4,{ns:true});
    canvasPlane(3,1,300,100,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);c.fillStyle='#f4ecd8';c.font="bold 52px serif";c.textAlign='center';c.textBaseline='middle';c.fillText('鮨 · 새봄',w/2,h/2)},k.root,0,3.5,zb+.2);
    k.ticks.push(T=>{fish.position.x=-.4+Math.sin(T*2)*.06;ls.forEach((g,i)=>g.scale.setScalar(1+.03*Math.sin(T*2+i)))});GFIN(k)});

  /* ============ 교주 4: 폐항구 마약 거래 (밤) ============ */
  W(()=>{const k=OUT('cult_drug_deal',0x2a2a30,'asphalt',SKY([[0,'#020204'],[.8,'#0a0a14'],[1,'#1a1420']],true),{pos:[3,6,15],look:[0,1.6,-3]},{x:-2.6,y:0,z:-1.4,yaw:-.3},{hemi:.4,sun:.06},0x020204);const{B,M}=k;
    B(.2,7,.2,0x2a2a2a,-1,3.5,-4.4,{ns:true});B(1.6,.2,.4,0x2a2a2a,-.3,7,-4.4,{ns:true});glow(.8,.12,.3,0xffa84a,.3,6.85,-4.4,k.root);const sod=new THREE.SpotLight(0xffa84a,2.6,14,.7,.5);sod.position.set(.3,6.8,-4.2);sod.target.position.set(0,0,-2);k.root.add(sod);k.root.add(sod.target);
    /* 녹슨 컨테이너 + 크레인 실루엣 */
    for(let i=0;i<6;i++)B(6,2.6,2.4,[0x5a2a1a,0x2a3a4a,0x3a3a2a][i%3],-16+(i%3)*6.2,1.3+(i>2?2.6:0),-9);B(.8,16,.8,0x1a1a1e,12,8,-14);B(14,.8,.8,0x1a1a1e,6,15.6,-14);
    const water=k.M(new THREE.BoxGeometry(120,.1,30),0x04060c,0,.02,-30,0x02030a);
    /* 차 두 대가 마주 보고 전조등을 켠다 */
    const cars=[];for(const [x,ry] of[[-6.6,PI/2],[6.6,-PI/2]]){const g=grp(k.root,x,0,-2),b=Bx(g);b(4.4,1.2,2,0x0a0a0e,0,.9,0);b(2.4,.8,1.8,0x0a0a0e,-.3,1.8,0);for(const [wx,wz] of[[-1.4,-1],[-1.4,1],[1.4,-1],[1.4,1]])b(.7,.7,.3,0x050505,wx,.35,wz);glow(.1,.3,1.6,0xfff4d0,2.22,1,0,g);g.rotation.y=ry;cars.push(g);
      const beam=new THREE.Mesh(new THREE.ConeGeometry(1.8,7,14,1,true),new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:.08,depthWrite:false,side:THREE.DoubleSide}));beam.rotation.z=x<0?PI/2:-PI/2;beam.position.set(x+(x<0?5.6:-5.6),1,-2);k.root.add(beam)}
    /* 가운데 탁자: 열린 가방 속 돈다발 / 하얀 꾸러미 */
    B(3.2,.9,1.4,0x2a2a2a,0,.45,-2);const bagA=grp(k.root,-.8,.9,-2);Bx(bagA)(1.2,.4,.8,0x14141a,0,.2,0);for(let i=0;i<6;i++)Bx(bagA)(.34,.12,.2,0x5a9a4a,-.4+(i%3)*.4,.44+Math.floor(i/3)*.12,-.15+(i%2)*.3,{ns:true});
    const bagB=grp(k.root,.8,.9,-2);Bx(bagB)(1.2,.4,.8,0x14141a,0,.2,0);for(let i=0;i<6;i++)Bx(bagB)(.34,.16,.24,0xf4f4f0,-.4+(i%3)*.4,.46+Math.floor(i/3)*.14,-.15+(i%2)*.3,{ns:true});
    /* 교단 쪽 경호원(흰 옷) vs 거래 상대(검은 옷), 손전등 */
    for(let i=0;i<3;i++)k.npc(-4.4+i*.4,-3.6+i*1.4,PI/2,'idle',true,30+i*4,GKOUT(0xf2f2f2,0xf2f2f2,{}));
    for(let i=0;i<4;i++)k.npc(3.4+(i%2)*.8,-3.8+i*1.2,-PI/2,'idle',true,34+i*3,BLACK());
    const torch=[];for(const [x,z] of[[-4,-4.6],[4.2,-.6]]){const l=new THREE.SpotLight(0xfff0c0,1.6,14,.35,.6);l.position.set(x,1.6,z);k.root.add(l);k.root.add(l.target);l.target.position.set(0,.9,-2);torch.push(l)}
    const red=k.lamp(0,4,-2,0xa80a1a,.8,12);
    canvasPlane(5,.8,500,80,(c,w,h)=>{c.fillStyle='rgba(10,0,4,.9)';c.fillRect(0,0,w,h);c.fillStyle='#ff3a4a';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('교단 비자금 · 새벽 3시 폐항구',w/2,h/2)},k.root,0,5.2,-7.6);
    k.ticks.push(T=>{torch.forEach((l,i)=>{l.target.position.set(Math.sin(T*.8+i*2)*1.2,.9,-2+Math.cos(T*.6+i)*.6)});red.intensity=.6+.3*Math.sin(T*1.3)});GFIN(k)});

  /* ============ 교주 4: 지하 광신 의식 ============ */
  W(()=>{const k=IN('cult_dark_rite',26,20,9,0x1a0a10,0x12060a,0x2a0a14,'tile',{pos:[0,7,17],look:[0,3,-4]},{hemi:.18,sun:.02},0x040102,{x:0,y:1.6,z:-6,yaw:0});const{B,M,zb}=k;
    /* 거대한 눈 문양 */
    const st={t:0};canvasPlane(10,6,800,480,(c,w,h)=>{c.fillStyle='#0a0204';c.fillRect(0,0,w,h);c.strokeStyle='#c81a2a';c.lineWidth=10;c.beginPath();c.moveTo(60,h/2);c.quadraticCurveTo(w/2,-40,w-60,h/2);c.quadraticCurveTo(w/2,h+40,60,h/2);c.stroke();const pr=60+Math.sin(st.t*1.5)*8;c.fillStyle='#c81a2a';c.beginPath();c.arc(w/2,h/2,pr+30,0,PI*2);c.fill();c.fillStyle='#000';c.beginPath();c.arc(w/2,h/2,pr,0,PI*2);c.fill();
      c.strokeStyle='rgba(200,26,42,.5)';c.lineWidth=3;for(let i=0;i<24;i++){const a=i/24*PI*2+st.t*.1;c.beginPath();c.moveTo(w/2+Math.cos(a)*(pr+50),h/2+Math.sin(a)*(pr+50));c.lineTo(w/2+Math.cos(a)*(pr+130),h/2+Math.sin(a)*(pr+130));c.stroke()}},k.root,0,6,zb+.3);const eye=CPS[CPS.length-1];
    /* 제단 + 헌금 궤짝 (돈이 넘친다) */
    B(8,1.6,4,0x2a0a10,0,.8,zb+3.6);B(8.2,.06,4.2,0x8a0a1a,0,1.63,zb+3.6,{ns:true});
    const chest=grp(k.root,-3,1.6,zb+4.6),cb=Bx(chest);cb(1.6,.9,1,0x6a3a1a,0,.45,0);for(let i=0;i<10;i++)cb(.4,.1,.22,0x5a9a4a,-.6+(i%4)*.4,.95+Math.floor(i/4)*.1,-.3+(i%3)*.25,{ns:true});cb(.4,.4,.4,0xd8b84a,.5,1.05,.2,{ns:true});
    CANDLES(k,Array.from({length:22},(_,i)=>{const a=i/22*PI;return [Math.cos(a)*9,0,zb+5+Math.sin(a)*5]}));
    /* 붉은 두건을 쓴 신도들이 엎드리고, 앞줄은 무릎 꿇는다 */
    for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=-7+i*2,z=-1+r*2.2;k.npcY(x,z,PI,r<2?'sit':'idle',(i+r)%2===0,20+((i*7+r*11)%50),ROBE([0x5a0a14,0x3a0a10,0x2a0a0e][(i+r)%3]),r<2?-.3:0)}
    for(let i=0;i<4;i++)k.npcY(-6+i*4+(i>1?0:0),zb+5.4,0,'idle',true,40+i*3,ROBE(0x14141a),1.6);
    const red=k.lamp(0,6,zb+4,0xc81a2a,1.6,24);const smoke=[];for(let i=0;i<10;i++)smoke.push(SPH(k,1.2,0x3a0a14,-8+i*1.8,.6,-2+(i%3)*2,0,.25));
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){eye.run();nr=T+.12}red.intensity=1.2+.6*Math.abs(Math.sin(T*1.6));smoke.forEach((s,i)=>{s.position.y=.6+Math.sin(T*.4+i)*.4})});GFIN(k)});

  /* ============ 교주 5: 산속 교단 요새 ============ */
  W(()=>{const k=OUT('cult_compound',0x4a5a3a,'grass',SKY([[0,'#1a1424'],[.6,'#5a3a4a'],[1,'#a86a5a']]),{pos:[0,13,28],look:[0,5,-6]},{x:0,y:2.6,z:-4,yaw:0},{hemi:.45,sun:.25},0x2a1a24);const{B,M}=k;
    for(let i=0;i<5;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(16+i*3,14+i*2,5),new THREE.MeshLambertMaterial({color:[0x2a3424,0x323c2a,0x2a2e24,0x3a3a2e,0x24281e][i]}));h.position.set(-40+i*20,6,-44);k.root.add(h)}
    /* 높은 담장 + 철조망 + 감시탑 */
    for(const [x,z,w,d] of[[0,-16,40,1],[-20,0,1,32],[20,0,1,32]])B(w,6,d,0x6a6460,x,3,z);for(let i=0;i<20;i++)B(.06,.6,.06,0x3a3a3a,-19+i*2,6.3,-16,{ns:true});
    const sls=[],bms=[];for(const [x,z] of[[-20,-16],[20,-16],[-20,14],[20,14]]){B(2,10,2,0x4a4440,x,5,z);B(3,1.4,3,0x3a3430,x,10.6,z);const sl=new THREE.SpotLight(0xfff0c0,2,40,.3,.4);sl.position.set(x,10.6,z);k.root.add(sl);k.root.add(sl.target);sls.push([sl,x,z]);const bm=new THREE.Mesh(new THREE.ConeGeometry(2.6,20,14,1,true),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide}));k.root.add(bm);bms.push(bm)}
    /* 본관 + 내 거대한 조각상 */
    B(16,9,7,0xe8e0d4,0,4.5,-11);B(17,.8,8,0x8a0a1a,0,9.4,-11,{ns:true});
    const stat=grp(k.root,0,9.8,-11),sb=Bx(stat);sb(2,1,1.4,0xd8b84a,0,.5,0);sb(1.6,4,1,0xd8b84a,0,3,0);sb(1.2,1.2,1.2,0xd8b84a,0,5.6,0);sb(3.6,.6,.6,0xd8b84a,0,4.4,0);glow(.6,.15,.1,0xff2a2a,0,5.7,.62,stat);
    /* 단상 위의 나 + 경호원 */
    B(8,2.6,3,0xe8e0d4,0,1.3,-4.4);B(8.2,.06,3.2,0x8a0a1a,0,2.63,-4.4,{ns:true});for(const x of[-3,3])k.npc(x,-4.8,0,'idle',true,34,BLACK(),2.6);
    /* 밭에서 일하는 신도들 (회색 옷), 줄 맞춰 모인 신도들 */
    for(let r=0;r<3;r++)for(let i=0;i<10;i++)k.npc(-13+i*2.9,2+r*2.4,PI,(i+r)%4===0?'water':'idle',(i+r)%2===0,18+((i*9+r*13)%55),GKOUT(0x9a9a92,0x8a8a82,{}));
    for(let i=0;i<8;i++){B(2.6,.08,6,0x5a3a1a,-17+(i%2)*2.4,.05,9-Math.floor(i/2)*0,{ns:true})}for(let i=0;i<4;i++)k.npc(-16.6+(i%2)*2,8+i,0,'feed',i%2===0,40+i*8,GKOUT(0x9a9a92,0x8a8a82,{}));
    for(let i=0;i<4;i++)k.npc(16-(i%2)*1.6,-8+i*3,-PI/2,'idle',true,30+i*2,BLACK());
    canvasPlane(9,1,900,100,(c,w,h)=>{c.fillStyle='#2a0a10';c.fillRect(0,0,w,h);c.fillStyle='#f4d8a0';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('새빛 성지 — 외부인 출입 금지',w/2,h/2+3)},k.root,0,7.4,-7.4);
    k.ticks.push(T=>{sls.forEach(([sl,x,z],i)=>{const tx=Math.sin(T*.4+i*1.7)*14,tz=Math.cos(T*.35+i)*10;sl.target.position.set(tx,0,tz);const bm=bms[i];bm.position.set((x+tx)/2,5.3,(z+tz)/2);bm.lookAt(tx+k.root.position.x,0,tz);bm.rotateX(-PI/2)});stat.rotation.y=Math.sin(T*.2)*.05});GFIN(k)});

  /* ============ 교주 5: 지하 금고와 황금 옥좌 ============ */
  W(()=>{const k=IN('cult_vault',24,18,8,0x2a2418,0x1a160e,0x3a3020,'concrete',{pos:[0,6.6,15],look:[0,2.6,-4]},{hemi:.25,sun:.04},0x060402,{x:0,y:1.6,z:-5.8,yaw:0});const{B,M,zb}=k;
    /* 원형 금고문 */
    const door=grp(k.root,-8,3.4,zb+.6);const dm=new THREE.Mesh(new THREE.CylinderGeometry(2.8,2.8,.6,32),new THREE.MeshLambertMaterial({color:0x8a8a92,emissive:0x1a1a1a}));dm.rotation.x=PI/2;door.add(dm);const wheel=grp(door,0,0,.4);for(let i=0;i<3;i++){const s=box(3,.2,.2,0xd8b84a,0,0,0,wheel,{ns:true});s.rotation.z=i*PI/3}
    /* 돈다발 더미 · 금괴 피라미드 */
    for(let i=0;i<40;i++)B(.6,.25,.32,0x5a9a4a,-9+(i%8)*.66,.13+Math.floor(i/8)*.26,zb+3.2+(i%3)*.4,{ns:true});
    const gold=[];for(let r=0;r<4;r++)for(let i=0;i<5-r;i++){const g=B(.7,.3,.4,0xf4c83a,7+i*.74+r*.37,.15+r*.3,zb+3.4,{ns:true});g.material=new THREE.MeshLambertMaterial({color:0xf4c83a,emissive:0x5a3a00});gold.push(g)}
    /* 하얀 꾸러미 상자 · 장부 */
    for(let i=0;i<6;i++){B(1.2,.8,.9,0x6a5a3a,6+(i%3)*1.3,.4+Math.floor(i/3)*.8,zb+6.2);B(.4,.2,.3,0xf4f4f0,6+(i%3)*1.3,.9+Math.floor(i/3)*.8,zb+6.2,{ns:true})}
    B(1.4,.9,.9,0x3a2418,-5,.45,zb+6.4);B(.8,.1,.6,0x8a0a1a,-5,.95,zb+6.4,{ns:true});
    /* 황금 옥좌 + 붉은 융단 */
    B(6,1.6,3,0x3a2a14,0,.8,zb+2.4);B(2.6,.8,1.6,0xd8b84a,0,2,zb+2.4);B(2.8,4,.4,0xd8b84a,0,4,zb+1.6);B(.5,1.4,1.6,0xd8b84a,-1.4,2.6,zb+2.4);B(.5,1.4,1.6,0xd8b84a,1.4,2.6,zb+2.4);glow(.8,.8,.1,0xff2a2a,0,5.4,zb+1.84,k.root);
    B(2.4,.04,12,0x8a0a1a,0,.02,0,{ns:true});
    /* 엎드린 간부들, 문 지키는 경호원 */
    for(let i=0;i<6;i++)k.npcY((i%2?1.8:-1.8),-1+Math.floor(i/2)*2.2,PI,'sit',i%2===0,40+i*5,ROBE(0x5a0a14),-.3);
    for(let i=0;i<4;i++)k.npc(-10+i*.6+(i>1?18:0),2+i,i>1?-PI/2:PI/2,'idle',true,32,BLACK());
    const lamps=[];for(const x of[-6,6]){const l=new THREE.PointLight(0xffb84a,1.4,14);l.position.set(x,4,zb+3);k.root.add(l);lamps.push(l)}
    canvasPlane(6,.8,600,80,(c,w,h)=>{c.fillStyle='rgba(20,10,0,.9)';c.fillRect(0,0,w,h);c.fillStyle='#d8b84a';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('신도들의 헌금 · 장부에 없는 돈',w/2,h/2)},k.root,0,7,zb+.3);
    k.ticks.push(T=>{wheel.rotation.z=T*.4;lamps.forEach((l,i)=>l.intensity=1.2+.4*Math.sin(T*3+i*2));gold.forEach((g,i)=>g.material.emissive.setHex(Math.sin(T*2+i)>.6?0x8a6a10:0x5a3a00))});GFIN(k)});

  try{Object.assign(PLACE_N,{rap_mv_garage:'뮤직비디오 촬영',rap_club_show:'힙합 클럽 공연',piano_competition:'국제 콩쿠르 결선',piano_cathedral:'대성당 독주회',teacher_field_trip:'수학여행 인솔',teacher_festival:'학교 축제 반 부스',counsel_crisis_line:'24시간 위기 상담 전화',counsel_forest:'숲 치유 캠프',cook_service_rush:'파인다이닝 저녁 서비스',cook_omakase:'오마카세 카운터',cult_drug_deal:'폐항구 비밀 거래',cult_dark_rite:'지하 광신 의식',cult_compound:'산속 교단 요새',cult_vault:'지하 금고와 옥좌'})}catch(e){}
})();
