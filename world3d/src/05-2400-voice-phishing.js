/* ===== 📞 보이스피싱 총책(음지 직업) 장면 14개 — 허구의 범죄 이야기 =====
 * 1: vp_locker, vp_gosiwon                 2: vp_basement                  3: vp_floor, vp_compound
 * 1-2: vp_booth, vp_parasol                2-3: vp_van
 * 3-4: vp_burn                             4: vp_vault
 * 4-5: vp_tower, vp_jet                    5: vp_gala, vp_island
 * 사람·회사·장소는 모두 지어낸 것. 속이는 말이나 수법은 그리지 않는다.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {CAS,DARKC,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,bulb,beg,wheel,van,moto,streetlamp,pole,vending,bins,acunit,pipe,cone,drum,clock,calendar,files,cooler2,rack,fan,exting,board,sofa,seat,desk,cctv,tripod,blinds,nightwin,bed,counter,cup,snack,bag,carton,sedan,star,flashcam}=window.VILKIT;
  const PI=Math.PI, JOBN='보이스피싱 총책';
  /* 부하: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('phishing scene '+name,e)}};
  const N=(k,x,z,yaw,pose,i,of,y)=>{k.o.snapSit=1;return addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:i%4!==2,age:23+(i*7)%24,outfit:of||J(),job:of&&of._job,y:y})};

  /* ---------- 돈 · 금 ---------- */
  /* 지폐 묶음 쌓기: 층마다 한 덩어리 + 띠지 */
  const cash=(k,x,y,z,nx,ny,nz,p)=>{const g=grp(p||k.root,x,y,z),b=Bx(g),w=nx*.34,d=nz*.2;for(let i=0;i<ny;i++){const o=((i*7)%3-1)*.012;b(w-.02,.095,d-.02,i%2?0x5a9a62:0x6fb474,o,.05+i*.1,-o)}
    for(let i=0;i<nx;i++){b(.07,.012,d,0xf4f0d8,-w/2+.17+i*.34,ny*.1+.004,0);b(.07,ny*.1,.008,0xf4f0d8,-w/2+.17+i*.34,ny*.05,d/2+.002)}return g};
  /* 금괴 피라미드 */
  const gold=(k,x,y,z,n)=>{for(let r=0;r<n;r++)for(let i=0;i<n-r;i++){const g=glow(.42,.15,.24,(i+r)%2?0xe8b838:0xf8d058,x+(i-(n-r-1)/2)*.46,y+.08+r*.16,z,k.root);g.userData.extra=0}};
  /* 돈 더미 (원뿔 모양) */
  const pile=(k,x,z,R,H,y)=>{const y0=y||0,n=Math.round(R*(R+H)*42);CYL(k,R*.1,R*.86,H*.8,0x3f7a4a,x,y0+H*.4,z);for(let i=0;i<n;i++){const q=1-Math.sqrt((i*.7548)%1),a=i*2.39996,r=R*(1-q)*(.96+((i*7)%3)*.05);const m=k.B(.34,.1,.19,i%9===0?0xd8b84a:i%2?0x5a9a62:0x7cc280,x+Math.cos(a)*r,y0+q*H*.92+.06,z+Math.sin(a)*r,{ns:true});m.rotation.y=a*3}};
  /* 흩날리는 지폐 */
  const rain=(k,cx,cz,rx,rz,H,n)=>{for(let i=0;i<n;i++){const m=glow(.26,.015,.14,i%5===0?0xf4d870:0x8ad894,cx,H,cz,k.root);m.userData.extra=1;const x=cx+((i*.618)%1-.5)*rx*2,z=cz+((i*.5698)%1-.5)*rz*2;k.ticks.push(T=>{const q=(T*.12+(i*.531)%1)%1;m.position.set(x+Math.sin(T*1.7+i)*.3,H*(1-q),z);m.rotation.set(T*2+i,i,T*1.3)})}};
  /* 돈 세는 기계 */
  const counterM=(k,x,y,z)=>{k.B(.62,.34,.46,0x2a2e36,x,y+.17,z);const t=k.B(.34,.1,.2,0x6fb474,x,y+.44,z-.08,{ns:true});t.rotation.x=-.4;glow(.2,.08,.02,0x60ff90,x,y+.2,z+.24,k.root);const f=glow(.3,.02,.16,0x8ad894,x,y+.36,z+.2,k.root);k.ticks.push(S=>f.position.z=z+.1+((S*5+x)%1)*.16)};

  /* ---------- 화면 · 통신 ---------- */
  const screen=(k,x,y,z,w,h,draw,ry)=>{const g=grp(k.root,x,y,z);g.rotation.y=ry||0;Bx(g)(w+.16,h+.16,.08,0x14141a,0,0,0);canvasPlane(w,h,Math.round(w*70),Math.round(h*70),draw,g,0,0,.05);return g};
  const txt=(c,t,x,y,s,col,al)=>{c.fillStyle=col||'#fff';c.font=`bold ${s}px 'Malgun Gothic',sans-serif`;c.textAlign=al||'center';c.textBaseline='middle';c.fillText(t,x,y)};
  /* 세계 지도 전광판: 거점 불빛 */
  const worldmap=(c,w,h)=>{c.fillStyle='#061226';c.fillRect(0,0,w,h);c.fillStyle='#1c4a78';for(const [x,y,rx,ry] of[[.18,.36,.12,.18],[.27,.68,.06,.2],[.5,.3,.08,.12],[.52,.6,.08,.2],[.7,.36,.17,.2],[.83,.72,.08,.1]]){c.beginPath();c.ellipse(x*w,y*h,rx*w,ry*h,0,0,PI*2);c.fill()}
    const P=[[.16,.32],[.25,.64],[.49,.28],[.54,.58],[.66,.4],[.78,.34],[.84,.72]];c.strokeStyle='#f4c430';c.lineWidth=2;for(const [x,y] of P){c.beginPath();c.moveTo(.72*w,.46*h);c.quadraticCurveTo((x+.72)/2*w,(Math.min(y,.46)-.22)*h,x*w,y*h);c.stroke();c.fillStyle='#ff4a3a';c.beginPath();c.arc(x*w,y*h,6,0,PI*2);c.fill()}
    txt(c,'거점 27개국',w*.12,h*.9,h*.09,'#f4d878');txt(c,'실시간 입금 ▲',w*.84,h*.92,h*.09,'#7cf0a0')};
  /* 지명수배 뉴스 */
  const wanted=(c,w,h)=>{c.fillStyle='#8a0a14';c.fillRect(0,0,w,h);c.fillStyle='#101018';c.fillRect(w*.05,h*.2,w*.34,h*.62);c.fillStyle='#e8c8a8';c.beginPath();c.arc(w*.22,h*.42,h*.13,0,PI*2);c.fill();c.fillStyle='#14141a';c.fillRect(w*.13,h*.37,w*.18,h*.07);c.fillRect(w*.12,h*.58,w*.2,h*.24);
    txt(c,'속보',w*.14,h*.1,h*.1,'#ffe060');txt(c,'세계 수배 1순위',w*.68,h*.34,h*.12);txt(c,'일명 "그 목소리"',w*.68,h*.52,h*.095,'#ffd0d0');txt(c,'현상금 500억',w*.68,h*.72,h*.13,'#ffe060')};
  const phoneD=(k,x,y,z)=>{k.B(.16,.03,.28,0x0e0e14,x,y+.015,z,{ns:true});glow(.12,.006,.22,0x50e8b0,x,y+.034,z,k.root)};
  /* 중계기 선반: 깜박이는 상자 */
  const simrack=(k,x,z)=>{for(const s of[-.6,.6])k.B(.07,2,.5,0x3a3d44,x+s,1,z);for(let r=0;r<4;r++){const y=.3+r*.48;k.B(1.2,.05,.5,0x3a3d44,x,y,z);for(let i=0;i<3;i++){k.B(.32,.18,.3,0x1c1e26,x-.38+i*.38,y+.12,z);const g=glow(.04,.04,.02,(i+r)%3?0x40ff90:0xff4a4a,x-.46+i*.38,y+.15,z+.16,k.root);k.ticks.push(T=>g.visible=((T*(1.5+i*.4)+r+i)%1)<.7);for(const s of[-.07,.07])k.B(.015,.26,.015,0x8a929c,x-.38+i*.38+s,y+.34,z-.1,{ns:true})}}};
  /* 일하는 자리: yaw(0 또는 PI) 쪽을 보고 앉고, 앞에 책상 */
  const station=(k,x,z,yaw,i,of)=>{const d=yaw?-1:1;seat(k,x,z,yaw,0x2a3a42);desk(k,x,z+d*.85,1.5,.7,0x55585f);phoneD(k,x+.4,.815,z+d*.8);const g=grp(k.root,x-.42,.815,z+d*.95),b=Bx(g);b(.46,.3,.04,0x14141a,0,.24,0);b(.06,.1,.05,0x22252a,0,.05,0,{ns:true});glow(.4,.24,.01,0x2a8a7a,0,.24,-d*.026,g);
    for(let j=0;j<3;j++)k.B(.18,.008,.24,0xf4f4f0,x+.05+j*.03,.82+j*.008,z+d*.8,{ns:true});if(i!==null)N(k,x,z,yaw,'study',i,of)};
  const guard=(k,x,z,yaw,i,y)=>N(k,x,z,yaw,'idle',i,J(DARKC(i%2?0x17171d:0x23262e)),y);
  const palm=(k,x,z,s)=>{CYL(k,.14*s,.24*s,3.4*s,0x6a4a2a,x,1.7*s,z);for(let i=0;i<7;i++){const g=grp(k.root,x,3.4*s,z);g.rotation.y=i*.9;const l=Bx(g)(1.8*s,.06,.45*s,0x2a7a34,.85*s,-.18*s,0);l.rotation.z=-.3}};

  /* ============ 1: 지하철 물품보관함 — 수거 심부름 (평범해 보이는 알바) ============ */
  W('vp_locker',()=>{
    const k=IN('vp_locker',15,11,5,0x9a9aa2,0xd8d4c8,0x2a8a5a,'tile',{pos:[4.2,4.6,9.4],look:[-.3,1.3,-1.6]},{hemi:.95,sun:.3},0x2a2e36,{x:-.6,y:0,z:-1.2,yaw:.5});const{B,zb}=k;
    k.sign('○○역 3번 출구 · 물품보관함',-.6,4.35,zb+.2,6,.65,'#fff','#2a8a5a');
    for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=-4.6+i*.82,y=.35+j*.62,open=i===3&&j===1;B(.78,.58,.5,open?0x22252a:(i+j)%2?0x8a9ab0:0x98a8bc,x,y,zb+.45);if(!open){B(.1,.06,.03,0x22252a,x+.24,y,zb+.72,{ns:true});glow(.06,.06,.02,(i*3+j)%4?0x40ff90:0xff5a4a,x-.24,y+.18,zb+.72,k.root)}}
    B(.76,.56,.05,0x98a8bc,-2.5,.97,zb+1.05,{ns:true}).rotation.y=1.2;cash(k,-2.14,.72,zb+.6,1,3,2);
    bag(k,.4,0,-1.1);N(k,3.6,-.6,-1.9,'walk',1,CAS(0x8a5a6a));N(k,5,1.6,-1.7,'walk',2,CAS(0x5a7a5a));N(k,-5.6,1,1.2,'gaze',3,CAS(0x4a4a55));
    N(k,-3.2,-2.2,.9,'idle',5,J(CAS(0x22222a)));
    vending(k,5.4,zb+.6,0x1a5ac8);bins(k,2.4,zb+.7);clock(k,3.2,3.8,zb+.2,6,40);cctv(k,6,4,zb+.4,-.5);exting(k,-6.9,zb+.6);
    for(const x of[-6,6]){B(.4,5,.4,0xc8c4b8,x,2.5,-1.6)}for(let i=0;i<12;i++)B(.5,.02,.5,0xf4c430,-6+i*1.1,.02,2.6,{ns:true});
    k.lamp(0,4,0,0xf4f8ff,.8,12);GFIN(k);
  });

  /* ============ 1: 좁은 고시원 — "고수익 알바" 공고 (평범) ============ */
  W('vp_gosiwon',()=>{
    const k=IN('vp_gosiwon',9,8,4.4,0x8a6a48,0xc8bca8,0x5a4a3a,'wood',{pos:[3.4,4.2,7],look:[-.3,1.2,-1]},{hemi:.65,sun:.18},0x14141c,{x:-.4,z:-1.6,yaw:0,h:.52});const{B,zb}=k;DARK(k,0x0e1018);
    k.o.spots.sit={x:-.4,z:-1.6,yaw:0,h:.52};k.o.spots.stand={x:1,y:0,z:.6,yaw:-.3};
    seat(k,-.4,-1.6,0,0x3a4a6a);desk(k,-.4,-.7,1.9,.8,0x7a5a3a);phoneD(k,-.55,.815,-.85);snack(k,.3,.815,-.65);cup(k,-1.2,.815,-.6,0x5a8ab0);
    for(let i=0;i<5;i++)B(.2,.005,.28,i%2?0xf4f4f0:0xf4e8c0,-1+i*.1,.82+i*.006,-.55,{ns:true}).rotation.y=i*.5;
    screen(k,1.3,2.5,zb+.2,2,1.4,(c,w,h)=>{c.fillStyle='#f4d83a';c.fillRect(0,0,w,h);txt(c,'고수익 알바',w/2,h*.22,h*.18,'#14141a');txt(c,'일당 50만원!',w/2,h*.5,h*.2,'#c81a2a');txt(c,'전달만 하면 끝',w/2,h*.78,h*.13,'#14141a')});
    nightwin(k,-2.6,2.6,zb+.16,1.4,1.2);bed(k,2.9,-1.6);rack(k,-3.7,-2.6);carton(k,-3.7,1.4,3);fan(k,-2.8,.4);
    for(let i=0;i<6;i++)B(.26,.02,.34,0xf0e8d8,-2.2+i*.55,.02,.9+((i*7)%4)*.3,{ns:true}).rotation.y=i;
    clock(k,-.6,3.6,zb+.2,3,10);calendar(k,3.6,2.9,zb+.2,'4월');
    bulb(k,-.4,3.1,-.6,0xffd890,.85);k.lamp(-.4,1.6,-.8,0x8ab8ff,.45,5);GFIN(k);
  });

  /* ============ 1-2: 첫 전화 연습 — 팀장이 지켜본다 (평범, 살짝) ============ */
  W('vp_booth',()=>{
    const k=IN('vp_booth',15,11,5,0x6a6a72,0xbcc4cc,0x2a6a7a,'tile',{pos:[4.6,5,9.4],look:[-.2,1.1,-1.4]},{hemi:.85,sun:.3},0x22262e,{x:0,z:-1,yaw:0,h:.52});const{B,zb}=k;
    k.o.spots.sit={x:0,z:-1,yaw:0,h:.52};k.o.spots.stand={x:1.8,y:0,z:1.4,yaw:-.5};
    station(k,0,-1,0,null);station(k,-3,-1,0,1);station(k,3,-1,0,2);station(k,-3,-3.6,0,3);station(k,0,-3.6,0,4);station(k,3,-3.6,0,6);
    for(const x of[-4.5,-1.5,1.5,4.5])for(const z of[-.4,-3])B(.08,1.3,1.6,0x8aa0a8,x,.65,z);
    N(k,-1.6,1.2,2.5,'gaze',5,J(DARKC(0x23262e)));
    board(k,-2.6,2.9,zb+.18,3.6,1.6,'신입 첫 주 목표',['1. 또박또박 읽기','2. 떨지 않기','3. 먼저 끊지 않기']);k.sign('○○ 컨설팅',2.8,4.2,zb+.2,3,.65,'#fff','#2a6a7a');
    clock(k,.6,4,zb+.2,9,5);cooler2(k,5.8,zb+.7);files(k,-6.8,zb+.6,2);blinds(k,4.6,2.6,zb+.18,2,1.6);exting(k,6.8,3);k.plant(-6.4,2.6,1);
    k.lamp(0,4,-1,0xf4f8ff,.8,12);GFIN(k);
  });

  /* ============ 1-2: 편의점 파라솔 — 첫 일당 세기 (평범, 살짝) ============ */
  W('vp_parasol',()=>{
    const k=OUT('vp_parasol',0x3a3c44,null,{pos:[4.8,4.6,9.4],look:[-.3,1.3,-1.4]},{x:-1.1,y:0,z:.4,yaw:PI/2},{hemi:.55,sun:.15},0x0a0e1a);const{B}=k;DARK(k,0x0a0e1a);
    k.o.spots.sit={x:-1.1,z:.4,yaw:PI/2,h:.52};k.o.spots.stand={x:-2.4,y:0,z:1.8,yaw:.6};
    B(9,3.6,1,0xd8dce0,0,1.8,-5);for(let i=0;i<4;i++){glow(1.7,2,.04,0xcfeaf4,-3+i*2,1.2,-4.48,k.root);B(.1,2.2,.08,0x55585f,-4+i*2,1.2,-4.44,{ns:true})}BAN(k,'24시 ○○편의점',0,3.1,-4.44,5,.7,'#2a6ac8','#fff','#3ac87a');
    desk(k,0,.4,1.3,1.1,0xd8dce0);seat(k,-1.1,.4,PI/2,0xc8302a);seat(k,1.1,.4,-PI/2,0xc8302a);
    CYL(k,.04,.04,2.6,0x8a929c,0,1.3,-.25);CYL(k,.1,1.6,.6,0x2a8a5a,0,2.8,-.25);
    bag(k,-.2,.815,.2);cash(k,.2,.815,.6,1,2,1);cash(k,-.3,.815,.65,1,4,1);cup(k,.4,.815,.1,0xe8a020);
    N(k,1.1,.4,-PI/2,'sit',1,J(CAS(0x2a2a32)));
    N(k,3.8,-1.6,-1.2,'smoke',3,J(CAS(0x3a3a46)));N(k,-4.6,-2.6,1,'idle',4,CAS(0x6a8a5a));
    moto(k,4.2,1.4,PI-.4,0x2a2a32);streetlamp(k,-5.6,-1.4);bins(k,-5,-4);vending(k,5.4,-4.6,0xc8302a);cone(k,3,3);pole(k,7,-3);
    k.lamp(0,2.4,.6,0xffe0b0,.9,6);k.lamp(0,3,-3,0xcfeaf4,.9,9);GFIN(k);
  });

  /* ============ 2: 반지하 임시 콜센터 — 창을 가리고 (수상) ============ */
  W('vp_basement',()=>{
    const k=IN('vp_basement',13,10,4.4,0x4a4440,0x6a645a,0x2a2620,'tile',{pos:[3.8,4.6,8.6],look:[-.4,1.2,-1.4]},{hemi:.55,sun:.12},0x0a0a0c,{x:-.4,z:-1,yaw:0,h:.52});const{B,zb}=k;DARK(k,0x0a0a0e);
    k.o.spots.sit={x:-.4,z:-1,yaw:0,h:.52};k.o.spots.stand={x:1.2,y:0,z:1.6,yaw:-.4};
    station(k,-.4,-1,0,null);station(k,-3,-1,0,1);station(k,2.2,-1,0,3);station(k,-1.8,-3.2,0,2);
    simrack(k,2,zb+.6);simrack(k,3.4,zb+.6);simrack(k,4.8,zb+.6);
    for(const x of[-4.4,-2]){B(1.6,.8,.06,0x8a7a5a,x,3.4,zb+.2,{ns:true});for(const a of[.45,-.45])B(1.7,.1,.04,0xc8b890,x,3.4,zb+.25,{ns:true}).rotation.z=a}
    for(let i=0;i<14;i++)B(.04,.02,1.2+(i%3)*.4,i%2?0x14141a:0xc8302a,-3+((i*37)%70)/10,.02,-2+((i*13)%30)/10,{ns:true}).rotation.y=i*.7;
    for(let i=0;i<12;i++)phoneD(k,4.6+(i%3)*.3,.815,-.4+Math.floor(i/3)*.34);desk(k,4.9,.1,1.3,1.6,0x6a5a42);
    carton(k,-5.6,zb+.8,3);carton(k,-4.6,zb+.8,2);bins(k,-5.6,2.6);fan(k,-5.2,.2);pipe(k,6.1,zb+.3,4.4);
    N(k,4,1.4,2,'gaze',5,J(DARKC(0x23262e)));
    cctv(k,-6,3.6,zb+.4,.6);BAN(k,'문 열지 말 것',.4,3.5,zb+.2,2.6,.55,'#3a0a0a','#ffd0c0','#c8302a');
    bulb(k,-1.6,3.1,-1,0xffd890,.9);bulb(k,2.4,3.1,-1.4,0xc8ffd8,.7);GFIN(k);
  });

  /* ============ 2-3: 승합차 이동 콜센터 — 안테나 펼치고 (수상) ============ */
  W('vp_van',()=>{
    const k=OUT('vp_van',0x34363c,null,{pos:[4.6,4.8,10.4],look:[-.5,1.3,-1.4]},{x:-3,y:0,z:1,yaw:PI/2-.5},{hemi:.55,sun:.18},0x080c18);const{B}=k;DARK(k,0x080c18);
    van(k,-1.6,-3,0,0x2a2e36);van(k,4.4,-3.4,.15,0x4a4e58);
    for(const [x,h] of[[-2.6,1.6],[-1.4,2],[-.4,1.4]]){CYL(k,.03,.03,h,0xc8ccd4,x,2.4+h/2,-3);for(let i=0;i<3;i++)B(.5-i*.1,.03,.03,0xc8ccd4,x,2.6+h-i*.24,-3,{ns:true});const r=glow(.08,.08,.08,0xff3a3a,x,2.44+h,-3,k.root);k.ticks.push(T=>r.visible=((T*1.4+x)%1)<.5)}
    station(k,-.2,-.2,0,1);station(k,2.2,-.2,0,2);
    simrack(k,6.4,-.6);drum(k,-6.6,-1,0x4a5a34);carton(k,-5.6,-2.4,3);
    N(k,-5,.4,1,'gaze',3,J(DARKC()));N(k,5.4,2,-1.1,'smoke',5,J(DARKC(0x23262e)));bag(k,-3.8,0,1.6);bag(k,3.8,0,.9);
    sedan(k,-7,3,.2,0x14141a);streetlamp(k,-7.4,-3);pole(k,8,-4.6);cone(k,4.4,3.2);
    for(let i=0;i<12;i++){const x=-16+i*3,h=2+((i*7)%5);B(2.2,h,1,0x141420,x,h/2,-12);if(i%2)glow(.4,.4,.04,0xf4d070,x,h*.6,-11.48,k.root)}
    k.lamp(0,3,1,0xffe0b0,1,9);k.lamp(-3,2.6,-1.4,0x50e8b0,.7,7);k.lamp(5,3,0,0x8ab8ff,.5,9);GFIN(k);
  });

  /* ============ 3: 대형 콜센터 — 실적 징이 울린다 (본격) ============ */
  W('vp_floor',()=>{
    const k=IN('vp_floor',22,15,7,0x3a4450,0x8a98a8,0x0a5a50,'tile',{pos:[5.6,7,13],look:[-.6,1.4,-2]},{hemi:.85,sun:.3},0x14181e,{x:-5.4,y:.4,z:-.6,yaw:PI/2-.25});const{B,zb}=k;
    k.o.spots.stand={x:-5.4,y:.4,z:-.6,yaw:PI/2-.25};
    let n=0;for(const z of[-4.6,-2,.6])for(const x of[-2,.4,2.8,5.2]){station(k,x,z,0,n,n%3===0?J(CAS(0xd8dce4)):undefined);n++}
    B(2.4,.4,2.4,0x2a3a42,-5.4,.2,-.6);
    for(const s of[-.7,.7])B(.14,1.9,.14,0x8a2a1a,-7.4,.95,-2.4+s);B(.16,.14,1.7,0x8a2a1a,-7.4,1.95,-2.4);{const g=CYL(k,.62,.62,.12,0xd8a838,-7.4,1.15,-2.4);g.rotation.z=PI/2;k.ticks.push(T=>g.rotation.y=Math.sin(T*9)*.08)}
    N(k,-8.3,-1.4,2.4,'punch',2,J(CAS(0xd8dce4)));
    screen(k,0,4.6,zb+.3,7.4,2.6,(c,w,h)=>{c.fillStyle='#0a1a1a';c.fillRect(0,0,w,h);txt(c,'오늘의 실적 순위',w/2,h*.14,h*.13,'#f4d878');[['1위  3팀','12억 4천'],['2위  1팀','9억 8천'],['3위  5팀','7억 1천']].forEach(([a,b],i)=>{const y=h*(.38+i*.2);txt(c,a,w*.1,y,h*.12,'#fff','left');txt(c,b,w*.9,y,h*.12,'#7cf0a0','right')})});
    for(const x of[-7.6,7.6])screen(k,x,4.4,zb+.3,3,2,(c,w,h)=>{c.fillStyle='#0a5a50';c.fillRect(0,0,w,h);txt(c,x<0?'목표까지':'이번 달',w/2,h*.3,h*.17);txt(c,x<0?'D-2':'98%',w/2,h*.66,h*.34,'#ffe060')});
    guard(k,8.4,1.6,-PI/2,1);guard(k,8.4,-3.6,-PI/2,3);
    cash(k,7.6,0,3.4,4,5,3);cash(k,-8.4,0,2.4,3,4,3);cooler2(k,-9.6,zb+.8);files(k,8.2,zb+.6,3);simrack(k,-9.4,zb+1.8);cctv(k,-10.4,5,zb+.6,.6);
    cry(k,'오늘도 1등!',-5.4,2.4,-0.6,{fix:1});
    k.lamp(-4,5,0,0xf4f8ff,.8,13);k.lamp(4,5,-2,0xf4f8ff,.8,13);GFIN(k);
  });

  /* ============ 3: 바다 건너 단지 — 담장 안의 콜센터 (본격·잔인) ============ */
  W('vp_compound',()=>{
    const k=OUT('vp_compound',0x9a8a62,null,{pos:[3,7.4,14.4],look:[-.6,1.8,-2.4]},{x:-2.2,y:0,z:.6,yaw:PI/2-.35},{hemi:.85,sun:.55},0x5a4a58);const{B}=k;DARK(k,0x5a4a58);
    for(const [x,h] of[[-6.5,5],[.5,5],[7.5,5]]){B(6,h,3,0xc8c0ac,x,h/2,-10);for(let r=0;r<3;r++)for(let i=0;i<5;i++){glow(.6,.7,.04,(r+i)%3?0xf4d890:0x8ac8e8,x-2.2+i*1.1,1+r*1.4,-8.48,k.root);for(let j=0;j<3;j++)B(.04,.74,.04,0x3a3d44,x-2.42+i*1.1+j*.22,1+r*1.4,-8.42,{ns:true})}B(6.4,.3,3.4,0x6a3a2a,x,h+.15,-10)}
    for(let i=0;i<22;i++){const x=-11+i*1.05;B(.1,2.6,.1,0x3a3d44,x,1.3,-6.6,{ns:true});for(const y of[1.2,2.2,2.6])B(1.05,.03,.03,0x55585f,x+.52,y,-6.6,{ns:true});const c=k.M(new THREE.TorusGeometry(.2,.02,5,10),0x8a929c,x+.5,2.82,-6.6);c.rotation.y=PI/2}
    for(const x of[-9.4,9.4]){for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])B(.16,3,.16,0x5a4a32,x+a*.7,1.5,-4+b*.7);B(1.8,.16,1.8,0x6a5a3a,x,3,-4);for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])B(.08,1.6,.08,0x5a4a32,x+a*.8,3.9,-4+b*.8,{ns:true});CYL(k,0,1.6,.9,0x6a3a2a,x,5.1,-4);guard(k,x,-4,x<0?.7:-.7,x<0?1:2,3.08);
      const m=beam(k,x*.55,5,-1,0xfff0c0,.07,1.4);k.ticks.push(T=>m.position.x=x*.55+Math.sin(T*.8+x)*1.6)}
    BAN(k,'○○ 국제 테크 파크',0,3.6,-6.5,5.4,.8,'#1a2a3a','#f4d878','#c8a838');
    /* 줄 선 상담원들과 실적 못 채운 사람 */
    for(let i=0;i<10;i++){const x=1+(i%5)*1.2,z=-2.6+Math.floor(i/5)*1.5;N(k,x,z,-1.2,i%3?'sad':'idle',i,CAS([0x8a8a92,0x7a8a9a,0x9a8a7a][i%3]))}
    beg(k,.2,1.8,-1.2,true,27,0x9a9488);cry(k,'꼭 채울게요…',0.2,1.6,1.8);
    guard(k,-4.4,-1.6,1.4,3);guard(k,-4.6,2.4,1.9,4);guard(k,7.8,.4,-PI/2,5);
    palm(k,-7.4,1.4,1.1);palm(k,8.8,2.8,1);palm(k,-12,-8,1.4);palm(k,12,-8,1.3);
    sedan(k,-7,-2.4,.5,0x14141a);for(let i=0;i<3;i++)drum(k,9.4,-.6-i*.9,0x4a5a34);
    k.lamp(-3,4,2,0xffd0a0,.7,10);k.lamp(3,4,-2,0xffd0a0,.6,12);GFIN(k);
  });

  /* ============ 3-4: 단속 직전 — 증거 태우고 튀기 (범죄) ============ */
  W('vp_burn',()=>{
    const k=OUT('vp_burn',0x3a3834,null,{pos:[4.4,5.4,11.6],look:[-.4,1.4,-1.8]},{x:-2.6,y:0,z:.4,yaw:PI/2-.4},{hemi:.45,sun:.12},0x0a0a16);const{B}=k;DARK(k,0x0a0a16);
    for(const [x,z] of[[0,-1],[2.6,.4]]){drum(k,x,z,0x3a2a22);for(let i=0;i<6;i++){const f=glow(.16,.4,.16,[0xff3a10,0xff8a10,0xffd030][i%3],x+((i%3)-1)*.14,1.14,z+(i<3?-.1:.1),k.root);k.ticks.push(T=>{const q=.6+Math.abs(Math.sin(T*9+i*1.7+x));f.scale.y=q;f.position.y=1+.2*q})}
      for(let i=0;i<10;i++){const m=glow(.12,.015,.1,i%2?0xffb040:0x55505a,x,1.3,z,k.root);m.userData.extra=1;k.ticks.push(T=>{const q=(T*.3+i/10)%1;m.position.set(x+Math.sin(i*5+q*4)*.5*q,1.3+q*2.6,z+Math.cos(i*3)*.4*q);m.rotation.set(T*3+i,i,T*2)})}k.lamp(x,1.8,z,0xff7a20,1.2,9)}
    N(k,-.9,-1,PI/2,'carry',1,J(CAS(0x2a2a32)));N(k,2.6,-.7,0,'feed',2,J(CAS(0x3a3a46)));N(k,5.6,-1.4,-1.4,'carry',3,J(CAS(0x23262e)));N(k,-6.2,-.4,1.2,'run',5,J(CAS(0x2a2a32)));
    B(.8,1,.7,0x8a929c,-4.6,.5,1.2);B(.7,.08,.3,0x22252a,-4.6,1.04,1.2,{ns:true});for(let i=0;i<30;i++)B(.04,.02,.2,0xf4f4f0,-4.6+((i*37)%20-10)/14,.03,1.8+((i*13)%10)/14,{ns:true}).rotation.y=i;
    for(let i=0;i<16;i++)phoneD(k,.6+((i*37)%24)/10,0,1.4+((i*13)%12)/10);
    van(k,6,-3.6,PI+.2,0x1c1e26);carton(k,3.8,-3.6,3);carton(k,-2.4,-3.8,2);bag(k,-3.6,0,.4);bag(k,-2.4,0,1.8);
    B(14,3,.6,0x4a4248,-2,1.5,-6.6);for(let i=0;i<9;i++)B(1.5,.04,.04,0x6a626a,-8.2+i*1.5,3.1,-6.6,{ns:true});
    for(let i=0;i<8;i++){const x=-14+i*4,h=4+((i*7)%5);B(3,h,1,0x141420,x,h/2,-12)}
    /* 담 너머 경광등 */
    for(const [x,c,o] of[[-7,0xff2a2a,0],[-4.6,0x2a6aff,.5]]){const g=glow(.5,.3,.3,c,x,3.5,-7.4,k.root),l=k.lamp(x,3.8,-6,c,1.2,10);k.ticks.push(T=>{const on=((T*2+o)%1)<.5;g.visible=on;l.intensity=on?1.4:0})}
    cry(k,'다 태워!',-2.6,2,0.4,{fix:1});
    k.lamp(-3,3,2,0x8ab0ff,.5,9);GFIN(k);
  });

  /* ============ 4: 돈 세는 금고방 (범죄·부) ============ */
  W('vp_vault',()=>{
    const k=IN('vp_vault',19,13,6,0x2a2a30,0x55585f,0xc8a838,'tile',{pos:[4.6,6,11.6],look:[-.4,1.4,-2]},{hemi:.7,sun:.22},0x08080a,{x:-.6,y:0,z:.4,yaw:.35});const{B,zb}=k;DARK(k,0x08080a);
    k.o.spots.stand={x:-.6,y:0,z:.4,yaw:.35};
    /* 둥근 금고 문 */
    {const r=CYL(k,2.1,2.1,.3,0x8a929c,-5.4,2.3,zb+.3);r.rotation.x=PI/2;CYL(k,1.75,1.75,.34,0x6a7280,-5.4,2.3,zb+.34).rotation.x=PI/2;for(let i=0;i<4;i++)B(2,.14,.14,0xc8a838,-5.4,2.3,zb+.62,{ns:true}).rotation.z=i*PI/4;CYL(k,.4,.4,.2,0xc8a838,-5.4,2.3,zb+.6).rotation.x=PI/2;for(let i=0;i<10;i++){const a=i*PI/5;B(.2,.2,.1,0xc8ccd4,-5.4+Math.cos(a)*1.9,2.3+Math.sin(a)*1.9,zb+.52,{ns:true})}}
    for(let r=0;r<3;r++){B(8.4,.1,.8,0x3a3d44,2.6,.9+r*1.15,zb+.6);for(let i=0;i<6;i++)cash(k,-.9+i*1.4,.95+r*1.15,zb+.6,3,5-(i+r)%3,3)}for(const x of[-1.6,1.2,4,6.8])B(.1,3.4,.8,0x3a3d44,x,1.7,zb+.6);
    for(const x of[-3.4,2.4]){desk(k,x,-1.6,2.4,1,0x2a2a30);counterM(k,x-.55,.815,-1.7);counterM(k,x+.55,.815,-1.7);cash(k,x,.815,-1.3,2,3,1);seat(k,x,-2.6,0,0x3a3a46);N(k,x,-2.6,0,'study',x<0?1:2)}
    cash(k,-7.6,0,-1,5,8,5);cash(k,-7.4,0,1.6,4,5,4);cash(k,6.6,0,-1.2,5,7,5);cash(k,6.8,0,1.6,4,4,4);
    pile(k,3.6,1.8,1.5,1.3);gold(k,-3.6,0,1.8,6);
    N(k,1,.2,.1,'clap',3,J(CAS(0xd8dce4)));guard(k,-5.6,.4,.9,4);guard(k,5.2,.3,-.9,5);
    BAN(k,'금고 A · 금일 입금 48억',.6,4.9,zb+.4,6,.75,'#14100a','#f4d878','#c8a838');cctv(k,8.4,5,zb+.6,-.6);
    k.lamp(-3,4.4,0,0xffe8b0,.9,11);k.lamp(4,4.4,0,0xffe8b0,.9,11);k.lamp(0,2,2,0xf4d060,.4,6);GFIN(k);
  });

  /* ============ 4-5: 마천루 집무실 — 세계 지도 위의 총책 (웅장) ============ */
  W('vp_tower',()=>{
    const k=IN('vp_tower',28,18,11,0x17171f,0x10121c,0xc8a838,'tile',{pos:[4,8,16.5],look:[-.6,2.8,-3]},{hemi:.7,sun:.22},0x04060c,{x:0,z:-2.6,yaw:0,h:.82});const{B,zb}=k;k.o.wide=1;DARK(k,0x04060c);
    k.o.spots.sit={x:0,z:-2.6,yaw:0,h:.82};k.o.spots.stand={x:2.6,y:0,z:-.4,yaw:-.3};
    screen(k,0,5.6,zb+.3,12,4.6,worldmap);screen(k,-9.8,6,zb+.3,5.6,3.2,wanted);screen(k,9.8,6,zb+.3,5.6,3.2,wanted);
    for(const x of[-10,10])nightwin(k,x,2.2,zb+.2,5.4,2.6);
    /* 총책의 큰 의자와 검은 대리석 책상 */
    B(1.5,.3,1.2,0x5a0a1a,0,.67,-2.6);B(1.7,2.4,.3,0x3a0410,0,1.9,-3.35);for(const s of[-.85,.85]){B(.2,.6,1.2,0xc8a838,s,1,-2.6);B(.24,2.7,.24,0xc8a838,s,1.85,-3.3)}B(.6,.5,.6,0x2a1a10,0,.26,-2.6);
    B(5,.2,1.4,0x101014,0,1,-1.2);B(5.1,.04,1.5,0xc8a838,0,.88,-1.2,{ns:true});for(const s of[-2.2,2.2])B(.5,.9,1.2,0x101014,s,.45,-1.2);
    cash(k,-1.7,1.1,-1.2,3,4,3);gold(k,1.6,1.1,-1.2,3);cup(k,.8,1.1,-.9,0xd8b84a);phoneD(k,-.5,1.1,-.9);
    for(const x of[-7,-4.6,4.6,7]){cash(k,x,0,-4.8,5,9,4)}gold(k,-5.8,0,-.6,8);gold(k,5.8,0,-.6,8);pile(k,-9.6,.6,2.2,2);pile(k,9.6,.6,2.2,2);
    for(let i=0;i<4;i++){const s=i<2?-1:1;guard(k,s*(3.4+(i%2)*1.4),-2.8,0,i+1)}
    /* 보고하러 온 각국 지부장 */
    [[-3.4,2.2],[-1.2,2.8],[1.4,2.6],[3.6,2]].forEach(([x,z],i)=>{N(k,x,z,PI+x*-.08,'bow',i,J(CAS([0x2a1a3a,0x14141a,0x3a2a1a,0x1a2a3a][i])));bag(k,x+.2,0,z-1)});
    rain(k,0,-1,8,4,8,60);
    for(const x of[-12.4,12.4]){CYL(k,.5,.5,9,0x1c1c28,x,4.5,-5);for(const y of[.3,8.7])CYL(k,.7,.7,.5,0xc8a838,x,y,-5)}
    k.lamp(0,6,1,0xffe8b0,.9,16);k.lamp(-8,4,0,0xf4c850,.7,12);k.lamp(8,4,0,0xf4c850,.7,12);k.lamp(0,5,-7,0x4a8aff,.8,12);GFIN(k);
  });

  /* ============ 4-5: 전용기 — 돈가방 싣고 뜬다 (웅장) ============ */
  W('vp_jet',()=>{
    const k=OUT('vp_jet',0x4a4c56,null,{pos:[2,8,19],look:[-.4,2.4,-3]},{x:-.6,y:0,z:1.6,yaw:.2},{hemi:.85,sun:.55},0x6a3a5a);const{B}=k;k.o.wide=1;DARK(k,0x6a3a5a);
    for(let i=0;i<11;i++){B(1.6,.02,.2,0xf4f0d8,-25+i*5,.02,6.4,{ns:true})}
    /* 전용기: 코가 -x */
    {const g=grp(k.root,1,0,-7),b=Bx(g);const put=(geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);g.add(m);return m};
      put(new THREE.CylinderGeometry(1.45,1.45,13,22),0xf4f4f8,0,2.9,0).rotation.z=PI/2;const nose=put(new THREE.SphereGeometry(1.45,20,14),0xf4f4f8,-6.5,2.9,0);nose.scale.x=1.6;const tail=put(new THREE.CylinderGeometry(1.45,.35,3.4,22),0xf4f4f8,8.2,2.9,0);tail.rotation.z=PI/2;
      b(13,.24,.04,0xc8a838,0,2.5,1.44);b(13,.08,.04,0x14141a,0,2.28,1.43);for(let i=0;i<10;i++)glow(.34,.42,.05,0xffe8b0,-4.6+i*1.1,3.35,1.4,g);b(.9,.5,.06,0x34485c,-7.4,3.3,1.14);
      for(const s of[-1,1]){const w=b(2.6,.2,7,0xd8dce4,1.4,2.3,s*4.2);w.rotation.y=s*.34;put(new THREE.CylinderGeometry(.62,.5,2.4,18),0xc8a838,.7,1.7,s*3.6).rotation.z=PI/2}
      const f=b(2.2,3,.22,0x14141a,8.4,5,0);f.rotation.z=-.45;b(1,1,.26,0xc8a838,8.7,5.4,0).rotation.z=PI/4;b(1.6,.16,4.4,0xf4f4f8,8.8,3.3,0);
      for(const [x,z] of[[-4.6,0],[2,1.4],[2,-1.4]]){b(.16,1.4,.16,0x8a929c,x,1,z);wheel(g,x,z,.42,.34)}
      b(1.1,2,.08,0x1c1c28,-3.4,2.8,1.46);
      for(let i=0;i<7;i++){b(1.2,.14,.42,0xd8dce4,-3.4,.2+i*.26,4.2-i*.4);b(1.1,.02,.4,0x8a0a2a,-3.4,.28+i*.26,4.2-i*.4)}}
    B(1.6,.04,7,0x8a0a2a,-2.4,.03,0,{ns:true});
    N(k,-2.4,-4.6,PI,'carry',1,J(CAS(0x14141a)));N(k,-2.4,-.4,PI,'carry',3,J(CAS(0x23262e)));
    for(let i=0;i<14;i++)bag(k,3+(i%4)*1,Math.floor(i/8)*.5,-1.4+(Math.floor(i/4)%2)*.6);
    N(k,2.2,-1,-1,'carry',5,J(CAS(0x14141a)));N(k,7.2,-.6,-1.4,'carry',6,J(CAS(0x23262e)));
    cash(k,5.4,0,1.4,5,8,4);cash(k,7.4,0,1.2,4,6,4);gold(k,3.2,0,2.4,5);
    sedan(k,-9,.6,0,0xd8a838);sedan(k,-10,3.8,0,0x14141a);sedan(k,10.6,3.4,PI,0x14141a);
    for(let i=0;i<4;i++){guard(k,-6+i*.1,-2.4+i*1.6,.9,i);guard(k,9.6-i*.2,-2.6+i*1.4,-1,i+1)}
    rain(k,1,2,7,3,6,30);
    for(let i=0;i<9;i++)palm(k,-24+i*6,-18,1.5);
    screen(k,-13,6,-12,6,3.4,wanted);
    cry(k,'누가 날 잡아?',-0.6,2,1.6,{fix:1});
    k.lamp(0,6,4,0xffd8b0,.9,16);k.lamp(-6,3,0,0xffc870,.6,10);GFIN(k);
  });

  /* ============ 5: 황금 궁전 연회 — 세상이 머리 숙인다 (웅장) ============ */
  W('vp_gala',()=>{
    const k=IN('vp_gala',34,24,15,0x3a1418,0x4a2a14,0xd8b84a,'tile',{pos:[0,9.6,18.5],look:[0,3,-4]},{hemi:.8,sun:.25},0x140a04,{x:0,z:-6.4,yaw:0,h:2.3});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x140a04);
    k.o.spots.sit={x:0,z:-6.4,yaw:0,h:2.3};k.o.spots.stand={x:0,y:1.6,z:-5,yaw:0};
    for(let i=0;i<4;i++)B(12-i*1.6,.4,6-i*.8,i%2?0x8a0a2a:0xc8a838,0,.2+i*.4,-7-i*.1);
    B(1.8,.34,1.3,0x8a0a2a,0,2.13,-6.5);B(2.4,4.4,.4,0x5a0414,0,4,-7.4);for(const s of[-1.1,1.1]){B(.3,.9,1.4,0xf4d060,s,2.4,-6.5);B(.4,5,.4,0xf4d060,s*1.2,4.2,-7.4)}B(1.2,1.2,.14,0xf4d060,0,6.6,-7.2).rotation.z=PI/4;B(.6,.5,1,0xc8a838,0,1.78,-6.6);
    BAN(k,'◆  목 소 리  의  제 왕  ◆',0,11.6,zb+.4,14,1.9,'#2a0a0a','#f4d878','#d8b84a');
    screen(k,-11.4,7.4,zb+.3,7,4,wanted);screen(k,11.4,7.4,zb+.3,7,4,worldmap);
    for(const x of[-15,-7.4,7.4,15]){CYL(k,.6,.6,12,0xd8b84a,x,6,-9.6);for(const y of[.3,11.7])CYL(k,.85,.85,.6,0xf4d870,x,y,-9.6)}
    pile(k,-9.4,-6.4,3.6,3.6);pile(k,9.4,-6.4,3.6,3.6);gold(k,-5.4,0,-3.2,7);gold(k,5.4,0,-3.2,7);cash(k,-12.6,0,0,6,10,5);cash(k,12.6,0,0,6,10,5);
    for(const s of[-1,1])guard(k,s*2.6,-6,0,s<0?1:2,1.6);
    /* 붉은 길 양옆에서 고개 숙이는 세계의 거물들 */
    B(3.6,.04,14,0x8a0a2a,0,.03,2,{ns:true});for(const s of[-1.9,1.9])B(.14,.05,14,0xf4d060,s,.04,2,{ns:true});
    for(let i=0;i<4;i++)for(const s of[-1,1]){const x=s*3,z=-2.4+i*2.2;N(k,x,z,-s*1.25,i<2?'kneel':'bow',i*2+(s>0?1:0),i%2?RICH():CAS(s<0?0x2a3a6a:0x6a5a3a));bag(k,x-s*.95,0,z+.3)}
    for(const s of[-1,1])for(let i=0;i<3;i++)star(k,i*2+(s>0?1:0),s*(6.4+i*1.4),-.4+i*1.1,-s*1.1,'clap');
    for(let i=0;i<6;i++)flashcam(k,-9+i*3.6,2.2,5.4);
    cry(k,'만나 주세요',-3,1.6,-2.4);cry(k,'얼마면 되죠?',3,1.6,-0.2);
    rain(k,0,-1,12,7,12,110);
    for(const x of[-7,0,7]){const y=10.4;CYL(k,.04,.04,3.4,0xd8b84a,x,y+2.2,-2);for(let t=0;t<2;t++){const r=1.3-t*.55;k.M(new THREE.TorusGeometry(r,.07,8,26),0xf4d060,x,y+t*.6,-2).rotation.x=PI/2;for(let i=0;i<10-t*3;i++){const a=i*PI*2/(10-t*3);glow(.14,.3,.14,0xfff0b0,x+Math.cos(a)*r,y+t*.6+.2,-2+Math.sin(a)*r,k.root)}}}
    k.lamp(0,7,-3,0xffe0a0,1,18);k.lamp(-9,5,2,0xf4c850,.8,14);k.lamp(9,5,2,0xf4c850,.8,14);GFIN(k);
  });

  /* ============ 5: 총책의 섬 — 돈 수영장과 황금상 (웅장) ============ */
  W('vp_island',()=>{
    const k=OUT('vp_island',0xe8d098,null,{pos:[1,9.4,18],look:[-.8,2.4,-3.6]},{x:-.6,y:.5,z:1.6,yaw:.1},{hemi:1,sun:.7},0x5ab8e8);const{B,M}=k;k.o.wide=1;DARK(k,0x5ab8e8);
    B(90,.06,30,0x2a9ac8,0,.03,-31,{ns:true});for(let i=0;i<50;i++)glow(.9+(i%3)*.4,.02,.08,0xa8e8ff,-35+((i*37)%70),.08,-18-((i*13)%22),k.root);
    /* 총책이 서는 단 */
    B(3,.5,2.2,0xd8b84a,-.6,.25,1.6);B(3.2,.06,2.4,0xf4d870,-.6,.47,1.6,{ns:true});
    /* 돈 수영장 */
    const PX=-.6,PZ=-3.4;B(9,.5,.4,0xf4f4f0,PX,.25,PZ-2.4);B(9,.5,.4,0xf4f4f0,PX,.25,PZ+2.4);for(const s of[-1,1])B(.4,.5,4.4,0xf4f4f0,PX+s*4.3,.25,PZ);B(8.2,.2,4.4,0x4f8a58,PX,.1,PZ);
    for(let i=0;i<260;i++){const m=B(.34,.09,.19,i%11===0?0xd8b84a:i%2?0x5a9a62:0x7cc280,PX+((i*.7548)%1-.5)*7.8,.24+((i*7)%5)*.05,PZ+((i*.5698)%1-.5)*3.9,{ns:true});m.rotation.y=i}
    N(k,PX-1.6,PZ,.4,'clap',1,J(CAS(0xd8b84a)),.4);N(k,PX+1.8,PZ-.4,-.3,'wave',2,J(CAS(0xf4f4f6)),.4);
    /* 황금 동상 */
    {const x=8.6,z=-8,c=0xf4c430;B(3.4,1.6,3.4,0xf4f4f0,x,.8,z);BAN(k,'위대한 총책',x,.9,z+1.73,2.8,.6,'#2a1a0a','#f4d878','#d8b84a');for(const s of[-.45,.45])B(.6,2.4,.7,c,x+s,2.8,z);B(1.8,2.2,1,c,x,5.1,z);const a=B(.45,2,.5,c,x-1.25,6,z);a.rotation.z=.6;B(.45,1.8,.5,c,x+1.15,5,z);B(1.1,1.1,1,c,x,6.8,z);B(1.2,.28,1.1,0x3a2a0a,x,6.9,z);B(.5,.9,.3,c,x-1.95,7.4,z);glow(.34,.34,.34,0xfff4a0,x-1.95,8.1,z,k.root)}
    /* 황금 요트 */
    {const x=-10,z=-19;B(13,1.6,4,0xf4f4f8,x,1,z);B(13.2,.4,4.1,0xd8b84a,x,1.6,z);B(8,1.4,3,0xf4f4f8,x-1,2.5,z);B(5,1.2,2.4,0xf4f4f8,x-1.6,3.8,z);B(3,1.6,3.6,0xf4f4f8,x+7,1,z).rotation.y=PI/4;for(let i=0;i<7;i++)glow(.6,.5,.04,0x34607c,x-4+i*1.1,2.6,z+1.53,k.root);CYL(k,.08,.08,3,0xd8b84a,x-1.6,5.8,z);B(1.6,.9,.05,0x8a0a2a,x-.7,6.8,z,{ns:true})}
    /* 헬기 착륙 */
    {const g=grp(k.root,-11,1.5,-7),b=Bx(g);const body=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),mat(0xd8a838));body.scale.set(1.9,.95,.95);g.add(body);const gl=new THREE.Mesh(new THREE.SphereGeometry(.66,14,10),mat(0x34607c));gl.position.set(1.25,.12,0);g.add(gl);b(2.8,.3,.3,0xd8a838,-2.8,.2,0);b(.5,.9,.14,0xd8a838,-4.1,.6,0);for(const s of[-.8,.8]){b(2.6,.1,.12,0x14140f,.1,-1.45,s);for(const xx of[-.6,.8])b(.08,.7,.08,0x14140f,xx,-1.1,s*.85)}b(.2,.5,.2,0x14140f,0,1.1,0);const r=grp(g,0,1.38,0);Bx(r)(6,.05,.26,0x14140f,0,0,0);Bx(r)(.26,.05,6,0x14140f,0,0,0);k.ticks.push(T=>r.rotation.y=T*9)}
    pile(k,-7.6,0,2.2,2.2);pile(k,6.6,-1.6,2.4,2.4);gold(k,-4.4,0,2.4,6);gold(k,3.4,0,2.4,6);cash(k,-8.6,0,3.6,5,8,4);cash(k,7.6,0,3,5,8,4);
    /* 선베드와 경호원, 시중 드는 사람 */
    for(const x of[4.8,-6.4]){B(2,.3,.8,0xf4f4f6,x,.5,-4.6);const h=B(.7,.14,.8,0xf4f4f6,x+1.1,.85,-4.6);h.rotation.z=.6;for(const s of[-.8,.8])B(.1,.36,.7,0xd8b84a,x+s,.18,-4.6);CYL(k,.04,.04,2.8,0xd8b84a,x,1.4,-5.4);CYL(k,.1,1.7,.7,0xd8243a,x,3,-5.4)}
    for(let i=0;i<4;i++){guard(k,-2.9-i*.7,.4,.3,i);guard(k,1.8+i*.7,.4,-.3,i+1)}
    N(k,-2.8,3.6,2.4,'bow',3,RICH());N(k,1.8,3.8,-2.4,'bow',5,CAS(0x2a3a6a));bag(k,-2.2,0,3);bag(k,1.2,0,3.2);
    for(const [x,z,s] of[[-14,-3,1.4],[13,-4,1.5],[-13,4,1.1],[12,4.6,1.2],[-4,-10,1.3],[3,-11,1.4]])palm(k,x,z,s);
    screen(k,1,6.4,-12,8,4.4,wanted);for(const x of[-2.6,4.6])CYL(k,.14,.14,4.4,0x8a929c,x,2.2,-12.1);
    rain(k,0,-2,11,6,9,80);
    k.lamp(0,5,3,0xfff0c8,.5,14);GFIN(k);
  });

  Object.assign(PLACE_N,{vp_locker:'지하철 물품보관함',vp_gosiwon:'고시원 방',vp_booth:'상담 연습실',vp_parasol:'편의점 파라솔',vp_basement:'반지하 콜센터',vp_van:'이동 콜센터 승합차',vp_floor:'대형 콜센터',vp_compound:'바다 건너 단지',vp_burn:'증거 소각장',vp_vault:'돈 세는 금고방',vp_tower:'마천루 집무실',vp_jet:'전용기 활주로',vp_gala:'황금 궁전 연회',vp_island:'총책의 섬'});
})();
