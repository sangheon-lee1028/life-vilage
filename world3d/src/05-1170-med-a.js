/* ===== 의료 개인 장면 A: 정신과 의사 · 치과의사 (3단계 개원 · 4단계 · 5단계) ===== */
const MDOC=(c)=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6,tie:c||null});
const MPAT=(c)=>GKOUT(c,0x4a4a5a);
const MSUIT=(c)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:0x8a2a3a});
function MCOUNTER(k,x,z,w,col){k.B(w,1,.9,col||0xf4f4f6,x,.5,z);k.B(w+.2,.1,1.1,0x8aa8c8,x,1.05,z,{ns:true});k.mon(x-w*.25,1.4,z-.1,0x6ad0ff)}
function MBED(k,x,z,col,ry){const b=k.B(1,.5,2.2,0xf4f4f6,x,.5,z);k.B(.9,.3,2,col||0x8ac8e0,x,.8,z,{ns:true});k.B(.9,.18,.5,0xf4f4f6,x,.98,z-.8,{ns:true});if(ry)b.rotation.y=ry}
function MWAVE(k,x,y,z,col,w,h){canvasPlane(w||1,h||.6,200,120,(c,cw,ch)=>{c.fillStyle='#04120c';c.fillRect(0,0,cw,ch);c.strokeStyle=col||'#2aff8a';c.lineWidth=3;c.beginPath();for(let i=0;i<cw;i++){const t=i/cw*12;const v=Math.abs((t%1)-.5)<.07?-1:Math.sin(t*6.28)*.12;const yy=ch*.55+v*ch*.4;i?c.lineTo(i,yy):c.moveTo(i,yy)}c.stroke()},k.root,x,y,z)}
(function(){
  const PI=Math.PI;
  /* ================= 🧠 정신과 의사 ================= */
  (function(){   // 3단계: 개원한 내 정신건강의학과 의원
    const k=GK('psych_clinic',18,11,4.4,0xc8b898,0xeef4ee,0x7aa88a,'wood');const {B,M,zb}=k;
    MCOUNTER(k,-4.6,-3.4,4.4,0xe8f0e8);B(5,2,.1,0xf4f8f4,-4.6,2.4,zb+.1,{ns:true});k.sign('○○ 마음 정신건강의학과의원',-4.6,2.4,zb+.2,4.6,.7,'#2a5a3a','#f4fbf4',24);
    B(4,.5,1.6,0x9ab8a0,3,.25,-2.8);B(4,.8,.4,0x9ab8a0,3,.9,-3.4,{ns:true});B(1.6,.4,1.2,0xc8b898,3,.2,-.8);B(.9,.4,.9,0xe8d8c0,-1,.2,.6);B(.9,.4,.9,0xe8d8c0,.4,.2,.6);
    k.plant(-8.2,-4,1.8);k.plant(8,-4.2,1.6);k.plant(-1,-4.6,1.3);B(.9,1.6,.3,0xf4f4f6,7.2,.8,2.6);for(let i=0;i<4;i++)B(.7,.3,.04,[0x9ab8a0,0xe8c8a8,0xa8c8e8][i%3],7.2,.5+i*.35,2.78,{ns:true});
    B(.1,3.4,5,0xcfe8f4,6.4,1.9,3,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.3});B(3.4,.1,4.6,0xf4f4f6,7.6,.05,3,{ns:true});
    B(1.8,.8,.9,0x7a5a3a,7.8,.4,4.2);B(.9,.5,.7,0x9ab8a0,8.2,.65,2.2);k.chair(7.2,4.9,0x8aa88a);k.npc(7.8,4.9,PI,'sit',true,45,MDOC(0x3a8a5a));k.npc(8.2,3,PI*.5,'sit',false,31,MPAT(0xe8a0a0));
    k.npc(-4.6,-4.3,0,'idle',false,29,GKOUT(0xe8f0e8,0x3a5a4a));k.npc(2.6,-2.4,PI*.2,'sit',true,38,MPAT(0x6a8aa8));k.npc(3.8,-2.6,-PI*.2,'sit',false,27,MPAT(0xe8c8a8));
    k.sign('접수 · 예약 · 상담',-4.6,3.5,zb+.1,2.6,.4,'#fff','#4a8a5a',16);k.lamp(0,3.8,0,0xfff8e8,.9,16);
  })();
  (function(){   // 4단계: 정신건강센터 (교수 · 센터장)
    const k=GK('psych_center',26,16,5.6,0xe8e4d8,0xf4f4ee,0x7aa88a,'wood',null,{hemi:.95,sun:.4},0xe8f0e8);const {B,M,zb}=k;
    B(26,.06,16,0xd8e4d4,0,.04,0,{ns:true});
    for(let i=0;i<10;i++){const a=i/10*PI*2;const x=Math.cos(a)*2.6-3,z=Math.sin(a)*2.6+.2;k.chair(x,z,0x7aa88a);k.npc(x,z,a+PI/2*0,'sit',i%3!==0,24+i*4,MPAT([0xe8a0a0,0xa0c8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][i%5]))}
    k.npc(-3,.2,0,'sit',true,52,MDOC(0x3a8a5a));B(.5,.3,.5,0xf4f4f6,-3,.2,.2).visible=false;
    B(9,4,.2,0xf4f4f6,6,2.6,zb+.1,{ns:true});canvasPlane(8.6,3.6,860,360,(c,cw,ch)=>{c.fillStyle='#14283a';c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 40px sans-serif';c.fillText('불안과 회복: 집단 치료의 효과',30,60);c.strokeStyle='#8ad0a8';c.lineWidth=5;c.beginPath();c.ellipse(210,210,130,100,0,0,PI*2);c.stroke();c.beginPath();c.moveTo(210,110);c.bezierCurveTo(160,150,260,190,210,300);c.stroke();c.fillStyle='#cfe8f0';c.font='26px sans-serif';c.fillText('· 치료 전후 증상 점수 비교',480,170);c.fillText('· 회복 사례 연구 (n=312)',480,220);c.fillText('· 교수·연구 보고',480,270)},k.root,6,2.6,zb+.22);
    k.sign('○○ 정신건강센터',-7,3.8,zb+.1,6,.8,'#fff','#3a7a5a',30);k.sign('센터장실',-10.6,2.2,zb+.1,1.6,.4,'#fff','#3a7a5a',16);B(1.4,2.2,.1,0x8a6a4a,-10.6,1.1,zb+.1,{ns:true});
    MCOUNTER(k,-8,5.4,5,0xe8f0e8);k.npc(-8,4.5,PI,'idle',false,29,GKOUT(0xe8f0e8,0x3a5a4a));
    for(let i=0;i<6;i++){B(1.8,.5,1.6,[0x9ab8a0,0xc8b898][i%2],4+(i%3)*3,.25,3.6+Math.floor(i/3)*2.2)}
    for(const x of[-11.6,11.6])k.plant(x,-5,2);
    B(5,2,.15,0xd8c8a8,-.5,3.4,zb+.12,{ns:true});canvasPlane(4.6,1.8,460,180,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,0);g.addColorStop(0,'#a8d8b8');g.addColorStop(1,'#e8d8a8');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<6;i++){c.beginPath();c.arc(40+i*72,100+Math.sin(i)*20,26,0,PI*2);c.fill()}c.fillStyle='#3a6a4a';c.font='bold 26px sans-serif';c.fillText('마음이 쉬는 곳',130,50)},k.root,-.5,3.4,zb+.22);
    k.npc(8.4,1,-PI*.5,'preach',true,48,MDOC(0x3a8a5a));for(let i=0;i<6;i++){k.chair(5+(i%3)*1.4,3.4+Math.floor(i/3)*1.4,0x7aa88a);k.npc(5+(i%3)*1.4,3.4+Math.floor(i/3)*1.4,0,'sit',i%2===0,26+i*2,MDOC())}
    k.lamp(0,5,0,0xfff8e8,1,22);
  })();
  (function(){   // 5단계: 정신건강의학 병원장실
    const k=GK('psych_hospital',30,20,7,0xb8a888,0xeeece4,0x6a8a7a,'wood',{pos:[12,7,12],look:[0,1.6,-3]},{hemi:1,sun:.5},0xe8f0f4);const {B,M,zb}=k;
    B(28,5,.3,0xcfe0ee,0,3.4,zb+.15).material=new THREE.MeshLambertMaterial({color:0xcfe0ee,transparent:true,opacity:.5});
    canvasPlane(26,4.6,1040,184,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#a8d0f0');g.addColorStop(1,'#e8f0f8');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#8aa8b8';for(let i=0;i<18;i++){const h=30+((i*37)%90);c.fillRect(i*58,ch-h,44,h)}c.fillStyle='#fff';c.beginPath();c.arc(900,50,24,0,PI*2);c.fill()},k.root,0,3.4,zb+.28);
    B(3.6,1.4,1.6,0x4a3018,0,.7,-5.4);B(3.8,.1,1.8,0x6a4a2a,0,1.45,-5.4,{ns:true});k.papers(-.8,1.52,-5.4,4);k.mon(1,1.9,-5.5,0x6ad0ff);B(.4,.5,.4,0xd8b84a,1.4,1.7,-5.1,{ns:true});k.chair(0,-6.4,0x1a1a2a);k.npc(0,-6.4,0,'sit',true,56,MSUIT(0x1a1a2a));
    B(9,.12,2.6,0x5a3a22,-2,.9,.6);for(const dx of[-4,4])for(const dz of[-1,1])B(.14,.9,.14,0x3a2a1a,-2+dx,.45,.6+dz,{ns:true});for(let i=0;i<5;i++){k.chair(-5.2+i*1.7,-.9,0x2a3a4a);k.chair(-5.2+i*1.7,2.1,0x2a3a4a);k.npc(-5.2+i*1.7,-.9,0,'sit',i%2===0,44+i*3,MSUIT([0x2a2a3a,0x3a2a3a,0x2a3a3a][i%3]));if(i%2===0)k.npc(-5.2+i*1.7,2.1,PI,'sit',i%3!==0,38+i*2,MDOC())}
    B(2.4,1.6,2,0xf4f4f6,9,.8,-1);M(new THREE.CylinderGeometry(.04,.04,.4,6),0x2a2a2a,9,1.8,-1);B(2.2,.1,1.8,0x8aa8c8,9,1.65,-1,{ns:true});for(let i=0;i<5;i++)B(.5+(i%2)*.4,.5+((i*3)%4)*.4,.5,[0xe8e0d0,0xd8e0e8,0xe8d8c8][i%3],8.2+i*.35,1.9+((i*3)%4)*.2,-1+(i%2?.2:-.2),{ns:true});k.sign('병원 모형',9,.3,.2,1.6,.4,'#fff','#4a6a5a',14);
    B(7,3.2,.2,0x3a2a1a,-9.6,2.2,zb+.4);for(let i=0;i<8;i++){B(1.4,1,.06,0xd8b84a,-12+(i%4)*1.6,2.9-(Math.floor(i/4))*1.4,zb+.52,{ns:true});k.sign('감사패 '+(i+1),-12+(i%4)*1.6,2.9-(Math.floor(i/4))*1.4,zb+.58,1.2,.8,'#4a3008','#f4e0a0',11)}
    k.sign('○○ 정신건강의학 병원 · 병원장실',9,5.6,zb+.4,7.4,.7,'#fff','#2a5a4a',24);
    k.plant(-13,4,2);k.plant(13,4,2);k.lamp(0,6,0,0xfff8e8,1.2,26);
  })();
  /* ================= 🦷 치과의사 ================= */
  (function(){   // 3단계: 개원한 내 치과
    const k=GK('dental_own',18,11,4.4,0xe8f0ee,0xf6faf8,0x2a8a80,'concrete');const {B,M,zb}=k;
    for(let i=0;i<3;i++){const x=-4.4+i*4.6;B(1.6,.5,2.2,0x2a8a80,x,.7,-1.2);B(1.2,.9,.4,0x2a8a80,x,1.5,-2.2,{ns:true});B(.12,2.4,.12,0xcfcfd8,x+1.4,1.2,-1.6,{ns:true});B(.12,.12,1.4,0xcfcfd8,x+.8,2.4,-1.6,{ns:true});B(.7,.4,.5,0xe8e8f0,x,2.4,-1.2,{ns:true});glow(.5,.1,.4,0xfffff0,x,2.2,-1.2,k.root);B(.9,.9,.5,0xcfd8e0,x-1.6,.45,-1.8);k.mon(x-1.6,1.4,-1.8,0x6ad0ff);k.npc(x,-1.2,0,'sleep',i%2===0,30+i*7,MPAT(0xe8a0a0));k.npc(x-.6,-2.5,0,'idle',true,36+i,MDOC(0x2a8a80));if(i!==1)k.npc(x+.9,-.3,PI,'idle',false,27,GKOUT(0x8ac8c0,0x3a5a5a))}
    MCOUNTER(k,0,3.6,5.4,0xf4f8f6);k.npc(0,4.6,PI,'idle',false,28,GKOUT(0x8ac8c0,0x3a5a5a));k.sign('○○ 치과의원 · 임플란트 · 교정',0,3.7,zb+.1,6.4,.6,'#fff','#2a8a80',22);
    B(5,2,.1,0xf4fffc,6.2,2.6,zb+.1,{ns:true});canvasPlane(4.6,1.8,460,180,(c,cw,ch)=>{c.fillStyle='#f4fffc';c.fillRect(0,0,cw,ch);c.fillStyle='#8ac8c0';for(let i=0;i<9;i++){c.beginPath();c.roundRect?c.roundRect(20+i*48,40,36,70,10):c.fillRect(20+i*48,40,36,70);c.fill()}c.fillStyle='#2a8a80';c.font='bold 26px sans-serif';c.fillText('건강한 미소, 평생 치아',60,150)},k.root,6.2,2.6,zb+.2);
    for(let i=0;i<4;i++)B(.9,.5,.9,0x8ac8c0,-6+i*1.1,.25,6.2);k.plant(8.4,-4,1.5);k.lamp(0,3.8,0,0xf4fffc,1,16);
  })();
  (function(){   // 4단계: 네트워크 치과 본사 (대표원장)
    const k=GK('dental_hq',26,16,5.6,0xd8d8e0,0xf4f6fa,0x2a8a80,'concrete');const {B,M,zb}=k;
    B(14,4.2,.15,0x14283a,-4,2.8,zb+.1,{ns:true});canvasPlane(13.6,3.8,1360,380,(c,cw,ch)=>{c.fillStyle='#0e2234';c.fillRect(0,0,cw,ch);c.fillStyle='#1c4a5a';c.fillRect(160,40,360,300);c.fillStyle='#8ad8c8';for(let i=0;i<34;i++){const x=180+((i*83)%320),y=60+((i*61)%260);c.beginPath();c.arc(x,y,7,0,PI*2);c.fill()}c.fillStyle='#ffe8a0';c.font='bold 46px sans-serif';c.fillText('전국 32개 지점',620,100);c.fillStyle='#cfe8f0';c.font='28px sans-serif';c.fillText('이번 달 신환 1,284명',620,160);c.fillText('임플란트 만족도 97%',620,206);c.fillText('신규 지점 3곳 개원 예정',620,252)},k.root,-4,2.8,zb+.22);
    B(10,.14,2.8,0x5a6a7a,-3,.9,0);for(const dx of[-4.6,4.6])for(const dz of[-1.2,1.2])B(.14,.9,.14,0x3a4a5a,-3+dx,.45,dz,{ns:true});for(let i=0;i<6;i++){k.chair(-6.5+i*1.9,-1.8,0x2a3a4a);k.chair(-6.5+i*1.9,1.8,0x2a3a4a);k.npc(-6.5+i*1.9,-1.8,0,'sit',i%2===0,40+i*2,MSUIT([0x2a2a3a,0x3a2a3a][i%2]));if(i!==4)k.npc(-6.5+i*1.9,1.8,PI,'sit',i%3===0,34+i,MDOC(0x2a8a80))}
    for(let r=0;r<3;r++)for(let c=0;c<5;c++){k.chair(5+c*1.3,-.4+r*1.6+2.4,0x6a8aa8);k.npc(5+c*1.3,-.4+r*1.6+2.4,0,'sit',(r+c)%2===0,28+r*3+c,MDOC())}
    B(4,2.4,.15,0xf4f4f6,8.6,2.6,zb+.1,{ns:true});k.sign('임플란트 술기 교육',8.6,2.6,zb+.2,3.6,1,'#2a6a60','#f4fffc',18);B(1.6,1,.8,0x4a3a2a,8.6,.5,-.6);k.npc(8.6,-1.4,0,'preach',true,46,MDOC(0x2a8a80));
    k.sign('○○ 네트워크 치과 본사',4,4,zb+.1,6.4,.7,'#fff','#2a8a80',24);k.plant(-11.6,5,2);k.plant(11.6,5,2);B(.9,.4,.9,0xe8e8f0,-11.4,.2,-3);
    k.lamp(0,5,0,0xf4fffc,1.1,22);
  })();
  (function(){   // 5단계: 치과병원 로비
    const k=GK('dental_hospital',32,22,9,0xe8e8e0,0xf6f8fa,0x2a8a80,'concrete',{pos:[19,10,17],look:[0,3,-3.4]},{hemi:1,sun:.5},0xe8f0f4);const {B,M,zb}=k;
    B(32,.05,22,0xd8dcd8,0,.04,0,{ns:true});
    for(let f=0;f<3;f++){B(30,.4,3,0xf4f4f4,0,3+f*2.8,zb+1.6);for(let i=0;i<14;i++)B(.08,1,.08,0xcfcfd8,-14+i*2.1,3.6+f*2.8,zb+3,{ns:true});B(30,.08,.08,0xcfcfd8,0,4.1+f*2.8,zb+3,{ns:true});for(let i=0;i<7;i++)k.npc(-12+i*4,zb+1.8+0,PI,'idle',i%2===0,28+i*3,i%2?MDOC(0x2a8a80):GKOUT(0x8ac8c0,0x3a5a5a)).valueOf&&0}
    k.sign('○○ 치과병원',0,11.4,zb+.1,12,1.6,'#fff','#2a8a80',64);
    M(new THREE.SphereGeometry(1.6,14,12),0xf4f8f8,0,3,-2).scale.set(1,1.2,1);B(2.4,.5,2.4,0xcfd8d8,0,.25,-2);for(let i=0;i<2;i++){B(.9,1.4,.9,0xf4f8f8,-.6+i*1.2,.7,-.4,{ns:true})}
    MCOUNTER(k,-9,2,6,0xf4f8f6);MCOUNTER(k,9,2,6,0xf4f8f6);k.npc(-9,1.1,0,'idle',false,28,GKOUT(0x8ac8c0,0x3a5a5a));k.npc(9,1.1,0,'idle',true,30,GKOUT(0x8ac8c0,0x3a5a5a));
    for(let r=0;r<2;r++)for(let c=0;c<6;c++){B(1.4,.5,.9,[0x2a8a80,0x8ac8c0][(r+c)%2],-9+c*3.4,.25,7+r*2);k.npc(-9+c*3.4,7+r*2,PI,'sit',(r+c)%2===0,24+r*9+c*5,MPAT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8][(r+c)%4]))}
    B(3,3,.3,0xe8e8f0,13,1.5,-8);B(2.6,2.6,.1,0xcfe8f4,13,1.5,-7.8,{ns:true});k.sign('층별 안내',13,2.4,-7.7,2.2,.4,'#2a6a60','#f4fffc',14);for(let i=0;i<5;i++)k.sign((5-i)+'F '+['교정과','임플란트센터','구강외과','보존과','소아치과'][i],13,1.9-i*.3,-7.68,2,.24,'#333','#f4fffc',11);
    k.walk([[-12,5],[12,5],[12,4],[-12,4]],.8,0,true,45,MPAT(0x6a8aa8));k.walk([[12,10],[-12,10],[-12,9.2],[12,9.2]],.7,5,false,32,MPAT(0xe8a0a0));
    k.lamp(0,8,0,0xf4fffc,1.2,30);
  })();
})();
