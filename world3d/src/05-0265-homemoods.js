/* ===== 🎭 사건 연출: 같은 집·생활관이라도 사건마다 시간대·조명·자세·카메라·배경이 전부 다르게 =====
 * 열쇠(he_*)는 게임이 W3D.sync 의 act 로 넘긴다. 방은 그대로 쓰고(고시원~신혼집 어디서나),
 * 그 위에 ①조명·하늘색 ②주인공 뒤에 뜨는 큰 그림판 ③흩날리는 것 ④바닥·책상의 큰 소품 ⑤카메라를 얹는다.
 * cam:[옆, 높이, 앞] 은 주인공에게서 떨어진 거리, side 는 그림판이 뜨는 쪽(-1 왼쪽, 1 오른쪽). */
const HEV={};
const HL=(sky,hemi,hc,sun,sc,pt,pc)=>({sky,hemi,hc,sun,sc,pt,pc});
const NIGHT=HL(0x0c1230,.3,0x6a78d8,.12,0x8a9aff,1.5,0xffc070);
const DEEP=HL(0x070a1c,.22,0x5a6ad0,.08,0x7a8aff,1.2,0x8ac8ff);
const RAIN=HL(0x39465c,.42,0x8aa0c8,.2,0x9ab0d0,.5,0x7aa0ff);
const COLD=HL(0x8a98ac,.55,0xc8d8f0,.3,0xd0e0ff,.3,0xb0d0ff);
const RED=HL(0x3a1418,.34,0xff9a8a,.2,0xff7a6a,1.6,0xff3a2a);
const GOLD=HL(0xffdf9a,.62,0xffe8b0,.66,0xffd060,1.1,0xffc040);
const SUNSET=HL(0xf08a50,.55,0xffc08a,.55,0xff8a40,1.1,0xff7a30);
const MORNING=HL(0xbfe4ff,.8,0xfff8ea,.85,0xfff2c8,.6,0xfff0c0);
const PINK=HL(0x6a3a5a,.45,0xffb0d0,.25,0xff90c0,1.1,0xff7ab0);
const SEPIA=HL(0x8a6a44,.45,0xf0d0a0,.3,0xe8b870,1.2,0xffb860);
const GREY=HL(0x5a5a62,.45,0xc0c0c8,.22,0xc0c0c8,.2,0xffffff);
const PURPLE=HL(0x2a1c44,.34,0xb090f0,.15,0xa080ff,1.3,0x9a6aff);

/* ---- 그림판 그리기 도우미 ---- */
const hT=(c,t,x,y,px,col,align)=>{c.fillStyle=col||'#222';c.font='bold '+px+"px 'Malgun Gothic',sans-serif";c.textAlign=align||'center';c.textBaseline='middle';c.fillText(t,x,y)};
const hBox=(c,x,y,w,h,col,r)=>{c.fillStyle=col;c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r||0);else c.rect(x,y,w,h);c.fill()};
const hBg=(c,w,h,col,edge)=>{c.clearRect(0,0,w,h);hBox(c,0,0,w,h,edge||'#ffffff',34);hBox(c,10,10,w-20,h-20,col,26)};
const hPhone=(title,lines)=>(c,w,h)=>{hBg(c,w,h,'#dfe8f2','#15151c');hBox(c,20,20,w-40,56,'#3a4256',14);hT(c,title,w/2,48,28,'#fff');
  lines.forEach((l,i)=>{const me=l[0]==='>',s=me?l.slice(1):l;c.font="bold 26px 'Malgun Gothic',sans-serif";const tw=Math.min(w-80,c.measureText(s).width+36),x=me?w-tw-30:30,y=96+i*62;hBox(c,x,y,tw,48,me?'#ffe14a':'#fff',18);hT(c,s,x+tw/2,y+25,26,'#222')})};
const hSheet=(title,rows,stamp,sc)=>(c,w,h)=>{hBg(c,w,h,'#fdfaf0','#8a7a5a');hT(c,title,w/2,52,36,'#3a2a1a');c.fillStyle='#c8b898';c.fillRect(34,80,w-68,3);
  rows.forEach((r,i)=>{hT(c,r[0],44,116+i*(stamp?42:48),27,'#444','left');hT(c,r[1],w-44,116+i*(stamp?42:48),29,r[2]||'#222','right')});
  if(stamp){c.save();c.translate(w*.66,h*.87);c.rotate(-.14);c.scale(.82,.82);c.strokeStyle=sc||'#d82a2a';c.lineWidth=8;c.strokeRect(-110,-36,220,72);hT(c,stamp,0,2,42,sc||'#d82a2a');c.restore()}};
const hBig=(bg,big,small,col)=>(c,w,h)=>{hBg(c,w,h,bg,'#fff');let px=96;c.font="bold 96px 'Malgun Gothic',sans-serif";const bw=c.measureText(big).width;if(bw>w-60)px=Math.floor(96*(w-60)/bw);hT(c,big,w/2,h*.42,px,col||'#fff');hT(c,small,w/2,h*.76,30,col||'#fff')};
const hPhotos=(cap)=>(c,w,h)=>{hBg(c,w,h,'#fff8ee','#caa06a');const sky=['#8fd3ff','#ffb08a','#9be07a','#c8a0ff'],land=['#3f8a5a','#c86a4a','#2a7ac8','#4a4a7a'];
  for(let i=0;i<4;i++){const x=28+(i%2)*(w/2-20),y=26+Math.floor(i/2)*120,W=w/2-38;hBox(c,x,y,W,108,'#fff',6);c.fillStyle=sky[i];c.fillRect(x+6,y+6,W-12,80);c.fillStyle=land[i];c.beginPath();c.moveTo(x+6,y+86);c.lineTo(x+W*.4,y+38);c.lineTo(x+W*.62,y+66);c.lineTo(x+W*.78,y+50);c.lineTo(x+W-6,y+86);c.fill();c.fillStyle='#ffe14a';c.beginPath();c.arc(x+W-30,y+26,11,0,7);c.fill()}
  hT(c,cap,w/2,h-30,28,'#6a4a2a')};

/* ---- 3D 소품 도우미 ---- */
const hb=(g,w,h,d,c,x,y,z,ry)=>{const m=box(w,h,d,c,x,y,z,g,{ns:true});if(ry)m.rotation.y=ry;return m};
const hs=(g,r,c,x,y,z)=>meshIn(g,sphOf(r),c,x,y,z,false);
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};   // 늘 같은 자리에 흩어지게
/* 바닥에 흩어놓기: 주인공 발치 둘레 */
const scatter=(g,n,make)=>{for(let i=0;i<n;i++){const a=rnd(i,1)*6.28,r=.55+rnd(i,2)*1.35;make(i,Math.cos(a)*r,Math.sin(a)*r*.8+.25,rnd(i,3)*6.28)}};
/* 흩날리기: 위에서 떨어지거나(dir -1) 올라간다(dir 1) */
const drift=(g,n,make,speed,dir,sway)=>{const L=[];for(let i=0;i<n;i++){const m=make(i);L.push([m,(rnd(i,4)-.5)*4,(rnd(i,5)-.5)*2.6,rnd(i,6)])}
  return T=>L.forEach(([m,x,z,p],i)=>{const k=((T*speed+p)%1),y=dir<0?3.6-k*3.5:.2+k*3.4;m.position.set(x+Math.sin(T*1.7+i)*(sway||0),y,z);m.rotation.set(T*.9+i,T*1.3+i*2,0)})};
const leafP=(g,cols,w,h)=>i=>hb(g,w,h,.012,cols[i%cols.length],0,0,0);
const crumple=(g,x,z,i)=>{const d=.11+rnd(i,7)*.04;for(let k=0;k<2;k++){const m=hb(g,d,d,d,[0xfafaf4,0xe4e0d4][k],x,.11,z);m.rotation.set(rnd(i,k+1)*3,rnd(i,k+3)*3,.78*k)}};
const envelope=(g,x,z,ry)=>{hb(g,.46,.015,.3,0xf6f0e0,x,.08,z,ry);hb(g,.13,.02,.09,0xd82a2a,x+.1,.09,z,ry)};
const paperPile=(g,x,z,n)=>{for(let i=0;i<n;i++)hb(g,.42,.035,.32,[0xfafaf4,0xf0ead8,0xe4eefa][i%3],x+(rnd(i,8)-.5)*.07,.03+i*.037,z,(rnd(i,9)-.5)*.5)};

const HE=(k,o)=>{HEV[k]=o};
/* ---- 집 ---- */
HE('he_fight',{light:PURPLE,cam:[2.4,2.0,3.4],side:-1,panel:hPhone('친구',['너 진짜 너무해','>네가 먼저 그랬잖아','…됐어','>(입력 중…)']),
  make:g=>{const c=[];for(let i=0;i<9;i++){const m=hs(g,.11+rnd(i,1)*.07,0x6a5a92,(i%3-1)*.2,2.45+(i%2)*.1,-.08+Math.floor(i/3)*.1);c.push(m)}const z=glow(.09,.42,.05,0xffe14a,.1,2.05,.1,g);z.rotation.z=.4;
    return T=>{z.visible=(T*2.2%1)<.35;c.forEach((m,i)=>m.position.y=2.45+(i%2)*.1+Math.sin(T*2+i)*.04)}}});
HE('he_spam',{light:RED,cam:[1.5,1.7,2.7],side:1,panel:hBig('#c8202a','⚠ 사기 전화','“검찰청입니다. 지금 송금하세요”'),
  make:g=>{const a=[];for(const x of[-1.7,1.7]){const s=hs(g,.16,0xff2a2a,x,2.6,-.6);hb(g,.34,.1,.34,0x222,x,2.42,-.6);a.push(glow(.5,.5,.5,0xff3a2a,x,2.62,-.6,g))}
    return T=>a.forEach((m,i)=>{m.visible=((T*2.4+i*.5)%1)<.5})}});
HE('he_pass',{light:GOLD,cam:[1.6,1.5,4.2],side:-1,panel:hSheet('자격증 합격 통지',[['필기','합격','#1a8a3a'],['실기','합격','#1a8a3a'],['최종','축하합니다!','#d8462a']],'合 格'),
  make:g=>{const f=drift(g,46,leafP(g,[0xff4a6a,0xffd23f,0x4ad8ff,0x6ae07a,0xc87aff],.09,.14),.22,-1,.15);for(const x of[-1.5,1.5]){hb(g,.04,1.5,.04,0xcccccc,x,.75,-.5);hs(g,.3,x<0?0xff5a7a:0x5ab0ff,x,1.75,-.5)}return f}});
HE('he_spend',{light:GREY,cam:[3.0,1.4,2.6],side:1,panel:hBig('#2a3a5a','-500,000원','급하게 빠져나간 돈'),
  make:g=>{const f=drift(g,30,i=>{const m=hb(g,.34,.012,.17,[0x9ad07a,0xe0c86a,0x8ac0e8][i%3],0,0,0);return m},.16,1,.3);hb(g,.5,.08,.34,0x6a4a2a,.7,.05,.8,.4);hb(g,.44,.02,.28,0x2a1a10,.7,.1,.8,.4);return f}});
HE('he_tests',{light:NIGHT,cam:[3.4,3.6,2.8],side:-1,panel:hSheet('이번 주 수행평가',[['월','국어 발표','#d82a2a'],['화','수학 보고서','#d82a2a'],['수','영어 말하기','#d82a2a'],['목','과학 실험','#d82a2a'],['금','체육 실기','#d82a2a']]),
  make:g=>{paperPile(g,-1.15,.1,26);paperPile(g,1.15,-.1,19);paperPile(g,-.85,1.0,11);paperPile(g,.95,.95,7);scatter(g,10,(i,x,z,ry)=>hb(g,.36,.012,.28,0xfafaf4,x,.02,z,ry))}});
HE('he_cut',{light:RAIN,cam:[2.7,2.7,2.3],side:1,panel:hPhone('가장 친한 친구',['>뭐 해?','>요즘 바빠?','>내가 뭐 잘못했어?','전송할 수 없어요']),
  make:g=>drift(g,70,i=>{const m=glow(.014,.34,.014,0x9ac8ff,0,0,0,g);return m},.9,-1,0)});
HE('he_dun',{light:COLD,cam:[2.2,3.9,2.6],side:-1,panel:hSheet('납부 독촉장',[['월세','2개월 밀림','#d82a2a'],['전기','84,200원'],['가스','61,700원'],['통신','112,000원']],'최종 통보'),
  make:g=>{scatter(g,34,(i,x,z,ry)=>envelope(g,x,z,ry));hb(g,.34,.18,.24,0x9a9aa0,1.0,.1,.9);hb(g,.2,.02,.14,0x555560,1.0,.2,.9)}});
HE('he_grade',{light:RED,cam:[1.2,1.2,3.6],side:1,panel:hSheet('이번 학기 성적표',[['전공 필수','F','#d82a2a'],['전공 선택','D+','#d82a2a'],['교양','C','#e07a1a'],['평점','1.42','#d82a2a']],'학사 경고'),
  /* 쏟아지는 F 글자 */
  make:g=>{const F=()=>{const a=new THREE.Group();g.add(a);hb(a,.09,.42,.08,0xffe14a,0,0,0);hb(a,.24,.09,.08,0xffe14a,.14,.17,0);hb(a,.17,.09,.08,0xffe14a,.1,.01,0);return a};
    const f=drift(g,18,F,.2,-1,.1);scatter(g,9,(i,x,z,ry)=>{const a=F();a.position.set(x,.08,z);a.rotation.set(-1.57,0,ry)});return f}});
HE('he_sold',{light:MORNING,cam:[1.7,2.3,2.7],side:-1,panel:hSheet('수강신청 10:00:01',[['인기 교양','매진','#d82a2a'],['전공 A반','매진','#d82a2a'],['전공 B반','매진','#d82a2a'],['월 1교시 체육','신청 가능','#1a8a3a']],'마감'),
  make:g=>{hb(g,.66,.66,.1,0x3a4256,1.5,2.3,-.4);hb(g,.54,.54,.04,0xfafaf4,1.5,2.3,-.33);const h1=hb(g,.05,.24,.03,0x222,1.5,2.4,-.29),h2=hb(g,.2,.05,.03,0xd82a2a,1.58,2.3,-.29);
    return T=>{const s=(T*14%1)<.5?.05:-.05;h1.position.x=1.5+s;h2.position.x=1.58+s}}});
HE('he_night',{light:DEEP,cam:[3.6,2.6,1.6],side:-1,panel:hBig('#0a1030','23:55','과제 제출 마감까지 5분','#ffd23f'),
  make:g=>{for(let i=0;i<9;i++){const x=(i%2?1:-1)*(.6+rnd(i,1)*.8),z=-.3+rnd(i,2)*1.3;meshIn(g,cylOf(.09,.07,.2,10),[0xf6f6f0,0xc8784a][i%2],x,.1,z,false);hb(g,.2,.02,.2,0x6a3a1a,x,.21,z)}
    scatter(g,16,(i,x,z)=>crumple(g,x,z,i));const moon=glow(.5,.5,.06,0xfff2c0,1.7,2.9,-1.2,g);hs(g,.22,0x0c1230,1.84,3.02,-1.12)}});
HE('he_resume',{light:SEPIA,cam:[2.6,3.3,3.2],side:1,panel:(c,w,h)=>{hBg(c,w,h,'#fdfaf0','#8a7a5a');hT(c,'자기소개서 (최종_진짜_103)',w/2,48,28,'#3a2a1a');for(let i=0;i<5;i++){const y=100+i*46;c.fillStyle='#b8ae98';c.fillRect(40,y,w-80-(i%3)*60,14);c.strokeStyle='#d82a2a';c.lineWidth=5;c.beginPath();c.moveTo(36,y-6+(i%2)*14);c.lineTo(w-60-(i%3)*40,y+18-(i%2)*12);c.stroke()}hT(c,'“저는 누구일까요…”',w/2,h-40,30,'#d82a2a')},
  make:g=>{scatter(g,70,(i,x,z)=>crumple(g,x,z,i));meshIn(g,cylOf(.3,.24,.6,12),0x555a66,-1.3,.3,-.1,false);for(let i=0;i<9;i++){const m=hb(g,.13,.13,.13,0xfafaf4,-1.3+(rnd(i,2)-.5)*.35,.64+rnd(i,3)*.14,-.1+(rnd(i,4)-.5)*.35);m.rotation.set(rnd(i,5)*3,rnd(i,6)*3,0)}}});
HE('he_book',{light:NIGHT,cam:[1.4,3.0,2.2],side:-1,panel:hSheet('이번 달 가계부',[['월급','2,100,000','#1a8a3a'],['월세·공과금','-890,000','#d82a2a'],['식비','-640,000','#d82a2a'],['대출','-520,000','#d82a2a'],['남은 돈','50,000']]),
  make:g=>{for(let k=0;k<6;k++){const x=-1.2+(k%3)*.3,z=.5+Math.floor(k/3)*.3,n=2+Math.floor(rnd(k,1)*7);for(let i=0;i<n;i++)meshIn(g,cylOf(.11,.11,.045,12),0xe8c04a,x,.03+i*.05,z,false)}
    hs(g,.3,0xff9ab0,1.15,.32,.6);hs(g,.12,0xff9ab0,1.15,.3,.9);hb(g,.16,.02,.04,0x7a3a4a,1.15,.62,.6);for(const [x,z] of[[-.16,-.14],[.16,-.14],[-.16,.14],[.16,.14]])hb(g,.09,.12,.09,0xe88098,1.15+x,.06,.6+z)}});
HE('he_fade',{light:SUNSET,cam:[3.2,2.7,2.7],side:-1,panel:hPhone('친구들 단톡방 (5)',['다음에 꼭 보자!','>좋아 언제?','— 3주 전 —','>다들 잘 지내?']),
  make:g=>drift(g,30,leafP(g,[0xe8702a,0xd84a2a,0xf0b02a],.16,.11),.14,-1,.45)});
HE('he_envy',{light:PINK,cam:[2.6,3.4,3.2],side:-1,panel:hPhotos('✈️ 친구들의 여행 ♥ 좋아요 152'),
  make:g=>{const f=drift(g,16,i=>{const a=new THREE.Group();g.add(a);hb(a,.1,.1,.03,0xff5a8a,-.045,0,0);hb(a,.1,.1,.03,0xff5a8a,.045,0,0);const b=hb(a,.1,.1,.03,0xff5a8a,0,-.055,0);b.rotation.z=.785;return a},.12,1,.2);return f}});
HE('he_loan',{light:GREY,cam:[2.0,.9,3.8],side:1,panel:hSheet('대출 원리금 안내',[['남은 원금','84,000,000'],['이번 달 이자','-312,000','#d82a2a'],['밀린 공과금','-148,000','#d82a2a']],'연체 주의'),
  make:g=>{const w=new THREE.Group();g.add(w);hb(w,1.2,.7,.7,0x3a3a42,0,0,0);hb(w,.3,.2,.2,0x2a2a30,0,.45,0);canvasPlane(1.0,.5,200,100,(c,a,b)=>{c.fillStyle='#3a3a42';c.fillRect(0,0,a,b);hT(c,'이자',a/2,b/2,60,'#ffd23f')},w,0,0,.37);
    for(const x of[-.4,.4])hb(w,.03,1.2,.03,0x888,x,1,0);return T=>w.position.set(0,2.55+Math.sin(T*1.6)*.07,0)}});
HE('he_ours',{light:GOLD,cam:[-1.8,1.9,4.4],side:1,panel:(c,w,h)=>{hBg(c,w,h,'#eaf7ff','#e8a050');c.fillStyle='#e85a4a';c.beginPath();c.moveTo(w/2,40);c.lineTo(w/2+170,150);c.lineTo(w/2-170,150);c.fill();hBox(c,w/2-130,150,260,130,'#ffe9b0');hBox(c,w/2-34,200,68,80,'#8a5a3a',8);hBox(c,w/2-108,176,52,48,'#8fd3ff');hBox(c,w/2+56,176,52,48,'#8fd3ff');hT(c,'우리 집 🔑 대출 승인',w/2,h-30,32,'#8a4a1a')},
  make:g=>{for(const [x,z,s] of[[-1.4,.2,.46],[-1.35,.25,.32],[1.4,-.2,.38],[1.0,.8,.3]]){const y=s===.32?.62:s/2;hb(g,s*1.2,s,s,0xc89a62,x,y,z,.2);hb(g,s*1.22,.06,.14,0xe0c890,x,y+s/2,z,.2)}
    hb(g,.3,.09,.05,0xffd23f,.0,2.4,0);const r=meshIn(g,cylOf(.16,.16,.06,14),0xffd23f,-.24,2.4,0,false);r.rotation.x=1.57;hb(g,.06,.12,.05,0xffd23f,.11,2.3,0);
    return drift(g,30,leafP(g,[0xffd23f,0xff8fb8,0x9be07a],.08,.12),.2,-1,.12)}});
HE('he_quiet',{light:COLD,cam:[3.0,2.9,2.9],side:-1,panel:hBig('#dfe6f0','22:40','“오늘도 늦어. 먼저 자렴.”','#3a4a6a'),
  make:g=>{hb(g,.9,.04,.6,0xb89a68,.95,.3,.9);for(const x of[.6,1.3])hb(g,.06,.28,.4,0x8a6a44,x,.14,.9);meshIn(g,cylOf(.16,.12,.1,14),0xf6f6f0,.78,.38,.9,false);meshIn(g,cylOf(.2,.2,.03,14),0xf6f6f0,1.18,.34,.9,false);hb(g,.2,.04,.14,0xc8a078,1.18,.37,.9);
    canvasPlane(.3,.24,150,120,(c,w,h)=>{c.fillStyle='#fff6a8';c.fillRect(0,0,w,h);hT(c,'데워 먹어',w/2,h/2,26,'#444')},g,.98,.34,1.12).rotation.x=-1.57}});
HE('he_cramp',{light:PINK,cam:[2.8,3.0,2.4],side:1,panel:hBig('#8a3a5a','시험 D-1','배가 콕콕… 집중이 안 된다'),
  make:g=>{const s=[];hb(g,.44,.2,.34,0xe85a6a,.85,.12,.6,.3);for(let i=0;i<6;i++)s.push(glow(.05,.16,.05,0xffd0d8,0,0,0,g));meshIn(g,cylOf(.1,.08,.18,10),0xf6f6f0,1.25,.1,.3,false);hb(g,.24,.1,.16,0xfafaf4,.55,.06,1.0);
    return T=>s.forEach((m,i)=>{const k=(T*.5+i/6)%1;m.position.set(.75+(i%3)*.1,.3+k*.7,.6+Math.sin(T*3+i)*.05);m.scale.setScalar(1-k*.8)})}});
HE('he_album',{light:SEPIA,cam:[2.6,2.9,2.5],side:-1,panel:hPhotos('그때 그 여행… 또 가고 싶다'),
  make:g=>{const L=[];for(let i=0;i<14;i++){const p=new THREE.Group();g.add(p);hb(p,.34,.28,.012,0xffffff,0,0,0);hb(p,.28,.19,.016,[0x8fd3ff,0xffb08a,0x9be07a,0xc8a0ff][i%4],0,.02,0);L.push(p)}
    scatter(g,14,(i,x,z,ry)=>{hb(g,.34,.012,.28,0xffffff,x,.02,z,ry);hb(g,.28,.016,.19,[0x8fd3ff,0xffb08a,0x9be07a][i%3],x,.02,z,ry)});
    return T=>L.forEach((p,i)=>{const a=T*.35+i*6.28/14;p.position.set(Math.cos(a)*1.5,1.3+(i%3)*.55+Math.sin(T+i)*.08,Math.sin(a)*.9);p.rotation.y=-a+1.57})}});
HE('he_abroad',{light:MORNING,cam:[1.9,2.1,3.6],side:1,panel:(c,w,h)=>{hBg(c,w,h,'#8fd3ff','#15151c');c.fillStyle='#3a9a5a';c.beginPath();c.ellipse(w*.3,h*.42,70,46,.4,0,7);c.fill();c.beginPath();c.ellipse(w*.68,h*.55,86,52,-.3,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=6;c.setLineDash([14,12]);c.beginPath();c.moveTo(w*.3,h*.42);c.quadraticCurveTo(w*.5,h*.08,w*.68,h*.55);c.stroke();c.setLineDash([]);hT(c,'✈️',w*.5,h*.24,46);hT(c,'Hello! How are you?',w/2,h-40,32,'#0a3a5a')},
  make:g=>{const L=[];for(let i=0;i<6;i++){const p=new THREE.Group();g.add(p);const a=hb(p,.34,.02,.13,0xffffff,0,0,-.05),b=hb(p,.34,.02,.13,0xf0f4ff,0,0,.05);a.rotation.x=.3;b.rotation.x=-.3;L.push(p)}
    return T=>L.forEach((p,i)=>{const a=T*.8+i*1.05;p.position.set(Math.cos(a)*1.7,2.0+Math.sin(a*2+i)*.35,Math.sin(a)*1.0);p.rotation.y=-a-1.57})}});
HE('he_kid',{light:PURPLE,cam:[3.4,2.4,3.4],side:-1,panel:(c,w,h)=>{hBg(c,w,h,'#fffdf4','#c8a070');c.lineWidth=9;c.lineCap='round';const man=(x,y,s,col)=>{c.strokeStyle=col;c.beginPath();c.arc(x,y,22*s,0,7);c.moveTo(x,y+22*s);c.lineTo(x,y+90*s);c.moveTo(x-30*s,y+45*s);c.lineTo(x+30*s,y+45*s);c.moveTo(x,y+90*s);c.lineTo(x-24*s,y+132*s);c.moveTo(x,y+90*s);c.lineTo(x+24*s,y+132*s);c.stroke()};man(100,130,.9,'#e8702a');man(160,150,.7,'#2a8ac8');man(w-80,90,1,'#8a8a90');hT(c,'우리 가족',w/2,40,34,'#6a4a2a');hT(c,'(한 명은 멀리 그렸다)',w/2,h-26,24,'#888')},
  make:g=>{for(let i=0;i<9;i++){const a=rnd(i,1)*6.28,r=.8+rnd(i,2)*.8;hb(g,.18,.18,.18,[0xe85a4a,0x4a9ae8,0xf0c02a,0x5ac86a][i%4],Math.cos(a)*r,.09,Math.sin(a)*r*.7+.2,a)}hs(g,.2,0xc89a62,1.2,.34,-.1);hs(g,.14,0xc89a62,1.2,.62,-.1);for(const x of[-.1,.1])hs(g,.055,0xc89a62,1.2+x,.74,-.1)}});
HE('he_lecture',{light:MORNING,cam:[2.9,2.2,2.2],side:-1,panel:(c,w,h)=>{hBg(c,w,h,'#ffffff','#2a8a5a');hT(c,'▶ 직무 강의 3 / 12',w/2,46,32,'#1a5a3a');[70,110,150,200].forEach((v,i)=>{hBox(c,60+i*105,290-v,70,v,['#bfe8c8','#8fd8a8','#4ac078','#1a9a54'][i],8)});hT(c,'어제보다 한 칸 더',w/2,h-30,28,'#1a5a3a')},
  make:g=>{const sp=[];meshIn(g,cylOf(.28,.2,.4,12),0xc8703a,1.3,.2,.3,false);hb(g,.06,.6,.06,0x3f8a3a,1.3,.7,.3);for(let i=0;i<5;i++){const l=hb(g,.3,.04,.16,0x5ac84a,1.3+(i%2?.16:-.16),.6+i*.12,.3);l.rotation.z=i%2?.5:-.5}for(let i=0;i<10;i++)sp.push(glow(.05,.05,.05,0xfff2a0,0,0,0,g));
    return T=>sp.forEach((m,i)=>{const k=(T*.3+i/10)%1;m.position.set(1.3+Math.sin(i*2.1)*.5,.9+k*1.6,.3+Math.cos(i)*.3);m.visible=(T*3+i)%1<.7})}});

/* ---- 생활관: 같은 방식 ---- */
HE('he_px',{light:GOLD,cam:[1.3,1.4,2.8],side:-1,panel:hBig('#1a7a4a','PX 냉동식품','만두 · 치킨 · 라면 = 천국'),
  make:g=>{hb(g,1.2,.5,.6,0x8a6a44,0,.25,.85);for(let i=0;i<3;i++){meshIn(g,cylOf(.2,.16,.12,14),[0xe85a4a,0xf0c02a,0xf6f6f0][i],-.36+i*.36,.57,.85,false)}const s=[];for(let i=0;i<8;i++)s.push(glow(.05,.14,.05,0xffffff,0,0,0,g));return T=>s.forEach((m,i)=>{const k=(T*.6+i/8)%1;m.position.set(-.36+(i%3)*.36,.7+k*.8,.85);m.scale.setScalar(1-k*.8)})}});
HE('he_watch',{light:DEEP,cam:[2.6,1.0,3.6],side:1,panel:hBig('#050a20','02:00','불침번 · 별이 유난히 많다','#cfe0ff'),
  make:g=>{const s=[];for(let i=0;i<60;i++)s.push(glow(.035,.035,.035,[0xffffff,0xcfe0ff,0xfff2c0][i%3],(rnd(i,1)-.5)*7,1.8+rnd(i,2)*2.6,-1.8+rnd(i,3)*1.2,g));const a=hb(g,.34,.5,.34,0x2a2a22,1.0,.25,.5);glow(.22,.22,.22,0xffc860,1.0,.62,.5,g);hb(g,.3,.06,.3,0x2a2a22,1.0,.76,.5);
    return T=>s.forEach((m,i)=>{m.visible=((T*.7+rnd(i,4))%1)<.82})}});
HE('he_call',{light:RAIN,cam:[1.4,1.6,2.6],side:-1,panel:hPhone('☎ 집에서 온 전화',['밥은 잘 먹고 있어?','>네… 잘 먹어요','보고 싶다','>저도요…']),
  make:g=>{hb(g,.9,2.2,.12,0x2a5a9a,0,1.1,-.6);for(const x of[-.5,.5])hb(g,.1,2.2,.7,0x3a6aaa,x,1.1,-.3);hb(g,1.1,.14,.8,0x2a5a9a,0,2.27,-.3);hb(g,.34,.46,.1,0x15151c,0,1.25,-.5);glow(.24,.1,.01,0x8affa0,0,1.38,-.44,g);
    for(let i=0;i<5;i++)envelope(g,-1.1+i*.12,.7+(i%2)*.3,i*.7)}});
HE('he_leave',{light:SUNSET,cam:[-2.2,1.7,4.0],side:1,panel:hSheet('휴가증',[['기간','4박 5일'],['행선지','우리 집'],['남은 시간','순식간','#d82a2a']],'허가','#1a6ac8'),
  make:g=>{hb(g,.7,.5,.34,0x4a6a3a,1.1,.27,.5,-.3);hb(g,.3,.06,.08,0x2a3a22,1.1,.56,.5,-.3);return drift(g,26,leafP(g,[0xffd23f,0xff8fb8,0xffffff],.08,.1),.2,-1,.3)}});
HE('he_hazing',{light:RED,cam:[.9,.8,3.2],side:-1,panel:hBig('#2a0a0a','“똑바로 안 해?!”','선임의 목소리가 귀를 때린다','#ff8a7a'),
  make:g=>{const s=[];for(let i=0;i<8;i++){const m=hb(g,.55,.07,.05,0xff5a3a,0,0,0);const a=i*Math.PI/4;m.position.set(Math.cos(a)*1.05,1.75+Math.sin(a)*.95,.1);m.rotation.z=a;s.push([m,a])}
    return T=>s.forEach(([m,a],i)=>{const k=1+((T*3+i*.13)%1)*.3;m.position.set(Math.cos(a)*1.05*k,1.75+Math.sin(a)*.95*k,.1)})}});
HE('he_buddy',{light:SUNSET,cam:[3.4,2.0,3.2],side:1,panel:hBig('#c8602a','우리 동기!','같이 구르면 가족이 된다'),
  make:g=>{for(const [x,z] of[[-1.3,.1],[1.3,.1]]){hb(g,.3,.6,.22,0x4a5a34,x,.55,z);hb(g,.12,.5,.12,0x3a4628,x-.08,.25,z);hb(g,.12,.5,.12,0x3a4628,x+.08,.25,z);hs(g,.17,0xf0d0b0,x,1.04,z);hb(g,.36,.1,.36,0x3a4628,x,1.18,z);const a=hb(g,.55,.1,.1,0x4a5a34,x*.68,.88,z);a.rotation.z=x<0?.35:-.35}
    return drift(g,18,leafP(g,[0xffd23f,0xffa04a],.07,.07),.18,1,.2)}});
HE('he_junior',{light:MORNING,cam:[-2.8,2.2,3.0],side:-1,panel:hBig('#2a6ac8','신병 전입!','“잘 부탁드립니다!”'),
  make:g=>{hb(g,.3,.56,.22,0x4a5a34,1.15,.62,.3);for(const x of[-.08,.08])hb(g,.12,.5,.12,0x3a4628,1.15+x,.25,.3);hs(g,.17,0xf0d0b0,1.15,1.05,.3);hb(g,.36,.1,.36,0x3a4628,1.15,1.2,.3);hb(g,.55,.62,.36,0x5a6a44,1.6,.32,.6,.4);
    const q=glow(.07,.24,.07,0xffd23f,1.15,1.62,.3,g),p=glow(.07,.07,.07,0xffd23f,1.15,1.42,.3,g);return T=>{const y=Math.sin(T*5)*.05;q.position.y=1.66+y;p.position.y=1.43+y}}});
HE('he_officer',{light:GREY,cam:[2.0,2.8,3.4],side:1,panel:hSheet('간부 교육 1주차',[['지휘 통솔','필수'],['안전 관리','필수'],['부하 면담','필수'],['책임','무거움','#d82a2a']]),
  make:g=>{paperPile(g,-1.1,.3,14);hb(g,.36,.9,.28,0x3a4628,1.3,.45,.3);for(let i=0;i<3;i++){const r=hb(g,.34,.07,.06,0xffd23f,1.3,1.3+i*.13,.3);}}});

/* ---- '슬픔·전화' 화면을 같이 쓰던 사건들을 나눈 연출 ---- */
const hFrame=(g,x,y,z)=>{hb(g,.6,.72,.08,0x8a6a44,x,y,z);hb(g,.46,.58,.02,0xf4ecd8,x,y,z+.05);hs(g,.11,0x8a8a92,x,y+.1,z+.06);hb(g,.28,.2,.03,0x6a6a72,x,y-.12,z+.06)};
const hCandle=(g,x,z)=>{meshIn(g,cylOf(.07,.07,.3,10),0xf6f0e0,x,.56,z,false);return glow(.07,.13,.07,0xffc040,x,.79,z,g)};
const hPhoneProp=(g,x,y,z,col)=>{const a=new THREE.Group();g.add(a);a.position.set(x,y,z);hb(a,.5,.9,.07,0x15151c,0,0,0);glow(.42,.76,.01,col||0x8fd3ff,0,0,.045,a);return a};
const hNote=(g)=>i=>{const a=new THREE.Group();g.add(a);const c=[0xffd23f,0xff8fb8,0x8fd3ff][i%3];hs(a,.08,c,0,0,0);hb(a,.025,.3,.025,c,.065,.14,0);hb(a,.14,.05,.025,c,.13,.28,0);return a};
const hHeart=(g,c)=>i=>{const a=new THREE.Group();g.add(a);hb(a,.1,.1,.03,c,-.045,0,0);hb(a,.1,.1,.03,c,.045,0,0);hb(a,.1,.1,.03,c,0,-.055,0).rotation.z=.785;return a};
HE('he_news',{light:SUNSET,cam:[1.8,1.6,3.8],side:-1,panel:hBig('#4a3a2a','…들었어?','할머니·할아버지의 소식','#f0e0c0'),
  make:g=>{hb(g,.9,.4,.4,0x6a4a2a,1.25,.2,.3);hFrame(g,1.15,.78,.25);const f=hCandle(g,1.55,.35);return T=>f.scale.set(1,1+Math.sin(T*9)*.18,1)}});
HE('he_fired',{light:GREY,cam:[3.2,2.0,3.0],side:1,panel:hSheet('계약 종료 통보',[['사유','구조조정','#d82a2a'],['근무 종료','이번 달 말'],['다음 일','미정','#d82a2a']],'종료'),
  make:g=>{hb(g,.8,.5,.56,0xc89a62,.95,.25,.4,.2);hb(g,.24,.34,.05,0x8ac0e8,.8,.66,.4,.2);meshIn(g,cylOf(.1,.07,.2,10),0xc8703a,1.1,.6,.45,false);hs(g,.14,0x3f8a3a,1.1,.8,.45);hb(g,.34,.012,.22,0xffffff,-.9,.02,.8,.6);hb(g,.06,.014,.5,0x2a6ac8,-.9,.02,.45,.6);return drift(g,20,leafP(g,[0xfafaf4,0xe4e8f0],.24,.3),.13,-1,.3)}});
HE('he_sleepless',{light:DEEP,cam:[2.2,3.6,2.6],side:-1,panel:hBig('#0a0a24','03:47','눈을 감아도 머릿속이 시끄럽다','#b8b0ff'),
  make:g=>{const q=[];for(let i=0;i<7;i++){const a=new THREE.Group();g.add(a);canvasPlane(.3,.36,100,120,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,['?','…','!'][i%3],w/2,h/2,100,'#c8b8ff')},a,0,0,0).material.transparent=true;q.push(a)}
    return T=>q.forEach((a,i)=>{const t=T*.5+i*.9;a.position.set(Math.cos(t)*1.1,1.5+(i%3)*.35+Math.sin(T*2+i)*.1,Math.sin(t)*.6-.4)})}});
HE('he_balance',{light:NIGHT,cam:[1.3,1.5,2.9],side:1,panel:hSheet('입출금 통장',[['월세 이체','-550,000','#d82a2a'],['카드값','-812,300','#d82a2a'],['잔액','1,240원','#d82a2a']]),
  make:g=>{for(let i=0;i<5;i++)meshIn(g,cylOf(.09,.09,.02,12),0xb8884a,-.7+rnd(i,1)*.5,.02,.6+rnd(i,2)*.4,false);hb(g,.5,.06,.34,0x4a2a1a,.8,.04,.7,-.4);hb(g,.5,.02,.3,0x6a4a2a,.86,.1,.55,-.4);return drift(g,10,leafP(g,[0xe8e8f0],.1,.06),.1,1,.3)}});
HE('he_wet',{light:RAIN,cam:[1.2,1.3,3.4],side:-1,panel:hBig('#2a4a6a','쫄딱…','우산 없이 나온 날의 폭우','#cfe8ff'),
  make:g=>{const p=meshIn(g,cylOf(1.0,1.0,.02,20),0x6a9ac8,0,.02,.1,false);const u=meshIn(g,cylOf(.02,.5,.3,8),0x2a2a32,1.3,.3,.4,false);u.rotation.z=1.2;const d=drift(g,34,i=>glow(.03,.11,.03,0x9ac8ff,0,0,0,g),1.2,-1,0);return T=>{d(T);p.scale.setScalar(1+Math.sin(T*3)*.03)}}});
HE('he_typhoon',{light:HL(0x1a2a34,.36,0x8ab8c0,.14,0x9ac0d0,1.0,0x9ae0ff),cam:[2.4,1.4,3.4],side:1,panel:(c,w,h)=>{hBg(c,w,h,'#2a4a5a','#e8e0c8');c.strokeStyle='#f0e0a0';c.lineWidth=26;c.beginPath();c.moveTo(34,34);c.lineTo(w-34,h-90);c.moveTo(w-34,34);c.lineTo(34,h-90);c.stroke();hBox(c,20,h-86,w-40,66,'#14343a',14);hT(c,'태풍 북상 중 · 창문에 X자 테이프',w/2,h-52,26,'#aef0ff')},
  make:g=>{meshIn(g,cylOf(.16,.16,.1,16),0xf0e0a0,1.1,.06,.6,false);meshIn(g,cylOf(.07,.07,.11,12),0x8a6a44,1.1,.07,.6,false);return drift(g,26,leafP(g,[0x6a9a3a,0x8a7a3a,0xfafaf4],.14,.1),.6,-1,1.1)}});
HE('he_crack',{light:COLD,cam:[1.7,2.6,2.4],side:-1,panel:hBig('#3a3a44','-150,000원','액정 수리비 견적'),
  make:g=>{const a=new THREE.Group();g.add(a);a.position.set(.85,.06,.7);a.rotation.y=.4;hb(a,.66,.06,1.1,0x15151c,0,0,0);hb(a,.56,.02,.98,0x6a8aa8,0,.04,0);for(let i=0;i<7;i++){const l=hb(a,.02,.01,.5,0xffffff,Math.cos(i*.9)*.14,.06,Math.sin(i*.9)*.14);l.rotation.y=1.57-i*.9}
    scatter(g,12,(i,x,z,ry)=>hb(g,.07,.012,.04,0xcfe8ff,x*.7,.02,z*.7,ry))}});
HE('he_rainwin',{light:HL(0x2c3a58,.4,0x90a8e0,.18,0xa0b8e0,1.0,0xffd0a0),cam:[3.6,2.2,2.0],side:-1,panel:(c,w,h)=>{hBg(c,w,h,'#2a3a5a','#f0ead8');c.fillStyle='#f0ead8';c.fillRect(w/2-6,10,12,h-20);c.fillRect(10,h/2-6,w-20,12);c.strokeStyle='#aad0ff';c.lineWidth=4;for(let i=0;i<60;i++){const x=24+rnd(i,1)*(w-48),y=24+rnd(i,2)*(h-80);c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+28);c.stroke()}hBox(c,60,h-76,w-120,54,'#dce6f4',14);hT(c,'비가 그치면 괜찮아지겠지',w/2,h-49,26,'#2a3a6a')},
  make:g=>{meshIn(g,cylOf(.11,.09,.2,10),0xf6f6f0,-.9,.1,.6,false);return drift(g,24,i=>glow(.012,.16,.012,0xaad0ff,0,0,0,g),.5,-1,0)}});
HE('he_seize',{light:RED,cam:[2.8,2.4,3.4],side:1,panel:hSheet('압류 집행 안내',[['대상','가구·가전','#d82a2a'],['사유','대금 연체'],['기한','7일','#d82a2a']],'압 류'),
  make:g=>{const tag=(x,y,z,r)=>{const p=canvasPlane(.42,.3,140,100,(c,w,h)=>{c.fillStyle='#d8202a';c.fillRect(0,0,w,h);hT(c,'압류',w/2,h/2,50,'#fff')},g,x,y,z);p.rotation.z=r;return p};
    hb(g,.7,1.3,.5,0x8a6a44,-1.35,.65,-.1);tag(-1.35,.9,.17,.2);hb(g,.9,.55,.6,0x4a5a7a,1.35,.28,.1);tag(1.35,.34,.42,-.18);tag(1.25,.75,.2,.1);scatter(g,8,(i,x,z,ry)=>hb(g,.34,.012,.24,0xfafaf4,x,.02,z,ry))}});
HE('he_reject',{light:HL(0x241a2e,.3,0x9a80b0,.12,0x8a70a0,1.3,0xffe0a0),cam:[1.2,2.6,2.4],side:1,panel:hPhone('받은 메일함',['서류 결과 안내','아쉽게도 이번에는…','열 번째 불합격','>…'])
  ,make:g=>{for(let i=0;i<10;i++){const x=(i%5-2)*.42,z=.75+Math.floor(i/5)*.34;envelope(g,x,z,(rnd(i,1)-.5)*.6)}paperPile(g,-1.15,0,8)}});
HE('he_petbye',{light:HL(0xf0b890,.55,0xffe0d0,.45,0xffb080,.8,0xffc0a0),cam:[2.0,2.2,2.8],side:-1,panel:hBig('#fff2e4','🐾 안녕','빈 밥그릇이 그대로였다','#8a5a3a'),
  make:g=>{meshIn(g,cylOf(.28,.2,.14,16),0x5a8ac8,.8,.08,.7,false);meshIn(g,cylOf(.21,.21,.02,16),0x3a5a8a,.8,.16,.7,false);const r=meshIn(g,cylOf(.22,.22,.05,18),0xd84a4a,.2,.04,1.05,false);meshIn(g,cylOf(.16,.16,.06,18),0xb89a68,.2,.04,1.05,false);
    meshIn(g,cylOf(.6,.66,.14,20),0xc89ab0,-1.15,.08,.3,false);meshIn(g,cylOf(.42,.42,.04,20),0xf0e0e8,-1.15,.17,.3,false);hs(g,.11,0xf0c02a,-1.05,.3,.35);return drift(g,12,i=>glow(.04,.04,.04,0xfff2c0,0,0,0,g),.07,1,.4)}});
HE('he_newphone',{light:HL(0xaef0e0,.8,0xf0fff8,.8,0xe0fff0,.7,0x8affe0),cam:[-1.6,1.7,3.4],side:1,panel:hBig('#14a08a','첫 스마트폰!','손에서 놓을 수가 없어'),
  make:g=>{const p=hPhoneProp(g,-1.1,1.4,.2,0x8affd0);hb(g,.6,.24,.95,0xf6f6fa,1.1,.13,.5,.3);hb(g,.5,.05,.85,0x14a08a,1.1,.28,.5,.3);const d=drift(g,30,leafP(g,[0xff4a6a,0xffd23f,0x4ad8ff,0x6ae07a],.08,.12),.22,-1,.15);return T=>{d(T);p.rotation.y=Math.sin(T*1.5)*.5}}});
HE('he_group',{light:HL(0x243044,.36,0x90a0d0,.14,0x90a0d0,1.2,0xffe14a),cam:[3.0,2.0,2.2],side:-1,panel:hPhone('단톡방 (12)',['너 그렇게 말했어?','>그런 뜻 아니었어','…읽음 11','>얘들아?']),
  make:g=>{const L=[];for(let i=0;i<9;i++){const a=new THREE.Group();g.add(a);hb(a,.42,.24,.05,i%3?0xffffff:0xffe14a,0,0,0);hb(a,.1,.1,.04,i%3?0xffffff:0xffe14a,-.14,-.13,0).rotation.z=.785;for(const x of[-.1,0,.1])hb(a,.05,.05,.02,0x555566,x,0,.035);L.push(a)}
    return T=>L.forEach((a,i)=>{const t=i*.7+T*.25;a.position.set(Math.cos(t)*1.4,1.1+(i%4)*.45+Math.sin(T*2+i)*.06,Math.sin(t)*.7-.2)})}});
HE('he_latevideo',{light:HL(0x050510,.18,0x4050a0,.05,0x4050a0,2.0,0x60c0ff),cam:[1.4,3.4,2.0],side:1,panel:hBig('#101018','▶ 04:12','딱 하나만 더 보고…','#ff6a6a'),
  make:g=>{const p=hPhoneProp(g,.9,1.3,.1,0x60c0ff);for(let i=0;i<3;i++)meshIn(g,cylOf(.14,.11,.24,12),[0xe85a4a,0xf0c02a,0x4a9ae8][i],-.9-i*.25,.12,.5+i*.12,false);scatter(g,9,(i,x,z)=>crumple(g,x,z,i));return T=>{p.visible=(T*.9%1)<.92;p.position.y=1.3+Math.sin(T)*.05}}});
HE('he_oldfriend',{light:MORNING,cam:[2.2,1.5,3.6],side:-1,panel:hPhone('옛 친구',['잘 지내? 나 기억해?','>헐!! 당연하지!','우리 조만간 보자','>좋아 ㅋㅋ']),
  make:g=>{hFrame(g,-1.3,.5,.1);const d=drift(g,22,hHeart(g,0xffa0c0),.14,1,.25);return d}});
HE('he_radio',{light:HL(0xf0d8a0,.6,0xfff0d0,.5,0xffd080,1.0,0xffb050),cam:[2.6,1.8,2.8],side:1,panel:hBig('#7a3a1a','ON AIR','“다음 사연 읽어 드릴게요”','#ffe0a0'),
  make:g=>{hb(g,.9,.5,.36,0xb0503a,1.15,.62,.35);hb(g,.9,.36,.4,0x6a4a2a,1.15,.19,.35);for(const x of[.88,1.42]){const s=meshIn(g,cylOf(.14,.14,.05,16),0x2a2a30,x,.62,.55,false);s.rotation.x=1.57}hb(g,.02,.6,.02,0xcccccc,1.45,1.1,.3).rotation.z=-.4;return drift(g,16,hNote(g),.16,1,.35)}});
HE('he_videocall',{light:HL(0x1c1438,.36,0xa890e0,.14,0x9a80ff,1.4,0xff9ac0),cam:[-2.4,2.4,2.6],side:1,panel:(c,w,h)=>{hBg(c,w,h,'#2a2440','#15151c');for(const [x,col] of[[40,'#ffb0c8'],[270,'#a0c8ff']]){hBox(c,x,40,190,220,'#4a4268',18);c.fillStyle=col;c.beginPath();c.arc(x+95,120,42,0,7);c.fill();hBox(c,x+40,170,110,80,col,30)}hT(c,'● 영상통화 2:14:36',w/2,h-48,30,'#8affa0')},
  make:g=>{const d=drift(g,18,hHeart(g,0xff6a9a),.1,1,.3);const s=[];for(let i=0;i<30;i++)s.push(glow(.035,.035,.035,0xfff2c0,(rnd(i,1)-.5)*5,2.2+rnd(i,2)*1.8,-1.4,g));return T=>{d(T);s.forEach((m,i)=>m.visible=((T*.6+rnd(i,3))%1)<.8)}}});
HE('he_sub100',{light:GOLD,cam:[-2.0,1.4,3.2],side:1,panel:hBig('#d8202a','▶ 100명!','댓글 하나하나가 반가워'),
  make:g=>{hb(g,.04,1.1,.04,0x333333,1.2,.55,.4);const ring=meshIn(g,cylOf(.34,.34,.05,22),0xfff6c0,1.2,1.35,.4,false);ring.rotation.x=1.57;meshIn(g,cylOf(.22,.22,.06,22),0x2a2a30,1.2,1.35,.41,false).rotation.x=1.57;hb(g,.14,.24,.05,0x15151c,1.2,1.35,.46);
    const a=drift(g,20,hHeart(g,0xff4a5a),.18,1,.3),b=drift(g,20,leafP(g,[0xffd23f,0xffffff,0x4ad8ff],.08,.12),.22,-1,.15);return T=>{a(T);b(T)}}});
HE('he_laptop',{light:HL(0x10203a,.34,0x80a0d0,.14,0x80a0d0,1.2,0x3a7aff),cam:[1.0,2.3,2.8],side:-1,panel:(c,w,h)=>{hBg(c,w,h,'#1a5ac8','#15151c');hT(c,':(',70,86,88,'#fff','left');hT(c,'시스템에 문제가 생겼습니다',w/2,190,30,'#fff');hT(c,'수리비 견적 60만 원',w/2,250,34,'#ffd23f')},
  make:g=>{hb(g,.9,.06,.6,0xb8bcc8,-1.5,.45,.5);const s=hb(g,.9,.62,.05,0x2a2a32,-1.5,.78,.22);s.rotation.x=-.2;glow(.8,.5,.01,0x2a5ad8,-1.5,.78,.26,g).rotation.x=-.2;hb(g,.8,.42,.5,0x6a4a2a,-1.5,.21,.45);
    const sm=[];for(let i=0;i<7;i++)sm.push(hs(g,.1,0x555560,0,0,0));return T=>sm.forEach((m,i)=>{const k=(T*.4+i/7)%1;m.position.set(-1.5+Math.sin(i+T)*.15,.9+k*1.4,.4);m.scale.setScalar(.5+k)})}});
HE('he_wage',{light:HL(0x5a5038,.42,0xd0c090,.24,0xd0b060,.8,0xffd060),cam:[-2.6,2.0,3.0],side:-1,panel:hPhone('사장님',['>이번 달 알바비요…','>석 달째예요','>사장님?','(전화를 받지 않음)']),
  make:g=>{['1월','2월','3월'].forEach((t,i)=>{canvasPlane(.5,.6,100,120,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#d82a2a';c.fillRect(0,0,w,28);hT(c,t,w/2,62,40,'#333');hT(c,'0원',w/2,100,28,'#d82a2a')},g,.75+i*.55,.34,.55-i*.08)});hb(g,.6,.36,.04,0x3a6a4a,-1.1,.19,.5,.3);hb(g,.3,.1,.02,0xf6f0e0,-1.1,.19,.54,.3)}});
HE('he_fake',{light:HL(0x200a2a,.3,0xc070d0,.12,0xa060c0,1.5,0xff40a0),cam:[2.2,3.4,2.4],side:1,panel:hPhone('친한 친구(?)',['나 급해, 100만 원만','>알았어 바로 보낼게','>…너 맞지?','(알 수 없는 사용자)']),
  make:g=>{const L=[];for(let i=0;i<18;i++){const m=hb(g,.34,.012,.17,[0x9ad07a,0xe0c86a][i%2],0,0,0);L.push(m)}const mask=hs(g,.3,0xf6f6f0,-1.3,2.0,-.4);for(const x of[-.1,.1])hs(g,.055,0x15151c,-1.3+x,2.05,-.12);hb(g,.2,.04,.04,0x15151c,-1.3,1.9,-.12);
    return T=>L.forEach((m,i)=>{const k=(T*.3+i/18)%1;m.position.set(-k*1.5+Math.sin(i*2)*.3,.3+k*2.0+Math.sin(i)*.2,.7-k);m.rotation.set(T+i,T*2,0)})}});
HE('he_comfort',{light:HL(0xf0a0a0,.55,0xffd8d0,.4,0xffa090,.9,0xffb0a0),cam:[1.4,1.5,3.4],side:-1,panel:hBig('#c8607a','꼬옥','아무 말 없이, 그냥 곁에'),
  make:g=>{const x=.66;for(const d of[-.09,.09])hb(g,.13,.55,.14,0x4a5a7a,x+d,.28,0);hb(g,.38,.6,.24,0xe8a0b0,x,.86,0);hs(g,.21,0xf0d0b0,x,1.38,0);hs(g,.23,0x5a3a2a,x,1.45,-.05);hb(g,.34,.11,.11,0xe8a0b0,x-.24,.94,.12).rotation.z=.25;hs(g,.07,0xf0d0b0,x-.42,.9,.14);return drift(g,16,hHeart(g,0xff8aaa),.09,1,.25)}});

HE('he_schol',{light:HL(0xfff0c0,.75,0xfff8e0,.75,0xffe090,.8,0xffd860),cam:[-1.6,1.6,3.8],side:1,panel:hSheet('장학금 지급 통지',[['구분','성적 우수','#1a6ac8'],['금액','100만 원','#1a8a3a'],['지급','이번 학기']],'선 정','#1a6ac8'),
  make:g=>{for(let i=0;i<5;i++)meshIn(g,cylOf(.12,.12,.045,12),0xe8c04a,1.15,.03+i*.05,.5,false);envelope(g,-1.0,.7,.4);return drift(g,28,leafP(g,[0xffd23f,0x8fd3ff,0xffffff],.08,.12),.2,-1,.15)}});

/* ---- 놓고 치우기 ---- */
const HEVG={};let hevLight=null,hevOn='';
const hevKey=()=>HEV[S.act]&&(S.scene==='home'||S.scene.startsWith('home_')||S.scene==='barracks')?S.act:'';
function hevBuild(k){
  const d=HEV[k],g=new THREE.Group(),props=new THREE.Group();g.add(props);scene.add(g);
  const tick=d.make?d.make(props):null;
  const p=canvasPlane(2.0,1.44,500,360,d.panel,g,0,0,0);p.material=p.material.clone();p.material.transparent=true;p.material.depthTest=false;p.material.fog=false;p.renderOrder=999;
  return HEVG[k]={g,p,tick,d};
}
/* 🌫 실내 장면의 바깥 배경: 납작한 한 색 대신 위는 밝고 아래는 깊어지는 번짐 */
function paintBack(){
  const o=sceneObj();if(!o||o.bg==null||!scene.background||!scene.background.isColor)return;
  const hex=scene.background.getHex();if(skyKey===hex)return;skyKey=hex;
  const p=skyGeo.attributes.position,col=skyGeo.attributes.color,base=new THREE.Color(hex),top=base.clone().lerp(new THREE.Color(0xffffff),.16),low=base.clone().multiplyScalar(.58),a=new THREE.Color();
  for(let i=0;i<p.count;i++){const y=p.getY(i)/150;
    if(y>0)a.copy(base).lerp(top,Math.min(1,y*2.2));else a.copy(base).lerp(low,Math.min(1,-y*1.5));
    col.setXYZ(i,a.r,a.g,a.b)}
  col.needsUpdate=true;
}
function hevLights(){
  setTimeout(paintBack,0);
  {const o=sceneObj();if(o&&o.lit){const L=o.lit;scene.background=new THREE.Color(L.sky);scene.fog.color.setHex(L.sky);hemi.intensity=L.hemi;hemi.color.setHex(L.hc);sun.intensity=L.sun;sun.color.setHex(L.sc)}}
  if(!hevOn)return;const L=HEV[hevOn].light;
  scene.background=new THREE.Color(L.sky);scene.fog.color.setHex(L.sky);
  hemi.intensity=L.hemi;hemi.color.setHex(L.hc);sun.intensity=L.sun;sun.color.setHex(L.sc);
  const o=sceneObj();if(o)for(const l of o.root.children)if(l.isPointLight){if(l._i0===undefined)l._i0=l.intensity;l.intensity=l._i0*Math.min(1,L.hemi*1.3)}
}
/* 학교 사건 장면(sm_*): 정해 둔 구도 그대로, 들어올 때 살짝 다가간다. 화면 넓이에 따른 물러남(view.dist)은 미리 나눠 둔다 */
let smKey='',smAt=0;
function smCamera(o){
  const now=performance.now();if(smKey!==o.key){smKey=o.key;smAt=now}
  const u=Math.min(1,(now-smAt)/4500),e=u*u*(3-2*u),f=(1.16-.16*e)/(viewHome.dist||1);
  camGoal.look.set(o.cx+o.cam.look[0],o.cam.look[1],o.cam.look[2]);
  camGoal.pos.set(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]).sub(camGoal.look).multiplyScalar(f).add(camGoal.look);
}
function updateHev(){
  {const o=sceneObj();if(o&&o.smTick)o.smTick(T)}
  const k=hevKey();
  if(k!==hevOn){
    if(hevOn){HEVG[hevOn].g.visible=false;const o=sceneObj();if(o)for(const l of o.root.children)if(l.isPointLight&&l._i0!==undefined)l.intensity=l._i0}
    hevOn=k;showScene();
  }
  if(!hevLight){hevLight=new THREE.PointLight(0xffffff,0,9);scene.add(hevLight)}
  if(!k||!me){hevLight.intensity=0;return}
  const G=HEVG[k]||hevBuild(k),m=me.g.position,d=G.d,lying=S.pose==='sleep';
  G.g.visible=true;G.g.position.set(m.x,lying?m.y-.3:0,m.z-(lying?.9:0));
  hevLight.intensity=d.light.pt;hevLight.color.setHex(d.light.pc);hevLight.position.set(m.x+d.side*.9,2.4,m.z+.6);
  /* 그림판: 카메라에서 봤을 때 주인공 옆 위에 뜬다(벽에 가리지 않게 맨 앞에 그린다) */
  const dx=camera.position.x-m.x,dz=camera.position.z-m.z,a=Math.atan2(dx,dz),rx=Math.cos(a),rz=-Math.sin(a);
  G.p.position.set(rx*d.side*1.55-Math.sin(a)*.3,(lying?1.85:2.35)+Math.sin(T*1.3)*.03,rz*d.side*1.55-Math.cos(a)*.3);
  G.p.lookAt(camera.position);
  if(G.tick)G.tick(T);
}
/* 사건마다 다른 카메라: 주인공에게서 cam 만큼 떨어져서 본다. 벽·기둥을 넘으면 그 앞에서 멈춘다 */
function hevCamera(){
  const k=hevKey();if(!k||!me)return false;
  const d=HEV[k],m=me.g.position,lying=S.pose==='sleep',o=sceneObj();
  const look=new THREE.Vector3(m.x+d.side*.45,(lying?m.y+.6:1.45),m.z-(lying?.9:0)),off=new THREE.Vector3(d.cam[0],d.cam[1],d.cam[2]);
  const len=off.length(),dir=off.clone().normalize();let k2=len;
  try{const R=CAMP.ray;R.set(look,dir);R.near=.4;R.far=len+.3;for(const x of R.intersectObjects(camSolids(o),false)){const b=new THREE.Box3().setFromObject(x.object).getSize(new THREE.Vector3());if(Math.max(b.x,b.y,b.z)>.5){k2=Math.max(2.6,x.distance-.3);break}}}catch(e){}
  camGoal.look.copy(look);camGoal.pos.copy(look).addScaledVector(dir,k2);
  return true;
}
