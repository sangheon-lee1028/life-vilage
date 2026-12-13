/* ===== 🏥 의료 직업 3·4·5단계 전용 장면 (직업마다 다르게) =====
 *            3단계                       4단계 (거창)                       5단계 (거창)
 * 정신과   psy_group 집단 상담          psy_keynote 세계 학회 기조강연       psy_center_open 국립 마음건강센터 개관
 * 치과     dent_ribbon 개원 첫날         dent_network 전국 네트워크 출범      (med_chief_party 치과병원장 취임 — 따로 있음)
 * 한의사   hanb_acupuncture 침 치료실    hanb_decoction 대형 탕전실           hanb_signboard 한방병원 현판식
 * 수의사   vet_farmcall 농장 왕진        vet_wildrelease 독수리 방사          vet_rescue_open 동물 메디컬 그룹 본원 개관
 * 약사     pharm_night 심야 약국         pharm_100th 체인 100호점 오픈        pharm_launch 신약 발표회
 * 간호사   nurse_nicu 신생아 집중치료실   nurse_field 재난 현장 야전 병원      nurse_pinning 나이팅게일 선서식 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const COAT=(c)=>GKOUT(0xdfe8f0,c||0x2a3a5a,{jacket:0xf8f8fa,tie:0x3a6ae8});
  const SCRUB=(c)=>GKOUT(c,c,{});
  const NURSE=()=>GKOUT(0xcfe8f0,0xcfe8f0,{shoe:0xf4f4f6});
  const WHITE=()=>GKOUT(0xf8f8fa,0xf8f8fa,{shoe:0xf4f4f6});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const SUIT=(c)=>GKSUIT(c);
  const HANBOK=(c)=>GKOUT(c,0xf4ead8,{});
  const RANGER=()=>GKOUT(0x5a6a3a,0x4a4a32,{cap:0x5a6a3a});
  const RESCUE=()=>GKOUT(0xe8802a,0x2a2a3a,{jacket:0xe8802a});
  /* 실내: GK 키트 */
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];return k};
  /* 실외: 땅 + 하늘 그림 + 등록 */
  const OUT=(key,gc,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,90,70,gc,0);
    if(sky)canvasPlane(320,170,640,340,sky,root,0,40,-62).material.fog=false;
    const o=regScene(key,{root,cx,spots:{stand:spot,sit:spot},cam,env:env||{hemi:1,sun:.9},bg:bgc||0xcfe4f8});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),y});
    k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};
    k.sign=(text,x,y,z,w,h,fg,bgc)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bgc||'#f4f4f6';c.fillRect(0,0,cw,ch);c.fillStyle=fg||'#222';c.font=`bold ${Math.round(ch*.52)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+2)},root,x,y,z);
    return k};
  const SKY=(stops,clouds)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);if(clouds){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){c.beginPath();c.arc((i*97)%w,h*.25+((i*41)%60),24+(i%3)*10,0,PI*2);c.fill()}}};
  const DAY=SKY([[0,'#4a8ad8'],[.7,'#cfe4f8'],[1,'#fff4e0']],true);
  const NIGHT=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#060a1a');g.addColorStop(1,'#1a2440');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<70;i++)c.fillRect((i*137)%w,(i*71)%(h*.8),2,2);c.fillStyle='#fff6d0';c.beginPath();c.arc(w*.8,h*.2,22,0,PI*2);c.fill()};
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bg||'#1a5a8a';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.46)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z,ry);
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  /* 김(증기): 점에서 피어올라 사라지는 반투명 구 */
  const STEAM=(k,pts,n,hgt)=>{const s=[];pts.forEach(([x,y,z],j)=>{for(let i=0;i<(n||4);i++){const m=SPH(k,.35,0xffffff,x,y,z,0x222222,.35);s.push([m,x,y,z,i/(n||4)+j*.13])}});
    k.ticks.push(T=>s.forEach(([m,x,y,z,o])=>{const u=(T*.35+o)%1;m.position.set(x+Math.sin(T+o*9)*.2,y+u*(hgt||2.4),z);m.scale.setScalar(.5+u*1.4);m.material.opacity=.6*(1-u)}))};
  /* 풍선 아치 */
  const ARCH=(k,x,z,w,h,pal)=>{const bs=[];for(let i=0;i<=22;i++){const a=PI*i/22;bs.push(SPH(k,.42,(pal||PAL)[i%(pal||PAL).length],x-Math.cos(a)*w/2,Math.sin(a)*h+.3,z))}k.ticks.push(T=>bs.forEach((b,i)=>b.scale.setScalar(1+.05*Math.sin(T*2+i))))};
  /* 화환 */
  const WREATH=(k,x,z,c,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(.08,2.4,.08,0xcfcfd8,0,1.2,0,{ns:true});b(1.4,1.4,.3,c,0,3,0);b(1.1,1.1,.1,0xfff4e0,0,3,.2,{ns:true});b(.3,1.4,.04,0xf4f4f6,0,1.8,.16,{ns:true});if(ry)g.rotation.y=ry};
  const SPOT=(k,x,y,z,c,op)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.12,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};

  /* ============ 정신과 3: 집단 상담 — 햇살 드는 방, 동그랗게 둘러앉은 사람들 ============ */
  try{(function(){
    const k=IN('psy_group',16,12,5,0xc8a878,0xf4ead8,0xd8c4a4,'wood',{pos:[0,6,11],look:[0,1.2,-1]},{hemi:1,sun:.6},0xf4ead8,{x:0,y:0,z:-3.4,yaw:0});const{B,M,zb}=k;
    for(let i=0;i<3;i++)k.win(-5+i*5,2.8,zb+.1,3.2,2.6,0xfff0c0);
    const sun=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,7),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));m.position.set(-5+i*5,2,zb+2.6);m.rotation.x=-.5;k.root.add(m);sun.push(m)}
    CYL(k,3.2,3.2,.03,0x8ab8a8,0,.02,0);CYL(k,2.4,2.4,.035,0xc8e0d4,0,.03,0);
    const N=8;for(let i=0;i<N;i++){const a=i/N*PI*2+PI/2,x=Math.cos(a)*2.6,z=Math.sin(a)*2.6;if(i===2)continue;B(.7,.5,.7,0x7a5a3a,x,.25,z);B(.7,.6,.1,0x7a5a3a,x+Math.cos(a)*.32,.8,z+Math.sin(a)*.32);k.npc(x,z,-a-PI/2,'sit',i%2===0,24+i*6,CAS(PAL[i%8],[0x3a4a6a,0x5a4a3a,0x2a2a3a][i%3]))}
    B(.9,.5,.5,0x6a4a2a,0,.25,0);B(.3,.2,.3,0xf4f4f6,0,.6,0);M(new THREE.CylinderGeometry(.18,.14,.3,10),0xc8e8f4,.3,.65,.1);
    k.sign('오늘의 마음 나누기 🌱',0,4.55,zb+.22,5,.6,'#3a5a4a','#f4f8f0');
    k.plant(-6.5,zb+1,1.4);k.plant(6.5,zb+1,1.4);k.plant(-6.5,3.5,1.1);k.shelf(6.6,1,2.4,2.4,4,-PI/2);
    k.lamp(0,4.4,0,0xfff0d0,.9,12);
    k.ticks.push(T=>sun.forEach((m,i)=>m.material.opacity=.11+.04*Math.sin(T*.8+i)));GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 정신과 4: 세계 정신의학 학회 기조강연 (거창) ============ */
  try{(function(){
    const k=IN('psy_keynote',32,22,11,0x1a1e2a,0x14182a,0x20263a,'tile',{pos:[0,7,20],look:[0,4,-4]},{hemi:.45,sun:.1},0x080a14,{x:0,y:1.2,z:-6,yaw:0});const{B,M,zb}=k;
    B(22,1.2,7,0x2a2e40,0,.6,zb+4);B(22.4,.08,7.4,0x6a3ae8,0,1.22,zb+4,{ns:true});
    const st={t:0};canvasPlane(20,8,1400,560,(c,w,h)=>{c.fillStyle='#04081a';c.fillRect(0,0,w,h);
      c.strokeStyle='rgba(120,160,255,.6)';c.lineWidth=3;const cx2=w*.32,cy=h*.5;c.beginPath();c.ellipse(cx2,cy,w*.2,h*.36,0,0,PI*2);c.stroke();c.beginPath();c.moveTo(cx2,cy-h*.36);c.bezierCurveTo(cx2-30,cy-40,cx2+30,cy+40,cx2,cy+h*.36);c.stroke();
      for(let i=0;i<40;i++){const a=i*2.4,r=(i%7)/7,x=cx2+Math.cos(a)*w*.17*r,y=cy+Math.sin(a)*h*.3*r,on=Math.sin(st.t*3+i)>.2;c.fillStyle=on?'#ffe08a':'#6a8aff';c.beginPath();c.arc(x,y,on?9:5,0,PI*2);c.fill();if(i>0&&i%3===0){c.strokeStyle='rgba(255,224,138,'+(on?.6:.15)+')';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(cx2+Math.cos(a-2.4)*w*.17*((i-1)%7)/7,cy+Math.sin(a-2.4)*h*.3*((i-1)%7)/7);c.stroke()}}
      c.fillStyle='#fff';c.font="bold 54px 'Malgun Gothic',sans-serif";c.fillText('마음은 회복된다',w*.58,h*.36);c.font="32px 'Malgun Gothic',sans-serif";c.fillStyle='#b8c8ff';c.fillText('— 30년 임상 연구가 보여 준 것',w*.58,h*.5);
      c.fillStyle='#6a3ae8';for(let i=0;i<5;i++){const bh=40+((i*53+st.t*20)%120);c.fillRect(w*.6+i*60,h*.9-bh,40,bh)}},k.root,0,6.4,zb+.5);const scr=CPS[CPS.length-1];
    B(20.8,8.8,.3,0x0a0c18,0,6.4,zb+.35,{ns:true});
    BAN(k,'세계 정신의학 학회 · 기조강연',0,10.8,zb+.6,16,1.2,'#14183a','#fff','#8a6aff');
    B(1.6,1.4,1,0x3a3a4a,3.4,1.9,zb+5.6);B(1.8,.1,1.2,0x8a6aff,3.4,2.65,zb+5.6,{ns:true});
    for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=-12+i*3,z=2+r*2.6,y=r*.4;B(1.6,.5+y,1,0x3a2a5a,x,(.5+y)/2,z,{ns:true});if((i+r)%2===0||r<2)k.npc(x,z,PI,(i+r)%5===0?'typing':'sit',(i+r)%2===0,30+((i*7+r*5)%35),SUIT([0x2a2a3a,0x3a3a5a,0x5a2a3a,0x2a4a5a][(i+r)%4]))}
    const beams=[];for(const x of[-8,0,8])beams.push(SPOT(k,x,10,zb+5,0xcfc8ff,.1));
    k.lamp(0,9,zb+6,0xb8a8ff,1.4,22);k.lamp(0,4,6,0x6a6aff,.4,16);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){scr.run();nr=T+.08}beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i*2)*.25;b.material.opacity=.07+.05*Math.sin(T+i)})});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 정신과 5: 국립 마음건강센터 개관식 (거창, 야외) ============ */
  try{(function(){
    const k=OUT('psy_center_open',0xa8b890,DAY,{pos:[0,7,20],look:[0,4,-6]},{x:0,y:.5,z:-4,yaw:0});const{B,M}=k;
    B(40,.06,16,0xc9c3b4,0,.03,-2,{ns:true});
    B(30,12,4,0xdfeaf2,0,6,-16);for(let r=0;r<3;r++)for(let i=0;i<9;i++)B(2.6,2.8,.1,0x8ac8e8,-12+i*3,2.4+r*3.6,-13.9,{ns:true});
    B(8,4,.2,0x6ac8a8,0,2,-13.8,{ns:true});BAN(k,'국립 마음건강센터',0,11,-13.8,16,1.8,'#2a7a6a','#fff','#f4f4f6');
    const leaf=grp(k.root,0,8.6,-13.7),lb=Bx(leaf);lb(1.2,1.8,.1,0x6ae8a8,-.5,0,0,{ns:true});lb(1.2,1.8,.1,0x3ab888,.5,0,0,{ns:true});
    B(6,.5,3,0xe8e4dc,0,.25,-4.4);B(6.2,.04,3.2,0x8a1a2a,0,.52,-4.4,{ns:true});
    const tape=B(12,.18,.06,0xe8403a,0,1.6,-2.6,{ns:true});for(const x of[-6.2,6.2]){B(.12,1.7,.12,0xe8c25a,x,.85,-2.6,{ns:true});SPH(k,.18,0xe8c25a,x,1.75,-2.6)}
    const bow=SPH(k,.35,0xe8403a,0,1.6,-2.5);
    [[-3,0],[-1.5,0],[1.5,0],[3,0]].forEach(([x],i)=>k.npc(x,-3.3,0,'wave',i%2===0,48+i*6,SUIT([0x2a2a3a,0x3a3a5a,0x2a4a5a,0x5a2a3a][i])));
    ARCH(k,0,-6,14,7,[0x6ae8a8,0xf4f4f6,0x3a8ae8,0xf4d83a]);
    for(let i=0;i<6;i++){WREATH(k,-15+i*1.6,-6+i*.9,PAL[i%8],.3);WREATH(k,15-i*1.6,-6+i*.9,PAL[(i+3)%8],-.3)}
    for(let i=0;i<10;i++)k.npc(-13.5+i*3,5+(i%2)*1.4,PI,i%4===0?'film':'wave',i%2===0,26+i*4,CAS(PAL[(i+2)%8]));
    for(const x of[-18,-14,14,18])treeIn(k.root,x,-10,1.3);
    const fl=new THREE.PointLight(0xffffff,0,40);fl.position.set(0,6,12);k.root.add(fl);
    GCONF(k,{x:0,z:-2,w:24,d:14,h:12,n:180,pal:[0x6ae8a8,0xffffff,0x3a8ae8,0xf4d83a,0xe8608a]});
    k.ticks.push(T=>{const p=T%6;fl.intensity=(p>4&&p<4.12)||(p>5&&p<5.1)?5:0;bow.scale.setScalar(1+.08*Math.sin(T*3));leaf.rotation.y=Math.sin(T*.8)*.2});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 치과 3: 내 치과 개원 첫날 ============ */
  try{(function(){
    const k=IN('dent_ribbon',16,12,5,0xe8f4f4,0xf4fafa,0xbfe0e0,'tile',{pos:[0,6,11],look:[0,1.6,-2]},{hemi:1.05,sun:.5},0xe8f4f4,{x:-1.6,y:0,z:-1,yaw:0});const{B,M,zb}=k;
    /* 진료 의자 + 라이트 암 */
    const ch=grp(k.root,3,0,-2.4),cb=Bx(ch);cb(1,.6,1.6,0xe8e8ec,0,.3,0);cb(.9,.25,2.2,0x3ab8b0,0,.72,.2);cb(.9,.9,.25,0x3ab8b0,0,1.2,-.9);cb(.1,2.6,.1,0xcfcfd8,-.8,1.3,-.9,{ns:true});cb(1.2,.08,.08,0xcfcfd8,-.3,2.6,-.9,{ns:true});cb(.5,.2,.4,0xf4f4f6,.3,2.5,-.5);glow(.4,.06,.3,0xfff8d0,.3,2.39,-.5,ch);
    /* 이 모양 간판 */
    const tooth=grp(k.root,0,3.4,zb+.25),tb=Bx(tooth);tb(1.6,1.1,.2,0xffffff,0,0,0);tb(.5,.2,.2,0xffffff,-.55,.62,0);tb(.5,.2,.2,0xffffff,.55,.62,0);tb(.5,.6,.2,0xffffff,-.45,-.8,0);tb(.5,.6,.2,0xffffff,.45,-.8,0);tb(.18,.18,.22,0x2a2a3a,-.3,.15,0,{ns:true});tb(.18,.18,.22,0x2a2a3a,.3,.15,0,{ns:true});tb(.4,.08,.22,0xe8608a,0,-.18,0,{ns:true});
    k.sign('새봄 치과 · 오늘 개원했어요',0,4.5,zb+.15,6,.7,'#fff','#3ab8b0');
    k.desk(-4,zb+2.4,3,1,0xf4f4f6,true);k.npc(-4,zb+1.6,0,'typing',false,26,SCRUB(0x8ad8d0));
    /* 입구 리본 + 축하 화분 */
    B(5,.12,.05,0xe8403a,-1.6,1.4,3.6,{ns:true});SPH(k,.3,0xe8403a,-1.6,1.4,3.65);
    for(let i=0;i<4;i++){const x=-6.4+i*.9;B(.6,.6,.6,0xf4f4f6,x,.3,4.6);for(let j=0;j<5;j++)SPH(k,.18,PAL[(i+j)%8],x+Math.cos(j)*.2,.75+(j%2)*.15,4.6+Math.sin(j)*.2);B(.12,.8,.02,0xe8403a,x+.25,.5,4.92,{ns:true})}
    for(let i=0;i<3;i++){const x=4.6+i*.9;B(.6,.6,.6,0xf4f4f6,x,.3,4.6);for(let j=0;j<5;j++)SPH(k,.18,PAL[(i+j+3)%8],x+Math.cos(j)*.2,.75+(j%2)*.15,4.6+Math.sin(j)*.2)}
    k.npc(1.6,-.6,-.4,'wave',true,40,SCRUB(0x3ab8b0));k.npc(4.6,-1.4,-PI/2,'idle',false,30,SCRUB(0x8ad8d0));
    k.npc(-5,1.6,PI*.8,'peace',false,8,CAS(0xf4d83a,0xe8608a));const bal=SPH(k,.4,0xe8608a,-4.6,2.8,1.6);B(.02,1.4,.02,0xffffff,-4.6,2,1.6,{ns:true});
    k.lamp(0,4.4,0,0xffffff,.8,12);
    k.ticks.push(T=>{tooth.rotation.y=Math.sin(T*1.2)*.25;bal.position.y=2.8+Math.sin(T*2)*.08});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 치과 4: 전국 네트워크 출범 (거창) ============ */
  try{(function(){
    const k=IN('dent_network',30,20,9,0x2a3a4a,0x1e2a3a,0x3a4a5a,'tile',{pos:[0,8,17],look:[0,3.2,-4]},{hemi:.6,sun:.2},0x0e1620,{x:0,y:0,z:-5,yaw:0});const{B,M,zb}=k;
    const st={t:0};canvasPlane(12,7.6,720,456,(c,w,h)=>{c.fillStyle='#061420';c.fillRect(0,0,w,h);c.fillStyle='#1a4a5a';c.beginPath();c.moveTo(w*.42,h*.06);c.bezierCurveTo(w*.7,h*.1,w*.74,h*.4,w*.66,h*.6);c.bezierCurveTo(w*.62,h*.8,w*.5,h*.94,w*.36,h*.9);c.bezierCurveTo(w*.3,h*.7,w*.26,h*.4,w*.42,h*.06);c.fill();
      const pts=[[.46,.2],[.5,.26],[.44,.3],[.55,.36],[.6,.42],[.48,.46],[.4,.5],[.56,.56],[.62,.64],[.45,.66],[.52,.74],[.4,.78],[.58,.8],[.5,.86]];const hq=[.47,.24];
      pts.forEach(([x,y],i)=>{const on=(st.t*2+i*.7)%3<2.2;c.strokeStyle='rgba(106,232,216,'+(on?.6:.15)+')';c.lineWidth=2;c.beginPath();c.moveTo(w*hq[0],h*hq[1]);c.lineTo(w*x,h*y);c.stroke();c.fillStyle=on?'#6ae8d8':'#2a6a6a';c.beginPath();c.arc(w*x,h*y,on?9:6,0,PI*2);c.fill()});
      c.fillStyle='#f4d83a';c.beginPath();c.arc(w*hq[0],h*hq[1],14+Math.sin(st.t*3)*3,0,PI*2);c.fill();c.fillStyle='#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText('전국 30개 지점',24,48)},k.root,-5,4.6,zb+.5);const mp=CPS[CPS.length-1];
    /* 화상 회의 화면 3×3 */
    for(let r=0;r<3;r++)for(let i=0;i<3;i++){const x=4+i*2.6,y=6.6-r*1.9;B(2.4,1.7,.08,0x0a0a10,x,y,zb+.45,{ns:true});canvasPlane(2.2,1.5,220,150,(c,w,h)=>{c.fillStyle=['#2a4a6a','#4a3a5a','#2a5a4a','#5a4a2a'][(r+i)%4];c.fillRect(0,0,w,h);c.fillStyle='#f3c9a0';c.beginPath();c.arc(w/2,h*.46,30,0,PI*2);c.fill();c.fillStyle='#f8f8fa';c.fillRect(w/2-44,h*.7,88,h*.3);c.fillStyle='#fff';c.font="16px 'Malgun Gothic',sans-serif";c.fillText(['서울','부산','대구','인천','광주','대전','울산','제주','강릉'][r*3+i]+'점',8,20)},k.root,x,y,zb+.5)}
    BAN(k,'새봄 치과 네트워크 출범식',0,8.4,zb+.55,14,1,'#0e3a4a','#fff','#6ae8d8');
    /* 긴 회의 테이블 */
    B(14,.12,3.4,0x3a2a1a,0,1,0);for(const x of[-6,6])B(.3,1,3,0x2a1e14,x,.5,0,{ns:true});
    for(let i=0;i<5;i++)for(const s of[-1,1]){const x=-5+i*2.5;B(.8,.5,.8,0x1a1a24,x,.25,s*2.4);k.npc(x,s*2.4,s>0?PI:0,i%2?'typing':'sit',(i+s)%2===0,34+i*5,SUIT([0x2a2a3a,0x2a3a4a,0x3a2a3a][i%3]))}
    for(let i=0;i<5;i++){k.mon(-5+i*2.5,1.4,.6,0x6ae8d8);}
    k.lamp(0,8,0,0xd8f4ff,1,22);k.lamp(-5,5,zb+3,0x6ae8d8,.8,12);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){mp.run();nr=T+.1}});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 한의사 3: 내 한의원 침 치료실 ============ */
  try{(function(){
    const k=IN('hanb_acupuncture',14,11,4.6,0xb8905a,0xf0e2c4,0x6a4a2a,'wood',{pos:[0,5.5,10],look:[0,1.3,-1.5]},{hemi:.9,sun:.4},0xf0e2c4,{x:1.2,y:0,z:-1,yaw:-.3});const{B,M,zb}=k;
    /* 한지 미닫이 창 */
    for(let i=0;i<3;i++){const x=-4+i*4;B(3.2,2.6,.1,0x6a4a2a,x,2.4,zb+.1,{ns:true});B(3,2.4,.06,0xfff6dc,x,2.4,zb+.16,{ns:true});for(let j=1;j<4;j++)B(.04,2.4,.08,0x8a6a42,x-1.5+j*.75,2.4,zb+.2,{ns:true});for(let j=1;j<3;j++)B(3,.04,.08,0x8a6a42,x,1.2+j*.8,zb+.2,{ns:true})}
    /* 약장(백자장) */
    const dr=grp(k.root,-5.6,0,-1),db=Bx(dr);db(.6,3.2,3.6,0x6a3a1a,0,1.6,0);for(let r=0;r<6;r++)for(let c=0;c<6;c++){db(.06,.44,.5,0x8a5a2a,.32,.35+r*.5,-1.45+c*.58,{ns:true});db(.04,.06,.12,0xd8b84a,.36,.35+r*.5,-1.45+c*.58,{ns:true})}
    /* 침대 + 누운 환자 + 침 */
    B(2.2,.6,1,0xe8dcc4,0,.3,-1);B(2.2,.12,1,0xa8c8a8,0,.66,-1);addNpc(k.o,0,-1,PI/2,{pose:'sleep',age:52,male:true,outfit:CAS(0xd8d0c0,0x5a5a6a),y:.74});
    const nd=[];for(let i=0;i<7;i++){const m=glow(.02,.32,.02,0xe8e8f0,-.5+i*.18,1.05,-1.05+(i%2)*.1,k.root);nd.push(m)}
    /* 부항 + 향 */
    for(let i=0;i<4;i++)CYL(k,.12,.1,.18,0xc8e8f4,1.4+i*.3,.95,-.3);B(1.6,.6,.6,0x6a4a2a,1.8,.3,-.3);
    const inc=B(.04,.5,.04,0x8a3a2a,4.6,1.2,zb+.8,{ns:true});B(.4,.3,.4,0x3a3a3a,4.6,.9,zb+.8);STEAM(k,[[4.6,1.5,zb+.8]],4,1.6);
    k.npc(-2.6,1.6,.3,'idle',false,28,WHITE());k.sign('침구실',0,3.9,zb+.12,2.4,.6,'#f0e2c4','#6a3a1a');
    k.lamp(0,4,0,0xffe8b8,.9,10);
    k.ticks.push(T=>nd.forEach((m,i)=>m.rotation.z=Math.sin(T*2+i)*.04));GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 한의사 4: 한방병원 대형 탕전실 (거창) ============ */
  try{(function(){
    const k=IN('hanb_decoction',30,20,9,0xb8bcc4,0xe8ece8,0x8a9aa0,'tile',{pos:[0,8,17],look:[0,2.8,-3]},{hemi:.9,sun:.4},0xe0e8e4,{x:0,y:0,z:4.4,yaw:PI});const{B,M,zb}=k;
    BAN(k,'한방병원 탕전실 — 하루 3,000첩',0,7.6,zb+.4,14,1.1,'#5a3a1a','#ffe8b0','#d8b84a');
    /* 커다란 약탕기 4×3 줄 */
    const pots=[];for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=-10+i*5,z=-6+r*4.2;CYL(k,1.1,1,2.4,0x9a7a5a,x,1.2,z);CYL(k,1.13,1.13,.3,0x6a4a2a,x,1.6,z);CYL(k,1.15,1.15,.15,0x5a3a22,x,2.45,z);const l=CYL(k,.2,.2,.2,0x6a6a72,x,2.6,z);pots.push(l);B(.3,.3,.3,0xe8403a,x+.9,1,z+.7,{ns:true});glow(.2,.12,.05,0x6aff8a,x+.9,1.4,z+.76,k.root);STEAM(k,[[x,2.8,z]],3,2.6)}
    /* 배관 */
    B(26,.3,.3,0xa8aab0,0,4.6,-6,{ns:true});B(26,.3,.3,0xa8aab0,0,4.6,-1.8,{ns:true});B(26,.3,.3,0xa8aab0,0,4.6,2.4,{ns:true});
    /* 약재 자루 + 저울 */
    for(let i=0;i<8;i++){const x=-13+(i%2)*1.2,z=-6+Math.floor(i/2)*2.4;B(1,1.2,.8,0xd8c098,x,.6,z);B(.9,.1,.7,[0x8a5a2a,0x5a7a3a,0xa8783a,0x6a3a2a][i%4],x,1.25,z,{ns:true})}
    for(let i=0;i<6;i++)k.npc(-8+i*3.4,(i%2?-4:.2),i%2?0:PI,i%3===0?'stir':(i%3===1?'carry':'idle'),i%2===0,26+i*5,WHITE());
    k.lamp(-6,7,0,0xfff0d8,1,18);k.lamp(6,7,0,0xfff0d8,1,18);
    k.ticks.push(T=>pots.forEach((l,i)=>l.position.y=2.6+Math.abs(Math.sin(T*6+i))*.06));GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 한의사 5: 한방병원 현판식 (거창, 야외·한옥 대문) ============ */
  try{(function(){
    const k=OUT('hanb_signboard',0xc9c3b4,SKY([[0,'#5a9ad8'],[.7,'#dcecf8'],[1,'#fff0d8']],true),{pos:[0,7,20],look:[0,4.5,-6]},{x:0,y:.6,z:-4,yaw:0});const{B,M}=k;
    /* 한옥 솟을대문 */
    B(26,6,2,0xf4ead8,0,3,-12);for(let i=0;i<8;i++)B(.6,6,.6,0x8a2a1a,-10.5+i*3,3,-10.9);
    const roof=(y,w,d,c)=>{const l=B(w/2+.6,.4,d,c,-w/4,y,-11,{ns:true});l.rotation.z=.22;const r=B(w/2+.6,.4,d,c,w/4,y,-11,{ns:true});r.rotation.z=-.22;B(w+1.6,.3,d+.2,c,0,y-1.1,-11,{ns:true});for(const s of[-1,1]){const e=B(1.2,.3,d,c,s*(w/2+.8),y-.7,-11,{ns:true});e.rotation.z=s*.5}};
    roof(8.6,28,4,0x2a2a32);
    /* 현판: 붉은 천이 걷힌다 */
    canvasPlane(7,2,700,200,(c,w,h)=>{c.fillStyle='#3a1a0a';c.fillRect(0,0,w,h);c.strokeStyle='#d8b84a';c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#f4d83a';c.font="bold 96px 'Malgun Gothic',serif";c.textAlign='center';c.textBaseline='middle';c.fillText('새봄 한방병원',w/2,h/2+6)},k.root,0,4.6,-10.5);
    const cloth=B(7.4,2.4,.08,0xc82a2a,0,4.6,-10.4,{ns:true});
    /* 청사초롱 줄 */
    const lan=[];for(let i=0;i<14;i++){const x=-13+i*2,y=6.6-Math.sin(i/13*PI)*.8;const g=grp(k.root,x,y,-8),gb=Bx(g);gb(.5,.7,.5,i%2?0x3a5ae8:0xe8403a,0,0,0);gb(.52,.12,.52,0xd8b84a,0,.38,0,{ns:true});glow(.3,.4,.3,0xfff0b0,0,0,0,g);lan.push(g)}
    /* 대북 + 북 치는 사람 */
    for(const x of[-7,7]){CYL(k,1.1,1.1,1.2,0x8a2a1a,x,2.2,-6).rotation.x=PI/2;B(.2,2,.2,0x6a3a1a,x,1,-6,{ns:true});k.npc(x+(x<0?1.6:-1.6),-6,x<0?-PI/2:PI/2,'drum',true,34,HANBOK(0xf4f4f6))}
    B(5,.5,3,0xe8e4dc,0,.25,-4.2);B(5.2,.04,3.2,0x8a1a2a,0,.52,-4.2,{ns:true});
    for(let i=0;i<4;i++)k.npc(-4.5+i*3,-3+((i%3)?0:.6),0,'wave',i%2===0,56+i*4,HANBOK([0x6a8ac8,0xe8a8b8,0x8ac8a8,0xd8b84a][i]));
    for(let i=0;i<11;i++)k.npc(-15+i*3,5+(i%2)*1.4,PI,i%4===0?'film':'wave',i%2===0,24+i*5,CAS(PAL[(i+1)%8]));
    for(let i=0;i<4;i++){WREATH(k,-14+i*1.5,-5+i*.8,PAL[i%8],.3);WREATH(k,14-i*1.5,-5+i*.8,PAL[(i+4)%8],-.3)}
    GCONF(k,{x:0,z:-2,w:24,d:14,h:12,n:160,pal:[0xe8403a,0xf4d83a,0x3a5ae8,0xffffff,0x6ac86a]});
    k.ticks.push(T=>{const u=Math.min(1,Math.max(0,(T%10-1)/1.4));cloth.position.y=4.6+u*2.2;cloth.scale.y=1-u*.85;lan.forEach((g,i)=>g.rotation.z=Math.sin(T*1.5+i)*.12)});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 수의사 3: 농장 왕진 (야외) ============ */
  const cow=(k,x,z,ry,c2)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(2.4,1.2,1.1,0xf4f4f0,0,1.5,0);b(.7,.6,.5,c2||0x2a2a2a,-.4,1.8,.56,{ns:true});b(.6,.5,.5,c2||0x2a2a2a,.6,1.4,-.56,{ns:true});b(.8,.8,.8,0xf4f4f0,1.5,1.8,0);b(.5,.4,.7,0xe8b8a8,1.95,1.6,0,{ns:true});b(.15,.3,.15,0xd8d0b0,1.4,2.3,.3,{ns:true});b(.15,.3,.15,0xd8d0b0,1.4,2.3,-.3,{ns:true});
    for(const [lx,lz] of[[-.9,-.4],[-.9,.4],[.9,-.4],[.9,.4]])b(.3,1,.3,0xf4f4f0,lx,.5,lz);b(.5,.25,.5,0xf0b8c0,-.6,.85,0,{ns:true});const tail=grp(g,-1.2,1.9,0);Bx(tail)(.1,.9,.1,0xf4f4f0,0,-.45,0);g.rotation.y=ry||0;return {g,tail}};
  try{(function(){
    const k=OUT('vet_farmcall',0xa8b890,DAY,{pos:[2,5,12],look:[0,1.6,-2]},{x:1.6,y:0,z:.4,yaw:-.5});const{B,M}=k;
    /* 빨간 헛간 */
    B(10,5,6,0xb83a2a,-6,2.5,-9);const r1=B(6,.3,6.4,0x5a2a1a,-8.4,5.8,-9,{ns:true});r1.rotation.z=.6;const r2=B(6,.3,6.4,0x5a2a1a,-3.6,5.8,-9,{ns:true});r2.rotation.z=-.6;B(3,3.6,.1,0xf4f4f0,-6,1.8,-5.95,{ns:true});B(3,.15,.12,0xf4f4f0,-6,1.8,-5.9,{ns:true}).rotation.z=.9;
    for(let i=0;i<12;i++){B(.15,1.2,.15,0xd8c8a8,-2+i*2,.6,-5.5,{ns:true})}B(24,.12,.08,0xd8c8a8,9,1,-5.5,{ns:true});B(24,.12,.08,0xd8c8a8,9,.5,-5.5,{ns:true});
    for(let i=0;i<4;i++)CYL(k,.8,.8,1.2,0xe8c878,6+i*2,.6,-7.6).rotation.x=PI/2;
    const c1=cow(k,0,-1,-.3),c2=cow(k,6,-3.4,.6,0x6a4a2a);
    k.npc(3.4,1,-1.2,'idle',true,58,GKOUT(0x6a7a8a,0x3a4a5a,{cap:0xe8c878}));k.npc(-2.4,1.2,1,'idle',false,30,CAS(0x8ad8a8,0x3a4a5a));
    B(.7,.5,.4,0xe8e8ec,2.6,.25,1.6);B(.18,.18,.42,0xe8403a,2.6,.4,1.6,{ns:true});
    treeIn(k.root,12,-12,1.4);treeIn(k.root,-14,-4,1.2);
    let dog=null;k.ticks.push(T=>{c1.tail.rotation.z=Math.sin(T*3)*.4;c2.tail.rotation.z=Math.sin(T*2.6+1)*.4;c1.g.children[3]&&(c1.g.children[3].rotation.y=Math.sin(T*.8)*.1);
      if(!dog){dog=makeAnimal('dog',0);dog.g.scale.setScalar(.6);k.root.add(dog.g)}const a=T*.5;dog.g.position.set(Math.cos(a)*4-1,0,Math.sin(a)*2+2);dog.g.rotation.y=-a;dog.tick(T,'walk',0)});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 수의사 4: 야생동물 구조센터 — 독수리 방사 (거창, 노을 절벽) ============ */
  try{(function(){
    const k=OUT('vet_wildrelease',0x8a9a6a,SKY([[0,'#2a3a7a'],[.45,'#e8784a'],[.8,'#f4c86a'],[1,'#fff0c8']],false),{pos:[0,6,16],look:[0,4,-6]},{x:-1.2,y:0,z:-1,yaw:.2},{hemi:.9,sun:.6},0xf4b878);const{B,M}=k;
    /* 겹겹 산 능선 */
    for(let i=0;i<4;i++){const g=new THREE.Mesh(new THREE.ConeGeometry(14+i*3,10+i*2,5),new THREE.MeshLambertMaterial({color:[0x4a3a6a,0x5a4a7a,0x6a5a8a,0x7a6a9a][i]}));g.position.set(-30+i*20,3+i,-40-i*4);k.root.add(g)}
    B(30,1,12,0x7a8a5a,0,-.2,-2);for(let i=0;i<6;i++)B(2+i%3,1.4+(i%2),2,0x8a8a82,-12+i*5,.4,-7.6);
    /* 열린 이동장 */
    B(1.6,1.2,1.2,0xc8a878,0,.6,-2.4);B(1.6,1.2,.08,0xc8a878,0,1.2,-1.6,{ns:true}).rotation.x=-1.1;
    /* 독수리: 날개 퍼덕이며 원을 그리며 날아오른다 */
    const eg=grp(k.root,0,3,-4),eb=Bx(eg);eb(.5,.4,1.2,0x5a3a1a,0,0,0);eb(.4,.4,.4,0xf4f4f0,0,.15,.75);eb(.14,.1,.25,0xf4c83a,0,.1,1.05,{ns:true});eb(.3,.1,.5,0xf4f4f0,0,0,-.8,{ns:true});
    const wl=grp(eg,-.25,.1,0),wr=grp(eg,.25,.1,0);Bx(wl)(2.2,.08,.8,0x4a2a12,-1.1,0,0);Bx(wr)(2.2,.08,.8,0x4a2a12,1.1,0,0);
    BAN(k,'야생동물 구조센터 · 치료 마친 독수리를 하늘로',0,8.6,-9,16,1,'#3a2a1a','#ffe8b0','#e8784a');
    for(let i=0;i<5;i++)k.npc(-5+i*2.5+(i>1?2:0),1+(i%2),PI*.9,i===2?'film':'wave',i%2===0,26+i*6,RANGER());
    for(let i=0;i<6;i++)k.npc(-9+i*3.6,6,PI,i%3===0?'film':'wave',i%2===1,22+i*7,CAS(PAL[i%8]));
    const sunL=new THREE.PointLight(0xffa860,1.2,60);sunL.position.set(0,10,-20);k.root.add(sunL);
    k.ticks.push(T=>{const u=(T%12)/12,a=u*PI*3;eg.position.set(Math.sin(a)*(2+u*10),2+u*10,-3-u*14+Math.cos(a)*2);eg.rotation.y=a+PI/2;const f=Math.sin(T*8)*.6;wl.rotation.z=-f;wr.rotation.z=f});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 수의사 5: 동물 메디컬 그룹 본원 개관 (거창, 야외) ============ */
  try{(function(){
    const k=OUT('vet_rescue_open',0x6ab85a,DAY,{pos:[0,7,19],look:[0,3.6,-6]},{x:0,y:.5,z:-4,yaw:0});const{B,M}=k;
    B(28,10,4,0xf4f0e8,0,5,-15);for(let r=0;r<2;r++)for(let i=0;i<8;i++)B(2.4,2.6,.1,0x9ad0e8,-10.5+i*3,3+r*3.8,-12.9,{ns:true});
    BAN(k,'새봄 동물 메디컬 그룹 · 본원 개관',0,9.4,-12.8,16,1.5,'#e8802a','#fff','#fff');
    /* 발바닥 간판 */
    const paw=grp(k.root,-10,7.6,-12.7),pb=Bx(paw);pb(1.4,1.2,.2,0xe8802a,0,0,0);for(let i=0;i<4;i++)pb(.45,.5,.2,0xe8802a,-.75+i*.5,.95-(i%3?0:.2),0);
    ARCH(k,0,-6,14,7,[0xe8802a,0xf4f4f6,0x6ac8e8,0xf4d83a]);
    B(5,.5,3,0xe8e4dc,0,.25,-4.4);B(5.2,.04,3.2,0x8a1a2a,0,.52,-4.4,{ns:true});
    B(10,.16,.06,0xe8403a,0,1.6,-2.6,{ns:true});for(const x of[-5.2,5.2])B(.12,1.7,.12,0xe8c25a,x,.85,-2.6,{ns:true});
    for(let i=0;i<4;i++)k.npc(-4.2+i*2.8,-3.3,0,'wave',i%2===1,40+i*6,COAT([0x2a3a5a,0x3a4a3a,0x5a3a2a,0x2a2a3a][i]));
    for(let i=0;i<9;i++)k.npc(-12+i*3,5+(i%2)*1.4,PI,i%3===0?'film':'wave',i%2===0,10+i*6,CAS(PAL[(i+5)%8]));
    for(const x of[-16,-12,12,16])treeIn(k.root,x,-9,1.2);
    GCONF(k,{x:0,z:-2,w:22,d:12,h:12,n:150,pal:[0xe8802a,0xffffff,0x6ac8e8,0xf4d83a]});
    let pets=null;const kinds=[['dog',0],['cat',0],['dog',1],['rabbit',0],['dog',2],['cat',2],['cat',1],['dog',0]];
    k.ticks.push(T=>{paw.rotation.y=Math.sin(T)*.3;
      if(!pets){pets=kinds.map(([kd,ci],i)=>{const a=makeAnimal(kd,ci);a.g.scale.setScalar(kd==='rabbit'?1.4:.6);k.root.add(a.g);return a})}
      pets.forEach((a,i)=>{const run=i%2===0,ph=T*.5+i*.8;if(run){a.g.position.set(-9+i*2.2+Math.sin(ph)*1.4,0,1.4+Math.cos(ph)*1.2);a.g.rotation.y=-ph;a.tick(T,'walk',i)}else{a.g.position.set(-9+i*2.2,0,2.6);a.g.rotation.y=0;a.tick(T,(T+i)%6<1?'play':'sit',i)}})});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 약사 3: 심야 약국 ============ */
  try{(function(){
    const k=IN('pharm_night',14,11,4.4,0xdfe4e0,0xf4f8f4,0xa8c8b8,'tile',{pos:[0,5.4,10],look:[0,1.5,-1.6]},{hemi:.7,sun:.15},0x0a1020,{x:0,y:0,z:-2.4,yaw:0});const{B,M,zb}=k;
    /* 약 선반: 알록달록 상자 */
    for(let s=0;s<3;s++){const x=-4+s*4;B(3.6,3.4,.6,0xe8ece8,x,1.7,zb+.5);for(let r=0;r<5;r++)for(let i=0;i<6;i++)B(.48,.42,.3,PAL[(r*3+i+s)%8],x-1.45+i*.58,.45+r*.64,zb+.75,{ns:true})}
    /* 카운터 */
    B(8,1.1,1,0xf4f4f6,0,.55,-1);B(8.2,.1,1.2,0x3aa86a,0,1.14,-1,{ns:true});k.mon(-2.4,1.5,-1.2,0x6aff8a);B(.6,.3,.4,0xe8e8ec,1.6,1.3,-1);
    /* 창밖: 밤거리 + 빛나는 초록 십자 */
    canvasPlane(10,2.6,1000,260,(c,w,h)=>{c.fillStyle='#0a1428';c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle='#1a2440';c.fillRect(i*120,h*.3+(i%3)*20,100,h);c.fillStyle='#f4d86a';for(let j=0;j<6;j++)if((i+j)%3)c.fillRect(i*120+12+(j%3)*28,h*.4+Math.floor(j/3)*40+(i%3)*20,14,18)}c.fillStyle='#fff6d0';c.beginPath();c.arc(w*.85,h*.2,18,0,PI*2);c.fill()},k.root,-6.88,2.6,0,PI/2);
    const cross=grp(k.root,-6.8,3.9,3.4),cb=Bx(cross);cb(1.2,.4,.1,0x3aff8a,0,0,0);cb(.4,1.2,.1,0x3aff8a,0,0,0);const cl=new THREE.PointLight(0x3aff8a,1,8);cl.position.set(-6,3.9,3.4);k.root.add(cl);
    k.sign('심야 약국 · 새벽 2시까지',-2.6,3.9,zb+.12,5,.6,'#fff','#2a8a5a');
    canvasPlane(1,1,120,120,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(60,60,56,0,PI*2);c.fill();c.strokeStyle='#222';c.lineWidth=6;c.beginPath();c.moveTo(60,60);c.lineTo(60,18);c.moveTo(60,60);c.lineTo(88,60);c.stroke()},k.root,4.6,3.6,zb+.12);
    k.npc(-2.8,-2.2,.3,'idle',false,34,COAT(0x3a4a5a));k.npc(.6,.6,PI,'idle',true,44,CAS(0x4a4a5a,0x2a2a3a));
    k.lamp(0,4,-1,0xf4fff8,1,10);
    k.ticks.push(T=>{cl.intensity=.8+.4*Math.sin(T*2.4);cross.scale.setScalar(1+.04*Math.sin(T*2.4))});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 약사 4: 체인 100호점 오픈 (거창, 거리) ============ */
  try{(function(){
    const k=OUT('pharm_100th',0x8a8a92,DAY,{pos:[0,6,18],look:[0,3.6,-5]},{x:0,y:0,z:-3,yaw:0});const{B,M}=k;
    B(40,.15,8,0xc9c3b4,0,.08,-4,{ns:true});
    /* 상가 줄 */
    for(let i=0;i<5;i++){const x=-16+i*8,me=i===2;B(7.6,me?8:6.4,4,me?0xf4f8f4:[0xd8c8b8,0xc8d0d8,0xe8d8c0,0xd0d8c8][i%4],x,(me?8:6.4)/2,-11);B(6.4,2.8,.1,0x9ad0e8,x,1.6,-8.95,{ns:true});if(!me)k.sign(['꽃집','분식','안경','빵집'][i>2?i-1:i],x,4.6,-8.9,3,.8,'#fff','#5a5a6a')}
    BAN(k,'새봄약국 100호점 오픈',0,6.4,-8.85,7.2,1.3,'#2a8a5a','#fff','#f4d83a');
    const cr=grp(k.root,0,8.6,-8.8),cb=Bx(cr);cb(1.6,.5,.15,0x3aff8a,0,0,0);cb(.5,1.6,.15,0x3aff8a,0,0,0);
    ARCH(k,0,-7.6,7,5.4,[0x3aa86a,0xf4f4f6,0xf4d83a]);
    /* 춤추는 풍선 인형 (튜브맨) 2개 */
    const tubes=[];for(const x of[-5.4,5.4]){const seg=[];let par=k.root,y=0;for(let i=0;i<6;i++){const g=grp(par,i===0?x:0,i===0?.3:1,i===0?-7:0);Bx(g)(.6,1,.6,i===4?0xf4d83a:0x3ab86a,0,.5,0);if(i===4){Bx(g)(1.8,.3,.3,0x3ab86a,0,.6,0)}seg.push(g);par=g}tubes.push(seg)}
    /* 줄 선 손님들 + 전단 나눠 주는 직원 */
    for(let i=0;i<10;i++)k.npc(-12+i*2.4+(i>4?2.4:0),-5+(i%2)*.5,(i>4?-1:1)*PI/2,i%3===0?'peace':'idle',i%2===0,20+i*6,CAS(PAL[(i+3)%8]));
    for(let i=0;i<3;i++)k.npc(-3+i*3,-4.4+(i%2)*.4,0,'wave',i!==1,30+i*4,COAT(0x2a5a4a));
    for(let i=0;i<6;i++)k.npc(-8+i*3.2,4+(i%2),PI,i%2?'film':'wave',i%2===0,30+i*5,CAS(PAL[i%8]));
    GCONF(k,{x:0,z:-4,w:22,d:10,h:10,n:140,pal:[0x3aa86a,0xffffff,0xf4d83a,0xe8608a]});
    k.ticks.push(T=>{cr.rotation.y=T*.8;tubes.forEach((seg,j)=>seg.forEach((g,i)=>{if(i>0){g.rotation.z=Math.sin(T*4+i*.9+j)*.35;g.rotation.x=Math.sin(T*3+i*.7+j*2)*.2}}))});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 약사 5: 신약 발표회 (거창) ============ */
  try{(function(){
    const k=IN('pharm_launch',32,22,11,0x14141c,0x0e0e16,0x1a1a26,'tile',{pos:[0,7,20],look:[0,4.4,-4]},{hemi:.4,sun:.08},0x04040a,{x:-3,y:1.2,z:-5,yaw:.15});const{B,M,zb}=k;
    B(24,1.2,8,0x1a1a26,0,.6,zb+4.6);B(24.4,.08,8.4,0x3ae8d8,0,1.22,zb+4.6,{ns:true});
    const st={t:0};canvasPlane(22,8,1540,560,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0a1a3a');g.addColorStop(1,'#1a0a3a');c.fillStyle=g;c.fillRect(0,0,w,h);
      const cx2=w*.3,cy=h*.5,at=[];for(let i=0;i<9;i++){const a=st.t*.8+i*.7,r=60+(i%3)*50;at.push([cx2+Math.cos(a)*r*1.4,cy+Math.sin(a*1.3)*r*.7,i])}
      c.strokeStyle='rgba(160,240,255,.6)';c.lineWidth=5;for(let i=1;i<at.length;i++){c.beginPath();c.moveTo(at[i-1][0],at[i-1][1]);c.lineTo(at[i][0],at[i][1]);c.stroke()}at.forEach(([x,y,i])=>{c.fillStyle=['#3ae8d8','#e8608a','#f4f4f6','#f4d83a'][i%4];c.beginPath();c.arc(x,y,18,0,PI*2);c.fill()});
      c.fillStyle='#fff';c.font="bold 76px 'Malgun Gothic',sans-serif";c.fillText('NEW · SB-27',w*.56,h*.42);c.font="36px 'Malgun Gothic',sans-serif";c.fillStyle='#a8f0ff';c.fillText('10년의 연구, 한 알의 희망',w*.56,h*.58)},k.root,0,6.8,zb+.5);const scr=CPS[CPS.length-1];
    BAN(k,'새봄제약 신약 발표회',0,11.2,zb+.6,12,1.1,'#0a1a2a','#3ae8d8','#3ae8d8');
    /* 무대 위 거대한 알약 모형 */
    const pill=grp(k.root,4,4,zb+5),pb=pill;const half1=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.8,20),new THREE.MeshLambertMaterial({color:0x3ae8d8,emissive:0x0a3a3a}));half1.position.y=.9;pb.add(half1);const half2=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.8,20),new THREE.MeshLambertMaterial({color:0xf4f4f6,emissive:0x222222}));half2.position.y=-.9;pb.add(half2);
    for(const s of[-1,1]){const cap=new THREE.Mesh(new THREE.SphereGeometry(.9,20,12),half1.material===undefined?null:(s>0?half1.material:half2.material));cap.position.y=s*1.8;pb.add(cap)}
    B(2.4,.4,2.4,0x2a2a3a,4,1.4,zb+5);
    /* 기자석: 카메라 든 사람들 + 섬광 */
    for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=-11+i*3.1,z=3+r*2.6;B(1.4,.5,1,0x2a2a3a,x,.25,z,{ns:true});k.npc(x,z,PI,(i+r)%2?'film':'sit',(i+r)%2===0,28+((i*5+r*7)%30),SUIT([0x2a2a3a,0x3a3a4a,0x4a3a2a][(i+r)%3]))}
    const beams=[];for(const x of[-10,-4,4,10])beams.push(SPOT(k,x,11,zb+6,0xa8f0ff,.1));
    const fl=new THREE.PointLight(0xffffff,0,30);fl.position.set(0,4,6);k.root.add(fl);
    k.lamp(0,9,zb+6,0x6ae8ff,1.4,24);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){scr.run();nr=T+.08}pill.rotation.y=T*.7;pill.rotation.z=.5+Math.sin(T*.6)*.2;pill.position.y=4+Math.sin(T*1.4)*.2;beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*.8+i*1.6)*.35});const p=T%3;fl.intensity=(p>1&&p<1.08)||(p>2.2&&p<2.26)?6:0});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 간호사 3: 신생아 집중치료실 ============ */
  try{(function(){
    const k=IN('nurse_nicu',16,12,4.6,0xe8f0f4,0xf4f0f8,0xc8d8e8,'tile',{pos:[0,5.6,11],look:[0,1.3,-1.6]},{hemi:.95,sun:.3},0xeef0f8,{x:2.4,y:0,z:1.6,yaw:-.3});const{B,M,zb}=k;
    const beats=[];for(let i=0;i<6;i++){const r=Math.floor(i/3),x=-4.8+(i%3)*4.8,z=-3.6+r*3.4;
      B(1.6,.9,1,0xe8e8ec,x,.45,z);const glass=new THREE.Mesh(geo(1.5,.8,.9),new THREE.MeshLambertMaterial({color:0xc8e8ff,transparent:true,opacity:.35}));glass.position.set(x,1.3,z);k.root.add(glass);
      B(.6,.12,.36,[0xf4c8d8,0xc8d8f4,0xf4e8b8][i%3],x,.98,z,{ns:true});SPH(k,.14,0xf3c9a0,x-.32,1,z);
      const mon=grp(k.root,x+1.1,1.6,z),mb=Bx(mon);mb(.1,1.2,.1,0xcfcfd8,0,-.6,0,{ns:true});mb(.6,.42,.08,0x14141a,0,.1,0,{ns:true});
      const st={t:0};canvasPlane(.54,.36,108,72,(c,w,h)=>{c.fillStyle='#04140a';c.fillRect(0,0,w,h);c.strokeStyle='#3aff8a';c.lineWidth=3;c.beginPath();for(let xx=0;xx<w;xx++){const u=((xx/w)*3+st.t*1.6)%1;const y=h*.55-(u>.45&&u<.5?h*.38:u>.5&&u<.55?-h*.2:0);xx?c.lineTo(xx,y):c.moveTo(xx,y)}c.stroke()},mon,0,.1,.05);beats.push([CPS[CPS.length-1],st])}
    k.sign('신생아 집중치료실 · 조용히 해 주세요 🤫',0,3.8,zb+.12,7,.6,'#fff','#8a6ab8');
    for(let i=0;i<5;i++)B(.3,.3,.04,[0xf4c8d8,0xc8d8f4,0xf4e8b8][i%3],-5+i*2.5,3.1,zb+.12,{ns:true});
    k.npc(-2.6,-1.6,PI/2,'idle',false,30,NURSE());k.npc(5.6,1.8,-PI/2,'readst',false,40,NURSE());
    k.lamp(0,4,0,0xffe8f4,.9,14);
    let nr=0;k.ticks.push(T=>{if(T>=nr){beats.forEach(([cp,st])=>{st.t=T;cp.run()});nr=T+.1}});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 간호사 4: 재난 현장 야전 병원 (거창, 밤) ============ */
  try{(function(){
    const k=OUT('nurse_field',0x5a5a52,NIGHT,{pos:[0,7,18],look:[0,2.6,-4]},{x:0,y:0,z:1,yaw:0},{hemi:.4,sun:.15},0x0a1020);const{B,M}=k;
    /* 하얀 천막 3동 + 적십자 */
    for(let i=0;i<3;i++){const x=-10+i*10;B(7,2.6,5,0xf0f0ea,x,1.3,-8);const a=B(4,.15,5.4,0xe8e8e2,x-1.6,3.3,-8,{ns:true});a.rotation.z=.5;const b=B(4,.15,5.4,0xe8e8e2,x+1.6,3.3,-8,{ns:true});b.rotation.z=-.5;B(1,.3,.06,0xe8403a,x,2,-5.46,{ns:true});B(.3,1,.06,0xe8403a,x,2,-5.46,{ns:true});glow(2,1.6,.05,0xfff0c8,x,1.2,-5.45,k.root)}
    /* 구급차 2대 + 경광등 */
    const bars=[];for(const [x,ry] of[[-13,.4],[13,-.4]]){const g=grp(k.root,x,0,-1),gb=Bx(g);gb(4.4,2,2,0xf4f4f6,0,1.3,0);gb(1.4,1.4,2,0xf4f4f6,2.6,1,0);gb(4.4,.3,2.04,0xe8403a,0,1,0,{ns:true});for(const [wx,wz] of[[-1.4,-1],[-1.4,1],[1.8,-1],[1.8,1]])gb(.7,.7,.3,0x14141a,wx,.35,wz);const l1=gb(.5,.2,.4,0xff2a2a,-.6,2.4,0,{ns:true}),l2=gb(.5,.2,.4,0x2a6aff,.6,2.4,0,{ns:true});bars.push([l1,l2]);g.rotation.y=ry}
    const red=new THREE.PointLight(0xff2a2a,0,18);red.position.set(-13,3,-1);k.root.add(red);const blue=new THREE.PointLight(0x2a6aff,0,18);blue.position.set(13,3,-1);k.root.add(blue);
    /* 투광등 */
    for(const x of[-6,6]){B(.15,5,.15,0x5a5a62,x,2.5,2,{ns:true});B(1.2,.6,.4,0x2a2a32,x,5,2,{ns:true});const l=new THREE.SpotLight(0xfff4d8,1.4,30,.6,.5);l.position.set(x,5,2);l.target.position.set(x*.3,0,-4);k.root.add(l);k.root.add(l.target)}
    /* 들것 + 구조대원 + 간호사들 */
    for(let i=0;i<4;i++){const x=-6+i*4;B(2,.12,.7,0xe8802a,x,.7,-2.4);B(.08,.7,.08,0x8a8a92,x-.9,.35,-2.4,{ns:true});B(.08,.7,.08,0x8a8a92,x+.9,.35,-2.4,{ns:true})}
    for(let i=0;i<5;i++)k.npc(-8+i*4,-1.2+(i%2)*.6,i%2?PI:0,i%2?'carry':'idle',i%2===0,26+i*5,i%2?RESCUE():NURSE());
    for(let i=0;i<4;i++)k.npc(-5+i*3.4,4,PI,'idle',i%2===0,30+i*6,RESCUE());
    /* 하늘의 헬기 */
    const hg=grp(k.root,0,9,-14),hb=Bx(hg);hb(3,1.2,1.2,0xe8e8ec,0,0,0);hb(2.4,.3,.3,0xe8e8ec,-2.4,.2,0);hb(.6,.12,.1,0xe8403a,0,0,.62,{ns:true});const rot=grp(hg,0,.8,0);Bx(rot)(6,.06,.3,0x2a2a32,0,0,0);Bx(rot)(.3,.06,6,0x2a2a32,0,0,0);const hl=new THREE.SpotLight(0xffffff,1.6,30,.35,.5);hl.position.set(0,8.4,-14);hl.target.position.set(0,0,-4);k.root.add(hl);k.root.add(hl.target);
    BAN(k,'재난 의료 지원 현장 · 간호 지휘',0,6.4,-10.6,10,.9,'#14141a','#fff','#e8403a');
    k.ticks.push(T=>{const on=Math.sin(T*10)>0;bars.forEach(([a,b])=>{a.visible=on;b.visible=!on});red.intensity=on?1.4:0;blue.intensity=on?0:1.4;rot.rotation.y=T*14;hg.position.x=Math.sin(T*.3)*6;hg.position.y=9+Math.sin(T*.9)*.4;hl.position.x=hg.position.x;hl.target.position.x=hg.position.x});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  /* ============ 간호사 5: 간호부장 취임 · 나이팅게일 선서식 (거창, 촛불) ============ */
  try{(function(){
    const k=IN('nurse_pinning',30,22,10,0x2a2430,0x1a1620,0x3a3040,'wood',{pos:[0,7,19],look:[0,3.4,-4]},{hemi:.32,sun:.05},0x06040a,{x:0,y:1,z:-6,yaw:0});const{B,M,zb}=k;
    B(20,1,6,0x3a2a2a,0,.5,zb+4);B(20.4,.06,6.4,0xf4f4f6,0,1.02,zb+4,{ns:true});
    BAN(k,'간호부장 취임 · 나이팅게일 선서식',0,8.6,zb+.4,15,1.3,'#1a1420','#fff4d0','#f4d83a');
    canvasPlane(5,5,500,500,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=g;c.fillRect(0,0,w,h)},k.root,0,5,zb+.3);
    /* 커다란 나이팅게일 등불 */
    const lamp=grp(k.root,0,3.4,zb+2.2),lb=Bx(lamp);lb(1.2,.2,.6,0xd8b84a,0,0,0);lb(.9,.6,.5,0xd8b84a,0,.4,0);lb(.4,.2,.3,0xd8b84a,.7,.4,0);const big=glow(.3,.5,.3,0xffd27a,0,.9,0,lamp);const bigL=new THREE.PointLight(0xffc870,1.6,18);bigL.position.set(0,4.6,zb+2.4);k.root.add(bigL);
    /* 흰 옷의 간호사들이 줄지어 촛불을 든다 */
    const fl=[];for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=-10.5+i*3,z=1+r*2.4;k.npc(x,z,PI,'idle',(i+r)%5===0,22+((i*3+r*7)%30),WHITE());const f=glow(.08,.18,.08,0xffc84a,x+.25,1.25,z-.35,k.root);B(.06,.3,.06,0xf4f4f0,x+.25,1,z-.35,{ns:true});fl.push(f)}
    for(let i=0;i<4;i++){const x=-6+i*4+(i>1?1:-1);addNpc(k.o,x,zb+3.4,0,{job:'간호사',pose:'idle',age:48+i*4,male:false,outfit:NURSE(),y:1.03});fl.push(glow(.08,.18,.08,0xffc84a,x+.25,2.25,zb+3.75,k.root))}
    const can=[];for(const s of[-1,1])for(let i=0;i<4;i++){const l=new THREE.PointLight(0xffb85a,.5,8);l.position.set(s*(6+i*1.5),2,2+i*2);k.root.add(l);can.push(l)}
    k.ticks.push(T=>{fl.forEach((f,i)=>{const s=.85+.3*Math.abs(Math.sin(T*7+i*1.3));f.scale.set(1,s,1)});big.scale.y=.9+.2*Math.sin(T*5);bigL.intensity=1.4+.3*Math.sin(T*4);can.forEach((l,i)=>l.intensity=.4+.15*Math.sin(T*6+i));lamp.rotation.y=Math.sin(T*.5)*.15});GFIN(k);
  })()}catch(e){console.warn('med2 scene',e)}

  try{Object.assign(PLACE_N,{psy_group:'집단 상담',psy_keynote:'학회 기조강연',psy_center_open:'마음건강센터 개관식',dent_ribbon:'치과 개원 첫날',dent_network:'치과 네트워크 출범식',hanb_acupuncture:'침 치료실',hanb_decoction:'한방병원 탕전실',hanb_signboard:'한방병원 현판식',vet_farmcall:'농장 왕진',vet_wildrelease:'독수리 방사',vet_rescue_open:'동물 메디컬 그룹 개관',pharm_night:'심야 약국',pharm_100th:'약국 100호점 오픈',pharm_launch:'신약 발표회',nurse_nicu:'신생아 집중치료실',nurse_field:'재난 현장 야전 병원',nurse_pinning:'나이팅게일 선서식'})}catch(e){}
})();
