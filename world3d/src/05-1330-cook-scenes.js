/* ===== 요리 장면 5개: 1~2단계(작게) 분식 노점 · 뒷주방 재료 손질 / 4~5단계(크게) 국빈 만찬 · 미슐랭 오픈 키친 · 세계 요리 대회 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const CHEF=(hat)=>GKOUT(0xf4f4f6,0x2a2a32,{jacket:0xf4f4f6,cap:hat===false?null:0xf4f4f6});
  const APRON=(c)=>GKOUT(0xf4ecd8,0x3a3a4a,{jacket:c||0x8a6a4a,cap:0xf4f4f6});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const tall=(k,x,z,y)=>{k.B(.36,.5,.36,0xf4f4f6,x,y||2.05,z,{ns:true})};   // 높은 셰프 모자
  const steamOf=(k,arr,x,y,z,n)=>{for(let i=0;i<(n||4);i++)arr.push([G(.2,.2,.2,0xffffff,x,y,z,k.root),x,y,z,i])};
  const steamTick=(arr,T)=>arr.forEach(([s,x,y,z,i],j)=>{const u=((T*.5+i/4+j*.03)%1);s.position.set(x+Math.sin(T*2+j)*.15,y+u*1.4,z);s.scale.setScalar(1-u*.8)});

  /* ===== 🍢 1~2단계: 분식 노점 — 떡볶이 철판 하나, 손님 몇 명 ===== */
  (function(){
    const k=init(GK('cook_street_cart',14,10,5,0x6a6a72,0x8a9ab0,0x4a4a52,'asphalt',{pos:[7,4.6,7],look:[0,1.1,-1.2]},{hemi:.9,sun:.6},0xc8d8e8));const{B,M,zb}=k;
    B(4,1,1.6,0xd8402a,0,.5,-1.6);B(4.2,.08,1.8,0xb8b8c0,0,1.04,-1.6,{ns:true});for(const [dx,dz] of[[-1.9,-.7],[1.9,-.7],[-1.9,.7],[1.9,.7]])B(.08,2.4,.08,0x8a8a94,dx,2.2,-1.6+dz,{ns:true});
    k.M(new THREE.BoxGeometry(4.6,.1,2.4),0xe87a2a,0,3.4,-1.6,0x4a1a00,.8);k.sign('맛나 분식',0,3.05,-.45,3,.5,'#fff','#d8402a',26);
    B(1.8,.1,1,0x2a2a2a,-.6,1.12,-1.7);for(let i=0;i<14;i++)B(.12,.08,.4,0xe8401a,-1.3+(i%7)*.2,1.2,-1.9+Math.floor(i/7)*.35,{ns:true});
    for(let i=0;i<5;i++)B(.06,.06,.7,0x8a6a3a,1.1+i*.14,1.3,-1.5,{ns:true});k.M(new THREE.CylinderGeometry(.35,.35,.4,12),0xb8b8c0,1.4,1.3,-1.9);
    const st=[];steamOf(k,st,-.6,1.3,-1.7,4);steamOf(k,st,1.4,1.5,-1.9,3);
    k.npc(-.2,-2.8,0,'idle',false,46,APRON(0xe8608a));
    for(let i=0;i<3;i++)k.npc(-1.6+i*1.6,.4,PI,i===1?'cheers':'idle',i%2===0,17+i*2,GKOUT(PAL[i+1],0x2a2a3a));
    B(.6,.4,.6,0x3a6ae8,4,.2,1);B(.6,.4,.6,0x3a6ae8,4.8,.2,1);
    k.lamp(0,3,-1,0xffe0b0,.8,10);
    k.ticks.push((T)=>steamTick(st,T));GFIN(k);
  })();

  /* ===== 🧅 1~2단계: 뒷주방 재료 손질 — 양파 산더미, 칼질, 설거지 더미 ===== */
  (function(){
    const k=init(GK('cook_prep_corner',14,10,5,0xcfd4d8,0xe8ecec,0x8a9a9a,'concrete',{pos:[7,4.8,7],look:[0,1.1,-1.4]},{hemi:1,sun:.5},0xe8ecec));const{B,M,zb}=k;
    B(5,.9,1.2,0xb8bcc4,-1.5,.45,-2.6);B(5,.06,1.3,0xe0e4e8,-1.5,.92,-2.6,{ns:true});B(1.6,.4,.8,0xd8c8a8,-1.5,.98,-2.5,{ns:true});
    const knife=grp(k,-1.2,1.1,-2.4);Bx(knife)(.5,.05,.1,0xcfd4dc,0,0,0,{ns:true});Bx(knife)(.2,.08,.12,0x2a2a2a,-.35,0,0,{ns:true});
    for(let i=0;i<26;i++)k.M(new THREE.SphereGeometry(.16,8,6),i%3?0xd8a86a:0xf4e8d0,-3.6+(i%6)*.3,.2+Math.floor(i/6)*.22,-1+((i*7)%3)*.25);
    for(let i=0;i<12;i++)k.M(new THREE.SphereGeometry(.14,8,6),0xb8884a,2.6+(i%4)*.26,.16+Math.floor(i/4)*.2,-1);
    B(2.4,.9,1.2,0xb8bcc4,3.4,.45,-2.8);B(1.6,.3,.9,0x8ac8e8,3.4,.8,-2.8,{ns:true});for(let i=0;i<9;i++)k.M(new THREE.CylinderGeometry(.3,.3,.04,14),0xf4f4f4,3.4+(i%2)*.1,1+i*.05,-3.2);
    const bub=[];for(let i=0;i<8;i++)bub.push(G(.12,.12,.12,0xffffff,3.4,1,-2.8,k.root));
    k.npc(-1.5,-1.7,PI,'idle',true,19,APRON(0x5a6a7a));k.npc(3.4,-1.9,PI,'idle',false,21,APRON(0x6a8a6a));
    k.npc(4.6,1.6,face(4.6,1.6,-1.5,-2),'wave',true,46,CHEF());tall(k,4.6,1.6);
    for(let i=0;i<3;i++)B(.8,.8,.8,0x8a6a4a,-5.6,.4+i*.8,1.4,{ns:true});k.sign('재료 손질 300인분',-1.5,3.6,zb+.2,5,.6,'#fff','#4a5a5a',26);
    k.lamp(0,4,-1,0xfff8f0,.9,12);
    k.ticks.push((T)=>{knife.position.y=1.1+Math.abs(Math.sin(T*10))*.18;knife.position.x=-1.2+((T*.6)%1)*.6;bub.forEach((b,i)=>{const u=((T*.6+i/8)%1);b.position.set(3.4+Math.sin(i*2)*.6*u,.95+u*.8,-2.8+Math.cos(i*2)*.3);b.visible=u<.9})});
    GFIN(k);
  })();

  /* ===== 🏛️ 4~5단계: 국빈 만찬 대연회 — 은빛 돔 접시를 든 웨이터 행렬, 얼음 백조 ===== */
  (function(){
    const k=init(GK('cook_grand_banquet',40,28,12,0x8a1a2a,0xf4ecdc,0xb8944a,'carpet',{pos:[22,11,20],look:[0,1.6,-4]},{hemi:.9,sun:.4},0x2a1a14));const{B,M,zb}=k;
    k.sign('국빈 만찬 · 정상회담 기념 500인',0,9.4,zb+.2,14,1.2,'#ffe27a','#6a1a1a',46);
    for(let i=0;i<5;i++){const x=-14+i*7;k.M(new THREE.SphereGeometry(1,10,8),0xfff4d8,x,9,-3,0x8a7a40);k.lamp(x,8.4,-3,0xffe8c0,.5,16)}
    for(let t=0;t<4;t++){const x=-12+t*8;B(2.2,.1,16,0xf4f4f6,x,.9,-2);for(let i=0;i<7;i++){for(const s of[-1,1]){k.chair(x+s*1.6,-8+i*2.2,0x8a1a2a);k.npc(x+s*1.6,-8+i*2.2,s>0?-PI/2:PI/2,'sit',(i+t+s)%2===0,34+((i*7+t*5)%30),(i+t)%2?SUIT(0x14141a,PAL[(i+t)%8]):DRESS(PAL[(i*3+t)%8]))}k.M(new THREE.CylinderGeometry(.3,.3,.04,12),0xffffff,x-.5,.96,-8+i*2.2);k.M(new THREE.CylinderGeometry(.3,.3,.04,12),0xffffff,x+.5,.96,-8+i*2.2)}for(let i=0;i<3;i++)k.M(new THREE.CylinderGeometry(.06,.1,.8,8),0xd8b84a,x,1.35,-6+i*4)}
    B(10,1,2.4,0xf4f4f6,0,.5,zb+2);const swan=grp(k,0,1,zb+2);const sb=Bx(swan);const ice=0xbfe8ff;sb(1.6,.9,1,ice,0,.6,0);sb(.3,1.4,.3,ice,.7,1.5,0);sb(.6,.3,.3,ice,.9,2.2,0);sb(1,.6,.1,ice,-.4,1.1,.5);sb(1,.6,.1,ice,-.4,1.1,-.5);
    for(let i=0;i<10;i++)k.walk([[-18,9],[-16,-10],[-14+i%4*.3,-10],[-15,9]].map(p=>[p[0]+i*.15,p[1]]),.8,i*3.4,i%2===0,26+i*2,GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x14141a}));
    k.npc(-17,-11,PI/2,'wave',true,50,CHEF());tall(k,-17,-11);for(let i=0;i<6;i++){k.npc(-19,-9+i*1.6,PI/2,'idle',i%2===0,24+i*3,CHEF());tall(k,-19,-9+i*1.6)}
    const domes=[];for(let i=0;i<6;i++){const d=k.M(new THREE.SphereGeometry(.4,10,6,0,PI*2,0,PI/2),0xd8d8e0,-17.4+i*.2,1.7,-7+i*1.6);domes.push(d)}
    for(let i=0;i<4;i++)k.npc(-4+i*2.6,9.4,PI,'film',i%2===0,30+i*4,GKOUT(0x2a2a32,0x2a2a32));
    k.ticks.push((T)=>{domes.forEach((d,i)=>{d.position.y=1.7+Math.abs(Math.sin(T*2+i))*.08});swan.rotation.y=Math.sin(T*.3)*.2});
    GFIN(k);
  })();

  /* ===== ⭐ 4~5단계: 미슐랭 3스타 오픈 키친 — 셰프 군단, 플람베 불길, 별 세 개 ===== */
  (function(){
    const k=init(GK('cook_open_kitchen',36,24,10,0x2a2a32,0x14141a,0xb8944a,'concrete',{pos:[20,10,18],look:[0,1.8,-4]},{hemi:.75,sun:.35},0x0a0a0e));const{B,M,zb}=k;
    const stars=[];for(let i=0;i<3;i++){const s=k.M(new THREE.OctahedronGeometry(.7),0xffd23f,-2+i*2,8.4,zb+.5,0x8a6a00);stars.push(s)}k.sign('MICHELIN ★★★',0,7,zb+.3,8,.9,'#ffe27a','#14141a',44);
    B(28,1,2,0xcfd4dc,0,.5,-6);B(28,.08,2.1,0x8a8a94,0,1.04,-6,{ns:true});B(28,1,1.4,0x5a3a22,0,.5,-2.6);B(28.2,.1,1.5,0xd8b84a,0,1.04,-2.6,{ns:true});
    for(let i=0;i<9;i++)G(.9,.04,.9,0xff6a2a,-12+i*3,1.08,-6,k.root);
    const flames=[];for(let i=0;i<4;i++){const x=-9+i*6;for(let j=0;j<5;j++)flames.push([G(.4,.6,.4,j%2?0xff7a1a:0xffd23f,x,1.3,-6,k.root),x,j])}
    for(let i=0;i<16;i++){const x=-13+i*1.75;k.npc(x,-7.4,0,'idle',i%2===0,22+((i*5)%25),CHEF());tall(k,x,-7.4)}
    k.npc(0,-4.4,0,'wave',true,48,GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0x14141a}));
    const plates=[];for(let i=0;i<10;i++){const p=k.M(new THREE.CylinderGeometry(.32,.32,.04,14),0xffffff,-9+i*2,1.12,-2.6);plates.push(p);k.M(new THREE.SphereGeometry(.12,8,6),PAL[i%8],-9+i*2,1.2,-2.6)}
    for(let i=0;i<10;i++){const x=-11+i*2.4;k.chair(x,-.6,0x5a3a22);k.npc(x,-.6,PI,i%3===0?'cheers':'sit',i%2===0,30+i*3,i%2?SUIT(0x2a2a3a,PAL[i%8]):DRESS(PAL[(i+3)%8]))}
    for(let i=0;i<8;i++)G(1.6,.3,.6,0xfff4d0,-12+i*3.4,8.8,-5,k.root);
    const fl=k.lamp(0,2,-6,0xff8a3a,1.4,16);
    k.ticks.push((T)=>{flames.forEach(([f,x,j],i)=>{const burst=Math.sin(T*1.4+x)>.4;const s=burst?.8+Math.abs(Math.sin(T*12+i))*1.4:.3;f.scale.set(s,s*1.6,s);f.position.y=1.3+j*.3*s});stars.forEach((s,i)=>{s.rotation.y=T*1.5+i;s.scale.setScalar(1+Math.abs(Math.sin(T*2+i))*.25)});fl.intensity=1.2+Math.sin(T*11)*.4});
    GFIN(k);
  })();

  /* ===== 🏆 4~5단계: 세계 요리 대회 결승 — 국가별 조리 부스 · 카운트다운 · 국기 응원단 ===== */
  (function(){
    const k=init(GK('cook_world_contest',42,28,14,0x2a2a38,0x1a1a2a,0xd8b84a,'concrete',{pos:[23,13,22],look:[0,2,-4]},{hemi:.85,sun:.35},0x0a0a14,{x:1,y:0,z:3.8,yaw:Math.PI}));const{B,M,zb}=k;
    B(14,4,.2,0x08080e,0,9,zb+.3,{ns:true});const clock=k.sign('05:00',0,9.2,zb+.42,6,2.4,'#ff4a4a','#08080e',150);k.sign('WORLD CHEF CHAMPIONSHIP · FINAL',0,11.8,zb+.3,18,1.2,'#ffe27a','#14141a',50);
    const cc=['#c83a3a','#2a4a9a','#f4d83a','#3aa86a','#e8608a','#8a3ac8'];const nm=['한국','프랑스','일본','이탈리아','미국','태국'];
    const st=[];for(let i=0;i<6;i++){const x=-15+i*6;B(4.4,1,2,0xcfd4dc,x,.5,-5);B(4.6,.08,2.1,0x8a8a94,x,1.04,-5,{ns:true});B(4.4,3,.1,parseInt(cc[i].slice(1),16),x,2.6,-6.1,{ns:true});k.sign(nm[i],x,3.8,-6,2.4,.6,'#fff',cc[i],28);
      k.npc(x-.8,-3.8,PI,'idle',true,30+i*2,CHEF());tall(k,x-.8,-3.8);k.npc(x+.8,-3.8,PI,'idle',i%2===0,26+i,CHEF());tall(k,x+.8,-3.8);for(let j=0;j<2;j++){k.M(new THREE.CylinderGeometry(.3,.28,.3,12),0xb8bcc4,x-1+j*2,1.2,-5);steamOf(k,st,x-1+j*2,1.4,-5,2)}}
    B(12,1,1.6,0x14141a,0,.5,1.6);for(let i=0;i<5;i++){k.chair(-4+i*2,2.8,0x14141a);k.npc(-4+i*2,2.8,PI,'sit',i%2===0,50+i*3,SUIT(0x14141a,0xd8b84a))}
    for(let r=0;r<3;r++)for(let c=0;c<13;c++){const x=-17+c*2.8+(r%2)*1.2,z=5.4+r*1.5;k.npc(x,z,PI,(r+c)%3===0?'wave':'cheers',(r+c)%2===0,18+((r*11+c*7)%40),GKOUT(parseInt(cc[(c+r)%6].slice(1),16),0x2a2a3a))}   /* 관중 39명: 응원하는 나라 색 옷 */
    const flags=[];for(let i=0;i<12;i++){const x=-17+i*3.1,z=6+((i*3)%4)*1.1;const f=grp(k,x,2+((i*3)%4)*.3,z);Bx(f)(.04,1,.04,0xcfcfd4,0,.5,0,{ns:true});G(.7,.45,.04,parseInt(cc[i%6].slice(1),16),.37,.8,0,f);flags.push(f)}
    const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-15+i*6,12,-4,[0xfff0c8,0x6aa8ff][i%2],10,1.4));
    k.ticks.push((T)=>{steamTick(st,T);flags.forEach((f,i)=>{f.rotation.z=Math.sin(T*4+i)*.4});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i)*.3});clock.visible=Math.sin(T*2)>-.7});
    GFIN(k);
  })();
})();
