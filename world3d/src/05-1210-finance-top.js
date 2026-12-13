/* ===== 금융인 · 회계·세무사 3/4/5단계 전용 장면 (장면마다 구조가 다르다) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x2a4a9a});
  const DRESS=(c)=>GKOUT(c||0xe8608a,c||0xe8608a,{skirt:true});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em,op);
  const wreath=(k,x,z,label,ry)=>{const{B,M}=k;const g=grp(k,x,0,z);if(ry)g.rotation.y=ry;const b=Bx(g);b(.14,2.2,.14,0x6a5a3a,0,1.1,0);const fl=[0xf4f4f4,0xe8608a,0xf4d83a,0xe8403a,0x3aa86a];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.38,8,6),new THREE.MeshLambertMaterial({color:fl[i%5]}));m.position.set(((i%3)-1)*.45,2.5+Math.floor(i/3)*.4,.05*(i%2));g.add(m)}b(.7,1.5,.06,0xf4f4f6,0,1.5,.3,{ns:true});const s=k.sign(label||'祝',0,1.5,.34,.6,1.3,'#2a1a1a','#f4f4f6',14);g.add(s);return g};

  /* ===== 💰 3단계 금융인(팀장): 마천루 유리 회의실 — 야경 속 계약 체결 ===== */
  (function(){
    const k=init(GK('fin_deal',24,16,7,0x2a2a34,0x10182a,0x0a1020,'carpet',{pos:[14,6.5,12],look:[0,2.2,-3.4]},{hemi:.6,sun:.25},0x0a1226));const{B,M,zb}=k;
    B(22,5.8,.12,0x081428,0,3.6,zb+.2,{ns:true});
    const lights=[];for(let i=0;i<70;i++){const x=-10.4+(i*7.3%20.8),h=.3+((i*5)%6)*.35;lights.push(G(.14,.14,.04,[0xffe8a0,0xffffff,0xff9a6a,0x8ad0ff][i%4],x,1+((i*13)%48)/10,zb+.3,k.root))}
    for(let i=0;i<14;i++){const h=1.4+((i*5)%5)*.7;G(1.2,h,.04,0x0e1a34,-10+i*1.5,.8+h/2,zb+.27,k.root)}
    const moon=cyl(k,.7,.7,.06,0xf4f0d8,8.5,5.6,zb+.3,0x6a6a50);moon.rotation.x=PI/2;
    for(let i=0;i<9;i++)B(.08,5.8,.1,0x2a3a5a,-10.5+i*2.6,3.6,zb+.34,{ns:true});
    k.sign('DEAL CLOSED',0,6.3,zb+.4,6,.8,'#ffe27a','rgba(0,0,0,0)',40);const dc=k.root.children[k.root.children.length-1];
    B(11,.14,2.6,0x1a1a22,0,.9,-1.4);for(const x of[-4.5,0,4.5])B(.3,.9,1.6,0x2a2a32,x,.45,-1.4,{ns:true});
    for(const x of[-3,0,3])G(.9,.04,.7,0xf4f4f4,x,1,-1.8,k.root);
    const pen=G(.5,.04,.04,0xd8b84a,.1,1.05,-.9,k.root);B(1,.04,.7,0xf4f0e0,0,1,-.9,{ns:true});
    const bottle=cyl(k,.12,.16,.7,0x1a3a1a,-.6,1.3,-1.4);const foam=[];for(let i=0;i<10;i++)foam.push(G(.08,.08,.08,0xffffff,-.6,1.7,-1.4,k.root));
    for(const x of[-2.2,-1.6,1.6,2.2]){cyl(k,.1,.06,.3,0xe8f0f4,x,1.2,-1.1,0,.6)}
    for(const x of[-4.4,-2.2,0,2.2,4.4]){k.chair(x,-3.2,0x2a2a3a);k.npc(x,-3.2,0,'sit',x!==2.2,34+Math.abs(x)*3,x===2.2?DRESS(0xe8608a):SUIT(0x2a2a3a,PAL[Math.abs(x*5|0)%8]))}
    k.npc(-1.8,1.1,PI,'cheers',true,42,SUIT(0x14142a,0xc83a3a));k.npc(.2,1.2,PI,'cheers',false,36,DRESS(0x3a6ae8));k.npc(2.2,1.1,PI,'cheers',true,45,SUIT(0x3a3a4a,0xd8b84a));
    k.npc(-.8,-5.6,PI/2,'wave',true,50,SUIT(0x14142a,0xc83a3a));k.npc(.8,-5.6,-PI/2,'wave',true,52,SUIT(0x2a2a3a,0x2a4a9a));
    for(const x of[-3,3]){const l=grp(k,x,6.2,-1.4);Bx(l)(.05,.8,.05,0x6a6a72,0,.4,0);G(1.2,.1,1.2,0xffe8c0,x,5.8,-1.4,k.root);k.lamp(x,5.4,-1.4,0xffe0b0,.7,10)}
    k.plant(-10.5,2,2);k.plant(10.5,2,2);k.lamp(0,3,2,0x6a8aff,.5,16);
    k.ticks.push((T)=>{lights.forEach((l,i)=>{l.visible=Math.sin(T*(1+i%5*.3)+i*2.1)>-.6});foam.forEach((f,i)=>{const u=((T*.8+i*.11)%1);f.position.set(-.6+Math.sin(i*5+T*3)*.14*u,1.7+u*1.4,-1.4);f.scale.setScalar(1-u*.6)});pen.position.x=.1+Math.sin(T*4)*.2;dc.visible=Math.sin(T*3)>-.3});
    GFIN(k);
  })();

  /* ===== 📈 4단계 금융인(본부장): 거래소 트레이딩 피트 — 상장 첫날 ===== */
  (function(){
    const k=init(GK('fin_ipo',36,26,12,0x2a2a38,0x10182a,0x0a1020,'carpet',{pos:[21,13,23],look:[0,3.4,-5]},{hemi:.7,sun:.3},0x080c18));const{B,M,zb}=k;
    const tick=(str,y,z,ry,x)=>{const cp=canvasPlane(34,1.1,1700,55,(c,w,h)=>{c.fillStyle='#050a14';c.fillRect(0,0,w,h);c.font='bold 34px sans-serif';c.textBaseline='middle';const s='○○전자 ▲3.2%   ○○바이오 ▲5.1%   ○○건설 ▼0.8%   신규상장 ○○ ▲30.0%   ○○은행 ▲1.4%   ';c.fillStyle='#ff5a5a';c.fillText(s,10,h/2);c.fillStyle='#5aa0ff';c.fillText(s,w/2+10,h/2)},k.root,x||0,y,z,ry);cp.material.map.wrapS=THREE.RepeatWrapping;return cp};
    const t1=tick('',8.2,zb+.4,0);
    B(30,6,.2,0x080a12,0,4.6,zb+.2,{ns:true});
    canvasPlane(28,5.4,1400,270,(c,w,h)=>{c.fillStyle='#08101c';c.fillRect(0,0,w,h);c.strokeStyle='#ff4a4a';c.lineWidth=7;c.beginPath();c.moveTo(40,240);for(let i=1;i<=36;i++)c.lineTo(40+i*34,240-i*5.2-((i*37)%26));c.stroke();c.fillStyle='#ffe8a0';c.font='bold 56px sans-serif';c.fillText('신규 상장 첫날',900,80);c.fillStyle='#ff6a6a';c.font='bold 44px sans-serif';c.fillText('시초가 대비 +30% 상한가',900,150)},k.root,0,4.6,zb+.34);
    B(15,.3,15,0x3a3a4a,0,.15,-1);B(15.4,.12,15.4,0xd8b84a,0,.34,-1,{ns:true});B(9,.14,9,0x1a1a26,0,.38,-1,{ns:true});
    const sheets=[];for(let i=0;i<46;i++)sheets.push(G(.3,.02,.4,0xffffff,0,0,0,k.root));
    const N=16;for(let i=0;i<N;i++){const a=i/N*PI*2,x=Math.cos(a)*5.6,z=-1+Math.sin(a)*5.6;k.npc(x,z,face(x,z,0,-1),i%2?'cheers':'wave',i%3!==0,26+i*2,i%2?SUIT(PAL[i%8]===0xf4f4f6?0x3a3a4a:0x2a2a3a,PAL[i%8]):GKOUT(PAL[i%8],0x2a2a3a,{jacket:PAL[i%8]}))}
    for(let i=0;i<5;i++){const a=i/5*PI*2,x=Math.cos(a)*2.4,z=-1+Math.sin(a)*2.4;k.npc(x,z,face(x,z,0,-1),'idle',i%2===0,34+i*3,SUIT(0x2a2a3a,0xd8b84a))}
    B(.5,3.6,.5,0x3a3a4a,0,2.2,-1);canvasPlane(3,1.4,300,140,(c,w,h)=>{c.fillStyle='#08101c';c.fillRect(0,0,w,h);c.fillStyle='#ff5a5a';c.font='bold 60px sans-serif';c.textAlign='center';c.fillText('▲ 30%',w/2,95)},k.root,0,4.3,-.7);
    B(8,.4,5,0x4a3a2a,13,3.2,-8);for(const x of[9.2,16.8])B(.2,1,5,0x8a6a3a,x,3.9,-8,{ns:true});B(8,1,.2,0x8a6a3a,13,3.9,-5.6,{ns:true});for(const x of[10,16])B(.4,3.2,.4,0x4a3a2a,x,1.6,-8);
    B(.2,.2,3,0x2a2a2a,13,7.4,-8,{ns:true});for(const x of[11.4,14.6])B(.2,4,.2,0x6a5a3a,x,5.4,-8,{ns:true});
    const bell=grp(k,13,6.4,-8);const bb=Bx(bell);bb(.14,1,.14,0x6a5a3a,0,.4,0,{ns:true});bb(1.5,1.3,1.5,0xd8b84a,0,-.4,0,{ns:true});bb(.3,.3,.3,0xf4e0a0,0,-1.1,0,{ns:true});
    k.npc(12,-6.4,0,'wave',true,52,SUIT(0x14142a,0xc83a3a));k.npc(14,-6.4,0,'cheers',false,42,DRESS(0xe8608a));k.npc(13,-6.6,0,'cheers',true,47,SUIT(0x3a3a4a));
    k.sign('상장 기념 타종',13,7.9,-5.5,5,.8,'#ffe27a','#1a2238',28);
    k.lamp(0,9,0,0xfff0d8,1,34);
    k.ticks.push((T)=>{t1.material.map.offset.x=(T*.018)%.5;bell.rotation.z=Math.sin(T*3.2)*.4;sheets.forEach((s,i)=>{const u=((T*.35+i*.137)%1),a=i*2.4,r=1+((i*7)%9)*.55;s.position.set(Math.cos(a)*r,10-u*9.2,-1+Math.sin(a)*r);s.rotation.set(u*9+i,u*7,u*5)})});
    GFIN(k);
  })();

  /* ===== 👑 5단계 금융그룹 CEO: 최상층 집무실 — 꽃다발을 든 임직원 행렬 ===== */
  (function(){
    const k=init(GK('fin_ceo',34,22,9,0x6a4a2a,0x1a2236,0x14182a,'wood',{pos:[19,9,17],look:[0,2.4,-4]},{hemi:.85,sun:.5},0x0e1426));const{B,M,zb}=k;
    canvasPlane(30,7,1200,280,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a6a');g.addColorStop(.6,'#e8905a');g.addColorStop(1,'#f4c880');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#1a1a30';for(let i=0;i<46;i++){const bh=40+((i*37)%110);c.fillRect(i*26,h-bh,20,bh)}},k.root,0,4.2,zb+.18);
    const sun=cyl(k,1.1,1.1,.06,0xfff0b0,-6,2.2,zb+.2,0xa88a30);sun.rotation.x=PI/2;
    for(let i=0;i<11;i++)B(.12,7,.14,0x2a2a38,-14+i*2.8,3.8,zb+.26,{ns:true});B(30,.14,.14,0x2a2a38,0,2.4,zb+.26,{ns:true});
    B(5.6,1,2.2,0x3a2412,0,.5,-5.2);B(6,.12,2.4,0x14100a,0,1.06,-5.2,{ns:true});B(.1,.1,.1,0,0,0,0);k.sign('CEO',0,.9,-4.06,2.2,.5,'#ffe27a','#14100a',22);
    k.chair(0,-6.6,0x14102a);
    const ch=grp(k,0,0,0);
    k.npc(0,-6.2,0,'wave',false,48,GKOUT(0xe8d8c0,0x1a1a2a,{jacket:0x14142a,tie:0xd8b84a}));
    for(let i=0;i<4;i++)M(new THREE.SphereGeometry(.34,8,6),PAL[(i+4)%8],-.5+i*.34,1.9+(i%2)*.12,-4.6);
    B(8,.05,8,0x8a1a2a,0,.03,.5,{ns:true});B(8.4,.04,8.4,0xd8b84a,0,.02,.5,{ns:true});
    const paths=[[[11,7],[2,3],[0,-3],[0,-3.1],[11,7]],[[9,8],[1.2,3.2],[.4,-3],[.4,-3.1],[9,8]],[[12,5],[-1,3],[-.6,-3],[-.6,-3.1],[12,5]],[[-11,6],[-2,3.4],[-.2,-3],[-.2,-3.1],[-11,6]],[[-9,8],[-1.5,3.2],[.2,-3],[.2,-3.1],[-9,8]]];
    paths.forEach((p,i)=>{k.walk(p,.55+i*.04,0,i%2===0,26+i*5,i%2?DRESS(PAL[(i+2)%8]):SUIT(0x2a2a3a,PAL[i%8]))});
    for(let i=0;i<6;i++){wreath(k,-15.4,-8+i*2.8,['祝 취임','祝 영전','祝 번영','祝 CEO','祝 취임','祝 영전'][i],PI/2);wreath(k,15.4,-8+i*2.8,['祝 취임','祝 번영','祝 영전','祝 CEO','祝 취임','祝 번영'][i],-PI/2)}
    k.sign('그룹 CEO 취임을 축하합니다',0,7.6,zb+.4,14,1.1,'#ffe27a','#14234a',46);
    for(const x of[-6,6])k.shelf(x,-9,4,2.6,3);
    for(let i=0;i<5;i++)G(.12,.12,.12,0xffe8b0,-2+i,8.2,-2,k.root);const lc=k.lamp(0,8,-2,0xffe8c0,1.1,24);
    k.ticks.push((T)=>{sun.position.y=2.2+Math.min(T%40,40)/40*2.2})
    GFIN(k);
  })();

  /* ===== 🧾 3단계 회계사(매니저): 물류창고 재고 실사 현장 ===== */
  (function(){
    const k=init(GK('acc_review',30,20,8,0x8a8a8a,0xcfd4dc,0xe8c83a,'concrete',{pos:[17,10,15],look:[0,1.4,-3]},{hemi:.95,sun:.5},0xd0d4dc));const{B,M,zb}=k;
    for(let r=0;r<3;r++){const z=-7+r*3.6;for(const x of[-9,-3,3,9]){B(4.6,.1,1.2,0x3a5aa8,x,.15,z);for(let l=0;l<4;l++)B(4.6,.1,1.2,0x3a5aa8,x,.9+l*1.2,z,{ns:true});for(const dx of[-2.2,2.2])B(.12,4.8,1.2,0x3a5aa8,x+dx,2.4,z,{ns:true});for(let l=0;l<4;l++)for(let i=0;i<5;i++)B(.7,.7,.9,[0xb88a4a,0xa8784a,0xc89a5a,0x9a6a3a][(i+l+r)%4],x-1.8+i*.9,1.3+l*1.2,z,{ns:true})}}
    k.sign('A동 · 재고자산 실사',0,6.8,zb+.2,9,.9,'#fff','#24402c',34);
    B(3,.1,1.4,0x8a8a8a,-8,1,3.5);B(.1,1,.1,0x4a4a4a,-9.4,.5,3.5,{ns:true});B(.1,1,.1,0x4a4a4a,-6.6,.5,3.5,{ns:true});B(.7,.04,.5,0x2a2a32,-8,1.08,3.5,{ns:true});G(.6,.4,.04,0x6ad0ff,-8,1.4,3.3,k.root);B(.4,.04,.3,0xf4f4f4,-7.3,1.08,3.6,{ns:true});
    k.npc(-8,4.6,PI,'sit',false,29,DRESS(0x3a8a5a));k.chair(-8,4.6,0x3a8a5a);
    const fl=grp(k,0,0,2.4);const fb=Bx(fl);fb(2.6,.5,1.4,0xe8a81a,0,.7,0,{ns:true});fb(.2,2.4,.2,0x4a4a4a,1.4,1.4,0,{ns:true});fb(.2,.1,1.8,0x6a6a72,1.9,.5,0,{ns:true});fb(.2,.1,1.8,0x6a6a72,1.9,.5,0,{ns:true});fb(1.4,.2,1.4,0x8a6a3a,2.3,.4,0,{ns:true});fb(1,.9,1,0xb88a4a,2.3,.95,0,{ns:true});for(const dx of[-.9,.9])for(const dz of[-.6,.6])fb(.5,.5,.2,0x1a1a1a,dx,.25,dz,{ns:true});
    k.walk([[-12,-8.9],[12,-8.9],[12,-8.2],[-12,-8.2]],.7,0,true,36,GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0x3a8a5a,tie:0xd8b84a}));
    k.walk([[11,-1.6],[-11,-1.6],[-11,-1],[11,-1]],.6,0,false,28,DRESS(0x6ab88a));k.walk([[-10,-5.3],[10,-5.3],[10,-4.8],[-10,-4.8]],.55,0,true,31,SUIT(0x2a2a3a,0x3a8a5a));
    k.npc(5,.4,PI*.8,'wave',true,41,SUIT(0x2a2a3a,0x3a8a5a));k.npc(6.6,.7,PI*1.2,'idle',false,30,DRESS(0x6ab88a));
    for(let i=0;i<4;i++)B(.5,.4,.5,0xb88a4a,9+i*.6,.2,3.6,{ns:true});
    const sc=G(.1,.1,.04,0x3aff8a,7,1.6,-6.4,k.root);
    k.lamp(0,6.5,0,0xfff8e8,1.1,30);for(let i=0;i<4;i++)G(2.2,.12,.5,0xfff4d0,-10+i*6.6,7.4,-3,k.root);
    k.ticks.push((T)=>{fl.position.x=Math.sin(T*.35)*9;fl.rotation.y=Math.cos(T*.35)>0?0:PI});
    GFIN(k);
  })();

  /* ===== 🥂 4단계 회계사(파트너): 대리석 로비 — 샴페인 타워 칵테일 리셉션 ===== */
  (function(){
    const k=init(GK('acc_partner',30,20,9,0xe8e4dc,0x1a2a24,0x24402c,'concrete',{pos:[17,10,16],look:[0,2.2,-3.4]},{hemi:.9,sun:.45},0x10201a));const{B,M,zb}=k;
    B(24,6.6,.3,0x24342c,0,3.6,zb+.2);
    for(let r=0;r<5;r++)for(let c=0;c<9;c++){const x=-9.6+c*2.4,y=1.2+r*1.05;const isNew=r===2&&c===4;G(1.8,.5,.04,isNew?0xfff0a0:0xd8b84a,x,y,zb+.38,k.root)}
    k.sign('신임 파트너',0,3.75,zb+.45,1.7,.4,'#4a3008','#fff0a0',14);
    k.sign('파트너 선임을 축하합니다',0,7.5,zb+.3,13,1.1,'#ffe27a','#24402c',46);
    for(const x of[-12,-6,6,12])cyl(k,.6,.6,8.4,0xe8e0d8,x,4.2,-4);
    const tx=0,tz=-2;B(3.6,.14,3.6,0xf4f0e8,tx,.95,tz);cyl(k,.2,.2,.9,0x8a8a94,tx,.45,tz);
    const tiers=[[4,1.05],[3,1.7],[2,2.35]];const gl=[];tiers.forEach(([n,y])=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){const m=cyl(k,.18,.1,.34,0xe8f4f8,tx+(i-(n-1)/2)*.5,y,tz+(j-(n-1)/2)*.5,0,.7);gl.push(m)}});cyl(k,.14,.08,.3,0xe8f4f8,tx,2.75,tz,0,.7);
    const pour=G(.05,1.4,.05,0xffe8a0,tx,3.5,tz,k.root);
    k.npc(tx-1.4,tz+1.4,face(tx-1.4,tz+1.4,tx,tz),'wave',false,44,GKOUT(0xe8f0e8,0x1a2a1a,{jacket:0x1a3a2a,tie:0xd8b84a}));k.npc(tx+1.6,tz+1.3,face(tx+1.6,tz+1.3,tx,tz),'cheers',true,52,SUIT(0x14142a,0xc83a3a));
    const sp=[[-9,0],[-7,2],[-5.5,-1],[5.5,0],[7,2.4],[9,-.6],[-8,-3.5],[8,-3.4],[-3.2,2.6],[3.4,2.8],[0,4]];sp.forEach((p,i)=>{k.npc(p[0],p[1],face(p[0],p[1],tx,tz),i%3===0?'cheers':'idle',i%2===0,32+i*2,i%2?DRESS(PAL[i%8]):SUIT(0x2a2a3a,PAL[i%8]))});
    for(const p of[[-10,-1],[-6.2,1.4],[6.4,1.6],[9.6,0]]){B(1,.9,.7,0xf4f0e8,p[0],.45,p[1]+1)}
    k.walk([[-11,4.5],[11,4.5],[11,5.3],[-11,5.3]],.6,0,true,26,GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x14141a}));k.walk([[11,3.4],[-11,3.4],[-11,2.9],[11,2.9]],.55,0,false,24,GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a}));
    for(const x of[-5,5]){G(2.4,.4,2.4,0xffe8c0,x,8.4,-1,k.root);k.lamp(x,8,-1,0xffe0b0,.7,14)}
    k.lamp(0,3.4,-2,0xffe8b0,.9,10);
    k.ticks.push((T)=>{pour.visible=Math.sin(T*6)>-.3;pour.scale.y=.8+Math.abs(Math.sin(T*2))*.4;gl.forEach((g,i)=>g.material.emissive&&g.material.emissive.setHex(Math.sin(T*3+i)>.85?0x6a5a20:0))});
    GFIN(k);
  })();

  /* ===== 👑 5단계 회계법인 대표: 박수 터널 + 금고문 취임 입장 ===== */
  (function(){
    const k=init(GK('acc_ceo',34,22,9,0x2a3a34,0x10241a,0x1a3a2a,'carpet',{pos:[10,9,17],look:[0,2,-3]},{hemi:.8,sun:.35},0x08140e));const{B,M,zb}=k;
    B(4,.06,22,0x8a1a2a,0,.04,0,{ns:true});B(4.3,.04,22,0xd8b84a,0,.02,0,{ns:true});
    for(let i=0;i<10;i++){const z=4.4-i*1.6;k.npc(-2.5,z,PI/2,'cheers',i%2===0,24+i*3,i%2?DRESS(PAL[i%8]):SUIT(0x2a2a3a,PAL[i%8]));k.npc(2.5,z,-PI/2,'cheers',i%2===1,26+i*2,i%2?SUIT(0x2a2a3a,PAL[(i+3)%8]):DRESS(PAL[(i+3)%8]))}
    for(const z of[3.6,-.8,-5]){B(.2,3.4,.3,0xf4f4f6,-3.3,1.7,z,{ns:true});B(.2,3.4,.3,0xf4f4f6,3.3,1.7,z,{ns:true});for(let i=0;i<9;i++){const a=i/8*PI,x=Math.cos(a)*3.3;M(new THREE.SphereGeometry(.34,8,6),PAL[(i+Math.floor(z))&7],x,3.4+Math.sin(a)*1.4,z)}}
    const door=grp(k,-3.2,0,zb+.8);B(7.4,6.4,.5,0x3a3a42,0,3.4,zb+.55);B(5.6,5,.2,0xf4d884,0,3.2,zb+.4,{ns:true});const dg=grp(k,-3.2,0,zb+1);const dd=Bx(dg);
    const vd=grp(k,-2.7,3.2,zb+1.1);const vb=Bx(vd);const disk=cyl(k,2.6,2.6,.5,0x6a6a74,2.7,0,0);disk.rotation.x=PI/2;vd.add(disk);disk.position.set(2.7,0,0);for(let i=0;i<6;i++){const a=i/6*PI;vb(.2,5,.12,0xcfcfd8,2.7+Math.cos(a)*0,0,.3,{ns:true}).rotation.z=a}
    const wh=cyl(k,.5,.5,.2,0xd8b84a,2.7,0,.4);wh.rotation.x=PI/2;vd.add(wh);wh.position.set(2.7,0,.4);
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)G(.8,.3,.4,0xffd23f,-3+i*.9,.3+j*.34,zb+.75,k.root);
    k.sign('회계법인 대표 취임',0,7.6,zb+.4,13,1.1,'#ffe27a','#14402a',46);
    k.walk([[0,7],[0,-5.5],[0,-5.6],[0,7]],.9,0,false,48,GKOUT(0xe8f0e8,0x1a2a1a,{jacket:0x1a3a2a,tie:0xd8b84a}));
    for(const x of[-9,9])for(let i=0;i<3;i++)wreath(k,x,-6+i*3.4,['祝 대표 취임','祝 영전','祝 번창'][i],x<0?PI/2:-PI/2);
    for(const x of[-5,5])k.flag(x,-6,['#fff','#2a4a9a'][x>0?1:0],['#c83a3a','#f4e8a8'][x>0?1:0],4);
    GCONF(k,{x:0,z:0,w:6,d:18,h:8,n:160,pal:[0xffd23f,0xffffff,0x6aff8a,0xe8608a]});
    k.lamp(0,6.5,0,0xfff0d0,1,26);
    k.ticks.push((T)=>{const o=(Math.sin(T*.5)+1)/2;vd.rotation.y=-o*1.3;wh.rotation.z=T*2});
    GFIN(k);
  })();
})();
