/* ===== 🌑 로맨스 스캠 사기꾼(음지 직업) 장면 14개 — 허구의 범죄 이야기 =====
 * 1: rs_pcbang, rs_oneroom                  2: rs_profile_room        3: rs_script_meeting, rs_parking_cash
 * 1-2: rs_cafe_lesson, rs_selfstudio        2-3: rs_shutter_office
 * 3-4: rs_hidden_door                       4: rs_branch_center
 * 4-5: rs_penthouse, rs_secret_lounge       5: rs_celeb_throne, rs_world_hq
 * 연예인은 모두 지어낸 어른 캐릭터. 사기 수법은 그리지 않는다.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {CAS,DARKC,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,money,bulb,put,lam,wheel,van,streetlamp,pole,vending,bins,acunit,pipe,cone,pallet,drum,clock,calendar,files,cooler2,rack,fan,exting,board,sofa,lowtable,curtain,plate,lightbox,seat,desk,cctv,ringlight,tripod,blinds,nightwin,bed,counter,cup,snack,bag,carton,sedan,STARS,star,kneelStar,flashcam}=window.VILKIT;
  const PI=Math.PI, JOBN='로맨스 스캠 사기꾼';
  /* 동료·부하: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('romance scene '+name,e)}};

  /* 화면에 뜨는 것: 채팅창(하트 말풍선) */
  const chat=(k,g,w,h,y,z,tone)=>canvasPlane(w,h,160,Math.round(160*h/w),(c,cw,ch)=>{c.fillStyle=tone||'#1a1420';c.fillRect(0,0,cw,ch);c.fillStyle='#e84a7a';c.fillRect(0,0,cw,ch*.14);c.fillStyle='#fff';c.font=`bold ${Math.round(ch*.1)}px 'Malgun Gothic',sans-serif`;c.fillText('♥ 대화 중',6,ch*.11);
    for(let i=0;i<5;i++){const me=i%2,y0=ch*(.2+i*.155),bw=cw*(.42+((i*7)%4)*.08);c.fillStyle=me?'#e84a7a':'#d8d4e0';c.fillRect(me?cw-bw-6:6,y0,bw,ch*.11);c.fillStyle=me?'#ffd0dc':'#6a6478';c.fillRect(me?cw-bw:12,y0+ch*.04,bw*.6,ch*.03)}},g,0,y,z);
  /* 모니터·노트북·휴대폰: 화면이 yaw 쪽을 본다 */
  const monitor=(k,x,y,z,yaw,w,h)=>{w=w||.66;h=h||.44;const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;b(w+.06,h+.06,.05,0x14141a,0,0,0);b(.08,.18,.06,0x22252a,0,-h/2-.1,-.02,{ns:true});b(.26,.03,.2,0x22252a,0,-h/2-.19,0,{ns:true});chat(k,g,w,h,0,.032);return g};
  const laptop=(k,x,z,yaw,y)=>{const g=grp(k.root,x,y===undefined?.82:y,z),b=Bx(g);g.rotation.y=yaw||0;b(.5,.03,.34,0x3a3d44,0,.015,.02);for(let i=0;i<3;i++)b(.4,.006,.05,0x8a8f98,0,.033,.06+i*.07-.04,{ns:true});const l=grp(g,0,.03,-.16);l.rotation.x=-.25;Bx(l)(.5,.32,.02,0x2a2c32,0,.16,0);chat(k,l,.46,.28,.16,.012);return g};
  const phone=(k,x,y,z,yaw,stand)=>{const g=grp(k.root,x,y,z),h=grp(g,0,0,0);g.rotation.y=yaw||0;h.rotation.x=stand?-.3:-PI/2;Bx(h)(.14,.27,.02,0x0a0a0e,0,stand?.14:0,0);chat(k,h,.12,.23,stand?.14:0,.012)};
  const tower=(k,x,z,h)=>{k.B(.8,h,.7,0x14171c,x,h/2,z);for(let i=0;i<Math.floor(h/.22);i++){k.B(.6,.03,.02,0x2a3038,x,.2+i*.22,z+.36,{ns:true});glow(.05,.05,.02,(i+Math.round(x))%3?0x40ff90:0xff4a6a,x-.25+((i*3)%5)*.1,.2+i*.22,z+.37,k.root)}};
  /* 뒤를 막는 벽에 붙이는 가짜 프로필 카드 */
  const card=(k,x,y,z,i)=>canvasPlane(.62,.78,100,126,(c,w,h)=>{c.fillStyle='#fdfaf2';c.fillRect(0,0,w,h);c.fillStyle=['#8ab4e8','#e8a0b8','#a8d0a0','#e8c880'][i%4];c.fillRect(8,8,w-16,70);c.fillStyle='#5a4030';c.beginPath();c.arc(w/2,36,17,PI,0);c.fill();c.fillStyle='#f0c8a0';c.beginPath();c.arc(w/2,44,15,0,PI*2);c.fill();c.fillStyle='#3a3a46';c.fillRect(w/2-22,62,44,16);c.fillStyle='#555';for(let j=0;j<3;j++)c.fillRect(12,88+j*11,w-24-((i+j)%3)*14,4);c.strokeStyle='#c81a2a';c.lineWidth=4;if(i%5===2){c.beginPath();c.moveTo(14,14);c.lineTo(86,74);c.stroke()}},k.root,x,y,z);
  const string=(k,x1,y1,x2,y2,z)=>{const dx=x2-x1,dy=y2-y1,m=k.B(Math.hypot(dx,dy),.02,.01,0xc81a2a,(x1+x2)/2,(y1+y2)/2,z,{ns:true});m.rotation.z=Math.atan2(dy,dx)};

  /* ============ 1: PC방 구석 자리 — 대화 알바 (평범) ============ */
  W('rs_pcbang',()=>{
    const k=IN('rs_pcbang',15,11,5,0x3a3a46,0x8a90a8,0x3a4a8a,'tile',{pos:[4.4,4.8,9.6],look:[-.2,1.2,-1.4]},{hemi:.9,sun:.35},0x2a2c3a,{x:.4,z:-1.4,yaw:PI,h:.52});const{B,zb}=k;DARK(k,0x1a1c28);
    k.sign('24시 ○○ PC방 · 1시간 1,000원',-1.6,4.35,zb+.2,6,.65,'#fff','#2a3a8a');
    k.o.spots.sit={x:.4,z:-2.6,yaw:PI,h:.52};k.o.spots.stand={x:.4,y:0,z:-1.2,yaw:0};
    for(const x of[-4.4,-2,.4,2.8]){desk(k,x,-3.5,2,.9,0x2a2c32);monitor(k,x,1.3,-3.7,0,.9,.55);B(.7,.04,.24,0x14141a,x,.84,-3.3,{ns:true});B(.12,.05,.18,0x14141a,x+.6,.84,-3.3,{ns:true});seat(k,x,-2.6,PI,0xc82a3a);glow(1.9,.04,.04,0x6a5aff,x,.72,-3.05,k.root);B(.06,1.5,1,0x22242c,x+1.15,1,-3.5)}
    for(const x of[-4,-1.4]){desk(k,x,.3,2,.9,0x2a2c32);monitor(k,x,1.3,.5,PI,.9,.55);B(.7,.04,.24,0x14141a,x,.84,.1,{ns:true});seat(k,x,-.6,0,0x3a5ac8);snack(k,x+.55,.82,.2)}
    snack(k,1.1,.82,-3.45);cup(k,-.2,.82,-3.3);
    counter(k,5.4,-.6,2.6);vending(k,6,zb+.6,0x1a5ac8);cooler2(k,4.6,zb+.6);bins(k,4.4,3.6);exting(k,-6.9,zb+.6);clock(k,3.4,3.9,zb+.2,1,20);fan(k,-6.4,1.6);
    canvasPlane(1.6,1,200,125,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#f4d83a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('야간 알바 모집',w/2,50);c.fillStyle='#fff';c.font="20px 'Malgun Gothic',sans-serif";c.fillText('채팅만 하면 OK',w/2,90)},k.root,-5.4,2.7,zb+.2);
    k.npc(-2,-2.6,PI,'game',true,21,CAS(0x3a8a5a));k.npc(-4,-.6,0,'game',false,23,CAS(0xc86a8a));k.npc(2.8,-2.6,PI,'study',true,27,J(CAS(0x55585f)));k.npc(5.4,-1.6,0,'idle',false,35,CAS(0xf4a020));
    k.lamp(0,3.8,-2,0x8a8aff,.7,11);k.lamp(4,3.5,2,0xfff0d8,.5,9);GFIN(k);
  });

  /* ============ 1: 자취방 밤 — 휴대폰 세 대 (평범, 살짝) ============ */
  W('rs_oneroom',()=>{
    const k=IN('rs_oneroom',11,9,4.6,0x9a7a52,0xc8c0b0,0x6a5a4a,'wood',{pos:[3.8,4.4,7.8],look:[-.2,1.1,-1]},{hemi:.7,sun:.2},0x1a1a26,{x:.3,z:-1.9,yaw:0,h:.52});const{B,zb}=k;DARK(k,0x10121c);
    k.o.spots.stand={x:-1.6,y:0,z:.8,yaw:.6};
    nightwin(k,-2.6,2.5,zb+.16,2.2,1.6);curtain(k,-3.9,zb+.45,.9);
    desk(k,.3,-1,2.4,.9,0x8a6a48);seat(k,.3,-1.9,0,0x4a5a7a);laptop(k,.3,-1,PI);phone(k,-.55,.83,-.85,PI,true);phone(k,.95,.83,-1.1,PI,true);phone(k,1.3,.83,-.8,PI);snack(k,-.95,.82,-1.15);cup(k,.75,.82,-.7);
    B(.14,.5,.14,0x3a3a42,1.3,1.07,-1.3,{ns:true});CYL(k,.12,.24,.22,0xf4d890,1.3,1.42,-1.3,0x6a4a10);
    bed(k,3.9,-2.4);carton(k,-4.6,2.2,2);rack(k,-4.6,-3.2);bins(k,2.6,3.2);fan(k,-3.4,.6);
    B(1.1,1.5,.6,0xd8dcde,-1.9,.75,zb+.55);B(1.1,.04,.62,0x8a929c,-1.9,1,zb+.56,{ns:true});B(.04,.4,.04,0x55585f,-1.5,1.3,zb+.88,{ns:true});
    for(let i=0;i<6;i++)B(.16,.02,.24,0xf4f4f0,-2.4+i*.5,.02,1.4+((i*7)%4)*.3,{ns:true}).rotation.y=i;
    canvasPlane(1.2,1.5,120,150,(c,w,h)=>{c.fillStyle='#2a3a6a';c.fillRect(0,0,w,h);c.fillStyle='#f4d88a';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('월세',w/2,50);c.fillText('40만원',w/2,82);c.fillStyle='#ff6a6a';c.fillText('D-3',w/2,124)},k.root,1.4,2.7,zb+.2);
    clock(k,3,3.2,zb+.2,2,45);calendar(k,.1,2.8,zb+.2,'3월');
    bulb(k,.3,3.2,-.6,0xffd890,.8);k.lamp(.3,1.6,-1.4,0x8ab8ff,.6,5);GFIN(k);
  });

  /* ============ 1-2: 카페 구석 — 선배에게 말투 배우기 (평범) ============ */
  W('rs_cafe_lesson',()=>{
    const k=IN('rs_cafe_lesson',14,11,5,0xa87a52,0xeadfc8,0x5a3a2a,'wood',{pos:[4.2,4.4,9],look:[-.4,1.2,-1.2]},{hemi:1,sun:.4},0xeadfc8,{x:-1.3,z:-.6,yaw:PI/2,h:.52});const{B,zb}=k;
    k.o.spots.stand={x:-2.8,y:0,z:1.4,yaw:2.4};
    k.sign('카페 · 오후의 편지',2.8,4.35,zb+.2,4.2,.65,'#fff','#5a3a2a');
    const table=(x,z)=>{CYL(k,.66,.66,.07,0x6a4a32,x,.78,z);CYL(k,.07,.07,.74,0x2a2a30,x,.38,z);CYL(k,.34,.38,.05,0x2a2a30,x,.03,z)};
    table(-.4,-.6);seat(k,-1.3,-.6,PI/2,0x8a5a3a);seat(k,.5,-.6,-PI/2,0x8a5a3a);laptop(k,-.6,-.6,-PI/2);cup(k,-.1,.82,-.25);cup(k,.1,.82,-.95,0x3a7a5a);
    B(.3,.03,.4,0xf8f8f4,.0,.83,-.55,{ns:true});for(let i=0;i<4;i++)B(.22,.005,.02,0x3a4a8a,.0,.848,-.68+i*.08,{ns:true});
    table(3.6,-1.6);seat(k,2.7,-1.6,PI/2,0x8a5a3a);seat(k,4.5,-1.6,-PI/2,0x8a5a3a);cup(k,3.3,.82,-1.5);cup(k,3.9,.82,-1.7);
    table(-4.4,1.2);seat(k,-4.4,.3,0,0x8a5a3a);laptop(k,-4.4,1.2,PI);
    counter(k,-3.4,zb+1.4,3.6);board(k,-3.4,3.1,zb+.18,2.8,1.4,'오늘의 메뉴',['아메리카노 4,000','라떼 4,500','조각 케이크 5,500']);
    for(let r=0;r<2;r++){B(2.6,.06,.34,0x5a3a2a,1,2.3+r*.7,zb+.35);for(let i=0;i<7;i++)cup(k,-.1+i*.37,2.33+r*.7,zb+.35,[0xf4f4f0,0x3a7a5a,0xc86a4a][(i+r)%3])}
    k.win(5.4,2.4,zb+.2,2,2,0xbfe0f4);k.plant(6.3,3,1.1);k.plant(-6.3,-1.4,1);k.plant(5.9,zb+.9,1);rack(k,6.4,1);clock(k,-.6,4,zb+.2,3,15);
    for(const x of[-.4,3.6]){B(.03,.9,.03,0x2a2a30,x,4.4,-1,{ns:true});CYL(k,.12,.32,.26,0x2a3a32,x,3.9,-1);glow(.3,.05,.3,0xfff0c0,x,3.76,-1,k.root)}
    k.npc(.5,-.6,-PI/2,'study',false,33,J(CAS(0x6a5a7a)));k.npc(-3.4,zb+.6,0,'idle',true,29,CAS(0x2a6a4a));k.npc(2.7,-1.6,PI/2,'cheers',false,26,CAS(0xd8a0b0));k.npc(4.5,-1.6,-PI/2,'sit',true,30,CAS(0x5a7aa0));k.npc(-4.4,.3,0,'study',false,24,CAS(0x8a9a5a));
    k.lamp(0,3.8,0,0xffe0b0,.8,12);GFIN(k);
  });

  /* ============ 1-2: 셀프 사진관 — 가짜 일상 찍기 (평범, 살짝) ============ */
  W('rs_selfstudio',()=>{
    const k=IN('rs_selfstudio',15,11,5,0x8a8a92,0xdcd8e0,0x8a4a6a,'tile',{pos:[4,4.6,9.6],look:[-.3,1.4,-1.6]},{hemi:.9,sun:.35},0xdcd8e0,{x:1.4,y:0,z:1.2,yaw:-2.5});const{B,zb}=k;
    k.sign('셀프 사진관 · 1시간 대여',4,4.35,zb+.2,4.6,.65,'#fff','#8a4a6a');
    /* 가짜 배경: 비행기 창 */
    B(4.6,3.6,.14,0xe8e4dc,-3.2,1.8,zb+.7);canvasPlane(4.2,3.2,420,320,(c,w,h)=>{c.fillStyle='#ece8e0';c.fillRect(0,0,w,h);for(const x of[60,240]){c.fillStyle='#c8c4bc';c.beginPath();c.ellipse(x+60,140,72,105,0,0,PI*2);c.fill();const g=c.createLinearGradient(0,40,0,240);g.addColorStop(0,'#4a90e0');g.addColorStop(1,'#cfe8ff');c.fillStyle=g;c.beginPath();c.ellipse(x+60,140,58,90,0,0,PI*2);c.fill();c.fillStyle='#fff';for(let i=0;i<4;i++){c.beginPath();c.ellipse(x+30+i*22,190-(i%2)*14,24,12,0,0,PI*2);c.fill()}}c.fillStyle='#8a1a3a';c.font="bold 22px sans-serif";c.fillText('BUSINESS CLASS',120,26)},k.root,-3.2,1.8,zb+.79);
    B(.9,.5,.8,0x5a1a2a,-3.2,.45,zb+1.6);B(.9,1.1,.2,0x5a1a2a,-3.2,.95,zb+1.25);for(const s of[-.55,.55])B(.2,.3,.8,0x3a1018,-3.2+s,.75,zb+1.6);
    ringlight(k,-4.9,zb+2.8,1.5);ringlight(k,-1.5,zb+2.8,1.5);tripod(k,-3.2,.8,PI);
    /* 빌린 명품 소품 */
    rack(k,1,zb+.7);for(let i=0;i<7;i++){B(.05,1,.55,[0x1a1a22,0x3a4a6a,0xf4f4f0,0x8a1a2a,0x6a5a3a][i%5],2+i*.24,1.35,zb+.75)}B(2,.05,.05,0xb8bcc4,2.7,1.9,zb+.75,{ns:true});for(const x of[1.75,3.65])B(.05,1.9,.05,0xb8bcc4,x,.95,zb+.75,{ns:true});
    B(2.4,.07,.8,0x2a2a30,4.8,.8,-1.6);for(const s of[-1.1,1.1])B(.07,.78,.6,0x2a2a30,4.8+s,.39,-1.6,{ns:true});
    for(let i=0;i<3;i++){B(.42,.3,.2,[0x6a3a1a,0x14141a,0xc8162a][i],4+i*.6,.99,-1.6);B(.24,.05,.05,0xd8b84a,4+i*.6,1.18,-1.6,{ns:true})}CYL(k,.14,.14,.05,0xd8b84a,5.6,.86,-1.3);B(.22,.14,.03,0xb8bcc4,3.8,.9,-1.25,{ns:true});
    desk(k,4.4,1.4,1.8,.8,0x5a4a5a);laptop(k,4.4,1.4,0);seat(k,4.4,2.3,PI,0x3a3a46);
    sofa(k,-4.8,3,0x6a5a6a);cooler2(k,6.4,zb+.8);exting(k,6.8,2.8);k.plant(-6.6,zb+1,1);carton(k,6.3,-2.6,2);
    k.npc(-3.2,zb+1.62,0,'sit',true,31,J(CAS(0x2a2a3a)));k.npc(-3.2,1.55,PI,'film',false,28,J(CAS(0x8a5a6a)));k.npc(4.4,2.3,PI,'study',false,25,J(CAS(0x5a7a8a)));
    flashcam(k,-3.2,1.55,.6);k.lamp(-3.2,3,.4,0xfff6e8,.8,9);k.lamp(4,3.6,1,0xffd0e0,.5,9);GFIN(k);
  });

  /* ============ 2: 커튼 친 방 — 가짜 프로필 벽 (수상) ============ */
  W('rs_profile_room',()=>{
    const k=IN('rs_profile_room',13,10,5,0x4a3a2e,0x5a5058,0x2a2028,'wood',{pos:[3.6,4.4,8.6],look:[-.2,1.6,-1.8]},{hemi:.6,sun:.15},0x0c0a10,{x:1.7,y:0,z:-1,yaw:-.5});const{B,zb}=k;DARK(k,0x0c0a10);
    B(8,3,.06,0x8a6a48,-1,2.4,zb+.16,{ns:true});const pts=[];for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=-4.6+i*.9+((r*3+i)%3)*.05,y=3.45-r*.92+((i+r)%2)*.07;card(k,x,y,zb+.22,i+r*3);pts.push([x,y+.3])}
    for(const [a,b] of[[1,12],[12,5],[3,20],[20,16],[8,14],[14,22],[10,24]])string(k,pts[a][0],pts[a][1],pts[b][0],pts[b][1],zb+.25);
    BAN(k,'담당 프로필 27개',-1,4.35,zb+.2,4,.55,'#2a1018','#ff8aa8','#8a1a3a');
    desk(k,-2.2,-1.4,2.6,.9,0x5a4030);seat(k,-2.2,-2.3,0,0x3a3a46);laptop(k,-2.5,-1.4,PI);phone(k,-1.6,.83,-1.3,PI,true);phone(k,-1.3,.83,-1.6,PI,true);phone(k,-1.25,.83,-1.15,PI);phone(k,-3.3,.83,-1.2,PI);cup(k,-3.1,.82,-1.6);
    B(.1,.4,.1,0x2a2a30,-3.35,1.02,-1.6,{ns:true});CYL(k,.08,.2,.2,0x2a5a3a,-3.35,1.3,-1.6,0x0a2a10);
    /* 프린터와 인쇄물 */
    B(1,.8,.7,0x4a3a2a,3.6,.4,zb+.7);B(.8,.34,.55,0xd8d8d2,3.6,.97,zb+.7);B(.5,.02,.4,0xf8f8f8,3.6,1.15,zb+.95,{ns:true});for(let i=0;i<8;i++)B(.34,.012,.44,0xf4f4f0,2.6+((i*13)%11)*.2,.02+i*.002,zb+1.6+((i*7)%9)*.16,{ns:true}).rotation.y=i*.7;
    nightwin(k,4.9,2.6,zb+.16,1.4,1.4);curtain(k,4.9,zb+.5,1.8);
    files(k,-5.9,zb+.55,2);bed(k,5,1.6);bins(k,-5.6,2.8);carton(k,6,-1.6,3);
    k.npc(-2.2,-2.3,0,'study',true,30,J(CAS(0x3a3a4a)));k.npc(2.9,-2.2,-2.4,'carry',false,26,J(CAS(0x5a3a4a)));
    cctv(k,-6,3.6,zb+.4,.6);bulb(k,-.4,3.5,-1,0xffc870,1);k.lamp(-2.2,1.5,-1.9,0x8ab8ff,.5,4);k.lamp(3,3,1,0xff6a8a,.35,8);GFIN(k);
  });

  /* ============ 2-3: 셔터 내린 상가 — 가짜 마케팅 회사 (수상) ============ */
  W('rs_shutter_office',()=>{
    const k=IN('rs_shutter_office',17,12,5,0x55555c,0x7a766e,0x3a3a42,'tile',{pos:[4.6,5,10.4],look:[-.4,1.3,-1.6]},{hemi:.7,sun:.2},0x101014,{x:1,y:0,z:1.4,yaw:2.9});const{B,zb}=k;DARK(k,0x101014);
    k.sign('(주)○○ 마케팅 · 관계자만',-2.6,4.4,zb+.2,4.8,.6,'#fff','#3a3a42');
    /* 반쯤 내려온 셔터와 바깥 불빛 */
    B(4,3.4,.06,0x0a0e1a,5.2,1.7,zb+.18,{ns:true});glow(3.6,.5,.04,0x3a5aa8,5.2,.35,zb+.22,k.root);for(let i=0;i<10;i++)B(3.9,.22,.12,i%2?0x7a828c:0x8a929c,5.2,3.3-i*.25,zb+.28,{ns:true});for(const s of[-2.05,2.05])B(.14,3.6,.3,0x3a3d44,5.2+s,1.8,zb+.28,{ns:true});
    BAN(k,'임 대 문 의',5.2,2.4,zb+.38,2,.5,'#f4f0e0','#c81a1a','#c81a1a');
    for(const [x,z] of[[-4.8,-2.4],[-1.6,-2.4],[-4.8,1.2],[-1.6,1.2]]){desk(k,x,z,2.4,.9,0x6a6a62);seat(k,x-.5,z-.85,0,0x2a2c32);seat(k,x+.65,z-.85,0,0x2a2c32);laptop(k,x-.5,z-.05,PI);laptop(k,x+.65,z-.05,PI);phone(k,x+.1,.83,z+.2,PI);cup(k,x-1.05,.82,z+.1)}
    let i=0;for(const [x,z] of[[-4.8,-2.4],[-1.6,-2.4],[-4.8,1.2],[-1.6,1.2]]){k.npc(x-.5,z-.85,0,'study',i%2===0,23+i*3,J(CAS(0x4a4a5a)));if(i!==3)k.npc(x+.65,z-.85,0,'study',i%2===1,25+i*2,J(CAS(0x5a4a4a)));i++}
    board(k,1.4,2.4,zb+.18,2.4,1.6,'이번 주 팀 규칙',['① 창문 열지 않기','② 사진 찍지 않기','③ 밖에서 말하지 않기','④ 휴대폰 바꾸지 않기']);
    files(k,-7.8,zb+.55,3);cooler2(k,-4.8,zb+.6);carton(k,7.6,-1,3);carton(k,7.6,.2,2);bins(k,5.4,4.4);vending(k,-.6,zb+.6,0x8a2a3a);
    desk(k,5.6,1.8,1.8,.8,0x3a3a42);for(let j=0;j<2;j++)monitor(k,5.2+j*.8,1.3,1.6,.15,.7,.44);seat(k,5.6,2.8,PI,0x3a3a46);
    cctv(k,-8,3.8,zb+.4,.7);cctv(k,3.3,3.9,zb+.4,-.3);clock(k,-6.4,3.6,zb+.2,11,50);
    k.npc(3.6,-4,.3,'idle',true,34,J());k.npc(5.6,2.8,PI,'study',true,41,J(DARKC(0x2a2a32)));
    for(const x of[-4.8,-1.6]){B(1.4,.08,.4,0x8a8a82,x,4.6,-1,{ns:true});glow(1.2,.04,.28,0xc8d8c8,x,4.54,-1,k.root)}
    k.lamp(-3,3.6,0,0xc8e0d0,.65,12);k.lamp(5,2.6,-3,0x5a7ac8,.7,8);GFIN(k);
  });

  /* ============ 3: 암막 회의실 — 팀장 (수상) ============ */
  W('rs_script_meeting',()=>{
    const k=IN('rs_script_meeting',15,11,5,0x2e2428,0x3a3036,0x1a1216,'wood',{pos:[4.8,5,9.4],look:[0,1.4,-1.6]},{hemi:.6,sun:.14},0x08060a,{x:2.9,y:0,z:-3,yaw:-.5});const{B,zb}=k;DARK(k,0x08060a);
    for(let i=0;i<30;i++){B(.26,4.6,i%2?.16:.06,i%2?0x2a0e16:0x20080e,-7.2+i*.5,2.3,zb+.18,{ns:true})}
    board(k,.2,2.6,zb+.55,4.2,2,'3월 실적 — 팀별',['1팀  ▮▮▮▮▮▮▮▮  목표 달성','2팀  ▮▮▮▮▮         분발','3팀  ▮▮▮               집합','이번 주: 말투 통일 · 비밀 유지']);
    BAN(k,'밖에서는 서로 모른 척',.2,4.45,zb+.5,4.6,.55,'#14060a','#ff8aa8','#8a1a3a');
    /* 긴 탁자 */
    B(5.4,.1,1.7,0x2a1a14,-.4,.8,-.2);for(const s of[-2.4,2.4])B(.3,.76,1.2,0x1a100c,-.4+s,.38,-.2);
    let i=0;for(const x of[-2.4,-.4,1.6]){seat(k,x,-1.55,0,0x1c1c24);k.npc(x,-1.55,0,'study',i!==1,24+i*5,J(DARKC(0x2a2228)));laptop(k,x,-.6,PI,.86);seat(k,x,1.15,PI,0x1c1c24);if(i!==1){k.npc(x,1.15,PI,'study',i===0,27+i*4,J(DARKC(0x22222c)));laptop(k,x,.25,0,.86)}i++}
    CYL(k,.18,.14,.08,0x8a929c,.6,.9,-.2);for(let j=0;j<4;j++)B(.3,.02,.42,0xf4f0e8,-1.6+j*.8,.86+j*.002,-.2,{ns:true}).rotation.y=j*.4;phone(k,-1.2,.87,.1,0);phone(k,.9,.87,.2,1);
    money(k,2,.9,-.35,4);
    files(k,-6.9,zb+.6,2);rack(k,6.4,zb+.8);sofa(k,-5.4,2.6,0x1c1418);lowtable(k,-5.4,1.5);
    B(1.1,2.8,.14,0x3a2a2a,6.2,1.4,-2.6).rotation.y=-PI/2;B(.08,.08,.14,0xd8b84a,6.1,1.4,-2.2,{ns:true});
    cctv(k,6.6,4,zb+.6,-.7);bulb(k,-.4,3.2,-.2,0xffd090,1.25);k.lamp(.2,3.6,-2.6,0xff8aa8,.45,6);k.lamp(-5,2.6,2,0xffb060,.3,6);GFIN(k);
  });

  /* ============ 3: 새벽 지하주차장 — 돈 가방 (수상) ============ */
  W('rs_parking_cash',()=>{
    const k=OUT('rs_parking_cash',0x34343a,null,{pos:[6,4.4,10],look:[-.4,1.2,-1.4]},{x:-.6,y:0,z:1,yaw:.9},{hemi:.75,sun:.25},0x0a0a10);const{B}=k;DARK(k,0x0a0a10);
    B(26,5.4,.4,0x55555c,0,2.7,-7.4);B(26,1,.06,0xd8b02a,0,.8,-7.18,{ns:true});for(let i=0;i<26;i++)B(.4,1,.02,0x1a1a1e,-12.6+i,.8,-7.14,{ns:true}).rotation.z=.6;
    for(const x of[-9,-3,3,9]){B(.9,5.4,.9,0x6a6a72,x,2.7,-5);B(.94,1.1,.94,0xd8b02a,x,.9,-5,{ns:true});BAN(k,'B'+(3+((x+9)/6|0)%2)+'-'+(Math.abs(x)+1),x,3,-4.52,.8,.45,'#14406a','#fff','#f4f4f6')}
    for(let i=0;i<4;i++){B(14,.02,.1,0xc8c8c0,0,.02,3.2-i*0,{ns:true})}for(const x of[-8,-4,0,4,8])B(.1,.02,4,0xc8c8c0,x,.02,-1.6,{ns:true});
    for(const x of[-6,6]){B(3,.14,.3,0x8a929c,x,5,-3,{ns:true});glow(2.8,.06,.2,0xd8f0e0,x,4.9,-3,k.root)}B(26,.5,.5,0x3a3d44,0,5.3,-4.2,{ns:true});
    pipe(k,-11,-6.9,5);pipe(k,7,-6.9,5);
    sedan(k,.9,-1.4,.12,0x17171d,true);sedan(k,-6.4,-2.2,PI/2,0x55585f);sedan(k,6.6,-2.4,PI/2,0x2a3a5a);
    bag(k,-2,0,1.5);bag(k,-.4,0,1.9);
    exting(k,8.4,-6.7);cone(k,3.4,1.8);cone(k,4.4,.6);drum(k,-10,-6,0x6a6a72);
    k.npc(-2.9,.2,1.3,'idle',true,38,J());k.npc(.5,.2,-1.6,'carry',false,27,J(DARKC(0x2a2a34)));k.npc(9.6,1.2,-1.4,'smoke',true,45,J());
    cctv(k,-3,4,-4.4,.3);k.lamp(-6,4.4,-2,0xc8e8d8,.7,11);k.lamp(6,4.4,-2,0xc8e8d8,.7,11);k.lamp(-1.5,2,1.5,0xffd090,.6,6);GFIN(k);
  });

  /* ============ 3-4: 창고 책장 뒤 비밀문 (범죄 느낌) ============ */
  W('rs_hidden_door',()=>{
    const k=IN('rs_hidden_door',18,12,5.4,0x4a3a2a,0x5a4e40,0x2a1c10,'wood',{pos:[3.4,4.8,11],look:[.4,1.6,-2.4]},{hemi:.55,sun:.15},0x0a0806,{x:-1.4,y:0,z:.6,yaw:2.2});const{B,M,zb}=k;DARK(k,0x0a0806);
    k.sign('○○ 중고서점 · 창고',-5.4,4.6,zb+.2,4,.6,'#f4e8d0','#4a3018');
    k.shelf(-7.2,zb+.35,2.6,3.6,6);k.shelf(-4.4,zb+.35,2.6,3.6,6);k.shelf(7.4,zb+.35,2.4,3.6,6);
    /* 열린 입구: 안쪽에 붉은 조명의 작업실 */
    B(5.6,3.9,.08,0x1a0408,2.4,1.95,zb+.14,{ns:true});for(const s of[-2.9,2.9])B(.24,4.1,.5,0x2a1c10,2.4+s,2.05,zb+.4);B(6,.26,.5,0x2a1c10,2.4,4.1,zb+.4);
    for(let r=0;r<3;r++){B(5.2,.06,.2,0x3a1418,2.4,.9+r*.85,zb+.26,{ns:true});for(let i=0;i<6;i++){const m=grp(k.root,.25+i*.86,1.28+r*.85,zb+.27);Bx(m)(.66,.46,.03,0x14141a,0,0,0);chat(k,m,.6,.4,0,.02,'#2a0c18')}}
    glow(5.2,.06,.06,0xff2a4a,2.4,3.8,zb+.5,k.root);
    /* 밀어 젖힌 책장 문 */
    const door=grp(k.root,5.45,0,zb+.6);door.rotation.y=1.25;const db=Bx(door);db(2.6,3.8,.3,0x4a3020,-1.3,1.9,0);for(let r=0;r<5;r++){db(2.4,.06,.4,0x2a1c10,-1.3,.35+r*.72,.12);for(let i=0;i<11;i++)db(.16,.46-((i+r)%3)*.07,.24,[0xa83a3a,0x3a5aa8,0x3a8a5a,0xd8b84a,0x6a4a8a][(i+r*2)%5],-2.35+i*.21,.62+r*.72,.2,{ns:true})}
    desk(k,0,-2.6,2.2,.9,0x4a2a2a);monitor(k,-.45,1.3,-2.5,PI,.8,.5);monitor(k,.5,1.3,-2.5,PI,.8,.5);seat(k,0,-3.5,0,0x6a1a2a);k.npc(0,-3.5,0,'study',false,29,J(DARKC(0x3a0c1e)));
    desk(k,3.1,-2.6,2.2,.9,0x4a2a2a);monitor(k,3.1,1.3,-2.5,PI,.8,.5);seat(k,3.1,-3.5,0,0x6a1a2a);k.npc(3.1,-3.5,0,'study',true,33,J(DARKC(0x2a0a14)));
    carton(k,-6.8,-1,3);carton(k,-5.9,-.4,2);carton(k,-7.6,.6,1);carton(k,7.6,-1.4,3);for(let i=0;i<9;i++)B(.34,.08,.46,[0x8a3a2a,0x2a4a6a,0x4a6a3a][i%3],-4.6+((i*3)%4)*.12,.05+i*.085,-.8,{ns:true});
    k.npc(-3,-1.2,1.1,'idle',true,42,J());k.npc(6.2,.6,-2,'idle',true,36,J());
    cctv(k,-2.2,4,zb+.5,.3);k.lamp(2.4,2.6,zb+1.4,0xff2a4a,1.1,8);bulb(k,-4,3.8,-.4,0xffd090,.8);GFIN(k);
  });

  /* ============ 4: 지하 지부 센터 — 지부장 (범죄) ============ */
  W('rs_branch_center',()=>{
    const k=IN('rs_branch_center',32,22,11,0x1e1a22,0x1a141c,0x8a1a3a,'tile',{pos:[11,11,20],look:[-.6,2.2,-3]},{hemi:.55,sun:.14},0x060408,{x:0,y:3.2,z:-8,yaw:0});const{B,zb}=k;k.o.wide=1;DARK(k,0x060408);
    BAN(k,'제4지부 · 외부 반입 금지',0,8.6,zb+.3,11,1.2,'#14060a','#ff8aa8','#8a1a3a');
    ['서울 03:10','도쿄 03:10','런던 18:10','뉴욕 13:10','두바이 22:10'].forEach((t,i)=>BAN(k,t,-10+i*5,6.8,zb+.3,3.6,.9,'#0a0a0e','#ff4a6a','#3a3a42'));
    canvasPlane(9,3,540,180,(c,w,h)=>{c.fillStyle='#0c1420';c.fillRect(0,0,w,h);c.fillStyle='#2a4a5a';for(const [x,y,rw,rh] of[[90,60,60,34],[140,128,24,36],[285,54,44,28],[298,112,32,42],[400,62,92,40],[456,138,32,20]]){c.beginPath();c.ellipse(x,y,rw,rh,0,0,PI*2);c.fill()}c.strokeStyle='#ff3a5a';c.lineWidth=2;for(const [x,y] of[[90,60],[285,54],[298,112],[140,128],[456,138]]){c.beginPath();c.moveTo(430,70);c.quadraticCurveTo((x+430)/2,4,x,y);c.stroke();c.fillStyle='#ff3a5a';c.fillRect(x-3,y-3,6,6)}},k.root,0,4.6,zb+.3);
    /* 칸막이 자리 4줄 */
    let n=0;for(let r=0;r<4;r++){const z=-3+r*2.9;for(let i=0;i<6;i++){const x=(i<3?-11.4:4.2)+(i%3)*3.6;desk(k,x,z,2.6,.9,0x2a222a);B(2.8,.3,.08,0x3a2a34,x,.92,z+.5,{ns:true});B(.08,1,1.6,0x2a1c26,x+1.4,.6,z-.2);monitor(k,x-.8,1.12,z+.2,PI,.56,.34);monitor(k,x+.8,1.12,z+.2,PI,.56,.34);seat(k,x,z-.85,0,0x4a1a2a);k.npc(x,z-.85,0,'study',(n*3)%5>1,22+(n*7)%20,J(DARKC(n%2?0x2a1018:0x22222a)));n++}}
    /* 지부장이 내려다보는 단 */
    B(7,.3,3,0x3a2a30,0,3.05,-8.4);for(const x of[-3.3,3.3])for(const z of[-9.6,-7.2])B(.3,2.9,.3,0x2a1a20,x,1.45,z);B(7,.08,.08,0xd8b84a,0,4.3,-6.95,{ns:true});for(let i=0;i<11;i++)B(.06,1.1,.06,0x8a7a5a,-3.4+i*.68,3.75,-6.95,{ns:true});
    for(let i=0;i<9;i++)B(1.4,.34,.5,0x2a2028,4.3+i*.42,3.03-i*.34,-8.4);
    k.npc(-2.4,-8.4,.2,'idle',true,40,J(),3.2);k.npc(2.4,-8.4,-.2,'idle',false,31,J(),3.2);
    k.npc(-14,4,1.6,'idle',true,35,J());k.npc(14,4,-1.6,'idle',true,39,J());k.npc(0,1.5,0,'idle',false,28,J(DARKC(0x3a0c1e)));k.npc(0,-4.2,0,'idle',true,44,J());
    for(const x of[-14,14])for(let i=0;i<2;i++)tower(k,x,-6+i*1.6,4);
    cctv(k,-10,7.6,zb+.6,.6);cctv(k,10,7.6,zb+.6,-.6);
    k.lamp(-8,6,0,0xff4a6a,.55,18);k.lamp(8,6,0,0xff4a6a,.55,18);k.lamp(0,7,-7,0xffd0b0,.9,14);k.lamp(0,6,6,0x8ab8ff,.45,16);GFIN(k);
  });

  /* ============ 4-5: 블라인드 친 펜트하우스 은신처 — 찾아온 톱스타 (범죄) ============ */
  W('rs_penthouse',()=>{
    const k=IN('rs_penthouse',18,13,6,0x1c1418,0x241a22,0x6a1a2a,'tile',{pos:[-1.6,4.8,11.4],look:[-.8,1.4,-1.2]},{hemi:.6,sun:.15},0x060408,{x:-4.2,z:.2,yaw:1.3,h:.66});const{B,M,zb}=k;DARK(k,0x060408);
    k.o.spots.sit={x:-4.2,z:.2,yaw:1.3,h:.66};k.o.spots.stand={x:2.2,y:0,z:-2.4,yaw:-.3};
    for(const x of[-6,-2,2,6]){nightwin(k,x,3,zb+.14,3.5,4);blinds(k,x,4.2,zb+.26,3.5,1.6)}
    B(7,.03,5,0x4a0c18,0,.02,0,{ns:true});B(6.2,.03,4.2,0x6a1424,0,.04,0,{ns:true});
    /* 총책 자리: 큰 가죽 의자 */
    {const g=grp(k.root,-4.2,0,.2),b=Bx(g);g.rotation.y=1.3;b(1.5,.3,1.2,0x14101a,0,.51,0);b(1.5,2.2,.3,0x2a0c16,0,1.6,-.65);for(const s of[-.86,.86]){b(.24,.6,1.2,0x2a0c16,s,.75,0);b(.26,.08,1.24,0xd8b84a,s,1.08,0)}b(.3,.36,.3,0x14101a,0,.18,0)}
    desk(k,-3.4,-2.6,2.2,1,0x2a1a14);money(k,-4.2,.86,-2.8,22);cup(k,-2.6,.82,-2.4,0xd8b84a);
    B(2,.5,1,0x14101a,3.9,.25,-3);money(k,3.2,.55,-3.2,24);bag(k,5.4,0,-2);bag(k,5.9,0,-.8);
    sofa(k,-6.6,3.6,0x3a0c1e);lowtable(k,-6.6,2.5);k.plant(7.8,zb+1,1.4);k.plant(-7.8,zb+1,1.4);
    for(const x of[-7.6,7.6]){CYL(k,.05,.05,2.4,0xd8b84a,x,1.2,-1);CYL(k,.24,.4,.44,0x3a2418,x,2.6,-1);glow(.5,.06,.5,0xffc880,x,2.36,-1,k.root)}
    kneelStar(k,0,-1,.6,-1.1);kneelStar(k,1,1.3,-.2,-1.1);
    star(k,2,3.4,.8,-1.15,'idle');star(k,3,4.9,-.1,-1.15,'idle');
    cry(k,'잘못했어요…',-1,1.6,0.6,{tail:1});cry(k,'한 번만 봐주세요',1.3,1.6,-0.2,{tail:-1});
    k.npc(-3,-3.8,.2,'idle',true,37,J());k.npc(3,-4,-.2,'idle',false,30,J());k.npc(6.8,2.6,-2.1,'idle',true,42,J());
    beam(k,-1,5.6,.6,0xffe0c0,.07,1.1);beam(k,1.3,5.6,-.2,0xffe0c0,.07,1.1);
    k.lamp(0,4,.8,0xffe0d0,.9,9);k.lamp(-4.6,3,-.4,0xff2a4a,.8,6);k.lamp(-6,3,2,0xffb060,.4,7);GFIN(k);
  });

  /* ============ 4-5: 지하 비밀 라운지 — 몰래 찾아온 스타들 (범죄) ============ */
  W('rs_secret_lounge',()=>{
    const k=IN('rs_secret_lounge',22,15,7,0x1a0e14,0x20101a,0xd8b84a,'tile',{pos:[2,6,13.4],look:[-.8,1.4,-1.4]},{hemi:.55,sun:.14},0x060306,{x:3.8,z:-2,yaw:-1.3,h:.66});const{B,M,zb}=k;DARK(k,0x060306);
    k.o.spots.sit={x:3.8,z:-2,yaw:-1.3,h:.66};k.o.spots.stand={x:2.6,y:0,z:-3.9,yaw:-.9};
    for(let i=0;i<44;i++)B(.26,6.4,i%2?.18:.06,i%2?0x4a0818:0x36040e,-10.8+i*.5,3.2,zb+.18,{ns:true});
    BAN(k,'예약 없이는 들어올 수 없습니다',-1,5.7,zb+.5,8,.8,'#14060a','#d8b84a','#8a6a2a');
    /* 총책 소파: 왼쪽(들어오는 쪽)을 보고 앉는다 */
    {const g=grp(k.root,3.8,0,-2),b=Bx(g);g.rotation.y=-1.3;b(3.4,.3,1.2,0x2a0a14,0,.51,0);b(3.4,1.5,.3,0x3a0c1c,0,1.3,-.65);for(const s of[-1.85,1.85])b(.3,.7,1.2,0x3a0c1c,s,.8,0);b(3.2,.36,.9,0x14060a,0,.18,0);
      b(2.2,.08,.9,0x14101a,0,.55,1.6);for(const s of[-.95,.95])b(.1,.52,.7,0xd8b84a,s,.26,1.6);for(let i=0;i<14;i++)b(.36,.1,.22,i%3?0x6aa86a:0xd8b84a,-.8+(i%4)*.42,.64+Math.floor(i/8)*.11,1.45+(Math.floor(i/4)%2)*.26)}
    /* 왼쪽 비밀 출입문과 문지기 */
    B(.2,3.6,2.2,0x0a0406,-10.6,1.8,1);B(.24,3.4,2,0x3a2a2a,-10.45,1.7,1);B(.08,.34,.5,0x14141a,-10.3,2.2,1,{ns:true});glow(.04,.1,.3,0xff2a4a,-10.24,2.2,1,k.root);BAN(k,'조용히',-8.9,3.9,zb+.5,1.6,.5,'#14060a','#ff8aa8','#8a1a3a');
    for(const z of[-.4,2.4]){for(let i=0;i<4;i++){const x=-9+i*1.6;CYL(k,.07,.07,1,0xd8b84a,x,.5,z);CYL(k,.18,.2,.06,0xd8b84a,x,.03,z);if(i<3)B(1.56,.08,.08,0x8a0a2a,x+.8,.9,z,{ns:true})}}
    /* 줄 서서 기다리는 스타와 무릎 꿇은 스타 */
    star(k,4,-8,1,PI/2,'idle');star(k,5,-6.4,1,PI/2,'idle');star(k,6,-4.8,1,PI/2,'idle');
    kneelStar(k,2,.2,-1,1.15);kneelStar(k,7,-1.8,-2.2,1.15);
    cry(k,'잘못했습니다…',-1.8,1.6,-2.2,{tail:1});cry(k,'시키는 대로…',0.2,1.6,-1,{tail:-1});
    for(const x of[6.6,8.9]){CYL(k,.6,.6,.08,0x14101a,x,.95,1.4);CYL(k,.08,.08,.92,0xd8b84a,x,.47,1.4);CYL(k,.34,.34,.06,0xd8b84a,x,.03,1.4);cup(k,x,.99,1.4,0xc8162a);seat(k,x,.45,0,0x3a0c1c);k.npc(x,.45,0,'cheers',x>7,x>7?48:52,RICH())}
    for(let r=0;r<3;r++){B(4,.08,.5,0xd8b84a,7,1.6+r*.9,zb+.6);for(let i=0;i<11;i++)CYL(k,.11,.11,.5,[0x2a6a3a,0x8a4a1a,0x3a4a8a,0x8a1a2a][(i+r)%4],5.3+i*.34,1.9+r*.9,zb+.6)}
    k.npc(-9.4,1.9,2.2,'idle',true,40,J());k.npc(-4.2,-4.4,.3,'idle',true,36,J());k.npc(5.6,-4.6,-.6,'idle',false,29,J());k.npc(-4,3.6,2.9,'film',false,27,J(DARKC(0x2a0a14)));
    flashcam(k,-4,1.55,3.3);beam(k,.2,6.6,-1,0xffe0c0,.07,1.1);beam(k,-1.8,6.6,-2.2,0xffe0c0,.07,1.1);
    k.lamp(0,4,0,0xffe0d0,.9,10);k.lamp(4.6,3,-2.6,0xff2a4a,.8,8);k.lamp(-8,3.4,2,0xff8aa8,.5,8);k.lamp(7,4,0,0xffd090,.6,9);GFIN(k);
  });

  /* ============ 5: 총책의 어둠의 옥좌 — 무릎 꿇은 스타들 (웅장) ============ */
  W('rs_celeb_throne',()=>{
    const k=IN('rs_celeb_throne',34,26,15,0x140c12,0x10080e,0x8a0a2a,'tile',{pos:[-3.6,8,16.5],look:[-3.4,2.6,-3]},{hemi:.6,sun:.14},0x040206,{x:-9.9,z:-3,yaw:1.32,h:3.42});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x040206);
    k.o.spots.sit={x:-9.9,z:-3,yaw:1.32,h:3.42};k.o.spots.stand={x:0,y:2.76,z:-8.2,yaw:0};
    /* 계단 단상 5단과 옥좌 (왼쪽에서 오른쪽을 본다) */
    const DY=1.32,d=grp(k.root,-10,0,-3),b=Bx(d);d.rotation.y=DY;
    for(let i=0;i<5;i++)b(14-i*1.6,.55,7-i*1,i%2?0x24101a:0x34141f,0,.28+i*.55,0);
    b(1.8,.42,1.4,0x8a0a2a,0,2.96,.1);b(2,.06,1.5,0xd8b84a,0,3.2,.1);b(1.6,.16,1.2,0x6a0820,0,3.34,.1);b(2.4,3.8,.4,0x2a040e,0,4.9,-.8);for(const x of[-1.4,1.4]){b(.34,4.6,.34,0xd8b84a,x,5,-.8);b(.4,.8,1.4,0xd8b84a,x*.82,3.5,.1)}
    b(1,1,.12,0xc8162a,0,5.9,-.56).rotation.z=PI/4;b(.6,.6,.6,0xd8b84a,0,7.2,-.8).rotation.y=PI/4;
    BAN(k,'◆  총  책  ◆',0,11.4,zb+.4,10,1.8,'#14040a','#d8b84a','#8a1a3a');
    /* 스타들의 얼굴이 걸린 벽 */
    for(let i=0;i<8;i++){const x=(i<4?-13.6:6.4)+(i%4)*2.4;canvasPlane(1.9,2.5,110,145,(c,w,h)=>{c.fillStyle='#d8b84a';c.fillRect(0,0,w,h);c.fillStyle=['#3a1a2a','#1a2a3a','#2a1a3a','#1a2a22'][i%4];c.fillRect(7,7,w-14,h-14);c.fillStyle=['#e8c468','#2b282e','#8a4a2a','#c8a060'][(i*3)%4];c.beginPath();c.arc(w/2,58,34,0,PI*2);c.fill();c.fillStyle='#f4d0b0';c.beginPath();c.arc(w/2,66,25,0,PI*2);c.fill();c.fillStyle='#222';c.fillRect(w/2-13,62,8,4);c.fillRect(w/2+5,62,8,4);c.fillStyle='#e8e4ec';c.fillRect(w/2-34,96,68,40);c.strokeStyle='#c8162a';c.lineWidth=9;c.beginPath();c.moveTo(16,16);c.lineTo(w-16,h-16);c.moveTo(w-16,16);c.lineTo(16,h-16);if(i%2===0)c.stroke()},k.root,x,6.4,zb+.3)}
    /* 붉은 길 · 화로 */
    B(13,.04,3,0x6a0a1c,0,.03,-2.4,{ns:true});for(const s of[-1.6,1.6])B(13,.05,.12,0xd8b84a,0,.04,-2.4+s,{ns:true});
    for(const [x,bz] of[[-8.6,-11.4],[-6,6]]){CYL(k,.7,.45,1.6,0x2a1a22,x,.8,bz);for(let i=0;i<4;i++){const f=glow(.4,.7,.4,[0xff2a5a,0xff6a8a,0xd81a4a][i%3],x+(i%2-.5)*.4,1.9,bz+(Math.floor(i/2)-.5)*.4,k.root);k.ticks.push(T=>{f.scale.y=.8+Math.abs(Math.sin(T*7+i*2+x))*.8})}k.lamp(x,3,bz,0xff2a5a,.9,14)}
    /* 무릎 꿇은 스타 6명 */
    [[-3.6,-5],[-2.8,-2.8],[-3.6,-.6],[0,-4.2],[.6,-1.8],[-.4,.8]].forEach(([x,z],i)=>{kneelStar(k,i,x,z,-1.05);beam(k,x,10,z,0xfff0e0,.05,1.1)});
    cry(k,'정말 잘못했어요',-3.6,1.6,-5,{up:0.35});cry(k,'용서해 주세요',0,1.6,-4.2);cry(k,'뭐든 하겠습니다',-0.4,1.6,0.8);
    for(let i=0;i<8;i++)k.npc(-2.6+i*1.9,-8.4,0,'idle',i%4!==1,25+(i*7)%22,J(DARKC(i%2?0x2a1018:0x17171d)));
    for(let i=0;i<4;i++)k.npc(6.4+i*1.6,.8,-PI/2,'idle',i%2===0,27+i*4,J(DARKC(i%2?0x2a1018:0x17171d)));
    for(const s of[-3,3])k.npc(-10+s*Math.cos(DY),-3-s*Math.sin(DY),DY,'idle',s<0,34,J(),2.75);
    for(const x of[-14.6,14.6]){B(1.1,12,1.1,0x1c0c14,x,6,zb+1.2);B(2.4,5,.2,0x5a0618,x*.66,8.6,zb+.3,{ns:true})}
    k.lamp(-8,8,-3,0xffe0c0,1.1,16);k.lamp(-1,5,2,0xffd0d8,.8,13);beam(k,-10,12,-3,0xff8aa8,.08,3);GFIN(k);
  });

  /* ============ 5: 세계 총본부 — 끝없는 자리와 줄 선 스타들 (웅장) ============ */
  W('rs_world_hq',()=>{
    const k=IN('rs_world_hq',44,30,16,0x14141c,0x0e0c14,0x8a1a3a,'tile',{pos:[13,13,25],look:[-1,3.4,-4]},{hemi:.62,sun:.18},0x040308,{x:0,y:7.2,z:-12,yaw:0});const{B,M,zb}=k;k.o.wide=1;DARK(k,0x040308);
    canvasPlane(30,7,1200,280,(c,w,h)=>{c.fillStyle='#070c18';c.fillRect(0,0,w,h);c.strokeStyle='rgba(60,110,160,.25)';for(let x=0;x<w;x+=60){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=46){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.fillStyle='#24485e';const L=[[190,95,130,58],[300,200,52,68],[610,85,95,46],[640,180,68,76],[880,100,200,70],[1020,222,72,32]];for(const [x,y,rw,rh] of L){c.beginPath();c.ellipse(x,y,rw,rh,0,0,PI*2);c.fill()}c.strokeStyle='#ff3a6a';c.lineWidth=3;for(const [x,y] of L){c.beginPath();c.moveTo(930,115);c.quadraticCurveTo((x+930)/2,-30,x,y);c.stroke();c.fillStyle='#ff3a6a';c.beginPath();c.arc(x,y,8,0,PI*2);c.fill()}},k.root,0,11,zb+.3);
    BAN(k,'WORLD HEADQUARTERS · 접속 중 42개국',0,15,zb+.4,18,1.3,'#14040a','#ff8aa8','#8a1a3a');
    /* 총책이 선 높은 발코니 */
    B(10,.5,4,0x2a1a26,0,6.9,-12.4);for(const x of[-4.6,4.6])B(.6,6.7,.6,0x1c101a,x,3.35,-12.4);B(10,.1,.1,0xd8b84a,0,8.3,-10.45,{ns:true});for(let i=0;i<17;i++)B(.07,1.1,.07,0xd8b84a,-4.8+i*.6,7.7,-10.45,{ns:true});M(new THREE.BoxGeometry(10,1.1,.05),0x8ab8ff,0,7.7,-10.42,0x0a1a30,.16);
    k.npc(-3,-12.4,.2,'idle',true,38,J(),7.15);k.npc(3,-12.4,-.2,'idle',false,34,J(),7.15);
    /* 자리: 좌우 6줄씩 */
    let n=0;for(let r=0;r<4;r++){const z=-6+r*3.4;for(const s of[-1,1])for(let i=0;i<5;i++){const x=s*(5+i*3.1);desk(k,x,z,2.5,.9,0x1e1a26);monitor(k,x-.76,1.12,z+.2,PI,.54,.34);monitor(k,x+.76,1.12,z+.2,PI,.54,.34);seat(k,x,z-.85,0,0x3a1028);if(n%9!==4)k.npc(x,z-.85,0,'study',(n*3)%5>1,22+(n*7)%22,J(DARKC(n%3?0x22222a:0x2a0c18)));n++}}
    for(const s of[-1,1])for(let i=0;i<4;i++)tower(k,s*20.4,-9+i*2.2,6);
    /* 가운데 통로: 줄지어 고개 숙인 스타들 */
    B(4,.04,18,0x6a0a1c,0,.03,1,{ns:true});
    for(let i=0;i<8;i++){const x=i%2?1.2:-1.2,z=-6+Math.floor(i/2)*3;kneelStar(k,i,x,z,Math.atan2(-x,-12-z))}
    for(let i=0;i<4;i++){beam(k,0,12,-6+i*3,0xff8aa8,.045,2)}
    cry(k,'한 번만 기회를…',-2,2.6,3);cry(k,'잘못했습니다!',2,3.4,-3);
    for(let i=0;i<5;i++){k.npc(-2.9,-5+i*3,PI/2,'idle',true,28+i*3,J());k.npc(2.9,-5+i*3,-PI/2,'idle',i%2===0,26+i*4,J())}
    k.lamp(-10,8,0,0xff4a6a,.6,24);k.lamp(10,8,0,0xff4a6a,.6,24);k.lamp(0,12,-9,0xffe0c0,1.1,20);k.lamp(0,7,6,0xc8d8ff,.6,20);beam(k,0,15,-12,0xfff0e0,.07,3.4);GFIN(k);
  });

  Object.assign(PLACE_N,{rs_pcbang:'PC방 구석 자리',rs_oneroom:'자취방 (휴대폰 세 대)',rs_cafe_lesson:'카페 구석 자리',rs_selfstudio:'셀프 사진관',rs_profile_room:'커튼 친 방',rs_shutter_office:'셔터 내린 사무실',rs_script_meeting:'암막 회의실',rs_parking_cash:'새벽 지하주차장',rs_hidden_door:'서점 창고 비밀문',rs_branch_center:'지하 지부 센터',rs_penthouse:'펜트하우스 은신처',rs_secret_lounge:'지하 비밀 라운지',rs_celeb_throne:'어둠의 옥좌',rs_world_hq:'세계 총본부'});
})();
