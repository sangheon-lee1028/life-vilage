/* ===== 소믈리에 장면 6개: 와인 공부(1) · 레스토랑 서빙(1~2) · 세계 대회 결승(4~5) · 지하 대형 저장고(4~5) · 포도 수확 축제(4~5) · 내 와이너리 오픈(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SOM=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x8a1a2a});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const bottle=(k,x,y,z,c)=>{k.M(new THREE.CylinderGeometry(.1,.11,.42,10),c||0x2a1a14,x,y+.21,z);k.M(new THREE.CylinderGeometry(.04,.06,.16,8),c||0x2a1a14,x,y+.5,z);G(.12,.1,.02,0xf4ecd8,x,y+.22,z+.1,k.root)};
  const glass=(k,x,y,z,wine)=>{k.M(new THREE.CylinderGeometry(.09,.05,.16,10),0xe8f4f8,x,y+.25,z,0,.5);k.M(new THREE.CylinderGeometry(.015,.015,.16,6),0xe8f4f8,x,y+.08,z,0,.6);if(wine!==false)k.M(new THREE.CylinderGeometry(.075,.05,.07,10),wine||0x8a1a2a,x,y+.21,z)};
  const barrel=(k,x,z,ry,s)=>{s=s||1;const b=k.M(new THREE.CylinderGeometry(.55*s,.55*s,1.2*s,14),0x8a5a2a,x,.6*s,z);b.rotation.z=PI/2;if(ry)b.rotation.y=ry;for(const dx of[-.4,0,.4]){const h=k.M(new THREE.TorusGeometry(.56*s,.03,6,16),0x3a3a3a,x+dx*s,.6*s,z);h.rotation.y=PI/2+(ry||0)}return b};

  /* ===== 📚 1단계 전용: 와인 공부 — 산지 지도, 향 키트, 시음 노트 ===== */
  (function(){
    const k=init(GK('som_study',16,12,5,0xa87a52,0xf0e6d4,0x6a3a22,'wood',{pos:[7.5,5,7],look:[0,1.2,-1.6]},{hemi:.9,sun:.45},0xf0e6d4));const{B,M,zb}=k;
    canvasPlane(5,3,500,300,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.fillStyle='#c8e0b0';c.beginPath();c.moveTo(80,40);c.lineTo(300,30);c.lineTo(380,120);c.lineTo(330,260);c.lineTo(160,270);c.lineTo(60,160);c.fill();const r=[['보르도',120,200,'#8a1a2a'],['부르고뉴',260,140,'#a83a4a'],['샹파뉴',240,70,'#d8c870'],['론',250,220,'#6a1a2a'],['루아르',140,110,'#c8b060']];r.forEach(([n,x,y,col])=>{c.fillStyle=col;c.beginPath();c.arc(x,y,16,0,PI*2);c.fill();c.fillStyle='#2a1a14';c.font='bold 18px sans-serif';c.fillText(n,x+20,y+6)});c.font='bold 26px sans-serif';c.fillText('프랑스 와인 산지',20,30)},k.root,-2,3,zb+.2);
    B(4,.1,1.6,0x8a6a4a,0,.8,-2.6);for(const dx of[-1.8,1.8])B(.1,.8,1.4,0x5a3a22,dx,.4,-2.6,{ns:true});
    for(let i=0;i<4;i++)B(.5,.08+i*.03,.7,[0x8a1a2a,0x2a4a8a,0x3a6a3a,0xd8b84a][i],-1.4,.88+i*.1,-2.6,{ns:true});
    B(1.2,.04,.8,0xf4f0e4,.2,.86,-2.4,{ns:true});const pen=G(.04,.04,.36,0x14141a,.4,.92,-2.3,k.root);
    B(1.2,.2,.8,0x3a2a1a,1.4,.95,-2.8);for(let i=0;i<12;i++)k.M(new THREE.CylinderGeometry(.05,.05,.16,8),[0xd8b84a,0x8a1a2a,0x6a9a3a][i%3],.9+(i%6)*.2,1.12,-2.95+Math.floor(i/6)*.3);
    glass(k,-.4,.85,-2.2);glass(k,-.1,.85,-2.3,0xe8d890);bottle(k,.9,.85,-2.1,0x2a3a1a);
    k.chair(0,-1.4,0x6a3a22);k.npc(0,-1.4,PI,'study',false,22,GKOUT(0xe8d8c8,0x2a2a32));
    k.shelf(5,zb+.4,3,2.6,4);k.lamp(0,3,-2,0xffe0b0,1,10);
    k.ticks.push((T)=>{pen.position.x=.4+Math.sin(T*5)*.15});
    GFIN(k);
  })();

  /* ===== 🍽️ 1~2단계: 레스토랑 와인 서빙 — 테이블 옆에서 디캔팅 ===== */
  (function(){
    const k=init(GK('som_service',18,13,5,0x5a3a2a,0x2a1e1a,0xb8944a,'carpet',{pos:[8.5,5,7.5],look:[0,1.2,-1.6]},{hemi:.6,sun:.3},0x140e0a,{x:0,y:0,z:3.4,yaw:PI}));const{B,M,zb}=k;
    for(const [x,z] of[[-3,-2],[3,-2],[0,2]]){k.M(new THREE.CylinderGeometry(.9,.9,.06,18),0xf4f4f6,x,.82,z);k.M(new THREE.CylinderGeometry(.1,.1,.8,8),0x2a2a2a,x,.4,z);glow(.06,.2,.06,0xffc86a,x,1.0,z,k.root);glass(k,x-.35,.85,z+.2);glass(k,x+.35,.85,z-.2)}
    [[-4,-2,PI/2],[-2,-2,-PI/2],[2,-2,PI/2],[4,-2,-PI/2],[-1,2,PI/2],[1,2,-PI/2]].forEach(([x,z,y],i)=>{k.chair(x,z,0x6a1a2a);k.npc(x,z,y,'sit',i%2===0,30+i*5,i%2?DRESS(PAL[i%8]):SUIT(0x2a2a3a,PAL[i%8]))});
    k.npc(-3,-3.2,0,'idle',true,24,SOM());const dec=k.M(new THREE.SphereGeometry(.22,12,10),0xe8f4f8,-2.5,1.35,-3,0,.5);bottle(k,-3.4,.9,-3.05,0x2a1a14);
    const pour=G(.03,.4,.03,0x8a1a2a,-2.6,1.6,-3,k.root);
    k.shelf(0,zb+.4,6,2.8,5);k.sign('Restaurant · Wine List',0,3.8,zb+.2,4,.5,'#d8b84a','#1a120e',22);
    for(let i=0;i<4;i++)G(.4,.3,.4,0xffd8a0,-6+i*4,4.4,0,k.root);k.lamp(0,3,0,0xffc890,1,14);
    k.ticks.push((T)=>{pour.visible=Math.sin(T*1.4)>0;dec.rotation.y=T});
    GFIN(k);
  })();

  /* ===== 🏆 4~5단계: 세계 소믈리에 대회 결승 — 블라인드 테이스팅, 거대 화면, 국기 ===== */
  (function(){
    const k=init(GK('som_contest',42,30,14,0x2a1a1e,0x14080c,0xd8b84a,'carpet',{pos:[23,12,22],look:[0,2.4,-5]},{hemi:.7,sun:.3},0x08040a));const{B,M,zb}=k;
    B(30,9,.3,0x08040a,0,6,zb+.3,{ns:true});canvasPlane(29,8.6,1450,430,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#3a0a14');g.addColorStop(1,'#1a0a1a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 80px serif';c.textAlign='center';c.fillText('BEST SOMMELIER OF THE WORLD',w/2,110);c.fillStyle='#fff';c.font='bold 54px serif';c.fillText('FINAL · BLIND TASTING',w/2,190);c.fillStyle='#f4ecd8';c.font='44px serif';c.fillText('"부르고뉴, 피노 누아, 2015년산 — 본 로마네"',w/2,300);c.fillStyle='#ffe27a';c.fillText('정답 ✓',w/2,380)},k.root,0,6,zb+.48);
    B(16,1.2,6,0x3a1a1e,0,.6,-7);B(8,.1,1.4,0xf4f4f6,0,1.6,-6.4);for(let i=0;i<6;i++){glass(k,-2.5+i,1.25,-6.4,[0x8a1a2a,0xe8d890,0x6a1a2a,0xd8a8a0,0x5a0a1a,0xf4e8b0][i]);B(.24,.4,.24,0x14141a,-2.5+i,1.85,-6.9,{ns:true})}
    const me=lift(k.npc(0,-5.4,PI,'idle',true,38,SOM()),1.2);const sw=G(.04,.3,.04,0xe8f4f8,.3,2.7,-5.2,k.root);
    for(let i=0;i<5;i++){k.chair(-6+i*3,-2,0x14141a);k.npc(-6+i*3,-2,PI,'sit',i%2===0,48+i*3,SUIT(0x14141a,0xd8b84a))}B(16,.9,1,0xf4f4f6,0,.45,-2.8);
    const fl=['#c83a3a','#2a4a9a','#f4d83a','#3aa86a','#e88a3a','#8a3ac8'];for(let i=0;i<6;i++){const x=-15+i*6;B(.06,4,.06,0xcfcfd4,x,2,-9,{ns:true});G(1.2,.8,.04,parseInt(fl[i].slice(1),16),x+.65,3.4,-9,k.root)}
    const aud=[];for(let r=0;r<6;r++)for(let c=0;c<20;c++)aud.push({x:-19+c*2+(r%2)*.6,y:r*.35,z:1.5+r*1.6,yaw:PI,top:[0x14141a,0xf4f4f6,0x8a1a2a,0x3a3a4a][(c+r)%4],bottom:0x14141a,ph:c*.3+r});PEOPLE(k,aud,{anim:'cheer'});for(let r=0;r<6;r++)B(42,r*.35+.1,1.6,0x2a1a1a,0,r*.17,1.5+r*1.6,{ns:true});
    const bm=[];for(let i=0;i<4;i++)bm.push(GBEAM(k,-3+i*2,13,-6,0xfff0c8,12,1.2));
    k.ticks.push((T)=>{sw.rotation.z=Math.sin(T*3)*.4;bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.6+i)*.2)});
    GFIN(k);
  })();

  /* ===== 🕯️ 4~5단계: 지하 대형 와인 저장고 — 아치 터널 끝없이 늘어선 오크통, 촛불 투어 ===== */
  (function(){
    const k=init(GK('som_vault',30,36,9,0x5a4a3a,0x3a2a22,0x2a1a12,'concrete',{pos:[7,5.5,16],look:[0,1.6,-4]},{hemi:.8,sun:.35},0x1a120a));const{B,M,zb}=k;
    for(let i=0;i<9;i++){const z=12-i*3.6;const a=new THREE.Mesh(new THREE.TorusGeometry(5,.5,8,24,PI),new THREE.MeshLambertMaterial({color:0x8a6a4a}));a.position.set(0,1,z);k.root.add(a);for(const s of[-1,1]){for(let j=0;j<2;j++)barrel(k,s*3.4,z-.8+j*1.6,PI/2,1);barrel(k,s*3.4,z,PI/2,.8)}}
    for(let i=0;i<9;i++)for(const s of[-1,1])for(let r=0;r<6;r++)for(let c=0;c<4;c++)k.M(new THREE.CylinderGeometry(.06,.06,.4,6),0x2a1a14,s*(5.4+r*.0),.4+r*.32,12-i*3.6-1+c*.6).rotation.x=PI/2;
    const flames=[];for(let i=0;i<9;i++)for(const s of[-1,1]){const x=s*2.2,z=12-i*3.6;B(.12,.7,.12,0xf4ecd8,x,.35,z+1.6,{ns:true});flames.push(G(.12,.2,.12,0xffb84a,x,.8,z+1.6,k.root));k.lamp(x,1.4,z+1.6,0xffb860,1.1,9)}
    k.sign('Cave · 120,000 bottles · since 1890',0,4.2,12.4,6,.6,'#ffe27a','#2a1a12',26);
    const tour=[];k.npc(0,6,PI,'wave',true,44,SOM());for(let i=0;i<8;i++){const x=-1.2+(i%3)*1.2,z=8+Math.floor(i/3)*1.3;k.npc(x,z,PI,i%3===0?'film':'idle',i%2===0,30+i*4,i%2?DRESS(PAL[i%8]):SUIT(0x2a2a3a,PAL[i%8]));if(i%2===0)glass(k,x+.3,1.1,z-.2)}
    k.ticks.push((T)=>flames.forEach((f,i)=>{f.scale.y=.7+Math.abs(Math.sin(T*9+i*1.7))*.7}));
    GFIN(k);
  })();

  /* ===== 🍇 4~5단계: 포도 수확 축제 — 끝없는 포도밭, 포도 밟기, 축제 인파 ===== */
  (function(){
    const k=init(GK('som_harvest',50,34,20,0x6a8a3a,0x9ac8e8,0x5a7a3a,'grass',{pos:[26,13,25],look:[0,2,-5]},{hemi:1,sun:.9},0xf0c890));const{B,M,zb}=k;
    canvasPlane(49,19,980,380,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ab0e0');g.addColorStop(.7,'#f0c890');g.addColorStop(1,'#d89a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#8aa86a';for(let i=0;i<6;i++){c.beginPath();c.ellipse(i*180+60,h,220,90,0,PI,0);c.fill()}},k.root,0,9.6,zb+.15);
    for(let r=0;r<10;r++){const z=-15+r*1.6;for(let i=0;i<22;i++){const x=-23+i*2.1;B(.1,1.2,.1,0x6a4a2a,x,.6,z,{ns:true});k.M(new THREE.SphereGeometry(.55,6,5),0x3a7a2a,x,1.3,z);if((i+r)%2===0)k.M(new THREE.SphereGeometry(.2,6,5),0x5a1a5a,x+.25,1.05,z+.25)}}
    for(let i=0;i<3;i++){const x=-8+i*8;k.M(new THREE.CylinderGeometry(1.6,1.4,1,18),0x8a5a2a,x,.5,4);const st=k.npc(x,4,PI,'dance',i%2===0,26+i*4,GKOUT(PAL[i+2],0x2a2a32));lift(st,1.01);k.M(new THREE.CylinderGeometry(1.5,1.5,.1,18),0x5a1a4a,x,.96,4)}
    for(let i=0;i<10;i++){B(1,.7,.7,0x8a6a3a,-20+i*4.4,.35,-1);for(let j=0;j<5;j++)k.M(new THREE.SphereGeometry(.12,6,5),0x5a1a5a,-20+i*4.4-.3+j*.15,.78,-1)}
    const crowd=[];for(let r=0;r<5;r++)for(let c=0;c<22;c++){const x=-22+c*2,z=7+r*1.6;crowd.push({x,z,yaw:PI,top:PAL[(c*3+r)%8],bottom:[0x3a4256,0x2a2a38][(c+r)%2],ph:c*.4+r})}PEOPLE(k,crowd,{anim:'cheer'});
    for(let i=0;i<16;i++){const t=i/15,x=-20+t*40,sag=1.2*(1-Math.pow(2*t-1,2));G(.5,.4,.04,PAL[i%8],x,6-sag,5.4,k.root)}for(const x of[-20,20])B(.14,6.4,.14,0x6a4a2a,x,3.2,5.4,{ns:true});
    k.sign('VENDANGES · 포도 수확 축제',0,7.2,5.4,12,1,'#fff','#6a1a3a',40);
    k.npc(4,2,face(4,2,0,4),'wave',true,46,SOM());
    const fly=[];for(let i=0;i<30;i++)fly.push(G(.14,.14,.14,0x6a1a5a,0,0,0,k.root));
    k.ticks.push((T)=>{fly.forEach((f,i)=>{const u=((T*.6+i/30)%1),a=i*2.39,cx=-8+(i%3)*8;f.position.set(cx+Math.cos(a)*u*1.6,1+Math.sin(u*PI)*1.2,4+Math.sin(a)*u*1.6);f.visible=u<.9})});
    GFIN(k);
  })();

  /* ===== 🏰 5단계 전용: 내 와이너리 오픈 — 샤토 앞 건배, 오크통 탑, 밤하늘 불꽃 ===== */
  (function(){
    const k=init(GK('som_chateau',46,32,24,0x8a7a5a,0x14183a,0x5a4a3a,'grass',{pos:[24,11,24],look:[0,4,-6]},{hemi:.6,sun:.3},0x0a0e24));const{B,M,zb}=k;
    B(22,9,6,0xe8dcc0,0,4.5,-11);B(22.4,.6,6.4,0x3a3a4a,0,9.2,-11);for(const x of[-11,11]){k.M(new THREE.CylinderGeometry(2,2,13,14),0xe8dcc0,x,6.5,-11);k.M(new THREE.ConeGeometry(2.6,4,14),0x3a3a5a,x,15,-11)}for(let r=0;r<2;r++)for(let c=0;c<6;c++)G(1.2,1.6,.06,0xffd890,-7.5+c*3,2.6+r*3.6,-7.96,k.root);B(3,5,.2,0x5a3a22,0,2.5,-7.9);
    k.sign('CHÂTEAU ○○○ · GRAND OPENING',0,10.6,-7.8,14,1.2,'#ffe27a','#3a1a12',48);
    for(let i=0;i<4;i++)for(let j=0;j<4-i;j++)barrel(k,-14+j*1.3+i*.65,-3,0,.9);
    B(8,1,2,0xf4f4f6,0,.5,-4);for(let i=0;i<6;i++)for(let j=0;j<6-i;j++)glass(k,-1.25+j*.5+i*.25,1+i*.3,-4,0xf4e8b0);
    k.npc(0,-2.6,0,'wave',false,46,DRESS(0x8a1a2a));glass(k,.4,1.2,-2.4,0xf4e8b0);
    const guests=[];for(let r=0;r<4;r++)for(let c=0;c<18;c++)guests.push({x:-17+c*2+(r%2)*.6,z:1+r*1.7,yaw:face(-17+c*2,1+r*1.7,0,-3),top:[0x14141a,0xf4f4f6,0x8a1a2a,0xd8b84a][(c+r)%4],bottom:0x14141a,ph:c*.3+r});PEOPLE(k,guests,{anim:'cheer'});
    for(let i=0;i<20;i++){const t=i/19,x=-18+t*36,sag=1.6*(1-Math.pow(2*t-1,2));G(.24,.24,.24,0xffd890,x,7-sag,-.5,k.root)}for(const x of[-18,18])B(.14,7.2,.14,0x3a3a3a,x,3.6,-.5,{ns:true});
    for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=-22+i*3.4,z=-16-r*2;B(.1,1,.1,0x6a4a2a,x,.5,z,{ns:true});k.M(new THREE.SphereGeometry(.6,6,5),0x2a5a2a,x,1.2,z)}
    const fw=[];for(let b=0;b<4;b++){const cx=-15+b*10,cy=18+(b%2)*3;for(let i=0;i<22;i++){const a=RND()*PI*2,e=Math.acos(2*RND()-1);fw.push([G(.3,.3,.3,[0xffd23f,0xffffff,0xe8403a,0xff9ad8][i%4],cx,cy,-14,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    k.lamp(0,6,-3,0xffd8a0,1.4,24);
    k.ticks.push((T)=>fw.forEach(([m,cx,cy,d,b])=>{const v=(((T+b*.9)%3.6)/3.6),w=Math.min(1,v/.7);m.visible=v<.85;m.position.set(cx+d[0]*5*w,cy+d[1]*5*w-w*w*2.5,-14+d[2]*5*w)}));
    GFIN(k);
  })();
})();
