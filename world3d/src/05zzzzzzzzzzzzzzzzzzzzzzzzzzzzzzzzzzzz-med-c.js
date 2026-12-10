/* ===== 의료 개인 장면 C: 약사 · 간호사 (3단계 · 4단계 · 5단계) ===== */
(function(){
  const PI=Math.PI;
  const PHAR=(c)=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6,tie:c||null});
  const NUR=(c)=>GKOUT(c||0xf8b8c8,c||0xf8b8c8);
  const medBoxes=(k,x,z,w,rows,y0)=>{const cols=[0xe8403a,0x3a6ae8,0x3aa86a,0xf4d83a,0xf4f4f6,0x8a3ac8];for(let r=0;r<rows;r++){k.B(w,.05,.5,0xcfcfd8,x,y0+r*.5,z,{ns:true});for(let i=0;i<Math.floor(w/.34);i++)k.B(.26,.3+((i*3+r)%3)*.06,.34,cols[(i+r*2)%cols.length],x-w/2+.2+i*.34,y0+r*.5+.2,z,{ns:true})}};
  /* ================= 💊 약사 ================= */
  (function(){   // 3단계: 개국한 내 약국
    const k=GK('pharma_own',18,11,4.4,0xf0eee8,0xf8faf6,0x3aa86a,'concrete');const {B,M,zb}=k;
    B(16,3.4,.3,0xe8ecea,0,1.7,zb+.15,{ns:true});for(let s=0;s<3;s++)medBoxes(k,-5.2+s*5.2,zb+.4,4.6,5,.4);
    k.sign('○○ 약국 · 처방 조제 · 복약 상담',0,3.9,zb+.1,7,.6,'#fff','#3aa86a',20);
    B(2.8,1.1,1,0xf4f8f4,-2.6,.55,-1.4);B(3,.1,1.2,0x8ac8a8,-2.6,1.15,-1.4,{ns:true});B(2.8,1.1,1,0xf4f8f4,2.6,.55,-1.4);B(3,.1,1.2,0x8ac8a8,2.6,1.15,-1.4,{ns:true});k.mon(-3.2,1.5,-1.5,0x6aff9a);k.mon(2,1.5,-1.5,0x6ad0ff);
    M(new THREE.CylinderGeometry(.3,.3,.06,16),0x3aa86a,-.4,2.6,-1.4);B(.2,.6,.06,0x3aa86a,-.4,2.6,-1.4,{ns:true});B(.6,.2,.06,0x3aa86a,-.4,2.6,-1.4,{ns:true});
    k.npc(-2.6,-2.4,0,'idle',true,38,PHAR(0x3aa86a));k.npc(2.6,-2.4,0,'idle',false,29,PHAR(0x3aa86a));
    k.npc(-2.6,.2,PI,'idle',false,72,GKOUT(0xc8a8e8,0x6a5a7a));k.npc(2.6,.2,PI,'idle',true,34,GKOUT(0x8ac8e8,0x3a3a4a));for(let i=0;i<3;i++)k.npc(-.6+i*1.2,2.4,PI,'idle',i%2===0,24+i*14,GKOUT([0xe8a0a0,0xe8d88a,0xa8d8a8][i],0x3a3a4a));
    B(1.2,1.4,.5,0xf4f4f6,7.4,.7,2);for(let i=0;i<4;i++)B(.5,.3,.3,[0xe8a0a0,0xa0c8e8,0xe8d88a,0xa8d8a8][i],7.4,.4+i*.3,2.3,{ns:true});for(let i=0;i<3;i++)B(.9,.5,.9,0x3aa86a,-6+i*1.1,.25,4.6);
    k.plant(8.2,-3.6,1.5);k.lamp(0,3.8,0,0xf8fff8,1,16);
  })();
  (function(){   // 4단계: 약국 체인 본사·물류센터
    const k=GK('pharma_chain',28,17,7,0xd8dadc,0xf0f2f2,0x3aa86a,'concrete',{pos:[16,9,14],look:[0,1.8,-2.6]},{hemi:1,sun:.5},0xe8eef0);const {B,M,zb}=k;
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-10+c*4,z=-6.4+r*0;B(.2,5,.2,0x6a6a72,x-1.4,2.5,-6.4+r*0-.0);B(.2,5,.2,0x6a6a72,x+1.4,2.5,-6.4);for(let s=0;s<4;s++){B(2.8,.1,1,0x6a6a72,x,.6+s*1.2,-6.4,{ns:true});for(let i=0;i<5;i++)B(.4,.7,.7,[0xe8403a,0x3a6ae8,0xf4d83a,0xf4f4f6,0x3aa86a][(i+s+c)%5],x-1.1+i*.55,1.05+s*1.2,-6.4,{ns:true})}}
    B(8,.3,1.2,0x4a4a52,6,.5,0);for(let i=0;i<10;i++)B(.5,.4,.5,[0xe8e0c8,0xf4f4f6][i%2],2.4+i*.8,.85,0,{ns:true});B(8,.06,.06,0xe8403a,6,1.2,.8,{ns:true});
    const fork=new THREE.Group();fork.position.set(-6,0,3);k.root.add(fork);const Fb=Bx(fork);Fb(1.4,1.2,1,0xe8b83a,0,.9,0,{ns:true});Fb(.1,2,.1,0x2a2a2a,.7,1.4,0,{ns:true});Fb(.8,.1,1,0x8a8a92,1.2,.4,0,{ns:true});Fb(.6,.5,.6,0xe8e0c8,1.3,.65,0,{ns:true});for(const dz of[-.4,.4]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.2,10),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(-.3,.25,dz);fork.add(w)}
    B(10,3.4,.15,0x14283a,-4,4.6,zb+.1,{ns:true});canvasPlane(9.6,3,960,300,(c,cw,ch)=>{c.fillStyle='#0e2234';c.fillRect(0,0,cw,ch);c.fillStyle='#8aeaa8';for(let i=0;i<30;i++){c.beginPath();c.arc(40+((i*83)%360),40+((i*61)%210),6,0,PI*2);c.fill()}c.fillStyle='#ffe8a0';c.font='bold 38px sans-serif';c.fillText('약국 체인 214개 지점',420,80);c.fillStyle='#cfe8f0';c.font='26px sans-serif';c.fillText('오늘 출고 18,420건',420,130);c.fillText('재고 부족 알림 3건',420,176);c.fillText('신규 개국 지원 12건',420,222)},k.root,-4,4.6,zb+.22);
    k.sign('○○ 약국 체인 본사 · 물류센터',4.6,6.4,zb+.1,10,.8,'#fff','#3aa86a',30);
    for(let i=0;i<5;i++)k.npc(2.4+i*1.6,1.2,PI,'carry',i%2===0,28+i*3,GKOUT(0x3aa86a,0x3a3a4a,{cap:0x3aa86a}));k.npc(-2,5,PI,'idle',true,48,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x2a2a3a,tie:0x3aa86a}));k.npc(0,5.4,PI,'idle',false,40,PHAR(0x3aa86a));
    k.o.tick=(T)=>{const p=(T*.08)%1;fork.position.x=-8+p*12;fork.rotation.y=0};
    k.lamp(0,6,0,0xf8fff8,1.1,26);
  })();
  (function(){   // 5단계: 제약회사 (연구소 · 생산라인 · 임원 회의)
    const k=GK('pharma_company',32,21,8,0xdce0e4,0xf2f4f6,0x2a6aa8,'concrete',{pos:[19,10,17],look:[0,2.4,-3.6]},{hemi:1,sun:.5},0xe8eef2);const {B,M,zb}=k;
    B(30,4.4,.2,0xcfe8f4,0,3.2,zb+.1).material=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.35});
    B(30,.4,6,0xe8e8ec,0,.2,zb+4);for(let i=0;i<10;i++){B(.7,.4,.5,0x2a6aa8,-12.5+i*2.8,.6,zb+4);glow(.5,.5,.06,0x6aeaff,-12.5+i*2.8,1.2,zb+4.3,k.root)}
    const belt=B(26,.3,1,0x4a4a52,0,.7,zb+6.4);const bottles=[];for(let i=0;i<16;i++){const g=new THREE.Group();k.root.add(g);const bb=Bx(g);bb(.3,.5,.3,[0xf4f4f6,0xe8a04a,0x3a8ae8][i%3],0,0,0,{ns:true});bb(.2,.14,.2,0xe8403a,0,.3,0,{ns:true});g.userData.i=i;bottles.push(g)}
    B(12,.14,3.4,0x5a6a7a,-4,.9,2.4);for(const dx of[-5.6,5.6])for(const dz of[-1.4,1.4])B(.14,.9,.14,0x3a4a5a,-4+dx,.45,2.4+dz,{ns:true});for(let i=0;i<6;i++){k.chair(-8.6+i*2.2,.5,0x2a3a4a);k.chair(-8.6+i*2.2,4.3,0x2a3a4a);k.npc(-8.6+i*2.2,.5,0,'sit',i%2===0,44+i*2,MSUIT([0x2a2a3a,0x3a2a3a][i%2]));k.npc(-8.6+i*2.2,4.3,PI,'sit',i%3===0,38+i,PHAR(0x2a6aa8))}
    B(8,.12,.12,0x2a2a2a,8,.1,0);B(7,3.4,.15,0xf4f4f6,9,3.3,2.6,{ns:true});canvasPlane(6.6,3,660,300,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#0e2a52');g.addColorStop(1,'#2a1a5a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText('NEW DRUG',cw/2,100);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.fillText('신약 승인 · 임상 3상 성공',cw/2,160);c.fillStyle='#8ad8ff';c.font='24px sans-serif';c.fillText('환자 삶의 질을 높이는 약',cw/2,214)},k.root,9,3.3,2.72);
    k.sign('○○ 제약 · 연구소 · 생산동',-4,6.9,zb+.1,10,.9,'#fff','#2a6aa8',34);
    k.npc(8.4,5.4,PI,'preach',true,56,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x2a2a3a,tie:0x2a6aa8}));
    for(let i=0;i<5;i++)k.npc(-10+i*2.4,zb+3,0,'idle',i%2===0,28+i*3,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,cap:0xf4f4f6}));
    k.o.tick=(T)=>{bottles.forEach((g,i)=>{const p=((T*.12+i/16)%1);g.position.set(-12.5+p*25,1.1,zb+6.4)})};
    k.lamp(0,7,0,0xf4f8ff,1.2,30);
  })();
  /* ================= 💉 간호사 ================= */
  (function(){   // 3단계: 전문 간호사 — 중환자실
    const k=GK('nurse_icu',18,11,4.4,0xdfe8ec,0xf0f6f8,0x6a8aa8,'concrete');const {B,M,zb}=k;
    for(let i=0;i<3;i++){const x=-5+i*5;B(1.4,.6,2.4,0xf4f4f6,x,.6,-2.4);B(1.2,.3,2.2,0x8ac8e0,x,.95,-2.4,{ns:true});B(1.2,.18,.5,0xf4f4f6,x,1.12,-3.2,{ns:true});B(.1,2.4,.1,0xcfcfd8,x+1.1,1.2,-2.4,{ns:true});B(.34,.4,.12,0xcfe8f4,x+1.1,2.3,-2.4,{ns:true});B(.9,.7,.4,0x2a2a32,x-1.2,1.6,-3.2);MWAVE(k,x-1.2,1.7,-2.98,'#2aff8a',.8,.5);MWAVE(k,x-1.2,1.1,-2.98,'#ff6a6a',.8,.3);B(1.1,.9,.6,0xe8e8f0,x+1.4,.45,-3.6);B(.5,.4,.4,0x6a6a72,x-.2,1.2,-3.5,{ns:true});k.npc(x,-2.4,0,'sleep',i%2===0,60+i*5,GKOUT(0xc8d8e8,0xc8d8e8))}
    k.sign('중환자실 · 전문 간호사 파트',0,3.7,zb+.1,6.4,.6,'#fff','#2a4a7a',20);
    k.npc(-2.4,-.6,PI*.5,'idle',false,32,NUR(0x8ac8e0));k.npc(2.6,-.6,-PI*.5,'idle',false,35,NUR(0xf8b8c8));k.npc(0,1,PI,'idle',true,44,GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6}));
    B(2.4,1.1,1,0xf4f8f6,6.4,.55,2.4);k.mon(6,1.4,2.4,0x6ad0ff);k.mon(6.8,1.4,2.4,0x6aff9a);k.npc(6.4,3.4,PI,'idle',false,29,NUR(0xc8a8e8));
    B(.8,1.4,.5,0xf4f4f6,-8,.7,3);B(.7,.5,.04,0x15151c,-8,1.1,3.28,{ns:true});
    k.lamp(0,3.8,0,0xf0f8ff,1,16);
  })();
  (function(){   // 4단계: 수간호사 — 병동 인수인계
    const k=GK('nurse_head_ward',26,16,5.4,0xe0e8ec,0xf2f6f8,0x6a8aa8,'concrete');const {B,M,zb}=k;
    for(let i=0;i<6;i++){const x=-9+i*3.6;B(1.2,.5,2.4,0xf4f4f6,x,.5,-4.4);B(1.1,.3,2.2,0x8ac8e0,x,.8,-4.4,{ns:true});B(.1,.8,.1,0xcfcfd8,x,1,-5.6,{ns:true});k.npc(x,-4.4,0,'sleep',i%2===0,45+i*6,GKOUT(0xc8d8e8,0xc8d8e8))}
    B(12,3,.15,0xf4f4f6,-4,3,zb+.1,{ns:true});canvasPlane(11.6,2.6,1160,260,(c,cw,ch)=>{c.fillStyle='#f4f8f4';c.fillRect(0,0,cw,ch);c.fillStyle='#2a4a6a';c.font='bold 30px sans-serif';c.fillText('병동 인수인계 · 3교대',24,44);c.strokeStyle='#8aa8c8';c.lineWidth=2;for(let r=0;r<5;r++){c.strokeRect(24,70+r*34,1110,32)}c.font='22px sans-serif';const rows=['301호 김○○  수술 후 2일  통증 조절','302호 이○○  혈압 관찰  투약 확인','303호 박○○  퇴원 예정  교육 완료','305호 최○○  낙상 주의  보호자 상담','306호 정○○  항생제 투여  체온 확인'];rows.forEach((s,i)=>{c.fillStyle='#223';c.fillText(s,40,94+i*34)})},k.root,-4,3,zb+.22);
    k.sign('○○병원 5병동 · 수간호사',5,3.6,zb+.1,6,.6,'#fff','#2a4a7a',22);
    for(let i=0;i<8;i++){const a=i/8*PI*2;k.npc(Math.cos(a)*2.4-1,Math.sin(a)*2.2+1.6,a+PI/2+PI,'idle',false,25+i*2,NUR([0xf8b8c8,0x8ac8e0,0xc8a8e8,0xa8d8a8][i%4]))}
    k.npc(-1,1.6,PI,'preach',false,48,GKOUT(0xf4f4f6,0xf4f4f6,{cap:0xf4f4f6}));
    B(6,1.2,1.6,0xf4f8f6,8,.6,2.6);B(6.2,.1,1.8,0x8aa8c8,8,1.25,2.6,{ns:true});k.mon(6.6,1.7,2.6,0x6ad0ff);k.mon(9,1.7,2.6,0x6aff9a);k.npc(8,3.8,PI,'idle',true,30,NUR(0x8ac8e0));
    B(1.6,1.2,.8,0xe8e8f0,-10,.6,3);for(let i=0;i<3;i++)B(1.4,.3,.7,[0xf4f4f6,0xcfe8f4,0xf8e0e8][i],-10,.3+i*.35,3,{ns:true}).visible=false;
    k.walk([[-11,6.4],[11,6.4],[11,7.2],[-11,7.2]],.8,0,false,30,NUR(0xf8b8c8));k.plant(11.4,4,1.6);k.lamp(0,4.8,0,0xf0f8ff,1,22);
  })();
  (function(){   // 5단계: 간호부장 — 전체 간호사 조회 (대강당)
    const k=GK('nursing_office',32,21,9,0xdfe4e8,0xf2f6f8,0x6a8aa8,'carpet',{pos:[19,10.4,17],look:[0,2.4,-4]},{hemi:1,sun:.5},0xe8eef2);const {B,M,zb}=k;
    B(14,.6,5,0xe8e8f0,0,.3,-8);B(14.2,.1,5.2,0x6a8aa8,0,.62,-8,{ns:true});
    B(22,6,.3,0x14283a,0,5,zb+.2,{ns:true});canvasPlane(21,5.4,1260,324,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#14385a');g.addColorStop(1,'#3a2a6a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#fff';c.font='bold 66px sans-serif';c.textAlign='center';c.fillText('전체 간호사 조회',cw/2,120);c.fillStyle='#ffe8a0';c.font='bold 38px sans-serif';c.fillText('안전하고 따뜻한 간호',cw/2,190);c.fillStyle='#cfe8f0';c.font='28px sans-serif';c.fillText('올해의 간호 우수 사례 · 신규 간호사 환영',cw/2,250);c.strokeStyle='#ffe8a0';c.lineWidth=5;c.beginPath();c.moveTo(cw/2-60,290);c.lineTo(cw/2+60,290);c.stroke()},k.root,0,5,zb+.38);
    B(1.4,1.4,1,0x4a3a2a,0,1.3,-8);B(.1,.5,.1,0x2a2a2a,0,2.2,-8.1,{ns:true});k.npc(0,-9.2,0,'preach',false,52,GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0xf4f4f6,cap:0xf4f4f6}));k.npc(-3,-8,PI,'idle',false,45,GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0xf4f4f6}));k.npc(3,-8,PI,'idle',true,50,GKSUIT());
    GCROWD(k,{x0:-13,x1:13,z0:-3,rows:8,gx:.9,gz:1.3,y:0,rise:.25,pal:[0xf8b8c8,0x8ac8e0,0xf4f4f6,0xc8a8e8,0xa8d8a8,0xf8e0e8]});
    for(let i=0;i<5;i++){B(.3,2.4,.3,0xd8b84a,-10+i*5,1.2,zb+1);B(1.2,.8,.06,0xf4f0e0,-10+i*5,2.6,zb+1.2,{ns:true});k.sign('우수상 '+(i+1),-10+i*5,2.6,zb+1.26,1,.5,'#4a3008','#f4e0a0',12)}
    B(.5,.8,.5,0xe8e8f0,-15.4,.4,-8);for(let i=0;i<10;i++)M(new THREE.SphereGeometry(.2,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][i%3],-15.4+(i%3-1)*.2,1+Math.floor(i/3)*.2,-8);
    for(const [x,z] of[[-15,-9],[15,-9]]){B(.4,8,.4,0x6a6a72,x,4,z);glow(2,1.2,.2,0xfff4d8,x,7.6,z+.3,k.root)}
    GCONF(k,{x:0,z:-2,w:22,d:14,h:9,n:160,pal:[0xf8b8c8,0xffffff,0x8ac8e0,0xffe8a0]});
    k.lamp(0,8,0,0xf4f8ff,1.2,28);GFIN(k);
  })();
})();
