/* ===== 🎬 배우 5 · 🤸 곡예사 5 · 🎤 가수 4 전용 장면 (기존 레드카펫·시상식·서커스 갈라·스타디움과 다르게) =====
 *  actor_hollywood_set  배우 5 : 할리우드 블록버스터 촬영장 — 거대 로봇 모형, 크레인 카메라, 폭파 특수효과, 뒤집혀 나는 스턴트 차
 *  actor_open_cinema    배우 5 : 국민 배우 특별전 · 한강 야외 상영회 — 밤 강가, 대형 스크린, 빈백에 앉은 관객의 응원봉, 불꽃놀이
 *  acro_water_circus    곡예사 5: 대형 수상 서커스 — 원형 물 무대, 분수, 12m 다이빙대에서 떨어지는 다이버, 공중 링
 *  acro_skywalk         곡예사 5: 초고층 빌딩 사이 줄타기 생중계 — 밤하늘 와이어 위, 헬기 카메라, 아래서 휴대폰 든 군중
 *  singer_rooftop_live  가수 4  : 노을 지는 도심 옥상 게릴라 라이브 — 밴드, 이웃 옥상의 관객, 조명 빔
 *  singer_beachfest     가수 4  : 한여름 해변 페스티벌 — 바다 위 불꽃, 하트를 그리는 드론 쇼, 응원봉 물결 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const CREW=()=>GKOUT(0x2a2a2a,0x3a3a4a,{cap:0x2a2a2a});
  const OUT=(key,gc,gk,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,120,90,gc,0,gk);
    if(sky)canvasPlane(380,200,760,400,sky,root,0,50,-74).material.fog=false;
    const o=regScene(key,{root,cx,big:true,spots:{stand:spot,sit:spot},cam,env,bg:bgc});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};k.npc=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(o,x,z,yaw||0,{pose:pose||'idle',age:age||28,male:male!==false,outfit:outfit||CAS(PAL[Math.floor(RND()*8)]),y});return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const SPOT=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.12,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.46)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z,ry);
  /* 불꽃놀이: 솟아올라 터지고 떨어지는 불티 */
  const FW=(k,x,y,z,period,off,col,n)=>{const N=n||26,sp=[];const head=glow(.25,.25,.25,col,x,0,z,k.root);for(let i=0;i<N;i++)sp.push(glow(.18,.18,.18,col,x,y,z,k.root));
    k.ticks.push(T=>{const u=((T+off)%period)/period;const up=u<.25,v=up?u/.25:(u-.25)/.75;head.visible=up;if(up)head.position.y=y*v;
      sp.forEach((s,i)=>{s.visible=!up&&v<.85;if(s.visible){const a=i/N*PI*2,b=(i%5)/5*PI-PI/2,r=v*5;s.position.set(x+Math.cos(a)*Math.cos(b)*r,y+Math.sin(b)*r-v*v*3,z+Math.sin(a)*Math.cos(b)*r);s.scale.setScalar(1-v*.8)}})})};
  /* 응원봉: 사람 옆에 빛나는 막대가 흔들린다 */
  const LIGHTSTICKS=(k,pts,col)=>{const ls=pts.map(([x,y,z])=>glow(.1,.5,.1,col,x+.35,y,z,k.root));k.ticks.push(T=>ls.forEach((l,i)=>{l.rotation.z=Math.sin(T*4+i*.7)*.6}))};
  const SKY=(stops,stars)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);if(stars){c.fillStyle='#fff';for(let i=0;i<90;i++)c.fillRect((i*137)%w,(i*71)%(h*.7),2,2)}};
  const skyline=(k,z,n,h0,col,lit)=>{for(let i=0;i<n;i++){const w=4+(i%3)*2,h=h0+((i*37)%5)*4,x=-60+i*(120/n);k.B(w,h,4,col,x,h/2,z,{ns:true});if(lit)for(let r=1;r<h/3;r++)for(let c=0;c<Math.floor(w/1.6);c++)if((i+r+c)%3)glow(.6,.7,.05,[0xffe8a0,0xa8d8ff,0xfff4d0][(i+c)%3],x-w/2+.9+c*1.6,r*3,z+2.03,k.root)}};

  /* ================= 🎬 배우 5: 할리우드 블록버스터 촬영장 ================= */
  try{(function(){
    const k=OUT('actor_hollywood_set',0x6a6a70,'asphalt',SKY([[0,'#3a8ae8'],[.7,'#bfe0f8'],[1,'#fff0d0']]),{pos:[0,8,22],look:[0,6,-6]},{x:-2,y:0,z:2,yaw:0},{hemi:1,sun:.9},0xbfe0f8);const{B,M}=k;
    /* 거대한 그린 스크린 + 사운드 스테이지 */
    B(40,18,1,0x3ac85a,0,9,-20);B(44,22,4,0xe8e0d0,0,11,-23);BAN(k,'STAGE 7',-16,19,-20.4,6,1.4,'#2a2a2a','#fff','#e8c25a');
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)B(.3,.3,.06,0xffffff,-16+i*8,4+j*5,-19.45,{ns:true});
    /* 거대 로봇 모형 (9m) — 고개와 팔이 움직인다 */
    const rb=grp(k.root,8,0,-12),rbb=Bx(rb);rbb(1.4,4,1.4,0x8a9aa8,-1.2,2,0);rbb(1.4,4,1.4,0x8a9aa8,1.2,2,0);rbb(4.4,3.6,2.6,0xc8d0d8,0,5.8,0);rbb(3,.6,2.7,0xe8403a,0,5,0,{ns:true});glow(1.4,.8,.1,0x6ae8ff,0,6.4,1.33,rb);
    const head=grp(rb,0,8.4,0);Bx(head)(2,1.6,1.8,0xc8d0d8,0,0,0);glow(1.4,.3,.1,0xff3a3a,0,.1,.92,head);
    const armL=grp(rb,-2.8,7.2,0),armR=grp(rb,2.8,7.2,0);Bx(armL)(1.1,4,1.1,0x8a9aa8,0,-2,0);Bx(armR)(1.1,4,1.1,0x8a9aa8,0,-2,0);
    for(let i=0;i<3;i++)B(.2,10,.2,0x5a5a62,5+i*3,5,-14,{ns:true});
    /* 가짜 도시 거리 세트 */
    for(let i=0;i<4;i++){const h=6+(i%2)*3;B(5,h,1,[0xd8b898,0xa8b8c8,0xc8a888,0xb8c8b8][i],-18+i*5.4,h/2,-14);for(let r=0;r<h/2.4;r++)B(3.4,1.2,.1,0x4a6a8a,-18+i*5.4,1.6+r*2.4,-13.45,{ns:true})}
    /* 크레인 카메라 */
    const cr=grp(k.root,-6,0,2),cb=Bx(cr);cb(1.6,1,1.6,0x2a2a2a,0,.5,0);cb(.4,3,.4,0x3a3a3a,0,2,0);const arm=grp(cr,0,3.4,0);Bx(arm)(9,.3,.3,0xe8c25a,2.5,0,0);const cam=grp(arm,7,0,0);Bx(cam)(1,.8,.7,0x1a1a1a,0,-.6,0);Bx(cam)(.4,.4,.5,0x3a3a3a,.5,-.6,0);
    /* 폭파 특수효과 + 공중으로 뒤집히는 스턴트 차 */
    const car=grp(k.root,-10,0,-8),carb=Bx(car);carb(3.6,1,1.8,0xe8302a,0,.7,0);carb(2,.7,1.6,0x1a1a1a,-.2,1.4,0);
    const balls=[];for(let i=0;i<7;i++)balls.push(SPH(k,1,[0xffe07a,0xff9a2a,0xff5a1a,0x4a4a4a][i%4],-10+(i%3-1),1,-8,[0xaa8a20,0xaa5000,0xaa2a00,0][i%4],.9));const fl=new THREE.PointLight(0xff8a30,0,40);fl.position.set(-10,3,-6);k.root.add(fl);
    /* 감독 의자 · 붐 마이크 · 스태프 */
    B(1,1.2,.9,0x3a2a1a,2,.6,4);canvasPlane(.9,.4,90,40,(c,w,h)=>{c.fillStyle='#1a1a1a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 18px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('DIRECTOR',w/2,h/2)},k.root,2,1.4,4.46,PI);
    k.npc(2,4,PI,'sit',true,54,CREW());const boom=grp(k.root,1,2.8,1.4);Bx(boom)(.08,.08,4,0x3a3a3a,0,0,-2);Bx(boom)(.5,.3,.3,0x2a2a2a,0,0,-4);boom.rotation.x=.3;k.npc(1,1.8,PI,'idle',true,30,CREW());
    for(let i=0;i<6;i++)k.npc(-14+i*5.4,6+(i%2)*1.4,PI*(.9+(i%3)*.1),i%2?'film':'idle',i%2===0,24+i*5,CREW());
    BAN(k,'블록버스터 「ORBIT」 크랭크인',0,1.4,8,8,.9,'#1a1a1a','#e8c25a','#e8c25a');
    k.ticks.push(T=>{head.rotation.y=Math.sin(T*.6)*.5;armL.rotation.x=Math.sin(T*.8)*.6;armR.rotation.x=-Math.sin(T*.8+1)*.9;arm.rotation.z=Math.sin(T*.4)*.25;cr.rotation.y=Math.sin(T*.3)*.4;
      const u=(T%5)/5;const air=u>.1&&u<.45,v=(u-.1)/.35;car.position.set(-10+(air?v*3:u>=.45?3:0),air?Math.sin(v*PI)*5:0,-8);car.rotation.z=air?v*PI*2:0;
      const on=u>.08&&u<.4,w=(u-.08)/.32;balls.forEach((b,i)=>{b.visible=on;if(on){b.scale.setScalar(.4+w*(2+i*.3));b.material.opacity=.95*(1-w);b.position.y=1+w*(1+i*.5)}});fl.intensity=on?6*(1-w):0});
    GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  /* ================= 🎬 배우 5: 국민 배우 특별전 · 한강 야외 상영회 ================= */
  try{(function(){
    const k=OUT('actor_open_cinema',0x4a6a3a,'grass',SKY([[0,'#04081a'],[.7,'#1a2448'],[1,'#3a3a6a']],true),{pos:[0,7,24],look:[0,5,-6]},{x:0,y:1,z:-7.6,yaw:0},{hemi:.4,sun:.1},0x0a1028);const{B,M}=k;
    /* 강 + 건너편 도시 불빛 + 다리 */
    const river=k.M(new THREE.BoxGeometry(140,.1,24),0x1a3a6a,0,.05,-30,0x0a1a3a);skyline(k,-46,22,8,0x1a1e2a,true);
    for(let i=0;i<12;i++)B(.6,4,.6,0x3a3e4a,-44+i*8,2,-36,{ns:true});B(100,.6,2,0x3a3e4a,0,4,-36,{ns:true});for(let i=0;i<24;i++)glow(.3,.3,.3,[0xff6a9a,0x6ac8ff,0xf4d83a][i%3],-46+i*4,4.4,-35,k.root);
    /* 대형 야외 스크린: 출연작 장면이 바뀐다 */
    B(26,13,.6,0x1a1a1a,0,8.5,-10);for(const x of[-12,12])B(.6,8,.6,0x2a2a2a,x,4,-10,{ns:true});
    const st={t:0};canvasPlane(25,12,1250,600,(c,w,h)=>{const scenes=[['#2a1a3a','#e8608a','1999 · 첫 주연작'],['#1a3a2a','#6ae8a8','2008 · 천만 관객'],['#3a2a1a','#f4d83a','2016 · 해외 영화제 수상'],['#1a2a3a','#6ac8ff','2026 · 국민 배우 특별전']];const s=scenes[Math.floor(st.t/3)%4];
      const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,s[0]);g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#000';for(let i=0;i<w;i+=60){c.fillRect(i,0,36,28);c.fillRect(i,h-28,36,28)}
      c.fillStyle=s[1];c.beginPath();c.arc(w*.3,h*.52,140,0,PI*2);c.fill();c.fillStyle='#f3c9a0';c.beginPath();c.arc(w*.3,h*.46,70,0,PI*2);c.fill();c.fillStyle='#2b1d14';c.fillRect(w*.3-72,h*.46-80,144,50);
      c.fillStyle='#fff';c.font="bold 84px 'Malgun Gothic',sans-serif";c.fillText(s[2],w*.48,h*.5);c.font="40px 'Malgun Gothic',sans-serif";c.fillStyle=s[1];c.fillText('국민 배우 특별전 · 한강 야외 상영회',w*.48,h*.64)},k.root,0,8.5,-9.68);const scr=CPS[CPS.length-1];
    const scrL=new THREE.PointLight(0x8ab8ff,1.6,30);scrL.position.set(0,7,-4);k.root.add(scrL);
    /* 작은 무대 */
    B(8,1,3,0x2a2a3a,0,.5,-7.6);B(8.2,.06,3.2,0x8a1a2a,0,1.03,-7.6,{ns:true});
    /* 빈백에 앉은 관객 + 응원봉 */
    const pts=[];for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=-12+i*3+(r%2)*1.2,z=-2+r*2.8;{const c=PAL[(i+r)%8];SPH(k,.55,c,x,.26,z+.16).scale.set(1,.56,.66);/* 앉는 방석 */SPH(k,.38,c,x,.5,z+.54)}/* 등받이 쿠션 */if((i+r)%3!==2){k.npc(x,z,PI,'sit',(i+r)%2===0,18+((i*7+r*5)%40),CAS(PAL[(i+r+3)%8]));pts.push([x,1.4,z])}}
    LIGHTSTICKS(k,pts,0xff6aa8);
    /* 전구 줄 */
    for(let i=0;i<30;i++)glow(.2,.2,.2,0xfff0b0,-15+i,5.4-Math.sin(i/29*PI)*1.2,6,k.root);
    FW(k,-14,22,-30,4.2,0,0xff6a9a);FW(k,0,26,-34,4.6,1.4,0x6ac8ff);FW(k,14,22,-30,4.4,2.6,0xf4d83a);FW(k,-6,20,-32,5,3.3,0x6ae8a8);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){scr.run();nr=T+.5}scrL.intensity=1.3+.4*Math.sin(T*2)});GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  /* ================= 🤸 곡예사 5: 대형 수상 서커스 ================= */
  try{(function(){
    const k=OUT('acro_water_circus',0x14101a,null,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#05030a');g.addColorStop(1,'#1a0a2a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=['#ff4a9a','#6ac8ff','#f4d83a'][i%3];c.globalAlpha=.5;c.beginPath();c.arc((i*97)%w,(i*53)%(h*.6),3,0,6.3);c.fill()}c.globalAlpha=1},{pos:[0,11,24],look:[0,6,-2]},{x:0,y:1.2,z:-1,yaw:0},{hemi:.32,sun:.06},0x05030a);const{B,M}=k;
    /* 원형 객석 */
    for(let r=0;r<5;r++){const R=13+r*2.2;for(let i=0;i<22;i++){const a=PI*.15+i/21*PI*.7+PI;const x=Math.cos(a)*-R,z=Math.sin(a)*-R*.8+4;const fy=.1+r*.8,ya=Math.atan2(x,z)+PI;B(1.6,fy,1.4,0x3a1a2a,x,fy/2,z,{ns:true});B(.8,.5,.46,0x5a2a3a,x-Math.sin(ya)*.12,fy+.25,z-Math.cos(ya)*.12,{ns:true}).rotation.y=ya;/* 계단 바닥 + 다리 뒤에 걸상 */if((i+r)%2===0)k.npc(x,z,Math.atan2(x,z-0)+PI,(i+r)%5===0?'film':'sit',(i+r)%3===0,20+((i*3+r*9)%40),CAS(PAL[(i+r)%8]),.6+r*.8-.5)}}
    /* 원형 수조 + 물결 */
    const pool=k.M(new THREE.CylinderGeometry(10,10,1,40),0x1a6ab8,0,.5,-1,0x0a3a6a,.85);const rim=k.M(new THREE.TorusGeometry(10,.25,8,48),0xd8c8a8,0,1,-1);rim.rotation.x=PI/2;
    const rings=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(2,.05,6,40),new THREE.MeshBasicMaterial({color:0x9ae0ff,transparent:true,opacity:.6}));m.rotation.x=PI/2;m.position.set(0,1.02,-1);k.root.add(m);rings.push(m)}
    /* 가운데 떠 있는 무대 */
    k.M(new THREE.CylinderGeometry(2.2,2.2,1.2,24),0xe8c25a,0,.6,-1,0x5a4a10);
    /* 분수 (원을 따라 8개) */
    const fs=[];for(let i=0;i<8;i++){const a=i/8*PI*2;for(let j=0;j<10;j++)fs.push([SPH(k,.14,0xbfe8ff,0,0,0,0x3a6a8a,.8),Math.cos(a)*7,Math.sin(a)*7-1,j/10])}
    /* 12m 다이빙대 + 떨어지는 다이버 */
    B(1.2,14,1.2,0xc8c8d0,-12,7,-9);B(4,.3,1.2,0xe8e8ee,-10.4,14,-9);const diver=addNpc(k.o,-8.8,-9,PI/2,{job:'곡예사',tint:true,pose:'idle',age:26,male:true,outfit:GKOUT(0xe8403a,0xe8403a,{}),y:14.2});
    /* 공중 링 + 곡예사 */
    const hoop=grp(k.root,6,11,-4);const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.08,8,30),new THREE.MeshLambertMaterial({color:0xe8c25a,emissive:0x5a4a10}));hoop.add(ring);B(.04,12,.04,0xcfcfd8,6,17,-4,{ns:true});
    const aer=addNpc(k.o,6,-4,0,{job:'곡예사',tint:true,pose:'swing',age:24,male:false,outfit:GKOUT(0xe8608a,0xe8608a,{skirt:true}),y:9.6});
    /* 색 조명 */
    const beams=[];[[-8,0xff4a9a],[0,0x6ac8ff],[8,0xf4d83a],[-4,0x8a6aff],[4,0x6aff9a]].forEach(([x,c])=>beams.push(SPOT(k,x,20,-1,c,.12,2.4)));
    const pl=[];[[0xff4a9a,-6],[0x6ac8ff,6]].forEach(([c,x])=>{const l=new THREE.PointLight(c,1.4,30);l.position.set(x,10,-1);k.root.add(l);pl.push(l)});
    canvasPlane(12,1.4,1200,140,(c,w,h)=>{c.fillStyle='#0a0614';c.fillRect(0,0,w,h);c.fillStyle='#6ac8ff';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('AQUA · 물 위의 서커스',w/2,h/2+4)},k.root,0,19,-16);
    k.ticks.push(T=>{rings.forEach((m,i)=>{const u=(T*.35+i/4)%1;m.scale.setScalar(1+u*4);m.material.opacity=.6*(1-u)});
      fs.forEach(([m,x,z,o])=>{const u=(T*.9+o)%1;m.position.set(x*(1-u*.3),1+Math.sin(u*PI)*4.5,z*(1-u*.3)+(-1)*u*.3)});
      const d=(T%6)/6;if(diver.g){const fall=d>.3&&d<.6,v=(d-.3)/.3;diver.g.position.y=d<.3?14.2:fall?14.2-v*13.6:-5;diver.g.rotation.x=fall?v*PI*3:0}
      hoop.rotation.z=Math.sin(T*.8)*.5;hoop.rotation.y=T*.6;if(aer.g){aer.g.position.y=9.6+Math.sin(T*.8)*.4}
      beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i*1.3)*.4;b.rotation.x=Math.cos(T*.5+i)*.25});pl.forEach((l,i)=>l.intensity=1+.6*Math.sin(T*2+i*2))});
    GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  /* ================= 🤸 곡예사 5: 초고층 빌딩 사이 줄타기 생중계 ================= */
  try{(function(){
    const k=OUT('acro_skywalk',0x3a3a42,'asphalt',SKY([[0,'#02040c'],[.6,'#0e1834'],[1,'#3a2a5a']],true),{pos:[0,20,30],look:[0,27,-2]},{x:0,y:30.1,z:0,yaw:0},{hemi:.42,sun:.12},0x060a1a);const{B,M}=k;
    skyline(k,-30,18,14,0x141826,true);
    /* 두 초고층 빌딩 */
    for(const s of[-1,1]){const x=s*13;B(8,34,8,0x1e2638,x,17,-1);for(let r=0;r<11;r++)for(let c=0;c<3;c++)if((r+c)%2||r>8)glow(1.6,1.6,.05,0xffe8a0,x-2.6+c*2.6,2+r*3,3.03,k.root);B(9,.6,9,0x2a3448,x,34.3,-1,{ns:true});
      const bl=new THREE.PointLight(0xff2a2a,1,10);bl.position.set(x,35.5,-1);k.root.add(bl);glow(.3,.3,.3,0xff3a3a,x,35,-1,k.root)}
    BAN(k,'세계 최고 높이 줄타기 · 생중계',-13,26,3.1,7,1,'#1a0a2a','#fff','#ff4a9a');
    /* 와이어 + 균형봉 */
    const wire=B(18,.06,.06,0xd8d8e0,0,30,0,{ns:true});const pole=B(6,.08,.08,0xe8c25a,0,31.1,0.05,{ns:true});
    /* 헬기 카메라 + 탐조등 */
    const hg=grp(k.root,6,36,8),hb=Bx(hg);hb(3,1.2,1.2,0x2a2e3a,0,0,0);hb(2.4,.3,.3,0x2a2e3a,-2.4,.2,0);const rot=grp(hg,0,.8,0);Bx(rot)(6,.06,.3,0x0a0a0a,0,0,0);Bx(rot)(.3,.06,6,0x0a0a0a,0,0,0);
    const hl=new THREE.SpotLight(0xffffff,2.6,40,.22,.5);k.root.add(hl);k.root.add(hl.target);hl.target.position.set(0,30,0);
    const beams=[];for(const x of[-6,6]){const b=SPOT(k,x,30,6,0xcfe4ff,.08,3);beams.push(b)}
    /* 아래 군중: 휴대폰 불빛 */
    const ph=[];for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=-11+i*2+(r%2),z=6+r*2;k.npc(x,z,PI,i%3===0?'film':'wave',(i+r)%2===0,16+((i*5+r*7)%40),CAS(PAL[(i+r)%8]));ph.push(glow(.18,.28,.05,0xcfe4ff,x+.3,2.1,z-.3,k.root))}
    canvasPlane(2.4,1.2,240,120,(c,w,h)=>{c.fillStyle='#c82a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 52px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('● LIVE',w/2,h/2)},k.root,10,22,3.1);
    k.ticks.push(T=>{wire.position.y=30+Math.sin(T*1.6)*.06;pole.rotation.z=Math.sin(T*1.1)*.12;rot.rotation.y=T*16;hg.position.x=6+Math.sin(T*.4)*3;hl.position.copy(hg.position);beams.forEach((b,i)=>{b.rotation.z=(i?-1:1)*(.18+Math.sin(T*.6+i)*.06)});ph.forEach((p,i)=>p.visible=Math.sin(T*3+i)>-.6)});
    GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  /* ================= 🎤 가수 4: 노을 지는 도심 옥상 게릴라 라이브 ================= */
  try{(function(){
    const k=OUT('singer_rooftop_live',0x5a5a62,'stone',SKY([[0,'#2a2a6a'],[.45,'#e8604a'],[.8,'#f8b86a'],[1,'#ffe0b0']]),{pos:[0,11,15],look:[0,2.4,-4]},{x:0,y:.6,z:-3,yaw:0},{hemi:.8,sun:.6},0xf0a070);const{B,M}=k;
    /* 옥상 바닥 + 난간 */
    B(30,.2,20,0x7a7a82,0,.1,0,{ns:true});for(let i=0;i<16;i++)B(.12,1.1,.12,0xcfcfd8,-15+i*2,.65,10,{ns:true});B(30,.08,.08,0xcfcfd8,0,1.2,10,{ns:true});
    skyline(k,-30,16,4,0x4a3a58,false);skyline(k,-44,22,8,0x3a2e48,false);
    /* 이웃 옥상의 관객 */
    for(const [x,z,h] of[[-22,-8,4],[22,-6,3],[-20,8,2.5],[21,8,3.5]]){B(12,h,10,0x6a6470,x,h/2-4,z,{ns:true});for(let i=0;i<5;i++)k.npc(x-4+i*2,z+(i%2),Math.atan2(-x,-(z-(-3)))+0,'wave',i%2===0,18+i*6,CAS(PAL[(i+3)%8]),h-4)}
    /* 무대: 앰프 · 드럼 · 기타 */
    B(10,.6,5,0x2a2a32,0,.3,-3.4);for(const x of[-4.6,4.6]){B(1.4,2.4,1,0x14141a,x,1.8,-5);for(let j=0;j<2;j++)M(new THREE.CylinderGeometry(.4,.4,.1,16),0x3a3a3a,x,1.3+j*1,-4.48).rotation.x=PI/2}
    const kit=grp(k.root,0,.6,-5.4),kb=Bx(kit);kb(1,.8,.8,0xe8403a,0,.4,0);kb(.6,.3,.6,0xe8e8ee,-.8,.8,.2);kb(.6,.3,.6,0xe8e8ee,.8,.8,.2);kb(.8,.04,.8,0xe8c25a,-1,1.4,0,{ns:true});kb(.8,.04,.8,0xe8c25a,1,1.5,0,{ns:true});
    addNpc(k.o,0,-6.1,0,{pose:'drum',age:28,male:true,outfit:CAS(0x1a1a1a,0x2a2a3a),y:.6});addNpc(k.o,-2.6,-3.4,.3,{pose:'strum',age:26,male:false,outfit:CAS(0xe8e8ee,0x1a1a2a),y:.6});addNpc(k.o,2.6,-3.4,-.3,{pose:'strum',age:29,male:true,outfit:CAS(0x3a6ae8,0x1a1a2a),y:.6});
    BAN(k,'깜짝 옥상 라이브 · 지금 이 노래',0,5.4,-6.2,8,1,'#1a1a2a','#ffd27a','#ff8a4a');
    /* 옥상 위 관객 */
    const pts=[];for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=-10+i*2.5+(r%2),z=2+r*2.2;k.npc(x,z,PI,(i+r)%3===0?'film':'wave',(i+r)%2===0,17+((i*5+r*3)%30),CAS(PAL[(i+r*2)%8]),.2);pts.push([x,2.2,z])}
    LIGHTSTICKS(k,pts,0xffd27a);
    const beams=[];for(const [x,c] of[[-6,0xff8a4a],[6,0xff4a9a],[0,0xffe07a]])beams.push(SPOT(k,x,14,-5,c,.12,2));
    GCONF(k,{x:0,z:0,w:18,d:12,h:9,n:120,pal:[0xffd27a,0xff8a4a,0xffffff,0xff4a9a]});
    k.ticks.push(T=>{beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*1.1+i*2)*.5})});GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  /* ================= 🎤 가수 4: 한여름 해변 페스티벌 — 드론 하트 & 바다 불꽃 ================= */
  try{(function(){
    const k=OUT('singer_beachfest',0xe8c878,'sand',SKY([[0,'#02061a'],[.7,'#0a1a3a'],[1,'#1a3a6a']],true),{pos:[0,8,24],look:[0,6,-8]},{x:0,y:1.6,z:-8,yaw:0},{hemi:.42,sun:.12},0x040a1a);const{B,M}=k;
    /* 바다 + 파도 */
    const sea=k.M(new THREE.BoxGeometry(160,.2,60),0x0a2a5a,0,.1,-46,0x04142a);const waves=[];for(let i=0;i<5;i++){const w=B(120,.08,.4,0xbfe0ff,0,.25,-17-i*3,{ns:true});waves.push(w)}
    /* 대형 무대 + LED 벽 이퀄라이저 */
    B(22,1.6,8,0x1a1a24,0,.8,-9);for(const x of[-11,11]){B(.8,14,.8,0x2a2a32,x,7,-12,{ns:true})}B(23,.8,1,0x2a2a32,0,14,-12,{ns:true});
    const st={t:0};canvasPlane(20,9,1200,540,(c,w,h)=>{c.fillStyle='#04040c';c.fillRect(0,0,w,h);for(let i=0;i<30;i++){const bh=(.2+.8*Math.abs(Math.sin(st.t*3+i*.6)*Math.cos(st.t*1.3+i*.2)))*h*.7;const g=c.createLinearGradient(0,h,0,h-bh);g.addColorStop(0,'#ff4a9a');g.addColorStop(1,'#6ac8ff');c.fillStyle=g;c.fillRect(20+i*39,h-30-bh,28,bh)}
      c.fillStyle='#fff';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('SUMMER WAVE FESTIVAL',w/2,90)},k.root,0,7.4,-11.5);const scr=CPS[CPS.length-1];
    /* 드론 쇼: 흩어졌다가 하트로 모인다 */
    const N=60,dr=[];for(let i=0;i<N;i++){const t=i/N*PI*2;const hx=16*Math.pow(Math.sin(t),3),hy=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);dr.push([glow(.3,.3,.3,i%2?0xff4a9a:0xff8ac8,0,0,0,k.root),hx*.55,hy*.55+19,(RND()-.5)*40,18+RND()*16,RND()])}
    /* 바다 위 불꽃 */
    FW(k,-26,24,-40,4.4,0,0xff6a9a,30);FW(k,26,24,-40,4.6,1.5,0x6ac8ff,30);FW(k,-14,28,-44,5,2.7,0xf4d83a,30);FW(k,14,28,-44,4.8,3.6,0x6ae8a8,30);
    /* 응원봉 물결 관객 */
    const pts=[];for(let r=0;r<5;r++)for(let i=0;i<12;i++){const x=-16+i*2.9+(r%2)*1.4,z=-1+r*2.4;k.npc(x,z,PI,(i+r)%4===0?'peace':'wave',(i+r)%2===0,16+((i*3+r*7)%25),CAS(PAL[(i+r)%8],0xe8e8ee));pts.push([x,2.1,z])}
    LIGHTSTICKS(k,pts,0x6ac8ff);
    const beams=[];for(const [x,c] of[[-9,0xff4a9a],[-3,0x6ac8ff],[3,0xf4d83a],[9,0x6ae8a8]])beams.push(SPOT(k,x,18,-9,c,.13,2.2));
    for(const x of[-28,-20,20,28])palmIn(k.root,x,-6,1.3);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){scr.run();nr=T+.08}waves.forEach((w,i)=>{w.position.z=-17-i*3+Math.sin(T*1.2+i)*.6});beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*1.3+i*1.7)*.5});
      const u=(T%14)/14,form=u<.15?u/.15:u<.7?1:u<.85?1-(u-.7)/.15:0;dr.forEach(([m,hx,hy,rx,ry,o])=>{const e=form*form*(3-2*form);m.position.set(rx+(hx-rx)*e,ry+(hy-ry)*e+Math.sin(T*2+o*9)*.2*(1-e),-24)})});
    GFIN(k);
  })()}catch(e){console.warn('stars scene',e)}

  try{Object.assign(PLACE_N,{actor_hollywood_set:'할리우드 블록버스터 촬영장',actor_open_cinema:'한강 야외 상영회 (특별전)',acro_water_circus:'수상 서커스',acro_skywalk:'초고층 줄타기 생중계',singer_rooftop_live:'옥상 게릴라 라이브',singer_beachfest:'해변 페스티벌'})}catch(e){}
})();
