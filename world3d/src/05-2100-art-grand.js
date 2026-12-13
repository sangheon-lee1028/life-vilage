/* ===== 🖼️ 화가·사진작가 3단계 · 5단계 전용 (거창하게) =====
 * art_glacier  (3) 빙하 호수 오로라 촬영 원정 — 밤하늘을 가르는 거대한 오로라, 물에 비친 빛, 떠다니는 푸른 빙산, 삼각대 카메라 줄, 별 궤적, 원정대
 * art_immerse  (5) 거장 회고전 · 360도 몰입형 미술관 — 사방 벽과 바닥에 붓질이 소용돌이치며 흐르고, 공중에 매달린 대형 원화, 관객 수백 명, 개막 리본
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('art-grand scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const PARKA=(i)=>GKOUT([0xe8401a,0x2a6ae8,0xf4c020,0x3aa86a][i%4],0x2a2a38,{jacket:[0xe8401a,0x2a6ae8,0xf4c020,0x3aa86a][i%4],cap:0x2a2a38});

  /* ===================== 🌌 빙하 호수 오로라 촬영 원정 (3) ===================== */
  W(()=>{const k=init(GK('art_glacier',70,60,40,0x2a3a4a,0x02040e,0x1a2a3a,'concrete',{pos:[10,3.4,16],look:[-2,3.6,-10]},{hemi:.4,sun:.08},0x02040e,{x:1.6,y:0,z:4,yaw:-2.8}));const{B,M}=k;
    OPEN(k,['#01020a','#04102a','#0a1e3a']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 검은 화산 모래 해변 + 빙하 호수 (거울) */
    const beach=k.M(new THREE.PlaneGeometry(120,30),0x1a1a20,0,0,10,0x05050a);beach.rotation.x=-PI/2;
    const lake=k.M(new THREE.PlaneGeometry(200,90),0x0a1a2a,0,-.05,-50,0x041020);lake.rotation.x=-PI/2;
    /* 별 · 별 궤적 (긴 노출 원호) */
    for(let i=0;i<200;i++)G(k,.2,.2,.2,0xffffff,-80+(i*37)%160,10+((i*13)%50),-100-(i%7)*3);
    const trails=[];for(let i=0;i<14;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(20+i*3.2,.05,4,60,PI*.35),new THREE.MeshBasicMaterial({color:0xd8e8ff,transparent:true,opacity:.35}));t.position.set(10,40,-110);t.rotation.z=PI*.55;k.root.add(t);trails.push(t)}
    /* 거대한 오로라 커튼 3겹 (물결) + 호수에 비친 오로라 */
    const aur=[];for(let i=0;i<4;i++){const cv=document.createElement('canvas');cv.width=256;cv.height=128;const c=cv.getContext('2d');const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(200,80,255,0)');g.addColorStop(.3,['rgba(80,255,150,.85)','rgba(120,230,255,.7)','rgba(210,110,255,.7)','rgba(80,255,180,.6)'][i]);g.addColorStop(1,'rgba(40,255,140,0)');c.fillStyle=g;c.fillRect(0,0,256,128);
      const tex=new THREE.CanvasTexture(cv);for(const flip of[1,-1]){const geo=new THREE.PlaneGeometry(180,26,60,1);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,opacity:flip>0?1:.35}));m.position.set(0,flip>0?28+i*3:-14-i*2,-70-i*8);m.scale.y=flip;k.root.add(m);aur.push({m,base:geo.attributes.position.array.slice(),i})}}
    /* 떠다니는 푸른 빙산 · 해변의 얼음 조각 (다이아몬드 해변) */
    const bergs=[];for(let i=0;i<9;i++){const b=k.M(new THREE.DodecahedronGeometry(2+(i%3)*1.4,0),0xa8d8ff,-30+i*7.4,0,-14-(i%3)*10,0x2a5a8a);b.scale.y=.7;bergs.push(b)}
    const ice=[];for(let i=0;i<30;i++){const c=k.M(new THREE.OctahedronGeometry(.25+(i%3)*.15),0xd8f0ff,-14+(i*37)%28,.15,2+(i*13)%10,0x4a8aaa,.85);ice.push(c)}
    /* 삼각대 카메라 줄 (빨간 녹화등) · 원정대 · 헤드랜턴 · 캠핑카 */
    const recs=[];for(let i=0;i<6;i++){const x=-8+i*3.4,z=5+(i%2)*1.2;const g=new THREE.Group();g.position.set(x,0,z);k.root.add(g);for(const a of[0,2.1,4.2])Bx(g)(.04,1.5,.04,0x2a2a2a,Math.cos(a)*.25,.75,Math.sin(a)*.25,{ns:true});Bx(g)(.3,.22,.4,0x14141a,0,1.6,0);recs.push(G(k,.05,.05,.05,0xff2a2a,x+.12,1.72,z+.2))}
    [[-6,6.8,-2.6],[4,7.2,-3],[9,6,-2.4]].forEach(([x,z,y],i)=>{k.npc(x,z,y,i===1?'film':'readst',i%2===0,30+i*6,PARKA(i));G(k,.12,.08,.08,0xfff4c8,x,1.62,z-.2)});
    const van=new THREE.Group();van.position.set(14,0,9);van.rotation.y=-.5;k.root.add(van);Bx(van)(5,2.4,2.2,0xf4f4f0,0,1.5,0);Bx(van)(1.4,.8,.06,0xffd88a,1,1.8,1.12,{ns:true});
    k.sign('빙하 호수 오로라 원정 · 「북쪽 하늘의 춤」 촬영',0,3.6,-6,11,.8,'#bfe8ff','#02040e',36);
    k.ticks.push(T=>{aur.forEach(r=>{const p=r.m.geometry.attributes.position;for(let j=0;j<p.count;j++){const x=r.base[j*3];p.array[j*3+2]=r.base[j*3+2]+Math.sin(x*.05+T*.5+r.i)*8;p.array[j*3+1]=r.base[j*3+1]+Math.sin(x*.03+T*.35+r.i)*2.4}p.needsUpdate=true});
      trails.forEach((t,i)=>t.rotation.z=PI*.55+T*.01);bergs.forEach((b,i)=>{b.position.y=Math.sin(T*.4+i)*.15;b.rotation.y=T*.02*(i%2?1:-1)});ice.forEach((c,i)=>c.material.opacity=.6+.3*Math.sin(T*2+i));recs.forEach((r,i)=>r.visible=Math.floor(T*1.5+i)%2===0)});GFIN(k)});

  /* ===================== 🌀 거장 회고전 · 360도 몰입형 미술관 (5) ===================== */
  W(()=>{const k=init(GK('art_immerse',44,36,14,0x14141a,0x0a0a14,0x1e1e28,'tile',{pos:[13,5.6,14],look:[-1,4.4,-5]},{hemi:.4,sun:.1},0x05050a,{x:0,y:0,z:-1,yaw:.4}));const{B,M,zb}=k;
    B(44,.2,36,0x05050a,0,14,0,{ns:true});
    /* 사방 벽 + 바닥에 흐르는 붓질 소용돌이 (캔버스 하나를 공유해서 움직임) */
    const cv=document.createElement('canvas');cv.width=512;cv.height=256;const ctx=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);tex.wrapS=THREE.RepeatWrapping;
    const pal=['#1a3a8a','#2a6ad8','#f4c838','#f4e8a0','#3a8ad8','#0a1a4a','#e88a2a'];
    const paint=t=>{ctx.fillStyle='#0a1430';ctx.fillRect(0,0,512,256);for(let i=0;i<14;i++){const cx=(i*97+t*20)%560-24,cy=40+(i*53)%180,r=18+(i%4)*12;for(let j=0;j<9;j++){ctx.strokeStyle=pal[(i+j)%7];ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx,cy,r-j*2,t*.8+j*.5+i,t*.8+j*.5+i+PI*1.4);ctx.stroke()}}
      for(let i=0;i<60;i++){ctx.strokeStyle=pal[i%7];ctx.lineWidth=3;const x=(i*37+t*30)%540-14,y=(i*23)%256;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+16,y-10,x+32,y);ctx.stroke()}
      ctx.fillStyle='#f4e8a0';for(let i=0;i<8;i++){const x=(i*71+t*14)%520,y=20+(i*31)%80;ctx.beginPath();ctx.arc(x,y,6+Math.sin(t+i)*2,0,PI*2);ctx.fill()}tex.needsUpdate=true};paint(0);
    const mat=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});
    const walls=[[0,7,zb+.1,0,44],[0,7,-zb-.1,PI,44],[-21.9,7,0,PI/2,36],[21.9,7,0,-PI/2,36]];walls.forEach(([x,y,z,ry,w])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,14),mat);m.position.set(x,y,z);m.rotation.y=ry;k.root.add(m)});
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(44,36),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:.55}));fl.rotation.x=-PI/2;fl.position.y=.02;k.root.add(fl);
    /* 공중에 매달린 대형 원화 3점 (금빛 액자) */
    const works=[];[['#e8603a','#2a3a8a'],['#3aa86a','#f4e8a0'],['#d8283a','#14141a']].forEach(([a,b],i)=>{const g=new THREE.Group();g.position.set(-10+i*10,7.6,-6);k.root.add(g);Bx(g)(5.4,4,.3,0xd8b048,0,0,0);Bx(g)(.04,6,.04,0x1a1a1a,-2,5,0,{ns:true});Bx(g)(.04,6,.04,0x1a1a1a,2,5,0,{ns:true});
      const p=canvasPlane(5,3.6,250,180,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,a);gr.addColorStop(1,b);c.fillStyle=gr;c.fillRect(0,0,w,h);for(let j=0;j<30;j++){c.strokeStyle=j%2?'rgba(255,255,255,.35)':'rgba(0,0,0,.25)';c.lineWidth=6;c.beginPath();c.moveTo((j*37)%w,(j*53)%h);c.quadraticCurveTo(w/2,h/2,(j*71)%w,(j*29)%h);c.stroke()}},g,0,0,.16);works.push(g)});
    /* 관객 수백 명 (천천히 둘러보는 · 사진 찍는) + 휴대폰 불빛 */
    const aud=[];for(let i=0;i<180;i++){const a=i*2.4,r=4+Math.sqrt(i)*1.25;aud.push({x:Math.cos(a)*r*1.2,z:Math.sin(a)*r*.8+1,yaw:a+PI,top:[0x14141a,0xf4f0e8,0x3a4a6a,0xc87a4a,0x8a3a5a][i%5],bottom:0x1a1a22,ph:i})}PEOPLE(k,aud,{anim:'still'});
    const phones=aud.filter((p,i)=>i%6===0).map(p=>G(k,.12,.2,.03,0xe8f4ff,p.x,2.2,p.z));
    /* 개막 리본 · 거장 이름 · 꽃 화환 */
    const rib=B(6,.1,.1,0xc8283a,0,1.3,2.4,{ns:true});for(const x of[-3,3])B(.08,1.3,.08,0xd8b048,x,.65,2.4,{ns:true});
    k.sign('거장 회고전 · 50년의 붓질',0,12.4,zb+.2,14,1.2,'#f4e8a0','#05050a',52);
    for(const x of[-5,5]){B(.1,2.4,.1,0x5a3a22,x,1.2,3.6,{ns:true});for(let i=0;i<14;i++){const a=i/14*PI*2;SPH(k,.22,[0xf4f0e8,0xd8283a,0xf4c838][i%3],x+Math.cos(a)*.8,2.4+Math.sin(a)*.8,3.6,0x301010)}}
    k.lamp(0,10,0,0xd8e0ff,.8,40);
    k.ticks.push(T=>{if(Math.floor(T*8)!==k._l){k._l=Math.floor(T*8);paint(T)}tex.offset.x=(T*.01)%1;works.forEach((g,i)=>{g.rotation.y=Math.sin(T*.3+i)*.15;g.position.y=7.6+Math.sin(T*.5+i)*.2});
      phones.forEach((p,i)=>p.visible=Math.sin(T*1.7+i)>-.3);rib.visible=Math.floor(T/5)%2===0});GFIN(k)});
})();
