/* ===== 농부 단계별 장면 하나씩 더 (같은 단계의 기존 장면과 같은 크기) =====
 *  1단계 16×11 잡초 뽑기·물 주기 · 2단계 24×16 모내기 · 3단계 32×22 배추·감자 수확 · 4단계 48×30 목장과 축사 · 5단계 76×48 스마트팜 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const FARM=(c)=>GKOUT(c||0x6a8aa8,0x3a4a5a,{cap:0xe8c870});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const SOIL=0x7a5232,SOIL2=0x6a4428;

  /* ===== 🌱 1단계: 잡초 뽑기·물 주기 — 손바닥만 한 텃밭, 물뿌리개, 닭 몇 마리 ===== */
  (function(){
    const k=init(GK('farm_weed',16,11,6,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[9,6.2,9],look:[0,.6,-.6]},{hemi:1,sun:.7},0xbfe0f4));const{B,M,zb}=k;
    for(let r=0;r<3;r++){B(6,.25,.8,SOIL,-1,.12,-2.4+r*1.3);for(let i=0;i<8;i++)k.M(new THREE.SphereGeometry(.14,6,5),0x4a9a3a,-3.6+i*.75,.32,-2.4+r*1.3)}
    const weeds=[];for(let i=0;i<10;i++)weeds.push(k.M(new THREE.ConeGeometry(.08,.35,5),0x8aa83a,-3.4+((i*37)%60)/10,.4,-2.9+((i*13)%30)/10));
    k.npc(-1,-1.2,PI,'feed',true,20,FARM(0x6a8aa8));const can=grp(k,1.6,0,-.6);Bx(can)(.4,.35,.25,0x6ab0e8,0,.7,0,{ns:true});Bx(can)(.5,.06,.06,0x6ab0e8,.35,.85,0,{ns:true});k.npc(1.6,-.2,PI*1.2,'water',false,22,FARM(0xe88a8a));
    const drops=[];for(let i=0;i<10;i++)drops.push(G(.04,.12,.04,0x8ac8f8,0,0,0,k.root));
    B(2,1.4,1.4,0x8a6a4a,5,.7,-3.6);B(2.2,.2,1.6,0xa83a2a,5,1.5,-3.6);for(let i=0;i<3;i++){const c=grp(k,4+i*.9,0,-1.6);const cb=Bx(c);cb(.4,.35,.3,0xf4f4f4,0,.35,0);cb(.18,.2,.18,0xf4f4f4,.22,.55,0);cb(.06,.08,.06,0xe8403a,.22,.7,0,{ns:true});cb(.06,.06,.08,0xf4c23a,.34,.52,0,{ns:true})}
    B(.1,1,.1,0x8a6a4a,-6,.5,3,{ns:true});B(.1,1,.1,0x8a6a4a,6,.5,3,{ns:true});for(let i=0;i<12;i++)B(.08,.8,.08,0xa88a5a,-5.5+i,.4,3,{ns:true});B(12,.06,.06,0xa88a5a,0,.7,3,{ns:true});
    B(.6,.4,.4,0x8a6a3a,-5,.2,1);for(let i=0;i<5;i++)k.M(new THREE.ConeGeometry(.06,.3,5),0x8aa83a,-5.15+i*.08,.5,1);
    k.ticks.push((T)=>{drops.forEach((d,i)=>{const u=((T*1.2+i/10)%1);d.position.set(2.1+u*.6,.8-u*.6,-.6+Math.sin(i)*.15)});weeds.forEach((w,i)=>{w.visible=((T*.3+i*.13)%2)<1.6})});
    GFIN(k);
  })();

  /* ===== 🌾 2단계: 모내기 — 물 댄 논에 줄 맞춰 모를 심는다 ===== */
  (function(){
    const k=init(GK('farm_paddy',24,16,7,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[14,8,13],look:[-.4,.4,-1.4]},{hemi:1,sun:.7},0xbfe0f4));const{B,M,zb}=k;
    for(const [x,z,w,d] of[[-5,-2,10,8],[6,-2,9,8]]){B(w+.6,.3,d+.6,0x8a6a4a,x,.15,z);k.M(new THREE.BoxGeometry(w,.08,d),0x6ab0c8,x,.3,z,0x0a2a3a,.85)}
    const seed=[];for(let r=0;r<10;r++)for(let c=0;c<11;c++){const x=-9.5+c*.9,z=-5.5+r*.8;const m=k.M(new THREE.ConeGeometry(.06,.35,5),0x6ac83a,x,.45,z);seed.push([m,c])}
    for(let r=0;r<10;r++)for(let c=0;c<10;c++)k.M(new THREE.ConeGeometry(.07,.45,5),0x5ab02a,2+c*.9,.5,-5.5+r*.8);
    const workers=[];for(let i=0;i<4;i++){const p=k.npc(-9.5+i*1.6,1,PI,'feed',i%2===0,24+i*6,FARM([0x6a8aa8,0xe88a8a,0xd8c870,0x8ac88a][i]));workers.push(p)}
    B(.06,.06,8,0xf4f4f4,-6,.5,-2,{ns:true});B(.06,.06,8,0xf4f4f4,-3,.5,-2,{ns:true});
    for(let i=0;i<6;i++){B(.5,.3,.4,0x6ac83a,-11+i*.5,.15,4,{ns:true})}B(1.2,.5,.8,0x3a6ae8,-8,.25,5);
    k.npc(-7,5,PI*1.1,'idle',true,58,FARM(0x3a3a4a));k.sign('모내기 · 5월',8,4,zb+.2,4,.6,'#3a5a2a','#f4f0d8',26);
    k.ticks.push((T)=>{const n=Math.floor((T*1.6)%14);seed.forEach(([m,c])=>{m.visible=c<n});workers.forEach((p,i)=>{if(p&&p.g)p.g.position.x=k.root.position.x-9.5+i*1.6+Math.min(n,11)*.0});});
    GFIN(k);
  })();

  /* ===== 🥬 3단계: 배추·감자 수확 — 상자에 담고 경운기 수레에 싣는다 ===== */
  (function(){
    const k=init(GK('farm_harvest',32,22,8,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[18,10,17],look:[-.6,.3,-2]},{hemi:1,sun:.7},0xbfe0f4));const{B,M,zb}=k;
    for(let r=0;r<6;r++){B(12,.3,1,SOIL,-6,.15,-8+r*1.6);for(let i=0;i<10;i++){const x=-11+i*1.1,z=-8+r*1.6;k.M(new THREE.SphereGeometry(.38,8,6),0x7ac85a,x,.6,z).scale.set(1,1.2,1);k.M(new THREE.SphereGeometry(.28,8,6),0xe8f4c8,x,.55,z)}}
    for(let r=0;r<5;r++){B(12,.3,1,SOIL2,7,.15,-8+r*1.8);for(let i=0;i<12;i++)k.M(new THREE.SphereGeometry(.18,6,5),0xc8a070,2+i*.9,.35,-8+r*1.8+.3)}
    const crates=[];for(let i=0;i<9;i++){const g=grp(k,-3+(i%3)*.9,0,3+Math.floor(i/3)*.8);Bx(g)(.8,.5,.6,0xc8a070,0,.25,0);for(let j=0;j<3;j++)Bx(g)(.22,.22,.22,i%2?0x7ac85a:0xc8a070,-.25+j*.25,.55,0,{ns:true});crates.push(g)}
    const til=grp(k,6,0,4);const tb=Bx(til);tb(1.4,.8,1,0x3a8a3a,0,.6,0);tb(.3,.9,.3,0x2a2a2a,.4,1.4,0,{ns:true});for(const dz of[-.6,.6])tb(.8,.8,.2,0x14141a,0,.4,dz,{ns:true});tb(2.6,.7,1.8,0x8a6a3a,-2.2,.6,0);for(let i=0;i<6;i++)tb(.8,.5,.6,0xc8a070,-3+(i%3)*.8,1.2,-.4+Math.floor(i/3)*.8,{ns:true});
    [[-8,-1],[-4,-2],[3,-1.4],[7,-3],[-1,2.2],[2,3]].forEach(([x,z],i)=>k.npc(x,z,i<4?PI:face(x,z,6,4),i===4?'carry':i===5?'carry':'feed',i%2===0,28+i*7,FARM([0x6a8aa8,0xe88a8a,0xd8c870,0x8ac88a,0xc88ae8,0x6a6a7a][i])));
    k.sign('○○농장 수확 · 오늘 배추 300포기',0,5.6,zb+.2,10,.8,'#fff','#3a6a2a',30);
    k.ticks.push((T)=>{til.position.x=6+Math.sin(T*.25)*1.2;crates.forEach((c,i)=>{c.visible=i<3+Math.floor((T*.4)%7)})});
    GFIN(k);
  })();

  /* ===== 🐄 4단계: 목장과 축사 — 넓은 초지, 젖소 떼, 사일로, 우유 트럭 ===== */
  (function(){
    const k=init(GK('farm_ranch',48,30,10,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[26,13,24],look:[-1,.4,-3]},{hemi:1,sun:.75},0xbfe0f4));const{B,M,zb}=k;
    B(16,6,9,0xc83a2a,-12,3,-9);B(16.6,.6,9.6,0x6a6a72,-12,6.3,-9);B(4,4,.2,0xf4f4f4,-12,2,-4.4);k.sign('○○ 목장',-12,5.2,-4.38,5,1,'#fff','#c83a2a',44);
    for(const x of[-2,1]){k.M(new THREE.CylinderGeometry(1.4,1.4,9,16),0xcfd4dc,x,4.5,-10);k.M(new THREE.SphereGeometry(1.4,16,8,0,PI*2,0,PI/2),0x8a8a94,x,9,-10)}
    for(let i=0;i<24;i++){const x=-22+i*2,z=1;B(.14,1.2,.14,0xf4f4f4,x,.6,z,{ns:true})}B(48,.1,.1,0xf4f4f4,0,1,1,{ns:true});B(48,.1,.1,0xf4f4f4,0,.6,1,{ns:true});
    const cows=[];for(let i=0;i<14;i++){const g=grp(k,-8+(i%7)*4+((i*7)%3),0,-4+Math.floor(i/7)*3.4+((i*5)%2));const b=Bx(g);b(1.8,.9,.8,0xf4f4f4,0,1.1,0);b(.6,.5,.5,0xf4f4f4,1.1,1.4,0);b(.4,.3,.4,0xe8b8b8,1.4,1.3,0,{ns:true});for(const [dx,dz] of[[.6,.3],[.6,-.3],[-.6,.3],[-.6,-.3]])b(.2,.7,.2,0xf4f4f4,dx,.35,dz,{ns:true});b(.6,.5,.82,0x14141a,-.3,1.2,0,{ns:true});b(.4,.3,.82,0x14141a,.4,1.3,0,{ns:true});g.rotation.y=(i*1.3)%PI*2;cows.push([g,i])}
    const tr=grp(k,14,0,8);const tb=Bx(tr);tb(4,2,2,0xf4f4f6,0,1.4,0);tb(1.6,1.6,2,0x3a6ae8,2.6,1.2,0);tb(3,.8,2.1,0x6ab0e8,0,1.6,0,{ns:true});for(const dx of[-1.2,1.2,2.6])for(const dz of[-1,1])tb(.7,.7,.25,0x14141a,dx,.35,dz,{ns:true});
    k.npc(6,4,face(6,4,0,-3),'wave',true,46,FARM(0x3a3a4a));k.npc(-4,3,face(-4,3,-8,-3),'feed',false,30,FARM(0xe88a8a));k.npc(10,6,PI,'carry',true,26,FARM(0x6a8aa8));
    for(let i=0;i<5;i++){k.M(new THREE.CylinderGeometry(.6,.6,1,12),0xe8c870,16+(i%3)*1.4,.6,-4+Math.floor(i/3)*1.4).rotation.z=PI/2}
    k.ticks.push((T)=>{cows.forEach(([g,i])=>{g.rotation.y+=Math.sin(T*.3+i)*.002;g.children[1].rotation.x=0;g.position.y=0});tr.position.x=14+Math.sin(T*.2)*3});
    GFIN(k);
  })();

  /* ===== 🚁 5단계: 스마트팜 — 콤바인 행렬, 방제 드론 떼, 태양광, 관제실 ===== */
  (function(){
    const k=init(GK('farm_smart',76,48,16,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[40,26,38],look:[-2,.4,-4]},{hemi:1,sun:.8},0xbfe0f4));const{B,M,zb}=k;
    for(let r=0;r<8;r++)B(56,.4,3,r%2?0xd8b84a:0xc8a83a,-6,.2,-18+r*3.4);
    const cut=G(1,.42,27,0x8a7a4a,-34,.21,-6,k.root);
    const combines=[];for(let i=0;i<3;i++){const g=grp(k,-30,0,-16+i*7);const b=Bx(g);b(4,2.2,2.6,0x3aa83a,0,1.6,0);b(1.6,1.4,2.4,0x2a2a32,-1,3.3,0);b(1.2,.6,3.6,0xe8c23a,2.4,.8,0);b(.3,2.6,.3,0x3aa83a,-1.6,3.2,1,{ns:true});for(const dx of[-1,1])for(const dz of[-1.3,1.3])b(1,1,.3,0x14141a,dx,.5,dz,{ns:true});combines.push(g)}
    const drones=[];for(let i=0;i<10;i++){const g=grp(k,0,6,0);const b=Bx(g);b(.8,.2,.8,0xf4f4f6,0,0,0,{ns:true});const pr=[];for(const [dx,dz] of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])pr.push(b(.7,.03,.1,0x2a2a2a,dx,.18,dz,{ns:true}));const sp=new THREE.Mesh(new THREE.ConeGeometry(1,3,10,1,true),new THREE.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}));sp.position.y=-1.6;g.add(sp);drones.push([g,pr,i])}
    for(let r=0;r<3;r++)for(let c=0;c<10;c++){const p=B(2.4,.1,1.6,0x2a3a6a,18+c*.0+(c%5)*2.8,1.4+r*0,10+r*2.2+(c>4?0:0),{ns:true});p.rotation.x=-.5;p.position.x=20+(c%5)*2.8+(c>4?0:0);p.position.z=10+r*2.2+(c>4?7:0)}
    B(10,4,7,0xf4f4f6,28,2,-14);B(10.4,.4,7.4,0x3a6a2a,28,4.2,-14);B(6,2,.1,0x14141a,28,2.6,-10.44,{ns:true});canvasPlane(5.6,1.8,560,180,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#3aff8a';c.font='bold 30px sans-serif';c.fillText('수확 진행률 62% · 드론 10대 운행',14,46);c.fillStyle='#ffe27a';c.fillText('토양 수분 34% · 오늘 수확 180t',14,100);c.fillStyle='#cfe8f0';c.font='24px sans-serif';c.fillText('○○ 농업법인 스마트팜 관제',14,150)},k.root,28,2.6,-10.38);
    for(let i=0;i<4;i++){k.M(new THREE.CylinderGeometry(2,2,12,16),0xcfd4dc,8+i*5,6,-20);k.M(new THREE.ConeGeometry(2.1,2,16),0x8a8a94,8+i*5,13,-20)}
    k.npc(20,0,face(20,0,-10,-6),'wave',true,52,GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x3a6a2a}));for(let i=0;i<4;i++)k.npc(22+i*1.6,1,face(22+i*1.6,1,-10,-6),'idle',i%2===0,30+i*4,FARM(0x3a6a2a));
    k.sign('○○ 농업법인 · 스마트팜 1,200ha',0,14,zb+.2,24,1.6,'#fff','#3a6a2a',56);
    k.ticks.push((T)=>{const x=-30+((T*1.6)%56);combines.forEach((g,i)=>{g.position.x=x-i*2});cut.scale.x=Math.max(1,(x+34));cut.position.x=-34+(x+34)/2;
      drones.forEach(([g,pr,i])=>{const a=T*.25+i*.63;g.position.set(-10+Math.cos(a)*18,7+Math.sin(T+i)*.5,-6+Math.sin(a)*8);pr.forEach(p=>p.rotation.y=T*30)})});
    GFIN(k);
  })();
})();
