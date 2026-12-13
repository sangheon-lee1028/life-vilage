/* ===== 🍷 소믈리에 1단계·5단계 전용 장면 =====
 * som_nose     (1단계) 향 맞히기 훈련 — 향 샘플병이 가득한 선반, 둥근 테이블 위에 향 병 12개, 견습 소믈리에가 잔을 돌려 코를 대고 선배가 평가표를 든다. 잔에서 피어오르는 향 입자
 * som_seacellar (5단계) 해저 와인 저장고 개봉식 — 바다 밑 유리 돔 저장고, 따개비·산호가 붙은 병이 가득한 선반, 잠수부가 건져 올린 병을 마스터 소믈리에가 높이 들고, 정장 손님들이 박수. 물고기 떼·해파리·기포·빛줄기
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('som-more scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  /* 와인잔 */
  const GLASS=(k,x,y,z,wine)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);const m=new THREE.MeshLambertMaterial({color:0xe8f4ff,transparent:true,opacity:.45});
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.16,6),m);st.position.y=.08;g.add(st);const ft=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.01,10),m);g.add(ft);const bw=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8,0,PI*2,PI*.35,PI*.65),m);bw.position.y=.24;g.add(bw);
    if(wine){const w=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8,0,PI*2,PI*.55,PI*.45),new THREE.MeshLambertMaterial({color:wine,emissive:0x200008}));w.position.y=.23;g.add(w)}return g};
  /* 와인병(누운/선 병) */
  const BOTTLE=(k,x,y,z,col,lying,enc)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.42,10),new THREE.MeshLambertMaterial({color:col}));b.position.y=.21;g.add(b);const n=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,.2,8),new THREE.MeshLambertMaterial({color:col}));n.position.y=.52;g.add(n);const c=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.06,8),new THREE.MeshLambertMaterial({color:enc?0xc8a040:0xd8c8a0}));c.position.y=.64;g.add(c);
    if(enc){for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.04+Math.random()*.03,6,5),new THREE.MeshLambertMaterial({color:[0xd8c8b0,0x8aa890,0xc87a6a][i%3]}));s.position.set((Math.random()-.5)*.12,.1+Math.random()*.4,(Math.random()-.5)*.12);g.add(s)}}
    if(lying)g.rotation.z=PI/2;return g};

  /* ===================== 👃 향 맞히기 훈련 (1단계) ===================== */
  W(()=>{const k=init(GK('som_nose',16,12,5.2,0xc8a878,0xf0e4cc,0x7a4a2a,'wood',{pos:[6.6,3.9,7.8],look:[-.4,1.2,-1.4]},{hemi:.85,sun:.35},0xf0e4cc,{x:.2,y:0,z:2,yaw:3.14}));const{B,M}=k;
    /* 뒤 벽 선반: 색색의 향 샘플 병이 줄지어 있다 */
    const jars=[];const JC=[0xe84a5f,0xf6b93b,0x8f63d9,0x3cb878,0xe8e0c8,0x8a5a2a,0x3c8fe0,0xff8a5c];
    for(let r=0;r<4;r++){B(11,.1,.7,0x7a4a2a,0,1+r*.95,-5.3,{ns:true});for(let i=0;i<18;i++){const x=-5+i*.6;const j=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.4,10),new THREE.MeshLambertMaterial({color:JC[(i*3+r)%8],transparent:true,opacity:.85,emissive:0x100808}));j.position.set(x,1.25+r*.95,-5.3);k.root.add(j);const l=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.07,10),new THREE.MeshLambertMaterial({color:0xf4f0e0}));l.position.set(x,1.5+r*.95,-5.3);k.root.add(l);jars.push(j)}}
    B(.12,4.4,.7,0x5a3a1a,-5.6,2.2,-5.3);B(.12,4.4,.7,0x5a3a1a,5.6,2.2,-5.3);
    /* 구호판 (분필 칠판) */
    canvasPlane(3.6,2.1,300,175,(c,w,h)=>{c.fillStyle='#1d2b24';c.fillRect(0,0,w,h);c.strokeStyle='#8a6a3a';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#f4f0e0';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('오늘의 향 퀴즈',w/2,40);c.font="20px 'Malgun Gothic',sans-serif";c.textAlign='left';['1. 레몬 · 자몽  ✔','2. 제비꽃 · 장미  ✔','3. 젖은 흙 · 버섯  ?','4. 바닐라 · 오크  ?','5. 후추 · 정향  ?'].forEach((t,i)=>c.fillText(t,28,76+i*24))},k.root,-3.8,2.9,-5.1,0);
    /* 둥근 시음 테이블 + 향 병 12개 (원형) + 가운데 오늘의 와인 */
    const tb=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.1,.1,28),new THREE.MeshLambertMaterial({color:0xf4efe4}));tb.position.set(0,.95,-.6);k.root.add(tb);B(.5,.95,.5,0x6a4a2a,0,.47,-.6);
    const vials=[];for(let i=0;i<12;i++){const a=i/12*PI*2;const x=Math.cos(a)*1.55,z=-.6+Math.sin(a)*1.55;const v=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.3,8),new THREE.MeshLambertMaterial({color:JC[i%8],transparent:true,opacity:.85,emissive:0x180a0a}));v.position.set(x,1.15,z);k.root.add(v);vials.push(v);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.06,8),new THREE.MeshLambertMaterial({color:0x3a2a1a}));cap.position.set(x,1.33,z);k.root.add(cap)}
    BOTTLE(k,0,1,-.6,0x1a3a1a);GLASS(k,.55,1.0,.1,0x8a0a2a);GLASS(k,-.55,1.0,.1,0xe8d070);
    /* 향 입자: 병에서 피어올라 주인공 코 쪽으로 */
    const aro=[];for(let i=0;i<40;i++)aro.push({m:SPH(k,.05,JC[i%8],0,0,0,0x202020,.7),ph:i/40,a:(i%12)/12*PI*2});
    /* 견습(나)이 앉아 잔을 돌리고, 선배가 평가표를 들고 서 있다 */
    k.npc(2.9,1.2,-2.1,'carry',true,46,GKOUT(0x3a3a46,0x1a1a22,{jacket:0x3a3a46,tie:0x7a1f2b}));
    k.npc(-2.8,1.4,2.1,'idle',false,30,GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x2a2a32}));
    for(let i=0;i<3;i++)B(.6,.5,.6,0x9a6a3a,-4.8+i*.7,.25,3.2);   /* 나무 상자 */
    /* 향 바퀴 도표 (벽걸이) */
    canvasPlane(2.4,2.4,200,200,(c,w,h)=>{c.clearRect(0,0,w,h);const cols=['#e84a5f','#f6b93b','#8f63d9','#3cb878','#e8e0c8','#8a5a2a','#3c8fe0','#ff8a5c'];cols.forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(100,100);c.arc(100,100,92,i/8*PI*2,(i+1)/8*PI*2);c.fill()});c.fillStyle='#fff8e8';c.beginPath();c.arc(100,100,34,0,PI*2);c.fill();c.fillStyle='#3a2a1a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('향',100,108)},k.root,3.9,2.5,-5.1,0);
    k.sign('향 맞히기 훈련',0,4.5,-5.2,6,.8,'#3a2a1a','#f4e8c8',40);
    k.ticks.push(T=>{aro.forEach(o=>{const q=(T*.3+o.ph)%1;const sx=Math.cos(o.a)*1.55,sz=-.6+Math.sin(o.a)*1.55;o.m.position.set(sx*(1-q*.8)+Math.sin(T*2+o.ph*9)*.08,1.4+q*.9,sz+(1.4-sz)*q*.5);o.m.scale.setScalar(.7+q);o.m.material.opacity=.7*(1-q)});
      vials.forEach((v,i)=>v.position.y=1.15+Math.max(0,Math.sin(T*1.4+i*.9))*.03);jars.forEach((j,i)=>j.material.emissive.setHex(Math.sin(T*.8+i*.7)>.94?0x403828:0x100808))});GFIN(k)});

  /* ===================== 🌊 해저 와인 저장고 개봉식 (5단계) ===================== */
  W(()=>{const k=init(GK('som_seacellar',34,26,8,0x8aa8b8,0x0a2a4a,0x2a6a8a,'concrete',{pos:[8.6,3.8,10],look:[-.6,2.3,-4.2]},{hemi:.9,sun:.4},0x021a32,{x:.4,y:0,z:1.8,yaw:3.6}));const{B,M}=k;
    OPEN(k,['#020e22','#06365e','#0c6a98','#1a9ac0']);
    /* 유리 돔 저장고: 유리 바닥 통로 · 둥근 유리 벽 뼈대 */
    B(30,.15,16,0x9ab8c8,0,.02,-1.5,{ns:true});
    for(let i=-4;i<=4;i++){const rib=new THREE.Mesh(new THREE.TorusGeometry(10.5,.14,6,36,PI),new THREE.MeshLambertMaterial({color:0xc8d8e0}));rib.position.set(i*3.4,0,-1.5);rib.rotation.y=PI/2;rib.scale.y=.52;k.root.add(rib)}
    for(const z of[-9.4,6.2]){const r=new THREE.Mesh(new THREE.BoxGeometry(30,.2,.2),new THREE.MeshLambertMaterial({color:0xc8d8e0}));r.position.set(0,5.3,z);k.root.add(r)}
    /* 병 선반: 따개비·산호가 붙은 병이 가득 */
    for(const sx of[-1,1]){const x=sx*11.2;B(.4,5,12,0x5a4a3a,x,2.5,-1.6);for(let r=0;r<5;r++)for(let i=0;i<10;i++)BOTTLE(k,x-sx*.5,.55+r*.95,-6.4+i*1.25,[0x1a3a1a,0x3a2a1a,0x1a2a3a][(i+r)%3],true,true).rotation.y=PI/2*sx}
    /* 중앙 시음대 + 한 병 + 잔 */
    B(5.4,1.05,1.6,0x3a4a5a,0,.52,-4.4);B(5.8,.12,2,0xc8a860,0,1.1,-4.4);BOTTLE(k,-1.6,1.16,-4.4,0x1a3a1a,false,true);BOTTLE(k,-.2,1.16,-4.4,0x3a2a1a,false,true);[0x8a0a2a,0xe8d070,0x8a0a2a,0xf4f4f6].forEach((c,i)=>GLASS(k,1+i*.45,1.17,-4.3,c));
    k.sign('수심 40m · 해저 와인 저장고',0,5.2,-9.2,9,.9,'#bfeaff','#021a32',38);
    /* 바다: 물고기 떼 · 해파리 · 기포 · 빛줄기 · 산호 · 가오리 */
    const fish=[];for(let i=0;i<36;i++){const g=new THREE.Group();const c=[0xff8a3a,0xf4d03a,0x6ad0ff,0xff6a9a][i%4];const b=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshLambertMaterial({color:c,emissive:0x101010}));b.scale.set(1.6,.8,.6);g.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(.14,.3,4),new THREE.MeshLambertMaterial({color:c}));t.rotation.z=PI/2;t.position.x=-.4;g.add(t);k.root.add(g);fish.push({g,ph:i*.7,y:2+((i*7)%10)*.55,z:-14-(i%5)*2.2,sp:.5+(i%4)*.2})}
    const jelly=[];for(let i=0;i<7;i++){const g=new THREE.Group();const d=new THREE.Mesh(new THREE.SphereGeometry(.6,12,8,0,PI*2,0,PI*.55),new THREE.MeshBasicMaterial({color:[0xb86aff,0x6ad0ff,0xff7ac8][i%3],transparent:true,opacity:.55}));g.add(d);for(let j=0;j<6;j++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.1,4),new THREE.MeshBasicMaterial({color:0xd8b8ff,transparent:true,opacity:.5}));l.position.set(Math.cos(j)*.3,-.55,Math.sin(j)*.3);g.add(l)}k.root.add(g);jelly.push({g,ph:i*1.3,x:-13+i*4.4,z:-12-(i%3)*3.2})}
    const bub=[];for(let i=0;i<46;i++)bub.push({m:SPH(k,.06,0xcfeeff,0,0,0,0x203848,.5),ph:(i*.137)%1,x:-12+(i*29)%24,z:-8-(i%6)*1.6});
    for(let i=0;i<14;i++){const x=-14+i*2.2,z=-11-(i%3)*1.4;const c=[0xff6a6a,0xff9a3a,0xe86ac8,0x6ae8c8][i%4];for(let j=0;j<4;j++){const s=new THREE.Mesh(new THREE.ConeGeometry(.18,.9+(j%2)*.6,6),new THREE.MeshLambertMaterial({color:c,emissive:0x140808}));s.position.set(x+j*.18,.45+(j%2)*.3,z+(j%2)*.2);s.rotation.z=(j-1.5)*.18;k.root.add(s)}}
    const rays=[];for(let i=0;i<7;i++){const r=GBEAM(k,-12+i*4,9,-16,0x9ae8ff,12,1.4);r.material.opacity=.1;r.rotation.z=.2;rays.push(r)}
    const ray=new THREE.Group();k.root.add(ray);
    /* 사람들: 잠수부(젖은 슈트 + 병) · 정장 손님들 박수 · 나는 병을 높이 든다(고정 위치 spot) */
    const diver=addNpc(k.o,-3.6,-2.4,2.9,{pose:'carry',age:30,male:true,outfit:GKOUT(0x1a3a6a,0x0a1a3a,{jacket:0x1a3a6a,cap:0xffb42a,shoe:0x1a1a22})});
    const guests=[[-6,2.8,.3,'clap',false,0xc8283a],[-3.2,3.6,.1,'wave',true,0x2a2a32],[3.6,3.2,-.3,'clap',false,0xf4f4f6],[6.4,2.4,-.5,'wave',true,0x2a3a5a],[-8.4,.4,.8,'clap',true,0x5a2a3a],[8.4,.6,-.8,'clap',false,0x2a6a5a]];
    const gn=guests.map(([x,z,y,po,m,c],i)=>addNpc(k.o,x,z,y,{pose:po,age:36+i*3,male:m,outfit:GKOUT(c,0x1a1a22,{jacket:c,skirt:!m,tie:0xd8b050})}));
    /* 높이 든 병: 주인공 손 위쪽에 뜬 큰 병(황금 라벨) + 반짝 */
    const hb=BOTTLE(k,.4,2.95,1.8,0x1a3a1a,false,true);hb.scale.setScalar(1.5);const lab=new THREE.Mesh(new THREE.PlaneGeometry(.3,.22),new THREE.MeshBasicMaterial({color:0xf4d878}));lab.position.set(0,.3,.095);hb.add(lab);
    const sp=[];for(let i=0;i<16;i++)sp.push(G(k,.09,.09,.09,0xfff0b0,0,0,0));
    k.ticks.push(T=>{fish.forEach(o=>{const x=((T*o.sp*1.6+o.ph*3)%32)-16;o.g.position.set(x,o.y+Math.sin(T+o.ph)*.3,o.z);o.g.rotation.y=0;o.g.children[0].scale.x=1.6+.15*Math.sin(T*6+o.ph)});
      jelly.forEach(o=>{o.g.position.set(o.x+Math.sin(T*.3+o.ph)*.8,3.4+Math.sin(T*.7+o.ph)*1.1,o.z);o.g.scale.y=.85+.2*Math.sin(T*1.6+o.ph)});
      bub.forEach(o=>{const q=(T*.12+o.ph)%1;o.m.position.set(o.x+Math.sin(T+o.ph*20)*.3,.4+q*9,o.z);o.m.material.opacity=.5*(1-q)});
      rays.forEach((r,i)=>{r.material.opacity=.07+.06*Math.sin(T*.8+i)});
      hb.position.y=2.95+Math.sin(T*1.4)*.05;hb.rotation.y=T*.5;
      sp.forEach((s,i)=>{const a=T*1.2+i*.4,q=(T*.7+i*.17)%1;s.position.set(.4+Math.cos(a)*(.3+q*.8),3.2+q*.9,1.8+Math.sin(a)*(.3+q*.8));s.scale.setScalar(Math.max(.2,1-q))})});GFIN(k)});
})();
