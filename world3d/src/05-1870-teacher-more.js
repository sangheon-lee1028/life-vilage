/* ===== 🍎 교사 단계 장면 5개 (신규·기간제 → 정교사 → 부장 → 교감 → 교장) =====
 * 1-2 teacher_volcano 과학실 화산 실험 수업
 * 3   teacher_trip_night 수학여행 밤 숙소 점호 · teacher_suneung 수능 날 교문 앞 응원
 * 4   teacher_open_class 공개 수업 참관 (교감)
 * 5   teacher_reunion 스승의 날 · 30년 전 제자들이 찾아온 날 (교장)
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('teacher-more scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const UNI=(i,c)=>GKOUT(0xf4f4f6,c||0x2a3a5a,{jacket:c||0x2a3a5a,tie:0x8a2a3a,skirt:i%2===1});   // 교복
  const stu=(k,x,z,yaw,pose,i,out)=>addNpc(k.o,x,z,yaw,{pose:pose||'idle',age:16,male:i%2===0,scale:.88,outfit:out||UNI(i)});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const board=(k,w,h,x,y,z,draw)=>{k.B(w+.2,h+.2,.08,0x8a6a4a,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle='#1e3a2a';c.fillRect(0,0,cw,ch);draw(c,cw,ch)},k.root,x,y,z+.05)};

  /* ---------- 1~2: 과학실 화산 실험 — 실험대, 거품이 솟는 화산 모형, 보안경 쓴 학생들, 인체 모형 ---------- */
  W(()=>{const k=init(GK('teacher_volcano',16,12,4,0xd8d8d0,0xeaf0ea,0x6a8a7a,'concrete',{pos:[6,4.6,7.6],look:[-.8,1,-1.6]},{hemi:1,sun:.5},0xeaf0ea,{x:-.4,y:0,z:-2.8,yaw:0}));const{B,M,zb}=k;
    board(k,5,1.8,-1.4,2.4,zb+.06,(c,w,h)=>{c.strokeStyle='#e8f0e8';c.fillStyle='#e8f0e8';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('화산은 왜 폭발할까?',20,40);c.font="22px 'Malgun Gothic',sans-serif";c.fillText('베이킹소다 + 식초 → 이산화탄소 기체',20,84);c.fillStyle='#ffd447';c.fillText('NaHCO₃ + CH₃COOH → CO₂↑',20,120);c.lineWidth=3;c.beginPath();c.moveTo(340,160);c.lineTo(400,90);c.lineTo(460,160);c.stroke()});
    /* 교탁 위 큰 화산 모형 */
    B(2,.08,.9,0x2a2a32,-.4,.9,-3.6);B(2,.86,.9,0x5a6a62,-.4,.43,-3.6);
    const vol=k.M(new THREE.ConeGeometry(.45,.6,16),0x8a5a3a,-.4,1.24,-3.6);
    const lava=[];for(let i=0;i<16;i++)lava.push(SPH(k,.06,[0xff4a1a,0xff8a2a,0xffd040][i%3],-.4,1.5,-3.6,0x401000));
    /* 실험대 4개 + 작은 화산 · 비커 · 보안경 학생 */
    for(let t=0;t<4;t++){const tx=-4.2+(t%2)*5.4,tz=-.6+Math.floor(t/2)*2.8;B(2.6,.08,1.2,0x2a2a32,tx,.9,tz);B(2.6,.86,1.2,0xe8e8e0,tx,.43,tz);
      k.M(new THREE.ConeGeometry(.2,.28,12),0x8a6a4a,tx,1.08,tz);G(k,.1,.04,.1,0xff6a2a,tx,1.24,tz);CYL(k,.07,.07,.18,0xbfe4ff,tx+.6,1.03,tz,0);CYL(k,.06,.06,.14,0xf4f4f6,tx-.6,1.01,tz,0);
      for(let s=0;s<2;s++){const sx=tx-.6+s*1.2,sz=tz+.9,i=t*2+s;stu(k,sx,sz,PI,'idle',i);B(.32,.08,.04,0x7affe0,sx,1.56,sz-.2,{ns:true})}}
    /* 실험 기구 장 · 인체 모형 · 손 씻는 개수대 · 안전 표지 */
    B(3,2.4,.5,0xd8e0d8,5.6,1.2,zb+.4);for(let r=0;r<3;r++)for(let i=0;i<6;i++)CYL(k,.07,.07,.2+(i%3)*.06,[0xbfe4ff,0x9ae8b0,0xffe08a][i%3],4.4+i*.45,.5+r*.75,zb+.5,0);
    CYL(k,.12,.12,1.2,0xf0d8c0,-6.6,.9,zb+.8);SPH(k,.2,0xf0d8c0,-6.6,1.7,zb+.8);B(.36,.5,.2,0xd84a4a,-6.6,1.2,zb+.92);
    B(1.4,.9,.6,0xc8c8d0,7,.45,2.4);k.sign('⚠ 보안경 필수',7,1.3,2.72,1.2,.3,'#14141a','#ffd447',18);
    k.sign('과학실 2 · 지구과학',4.6,3.5,zb+.08,2.6,.34,'#f4f4f6','#3a6a5a',20);
    k.ticks.push(T=>{const u=(T*.4)%1;lava.forEach((l,i)=>{const a=i/16*PI*2,p=((u+i/16)%1);l.position.set(-.4+Math.cos(a)*p*.5,1.5+Math.sin(p*PI)*.5-p*.3,-3.6+Math.sin(a)*p*.4);l.scale.setScalar(1.2-p*.6)})});GFIN(k)});

  /* ---------- 3: 수학여행 밤 숙소 점호 — 이불 깔린 큰 방, 베개 싸움, 손전등, 문 앞에 선 나 ---------- */
  W(()=>{const k=init(GK('teacher_trip_night',16,12,3.6,0xc8a878,0xe8dcc8,0x8a6a4a,'wood',{pos:[6,4.6,7.4],look:[-.8,.6,-1.4]},{hemi:.45,sun:.12},0x1a1e2a,{x:5.4,y:0,z:-.4,yaw:-PI/2}));const{B,M,zb}=k;
    /* 창밖 밤바다 · 리조트 간판 */
    k.win(-3,2,zb+.2,3.2,1.6,0x14203a);canvasPlane(3,1.4,300,140,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1430');g.addColorStop(1,'#1a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f4f8ff';c.beginPath();c.arc(240,36,18,0,PI*2);c.fill();c.fillStyle='rgba(255,240,180,.6)';for(let i=0;i<20;i++)c.fillRect(i*15,100+Math.sin(i)*4,10,2);c.fillStyle='#ffe080';for(let i=0;i<8;i++)c.fillRect(20+i*30,120,3,3)},k.root,-3,2,zb+.3);
    /* 바닥에 깐 이불들 + 베개 */
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-5.6+i*2,z=-2+r*2.6;B(1.6,.08,1.9,[0xf4e0e8,0xe0e8f4,0xf4f0d8][(i+r)%3],x,.05,z,{ns:true});B(1.5,.12,1.2,PAL[(i*2+r)%8],x,.12,z+.3,{ns:true})}
    /* 베개 싸움 중인 학생들 (날아다니는 베개) */
    const pil=[];for(let i=0;i<5;i++){const m=B(.5,.18,.34,0xfafaff,0,0,0);pil.push({m,i})}
    for(let i=0;i<8;i++){const x=-5.6+(i%4)*2.4+(i>3?1:0),z=i<4?-1.4:1.2;stu(k,x,z,face(x,z,-1.4,0),i%3===0?'cheer':'idle',i,GKOUT([0xff8ab8,0x6ab0ff,0xffd447,0x7ad07a,0xc88ae8,0xff9a4a,0xf4f4f6,0x5ac8c8][i],0x4a4a5a))}
    /* 한 명은 이불 속에서 손전등 (게임기) */
    B(1.4,.3,1,0x6a8ab8,1,.2,2.6);const torch=G(k,.08,.08,.6,0xfff4c8,1,.3,2.2);
    /* 문 쪽: 복도 불빛이 쏟아진다 · 점호표 · 슬리퍼 */
    B(.2,3,1.4,0xffe8b0,6.9,1.5,-.4,{ns:true});k.lamp(6.4,2.4,-.4,0xffe0a0,1.6,9);
    for(let i=0;i<8;i++)B(.18,.06,.36,PAL[i],6.2-(i%4)*.3,.03,1.2+Math.floor(i/4)*.4,{ns:true});
    canvasPlane(.5,.7,100,140,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 13px 'Malgun Gothic'";c.fillText('3-2 점호',8,18);for(let i=0;i<8;i++){c.fillStyle='#8a8a8a';c.fillRect(8,30+i*13,w-16,1);c.fillStyle=i<6?'#2a9a4a':'#c8302a';c.fillText(i<6?'✓':'?',w-20,40+i*13)}},k.root,5.9,1.4,-.4,-PI/2);
    /* 가방 · 과자 봉지 · 시계 23:40 */
    for(let i=0;i<6;i++)B(.5,.4,.3,PAL[(i+3)%8],-6.6,.2+i*.0,-4.4+i*.7);for(let i=0;i<5;i++)B(.24,.04,.34,[0xff4a4a,0xffd447,0x4a8aff][i%3],-1+i*.4,.16,.4,{ns:true});
    canvasPlane(1,.4,100,40,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font='bold 30px monospace';c.fillText('23:40',8,32)},k.root,3,3,zb+.06);
    k.sign('제주 수학여행 2일차 · 밤 11시 소등',-3,3.2,zb+.08,4.4,.36,'#f4f0e8','#3a4a6a',20);
    k.ticks.push(T=>{pil.forEach(p=>{const u=(T*.6+p.i/5)%1,a=p.i*1.3;p.m.position.set(-4+p.i*1.4+Math.cos(a)*u*1.6,.6+Math.sin(u*PI)*1.4,-.2+Math.sin(a)*u);p.m.rotation.set(T*4+p.i,T*3,0)});torch.visible=Math.sin(T*.7)>-.6});GFIN(k)});

  /* ---------- 3: 수능 날 교문 앞 응원 — 새벽 시험장 교문, 후배들의 응원 현수막, 따뜻한 차, 경찰 오토바이 ---------- */
  W(()=>{const k=init(GK('teacher_suneung',30,22,10,0x6a6a6e,0x5a6a8a,0x4a4a52,'stone',{pos:[10,5.6,12.6],look:[-1,1.8,-2]},{hemi:.7,sun:.35},0x3a4a6a,{x:1.6,y:0,z:1.4,yaw:-PI*.6}));const{B,M}=k;OPEN(k,'#2a3a6a','#e8b88a');
    B(30,.02,22,0x7a7a80,0,.01,0,{ns:true});
    /* 학교 담장 + 교문 + 시험장 현판 */
    for(const sx of[-1,1]){B(10,2.2,.5,0xb8a890,sx*8.6,1.1,-5);}
    for(const x of[-3.4,3.4]){B(.9,3.2,.9,0xc8b8a0,x,1.6,-5);SPH(k,.3,0xf4f0e0,x,3.5,-5,0x404030)}
    canvasPlane(5,.8,500,80,(c,w,h)=>{c.fillStyle='#f4f0e8';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('2027학년도 수능 제12시험장',w/2,54)},k.root,0,3.6,-4.9);B(.06,.9,.06,0x5a5a62,-2.6,3.6,-4.9,{ns:true});
    /* 후배들 응원단: 현수막 · 북 · 핫팩 바구니 · 손팻말 */
    canvasPlane(6.6,1.1,660,110,(c,w,h)=>{c.fillStyle='#fff4c8';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('선배님 수능 대박! 찍으면 정답 🍀',w/2,74)},k.root,-7.6,2.6,1.6,PI*.12);
    for(const x of[-10.8,-4.4])B(.08,3,.08,0x8a8a92,x,1.5,1.2+(x>-5?.8:0),{ns:true});
    const cheer=[];for(let i=0;i<14;i++)cheer.push({x:-11+(i%7)*1,z:2.6+Math.floor(i/7)*.9,yaw:PI*.85,top:[0x2a3a5a,0xf4f4f6,0xe8403a][i%3],bottom:0x2a2a3a,ph:i*.5});PEOPLE(k,cheer,{anim:'cheer'});
    const signs=[];for(let i=0;i<5;i++){B(.04,.6,.04,0xc8a060,-10.6+i*1.4,2.3,2.4,{ns:true});canvasPlane(.7,.5,70,50,(c,w,h)=>{c.fillStyle=['#ffd447','#ff8ab8','#8ad0ff','#9ae89a','#ffb07a'][i];c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 18px 'Malgun Gothic'";c.textAlign='center';c.fillText(['만점!','화이팅','합격','평정심','쉬운수능'][i],w/2,32)},k.root,-10.6+i*1.4,2.8,2.42);signs.push(k.root.children[k.root.children.length-1])}
    CYL(k,.5,.5,.6,0xc8302a,-4,.6,3.6);CYL(k,.52,.52,.04,0xf4e8d0,-4,.92,3.6);   // 북
    /* 차 나누는 테이블 (보온병 · 종이컵 · 엿 · 찹쌀떡) */
    B(2,.08,.8,0xe8e8ec,3.4,.8,1.6);for(const [dx,dz] of[[-.9,-.3],[.9,-.3],[-.9,.3],[.9,.3]])B(.05,.78,.05,0x6a6a72,3.4+dx,.39,1.6+dz,{ns:true});
    CYL(k,.12,.12,.4,0x2a4a8a,2.8,1.04,1.5);const steam=[];for(let i=0;i<5;i++)steam.push(G(k,.06,.06,.06,0xffffff,3.2+(i%3)*.2,1,1.7));for(let i=0;i<8;i++)CYL(k,.05,.04,.1,0xfafaf4,3.2+(i%4)*.18,.89,1.4+Math.floor(i/4)*.3,0);
    for(let i=0;i<6;i++)SPH(k,.07,0xfafaf4,3.8+(i%3)*.16,.9,1.8+Math.floor(i/3)*.14);
    k.npc(3.4,.9,0,'wave',false,44,GKOUT(0xf4f4f6,0x3a4a6a,{jacket:0xc86a5a}));balloon('차 한 잔 하렴',k.root,3.4,2,.9,{who:k.o});
    /* 교문으로 들어가는 수험생들 · 안아 주는 부모 · 경찰 오토바이 */
    for(let i=0;i<8;i++)k.walk([[6+i*.2,6],[1,1],[0,-4.4],[0,-9]],1,i*1.6,i%2===0,18,GKOUT([0x2a2a3a,0x6a4a3a,0x3a4a6a,0xe8e0d0][i%4],0x2a2a32,{jacket:[0x2a2a3a,0x6a4a3a,0x3a4a6a,0xe8e0d0][i%4]}));
    k.npc(7,3.4,PI*1.2,'idle',false,48,GKOUT(0xc8a8a8,0x3a3a42,{jacket:0x8a6a5a}));stu(k,6.6,3.1,0,'idle',0,GKOUT(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a}));
    {const g=new THREE.Group();g.position.set(10,0,-1.4);g.rotation.y=-.5;k.root.add(g);const s=Bx(g);s(1.8,.6,.5,0xf4f4f6,0,.7,0);s(.4,.6,.5,0x2a4a8a,.6,1.1,0);for(const x of[-.7,.7]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.16,16),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.x=PI/2;w.position.set(x,.32,0);g.add(w)}}
    const pl=[G(k,.14,.1,.14,0xff2a2a,10.2,1.6,-1.5),G(k,.14,.1,.14,0x2a6aff,9.8,1.6,-1.3)];k.npc(10.6,-.4,-PI*.6,'idle',true,34,GKOUT(0x2a3a5a,0x1a2a4a,{jacket:0xd8e030,cap:0x1a2a4a}));
    k.npc(0,1.6,PI,'wave',true,55,GKSUIT(0x3a3a46));   // 교장 선생님
    /* 새벽 하늘 입김 */
    k.ticks.push(T=>{const f=Math.sin(T*8)>0;pl[0].visible=f;pl[1].visible=!f;signs.forEach((s,i)=>{s.position.y=2.8+Math.abs(Math.sin(T*3+i))*.2});steam.forEach((s,i)=>{const u=(T*.5+i/5)%1;s.position.y=1+u;s.scale.setScalar(1+u)})});GFIN(k)});

  /* ---------- 4: 공개 수업 참관 (교감) — 교실 뒤에 줄지어 선 참관 교사·학부모, 평가지, 모둠 활동 ---------- */
  W(()=>{const k=init(GK('teacher_open_class',16,13,4,0xc8b090,0xf4f0e4,0x8a7a5a,'wood',{pos:[-6.4,4.4,8],look:[.6,1.2,-1.8]},{hemi:1,sun:.5},0xf4f0e4,{x:-3.6,y:0,z:4.6,yaw:PI*.85}));const{B,M,zb}=k;
    board(k,6,1.8,0,2.3,zb+.06,(c,w,h)=>{c.fillStyle='#e8f0e8';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('공개 수업 · 2학년 국어',20,42);c.font="22px 'Malgun Gothic',sans-serif";c.fillText('학습 목표: 시 속 화자의 마음을 짐작해 봅시다',20,84);c.fillStyle='#ffd447';c.fillText('「엄마야 누나야」 — 김소월',20,124);c.fillStyle='#ff9ab8';c.fillText('모둠 활동 ① 장면 그리기  ② 낭송',20,160)});
    /* 수업하는 젊은 선생님 · 교탁 */
    B(1.2,1,.6,0x8a6a4a,-2,.5,zb+1.4);k.npc(-1,zb+1.6,0,'preach',false,29,GKOUT(0xf4f4f6,0x3a4a6a,{jacket:0xd8a8c8}));
    /* 모둠 책상 4개 (책상 붙여 둥글게) + 큰 종이 */
    const papers=[];for(let g=0;g<4;g++){const gx=-3.4+(g%2)*4.6,gz=-1.4+Math.floor(g/2)*2.8;B(1.8,.06,1.2,0xd8c8a8,gx,.72,gz);for(const [dx,dz] of[[-.8,-.5],[.8,-.5],[-.8,.5],[.8,.5]])B(.05,.7,.05,0x5a5a62,gx+dx,.35,gz+dz,{ns:true});
      const p=canvasPlane(1.2,.8,120,80,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle=['#3a8ad8','#3aa86a','#e8883a','#c8508a'][g];c.beginPath();c.arc(30,50,18,0,PI*2);c.fill();c.fillRect(60,30,40,30);c.fillStyle='#5a3a22';c.font="bold 12px 'Malgun Gothic'";c.fillText((g+1)+'모둠',6,14)},k.root,gx,.76,gz);k.root.children[k.root.children.length-1].rotation.x=-PI/2;
      for(let s=0;s<4;s++){const sx=gx+(s%2?.7:-.7),sz=gz+(s<2?-.8:.8),i=g*4+s;stu(k,sx,sz,face(sx,sz,gx,gz),s===0&&g===1?'cheer':'idle',i,GKOUT(PAL[i%8],0x3a4a6a,{skirt:i%2===1}))}}
    /* 교실 뒤: 참관 의자 줄 + 교사·학부모 + 평가지 */
    for(let i=0;i<9;i++){const x=-5.6+i*1.3,z=4.4+(i%2)*.3;k.npc(x,z,PI,'readst',i%3===0,38+i*3,i%2?GKSUIT([0x3a3a46,0x4a4a56,0x2a3a5a][i%3]):GKOUT([0xd8a8c8,0xa8c8e8,0xe8d8b8][i%3],0x3a3a42));B(.24,.02,.32,0xfafaf4,x+.2,1.2,z-.25,{ns:true})}
    k.sign('수업 공개의 날 · 참관하신 분은 뒤편에서 조용히',4,3.4,zb+.08,5,.32,'#5a3a22','#fff4e0',18);
    /* 게시판 · 창 · 태극기 · 시계 */
    canvasPlane(3,1.4,300,140,(c,w,h)=>{c.fillStyle='#c8a060';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.fillStyle=['#fafaf4','#ffe0e8','#e0f0ff','#fff4c8'][i%4];c.fillRect(10+(i%4)*72,10+Math.floor(i/4)*66,62,56)}},k.root,6.6,2.2,0,-PI/2);
    for(let i=0;i<3;i++)k.win(-7.9,2,-3+i*2.6,.1,1.4,0xbfe4ff);
    k.flag(5.6,zb+.3,null,null,1);
    k.ticks.push(T=>{});GFIN(k)});

  /* ---------- 5: 스승의 날 · 30년 전 제자들 — 교장실 앞 복도/정원, 어른이 된 제자들, 카네이션, 옛 졸업 사진 ---------- */
  W(()=>{const k=init(GK('teacher_reunion',26,18,8,0x8a9a6a,0xa8d8f0,0x6a7a5a,'stone',{pos:[0,5.6,13],look:[0,2,-2.4]},{hemi:1,sun:.7},0xa8d8f0,{x:0,y:0,z:-1.6,yaw:0}));const{B,M}=k;OPEN(k,'#7ac0f0','#fff4e8');
    B(26,.02,18,0x8ac06a,0,.01,0,{ns:true});B(6,.03,18,0xd8c8a8,0,.02,0,{ns:true});
    /* 학교 본관 + 스승의 날 현수막 */
    {const g=new THREE.Group();g.position.set(0,0,-7.4);k.root.add(g);const s=Bx(g);s(20,6,3,0xe8dcc8,0,3,0);for(let r=0;r<2;r++)for(let i=0;i<8;i++)s(1.4,1.2,.04,0xbfe4ff,-8.4+i*2.4,2+r*2.6,1.52,{ns:true});s(3,2.8,.06,0x6a4a32,0,1.4,1.52,{ns:true});
      canvasPlane(5,.8,500,80,(c,w,h)=>{c.fillStyle='#e8dcc8';c.fillRect(0,0,w,h);c.fillStyle='#3a2a1a';c.font="bold 48px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('푸른숲고등학교',w/2,58)},g,0,5.4,1.53)}
    canvasPlane(9,1.2,900,120,(c,w,h)=>{c.fillStyle='#fff4f4';c.fillRect(0,0,w,h);c.fillStyle='#c8304a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('💐 1996년 졸업 3반이 선생님을 찾아왔습니다',w/2,80)},k.root,0,3.6,-5.8);
    /* 큰 나무 + 벤치 (30년 전 그 나무) */
    CYL(k,.5,.7,4,0x6a4a2a,-7.6,2,-2.6);for(const [dx,dy,dz,r] of[[0,5,0,2.2],[1.2,4.4,.6,1.5],[-1.1,4.6,-.4,1.6]])SPH(k,r,0x4a9a3a,-7.6+dx,dy,-2.6+dz,0x0a2a0a);
    B(2.4,.12,.7,0x8a5a32,-5.6,.6,-1.2);for(const dx of[-1,1])B(.1,.6,.6,0x5a3a22,-5.6+dx,.3,-1.2,{ns:true});
    /* 어른이 된 제자들 (정장·간호복·작업복·의사 가운 등) — 반원으로 선다 */
    const JOBS=[GKSUIT(0x2a2a3a),GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6}),GKOUT(0x6a8ab8,0x3a3a42,{jacket:0x2a4a7a}),GKOUT(0xd8a8c8,0x3a3a42),GKSUIT(0x4a3a4a),GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0xa8d8e8}),GKOUT(0xe8d8b8,0x5a4a3a,{jacket:0x8a6a4a}),GKSUIT(0x2a3a5a),GKOUT(0xffb8c8,0x3a3a42),GKOUT(0x3a5a3a,0x2a2a32,{jacket:0x3a6a3a,cap:0x3a6a3a})];
    for(let i=0;i<10;i++){const a=PI*.18+i/9*PI*.64,x=Math.cos(a)*4.2,z=-1.6+Math.sin(a)*3;k.npc(x,z,face(x,z,0,-1.6),i===4?'wave':'idle',i%2===0,46+(i%3),JOBS[i])}
    /* 맨 앞 제자: 카네이션 꽃다발 · 옛 졸업 사진 액자 */
    SPH(k,.3,0xe8304a,0,1.3,.4,0x401010);for(let i=0;i<5;i++)SPH(k,.12,0xff5a6a,Math.cos(i*1.26)*.22,1.45,.4+Math.sin(i*1.26)*.15,0x401010);B(.1,.4,.1,0x3a8a3a,0,1,.4,{ns:true});
    canvasPlane(1.4,1,140,100,(c,w,h)=>{c.fillStyle='#d8c8a0';c.fillRect(0,0,w,h);c.fillStyle='#8a7a5a';c.fillRect(6,6,w-12,h-30);for(let r=0;r<2;r++)for(let i=0;i<9;i++){c.fillStyle='#3a2a1a';c.beginPath();c.arc(16+i*14,26+r*24,5,0,PI*2);c.fill();c.fillRect(12+i*14,31+r*24,8,10)}c.fillStyle='#3a2a1a';c.font="bold 12px 'Malgun Gothic'";c.fillText('1996 졸업 3-3',30,92)},k.root,1.6,1.4,.2,-PI*.1);B(1.5,1.1,.06,0x6a4a2a,1.6,1.4,.16,{ns:true});
    /* 가슴에 단 카네이션 (나에게) · 케이크 테이블 · 사진 찍는 재학생 */
    B(1.6,.08,.8,0xf4f0e8,4.6,.8,1.6);for(const [dx,dz] of[[-.7,-.3],[.7,-.3],[-.7,.3],[.7,.3]])B(.05,.78,.05,0x8a8a92,4.6+dx,.39,1.6+dz,{ns:true});CYL(k,.35,.35,.3,0xfff4f0,4.6,1,1.6);CYL(k,.3,.3,.2,0xffd8e0,4.6,1.25,1.6);
    const candles=[];for(let i=0;i<3;i++){B(.03,.14,.03,0xffe0a0,4.5+i*.1,1.42,1.6,{ns:true});candles.push(G(k,.03,.05,.03,0xffa83a,4.5+i*.1,1.52,1.6))}
    for(let i=0;i<5;i++)stu(k,-3.6+i*1.2,5.4,PI,i===2?'film':'cheer',i);
    /* 흩날리는 꽃잎 */
    const pet=[];for(let i=0;i<50;i++)pet.push({m:G(k,.08,.02,.08,[0xffb8c8,0xffffff,0xff8aa8][i%3],0,0,0),i});
    k.ticks.push(T=>{candles.forEach((c,i)=>c.scale.y=.8+Math.abs(Math.sin(T*9+i))*.5);pet.forEach(p=>{const u=(T*.08+p.i/50)%1;p.m.position.set(-8+((p.i*37)%16)+Math.sin(T+p.i)*.6,7-u*7,-4+((p.i*13)%10));p.m.rotation.set(T+p.i,T*2,0)})});GFIN(k)});
})();
