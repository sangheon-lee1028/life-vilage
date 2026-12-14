/* ===== 📸 사이버 렉카(음지 직업) 장면 14개 — 허구의 이야기 =====
 * 1: wr_keyboard, wr_street                2: wr_accident                  3: wr_studio, wr_ambush
 * 1-2: wr_thumbnail, wr_bush               2-3: wr_funeral
 * 3-4: wr_delete                           4: wr_factory
 * 4-5: wr_drone, wr_apology                5: wr_trial, wr_kingdom
 * 다른 음지 직업과 다른 점: 장면마다 '생방송 표시(시청자 수)'와 '낚시 썸네일', 떠오르는 댓글이 따라다닌다.
 * 사람·채널·사건은 모두 지어낸 것.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const {CAS,DARKC,RICH,IN,OUT,grp,CYL,BAN,beam,DARK,cry,bulb,wheel,van,streetlamp,pole,vending,bins,drum,cone,clock,calendar,carton,sofa,lowtable,seat,desk,cctv,ringlight,tripod,blinds,nightwin,bed,counter,cup,snack,sedan,star,flashcam,exting,rack}=window.VILKIT;
  const PI=Math.PI, JOBN='사이버 렉카';
  /* 같은 패거리: 직업 전용 복장 */
  const J=(of)=>{const o=of||DARKC();o._job=JOBN;return o};
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('wrecker scene '+name,e)}};
  const N=(k,x,z,yaw,pose,i,of,y)=>{k.o.snapSit=1;return addNpc(k.o,x,z,yaw,{pose:pose||'idle',male:i%3!==1,age:22+(i*7)%26,outfit:of||J(),job:of&&of._job,y:y})};
  const P=(i)=>CAS([0x5a7a9a,0x9a6a5a,0x6a8a5a,0x8a6a9a,0xb89a5a,0x6a6a72][i%6]);
  const BLK=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a});
  const txt=(c,t,x,y,s,col,al)=>{c.font=`bold ${s}px 'Malgun Gothic',sans-serif`;c.textAlign=al||'center';c.textBaseline='middle';c.lineWidth=s*.16;c.strokeStyle='#0a0a0a';c.strokeText(t,x,y);c.fillStyle=col||'#fff';c.fillText(t,x,y)};

  /* ---------- 렉카 표시: 낚시 썸네일 · 생방송 · 댓글 ---------- */
  const face=(c,x,y,r,cry0)=>{c.fillStyle='#2a2028';c.beginPath();c.arc(x,y-r*.2,r*1.08,0,PI*2);c.fill();c.fillStyle='#f0c8a0';c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.fillStyle='#222';c.fillRect(x-r*.55,y-r*.2,r*.34,r*.14);c.fillRect(x+r*.22,y-r*.2,r*.34,r*.14);c.beginPath();c.ellipse(x,y+r*.45,r*.22,r*.3,0,0,PI*2);c.fill();if(cry0!==false){c.fillStyle='#5ac8ff';c.fillRect(x-r*.48,y,r*.14,r*.8);c.fillRect(x+r*.34,y,r*.14,r*.8)}};
  const TH=['충격 단독!!','눈물의 진실?','결국…터졌다','숨겨둔 정체','끝났습니다','직접 봤다','소름 돋는 과거','해명해!'];
  const thumbDraw=(i)=>(c,w,h)=>{c.fillStyle=['#f4d020','#e8202a','#14141a','#8a2ac8'][i%4];c.fillRect(0,0,w,h);c.fillStyle='#4a4a58';c.fillRect(w*.05,h*.06,w*.9,h*.62);face(c,w*(i%2?.68:.32),h*.38,h*.2);
    c.strokeStyle='#ff1010';c.lineWidth=h*.035;c.beginPath();c.arc(w*(i%2?.68:.32),h*.38,h*.29,0,PI*2);c.stroke();const d=i%2?1:-1,ax=w*(i%2?.2:.8),tx=w*(i%2?.45:.55);c.beginPath();c.moveTo(ax,h*.16);c.lineTo(tx,h*.34);c.lineTo(tx-d*h*.1,h*.25);c.moveTo(tx,h*.34);c.lineTo(tx-d*h*.13,h*.37);c.stroke();txt(c,TH[i%TH.length],w/2,h*.83,h*.21,['#e8202a','#fff','#ffe020','#fff'][i%4])};
  const thumb=(k,x,y,z,w,i,ry)=>{const h=w*.62,g=grp(k.root,x,y,z);g.rotation.y=ry||0;Bx(g)(w+.1,h+.1,.06,0x14141a,0,0,0);canvasPlane(w,h,240,150,thumbDraw(i),g,0,0,.04);return g};
  /* 주기적으로 다시 그리는 판 */
  const liveDraw=(k,m,cw,ch,draw,sec)=>{let last=-1;k.ticks.push(T=>{const n=Math.floor(T/sec);if(n===last)return;const t=m&&m.material&&m.material.map,cv=t&&t.image;if(!cv||cv.width!==cw)return;last=n;const c=cv.getContext('2d');c.clearRect(0,0,cw,ch);draw(c,cw,ch,n);t.needsUpdate=true})};
  /* 생방송 표시: 시청자 수가 계속 오른다 */
  const live=(k,x,y,z,w,base,ry)=>{const h=w*.3;const d=(c,cw,ch,n)=>{c.fillStyle='#101016';c.fillRect(0,0,cw,ch);c.fillStyle='#e8202a';c.fillRect(8,10,cw*.34,ch-20);txt(c,'● LIVE',8+cw*.17,ch/2,ch*.28);txt(c,(base+((n||0)%97)*(Math.ceil(base/900)+3)).toLocaleString('en-US')+'명',cw*.69,ch/2,ch*.3,'#ffe040')};
    const m=canvasPlane(w,h,300,90,(c,cw,ch)=>d(c,cw,ch,0),k.root,x,y,z,ry);liveDraw(k,m,300,90,d,.5);return m};
  /* 떠오르는 시청자 댓글 */
  const CM=['ㅋㅋㅋ 꿀잼','더 파 봐!','해명해!','실화냐','다음 편 언제','이건 못 참지','구독 눌렀다','끝까지 가자','소문 진짜?','또 울어?'];
  const comments=(k,cx,cz,rx,y0,rise,n,s)=>{for(let i=0;i<n;i++){const t=CM[(i*3)%CM.length],w=(t.length*.2+.4)*(s||1),h=.4*(s||1);const m=canvasPlane(w,h,Math.round(w/(s||1)*100),40,(c,cw,ch)=>{c.fillStyle='rgba(16,16,22,.88)';c.fillRect(0,0,cw,ch);c.fillStyle=['#ff5a8a','#5ac8ff','#ffd040','#7cf090'][i%4];c.fillRect(6,8,24,24);c.fillStyle='#fff';c.font="bold 19px 'Malgun Gothic',sans-serif";c.textBaseline='middle';c.fillText(t,36,ch/2+1)},k.root,cx,y0,cz);
    const x=cx+((i*.7548)%1-.5)*rx*2,z=cz+((i*.5698)%1-.5)*1.2;k.ticks.push(T=>{const q=(T*.11+i/n)%1;m.position.set(x+Math.sin(T+i)*.15,y0+q*rise,z);m.material.opacity=q<.12?q/.12:q>.8?(1-q)/.2:1})}};
  const banner=(k,text,x,y,z,w,h)=>BAN(k,text,x,y,z,w,h,'#e8202a','#ffe040','#14141a');
  /* ---------- 소품 ---------- */
  const mon=(k,x,y,z,yaw,w,i)=>{const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;const h=w*.62;b(w+.06,h+.06,.05,0x14141a,0,0,0);b(.07,.16,.05,0x22252a,0,-h/2-.08,-.02,{ns:true});b(.24,.03,.18,0x22252a,0,-h/2-.16,0,{ns:true});canvasPlane(w,h,240,150,thumbDraw(i),g,0,0,.032);return g};
  const camOn=(k,x,z,yaw)=>{tripod(k,x,z,yaw);const r=glow(.07,.07,.07,0xff2a2a,x,1.6,z,k.root);k.ticks.push(T=>r.visible=(T*1.5+x)%1<.6)};
  const bush=(k,x,z,s)=>{for(let i=0;i<9;i++){const m=k.M(new THREE.SphereGeometry(.34*s*(1-(i%3)*.12),10,8),i%2?0x2a6a34:0x357a3a,x+((i%3)-1)*.42*s,.24*s+Math.floor(i/3)*.14*s,z+((i*7)%3-1)*.16*s);m.scale.y=.85}};
  const paper=(k,x,z,n,r)=>{for(let i=0;i<n;i++)k.B(.3,.012,.22,i%5?0xf4f4f0:0xf4d020,x+((i*.7548)%1-.5)*r*2,.02+(i%3)*.004,z+((i*.5698)%1-.5)*r*2,{ns:true}).rotation.y=i*2.1};
  const trash=(k,x,z,n)=>{for(let i=0;i<n;i++){const xx=x+((i*.7548)%1-.5)*1.4,zz=z+((i*.5698)%1-.5)*.9;CYL(k,.11,.08,.18,i%3?0xe83a2a:0xf4f4f0,xx,.09,zz)}};
  const car0=(k,x,z,yaw,c)=>sedan(k,x,z,yaw,c);
  const ambulance=(k,x,z,yaw)=>{const g=van(k,x,z,yaw,0xf4f4f8),b=Bx(g);for(const s of[-1,1]){b(3.3,.22,.03,0xe8202a,-.55,1.25,s*.99,{ns:true});b(.5,.16,.03,0xe8202a,-.9,1.78,s*.99,{ns:true});b(.16,.5,.03,0xe8202a,-.9,1.78,s*.99,{ns:true})}
    for(const [dz,c,o] of[[-.4,0xff2a2a,0],[.4,0x2a6aff,.5]]){const l=glow(.4,.18,.3,c,1.4,2.36,dz,g);k.ticks.push(T=>l.visible=((T*2+o)%1)<.55)}return g};
  const drone=(k,x,y,z,r,sp,ph)=>{const g=grp(k.root,x,y,z),b=Bx(g);b(.46,.18,.34,0x1c1e26,0,0,0);b(.14,.14,.12,0x3a3d44,0,-.14,.16);glow(.06,.06,.02,0xff2a2a,0,-.14,.23,g);const rot=[];for(const [a,c] of[[-1,-1],[1,-1],[-1,1],[1,1]]){b(.5,.04,.05,0x3a3d44,a*.3,.04,c*.24,{ns:true}).rotation.y=-a*c*.6;const p=grp(g,a*.52,.13,c*.38);Bx(p)(.46,.015,.05,0x8a929c,0,0,0);rot.push(p)}g.traverse(o=>o.userData.extra=1);
    k.ticks.push(T=>{rot.forEach((p,i)=>p.rotation.y=T*30+i);g.position.set(x+Math.sin(T*sp+ph)*r,y+Math.sin(T*2+ph)*.12,z+Math.cos(T*sp+ph)*r*.4)})};
  const poster=(k,x,y,z,i,ry)=>{const g=grp(k.root,x,y,z);g.rotation.y=ry||0;canvasPlane(1.2,1.6,120,160,(c,w,h)=>{c.fillStyle='#f4eee0';c.fillRect(0,0,w,h);c.fillStyle=['#5a7aa0','#a06a7a','#6a8a5a','#a08a4a'][i%4];c.fillRect(8,8,w-16,h*.62);face(c,w/2,h*.34,30,false);txt(c,'○○○',w/2,h*.82,22,'#fff');c.strokeStyle='#e8101a';c.lineWidth=12;c.beginPath();c.moveTo(14,14);c.lineTo(w-14,h*.66);c.moveTo(w-14,14);c.lineTo(14,h*.66);c.stroke()},g,0,0,.01)};

  /* ============ 1: 새벽 방구석 — 악플 알바 (평범해 보이지만 역겨운 시작) ============ */
  W('wr_keyboard',()=>{
    const k=IN('wr_keyboard',10,8,4.4,0x4a4048,0x55506a,0x2a2430,'wood',{pos:[3.4,4.2,7],look:[-.3,1.2,-1.2]},{hemi:.55,sun:.1},0x0a0810,{x:-.3,z:-1.2,yaw:0,h:.52});const{B,zb}=k;DARK(k,0x08060e);
    k.o.spots.stand={x:1.6,y:0,z:.8,yaw:-.4};
    seat(k,-.3,-1.2,0,0x8a2a3a);desk(k,-.3,-.3,2.6,.9,0x2a2a32);
    mon(k,-1.15,1.14,-.1,PI+.3,.7,1);mon(k,.6,1.14,-.1,PI-.3,.7,5);B(.6,.03,.2,0x14141a,-.3,.83,-.55,{ns:true});snack(k,-1.45,.815,-.45);cup(k,.2,.815,-.55,0x2a6ae8);
    glow(2.5,.04,.04,0xff3a8a,-.3,.73,.14,k.root);
    screen0(k,.4,2.7,zb+.2);
    trash(k,1.6,-1.9,14);trash(k,-2.6,.4,10);bed(k,3.6,-2.2);carton(k,-4.2,zb+.8,3);rack(k,-4,.8);
    nightwin(k,-2.8,2.6,zb+.16,1.4,1.1);clock(k,3.4,3.4,zb+.2,4,10);paper(k,0,1.4,14,1.6);
    k.lamp(-.3,1.8,-.4,0x9a6aff,.9,6);k.lamp(2,3,1,0xff6aa0,.3,7);GFIN(k);
  });
  function screen0(k,x,y,z){canvasPlane(3.2,1.7,320,170,(c,w,h)=>{c.fillStyle='#f4f4f8';c.fillRect(0,0,w,h);c.fillStyle='#8a2ac8';c.fillRect(0,0,w,34);txt(c,'댓글 알바 · 건당 300원',w/2,18,18);c.fillStyle='#2a2a30';c.font="15px 'Malgun Gothic',sans-serif";c.textAlign='left';['└ 진짜 별로네','└ 이럴 줄 알았다','└ 해명 안 함?','└ 실망이다 실망','└ 다들 퍼 날라'].forEach((t,i)=>{c.fillStyle='#2a2a30';c.fillText(t,16,56+i*22);c.fillStyle='#e8202a';c.fillText('▲ '+(321+i*187),w-80,56+i*22)})},k.root,x,y,z)}

  /* ============ 1: 길거리 — 남의 싸움 몰래 찍기 ============ */
  W('wr_street',()=>{
    const k=OUT('wr_street',0x8a8a92,null,{pos:[4.6,4.4,9.6],look:[-.2,1.3,-1.4]},{x:2.4,y:0,z:.6,yaw:-PI/2-.45},{hemi:1,sun:.6},0x9ac8f0);const{B}=k;
    B(30,.04,3,0x55555c,0,.03,3.8,{ns:true});
    for(const [x,c,n] of[[-7,0xd8a878,'○○분식'],[-1,0x8ab0c8,'꽃집 봄날'],[5,0xc89a9a,'○○약국']]){B(5.6,4,1,c,x,2,-5);B(3.4,2,.04,0x34607c,x,1.2,-4.48,{ns:true});BAN(k,n,x,3.2,-4.44,3.6,.6,'#3a2a2a','#fff','#f4f4f4')}
    N(k,-2.2,-1.4,PI/2,'punch',0,P(1));N(k,-.7,-1.4,-PI/2,'flinch',1,P(3));
    cry(k,'그만 좀 해!',-.7,2.6,-1.4);
    vending(k,3.2,-2,0xc8302a);bins(k,-6,-3.6);streetlamp(k,-5,1.4);pole(k,7.4,-3);cone(k,-4,2);
    N(k,-5,-1,1.3,'gaze',2,P(4));N(k,-3.6,-2.4,.6,'gaze',4,P(0));N(k,5.4,1.6,-1.8,'walk',5,P(2));
    thumb(k,4.6,3,-1.4,1.9,6,-.5);live(k,2.2,2.9,.4,1.5,7,-.45);GFIN(k);
  });

  /* ============ 1-2: 편집방 — 빨간 동그라미 썸네일 ============ */
  W('wr_thumbnail',()=>{
    const k=IN('wr_thumbnail',11,9,4.6,0x3a3440,0x4a4458,0xff3a5a,'wood',{pos:[4,4.4,7.8],look:[-.3,1.4,-1.4]},{hemi:.75,sun:.18},0x14101a,{x:-.4,z:-.8,yaw:PI,h:.52});const{B,zb}=k;
    k.o.spots.sit={x:-.4,z:-.8,yaw:PI,h:.52};k.o.spots.stand={x:1.8,y:0,z:1,yaw:-.6};
    seat(k,-.4,-.8,PI,0x8a2ac8);desk(k,-.4,-1.7,3,.9,0x2a2a32);mon(k,-.4,1.3,-1.95,0,1.3,0);mon(k,-1.7,1.14,-1.8,.45,.7,2);mon(k,.9,1.14,-1.8,-.45,.7,3);B(.7,.03,.22,0x14141a,-.4,.83,-1.45,{ns:true});cup(k,.5,.815,-1.4);snack(k,-1.6,.815,-1.4);
    for(let i=0;i<10;i++)thumb(k,-3.6+(i%5)*1.8,2.5+Math.floor(i/5)*1.05,zb+.22,1.5,i);
    ringlight(k,-4.2,-1.4,1.5);camOn(k,3.6,-2.4,-.7);carton(k,-4.6,1.4,2);trash(k,2.4,-.4,8);paper(k,-.6,1.4,16,1.8);
    N(k,2.4,-2.2,-.6,'gaze',3,J(DARKC(0x2a1a3a)));
    cry(k,'울상인 얼굴로 바꿔!',2.6,2.3,-2);
    k.lamp(-.4,3.4,0,0xfff0f8,.8,10);k.lamp(-.4,1.6,-1.4,0xff6a8a,.5,5);GFIN(k);
  });

  /* ============ 1-2: 연예인 집 앞 덤불 잠복 ============ */
  W('wr_bush',()=>{
    const k=OUT('wr_bush',0x3a5a3a,null,{pos:[7,4.8,10.4],look:[-.4,1.4,-1.4]},{x:1.8,y:0,z:1,yaw:PI+.7},{hemi:.55,sun:.18},0x0a0e1c);const{B}=k;DARK(k,0x0a0e1c);
    B(24,.04,2.6,0x55555c,0,.03,-1.6,{ns:true});
    B(7,4.2,2,0xd8d0c0,-3,2.1,-6);B(7.4,.4,2.4,0x6a3a3a,-3,4.3,-6);glow(1.6,1.3,.05,0xffd890,-4.6,2.8,-4.96,k.root);B(.06,1.3,.06,0x5a4a3a,-4.6,2.8,-4.92,{ns:true});B(1.3,2.4,.05,0x4a2a1a,-1.6,1.2,-4.96);
    for(let i=0;i<16;i++)B(.1,1.3,.08,0x2a2a30,-9+i*.8,.65,-3.6,{ns:true});B(12.4,.08,.1,0x2a2a30,-3,1.2,-3.6,{ns:true});
    star(k,1,-2.4,-1.6,1.3,'walk');
    cry(k,'또 따라왔나?',-3,2.7,-1.8);
    bush(k,1.5,.1,1.5);bush(k,3.6,.3,1.2);bush(k,-1.2,2.2,1);bush(k,5.6,-3,1.3);bush(k,-7,.8,1.2);
    N(k,4,1.6,PI+.9,'film',3,J(DARKC(0x1c2a1c)));
    car0(k,6.6,-3.4,.2,0x14141a);streetlamp(k,-7.6,-2.6);trash(k,3,2,9);
    for(let i=0;i<3;i++)flashcam(k,2.2+i*.7,1.6,.6);
    live(k,4.6,3,-.4,1.7,86,.3);thumb(k,1,3.6,-4,2,3);
    k.lamp(-3,3,-3,0xffd8a0,.9,9);k.lamp(3,3,3,0x6a8aff,.6,9);GFIN(k);
  });

  /* ============ 2: 사고 현장 — 구급대보다 먼저 들이대기 ============ */
  W('wr_accident',()=>{
    const k=OUT('wr_accident',0x34363c,null,{pos:[4.4,5.6,11.8],look:[-.6,1.4,-1.6]},{x:1,y:0,z:.6,yaw:PI+.85},{hemi:.6,sun:.2},0x0c1020);const{B}=k;DARK(k,0x0c1020);
    for(let i=0;i<9;i++)B(1.4,.02,.16,0xf4f0d8,-14+i*3.5,.03,-.6,{ns:true});
    const c=car0(k,-4.2,-2.6,.5,0x2a5ac8);c.rotation.z=.07;smoke0(k,-2.6,1.2,-3.4);ambulance(k,4.6,-4,.12);
    for(let i=0;i<14;i++)B(.16,.04,.1,0xbfe8ff,-3+((i*.7548)%1)*3,.03,-2+((i*.5698)%1)*2,{ns:true}).rotation.y=i;
    cone(k,-1.4,-.4);cone(k,-5.8,-.4);cone(k,2,-1.6);
    N(k,-1.6,-1.8,-.3,'sad',1,P(3));
    N(k,.5,-2.2,-.5,'flinch',0,GKOUT(0xf4a020,0x2a2a32,{jacket:0xf4a020,cap:0xf4f4f6}));N(k,2.2,-2.6,-.7,'carry',2,GKOUT(0xf4a020,0x2a2a32,{jacket:0xf4a020,cap:0xf4f4f6}));
    B(.7,.5,.4,0xe8202a,1.6,.25,-1.2);B(.3,.08,.02,0xffffff,1.6,.28,-.99,{ns:true});
    cry(k,'찍지 마세요!',2.8,3.5,-2.6);
    N(k,3.4,.8,PI+1.2,'film',3,J(DARKC(0x2a1a3a)));camOn(k,-.4,1.8,PI+.3);
    live(k,3.8,2.9,1,1.8,1240,.25);comments(k,-4,.4,1.6,1,3,6);thumb(k,-6.6,3.4,-4.4,2.4,0,.3);
    streetlamp(k,-7.6,-4);for(let i=0;i<8;i++)B(2.6,2+((i*7)%4),1,0x141420,-14+i*4,(2+((i*7)%4))/2,-12);
    k.lamp(0,3,0,0xffe8d0,.8,10);k.lamp(4.6,3.4,-2,0xff4a4a,.7,9);GFIN(k);
  });
  function smoke0(k,x,y,z){for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),new THREE.MeshBasicMaterial({color:0x55555c,transparent:true,opacity:.5,depthWrite:false}));m.userData.extra=1;k.root.add(m);k.ticks.push(T=>{const q=(T*.25+i/5)%1;m.position.set(x+q*.6,y+q*2.6,z);m.scale.setScalar(.5+q*1.6);m.material.opacity=.55*(1-q)})}}

  /* ============ 2-3: 장례식장 앞 — 우는 가족을 몰래 찍기 ============ */
  W('wr_funeral',()=>{
    const k=OUT('wr_funeral',0x6a6a70,null,{pos:[5.4,4.8,10.6],look:[-.6,1.4,-1.8]},{x:2.2,y:0,z:.2,yaw:PI+1},{hemi:.7,sun:.2},0x5a606c);const{B}=k;DARK(k,0x5a606c);
    B(11,4.4,1,0xc8c4bc,-2.4,2.2,-6);B(11.4,.4,1.4,0x3a3a42,-2.4,4.5,-6);BAN(k,'○○ 장례식장',-2.4,3.6,-5.44,4.4,.7,'#14141a','#f4f4f0','#8a8a8a');
    B(2.6,2.6,.06,0x1c2830,-2.4,1.3,-5.46,{ns:true});B(.08,2.6,.08,0x8a929c,-2.4,1.3,-5.42,{ns:true});
    for(const x of[-5.6,.8]){B(.5,.16,.5,0x3a3a42,x,.08,-4.8,{ns:true});CYL(k,.05,.05,1.3,0x3a6a3a,x,.8,-4.8);for(let i=0;i<10;i++){const a=i*PI/5;CYL(k,.16,.16,.06,0xf4f4f0,x+Math.cos(a)*.42,1.75+Math.sin(a)*.42,-4.8).rotation.x=PI/2}B(.14,.8,.02,0x14141a,x+.1,1.05,-4.74,{ns:true})}
    N(k,-3.2,-2.4,.9,'sad',1,BLK());N(k,-2,-2.8,.6,'sad',2,BLK());N(k,-4.4,-2.8,1,'sad',3,BLK());N(k,-.6,-1.8,1.2,'flinch',0,BLK());
    cry(k,'오늘만은…',-1.6,3,-2.4);
    B(.7,3,.7,0xa8a49c,1.6,1.5,-.9);bush(k,3.8,-1.6,1.1);bush(k,-7.4,-2,1.3);
    N(k,3.6,1.4,PI+.9,'film',4,J(DARKC(0x23262e)));
    car0(k,5.6,-4,.1,0x14141a);car0(k,-7.4,2.6,-.2,0x55585f);pole(k,7.6,-5);
    live(k,3.4,3,.6,1.8,5830,.3);comments(k,5.8,-1,1.2,1.8,2.6,5);
    k.lamp(-2.4,2.6,-4,0xfff0d8,.6,8);GFIN(k);
  });

  /* ============ 3: 첫 폭로 방송 — 내가 곧 정의 ============ */
  W('wr_studio',()=>{
    const k=IN('wr_studio',13,10,5,0x1c1822,0x2a1a3a,0xff3a5a,'wood',{pos:[3.4,4.4,8.8],look:[-.2,1.5,-1.8]},{hemi:.65,sun:.14},0x0a060e,{x:0,z:-2,yaw:0,h:.52});const{B,zb}=k;DARK(k,0x0a060e);
    k.o.spots.stand={x:2.6,y:0,z:-.6,yaw:-.3};
    seat(k,0,-2,0,0xc8162a);desk(k,0,-1.1,2.8,.9,0x14141a);B(2.82,.5,.05,0x8a2ac8,0,.5,-.62,{ns:true});canvasPlane(1.8,.4,180,40,(c,w,h)=>{txt(c,'진실의 입 TV',w/2,h/2,28,'#ffe040')},k.root,0,.5,-.58);
    CYL(k,.03,.03,.4,0x8a929c,-.5,1.02,-.95);B(.14,.24,.14,0x22252a,-.5,1.28,-.95);mon(k,.95,1.1,-.9,PI-.5,.6,4);cup(k,-1.1,.815,-.9,0xff3a5a);
    banner(k,'단 독 폭 로',0,4.1,zb+.2,5,.9);for(let i=0;i<6;i++)poster(k,(i<3?-5.4:3)+(i%3)*1.2,2.2,zb+.22,i);
    string0(k,-5.4,2.6,-3,2,zb+.28);string0(k,3,2,5.4,2.7,zb+.28);
    ringlight(k,-2.4,.4,1.7);ringlight(k,2.4,.6,1.7);camOn(k,-.9,1.4,PI);
    N(k,-3.4,-.6,.9,'film',3,J(DARKC(0x23262e)));N(k,4.2,-2,-1,'gaze',5,J(DARKC(0x2a1a3a)));
    live(k,-2.4,3,-2,1.9,18400);comments(k,3,-1.4,1.4,1.5,2.8,7);
    k.lamp(0,3.4,.4,0xfff0ff,.9,10);k.lamp(-4,2.6,-3,0xff3a8a,.6,7);k.lamp(4,2.6,-3,0x8a4aff,.6,7);GFIN(k);
  });
  function string0(k,x1,y1,x2,y2,z){const dx=x2-x1,dy=y2-y1;k.B(Math.hypot(dx,dy),.025,.01,0xc81a2a,(x1+x2)/2,(y1+y2)/2,z,{ns:true}).rotation.z=Math.atan2(dy,dx)}

  /* ============ 3: 가게 앞까지 쫓아가 마이크 들이밀기 ============ */
  W('wr_ambush',()=>{
    const k=OUT('wr_ambush',0x9a949a,null,{pos:[3,5.2,11],look:[-.4,1.3,-1.4]},{x:.8,y:0,z:-.6,yaw:-PI/2-.25},{hemi:1,sun:.5},0x8ab0d8);const{B}=k;
    B(9,4.4,1,0xd8b48a,-1,2.2,-5.4);B(3.6,2.4,.05,0x34607c,-2.8,1.4,-4.87,{ns:true});B(1.5,2.6,.05,0x6a3a2a,1.4,1.3,-4.87);BAN(k,'○○네 작은 빵집',-1,3.6,-4.85,4.6,.7,'#5a3a2a','#fff','#f4d878');
    for(let i=0;i<5;i++)B(.9,.1,.9,i%2?0xf4f4f0:0xc8302a,-4.6+i*.9,2.8,-4.5,{ns:true}).rotation.x=.3;
    N(k,-.8,-.8,PI/2-.2,'flinch',1,GKOUT(0xf4ead8,0x6a5a4a,{jacket:0xf4ead8}));
    B(.3,.02,.02,0x14141a,.1,1.2,-.62,{ns:true});
    N(k,2.9,.8,PI+1,'film',3,J(DARKC(0x2a1a3a)));N(k,-2.2,1,PI-.5,'film',5,J(DARKC(0x23262e)));N(k,1.4,-2.2,-1.1,'film',6,J(DARKC(0x1c1c24)));
    camOn(k,-.6,2.4,PI);ringlight(k,3.8,-2.2,1.7);
    N(k,-4,-2.6,1,'sad',4,P(0));N(k,4.6,1.4,-1.9,'gaze',2,P(2));N(k,-5,.6,1.5,'gaze',7,P(4));
    cry(k,'아니라니까요…',-0.8,2,-0.8,{tail:1});cry(k,'해명! 해명! 해명!',2.9,2,0.8,{tail:-1});
    paper(k,-1,.8,22,2.4);thumb(k,4.6,3.2,-4.4,2.4,7,-.3);live(k,-5.4,3,-2,1.9,42100,.3);comments(k,3.6,-2,1.4,1.2,2.8,6);
    bins(k,3.6,-4.4);streetlamp(k,-7,1);pole(k,7,-4);GFIN(k);
  });

  /* ============ 3-4: 노래방 뒷거래 — "영상 내려 주세요" ============ */
  W('wr_delete',()=>{
    const k=IN('wr_delete',13,10,4.8,0x2a1420,0x3a1a3a,0xd83a8a,'tile',{pos:[3.6,4.4,8.4],look:[-.4,1.3,-1.6]},{hemi:.55,sun:.12},0x0a040c,{x:-1.6,z:-2.2,yaw:.5,h:.52});const{B,zb}=k;DARK(k,0x0a040c);
    k.o.spots.stand={x:2.6,y:0,z:.6,yaw:-.6};
    {const g=grp(k.root,-1.6,0,-2.2);g.rotation.y=.5;const b=Bx(g);b(2.4,.3,.9,0x8a1a4a,0,.37,-.05);b(2.4,.9,.24,0x6a0a3a,0,.9,-.58);for(const s of[-1.3,1.3])b(.24,.7,.9,0x6a0a3a,s,.57,-.05);for(const s of[-1,1])b(.1,.22,.1,0x14141a,s,.11,.2,{ns:true})}
    lowtable(k,-.6,-.6);money0(k,-.9,.6,-.6);phone0(k,-.2,.6,-.55);
    screen1(k,.8,2.8,zb+.2);
    for(const x of[-5,5]){B(.9,1.8,.6,0x14141a,x,.9,zb+.6);for(const y of[.6,1.3])CYL(k,.26,.26,.05,0x55585f,x,y,zb+.92).rotation.x=PI/2}
    star(k,2,.9,-1,-2,'kneel');N(k,2,-.2,-2,'sad',3,CAS(0x3a3a46));
    cry(k,'영상 내려 주세요',2,2,-0.2);cry(k,'얼마 줄 건데?',-4.2,2,0.2);
    N(k,-4.2,.2,1.4,'film',5,J(DARKC(0x23262e)));N(k,4.4,-2.6,-1,'idle',6,J(DARKC()));
    CYL(k,.02,.02,1,0x8a929c,-.6,4.3,-1.2);{const g=k.M(new THREE.SphereGeometry(.34,12,8),0xc8d8ff,-.6,3.7,-1.2,0x3a4a7a);k.ticks.push(T=>g.rotation.y=T)}
    live(k,-4,3.4,zb+.4,1.8,900);
    k.lamp(-1.6,3,-1,0xff3a9a,.9,8);k.lamp(2,3,0,0x5a6aff,.7,8);k.lamp(0,3.4,2,0xfff0e0,.35,8);GFIN(k);
  });
  function money0(k,x,y,z){for(let i=0;i<8;i++)k.B(.2,.04,.11,i%3?0x6aa86a:0xd8b84a,x+(i%2)*.14,y+Math.floor(i/2)*.042,z,{ns:true})}
  function phone0(k,x,y,z){k.B(.18,.03,.3,0x0e0e14,x,y,z,{ns:true});glow(.14,.006,.24,0xff5a7a,x,y+.022,z,k.root)}
  function screen1(k,x,y,z){canvasPlane(3,1.8,300,180,(c,w,h)=>{c.fillStyle='#14141c';c.fillRect(0,0,w,h);c.fillStyle='#2a2a38';c.fillRect(20,20,w-40,100);face(c,w/2,66,30);txt(c,'미공개 영상 2탄',w/2,140,22,'#ffe040');txt(c,'오늘 밤 12시 공개 예정',w/2,165,15,'#ff8aa8')},k.root,x,y,z)}

  /* ============ 4: 가짜뉴스 공장 — 찍어 내는 편집실 ============ */
  W('wr_factory',()=>{
    const k=IN('wr_factory',21,14,7,0x3a3a46,0x4a3a5a,0xff3a5a,'tile',{pos:[5.4,7,12.6],look:[-.6,1.6,-2]},{hemi:.8,sun:.22},0x100a16,{x:-5.2,y:.4,z:-.4,yaw:PI/2-.3});const{B,zb}=k;
    k.o.spots.stand={x:-5.2,y:.4,z:-.4,yaw:PI/2-.3};B(2.4,.4,2.4,0x2a1a3a,-5.2,.2,-.4);
    let n=0;for(const z of[-3.8,-1.2,1.4])for(const x of[-1.6,1,3.6,6.2]){seat(k,x,z,0,0x3a2a4a);desk(k,x,z+.85,1.6,.7,0x2a2a32);mon(k,x-.42,1.1,z+.95,PI,.55,n);B(.4,.03,.16,0x14141a,x+.15,.83,z+.7,{ns:true});N(k,x,z,0,'study',n,n%3===0?J(DARKC(0x2a1a3a)):P(n));n++}
    for(let r=0;r<3;r++)for(let i=0;i<9;i++)thumb(k,-7.2+i*1.8,2.3+r*1.15,zb+.25,1.62,(i+r*3)%8);
    banner(k,'하루 30건 못 채우면 퇴근 없음',0,6,zb+.3,9,.9);
    N(k,-7.6,-2.4,1,'gaze',3,J(DARKC(0x23262e)));N(k,8.8,.4,-1.4,'clap',5,J(DARKC(0x1c1c24)));
    paper(k,-4,3,40,2.6);trash(k,8.4,-3.4,20);carton(k,-9.4,zb+.8,4);carton(k,9.4,zb+.8,4);cctv(k,-10,4.8,zb+.6,.6);
    cry(k,'그냥 올려!',-5.2,2.4,-0.4,{fix:1});
    live(k,-8,3.6,-1,2.4,128000,.35);comments(k,7.6,-1,2,1.4,3.4,8);
    k.lamp(-4,5,0,0xfff0ff,.8,13);k.lamp(4,5,-2,0xfff0ff,.8,13);GFIN(k);
  });

  /* ============ 4-5: 드론 부대 — 병실 창문까지 들여다본다 ============ */
  W('wr_drone',()=>{
    const k=OUT('wr_drone',0x2e3038,null,{pos:[1,5.8,13],look:[.2,3.6,-3]},{x:-3.8,y:0,z:.8,yaw:.35},{hemi:.55,sun:.18},0x0a0c1e);const{B}=k;k.o.wide=1;DARK(k,0x0a0c1e);
    /* 병원 건물과 창가의 환자 */
    B(9,11,2,0xd8dce4,4,5.5,-8);BAN(k,'○○병원',4,10,-6.96,3.6,.8,'#1a4a7a','#fff','#fff');CYL(k,.45,.45,.06,0xf4f4f8,7.4,10,-6.96).rotation.x=PI/2;B(.6,.18,.05,0xe8202a,7.4,10,-6.9,{ns:true});B(.18,.6,.05,0xe8202a,7.4,10,-6.9,{ns:true});
    for(let r=0;r<5;r++)for(let i=0;i<5;i++){if(r===2&&i===2)continue;glow(1,1,.04,(r*3+i)%4?0x23303f:0xf4d890,1+i*1.5,1.6+r*1.6,-6.98,k.root)}
    glow(2.6,2,.04,0xfff0c8,4,4.8,-6.97,k.root);B(2.8,.1,.3,0x8a929c,4,3.75,-6.85);B(.5,1,.3,0x9ab8c8,4.1,4.3,-6.82,{ns:true});B(.34,.34,.3,0xf0c8a0,4.1,4.98,-6.82,{ns:true});B(.38,.12,.34,0x3a2a24,4.1,5.18,-6.82,{ns:true});for(const s of[-1,1])B(.55,2,.06,0x8ac4b4,4+s*1.05,4.8,-6.76,{ns:true});
    beam(k,4,5,-4,0xffffff,.08,2);
    for(const [x,y,z,r,sp,ph] of[[1.6,5.6,-4.6,.7,.9,0],[6,5.4,-5,.6,1.2,2],[3.6,7,-4,.9,.7,4],[-1,7.4,-3,1.4,.6,1],[8,7.6,-3,1,.8,3],[2,3.8,-3.4,.8,1,5]])drone(k,x,y,z,r,sp,ph);
    /* 중계 차량과 모니터 */
    van(k,-7,-4,0,0x2a1a3a);thumb(k,-7,3.9,-3,3.4,1);banner(k,'진실의 입 TV 중계차',-7,6,-4,4.4,.8);
    desk(k,-1.4,.6,2.4,.9,0x2a2a32);mon(k,-2,1.2,.6,PI+.2,.8,5);mon(k,-.9,1.2,.6,PI-.2,.8,6);seat(k,-1.4,1.5,PI,0x3a2a4a);N(k,-1.4,1.5,PI,'study',3,J(DARKC(0x23262e)));
    N(k,-5.6,-.6,.9,'film',5,J(DARKC(0x2a1a3a)));N(k,1.4,.2,2.4,'film',6,J(DARKC(0x1c1c24)));camOn(k,3,1.2,PI);camOn(k,5.4,.6,PI+.4);
    cry(k,'창문 닫아!',-1.4,2,1.5);
    for(let i=0;i<8;i++)B(3,3+((i*7)%6),1,0x141422,-18+i*5,(3+((i*7)%6))/2,-15);
    live(k,-4,3.6,1,2,532000);comments(k,8.4,0,1.6,1,4,6,1.3);streetlamp(k,-10,1);streetlamp(k,9,-2);
    k.lamp(-3,4,3,0xffd8f0,.8,12);k.lamp(4,5,-4,0xfff0d0,.7,10);GFIN(k);
  });

  /* ============ 4-5: 강제 사과 방송 — 고개 숙일 때까지 ============ */
  W('wr_apology',()=>{
    const k=IN('wr_apology',20,14,8,0x14101a,0x18121e,0x8a2ac8,'tile',{pos:[2.6,4.8,9.6],look:[-1.2,2,-2.2]},{hemi:.5,sun:.1},0x050308,{x:-4.6,z:-1,yaw:PI/2+.15,h:.62});const{B,zb}=k;DARK(k,0x050308);
    k.o.spots.stand={x:-4.6,y:0,z:1,yaw:PI/2};
    /* 감독 의자 */
    {const g=grp(k.root,-4.6,0,-1);g.rotation.y=PI/2+.15;const b=Bx(g);b(.9,.1,.8,0xc8162a,0,.57,0);b(.9,.7,.08,0xc8162a,0,1.1,-.44);for(const s of[-.42,.42]){b(.08,.57,.08,0x14141a,s,.285,.3);b(.08,1.45,.08,0x14141a,s,.72,-.44);b(.1,.06,.8,0x14141a,s*1.08,.9,0,{ns:true})}}
    CYL(k,1.7,1.7,.14,0x3a3a46,.6,.07,-2.4);beam(k,.6,8,-2.4,0xffffff,.13,1.9);
    star(k,0,.6,-2.4,-.9,'kneel',.14);
    cry(k,'제 잘못입니다…',1,3.2,-2.4);cry(k,'더 숙여. 눈물도!',-4.6,2,1,{fix:1});
    for(const [x,z] of[[3.6,-3.4],[3.8,-.8],[-2,-4.8],[1,-5.4],[2.8,1]]){camOn(k,x,z,Math.atan2(.6-x,-2.4-z));}
    for(const [x,z] of[[-2.6,.8],[4.8,-2.2]])ringlight(k,x,z,2);
    N(k,4.8,-4.2,-.9,'film',3,J(DARKC(0x2a1a3a)));N(k,-3.2,-4.6,.8,'film',5,J(DARKC(0x23262e)));N(k,5.2,.2,-1.7,'clap',6,J(DARKC(0x1c1c24)));N(k,-6.6,.4,1.3,'clap',8,J(DARKC(0x2a1a3a)));
    banner(k,'긴급 생중계 : 눈물의 사과',0,6.6,zb+.3,9,1);thumb(k,-6.4,3.8,zb+.3,4,1);thumb(k,6.4,3.8,zb+.3,4,4);live(k,0,4.6,zb+.4,4,1870000);
    comments(k,5,-2.4,1.4,1.2,3.4,7);
    for(const [x,z] of[[3.6,-3.4],[3.8,-.8],[-2,-4.8],[1,-5.4],[2.8,1]])flashcam(k,x,1.62,z);
    k.lamp(.6,4.6,-1,0xffffff,1,10);k.lamp(-5,3,1,0xff3a6a,.7,9);k.lamp(6,3,0,0x8a4aff,.6,10);GFIN(k);
  });

  /* ============ 5: 온라인 재판정 — 판결은 내가 한다 (웅장) ============ */
  W('wr_trial',()=>{
    const k=IN('wr_trial',32,24,15,0x140c18,0x1a0e22,0xe8202a,'tile',{pos:[0,9,15.5],look:[0,3.8,-4]},{hemi:.65,sun:.14},0x060308,{x:0,y:2.4,z:-6.2,yaw:0});const{B,zb}=k;k.o.wide=1;DARK(k,0x060308);
    k.o.spots.stand={x:0,y:2.4,z:-6.2,yaw:0};
    B(7,.8,4,0x2a1030,0,.4,-6.6);B(5,.8,3,0x3a1440,0,1.2,-6.6);B(3.2,.8,2.2,0x2a1030,0,2,-6.4);B(3,.9,.3,0x8a1a2a,0,2.85,-5.3);canvasPlane(2.6,.6,260,60,(c,w,h)=>{txt(c,'재 판 장',w/2,h/2,40,'#ffe040')},k.root,0,2.85,-5.13);
    {const g=grp(k.root,1,3.3,-5.3);const m=Bx(g)(.5,.24,.24,0x8a5a2a,0,.3,0);Bx(g)(.09,.5,.09,0x8a5a2a,0,0,0);k.ticks.push(T=>g.rotation.z=-Math.max(0,Math.sin(T*3))*.9)}
    canvasPlane(14,5.6,700,280,(c,w,h)=>{c.fillStyle='#2a0410';c.fillRect(0,0,w,h);txt(c,'국민 판결',w/2,54,54,'#ffe040');txt(c,'유  죄 !',w/2,150,104,'#ff2a2a');txt(c,'찬성 97%  ·  반대 3%',w/2,240,32)},k.root,0,8.6,zb+.3);
    for(const s of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<3;i++)thumb(k,s*(8.6+i*2.5),3+r*1.8,zb+.3,2.3,(r*3+i+(s>0?4:0))%8);
    /* 휴대폰을 든 구경꾼 계단 */
    for(const s of[-1,1]){for(let r=0;r<3;r++){const x=s*(9.4+r*1.6);B(1.6,.5+r*.7,10,0x1c1426,x,(.5+r*.7)/2,0);for(let i=0;i<6;i++){N(k,x,-4+i*1.6,-s*PI/2,'film',i+r,P(i+r),.5+r*.7)}}}
    /* 무릎 꿇린 사람들 */
    CYL(k,4.2,4.2,.08,0x4a0a1a,0,.04,.6);
    [[-3,-.8,0],[-3.4,1.8,1],[-1.2,3,2],[1.6,3,3],[3.4,1.6,4],[3,-1,5]].forEach(([x,z,i])=>{const yaw=Math.atan2(-x,-6.2-z);star(k,i,x,z,yaw,'kneel',.08);beam(k,x,10,z,0xff5a6a,.07,1)});
    for(const s of[-1,1]){N(k,s*2.6,-3.4,-s*.3,'film',s<0?1:2,J(DARKC(0x2a1a3a)));N(k,s*5,-4.4,-s*.6,'clap',s<0?3:5,J(DARKC(0x23262e)))}
    cry(k,'저는 정말 아니에요!',-3,1.6,-0.8);cry(k,'그만해 주세요…',3.4,1.6,1.6);cry(k,'판결은 내가 한다',0,4.4,-6.2,{fix:1});
    live(k,-10,10.4,zb+.4,5,9870000);comments(k,-8.6,0,2,2,6,6,1.3);comments(k,8.6,-1,2,2,6,6,1.3);
    for(let i=0;i<8;i++)flashcam(k,-8+i*2.3,2.6,6);
    k.lamp(0,6,-3,0xfff0ff,1,14);k.lamp(-8,5,2,0xff3a5a,.8,14);k.lamp(8,5,2,0x8a4aff,.8,14);GFIN(k);
  });

  /* ============ 5: 가짜뉴스 왕국 — 무너뜨린 사람들 위에 (웅장) ============ */
  W('wr_kingdom',()=>{
    const k=OUT('wr_kingdom',0x1a141e,null,{pos:[0,8.6,16.5],look:[0,4.4,-5]},{x:0,y:2.5,z:-2.6,yaw:0},{hemi:.95,sun:.35},0x2a0a1c);const{B}=k;k.o.wide=1;DARK(k,0x12040c);
    /* 무너진 것들의 언덕: 부러진 트로피 · 찢긴 포스터 · 깨진 간판 */
    B(7,.8,5,0x2a2030,0,.4,-3);B(5,.8,3.6,0x34263a,0,1.2,-2.8);B(3,.9,2.4,0x2a2030,0,2.05,-2.6);
    for(let i=0;i<46;i++){const a=i*2.39996,r=2.4+((i*.7548)%1)*2.4,x=Math.cos(a)*r*1.3,z=-3+Math.sin(a)*r*.8,y=Math.max(.1,.9-(r-2.4)*.4);
      if(i%3===0){const g=grp(k.root,x,y,z);g.rotation.set(1.3,a,.4);const b=Bx(g);b(.3,.08,.3,0x3a2a1a,0,0,0);b(.08,.34,.08,0xc8a030,0,.2,0);b(.34,.3,.3,0xe8c040,0,.5,0)}
      else if(i%3===1){const p=B(.8,.03,1,[0xf4eee0,0xd8d0c0,0xc8b8a8][i%3],x,y,z,{ns:true});p.rotation.y=a;B(.7,.035,.08,0xe8101a,x,y+.005,z,{ns:true}).rotation.y=a+.7}
      else B(.7,.14,.4,[0x5a3a6a,0x3a4a6a,0x6a3a3a][i%3],x,y,z,{ns:true}).rotation.set(.3,a,.25)}
    /* 모니터 탑 */
    let n=0;for(const [x,cnt] of[[-13,6],[-10.2,8],[-7.4,5],[7.4,5],[10.2,8],[13,6]])for(let r=0;r<cnt;r++){thumb(k,x,1+r*1.65,-10-(Math.abs(x)>9?0:1),2.5,n++%8,x<0?.25:-.25)}
    canvasPlane(9.4,5,470,250,(c,w,h)=>{c.fillStyle='#0a0410';c.fillRect(0,0,w,h);txt(c,'진실의 입 왕국',w/2,56,48,'#ffe040');txt(c,'구독자 1,000만',w/2,132,44);txt(c,'오늘 무너뜨린 사람  7',w/2,204,34,'#ff3a3a')},k.root,0,8.4,-10.6);
    live(k,0,11.8,-10.5,6,23400000);
    /* 엎드린 스타들과 광고주 */
    [[-5.6,.2],[-4.2,2.4],[-2,3.6],[2,3.6],[4.2,2.4],[5.6,.2]].forEach(([x,z],i)=>{const yaw=Math.atan2(-x,-2.6-z);if(i===2||i===3)N(k,x,z,yaw,'bow',i,RICH());else{star(k,i,x,z,yaw,'kneel');beam(k,x,10,z,0xfff0e0,.06,1)}});
    for(const s of[-1,1]){for(let i=0;i<3;i++)N(k,s*(6.6+i*1.3),-3.6+i*1.5,-s*.9,i===1?'clap':'film',i+(s>0?3:0),J(DARKC(i%2?0x2a1a3a:0x1c1c24)));camOn(k,s*4.4,-4.8,s*.6);ringlight(k,s*8.4,1.6,2.4)}
    for(const [x,y,z,r,sp,ph] of[[-5,7,-4,1.4,.7,0],[5,7.6,-4,1.6,.6,2],[-9,5,0,1,.9,4],[9,5.4,0,1.1,.8,1],[0,9,-6,2,.5,3]])drone(k,x,y,z,r,sp,ph);
    cry(k,'제발 내려 주세요',-5.6,1.6,0.2);cry(k,'넌 내 조회수야',0,4.5,-2.6,{fix:1});
    comments(k,-10,2,1.8,1.6,5,6,1.3);comments(k,10,2,1.8,1.6,5,6,1.3);paper(k,0,5,70,7);
    k.lamp(0,7,1,0xfff0ff,.9,16);k.lamp(-9,4,-4,0xff3a5a,.9,14);k.lamp(9,4,-4,0x8a4aff,.9,14);GFIN(k);
  });

  Object.assign(PLACE_N,{wr_keyboard:'새벽 방구석',wr_street:'동네 길거리',wr_thumbnail:'썸네일 편집방',wr_bush:'집 앞 덤불 잠복',wr_accident:'사고 현장',wr_funeral:'장례식장 앞',wr_studio:'폭로 방송 스튜디오',wr_ambush:'빵집 앞 추격 취재',wr_delete:'노래방 뒷거래',wr_factory:'가짜뉴스 공장',wr_drone:'병원 앞 드론 부대',wr_apology:'강제 사과 방송',wr_trial:'온라인 재판정',wr_kingdom:'가짜뉴스 왕국'});
})();
