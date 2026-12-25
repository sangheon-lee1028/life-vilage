/* ===== 🧠 정신과 의사 새 장소 =====
 * 1-2 psy_er_night   야간 응급 당직 — 새벽 3시 간호 스테이션, CCTV 화면, 진정되는 환자, 보호사, 깜빡이는 호출등
 * 1-2 psy_case_conf  아침 증례 회의 — 스크린 앞에서 증례 발표하는 레지던트, 둘러앉은 전공의들, 교수님
 * 2-3 psy_sleep_lab  수면다원검사실 — 뇌파 센서를 단 환자, 유리창 너머 관제 모니터에 흐르는 뇌파, 달밤
 * 4-5 psy_campaign   마음건강 박람회 — 야외 광장 부스, 풍선, 줄 선 시민들, 현수막
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('psy-more scene',e)}};
  const DOC=c=>GKOUT(0xf4f4f0,0x3a3a46,{jacket:c||0xf4f4f0});
  const NURSE=GKOUT(0xa8d8e8,0xa8d8e8);
  const GUARD=GKOUT(0x2a3a5a,0x2a2a32,{cap:0x2a3a5a});
  const HAIR=[0x2b1d14,0x6a3d1e,0x2c3856,0x151517,0x8a2a3a,0xc87a3a];
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const last=k=>k.root.children[k.root.children.length-1];

  /* ---------- 1-2: 야간 응급 당직 ---------- */
  W(()=>{const k=init(GK('psy_er_night',16,11,3.6,0xc8ccd0,0xd4e0d8,0x6a7a72,'concrete',{pos:[6.2,5,7.4],look:[-.4,1.1,-1.6]},{hemi:.7,sun:.25},0x1a1e24,{x:-1.6,y:0,z:-2.6,yaw:0}));const{B,zb}=k;
    /* 침대 3개 + 커튼 */
    const lampR=[];for(let i=0;i<3;i++){const x=-5.4+i*3.2;B(1.1,.4,2,0xe8eef0,x,.5,zb+1.3);B(1.14,.12,2.04,0x8aa8c8,x,.75,zb+1.3,{ns:true});B(.9,.2,.5,0xffffff,x,.9,zb+.6,{ns:true});
      B(.05,2.4,.05,0xa8a8b0,x+1.2,1.2,zb+1.3,{ns:true});B(.04,.04,1.2,0xa8a8b0,x+1.2,2.4,zb+.7,{ns:true});
      k.mon(x,1.7,zb+.2,[0x4aff8a,0x4ad8ff,0xffd23f][i]);lampR.push(G(k,.2,.12,.1,i===1?0xff3a3a:0x3aff7a,x-.6,2.7,zb+.1))}
    k.npc(-2.2,zb+1.4,0,'sit',false,29,GKOUT(0xe8e4f4,0xb8b8d0));k.npc(-2.4,zb+2.6,PI,'readst',false,31,NURSE);
    /* 침대 위 환자 (진정되어 앉아 있음) · 보호사 둘 */
    k.npc(1.1,zb+1.4,PI*.9,'idle',true,34,GUARD);k.npc(-4.7,zb+2.6,-PI*.5,'idle',true,38,GUARD);
    /* 간호 스테이션 + 모니터 + CCTV */
    B(5,1,.9,0xd8dce0,-1.6,.5,-1.6);B(5.1,.06,1,0xf4f4f8,-1.6,1.03,-1.6);
    for(let i=0;i<3;i++)k.mon(-3.2+i*1.5,1.06,-1.8,[0x4aff8a,0x4ad8ff,0x8a8aff][i]);
    const st={t:0};canvasPlane(3.2,1.7,320,170,(c,w,h)=>{c.fillStyle='#06080c';c.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=6+(i%2)*158,y=6+Math.floor(i/2)*82;c.fillStyle='#14202a';c.fillRect(x,y,150,76);c.fillStyle='#8ab8c8';c.fillRect(x+30,y+34,90,6);c.fillStyle=i===(Math.floor(st.t)%4)?'#ff4a4a':'#4aff8a';c.beginPath();c.arc(x+10,y+10,4,0,PI*2);c.fill();c.fillStyle='#a8c8d8';c.font='11px monospace';c.fillText('ROOM 0'+(i+1),x+60,y+14)}},k.root,2.8,2.5,zb+.06);const cctv=CPS[CPS.length-1];
    k.sign('응급 · 정신과 당직',-5,3.15,zb+.06,3,.4,'#ffffff','#2a6a8a',22);
    /* 시계: 03:12 */
    canvasPlane(.9,.9,90,90,(c,w,h)=>{c.fillStyle='#fafaf4';c.beginPath();c.arc(w/2,h/2,42,0,PI*2);c.fill();c.strokeStyle='#14141a';c.lineWidth=4;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2-10,h/2-24);c.moveTo(w/2,h/2);c.lineTo(w/2+32,h/2-14);c.stroke()},k.root,-1,2.9,zb+.06);
    /* 아래 커피잔 · 차트 */
    B(.2,.02,.28,0xffffff,-.2,1.07,-1.7,{ns:true});B(.1,.1,.1,0xe8e4d8,.4,1.1,-1.5);
    k.lamp(-1,3.2,-1.6,0xe8f4ff,.9,10);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)%2===0)cctv.run();lampR.forEach((l,i)=>l.visible=i===1?Math.sin(T*6)>0:true)});GFIN(k)});

  /* ---------- 1-2: 아침 증례 회의 ---------- */
  W(()=>{const k=init(GK('psy_case_conf',16,11,3.8,0xb8a888,0xe8e4d8,0x6a5a4a,'wood',{pos:[5.6,5.2,8],look:[-.2,1.4,-1.8]},{hemi:1,sun:.45},0xe8e4d8,{x:-1.2,y:0,z:-3.4,yaw:0}));const{B,zb}=k;
    /* 스크린: 증례 슬라이드 */
    const st={t:0};canvasPlane(7,3.6,700,360,(c,w,h)=>{c.fillStyle='#fafaf6';c.fillRect(0,0,w,h);c.fillStyle='#2a4a6a';c.fillRect(0,0,w,64);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('증례 발표 · 32세 여성, 우울 삽화',24,44);
      c.fillStyle='#14141a';c.font="22px 'Malgun Gothic',sans-serif";['주소 · 2개월간 불면과 무기력','과거력 · 산후 우울 병력','치료 · 약물 + 인지행동치료'].forEach((t,i)=>c.fillText('• '+t,30,110+i*36));
      c.fillStyle='#e8eef4';c.fillRect(380,90,290,230);c.strokeStyle='#2a4a6a';c.lineWidth=3;c.beginPath();for(let x=0;x<=280;x+=5){const y=300-60-Math.sin(x*.05+st.t)*30-x*.2;x?c.lineTo(386+x,y):c.moveTo(386,y)}c.stroke();c.fillStyle='#6a6a7a';c.font="16px sans-serif";c.fillText('PHQ-9  22 → 9 (8주)',420,310)},k.root,-.6,2.5,zb+.06);const scr=CPS[CPS.length-1];
    /* 옆 화이트보드 */
    B(2.6,1.6,.06,0xf4f4f6,5.2,2.3,zb+.1);B(2.7,1.7,.04,0x8a8a92,5.2,2.3,zb+.07,{ns:true});k.sign('감별 진단',5.2,2.8,zb+.14,1.4,.24,'#14141a','#f4f4f6',16);
    /* 회의 탁자 + 앉은 전공의 6명 (뒷모습) */
    B(8,.08,1.6,0x6a4a2a,-.8,.88,.9);for(const x of[-4.6,3])for(const dz of[-.6,.6])B(.1,.86,.1,0x4a3a2a,x,.43,.9+dz,{ns:true});
    for(let i=0;i<6;i++){const x=-4+i*1.4;k.chair(x,2.2,0x3a3a46);k.npc(x,2.2,PI,'sit',i%2===0,27+i,DOC(i%3?0xf4f4f0:0xe8f0f4));B(.34,.02,.26,0xfafaf0,x,.93,1.1,{ns:true});B(.1,.1,.1,0xe8e4d8,x+.35,.97,.8)}
    /* 교수님: 팔짱 · 발표대 */
    k.npc(3.6,-2.8,-PI*.6,'idle',true,58,GKSUIT(0x3a3a46));B(1,1.1,.6,0x8a6a3a,-1.2,.55,-3.9);B(.9,.04,.5,0xc8a060,-1.2,1.12,-3.9,{ns:true});
    k.sign('○○병원 정신건강의학과 · 월요 증례 회의',-5,3.5,zb+.06,5,.34,'#f4f0e0','#2a4a6a',20);
    k.lamp(0,3.4,-1,0xfff4e0,.8,10);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)%2===0)scr.run()});GFIN(k)});

  /* ---------- 2-3: 수면다원검사실 ---------- */
  W(()=>{const k=init(GK('psy_sleep_lab',14,10,3.4,0x6a7a8a,0x2a3446,0x3a4a5a,'concrete',{pos:[5.4,4.2,6.8],look:[0,1,-1.8]},{hemi:.35,sun:.1},0x0a0e18,{x:3.6,y:0,z:-2.4,yaw:-PI*.6}));const{B,zb}=k;
    /* 검사 침대 + 환자 + 센서 */
    B(2.2,.5,3.2,0xe8eef0,-2.4,.45,-2.6);B(2.24,.14,3.24,0x6a8aa8,-2.4,.78,-2.6,{ns:true});B(.9,.22,.5,0xffffff,-2.4,.96,-3.8,{ns:true});
    addNpc(k.o,-2.4,-3.2,PI,{pose:'sit',y:.16,age:41,male:false,outfit:GKOUT(0x8aa8c8,0x8aa8c8)});
    const cap=SPH(k,.26,0xe8e4d8,-2.4,2.0,-3.2,0x101010);cap.scale.set(1,.7,1);
    for(let i=0;i<5;i++){const w=B(.02,.02,1.6,[0xff4a4a,0x4aff8a,0x4ad8ff,0xffd23f,0xffffff][i],-2.4+(i-2)*.25,1.9-i*.04,-2.4,{ns:true});w.rotation.x=.5}
    B(.5,.4,.3,0x3a3a46,-2.4,1.6,-1.2);
    /* 달밤 창 */
    canvasPlane(4,2,400,200,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1230');g.addColorStop(1,'#2a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff4d0';c.beginPath();c.arc(300,60,26,0,PI*2);c.fill();c.fillStyle='#ffffff';for(let i=0;i<40;i++)c.fillRect((i*97)%w,(i*53)%(h*.8),2,2);c.strokeStyle='#14141a';c.lineWidth=8;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke()},k.root,-2.6,2.2,zb+.06);
    /* 관제 유리창 · 모니터 책상 (오른쪽) */
    k.M(new THREE.BoxGeometry(.08,2.4,5),0x9ad8f4,1.4,1.4,-2,0x103040,.22);B(.14,.1,5,0x2a2a32,1.4,2.62,-2,{ns:true});
    const st={t:0};canvasPlane(3.4,1.5,340,150,(c,w,h)=>{c.fillStyle='#04060a';c.fillRect(0,0,w,h);const cols=['#4aff8a','#4ad8ff','#ffd23f','#ff8a4a'];for(let r=0;r<4;r++){c.strokeStyle=cols[r];c.lineWidth=2;c.beginPath();for(let x=0;x<w;x+=3){const y=22+r*33+Math.sin(x*.07+st.t*3+r)*7*Math.sin(x*.013+r)+Math.sin(x*.31+st.t*5)*2;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.fillStyle='#a8c8d8';c.font='13px monospace';c.fillText('EEG  N2  02:48',8,h-8)},k.root,4.6,2.3,zb+.06);const eeg=CPS[CPS.length-1];
    B(3.6,.08,1,0x3a3e4a,4,.9,-2.6);B(.06,.88,.06,0x2a2a32,2.4,.45,-2.6,{ns:true});B(.06,.88,.06,0x2a2a32,5.6,.45,-2.6,{ns:true});
    for(let i=0;i<3;i++)k.mon(2.9+i*1,1.08,-2.8,[0x4aff8a,0x4ad8ff,0xffd23f][i]);k.chair(3.6,-1.8,0x14141a);
    k.sign('수면다원검사실 · 야간 검사 중',-2.4,3.1,zb+.06,4,.36,'#8ad8ff','#0a1220',20);
    k.lamp(-2.4,3,-2.6,0x6a9aff,.5,8);k.lamp(4,2.6,-2.6,0xffe8b0,.5,6);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*10)%2===0)eeg.run()});GFIN(k)});

  /* ---------- 4-5: 마음건강 박람회 ---------- */
  W(()=>{const k=init(GK('psy_campaign',34,22,10,0xc8c8b8,0x8ac0e8,0x6a8a6a,'concrete',{pos:[3.4,5.4,9.6],look:[0,1.6,-4.4]},{hemi:1.1,sun:.9},0xa8d4f0,{x:-.6,y:0,z:-3.6,yaw:0}));const{B,zb}=k;
    OPEN(k,['#6ab0e8','#bfe0f4','#f4f0e0']);
    /* 큰 현수막 */
    k.sign('마음건강 박람회 · 괜찮아요 캠페인',0,4.4,-8,9,.9,'#ffffff','#2a8a6a',38);
    /* 부스 4개 */
    const BOOTH=[['마음 검진',0xe8403a],['스트레스 측정',0x3a6ae8],['상담 부스',0xf4b83a],['명상 체험',0x3aa86a]];
    BOOTH.forEach(([t,c],i)=>{const x=-8+i*5.4,z=-6.4;B(3.6,.9,1.4,0xf4f4f0,x,.45,z);B(3.8,.1,1.6,c,x,2.8,z-.1);for(const dx of[-1.8,1.8])B(.1,2.8,.1,0x8a8a92,x+dx,1.4,z+.6,{ns:true});B(3.8,.5,.1,c,x,2.5,z+.7,{ns:true});k.sign(t,x,2.5,z+.78,3,.4,'#ffffff','#'+c.toString(16).padStart(6,'0'),22);
      k.npc(x-.7,z-.4,0,'wave',i%2===0,27+i*4,DOC());k.npc(x+.7,z-.4,0,'idle',i%2!==0,30+i*3,i===1?NURSE:DOC())});
    /* 줄 서 있는 시민들 */
    const cr=[];for(let b=0;b<4;b++)for(let i=0;i<4;i++)cr.push({x:-8+b*5.4+(i%2?.5:-.5),y:0,z:-3+i*1.2,yaw:0,top:[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xf4f4f6][(b+i)%5],bottom:0x3a3a46,hair:HAIR[(b*3+i)%6],ph:b+i*.4});PEOPLE(k,cr,{anim:'still'});
    /* 풍선 */
    const bal=[];for(let i=0;i<22;i++){const x=-14+i*1.3;bal.push({m:SPH(k,.3,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a][i%5],x,4.8,-1-(i%3)*2.4,0x202020),x,z:-1-(i%3)*2.4,ph:i*.5});B(.01,2.8,.01,0xeeeeee,x,3.4,-1-(i%3)*2.4,{ns:true})}
    /* 가운데: 하트 조형 */
    const heart=SPH(k,.7,0xe8608a,5.6,2,-3.4,0x401020);heart.scale.set(1.2,1,.5);k.sign('마음에도 진료가 필요해요',5.6,.8,-3,2.4,.4,'#2a8a6a','#ffffff',16);
    k.ticks.push(T=>{bal.forEach(b=>b.m.position.set(b.x+Math.sin(T*.8+b.ph)*.15,4.8+Math.sin(T*1.1+b.ph)*.18,b.z));heart.scale.set(1.2+Math.sin(T*3)*.06,1+Math.sin(T*3)*.05,.5)});GFIN(k)});
})();
