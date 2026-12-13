/* ===== 🎹 피아니스트 2 · 3 · 5단계 전용 (예쁘게) =====
 * piano_blossom (2) 벚꽃길 거리 피아노 — 꽃을 그려 넣은 업라이트 피아노, 흩날리는 꽃잎, 걸음을 멈춘 사람들, 노을빛, 떠오르는 음표
 * piano_lake    (3) 새벽 물안개 호수 위 피아노 — 물 위에 뜬 나무 무대의 그랜드 피아노, 분홍 해돋이, 백조, 연꽃, 뮤직비디오 촬영 보트
 * piano_glass   (5) 별빛 유리 돔 단독 리사이틀 — 밤하늘이 보이는 둥근 유리 홀, 크리스털 샹들리에, 둥글게 둘러앉은 관객, 한 줄기 빛, 꽃바구니
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('piano-pretty scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  /* 그랜드 피아노 (검은 몸통 · 열린 뚜껑 · 건반) — 의자 앞 x,z, 높이 y */
  const GRAND=(k,x,y,z,ry,col)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;k.root.add(g);const c=col||0x0a0a0e;const PB=Bx(g);
    const body=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.35,24,1,false,0,PI),new THREE.MeshLambertMaterial({color:c}));body.scale.set(.9,1,1.6);body.rotation.y=-PI/2;body.position.set(0,.95,-.2);g.add(body);
    PB(1.8,.35,.7,c,0,.95,-.2);const lid=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.04,24,1,false,0,PI),new THREE.MeshLambertMaterial({color:c}));lid.scale.set(.9,1,1.6);lid.rotation.set(-.55,-PI/2,0);lid.position.set(.2,1.6,-.6);g.add(lid);
    PB(1.5,.04,.25,0xf4f4f0,0,1.1,.22);for(let i=0;i<14;i++)PB(.05,.04,.14,0x0a0a0e,-.66+i*.1,1.13,.18,{ns:true});for(const [lx,lz] of[[-.7,.1],[.7,.1],[0,-1.4]])PB(.1,.8,.1,c,lx,.4,lz);PB(.7,.06,.36,c,0,.5,.8);for(const lx of[-.3,.3])PB(.06,.5,.06,c,lx,.25,.8);return g};
  const NOTES=(k,n,x,y,z,col)=>{const ns=[];for(let i=0;i<n;i++){const m=canvasPlane(.4,.5,40,50,(c,w,h)=>{c.fillStyle=col||'#fff';c.font="bold 40px serif";c.fillText(['♪','♫','♩','♬'][i%4],4,42)},k.root,0,0,0);m.material.depthWrite=false;ns.push({m,ph:i/n})}
    return T=>ns.forEach(o=>{const q=(T*.2+o.ph)%1;o.m.position.set(x+Math.sin(q*6+o.ph*9)*1.2,y+q*3.4,z+Math.cos(o.ph*20)*.6);o.m.material.opacity=1-q;o.m.scale.setScalar(.6+q*.6)})};

  /* ===================== 🌸 벚꽃길 거리 피아노 (2) ===================== */
  W(()=>{const k=init(GK('piano_blossom',36,30,14,0xe8d8c8,0xffd8c8,0xc8b8a8,'tile',{pos:[3.6,2.4,3.4],look:[-.6,1.3,-1]},{hemi:1,sun:.85},0xffd8c8,{x:0,y:0,z:.3,yaw:PI,h:.5}));const{B,M}=k;
    OPEN(k,['#8aa8e0','#f8c8d8','#ffd8a8','#fff0d8']);
    /* 벚나무 가로수 두 줄 (꽃 뭉치) */
    const bl=[];for(const s of[-1,1])for(let i=0;i<6;i++){const x=-14+i*5.6,z=s*5;B(.5,3.6,.5,0x5a3a2a,x,1.8,z);for(let j=0;j<7;j++){const b=SPH(k,1.3+(j%3)*.3,[0xffc8dc,0xffb4cc,0xffe0ec][j%3],x+Math.cos(j*1.7)*1.4,4.2+(j%2)*.8,z+Math.sin(j*1.7)*1.2,0x402030);bl.push(b)}}
    /* 길 · 가로등 · 벤치 */
    B(40,.03,4,0xd8c8b0,0,.02,0,{ns:true});for(const x of[-9,9]){B(.12,3.4,.12,0x3a3a42,x,1.7,-2.4,{ns:true});G(k,.4,.3,.4,0xfff0c8,x,3.5,-2.4)}for(const x of[-6,6]){B(2,.1,.6,0x8a6a4a,x,.5,2.6);B(2,.5,.1,0x8a6a4a,x,.8,2.9)}
    /* 꽃 그림 업라이트 피아노 + 의자 */
    const P=new THREE.Group();P.position.set(0,0,-.6);k.root.add(P);const PB=Bx(P);PB(1.8,1.4,.6,0xf4ece0,0,.7,0);PB(1.6,.04,.3,0xf4f4f0,0,.95,.42);for(let i=0;i<14;i++)PB(.05,.04,.16,0x14141a,-.66+i*.1,.98,.38,{ns:true});PB(.6,.06,.36,0xc8a080,0,.5,.9);
    canvasPlane(1.7,.6,170,60,(c,w,h)=>{c.fillStyle='#f4ece0';c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle=['#ff8ab8','#ffc8dc','#8ad8a8'][i%3];c.beginPath();c.arc(12+i*19,30+Math.sin(i)*10,8,0,PI*2);c.fill()}c.fillStyle='#8a5a3a';c.font="bold 12px 'Malgun Gothic',sans-serif";c.fillText('누구나 쳐 보세요',50,56)},P,0,1.15,.31);
    /* 걸음을 멈춘 사람들 (반원) · 강아지 */
    const ppl=[];for(let i=0;i<10;i++){const a=PI*.15+i*PI*.075;ppl.push({x:Math.cos(a)*4.2,z:Math.sin(a)*3+.6,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)+.2),top:[0xffc8dc,0xf4f4f0,0x8ab8e8,0xf4d23a,0xc8a8e8][i%5],bottom:[0x3a4a6a,0xe8d8c0][i%2],ph:i})}PEOPLE(k,ppl,{anim:'wave'});
    /* 꽃잎 · 음표 */
    const pet=[];for(let i=0;i<60;i++)pet.push({m:G(k,.1,.02,.08,[0xffb4cc,0xffe0ec][i%2],0,0,0),ph:(i*.137)%1,x:-16+(i*37)%32,z:-6+(i*17)%12});const nt=NOTES(k,8,0,1.6,0,'#c85a8a');
    k.ticks.push(T=>{nt(T);pet.forEach(o=>{const q=(T*.08+o.ph)%1;o.m.position.set(o.x+Math.sin(T*.6+o.ph*20)*1.4+q*3,6-q*6,o.z+Math.cos(T*.5+o.ph*9));o.m.rotation.set(T*2+o.ph*9,T,0)});bl.forEach((b,i)=>b.rotation.y=Math.sin(T*.4+i)*.05)});GFIN(k)});

  /* ===================== 🦢 새벽 물안개 호수 위 피아노 (3) ===================== */
  W(()=>{const k=init(GK('piano_lake',50,44,20,0x6a8aa8,0xf8c8d8,0x5a7a98,'concrete',{pos:[8,3.6,9],look:[-1,1.6,-3]},{hemi:1,sun:.7},0xf8c8d8,{x:0,y:.6,z:.62,yaw:PI,h:1.1}));const{B,M}=k;
    OPEN(k,['#8a9ad8','#e8b8d8','#ffc8a8','#fff0d8']);if(k.root.children[0])k.root.children[0].visible=false;
    const sun=k.M(new THREE.SphereGeometry(3,24,16),0xffe0b0,-14,3,-60,0xffb880);
    /* 호수 (분홍빛 거울) · 먼 산 · 물안개 */
    const lake=k.M(new THREE.PlaneGeometry(300,200),0xd8b8d0,0,0,-40,0x5a3a5a);lake.rotation.x=-PI/2;
    for(const [x,z,h] of[[-40,-60,14],[-10,-70,20],[24,-64,16],[50,-56,12]])k.M(new THREE.ConeGeometry(h*1.6,h,8),0x8a7aa8,x,h/2-1,z,0x2a1a3a);
    const mist=[];for(let i=0;i<18;i++){const m=SPH(k,3,0xffffff,0,.6,0,0x6a5a6a,.3);m.scale.set(3,.25,1.6);mist.push({m,ph:i/18,z:-20+(i%6)*5})}
    /* 물에 뜬 원형 나무 무대 + 그랜드 피아노 (흰색) */
    k.M(new THREE.CylinderGeometry(3.4,3.4,.6,32),0xc8a070,0,.3,0,0x301808);const rimL=[];for(let i=0;i<20;i++){const a=i/20*PI*2;rimL.push(G(k,.14,.14,.14,0xfff0c8,Math.cos(a)*3.3,.7,Math.sin(a)*3.3))}
    GRAND(k,0,.6,0,PI,0xf4f4f0);
    /* 백조 · 연꽃 · 촬영 보트 */
    const swans=[];for(let i=0;i<3;i++){const g=new THREE.Group();k.root.add(g);const b=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8),new THREE.MeshLambertMaterial({color:0xffffff}));b.scale.set(1.4,.7,1);g.add(b);const n=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,.7,8),new THREE.MeshLambertMaterial({color:0xffffff}));n.position.set(.4,.4,0);n.rotation.z=-.3;g.add(n);const h=new THREE.Mesh(new THREE.SphereGeometry(.1,8,6),new THREE.MeshLambertMaterial({color:0xffffff}));h.position.set(.5,.75,0);g.add(h);const bk=new THREE.Mesh(new THREE.ConeGeometry(.04,.15,6),new THREE.MeshLambertMaterial({color:0xff8a2a}));bk.rotation.z=-PI/2;bk.position.set(.62,.74,0);g.add(bk);swans.push({g,ph:i*2.1})}
    for(let i=0;i<14;i++){const a=i*2.4,r=5+(i%4)*1.6;const pad=k.M(new THREE.CircleGeometry(.5,12),0x4a8a4a,Math.cos(a)*r,.03,Math.sin(a)*r,0x0a2a0a);pad.rotation.x=-PI/2;if(i%2)SPH(k,.18,0xffb4cc,Math.cos(a)*r,.15,Math.sin(a)*r,0x402030)}
    const boat=new THREE.Group();boat.position.set(7,0,4);boat.rotation.y=-.8;k.root.add(boat);Bx(boat)(3,.5,1.2,0x8a6a4a,0,.2,0);for(const a of[0,2.1,4.2])Bx(boat)(.04,1.2,.04,0x2a2a2a,Math.cos(a)*.2,1,Math.sin(a)*.2,{ns:true});Bx(boat)(.3,.25,.45,0x14141a,0,1.7,0);
    k.npc(6.4,4.6,-2.2,'film',true,30,GKOUT(0x2a2a32,0x2a2a32,{}));
    k.sign('뮤직비디오 「새벽의 호수」 촬영',-2,5.4,-6,7,.6,'#fff','#8a5a8a',30);
    const nt=NOTES(k,8,0,1.8,0,'#fff');
    k.ticks.push(T=>{nt(T);mist.forEach(o=>{const q=(T*.02+o.ph)%1;o.m.position.set(-30+q*60,.5,o.z)});rimL.forEach((l,i)=>l.visible=Math.sin(T*2+i)>-.6);
      swans.forEach((s,i)=>{const a=T*.12+s.ph;s.g.position.set(Math.cos(a)*(7+i*1.4),.1,-1+Math.sin(a)*(5+i));s.g.rotation.y=-a-PI/2});boat.position.y=Math.sin(T*1.2)*.06});GFIN(k)});

  /* ===================== ✨ 별빛 유리 돔 단독 리사이틀 (5) ===================== */
  W(()=>{const k=init(GK('piano_glass',52,52,26,0x1a1a24,0x05061a,0x2a2a34,'wood',{pos:[11,6,13],look:[-.5,2.6,-2]},{hemi:.45,sun:.1},0x05061a,{x:0,y:1.2,z:.62,yaw:PI,h:1.7}));const{B,M}=k;
    OPEN(k,['#02020e','#0a0a2a','#1a1a4a']);
    /* 유리 돔 (격자 틀) + 별 · 은하수 */
    const dome=new THREE.Mesh(new THREE.SphereGeometry(24,32,14,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0x8ab8e8,transparent:true,opacity:.08,side:THREE.DoubleSide}));k.root.add(dome);
    const fr=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(24.05,20,8,0,PI*2,0,PI/2)),new THREE.LineBasicMaterial({color:0xd8b048,transparent:true,opacity:.35}));k.root.add(fr);
    const stars=[];for(let i=0;i<200;i++){const a=i*2.4,b=.25+((i*.37)%1)*1.2;stars.push(G(k,.18,.18,.18,[0xffffff,0xd8c8ff,0xffe8c8][i%3],Math.cos(a)*Math.cos(b)*60,Math.sin(b)*60,Math.sin(a)*Math.cos(b)*60))}
    /* 원형 무대 + 흰 그랜드 피아노 (금빛) + 한 줄기 빛 */
    k.M(new THREE.CylinderGeometry(5,5.4,1.2,40),0x14141a,0,.6,0);const ring=k.M(new THREE.TorusGeometry(5.05,.06,6,60),0xd8b048,0,1.21,0,0x8a6a10);ring.rotation.x=PI/2;
    GRAND(k,0,1.2,0,PI,0x0a0a0e);const sp=GBEAM(k,0,9,-.4,0xfff4d8,16,2.4);sp.material.opacity=.18;
    /* 크리스털 샹들리에 (천천히 회전 · 반짝) */
    const ch=new THREE.Group();ch.position.set(0,16,0);k.root.add(ch);const cn=120,im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.2),new THREE.MeshBasicMaterial({color:0xffffff}),cn);im.frustumCulled=false;const d=new THREE.Object3D(),col=new THREE.Color();
    for(let i=0;i<cn;i++){const t=i%5,a=i/cn*PI*2*5,r=[3.4,2.8,2.1,1.4,.7][t];d.position.set(Math.cos(a)*r,-t*.8,Math.sin(a)*r);d.scale.set(1,1.8,1);d.updateMatrix();im.setMatrixAt(i,d.matrix);col.setHex(0xfff4e0);im.setColorAt(i,col)}ch.add(im);
    /* 둥글게 둘러앉은 관객 (계단식) + 꽃바구니 */
    const aud=[];for(let r=0;r<6;r++){const R=8+r*1.7;for(let i=0;i<32+r*4;i++){const a=i/(32+r*4)*PI*2;if(Math.abs(Math.sin(a))<.2&&Math.cos(a)>0&&r<2)continue;aud.push({x:Math.cos(a)*R,y:r*.45,z:Math.sin(a)*R,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),top:[0x14141a,0xf4f0e8,0x8a1a3a,0x2a3a5a][(i+r)%4],bottom:0x14141a,ph:i})}
      const st=new THREE.Mesh(new THREE.CylinderGeometry(R+.85,R+.85,r*.45+.01,48,1,true),new THREE.MeshLambertMaterial({color:0x3a2a2a,side:THREE.DoubleSide}));st.position.y=r*.22;k.root.add(st)}
    PEOPLE(k,aud,{anim:'still'});
    for(const [x,z] of[[-4,3.4],[4,3.4],[-4.4,-3],[4.4,-3]]){k.M(new THREE.CylinderGeometry(.4,.3,.5,12),0xd8b048,x,1.45,z,0x3a2a00);for(let i=0;i<9;i++)SPH(k,.16,[0xf4f0e8,0xd8283a,0xffb4cc][i%3],x+(i%3-1)*.2,1.8+Math.floor(i/3)*.14,z+((i>>1)%2)*.1,0x301010)}
    k.sign('세계 순회 단독 리사이틀 · 매진',0,10,-20,12,1,'#f4e8a0','#05061a',44);
    const nt=NOTES(k,10,0,2.6,0,'#f4e8a0');
    k.ticks.push(T=>{nt(T);ch.rotation.y=T*.08;stars.forEach((s,i)=>s.visible=Math.sin(T*1.1+i*2.3)>-.7);sp.material.opacity=.15+.05*Math.sin(T*1.4);
      if(Math.floor(T*4)!==k._l){k._l=Math.floor(T*4);for(let i=0;i<cn;i++){col.setHSL(.12,.4,.75+.25*Math.max(0,Math.sin(T*3+i*1.7)));im.setColorAt(i,col)}im.instanceColor.needsUpdate=true}});GFIN(k)});
})();
