/* ===== 🏗️ 건축·정비 4·5단계 웅장한 장면 3개 =====
 * build_sky555   (4·5) 높이 555m 초고층 꼭대기 철골 공사 — 노을과 발아래 구름바다, 타워크레인이 철골보를 들어 올리고, 용접 불꽃이 튄다
 * build_seabridge(5)   해상 대교 마지막 상판 연결 — 바다 위 거대한 주탑 두 개와 부채꼴 케이블, 해상 크레인이 마지막 상판을 들어 올려 잇는다
 * build_megadome (5)   세계 최대 돔 경기장 지붕 완공 — 금빛 철골 돔에 지붕판이 하나씩 덮이고, 완공 순간 불꽃놀이와 관중 환호
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('build-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.2,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.2,0,PI/2)};
  const WORK=(i)=>GKOUT([0xff8a1a,0xf4d23a,0x3a6ab8][i%3],0x2a3a5a,{jacket:[0xff8a1a,0xf4d23a,0x3a6ab8][i%3],cap:0xffd23f,shoe:0x3a2a1a});
  /* 타워크레인 (몸통 · 지브 · 매단 짐) */
  const CRANE=(k,x,z,h,len,col)=>{for(let y=0;y<h;y+=2)for(const [a,b] of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])k.B(.14,2,.14,col,x+a,y+1,z+b,{ns:true});
    const top=new THREE.Group();top.position.set(x,h,z);k.root.add(top);const TB=Bx(top);TB(len,.6,.6,col,len/2-4,0,0);TB(4,.6,.6,col,-6,0,0);TB(2,1.4,1.4,0x3a3a42,-7.4,-.4,0);TB(1.4,1.4,1.4,0xd8d8e0,0,-1,0);TB(.3,3,.3,col,0,1.6,0);
    const rope=new THREE.Mesh(new THREE.BoxGeometry(.04,1,.04),new THREE.MeshBasicMaterial({color:0x1a1a1a}));top.add(rope);const load=new THREE.Group();top.add(load);return{top,rope,load}};

  /* ===================== 🏙️ 높이 555m 초고층 꼭대기 철골 공사 (4·5) ===================== */
  W(()=>{const k=init(GK('build_sky555',40,34,40,0x8a8a92,0x2a2a48,0x5a5a62,'concrete',{pos:[18,9,18],look:[-3,4,-6]},{hemi:.9,sun:.7},0x2a2a48,{x:1,y:0,z:2.4,yaw:-2.6}));const{B,M}=k;
    OPEN(k,['#2a2a6a','#8a5a9a','#f08a6a','#ffd08a']);
    /* 발아래 구름바다 + 먼 도시 첨탑 */
    const clouds=[];for(let i=0;i<30;i++){const c=SPH(k,4,0xffe8e0,-60+(i*17)%120,-6-(i%3),-60+(i*29)%90,0x5a3a3a,.85);c.scale.set(2.2,.45,1.4);clouds.push(c)}
    for(const [x,z,h] of[[-40,-50,18],[30,-56,24],[50,-30,12]])B(3,h,3,0x3a3a5a,x,h/2-12,z,{ns:true});
    /* 꼭대기 바닥 + 철골 기둥 · 보 (노랑·주황) */
    B(22,.4,18,0x7a7a82,0,-.2,-4);const COL=0xe8a020;
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-9+i*6,z=-11+j*6;B(.5,10,.5,COL,x,5,z);if(i<3){B(6,.4,.4,COL,x+3,4,z,{ns:true});B(6,.4,.4,COL,x+3,8,z,{ns:true})}if(j<2){B(.4,.4,6,COL,x,4,z+3,{ns:true});B(.4,.4,6,COL,x,8,z+3,{ns:true})}}
    for(let i=0;i<3;i++){const b=B(.12,7.2,.12,COL,-6+i*6,6,-11,{ns:true});b.rotation.z=.75}
    k.sign('높이 555m · 국내 최고층 타워 상량',0,11,-11.3,12,1,'#fff','#c83a1a',40);
    /* 타워크레인 + 흔들리며 올라가는 철골보 */
    const cr=CRANE(k,-14,-14,20,26,0xf4c020);const beam=new THREE.Mesh(new THREE.BoxGeometry(6,.4,.4),new THREE.MeshLambertMaterial({color:COL}));cr.load.add(beam);
    /* 용접 불꽃 + 작업자들 */
    const sp=[];const welders=[[-3,8.2,-11],[3,8.2,-5],[9,4.2,-11]];welders.forEach(([x,y,z])=>{for(let i=0;i<10;i++)sp.push({m:G(k,.06,.06,.06,[0xffe080,0xffffff,0xff9a2a][i%3],x,y,z),x,y,z,ph:i/10})});
    const wk=[[-3,7.4,-10.4],[3,7.4,-4.4],[9,3.4,-10.4]];wk.forEach(([x,y,z],i)=>addNpc(k.o,x,z,PI,{job:'건축·정비',tint:true,pose:'aim',y:y-3.4+.2,age:30+i*6,male:true,outfit:WORK(i)}));
    for(const [x,z,y] of[[-2.6,3.4,-2.8],[3.6,1.6,-2]])k.npc(x,z,y,'idle',true,40,WORK(x>0?1:0));
    const sun=k.M(new THREE.SphereGeometry(5,24,16),0xffd08a,30,8,-80,0xffa040);
    k.ticks.push(T=>{cr.top.rotation.y=Math.sin(T*.15)*.6;const q=(T*.1)%1,lift=q<.8?q/.8:1;const ry=-1-(1-lift)*14;cr.rope.position.set(10,ry/2,0);cr.rope.scale.y=Math.abs(ry);cr.load.position.set(10,ry-.2,0);cr.load.rotation.y=Math.sin(T*.8)*.4;
      sp.forEach(o=>{const p=(T*1.6+o.ph)%1;o.m.position.set(o.x+Math.cos(o.ph*30)*p*.8,o.y-p*p*1.6+p*.4,o.z+Math.sin(o.ph*30)*p*.8);o.m.visible=p<.8});clouds.forEach((c,i)=>c.position.x+=Math.sin(T*.1+i)*.005)});GFIN(k)});

  /* ===================== 🌉 해상 대교 마지막 상판 연결 (5) ===================== */
  W(()=>{const k=init(GK('build_seabridge',80,60,40,0x3a6aa8,0x8ac0f0,0x2a4a7a,'concrete',{pos:[30,16,28],look:[0,10,-4]},{hemi:1,sun:.9},0x8ac0f0,{x:6.4,y:8.4,z:2,yaw:-2.2}));const{B,M}=k;
    OPEN(k,['#2a6ad8','#7ab4f0','#e0f0fa']);
    /* 바다 + 반짝이는 물결 */
    const sea=k.M(new THREE.PlaneGeometry(400,300),0x2a6aa8,0,-.1,-60,0x0a2a4a);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<60;i++)gl.push(G(k,1.2,.03,.2,0xe8f4ff,-60+(i*37)%120,.05,-60+(i*23)%80));
    /* 상판 두 쪽 (가운데가 비었다) + 교각 */
    const DY=8,DZ=-4;B(80,1,6,0xd8d8dc,-44.3,DY,DZ);B(80,1,6,0xd8d8dc,44.3,DY,DZ);for(const s of[-1,1]){G(k,80,.05,.1,0xffd23f,s*44.3,DY+.55,DZ-2.6);G(k,80,.05,.1,0xffd23f,s*44.3,DY+.55,DZ+2.6)}
    for(const x of[-60,-40,-20,20,40,60])B(2,DY,3,0xb8b8c0,x,DY/2,DZ,{ns:true});
    /* 주탑 두 개 (A자) + 부채꼴 케이블 */
    const cab=[];for(const X of[-24,24]){for(const s of[-1,1]){const p=B(1.6,36,1.6,0xe8e8ec,X,18,DZ+s*3);p.rotation.x=s*-.06}B(2,1,7,0xe8e8ec,X,30,DZ);B(2,1,7,0xe8e8ec,X,14,DZ);
      for(let i=1;i<=9;i++)for(const d of[-1,1]){const x2=X+d*i*2.2;if(Math.abs(x2)<4.4)continue;const top=new THREE.Vector3(X,34-i*.6,DZ),bot=new THREE.Vector3(x2,DY+.5,DZ);
        const g=new THREE.BufferGeometry().setFromPoints([top,bot]);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xf4f4f8}));k.root.add(l);cab.push(l)}}
    /* 해상 크레인 바지선 + 들어 올려지는 마지막 상판 */
    B(16,2,10,0x3a3a42,0,.9,DZ+12);B(16,.2,10,0xc83a1a,0,1.95,DZ+12,{ns:true});const arm=B(1,26,1,0xf4c020,0,13,DZ+9);arm.rotation.x=-.35;B(3,2,3,0xf4c020,0,25,DZ+4.4);
    const seg=B(8.6,1,6,0xf4c020,0,0,DZ);const ropes=[];for(const dx of[-3,3]){const r=new THREE.Mesh(new THREE.BoxGeometry(.06,1,.06),new THREE.MeshBasicMaterial({color:0x1a1a1a}));k.root.add(r);ropes.push([r,dx])}
    /* 상판 위 작업자들 + 배 + 갈매기 */
    for(let i=0;i<6;i++)addNpc(k.o,5.6+i*1.2,DZ+(i%2?1.6:-1.6),-PI/2,{job:'건축·정비',tint:true,pose:i%2?'idle':'wave',y:DY+.5,age:28+i*4,male:i!==3,outfit:WORK(i)});
    const ships=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-50+i*40,0,-30-i*12);k.root.add(g);const SB=Bx(g);SB(8,1.6,2.6,[0xf4f4f6,0xc83a1a,0x2a4a7a][i],0,.6,0);SB(3,1.6,2,0xe8e8ec,-1.6,2,0);ships.push(g)}
    const gulls=[];for(let i=0;i<6;i++){const g=G(k,.6,.06,.16,0xffffff,0,0,0);gulls.push(g)}
    const st={t:0};const capIt=k.sign('해상 대교 마지막 상판 연결 · 총길이 21km',0,30,DZ-10,18,1.4,'#fff','#1a3a8a',52);
    k.ticks.push(T=>{st.t=T;const q=(T*.06)%1,up=Math.min(1,q/.75),y=1.2+up*(DY-1.2);seg.position.y=y;seg.rotation.y=(1-up)*Math.sin(T*.8)*.1;ropes.forEach(([r,dx])=>{const top=25,len=top-y-.5;r.position.set(dx*.2,y+.5+len/2,DZ+2);r.scale.y=len;r.rotation.x=-.2});
      gl.forEach((g,i)=>g.visible=Math.sin(T*1.5+i*1.3)>0);ships.forEach((s,i)=>s.position.x=-60+((T*1.5+i*40)%120));gulls.forEach((g,i)=>{const a=T*.4+i;g.position.set(Math.cos(a)*(14+i*2),18+Math.sin(T*2+i)*1.5,DZ-6+Math.sin(a)*8);g.rotation.y=-a;g.scale.x=.6+.4*Math.abs(Math.sin(T*6+i))})});GFIN(k)});

  /* ===================== 🏟️ 세계 최대 돔 경기장 지붕 완공 (5) ===================== */
  W(()=>{const k=init(GK('build_megadome',90,80,40,0x5a9a4a,0x1a2048,0x3a6a3a,'grass',{pos:[8.2,5.6,5],look:[-2,3,-14],keep:1},{hemi:.7,sun:.3},0x1a2048,{x:2,y:0,z:-2,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#0a0a2a','#2a2a6a','#6a4a8a','#e88a6a']);
    /* 관중석 고리 + 경기장 잔디 */
    const C={x:0,z:-14};const R=24;const stand=new THREE.Mesh(new THREE.CylinderGeometry(R+6,R,8,64,1,true),new THREE.MeshLambertMaterial({color:0x5a5e6a,side:THREE.DoubleSide}));stand.position.set(C.x,4,C.z);k.root.add(stand);
    const fld=k.M(new THREE.CircleGeometry(R-1,48),0x4a9a3a,C.x,.05,C.z);fld.rotation.x=-PI/2;for(let i=0;i<7;i++){const s=B(i%2?3.2:3.2,.02,30,i%2?0x5aaa4a:0x4a9a3a,C.x-9.6+i*3.2,.06,C.z,{ns:true})}
    /* 금빛 철골 돔 (경선 · 위선) */
    const dome=new THREE.Group();dome.position.set(C.x,8,C.z);k.root.add(dome);const DR=R+5;
    for(let i=0;i<24;i++){const a=i/24*PI*2;const arc=new THREE.Mesh(new THREE.TorusGeometry(DR,.25,6,48,PI/2),new THREE.MeshLambertMaterial({color:0xe8c050,emissive:0x3a2a08}));arc.rotation.set(0,a,0);arc.rotation.order='YXZ';arc.rotation.x=0;arc.rotation.z=0;
      const g=new THREE.Group();g.rotation.y=a;dome.add(g);arc.rotation.set(0,0,0);g.add(arc);arc.rotation.y=PI/2*0;arc.rotation.z=0}
    for(let j=1;j<=4;j++){const el=j/5*PI/2;const r=Math.cos(el)*DR,y=Math.sin(el)*DR;const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.22,6,64),new THREE.MeshLambertMaterial({color:0xe8c050,emissive:0x3a2a08}));ring.rotation.x=PI/2;ring.position.y=y;dome.add(ring)}
    /* 지붕판: 하나씩 덮인다 (반투명 유리) */
    const panels=[];for(let j=0;j<4;j++)for(let i=0;i<24;i++){const e0=j/5*PI/2,e1=(j+1)/5*PI/2,a0=i/24*PI*2;
      const geo=new THREE.SphereGeometry(DR-.3,4,2,a0,PI*2/24,PI/2-e1,e1-e0);const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0xa8d8ff,emissive:0x1a3a5a,transparent:true,opacity:.55,side:THREE.DoubleSide}));m.visible=false;dome.add(m);panels.push(m)}
    const cap=new THREE.Mesh(new THREE.SphereGeometry(DR-.3,24,4,0,PI*2,0,PI/2-4/5*PI/2),new THREE.MeshLambertMaterial({color:0xffe8a0,emissive:0x6a5010,transparent:true,opacity:.7,side:THREE.DoubleSide}));cap.visible=false;dome.add(cap);
    /* 크레인 3대 */
    const cranes=[[-34,-30],[34,-24],[-30,10]].map(([x,z])=>CRANE(k,x,z,34,22,0xf4c020));
    /* 경기장 안 관중 · 작업자 */
    const ppl=[];for(let i=0;i<120;i++){const a=i/120*PI*2,r=R-3+(i%3)*1.2;ppl.push({x:C.x+Math.cos(a)*r,z:C.z+Math.sin(a)*r,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),top:[0xff5a7a,0x6ad0ff,0xffd23f,0xf4f4f6,0x3aa86a][i%5],bottom:0x2a2a38,ph:i})}
    PEOPLE(k,ppl,{anim:'cheer'});for(let i=0;i<4;i++)k.npc(-3.4+i*1.4,-4.6-(i%2),.7,i%2?'idle':'wave',i!==2,30+i*5,WORK(i));
    /* 불꽃놀이 (완공 순간) */
    const fw=[];for(let f=0;f<6;f++){const g=[];for(let i=0;i<30;i++)g.push(G(k,.4,.4,.4,[0xff5a8a,0xffd23f,0x6aa8ff,0xb86aff,0x4aff8a,0xffffff][f],0,0,0));fw.push({g,x:-30+f*12,y:44+(f%2)*8,z:-30,ph:f*.17})}
    const st={t:0};const sg=k.sign('세계 최대 돔 경기장 「하늘마루」 지붕 완공',0,52,-50,30,2.4,'#ffd23f','#0a0a2a',92);
    k.ticks.push(T=>{const q=(T*.05)%1,n=Math.floor(Math.min(1,q/.7)*panels.length);panels.forEach((p,i)=>p.visible=i<n);const done=q>.72;cap.visible=done;
      cranes.forEach((c,i)=>{c.top.rotation.y=Math.sin(T*.2+i*2)*.8;const len=6+Math.sin(T*.5+i)*3;c.rope.position.set(10,-len/2,0);c.rope.scale.y=len;c.load.position.set(10,-len,0)});
      fw.forEach(o=>{const p=((T*.45+o.ph)%1);o.g.forEach((m,i)=>{const a=i/30*PI*2;m.position.set(o.x+Math.cos(a)*p*7,o.y+Math.sin(a)*p*7-p*p*3,o.z);m.visible=done&&p<.85;m.scale.setScalar(1-p*.6)})})});GFIN(k)});
})();
