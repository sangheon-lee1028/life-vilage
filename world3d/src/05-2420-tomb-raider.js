/* ===== ⛏ 도굴꾼(고고학자의 반대 직업) 장면 14개 — 지어낸 모험 이야기 =====
 * 1: tr_ledge, tr_grave                    2: tr_blast                     3: tr_traps, tr_boulder
 * 1-2: tr_shaft, tr_tunnel                 2-3: tr_snakes
 * 3-4: tr_wreck                            4: tr_smuggle
 * 4-5: tr_lava, tr_colossus                5: tr_emperor, tr_market
 * 다른 음지 직업과 다른 점: 사람이 아니라 '장소'가 위험하다 — 벼랑·붕괴·함정·독사·용암·상어.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {CAS,DARKC,RICH,IN,OUT,grp,CYL,BAN,beam,DARK,cry,seat,sedan,drum,carton,wheel}=window.VILKIT;
  const PI=Math.PI, JOBN='도굴·밀렵꾼';
  const J=(of)=>{const o=of||GKOUT(0x5a5238,0x3a3424,{jacket:0x4a4430});o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('raider scene '+name,e)}};
  const N=(k,x,z,yaw,pose,i,of,y)=>{k.o.snapSit=1;return addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:i%4!==3,age:25+(i*7)%24,body:'fit',outfit:of||J(),job:of?of._job:JOBN,y:y})};

  /* ---------- 불·흙·바위 ---------- */
  const fx=(k,r,c,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o===undefined?1:o,depthWrite:false}));m.position.set(x,y,z);m.userData.extra=1;k.root.add(m);return m};
  const rock=(k,x,y,z,s,c)=>{const m=k.M(new THREE.DodecahedronGeometry(s),c||0x6a5a4a,x,y,z);m.rotation.set(x,z,y);return m};
  const flame=(k,x,y,z,s)=>{for(let i=0;i<3;i++){const g=glow(.14*s,.3*s,.14*s,[0xff5a10,0xff9a20,0xffd860][i],x+(i-1)*.05*s,y,z+(i%2)*.04,k.root);g.userData.extra=1;k.ticks.push(T=>{const q=.7+Math.abs(Math.sin(T*(9+i*2)+x+i));g.scale.y=q;g.position.y=y+.1*s*q})}};
  const torch=(k,x,y,z,l)=>{k.B(.1,.5,.1,0x4a2a14,x,y-.3,z,{ns:true});k.B(.2,.1,.2,0x2a2a30,x,y-.04,z,{ns:true});flame(k,x,y+.06,z,1);if(l!==false){const p=k.lamp(x,y+.3,z+.5,0xff9a3a,1,9);k.ticks.push(T=>p.intensity=.85+Math.sin(T*11+x)*.15)}};
  const lantern=(k,x,y,z)=>{k.B(.26,.06,.26,0x2a2a30,x,y+.34,z,{ns:true});glow(.2,.26,.2,0xffd060,x,y+.18,z,k.root);k.B(.3,.06,.3,0x2a2a30,x,y+.03,z,{ns:true});k.lamp(x,y+.6,z,0xffc050,.9,8)};
  /* 천장에서 떨어지는 돌과 흙먼지 */
  const fall=(k,x,z,rx,rz,H,n,s)=>{for(let i=0;i<n;i++){const m=rock(k,x,H,z,(s||.12)*(1+(i%3)*.4),i%2?0x7a6a52:0x5a4a3a);m.userData.extra=1;const px=x+((i*.7548)%1-.5)*rx*2,pz=z+((i*.5698)%1-.5)*rz*2;k.ticks.push(T=>{const q=(T*.55+i/n)%1;m.position.set(px,H*(1-q*q),pz);m.rotation.x=T*4+i})}};
  const dust=(k,x,y,z,s,n)=>{for(let i=0;i<(n||5);i++){const m=fx(k,.3*s,0x9a8a70,x,y,z,.4);k.ticks.push(T=>{const q=(T*.3+i/(n||5))%1;m.position.set(x+Math.sin(i*2.4)*q*1.6*s,y+q*1.6*s,z+Math.cos(i*2.4)*q*s);m.scale.setScalar(.5+q*2);m.material.opacity=.42*(1-q)})}};
  const boom=(k,x,y,z,s,per)=>{const parts=[[1,0xfff0a0],[1.5,0xff9a20],[2,0xc8380a]].map(([g,c],i)=>({m:fx(k,.5,c,x,y,z,.9),g,i}));
    const bits=[];for(let i=0;i<14;i++){const b=rock(k,x,y,z,.1*s,0x6a5a4a);b.userData.extra=1;bits.push(b)}
    k.ticks.push(T=>{const q=T%(per||2.4),on=q<1.2;parts.forEach(p=>{p.m.visible=on;if(on){p.m.scale.setScalar(s*(.4+q*1.5)*p.g);p.m.material.opacity=Math.max(0,(.95-p.i*.22)*(1-q/1.2))}});
      bits.forEach((b,i)=>{b.visible=on;if(on){const a=i*2.4;b.position.set(x+Math.abs(Math.cos(a))*q*s*3,y+q*s*(2.4+(i%3))-q*q*s*3,z+Math.sin(a)*q*s*2.2)}})})};
  /* 동굴 벽: 울퉁불퉁한 바위를 벽 따라 */
  const cave=(k,W0,D0,c1,c2,H)=>{for(let i=0;i<Math.round(W0/1.5);i++){const x=-W0/2+.8+i*1.5;for(let j=0;j<Math.round(H/1.6);j++)rock(k,x+((i+j)%2)*.4,.7+j*1.5,-D0/2+.35,.9+((i*7+j*3)%4)*.12,(i+j)%2?c1:c2)}
    for(const s of[-1,1])for(let i=0;i<Math.round(D0*.6/1.6);i++)for(let j=0;j<2;j++)rock(k,s*(W0/2-.2),.7+j*1.5,-D0/2+1.6+i*1.5,.85+((i+j)%3)*.14,(i+j)%2?c1:c2);
    for(let i=0;i<Math.round(W0/1.1);i++){const x=-W0/2+.6+i*1.1;CYL(k,.22+((i*3)%4)*.06,0,.7+((i*7)%5)*.22,i%2?c1:c2,x,H-.3,-D0/2+1.2+((i*5)%3)*.4)}};
  /* ---------- 유물·장비 ---------- */
  const jar=(k,x,y,z,s,c)=>{CYL(k,.16*s,.26*s,.3*s,c||0x9a5a3a,x,y+.15*s,z);CYL(k,.3*s,.26*s,.24*s,c||0x9a5a3a,x,y+.42*s,z);CYL(k,.12*s,.3*s,.14*s,c||0x9a5a3a,x,y+.61*s,z);CYL(k,.17*s,.12*s,.08*s,0xc8a060,x,y+.72*s,z)};
  const idol=(k,x,y,z,s)=>{const g=grp(k.root,x,y,z);for(const [w,h,d,yy] of[[.34,.14,.3,.07],[.26,.34,.2,.31],[.34,.3,.3,.63],[.46,.08,.34,.82],[.2,.14,.2,.93]])glow(w,h,d,0xf4c838,0,yy,0,g);for(const a of[-.09,.09])glow(.07,.06,.02,0x2a1a0a,a,.66,.16,g);for(const a of[-.22,.22])glow(.1,.3,.14,0xd8a828,a,.34,.04,g);g.scale.setScalar(s||1);return g};
  const chest=(k,x,y,z,yaw)=>{const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;b(.9,.45,.55,0x5a3418,0,.23,0);for(const a of[-.34,.34])b(.08,.47,.57,0xc8a030,a,.23,0);const l=b(.9,.12,.55,0x6a4020,0,.66,-.34);l.rotation.x=-1.1;for(let i=0;i<14;i++)glow(.12,.08,.12,i%5?0xf4c838:0x40c8ff,((i*.7548)%1-.5)*.7,.49+(i%3)*.05,((i*.5698)%1-.5)*.36,g)};
  const skull=(k,x,y,z,yaw)=>{const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;b(.26,.2,.24,0xe8e0c8,0,.18,0);b(.18,.1,.18,0xd8d0b8,0,.05,.02);for(const a of[-.06,.06])b(.07,.07,.02,0x14100a,a,.19,.125);b(.4,.05,.07,0xd8d0b8,.3,.03,.1).rotation.y=.5};
  const sack=(k,x,y,z,s)=>{const m=k.M(new THREE.SphereGeometry(.36*s,10,8),0x8a7048,x,y+.3*s,z);m.scale.y=.95;CYL(k,.1*s,.16*s,.2*s,0x7a6038,x,y+.66*s,z);CYL(k,.12*s,.12*s,.05*s,0x2a1a0a,x,y+.6*s,z)};
  const dyn=(k,x,y,z)=>{for(let i=0;i<5;i++)CYL(k,.07,.07,.5,0xc8221a,x+(i-2)*.13,y+.25+(i%2)*.04,z);k.B(.72,.07,.17,0x14141a,x,y+.24,z,{ns:true});const s=glow(.14,.14,.14,0xffe060,x,y+.66,z,k.root);k.ticks.push(T=>{s.visible=(T*9%1)<.6;s.position.x=x+Math.sin(T*23)*.05})};
  const rope=(k,x,y1,y2,z)=>CYL(k,.035,.035,y2-y1,0xb89a60,x,(y1+y2)/2,z);
  const column=(k,x,z,h,c,broken)=>{k.B(1.1,.35,1.1,c,x,.18,z);CYL(k,.38,.44,broken?h*.55:h,c,x,.35+(broken?h*.55:h)/2,z);if(broken){const t=CYL(k,.38,.38,h*.4,c,x+1,.4,z+.5);t.rotation.z=PI/2;t.rotation.y=.6}else k.B(1.1,.35,1.1,c,x,h+.5,z)};
  /* 병마용 같은 석상 병사 */
  const soldier=(k,x,z,yaw,y)=>{const g=grp(k.root,x,y||0,z),b=Bx(g);g.rotation.y=yaw||0;const c=0x9a7658,d=0x7a5a42;for(const a of[-.13,.13])b(.18,.6,.2,d,a,.3,0);b(.54,.72,.32,c,0,.96,0);b(.56,.08,.34,d,0,.82,0);for(const a of[-.34,.34])b(.14,.6,.18,c,a,1.0,0);b(.3,.3,.28,c,0,1.5,0);b(.34,.12,.32,d,0,1.68,0)};
  /* 독사: 마디가 꿈틀 */
  const snake=(k,x,z,a,ph,c)=>{const seg=[];for(let i=0;i<11;i++){const m=k.M(new THREE.SphereGeometry(.17-i*.008,8,6),i%3?c||0x4a7a2a:0xd8c040,x,.1,z);m.userData.extra=1;seg.push(m)}const hd=grp(k.root,x,.3,z),b=Bx(hd);b(.34,.2,.38,c||0x4a7a2a,0,0,0);for(const s of[-.06,.06])glow(.07,.07,.02,0xff2a2a,s*1.5,.06,.2,hd);const tg=glow(.04,.03,.24,0xff3a6a,0,-.02,.3,hd);hd.rotation.y=a;hd.traverse(o=>o.userData.extra=1);
    const dx=Math.sin(a),dz=Math.cos(a);k.ticks.push(T=>{seg.forEach((m,i)=>{const w=Math.sin(T*4+i*.8+ph)*.13,u=(i+1)*.17;m.position.set(x-dx*u+dz*w,.1,z-dz*u-dx*w)});hd.position.y=.28+Math.sin(T*3+ph)*.08;tg.visible=(T*2+ph)%1<.4})};
  const arrow=(k,x0,x1,y,z,off)=>{const g=grp(k.root,x0,y,z),b=Bx(g);b(.8,.05,.05,0x8a5a2a,0,0,0);b(.16,.11,.11,0xc8ccd4,x1>x0?.46:-.46,0,0);b(.18,.16,.02,0xc8302a,x1>x0?-.4:.4,0,0);g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>{const q=(T*.8+off)%1;g.position.x=x0+(x1-x0)*Math.min(1,q*1.6);g.visible=q<.75})};
  const water=(k,x,y,z,w,d,c,op)=>{const m=k.M(new THREE.BoxGeometry(w,.06,d),c,x,y,z,0x04101c,op);m.userData.extra=1;return m};
  const jungle=(k,x,z,s)=>{CYL(k,.14*s,.24*s,3.4*s,0x5a3a22,x,1.7*s,z);for(let i=0;i<7;i++){const g=grp(k.root,x,3.4*s,z);g.rotation.y=i*.9;const l=Bx(g)(1.8*s,.06,.45*s,0x1e5a2a,.85*s,-.18*s,0);l.rotation.z=-.3}};

  /* ============ 1: 달밤의 벼랑길 — 장물을 지고 (짐꾼) ============ */
  W('tr_ledge',()=>{
    const k=OUT('tr_ledge',0x0a0a14,null,{pos:[2.6,7,13.4],look:[0,2.6,-1.6]},{x:1.2,y:3,z:0,yaw:PI/2+.15},{hemi:.75,sun:.3},0x0c1430);const{B}=k;DARK(k,0x0c1430);
    /* 아래는 낭떠러지, 위로는 절벽 */
    B(30,3,2.2,0x5a4a42,0,1.5,0);for(let i=0;i<26;i++)rock(k,-13+i*1.05,.6+((i*7)%4)*.4,1.15,.55+((i*5)%3)*.14,i%2?0x4a3c36:0x5a4a40);
    for(let i=0;i<17;i++)for(let j=0;j<4;j++)rock(k,-13+i*1.6+(j%2)*.7,3.6+j*1.5,-2.2-j*.18,1.05+((i*3+j)%4)*.14,(i+j)%2?0x3a3240:0x4a4048);
    for(let i=0;i<14;i++)CYL(k,0,.4+(i%3)*.2,1.4+(i%4)*.5,0x2a2430,-12+i*1.9,.7,4+((i*7)%3));
    dust(k,-.6,3,1,.6,4);fall(k,3.6,.9,1,.3,5.6,6,.08);
    N(k,-1.4,0,PI/2,'carry',1,null,3);N(k,-4,0,PI/2,'walk',2,null,3);N(k,4,0,PI/2,'carry',0,null,3);
    sack(k,-2.6,3,-.6,.8);
    lantern(k,2.6,3,-.7);lantern(k,-5.4,3,-.7);
    canvasPlane(2.2,2.2,128,128,(c,w,h)=>{c.fillStyle='#f4ecc8';c.beginPath();c.arc(64,64,52,0,PI*2);c.fill();c.fillStyle='#d8cca0';for(const [x,y,r] of[[46,48,10],[80,70,14],[60,90,7]]){c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}},k.root,7.6,9.4,-8);
    cry(k,'발 헛디디면 끝이야!',-1.8,6,.2);
    k.lamp(1,5,3,0xaac0ff,.6,12);GFIN(k);
  });

  /* ============ 1: 한밤 옛 무덤 — 몰래 첫 삽 ============ */
  W('tr_grave',()=>{
    const k=OUT('tr_grave',0x2e3a26,null,{pos:[5,5.4,10],look:[-.4,1.1,-1.6]},{x:-1.6,y:0,z:-.2,yaw:PI/2},{hemi:.55,sun:.18},0x0a0e1c);const{B,M}=k;DARK(k,0x0a0e1c);
    const mound=(x,z,r)=>{const m=M(new THREE.SphereGeometry(r,22,12,0,PI*2,0,PI/2),0x4a6a34,x,0,z);m.scale.y=.6};
    mound(-1,-5,3.4);mound(5.6,-4.4,2.2);mound(-7.4,-3.6,2);
    B(2.4,.04,1.7,0x0e0a06,.3,.03,-.2,{ns:true});for(let i=0;i<22;i++)rock(k,1.9+((i*.7548)%1)*1.4,.12+(i%4)*.09,-1+((i*.5698)%1)*1.8,.2,i%2?0x6a4a2a:0x5a3e22);
    for(const x of[-4.6,3.9]){B(.7,1.5,.25,0x8a8a82,x,.75,-1.8);B(.5,.2,.27,0x7a7a72,x,1.55,-1.8,{ns:true})}
    jar(k,-3,0,1.2,.9);sack(k,-3.8,0,.5,1);idol(k,-2.4,0,1.7,.7);
    N(k,2.6,1.7,-2.4,'dig',1);N(k,5,1.4,.4,'gaze',2);N(k,-6,1.2,1.2,'carry',0);
    lantern(k,.6,0,1.3);
    B(.3,.02,.3,0x2a2a30,6.6,.02,-.6);for(const x of[-9,-6,7,10,12])jungle(k,x,-8-((x+20)%3),1.2);
    cry(k,'쉿, 불빛 낮춰!',5,2,1.4);
    k.lamp(-2,4,3,0x8aa8ff,.5,12);GFIN(k);
  });

  /* ============ 1-2: 수직 갱도 — 밧줄 승강판으로 (위험) ============ */
  W('tr_shaft',()=>{
    const k=IN('tr_shaft',13,10,9,0x08060a,0x3a2e24,0x2a2018,'tile',{pos:[2.6,7.4,11.6],look:[-.2,3.4,-1.2]},{hemi:.55,sun:.14},0x060404,{x:-.6,y:3,z:-1,yaw:.35});const{B,zb}=k;DARK(k,0x060404);
    k.o.spots.stand={x:-.6,y:3,z:-1,yaw:.35};
    cave(k,13,10,0x5a4836,0x4a3a2c,8);
    /* 승강판과 도르래 */
    B(3.4,.2,2.2,0x8a6436,0,2.9,-1);for(const a of[-1.6,1.6])for(const c of[-2,0])rope(k,a,3,9,c);B(4,.3,.4,0x5a3a1a,0,8.8,-1);{const w=CYL(k,.6,.6,.3,0x6a6a72,0,8.3,-1);w.rotation.x=PI/2;k.ticks.push(T=>w.rotation.y=T*2)}
    N(k,1,-1.2,-.4,'idle',1,null,3);lantern(k,1.3,3,-.4);sack(k,-1.4,3,-1.6,.7);
    /* 바닥: 뾰족 바위와 옛 뼈 */
    for(let i=0;i<14;i++)CYL(k,0,.3+(i%3)*.12,.9+(i%4)*.3,0x5a4a3a,-4.6+i*.7,.5,-2+((i*7)%5)*.7);
    for(let i=0;i<5;i++)skull(k,-3.6+i*1.8,0,1.6+(i%2)*.5,i);
    torch(k,-4.6,5,zb+1.6);torch(k,4.6,3.2,zb+1.6);
    N(k,4.6,2,-1.2,'gaze',2);N(k,-4.8,2.4,1.2,'gaze',0);
    fall(k,.4,0,3,1.4,8,12,.09);
    cry(k,'꽉 잡아!',4.6,2,2);
    k.lamp(0,7,2,0xffe0b0,.7,11);GFIN(k);
  });

  /* ============ 1-2: 땅굴 — 무너지는 흙 속에서 ============ */
  W('tr_tunnel',()=>{
    const k=IN('tr_tunnel',14,9,5,0x4a3624,0x5a422c,0x3a2a1a,'tile',{pos:[3.4,4.4,8.6],look:[-.4,1.3,-1.2]},{hemi:.5,sun:.1},0x0a0604,{x:-1.4,y:0,z:-.8,yaw:-PI/2+.4});const{B,zb}=k;DARK(k,0x0a0604);
    cave(k,14,9,0x6a4a30,0x5a3e28,4.4);
    for(const x of[-3.6,.6,4.8]){for(const z of[-3,1])B(.28,3.6,.28,0x8a5a2a,x,1.8,z);const t=B(.34,.3,4.6,0x7a4e24,x,3.7,-1);t.rotation.x=x===.6?.09:0}
    for(const z of[-.3,.7])B(12,.06,.1,0x6a6a72,0,.06,z+.6,{ns:true});for(let i=0;i<15;i++)B(.2,.05,1.4,0x5a3a1a,-5.6+i*.8,.03,.8,{ns:true});
    /* 흙 수레 */
    B(1.6,.7,1,0x5a5a62,2.6,.6,.8);for(const a of[-.6,.6])for(const c of[.3,1.3])CYL(k,.22,.22,.1,0x1c1c20,2.6+a,.22,c).rotation.x=PI/2;for(let i=0;i<9;i++)rock(k,2.1+(i%3)*.45,1.05,.6+Math.floor(i/3)*.2,.24,0x7a5a38);
    for(let i=0;i<16;i++)rock(k,-4.6+((i*.7548)%1)*1.6,.2+(i%3)*.16,-2.4+((i*.5698)%1)*1.4,.34,i%2?0x6a4a30:0x5a3e28);
    N(k,-2.6,-2.1,-2.1,'dig',1);N(k,4.4,-.8,-PI/2,'carry',2);N(k,.8,-2.2,.3,'flinch',0);
    fall(k,.6,-1,1.6,1.4,4.2,18,.1);dust(k,.6,.3,-2.2,.9,6);
    lantern(k,-.4,0,1.9);torch(k,3.4,2.8,zb+1.3);
    cry(k,'빨리 파!',0.8,2,-2.2);
    k.lamp(-2,3,1,0xffd8a0,.7,9);GFIN(k);
  });

  /* ============ 2: 봉인된 문 — 다이너마이트 (난폭) ============ */
  W('tr_blast',()=>{
    const k=IN('tr_blast',18,12,6,0x5a4a38,0x6a583e,0x8a6a3a,'tile',{pos:[2.2,4.8,9.6],look:[0,1.7,-2]},{hemi:.65,sun:.18},0x140c06,{x:-2.6,y:0,z:.4,yaw:PI/2+.3});const{B,zb}=k;DARK(k,0x140c06);
    /* 옛 봉인문 */
    for(const x of[.8,6.2]){B(1,5,1,0x9a8458,x,2.5,zb+.9);for(let i=0;i<4;i++)B(.5,.5,.06,0x5a4a30,x,1+i*1.1,zb+1.43,{ns:true}).rotation.z=PI/4}B(6.6,.9,1.1,0x9a8458,3.5,5.2,zb+.9);
    B(4.4,4.6,.4,0x7a6a48,3.5,2.3,zb+.55);canvasPlane(2.6,2.6,200,200,(c,w,h)=>{c.strokeStyle='#d8b050';c.lineWidth=7;c.beginPath();c.arc(100,100,88,0,PI*2);c.stroke();c.beginPath();c.arc(100,100,46,0,PI*2);c.stroke();for(let i=0;i<8;i++){const a=i*PI/4;c.beginPath();c.moveTo(100+Math.cos(a)*46,100+Math.sin(a)*46);c.lineTo(100+Math.cos(a)*88,100+Math.sin(a)*88);c.stroke()}c.fillStyle='#d8b050';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('封',100,104)},k.root,3.5,2.6,zb+.79);
    for(const x of[2.8,4.4]){const g=grp(k.root,x,0,zb+1.6);dyn({root:g,ticks:k.ticks,B:(w,h,d,c,a,y,z)=>Bx(g)(w,h,d,c,a,y,z),M:(geo,c,a,y,z)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(a,y,z);g.add(m);return m}},0,0,0);g.scale.setScalar(1.6)}
    boom(k,5.4,2.4,zb+1.2,1.3,1.6);boom(k,1.8,1.2,zb+1.6,.8,1.9);
    for(let i=0;i<22;i++)rock(k,1.4+((i*.7548)%1)*5.4,.14+(i%3)*.06,-3+((i*.5698)%1)*1.6,.2,0x8a7450);
    /* 엄폐물 뒤 */
    for(let r=0;r<3;r++)for(let i=0;i<4-(r%2);i++)rock(k,-.9,.32+r*.42,-.9+i*.62+(r%2)*.3,.36,(i+r)%2?0x7a6448:0x6a5440);
    N(k,-2.6,-1.6,PI/2-.2,'flinch',1);N(k,-3.8,1.6,PI/2+.4,'flinch',2);
    for(let i=0;i<3;i++)carton(k,-6.8+i*.9,-3.4,1);BAN(k,'화 약  · 화 기 엄 금',-6,1.9,-2.9,2.6,.5,'#c8221a','#fff','#ffe040');
    drum(k,-7.6,.6,0x4a5a34);torch(k,-3,3.4,zb+.9);torch(k,7.8,3,zb+1.4);
    cry(k,'터진다! 귀 막아!',-2.6,2,-1.6);
    k.lamp(-3,3.6,2,0xffd8a0,.7,10);GFIN(k);
  });

  /* ============ 2-3: 독사 소굴 — 뱀을 밟지 마라 ============ */
  W('tr_snakes',()=>{
    const k=IN('tr_snakes',15,11,5.4,0x1e2a1a,0x3a4a30,0x5a6a3a,'tile',{pos:[2.6,7,9.6],look:[-.2,.8,-1.2]},{hemi:.6,sun:.14},0x060a04,{x:-.4,y:.3,z:-.4,yaw:PI/2+.2});const{B,zb}=k;DARK(k,0x060a04);
    k.o.spots.stand={x:-.4,y:.3,z:-.4,yaw:PI/2+.2};
    cave(k,15,11,0x4a5a3a,0x3a4a2e,4.8);
    for(let i=0;i<8;i++)B(1.1,.3,1,i%2?0x8a8a6a:0x7a7a5c,-4.6+i*1.3,.15,-.4+((i%2)-.5)*.14);
    N(k,-3.3,-.4,PI/2,'walk',1,null,.3);N(k,2.2,-.4,PI/2,'walk',2,null,.3);
    idol(k,5.8,.9,-.4,1.5);B(1,.9,1,0x6a6a50,5.8,.45,-.4);beam(k,5.8,4.6,-.4,0xfff0a0,.12,1);
    let i=0;for(const [x,z,a] of[[-5,1.6,1.2],[-3,2.6,2.8],[-1,1.4,-1],[1.4,2.4,.6],[3.6,1.6,-2.2],[-4.2,-2.4,.3],[-1.4,-2.6,2.2],[1,-2,-.4],[3.4,-2.8,1.8],[4.8,2.8,-.8],[-6,-.6,1.9],[.2,3.4,1.5]])snake(k,x,z,a,i++,i%3===0?0x6a3a7a:0x4a7a2a);
    for(let j=0;j<4;j++)skull(k,-5.4+j*3.3,0,3+(j%2)*.4,j*1.7);
    torch(k,-5,2.6,zb+1.5);torch(k,3.6,2.8,zb+1.5);
    cry(k,'움직이지 마…',-3.8,3.4,-.8);
    k.lamp(0,3.6,2,0xc8ffb0,.55,10);GFIN(k);
  });

  /* ============ 3: 함정 복도 — 화살·도끼·가시 ============ */
  W('tr_traps',()=>{
    const k=IN('tr_traps',20,10,6,0x4a4038,0x5a5048,0x2a221c,'tile',{pos:[2.4,6.4,11.6],look:[-.4,1.6,-1.2]},{hemi:.65,sun:.16},0x0c0806,{x:-.8,y:0,z:-.6,yaw:PI/2+.2});const{B,zb}=k;DARK(k,0x0c0806);
    for(let i=0;i<9;i++){const x=-8+i*2;B(.34,.34,.1,0x14100c,x,1.5,zb+.16,{ns:true});B(.34,.34,.1,0x14100c,x,2.6,zb+.16,{ns:true});canvasPlane(1.2,1.2,100,100,(c,w,h)=>{c.strokeStyle='#c8a860';c.lineWidth=6;c.strokeRect(14,14,72,72);c.beginPath();c.arc(50,44,16,0,PI*2);c.moveTo(34,76);c.lineTo(66,76);c.moveTo(50,60);c.lineTo(50,76);c.stroke()},k.root,x+1,4,zb+.2)}
    arrow(k,-9,9,1.7,-2.6,0);arrow(k,9,-9,2.3,-2.2,.35);arrow(k,-9,9,3.1,-1.9,.62);arrow(k,9,-9,1.2,1.8,.18);arrow(k,-9,9,2.9,2.2,.8);
    /* 흔들리는 도끼 */
    for(const [x,ph] of[[2.6,0],[5.6,1.6]]){const g=grp(k.root,x,6,-.8),b=Bx(g);b(.12,4,.12,0x5a3a1a,0,-2,0);b(1.7,.7,.1,0xc8ccd4,0,-4.2,0);b(1.9,.16,.11,0xe8eef8,0,-4.56,0);b(1.2,.3,.11,0xc8ccd4,0,-3.72,0);g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>g.rotation.z=Math.sin(T*2.2+ph)*.55)}
    /* 가시 구덩이 */
    B(3,.04,4,0x050302,-4.8,.03,-.6,{ns:true});for(let i=0;i<30;i++)CYL(k,0,.1,.7,0xc8ccd4,-6+(i%5)*.6,.36,-2.3+Math.floor(i/5)*.68);skull(k,-4.4,.02,.2,1);skull(k,-5.4,.02,-1.6,2);
    N(k,1,.9,PI/2,'run',1);N(k,-2.2,-1.8,PI/2,'flinch',2);N(k,-7.6,.6,PI/2,'gaze',0);
    idol(k,8.4,.9,-.6,1.4);B(1,.9,1,0x6a5a48,8.4,.45,-.6);
    torch(k,-7,3.4,zb+.6);torch(k,1,3.4,zb+.6);torch(k,8,3.4,zb+.6);
    cry(k,'밟지 마!',-2.6,3.6,-1);
    GFIN(k);
  });

  /* ============ 3: 굴러오는 돌덩이 — 죽기 살기로 ============ */
  W('tr_boulder',()=>{
    const k=IN('tr_boulder',24,11,7,0x6a5438,0x4a3a28,0x2a1e14,'tile',{pos:[5.6,5.8,12.4],look:[-.4,2,-1]},{hemi:.7,sun:.2},0x100a04,{x:2.6,y:0,z:.2,yaw:PI/2});const{B,zb}=k;DARK(k,0x100a04);
    cave(k,24,11,0x6a5236,0x5a442c,6.4);
    const g=grp(k.root,-6,2.3,-.4);const s=new THREE.Mesh(new THREE.DodecahedronGeometry(2.3,1),mat(0x8a7a62));g.add(s);for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.4),mat(0x6a5a46));const a=i*2.4,h=(i%7)/7*2-1,r=Math.sqrt(1-h*h)*2.1;m.position.set(Math.cos(a)*r,h*2.1,Math.sin(a)*r);g.add(m)}g.traverse(o=>o.userData.extra=1);
    k.ticks.push(T=>{const q=(T*.22)%1;g.position.x=-8+q*5.4;g.rotation.z=-q*7;g.position.y=2.3+Math.abs(Math.sin(q*22))*.16});
    dust(k,-4.6,.2,.8,1.4,8);fall(k,-3,-.4,4,2,6.4,14,.12);
    N(k,.6,-1.6,PI/2,'run',1);N(k,1.4,1.8,PI/2,'run',2);N(k,4.8,-1.8,PI/2,'run',0);N(k,5.8,1.4,PI/2-.2,'run',5);
    for(let i=0;i<4;i++){jar(k,6.8+i*.7,0,-2.8,.8,i%2?0x9a5a3a:0x3a6a7a)}idol(k,9,0,1.6,1);
    torch(k,-2,3.6,zb+1.6);torch(k,5,3.6,zb+1.6);torch(k,9.6,3.2,zb+1.6);
    cry(k,'뛰어!!',1.4,2,1.8);
    k.lamp(2,4,3,0xffd8a0,.8,11);GFIN(k);
  });

  /* ============ 3-4: 바닷속 침몰선 — 상어 옆에서 ============ */
  W('tr_wreck',()=>{
    const k=OUT('tr_wreck',0x2a5a62,null,{pos:[3,6,12.6],look:[-.6,2.4,-2]},{x:-.4,y:0,z:.8,yaw:.45},{hemi:.85,sun:.35},0x0a3a5a);const{B,M}=k;DARK(k,0x0a3a5a);
    /* 기운 배 */
    {const g=grp(k.root,-1,0,-6),b=Bx(g);g.rotation.z=.12;b(12,2.2,3.4,0x4a3420,0,1,0);for(let i=0;i<9;i++)b(.3,3+((i*7)%3)*.3,.3,0x3a2818,-5+i*1.25,2.2,1.6);b(12.4,.25,.3,0x5a4028,0,2.2,1.8);b(3,2,2.6,0x3a2a1c,4,3,-.2);b(.4,7,.4,0x3a2818,-2,4.6,0);b(3,.2,.2,0x3a2818,-2,6.6,0);b(2.4,1.6,.05,0x8a8a72,-1.2,5.6,.2);b(1.6,1.2,.1,0x050302,1,1.1,1.72)}
    chest(k,2.2,0,-1.2,-.4);chest(k,-4.6,0,-1.6,.5);jar(k,-3,0,-.4,1.1,0x3a7a7a);jar(k,3.6,0,.2,.8,0x3a7a7a);jar(k,4.4,0,-1,1,0x5a8a6a);for(let i=0;i<30;i++)glow(.18,.04,.18,0xf4c838,1.2+((i*.7548)%1)*2.6,.03,-.6+((i*.5698)%1)*1.6,k.root);
    for(let i=0;i<10;i++){const x=-9+i*2,z=-2-((i*7)%4);for(let j=0;j<4;j++){const m=B(.12,.6,.12,j%2?0x2a7a4a:0x3a8a5a,x,.3+j*.55,z,{ns:true});m.userData.extra=1;k.ticks.push(T=>m.position.x=x+Math.sin(T*1.5+i+j*.6)*.1*(j+1))}}
    const diver=(x,z,yaw,pose,i)=>{N(k,x,z,yaw,pose,i,J(GKOUT(0x1c2a34,0x1c2a34,{})));const h=fx(k,.34,0xbfe8ff,x,1.62,z,.28);CYL(k,.26,.3,.12,0xc8a030,x,1.3,z);const t=CYL(k,.13,.13,.6,0xc8a030,x-Math.sin(yaw)*.3,1,z-Math.cos(yaw)*.3);
      for(let j=0;j<5;j++){const b0=fx(k,.06,0xd8f4ff,x,2,z,.7);k.ticks.push(T=>{const q=(T*.45+j/5+i*.3)%1;b0.position.set(x+Math.sin(T*3+j)*.12,1.8+q*4,z)})}};
    diver(1.2,-.8,-2.6,'carry',1);diver(-3.2,.8,1.6,'dig',2);
    const hb=fx(k,.34,0xbfe8ff,-.4,1.62,.8,.28);CYL(k,.26,.3,.12,0xc8a030,-.4,1.3,.8);CYL(k,.03,.03,6,0x14141a,-.62,4.4,.6).rotation.z=.06;
    const shark=(cx,y,cz,r,sp,ph,sc)=>{const g=grp(k.root,cx,y,cz),b=Bx(g);const body=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10),mat(0x6a7a8a));body.scale.set(2.8,.85,.8);g.add(body);b(.5,.7,.06,0x5a6a7a,0,.55,0).rotation.z=-.5;const t=b(.4,1,.06,0x5a6a7a,-1.6,.15,0);t.rotation.z=.35;for(const s of[-1,1]){b(.5,.05,.55,0x5a6a7a,.2,-.2,s*.55).rotation.y=s*.5;glow(.08,.08,.02,0x0a0a0a,.95,.1,s*.34,g)}b(.45,.1,.5,0xf4f4f4,1.05,-.24,0);g.scale.setScalar(sc);g.traverse(o=>o.userData.extra=1);
      k.ticks.push(T=>{const a=T*sp+ph;g.position.set(cx+Math.cos(a)*r,y+Math.sin(T+ph)*.2,cz+Math.sin(a)*r*.45);g.rotation.y=-a-PI/2})};
    shark(-1,4.2,-1.6,5,.6,0,1.3);shark(2,5.6,-3,4,.45,2.8,1);shark(-3,3,-4,4,.5,4.4,.8);
    water(k,0,8.6,-3,34,16,0x6ac8f4,.16);for(const x of[-6,-1,5])beam(k,x,9,-4,0xbfe8ff,.07,1.6);
    cry(k,'공기 3분 남았어!',1.6,3.4,-.6);
    k.lamp(0,5,2,0xbfe8ff,.8,14);k.lamp(2,1.6,-.6,0xffd860,.7,6);GFIN(k);
  });

  /* ============ 4: 폭풍 속 밀수선 — 단속선을 따돌려라 (밀수 선장) ============ */
  W('tr_smuggle',()=>{
    const k=OUT('tr_smuggle',0x0e2434,null,{pos:[3.4,7,14],look:[-.4,2,-1.4]},{x:-3.6,y:1.2,z:-.4,yaw:PI/2-.35},{hemi:.55,sun:.18},0x0a1018);const{B}=k;DARK(k,0x0a1018);
    B(14,1.2,5,0x5a3a22,0,.6,-.4);for(let i=0;i<20;i++)B(.06,.03,5,0x3a2414,-6.6+i*.7,1.215,-.4,{ns:true});B(14.2,.5,.2,0x8a1a1a,0,1.45,-2.9);B(14.2,.35,.2,0x8a1a1a,0,1.37,2.1);B(3,1.2,3.4,0x4a3020,8,.7,-.4).rotation.y=PI/4;
    /* 선실과 타륜 */
    B(2.8,2.4,2,0xd8d0c0,-5.4,2.4,-1.6);B(3.1,.2,2.3,0x6a2a1a,-5.4,3.7,-1.6);glow(1.6,.8,.04,0xffd070,-5.4,2.8,-.58,k.root);
    {const g=grp(k.root,-2.7,2.15,-.55);g.rotation.y=PI/2-.35;const t=new THREE.Mesh(new THREE.TorusGeometry(.5,.06,8,22),mat(0x8a5a2a));g.add(t);for(let i=0;i<4;i++)Bx(g)(1.2,.06,.06,0x8a5a2a,0,0,0).rotation.z=i*PI/4;k.ticks.push(T=>t.parent.rotation.z=Math.sin(T*1.6)*.6);CYL(k,.08,.1,.95,0x5a3a1a,-2.7,1.65,-.55)}
    CYL(k,.14,.18,6,0x5a3a1a,1,4.2,-1.6);const sail=B(3.4,2.4,.08,0x9a8a6a,1,5.2,-1.6,{ns:true});k.ticks.push(T=>sail.rotation.y=Math.sin(T*3)*.25);
    for(const [x,z] of[[2.6,-1.8],[3.8,-1.6],[3.2,.4]]){B(1,.9,1,0x8a6a3a,x,1.65,z);for(const y of[1.4,1.9])B(1.04,.08,1.04,0x4a3418,x,y,z,{ns:true})}idol(k,3.2,2.1,.4,.9);jar(k,2.6,2.1,-1.8,.8,0x3a6a7a);jar(k,3.8,2.1,-1.6,.7);
    N(k,1.4,.8,PI/2+.3,'carry',1,null,1.2);N(k,4.8,.6,.2,'aim',2,null,1.2);N(k,-.8,-1.8,-.3,'flinch',0,null,1.2);
    /* 파도 */
    for(let r=0;r<3;r++)for(let i=0;i<16;i++){const x=-18+i*2.4+r,z=3.6+r*1.8-(r===2?13:0);const m=rock(k,x,0,z,1.1+(i%3)*.2,r%2?0x1a4a64:0x12384e);m.userData.extra=1;m.scale.set(1.3,.5,.8);k.ticks.push(T=>m.position.y=-.1+Math.sin(T*2.4+i*.9+r)*.4)}
    for(let i=0;i<60;i++){const m=glow(.02,.5,.02,0x8ab0d8,0,0,0,k.root);m.userData.extra=1;const x=-10+((i*.7548)%1)*20,z=-6+((i*.5698)%1)*10;k.ticks.push(T=>m.position.set(x-((T*1.4+i*.31)%1)*1.4,8*(1-(T*1.4+i*.31)%1),z))}
    const bolt=grp(k.root,6,8,-9);for(let i=0;i<4;i++)glow(.14,1.5,.14,0xf4f8ff,i%2?.4:-.2,-i*1.3,0,bolt).rotation.z=i%2?.5:-.4;const fl=k.lamp(3,8,-2,0xd8e8ff,0,26);k.ticks.push(T=>{const on=(T*.45%1)<.09;bolt.visible=on;fl.intensity=on?2.2:0});
    {const g=grp(k.root,12,1,-12);Bx(g)(5,1.2,2,0x3a4a5a,0,0,0);Bx(g)(1.8,1,1.4,0xd8dce4,-.6,1.1,0);const m=beam(k,6,7,-6,0xfff8d0,.09,1.8);k.ticks.push(T=>m.position.x=5+Math.sin(T*.9)*4)}
    cry(k,'단속선이다!',-0.8,3.2,-1.8);
    k.lamp(-4,3.6,1,0xffd8a0,.9,9);k.lamp(3,4,2,0x8ab0ff,.5,12);GFIN(k);
  });

  /* ============ 4-5: 화산 신전 — 용암 위 외나무 돌다리 ============ */
  W('tr_lava',()=>{
    const k=OUT('tr_lava',0x3a1204,null,{pos:[2,8.6,15],look:[-.2,2.4,-2.4]},{x:-.4,y:2,z:0,yaw:PI/2-.55},{hemi:.55,sun:.2},0x2a0804);const{B}=k;k.o.wide=1;DARK(k,0x2a0804);
    /* 용암 */
    {const base=glow(44,.06,30,0xc8380a,0,.04,-3,k.root);base.userData.extra=1}
    for(let i=0;i<46;i++){const x=-15+((i*.7548)%1)*30,z=-9+((i*.5698)%1)*16,r=.5+(i%4)*.3;const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.06,9),new THREE.MeshBasicMaterial({color:[0xff6a0a,0xff9a14,0xffc030][i%3]}));m.position.set(x,.1+(i%7)*.008,z);m.userData.extra=1;k.root.add(m);k.ticks.push(T=>m.scale.setScalar(.85+Math.sin(T*1.8+i)*.18))}
    for(let i=0;i<30;i++){const x=-14+((i*.5698+.31)%1)*28,z=-8+((i*.7548+.17)%1)*14;const m=rock(k,x,.12,z,.4+(i%4)*.16,i%2?0x2a120c:0x3a1a10);m.userData.extra=1;m.scale.y=.4}
    for(let i=0;i<10;i++){const x=-9+i*2,z=-4+((i*7)%5);const b=fx(k,.3,0xffd040,x,.1,z,.8);k.ticks.push(T=>{const q=(T*.7+i*.37)%1;b.scale.setScalar(.3+q*1.4);b.material.opacity=.8*(1-q)})}
    /* 다리와 양쪽 바위 */
    B(3.6,2,3.6,0x3a2a24,-7.6,1,0);B(3.6,2,3.6,0x3a2a24,7.6,1,0);
    for(let i=0;i<9;i++){const x=-4.8+i*1.2,gone=i===1||i===7;if(!gone)B(1.16,.34,1.5,i%2?0x6a5a4a:0x5a4a3e,x,1.83,0)}
    for(const x of[-3.6,4.8]){const m=B(1,.3,1.2,0x5a4a3e,x,1.6,0);m.userData.extra=1;k.ticks.push(T=>{const q=(T*.6+x)%1;m.position.y=1.8-q*q*1.7;m.rotation.z=q*2.4})}
    /* 황금상 */
    B(1.4,1,1.4,0x4a3a30,7.8,2.5,0);idol(k,7.8,3,0,2.2);beam(k,7.8,9,0,0xfff0a0,.14,1.6);
    N(k,-2.4,0,PI/2,'run',1,null,2);N(k,2.4,0,PI/2,'carry',2,null,2);N(k,-7.8,.6,PI/2,'gaze',0,null,2);N(k,-7.4,-1,PI/2,'flinch',3,null,2);
    for(let i=0;i<9;i++)rock(k,-16+i*4,2+((i*7)%3),-12,2.6+(i%3)*.5,i%2?0x2a1410:0x3a1c14);for(const x of[-11.4,11.4])column(k,x,-5,6,0x5a3a2a,x<0);
    fall(k,0,0,8,4,9,22,.16);
    cry(k,'다리 무너진다!',-2.4,4,0);cry(k,'황금상만 챙겨!',2.4,4,0);
    k.lamp(-4,1,2,0xff6a10,1.4,14);k.lamp(5,1,-2,0xff6a10,1.4,14);k.lamp(0,6,4,0xffd8a0,.6,14);GFIN(k);
  });

  /* ============ 4-5: 절벽 신전 — 거대 석상 머리를 통째로 ============ */
  W('tr_colossus',()=>{
    const k=OUT('tr_colossus',0x4a5a34,null,{pos:[0,8.4,17.4],look:[0,4.4,-4]},{x:-4.4,y:1.2,z:1,yaw:PI/2+.5},{hemi:.85,sun:.55},0xd88a5a);const{B}=k;k.o.wide=1;DARK(k,0xd88a5a);
    for(let i=0;i<14;i++)for(let j=0;j<5;j++)rock(k,-15+i*2.3+(j%2),1+j*2,-12-(j%2),1.7,(i+j)%2?0x9a7a58:0x8a6a4c);
    /* 목 잘린 거대 좌상 */
    B(8,2,4,0xb8a078,0,1,-8);for(const x of[-2.4,2.4]){B(2,3,3,0xa89068,x,3.4,-7.4);B(1.6,4,1.6,0xa89068,x*1.45,5.4,-8.6)}B(5,4.4,2.6,0xb8a078,0,5.8,-9);B(1.8,.6,1.6,0x7a6444,0,8.2,-9);
    /* 밧줄에 매달려 흔들리는 머리 */
    {const g=grp(k.root,3.6,13,-4),b=Bx(g);b(.08,6,.08,0x3a2a1a,0,-3,0);const h=grp(g,0,-7.4,0),hb=Bx(h);hb(3,3,2.6,0xc8b088,0,0,0);hb(3.5,1,2.9,0xd8a838,0,1.8,0);for(const x of[-.65,.65]){hb(.7,.36,.1,0x2a1a0a,x,.3,1.34);hb(.9,.12,.14,0x8a6a44,x,.68,1.36)}hb(.4,.9,.3,0xb89a70,0,-.2,1.4);hb(1.3,.22,.12,0x6a4a30,0,-.95,1.34);for(const x of[-1.55,1.55])b(.07,1.8,.07,0x3a2a1a,x*.5,-6.2,0).rotation.z=x>0?.7:-.7;g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>g.rotation.z=Math.sin(T*.9)*.1)}
    /* 크레인 */
    CYL(k,.3,.36,13,0xd8a020,10,6.5,-4);B(8,.5,.5,0xd8a020,6.6,13,-4);B(2,1.4,1.6,0x3a3a42,10,1,-4);
    boom(k,-2.2,8.2,-8.6,1.2,3.4);dust(k,0,8.4,-8.8,2,7);fall(k,-1,-6,4,1,8,14,.16);
    /* 비계와 작업자 */
    B(2.6,.2,2.2,0x8a6a3a,-4.4,1.1,1);for(const a of[-1.2,1.2])for(const c of[0,2]){B(.16,c<1?3.2:1.1,.16,0x6a4a2a,-4.4+a,c<1?1.6:.55,c,{ns:true})}for(const y of[2.2,3.1])B(2.6,.1,.1,0x6a4a2a,-4.4,y,0,{ns:true});for(const s of[-1,1])B(2.6,.1,.08,0x6a4a2a,-4.4,.55,2.05,{ns:true}).rotation.z=s*.4;for(let i=0;i<3;i++)B(.5,.1,1,0x7a5a30,-6.2+i*.22,.25+i*.34,1,{ns:true});
    N(k,1,.4,2.6,'wave',1);N(k,5.2,-1,-2.6,'wave',2);N(k,-1.2,-3,.2,'jack',0);N(k,7,1.6,-2,'carry',5);
    for(const [x,z] of[[-9,-2],[-11,3],[12,1],[13,-6]])jungle(k,x,z,1.5);dyn(k,-7,0,-2.6);carton(k,-8.2,-.4,2);sedan(k,9,4,PI+.3,0x4a4a30);
    cry(k,'통째로 가져가!',-4.4,3.2,1,{fix:1});
    k.lamp(-4,4,4,0xffd8a0,.6,12);GFIN(k);
  });

  /* ============ 5: 황제릉 — 무너지는 지하 궁전 (웅장) ============ */
  W('tr_emperor',()=>{
    const k=IN('tr_emperor',34,24,13,0x2a1c14,0x3a281a,0xc8a838,'tile',{pos:[2,10.4,18],look:[0,2.6,-4]},{hemi:.75,sun:.22},0x0a0604,{x:0,y:3.6,z:-5.4,yaw:.15});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x0a0604);
    k.o.spots.stand={x:0,y:3.6,z:-5.4,yaw:.15};
    for(let i=0;i<4;i++)B(11-i*1.8,.5,7-i*1.1,i%2?0x6a4a2a:0x8a6434,0,.25+i*.5,-5.6);
    /* 열린 황금 관 */
    B(4,1.6,1.9,0xd8a828,0,2.8,-6.4);for(const x of[-1.5,-.5,.5,1.5])B(.3,1.64,1.94,0x1a5a7a,x,2.8,-6.4,{ns:true});{const l=B(4.2,.4,2,0xf4c838,3.6,2.5,-5.8);l.rotation.z=-.7}
    B(1.4,.4,1,0xf4c838,0,3.8,-6.6);B(.8,.8,.7,0xf4c838,0,4.2,-6.7);for(const x of[-.2,.2])B(.16,.1,.02,0x14100a,x,4.3,-6.33,{ns:true});
    B(1.8,1.6,1.4,0x8a6434,0,2.8,-5.2);
    /* 끌어내는 밧줄과 윈치 */
    for(const x of[-2,2]){const r=CYL(k,.05,.05,11,0xc8aa70,x*1.9,8,-6.4);r.rotation.z=x>0?-.34:.34}
    /* 병사 석상 대열 */
    for(const s of[-1,1])for(let r=0;r<5;r++)for(let i=0;i<4;i++){if(s>0&&r===2&&i===1){const g=B(.55,.3,1.4,0x9a7658,s*(7.4+i*1.3),.16,-3+r*1.9);g.rotation.y=.8;continue}soldier(k,s*(7.4+i*1.3),-3+r*1.9,-s*.5)}
    for(const x of[-14.6,-7,7,14.6])column(k,x,-9,9,0x8a2a1a,x===7);
    BAN(k,'◆ 천 년 동 안  아 무 도  못  연  무 덤 ◆',0,10.4,zb+.4,15,1.5,'#1a0e06','#f4d878','#c8a838');
    /* 떨어지는 천장 · 불 · 화살 */
    fall(k,0,-3,14,7,13,60,.2);boom(k,-11,5,-9,1.6,3.2);dust(k,11,.3,-7,2.4,8);arrow(k,-16,16,4.6,-1,0);arrow(k,16,-16,6,-3,.45);
    for(let i=0;i<20;i++)rock(k,-5+((i*.7548)%1)*10,.2,.6+((i*.5698)%1)*1.4,.3,0x6a5236);
    for(const x of[-3.4,3.4])chest(k,x,0,-1.4,x<0?.4:-.4);for(const x of[-5,5])jar(k,x,0,-1,1.6,0x3a6a7a);
    for(let i=0;i<4;i++)for(const s of[-1,1])if(i<2)idol(k,s*(2+i*1.4),2,-4.2+i*.6,1.2);
    N(k,-2.2,3.4,PI,'carry',1);N(k,2.4,3.8,PI-.4,'carry',2);N(k,-5.2,2.4,1.9,'run',0);N(k,5,2,-1.9,'run',5);N(k,0,5.4,.2,'flinch',3);
    for(const [x,z] of[[-12.6,-6.6],[12.6,-6.6],[-6,3],[6,3]]){CYL(k,.5,.3,1,0x2a1a10,x,.5,z);flame(k,x,1.2,z,2.4);k.lamp(x,3,z,0xff8a2a,.9,13)}
    cry(k,'관부터 빼!',-5.2,2,2.4);cry(k,'다 챙겨!',5,2,2);
    k.lamp(0,8,-3,0xffe0a0,.9,18);GFIN(k);
  });

  /* ============ 5: 지하 암시장 — 악어 위의 옥좌 (암시장 큰손) ============ */
  W('tr_market',()=>{
    const k=IN('tr_market',32,24,13,0x1c140e,0x2a2018,0xc8a838,'tile',{pos:[-.8,8.2,15.6],look:[-.4,2.5,-3.6]},{hemi:.75,sun:.22},0x080604,{x:0,z:-6,yaw:0,h:2.12});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x080604);
    k.o.spots.sit={x:0,z:-6,yaw:0,h:2.12};k.o.spots.stand={x:2.4,y:1.6,z:-6,yaw:-.2};
    cave(k,32,24,0x4a3826,0x3a2c1e,11);
    /* 바위 단상과 옥좌 */
    B(8,.8,4,0x4a3828,0,.4,-6.4);B(6,.8,3,0x5a4632,0,1.2,-6.4);
    B(1.5,.52,1.2,0x6a1a1a,0,1.86,-6);B(2,3.4,.36,0x3a2414,0,3.3,-6.8);for(const x of[-.9,.9]){B(.28,.9,1.2,0xc8a030,x,2.05,-6);const t=CYL(k,0,.18,1.8,0xe8e0c8,x*1.25,4.9,-6.8);t.rotation.z=x>0?-.4:.4}skull(k,0,5,-6.6,0);
    /* 옥좌 앞 악어 못과 외다리 */
    B(11,.5,.4,0x6a5236,0,.25,-3.9);B(11,.5,.4,0x6a5236,0,.25,1.3);for(const x of[-5.5,5.5])B(.4,.5,5.6,0x6a5236,x,.25,-1.3);water(k,0,.14,-1.3,10.6,4.8,0x1a6a4a,.85);
    B(1.3,.2,5.6,0x8a6434,0,.62,-1.3);
    [[-3,-2.4,.3],[-3.6,.2,2.6],[3.2,-1.6,-.6],[2.8,.4,3.6],[-1.9,-.8,1.6],[4.2,-3,1]].forEach(([x,z,a],i)=>{const g=grp(k.root,x,.22,z),b=Bx(g);g.rotation.y=a;b(1.6,.22,.55,0x3a6a2a,0,0,0);b(.7,.14,.34,0x4a7a34,1.05,.02,0);const j=b(.7,.07,.3,0x6a8a44,1.05,.14,0);b(.9,.14,.24,0x3a6a2a,-1.15,0,0);for(let n=0;n<6;n++){b(.14,.12,.14,0x2a5a1e,-.6+n*.26,.15,0);b(.04,.07,.04,0xf4f4e8,.8+n*.1,.09,.15)}for(const s of[-.13,.13])glow(.09,.09,.09,0xffd020,.68,.16,s,g);g.traverse(o=>o.userData.extra=1);
      k.ticks.push(T=>{g.position.x=x+Math.sin(T*.7+i)*.3;j.rotation.z=Math.max(0,Math.sin(T*2+i*1.7))*.5})});
    /* 훔쳐 온 보물 진열 */
    let i=0;for(const s of[-1,1])for(const [x,z] of[[7.4,-6],[10,-3.6],[12,-.4]]){B(1.4,1.2,1.4,0x2a1a14,s*x,.6,z);B(1.5,.08,1.5,0xc8a030,s*x,1.24,z,{ns:true});if(i%3===0)idol(k,s*x,1.28,z,1.7);else if(i%3===1)jar(k,s*x,1.28,z,1.8,0x2a7a8a);else chest(k,s*x,1.28,z,-s*.4);beam(k,s*x,8,z,0xfff0b0,.09,1);i++}
    BAN(k,'◆ 지 하  암 시 장  ·  오 늘 의  경 매 ◆',0,9.6,zb+1.6,13,1.4,'#1a0e06','#f4d878','#c8a838');
    cry(k,'황금상 300억!',-6.4,3.4,2.4);cry(k,'500억 내겠소!',6.6,2.8,2.6);
    /* 세계의 수집가들 */
    for(let n=0;n<10;n++){const x=(n<5?-8+n*1.4:2.4+(n-5)*1.4),z=3.4+(n%2)*1.2;N(k,x,z,Math.atan2(-x,-6-z),n%3===0?'wave':'idle',n,n%2?RICH():CAS([0x2a3a6a,0x6a2a2a,0x3a3a46][n%3]));}
    for(const s of[-1,1]){N(k,s*2.4,-5.2,-s*.2,'idle',s<0?1:2,J(DARKC(0x23262e)),1.6);N(k,s*6.4,1.8,-s*1.4,'aim',s<0?5:6)}
    for(const [x,z] of[[-4.8,-7.6],[4.8,-7.6],[-13,2.6],[13,2.6],[-7,1.6],[7,1.6]]){CYL(k,.4,.24,1.4,0x2a1a10,x,.7,z);flame(k,x,1.6,z,1.8);k.lamp(x,3,z,0xff8a2a,.85,12)}
    k.lamp(0,7,-2,0xffe0a0,.9,18);GFIN(k);
  });

  Object.assign(PLACE_N,{tr_ledge:'달밤의 벼랑길',tr_grave:'한밤의 옛 무덤',tr_shaft:'수직 갱도',tr_tunnel:'무너지는 땅굴',tr_blast:'봉인된 문',tr_snakes:'독사 소굴',tr_traps:'함정 복도',tr_boulder:'돌덩이 통로',tr_wreck:'바닷속 침몰선',tr_smuggle:'폭풍 속 밀수선',tr_lava:'화산 신전',tr_colossus:'절벽 석상',tr_emperor:'무너지는 황제릉',tr_market:'지하 암시장'});
})();
