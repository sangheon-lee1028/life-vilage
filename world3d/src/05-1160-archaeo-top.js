/* ===== 고고학자 전용: 4단계 세미나 발표 · 5단계 내 이름의 박물관 ===== */
(function(){
  const PI=Math.PI;
  const FIELD=(c)=>GKOUT(c||0xc8b078,0x5a4a32,{jacket:c||0xc8b078,cap:0xd8c070});
  const ART=(k,x,z,type)=>{/* 유물 하나 */const {B,M}=k;if(type===0){M(new THREE.CylinderGeometry(.22,.16,.5,10),0xc8784a,x,.25,z);M(new THREE.CylinderGeometry(.14,.22,.18,10),0xc8784a,x,.58,z)}else if(type===1){B(.5,.08,.36,0xa89878,x,.06,z,{ns:true});B(.44,.04,.3,0x8a7a5a,x,.12,z,{ns:true})}else if(type===2){M(new THREE.SphereGeometry(.2,10,8),0xd8b84a,x,.22,z,0x6a5000)}else{B(.3,.6,.3,0x9a9080,x,.3,z,{ns:true});M(new THREE.SphereGeometry(.16,8,6),0x9a9080,x,.7,z)}};
  /* ================= 🎓 세미나 발표 (4단계) ================= */
  (function(){
    const k=GK('archaeo_seminar',26,17,7,0x6a5a46,0xf0e8d8,0x5a4a38,'wood',{pos:[15,9,14],look:[0,2,-3.6]},{hemi:.9,sun:.35},0xd8d0c0);const {B,M,zb}=k;
    B(10,.5,5,0x4a3a2a,0,.25,-5.4);B(10.2,.08,5.2,0x7a5a3a,0,.52,-5.4,{ns:true});
    B(11,5.6,.2,0xf4f4f6,0,4,zb+.2);canvasPlane(10.4,5,1040,500,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,0);g.addColorStop(0,'#14233a');g.addColorStop(1,'#2a1a3a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 44px sans-serif';c.fillText('고대 도시 유적 발굴 보고',40,70);c.fillStyle='#cfe0f0';c.font='26px sans-serif';c.fillText('제7차 발굴 · 신전 지하 매장 구역',40,114);c.fillStyle='#8a6a3a';c.fillRect(40,150,420,300);c.strokeStyle='#e8d8a8';c.lineWidth=3;for(let i=0;i<6;i++){c.strokeRect(70+(i%3)*120,180+Math.floor(i/3)*120,100,90)}c.fillStyle='#e8d8a8';c.beginPath();c.arc(710,260,90,0,PI*2);c.fill();c.fillStyle='#8a6a3a';c.beginPath();c.arc(710,260,60,0,PI*2);c.fill();c.fillStyle='#e8d8a8';c.font='bold 22px sans-serif';c.fillText('출토 유물 · 청동 거울',600,400);c.fillStyle='#ffd23f';c.fillRect(580,430,360,6);c.fillStyle='#fff';c.font='20px sans-serif';c.fillText('기원전 3세기 · 방사성탄소 연대 측정',590,470)},k.root,0,4,zb+.34);
    k.sign('국제 고고학 학술 세미나',0,6.4,zb+.2,9,.6,'#ffe8a0','#3a2a1a',26);
    B(1.4,1.2,.8,0x5a3a22,-2.6,1.1,-5.4);B(.7,.04,.5,0xcfd8e0,-2.6,1.74,-5.3,{ns:true});B(.5,.3,.04,0x15151c,-2.6,1.96,-5.52,{ns:true});B(.04,.4,.04,0xcfcfd8,-2.2,1.9,-5.2,{ns:true});
    B(2.4,.9,1,0x6a5a46,3.4,.45,-4.6);B(2.6,.08,1.2,0xe8e0d0,3.4,.94,-4.6,{ns:true});for(let i=0;i<4;i++)ART(k,2.6+i*.55,-4.6,i);
    for(const x of[-9,9]){B(.12,2.4,1.8,0xe8e0d0,x,2.1,-5);canvasPlane(1.6,2,160,200,(c,cw,ch)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,cw,ch);c.fillStyle='#8a6a3a';c.fillRect(14,14,cw-28,100);c.fillStyle='#555';c.font='14px sans-serif';for(let i=0;i<7;i++)c.fillText('유적 단면 · 층위 '+(i+1),16,138+i*8)},k.root,x+(x<0?.1:-.1),2.1,-5,x<0?PI/2:-PI/2)}
    GCROWD(k,{x0:-8,x1:8,z0:.4,rows:7,gx:.95,gz:1.3,y:0,rise:.3,pal:[0x2a2a3a,0x6a4a2a,0x3a4a5a,0x8a6a4a,0x4a3a2a,0xc8b078,0x3a2a2a]});
    k.npc(-.8,-5.4,PI,'preach',true,44,FIELD(0xc8b078));k.npc(5.4,-5.2,PI,'idle',false,36,GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0x2a3a5a}));
    k.npc(-5.6,.2,PI,'idle',true,58,GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0x4a3a2a}));
    B(.1,1.6,.1,0x3a3a42,-6,.8,2.6);B(.3,.3,.3,0x2a2a32,-6,1.7,2.6,{ns:true});
    k.lamp(0,5.8,-1,0xfff4e0,1,18);
    k.ticks=k.ticks||[];k.ticks.push((T)=>{});GFIN(k);
  })();
  /* ================= 🏛️ 내 이름의 박물관 (5단계) ================= */
  (function(){
    const k=GK('own_museum',42,28,16,0xe8e0d0,0xf4eee0,0xb8a878,'concrete',{pos:[25,12,22],look:[0,2.6,-3.4]},{hemi:1,sun:.4},0xece4d4);const {B,M,zb}=k;
    B(40,.05,26,0xd8d0be,0,.04,0,{ns:true});for(let i=0;i<9;i++)B(40,.02,.06,0xc8bea8,0,.06,-12+i*3,{ns:true});
    /* 뒷벽: 거대한 입구 아치와 이름 간판 */
    B(14,11,.6,0xd8c8a0,0,5.5,zb+.3);B(8,7,.7,0x2a2418,0,3.5,zb+.35,{ns:true});B(10,1.4,.9,0xc8b078,0,8.2,zb+.4,{ns:true});
    for(const x of[-5.4,5.4]){B(1.2,10,1.2,0xe8dcc0,x,5,zb+1);B(1.6,.5,1.6,0xc8b078,x,10.2,zb+1,{ns:true})}
    k.sign('○○ 고고학 박물관',0,8.2,zb+.9,9,1.1,'#fff4d0','#5a3a1a',44);k.sign('세계적 고고학자 ○○ 기념관',0,6.6,zb+.8,7.4,.5,'#ffe8a0','#2a1a0a',22);
    /* 중앙 대형 유물: 석관과 오벨리스크, 거대한 석상 */
    B(3.2,.8,6,0x8a7a5a,0,.4,-1);B(2.8,.8,5.4,0xa89878,0,1.2,-1,{ns:true});B(2.4,.5,5,0xc8b078,0,1.8,-1,{ns:true});M(new THREE.SphereGeometry(.7,12,10),0xd8b84a,0,2.5,-3.2,0x6a5000);B(1.6,.4,3.6,0xd8b84a,0,2.2,-.2,{ns:true});
    B(1.2,7,1.2,0xb8a888,-10,3.5,-4);M(new THREE.ConeGeometry(.9,1.6,4),0xb8a888,-10,7.8,-4);
    B(2.4,5,2.4,0xa89878,10,2.5,-4);B(1.8,1.6,1.8,0xb8a888,10,5.8,-4);M(new THREE.SphereGeometry(.7,12,10),0xb8a888,10,7,-4);
    /* 전시 유리장 */
    for(let r=0;r<2;r++)for(let c=0;c<5;c++){const x=-14+c*7,z=5+r*-.0+(r?-14:0);if(r===0&&c===2)continue;B(2.4,1.2,1.4,0x4a3a2a,x,.6,z);B(2.2,1.4,1.2,0xcfe8f4,x,1.9,z,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8f4,transparent:true,opacity:.32});ART(k,x-.5,z,c%4);ART(k,x+.5,z,(c+1)%4);B(.6,.3,.04,0xf4eedc,x,1.1,z+.72,{ns:true})}
    /* 매달린 거대한 배너: 발굴 사진 */
    for(const x of[-14,14]){B(.1,.1,.1,0x2a2a2a,x,13,-9);canvasPlane(3,6,200,400,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#c8a868');g.addColorStop(1,'#5a3a1a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#fff4d0';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('위대한',cw/2,60);c.fillText('발굴의 역사',cw/2,96);c.beginPath();c.arc(cw/2,230,60,0,PI*2);c.fill()},k.root,x,10,-9.6)}
    /* 안내 데스크, 기념 동상 */
    B(4,1.1,1.4,0x6a4a2a,-8,.55,8);B(4.2,.1,1.6,0xe8dcc0,-8,1.15,8,{ns:true});B(2,2.2,.4,0xd8b84a,13,1.1,6);M(new THREE.SphereGeometry(.5,10,8),0xd8b84a,13,2.6,6,0x6a5000);B(.9,1.8,.6,0xd8b84a,13,1.6,6,{ns:true});k.sign('설립자 ○○',13,.4,6.28,1.8,.5,'#fff4d0','#3a2a1a',14);
    /* 방문객: 걸어 다니는 사람들, 단체 견학, 안내원 */
    const paths=[[[-14,10],[14,10],[14,8.6],[-14,8.6]],[[14,5],[-14,5],[-14,3.8],[14,3.8]],[[-12,0],[12,0],[12,1.2],[-12,1.2]],[[12,-6],[-12,-6],[-12,-7.2],[12,-7.2]]];
    paths.forEach((p,i)=>{for(let j=0;j<3;j++)k.walk(p,.7+i*.1,j*9+i*3,(i+j)%2===0,20+i*7+j*5,GKOUT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][(i+j)%5],0x3a3a4a))});
    for(let i=0;i<8;i++)k.npc(-4+i*.9,7.6,PI,'idle',i%2===0,8+(i%3),GKOUT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8][i%4],0x3a3a4a),);
    k.npc(-4.4,9,PI*.5,'wave',false,30,GKOUT(0xe8d8b8,0x3a3a4a,{jacket:0xc8483a}));B(.05,1.6,.05,0xd8b84a,-4.8,.8,9,{ns:true});B(.5,.34,.04,0xc8483a,-4.6,1.5,9,{ns:true});
    k.npc(2,-5,PI,'idle',true,62,FIELD(0xc8b078));
    const bm=[];for(let i=0;i<5;i++)bm.push(GBEAM(k,-12+i*6,13,-2,0xfff0c8,16,1.6));
    GCONF(k,{x:0,z:0,w:30,d:20,h:15,n:150,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xffffff]});
    k.ticks=k.ticks||[];k.ticks.push((T)=>{bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.5+i)*.2})});GFIN(k);
    k.lamp(0,12,0,0xfff4e0,1.1,30);
  })();
})();
