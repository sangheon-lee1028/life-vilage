/* ===== 경찰·소방 공동 훈련 3곳 + 경찰 전용 5곳 + 소방 전용 5곳 ===== */
(function(){
  const PI=Math.PI;
  const flat=(m)=>{m.rotation.x=-PI/2;return m};
  /* ---------- 🏃 공동 훈련: 운동장 트랙 · 체력단련실 · 장애물 코스 ---------- */
  (function(){   // 훈련 트랙 (달리기)
    const k=GK('academy_track',22,14,6,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[12,8,11],look:[0,.6,-.4]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    flat(canvasPlane(18,10.4,900,520,(c,cw,ch)=>{c.fillStyle='#b8523a';c.beginPath();c.ellipse(cw/2,ch/2,cw*.49,ch*.47,0,0,Math.PI*2);c.fill();c.fillStyle='#6aa84a';c.beginPath();c.ellipse(cw/2,ch/2,cw*.33,ch*.3,0,0,Math.PI*2);c.fill();c.strokeStyle='#f4f4f4';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.ellipse(cw/2,ch/2,cw*(.34+i*.04),ch*(.31+i*.04),0,0,Math.PI*2);c.stroke()}c.fillStyle='#fff';c.fillRect(cw/2-4,ch*.02,8,ch*.13)},k.root,0,.04,-.4));
    B(5,.1,2.4,0x6aa84a,0,.1,-.4,{ns:true});
    B(.2,1.6,.2,0x6a6a72,-6.4,.8,-4.9,{ns:true});B(3.2,1.2,.2,0xe8e8f0,-6.4,1.8,-4.9,{ns:true});k.sign('종합 훈련장',-6.4,1.9,-4.78,3,.8,'#fff','#2a3a6a');
    for(let i=0;i<5;i++)B(2.6,.3+i*.28,.7,0xb8b8c0,6.8,.3+i*.15,-5+i*.7,{ns:true}).position.y=.18+i*.26;
    for(let i=0;i<8;i++)B(.2,.34,.2,0xff7a2a,-7.6+i*.5,.17,4.7,{ns:true});
    const lanes=[[[-6.6,-.4],[0,-4.1],[6.6,-.4],[0,3.3]],[[-7,-.4],[0,-4.5],[7,-.4],[0,3.7]],[[-7.4,-.4],[0,-4.9],[7.4,-.4],[0,4.1]]];
    lanes.forEach((p,i)=>{for(let j=0;j<3;j++)k.walk(p,2.3+i*.15,j*3+i,(i+j)%2===0,24+i+j,GKTRAIN([0x4a7ac8,0xc84a4a,0x4aa86a][(i+j)%3]))});
    k.npc(-2.4,.4,PI*.5,'idle',true,42,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));k.npc(2.8,-.4,-PI*.5,'wave',true,36,GKOUT(0xe8e8f0,0x1a2a4a));
  })();
  (function(){   // 체력단련실
    const k=GK('academy_gym',16,10,4.6,0x6a6a72,0xe0e0e8,0x4a4a56,'concrete');const {B,M,zb}=k;
    k.sign('체력단련장 · 강한 체력이 강한 구조를 만든다',0,3.6,zb+.1,8,.6,'#fff','#2a3a6a',26);
    for(let i=0;i<4;i++){B(.1,2.8,.1,0x3a3a42,-6+i*1.6,1.4,zb+.8,{ns:true});B(.1,2.8,.1,0x3a3a42,-5+i*1.6,1.4,zb+.8,{ns:true});B(1,.06,.06,0xcfcfd8,-5.5+i*1.6,2.7,zb+.8,{ns:true})}
    for(let i=0;i<3;i++){B(1.8,.5,.8,0x2a2a32,-1+i*2.6,.25,.6);B(2.4,.08,.08,0x8a8a92,-1+i*2.6,1.1,.6,{ns:true});for(const dx of[-1.1,1.1]){M(new THREE.CylinderGeometry(.34,.34,.14,12),0x1a1a1a,-1+i*2.6+dx,1.1,.6).rotation.z=PI/2}}
    for(let i=0;i<4;i++){B(.1,3.6,.1,0xc8b890,5.8+i*.5,2.2,-3.2,{ns:true});B(.1,.1,.1,0x6a4a2a,5.8+i*.5,.4,-3.2,{ns:true})}
    for(let r=0;r<3;r++)B(3.4,.1,1.6,[0x3a7ac8,0xc83a3a,0x3aa86a][r],-5,.06,.2+r*1.7,{ns:true});
    for(const [x,z] of[[4.4,2.4],[5.4,3.2],[6.4,2.4]])M(new THREE.SphereGeometry(.28,10,8),0x8a4a2a,x,.3,z);
    B(12,2.4,.06,0x9ac8e8,0,1.6,zb+.04,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9ac8e8,transparent:true,opacity:.22});
    k.npc(-5.4,zb+2.2,PI,'lift',true,24,GKTRAIN(0x4a7ac8));k.npc(-3.8,zb+2.2,PI,'lift',false,23,GKTRAIN(0xc84a4a));k.npc(-1,1.6,PI,'lift',true,25,GKTRAIN(0x4aa86a));k.npc(1.6,1.6,PI,'lift',true,26,GKTRAIN(0xc8a84a));k.npc(-5,1,0,'run',false,24,GKTRAIN(0xa84ac8));
    k.npc(3.4,-1.4,0,'idle',true,44,GKOUT(0xe8e8f0,0x1a2a4a));
  })();
  (function(){   // 장애물 코스
    const k=GK('obstacle_course',22,12,5,0x9a7a4a,0xbfe0f4,0x7a5a32,'concrete',{pos:[12,6,10.4],look:[0,1,-.6]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    B(22,.05,12,0xa88a58,0,.04,0,{ns:true});
    B(.3,3.4,5,0x8a6a3a,-7,1.7,-1);B(.3,.1,5,0xc8a868,-7,3.4,-1,{ns:true});B(.4,.1,.4,0xc83a3a,-6.7,2.4,-2,{ns:true});B(.6,.06,.1,0xe8d8b8,-6.8,1.3,-1.5,{ns:true});
    for(let i=0;i<6;i++){M(new THREE.TorusGeometry(.5,.2,8,16),0x2a2a2a,-3.8+(i%2)*.5,.2,.4+i*.6).rotation.x=PI/2}
    B(4.4,.14,.3,0x7a5a32,2.6,.8,1.4);B(.14,.8,.14,0x5a3a22,.6,.4,1.4,{ns:true});B(.14,.8,.14,0x5a3a22,4.6,.4,1.4,{ns:true});
    for(let i=0;i<3;i++)B(.1,2.4,.1,0x7a5a32,7+i*2,1.2,-3,{ns:true});B(6,.08,.08,0x8a8a92,8,2.4,-3,{ns:true});for(let i=0;i<5;i++)B(.06,.6,.06,0x8a8a92,5.5+i*1,2.1,-3,{ns:true});
    for(let r=0;r<4;r++)for(let c=0;c<5;c++)B(.04,.04,.5,0x7a5a32,6.2+c*.5,.8+r*.5,2.6,{ns:true}).rotation.y=0;B(.1,2.6,.1,0x5a3a22,6,1.3,2.6,{ns:true});B(.1,2.6,.1,0x5a3a22,8.5,1.3,2.6,{ns:true});B(2.7,.06,.06,0x8a6a3a,7.2,2.6,2.6,{ns:true});
    for(let i=0;i<5;i++)B(.1,.6,.1,0x5a3a22,-1+i*.8,.3,-3.6,{ns:true});
    k.walk([[-9,4],[9,4],[9,3.4],[-9,3.4]],2.2,0,true,25,GKTRAIN(0x4a7ac8));k.walk([[9,4.8],[-9,4.8],[-9,4.2],[9,4.2]],2,4,false,24,GKTRAIN(0xc84a4a));
    k.npc(-6.4,1.2,PI*.5,'carry',true,26,GKTRAIN(0x4aa86a));k.npc(-6.2,-3.6,-PI*.5,'idle',true,45,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));k.npc(4.8,-1.2,PI,'wave',true,38,GKOUT(0xe8e8f0,0x1a2a4a));
    k.sign('종합 장애물 코스',0,3.8,zb+.1,5,.8,'#fff','#7a3a1a');B(5.4,1,.1,0xd8b84a,0,3.8,zb+.04,{ns:true});
  })();
  /* ---------- 🚔 경찰 전용 5곳 ---------- */
  (function(){   // 강력계 형사실
    const k=GK('detective_office',16,10,4,0x7a7a82,0xe8e4dc,0x5a5a62,'concrete');const {B,M,zb}=k;
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4.4+c*4.4,z=-.4+r*2.8;k.desk(x,z,2.6,1,[0x7a6a52,0x6a6a72][(r+c)%2],true);k.papers(x-.7,.86,z+.1,4);k.chair(x,z+.9,0x3a3a46);k.npc(x,z+.9,PI,'sit',(r+c)%2===0,30+r*4+c*3,GKOUT([0xe8e8f0,0xc8d8e8][(r+c)%2],0x3a3a4a))}
    B(6,2.4,.1,0xf4f4f6,-2.6,2.2,zb+.1,{ns:true});canvasPlane(5.8,2.2,580,220,(c,cw,ch)=>{c.fillStyle='#f4f4f6';c.fillRect(0,0,cw,ch);c.strokeStyle='#c83a3a';c.lineWidth=3;const pts=[[70,60],[200,120],[330,50],[470,110],[260,170]];c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();pts.forEach((p,i)=>{c.fillStyle='#e8d8a8';c.fillRect(p[0]-26,p[1]-34,52,64);c.fillStyle='#777';c.fillRect(p[0]-20,p[1]-28,40,36);c.fillStyle='#222';c.font='14px sans-serif';c.fillText('피해자'+(i+1),p[0]-24,p[1]+24)})},k.root,-2.6,2.2,zb+.2);
    k.sign('강력계',4.6,3.4,zb+.1,2.4,.6,'#fff','#2a3a6a');B(3.4,2.2,.1,0xe8d8a8,5.6,2.1,zb+.1,{ns:true});for(let i=0;i<4;i++)k.sign('수배',4.2+(i%2)*1.5,2.5-Math.floor(i/2)*.9,zb+.18,1.1,.8,'#c83a3a','#f4e8c8',18);
    B(1,1.6,.8,0x3a3a46,7.2,.8,-3.4);B(.8,.5,.06,0x6a8ab8,7.2,1.3,-3);B(.6,.4,.5,0xd8d8e0,7.2,1.8,-3.4,{ns:true});
    for(let i=0;i<5;i++)B(.2,.14,.2,0x8a5a3a,-6.4+i*.4,.86,3.8,{ns:true});
    k.lamp(0,3.6,0,0xf4f8ff,.9,14);
  })();
  (function(){   // 사건 현장 (밤 골목)
    const k=GK('crime_scene',18,11,5.6,0x3a3a42,0x2a2a38,0x2a2a32,'concrete',{pos:[10,5.4,9.2],look:[0,1,-.6]},{hemi:.5,sun:.1},0x0e1018);const {B,M,zb}=k;
    for(const x of[-6,6]){B(6,4.6,.4,x<0?0x5a4a42:0x4a4a52,x,2.3,zb);for(let i=0;i<3;i++){B(1,1.2,.1,0x2a2a32,x-1.8+i*1.8,2.8,zb+.22,{ns:true});if(i!==1)glow(.9,1,.05,0xffd88a,x-1.8+i*1.8,2.8,zb+.26,k.root)}}
    B(6,.06,5,0x2a2a32,0,.05,-1.2,{ns:true});B(.6,.8,.6,0x3a4a3a,-1.8,.4,zb+1);B(.8,.7,.5,0x6a4a2a,2,.35,zb+1.2);
    const tape=[];for(let i=0;i<2;i++){const t=B(9,.18,.03,0xf4d83a,0,1.2+i*.5,1.6,{ns:true});tape.push(t)}for(const x of[-4.6,4.6])B(.08,1.9,.08,0x8a8a92,x,.95,1.6,{ns:true});
    for(let i=0;i<4;i++){B(.34,.34,.34,0xf4d83a,-1.4+i*1.1,.2,-.6+(i%2)*1.2,{ns:true});k.sign(String(i+1),-1.4+i*1.1,.45,-.4+(i%2)*1.2,.3,.3,'#222','#f4d83a',22)}
    B(1.7,.12,.5,0x8a4a4a,0,.07,-.4,{ns:true});
    for(const [x,z] of[[-4.4,3.2],[7.2,-2.4]]){B(2.4,.8,1.2,x<0?0xf4f4f6:0x2a4a7a,x,.6,z);B(1.4,.6,1,x<0?0xf4f4f6:0x2a4a7a,x,1.2,z,{ns:true});for(const dx of[-.8,.8])M(new THREE.CylinderGeometry(.28,.28,.2,10),0x15151c,x+dx,.28,z+.6).rotation.z=PI/2}
    const lr=glow(.4,.14,.3,0xff2a2a,-4.7,1.6,3.2,k.root),lb=glow(.4,.14,.3,0x2a6aff,-4.1,1.6,3.2,k.root),L1=k.lamp(-4.4,2,3.2,0xff2a2a,0,12),L2=k.lamp(7.2,2,-2.4,0x2a6aff,0,12);
    const WH=GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,cap:0xf4f4f6});
    k.npc(-.4,.6,PI,'idle',true,35,WH);k.npc(.8,-1.6,0,'idle',false,29,WH);k.npc(-2.6,1.6,PI*.4,'idle',true,44,GKCOP());k.npc(3,1.2,-PI*.4,'idle',false,31,GKCOP());
    k.o.tick=(T)=>{const f=Math.sin(T*8)>0;L1.intensity=f?1.6:0;L2.intensity=f?0:1.6;try{lr.material.color.setHex(f?0xff2a2a:0x3a0a0a);lb.material.color.setHex(f?0x0a1a3a:0x2a6aff)}catch(e){}tape.forEach((t,i)=>{t.rotation.z=Math.sin(T*3+i)*.03})};
  })();
  (function(){   // 112 종합상황실
    const k=GK('dispatch_112',16,10,4.2,0x1a2238,0x14182a,0x2a3a5a,'concrete',{pos:[9,5.4,8.4],look:[0,1.5,-1]},{hemi:.5,sun:.15},0x0a0e1a);const {B,M,zb}=k;
    B(13,3,.2,0x0a0e1a,0,2.6,zb+.1,{ns:true});
    canvasPlane(12.6,2.8,1260,280,(c,cw,ch)=>{c.fillStyle='#0a1a2a';c.fillRect(0,0,cw,ch);c.strokeStyle='#2a4a6a';c.lineWidth=2;for(let i=0;i<22;i++){c.beginPath();c.moveTo(i*60,0);c.lineTo(i*60+(i%3)*20,ch);c.stroke()}for(let j=0;j<6;j++){c.beginPath();c.moveTo(0,j*50);c.lineTo(cw,j*50+(j%2)*30);c.stroke()}const t=performance.now()/1000;for(let i=0;i<14;i++){c.fillStyle=i%3===0?'#ff4a4a':'#2aff8a';c.beginPath();c.arc(80+((i*131)%1100),30+((i*71)%200),9,0,Math.PI*2);c.fill()}c.fillStyle='#ffd23f';c.font='bold 26px sans-serif';c.fillText('112 신고 접수 현황',20,36)},k.root,0,2.6,zb+.22);
    const dots=[];for(let i=0;i<6;i++)dots.push(glow(.18,.18,.04,0xff4a4a,-5+i*2,3.5,zb+.26,k.root));
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4.4+c*4.4,z=-.4+r*2.6;k.desk(x,z,3,.9,0x2a3a5a);k.mon(x-.8,1.08,z-.2,0x6ad0ff);k.mon(x,1.08,z-.2,0xffb84a);k.mon(x+.8,1.08,z-.2,0x6aff9a);k.chair(x,z+.9,0x1a2238);k.npc(x,z+.9,PI,'sit',(r+c)%2===0,27+r*3+c*2,GKOUT(0x2a4a7a,0x1a2a4a,{jacket:0x2a4a7a}));B(.1,.2,.2,0x1a1a22,x+1.2,1.0,z+.1,{ns:true})}
    k.sign('112 종합상황실',-5.4,3.9,zb+.12,3,.5,'#9ad8ff','#0a1a2a',26);k.lamp(0,3.6,0,0x6a9aff,.8,16);
    k.o.tick=(T)=>{dots.forEach((d,i)=>{try{d.material.color.setHex(Math.sin(T*3+i*1.7)>0?0xff4a4a:0x4a0a0a)}catch(e){}})};
  })();
  (function(){   // 유치장
    const k=GK('lockup',14,9,3.6,0x8a8a92,0xcfd0d8,0x5a5a62,'concrete');const {B,M,zb}=k;
    for(let c=0;c<3;c++){const x=-4.4+c*3.4;B(3,.06,3,0x6a6a72,x,.04,zb+1.8,{ns:true});B(.1,2.8,3,0xb8b8c0,x-1.5,1.4,zb+1.8,{ns:true});B(.1,2.8,3,0xb8b8c0,x+1.5,1.4,zb+1.8,{ns:true});for(let i=0;i<9;i++)B(.06,2.8,.06,0x3a3a42,x-1.4+i*.35,1.4,zb+3.2,{ns:true});B(3,.08,.08,0x3a3a42,x,2.8,zb+3.2,{ns:true});B(3,.08,.08,0x3a3a42,x,.5,zb+3.2,{ns:true});B(2.4,.4,.8,0x7a6a52,x,.25,zb+.8);B(.5,.5,.5,0xcfcfd8,x+.9,.25,zb+2.6,{ns:true})}
    B(1.2,2.2,.1,0x4a4a52,-4.4,1.1,zb+.1,{ns:true});
    k.desk(3.6,.8,3.2,1.2,0x6a6a72,true);k.papers(3,.86,.8,4);B(.7,.9,.04,0xf4f4f6,3.6,1.5,.3,{ns:true});k.chair(3.6,2.1,0x2a3a5a);
    k.sign('유치장 · 면회 신청',5.2,2.9,zb+.1,2.4,.5,'#fff','#2a3a6a',20);
    B(.8,1.4,.4,0xe8e8ee,-6.2,.7,3.6);for(let i=0;i<3;i++)B(.4,.06,.04,0x8a8a92,-6.2,.5+i*.4,3.8,{ns:true});
    k.npc(3.6,2.1,PI,'sit',true,46,GKCOP());k.npc(-4.4,zb+2,0,'sit',true,30,GKOUT(0xe8e0d0,0x8a8a92));k.npc(-1,zb+1.6,0,'idle',true,27,GKOUT(0xc8d8e8,0x4a4a56));
    k.lamp(0,3.2,1,0xf0f4ff,.9,12);
  })();
  (function(){   // 교통 단속
    const k=GK('traffic_stop',18,10,5,0x6a6a72,0xbfe0f4,0x7a7a82,'concrete',{pos:[10.8,5,9],look:[0,.8,-.4]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    B(18,.05,6.4,0x3a3a42,0,.04,-.4,{ns:true});for(let i=0;i<9;i++)B(1,.03,.14,0xf4f4f6,-8+i*2,.06,-.4,{ns:true});B(18,.04,.1,0xf4d83a,0,.07,-3.5,{ns:true});
    for(let i=0;i<7;i++)B(.7,.04,.5,0xf4f4f6,5.8,.06,-3.2+i*.9,{ns:true});
    B(18,.3,1.6,0xa8a8b0,0,.15,3.8);B(18,5,.3,0x9ab8c8,0,2.5,zb);
    for(let i=0;i<6;i++){B(.3,.6,.3,0xff7a2a,-7+i*.9,.3,2.2,{ns:true});B(.34,.1,.34,0xf4f4f6,-7+i*.9,.35,2.2,{ns:true})}
    B(.2,2.8,.2,0x6a6a72,-4.8,1.4,-3.6);B(1.4,.8,.5,0xe8e8ee,-4.8,3,-3.6);k.sign('속도 단속 중',-4.8,3,-3.34,1.2,.5,'#c83a3a','#f4e8a8',18);M(new THREE.CylinderGeometry(.18,.18,.3,12),0x1a1a22,-4.8,2.4,-3.3).rotation.x=PI/2;
    B(2.6,.9,1.2,0xf4f4f6,3,.6,2.2);B(1.6,.6,1,0xf4f4f6,3,1.2,2.2,{ns:true});B(2.6,.18,1.22,0x2a4a7a,3,.7,2.2,{ns:true});for(const dx of[-.8,.8])M(new THREE.CylinderGeometry(.28,.28,.2,10),0x15151c,3+dx,.28,2.8).rotation.z=PI/2;
    const lr=glow(.4,.12,.3,0xff2a2a,2.6,1.6,2.2,k.root),lb=glow(.4,.12,.3,0x2a6aff,3.4,1.6,2.2,k.root);
    B(.5,.7,1.2,0xf4f4f6,-2,.55,2.4);B(.3,.5,.3,0x2a4a7a,-2,1.1,2.1,{ns:true});
    const car=B(2.4,.9,1.2,0xc83a3a,-9,.6,-1.2);B(1.4,.6,1,0xe8c8c8,-9,1.2,-1.2,{ns:true});car.userData.car=1;const car2=B(2.4,.9,1.2,0x2a6ac8,9,.6,.2);B(1.4,.6,1,0xc8d8e8,9,1.2,.2,{ns:true});
    k.npc(-.4,1.2,PI,'wave',true,33,GKOUT(0xe8f0a8,0x1a2a4a,{cap:0x1a2a4a}));k.npc(1,2.8,PI,'idle',false,29,GKCOP());k.npc(-3,2.6,PI*.4,'idle',true,41,GKOUT(0x6a5a4a,0x3a3a3a));
    const cars=[car,car2];
    k.o.tick=(T)=>{const f=Math.sin(T*8)>0;try{lr.material.color.setHex(f?0xff2a2a:0x3a0a0a);lb.material.color.setHex(f?0x0a1a3a:0x2a6aff)}catch(e){}car.position.x=((T*3+9)%22)-11;car2.position.x=9-((T*2.4)%22)};
  })();
  /* ---------- 🚒 소방 전용 5곳 ---------- */
  (function(){   // 장비실
    const k=GK('equipment_room',15,9,4.2,0x8a8a92,0xd8d4cc,0x6a6a72,'concrete');const {B,M,zb}=k;
    for(let i=0;i<7;i++){const x=-6+i*2;B(.08,.8,.08,0x5a5a62,x,2.6,zb+.4,{ns:true});B(1.1,.1,.4,0x5a5a62,x,3,zb+.4,{ns:true});B(.9,1.4,.3,0xd8a82a,x,2.2,zb+.5,{ns:true});B(.4,.34,.4,0xe8d84a,x,3.1,zb+.55,{ns:true});B(.7,1,.3,0x3a3a42,x,.7,zb+.5,{ns:true});B(.28,.5,.3,0x1a1a1a,x-.2,.28,zb+.9,{ns:true});B(.28,.5,.3,0x1a1a1a,x+.2,.28,zb+.9,{ns:true})}
    for(let i=0;i<5;i++){M(new THREE.CylinderGeometry(.22,.22,1.1,12),0x6a8aa8,-6+i*.7,.6,zb+2.4);B(.2,.12,.2,0x2a2a2a,-6+i*.7,1.2,zb+2.4,{ns:true})}
    for(let i=0;i<3;i++){M(new THREE.CylinderGeometry(.6,.6,.5,16),0xc83a3a,4+i*1.6,.5,zb+2.4).rotation.x=PI/2;B(.14,.8,.14,0x4a4a52,4+i*1.6,.4,zb+2.4,{ns:true})}
    B(4,.1,1.4,0x6a4a2a,2.4,.95,-1);k.papers(1.4,1.0,-1,3);for(let i=0;i<3;i++)B(.4,.34,.5,0xe8d84a,2+i*.8,1.14,-1,{ns:true});B(1.6,.9,.14,0xf4f4f6,5.8,1.7,-1.4,{ns:true});k.sign('장비 점검표',5.8,1.7,-1.31,1.4,.8,'#222','#f4f4f6',18);
    k.sign('장비실 · 오늘의 점검은 내일의 생명',0,3.7,zb+.1,6.6,.6,'#fff','#8a2a2a',24);
    k.npc(2.4,-.2,PI,'idle',true,34,GKFIRE(0x3a3a42));k.npc(-3,zb+2,0,'idle',false,29,GKFIRE(0xc83a3a));k.npc(5,2,PI*.5,'carry',true,38,GKFIRE(0xd8a82a));
    k.lamp(0,3.6,0,0xf4f8ff,.9,14);
  })();
  (function(){   // 훈련탑 (로프 하강)
    const k=GK('rescue_tower',16,12,9,0x8a8a82,0xbfe0f4,0x6a6a72,'concrete',{pos:[11,6.6,11],look:[0,3.6,-1.6]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    B(5,8.4,3.4,0xb8523a,0,4.2,-2.6);for(let f=0;f<4;f++)for(let i=0;i<3;i++){B(.9,1.2,.1,0x2a2a32,-1.4+i*1.4,1.5+f*2,-.88,{ns:true});B(1.1,.1,.4,0x6a6a72,-1.4+i*1.4,.95+f*2,-.7,{ns:true})}
    B(5.4,.3,3.8,0x4a4a52,0,8.5,-2.6);B(.1,1.4,3.8,0xe8e8ee,-2.7,9.2,-2.6,{ns:true});B(5.4,.1,.1,0xe8e8ee,0,9.9,-.7,{ns:true});
    B(.12,8,.12,0xe8d84a,-2.3,4,-.4,{ns:true});B(.12,8,.12,0xe8d84a,2.3,4,-.4,{ns:true});
    B(.08,8,.08,0xe8e8ee,.2,4.2,-.4,{ns:true});
    const man=new THREE.Group();man.position.set(.2,6,-.3);k.root.add(man);const Bm=Bx(man);Bm(.5,.8,.34,0xd8a82a,0,0,0,{ns:true});Bm(.34,.34,.34,0xe8d84a,0,.6,0,{ns:true});Bm(.18,.7,.18,0x3a3a42,-.12,-.7,.1,{ns:true});Bm(.18,.7,.18,0x3a3a42,.12,-.7,.1,{ns:true});
    B(7,.3,3.2,0x3a5a8a,0,.15,3,{ns:true});B(6,.1,2.8,0x6a8ab8,0,.4,3,{ns:true});
    for(let i=0;i<4;i++){M(new THREE.CylinderGeometry(.14,.14,1,10),0x6a8aa8,-6+i*.5,.5,-3.6)}
    for(let i=0;i<3;i++)B(1.4,.12,.12,0xc83a3a,-6.4+i*.9,.3,3.6,{ns:true});
    k.sign('119 구조 훈련탑',0,10,-.7,4,.7,'#fff','#8a2a2a');
    k.o.tick=(T)=>{man.position.y=5.4+Math.sin(T*.6)*2.6};
    k.npc(-3.6,3.4,PI,'idle',true,42,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));k.npc(3.2,2.6,PI,'wave',true,26,GKFIRE(0x3a3a42));k.npc(-2.2,.8,PI,'idle',false,25,GKFIRE(0xc83a3a));
  })();
  (function(){   // 산불 진화
    const k=GK('forest_fire',20,14,7,0x4a6a3a,0x8a6a5a,0x3a4a2a,'grass',{pos:[11,6.4,12],look:[0,1.6,-1.4]},{hemi:.6,sun:.3},0x6a4a3a);const {B,M,zb}=k;
    B(20,.06,14,0x3a4a2a,0,.04,0,{ns:true});
    for(const [x,z,s] of[[-7,-4,1.4],[-4,-5,1.1],[0,-5.2,1.5],[5,-4.6,1.3],[8,-3,1.2],[-8,0,1.2],[7.6,1.6,1.1]]){B(.4*s,3*s,.4*s,0x4a3422,x,1.5*s,z);for(let i=0;i<4;i++)M(new THREE.ConeGeometry((1.2-i*.22)*s,1.4*s,9),0x2a5a32,x,(2.2+i*.8)*s,z,0x0a1a0a)}
    const fl=[];for(let i=0;i<16;i++){const x=-7+i*.9+RND(),z=-4.4+RND()*3.4;const m=M(new THREE.ConeGeometry(.5+RND()*.4,1.4+RND()*1.2,7),i%2?0xff7a1a:0xff4a1a,x,.8,z,0xff4a0a,.85);m.userData.ph=RND()*6;fl.push(m)}
    const sm=[];for(let i=0;i<10;i++){const m=M(new THREE.SphereGeometry(1,10,8),0x4a4a4a,-6+i*1.4,4,-4+RND()*2,0,.4);m.userData.ph=RND();sm.push(m)}
    const heli=new THREE.Group();heli.position.set(5.6,5.4,-.6);k.root.add(heli);const Hh=Bx(heli);Hh(1.8,.8,.8,0xd83a3a,0,0,0,{ns:true});Hh(1.6,.2,.2,0xd83a3a,1.6,.1,0,{ns:true});Hh(.1,.7,.1,0x2a2a2a,0,.6,0,{ns:true});const rot=Hh(3.8,.05,.2,0x2a2a2a,0,.95,0,{ns:true});Hh(.08,1,.08,0x2a2a2a,.2,-.8,0,{ns:true});Hh(.6,.3,.5,0x8a8a92,.2,-1.3,0,{ns:true});
    const l=k.lamp(-1,1.4,-3.6,0xff7a2a,1.2,18);
    k.walk([[-3,2],[3,2],[3,1.4],[-3,1.4]],.5,0,true,32,GKFIRE(0xd8a82a));k.npc(-2.2,3.4,0,'carry',true,36,GKFIRE(0xd8a82a));k.npc(2.6,3.2,0,'idle',false,28,GKFIRE(0xc83a3a));k.npc(-5.2,2.6,PI*.3,'idle',true,40,GKFIRE(0x3a3a42));
    for(let i=0;i<6;i++)B(.1,.1,3.6,0xc83a3a,-3+i*1.2,.1,.4,{ns:true}).rotation.y=0;B(.5,.5,.5,0xd83a3a,-5.6,.5,3.6,{ns:true});
    k.o.tick=(T)=>{fl.forEach((m,i)=>{const s=1+Math.sin(T*8+m.userData.ph)*.18;m.scale.set(s,1+Math.sin(T*10+m.userData.ph)*.22,s)});sm.forEach((m)=>{const p=(T*.12+m.userData.ph)%1;m.position.y=3+p*4;m.scale.setScalar(.8+p*1.6);m.material.opacity=.4*(1-p)});rot.rotation.y=T*22;heli.position.x=5.6+Math.sin(T*.4)*2;l.intensity=1+Math.sin(T*9)*.3};
  })();
  (function(){   // 119 종합상황실
    const k=GK('dispatch_119',16,10,4.2,0x2a1a1a,0x1a1214,0x4a2a2a,'concrete',{pos:[9,5.4,8.4],look:[0,1.5,-1]},{hemi:.5,sun:.15},0x0e0808);const {B,M,zb}=k;
    B(13,3,.2,0x0a0808,0,2.6,zb+.1,{ns:true});
    canvasPlane(12.6,2.8,1260,280,(c,cw,ch)=>{c.fillStyle='#14090a';c.fillRect(0,0,cw,ch);c.fillStyle='#2a1818';for(let i=0;i<20;i++)for(let j=0;j<5;j++)c.fillRect(20+i*60,20+j*52,52,44);c.fillStyle='#ffd23f';c.font='bold 26px sans-serif';c.fillText('119 출동 현황',20,36);c.font='bold 20px sans-serif';const rows=[['화재','관악구 신림동','출동 중','#ff6a3a'],['구조','강남구 역삼동','현장 도착','#2aff8a'],['구급','마포구 합정동','이송 중','#6ad0ff'],['화재','노원구 상계동','진화 완료','#c8c8d0']];rows.forEach((r,i)=>{c.fillStyle=r[3];c.fillText(r[0]+'  '+r[1]+'  '+r[2],40,90+i*48)})},k.root,0,2.6,zb+.22);
    const sirens=[];for(let i=0;i<5;i++)sirens.push(glow(.3,.3,.06,0xff3a2a,-5+i*2.5,3.9,zb+.3,k.root));
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4.4+c*4.4,z=-.4+r*2.6;k.desk(x,z,3,.9,0x3a2a2a);k.mon(x-.8,1.08,z-.2,0xffb84a);k.mon(x,1.08,z-.2,0x6ad0ff);k.mon(x+.8,1.08,z-.2,0x6aff9a);k.chair(x,z+.9,0x2a1a1a);k.npc(x,z+.9,PI,'sit',(r+c)%2===1,28+r*3+c*2,GKOUT(0xc83a3a,0x2a2a3a,{jacket:0xc83a3a}))}
    k.sign('119 종합상황실',-5.4,3.9,zb+.12,3,.5,'#ffd8a8','#2a0a0a',26);k.lamp(0,3.6,0,0xff9a6a,.8,16);
    k.o.tick=(T)=>{sirens.forEach((s,i)=>{try{s.material.color.setHex(Math.sin(T*5+i*1.3)>0?0xff3a2a:0x3a0a0a)}catch(e){}})};
  })();
  (function(){   // 수난 구조 (홍수)
    const k=GK('flood_rescue',18,12,5,0x5a7a9a,0x8a98a8,0x4a5a6a,'concrete',{pos:[10.6,6,10.4],look:[0,.4,-.8]},{hemi:.75,sun:.35},0x8a98a8,{x:3.4,y:0,z:1.8,yaw:Math.PI});const {B,M,zb}=k;
    const water=M(new THREE.PlaneGeometry(18,12,24,16),0x4a6a8a,0,.5,0,0x0a1a2a,.82);water.rotation.x=-PI/2;water.userData.water=1;   /* 물은 딛는 면이 아니다(정리 규칙이 사람을 물 위로 올리지 않게) */
    const pos=water.geometry.attributes.position;
    for(const [x,z] of[[-6,-3],[-2.4,-4],[5,-3.4]]){B(3,2.2,2.4,0xc8b898,x,.6,z);B(3.4,.3,2.8,0x8a4a3a,x,1.85,z);B(.6,.9,.1,0x2a2a32,x,1.4,z+1.22,{ns:true})}
    B(.3,2.6,.3,0x4a3a2a,7.4,1.3,-4);for(let i=0;i<5;i++)B(.5,.12,.3,0x8a6a4a,7.4,1.8+i*.1,-3.6+i*.5,{ns:true});
    const boat=new THREE.Group();boat.position.set(.4,.6,1.4);k.root.add(boat);const Bb=Bx(boat);Bb(3.6,.5,1.5,0xe8603a,0,0,0,{ns:true});Bb(3.2,.2,1.1,0xf4f4f6,0,.3,0,{ns:true});Bb(.3,.4,.3,0x2a2a2a,1.6,.5,0,{ns:true});
    const lines=B(.06,.06,6,0xf4f4f6,-2,1.6,-1,{ns:true});
    const rain=[];for(let i=0;i<110;i++){const m=glow(.02,.45,.02,0xc8d8f0,(RND()-.5)*18,RND()*5,(RND()-.5)*12,k.root);m.userData.s=.12+RND()*.1;rain.push(m)}
    k.o.tick=(T)=>{for(let i=0;i<pos.count;i++){pos.setZ(i,Math.sin(T*1.4+pos.getX(i)*.8+pos.getY(i)*.5)*.08)}pos.needsUpdate=true;boat.position.y=.62+Math.sin(T*1.6)*.06;boat.rotation.z=Math.sin(T*1.2)*.04;for(const m of rain){m.position.y-=m.userData.s*3;if(m.position.y<.5)m.position.y=5}};
    const R=GKFIRE(0xe8603a);addNpc(k.o,.2,1.4,PI*.5,{job:'소방관',pose:'idle',age:33,male:true,outfit:R,y:.62});addNpc(k.o,1.2,1.4,PI,{job:'소방관',pose:'carry',age:29,male:true,outfit:R,y:.62});addNpc(k.o,-.8,1.4,0,{pose:'idle',age:56,male:false,outfit:GKOUT(0xc8a8e8,0x4a4a5a),y:.62});
    k.walk([[-6.4,4.6],[6.4,4.6],[6.4,4.2],[-6.4,4.2]],.6,0,true,30,R);
  })();
})();
