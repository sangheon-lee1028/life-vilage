/* ===== 텅 비어 보이던 장소 채우기: 병실 · 북카페 · 출석 정지 방 · 헌혈의 집 · 영화관 · 쇼핑몰 · 골목 · 옥상 · 봉사 마당 =====
 * 사람이 서고 걷는 자리는 비워 두고, 벽에 붙이거나 구석에 놓는다. */
(function(){
  const PI=Math.PI,F="'Malgun Gothic',sans-serif";
  const kit=(root,B)=>{
    const M=(g,c,x,y,z,em)=>{const m=new THREE.Mesh(g,em?new THREE.MeshLambertMaterial({color:c,emissive:em}):mat(c));m.position.set(x,y,z);m.castShadow=true;root.add(m);return m};
    const cyl=(a,b,h,n)=>cylOf(a,b,h,n||16);
    const plant=(x,z,s)=>{B(.6*s,.6*s,.6*s,0xb8683a,x,.3*s,z,{ns:true});B(.85*s,1*s,.85*s,0x3f9a4a,x,1.1*s,z,{ns:true})};   // 화분 모양은 장면을 열 때 자동으로 둥글게 바뀐다
    /* 벽에 붙는 그림: side 'L' 왼쪽 벽(x), 'K' 뒷벽(z) */
    const pic=(side,wall,u,y,w,h,draw,frame)=>{const L=side==='L';B(L?.06:w+.14,h+.14,L?w+.14:.06,frame||0x4a3a2a,L?wall+.05:u,y,L?u:wall+.05,{ns:true});
      return canvasPlane(w,h,Math.round(w*130),Math.round(h*130),draw,root,L?wall+.09:u,y,L?u:wall+.09,L?PI/2:0)};
    const note=(bg,title,lines,tc)=>(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.fillStyle=tc||'#2a3a4a';c.font='bold '+Math.round(h*.16)+'px '+F;c.fillText(title,w/2,h*.2);
      c.font=Math.round(h*.09)+'px '+F;(lines||[]).forEach((t,i)=>c.fillText(t,w/2,h*(.42+i*.15)))};
    const view=night=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,night?'#0e1836':'#7cc0f0');g.addColorStop(1,night?'#2a3a66':'#eaf7ff');c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<7;i++){const bw=w/7,bh=h*(.22+((i*37)%5)*.07);c.fillStyle=night?'#111a2e':['#c8a890','#9ab0c8','#d8c8a0','#a8c0a8'][i%4];c.fillRect(i*bw,h-bh,bw-3,bh);c.fillStyle=night?'#ffd870':'#ffffff';for(let k=0;k<3;k++)for(let j=0;j<4;j++)if((i+k+j)%3)c.fillRect(i*bw+5+k*(bw-12)/3,h-bh+6+j*14,5,7)}
      c.strokeStyle='#f4f0e8';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h*.45);c.lineTo(w,h*.45);c.stroke()};
    const clock=(side,wall,u,y)=>pic(side,wall,u,y,.7,.7,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#333';c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,w/2-7,0,PI*2);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.22);c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.56);c.stroke()},0x2a2a30);
    const floor=(w,d,x,z,draw,y)=>{const m=canvasPlane(w,d,Math.round(w*60),Math.round(d*60),draw,root,x,y||.024,z);m.rotation.x=-PI/2;return m};
    const rug=(w,d,x,z,c1,c2)=>floor(w,d,x,z,(c,cw,ch)=>{c.fillStyle=c1;c.fillRect(0,0,cw,ch);c.strokeStyle=c2;c.lineWidth=8;c.strokeRect(10,10,cw-20,ch-20);c.lineWidth=2;c.strokeRect(24,24,cw-48,ch-48)});
    /* 낮은 장식장: 벽에 붙이고 위에 작은 물건 */
    const cabinet=(side,wall,u,len,body,top)=>{const L=side==='L',P=(a,h,d,c,du,y,out)=>B(L?d:a,h,L?a:d,c,L?wall+out:u+du,y,L?u+du:wall+out,{ns:true});
      P(len,.95,.55,body,0,.48,.32);P(len+.12,.08,.66,top,0,1.0,.32);const n=Math.max(2,Math.round(len/.6));
      for(let i=0;i<n;i++){const du=-len/2+(i+.5)*len/n;P(len/n-.08,.72,.03,top,du,.5,.61);P(.08,.08,.05,0x6a5a4a,du+len/n*.25,.55,.64)}};
    const bottles=(side,wall,u,y,n,cols)=>{for(let i=0;i<n;i++){const du=(i-(n-1)/2)*.24;M(cyl(.07,.08,.26+((i*7)%3)*.06,10),cols[i%cols.length],side==='L'?wall+.32:u+du,y+.16,side==='L'?u+du:wall+.32)}};
    return {M,cyl,plant,pic,note,view,clock,floor,rug,cabinet,bottles};
  };

  /* 🤒 병실 · 아픈 날: 창, 안내문, 약장, 시계 */
  const ILL=[['ill_appendix',9,8,'수술 전 안내',['금식 8시간','손발톱 화장 지우기','보호자 서명'],0xf4f8f6],
    ['ill_pox',9,8,'긁지 않기!',['손톱 짧게','시원하게','약 바르기'],0xfff4f0],
    ['ill_flu',9,8,'감기에는',['따뜻한 물','푹 자기','손 씻기'],0xf0f6ff],
    ['ill_gastro',10,8,'배탈 났을 때',['미음부터 천천히','물 자주 마시기','찬 음식 피하기'],0xf4fff6],
    ['ill_allergy',9,6,'알레르기 주의',['원인 음식 확인','약 챙기기','숨차면 호출'],0xfff6f6],
    ['ill_ear',9,8,'귀 건강',['면봉 깊이 X','이어폰 1시간만','물 들어가면 말리기'],0xf4faff],
    ['ill_chest',11,9,'응급 처치',['즉시 119','편히 기대앉기','옷 느슨하게'],0xfff4f4],
    ['ill_dental',9,8,'치아 튼튼',['하루 3번 양치','치실 쓰기','6개월마다 검진'],0xf4fcff],
    ['ill_eye',9,8,'눈이 편해지려면',['20분마다 먼 곳 보기','비비지 않기','밝은 곳에서'],0xf8f6ff]];
  for(const [key,W,D,title,lines,paper] of ILL)aug(key,(root,B)=>{
    const k=kit(root,B),x=-W/2,z=-D/2,hex='#'+paper.toString(16).padStart(6,'0');
    k.pic('L',x,-D*.18,2.35,2.4,1.6,k.view(key==='ill_chest'),0xf4f0e8);
    B(.3,.08,2.7,0xf4f0e8,x+.15,1.46,-D*.18,{ns:true});k.plant(x+.45,z+.6,.8);
    k.pic('L',x,D*.12,2.1,1.1,1.45,k.note(hex,title,lines),0x8a9aa8);
    k.cabinet('L',x,D*.36,1.7,0xe8ecf0,0xb8c4cc);
    k.bottles('L',x,D*.36,1.04,5,[0x6ab8e8,0xf4f4f4,0xe89a6a,0x8ad0a0]);
    k.clock('L',x,D*.36,2.45);
  });

  /* 📚 북카페 데이트 (11x9): 책장 · 창 · 러그 · 늘어뜨린 등 */
  aug('date_book',(root,B)=>{
    const k=kit(root,B),x=-5.5,z=-4.5;
    for(const u of[-3.2,2.9]){B(2.8,3.2,.45,0x6a4a2a,u,1.6,z+.25);for(let r=0;r<4;r++){B(2.6,.06,.5,0x8a6a42,u,.38+r*.74,z+.28,{ns:true});for(let i=0;i<10;i++)B(.19,.46+((i+r)%3)*.07,.34,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3a9a7a,0x9a5acc,0xd8d0c0][(i*5+r)%6],u-1.15+i*.25,.66+r*.74,z+.36,{ns:true})}}
    k.pic('K',z,-.15,2.3,2.4,1.7,k.view(false),0x6a4a2a);
    k.pic('L',x,3.4,2.4,1.3,.9,k.note('#3a2a1c','BOOK CAFE',['아메리카노  3.5','레몬차  4.0','조용히 읽어요'],'#ffe8b8'));
    k.rug(4.6,3.4,0,-.2,'#7a4a3a','#e8c890');
    for(const u of[-.5,.6]){B(.03,1,.03,0x2a1a10,u,3.5,-.3,{ns:true});k.M(k.cyl(.12,.34,.28),0xe8b860,u,2.9,-.3,0x6a4a10)}
    k.plant(x+.6,z+.7,1.1);k.plant(4.8,z+.7,1);
  });

  /* ✍️ 출석 정지 (10x8): 쓸쓸한 방. 빛 그림자 · 규칙표 · 달력 · 버린 종이 */
  aug('school_suspend',(root,B)=>{
    const k=kit(root,B),x=-5,z=-4;
    k.pic('L',x,-1.6,2.2,1.4,1.7,k.note('#f4f0e0','생활 규칙',['1. 지각하지 않기','2. 친구를 존중하기','3. 폭력은 안 돼요']),0x6a5a4a);
    k.pic('L',x,1.4,2.2,1.1,1.2,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#8a2a2a';c.fillRect(0,0,w,h*.2);c.strokeStyle='#999';for(let i=0;i<5;i++)for(let j=0;j<4;j++){const px=8+i*(w-16)/5,py=h*.26+j*h*.17;c.strokeRect(px,py,(w-16)/5-3,h*.14);if(j*5+i<8){c.beginPath();c.moveTo(px+3,py+3);c.lineTo(px+(w-16)/5-7,py+h*.14-3);c.stroke()}}},0x6a5a4a);
    k.floor(3.4,2.6,1.4,-.4,(c,w,h)=>{c.fillStyle='rgba(255,236,190,.28)';for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.beginPath();const px=i*w*.46+w*.08,py=j*h*.48;c.moveTo(px+w*.12,py);c.lineTo(px+w*.48,py);c.lineTo(px+w*.36,py+h*.42);c.lineTo(px,py+h*.42);c.fill()}});
    k.M(k.cyl(.3,.24,.6),0x5a6a7a,3.9,.3,-3.3);for(let i=0;i<6;i++){const a=i*2.4;k.M(sphOf(.11),0xf4f0e4,3.9+Math.cos(a)*(.45+i*.07),.11,-3.3+Math.abs(Math.sin(a))*(.3+i*.06))}
    k.cabinet('K',z,2.2,1.6,0x7a5a3a,0xa8865a);
  });

  /* 🩸 헌혈의 집 (10x6): 안내판 · 간식대 · 냉장고 */
  aug('blooddrive',(root,B)=>{
    const k=kit(root,B),x=-5,z=-3;
    k.pic('L',x,-1.3,2.1,1.5,1.25,k.note('#fff4f4','헌혈 전 확인',['신분증 챙기기','식사 꼭 하기','잠 충분히 자기'],'#b01a2a'),0xcc3a4a);
    k.pic('L',x,.6,2.1,1.5,1.25,k.note('#cc2f3f','생명 나눔',['당신의 한 봉지가','누군가의 하루'],'#ffffff'),0xf4f4f4);
    k.cabinet('L',x,-1.9,1.5,0xf4f4f4,0xcc3a4a);k.bottles('L',x,-1.9,1.04,5,[0xffb040,0xe86a8a,0x8ac84a]);
    k.plant(x+.55,z+.55,.85);
  });

  /* 🎬 영화관: 상영 중인 화면 · 벽 조명 · 비상구 */
  aug('cinema',(root,B)=>{
    canvasPlane(9.6,4.6,768,368,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2a6a');g.addColorStop(.55,'#e87a5a');g.addColorStop(.75,'#ffd08a');g.addColorStop(1,'#20304a');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle='#fff2c0';c.beginPath();c.arc(w*.68,h*.58,46,0,PI*2);c.fill();
      c.fillStyle='#2a2448';c.beginPath();c.moveTo(0,h*.76);c.lineTo(w*.18,h*.46);c.lineTo(w*.34,h*.7);c.lineTo(w*.5,h*.52);c.lineTo(w*.72,h*.76);c.fill();
      c.fillStyle='#141a30';c.fillRect(0,h*.75,w,h*.25);c.fillStyle='rgba(255,220,160,.5)';for(let i=0;i<14;i++)c.fillRect(w*.68-60+((i*47)%120),h*.78+i*5,34,2);
      c.fillStyle='#0a0a14';for(const [px,s] of[[w*.3,1],[w*.36,.9]]){c.beginPath();c.arc(px,h*.7,11*s,0,PI*2);c.fill();c.fillRect(px-10*s,h*.73,20*s,40*s)}
      c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,h*.88,w,h*.12);c.fillStyle='#fff';c.font='bold 26px '+F;c.textAlign='center';c.fillText('"우리, 다음 여름에도 올까?"',w/2,h*.95)},root,0,3.4,-5.56);
    for(const u of[-6,6])B(.18,5,.18,0x6a1a2a,u,2.8,-5.6,{ns:true});
    for(let i=0;i<4;i++){const u=-3.6+i*2.6;glow(.06,.22,.3,0xffb060,-6.88,3,u,root);B(.14,.14,.4,0x5a3a2a,-6.9,2.82,u,{ns:true})}
    canvasPlane(.9,.4,120,54,(c,w,h)=>{c.fillStyle='#1a8a4a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 30px '+F;c.textAlign='center';c.textBaseline='middle';c.fillText('비상구',w/2,h/2)},root,-6.82,1.6,4.4,PI/2);
  });

  /* 🛍️ 쇼핑몰 (20x14): 분수 · 왼쪽 가게 · 현수막 · 둥근 나무 */
  aug('mall',(root,B,o,tick)=>{
    const k=kit(root,B),x=-10,z=-7;
    root.traverse(m=>{if(m.isMesh&&m.geometry.type==='SphereGeometry'&&m.geometry.parameters.radius===.9&&m.position.y<2){const p=m.position;m.visible=false;B(1.2,1.2,1.2,0x3f9a4a,p.x,p.y+.45,p.z,{ns:true});B(1,.6,1,0xb8683a,p.x,.8,p.z,{ns:true})}});
    for(const [u,c,t] of[[-4.2,0xe86a8a,'CAFE'],[-.6,0x4a9a8a,'TOY']]){B(.3,3.4,3.1,c,x+.25,1.7,u);B(.1,1.9,2.4,0xdfeef8,x+.45,1.25,u,{ns:true});B(.8,.14,3.2,0xfff4e8,x+.75,2.4,u,{ns:true});
      canvasPlane(2.2,.6,240,66,(cx,w,h)=>{cx.fillStyle='#2a2a32';cx.fillRect(0,0,w,h);cx.fillStyle='#fff';cx.font='bold 40px '+F;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(t,w/2,h/2+2)},root,x+.42,2.95,u,PI/2)}
    for(let i=0;i<3;i++){const u=-5+i*5;B(.04,.7,.04,0x888888,u,5.9,z+1,{ns:true});canvasPlane(1.3,1.8,130,180,(c,w,h)=>{c.fillStyle=['#e8485a','#2a6ac8','#e89a2a'][i];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.font='bold 38px '+F;c.fillText(['SALE','NEW','1+1'][i],w/2,70);c.font='bold 22px '+F;c.fillText(['~50%','신상품','이번 주'][i],w/2,120)},root,u,4.7,z+1)}
    k.M(k.cyl(1.35,1.45,.5,28),0xd8d0c4,0,.25,1.2);k.M(k.cyl(1.15,1.15,.06,28),0x6ac8f0,0,.52,1.2,0x123a4a);k.M(k.cyl(.16,.28,.8),0xd8d0c4,0,.9,1.2);k.M(k.cyl(.55,.3,.18,20),0xd8d0c4,0,1.36,1.2);
    const drops=[];for(let i=0;i<14;i++)drops.push(k.M(sphOf(.06),0xbfeaff,0,1.6,1.2,0x2a5a7a));
    tick(T=>drops.forEach((d,i)=>{const u=(T*.8+i/14)%1,a=i*2.4;d.position.set(Math.cos(a)*u*.85,1.5+Math.sin(u*PI)*.55-u*.9,1.2+Math.sin(a)*u*.85)}));
    k.floor(5.2,5.2,0,1.2,(c,w,h)=>{c.strokeStyle='#c8a860';c.lineWidth=7;for(const r of[.47,.38]){c.beginPath();c.arc(w/2,h/2,w*r,0,PI*2);c.stroke()}},.02);
  });

  /* 🌃 뒷골목: 둘러싼 건물 · 자판기 · 상자와 쓰레기봉투 · 물웅덩이 · 전깃줄 */
  aug('alley',(root,B)=>{
    const k=kit(root,B);root.userData.room={open:1};   // 건물을 뒤와 왼쪽에 두었으니 카메라도 그쪽을 본다
    const house=(side,u,w,h,c,seed)=>{const L=side==='L',P=(a,hh,d,col,du,y,out,em)=>{const m=B(L?d:a,hh,L?a:d,col,L?-10.6+out:u+du,y,L?u+du:-10.6+out,{ns:true});return m};
      P(w,h,1.2,c,0,h/2,0);P(w+.25,.25,1.5,0x14161e,0,h+.1,0);
      for(let r=0;r<Math.floor((h-1.6)/1.5);r++)for(let i=0;i<Math.floor(w/1.4);i++){const du=-w/2+.8+i*1.35,y=2.2+r*1.5,on=(seed+r*3+i*5)%4===0;
        P(.78,.9,.04,0x2a2e3c,du,y,.62);if(on)glow(L?.04:.62,.74,L?.62:.04,0xffd27a,L?-9.94:u+du,y,L?u+du:-9.94,root);else P(.62,.74,.05,0x3a4660,du,y,.63);P(.9,.08,.2,0x4a4e5c,du,y-.5,.68)}
      P(.9,1.9,.06,0x3a2a22,-w/4,.95,.63);P(1.1,.12,.5,0x5a2a30,-w/4,2.1,.8);P(.7,.45,.35,0x8a8e98,w/4,2.0,.78)};
    house('K',-6.6,5.6,6.4,0x3a2e34,1);house('K',-.4,6,7.6,0x2c3040,2);house('K',6.2,6,5.6,0x34302a,3);
    house('L',-6,5.4,5.8,0x30343e,2);house('L',0,5.6,7,0x3c2c30,0);house('L',5.8,5.2,5,0x2a303a,1);
    B(1.2,2.2,.8,0xc83a3a,-8.6,1.1,-8.6);glow(.9,1.1,.04,0xbfe8ff,-8.6,1.45,-8.18,root);for(let i=0;i<9;i++)B(.16,.26,.05,[0xffd23f,0xe85a5a,0x5ac87a][i%3],-8.9+(i%3)*.3,1.05+Math.floor(i/3)*.36,-8.14,{ns:true});
    for(const [x,z,s] of[[4.2,-8.6,1],[5,-8.2,.8],[-9,2.6,1],[-8.8,3.8,.75]]){k.M(sphOf(.45),0x1a1c24,x,.35*s,z).scale.set(s,s*.85,s);k.M(coneOf(.14,.24,8),0x1a1c24,x,.78*s,z)}
    for(const [x,y,z,s,c] of[[-9,.45,-3,.9,0x8a6a42],[-9,1.25,-3.1,.7,0x9a7a4a],[-8.9,.35,-1.9,.7,0x7a5a3a]]){B(s,s,s,c,x,y,z);B(s+.02,s*.14,s*.2,0xc8a86a,x,y,z,{ns:true})}
    k.floor(3.2,2,1.6,-2.6,(c,w,h)=>{for(const [px,py,rx,ry] of[[.4,.5,.36,.34],[.66,.6,.26,.24]]){const g=c.createRadialGradient(w*px,h*py,0,w*px,h*py,w*rx);g.addColorStop(0,'rgba(120,150,210,.55)');g.addColorStop(1,'rgba(60,80,130,0)');c.fillStyle=g;c.beginPath();c.ellipse(w*px,h*py,w*rx,h*ry,0,0,PI*2);c.fill()}},.07);
    B(.18,6.4,.18,0x4a4640,-9.2,3.2,-8.4);for(const y of[5.6,6.1]){B(15,.035,.035,0x0a0a0e,-1.7,y,-8.4,{ns:true});B(.035,.035,14,0x0a0a0e,-9.2,y,-1.4,{ns:true})}
    canvasPlane(1.6,1,160,100,(c,w,h)=>{c.fillStyle='#e8e0c8';c.fillRect(0,0,w,h);c.fillStyle='#8a2a2a';c.font='bold 24px '+F;c.textAlign='center';c.fillText('쓰레기 투기 금지',w/2,42);c.fillStyle='#444';c.font='16px '+F;c.fillText('CCTV 녹화 중',w/2,74)},root,-2.6,2.4,-9.95);
  });

  /* 🌆 옥상에서 친구와 (bff_hang): 줄 전구 · 물탱크 · 실외기 · 돗자리 · 화분 */
  aug('bff_hang',(root,B,o,tick)=>{
    const k=kit(root,B);
    for(const x of[-6,6]){B(.14,3.8,.14,0x5a4a3a,x,1.9,-3.4)}
    const bulbs=[];for(let i=0;i<=16;i++){const u=i/16,x=-6+u*12,y=3.7-Math.sin(u*PI)*.55;if(i<16){const u2=(i+1)/16,y2=3.7-Math.sin(u2*PI)*.55,s=B(Math.hypot(.75,y2-y),.025,.025,0x2a2a30,x+.375,(y+y2)/2,-3.4,{ns:true});s.rotation.z=Math.atan2(y2-y,.75)}
      bulbs.push(glow(.14,.18,.14,[0xffd870,0xff9ab0,0x9ad8ff,0xb8ff9a][i%4],x,y-.14,-3.4,root))}
    tick(T=>bulbs.forEach((b,i)=>b.visible=Math.sin(T*2.2+i*1.9)>-.93));
    k.rug(3.2,2.2,2.8,-.2,'#c85a4a','#ffe0b0');
    for(const [x,z,c] of[[2.3,-.3,0xe8a040],[2.9,.2,0x5ac87a],[3.4,-.5,0xf4f4f4]])k.M(k.cyl(.11,.11,.34),c,x,.19,z);
    for(const [x,z] of[[-5,-6],[7,-4.5]]){for(const dx of[-.55,.55])for(const dz of[-.55,.55])B(.12,1,.12,0x6a6a72,x+dx,.5,z+dz,{ns:true});k.M(k.cyl(.95,.95,1.5,20),0xd8c870,x,1.75,z);k.M(coneOf(1.05,.45,20),0xb8a850,x,2.72,z)}
    for(const x of[-8,-6.6]){B(1.2,.9,.7,0xdcdcd8,x,.45,1);k.M(k.cyl(.3,.3,.05,18),0x6a6e76,x,.5,1.37).rotation.x=PI/2}
    k.plant(-4.2,-3.6,1);k.plant(4.6,-3.8,.85);k.plant(5.6,-3.4,.65);
  });

  /* 🧹 학교 봉사 마당: 화단 · 국기 게양대 · 축구 골대 · 낙엽 */
  aug('school_service',(root,B)=>{
    const k=kit(root,B);
    for(const x of[-7,-1,5]){B(4,.36,1.3,0xb8765a,x,.18,-6.8);B(3.7,.1,1,0x5a4030,x,.38,-6.8,{ns:true});for(let i=0;i<11;i++){const px=x-1.65+i*.33,pz=-6.8+((i%3)-1)*.26;B(.05,.3,.05,0x3a8a4a,px,.55,pz,{ns:true});k.M(sphOf(.13),[0xff7a9a,0xffd23f,0xffffff,0xd88af0][(i+Math.abs(x))%4],px,.75,pz)}}
    B(.14,6,.14,0xd8dce0,9.4,3,-6);B(1.6,1,.05,0xf4f4f4,10.25,5.4,-6,{ns:true});k.M(k.cyl(.28,.28,.07,20),0xcc3a4a,10.25,5.4,-6).rotation.x=PI/2;
    for(const x of[-13,-9]){B(.14,2.2,.14,0xf4f4f4,x,1.1,-10)}B(4.14,.14,.14,0xf4f4f4,-11,2.2,-10);for(let i=0;i<8;i++)B(.03,2.2,.03,0xc8ccd0,-12.8+i*.52,1.1,-10.7,{ns:true});
    for(let i=0;i<60;i++){const x=-10+((i*73)%200)/10,z=-4.6+((i*41)%90)/10;B(.22,.02,.16,[0xe8a838,0xc86a2a,0xf0c850,0xa85a2a][i%4],x,.05,z,{ns:true}).rotation.y=i*1.3}
  });
  /* 👩‍🍳 주방: 선반에 걸린 냄비 · 국자 */
  aug('work_kitchen',(root,B)=>{
    const k=kit(root,B);
    for(let i=0;i<8;i++){const x=-4+i*1.1;B(.04,.45,.04,0x55585e,x,2.95,-4.34,{ns:true});const m=k.M(k.cyl(.24+(i%3)*.05,.2+(i%3)*.04,.18,16),[0xc87a3a,0x3a3a44,0xb8bcc4][i%3],x,2.6,-4.3);m.rotation.x=PI/2;B(.08,.3,.06,0x2a2a30,x,2.25,-4.3,{ns:true})}
  });
  /* 🌌 오로라 들판: 일렁이는 빛 커튼 · 설산 · 눈 덮인 나무 · 눈 둔덕 */
  aug('aurora_field',(root,B)=>{
    const k=kit(root,B);
    [[-7,11,-19,'#4affa0',26,9],[6,12.5,-21,'#8a7aff',24,10],[1,9,-17,'#4ad8ff',20,6]].forEach(([x,y,z,col,w,h],n)=>{
      const m=canvasPlane(w,h,520,200,(c,cw,ch)=>{for(let i=0;i<cw;i+=4){const t=i/cw,base=ch*(.62+Math.sin(t*9+n*2)*.16+Math.sin(t*23+n)*.05),top=base-ch*(.34+.2*Math.abs(Math.sin(t*31+n*3)));const g=c.createLinearGradient(0,top,0,base);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.8,col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=.55*Math.sin(Math.PI*t)*(.55+.45*Math.abs(Math.sin(t*47+n)));c.fillStyle=g;c.fillRect(i,top,4,base-top)}},root,x,y,z);
      m.material.transparent=true;m.material.depthWrite=false;m.material.blending=THREE.AdditiveBlending});
    for(let i=0;i<7;i++){const x=-24+i*8,h=4+(i*3)%4;k.M(coneOf(5.4,h,5),0x2c3a5c,x,h/2-.1,-23);k.M(coneOf(2.2,h*.4,5),0xdce8f8,x,h*.8-.1,-23)}
    for(const [x,z,s] of[[-12,-9,1.2],[-10.5,-11,.9],[11,-10,1.3],[13,-7,.9],[-14,-3,1],[9,-13,.8]]){B(.3*s,.8*s,.3*s,0x4a2e1a,x,.4*s,z,{ns:true});for(let j=0;j<3;j++){k.M(coneOf((1.3-j*.32)*s,1.3*s,7),0x1e4a3a,x,(1.2+j*.7)*s,z);k.M(coneOf((.6-j*.13)*s,.45*s,7),0xe8f0f8,x,(1.7+j*.7)*s,z)}}
    for(const [x,z,r] of[[-7,3,1.1],[8,1,1.4],[3,-7,.9],[-2,-9,1.3],[11,4,.8]]){const m=k.M(new THREE.SphereGeometry(r,12,8),0xf0f6fc,x,0,z);m.scale.y=.3}
  });
  /* ⚓ 항구: 등대 · 드럼통 · 밧줄 · 부표 · 갈매기 · 물결 */
  aug('harbor',(root,B)=>{
    const k=kit(root,B);
    for(let i=0;i<5;i++)k.M(k.cyl(1.05-i*.11,1.16-i*.11,1.1,18),i%2?0xd83a3a:0xf4f0ea,14,.55+i*1.1,-12);k.M(k.cyl(.75,.75,.6,12),0xffe8a0,14,5.8,-12,0x806a30);k.M(coneOf(.95,.8,14),0xd83a3a,14,6.5,-12);k.M(k.cyl(1.6,2,.6,14),0x7a7a82,14,.1,-12);
    for(const [x,z,c] of[[-9,1.2,0x3a6aaa],[-8.2,1.6,0xcc4a3a],[-8.8,2.2,0x3a6aaa],[8.6,.6,0x4a9a5a],[9.4,1,0xcc4a3a]]){k.M(k.cyl(.38,.38,.9,16),c,x,.45,z);for(const y of[.2,.7])k.M(k.cyl(.4,.4,.06,16),0x2a2a30,x,y,z)}
    for(let i=0;i<7;i++){const t=k.M(new THREE.TorusGeometry(.3,.07,8,18),0xc8a870,-16+i*5.2,1.15,-2);t.rotation.x=Math.PI/2}
    for(const [x,z] of[[-2,-12],[2,-15],[11,-7],[-13,-6]]){k.M(k.cyl(.3,.45,.7,12),0xe85a2a,x,.3,z);k.M(new THREE.SphereGeometry(.2,10,8),0xf4f0ea,x,.85,z)}
    for(let i=0;i<6;i++){const x=-6+i*1.5,z=4+(i%2)*1.4;for(let j=0;j<6;j++)B(.07,1.04,.03,[0x2a5088,0x9a3636,0x367a44,0xb0862a][i%4],x-.55+j*.22,.6,z+.62,{ns:true});B(1.44,.06,1.24,0x3a3e48,x,1.22,z,{ns:true})}
    for(let i=0;i<30;i++)B(1.2+(i%3)*.5,.02,.1,0xa8d8f4,-22+(i*13)%44,.03,-8-((i*7)%17),{ns:true});
    for(const [x,y,z] of[[-6,5,-8],[-3,6,-11],[4,5.4,-9],[7,6.6,-13]]){for(const s of[-1,1])B(.55,.07,.16,0xffffff,x+s*.26,y,z,{ns:true}).rotation.z=s*.35;B(.18,.14,.34,0xffffff,x,y-.08,z,{ns:true})}
  });
  /* 🛫 활주로: 격납고 · 활주로 등 · 둥근 기수의 비행기 */
  aug('tarmac',(root,B)=>{
    const k=kit(root,B);
    for(const [x,z] of[[-5,-6],[6,-8]]){const f=k.M(k.cyl(.55,.55,5.2,16),0xc4cad4,x,1.35,z);f.rotation.z=Math.PI/2;const n=k.M(coneOf(.55,1.2,16),0x8a92a0,x+3.2,1.35,z);n.rotation.z=-Math.PI/2;
      const g=k.M(new THREE.SphereGeometry(.42,14,10),0x3a6a9a,x+1.6,1.72,z);g.scale.set(1.7,.9,.9);for(const s of[-1,1]){B(.2,.9,.2,0x555a62,x+s*.2,.45,z+s*.9,{ns:true});k.M(k.cyl(.22,.22,.2,12),0x1a1a1e,x+s*.2,.22,z+s*.9).rotation.x=Math.PI/2}}
    B(11,4,4,0x9aa4b0,-13,2,-13);const roof=k.M(new THREE.CylinderGeometry(2,2,11,18,1,false,0,Math.PI),0x6a7482,-13,4,-13);roof.rotation.z=Math.PI/2;B(8,3.2,.1,0x3a404c,-13,1.6,-10.95,{ns:true});
    for(let i=0;i<13;i++)for(const z of[.6,3.6])B(.16,.18,.16,0xffd860,-18+i*3,.09,z,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xffd860,emissive:0x907020});
  });
  /* ⛓️ 교도소 마당: 농구장 선과 골대 · 철봉 · 감시탑 (걷는 길 바깥에) */
  aug('prison_yard',(root,B)=>{
    const k=kit(root,B);
    k.floor(12,8,0,-1.4,(c,w,h)=>{c.fillStyle='#8f8a92';c.fillRect(0,0,w,h);c.strokeStyle='#f4f2ee';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.beginPath();c.moveTo(w/2,8);c.lineTo(w/2,h-8);c.stroke();c.beginPath();c.arc(w/2,h/2,h*.17,0,PI*2);c.stroke();for(const x of[8,w-8]){c.beginPath();c.arc(x,h/2,h*.3,x<w/2?-PI/2:PI/2,x<w/2?PI/2:PI*1.5);c.stroke()}},.09);
    B(.16,3,.16,0x55585e,-11,1.5,-1.4);B(.1,1,1.5,0xf4f4f0,-10.85,3,-1.4,{ns:true});B(.5,.06,.06,0xe8641a,-10.55,2.7,-1.4,{ns:true});
    for(const z of[-7,-5.4]){B(.12,2.3,.12,0x6a6e76,11.4,1.15,z)}B(.1,.1,1.7,0xb8bcc4,11.4,2.3,-6.2,{ns:true});
    for(const [x,z] of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])B(.2,5,.2,0x5a5e66,-13+x,2.5,-11+z);
    B(3,.2,3,0x6a6e76,-13,5,-11);B(2.6,1.5,2.6,0x8a8e96,-13,5.9,-11);B(2,.6,.06,0x9fd3f2,-13,6.1,-9.68,{ns:true});B(3.4,.25,3.4,0x3a3e46,-13,6.8,-11);
    k.M(new THREE.SphereGeometry(.28,16,12),0xe8641a,-1.5,.28,-2.6);
  });
  /* 🛖 산속 오두막: 깔개 · 장작 · 책장 · 등불 */
  aug('cabin',(root,B)=>{
    const k=kit(root,B);
    k.rug(4.8,3.4,1,.6,'#9a3a32','#f0d8a8');
    for(let i=0;i<9;i++){const row=i<4?0:i<7?1:2,n=row===0?i:row===1?i-4:i-7;const m=k.M(k.cyl(.13,.13,.8,10),i%2?0x8a5a32:0x7a4a26,-5+n*.27+row*.135,.14+row*.23,-3.5);m.rotation.x=PI/2}
    B(.36,2.2,2,0x6a4224,5.2,1.1,-1.4);for(let r=0;r<3;r++){B(.4,.06,1.9,0x8a5a32,5.14,.5+r*.62,-1.4,{ns:true});for(let i=0;i<7;i++)B(.26,.34+((i+r)%3)*.06,.16,[0xc85a4a,0x4a7ab0,0xe0b848,0x5a9a70][(i+r)%4],5.02,.72+r*.62,-2.2+i*.26,{ns:true})}
    k.pic('L',-5.5,.2,2.3,1.9,1.3,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4c890');g.addColorStop(1,'#d88a70');c.fillStyle=g;c.fillRect(0,0,w,h);for(const [col,y,p] of[['#7a6a8a',.45,.34],['#4a5a60',.62,.66]]){c.fillStyle=col;c.beginPath();c.moveTo(0,h);c.lineTo(w*p,h*y*.6);c.lineTo(w,h);c.fill()}c.fillStyle='#2a3a30';for(let i=0;i<9;i++){const x=i*w/8;c.beginPath();c.moveTo(x-12,h);c.lineTo(x,h*.68);c.lineTo(x+12,h);c.fill()}});
    B(.3,.4,.3,0x3a2a1a,2.35,1.22,1.75,{ns:true});glow(.2,.26,.2,0xffc860,2.35,1.22,1.75,root);
  });
  /* 🏢 넓고 어두운 방: 바닥이 휑하지 않게 구획선·러그·낮은 가구를 가장자리에 놓는다 (가운데 주인공 자리는 비움) */
  const tiles=(k,w,d,z,a,b,line)=>k.floor(w,d,0,z,(c,cw,ch)=>{const s=60*1.6;for(let j=0;j*s<ch;j++)for(let i=0;i*s<cw;i++){c.fillStyle=(i+j)%2?a:b;c.fillRect(i*s,j*s,s,s)}c.strokeStyle=line;c.lineWidth=3;for(let i=0;i*s<=cw;i++){c.beginPath();c.moveTo(i*s,0);c.lineTo(i*s,ch);c.stroke()}for(let j=0;j*s<=ch;j++){c.beginPath();c.moveTo(0,j*s);c.lineTo(cw,j*s);c.stroke()}},.018);
  const crates=(B,x,z,c1,c2)=>{B(1,.7,.8,c1,x,.35,z);B(1.04,.1,.84,c2,x,.72,z,{ns:true});B(.8,.55,.7,c1,x+.1,1.05,z-.05);B(.84,.08,.74,c2,x+.1,1.36,z-.05,{ns:true});B(.7,.5,.6,c2,x+1,.25,z+.3)};
  const bench=(B,x,z,c)=>{B(2.2,.16,.7,c,x,.5,z);for(const u of[-.9,.9])B(.14,.44,.6,0x2a2a32,x+u,.22,z,{ns:true})};
  aug('evidence_room',(root,B)=>{const k=kit(root,B);tiles(k,19.6,11.6,0,'#565b63','#5e636b','#454950');
    k.floor(11,.3,-1,.2,(c,w,h)=>{for(let x=0;x<w;x+=36){c.fillStyle=(x/36)%2?'#1a1a1a':'#f4d020';c.beginPath();c.moveTo(x,0);c.lineTo(x+36,0);c.lineTo(x+18,h);c.lineTo(x-18,h);c.fill()}},.03);
    crates(B,-8.4,-.6,0xb89058,0x8a6a40);crates(B,-7.8,2.6,0xa88050,0x7a5a34);crates(B,6.4,-1.6,0xb89058,0x8a6a40);
    for(let i=0;i<4;i++){B(.9,2.6,.6,0x5a6a7a,-9.5,1.3,-4.6+i*.95);B(.04,.3,.08,0xd8dce0,-9.02,1.4,-4.6+i*.95+.25,{ns:true})}
    [['1',-3.4,1.2],['2',2.8,.6],['3',4.2,3]].forEach(([n,x,z])=>{B(.34,.3,.2,0xf4d020,x,.15,z,{ns:true});canvasPlane(.26,.24,40,36,(c,w,h)=>{c.fillStyle='#111';c.font='bold 28px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n,w/2,h/2)},root,x,.16,z+.11)})});
  aug('data_center_aisle',(root,B)=>{const k=kit(root,B);tiles(k,23.6,11.6,0,'#2a2f38','#30353f','#1c2028');
    for(const x of[-2.1,2.1]){k.floor(.14,11,x,0,(c,w,h)=>{c.fillStyle='#4ad8ff';c.fillRect(0,0,w,h)},.03);k.floor(.5,11,x,0,(c,w,h)=>{c.fillStyle='rgba(74,216,255,.14)';c.fillRect(0,0,w,h)},.026)}
    for(const [x,z] of[[-9.6,.4],[-9.6,1.8],[-9.6,3.2]]){B(1,2.6,1.1,0x232833,x,1.3,z);for(let r=0;r<7;r++)glow(.04,.06,.3,[0x4aff8a,0x4a8aff,0xffb02a][r%3],x+.52,.5+r*.3,z,root)}
    crates(B,7.6,1.4,0x4a5260,0x2a3038)});
  aug('control_tower',(root,B)=>{const k=kit(root,B);tiles(k,19.6,11.6,0,'#333a48','#394050','#262c38');
    for(const [x,z] of[[-6.6,-.6],[-6.6,2.4]]){B(2.6,.9,1.1,0x444c5c,x,.45,z);B(2.7,.08,1.2,0x22262e,x,.94,z,{ns:true});for(let i=0;i<3;i++){B(.7,.46,.06,0x14161c,x-.82+i*.82,1.24,z-.2,{ns:true});glow(.6,.36,.02,[0x4aff8a,0x6ac8ff,0x4aff8a][i],x-.82+i*.82,1.24,z-.16,root)}}
    k.floor(3.4,3.4,3.6,-2.6,(c,w,h)=>{c.strokeStyle='#4aff8a';c.lineWidth=3;for(let r=20;r<w/2;r+=28){c.beginPath();c.arc(w/2,h/2,r,0,7);c.stroke()}c.beginPath();c.moveTo(w/2,8);c.lineTo(w/2,h-8);c.moveTo(8,h/2);c.lineTo(w-8,h/2);c.stroke()},.03);
    k.clock('L',-10,-3,3.2);k.plant(-9.2,-5,1.1)});
  aug('skyline_boardroom',(root,B)=>{const k=kit(root,B);k.rug(13,7,0,-.6,'#3a3450','#c8a860');
    k.pic('L',-11,-1.4,2.5,3.2,1.8,k.note('#f4f2ee','분기 전략',['1. 신규 시장','2. 비용 절감','3. 인재 영입']),0xc8a860);
    k.cabinet('L',-11,2.8,2.4,0x4a3a2a,0x6a5238);k.plant(-10.2,-4.8,1.4);k.plant(-10.2,4.6,1.2);bench(B,-6.4,2.8,0x5a4a6a)});
  aug('undersea_dome',(root,B)=>{const k=kit(root,B);tiles(k,21.6,11.6,0,'#1e3646','#234050','#16283a');
    k.floor(6,6,0,-.6,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(90,210,255,.42)');g.addColorStop(1,'rgba(90,210,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(180,240,255,.6)';c.lineWidth=4;c.beginPath();c.arc(w/2,h/2,w*.3,0,7);c.stroke()},.032);
    for(const z of[-2.4,1.2]){B(1.4,.5,1.4,0x3a5a6a,-8.6,.25,z);B(1.2,1.6,1.2,0x5ac8e8,-8.6,1.3,z,{ns:true});for(let i=0;i<5;i++)glow(.14,.1,.04,[0xff8a5a,0xffd23f,0xffffff][i%3],-8.9+i*.15,.8+i*.24,z+.62,root)}
    bench(B,-4.6,2.6,0x2a6a7a);crates(B,7,1.8,0x3a5a6a,0x2a4050)});
  aug('grading_bay',(root,B)=>{const k=kit(root,B);k.rug(9,5.4,0,-.4,'#2a2234','#8a5ac8');
    B(3.4,.6,1.2,0x4a2a5a,-7.6,.3,1.2);B(3.4,.9,.35,0x5a3a6a,-7.6,.85,1.75);for(const u of[-1.55,1.55])B(.3,.8,1.2,0x3a1a4a,-7.6+u,.5,1.2);
    for(let i=0;i<4;i++){k.M(k.cyl(.34,.34,.12,18),i%2?0x9aa0aa:0x6a7078,-9.4,.08+i*.13,-2.4)}crates(B,-9.4,-4,0x3a3a46,0x6a5ac8);crates(B,6.8,2,0x3a3a46,0x8a5ac8)});
  aug('audition_blackbox',(root,B)=>{const k=kit(root,B);
    for(let i=0;i<5;i++){const x=-9+i*.02,z=-3.4+i*1.5;B(.8,.1,.8,0x8a2a3a,x,.55,z);B(.12,.9,.8,0x6a1a2a,x-.4,1,z);for(const u of[-.3,.3])B(.08,.5,.08,0x222,x+u,.25,z,{ns:true})}
    for(const [x,z,c] of[[-1.2,.8,'#f4d020'],[1.6,1.6,'#4ad8ff'],[-2.6,-1.8,'#ff6a9a']])k.floor(.7,.7,x,z,(cv,w,h)=>{cv.strokeStyle=c;cv.lineWidth=8;cv.beginPath();cv.moveTo(6,6);cv.lineTo(w-6,h-6);cv.moveTo(w-6,6);cv.lineTo(6,h-6);cv.stroke()},.03);
    crates(B,7,1.6,0x2a2a32,0x4a4a56)});
  aug('dream_clinic',(root,B)=>{const k=kit(root,B);k.rug(8,5,0,-.2,'#33386a','#9aa8e8');k.plant(-8,3.6,1.1);bench(B,-6,2.6,0x5a62a0);
    k.pic('L',-9,1.4,2.2,1.8,1.3,(c,w,h)=>{c.fillStyle='#1a2050';c.fillRect(0,0,w,h);c.fillStyle='#ffe8a0';c.beginPath();c.arc(w*.68,h*.36,h*.2,0,7);c.fill();c.fillStyle='#1a2050';c.beginPath();c.arc(w*.76,h*.3,h*.18,0,7);c.fill();c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect((i*47)%w,(i*29)%h,3,3)},0x8a94c8)});
  aug('safehouse_cipher',(root,B)=>{const k=kit(root,B);k.rug(6,4,0,0,'#5a2a22','#c8a060');crates(B,-6.6,2,0x8a6a40,0x6a4a28);
    k.pic('L',-8,0,2.3,2.8,1.7,(c,w,h)=>{c.fillStyle='#e8d8b0';c.fillRect(0,0,w,h);c.fillStyle='#b8a878';for(const [x,y,r] of[[.25,.35,.18],[.6,.55,.22],[.82,.28,.12]]){c.beginPath();c.ellipse(w*x,h*y,w*r*.7,h*r,0,0,7);c.fill()}c.strokeStyle='#b82a2a';c.lineWidth=3;c.beginPath();c.moveTo(w*.2,h*.4);c.lineTo(w*.45,h*.25);c.lineTo(w*.62,h*.6);c.lineTo(w*.85,h*.3);c.stroke();c.fillStyle='#b82a2a';for(const [x,y] of[[.2,.4],[.45,.25],[.62,.6],[.85,.3]]){c.beginPath();c.arc(w*x,h*y,6,0,7);c.fill()}},0x5a4020)});
  /* 🌤️ 휑한 마당: 바닥 포장·주행선과 가장자리 소품 */
  const paving=(k,w,d,x,z,base,line,step)=>k.floor(w,d,x,z,(c,cw,ch)=>{c.fillStyle=base;c.fillRect(0,0,cw,ch);c.strokeStyle=line;c.lineWidth=2;const s=step||72;for(let j=0;j*s<ch;j++){c.beginPath();c.moveTo(0,j*s);c.lineTo(cw,j*s);c.stroke();for(let i=(j%2)*.5;i*s<cw;i++){c.beginPath();c.moveTo(i*s,j*s);c.lineTo(i*s,j*s+s);c.stroke()}}},.02);
  const cone=(k,x,z)=>{k.M(coneOf(.22,.6,14),0xff7a1a,x,.34,z);k.M(k.cyl(.11,.14,.1),0xf4f4f0,x,.34,z)};
  const hedge=(k,B,x,z,n,dz)=>{for(let i=0;i<n;i++){k.M(sphOf(.55),[0x4a9a4a,0x5aaa52][i%2],x,.45,z+i*dz);}};
  aug('training_tower_yard',(root,B)=>{const k=kit(root,B);paving(k,18,11,0,-.5,'#86868c','#77777e',96);
    for(const x of[-3.4,3.4])k.floor(.18,9,x,-1,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h)},.03);
    for(let i=0;i<4;i++){cone(k,-6.4,-4+i*2.2);cone(k,6.4,-4+i*2.2)}
    for(let i=0;i<3;i++){const h=k.M(new THREE.TorusGeometry(.42,.14,10,22),0xd8b060,-8.2,.16+i*.24,1.6);h.rotation.x=PI/2}
    B(.12,1.1,.12,0xc83a2a,7.8,.55,1.2);B(.12,1.1,.12,0xc83a2a,9.4,.55,1.2);B(1.8,.14,.12,0xf4f4f0,8.6,1.1,1.2,{ns:true});bench(B,-8.4,-2.4,0x8a5a32)});
  aug('courthouse_steps',(root,B)=>{const k=kit(root,B);paving(k,18,12,0,-.6,'#c4c2b6','#a8a69a',84);
    k.floor(3.2,11,0,-1,(c,w,h)=>{c.fillStyle='#8a5a52';c.fillRect(0,0,w,h);c.strokeStyle='#e8d0a0';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20)},.03);
    hedge(k,B,-8,-4.4,6,1.3);hedge(k,B,8,-4.4,6,1.3);bench(B,-6,1.8,0x7a5232);bench(B,6,1.8,0x7a5232)});
  aug('opening_ceremony_site',(root,B)=>{const k=kit(root,B);paving(k,18,12,0,-.6,'#c8b894','#b4a47e',84);
    k.floor(2.8,10,0,-1,(c,w,h)=>{c.fillStyle='#b8323a';c.fillRect(0,0,w,h);c.fillStyle='#f4c84a';c.fillRect(8,0,7,h);c.fillRect(w-15,0,7,h)},.03);
    for(let i=0;i<4;i++)for(const x of[-2.1,2.1]){k.M(k.cyl(.05,.05,1,8),0xd8b040,x,.5,-3.6+i*1.6);k.M(sphOf(.1),0xf4d060,x,1.04,-3.6+i*1.6)}
    for(const [x,z] of[[-7.4,-.4],[-7.4,2],[7.4,-.4]]){k.M(k.cyl(.3,.24,.6),0x8a5a32,x,.3,z);for(let i=0;i<7;i++)k.M(sphOf(.16),[0xff5a7a,0xffd23f,0xffffff,0xff8ae8][i%4],x+Math.cos(i)*.22,.72+(i%3)*.1,z+Math.sin(i)*.22)}});
  aug('relief_airlift_apron',(root,B)=>{const k=kit(root,B);paving(k,19,12,0,-.6,'#70747a','#62666c',120);
    k.floor(.22,10,-3,-1,(c,w,h)=>{c.fillStyle='#f4d020';c.fillRect(0,0,w,h)},.03);
    for(let i=0;i<5;i++)cone(k,-5.2,-4.4+i*2);crates(B,-8,-1,0x8a9a6a,0x5a6a48);crates(B,-8,2.4,0xb89058,0x8a6a40)});
  aug('bridge_dusk',(root,B)=>{const k=kit(root,B);paving(k,18,9,0,0,'#66606a','#544e58',96);
    k.floor(17,.2,0,-1.8,(c,w,h)=>{for(let x=0;x<w;x+=90){c.fillStyle='#f4d8a0';c.fillRect(x,0,54,h)}},.03);bench(B,-6,2.4,0x6a4a3a);
    for(const x of[-8.4,8.4]){k.M(k.cyl(.07,.1,2.8,8),0x3a3a44,x,1.4,-3.6);glow(.34,.3,.34,0xffd890,x,2.9,-3.6,root)}});
  aug('expedition_hold',(root,B)=>{const k=kit(root,B);tiles(k,21.6,11.6,0,'#5a646e','#636d77','#48525c');
    crates(B,-9.4,-1.4,0x8a7a5a,0x5a4a32);crates(B,-9,2,0x4a6a8a,0x2a4a6a);for(let i=0;i<4;i++){const r=k.M(new THREE.TorusGeometry(.34,.11,10,20),0xc8a060,-6.6,.12+i*.2,3);r.rotation.x=PI/2}crates(B,7.4,1.6,0x8a7a5a,0x5a4a32)});
  aug('interview_hall',(root,B)=>{const k=kit(root,B);k.rug(7,4.6,.2,-.6,'#3a4a6a','#c8b070');k.plant(-8,-4.4,1.3);k.plant(-8,3.8,1.1);bench(B,-6.6,1.4,0x3a4a6a);k.clock('L',-9,-2,2.9)});
  aug('mediation_room',(root,B)=>{const k=kit(root,B);k.rug(6.4,4.4,0,-1.4,'#6a3a32','#d8c090');k.plant(-7.4,-4.4,1.3);k.cabinet('L',-8.5,.6,2.6,0x5a3a22,0x7a5a3a);bench(B,-5.8,3,0x6a5a4a)});
  aug('trapeze_loft',(root,B)=>{const k=kit(root,B);k.floor(9,9,0,-.8,(c,w,h)=>{c.fillStyle='#c83a3a';c.beginPath();c.arc(w/2,h/2,w/2-4,0,7);c.fill();c.fillStyle='#e8d8a8';c.beginPath();c.arc(w/2,h/2,w*.36,0,7);c.fill();c.fillStyle='#c83a3a';for(let i=0;i<5;i++){const a=-PI/2+i*PI*.8;c[i?'lineTo':'moveTo'](w/2+Math.cos(a)*w*.3,h/2+Math.sin(a)*h*.3)}c.fill()},.03);
    for(const [x,z,col] of[[-9,1.6,0x3a6ac8],[-8,3.6,0xf4c020],[8.4,2.4,0x3aa86a]]){k.M(k.cyl(.55,.7,.7,20),col,x,.35,z);k.M(k.cyl(.57,.57,.08,20),0xf4f0e8,x,.72,z)}});
})();
