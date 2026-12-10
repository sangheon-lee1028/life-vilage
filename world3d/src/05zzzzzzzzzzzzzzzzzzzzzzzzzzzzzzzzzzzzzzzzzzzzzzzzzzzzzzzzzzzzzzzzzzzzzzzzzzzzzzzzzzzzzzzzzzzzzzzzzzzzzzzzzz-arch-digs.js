/* ===== ⛏️ 고고학자 발굴 장면 3개 =====
 * arch_dino      (2·3) 공룡 화석 발굴 — 붉은 협곡 바위에서 반쯤 드러난 18m 공룡 뼈, 격자 줄, 붓질하며 날리는 흙먼지, 체로 거르는 조사원
 * arch_shipwreck (3)   바닷속 옛 무역선 발굴 — 햇살 줄기가 내려오는 바닷속, 부서진 배와 도자기 더미, 잠수부들, 떠오르는 인양 풍선, 물고기 떼, 거품
 * arch_crown     (3)   천년 왕릉 금관 발굴 — 열어젖힌 고분 속 나무 덧널, 반짝이며 들어 올려지는 금관, 금 장신구, 숨죽인 조사단과 플래시
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('arch-digs scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*5,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*5,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const DIGGER=(i)=>GKOUT([0xd8c8a0,0x8a9a6a,0xf4f4f6][i%3],[0x6a5a3a,0x4a4a3a][i%2],{cap:0xe8d8a8,shoe:0x5a3a1a});
  /* 격자 줄 (발굴 구역) */
  const GRID=(k,x0,z0,nx,nz,s,y)=>{for(let i=0;i<=nx;i++)k.B(.03,.03,nz*s,0xf4f4f4,x0+i*s,y,z0+nz*s/2,{ns:true});for(let j=0;j<=nz;j++)k.B(nx*s,.03,.03,0xf4f4f4,x0+nx*s/2,y,z0+j*s,{ns:true});for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j+=nz)k.B(.08,.4,.08,0xc8a060,x0+i*s,y+.1,z0+j*s,{ns:true})};

  /* ===================== 🦕 공룡 화석 발굴 (2·3) ===================== */
  W(()=>{const k=init(GK('arch_dino',40,32,14,0xc8885a,0x8ac0e8,0xa86a3a,'concrete',{pos:[9,6.4,10],look:[-2,1.2,-3]},{hemi:1,sun:1},0x8ac0e8,{x:2.6,y:0,z:2.4,yaw:-2.3}));const{B,M}=k;
    OPEN(k,['#4a90e0','#a8d0f0','#f4e0c0']);
    /* 붉은 협곡 바위 (층층 띠) */
    for(let i=0;i<8;i++){const x=-24+i*7,h=8+(i*5)%7;for(let l=0;l<4;l++)B(7,h/4,6,[0xc8784a,0xd8905a,0xb8683a,0xe0a070][l],x,l*h/4+h/8,-14-(i%2)*2)}
    /* 발굴 구덩이 바닥 (조금 어두운 흙) + 격자 */
    B(16,.06,9,0xa86a3a,-3,.03,-3,{ns:true});GRID(k,-11,-7.5,8,4,2,.1);
    /* 공룡 뼈: 두개골 · 목뼈 · 척추 · 갈비 · 다리 · 꼬리 (상아색) */
    const BC=0xeee0c0;const bones=[];const bb=(w,h,d,x,y,z,rx,ry,rz)=>{const b=B(w,h,d,BC,x,y,z);b.rotation.set(rx||0,ry||0,rz||0);bones.push(b);return b};
    bb(1.6,.7,1,-10,.4,-4.4,0,.3,0);bb(.7,.5,.9,-10.9,.36,-4.6,0,.3,0);
    for(let i=0;i<6;i++)bb(.5,.36,.4,-9-i*.0+i*.7,.3,-4.2+i*.12,0,0,0);
    for(let i=0;i<12;i++)bb(.5,.4,.42,-4.6+i*.62,.32,-3.6+Math.sin(i*.3)*.2,0,0,0);
    for(let i=0;i<9;i++){for(const s of[-1,1]){const r=bb(.14,.14,1.6,-3.6+i*.6,.2,-3.6+s*.9,0,0,0);r.rotation.y=s*.15}}
    for(let i=0;i<14;i++)bb(.4-i*.02,.3-i*.01,.36,3.4+i*.55,.24,-3.4+Math.sin(i*.4)*.8,0,0,0);
    for(const [x,z] of[[-2.6,-5.2],[1.4,-5.4],[-2.2,-1.6],[1.8,-1.8]]){bb(.3,.24,2,x,.2,z,0,.4,0);bb(.36,.3,.6,x+.4,.2,z+(z<-3?-1.2:1.2),0,0,0)}
    /* 석고 붕대 감은 뼈 · 도구 · 체 · 양동이 · 손수레 */
    B(1.2,.6,.8,0xf4f4f0,6,.3,1,{ns:true});B(1,.5,.7,0xf4f4f0,7.4,.25,1.4,{ns:true});
    const sieve=new THREE.Group();sieve.position.set(-6,1,1.6);k.root.add(sieve);Bx(sieve)(1.2,.12,.8,0x8a6a3a,0,0,0);Bx(sieve)(1.1,.02,.7,0x9a9aa2,0,-.04,0,{ns:true});
    for(let i=0;i<3;i++)k.M(new THREE.CylinderGeometry(.25,.2,.4,10),[0xe8401a,0x2a6ae8,0xf4c020][i],-8+i*.7,.2,2.4);
    /* 조사원들 (붓질 · 삽질 · 체질) + 흙먼지 */
    const crew=[[-8.6,-2.6,PI,'dig'],[-1,-1.2,PI,'paint'],[4.4,-1.8,PI,'dig'],[-6,2.4,PI,'carry'],[6.6,2.2,-2.6,'readst']];crew.forEach(([x,z,y,p],i)=>k.npc(x,z,y,p,i%2===0,24+i*6,DIGGER(i)));
    const dust=[];for(let i=0;i<20;i++)dust.push({m:SPH(k,.3,0xd8b088,0,0,0,0x3a2010,.5),ph:i/20,src:[[-8.6,-3.6],[-1,-2.2],[4.4,-2.8],[-6,1.6]][i%4]});
    /* 차양 천막 · 표지판 */
    B(6,.1,4,0xf4f0e0,8,3.2,-1);for(const [x,z] of[[5.2,-2.8],[10.8,-2.8],[5.2,.8],[10.8,.8]])B(.1,3.2,.1,0x8a8a8a,x,1.6,z,{ns:true});
    k.sign('초식공룡 전신 화석 발굴 · 길이 18m',-3,9.4,-10.6,12,1,'#fff','#8a3a1a',40);
    k.ticks.push(T=>{sieve.position.x=-6+Math.sin(T*10)*.1;dust.forEach(o=>{const q=(T*.6+o.ph)%1;o.m.position.set(o.src[0]+Math.sin(o.ph*20)*q*1.2,.3+q*1.6,o.src[1]+Math.cos(o.ph*17)*q*.8);o.m.scale.setScalar(.6+q*1.6);o.m.material.opacity=.5*(1-q)});
      bones.forEach((b,i)=>{b.material.emissive&&b.material.emissive.setHex(Math.sin(T*1.5-i*.2)>.92?0x3a3020:0)})});GFIN(k)});

  /* ===================== 🚢 바닷속 옛 무역선 발굴 (3) ===================== */
  W(()=>{const k=init(GK('arch_shipwreck',40,32,18,0xc8b888,0x0a3a6a,0xa89868,'concrete',{pos:[9,6,10],look:[-2,2.4,-4]},{hemi:.7,sun:.3},0x0a3a6a,{x:2,y:1.2,z:2,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#0a5a8a','#0a3a6a','#062848','#041828']);
    /* 바닷속 빛 (햇살 줄기) · 해초 · 바위 */
    const rays=[];for(let i=0;i<7;i++){const r=new THREE.Mesh(new THREE.ConeGeometry(1.4,20,10,1,true),new THREE.MeshBasicMaterial({color:0xa8e8ff,transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false}));r.position.set(-14+i*5,10,-6+(i%3)*3);r.rotation.z=.2;k.root.add(r);rays.push(r)}
    const weeds=[];for(let i=0;i<22;i++){const g=new THREE.Group();g.position.set(-16+(i*7)%32,0,-12+(i*5)%16);k.root.add(g);for(let j=0;j<4;j++)Bx(g)(.12,.8,.06,[0x2a8a5a,0x3aa86a][j%2],0,.4+j*.75,0);weeds.push(g)}
    for(let i=0;i<8;i++){const r=k.M(new THREE.DodecahedronGeometry(1+(i%3)*.5),0x5a6a7a,-16+i*4.6,.4,-12+(i%2)*3,0x0a1a2a);r.scale.y=.6}
    /* 부서진 옛 배 (선체 · 늑골 · 돛대) */
    const ship=new THREE.Group();ship.position.set(-3,0,-5);ship.rotation.set(0,.3,.12);k.root.add(ship);const SB=Bx(ship);
    SB(12,.4,4,0x5a3a22,0,.4,0);for(const s of[-1,1])SB(10,1.6,.3,0x6a4a2a,0,1.2,s*1.9);for(let i=0;i<9;i++)for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(.2,2.6,.2),new THREE.MeshLambertMaterial({color:0x4a2a16}));r.position.set(-5+i*1.2,1.6,s*2);r.rotation.x=s*.3;ship.add(r)}
    const mast=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,7,8),new THREE.MeshLambertMaterial({color:0x4a2a16}));mast.position.set(1,3,0);mast.rotation.z=.9;ship.add(mast);
    /* 도자기 더미 (청자 빛) + 격자 */
    const pots=[];for(let i=0;i<24;i++){const p=k.M(new THREE.CylinderGeometry(.18,.28,.6,10),[0x8ac8b0,0x9ad8c0,0xe8e0d0][i%3],-6+(i%8)*.6,.5+Math.floor(i/8)*.4,-4.6+(i%3)*.4,0x103020);p.rotation.z=(i%5-2)*.3;pots.push(p)}
    GRID(k,-8,-8,6,4,2,.08);
    /* 인양 풍선 + 매달린 항아리 상자 (천천히 떠오름) */
    const lift=new THREE.Group();k.root.add(lift);const bal=new THREE.Mesh(new THREE.SphereGeometry(.9,14,10),new THREE.MeshLambertMaterial({color:0xf4c020,emissive:0x3a2a00}));bal.scale.y=1.3;bal.position.y=2.4;lift.add(bal);Bx(lift)(.03,2,.03,0x2a2a2a,0,1.2,0);Bx(lift)(1.2,.8,.8,0x6a4a2a,0,0,0);
    /* 잠수부 3명 (흔들흔들 떠 있음) + 거품 */
    const divers=[];for(let i=0;i<3;i++){const p=addNpc(k.o,0,0,0,{pose:i===1?'film':'dig',y:1,age:30+i*5,male:i!==2,outfit:GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0xf4c020,shoe:0x2a6ae8})});const tank=B(.3,.6,.3,0xd8d8e0,0,0,0);divers.push({p,tank,x:[-6.6,-1,3.6][i],z:[-2.4,-1.4,-3.6][i],ph:i*2})}
    const bub=[];for(let i=0;i<30;i++)bub.push({m:SPH(k,.08+(i%3)*.04,0xe8f8ff,0,0,0,0x4a8aaa,.6),ph:i/30,d:i%4});
    /* 물고기 떼 */
    const fish=[];for(let i=0;i<24;i++){const f=new THREE.Group();k.root.add(f);Bx(f)(.4,.16,.1,[0xffd23f,0x6ad0ff,0xff8a5a][i%3],0,0,0);Bx(f)(.14,.18,.04,[0xffd23f,0x6ad0ff,0xff8a5a][i%3],-.24,0,0);fish.push({f,ph:i/24})}
    k.sign('수중 발굴 · 800년 전 무역선 · 청자 2만 점',-2,13,-14,13,1,'#bfeaff','#04182a',40);
    k.ticks.push(T=>{rays.forEach((r,i)=>r.material.opacity=.06+.04*Math.sin(T*.8+i));weeds.forEach((g,i)=>g.rotation.z=Math.sin(T*1.2+i)*.25);
      const q=(T*.08)%1;lift.position.set(-1,.8+q*12,-3);bal.scale.set(1+.05*Math.sin(T*3),1.3,1+.05*Math.sin(T*3));
      divers.forEach((d,i)=>{const y=1+Math.sin(T*.9+d.ph)*.3;d.p.g.position.set(k.o.cx+d.x+Math.sin(T*.3+d.ph)*.4,y,d.z);d.tank.position.set(d.x+Math.sin(T*.3+d.ph)*.4,y+1.1,d.z-.3)});
      bub.forEach(o=>{const d=divers[o.d%3];const p=(T*.5+o.ph)%1;o.m.position.set(d.x+Math.sin(o.ph*30+T)*.3,1+p*14,d.z+Math.cos(o.ph*20)*.3);o.m.visible=p<.95});
      fish.forEach(o=>{const a=T*.35+o.ph*1.4;o.f.position.set(4+Math.cos(a)*7+(o.ph*7%1)*1.2,6+Math.sin(a*2)*.6+(o.ph*13%1)*1.6,-4+Math.sin(a)*4);o.f.rotation.y=-a-PI/2})});GFIN(k)});

  /* ===================== 👑 천년 왕릉 금관 발굴 (3) ===================== */
  W(()=>{const k=init(GK('arch_crown',36,30,14,0x8aa85a,0xbfd8f0,0x6a7a4a,'grass',{pos:[6,4.6,7],look:[-2,1.2,-3]},{hemi:1,sun:.85},0xbfd8f0,{x:2.6,y:0,z:1.6,yaw:-2.2}));const{B,M}=k;
    OPEN(k,['#5a9ae8','#a8d0f4','#f4f0dc']);
    /* 큰 고분 (반으로 열린 흙무덤) + 뒤쪽 고분들 */
    const mound=new THREE.Mesh(new THREE.SphereGeometry(9,32,16,PI*.15,PI*1.7,0,PI/2),new THREE.MeshLambertMaterial({color:0x6a9a4a,side:THREE.DoubleSide}));mound.position.set(-3,-1.4,-16);mound.scale.y=.6;k.root.add(mound);
    const cut=k.M(new THREE.CircleGeometry(9,32,0,PI),0x8a6a4a,-3,-1.4,-16,0x1a0a00);cut.rotation.y=PI*.15+PI*1.7-PI;cut.scale.y=.6;cut.material.side=THREE.DoubleSide;
    for(const [x,z,r] of[[-20,-20,7],[12,-22,8],[22,-14,5]]){const m=k.M(new THREE.SphereGeometry(r,20,10,0,PI*2,0,PI/2),0x6a9a4a,x,-1,z,0x0a1a00);m.scale.y=.6}
    /* 나무 덧널 (발굴 구덩이) + 돌무지 */
    B(6,.06,4,0x6a4a2a,-2,.03,-2.6,{ns:true});for(const s of[-1,1]){B(6,.6,.2,0x5a3a1a,-2,.3,-2.6+s*2);B(.2,.6,4,0x5a3a1a,-2+s*3,.3,-2.6)}
    for(let i=0;i<30;i++){const st=k.M(new THREE.DodecahedronGeometry(.3+(i%3)*.1),0x9a9a92,-7+(i%10)*.5,.2+Math.floor(i/10)*.3,-6.4+(i%3)*.4,0x101010)}
    GRID(k,-6,-5,4,3,2,.08);
    /* 금관: 둥근 띠 + 出자 모양 세움 장식 + 곱은옥 · 달개 (반짝) */
    const crown=new THREE.Group();crown.position.set(-2,.4,-2.6);k.root.add(crown);const GD=0xf4c838,GE=0x6a4a00;const band=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.24,24,1,true),new THREE.MeshLambertMaterial({color:GD,emissive:GE,side:THREE.DoubleSide}));crown.add(band);
    const spark=[];for(let i=0;i<5;i++){const a=i/5*PI*2;const g=new THREE.Group();g.position.set(Math.cos(a)*.6,.12,Math.sin(a)*.6);g.rotation.y=-a+PI/2;crown.add(g);const CB=Bx(g);CB(.06,.9,.03,GD,0,.45,0);for(let j=0;j<3;j++){CB(.4,.05,.03,GD,0,.3+j*.25,0);CB(.05,.12,.03,GD,-.18,.36+j*.25,0);CB(.05,.12,.03,GD,.18,.36+j*.25,0)}
      for(let j=0;j<4;j++){const sp=new THREE.Mesh(new THREE.CircleGeometry(.05,8),new THREE.MeshBasicMaterial({color:0xfff0a0,side:THREE.DoubleSide}));sp.position.set((j%2?.15:-.15),.2+j*.2,.03);g.add(sp);spark.push(sp)}
      const jade=new THREE.Mesh(new THREE.TorusGeometry(.06,.03,6,10,PI*1.3),new THREE.MeshLambertMaterial({color:0x3ac88a,emissive:0x0a3a1a}));jade.position.set(0,.6,.04);g.add(jade)}
    const cl=new THREE.PointLight(0xffd870,0,8);cl.position.set(-2,1.6,-2.6);k.root.add(cl);
    const rays=[];for(let i=0;i<10;i++){const r=G(k,.05,2.2,.05,0xfff0a0,-2,1.6,-2.6);r.rotation.z=i/10*PI;rays.push(r)}
    /* 금 장신구 (허리띠 · 귀걸이 · 팔찌) 가 흩어져 있다 */
    for(let i=0;i<8;i++){const t=k.M(new THREE.TorusGeometry(.12,.03,6,12),GD,-4.2+i*.6,.08,-1.4+(i%2)*.4,GE);t.rotation.x=PI/2}
    /* 숨죽인 조사단 (둘러서서) · 기자 플래시 · 천막 */
    const team=[];for(let i=0;i<9;i++){const a=PI*.2+i*PI*.12;team.push({x:-2+Math.cos(a)*4.2,z:-2.6+Math.sin(a)*3.4,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),top:[0xd8c8a0,0x8a9a6a,0xf4f4f6][i%3],bottom:0x6a5a3a,cap:0xe8d8a8,ph:i})}PEOPLE(k,team,{anim:'still'});
    const fl=[];for(let i=0;i<5;i++){const x=-9+i*1.1,z=1.6+(i%2);k.npc(x,z,-2.4,'film',i%2===0,30+i*3,GKOUT(0x2a2a32,0x2a2a32,{}));const f=G(k,.3,.3,.04,0xffffff,x-.3,1.6,z-.4);f.visible=false;fl.push(f)}
    B(6,.1,4,0xf4f0e0,9,3,-4);for(const [x,z] of[[6.2,-5.8],[11.8,-5.8],[6.2,-2.2],[11.8,-2.2]])B(.1,3,.1,0x8a8a8a,x,1.5,z,{ns:true});
    const cap=k.sign('천년 왕릉 금관 출토! 「우리가 해냈다」',-2,7.6,-12,12,1,'#fff','#8a6a1a',42);
    k.ticks.push(T=>{const q=(T*.1)%1,up=q<.4?q/.4:1;crown.position.y=.4+up*1.2;crown.rotation.y=T*.25;cl.intensity=up*3;
      rays.forEach((r,i)=>{r.visible=up>.8;r.position.y=crown.position.y+.4;r.rotation.z=i/10*PI+T*.3;r.scale.y=.8+.3*Math.sin(T*3+i)});
      spark.forEach((s,i)=>{s.lookAt(k.root.localToWorld(new THREE.Vector3(6,4.6,7)));s.material.color.setHSL(.13,1,.6+.35*Math.max(0,Math.sin(T*5+i*1.7)))});
      fl.forEach((f,i)=>f.visible=up>.9&&Math.sin(T*7+i*9)>.9);cap.visible=up>.95});GFIN(k)});
})();
