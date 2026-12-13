/* ===== 배우 전용 6곳 + 곡예사 전용 6곳 ===== */
(function(){
  const PI=Math.PI;
  const flat=(m,y,x,z)=>{m.rotation.x=-PI/2;m.position.set(x,y,z);return m};
  const CASUAL=(a,b)=>GKOUT(a,b||0x3a3a4a);
  const ACRO=(c,d)=>GKOUT(c,d||c,{skirt:false});
  /* ================== 🎭 배우 ================== */
  (function(){   // 오디션장
    const k=GK('audition_room',15,10,4.2,0x8a8a92,0xe8e8ee,0x6a6a72,'concrete');const {B,M,zb}=k;
    B(6,.12,1.2,0x7a5a3a,-2,.85,-3);for(const dx of[-2.8,2.8])B(.12,.84,.12,0x4a3a2a,-2+dx,.42,-3,{ns:true});
    for(let i=0;i<3;i++){const x=-3.4+i*1.4;k.chair(x,-3.9,0x2a2a3a);k.npc(x,-3.9,0,'sit',i!==1,38+i*7,GKSUIT([0x2a2a3a,0x3a2a4a,0x2a3a4a][i]));k.papers(x,.92,-2.9,3)}
    B(.1,1.6,.1,0x2a2a32,2.6,.8,0,{ns:true});B(.1,1.6,.1,0x2a2a32,2,.8,-.4,{ns:true});B(.1,1.6,.1,0x2a2a32,3.2,.8,-.4,{ns:true});B(.7,.5,.5,0x15151c,2.6,1.7,0,{ns:true});glow(.3,.3,.04,0xe83a3a,2.6,1.9,.3,k.root);
    B(5,.04,.2,0xf4d83a,-.4,.06,.4,{ns:true});B(.4,.04,.4,0xc83a3a,-.4,.06,-.6,{ns:true});
    k.npc(-.4,-.4,0,'act',false,26,CASUAL(0xf4f4f6));
    for(let i=0;i<6;i++){const x=-6.4+i*.0,z=1.4+i*.9;k.chair(-6.4,z,0x8a6a4a);k.sign(String(i+1),-6.4,1.3,z+.5,.4,.4,'#fff','#c83a3a',24,PI/2)}
    for(let i=0;i<4;i++)k.npc(-6.4,1.4+i*.9,PI*.5,'sit',i%2===0,22+i*3,CASUAL([0xe8a0a0,0xa0c8e8,0xe8d88a,0xa8d8a8][i]));
    B(2.4,1.4,.1,0xf4f4f6,5.4,2.2,zb+.1,{ns:true});k.sign('오디션 · 오늘의 대본',5.4,2.2,zb+.17,2.2,1.2,'#333','#f4f4e8',18);
    k.sign('○○ 드라마 캐스팅',-3,3.4,zb+.1,4.4,.6,'#fff','#2a3a6a',24);k.lamp(0,3.6,0,0xf4f8ff,.9,14);
  })();
  (function(){   // 대본 리딩
    const k=GK('script_reading',15,9,4,0x8a6a4a,0xf0eadc,0x6a5a3a,'wood');const {B,M,zb}=k;
    B(10,.14,2.6,0x5a3a22,0,.85,-.4);for(const dx of[-4.4,4.4])for(const dz of[-.9,.9])B(.14,.84,.14,0x3a2a1a,dx,.42,-.4+dz,{ns:true});
    for(let i=0;i<5;i++){const x=-4+i*2;k.chair(x,-1.8,0x2a2a3a);k.chair(x,1,0x3a3a4a);k.papers(x,.93,-1.2,3);k.papers(x,.93,.4,3)}
    for(let i=0;i<5;i++){k.npc(-4+i*2,-1.8,0,'sit',i%2===0,28+i*4,CASUAL([0xe8a0a0,0xa0c8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][i]));if(i%2===0)k.npc(-4+i*2,1,PI,'sit',i%2!==0,32+i*3,CASUAL([0x6a8aa8,0xc8a888,0x8aa88a][i/2]))}
    k.chair(0,2.6,0x8a2a2a);k.npc(0,2.6,PI,'sit',true,45,CASUAL(0x2a2a3a));
    B(4.4,2.4,.1,0xf4f4f6,3,2.2,zb+.1,{ns:true});k.sign('1회 · 2회 · 3회 장면 순서',3,3,zb+.17,4,.4,'#222','#f4f4e8',14);for(let i=0;i<5;i++)B(.5,.4,.02,[0xf4d83a,0xf48aa8,0x8ac8f4][i%3],1.8+i*.55,2.2,zb+.18,{ns:true});
    for(let i=0;i<5;i++)B(.2,.2,.2,[0xf4f4f6,0x8a5a3a][i%2],-4+i*2+.5,.98,-.4,{ns:true});
    k.win(-5.4,2.2,zb+.15,2.4,1.6);k.win(-1.6,2.2,zb+.15,2.4,1.6);
    k.sign('대본 리딩 · 3회차',-6.6,3.5,zb+.1,3,.5,'#fff','#2a3a6a',22);
  })();
  (function(){   // 드라마 세트
    const k=GK('drama_set',22,15,7,0x4a4a52,0x2a2a32,0x3a3a42,'concrete',{pos:[13,8,13],look:[0,1.4,-2.4]},{hemi:.8,sun:.3},0x14141c);const {B,M,zb}=k;
    B(10,.2,6,0xc8a878,0,.1,-3);B(10,4.2,.2,0xe8dcc0,0,2.2,-6);B(.2,4.2,6,0xe8dcc0,-5,2.2,-3);B(.2,4.2,6,0xe8dcc0,5,2.2,-3);
    B(3,.7,1.2,0x6a8aa8,-2,.5,-4.6);B(3,.9,.3,0x6a8aa8,-2,1.1,-5.2,{ns:true});B(1.8,.8,.6,0x4a3a2a,2.4,.4,-5.4);B(1.6,1,.1,0x15151c,2.4,1.7,-5.6,{ns:true});glow(1.4,.8,.04,0x6ab8ff,2.4,1.7,-5.54,k.root);
    B(1.8,1.4,.08,0xf4d8a8,-3,2.8,-5.88,{ns:true});B(2,.8,.8,0x8a6a4a,-.2,.4,-2.4);
    for(let i=0;i<4;i++){B(.12,6.6,.12,0x3a3a42,-7+i*4.6,3.5,-7,{ns:true});B(.12,.12,13,0x3a3a42,-7+i*4.6,6.8,-3,{ns:true}).rotation.y=PI/2}
    for(let i=0;i<5;i++){B(1.2,.9,.5,0x2a2a32,-4+i*2,6.4,-1.2,{ns:true});glow(1.1,.8,.06,0xfff4d8,-4+i*2,6.4,-.92,k.root);k.lamp(-4+i*2,6,-1.4,0xfff4d8,.35,14)}
    B(.5,5,.5,0x2a2a32,6.8,2.5,2);B(.14,.14,5.4,0x2a2a32,5,5,2,{ns:true}).rotation.y=PI/2;B(1.1,.8,.8,0x15151c,3.2,4.9,2,{ns:true});B(.5,.5,.5,0x3a3a42,3.2,4.9,1.5,{ns:true});
    B(.1,3.6,.1,0x2a2a32,-4,1.8,1.6,{ns:true});B(.1,.1,2.4,0x2a2a32,-4,3.6,.5,{ns:true});M(new THREE.CylinderGeometry(.18,.18,.8,8),0x6a6a72,-4,3.6,-.7).rotation.x=PI/2;
    B(.8,.8,.1,0x14141a,-1,.9,2.6);k.sign('Scene 12 · Take 3',-1,.9,2.66,.7,.35,'#fff','#14141a',12);B(.8,.14,.1,0xf4f4f6,-1,1.35,2.6,{ns:true});
    k.chair(4,3,0x2a2a3a);B(.5,.1,.1,0xd8b84a,4,1.2,3.5,{ns:true});k.sign('감독',4,1.1,3.56,.6,.3,'#fff','#2a2a3a',14);
    k.npc(-1,-3.2,PI,'sit',false,28,CASUAL(0xe8a0a0));k.npc(1,-3.8,PI,'act',true,34,CASUAL(0x2a3a5a));k.npc(4,3,PI,'sit',true,46,CASUAL(0x2a2a2a));
    for(const [x,z] of[[-4,2.6],[3.4,2.4],[7.4,1],[-6.4,3]])k.npc(x,z,PI,'idle',(x*7|0)%2===0,26+(x|0)%12,GKOUT(0x2a2a32,0x2a2a32,{cap:0x2a2a32}));
    k.lamp(0,5,2,0xf4f4ff,.6,18);
  })();
  (function(){   // 연극 무대
    const k=GK('theater_stage',24,17,10,0x4a1a2a,0x14102a,0x2a2a3a,'carpet',{pos:[14,9,15],look:[0,2.2,-3.4]},{hemi:.8,sun:.25},0x080614);const {B,M,zb}=k;
    B(16,.9,8,0x3a2a1a,0,.45,-6);B(16.2,.1,8.2,0x6a4a2a,0,.94,-6,{ns:true});
    GCURTAIN(k,-8.4,-9.6,4,9,0x8a1a2a);GCURTAIN(k,8.4,-9.6,4,9,0x8a1a2a);B(20,1.4,.5,0x8a1a2a,0,9.6,-9.4,{ns:true});B(20.4,.3,.6,0xd8b84a,0,8.8,-9.2,{ns:true});
    B(14,8,.2,0x2a3a5a,0,5,-10);canvasPlane(13,7,780,420,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#3a5a8a');g.addColorStop(1,'#c8a878');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#2a3a2a';c.beginPath();c.moveTo(0,ch);for(let i=0;i<=10;i++)c.lineTo(i*cw/10,ch*(.62+((i*37)%5)*.04));c.lineTo(cw,ch);c.fill();c.fillStyle='#ffe8a0';c.beginPath();c.arc(cw*.8,ch*.22,40,0,PI*2);c.fill()},k.root,0,5,-9.88);
    B(2.4,2.4,2,0x8a6a4a,-4,2.1,-7.4);B(2.6,.3,2.2,0x5a3a22,-4,3.4,-7.4,{ns:true});B(.3,2.8,.3,0x4a3422,4.6,2.3,-7);for(let i=0;i<4;i++)M(new THREE.SphereGeometry(1.1-i*.15,10,8),0x3a7a4a,4.6,3.8+i*.6,-7,0x0a2a0a);
    B(16,1.2,.8,0x14141a,0,.6,-1.2);for(let i=0;i<8;i++)B(.7,.5,.4,0x2a2a32,-5.6+i*1.6,1.1,-.9,{ns:true});
    GCROWD(k,{x0:-10,x1:10,z0:1.4,rows:7,gx:.95,gz:1.3,y:0,rise:.35,pal:[0x6a2a3a,0x2a2a3a,0x3a3a5a,0x8a3a2a,0x2a4a3a]});
    const bm=[];for(let i=0;i<4;i++)bm.push(GBEAM(k,-6+i*4,9,-4.6,[0xfff0c8,0xffd890,0xfff0c8,0xa8c8ff][i],9,1.6));
    B(.5,.7,.5,0x3a3a42,-9,.35,-2);B(.4,.4,.4,0x2a2a32,-9,.9,-2);
    k.npc(-1,-5.6,PI,'act',true,34,GKOUT(0x6a2a3a,0x2a1a1a,{jacket:0x6a2a3a}));k.npc(2.2,-6.2,PI,'act',false,29,GKOUT(0xe8d8a8,0xe8d8a8,{skirt:true}));k.npc(-3.4,-5.4,PI*.8,'idle',true,52,GKOUT(0x4a3a2a,0x2a1a1a));
    k.sign('연극 〈겨울 이야기〉',0,10.6,-9.2,8,.7,'#ffe8a0','#4a1018',28);
    k.ticks=k.ticks||[];k.ticks.push((T)=>{bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.5+i)*.12;b.rotation.x=Math.cos(T*.4+i)*.1})});GFIN(k);
  })();
  (function(){   // 영화제 시상식 (대형)
    const k=GK('film_awards',40,28,16,0x4a2a1a,0x14102a,0x2a2a3a,'carpet',{pos:[24,13,24],look:[0,2.4,-4]},{hemi:.85,sun:.3},0x080614);const {B,M,zb}=k;
    B(22,.8,9,0x1a1a22,0,.4,-9);B(22.2,.1,9.2,0xd8b84a,0,.86,-9,{ns:true});B(6,.12,22,0x8a1a2a,0,.06,6,{ns:true});
    B(26,10,.4,0x14102a,0,6,-13.8);canvasPlane(20,8.4,1000,420,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#3a2a0a');g.addColorStop(1,'#14102a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 88px sans-serif';c.textAlign='center';c.fillText('영화제 시상식',cw/2,ch*.3);c.fillStyle='#d8b84a';c.font='bold 40px sans-serif';c.fillText('AWARDS · 최우수 작품상',cw/2,ch*.5);for(let i=0;i<30;i++){c.fillStyle='rgba(255,232,160,.7)';c.fillRect((i*131)%cw,(i*71)%ch,4,4)}},k.root,0,6.4,-13.5);
    B(2.4,5.6,2.4,0x2a2a32,0,3.6,-9);B(1,.7,1,0xffd23f,0,2.6,-9,{ns:true});const st=new THREE.Group();st.position.set(0,5.4,-9);k.root.add(st);const Sb=Bx(st);Sb(.9,1.2,.5,0xffd23f,0,0,0,{ns:true});Sb(.5,.5,.5,0xffd23f,0,.9,0,{ns:true});Sb(.2,.7,.2,0xffd23f,-.55,.3,0,{ns:true});Sb(.2,.7,.2,0xffd23f,.55,.3,0,{ns:true});Sb(.4,.7,.4,0xffd23f,0,-.9,0,{ns:true});glow(.5,.5,.5,0xfff8c0,0,0,.5,st);
    B(1.4,1.6,.8,0x4a3422,-3.6,1.7,-5.4);B(.1,1.2,.1,0x2a2a2a,-3.6,2.9,-5.4,{ns:true});
    for(const x of[-9,9]){GCURTAIN(k,x,-13.2,4,10,0x5a1a2a)}
    GCROWD(k,{x0:-17,x1:-3,z0:-1,rows:7,gx:1,gz:1.5,y:0,rise:.45,pal:[0x14141a,0x2a2a3a,0xf4f4f6,0x8a1a3a,0x2a3a6a]});GCROWD(k,{x0:3,x1:17,z0:-1,rows:7,gx:1,gz:1.5,y:0,rise:.45,pal:[0x14141a,0x2a2a3a,0xf4f4f6,0x8a1a3a,0x2a3a6a]});
    for(let i=0;i<8;i++){const x=i<4?-15+i*3.2:3.4+(i-4)*3.2;for(const dz of[1.4,3.2]){M(new THREE.CylinderGeometry(.9,.9,.08,16),0xf4f4f6,x+.5,.85,dz+4);B(.1,.8,.1,0xcfcfd8,x+.5,.4,dz+4,{ns:true});glow(.1,.2,.1,0xffc84a,x+.5,1.05,dz+4,k.root)}}
    const bm=[];for(let i=0;i<8;i++)bm.push(GBEAM(k,-14+i*4,11,-5,[0xfff0c8,0xffd890,0xfff0c8,0xff6aa8][i%4],14,1.5));
    for(const [x,z] of[[-19,-13],[19,-13]]){B(.4,11,.4,0x3a3a46,x,5.5,z);glow(2,1.2,.2,0xfff4d8,x,10.4,z+.3,k.root)}
    k.npc(.6,-5.4,PI,'wave',true,40,GSTUX());k.npc(-.8,-5.4,PI,'wave',false,36,GKOUT(0xc83a5a,0xc83a5a,{skirt:true}));k.npc(-4,-5.6,PI,'idle',true,52,GSTUX(0x2a2a5a));
    for(let i=0;i<8;i++)k.npc(-3+i*.9,10,PI,'idle',i%2===0,26+i,i%2?GKOUT(0xe8608a,0xe8608a,{skirt:true}):GSTUX());
    GCONF(k,{x:0,z:-2,w:24,d:16,h:15,n:280,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xffffff]});
    k.ticks.push((T)=>{st.rotation.y=T*.6;bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i)*.4;b.rotation.x=Math.cos(T*.5+i)*.3})});GFIN(k);
  })();
  (function(){   // 제작발표회
    const k=GK('press_event',20,13,5.6,0x2a2a3a,0x1a1a2a,0x3a3a4a,'concrete',{pos:[12,8,12],look:[0,1.6,-2.4]},{hemi:.85,sun:.3},0x101018);const {B,M,zb}=k;
    B(14,.6,5,0x1a1a22,0,.3,-4.6);B(15,5,.3,0x14142a,0,3.1,zb+.2);
    canvasPlane(14,4.4,1120,350,(c,cw,ch)=>{c.fillStyle='#14142a';c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText('〈별빛 아래서〉 제작발표회',cw/2,ch*.45);c.fillStyle='#a8c8ff';c.font='bold 30px sans-serif';c.fillText('매주 월·화 밤 10시',cw/2,ch*.65);c.fillStyle='rgba(255,255,255,.18)';c.font='bold 28px sans-serif';for(let r=0;r<2;r++)for(let i=0;i<9;i++)c.fillText('★ DRAMA',20+i*124+(r%2)*60,ch*.16+r*(ch*.78))},k.root,0,3.1,zb+.38);
    B(8,.9,1,0x2a2a32,0,.45,-3);B(8.2,.1,1.2,0xf4f4f6,0,.95,-3,{ns:true});for(let i=0;i<5;i++){const x=-3.2+i*1.6;k.chair(x,-3.9,0xf4f4f6);k.npc(x,-3.9,0,'sit',i%2===0,28+i*4,i%2?GKOUT(0xe8a0a0,0xe8a0a0,{skirt:true}):GSTUX([0x2a2a3a,0x3a2a4a,0x2a3a4a][i%3]));M(new THREE.CylinderGeometry(.03,.03,.4,6),0x2a2a2a,x+.4,1.15,-2.7);B(.4,.2,.04,0xf4f4f6,x,1.2,-2.5,{ns:true})}
    B(14,.4,3,0x2a2a3a,0,.2,2.4);const flash=[];for(let i=0;i<14;i++){const x=-6.4+i*1,z=1.8+(i%3)*.9;B(.5,.7,.6,0x15151c,x,.95,z,{ns:true});B(.34,.34,.6,0x2a2a32,x,1.5,z+.2,{ns:true});flash.push(glow(.3,.3,.1,0xffffff,x,1.5,z+.55,k.root))}
    GCROWD(k,{x0:-8,x1:8,z0:5,rows:4,gx:.95,gz:1.3,y:0,rise:.2,pal:[0x2a2a3a,0x6a2a3a,0x3a5a3a,0x4a3a2a]});
    for(let i=0;i<2;i++){B(.5,3,.5,0x3a3a42,-8+i*16,1.5,-4);glow(1.8,1.4,.3,0xfff4d8,-8+i*16,3.4,-3.6,k.root)}
    k.walk([[-6,-1],[6,-1],[6,.2],[-6,.2]],.6,0,true,30,GKOUT(0x2a2a32,0x2a2a32));k.lamp(0,4.4,0,0xf4f8ff,.9,16);
    k.o.tick=(T)=>{flash.forEach((f,i)=>{f.visible=Math.sin(T*9+i*2.3)>.8});};
  })();
  /* ================== 🎪 곡예사 ================== */
  const TENT=(k,W,D,H,c1,c2)=>{for(let i=0;i<14;i++){const x=-W/2+(i+.5)*W/14;k.B(W/14+.02,H*.9,.2,i%2?c1:c2,x,H*.45+.1,-D/2-.1,{ns:true})}for(let i=0;i<10;i++){const z=-D/2+(i+.5)*D/10;k.B(.2,H*.9,D/10+.02,i%2?c1:c2,-W/2-.1,H*.45+.1,z,{ns:true})}};
  (function(){   // 공중그네 훈련
    const k=GK('aerial_training',20,13,10,0x8a7a5a,0xc8b898,0x6a5a3a,'concrete',{pos:[12,8,13],look:[0,3,-2]},{hemi:.9,sun:.4},0x2a2418);const {B,M,zb}=k;TENT(k,20,13,10,0xc83a3a,0xf4f4f6);
    B(20,.05,13,0x6a5a3a,0,.04,0,{ns:true});B(8,.12,5,0x3a5a8a,0,.5,-1,{ns:true});for(let i=0;i<8;i++)for(let j=0;j<5;j++)B(.96,.02,.96,[0x2a4a7a,0x3a5a8a][(i+j)%2],-3.5+i,.58,-3+j,{ns:true});
    for(const x of[-5.6,5.6]){B(.3,9,.3,0x3a3a42,x,4.5,-3);B(1.4,.2,1.4,0x6a6a72,x,8.6,-3,{ns:true});B(1.2,.15,1.2,0x6a6a72,x,6,-3,{ns:true})}B(12,.14,.14,0x3a3a42,0,9,-3,{ns:true});
    const sw=[];for(let i=0;i<2;i++){const g=new THREE.Group();g.position.set(-2+i*4,9,-3);k.root.add(g);const Bg=Bx(g);Bg(.06,5.6,.06,0xcfcfd8,-.5,-2.8,0,{ns:true});Bg(.06,5.6,.06,0xcfcfd8,.5,-2.8,0,{ns:true});Bg(1.5,.1,.1,0xe8d84a,0,-5.6,0,{ns:true});const fig=new THREE.Group();fig.position.set(0,-6.2,0);g.add(fig);const Fb=Bx(fig);Fb(.5,.9,.34,i?0xc83a5a:0x2a6ac8,0,0,0,{ns:true});Fb(.34,.34,.34,0xeab88f,0,.7,0,{ns:true});Fb(.14,.8,.14,0xeab88f,-.1,1.2,0,{ns:true});Fb(.14,.8,.14,0xeab88f,.1,1.2,0,{ns:true});fig.rotation.z=PI;sw.push(g)}
    B(.1,3,.1,0xcfcfd8,-7,1.5,2);B(.1,.1,2,0xcfcfd8,-7,3,1,{ns:true});for(let i=0;i<9;i++)B(.06,.5,.06,0xcfcfd8,-7,.4+i*.3,2+(i%2)*.1,{ns:true});
    for(let i=0;i<3;i++)B(1.4,.3,1.4,[0xc83a3a,0x3a6ae8,0x3aa86a][i],5+i*1.2,.15,3.6,{ns:true});
    k.lamp(0,8,0,0xfff4e0,1.1,22);
    k.npc(-6.6,-2,PI*.5,'idle',true,46,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));k.npc(5.8,-1.4,-PI*.5,'idle',false,22,ACRO(0xe8608a));k.npc(-5.4,2.6,PI,'idle',true,24,ACRO(0x3a6ae8));
    k.o.tick=(T)=>{sw.forEach((g,i)=>{g.rotation.z=Math.sin(T*1.1+i*PI)*.55})};
  })();
  (function(){   // 줄타기 무대
    const k=GK('tightrope_stage',24,16,11,0x6a5a3a,0xb8a888,0x5a4a2a,'concrete',{pos:[14,9,16],look:[0,4,-2.4]},{hemi:.85,sun:.3},0x1a1408);const {B,M,zb}=k;TENT(k,24,16,11,0x2a4a9a,0xf4d83a);
    B(24,.05,16,0x7a5a3a,0,.04,0,{ns:true});B(14,.1,6,0x2a4a9a,0,.12,-3,{ns:true});
    for(const x of[-8,8]){B(.4,7.6,.4,0x3a3a42,x,3.8,-3);B(1.8,.3,1.8,0x6a6a72,x,7.7,-3,{ns:true});B(.3,.3,.3,0xd8b84a,x,8.1,-3,{ns:true});for(let i=0;i<3;i++)B(.08,7.6,.08,0xcfcfd8,x+(x<0?1:-1)*(1+i*.1),3.8,-3+(i-1)*.5,{ns:true})}
    B(16,.05,.05,0xcfcfd8,0,7.6,-3,{ns:true});B(16,.04,.04,0xc8a888,0,7.5,-3,{ns:true});
    B(15,1.2,.14,0xf4f4f6,0,1,-3,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfd8e8,transparent:true,opacity:.3});
    const walker=new THREE.Group();walker.position.set(-6,7.7,-3);k.root.add(walker);const Wb=Bx(walker);Wb(.5,.9,.3,0xe83a3a,0,.6,0,{ns:true});Wb(.34,.34,.34,0xeab88f,0,1.3,0,{ns:true});Wb(.16,.7,.16,0x2a2a3a,-.12,0,0,{ns:true});Wb(.16,.7,.16,0x2a2a3a,.12,0,0,{ns:true});const pole=Wb(5,.06,.06,0x6a4a2a,0,1,0,{ns:true});
    GCROWD(k,{x0:-10,x1:10,z0:2,rows:6,gx:.95,gz:1.3,y:0,rise:.3,pal:GSPAL});
    B(1.2,1.2,1.2,0xc83a3a,-9,.6,2);B(1.2,.1,1.2,0xf4d83a,-9,1.25,2,{ns:true});M(new THREE.CylinderGeometry(.5,.5,.08,12),0xf4f4f6,-9,1.4,2);
    const bm=[];for(let i=0;i<4;i++)bm.push(GBEAM(k,-7+i*4.6,10,-3,[0xfff0c8,0xff6aa8,0x6ac8ff,0xfff0c8][i],10,1.5));
    for(let i=0;i<12;i++){glow(.25,.25,.25,[0xff4a4a,0xffd23f,0x4ac8ff][i%3],-10+i*1.8,10.4,-5.5,k.root)}
    k.npc(8,1,PI,'idle',true,40,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));
    k.ticks=k.ticks||[];k.ticks.push((T)=>{const p=(T*.12)%1;walker.position.x=-6.8+p*13.6;walker.position.y=7.7+Math.sin(T*3)*.03;pole.rotation.z=Math.sin(T*2)*.15;walker.rotation.z=Math.sin(T*2)*.06;bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i)*.2})});GFIN(k);
  })();
  (function(){   // 곡예 훈련장
    const k=GK('acrobat_gym',20,13,6,0xb8a888,0xe8e0d0,0x8a7a5a,'wood');const {B,M,zb}=k;
    for(let i=0;i<3;i++){const x=-5+i*2.6;B(2,.2,2,0x2a2a32,x,.6,-2);for(const dx of[-.9,.9])for(const dz of[-.9,.9])B(.08,.5,.08,0x6a6a72,x+dx,.35,-2+dz,{ns:true});B(1.8,.05,1.8,0x3a8ac8,x,.72,-2,{ns:true})}
    B(3,.5,2.4,0xe8d84a,4,.25,-3);B(3.2,.1,2.6,0xc83a3a,4,.55,-3,{ns:true});B(.4,3,.4,0x6a6a72,3,1.5,-1);
    for(let i=0;i<2;i++){B(.06,3.8,.06,0xcfcfd8,6+i*1.2,3.9,.4,{ns:true});M(new THREE.TorusGeometry(.34,.04,6,16),0xc8a888,6+i*1.2,2,.4).rotation.y=PI/2}B(3,.1,.1,0x6a6a72,6.6,5.6,.4,{ns:true});
    B(6,.18,.4,0x8a6a3a,-3.4,.7,2.6);B(.14,.7,.14,0x5a3a22,-5.8,.35,2.6,{ns:true});B(.14,.7,.14,0x5a3a22,-1,.35,2.6,{ns:true});
    for(let r=0;r<2;r++)B(5,.3,2,[0x3a7ac8,0xc83a3a][r],-2+r*0,.15,.6+r*.0,{ns:true}).visible=false;
    B(6,.3,3,0x3a7ac8,-3,.15,.4);B(6,.3,3,0xc83a3a,4,.15,3.4);
    B(14,2.6,.1,0xcfe0ee,0,1.6,zb+.05,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe0ee,transparent:true,opacity:.35});
    k.sign('곡예 훈련장 · 안전이 먼저',0,3.8,zb+.1,6,.5,'#fff','#8a2a2a',22);
    for(let i=0;i<3;i++){B(.5,.5,.5,0xf4f4f6,-6+i*.6,.25,-4.2,{ns:true})}
    const jump=new THREE.Group();k.root.add(jump);const Jb=Bx(jump);Jb(.5,.9,.3,0xe83a8a,0,.5,0,{ns:true});Jb(.34,.34,.34,0xeab88f,0,1.2,0,{ns:true});Jb(.14,.7,.14,0xeab88f,-.3,.8,0,{ns:true});Jb(.14,.7,.14,0xeab88f,.3,.8,0,{ns:true});
    k.npc(-2.4,.8,PI,'idle',false,22,ACRO(0x3a6ae8));k.npc(4,-.4,PI,'idle',true,25,ACRO(0xe8a03a));k.npc(0,3.8,PI,'idle',true,44,GKOUT(0xe8e8f0,0x1a2a4a,{cap:0x1a2a4a}));k.npc(5.4,3,-PI*.4,'wave',false,23,ACRO(0xe8608a));
    k.o.tick=(T)=>{jump.position.set(-2.6,.8+Math.abs(Math.sin(T*3))*2.6,-2);jump.rotation.z=Math.sin(T*3)*.4};
  })();
  (function(){   // 거리 곡예
    const k=GK('street_acrobat',20,13,6,0x8a7a6a,0x1a2036,0x3a3a46,'concrete',{pos:[12,7,11.6],look:[0,1.2,-1]},{hemi:.7,sun:.3},0x141a2c);const {B,M,zb}=k;
    B(20,.05,13,0x7a6a5a,0,.04,0,{ns:true});M(new THREE.CylinderGeometry(3.2,3.2,.06,26),0xc8a868,0,.08,0);
    B(.9,.4,.6,0x14141a,-4.2,.2,.4);B(.5,.2,.4,0xf4f4f6,-4.2,.5,.4,{ns:true});for(let i=0;i<6;i++)M(new THREE.CylinderGeometry(.1,.1,.04,8),0xffd23f,-1.4+i*.18,.1,2.4);M(new THREE.CylinderGeometry(.5,.6,.35,14),0x14141a,-.8,.2,2.4);
    const wheel=M(new THREE.CylinderGeometry(.5,.5,.1,16),0x2a2a32,0,.5,0);wheel.rotation.z=PI/2;const ride=new THREE.Group();k.root.add(ride);const Rb=Bx(ride);Rb(.05,.9,.05,0x6a6a72,0,.4,0,{ns:true});Rb(.5,.9,.3,0xe83a3a,0,1.4,0,{ns:true});Rb(.34,.34,.34,0xeab88f,0,2.1,0,{ns:true});Rb(.14,.7,.14,0xe83a3a,-.4,1.8,0,{ns:true});Rb(.14,.7,.14,0xe83a3a,.4,1.8,0,{ns:true});M(new THREE.CylinderGeometry(.46,.46,.1,16),0x2a2a32,0,.46,0).rotation.z=PI/2;
    const clubs=[];for(let i=0;i<5;i++)clubs.push(glow(.1,.5,.1,[0xe83a3a,0xffd23f,0x4ac8ff,0x6aff8a,0xff8aff][i],0,0,0,k.root));
    B(.2,4,.2,0x3a3a46,-8,2,-4.6);B(.2,4,.2,0x3a3a46,8,2,-4.6);const bulbs=[];for(let i=0;i<16;i++)bulbs.push(glow(.2,.2,.2,0xffe08a,-8+i,3.6-Math.sin(i/15*PI)*.4,-4.6,k.root));
    for(let i=0;i<14;i++){const a=PI*(.0+2*i/14);const x=Math.cos(a)*4.6,z=Math.sin(a)*3.4;if(z<-2.6)continue;k.npc(x,z,a+PI,i%3===0?'clap':'cheers',i%2===0,12+i*3,GKOUT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8,0xc8a8e8][i%5],0x3a3a4a))}
    for(const x of[-7,7])B(1.6,.5,.7,0x6a4a2a,x,.25,2);
    k.npc(2.4,.4,PI*.8,'act',true,26,ACRO(0x3a6ae8));
    k.o.tick=(T)=>{const a=T*.9;ride.position.set(Math.cos(a)*1.8,0,Math.sin(a)*1.4);ride.rotation.y=-a+PI/2;wheel.position.set(Math.cos(a)*1.8,.5,Math.sin(a)*1.4);clubs.forEach((c,i)=>{const b=T*4+i*1.26;c.position.set(Math.cos(b)*.9+2.4,1.8+Math.sin(b*1)*.9,.4+Math.sin(b)*.2);c.rotation.z=b});bulbs.forEach((b,i)=>{try{b.material.color.setHex(Math.sin(T*2+i)>0?0xffe08a:0xffc060)}catch(e){}})};
  })();
  (function(){   // 서커스 천막 뒤
    const k=GK('circus_wagons',20,12,5.4,0x7a6a4a,0xc8b898,0x5a4a2a,'concrete',null,{hemi:.75,sun:.3},0x1a1408);const {B,M,zb}=k;TENT(k,20,12,5.4,0x8a2a2a,0xe8d8a8);
    for(let i=0;i<3;i++){const x=-6+i*5.6;B(3.6,1.8,2,[0xc83a3a,0x2a6ac8,0xe8a03a][i],x,1.4,-3.2);B(3.8,.3,2.2,0x6a4a2a,x,2.4,-3.2,{ns:true});for(const dx of[-1.2,1.2])M(new THREE.CylinderGeometry(.6,.6,.2,14),0x3a2a1a,x+dx,.6,-2.1).rotation.x=PI/2;B(.9,.9,.06,0xf4e8c8,x,1.5,-2.15,{ns:true});k.sign(['미용','의상','소품'][i],x,2.1,-2.12,1.6,.34,'#fff','#2a1a1a',16)}
    GRACK(k,2,.4,4,[0xe83a3a,0xffd23f,0x3a6ae8,0xe83a8a,0x3aa86a]);GRACK(k,6.6,.4,2.4,[0xc83a3a,0x2a2a3a]);
    for(let i=0;i<6;i++){M(new THREE.TorusGeometry(.5,.04,6,18),[0xe83a3a,0xffd23f,0x4ac8ff][i%3],-7.6,.6+i*.04,1+i*.08).rotation.x=PI/2}
    for(let i=0;i<3;i++){B(.08,2.4,.08,0x8a5a3a,-5+i*.5,1.2,3.4,{ns:true})}
    for(let i=0;i<5;i++)B(.1,.6,.1,[0xe83a3a,0xffd23f,0x3a6ae8][i%3],-3+i*.4,.3,3.4,{ns:true});
    B(2,.6,2,0x8a2a2a,-2.8,.3,.6);B(1.8,1.4,.1,0xe8dcc0,6.4,2.8,zb+.1,{ns:true});k.sign('오늘의 순서',6.4,3.2,zb+.18,1.6,.3,'#222','#e8dcc0',14);
    k.npc(-2.8,.6,PI,'sit',true,30,ACRO(0xe83a3a));k.npc(0,2,PI*.5,'idle',false,23,ACRO(0x3a6ae8));k.npc(4.4,2.4,PI,'idle',true,48,GKOUT(0x8a2a2a,0x2a1a1a,{jacket:0x8a2a2a,cap:0x2a1a1a}));k.npc(-6.4,.8,PI*.6,'idle',false,25,ACRO(0xe8608a));
    k.lamp(0,4.4,0,0xffe0c8,.9,16);
  })();
  (function(){   // 월드 서커스 갈라 (대형)
    const k=GK('circus_gala',40,28,18,0x8a1a2a,0x2a1018,0x3a2a2a,'carpet',{pos:[24,14,24],look:[0,3,-3]},{hemi:.85,sun:.3},0x100608);const {B,M,zb}=k;TENT(k,40,28,18,0xc83a3a,0xf4f4f6);
    M(new THREE.CylinderGeometry(7,7,.3,40),0xc83a3a,0,.15,-2);M(new THREE.CylinderGeometry(7.4,7.4,.18,40),0xf4d83a,0,.1,-2);M(new THREE.CylinderGeometry(4,4,.34,32),0x2a4a9a,0,.2,-2);
    B(.5,16,.5,0xd8b84a,0,8,-2);for(let i=0;i<10;i++){const a=i/10*PI*2;B(.1,.1,8,0xf4d83a,Math.cos(a)*4,15.5-Math.abs(Math.sin(a))*.0,-2+Math.sin(a)*4,{ns:true}).rotation.y=-a}
    for(const x of[-9,9]){B(.3,11,.3,0x3a3a42,x,5.5,-8);B(1.6,.2,1.6,0x6a6a72,x,10.6,-8,{ns:true})}B(18,.06,.06,0xcfcfd8,0,10.6,-8,{ns:true});
    const sw=[];for(let i=0;i<2;i++){const g=new THREE.Group();g.position.set(-3+i*6,14.6,-2);k.root.add(g);const Bg=Bx(g);Bg(.06,7,.06,0xcfcfd8,-.5,-3.5,0,{ns:true});Bg(.06,7,.06,0xcfcfd8,.5,-3.5,0,{ns:true});Bg(1.5,.1,.1,0xffd23f,0,-7,0,{ns:true});const fig=new THREE.Group();fig.position.set(0,-7.5,0);g.add(fig);const Fb=Bx(fig);Fb(.5,.9,.34,i?0xe83a8a:0x2a6ae8,0,0,0,{ns:true});Fb(.34,.34,.34,0xeab88f,0,.7,0,{ns:true});fig.rotation.z=PI;sw.push(g)}
    const ringF=M(new THREE.TorusGeometry(1.6,.14,8,24),0xff8a2a,6,3,-2,0xff4a0a);const fl=[];for(let i=0;i<8;i++){const a=i/8*PI*2;const m=M(new THREE.ConeGeometry(.3,.9,7),i%2?0xffd23f:0xff6a1a,6+Math.cos(a)*1.6,3+Math.sin(a)*1.6,-2,0xff4a0a,.85);m.userData.a=a;fl.push(m)}
    GCROWD(k,{x0:-18,x1:-8,z0:-8,rows:9,gx:.95,gz:1.4,y:0,rise:.5,pal:GSPAL});GCROWD(k,{x0:8,x1:18,z0:-8,rows:9,gx:.95,gz:1.4,y:0,rise:.5,pal:GSPAL});GCROWD(k,{x0:-8,x1:8,z0:-14,rows:4,gx:.95,gz:1.2,y:2,rise:.7,pal:GSPAL});
    B(20,.4,.4,0xd8b84a,0,12.4,-13.4,{ns:true});k.sign('월드 서커스 갈라',0,13,-13.3,10,1.4,'#ffe8a0','#6a1020',46);
    const bm=[];for(let i=0;i<7;i++)bm.push(GBEAM(k,-12+i*4,14,-2,[0xfff0c8,0xff6aa8,0x6ac8ff,0xffd23f][i%4],16,1.8));
    for(let i=0;i<6;i++)k.npc(-2.5+i*1,-1+(i%2)*1.6,PI*(.9+(i%3)*.1),i%2?'wave':'cheers',i%2===0,22+i,ACRO([0xe83a3a,0x2a6ae8,0xf4d83a,0xe83a8a,0x3aa86a,0x8a3ac8][i]));
    k.npc(0,-5,PI,'wave',true,40,GKOUT(0x8a1a1a,0x14141a,{jacket:0x8a1a1a,cap:0x14141a}));
    GCONF(k,{x:0,z:-2,w:26,d:18,h:16,n:300,pal:[0xff4a6a,0xffd23f,0x4ac8ff,0xffffff,0x6aff8a]});
    k.ticks.push((T)=>{sw.forEach((g,i)=>{g.rotation.z=Math.sin(T*1+i*PI)*.5});ringF.rotation.z=T;fl.forEach(m=>{const s=1+Math.sin(T*9+m.userData.a)*.25;m.scale.set(s,1+Math.sin(T*11+m.userData.a)*.3,s)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i)*.4;b.rotation.x=Math.cos(T*.5+i)*.3})});GFIN(k);
  })();
})();
