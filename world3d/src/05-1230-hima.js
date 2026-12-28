/* ===== 여행 가이드 4·5단계 (히말라야 가이드 · 에베레스트 대장) 전용 장면 6개 =====
 *  4단계 — 설산에 오르기 전 '준비 과정': 장비 점검 / 등반 루트 브리핑 / 고소 적응 훈련 걷기
 *  5단계 — 설산 정상에서 태극기: 태극기 꽂기 / 태극기 펼치고 단체 만세 사진 / 일출 세리머니 */
(function(){
  const PI=Math.PI;
  const GEAR=(c,cap)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||0xcc3a3a,pack:true});
  const COL=[0xcc3a3a,0x3a8ae8,0xe8a838,0x3aaa6a,0xff8a2a,0x8a5ad0,0xe8608a];
  const PK=(root,x,z,r,h,c)=>{meshIn(root,coneOf(r,h,5),c,x,h/2-1,z,false);meshIn(root,coneOf(r*.45,h*.38,5),0xffffff,x,h*.81-1,z,false)};
  const SNOW=(root,ticks,n,xr,hh,zr)=>{const ms=[];for(let i=0;i<n;i++)ms.push(glow(.07,.07,.04,0xffffff,rand(-xr,xr),rand(0,hh),rand(-zr,zr),root));ticks.push(T=>ms.forEach((m,i)=>{m.position.y-=.025+(i%3)*.01;m.position.x+=Math.sin(T+i)*.005;if(m.position.y<0)m.position.y=hh}))};
  /* ---- 태극기 그림 · 펄럭이는 깃발 ---- */
  function tgkDraw(c,w,h){
    c.fillStyle='#fff';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,r=h*.25;
    c.save();c.translate(cx,cy);c.rotate(-.55);
    c.fillStyle='#cd2e3a';c.beginPath();c.arc(0,0,r,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(0,0,r,0,PI);c.fill();
    c.fillStyle='#cd2e3a';c.beginPath();c.arc(-r/2,0,r/2,0,PI);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(r/2,0,r/2,PI,0);c.fill();c.restore();
    const dx=w*.36,dy=h*.34,L=h*.2,t=h*.034,gap=h*.062;
    const tri=(pat,x,y,sx,sy)=>{const th=Math.atan2(sy*dy,sx*dx);c.save();c.translate(x,y);c.rotate(th+PI/2);c.fillStyle='#111';for(let i=0;i<3;i++){const yy=(i-1)*gap;if(pat[i])c.fillRect(-L/2,yy-t/2,L,t);else{c.fillRect(-L/2,yy-t/2,L*.45,t);c.fillRect(L*.05,yy-t/2,L*.45,t)}}c.restore()};
    tri([1,1,1],cx-dx,cy-dy,1,1);tri([0,1,0],cx+dx,cy-dy,-1,1);tri([1,0,1],cx-dx,cy+dy,1,-1);tri([0,0,0],cx+dx,cy+dy,-1,-1);
  }
  function tgkFlag(root,ticks,x,y,z,w,h){
    const m=canvasPlane(w,h,Math.round(w*110),Math.round(h*110),tgkDraw,root,x,y,z);m.geometry.dispose();m.geometry=new THREE.PlaneGeometry(w,h,18,4);m.material.side=THREE.DoubleSide;
    const pos=m.geometry.attributes.position,n=pos.count,x0=[];for(let i=0;i<n;i++)x0.push(pos.getX(i));
    ticks.push(T=>{for(let i=0;i<n;i++){const u=(x0[i]+w/2)/w;pos.setZ(i,Math.sin(T*4.2+x0[i]*2.4)*.2*u)}pos.needsUpdate=true});return m}
  const reg=(key,root,cx,spots,cam,env,bg,path)=>{const o=regScene(key,{root,cx,spots,cam,env,bg,path});return o};

  /* ================= 4단계-① 장비 점검 — 산장 앞마당에 장비를 펼쳐 놓고 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,160,120,0xf4f8ff);PK(root,-6,-60,26,40,0x6a6a7a);PK(root,-40,-56,20,28,0x7a7a88);PK(root,42,-54,22,30,0x6a7080);
    B(9,4,5,0x8a5a2b,-10,2,-8);B(10,.6,6,0xcc3a3a,-10,4.3,-8);B(1.6,2.4,.12,0x4a2e18,-10,1.2,-5.45);glow(1.2,1,.1,0xffd88a,-12.4,2.2,-5.45,root);glow(1.2,1,.1,0xffd88a,-7.6,2.2,-5.45,root);B(.9,2,.9,0x5a4a3a,-12.6,5,-9);
    const smoke=[];for(let i=0;i<7;i++)smoke.push(glow(.6,.6,.6,0xe8e8ee,-12.6,6,-9,root));
    const TARP=[0x3a8ae8,0xff8a2a,0x3aaa6a];
    for(let i=0;i<3;i++){B(4.4,.05,3.2,TARP[i],-5+i*5.2,.03,1,{ns:true})}
    for(let i=0;i<4;i++){B(.9,1.1,.55,COL[i%7],-6.3+i*.85,.62,.6);B(.6,.5,.4,0xf4f4f4,-6.3+i*.85,.35,1.1,{ns:true})}
    for(let i=0;i<4;i++){B(1.5,.06,.06,0x9a9aa4,-1.2+i*.2,.12,.2+i*.5,{ns:true});B(.4,.08,.06,0x6a6a72,-.4+i*.2,.14,.2+i*.5,{ns:true});B(.4,.16,.3,0x3a3a44,.4+i*.55,.12,2.2,{ns:true})}
    for(let i=0;i<4;i++){const c=meshIn(root,new THREE.CylinderGeometry(.2,.2,1.3,12),i%2?0x3aaa6a:0xcc3a3a,4.2+i*.65,.7,.6);meshIn(root,new THREE.TorusGeometry(.45,.1,8,16),0xe8a838,5.2+i*.1,.1,2.2+(i%2)*.2).rotation.x=PI/2}
    B(.12,1.6,.12,0x5a3a22,-2.2,.8,4.6,{ns:true});B(.12,1.6,.12,0x5a3a22,2.2,.8,4.6,{ns:true});
    canvasPlane(3.2,1.6,320,160,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('장비 점검표',14,32);c.font="22px 'Malgun Gothic',sans-serif";['☑ 아이젠(크램폰)','☑ 피켈 · 로프','☑ 산소통 · 방한복','☐ 마지막 확인 중'].forEach((s,i)=>c.fillText(s,14,66+i*26))},root,0,1.7,4.55);
    const o=reg('hima_gear_check',root,cx,{stand:{x:0,y:0,z:5.6,yaw:0}},{pos:[11,6.5,15],look:[0,1.2,-1]},{hemi:1,sun:.9},0x6ab4f0);
    [[-6,3.4,.6,'carry'],[-1.6,2.8,.3,'idle'],[4.4,3.8,-.3,'carry'],[8.4,2.6,-.5,'idle'],[1.8,-1.6,PI*.9,'idle']].forEach(([x,z,y,p],i)=>addNpc(o,x,z,y,{pose:p,age:28+i*4,male:i%2===0,outfit:GEAR(COL[(i+1)%7])}));
    SNOW(root,ticks,120,14,10,8);ticks.push(T=>smoke.forEach((m,i)=>{const k=(T*.5+i*.14)%1;m.position.y=5.6+k*4;m.position.x=-12.6+k*2;m.scale.setScalar(.5+k*1.4)}));
    o.tick=T=>ticks.forEach(f=>f(T));
  })();

  /* ================= 4단계-② 등반 루트 브리핑 — 대형 텐트 안, 지형 모형 앞에서 ================= */
  (function(){
    const k=GK('hima_briefing',22,14,6,0x6a5a4a,0xd87a2a,0xa8501a,'wood',{pos:[12,6.5,11],look:[0,1.2,-2]},{hemi:.85,sun:.4},0xd8c8b0,{x:5,y:0,z:1.8,yaw:Math.PI});const {B,M,zb}=k;const ticks=[];
    B(22,.2,.2,0x5a3a22,0,5.6,-1,{ns:true});B(22,.2,.2,0x5a3a22,0,5,-6,{ns:true});
    for(let i=0;i<5;i++){B(.04,.5,.04,0x333,-8+i*4,5.35,-1,{ns:true});glow(.4,.5,.4,0xffd88a,-8+i*4,4.9,-1,k.root)}
    B(6.4,.9,4.4,0x5a3a22,0,.45,-2.2);B(5.8,.3,3.8,0x8a6a4a,0,1.05,-2.2);
    [[-1.8,.4,.7,.9],[-.6,-.6,.9,1.3],[.8,.2,.8,1],[1.9,-.7,1.1,.8]].forEach(([x,z,w,h])=>{B(w+.4,h*.7,w+.4,0x7a7a88,x,1.2+h*.35,-2.2+z,{ns:true});B(w,h*.5,w,0xf4f4f4,x,1.2+h*.7+h*.25,-2.2+z,{ns:true})});
    B(1.1,1.6,1.1,0x7a7a88,0,1.2+.8,-2.2);B(.8,.9,.8,0xffffff,0,1.2+1.6+.45,-2.2);
    const route=[[-2.5,1.1],[-1.9,.9],[-1.2,.6],[-.7,.2],[-.3,-.2],[0,-.7]].map((p,i)=>glow(.2,.2,.2,0xff4a2a,p[0],1.35+i*.25,-2.2+p[1],k.root));
    ticks.push(T=>route.forEach((m,i)=>{m.visible=((T*1.2)%8)>i+.5}));
    const ws=k.sign('등반 루트',0,4.6,zb+.2,6,.7,'#fff','#8a3a14',30);
    canvasPlane(10,2.2,1000,220,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('BC → C1 → C2 → C3 → 정상',w/2,90);c.font="40px 'Malgun Gothic',sans-serif";c.fillStyle='#8a3a14';c.fillText('5,364m   6,065m   6,400m   7,200m   8,848m',w/2,160)},k.root,0,2.9,zb+.3);
    for(let i=0;i<6;i++){const x=-5+i*2;k.chair(x,1.6,0x5a3a22);if(i!==5)k.npc(x,1.6,PI,'sit',i%2===0,26+i*3,GEAR(COL[i%7],0x3a3a44))}
    k.npc(-3.6,-4.9,0,'wave',true,45,GEAR(0xcc3a3a));
    for(let i=0;i<4;i++)B(.8,.5,.5,[0x3a8ae8,0xff8a2a,0x3aaa6a,0xcc3a3a][i],-9.2,.3+i*.55,-5.2+((i*3)%2)*.1,{ns:true});
    B(1,1.1,.6,0xcc3a3a,9.4,.55,-5.2);B(1,1.1,.6,0x3a8ae8,9.4,.55,-4.4);k.lamp(0,4.6,-1,0xffd890,1,18);
    const o=SCENES.hima_briefing;o.tick=T=>{ticks.forEach(f=>f(T))};
  })();

  /* ================= 4단계-③ 고소 적응 훈련 — 베이스캠프 위 설원을 한 줄로 오르내리며 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,200,140,0xf4f8ff);PK(root,0,-72,34,52,0x6a6a7a);PK(root,-40,-62,24,34,0x7a7a88);PK(root,42,-60,26,38,0x6a7080);
    for(let i=0;i<9;i++)B(70,.3+i*.22,3,0xf4f8ff,0,(.3+i*.22)/2,-7-i*3,{ns:true});
    const TC=[0xff8a2a,0x3a8ae8,0xcc3a3a,0x3aaa6a,0xffd23f];for(let i=0;i<8;i++){const x=-14+i*4,z=-10-(i%2)*4;meshIn(root,coneOf(1.8,1.6,4),TC[i%5],x,1+(i%2)*1.6,z,true).rotation.y=PI/4}
    for(let i=0;i<14;i++)B(.7,.5,.04,COL[i%7],-12+i*1.8,4.6,-5,{ns:true});B(.14,4.8,.14,0x886644,-13,2.4,-5,{ns:true});B(.14,4.8,.14,0x886644,13,2.4,-5,{ns:true});
    for(let i=0;i<10;i++)B(.7,.7,.7,0x7a7a88,-11+(i*5)%22,.35,-4.4+(i%3)*.3,{ns:true});
    const PATH=[[-9,3],[9,3],[9,-2.2],[-9,-2.2]];
    const o=reg('hima_acclimatize',root,cx,{stand:{x:-9,y:0,z:3,yaw:PI/2}},{pos:[9,8.5,15],look:[0,1.6,-2]},{hemi:1,sun:.9},0x6ab4f0,PATH);
    for(let i=0;i<6;i++)addNpc(o,0,0,0,{path:PATH,follow:-(2.4+i*1.35),age:25+i*4,male:i%2===0,outfit:GEAR(COL[(i+2)%7],i%2?0xf4f4f6:0xcc3a3a)});
    const yaks=[];for(let i=0;i<2;i++){const g=new THREE.Group();root.add(g);const b=Bx(g);b(1.6,.9,.7,0x3a2a1a,0,.8,0);b(.5,.5,.5,0x3a2a1a,.95,1,0,{ns:true});b(.12,.12,.5,0xf4f4f6,1.1,1.35,.28,{ns:true});b(.12,.12,.5,0xf4f4f6,1.1,1.35,-.28,{ns:true});for(const [dx,dz] of[[-.6,-.25],[-.6,.25],[.6,-.25],[.6,.25]])b(.14,.6,.14,0x2a1c10,dx,.3,dz,{ns:true});b(.9,.5,.8,COL[i],0,1.35,0,{ns:true});b(.6,.5,.6,0xf4f4f6,-.2,1.8,0,{ns:true});yaks.push([g,-(11+i*2.4)])}
    SNOW(root,ticks,140,16,10,10);
    ticks.push((T,S0)=>{});
    o.tick=(T,pose,me)=>{ticks.forEach(f=>f(T));for(const [g,fr] of yaks){const q=pathPos(PATH,S.walkD+fr);g.position.set(q.x,Math.abs(Math.sin(T*3))*.04,q.z);g.rotation.y=q.yaw-PI/2}};
  })();

  const NM={hima_gear_check:'히말라야 장비 점검',hima_briefing:'등반 루트 브리핑',hima_acclimatize:'고소 적응 훈련',};
  try{for(const k in NM)PLACE_N[k]=NM[k]}catch(e){}
})();
