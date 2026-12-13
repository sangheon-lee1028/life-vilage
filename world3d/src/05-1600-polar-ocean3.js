/* ===== 극지 연구원 · 해양 탐사원 4~5단계 / 5단계 전용 장면 4개 =====
 *  polar_aurora     (극지 4~5) : 오로라 관측
 *  polar_subglacial (극지 5)   : 빙저호 시추 성공
 *  ocean_vent       (해양 4~5) : 열수분출공 탐사
 *  ocean_squid      (해양 5)   : 대왕오징어 조우 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:false});
  const SD=(root,c,r)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(r||130,24,16),new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,fog:false}));root.add(d);return d};
  const PARKA=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:true});
  const DIVE=(c)=>({top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:c||0xf4c02a});

  /* ================= 🌌 극지 4~5: 오로라 관측 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];SD(root,0x02040c);
    const st={t:0};
    const skyp=canvasPlane(170,96,1000,560,(c,w,h)=>{c.fillStyle='#02040e';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<260;i++){c.globalAlpha=.3+.6*Math.abs(Math.sin(st.t*.7+i));c.fillRect((i*149)%w,(i*83)%(h*.7),i%8===0?3:2,i%8===0?3:2)}c.globalAlpha=1;
      c.globalCompositeOperation='lighter';for(let l=0;l<4;l++){const g=c.createLinearGradient(0,h*.05,0,h*.7);const hue=l===2?'170,90,255':(l===3?'255,90,170':'50,255,150');g.addColorStop(0,'rgba('+hue+',0)');g.addColorStop(.5,'rgba('+hue+',.55)');g.addColorStop(1,'rgba(40,200,255,0)');c.fillStyle=g;for(let x=0;x<w;x+=6){const y=h*.34+Math.sin(x*.006+st.t*.5+l*1.6)*50+Math.sin(x*.02-st.t*.8+l)*16,hh=120+Math.sin(x*.011+st.t*.4+l*2)*70+l*18;c.globalAlpha=.5+.4*Math.sin(x*.012+st.t*1.1+l);c.fillRect(x,y-hh,6,hh+36)}}
      c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#0a1424';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.84);for(let x=0;x<=w;x+=50)c.lineTo(x,h*.8-((x*11)%60));c.lineTo(w,h*.82);c.lineTo(w,h);c.fill()},root,0,4,-56);skyp.material.fog=false;const ait=CPS[CPS.length-1];
    ground(root,220,160,0xdfe8f4,0,'snow');
    for(let i=0;i<14;i++)B(1.4+(i%3),.8+(i%4)*.5,1.4+(i%2),0xcfdcf0,-30+i*5,.3,-14-(i%3)*5,{ns:true});
    const ob=grp(root,-8,0,-4),obb=Bx(ob);obb(6,3,6,0xe8ecf2,0,1.5,0);const dm=new THREE.Mesh(new THREE.SphereGeometry(3.2,24,14,0,PI*2,0,PI/2),Lm(0xf4f6fa));dm.position.y=3;ob.add(dm);
    obb(1.2,3.4,.5,0x14202e,0,4.2,2.9,{ns:true});G(1.0,3.0,.05,0xffd88a,0,4.2,3.15,ob);obb(1.4,2,.3,0xffd88a,0,1.2,3.05,{ns:true});
    const tel=grp(ob,0,3.2,0);const tube=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,3,12),Lm(0xcfd4dc));tube.rotation.z=.9;tube.position.set(.6,1.2,0);tel.add(tube);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,60,8),MB(0x6aff9a,.7));beam.position.set(4,30,-2);root.add(beam);B(1.6,1,1.6,0x2a3a4a,4,.5,-2);B(1.2,.8,1.2,0xe8a82a,4,1.4,-2);const lg=new THREE.PointLight(0x6aff9a,1.2,14);lg.position.set(4,2.4,-2);root.add(lg);
    const tri=[];for(let i=0;i<4;i++){const g=grp(root,-1+i*1.7,0,5+(i%2)*1.6),gb=Bx(g);gb(.08,1.3,.08,0x2a2a30,-.2,.65,0,{ns:true});gb(.08,1.3,.08,0x2a2a30,.2,.65,0,{ns:true});gb(.5,.4,.4,0x14141a,0,1.5,0,{ns:true});tri.push(g)}
    B(4,2.2,3.2,0xe8603a,12,1.1,-1);B(4.1,.2,3.3,0xffffff,12,2.3,-1,{ns:true});G(.9,1.4,.05,0xffd88a,12,1,.64,root);const tl=new THREE.PointLight(0xffb86a,.9,9);tl.position.set(12,1.8,1.4);root.add(tl);
    const sm=grp(root,17,0,4),smb=Bx(sm);smb(2.6,.8,1.1,0xc82a2a,0,.6,0);smb(1,.5,1,0x14141a,-.5,1.1,0);smb(.2,.2,1.4,0x2a2a30,.9,1,0);smb(2.4,.12,.5,0x2a2a30,0,.18,.7,{ns:true});smb(2.4,.12,.5,0x2a2a30,0,.18,-.7,{ns:true});
    const o=regScene('polar_aurora',{root,cx,spots:{stand:{x:2.4,y:0,z:5.4,yaw:PI*.95}},cam:{pos:[3,2.4,15],look:[0,11,-30]},env:{hemi:.85,sun:.15},bg:0x02040c});
    [[-2.4,6.4,PI*.95,'wave',0xe8403a],[6,6,PI*1.05,'idle',0xe8a82a],[9,4.4,PI*1.1,'wave',0x3a8ae8],[-5.4,3.4,PI*.9,'idle',0xe8403a],[0,8,PI,'wave',0x3aa86a]].forEach(([x,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'극지 연구원',tint:true,pose:po,y:0,age:30+i*5,male:i%2===0,outfit:PARKA(c)}));
    const sn=[];for(let i=0;i<70;i++)sn.push(G(.07,.07,.07,0xdfeaff,-16+Math.random()*34,Math.random()*12,-6+Math.random()*20,root));
    let nr=0;
    ticks.push((T,pose,me)=>{st.t=T;if(T>=nr){ait.run();nr=T+.07}tel.rotation.y=Math.sin(T*.2)*.4;beam.material.opacity=.5+Math.sin(T*6)*.2;lg.intensity=.9+Math.sin(T*6)*.3;tl.intensity=.7+Math.sin(T*9)*.15;
      tri.forEach((g,i)=>g.rotation.y=Math.sin(T*.3+i)*.2);sn.forEach((m,i)=>{m.position.y-=.01+(i%3)*.004;m.position.x+=Math.sin(T+i)*.003;if(m.position.y<0)m.position.y=12});
      if(me)placePerson(me,cx+2.4,0,5.4,PI*.95)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🧊 극지 5: 빙저호 시추 성공 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#2a5aa8'],[.6,'#a8d0f0'],[1,'#f4f8ff']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.globalAlpha=.8;for(let i=0;i<7;i++){c.beginPath();c.ellipse((i*127)%w,h*.3+((i*41)%80),60,16,0,0,PI*2);c.fill()}},root,0,50,-110).material.fog=false;
    ground(root,220,160,0xf0f6ff,0,'snow');
    for(let i=0;i<8;i++)B(10+(i%3)*3,5+(i%4)*3,5,0xa8c8e8,-60+i*16,2.5+(i%4)*1.5,-60-(i%2)*10,{ns:true});
    const rig=grp(root,0,0,-2),rb=Bx(rig);rb(7,.4,7,0x4a5a6a,0,.2,0,{ns:true});
    for(const [x,z] of[[-1.8,-1.8],[1.8,-1.8],[-1.8,1.8],[1.8,1.8]])rb(.3,13,.3,0xe86a1a,x,6.5,z);for(let i=0;i<6;i++){rb(3.9,.18,.18,0xe86a1a,0,1.5+i*2.1,1.8,{ns:true});rb(3.9,.18,.18,0xe86a1a,0,1.5+i*2.1,-1.8,{ns:true});rb(.18,.18,3.9,0xe86a1a,1.8,1.5+i*2.1,0,{ns:true});rb(.18,.18,3.9,0xe86a1a,-1.8,1.5+i*2.1,0,{ns:true})}
    rb(4.6,.6,4.6,0xcfd4dc,0,13.2,0);rb(1.4,1.6,1.4,0xe8403a,0,14.2,0);
    const pipe=G(.5,12,.5,0x8a929e,0,6.6,0,rig);const hole=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,.12,20),MB(0x0a2a5a));hole.position.set(0,.3,0);rig.add(hole);
    const gey=new THREE.Mesh(new THREE.CylinderGeometry(.5,.9,14,16,1,true),MB(0x6ad0ff,.38));gey.material.side=THREE.DoubleSide;gey.position.set(0,7,0);rig.add(gey);const gl=new THREE.PointLight(0x6ad0ff,2,22);gl.position.set(0,3,2);rig.add(gl);
    const drops=[];for(let i=0;i<60;i++)drops.push(G(.2,.2,.2,[0x6ad0ff,0xcfeaff,0xffffff][i%3],0,0,0,rig));
    canvasPlane(11,1.3,1100,130,(c,w,h)=>{c.fillStyle='#0a3a7a';c.fillRect(0,0,w,h);c.strokeStyle='#8fe6ff';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#e8fbff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('빙저호 도달! 3,769 m',w/2,h/2+3)},root,0,16.6,-1.6);
    for(let i=0;i<4;i++){B(1.6,.9,1,0xe8ecf2,-9+i*1.8,.45,6,{ns:true});B(1.7,.1,1.1,0x3a8ae8,-9+i*1.8,.95,6,{ns:true})}
    B(5,2.6,3.6,0xe8a82a,-12,1.3,-4);B(5.1,.2,3.7,0xffffff,-12,2.7,-4,{ns:true});B(4,2.2,3,0xe86a3a,13,1.1,-5);B(4.1,.2,3.1,0xffffff,13,2.3,-5,{ns:true});
    for(let i=0;i<4;i++){B(.1,3.2,.1,0xcfcfd8,-15+i*10,1.6,8,{ns:true});B(1,.7,.05,[0xc82a2a,0x2a4a9a,0xf4f4f6,0x2a8a4a][i],-14.5+i*10,2.9,8,{ns:true})}
    const o=regScene('polar_subglacial',{root,cx,spots:{stand:{x:4.4,y:0,z:4.6,yaw:PI*1.05}},cam:{pos:[9,5.6,18],look:[0,5.6,-2]},env:{hemi:1.1,sun:1},bg:0xa8d0f0});
    [[-3.4,4.2,-.3,'wave',0xe86a1a],[-6,5.6,.2,'wave',0xe8403a],[7.4,5,PI*1.1,'wave',0xe8a82a],[9.6,3.2,PI*1.2,'idle',0x3a8ae8],[1,7,0,'wave',0x3aa86a],[-1.4,3.6,.1,'idle',0xe86a1a]].forEach(([x,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'극지 연구원',tint:true,pose:po,y:0,age:30+i*5,male:i%2===0,outfit:PARKA(c)}));
    const cf=[];for(let i=0;i<50;i++)cf.push(G(.14,.14,.02,[0xffd23f,0xe8403a,0x3a6ae8,0xffffff,0x6aff8a][i%5],0,0,0,root));
    ticks.push((T,pose,me)=>{pipe.position.y=6.6+Math.sin(T*.8)*.3;const pu=.75+Math.sin(T*3)*.2;gey.scale.set(1+Math.sin(T*5)*.12,pu,1+Math.sin(T*5)*.12);gl.intensity=1.6+Math.sin(T*6)*.6;
      drops.forEach((d,i)=>{const u=(T*.7+i*.043)%1,a=i*2.4;d.position.set(Math.cos(a)*u*3.2,1+Math.sin(u*PI)*8+u*2,Math.sin(a)*u*3.2);d.scale.setScalar(1-u*.5)});
      cf.forEach((c,i)=>{const u=(T*.25+i*.021)%1;c.position.set(-7+i*.3,12-u*12,3+Math.sin(i)*3);c.rotation.set(T+i,T*1.3+i,0)});
      if(me)placePerson(me,cx+4.4,0,4.6,PI*1.05)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🌋 해양 4~5: 열수분출공 탐사 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];SD(root,0x010610);ground(root,220,160,0x4a3c2a,0,'asphalt');
    const sm=[];[[-9,-6,1],[-4,-10,1.4],[8,-8,1.2],[13,-3,.8],[-14,-3,.9]].forEach(([x,z,s],i)=>{const g=grp(root,x,0,z);const c=new THREE.Mesh(new THREE.CylinderGeometry(.5*s,1.4*s,6*s,10),Lm(0x2a2a30));c.position.y=3*s;g.add(c);const gl=G(.8*s,.4,.8*s,0xff5a1a,0,6*s+.2,0,g);const sp=[];for(let j=0;j<7;j++)sp.push(G(.7*s,.7*s,.7*s,0x1a1a20,0,6*s,0,g));sm.push({g,gl,sp,s,i})});
    const hl=new THREE.PointLight(0xff7a2a,1.8,20);hl.position.set(-4,4,-6);root.add(hl);const hl2=new THREE.PointLight(0xff7a2a,1.2,16);hl2.position.set(9,3,-5);root.add(hl2);
    const wm=[];for(let i=0;i<46;i++){const g=grp(root,-13+(i*37)%26,0,-4+(i*11)%9),h=1+(i%4)*.35;G(.14,h,.14,0xf4f4f0,0,h/2,0,g);G(.2,.3,.2,0xe8203a,0,h+.1,0,g);wm.push({g,i})}
    const cb=[];for(let i=0;i<8;i++){const g=grp(root,0,0,0),b=Bx(g);b(.5,.2,.4,0xf4e8e0,0,.15,0);b(.1,.1,.4,0xf4e8e0,.35,.1,.3,{ns:true});b(.1,.1,.4,0xf4e8e0,-.35,.1,.3,{ns:true});cb.push({g,i})}
    const rov=grp(root,5,3.4,3),rb=Bx(rov);rb(2.4,1,1.6,0xf4c02a,0,0,0);rb(2.6,.2,1.8,0x14141a,0,.6,0);rb(.5,.5,.5,0xe8403a,-.8,.9,0);G(.5,.5,.5,0xfff4c0,1.3,-.1,.5,rov);G(.5,.5,.5,0xfff4c0,1.3,-.1,-.5,rov);const rcone=new THREE.Mesh(new THREE.ConeGeometry(1.8,8,16,1,true),MB(0xe8f4ff,.16));rcone.material.side=THREE.DoubleSide;rcone.rotation.z=-PI/2;rcone.position.set(5.4,-.1,0);rov.add(rcone);
    const ra=grp(rov,1.2,-.6,0),rab=Bx(ra);rab(1.2,.15,.15,0x8a929e,.6,0,0);G(.06,16,.06,0xcfcfd8,-1,8.6,0,rov);
    const o=regScene('ocean_vent',{root,cx,spots:{stand:{x:1.2,y:2.8,z:5.6,yaw:PI*1.05}},cam:{pos:[9,5.6,21],look:[0,3.2,-4]},env:{hemi:.6,sun:.1},bg:0x010610});
    [[-3,2.4,2,.6,'film',0xf4c02a],[3,3.4,.8,-.7,'idle',0xe8403a],[-6.4,2,1,.4,'wave',0x3a8ae8]].forEach(([x,y,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:po,y:y,age:32+i*5,male:i%2===0,outfit:DIVE(c)}));
    const dvp=o.npcs.slice(-3).map((n,i)=>[n.p,[2.4,3.4,2][i],i]);
    canvasPlane(8,.9,800,90,(c,w,h)=>{c.fillStyle='rgba(8,20,40,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#ff9a4a';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#fff0e0';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수심 2,600 m · 분출수 350℃',w/2,h/2+2)},root,0,9.6,-6);
    const plk=[];for(let i=0;i<120;i++)plk.push(G(.06,.06,.06,[0xff9a4a,0xffffff,0x6ab0ff][i%3],-14+(i*37)%28,(i*13)%10,-12+(i*7)%22,root));
    ticks.push((T,pose,me)=>{sm.forEach(({gl,sp,s,i})=>{gl.visible=Math.sin(T*6+i)>-.7;sp.forEach((m,j)=>{const u=(T*.35+j*.143+i*.2)%1;m.position.set(Math.sin(j+i)*.4*u,6*s+u*7,Math.cos(j)*.3*u);m.scale.setScalar(.6+u*1.8)})});hl.intensity=1.5+Math.sin(T*5)*.4;
      wm.forEach(({g,i})=>g.rotation.z=Math.sin(T*1.6+i)*.12);cb.forEach(({g,i})=>{g.position.set(-8+Math.sin(T*.3+i*2)*5+i*1.3,0,1.4+Math.cos(T*.2+i)*2);g.rotation.y=Math.sin(T*.3+i*2+1)*1.2});
      rov.position.set(5+Math.sin(T*.3)*1.2,3.4+Math.sin(T*.7)*.3,3);rov.rotation.y=Math.sin(T*.25)*.3;ra.rotation.z=-.4+Math.sin(T*.9)*.4;
      dvp.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=Math.sin(T*.5+i)*.15;p.g.rotation.x=.25+Math.cos(T*.4+i)*.08});
      plk.forEach((m,i)=>{m.position.y+=.007+(i%4)*.002;if(m.position.y>10)m.position.y=0});
      if(me){placePerson(me,cx+1.2,2.8+Math.sin(T*.8+7)*.3,5.6,PI*1.05);me.g.rotation.z=Math.sin(T*.5+2)*.15;me.g.rotation.x=.25}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🦑 해양 5: 대왕오징어 조우 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];SD(root,0x01050e);
    const sq=grp(root,0,8,-12),mant=new THREE.Mesh(new THREE.CylinderGeometry(1.5,.5,11,16),Lm(0xc8403a,0x240808));mant.rotation.z=PI/2;mant.position.x=6.4;sq.add(mant);
    const hd=new THREE.Mesh(new THREE.SphereGeometry(1.7,16,12),Lm(0xd8503a,0x2a0a0a));hd.scale.set(1,.9,1);sq.add(hd);
    const fin1=G(5,.2,2.8,0xb0302a,9,.2,1.8,sq),fin2=G(5,.2,2.8,0xb0302a,9,.2,-1.8,sq);
    for(const z of[-1.1,1.1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),Lm(0xfff4e0));e.position.set(-.8,.5,z*1.3);sq.add(e);G(.5,.5,.12,0x14141a,-1.4,.5,z*1.55,sq)}
    const arms=[];for(let a=0;a<10;a++){const long=a>=8,n=long?9:6,ang=a*PI*2/8,seg=[];let par=sq;for(let j=0;j<n;j++){const g=grp(par,j===0?-1.6:-(long?1.3:.95),j===0?Math.sin(ang)*.7:0,j===0?Math.cos(ang)*.9:0),r=Math.max(.1,(long?.2:.34)*(1-j/n*.7));const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,long?1.3:.95,8),Lm(0xd8603a,0x200808));m.rotation.z=PI/2;m.position.x=-(long?.65:.48);g.add(m);if(long&&j>n-3)G(.4,.5,.3,0xf4a08a,-1,0,0,g);seg.push(g);par=g}arms.push({seg,ang,long})}
    const sub=grp(root,6,6.4,4),sbb=Bx(sub);const sph=new THREE.Mesh(new THREE.SphereGeometry(1.6,20,14),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.28,depthWrite:false}));sub.add(sph);sbb(2.6,.8,1.6,0xe8ecf2,2,-.2,0);sbb(.3,.5,.3,0x8a92a2,3.4,-.2,0);G(.8,.8,.8,0x4aaaff,3.6,-.2,0,sub);
    for(const z of[-.7,.7]){G(.4,.4,.4,0xffffff,-1.3,-.5,z,sub);const c=new THREE.Mesh(new THREE.ConeGeometry(2.4,11,18,1,true),MB(0xe8f4ff,.17));c.material.side=THREE.DoubleSide;c.rotation.z=PI/2;c.position.set(-6.8,-.4,z);sub.add(c)}
    const slt=new THREE.PointLight(0xe8f4ff,1.6,28);slt.position.set(-2,6.4,2);root.add(slt);const slt2=new THREE.PointLight(0xff5a4a,.9,20);slt2.position.set(-4,8,-10);root.add(slt2);
    const o=regScene('ocean_squid',{root,cx,spots:{stand:{x:6,y:6.4,z:4,yaw:-PI*.5}},cam:{pos:[17,9.5,25],look:[-3,7.6,-8]},env:{hemi:.45,sun:.08},bg:0x01050e});
    [[10,8.4,.4,-PI*.55,'film',0xf4c02a],[-6,10,6,-PI*.4,'idle',0xe8403a],[2,4.6,8,-PI*.5,'wave',0x3a8ae8]].forEach(([x,y,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:po,y:y,age:32+i*5,male:i%2===0,outfit:DIVE(c)}));
    const dvp=o.npcs.slice(-3).map((n,i)=>[n.p,[8.4,10,4.6][i],i]);
    canvasPlane(8,.9,800,90,(c,w,h)=>{c.fillStyle='rgba(8,20,40,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#ff6a5a';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#ffeeee';c.font="bold 32px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수심 980 m · 대왕오징어 촬영 성공',w/2,h/2+2)},root,-3,15,-8);
    const flash=new THREE.PointLight(0xffffff,0,34);flash.position.set(8,8,2);root.add(flash);
    const plk=[];for(let i=0;i<150;i++)plk.push(G(.07,.07,.07,[0x6affd8,0x6ab0ff,0xffffff][i%3],-16+(i*37)%32,(i*13)%18,-20+(i*7)%30,root));
    const bub=[];for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),MB(0xcfeaff,.5));m.position.set(5+(i%6)*.3,6+i*.4,4+(i%3)*.4);root.add(m);bub.push(m)}
    ticks.push((T,pose,me)=>{sq.position.set(Math.sin(T*.18)*3,8+Math.sin(T*.5)*.6,-12+Math.cos(T*.18)*1.5);sq.rotation.y=Math.sin(T*.18)*.15;sq.rotation.z=Math.sin(T*.4)*.04;
      fin1.rotation.x=Math.sin(T*2)*.35;fin2.rotation.x=-Math.sin(T*2)*.35;
      arms.forEach(({seg,ang,long},a)=>seg.forEach((g,j)=>{g.rotation.y=Math.sin(T*.9-j*.5+a)*(.22+j*.04)*(long?1.4:1);g.rotation.z=Math.cos(T*.7-j*.45+a*1.3)*(.18+j*.03)}));
      sub.position.y=6.4+Math.sin(T*.7)*.25;sub.rotation.z=Math.sin(T*.5)*.04;
      dvp.forEach(([p,y,i])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=Math.sin(T*.5+i)*.15;p.g.rotation.x=.25+Math.cos(T*.4+i)*.08});
      const fp=T%4.5;flash.intensity=fp>4.2?5*(1-(fp-4.2)/.3):0;slt2.intensity=.7+Math.sin(T*1.2)*.3;
      plk.forEach((m,i)=>{m.position.y+=.006+(i%4)*.002;if(m.position.y>18)m.position.y=0});bub.forEach((m,i)=>{m.position.y+=.03+(i%3)*.01;if(m.position.y>16)m.position.y=6});
      if(me){placePerson(me,cx+6,sub.position.y+.1,4,-PI*.5);me.g.rotation.z=0}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
  try{PLACE_N.polar_aurora='오로라 관측';PLACE_N.polar_subglacial='빙저호 시추 성공';PLACE_N.ocean_vent='열수분출공 탐사';PLACE_N.ocean_squid='대왕오징어 조우'}catch(e){}
})();
