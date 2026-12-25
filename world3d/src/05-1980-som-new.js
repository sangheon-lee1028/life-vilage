/* ===== 🍷 소믈리에 3단계 전용: 새로운 장소 2개 =====
 * som_icewine  한밤 아이스와인 수확 — 영하 10도 눈 덮인 포도밭, 보랏빛으로 얼어 반짝이는 포도송이, 헤드랜턴 줄, 김 나는 핫초코, 별과 눈송이
 * som_balloon  열기구 와인 페어링 — 해 뜨는 하늘, 줄무늬 열기구 바구니 안에서 손님에게 와인을 따르고, 발아래 포도밭 물결, 주위로 떠오르는 열기구들
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('som-new scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const PUFFER=(i)=>GKOUT([0xc8283a,0x2a6ae8,0xf4c020,0x3aa86a][i%4],0x2a2a38,{jacket:[0xc8283a,0x2a6ae8,0xf4c020,0x3aa86a][i%4],cap:0xf4f4f6,shoe:0x3a2a1a});
  /* 와인잔 */
  const GLASS=(k,x,y,z,wine)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);const m=new THREE.MeshLambertMaterial({color:0xe8f4ff,transparent:true,opacity:.45});
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.16,6),m);st.position.y=.08;g.add(st);const ft=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.01,10),m);g.add(ft);const bw=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8,0,PI*2,PI*.35,PI*.65),m);bw.position.y=.24;g.add(bw);
    if(wine){const w=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8,0,PI*2,PI*.55,PI*.45),new THREE.MeshLambertMaterial({color:wine,emissive:0x200008}));w.position.y=.23;g.add(w)}return g};

  /* ===================== ❄️ 한밤 아이스와인 수확 ===================== */
  W(()=>{const k=init(GK('som_icewine',40,34,16,0xf0f4fa,0x0a1028,0xd8e0ec,'concrete',{pos:[8,4.4,10],look:[-1.6,1.6,-4]},{hemi:.55,sun:.2},0x050a1e,{x:1.6,y:0,z:2,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#02040e','#0a1430','#1a2a50']);
    const moon=k.M(new THREE.SphereGeometry(2.2,20,14),0xf4f4ff,-14,16,-40,0xd8d8f0);
    const stars=[];for(let i=0;i<120;i++)stars.push(G(k,.18,.18,.18,0xffffff,-60+(i*37)%120,10+((i*13)%30),-50-(i%7)*3));
    /* 눈 덮인 포도밭: 지지대 줄 · 덩굴 · 얼어붙은 포도송이 (반짝) */
    const grapes=[];for(let r=0;r<6;r++){const z=-12+r*2.6;for(let i=0;i<9;i++){const x=-15+i*3.6;B(.12,1.5,.12,0x5a4a3a,x,.75,z,{ns:true})}B(30,.03,.03,0x8a8a8a,-.6,1.3,z,{ns:true});B(30,.2,.5,0xf4f8fc,-.6,1.45,z,{ns:true});
      for(let i=0;i<14;i++){const x=-14.2+i*2.1+(r%2)*.6;const g=new THREE.Group();g.position.set(x,1,z+.25);k.root.add(g);for(let j=0;j<7;j++){const b=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshLambertMaterial({color:0x6a3a8a,emissive:0x1a0a2a}));b.position.set((j%3-1)*.08,-(Math.floor(j/3))*.1,(j%2)*.05);g.add(b)}grapes.push(g)}}
    /* 눈 무더기 · 나무 상자 · 모닥불 통 · 핫초코 */
    for(let i=0;i<10;i++){const s=SPH(k,.6+(i%3)*.3,0xf4f8fc,-16+i*3.4,0,4+(i%2)*1.5,0x30384a);s.scale.y=.4}
    for(let i=0;i<4;i++){B(.8,.4,.5,0x8a6a3a,3+i*.9,.2,1.4);for(let j=0;j<4;j++)SPH(k,.08,0x6a3a8a,2.8+i*.9+(j%2)*.2,.44,1.3+(j>1?.2:0),0x1a0a2a)}
    k.M(new THREE.CylinderGeometry(.4,.36,.8,14),0x3a3a3a,-3,.4,2.4);const fire=[0,1,2].map(i=>k.M(new THREE.ConeGeometry(.24-i*.06,.6-i*.1,8),[0xff6a1a,0xffb42a,0xfff0a0][i],-3,1,2.4,[0xff4a0a,0xff8a1a,0xffd06a][i]));const fl=new THREE.PointLight(0xff8a3a,1.6,10);fl.position.set(-3,1.6,2.4);k.root.add(fl);
    const steam=[];for(let i=0;i<10;i++)steam.push({m:SPH(k,.12,0xffffff,0,0,0,0x404040,.4),ph:i/10,x:[-4.4,4.8][i%2],z:[3.2,2.8][i%2]});
    /* 헤드랜턴 낀 수확 팀 */
    const pick=[[-9,-6.6],[-4,-4.2],[1,-9],[6,-6.6],[-12,-1.6],[9,-4.2]];const lamps=[];pick.forEach(([x,z],i)=>{k.npc(x,z,PI,i%2?'water':'carry',i%3!==1,24+i*5,PUFFER(i));const l=G(k,.14,.1,.1,0xfff4c8,x,1.62,z-.2);lamps.push(l);const b=GBEAM(k,x,.9,z-1.3,0xfff4c8,1.8,.6);b.rotation.x=-1.2;b.material.opacity=.12;lamps.push(b)});
    k.npc(-4.4,3.6,-2.4,'idle',false,30,PUFFER(1));k.npc(4.8,3.2,-2.2,'idle',true,52,PUFFER(3));
    /* 온도계 판 · 눈송이 */
    const st={t:0};canvasPlane(2.6,1.2,200,92,(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);c.fillStyle='#8ad8ff';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('지금 기온',w/2,24);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText('-'+(10+Math.floor(Math.abs(Math.sin(st.t*.2))*2))+'℃',w/2,72)},k.root,6.6,1.6,2.6,-.6);const th=CPS[CPS.length-1];B(.08,1,.08,0x6a6a6a,6.6,.5,2.5,{ns:true});
    const snow=[];for(let i=0;i<70;i++)snow.push({m:G(k,.07,.07,.07,0xffffff,0,0,0),ph:(i*.137)%1,x:-16+(i*31)%32,z:-14+(i*17)%22});
    k.sign('영하 10℃ 한밤 아이스와인 수확',0,7.4,-15,11,.9,'#bfe8ff','#050a1e',40);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T)!==st.l){st.l=Math.floor(T);th.run&&th.run()}
      grapes.forEach((g,i)=>g.children.forEach((b,j)=>b.material.emissive.setHex(Math.sin(T*2+i*1.3+j)>.9?0x6a4aaa:0x1a0a2a)));
      fire.forEach((f,i)=>f.scale.y=.8+.3*Math.abs(Math.sin(T*8+i*1.7)));fl.intensity=1.4+.4*Math.sin(T*9);
      steam.forEach(o=>{const q=(T*.4+o.ph)%1;o.m.position.set(o.x+Math.sin(q*6)*.2,1.3+q*1.4,o.z);o.m.scale.setScalar(.6+q*2);o.m.material.opacity=.4*(1-q)});
      snow.forEach(o=>{const q=(T*.08+o.ph)%1;o.m.position.set(o.x+Math.sin(T*.7+o.ph*20)*.6,12-q*12,o.z)});stars.forEach((s,i)=>s.visible=Math.sin(T*1.1+i*2.3)>-.8)});GFIN(k)});

  /* ===================== 🎈 열기구 와인 페어링 ===================== */
  W(()=>{const k=init(GK('som_balloon',60,50,30,0x6a9a4a,0xf8c890,0x4a7a3a,'grass',{pos:[5,13.6,8],look:[-.4,8.2,-1.2]},{hemi:1,sun:.8},0xf8c890,{x:.4,y:7.6,z:.2,yaw:.6}));const{B,M}=k;
    OPEN(k,['#4a6ab8','#c89ab8','#ffb48a','#ffe8b8']);
    const sun=k.M(new THREE.SphereGeometry(4,24,16),0xfff0c0,-30,10,-70,0xffc080);
    /* 발아래 포도밭 물결 (줄무늬 이랑) · 샤토 · 강 */
    for(let i=0;i<24;i++){const r=B(60,.3,.8,[0x5a8a3a,0x7aa84a][i%2],0,.15,-24+i*2,{ns:true});r.rotation.y=.2}
    const ch=new THREE.Group();ch.position.set(-14,0,-14);k.root.add(ch);Bx(ch)(8,4,5,0xf0e4cc,0,2,0);Bx(ch)(1.6,7,1.6,0xf0e4cc,-4,3.5,2.2);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,4),new THREE.MeshLambertMaterial({color:0x3a4a6a}));roof.position.set(-4,8.2,2.2);roof.rotation.y=PI/4;ch.add(roof);
    const river=k.M(new THREE.PlaneGeometry(8,70),0x6a9ad8,18,.32,-6,0x1a3a6a);river.rotation.x=-PI/2;river.rotation.z=.4;
    /* 우리 열기구: 바구니 (높이 7.6) · 버너 · 줄 · 줄무늬 풍선 */
    const BY=7.6;const bk=new THREE.Group();bk.position.set(0,BY,0);k.root.add(bk);const KB=Bx(bk);KB(3.6,.12,3,0x9a6a3a,0,-.06,0);for(const [x,z,w,d] of[[0,1.5,3.6,.12],[0,-1.5,3.6,.12],[1.8,0,.12,3],[-1.8,0,.12,3]])KB(w,1.1,d,0xb8844a,x,.5,z);/* 가장자리: 가죽을 댄 테두리 4개(가운데는 비워 둔다) */
    for(const z of[-1.5,1.5])KB(3.9,.16,.26,0x7a4a2a,0,1.1,z);for(const x of[-1.8,1.8])KB(.26,.16,3.0,0x7a4a2a,x,1.1,0);
    /* 바닥: 나무판 · 가운데 짠 깔개 */
    for(let i=0;i<9;i++)KB(3.4,.025,.3,[0x9a6a3a,0xa8784a][i%2],0,.015,-1.2+i*.3,{ns:true});
    KB(1.9,.03,1.3,0x8a2a2a,0,.04,.1,{ns:true});KB(1.7,.035,1.1,0xd8b868,0,.045,.1,{ns:true});KB(1.5,.04,.9,0x8a2a2a,0,.05,.1,{ns:true});
    /* 겉면 버들 무늬(가로 띠) */
    for(const y of[.22,.5,.78]){for(const z of[-1.53,1.53])KB(3.7,.07,.04,0x8a5a2a,0,y,z,{ns:true});for(const x of[-1.83,1.83])KB(.04,.07,3.0,0x8a5a2a,x,y,0,{ns:true})}
    /* 가스통 두 개 · 손잡이 · 계기판 */
    for(const x of[-1.45,1.45]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.8,14),new THREE.MeshLambertMaterial({color:0xcfd4dc}));t.position.set(x,.45,-1.15);bk.add(t);const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.14,8),new THREE.MeshLambertMaterial({color:0x6a6a72}));c.position.set(x,.92,-1.15);bk.add(c)}
    KB(.05,.5,.05,0x3a2a1a,-1.7,1.35,1.3,{ns:true});KB(.5,.05,.05,0x3a2a1a,-1.45,1.6,1.3,{ns:true});
    const alt=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.05,16),new THREE.MeshLambertMaterial({color:0xf4f0e0,emissive:0x302818}));alt.rotation.x=PI/2;alt.position.set(1.7,1.55,1.3);bk.add(alt);KB(.02,.12,.02,0xc8283a,1.7,1.57,1.33,{ns:true});
    KB(.06,.5,.06,0x3a2a1a,1.7,1.35,1.3,{ns:true});
    for(const [x,z] of[[-1.7,-1.4],[1.7,-1.4],[-1.7,1.4],[1.7,1.4]]){const r=new THREE.Mesh(new THREE.BoxGeometry(.03,4.6,.03),new THREE.MeshBasicMaterial({color:0x3a2a1a}));r.position.set(x*.8,3.3,z*.8);r.rotation.set(z*.06,0,-x*.06);bk.add(r)}
    const burn=new THREE.Group();burn.position.set(0,5.4,0);bk.add(burn);Bx(burn)(.8,.3,.8,0x6a6a72,0,0,0);const flame=[0,1].map(i=>{const f=new THREE.Mesh(new THREE.ConeGeometry(.3-i*.1,1.4-i*.4,10),new THREE.MeshBasicMaterial({color:[0xffa02a,0xfff0a0][i]}));f.position.y=.8;burn.add(f);return f});
    const env=new THREE.Group();env.position.set(0,BY+10.4,0);k.root.add(env);const ecols=[0xc8283a,0xf4f4f6,0x2a6ae8,0xf4c020];for(let i=0;i<12;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(5.4,4,16,i/12*PI*2,PI*2/12,0,PI*.78),new THREE.MeshLambertMaterial({color:ecols[i%4],side:THREE.DoubleSide}));env.add(s)}env.scale.y=1.15;
    /* 손님 3명 + 와인잔 · 병 · 작은 테이블 (바구니 가장자리) */
    const gs=[[-1.1,-.6,.4,true,0x2a3a5a],[1,-.8,-.4,false,0xc87a9a],[-.8,.8,2.6,false,0xf4f4f6]];gs.forEach(([x,z,y,m,c],i)=>addNpc(k.o,x,z,y,{pose:i===0?'wave':'idle',y:BY,age:34+i*6,male:m,outfit:GKOUT(c,0x2a2a32,{jacket:c,skirt:!m})}));
    const gl=[GLASS(k,-.7,BY+1.14,1.4,0x8a0a2a),GLASS(k,.2,BY+1.14,1.45,0xf0d070),GLASS(k,1.1,BY+1.14,1.4,0x8a0a2a)];
    const bot=k.M(new THREE.CylinderGeometry(.08,.08,.5,10),0x1a3a1a,1.5,BY+1.4,-1.42,0x0a1a0a);const inBk=m=>{bk.add(m);m.position.y-=BY;return m};inBk(B(.6,.04,.6,0xf4f4f6,-1.4,BY+1.14,-1.4,{ns:true}));inBk(SPH(k,.08,0x6a2a8a,-1.5,BY+1.22,-1.4,0x200a2a));inBk(SPH(k,.08,0xf4e0a0,-1.3,BY+1.22,-1.36,0x302a10));inBk(B(.5,.05,.32,0xe8d8a8,-.2,BY+1.14,-1.4,{ns:true}));inBk(B(.16,.06,.16,0xf0c040,-.3,BY+1.19,-1.4,{ns:true}));
    /* 조종사 */
    const pilot=addNpc(k.o,0,-1.05,.2,{pose:'idle',y:BY,age:46,male:true,outfit:GKOUT(0x3a4a5a,0x2a2a32,{jacket:0x2a4a2a,cap:0xf4c020})});const riders=k.o.npcs.slice();
    /* 주위 열기구 6개 (천천히 오르내림) */
    const others=[];for(let i=0;i<6;i++){const g=new THREE.Group();const sc=.5+(i%3)*.15;g.scale.setScalar(sc);g.position.set(-28+i*11,10+(i%3)*4,-20-(i%2)*10);k.root.add(g);
      const c=[[0xff8a2a,0xf4f4f6],[0x6ad0ff,0x2a6ae8],[0xb86aff,0xf4c020],[0x3aa86a,0xf4f4f6],[0xff5a8a,0xffd23f],[0xf4c020,0xc8283a]][i];for(let j=0;j<10;j++)g.add(new THREE.Mesh(new THREE.SphereGeometry(5,4,12,j/10*PI*2,PI*2/10,0,PI*.8),new THREE.MeshLambertMaterial({color:c[j%2],side:THREE.DoubleSide})));
      const b=new THREE.Mesh(new THREE.BoxGeometry(2,1.2,2),new THREE.MeshLambertMaterial({color:0xa8784a}));b.position.y=-7;g.add(b);others.push({g,y:g.position.y,ph:i})}
    /* 새 떼 · 해 뜨는 햇살 */
    const birds=[];for(let i=0;i<8;i++)birds.push(G(k,.5,.05,.12,0x2a2a32,0,0,0));
    k.sign('해돋이 열기구 와인 페어링 투어',-.4,BY+2.6,-6,8,.8,'#fff','#8a3a4a',36);
    k.ticks.push(T=>{const by=Math.sin(T*.5)*.08;bk.position.y=BY+by;env.position.y=BY+10.4+by;env.rotation.y=T*.05;flame.forEach((f,i)=>{f.scale.set(1,.7+.5*Math.abs(Math.sin(T*9+i)),1);f.visible=Math.sin(T*.8)>-.3});
      gl.forEach((g,i)=>{g.position.y=BY+1.14+by});riders.forEach(n=>{n.p.g.position.y=BY+by});bot.position.y=BY+1.4+by;
      others.forEach(o=>{o.g.position.y=o.y+Math.sin(T*.3+o.ph)*1.6;o.g.rotation.y=T*.04*(o.ph%2?1:-1)});
      birds.forEach((b,i)=>{const a=T*.3+i*.3;b.position.set(-20+((T*2+i*1.3)%40),14+Math.sin(T*2+i)*.6+(i%3)*.6,-12+(i%4)*.8);b.scale.x=.6+.4*Math.abs(Math.sin(T*8+i))})});GFIN(k)});
})();
