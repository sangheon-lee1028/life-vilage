/* ===== 🎨 화가·사진작가 2단계 · 디자이너 1·2단계 장면 =====
 * art_mural          : 골목 벽화 프로젝트 (화가 신진) — 비계 위에서 큰 벽에 고래 벽화를 칠한다. 칠한 부분이 조금씩 늘어난다
 * design_night_desk  : 주니어 디자이너의 야근 자리 (디자이너 1) — 불 꺼진 사무실에 내 자리만 켜져 있고 창밖은 야경
 * design_print_check : 인쇄소 색 교정 (디자이너 2) — 돌아가는 인쇄기, 쌓이는 종이, 색 교정 부스에서 인쇄물을 확인
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('early-art-design scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};

  /* ===================== 골목 벽화 프로젝트 ===================== */
  W(()=>{const k=init(GK('art_mural',26,16,8,0x8a8a90,0xe8dcc8,0x7a7a80,'stone',{pos:[9.5,5.4,12.5],look:[-1,3,-4]},{hemi:1,sun:.7},0xf8d8b8,{x:-.6,y:1.6,z:-4.6,yaw:PI}));const{B,M}=k;OPEN(k,'#6aa8e0','#f8d8b8');
    const WZ=-6.4;
    /* 벽돌 건물 벽 + 옆 건물들 */
    canvasPlane(20,8,1000,400,(c,w,h)=>{c.fillStyle='#c8785a';c.fillRect(0,0,w,h);c.fillStyle='#b8684a';for(let r=0;r<h/16;r++)for(let i=0;i<w/40+1;i++)c.fillRect(i*40-(r%2)*20+2,r*16+2,36,12)},k.root,0,4,WZ-.06);
    B(20.4,.3,.6,0x6a6a70,0,8.1,WZ+.1);
    for(const [x,w,h,c] of[[-13.6,7,11,0xd8d0c0],[13.8,7.4,9,0xa8b8c8]]){B(w,h,6,c,x,h/2,WZ-2);for(let r=0;r<Math.floor(h/2.2);r++)for(let i=0;i<3;i++)B(1,1.2,.1,0x4a6a8a,x-w/2+1.5+i*2.2,1.6+r*2.2,WZ+1.02,{ns:true})}
    /* 벽화: 왼쪽부터 조금씩 색이 채워진다 (오른쪽은 아직 연필 밑그림) */
    const st={p:.45};
    const mural=canvasPlane(16,6,800,300,(c,w,h)=>{c.fillStyle='#f4f0e8';c.fillRect(0,0,w,h);
      const sky=(cx)=>{const g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a6ad8');g.addColorStop(.6,'#7ac8f0');g.addColorStop(1,'#3aa8a0');cx.fillStyle=g;cx.fillRect(0,0,w,h);
        cx.fillStyle='#1a3a8a';cx.beginPath();cx.ellipse(w*.42,h*.55,w*.26,h*.22,-.08,0,PI*2);cx.fill();cx.beginPath();cx.moveTo(w*.66,h*.52);cx.lineTo(w*.8,h*.32);cx.lineTo(w*.78,h*.72);cx.closePath();cx.fill();
        cx.fillStyle='#e8f4ff';cx.beginPath();cx.ellipse(w*.42,h*.64,w*.2,h*.08,-.05,0,PI*2);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(w*.24,h*.5,9,0,PI*2);cx.fill();
        for(let i=0;i<18;i++){cx.fillStyle=['#ffd447','#ff8ab8','#ffffff'][i%3];cx.beginPath();cx.arc((i*97)%w,(i*53)%(h*.45)+10,4+(i%3)*3,0,PI*2);cx.fill()}
        cx.fillStyle='#f4d83a';cx.beginPath();cx.arc(w*.88,h*.18,30,0,PI*2);cx.fill();
        for(let i=0;i<6;i++){cx.fillStyle=['#ff5a5f','#ffb400','#00a699'][i%3];cx.beginPath();cx.moveTo(i*w/6,h);cx.quadraticCurveTo(i*w/6+w/12,h*.78,(i+1)*w/6,h);cx.fill()}};
      /* 밑그림(연필 선) */
      c.strokeStyle='#8a8a8a';c.lineWidth=2;c.beginPath();c.ellipse(w*.42,h*.55,w*.26,h*.22,-.08,0,PI*2);c.stroke();c.beginPath();c.moveTo(w*.66,h*.52);c.lineTo(w*.8,h*.32);c.lineTo(w*.78,h*.72);c.closePath();c.stroke();
      c.beginPath();c.arc(w*.88,h*.18,30,0,PI*2);c.stroke();c.strokeStyle='#b8b8b8';for(let i=1;i<8;i++){c.beginPath();c.moveTo(i*w/8,0);c.lineTo(i*w/8,h);c.stroke()}for(let i=1;i<4;i++){c.beginPath();c.moveTo(0,i*h/4);c.lineTo(w,i*h/4);c.stroke()}
      /* 칠한 부분 */
      c.save();c.beginPath();c.rect(0,0,w*st.p,h);c.clip();sky(c);c.restore();
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(w*st.p-3,0,6,h)},k.root,0,4.2,WZ+.02);const mp=CPS[CPS.length-1];
    /* 비계 (철제 파이프 + 발판 두 층) */
    const SX=-1.2;for(const x of[SX-3,SX,SX+3])for(const z of[WZ+.5,WZ+1.6])B(.1,6.4,.1,0x9aa0a8,x,3.2,z,{ns:true});
    for(const y of[1.5,3.9]){B(6.4,.12,1.3,0xc8a060,SX,y,WZ+1.05);B(6.4,.06,.06,0x9aa0a8,SX,y+1,WZ+1.65,{ns:true})}
    for(const y of[1.5,3.9])for(let i=0;i<3;i++)B(.06,1.4,.06,0x9aa0a8,SX-3+i*3,y+.6,WZ+1.65,{ns:true});
    /* 페인트 통 · 롤러 · 붓 통 */
    const PC=[0x2a6ad8,0x7ac8f0,0xffd447,0xff5a5f,0x3aa8a0,0xffffff];
    PC.forEach((c,i)=>{const x=SX-2.6+i*.55;CYL(k,.18,.16,.34,0xe8e8ee,x,1.73,WZ+.8);CYL(k,.17,.17,.02,c,x,1.91,WZ+.8)});
    for(let i=0;i<4;i++){CYL(k,.22,.2,.4,0xe8e8ee,4.6+i*.6,.2,WZ+1.6);CYL(k,.21,.21,.02,PC[i],4.6+i*.6,.41,WZ+1.6)}
    const roller=new THREE.Group();roller.position.set(SX+1.8,4.9,WZ+.6);k.root.add(roller);{const r=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.6,12),new THREE.MeshLambertMaterial({color:0x2a6ad8}));r.rotation.z=PI/2;roller.add(r);const h=new THREE.Mesh(new THREE.BoxGeometry(.05,.9,.05),new THREE.MeshLambertMaterial({color:0x5a5a60}));h.position.y=-.5;roller.add(h)}
    /* 바닥 보양 천 · 사다리 · 안전 테이프 */
    k.M(new THREE.BoxGeometry(9,.02,3.2),0xd8d0b8,SX,.01,WZ+1.6);
    for(let i=0;i<14;i++)SPH(k,.08,PC[i%6],SX-4+((i*1.7)%8),.02,WZ+.6+((i*.9)%2.6));
    const lad=new THREE.Group();lad.position.set(SX+4.2,0,WZ+1.2);lad.rotation.z=-.18;k.root.add(lad);for(const dx of[-.3,.3]){const s=new THREE.Mesh(new THREE.BoxGeometry(.07,4.2,.07),new THREE.MeshLambertMaterial({color:0xd8b84a}));s.position.set(dx,2.1,0);lad.add(s)}for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.6,.05,.05),new THREE.MeshLambertMaterial({color:0xd8b84a}));r.position.y=.3+i*.45;lad.add(r)}
    for(const x of[-6,6]){B(.1,1,.1,0xff8a2a,x,.5,1.8,{ns:true})}B(12,.08,.02,0xffd447,0,.9,1.8,{ns:true});
    /* 구경하는 동네 사람들 · 강아지 */
    const q=[];for(let i=0;i<9;i++)q.push({x:-5+i*1.25,z:3.2+(i%2)*.7,yaw:PI,top:[0xf4f4f6,0xff8ab8,0x2a5ad8,0xffb400,0x3a8a5a,0xe8e0d0][i%6],bottom:[0x3a4256,0x2a2a2a,0xd8c8a8][i%3],ph:i});
    PEOPLE(k,q,{anim:'still'});
    k.npc(3.2,2.4,PI*1.1,'wave',false,9,GKOUT(0xffd447,0x2a5ad8));k.npc(4.2,2.8,PI*1.15,'idle',true,11,GKOUT(0xff5a5f,0x3a4256,{cap:0x2a5ad8}));
    k.npc(-4.6,-3.8,PI*.15,'paint',true,27,GKOUT(0xe8e0d0,0x4a5a7a,{cap:0xffd447}));   // 함께 칠하는 동료 작가
    {const d=new THREE.Group();d.position.set(1.6,0,2.6);k.root.add(d);const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.35,.3),new THREE.MeshLambertMaterial({color:0xd8a868}));b.position.y=.35;d.add(b);const h=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),new THREE.MeshLambertMaterial({color:0xd8a868}));h.position.set(.42,.55,0);d.add(h);k.ticks.push(T=>{d.rotation.y=Math.sin(T*.7)*.4})}
    /* 가로등 · 화분 · 전선 */
    for(const x of[-9,9]){B(.14,5,.14,0x3a3a42,x,2.5,1.2,{ns:true});B(.7,.12,.3,0x3a3a42,x+.3,5,1.2,{ns:true});G(k,.4,.06,.2,0xfff0c8,x+.4,4.92,1.2)}
    k.plant(-8,WZ+.9,1.1);k.plant(8.4,WZ+.9,1);
    k.sign('우리 골목 벽화 프로젝트 · 신진 작가와 함께',0,7.5,WZ+.14,8,.7,'#f4f0e8','#2a4a8a',34);
    k.ticks.push(T=>{st.p=.32+((T*.025)%.6);if(Math.floor(T*3)%2===0)mp.run();roller.position.y=4.6+Math.sin(T*2.4)*.5;roller.position.x=SX+1.8+Math.sin(T*.4)*.6});GFIN(k)});

  /* ===================== 주니어 디자이너의 야근 자리 ===================== */
  W(()=>{const k=init(GK('design_night_desk',18,12,4.2,0x3a3a46,0x2a2a36,0x1a1a24,'wood',{pos:[6.4,4.2,7.6],look:[-.6,1.4,-1.6]},{hemi:.35,sun:.12},0x10121c,{x:-.4,y:0,z:-1.1,yaw:PI}));const{B,M,zb}=k;
    /* 큰 창 + 도시 야경 */
    canvasPlane(16,3.4,800,170,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1030');g.addColorStop(1,'#2a2a5a');c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<26;i++){const bw=20+(i*37)%40,bh=50+(i*53)%110,x=(i*31)%w;c.fillStyle='#14182a';c.fillRect(x,h-bh,bw,bh);for(let r=0;r<bh/12;r++)for(let q=0;q<bw/9;q++)if((i+r*3+q*7)%4===0){c.fillStyle=(r+q)%5?'#ffd88a':'#8ad8ff';c.fillRect(x+2+q*9,h-bh+4+r*12,5,6)}}
      c.fillStyle='#f4f0d8';c.beginPath();c.arc(w*.82,30,14,0,PI*2);c.fill()},k.root,0,2.3,zb+.05);
    for(let i=0;i<9;i++)B(.12,3.6,.14,0x1a1a24,-8+i*2,2.3,zb+.08,{ns:true});
    /* 줄지어 선 책상들 (모두 불 꺼짐) */
    for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-6+i*3.2,z=1.4+r*2.6;if(r===0&&i===2)continue;k.desk(x,z,2.2,1,0x2a2a32,false);k.mon(x,1.08,z-.25,0x1a1a26);k.chair(x,z+.8,0x22222a)}
    /* 내 자리: 듀얼 모니터 · 키보드 · 포스트잇 · 컵라면 · 커피 */
    const DX=-.4,DZ=-2.2;B(3.2,.08,1.2,0xe8e4dc,DX,.78,DZ);for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])B(.08,.76,.08,0x6a6a72,DX+dx*1.5,.38,DZ+dz*.5,{ns:true});
    const st={t:0};
    const scr=(x,ry,mode)=>{const g=new THREE.Group();g.position.set(x,1.32,DZ-.32);g.rotation.y=ry;k.root.add(g);const BB=Bx(g);BB(1.2,.72,.06,0x15151c,0,0,0,{ns:true});BB(.08,.4,.08,0x2a2a32,0,-.5,0,{ns:true});
      canvasPlane(1.12,.64,224,128,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);c.fillStyle='#3a3a44';c.fillRect(0,0,w,10);c.fillRect(0,0,22,h);
        if(mode===0){c.fillStyle='#f4f0e8';c.fillRect(40,16,150,104);const s=Math.floor(st.t*1.2)%4;const C=['#ff5a5f','#ffb400','#00a699','#2a5ad8'];c.fillStyle=C[s];c.fillRect(50,24,130,30);c.fillStyle='#14141a';c.fillRect(50,62,90,6);c.fillRect(50,72,110,4);c.fillRect(50,80,70,4);c.fillStyle=C[(s+1)%4];c.fillRect(140,88,40,24);
          const cx=60+((st.t*40)%110),cy=40+Math.sin(st.t*2)*20;c.fillStyle='#fff';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx,cy+12);c.lineTo(cx+8,cy+9);c.fill()}
        else{c.fillStyle='#14141a';c.fillRect(30,14,180,108);for(let i=0;i<6;i++){c.fillStyle=['#ff5a5f','#ffb400','#00a699','#2a5ad8','#8a3ac8','#ff8ab8'][i];c.fillRect(38+(i%3)*58,22+Math.floor(i/3)*50,50,42)}
          c.fillStyle='#ffd447';c.font="bold 11px 'Malgun Gothic',sans-serif";c.fillText('시안_최종_진짜최종_v7.psd',36,118)}},g,0,0,.04);return CPS[CPS.length-1]};
    const s1=scr(DX-.65,.18,0),s2=scr(DX+.65,-.18,1);
    B(.9,.03,.3,0x2a2a32,DX,.84,DZ+.1,{ns:true});B(.12,.03,.18,0xe8e8ee,DX+.75,.84,DZ+.12,{ns:true});
    B(.9,.02,.6,0xe8e8ee,DX-1.1,.83,DZ+.2,{ns:true});   // 태블릿
    for(let i=0;i<16;i++){const c=[0xffe27a,0xff8ab8,0x8ad8ff,0xa8f08a][i%4];const p=B(.16,.16,.01,c,DX-1.45+(i%8)*.4,1.95+Math.floor(i/8)*.22+((i*7)%3)*.03,DZ-.55,{ns:true});p.rotation.z=((i*13)%7-3)*.04}
    B(3.2,.6,.04,0xd8d0c0,DX,2.05,DZ-.58,{ns:true});
    CYL(k,.13,.1,.16,0xf4f0e8,DX+1.2,.9,DZ+.2);CYL(k,.13,.13,.02,0xc83a2a,DX+1.2,.99,DZ+.2);    // 컵라면
    CYL(k,.06,.05,.16,0xffffff,DX+1.45,.9,DZ-.05);CYL(k,.06,.06,.01,0x5a3a20,DX+1.45,.985,DZ-.05);
    k.chair(DX,DZ+.9,0x3a3a46);
    /* 스탠드 불빛 · 모니터 빛 */
    B(.04,.5,.04,0x2a2a32,DX+1.45,1.08,DZ-.35,{ns:true});const lh=B(.3,.06,.18,0x2a2a32,DX+1.32,1.34,DZ-.3,{ns:true});G(k,.24,.02,.12,0xfff0c8,DX+1.32,1.3,DZ-.3);
    k.lamp(DX+1.2,1.4,DZ,0xffe0b0,1.1,5);k.lamp(DX,1.4,DZ+.3,0x8ad0ff,.6,4);
    /* 뒤에서 피드백 주는 선배 · 시계 · 화분 */
    k.npc(DX+2.2,DZ+1.3,-PI*.72,'idle',false,33,GKOUT(0x14141a,0x2a2a2a,{jacket:0x3a3a46}));
    canvasPlane(.7,.7,100,100,(c,w,h)=>{c.fillStyle='#f4f4f6';c.beginPath();c.arc(w/2,h/2,46,0,PI*2);c.fill();c.strokeStyle='#14141a';c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+18,h/2-24);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h/2-36);c.stroke();c.font="bold 12px sans-serif";c.fillStyle='#c83a2a';c.fillText('23:40',w/2-16,h/2+30)},k.root,-7.4,3.3,zb+.1);
    k.plant(7.6,zb+.8,1.1);
    k.sign('디자인팀 · 마감 D-1',4.6,3.6,zb+.12,3.2,.5,'#f4f0e8','#2a2a36',28);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*5)%2===0){s1.run();s2.run()}});GFIN(k)});

  /* ===================== 인쇄소 색 교정 ===================== */
  W(()=>{const k=init(GK('design_print_check',24,16,6.4,0x6a6a70,0xd8d4cc,0x4a4a52,'concrete',{pos:[9.6,6,11.6],look:[-1,2,-3]},{hemi:.95,sun:.5},0xd8d4cc,{x:3.4,y:0,z:.6,yaw:PI*.9}));const{B,M,zb}=k;
    /* 대형 인쇄기: 본체 4대(CMYK) + 회전 롤러 + 흘러나오는 종이 */
    const PX=-3.4,PZ=-3.6,INK=[0x00a8e0,0xe0287a,0xf4d020,0x14141a];const rolls=[];
    INK.forEach((c,i)=>{const x=PX-4.5+i*2.4;B(2.1,2.6,2.6,0x4a5a6a,x,1.3,PZ);B(2.12,.4,2.62,c,x,2.4,PZ);B(1.6,.3,.08,0x2a2a32,x,1.6,PZ+1.32,{ns:true});G(k,.2,.12,.04,0x7aff7a,x-.6,1.9,PZ+1.33);G(k,.2,.12,.04,0xffb040,x-.3,1.9,PZ+1.33);
      for(const dy of[.6,1.1]){const r=k.M(new THREE.CylinderGeometry(.22,.22,2.4,16),0xc8c8d0,x,dy,PZ+1.4);r.rotation.z=PI/2;rolls.push(r)}
      CYL(k,.35,.35,.7,c,x+.6,3.0,PZ-.6)});
    B(10,.04,.9,0xfafaf4,PX,1.0,PZ+1.4,{ns:true});
    /* 끝에서 나오는 종이 더미 (점점 쌓인다) */
    const stack=B(1.4,.1,1,0xfafaf4,PX+6.4,.55,PZ+.4);B(1.6,.5,1.2,0x5a5a62,PX+6.4,.25,PZ+.4);
    const sheets=[];for(let i=0;i<5;i++){const s=B(1.2,.01,.85,0xfafaf4,PX+5,1.2,PZ+.4,{ns:true});sheets.push(s)}
    /* 색 교정 부스 (D50 조명) */
    const BX=2.6,BZ=-2.2;B(3,.1,1.4,0x8a8a92,BX,2.2,BZ);B(3,1.6,.1,0x9a9aa2,BX,1.5,BZ-.65);B(3,.08,1.4,0x8a8a92,BX,.86,BZ);for(const dx of[-1.45,1.45])B(.08,1.4,1.4,0x8a8a92,BX+dx,1.5,BZ,{ns:true});
    G(k,2.6,.04,1,0xfff8f0,BX,2.12,BZ);k.lamp(BX,2,BZ,0xfff8f0,1.2,5);
    canvasPlane(1.6,1.1,240,165,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#ff5a5f';c.fillRect(14,14,w-28,70);c.fillStyle='#14141a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('SUMMER',24,58);
      for(let i=0;i<8;i++){c.fillStyle=['#00a8e0','#e0287a','#f4d020','#14141a','#2a5ad8','#3aa86a','#ff8a2a','#8a3ac8'][i];c.fillRect(14+i*27,h-36,24,22)}c.fillStyle='#8a8a8a';c.font="11px sans-serif";c.fillText('교정 2차 · 색 확인',14,100)},k.root,BX,.92,BZ+.1,0);
        const proof=k.root.children[k.root.children.length-1];proof.rotation.x=-PI/2;
    /* 줄에 걸린 컬러바 인쇄물 */
    B(8,.02,.02,0x5a5a62,5,3.6,zb+1.2,{ns:true});const hung=[];for(let i=0;i<7;i++){canvasPlane(.8,1.1,80,110,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);for(let j=0;j<4;j++){c.fillStyle=['#00a8e0','#e0287a','#f4d020','#14141a'][j];c.fillRect(6+j*18,6,16,12)}c.fillStyle=['#ff5a5f','#2a5ad8','#3aa86a','#ffb400'][i%4];c.fillRect(6,26,w-12,h-36)},k.root,1.4+i*1.1,3.02,zb+1.22);hung.push(k.root.children[k.root.children.length-1])}
    /* 잉크 통 · 종이 팔레트 · 지게차 */
    for(let i=0;i<6;i++){CYL(k,.32,.32,.8,0x5a5a62,8.4+(i%3)*.75,.4,zb+1.2+Math.floor(i/3)*.75);CYL(k,.33,.33,.06,INK[i%4],8.4+(i%3)*.75,.82,zb+1.2+Math.floor(i/3)*.75)}
    for(let i=0;i<3;i++){B(1.4,.15,1.1,0xb08a5a,-9.6,.08,1+i*1.6);B(1.3,.9,1,0xf4f0e8,-9.6,.6,1+i*1.6)}
    {const f=new THREE.Group();f.position.set(-7,0,4.8);f.rotation.y=PI*.3;k.root.add(f);const BB=Bx(f);BB(1.2,.8,2,0xf4b020,0,.6,0);BB(1,.8,.9,0x2a2a32,0,1.4,.3);BB(.1,2.2,.1,0x3a3a42,-.4,1.1,-1.1,{ns:true});BB(.1,2.2,.1,0x3a3a42,.4,1.1,-1.1,{ns:true});BB(1,.06,1,0x8a8a92,0,.2,-1.6,{ns:true})}
    /* 인쇄 기장 · 클라이언트 */
    k.npc(PX+2,PZ+2.4,-PI*.2,'idle',true,47,GKOUT(0x3a4a6a,0x2a2a3a,{cap:0x2a4a7a}));
    k.npc(BX+1.6,BZ+1.1,-PI*.45,'idle',false,36,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x8a3a4a}));
    k.sign('○○인쇄 · 오프셋 4도',-3.4,5.2,zb+.1,5,.7,'#f4f0e8','#2a2a36',34);
    let lastStack=0;
    k.ticks.push(T=>{rolls.forEach((r,i)=>{r.rotation.x=T*4*(i%2?1:-1)});sheets.forEach((s,i)=>{const u=((T*.5)+i/5)%1;s.position.x=PX+4.4+u*2;s.position.y=1.15-u*.5});
      const h=.1+((T*.02)%.6);stack.scale.y=h/.1;stack.position.y=.5+h/2;hung.forEach((m,i)=>{m.rotation.y=Math.sin(T*.8+i)*.08})});GFIN(k)});
})();
