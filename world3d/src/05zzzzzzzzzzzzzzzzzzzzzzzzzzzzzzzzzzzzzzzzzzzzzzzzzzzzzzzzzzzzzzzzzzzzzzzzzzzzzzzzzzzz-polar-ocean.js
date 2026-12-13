/* ===== 극지 연구원 · 해양 탐사원 3·4·5단계 전용 장면 6개 =====
 *  극지 3 선임 연구원 : polar_ice_core  — 빙하 코어 시추 현장
 *  극지 4 기지 대장   : polar_blizzard  — 블리자드 속 기지 비상 대응
 *  극지 5 극지연구소장 : polar_pole      — 남극점 세리머니(오로라·펭귄)
 *  해양 3 잠수정 조종사: ocean_cockpit   — 잠수정 조종석, 심해 하강
 *  해양 4 탐사팀장    : ocean_wreck     — 침몰선 정밀 조사(ROV·잠수사)
 *  해양 5 탐사 대장   : ocean_trench    — 챌린저 딥, 신종 심해 생물 발견 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:false});
  const PARKA=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:true});
  const DIVE=(c)=>({top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:c||0xf4c02a});
  const mkSky=(root,stops,extra,y)=>{const m=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);if(extra)extra(c,w,h)},root,0,y||56,-112);m.material.fog=false;return m};
  const dome=(root,c)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(130,24,16),new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,fog:false}));root.add(d);return d};
  const snow=(root,n,xr,yh,zr,dir)=>{const ms=[];for(let i=0;i<n;i++)ms.push(G(.1,.1,.1,0xffffff,(Math.random()*2-1)*xr,Math.random()*yh,(Math.random()*2-1)*zr,root));return (T,sp)=>ms.forEach((m,i)=>{m.position.y-=.03+(i%3)*.012;m.position.x+=(dir||0)*(sp||1)+Math.sin(T+i)*.004;if(m.position.y<0)m.position.y=yh;if(m.position.x>xr)m.position.x=-xr})};

  /* ================= ❄️ 극지 3단계: 빙하 코어 시추 현장 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,260,200,0xeef4fc);mkSky(root,[[0,'#5a9ae0'],[.55,'#b0d4f4'],[1,'#f6f0e8']]);
    for(let i=0;i<9;i++)B(16+(i%3)*6,6+(i%4)*4,6,0xcfe2f4,-58+i*14,2+(i%4)*2,-52-(i%3)*8,{ns:true});
    /* 시추탑 */
    const dr=grp(root,0,0,-6),db=Bx(dr);for(const dx of[-1.6,1.6])for(const dz of[-1.6,1.6])db(.4,13,.4,0xe8a82a,dx,6.5,dz);for(let i=0;i<6;i++){db(3.6,.2,.2,0xc88a1a,0,1+i*2.2,1.6,{ns:true});db(3.6,.2,.2,0xc88a1a,0,1+i*2.2,-1.6,{ns:true});db(.2,.2,3.6,0xc88a1a,1.6,1+i*2.2,0,{ns:true});db(.2,.2,3.6,0xc88a1a,-1.6,1+i*2.2,0,{ns:true})}db(4,1,4,0x4a4a52,0,13,0);db(2,1.6,2,0xe8403a,0,14.4,0);
    const rod=grp(dr,0,0,0),rb=Bx(rod);const rcy=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,10,10),Lm(0xcfd4dc));rcy.position.y=7;rod.add(rcy);rb(.9,.5,.9,0x6a6a72,0,11.8,0);
    const hole=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.1,20),Lm(0x1a2a3a));hole.position.set(0,.06,-6);root.add(hole);
    const core=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,2.6,12),Lm(0xdff4ff,0x4a8ac8));core.rotation.z=0;root.add(core);
    /* 코어 보관 선반 + 분석 테이블 */
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,2.4,10),Lm(i%2?0xdff4ff:0xbfe4ff,0x2a5a8a));t.rotation.z=PI/2;t.position.set(6.2,.5+r*.5,-2+i*.45);root.add(t)}B(3,.1,3,0x8a8a92,6.2,.2,-1,{ns:true});
    B(3.6,.9,1.4,0xc8ccd4,-5,.45,1.2);G(.9,.06,.5,0x6ad8ff,-5,1.0,1.2,root);
    /* 텐트·발전기·썰매 */
    B(5.4,3,4,0xe8403a,-10,1.5,-6);const tr=new THREE.Mesh(new THREE.ConeGeometry(4.2,2,4),Lm(0xc83a2a));tr.position.set(-10,4,-6);tr.rotation.y=PI/4;root.add(tr);G(1.4,2,.2,0xffd88a,-10,1.4,-3.95,root);
    B(2,1.4,1.4,0x4a5a3a,10,.7,-5);const steam=[];for(let i=0;i<6;i++)steam.push(G(.6,.6,.6,0xf4f4f6,10,2.2,-5,root));
    B(2.6,.2,1.2,0x6a4a2a,-3,.3,-1.6);B(.8,.7,.8,0xe8a82a,-3.6,.7,-1.6);B(.8,.7,.8,0x3a8ae8,-2.6,.7,-1.6);
    /* 스노모빌 */
    const sm=grp(root,0,0,0),sb=Bx(sm);sb(1.6,.6,.7,0xe8a82a,0,.7,0);sb(.8,.4,.5,0x2a2a30,-.3,1.1,0);sb(1.8,.1,.4,0x2a2a30,0,.3,.3);sb(1.8,.1,.4,0x2a2a30,0,.3,-.3);G(.2,.2,.3,0xfff4c0,.85,.8,0,sm);
    /* 사람들 */
    const o=regScene('polar_ice_core',{root,cx,spots:{stand:{x:2.4,y:0,z:3.2,yaw:PI*.9}},cam:{pos:[11,5.6,14],look:[0,2.8,-3]},env:{hemi:1.1,sun:1},bg:0xb0d4f4});
    [[-4,2.2,.5,'carry',0xe8403a],[-6.2,1.8,-.3,'idle',0xe8a82a],[4.4,-.4,PI*.8,'carry',0x3a8ae8],[1.4,-2.6,PI,'wave',0xe8403a],[7.4,1.4,PI*1.1,'idle',0xe8a82a]].forEach(([x,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'극지 연구원',tint:true,pose:po,age:34+i*4,male:i%2===0,outfit:PARKA(c)}));
    const sn=snow(root,120,18,12,10,.02);
    ticks.push((T)=>{rod.position.y=Math.sin(T*.5)*1.4;rod.rotation.y=T*9;const u=((T*.18)%1);core.position.set(0,.2+u*3.4,-6);core.visible=u>.15;steam.forEach((m,i)=>{const k=(T*.5+i*.17)%1;m.position.set(10+k*1.4,2.2+k*3,-5);m.scale.setScalar(.5+k*1.4)});const a=T*.3;sm.position.set(Math.cos(a)*9,0,5+Math.sin(a)*3);sm.rotation.y=-a-PI/2;sn(T,1)});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();

  /* ================= 🌨️ 극지 4단계: 블리자드 속 기지 비상 대응 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,260,200,0xd4dae4);dome(root,0x8a96a6);
    const mods=[[-7,-5],[-1,-6],[5,-5.4]];mods.forEach(([x,z],i)=>{B(5.6,2.8,3.6,i%2?0xe8803a:0xe8403a,x,2.2,z);for(const dx of[-2,2])B(.3,1,.3,0x4a4a52,x+dx,.5,z+1.4);for(let j=0;j<3;j++)G(.8,.7,.1,0xffd88a,x-1.6+j*1.6,2.5,z+1.85,root);G(1,1.8,.1,0x3a3a42,x+(i%2?-1.6:1.6),1.7,z+1.86,root)});
    B(3,1.2,1.2,0xcfd4dc,-4,1.4,-5.4);B(3,1.2,1.2,0xcfd4dc,2,1.4,-5.8);
    B(.3,13,.3,0x8a8a92,10,6.5,-6);const beacon=G(.5,.4,.5,0xff2a2a,10,13.2,-6,root);const blades=grp(root,-12,9,-4);const bb=Bx(blades);B(.3,8,.3,0xcfcfd8,-12,4.5,-4,{ns:true});for(let i=0;i<3;i++){const b=bb(.2,3.6,.1,0xf4f4f6,0,1.8,0);b.rotation.z=i*2.1;b.position.set(Math.sin(i*2.1)*-1.8*0,0,0)}
    B(10,1.4,3,0xe8f0f8,-5,.6,-8.4,{ns:true});B(7,1,2.4,0xe8f0f8,8,.5,-9,{ns:true});
    /* 생명줄: 기둥 + 밧줄 + 펄럭이는 깃발 */
    const fl=[];for(let i=0;i<9;i++){const x=-4+i*2.2;B(.1,1.8,.1,0x6a4a2a,x,.9,2.6,{ns:true});fl.push(G(.7,.35,.04,0xff3a2a,x+.4,1.7,2.6,root))}B(18,.05,.05,0x2a2a2a,5,1.2,2.6,{ns:true});
    const sg=canvasPlane(7,.9,700,90,(c,w,h)=>{c.fillStyle='rgba(120,20,20,.9)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('블리자드 경보 · 풍속 38 m/s',w/2,h/2+2)},root,-4,8,-2);
    /* 설상차(전조등) */
    const cat=grp(root,0,0,6.4),cb=Bx(cat);cb(3.6,1.4,1.8,0xe8803a,0,1,0);cb(1.6,1,1.7,0x2a3a4a,.9,1.9,0);cb(3.8,.5,.6,0x2a2a30,0,.35,.9);cb(3.8,.5,.6,0x2a2a30,0,.35,-.9);const hl1=G(.3,.3,.3,0xfff4c0,1.85,1.1,.5,cat),hl2=G(.3,.3,.3,0xfff4c0,1.85,1.1,-.5,cat);
    for(const z of[-.5,.5]){const c=new THREE.Mesh(new THREE.ConeGeometry(1.6,7,16,1,true),MB(0xfff4c0,.14));c.rotation.z=-PI/2;c.position.set(5.3,1.1,z);c.material.side=THREE.DoubleSide;cat.add(c)}
    const o=regScene('polar_blizzard',{root,cx,spots:{stand:{x:-2.6,y:0,z:-2.6,yaw:PI*.2}},cam:{pos:[9,4.6,14],look:[0,2.2,-2]},env:{hemi:.75,sun:.2},bg:0x8a96a6,path:null});
    addNpc(o,-1.8,-2.4,PI*.9,{job:'극지 연구원',tint:true,pose:'wave',age:50,male:true,outfit:PARKA(0xe8403a)});
    for(let i=0;i<3;i++)addNpc(o,0,0,0,{job:'극지 연구원',tint:true,path:[[-4,3.4],[12,3.4],[12,3.5],[-4,3.5]],sp:.75,d:i*7,age:30+i*5,male:i%2===0,outfit:PARKA([0xe8a82a,0x3a8ae8,0xe8403a][i])});
    const sn=snow(root,260,20,10,12,.22);const wind=[];for(let i=0;i<14;i++)wind.push(G(2.4+(i%3),.05,.05,0xffffff,-18+i*3,1+(i*5)%7,-4+(i%5)*2,root));
    const lt=new THREE.PointLight(0xffd88a,1,16);lt.position.set(-1,2.6,-3);root.add(lt);
    ticks.push((T)=>{sn(T,1);wind.forEach((w,i)=>{w.position.x+=.5+(i%3)*.1;if(w.position.x>20)w.position.x=-20});fl.forEach((f,i)=>{f.rotation.y=Math.sin(T*9+i)*.9;f.scale.x=1+Math.sin(T*11+i)*.2});beacon.visible=Math.sin(T*4)>0;blades.rotation.y=T*6;cat.position.x=14-((T*2.4)%34);hl1.visible=hl2.visible=true;lt.intensity=.8+Math.sin(T*3)*.2;sg.visible=Math.sin(T*3)>-.4});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();

  /* ================= 🐧 극지 5단계: 남극점 세리머니 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,260,200,0xc8d8ec);
    const st={t:0};mkSky(root,[[0,'#0a0a2e'],[.35,'#2a2a6a'],[.62,'#a04a7a'],[.82,'#f0905a'],[1,'#ffe0a0']],null,56);
    const au=canvasPlane(300,120,900,360,(c,w,h)=>{c.clearRect(0,0,w,h);c.globalCompositeOperation='lighter';const t=st.t;for(let l=0;l<3;l++){const g=c.createLinearGradient(0,h*.1,0,h*.7);g.addColorStop(0,l===1?'rgba(170,90,255,0)':'rgba(40,255,150,0)');g.addColorStop(.5,l===1?'rgba(170,90,255,.5)':'rgba(60,255,160,.55)');g.addColorStop(1,'rgba(40,200,255,0)');c.fillStyle=g;for(let x=0;x<w;x+=6){const y=h*.45+Math.sin(x*.009+t*.5+l*1.7)*40+Math.sin(x*.024-t*.8+l)*16,hh=80+Math.sin(x*.016+t*.45+l*2)*60+l*16;c.globalAlpha=.5+.4*Math.sin(x*.02+t*1.1+l);c.fillRect(x,y-hh,6,hh+30)}}c.globalAlpha=1;c.globalCompositeOperation='source-over'},root,0,60,-100);au.material.fog=false;const ait=CPS[CPS.length-1];
    /* 남극점 표지 + 깃발 원 */
    for(let i=0;i<6;i++){B(.5,.7,.5,i%2?0xf4f4f6:0xd8283a,0,.35+i*.7,-3)}B(.14,.8,.14,0xcfcfd8,0,4.6,-3,{ns:true});const ball=new THREE.Mesh(new THREE.SphereGeometry(.7,20,16),Lm(0xf4f8ff,0x6a8ab0));ball.position.set(0,5.4,-3);root.add(ball);
    const flags=[];const FC=[0xe8283a,0x1a3a8a,0xffffff,0xf4d83a,0x3aa84a,0xe8a838];for(let i=0;i<12;i++){const a=i/12*PI*2,x=Math.cos(a)*5.8,z=-3+Math.sin(a)*3.2;B(.07,3,.07,0xd8d8e0,x,1.5,z,{ns:true});flags.push(G(.9,.55,.04,FC[i%6],x+.5,2.7,z,root))}
    B(8,.02,8,0xa8c4e8,0,.02,-3,{ns:true});
    const o=regScene('polar_pole',{root,cx,spots:{stand:{x:0,y:0,z:2.4,yaw:0}},cam:{pos:[8,3.8,14],look:[0,3,-2]},env:{hemi:.9,sun:.5},bg:0x2a2a6a});
    for(let i=0;i<9;i++){const a=(i/8)*PI*.9+PI*.05,x=-Math.cos(a)*4.4,z=1+Math.sin(a)*2.2;addNpc(o,x,z,0,{job:'극지 연구원',tint:true,pose:i%3===1?'wave':(i%3===0?'wave':'idle'),age:30+i*3,male:i%2===0,outfit:PARKA([0xe8403a,0xe8a82a,0x3a8ae8][i%3])})}
    const pg=[];for(let i=0;i<8;i++){const g=grp(root,0,0,0),b=Bx(g);b(.5,.9,.4,0x14141a,0,.45,0);b(.3,.6,.05,0xf4f4f6,0,.45,.22);b(.14,.14,.3,0xe8a82a,0,.8,.28);b(.18,.5,.12,0x14141a,-.3,.5,0);b(.18,.5,.12,0x14141a,.3,.5,0);pg.push({g,ph:i*1.3,r:2+(i%3)*.9,cx0:-8+(i%4)*3.2,cz0:-5-(i>>2)*2.4})}
    const sp=[];for(let i=0;i<60;i++)sp.push(G(.07,.07,.07,0xe8f4ff,-10+(i*7)%20,.3+(i*3)%5,-8+(i%9),root));
    const sgn=canvasPlane(9,.9,900,90,(c,w,h)=>{c.fillStyle='rgba(10,20,50,.82)';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('남극점 도달 · 극지연구소 탐사대',w/2,h/2+2)},root,0,8.6,-4);
    let nr=0;
    ticks.push((T)=>{st.t=T;if(T>=nr){ait.run();nr=T+.06}ball.rotation.y=T*.6;flags.forEach((f,i)=>f.rotation.y=Math.sin(T*3+i)*.5);pg.forEach(p=>{const a=T*.3+p.ph;p.g.position.set(p.cx0+Math.cos(a)*p.r,Math.abs(Math.sin(T*5+p.ph))*.06,p.cz0+Math.sin(a)*p.r*.6);p.g.rotation.y=-a-PI/2;p.g.rotation.z=Math.sin(T*5+p.ph)*.12});sp.forEach((m,i)=>m.visible=Math.sin(T*3+i*1.7)>0)});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();

  /* ================= 🌊 해양 3단계: 잠수정 조종석 — 심해 하강 ================= */
  (function(){
    const k=GK('ocean_cockpit',11,7,4.6,0x1a1e28,0x2a3040,0x0a0e18,'tile',{pos:[3.8,2.7,6.4],look:[-.4,2.1,-2.2]},{hemi:.5,sun:.05},0x04080e,{x:-1.2,y:0,z:1.2,yaw:PI});const{B,M,zb}=k;k.ticks=[];
    B(11,.3,7,0x2a3040,0,4.5,0,{ns:true});for(let i=0;i<6;i++){B(.25,4.5,.25,0x3a4258,-5+i*2,2.2,zb+.8,{ns:true});B(11,.2,.2,0x3a4258,0,4.3,-2.8+i*1.2,{ns:true})}
    const st={t:0};B(5.2,5.2,.5,0x3a4252,0,2.6,zb+.3,{ns:true});
    canvasPlane(4.6,4.6,460,460,(c,w,h)=>{const t=st.t,d=Math.min(1,(t*.02)%1.4);const dep=120+(t*26)%1800;c.save();c.beginPath();c.arc(w/2,h/2,w/2-4,0,PI*2);c.clip();const g=c.createLinearGradient(0,0,0,h);const k2=clamp(dep/1500);const top=`rgb(${Math.round(30*(1-k2))},${Math.round(130*(1-k2)+6)},${Math.round(200*(1-k2)+14)})`,bot=`rgb(${Math.round(8*(1-k2))},${Math.round(40*(1-k2)+3)},${Math.round(90*(1-k2)+8)})`;g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<90;i++){const x=(i*97+Math.sin(t+i)*20)%w,y=h-((i*53+t*60)%h);c.fillRect(x,y,2,2)}
      const lc=c.createRadialGradient(w/2,h*.2,10,w/2,h*.75,h*.7);lc.addColorStop(0,'rgba(255,250,200,.55)');lc.addColorStop(1,'rgba(255,250,200,0)');c.fillStyle=lc;c.beginPath();c.moveTo(w*.42,h*.15);c.lineTo(w*.1,h);c.lineTo(w*.9,h);c.lineTo(w*.58,h*.15);c.fill();
      for(let i=0;i<4;i++){const x=((t*40*(1+i*.3)+i*140)%(w+160))-80,y=h*(.3+i*.15);c.fillStyle='rgba(8,20,40,.85)';c.beginPath();c.ellipse(x,y,26+i*6,9+i*2,0,0,PI*2);c.fill();c.beginPath();c.moveTo(x-26-i*6,y);c.lineTo(x-42-i*6,y-10);c.lineTo(x-42-i*6,y+10);c.fill()}
      if(dep>1500){c.fillStyle='#3a2a1a';c.fillRect(0,h*.86,w,h)}
      c.restore();c.fillStyle='#8fe8ff';c.font='bold 22px monospace';c.fillText('DEPTH '+Math.round(dep)+' m',w*.28,h-14)},k.root,0,2.6,zb+.62);const vit=CPS[CPS.length-1];
    function clamp(x){return Math.max(0,Math.min(1,x))}
    M(new THREE.TorusGeometry(2.4,.2,10,36),0x8a92a2,0,2.6,zb+.64);
    B(3.4,1.5,.2,0x1a1e28,-4,1.2,zb+.2,{ns:true});B(3.4,1.5,.2,0x1a1e28,4,1.2,zb+.2,{ns:true});
    const gl=[];for(let i=0;i<14;i++)gl.push(G(.16,.12,.06,[0x4aff8a,0xffd23f,0x4ab8ff,0xff5a4a][i%4],-4.8+i*.72,.45,zb+.35,k.root));
    B(10,.5,.8,0x2a3040,0,.4,zb+.7);B(.08,.6,.08,0x8a92a2,-1.2,1.0,1.2,{ns:true});
    for(const x of[-1.2,1.4]){B(1.1,.5,1.1,0x3a4a6a,x,.25,1.5);B(1.0,1.2,.25,0x3a4a6a,x,1.1,2.2)}
    addNpc(k.o,1.4,1.5,PI,{job:'해양 탐사원',pose:'sit',age:38,male:false,outfit:{top:0x2a4a9a,bottom:0x2a3a5a,jacket:0x2a4a9a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    const alarm=k.lamp(0,3.6,0,0x6aa8ff,.5,12);let t0=-99,last=-99,nr=0;
    k.ticks.push((T)=>{if(T-last>.4)t0=T;last=T;st.t=T-t0;if(T>=nr){vit.run();nr=T+.06}gl.forEach((g,i)=>g.visible=Math.sin(T*3+i*1.3)>-.3);alarm.intensity=.35+Math.sin(T*2)*.15});
    GFIN(k);
  })();

  /* ================= 🚢 해양 4단계: 침몰선 정밀 조사 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    dome(root,0x0a3a6a);ground(root,200,150,0x7a7a6a,0,'asphalt');
    const ship=grp(root,-2,.2,-8),sb=Bx(ship);ship.rotation.z=.22;ship.rotation.y=.2;sb(16,3,5.4,0x4a3a2a,0,1.5,0);sb(15,.3,5.6,0x6a5a3a,0,3.1,0,{ns:true});for(let i=0;i<14;i++)sb(.12,.3,5.4,0x2a2a1a,-7+i,3.3,0,{ns:true});sb(5,2.6,4.2,0x5a4a3a,3,4.6,0);for(let i=0;i<4;i++)sb(.7,.7,.1,0x0a0a10,1.4+i*1.2,4.8,2.12,{ns:true});
    const mast=sb(.35,9,.35,0x3a2a1a,-3,7,0);mast.rotation.z=.7;sb(.25,6,.25,0x3a2a1a,-6,5.5,.5).rotation.z=-.5;sb(2.4,.3,.3,0x2a2a2a,7,1,2.8);
    for(let i=0;i<14;i++){const cr=new THREE.Mesh(new THREE.SphereGeometry(.5+(i%3)*.25,8,6),Lm([0xe8608a,0xe88a3a,0x8a3ac8,0xf4d83a][i%4],0x2a1a2a));cr.position.set(-9+(i*5)%20,.4,-4+(i*3)%8);root.add(cr)}
    const weeds=[];for(let i=0;i<26;i++){const w=G(.14,1.8+(i%3)*.6,.14,0x2a9a5a,-14+(i*7)%28,.9,-12+(i%9)*1.6,root);weeds.push(w)}
    /* 물고기 떼 */
    const fish=[];for(let s=0;s<3;s++)for(let i=0;i<12;i++){const g=grp(root,0,0,0),fb=Bx(g);fb(.5,.2,.14,[0xffd23f,0x6ac8ff,0xff8a4a][s],0,0,0,{ns:true});fb(.2,.2,.04,[0xffd23f,0x6ac8ff,0xff8a4a][s],-.32,0,0,{ns:true});fish.push({g,s,i})}
    /* ROV */
    const rov=grp(root,5.2,3.4,2.4),rb=Bx(rov);rb(2,1,1.4,0xf4c02a,0,0,0);rb(2.2,.2,1.6,0x2a2a30,0,.55,0);for(const x of[-.7,.7])rb(.5,.5,.5,0x2a2a30,x,-.7,0);rb(.14,.14,1.2,0xcfcfd8,1.4,-.2,.5);rb(.14,.14,1.2,0xcfcfd8,1.4,-.2,-.5);G(.5,.4,.4,0xfff4c0,1.1,.1,.6,rov);G(.5,.4,.4,0xfff4c0,1.1,.1,-.6,rov);
    for(const z of[-.6,.6]){const c=new THREE.Mesh(new THREE.ConeGeometry(1.8,7,18,1,true),MB(0xfff4c0,.13));c.rotation.z=-PI/2;c.position.set(4.6,.1,z);c.material.side=THREE.DoubleSide;rov.add(c)}
    B(.05,20,.05,0x1a1a1a,5.2,13.5,2.4,{ns:true});
    for(let i=0;i<6;i++){const sh=new THREE.Mesh(new THREE.ConeGeometry(2.2,26,12,1,true),MB(0xcfe8ff,.08));sh.material.side=THREE.DoubleSide;sh.position.set(-16+i*6.4,12,-8);root.add(sh)}
    const o=regScene('ocean_wreck',{root,cx,spots:{stand:{x:2.2,y:2.6,z:3.4,yaw:PI*.9}},cam:{pos:[10,4.8,14],look:[0,3,-4]},env:{hemi:.9,sun:.4},bg:0x0a3a6a});
    [[-3.4,3.2,2.4,.4],[1.4,4.4,-1.6,-.4],[7.6,2.4,-2.4,PI*1.2]].forEach(([x,y,z,yw],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:i%2?'wave':'idle',y:y,age:32+i*5,male:i%2===0,outfit:DIVE([0xf4c02a,0xe8403a,0x3a8ae8][i])}));
    const dv=o.npcs.slice(-3).map((n,i)=>[n.p,[3.2,4.4,2.4][i],i]);
    const sg=canvasPlane(6,.8,600,80,(c,w,h)=>{c.fillStyle='rgba(8,20,40,.82)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 32px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('침몰선 정밀 조사 · 수심 62 m',w/2,h/2+2)},root,-4,10,-3);
    const bub=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.1+(i%4)*.05,8,6),MB(0xe8f8ff,.5));m.position.set(-14+(i*37)%28,(i*13)%16,-14+(i*7)%20);root.add(m);bub.push(m)}
    ticks.push((T,pose,me)=>{weeds.forEach((w,i)=>w.rotation.z=Math.sin(T*1.2+i)*.25);fish.forEach(f=>{const a=T*(.5+f.s*.12)+f.i*.5+f.s*2,r=7+f.s*3+Math.sin(f.i)*1.5;f.g.position.set(Math.cos(a)*r-2,3+f.s*1.6+Math.sin(a*2+f.i)*.8,-6+Math.sin(a)*r*.5);f.g.rotation.y=-a-PI/2});rov.position.y=3.4+Math.sin(T*.8)*.3;rov.position.x=5.2+Math.sin(T*.4)*.5;dv.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=Math.sin(T*.5+i)*.2});bub.forEach((m,i)=>{m.position.y+=.03+(i%4)*.008;if(m.position.y>16)m.position.y=0});if(me){placePerson(me,cx+2.2,2.6+Math.sin(T*.8+7)*.3,3.4,PI*.9);me.g.rotation.z=Math.sin(T*.5+2)*.15}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🐙 해양 5단계: 챌린저 딥 — 신종 심해 생물 발견 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    dome(root,0x01040a);ground(root,220,160,0x1a1a22,0,'asphalt');
    for(let i=0;i<10;i++)B(2+(i%3),5+(i%5)*2,2+(i%2),0x14141c,-30+i*6,2.5+(i%5),-20-(i%3)*6,{ns:true});
    const vent=grp(root,-9,0,-6),vb=Bx(vent);const vc=new THREE.Mesh(new THREE.ConeGeometry(1.4,4.4,10),Lm(0x2a2a30));vc.position.y=2.2;vent.add(vc);const vg=G(.9,.5,.9,0xff4a1a,0,4.5,0,vent);const smoke=[];for(let i=0;i<8;i++)smoke.push(G(.7,.7,.7,0x14141a,0,4.6,0,vent));
    /* 잠수정: 수평 캡슐 + 앞쪽 투명 구(안에 내가 탄다) + 조명 + 로봇 팔 */
    const sub=grp(root,0,4.2,-3),sbb=Bx(sub);const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,5,22),Lm(0xe8ecf2));hull.rotation.z=PI/2;hull.position.x=-1.8;sub.add(hull);sbb(5.2,.5,.4,0xe86a2a,-1.8,.6,1.15);const sph=new THREE.Mesh(new THREE.SphereGeometry(1.7,22,16),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.26,depthWrite:false}));sph.position.x=1.6;sub.add(sph);
    sbb(.3,1.6,.3,0x8a92a2,-4.6,.8,0);const thr=G(.9,.9,.9,0x4aaaff,-4.8,0,0,sub);
    for(const z of[-.9,.9]){G(.4,.4,.4,0xffffff,2.6,-.4,z,sub);const c=new THREE.Mesh(new THREE.ConeGeometry(2.2,9,18,1,true),MB(0xe8f4ff,.16));c.rotation.z=-PI/2;c.position.set(7,-.2,z);c.material.side=THREE.DoubleSide;sub.add(c)}
    const arm=grp(sub,2.4,-1.2,1.3),ab=Bx(arm);ab(.2,.2,1.6,0x8a92a2,.8,0,0);const a2=grp(arm,1.6,0,0),a2b=Bx(a2);a2b(.2,.2,1.2,0x8a92a2,.6,0,0);const jar=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.5,10),new THREE.MeshLambertMaterial({color:0x9ad8ff,transparent:true,opacity:.6}));jar.position.set(1.3,-.2,0);a2.add(jar);
    /* 발광 생물들 */
    const jel=[];for(let i=0;i<7;i++){const g=grp(root,0,0,0);const dm=new THREE.Mesh(new THREE.SphereGeometry(.7+(i%3)*.2,14,8,0,PI*2,0,PI/2),new THREE.MeshBasicMaterial({color:[0x6affd8,0xff6ad8,0x6ab0ff][i%3],transparent:true,opacity:.55,depthWrite:false}));g.add(dm);const tn=[];for(let j=0;j<6;j++){const t=G(.05,1.4+(j%3)*.4,.05,[0x6affd8,0xff6ad8,0x6ab0ff][i%3],Math.cos(j)*.4,-.8,Math.sin(j)*.4,g);tn.push(t)}jel.push({g,tn,i,x0:-8+i*3,y0:3+(i%3)*1.6,z0:-7-(i%4)*2.2})}
    const ang=grp(root,0,0,0),ab2=Bx(ang);const bd=new THREE.Mesh(new THREE.SphereGeometry(.9,14,10),Lm(0x14141a));bd.scale.set(1.4,1,1);ang.add(bd);const lure=G(.3,.3,.3,0xffe27a,1.6,1.2,0,ang);ab2(.05,1.2,.05,0x2a2a30,1.2,.9,0,{ns:true}).rotation.z=-.6;G(.22,.18,.1,0xffffff,1.0,.1,.6,ang);G(.22,.18,.1,0xffffff,1.0,.1,-.6,ang);
    const plk=[];for(let i=0;i<170;i++)plk.push(G(.07,.07,.07,[0x6affd8,0x6ab0ff,0xffffff][i%3],-14+(i*37)%28,(i*13)%14,-16+(i*7)%22,root));
    const lt=new THREE.PointLight(0xe8f4ff,1.4,26);lt.position.set(4,4,-2);root.add(lt);const lt2=new THREE.PointLight(0x6affd8,.8,16);lt2.position.set(-4,4,-8);root.add(lt2);
    const hud=canvasPlane(8,.9,800,90,(c,w,h)=>{c.fillStyle='rgba(8,20,40,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#6affd8';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#e8fff6';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('챌린저 딥 10,935 m · 신종 생물 발견',w/2,h/2+2)},root,-1,9.2,-3);
    const o=regScene('ocean_trench',{root,cx,spots:{stand:{x:1.6,y:4.2,z:-3,yaw:PI*.85},sit:{x:1.6,y:4.2,z:-3,yaw:PI*.85}},cam:{pos:[9,4.8,13],look:[0,4,-4]},env:{hemi:.28,sun:.05},bg:0x01040a});
    const flash=new THREE.PointLight(0xffffff,0,30);flash.position.set(4,5,-1);root.add(flash);
    ticks.push((T,pose,me)=>{sub.position.y=4.2+Math.sin(T*.7)*.25;sub.rotation.z=Math.sin(T*.5)*.04;arm.rotation.z=-.3+Math.sin(T*.6)*.3;a2.rotation.z=Math.sin(T*.8)*.4;thr.visible=Math.sin(T*9)>-.5;
      jel.forEach(j=>{j.g.position.set(j.x0+Math.sin(T*.3+j.i)*1.6,j.y0+Math.sin(T*.9+j.i*2)*.7,j.z0);j.g.scale.set(1,1+Math.sin(T*2+j.i)*.12,1);j.tn.forEach((t,n)=>{t.rotation.z=Math.sin(T*2+n+j.i)*.3;t.scale.y=1+Math.sin(T*2+j.i)*.1})});
      const a=T*.25;ang.position.set(-5+Math.cos(a)*7,3.2+Math.sin(a*2)*.6,-9+Math.sin(a)*2);ang.rotation.y=-a-PI/2+PI;lure.visible=Math.sin(T*6)>-.6;
      plk.forEach((m,i)=>{m.position.y+=.006+(i%4)*.002;m.position.x+=Math.sin(T*.4+i)*.003;if(m.position.y>14)m.position.y=0});vg.visible=Math.sin(T*5)>-.7;smoke.forEach((m,i)=>{const u=(T*.4+i*.125)%1;m.position.set(Math.sin(i)*.3,4.6+u*6,0);m.scale.setScalar(.5+u*1.6)});
      const fp=T%5;flash.intensity=fp>4.7?4*(1-(fp-4.7)/.3):0;
      if(me){placePerson(me,cx+1.6,sub.position.y+.1,-3,PI*.85);me.g.rotation.z=0}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
  try{PLACE_N.polar_ice_core='빙하 코어 시추';PLACE_N.polar_blizzard='블리자드 기지 비상 대응';PLACE_N.polar_pole='남극점 세리머니';PLACE_N.ocean_cockpit='잠수정 조종석';PLACE_N.ocean_wreck='침몰선 정밀 조사';PLACE_N.ocean_trench='챌린저 딥 신종 생물 발견'}catch(e){}
})();
