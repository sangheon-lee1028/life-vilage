/* ===== 🔫 불법 용병(음지 직업) 장면 14개 — 허구의 액션 이야기 =====
 * 1: mc_gym, mc_paintball                  2: mc_dock                     3: mc_cage, mc_jungle
 * 1-2: mc_range, mc_march                  2-3: mc_backroom
 * 3-4: mc_convoy                           4: mc_rooftop
 * 4-5: mc_heli, mc_train                   5: mc_fortress, mc_warfield
 * 사람·부대·장소는 모두 지어낸 것.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {DARKC,RICH,CAS,IN,OUT,grp,CYL,BAN,beam,DARK,cry,money,bulb,wheel,streetlamp,vending,drum,clock,files,exting,board,seat,desk,cup,cctv,bed,bag,carton,sedan,flashcam}=window.VILKIT;
  const PI=Math.PI, JOBN='불법 용병';
  /* 부대원: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('mercenary scene '+name,e)}};
  const N=(k,x,z,yaw,pose,i,of,y)=>addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:i%5!==3,age:23+(i*7)%20,body:'fit',outfit:of||J(),y:y});
  const enemy=()=>CAS([0x8a7a5a,0x6a6a72,0x5a4a3a][Math.floor(Math.random()*3)]);
  const sph=(k,x,y,z,r,c)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z);

  /* ---------- 무기: 사람 손·어깨에 붙인다 ---------- */
  const rifleParts=(g,col,fire,k)=>{const b=Bx(g);b(.075,.36,.11,col,0,-.08,0);b(.035,.4,.035,0x08080a,0,-.45,0);b(.065,.22,.09,0x3a2a1a,0,.2,0);b(.05,.09,.19,0x14141a,0,-.12,-.13);b(.04,.12,.04,0x14141a,0,-.3,.07);
    if(fire){const f=glow(.13,.24,.13,0xffd040,0,-.76,0,g),f2=glow(.26,.07,.07,0xff8a20,0,-.7,0,g);k.ticks.push(T=>f.visible=f2.visible=((T*7+g.id*.37)%1)<.3)}
    g.traverse(o=>o.userData.extra=1)};
  /* 손에 총: p 가 화면에 만들어지면 붙인다 */
  const arm=(k,p,fire,col)=>{let done=false;k.ticks.push(()=>{if(done||p.lazy||!p.arms)return;const el=p.arms[1].userData.elbow;if(!el)return;done=true;const g=new THREE.Group();g.position.set(.035,-.27,.04);el.add(g);rifleParts(g,col||0x22262a,fire,k)});return p};
  const tube=(g)=>{const c=(r,l,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,16),mat(col));m.rotation.x=PI/2;m.position.set(x,y,z);g.add(m);return m};c(.085,1.25,0x3a4a2a,0,0,.05);c(.11,.14,0x1a2012,0,0,.66);c(.115,.18,0x1a2012,0,0,-.62);c(.06,.02,0x08080a,0,0,.735);const b=Bx(g);b(.05,.18,.07,0x14141a,0,-.13,.22);b(.05,.16,.07,0x14141a,0,-.12,-.05);b(.06,.09,.14,0x14141a,-.1,.07,.18);g.traverse(o=>o.userData.extra=1)};
  /* 어깨에 바주카 */
  const zook=(k,p)=>{let done=false;k.ticks.push(()=>{if(done||p.lazy||!p.arms)return;done=true;const g=new THREE.Group();g.position.set(.25,1.4,.12);p.g.add(g);tube(g)});return p};
  /* 주인공 자리에 놓는 무기 (주인공은 '조준' 자세) */
  const heroGun=(k,x,y,z,yaw,fire)=>{const g=grp(k.root,x,y,z);g.rotation.y=yaw;const h=grp(g,.12,1.2,.5);h.rotation.x=-PI/2;rifleParts(h,0x1a1c20,fire,k)};
  const heroZook=(k,x,y,z,yaw)=>{const g=grp(k.root,x,y,z);g.rotation.y=yaw;const h=grp(g,.25,1.4,.14);tube(h)};
  /* 걸린 총 */
  const hung=(k,x,y,z,col)=>{const g=grp(k.root,x,y,z);g.rotation.z=PI/2;g.scale.setScalar(1.5);const g2=grp(g,0,0,0);g2.rotation.y=PI/2;rifleParts(g2,col||0x22262a)};

  /* ---------- 불·연기·폭발·로켓 ---------- */
  const fx=(k,r,c,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o===undefined?1:o,depthWrite:false}));m.position.set(x,y,z);m.userData.extra=1;k.root.add(m);return m};
  const smoke=(k,x,y,z,s,n)=>{for(let i=0;i<(n||5);i++){const m=fx(k,.3*s,0x26242a,x,y,z,.5);k.ticks.push(T=>{const q=(T*.22+i/(n||5))%1;m.position.set(x+Math.sin(q*5+i)*.3*s+q*s*.8,y+q*3.4*s,z);m.scale.setScalar(.5+q*1.8);m.material.opacity=.55*(1-q)})}};
  const fire=(k,x,y,z,s)=>{for(let i=0;i<6;i++){const m=fx(k,.22*s,[0xff3a10,0xff8a10,0xffd030][i%3],x+((i%3)-1)*.28*s,y+.2*s,z+(Math.floor(i/3)-.5)*.3*s,.9);k.ticks.push(T=>{const q=.7+Math.abs(Math.sin(T*9+i*1.7+x))*.7;m.scale.set(.8,q*1.9,.8);m.position.y=y+.2*s*q})}smoke(k,x,y+.8*s,z,s,4)};
  /* 주기 per 초마다 터진다. at = 주기 안에서 터지는 때 */
  const boom=(k,x,y,z,s,per,off,at)=>{const P=per||2.4,parts=[[1,0xfff0a0],[1.5,0xff9a20],[1.9,0xd8300a]].map(([m,c],i)=>({m:fx(k,.5,c,x,y,z,.9),g:m,i}));
    const bits=[];for(let i=0;i<12;i++){const b=glow(.14*s,.14*s,.14*s,i%2?0x2a1c14:0xffb030,x,y,z,k.root);b.userData.extra=1;bits.push(b)}
    k.ticks.push(T=>{const q=((T+(off||0))%P)-(at||0),on=q>=0&&q<1.1;parts.forEach(p=>{p.m.visible=on;if(on){p.m.scale.setScalar(s*(.5+q*1.7)*p.g);p.m.material.opacity=Math.max(0,(.95-p.i*.2)*(1-q/1.1))}});
      bits.forEach((b,i)=>{b.visible=on;if(on){const a=i*2.4;b.position.set(x+Math.cos(a)*q*s*3,y+q*s*(2+(i%3))-q*q*s*2.6,z+Math.sin(a)*q*s*2.4)}})})};
  const rocket=(k,a,b,per,off,s)=>{const P=per||2.4,F=.9,g=grp(k.root,a[0],a[1],a[2]);const m=(r,l,c,z)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,10),bas(c));q.rotation.x=PI/2;q.position.z=z;g.add(q)};m(.1,.5,0x55663c,0);m(.14,.16,0xc8302a,.3);glow(.2,.2,.3,0xffd040,0,0,-.42,g);g.lookAt(b[0],b[1],b[2]);g.traverse(o=>o.userData.extra=1);
    const tr=[];for(let i=0;i<9;i++)tr.push(fx(k,.14,i<3?0xffa030:0xb8b4bc,0,0,0,.6));
    const at=q=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q];
    k.ticks.push(T=>{const t=(T+(off||0))%P,q=t/F,on=q<1;g.visible=on;if(on)g.position.set(...at(q));tr.forEach((p,i)=>{const u=q-.05*(i+1);p.visible=on&&u>0;if(p.visible){p.position.set(...at(u));p.scale.setScalar(.6+i*.22);p.material.opacity=.7*(1-i/9)}})});
    boom(k,b[0],b[1],b[2],s||1,P,off,F)};
  const tracer=(k,a,b,off,c)=>{const g=grp(k.root,0,0,0),m=glow(.05,.05,.7,c||0xffe060,0,0,0,g);g.traverse(o=>o.userData.extra=1);g.position.set(...a);g.lookAt(b[0],b[1],b[2]);k.ticks.push(T=>{const q=(T*2.2+off)%1;g.position.set(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q);m.visible=q<.85})};

  /* ---------- 장비·탈것 ---------- */
  const sandbags=(k,x,z,n,rows,yaw)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;for(let r=0;r<rows;r++)for(let i=0;i<n-(r%2);i++)b(.62,.28,.42,r%2?0xb8a070:0xa89060,(i-(n-1)/2)*.66+(r%2)*.33,.14+r*.27,0)};
  const tires=(k,x,z,n)=>{for(let i=0;i<n;i++){const m=k.M(new THREE.TorusGeometry(.4,.15,10,20),0x1c1c20,x,.16+i*.3,z);m.rotation.x=PI/2}};
  const crate=(k,x,y,z,w)=>{w=w||.9;k.B(w,w*.7,w,0x7a5a30,x,y+w*.35,z);for(const s of[-1,1])k.B(w*1.02,.07,.07,0x4a3418,x,y+w*.35+s*w*.26,z+w/2,{ns:true})};
  const tent=(k,x,z,yaw,c)=>{const g=grp(k.root,x,0,z);g.rotation.y=yaw||0;const m=new THREE.Mesh(new THREE.ConeGeometry(2,1.9,4),mat(c||0x5a6a3a));m.rotation.y=PI/4;m.position.y=.95;g.add(m);Bx(g)(.8,1,.06,0x14140c,0,.5,1.22);Bx(g)(.1,.3,.1,0x2a2a1a,0,1.98,0)};
  const flag=(k,x,z,h,c)=>{CYL(k,.05,.05,h,0xc8ccd4,x,h/2,z);const f=k.B(1.3,.8,.04,c||0x8a0a0a,x+.68,h-.45,z,{ns:true});k.ticks.push(T=>f.rotation.y=Math.sin(T*3+x)*.25);k.B(.3,.3,.06,0x14141a,x+.6,h-.45,z+.02,{ns:true}).rotation.z=PI/4};
  const pine=(k,x,z,s)=>{CYL(k,.14*s,.2*s,1*s,0x5a3a22,x,.5*s,z);for(let i=0;i<3;i++)CYL(k,0,(1-i*.22)*s,1.1*s,i%2?0x2a6a3a:0x1e5a30,x,(1.3+i*.62)*s,z)};
  const palm=(k,x,z,s)=>{CYL(k,.14*s,.24*s,3.4*s,0x6a4a2a,x,1.7*s,z);for(let i=0;i<7;i++){const g=grp(k.root,x,3.4*s,z);g.rotation.y=i*.9;const l=Bx(g)(1.8*s,.06,.45*s,0x2a7a34,.85*s,-.18*s,0);l.rotation.z=-.3}};
  const rock=(k,x,z,s,c)=>{const m=k.M(new THREE.DodecahedronGeometry(s),c||0x9a7a5a,x,s*.55,z);m.scale.y=.75;m.rotation.y=x};
  const tank=(k,x,z,yaw,c,dead)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;const col=c||0x4a5a34,d=0x2a321e;
    for(const s of[-1,1]){b(4.2,.7,.55,0x1c1c18,0,.42,s*1.02);for(let i=0;i<5;i++){const w=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.58,14),mat(0x3a3a34));w.rotation.x=PI/2;w.position.set(-1.6+i*.8,.36,s*1.02);g.add(w)}}
    b(4,.6,1.7,col,0,1.02,0);b(3.4,.14,2.5,col,0,.84,0);const t=grp(g,-.2,1.32,0);if(dead){t.rotation.y=.6;t.rotation.z=.12}const tb=Bx(t);tb(1.9,.62,1.5,col,0,.31,0);tb(.7,.16,.7,d,-.4,.7,0);tb(2.4,.2,.2,d,2,.34,0);tb(.3,.28,.28,d,3.2,.34,0);return g};
  const jeep=(k,x,z,yaw,c)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;const col=c||0x6a6a3a;b(3.2,.5,1.6,col,0,.72,0);b(1,.4,1.56,col,1,1.12,0);b(.1,.6,1.5,0x34485c,.42,1.6,0);b(1.3,.34,.1,col,-.7,1.1,.75);b(1.3,.34,.1,col,-.7,1.1,-.75);b(.1,.34,1.6,col,-1.56,1.1,0);for(const xx of[-1.05,1.05])for(const s of[-1,1])wheel(g,xx,s*.86,.45,.32);b(.1,.14,.3,0xfff6cc,1.62,.84,.5);b(.1,.14,.3,0xfff6cc,1.62,.84,-.5);return g};
  const truck=(k,x,z,yaw)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;b(5,.3,1.8,0x3a3a2a,0,.8,0);b(1.4,1.3,1.9,0x8a7a4a,1.9,1.6,0);b(.06,.6,1.6,0x34485c,2.62,1.85,0);b(3.3,1.5,1.9,0x6a6a44,-.75,1.7,0);for(let i=0;i<5;i++)b(.08,1.56,1.96,0x4a4a30,-2.3+i*.78,1.7,0);for(const xx of[-1.8,-.4,1.8])for(const s of[-1,1])wheel(g,xx,s*.95,.52,.36);return g};
  const heli=(k,x,y,z,yaw,c)=>{const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;const col=c||0x2e3428;const body=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),mat(col));body.scale.set(1.9,.95,.95);g.add(body);const gl=new THREE.Mesh(new THREE.SphereGeometry(.66,14,10),mat(0x4a7aa0));gl.position.set(1.25,.12,0);gl.scale.set(1,.85,1.05);g.add(gl);b(2.8,.3,.3,col,-2.8,.2,0);b(.5,.9,.14,col,-4.1,.6,0);b(.2,.5,.2,0x14140f,0,1.1,0);
    for(const s of[-.8,.8]){b(2.6,.1,.12,0x14140f,.1,-1.3,s);for(const xx of[-.6,.8])b(.08,.5,.08,0x14140f,xx,-1.05,s*.85);b(.9,.26,.26,0x22261c,.2,-.5,s*1.25)}
    const r=grp(g,0,1.38,0);Bx(r)(6.4,.05,.26,0x14140f,0,0,0);Bx(r)(.26,.05,6.4,0x14140f,0,0,0);const tr=grp(g,-4.1,.6,.18);Bx(tr)(1.2,.1,.04,0x14140f,0,0,0);
    g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>{r.rotation.y=T*17;tr.rotation.z=T*23;g.position.y=y+Math.sin(T*1.7+x)*.14});return g};

  /* ============ 1: 동네 헬스장 — 남다른 주먹 (평범) ============ */
  W('mc_gym',()=>{
    const k=IN('mc_gym',15,11,5,0x3a3a42,0xd8dce0,0xc8402a,'tile',{pos:[4.6,4.6,9.4],look:[-.3,1.2,-1.4]},{hemi:1,sun:.35},0x2a2e36,{x:.6,y:0,z:-.4,yaw:PI/2});const{B,zb}=k;
    k.o.spots.stand={x:.6,y:0,z:-.4,yaw:PI/2};
    for(let i=0;i<4;i++){B(2.4,2.8,.08,0xbcd8e8,-4.8+i*2.6,2,zb+.16,{ns:true});B(.1,2.9,.12,0x55585f,-6+i*2.6,2,zb+.18,{ns:true})}
    const bag0=(x,z)=>{CYL(k,.03,.03,2.4,0x55585f,x,3.7,z);const m=CYL(k,.38,.38,1.5,0xc8302a,x,1.75,z);CYL(k,.39,.39,.2,0x14141a,x,2.15,z);k.ticks.push(T=>m.rotation.z=Math.sin(T*6+x)*.05)};
    bag0(1.75,-.4);bag0(4.8,-2.6);
    N(k,3.7,-2.6,PI/2,'punch',1,CAS(0x2a2a30));
    for(let i=0;i<8;i++){const x=-6.2+i*.5;B(.34,.08,.08,0x8a929c,x,1.03,zb+.9,{ns:true});for(const s of[-.17,.17])CYL(k,.14,.14,.1,0x17171d,x+s,1.03,zb+.9).rotation.z=PI/2}
    B(4.2,.08,.5,0x3a3d44,-4.45,.95,zb+.9);for(const x of[-6.4,-2.5])B(.1,.95,.4,0x3a3d44,x,.47,zb+.9);
    N(k,-3.6,-2.2,0,'lift',0,CAS(0x3a5a8a));N(k,-5.4,-1.4,.6,'lift',2,CAS(0x5a8a5a));
    for(const x of[-4.6,-2.4]){B(1.1,.2,2,0x2a2a30,x,.1,1.4);B(.9,.03,1.8,0x55585f,x,.22,1.4,{ns:true});for(const s of[-.5,.5])B(.06,1.1,.06,0x8a929c,x+s,.75,.5,{ns:true});B(1.1,.3,.14,0x14141a,x,1.34,.5,{ns:true})}
    N(k,-4.6,1.5,PI,'run',3,CAS(0xc86a8a),.22);N(k,-2.4,1.5,PI,'run',4,CAS(0x8a8a92),.22);
    for(let i=0;i<5;i++)CYL(k,.3,.3,.1,0x17171d,5.4,.06+i*.11,1.8);
    k.sign('○○ 휘트니스 · 복싱',3.6,4.35,zb+.2,4,.65,'#fff','#c8402a');clock(k,-6.4,4.2,zb+.2,7,10);vending(k,6.4,zb+.7,0x2a6ac8);exting(k,-7,3);
    k.lamp(0,4,0,0xf4f8ff,.8,12);GFIN(k);
  });

  /* ============ 1: 서바이벌 게임장 — 주말 모의전 (평범) ============ */
  W('mc_paintball',()=>{
    const k=OUT('mc_paintball',0x7a9a52,null,{pos:[6,6,13],look:[-.4,1,-1.4]},{x:-2.4,y:0,z:1,yaw:PI/2+.35},{hemi:1,sun:.7});const{B}=k;
    const wall=(x,z,yaw,w)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;for(let i=0;i<w/.3;i++)b(.27,1.1+(i%3)*.06,.12,i%2?0x9a7a4a:0x8a6a3a,-w/2+i*.3,.55,0);b(w,.12,.14,0x5a4020,0,.85,.02)};
    wall(-.9,.6,PI/2-.2,1.8);wall(3.2,-.6,PI/2+.2,1.8);wall(.6,-3.6,.2,2.4);wall(-4.6,-2.8,-.3,2);
    tires(k,1.4,1.8,4);tires(k,-3,-3.8,3);tires(k,5.4,1.2,3);drum(k,.4,-1,0x2a6ac8);drum(k,-5.6,.6,0xc8402a);crate(k,2.2,0,-2.4);
    for(let i=0;i<30;i++)B(.2+(i%3)*.12,.02,.2+(i%4)*.1,[0xff4a8a,0x40d8ff,0xf4e040,0x60ff70][i%4],-6+((i*37)%120)/10,.02,-4+((i*23)%80)/10,{ns:true}).rotation.y=i;
    heroGun(k,-2.4,0,1,PI/2+.35);
    arm(k,N(k,-4.2,-.6,PI/2+.1,'aim',1,CAS(0x3a5a3a)),false,0xf48a20);arm(k,N(k,-3.4,-1.8,PI/2-.2,'aim',2,CAS(0x4a6a3a)),false,0xf48a20);
    arm(k,N(k,4.4,-1,-PI/2,'aim',4,CAS(0x3a5a8a)),false,0xf48a20);arm(k,N(k,5,-3,-PI/2+.3,'run',5,CAS(0x2a4a7a)),false,0xf48a20);
    N(k,6,3,-2.4,'clap',6,CAS(0xf4d040));
    for(const [x,z,s] of[[-9,-7,1.4],[-6,-8,1.1],[0,-8,1.3],[5,-7.4,1.5],[9,-6,1.1],[11,-1,1.3],[-11,-2,1.2]])pine(k,x,z,s);
    BAN(k,'○○ 서바이벌 게임장',-.6,3.2,-6,5,.8,'#2a4a1a','#fff','#f4f4f4');for(const x of[-3,1.8])CYL(k,.07,.07,3,0x5a4020,x,1.5,-6.05);GFIN(k);
  });

  /* ============ 1-2: 실내 사격장 — 백발백중 (평범, 살짝) ============ */
  W('mc_range',()=>{
    const k=IN('mc_range',16,11,5,0x44444c,0x6a6a72,0xd8a020,'tile',{pos:[-.6,5.6,10],look:[-.4,1,-1]},{hemi:.85,sun:.25},0x14141a,{x:-3.4,y:0,z:.4,yaw:PI/2});const{B,zb}=k;
    for(const z of[-3,-1.3,.4,2.1]){B(.5,1,1.1,0x3a3d44,-2.2,.5,z);B(.6,.08,1.2,0x8a6a42,-2.2,1,z,{ns:true});
      B(.1,2.2,.1,0x55585f,6,1.1,z);canvasPlane(1,1.4,100,140,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#1a1a1a';c.beginPath();c.arc(w/2,34,18,0,PI*2);c.fill();c.fillRect(w/2-28,54,56,70);c.strokeStyle='#f4f0e0';c.lineWidth=2;for(const r of[8,18,28]){c.beginPath();c.arc(w/2,84,r,0,PI*2);c.stroke()}c.fillStyle='#ff4a2a';for(let i=0;i<7;i++)c.fillRect(w/2-4+((i*13)%9)-4,80+((i*7)%9),4,4)},k.root,5.9,1.9,z,-PI/2)}
    for(const z of[-3.85,-2.15,-.45,1.25,2.95]){B(1,.1,.08,0x8a929c,-2.4,1.1,z,{ns:true});B(.08,1.1,.08,0x55585f,-2.4,.55,z,{ns:true})}
    B(16,.04,.14,0xd8a020,0,.02,3.3,{ns:true});
    heroGun(k,-3.4,0,.4,PI/2,true);
    for(const [i,z] of[[1,-3],[2,-1.3],[4,2.1]])arm(k,N(k,-3.4,z,PI/2,'aim',i,CAS([0x3a3a46,0x5a6a8a,0x6a4a3a][i%3])),i!==4);
    for(const z of[-3,-1.3,.4])tracer(k,[-2,1.2,z],[5.8,1.7,z],z*.3);
    N(k,-5.8,1.4,1.4,'idle',0,CAS(0xc8402a));
    for(let r=0;r<3;r++){B(2.6,.08,.3,0x3a3d44,-5.6,1.4+r*.6,zb+.34);for(let i=0;i<3;i++)hung(k,-6.5+i*.95,1.6+r*.6,zb+.42)}
    for(let i=0;i<40;i++)CYL(k,.02,.02,.07,0xd8b84a,-3.4+((i*13)%20)/10,.03,-3.4+((i*29)%60)/10).rotation.z=PI/2;
    k.sign('○○ 실탄 사격장',0,4.35,zb+.2,4,.65,'#fff','#1a1a1a');board(k,3,2.9,zb+.18,3,1.4,'이번 달 기록',['1위  ○○○  99점','2위  박○○  81점','3위  김○○  77점']);
    exting(k,7.4,3);k.lamp(-2,4,0,0xfff0d8,.9,10);k.lamp(5,3.6,-1,0xf4f8ff,.7,8);GFIN(k);
  });

  /* ============ 1-2: 산악 행군 — 혼자만 안 지친다 (평범, 살짝) ============ */
  W('mc_march',()=>{
    const k=OUT('mc_march',0x6a8a4a,null,{pos:[8,6.4,12.6],look:[-.8,1.4,-1.6]},{x:2.8,y:0,z:.8,yaw:PI/2+.3},{hemi:.95,sun:.7});const{B}=k;
    B(30,.04,3,0xb09060,0,.03,.4,{ns:true});
    for(const [x,z,r,h] of[[-13,-14,8,10],[-2,-17,10,13],[11,-14,8,9]]){CYL(k,0,r,h,0x4a7a52,x,h/2,z);CYL(k,0,r*.28,h*.28,0xf4f8fa,x,h*.87,z)}
    for(let i=0;i<22;i++){const x=-13+i*1.25,z=i%2?-4.6-((i*7)%5)*.5:-3.2-((i*11)%4)*.4;pine(k,x,z,.8+((i*13)%5)*.14)}
    pine(k,-8,4,1);pine(k,-10,2.6,1.2);pine(k,9.6,-1.6,1.1);
    rock(k,-6,2.8,.8,0x8a8a92);rock(k,5.8,-1.8,.6,0x8a8a92);rock(k,-9,-1.6,1,0x7a7a82);
    for(let i=0;i<4;i++){const x=.8-i*1.9,p=arm(k,N(k,x,.4+(i%2?.35:-.35),PI/2,'walk',i,i<2?J():CAS(0x5a6a3a)));}
    N(k,-7.4,.2,PI/2,'sad',6,CAS(0x6a6a44));
    heroGun(k,2.8,0,.8,PI/2+.3);
    flag(k,4.6,-.6,3.4,0x2a3a1a);
    BAN(k,'정상까지 12km',-5,1.8,-2.2,2.4,.6,'#5a4020','#fff','#d8b88a');CYL(k,.08,.08,1.6,0x5a4020,-5,.8,-2.25);
    bag(k,5.4,0,2.6);GFIN(k);
  });

  /* ============ 2: 새벽 항구 경호 — 상자 속의 것 (수상) ============ */
  W('mc_dock',()=>{
    const k=OUT('mc_dock',0x34363c,null,{pos:[5.6,4.8,11],look:[-.6,1.4,-1.8]},{x:-2,y:0,z:.6,yaw:PI/2-.35},{hemi:.55,sun:.18},0x0a0e1a);const{B}=k;DARK(k,0x0a0e1a);
    const box=(x,y,z,c)=>{B(4,2,2,c,x,y+1,z);for(let i=0;i<9;i++)B(.1,1.8,.06,0x2a1c18,x-1.7+i*.42,y+1,z+1.02,{ns:true})};
    box(-6,0,-5,0x8a3a2a);box(-6,2,-5,0x2a5a7a);box(-1.6,0,-5.4,0x3a6a4a);box(3,0,-5,0x7a5a2a);box(3,2,-5,0x6a2a3a);box(7.4,0,-4,0x2a4a7a);
    for(let i=0;i<60;i++)glow(.5+(i%3)*.3,.02,.06,0x2a4a7a,-20+((i*37)%40),.02,-12-((i*13)%9),k.root);
    CYL(k,.2,.24,8,0xd8a020,9,4,-6);B(6,.3,.3,0xd8a020,6.6,7.8,-6);CYL(k,.02,.02,2.6,0x14141a,4.4,6.4,-6);B(1.4,.8,.9,0x7a5a30,4.4,4.8,-6);
    /* 열어 본 상자: 총이 들어 있다 */
    crate(k,0,0,-.6,1.4);B(1.36,.1,1.36,0x2a1c10,0,.99,-.6,{ns:true});for(let i=0;i<4;i++){const g=grp(k.root,.05,1.1,-1.02+i*.3);g.rotation.z=PI/2;rifleParts(g,0x1a1c20)}
    const lid=B(1.45,.08,1.4,0x7a5a30,1.3,.6,-.6,{ns:true});lid.rotation.z=1.2;
    crate(k,-4.4,0,-2.4,1.1);crate(k,-4.4,.77,-2.4,.8);crate(k,4,0,-1.6,1.2);drum(k,5.4,-2,0x5a6a3a);
    heroGun(k,-2,0,.6,PI/2-.35);
    N(k,1.9,-.4,-PI/2-.1,'idle',2,RICH());arm(k,N(k,-5.4,.4,.9,'idle',0));arm(k,N(k,6,1,-1.2,'idle',4));N(k,2.2,-2.6,-.4,'smoke',7,J());
    sedan(k,7,3,PI-.25,0x14141a);
    streetlamp(k,-7.6,.6);k.lamp(0,3.4,0,0xffd890,1,8);k.lamp(-6,4,-1,0x8ab8ff,.5,11);k.lamp(6,3,2,0xff9a50,.4,8);GFIN(k);
  });

  /* ============ 2-3: 뒷골목 총포상 뒷방 — 흥정 (수상) ============ */
  W('mc_backroom',()=>{
    const k=IN('mc_backroom',13,10,4.8,0x3a2a20,0x3a342e,0x1a140e,'wood',{pos:[3.6,4.6,8.6],look:[-.3,1.3,-1.6]},{hemi:.55,sun:.14},0x0a0806,{x:-1.9,z:-1,yaw:PI/2-.2,h:.52});const{B,zb}=k;DARK(k,0x0a0806);
    k.o.spots.sit={x:-1.9,z:-1,yaw:PI/2-.2,h:.52};k.o.spots.stand={x:2.6,y:0,z:1.6,yaw:-2.4};
    B(9,3.2,.08,0x7a5a3a,-.6,2.3,zb+.16,{ns:true});for(let r=0;r<4;r++)for(let i=0;i<5;i++){const x=-4.1+i*1.7,y=1.2+r*.68;hung(k,x,y,zb+.3,[0x22262a,0x4a5a34,0x5a4a30][(i+r)%3]);B(.08,.08,.14,0xc8a060,x-.2,y-.1,zb+.22,{ns:true})}
    const t=grp(k.root,5,1.2,zb+.5);t.rotation.z=.2;tube(grp(t,0,0,0));
    seat(k,-1.9,-1,PI/2-.2,0x4a2a1a);desk(k,-.6,-1,1.8,1.1,0x5a3a22);seat(k,.8,-1,-PI/2+.2,0x4a2a1a);
    k.o.snapSit=1;addNpc(k.o,.8,-1,-PI/2+.2,{pose:'sit',male:true,age:52,body:'fat',outfit:CAS(0x55483a)});
    money(k,-1.3,.87,-1.35,10);for(let i=0;i<4;i++){sph(k,-.1+i*.17,.9,-.62,.075,0x3a4a2a);B(.03,.07,.03,0xc8ccd4,-.1+i*.17,.99,-.62,{ns:true})}
    {const g=grp(k.root,-.5,.86,-1.1);g.rotation.set(0,.5,PI/2);rifleParts(g,0x1a1c20)}
    for(const [x,z,w] of[[-5,.6,1],[-5.2,-.8,.9],[5,-1.6,1.1],[5.2,-.2,.8]])crate(k,x,0,z,w);crate(k,5,.77,-1.6,.8);
    for(let i=0;i<14;i++)CYL(k,.045,.045,.16,0xd8b84a,4.7+(i%5)*.14,.9,-.3+Math.floor(i/5)*.14);
    arm(k,N(k,2.8,-2.6,-.5,'idle',0));
    cctv(k,-5.8,3.8,zb+.4,.6);BAN(k,'현금만 · 영수증 없음',-.6,4.3,zb+.2,4,.55,'#1a0e08','#ffb060','#8a5a2a');
    bulb(k,-.6,3.2,-1,0xffc070,1.2);k.lamp(0,3,zb+1.6,0xfff0d0,.45,7);GFIN(k);
  });

  /* ============ 3: 지하 격투 케이지 — 혼자 다 눕힌다 (수상) ============ */
  W('mc_cage',()=>{
    const k=IN('mc_cage',19,14,7,0x2a2428,0x1e181c,0x8a1a1a,'tile',{pos:[5.4,6.4,11.6],look:[-.2,1,-1.6]},{hemi:.55,sun:.12},0x060405,{x:-.2,y:.2,z:-1.4,yaw:PI/2+.2});const{B,zb}=k;DARK(k,0x060405);
    const CX=0,CZ=-1.6,R=3.6;
    CYL(k,R+.1,R+.1,.2,0x14141a,CX,.1,CZ);CYL(k,R-.2,R-.2,.04,0x6a2a2a,CX,.21,CZ);
    for(let i=0;i<8;i++){const a=i*PI/4+PI/8,x=CX+Math.cos(a)*R,z=CZ+Math.sin(a)*R,b=a+PI/4,x2=CX+Math.cos(b)*R,z2=CZ+Math.sin(b)*R,front=(z+z2)/2>CZ+1.5;CYL(k,.09,.09,front?1.4:2.4,0x14141a,x,front?.9:1.4,z);
      const len=Math.hypot(x2-x,z2-z),yaw=-Math.atan2(z2-z,x2-x),H=front?[.55,.9]:[.6,1.2,1.8,2.4];for(const h of H)B(len,.05,.05,0x8a929c,(x+x2)/2,h,(z+z2)/2,{ns:true}).rotation.y=yaw}
    k.o.spots.stand={x:-.2,y:.2,z:-1.4,yaw:PI/2+.2};
    N(k,1.1,-1.7,-PI/2,'flinch',1,CAS(0x3a5a8a),.2);
    addNpc(k.o,-1.6,-3,.6,{pose:'sleep',male:true,age:29,body:'fat',outfit:CAS(0x2a2a2a),y:.3});
    addNpc(k.o,1.8,-.2,2.4,{pose:'sleep',male:true,age:34,body:'fit',outfit:CAS(0x5a2a2a),y:.3});
    for(const [i,x,z] of[[0,-6,-3.4],[1,-5.6,-1.4],[2,-6.2,.6],[3,5.8,-3.2],[4,6.2,-1.2],[5,5.6,.8],[6,-2.4,-6],[7,0,-6.2],[8,2.4,-6]])addNpc(k.o,x,z,Math.atan2(CX-x,CZ-z),{pose:i%2?'clap':'wave',male:i%4!==1,age:25+(i*7)%30,outfit:i%3===0?RICH():CAS([0x3a3a46,0x5a2a2a,0x2a4a3a][i%3])});
    for(const x of[-7.6,7.6]){desk(k,x,2.4,1.4,.8,0x3a2a20);money(k,x-.5,.86,2.3,8)}
    BAN(k,'무제한 · 항복 없음',0,5.4,zb+.3,6,.9,'#14060a','#ff6a5a','#8a1a1a');
    B(3,.12,3,0x3a3d44,CX,6.4,CZ,{ns:true});glow(2.6,.05,2.6,0xfff4d8,CX,6.32,CZ,k.root);beam(k,CX,6.3,CZ,0xfff0d0,.08,3);
    k.lamp(CX,4.4,CZ,0xfff0d8,1.3,10);k.lamp(-6,3,1,0xff4a3a,.55,9);k.lamp(6,3,1,0xff4a3a,.55,9);GFIN(k);
  });

  /* ============ 3: 정글 훈련 캠프 — 지옥 교관 (수상) ============ */
  W('mc_jungle',()=>{
    const k=OUT('mc_jungle',0x4a6a2a,null,{pos:[7,6.6,13.4],look:[-.6,1.2,-1.8]},{x:-3.6,y:.5,z:1,yaw:PI/2-.3},{hemi:.75,sun:.45},0x35503a);const{B}=k;DARK(k,0x35503a);
    B(14,.03,8,0x7a5a3a,0,.02,-.6,{ns:true});
    for(let i=0;i<26;i++){const x=-15+i*1.2,z=-7.4-((i*7)%4)*.6;palm(k,x,z,.9+((i*13)%5)*.12)}
    palm(k,-9,-2,1.2);palm(k,9,-3,1.1);palm(k,10,2,1);
    for(let i=0;i<40;i++){const m=sph(k,-14+((i*37)%28),.3,-6-((i*11)%3)*.5,.6,i%2?0x2a6a2a:0x3a7a34);m.scale.y=.7}
    tent(k,-6,-3.6,.4,0x5a6a3a);tent(k,5.8,-3.8,-.4,0x6a6a3a);
    sandbags(k,.4,-4.4,7,3,0);sandbags(k,-7,.8,4,2,PI/2);
    /* 교관 단 */
    B(2,.5,1.8,0x6a4a2a,-3.6,.25,1);flag(k,-5.6,-.4,3.6,0x1a2a10);
    arm(k,N(k,-.6,-1.4,PI/2,'punch',1,CAS(0x5a6a3a)));N(k,.7,-1.4,-PI/2,'punch',2,CAS(0x6a5a3a));
    N(k,2.4,.4,PI/2,'kick',4,CAS(0x5a6a3a));N(k,3.8,.4,-PI/2,'flinch',5,CAS(0x4a5a2a));
    arm(k,N(k,1,-2.9,-PI/2,'run',6,CAS(0x5a6a3a)));arm(k,N(k,3,-2.9,-PI/2,'run',7,CAS(0x6a6a3a)));
    addNpc(k.o,4.6,2.4,-.8,{pose:'sleep',male:true,age:24,outfit:CAS(0x5a6a3a),y:.1});
    for(let i=0;i<6;i++){const a=i*1.05;rock(k,-.6+Math.cos(a)*.55,2.2+Math.sin(a)*.55,.2,0x6a6a72)}fire(k,-.6,.1,2.2,.7);
    drum(k,7,-.6,0x4a5a34);crate(k,7.2,0,.8);
    k.lamp(-.6,1.6,2.2,0xff8a30,.8,7);GFIN(k);
  });

  /* ============ 3-4: 사막 수송 호위 — 총격전 (범죄 느낌) ============ */
  W('mc_convoy',()=>{
    const k=OUT('mc_convoy',0xc89a60,null,{pos:[5.8,9,20],look:[2,1.2,-1.6]},{x:-.6,y:0,z:2,yaw:PI/2+.45},{hemi:.85,sun:.6},0xd87a40);const{B}=k;DARK(k,0xd87a40);
    B(44,.03,4.4,0x8a7a68,0,.02,-1,{ns:true});for(let i=0;i<14;i++)B(1.4,.02,.14,0xe8e0c0,-20+i*3,.04,-1,{ns:true});
    for(const [x,z,s] of[[-14,-8,2.6],[-6,-10,1.6],[4,-9,2.2],[13,-7,3],[-13,4,1.2],[12,4.6,1]])rock(k,x,z,s,0xa86a40);
    for(const [x,r,h] of[[-18,7,4],[16,9,5]])CYL(k,r*.4,r,h,0xb87048,x,h/2,-18);
    truck(k,-7.6,-1.6,0);truck(k,-13.4,-1.6,0);
    const j=jeep(k,-2.4,-2.4,0,0x6a6a3a);B(.16,.9,.16,0x2a2a1a,-3.4,1.42,-2.4,{ns:true});B(1.1,.16,.16,0x14140f,-2.9,1.9,-2.4,{ns:true});
    const f=glow(.3,.24,.24,0xffd040,-2.2,1.9,-2.4,k.root);k.ticks.push(T=>f.visible=(T*9%1)<.35);
    addNpc(k.o,-3.55,-2.4,PI/2,{pose:'aim',male:true,age:31,body:'fit',outfit:J(),y:.97});
    for(let i=0;i<4;i++)tracer(k,[-2.2,1.9,-2.4],[9,1+i*.3,-2.6+i*.5],i*.27);
    for(let i=0;i<3;i++)tracer(k,[9,1.4,-1+i*.6],[-1,1.5,.4+i*.5],i*.33+.1,0xff5a3a);
    /* 불타는 습격 차량 */
    const w1=jeep(k,9.4,-2.4,2.6,0x3a2a22);w1.rotation.z=.18;fire(k,9.4,1,-2.4,1.3);const w2=jeep(k,11.6,1.6,-2.2,0x2a2220);w2.rotation.x=.25;fire(k,11.4,.8,1.6,1);
    boom(k,13,1.6,-4,1.2,2.8,0);
    sandbags(k,.8,1.8,3,3,PI/2+.3);
    heroGun(k,-.6,0,2,PI/2+.45,true);
    arm(k,N(k,-2.8,1,PI/2+.2,'aim',0),true);arm(k,N(k,-4.6,2.8,PI/2+.3,'aim',4),true);arm(k,N(k,1.6,-3.6,PI/2,'aim',7),true);zook(k,N(k,-5.6,.4,PI/2+.15,'aim',2));
    arm(k,N(k,6.6,-.8,-PI/2,'aim',1,enemy()),true);arm(k,N(k,7.4,2.6,-PI/2-.3,'aim',5,enemy()),true);addNpc(k.o,4.6,1.2,-.6,{pose:'kneel',male:true,age:33,outfit:enemy()});
    smoke(k,-18,1,4,1.4);k.lamp(9,3,-1,0xff7a20,1.2,12);GFIN(k);
  });

  /* ============ 4: 폐허 옥상 — 바주카 한 방 (범죄) ============ */
  W('mc_rooftop',()=>{
    const k=OUT('mc_rooftop',0x3a3438,null,{pos:[3.6,10.6,21],look:[1.4,4,-1.6]},{x:-5.6,y:4,z:.4,yaw:PI/2},{hemi:.6,sun:.25},0x2a1420);const{B}=k;DARK(k,0x2a1420);
    const ruin=(x,z,w,h,d,c,lit)=>{B(w,h,d,c,x,h/2,z);for(let i=0;i<4;i++)B(w*.22,.5+((i*7+x)%3+3)%3*.4,d*.9,c,x-w*.36+i*w*.24,h+.3,z,{ns:true});for(let r=0;r<Math.floor(h/1.3);r++)for(let i=0;i<Math.floor(w/1.1);i++){const q=(r*5+i*3+Math.round(x))%7;if(q<0)continue;if(lit&&q===0)glow(.5,.7,.04,0xffa030,x-w/2+.7+i*1.1,.9+r*1.3,z+d/2+.02,k.root);else B(.5,.7,.04,0x100a10,x-w/2+.7+i*1.1,.9+r*1.3,z+d/2+.02,{ns:true})}};
    /* 우리 옥상 */
    B(9,4,6,0x55505a,-5,2,0);B(9.2,.1,6.2,0x3a363e,-5,4.01,0,{ns:true});for(const [x,z,w,d] of[[-5,-3,9,.3],[-9.5,0,.3,6]])B(w,.7,d,0x6a646e,x,4.35,z);B(9,.3,.3,0x6a646e,-5,4.15,3);
    for(let r=0;r<3;r++)for(let i=0;i<8;i++)B(.5,.7,.04,0x14101a,-8.6+i*1.05,.9+r*1.15,3.02,{ns:true});
    ruin(6.4,-1,4.6,8,4,0x7a6a6a,true);ruin(-13,-7,5,6,3,0x4a4250);ruin(-6,-10,5,10,3,0x3e3848);ruin(1,-11,6,7,3,0x4a4050,true);ruin(14,-8,5,11,3,0x3a3444);ruin(16,2,4,5,3,0x4a3e48);
    for(let i=0;i<26;i++)B(.4+(i%3)*.3,.3+(i%4)*.2,.5,0x4a4448,-2+((i*37)%18),.2,-4+((i*23)%10),{ns:true}).rotation.y=i;
    fire(k,3,.2,-3,1.4);fire(k,12,.2,3,1.2);fire(k,6.4,8.2,-1,1.3);smoke(k,-13,6,-7,2);
    heroZook(k,-5.6,4,.4,PI/2);
    rocket(k,[-4.6,5.42,.52],[4.2,6,-.2],2.4,0,1.6);
    zook(k,N(k,-7.8,-1.8,PI/2+.15,'aim',1,J(),4));arm(k,N(k,-3.2,1.8,PI/2-.3,'aim',4,J(),4),true);arm(k,N(k,-2.2,-1.6,PI/2,'aim',7,J(),4),true);N(k,-8.4,1.2,1.3,'idle',2,J(),4);
    for(let i=0;i<3;i++)tracer(k,[-1.6,5.2,-1.4+i*1.4],[4.1,3+i,-.6+i*.4],i*.3);
    for(let i=0;i<3;i++)rock(k,-8+i*.5,2,.18,0x3a3a40);crate(k,-8.6,4,-1.8,.8);
    k.lamp(5,7,2,0xff8a30,1.3,16);k.lamp(-6,7,3,0xffd0b0,.8,10);GFIN(k);
  });

  /* ============ 4-5: 산악 요새 습격 — 헬기 지원 (범죄) ============ */
  W('mc_heli',()=>{
    const k=OUT('mc_heli',0x5a5a48,null,{pos:[1,9.6,21],look:[3.4,2.8,-3]},{x:-5.4,y:0,z:1.6,yaw:PI/2+.4},{hemi:.65,sun:.35},0x1c1a2e);const{B}=k;DARK(k,0x1c1a2e);
    for(const [x,r,h] of[[-17,9,11],[2,12,15],[19,9,12]])CYL(k,0,r,h,0x2e3440,x,h/2,-20);
    /* 요새 */
    B(2,4.6,9,0x6a645a,10,2.3,-3);for(let i=0;i<8;i++)B(2.1,.6,.6,0x7a746a,10,4.9,-7+i*1.14);
    for(const z of[-8.4,2.4]){CYL(k,1.3,1.5,6.8,0x5a544a,10,3.4,z);CYL(k,0,1.6,1.6,0x6a2a1a,10,7.6,z);glow(.06,.5,.5,0xffc860,8.62,5,z,k.root)}
    B(.3,2.8,2.4,0x2a1c10,8.95,1.4,-3);
    fire(k,9,.2,-4.6,1.2);fire(k,10,4.9,-6,1);fire(k,9.6,4.9,.2,1.1);
    heli(k,-4,6.8,-5,.15);heli(k,4.6,9,-10,.3,0x3a3a2a);
    rocket(k,[-2.4,6.3,-3.8],[9,4.6,-3.6],2.2,.9,1.3);
    heroZook(k,-5.4,0,1.6,PI/2+.4);
    rocket(k,[-4.3,1.42,1.3],[8.8,1.7,-2.6],2.4,0,1.7);
    sandbags(k,-7.6,.2,4,3,PI/2);tank(k,-10,-3.4,.1);
    arm(k,N(k,-2,-1.4,PI/2+.15,'aim',0),true);arm(k,N(k,-3.2,3.6,PI/2+.5,'aim',4),true);arm(k,N(k,1.4,1.8,PI/2+.2,'run',1),false);arm(k,N(k,3,-.8,PI/2,'run',6),false);zook(k,N(k,-6.8,-1.6,PI/2+.1,'aim',7));
    N(k,5.4,1.4,-PI/2,'flinch',2,enemy());addNpc(k.o,6,-5.4,-1,{pose:'kneel',male:true,age:40,outfit:enemy()});arm(k,addNpc(k.o,10,-1.4,-PI/2,{pose:'aim',male:true,age:28,outfit:enemy(),y:5.2}),true);
    for(let i=0;i<3;i++)tracer(k,[9,5.6,-1.4-i],[-3,1+i*.2,i],i*.3,0xff5a3a);
    boom(k,4,.5,-5,.9,3,1.2);
    for(const [x,z] of[[-11,3],[5,3.4],[-8,4.4]])rock(k,x,z,.8,0x55555c);
    k.lamp(8,4,-2,0xff8a30,1.5,18);k.lamp(-5,4,4,0xb8d0ff,.8,12);GFIN(k);
  });

  /* ============ 4-5: 달리는 장갑열차 — 추격전 (범죄) ============ */
  W('mc_train',()=>{
    const k=OUT('mc_train',0xa87a50,null,{pos:[2,10,20],look:[-3,1.8,-.2]},{x:2.4,y:1.4,z:-1,yaw:PI/2},{hemi:.8,sun:.55},0x6a3a4a);const{B}=k;DARK(k,0x6a3a4a);
    /* 선로와 뒤로 흘러가는 풍경 */
    for(const z of[-1.9,-.1])B(60,.12,.14,0x55555c,0,.1,z,{ns:true});
    const move=(m,x0,sp,span)=>k.ticks.push(T=>m.position.x=((x0-T*sp+span*50)%span)-span/2);
    for(let i=0;i<36;i++)move(B(.4,.08,2.6,0x5a3a22,0,.05,-1,{ns:true}),i*1.3,9,46.8);
    for(let i=0;i<8;i++){const g=grp(k.root,0,0,-6);Bx(g)(.2,4,.2,0x4a2a1a,0,2,0);Bx(g)(1.4,.14,.14,0x4a2a1a,0,3.6,0);move(g,i*6,9,48)}
    for(let i=0;i<10;i++){const g=grp(k.root,0,0,-10-((i*7)%4));const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1+(i%3)*.7),mat(0x8a5a3a));m.position.y=.7;g.add(m);move(g,i*5.2,5,52)}
    /* 객차 */
    const car=(x,w)=>{B(w,.4,2.4,0x3a3d44,x,1.2,-1);for(const s of[-1,1])for(const xx of[-w/2+.8,w/2-.8]){const m=CYL(k,.42,.42,.2,0x14141a,x+xx,.56,-1+s*.9);m.rotation.x=PI/2;CYL(k,.14,.14,.22,0x8a929c,x+xx,.56,-1+s*.9).rotation.x=PI/2}B(w,.1,2.5,0x55504a,x,1.36,-1,{ns:true})};
    car(.6,6.4);car(-6.6,6.4);car(7.6,5.6);for(const x of[-3,4.2])B(.9,.14,.3,0x14141a,x,1.2,-1,{ns:true});
    B(4,2,2.3,0x2a3a2a,8,2.4,-1);B(1.4,1,2.34,0x1c2a1c,9.2,3.9,-1);for(let i=0;i<3;i++)glow(.6,.4,.04,0xffd890,6.8+i*1.1,2.7,.18,k.root);CYL(k,.4,.3,1,0x14141a,7,3.9,-1);smoke(k,7,4.4,-1,1.1,6);
    sandbags(k,-8,-1,3,2,PI/2);k.root.children[k.root.children.length-1].position.y=1.4;crate(k,-9,1.4,-1.6,.8);crate(k,-5,1.4,-1.7,.9);
    heroZook(k,2.4,1.4,-1,PI/2+PI);k.o.spots.stand={x:2.4,y:1.4,z:-1,yaw:-PI/2};
    rocket(k,[1.3,2.82,-.86],[-11.4,1.3,2.6],2.2,0,1.6);
    arm(k,N(k,-5.8,-.6,-PI/2+.5,'aim',0,J(),1.4),true);zook(k,N(k,-4.2,-1.6,-PI/2+.3,'aim',4,J(),1.4));arm(k,N(k,.2,-1.7,-.3,'aim',7,J(),1.4),true);N(k,3.6,-1.2,-PI/2,'idle',1,J(),1.4);
    /* 뒤쫓는 차량 */
    const chase=(x,z,dead,still)=>{const g=jeep(k,x,z,0,0x3a2e28);if(!still)k.ticks.push(T=>g.position.x=x+Math.sin(T*2+z)*.3);if(dead){g.rotation.z=.3;fire(k,x,1,z,1.1)}};
    chase(-11.6,2.6,true);chase(-6.4,4.4,false,true);chase(-13,-4.4);
    arm(k,addNpc(k.o,-7.4,4.4,PI/2,{pose:'aim',male:true,age:30,outfit:enemy(),y:.97}),true);
    for(let i=0;i<4;i++)tracer(k,[-5,2.6,-.6],[-13,1,4-i*2],i*.25);for(let i=0;i<2;i++)tracer(k,[-6,1.8,4.4],[1,2.6,-.6],i*.5,0xff5a3a);
    boom(k,-16,1.4,-2,1.1,2.6,1.3);
    k.lamp(1,4.6,1,0xffd0a0,1,10);k.lamp(-10,3,3,0xff7a20,1.2,10);GFIN(k);
  });

  /* ============ 5: 사막의 사설 군사기지 — 전부 내 군대 (웅장) ============ */
  W('mc_fortress',()=>{
    const k=OUT('mc_fortress',0xb8925c,null,{pos:[-3,9.2,18.5],look:[-2.4,2.4,-4]},{x:-10.6,y:1.94,z:-2,yaw:PI/2-.35},{hemi:.85,sun:.6},0xc8603a);const{B}=k;k.o.wide=1;DARK(k,0xc8603a);
    for(const [x,r,h] of[[-24,12,6],[6,16,8],[28,10,5]])CYL(k,r*.3,r,h,0xa85a38,x,h/2,-30);
    B(40,3,1,0x8a7a5a,0,1.5,-15);for(let i=0;i<27;i++)B(.8,.7,1.1,0x9a8a68,-19.5+i*1.5,3.3,-15);
    for(const x of[-19,-7,7,19]){B(2.4,7,2.4,0x7a6a4a,x,3.5,-15);B(3,.3,3,0x5a4a30,x,7.2,-15);CYL(k,0,2,1.4,0x5a1a14,x,8.4,-15);flag(k,x-.6,-13.5,9,0x8a0a0a)}
    for(let i=0;i<4;i++){tank(k,-12+i*7.4,-11,-PI/2)}
    BAN(k,'◆  ○○ 시큐리티  ·  돈만 내면 어느 전쟁이든  ◆',0,11,-14,20,1.6,'#14100a','#f4d878','#8a1a1a');
    heli(k,-12,10,-12,.3);heli(k,13,11,-13,PI-.3);
    for(let i=0;i<3;i++){const g=grp(k.root,0,13+i*.7,-18-i*2),b=Bx(g);b(2.6,.4,.5,0x3a3d44,0,0,0);b(.9,.1,3,0x3a3d44,-.2,0,0);b(.5,.8,.1,0x3a3d44,-1.1,.4,0);glow(.5,.24,.24,0xffa030,-1.55,0,0,g);for(let j=1;j<14;j++)b(.5,.14,.14,0xf4f0e8,-1.6-j*.7,0,0);k.ticks.push(T=>g.position.x=((T*8+i*4)%56)-28)}
    /* 대표의 전차 위 */
    tank(k,-10.6,-2,-.35,0x23261f);
    /* 도열한 부대 */
    let n=0;for(let r=0;r<3;r++)for(let i=0;i<11;i++){const x=-6+i*1.6,z=-8+r*1.5;arm(k,N(k,x,z,0,'idle',n,J(DARKC(n%2?0x23261f:0x2a2e22))));n++}
    for(const z of[-2.6,3.4])zook(k,N(k,9.6,z,-PI/2,'idle',3,J()));
    /* 무릎 꿇은 각국의 지휘관 */
    [[-4.4,-2.6],[-4.8,.4],[-4.2,3.2],[-1,-1.4],[-1.2,1.8],[2,.2]].forEach(([x,z],i)=>{addNpc(k.o,x,z,-1.05,{pose:'kneel',male:i%4!==1,age:45+(i*3)%14,outfit:i%2?RICH():CAS([0x6a6a3a,0x3a4a6a][i%3%2])});bag(k,x-1.05,0,z+.6);beam(k,x,9,z,0xfff0d0,.04,1)});
    cry(k,'살려 주시오',-4.4,1.6,-2.6);cry(k,'두 배 주겠소!',-1,1.6,-1.4,{up:0.4});cry(k,'철수하겠습니다…',2,1.6,0.2);
    drum(k,11,4,0x4a5a34);drum(k,11.8,3.4,0x4a5a34);crate(k,11.4,0,1.6,1.2);for(const x of[-15,14])sandbags(k,x,3,5,3,.3*(x<0?1:-1));
    k.lamp(-9,7,1,0xffe0b0,1,14);k.lamp(4,6,3,0xffd0a0,.6,14);GFIN(k);
  });

  /* ============ 5: 초토화된 전장 — 혼자서 뒤집는다 (웅장) ============ */
  W('mc_warfield',()=>{
    const k=OUT('mc_warfield',0x3a2e28,null,{pos:[1,8.4,17],look:[-1,2.8,-4]},{x:-5.4,y:2.4,z:-2,yaw:PI/2+.35},{hemi:.85,sun:.35},0x2a0a0a);const{B}=k;k.o.wide=1;DARK(k,0x2a0a0a);
    for(let i=0;i<16;i++){const x=-30+i*4,h=3+((i*13)%7);B(3,h,2,0x1c1014,x,h/2,-22);B(1,1.4,2,0x1c1014,x+.8,h+.6,-22,{ns:true});for(let j=0;j<4;j++)if((i+j)%3===0)glow(.4,.5,.04,0xff7a20,x-.9+j*.6,1+(j%3)*.9,-20.96,k.root)}
    for(let i=0;i<90;i++)B(.3+(i%4)*.3,.2+(i%3)*.2,.4+(i%2)*.4,i%2?0x2a2220:0x4a3a30,-18+((i*37)%360)/10,.12,-14+((i*23)%240)/10,{ns:true}).rotation.y=i;
    /* 대표가 선 잔해 언덕 */
    B(5.4,.8,4,0x3a2c24,-5.6,.4,-2);B(4,.8,3,0x46342a,-5.5,1.2,-2);B(3,.8,2.4,0x3a2c24,-5.4,2,-2);for(let i=0;i<10;i++)rock(k,-8.4+((i*7)%9)*.7,.4-((i*5)%3)*.3,.34,0x4a3a34);
    flag(k,-6.6,-2.8,7,0x8a0a0a);
    tank(k,5,-10,.4,0x4a3a2a,true);fire(k,4.6,1.8,-10,2);tank(k,-12,-9,-.3,0x3a3a2a,true);fire(k,-12,1.6,-9,1.6);tank(k,13,-4,2.6,0x3a2a22,true);fire(k,13,1.6,-4,1.8);
    const h=heli(k,12,1.6,-13,.5,0x2a2420);h.rotation.z=-.5;fire(k,12,.4,-12,2.2);heli(k,-10,11,-13,.2);heli(k,9,12.4,-15,PI-.2);
    fire(k,-15,.1,3,1.3);fire(k,9,.1,6,.9);fire(k,0,.1,-14,1.8);
    boom(k,-2,2,-15,2.4,3,0);boom(k,10,3,-17,2,2.6,1.1);boom(k,-17,3,-14,2,3.4,2);
    heroZook(k,-5.4,2.4,-2,PI/2+.35);
    rocket(k,[-4.3,3.82,-2.3],[8,2.4,-7.4],2.4,0,2.2);rocket(k,[-6,1.8,4],[10,1.8,-4],2.4,1.1,1.8);rocket(k,[-6,9.4,-11],[5,2,-10],2.8,.6,1.6);
    zook(k,N(k,-7,4,1.9,'aim',1));zook(k,N(k,-9.4,1.2,PI/2+.3,'aim',4));
    for(let i=0;i<6;i++)arm(k,N(k,-13+((i*7)%9)*.4,-3+i*1.4,PI/2+.25,i%3===2?'run':'aim',i+2),i%3!==2);
    for(const [x,z] of[[-2.6,.6],[1,3],[-.4,6]])arm(k,N(k,x,z,PI/2+.4,'walk',3,J()));
    for(let i=0;i<5;i++)tracer(k,[-4,3+i*.2,-1+i],[14,1+i*.4,-6+i*2],i*.21);
    /* 항복한 적 장군들 */
    [[3.6,-1.4],[4.4,1.8],[7,.2],[7.6,3.4]].forEach(([x,z],i)=>{addNpc(k.o,x,z,-1.05,{pose:'kneel',male:true,age:52+i*3,body:i%2?'fat':'normal',outfit:CAS([0x4a5a3a,0x5a5248][i%2])});const g=grp(k.root,x-1,.14,z+.55);g.rotation.z=PI/2;rifleParts(g,0x1a1c20)});
    cry(k,'항복이다!',3.6,3.1,-1.4);cry(k,'못 당하겠소…',5.4,2.4,1.8);
    k.lamp(-6,7,1,0xffc890,1.1,14);k.lamp(6,5,-7,0xff6a20,1.6,22);k.lamp(-10,5,-7,0xff4a20,1,18);k.lamp(6,6,5,0x8ab0ff,.5,16);GFIN(k);
  });

  Object.assign(PLACE_N,{mc_gym:'동네 헬스장',mc_paintball:'서바이벌 게임장',mc_range:'실내 사격장',mc_march:'산악 행군길',mc_dock:'새벽 항구',mc_backroom:'총포상 뒷방',mc_cage:'지하 격투 케이지',mc_jungle:'정글 훈련 캠프',mc_convoy:'사막 수송로',mc_rooftop:'폐허 옥상',mc_heli:'산악 요새',mc_train:'달리는 장갑열차',mc_fortress:'사막 군사기지',mc_warfield:'초토화된 전장'});
})();
