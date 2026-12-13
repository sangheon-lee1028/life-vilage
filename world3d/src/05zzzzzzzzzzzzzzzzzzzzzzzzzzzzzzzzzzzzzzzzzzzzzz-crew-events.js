/* ===== 승무원 이벤트 장면 =====
 *  1~2단계 = 소형기(3-3 좌석, 복도 1개): 우는 아이 · 응급환자 · 난기류 · 생일 · 안전 시연 · 신입 비상탈출 훈련
 *  3~5단계 = 대형기(3-4-3 좌석, 복도 2개, 더 긴 동체): 같은 이벤트의 대형기 버전 + 대형기 기내 서비스 + 5단계 본부장 취임 축하
 *  해외 체류(레이오버)는 기종과 무관한 야경 거리 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const CREW=(f)=>GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0xd83a3a,skirt:!!f,shoe:0x111118});
  const PAX=(t,f)=>GKOUT(t,0x3a3a4a,{skirt:!!f});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em,op);

  /* ---- 기종별 객실 배치 ---- */
  const LAY={
    small:{big:false,W:14,D:7,H:3.6,rows:6,x0:-5.2,gx:1.6,ZL:[-2.7,-2.1,-1.5],ZM:[],ZR:[1.3,1.9,2.5],aisles:[-.1],AL:-.1,AR:-.1,camh:1},
    big:{big:true,W:26,D:13,H:4.8,rows:10,x0:-10.4,gx:2.0,ZL:[-5.1,-4.5,-3.9],ZM:[-2.4,-1.8,-1.2,-.6],ZR:[.9,1.5,2.1],aisles:[-3.2,.15],AL:-3.2,AR:.15,camh:1.7}
  };
  const SEATS=(L)=>L.ZL.concat(L.ZM,L.ZR);
  function cabin(k,L,cols,o){
    o=o||{};const{B}=k;const zs=SEATS(L);const wide=L.W-1;
    for(let r=0;r<L.rows;r++){const x=L.x0+r*L.gx,c=cols[r%cols.length];
      for(const z of zs){B(.8,.35,.55,c,x,.45,z);B(.16,1,.55,c,x+.36,.95,z);B(.12,.3,.4,0xe8ecf2,x+.37,1.5,z,{ns:true})}
      for(const [a,b] of[[L.ZL[0],L.ZL[2]],[L.ZR[0],L.ZR[L.ZR.length-1]],...(L.ZM.length?[[L.ZM[0],L.ZM[3]]]:[])])B(.1,.4,b-a+.55,0x8a9ab0,x-.1,.72,(a+b)/2,{ns:true})}
    for(const a of L.aisles)B(wide,.04,.9,o.carpet||0x6a1a2a,0,.03,a,{ns:true});
    for(let r=0;r<L.rows+1;r++)k.win(L.x0-.4+r*L.gx,L.big?2.2:1.75,k.zb+.04,.45,.62,o.sky||0xa8d8f8);
    if(o.bins){const zL=L.ZL[0]-.4,zR=L.ZR[L.ZR.length-1]+.4,yb=L.big?4.0:3.0;for(const z of[zL,zR]){B(wide,.55,1.2,0xf4f6fa,0,yb,z,{ns:true});B(wide,.06,1.2,0xcfd6e0,0,yb-.3,z,{ns:true})}}
    if(L.big){/* 대형기: 앞쪽 비즈니스 구역(흰 시트 + 칸막이) · 천장 조명 띠 · 기둥 */
      for(let r=0;r<2;r++)for(const z of[L.ZL[0],L.ZL[2],L.ZM[0],L.ZM[3],L.ZR[0],L.ZR[2]]){const x=L.x0-2.6+r*1.9;B(1.1,.45,.7,0xf4f0e8,x,.5,z);B(.2,1.2,.7,0xf4f0e8,x+.5,1.0,z)}
      B(.12,2.6,8,0xcfd6e0,L.x0-1.2,1.4,-1.4,{ns:true});
      for(const a of L.aisles)for(let i=0;i<9;i++)G(1.6,.05,.3,0xfff8e8,L.x0+i*2.6,L.H-.15,a,k.root)}
  }
  const pax=(k,x,z,i,pose,col,f)=>k.npc(x-.04,z,-PI/2,pose||'sit',!f,22+(i*7)%40,PAX(col||PAL[i%8],f));
  /* 객석 채우기(빈자리·특별 좌석 제외) */
  const fill=(k,L,pose,skip,every)=>{const zs=SEATS(L);let n=0;for(let r=0;r<L.rows;r++)for(let j=0;j<zs.length;j++){n++;if((r*7+j*3)%(every||2)!==0)continue;const x=L.x0+r*L.gx;if(skip&&skip(r,j,zs[j],x))continue;pax(k,x,zs[j],n,pose||'sit',PAL[(r+j)%8],(r+j)%2)}};
  const mk=(key,L,camBase,env,bg,fl,wl)=>init(GK(key,L.W,L.D,L.H,fl||0x2a4a7a,wl||0xe8ecf2,0x8a9ab0,'carpet',camBase,env,bg));

  /* ============ 😭 우는 아이 달래기 ============ */
  function kidCry(key,L){
    const k=mk(key,L,{pos:[L.x0+2*L.gx+3,L.big?7:4.6,L.AL+(L.big?10.6:7.7)],look:[L.x0+2*L.gx-.4,.9,L.AL]},{hemi:.4,sun:.12},0x0a1020,0x2a3a5a,0x2a3a5a);const{B,M,zb}=k;
    cabin(k,L,[0x2a4a7a,0x1f3a6a],{sky:0x0a1430,carpet:0x3a1a2a});
    for(let i=0;i<(L.big?60:30);i++)G(.05,.05,.03,0xffffff,L.x0-1+(i*3.1)%(L.W-2),.9+(i*5)%22/10+(L.big?.6:0),zb+.08,k.root);
    const wing=G(.18,.18,.1,0x3aff5a,L.x0+1,L.big?1.6:1.0,zb+.1,k.root);
    const rx=L.x0+2*L.gx,mz=L.ZL[2];
    fill(k,L,'sit',(r,j,z,x)=>r===2&&z===mz,2);
    pax(k,rx,mz,3,'sit',0xe8a0b8,true);B(.6,.1,.5,0xe8b0c0,rx-.1,.72,mz,{ns:true});
    k.lamp(rx-.4,L.big?3.2:2.6,mz,0xffe0a8,.9,6);G(.3,.06,.3,0xffe8b0,rx,L.big?3.5:2.9,mz,k.root);
    addNpc(k.o,rx-.15,L.AL,PI*.1,{pose:'idle',scale:.55,age:5,male:false,outfit:GKOUT(0xf4a8c0,0xf4a8c0,{skirt:true})});
    k.npc(rx-1.0,L.AL,PI/2*.9,'wave',false,29,CREW(true));
    const bear=grp(k,rx-.7,1.15,L.AL+.1);const bb=Bx(bear);bb(.3,.3,.26,0x8a5a2a,0,0,0,{ns:true});bb(.22,.22,.2,0x8a5a2a,0,.28,0,{ns:true});bb(.08,.08,.08,0x8a5a2a,-.1,.42,0,{ns:true});bb(.08,.08,.08,0x8a5a2a,.1,.42,0,{ns:true});
    const tears=[];for(let i=0;i<8;i++)tears.push(G(.05,.1,.05,0x6ac8ff,rx-.15,.9,L.AL+(i%2?.12:-.12),k.root));
    const hearts=[];for(let i=0;i<8;i++)hearts.push(G(.14,.14,.04,0xff6a9a,rx-.15,1,L.AL,k.root));
    const bub=k.sign('엉엉... ㅠㅠ',rx-.15,1.95,L.AL-.1,1.5,.5,'#fff','#3a5a9a',22,PI/2*.2),bub2=k.sign('헤헤 ♡',rx-.15,1.95,L.AL-.1,1.5,.5,'#fff','#e8608a',22,PI/2*.2);
    k.sign('좌석벨트',L.x0+8,L.H-.5,zb+.2,1.4,.3,'#ffd23f','#1a2a4a',16);const call=G(.16,.1,.1,0x3aaaff,rx+.1,L.big?3.2:2.45,mz,k.root);
    k.ticks.push((T)=>{const calm=(T%16)>9.5;tears.forEach((t,i)=>{t.visible=!calm;const u=((T*1.3+i*.17)%1);t.position.y=1.2-u*.8});hearts.forEach((h,i)=>{h.visible=calm;const u=((T*.7+i*.13)%1);h.position.set(rx-.15+Math.sin(i*3+T*2)*.4,1.2+u*1.2,L.AL+Math.cos(i*2)*.3);h.scale.setScalar(1-u*.5)});bub.visible=!calm;bub2.visible=calm;bear.position.y=1.15+Math.sin(T*3)*.06;bear.rotation.z=Math.sin(T*3)*.25;call.visible=Math.sin(T*3)>0;wing.visible=Math.sin(T*4)>0});
    GFIN(k);
  }

  /* ============ 🚑 기내 응급환자 ============ */
  function emergency(key,L){
    const xe=L.x0+2*L.gx,A=L.big?L.AR:L.AL;
    const k=mk(key,L,{pos:[xe+2.2,L.big?8.4:5.6,A+(L.big?8.6:6.5)],look:[xe-.2,.3,A]},{hemi:1,sun:.35},0xdfe8f4);const{B,M,zb}=k;
    cabin(k,L,[0x2a5aa8,0x1f4a8a],{sky:0x9fd0ff});
    fill(k,L,'sit',(r,j,z,x)=>Math.abs(x-xe)<1.9&&Math.abs(z-A)<2.4,2);
    addNpc(k.o,xe,A,PI/2,{pose:'sleep',y:.06,age:58,male:true,outfit:PAX(0x8a9ac8)});
    addNpc(k.o,xe+.3,A+.75,PI,{pose:'carry',age:42,male:false,outfit:GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6})});
    k.npc(xe-.6,A+.5,PI*1.4,'wave',true,35,CREW());k.npc(xe+.6,A-.8,0,'wave',false,31,CREW(true));
    for(const [dx,dz,a] of[[1.4,.7,PI*1.2],[-1.6,.6,PI*.8],[1.0,-1.0,PI*.4],[-1.4,-1.0,-PI*.3]])k.npc(xe+dx,A+dz,a,'idle',dx<0,30+Math.abs(dx*7|0)%20,PAX(PAL[Math.abs(dx*5|0)%8],dx>0));
    B(.9,.5,.4,0x1a8a3a,xe-.5,.25,A+1.0);glow(.5,.18,.04,0xffffff,xe-.5,.35,A+1.2,k.root);glow(.18,.4,.04,0xff2a2a,xe-.5,.35,A+1.22,k.root);
    cyl(k,.12,.12,.9,0x3aaa6a,xe+1.4,.45,A+1.0);
    const pa=k.sign('기내 의료인을 찾습니다',xe,L.H-.1,A,5,.5,'#fff','#c8281a',24,0);pa.rotation.x=-PI/2.6;pa.position.y=L.H-.2;
    const reds=[];for(let i=0;i<6;i++)reds.push(G(.3,.08,.3,0xff2a2a,L.x0+i*(L.W-3)/5,L.H-.2,A,k.root));
    const cl=k.lamp(xe,L.H-.6,A,0xff4a3a,.2,14);
    k.ticks.push((T)=>{const on=Math.sin(T*6)>0;pa.visible=on||Math.sin(T*6)>-.5;reds.forEach((r,i)=>r.visible=Math.sin(T*6+i*.5)>0);cl.intensity=on?1.2:.1});
    GFIN(k);
  }

  /* ============ ⛈️ 난기류 ============ */
  function turbulence(key,L){
    const A=L.big?L.AR:L.AL;
    const k=mk(key,L,{pos:[L.x0+(L.rows-.5)*L.gx+1.5,L.big?2.3:1.9,A],look:[L.x0-1,L.big?1.8:1.5,A-.1]},{hemi:.55,sun:.15},0x1a2230,0x2a3a5a,0xcfd4dc);const{B,M,zb}=k;
    cabin(k,L,[0x2a5aa8,0x1f4a8a],{sky:0x2a3444,bins:true});
    const fl=G(L.W-1,2.4,.05,0xffffff,0,L.big?2.2:1.8,zb+.12,k.root);fl.visible=false;
    const clouds=[];for(let i=0;i<(L.big?20:12);i++)clouds.push(M(new THREE.SphereGeometry(.7+(i%3)*.2,10,8),0x4a5060,L.x0+i*(L.W-3)/(L.big?19:11),1.2+((i*3)%5)*.3+(L.big?.8:0),zb-.3));
    fill(k,L,'sit',null,3);
    const cups=[],zs=SEATS(L);for(let r=0;r<L.rows;r++)cups.push(B(.1,.14,.1,0xf4f4f4,L.x0-.1+r*L.gx,.92,zs[(r*2)%zs.length],{ns:true}));
    const bins=[];for(let r=0;r<L.rows;r++)bins.push(B(1.3,.3,1.1,0xe8ecf2,L.x0+r*L.gx,(L.big?4.0:3.0)-.5,L.ZL[0]-.4,{ns:true}));
    const sb=G(.8,.28,.04,0xff3a2a,L.x0+3,L.H-.5,A,k.root);k.sign('FASTEN SEAT BELT · 난기류 주의',L.x0+7,L.H-.35,A,4,.35,'#ffd23f','#c8281a',18);
    k.chair(L.x0-2,A,0x1a2a4a);k.npc(L.x0-2,A,-PI/2,'sit',false,29,CREW(true));
    const lt=k.lamp(L.x0+4,L.H-.6,L.ZL[0],0xcfe4ff,.1,16);
    k.ticks.push((T)=>{const q=Math.floor(T*1.4)%11===0;fl.visible=q&&Math.sin(T*30)>0;lt.intensity=fl.visible?2.5:.1;sb.visible=Math.sin(T*5)>0;cups.forEach((c,i)=>{c.position.y=.95+Math.abs(Math.sin(T*9+i*1.7))*.22;c.rotation.z=Math.sin(T*11+i)*.4});bins.forEach((b,i)=>{b.position.y=(L.big?3.5:2.5)+Math.sin(T*25+i*2)*.025;b.rotation.z=Math.sin(T*19+i)*.012});clouds.forEach((c)=>{c.position.x+=.04;if(c.position.x>L.W/2)c.position.x=-L.W/2+1})});
    GFIN(k);
  }

  /* ============ 🎂 생일 서프라이즈 ============ */
  function birthday(key,L){
    const ax=L.x0+2.5*L.gx,bz=L.ZR[1],A=L.big?L.AR:L.AL;
    const k=mk(key,L,{pos:[ax-1.2,L.big?7:4.4,A+(L.big?10.4:8.2)],look:[ax,1,A]},{hemi:1,sun:.45},0xe8e0d0,0x3a4a6a,0xf4ecdc);const{B,M,zb}=k;
    cabin(k,L,[0x3a5aa8,0x2a4a8a],{sky:0xbfe4ff});
    k.sign('HAPPY BIRTHDAY!',ax,L.H-.3,A,4.4,.5,'#fff','#e8608a',26);
    for(let i=0;i<20;i++)G(.34,.24,.03,PAL[i%8],L.x0-1+i*(L.W-3)/19,L.H-.4-Math.sin(i/19*PI)*.3,A,k.root);
    pax(k,ax,bz,1,'cheers',0xf4c0d8,true);
    fill(k,L,'cheers',(r,j,z,x)=>Math.abs(x-ax)<.5&&z===bz,1);
    const cake=grp(k,ax-.15,1.05,bz-.9);const cb=Bx(cake);cb(.6,.22,.6,0xf4a8b8,0,0,0,{ns:true});cb(.42,.2,.42,0xf4e0c0,0,.2,0,{ns:true});cb(.03,.16,.03,0xffd23f,0,.38,0,{ns:true});const fl=glow(.07,.1,.07,0xffa83a,ax-.15,1.55,bz-.9,k.root);
    k.npc(ax-.15,bz-1.4,PI*.5,'wave',false,28,CREW(true));k.npc(ax-2.0,A,PI*.4,'cheers',true,35,CREW());k.npc(ax+1.2,A,-PI*.4,'wave',false,31,CREW(true));
    const bl=[];for(let i=0;i<8;i++){const m=M(new THREE.SphereGeometry(.28,10,8),PAL[i%8],ax-2.4+i*.7,2.2+(i%3)*.25,bz-.5);B(.01,1.3,.01,0xcccccc,ax-2.4+i*.7,1.5,bz-.5,{ns:true});bl.push(m)}
    GCONF(k,{x:ax,z:bz,w:8,d:5,h:L.H-.3,n:100,pal:[0xffd23f,0xe8608a,0x6ac8ff,0xffffff]});
    k.ticks.push((T)=>{fl.scale.y=.8+Math.abs(Math.sin(T*9))*.5;fl.visible=Math.sin(T*3)>-.8;bl.forEach((m,i)=>m.position.y=2.2+(i%3)*.25+Math.sin(T*1.6+i)*.1)});
    GFIN(k);
  }

  /* ============ 🧯 기내 안전 시연 ============ */
  function safety(key,L){
    const A=L.big?L.AR:L.AL,xs=L.x0+.6;
    const k=mk(key,L,{pos:[xs+6,L.big?7:4.4,A+(L.big?11:8.8)],look:[xs+1.6,1,A]},{hemi:1,sun:.35},0xdfe8f4);const{B,M,zb}=k;
    cabin(k,L,[0x2a5aa8,0x1f4a8a],{sky:0x9fd0ff});
    fill(k,L,'sit',(r)=>r===0,1);
    const masks=[];const zs=SEATS(L);for(let r=1;r<L.rows;r++)for(const z of[L.ZL[1],L.ZR[1]]){const g=grp(k,L.x0+r*L.gx,(L.big?3.6:2.7),z);const b=Bx(g);b(.02,.9,.02,0xf4d83a,0,-.45,0,{ns:true});b(.22,.18,.1,0xf4d83a,0,-.95,0,{ns:true});masks.push(g)}
    k.npc(xs-.9,A,PI/2,'wave',false,28,CREW(true));k.npc(xs,A-.8,PI*.6,'wave',true,33,CREW());
    B(.5,.7,.1,0xffa83a,xs-.9,1.15,A+.12,{ns:true});
    k.sign('안전 안내 · SAFETY DEMONSTRATION',xs+4,L.H-.3,A,5,.4,'#fff','#1a2a4a',20);
    k.ticks.push((T)=>masks.forEach((m,i)=>{m.rotation.z=Math.sin(T*1.8+i)*.12;m.rotation.x=Math.cos(T*1.4+i)*.08}));
    GFIN(k);
  }

  /* ============ 🍷 대형기 기내 서비스 (3~5단계 전용): 두 복도로 카트 두 대 ============ */
  function bigService(key,L){
    const k=mk(key,L,{pos:[L.x0+7,8.6,9.6],look:[L.x0+4.5,1,-1.6]},{hemi:1,sun:.4},0xdfe8f4);const{B,M,zb}=k;
    cabin(k,L,[0x2a5aa8,0x1f4a8a],{sky:0x9fd0ff});
    fill(k,L,'sit',null,1);
    k.sign('BUSINESS · ECONOMY  기내식 서비스',L.x0+6,L.H-.4,L.AL,6,.45,'#fff','#1a2a4a',22);
    const carts=[];for(const [z,sp,ph,fe] of[[L.AL,.9,0,false],[L.AR,.75,6,true]]){const g=grp(k,0,0,z);const b=Bx(g);b(.8,1.0,.6,0xc8ccd4,0,.5,0,{ns:true});b(.84,.06,.64,0x8a8e96,0,1.02,0,{ns:true});for(let i=0;i<4;i++)b(.7,.1,.5,[0xe8a838,0x3a8a4a,0xd83a3a,0xf4f4f4][i],0,.2+i*.2,0,{ns:true});for(let i=0;i<4;i++)b(.12,.14,.12,[0xf4ecdc,0xc8a070,0x9fd8ff,0x7a1a2a][i],-.25+i*.17,1.12,0,{ns:true});
      const p=addNpc(k.o,0,z,PI*1.5,{pose:'walk',age:30,male:fe,outfit:CREW(!fe)});const q=addNpc(k.o,0,z,PI*1.5,{pose:'walk',age:33,male:!fe,outfit:CREW(fe)});carts.push({g,p,q,z,sp,ph})}
    k.ticks.push((T)=>{for(const c of carts){const span=L.W-4,x=L.x0-2+((T*c.sp+c.ph)%span);c.g.position.x=x;placePerson(c.p,k.o.cx+x+1.1,0,c.z,-PI/2);placePerson(c.q,k.o.cx+x+2.1,0,c.z,-PI/2)}});
    GFIN(k);
  }

  kidCry('crew_kid_cry',LAY.small);emergency('crew_emergency',LAY.small);turbulence('crew_turbulence',LAY.small);safety('crew_safety',LAY.small);
  kidCry('crew_big_kid_cry',LAY.big);emergency('crew_big_emergency',LAY.big);turbulence('crew_big_turbulence',LAY.big);birthday('crew_big_birthday',LAY.big);safety('crew_big_safety',LAY.big);bigService('crew_big_service',LAY.big);

  /* ============ 🛟 신입 비상탈출 훈련 (1단계) ============ */
  (function(){
    const k=init(GK('crew_training',28,16,9,0x7a7a82,0xcfd4dc,0xe8c83a,'concrete',{pos:[15,8,15],look:[0,1.8,-2]},{hemi:1,sun:.5},0xd0d4dc));const{B,M,zb}=k;
    k.sign('CABIN CREW TRAINING · 비상 탈출 훈련',0,7.4,zb+.2,14,1,'#fff','#1a2a4a',34);
    B(6,2.8,6,0xe8ecf2,-8,1.4,-5);B(6.2,.3,6.2,0x1a2a4a,-8,2.95,-5,{ns:true});B(.2,2.4,3.4,0x15151c,-5,1.8,-5,{ns:true});B(.1,2,2.6,0x8a9ab0,-4.92,1.7,-5,{ns:true});
    for(let i=0;i<4;i++)k.win(-9.4+i*1.4,2,-1.94,.6,.7,0x9fd0ff);
    const slide=B(8.2,.45,2.2,0xff8a2a,-1,1.6,-5,{ns:true});slide.rotation.z=.36;B(8.2,.2,.3,0xe86a1a,-1,1.9,-6.1,{ns:true}).rotation.z=.36;B(8.2,.2,.3,0xe86a1a,-1,1.9,-3.9,{ns:true}).rotation.z=.36;
    B(8,.05,6,0x3a8ae8,9,.05,-4.5,{ns:true});B(7,.3,5,0x6ab4e8,9,.15,-4.5,{ns:true});const raft=B(2.4,.5,1.6,0xff8a2a,9,.5,-4.5,{ns:true});
    for(let i=0;i<6;i++){const x=-6+i*1.1;k.npc(x,2.2,face(x,2.2,-5,-5),i%2?'idle':'wave',i%2===0,23+i,CREW(i%3===0))}
    k.npc(0,4.4,PI,'wave',true,45,GKOUT(0xe8e8ee,0x1a2a4a,{jacket:0x1a2a4a,tie:0xd8b84a}));
    for(const x of[4,5.4]){k.npc(x,2.6,PI*.9,'idle',x>5,24,CREW(x>5));B(.5,.6,.1,0xffa83a,x,1.5,2.4,{ns:true})}
    const sl=addNpc(k.o,-5,-5,PI/2,{job:'승무원',pose:'idle',age:24,male:false,outfit:CREW(true),y:3});
    k.ticks.push((T)=>{const u=((T*.22)%1),x=-5+u*8,y=3.1-u*2.5;placePerson(sl,k.o.cx+x,Math.max(.4,y),-5,PI/2);raft.position.y=.5+Math.sin(T*1.5)*.05});
    k.plant(13,4,2);k.lamp(0,7,0,0xfff8e8,1.1,30);
    GFIN(k);
  })();

  /* ============ 🌃 해외 체류(레이오버): 호텔 앞 야경 거리 ============ */
  (function(){
    const k=init(GK('crew_layover',30,18,10,0x3a3a46,0x0a1228,0x1a1a2a,'asphalt',{pos:[15,7.5,15],look:[0,2.2,-3]},{hemi:.55,sun:.2},0x080c1c));const{B,M,zb}=k;
    B(18,9,3,0x4a4a5a,-4,4.5,-8);for(let r=0;r<5;r++)for(let c=0;c<9;c++)if((r*3+c*7)%5!==0)G(1,1,.06,0xffd88a,-11.2+c*1.9,1.2+r*1.5,-6.45,k.root);
    k.sign('GRAND HOTEL',-4,9.4,-6.4,7,1,'#ffe27a','#2a1a3a',44);B(4,3,.4,0x2a2a32,-4,1.5,-6.3);glow(3,2.4,.1,0xffd88a,-4,1.4,-6.1,k.root);
    for(const [x,c,t] of[[9,'#ff4a8a','RAMEN'],[12.4,'#4ad8ff','BAR'],[15.6,'#ffd23f','24H']]){B(3,4,2,0x3a3a46,x,2,-6);k.sign(t,x,4.6,-4.95,2.4,.9,'#fff',c,30)}
    for(let i=0;i<22;i++){const t=i/21;G(.18,.18,.18,[0xffe0a0,0xff9ac8,0x9ad8ff][i%3],-13+t*26,5.6-Math.sin(t*PI)*.9+.9,-1,k.root)}B(.14,5.6,.14,0x2a2a2a,-13,2.8,-1,{ns:true});B(.14,5.6,.14,0x2a2a2a,13,2.8,-1,{ns:true});
    for(const [x,z] of[[5,1.5],[9,2.2]]){B(.14,.9,.14,0x4a4a4a,x,.45,z);B(1.8,.1,1.8,0xf4f0e8,x,.95,z);for(let i=0;i<4;i++){const a=i/4*PI*2+.4,px=x+Math.cos(a)*1.4,pz=z+Math.sin(a)*1.4;k.chair(px,pz,0x6a3a2a);k.npc(px,pz,face(px,pz,x,z)+PI,'sit',i%2===0,27+i*3,GKOUT(PAL[(i+Math.floor(x))%8],0x2a2a3a))}glow(.4,.4,.4,0xffc86a,x,1.1,z,k.root)}
    for(let i=0;i<4;i++){k.walk([[-12,4+i*.6],[1,4+i*.6],[1,4.2+i*.6],[-12,4.2+i*.6]],.8+i*.05,i*7,i%2===0,26+i*3,GKOUT(0xe8e8ee,0x2a3a5a,{jacket:PAL[(i+1)%8]}))}
    const mist=[];for(let i=0;i<5;i++)mist.push(G(.3,.3,.3,0xfff0c0,-8+i*2,2,2,k.root));
    k.lamp(0,6,0,0xffe0a8,.7,28);k.plant(-12,3,2.5);
    k.ticks.push((T)=>{mist.forEach((m,i)=>{m.position.y=2+Math.sin(T*1.5+i)*.4})});
    GFIN(k);
  })();

  /* ============ 🏆 5단계 서비스 본부장 취임 축하 — 계류장 도열 환영 ============ */
  (function(){
    const k=init(GK('crew_hq_party',44,26,13,0x5a5a64,0xbfd8f0,0x6a7a8a,'asphalt',{pos:[27,12,31],look:[-1,3.4,-7]},{hemi:1,sun:.95},0xbfd8f0));const{B,M,zb}=k;
    const pl=grp(k,0,0,-9);const pb=Bx(pl);
    const fus=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,26,28),new THREE.MeshLambertMaterial({color:0xf4f6fa}));fus.rotation.z=PI/2;fus.position.set(0,3.6,0);pl.add(fus);
    const nose=new THREE.Mesh(new THREE.SphereGeometry(2.4,22,16),new THREE.MeshLambertMaterial({color:0xf4f6fa}));nose.scale.set(1.6,1,1);nose.position.set(-13,3.6,0);pl.add(nose);
    const tail=new THREE.Mesh(new THREE.ConeGeometry(2.4,6,22),new THREE.MeshLambertMaterial({color:0xf4f6fa}));tail.rotation.z=PI/2;tail.position.set(15.6,3.9,0);pl.add(tail);
    pb(26,.4,.1,0x1a3a8a,0,2.2,2.42,{ns:true});pb(26,.15,.1,0xd83a3a,0,1.9,2.43,{ns:true});
    for(let i=0;i<22;i++)pb(.55,.7,.06,0x3a5a8a,-9+i*.85,4.1,2.4,{ns:true});
    pb(5.4,.3,16,0xdde2ea,-1.4,2.2,0,{ns:true});pb(.5,3.6,3.2,0xf4f6fa,16.4,7.4,0);pb(.4,.4,4.4,0x1a3a8a,16.6,9.1,0,{ns:true});
    for(const z of[-6.5,6.5]){const e=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,3,18),new THREE.MeshLambertMaterial({color:0xe8ecf2}));e.rotation.z=PI/2;e.position.set(-2,1.6,z);pl.add(e)}
    canvasPlane(14,2.2,1400,220,(c,w,h)=>{c.fillStyle='#d8283a';c.fillRect(0,0,w,h);c.strokeStyle='#ffe27a';c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#fff';c.font="bold 74px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('서비스 본부장 취임을 축하합니다',w/2,h/2+4)},k.root,0,3.7,-9+2.5);
    const beacon=G(.5,.4,.5,0xff2a2a,0,6.2,-9,k.root);
    B(1.8,.3,6,0x8a8a94,-6.5,2.2,-3.5,{ns:true}).rotation.x=.4;B(2.4,2.4,2,0x8a8a94,-6.5,1.2,-6);
    B(3.4,.05,16,0xa81a2a,-6.5,.04,5.5,{ns:true});B(3.7,.04,16,0xd8b84a,-6.5,.02,5.5,{ns:true});
    for(let i=0;i<10;i++){const z=-1.5+i*1.55;k.npc(-8.8,z,PI/2,'cheers',i%2===0,25+i*2,CREW(i%2));k.npc(-4.2,z,-PI/2,'cheers',i%2===1,27+i*2,CREW(i%2===0))}
    k.walk([[-6.5,-2],[-6.5,12],[-6.5,12.1],[-6.5,-2]],.8,0,false,48,GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0xd8b84a,skirt:true}));
    const wand=[];for(const x of[2,6]){const g=grp(k,x,0,4);k.npc(x,4,PI,'wave',true,33,GKOUT(0xe8e8ee,0x2a3a5a,{jacket:0xffa83a,cap:0xffa83a}));wand.push(G(.08,.9,.08,0xff6a1a,.5,1.6,0,g))}
    const van=grp(k,0,0,-16);const vb=Bx(van);vb(3.6,1.6,1.8,0xf4f4f6,0,1.1,0,{ns:true});vb(1.4,1.2,1.7,0xd83a3a,-1.8,.9,0,{ns:true});vb(.5,.5,.2,0x1a1a1a,-1.2,.3,.9,{ns:true});vb(.5,.5,.2,0x1a1a1a,1.2,.3,.9,{ns:true});
    for(let i=0;i<4;i++)k.flag(10+i*3,-3,['#fff','#2a4a9a','#c83a3a','#1a3a8a'][i],['#c83a3a','#f4e8a8','#fff','#d8b84a'][i],6);
    const bl=[];for(let i=0;i<30;i++){const m=M(new THREE.SphereGeometry(.45,10,8),PAL[i%8],-13+Math.random()*26,Math.random()*10,4+Math.random()*9);m.userData.sp=.6+Math.random();bl.push(m)}
    GCONF(k,{x:-6,z:6,w:16,d:14,h:12,n:200,pal:[0xffd23f,0xe8403a,0xffffff,0x3a6ae8]});k.lamp(0,10,0,0xfff8e8,.9,40);
    k.ticks.push((T)=>{beacon.visible=Math.sin(T*3)>0;wand.forEach((w,i)=>{w.rotation.z=Math.sin(T*6+i*2)*.9});van.position.x=((T*1.2+10)%44)-22;bl.forEach(m=>{m.position.y=(m.position.y+.014*m.userData.sp)%12})});
    GFIN(k);
  })();
})();
