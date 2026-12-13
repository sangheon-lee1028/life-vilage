/* ===== 영화감독 촬영 장면 4개: 1~2단계(소박한 촬영) 2개 · 4~5단계(초대형 촬영) 2개 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const CREW=(c)=>GKOUT(c||0x2a2a32,0x2a2a32,{cap:0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  /* 촬영 장비 */
  const cam=(p,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;p.add(g);const b=Bx(g);b(.5,.5,.9,0x14141a,0,0,0,{ns:true});b(.3,.3,.4,0x2a2a32,0,0,.6,{ns:true});b(.36,.36,.06,0x6ab0ff,0,0,.82,{ns:true});b(.3,.2,.3,0x2a2a32,0,.35,-.1,{ns:true});return g};
  const tripod=(k,x,z,ry)=>{const g=grp(k,x,0,z,ry);for(let i=0;i<3;i++){const a=i*2.1,l=Bx(g)(.05,1.4,.05,0x3a3a42,Math.cos(a)*.3,.7,Math.sin(a)*.3,{ns:true});l.rotation.z=Math.cos(a)*.2;l.rotation.x=-Math.sin(a)*.2}cam(g,0,1.55,0,0);return g};
  const lightStand=(k,x,z,ry,c,soft)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(.06,2.6,.06,0x3a3a42,0,1.3,0,{ns:true});if(soft){b(1.2,1.2,.5,0x2a2a32,0,2.8,0,{ns:true});G(1.1,1.1,.04,c||0xfff4e0,0,2.8,.27,g)}else{b(.6,.5,.5,0x2a2a32,0,2.7,0,{ns:true});G(.5,.4,.04,c||0xfff4e0,0,2.7,.27,g)}return g};
  const chairD=(k,x,z,ry,txt)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);for(const dx of[-.3,.3])b(.06,1,.06,0x6a4a2a,dx,.5,0,{ns:true});b(.7,.06,.6,0x2a2a32,0,.6,0,{ns:true});b(.7,.4,.06,0x2a2a32,0,1.05,-.3,{ns:true});if(txt){const s=k.sign(txt,0,1.05,-.33,.6,.25,'#fff','#2a2a32',14);g.add(s);s.position.set(0,1.05,-.34);s.rotation.y=PI}};
  const monitor=(k,x,z,ry)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(.06,1.3,.06,0x3a3a42,0,.65,0,{ns:true});b(.9,.6,.08,0x14141a,0,1.5,0,{ns:true});G(.8,.5,.02,0x6ab0ff,0,1.5,.05,g);return g};
  const clapper=(k,x,z,ry)=>{const g=grp(k,x,1.3,z,ry);const b=Bx(g);b(.5,.36,.04,0x14141a,0,0,0,{ns:true});b(.44,.04,.05,0xf4f4f4,0,.08,0,{ns:true});const top=new THREE.Group();top.position.set(-.25,.2,0);g.add(top);const tb=Bx(top);tb(.5,.08,.05,0xf4f4f4,.25,0,0,{ns:true});tb(.1,.08,.06,0x14141a,.15,0,0,{ns:true});tb(.1,.08,.06,0x14141a,.35,0,0,{ns:true});return top};
  const boom=(k,x,z,tx,tz)=>{const L=Math.hypot(tx-x,tz-z)+.6,g=grp(k,x,2.4,z,Math.atan2(tx-x,tz-z));const b=Bx(g);const pole=b(.05,.05,L,0x8a8a94,0,.3,L/2,{ns:true});pole.rotation.x=-.18;b(.16,.16,.5,0x5a5a62,0,.95,L-.2,{ns:true});return g};

  /* ===== 🎞️ 1~2단계: 독립영화 — 밤 골목 포장마차 촬영 ===== */
  (function(){
    const k=init(GK('film_indie_alley',22,14,7,0x3a3a42,0x3a3236,0x2a2a2a,'asphalt',{pos:[11,6.5,10],look:[0,1.2,-2.4]},{hemi:.45,sun:.2},0x0a0c18));const{B,M,zb}=k;
    for(let i=0;i<5;i++){B(3.6,3,.1,0x6a6a72,-8+i*4,1.5,zb+.15,{ns:true});for(let j=0;j<10;j++)B(3.6,.04,.12,0x4a4a52,-8+i*4,.3+j*.28,zb+.2,{ns:true})}
    const neon=k.sign('포차',-4,4.4,zb+.2,2.2,.9,'#ff5a8a','#14141a',50);k.sign('24시 김밥',5,4.2,zb+.2,2.8,.7,'#6af0ff','#14141a',30);
    for(let i=0;i<14;i++){const t=i/13,x=-9+t*18,sag=.8*(1-Math.pow(2*t-1,2));G(.16,.16,.16,0xffd890,x,5.6-sag,-2,k.root)}
    const tent=grp(k,-2,0,-3.4);const tb=Bx(tent);for(const [dx,dz] of[[-1.8,-1.2],[1.8,-1.2],[-1.8,1.2],[1.8,1.2]])tb(.08,2.4,.08,0x8a8a94,dx,1.2,dz,{ns:true});k.M(new THREE.BoxGeometry(4,.1,2.8),0xff7a2a,-2,2.45,-3.4,0x6a2a00,.75);
    B(1.4,.08,.8,0x8a6a4a,-2,.8,-3.4);for(const dx of[-.6,.6])B(.08,.8,.08,0x5a4a3a,-2+dx,.4,-3.4,{ns:true});for(let i=0;i<3;i++)k.M(new THREE.CylinderGeometry(.06,.06,.25,8),0x3aa86a,-2.3+i*.3,.96,-3.4);
    k.chair(-3.2,-3.4,0x3a6ae8);k.chair(-.8,-3.4,0x3a6ae8);k.npc(-3.2,-3.4,PI/2,'sit',true,29,GKOUT(0x6a6a7a,0x2a2a3a,{jacket:0x4a5a6a}));k.npc(-.8,-3.4,-PI/2,'sit',false,27,GKOUT(0xe8d8c8,0x3a3a4a));
    tripod(k,2.4,1,face(2.4,1,-2,-3.4));k.npc(2.4,1.9,face(2.4,1.9,-2,-3.4),'idle',true,31,CREW(0x2a3a4a));
    boom(k,-5.2,-.8,-2,-3.4);k.npc(-5.2,-.8,face(-5.2,-.8,-2,-3.4),'idle',false,26,CREW(0x4a2a3a));
    const ref=grp(k,1.4,0,-5.6);Bx(ref)(.05,1.2,.05,0x3a3a42,0,.6,0,{ns:true});const disc=k.M(new THREE.CylinderGeometry(.6,.6,.03,18),0xdfe4ec,1.4,1.5,-5.6);disc.rotation.x=PI/2.3;disc.rotation.z=.6;
    lightStand(k,-6,-5.4,PI*.25,0xffc87a);k.lamp(-5.6,2.6,-4.8,0xffb86a,1.1,10);
    const top=clapper(k,0,-1.2,PI);k.npc(0,-.8,PI,'idle',false,24,CREW(0x3a3a4a));
    chairD(k,5.6,2.6,face(5.6,2.6,-2,-3.4),'감독');k.npc(5.6,2.6,face(5.6,2.6,-2,-3.4),'sit',true,30,GKOUT(0x3a3a4a,0x2a2a32,{cap:0x8a2a2a}));monitor(k,4.6,1.8,face(4.6,1.8,6,3));
    for(let i=0;i<5;i++)G(.8+i*.2,.02,.5,0x3a4a6a,-6+i*3,.02,3+i%2,k.root);
    k.lamp(0,5,0,0x8a9aff,.5,20);
    k.ticks.push((T)=>{const u=(T%5)/5;top.rotation.z=u<.1?.5*(1-u*10):u<.12?0:.5;neon.visible=Math.sin(T*7)>-.85});
    GFIN(k);
  })();

  /* ===== ☕ 1~2단계: 단편영화 — 작은 카페 세트, 돌리 레일 위 카메라 ===== */
  (function(){
    const k=init(GK('film_short_cafe',20,14,6,0xa87a52,0xf4ead8,0x8a6a4a,'wood',{pos:[10,6,9.5],look:[0,1.2,-2.2]},{hemi:.95,sun:.55},0xf4ecdc));const{B,M,zb}=k;
    k.sign('카페 봄날',-3,4.6,zb+.2,4,.8,'#fff','#6a8a5a',36);
    B(6,3,.1,0xbfe4ff,4.6,2.4,zb+.18,{ns:true});for(const x of[1.6,4.6,7.6])B(.1,3,.14,0xf4f4f4,x,2.4,zb+.22,{ns:true});
    B(5,1.1,1,0x8a6a4a,-5,.55,zb+1.2);B(5.2,.08,1.1,0x5a3a22,-5,1.14,zb+1.2,{ns:true});k.shelf(-5,zb+.3,4.6,1.4,2);
    for(const [x,z] of[[-1.8,-1.2],[-4.6,-1.4]]){k.M(new THREE.CylinderGeometry(.5,.5,.06,16),0xf4f4f4,x,.8,z);k.M(new THREE.CylinderGeometry(.06,.06,.8,8),0x3a3a3a,x,.4,z)}
    B(1.6,.08,.9,0xf4f4f4,4.6,.82,zb+1.6);for(const dx of[-.7,.7])B(.08,.82,.08,0x3a3a3a,4.6+dx,.41,zb+1.6,{ns:true});for(const dx of[-.3,.3])k.M(new THREE.CylinderGeometry(.08,.06,.14,10),0xffffff,4.6+dx,.93,zb+1.6);
    k.chair(3.6,zb+1.6,0x6a8a5a);k.chair(5.6,zb+1.6,0x6a8a5a);k.npc(3.6,zb+1.6,PI/2,'sit',false,26,GKOUT(0xf4d8c8,0x3a4a6a));k.npc(5.6,zb+1.6,-PI/2,'sit',true,28,GKOUT(0x6a8aa8,0x2a2a3a));
    for(const dz of[-.35,.35])B(9,.08,.08,0x8a8a94,1,.06,1.4+dz,{ns:true});for(let i=0;i<10;i++)B(.12,.06,.9,0x5a4a3a,-3.4+i,.03,1.4,{ns:true});
    const dolly=grp(k,0,0,1.4);const db=Bx(dolly);db(1.2,.4,1,0x3a3a42,0,.3,0,{ns:true});db(.14,1,.14,0x2a2a32,0,1,0,{ns:true});cam(dolly,0,1.6,0,PI+.35);
    const op=k.npc(0,2.4,PI,'idle',true,33,CREW(0x2a3a4a));
    lightStand(k,1.4,-3.4,PI*.15,0xfff4e0,true);lightStand(k,8,-1,-PI*.4,0xfff4e0,true);k.lamp(4.6,3,-3,0xfff0e0,.9,10);
    boom(k,6.8,.6,4.6,zb+1.6);k.npc(6.8,.6,face(6.8,.6,4.6,-5),'idle',false,25,CREW(0x4a2a3a));
    monitor(k,-5.4,3,face(-5.4,3,0,0));chairD(k,-5.4,4,face(-5.4,4,0,0),'감독');k.npc(-5.4,4,face(-5.4,4,0,0),'sit',false,32,GKOUT(0xe8e0d0,0x2a2a32,{cap:0x3a5a8a}));k.npc(-7,4.4,PI*.8,'idle',false,27,CREW(0x6a6a7a));
    k.ticks.push((T)=>{const p=op&&op.g;dolly.position.x=-2+Math.sin(T*.4)*2.4;if(p){p.position.x=k.root.position.x+dolly.position.x;}});
    GFIN(k);
  })();

  /* ===== ⚔️ 4~5단계: 초대형 사극 전투씬 — 성곽 세트 · 기마대 · 테크노크레인 · 폭발 ===== */
  (function(){
    const k=init(GK('film_epic_battle',46,30,16,0x6a8a3a,0xbfd8e8,0x6a7a5a,'grass',{pos:[27,15,25],look:[0,2.4,-5]},{hemi:1,sun:.85},0xbfd8e8));const{B,M,zb}=k;
    B(40,6,2.4,0x9a8a74,0,3,zb+2);for(let i=0;i<20;i++)B(1,1,2.4,0x9a8a74,-19.5+i*2,6.5,zb+2,{ns:true});B(6,10,4,0x8a7a64,0,5,zb+2.4);B(7,1.2,5,0x4a3a2a,0,10.6,zb+2.4);B(3,4.4,.3,0x3a2a1a,0,2.2,zb+4.5,{ns:true});
    for(let i=0;i<8;i++){const x=-17+i*4.8;B(.1,4,.1,0x6a4a2a,x,8,zb+1,{ns:true});G(1.2,1.8,.04,i%2?0xc83a2a:0x2a4a9a,x+.65,9.1,zb+1,k.root)}
    const mkArmy=(x0,z0,cols,rows,body,dir)=>{const N=cols*rows,d=new THREE.Object3D(),geo=[[.5,1.1,.36,body,.95],[.32,.32,.32,0xf0c8a0,1.67],[.42,.22,.42,0x6a6a72,1.9],[.06,2.4,.06,0x8a7a5a,1.3]];const ims=geo.map(g=>{const m=new THREE.InstancedMesh(new THREE.BoxGeometry(g[0],g[1],g[2]),new THREE.MeshLambertMaterial({color:g[3]}),N);m.frustumCulled=false;k.root.add(m);return m});
      const base=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)base.push([x0+c*.9,z0+r*1.1,c*.3+r*.7]);
      const upd=(T)=>{const adv=Math.sin(T*.5)*1.4*dir;base.forEach((b,i)=>{geo.forEach((g,j)=>{d.position.set(b[0]+(j===3?.32:0),g[4]+(Math.abs(Math.sin(T*5+b[2]))*.08),b[1]+adv);d.updateMatrix();ims[j].setMatrixAt(i,d.matrix)})});ims.forEach(m=>m.instanceMatrix.needsUpdate=true)};upd(0);k.ticks.push(upd)};
    mkArmy(-19,-6,16,5,0xa82a2a,1);mkArmy(5,-6,16,5,0x2a4a8a,-1);
    const horses=[];for(let i=0;i<6;i++){const h=grp(k,0,0,2+(i%3)*1.4);const b=Bx(h);b(1.8,.8,.6,[0x6a4a2a,0x3a2a1a,0xf4f0e8][i%3],0,1.2,0);b(.5,.9,.4,[0x6a4a2a,0x3a2a1a,0xf4f0e8][i%3],.9,1.7,0);b(.6,.35,.36,[0x6a4a2a,0x3a2a1a,0xf4f0e8][i%3],1.15,2.1,0);const legs=[];for(const [dx,dz] of[[.65,.2],[.65,-.2],[-.65,.2],[-.65,-.2]])legs.push(b(.18,.9,.18,0x2a1a10,dx,.45,dz,{ns:true}));b(.4,.8,.36,i<3?0xa82a2a:0x2a4a8a,0,2,0,{ns:true});b(.3,.3,.3,0xf0c8a0,0,2.55,0,{ns:true});b(.36,.2,.36,0x8a8a94,0,2.78,0,{ns:true});horses.push([h,legs,i])}
    const fx=[];for(const [x,z] of[[-6,-3],[2,-4],[8,-2.5]]){const f=[];for(let i=0;i<6;i++)f.push(G(1,1,1,i%2?0xff7a1a:0xffd23f,x,0,z,k.root));const sm=[];for(let i=0;i<5;i++)sm.push(G(1.4,1.4,1.4,0x6a6a72,x,0,z,k.root));fx.push([f,sm,x,z])}
    const cr=grp(k,14,0,6);const cb=Bx(cr);cb(3,1.2,2,0x2a2a32,0,.6,0);cb(.6,3,.6,0x3a3a42,0,2.1,0);const arm=new THREE.Group();arm.position.y=3.6;cr.add(arm);Bx(arm)(9,.3,.3,0x3a3a42,-3.5,0,0,{ns:true});cam(arm,-8,-.4,0,-PI/2);
    const drone=grp(k,0,9,0);const dr=Bx(drone);dr(.6,.2,.6,0x14141a,0,0,0,{ns:true});const props=[];for(const [dx,dz] of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])props.push(dr(.6,.03,.08,0x8a8a94,dx,.15,dz,{ns:true}));
    const vv=grp(k,-12,0,9);Bx(vv)(4.4,.1,3,0xf4f4f4,0,3,0,{ns:true});for(const [dx,dz] of[[-2,-1.4],[2,-1.4],[-2,1.4],[2,1.4]])Bx(vv)(.08,3,.08,0x8a8a94,dx,1.5,dz,{ns:true});for(let i=0;i<3;i++)monitor(k,-13.2+i*1.2,8.2,0);
    chairD(k,-12,10.2,PI,'감독');k.npc(-12,10.2,PI,'sit',true,52,GKOUT(0x2a2a32,0x2a2a32,{jacket:0x6a4a2a,cap:0x14141a}));for(let i=0;i<5;i++)k.npc(-16+i*1.6,11.4,PI,'idle',i%2===0,26+i*3,CREW(PAL[i%8]));
    k.sign('대작 사극 ‹천년의 성› 전투씬 · 보조출연 600명',0,13,zb+2.4,18,1.2,'#ffe27a','#2a1a10',44);
    k.ticks.push((T)=>{horses.forEach(([h,legs,i])=>{h.position.x=((T*6+i*7)%46)-23;h.position.y=Math.abs(Math.sin(T*10+i))*.15;legs.forEach((l,j)=>l.rotation.z=Math.sin(T*12+j*PI/2)*.6)});
      fx.forEach(([f,sm,x,z],n)=>{const u=((T*.4+n*.33)%1);f.forEach((m,i)=>{const s=u<.3?u/.3*(1.5+i*.4):Math.max(0,(1-u)*2.2);m.scale.setScalar(s);m.position.set(x+(i%3-1)*.6,.6+i*.5*u*2,z+(i%2)*.4)});sm.forEach((m,i)=>{const s=u>.2?(u-.2)*3:0;m.scale.setScalar(s);m.position.set(x+(i%3-1)*.9,2+u*6+i*.4,z)})});
      cr.rotation.y=Math.sin(T*.25)*.6;arm.rotation.z=Math.sin(T*.4)*.25;drone.position.set(Math.cos(T*.3)*12,9+Math.sin(T)*.5,-4+Math.sin(T*.3)*6);props.forEach(p=>p.rotation.y=T*30)});
    GFIN(k);
  })();

  /* ===== 🚗 4~5단계: 블록버스터 카체이스 — 도심 도로 · 점프 · 폭발 · 헬기 촬영 ===== */
  (function(){
    const k=init(GK('film_epic_chase',46,28,16,0x3a3a42,0x9aa8b8,0x6a7a8a,'asphalt',{pos:[26,14,24],look:[0,2,-4]},{hemi:.95,sun:.7},0xf0b080));const{B,M,zb}=k;
    for(let i=0;i<9;i++){const h=8+((i*5)%7)*1.6,x=-20+i*5;B(4.6,h,3,[0x8a8a98,0x7a6a5a,0x9aa0b0,0x6a7a8a][i%4],x,h/2,zb+2);for(let r=0;r<Math.floor(h/1.6);r++)for(let c=0;c<3;c++)G(.8,.8,.04,(r+c+i)%4===0?0xffe8a0:0x3a4a6a,x-1.4+c*1.4,1.2+r*1.6,zb+3.52,k.root)}
    B(46,.04,8,0x2a2a30,0,.02,-3,{ns:true});for(let i=0;i<23;i++)B(1,.04,.18,0xf4f4f4,-22+i*2,.05,-3,{ns:true});B(46,.3,.4,0xcfcfd4,0,.15,1.2,{ns:true});
    const ramp=grp(k,2,0,-1.4);const rb=Bx(ramp);const rp=rb(3,.2,1.6,0x8a8a94,0,.6,0,{ns:true});rp.rotation.z=.35;
    const car=(c)=>{const g=new THREE.Group();k.root.add(g);const b=Bx(g);b(2.6,.6,1.3,c,0,.5,0,{ns:true});b(1.3,.5,1.2,c,-.2,1,0,{ns:true});b(1.1,.36,1.22,0x14141a,-.2,1,0,{ns:true});for(const dx of[-.85,.85])for(const dz of[-.6,.6])b(.5,.5,.2,0x14141a,dx,.25,dz,{ns:true});return g};
    const hero=car(0xe8231a),suv=car(0x14141a),pick=car(0xf4f4f6);const armG=new THREE.Group();pick.add(armG);armG.position.set(.6,1.3,0);Bx(armG)(.2,.2,2.4,0x3a3a42,0,0,-1.2,{ns:true});cam(armG,0,0,-2.4,PI/2);
    const debris=[];for(let i=0;i<12;i++)debris.push(G(.4,.4,.4,i%2?0x3a3a42:0xff8a1a,0,0,0,k.root));const fire=[];for(let i=0;i<6;i++)fire.push(G(1.2,1.2,1.2,i%2?0xff6a1a:0xffd23f,-9,0,-5.6,k.root));
    const wreck=grp(k,-9,0,-5.6);Bx(wreck)(2.6,1,1.3,0x3a5a8a,0,.5,0,{ns:true});
    const heli=grp(k,0,10,-2);const hb=Bx(heli);hb(3,1.2,1.4,0x2a2a32,0,0,0,{ns:true});hb(2.6,.3,.3,0x2a2a32,2.6,.2,0,{ns:true});const rot=hb(6,.06,.4,0x14141a,0,.8,0,{ns:true});cam(heli,-1.2,-.8,0,PI/2);
    for(let i=0;i<12;i++){B(1.6,.9,.3,0xe8a81a,-20+i*3.6,.45,3,{ns:true})}
    for(let i=0;i<4;i++)monitor(k,-8+i*1.3,5.2,PI);chairD(k,-6,6.4,PI,'감독');k.npc(-6,6.4,PI,'sit',true,50,GKOUT(0x2a2a32,0x2a2a32,{jacket:0x14141a,cap:0xc83a3a}));
    for(let i=0;i<10;i++)k.npc(-15+i*3,4.4+(i%2)*.8,PI,i%3===0?'cheers':'idle',i%2===0,24+i*3,CREW(PAL[i%8]));
    k.sign('블록버스터 ‹레드 라인› 카체이스 · 제작비 2,000억',0,13.6,zb+3.6,20,1.2,'#ffe27a','#8a1a1a',44);
    k.ticks.push((T)=>{const X=(o)=>((T*9+o)%46+46)%46-23;const hx=X(0);hero.position.set(hx,0,-1.6);suv.position.set(X(-4.5),0,-2.2);pick.position.set(X(-2.2),0,-4.6);
      const j=hx-.5;hero.position.y=(j>0&&j<7)?Math.sin(j/7*PI)*2.6:0;hero.rotation.z=(j>0&&j<7)?(.25-j/7*.5):0;armG.rotation.y=Math.sin(T*.7)*.3;
      const u=(T%6)/6;fire.forEach((f,i)=>{const s=u<.25?u/.25*(1.4+i*.3):Math.max(0,(1-u)*1.8);f.scale.setScalar(s);f.position.set(-9+(i%3-1)*.7,.8+i*.4,-5.6+(i%2)*.4)});debris.forEach((d,i)=>{const a=i*.52,t=u*2.2;d.position.set(-9+Math.cos(a)*t*3,Math.max(0,.6+t*5-t*t*4.5),-5.6+Math.sin(a)*t*2);d.rotation.set(t*6,t*4,i)});wreck.rotation.z=u<.15?u*6:.9;wreck.position.y=u<.15?u*8:.6;
      heli.position.set(Math.sin(T*.25)*14,10+Math.sin(T*.8)*.6,-2+Math.cos(T*.25)*3);heli.rotation.y=Math.cos(T*.25)>0?0:PI;rot.rotation.y=T*24});
    GFIN(k);
  })();
})();
