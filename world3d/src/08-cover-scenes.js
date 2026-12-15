/* ===== 🎬 표지 전용 장면 =====
 * 첫 화면 표지는 직업 장면을 쓰지 않고 여기 있는 복사본(cv_이름)을 쓴다. (이 파일은 build.py 가 미루지 않는 08 번이라야 한다.) 직업 장면을 고쳐도 표지는 그대로이고, 표지를 고쳐도 직업 장면은 그대로다.
 * 고를 때 뽑힌 표지의 장면 하나만 만든다(COVER_BUILD). */
const COVER_BUILD={};

/* ── orb_throne_hall (05-2360-organ-broker.js 에서 복사) ── */
COVER_BUILD.orb_throne_hall=function(){
  const PI=Math.PI, JOBN='장기매매 브로커';
  const {CAS,DARKC,SURG,RAG,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,beg,splat,cooler,bulb,cage,money,lam,put,wheel,lightbox,plate,van,reefer,moto,streetlamp,pole,vending,bins,acunit,pipe,cone,pallet,drum,clock,calendar,files,cooler2,rack,fan,exting,board,sofa,lowtable,exambed,medcab,xray,sink,scale,wheelchair,curtain}=window.VILKIT;
  /* 부하·동료: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('broker scene '+name,e)}};

  /* ============ 1: 심부름센터 사무실 (평범) ============ */

  /* ============ 1: 밤 배달 — 편의점 뒷골목에서 냉장 상자 ============ */

  /* ============ 2: 기차역 대합실 — 빚진 사람에게 내미는 명함 ============ */

  /* ============ 3: 사채 사무실 — 각서에 도장 (수상) ============ */

  /* ============ 3: 새벽 냉동창고 하역장 — 돈가방과 냉장 상자 (수상) ============ */

  /* ============ 1-2: 낡은 승합차 손보기 (평범) ============ */

  /* ============ 1-2: 국밥집에서 선배에게 일 배우기 (평범) ============ */

  /* ============ 2-3: 겉만 멀쩡한 검진센터 — 뒤쪽 계단문 (수상) ============ */

  /* ============ 3-4: 지하 감금실 — 살려 달라고 비는 사람들 ============ */

  /* ============ 4: 지하 불법 수술실 — 더럽고 피 튄 방 ============ */

  /* ============ 4-5: 심야 밀수항 — 화물선에 싣는 냉장 상자 (웅장) ============ */

  /* ============ 4-5: 지하 VIP 비밀 경매장 (웅장) ============ */

  /* ============ 5: 총책의 지하 본부 — 높은 자리와 겁에 질린 사람들 (웅장) ============ */
  W('cv_orb_throne_hall',()=>{
    const k=IN('cv_orb_throne_hall',36,28,15,0x1e1a1c,0x140e10,0x6a1a1a,'tile',{pos:[7,10,23],look:[-.5,4,-6]},{hemi:.62,sun:.16},0x030202,{x:0,y:2.76,z:-9.4,yaw:0});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x030202);
    /* 계단 단상과 높은 의자 */
    for(let i=0;i<6;i++)B(14-i*1.4,.55,8-i*1,i%2?0x2a2024:0x3a2a2c,0,.28+i*.55,zb+4.6-i*.4);B(2,.08,12,0x7a1010,0,.06,1,{ns:true});
    B(2.4,.5,1.4,0x8a6a2a,0,3.6,zb+2.2);B(2.4,3.4,.4,0x5a1010,0,5.3,zb+1.6);for(const x of[-1.4,1.4]){B(.4,4,.4,0xd8b84a,x,5.4,zb+1.6);B(.5,.9,1.4,0xd8b84a,x,3.9,zb+2.2)}
    BAN(k,'◆  총  책  ◆',0,11.6,zb+.4,10,1.8,'#14060a','#d8b84a','#8a1a1a');
    /* 타오르는 화로 */
    const fire=[];for(const x of[-8.6,8.6,-13,13]){const z=Math.abs(x)>10?3:zb+6;CYL(k,.8,.5,1.4,0x3a3a40,x,.7,z);for(let i=0;i<4;i++)fire.push([glow(.44,.7,.44,[0xff6a1a,0xffb02a,0xff3a0a][i%3],x+(i%2-.5)*.4,1.7,z+(Math.floor(i/2)-.5)*.4,k.root),i+x]);k.lamp(x,3,z,0xff6a2a,.85,14)}
    /* 늘어선 부하들 */
    for(const s of[-1,1])for(let i=0;i<7;i++)k.npc(s*4.6,-5.6+i*2,s<0?PI/2:-PI/2,'idle',i%5!==2,24+(i*7)%28,J(DARKC(i%2?0x22222a:0x3a1a1a)),i?0:.56);
    k.npc(-3,zb+4,0,'idle',true,35,J(),3.31);k.npc(3,zb+4,0,'idle',false,38,J(),3.31);
    /* 앞에서 무릎 꿇고 비는 사람들과 구석에서 떠는 사람들 */
    for(let i=0;i<5;i++)beg(k,-2.4+i*1.2,-1.4+(i%2)*.8,PI,i%2===0,26+i*7,[0x8a8478,0x9a8a8a,0x7a8a8a][i%3]);
    cry(k,'살려 주십시오!',-1.4,2.4,-.4);cry(k,'용서를…',2,3,-1.6);
    for(let i=0;i<6;i++){const x=(i<3?-10.5:9)+(i%3)*.8;k.npc(x,6+(i%3)*.5,i<3?.8:-.8,'kneel',i%2===0,30+i*5,RAG([0x8a8478,0x9a8a8a][i%2]))}
    splat(k,-2,.1,2.4,1.6);splat(k,8,4,zb+.2,2,true);splat(k,-9,5,zb+.2,1.6,true);
    for(const x of[-15,15]){B(1,12,1,0x2a2024,x,6,zb+1);B(3,5,.2,0x6a0e0e,x*.78,8,zb+.5,{ns:true})}
    k.lamp(0,9,zb+4,0xffe0b0,1.2,18);beam(k,0,12,zb+2.6,0xffd090,.11,3);
    k.ticks.push(T=>fire.forEach(([f,i])=>{f.scale.y=.8+Math.abs(Math.sin(T*7+i*2))*.8;f.position.y=1.5+Math.sin(T*9+i)*.12}));GFIN(k);
  });

  /* ============ 5: 저절로 돌아가는 조직 — 부하들의 끝없는 작업, 유리 전망대의 총책 (웅장) ============ */

};

/* ── jet_escape (05-1510-military-escape.js 에서 복사) ── */
COVER_BUILD.jet_escape=function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op});
  const {root,cx}=newRoot(),ticks=[];
  const env=grp(root,0,3,0);
  const sky=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#12082e'],[.35,'#5a1e6a'],[.62,'#d8483a'],[.82,'#ff9a50'],[1,'#ffe0a0']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);const sg=c.createRadialGradient(w*.5,h*.86,4,w*.5,h*.86,190);sg.addColorStop(0,'rgba(255,240,190,1)');sg.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)},env,0,56,-112);sky.material.fog=false;
  const zp=(z0,T,sp,len)=>((z0-T*sp)%len+len)%len-(len-14);
  /* 협곡 바위 기둥 + 속도감 구름 줄무늬 */
  const spires=[];for(let i=0;i<20;i++){const h=12+(i*7)%16,x=(i%2?1:-1)*(11+((i*13)%11));const m=G(3+(i%3)*1.4,h,3+(i%4),i%3?0x2a1a2e:0x3a2236,x,-16+h/2-6,0,env);spires.push([m,i*11.3])}
  const streak=[];for(let i=0;i<46;i++)streak.push([G(.35,.25,6+(i%4)*3,0xffd8b0,((i*37)%44)-22,((i*17)%20)-9,0,env),i*7.7,((i*37)%44)-22]);
  /* 내 전투기: 기수가 카메라(+z)를 향한다 */
  const lead=grp(root,0,3,0);const L=sharpJet(lead,0x7c848e);L.g.rotation.y=-PI/2;L.eng.visible=false;
  /* 적기 11대 — 내 뒤(-z)에서 추격 */
  const EN=[];const eg=[[-3,1,-20],[4,-1,-24],[-9,3,-27],[9,2,-30],[-15,0,-34],[15,-1,-36],[0,5,-38],[-6,-3,-42],[7,4,-46],[-12,5,-52],[13,3,-58]];
  eg.forEach(([x,y,z],i)=>{const g=grp(env,x,y,z);const j=sharpJet(g,[0x4a1a22,0x2a2a32,0x5a2a1a][i%3]);j.g.rotation.y=-PI/2;j.g.scale.setScalar(.95);EN.push({g,x,y,z,i,j})});
  /* 미사일 8발(적기에서 발사) · 연기 꼬리 · 폭발 */
  const missile=()=>{const m=grp(env,0,0,0);m.rotation.order='YXZ';const c1=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,2,6),new THREE.MeshLambertMaterial({color:0xf0f2f6}));c1.rotation.x=PI/2;m.add(c1);const c2=new THREE.Mesh(new THREE.ConeGeometry(.14,.6,6),new THREE.MeshLambertMaterial({color:0xd8283a}));c2.rotation.x=PI/2;c2.position.z=1.3;m.add(c2);const fl=new THREE.Mesh(new THREE.ConeGeometry(.2,1.8,6),MB(0xffa83a,.9));fl.rotation.x=-PI/2;fl.position.z=-1.8;m.add(fl);return m};
  const MS=[];for(let i=0;i<8;i++){const m=missile();const tr=[];for(let j=0;j<12;j++)tr.push(G(.4,.4,.4,0xf4f0ea,0,0,0,env));const fx=grp(env,0,0,0);const fire=[];for(let j=0;j<4;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),MB([0xfff0b0,0xffa83a,0xff5a1a,0x8a2a0a][j],.95));s.visible=false;fx.add(s);fire.push(s)}MS.push({m,tr,fx,fire,i,kill:i%2===0,en:i%EN.length*1+i%3})}
  /* 기관포 예광탄 */
  const TR=[];for(let i=0;i<26;i++)TR.push([G(.12,.12,2.4,0xffe27a,0,0,0,env),i]);
  /* 플레어 */
  const FL=[];for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),MB(0xfff4c0));s.visible=false;env.add(s);const tr=[];for(let j=0;j<4;j++)tr.push(G(.3,.3,.3,0xffc86a,0,0,0,env));FL.push({s,tr,i})}
  /* HUD */
  const warn=canvasPlane(7.6,.9,760,90,(c,w,h)=>{c.fillStyle='rgba(150,10,10,.88)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('경고! 미사일 다수 접근 · MISSILE',w/2,h/2+2)},root,-4.6,8.6,-4);
  const info=canvasPlane(7.2,.8,720,80,(c,w,h)=>{c.fillStyle='rgba(10,20,50,.8)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('적기 11대 추격 · 플레어 투하 · 이탈 기동',w/2,h/2+2)},root,4.8,8.4,-4);
  const o=regScene('cv_jet_escape',{root,cx,spots:{stand:{x:0,y:3,z:1.2,yaw:0},sit:{x:0,y:0,h:3.2,z:1.2,yaw:0}},cam:{pos:[4.2,5.2,17],look:[0,3.4,-13]},env:{hemi:1.05,sun:1.15},bg:0xd8483a});
  const lerp=(a,b,k)=>a+(b-a)*k,ease=(k)=>k*k*(3-2*k);
  ticks.push((T)=>{
    /* 배럴롤: 9초마다 1.5초 동안 월드가 한 바퀴 돈다 */
    const rp=T%9,rolling=rp<1.5;env.rotation.z=(rolling?ease(rp/1.5)*PI*2:0)+Math.sin(T*.8)*.12;
    spires.forEach(([m,z0])=>{m.position.z=zp(z0,T,38,110)});
    streak.forEach(([m,z0,x0])=>{m.position.z=zp(z0,T,70,100)});
    EN.forEach(e=>{e.g.position.set(e.x+Math.sin(T*.9+e.i)*3,e.y+Math.cos(T*.7+e.i*2)*1.8,e.z+Math.sin(T*.4+e.i)*3);e.g.rotation.z=Math.sin(T*.9+e.i)*.45;e.j.eng.scale.setScalar(.8+Math.abs(Math.sin(T*20+e.i))*.5)});
    /* 미사일 */
    MS.forEach(s=>{const per=6.5,t=((T+s.i*.81)%per)/per,en=EN[s.en%EN.length];const S0={x:en.x+Math.sin(T*.9+en.i)*3,y:en.y+Math.cos(T*.7+en.i*2)*1.8,z:en.z+3};
      const END=s.kill?{x:Math.sin(s.i*2.1)*3.5,y:-1.4,z:-7}:{x:(s.i%4<2?1:-1)*5.2,y:1.4,z:6};
      const k=Math.min(1,t/.82),e2=ease(k);let px=lerp(S0.x,END.x,e2)+Math.sin(t*22+s.i)*.7*(1-k),py=lerp(S0.y,END.y,e2)+Math.cos(t*18+s.i)*.5*(1-k),pz=lerp(S0.z,END.z,e2);
      const live=s.kill?t<.82:t<1;let post=0;if(!s.kill&&t>.82){const u=(t-.82)/.18;px=END.x+(END.x>0?1:-1)*u*4;py=END.y+u*1.5;pz=END.z+u*16;post=1}
      s.m.visible=live;if(live){s.m.position.set(px,py,pz);const dx=px-S0.x,dy=py-S0.y,dz=pz-S0.z;s.m.rotation.y=Math.atan2(post?(END.x>0?1:-1)*4:dx,post?16:dz);s.m.rotation.x=-Math.atan2(post?1.5:dy,Math.hypot(post?4:dx,post?16:dz))}
      s.tr.forEach((b,j)=>{const kk=Math.max(0,k-j*.045);const on=t<.95&&k>0&&(live||!s.kill);b.visible=on&&(s.kill?t<.9:true);if(b.visible){const e3=ease(kk);b.position.set(lerp(S0.x,END.x,e3),lerp(S0.y,END.y,e3),lerp(S0.z,END.z,e3));b.scale.setScalar(.5+j*.07)}});
      const bt=t-.82;s.fx.position.set(END.x,END.y,END.z);s.fire.forEach((f,j)=>{const on=s.kill&&bt>0&&bt<.16;f.visible=on;if(on){const sz=Math.sin(Math.min(bt/.1,1)*PI/2)*(2.8-j*.45)*(1-Math.max(0,bt-.08)/.1);f.scale.setScalar(Math.max(.01,sz));f.position.set(Math.sin(j*2)*.4,Math.cos(j*3)*.3,0)}})});
    /* 기관포 예광탄 */
    TR.forEach(([m,i])=>{const en=EN[i%EN.length],u=((T*1.4+i*.19)%1);m.position.set(en.x*.7*(1-u)+Math.sin(i)*.8,en.y*(1-u)+.2,lerp(en.z+4,8,u));m.visible=u<.97});
    /* 플레어: 3.2초마다 6발 */
    const fp=T%3.2;FL.forEach(f=>{const u=fp/1.9,on=fp<1.9&&f.i<6;f.s.visible=on;f.tr.forEach(b=>b.visible=on);if(on){const sx=((f.i%2)?1:-1)*(.4+(f.i>>1)*.5),x=sx*(1+u*5),y=-.4-u*u*3.5,z=-3-u*7;f.s.position.set(x,y,z);f.s.scale.setScalar(1.2-u*.5+Math.abs(Math.sin(T*30+f.i))*.3);f.tr.forEach((b,j)=>{b.position.set(sx*(1+(u-j*.07)*5),-.4-Math.pow(Math.max(0,u-j*.07),2)*3.5,-3-Math.max(0,u-j*.07)*7);b.scale.setScalar(.45-j*.08)})}});
    warn.visible=Math.sin(T*7)>-.2;
  });
  o.tick=(T)=>ticks.forEach(f=>f(T));
};

/* ── ocean_squid (05-1600-polar-ocean3.js 에서 복사) ── */
COVER_BUILD.ocean_squid=function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:false});
  const SD=(root,c,r)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(r||130,24,16),new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,fog:false}));root.add(d);return d};
  const PARKA=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:true});
  const DIVE=(c)=>({top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:c||0xf4c02a});

  /* ================= 🌌 극지 4~5: 오로라 관측 ================= */

  /* ================= 🧊 극지 5: 빙저호 시추 성공 ================= */

  /* ================= 🌋 해양 4~5: 열수분출공 탐사 ================= */

  /* ================= 🦑 해양 5: 대왕오징어 조우 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];SD(root,0x01050e);
    const sq=grp(root,0,8,-12),mant=new THREE.Mesh(new THREE.CylinderGeometry(1.5,.5,11,16),Lm(0xc8403a,0x240808));mant.rotation.z=PI/2;mant.position.x=6.4;sq.add(mant);
    const hd=new THREE.Mesh(new THREE.SphereGeometry(1.7,16,12),Lm(0xd8503a,0x2a0a0a));hd.scale.set(1,.9,1);sq.add(hd);
    const fin1=G(5,.2,2.8,0xb0302a,9,.2,1.8,sq),fin2=G(5,.2,2.8,0xb0302a,9,.2,-1.8,sq);
    for(const z of[-1.1,1.1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),Lm(0xfff4e0));e.position.set(-.8,.5,z*1.3);sq.add(e);G(.5,.5,.12,0x14141a,-1.4,.5,z*1.55,sq)}
    const arms=[];for(let a=0;a<10;a++){const long=a>=8,n=long?9:6,ang=a*PI*2/8,seg=[];let par=sq;for(let j=0;j<n;j++){const g=grp(par,j===0?-1.6:-(long?1.3:.95),j===0?Math.sin(ang)*.7:0,j===0?Math.cos(ang)*.9:0),r=Math.max(.1,(long?.2:.34)*(1-j/n*.7));const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,long?1.3:.95,8),Lm(0xd8603a,0x200808));m.rotation.z=PI/2;m.position.x=-(long?.65:.48);g.add(m);if(long&&j>n-3)G(.4,.5,.3,0xf4a08a,-1,0,0,g);seg.push(g);par=g}arms.push({seg,ang,long})}
    const sub=grp(root,6,6.4,4),sbb=Bx(sub);const sph=new THREE.Mesh(new THREE.SphereGeometry(1.6,20,14),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.28,depthWrite:false}));sub.add(sph);sbb(2.6,.8,1.6,0xe8ecf2,2,-.2,0);sbb(.3,.5,.3,0x8a92a2,3.4,-.2,0);G(.8,.8,.8,0x4aaaff,3.6,-.2,0,sub);
    for(const z of[-.7,.7]){G(.4,.4,.4,0xffffff,-1.3,-.5,z,sub);const c=new THREE.Mesh(new THREE.ConeGeometry(2.4,11,18,1,true),MB(0xe8f4ff,.17));c.material.side=THREE.DoubleSide;c.rotation.z=PI/2;c.position.set(-6.8,-.4,z);sub.add(c)}
    const slt=new THREE.PointLight(0xe8f4ff,1.6,28);slt.position.set(-2,6.4,2);root.add(slt);const slt2=new THREE.PointLight(0xff5a4a,.9,20);slt2.position.set(-4,8,-10);root.add(slt2);
    const o=regScene('cv_ocean_squid',{root,cx,spots:{stand:{x:6,y:6.4,z:4,yaw:-PI*.5}},cam:{pos:[17,9.5,25],look:[-3,7.6,-8]},env:{hemi:.45,sun:.08},bg:0x01050e});
    [[10,8.4,.4,-PI*.55,'film',0xf4c02a],[-6,10,6,-PI*.4,'idle',0xe8403a],[2,4.6,8,-PI*.5,'wave',0x3a8ae8]].forEach(([x,y,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:po,y:y,age:32+i*5,male:i%2===0,outfit:DIVE(c)}));
    const dvp=o.npcs.slice(-3).map((n,i)=>[n.p,[8.4,10,4.6][i],i]);
    canvasPlane(8,.9,800,90,(c,w,h)=>{c.fillStyle='rgba(8,20,40,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#ff6a5a';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#ffeeee';c.font="bold 32px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수심 980 m · 대왕오징어 촬영 성공',w/2,h/2+2)},root,-3,15,-8);
    const flash=new THREE.PointLight(0xffffff,0,34);flash.position.set(8,8,2);root.add(flash);
    const plk=[];for(let i=0;i<150;i++)plk.push(G(.07,.07,.07,[0x6affd8,0x6ab0ff,0xffffff][i%3],-16+(i*37)%32,(i*13)%18,-20+(i*7)%30,root));
    const bub=[];for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),MB(0xcfeaff,.5));m.position.set(5+(i%6)*.3,6+i*.4,4+(i%3)*.4);root.add(m);bub.push(m)}
    ticks.push((T,pose,me)=>{sq.position.set(Math.sin(T*.18)*3,8+Math.sin(T*.5)*.6,-12+Math.cos(T*.18)*1.5);sq.rotation.y=Math.sin(T*.18)*.15;sq.rotation.z=Math.sin(T*.4)*.04;
      fin1.rotation.x=Math.sin(T*2)*.35;fin2.rotation.x=-Math.sin(T*2)*.35;
      arms.forEach(({seg,ang,long},a)=>seg.forEach((g,j)=>{g.rotation.y=Math.sin(T*.9-j*.5+a)*(.22+j*.04)*(long?1.4:1);g.rotation.z=Math.cos(T*.7-j*.45+a*1.3)*(.18+j*.03)}));
      sub.position.y=6.4+Math.sin(T*.7)*.25;sub.rotation.z=Math.sin(T*.5)*.04;
      dvp.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=Math.sin(T*.5+i)*.15;p.g.rotation.x=.25+Math.cos(T*.4+i)*.08});
      const fp=T%4.5;flash.intensity=fp>4.2?5*(1-(fp-4.2)/.3):0;slt2.intensity=.7+Math.sin(T*1.2)*.3;
      plk.forEach((m,i)=>{m.position.y+=.006+(i%4)*.002;if(m.position.y>18)m.position.y=0});bub.forEach((m,i)=>{m.position.y+=.03+(i%3)*.01;if(m.position.y>16)m.position.y=6});
      if(me){placePerson(me,cx+6,sub.position.y+.1,4,-PI*.5);me.g.rotation.z=0}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
};

/* ── moon_explore (05-1520-moon-more.js 에서 복사) ── */
COVER_BUILD.moon_explore=function(){
  const PI=Math.PI;
  const SU=(c)=>({top:c||0xf4f4f6,bottom:c||0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const L=(c)=>new THREE.MeshLambertMaterial({color:c});
  function lunarSky(root,ex,ey,ez){
    const dome=new THREE.Mesh(new THREE.SphereGeometry(170,24,16),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.BackSide,fog:false}));root.add(dome);
    for(let i=0;i<420;i++){const th=Math.random()*PI*2,ph=Math.acos(Math.random()*.92+.04),R=150;const st=glow(.9+Math.random()*.9,.9+Math.random()*.9,.5,[0xffffff,0xfff4d8,0xcfe0ff][i%3],Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R,root);st.lookAt(0,0,0)}
    const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d');c.fillStyle='#1f64c8';c.fillRect(0,0,512,256);c.fillStyle='#3a9a52';for(const [x,y,w,h] of[[60,70,110,70],[190,120,70,90],[320,60,130,60],[400,150,80,60],[250,40,50,30]]){c.beginPath();c.ellipse(x,y,w/2,h/2,.3,0,PI*2);c.fill()}c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<22;i++){c.beginPath();c.ellipse((i*97)%512,(i*53)%256,40,9,0,0,PI*2);c.fill()}c.fillStyle='#f4f8ff';c.fillRect(0,0,512,16);c.fillRect(0,240,512,16);
    const tex=new THREE.CanvasTexture(cv);const earth=new THREE.Mesh(new THREE.SphereGeometry(7,28,18),new THREE.MeshBasicMaterial({map:tex,fog:false}));earth.position.set(ex,ey,ez);root.add(earth);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(7.5,24,14),new THREE.MeshBasicMaterial({color:0x6ab0ff,transparent:true,opacity:.18,side:THREE.BackSide,fog:false}));halo.position.copy(earth.position);root.add(halo);
    return earth}
  const moonGround=(root,B)=>{ground(root,340,340,0x8a8a90,0,'asphalt');for(let i=0;i<22;i++){const x=-30+(i*7)%60+((i*13)%5),z=-26+((i*11)%34),r=1.2+(i%4)*1.1;const cr=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.04,22),L(0x6a6a70));cr.position.set(x,.03,z);root.add(cr);const rim=new THREE.Mesh(new THREE.TorusGeometry(r,.16,6,22),L(0xa0a0a6));rim.rotation.x=PI/2;rim.position.set(x,.09,z);root.add(rim)}for(let i=0;i<28;i++)B(.4+(i%3)*.3,.3+(i%2)*.3,.4+(i%4)*.2,0x6a6a70,-22+((i*9)%46),.2,-14+((i*5)%26),{ns:true})};

  /* ================= ① 월면 탐사 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    moonGround(root,B);const earth=lunarSky(root,-20,17,-44);
    const ld=grp(root,-9,0,-9);const lb=Bx(ld);lb(3,1.4,3,0xc8a850,0,2.5,0);lb(2.2,1.2,2.2,0xd8d8dc,0,3.9,0);lb(1.2,1,1.2,0xc8a850,0,5,0);for(const [x,z] of[[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]]){const leg=lb(.2,2.6,.2,0x9a9a9e,x,1.3,z);leg.rotation.z=x>0?-.35:.35;leg.rotation.x=z>0?.35:-.35;lb(.9,.12,.9,0xc8c8cc,x*1.25,.06,z*1.25,{ns:true})}
    B(.08,3.8,.08,0xcfcfcf,4,1.9,-4,{ns:true});B(2,1.2,.04,0x2a5ac8,5,3.2,-4,{ns:true});B(2,.14,.05,0xffffff,5,2.9,-4,{ns:true});
    /* 지진계 · 태양광 장비 · 샘플 상자 */
    const t=grp(root,-3.4,0,-1.4),tb=Bx(t);for(const a of[0,2.1,4.2])tb(.06,1.3,.06,0x8a8a92,Math.cos(a)*.4,.6,Math.sin(a)*.4,{ns:true});tb(.7,.35,.7,0xe8c82a,0,1.4,0);tb(.5,.1,.5,0x2a4a9a,0,1.65,0,{ns:true});
    for(let i=0;i<3;i++){B(.9,.5,.7,0xcfd4dc,2.4+i*.4,.25+i*.5,-2,{ns:true})}
    /* 월면차 */
    const rv=grp(root,0,0,0),rb=Bx(rv);rb(2.8,.5,1.7,0x9a9aa0,0,.9,0);rb(.1,1.5,.1,0xcccccc,.9,1.7,-.4,{ns:true});const dish=new THREE.Mesh(new THREE.ConeGeometry(.55,.3,14),L(0xe8e8ec));dish.position.set(.9,2.5,-.4);dish.rotation.x=PI;rv.add(dish);rb(.5,.5,1.2,0xe8c82a,-.9,1.35,0);
    const wh=[];for(const x of[-1,1])for(const z of[-.95,.95]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,.3,14),L(0x4a4a52));w.rotation.x=PI/2;w.position.set(x,.46,z);rv.add(w);wh.push(w)}
    const o=regScene('cv_moon_explore',{root,cx,spots:{stand:{x:2.4,y:0,z:3.6,yaw:PI*.85},sit:{x:2.4,y:0,z:3.6,yaw:PI*.85}},cam:{pos:[8,3.2,10.5],look:[-1,2.2,-3]},env:{hemi:.6,sun:1},bg:0x02030a});
    const lt=new THREE.PointLight(0xfff4e0,1,60);lt.position.set(10,14,6);root.add(lt);
    const riders=[0,1].map(i=>{addNpc(o,0,0,0,{pose:'idle',age:34+i*4,male:i===0,outfit:SU(i?0xffb870:0xf4f4f6)});return o.npcs[o.npcs.length-1].p});
    const col=addNpc(o,-1.6,1.4,.6,{pose:'carry',age:40,male:true,outfit:SU()});const kn=o.npcs[o.npcs.length-1].p;
    addNpc(o,4.4,-2,-.9,{pose:'wave',age:36,male:false,outfit:SU(0xffb870)});const wv=o.npcs[o.npcs.length-1].p;
    const dust=[];for(let i=0;i<14;i++)dust.push(G(.4,.3,.4,0x9a9aa0,0,0,0,root));
    ticks.push((T,pose,me)=>{earth.rotation.y=T*.06;
      const a=T*.35,rx=9,rz=5,x=Math.cos(a)*rx,z=-5+Math.sin(a)*rz,dx=-Math.sin(a)*rx,dz=Math.cos(a)*rz,yaw=Math.atan2(-dz,dx);rv.position.set(x,Math.abs(Math.sin(T*4))*.05,z);rv.rotation.y=yaw;wh.forEach(w=>w.rotation.y=T*6);
      riders.forEach((p,i)=>placePerson(p,cx+x+Math.cos(yaw)*(-.5)*(i?-1:1)*-1,1.05,z+Math.sin(yaw)*.5*(i?-1:1),yaw+PI/2));
      dust.forEach((d,i)=>{const u=(T*.9+i/14)%1,back=1+u*5,px=x-Math.cos(yaw)*back,pz=z+Math.sin(yaw)*back;d.position.set(px,.2+Math.sin(u*PI)*1.2,pz);d.scale.setScalar(.25+u*.5);d.visible=true});
      kn.g.position.y=Math.abs(Math.sin(T*1.2))*.12;wv.g.position.y=Math.abs(Math.sin(T*.9+1))*.5;
      if(me)placePerson(me,cx+2.4+Math.sin(T*.4)*.4,Math.abs(Math.sin(T*1.1))*.7,3.6,PI*.85)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= ② 달 기지 건설 ================= */
};

/* ── pol_inauguration (05-1300-politics-more.js 에서 복사) ── */
COVER_BUILD.pol_inauguration=function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x2a2a3a];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0xc83a3a});
  const DRESS=(c)=>GKOUT(c||0xe8608a,c||0xe8608a,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,18),c,x,y,z,em,op);
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  function tgkDraw(c,w,h){c.fillStyle='#fff';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,r=h*.25;c.save();c.translate(cx,cy);c.rotate(-.55);c.fillStyle='#cd2e3a';c.beginPath();c.arc(0,0,r,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(0,0,r,0,PI);c.fill();c.fillStyle='#cd2e3a';c.beginPath();c.arc(-r/2,0,r/2,0,PI);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(r/2,0,r/2,PI,0);c.fill();c.restore();
    const dx=w*.36,dy=h*.34,L=h*.2,t=h*.034,gap=h*.062;const tri=(pat,x,y,sx,sy)=>{const th=Math.atan2(sy*dy,sx*dx);c.save();c.translate(x,y);c.rotate(th+PI/2);c.fillStyle='#111';for(let i=0;i<3;i++){const yy=(i-1)*gap;if(pat[i])c.fillRect(-L/2,yy-t/2,L,t);else{c.fillRect(-L/2,yy-t/2,L*.45,t);c.fillRect(L*.05,yy-t/2,L*.45,t)}}c.restore()};
    tri([1,1,1],cx-dx,cy-dy,1,1);tri([0,1,0],cx+dx,cy-dy,-1,1);tri([1,0,1],cx-dx,cy+dy,1,-1);tri([0,0,0],cx+dx,cy+dy,-1,-1)}
  const tgk=(k,x,y,z,w,h,amp)=>{const m=canvasPlane(w,h,Math.round(w*100),Math.round(h*100),tgkDraw,k.root,x,y,z);m.geometry.dispose();m.geometry=new THREE.PlaneGeometry(w,h,14,3);m.material.side=THREE.DoubleSide;const pos=m.geometry.attributes.position,n=pos.count,x0=[];for(let i=0;i<n;i++)x0.push(pos.getX(i));k.ticks.push(T=>{for(let i=0;i<n;i++){const u=(x0[i]+w/2)/w;pos.setZ(i,Math.sin(T*3.4+x0[i]*2.2)*(amp||.14)*u)}pos.needsUpdate=true});return m};

  /* ================= 🚇 1단계: 출근길 인사 ================= */

  /* ================= 🏛️ 4단계: 국회 본회의장 표결 ================= */

  /* ================= 🎖️ 5단계: 대통령 취임식 (광장 선서) ================= */
  (function(){
    const k=init(GK('cv_pol_inauguration',46,28,18,0x9a968a,0xa8d0f0,0x6a7a8a,'concrete',{pos:[19,9.5,21],look:[0,3.6,-5]},{hemi:.8,sun:.7},0xa8d0f0,{x:5,y:.8,z:-3,yaw:0}));const{B,M,zb}=k;
    B(32,6,6,0xb8a888,0,3,-12);for(let i=0;i<11;i++)cyl(k,.55,.55,6,0xe8dcc4,-13.5+i*2.7,3,-8.8);B(32,1.6,6.6,0x9a8a6a,0,6.8,-12);B(20,1.4,6,0xa8987a,0,8.3,-12);
    const dome=k.M(new THREE.SphereGeometry(5,28,14,0,PI*2,0,PI/2),0x5a8aa8,0,9,-12);const dm=dome;B(.3,3,.3,0xcfcfd8,0,15.8,-12,{ns:true});
    for(let i=0;i<9;i++)B(30-i*.4,.24,2.2,0xd8d0c4,0,.12+i*.0,-6.4+i*.15-.0,{ns:true});
    k.sign('국 회 의 사 당',0,7,-8.6,10,.9,'#fff','#2a2a3a',34);
    B(18,.9,7,0x6a1a2a,0,.45,-2);B(18.2,.14,7.2,0xd8b84a,0,.95,-2,{ns:true});B(1.7,1,1,0x5a3a22,0,1.45,-3.4);k.sign('宣誓',0,1.45,-2.88,1.2,.6,'#ffe27a','#5a3a22',24);
    k.npc(0,-4.2,0,'wave',true,58,GKOUT(0xf4f4f6,0x14142a,{jacket:0x14142a,tie:0x2a4a9a}),.97);addNpc(k.o,-2.6,-3.6,.4,{job:'정치인',pose:'idle',age:64,male:true,outfit:GKOUT(0x14141a,0x14141a,{jacket:0x14141a}),y:.9});addNpc(k.o,2.8,-3.6,-.3,{pose:'clap',age:56,male:false,outfit:DRESS(0xe8608a),y:.9});
    tgk(k,-6,5.6,-6.6,3.6,2.4);tgk(k,6,5.6,-6.6,3.6,2.4);B(.14,6,.14,0xd8d8e0,-7.9,3.3,-6.6,{ns:true});B(.14,6,.14,0xd8d8e0,4.1,3.3,-6.6,{ns:true});
    B(.14,6,.14,0xd8d8e0,-7.9,3.3,-6.6,{ns:true});
    B(4,.06,24,0x8a1a2a,0,.04,10,{ns:true});
    const G0=(x,z,rot)=>{const b=Bx(k.root);};
    const FM=(x0,z0,cols,rows,gx,gz)=>PFORM(k,x0,z0,cols,rows,gx,gz,0xf4f4f6,0xf4f4f6,0xd8b84a);
    FM(-5.4,3,2,9,1.2,1.5);FM(4.2,3,2,9,1.2,1.5);
    for(let i=0;i<4;i++){k.npc(-3,4+i*1.6,PI,'idle',true,28,GKOUT(0xe8e8ee,0xd8b84a,{jacket:0xd8b84a,cap:0xd8b84a}))}
    GCROWD(k,{x0:-20,x1:20,z0:16,rows:3,gx:1,gz:1.5,y:0,rise:0,pal:[0x2a4a9a,0xf4f4f6,0xe8403a,0x3a6ae8,0xf4d83a,0x2a2a3a,0xe8608a]});
    for(const s of[-1,1]){B(.14,7,.14,0x4a4a52,s*19,3.5,2,{ns:true});B(6,3.4,.3,0x0a0a14,s*19,6.4,2.15,{ns:true});canvasPlane(5.7,3.1,570,310,(c,w,h)=>{c.fillStyle='#14335a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('제 ○○대',w/2,90);c.fillText('대통령 취임식',w/2,170);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText('LIVE',w/2,250)},k.root,s*19,6.4,2.34)}
    const cn=[];for(let i=0;i<3;i++){const x=15+i*1.6;B(1.8,.5,.6,0x3a3a42,x,.7,8-i*.2,{ns:true});B(.5,.5,.5,0x2a2a32,x-.5,.5,8-i*.2,{ns:true});B(.4,.4,.4,0x2a2a32,x+.6,.5,8-i*.2,{ns:true})}
    const puffs=[];for(let i=0;i<3;i++)for(let j=0;j<6;j++){const g=G(.9,.9,.9,0xf0f0f4,13+i*1.6,1,8-i*.2,k.root);g.visible=false;puffs.push([g,i,j])}
    const fl=[0,1,2].map(i=>G(.5,.5,.5,0xffe27a,13+i*1.6,1,8-i*.2,k.root));
    const doves=[];for(let i=0;i<12;i++){const g=grp(k,0,8,0);const b=Bx(g);b(.36,.1,.2,0xffffff,0,0,0,{ns:true});const w1=b(.5,.04,.2,0xf8f8fc,0,.03,.15,{ns:true}),w2=b(.5,.04,.2,0xf8f8fc,0,.03,-.15,{ns:true});doves.push([g,w1,w2,i])}
    for(let i=0;i<5;i++)k.flag(-16+i*8,6,['#fff','#2a4a9a','#c83a3a','#1a3a8a','#fff'][i],['#c83a3a','#f4e8a8','#fff','#d8b84a','#2a4a9a'][i],6);
    GCONF(k,{x:0,z:6,w:26,d:20,h:15,n:200,pal:[0x2a4a9a,0xffd23f,0xffffff,0xe8403a]});k.lamp(0,12,0,0xfff8e8,.9,50);
    k.ticks.push((T)=>{const ph=(T%6);fl.forEach((f,i)=>f.visible=ph>i*.45&&ph<i*.45+.12);puffs.forEach(([g,i,j])=>{const u=(ph-i*.45)/2.4;if(u<0||u>1){g.visible=false;return}g.visible=true;g.position.set(13+i*1.6-u*3,1+u*2.4+j*.12,8-i*.2+Math.sin(j+i)*.5);g.scale.setScalar(.6+u*2.2);});doves.forEach(([g,w1,w2,i])=>{const u=((T*.07+i/12)%1);g.position.set(-22+u*44,7+Math.sin(u*PI*3+i)*1.6+Math.sin(i)*1.5,-4+Math.cos(i*2)*8);g.rotation.y=PI/2;w1.rotation.x=Math.sin(T*14+i)*.7;w2.rotation.x=-Math.sin(T*14+i)*.7})});
    GFIN(k);
  })();

  /* ================= 🖋️ 5단계: 대통령 집무실 첫 결재 ================= */
};

/* ── arch_colossus (05-1320-archaeo-finds.js 에서 복사) ── */
COVER_BUILD.arch_colossus=function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const ARCH=(c)=>GKOUT(0xe8d8b0,0x8a7a5a,{jacket:c||0xb8a070,cap:0xc8b080});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const beam=(k,x,y,z,len,r,c,op)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,len,16,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op||.12,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,y,z);k.root.add(m);return m};

  /* ===== 👑 4~5단계: 황금 왕릉 개봉 — 천장 구멍으로 빛이 쏟아지고 황금관이 드러난다 ===== */

  /* ===== 🌿 4~5단계: 정글 속 잃어버린 도시 — 라이다 레이저가 숲을 훑자 거대 피라미드가 드러난다 ===== */

  /* 둥근 조각: 부모에 붙이는 램버트 물체 (s 는 [x,y,z] 늘이기) */
  const O=(p,g,c,x,y,z,s,cast)=>{const m=new THREE.Mesh(g,c.isMaterial?c:new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(s)m.scale.set(s[0],s[1],s[2]);m.castShadow=cast!==false;m.receiveShadow=true;p.add(m);return m};
  const BALL=new THREE.SphereGeometry(1,28,20),CYL=(a,b,h,n,open)=>new THREE.CylinderGeometry(a,b,h,n||20,1,!!open);
  /* 금색·청금석 가로줄 (파라오 두건) */
  const stripes=(repeat)=>{const cv=document.createElement('canvas');cv.width=8;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#e0ac3c';g.fillRect(0,0,8,64);g.fillStyle='#1f3f86';g.fillRect(0,34,8,26);g.fillStyle='#8a6420';g.fillRect(0,31,8,3);g.fillRect(0,60,8,4);
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,repeat);return new THREE.MeshLambertMaterial({map:t})};
  function pharaoh(P){
    const STONE=0xcf9e66,SHADE=0xb0824e,GOLD=0xe0ac3c,BLUE=0x1f3f86,TURQ=0x2a9a98,RED=0xa83a26,INK=0x1c1410,LIP=0xa8603c;
    /* 어깨와 가슴, 넓은 목걸이 */
    O(P,new THREE.BoxGeometry(13.4,2.6,6),SHADE,0,.6,-.4);for(const d of[-1,1])O(P,BALL,SHADE,d*6,1.6,-.4,[1.9,1.5,2.9]);
    O(P,CYL(2.5,2.9,3),STONE,0,3.2,-.3);
    [[5.2,GOLD],[4.7,TURQ],[4.2,GOLD],[3.7,RED],[3.2,GOLD],[2.75,BLUE]].forEach(([r,col],i)=>{const m=O(P,new THREE.TorusGeometry(r,.27,8,40,Math.PI),col,0,4.1,2.7+i*.05,null,false);m.rotation.z=Math.PI;m.scale.y=.62});
    /* 얼굴 */
    O(P,BALL,STONE,0,8,.2,[3.8,4.6,3.4]);
    for(const d of[-1,1]){
      O(P,BALL,STONE,d*2,7.3,1.9,[1.25,1.1,1.1],false);                              // 광대
      const e=new THREE.Group();e.position.set(d*1.62,8.7,3.12);e.rotation.y=d*.34;P.add(e);
      O(e,BALL,INK,0,0,0,[1.12,.56,.22],false);O(e,BALL,0xf6ead0,0,0,.13,[.86,.34,.16],false);
      O(e,BALL,0x3a2410,-d*.06,0,.27,[.3,.3,.08],false);O(e,BALL,INK,-d*.06,0,.33,[.15,.15,.05],false);O(e,BALL,0xffffff,d*.04,.1,.37,[.06,.06,.03],false);
      const tail=O(e,new THREE.BoxGeometry(1,.17,.18),INK,d*1.36,-.05,-.1,null,false);tail.rotation.z=d*.1;tail.rotation.y=d*.3;
      O(e,BALL,SHADE,0,.31,.14,[1,.18,.24],false);                                  // 눈꺼풀
      const br=O(e,new THREE.TorusGeometry(1.55,.14,6,20,1.35),BLUE,0,-.5,.14,null,false);br.rotation.z=Math.PI/2-.68;
      O(P,new THREE.TorusGeometry(.6,.24,10,20),STONE,d*3.85,8.1,.7,[1,1.45,1]).rotation.y=d*.5;O(P,BALL,SHADE,d*3.82,8.1,.7,[.2,.55,.34],false);
      O(P,CYL(.2,.2,.3,12),GOLD,d*3.95,7.1,.9,null,false).rotation.x=Math.PI/2;          // 귀걸이
    }
    const nose=O(P,CYL(.2,.55,2.3,4),STONE,0,7.75,3.55);nose.rotation.y=Math.PI/4;nose.rotation.x=-.16;
    O(P,BALL,STONE,0,6.75,3.62,[.52,.34,.42],false);for(const d of[-1,1]){O(P,BALL,STONE,d*.42,6.7,3.46,[.3,.26,.3],false);O(P,BALL,INK,d*.26,6.48,3.66,[.13,.07,.1],false)}
    O(P,BALL,LIP,0,5.82,3.12,[1.28,.24,.34],false);O(P,BALL,LIP,0,5.42,3.06,[1.05,.27,.34],false);O(P,new THREE.BoxGeometry(2.15,.09,.2),INK,0,5.63,3.4,null,false);
    O(P,BALL,STONE,0,4.55,2.2,[1.5,.85,1.1],false);                                   // 턱
    /* 땋은 수염 */
    for(let i=0;i<9;i++)O(P,CYL(.62-i*.02,.58-i*.02,.34,10),i%2?GOLD:BLUE,0,3.72-i*.32,3.02);O(P,CYL(.66,.46,.46,10),GOLD,0,.72,3.02);
    /* 두건: 정수리 덮개 · 이마 띠 · 옆으로 펼쳐 내려오는 자락 */
    O(P,new THREE.SphereGeometry(1,40,16,0,Math.PI*2,0,Math.PI/2),stripes(7),0,10,-.15,[4.3,3.5,3.85]);
    O(P,CYL(1,1,.62,48,true),new THREE.MeshLambertMaterial({color:GOLD,side:THREE.DoubleSide}),0,10.12,-.15,[4.36,1,3.9]);
    O(P,CYL(1,1,.16,48,true),new THREE.MeshLambertMaterial({color:TURQ,side:THREE.DoubleSide}),0,10.12,-.15,[4.39,1,3.93],false);
    const wing=(d,pts,depth,z)=>{const sh=new THREE.Shape();pts.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](d*x,y));
      O(P,new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:1}),stripes(1/1.05),0,0,z)};
    for(const d of[-1,1]){
      wing(d,[[2.6,11.2],[4.5,10.6],[6.9,5.4],[6.6,4],[3.2,4],[3.3,8]],1,-2.1);        // 뒤로 펼친 자락
      wing(d,[[2.75,6.2],[3.7,6.5],[4.7,4.9],[4,.6],[2.7,.6]],.5,2.65);                            // 가슴에 늘어진 자락
      O(P,new THREE.BoxGeometry(1.8,.4,.9),GOLD,d*3.35,.55,2.95);
    }
    /* 이마의 코브라 */
    O(P,CYL(.16,.26,1.2,10),GOLD,0,10.75,3.85);O(P,BALL,GOLD,0,11.45,3.92,[.62,.86,.2]);O(P,BALL,BLUE,0,11.38,4.08,[.32,.62,.08],false);
    O(P,BALL,GOLD,0,12.3,4.08,[.28,.24,.34]);for(const d of[-1,1])O(P,BALL,RED,d*.14,12.36,4.36,[.07,.07,.05],false);
  }
  /* 🚁 취재 헬리콥터 (앞쪽이 +x). 돌려 주는 함수로 날개를 돌린다 */
  function chopper(P){
    const WHITE=0xf2f4f8,NAVY=0x1d3566,RED=0xd0322a,DARK=0x23252c,METAL=0x8a909c;
    O(P,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),WHITE,0,0,0,[1.85,1.12,1.06]);
    O(P,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),NAVY,0,0,0,[1.85,1.12,1.06]);
    O(P,CYL(1,1,.17,40,true),new THREE.MeshLambertMaterial({color:RED,side:THREE.DoubleSide}),0,0,0,[1.865,1,1.072],false);
    const glass=new THREE.MeshPhongMaterial({color:0x2a5a8a,specular:0xcfeaff,shininess:90,emissive:0x0a1c30});
    O(P,BALL,glass,.98,.16,0,[.98,.8,.9]);O(P,CYL(.04,.04,1.3,8),WHITE,1.93,.2,0,null,false);
    for(const d of[-1,1]){O(P,BALL,glass,-.22,.34,d*.93,[.42,.36,.16],false);O(P,new THREE.BoxGeometry(.04,1.2,.04),DARK,.3,-.05,d*1.04,null,false);
      canvasPlane(1.5,.44,150,44,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#d0322a';g.font='900 32px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('PRESS',w/2,h/2+2)},P,-.45,-.34,d*1.09).rotation.y=d>0?0:Math.PI}
    O(P,BALL,WHITE,-.35,.98,0,[1.15,.42,.66]);for(const d of[-1,1])O(P,CYL(.13,.16,.42,12),DARK,-1.25,1.02,d*.34,null,false).rotation.z=Math.PI/2;
    const boom=O(P,CYL(.13,.42,3.3,16),WHITE,-3.05,.22,0);boom.rotation.z=Math.PI/2;
    const fin=(pts,col,depth,z)=>{const sh=new THREE.Shape();pts.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](x,y));O(P,new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),col,0,0,z)};
    fin([[-4.2,.25],[-4.95,1.5],[-5.4,1.5],[-5,.2],[-5.25,-.55],[-4.85,-.55],[-4.3,.05]],RED,.14,-.07);
    O(P,new THREE.BoxGeometry(.5,.09,1.7),NAVY,-3.7,.24,0);for(const d of[-1,1])O(P,new THREE.BoxGeometry(.55,.55,.07),RED,-3.7,.28,d*.86);
    const tail=new THREE.Group();tail.position.set(-4.85,.5,.24);P.add(tail);for(let i=0;i<2;i++)O(tail,new THREE.BoxGeometry(.13,1.5,.04),DARK,0,0,0,null,false).rotation.z=i*Math.PI/2;O(tail,BALL,METAL,0,0,.03,[.13,.13,.08],false);
    /* 착륙 다리 */
    for(const d of[-1,1]){O(P,CYL(.09,.09,3.2,10),DARK,.05,-1.62,d*.86).rotation.z=Math.PI/2;const tip=O(P,CYL(.09,.09,.55,10),DARK,1.85,-1.49,d*.86);tip.rotation.z=-1.05;
      for(const x of[-.75,.8]){const st=O(P,CYL(.07,.07,.85,8),METAL,x,-1.24,d*.72);st.rotation.x=-d*.36}}
    /* 주 날개 */
    O(P,CYL(.11,.14,.55,10),METAL,-.1,1.52,0);const main=new THREE.Group();main.position.set(-.1,1.82,0);P.add(main);
    O(main,BALL,DARK,0,0,0,[.3,.17,.3]);
    for(let i=0;i<4;i++){const b=new THREE.Group();b.rotation.y=i*Math.PI/2;main.add(b);O(b,new THREE.BoxGeometry(3.5,.04,.26),DARK,2,0,0,null,false);O(b,new THREE.BoxGeometry(.42,.05,.27),0xf4c020,3.75,0,0,null,false)}
    O(main,new THREE.CircleGeometry(3.96,48),new THREE.MeshBasicMaterial({color:0xdfe6f2,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}),0,-.01,0,null,false).rotation.x=-Math.PI/2;
    /* 촬영 카메라와 깜빡이는 경고등 */
    O(P,BALL,DARK,1.35,-.92,0,[.34,.34,.34]);O(P,BALL,glass,1.66,-.94,0,[.13,.16,.16],false);
    const lamp=O(P,BALL,new THREE.MeshBasicMaterial({color:0xff2a2a}),-1.1,-1.02,0,[.13,.13,.13],false);
    return T=>{main.rotation.y=T*19;tail.rotation.z=T*31;lamp.visible=Math.sin(T*7)>0}}

  /* ===== 🗿 5단계: 사막의 거대 석상 — 모래에서 얼굴이 드러나고 전 세계 기자가 몰려든다 ===== */
  (function(){
    const k=init(GK('cv_arch_colossus',46,30,20,0xe8c888,0xf4c890,0xc8a060,'concrete',{pos:[24,13,24],look:[0,5,-6]},{hemi:1,sun:.95},0xf4d0a0));const{B,M,zb}=k;k.o.wide=1;   // 석상 전체가 보이게 주인공 쪽으로 당기지 않는다
    for(const i of[0,1,7,8])k.M(new THREE.SphereGeometry(5+(i%3)*2,12,8),0xe8c080,-22+i*5.5,-1.5,zb+4+(i%2)*2);
    const head=grp(k,0,0,-7);pharaoh(head);
    const sand=G(26,4,12,0xe8c888,0,2,-5,k.root);
    for(let i=0;i<4;i++){B(.2,8,.2,0x8a8a94,-8+i*5.4,4,-1.6,{ns:true});B(5.4,.2,.2,0x8a8a94,-5.3+i*5.4,7.8,-1.6,{ns:true})}
    const cr=grp(k,12,0,-2);Bx(cr)(1,16,1,0xe8a81a,0,8,0);const jib=new THREE.Group();jib.position.y=16;cr.add(jib);Bx(jib)(14,.6,.6,0xe8a81a,-5,0,0);Bx(jib)(.06,6,.06,0x2a2a2a,-10,-3,0,{ns:true});Bx(jib)(1.6,1,1.6,0xc8a878,-10,-6.4,0);
    const press=[];for(let i=0;i<16;i++){const x=-12+i*1.6,z=7+(i%2)*1.2;k.npc(x,z,face(x,z,0,-7),i%3===0?'film':'idle',i%2===0,28+i*2,GKOUT(PAL[i%8],0x3a3a4a));press.push(G(.2,.2,.2,0xffffff,x,2.1,z-.4,k.root))}
    for(let i=0;i<6;i++){B(.1,1.8,.1,0x14141a,-10+i*4,.9,5.6,{ns:true});B(.6,.4,.6,0x14141a,-10+i*4,1.9,5.6,{ns:true})}
    B(10,.9,.5,0xe8a81a,0,.45,4.6,{ns:true});
    k.npc(0,2.6,PI,'wave',true,58,ARCH(0x8a6a3a));k.npc(2,2.4,face(2,2.4,0,-7),'cheers',false,40,ARCH(0xc8a878));k.npc(-2,2.4,face(-2,2.4,0,-7),'cheers',true,34,ARCH(0x6a8a6a));
    const brk=k.sign('[속보] 세기의 발견 — 사막에서 높이 14m 거대 석상',0,17.6,zb+.2,22,1.4,'#fff','#c8281a',50);
    const heli=grp(k,0,14,0);heli.name='heli';const rotors=chopper(heli);
    const grains=[];for(let i=0;i<40;i++)grains.push(G(.1,.1,.1,0xf4d8a0,0,0,0,k.root));
    k.ticks.push((T)=>{const u=Math.min(1,(T%30)/18);sand.scale.y=Math.max(.05,1-u);sand.position.y=2*sand.scale.y;cr.rotation.y=Math.sin(T*.2)*.4;press.forEach((p,i)=>p.visible=Math.sin(T*7+i*2.1)>.88);heli.position.set(Math.sin(T*.2)*16,14+Math.sin(T*.7),-2+Math.cos(T*.2)*5);heli.rotation.y=Math.atan2(Math.sin(T*.2)*5,Math.cos(T*.2)*16);rotors(T);brk.visible=Math.sin(T*2)>-.6;grains.forEach((g,i)=>{const v=((T*.7+i/40)%1),a=i*2.39;g.position.set(Math.cos(a)*5*v,4*sand.scale.y+v*3-v*v*3,-5+Math.sin(a)*3*v)})});
    GFIN(k);
  })();
};

/* ── gamer_worlds (05-1420-gamer-top.js 에서 복사) ── */
COVER_BUILD.gamer_worlds=function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const TEAM=0xc8102a,TEAM2=0x14141a;
  const JERSEY=(c)=>GKOUT(c||TEAM,0x14141a,{jacket:c||TEAM});
  const COACH=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0x14141a});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  /* 게임 화면: 3개 라인 맵 · 포탑 · 챔피언 · 체력바 · 미니맵 · KDA */
  const gameScr=(seed,kda)=>(c,w,h)=>{c.fillStyle='#0e2a1a';c.fillRect(0,0,w,h);c.strokeStyle='#c8b070';c.lineWidth=h*.05;c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.92,h*.08);c.stroke();c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.08,h*.08);c.lineTo(w*.92,h*.08);c.stroke();c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.92,h*.92);c.lineTo(w*.92,h*.08);c.stroke();
    for(let i=0;i<8;i++){c.fillStyle=i%2?'#3a8aff':'#ff4a4a';c.beginPath();c.arc(w*(.15+((i*37+seed)%70)/100),h*(.2+((i*53+seed)%60)/100),h*.05,0,PI*2);c.fill();c.fillStyle='#3aff6a';c.fillRect(w*(.12+((i*37+seed)%70)/100),h*(.12+((i*53+seed)%60)/100),w*.06,h*.02)}
    c.fillStyle='rgba(0,0,0,.6)';c.fillRect(w*.74,h*.66,w*.24,h*.3);c.fillStyle='#3a8aff';c.fillRect(w*.76,h*.9,6,6);c.fillStyle='#ff4a4a';c.fillRect(w*.95,h*.68,6,6);c.fillStyle='rgba(0,0,0,.7)';c.fillRect(0,0,w,h*.1);c.fillStyle='#fff';c.font=`bold ${Math.round(h*.07)}px sans-serif`;c.fillText(kda||'KDA 7/1/9',w*.03,h*.08)};
  const station=(k,x,z,ry,rgb,seed,col)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(1.8,.08,.9,0x14141a,0,.8,0);b(.08,.8,.8,0x14141a,-.86,.4,0,{ns:true});b(.08,.8,.8,0x14141a,.86,.4,0,{ns:true});const strip=G(1.8,.04,.04,0xff2a6a,0,.76,.46,g);rgb.push(strip);
    for(const dx of[-.48,.48]){b(.9,.55,.05,0x0a0a0a,dx,1.3,-.3,{ns:true});canvasPlane(.86,.5,172,100,gameScr(seed+(dx>0?17:0)),g,dx,1.3,-.27)}
    b(.8,.04,.26,0x2a2a32,0,.85,.1,{ns:true});const kb=G(.76,.02,.22,0x6af0ff,0,.875,.1,g);rgb.push(kb);b(.12,.04,.18,0x2a2a32,.6,.85,.12,{ns:true});
    const ch=grp(k,0,0,0);g.add(ch);ch.position.set(0,0,.9);const cb=Bx(ch);cb(.7,.12,.7,0x14141a,0,.5,0);cb(.7,1.2,.14,0x14141a,0,1.1,.3);cb(.2,1.2,.16,col||TEAM,-.26,1.1,.3,{ns:true});cb(.2,1.2,.16,col||TEAM,.26,1.1,.3,{ns:true});return g};
  const rgbTick=(arr,T)=>arr.forEach((m,i)=>m.material.color.setHSL(((T*.25)+i*.07)%1,1,.55));
  const logo=(k,x,y,z,w,h,txt,c1,c2)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=c1||'#14141a';c.fillRect(0,0,cw,ch);c.strokeStyle=c2||'#c8102a';c.lineWidth=ch*.08;c.beginPath();c.moveTo(cw*.08,ch*.85);c.lineTo(cw*.16,ch*.15);c.lineTo(cw*.24,ch*.85);c.stroke();c.fillStyle='#fff';const fs=Math.min(ch*.55,cw*.66/(txt.length*.62));c.font=`bold ${Math.round(fs)}px sans-serif`;c.textBaseline='middle';c.fillText(txt,cw*.3,ch*.55)},k.root,x,y,z);

  /* 🏆 우승컵: 받침 · 잘록한 목 · 벌어진 잔 · 손잡이 두 개 · 보석 */
  function trophy(P){
    const GOLD=new THREE.MeshPhongMaterial({color:0xf0b92a,emissive:0x4a3000,specular:0xfff2c0,shininess:80,side:THREE.DoubleSide}),DARK=new THREE.MeshLambertMaterial({color:0x1a1420});
    const O=(g,m,y)=>{const o=new THREE.Mesh(g,m);o.position.y=y||0;o.castShadow=true;P.add(o);return o};
    O(new THREE.CylinderGeometry(.62,.72,.45,24),DARK,.22);O(new THREE.CylinderGeometry(.5,.6,.14,24),GOLD,.52);
    O(new THREE.LatheGeometry([[.42,.58],[.16,.8],[.12,1.25],[.24,1.38],[.14,1.5],[.34,1.72],[.62,2.05],[.76,2.55],[.82,3.05],[.92,3.14],[.84,3.18],[.74,3.08],[.62,2.5],[.02,2.2]].map(([x,y])=>new THREE.Vector2(x,y)),32),GOLD);
    for(const d of[-1,1]){const h=O(new THREE.TorusGeometry(.46,.085,10,28,Math.PI*1.25),GOLD,2.5);h.position.x=d*.78;h.rotation.z=d>0?-Math.PI*.62:Math.PI*.37}
    O(new THREE.TorusGeometry(.79,.05,8,36),GOLD,2.72).rotation.x=Math.PI/2;
    const gem=O(new THREE.OctahedronGeometry(.19),new THREE.MeshPhongMaterial({color:0x4ac8ff,emissive:0x0a4a80,shininess:90}),2.5);gem.position.z=.8}

  /* 🐉 AR 드래곤 (앞쪽이 +x). 몸은 마디를 이어 물결치고, 날개는 두 번 꺾여 펄럭이며, 가끔 불을 뿜는다. 돌려 주는 함수에 시각(T)을 넣어 움직인다 */
  function buildDragon(P){
    const mat=(c,e,op)=>new THREE.MeshPhongMaterial({color:c,emissive:e,specular:0x9adfff,shininess:55,transparent:op!==undefined,opacity:op===undefined?1:op,side:THREE.DoubleSide});
    const BODY=mat(0x1a9ae0,0x083a66),BELLY=mat(0xffe39a,0x5a4210),BACK=mat(0x2a3ac8,0x0c1250),SKIN=mat(0x8a48f0,0x2e1070,.88),BONE=mat(0x3a7ae8,0x0e2a70),HORN=mat(0xfff0c0,0x6a5420),TOOTH=mat(0xffffff,0x555555);
    const EYE=new THREE.MeshBasicMaterial({color:0xfff23a}),PUPIL=new THREE.MeshBasicMaterial({color:0x14040a}),GLOW=new THREE.MeshBasicMaterial({color:0xff8a2a});
    const BALL=new THREE.SphereGeometry(1,20,14),CONE=new THREE.ConeGeometry(1,1,10),UP=new THREE.Vector3(0,1,0);
    const O=(p,g,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(sx!==undefined)o.scale.set(sx,sy,sz);p.add(o);return o};
    /* a→b 로 뻗는 뼈·뿔·발톱: r1 은 a 쪽, r2 는 b 쪽 굵기 */
    const bone=(p,a,b,r1,r2,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),L=d.length();const o=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,L,8),m||BONE);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());p.add(o);return o};
    /* 몸통과 꼬리 */
    const N=56,segs=[];
    const rad=s=>s<.34?.42+.55*Math.sin(s/.34*PI/2):.97*Math.pow(1-(s-.34)/.66,1.15)+.07;
    for(let i=0;i<N;i++){const s=i/(N-1),r=rad(s),g=new THREE.Group();P.add(g);O(g,BALL,BODY,0,0,0,Math.max(r*1.3,.26),r,r*.92);
      if(s<.72)O(g,BALL,BELLY,0,-r*.3,0,Math.max(r,.2),r*.78,r*.72);
      if(i%3===1){const sp=O(g,CONE,BACK,-.1,r+r*.34,0,r*.22,r*.95,r*.09);sp.rotation.z=.55}
      segs.push({g,s,r})}
    const tip=new THREE.Group();P.add(tip);{const sh=new THREE.Shape();sh.moveTo(.3,0);sh.lineTo(-.5,.75);sh.quadraticCurveTo(-.55,.2,-1.5,0);sh.quadraticCurveTo(-.55,-.2,-.5,-.75);O(tip,new THREE.ShapeGeometry(sh),SKIN,0,0,0)}
    /* 머리 */
    const head=new THREE.Group();P.add(head);
    O(head,BALL,BODY,.35,.12,0,.8,.62,.6);
    bone(head,[.7,.12,0],[2.05,.02,0],.42,.22,BODY);O(head,BALL,BODY,2.05,.03,0,.3,.24,.27);
    for(const d of[-1,1]){
      O(head,BALL,BACK,2.18,.16,d*.14,.1,.08,.08);                                    // 콧구멍
      O(head,BALL,BACK,.85,.52,d*.36,.42,.14,.2).rotation.z=-.22;                       // 눈두덩
      O(head,BALL,EYE,.93,.34,d*.48,.17,.13,.09);O(head,BALL,PUPIL,.98,.34,d*.56,.035,.11,.03);
      bone(head,[.05,.55,d*.3],[-.75,1.15,d*.55],.2,.11,HORN);bone(head,[-.75,1.15,d*.55],[-1.75,1.3,d*.68],.11,.01,HORN);
      bone(head,[0,.2,d*.52],[-.85,.35,d*.95],.11,.01,HORN);bone(head,[.15,-.12,d*.52],[-.6,-.25,d*.98],.09,.01,HORN);
      bone(head,[1.85,.02,d*.26],[1.5,-.3,d*.75],.05,.03,HORN);bone(head,[1.5,-.3,d*.75],[.5,-.45,d*1.05],.03,.006,HORN);   // 수염
      for(let i=0;i<5;i++){const x=1.05+i*.22;bone(head,[x,-.16,d*(.33-i*.035)],[x+.02,-.4+(i%2)*.06,d*(.33-i*.035)],.05,.004,TOOTH)}
    }
    const jaw=new THREE.Group();jaw.position.set(.55,-.22,0);head.add(jaw);
    bone(jaw,[0,-.04,0],[1.3,-.12,0],.3,.14,BODY);bone(jaw,[0,-.18,0],[1.2,-.22,0],.2,.08,BELLY);
    for(const d of[-1,1])for(let i=0;i<4;i++){const x=.6+i*.2;bone(jaw,[x,.04,d*(.21-i*.025)],[x,.27,d*(.21-i*.025)],.045,.004,TOOTH)}
    const throat=O(jaw,BALL,GLOW,.55,.06,0,.34,.07,.16);
    /* 날개: 안쪽 마디와 바깥 마디가 따로 꺾인다 */
    const wing=(d)=>{const inner=new THREE.Group(),outer=new THREE.Group();P.add(inner);inner.add(outer);outer.position.set(.55,0,d*3);
      const mem=(p,draw)=>{const sh=new THREE.Shape();draw(sh);const g=new THREE.ShapeGeometry(sh,10);g.rotateX(PI/2);if(d<0)g.scale(1,1,-1);g.computeVertexNormals();O(p,g,SKIN,0,0,0)};
      mem(inner,sh=>{sh.moveTo(1,0);sh.lineTo(.55,3);sh.lineTo(-2.7,3.3);sh.quadraticCurveTo(-1.9,2.3,-2.9,1.6);sh.quadraticCurveTo(-2,1,-2.5,0)});
      mem(outer,sh=>{sh.moveTo(0,0);sh.quadraticCurveTo(.9,2.6,-.5,5);sh.quadraticCurveTo(-1,3.4,-2.6,3.7);sh.quadraticCurveTo(-2,2.2,-3.9,2);sh.quadraticCurveTo(-2.6,1,-3.25,.3)});
      bone(inner,[1,0,0],[.55,0,d*3],.24,.17);
      for(const [x,z] of[[-.5,5],[-2.6,3.7],[-3.9,2]])bone(outer,[0,0,0],[x,0,d*z],.11,.015);
      bone(inner,[.55,0,d*3],[-2.7,0,d*3.3],.08,.02);bone(outer,[0,0,0],[.55,.25,d*.45],.1,.005,HORN);
      return{inner,outer,d}};
    const wings=[wing(1),wing(-1)];
    /* 다리와 발톱 */
    const legs=[];for(const [s,big] of[[.27,.8],[.52,1]])for(const d of[-1,1]){const g=new THREE.Group();P.add(g);
      O(g,BALL,BODY,0,0,d*.12,.42*big,.55*big,.34*big);bone(g,[0,-.25*big,d*.18],[-.55*big,-1*big,d*.3],.22*big,.13*big,BODY);bone(g,[-.55*big,-1*big,d*.3],[.05,-1.4*big,d*.32],.14*big,.09*big,BODY);
      for(const o of[-1,0,1])bone(g,[.05,-1.4*big,d*.32],[.55*big,-1.55*big,d*.32+o*.22],.07*big,.004,HORN);legs.push({g,s,d})}
    /* 불길과 반짝이 */
    const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false});
    const flame=[];for(let i=0;i<110;i++)flame.push(O(P,BALL,add([0xfff2b0,0xffa028,0xff4a1a][i%3],.42),0,0,0,.1,.1,.1));
    const spark=[];for(let i=0;i<34;i++)spark.push(O(P,new THREE.BoxGeometry(.11,.11,.11),add(i%2?0x6af0ff:0xc88aff,.9),0,0,0));
    const at=(s,T)=>[3.2-s*11.4,1.7*Math.pow(Math.max(0,1-s/.3),1.6)+.42*Math.sin(s*8-T*3.2)*s,.75*Math.sin(s*6.5-T*2.4)*s*s];
    return T=>{
      for(const q of segs){const p=at(q.s,T),n=at(Math.min(1,q.s+.02),T);q.g.position.set(p[0],p[1],p[2]);q.g.rotation.set(0,Math.atan2(n[2]-p[2],p[0]-n[0]),Math.atan2(p[1]-n[1],p[0]-n[0]))}
      {const p=at(1,T),n=at(.97,T);tip.position.set(p[0],p[1],p[2]);tip.rotation.z=Math.atan2(n[1]-p[1],n[0]-p[0])}
      const h=at(0,T),breath=Math.max(0,Math.sin(T*1.1));
      head.position.set(h[0],h[1]+.05,h[2]);head.rotation.set(0,Math.sin(T*.8)*.16,.05+Math.sin(T*1.6)*.07);
      jaw.rotation.z=-.14-breath*.42;throat.visible=breath>.15;
      for(const w of wings){const f=Math.sin(T*3);const root=at(.3,T);w.inner.position.set(root[0],root[1]+.55,root[2]+w.d*.6);w.inner.rotation.x=-w.d*(.3+f*.42);w.outer.rotation.x=-w.d*Math.sin(T*3-1)*.45}
      for(const l of legs){const p=at(l.s,T),r=rad(l.s);l.g.position.set(p[0],p[1]-r*.35,p[2]+l.d*r*.7);l.g.rotation.z=Math.sin(T*3+l.s*9)*.1-.1}
      head.updateMatrix();
      flame.forEach((f,i)=>{const u=(T*1.5+i/110)%1,q=i*2.39,sp=u*u*1.25;f.visible=breath>.2;f.position.set(2.2+u*4.8,-.2-u*.5+Math.sin(q+T*7)*sp,Math.cos(q+T*5)*sp).applyMatrix4(head.matrix);const k2=(.12+u*.55)*(1-u*.45)*Math.min(1,breath*1.6);f.scale.set(k2*1.3,k2,k2)});
      spark.forEach((c,i)=>{const u=(T*.45+i/34)%1,p=at(.45+.55*((i*7)%34)/34,T),q=i*2.39;c.position.set(p[0]-u*3,p[1]+Math.sin(q)*(.6+u*1.4),p[2]+Math.cos(q)*(.6+u*1.4));c.rotation.set(T*3+i,T*2,i);const k2=1-u;c.scale.set(k2,k2,k2)})}}

  /* ===== 🎧 1~2단계: 감독 코칭 — 게이밍 하우스 연습실, 리플레이 분석 ===== */

  /* ===== 📺 4~5단계: 게임 예능 촬영 — 반응속도 대결 · 퀴즈 버저 · 웃음 자막 ===== */

  /* ===== 🏅 4단계 전용: 시즌 MVP — 리그 스튜디오, 내 스탯이 LED를 덮는다 ===== */

  /* ===== 🐉 5단계 전용: 월드 챔피언십 우승 — 돔 경기장, AR 드래곤, 우승컵 ===== */
  (function(){
    const k=init(GK('cv_gamer_worlds',58,40,28,0x0a0a12,0x05050a,0x3a6ae8,'concrete',{pos:[20,13,19],look:[0,4,-6]},{hemi:.55,sun:.2},0x020206));const{B,M,zb}=k;const rgb=[];k.o.wide=1;   // 용과 무대가 다 보이게 주인공 쪽으로 당기지 않는다
    k.ticks.push(()=>{if(scene.background.setHex)scene.background.setHex(0x020206);scene.fog.color.setHex(0x020206)});   // 바닥 밖으로 낮 하늘이 보이지 않게

    B(18,1.6,10,0x14141a,0,.8,-6);const edge=G(18.2,.1,10.2,0x3a6ae8,0,1.5,-6,k.root);rgb.push(edge);
    for(let i=0;i<5;i++)station(k,-6+i*3,-9,0,rgb,i*7,TEAM).position.y=1.6;
    const cup=grp(k,0,1.6,-5);trophy(cup);
    for(let i=0;i<5;i++){const x=-3+i*1.5;lift(k.npc(x,-5.6,0,i===2?'wave':'clap',i!==1,22+i,JERSEY()),1.6)}
    for(const x of[-19,19]){B(10,6,.4,0x0a0a12,x,9,-14);canvasPlane(9.6,5.6,960,560,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a4a');g.addColorStop(1,'#3a0a14');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 90px sans-serif';c.textAlign='center';c.fillText('WORLD',w/2,190);c.fillText('CHAMPIONS',w/2,300);c.fillStyle='#fff';c.font='bold 64px sans-serif';c.fillText('NOVA GAMING',w/2,430)},k.root,x,9,-13.78)}
    logo(k,0,13,zb+1,14,3,'NOVA · WORLDS','#0a0a1a','#ffe27a');
    const stands=[];for(let r=0;r<7;r++){const a=24+r*1.6,b=15+r*1.3;for(let i=0;i<70+r*6;i++){const t=i/(70+r*6)*PI*2,x=Math.cos(t)*a,z=Math.sin(t)*b-2;if(z<-12||z>6)continue;if(i%2===0)stands.push({x,y:r*.9,z,yaw:Math.atan2(-x,-(z+2)),top:[TEAM,0x3a6ae8,0xf4f4f6,0xffd23f][(i+r)%4],bottom:0x14141a,ph:t*8+r});if(i%3===0){const m=B(2.4,r*.9+.2,1.6,0x14141a,x,(r*.9)/2,z,{ns:true});m.rotation.y=-t}}}PEOPLE(k,stands,{anim:'wave'});
    const dragon=grp(k,0,14,-4);dragon.name='dragon';const fly=buildDragon(dragon);
    const conf=[];for(let i=0;i<160;i++)conf.push(G(.2,.03,.14,[0xffd23f,0x3a6ae8,0xffffff,TEAM][i%4],0,0,0,k.root));
    const bm=[];for(let i=0;i<12;i++){const t=i/12*PI*2;bm.push(GBEAM(k,Math.cos(t)*22,26,Math.sin(t)*14-2,[0x3a6ae8,0xffe27a,0xffffff][i%3],26,2.2))}
    k.ticks.push((T)=>{rgbTick(rgb,T);cup.position.y=1.6+Math.abs(Math.sin(T*1.5))*.8;cup.rotation.y=T*.5;const a=T*.35;dragon.position.set(Math.cos(a)*16,13+Math.sin(T*.9)*2,-4+Math.sin(a)*9);dragon.rotation.y=-a-PI/2;fly(T);
      conf.forEach((c,i)=>{const u=((T*.14+i/160)%1),q=i*2.39,r=1+(i%13)*1.6;c.position.set(Math.cos(q)*r,24-u*23,-4+Math.sin(q)*r*.6);c.rotation.set(T*3+i,T+i,i)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.5;b.rotation.x=Math.cos(T*.5+i)*.4})});
    GFIN(k);
  })();
};

/* ── idol_dome (05-1450-idol-top.js 에서 복사) ── */
COVER_BUILD.idol_dome=function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const STAGE=[0xff6ab0,0x6ad8ff,0xf4f4f6,0xd8b0ff,0xffd23f];
  const IDOL=(i,m)=>GKOUT(STAGE[i%5],0x14141a,{skirt:!m&&i%2===1,shoe:0xf4f4f6});
  const TRAIN=(i)=>GKOUT([0x2a2a32,0xf4f4f6,0x3a3a4a][i%3],0x2a2a32);
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const members=(k,x0,z,y,pose,gap,face0)=>{const ps=[];for(let i=0;i<5;i++)ps.push(lift(k.npc(x0+i*(gap||1.4),z+(i%2)*.5,face0||0,pose||'dance',i%2===0,21+i,IDOL(i,i%2===0)),y||0));return ps};

  /* ===== 📋 1~2단계: 연습생 월말 평가 — 거울 앞 5명, 심사석의 등급판이 뒤집힌다 ===== */

  /* ===== 🎬 3~4단계: 뮤직비디오 촬영 — 사탕 같은 세트, 회전 무대, 연기 ===== */

  /* 🌊 응원봉 바다: 팬마다 하나씩, 그리고 양옆 2~4층 난간에도. 한 색이 무대에서부터 퍼져 나가고 밝기가 물결친다 */
  const lightSea=(k,fans)=>{
    const pts=fans.map((p,i)=>({x:p.x+.3,y:1.85,z:p.z,ph:p.x*.35+i*.07}));
    const up=[];for(const d of[-1,1])for(let f=0;f<3;f++){const y=4.6+f*3.1;k.B(1.7,.35,34,0x14141c,d*29,y,2,{ns:true});
      for(let i=0;i<34;i++){const z=-13.6+i*.95,x=d*(28.7+(i%2)*.4),top=y+.18;up.push({x,y:top,z,yaw:-d*PI/2,top:[0x14141a,0xf4f4f6,0xff6ab0][(i+f)%3],bottom:0x14141a,ph:i*.5+f*2});pts.push({x:x-d*.3,y:top+1.85,z,ph:i*.5+f*2})}}
    PEOPLE(k,up,{anim:'cheer'});
    const N=pts.length,rod=new THREE.CylinderGeometry(.07,.05,.72,8);rod.translate(0,.36,0);
    const mk=(g,m)=>{const im=new THREE.InstancedMesh(g,m,N);im.frustumCulled=false;k.root.add(im);return im};
    const sticks=mk(rod,new THREE.MeshBasicMaterial({color:0xffffff})),halo=mk(new THREE.SphereGeometry(.27,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));
    const HUES=[.92,.55,.13,.76],o=new THREE.Object3D(),col=new THREE.Color();
    return T=>{const step=Math.floor(T/6),front=(T%6)*16;
      pts.forEach((p,i)=>{const dist=Math.hypot(p.x*.8,p.z+16),h=HUES[(dist<front?step:step+3)%4],wave=Math.max(0,Math.sin(dist*.42-T*4.2)),sw=Math.sin(T*2.6+p.ph*.25)*.42;
        o.position.set(p.x,p.y,p.z);o.rotation.set(0,0,sw);o.scale.setScalar(1);o.updateMatrix();sticks.setMatrixAt(i,o.matrix);
        o.position.set(p.x-Math.sin(sw)*.58,p.y+Math.cos(sw)*.58,p.z);o.rotation.set(0,0,0);o.scale.setScalar(.75+wave*.6);o.updateMatrix();halo.setMatrixAt(i,o.matrix);
        col.setHSL(h,.95,.45+wave*.3);sticks.setColorAt(i,col);halo.setColorAt(i,col)});
      for(const m of[sticks,halo]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}};
  /* ✨ 무대 장식: 통로 가장자리 LED, 움직이는 무대의 네온 테, 무대 위에서 뻗는 레이저 */
  const stageDeco=(k,cart)=>{
    const lit=[];for(const d of[-1,1])for(let i=0;i<26;i++){const m=G(.14,.14,.7,0xffffff,d*1.52,1.62,-11.5+i,k.root);lit.push([m,i])}
    for(let i=0;i<24;i++){const m=G(1,.14,.14,0xffffff,-11.5+i,2.02,-9.48,k.root);lit.push([m,i])}
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.75,.09,8,40),new THREE.MeshBasicMaterial({color:0xffffff}));ring.rotation.x=PI/2;ring.position.y=.32;cart.add(ring);
    const laser=[];for(let i=0;i<10;i++){const d=i<5?-1:1,n=i%5,g=new THREE.CylinderGeometry(.05,.16,30,6,1,true);g.translate(0,15,0);
      const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:n%2?0x6ad8ff:0xff6ab0,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(d*(5+n*1.6),2.1,-17);k.root.add(m);laser.push([m,d,n])}
    k.ticks.push(T=>{lit.forEach(([m,i])=>m.material.color.setHSL((.9+Math.sin(T*.7)*.1+1)%1,.9,Math.sin(i*.6-T*6)>0?.75:.4));ring.material.color.setHSL((T*.12)%1,.9,.65);
      laser.forEach(([m,d,n])=>{m.rotation.z=-d*(.25+n*.17+Math.sin(T*.9+n)*.2);m.rotation.x=.18+Math.sin(T*.6+n*1.3)*.22})})};

  /* ===== 🌏 4~5단계: 월드투어 돔 공연 — 응원봉 바다가 한 색으로 물결친다, 이동 무대 ===== */
  (function(){
    const k=init(GK('cv_idol_dome',60,42,26,0x0a0a14,0x05050c,0xff6ab0,'concrete',{pos:[30,17,30],look:[0,4,-4]},{hemi:.5,sun:.2},0x020208));const{B,M,zb}=k;k.o.wide=1;   // 돔 전체가 보이게 주인공 쪽으로 당기지 않는다
    k.ticks.push(()=>{if(scene.background.setHex)scene.background.setHex(0x020208);scene.fog.color.setHex(0x020208)});
    B(24,2,9,0x14141a,0,1,-14);B(30,16,1,0x0a0a10,0,10,-19);const led=[];for(let c=0;c<14;c++)for(let r=0;r<7;r++)led.push(G(2,2,.06,0xff6ab0,-13+c*2,3+r*2,-18.4,k.root));
    canvasPlane(22,3,1760,240,(c,w,h)=>{c.font='bold 170px sans-serif';c.textAlign='center';const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#ff6ab0');g.addColorStop(.5,'#fff');g.addColorStop(1,'#6ad8ff');c.fillStyle=g;c.fillText('WORLD TOUR · TOKYO DOME',w/2,180)},k.root,0,21.4,-18.3);
    members(k,-2.8,-12,2,'dance',1.4);
    B(3,1.6,26,0x14141a,0,.8,1);B(10,1.6,10,0x14141a,0,.8,16);const cart=grp(k,0,1.6,0);cart.name='cart';Bx(cart)(2.6,.3,2.6,0x3a2a5a,0,.15,0);const cm=[];for(let i=0;i<3;i++){const m=i===1,p=addNpc(k.o,0,0,0,{pose:'wave',male:m,age:22+i,body:'fit',grade:'S',look:Object.assign(faceTraits(m),{glasses:false,freckles:false,mole:null,mouthShape:'smile',eyeShape:'big',grade:'S'}),outfit:GKOUT([0xff6ab0,0x6ad8ff,0xd8b0ff][i],0x14141a,{skirt:!m,shoe:0xf4f4f6})});if(p&&p.g){cart.add(p.g);p.g.position.set(-.8+i*.8,.3,0)}cm.push(p)}
    const fans=[];for(let r=0;r<12;r++)for(let c=0;c<30;c++){const x=-28+c*1.95+(r%2)*.6,z=-8+r*2.4;if(Math.abs(x)<2.6)continue;if(z>10&&Math.abs(x)<6)continue;fans.push({x,z,yaw:face(x,z,0,-12),top:[0x14141a,0xf4f4f6,0xff6ab0][(c+r)%3],bottom:0x14141a,ph:x*.2+z*.1})}PEOPLE(k,fans,{anim:'cheer'});
    const sea=lightSea(k,fans);stageDeco(k,cart);
    const balloons=[];for(let i=0;i<40;i++){const m=M(new THREE.SphereGeometry(.45,8,6),[0xff6ab0,0xffffff,0x6ad8ff][i%3],-20+Math.random()*40,26,-12+Math.random()*26);m.userData.sp=.5+Math.random();balloons.push(m)}
    const fw=[];for(let b=0;b<4;b++){const cx=-18+b*12,cy=20;for(let i=0;i<18;i++){const a=Math.random()*PI*2,e=Math.acos(2*Math.random()-1);fw.push([G(.3,.3,.3,[0xff6ab0,0xffffff,0x6ad8ff,0xffd23f][i%4],cx,cy,-17,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    const bm=[];for(let i=0;i<12;i++)bm.push(GBEAM(k,-22+i*4,25,-10,[0xff6ab0,0x6ad8ff,0xffffff][i%3],24,2.2));
    k.ticks.push((T)=>{led.forEach((m,i)=>{const dx=Math.floor(i/7)-6.5,dy=i%7-3,r=Math.hypot(dx,dy*1.5),v=Math.max(0,Math.sin(r*.95-T*3.2));m.material.color.setHSL((.84+r*.018+Math.sin(T*.4)*.08+1)%1,.85,.12+v*v*.46)});
      sea(T);
      cart.position.z=1+Math.sin(T*.25)*8;balloons.forEach(m=>{m.position.y-=.02*m.userData.sp;if(m.position.y<1)m.position.y=26});
      fw.forEach(([m,cx,cy,d,b])=>{const v=(((T+b*.9)%3.6)/3.6),w=Math.min(1,v/.7);m.visible=v<.85;m.position.set(cx+d[0]*5*w,cy+d[1]*5*w-w*w*2.5,-17+d[2]*5*w)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.5;b.rotation.x=Math.cos(T*.5+i)*.3})});
    GFIN(k);
  })();

  /* ===== 🇺🇳 5단계 전용: 유엔 총회 연설 — 초록 대리석 벽, 각국 대표단 앞에서 ===== */

  /* ===== 🎂 5단계 전용: 데뷔 10주년 콘서트 — 팬들이 카드로 만든 '10', 멤버들의 인사 ===== */
};

/* ── acro_gears (05-2160-acro-new.js 에서 복사, 그네 곡예는 표지용으로 새로 짬) ── */
COVER_BUILD.acro_gears=function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('acro-new scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const ACRO=(c)=>GKOUT(c,c,{jacket:c,shoe:0x14141a});

  W(()=>{const k=init(GK('cv_acro_gears',36,26,20,0x2a2018,0x140e0a,0x3a2a1a,'wood',{pos:[10,7,13],look:[-1,7,-4]},{hemi:.45,sun:.15},0x0a0806,{x:0,y:1.2,z:1.4,yaw:0}));const{B,M,zb}=k;
    B(36,.3,26,0x0a0806,0,20,0,{ns:true});
    /* 거대한 톱니바퀴들 (맞물려 회전) */
    const GEAR=(r,teeth,col)=>{const g=new THREE.Group();const disk=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.4,40),new THREE.MeshLambertMaterial({color:col,emissive:0x0c0600}));disk.rotation.x=PI/2;g.add(disk);
      for(let i=0;i<teeth;i++){const a=i/teeth*PI*2;const t=new THREE.Mesh(new THREE.BoxGeometry(r*.18,r*.22,.4),new THREE.MeshLambertMaterial({color:col,emissive:0x0c0600}));t.position.set(Math.cos(a)*(r+r*.08),Math.sin(a)*(r+r*.08),0);t.rotation.z=a;g.add(t)}
      const hub=new THREE.Mesh(new THREE.TorusGeometry(r*.55,r*.06,8,32),new THREE.MeshLambertMaterial({color:0x2a1a0a}));g.add(hub);for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(r*1.1,r*.08,.42),new THREE.MeshLambertMaterial({color:0x2a1a0a}));s.rotation.z=i*PI/6;g.add(s)}return g};
    const gears=[[0,11,-10,6,24,0x7a5a2a,1],[-9.4,6,-9,3.6,16,0x6a4420,-1.6],[8.6,15,-9.4,3.2,14,0x82642e,-1.86],[9.8,4.6,-8.6,2.4,12,0x5e3a1e,2.5],[-8,15.6,-9.6,2.6,12,0x745426,2.3]].map(([x,y,z,r,t,c,sp])=>{const g=GEAR(r,t,c);g.position.set(x,y,z);k.root.add(g);return{g,sp}});
    /* 시계 문자판 (가운데 큰 톱니 위) · 흔들리는 추 */
    const face=canvasPlane(7,7,280,280,(c,w,h)=>{c.fillStyle='rgba(176,162,132,.92)';c.beginPath();c.arc(140,140,130,0,PI*2);c.fill();c.strokeStyle='#3a2a1a';c.lineWidth=6;c.stroke();c.fillStyle='#3a2a1a';c.font="bold 26px Georgia,serif";c.textAlign='center';c.textBaseline='middle';['XII','III','VI','IX'].forEach((t,i)=>{const a=i*PI/2-PI/2;c.fillText(t,140+Math.cos(a)*100,140+Math.sin(a)*100)})},k.root,0,11,-9.6);
    const hands=[0,1].map(i=>{const h=B(.2,i?3.6:2.6,.1,0x2a1a0a,0,11,-9.5,{ns:true});return h});
    const pend=new THREE.Group();pend.position.set(0,5.4,-8.4);k.root.add(pend);Bx(pend)(.12,4,.12,0xc8a050,0,-2,0,{ns:true});const bob=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.2,24),new THREE.MeshLambertMaterial({color:0xd8b048,emissive:0x4a3000}));bob.rotation.x=PI/2;bob.position.y=-4.2;pend.add(bob);
    /* 공중그네: 가운데서 마주 흔들리는 두 그네(매달린 곡예사 · 거꾸로 받는 곡예사)와 그 사이를 공중제비로 나는 곡예사, 뒤쪽 높은 그네 두 개 */
    const SC=1.95,BAR=10,TOP=16,L=TOP-BAR,HAND=1.71*SC;
    const trap=(x,z,col)=>{const g=new THREE.Group();g.position.set(x,TOP,z);k.root.add(g);for(const dx of[-.8,.8])Bx(g)(.05,L,.05,0xe8d8b0,dx,-L/2,0,{ns:true});Bx(g)(1.9,.16,.22,col,0,-L,0);return g};
    const acro=(i,male,col,sc)=>{const p=addNpc(k.o,0,0,0,{job:'곡예사',tint:true,pose:'idle',age:22+i,male,outfit:ACRO(col)});k.o.npcs.pop();p.build();k.root.add(p.g);p.g.visible=true;p.g.scale.setScalar(sc||SC);
      const flat=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)flat.push(m)});flat.forEach(m=>m.parent.remove(m));return p};
    const arms=(p,x,z)=>p.arms.forEach((a,i)=>a.rotation.set(x,0,(i?1:-1)*(z||0)));
    const tA=trap(-6.7,-3,0xe8283a),tB=trap(6.7,-3,0x3a8ae8),tC=trap(-11,-7,0xd8b048),tD=trap(11,-7,0xd8b048);
    const hang=acro(1,false,0xe8283a),catcher=acro(3,true,0x3a8ae8),fly=acro(2,false,0xf4f4f8),bk=[acro(4,true,0xd8486a,1.25),acro(5,false,0x48b8a8,1.25)];
    const spin=new THREE.Group();k.root.add(spin);spin.add(fly.g);fly.g.position.set(0,-1*SC,0);
    /* 안전 그물 */
    for(let i=0;i<=22;i++)B(.04,.04,5,0x8a7a5a,-11+i,4.6,-3,{ns:true});for(let j=0;j<=5;j++)B(22,.04,.04,0x8a7a5a,0,4.6,-5.5+j,{ns:true});for(const px of[-11,11])for(const pz of[-5.5,-.5])B(.2,4.6,.2,0xc8283a,px,2.3,pz);
    /* 반짝이 가루 */
    const dust=[];for(let i=0;i<70;i++)dust.push({m:G(k,.09,.09,.09,[0xffd88a,0xfff4d0,0xffb84a][i%3],0,0,0),x:-11+(i*7.3)%22,z:-6+(i*3.1)%7,ph:(i*.137)%1});
    k.ticks.push(T=>{const ph=T*1.55,s=Math.sin(ph),aa=-.36*s;
      tA.rotation.z=aa;tB.rotation.z=aa;
      /* 손으로 매달린 곡예사: 손이 바에 닿게 */
      {const hx=-6.7+L*Math.sin(aa),hy=TOP-L*Math.cos(aa),r=aa*1.3;hang.g.position.set(hx+HAND*Math.sin(r),hy-HAND*Math.cos(r),-3);hang.g.rotation.set(0,0,r);arms(hang,-PI,.12);hang.legs.forEach((l,i)=>l.rotation.x=Math.sin(ph+i*.9)*.35)}
      /* 거꾸로 받는 곡예사: 발이 바에, 손은 아래로 */
      {const hx=6.7+L*Math.sin(aa),hy=TOP-L*Math.cos(aa);catcher.g.position.set(hx,hy+.1,-3);catcher.g.rotation.set(0,0,PI+aa);arms(catcher,-PI,.1)}
      /* 나는 곡예사: 두 사람 사이를 오가며 한 바퀴 돈다 */
      {const c=Math.cos(ph);spin.position.set(2.4*s,7.6+3*c*c,-1.6);spin.rotation.z=-s*PI;arms(fly,-PI,.25);fly.legs.forEach((l,i)=>l.rotation.x=-c*c*(.7+i*.25))}
      [tC,tD].forEach((g,i)=>{const a=Math.sin(T*1.1+i*2.4)*.45;g.rotation.z=a;bk[i].g.position.set(g.position.x+L*Math.sin(a),TOP-L*Math.cos(a),g.position.z);bk[i].g.rotation.set(0,0,a);bk[i].arms[0].rotation.set(0,0,-2.4);bk[i].arms[1].rotation.set(0,0,.5)});
      dust.forEach(d=>{const q=(d.ph+T*.07)%1;d.m.position.set(d.x+Math.sin(T+d.ph*9)*.3,17-q*13,d.z);d.m.scale.setScalar(.6+.6*Math.abs(Math.sin(T*4+d.ph*30)))})});
    /* 바닥 무대 · 증기 · 전구 줄 · 관객 */
    B(18,1.2,6,0x3a2a1a,0,.6,-2);G(k,18,.06,.1,0xffd88a,0,1.22,1);
    const steam=[];for(let i=0;i<0;i++)steam.push({m:SPH(k,.6,0xf4e8c8,0,0,0,0x4a3a20,.35),ph:i/14,x:[-9,9][i%2]});
    const bulbs=[];for(let i=0;i<30;i++)bulbs.push(G(k,.18,.18,.18,0xffd88a,-15+i*1.03,18.4-Math.sin(i/29*PI)*1.6,-6));
    const aud=[];for(let r=0;r<5;r++)for(let c=0;c<20;c++)aud.push({x:-14+c*1.5,z:5+r*1.6,yaw:PI,top:[0x3a2a1a,0x8a3a2a,0x2a3a4a,0xd8c8a0][(c+r)%4],bottom:0x1a1410,ph:c*.3});PEOPLE(k,aud,{anim:'cheer'});
    k.sign('시계탑 서커스 「멈추지 않는 시간」',0,19,-9.8,12,1,'#f4d88a','#140e0a',44);
    k.lamp(0,12,3,0xffd8a0,.7,30);
    k.ticks.push(T=>{gears.forEach(o=>o.g.rotation.z=T*.15*o.sp);hands[0].rotation.z=-T*.05;hands[1].rotation.z=-T*.6;pend.rotation.z=Math.sin(T*1.6)*.35;
      steam.forEach(o=>{const q=(T*.2+o.ph)%1;o.m.position.set(o.x+Math.sin(q*5)*.6,1+q*10,-8);o.m.scale.setScalar(1+q*2);o.m.material.opacity=.35*(1-q)});bulbs.forEach((b,i)=>b.visible=Math.sin(T*2+i)>-.6)});GFIN(k)});
};

/* ── tr_smuggle (05-2420-tomb-raider.js 의 폭풍 속 밀수선을 참고해 표지용으로 새로 짬) ── */
COVER_BUILD.tr_smuggle=function(){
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
  const k=OUT('cv_tr_smuggle',0x061420,null,{pos:[5,5,15],look:[0,4,-2]},{x:-3.6,y:1.2,z:-.4,yaw:PI/2},{hemi:.6,sun:.25},0x0a1018);const{B}=k;
  k.root.children[0].visible=false;   /* 평평한 바닥 대신 출렁이는 바다를 깐다 */
  const L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  /* 🌊 바다: 큰 너울 + 잔물결, 마루에는 흰 거품 */
  const wave=(x,z,T)=>Math.sin(x*.34-T*2.1)*.55+Math.sin(z*.52+x*.15-T*1.6)*.42+Math.sin(x*.9+z*.8-T*3.4)*.16+.35;
  const sg=new THREE.PlaneGeometry(90,70,110,86);sg.rotateX(-PI/2);
  const sp=sg.attributes.position,col=new Float32Array(sp.count*3);sg.setAttribute('color',new THREE.BufferAttribute(col,3));
  const sea=mesh(k.root,sg,new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:70,specular:0x5a88aa}),0,0,-10);sea.receiveShadow=true;
  const deep=new THREE.Color(0x06202e),mid=new THREE.Color(0x14506a),foam=new THREE.Color(0xbfe0ea),tc=new THREE.Color();
  /* ⛵ 밀수선 */
  const boat=grp(k.root,0,0,0);
  const shape=(pts,depth,m,p,z)=>{const s=new THREE.Shape();pts.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.18,bevelThickness:.28,bevelSegments:2});g.translate(0,0,-depth/2);return mesh(p||boat,g,m,0,0,z||0)};
  const steel=(c,sh)=>new THREE.MeshPhongMaterial({color:c,shininess:sh||45,specular:0x556677});
  const box=(w,h,d,m,x,y,z,p)=>mesh(p||boat,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(r,h,m,x,y,z,p,n)=>mesh(p||boat,new THREE.CylinderGeometry(r,r,h,n||10),m,x,y,z);
  const hullM=steel(0x2a4466,70),redM=steel(0x8a2018),whiteM=steel(0xd8dce0,60),pipeM=steel(0xb8c0c8,90),darkM=steel(0x2a323a),rustM=steel(0x7a4a2a,10);
  shape([[-6.4,2.5],[-6,-.2],[4.4,-.2],[6.8,1],[8.4,3.2],[6,2.45],[-6.4,2.45]],3.4,hullM);
  for(const z of[-2.02,2.02]){box(12,.5,.05,redM,-.6,.35,z);box(12.3,.1,.07,whiteM,-.4,1.95,z);
    for(let i=0;i<19;i++)box(.07,.07,.03,pipeM,-6+i*.66,1.55,z);
    for(let i=0;i<4;i++)box(.5+(i%2)*.3,.14+(i%3)*.1,.02,rustM,-4.6+i*2.9,1.1-(i%2)*.3,z);
    for(let i=0;i<12;i++)cyl(.035,.65,pipeM,-6+i*1.05,2.75,z*.93);for(const y of[2.8,3.08])box(12,.06,.06,pipeM,-.35,y,z*.93)}
  for(let i=0;i<4;i++)mesh(boat,new THREE.TorusGeometry(.34,.13,8,16),L(0x14161a),-4.4+i*2.6,1.45,2.12);
  const DECK=2.55;box(11.8,.12,3.7,steel(0x45524c,8),-.4,DECK-.06,0);for(let i=0;i<8;i++)box(.04,.02,3.6,darkM,-5.6+i*1.5,DECK+.005,0);
  /* 조타실: 앞이 트인 흰 선실, 안에서 키를 잡는다 */
  box(3,2.75,.14,whiteM,-4.3,DECK+1.37,-1.6);box(.14,2.75,1.3,whiteM,-5.75,DECK+1.37,-.95);box(3.4,.2,2.6,hullM,-4.3,DECK+2.85,-.55);box(3.42,.07,2.62,redM,-4.3,DECK+2.72,-.55);
  for(const x of[-5.75,-2.85])box(.1,2.75,.1,whiteM,x,DECK+1.37,.55);
  for(const x of[-5.1,-4.2,-3.3])mesh(boat,new THREE.PlaneGeometry(.7,.7),new THREE.MeshBasicMaterial({color:0xbfe8d8}),x,DECK+1.8,-1.52);
  box(.55,1,.8,darkM,-3.2,DECK+.5,-.2);box(.3,.22,.6,new THREE.MeshBasicMaterial({color:0x40e0a0}),-3.2,DECK+1.1,-.2);
  const helmW=grp(boat,-3.45,DECK+1.15,-.2);helmW.rotation.y=PI/2;const wr=grp(helmW,0,0,0);mesh(wr,new THREE.TorusGeometry(.34,.045,8,22),darkM);for(let i=0;i<3;i++)mesh(wr,new THREE.BoxGeometry(.66,.045,.045),pipeM).rotation.z=i*PI/3;
  mesh(boat,new THREE.TorusGeometry(.3,.1,8,18),L(0xe8641a,0x301000),-5.2,DECK+1,.66);
  /* 굴뚝과 매연 */
  cyl(.24,1.4,darkM,-5.2,DECK+3.6,-1.1);cyl(.26,.22,redM,-5.2,DECK+4.1,-1.1);
  const smoke=[];for(let i=0;i<14;i++)smoke.push(mesh(boat,new THREE.SphereGeometry(.3,8,6),new THREE.MeshLambertMaterial({color:0x6a727c,emissive:0x14181e,transparent:true,opacity:.35,depthWrite:false}),0,0,0));
  /* 강철 돛대 · 레이더 · 기중기 · 해골 깃발 */
  cyl(.13,8.2,pipeM,.2,DECK+4.1,-.9);box(2.2,.09,.09,pipeM,.2,DECK+5.7,-.9);box(.9,.12,.7,darkM,.2,DECK+6,-.9);
  const radar=grp(boat,.2,DECK+6.35,-.9);cyl(.07,.4,darkM,0,-.15,0,radar);box(1.5,.2,.14,whiteM,0,.1,0,radar);
  const navs=[[-.9,0xff2a2a],[.9,0x2aff6a]].map(([x,c])=>mesh(boat,new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:c}),.2+x,DECK+5.85,-.9));
  const stay=(x1,y1,x2,y2,z,r,m)=>{const dx=x2-x1,dy=y2-y1;cyl(r,Math.hypot(dx,dy),m,(x1+x2)/2,(y1+y2)/2,z,null,6).rotation.z=Math.atan2(-dx,dy)};
  stay(.2,DECK+2.2,3,DECK+4.4,-.9,.09,steel(0xd8a020));stay(.2,DECK+5.4,3,DECK+4.4,-.9,.02,darkM);stay(3,DECK+4.4,3,DECK+2.9,-.9,.02,darkM);mesh(boat,new THREE.TorusGeometry(.14,.04,6,12,PI*1.5),darkM,3,DECK+2.75,-.9);
  stay(.2,DECK+7.9,7.8,DECK+.5,-.9,.02,darkM);stay(.2,DECK+7.9,-5.6,DECK+3,-.9,.02,darkM);
  const flagG=new THREE.PlaneGeometry(2.2,1.4,12,4);flagG.translate(-1.1,0,0);const flagP=flagG.attributes.position,flag0=flagP.array.slice(0);mesh(boat,flagG,L(0x101014),.1,DECK+4.85,-.9);
  const sk=grp(boat,-1,DECK+4.85,-.82);mesh(sk,new THREE.SphereGeometry(.26,12,10),L(0xf0ece0,0x505050),0,.1,0);box(.24,.14,.2,L(0xf0ece0,0x505050),0,-.14,0,sk);for(const x of[-.09,.09])mesh(sk,new THREE.SphereGeometry(.065,8,6),L(0x101014),x,.1,.23);
  for(const r of[.5,-.5])box(1,.1,.04,L(0xf0ece0,0x505050),0,-.36,0,sk).rotation.z=r;
  /* 💰 짐: 황금상 · 보물 상자 · 나무 상자 · 항아리 */
  const inBoat={root:boat,B:(w,h,d,c,x,y,z,o)=>Bx(boat)(w,h,d,c,x,y,z,o),M:(g,c,x,y,z,em,op)=>mesh(boat,g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}),x,y,z),o:k.o,ticks:k.ticks,lamp:(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c,i,d);l.position.set(x,y,z);boat.add(l);return l}};
  for(const [x,z,s] of[[2.2,-1,1],[3.3,-.9,.8],[2.75,-.95,.7]]){const y=x===2.75?DECK+1:DECK;mesh(boat,new THREE.BoxGeometry(s,s*.9,s),L(0x8a6a3a,0x140c04),x,y+s*.45,z);for(const h of[.2,.7])mesh(boat,new THREE.BoxGeometry(s+.04,.08,s+.04),L(0x4a3418),x,y+s*h,z)}
  idol(inBoat,3.5,DECK,.7,1.7);
  {const wood=L(0x9a7440,0x181004),dk=L(0x5a4020);for(const [x,w,d] of[[3.5,1.5,1.3]]){for(const z of[-d/2,d/2])box(w,.45,.08,wood,x,DECK+.23,.7+z);for(const a of[-w/2,w/2])box(.08,.45,d,wood,x+a,DECK+.23,.7)}
    for(let i=0;i<30;i++)box(.3,.02,.02,L(0xd8c070,0x302408),2.9+hsh(i)*1.2,DECK+.47+hsh(i+2)*.05,.2+hsh(i+4)*1).rotation.y=hsh(i+6)*6;
    box(1.4,.08,.9,dk,4.75,DECK+.45,.75).rotation.z=-1.15}
  jar(inBoat,4.9,DECK,-.6,1.4);
  {const tarp=L(0x1a5aa8,0x04101c);const m=mesh(boat,new THREE.IcosahedronGeometry(1,1),tarp,1.75,DECK+.35,-1);m.scale.set(1.3,.75,.75);for(const x of[1.3,2.2])mesh(boat,new THREE.TorusGeometry(.75,.035,6,20),L(0xd8c890),x,DECK+.3,-1).rotation.y=PI/2}
  for(const [x,z,c] of[[-.7,1.15,0x8a2a20],[-.05,1.2,0x3a6a3a]]){cyl(.3,.85,steel(c),x,DECK+.43,z,null,14);for(const y of[.2,.62])cyl(.31,.05,darkM,x,DECK+y,z,null,14)}
  const halo=mesh(boat,new THREE.SphereGeometry(1.3,20,14),add(0xffc830,.11),3.5,DECK+1.1,.7);inBoat.lamp(3.5,DECK+2,1.6,0xffc840,.75,7);
  const glint=[];for(let i=0;i<22;i++)glint.push(mesh(boat,new THREE.OctahedronGeometry(.07),new THREE.MeshBasicMaterial({color:0xfff0a0}),0,0,0));
  /* 🏮 흔들리는 등불 */
  const lamps=[];for(const [x,y,z] of[[-2.85,DECK+2.7,.65],[6.3,DECK+1.5,0]]){const g=grp(boat,x,y,z);mesh(g,new THREE.CylinderGeometry(.015,.015,.5,4),L(0x2a2a30),0,-.25,0);mesh(g,new THREE.SphereGeometry(.2,12,10),new THREE.MeshBasicMaterial({color:0xffd060}),0,-.6,0);mesh(g,new THREE.SphereGeometry(.55,12,10),add(0xff9a30,.22),0,-.6,0);const l=new THREE.PointLight(0xffa040,1,9);l.position.y=-.6;g.add(l);lamps.push(g)}
  /* 👥 선원: 배와 함께 흔들린다 */
  const man=(i,x,z,yaw,male,age)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit:costumeOutfit('도굴·밀렵꾼',male,{noProp:true,skip:['scarf'],over:{head:[['hard',0x8a8260,1]]}})});k.o.npcs.pop();p.build();boat.add(p.g);p.g.visible=true;p.g.position.set(x,DECK,z);p.g.rotation.set(0,yaw,0);p.g.scale.setScalar(1.45);
    const flat=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)flat.push(m)});flat.forEach(m=>m.parent.remove(m));return p};
  inBoat.lamp(.5,DECK+2.6,3.6,0xfff0d8,.3,9);inBoat.lamp(-3.6,DECK+2.2,2.8,0xfff0d8,.15,7);
  const helm=man(0,-4.15,-.2,PI/2,false,31),look=man(1,5.6,.1,-PI/2+.55,true,26),haul=man(2,.6,.8,.35,true,29),duck=man(3,-1.7,.2,.3,false,24);
  mesh(boat,new THREE.BoxGeometry(.8,.6,.55),L(0x8a6a3a,0x140c04),.83,DECK+1.15,1.45).rotation.y=.35;
  /* 🚨 뒤쫓는 단속선과 탐조등 */
  const cop=grp(k.root,-18,0,-12);cop.scale.setScalar(1.35);shape([[-4,1.9],[-3.4,0],[3.2,0],[5,2.1]],2.6,L(0x6a7686,0x0a0e14),cop);mesh(cop,new THREE.BoxGeometry(3,1.5,2),L(0xd8dce4,0x20242c),-.6,2.8,0);mesh(cop,new THREE.BoxGeometry(2.6,.45,2.04),new THREE.MeshBasicMaterial({color:0xfff0b0}),-.6,3,0);
  mesh(cop,new THREE.CylinderGeometry(.07,.07,2.4,6),L(0x3a424e),-1,4.6,0);const sirens=[0xff2a2a,0x2a6aff].map((c,i)=>{const x=-1.1+i*.9;const m=mesh(cop,new THREE.SphereGeometry(.28,10,8),new THREE.MeshBasicMaterial({color:c}),x,3.75,.4),h=mesh(cop,new THREE.SphereGeometry(1.1,12,10),add(c,.3),x,3.75,.4);const l=new THREE.PointLight(c,1.4,16);l.position.set(x,4.2,1.5);cop.add(l);return{m,h,l}});
  const bg=new THREE.CylinderGeometry(.12,1.5,1,24,1,true);bg.translate(0,-.5,0);const searchA=mesh(k.root,bg,add(0xfff4c8,.13),0,0,0),searchB=mesh(k.root,bg,add(0xfff4c8,.1),0,0,0);
  const from=new THREE.Vector3(),to=new THREE.Vector3(),down=new THREE.Vector3(0,-1,0),dir=new THREE.Vector3();
  const aim=(m,x,y,z)=>{from.set(cop.position.x+.2,cop.position.y+4.2,cop.position.z);to.set(x,y,z);dir.subVectors(to,from);const d=dir.length();m.position.copy(from);m.scale.set(1,d,1);m.quaternion.setFromUnitVectors(down,dir.normalize())};
  /* 💦 뱃머리 물보라 · 배 옆 거품 · 위협 사격 물기둥 */
  const dropG=new THREE.SphereGeometry(.09,6,5),dropM=new THREE.MeshBasicMaterial({color:0xd8f0fa,transparent:true,opacity:.75,depthWrite:false});
  const spray=[];for(let i=0;i<150;i++)spray.push(mesh(k.root,dropG,dropM));
  const churn=[];for(let i=0;i<90;i++)churn.push(mesh(k.root,dropG,dropM));
  const geyser=[[-7,4.5],[9,-6],[-2.5,-8]].map(([x,z],i)=>{const g=grp(k.root,x,0,z),d=[];for(let j=0;j<40;j++)d.push(mesh(g,dropG,dropM));return{d,ph:i/3}});
  /* 🌧 비 */
  const N_R=520,rg=new THREE.BufferGeometry(),ra=new Float32Array(N_R*6);rg.setAttribute('position',new THREE.BufferAttribute(ra,3));const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x9ac0e8,transparent:true,opacity:.45}));rain.frustumCulled=false;k.root.add(rain);
  /* ☁️ 먹구름과 ⚡ 번개 */
  const cm=L(0x1a2234,0x060a14);cm.fog=false;const clouds=[];for(let i=0;i<46;i++){const m=mesh(k.root,new THREE.IcosahedronGeometry(3+(i%5)*.8,1),cm,-42+((i*.7548)%1)*84,15+((i*.5698)%1)*7,-36-(i%4)*2);m.scale.set(1.8,.55,1);clouds.push(m)}
  const bolts=[[-13,-30],[9,-32],[17,-28]].map(([x,z],b)=>{const g=grp(k.root,x,0,z);let px=0,py=17;const seg=(x0,y0,x1,y1,w)=>{const dx=x1-x0,dy=y1-y0,m=mesh(g,new THREE.BoxGeometry(w,Math.hypot(dx,dy),w),new THREE.MeshBasicMaterial({color:0xf4faff,fog:false}),(x0+x1)/2,(y0+y1)/2,0);m.rotation.z=Math.atan2(-dx,dy)};
    for(let i=0;i<9;i++){const nx=px+((((i+b*3)*.7548)%1)-.5)*3.4,ny=py-1.9;seg(px,py,nx,ny,.22-i*.015);if(i===3||i===5)seg(nx,ny,nx+(i===3?2.6:-2.2),ny-3,.08);px=nx;py=ny}g.visible=false;return g});
  const flash=new THREE.DirectionalLight(0xbfd8ff,0);flash.position.set(-8,18,-10);k.root.add(flash);
  k.ticks.push(T=>{
    for(let i=0;i<sp.count;i++){const x=sp.getX(i),z=sp.getZ(i)-10,y=wave(x,z,T);sp.setY(i,y);
      const h=Math.max(0,Math.min(1,(y+.6)/1.9));tc.copy(deep).lerp(mid,h);if(y>1.05)tc.lerp(foam,Math.min(1,(y-1.05)*2.6));
      const near=Math.abs(x-.6)<8.6&&Math.abs(z)<3.3?1-Math.abs(z)/3.3:0;if(near>0)tc.lerp(foam,near*.35*(.5+.5*Math.sin(x*3-T*9)));col[i*3]=tc.r;col[i*3+1]=tc.g;col[i*3+2]=tc.b}
    sp.needsUpdate=true;sg.attributes.color.needsUpdate=true;sg.computeVertexNormals();
    const bow=wave(6,0,T),stern=wave(-5,0,T);boat.position.y=(bow+stern)*.28-.05+Math.sin(T*1.7)*.12;boat.rotation.z=(bow-stern)*.045+.03;boat.rotation.x=Math.sin(T*1.3)*.055;
    for(let i=0;i<flagP.count;i++){const x=flag0[i*3];flagP.setZ(i,Math.sin(x*4+T*11)*.22*(-x/2.2))}flagP.needsUpdate=true;sk.position.z=-.82+Math.sin(-3.6+T*11)*.09;
    radar.rotation.y=T*2.4;navs.forEach((m,i)=>m.visible=(T*1.2+i*.5)%1<.7);
    smoke.forEach((m,i)=>{const q=(T*.45+i/14)%1;m.position.set(-5.2-q*3.5+Math.sin(T*2+i)*.2,DECK+4.3+q*2.2,-1.1);m.scale.setScalar(.4+q*1.8);m.material.opacity=.4*(1-q)});
    wr.rotation.z=Math.sin(T*1.9)*.8;
    helm.arms.forEach((a,i)=>a.rotation.set(-1.15+Math.sin(T*1.9+i*PI)*.2,0,0));
    look.arms[0].rotation.set(0,0,-.2);look.arms[1].rotation.set(-1.6+Math.sin(T*5)*.12,0,.15);
    haul.arms.forEach(a=>a.rotation.set(-1.2,0,0));
    duck.arms[0].rotation.set(0,0,-.25);duck.arms[1].rotation.set(-.3,0,2.4+Math.sin(T*6)*.3);
    lamps.forEach((g,i)=>g.rotation.z=Math.sin(T*2.2+i*2)*.4-boat.rotation.z);
    halo.scale.setScalar(.9+Math.sin(T*3)*.12);
    glint.forEach((m,i)=>{const q=(T*.6+hsh(i))%1,an=hsh(i+9)*6.28;m.position.set(3.5+Math.cos(an)*(.3+hsh(i+3)*.8),DECK+.3+q*2.2,.7+Math.sin(an)*.6);m.scale.setScalar(Math.sin(q*PI)*(1+hsh(i+5)));m.rotation.y=T*5+i});
    cop.position.set(-17.5+Math.sin(T*.4)*1.5,wave(-16,-11,T)*.7,-11);cop.rotation.z=Math.sin(T*1.5)*.05;
    sirens.forEach((s,i)=>{const on=Math.sin(T*9+i*PI)>0;s.h.visible=on;s.l.intensity=on?1.6:0;s.m.scale.setScalar(on?1.3:.9)});
    aim(searchA,Math.sin(T*.8)*4,2.5,0);aim(searchB,6+Math.sin(T*.6+2)*7,0,-2);
    spray.forEach((m,i)=>{const q=(T*1.1+hsh(i))%1,sd=i%2?1:-1,sx=hsh(i+1),vz=sd*(1.2+hsh(i+2)*2.6),vy=3+hsh(i+3)*3.6;m.position.set(6.9-q*(1+sx*4.5),boat.position.y+.6+vy*q-6.5*q*q,sd*.9+vz*q);m.scale.setScalar((1-q)*(1+hsh(i+4)*1.8));m.visible=m.position.y>-.2});
    churn.forEach((m,i)=>{const q=(T*.55+hsh(i+50))%1,x=-5.6-q*13+hsh(i)*1.5,z=(hsh(i+7)-.5)*(2+q*7);m.position.set(x,wave(x,z,T)+.08,z);m.scale.set((1-q)*3,(1-q)*1.2,(1-q)*3)});
    geyser.forEach(g=>{const q=(T*.33+g.ph)%1;g.d.forEach((m,j)=>{const u=q*3.2,v=5+hsh(j+2)*6,an=hsh(j)*6.28,r=hsh(j+1)*1.1;m.position.set(Math.cos(an)*r*u,v*u-4.6*u*u,Math.sin(an)*r*u);m.scale.setScalar(.6+hsh(j+4)*.8);m.visible=u<1.3&&m.position.y>0})});
    for(let i=0;i<N_R;i++){const q=(T*1.5+hsh(i))%1,x=-20+hsh(i+1)*40-q*3.5,y=18*(1-q),z=-14+hsh(i+2)*26;ra.set([x,y,z,x+.16,y+.75,z],i*6)}rg.attributes.position.needsUpdate=true;
    const c=(T*.5)%1,n=Math.floor(T*.5)%3,on=c<.05||(c>.09&&c<.13);bolts.forEach((g,i)=>g.visible=on&&i===n);flash.intensity=on?1.5:0;cm.emissive.setHex(on?0x4a5a84:0x060a14);
  });
  GFIN(k);
};

/* ── 교주 "당신 차례" (표지 전용): 바닥에 누워 올려다보는 눈높이 ── */
COVER_BUILD.cult_eye=function(){
  const PI=Math.PI;
  const k=GK('cv_cult_eye',34,26,18,0x120406,0x0c0204,0x1c060a,'tile',{pos:[0,.8,6.5],look:[0,4.6,-3]},{hemi:.2,sun:.03},0x050102,{x:0,y:3,z:-4,yaw:0});const{B}=k;k.ticks=[];
  const L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c});
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  /* 👁 뒷벽의 거대한 눈 (눈동자가 따라 움직인다) */
  const st={t:0};
  canvasPlane(17,11.5,960,650,(c,w,h)=>{const T=st.t,cx=w/2,cy=h/2;c.clearRect(0,0,w,h);
    const g=c.createRadialGradient(cx,cy,40,cx,cy,w*.5);g.addColorStop(0,'rgba(150,10,24,.85)');g.addColorStop(1,'rgba(20,0,4,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(230,40,50,.55)';for(let i=0;i<48;i++){const a=i/48*PI*2+T*.05,r=230+((i%3)*34)+Math.sin(T*2+i)*10;c.lineWidth=i%2?3:7;c.beginPath();c.moveTo(cx+Math.cos(a)*205,cy+Math.sin(a)*205);c.lineTo(cx+Math.cos(a)*(r+70),cy+Math.sin(a)*(r+70));c.stroke()}
    const almond=()=>{c.beginPath();c.moveTo(60,cy);c.quadraticCurveTo(cx,cy-300,w-60,cy);c.quadraticCurveTo(cx,cy+300,60,cy);c.closePath()};
    c.save();almond();c.fillStyle='#d8b8a8';c.fill();c.clip();
    c.strokeStyle='rgba(150,10,20,.6)';c.lineWidth=2.5;for(let i=0;i<34;i++){const a=i/34*PI*2;let x=cx+Math.cos(a)*400,y=cy+Math.sin(a)*170;c.beginPath();c.moveTo(x,y);for(let j=1;j<6;j++){const q=1-j*.12;c.lineTo(cx+Math.cos(a)*400*q+(hsh(i*7+j)-.5)*46,cy+Math.sin(a)*170*q+(hsh(i*11+j)-.5)*40)}c.stroke()}
    const ix=cx+Math.sin(T*.55)*60,iy=cy+34+Math.sin(T*.37)*18,ir=132;const ig=c.createRadialGradient(ix,iy,10,ix,iy,ir);ig.addColorStop(0,'#ff6a20');ig.addColorStop(.55,'#c8101c');ig.addColorStop(1,'#3a0006');c.fillStyle=ig;c.beginPath();c.arc(ix,iy,ir,0,PI*2);c.fill();
    c.fillStyle='#050001';c.beginPath();c.ellipse(ix,iy,22+Math.sin(T*1.6)*9,104,0,0,PI*2);c.fill();c.fillStyle='rgba(255,240,230,.85)';c.beginPath();c.arc(ix-46,iy-52,17,0,PI*2);c.fill();
    c.restore();c.strokeStyle='#1a0004';c.lineWidth=22;almond();c.stroke();c.strokeStyle='#e8303a';c.lineWidth=5;almond();c.stroke()},k.root,0,10,-12.6);
  const eye=CPS[CPS.length-1];
  k.root.children[k.root.children.length-1].traverse(m=>{if(m.material){m.material.transparent=true;m.material.fog=false}});
  /* 🩸 바닥의 붉은 원 · 제단 계단 */
  for(const r of[3.2,5.4,7.6]){const m=mesh(k.root,new THREE.RingGeometry(r,r+.14,64),flat(0x8a0a14),0,.03,0);m.rotation.x=-PI/2}
  [[9,1,4.4,-4.3],[7,1,3.4,-4.6],[5,1,2.4,-4.9]].forEach(([w,h,d,z],i)=>{B(w,h,d,i%2?0x241014:0x1a0a0e,0,i+.5,z);B(w+.1,.08,d+.1,0x7a0a16,0,i+1.02,z,{ns:true})});
  /* 🕴 사람 만들기: 긴 옷자락까지 붙인다 */
  const person=(x,y,z,yaw,sc,male,age,robe,trim)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit:GKOUT(robe,robe,{jacket:robe,shoe:0x0a0406})});k.o.npcs.pop();p.build();k.root.add(p.g);p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.order='YXZ';p.g.rotation.set(0,yaw,0);p.g.scale.setScalar(sc);
    const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m));
    mesh(p.g,new THREE.CylinderGeometry(.26,.46,.95,20,1,true),L(robe),0,.48,0);mesh(p.g,new THREE.TorusGeometry(.455,.022,6,24),L(trim,0x100400),0,.03,0).rotation.x=PI/2;return p};
  /* 👑 교주: 흰 제의 · 금띠 · 가짜 후광 */
  const boss=person(0,3,-3.8,0,2.75,true,36,0xf2eee4,0xd8a830);
  {const gold=L(0xe8b838,0x3a2400);for(const x of[-.12,.12])mesh(boss.g,new THREE.BoxGeometry(.09,1.25,.03),gold,x,.72,.4).rotation.x=-.12;mesh(boss.g,new THREE.TorusGeometry(.2,.04,8,24),gold,0,1.3,.02).rotation.x=PI/2}
  const halo=new THREE.Group();k.root.add(halo);halo.position.set(0,7.75,-5);mesh(halo,new THREE.TorusGeometry(1.25,.06,8,48),flat(0xc89838));for(let i=0;i<20;i++){const a=i/20*PI*2,m=mesh(halo,new THREE.ConeGeometry(.06,i%2?.28:.5,6),flat(0xb88828),Math.cos(a)*(i%2?1.42:1.52),Math.sin(a)*(i%2?1.42:1.52),0);m.rotation.z=a-PI/2}
  mesh(halo,new THREE.CircleGeometry(2.3,40),add(0xff9a20,.05),0,0,-.05);
  /* 🎭 가면 쓴 신도: 모두 보는 사람을 내려다본다 */
  const robes=[0x4a060e,0x35040a,0x56080f];
  const cultist=(x,z,sc,i,lean)=>{const p=person(x,0,z,Math.atan2(-x,6.5-z),sc,i%2===0,24+i*3,robes[i%3],0x8a6a20),h=p.head,rm=L(robes[i%3]);
    const hood=mesh(h,new THREE.SphereGeometry(.47,22,16,PI/2+.95,PI*2-1.9,0,PI*.74),rm,0,.4,-.02);hood.scale.set(1,1.12,1.06);const tip=mesh(h,new THREE.ConeGeometry(.24,.5,14),rm,0,.98,-.14);tip.rotation.x=-.55;
    const mask=mesh(h,new THREE.SphereGeometry(.34,24,18),L(0xf4ece0,0x2a2420),0,.35,.17);mask.scale.set(.94,1.14,.66);
    for(const s of[-1,1]){const e=mesh(h,new THREE.SphereGeometry(.07,10,8),flat(0x060002),s*.12,.43,.385);e.scale.set(1.25,.72,.4);e.rotation.z=s*.28;mesh(h,new THREE.SphereGeometry(.014,6,5),flat(0xff2a2a),s*.12,.43,.418)}
    const sm=mesh(h,new THREE.TorusGeometry(.15,.019,6,20,PI*.82),flat(0x6a0008),0,.32,.39);sm.rotation.z=PI*1.09;
    return{p,lean,side:x<0?1:-1,i}};
  const flock=[[-2.75,3.6,1.3,.34],[2.8,3.5,1.3,.34],[-3.5,1.5,1.45,.24],[3.55,1.3,1.45,.24],[-5.3,.2,1.55,.16],[5.4,0,1.55,.16],[-4.5,-2.2,1.5,.1],[4.6,-2.4,1.5,.1],[-6.9,-2.6,1.6,.08],[7,-2.8,1.6,.08],[-8.6,-.6,1.6,.1],[8.7,-.8,1.6,.1],[-6.2,-5.4,1.6,.04],[6.3,-5.6,1.6,.04],[-9,-6,1.7,.03],[9.1,-6.2,1.7,.03]].map(([x,z,s,l],i)=>cultist(x,z,s,i,l));
  /* 🕯 촛불 */
  const flames=[];const candle=(x,z,y,h)=>{mesh(k.root,new THREE.CylinderGeometry(.07,.08,h,10),L(0xe8d8c0,0x1a1008),x,y+h/2,z);const f=mesh(k.root,new THREE.SphereGeometry(.05,8,8),flat(0xffb040),x,y+h+.1,z),g=mesh(k.root,new THREE.SphereGeometry(.13,10,8),add(0xff6a10,.12),x,y+h+.1,z);flames.push({f,g})};
  for(let i=0;i<12;i++){const a=i/11*PI,r=7.9+(i%2)*.7;candle(Math.cos(a)*r,-1.5-Math.sin(a)*r*.75,0,.3+hsh(i)*.8)}
  for(let t=0;t<3;t++)for(const s of[-1,1])for(let i=0;i<2;i++)candle(s*(4.2-t-i*.5),-2.35-t*.55,t+1.04,.2+hsh(t*5+i+s)*.45);
  for(const [x,z] of[[-1.9,3.4],[2,3.2],[-2.6,1.4],[2.5,1.7],[-1.5,-.9],[1.6,-1]])candle(x,z,0,.22+hsh(x*9)*.3);
  /* ⛓ 사슬 · 흩날리는 재 */
  const chains=[-9,-6.4,6.4,9].map((x,i)=>{const g=new THREE.Group();g.position.set(x,17,-5-(i%2)*2);k.root.add(g);for(let j=0;j<18;j++){const m=mesh(g,new THREE.TorusGeometry(.18,.045,6,12),L(0x3a3238),0,-j*.3,0);m.rotation.y=(j%2)*PI/2}mesh(g,new THREE.TorusGeometry(.3,.06,6,14,PI*1.4),L(0x4a3a3a),0,-5.6,0);return g});
  const ash=[];for(let i=0;i<30;i++)ash.push(mesh(k.root,new THREE.PlaneGeometry(.05,.05),flat([0xff6a20,0xffb040,0x8a1018][i%3]),0,0,0));
  const fog=[];for(let i=0;i<14;i++)fog.push(mesh(k.root,new THREE.SphereGeometry(1.4,12,8),new THREE.MeshBasicMaterial({color:0x5a0a12,transparent:true,opacity:.1,depthWrite:false}),0,0,0));
  const under=k.lamp(0,3.3,-2.4,0xff2a20,1.3,11),cl=k.lamp(0,.5,3,0xff9a48,.8,9),bl=k.lamp(0,8.5,-2,0xffe0b0,.55,9);k.lamp(-7,4,0,0xc80a1a,1,12);k.lamp(7,4,0,0xc80a1a,1,12);
  let next=0;
  k.ticks.push(T=>{st.t=T;if(T>=next){eye.run();next=T+.09}
    /* 8초마다 모두 함께 고개를 갸웃 */
    const c=T%8,tilt=c<2.6?0:c<3.1?(c-2.6)*2:c<6?1:c<6.5?(6.5-c)*2:0,sn=tilt*tilt*(3-2*tilt);
    flock.forEach(f=>{const p=f.p;p.g.rotation.x=f.lean+Math.sin(T*.8+f.i*.2)*.015;p.head.rotation.set(.12,0,sn*.48);p.arms.forEach((a,i)=>a.rotation.set(-.75,0,(i?1:-1)*-.3));p.legs.forEach(l=>l.rotation.set(0,0,0))});
    boss.g.rotation.x=.1+Math.sin(T*.7)*.03;boss.head.rotation.set(.26,0,Math.sin(T*.5)*.1);
    boss.arms[0].rotation.set(-.3,0,-1.95-Math.sin(T*.9)*.1);boss.arms[1].rotation.set(-1.15+Math.sin(T*.9)*.06,0,.42);
    halo.rotation.z=T*.18;
    under.intensity=1.1+.5*Math.pow(Math.abs(Math.sin(T*1.3)),6)+Math.sin(T*17)*.06;cl.intensity=.75+Math.sin(T*11)*.08+Math.sin(T*23)*.05;
    flames.forEach((f,i)=>{const s=.85+Math.sin(T*13+i*2.1)*.18;f.f.scale.set(s*.8,s*1.35,s*.8);f.g.scale.setScalar(s)});
    chains.forEach((g,i)=>g.rotation.z=Math.sin(T*.8+i*1.7)*.05);
    ash.forEach((m,i)=>{const q=(T*.06+hsh(i))%1;m.position.set(-11+hsh(i+1)*22+Math.sin(T*.9+i)*.4,q*14,-9+hsh(i+2)*14);m.rotation.set(T*2+i,T+i,0)});
    fog.forEach((m,i)=>{m.position.set(-10+i*1.55+Math.sin(T*.3+i)*.8,.1,-6+(i%4)*1.6);m.scale.set(1.6,.3,1.2)});
  });
  GFIN(k);
};

/* ── 수술실의 한순간 (표지 전용): 멈춘 심장이 다시 뛴다 ── */
COVER_BUILD.surgery_beat=function(){
  const PI=Math.PI;
  const k=GK('cv_surgery_beat',30,24,14,0x0e2a30,0x0a2026,0x14343a,'tile',{pos:[0,4.4,9.2],look:[0,3.1,-1]},{hemi:.3,sun:.06},0x02090c,{x:0,y:0,z:4,yaw:PI});const{B}=k;k.ticks=[];
  const L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c});
  const box=(p,w,h,d,m,x,y,z)=>mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,r,h,m,x,y,z,n)=>mesh(p,new THREE.CylinderGeometry(r,r,h,n||16),m,x,y,z),sph=(p,r,m,x,y,z)=>mesh(p,new THREE.SphereGeometry(r,18,14),m,x,y,z);
  const steel=new THREE.MeshPhongMaterial({color:0xaab8c0,shininess:90,specular:0x8899aa}),dark=L(0x1a2a30),drape=L(0x1f7a72,0x03100e),drape2=L(0x2a9088,0x041412),white=L(0xe8f0f0,0x101818);
  /* 📈 큰 심전도 화면: ph 0~3 약해짐 · 3~5 멈춤 · 5 충격 · 5.3~ 다시 뜀 */
  const st={ph:0,t:0};
  const beatAt=u=>u<.08?0:u<.14?-.12*Math.sin((u-.08)/.06*PI):u<.18?0:u<.21?(u-.18)/.03:u<.26?1-(u-.21)/.05*1.45:u<.3?-.45+(u-.26)/.04*.45:u<.42?0:u<.56?.24*Math.sin((u-.42)/.14*PI):0;
  const ampAt=ph=>ph<3?Math.max(.12,.75-ph*.22):ph<5.35?0:1;
  canvasPlane(10.6,3.7,1060,370,(c,w,h)=>{const ph=st.ph,flatline=ph>=3&&ph<5.35,good=ph>=5.35,col=flatline?'#ff3a3a':good?'#4dffa0':'#ffd24a';
    c.fillStyle='#03100f';c.fillRect(0,0,w,h);c.strokeStyle='rgba(70,180,170,.16)';c.lineWidth=1;for(let x=0;x<w;x+=34){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=34){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
    const W=800,mid=h*.6,amp=h*.42,head=(st.t*260)%W;
    c.shadowColor=col;c.shadowBlur=18;c.strokeStyle=col;c.lineWidth=6;c.lineJoin='round';c.beginPath();let pen=false;
    for(let x=0;x<=W;x+=3){const gap=(x-head+W)%W;if(gap<46){pen=false;continue}const age=((head-x+W)%W)/260,p=(((ph-age)%10)+10)%10,tt=st.t-age,v=beatAt((tt*(p<3?1.05-p*.18:1.35))%1)*ampAt(p)+(p>=3&&p<5?Math.sin(x*.21)*.012:0),y=mid-v*amp;pen?c.lineTo(x+10,y):c.moveTo(x+10,y);pen=true}c.stroke();
    c.fillStyle='#fff';c.beginPath();c.arc(head+10,mid-beatAt((st.t*1.35)%1)*ampAt(ph)*amp,7,0,PI*2);c.fill();
    c.fillStyle=col;c.textAlign='center';c.font='bold 34px sans-serif';c.fillText('♥ HR',935,90);c.font='bold 118px sans-serif';c.fillText(String(flatline?0:good?Math.round(76+Math.sin(st.t*2)*2):Math.round(52-ph*9)),935,215);
    c.shadowBlur=0;c.fillStyle='rgba(120,220,240,.85)';c.font='bold 30px sans-serif';c.fillText('SpO₂ '+(flatline?'--':good?'98':'81'),935,300);
    c.strokeStyle=flatline&&(st.t*3)%1<.5?'#ff3a3a':'#2a5a5e';c.lineWidth=14;c.strokeRect(0,0,w,h)},k.root,0,4.05,-5.9);
  const mon=CPS[CPS.length-1];box(k.root,11,4.1,.2,L(0x22343a),0,4.05,-6.06);
  /* 🛏 수술대 · 환자 (초록 수술포, 산소마스크) */
  const TOP=1.32;cyl(k.root,.45,1.1,steel,0,.55,0);box(k.root,1.8,.14,1,dark,0,.07,0);box(k.root,4.9,.2,1.35,steel,0,TOP-.1,0);box(k.root,4.7,.12,1.25,white,0,TOP+.06,0);
  const body=new THREE.Group();k.root.add(body);
  {const roll=(r,len,x,y,sz)=>{const m=mesh(body,new THREE.CylinderGeometry(r,r*.82,len,22),drape,x,y,0);m.rotation.z=PI/2;m.scale.z=sz||1.35;sph(body,r,drape,x-len/2,y,0).scale.set(.7,1,sz||1.35)};
    roll(.34,1.5,-.55,TOP+.36,1.45);roll(.27,1.9,1.05,TOP+.32,1.5);sph(body,.2,drape,2.05,TOP+.36,0);
    box(body,3.9,.06,1.55,drape2,.35,TOP+.13,0);for(const z of[-.78,.78])box(body,3.9,.6,.04,drape,.35,TOP-.14,z);
    const skin=L(0xf0c4a0,0x1c0e06);box(body,.6,.14,.8,white,-1.95,TOP+.17,0);sph(body,.3,skin,-1.85,TOP+.45,0).scale.set(1.08,.92,.95);
    sph(body,.32,L(0x3a78b0,0x04101c),-2.02,TOP+.49,0).scale.set(.9,.95,1);sph(body,.07,skin,-1.8,TOP+.76,0).scale.set(.8,1.2,.8);sph(body,.09,skin,-1.9,TOP+.46,.29).scale.set(.8,1,.5);box(body,.035,.13,.03,flat(0x3a2418),-1.76,TOP+.6,.25).rotation.z=.12;box(body,.16,.26,.34,white,-1.62,TOP+.3,0);
    sph(body,.14,new THREE.MeshPhongMaterial({color:0xbfeaf4,transparent:true,opacity:.6,shininess:100}),-1.65,TOP+.66,0).scale.set(1,.8,1.05)}
  /* 🩺 수술복 의료진: 모자 · 마스크 */
  const staff=(x,z,yaw,male,age,c,cap,sc)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit:GKOUT(c,c,{jacket:c,shoe:0xe8f0f0})});k.o.npcs.pop();p.build();k.root.add(p.g);p.g.visible=true;p.g.position.set(x,0,z);p.g.rotation.order='YXZ';p.g.rotation.y=yaw;p.g.scale.setScalar(sc||1.62);
    const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m));const h=p.head;
    const cm=L(cap,0x06121a),cp=mesh(h,new THREE.SphereGeometry(.45,22,14,0,PI*2,0,PI*.36),cm,0,.43,-.02);cp.scale.set(1.03,1.08,1.06);
    const mk=mesh(h,new THREE.SphereGeometry(.335,20,12,PI/2-1.05,2.1,PI*.53,PI*.34),L(0xd4eef2,0x16282c),0,.37,.05);mk.scale.set(1.04,1,1.1);
    for(const s of[-1,1]){const t=box(h,.02,.025,.34,white,s*.355,.33,.13);t.rotation.x=-.18}
    return p};
  const lead=staff(.15,-1.15,0,true,42,0x1d6f9a,0x14587c,1.72),assist=staff(1.95,-1.25,-.35,false,31,0x2a8a82,0x1f6a64),
    anes=staff(-2.55,-.95,.75,false,35,0x3a6aa0,0x2a4a78),nurse=staff(3.25,.35,-PI/2+.25,false,27,0x2a8a82,0xd86a8a),res=staff(-3.45,.75,PI/2-.2,true,29,0x1d6f9a,0x14587c);
  /* 제세동 패들 (집도의 손에) */
  const pads=lead.arms.map(a=>{const g=new THREE.Group();a.add(g);g.position.set(0,-.66,0);box(g,.2,.14,.26,L(0xe8a020,0x302000),0,0,0);box(g,.22,.04,.3,steel,0,-.09,0);return g});
  /* 💡 수술등 두 개 */
  const beams=[];for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*4.5,4.75,.2);k.root.add(g);g.lookAt(0,TOP,0);
    cyl(g,.95,.24,steel,0,0,0,28).rotation.x=PI/2;cyl(g,.82,.04,flat(0xfff6dc),0,0,.14,28).rotation.x=PI/2;
    for(let i=0;i<7;i++){const a=i/6*PI*2,r=i<6?.52:0;sph(g,.17,flat(0xffffff),Math.cos(a)*r,Math.sin(a)*r,.16).scale.z=.35}
    const len=4.6,cone=mesh(g,new THREE.CylinderGeometry(1.5,.75,len,28,1,true),add(0xfff0c8,.04),0,0,len/2);cone.rotation.x=PI/2;beams.push(cone);
    box(k.root,.12,4.4,.12,steel,s*4.85,7.2,-.1).rotation.z=s*.14}
  /* 기계 · 수액 · 기구대 */
  {const g=new THREE.Group();g.position.set(-4.6,0,-2.2);g.rotation.y=.4;k.root.add(g);box(g,1.3,2.2,.9,L(0xcfdde0,0x0a1214),0,1.1,0);box(g,1,.6,.04,flat(0x0a3a3a),0,1.75,.46);var bars=[0,1,2,3].map(i=>box(g,.14,.3,.05,flat(0x50f0c0),-.3+i*.2,1.72,.49));cyl(g,.34,.9,new THREE.MeshPhongMaterial({color:0x9adce8,transparent:true,opacity:.35}),0,2.7,0);var bellow=cyl(g,.27,.6,L(0x2a5a8a),0,2.6,0)}
  {const g=new THREE.Group();g.position.set(-4.1,0,.3);k.root.add(g);cyl(g,.035,3.7,steel,0,1.85,0,8);box(g,.8,.05,.05,steel,0,3.7,0);for(const x of[-.3,.3]){box(g,.34,.5,.14,new THREE.MeshPhongMaterial({color:x<0?0xd8f0ff:0xc8303a,transparent:true,opacity:.75}),x,3.3,0);cyl(g,.012,1.4,white,x,2.35,0,6)}var drop=sph(g,.04,flat(0xbfe8ff),-.3,3,0)}
  {const g=new THREE.Group();g.position.set(4.3,0,1.5);g.rotation.y=-.5;k.root.add(g);cyl(g,.06,1.25,steel,0,.62,0,8);box(g,1.7,.08,1,steel,0,1.28,0);for(let i=0;i<7;i++){box(g,.07,.04,.6,steel,-.66+i*.22,1.35,0).rotation.y=(i%3-1)*.12;if(i%2)mesh(g,new THREE.TorusGeometry(.07,.02,6,14),steel,-.66+i*.22,1.36,.32).rotation.x=PI/2}}
  /* 바닥 빛 · 충격 섬광 · 전기 · 되살아날 때 빛가루 */
  const pool=mesh(k.root,new THREE.CircleGeometry(5,48),add(0x6ad8d0,.07),0,.03,.3);pool.rotation.x=-PI/2;
  const gc=document.createElement('canvas');gc.width=gc.height=128;{const c=gc.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(190,232,255,.6)');g.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
  const flash=mesh(k.root,new THREE.PlaneGeometry(3,2.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}),-.2,TOP+.75,.9);
  const arcs=[];for(let i=0;i<14;i++)arcs.push(box(k.root,.035,.34,.035,flat(0xdaf4ff),0,0,0));
  const motes=[];for(let i=0;i<60;i++)motes.push(mesh(k.root,new THREE.OctahedronGeometry(.035),add(0x8affc8,.8),0,0,0));
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const top=k.lamp(0,4.6,.8,0xfff2d8,1,11),front=k.lamp(0,3.2,4.5,0xbfe0ff,.45,12),red=k.lamp(0,5,-2,0xff2020,0,16),blue=k.lamp(0,2.8,.6,0xaad8ff,0,12),green=k.lamp(0,4,-3.5,0x40ffa0,0,12);
  let t0=null,next=0;
  const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)};
  k.ticks.push(T=>{if(t0==null)t0=T;const ph=(T-t0+1)%10;st.ph=ph;st.t=T;if(T>=next){mon.run();next=T+.045}
    const stop=ph>=3&&ph<5,shock=ph>=5&&ph<5.45,back=ph>=5.45;
    const up=ease((ph-3)/.8)*(1-ease((ph-6.2)/.8)),press=ph>=4.75&&ph<5.5?1:0;
    lead.arms.forEach((a,i)=>a.rotation.set(-.85-up*.75+press*.55,0,(i?1:-1)*(.02+up*.1-press*.06)));
    pads.forEach(p=>p.visible=up>.05);
    lead.g.rotation.x=.08+press*.14;lead.head.rotation.set(back&&ph>6.4?-.08:.22,0,0);
    body.position.y=shock?Math.sin((ph-5)/.45*PI)*.16:0;
    anes.arms.forEach((a,i)=>a.rotation.set(-1.05+Math.sin(T*(stop?7:2.4)+i)*.07,0,0));anes.head.rotation.set(.2,stop?.5:0,0);
    assist.arms.forEach((a,i)=>a.rotation.set(stop||shock?-.35:-.9+Math.sin(T*3+i*2)*.1,0,(i?-1:1)*(stop?.25:0)));assist.head.rotation.set(stop?-.25:.2,stop?.45:0,0);
    nurse.arms[0].rotation.set(-1.2,0,0);nurse.arms[1].rotation.set(back&&ph>6.6?-2.6:-.5,0,back&&ph>6.6?.3:0);nurse.head.rotation.set(stop?-.2:.15,0,0);
    res.arms.forEach((a,i)=>a.rotation.set(-.6+(back?0:Math.sin(T*4+i*PI)*.12),0,0));res.head.rotation.set(stop?-.2:.18,0,0);
    flash.material.opacity=shock?.85*(1-(ph-5)/.45):0;flash.visible=shock;flash.scale.setScalar(.6+(shock?(ph-5)*3:0));
    arcs.forEach((m,i)=>{m.visible=ph>=5&&ph<5.3;if(m.visible){m.position.set(-.4+hsh(i+Math.floor(T*30))*1.3,TOP+.6+hsh(i*3+Math.floor(T*30))*.5,-.4+hsh(i*7+Math.floor(T*30))*.9);m.rotation.set(hsh(i+T)*3,0,hsh(i*2+T)*3)}});
    blue.intensity=shock?2*(1-(ph-5)/.45):0;
    red.intensity=stop?.5+1.1*Math.max(0,Math.sin(T*9)):0;
    green.intensity=back?.9*ease((ph-5.45)/.6)*(1-ease((ph-9)/1)):0;
    top.intensity=stop?.55:1;beams.forEach(b=>b.material.opacity=stop?.02:.04);
    motes.forEach((m,i)=>{const q=back?(ph-5.45)/4.5:0,u=q*1.4-hsh(i)*.4;m.visible=back&&u>0&&u<1;m.position.set(-2+hsh(i+1)*4+Math.sin(T*2+i)*.12,TOP+.5+u*3.2,-.7+hsh(i+2)*1.4);m.scale.setScalar(Math.sin(Math.max(0,Math.min(1,u))*PI)*1.3)});
    pool.material.opacity=shock?.25:.07;
    bellow.scale.y=.55+.45*Math.abs(Math.sin(T*1.4));bellow.position.y=2.3+bellow.scale.y*.3;bars.forEach((b,i)=>b.scale.y=stop?.2:.5+Math.abs(Math.sin(T*3+i*1.3)));
    drop.position.y=3-((T*1.3)%1)*.9;
  });
  GFIN(k);
};

/* ── 불을 끄는 소방관 (표지 전용): 물줄기가 훑는 창문의 불이 잦아든다 ── */
COVER_BUILD.fire_rescue=function(){
  const PI=Math.PI;
  const k=GK('cv_fire_rescue',44,30,24,0x07080e,0x07080e,0x14141a,'concrete',{pos:[0,2.7,11.5],look:[0,4.3,-5]},{hemi:.26,sun:.05},0x05060c,{x:0,y:0,z:5,yaw:PI});const{B}=k;k.ticks=[];
  for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
  const L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c});
  const box=(p,w,h,d,m,x,y,z)=>mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,r,h,m,x,y,z,n)=>mesh(p,new THREE.CylinderGeometry(r,r,h,n||12),m,x,y,z);
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const ZB=-8;
  /* 🏢 불타는 벽돌 건물 · 옆 건물 */
  const brick=L(0x4a2620,0x0a0302),trim=L(0x8a7a6a,0x0c0806),dk=L(0x0a0608);
  box(k.root,15,12,3,brick,0,6,ZB-1.5);box(k.root,15.5,.4,3.4,trim,0,12.1,ZB-1.5);box(k.root,15.2,.25,3.1,trim,0,3.55,ZB-1.45);
  for(let r=0;r<22;r++)box(k.root,15,.03,.02,L(0x2a1410),0,.5+r*.52,ZB+.01);
  for(const s of[-1,1]){box(k.root,7,8+s,2,L(0x161a26),s*12.6,(8+s)/2,ZB-3);for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(hsh(i*7+j*3+s)>.55)box(k.root,.8,.9,.05,flat(0xffd890),s*12.6-1.8+i*1.8,1.6+j*1.8,ZB-1.98)}
  /* 창문과 불 */
  const flames=[],fire=[];
  const flame=(x,y,z,s,n,key)=>{const list=[];for(let i=0;i<n;i++){const g=new THREE.Group();g.position.set(x+(hsh(key*13+i)-.5)*s*1.3,y,z+hsh(key+i*3)*.2);k.root.add(g);
      const h=s*(.9+hsh(key*5+i)*.9);[[0xd8280a,.34,1,.75],[0xff7a10,.23,.75,.8],[0xffd24a,.12,.5,.9]].forEach(([c,r,hh,op],j)=>mesh(g,new THREE.ConeGeometry(r*s,h*hh,9,1,true),add(c,op*.75),0,h*hh/2,j*.02));list.push({g,ph:hsh(key*3+i)*9})}return list};
  const WIN=[];for(let j=0;j<3;j++)for(let i=0;i<5;i++){if(j===0&&i===2)continue;const x=-5.6+i*2.8,y=1.95+j*3.3,burn=[[0,1],[1,2],[2,2],[3,1],[4,2],[4,0],[1,1]].some(([a,b])=>a===i&&b===j);
    box(k.root,1.75,2.15,.12,trim,x,y,ZB+.04);const pane=box(k.root,1.45,1.85,.1,flat(burn?0x7a1a04:0x10141c),x,y,ZB+.09);box(k.root,.07,1.85,.04,dk,x,y,ZB+.16);box(k.root,1.45,.07,.04,dk,x,y,ZB+.16);box(k.root,2,.16,.4,trim,x,y-1.15,ZB+.18);
    if(burn){const w={x,y,pane,heat:1,f:flame(x,y-.9,ZB+.32,1.35,4,i*7+j)};w.glow=mesh(k.root,new THREE.CircleGeometry(1.7,28),add(0xff5a10,.12),x,y+.1,ZB+.2);WIN.push(w)}}
  const roof=[flame(-3.5,12.3,ZB-.4,1.7,4,91),flame(3,12.3,ZB-.6,2,5,97)];
  /* 정문 */
  box(k.root,2.6,3,.2,trim,0,1.5,ZB+.06);box(k.root,2.1,2.7,.14,flat(0x8a2004),0,1.35,ZB+.14);const door=flame(0,.05,ZB+.35,1.1,3,55);mesh(k.root,new THREE.CircleGeometry(2.2,32),add(0xff6a14,.14),0,1.5,ZB+.24);
  box(k.root,3.4,.25,.9,trim,0,3.15,ZB+.4);
  /* 🚒 소방차와 사다리차 */
  const red=L(0xc81e1e,0x1a0202),white=L(0xe8ecf0,0x141618),black=L(0x141418),steel=new THREE.MeshPhongMaterial({color:0xc8d0d8,shininess:80});
  {const g=new THREE.Group();g.position.set(8.2,0,-3.6);g.rotation.y=-.18;k.root.add(g);box(g,5,1.6,2.2,red,0,1.35,0);box(g,1.7,1.3,2.15,red,-1.5,2.7,0);box(g,1.5,.7,2.2,L(0x9ac0e0,0x101c28),-1.55,2.85,0);box(g,5.02,.16,2.24,white,0,1.7,0);
    for(const x of[-1.7,1.6])for(const z of[-1.12,1.12]){const w=cyl(g,.55,.35,black,x,.55,z,18);w.rotation.x=PI/2;cyl(g,.22,.37,steel,x,.55,z,12).rotation.x=PI/2}
    var lights=[0xff2a2a,0x2a7aff].map((c,i)=>({m:box(g,.5,.25,.5,flat(c),-1.9+i*.8,3.5,0),h:mesh(g,new THREE.SphereGeometry(.9,12,10),add(c,.22),-1.9+i*.8,3.55,0),c}));
    for(let i=0;i<3;i++)box(g,.9,.8,.06,steel,-.3+i*1.05,1.1,1.12)}
  /* 사다리: 차 지붕에서 위 창문 쪽으로 */
  const A=new THREE.Vector3(8.4,2.6,-3.7),E=new THREE.Vector3(5.2,5.5,-4.6);
  {const d=E.clone().sub(A),len=d.length(),g=new THREE.Group();g.position.copy(A);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());k.root.add(g);for(const x of[-.42,.42])box(g,.1,len,.14,steel,x,len/2,0);for(let y=.3;y<len;y+=.42)box(g,.84,.06,.08,steel,0,y,0)}
  box(k.root,1.5,.16,1.2,steel,E.x,E.y,E.z);for(const x of[-.7,.7])for(const z of[-.55,.55])box(k.root,.07,.9,.07,steel,E.x+x,E.y+.45,E.z+z);for(const z of[-.55,.55])box(k.root,1.47,.07,.07,steel,E.x,E.y+.9,E.z+z);
  /* 👨‍🚒 소방관 */
  const man=(x,y,z,yaw,sc,male,age)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit:costumeOutfit('소방관',male,{noProp:true})});k.o.npcs.pop();p.build();k.root.add(p.g);p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.order='YXZ';p.g.rotation.y=yaw;p.g.scale.setScalar(sc);
    const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m));return p};
  const lead=man(-3.55,0,1.5,1.72,1.75,true,31),back=man(-4.9,0,1.85,1.72,1.7,false,28),top=man(E.x,E.y+.1,E.z,-PI/2-.3,1.5,true,34),hero=man(1.25,0,-1.6,-.12,1.75,true,29);
  /* 구조한 아이 (담요에 싸여 품에) */
  const kid=new THREE.Group();hero.g.add(kid);kid.position.set(0,1.0,.42);{const bl=L(0xd8c890,0x141004),skin=L(0xf2c8a4,0x1c0e06);const b=mesh(kid,new THREE.SphereGeometry(.22,18,14),bl,.04,0,0);b.scale.set(1.7,.85,.9);mesh(kid,new THREE.SphereGeometry(.17,18,14),skin,-.32,.15,.02);mesh(kid,new THREE.SphereGeometry(.185,18,12,0,PI*2,0,PI*.5),L(0x2a1a10),-.33,.18,0).rotation.z=.35;for(const e of[-.38,-.27])box(kid,.035,.014,.01,flat(0x2a1a10),e,.15,.185);box(kid,.16,.1,.3,bl,.42,-.03,0)}
  /* 호스 */
  const hose=pts=>mesh(k.root,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),50,.09,8),L(0xc8b080,0x100c04),0,0,0);
  hose([[-2.9,1.85,1.4],[-3.9,1.7,1.6],[-4.7,1.55,1.85],[-5.6,.6,2.3],[-6.2,.1,2.6],[-8,.1,.5],[-9,.1,-2]]);
  const noz=cyl(k.root,.13,.55,steel,0,0,0,10);
  /* 💦 물줄기 두 개 */
  const dg=new THREE.SphereGeometry(.085,6,5),dm=new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.8,depthWrite:false});
  const stream=n=>({d:Array.from({length:n},()=>mesh(k.root,dg,dm)),from:new THREE.Vector3(),to:new THREE.Vector3(),steam:Array.from({length:14},()=>mesh(k.root,new THREE.SphereGeometry(.4,8,6),new THREE.MeshLambertMaterial({color:0xb8c4d0,emissive:0x2a3038,transparent:true,opacity:.3,depthWrite:false}),0,0,0))});
  const sA=stream(190),sB=stream(90);
  const run=(s,T,arc,sp)=>{s.d.forEach((m,i)=>{const q=(T*sp+i/s.d.length)%1,j=(hsh(i)-.5)*.34*q;m.position.lerpVectors(s.from,s.to,q);m.position.y+=Math.sin(q*PI)*arc+j;m.position.x+=(hsh(i+5)-.5)*.3*q;m.position.z+=(hsh(i+9)-.5)*.3*q;m.scale.setScalar(.7+q*.8)});
    s.steam.forEach((m,i)=>{const q=(T*.8+i/14)%1;m.position.set(s.to.x+(hsh(i+2)-.5)*1.6*(.4+q),s.to.y+q*1.9+(hsh(i+4)-.5)*.6,s.to.z+.3+hsh(i)*.4);m.scale.setScalar(.35+q*1.2);m.material.opacity=.36*(1-q)})};
  /* 연기 · 불티 · 구경 막는 띠 · 물웅덩이 */
  const smoke=Array.from({length:44},(_,i)=>mesh(k.root,new THREE.SphereGeometry(.9,10,8),new THREE.MeshLambertMaterial({color:0x2a2a32,emissive:i%3?0x0c0806:0x1c0c04,transparent:true,opacity:.3,depthWrite:false}),0,0,0));
  const ember=Array.from({length:45},(_,i)=>mesh(k.root,new THREE.PlaneGeometry(.06,.06),flat([0xff7a20,0xffb040][i%2]),0,0,0));
  for(const [x,z,r] of[[-2,.5,1.3],[2.8,1.8,1],[-.5,-3,1.8],[4.5,-.5,.9]]){const m=mesh(k.root,new THREE.CircleGeometry(r,28),add(0xff6a20,.09),x,.03,z);m.rotation.x=-PI/2;m.scale.y=.6}
  const fireL=k.lamp(0,5,-5,0xff6a18,1.7,18),fireL2=k.lamp(0,2,-6,0xff8a20,1.2,9),key=k.lamp(-2,4,5,0xbfd4ff,.85,14),key2=k.lamp(3,3,3,0xffc890,.4,9),lr=k.lamp(8,4.5,-2,0xff2020,1,10);
  const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)};
  const tmp=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);let last=null;
  k.ticks.push(T=>{const dt=last==null?.016:Math.min(.1,T-last);last=T;
    /* 아래 호스는 2·3층 창을 번갈아, 사다리 위는 오른쪽 위 창 */
    const list=WIN.filter(w=>w.x<1),ua=list.filter(w=>w.y>2),n=Math.max(1,ua.length),c=Math.max(0,T)/3.2,i=Math.floor(c)%n,mv=ease((c%1-.75)/.25),a=ua[i]||ua[0]||WIN[0],b=ua[(i+1)%n]||a;
    const tx=a.x+(b.x-a.x)*mv+Math.sin(T*5)*.3,ty=a.y+(b.y-a.y)*mv+Math.cos(T*4)*.2;
    sA.from.set(-2.4,1.95,1.32);sA.to.set(tx,ty,ZB+.5);run(sA,T,1.4,1.5);
    tmp.subVectors(sA.to,sA.from).normalize();tmp.y+=.35;tmp.normalize();noz.position.copy(sA.from).addScaledVector(tmp,-.2);noz.quaternion.setFromUnitVectors(up,tmp);
    const t2=WIN.find(w=>w.x>2&&w.x<3&&w.y>4&&w.y<6)||WIN[0];sB.from.set(E.x-.75,E.y+1.7,E.z-.2);sB.to.set(t2.x-.2+Math.sin(T*3)*.4,t2.y+Math.cos(T*2.3)*.3,ZB+.5);run(sB,T,.5,2);
    WIN.forEach(w=>{const hit=Math.min(Math.hypot(w.x-sA.to.x,w.y-sA.to.y),Math.hypot(w.x-sB.to.x,w.y-sB.to.y))<1.1;w.heat=Math.max(.12,Math.min(1,w.heat+dt*(hit?-.6:.16)));
      w.f.forEach(f=>{const s=w.heat*(.85+Math.sin(T*11+f.ph)*.17+Math.sin(T*23+f.ph*2)*.08);f.g.scale.set(.6+w.heat*.4,s,.6);f.g.rotation.z=Math.sin(T*5+f.ph)*.12});w.glow.material.opacity=.03+w.heat*.12;w.pane.material.color.setRGB(.1+w.heat*.45,.04+w.heat*.08,.02)});
    [door,...roof].forEach(list=>list.forEach(f=>{f.g.scale.y=.85+Math.sin(T*9+f.ph)*.18+Math.sin(T*19+f.ph)*.1;f.g.rotation.z=Math.sin(T*4+f.ph)*.14}));
    smoke.forEach((m,i)=>{const q=(T*.055+hsh(i))%1,x=(i%2?-3.5:3)+(hsh(i+1)-.5)*7;m.position.set(x+q*4*(hsh(i+3)-.2),10.5+q*9,ZB-1+hsh(i+2)*1.6);m.scale.setScalar(.5+q*2.2);m.material.opacity=.4*Math.sin(q*PI)});
    ember.forEach((m,i)=>{const q=(T*.14+hsh(i))%1;m.position.set(-8+hsh(i+1)*16+Math.sin(T*1.7+i)*.5,2+q*13,ZB+.6+hsh(i+2)*5);m.rotation.set(T*3+i,T*2+i,0)});
    /* 자세: 앞사람은 관창, 뒷사람은 호스를 받친다 */
    const rc=Math.sin(T*14)*.015;
    lead.arms[0].rotation.set(-1.2+rc,0,.25);lead.arms[1].rotation.set(-1.35+rc,0,-.15);lead.g.rotation.x=.08;lead.legs[0].rotation.set(-.45,0,0);lead.legs[1].rotation.set(.35,0,0);
    back.arms.forEach((m,i)=>m.rotation.set(-.95+rc,0,(i?-1:1)*.1));back.g.rotation.x=.14;back.legs[0].rotation.set(.3,0,0);back.legs[1].rotation.set(-.35,0,0);
    top.arms.forEach(m=>m.rotation.set(-1.45+rc,0,0));
    const st=T*2.6;hero.g.position.set(1.25,Math.abs(Math.sin(st))*.06,-1.6);hero.legs.forEach((l,i)=>l.rotation.set(Math.sin(st+i*PI)*.35,0,0));hero.arms.forEach((m,i)=>m.rotation.set(-1.15,0,(i?1:-1)*-.3));hero.head.rotation.set(.1,Math.sin(T*.6)*.18,0);hero.g.rotation.x=.06;
    lights.forEach((l,i)=>{const on=Math.sin(T*8+i*PI)>0;l.h.visible=on;l.m.scale.setScalar(on?1.2:.9)});lr.color.setHex(Math.sin(T*8)>0?0xff2020:0x2060ff);
    fireL.intensity=1.5+Math.sin(T*13)*.18+Math.sin(T*29)*.1;fireL2.intensity=1.1+Math.sin(T*17)*.2;
  });
  GFIN(k);
};

/* ── 판결의 순간 (표지 전용): 피고인 눈높이에서 올려다보는 재판장 ── */
COVER_BUILD.court_verdict=function(){
  const PI=Math.PI;
  const k=GK('cv_court_verdict',34,28,20,0x2a140c,0x1a0c08,0x3a2012,'wood',{pos:[0,2.7,8.2],look:[0,4.1,-6]},{hemi:.34,sun:.08},0x0c0604,{x:0,y:0,z:3,yaw:PI});const{B}=k;k.ticks=[];
  const L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c});
  const box=(p,w,h,d,m,x,y,z)=>mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,r,h,m,x,y,z,n)=>mesh(p,new THREE.CylinderGeometry(r,r,h,n||14),m,x,y,z);
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const wood=L(0x5a2c14,0x0e0604),wood2=L(0x7a4420,0x120804),dk=L(0x2a1408),gold=new THREE.MeshPhongMaterial({color:0xd8a838,emissive:0x2a1a04,shininess:90,specular:0xffe090}),marble=L(0xd8cfc0,0x181410),black=L(0x141218,0x050406),R=k.root;
  /* 🏛 대리석 기둥 · 높은 창 · 나무 벽판 */
  for(let i=-6;i<=6;i++){box(R,1.9,5.4,.15,wood,i*2.2,2.7,-10.4);box(R,1.5,4.6,.08,wood2,i*2.2,2.7,-10.28)}
  box(R,30,.3,.5,gold,0,5.5,-10.3);
  for(const x of[-9.4,-6.2,6.2,9.4]){cyl(R,.55,13,marble,x,6.5,-9.4,24);box(R,1.5,.4,1.5,marble,x,.2,-9.4);box(R,1.5,.45,1.5,gold,x,12.6,-9.4)}
  for(const x of[-7.8,7.8]){box(R,1.9,6,.1,flat(0xffe8c0),x,9,-10.2);for(const d of[-.48,.48])box(R,.07,6,.06,dk,x+d,9,-10.1);for(let j=0;j<5;j++)box(R,1.9,.07,.06,dk,x,6.4+j*1.3,-10.1);
    const ray=mesh(R,new THREE.CylinderGeometry(.5,2.2,12,18,1,true),add(0xffd890,.05),x*.62,5.4,-6.4);ray.rotation.z=x<0?.62:-.62}
  /* ⚖ 거대한 정의의 저울 */
  const sc=new THREE.Group();sc.position.set(0,7.7,-9.3);R.add(sc);
  mesh(R,new THREE.CircleGeometry(3.5,48),add(0xffc860,.09),0,7.1,-9.8);mesh(R,new THREE.TorusGeometry(3.5,.07,8,64),gold,0,7.1,-9.75);
  cyl(R,.16,3.6,gold,0,6.5,-9.4);mesh(R,new THREE.SphereGeometry(.3,16,12),gold,0,8.4,-9.3);
  const beamS=new THREE.Group();sc.add(beamS);box(beamS,6.2,.16,.16,gold,0,0,0);
  const pans=[-3,3].map(x=>{const g=new THREE.Group();sc.add(g);for(const d of[-.62,.62]){const c=cyl(g,.022,1.9,gold,d/2,-.92,0,6);c.rotation.z=Math.atan(d/1.85)}mesh(g,new THREE.SphereGeometry(.72,22,10,0,PI*2,PI*.62,PI*.38),gold,0,-1.4,0);mesh(g,new THREE.TorusGeometry(.67,.035,6,32),gold,0,-1.84,0).rotation.x=PI/2;return{g,x}});
  /* 법대: 단 · 앞판 · 상판 · 높은 등받이 의자 */
  const DH=2.1,TY=3.6;
  box(R,11,DH,3.2,dk,0,DH/2,-6.4);box(R,5.2,TY,.45,wood,0,TY/2,-4.75);box(R,5.5,.18,1,wood2,0,TY,-4.85);box(R,5.6,.07,1.06,gold,0,TY-.13,-4.85);
  for(const x of[-1.7,0,1.7]){box(R,1.35,2.5,.06,wood2,x,1.7,-4.5);box(R,1.1,2.2,.05,wood,x,1.7,-4.46)}
  for(const s of[-1,1]){box(R,3,TY-.45,.45,wood,s*4,(TY-.45)/2,-5.05);box(R,3.2,.16,.95,wood2,s*4,TY-.45,-5.12);box(R,2.4,1.8,.06,wood2,s*4,1.5,-4.8)}
  mesh(R,new THREE.CircleGeometry(.62,32),gold,0,2.45,-4.4);mesh(R,new THREE.TorusGeometry(.5,.04,8,32),dk,0,2.45,-4.38);for(let i=0;i<5;i++){const a=i/5*PI*2+PI/2,m=mesh(R,new THREE.CircleGeometry(.16,16),dk,Math.cos(a)*.22,2.45+Math.sin(a)*.22,-4.37);m.scale.set(.75,1.25,1);m.rotation.z=a-PI/2}
  const chair=(x,z,y,w,h)=>{box(R,w,.14,.9,dk,x,y,z);box(R,w,h,.16,L(0x6a1018,0x140204),x,y+h/2,z-.48);box(R,w+.16,.16,.2,gold,x,y+h+.05,z-.48);for(const s of[-1,1])box(R,.14,h+.3,.2,dk,x+s*(w/2+.05),y+h/2,z-.48)};
  chair(0,-6,3.38,1.5,2.9);chair(-3.7,-6,2.95,1.2,2.1);chair(3.7,-6,2.95,1.2,2.1);
  /* 👤 사람 */
  const man=(x,y,z,yaw,s,male,age,outfit)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit});k.o.npcs.pop();p.build();R.add(p.g);p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.order='YXZ';p.g.rotation.y=yaw;p.g.scale.setScalar(s);
    const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m));return p};
  const sit=p=>p.legs.forEach(l=>l.rotation.set(-PI/2,0,0));
  const ROBE=()=>GKOUT(0x16141a,0x16141a,{jacket:0x16141a,shoe:0x0a0a0c});
  const robe=p=>{const v=L(0x5a1a6a,0x14041a);for(const x of[-.11,.11])box(p.g,.085,.55,.025,v,x,1.02,.215);box(p.g,.1,.2,.03,L(0xf4f2ec,0x181818),0,1.2,.22);return p};
  const judge=robe(man(0,1.84,-6,0,2.25,true,52,ROBE()));sit(judge);judge.legs.forEach(l=>l.visible=false);   /* 법대 뒤 다리는 앞판을 뚫으므로 감춘다 */
  const aides=[-3.7,3.7].map((x,i)=>{const p=robe(man(x,1.82,-6,x<0?.18:-.18,1.55,i===0,40+i*3,ROBE()));sit(p);p.legs.forEach(l=>l.visible=false);return p});
  /* 명패 · 서류 · 법봉 받침 */
  box(R,1.1,.3,.08,gold,0,TY+.24,-4.45);for(const x of[-1.7,1.6,-4,4]){const y=Math.abs(x)>3?TY-.34:TY+.14;for(let i=0;i<3;i++)box(R,.62,.035,.44,L(0xf2eee2,0x14120e),x+hsh(i+x)*.08,y+i*.04,-4.95).rotation.y=hsh(i*3+x)*.4}
  cyl(R,.26,.12,dk,.62,TY+.15,-4.95);
  const gav=new THREE.Group();judge.arms[1].add(gav);gav.position.set(0,-.66,0);{const h=cyl(gav,.028,.34,wood2,0,0,.1,8);h.rotation.x=PI/2;const head=cyl(gav,.085,.27,wood,0,0,.28,14);head.rotation.x=0;for(const y of[-.1,.1])cyl(gav,.092,.035,gold,0,y,.28,14)}
  /* 🙇 피고인 (뒷모습) · 피고인석 · 검사 · 변호인 */
  const defendant=man(0,0,1.6,PI,1.55,true,27,GKOUT(0x7a8a5a,0x6a7a4a,{jacket:0x7a8a5a,shoe:0xe8e8e8}));
  for(const x of[-1.15,1.15])box(R,.14,1.55,.14,wood2,x,.78,.8);box(R,2.44,.14,.2,gold,0,1.56,.8);for(let i=-4;i<=4;i++)box(R,.06,1.45,.06,wood,i*.24,.75,.8);
  const pros=man(-4,0,-1.7,.9,1.6,false,34,ROBE()),adv=man(3.6,0,-1.4,-.75,1.6,true,38,GKOUT(0x24304a,0x1a2438,{jacket:0x24304a,shoe:0x14141a}));
  robe(pros);box(adv.g,.09,.45,.025,L(0x8a1a1a),0,1.02,.21);
  for(const [x,z,yaw] of[[-4.9,-2.5,.9],[4.5,-2.3,-.75]]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;R.add(g);box(g,1.9,1.3,.8,wood,0,.65,0);box(g,2.05,.1,.95,wood2,0,1.34,0);box(g,.5,.06,.36,L(0xf2eee2,0x14120e),.2,1.42,0)}
  /* 방청객: 뒷모습, 등받이 있는 긴 의자 */
  const crowd=[];for(const [row,z] of[[0,2.9],[1,4.6]])for(const s of[-1,1]){const cx=s*(4.1+row*.25);box(R,3.6,.14,.8,dk,cx,.9,z-.1);box(R,3.7,1.15,.14,wood,cx,1.02,z+.38);box(R,3.8,.12,.22,wood2,cx,1.62,z+.38);
    for(let i=0;i<3;i++){const x=cx-1.15+i*1.15,p=man(x,-.04,z,PI+(hsh(i+row+s)-.5)*.3,1.4,hsh(i*3+row*5+s)>.5,22+Math.floor(hsh(i+s*7+row)*40),GKOUT([0x3a4a6a,0x6a3a3a,0x4a5a4a,0x5a5060,0x7a6a50][(i+row*2+(s>0?1:0))%5],0x23232c));sit(p);crowd.push(p)}}
  /* 💥 내리칠 때: 빛 고리 · 섬광 · 날리는 서류 */
  const rings=[0,1,2].map(()=>mesh(R,new THREE.RingGeometry(.9,1,48),add(0xffe8a0,0),.62,TY+.3,-4.3));
  const gc=document.createElement('canvas');gc.width=gc.height=128;{const c=gc.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,220,140,.7)');g.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
  const flash=mesh(R,new THREE.PlaneGeometry(3,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}),.62,TY+.3,-4.2);
  const sheets=Array.from({length:34},(_,i)=>mesh(R,new THREE.PlaneGeometry(.34,.45),L(0xf4f0e4,0x302c24),0,0,0));
  const dust=Array.from({length:60},(_,i)=>mesh(R,new THREE.PlaneGeometry(.045,.045),add(0xffe0a0,.7),0,0,0));
  mesh(R,new THREE.CircleGeometry(1.6,40),add(0xffe8b0,.1),0,.03,1.6).rotation.x=-PI/2;
  mesh(R,new THREE.CylinderGeometry(.5,1.5,8,28,1,true),add(0xfff0c0,.035),0,4,1.6);
  const key=k.lamp(0,7,-2.5,0xffe4b0,.95,13),front=k.lamp(0,3.5,5,0xbfd0ff,.35,11),sl=k.lamp(.6,4.3,-3.6,0xffd060,0,11),back=k.lamp(0,7.5,-8,0xffc060,.8,9);
  const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)};
  let t0=null;
  k.ticks.push(T=>{if(t0==null)t0=T;const ph=(T-t0+1)%7,up=ease((ph-2.8)/1.1)*(1-ease((ph-4.5)/.16)),hitT=ph-4.66,hit=hitT>=0?hitT:99,imp=Math.max(0,1-hit/.55);
    judge.arms[1].rotation.set(-.93-up*1.75,0,.16+up*.12);judge.arms[0].rotation.set(-.85-imp*.1,0,-.18);
    judge.g.rotation.x=.04-up*.06+imp*.12;judge.head.rotation.set(.2-up*.22+imp*.06,0,0);
    flash.material.opacity=imp*.85;flash.visible=imp>0;flash.scale.setScalar(.5+(1-imp)*1.8);sl.intensity=imp*2.6;
    rings.forEach((r,i)=>{const q=(hit-i*.13)/.9,on=q>0&&q<1;r.visible=on;if(on){r.scale.setScalar(.3+q*5.5);r.material.opacity=.75*(1-q)}});
    const tilt=Math.sin(T*.7)*.1*(1-ease((ph-4.6)/.3)*(1-ease((ph-6.3)/.7)))+(hit<2?Math.sin(hit*11)*.14*Math.exp(-hit*2.4):0);
    beamS.rotation.z=tilt;pans.forEach(p=>p.g.position.set(Math.cos(tilt)*p.x,Math.sin(tilt)*p.x,0));
    sheets.forEach((m,i)=>{const q=hit/(1.7+hsh(i)*.8),on=q>0&&q<1;m.visible=on;if(on){const s=hsh(i+1)<.5?-1:1;m.position.set(.3+s*(.4+hsh(i+2)*4.6)*Math.sqrt(q),TY+.2+(1.2+hsh(i+3)*2.6)*Math.sin(q*PI*.75)-q*q*2.2,-4.6+(hsh(i+4)-.3)*3*q);m.rotation.set(T*(3+hsh(i)*4),T*(2+hsh(i+5)*3),i)}});
    const bow=hit<2.2?ease(hit/.35)*(1-ease((hit-1.5)/.7)):0;
    defendant.head.rotation.set(.12+bow*.45,0,0);defendant.g.rotation.x=.02+bow*.1;defendant.arms.forEach((a,i)=>a.rotation.set(-.15,0,(i?-1:1)*.04));
    pros.arms[1].rotation.set(-1.35+Math.sin(T*1.7)*.05,0,.1);pros.arms[0].rotation.set(-.3,0,-.06);
    adv.arms.forEach((a,i)=>a.rotation.set(-.55-(i?bow*.3:0),0,(i?-1:1)*.08));adv.head.rotation.set(bow*.3,0,0);
    aides.forEach((p,i)=>{p.arms.forEach(a=>a.rotation.set(-.9,0,0));p.head.rotation.set(.14,(i?-1:1)*imp*.6,0)});
    crowd.forEach((p,i)=>{p.arms.forEach(a=>a.rotation.set(-.7,0,0));p.head.rotation.set(0,hit<3&&hit>.2?Math.sin(T*2+i*1.7)*.35*ease((hit-.2)/.4):0,0)});
    dust.forEach((m,i)=>{const q=(T*.03+hsh(i))%1,s=i%2?-1:1;m.position.set(s*(7.8-q*5.5)+(hsh(i+1)-.5)*1.6,10-q*9,-9+q*5+(hsh(i+2)-.5));m.rotation.z=T+i});
    key.intensity=.95+imp*.6;
  });
  GFIN(k);
};

/* ── 버저비터 덩크 (표지 전용): 달려와 날아올라 내리꽂는다 ── */
COVER_BUILD.buzzer_dunk=function(){
  const PI=Math.PI;
  const k=GK('cv_buzzer_dunk',44,32,22,0x0a0e1a,0x070a14,0xb8783a,'wood',{pos:[0,1.6,9.6],look:[0,3.9,0]},{hemi:.45,sun:.1},0x04060c,{x:0,y:0,z:4,yaw:PI});const{B}=k;k.ticks=[];
  for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
  const R=k.root,L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c});
  const box=(p,w,h,d,m,x,y,z)=>mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,r,h,m,x,y,z,n)=>mesh(p,new THREE.CylinderGeometry(r,r,h,n||12),m,x,y,z);
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const orange=L(0xff6a1a,0x401400),white=L(0xf4f8ff,0x303438),steel=new THREE.MeshPhongMaterial({color:0x8a94a4,shininess:70});
  /* 🏀 코트 선 */
  const line=(w,d,x,z,c)=>box(R,w,.02,d,flat(c||0xf4f0e4),x,.03,z);
  line(26,.09,0,-5);line(26,.09,0,5.4);line(.09,10.4,-9,.2);box(R,5,.015,4,L(0x8a2a20,0x140402),2.6,.02,0);line(5,.09,2.6,-2);line(5,.09,2.6,2);line(.09,4,.1,0);
  {const a=mesh(R,new THREE.RingGeometry(1.45,1.55,48,1,PI/2,PI),flat(0xf4f0e4),.1,.04,0);a.rotation.x=-PI/2}
  /* 🏟 관중석 · 조명 · 전광판 */
  const fans=[],fc=[0x5a22b8,0xffc62a,0xf4f4f4,0x3a3a52,0x8a2a3a,0x2a4a7a],skin=L(0xe8b890,0x140a04),mats=fc.map(c=>L(c,new THREE.Color(c).multiplyScalar(.12).getHex()));
  const bg=new THREE.BoxGeometry(.5,.62,.34),hg=new THREE.SphereGeometry(.2,10,8),ag=new THREE.BoxGeometry(.11,.55,.11);
  for(let r=0;r<6;r++){const z=-7.2-r*1.15,y=.7+r*.82;box(R,32,.7,1.1,L(0x1a1e30),0,y-.55,z);
    for(let i=0;i<34;i++){const x=-15.5+i*.94+(hsh(r*40+i)-.5)*.2,g=new THREE.Group();g.position.set(x,y,z);R.add(g);const m=mats[Math.floor(hsh(r*31+i*7)*6)];mesh(g,bg,m,0,.3,0);mesh(g,hg,skin,0,.8,0);
      const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.32,.55,0);g.add(a);mesh(a,ag,m,0,-.24,0);a.rotation.z=s*.2;return{a,s}});fans.push({g,arms,y,ph:hsh(i*13+r)*6.3,up:hsh(i+r*5)})}}
  for(const x of[-11,-6,6,11]){const g=new THREE.Group();g.position.set(x,13.2,-10);R.add(g);box(g,2.2,.7,.3,L(0x1a1e2a),0,0,0);for(let i=0;i<8;i++)mesh(g,new THREE.SphereGeometry(.2,8,6),flat(0xfff8e0),-.78+(i%4)*.52,i<4?.15:-.18,.2);
    const c=mesh(R,new THREE.CylinderGeometry(.3,3.2,15,20,1,true),add(0xbfd4ff,.035),x*.7,6.6,-6);c.rotation.z=x<0?.42:-.42;c.rotation.x=.3}
  const sb={l:98,r:99,clock:'00:01',hot:0};
  canvasPlane(7.4,2.5,740,250,(c,w,h)=>{c.fillStyle='#05070e';c.fillRect(0,0,w,h);c.strokeStyle=sb.hot?'#ffd23a':'#3a4a7a';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.textAlign='center';c.textBaseline='middle';
    c.font='bold 34px sans-serif';c.fillStyle='#c8a8ff';c.fillText('LIONS',140,52);c.fillStyle='#d8dce8';c.fillText('BEARS',600,52);
    c.font='bold 120px monospace';c.fillStyle=sb.hot?'#ffd23a':'#ff9a2a';c.fillText(String(sb.l),140,158);c.fillStyle='#ff9a2a';c.fillText(String(sb.r),600,158);
    c.font='bold 70px monospace';c.fillStyle='#ff3a3a';c.fillText(sb.clock,370,110);c.font='bold 30px sans-serif';c.fillStyle='#8a98c0';c.fillText('4TH',370,190)},R,-5.2,8.6,-11.4);
  const board=CPS[CPS.length-1];
  /* 🏀 골대: 45도로 틀어서 백보드가 보이게 */
  const RIM=new THREE.Vector3(2.1,5.05,0),hoop=new THREE.Group();hoop.position.copy(RIM);hoop.rotation.y=-PI/4;R.add(hoop);
  box(hoop,3.3,2.1,.08,new THREE.MeshPhongMaterial({color:0xbfe0ff,transparent:true,opacity:.22,shininess:120,depthWrite:false}),0,.65,-.72);
  for(const y of[-.4,1.7])box(hoop,3.36,.08,.12,white,0,y,-.72);for(const x of[-1.66,1.66])box(hoop,.08,2.18,.12,white,x,.65,-.72);
  for(const y of[.06,.8])box(hoop,1.14,.06,.1,white,0,y,-.66);for(const x of[-.54,.54])box(hoop,.06,.8,.1,white,x,.43,-.66);
  const rim=new THREE.Group();rim.position.set(0,0,-.66);hoop.add(rim);box(rim,.34,.14,.22,orange,0,-.02,.1);mesh(rim,new THREE.TorusGeometry(.5,.05,10,36),orange,0,0,.66).rotation.x=PI/2;
  const net=new THREE.Group();net.position.set(0,0,.66);rim.add(net);for(let i=0;i<14;i++)for(const d of[-1,1]){const a=i/14*PI*2,b=a+d*.45,p=new THREE.Vector3(Math.cos(a)*.49,0,Math.sin(a)*.49),q=new THREE.Vector3(Math.cos(b)*.27,-.82,Math.sin(b)*.27),v=q.clone().sub(p),m=cyl(net,.012,v.length(),white,(p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2,5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize())}
  box(hoop,.3,.3,1.3,steel,0,.6,-1.45);cyl(hoop,.22,5.9,steel,0,-2.2,-2.1,14);box(hoop,.9,1.6,1,L(0x5a22b8,0x0e0420),0,-4.25,-2.1);
  /* ⛹ 선수들 */
  const man=(x,y,z,yaw,s,male,age,outfit)=>{const p=addNpc(k.o,0,0,0,{pose:'idle',male,age,body:'fit',outfit});k.o.npcs.pop();p.build();R.add(p.g);p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.order='YXZ';p.g.rotation.y=yaw;p.g.scale.setScalar(s);
    const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m));return p};
  const shirt=(o,word,num,c)=>{o.body=[['vneck',c],['trim',c],['word',word,c,1.18,.26],['num',num,c]];return o};
  const HOME=()=>costumeOutfit('농구선수',true,{noProp:true}),AWAY=()=>costumeOutfit('농구선수',true,{noProp:true,swap:{[0x5a22b8]:0xe8ecf4,[0xffc62a]:0xc8242c}});
  const S0=1.95,YAW=1.22,star=man(0,0,0,YAW,S0,true,25,HOME()),def=man(3.5,0,-.2,-1.9,1.75,true,28,shirt(AWAY(),'BEARS','7',0xc8242c)),
    d2=man(-5.2,0,-2.6,1.2,1.6,true,24,shirt(AWAY(),'BEARS','4',0xc8242c)),mate=man(5.6,0,-1.2,-1.35,1.65,true,27,shirt(HOME(),'LIONS','11',0xffc62a));
  const bg2=new THREE.SphereGeometry(.34,22,16),ball=mesh(R,bg2,L(0xe8781e,0x2a1000),0,0,0);for(const r of[[0,0,0],[PI/2,0,0],[0,PI/2,0]]){const t=mesh(ball,new THREE.TorusGeometry(.342,.011,6,40),flat(0x1a0c06),0,0,0);t.rotation.set(...r)}
  /* 손 위치 재기용: 오른팔 끝 */
  const hand=new THREE.Object3D();star.arms[1].add(hand);hand.position.set(0,-.78,0);
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),wp=V(0,0,0);
  const UP=-PI+.5;
  star.g.position.set(0,0,0);star.arms[1].rotation.set(UP,0,.06);star.g.rotation.set(.1,YAW,0);R.updateMatrixWorld(true);hand.getWorldPosition(wp);R.worldToLocal(wp);
  const PEAK=RIM.clone().add(V(-.12,.36,.02)).sub(wp);          /* 공이 림 바로 위에 오는 몸 위치 */
  const START=V(-5.4,0,.7),JUMP=V(-2,0,.7),LAND=V(1.1,0,.8),trail=[],flash=[];
  for(let i=0;i<14;i++)trail.push(mesh(R,new THREE.SphereGeometry(.2,10,8),add(0xff9a30,.2),0,0,0));
  const rings=[0,1,2].map(()=>mesh(R,new THREE.RingGeometry(.9,1,48),add(0xffe8a0,0),RIM.x,RIM.y,RIM.z+.1));
  const gc=document.createElement('canvas');gc.width=gc.height=128;{const c=gc.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,220,140,.7)');g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
  const fm=o=>new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
  const boom=mesh(R,new THREE.PlaneGeometry(3.6,3.6),fm(0),RIM.x,RIM.y,RIM.z+.6);boom.material.depthTest=false;
  for(let i=0;i<16;i++){const m=mesh(R,new THREE.PlaneGeometry(.9,.9),fm(0),-13+hsh(i)*26,1.4+hsh(i+3)*4.4,-6.6-hsh(i+7)*3);flash.push({m,ph:hsh(i+11)})}
  const conf=Array.from({length:150},(_,i)=>mesh(R,new THREE.PlaneGeometry(.1,.16),flat([0xffc62a,0x8a4aff,0xffffff][i%3]),0,0,0));
  const key=k.lamp(-3,7,5,0xfff0d8,.9,18),rimL=k.lamp(2,6,-2,0x8a6aff,1,9),hit=k.lamp(2,5,1.4,0xffb040,0,10);k.lamp(6,5,4,0x8ab0ff,.45,14);
  const cl=q=>Math.max(0,Math.min(1,q)),ease=q=>{q=cl(q);return q*q*(3-2*q)};
  const legs=(p,a,b)=>{p.legs[0].rotation.set(a,0,0);p.legs[1].rotation.set(b,0,0)},arms=(p,a,b,z)=>{p.arms[0].rotation.set(a,0,-(z||0));p.arms[1].rotation.set(b,0,z||0)};
  const D=8.4,T1=1.7,T2=3.3,T3=4.6,T4=5.4,q=V(0,0,0);let t0=null,next=0,was=-1;
  k.ticks.push(T=>{if(t0==null)t0=T;const ph=(T-t0+.9)%D,dunked=ph>=T2,since=ph-T2;
    let yaw=YAW,lean=.1;
    if(ph<T1){const u=ph/T1,st=ph*9;q.lerpVectors(START,JUMP,u*u*.4+u*.6);q.y=Math.abs(Math.sin(st))*.12;legs(star,Math.sin(st)*.8,-Math.sin(st)*.8);arms(star,-Math.sin(st)*.6,-.55-Math.abs(Math.sin(st))*.3,.12);lean=.28}
    else if(ph<T2){const u=(ph-T1)/(T2-T1),e=Math.sin(u*PI/2);q.lerpVectors(JUMP,PEAK,e);q.y=PEAK.y*Math.sin(u*PI/2)+Math.sin(u*PI)*.35;const g=ease(u*2.2);legs(star,-1.1*g,.55*g);const slam=ease((u-.86)/.14);arms(star,.5*g,-.9+(UP-.5*(1-slam)+.9)*g+slam*.55,.1);lean=.1-slam*-.18}
    else if(ph<T3){const sw=Math.sin(since*5)*Math.exp(-since*1.3);q.copy(PEAK);q.y-=.12+sw*.1;q.x+=sw*.25;legs(star,-.5+sw*.6,.25+sw*.5);arms(star,-.3,UP+.45,.06);lean=.12+sw*.2}
    else if(ph<T4){const u=(ph-T3)/(T4-T3);q.lerpVectors(PEAK,LAND,u);q.y=(PEAK.y-.12)*(1-u*u);const bend=ease((u-.7)/.3);legs(star,-.5*(1-bend)-bend*.35,.25*(1-bend)+bend*.35);arms(star,-.3-u*1.6,UP+.45+u*1.2,.15)}
    else{const u=(ph-T4)/(D-T4);if(u<.45){q.copy(LAND);q.y=Math.abs(Math.sin(ph*7))*.16;yaw=YAW+(0-YAW)*ease(u*5);const pump=Math.sin(ph*9)*.3;arms(star,-2.5+pump,-2.5-pump,.35);legs(star,0,0);lean=-.05}
      else{const v=(u-.45)/.55,st=ph*8;q.lerpVectors(LAND,START,ease(v));q.y=Math.abs(Math.sin(st))*.08;yaw=v<.8?-1.15:-1.15+(YAW+2*PI+1.15-2*PI)*ease((v-.8)/.2);legs(star,Math.sin(st)*.55,-Math.sin(st)*.55);arms(star,-Math.sin(st)*.5,Math.sin(st)*.5,.1)}}
    star.g.position.copy(q);star.g.rotation.set(lean,yaw,0);
    /* 공: 드리블 → 손에 → 골 → 튀다가 → 다시 손에 */
    R.updateMatrixWorld(true);hand.getWorldPosition(wp);R.worldToLocal(wp);
    if(ph<T1){const b=Math.abs(Math.sin(ph*PI*2.3));ball.position.set(wp.x+.3,.34+b*(Math.max(.6,wp.y)-.34),wp.z+.15)}
    else if(ph<T2)ball.position.copy(wp);
    else if(since<.22){const u=since/.22;ball.position.set(RIM.x,RIM.y+.36-u*1.4,RIM.z)}
    else if(ph<T4+.9){const t=since-.22,h=Math.abs(Math.cos(t*3.6))*Math.exp(-t*.55);ball.position.set(RIM.x+t*.35,.34+(RIM.y-1.38)*h,RIM.z+t*.55)}
    else ball.position.lerp(q.clone().add(V(Math.sin(yaw)*.7,1.6,Math.cos(yaw)*.7)),.18);
    ball.rotation.x=T*6;ball.rotation.z=T*2;
    trail.forEach((m,i)=>{const on=ph>T1+.1&&ph<T2+.2;m.visible=on;if(on){const u=cl((ph-(i+1)*.055-T1)/(T2-T1)),e=Math.sin(u*PI/2);m.position.lerpVectors(JUMP,PEAK,e);m.position.y=PEAK.y*e+Math.sin(u*PI)*.35+1.9;m.scale.setScalar(1.6*(1-i/15));m.material.opacity=.16*(1-i/14)}});
    /* 수비수: 뛰어올라 막지만 늦는다 */
    {const u=cl((ph-2.1)/1.7),j=Math.sin(u*PI);def.g.position.set(3.5-u*.5,j*1.35,-.2-u*.2);def.g.rotation.set(-u*(1-u)*.8,-1.45,0);arms(def,-.4-j*.3,-.3-j*2.3,.2);legs(def,-j*.6,j*.3);def.head.rotation.set(-.25,0,0)}
    arms(d2,-.5,-.4,.25);d2.head.rotation.set(-.25,0,0);legs(d2,-.25,.2);
    const joy=dunked&&since<3.4?ease(since/.3):0;mate.g.position.y=joy*Math.abs(Math.sin(since*7))*.5;arms(mate,-.4-joy*2.4,-.4-joy*2.4,.3);mate.head.rotation.set(-.2,0,0);
    /* 림 · 그물 · 섬광 · 빛 고리 */
    const imp=dunked?Math.max(0,1-since/.6):0;rim.rotation.x=dunked&&ph<T4?.22*Math.exp(-since*1.6)*(.6+.4*Math.cos(since*14))+(ph<T3?.06:0):0;
    net.scale.set(1-imp*.18,1+imp*.45+(dunked&&since<1.5?Math.sin(since*12)*.12*Math.exp(-since*2):0),1-imp*.18);
    boom.material.opacity=imp*.55;boom.visible=imp>0;boom.scale.setScalar(.5+(1-imp)*1.6);hit.intensity=imp*1.1;
    rings.forEach((r,i)=>{const u=(since-i*.12)/.8,on=dunked&&u>0&&u<1;r.visible=on;if(on){r.scale.setScalar(.4+u*4.5);r.material.opacity=.7*(1-u)}});
    /* 관중 · 카메라 플래시 · 꽃가루 */
    fans.forEach(f=>{const j=joy*(f.up>.15?1:.2);f.g.position.y=f.y+j*Math.abs(Math.sin(since*6+f.ph))*.3;f.arms.forEach(({a,s})=>a.rotation.z=s*(.2+j*(2.5+Math.sin(since*8+f.ph)*.25)))});
    flash.forEach((f,i)=>{const u=(T*(dunked&&since<2.5?2.6:.5)+f.ph*7)%1;f.m.material.opacity=u<.08?.95:0;f.m.visible=u<.08});
    conf.forEach((m,i)=>{const t=since-.15-hsh(i)*.9,on=dunked&&t>0&&t<3.6;m.visible=on;if(on){m.position.set(-9+hsh(i+1)*18+Math.sin(t*2+i)*.4,10-t*(2+hsh(i+2)*1.4),-4+hsh(i+3)*6);m.rotation.set(t*4+i,t*3+i*2,i)}});
    sb.clock=ph<T1?'00:02':ph<T2-.5?'00:01':'00:00';sb.l=dunked?100:98;sb.hot=dunked&&(since>1||Math.floor(since*7)%2===0);if(T>=next){board.run();next=T+.12}
    key.intensity=.9+imp*.15;
  });
  GFIN(k);
};

/* ── 소믈리에의 시음 (표지 전용): 돌리고 · 비춰 보고 · 향을 맡고 · 음미한다 ── */
COVER_BUILD.sommelier_cellar=function(){
  const PI=Math.PI;
  const k=GK('cv_sommelier_cellar',30,26,18,0x241410,0x120a08,0x3a2416,'wood',{pos:[0,3.5,8.6],look:[0,3.15,0]},{hemi:.36,sun:.08},0x0a0504,{x:0,y:0,z:4,yaw:PI});const{B}=k;k.ticks=[];
  for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
  const R=k.root,L=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide});
  const mesh=(p,g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
  const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flat=c=>new THREE.MeshBasicMaterial({color:c}),V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const box=(p,w,h,d,m,x,y,z)=>mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,r,h,m,x,y,z,n,r2)=>mesh(p,new THREE.CylinderGeometry(r2==null?r:r2,r,h,n||16),m,x,y,z);
  const hsh=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const wood=L(0x6a3a18,0x100804),wood2=L(0x8a5428,0x140a04),dk=L(0x2a1608),iron=L(0x2a2a30,0x040404),gold=new THREE.MeshPhongMaterial({color:0xd8a848,emissive:0x2a1a04,shininess:90});
  /* 🧱 돌벽 · 아치 · 와인 선반 · 오크통 */
  const stone=[L(0x5a4438,0x0c0806),L(0x4a382e,0x0a0605),L(0x66503e,0x0e0907)];
  for(let r=0;r<14;r++)for(let i=-10;i<=10;i++)box(R,1.36,.68,.2,stone[Math.floor(hsh(r*23+i)*3)],i*1.4+(r%2)*.7,.35+r*.72,-6.2);
  for(const x of[-5.6,0,5.6]){box(R,3.8,4.2,.1,L(0x0e0806),x,2.1,-6.05);mesh(R,new THREE.CircleGeometry(1.9,32,0,PI),L(0x0e0806),x,4.2,-6);
    for(let i=0;i<=12;i++){const a=i/12*PI,b=box(R,.42,.62,.34,stone[i%3],x+Math.cos(a)*2.14,4.2+Math.sin(a)*2.14,-6);b.rotation.z=a-PI/2}
    for(let j=0;j<8;j++)box(R,3.7,.07,.5,wood,x,.5+j*.62,-5.8);for(let i=0;i<=5;i++)box(R,.07,5,.5,wood,x-1.85+i*.74,2.6,-5.78);
    for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(hsh(i*7+j*3+x)>.14){const bx=x-1.48+i*.74,by=.81+j*.62;mesh(R,new THREE.CircleGeometry(.19,16),L(hsh(i+j*9+x)>.5?0x1a3a22:0x30101a,0x080404),bx,by,-5.55);mesh(R,new THREE.CircleGeometry(.085,12),hsh(i*j+x)>.6?gold:L(0x7a1a2a,0x180408),bx,by,-5.53)}}
  const barrel=(x,y,z,s)=>{const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);R.add(g);const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector2(.62+Math.sin(t*PI)*.18,-.9+t*1.8))}
    const b=new THREE.Group();g.add(b);b.rotation.x=PI/2;mesh(b,new THREE.LatheGeometry(pts,24),wood2,0,0,0);for(const h of[-.78,-.4,.4,.78])mesh(b,new THREE.TorusGeometry(.62+Math.sin((h+.9)/1.8*PI)*.18+.012,.035,6,32),iron,0,h,0).rotation.x=PI/2;
    mesh(g,new THREE.CircleGeometry(.61,28),wood,0,0,.89);mesh(g,new THREE.TorusGeometry(.42,.02,6,32),dk,0,0,.9);mesh(g,new THREE.CircleGeometry(.07,12),dk,0,-.3,.91)};
  for(const s of[-1,1]){barrel(s*5.1,.8,-3.4,1);barrel(s*6.75,.8,-3.4,1);barrel(s*5.92,2.15,-3.4,1)}
  const flames=[];const candle=(x,y,z,h)=>{cyl(R,.16,.05,gold,x,y+.02,z);cyl(R,.06,h,L(0xf0e6cc,0x2a2418),x,y+h/2,z,10);const f=mesh(R,new THREE.SphereGeometry(.055,8,8),flat(0xffd070),x,y+h+.09,z);f.scale.y=1.9;const g=mesh(R,new THREE.SphereGeometry(.2,12,10),add(0xff9a30,.14),x,y+h+.1,z);flames.push({f,g,ph:x*7+y})};
  for(const s of[-1,1]){candle(s*5.3,2.95,-3.2,.5);candle(s*6.55,2.95,-3.3,.34);candle(s*3.1,0,-2.5,2.3);cyl(R,.3,.1,iron,s*3.1,.05,-2.5)}
  /* 🍷 시음 탁자 */
  const TY=1.55;box(R,7.4,.16,1.5,wood2,0,TY-.08,1.25);box(R,7.45,.05,1.55,dk,0,TY-.18,1.25);box(R,6.9,1.2,.1,wood,0,.78,1.8);for(const x of[-2.3,0,2.3]){box(R,1.9,.9,.04,wood2,x,.8,1.86);box(R,1.6,.62,.04,wood,x,.8,1.88)}
  for(const x of[-3.45,3.45])for(const z of[.7,1.8])box(R,.18,TY,.18,dk,x,TY/2,z);
  const bottle=(x,z,c,lc)=>{const g=new THREE.Group();g.position.set(x,TY,z);R.add(g);const m=new THREE.MeshPhongMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(.25),shininess:120,specular:0xaaaaaa});cyl(g,.19,.72,m,0,.36,0,20);cyl(g,.19,.18,m,0,.81,0,20,.065);cyl(g,.065,.3,m,0,1.04,0,12);cyl(g,.078,.09,L(lc,0x140604),0,1.2,0,12);cyl(g,.194,.26,L(0xf0e8d4,0x201c14),0,.36,0,20);cyl(g,.196,.04,gold,0,.45,0,20)};
  bottle(-3.05,1.0,0x2a1018,0x8a1a28);bottle(-2.55,.85,0x5a6a2a,0xd8a848);bottle(-2.05,1.05,0x8a3a4a,0xc0c4cc);bottle(2.95,.9,0x6a3a10,0x1a1a1a);
  /* 치즈 · 포도 · 코르크 · 촛대 */
  cyl(R,.5,.07,wood,-1.2,TY+.04,1.4,28);for(const [x,z,r] of[[-1.38,1.36,0],[-1.06,1.5,1.3]]){const c=mesh(R,new THREE.CylinderGeometry(.24,.24,.16,3),L(0xf0c860,0x2a1c06),x,TY+.15,z);c.rotation.y=r}
  for(let i=0;i<22;i++)mesh(R,new THREE.SphereGeometry(.085,10,8),L(i%5?0x4a1a5a:0x6a2a6a,0x10040e),2.55+(hsh(i)-.5)*.5*(1-i/30),TY+.09+Math.floor(i/9)*.1,1.35+(hsh(i+40)-.5)*.34);
  for(let i=0;i<4;i++){const c=cyl(R,.05,.14,L(0xc8a070,0x1a1008),1.95+i*.11,TY+.05,1.66+(i%2)*.05,10);c.rotation.z=PI/2;c.rotation.y=hsh(i)*3}
  candle(-2.5,TY,1.55,.34);candle(3.25,TY,1.5,.42);
  /* 🥂 잔 네 개: 레드 · 화이트 · 로제 · 디저트 */
  const WINE=[{c:0x9a0c24,notes:[0xd8102c,0x7a2a8a,0xff5a7a]},{c:0xf2d860,notes:[0xffe23a,0xa8e04a,0xfff6c0]},{c:0xf2708a,notes:[0xff7a9a,0xff3a5a,0xffc0d0]},{c:0xd8801c,notes:[0xffb42a,0xff7a1a,0xffe08a]}];
  const prof=a=>a.map(([x,y])=>new THREE.Vector2(x,y));
  const glassM=new THREE.MeshPhongMaterial({color:0xdcecff,transparent:true,opacity:.2,shininess:160,specular:0xffffff,side:THREE.DoubleSide,depthWrite:false}),edge=new THREE.MeshPhongMaterial({color:0xeef6ff,emissive:0x445060,transparent:true,opacity:.75});
  const glasses=WINE.map((w,i)=>{const g=new THREE.Group();R.add(g);
    cyl(g,.17,.025,edge,0,-.21,0,24);cyl(g,.022,.4,edge,0,0,0,10);
    const bowl=mesh(g,new THREE.LatheGeometry(prof([[.02,.19],[.17,.25],[.265,.37],[.275,.47],[.235,.62],[.205,.72]]),32),glassM,0,0,0);bowl.renderOrder=3;
    mesh(g,new THREE.TorusGeometry(.205,.009,6,36),edge,0,.72,0).rotation.x=PI/2;
    const wm=new THREE.MeshPhongMaterial({color:w.c,emissive:new THREE.Color(w.c).multiplyScalar(.45),shininess:100}),liq=new THREE.Group();g.add(liq);liq.position.y=.4;
    mesh(liq,new THREE.LatheGeometry(prof([[.001,-.185],[.15,-.145],[.235,-.035],[.248,.045],[.001,.045]]),32),wm,0,0,0);
    const hi=box(g,.022,.24,.01,add(0xffffff,.5),-.19,.46,.19);hi.rotation.z=-.12;
    return{g,liq,slot:V(.2+i*.56,TY+.225,.92+(i%2)*.16),w}});
  /* 🤵 소믈리에 */
  const p=addNpc(k.o,0,0,0,{pose:'idle',male:true,age:31,body:'fit',outfit:costumeOutfit('소믈리에',true,{noProp:true})});k.o.npcs.pop();p.build();R.add(p.g);p.g.visible=true;p.g.position.set(0,0,0);p.g.rotation.order='YXZ';p.g.scale.setScalar(2.45);
  {const fl=[];p.g.traverse(m=>{if(window.__BLOB&&m.geometry===window.__BLOB.g)fl.push(m)});fl.forEach(m=>m.parent.remove(m))}
  const hand=new THREE.Object3D();p.arms[1].add(hand);hand.position.set(0,-.66,0);
  {const n=box(p.arms[0],.19,.3,.19,L(0xf6f4ee,0x22201c),0,-.45,0)}
  const DOWN=V(0,-1,0),tq=new THREE.Quaternion();
  const aim=(arm,t)=>{const v=arm.parent.worldToLocal(t.clone()).sub(arm.position).normalize();tq.setFromUnitVectors(DOWN,v);arm.quaternion.copy(tq)};
  /* ✨ 향: 와인마다 다른 빛깔이 피어오른다 */
  const petal=new THREE.SphereGeometry(.07,10,8),ring=new THREE.TorusGeometry(.07,.022,6,16),leaf=new THREE.CircleGeometry(.09,8);
  const notes=Array.from({length:54},(_,i)=>{const m=mesh(R,[petal,ring,leaf][i%3],new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}),0,0,0);const h=mesh(m,petal,add(0xffffff,.18),0,0,0);h.scale.setScalar(2.1);return{m,h}});
  const shine=mesh(R,new THREE.CircleGeometry(.7,32),add(0xffffff,0),0,0,0),cone=mesh(R,new THREE.CylinderGeometry(.25,1.9,8,24,1,true),add(0xffe0b0,.045),2.6,6.4,-1);cone.rotation.z=-.42;
  const dust=Array.from({length:50},(_,i)=>mesh(R,new THREE.PlaneGeometry(.035,.035),add(0xffd8a0,.7),0,0,0));
  const key=k.lamp(2.6,5.4,3.4,0xffe0b8,.85,13),fill=k.lamp(-4,3,3,0xff9a50,.55,10),wl=k.lamp(.6,3,2.2,0xff3050,0,6),back=k.lamp(-1,5,-3.5,0xffa040,.8,11);
  const cl=q=>Math.max(0,Math.min(1,q)),ease=q=>{q=cl(q);return q*q*(3-2*q)};
  const D=12.5;let t0=null;
  k.ticks.push(T=>{if(t0==null)t0=T;const all=T-t0+1.2,n=Math.floor(all/D)%4,ph=all%D,cur=glasses[n],W=cur.w;
    /* 자세: 0 가슴(돌리기) 1 빛에 비추기 2 향 3 한 모금 4 음미 */
    const look=ease((ph-2.4)/.8)*(1-ease((ph-4.6)/.7)),nose=ease((ph-4.6)/.8)*(1-ease((ph-6.9)/.5)),sip=ease((ph-6.9)/.7)*(1-ease((ph-8.6)/.6)),sav=ease((ph-8.8)/.7)*(1-ease((ph-10.9)/.5));
    const take=ease((ph-.15)/.95),put=ease((ph-11.2)/.9),hold=take*(1-put);
    p.g.rotation.set(-sip*.05,sav*Math.sin(T*1.6)*.05,0);
    p.head.rotation.set(-look*.1+nose*.24-sip*.24-sav*.16+(1-hold)*.18,look*.42+nose*.06,sav*(.12+Math.sin(T*1.6)*.06)-nose*.06);
    R.updateMatrixWorld(true);
    const mouth=R.worldToLocal(p.head.localToWorld(V(0,.19,.38)));
    const tg=V(.9+Math.cos(T*5)*.05,2.75+Math.sin(T*5)*.015,1.28+Math.sin(T*5)*.05);
    tg.lerp(V(1.75,3.75,1.1),look).lerp(mouth.clone().add(V(.14,-.62,.42)),nose).lerp(mouth.clone().add(V(.1,-.5,.56)),sip).lerp(V(1.15,2.9,1.25),sav);
    tg.lerp(cur.slot.clone().add(V(0,.05,0)),1-hold);
    aim(p.arms[1],R.localToWorld(tg.clone()));
    /* 왼팔: 냅킨 걸치고 있다가 음미할 때 가슴에 */
    const lt=V(-.62,2.45,.95).lerp(V(.05,2.9,.82),sav);aim(p.arms[0],R.localToWorld(lt));
    R.updateMatrixWorld(true);const hp=R.worldToLocal(hand.getWorldPosition(V(0,0,0)));
    glasses.forEach((g,i)=>{if(i!==n){g.g.position.copy(g.slot);g.g.rotation.set(0,0,0);g.liq.rotation.set(0,0,0);g.liq.scale.setScalar(1)}});
    cur.g.position.lerpVectors(cur.slot,hp,hold);cur.g.rotation.set(-(nose*.34+sip*.92)*hold,0,-look*.12*hold);
    const sw=(1-look)*(1-nose)*(1-sip)*hold;cur.liq.rotation.set(Math.sin(T*5)*.2*sw+sip*.55+nose*.18,0,-Math.cos(T*5)*.2*sw);
    cur.liq.scale.setScalar(1-.12*ease((ph-7.6)/1)*(1-ease((ph-11.8)/.5)));
    /* 빛에 비추면 빛깔이 살아난다 */
    const bw=V(0,.46,0).applyEuler(cur.g.rotation).add(cur.g.position);shine.position.set(bw.x,bw.y,bw.z-.28);shine.material.color.setHex(W.c);shine.material.opacity=look*.34;shine.scale.setScalar(.7+Math.sin(T*3)*.06);
    wl.position.set(bw.x,bw.y,bw.z+.5);wl.color.setHex(W.c);wl.intensity=.25+look*1.1+sav*.5;
    notes.forEach((o,i)=>{const col=W.notes[Math.floor(i/3)%3];o.m.material.color.setHex(col);o.h.material.color.setHex(col);
      const rise=(ph-4.9-hsh(i)*1.3)/1.7,bloom=(ph-8.9-hsh(i+9)*.6)/2.4;let a=0;
      if(rise>0&&rise<1&&ph<8.9){const an=i*2.4+T*2;o.m.position.set(bw.x+.25+rise*1.15+Math.cos(an)*(.1+rise*.45),bw.y+.3+rise*1.5+Math.sin(an)*rise*.2,bw.z+Math.sin(an)*(.1+rise*.3));a=Math.sin(rise*PI)*.85}
      else if(bloom>0&&bloom<1){const an=i/54*PI*2+bloom*1.6,rr=1+ease(bloom*1.6)*(1.1+hsh(i+3)*1.5);o.m.position.set(Math.cos(an)*rr*1.25,3.9+Math.sin(an)*rr*.62,.35+Math.sin(an*3)*.3);a=Math.sin(bloom*PI)}
      o.m.visible=a>.02;o.m.material.opacity=a*.95;o.h.material.opacity=a*.2;o.m.rotation.set(T*2+i,T*1.5+i*2,i);o.m.scale.setScalar(.55+hsh(i+5)*.7)});
    flames.forEach(o=>{const f=1+Math.sin(T*11+o.ph)*.12+Math.sin(T*17+o.ph*2)*.08;o.f.scale.set(1,1.9*f,1);o.g.scale.setScalar(f)});
    dust.forEach((m,i)=>{const q=(T*.025+hsh(i))%1;m.position.set(2.8-q*2.6+(hsh(i+1)-.5)*1.8,6.6-q*4.6,-1+(hsh(i+2)-.5)*1.6);m.rotation.z=T+i});
    fill.intensity=.55+Math.sin(T*8)*.05;
  });
  GFIN(k);
};
