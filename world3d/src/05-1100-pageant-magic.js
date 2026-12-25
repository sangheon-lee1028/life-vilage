/* ===== 미스코리아 전용 6곳 + 마술사 전용 6곳 ===== */
(function(){
  const PI=Math.PI;
  const GOWN=[0xc83a5a,0x2a6ac8,0xf4f4f6,0xd8b84a,0x3aa86a,0x8a3ac8,0xe88a3a,0xe8608a];
  const SASH=(c)=>GKOUT(c,c,{skirt:true});
  const CAPE=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0xc83a3a,cap:0x14141a});
  const flat=(m,y,x,z)=>{m.rotation.x=-PI/2;m.position.set(x,y,z);return m};
  /* ================== 👑 미스코리아 ================== */
  (function(){   // 워킹 연습실
    const k=GK('pageant_rehearsal',18,12,4.6,0xc8a068,0xf4eee0,0x8a6a3a,'wood');const {B,M,zb}=k;
    B(16,3.2,.12,0xcfe0ee,0,2.2,zb+.05,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe0ee,transparent:true,opacity:.5});B(16.4,.2,.2,0x8a6a3a,0,.9,zb+.2,{ns:true});B(16.4,.12,.12,0xcfcfd8,0,1.1,zb+.55,{ns:true});
    for(let i=0;i<10;i++)B(.12,.6,.12,0xcfcfd8,-7.6+i*1.7,.8,zb+.55,{ns:true});
    for(let i=0;i<7;i++){B(.9,.03,.18,0xf4f4f6,-5+i*1.7,.07,-1+(i%2)*.5,{ns:true})}
    B(14,.03,.12,0xe8403a,0,.07,2.6,{ns:true});
    k.sign('워킹 레슨 · 11시 본선 대비',0,3.9,zb+.1,6,.5,'#fff','#8a2a3a',24);
    k.walk([[-6,-1],[6,-1],[6,.4],[-6,.4]],.9,0,false,23,SASH(GOWN[0]));k.walk([[6,.8],[-6,.8],[-6,2],[6,2]],.8,5,false,25,SASH(GOWN[1]));
    for(let i=0;i<4;i++)k.npc(-6+i*1.6,3.4,PI,'idle',false,22+i,SASH(GOWN[i+2]));
    k.npc(6.6,-3.2,-PI*.4,'idle',false,44,GKSUIT(0x6a2a4a));B(.5,.5,.08,0xf4f0e0,6,1.3,-3.2,{ns:true});
    B(1.4,.9,.5,0x2a2a32,-7.4,.45,2.8);B(.8,.4,.06,0x15151c,-7.4,1.2,2.6,{ns:true});
    k.lamp(0,3.8,0,0xfff4e0,.9,16);
  })();
  (function(){   // 대기실 (분장·드레스)
    const k=GK('pageant_dressing',16,10,4.2,0xb89a78,0xf0e6d8,0x8a4a5a,'wood');const {B,M,zb}=k;
    for(let i=0;i<4;i++){GMIRROR(k,-5.4+i*3.6,2.2,zb+.2,2.4,1.8);B(2.8,.1,.9,0xf4eee0,-5.4+i*3.6,.85,zb+1.1);B(.1,.8,.1,0x8a6a4a,-6.6+i*3.6,.4,zb+1.1,{ns:true});B(.1,.8,.1,0x8a6a4a,-4.2+i*3.6,.4,zb+1.1,{ns:true});k.chair(-5.4+i*3.6,zb+2.2,0xe8a0b0);B(.3,.5,.2,0xe88aa8,-6+i*3.6,1.1,zb+1.1,{ns:true});k.papers(-4.8+i*3.6,.92,zb+1.1,2,0xf8e0e8);k.npc(-5.4+i*3.6,zb+2.2,0,'sit',false,22+i,SASH([0xf4f4f6,0xe8d8f0][i%2]))}
    GRACK(k,4.8,-1.6,3.6,GOWN);GRACK(k,4.8,.2,3.6,GOWN.slice().reverse());B(2,.9,.8,0xe8e0f0,-6.2,.45,2.8);
    for(let i=0;i<4;i++){B(.6,.9,.04,0xf4f0e0,-1+i*.8,1.3,3.9,{ns:true});k.sign('No.'+(i+3),-1+i*.8,1.3,3.93,.5,.4,'#c83a3a','#fff',18)}
    for(const x of[-7,7])B(.7,.6,.7,0xe86a8a,x,.3,3.6);for(let i=0;i<9;i++)M(new THREE.SphereGeometry(.18,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][i%3],-7.2+(i%3)*.2,.7+Math.floor(i/3)*.2,3.5);
    k.sign('대기실 · 출전자 12번 ~ 24번',0,3.7,zb+.1,6,.5,'#fff','#8a2a4a',22);
    k.walk([[-2,.6],[3,.6],[3,2.4],[-2,2.4]],.4,0,false,30,GKOUT(0xf4f4f6,0x2a2a3a));k.npc(2,-.6,PI*.6,'idle',false,28,SASH(GOWN[0]));k.npc(0,-.6,PI*.4,'idle',false,26,SASH(GOWN[3]));
  })();
  (function(){   // 심사위원 면접
    const k=GK('pageant_interview',16,10,4.4,0x6a5a46,0xf0e8dc,0x5a4a38,'wood');const {B,M,zb}=k;
    B(10,.9,1.4,0x5a3a22,0,.45,-2.6);B(10.2,.1,1.6,0x7a5a3a,0,.95,-2.6,{ns:true});B(10,1.6,.1,0x3a2a1a,0,.8,-4.85,{ns:true});
    for(let i=0;i<5;i++){const x=-4+i*2;(()=>{const bch=(B,x,z,c)=>{B(1,.12,1,c,x,.46,z);B(1,.5,.1,c,x,.82,z-.46);for(const dx of[-.4,.4])for(const dz of[-.4,.4])B(.1,.42,.1,0x333333,x+dx,.21,z+dz,{ns:true})};bch(B,x,-4.1,0x2a2a3a)})();k.npc(x,-4.1,0,'sit',i%2===0,48+i*3,GKSUIT([0x2a2a3a,0x3a2a4a,0x2a3a4a,0x4a2a2a,0x2a2a2a][i]));B(.5,.3,.04,0xf4f4f6,x,1.2,-2.1,{ns:true});k.sign('심사위원 '+(i+1),x,1.2,-2.07,.5,.3,'#222','#fff',11);B(.3,.2,.04,0xffd23f,x+.3,1.05,-2.6,{ns:true})}
    B(1,1.4,.7,0x6a4a2a,0,.7,1.2);B(1.2,.1,.8,0xd8b84a,0,1.45,1.2,{ns:true});M(new THREE.CylinderGeometry(.04,.04,.4,8),0x2a2a2a,0,1.7,1.2);
    k.npc(0,2.2,PI,'idle',false,24,SASH(0xe8608a));
    B(.6,1,.6,0xf4f4f6,-5.6,.5,.6);for(let i=0;i<8;i++)M(new THREE.SphereGeometry(.2,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][i%3],-5.6+(i%3-1)*.2,1.2+Math.floor(i/3)*.2,.6);
    B(5.4,1.4,.1,0xd8b84a,0,3,zb+.1,{ns:true});k.sign('제○○회 대회 · 본선 심사',0,3,zb+.18,5.2,1.2,'#8a2a3a','#fff4e0',32);
    for(const x of[-6.4,6.4]){B(.1,3.6,.1,0xcfcfd8,x,1.8,zb+.5,{ns:true})}
    k.lamp(0,3.8,-1,0xfff4e0,1,16);
  })();
  (function(){   // 화보 촬영
    const k=GK('fashion_shoot',18,12,5,0xe8e8f0,0xf4f4f8,0x8a8a98,'concrete');const {B,M,zb}=k;
    B(12,5,.3,0xf4f4f6,0,2.5,zb+.2);const sweep=B(12,.3,3,0xf4f4f6,0,.15,zb+1.6,{ns:true});
    B(8,.04,5,0xc83a5a,0,.07,-.4,{ns:true});
    for(const [x,z,ry] of[[-4.4,1.2,.6],[4.4,1.2,-.6],[0,3,0]]){B(.1,3,.1,0x2a2a32,x,1.5,z,{ns:true});const b=B(1.8,1.8,.3,0x2a2a32,x,3,z,{ns:true});b.rotation.y=ry;glow(1.5,1.5,.05,0xfffaf0,x+Math.sin(ry)*-.2,3,z-Math.cos(ry)*.17,k.root)}
    for(const x of[-6,6]){B(1.8,2.4,.08,0xe8e8f0,x,1.4,-1.4,{ns:true}).rotation.y=x<0?.4:-.4}
    k.lamp(0,4.2,0,0xfffaf0,1.4,20);
    B(.1,1.6,.1,0x2a2a32,-1.2,.8,4.4,{ns:true});B(.1,1.6,.1,0x2a2a32,-.6,.8,4.6,{ns:true});B(.1,1.6,.1,0x2a2a32,-1.8,.8,4.6,{ns:true});B(.7,.5,.5,0x15151c,-1.2,1.8,4.4,{ns:true});B(.4,.4,.5,0x3a3a42,-1.2,1.8,4,{ns:true});glow(.3,.3,.04,0x2a4a8a,-1.2,1.8,3.72,k.root);
    B(1.4,.8,.8,0x2a2a32,6.4,.4,3);k.mon(6.4,1.3,3,0x6ad0ff);canvasPlane(.9,.5,90,50,(c,cw,ch)=>{c.fillStyle='#e8a0b0';c.fillRect(0,0,cw,ch);c.fillStyle='#fff';c.beginPath();c.arc(cw/2,ch*.4,12,0,PI*2);c.fill();c.fillRect(cw/2-10,ch*.55,20,ch*.4)},k.root,6.4,1.3,3.03);
    k.npc(0,-.6,PI*.1,'wave',false,24,SASH(0xc83a5a));k.npc(-1.2,3.4,0,'idle',true,34,GKOUT(0x2a2a32,0x2a2a32));k.npc(2.4,2.6,PI,'idle',false,29,GKOUT(0xf4f4f6,0x3a3a42));
    k.sign('화보 촬영 중',-7,3.6,zb+.1,2,.5,'#fff','#c83a5a',20);
  })();
  (function(){   // 본선 결승 대형 무대
    const k=GK('grand_pageant_final',40,28,15,0x3a2a4a,0x14102a,0x2a2a3a,'carpet',{pos:[24,13,24],look:[0,2,-4]},{hemi:.85,sun:.3},0x08061a);const {B,M,zb}=k;
    B(7,.5,18,0xf4f4f6,0,.28,2.4);B(7.2,.12,18.2,0xd8b84a,0,.58,2.4,{ns:true});for(let i=0;i<10;i++)glow(.3,.12,.3,0xffe8a0,-3.4,.6,-6.2+i*1.9,k.root),glow(.3,.12,.3,0xffe8a0,3.4,.6,-6.2+i*1.9,k.root);
    B(14,.5,7,0x2a2a3a,0,.28,-10.2);B(14.2,.1,7.2,0xd8b84a,0,.58,-10.2,{ns:true});
    B(22,9,.4,0x1a1438,0,5.2,-14.2);canvasPlane(14,8,700,400,(c,cw,ch)=>{const g=c.createRadialGradient(cw/2,ch/2,10,cw/2,ch/2,360);g.addColorStop(0,'#8a3a9a');g.addColorStop(1,'#14102a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 70px sans-serif';c.textAlign='center';c.fillText('FINAL',cw/2,ch*.78);c.fillStyle='#ffd23f';c.beginPath();const bx=cw/2,by=ch*.38;c.moveTo(bx-100,by+50);c.lineTo(bx-110,by-30);c.lineTo(bx-50,by+10);c.lineTo(bx,by-50);c.lineTo(bx+50,by+10);c.lineTo(bx+110,by-30);c.lineTo(bx+100,by+50);c.closePath();c.fill()},k.root,0,5.4,-13.9);
    GCURTAIN(k,-12.4,-12.4,4,9,0x5a1a3a);GCURTAIN(k,12.4,-12.4,4,9,0x5a1a3a);
    GCROWD(k,{x0:-17,x1:-5,z0:-4,rows:7,gx:.9,gz:1.4,y:0,rise:.5,pal:GSPAL});GCROWD(k,{x0:5,x1:17,z0:-4,rows:7,gx:.9,gz:1.4,y:0,rise:.5,pal:GSPAL});
    for(const x of[-5,5])B(.1,.1,.1,0x2a2a2a,x,0,0);
    for(let i=0;i<12;i++)k.npc(-5.5+i*1,-9,0,'idle',false,22+i%6,SASH(GOWN[i%8]));
    k.npc(0,6.4,PI,'wave',false,24,SASH(0xe8608a));k.npc(2.6,10,PI,'idle',true,42,GSTUX());
    M(new THREE.CylinderGeometry(.6,.6,1.2,14),0xf4f4f6,0,.9,9.4);M(new THREE.ConeGeometry(.7,.5,8),0xffd23f,0,1.8,9.4,0x6a5000);
    const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-10+i*4,9,-4,[0xff6aa8,0xfff0c8,0x6ac8ff][i%3],14,1.6));
    for(const [x,z] of[[-19,-13],[19,-13]]){B(.4,10,.4,0x3a3a46,x,5,z);glow(2,1.2,.2,0xfff4d8,x,9.4,z+.3,k.root)}
    GCONF(k,{x:0,z:0,w:24,d:18,h:13,n:300,pal:[0xff4a8a,0xffd23f,0xffffff,0x8a6aff]});
    k.ticks.push((T)=>{bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.8+i)*.5;b.rotation.x=Math.cos(T*.6+i)*.3})});GFIN(k);
  })();
  (function(){   // 왕관 수여식
    const k=GK('crowning_ceremony',30,22,13,0x8a1a3a,0x14102a,0x2a2a3a,'carpet',{pos:[17,9.4,17],look:[0,2.2,-3.4]},{hemi:.95,sun:.3},0x08061a);const {B,M,zb}=k;
    B(14,.4,8,0x2a1a3a,0,.2,-4);B(10,.1,6,0xe8a0b0,0,.5,-4,{ns:true});
    B(1.6,1.6,1.6,0x2a2a32,0,.8,-8);B(1.9,.2,1.9,0xd8b84a,0,1.7,-8,{ns:true});B(1.3,.2,1.3,0xc83a5a,0,1.9,-8,{ns:true});
    M(new THREE.CylinderGeometry(.5,.45,.4,16),0xffd23f,0,2.2,-8,0x6a5000);for(let i=0;i<7;i++){const a=i/7*PI*2;M(new THREE.ConeGeometry(.12,.5,6),0xffd23f,Math.cos(a)*.45,2.6,-8+Math.sin(a)*.45,0x6a5000);M(new THREE.SphereGeometry(.07,6,6),[0xe8403a,0x3a6ae8,0xf4f4f6][i%3],Math.cos(a)*.45,2.9,-8+Math.sin(a)*.45,0x2a0a0a)}
    const gl=glow(.3,.3,.3,0xfff8c0,0,3,-8,k.root);k.lamp(0,4,-7,0xffe8a0,1.5,14);
    for(const x of[-5.4,5.4]){B(.2,6,.2,0xd8b84a,x,3,-7.4,{ns:true});B(.2,.2,3,0xd8b84a,x,6,-6,{ns:true})}
    for(let i=0;i<14;i++)M(new THREE.SphereGeometry(.3,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][i%3],-5.4+Math.floor(i/2)*.0+((i%2)?.4:-.2),.6+i*.4,-7.4+0);
    k.sign('제○○회 대회 · 왕관 수여',0,8.4,-9.9,10,1.4,'#ffe8a0','#4a1038',44);B(10.6,1.8,.3,0xd8b84a,0,8.4,-10.05,{ns:true});
    GCURTAIN(k,-10,-9.6,5,9,0x7a1a3a);GCURTAIN(k,10,-9.6,5,9,0x7a1a3a);
    GCROWD(k,{x0:-12,x1:12,z0:1,rows:6,gx:.9,gz:1.3,y:0,rise:.4});
    k.npc(0,-4,PI,'wave',false,24,SASH(0xe8608a));k.npc(-2.2,-4,PI,'cheers',false,23,SASH(0x2a6ac8));k.npc(2.2,-4,PI,'cheers',false,25,SASH(0x3aa86a));k.npc(0,-6.2,PI,'idle',true,46,GSTUX());
    GCONF(k,{x:0,z:-2,w:20,d:12,h:12,n:260,pal:[0xff4a8a,0xffd23f,0xffffff]});k.ticks.push((T)=>{gl.scale.setScalar(1+Math.sin(T*6)*.3)});GFIN(k);
  })();
  /* ================== 🎩 마술사 ================== */
  (function(){   // 거리 마술
    const k=GK('street_magic',18,12,6,0x8a7a6a,0x1a2036,0x3a3a46,'concrete',{pos:[11,6.6,10.6],look:[0,1,-1]},{hemi:.7,sun:.3},0x141a2c);const {B,M,zb}=k;
    B(18,.05,12,0x7a6a5a,0,.04,0,{ns:true});for(let i=0;i<8;i++)for(let j=0;j<5;j++)B(1.9,.02,1.9,(i+j)%2?0x8a7a68:0x7a6a58,-8+i*2.1,.06,-4.6+j*2.1,{ns:true});
    M(new THREE.CylinderGeometry(2.2,2.2,.08,24),0xc89a5a,0,.1,0);
    B(.9,.8,.9,0x2a2a32,0,.4,-.2);B(1.1,.08,1.1,0xc83a3a,0,.85,-.2,{ns:true});M(new THREE.CylinderGeometry(.3,.3,.4,12),0x14141a,0,1.1,-.2);
    const doves=[];for(let i=0;i<4;i++){const g=new THREE.Group();k.root.add(g);const Bd=Bx(g);Bd(.3,.14,.2,0xf4f4f6,0,0,0,{ns:true});Bd(.5,.04,.2,0xf4f4f6,0,.04,0,{ns:true});doves.push(g)}
    B(.2,4,.2,0x3a3a46,-8,2,-4.6);B(.2,4,.2,0x3a3a46,8,2,-4.6);const bulbs=[];for(let i=0;i<16;i++)bulbs.push(glow(.2,.2,.2,0xffe08a,-8+i,3.6-Math.sin(i/15*PI)*.4,-4.6,k.root));
    B(2,.5,.7,0x6a4a2a,-5.6,.25,-1.2);B(2,.5,.7,0x6a4a2a,5.6,.25,1.4);M(new THREE.CylinderGeometry(.8,1,.5,16),0x9ab8c8,6.8,.25,-4);
    k.npc(0,.8,PI,'act',true,32,CAPE());
    for(let i=0;i<10;i++){const a=PI*(.15+.7*i/9);k.npc(Math.cos(a)*3.2*-1*.0+(-4.4+i*.98),3.4+Math.abs(Math.sin(i*1.3))*.8,PI,i%3===0?'clap':'cheers',i%2===0,10+i*5,GKOUT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][i%5],0x3a3a4a));}
    k.o.tick=(T)=>{doves.forEach((g,i)=>{const a=T*.9+i*1.6;g.position.set(Math.cos(a)*2.4,2.2+Math.sin(a*2)*.5,Math.sin(a)*1.6);g.rotation.y=-a;g.children[1].rotation.z=Math.sin(T*18+i)*.5});bulbs.forEach((b,i)=>{try{b.material.color.setHex(Math.sin(T*2+i)>0?0xffe08a:0xffc060)}catch(e){}})};
  })();
  (function(){   // 장치 제작 공방
    const k=GK('magic_workshop',15,10,4.4,0x6a5a46,0xd8c8a8,0x4a3a2a,'wood');const {B,M,zb}=k;
    B(7,.12,1.8,0x5a3a22,-2.4,.95,-2.6);for(const dx of[-3.2,3.2])for(const dz of[-.7,.7])B(.14,.9,.14,0x3a2a1a,-2.4+dx,.45,-2.6+dz,{ns:true});
    for(let i=0;i<5;i++){M(new THREE.CylinderGeometry(.3-i*.03,.3-i*.03,.08,12),0xc8a84a,-4.6+i*.55,1.05,-2.6)}B(.6,.3,.6,0x8a2a2a,-1,1.2,-2.6);for(let i=0;i<6;i++)B(.36,.02,.24,[0xf4f4f6,0xc83a3a][i%2],-.2+i*.1,1.02+i*.02,-2.4,{ns:true});
    B(2.2,2.4,1.2,0x1a1a22,3.6,1.2,-2.4);for(let i=0;i<5;i++){B(.04,2.4,.04,0xcfcfd8,3.0+i*.3,1.2,-1.76,{ns:true})}B(2.4,.1,.6,0xc83a3a,3.6,1.3,-1.8,{ns:true});k.sign('톱질 상자',3.6,2.7,-1.8,1.6,.3,'#fff','#8a1a1a',14);
    for(let r=0;r<3;r++){B(5,.08,.5,0x5a3a22,-4.2,1.2+r*.9,zb+.3);for(let i=0;i<6;i++){M(new THREE.CylinderGeometry(.22,.26,.4,10),0x14141a,-6.2+i*.8,1.45+r*.9,zb+.3);M(new THREE.CylinderGeometry(.34,.34,.04,10),0x14141a,-6.2+i*.8,1.24+r*.9,zb+.3)}}
    B(1.4,1.4,.06,0xe8dcc0,2,2.6,zb+.1,{ns:true});canvasPlane(1.3,1.3,130,130,(c,cw,ch)=>{c.fillStyle='#e8dcc0';c.fillRect(0,0,cw,ch);c.strokeStyle='#3a5a8a';c.lineWidth=2;c.strokeRect(20,30,90,60);c.beginPath();c.moveTo(20,30);c.lineTo(50,10);c.lineTo(110,10);c.lineTo(110,30);c.stroke();c.moveTo(60,90);c.lineTo(60,120);c.stroke()},k.root,2,2.6,zb+.15);
    B(1,.8,.7,0xb8a078,-6.4,.4,1.6);B(1,.8,.7,0xb8a078,-5.2,.4,2);k.sign('주의: 칼날',-6.4,.9,1.96,.7,.3,'#c83a3a','#f4e8a8',12);B(.9,.7,.7,0x8a8a92,6.2,.35,1.4);for(let i=0;i<3;i++)B(.2,.3,.2,0xe8d8b8,6.2+(i-1)*.25,.85,1.4,{ns:true});
    const sp=[];for(let i=0;i<14;i++){const m=glow(.07,.07,.07,0xfff0a0,-2.4+RND()*3,1.2+RND()*1,-2.6+(RND()-.5)*.6,k.root);m.userData.ph=RND()*6;sp.push(m)}
    k.lamp(-2.4,3,-2,0xffe0a0,1,10);
    k.npc(-2.4,-1.4,0,'idle',true,56,GKOUT(0x8a6a4a,0x3a2a1a,{jacket:0x8a6a4a}));k.npc(2.4,1.4,PI,'idle',false,28,GKOUT(0xe8d8b8,0x3a3a4a));
    k.o.tick=(T)=>{sp.forEach(m=>{m.position.y=1.2+((T*.6+m.userData.ph)%1)*1.6;m.visible=Math.sin(T*8+m.userData.ph)>-.4})};
  })();
  (function(){   // TV 마술쇼 스튜디오
    const k=GK('magic_tv',24,16,8,0x2a2a4a,0x14142a,0x3a3a5a,'concrete',{pos:[14,8,13],look:[0,2,-3]},{hemi:.85,sun:.3},0x0a0a1a);const {B,M,zb}=k;
    B(10,.4,6,0x2a2a42,0,.2,-4);B(10.2,.1,6.2,0xff4a8a,0,.5,-4,{ns:true});
    B(12,5,.3,0x14142a,0,3.4,zb+.2);canvasPlane(11,4.4,880,352,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#3a1a6a');g.addColorStop(1,'#8a1a5a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 80px sans-serif';c.textAlign='center';c.fillText('MAGIC LIVE',cw/2,ch*.5);c.font='bold 36px sans-serif';c.fillStyle='#fff';c.fillText('마술 생방송',cw/2,ch*.78);c.fillStyle='#ffd23f';for(let i=0;i<30;i++){c.fillRect((i*131)%cw,(i*71)%ch,4,4)}},k.root,0,3.4,zb+.38);
    B(3.4,3,2.4,0x1a1a22,-2.4,1.7,-4);for(let i=0;i<4;i++)B(.06,3,.06,0xd8b84a,-3.5+i*.7,1.7,-2.78,{ns:true});B(3.6,.2,2.6,0xc83a3a,-2.4,3.3,-4,{ns:true});
    const lev=new THREE.Group();lev.position.set(2.6,1.8,-4);k.root.add(lev);const Lb=Bx(lev);Lb(.8,.3,.4,0xe86a8a,0,.6,0,{ns:true});Lb(.4,.6,.3,0xf4f4f6,0,.1,0,{ns:true});Lb(.34,.34,.34,0xeab88f,0,.7,0,{ns:true});B(2,.12,1.6,0x2a2a32,2.6,.65,-4,{ns:true});
    for(let i=0;i<10;i++)B(.04,.5,.04,0xff6aa8,2.6-.9+i*.2,.95,-3.2,{ns:true});
    B(3,1,1,0x8a2a6a,0,.5,-1.2);B(3.2,.1,1.2,0xd8b84a,0,1.05,-1.2,{ns:true});
    GCROWD(k,{x0:-10,x1:10,z0:1.2,rows:6,gx:.9,gz:1.3,y:0,rise:.4});
    B(1,1,1,0x3a3a46,-8,.5,2);B(.8,.7,.8,0x15151c,-8,1.4,2,{ns:true});B(1,1,1,0x3a3a46,8,.5,2.4);B(.8,.7,.8,0x15151c,8,1.4,2.4,{ns:true});
    for(let i=0;i<4;i++)GBEAM(k,-8+i*5.4,7,-3,[0xff6aa8,0x6ac8ff,0xfff0c8,0xa86aff][i],12,1.3);
    const sm=[];for(let i=0;i<8;i++){const m=M(new THREE.SphereGeometry(.8,10,8),0xc8b8e8,-3+i*.3,.8,-3,0,.3);m.userData.ph=i/8;sm.push(m)}
    k.npc(0,-2.4,PI,'act',true,36,CAPE());k.npc(-5.4,-1.6,PI*.7,'idle',false,28,GKOUT(0xe8608a,0x2a2a3a));k.npc(6.4,-2,-PI*.6,'idle',true,44,GSTUX(0x2a2a5a));
    k.ticks=k.ticks||[];k.ticks.push((T)=>{lev.position.y=2+Math.sin(T*1.2)*.5;lev.rotation.y=T*.4;sm.forEach(m=>{const p=(T*.2+m.userData.ph)%1;m.position.y=.8+p*1.6;m.scale.setScalar(.6+p);m.material.opacity=.3*(1-p)})});GFIN(k);
  })();
  (function(){   // 월드 투어 대극장
    const k=GK('magic_theater',38,26,15,0x4a1a2a,0x14102a,0x2a2a3a,'carpet',{pos:[22,12,22],look:[0,2.4,-4]},{hemi:.8,sun:.25},0x080614,{x:3,y:.86,z:-5.2,yaw:PI});const {B,M,zb}=k;
    B(24,.8,9,0x2a1a22,0,.4,-8);B(24.2,.12,9.2,0xd8b84a,0,.86,-8,{ns:true});
    GCURTAIN(k,-11,-12.2,5,12,0x7a1a2a);GCURTAIN(k,11,-12.2,5,12,0x7a1a2a);B(26,2,.5,0x7a1a2a,0,13,-12,{ns:true});B(26,.4,.6,0xd8b84a,0,12,-11.8,{ns:true});
    B(22,10,.2,0x14102a,0,6.4,-12.8);canvasPlane(16,8,800,400,(c,cw,ch)=>{const g=c.createRadialGradient(cw/2,ch*.6,10,cw/2,ch*.6,400);g.addColorStop(0,'#5a2a8a');g.addColorStop(1,'#14102a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 64px sans-serif';c.textAlign='center';c.fillText('GRAND ILLUSION',cw/2,ch*.22);c.fillStyle='#fff';for(let i=0;i<60;i++){c.fillRect((i*97)%cw,(i*53)%ch,3,3)}},k.root,0,6.4,-12.65);
    const ring=M(new THREE.TorusGeometry(2.2,.12,8,28),0xffd23f,0,2.4,-8,0x8a6a00);ring.rotation.x=PI/2;
    B(4,3,2.4,0x1a1a22,-6,2.4,-9);for(let i=0;i<7;i++)B(.06,3,.06,0xcfcfd8,-7.6+i*.5,2.4,-7.76,{ns:true});B(4.2,.2,2.6,0xc83a3a,-6,4,-9,{ns:true});
    const girl=new THREE.Group();girl.position.set(0,3.2,-8);k.root.add(girl);const Gb=Bx(girl);Gb(.8,.3,.4,0xe86a8a,0,.5,0,{ns:true});Gb(.4,.7,.3,0xf4f4f6,0,.1,0,{ns:true});Gb(.34,.34,.34,0xeab88f,0,.8,0,{ns:true});
    for(let i=0;i<8;i++){const x=-7+i*2;glow(.3,.3,.3,0xffe8a0,x,.9,-4,k.root)}
    GCROWD(k,{x0:-16,x1:16,z0:-2,rows:5,gx:.9,gz:1.3,y:0,rise:.45,pal:GSPAL});GCROWD(k,{x0:-17,x1:17,z0:6,rows:4,gx:.9,gz:1.3,y:3.4,rise:.6,pal:GSPAL});B(36,.6,6,0x3a2a2a,0,2.8,8.6,{ns:true});
    for(let i=0;i<3;i++){const x=-8+i*8;M(new THREE.SphereGeometry(.8,12,10),0xffe8b0,x,12,2,0xffd890,.9);for(let j=0;j<8;j++){const a=j/8*PI*2;glow(.2,.5,.2,0xffe8b0,x+Math.cos(a)*1.2,11.4,2+Math.sin(a)*1.2,k.root)}B(.06,2.4,.06,0x8a6a2a,x,13.4,2,{ns:true})}
    const bm=[];for(let i=0;i<7;i++)bm.push(GBEAM(k,-12+i*4,10,-4,[0xff6aa8,0x6ac8ff,0xfff0c8,0xa86aff][i%4],14,1.6));
    k.npc(0,-6.2,PI,'act',true,38,CAPE());k.npc(2.6,-6.6,PI,'wave',false,26,GKOUT(0xe8608a,0xe8608a,{skirt:true}));k.npc(-2.6,-6.6,PI,'wave',false,25,GKOUT(0x6a3ac8,0x6a3ac8,{skirt:true}));
    GCONF(k,{x:0,z:-4,w:22,d:12,h:13,n:220,pal:[0xffd23f,0xff4a8a,0xffffff,0x8a6aff]});
    k.ticks.push((T)=>{ring.position.y=2.6+Math.sin(T*1.4)*.5;ring.rotation.z=T*.8;girl.position.y=3.4+Math.sin(T*1.4)*.5;bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.8+i)*.5;b.rotation.x=Math.cos(T*.6+i)*.3})});GFIN(k);
  })();
  (function(){   // 무대 뒤
    const k=GK('magic_backstage',15,9,4.2,0x4a4a56,0x2a2a3a,0x3a3a4a,'concrete',null,{hemi:.55,sun:.2},0x14141c);const {B,M,zb}=k;
    for(let i=0;i<4;i++){B(1.6,1.1,1,0x6a4a2a,-5.6+i*2,.55,zb+.8);B(1.7,.12,1.1,0xd8b84a,-5.6+i*2,1.1,zb+.8,{ns:true});B(.3,.3,.06,0xd8b84a,-5.6+i*2,.7,zb+1.32,{ns:true})}
    GRACK(k,4.6,-2,3.2,[0x14141a,0xc83a3a,0x2a2a8a,0x14141a]);for(let i=0;i<3;i++)M(new THREE.CylinderGeometry(.22,.26,.4,10),0x14141a,3.6+i*.7,2.3,-2);
    for(let i=0;i<2;i++){B(1,.8,.7,0xb8a078,-6.4+i*1.1,.4,1.6);for(let j=0;j<5;j++)B(.04,.5,.04,0xcfcfd8,-6.8+i*1.1+j*.2,.6,1.96,{ns:true});B(.4,.2,.3,0xf4f4f6,-6.4+i*1.1,.9,1.6,{ns:true})}
    GMIRROR(k,-.4,2.1,zb+.2,2.4,1.8);B(2.4,.1,.8,0x6a4a2a,-.4,.9,zb+1);k.chair(-.4,zb+2,0x3a3a46);
    B(1.6,1.2,.08,0xe8dcc0,6,2.6,zb+.2,{ns:true});k.sign('출연 순서',6,3.1,zb+.26,1.4,.3,'#222','#e8dcc0',14);for(let i=0;i<4;i++)k.sign((i+1)+'. 공중부양',6,2.8-i*.22,zb+.26,1.3,.2,'#333','#f4eed8',11);
    B(1.6,2.4,.2,0xd8b84a,-7.2,1.2,zb+.2,{ns:true});B(1.4,2,.06,0x8a1a3a,-7.2,1.2,zb+.32,{ns:true});
    k.npc(-.4,zb+2,0,'sit',true,35,CAPE());k.npc(3,.6,PI*.6,'idle',false,27,GKOUT(0x2a2a3a,0x2a2a3a));
    k.lamp(0,3.4,0,0xffe0c8,.7,12);
  })();
  (function(){   // 세계 마술 대회
    const k=GK('magic_contest',28,18,8,0x3a3a56,0x1a1a36,0x3a3a5a,'carpet',{pos:[16,9,14],look:[0,2,-3]},{hemi:.85,sun:.3},0x0a0a1c);const {B,M,zb}=k;
    B(12,.5,6,0x2a2a42,0,.25,-5);B(12.2,.1,6.2,0xd8b84a,0,.54,-5,{ns:true});
    B(14,5,.3,0x14142a,0,3.6,zb+.2);canvasPlane(13,4,1040,320,(c,cw,ch)=>{c.fillStyle='#14142a';c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 66px sans-serif';c.textAlign='center';c.fillText('세계 마술 선수권',cw/2,ch*.45);c.fillStyle='#fff';c.font='bold 32px sans-serif';c.fillText('WORLD MAGIC CHAMPIONSHIP · FINAL',cw/2,ch*.75)},k.root,0,3.6,zb+.38);
    B(9,.9,1.4,0x3a2a1a,0,.45,3);B(9.2,.1,1.6,0x5a3a22,0,.95,3,{ns:true});
    for(let i=0;i<5;i++){const x=-3.6+i*1.8;k.chair(x,3.9,0x2a2a3a);k.npc(x,3.9,0,'sit',i%2===0,48+i*3,GKSUIT([0x2a2a3a,0x3a2a4a,0x2a3a4a,0x4a2a2a,0x2a2a2a][i]));B(.5,.34,.04,0xf4f4f6,x,1.2,2.4,{ns:true});k.sign(String(9+(i%2)),x,1.2,2.43,.4,.28,'#c83a3a','#fff',20)}
    for(let i=0;i<6;i++){const x=-6.4+i*2.6;B(.1,3.6,.1,0xcfcfd8,x,1.8,-7.6,{ns:true});canvasPlane(1.2,.8,120,80,(c,cw,ch)=>{c.fillStyle=['#fff','#2a4a9a','#c83a3a','#3a8a4a','#f4d83a','#2a2a2a'][i];c.fillRect(0,0,cw,ch);c.fillStyle=['#c83a3a','#f4e8a8','#fff','#fff','#2a4a9a','#d8b84a'][i];c.beginPath();c.arc(cw/2,ch/2,20,0,PI*2);c.fill()},k.root,x+.65,3.4,-7.5)}
    GCROWD(k,{x0:-12,x1:12,z0:6.2,rows:5,gx:.9,gz:1.3,y:0,rise:.4});
    const cards=[];for(let i=0;i<14;i++){cards.push(B(.34,.02,.5,[0xf4f4f6,0xc83a3a][i%2],0,2,-5,{ns:true}))}
    for(let i=0;i<3;i++)GBEAM(k,-6+i*6,7,-4,[0xff6aa8,0x6ac8ff,0xfff0c8][i],10,1.4);
    k.npc(0,-5,PI,'act',true,33,CAPE());k.npc(-4.6,-5.4,PI*.6,'idle',false,27,GKOUT(0xe8608a,0x2a2a3a));
    k.ticks=k.ticks||[];k.ticks.push((T)=>{cards.forEach((c,i)=>{const a=T*1.4+i*.45;c.position.set(Math.cos(a)*1.4,1.9+Math.sin(a*1.5)*.4,-5+Math.sin(a)*.9);c.rotation.set(a,a*.7,0)})});GFIN(k);
  })();
})();
