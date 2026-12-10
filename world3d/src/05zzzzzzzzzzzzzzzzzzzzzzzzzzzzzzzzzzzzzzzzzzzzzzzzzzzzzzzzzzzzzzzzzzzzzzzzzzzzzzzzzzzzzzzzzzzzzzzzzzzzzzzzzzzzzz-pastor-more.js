/* ===== ⛪ 목사 장면 4개 =====
 * pastor_crystal  (4·5) 성탄 전야 수정 교회 연합 예배 — 유리 첨탑 대성당, 거대한 파이프 오르간, 흰 성가대 200명, 촛불 수천, 빛의 십자가, 창밖 눈
 * pastor_campfire (1·2) 호숫가 여름 수련회 캠프파이어 찬양 — 별빛 아래 모닥불, 기타 치며 찬양하는 청년들, 반딧불, 텐트, 호수에 비친 달
 * pastor_breadtruck (1) 새벽 다리 밑 밥차 봉사 — 김 나는 국 냄비, 줄 선 사람들, 따뜻한 전구, 다리 위를 지나는 첫차 불빛
 * pastor_island   (2) 배 타고 섬마을 심방 — 작은 통통배, 언덕 위 하얀 섬 교회와 종탑, 손 흔드는 어르신들, 갈매기, 반짝이는 바다
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('pastor-more scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const YOUTH=(i)=>GKOUT([0xff8a5a,0x6ab8e8,0xf4d23a,0x8ad88a,0xc8a8e8,0xf4f4f6][i%6],[0x2a3a5a,0x4a4a52][i%2],{});

  /* ===================== ✨ 성탄 전야 수정 교회 연합 예배 (4·5) ===================== */
  W(()=>{const k=init(GK('pastor_crystal',56,48,32,0xe8e4dc,0x0a1028,0xd8d0c0,'tile',{pos:[13,7,17],look:[-1,7.4,-8]},{hemi:.7,sun:.25},0x050a1e,{x:0,y:1.6,z:-6,yaw:.3}));const{B,M}=k;
    OPEN(k,['#02040e','#0a1430','#1a2a50']);
    /* 유리 첨탑 (투명 삼각 판 · 금빛 틀) */
    const glass=new THREE.MeshLambertMaterial({color:0xbfe0ff,transparent:true,opacity:.18,side:THREE.DoubleSide});
    for(let i=0;i<10;i++){const a=i/10*PI*1.1-PI*.55;const p=new THREE.Mesh(new THREE.PlaneGeometry(6,30),glass);p.position.set(Math.sin(a)*20,15,-8-Math.cos(a)*16);p.rotation.y=-a;p.rotation.x=.12;k.root.add(p);
      const f=B(.2,30,.2,0xd8b048,Math.sin(a)*20+3*Math.cos(a),15,-8-Math.cos(a)*16+3*Math.sin(a),{ns:true});f.rotation.y=-a;f.rotation.x=.12}
    /* 창밖 눈송이 · 별 */
    const snow=[];for(let i=0;i<80;i++)snow.push({m:G(k,.1,.1,.1,0xffffff,0,0,0),ph:(i*.137)%1,x:-30+(i*37)%60,z:-30-(i%6)*2});
    /* 거대 파이프 오르간 (높이 차례) + 빛의 십자가 */
    for(let i=0;i<31;i++){const h=6+Math.abs(15-i)*.0+(15-Math.abs(15-i))*.7;k.M(new THREE.CylinderGeometry(.32,.32,h,10),0xd8c070,-12+i*.8,2+h/2,-20,0x3a2a08)}
    B(26,3,2,0x5a3a22,0,1.5,-19);
    const cross=[G(k,1.2,9,.3,0xfff4d8,0,15,-21.6),G(k,5.4,1.2,.3,0xfff4d8,0,17,-21.6)];const halo=k.M(new THREE.TorusGeometry(4.6,.12,8,48),0xffe8a0,0,16,-21.4,0xffd870);
    const rays=[];for(let i=0;i<12;i++){const r=G(k,.12,14,.05,0xfff0c0,0,16,-21.5);r.rotation.z=i/12*PI;rays.push(r)}
    /* 강단 (흰 계단) + 크리스마스 트리 */
    for(let i=0;i<4;i++)B(14-i*2,.4,5-i*.6,0xf4f0e8,0,.2+i*.4,-7-i*.3);
    for(const x of[-11,11]){for(let i=0;i<4;i++)k.M(new THREE.ConeGeometry(2.4-i*.5,2.4,10),0x1a6a3a,x,1.6+i*1.6,-12,0x0a2a0a);k.M(new THREE.OctahedronGeometry(.5),0xffd23f,x,8.4,-12,0xffd23f)}
    const orn=[];for(let i=0;i<40;i++){const x=(i%2?11:-11)+Math.cos(i*2.3)*(1.8-(i%4)*.35),y=1.6+(i%4)*1.6+.6;orn.push(G(k,.2,.2,.2,[0xff4a4a,0xffd23f,0x6ad0ff,0xffffff][i%4],x,y,-12+Math.sin(i*2.3)*(1.6-(i%4)*.3)))}
    /* 흰 성가대 (계단식 3층) */
    const ch=[];for(let r=0;r<4;r++)for(let c=0;c<22;c++)ch.push({x:-12.6+c*1.2,y:2+r*.7,z:-15.6+r*1.1-.0,yaw:0,top:0xf4f4f6,bottom:0xf4f4f6,ph:c*.2});for(let r=0;r<4;r++)B(28,.7,1.1,0xd8d0c0,0,1.65+r*.7,-15.6+r*1.1);
    PEOPLE(k,ch,{anim:'still'});
    /* 회중 수백 명 (촛불을 든) */
    const cg=[];const cl=[];for(let r=0;r<10;r++)for(let c=0;c<24;c++){const x=-21+c*1.8+(r%2)*.9,z=-1+r*1.7;if(Math.abs(x)<1.4&&r<2)continue;cg.push({x,z,yaw:PI,top:[0x1a1a24,0xc8283a,0x2a3a5a,0xf4f4f6,0x1a5a3a][(c+r)%5],bottom:0x1a1a22,ph:c*.3+r})}
    PEOPLE(k,cg,{anim:'still'});cg.forEach((p,i)=>{if(i%2===0)cl.push(G(k,.08,.14,.08,0xffc060,p.x+.3,1.5,p.z-.2))});
    k.sign('성탄 전야 연합 예배 · 3만 명',0,26.6,-22,14,1.2,'#ffe8a0','#050a1e',52);
    k.lamp(0,14,-18,0xfff0d0,1.8,40);k.lamp(0,10,6,0xffd8a0,.8,40);
    k.ticks.push(T=>{halo.rotation.z=T*.2;rays.forEach((r,i)=>{r.rotation.z=i/12*PI+T*.1;r.scale.y=.8+.25*Math.sin(T*1.5+i)});cross.forEach(c=>c.material.color.setHSL(.12,.9,.88+.06*Math.sin(T*1.2)));
      cl.forEach((c,i)=>c.scale.y=.8+.3*Math.abs(Math.sin(T*6+i*1.3)));orn.forEach((o,i)=>o.visible=Math.sin(T*2+i*1.7)>-.5);
      snow.forEach(o=>{const q=(T*.06+o.ph)%1;o.m.position.set(o.x+Math.sin(T*.5+o.ph*20),30-q*30,o.z)})});GFIN(k)});

  /* ===================== 🔥 호숫가 여름 수련회 캠프파이어 (1·2) ===================== */
  W(()=>{const k=init(GK('pastor_campfire',36,30,14,0x3a5a2a,0x0a1028,0x2a4a1a,'grass',{pos:[7,4,9],look:[-1,1.4,-2]},{hemi:.45,sun:.1},0x050a1e,{x:1.6,y:0,z:1.6,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#02040e','#0a1430','#1a2448']);
    const moon=k.M(new THREE.SphereGeometry(1.8,20,14),0xfff4d8,-10,12,-30,0xe8dcb8);
    for(let i=0;i<120;i++)G(k,.12,.12,.12,0xffffff,-40+(i*37)%80,6+((i*13)%22),-34-(i%5));
    /* 호수 + 달그림자 + 산 */
    const lake=k.M(new THREE.CircleGeometry(16,40),0x1a2a5a,-4,.03,-16,0x0a1430);lake.rotation.x=-PI/2;lake.scale.y=.5;const ref=G(k,.8,.02,5,0xfff4d8,-10,.05,-16);
    for(const [x,z,h] of[[-22,-28,8],[-6,-32,11],[12,-30,9]])k.M(new THREE.ConeGeometry(h*1.4,h,8),0x14203a,x,h/2-1,z,0x05080e);
    /* 모닥불 + 통나무 의자 + 불티 */
    for(let i=0;i<6;i++){const l=B(1,.15,.15,0x6a4a2a,0,.1,0,{ns:true});l.rotation.y=i*PI/6}const fl=[0,1,2,3].map(i=>k.M(new THREE.ConeGeometry(.5-i*.1,1.4-i*.25,8),[0xff4a0a,0xff8a1a,0xffc04a,0xfff0a0][i],0,.7,0,[0xff3a0a,0xff6a1a,0xffa02a,0xffe08a][i]));
    const fireL=new THREE.PointLight(0xff8a3a,2.4,14);fireL.position.set(0,1.4,0);k.root.add(fireL);const emb=[];for(let i=0;i<18;i++)emb.push({m:G(k,.06,.06,.06,0xffb84a,0,0,0),ph:i/18});
    for(let i=0;i<6;i++){const a=i/6*PI*2+.3;const l=k.M(new THREE.CylinderGeometry(.3,.3,2,10),0x6a4a2a,Math.cos(a)*3.2,.3,Math.sin(a)*3.2);l.rotation.z=PI/2;l.rotation.y=-a+PI/2}
    /* 둘러앉아 찬양하는 청년들 (기타 하나) */
    const yp=[];for(let i=0;i<10;i++){const a=i/10*PI*2;if(Math.abs(a-.6)<.4)continue;yp.push([Math.cos(a)*3,Math.sin(a)*3,Math.atan2(-Math.cos(a),-Math.sin(a))])}
    yp.forEach(([x,z,y],i)=>addNpc(k.o,x,z,y,{pose:i===2?'strum':'sit',y:.1,age:18+i%6,male:i%2===0,outfit:YOUTH(i)}));
    /* 텐트 · 랜턴 · 현수막 · 반딧불 */
    for(const [x,z,c] of[[-9,4,0xff8a3a],[-12,1,0x3a8ae8],[8,5,0xf4c020]]){const t=k.M(new THREE.ConeGeometry(1.6,2,4),c,x,1,z,0x1a1a1a);t.rotation.y=PI/4;G(k,.5,.7,.04,0xffd88a,x,.5,z+1.1)}
    const banner=k.sign('여름 수련회 · 「별빛 아래 찬양」',0,4,-7,8,.8,'#ffe8a0','#1a2448',34);for(const x of[-4,4])B(.1,4,.1,0x6a4a2a,x,2,-7,{ns:true});
    const ff=[];for(let i=0;i<30;i++)ff.push({m:G(k,.08,.08,.08,0xd8ff6a,0,0,0),ph:i/30});
    k.ticks.push(T=>{fl.forEach((f,i)=>{f.scale.y=.8+.4*Math.abs(Math.sin(T*8+i*1.7));f.scale.x=.9+.15*Math.sin(T*11+i)});fireL.intensity=2+.6*Math.sin(T*9);
      emb.forEach(o=>{const q=(T*.5+o.ph)%1;o.m.position.set(Math.sin(o.ph*20+T)*.4*q,.8+q*3,Math.cos(o.ph*17)*.4*q);o.m.visible=q<.9});
      ff.forEach(o=>{const a=T*.4+o.ph*20;o.m.position.set(-6+Math.sin(a)*8,1+Math.sin(T*1.3+o.ph*9)*.8+1,-6+Math.cos(a*.7)*5);o.m.visible=Math.sin(T*3+o.ph*40)>-.2});ref.scale.x=1+.3*Math.sin(T*2)});GFIN(k)});

  /* ===================== 🍲 새벽 다리 밑 밥차 봉사 (1) ===================== */
  W(()=>{const k=init(GK('pastor_breadtruck',36,28,14,0x6a6a70,0x1a1e3a,0x4a4a52,'concrete',{pos:[8,3.6,9],look:[-1.4,1.8,-2]},{hemi:.6,sun:.15},0x1a1e3a,{x:1.4,y:0,z:1,yaw:-2.6}));const{B,M}=k;
    OPEN(k,['#0a1028','#3a3a6a','#c87a7a','#f4b48a']);
    /* 큰 다리 (교각 · 상판 · 지나가는 첫차 불빛) + 강 */
    B(60,1.4,6,0x5a5a62,0,9,-8);for(const x of[-14,0,14])B(2,9,3,0x4a4a52,x,4.5,-8);const cars=[];for(let i=0;i<4;i++)cars.push(G(k,1.2,.4,.6,[0xfff4d8,0xff3a3a][i%2],0,10,-8+(i%2?1.2:-1.2)));
    const river=k.M(new THREE.PlaneGeometry(100,14),0x2a3a6a,0,.02,-18,0x0a1430);river.rotation.x=-PI/2;
    /* 밥차 (트럭 + 차양 + 따뜻한 전구) */
    const tr=new THREE.Group();tr.position.set(-4,0,-2);k.root.add(tr);const TB=Bx(tr);TB(6,2.6,2.6,0xf4f4f6,0,1.6,0);TB(2,2,2.4,0xf4f4f6,3.8,1.3,0);TB(1.8,.9,.08,0xa8d8f8,3.9,1.8,1.22,{ns:true});TB(5,.08,1.8,0xff8a5a,0,3.1,1.9);for(const x of[-2.6,2.6])TB(.06,1.5,.06,0xd8d8d0,x,2.4,2.8);
    for(const [x,z] of[[-2,-1.3],[2,-1.3],[-2,1.3],[2,1.3],[4,1.2],[4,-1.2]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.3,14),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(x,.45,z);tr.add(w)}
    const sign=k.sign('🍲 따뜻한 한 끼 나눔',-4,2.8,-.65,4,.6,'#fff','#c84a2a',28);
    const bulbs=[];for(let i=0;i<12;i++)bulbs.push(G(k,.12,.12,.12,0xffd88a,-6.6+i*.5,3-Math.sin(i/11*PI)*.3,.9));
    /* 테이블 · 큰 국 냄비 · 김 · 주먹밥 */
    B(5,.1,1.2,0xd8c8a8,-4,.9,1.6);for(const x of[-6.2,-1.8])B(.1,.9,1,0x8a8a8a,x,.45,1.6,{ns:true});
    const pots=[-5.4,-3.8].map(x=>{k.M(new THREE.CylinderGeometry(.5,.45,.6,16),0xc8c8d0,x,1.25,1.5);return x});const steam=[];pots.forEach(x=>{for(let i=0;i<5;i++)steam.push({m:SPH(k,.25,0xffffff,x,1.7,1.5,0x404040,.4),ph:i/5,x})});
    for(let i=0;i<12;i++)SPH(k,.12,0xf4f4ee,-2.8+(i%4)*.22,1.02,1.4+Math.floor(i/4)*.2,0x303030);
    /* 봉사자 (앞치마) · 줄 선 사람들 · 의자 */
    for(const [x,f] of[[-5,false],[-3.2,true]])k.npc(x,.6,0,'stir',!f,30,GKOUT(0xf4f4f6,0x2a2a32,{jacket:0xe8a050,skirt:f}));
    const q=[];for(let i=0;i<10;i++)q.push({x:-2+i*.9,z:3.4+(i%2)*.4,yaw:-PI/2-.2,top:[0x4a4a52,0x3a3a42,0x5a4a3a,0x2a3a4a][i%4],bottom:0x2a2a32,cap:i%3?0x2a2a2a:null,ph:i});PEOPLE(k,q,{anim:'still'});
    for(let i=0;i<4;i++){B(.5,.5,.5,0x3a6ae8,6+i*1.4,.25,-1);B(1,.06,.6,0xd8c8a8,6.4+i*1.4,.7,-.4)}
    k.ticks.push(T=>{cars.forEach((c,i)=>{c.position.x=(i%2?1:-1)*(-30+((T*8+i*12)%60))});bulbs.forEach((b,i)=>b.visible=Math.sin(T*2+i)>-.8);
      steam.forEach(o=>{const p=(T*.4+o.ph)%1;o.m.position.set(o.x+Math.sin(p*5)*.2,1.6+p*1.8,1.5);o.m.scale.setScalar(.6+p*2);o.m.material.opacity=.4*(1-p)})});GFIN(k)});

  /* ===================== ⛵ 배 타고 섬마을 심방 (2) ===================== */
  W(()=>{const k=init(GK('pastor_island',44,36,16,0xd8c890,0x8ac8f0,0xb8a870,'concrete',{pos:[10,4.6,12],look:[-2,2.4,-4]},{hemi:1,sun:.9},0x8ac8f0,{x:2.4,y:.7,z:3.4,yaw:-2.6}));const{B,M}=k;
    OPEN(k,['#3a90e0','#8ac8f0','#e8f4f8']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 바다 · 반짝이 */
    const sea=k.M(new THREE.PlaneGeometry(300,200),0x2a8ad8,0,-.2,-40,0x0a3a6a);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<50;i++)gl.push(G(k,1,.03,.2,0xf4fcff,-40+(i*37)%80,-.15,-40+(i*23)%60));
    /* 섬 언덕 + 하얀 교회 · 종탑 · 십자가 · 집들 · 선착장 */
    const isl=k.M(new THREE.SphereGeometry(14,24,12,0,PI*2,0,PI/2),0x6a9a4a,-6,-1.4,-14,0x0a2a0a);isl.scale.y=.45;
    const C=new THREE.Group();C.position.set(-6,4.6,-14);k.root.add(C);const CB=Bx(C);CB(4,2.6,3,0xf4f4f6,0,1.3,0);const r=new THREE.Mesh(new THREE.ConeGeometry(2.8,1.4,4),new THREE.MeshLambertMaterial({color:0xc83a2a}));r.rotation.y=PI/4;r.position.y=3.3;C.add(r);
    CB(1.2,3.6,1.2,0xf4f4f6,2.4,1.8,.6);const bell=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,10),new THREE.MeshLambertMaterial({color:0xd8b048}));bell.position.set(2.4,3.2,.6);C.add(bell);CB(.12,1.4,.12,0xd8b048,2.4,4.3,.6);CB(.7,.12,.12,0xd8b048,2.4,4.6,.6);for(let i=0;i<3;i++)CB(.5,.8,.05,0x6ab8e8,-1.2+i*1.2,1.5,1.52,{ns:true});
    for(const [x,z,c] of[[-13,-10,0x3a6ae8],[0,-9,0xf4c020],[-10,-18,0xe8603a]]){B(2.4,1.6,2,0xf4f0e8,x,3.2,z);k.M(new THREE.ConeGeometry(1.9,1,4),c,x,4.5,z,0x101010).rotation.y=PI/4}
    B(2,.3,10,0x8a6a4a,0,.1,-4);for(let i=0;i<5;i++)B(.2,1,.2,0x6a4a2a,(i%2?.9:-.9),-.2,-8+i*2,{ns:true});
    /* 통통배 (주인공이 탄) */
    const boat=new THREE.Group();boat.position.set(2.4,0,3.4);k.root.add(boat);const BB=Bx(boat);BB(5,1,2,0x3a6ae8,0,0,0);BB(5.2,.2,2.2,0xf4f4f6,0,.5,0);BB(1.6,1.4,1.4,0xf4f4f6,-1.2,1.2,0);BB(1.4,.4,.06,0x6ab8e8,-1.2,1.4,.72,{ns:true});BB(.1,1.6,.1,0xf4f4f6,1.6,1.4,0);
    const wake=[];for(let i=0;i<8;i++)wake.push(G(k,.6,.04,.3,0xf4fcff,0,0,0));
    /* 손 흔드는 어르신들 (선착장) · 갈매기 */
    const el=[];for(let i=0;i<6;i++)el.push({x:(i%2?.6:-.6),z:-7.4+i*.9,y:.25,yaw:PI*.8,top:[0xe8a0a8,0x8a6a4a,0xf4f4f6,0x6a8ab8][i%4],bottom:0x4a4a52,hair:0xd8d8d0,ph:i});PEOPLE(k,el,{anim:'wave'});
    const gulls=[];for(let i=0;i<7;i++)gulls.push(G(k,.6,.06,.14,0xffffff,0,0,0));
    k.sign('섬마을 「작은 등대 교회」 심방',-6,11.6,-15,8,.8,'#fff','#2a5a9a',34);
    k.ticks.push(T=>{boat.position.y=Math.sin(T*1.4)*.15;boat.rotation.z=Math.sin(T*1.1)*.05;boat.rotation.x=Math.sin(T*.9)*.03;bell.rotation.z=Math.sin(T*3)*.4;
      wake.forEach((w,i)=>{w.position.set(2.4+3+i*.9,-.1,3.4+Math.sin(T*2+i)*.3);w.scale.x=1-i*.1});gl.forEach((g,i)=>g.visible=Math.sin(T*1.5+i*1.3)>0);
      gulls.forEach((g,i)=>{const a=T*.4+i;g.position.set(-4+Math.cos(a)*(8+i),8+Math.sin(T*2+i)*.6,-8+Math.sin(a)*6);g.rotation.y=-a;g.scale.x=.6+.4*Math.abs(Math.sin(T*7+i))})});GFIN(k)});
})();
