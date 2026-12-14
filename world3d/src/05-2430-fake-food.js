/* ===== 🥫 가짜 식품업자 장면 14개 — 지어낸 이야기 =====
 * 1: fd_repack, fd_door                    2: fd_sesame                  3: fd_rats, fd_farm
 * 1-2: fd_angel(칭찬), fd_sticker(의심)     2-3: fd_bee
 * 3-4: fd_inspect                          4: fd_factory
 * 4-5: fd_homeshop, fd_escape              5: fd_award, fd_empire
 * 다른 음지 직업과 다른 점: 겉은 밝고 착한 가게, 뒤는 더러운 공장 — 웃긴 장면이 섞인 두 얼굴.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {CAS,DARKC,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,seat,desk,drum,carton,tripod,ringlight,flashcam,reefer,streetlamp,sofa}=window.VILKIT;
  const PI=Math.PI, JOBN='가짜 식품업자';
  const J=()=>{const o=GKOUT(0xe8ece4,0x4a5248,{});o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('food scene '+name,e)}};
  const N=(k,x,z,yaw,pose,i,of,y,age,male)=>{k.o.snapSit=1;return addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:male===undefined?i%3!==2:male,age:age||(24+(i*7)%26),outfit:of||J(),job:of?of._job:JOBN,y:y})};
  /* 동네 어르신 */
  const elder=(k,x,z,yaw,pose,i,y)=>N(k,x,z,yaw,pose,i,CAS([0xc8688a,0x6a7aa8,0x8a9a5a,0xa87a4a,0x7a5a8a][i%5]),y,68+(i*3)%14,i%2===0);

  /* 글씨판: 상자 앞면이나 벽에 붙인다 */
  const tag=(k,text,x,y,z,w,h,bg,fg,ry)=>{const m=canvasPlane(w,h,Math.round(w*200),Math.round(h*200),(c,cw,ch)=>{c.fillStyle=bg||'#fff';c.fillRect(0,0,cw,ch);c.strokeStyle=fg||'#222';c.lineWidth=4;c.strokeRect(3,3,cw-6,ch-6);c.fillStyle=fg||'#222';let f=Math.round(ch*.58);c.font=`bold ${f}px 'Malgun Gothic',sans-serif`;const tw=c.measureText(text).width;if(tw>cw*.9){f=Math.floor(f*cw*.9/tw);c.font=`bold ${f}px 'Malgun Gothic',sans-serif`}c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+2)},k.root,x,y,z);if(ry&&m)m.rotation.y=ry;return m};
  const lbox=(k,x,y,z,label,bg,fg,c)=>{k.B(.9,.56,.66,c||0xc89a60,x,y+.28,z);k.B(.92,.08,.68,0x9a7440,x,y+.56,z,{ns:true});tag(k,label,x,y+.26,z+.34,.76,.3,bg,fg)};
  const bottle=(k,x,y,z,c,cap,s)=>{s=s||1;CYL(k,.09*s,.1*s,.34*s,c,x,y+.17*s,z);CYL(k,.04*s,.07*s,.12*s,c,x,y+.4*s,z);CYL(k,.045*s,.045*s,.06*s,cap||0xd8281e,x,y+.49*s,z);k.B(.14*s,.13*s,.02,0xf4f0d8,x,y+.17*s,z+.1*s,{ns:true})};
  const jar=(k,x,y,z,c,s)=>{s=s||1;CYL(k,.15*s,.15*s,.28*s,c,x,y+.14*s,z,0x1a0e00,.92);CYL(k,.12*s,.12*s,.07*s,0xc8a030,x,y+.32*s,z);k.B(.18*s,.12*s,.02,0xfff4d0,x,y+.14*s,z+.15*s,{ns:true})};
  const sack=(k,x,y,z,label)=>{k.B(.75,.9,.5,0xe8e0cc,x,y+.45,z);k.B(.5,.14,.34,0xd8d0bc,x,y+.96,z,{ns:true});tag(k,label,x,y+.45,z+.26,.6,.3,'#f4eedc','#8a3a1a')};
  const pot=(k,x,z,c,r)=>{r=r||.6;CYL(k,r*.7,r*.8,.3,0x3a3a40,x,.15,z);CYL(k,r,r*.85,.7,0x8a929c,x,.65,z);CYL(k,r*.92,r*.92,.04,c,x,1.0,z,0x1a0a00);for(let i=0;i<4;i++){const b=glow(.1,.06,.1,c,x,1.03,z,k.root);b.userData.extra=1;k.ticks.push(T=>{const q=(T*.8+i*.27)%1;b.position.set(x+Math.cos(i*1.9)*r*.55,1.0+q*.12,z+Math.sin(i*1.9)*r*.55);b.scale.setScalar(.5+q)})}};
  const puff=(k,x,y,z,c,n,s)=>{for(let i=0;i<(n||6);i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.16*(s||1),8,6),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.4,depthWrite:false}));m.userData.extra=1;k.root.add(m);k.ticks.push(T=>{const q=(T*.4+i/(n||6))%1;m.position.set(x+Math.sin(i*2.4+T)*q*.7*(s||1),y+q*1.4*(s||1),z+Math.cos(i*2.4)*q*.4);m.scale.setScalar(.6+q*1.8);m.material.opacity=.45*(1-q)})}};
  /* 쥐: 좌우로 쪼르르. food 를 주면 소시지를 물고 간다 */
  const rat=(k,x,z,len,sp,ph,food)=>{const g=grp(k.root,x,0,z),b=Bx(g);const body=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),mat(0x6a6268));body.scale.set(1.7,1,1);body.position.y=.17;g.add(body);b(.18,.16,.18,0x7a7278,.34,.2,0);for(const s of[-.08,.08]){b(.04,.11,.08,0xe89aa8,.32,.32,s);glow(.04,.04,.03,0xff3a3a,.44,.23,s,g)}b(.4,.035,.035,0xe89aa8,-.45,.12,0);if(food){const f=b(.1,.1,.42,0xc8482a,.48,.14,0);f.rotation.y=.2}g.scale.setScalar(1.45);g.traverse(o=>o.userData.extra=1);
    k.ticks.push(T=>{const a=T*sp+ph,s=Math.sin(a);g.position.x=x+s*len;g.rotation.y=Math.cos(a)>0?0:PI})};
  const roach=(k,x,y,z,ph,wall)=>{const g=grp(k.root,x,y,z),b=Bx(g);b(.2,.05,.11,0x3a1a08,0,0,0);b(.06,.04,.08,0x2a1004,.12,0,0);for(const s of[-1,1])b(.14,.01,.012,0x2a1004,.18,0,s*.05).rotation.y=s*.5;if(wall)g.rotation.x=PI/2;g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>{g.position.x=x+Math.sin(T*1.7+ph)*.6;if(wall)g.position.y=y+Math.cos(T*2.3+ph)*.25;else g.position.z=z+Math.cos(T*2.3+ph)*.3})};
  const flies=(k,x,y,z,n)=>{for(let i=0;i<n;i++){const m=glow(.06,.06,.06,0x0a0a0a,x,y,z,k.root);m.userData.extra=1;k.ticks.push(T=>m.position.set(x+Math.sin(T*(3+i%3)+i)*.6,y+Math.sin(T*5+i*2)*.25,z+Math.cos(T*(4+i%2)+i)*.4))}};
  const stain=(k,n,W0,D0)=>{for(let i=0;i<n;i++){const r=.2+(i%4)*.12;CYL(k,r,r,.012,[0x4a5a1a,0x5a3a12,0x6a5a20][i%3],((i*.7548)%1-.5)*W0,.012+(i%5)*.001,((i*.5698)%1-.5)*D0)}};
  const flowers=(k,x,z,y)=>{CYL(k,.14,.1,.24,0x2a6aa8,x,y+.12,z);for(let i=0;i<7;i++){const a=i*.9;k.B(.11,.11,.11,[0xff6a8a,0xffd040,0xff9a3a,0xf4f4f4][i%4],x+Math.cos(a)*.13,y+.36+(i%3)*.07,z+Math.sin(a)*.13,{ns:true})}};
  const coins=(k,x,y,z,R,H)=>{for(let i=0;i<Math.round(R*R*H*70);i++){const u=(i*.7548)%1,v=(i*.5698)%1,w=(i*.3819)%1,r=R*Math.sqrt(u)*(1-w*.75),a=v*PI*2;k.B(.3,.09,.18,i%4?0xf0c838:0x6ab86a,x+Math.cos(a)*r,y+w*H,z+Math.sin(a)*r,{ns:true}).rotation.y=a*3}};

  const live=(k,m,cw,ch,draw,sec)=>{let last=-1;k.ticks.push(T=>{const n=Math.floor(T/sec);if(n===last)return;const t=m&&m.material&&m.material.map,cv=t&&t.image;if(!cv||cv.width!==cw)return;last=n;const c=cv.getContext('2d');c.clearRect(0,0,cw,ch);draw(c,cw,ch,n);t.needsUpdate=true})};

  /* ============ 1: 창고 포장 알바 — 수입산에 '국내산' 스티커 ============ */
  W('fd_repack',()=>{
    const k=IN('fd_repack',12,9,5,0x8a8478,0xc8c0a8,0x6a8a5a,'tile',{pos:[2.4,4.4,8.2],look:[0,1.2,-1]},{hemi:.95,sun:.35},0x6a6458,{x:0,y:0,z:-1.15,yaw:0});const{B,zb}=k;
    desk(k,0,-.2,3,.9,0x8a6a42);
    lbox(k,-.85,.815,-.25,'수 입 산','#3a4a6a','#fff');lbox(k,.9,.815,-.25,'★ 국내산','#2a8a3a','#fff');
    CYL(k,.16,.16,.1,0xd8281e,.05,.87,.05);CYL(k,.07,.07,.12,0xf4f4f0,.05,.87,.05);for(let i=0;i<5;i++)B(.2,.012,.14,0x2a8a3a,-.3+i*.14,.82,.14,{ns:true});
    for(let i=0;i<3;i++)for(let j=0;j<2-(i===2?1:0);j++)lbox(k,-4.6+i*.95,j*.58,-2.6,'수 입 산','#3a4a6a','#fff');
    for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)lbox(k,3+i*.95,j*.58,-2.6,'★ 국내산','#2a8a3a','#fff');
    N(k,-3,.2,.5,'carry',1);
    BAN(k,'「정 직 한  식 품」 제 2 창 고',0,3.6,zb+.2,6,.8,'#f4f0e0','#2a6a3a','#2a6a3a');
    cry(k,'착! 붙이면 국산!',0,2,-1.15,{fix:1});
    k.lamp(0,3.8,1,0xfff0c0,.6,9);GFIN(k);
  });

  /* ============ 1: 방문 판매 — "어머님~ 아들처럼 생각하세요" ============ */
  W('fd_door',()=>{
    const k=OUT('fd_door',0xa8c87a,null,{pos:[2.6,4.2,8.4],look:[0,1.4,-1]},{x:-.5,y:.2,z:.1,yaw:.6},{hemi:1,sun:.75},0xbfe4ff);const{B}=k;DARK(k,0xbfe4ff);
    k.o.spots.stand={x:-.5,y:.2,z:.1,yaw:.6};
    B(8,.2,3,0xc8c0b0,0,.1,.1);
    B(4.2,3.4,2.4,0xf4e4c0,3.6,1.7,-1.8);B(4.8,.4,3,0xc85a3a,3.6,3.6,-1.8);B(1.2,2.2,.1,0x8a5a32,2.6,1.1,-.58);B(.1,.1,.06,0xf0c838,3,1.1,-.5);B(1,.8,.08,0x8ac4e8,4.6,2,-.58);
    elder(k,1.3,.1,-PI/2,'idle',1,.2);
    lbox(k,-1.8,.2,.3,'만병통치즙','#2a8a3a','#fff',0xf4e8c8);lbox(k,-2.75,.2,.2,'효도 세트','#d8281e','#fff',0xf4e8c8);
    N(k,-4.2,-.9,.7,'wave',3,null,0);
    for(const x of[-6,-3.4,-.8,6.6]){CYL(k,.16,.2,1.4,0x7a5232,x,.7,-3.4);k.M(new THREE.SphereGeometry(.85,12,10),0x4a9a4a,x,1.9,-3.4)}
    flowers(k,1.9,-.3,.2);flowers(k,4.9,-.3,.2);
    cry(k,'아들이라 생각해요~',-0.5,2.2,0.1,{fix:1});
    GFIN(k);
  });

  /* ============ 1-2: 효도 잔치 — 온 동네가 칭찬 ============ */
  W('fd_angel',()=>{
    const k=IN('fd_angel',15,11,5.4,0xd8b888,0xfff0d0,0xc86a4a,'wood',{pos:[1.6,5.6,9.8],look:[-.2,1.2,-1.4]},{hemi:.85,sun:.35},0x8a7458,{x:-4.1,y:0,z:-1,yaw:.9});const{B,zb}=k;
    desk(k,.4,-1.2,6,.9,0xc8864a);
    for(let i=0;i<5;i++){const x=-2+i*1.2;seat(k,x,-2.05,0,0x8a5a32);elder(k,x,-2.05,0,i%2?'cheers':'sit',i);
      CYL(k,.22,.18,.07,0xf4f4f0,x,.85,-1.05);CYL(k,.13,.13,.08,[0xd8682a,0x6a9a3a,0xf0c848][i%3],x,.9,-1.05);bottle(k,x+.42,.815,-1.25,0x8a5a2a,0xf0c838,.8)}
    elder(k,4.8,.2,-1.2,'clap',1);elder(k,5,-1.8,-1,'clap',2);
    N(k,-6,.8,1.1,'carry',4);
    BAN(k,'★ 착한 청년의  효도 잔치 ★',0,4,zb+.2,8,1,'#d8281e','#fff4c0','#f0c838');
    tag(k,'동네가 뽑은  착한 가게',-4.8,3,zb+.2,3,.9,'#f0c838','#5a2a0a');
    for(const x of[-6.4,6.4])flowers(k,x,zb+1,0);flowers(k,3.1,-1.2,.815);
    for(let i=0;i<18;i++)B(.16,.2,.04,[0xff6a8a,0xffd040,0x4ac8ff,0x6ad86a][i%4],-6.8+i*.8,3.1+(i%2)*.14,zb+.18,{ns:true});
    cry(k,'착한 청년이야!',-0.8,1.6,-2);cry(k,'우리 아들보다 낫네~',2.8,1.6,-2);
    k.lamp(0,4,2,0xfff0c8,.5,12);GFIN(k);
  });

  /* ============ 1-2: 그날 밤 — 유통기한 스티커 갈아 붙이기 (의심) ============ */
  W('fd_sticker',()=>{
    const k=OUT('fd_sticker',0x2a2c34,null,{pos:[2.6,4.6,8.6],look:[-.4,1.3,-1.2]},{x:0,y:0,z:-1.15,yaw:0},{hemi:.7,sun:.25},0x0a0e1e);const{B}=k;DARK(k,0x0a0e1e);
    B(14,4.2,.4,0x5a4a4a,0,2.1,-3.4);for(let i=0;i<8;i++)B(14,.04,.02,0x3a2e2e,0,.5+i*.5,-3.18,{ns:true});
    desk(k,0,-.2,3.2,.9,0x6a6a72);
    lbox(k,-.9,.815,-.25,'2025.03.01','#fff','#c8221a');lbox(k,.95,.815,-.25,'2028.03.01','#f0e040','#1a1a22');
    CYL(k,.17,.17,.1,0xf0e040,.05,.87,.05);
    reefer(k,6.6,-1,PI-.5);
    for(let i=0;i<4;i++)lbox(k,-3.3-(i%2)*.95,Math.floor(i/2)*.58,-2.4,'기한 지남','#c8221a','#fff');
    N(k,-3.2,.8,-.9,'gaze',1);
    tag(k,'★ 오늘 효도 잔치 음식 ★',-3.4,2.5,-3.16,4,1,'#fff4c0','#c8221a');
    streetlamp(k,-6.4,-2);flies(k,-3.6,1.6,-2.2,9);
    cry(k,'날짜만 바꿔~',0,2,-1.15,{fix:1});
    k.lamp(0,3,1,0xffd890,1,8);GFIN(k);
  });

  /* ============ 2: 뒷방 참기름 — 참깨는 장식 한 알 ============ */
  W('fd_sesame',()=>{
    const k=IN('fd_sesame',12,9,5,0x6a5438,0x9a8458,0x5a3a1a,'tile',{pos:[2.6,4.6,8],look:[0,1.3,-1]},{hemi:.85,sun:.25},0x2a2014,{x:-.2,y:0,z:-1.25,yaw:0});const{B,zb}=k;
    pot(k,-.2,-.25,0x8a5a0a,.62);
    for(const [x,z,l,c] of[[-3.8,-2.4,'식 용 유',0xd8b030],[-4.8,-1.2,'갈색 색소',0x6a3a1a]]){drum(k,x,z,c);tag(k,l,x,.55,z+.42,.66,.3,'#fff','#222')}
    N(k,-2.4,-1,.9,'flinch',1);CYL(k,.1,.1,.34,0x4a8a3a,-1.95,1.05,-.6);CYL(k,.03,.03,.1,0xc8ccd4,-1.95,1.27,-.6);puff(k,-1.9,1.3,-.55,0xe8c860,7,.9);
    desk(k,2.8,-1.4,2.4,.8,0x8a6a42);for(let i=0;i<6;i++)bottle(k,1.95+i*.34,.815,-1.4,0x7a4a0a,0xd8281e,1.1);tag(k,'국산 100% 참기름',2.8,2,zb+.2,2.6,.6,'#fff4c0','#8a3a0a');
    B(.8,1,.6,0x8a1a1a,3.9,.5,.6);k.M(new THREE.BoxGeometry(.6,.5,.5),0xbfe4ff,3.9,1.26,.6,0x102030,.28);B(.12,.07,.08,0xf8e8b8,3.9,1.06,.6);tag(k,'참깨 (장식용 1알)',3.9,.62,.92,1.5,.36,'#fff','#222');
    tag(k,'참깨향 100배 농축',-.2,2.6,zb+.2,2.2,.5,'#4a8a3a','#fff');
    cry(k,'에취! 향이 너무 세!',-3.4,3,-.6);
    k.lamp(0,3.6,1,0xffd890,.7,9);GFIN(k);
  });

  /* ============ 2-3: 산골 토종꿀 — 벌은 한 마리 ============ */
  W('fd_bee',()=>{
    const k=IN('fd_bee',14,10,5,0xb89060,0xe8d8a8,0x7a5a2a,'wood',{pos:[2.4,5,9.2],look:[0,1.3,-1.2]},{hemi:.95,sun:.3},0x5a4a30,{x:-2.6,y:0,z:-2.15,yaw:0});const{B,zb}=k;
    pot(k,-2.6,-1.1,0xe8a818,.66);puff(k,-2.6,1.2,-1.1,0xffffff,6,.8);
    for(let i=0;i<4;i++)sack(k,-5.9+(i%2)*.85,0,-3-Math.floor(i/2)*.7,'설 탕');
    N(k,-4.6,-.6,1.3,'carry',1);
    desk(k,2.4,.2,3.2,.9,0x8a5a32);for(let i=0;i<8;i++)jar(k,1.1+i*.37,.815,.3-(i%2)*.3,0xf0a818,1);
    tag(k,'지리산 토종꿀 100%',2.4,.5,.67,2.4,.42,'#fff4c0','#8a4a0a');
    N(k,3.8,-1,-.3,'wave',2);
    {const g=grp(k.root,1.6,2.1,.2),b=Bx(g);b(.34,.24,.24,0xf0c020,0,0,0);for(const x of[-.08,.08])b(.06,.25,.25,0x1a1408,x,0,0);b(.16,.16,.18,0x1a1408,.24,.02,0);for(const s of[-1,1])b(.2,.03,.22,0xe8f4ff,-.02,.18,s*.14).rotation.x=s*.5;CYL(k,.012,.012,1.2,0x8a8a90,1.6,1.4,.2);g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>{g.position.set(1.6+Math.sin(T*3)*.14,2.1+Math.sin(T*7)*.08,.2)})}
    BAN(k,'꿀벌 직원  1 마리  근무 중',3.4,3.6,zb+.2,5,.8,'#1a1408','#f0c020','#f0c020');
    cry(k,'벌은 한 마리!',-2.6,2,-2.15,{fix:1});
    k.lamp(0,4,2,0xffe8b0,.6,10);GFIN(k);
  });

  /* ============ 3: 쥐와의 전쟁 — "떨어진 것도 주워 담아!" ============ */
  W('fd_rats',()=>{
    const k=IN('fd_rats',15,11,5,0x5a5a3a,0x7a7a52,0x3a3a1a,'tile',{pos:[2,5.4,9.4],look:[0,.9,-1]},{hemi:.85,sun:.2},0x1a1c0e,{x:-.6,y:0,z:-.8,yaw:.45});const{B,zb}=k;
    stain(k,34,13,8);
    pot(k,-4,-2.2,0x7a8a1a,.8);puff(k,-4,1.3,-2.2,0x9ac83a,8,1);
    desk(k,3.6,-2,2.8,.9,0x6a5a42);for(let i=0;i<8;i++)CYL(k,.09,.09,.5,0xc8482a,2.55+i*.3,.91,-2+(i%2)*.14).rotation.x=PI/2;
    rat(k,.4,1.4,3.4,1.4,0,true);rat(k,-1,2.6,3,1.9,2.2);rat(k,2,-3.4,2.6,1.6,4,true);rat(k,3.6,-1.9,1,2.4,1);
    for(let i=0;i<7;i++)roach(k,-5+i*1.7,1.4+(i%3)*.8,zb+.2,i*1.3,true);for(let i=0;i<5;i++)roach(k,-3+i*1.5,.04,.2+(i%2)*1.8,i);
    flies(k,-4,1.9,-2.2,12);flies(k,3.6,1.5,-2,8);
    N(k,-3.4,.2,.9,'flinch',1);N(k,4.6,.6,-1.2,'flinch',2);N(k,1.6,-3,-.2,'carry',3);
    tag(k,'위생  제일',0,3.4,zb+.2,2.6,.8,'#e8e8c8','#2a6a3a').rotation.z=-.22;
    cry(k,'찍찍!',4.6,2,0.6);cry(k,'다 주워 담아!',-0.6,2,-0.8,{fix:1});
    k.lamp(0,4,1,0xd8ff9a,.6,10);GFIN(k);
  });

  /* ============ 3: 광고 촬영 — 가짜 초원 앞 '자연 농장' ============ */
  W('fd_farm',()=>{
    const k=OUT('fd_farm',0x8a7a62,null,{pos:[2.6,5.2,11],look:[0,1.7,-1.6]},{x:-.6,y:0,z:-1,yaw:.25},{hemi:1.05,sun:.7},0xc8c0b0);const{B}=k;DARK(k,0xa8a8b0);
    canvasPlane(7.4,3.8,740,380,(c,w,h)=>{c.fillStyle='#8ad4ff';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const [x,y] of[[110,70],[470,50],[640,100]]){c.beginPath();c.arc(x,y,30,0,PI*2);c.arc(x+34,y+4,24,0,PI*2);c.arc(x-32,y+6,20,0,PI*2);c.fill()}c.fillStyle='#ffd830';c.beginPath();c.arc(660,56,30,0,PI*2);c.fill();c.fillStyle='#6ac84a';c.beginPath();c.ellipse(180,370,330,190,0,0,PI*2);c.fill();c.fillStyle='#4aa83a';c.beginPath();c.ellipse(560,390,320,170,0,0,PI*2);c.fill();c.fillStyle='#2a6a2a';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('햇살 가득 자연 농장',w/2,150)},k.root,-.6,2,-2.8);
    for(const x of[-4.3,3.1])B(.14,4,.14,0x5a4a3a,x,2,-2.9);B(7.6,.1,.14,0x5a4a3a,-.6,3.98,-2.9);
    B(8,.06,2.4,0x5ab84a,-.6,.03,-1.4,{ns:true});
    /* 장난감 소 */
    {const g=grp(k.root,-3,0,-1.6),b=Bx(g);b(1.4,.8,.7,0xf4f4f0,0,.95,0);for(const [x,y,w] of[[-.4,1.1,.4],[.3,.85,.3]])b(w,.3,.72,0x1a1a20,x,y,0);for(const x of[-.5,.5])for(const z of[-.22,.22])b(.18,.55,.18,0x2a2a30,x,.28,z);b(.5,.5,.5,0xf4f4f0,.95,1.35,0);b(.2,.28,.4,0xe8a0a8,1.24,1.22,0);for(const s of[-.2,.2]){b(.1,.18,.08,0xc8a060,.9,1.68,s);glow(.06,.06,.02,0x111111,1.21,1.45,s,g)}}
    tag(k,'(플라스틱)',-3,.45,-1.1,.9,.24,'#fff','#c8221a');
    N(k,1.7,-1.6,.1,'wave',2);for(let i=0;i<8;i++)k.M(new THREE.SphereGeometry(.16,8,6),[0xd8281e,0xf09018,0x4a9a2a][i%3],1.3+(i%4)*.28,.2+Math.floor(i/4)*.24,-.9);
    tripod(k,-1.4,2.6,PI);tripod(k,1.6,2.8,PI);N(k,2.6,2.6,PI+.3,'idle',4,CAS(0x3a3a46));
    /* 배경 뒤의 진짜 공장 */
    B(4,2.6,2,0x6a5a52,6,1.3,-6);for(const x of[5,7]){CYL(k,.35,.42,5,0x8a4a3a,x,3.4,-6.2);puff(k,x,6,-6.2,0x4a4438,7,2.4)}
    for(const [x,z] of[[4.8,-2.6],[5.7,-2.2],[5.2,-1.4]])drum(k,x,z,0x5a7a2a);flies(k,5.2,1.6,-2,10);
    cry(k,'자, 웃어요! 유~기~농~',1.7,2,-1.6);
    GFIN(k);
  });

  /* ============ 3-4: 위생 단속! — 앞은 반짝, 문 뒤는 난장판 ============ */
  W('fd_inspect',()=>{
    const k=IN('fd_inspect',18,11,5.4,0xe8eef0,0xf8fcfc,0x4ab89a,'tile',{pos:[2.4,6,11],look:[.6,1.2,-1.4]},{hemi:1,sun:.3},0x6a7a7a,{x:-1.6,y:0,z:-.6,yaw:-PI/2+.5});const{B,zb}=k;
    /* 깨끗한 앞 주방 */
    desk(k,-5.2,-2.6,2.8,.9,0xf4f6f8);desk(k,-1.8,-2.6,2.4,.9,0xf4f6f8);for(let i=0;i<6;i++)bottle(k,-6.3+i*.44,.815,-2.6,0xf0c838,0x2a8a3a);for(let i=0;i<3;i++)CYL(k,.24,.2,.2,0xc8d0d8,-2.5+i*.7,.92,-2.6);
    for(let i=0;i<10;i++){const s=glow(.1,.1,.02,0xffffff,-7+i*.85,1.3+(i%3)*.55,-2.2,k.root);s.rotation.z=PI/4;k.ticks.push(T=>s.scale.setScalar(Math.max(0,Math.sin(T*3+i*1.7))))}
    BAN(k,'위생 등급  ★★★★★',-4,3.6,zb+.2,5,.9,'#f8fcfc','#2a8a6a','#2a8a6a');
    N(k,-3.8,-.4,PI/2-.3,'idle',1,DARKC(0x1a2a5a),0,44,true);N(k,-5.2,.6,PI/2-.5,'gaze',2,DARKC(0x1a2a5a),0,36,false);
    for(const [x,z] of[[-3.45,-.25],[-4.9,.7]]){B(.34,.44,.04,0x8a5a32,x,1.15,z,{ns:true}).rotation.y=PI/2}
    /* 칸막이와 뒷방 */
    B(.24,2.8,3.2,0xd8e4e4,2.6,1.4,zb+1.6);B(.24,2.8,1.2,0xd8e4e4,2.6,1.4,1.4);
    tag(k,'창 고 (출입 금지)',2.75,2.4,1.4,1.1,.36,'#f0e040','#1a1a22',PI/2);
    B(5.8,.02,7,0x6a6a3a,5.8,.012,-1.6,{ns:true});
    pot(k,6,-3,0x7a8a1a,.7);puff(k,6,1.2,-3,0x9ac83a,7,.9);rat(k,5.6,-.4,1.8,2,0,true);rat(k,5,1.6,1.4,2.6,2);flies(k,6,1.8,-3,10);for(let i=0;i<4;i++)drum(k,8.2,-3.6+i*.95,0x5a5a2a);
    N(k,4,-.9,-PI/2,'carry',3);
    cry(k,'위생이 생명!',-1.6,2,-0.6,{fix:1});cry(k,'(빨리 치워!)',5,2.9,-.8);
    k.lamp(-3,4,2,0xffffff,.45,12);GFIN(k);
  });

  /* ============ 4: 대형 가짜 식품 공장 ============ */
  W('fd_factory',()=>{
    const k=IN('fd_factory',26,16,8,0x6a706a,0x8a9488,0xd8a020,'tile',{pos:[3,8.4,15],look:[0,2,-2]},{hemi:.95,sun:.3},0x2a302a,{x:0,y:2.2,z:-4.4,yaw:0});const{B,zb}=k;k.o.wide=1;
    k.o.spots.stand={x:0,y:2.2,z:-4.4,yaw:0};
    B(4,.24,2.2,0x5a5a62,0,2.08,-4.4);for(const x of[-1.8,1.8])for(const z of[-5.3,-3.5])B(.18,2,.18,0x4a4a52,x,1,z);for(const x of[-1.95,-1,0,1,1.95])B(.07,.8,.07,0xd8a020,x,2.6,-3.35,{ns:true});B(4,.08,.08,0xd8a020,0,3,-3.35,{ns:true});
    /* 거대 탱크 */
    for(const [x,l,c,bg] of[[-9,'색 소',0xc8382a,'#c8382a'],[-5.2,'방부제',0x6a3a9a,'#6a3a9a'],[5.2,'조미료 폭탄',0xd89018,'#d89018'],[9,'그냥 물',0x2a7ab8,'#2a7ab8']]){CYL(k,1.5,1.5,3.8,c,x,2.3,zb+2);CYL(k,.3,1.5,.6,0x8a929c,x,4.5,zb+2);CYL(k,1.56,1.56,.14,0xc8ccd4,x,3.4,zb+2);tag(k,l,x,2.3,zb+3.55,2.2,.8,'#fff',bg);CYL(k,.14,.14,3,0x8a929c,x,6.2,zb+2)}
    /* 컨베이어 두 줄 */
    for(const [z,sp,c] of[[-1,.8,0xf0c838],[2.2,-1,0xc8382a]]){B(19,.3,1,0x3a3a42,0,.75,z);for(let i=0;i<9;i++)B(.2,.6,.7,0x5a5a62,-8.8+i*2.2,.3,z);
      for(let i=0;i<14;i++){const g=grp(k.root,0,.9,z);const gb=Bx(g);gb(.24,.42,.24,c,0,.21,0);gb(.1,.14,.1,c,0,.5,0);gb(.12,.06,.12,0xf4f4f0,0,.6,0);gb(.26,.16,.02,0xfff4d0,0,.22,.13);g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>g.position.x=((T*sp*.12+i/14)%1+1)%1*18.4-9.2)}}
    for(let i=0;i<4;i++)N(k,-7+i*4.6,-2.1,0,'act',i);for(let i=0;i<3;i++)N(k,-5+i*5,3.5,PI,'act',i+4);
    N(k,-11,3,1.4,'carry',8);N(k,11,.4,-1.4,'carry',9);
    BAN(k,'하 루 생 산  1 0 0 만 병  ·  원 가  1 0 원',0,6.4,zb+.3,13,1.3,'#1a2a1a','#c8ff6a','#d8a020');
    rat(k,9,5,3,1.2,1,true);
    cry(k,'10원짜리 3만원!',-5.2,2.4,3.6);
    k.lamp(-6,6,2,0xfff0c0,.6,14);k.lamp(6,6,2,0xfff0c0,.6,14);GFIN(k);
  });

  /* ============ 4-5: 홈쇼핑 생방송 — "저도 매일 먹어요!" ============ */
  W('fd_homeshop',()=>{
    const k=IN('fd_homeshop',17,12,6,0x4a2a5a,0xff9ac0,0xf0c838,'tile',{pos:[1.4,4.6,9.2],look:[0,1.6,-1.4]},{hemi:.95,sun:.3},0x3a1a3a,{x:-.9,y:0,z:-1.7,yaw:0});const{B,zb}=k;
    desk(k,0,-.7,4.4,.9,0xffffff);B(4.4,.6,.05,0xff6a9a,0,.45,-.24,{ns:true});tag(k,'만병통치  장수환',0,.45,-.2,3,.45,'#fff','#d8286a');
    N(k,1.1,-1.7,0,'clap',2,CAS(0xf4f4f6),0,30,false);
    for(let i=0;i<5;i++)jar(k,-1+i*.5,.815,-.6,0xc8781a,1.2);flowers(k,1.9,-.7,.815);
    canvasPlane(8,2.4,800,240,(c,w,h)=>{c.fillStyle='#d8286a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.font="bold 58px 'Malgun Gothic',sans-serif";c.fillText('먹으면 10년 젊어집니다!',w/2,100);c.font="bold 52px 'Malgun Gothic',sans-serif";c.fillStyle='#fff04a';c.fillText('매진 임박 ★ 299,000원',w/2,185)},k.root,0,3.9,zb+.2);
    {const draw=(c,w,h,n)=>{c.fillStyle='#111';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font="bold 76px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('● 주문 '+(48213+(n||0)*37%51000).toLocaleString(),w/2,h/2)};
      live(k,canvasPlane(3.4,.8,680,160,draw,k.root,5.4,2.5,zb+.3),680,160,draw,.3)}
    /* 몰래 뱉는 통 */
    CYL(k,.3,.24,.5,0x3a8a5a,-3.1,.25,-1.2);tag(k,'뱉는 통',-3.1,.28,-.86,.56,.22,'#fff','#222');puff(k,-3.1,.55,-1.2,0x9ac83a,4,.6);
    tripod(k,-3.4,3,PI-.3);tripod(k,3.4,3,PI+.3);ringlight(k,-5,1.2,2);ringlight(k,5,1.2,2);
    N(k,-5.8,-.4,1.8,'wave',5,CAS(0x2a2a32));N(k,5.2,.4,-1.9,'idle',6,CAS(0x3a3a46));
    cry(k,'저도 먹어요~',-0.9,2,-1.7,{fix:1});cry(k,'(…퉤! 웩!)',-3.6,1.6,-.4);
    k.lamp(0,4,3,0xffffff,.55,12);GFIN(k);
  });

  /* ============ 4-5: 들통 직전 — 항의는 밖에, 증거는 불 속에 ============ */
  W('fd_escape',()=>{
    const k=OUT('fd_escape',0x6a6a70,null,{pos:[3,9.4,18.4],look:[0,1.8,-1.6]},{x:-1,y:2.6,z:-4,yaw:.2},{hemi:.85,sun:.45},0x8a5a5a);const{B}=k;DARK(k,0x8a5a5a);
    k.o.spots.stand={x:-1,y:2.6,z:-4,yaw:.2};
    B(14,6,2,0xe8ece4,0,3,-6.4);for(const x of[-5,-2.5,2.5,5])for(const y of[1.4,4.4])B(1.4,1.2,.08,0x3a5a7a,x,y,-5.38);
    BAN(k,'(주) 정 직 한  식 품',0,5.4,-5.3,7,.9,'#2a6a3a','#fff','#f0c838');
    /* 2층 발코니 */
    B(6,.24,1.8,0xb8bcb0,0,2.48,-4.5);for(let i=0;i<13;i++)B(.07,.7,.07,0x4a5058,-2.9+i*.48,2.95,-3.65,{ns:true});B(6,.08,.1,0x4a5058,0,3.32,-3.65,{ns:true});
    for(const x of[-2.8,2.8])B(.3,2.4,.3,0x9a9e92,x,1.2,-3.8);
    N(k,1.4,-4.3,-.3,'clap',1,null,2.6);coins(k,-2.3,2.6,-4.6,.5,.5);
    /* 증거 태우기 */
    drum(k,6.4,-3.4,0x3a2a2a);for(let i=0;i<3;i++){const f=glow(.24,.4,.24,[0xff5a10,0xff9a20,0xffd860][i],6.4+(i-1)*.14,1.15,-3.4,k.root);f.userData.extra=1;k.ticks.push(T=>f.scale.y=.6+Math.abs(Math.sin(T*(9+i*2)+i)))}k.lamp(6.4,2,-3,0xff8a2a,1,8);puff(k,6.4,1.6,-3.4,0x2a2a2a,8,1.4);
    N(k,5,-3.2,PI/2,'carry',2);for(let i=0;i<3;i++)carton(k,8,-4.4+i*.8,1);
    /* 문 앞 경비와 항의하는 주민 */
    for(let i=0;i<13;i++)B(.1,1.3,.1,0x2a2c32,-6+i,.65,-1.6,{ns:true});B(12.2,.12,.12,0x2a2c32,0,1.25,-1.6);
    for(const x of[-3.6,3.6])N(k,x,-.7,0,'idle',x<0?3:4,DARKC(0x17171d),0,34,true);
    const signs=['환불해!','배탈 났다!','사기꾼 나와!','가짜 꿀!','속았다!'];
    for(let i=0;i<5;i++){const x=-4.6+i*2.25,z=1.8+(i%2)*1.1;elder(k,x,z,PI+(i-2)*.08,i%2?'wave':'idle',i);CYL(k,.035,.035,1.5,0x8a6a42,x+.52,1.35,z);tag(k,signs[i],x+.52,2.3,z+.05,1.5,.5,'#fff','#c8221a')}
    cry(k,'착하다더니!',-3.6,2,-0.7);cry(k,'증거 다 태워! 크크',5,2,-3.2);
    GFIN(k);
  });

  /* ============ 5: 올해의 착한 기업인상 — 하필 그때 화면에 공장이 (웅장) ============ */
  W('fd_award',()=>{
    const k=IN('fd_award',32,22,13,0x6a1a2a,0x2a1a3a,0xd8b030,'tile',{pos:[1.6,8.4,15.6],look:[0,3.6,-5]},{hemi:.9,sun:.25},0x140a1c,{x:-1.4,y:1.2,z:-5.4,yaw:.15});const{B,zb}=k;k.o.wide=1;DARK(k,0x140a1c);
    k.o.spots.stand={x:-1.4,y:1.2,z:-5.4,yaw:.15};
    B(16,1.2,6,0x8a5a2a,0,.6,-6.4);B(16.2,.12,6.2,0xd8b030,0,1.2,-6.4,{ns:true});B(3,.04,10,0xb8162a,0,.03,1.6,{ns:true});
    /* 대형 화면: 제보 영상 */
    B(12.6,5.6,.3,0xd8b030,0,6,zb+.4);
    {const draw=(c,w,h,n)=>{n=n||0;c.fillStyle='#4a5030';c.fillRect(0,0,960,400);c.fillStyle='#2e3418';c.fillRect(0,300,960,100);c.fillStyle='#8a929c';c.fillRect(90,170,230,150);c.fillStyle='#8aa81a';c.fillRect(100,170,210,26);c.fillStyle='rgba(160,200,60,.6)';for(let i=0;i<5;i++){c.beginPath();c.arc(150+i*32,140-((n*7+i*23)%80),18,0,PI*2);c.fill()}for(let i=0;i<4;i++){const x=(i*260+n*22)%1040-60,y=318+(i%2)*40;c.fillStyle='#8a8288';c.beginPath();c.ellipse(x,y,44,24,0,0,PI*2);c.fill();c.beginPath();c.arc(x+44,y-8,17,0,PI*2);c.fill();c.fillStyle='#e89aa8';c.beginPath();c.arc(x+40,y-28,8,0,PI*2);c.fill();c.fillRect(x-80,y,40,5);c.fillStyle='#c8482a';c.fillRect(x+46,y-4,34,11)}c.fillStyle='#d8181e';c.fillRect(0,0,960,66);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText((n%6<4?'● ':'○ ')+'긴급 제보 — 착한 기업의 진짜 공장',480,47);};
      live(k,canvasPlane(12,5,960,400,draw,k.root,0,6,zb+.6),960,400,draw,.17)}
    BAN(k,'★ 올 해 의  착 한  기 업 인 상 ★',0,10.4,zb+.5,15,1.5,'#d8b030','#3a1a0a','#fff4c0');
    /* 트로피 */
    B(1,1,1,0x2a1a0a,1.2,1.7,-5.2);for(const [w,h,d,y] of[[.6,.16,.6,2.28],[.16,.5,.16,2.6],[.8,.6,.8,3.14],[.95,.12,.95,3.48]])glow(w,h,d,0xf4c838,1.2,y,-5.2,k.root);
    N(k,3.4,-5.2,-.4,'flinch',1,RICH(),1.2,56,true);N(k,-4.4,-5.6,.4,'flinch',2,CAS(0xc8162a),1.2,32,false);
    /* 객석 */
    for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=(i<6?-11.6+i*1.5:4.1+(i-6)*1.5),z=-.4+r*2.2;N(k,x,z,PI+x*-.012,['clap','flinch','clap','gaze'][(i+r)%4],i+r,[RICH(),CAS(0x2a3a6a),CAS(0x8a2a4a),DARKC(0x23262e)][(i*3+r)%4],0,28+(i*5+r*7)%40)}
    for(let i=0;i<10;i++)flashcam(k,-10+i*2.2,2.2+(i%3)*.4,5.6);
    for(const x of[-13.5,13.5])for(let j=0;j<3;j++)flowers(k,x,-7+j*3,0);
    for(const x of[-7,0,7])beam(k,x,12,-5.4,0xfff0c0,.08,2.2);
    for(let i=0;i<60;i++){const m=glow(.14,.2,.02,[0xff6a8a,0xffd040,0x4ac8ff,0x6ad86a][i%4],0,0,0,k.root);m.userData.extra=1;const x=((i*.7548)%1-.5)*22,z=-8+((i*.5698)%1)*9;k.ticks.push(T=>{const q=(T*.12+i*.381)%1;m.position.set(x+Math.sin(T*2+i)*.2,11*(1-q),z);m.rotation.set(T*3+i,T*2,i)})}
    cry(k,'저거… 쥐 아니야?!',-7.1,2,-0.4);cry(k,'합성이에요!',-1.4,3.2,-5.4,{fix:1});
    k.lamp(0,9,0,0xfff0c8,.8,24);GFIN(k);
  });

  /* ============ 5: 회장님의 점심 — 자기 것은 절대 안 먹는다 (웅장) ============ */
  W('fd_empire',()=>{
    const k=IN('fd_empire',30,22,12,0xe8e0c8,0x1a3a2a,0xd8b030,'tile',{pos:[2,8.6,16.5],look:[0,2.8,-4]},{hemi:.95,sun:.3},0x0e1c14,{x:0,z:-4.6,yaw:0,h:1.72});const{B,zb}=k;k.o.wide=1;
    k.o.spots.sit={x:0,z:-4.6,yaw:0,h:1.72};k.o.spots.stand={x:3,y:1.2,z:-4.2,yaw:.1};
    B(9,1.2,4.6,0x2a5a3a,0,.6,-4.6);B(9.2,.1,4.8,0xd8b030,0,1.22,-4.6,{ns:true});
    B(1.3,.52,1.1,0x8a1a2a,0,1.46,-4.6);B(1.8,3,.3,0xd8b030,0,2.9,-5.3);B(1.4,2.4,.1,0x8a1a2a,0,2.7,-5.12,{ns:true});
    /* 회장님 밥상: 진짜 유기농 수입 */
    B(3,.12,1.1,0xf4f0e0,0,2.04,-3.55);for(const x of[-1.3,1.3])B(.14,.8,.9,0xd8b030,x,1.64,-3.55);
    CYL(k,.36,.3,.08,0xf4f4f0,0,2.14,-3.5);CYL(k,.2,.2,.14,0x8a3a1a,0,2.22,-3.5);CYL(k,.2,.16,.14,0xf4f4f0,-.75,2.17,-3.5);for(let i=0;i<6;i++)B(.12,.12,.12,[0x4a9a2a,0xd8281e,0xf09018][i%3],.6+(i%3)*.16,2.16+Math.floor(i/3)*.1,-3.5,{ns:true});
    tag(k,'회장님 전용 · 수입 유기농',0,1.82,-2.98,2.6,.3,'#fff','#2a6a3a');
    /* 황금 병 동상 */
    for(const s of[-1,1]){const x=s*8.4;B(2.6,1,2.6,0x2a1a0a,x,.5,-7);for(const [rt,rb,h,y] of[[1,1,3.4,2.7],[.45,1,.9,4.85],[.45,.45,.8,5.7],[.55,.55,.35,6.28]])CYL(k,rt,rb,h,0xf0c030,x,y,-7,0x3a2800);tag(k,'국민 장수환',x,2.8,-5.96,1.7,.6,'#8a1a2a','#fff4c0')}
    BAN(k,'◆ 국 민 건 강 그 룹 ◆',0,9.6,zb+.4,13,1.6,'#d8b030','#1a3a2a','#fff4c0');
    tag(k,'※ 회장님은 자사 제품을 드시지 않습니다',0,7.8,zb+.4,10,.8,'#fff','#c8221a');
    for(const s of[-1,1]){canvasPlane(3.4,4,340,400,(c,w,h)=>{c.fillStyle=s<0?'#8ad4ff':'#ffd8e8';c.fillRect(0,0,w,h);c.fillStyle='#1a3a2a';c.textAlign='center';c.font="bold 52px 'Malgun Gothic',sans-serif";c.fillText(s<0?'국민 1등':'효도 선물',w/2,90);c.fillText(s<0?'건강식품':'1위',w/2,160);c.font='150px serif';c.fillText(s<0?'👍':'💝',w/2,340)},k.root,s*5.4,4.6,zb+.3)}
    for(const s of[-1,1]){coins(k,s*6,0,-3.4,1.7,1.5);coins(k,s*11.6,0,.4,1.5,1.2);N(k,s*3.2,-.9,PI+s*.3,'bow',s<0?1:2);N(k,s*5.4,.4,PI+s*.5,'bow',s<0?3:4);N(k,s*7.6,1.8,PI+s*.6,'clap',s<0?5:6);N(k,s*3.6,-5.6,-s*.3,'idle',s<0?7:8,DARKC(0x17171d),1.2)}
    /* 끝없이 나가는 가짜 제품 */
    B(26,.3,1.1,0x3a3a42,0,.75,4.4);for(let i=0;i<22;i++){const g=grp(k.root,0,.9,4.4),gb=Bx(g);gb(.5,.4,.5,0xc89a60,0,.2,0);gb(.34,.18,.02,0x2a8a3a,0,.2,.26);g.traverse(o=>o.userData.extra=1);k.ticks.push(T=>g.position.x=((T*.05+i/22)%1)*25.6-12.8)}
    for(let i=0;i<9;i++)B(.24,.6,.8,0x5a5a62,-12+i*3,.3,4.4);
    cry(k,'난 안 먹어',3,3.2,-4.2,{fix:1});
    for(const x of[-6,0,6])beam(k,x,11,-4.6,0xfff0c0,.07,2);
    k.lamp(0,8,-2,0xfff0c8,.8,22);GFIN(k);
  });

  Object.assign(PLACE_N,{fd_repack:'포장 창고',fd_door:'방문 판매',fd_angel:'효도 잔치',fd_sticker:'밤의 뒷골목',fd_sesame:'뒷방 참기름집',fd_bee:'토종꿀 작업장',fd_rats:'쥐 나오는 공장',fd_farm:'가짜 농장 촬영장',fd_inspect:'위생 단속',fd_factory:'대형 가짜 식품 공장',fd_homeshop:'홈쇼핑 생방송',fd_escape:'항의받는 본사',fd_award:'착한 기업인 시상식',fd_empire:'회장님의 점심'});
})();
