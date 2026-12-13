/* ===== 엔지니어·상담원 전용 장면 4곳 =====
 * factory_line 공장 생산 라인 · proto_lab 시제품 시험장 (엔지니어)
 * counsel_school 학교 상담실 · calm_room 마음 쉼터 (상담원) */
(function(){
  const PI=Math.PI;
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:cap||null});
  const mk=(root)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||16),sph=r=>new THREE.SphereGeometry(r,14,10);
    const plant=(x,z,s)=>{s=s||1;M(cyl(.22*s,.36*s,12),0xb8683a,x,.18*s,z);M(sph(.38*s),0x3a8a4a,x,.66*s,z);M(sph(.27*s),0x4aa05a,x+.15*s,.95*s,z+.04*s)};
    const sign=(x,y,z,w,h,txt,bg,fg,ry,fs)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+(fs||Math.round(ch*.46))+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const poster=(x,y,z,w,h,title,lines,bg,fg,ry,B)=>{B(ry?.04:w+.1,h+.1,ry?w+.1:.04,0x3a3a40,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*120),Math.round(h*120),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font="bold "+Math.round(cw*.11)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(title,cw/2,ch*.18);c.font=Math.round(cw*.08)+"px 'Malgun Gothic',sans-serif";c.fillStyle='#444';lines.forEach((t,i)=>c.fillText(t,cw/2,ch*.34+i*ch*.15))},root,x+(ry>0?.03:ry<0?-.03:0),y,z+(ry?0:.03),ry)};
    return {M,cyl,sph,plant,sign,poster};
  };
  const SP=(x,z)=>({stand:{x,y:0,z,yaw:PI},sit:{x,y:0,z,yaw:PI}});

  /* 🏭 공장 생산 라인 (16x11x5.2): 자동차 차체가 흐르는 조립 라인 · 용접 로봇(불꽃) · 천장 크레인 · 강철 기둥 · 배관 */
  (function(){
    const {root,B,o}=homeScene('factory_line',16,11,5.2,0x7a7e86,0xb8c2cc,0x3a4a5a,'concrete',null,SP(-2.4,3.2),{pos:[10,6.8,8],look:[0,1.2,-.6]},{hemi:.8,sun:.45},0xcfd8e0);
    const {M,cyl,sph,plant,sign,poster}=mk(root);
    const mat=(c,em,op)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1});
    /* 바닥: 체크무늬 철판 + 안전선 + 보행 통로(초록) */
    const dec=canvasPlane(15.6,10.6,936,636,(c,w,h)=>{c.fillStyle='#6a6e76';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=2;for(let x=0;x<w;x+=26)for(let y=0;y<h;y+=26){c.beginPath();c.moveTo(x,y+8);c.lineTo(x+12,y+20);c.stroke();c.beginPath();c.moveTo(x+12,y+8);c.lineTo(x,y+20);c.stroke()}c.fillStyle='rgba(60,170,90,.55)';c.fillRect(w*.04,h*.62,w*.92,h*.26);c.fillStyle='#ffd228';c.fillRect(w*.04,h*.60,w*.92,9);c.fillRect(w*.04,h*.88,w*.92,9);for(let i=0;i<36;i++){c.fillStyle=i%2?'#222':'#ffd228';c.fillRect(w*.04+i*24,h*.03,24,10)}},root,0,.03,0);dec.rotation.x=-PI/2;
    /* 벽: 골판 강판 + 파란 띠 + 높은 창문 + 강철 기둥과 지붕 보 */
    canvasPlane(16,3.8,960,230,(c,w,h)=>{c.fillStyle='#aab6c2';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=18){c.fillStyle=(x/18)%2?'#9aa8b6':'#bcc8d4';c.fillRect(x,0,14,h)}},root,0,2.9,-5.38);
    B(16,1.2,.2,0x2a5a9a,0,.6,-5.4);B(16,.1,.22,0xffd228,0,1.25,-5.4,{ns:true});
    for(let k=0;k<6;k++){B(2.2,.7,.1,0xe8f4ff,-6.5+k*2.6,4.3,-5.36,{ns:true});glow(2.0,.5,.04,0x9fd8ff,-6.5+k*2.6,4.3,-5.3,root)}
    for(const x of[-7.4,-3.2,1.2,5.4,7.6]){B(.34,5.2,.34,0x4a5a6a,x,2.6,-5.2);B(.5,.12,.5,0x2a3a4a,x,.06,-5.2,{ns:true});B(.7,.2,.6,0x4a5a6a,x,4.9,-5.2,{ns:true});M(cyl(.05,.5,8),0xd83a3a,x-.3,1.4,-4.9)}
    B(16,.3,.3,0x4a5a6a,0,5.0,-5.1);B(.3,.3,10.6,0x4a5a6a,-7.8,5.0,0);
    /* 배관: 벽 따라 굵은 파이프와 밸브, 탱크 */
    M(cyl(.22,15,14),0xd8a02a,0,3.4,-5.0).rotation.z=PI/2;M(cyl(.16,15,14),0x4a8ac8,0,3.0,-5.0).rotation.z=PI/2;M(cyl(.12,15,14),0xcc4a3a,0,2.7,-5.0).rotation.z=PI/2;
    for(const x of[-5.4,-.8,3.4]){B(.3,.3,.3,0x8a8a92,x,3.4,-5.0,{ns:true});M(cyl(.18,.1,10),0xd83a3a,x,3.7,-5.0)}
    M(cyl(.9,2.4,22),0xc8ccd2,-7.2,1.4,-3.2);M(sph(.9),0xc8ccd2,-7.2,2.6,-3.2).scale.set(1,.4,1);M(cyl(.9,.1,22),0x8a8a92,-7.2,.2,-3.2);
    /* 간판·전광판·안전 표지 */
    sign(-4,3.8,-5.28,3.6,.7,'안전 제일 · 헬멧 착용','#ffd228','#222');
    sign(3.2,3.7,-5.28,4.2,.8,'제 1 조립 라인','#1a3a6a','#ffffff');
    canvasPlane(3.2,1.1,320,110,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.fillStyle='#7aff9a';c.font="bold 28px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('오늘 생산 482대',14,40);c.fillStyle='#ffd23f';c.fillText('불량률 0.3%',14,86)},root,6.6,2.2,-5.28);
    poster(-6.2,2.3,-5.28,1.3,1.0,'작업 전 점검',['1 보호구 착용','2 비상 정지 확인','3 설비 점검'],'#fff8e0','#b02a2a',0,B);
    /* 컨베이어 + 자동차 차체 */
    const bodies=[];const belt=(z)=>{B(14,.5,1.6,0x2a2e36,0,.5,z);B(14,.1,1.5,0x14161a,0,.8,z,{ns:true});for(let k=0;k<15;k++)M(cyl(.16,1.5,10),0x7a7e86,-6.8+k*.97,.5,z).rotation.x=PI/2;for(const x of[-6.5,-2.2,2.2,6.5])B(.2,.5,1.6,0x20242a,x,.25,z,{ns:true});B(14,.08,.1,0xffd228,0,.86,z-.78,{ns:true});B(14,.08,.1,0xffd228,0,.86,z+.78,{ns:true})};
    belt(-3.2);belt(-.2);
    const carCols=[0xf4f4f4,0xb8c0c8,0xc83a3a,0x3a6ab8,0xf4f4f4,0x2a2a30];
    const makeCar=(c,bare)=>{const g=new THREE.Group();root.add(g);const bx=(w,h,d,cc,px,py,pz,op)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(cc,0,op));m.position.set(px,py,pz);g.add(m);return m};bx(2.0,.38,.9,c,0,.42,0);bx(1.0,.36,.82,c,-.1,.78,0);bx(.9,.28,.84,0x9fd8ff,-.1,.8,0,.45);for(const dx of[-.62,.62])for(const dz of[-.48,.48]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.14,14),mat(0x1a1a1e));w.rotation.x=PI/2;w.position.set(dx,.22,dz);g.add(w)}return g};
    for(const [z,off] of[[-3.2,0],[-.2,1.4]])for(let k=0;k<5;k++){const g=makeCar(carCols[(k+(z<-2?0:2))%6]);g.position.set(-6+k*3,.95,z);bodies.push({g,i:k,off,z})}
    /* 용접 로봇 3대 + 불꽃 */
    const arms=[],sparks=[];
    for(const [x,z] of[[-4,-1.7],[0.6,-1.7],[5,-1.7]]){B(.9,.4,.9,0x2a2a30,x,.2,z);const g=new THREE.Group();g.position.set(x,.4,z);root.add(g);const bx=(w,h,d,c2,px,py,pz,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c2));m.position.set(px,py,pz);(par||g).add(m);return m};
      bx(.5,.7,.5,0xff8a2a,0,.35,0);const up=new THREE.Group();up.position.set(0,.7,0);g.add(up);bx(.25,1.6,.25,0xff8a2a,0,.8,0,up);const fo=new THREE.Group();fo.position.set(0,1.6,0);up.add(fo);bx(.2,.2,1.5,0xff8a2a,0,0,.7,fo);bx(.14,.5,.14,0x2a2a30,0,-.25,1.4,fo);const sp=glow(.22,.22,.22,0xffd060,0,.7,0,root);sparks.push({m:sp,fo,x,z});arms.push({g,up,fo})}
    /* 천장 크레인: 레일 위를 다리 보가 오가고 후크가 매달림 */
    const crane=new THREE.Group();root.add(crane);const cb=(w,h,d,c,px,py,pz,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);(par||crane).add(m);return m};
    cb(.5,.4,10.6,0xffd228,0,4.65,0);cb(.9,.5,.9,0xd83a3a,0,4.4,-1.2);cb(.06,1.6,.06,0x2a2a30,0,3.6,-1.2);cb(.5,.3,.4,0x3a3a44,0,2.7,-1.2);cb(.4,.06,.4,0xffd228,0,2.5,-1.2);
    /* 부품 선반(엔진·배터리·바퀴) */
    B(5.2,2.4,.8,0x4a5a6a,-1.4,1.2,-4.6);for(const y of[.6,1.4,2.2])B(5.2,.08,.9,0x3a4a5a,-1.4,y,-4.6,{ns:true});
    for(let k=0;k<4;k++){B(.9,.5,.6,0x4a4e56,-3.2+k*1.1,.88,-4.6);M(cyl(.14,.3,10),0x8a8e96,-3.2+k*1.1,1.3,-4.6)}for(let k=0;k<5;k++)B(.8,.22,.6,0x3a8ae8,-3.4+k*1.0,1.7,-4.6,{ns:true});for(let k=0;k<5;k++){M(cyl(.3,.2,16),0x1a1a1e,-3.4+k*1.0,2.5,-4.6).rotation.x=PI/2}
    /* 가공 설비(CNC) + 제어실 + 드럼통 + 소화기 + 지게차 */
    B(1.8,1.7,1.4,0x3a6aa8,-6.6,.85,1.9);B(1.1,.9,.05,0x9fd8ff,-6.4,1.2,1.2,{ns:true}).material=mat(0x9fd8ff,0,.35);B(.5,.4,.1,0x1a1a20,-7.2,1.4,1.2,{ns:true});glow(.44,.3,.03,0x7aff9a,-7.2,1.4,1.17,root);
    B(3,.1,2.2,0x4a5a6a,6,.05,-4.2);B(3,2.4,.1,0x9fd8ff,6,1.25,-3.1,{ns:true}).material=mat(0x9fd8ff,0,.25);B(1.6,.9,.7,0x3a3a44,6,.45,-4.5);for(const dx of[-.5,.5]){B(.7,.5,.05,0x0a0a10,6+dx,1.2,-4.5);glow(.64,.44,.03,[0x1a4a8a,0x1a6a4a][dx>0?1:0],6+dx,1.2,-4.47,root)}
    for(const [x,z,c] of[[-7.3,1.2,0x2a5aa8],[-6.6,1.5,0x2a5aa8],[-7.2,2.1,0xc8a02a]])M(cyl(.34,.9,14),c,x,.45,z);
    for(const x of[-3.2,1.2])M(cyl(.12,.5,10),0xd83a3a,x+.3,.8,-4.9);
    B(1.6,1.1,1.0,0xffd228,4.6,.55,3.6);B(.2,2.6,.2,0x4a4a52,3.8,1.3,3.6);B(.8,.1,.2,0x6a6a72,3.5,.3,3.3);B(.8,.1,.2,0x6a6a72,3.5,.3,3.9);B(.9,.1,.9,0x2a2a30,4.6,1.2,3.6);
    for(let k=0;k<3;k++)M(cyl(.3,.2,16),0x1a1a1e,-6.2+k*.04,.1+k*.2,3.6).rotation.x=PI/2;B(2.4,.15,1.2,0x8a6a3a,-6.2,.08,3.6);
    /* 위험 표시 말뚝 */
    for(let k=0;k<5;k++){B(.2,.9,.2,k%2?0x222222:0xffd228,-7.3+k*1.0,.45,4.8,{ns:true})}
    /* 천장 돔 조명, 경광등 */
    for(const x of[-5,0,5])for(const z of[-3,1]){B(.03,1.0,.03,0x2a2a30,x,4.6,z,{ns:true});M(new THREE.ConeGeometry(.6,.4,18),0xdfe6ec,x,3.9,z);M(sph(.14),0xfff4d0,x,3.72,z,0xfff0b0)}
    const lamp=glow(.3,.3,.3,0xff3a2a,7.4,3.2,-5.0,root);
    addNpc(o,2.2,-.8,PI,{job:'엔지니어',pose:'idle',age:30,male:true,outfit:OUT(0x3a6ab0,0x2a2a38,0xffd228,0xffd228)});addNpc(o,-1.5,1.0,PI*.7,{job:'엔지니어',pose:'idle',age:27,male:false,outfit:OUT(0xe8e8ec,0x2a2a38,0xffd228,0xffd228)});
    plant(7.4,4.7,.8);
    o.tick=(T)=>{bodies.forEach(b=>{b.g.position.x=((T*.8+b.i*3+b.off)%15)-7.5});arms.forEach((a,i)=>{a.up.rotation.y=Math.sin(T*.9+i*1.3)*.8;a.fo.rotation.x=.4+Math.sin(T*1.6+i)*.4;a.g.rotation.y=Math.sin(T*.5+i)*.3});sparks.forEach((s,i)=>{const on=Math.sin(T*18+i*3)>-.1;s.m.visible=on;const p=new THREE.Vector3(0,-.3,1.5);s.fo.localToWorld(p);root.worldToLocal(p);s.m.position.copy(p).add(new THREE.Vector3((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25))});crane.position.x=Math.sin(T*.3)*5;lamp.visible=Math.sin(T*5)>-.2};
  })();

  /* 🔬 시제품 시험장 (14x10x4.6): 배터리 팩 시험대 · 환경 시험 챔버 · 동력계(회전) · 로봇 시험 셀(안전 울타리) · 3D 프린터 · 계측 랙 */
  (function(){
    const {root,B,o}=homeScene('proto_lab',14,10,4.6,0x9aa0a8,0xe6ecf2,0x4a5a6a,'tile',null,SP(-1.6,2.4),{pos:[8.4,5.6,7.6],look:[0,1.2,-.8]},{hemi:.85,sun:.35},0xe4eaf0);
    const {M,cyl,sph,plant,sign,poster}=mk(root);
    const mat=(c,em,op)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1});
    /* 바닥: 흰 타일 + 노란 구역선 + 초록 보행선 */
    const dec=canvasPlane(13.4,9.4,804,564,(c,w,h)=>{c.fillStyle='#aeb4bc';c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=2;for(let x=0;x<w;x+=60){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=60){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.strokeStyle='#ffd228';c.lineWidth=10;c.strokeRect(w*.16,h*.1,w*.68,h*.5);c.fillStyle='rgba(60,170,90,.55)';c.fillRect(w*.04,h*.7,w*.92,h*.07)},root,0,.03,0);dec.rotation.x=-PI/2;
    /* 뒷벽: 간판, 설계도, 그래프 모니터, 공구 벽 */
    B(14,.9,.2,0x3a5a8a,0,.45,-4.4);
    sign(0,3.8,-4.28,4.4,.7,'시제품 시험장 · TEST BED','#1a3a6a','#ffffff');
    canvasPlane(4.6,1.9,690,285,(c,w,h)=>{c.fillStyle='#1a4a8a';c.fillRect(0,0,w,h);c.strokeStyle='#ffffff66';c.lineWidth=2;for(let i=0;i<w;i+=36){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}for(let j=0;j<h;j+=36){c.beginPath();c.moveTo(0,j);c.lineTo(w,j);c.stroke()}c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(110,70,300,130);for(let k=0;k<5;k++)c.strokeRect(130+k*56,90,46,90);c.beginPath();c.arc(540,135,52,0,PI*2);c.stroke();c.beginPath();c.moveTo(410,135);c.lineTo(488,135);c.stroke();c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('배터리 팩 설계도 Rev.3  /  120kWh',20,34)},root,-3.6,2.5,-4.28);
    B(3.0,1.4,.1,0x0a0a10,.2,2.3,-4.34);canvasPlane(2.8,1.25,420,188,(c,w,h)=>{c.fillStyle='#0c1420';c.fillRect(0,0,w,h);c.strokeStyle='#1a3a5a';c.lineWidth=1;for(let i=0;i<w;i+=40){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}for(let j=0;j<h;j+=30){c.beginPath();c.moveTo(0,j);c.lineTo(w,j);c.stroke()}c.strokeStyle='#7aff9a';c.lineWidth=3;c.beginPath();for(let x=0;x<w;x+=6){const y=h*.5-Math.sin(x*.045)*h*.28*(1-x/w*.35);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.strokeStyle='#ffd23f';c.beginPath();for(let x=0;x<w;x+=6){const y=h*.72-Math.sin(x*.03+1)*h*.12;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#fff';c.font="14px 'Malgun Gothic',sans-serif";c.fillText('온도 42.3℃   전압 398V   방전 85%',10,16)},root,.2,2.3,-4.27);
    B(3.2,2.2,.15,0x8a6a40,4.6,1.95,-4.34);for(let k=0;k<12;k++)B(.1,.7,.05,[0xff8a2a,0x3a8ae8,0xcccccc,0xd83a3a][k%4],3.2+k*.24,2.1+((k*7)%3)*.22,-4.24,{ns:true});
    /* 중앙 시험대: 시제품 차대 + 배터리 팩 + 케이블 */
    B(5.2,.2,2.4,0x4a5a6a,0,.9,-2.0);for(const dx of[-2.4,2.4])B(.2,.9,2.2,0x3a4a5a,dx,.45,-2.0,{ns:true});B(5.2,.06,.08,0xffd228,0,1.02,-.8,{ns:true});
    B(2.6,.4,1.3,0x3a8ae8,-.4,1.2,-2.0);for(const dx of[-1.0,1.0])for(const dz of[-.55,.55]){M(cyl(.3,.18,16),0x2a2a30,-.4+dx,1.2,-2.0+dz).rotation.x=PI/2;M(cyl(.12,.2,10),0xcccccc,-.4+dx,1.2,-2.0+dz).rotation.x=PI/2}
    B(1.6,.3,1.0,0x2a2a32,-.4,1.55,-2.0);for(let k=0;k<8;k++)glow(.12,.04,.8,[0x7aff9a,0x3a8ae8][k%2],-1.0+k*.17,1.72,-2.0,root);
    B(.8,.5,.7,0x4a4a52,1.9,1.25,-2.0);glow(.7,.1,.6,0xffd23f,1.9,1.52,-2.0,root);
    for(const [x,c] of[[-1.2,0xd83a3a],[-.8,0x2a2a30],[.4,0xd83a3a],[.8,0x2a2a30]]){const cb=B(.04,.04,1.1,c,x,1.6,-1.4,{ns:true});cb.rotation.x=.25}
    /* 환경 시험 챔버 (서리 낀 유리문, 온도 표시) */
    B(2.6,2.6,1.9,0xcfd6dc,-5.4,1.3,-2.6);B(1.8,1.3,.06,0x9fd8ff,-5.4,1.4,-1.62,{ns:true}).material=mat(0xaee0ff,0xaaddff,.5);B(.5,.4,.06,0x0a0a10,-4.4,2.1,-1.62,{ns:true});glow(.44,.3,.03,0x7ad8ff,-4.4,2.1,-1.59,root);
    canvasPlane(.44,.3,88,60,(c,w,h)=>{c.fillStyle='#0a1420';c.fillRect(0,0,w,h);c.fillStyle='#7ad8ff';c.font="bold 22px sans-serif";c.textAlign='center';c.fillText('-40℃',w/2,38)},root,-4.4,2.1,-1.56);
    for(let k=0;k<6;k++)M(sph(.07),0xffffff,-5.9+k*.2,1.0+((k*3)%4)*.25,-1.58,0xaaddff,.7);
    /* 동력계: 회전하는 바퀴 + 센서 */
    B(2.2,.5,1.6,0x3a3a44,4.8,.25,-2.2);B(.3,1.2,.3,0x4a4a52,4.0,.9,-2.2);B(.3,1.2,.3,0x4a4a52,5.6,.9,-2.2);
    const wheel=new THREE.Group();wheel.position.set(4.8,1.2,-2.2);root.add(wheel);const wt=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.35,24),mat(0x1a1a1e));wt.rotation.z=PI/2;wheel.add(wt);for(let k=0;k<6;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(.4,.08,1.0),mat(0xcccccc));sp.rotation.x=k/6*PI;sp.position.x=.18;wheel.add(sp)}
    glow(.3,.2,.3,0xff4a2a,4.0,1.6,-2.2,root);
    /* 로봇 시험 셀: 노란 안전 울타리 + 작은 로봇 팔 */
    for(const [x,z,w,d] of[[5.2,.4,3.2,.08],[3.6,1.4,.08,2.0],[6.8,1.4,.08,2.0]]){B(w,1.2,d,0xffd228,x,.7,z).material=mat(0xffd228,0,.35)}
    for(const [x,z] of[[3.6,.4],[6.8,.4],[3.6,2.4],[6.8,2.4]])B(.1,1.3,.1,0xffd228,x,.65,z);
    B(.9,.3,.9,0x2a2a30,5.2,.15,1.5);const rg=new THREE.Group();rg.position.set(5.2,.3,1.5);root.add(rg);const rb=(w,h,d,c,px,py,pz,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);(par||rg).add(m);return m};rb(.4,.6,.4,0x3a8ae8,0,.3,0);const ru=new THREE.Group();ru.position.set(0,.6,0);rg.add(ru);rb(.2,1.2,.2,0x3a8ae8,0,.6,0,ru);const rf=new THREE.Group();rf.position.set(0,1.2,0);ru.add(rf);rb(.16,.16,1.1,0x3a8ae8,0,0,.5,rf);rb(.3,.08,.2,0x2a2a30,0,-.1,1.05,rf);
    /* 3D 프린터(출력 중) + 계측 랙 + 오실로스코프 작업대 */
    B(1.3,1.5,1.3,0xe8eef4,-2.9,.75,-3.3);B(1.1,.04,1.1,0xff8a2a,-2.9,.9,-3.3,{ns:true});glow(1.0,.8,.04,0x7ad8ff,-2.9,1.2,-2.62,root);const ph=B(.3,.2,.3,0x2a2a30,-2.9,1.5,-3.3);M(cyl(.12,.3,10),0xff8a2a,-2.9,1.0,-3.3);
    B(1.1,2.0,.8,0x2a2a32,2.2,1.0,-3.6);for(let k=0;k<5;k++){B(.9,.22,.04,0x1a1a20,2.2,.4+k*.32,-3.17,{ns:true});glow(.7,.08,.02,[0x7aff9a,0x3a8ae8,0xffd23f,0x7aff9a,0xff4a6a][k],2.2,.4+k*.32,-3.14,root)}
    B(2.6,.1,1.0,0x8a6a40,-5.0,.95,.6);for(const dx of[-1.1,1.1])B(.08,.9,.9,0x6a4020,-5.0+dx,.45,.6,{ns:true});
    for(let k=0;k<2;k++){B(.7,.5,.5,0x2a2a32,-5.6+k*1.1,1.25,.5);B(.6,.38,.03,0x0a0a10,-5.6+k*1.1,1.28,.26,{ns:true});glow(.54,.32,.02,0x7aff9a,-5.6+k*1.1,1.28,.23,root)}
    for(let k=0;k<4;k++)M(cyl(.07,.3,8),[0xe83a3a,0x3a8ae8,0xffd23f,0x3ad86a][k],-4.6+k*.3,1.15,.9);
    /* 4족 로봇 시제품(받침 위) */
    B(1.4,.5,.9,0x4a5a6a,-1.8,.25,.2);const dog=new THREE.Group();dog.position.set(-1.8,.7,.2);root.add(dog);const db=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(px,py,pz);dog.add(m)};db(.8,.25,.35,0xffd228,0,.3,0);db(.25,.2,.25,0x2a2a30,.45,.38,0);for(const dx of[-.3,.3])for(const dz of[-.18,.18])db(.08,.35,.08,0x2a2a30,dx,.08,dz);
    /* 비상 장비: 비상 정지 기둥, 세안기, 안전 표지 */
    B(.2,1.4,.2,0xd83a3a,6.2,.7,3.4);M(cyl(.15,.1,12),0xd83a3a,6.2,1.5,3.4);B(.5,.9,.3,0x2aa860,-6.6,.8,-3.6);M(cyl(.12,.04,10),0xffffff,-6.6,1.3,-3.4);sign(6.5,2.4,-1.4,1.7,.5,'시험 중 ▲ 출입 금지','#d83a3a','#ffffff',-PI/2);
    sign(-6.9,2.2,1.0,1.8,.5,'보안경 착용','#1a6ac8','#ffffff',PI/2);
    /* 천장: 케이블 트레이, 조명, 경광등 */
    B(13,.3,.5,0x6a7a8a,0,4.35,-3.4);
    for(const x of[-3,2.6])for(const z of[-1,2])glow(2.6,.08,.5,0xfafcff,x,4.45,z,root);
    const lamp=glow(.28,.28,.28,0xffa02a,3.4,3.6,-.4,root);
    plant(-6.5,-3.9,1.0);
    addNpc(o,2.8,-.2,PI*.6,{job:'엔지니어',pose:'idle',age:30,male:true,outfit:OUT(0xffffff,0x2a2a38,0xffffff)});addNpc(o,-3.2,-.4,PI*1.2,{job:'엔지니어',pose:'idle',age:26,male:false,outfit:OUT(0xe8eef4,0x2a2a38,0x3a8ae8)});
    o.tick=(T)=>{wheel.rotation.x=T*5;ru.rotation.y=Math.sin(T*.8)*1.0;rf.rotation.x=.5+Math.sin(T*1.4)*.5;ph.position.x=-2.9+Math.sin(T*1.8)*.3;ph.position.z=-3.3+Math.cos(T*1.3)*.25;lamp.visible=Math.sin(T*4)>-.1};
  })();

  /* 💬 학교 상담실 (10x8x4) */
  (function(){
    const {root,B,o}=homeScene('counsel_school',10,8,4,0xd8b888,0xf6ecdc,0xb89a68,'wood',null,{stand:{x:0,y:0,z:2.4,yaw:PI},sit:{x:1.3,y:0,z:.3,yaw:-PI/2}},{pos:[6.2,4.4,6.6],look:[0,1.3,-.6]},{hemi:.9,sun:.4},0xeee2cc);
    const {M,cyl,sph,plant,sign,poster}=mk(root);
    /* 벽: 창문, 커튼, 게시물, 아이들 그림 */
    B(3.2,2.0,.1,0xf4f4f0,-2.6,2.3,-3.94);B(2.9,1.7,.06,0xcfe8ff,-2.6,2.3,-3.9,{ns:true,glow:1});B(.06,1.7,.08,0xf4f4f0,-2.6,2.3,-3.86,{ns:true});B(.4,2.2,.06,0xf4c8a8,-4.4,2.3,-3.84,{ns:true});B(.4,2.2,.06,0xf4c8a8,-.8,2.3,-3.84,{ns:true});
    for(let k=0;k<5;k++)poster(1.2+k*.82,2.5+((k*3)%2)*.3,-3.9,.7,.8,'',[],['#ffd0e0','#d0e8ff','#fff0b0','#d8f0d0','#e8d0f0'][k],'#444',0,B);
    poster(4.6,2.4,-3.9,1.5,1.2,'마음 건강 수칙',['잘 자기','잘 먹기','털어놓기'],'#eaf6ff','#1a5a8a',0,B);
    sign(-4.9,2.6,.2,1.8,.5,'상담실','#6a8a5a','#ffffff',PI/2);
    poster(-4.94,1.9,-1.8,1.1,1.4,'친구와 잘 지내려면',['1 먼저 인사하기','2 마음 표현하기','3 도움 요청하기'],'#fff8e8','#b8602a',PI/2,B);
    /* 소파와 안락의자, 낮은 탁자와 휴지 */
    B(2.6,.5,1.0,0x8aa890,-1.4,.3,-2.8);B(2.6,.8,.25,0x7a9880,-1.4,.7,-3.3,{ns:true});B(.25,.55,1.0,0x7a9880,-2.7,.45,-2.8,{ns:true});B(.25,.55,1.0,0x7a9880,-.1,.45,-2.8,{ns:true});
    for(const [dx,c] of[[-.6,0xf4c8a8],[.6,0xf8e0a0]])B(.45,.4,.12,c,-1.4+dx,.62,-2.95,{ns:true});
    const chair=(x,z,ry,c)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;root.add(g);const bx=(w,h,d,cc,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:cc}));m.position.set(px,py,pz);g.add(m)};bx(.9,.4,.9,c,0,.45,0);bx(.9,.7,.18,c,0,.85,-.4);bx(.14,.5,.9,c,-.46,.65,0);bx(.14,.5,.9,c,.46,.65,0);for(const dx of[-.35,.35])for(const dz of[-.35,.35])bx(.08,.28,.08,0x6a4a2a,dx,.14,dz)};
    chair(-1.0,.3,PI/2,0xc8885a);chair(1.3,.3,-PI/2,0x8aa8c8);
    M(cyl(.5,.06,22),0xe8d8b8,.15,.55,.3);M(cyl(.07,.5,8),0x6a4a2a,.15,.27,.3);B(.3,.14,.2,0xffffff,.15,.65,.2,{ns:true});M(cyl(.07,.12,10),0xf4ecdc,.3,.62,.5);
    /* 곰 인형, 모래놀이 상자, 책장, 어항 */
    M(sph(.22),0xc89868,-1.9,.62,-2.8);M(sph(.16),0xc89868,-1.9,.92,-2.8);
    B(1.4,.5,.9,0x6a4a2a,3.6,.25,-3.2);B(1.3,.1,.8,0xe8d8a8,3.6,.55,-3.2,{ns:true});
    B(.6,2.4,.5,0x7a5a3a,4.6,1.2,-1.0);for(let r=0;r<4;r++)for(let k=0;k<3;k++)B(.14,.4,.34,[0x8a6aa8,0x4a7acc,0xe8a838,0x4acc8a][(r+k)%4],4.4+k*.16,.6+r*.52,-1.0,{ns:true});
    B(1.0,.7,.5,0x4a5a6a,-4.0,.35,1.6);B(.9,.6,.4,0x9fd8ff,-4.0,1.0,1.6,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.45});for(let k=0;k<3;k++)M(sph(.06),[0xff9a2a,0xffd23f,0xff6a6a][k],-4.2+k*.2,1.0+k*.04,1.6,0x552200);
    B(1.8,.1,.9,0x8a5a30,3.8,1.0,2.0);for(const dx of[-.8,.8])B(.08,1.0,.8,0x6a4020,3.8+dx,.5,2.0,{ns:true});B(.5,.04,.36,0xc8c8cc,3.8,1.07,2.0,{ns:true});B(.5,.3,.03,0xc8c8cc,3.8,1.25,1.86,{ns:true});
    plant(-4.4,-3.4,1.3);plant(4.6,3.2,1.1);
    M(new THREE.ConeGeometry(.3,.3,16),0xf4d890,-4.2,2.5,-.8);B(.03,.7,.03,0x6a4a2a,-4.2,3.0,-.8,{ns:true});
    const L=new THREE.PointLight(0xffd8a0,.8,14);L.position.set(0,3.4,0);root.add(L);
    addNpc(o,-1.0,.3,-PI/2,{pose:'sit',age:16,male:false,outfit:OUT(0xcfe0f0,0x2a2a38)});
  })();

  /* 🛋️ 마음 쉼터 (9x7x3.8) */
  (function(){
    const {root,B,o}=homeScene('calm_room',9,7,3.8,0xe8d8c0,0xf8ecf0,0xd8b8c0,'wood',null,SP(.4,1.8),{pos:[5.6,4.0,5.6],look:[0,1.0,-.4]},{hemi:.95,sun:.4},0xf4e4ee);
    const {M,cyl,sph,plant,sign,poster}=mk(root);
    /* 구름 벽화와 별 줄전구 */
    canvasPlane(7,2.6,700,260,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bfe0ff');g.addColorStop(1,'#fff0f6');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const [x,y,r] of[[120,80,36],[160,70,44],[210,84,34],[480,140,40],[530,128,50],[590,142,36]]){c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}c.fillStyle='#ffd23f';c.beginPath();c.arc(620,50,26,0,PI*2);c.fill()},root,0,2.0,-3.44);
    for(let k=0;k<16;k++){const x=-3.8+k*.5;glow(.12,.12,.12,[0xffe08a,0xff8fb8,0x8fd3ff,0xa0e8b0][k%4],x,3.4-Math.abs(Math.sin(k*.6))*.2,-3.35,root)}
    sign(-2.2,3.0,-3.4,2.6,.6,'마음 쉼터 🌿','#f4c8d8','#6a3a4a');
    /* 푹신한 바닥(러그), 빈백, 쿠션, 담요 */
    const rug=canvasPlane(5.6,4,560,400,(c,w,h)=>{c.fillStyle='#f4c8d8';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#ffffffaa';for(let i=0;i<9;i++){c.beginPath();c.arc(70+i*55,h/2+((i%2)?30:-30),16,0,PI*2);c.fill()}},root,0,.03,.2);rug.rotation.x=-PI/2;
    for(const [x,z,c] of[[-1.8,-.6,0xa0d8c8],[1.8,-.8,0xf8c070],[-2.2,1.4,0xc8a8e8],[2.4,1.2,0x8ac8f0]])M(sph(.55),c,x,.38,z).scale.set(1,.65,1);
    for(const [x,z,c] of[[-.6,-.8,0xffd0e0],[.5,-.4,0xd0e8ff],[1.0,.6,0xfff0b0]])B(.5,.14,.5,c,x,.1,z,{ns:true});
    B(1.6,.1,1.1,0xf8e8f0,0,.12,-.2,{ns:true});B(.6,.3,.9,0xc8a8e8,-1.2,.2,.4,{ns:true});
    /* 그림 그리기 테이블, 책 코너, 화분, 디퓨저 */
    B(1.8,.08,1.0,0xb88a58,-3.2,.7,-1.6);for(const dx of[-.8,.8])B(.08,.7,.8,0x8a6a40,-3.2+dx,.35,-1.6,{ns:true});
    for(let k=0;k<5;k++)M(cyl(.025,.28,6),[0xe83a3a,0x3a8ae8,0xffd23f,0x3ad86a,0xff8a3a][k],-3.7+k*.12,.88,-1.5);B(.5,.02,.4,0xfafaf8,-2.6,.76,-1.6,{ns:true});
    B(.4,2.0,3.2,0xc8a070,-4.2,1.0,0);for(let r=0;r<4;r++)for(let k=0;k<9;k++)B(.34,.34,.14,[0xf8a8c8,0x8ac8f0,0xf8d070,0xa8d8a8][(r+k)%4],-4.04,.4+r*.46,-1.4+k*.32,{ns:true});
    plant(3.6,-2.6,1.3);plant(-3.8,2.6,1.1);plant(3.8,2.8,.9);
    M(cyl(.12,.3,10),0xf4ecdc,3.4,.45,-1.0);M(cyl(.025,.4,6),0xffffff,3.4,.85,-1.0,0x555555,.25);
    B(.06,.9,.06,0x6a4a2a,3.9,.45,.8,{ns:true});M(new THREE.ConeGeometry(.3,.3,16),0xf8d8a0,3.9,1.0,.8,0xffe0a0);
    const L=new THREE.PointLight(0xffd0e0,.9,14);L.position.set(0,3.0,0);root.add(L);
    addNpc(o,-1.8,-.6,PI*.4,{pose:'sit',age:15,male:true,y:.1,outfit:OUT(0xe8d0b0,0x2a2a38)});
  })();
})();
