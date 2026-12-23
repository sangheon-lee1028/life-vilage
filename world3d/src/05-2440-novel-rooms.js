/* ===== 🌟 새 바탕 장면 5곳 — 사건 변형 장면이 늘 회의실·로비·휴게실만 쓰던 것에 변화를 주려고 만든다 =====
 * rooftop_summit 옥상 야간 회의 · atrium_lift 유리 엘리베이터 아트리움 · last_train 심야 지하철 승강장
 * conv_night 심야 편의점 앞 · greenhouse_hall 온실 라운지
 * 사건 쪽 연결: src/js/74g-ev-newrooms.js 등의 EVO('직업','사건 이름','바탕|분위기|소품|팻말') 에서 바탕 이름만 바꾼다.
 * 사람은 앞(+z)쪽 가운데 자리에 서고, 소품(kits)은 그 주위에 생기므로 가운데는 비워 둔다. */
(function(){
  const {IN,OUT,grp,CYL,beam}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  /* 창문 불빛이 박힌 건물 면 */
  const winPaint=(seed,lit)=>(c,w,h)=>{c.fillStyle='#14182a';c.fillRect(0,0,w,h);for(let y=8;y<h-6;y+=14)for(let x=6;x<w-6;x+=12){if(rnd(seed+x*3+y*7)<lit){c.fillStyle=rnd(x+y+seed)<.3?'#ffe9a8':'#9ac8ff'}else c.fillStyle='#202640';c.fillRect(x,y,7,8)}};
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};

  /* ============ 🌃 옥상 야간 회의 ============ */
  W('rooftop_summit',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04061a');g.addColorStop(.6,'#1a2248');g.addColorStop(.78,'#3a3a5e');g.addColorStop(1,'#14182a');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle='#f4ecc8';for(let i=0;i<70;i++)c.fillRect(rnd(i)*w,rnd(i+90)*h*.5,1+(i%3===0),1+(i%3===0));c.beginPath();c.arc(w*.16,h*.14,15,0,PI*2);c.fill();
      for(let i=0;i<46;i++){const bw=22+rnd(i)*34,bh=24+rnd(i+40)*60,x=i*(w/46)-4;c.fillStyle=i%2?'#161a30':'#1c2038';c.fillRect(x,h*.74-bh,bw,bh+40);c.fillStyle='#ffe0a0';for(let j=0;j<bh/9;j++)if(rnd(i*9+j)<.4)c.fillRect(x+3+rnd(j+i)*(bw-8),h*.74-bh+4+j*8,3,3)}};
    const k=OUT('rooftop_summit',0x0a1020,sky,{pos:[9,6.2,12.5],look:[0,1.4,-2.2]},{x:0,y:0,z:2,yaw:PI},{hemi:.78,sun:.1},0x0a1226);const {B,M,root}=k;
    /* 옥상 바닥과 난간 */
    B(30,.03,24,0x4a4e5a,0,.015,2);for(let i=0;i<9;i++)B(.06,.005,22,0x3a3e48,-12+i*3,.034,2,{ns:true});
    B(30,1,.5,0x5a5e6a,0,.5,-8.2);B(30.5,.12,.8,0x7a7e8a,0,1.06,-8.2,{ns:true});for(const s of[-1,1])B(.5,1,18,0x5a5e6a,s*14.8,.5,.9);
    /* 멀리 보이는 건물들 */
    for(let i=0;i<13;i++){const x=-34+i*5.6,h=5+rnd(i+5)*15,d=3+rnd(i+30)*3,z=-22-rnd(i)*10;B(4.4,h+10,d,0x181c30,x,h/2-5,z);canvasPlane(4.2,h,84,Math.round(h*20),winPaint(i*7,.5),root,x,h/2,z+d/2+.02)}
    /* 줄 전구 (두 줄) */
    const bulbs=[];for(const x of[-10.4,10.4])for(const z of[-5,2.2])B(.1,3.8,.1,0x2a2a32,x,1.9,z,{ns:true});
    for(const z of[-5,2.2])for(let i=0;i<19;i++){const x=-10.4+i*1.1,y=3.75-Math.sin(i/18*PI)*.35;bulbs.push(glow(.2,.26,.2,[0xffd890,0xffb870,0xfff0c0][i%3],x,y,z,root));if(i)B(1.12,.02,.02,0x14141a,x-.55,y+.05,z,{ns:true})}
    sparkle(k,bulbs,1.6);k.lamp(0,3.4,-1,0xffd8a0,1.0,17);k.lamp(-6,3,-5,0xffc890,.6,10);
    /* 왼쪽: 화이트보드 스탠드 */
    {const g=grp(root,-8.6,0,-3.6);g.rotation.y=.45;const b=Bx(g);b(.08,2.2,.08,0x7a7e88,-1.2,1.1,-.12,{ns:true});b(.08,2.2,.08,0x7a7e88,1.2,1.1,-.12,{ns:true});b(.08,1.4,.08,0x7a7e88,0,.7,-.5,{ns:true});b(2.7,1.7,.08,0xdcdcdc,0,1.75,0);
      canvasPlane(2.5,1.5,250,150,(c,w,h)=>{c.fillStyle='#fafaf6';c.fillRect(0,0,w,h);c.strokeStyle='#2a5aaa';c.lineWidth=4;c.beginPath();c.moveTo(14,120);c.lineTo(70,90);c.lineTo(120,100);c.lineTo(190,40);c.lineTo(236,26);c.stroke();c.strokeStyle='#cc3a3a';c.strokeRect(24,16,70,34);c.fillStyle='#333';c.font='bold 16px sans-serif';c.fillText('NEXT',34,38)},g,0,1.75,.06)}
    /* 오른쪽: 영사막과 프로젝터 */
    {const g=grp(root,8.8,0,-3.4);g.rotation.y=-.5;const b=Bx(g);b(.08,2.6,.08,0x7a7e88,-2.1,1.3,-.15,{ns:true});b(.08,2.6,.08,0x7a7e88,2.1,1.3,-.15,{ns:true});b(4.4,.1,.1,0x5a5e68,0,2.65,0,{ns:true});
      canvasPlane(4.1,2.3,410,230,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#1a3a7a');gr.addColorStop(1,'#7a2a8a');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 36px sans-serif';c.fillText('2 0 2 5   R O A D M A P',24,60);c.fillStyle='#ffd23f';for(let i=0;i<5;i++)c.fillRect(30+i*70,h-30-(30+i*22),44,30+i*22)},g,0,1.35,.01);
      const L=new THREE.PointLight(0x9ab8ff,.8,9);L.position.set(0,1.5,1.4);g.add(L);k.ticks.push(T=>{L.intensity=.7+Math.sin(T*3)*.08})}
    /* 뒤쪽 왼편: 피자와 노트북이 놓인 긴 탁자 */
    B(4.6,.1,1.3,0x8a6a45,-4,.95,-6.2);for(const dx of[-2,2])for(const dz of[-.5,.5])B(.1,.95,.1,0x5a4028,-4+dx,.47,-6.2+dz,{ns:true});
    for(const x of[-5.4,-3.4]){B(.6,.04,.4,0x2a2a32,x,1.02,-6.2,{ns:true});B(.6,.4,.04,0x2a2a32,x,1.22,-6.4,{ns:true});glow(.52,.32,.02,0x7bdcff,x,1.22,-6.37,root)}
    B(.5,.06,.5,0xe8c06a,-4.4,1.03,-5.9,{ns:true});B(.5,.06,.5,0xcc5a3a,-3.7,1.03,-6.0,{ns:true});for(const x of[-4.6,-3.2])B(.2,.18,.2,0xf4f4f0,x+.5,1.08,-6.5,{ns:true});
    /* 캠핑 의자 (등받이 있는 접이식) */
    const camp=(x,z,yaw,c)=>{const g=grp(root,x,0,z);g.rotation.y=yaw;const b=Bx(g);for(const dx of[-.3,.3])for(const dz of[-.28,.28])b(.05,.45,.05,0x3a3a42,dx,.22,dz,{ns:true});b(.7,.07,.62,c,0,.46,0);b(.7,.62,.07,c,0,.8,-.3);for(const dx of[-.37,.37])b(.05,.05,.6,0x3a3a42,dx,.66,0,{ns:true})};
    camp(5,-5.6,-.6,0xc8503a);camp(6.6,-4.4,-.9,0x3a7ac8);camp(-1.6,-6.6,.1,0x4aa86a);
    /* 랜턴과 간식 상자, 보온병 */
    for(const [x,z] of[[-1,-5.2],[2.8,-6.6]]){B(.3,.1,.3,0x2a2a32,x,.05,z,{ns:true});glow(.22,.34,.22,0xffd070,x,.27,z,root);B(.3,.05,.3,0x2a2a32,x,.46,z,{ns:true});k.lamp(x,.7,z,0xffc860,.5,6)}
    B(.9,.5,.6,0xd8e8f0,6.4,.25,-6.7);B(.94,.12,.64,0x2a6a9a,6.4,.55,-6.7,{ns:true});
    /* 난간 앞에서 야경을 보는 사람 */
    k.npc(-2.6,-7.45,PI,'idle',false,29,out(0xd8a0b0,0x3a3e4a));k.npc(3.6,-7.45,PI-.2,'gaze',true,34,out(0x5a6a8a,0x2a2a34));
    k.o.snapSit=0;   /* 앉은 사람이 없는 장면: 사건 소품으로 생기는 박수 치는 사람이 바닥에 파묻히지 않게 */
    run(k,0x0a1226);
  });

  /* ============ 🛗 유리 엘리베이터 아트리움 ============ */
  W('atrium_lift',()=>{
    const k=IN('atrium_lift',18,14,9,0xc8c2b4,0xe8eef0,0xdde6e8,'tile',{pos:[9.8,6.4,14.5],look:[1.4,2.5,-3.4]},{hemi:1,sun:.55},0xcfe4f0,{x:0,y:0,z:2.2,yaw:PI});const {B,M,root,W:W0,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 통유리 커튼월 */
    B(17.6,7.4,.1,0xbfe0f2,0,4.1,zb+.1,{ns:true});for(let i=-8;i<=8;i+=2)B(.12,7.4,.16,0x8a98a4,i,4.1,zb+.12,{ns:true});for(const y of[1.2,2.8,4.4,6,7.6])B(17.6,.1,.16,0x8a98a4,0,y,zb+.12,{ns:true});
    canvasPlane(17,7,340,140,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ec8f0');g.addColorStop(1,'#e8f4fa');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<20;i++){c.fillStyle=i%2?'#b8cada':'#a8bccc';const bh=30+rnd(i)*70;c.fillRect(i*18,h-bh,16,bh)}c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<4;i++){c.beginPath();c.ellipse(40+i*90,24+i%2*14,34,8,0,0,PI*2);c.fill()}},root,0,4.1,zb-.15);
    /* 바닥 무늬와 안내 간판 */
    k.sign('ATRIUM  ·  본관 1F',0,6.9,zb+.3,5.2,.7,'#f4f4f6','#2a3a4a');
    /* 유리 엘리베이터 통로 (오른쪽 뒤) */
    const sx=5.4,sz=-4.4;
    for(const [dx,dz] of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])B(.14,8.4,.14,0x7a8590,sx+dx,4.2,sz+dz,{ns:true});
    M(new THREE.BoxGeometry(2.4,8.2,2.4),0xcfe8f4,sx,4.1,sz,0,.16);for(const y of[2.1,4.2,6.3,8.3])B(2.5,.1,2.5,0x7a8590,sx,y,sz,{ns:true});
    const cab=new THREE.Group();cab.position.set(sx,0,sz);root.add(cab);{const b=Bx(cab);b(2,.12,2,0x4a4e58,0,.1,0);b(2,.1,2,0xf4f4f6,0,2.5,0);for(const dx of[-1,1])b(.06,2.4,2,0xb8dcec,dx,1.3,0,{ns:true});b(2,2.4,.06,0xb8dcec,0,1.3,-1,{ns:true});glow(1.4,.04,1.4,0xffffff,0,2.44,0,cab);b(1.2,.06,.4,0x2a2e36,0,.06,0,{ns:true})}
    k.ticks.push(T=>{const q=(Math.sin(T*.55)+1)/2;cab.position.y=q*5.6});
    for(let i=0;i<3;i++)B(.04,8,.04,0x2a2a32,sx-.7+i*.7,4,sz-1.25,{ns:true});
    /* 왼쪽 계단과 2층 발코니 */
    B(5.4,.3,4.4,0x7a6a58,-6.4,3.05,-4.4);B(5.4,.9,.08,0xbfe0f2,-6.4,3.8,-2.2,{ns:true});B(.08,.9,4.4,0xbfe0f2,-3.7,3.8,-4.4,{ns:true});B(5.4,.07,.1,0x7a8590,-6.4,4.28,-2.2,{ns:true});
    for(let i=0;i<8;i++)B(2.2,.4*(i+1),.45,i%2?0x8a7a66:0x9a8a74,-6.8,.2*(i+1),-.3-i*.5);for(const dx of[-1.2,1.2])B(.06,.08,4.2,0x7a8590,-6.8+dx,1.9,-2.1,{ns:true}).rotation.x=.0;
    B(.06,.9,.06,0x7a8590,-5.6,.5,-.2,{ns:true});B(.06,1.0,.06,0x7a8590,-5.6,3.6,-3.6,{ns:true});
    k.npc(-6.4,-4.6,PI*.8,'idle',true,41,GKSUIT(0x3a4a6a));
    /* 식물과 화분 (가장자리) */
    for(const [x,z,s] of[[-8,3.4,1.6],[8,3.6,1.7],[-8,-1,1.4],[8.2,-1.2,1.4]]){B(.9*s*.5,.5*s,.9*s*.5,0x8a5a3a,x,.25*s,z,{ns:true});for(let i=0;i<5;i++){const l=M(new THREE.SphereGeometry(.34*s,8,6),[0x3a8a4a,0x4a9a52,0x2e7a3e][i%3],x+Math.cos(i*1.3)*.22*s,.8*s+i*.2*s,z+Math.sin(i*1.3)*.22*s);l.scale.y=1.2}}
    /* 천장에서 내려오는 햇살 */
    for(const x of[-3,2.4])beam(k,x,8.4,-1.6,0xfff4d0,.07,1.9);
    /* 로비를 오가는 사람 */
    k.walk([[-4,-0.8],[4,-0.8],[4,-1.4],[-4,-1.4]],.6,2,true,29,GKSUIT(0x5a5a64));
    k.o.snapSit=0;
    k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🚇 심야 지하철 승강장 ============ */
  W('last_train',()=>{
    const k=IN('last_train',22,12,5.4,0x9a9ea8,0xcfd6d8,0x8a8e96,'tile',{pos:[11,4.4,10.6],look:[0,1.6,-2.4]},{hemi:.78,sun:.2},0x2a323e,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 선로 */
    B(22,.04,3.4,0x1a1c22,0,.02,-3.6);for(const z of[-4.3,-2.9]){B(22,.07,.08,0x8a8e98,0,.07,z,{ns:true})}for(let i=0;i<30;i++)B(.2,.05,2.1,0x4a3a2a,-10.8+i*.74,.05,-3.6,{ns:true});
    B(22,.06,.35,0xe8c838,0,.035,-1.55,{ns:true});for(let i=0;i<44;i++)B(.22,.062,.36,0x3a3a40,-10.8+i*.5,.036,-1.55,{ns:true});
    /* 터널 입구 (양쪽) */
    for(const s of[-1,1]){B(.8,4.4,4.2,0x14161c,s*10.8,2.2,-4,{ns:true});B(.1,.06,3.4,0xffb85a,s*10.4,3.4,-3.8,{ns:true})}
    /* 뒷벽: 역 이름판과 광고 */
    B(21.6,.5,.08,0x2a8a4a,0,3.9,zb+.08,{ns:true});k.sign('서 울 역',0,3.1,zb+.1,3.6,.8,'#14202a','#f4f4f6');
    for(const x of[-8,-4.4,4.4,8]){B(2.4,2,.08,0x3a3e48,x,2.1,zb+.1,{ns:true});canvasPlane(2.2,1.8,110,90,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,['#e8a0b8','#6aa8e8','#e8c860','#7ac88a'][Math.abs(Math.round(x))%4]);g.addColorStop(1,'#f4f4f6');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#14202a';c.font='bold 18px sans-serif';c.fillText('LAST',12,34);c.fillText('SALE',12,58)},root,x,2.1,zb+.15)}
    /* 천장 형광등 줄 */
    const tubes=[];for(let i=0;i<7;i++){B(.1,.06,.1,0x3a3a42,-9+i*3,5.2,-1,{ns:true});tubes.push(glow(2.2,.07,.28,0xf4fff4,-9+i*3,5.14,-1,root))}
    sparkle(k,tubes.filter((_,i)=>i%3===1),.9);for(const x of[-6,0,6])k.lamp(x,4.6,0,0xe8f4ee,.7,12);
    /* 전광판: 막차 */
    B(.05,1,.05,0x3a3a42,0,4.7,-1.1,{ns:true});B(5,1.2,.16,0x14141a,0,3.9,-1.1);const tb=glow(4.7,.9,.04,0x201004,0,3.9,-1.0,root);
    canvasPlane(4.5,.8,450,80,(c,w,h)=>{c.fillStyle='#0a0602';c.fillRect(0,0,w,h);c.fillStyle='#ff9a2a';c.font='bold 36px sans-serif';c.fillText('막차   23:58   2번 출구 →',20,56)},root,0,3.9,-.9);tb.visible=false;
    /* 기둥 */
    for(const x of[-7.4,7.4]){B(.9,5.2,.9,0xb8bec6,x,2.6,.2);B(.94,.1,.94,0x3a3e48,x,1,.2,{ns:true})}
    /* 의자 줄 (진짜 의자 세 개를 붙여서) */
    for(const x of[-9.8,-8.9,-8])chair(root,x,2.9,0x4a5a7a,0x4a5a7a);
    for(const x of[8.2,9.1])chair(root,x,3.2,0xc86a3a,0xc86a3a);
    k.npc(-8.9,2.9,PI,'sit',false,31,out(0x8a6a9a,0x2a2a38));
    /* 자판기 */
    B(1.2,2.2,.9,0xc83a3a,9.6,1.1,-.6);glow(.9,1.3,.04,0xfff0d8,9.6,1.4,-.13,root);for(let i=0;i<6;i++)B(.18,.3,.04,[0x3a8ae8,0xffd23f,0x4aa86a][i%3],9.3+(i%3)*.3,1.8-Math.floor(i/3)*.45,-.105,{ns:true});
    /* 들어오고 나가는 열차 (차체는 +x/-x 로 움직인다) */
    const tr=new THREE.Group();tr.position.set(0,0,-3.6);root.add(tr);const tb2=Bx(tr);
    tb2(19.6,2.9,2.6,0xc8ccd4,0,1.8,0);tb2(19.7,.4,2.62,0x2a8a4a,0,1.1,0,{ns:true});tb2(19.7,.12,2.62,0x1a5a2a,0,2.55,0,{ns:true});
    const doors=[];for(let i=0;i<4;i++){const dx=-7.2+i*4.8;tb2(1.9,2.2,.08,0x9aa0aa,dx,1.7,1.32,{ns:true});const d1=tb2(.92,2.1,.1,0xb8bec8,dx-.48,1.72,1.34,{ns:true}),d2=tb2(.92,2.1,.1,0xb8bec8,dx+.48,1.72,1.34,{ns:true});doors.push([d1,d2,dx])}
    for(let i=-9;i<=9;i+=2.4){if(Math.abs(((i+7.2)%4.8+4.8)%4.8-2.4)<1.5)continue;glow(1.6,.8,.04,0xfff0b8,i,2.1,1.33,tr)}
    const lamps=[];for(const s of[-1,1])for(const dz of[-.8,.8]){lamps.push(glow(.2,.1,.06,0xfff2c0,s*9.8,1.2,dz+1.3-1.3,tr))}
    k.ticks.push(T=>{const c=T%16;let x,open=0;if(c<4){const u=c/4;x=-34*(1-u)*(1-u)}else if(c<11){x=0;open=Math.min(1,Math.min(c-4,11-c)*1.6)}else{const u=(c-11)/5;x=34*u*u}
      tr.position.x=x;tb.visible=c>=3&&c<=12.5;doors.forEach(([a,b,dx])=>{a.position.x=dx-.48-open*.78;b.position.x=dx+.48+open*.78})});
    k.o.tick=T=>{scene.background.setHex(0x2a323e);scene.fog.color.setHex(0x2a323e);for(const g of k.ticks)g(T)};
  });

  /* ============ 🏪 심야 편의점 앞 ============ */
  W('conv_night',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04061a');g.addColorStop(1,'#242a4a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f0e8c0';for(let i=0;i<50;i++)c.fillRect(rnd(i)*w,rnd(i+70)*h*.45,1,1);c.beginPath();c.arc(w*.74,h*.16,13,0,PI*2);c.fill()};
    const k=OUT('conv_night',0x1a1c26,sky,{pos:[8,4.4,11],look:[0,1.3,-3.2]},{x:1.4,y:0,z:-.6,yaw:PI},{hemi:.7,sun:.12},0x0c1022);const {B,M,root}=k;
    /* 길과 보도 */
    B(60,.02,12,0x2a2c36,0,.01,8);for(let i=0;i<10;i++)B(2,.005,.3,0xe8e4d0,-14+i*3.2,.025,7,{ns:true});B(40,.12,7.4,0x62646e,0,.06,-3.6);B(40,.14,.22,0x8a8c96,0,.07,.2,{ns:true});
    /* 가게 건물 */
    B(18,6,1.2,0x4a4c58,0,3,-7.6);B(18.2,.5,1.6,0x2a2c36,0,6.1,-7.4);B(10.4,2.8,.2,0x14161c,0,1.8,-6.95);const gl=glow(10,2.5,.05,0xfff4dc,0,1.8,-6.82,root);
    canvasPlane(9.8,2.3,490,115,(c,w,h)=>{c.fillStyle='#f6f2e4';c.fillRect(0,0,w,h);for(let r=0;r<2;r++)for(let i=0;i<30;i++){c.fillStyle=['#d8503a','#3a8ad8','#e8c038','#4aa86a','#9a5ac8'][(i+r*2)%5];c.fillRect(8+i*16,16+r*50,10,32)}c.fillStyle='#8a8a92';c.fillRect(0,h-12,w,12)},root,0,1.8,-6.78);
    B(1.5,2.4,.14,0x2a8ac8,3.2,1.3,-6.72,{ns:true});B(1.1,2.1,.05,0xb8e0f4,3.2,1.25,-6.65,{ns:true});
    B(11,.12,2,0x1a6a3a,0,3.35,-6.2,{ns:true});for(let i=0;i<9;i++)B(1.1,.14,2.02,i%2?0xf4f4f0:0x1a6a3a,-5+i*1.25,3.36,-6.2,{ns:true});
    const sg=[glow(6,1,.12,0x18c860,0,4.5,-6.9,root),glow(6.2,.1,.14,0xffffff,0,3.9,-6.9,root)];
    canvasPlane(5.6,.8,280,40,(c,w,h)=>{c.fillStyle='#0a3a1a';c.fillRect(0,0,w,h);c.fillStyle='#e8fff0';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText('24 MART  ·  밤새 엽니다',w/2,29)},root,0,4.5,-6.82);
    k.ticks.push(T=>{sg[0].visible=Math.sin(T*9)>-.9||T%7>.5});
    /* 자판기·재활용통·자전거 */
    B(1.3,2.2,.9,0x2a6ac8,-7.4,1.2,-6.2);glow(1,1.3,.04,0xfff0d8,-7.4,1.5,-5.73,root);for(let i=0;i<6;i++)B(.2,.3,.04,[0xd8503a,0xffd23f,0x4aa86a][i%3],-7.7+(i%3)*.3,1.9-Math.floor(i/3)*.45,-5.72,{ns:true});
    for(const [x,c] of[[6.6,0x3a8a5a],[7.3,0x3a6ac8],[8,0xc8a83a]])B(.6,.9,.6,c,x,.57,-6.2);
    {const g=grp(root,-9.2,0,-3.8);g.rotation.y=1.2;const b=Bx(g);for(const dx of[-.55,.55]){const w=M(new THREE.TorusGeometry(.34,.035,6,14),0x2a2a32,dx,.37,0);g.add(w);root.remove(w);w.position.set(dx,.37,0);w.rotation.y=PI/2}b(1.2,.05,.05,0x3a8ac8,0,.55,0,{ns:true});b(.05,.5,.05,0x3a8ac8,-.2,.78,0,{ns:true});b(.05,.05,.5,0x2a2a32,.55,.95,0,{ns:true})}
    /* 파라솔 탁자 두 개 */
    const para=(x,z,c)=>{CYL(k,.05,.05,2.4,0xcfcfd8,x,1.2,z);const cn=M(new THREE.ConeGeometry(1.5,.55,10),c,x,2.55,z);void cn;B(1.15,.07,1.15,0xe8e4dc,x,.78,z);CYL(k,.07,.07,.78,0x8a8e98,x,.39,z+.0);B(.5,.05,.5,0x8a8e98,x,.03,z,{ns:true});
      for(let i=0;i<2;i++){CYL(k,.12,.1,.16,[0xf4f0e0,0xd8503a][i],x-.25+i*.45,.9,z+(i?.1:-.1));const s=glow(.1,.1,.1,0xe8f0f4,x-.25+i*.45,1.1,z+(i?.1:-.1),root);s.userData.extra=1;k.ticks.push(T=>{const q=(T*.4+i*.5)%1;s.position.y=1.0+q*.5;s.scale.setScalar(.7+q*1.2);s.visible=q<.85})}};
    para(-4.4,-3.6,0xc8402a);para(5,-3.2,0x2a6ac8);
    for(const x of[-5.1,-3.7])chair(root,x,-2.6,0xf4f0e0,0xf4f0e0);for(const x of[4.3,5.7])chair(root,x,-2.2,0xf4f0e0,0xf4f0e0);
    k.npc(-3.7,-2.6,PI,'sit',true,27,out(0x4a4a58,0x2a2a38,{jacket:0x2a2e3a}));k.npc(4.3,-2.2,PI,'sit',false,24,out(0xe8e0d0,0x2a2e3a,{jacket:0x7a4a5a}));
    /* 가로등과 지나가는 차 */
    B(.14,5.6,.14,0x3a3a42,10,2.8,.0);B(1.4,.12,.3,0x3a3a42,9.4,5.6,0,{ns:true});glow(.9,.1,.26,0xfff0c0,9.1,5.5,0,root);const L=k.lamp(9,5.2,.6,0xffe0a0,1.4,14);beam(k,9.1,5.4,0,0xffe8b0,.08,2.6).position.z=.2;
    const car=grp(root,0,0,6.6),cb=Bx(car);cb(3.6,.9,1.7,0x8a2a2a,0,.7,0);cb(2,.7,1.55,0x8a2a2a,-.2,1.5,0,{ns:true});cb(.06,.5,1.3,0x9ac8e8,.78,1.5,0,{ns:true});for(const dx of[-1.1,1.1])for(const dz of[-.85,.85]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.2,12),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.x=PI/2;w.position.set(dx,.32,dz);car.add(w)}
    for(const dz of[-.5,.5]){glow(.06,.2,.3,0xfff2b0,1.84,.8,dz,car);glow(.06,.16,.3,0xff2a2a,-1.84,.8,dz,car)}
    k.ticks.push(T=>{const q=(T*.07)%1;car.position.x=-26+q*52;car.rotation.y=0});
    run(k,0x0c1022,T=>{L.intensity=1.3+Math.sin(T*23)*.04*(T%11>10?4:0)});
  });

  /* ============ 🌿 온실 라운지 ============ */
  W('greenhouse_hall',()=>{
    const k=IN('greenhouse_hall',18,13,7,0x8a7a64,0xdcebd8,0xc8dcc8,'wood',{pos:[11,5.2,11],look:[0,1.6,-2.2]},{hemi:1,sun:.6},0xdcecd6,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 유리 벽·지붕 뼈대 */
    for(let i=-8;i<=8;i+=2){B(.1,6.4,.14,0x3a5a48,i,3.2,zb+.1,{ns:true})}for(const y of[1.4,3,4.6,6.2])B(17.6,.1,.14,0x3a5a48,0,y,zb+.1,{ns:true});B(17.6,6.2,.06,0xcfe8dc,0,3.3,zb+.04,{ns:true});
    for(let i=0;i<4;i++){const x=-7.5+i*2.5;const a=new THREE.Mesh(new THREE.TorusGeometry(7.4,.07,5,24,PI),new THREE.MeshLambertMaterial({color:0x3a5a48}));a.rotation.y=PI/2;a.position.set(x,.2,-1);a.scale.set(1,.6,1);root.add(a);void a}
    /* 긴 나무 탁자와 의자 (사람은 탁자 쪽을 본다) */
    B(7.6,.1,1.5,0x9a6e44,0,.92,-4.6);for(const dx of[-3.5,3.5])for(const dz of[-.6,.6])B(.12,.92,.12,0x5a3a22,dx,.46,-4.6+dz,{ns:true});
    for(const x of[-2.7,-.9,.9,2.7])chair(root,x,-3.3,0x6a8a5a,0x6a8a5a);
    for(const x of[-2.7,-.9,.9,2.7]){CYL(k,.09,.08,.14,0xf4f0e0,x+.2,1.04,-4.6);}
    for(const x of[-3,0,3]){CYL(k,.16,.13,.22,0xb87a4a,x,1.08,-4.9);const s=M(new THREE.SphereGeometry(.2,8,6),0x4aa05a,x,1.34,-4.9);s.scale.y=.9}
    k.npc(-2.7,-3.3,PI,'sit',false,33,out(0x8a9a6a,0x3a3a44));k.npc(.9,-3.3,PI,'sit',true,38,out(0xd8d0c0,0x3a3a44,{jacket:0x5a6a5a}));
    /* 심어 놓은 화단과 큰 잎 나무 */
    for(const s of[-1,1]){B(3.4,.8,1,0x7a5a3a,s*6.4,.4,-4.2);B(3.2,.1,.86,0x4a3220,s*6.4,.82,-4.2,{ns:true});for(let i=0;i<9;i++){const c=[0x3a9a4a,0x56b05a,0xd85a8a,0xe8c040][i%4];const p=M(new THREE.SphereGeometry(.22+(i%3)*.05,7,5),c,s*6.4-1.3+i*.33,1.1+(i%2)*.14,-4.2+(i%3-1)*.2);p.scale.y=1.1}}
    {const tx=-7.6,tz=1.8;CYL(k,.16,.22,3.2,0x6a4a2a,tx,1.6,tz);for(let i=0;i<7;i++){const g=grp(root,tx,3.1,tz);g.rotation.y=i*.9;const l=Bx(g)(2.2,.07,.7,[0x2e8a3e,0x3a9a4a][i%2],1.1,-.28+(i%3)*.1,0);l.rotation.z=-.35}}
    {const tx=7.8,tz=-1;CYL(k,.12,.18,2.4,0x6a4a2a,tx,1.2,tz);for(let i=0;i<6;i++){const g=grp(root,tx,2.4,tz);g.rotation.y=i*1.05;const l=Bx(g)(1.8,.07,.6,[0x3a9a4a,0x2e8a3e][i%2],.9,-.22,0);l.rotation.z=-.4}}
    B(.5,.4,.5,0x8a5a3a,-7.6,.2,1.8,{ns:true});B(.5,.4,.5,0x8a5a3a,7.8,.2,-1,{ns:true});
    /* 천장에 매단 화분 */
    for(let i=0;i<6;i++){const x=-6.5+i*2.6,z=-1.2+(i%2)*1.6,y=4.6+(i%3)*.3;B(.02,6.8-y,.02,0x5a5a62,x,(6.8+y)/2,z,{ns:true});CYL(k,.2,.14,.26,0xe8e0d0,x,y,z);for(let j=0;j<4;j++)M(new THREE.SphereGeometry(.2,6,5),0x3a9a4a,x+Math.cos(j*1.6)*.14,y-.28-j*.1,z+Math.sin(j*1.6)*.14)}
    /* 알전구 줄과 햇살 */
    const bl=[];for(const z of[-2.4,1.2]){for(let i=0;i<17;i++){const x=-8+i,y=5.5-Math.sin(i/16*PI)*.4;bl.push(glow(.14,.2,.14,0xffe2a0,x,y,z,root))}}sparkle(k,bl,1.3);
    for(const x of[-4,3.6])beam(k,x,6.6,-1.4,0xfff8d0,.08,2);k.lamp(0,4.8,-1,0xfff0d0,.8,16);
    /* 물을 주는 사람 */
    k.npc(6.6,-1.2,-PI*.8,'idle',true,44,out(0xc8b078,0x4a4a3a,{cap:0x8a7a4a}));
    /* 떠다니는 꽃가루 */
    const pol=[];for(let i=0;i<26;i++)pol.push(glow(.05,.05,.05,0xfff4b0,(rnd(i)-.5)*15,1+rnd(i+9)*4,(rnd(i+19)-.5)*9,root));k.ticks.push(T=>pol.forEach((m,i)=>{m.position.y+=Math.sin(T+i)*.002;m.position.x+=Math.sin(T*.4+i)*.003;m.visible=Math.sin(T*1.7+i*2.1)>-.5}));
    k.o.tick=T=>{scene.background.setHex(0xdcecd6);scene.fog.color.setHex(0xdcecd6);for(const g of k.ticks)g(T)};
  });
})();
