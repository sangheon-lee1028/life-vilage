/* ===== 법조인 전용 3곳 + 외교관 전용 6곳 ===== */
(function(){
  const PI=Math.PI;
  /* ---------- ⚖️ 법조인 ---------- */
  (function(){   // 법률 도서관
    const k=GK('law_library',14,10,4.4,0x8a6a42,0xf0e8d8,0x6a4a2a,'wood');const {B,M,zb}=k;
    k.shelf(-3.6,zb,6.6,3.6,5);k.shelf(3.6,zb,6.6,3.6,5);k.sign('법률 도서관',0,3.9,zb+.1,3.2,.6,'#f4e8c8','#3a2a1a');
    B(.4,3.6,.4,0x5a3a22,0,1.8,zb,{ns:true});
    for(const x of[-4.2,-.2,3.8]){B(2.6,.1,1.2,0x7a5a3a,x,.8,-.6);for(const dx of[-1.2,1.2])for(const dz of[-.5,.5])B(.1,.78,.1,0x4a3a2a,x+dx,.4,-.6+dz,{ns:true});
      k.papers(x-.4,.84,-.6,3);B(.5,.42,.06,0x2a6a3a,x+.5,1.1,-.9,{ns:true});B(.04,.5,.04,0xd8b84a,x+.5,.9,-.9,{ns:true});k.lamp(x+.5,1.6,-.7,0xfff0c8,.5,5)}
    B(.08,3.4,.2,0x6a4a2a,-6.8,1.7,-3.8,{ns:true});B(.08,3.4,.2,0x6a4a2a,-6.3,1.7,-3.8,{ns:true});for(let i=0;i<8;i++)B(.5,.05,.12,0x6a4a2a,-6.55,.4+i*.42,-3.8,{ns:true});
    k.npc(-4.2,-1.3,0,'readst',false,29,GKSUIT(0x3a3a4a));k.npc(.8,-1.4,PI,'read',true,41,GKSUIT(0x2a3a5a));k.npc(3.8,-.1,0,'idle',true,52,GKSUIT(0x4a3a3a));
  })();
  (function(){   // 구치소 접견실
    const k=GK('detention_visit',12,8,3.4,0x9a9aa0,0xd8d8dc,0x6a6a72,'concrete');const {B,M,zb}=k;
    B(11,2.2,.1,0xcfe8f8,0,1.7,-.2,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8f8,transparent:true,opacity:.28});
    B(11.2,.14,.7,0x5a5a62,0,1.0,-.2);B(11.2,.1,1.0,0x3a3a42,0,.78,.3);
    for(const x of[-3.6,0,3.6]){B(.3,.2,.12,0x1a1a1a,x,1.3,.3,{ns:true});B(.3,.2,.12,0x1a1a1a,x,1.3,-.7,{ns:true});B(.06,.5,.06,0x1a1a1a,x,1.15,.3,{ns:true})
      B(.5,.5,.5,0x3a3a42,x,.25,1.1);B(.5,.5,.5,0x3a3a42,x,.25,-1.2);for(const dx of[-.2,.2])glow(.16,.12,.03,0xe8e8f4,x+dx,1.9,-.16,k.root)}
    B(2,2.6,.2,0x3a3a42,4.5,1.3,zb,{ns:true});for(let i=0;i<6;i++)B(.06,2.4,.06,0x8a8a92,3.7+i*.32,1.3,zb+.12,{ns:true});
    k.sign('접견실',-4.6,2.9,zb+.1,1.6,.5,'#fff','#2a3a6a');
    k.sign('접견 시간 10분',4.6,2.9,zb+.1,2.2,.5,'#222','#f4e8a8');
    k.npc(-3.6,1.4,PI,'sit',true,38,GKSUIT());k.npc(0,-1.5,0,'sit',true,34,GKOUT(0x6a7a4a,0x6a7a4a));k.npc(5,-2,0,'idle',true,36,GKOUT(0x2a4a7a,0x1a2a4a,{cap:0x1a2a4a}));
    k.lamp(0,3,0,0xe8eef8,.9,12);
  })();
  (function(){   // 검사실
    const k=GK('prosecutor_room',14,9,4,0x6a5a46,0xf0ece2,0x5a4a38,'wood');const {B,M,zb}=k;
    k.desk(0,-1.6,3.2,1.4,0x5a3a22,true);k.papers(-1,.86,-1.6,5);k.papers(1,.86,-1.7,4,0xe8e0c8);(()=>{const bch=(B,x,z,c)=>{B(1,.12,1,c,x,.46,z);B(1,.5,.1,c,x,.82,z-.46);for(const dx of[-.4,.4])for(const dz of[-.4,.4])B(.1,.42,.1,0x333333,x+dx,.21,z+dz,{ns:true})};bch(B,0,-2.9,0x2a2a3a)})();B(.14,1.1,.14,0x5a3a22,-1.4,1.3,-.9,{ns:true});
    B(1.2,.7,.06,0x1a1a22,1.2,1.6,-1.4,{ns:true});
    k.chair(0,-.2,0x6a6a72);k.chair(-1.4,-.2,0x6a6a72);
    B(2.4,2.4,.5,0x7a7a82,-5.2,1.2,zb+.2);for(let r=0;r<4;r++)B(2.2,.04,.04,0x4a4a52,-5.2,.3+r*.6,zb+.48,{ns:true});
    B(2.4,2.4,.5,0x7a7a82,5.2,1.2,zb+.2);
    for(let i=0;i<3;i++){B(1,.7,.8,0xb8a078,-6.2+(i%2)*.3,.35+i*.72,2.2,{ns:true});k.sign('증 '+(i+1),-6.2+(i%2)*.3,.35+i*.72,2.61,.6,.3,'#c83a3a','#fff')}
    k.flag(-2.6,zb+.5,'#fff','#c83a3a',3);k.sign('검사실',0,3.2,zb+.1,3,.6,'#f4e8c8','#2a2a4a');
    k.win(5.2,2.4,zb+.15,2,1.6);k.win(-5.2,3.3,zb+.15,2,.6);
    k.npc(0,-2.5,0,'sit',true,39,GKSUIT());k.npc(-3.4,.5,PI*.5,'idle',false,28,GKSUIT(0x3a3a4a));
  })();
  /* ---------- 🌐 외교관 ---------- */
  (function(){   // 대사관
    const k=GK('embassy',16,10,4.4,0x8a2a3a,0xf4ecd8,0xd8b84a,'carpet');const {B,M,zb}=k;
    B(14,.05,6,0x7a1a2a,0,.04,-.6,{ns:true});
    k.desk(0,-2.6,3.4,1.4,0x4a2a1a);k.chair(0,-3.9,0x7a1a2a);k.papers(-1,.86,-2.6,3);B(.4,.5,.4,0xd8b84a,1.2,1.1,-2.6,{ns:true});M(new THREE.SphereGeometry(.28,10,8),0x3a6aa8,1.2,1.2,-2.6,0x0a1a3a);
    k.flag(-1.9,zb+.3,'#fff','#c83a3a',3.2);k.flag(1.9,zb+.3,'#2a4a9a','#f4e8a8',3.2);
    canvasPlane(5,2.2,500,220,(c,cw,ch)=>{c.fillStyle='#b8d8f0';c.fillRect(0,0,cw,ch);c.fillStyle='#8ab878';for(const [x,y,w,h] of[[40,40,110,70],[170,70,130,90],[320,40,140,60],[120,140,100,50],[360,120,80,70]])c.fillRect(x,y,w,h);c.strokeStyle='#fff';c.lineWidth=2;for(let i=1;i<10;i++){c.beginPath();c.moveTo(i*50,0);c.lineTo(i*50,ch);c.stroke()}},k.root,-5.6,2.4,zb+.1);
    k.sign('대한민국 대사관',4.8,3.4,zb+.1,3.6,.7,'#f4e8c8','#1a2a5a');
    sofaPair(B,3.2,.6,1,0x2a4a6a,-4.6,.3,1.6,.9,.3,.9,2.0);B(1.4,.5,.8,0x2a4a6a,-6.4,.25,.2);B(1.6,.1,1,0x5a3a22,-4.6,.45,.2,{ns:true});
    k.plant(6.4,-3.4,1.4);k.plant(-7,3.8,1.2);M(new THREE.SphereGeometry(.5,14,10),0x3a6aa8,4.8,1.1,1.4,0x0a1a3a);B(.1,.7,.1,0xd8b84a,4.8,.4,1.4,{ns:true});
    k.npc(0,-3.9,0,'sit',true,52,GKSUIT());k.npc(-4,.6,PI*.5,'idle',false,45,GKSUIT(0x3a3a4a));k.npc(2.4,1.6,PI,'idle',true,35,GKSUIT(0x4a3a3a));
  })();
  (function(){   // 정상회담장
    const k=GK('summit_hall',18,12,5.5,0x3a4a6a,0xe8ecf4,0x8a9ab8,'carpet');const {B,M,zb}=k;
    k.sign('SUMMIT 2030',0,3.4,zb+.1,9,1.8,'#f4f8ff','#1a3a7a',84);B(9.6,2.2,.1,0xd8b84a,0,3.4,zb+.04,{ns:true});
    M(new THREE.CylinderGeometry(3.6,3.6,.14,28),0x7a5a3a,0,.8,-.4).scale.set(1.3,1,.6);
    for(let i=0;i<8;i++){const a=i/8*PI*2,x=Math.cos(a)*4.4,z=-.4+Math.sin(a)*2.4;const c=k.chair(x,z+(z>-.4?.5:-.5),0x2a3a5a);if(c&&z<-.5)c.rotation.y=Math.PI/* 뒤쪽 의자는 탁자를 보게 */}
    for(let i=0;i<6;i++)B(.3,.12,.5,0xf4f0e0,-3+i*1.2,.9,-.4+((i%2)?.6:-.6),{ns:true});
    for(let i=0;i<8;i++)k.flag(-7+i*2,zb+.6,['#fff','#2a4a9a','#c83a3a','#f4d83a','#3a8a4a','#fff','#2a2a2a','#c83a8a'][i],['#c83a3a','#f4e8a8','#fff','#2a4a9a','#f4f4f4','#2a4a9a','#d8b84a','#fff'][i],2.4);
    B(2,1,1,0x1a1a22,-7.4,.5,3.4);B(1.6,.5,.6,0x1a1a1a,-7.4,1.3,3.4);B(.3,.3,.7,0x2a2a2a,-7.4,1.7,3.7,{ns:true});B(2,1,1,0x1a1a22,7.4,.5,3.4);B(1.6,.5,.6,0x1a1a1a,7.4,1.3,3.4);
    const L=[k.lamp(-4,4.6,2,0xfff4e0,.9,16),k.lamp(4,4.6,2,0xfff4e0,.9,16)];
    k.npc(-3.11,-2.6,0,'sit',true,60,GKSUIT());k.npc(3.11,-2.6,0,'sit',false,57,GKSUIT(0x3a2a4a));k.npc(0,-3.3,0,'sit',true,50,GKSUIT(0x4a3a2a));k.npc(0,2.5,PI,'sit',true,45,GKSUIT(0x2a3a4a));
    k.npc(-6,2.4,PI*.4,'idle',true,35,GKSUIT());k.npc(6.4,2.8,-PI*.4,'idle',false,31,GKSUIT());
  })();
  (function(){   // 영사 민원실
    const k=GK('consulate',14,9,3.8,0xc8c4b8,0xf4f0e6,0x8a8a98,'concrete');const {B,M,zb}=k;
    for(const [x,t] of[[-4,'A'],[0,'B'],[4,'C']]){B(2.6,1.1,.9,0xe8ecf4,x,.55,-1.6);B(2.6,.08,1,0x6a8ab8,x,1.12,-1.6,{ns:true});B(2.6,1.2,.1,0xcfe8f8,x,1.7,-1.1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8f8,transparent:true,opacity:.3});k.mon(x-.6,1.5,-1.9,0x6ad0ff);k.sign(t+' 창구',x,3.0,-2.9,1.2,.45,'#fff','#2a4a9a');k.npc(x,-2.3,0,'idle',t==='B',33,GKSUIT(0x3a4a6a))}
    k.sign('영사 민원실 · 여권 · 사증 · 재외국민 보호',0,3.6,zb+.1,7.4,.5,'#f4f8ff','#1a2a5a',28);
    const num=glow(1.6,.5,.06,0xff6a3a,0,2.6,-3.5,k.root);canvasPlane(1.6,.5,160,50,(c,cw,ch)=>{c.fillStyle='#1a1a22';c.fillRect(0,0,cw,ch);c.fillStyle='#ff7a3a';c.font="bold 36px monospace";c.textAlign='center';c.textBaseline='middle';c.fillText('호출 '+(100+Math.floor((performance.now()/2500)%90)),cw/2,ch/2)},k.root,0,2.6,-3.46);
    for(let r=0;r<2;r++)B(5,.4,.7,0x6a8ab8,-1+r*0,.25,1.2+r*1.4,{ns:true});
    for(let i=0;i<5;i++)k.npc(-3.2+i*1.5,1.2,PI,'sit',i%2===0,25+i*8,GKOUT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][i],0x3a3a4a));
    B(.9,.1,.6,0xf4f4f4,-6.4,1.4,-.4,{ns:true});k.sign('여권 재발급 안내',-6.4,1.6,-.2,.9,.6,'#222','#fff',16);
    k.plant(6.4,-3.6,1.2);k.plant(-6.6,3.6,1.1);
  })();
  (function(){   // 국제기구 총회장
    const k=GK('un_assembly',20,14,7,0x3a4a6a,0xdce4f0,0x5a6a8a,'carpet',{pos:[11,6.8,12],look:[0,1.6,-.6]});const {B,M,zb}=k;
    B(18,5,.3,0x1a3a7a,0,3.6,zb+.1,{ns:true});
    canvasPlane(5,5,400,400,(c,cw,ch)=>{c.fillStyle='#1a3a7a';c.fillRect(0,0,cw,ch);c.strokeStyle='#e8f0ff';c.lineWidth=7;c.beginPath();c.arc(cw/2,ch/2,150,0,Math.PI*2);c.stroke();for(let i=0;i<8;i++){const a=i/8*Math.PI*2;c.beginPath();c.moveTo(cw/2,ch/2);c.lineTo(cw/2+Math.cos(a)*150,ch/2+Math.sin(a)*150);c.stroke()}c.beginPath();c.arc(cw/2,ch/2,60,0,Math.PI*2);c.stroke()},k.root,0,3.6,zb+.28);
    B(3.6,1.4,2,0x7a5a3a,0,.7,zb+1.6);B(1.4,1.2,.9,0x5a3a22,0,1.2,zb+2.6);
    for(let r=0;r<5;r++){const rad=4+r*1.5;for(let i=0;i<9+r*2;i++){const a=PI*(.18+.64*i/(8+r*2)),x=Math.cos(a-PI/2)*0,sx=Math.sin(a-PI/2+PI/2)*0;const px=(i/(8+r*2)-.5)*(11+r*2.2),pz=-1.2+r*1.1+Math.pow((i/(8+r*2)-.5)*2,2)*.9;B(.5,.34,.42,0x2a3a5a,px,.4+r*.22,pz,{ns:true});B(.5,.5,.1,0x2a3a5a,px,.7+r*.22,pz-.2,{ns:true});if(i%3===0)B(.24,.04,.18,0xf4f0e0,px,.62+r*.22,pz+.2,{ns:true})}}
    for(let i=0;i<7;i++)k.flag(-9+i*3,zb+.4,['#fff','#2a4a9a','#c83a3a','#f4d83a','#3a8a4a','#c83a8a','#2a2a2a'][i],['#c83a3a','#f4e8a8','#fff','#2a4a9a','#f4f4f4','#fff','#d8b84a'][i],2.6);
    k.walk([[-6,3.6],[6,3.6],[6,3.2],[-6,3.2]],.8,0,true,45,GKSUIT());k.walk([[6,2.6],[-6,2.6],[-6,2.2],[6,2.2]],.7,3,false,38,GKSUIT(0x4a3a4a));
    k.npc(0,zb+3.2,0,'idle',true,50,GKSUIT());
    k.lamp(0,6,0,0xe8f0ff,1.2,24);
  })();
  (function(){   // 협상 테이블
    const k=GK('negotiation_room',12,8,3.6,0x4a4a56,0xe8e8ee,0x6a6a7a,'carpet');const {B,M,zb}=k;
    B(7,.12,2.2,0x5a3a22,0,.8,-.4);for(const x of[-3,3])for(const z of[-1.2,.4])B(.12,.78,.12,0x3a2a1a,x,.4,z,{ns:true});
    for(let i=0;i<4;i++){const far=new THREE.Group();far.position.set(-2.4+i*1.6,0,-1.85);far.rotation.y=Math.PI;k.root.add(far);chair(far,0,0,0x2a3a5a);k.chair(-2.4+i*1.6,1.05,0x5a2a3a);B(.4,.2,.04,0xf4f4f4,-2.4+i*1.6,.92,-1.1,{ns:true});B(.4,.2,.04,0xf4f4f4,-2.4+i*1.6,.92,.3,{ns:true})}
    k.papers(-1,.9,-.4,4);k.papers(1.4,.9,-.5,3,0xe8e0c8);for(const x of[-.4,.8])M(new THREE.CylinderGeometry(.1,.1,.34,10),0x9ad0f0,x,1.0,-.4,0x1a3a5a,.7);
    for(const x of[-3,3]){const F=0x4a5670,Z=zb+.8;   // 통역 부스: 낮은 앞판 · 유리창 · 지붕 · 책상과 헤드셋
      B(1.9,.14,1.5,F,x,2.22,Z,{ns:true});for(const s of[-1,1]){B(.1,.95,1.4,F,x+s*.9,.48,Z,{ns:true});B(.09,1.2,.09,F,x+s*.9,1.55,Z+.66,{ns:true});B(.09,1.2,.09,F,x+s*.9,1.55,Z-.66,{ns:true})}
      B(1.8,.95,.1,0x5a6a8a,x,.48,Z+.68,{ns:true});B(1.6,.6,.03,0x6a7a9a,x,.48,Z+.74,{ns:true});B(1.86,.09,.16,0xc8b898,x,.99,Z+.68,{ns:true});B(.05,1.15,.06,F,x,1.6,Z+.68,{ns:true});
      B(1.7,1.13,.04,0xcfe8f8,x,1.6,Z+.68,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8f8,transparent:true,opacity:.22});
      B(1.6,.07,.6,0x6a4a32,x,.92,Z+.2,{ns:true});B(.44,.3,.04,0x14161c,x-.35,1.24,Z+.2,{ns:true});B(.36,.22,.02,0x7ab8e8,x-.35,1.24,Z+.17,{ns:true});
      B(.04,.28,.04,0x2a2a30,x+.3,1.09,Z+.3,{ns:true});B(.09,.09,.13,0x14141a,x+.3,1.25,Z+.25,{ns:true});B(.34,.05,.05,0x14141a,x+.45,1.16,Z,{ns:true});for(const s of[-1,1])B(.08,.14,.1,0x14141a,x+.45+s*.17,1.08,Z,{ns:true});
      k.sign('통역',x,2.6,zb+1.55,.8,.3,'#fff','#2a3a5a',16)}
    canvasPlane(1,1,100,100,(c,cw,ch)=>{c.fillStyle='#fff';c.fillRect(0,0,cw,ch);c.strokeStyle='#222';c.lineWidth=5;c.beginPath();c.arc(50,50,42,0,Math.PI*2);c.stroke();c.beginPath();c.moveTo(50,50);c.lineTo(50,22);c.moveTo(50,50);c.lineTo(72,58);c.stroke()},k.root,0,2.8,zb+.1);
    k.sign('한·○ 통상 협상',0,3.3,zb+.1,4,.5,'#f4e8c8','#1a2a5a',30);
    k.flag(-5.2,zb+.4,'#fff','#c83a3a',2.6);k.flag(5.2,zb+.4,'#2a4a9a','#f4e8a8',2.6);
    k.npc(-2.4,-1.85,0,'sit',true,50,GKSUIT());k.npc(.8,-1.85,0,'sit',false,41,GKSUIT(0x3a3a4a));k.npc(-.8,1.05,PI,'sit',true,55,GKSUIT(0x5a2a3a));k.npc(2.4,1.05,PI,'sit',true,46,GKSUIT(0x3a2a2a));
  })();
  (function(){   // 대사 관저 만찬
    const k=GK('ambassador_residence',16,11,4.6,0x4a6a3a,0x2a2a3a,0x6a5a4a,'grass',null,{hemi:.55,sun:.2},0x14182a);const {B,M,zb}=k;
    B(14,4,.4,0xe8d8b8,0,2,zb);for(let i=0;i<4;i++){B(1.8,1.8,.1,0x2a2a3a,-4.8+i*3.2,2.4,zb+.22,{ns:true});glow(1.6,1.6,.05,0xffd88a,-4.8+i*3.2,2.4,zb+.26,k.root)}
    B(14,.3,.1,0x6a5a4a,0,4.1,zb+.2,{ns:true});B(14,.2,3,0xc8b898,0,.12,-2.8,{ns:true});
    const cand=[];for(let i=0;i<4;i++){const x=-5+i*3.3,z=-1.4+(i%2)*1.6;M(new THREE.CylinderGeometry(1,1,.1,20),0xf8f4ec,x,.9,z);B(.1,.88,.1,0xcfcfd8,x,.44,z,{ns:true});cand.push(glow(.1,.2,.1,0xffc84a,x,1.05,z,k.root));k.lamp(x,1.4,z,0xffc880,.35,4);for(let j=0;j<4;j++){const a=j/4*PI*2;k.chair(x+Math.cos(a)*1.4,z+Math.sin(a)*1.4,0x3a2a3a)}
      k.npc(x+1.2,z,-PI/2,'sit',i%2===0,45+i*3,GKSUIT(i%2?0x3a2a4a:0x2a2a3a));k.npc(x-1.2,z,PI/2,'sit',i%2===1,40+i,i%2?GKSUIT(0x2a3a4a):GKOUT(0xc84a6a,0xc84a6a))}
    const bulbs=[];for(let i=0;i<14;i++)bulbs.push(glow(.2,.2,.2,0xffe08a,-6.5+i,3.6-Math.sin(i/13*PI)*.4,1.6,k.root));B(14,.03,.03,0x555,0,3.9,1.6,{ns:true});
    M(new THREE.CylinderGeometry(.8,1,.5,16),0x9ab8c8,6.2,.25,3.2);for(let i=0;i<3;i++)glow(.05,.9,.05,0xcfe8ff,6.2,.9+i*.1,3.2,k.root).position.x+=(i-1)*.18;
    k.plant(-7.2,3.4,1.5);k.plant(7.4,-3.6,1.6);k.walk([[-6,3],[6,3],[6,3.3],[-6,3.3]],.6,0,true,28,GKOUT(0xf4f4f6,0x1a1a22,{jacket:0xf4f4f6}));
    k.o.tick=(T)=>{bulbs.forEach((b,i)=>{try{b.material.color.setHex(Math.sin(T*1.5+i)>0?0xffe08a:0xffd060)}catch(e){}});cand.forEach((c,i)=>{try{c.scale.y=.9+Math.sin(T*6+i)*.12}catch(e){}})};
  })();
})();
