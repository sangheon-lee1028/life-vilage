/* ===== 💬 상담원 단계 장면 3개 =====
 * counsel_sandplay(1) 모래놀이 치료실 · counsel_bus(2) 찾아가는 마음 버스(섬마을 분교)
 * counsel_circle(3) 회복적 대화 서클(학교폭력 화해 조정)
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('counsel-early scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const KID=(t,b)=>GKOUT(t,b||0x3a4a6a);
  const SOFT=(t,b)=>GKOUT(t,b||0x6a6a7a,{jacket:null});

  /* 1단계: 모래놀이 치료실 — 벽 가득 작은 피규어 선반, 파란 바닥의 모래 상자, 아이가 꾸미는 작은 세상 */
  W(()=>{const k=init(GK('counsel_sandplay',13,10,3.8,0xd8c8a8,0xf4ead8,0xc8a878,'wood',{pos:[4.2,4.4,7.4],look:[-1,1.2,-2]},{hemi:1,sun:.5},0xf4ead8,{x:.9,y:0,z:-.6,yaw:-PI*.55}));const{B,M,zb}=k;
    /* 피규어 선반 (뒷벽 전체): 칸마다 작은 집·나무·동물·사람·다리·괴물 */
    const SW=9,SX=-1;B(SW,3,.08,0xe8d8b8,SX,1.6,zb+.08);for(const dx of[-SW/2,SW/2])B(.08,3,.55,0xc8a878,SX+dx,1.6,zb+.35);
    const FIG=[0xff6a6a,0x6ab0ff,0x7ad07a,0xffd447,0xc88ae8,0xff9a4a,0x8a6a4a,0xf4f4f6,0x3a3a42];
    for(let r=0;r<6;r++){B(SW,.04,.5,0xc8a878,SX,.25+r*.5,zb+.35,{ns:true});
      for(let i=0;i<22;i++){const x=SX-SW/2+.3+i*.4,y=.3+r*.5,c=FIG[(i*3+r*5)%9],t=(i+r*2)%5;
        if(t===0){B(.16,.14,.14,c,x,y+.07,zb+.4);k.M(new THREE.ConeGeometry(.13,.1,4),0xb84a3a,x,y+.19,zb+.4).rotation.y=PI/4}
        else if(t===1){CYL(k,.02,.02,.1,0x6a4a2a,x,y+.05,zb+.4);SPH(k,.08,0x3a9a4a,x,y+.15,zb+.4)}
        else if(t===2){SPH(k,.07,c,x,y+.07,zb+.4);SPH(k,.04,c,x+.06,y+.12,zb+.4)}
        else if(t===3){CYL(k,.04,.05,.14,c,x,y+.07,zb+.4);SPH(k,.04,0xffdcc0,x,y+.18,zb+.4)}
        else k.M(new THREE.ConeGeometry(.06,.18,6),c,x,y+.09,zb+.4)}}
    /* 모래 상자 (안쪽은 바다를 뜻하는 파란색) */
    const TX=-1.2,TZ=-1.4;B(1.8,.55,1.2,0x8a5a32,TX,.28,TZ);B(1.62,.02,1.02,0x3a7ad8,TX,.56,TZ,{ns:true});
    const sand=new THREE.Mesh(new THREE.BoxGeometry(1.62,.08,1.02,12,1,8),new THREE.MeshLambertMaterial({color:0xe8d0a0}));sand.position.set(TX,.6,TZ);k.root.add(sand);
    {const p=sand.geometry.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>0){const x=p.getX(i),z=p.getZ(i);p.setY(i,.04+Math.sin(x*4)*.02+Math.cos(z*6)*.02-(x>.2&&z<.1?.06:0))}}p.needsUpdate=true;sand.geometry.computeVertexNormals()}
    /* 아이가 만든 세상: 집 · 울타리 · 다리 · 동물 가족 · 혼자 떨어진 작은 인형 */
    B(.18,.16,.16,0xf4f4f6,TX-.5,.72,TZ-.2);k.M(new THREE.ConeGeometry(.15,.12,4),0xc8302a,TX-.5,.86,TZ-.2).rotation.y=PI/4;
    for(let i=0;i<5;i++)B(.02,.08,.02,0x8a5a32,TX-.75+i*.1,.7,TZ+.05,{ns:true});
    B(.5,.03,.1,0xc8a060,TX+.35,.7,TZ-.1,{ns:true});
    for(const [dx,dz,s] of[[-.2,.25,.07],[-.1,.3,.05],[-.02,.24,.04]])SPH(k,s,0x8a6a4a,TX+dx,.68+s,TZ+dz);
    const lone=CYL(k,.025,.03,.09,0x6ab0ff,TX+.6,.7,TZ+.35);SPH(k,.025,0xffdcc0,TX+.6,.77,TZ+.35);
    /* 상자 옆 쿠션 · 아이 · 집어 든 피규어 바구니 */
    B(.7,.12,.7,0xffb8c8,TX,.06,TZ+1.1,{ns:true});B(.7,.12,.7,0xa8d8f8,TX+1.4,.06,TZ+.4,{ns:true});
    k.npc(TX-.2,TZ+1,PI,'sit',false,8,KID(0xffd447,0xff8ab8));
    B(.6,.3,.4,0xc8a060,TX-1.4,.15,TZ+.6);for(let i=0;i<6;i++)SPH(k,.06,FIG[i],TX-1.6+i*.08,.34,TZ+.6);
    /* 관찰 기록 클립보드 · 낮은 의자 · 창문 · 커튼 · 시계 */
    k.chair(1.2,-.4,0xa8c8a8);B(.3,.02,.4,0xfafaf4,.6,.9,-.4,{ns:true});
    k.win(4.6,2.1,zb+.2,2.2,1.4,0xbfe4ff);for(const dx of[-1.3,1.3])B(.5,1.8,.06,0xffd8b0,4.6+dx,2.1,zb+.3,{ns:true});
    canvasPlane(.5,.5,100,100,(c,w,h)=>{c.fillStyle='#fffaf0';c.beginPath();c.arc(50,50,46,0,PI*2);c.fill();c.strokeStyle='#8a6a4a';c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(50,50);c.lineTo(50,18);c.moveTo(50,50);c.lineTo(72,58);c.stroke()},k.root,3,3.1,zb+.08);
    /* 놀이 도구 구석: 인형의 집 · 블록 · 손인형 */
    B(1,1,.6,0xf4d8e8,5.4,.5,-1.8);B(1.1,.08,.66,0xc8302a,5.4,1.04,-1.8,{ns:true});for(let i=0;i<4;i++)B(.3,.3,.04,0xa8d8f8,5.2+(i%2)*.45,.3+Math.floor(i/2)*.4,-1.48,{ns:true});
    for(let i=0;i<9;i++)B(.18,.18,.18,FIG[i],4.2+(i%3)*.2,.09+Math.floor(i/3)*.18,.4);
    k.sign('모래놀이 치료실 · 마음대로 만들어도 괜찮아요',-1,3.4,zb+.08,5.6,.4,'#8a5a32','#fff4e0',22);
    k.lamp(TX,2.6,TZ,0xfff0d8,.7,6);
    k.ticks.push(T=>{lone.position.x=TX+.6+Math.sin(T*.3)*.02});GFIN(k)});

  /* 2단계: 찾아가는 마음 버스 — 바다가 보이는 섬마을 분교 운동장, 상담실로 꾸민 버스, 줄 선 아이들 */
  W(()=>{const k=init(GK('counsel_bus',30,22,10,0x9a8a6a,0x9ad0f0,0x6a6a62,'stone',{pos:[11,5.6,13],look:[-1,1.8,-2]},{hemi:1,sun:.75},0x9ad0f0,{x:3.6,y:0,z:1.2,yaw:-PI*.4}));const{B,M}=k;OPEN(k,'#5aa8e8','#f0f4e8');
    /* 바다 · 섬 · 등대 */
    canvasPlane(60,8,600,80,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#4a9ad8');g.addColorStop(1,'#2a6aa8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<60;i++)c.fillRect((i*97)%w,(i*31)%h,14,2);c.fillStyle='#4a7a4a';for(const [x,r] of[[80,40],[300,60],[480,34]]){c.beginPath();c.arc(x,h,r,PI,0);c.fill()}},k.root,0,1,-22,0);
    CYL(k,.5,.7,4,0xf4f4f6,-13,2,-14);CYL(k,.52,.52,.6,0xc8302a,-13,3.4,-14);SPH(k,.4,0xffe87a,-13,4.3,-14,0x806a00);
    /* 운동장: 흙 · 하얀 선 · 분교 건물 · 국기봉 · 철봉 */
    B(30,.02,22,0xd8b88a,0,.01,0,{ns:true});for(let i=0;i<24;i++){const a=i/24*PI*2;B(.6,.02,.1,0xf4f4f6,Math.cos(a)*6-4,.03,Math.sin(a)*3.4+4,{ns:true}).rotation.y=-a+PI/2}
    {const g=new THREE.Group();g.position.set(-6,0,-9);k.root.add(g);const s=Bx(g);s(14,4,4,0xf4ecd8,0,2,0);s(14.4,.4,4.4,0x3a7a5a,0,4.2,0);for(let i=0;i<6;i++){s(1.4,1.2,.04,0x9ac8e8,-5.2+i*2.1,2.4,2.02,{ns:true})}s(1.4,2.2,.06,0x8a5a32,5.6,1.1,2.02,{ns:true});
      canvasPlane(4,.6,400,60,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#2a4a2a';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('푸른섬초등학교 분교장',w/2,44)},g,0,3.5,2.04)}
    B(.08,6,.08,0xc8c8d0,2,3,-7,{ns:true});canvasPlane(1.2,.8,120,80,(c,w,h)=>{c.fillStyle='#fafafa';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.beginPath();c.arc(w/2,h/2,18,PI,0);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(w/2,h/2,18,0,PI);c.fill()},k.root,2.62,5.4,-7);
    for(let i=0;i<3;i++){B(.08,1.2+i*.3,.08,0x5a5a62,-12+i*1.4,(1.2+i*.3)/2,2,{ns:true});B(.08,1.2+i*.3,.08,0x5a5a62,-12+i*1.4+1.2,(1.2+i*.3)/2,2,{ns:true});B(1.3,.06,.06,0xc8c8d0,-12+i*1.4+.6,1.2+i*.3,2,{ns:true})}
    /* 마음 버스: 파스텔 버스, 펼친 차양, 안쪽이 보이는 문, 하트 */
    const BX=4.6,BZ=-1.6;{const g=new THREE.Group();g.position.set(BX,0,BZ);k.root.add(g);const s=Bx(g);
      s(9,3,2.8,0xffd8e0,0,1.9,0);s(9.02,.6,2.82,0x8ac8a8,0,.7,0,{ns:true});s(9.02,.25,2.82,0xffffff,0,3.3,0,{ns:true});
      for(let i=0;i<5;i++)s(1.2,1,.04,0xbfe4ff,-3.2+i*1.5,2.3,1.42,{ns:true});s(1,2.3,.06,0xfff4e0,3.6,1.5,1.42,{ns:true});
      for(const x of[-3,3])for(const z of[-1.42,1.42]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.3,18),new THREE.MeshLambertMaterial({color:0x2a2a32}));w.rotation.x=PI/2;w.position.set(x,.55,z);g.add(w)}
      canvasPlane(5,.8,500,80,(c,w,h)=>{c.fillStyle='#ffd8e0';c.fillRect(0,0,w,h);c.fillStyle='#c84a6a';c.font="bold 46px 'Malgun Gothic',sans-serif";c.fillText('♥ 찾아가는 마음 버스',10,58)},g,-1.2,1.35,1.43);
      const aw=s(4.4,.08,2,0x8ac8a8,-1,3.1,2.4);aw.rotation.x=-.25;for(const x of[-3,1])s(.06,3,.06,0xd8d8d0,x,1.5,3.3,{ns:true})}
    /* 차양 아래 상담 자리: 작은 탁자 · 의자 두 개 · 감정 카드 */
    B(1,.06,1,0xf4ead8,2.6,.62,2.2);B(.08,.6,.08,0x8a6a4a,2.6,.3,2.2,{ns:true});k.chair(2,2.6,0x8ac8a8);
    const cards=[];for(let i=0;i<6;i++){const c=B(.14,.01,.2,[0xff8a8a,0xffd447,0x8ad0ff,0x9ae89a,0xc8a8f8,0xffb07a][i],2.3+(i%3)*.18,.66,2+Math.floor(i/3)*.24,{ns:true});cards.push(c)}
    k.npc(2,2.6,PI*.75,'sit',true,10,KID(0x6ab0ff));
    /* 차례를 기다리는 아이들 · 선생님 · 동네 할머니 */
    const line=[];for(let i=0;i<5;i++)line.push({x:-1-i*1,z:3.6+(i%2)*.2,yaw:PI/2,top:[0xff8ab8,0xffd447,0x7ad07a,0x6ab0ff,0xff9a4a][i],bottom:0x3a4a6a,ph:i});PEOPLE(k,line,{anim:'still'});
    k.npc(-6,3.2,PI*.4,'wave',false,44,SOFT(0xe8d8c8));k.npc(10,3,-PI*.5,'idle',false,72,GKOUT(0x8a6a9a,0x4a4a56));
    /* 갈매기 · 풍선 */
    const gulls=[];for(let i=0;i<4;i++){const g=new THREE.Group();k.root.add(g);const s=Bx(g);s(.5,.06,.12,0xf4f4f6,-.25,0,0).rotation.z=.3;s(.5,.06,.12,0xf4f4f6,.25,0,0).rotation.z=-.3;gulls.push(g)}
    const balloons=[];for(let i=0;i<4;i++){B(.01,1.4,.01,0xf4f4f6,-.6+i*.3,3.9,BZ+1.4,{ns:true});balloons.push(SPH(k,.22,[0xff8ab8,0xffd447,0x8ad0ff,0x9ae89a][i],-.6+i*.3,4.7,BZ+1.4,0x2a1a1a))}
    k.ticks.push(T=>{gulls.forEach((g,i)=>{const a=T*.3+i*1.6;g.position.set(Math.cos(a)*10,8+Math.sin(T+i)*.4,-8+Math.sin(a)*4);g.rotation.y=-a;g.children.forEach((w,j)=>w.rotation.z=(j?-1:1)*(.3+Math.sin(T*6+i)*.3))});
      balloons.forEach((b,i)=>{b.position.x=-.6+i*.3+Math.sin(T*1.2+i)*.08});cards[(Math.floor(T*.5))%6].position.y=.66+Math.abs(Math.sin(T*3))*.03});GFIN(k)});

  /* 3단계: 회복적 대화 서클 — 둥글게 놓인 의자, 가운데 토킹 피스(말하는 차례를 정하는 돌), 양쪽 가족, 진행하는 나 */
  W(()=>{const k=init(GK('counsel_circle',16,13,4.2,0xb89a72,0xeee6d8,0x8a6a4a,'wood',{pos:[0,6.8,7.6],look:[0,.6,-.8]},{hemi:1,sun:.45},0xeee6d8,{x:0,y:0,z:-2.6,yaw:0}));const{B,M,zb}=k;
    /* 둥근 러그 + 가운데 꽃·초·토킹 피스 */
    const rug=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.03,40),new THREE.MeshLambertMaterial({color:0xd8c0a0}));rug.position.set(0,.02,0);k.root.add(rug);
    const rug2=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.035,40),new THREE.MeshLambertMaterial({color:0xc8a888}));rug2.position.set(0,.025,0);k.root.add(rug2);
    CYL(k,.6,.6,.04,0xf4ead8,0,.05,0);for(let i=0;i<5;i++)SPH(k,.1,[0xffd447,0xff8ab8,0xffffff,0xffb07a,0xc8a8f8][i],Math.cos(i*1.26)*.3,.15,Math.sin(i*1.26)*.3,0x2a1a1a);
    CYL(k,.06,.06,.2,0xfff4e0,0,.17,0);const flame=G(k,.04,.08,.04,0xffb84a,0,.32,0);k.lamp(0,.5,0,0xffb870,.6,4);
    /* 의자 8개 둥글게: 나(진행자) · 피해 학생 · 엄마 · 가해 학생 · 아빠 · 담임 · 학생부장 · 빈 자리 */
    const R=2.6,who=[
      null,                                                         // 0: 나(진행자, 북쪽 자리 = 주인공 스폰)
      [false,15,KID(0xf4f4f6,0x2a3a5a)],[false,44,SOFT(0xd8a8c8)],    // 피해 학생 · 어머니
      [true,46,SOFT(0x6a8a6a)],                                     //
      [true,15,KID(0xf4f4f6,0x2a3a5a)],[false,42,SOFT(0xa8c8e8)],    // 가해 학생 · 어머니
      [true,38,GKSUIT(0x3a4a5a)],[true,52,GKSUIT(0x2a2a3a)]];
    const ang=i=>-PI/2+i*PI*2/8;   // 0번이 z- 쪽(카메라 맞은편)
    for(let i=0;i<8;i++){const a=ang(i),x=Math.cos(a)*R,z=Math.sin(a)*R;k.chair(x,z,0x8ab0a0);
      if(who[i])k.npc(x,z,Math.atan2(-x,-z),'sit',who[i][0],who[i][1],who[i][2])}
    /* 토킹 피스: 지금 말하는 사람 손에서 손으로 */
    const stone=SPH(k,.09,0x6a8aa8,0,.9,0,0x0a1a2a);stone.scale.y=.7;
    const speak=[2,0,5,4,1];
    /* 벽: 서클 약속 · 감정 단어 · 창문 · 화분 */
    canvasPlane(3.6,1.8,360,180,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#8a6a4a';c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#5a3a22';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('우리의 약속',w/2,40);c.font="20px 'Malgun Gothic',sans-serif";
      ['돌을 든 사람만 말해요','끝까지 들어 줘요','비난 대신 내 마음을','말하지 않아도 괜찮아요'].forEach((t,i)=>c.fillText(t,w/2,76+i*26))},k.root,-3.6,2.2,zb+.06);
    canvasPlane(3,1.2,300,120,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);const words=['속상해','무서웠어','미안해','억울해','고마워','외로웠어','다시'];words.forEach((t,i)=>{c.fillStyle=['#ff8a8a','#8ab0e8','#7ac07a','#c88ae8','#ffb04a','#8a8a9a','#4aa8a8'][i];c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText(t,14+(i%4)*72,40+Math.floor(i/4)*50)})},k.root,3.6,2.4,zb+.06);
    k.win(-6.6,2,-1,.1,1.4,0xbfe4ff);k.plant(6.6,zb+.8,1.2);k.plant(-6.6,zb+.8,1);
    /* 티슈 · 물 · 기록하지 않는다는 뜻의 덮어 둔 노트 */
    for(const i of[2,4]){const a=ang(i)+.3,x=Math.cos(a)*(R+.4),z=Math.sin(a)*(R+.4);B(.24,.14,.14,0xf4f4f6,x,.07,z,{ns:true});CYL(k,.05,.05,.16,0xbfe4ff,x+.2,.08,z,0)}
    k.sign('회복적 대화 모임 · 학교폭력 화해 조정',0,3.5,zb+.08,5,.4,'#5a3a22','#f4ead8',22);
    k.ticks.push(T=>{flame.scale.y=.8+Math.abs(Math.sin(T*8))*.4;const n=speak.length,u=(T*.12)%n,i0=Math.floor(u),f=u-i0,a=ang(speak[i0]),b=ang(speak[(i0+1)%n]);
      const r=f<.8?R-.35:R-.35-Math.sin((f-.8)/.2*PI)*1.2;const aa=f<.8?a:a+(((b-a+PI*3)%(PI*2))-PI)*((f-.8)/.2);stone.position.set(Math.cos(aa)*r,.95+(f<.8?Math.sin(T*2)*.02:Math.sin((f-.8)/.2*PI)*.3),Math.sin(aa)*r)});GFIN(k)});
})();
