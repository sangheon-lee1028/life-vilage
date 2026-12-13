/* ===== 📹 크리에이터 활동 장면 4개 =====
 * cr_room_live  (1·2) 파스텔 방 라이브 방송 — 링 라이트·삼각대 폰, 분홍 네온 ON AIR, 인형·줄전구, 위로 떠오르는 하트와 댓글 말풍선
 * cr_camping    (2·3) 호숫가 캠핑 브이로그 — 해 질 녘 호수, 줄전구 텐트, 타닥이는 모닥불, 하나둘 뜨는 별, 삼각대 카메라
 * cr_fanfest    (4)   크리에이터 팬 페스티벌 — 거대 LED 무대(재생 버튼), 응원봉 든 팬 수백 명, 대형 풍선 마스코트, 부스 줄, 꽃가루
 * cr_droneshow  (5)   초고층 헬기장 드론쇼 — 밤하늘에 드론 수백 대가 재생 버튼·하트를 그리고, 불꽃놀이, 다이아 버튼 트로피, 생중계 카메라
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다(한 줄 주석이 뒤 코드를 삼키는 실수가 있었다). */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('creator-more scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.1,-k.D/2-k.D*.8,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.8,k.H*1.1,0,PI/2)};
  /* 삼각대 + 카메라(또는 폰) */
  const TRIPOD=(k,x,z,h,phone,ry)=>{for(const a of[0,2.1,4.2])k.B(.03,h,.03,0x2a2a2a,x+Math.cos(a)*.16,h/2,z+Math.sin(a)*.16,{ns:true});const c=phone?k.B(.16,.3,.03,0x14141a,x,h+.15,z):k.B(.3,.22,.18,0x14141a,x,h+.1,z);if(ry)c.rotation.y=ry;return c};

  /* ===================== 💖 파스텔 방 라이브 방송 (1·2) ===================== */
  W(()=>{const k=init(GK('cr_room_live',10,8,4,0xf4dce4,0xf6bcd4,0xe8a8c4,'wood',{pos:[4.6,3.4,5.6],look:[-.6,1.4,-1.4]},{hemi:1,sun:.45},0xfbe8f0,{x:.6,y:0,z:-1.1,yaw:.7}));const{B,M,zb}=k;
    /* 분홍 네온 ON AIR · 별 스티커 · 하트 액자 */
    const neon=G(k,1.8,.5,.06,0xff5aa8,-.6,3,zb+.05);k.sign('ON AIR',-.6,3,zb+.08,1.6,.4,'#ff5aa8','#fff4fa',30);
    for(let i=0;i<10;i++){const s=k.M(new THREE.OctahedronGeometry(.1),[0xffd23f,0xffffff,0xb8d8ff][i%3],-4.2+(i*.86)%8.4,1.4+((i*7)%5)*.4,zb+.06,[0xffd23f,0xffffff,0xb8d8ff][i%3]);s.scale.z=.3}
    /* 줄전구 */
    const bulbs=[];for(let i=0;i<16;i++)bulbs.push(SPH(k,.07,0xfff0c8,-4.4+i*.6,3.6-Math.sin(i/15*PI)*.4,zb+.15,0xffd88a));
    /* 링 라이트 + 삼각대 폰 + 노트북 (채팅창) */
    const ring=M(new THREE.TorusGeometry(.45,.06,8,32),0xffffff,-1.9,1.7,.3,0xffffff);ring.rotation.y=.9;B(.03,1.4,.03,0x2a2a2a,-1.9,.7,.3,{ns:true});
    TRIPOD(k,-1.2,.7,1.25,true,.9);
    B(1.6,.06,.7,0xf4f0ec,-2.2,.74,-1.2);for(const [dx,dz] of[[-.7,-.3],[.7,-.3],[-.7,.3],[.7,.3]])B(.05,.72,.05,0xd8c0a8,-2.2+dx,.36,-1.2+dz,{ns:true});
    const scr=B(.6,.38,.03,0x2a2a32,-2.2,1.02,-1.4,{ns:true});scr.rotation.x=-.2;
    const st={t:0};canvasPlane(.54,.32,108,64,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff5aa8';c.font="bold 11px 'Malgun Gothic',sans-serif";c.fillText('LIVE ● '+(1200+Math.floor(st.t*37)%800)+'명',6,14);c.fillStyle='#555';c.font="10px 'Malgun Gothic',sans-serif";['안녕하세요!!','너무 귀여워요 ㅠ','구독 눌렀어요'].forEach((t,i)=>c.fillText(t,6,30+i*12))},k.root,-2.2,1.03,-1.38);const chat=CPS[CPS.length-1];
    /* 침대 · 인형들 · 러그 · 화분 */
    B(2.4,.5,1.6,0xf4f4f6,3.4,.25,zb+1);B(2.4,.18,1.6,0xffc8dc,3.4,.58,zb+1,{ns:true});B(.7,.2,.4,0xffffff,2.6,.76,zb+.5);
    [[3.4,0xf0c080],[4,0xb8d8ff],[2.9,0xffb4c8]].forEach(([x,c])=>{SPH(k,.2,c,x,.86,zb+.6);SPH(k,.12,c,x,1.12,zb+.6);SPH(k,.05,c,x-.08,1.22,zb+.6);SPH(k,.05,c,x+.08,1.22,zb+.6)});
    const rug=k.M(new THREE.CircleGeometry(1.2,32),0xffe0ec,-.4,.02,.2);rug.rotation.x=-PI/2;k.plant(-4.4,2.6,.8);
    /* 위로 떠오르는 하트 · 댓글 말풍선 */
    const fl=[];for(let i=0;i<14;i++){const isH=i%4!==0;const m=isH?k.M(new THREE.OctahedronGeometry(.12),[0xff5a8a,0xff9ac8,0xffd23f][i%3],0,0,0,[0xff5a8a,0xff9ac8,0xffd23f][i%3]):B(.4,.22,.04,0xffffff,0,0,0,{ns:true});fl.push({m,ph:i/14,x:-.6+(i%5)*.5})}
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);chat.run&&chat.run()}neon.material.color.setHSL(.92,.9,.55+.1*Math.sin(T*3));bulbs.forEach((b,i)=>b.material.emissiveIntensity=.6+.4*Math.sin(T*2+i));
      fl.forEach(f=>{const p=(T*.18+f.ph)%1;f.m.position.set(f.x+Math.sin(T+f.ph*9)*.2,1.2+p*2.4,-1+p*.4);f.m.scale.setScalar(.6+p*.6);f.m.rotation.y=T})});GFIN(k)});

  /* ===================== 🏕️ 호숫가 캠핑 브이로그 (2·3) ===================== */
  W(()=>{const k=init(GK('cr_camping',20,14,8,0x6a8a4a,0x2a2a48,0x4a5a3a,'grass',{pos:[7.6,4.2,8.6],look:[-1,1.2,-2]},{hemi:.6,sun:.25},0x2a2a48,{x:-1.4,y:0,z:2,yaw:-2.6}));const{B,M}=k;
    OPEN(k,['#1a1a3a','#5a4a8a','#e88a7a','#ffc890']);
    /* 호수 (노을이 비친 물빛, 잔물결) + 먼 산 */
    const lake=k.M(new THREE.CircleGeometry(7,40),0x6a5a9a,-2,.03,-4,0x2a1a3a);lake.rotation.x=-PI/2;lake.scale.y=.6;
    const glints=[];for(let i=0;i<16;i++)glints.push(G(k,.5,.02,.06,0xffc890,-4+(i%4)*1.2,.05,-5+Math.floor(i/4)*.6));
    [[-9,-12,5],[-2,-13,7],[6,-12,5]].forEach(([x,z,h])=>{const m=k.M(new THREE.ConeGeometry(h*1.4,h*.8,7),0x3a3a5a,x,h*.4-1,z-4,0x0a0a1a)});
    /* 텐트 + 줄전구 */
    const tent=k.M(new THREE.ConeGeometry(1.6,2,4),0xe8a050,3.6,1,-1.2,0x2a1a0a);tent.rotation.y=PI/4;G(k,.7,1,.04,0xffd88a,3.6,.6,-.1);
    const bulbs=[];for(let i=0;i<10;i++)bulbs.push(SPH(k,.07,0xfff0c8,2+i*.35,2.1-Math.sin(i/9*PI)*.3,-.2,0xffd88a));
    /* 모닥불 (일렁이는 불꽃 + 튀는 불씨) + 캠핑 의자 2 + 머그컵 */
    for(let i=0;i<5;i++){const l=B(.6,.1,.1,0x6a4a2a,.2,.08,.6,{ns:true});l.rotation.y=i*PI/5}
    const flames=[0,1,2,3].map(i=>k.M(new THREE.ConeGeometry(.16-i*.02,.6-i*.08,8),[0xff6a1a,0xff9a2a,0xffd23f,0xfff0a0][i],.2,.4,.6,[0xff4a0a,0xff7a1a,0xffb42a,0xffe08a][i]));
    const fireL=new THREE.PointLight(0xff8a3a,1.4,8);fireL.position.set(.2,1,.6);k.root.add(fireL);
    const sparks=[];for(let i=0;i<14;i++)sparks.push({m:G(k,.04,.04,.04,0xffb84a,.2,.5,.6),ph:i/14});
    [[-1,-.4,.4],[1.8,.4,-1.2]].forEach(([x,z,r])=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r;k.root.add(g);const CB=Bx(g);CB(.7,.06,.6,0x3a6a8a,0,.45,0);CB(.7,.6,.06,0x3a6a8a,0,.75,-.28);for(const dx of[-.3,.3])CB(.04,.45,.5,0x2a2a2a,dx,.22,0,{ns:true})});
    B(.12,.14,.12,0xf4f4f6,-.6,.08,1.2);
    /* 삼각대 카메라 · 랜턴 · 별 */
    TRIPOD(k,-3.2,3,1.2,false,.8);const lan=G(k,.18,.26,.18,0xffd88a,4.8,.13,.4);
    const stars=[];for(let i=0;i<60;i++)stars.push(G(k,.06,.06,.06,0xffffff,-12+((i*37)%240)/10,6+((i*13)%40)/10,-12-((i*7)%6)));
    k.ticks.push(T=>{flames.forEach((f,i)=>{f.scale.y=.8+.35*Math.abs(Math.sin(T*8+i*1.7));f.scale.x=.9+.15*Math.sin(T*11+i)});fireL.intensity=1.2+.4*Math.sin(T*9)+.2*Math.sin(T*23);
      sparks.forEach(s=>{const p=(T*.5+s.ph)%1;s.m.position.set(.2+Math.sin(s.ph*20+T)*.3*p,.5+p*2.4,.6+Math.cos(s.ph*17)*.3*p);s.m.visible=p<.9});
      glints.forEach((g,i)=>g.material.opacity!==undefined&&(g.visible=Math.sin(T*2+i*1.3)>-.3));bulbs.forEach((b,i)=>b.material.emissiveIntensity=.6+.4*Math.sin(T*2+i));
      stars.forEach((s,i)=>s.visible=Math.sin(T*.7+i*2.3)>-.6);lan.scale.y=1+.08*Math.sin(T*5)});GFIN(k)});

  /* ===================== 🎪 크리에이터 팬 페스티벌 (4) ===================== */
  W(()=>{const k=init(GK('cr_fanfest',44,32,20,0x2a2a38,0x14141e,0x22222c,'tile',{pos:[19,12,22],look:[0,5,-6]},{hemi:.55,sun:.2},0x0a0a14,{x:0,y:1.6,z:-8.6,yaw:0}));const{B,M}=k;
    /* 무대 + 거대 LED 화면 (재생 버튼 · 구독자 수가 올라간다) */
    B(22,1.6,7,0x14141a,0,.8,-11);B(22.4,.08,7.4,0xff3a5a,0,1.64,-11,{ns:true});
    const st={t:0};canvasPlane(20,9,400,180,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ff3a5a');g.addColorStop(1,'#8a3ac8');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle='#fff';c.beginPath();c.roundRect?c.roundRect(w/2-60,30,120,84,22):c.rect(w/2-60,30,120,84);c.fill();c.fillStyle='#ff3a5a';c.beginPath();c.moveTo(w/2-16,50);c.lineTo(w/2+26,72);c.lineTo(w/2-16,94);c.fill();
      c.fillStyle='#fff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('구독자 '+(1000000+Math.floor(st.t*4321)%99999).toLocaleString()+'명 🎉',w/2,150)},k.root,0,8.4,-14.4);const led=CPS[CPS.length-1];
    B(21,10,.4,0x0a0a10,0,8.4,-14.7,{ns:true});
    /* 무대 조명 빔 · 스피커 탑 */
    const beams=[];for(let i=0;i<8;i++){const m=GBEAM(k,-14+i*4,14,-10,[0xff3a8a,0x6aa8ff,0xffe27a,0xb86aff][i%4],16,1.8);beams.push(m)}
    for(const x of[-12.5,12.5]){B(2,8,2,0x1a1a22,x,4,-11);for(let i=0;i<4;i++)k.M(new THREE.CylinderGeometry(.6,.6,.1,16),0x0a0a0a,x,1.6+i*1.8,-9.94).rotation.x=PI/2}
    /* 응원봉 든 팬들 */
    const fans=[];const pal=[0xff8ab8,0x6aa8ff,0xf4f4f6,0xffd23f,0xb86aff,0x3aa86a,0x2a2a3a];for(let r=0;r<11;r++)for(let c=0;c<24;c++){const x=-20+c*1.75,z=-5+r*1.7;fans.push({x,z,yaw:PI,top:pal[(c*3+r)%7],bottom:0x2a2a38,ph:c*.3+r*.5})}
    PEOPLE(k,fans,{anim:'cheer'});const sticks=fans.filter((p,i)=>i%2===0).map(p=>G(k,.08,.45,.08,0xff3a8a,p.x+.32,2.1,p.z));
    /* 대형 풍선 마스코트 (곰) · 부스 줄 · 현수막 */
    const bear=new THREE.Group();bear.position.set(-17,0,-6);k.root.add(bear);const bm=(r,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),new THREE.MeshLambertMaterial({color:c,emissive:0x2a1a0a}));m.position.set(x,y,z);bear.add(m);return m};
    bm(2.4,0,2.6,0,0xf0b878);bm(1.8,0,6,0,0xf0b878);bm(.6,-1.3,7.5,0,0xf0b878);bm(.6,1.3,7.5,0,0xf0b878);bm(.7,0,5.6,1.6,0xfff0e0);bm(.2,-.6,6.4,1.6,0x14141a);bm(.2,.6,6.4,1.6,0x14141a);
    for(let i=0;i<6;i++){const x=-15+i*6;B(4,2.6,2,[0xff8ab8,0x6aa8ff,0xffd23f,0xb86aff,0x3aa86a,0xff6a4a][i],x,1.3,14);k.sign(['굿즈','포토존','사인회','게임존','먹거리','팬레터'][i],x,2.9,13.1,2.6,.6,'#fff','#14141a',34)}
    k.sign('2030 크리에이터 팬 페스티벌',0,14.2,-14.2,16,1.6,'#fff','#14141a',72);
    GCONF(k,{n:220,x:0,w:40,z:0,d:26,h:16,pal:[0xff8ab8,0x6aa8ff,0xffd23f,0xffffff,0xb86aff]});
    for(const x of[-4,4])k.npc(x,-10,0,'wave',x>0,28,GKOUT(0x14141a,0x14141a,{jacket:0xd8b84a}));
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);led.run&&led.run()}beams.forEach((m,i)=>m.rotation.z=Math.sin(T*.8+i)*.4);
      const h=(T*.15)%1;sticks.forEach((s,i)=>{s.material.color.setHSL((h+(i%24)*.01)%1,.9,.6);s.rotation.z=Math.sin(T*4+i*.3)*.5});bear.rotation.y=Math.sin(T*.5)*.15;bear.position.y=Math.sin(T*1.2)*.15});GFIN(k)});

  /* ===================== 🚁 초고층 헬기장 드론쇼 (5) ===================== */
  W(()=>{const k=init(GK('cr_droneshow',40,30,30,0x3a3a44,0x05050c,0x2a2a34,'concrete',{pos:[8,5.2,13],look:[0,5.6,-4]},{hemi:.35,sun:.1},0x03030a,{x:1,y:.3,z:-1.6,yaw:.5}));const{B,M}=k;
    OPEN(k,['#02020a','#0a0a2a','#1a1a4a']);
    /* 헬기장(원형 H 표시) + 난간 + 아래로 펼쳐진 도시 불빛 */
    const pad=k.M(new THREE.CylinderGeometry(9,9,.3,48),0x2a2a34,0,.15,0);
    const ringM=k.M(new THREE.TorusGeometry(7.6,.12,8,64),0xffd23f,0,.32,0,0xffd23f);ringM.rotation.x=PI/2;
    const hp=k.sign('H',0,.33,0,3,3,'#ffd23f','#2a2a34',220);hp.rotation.x=-PI/2;
    const lit=[];for(let i=0;i<24;i++){const a=i/24*PI*2;lit.push(G(k,.2,.12,.2,0xff3a3a,Math.cos(a)*8.6,.35,Math.sin(a)*8.6))}
    const city=[];for(let i=0;i<60;i++){const a=i/60*PI*2,r=16+(i%5)*2.4,h=6+(i*7)%14;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>8&&Math.abs(x)<12)continue;B(2,h,2,0x14141e,x,-h/2-.5,z,{ns:true});for(let j=0;j<3;j++)city.push(G(k,.3,.25,.05,0xffd88a,x,-1-j*2.2,z+1.02))}
    /* 다이아 버튼 트로피 + 생중계 카메라 + 크루 */
    B(1.4,1.2,1.4,0x14141a,-2.4,.9,-1.8);const dia=k.M(new THREE.OctahedronGeometry(.7),0xbfe8ff,-2.4,2.3,-1.8,0x6ab8e8);
    TRIPOD(k,3,3.6,1.5,false,-2.6);TRIPOD(k,-5.6,3.2,1.5,false,2.6);for(const [x,z] of[[4.2,4.2],[-6.6,3.8]])k.npc(x,z,x>0?-2.4:2.4,'film',x>0,30,GKOUT(0x14141a,0x14141a,{cap:0x14141a}));
    /* 드론 수백 대: 재생 버튼 ▶ → 하트 ♥ → 'THANK YOU' 대신 별 모양으로 모였다 흩어진다 */
    const N=240,dr=[];const im=new THREE.InstancedMesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),N);im.frustumCulled=false;k.root.add(im);
    const shapes=[[],[],[]];for(let i=0;i<N;i++){const t=i/N;
      /* ▶ 둥근 사각형 테두리 + 안쪽 삼각형 */
      if(i<150){const p=t/(150/N)*4,s=Math.floor(p),f=p-s;shapes[0].push([[-8+16*f,8],[8,8+10*f],[8-16*f,18],[-8,18-10*f]][s%4])}else{const u=(i-150)/90*3,s=Math.floor(u),f=u-s;shapes[0].push([[-2,10.5+5*f],[-2+5.5*f,15.5-2.5*f],[3.5-5.5*f,13-2.5*f]][s%3])}
      const a=t*PI*2;shapes[1].push([16*Math.pow(Math.sin(a),3)*.55,13+(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*.42]);
      const r=(i%2?9:4),b=a*5/ (PI*2)*0+a;shapes[2].push([Math.cos(b*5)*0+Math.cos(a)*(Math.abs(Math.sin(a*2.5))*5+4),13+Math.sin(a)*(Math.abs(Math.sin(a*2.5))*5+4)])}
    const d=new THREE.Object3D(),col=new THREE.Color();
    /* 불꽃놀이 */
    const fw=[];for(let f=0;f<4;f++){const g=[];for(let i=0;i<36;i++)g.push(G(k,.14,.14,.14,[0xff5a8a,0xffd23f,0x6aa8ff,0xb86aff][f],0,0,0));fw.push({g,x:-14+f*9.3,y:16+(f%2)*4,z:-12,ph:f*.6})}
    k.sign('구독자 1,000만 · 감사합니다',0,5,-10.2,11,1.3,'#bfe8ff','#03030a',64);
    k.ticks.push(T=>{const cyc=T*.12,si=Math.floor(cyc)%3,f=Math.min(1,(cyc%1)*3),nx=shapes[(si+1)%3],cu=shapes[si];
      for(let i=0;i<N;i++){const a=cu[i],b=nx[i],m=(cyc%1)>.72?Math.min(1,((cyc%1)-.72)/.28):0;const x=a[0]+(b[0]-a[0])*m,y=a[1]+(b[1]-a[1])*m;d.position.set(x,y-2.4+Math.sin(T*2+i)*.06,-10);d.updateMatrix();im.setMatrixAt(i,d.matrix);col.setHSL([.0,.95,.58][si]+((i%30)*.002),.9,.62);im.setColorAt(i,col)}
      im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;
      fw.forEach(o=>{const p=((T*.4+o.ph)%1);o.g.forEach((m,i)=>{const a=i/36*PI*2;m.position.set(o.x+Math.cos(a)*p*4,o.y+Math.sin(a)*p*4-p*p*1.5,o.z);m.visible=p<.85;m.scale.setScalar(1-p*.7)})});
      dia.rotation.y=T*.8;dia.position.y=2.3+Math.sin(T*1.5)*.1;lit.forEach((l,i)=>l.visible=Math.floor(T*4+i)%6!==0);city.forEach((c,i)=>c.visible=Math.sin(T*.2+i*3.1)>-.9)});GFIN(k)});
})();
