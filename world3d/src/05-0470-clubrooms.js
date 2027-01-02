/* ===== 동아리방 12곳: 밴드 · 과학 · 봉사 · 독서 · 요리 · 촬영 · 연극 · 체육 · 미술 · 코딩 · 토론 · 동물원예 ===== */
(function(){
  const ST=(t,b,s)=>({top:t,bottom:b||0x2a3550,jacket:s||null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});
  const SK=(t,b)=>({top:t,bottom:b||0x3a3a52,jacket:null,tie:null,skirt:true,ribbon:0xff7aa8,shoe:0xf0f0f0});
  const sign=(root,txt,col,bg,x,y,z,w,h,ry)=>canvasPlane(w||2.6,h||.7,260,70,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=col;c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2)},root,x,y,z,ry);
  const CAM=(a,b,c,d,e,f)=>({pos:[a*.78,b*.82,c*.78],look:[d,e,f-.6]});
  /* 🎸 밴드부 */
  (function(){
    const {root,B,o}=homeScene('club_band',13,9,3.8,0x7a6a62,0x4a4a56,0x2a2a34,'carpet',null,{stand:{x:.6,y:0,z:1.2,yaw:Math.PI},sit:{x:.6,y:0,z:1.2,yaw:Math.PI}},CAM(7.4,4.4,7.2,0,1.4,-1.6),{hemi:.85,sun:.25},0x1a1418);
    for(let i=0;i<10;i++)for(let j=0;j<3;j++)B(.9,.9,.12,(i+j)%2?0x2c2c36:0x34343e,-5.2+i*1.15,.7+j*1.05,-4.42,{ns:true});   // 방음 패널
    B(2.4,.35,2,0x4a2a2a,-3.4,.18,-2.6);   // 드럼 단상
    const dr=(x,y,z,r,h,c)=>meshIn(root,cylOf(r,r,h,16),c,x,y,z,false);dr(-3.4,.75,-2.6,.55,.5,0xb03030);dr(-4.2,1,-2.8,.32,.3,0x2a6ab0);dr(-2.6,1,-2.8,.32,.3,0x2a6ab0);dr(-4.4,.6,-2.2,.45,.5,0x9a2a2a);
    meshIn(root,cylOf(.5,.5,.05,18),0xe8c040,-4.5,1.7,-2.9,false);meshIn(root,cylOf(.5,.5,.05,18),0xe8c040,-2.4,1.6,-3,false);B(.05,1.5,.05,0x888,-4.5,.85,-2.9,{ns:true});B(.05,1.4,.05,0x888,-2.4,.8,-3,{ns:true});
    B(1.1,1.5,.8,0x1a1a1a,.6,.75,-3.7);B(.9,.9,.05,0x333,.6,.9,-3.28,{ns:true});B(1.1,1.5,.8,0x1a1a1a,2.2,.75,-3.7);B(.9,.9,.05,0x333,2.2,.9,-3.28,{ns:true});   // 앰프
    for(const [x,c] of[[4.6,0xc23a3a],[5.2,0x2a6ab0],[5.8,0x3aa860]]){B(.5,.7,.12,c,x,1.8,-4.38,{ns:true});B(.12,.9,.08,0x6a4a2a,x,2.55,-4.38,{ns:true})}   // 벽에 걸린 기타
    B(.05,1.7,.05,0x333,-1.2,.85,-1.2,{ns:true});B(.1,.22,.1,0x222,-1.2,1.75,-1.2,{ns:true});   // 마이크 스탠드
    const ls=[];for(let i=0;i<12;i++)ls.push(glow(.14,.14,.14,[0xffd23f,0xff6a8a,0x6adfff,0x9aff7a][i%4],-5.5+i*1,3.5,-4.2,root));
    sign(root,'🎸 BAND ROOM','#ffd0e8','#2a1a2a',0,3.1,-4.3,3,.7);
    o.tick=T=>ls.forEach((m,i)=>{m.material.opacity=.6+Math.sin(T*3+i)*.4;m.material.transparent=true});
    addNpc(o,-3.4,-3.3,0,{pose:'drum',age:17,male:true,outfit:ST(0x2a2a32,0x15151c)});addNpc(o,-1.4,-.8,.2,{pose:'strum',age:17,male:true,outfit:ST(0x3a5a8a)});addNpc(o,1.6,-.4,-.4,{pose:'sing',age:16,male:false,outfit:SK(0xc23a6a)});addNpc(o,4.2,-.8,-.8,{pose:'strum',age:17,male:true,outfit:ST(0x6a3a8a)});
  })();
  /* 🔬 과학탐구반 */
  (function(){
    const {root,B,o}=homeScene('club_science',13,9,3.8,0xd8dce0,0xf0f2f4,0x8a8e96,'tile',null,{stand:{x:0,y:0,z:.8,yaw:Math.PI},sit:{x:0,y:0,z:.8,yaw:Math.PI}},CAM(7.6,4.8,7.4,0,1.3,-1.2),{hemi:.9,sun:.4},0xe4e8ec);
    for(const x of[-3.4,0,3.4]){B(2.6,1,1.3,0x4a5a6a,x,.5,-2.2);B(2.8,.1,1.5,0x2a2a32,x,1.05,-2.2,{ns:true})}
    const cols=[0xff5a5a,0x5ad8ff,0x7aff7a,0xffd23f,0xd88aff];
    for(let i=0;i<12;i++){const x=-4.2+i*.75;meshIn(root,cylOf(.16,.16,.5,10),cols[i%5],x,1.35,-2.2+((i%3)-1)*.3,false)}
    const st=[steam(root,-3.4,1.7,-2.2,3,0x9aff9a,.9,.2,.14),steam(root,3.4,1.7,-2.2,3,0xff9aff,.9,.2,.14)];
    meshIn(root,cylOf(.12,.2,.5,8),0xe8e8e8,0,1.4,-2.2,false);B(.15,.5,.15,0x222,0,1.7,-2.3,{ns:true});   // 현미경
    canvasPlane(4,2.2,320,180,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);const n=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg'];n.forEach((t,i)=>{c.fillStyle=cols[i%5].toString(16).length?'#'+cols[i%5].toString(16).padStart(6,'0'):'#ccc';c.fillRect(8+(i%6)*52,10+Math.floor(i/6)*60,46,52);c.fillStyle='#222';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText(t,8+(i%6)*52+23,10+Math.floor(i/6)*60+34)});c.fillStyle='#2a6ad8';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('원소 주기율표',w/2,160)},root,-3.2,2.6,-4.4);
    B(4,2.2,.1,0x1e3a2a,3.4,2.6,-4.4);canvasPlane(3.6,2,300,170,(c,w,h)=>{c.fillStyle='#1e3a2a';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f4';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('E = mc²',20,50);c.font="20px 'Malgun Gothic',sans-serif";c.fillText('2H₂ + O₂ → 2H₂O',20,100);c.fillText('F = ma',20,140)},root,3.4,2.6,-4.34);
    o.tick=T=>st.forEach(f=>f(T));
    const WC={top:0xffffff,bottom:0x3a3a52,jacket:0xffffff,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0};
    addNpc(o,-1.6,-1.2,Math.PI*0+.2,{pose:'tube',age:17,male:true,outfit:WC});addNpc(o,2,-1.2,-.3,{pose:'typing',age:17,male:false,outfit:Object.assign({},WC,{skirt:true,ribbon:0x5ac8ff})});
  })();
  /* 🤲 봉사 동아리 */
  (function(){
    const {root,B,o}=homeScene('club_volunteer',13,9,3.8,0xf0e4d0,0xfaf2e4,0x9a8a72,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(7.4,4.8,7.4,0,1.2,-1.2),{hemi:.95,sun:.5},0xf6eee0);
    B(7,.14,1.6,0xc8a070,0,1.0,-2.4);for(const x of[-3,3])for(const z of[-3,-1.8])B(.14,1,.14,0x6a4a2a,x,.5,z,{ns:true});
    const bc=[0xff7a5a,0xffd23f,0x7ad8ff,0x9aff7a,0xff8ae8];
    for(let r=0;r<2;r++)for(let i=0;i<8;i++)B(.75,.35,.6,bc[(i+r)%5],-2.8+i*.8,1.25+r*.38,-2.4,{ns:true});   // 도시락 더미
    for(let i=0;i<4;i++)B(1.1,.9,.9,0xc8a070,-5.2+(i%2)*1.2,.45+Math.floor(i/2)*.9,-3.6);   // 상자
    B(2.8,1.6,.1,0xfff6d8,4,2.4,-4.4);canvasPlane(2.6,1.4,260,140,(c,w,h)=>{c.fillStyle='#fff6d8';c.fillRect(0,0,w,h);c.fillStyle='#e8486a';c.font='60px sans-serif';c.textAlign='center';c.fillText('❤',w/2,70);c.fillStyle='#4a3a2a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('함께하는 봉사',w/2,112)},root,4,2.4,-4.34);
    sign(root,'🤲 따뜻한 도시락 나눔','#fff','#e8786a',-1,3.3,-4.4,3.6,.7);
    const hs=[];for(let i=0;i<4;i++){const m=canvasPlane(.4,.4,64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('❤',w/2,h/2)},root,0,0,0);hs.push(m)}
    o.tick=T=>hs.forEach((m,i)=>{const k=(T*.3+i/4)%1;m.position.set(-1+i*1.4-1.4,2+k*1.2,-1.8);m.material.opacity=1-k;m.material.transparent=true;m.rotation.y=.4});
    const V={top:0xffd23f,bottom:0x2a3550,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0};
    addNpc(o,-1.8,-.4,.2,{pose:'carry',age:17,male:false,outfit:Object.assign({},V,{skirt:true})});addNpc(o,2.4,-.2,-.3,{pose:'carry',age:17,male:true,outfit:V});addNpc(o,4.6,.6,-.6,{pose:'wave',age:16,male:false,outfit:Object.assign({},V,{skirt:true,ribbon:0xff7aa8})});
  })();
  /* 📖 독서 동아리 */
  (function(){
    const {root,B,o}=homeScene('club_book',13,9,4,0x9a7a52,0xd8c298,0x6a4a2a,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(7.2,4.4,7.2,0,1.4,-1.2),{hemi:.7,sun:.3},0xe8d8b8);
    const bc=[0xc23a3a,0x2a6ab0,0x3a8a4a,0xe8b040,0x7a4aa8,0x5a5a62,0xd86a2a];
    for(const x of[-4.8,-1.6,1.6,4.8]){B(2.6,3.2,.5,0x5a3a22,x,1.6,-4.4);for(let s=0;s<4;s++){B(2.4,.06,.5,0x7a5232,x,.5+s*.75,-4.2,{ns:true});for(let i=0;i<9;i++)B(.2,.55+((i*7+s)%3)*.08,.4,bc[(i+s*2+Math.floor(x))%7|0],x-1+i*.25,.8+s*.75,-4.2,{ns:true})}}
    B(3.4,.16,1.5,0x8a5a32,0,1.0,-1.6);for(const x of[-1.4,1.4])for(const z of[-2.2,-1])B(.14,1,.14,0x6a4a2a,x,.5,z,{ns:true});
    for(let i=0;i<4;i++)B(.5,.08,.65,bc[i],-1+i*.7,1.14,-1.6,{ns:true});
    B(1.6,.8,1.2,0xa23a3a,-5.2,.4,1.2);B(1.6,1.2,.3,0xa23a3a,-5.2,1.1,.7);   // 안락의자
    B(.1,1.6,.1,0x333,-5.2,.8,2.4,{ns:true});glow(.7,.5,.7,0xffd88a,-5.2,1.9,2.4,root);
    B(.2,3,2.4,0xbfe4ff,-6.4,2.2,1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.4});
    const dust=[];for(let i=0;i<10;i++)dust.push(glow(.05,.05,.05,0xfff0c8,0,0,0,root));
    o.tick=T=>dust.forEach((m,i)=>{const k=(T*.12+i/10)%1;m.position.set(5.6-k*3+Math.sin(i)*.3,1+Math.sin(i*2+T)*.6+1,1+Math.cos(i)*1.2);m.material.opacity=.5+Math.sin(T+i)*.3;m.material.transparent=true});
    addNpc(o,-1,-.2,.3,{pose:'readst',age:17,male:false,outfit:SK(0xe8d8c0,0x4a5a7a)});addNpc(o,1.6,-.3,-.3,{pose:'readst',age:17,male:true,outfit:ST(0x8a9ab8)});
  })();
  /* 🍳 요리 동아리 */
  (function(){
    const {root,B,o}=homeScene('club_cook',13,9,4,0xe8e0d0,0xfaf4e8,0x8a7a62,'tile',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(7.6,5,7.6,0,1.2,-1.4),{hemi:.95,sun:.5},0xf2ead8);
    B(8.4,1,1.4,0xd8d2c4,0,.5,-3.2);B(8.6,.14,1.6,0x6a5a4a,0,1.07,-3.2,{ns:true});
    for(const x of[-2.8,-.6]){meshIn(root,cylOf(.5,.5,.12,16),0x2a2a30,x,1.18,-3.2,false);glow(.8,.04,.8,0xff6a3a,x,1.26,-3.2,root);meshIn(root,cylOf(.38,.38,.4,14),0xb8b8c0,x,1.45,-3.2,false)}
    const st=[steam(root,-2.8,1.9,-3.2,3,0xf4f4f0,1,.2,.15),steam(root,-.6,1.9,-3.2,3,0xf4f4f0,1,.2,.15)];
    B(8.6,.1,.4,0x777,0,3.3,-4.3,{ns:true});for(let i=0;i<9;i++){B(.04,.5,.04,0x666,-4+i*1,2.95,-4.25,{ns:true});B(.35,.4,.05,[0xc0c4cc,0xd86a3a,0x888][i%3],-4+i*1,2.5,-4.25,{ns:true})}
    B(2.6,1,1.4,0x9a7a52,3.6,.5,.2);B(2.8,.12,1.6,0xe8d8b0,3.6,1.04,.2,{ns:true});B(.9,.5,.9,0xf6e6c0,3.6,1.34,.2,{ns:true});B(.7,.3,.7,0xf8a0b8,3.6,1.74,.2,{ns:true});B(.1,.3,.1,0xff4a6a,3.6,2.05,.2,{ns:true});   // 케이크 탁자
    B(.7,1,.6,0xf4f4f0,-5.2,.5,.8);B(.7,.3,.5,0xe8e8e8,-5.2,1.15,.8,{ns:true});   // 밀가루 포대
    sign(root,'🍳 COOKING CLUB','#a8482a','#fff6e0',4,3.4,-4.4,3,.7);
    o.tick=T=>st.forEach(f=>f(T));
    const AP={top:0xffffff,bottom:0x3a3a42,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:0xffffff};
    addNpc(o,-1.8,-1.9,0,{pose:'stir',age:17,male:false,outfit:Object.assign({},AP,{skirt:true})});addNpc(o,1.2,-.4,.3,{pose:'stir',age:17,male:true,outfit:AP});addNpc(o,3.6,1.6,Math.PI,{pose:'wave',age:16,male:false,outfit:Object.assign({},AP,{skirt:true})});
  })();
  /* 📷 촬영 동아리 */
  (function(){
    const {root,B,o}=homeScene('club_film',13,9,3.8,0x4a4a58,0x4a4a58,0x2a2a34,'concrete',null,{stand:{x:.4,y:0,z:1.2,yaw:Math.PI},sit:{x:.4,y:0,z:1.2,yaw:Math.PI}},CAM(7.2,4.4,7,0,1.4,-1.6),{hemi:.9,sun:.3},0x18181e);
    B(5,3.2,.12,0x2ab86a,-.6,1.6,-4.4);   // 그린 스크린
    B(.06,1.6,.06,0x222,2.8,.8,-1.4,{ns:true});B(.06,1.6,.06,0x222,3.2,.8,-1.2,{ns:true});B(.06,1.6,.06,0x222,2.6,.8,-1,{ns:true});B(.7,.5,.5,0x15151a,2.9,1.9,-1.2);B(.3,.3,.35,0x2a2a36,2.9,1.9,-.85,{ns:true});   // 삼각대와 카메라
    for(const [x,z] of[[-3.6,-1.8],[4.4,-2.2]]){B(.06,2.2,.06,0x333,x,1.1,z,{ns:true});B(1.2,1.2,.12,0x15151a,x,2.4,z);glow(1.05,1.05,.04,0xfff4d8,x,2.4,z+.08,root)}   // 소프트박스
    B(.9,.6,.2,0x222,-5.2,1,0.6);canvasPlane(.8,.5,160,100,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#111';c.font='bold 22px sans-serif';c.fillText('SCENE 3 / TAKE 2',6,34);c.fillRect(0,48,w,6);for(let i=0;i<8;i++)c.fillRect(i*20,56,10,14)},root,-5.2,1,.72);   // 슬레이트
    B(2.2,1.3,.1,0x15151a,-4.6,2.6,-4.3);canvasPlane(2,1.1,200,110,(c,w,h)=>{c.fillStyle='#223';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ff9a4a');g.addColorStop(1,'#4a2a6a');c.fillStyle=g;c.fillRect(8,8,w-16,h-16);c.fillStyle='#fff';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('우리의 여름',w/2,h/2+8)},root,-4.6,2.6,-4.24);
    const rec=glow(.18,.18,.18,0xff2a2a,3,2.35,-.9,root);
    sign(root,'📷 ACTION!','#ffeaa8','#2a1a1a',0,3.4,-4.3,2.6,.7);
    o.tick=T=>{rec.material.opacity=Math.sin(T*4)>0?1:.15;rec.material.transparent=true};
    addNpc(o,-1.4,-.6,.2,{pose:'film',age:17,male:true,outfit:ST(0xc8c8d0,0x2a2a32)});addNpc(o,1.2,-2.4,0,{pose:'act',age:17,male:false,outfit:SK(0xc23a6a,0x15151c)});
  })();
  /* 🎭 연극부 */
  (function(){
    const {root,B,o}=homeScene('club_theater',14,10,4.6,0x4a2a2a,0x5a2a30,0x2a1418,'wood',null,{stand:{x:0,y:0,z:-1.4,yaw:Math.PI},sit:{x:0,y:0,z:-1.4,yaw:Math.PI}},CAM(6.4,3.6,6.4,0,1.8,-2.4),{hemi:.85,sun:.25},0x1a0e10);
    B(9,.5,4,0x6a4a32,0,.25,-2.6);B(9.4,3.8,.4,0x8a1a2a,0,2.4,-4.9);
    for(const x of[-4.4,4.4]){B(.9,3.6,.5,0x9a1a2a,x,2.2,-3.2);B(.5,3.4,.5,0x8a1a2a,x+(x<0?.7:-.7),2.1,-3.2,{ns:true})}   // 커튼
    B(10,.7,.5,0x9a1a2a,0,4.2,-3.2,{ns:true});
    const sp=[];for(const [x,c] of[[-2.8,0xffe8a8],[0,0xffd0ff],[2.8,0xa8e8ff]]){B(.5,.4,.5,0x222,x,4.1,-1.2,{ns:true});const g=glow(.9,.05,.9,c,x,.58,-2.6,root);sp.push(g);glow(.3,.3,.3,c,x,3.9,-1.2,root)}
    B(1,1,.9,0xc8a050,3.4,1,-2.4);B(.7,.35,.7,0xe8c840,3.4,1.65,-2.4,{ns:true});B(.7,1.6,.1,0x8a6a4a,-3.4,1.3,-2.4);   // 소품 · 왕관 · 문
    for(let r=0;r<2;r++)for(let i=0;i<6;i++)B(.6,.5,.5,0x7a2a3a,-3.5+i*1.4,.25,2.6+r*1.1);   // 객석
    canvasPlane(2,.5,200,50,(c,w,h)=>{c.fillStyle='#2a1418';c.fillRect(0,0,w,h);c.fillStyle='#ffd28a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🎭 햄릿 · 공연중',w/2,h/2)},root,0,3.3,-4.68);
    o.tick=T=>sp.forEach((g,i)=>{g.material.opacity=.55+Math.sin(T*1.5+i)*.25;g.material.transparent=true});
    addNpc(o,-1,-1.6,Math.PI,{pose:'act',age:17,male:true,outfit:{top:0xd8b040,bottom:0x6a2a2a,jacket:0x8a1a2a,tie:null,skirt:false,ribbon:null,shoe:0x3a2a1a}});addNpc(o,2.2,-2.4,Math.PI-.3,{pose:'sing',age:17,male:false,outfit:{top:0xf4e0f0,bottom:0xe8a0c0,jacket:null,tie:null,skirt:true,ribbon:0xffd23f,shoe:0xf0f0f0}});
  })();
  /* ⚽ 체육부 */
  (function(){
    const {root,B,o}=homeScene('club_sports',14,10,4.4,0xc8b078,0xe8e0c8,0x6a5a3a,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(8,5,8,0,1.3,-1.2),{hemi:.9,sun:.5},0xefe6d0);
    for(let i=0;i<4;i++){B(1.1,3.2,.8,0x5a6a8a,-5.6+i*1.2,1.6,-4.4);B(.8,.9,.05,0x4a5a7a,-5.6+i*1.2,2.3,-3.98,{ns:true});B(.8,.9,.05,0x4a5a7a,-5.6+i*1.2,1.1,-3.98,{ns:true});cabFace(B,1.1,3.2,.9,0x5a6a8a,-5.6+i*1.2,1.6,-4.4,'locker')}   // 사물함
    B(.1,3,.1,0x666,4.6,1.5,-4.4,{ns:true});B(1.8,1.2,.1,0xf4f4f4,4.6,3.6,-4.5);B(.7,.05,.7,0xe8602a,4.6,3.05,-4.1,{ns:true});   // 농구 골대
    const ball=(x,y,z,c)=>meshIn(root,new THREE.SphereGeometry(.28,12,10),c,x,y,z,false);
    ball(-1,.3,-2,0xe8702a);ball(-.4,.3,-1.6,0xf4f4f4);ball(.3,.3,-2.2,0x2a6ab0);ball(1.2,.3,-1.8,0xe8e040);
    for(let i=0;i<5;i++)meshIn(root,new THREE.ConeGeometry(.2,.4,8),0xff7a2a,-3+i*.9,.2,-.4,false);   // 콘
    B(3,.2,1.4,0x2a6ab0,2.4,.1,-2.6);B(2.4,.5,.6,0x6a4a2a,-3.8,.45,.2);B(.12,.5,.12,0x555,-4.8,.25,.2,{ns:true});B(.12,.5,.12,0x555,-2.8,.25,.2,{ns:true});   // 매트 · 벤치
    sign(root,'⚽ 체육부 · 오늘도 파이팅!','#ffffff','#2a6ab0',0,3.6,-4.85,4,.7);
    const J=(c)=>({top:c,bottom:0x2a2a32,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});
    addNpc(o,-1.8,-.2,.4,{pose:'kick',age:17,male:true,outfit:J(0xe8402a)});addNpc(o,1.8,.4,-.3,{pose:'lift',age:17,male:true,outfit:J(0x2a6ab0)});addNpc(o,4.2,-.6,-.7,{pose:'shoot',age:16,male:false,outfit:Object.assign(J(0xf4f4f4),{skirt:true})});
  })();
  /* 🎨 미술부 */
  (function(){
    const {root,B,o}=homeScene('club_art',13,9,4,0xe8e0d8,0xfaf6ee,0x8a7a6a,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(7.4,4.6,7.4,0,1.4,-1.2),{hemi:.95,sun:.55},0xf6f0e6);
    const pal=[0xff5a5a,0xffd23f,0x5ad8ff,0x7aff9a,0xd88aff,0xff8a3a];
    for(const [x,z,r] of[[-3.2,-2.4,.2],[0,-2.8,-.1],[3.2,-2.2,.3]]){B(.08,2.2,.08,0x6a4a2a,x-.5,1.1,z,{ns:true});B(.08,2.2,.08,0x6a4a2a,x+.5,1.1,z,{ns:true});B(1.4,.08,.08,0x6a4a2a,x,1.1,z-.1,{ns:true});
      canvasPlane(1.3,1.7,130,170,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#'+pal[Math.abs(Math.floor(x*3))%6].toString(16).padStart(6,'0'));g.addColorStop(1,'#'+pal[(Math.abs(Math.floor(x*3))+2)%6].toString(16).padStart(6,'0'));c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(w*.6,h*.4,28,0,7);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,h*.7,w,h*.3)},root,x,1.5,z+.02,r)}   // 이젤과 캔버스
    B(2.6,.9,1.2,0xc8a070,4.8,.45,.4);for(let i=0;i<6;i++)B(.2,.4,.2,pal[i],4.2+i*.22,1.1,.4,{ns:true});   // 물감 탁자
    B(.8,1,.8,0xf4f0e8,-5.4,.5,-.2);B(.5,.6,.5,0xf4f0e8,-5.4,1.3,-.2,{ns:true});B(.3,.3,.3,0xf4f0e8,-5.4,1.75,-.2,{ns:true});   // 석고상
    for(let i=0;i<7;i++){const p=glow(.5,.04,.4,pal[i%6],-3+Math.sin(i*2.3)*3.5,.03,.2+Math.cos(i*1.7)*1.6,root)}   // 바닥 물감 자국
    B(5,.1,.14,0x8a6a4a,0,3.3,-4.4,{ns:true});for(let i=0;i<8;i++)B(.25,.3,.05,pal[i%6],-2.2+i*.6,3.1,-4.3,{ns:true});   // 빨랫줄 그림
    const AR={top:0xf6f0e4,bottom:0x4a4a62,jacket:0xf6f0e4,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:0x2a6ab0};
    addNpc(o,-3.2,-1.4,.3,{pose:'paint',age:17,male:false,outfit:Object.assign({},AR,{skirt:true,cap:null,ribbon:0xff8ab0})});addNpc(o,3.2,-1.2,-.3,{pose:'paint',age:17,male:true,outfit:AR});
  })();
  /* 💻 코딩 동아리: 밝은 동아리실, 책상에 앉아 코딩 */
  (function(){
    const {root,B,o}=homeScene('club_coding',13,9,3.8,0xc8b090,0xe4ecf4,0x8a8a98,'wood',null,{sit:{x:-1.6,y:0,z:-.9,yaw:Math.PI},stand:{x:-1.6,y:0,z:.6,yaw:Math.PI}},Object.assign(CAM(7.2,4.4,7,0,1.3,-1.4),{near:[8,4.9,6.4]}),{hemi:.95,sun:.5},0xe8eef4);
    const code=['def solve(n):','  for i in range(n):','    if i % 2 == 0:','      print(i)','  return n','','git commit -m "fix"','> build ok  ✓','$ run main.py'];
    const mons=[];
    for(const [x,cx2] of[[-4.2,'#0a1a12'],[-1.6,'#0a1220'],[1,'#12101e'],[3.6,'#0a1a12']]){
      B(2.2,.12,1.1,0xd8c098,x,1.0,-2);for(const dx of[-1,1])for(const dz of[-.45,.45])B(.1,1,.1,0x6a5a42,x+dx,.5,-2+dz,{ns:true});   // 책상
      B(.2,.4,.2,0x333,x,1.25,-2.3,{ns:true});B(1.15,.75,.08,0x15151c,x,1.75,-2.35,{ns:true});   // 모니터
      mons.push(canvasPlane(1.02,.62,220,130,(c,w,h)=>{c.fillStyle=cx2;c.fillRect(0,0,w,h);c.font='13px monospace';code.forEach((t,i)=>{c.fillStyle=['#4aff8a','#7ac8ff','#ffd23f','#ff9ad0'][i%4];c.fillText(t,8,18+i*13)})},root,x,1.75,-2.3));
      B(.7,.04,.24,0xcfcfd6,x,1.07,-1.7,{ns:true});B(.12,.05,.18,0xcfcfd6,x+.55,1.07,-1.7,{ns:true});B(.16,.2,.16,[0xe8402a,0x2a8ae8,0xf4f4f0,0xffd23f][Math.abs(Math.round(x))%4],x-.9,1.15,-2.1,{ns:true});   // 키보드 · 마우스 · 머그컵
      const cz=-.9;B(.66,.1,.5,0x3a5a8a,x,.5,cz+.12);B(.66,.7,.1,0x3a5a8a,x,.95,cz+.4);B(.12,.4,.12,0x333,x,.25,cz,{ns:true});B(.6,.06,.6,0x333,x,.05,cz,{ns:true});   // 의자
    }
    B(4.6,2.1,.1,0xf4f4f0,-1.5,2.7,-4.4);canvasPlane(4.4,1.9,360,160,(c,w,h)=>{c.fillStyle='#fbfbf6';c.fillRect(0,0,w,h);c.strokeStyle='#2a6ad8';c.lineWidth=3;[[30,24],[130,24],[230,24],[80,84],[180,84]].forEach(([x,y])=>c.strokeRect(x,y,70,38));c.beginPath();c.moveTo(65,62);c.lineTo(115,84);c.moveTo(165,62);c.lineTo(215,84);c.moveTo(265,62);c.lineTo(215,84);c.stroke();c.fillStyle='#d8362a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('알고리즘 스터디 · 오늘의 문제',16,146);c.fillStyle='#2a8a4a';c.font='15px monospace';c.fillText('O(n log n)',270,60);c.fillText('while True: learn()',200,130)},root,-1.5,2.7,-4.33);
    B(1.8,1.3,.1,0xe8c878,3.6,2.5,-4.4);canvasPlane(1.7,1.2,170,120,(c,w,h)=>{c.fillStyle='#fff3a8';c.fillRect(0,0,w,h);const cs=['#ffd23f','#ff9ac0','#9ae8ff','#b8ff9a'];for(let i=0;i<6;i++){c.fillStyle=cs[i%4];c.fillRect(8+(i%3)*54,8+Math.floor(i/3)*54,48,46);c.fillStyle='#444';c.font="11px 'Malgun Gothic',sans-serif";c.fillText(['TODO','버그!','아이디어','배포','공부','치킨'][i],12+(i%3)*54,32+Math.floor(i/3)*54)}},root,3.6,2.5,-4.33);   // 포스트잇 보드
    canvasPlane(1.2,1.6,120,160,(c,w,h)=>{c.fillStyle='#1a1a2a';c.fillRect(0,0,w,h);c.fillStyle='#4aff8a';c.font='bold 22px monospace';c.textAlign='center';c.fillText('Hello,',w/2,70);c.fillText('World!',w/2,100);c.fillStyle='#ffd23f';c.font='14px sans-serif';c.fillText('CODING CLUB',w/2,140)},root,5.6,2.4,-4.33);   // 포스터
    sign(root,'💻 CODING CLUB','#2a5aa8','#fff8e0',-5.6,3.3,-4.35,2.4,.6);
    B(2.4,3,.5,0x8a6a42,-5.4,1.5,-3.9);for(let s2=0;s2<4;s2++){B(2.2,.06,.5,0xa8824e,-5.4,.55+s2*.7,-3.7,{ns:true});for(let i=0;i<9;i++)B(.2,.5+((i*5+s2)%3)*.08,.4,[0xc23a3a,0x2a6ab0,0x3a8a4a,0xe8b040,0x7a4aa8,0x5a5a62][(i+s2)%6],-6.35+i*.24,.85+s2*.7,-3.7,{ns:true})}   // 개발 서적 책장
    sofaPair(B,2.0,.45,.9,0x3a8a7a,5.4,.22,.2,.8,.25,.7,.62,{noArm:1});B(.3,.5,.9,0x2a6a5a,4.3,.35,.2);B(.3,.5,.9,0x2a6a5a,6.5,.35,.2);B(1.2,.1,.7,0xd8c098,5.4,.4,-1.2);for(let i=0;i<4;i++)B(.2,.12,.2,[0xff8a3a,0xffd23f,0x7aff7a,0xff7aa8][i],4.95+i*.25,.5,-1.2,{ns:true});   // 소파와 간식 탁자
    B(.5,.5,.5,0x7a5232,-3.6,.25,1.8);B(.6,.7,.6,0x3f9a4a,-3.6,.85,1.8,{ns:true});B(.4,.5,.4,0x4aaa5a,-3.6,1.35,1.8,{ns:true});   // 화분
    B(.5,.8,.5,0xe8ecf0,6,.4,-3.4);B(.1,.3,.05,0x888,6.15,.55,-3.14,{ns:true});   // 미니 냉장고
    B(.3,.06,.3,0x2a2a32,-4.2,1.3,-1.9,{ns:true});   // 헤드폰
    addNpc(o,-4.2,-.9,Math.PI,{pose:'game',age:17,male:true,outfit:{top:0x3a5a8a,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0}});
    addNpc(o,1,-.9,Math.PI,{pose:'game',age:17,male:false,outfit:{top:0xe8a8c8,bottom:0x3a3a52,jacket:null,tie:null,skirt:true,ribbon:0xff7aa8,shoe:0xf0f0f0}});
    addNpc(o,3.6,-.9,Math.PI,{pose:'game',age:17,male:true,outfit:{top:0x6a8a5a,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0}});
    addNpc(o,-1.5,-3.5,0,{pose:'preach',age:18,male:true,outfit:{top:0xf4f4f4,bottom:0x2a3550,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222}});
    o.mons=mons;
  })();
  /* 🗣️ 토론부 */
  (function(){
    const {root,B,o}=homeScene('club_debate',13,9,4,0xd8d0c0,0xf0eadc,0x6a5a42,'wood',null,{stand:{x:0,y:0,z:-.6,yaw:Math.PI},sit:{x:0,y:0,z:-.6,yaw:Math.PI}},CAM(7.4,4.6,7.4,0,1.4,-1.2),{hemi:.85,sun:.4},0xe8e0d0);
    for(const x of[-2.8,2.8]){B(1.5,1.4,.8,0x6a4a2a,x,.7,-2.6);B(1.7,.14,1,0x8a6a42,x,1.45,-2.6,{ns:true});B(.4,.25,.3,0x222,x,1.65,-2.5,{ns:true})}   // 연단
    B(4.4,1.4,.1,0x1e3a2a,0,2.8,-4.4);canvasPlane(4.2,1.3,420,130,(c,w,h)=>{c.fillStyle='#1e3a2a';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f0';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('논제: 교복은 폐지해야 한다',w/2,h/2)},root,0,2.8,-4.34);
    B(1.2,.7,.14,0x15151c,0,1.7,-3.4);canvasPlane(1,.5,100,50,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font='bold 34px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('02:30',w/2,h/2)},root,0,1.7,-3.32);   // 타이머
    for(let r=0;r<2;r++)for(let i=0;i<6;i++)B(.55,.4,.5,0x8a6a42,-3.5+i*1.4,.2,2.4+r*1.1);   // 방청석
    canvasPlane(1.6,.9,160,90,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a6ad8';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('찬성 팀',w/2,36);c.fillStyle='#d8362a';c.fillText('반대 팀',w/2,72)},root,-5.4,2.2,-3.2);
    const D={top:0xf4f4f4,bottom:0x2a3550,jacket:0x2a3550,tie:0xc23a3a,skirt:false,ribbon:null,shoe:0x222};
    addNpc(o,-2.8,-1.4,Math.PI,{pose:'preach',age:17,male:true,outfit:D});addNpc(o,2.8,-1.4,Math.PI,{pose:'preach',age:17,male:false,outfit:Object.assign({},D,{skirt:true,tie:null,ribbon:0xc23a3a})});
  })();
  /* 🐾 동물·원예반 */
  (function(){
    const {root,B,o}=homeScene('club_animal',15,11,5,0x8ab86a,0xd8ecc8,0x7a6a52,'grass',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},CAM(8.4,5,8.2,0,1,-1.4),{hemi:.95,sun:.7},0xbfe4ff);
    for(const x of[-4,-1.6,.8]){B(2,.5,1.2,0x7a5232,x,.25,-3.2);B(1.8,.1,1,0x4a3220,x,.55,-3.2,{ns:true});for(let k=0;k<5;k++){B(.1,.4,.1,0x3f9a4a,x-.7+k*.35,.8,-3.2,{ns:true});B(.22,.22,.22,[0xff5a7a,0xffd23f,0xffffff,0xff8ae8,0xff7a3a][k],x-.7+k*.35,1.1,-3.2,{ns:true})}}   // 화단
    B(2,1.2,1.4,0x9a7a52,4.4,.6,-2.8);B(2.1,.14,1.5,0x6a4a2a,4.4,1.25,-2.8,{ns:true});for(let i=0;i<7;i++)B(.04,1,.04,0xaaa,3.5+i*.28,.7,-2.08,{ns:true});   // 토끼장
    const rabbits=[[1.6,.4,0],[-1.6,1.4,1],[3,1,2],[0,2.2,0]].map(([x,z,ci],i)=>{const a=makeAnimal('rabbit',ci);a.g.scale.setScalar(1.5);a.g.position.set(x,0,z);root.add(a.g);return {a,x,z,i}});
    B(.5,.5,.5,0x8ab0e8,-3.4,.25,.6);B(.9,.12,.12,0x8ab0e8,-3.1,.6,.6,{ns:true});   // 물뿌리개
    treeIn(root,-6.4,-4.2,1);treeIn(root,6.4,-4.4,1);
    sign(root,'🐾 동물·원예반','#3a5a2a','#fffbe8',0,3.5,-5,3,.7);
    const bf=[];for(let i=0;i<3;i++)bf.push(glow(.18,.12,.02,[0xffd23f,0xff8ae8,0x7ad8ff][i],0,0,0,root));
    o.tick=T=>{bf.forEach((m,i)=>{m.position.set(-2+i*2+Math.sin(T*.8+i*2)*1.4,1.6+Math.sin(T*2+i)*.3,-1.5+Math.cos(T*.6+i)*1.2)});
      rabbits.forEach(({a,x,z,i})=>{const t=T+i*2.7,ph=t%9;if(ph<5.5){a.tick(T,i===3?'sleep':'idle',i*1.7)}else{const k=(ph-5.5)/3.5,ang=t*.4+i;a.g.position.set(x+Math.cos(ang)*.7*Math.sin(k*Math.PI),0,z+Math.sin(ang)*.5*Math.sin(k*Math.PI));a.g.rotation.y=-ang;a.tick(T,'walk',i*1.7)}})};
    const G={top:0x6aa84a,bottom:0x6a5a42,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x3a3a2a,cap:0xe8d8a0};
    addNpc(o,-2.2,-1.9,0,{pose:'water',age:17,male:false,outfit:Object.assign({},G,{skirt:true,cap:null,ribbon:0xff9ac0})});addNpc(o,2.2,.3,-.4,{pose:'feed',age:17,male:true,outfit:G});
  })();
})();
