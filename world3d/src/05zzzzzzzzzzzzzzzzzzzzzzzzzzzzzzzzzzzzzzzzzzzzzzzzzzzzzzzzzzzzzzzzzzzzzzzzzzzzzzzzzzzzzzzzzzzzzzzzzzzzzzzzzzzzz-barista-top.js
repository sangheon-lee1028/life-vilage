/* ===== ☕ 바리스타(브랜드 대표) 4·5단계 전용 =====
 * bar_flagship (4) 세계 최대 리저브 로스터리 개점 — 3층 높이 구리 로스팅 탑, 천장 유리관 속을 흐르는 원두, 황동 샹들리에, 긴 바의 바리스타들, 줄 선 손님
 * bar_plaza    (5) 세계 광장 신제품 런칭 쇼 — 밤 광장을 둘러싼 거대 전광판의 브랜드 광고, 20m 풍선 컵, 조명 빔, 수백 명 인파, 불꽃
 * bar_cruise   (5) 브랜드 커피 크루즈 첫 항해 — 노을 바다 위 대형 크루즈 갑판, 컵 모양 굴뚝, 갑판 위 커피 바와 손님들, 갈매기, 불꽃
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('barista-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const BAR=(i)=>GKOUT([0xf4f4f0,0x2a2a32][i%2],0x2a2a32,{jacket:[0x3a5a3a,0x5a3a22][i%2],shoe:0x2a1a10});
  const BRAND='#1a4a3a';
  /* 브랜드 로고 (원 + 컵 + 김) */
  const LOGO=(c,cx,cy,r)=>{c.fillStyle=BRAND;c.beginPath();c.arc(cx,cy,r,0,PI*2);c.fill();c.strokeStyle='#e8c878';c.lineWidth=r*.08;c.beginPath();c.arc(cx,cy,r*.86,0,PI*2);c.stroke();
    c.fillStyle='#f4ecd8';c.beginPath();c.moveTo(cx-r*.34,cy-r*.05);c.lineTo(cx+r*.34,cy-r*.05);c.lineTo(cx+r*.26,cy+r*.42);c.lineTo(cx-r*.26,cy+r*.42);c.fill();c.strokeStyle='#f4ecd8';c.lineWidth=r*.06;
    for(const dx of[-.14,.0,.14]){c.beginPath();c.moveTo(cx+r*dx,cy-r*.15);c.quadraticCurveTo(cx+r*(dx+.1),cy-r*.35,cx+r*dx,cy-r*.52);c.stroke()}};

  /* ===================== 🏭 세계 최대 리저브 로스터리 개점 (4) ===================== */
  W(()=>{const k=init(GK('bar_flagship',44,34,16,0x6a4a32,0x2a1e18,0x8a6a4a,'wood',{pos:[12,6.6,13],look:[-2,4.6,-5]},{hemi:.7,sun:.3},0x1a120c,{x:2.4,y:0,z:3,yaw:-2.4}));const{B,M,zb}=k;
    B(44,.3,34,0x1a120c,0,16,0,{ns:true});
    /* 벽: 원두 자루 벽 · 큰 로고 · 2층 발코니 */
    for(let i=0;i<40;i++)B(1.2,.7,.5,[0xc8a878,0xb89868,0xd8b888][i%3],-20+(i%20)*2.1,1+Math.floor(i/20)*.75,zb+.4);
    canvasPlane(6,6,300,300,(c,w,h)=>LOGO(c,w/2,h/2,140),k.root,-8,10,zb+.2);
    k.sign('RESERVE ROASTERY · 세계 최대 플래그십 오픈',6,13.6,zb+.2,18,1.1,'#e8c878','#1a120c',46);
    B(40,.4,4,0x4a3220,0,7,zb+2.2);for(let i=0;i<20;i++)k.M(new THREE.CylinderGeometry(.05,.05,1,6),0xc8a050,-19+i*2,7.7,zb+4.1);B(40,.1,.12,0xc8a050,0,8.2,zb+4.1,{ns:true});
    /* 3층 구리 로스팅 탑 (실린더 + 깔때기 + 굴뚝 + 계기) */
    const RX=-8,RZ=-5;const cu=0xc87a40,cuE=0x3a1a08;k.M(new THREE.CylinderGeometry(2.4,2.4,4,24),cu,RX,2,RZ,cuE);k.M(new THREE.CylinderGeometry(2.6,2.6,.3,24),0x2a2a2a,RX,.15,RZ);
    const drum=k.M(new THREE.CylinderGeometry(1.6,1.6,3,24),0xd8a060,RX,6,RZ,cuE);drum.rotation.z=PI/2;k.M(new THREE.ConeGeometry(1.4,2,20),cu,RX,8.6,RZ,cuE).rotation.x=PI;k.M(new THREE.CylinderGeometry(.4,.4,6,12),cu,RX,12.4,RZ,cuE);
    for(let i=0;i<4;i++){const g=canvasPlane(.6,.6,60,60,(c,w,h)=>{c.fillStyle='#f4ecd8';c.beginPath();c.arc(30,30,28,0,PI*2);c.fill();c.strokeStyle='#2a1a10';c.lineWidth=3;c.beginPath();c.moveTo(30,30);c.lineTo(30+Math.cos(i)*22,30-Math.sin(i)*22);c.stroke()},k.root,RX-1.2+i*.8,3,RZ+2.42)}
    const cool=k.M(new THREE.CylinderGeometry(2.4,2.4,.6,28),0xd8a060,RX+4.4,1.2,RZ+1,cuE);const arm=B(2.2,.1,.2,0x8a8a92,RX+4.4,1.6,RZ+1,{ns:true});
    const beansCool=[];for(let i=0;i<40;i++)beansCool.push(SPH(k,.09,0x4a2a14,RX+4.4,1.55,RZ+1,0x100804));
    /* 천장 유리관: 원두가 흐른다 (로스터 → 바) */
    const path=[new THREE.Vector3(RX,10,RZ),new THREE.Vector3(RX+4,12,RZ-1),new THREE.Vector3(4,12,-6),new THREE.Vector3(10,10,-2),new THREE.Vector3(10,4,1)];const curve=new THREE.CatmullRomCurve3(path);
    const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,60,.28,10,false),new THREE.MeshLambertMaterial({color:0xcfe8f8,transparent:true,opacity:.3}));k.root.add(tube);
    const flow=[];for(let i=0;i<50;i++)flow.push({m:SPH(k,.1,0x5a3418,0,0,0,0x140804),ph:i/50});
    /* 황동 샹들리에 3개 */
    const ch=[];for(const x of[-2,6,14]){const g=new THREE.Group();g.position.set(x,13,0);k.root.add(g);const r=new THREE.Mesh(new THREE.TorusGeometry(1.4,.08,8,32),new THREE.MeshLambertMaterial({color:0xd8a050,emissive:0x3a2008}));r.rotation.x=PI/2;g.add(r);
      for(let i=0;i<10;i++){const a=i/10*PI*2;const b=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xffd890}));b.position.set(Math.cos(a)*1.4,-.2,Math.sin(a)*1.4);g.add(b)}const c=new THREE.Mesh(new THREE.BoxGeometry(.03,3,.03),new THREE.MeshBasicMaterial({color:0x8a6a3a}));c.position.y=1.5;g.add(c);ch.push(g)}
    k.lamp(4,10,0,0xffc880,1.4,30);k.lamp(RX,6,RZ+3,0xff9a4a,1,12);
    /* 긴 원목 바 + 에스프레소 머신 + 바리스타 · 손님 줄 · 리본 */
    B(14,1.1,1.4,0x5a3a22,6,.55,2.4);B(14.4,.1,1.6,0x2a1a10,6,1.15,2.4);for(let i=0;i<4;i++){B(1.2,.8,.7,0xc8c8d0,1+i*3.4,1.6,2.2);G(k,.2,.2,.04,0xff3a2a,1+i*3.4,1.8,2.56)}
    for(let i=0;i<5;i++)k.npc(.4+i*2.8,.9,0,'stir',i%2===0,24+i*3,BAR(i));
    const line=[];for(let i=0;i<22;i++)line.push({x:-12+i*1.1+(i%2)*.3,z:7.4+(i%3)*.7,yaw:PI*.9,top:[0xf4f4f6,0x3a4a6a,0xc87a4a,0x2a2a32,0x8a3a5a][i%5],bottom:0x2a2a38,ph:i});PEOPLE(k,line,{anim:'cheer'});
    const rib=B(5,.08,.08,0xc8283a,2.4,1.3,5.2,{ns:true});
    GCONF(k,{n:140,x:2,w:24,z:2,d:12,h:12,pal:[0xe8c878,0xc87a40,0xf4ecd8,0x3a8a5a]});
    k.ticks.push(T=>{drum.rotation.x=T*1.6;arm.rotation.y=T*1.2;beansCool.forEach((b,i)=>{const a=T*1.2+i*.6,r=.3+(i%5)*.4;b.position.set(RX+4.4+Math.cos(a)*r,1.55,RZ+1+Math.sin(a)*r)});
      flow.forEach(o=>{const q=(T*.12+o.ph)%1;o.m.position.copy(curve.getPoint(q))});ch.forEach((g,i)=>g.rotation.y=T*.1*(i%2?1:-1));rib.visible=Math.floor(T/4)%2===0});GFIN(k)});

  /* ===================== 🌃 세계 광장 신제품 런칭 쇼 (5) ===================== */
  W(()=>{const k=init(GK('bar_plaza',64,50,40,0x2a2a32,0x05060e,0x3a3a42,'concrete',{pos:[9,4.2,9],look:[-1,6.4,-8]},{hemi:.55,sun:.2},0x05060e,{x:0,y:1.2,z:-2,yaw:.3}));const{B,M}=k;
    OPEN(k,['#02030a','#0a0e2a','#1a1a3a']);
    /* 광장을 둘러싼 빌딩 + 거대 전광판 6장 (브랜드 광고가 번갈아) */
    const st={t:0};const boards=[];const ads=[['NEW · 골든 리저브','한 잔의 황금빛'],['전 세계 1,000호점','오늘 동시 출시'],['당신의 아침을 바꾸다','RESERVE'],['🌏 54개국','같은 순간, 같은 한 잔']];
    [[-24,-18,0,12,18],[-6,-24,0,16,22],[14,-22,0,14,16],[28,-10,-PI/2.4,12,20],[-30,-2,PI/2.4,10,14],[30,10,-PI/2,10,12]].forEach(([x,z,ry,w,h],i)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;k.root.add(g);Bx(g)(w+2,h+12,6,0x14161e,0,(h+12)/2,-3.4);
      for(let j=0;j<20;j++)Bx(g)(.6,.4,.05,0xffd88a,-w/2+(j*1.7)%w,2+(j*3)%8,-.38,{ns:true});
      canvasPlane(w,h*.6,Math.round(w*24),Math.round(h*14),(c,cw,ch)=>{const a=ads[(i+Math.floor(st.t/4))%ads.length];const gr=c.createLinearGradient(0,0,cw,ch);gr.addColorStop(0,'#0e3a2e');gr.addColorStop(1,'#1a120c');c.fillStyle=gr;c.fillRect(0,0,cw,ch);
        LOGO(c,ch*.5,ch*.5,ch*.36);c.fillStyle='#f4ecd8';c.font=`bold ${Math.round(ch*.16)}px 'Malgun Gothic',sans-serif`;c.fillText(a[0],ch*1.02,ch*.46);c.fillStyle='#e8c878';c.font=`${Math.round(ch*.11)}px 'Malgun Gothic',sans-serif`;c.fillText(a[1],ch*1.02,ch*.66)},g,0,h*.7+6,0);boards.push(CPS[CPS.length-1])});
    /* 20m 풍선 컵 (천천히 흔들) + 김 */
    const cup=new THREE.Group();cup.position.set(-2,0,-10);k.root.add(cup);const body=new THREE.Mesh(new THREE.CylinderGeometry(3.6,2.6,9,28),new THREE.MeshLambertMaterial({color:0xf4f0e4}));body.position.y=5.6;cup.add(body);
    const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(3.3,2.95,3,28),new THREE.MeshLambertMaterial({color:0x1a4a3a}));sleeve.position.y=5.2;cup.add(sleeve);const lid=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.7,.8,28),new THREE.MeshLambertMaterial({color:0x2a2a2a}));lid.position.y=10.5;cup.add(lid);
    const lg=canvasPlane(3,3,150,150,(c,w,h)=>LOGO(c,75,75,70),null,0,0,0);lg.position.set(0,5.2,3.2);cup.add(lg);
    const steam=[];for(let i=0;i<12;i++)steam.push({m:SPH(k,.8,0xffffff,-2,11,-10,0x404040,.35),ph:i/12});
    /* 무대 · 조명 빔 · 인파 · 불꽃 */
    B(14,1.2,6,0x14161e,0,.6,-3);B(14.2,.06,6.2,0xe8c878,0,1.22,-3,{ns:true});
    const beams=[];for(let i=0;i<8;i++)beams.push(GBEAM(k,-21+i*6,16,-6,[0xe8c878,0x4ad8a8,0xffffff][i%3],24,2.2));
    const crowd=[];for(let r=0;r<10;r++)for(let c=0;c<28;c++){const x=-26+c*1.9+(r%2)*.9,z=3+r*1.7;crowd.push({x,z,yaw:PI,top:[0xf4f4f6,0x1a4a3a,0xc87a4a,0x2a2a32,0x3a4a6a,0xe8c878][(c+r)%6],bottom:0x1a1a22,ph:c*.3+r})}
    PEOPLE(k,crowd,{anim:'cheer'});const phones=crowd.filter((p,i)=>i%5===0).map(p=>G(k,.12,.2,.03,0xe8f4ff,p.x+.3,2.3,p.z));
    const fw=[];for(let f=0;f<5;f++){const g=[];for(let i=0;i<30;i++)g.push(G(k,.4,.4,.4,[0xe8c878,0x4ad8a8,0xffffff,0xff8a4a,0xe8c878][f],0,0,0));fw.push({g,x:-24+f*12,y:30+(f%2)*6,z:-26,ph:f*.2})}
    for(const [x,z,f] of[[-3,-3.4,false],[3,-3.4,true]])k.npc(x,z,0,'wave',!f,40,GKOUT(0x14141a,0x14141a,{jacket:0x14141a,skirt:f}));
    k.lamp(0,8,0,0xe8d8b8,1.2,24);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*.5)!==st.l){st.l=Math.floor(T*.5);boards.forEach(b=>b.run&&b.run())}
      cup.rotation.z=Math.sin(T*.6)*.03;cup.rotation.y=Math.sin(T*.3)*.2;steam.forEach(o=>{const q=(T*.25+o.ph)%1;o.m.position.set(-2+Math.sin(q*5+o.ph*9)*1.2,11.4+q*8,-10);o.m.scale.setScalar(1+q*2.5);o.m.material.opacity=.35*(1-q)});
      beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.6+i)*.4);phones.forEach((p,i)=>p.visible=Math.sin(T*2+i)>-.6);
      fw.forEach(o=>{const p=((T*.4+o.ph)%1);o.g.forEach((m,i)=>{const a=i/30*PI*2;m.position.set(o.x+Math.cos(a)*p*7,o.y+Math.sin(a)*p*7-p*p*3,o.z);m.visible=p<.85;m.scale.setScalar(1-p*.6)})})});GFIN(k)});

  /* ===================== 🛳️ 브랜드 커피 크루즈 첫 항해 (5) ===================== */
  W(()=>{const k=init(GK('bar_cruise',60,50,30,0xd8c8a8,0x8ac0f0,0xb8a888,'wood',{pos:[28,13,26],look:[-4,7,-4]},{hemi:1,sun:.8},0x8ac0f0,{x:2,y:3,z:2,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#3a4a9a','#c88aa8','#ffa87a','#ffd8a8']);if(k.root.children[0])k.root.children[0].visible=false;
    const sun=k.M(new THREE.SphereGeometry(4,24,16),0xffd08a,-34,6,-80,0xff9a4a);
    /* 바다 + 반짝이는 노을 물결 */
    const sea=k.M(new THREE.PlaneGeometry(400,300),0x3a5a9a,0,-2,-60,0x101a3a);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<60;i++)gl.push(G(k,1.4,.03,.2,0xffc890,-60+(i*37)%120,-1.9,-80+(i*23)%110));
    /* 크루즈 선체 (흰 몸통 · 남색 띠 · 층층 선실 · 둥근 창) */
    const ship=new THREE.Group();k.root.add(ship);const SB=Bx(ship);SB(44,5,14,0xf4f4f6,0,.5,-2);SB(44.2,.8,14.2,0x1a3a5a,0,-1.6,-2);
    for(let l=0;l<3;l++){SB(30-l*6,2.2,10-l*2,0xf4f4f6,-4-l*2,4+l*2.2,-3);for(let i=0;i<14-l*3;i++)SB(.9,.7,.05,0x2a5a8a,-17+l*3+i*1.9,4.2+l*2.2,2.02-l,{ns:true})}
    SB(44,.15,14,0xc8a070,0,3,-2,{ns:true});
    /* 컵 모양 굴뚝 (로고) + 김 */
    const stack=new THREE.Mesh(new THREE.CylinderGeometry(2.4,1.8,6,24),new THREE.MeshLambertMaterial({color:0xf4f0e4}));stack.position.set(-12,13.4,-4);ship.add(stack);const sl=new THREE.Mesh(new THREE.CylinderGeometry(2.25,1.95,2.2,24),new THREE.MeshLambertMaterial({color:0x1a4a3a}));sl.position.set(-12,13,-4);ship.add(sl);
    const lg=canvasPlane(2.4,2.4,120,120,(c,w,h)=>LOGO(c,60,60,56),null,0,0,0);lg.position.set(-12,13,-1.8);ship.add(lg);
    const smoke=[];for(let i=0;i<10;i++)smoke.push({m:SPH(k,1,0xffffff,-12,17,-4,0x404040,.4),ph:i/10});
    /* 갑판 위 커피 바 + 파라솔 + 손님 + 깃발 줄 */
    B(8,1.1,1.4,0x5a3a22,6,3.6,-1);B(8.2,.1,1.6,0x2a1a10,6,4.2,-1);for(let i=0;i<3;i++){B(1,.7,.6,0xc8c8d0,3.6+i*2.4,4.6,-1.2)}
    k.npc(4.2,-2.2,0,'stir',true,28,BAR(0));k.npc(7.6,-2.2,0,'stir',false,26,BAR(1));
    for(const [x,z,c] of[[12,4,0x1a4a3a],[16,1,0xe8c878],[-2,4,0x1a4a3a]]){B(.08,2.4,.08,0xd8d8d0,x,4.2,z,{ns:true});k.M(new THREE.ConeGeometry(2,.8,10),c,x,5.6,z,0x101010)}
    const gs=[];for(let i=0;i<22;i++)gs.push({x:-4+(i%11)*2,y:3,z:1.6+Math.floor(i/11)*2.4,yaw:PI*.9,top:[0xf4f4f6,0x1a3a5a,0xc87a4a,0xe8c878,0x8a3a5a][i%5],bottom:0x2a2a38,ph:i});PEOPLE(k,gs,{anim:'cheer'});
    const fl=[];for(let i=0;i<22;i++){const f=k.M(new THREE.ConeGeometry(.22,.44,3),[0x1a4a3a,0xe8c878,0xf4f4f6][i%3],-20+i*1.9,10-Math.sin(i/21*PI)*2.4,4.6);f.rotation.x=PI;fl.push(f)}
    k.sign('브랜드 커피 크루즈 「골든 리저브호」 첫 항해',-4,15.6,-9,16,1.2,'#fff','#1a4a3a',48);
    /* 갈매기 · 불꽃 */
    const gulls=[];for(let i=0;i<8;i++)gulls.push(G(k,.7,.06,.16,0xffffff,0,0,0));
    const fw=[];for(let f=0;f<4;f++){const g=[];for(let i=0;i<28;i++)g.push(G(k,.4,.4,.4,[0xe8c878,0xffffff,0x4ad8a8,0xff8a4a][f],0,0,0));fw.push({g,x:-20+f*13,y:26+(f%2)*5,z:-30,ph:f*.25})}
    k.ticks.push(T=>{ship.position.y=Math.sin(T*.6)*.15;ship.rotation.z=Math.sin(T*.4)*.008;gl.forEach((g,i)=>g.visible=Math.sin(T*1.4+i*1.3)>0);
      smoke.forEach(o=>{const q=(T*.2+o.ph)%1;o.m.position.set(-12+q*6,17+q*6,-4);o.m.scale.setScalar(1+q*2.4);o.m.material.opacity=.4*(1-q)});fl.forEach((f,i)=>f.rotation.z=Math.sin(T*3+i)*.3);
      gulls.forEach((g,i)=>{const a=T*.35+i;g.position.set(Math.cos(a)*(16+i*2),16+Math.sin(T*2+i),-6+Math.sin(a)*8);g.rotation.y=-a;g.scale.x=.6+.4*Math.abs(Math.sin(T*7+i))});
      fw.forEach(o=>{const p=((T*.35+o.ph)%1);o.g.forEach((m,i)=>{const a=i/28*PI*2;m.position.set(o.x+Math.cos(a)*p*6,o.y+Math.sin(a)*p*6-p*p*3,o.z);m.visible=p<.85;m.scale.setScalar(1-p*.6)})})});GFIN(k)});
})();
