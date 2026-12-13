/* ===== 극지 연구원 · 해양 탐사원 4~5단계 전용 장면 2개 =====
 *  polar_icebreaker : 쇄빙연구선 극지 항해 — 얼음을 깨며 나아가고, 크레인으로 관측 장비를 내린다
 *  ocean_whale      : 혹등고래와 함께 헤엄치기 — 제대로 갖춘 잠수복 차림의 탐사대 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:false});
  const PARKA=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:true});
  const DIVE=(c)=>({top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:c||0xf4c02a});

  /* ================= 🚢 극지 4~5단계: 쇄빙연구선 극지 항해 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const sky=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#6aa8e8'],[.55,'#cfe4f6'],[.85,'#f6f0e4'],[1,'#fff0d0']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);const sg=c.createRadialGradient(w*.25,h*.8,4,w*.25,h*.8,130);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)},root,0,50,-112);sky.material.fog=false;
    const sea=new THREE.Mesh(new THREE.BoxGeometry(400,1,300),new THREE.MeshLambertMaterial({color:0x1a4a7a}));sea.position.set(0,-.9,-60);root.add(sea);
    for(let i=0;i<5;i++)B(10+(i%3)*5,8+(i%4)*5,6,0xbfe0f4,-50+i*24,3+(i%4)*2.4,-54-(i%2)*8,{ns:true});
    /* 유빙 */
    const floes=[];for(let i=0;i<34;i++)floes.push(B(3+(i%4)*1.4,.5,3+(i%3)*1.6,0xf4f8ff,-34+(i*13)%68,-.5,-20+(i*7)%34,{ns:true}));
    const ice=[];for(let i=0;i<12;i++){const m=B(1.2+(i%3)*.6,.6,1.2+(i%2)*.8,0xe8f4ff,13+(i%4)*1.8,-.4,2+(i*7)%5-2,{ns:true});ice.push(m)}
    /* 쇄빙선: 빨간 선체 + 흰 상부 구조 */
    const sh=grp(root,0,0,-1),sb=Bx(sh);sb(22,3.2,6.4,0xc82a2a,0,1.2,0);sb(22.2,.5,6.6,0x1a1a22,0,-.3,0,{ns:true});sb(3,3.2,5.4,0xc82a2a,12.4,1.2,0);sb(2,3,4,0xc82a2a,14.4,1.0,0);const bow=sb(2.6,3,5,0xc82a2a,13.6,.9,0);bow.rotation.z=-.3;
    sb(22,.2,6.4,0x8a949e,0,2.9,0,{ns:true});sb(8,4,5.4,0xf4f4f6,-3,5.0,0);for(let i=0;i<6;i++)sb(.9,.8,.1,0x2a3a5a,-6.4+i*1.2,5.6,2.75,{ns:true});sb(5,2.2,5.6,0xf4f4f6,-2,7.8,0);for(let i=0;i<4;i++)sb(.9,.9,.1,0x6ab0e8,-3.8+i*1.2,8.1,2.85,{ns:true});
    sb(1.8,3,1.8,0xe8403a,-7,7.4,0);sb(1.9,.6,1.9,0x14141a,-7,9.1,0);sb(.14,5,.14,0xcfcfd8,0,10.6,0,{ns:true});
    const rad=grp(sh,-1,10.3,0);const rb=Bx(rad);rb(3,.12,.4,0xcfd4dc,0,0,0,{ns:true});
    sb(7,.2,5.6,0x3a4a5a,-9,3.1,0);canvasPlane(3.6,3.6,180,180,(c,w,h)=>{c.fillStyle='#3a4a5a';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.arc(w/2,h/2,66,0,PI*2);c.stroke();c.fillStyle='#fff';c.font='bold 90px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('H',w/2,h/2+4)},sh,-9,3.24,0).rotation.x=-PI/2;
    canvasPlane(7,1,700,100,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('극지 연구선',w/2,h/2+4)},sh,4,1.6,3.25);
    for(let i=0;i<19;i++)sb(.07,1.1,.07,0xe8e8ee,-10+i*1.1,3.5,3.1,{ns:true});sb(21,.07,.07,0xe8e8ee,0,4.0,3.1,{ns:true});sb(21,.07,.07,0xe8e8ee,0,3.7,3.1,{ns:true});
    /* 크레인 + 관측 장비(CTD) 승강 */
    const cr=grp(sh,6,3.1,2.6),cb=Bx(cr);cb(.5,.5,.5,0xe8a82a,0,.25,0);cb(.3,5,.3,0xe8a82a,0,2.8,0);const arm=grp(cr,0,5.2,0),ab=Bx(arm);ab(.25,.25,3.6,0xe8a82a,0,0,1.5);const cab=G(.04,3,.04,0x2a2a2a,0,-1.5,3.2,arm);const ctd=grp(arm,0,-3,3.2),tb=Bx(ctd);const tc=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,1.2,12),Lm(0xf4c02a));ctd.add(tc);for(let i=0;i<6;i++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.9,8),Lm(0xe8ecf2));t.position.set(Math.cos(i)*.38,0,Math.sin(i)*.38);ctd.add(t)}
    /* 동물 */
    const pg=[];for(let i=0;i<6;i++){const g=grp(root,0,0,0),b=Bx(g);b(.5,.9,.4,0x14141a,0,.45,0);b(.3,.6,.05,0xf4f6fa,0,.45,.22);b(.14,.14,.3,0xe8a82a,0,.8,.28);pg.push({g,fl:floes[(i*5)%floes.length],ph:i*1.3,i})}
    const seal=grp(root,-14,0,-8),sbd=Bx(seal);sbd(2.4,.8,.9,0x8a8a92,0,.5,0);sbd(.6,.6,.6,0x8a8a92,1.3,.6,0);sbd(.5,.2,.1,0x6a6a72,-.9,.2,.5);
    const o=regScene('polar_icebreaker',{root,cx,spots:{stand:{x:2.4,y:3.4,z:2.0,yaw:PI*.9}},cam:{pos:[12,7.4,19],look:[1,4,-2]},env:{hemi:1.1,sun:.95},bg:0xcfe4f6});
    [[-8,1.2,.4,'carry',0xe8403a],[-4.6,2.0,-.3,'wave',0xe8a82a],[7.4,1.4,PI*1.1,'idle',0x3a8ae8],[9.8,.8,PI*.9,'wave',0xe8403a],[0,2.2,PI*.8,'idle',0xe8a82a]].forEach(([x,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'극지 연구원',tint:true,pose:po,y:3.4,age:32+i*4,male:i%2===0,outfit:PARKA(c)}));
    const sn=[];for(let i=0;i<90;i++)sn.push(G(.1,.1,.1,0xffffff,-18+Math.random()*36,Math.random()*12,-12+Math.random()*24,root));
    const wake=[];for(let i=0;i<14;i++)wake.push(G(1.4,.12,.5,0xeaf6ff,-10+i*1.6,-.3,3.7,root));
    ticks.push((T,pose,me)=>{sh.position.y=Math.sin(T*.9)*.1;sh.rotation.z=Math.sin(T*.7)*.012;rad.rotation.y=T*1.4;
      arm.rotation.y=Math.sin(T*.25)*.25;ctd.position.y=-3-(Math.sin(T*.35)*.5+.5)*4.5;cab.scale.y=1+((Math.sin(T*.35)*.5+.5)*4.5)/3;cab.position.y=-1.5-((Math.sin(T*.35)*.5+.5)*4.5)/2;
      floes.forEach((m,i)=>{m.position.x-=.012+(i%3)*.004;if(m.position.x<-34)m.position.x=34;m.rotation.y+=.0008*(i%5-2)});
      ice.forEach((m,i)=>{m.position.y=-.4+Math.sin(T*1.6+i)*.15;m.rotation.z=Math.sin(T*1.2+i)*.25;m.rotation.x=Math.cos(T*.9+i)*.2;m.position.x-=.02;if(m.position.x<11)m.position.x=19});
      pg.forEach(p=>{p.g.position.set(p.fl.position.x+Math.sin(T*.4+p.ph)*.7,.1,p.fl.position.z+.3);p.g.rotation.y=Math.sin(T*.5+p.ph)*.8;p.g.rotation.z=Math.sin(T*4+p.ph)*.08});
      seal.rotation.z=Math.sin(T*.6)*.05;wake.forEach((m,i)=>{m.position.x+=.05;m.scale.x=1+Math.sin(T*3+i)*.2;if(m.position.x>12)m.position.x=-10});
      sn.forEach((m,i)=>{m.position.y-=.02+(i%3)*.008;m.position.x+=.03;if(m.position.y<0)m.position.y=12;if(m.position.x>18)m.position.x=-18});
      if(me){placePerson(me,cx+2.4,3.4+Math.abs(Math.sin(T*.6))*.0,2.0,PI*.9)}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🐋 해양 4~5단계: 혹등고래와 함께 헤엄치기 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const d=new THREE.Mesh(new THREE.SphereGeometry(130,24,16),new THREE.MeshBasicMaterial({color:0x1a78c8,side:THREE.BackSide,fog:false}));root.add(d);
    ground(root,200,150,0xcfc088,0,'asphalt');
    for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.8+(i%3)*.5,2+(i%4)*.9,8),Lm([0xe8608a,0xe88a3a,0x8a3ac8,0xf4d83a][i%4],0x2a1a2a));c.position.set(-15+(i*9)%30,1+(i%4)*.4,-12+(i*5)%9);root.add(c)}
    for(let i=0;i<14;i++){const r=new THREE.Mesh(new THREE.SphereGeometry(.8+(i%4)*.5,8,6),Lm(0x6a6a62));r.position.set(-18+(i*11)%36,.3,-14+(i*7)%12);r.scale.y=.6;root.add(r)}
    const weeds=[];for(let i=0;i<30;i++)weeds.push(G(.14,2+(i%3)*.8,.14,0x2a9a5a,-16+(i*7)%32,1,-13+(i%9)*1.2,root));
    /* 혹등고래: 마디 몸통 + 긴 가슴지느러미 + 꼬리 */
    const mkWhale=(s)=>{const g=grp(root,0,0,0),segs=[];const dims=[[4.2,2.6,3.2],[4.4,2.8,3.4],[4,2.4,3],[3.4,2,2.5],[2.8,1.5,1.9],[2.2,1.1,1.4]];let x=3.6*s;dims.forEach(([w,h,dd],i)=>{const sg=grp(g,x,0,0),sbx=Bx(sg);sbx(w*s,h*s,dd*s,0x4a6488,0,0,0);sbx((w-.2)*s,h*.42*s,(dd-.4)*s,0xe8eef4,0,-h*.38*s,0,{ns:true});for(let j=0;j<5;j++)sbx(.05*s,.1*s,(dd-.6)*s,0x6a7a92,-w*.3*s+j*w*.15*s,-h*.46*s,0,{ns:true});segs.push(sg);x-=w*.78*s});
      const hd=segs[0];Bx(hd)(.8*s,.5*s,2.6*s,0x4a6488,2.2*s,-.2*s,0,{ns:true});G(.3*s,.3*s,.1*s,0xffffff,1.8*s,.1*s,1.5*s,hd);G(.3*s,.3*s,.1*s,0xffffff,1.8*s,.1*s,-1.5*s,hd);
      const fl=[];for(const sz of[-1,1]){const f=grp(segs[1],1*s,-.9*s,sz*1.5*s);Bx(f)(.4*s,.35*s,5*s,0xe8eef4,0,0,sz*2.2*s,{ns:true});fl.push([f,sz])}
      const tail=segs[5],fk=grp(tail,-2.2*s,0,0);Bx(fk)(.5*s,.3*s,6*s,0x4a6488,0,0,0,{ns:true});
      return {g,segs,fl,fk,s}};
    const w1=mkWhale(1),w2=mkWhale(.5);
    /* 다이버: 제대로 된 잠수복 · 공기통 · 오리발 */
    const o=regScene('ocean_whale',{root,cx,spots:{stand:{x:3,y:3.8,z:3.2,yaw:PI*.9}},cam:{pos:[8,5.2,24],look:[1,4.6,-6]},env:{hemi:1,sun:.5},bg:0x1a78c8});
    const dv=[[-2,3.0,2.4,.5,'film',0xf4c02a],[7,5.2,-1,-.8,'wave',0xe8403a],[-6,4.4,-1.6,.8,'idle',0x3a8ae8],[1.4,6.4,.6,.2,'idle',0x3aa84a]];
    dv.forEach(([x,y,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:po,y:y,age:32+i*4,male:i%2===0,outfit:DIVE(c)}));
    const dvp=o.npcs.slice(-4).map((n,i)=>[n.p,dv[i][1],i]);
    const tut=grp(root,0,0,0),tb=Bx(tut);tb(1.4,.5,1,0x4a8a3a,0,0,0);tb(.5,.3,.5,0x6aa84a,.8,.1,0);tb(.7,.1,.3,0x4a8a3a,0,-.1,.8);tb(.7,.1,.3,0x4a8a3a,0,-.1,-.8);
    const fish=[];for(let i=0;i<34;i++){const g=grp(root,0,0,0),fb=Bx(g);fb(.4,.16,.1,[0xffd23f,0x6ac8ff,0xff8a4a][i%3],0,0,0,{ns:true});fb(.16,.16,.04,[0xffd23f,0x6ac8ff,0xff8a4a][i%3],-.26,0,0,{ns:true});fish.push({g,i})}
    for(let i=0;i<6;i++){const sh=new THREE.Mesh(new THREE.ConeGeometry(2.4,26,12,1,true),MB(0xcfe8ff,.1));sh.material.side=THREE.DoubleSide;sh.position.set(-16+i*6.4,12,-8);root.add(sh)}
    const bub=[];for(let i=0;i<80;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.1+(i%4)*.05,8,6),MB(0xe8f8ff,.5));m.position.set(-14+(i*37)%28,(i*13)%16,-14+(i*7)%20);root.add(m);bub.push(m)}
    const sg=canvasPlane(7,.8,700,80,(c,w,h)=>{c.fillStyle='rgba(8,30,60,.82)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('혹등고래와 함께 헤엄치기 · 수심 14 m',w/2,h/2+2)},root,-3,11,-4);
    const moveW=(w,T,R,ph,cy,cz)=>{const a=T*.11+ph;w.g.position.set(Math.cos(a)*R,cy+Math.sin(T*.4+ph)*.6,cz+Math.sin(a)*R*.5);w.g.rotation.y=-a-PI;w.segs.forEach((sg,i)=>{sg.position.y=Math.sin(T*1.1-i*.7)*.55*w.s;sg.rotation.z=Math.sin(T*1.1-i*.7+.5)*.1});w.fl.forEach(([f,sz])=>f.rotation.x=sz*(.3+Math.sin(T*1.1)*.35));w.fk.rotation.z=Math.sin(T*1.1-5*.7)*.35};
    ticks.push((T,pose,me)=>{moveW(w1,T,12,PI*.6,6,-8);moveW(w2,T,10.5,PI*.6+.32,4.6,-6.5);weeds.forEach((w,i)=>w.rotation.z=Math.sin(T*1.2+i)*.25);
      const a=T*.2;tut.position.set(-9+Math.cos(a)*5,5+Math.sin(a*2)*.5,-3+Math.sin(a)*3);tut.rotation.y=-a;
      fish.forEach(f=>{const a2=T*(.6+(f.i%5)*.05)+f.i*.4,r=3+(f.i%4)*.8;f.g.position.set(-4+Math.cos(a2)*r,2.6+Math.sin(a2*1.3+f.i)*.8,1+Math.sin(a2)*r*.6);f.g.rotation.y=-a2-PI/2});
      dvp.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=Math.sin(T*.5+i)*.18;p.g.rotation.x=.25+Math.cos(T*.4+i)*.08});
      bub.forEach((m,i)=>{m.position.y+=.03+(i%4)*.008;if(m.position.y>16)m.position.y=0});
      if(me){placePerson(me,cx+3,3.8+Math.sin(T*.8+7)*.3,3.2,PI*.9);me.g.rotation.z=Math.sin(T*.5+2)*.15;me.g.rotation.x=.25}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
  try{PLACE_N.polar_icebreaker='쇄빙연구선 극지 항해';PLACE_N.ocean_whale='혹등고래와 함께 헤엄치기'}catch(e){}
})();
