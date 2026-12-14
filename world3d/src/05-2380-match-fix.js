/* ===== ⚽ 승부조작 브로커(음지 직업) 장면 14개 — 허구의 범죄 이야기 =====
 * 1: mf_field, mf_pub                       2: mf_tunnel                   3: mf_boxing, mf_racetrack
 * 1-2: mf_bbq, mf_locker                    2-3: mf_sauna
 * 3-4: mf_esports                           4: mf_oddsroom
 * 4-5: mf_yacht, mf_skybox                  5: mf_trophy, mf_final
 * 선수·스타·대회는 모두 지어낸 것. 조작 수법은 그리지 않는다.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {DARKC,RICH,CAS,IN,OUT,grp,CYL,BAN,beam,DARK,cry,money,bulb,put,streetlamp,vending,bins,pipe,cone,drum,clock,files,cooler2,rack,fan,exting,board,sofa,lowtable,seat,desk,counter,cup,snack,cctv,ringlight,tripod,bed,bag,carton,sedan,star,flashcam}=window.VILKIT;
  const PI=Math.PI, JOBN='승부조작 브로커';
  /* 동료·부하: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('matchfix scene '+name,e)}};

  /* ---------- 선수와 소품 ---------- */
  const HAIR=[0x2b282e,0xe8c468,0x6e4a33,0x8a4a2a,0x45301f,0xc8a060];
  const STY=['twoblock','sidepart','swept','buzz','pomade','manbun','crew','ponytail'];
  /* 운동선수: 종목 옷 · 잘생긴 얼굴 */
  const ath=(k,sport,i,x,z,yaw,pose,y,female)=>{const m=!female;if(pose==='sit')k.o.snapSit=1;return addNpc(k.o,x,z,yaw||0,{pose:pose||'idle',male:m,age:22+(i*3)%9,job:sport,grade:'S',body:'fit',hair:HAIR[i%HAIR.length],look:Object.assign(faceTraits(m),{style:female?'ponytail':STY[i%STY.length],grade:'S',glasses:false,mole:null}),y:y})};
  /* 평범한 동호인·손님 */
  const P=(k,x,z,yaw,pose,i,c,y)=>{if(pose==='sit')k.o.snapSit=1;return addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:i%3!==2,age:24+(i*7)%24,outfit:CAS(c),y:y})};
  const sph=(k,x,y,z,r,c)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z);
  const ball=(k,x,z,y)=>{sph(k,x,y||.2,z,.2,0xf4f4f4);sph(k,x,(y||.2)+.14,z+.1,.07,0x17171d)};
  const trophy=(k,x,y,z,s)=>{s=s||1;k.B(.34*s,.14*s,.34*s,0x2a1c10,x,y+.07*s,z,{ns:true});CYL(k,.05*s,.08*s,.24*s,0xd8b84a,x,y+.26*s,z,0x3a2a00);CYL(k,.22*s,.1*s,.3*s,0xf0c850,x,y+.53*s,z,0x4a3400);for(const d of[-1,1])k.B(.05*s,.2*s,.05*s,0xd8b84a,x+d*.24*s,y+.55*s,z,{ns:true})};
  const goal=(k,x,z,yaw)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;for(const s of[-2,2]){b(.14,2.2,.14,0xf4f4f4,s,1.1,0);b(.06,.06,1.2,0xd8dce0,s,2.17,-.6,{ns:true});b(.06,2.2,.06,0xd8dce0,s,1.1,-1.2,{ns:true})}b(4.14,.14,.14,0xf4f4f4,0,2.2,0);for(let i=0;i<9;i++)b(.02,2.1,.02,0xe8e8ee,-2+i*.5,1.08,-1.2,{ns:true});for(let j=0;j<4;j++)b(4,.02,.02,0xe8e8ee,0,.5+j*.5,-1.2,{ns:true})};
  const floodpole=(k,x,z,h)=>{CYL(k,.16,.22,h,0x7a828c,x,h/2,z);k.B(2.4,1,.3,0x3a3d44,x,h+.4,z);for(let i=0;i<8;i++)glow(.4,.34,.06,0xfffbe0,x-.9+(i%4)*.6,h+.18+Math.floor(i/4)*.44,z+.18,k.root)};
  /* 관중석: 계단 + 사람 점 */
  const stands=(k,x,z,yaw,w,rows)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;for(let r=0;r<rows;r++){b(w,.7+r*.7,1.1,r%2?0x3a3e52:0x2e3246,0,(.7+r*.7)/2,-r*1.1);canvasPlane(w,.8,Math.round(w*22),26,(c,cw,ch)=>{const C=['#e8564a','#f4d040','#4a8ae8','#f4f4f4','#50c878','#e880c0'];for(let i=0;i*11<cw;i++){const n=(i*7+r*3)%6;c.fillStyle=C[n];c.fillRect(i*11+1,10,9,16);c.fillStyle='#e8c0a0';c.fillRect(i*11+2,2+(i*5+r)%4,7,7)}},g,0,1.1+r*.7,-r*1.1+.56)}};
  const screen=(k,x,y,z,w,h,draw,ry)=>{k.B(w+.24,h+.24,.1,0x101016,x,y,z-.06,{ns:true});canvasPlane(w,h,Math.round(w*64),Math.round(h*64),draw,k.root,x,y,z,ry)};
  const txt=(c,s,x,y,px,col,al)=>{c.fillStyle=col||'#fff';c.font=`bold ${px}px 'Malgun Gothic',sans-serif`;c.textAlign=al||'center';c.fillText(s,x,y)};
  /* 배당 판: 지어낸 팀 이름과 숫자 */
  const odds=(k,x,y,z,w,h,n)=>screen(k,x,y,z,w,h,(c,cw,ch)=>{c.fillStyle='#04120c';c.fillRect(0,0,cw,ch);txt(c,['해외 축구','야구','농구','e스포츠','복싱','경마'][n%6],cw/2,ch*.17,ch*.13,'#f4d040');const T=['레드','블루','타이거','스타즈','유나이티드','시티'];for(let i=0;i<5;i++){const yy=ch*(.32+i*.14);txt(c,T[(i+n)%6]+' : '+T[(i+n+3)%6],8,yy,ch*.09,'#8ae8b0','left');txt(c,(1+((i*7+n*5)%31)/10).toFixed(2),cw-10,yy,ch*.1,(i+n)%3?'#f4f4f4':'#ff5a5a','right')}});
  /* 프로필 액자: 올해의 선수 */
  const portrait=(k,x,y,z,i,crossed)=>canvasPlane(1.6,2.1,110,145,(c,w,h)=>{c.fillStyle='#d8b84a';c.fillRect(0,0,w,h);c.fillStyle=['#8a1a2a','#1a3a6a','#1a5a3a','#4a2a6a'][i%4];c.fillRect(7,7,w-14,h-14);c.fillStyle=['#2a2018','#e8c468','#8a4a2a'][i%3];c.beginPath();c.arc(w/2,52,28,0,PI*2);c.fill();c.fillStyle='#f4d0b0';c.beginPath();c.arc(w/2,60,21,0,PI*2);c.fill();c.fillStyle='#f4f4f4';c.fillRect(w/2-30,84,60,42);txt(c,String([10,7,23,1,99,9][i%6]),w/2,115,26,'#222');txt(c,'올해의 선수',w/2,138,15,'#fff');if(crossed){c.strokeStyle='#ff2a2a';c.lineWidth=9;c.beginPath();c.moveTo(14,14);c.lineTo(w-14,h-24);c.moveTo(w-14,14);c.lineTo(14,h-24);c.stroke()}},k.root,x,y,z);
  const bench=(k,x,z,w,y)=>{const y0=y||0;k.B(w,.1,.6,0x9a6a40,x,y0+.47,z);for(const s of[-1,1])k.B(.12,.42,.5,0x3a3a42,x+s*(w/2-.2),y0+.21,z,{ns:true})};
  const puff=(k,x,y,z,o)=>{const m=k.M(new THREE.SphereGeometry(.14,10,8),0xf4f4f4,x,y,z,0x333333,o||.28);k.ticks.push(T=>{const q=(T*.45+x*.7+z*.3)%1;m.position.y=y+q*.9;m.scale.setScalar(.6+q)});return m};
  /* 무릎 꿇은 월드스타: 앞에 자기 트로피를 내려놓는다 */
  const kneelAth=(k,sport,i,x,z,yaw,y,female)=>{const y0=y||0;ath(k,sport,i,x,z,yaw,'kneel',y,female);trophy(k,x+Math.sin(yaw)*.75,y0,z+Math.cos(yaw)*.75,.7)};

  /* ============ 1: 동네 운동장 — 물 나르며 얼굴 익히기 (평범) ============ */
  W('mf_field',()=>{
    const k=OUT('mf_field',0x5a9a4a,null,{pos:[7,6,13],look:[-.6,1,-1.6]},{x:1.6,y:0,z:2.6,yaw:-2.5},{hemi:1,sun:.7});const{B}=k;
    for(const [w,d,x,z] of[[18,.12,0,-6],[18,.12,0,2],[.12,8,-9,-2],[.12,8,9,-2],[.12,8,0,-2]])B(w,.02,d,0xf4f4f4,x,.02,z,{ns:true});
    goal(k,-8.2,-2,PI/2);goal(k,8.2,-2,-PI/2);
    for(let i=0;i<34;i++)B(.08,1.8,.08,0x7a828c,-13+i*.8,.9,-8);for(const y of[.6,1.2,1.8])B(27,.05,.05,0x8a929c,0,y,-8,{ns:true});
    for(const [x,h,c] of[[-11,7,0xd8c8b0],[-5,9,0xc8d0d8],[3,6.4,0xe0c0a8],[10,8.4,0xcfd8c8]]){B(4.4,h,1,c,x,h/2,-13);for(let r=0;r<Math.floor(h/1.2)-1;r++)for(let i=0;i<4;i++)B(.6,.6,.04,0x6a86a8,x-1.5+i,1.4+r*1.2,-12.46,{ns:true})}
    bench(k,-3,3.6,3.4);bench(k,3.6,3.8,2.4);
    for(let i=0;i<5;i++)CYL(k,.09,.09,.3,0x2a8ae8,3+i*.28,.68,3.8);
    B(1,.6,.7,0x2a6ac8,5.6,.3,3.4);B(1.04,.12,.74,0xf4f4f4,5.6,.66,3.4);
    P(k,-3.8,3.6,PI,'sit',0,0xf4a020);P(k,-2.4,3.6,PI,'sit',1,0x8a9ab0);
    const red=(i,x,z,yaw,pose)=>P(k,x,z,yaw,pose,i,0xd8303a),blue=(i,x,z,yaw,pose)=>P(k,x,z,yaw,pose,i,0x2a6ac8);
    red(0,-4,-2,PI/2,'run');red(1,-1.4,-4,1.2,'run');red(3,2,-1,1.9,'kick');red(4,-6.8,-2,PI/2,'idle');blue(6,.6,-2.6,-PI/2,'run');blue(7,4,-3.8,-1.4,'wave');blue(9,6.8,-2,-PI/2,'idle');
    ball(k,3,-1.3);ball(k,-5.6,3);ball(k,-5.1,3.3);
    cone(k,-6,3.6);cone(k,-6.8,3);P(k,0,2.9,PI,'clap',4,0x3a4a3a);
    BAN(k,'○○ 조기축구회 · 일요일 아침',-1,3,-7.9,6,.8,'#1a5a2a','#fff','#f4f4f4');GFIN(k);
  });

  /* ============ 1: 스포츠 펍 — 중계 보며 적기 (평범) ============ */
  W('mf_pub',()=>{
    const k=IN('mf_pub',15,11,5,0x6a4428,0x3a4a3a,0x2a1a10,'wood',{pos:[4.6,4.6,9.4],look:[-.4,1.5,-1.6]},{hemi:.8,sun:.25},0x1a1410,{x:-2.4,z:.4,yaw:PI/2+.3,h:.52});const{B,zb}=k;
    k.o.spots.sit={x:-2.4,z:.4,yaw:PI/2+.3,h:.52};k.o.spots.stand={x:1,y:0,z:1.6,yaw:-2.6};
    screen(k,-.6,3,zb+.2,6,2.8,(c,w,h)=>{c.fillStyle='#2a8a3a';c.fillRect(0,0,w,h);for(let i=0;i<8;i+=2){c.fillStyle='#32963f';c.fillRect(i*w/8,0,w/8,h)}c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(12,30,w-24,h-44);c.beginPath();c.moveTo(w/2,30);c.lineTo(w/2,h-14);c.stroke();c.beginPath();c.arc(w/2,h/2+8,34,0,PI*2);c.stroke();for(let i=0;i<14;i++){c.fillStyle=i%2?'#e83a3a':'#3a6ae8';c.fillRect(40+((i*67)%(w-90)),50+((i*41)%(h-90)),10,16)}c.fillStyle='#000a';c.fillRect(8,4,190,24);txt(c,'레드 1 : 0 블루  67분',103,22,15)});
    counter(k,5,-3.6,3);for(let r=0;r<2;r++){B(3,.06,.3,0x2a1a10,5,2.2+r*.7,zb+.3);for(let i=0;i<9;i++)CYL(k,.09,.09,.42,[0x2a6a3a,0x8a4a1a,0x3a4a8a,0x8a1a2a][(i+r)%4],3.8+i*.3,2.45+r*.7,zb+.3)}
    for(const [x,z] of[[-1.4,.1],[2.4,-.9],[-4.8,-1.8]]){CYL(k,.62,.62,.07,0x5a3a20,x,.78,z);CYL(k,.07,.07,.74,0x2a2a30,x,.38,z);CYL(k,.34,.38,.05,0x2a2a30,x,.03,z);cup(k,x+.2,.82,z-.2,0xf4c020);cup(k,x-.25,.82,z+.25,0xf4c020)}
    seat(k,-2.4,.4,PI/2+.3,0x7a2a2a);
    B(.34,.03,.44,0xf8f8f4,-1.55,.83,.25,{ns:true});for(let i=0;i<4;i++)B(.24,.005,.02,0x2a3a8a,-1.55,.848,.11+i*.09,{ns:true});B(.04,.03,.3,0x17171d,-1.3,.84,.4,{ns:true});
    seat(k,2.4,-1.8,0,0x3a5a4a);P(k,2.4,-1.8,0,'sit',1,0xd8303a);seat(k,3.3,-.9,-PI/2,0x3a5a4a);P(k,3.3,-.9,-PI/2,'sit',3,0x2a6ac8);
    seat(k,-4.8,-2.7,0,0x3a5a4a);P(k,-4.8,-2.7,0,'sit',4,0xf4d040);
    P(k,-.2,-3,PI,'clap',5,0xd8303a);P(k,-2.2,-3.2,PI,'wave',6,0x2a6ac8);P(k,5,-4.6,0,'idle',7,0x17171d);
    k.sign('스포츠 펍 · 전 경기 생중계',4.5,4.2,zb+.2,3.6,.6,'#f4e0b0','#4a2a10');clock(k,-6,4,zb+.2,9,7);k.plant(-6.6,zb+.8,1);k.plant(6.6,2.6,1);
    for(const x of[-3,1.6]){B(.03,.9,.03,0x17171d,x,4.4,-.6,{ns:true});CYL(k,.14,.34,.28,0x8a4a1a,x,3.9,-.6);glow(.32,.05,.32,0xffd890,x,3.75,-.6,k.root)}
    k.lamp(0,3.8,0,0xffc880,.9,12);k.lamp(-.6,3,zb+1.4,0x80e890,.5,6);GFIN(k);
  });

  /* ============ 1-2: 고깃집 회식 — 내가 살게 (평범, 살짝) ============ */
  W('mf_bbq',()=>{
    const k=IN('mf_bbq',15,11,5,0x8a6a4a,0xd8c0a0,0x8a2a1a,'wood',{pos:[3.8,5.4,8.8],look:[-.4,1,-1.2]},{hemi:.95,sun:.3},0x2a1a14,{x:-2.9,z:-.6,yaw:PI/2,h:.52});const{B,zb}=k;
    k.o.spots.sit={x:-2.9,z:-.6,yaw:PI/2,h:.52};k.o.spots.stand={x:2.8,y:0,z:1,yaw:-2};
    const grill=(x,z)=>{CYL(k,.34,.34,.08,0x2a2a2e,x,.86,z);glow(.34,.02,.34,0xff6a2a,x,.83,z,k.root);for(let i=0;i<5;i++)B(.16,.04,.09,i%2?0xc85a4a:0x8a4030,x-.18+(i%3)*.18,.92,z-.1+Math.floor(i/3)*.2,{ns:true}).rotation.y=i;puff(k,x,1.05,z,.2);puff(k,x+.1,1.2,z-.05,.14)};
    desk(k,-.4,-.6,3.8,1.3,0xa87a50);grill(-1.2,-.6);grill(.6,-.6);
    for(let i=0;i<9;i++)CYL(k,.12,.1,.06,[0xf4f4f0,0x6aa84a,0xd8402a][i%3],-2+i*.4,.85,i%2?-.15:-1.05);
    for(const [x,z] of[[-1.9,-.2],[.1,-1.05],[1.3,-.2]])CYL(k,.06,.06,.3,0x2a8a4a,x,.97,z);
    let i=0;for(const x of[-1.6,-.4,.8]){seat(k,x,-1.8,0,0x8a4a2a);ath(k,'축구선수',i,x,-1.8,0,'sit');i++}
    for(const x of[-1.6,.8]){seat(k,x,.6,PI,0x8a4a2a);ath(k,i%2?'야구선수':'농구선수',i,x,.6,PI,'sit');i++}
    seat(k,-2.9,-.6,PI/2,0x3a3a46);
    B(.22,.01,.34,0xd8b84a,-2.2,.82,-.3,{ns:true});
    for(const [x,z] of[[4.4,-2.6],[-4.6,1.8]]){desk(k,x,z,1.8,1,0xa87a50);grill(x,z);seat(k,x,z-1,0,0x8a4a2a);seat(k,x,z+1,PI,0x8a4a2a);P(k,x,z-1,0,'sit',x>0?1:2,0x5a7aa0);if(x<0)P(k,x,z+1,PI,'sit',3,0x8a9a5a)}
    P(k,5.6,.4,-PI/2,'carry',4,0x2a2a30);
    for(const x of[-.4,4.4]){CYL(k,.12,.12,2,0xb8bcc4,x,4.2,x<0?-.6:-2.6);CYL(k,.3,.5,.4,0xb8bcc4,x,3.1,x<0?-.6:-2.6)}
    k.sign('참숯 ○○ 갈비',0,4.35,zb+.2,4,.65,'#fff','#8a2a1a');board(k,-4.6,2.8,zb+.18,2.8,1.4,'차림표',['갈비 16,000','삼겹살 14,000','냉면 8,000']);vending(k,6.4,zb+.6,0xc8202a);cooler2(k,3.4,zb+.6);clock(k,4.6,3.8,zb+.2,10,20);
    k.lamp(-.4,2.8,-.4,0xffb060,.9,7);k.lamp(4,3.6,-1,0xffd8a0,.5,9);GFIN(k);
  });

  /* ============ 1-2: 라커룸 — 간식 들고 찾아가기 (평범, 살짝) ============ */
  W('mf_locker',()=>{
    const k=IN('mf_locker',15,11,5,0x5a646e,0xc8d0d8,0x1a4a8a,'tile',{pos:[4.4,4.8,9.4],look:[-.4,1.2,-1.6]},{hemi:.95,sun:.3},0x1a2230,{x:1.4,y:0,z:.2,yaw:-2.5});const{B,zb}=k;
    for(let i=0;i<13;i++){const x=-6+i;B(.92,2.7,.6,i%2?0x2a5aa0:0x2e62ac,x,1.35,zb+.45);B(.5,.04,.02,0x14284a,x,2.2,zb+.76,{ns:true});B(.5,.04,.02,0x14284a,x,2.05,zb+.76,{ns:true});B(.06,.2,.04,0xd8dce4,x+.3,1.4,zb+.77,{ns:true})}
    bench(k,-2.6,-3.6,5);let i=0;for(const x of[-4.4,-3,-1.6])ath(k,'축구선수',i++,x,-3.6,0,'sit');
    bench(k,3.4,-3.6,3.4);ath(k,'축구선수',3,2.6,-3.6,0,'sit');ath(k,'축구선수',4,4.2,-3.6,0,'sit');
    ath(k,'축구선수',5,-3.8,-.4,.9,'idle');ath(k,'축구선수',6,4.8,-.6,-1,'wave');
    B(1.4,.06,.8,0xc8a878,-.2,.8,-1.4);for(const s of[-.6,.6])B(.06,.78,.7,0x3a3a42,-.2+s,.39,-1.4,{ns:true});
    for(let i=0;i<8;i++)CYL(k,.07,.07,.3,[0x2a8ae8,0xf4c020,0x40b860][i%3],-.7+(i%4)*.3,.98,-1.55+Math.floor(i/4)*.3);B(.5,.24,.4,0xb89460,.3,.95,-1.3);
    board(k,4.6,3.6,zb+.8,2.6,1.5,'작전판',['4-3-3 전방 압박','세트피스: 2번','후반 교체 60분']);
    for(let i=0;i<4;i++)ball(k,-6.4+i*.45,1.4);bag(k,5.8,0,1.6);carton(k,-6.6,-1.6,2);rack(k,6.6,-2.4);exting(k,-7,2.8);
    k.sign('○○ 시청 축구단 라커룸',-3,4.35,zb+.2,4.4,.6,'#fff','#1a4a8a');clock(k,0,4.2,zb+.2,6,30);
    k.lamp(0,4,-1,0xf4f8ff,.8,12);GFIN(k);
  });

  /* ============ 2: 야구장 뒤 통로 — 슬쩍 건넨 명함 (수상) ============ */
  W('mf_tunnel',()=>{
    const k=IN('mf_tunnel',16,10,4.8,0x44464c,0x6a6c72,0xd8a020,'tile',{pos:[2.6,4,9],look:[-.6,1.4,-1.6]},{hemi:.55,sun:.15},0x07080c,{x:-1.6,y:0,z:-.6,yaw:PI/2-.35});const{B,zb}=k;DARK(k,0x07080c);
    /* 경기장 쪽 출구: 환한 빛 */
    screen(k,4.6,1.7,zb+.2,3.4,3.2,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1430');g.addColorStop(.45,'#3a6ab0');g.addColorStop(.46,'#4aa84a');g.addColorStop(1,'#2a7a2a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const x of[30,w-30]){c.fillRect(x-18,16,36,16);c.fillRect(x-2,30,4,60)}for(let i=0;i<120;i++){c.fillStyle=['#e86a5a','#f4d040','#8ab4f4','#f4f4f4'][i%4];c.fillRect((i*37)%w,h*.3+((i*13)%30),4,5)}c.fillStyle='#c89060';c.beginPath();c.ellipse(w/2,h*.8,70,22,0,0,PI*2);c.fill()});
    for(const s of[-1.95,1.95])B(.3,3.6,.5,0xd8a020,4.6+s,1.8,zb+.4);B(4.2,.3,.5,0xd8a020,4.6,3.5,zb+.4);
    pipe(k,-7.2,zb+.3,4.6);pipe(k,-6.6,zb+.3,4.6);B(12,.2,.3,0x7a828c,-2,4.3,zb+.4,{ns:true});B(12,.12,.2,0xb8402a,-2,4,zb+.35,{ns:true});
    BAN(k,'선수 외 출입 금지',-3.2,3,zb+.2,3,.55,'#8a1a1a','#fff','#f4f4f4');
    /* 장비 상자 위의 봉투 */
    B(1,.8,.7,0x2a3a5a,-.2,.4,-1);B(1.04,.08,.74,0xd8dce4,-.2,.84,-1,{ns:true});B(.5,.08,.3,0xf0e8d0,-.2,.93,-1,{ns:true});B(.12,.02,.12,0xc8202a,-.2,.98,-1,{ns:true});
    ath(k,'야구선수',1,1.2,-1,-PI/2+.5,'idle');
    for(let i=0;i<6;i++){const b=B(.09,1.3,.09,0xc89a60,-5.6+i*.3,.66,zb+.5,{ns:true});b.rotation.x=-.12}B(2,.1,.2,0x3a3a42,-4.85,.5,zb+.62,{ns:true});
    CYL(k,.34,.3,.5,0x2a6ac8,-3.6,.25,zb+1);for(let i=0;i<6;i++)sph(k,-3.75+(i%3)*.15,.55,zb+.9+Math.floor(i/3)*.18,.09,0xf4f4f0);
    bench(k,-5.4,1.2,2.4);bag(k,-5.6,0,2.4);files(k,7,zb+2.2,1);exting(k,-7.4,-1);
    addNpc(k.o,6.2,1,-2,{pose:'smoke',male:true,age:44,outfit:J()});
    for(const x of[-4,1]){B(1.6,.08,.3,0x8a929c,x,4.7,-2,{ns:true});glow(1.4,.04,.2,0xd8f0d8,x,4.64,-2,k.root)}
    k.lamp(4.6,2.4,zb+1.6,0xd8f0ff,1.1,9);k.lamp(-3,3.8,0,0xc8d0b0,.55,9);GFIN(k);
  });

  /* ============ 2-3: 새벽 찜질방 — 수건 쓰고 밀담 (수상) ============ */
  W('mf_sauna',()=>{
    const k=IN('mf_sauna',15,11,5,0xb8854e,0x8a5a34,0x4a2a14,'wood',{pos:[3.6,4.6,9],look:[-.4,1.2,-1.6]},{hemi:.7,sun:.15},0x14090a,{x:-2,z:-1,yaw:PI/2-.3,h:.52});const{B,zb}=k;DARK(k,0x14090a);
    k.o.spots.sit={x:-2,z:-1,yaw:PI/2-.3,h:.52};k.o.spots.stand={x:2.8,y:0,z:1.4,yaw:-2.2};
    for(let i=0;i<29;i++)B(.06,4.6,.06,0x6a4020,-7+i*.5,2.3,zb+.16,{ns:true});
    /* 불가마 */
    CYL(k,1.7,1.8,1.6,0xa87858,4.6,.8,zb+2);sph(k,4.6,1.5,zb+2,1.68,0xb88868);B(1.1,1.4,.14,0x2a1008,4.6,.7,zb+3.74);glow(.86,1.16,.04,0xff7a2a,4.6,.62,zb+3.83,k.root);BAN(k,'참숯 불가마 92℃',4.6,3.9,zb+.3,3,.5,'#4a1a08','#ffd890','#8a4a1a');
    const towel=(c)=>({top:c,bottom:c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xe8b890,cap:0xf4f4f0});
    bench(k,-2,-1,1);bench(k,.6,-1,1);bench(k,-.7,-3,2.6);k.o.snapSit=1;
    addNpc(k.o,.6,-1,-PI/2+.3,{pose:'sit',male:true,age:26,grade:'S',body:'fit',outfit:towel(0xe8905a)});
    addNpc(k.o,-1.4,-3,0,{pose:'sit',male:true,age:48,body:'fat',outfit:towel(0x8a9a9a)});
    addNpc(k.o,.1,-3,0,{pose:'sit',male:true,age:33,outfit:J(towel(0x8a9a9a))});
    B(1,.06,.8,0x6a4020,-.7,.52,-1);for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])B(.08,.5,.08,0x4a2a14,-.7+a*.42,.25,-1+b*.32,{ns:true});
    for(let i=0;i<4;i++)sph(k,-.95+i*.16,.62,-1.15,.075,0xc89060);for(const x of[-.9,-.5]){CYL(k,.1,.08,.24,0xf4e0b0,x,.67,-.8);CYL(k,.015,.015,.2,0xc8202a,x+.03,.86,-.8)}
    for(const [x,z] of[[-5,1],[-4.2,2.6]]){B(1.9,.08,.9,0xd8c0a0,x,.04,z,{ns:true});B(.4,.18,.7,0x8a6a44,x-.7,.17,z,{ns:true})}
    for(let i=0;i<8;i++)B(.5,.14,.4,0xf4f4f0,-6.4,.6+i*.14,zb+.9,{ns:true});B(.9,.5,.8,0x6a4020,-6.4,.28,zb+.9);
    for(let i=0;i<6;i++)puff(k,3.4+i*.5,.3,-1.6+(i%3)*.4,.14);
    clock(k,-3.6,3.6,zb+.24,3,10);vending(k,-.4,zb+.6,0x2a6ac8);k.plant(6.6,2.8,1);
    bulb(k,-.7,3.3,-1,0xffc070,1);k.lamp(4.6,1,zb+4.6,0xff6a20,.9,6);k.lamp(-5,2.8,1,0xffb060,.35,7);GFIN(k);
  });

  /* ============ 3: 밤의 복싱 체육관 — 링 밖에서 (수상) ============ */
  W('mf_boxing',()=>{
    const k=IN('mf_boxing',17,12,6,0x3a3236,0x4a3a36,0x8a1a1a,'wood',{pos:[4.6,5.2,11],look:[-.6,1.6,-1.8]},{hemi:.55,sun:.12},0x0a0708,{x:3.4,y:0,z:-.4,yaw:-PI/2-.25});const{B,zb}=k;DARK(k,0x0a0708);
    const RX=-1.6,RZ=-2.6,H=.6;
    B(5.6,H,4.8,0x1c2a4a,RX,H/2,RZ);B(5.3,.04,4.5,0xd8d0c0,RX,H+.02,RZ,{ns:true});
    for(const a of[-2.7,2.7])for(const b of[-2.3,2.3])CYL(k,.09,.09,1.4,a<0===b<0?0xc8202a:0x2a5ac8,RX+a,H+.7,RZ+b);
    for(const y of[.5,.85,1.2]){for(const b of[-2.3,2.3])B(5.4,.05,.05,0xf4f4f4,RX,H+y,RZ+b,{ns:true});for(const a of[-2.7,2.7])B(.05,.05,4.6,0xf4f4f4,RX+a,H+y,RZ,{ns:true})}
    /* 코너 의자에 주저앉은 선수와 코치 */
    B(.6,.1,.5,0x8a2a2a,RX+1.6,H+.47,RZ-1.2);B(.1,.42,.1,0x55585f,RX+1.6,H+.21,RZ-1.2,{ns:true});
    k.o.snapSit=1;addNpc(k.o,RX+1.6,RZ-1.2,.5,{pose:'sit',male:true,age:25,grade:'S',body:'fit',y:H-.16,outfit:{top:0xe8b890,bottom:0xc8202a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x14141a,cap:null}});
    addNpc(k.o,RX-1,RZ,.3,{pose:'punch',male:true,age:27,body:'fit',y:H,outfit:{top:0xe8b890,bottom:0x2a5ac8,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x14141a,cap:null}});
    CYL(k,.05,.05,1.4,0x55585f,5.4,5,-3.6);CYL(k,.45,.45,1.7,0x8a1a1a,5.4,2.4,-3.6);
    addNpc(k.o,5.4,-2.2,PI,{pose:'punch',male:true,age:23,body:'fit',outfit:CAS(0x55585f)});
    addNpc(k.o,-6,-1.6,1.2,{pose:'idle',male:true,age:55,body:'fat',outfit:CAS(0x2a3a2a)});
    bag(k,4.6,0,.8);
    for(let i=0;i<3;i++){B(.5,.3,.3,[0xc8202a,0x14141a,0x2a5ac8][i],-6.6+i*.7,1.9,zb+.3);B(.6,.06,.4,0x3a3a42,-6.6+i*.7,1.7,zb+.35,{ns:true})}
    for(let i=0;i<2;i++)portrait(k,.6+i*2,3.9,zb+.2,i,false);
    BAN(k,'○○ 복싱 — 세계 챔피언의 산실',-3.6,4.9,zb+.2,6,.7,'#14060a','#ffd890','#8a1a1a');
    bench(k,-5.6,2.6,2.6);for(let i=0;i<4;i++)CYL(k,.2,.2,.14,0x2a2a30,6.8,.1+i*.15,2);clock(k,6.6,4.2,zb+.2,11,55);exting(k,7.8,-1);
    B(.9,.1,.9,0x3a3d44,RX,5.8,RZ,{ns:true});glow(.7,.05,.7,0xfff4d0,RX,5.73,RZ,k.root);beam(k,RX,5.7,RZ,0xfff0d0,.07,2.6);
    k.lamp(RX,4.6,RZ,0xfff0d0,1.2,9);k.lamp(4,3,1,0xff6a4a,.4,8);GFIN(k);
  });

  /* ============ 3: 야간 경마장 VIP 난간 (수상) ============ */
  W('mf_racetrack',()=>{
    const k=OUT('mf_racetrack',0x2a4a2a,null,{pos:[8,7,15],look:[-.6,1.4,-2.4]},{x:.4,y:1.2,z:3.2,yaw:PI-.25},{hemi:.65,sun:.2},0x0a0e1c);const{B}=k;DARK(k,0x0a0e1c);
    B(40,.04,6,0xa8784a,0,.03,-4,{ns:true});for(const z of[-7,-1]){B(40,.08,.08,0xf4f4f4,0,.9,z,{ns:true});for(let i=0;i<27;i++)B(.08,.9,.08,0xf4f4f4,-19.5+i*1.5,.45,z,{ns:true})}
    /* 말과 기수 */
    const horse=(x,z,c,silk,num)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(1.5,.62,.5,c,0,1.15,0);const n=grp(g,.8,1.35,0);n.rotation.z=-.7;Bx(n)(.3,.8,.3,c,0,.3,0);b(.56,.3,.26,c,1.45,1.95,0);b(.1,.16,.06,c,1.28,2.16,.08);b(.1,.16,.06,c,1.28,2.16,-.08);b(.3,.14,.2,0x14100c,1.66,1.86,0);const t=grp(g,-.8,1.35,0);t.rotation.z=-.8;Bx(t)(.14,.7,.14,0x14100c,0,-.3,0);
      const legs=[];for(const [a,s] of[[.55,.16],[.55,-.16],[-.55,.16],[-.55,-.16]]){const l=grp(g,a,.92,s);Bx(l)(.13,.9,.13,c,0,-.45,0);Bx(l)(.16,.1,.17,0x14100c,0,-.88,0);legs.push(l)}
      b(.5,.08,.54,0x8a1a1a,0,1.49,0);b(.36,.56,.36,silk,.14,1.92,0).rotation.z=-.5;b(.3,.28,.3,0xe8c0a0,.46,2.26,0);b(.34,.14,.34,silk,.46,2.45,0);for(const s of[-.28,.28])b(.4,.14,.14,0xf4f4f4,0,1.55,s);
      canvasPlane(.36,.36,64,64,(cx,w,h)=>{cx.fillStyle='#fff';cx.fillRect(0,0,w,h);txt(cx,String(num),w/2,48,46,'#111')},g,-.3,1.2,.27);
      k.ticks.push(T=>{g.position.x=((x+T*3.2+14)%28)-14;legs.forEach((l,i)=>l.rotation.z=Math.sin(T*11+(i<2?0:2.6))*.6)})};
    horse(-6,-2.4,0x6a4028,0xe83a3a,7);horse(-1.4,-3.8,0x2a1c14,0x2a6ae8,3);horse(2.6,-2.8,0x8a6040,0xf4d040,1);horse(7,-5,0xc8b090,0x40b860,9);
    screen(k,-7,4.8,-10,8,3.6,(c,w,h)=>{c.fillStyle='#06140c';c.fillRect(0,0,w,h);txt(c,'제 9 경주 · 배당',w/2,38,28,'#f4d040');['1 번개   2.10','3 태풍   4.75','7 새벽별 1.45','9 흑진주 38.6'].forEach((t,i)=>txt(c,t,w/2,82+i*38,26,i===3?'#ff5a5a':'#8ae8b0'))});
    for(const x of[-10.4,-3.6])CYL(k,.16,.16,3,0x55585f,x,1.5,-10);
    stands(k,6.6,-9.4,0,10,4);floodpole(k,-12,-8,7);floodpole(k,13,-8,7);
    /* VIP 단상 */
    B(8,1.2,3.6,0x3a2a28,0,.6,3.2);B(8.1,.06,3.7,0x6a1420,0,1.21,3.2,{ns:true});for(let i=0;i<17;i++)B(.07,.9,.07,0xd8b84a,-4+i*.5,1.69,1.45,{ns:true});B(8.1,.1,.14,0xd8b84a,0,2.14,1.45,{ns:true});
    for(const x of[-2.4,2.6]){CYL(k,.45,.45,.07,0x2a1a18,x,2.14,3.6);CYL(k,.06,.06,.9,0xd8b84a,x,1.68,3.6);cup(k,x+.15,2.18,3.5,0xf4c020);money(k,x-.35,2.2,3.7,3)}
    addNpc(k.o,-1.4,2.4,PI,{pose:'idle',male:true,age:58,body:'fat',y:1.2,outfit:RICH()});
    addNpc(k.o,-3.2,3,PI-.4,{pose:'idle',male:false,age:45,y:1.2,outfit:RICH()});
    addNpc(k.o,2,2.3,PI,{pose:'clap',male:true,age:39,y:1.2,outfit:J()});
    addNpc(k.o,3.4,4.2,-2.2,{pose:'idle',male:true,age:33,y:1.2,outfit:J()});
    B(.14,.14,.3,0x14141a,.4,2.25,1.6,{ns:true});B(.14,.14,.3,0x14141a,.62,2.25,1.6,{ns:true});
    for(let i=0;i<6;i++)B(.2,.01,.3,0xf4f4e8,-3+((i*17)%11)*.5,1.25,2.6+((i*7)%5)*.4,{ns:true}).rotation.y=i;
    k.lamp(0,6,-4,0xf4f8ff,.9,22);k.lamp(0,3.6,3.6,0xffc070,.8,8);GFIN(k);
  });

  /* ============ 3-4: e스포츠 결승 무대 — 어둠 속 부스 (범죄 느낌) ============ */
  W('mf_esports',()=>{
    const k=IN('mf_esports',24,15,9,0x14121e,0x100e1a,0x5a2ae8,'tile',{pos:[8,7.4,15],look:[-.4,2,-2.4]},{hemi:.55,sun:.12},0x05040a,{x:6.6,y:0,z:1.4,yaw:-1.9});const{B,zb}=k;k.o.wide=1;DARK(k,0x05040a);
    B(15,.5,6.4,0x1e1a30,-2,.25,-3.2);for(const z of[-6.3,-.1])glow(15,.08,.08,0x6a3aff,-2,.5,z+.03,k.root);
    screen(k,-2,5.2,zb+.25,12,4.4,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#3a0a1a');g.addColorStop(.5,'#0a0a1a');g.addColorStop(1,'#0a1a4a');c.fillStyle=g;c.fillRect(0,0,w,h);txt(c,'WORLD CHAMPIONSHIP 결승',w/2,54,42,'#f4d040');txt(c,'RED DRAGONS',w*.19,160,34,'#ff6a6a');txt(c,'2 : 2',w/2,165,64);txt(c,'BLUE WOLVES',w*.81,160,34,'#6aa8ff');txt(c,'전 세계 동시 시청 4,200만',w/2,236,28,'#b8b0d8')});
    /* 두 팀: 서로 마주 보고 앉는다 */
    const pc=(x,z,face,col,i)=>{const g=grp(k.root,x,.5,z);g.rotation.y=face+PI;chair(g,0,0,col,col);k.o.snapSit=1;addNpc(k.o,x,z,face,{pose:'sit',male:true,age:19+i%6,job:'프로게이머',grade:'S',body:'normal',hair:HAIR[(i*2)%6],y:.34});
      const fx=Math.sin(face),dx=x+fx*.95;B(.8,.07,1.2,0x2a2838,dx,1.24,z);B(.6,.7,.1,0x1a1828,dx,.85,z,{ns:true});B(.07,.46,.7,0x0a0a10,dx+fx*.22,1.52,z,{ns:true});glow(.02,.36,.6,col,dx+fx*.27,1.52,z,k.root);B(.24,.03,.6,0x14141a,dx-fx*.18,1.29,z,{ns:true})};
    for(let i=0;i<3;i++){pc(-7.4,-5+i*1.8,PI/2,0xc8303a,i);pc(3.4,-5+i*1.8,-PI/2,0x2a6ae8,i+3)}
    trophy(k,-2,1.2,-3.6,1.5);B(1,.7,1,0x2a2040,-2,.85,-3.6);
    for(const x of[-9.8,6.2]){beam(k,x,8.6,-3,x<0?0xff4a6a:0x4a8aff,.07,1.6)}for(const x of[-2])beam(k,x,8.6,-3.6,0xffe8b0,.07,1.4);
    /* 관객석 */
    for(let r=0;r<3;r++){for(let i=0;i<13;i++){const x=-9+i*1.1,z=2+r*1.5;B(.7,.5,.5,0x2a2440,x,.25,z);B(.7,.7,.12,0x2a2440,x,.75,z+.3);if((i*5+r*3)%4)glow(.12,.2,.03,[0x50e8ff,0xff5ac8,0xf4ff60][(i+r)%3],x+.22,.95,z-.15,k.root)}}
    /* 어두운 부스 */
    B(3.4,.1,3,0x0c0a14,7.6,.05,.4);B(3.4,3,.14,0x14101e,7.6,1.5,-1.1);B(.14,3,3,0x14101e,9.3,1.5,.4);desk(k,8,-.2,1.4,.7,0x2a2030);money(k,7.5,.86,-.3,8);
    addNpc(k.o,8.4,1.4,-2,{pose:'idle',male:true,age:40,outfit:J()});
    cctv(k,-11,6.4,zb+.6,.6);
    k.lamp(-7,5,-3,0xff4a6a,.8,12);k.lamp(3,5,-3,0x4a8aff,.8,12);k.lamp(7.6,2.6,.6,0x8a5aff,.6,5);k.lamp(-2,6,-2,0xfff0d0,.6,10);GFIN(k);
  });

  /* ============ 4: 지하 배당 상황실 (범죄) ============ */
  W('mf_oddsroom',()=>{
    const k=IN('mf_oddsroom',28,18,10,0x141a18,0x0e1412,0x1a8a5a,'tile',{pos:[10,10,18],look:[-.4,2.4,-3]},{hemi:.55,sun:.12},0x030605,{x:0,y:1.6,z:-4.6,yaw:0});const{B,zb}=k;k.o.wide=1;DARK(k,0x030605);
    for(let r=0;r<2;r++)for(let i=0;i<7;i++)odds(k,-11.4+i*3.8,4.2+r*2.5,zb+.3+((i===0||i===6)?.1:0),3.3,2.1,i+r*7);
    BAN(k,'오늘 밤 42경기 · 실수는 없다',0,8.9,zb+.3,10,.9,'#04140c','#8affc0','#1a8a5a');
    canvasPlane(22,.5,900,24,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);txt(c,'▲ 레드 1.45  ▼ 블루 6.20  ▲ 타이거 2.05  ▼ 스타즈 3.30  ▲ 시티 1.12  ▼ 유나이티드 9.80',w/2,18,17,'#ffcc40')},k.root,0,2.6,zb+.3);
    /* 두목 단상 */
    B(5,1.6,2.8,0x1c2a24,0,.8,-4.8);for(const x of[-2.4,2.4])glow(.08,1.6,.08,0x2affa0,x,.8,-3.36,k.root);glow(5,.06,.06,0x2affa0,0,1.62,-3.36,k.root);
    for(let i=0;i<4;i++)B(1.4,.4,.5,0x1c2a24,3.2+i*.5,1.4-i*.4,-4.8);
    addNpc(k.o,-1.8,-4.8,.3,{pose:'idle',male:true,age:42,y:1.6,outfit:J()});
    let n=0;for(let r=0;r<3;r++){const z=.2+r*2.8;for(const x of[-10,-6.6,-3.2,3.2,6.6,10]){desk(k,x,z,2.2,.9,0x1e2a26);for(const s of[-.7,.7]){B(.5,.32,.04,0x0a100e,x+s,1.1,z+.2,{ns:true});glow(.44,.26,.02,0x2ac87a,x+s,1.1,z+.17,k.root);B(.07,.12,.07,0x3a3d44,x+s,.88,z+.2,{ns:true})}B(.14,.08,.3,n%3?0x14141a:0xc8202a,x,.86,z-.2,{ns:true});seat(k,x,z-.85,0,0x2a3a34);k.o.snapSit=1;addNpc(k.o,x,z-.85,0,{pose:'study',male:(n*3)%5>1,age:22+(n*7)%22,outfit:J(DARKC(n%2?0x1c2a24:0x22222a))});n++}}
    for(let i=0;i<7;i++)money(k,-13.2,.1+i*.11,3.6,8);for(const x of[11.4,12.4]){bag(k,x,0,4.6);bag(k,x,0,5.8)}
    addNpc(k.o,-12.4,1,1.4,{pose:'idle',male:true,age:36,outfit:J()});addNpc(k.o,12.4,1,-1.4,{pose:'idle',male:true,age:45,outfit:J()});addNpc(k.o,0,2,0,{pose:'walk',male:false,age:29,outfit:J()});
    cctv(k,-13,8,zb+.6,.7);cctv(k,13,8,zb+.6,-.7);
    k.lamp(-8,6,0,0x3affa0,.55,17);k.lamp(8,6,0,0x3affa0,.55,17);k.lamp(0,6,-4,0xfff0c8,.9,11);k.lamp(0,7,7,0x8ab8ff,.4,15);GFIN(k);
  });

  /* ============ 4-5: 밤바다 요트 — 월드스타의 애원 (범죄) ============ */
  W('mf_yacht',()=>{
    const k=OUT('mf_yacht',0x0c2038,null,{pos:[3,6.6,12.6],look:[-.6,2,-.8]},{x:-3.4,y:1,z:.6,yaw:PI/2-.3},{hemi:.65,sun:.22},0x050a18);const{B,M}=k;DARK(k,0x050a18);
    for(let i=0;i<70;i++){const x=-22+((i*37)%44),z=-18+((i*23)%34);if(Math.abs(x)<9&&z>-5&&z<5)continue;const w=glow(.9+(i%3)*.4,.02,.08,0x2a5a8a,x,.04,z,k.root);k.ticks.push(T=>w.position.x=x+Math.sin(T*.8+i)*.5)}
    /* 먼 도시 불빛과 달 */
    for(let i=0;i<30;i++){const h=1+((i*13)%9)*.45,x=-24+i*1.65;B(1.3,h,.6,0x0c1428,x,h/2,-22);for(let j=0;j<4;j++)if((i+j)%3)glow(.14,.14,.04,0xf4d888,x-.4+j*.27,h*.35+((i*j)%4)*.3,-21.68,k.root)}
    M(new THREE.SphereGeometry(1.2,20,14),0xf4f0d8,9,10,-22,0x9a9478);
    /* 선체와 갑판 */
    B(13,1,7,0xf0f2f4,0,.5,0);B(13.2,.18,7.2,0x1a3a6a,0,.3,0,{ns:true});for(let i=0;i<3;i++)B(1.2,.9,6-i*1.8,0xf0f2f4,7+i*1.1,.45,0);B(12.6,.04,6.6,0xb8885a,0,1.02,0,{ns:true});for(let i=0;i<16;i++)B(.02,.005,6.6,0x8a5a34,-6+i*.8,1.045,0,{ns:true});
    for(const z of[-3.4,3.4]){B(13,.07,.07,0xd8dce4,0,z<0?2:1.5,z,{ns:true});for(let i=0;i<14;i++)B(.05,z<0?1:.5,.05,0xd8dce4,-6.4+i*.98,z<0?1.5:1.25,z,{ns:true})}
    B(5,2.4,1.8,0xf4f4f6,2.6,2.2,-2.3);B(5.4,.2,2.2,0xf4f4f6,2.6,3.5,-2.3);for(let i=0;i<4;i++)glow(.8,.9,.04,0xffd890,.9+i*1.15,2.4,-1.38,k.root);CYL(k,.08,.08,3,0xd8dce4,2.6,5,-2.3);k.ticks.push(T=>{});glow(.16,.16,.16,0xff2a2a,2.6,6.5,-2.3,k.root);
    sofa(k,-3.8,-2.4,0x14284a);
    CYL(k,.6,.6,.07,0x2a1a10,-2,1.8,1.6);CYL(k,.07,.07,.76,0xd8b84a,-2,1.41,1.6);CYL(k,.1,.1,.4,0x2a5a3a,-2.15,2.04,1.5);cup(k,-1.8,1.84,1.7,0xf4c020);money(k,-2.2,1.87,1.8,3);
    kneelAth(k,'축구선수',0,0,.9,-1.15,1);
    ath(k,'농구선수',2,3,1.6,-1.3,'idle',1);
    addNpc(k.o,-5.2,-.6,1.2,{pose:'idle',male:true,age:35,y:1,outfit:J()});addNpc(k.o,4.6,.2,-1.5,{pose:'idle',male:true,age:41,y:1,outfit:J()});addNpc(k.o,-.8,-2.2,.2,{pose:'idle',male:false,age:30,y:1,outfit:J()});
    cry(k,'눈감아 주세요…',.9,3.3,1);
    beam(k,0,7,.9,0xd8e8ff,.06,1.2);
    k.lamp(-2,4,1,0xffd8a0,1,9);k.lamp(3,3,0,0xffc880,.6,7);k.lamp(-8,6,-4,0x6a8aff,.5,20);GFIN(k);
  });

  /* ============ 4-5: 결승전 VIP 유리 박스 — 협회장과 스타 (범죄) ============ */
  W('mf_skybox',()=>{
    const k=IN('mf_skybox',18,12,6.4,0x1c1a22,0x221e28,0xd8b84a,'tile',{pos:[.6,5,11],look:[-.6,1.8,-1.6]},{hemi:.65,sun:.15},0x07060a,{x:-4.4,z:-.4,yaw:1.3,h:.66});const{B,zb}=k;DARK(k,0x07060a);
    k.o.spots.sit={x:-4.4,z:-.4,yaw:1.3,h:.66};k.o.spots.stand={x:-2.6,y:0,z:-2.2,yaw:.8};
    /* 통유리 너머 경기장 */
    screen(k,0,3.1,zb+.22,15,4.6,(c,w,h)=>{c.fillStyle='#0a1024';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=['#e8564a','#f4d040','#4a8ae8','#f4f4f4','#50c878'][i%5];c.fillRect((i*53)%w,40+((i*29)%(h*.42)),4,6)}c.fillStyle='#2a8a3a';c.beginPath();c.moveTo(w*.18,h*.55);c.lineTo(w*.82,h*.55);c.lineTo(w*.99,h);c.lineTo(w*.01,h);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(w/2,h*.55);c.lineTo(w/2,h);c.stroke();c.beginPath();c.ellipse(w/2,h*.76,70,24,0,0,PI*2);c.stroke();for(let i=0;i<18;i++){c.fillStyle=i%2?'#ff4a4a':'#4a8aff';c.fillRect(w*.2+((i*97)%(w*.6)),h*.6+((i*31)%(h*.32)),7,13)}for(const x of[60,w-60]){c.fillStyle='#fffbe0';c.fillRect(x-30,10,60,18)}txt(c,'세계 챔피언스 결승  ·  후반 88분',w/2,32,28,'#f4d040')});
    for(let i=0;i<=5;i++)B(.1,4.9,.12,0x8a7a4a,-7.5+i*3,3.1,zb+.34,{ns:true});B(15.3,.14,.14,0x8a7a4a,0,.74,zb+.34,{ns:true});
    B(9,.03,5,0x4a0c18,-.6,.02,.2,{ns:true});
    /* 가죽 의자 */
    {const g=grp(k.root,-4.4,0,-.4),b=Bx(g);g.rotation.y=1.3;b(1.4,.3,1.2,0x1a1014,0,.51,0);b(1.4,1.9,.3,0x2a1418,0,1.45,-.65);for(const s of[-.8,.8]){b(.24,.6,1.2,0x2a1418,s,.75,0);b(.26,.08,1.24,0xd8b84a,s,1.08,0)}b(.3,.36,.3,0x1a1014,0,.18,0)}
    B(1.4,.08,.9,0x14101a,-2.4,.56,.9);for(const s of[-.6,.6])B(.08,.52,.7,0xd8b84a,-2.4+s,.26,.9);money(k,-2.9,.65,.8,9);trophy(k,-1.9,.6,.7,.8);
    kneelAth(k,'축구선수',1,.2,.5,-1.1);
    addNpc(k.o,2.4,-1,-1.1,{pose:'sad',male:true,age:61,body:'fat',outfit:RICH()});addNpc(k.o,4,-.4,-1.2,{pose:'sad',male:true,age:57,outfit:RICH()});
    ath(k,'농구선수',3,5.4,1.6,-1.4,'idle');
    addNpc(k.o,-6.4,-2.6,.7,{pose:'idle',male:true,age:34,outfit:J()});addNpc(k.o,7,-2.6,-.7,{pose:'idle',male:true,age:39,outfit:J()});
    cry(k,'제가 책임지죠…',3.4,3.1,-1);cry(k,'선발 빠질게요…',.2,2.1,1.2);
    sofa(k,6.6,3.6,0x2a1418);k.plant(-8,zb+1,1.3);k.plant(8,zb+1,1.3);
    for(const x of[-8,8]){CYL(k,.05,.05,2.4,0xd8b84a,x,1.2,1.4);CYL(k,.24,.4,.44,0x3a2418,x,2.6,1.4);glow(.5,.06,.5,0xffc880,x,2.36,1.4,k.root)}
    k.lamp(-1,4,1,0xffe0c0,.9,10);k.lamp(-4.6,3,-.8,0xffc060,.7,6);k.lamp(0,3,zb+1.6,0x80d890,.6,9);GFIN(k);
  });

  /* ============ 5: 트로피의 방 — 종목별 세계 챔피언이 무릎 (웅장) ============ */
  W('mf_trophy',()=>{
    const k=IN('mf_trophy',32,22,12,0x1a1612,0x14100c,0xd8b84a,'tile',{pos:[-2,8.4,17],look:[-2.6,2.8,-3]},{hemi:.65,sun:.15},0x060504,{x:-9.6,z:-2.4,yaw:1.3,h:2.02});const{B,zb}=k;k.o.wide=1;DARK(k,0x060504);
    k.o.spots.sit={x:-9.6,z:-2.4,yaw:1.3,h:2.02};k.o.spots.stand={x:-8.6,y:1.38,z:-1,yaw:1.3};
    /* 황금 의자와 단 */
    for(let i=0;i<3;i++)B(7-i*1,.46,7-i*1,i%2?0x3a2a14:0x4a3618,-10,.23+i*.46,-2.4);
    {const g=grp(k.root,-9.6,1.38,-2.4),b=Bx(g);g.rotation.y=1.3;b(1.6,.5,1.3,0x6a0a18,0,.39,0);b(1.6,.06,1.34,0xd8b84a,0,.14,0);b(1.8,3,.34,0xd8b84a,0,2,-.75);b(1.3,2.4,.06,0x6a0a18,0,1.9,-.55);for(const s of[-.95,.95]){b(.26,.7,1.3,0xd8b84a,s,.75,0)}}
    BAN(k,'◆  모든 우승은 여기서 정해진다  ◆',0,10,zb+.4,15,1.4,'#1a1206','#f4d878','#d8b84a');
    for(let i=0;i<9;i++)portrait(k,-12+i*3,7.4,zb+.3,i,i%2===0);
    /* 트로피 진열장 */
    for(let c=0;c<6;c++){const x=-11+c*4.4;B(3.4,4.4,.9,0x2a1c10,x,2.2,zb+.75);for(let r=0;r<3;r++){glow(3.1,.05,.05,0xffe8a0,x,1.5+r*1.3,zb+1.23,k.root);B(3.2,.08,.55,0x8a6a2a,x,.55+r*1.3,zb+1.42,{ns:true});for(let i=0;i<3;i++)trophy(k,x-1+i,.59+r*1.3,zb+1.44,.62+((c+r+i)%3)*.12)}}
    B(16,.04,3.4,0x6a0a1c,1,.03,-2.4,{ns:true});for(const s of[-1.75,1.75])B(16,.05,.12,0xd8b84a,1,.04,-2.4+s,{ns:true});
    [['축구선수',-3.6,-4.6],['야구선수',-2.8,-2.4],['농구선수',-3.6,-.2],['수영선수',0,-3.8],['프로게이머',.6,-1.4],['축구선수',-.4,1]].forEach(([sp,x,z],i)=>{kneelAth(k,sp,i,x,z,-1.05);beam(k,x,9,z,0xfff0d0,.05,1)});
    cry(k,'메달 드릴게요',-3.6,1.6,-4.6,{tail:1});cry(k,'비밀로 해 주세요',0,1.6,-3.8,{up:0.4,tail:-1});cry(k,'질게요…',-0.4,1.6,1);
    for(let i=0;i<7;i++)addNpc(k.o,-2+i*2.2,-7.4,0,{pose:'idle',male:i%3!==1,age:26+(i*7)%20,outfit:J(DARKC(i%2?0x1c2a24:0x17171d))});
    for(let i=0;i<4;i++)addNpc(k.o,5.6+i*1.6,1.2,-PI/2,{pose:'idle',male:i%2===0,age:30+i*4,outfit:J()});
    for(const z of[-5.66,.86]){addNpc(k.o,-10,z,1.3,{pose:'idle',male:true,age:34,y:.46,outfit:J()})}
    for(const x of[-14,13]){B(1.2,10,1.2,0x2a1e10,x,5,zb+1.4);B(1.6,.5,1.6,0xd8b84a,x,10.2,zb+1.4)}
    k.lamp(-8,7,-2,0xffe0a0,1.1,15);k.lamp(0,6,-2,0xfff0d8,.8,13);k.lamp(8,6,-4,0xffd890,.6,13);k.lamp(0,6,6,0xd8d8ff,.4,14);GFIN(k);
  });

  /* ============ 5: 만원 세계 결승 — 경기장이 통째로 내 것 (웅장) ============ */
  W('mf_final',()=>{
    const k=OUT('mf_final',0x1e6a2a,null,{pos:[9,13,24],look:[-.6,2.6,-4]},{x:0,y:4,z:-10,yaw:0},{hemi:.75,sun:.3},0x050812);const{B}=k;k.o.wide=1;DARK(k,0x050812);
    for(let i=0;i<10;i+=2)B(3,.02,20,0x267a32,-13.5+i*3,.02,0,{ns:true});
    for(const [w,d,x,z] of[[28,.14,0,-7],[28,.14,0,9],[.14,16,-14,1],[.14,16,14,1],[28,.14,0,1]])B(w,.03,d,0xf4f4f4,x,.04,z,{ns:true});for(let i=0;i<40;i++){const a=i*PI/20;B(.5,.03,.14,0xf4f4f4,Math.cos(a)*3.2,.045,1+Math.sin(a)*3.2,{ns:true}).rotation.y=-a-PI/2}
    goal(k,-13.6,1,PI/2);goal(k,13.6,1,-PI/2);
    stands(k,0,-13,0,32,6);stands(k,-18,0,PI/2,24,5);stands(k,18,0,-PI/2,24,5);
    screen(k,0,12.6,-18,18,4.6,(c,w,h)=>{c.fillStyle='#0a0a14';c.fillRect(0,0,w,h);txt(c,'WORLD FINAL',w/2,56,40,'#f4d040');txt(c,'3 : 0',w/2,170,110);txt(c,'레드',w*.14,160,48,'#ff6a6a');txt(c,'블루',w*.86,160,48,'#6aa8ff');txt(c,'결과는 처음부터 정해져 있었다',w/2,248,34,'#ff8a8a')});
    for(const x of[-6,6])CYL(k,.3,.3,10.4,0x3a3d44,x,5.2,-18.2);
    floodpole(k,-20,-14,13);floodpole(k,20,-14,13);floodpole(k,-20,13,13);floodpole(k,20,13,13);
    /* 두목의 단상 */
    B(8,4,3,0x2a1c14,0,2,-10);B(8.2,.16,3.2,0xd8b84a,0,4.02,-10,{ns:true});for(let i=0;i<13;i++)B(.09,1,.09,0xd8b84a,-3.9+i*.65,4.6,-8.55,{ns:true});B(8,.1,.12,0xd8b84a,0,5.14,-8.55,{ns:true});B(2,4,.06,0x8a0a1c,0,2,-8.46,{ns:true});
    addNpc(k.o,-2.6,-10,.2,{pose:'idle',male:true,age:37,y:4.1,outfit:J()});addNpc(k.o,2.6,-10,-.2,{pose:'clap',male:false,age:32,y:4.1,outfit:J()});
    trophy(k,0,.04,-6,3);
    /* 센터 서클의 월드스타들 */
    [['축구선수',-5,-2],['축구선수',-2.6,-.8],['축구선수',0,-2.4],['축구선수',2.6,-.8],['축구선수',5,-2],['야구선수',-3.8,2.6],['농구선수',0,2.2],['수영선수',3.8,2.6]].forEach(([sp,x,z],i)=>{kneelAth(k,sp,i,x,z,Math.atan2(-x,-10-z)*.45-(x<0?-.5:.5)*(x?1:0));beam(k,x,12,z,0xfff0e0,.035,1.3)});
    for(let i=0;i<9;i++){const x=-10+i*2.5;addNpc(k.o,x,6.4,PI,{pose:'idle',male:i%4!==1,age:25+(i*7)%20,outfit:J(DARKC(i%2?0x1c2a24:0x17171d))})}
    for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*9.6,z=-4+i*3;addNpc(k.o,x,z,s<0?PI/2:-PI/2,{pose:'film',male:true,age:28+i*5,outfit:CAS(0x3a3a46)});flashcam(k,x-s*.6,1.6,z)}
    for(let i=0;i<120;i++){const x=-13+((i*37)%26),z=-7+((i*23)%15),m=glow(.1,.02,.16,[0xf4d040,0xd8b84a,0xf4f4f4][i%3],x,6,z,k.root);k.ticks.push(T=>{m.position.y=9-((T*1.1+i*.37)%9);m.rotation.y=T*3+i})}
    cry(k,'영웅이었는데…',-5,1.6,-2);cry(k,'시키는 대로…',5,1.6,-2);
    k.lamp(0,9,0,0xf4f8ff,1,30);k.lamp(0,7,-9,0xffd890,1,14);k.lamp(-10,8,6,0xd8e0ff,.5,22);k.lamp(10,8,6,0xd8e0ff,.5,22);GFIN(k);
  });

  Object.assign(PLACE_N,{mf_field:'동네 운동장',mf_pub:'스포츠 펍',mf_bbq:'고깃집 회식',mf_locker:'선수 라커룸',mf_tunnel:'야구장 뒤 통로',mf_sauna:'새벽 찜질방',mf_boxing:'밤의 복싱 체육관',mf_racetrack:'야간 경마장 VIP석',mf_esports:'e스포츠 결승 무대',mf_oddsroom:'지하 배당 상황실',mf_yacht:'밤바다 요트',mf_skybox:'결승전 VIP 박스',mf_trophy:'트로피의 방',mf_final:'만원 세계 결승'});
})();
