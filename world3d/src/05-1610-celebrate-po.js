/* ===== 임명 축하 장면 2개 =====
 *  polar_chief_party   (극지 연구원 4단계 전용): 월동기지 식당에서 기지 대장 취임 축하 파티
 *  ocean_pilot_party   (해양 탐사원 3단계 전용): 부두에서 잠수정 조종사 임명 · 잠수정 명명식 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:false});
  const KNIT=(c)=>({top:c,bottom:0x3a3a4a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x3a2a1a,cap:null});
  const SUITF=(c)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:false});

  /* ================= 🏔️ 극지 4단계: 기지 대장 취임 축하 파티 (월동기지 식당) ================= */
  (function(){
    const k=GK('polar_chief_party',22,13,6.5,0x7a5a3a,0xe8dcc8,0x8a6a3a,'wood',{pos:[11,5.4,12.5],look:[0,2,-2.4]},{hemi:.9,sun:.2},0x14202e,{x:0,y:0,z:-1.6,yaw:0});const{B,M,zb}=k;k.ticks=[];
    /* 창밖: 극야의 하늘과 움직이는 오로라 */
    const st={t:0};B(15,4.2,.3,0x2a1a0e,0,3.4,zb+.2,{ns:true});
    canvasPlane(14.4,3.8,1000,264,(c,w,h)=>{c.fillStyle='#04081a';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<90;i++){c.globalAlpha=.4+.5*Math.abs(Math.sin(st.t*.8+i));c.fillRect((i*131)%w,(i*57)%(h*.6),i%6===0?3:2,i%6===0?3:2)}c.globalAlpha=1;c.fillStyle='#e8f0ff';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.82);for(let x=0;x<=w;x+=40)c.lineTo(x,h*.8-((x*7)%30));c.lineTo(w,h);c.fill();c.globalCompositeOperation='lighter';for(let l=0;l<3;l++){const g=c.createLinearGradient(0,0,0,h*.8);g.addColorStop(0,l===1?'rgba(170,90,255,0)':'rgba(40,255,150,0)');g.addColorStop(.5,l===1?'rgba(170,90,255,.5)':'rgba(60,255,160,.55)');g.addColorStop(1,'rgba(40,200,255,0)');c.fillStyle=g;for(let x=0;x<w;x+=6){const y=h*.4+Math.sin(x*.012+st.t*.6+l*1.7)*26+Math.sin(x*.03-st.t*.9+l)*10,hh=60+Math.sin(x*.02+st.t*.5+l*2)*36;c.globalAlpha=.5+.4*Math.sin(x*.02+st.t*1.2+l);c.fillRect(x,y-hh,6,hh+24)}}c.globalAlpha=1;c.globalCompositeOperation='source-over'},k.root,0,3.4,zb+.4);const ait=CPS[CPS.length-1];
    for(let i=0;i<6;i++)B(.2,4.2,.34,0x4a3a2a,-7.2+i*2.88,3.4,zb+.42,{ns:true});B(15,.2,.34,0x4a3a2a,0,1.45,zb+.42,{ns:true});B(15,.2,.34,0x4a3a2a,0,5.4,zb+.42,{ns:true});
    canvasPlane(13,1.2,1300,120,(c,w,h)=>{c.fillStyle='#8a1a2a';c.fillRect(0,0,w,h);c.strokeStyle='#ffe27a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ffe27a';c.font="bold 62px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('기지 대장 취임을 축하합니다',w/2,h/2+4)},k.root,0,6.0,zb+.5);
    /* 기다란 식탁 두 줄 + 벤치 + 음식 */
    const tz=[0.4,3.0];tz.forEach((z,ti)=>{B(10,.16,1.5,0x9a6a3a,0,.92,z);for(const x of[-4.5,4.5])B(.2,.9,1.3,0x6a4a2a,x,.45,z,{ns:true});B(10,.08,.5,0x6a4a2a,0,.5,z-1.2,{ns:true});B(10,.08,.5,0x6a4a2a,0,.5,z+1.2,{ns:true});
      for(let i=0;i<9;i++){const x=-4+i,c=[0xe8a838,0xe86a4a,0x6ac85a,0xf4f4f0,0x8a5a2a][(i+ti)%5];B(.5,.14,.4,c,x,1.07,z-.2+(i%2)*.4,{ns:true});if(i%3===0)B(.12,.4,.12,0x3a8a4a,x+.3,1.2,z,{ns:true})}
      for(let i=0;i<5;i++){B(.34,.3,.34,0xe8e0d0,-3.6+i*1.8,1.15,z+.3,{ns:true});}});
    /* 케이크 + 촛불 */
    const cake=grp(k.root,0,1.0,-1.6),cb=Bx(cake);cb(1.3,.5,1.3,0xf4a8b8,0,.25,0);cb(.9,.4,.9,0xf4e0c0,0,.7,0);cb(.5,.3,.5,0xf4a8b8,0,1.05,0);const can=[];for(let i=0;i<5;i++){cb(.05,.22,.05,0xffd23f,-.18+i*.09,1.35,0,{ns:true});can.push(G(.07,.1,.07,0xffa83a,-.18+i*.09,1.52,0,cake))}
    B(1.8,.12,1.8,0xf4f0e8,0,.94,-1.6,{ns:true});
    /* 장작 난로 · 펭귄 인형 · 지도 · 깃발 · 전구 줄 */
    B(1.4,1.8,1.4,0x14141a,-9.4,.9,-3.6);const fire=G(.9,.7,.1,0xff7a2a,-9.4,.8,-2.88,k.root);B(.3,3,.3,0x2a2a30,-9.4,3.3,-3.6,{ns:true});const fl2=k.lamp(-9.4,1.2,-2.5,0xff9a4a,1,10);
    const pen=grp(k.root,9.2,0,-3.8),pb=Bx(pen);pb(1.2,2,1,0x14141a,0,1.0,0);pb(.8,1.3,.1,0xf4f6fa,0,1,.52);pb(.4,.4,.5,0xe8a82a,0,1.7,.6);pb(.4,.4,.1,0xffffff,.2,1.9,.52);pb(.4,.4,.1,0xffffff,-.2,1.9,.52);
    canvasPlane(3.6,2.4,360,240,(c,w,h)=>{c.fillStyle='#1a3a6a';c.fillRect(0,0,w,h);c.fillStyle='#f4f8ff';c.beginPath();c.arc(w/2,h/2+10,80,0,PI*2);c.fill();c.fillStyle='#e8403a';c.beginPath();c.arc(w/2+30,h/2-10,8,0,PI*2);c.fill();c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('우리 기지',w/2+30,h/2-22)},k.root,-11,3.2,-1);
    const bulbs=[];for(let i=0;i<20;i++){const t=i/19;bulbs.push(G(.2,.2,.2,[0xffe0a0,0xff9ac8,0xa0e8ff][i%3],-10+t*20,5.3-Math.sin(t*PI)*.7,-2,k.root))}
    for(let i=0;i<3;i++)k.flag(-8+i*2,-4.2,['#fff','#2a4a9a','#c83a3a'][i],['#c83a3a','#f4e8a8','#fff'][i],4);
    /* 사람들: 식탁에 앉아 건배 + 서서 환호, 가운데 새 기지 대장 */
    for(let i=0;i<6;i++){const x=-4+i*1.6;k.npc(x,-.9,0,'cheers',i%2===0,28+i*3,KNIT(PAL[i%8]));k.npc(x+.3,1.9,PI,'cheers',i%2===1,30+i*3,KNIT(PAL[(i+3)%8]))}
    for(let i=0;i<4;i++)k.npc(-5.6+i*3.8,i%2?4.6:4.2,PI*(i%2?.9:1.1),i%2?'wave':'cheers',i%2===0,26+i*4,KNIT(PAL[(i+1)%8]));
    k.npc(-2.4,-2.4,PI*.15,'wave',true,58,SUITF(0xe8403a));k.npc(2.2,-2.6,-PI*.2,'cheers',false,44,KNIT(0xe8608a));
    const plq=grp(k.root,-1.2,1.4,-1.4);const pq=Bx(plq);pq(1.2,.8,.1,0x8a6a3a,0,0,0);pq(1.0,.6,.04,0xf4e0a0,0,0,.06,{ns:true});
    const bl=[];for(let i=0;i<10;i++){const m=M(new THREE.SphereGeometry(.3,10,8),PAL[i%8],-6+i*1.3,4.4+(i%3)*.3,-3);B(.01,2.2,.01,0xcccccc,-6+i*1.3,3.2,-3,{ns:true});bl.push(m)}
    const steam=[];for(let i=0;i<8;i++)steam.push(G(.16,.16,.16,0xf4f4f4,-3.4+i*1,1.4,.4+(i%2)*2.6,k.root));
    GCONF(k,{x:0,z:1,w:16,d:8,h:6.4,n:150,pal:[0xffd23f,0xe8403a,0xffffff,0x3a6ae8,0x6aff8a]});k.lamp(0,5.6,0,0xffe8c0,1,24);
    let nr=0;
    k.ticks.push((T)=>{st.t=T;if(T>=nr){ait.run();nr=T+.06}can.forEach((c,i)=>{c.scale.y=.8+Math.abs(Math.sin(T*9+i))*.5});fire.visible=Math.sin(T*10)>-.6;fl2.intensity=.8+Math.sin(T*7)*.25;bulbs.forEach((b,i)=>b.visible=Math.sin(T*3+i)>-.7);bl.forEach((m,i)=>m.position.y=4.4+(i%3)*.3+Math.sin(T*1.5+i)*.15);steam.forEach((s,i)=>{const u=(T*.5+i*.12)%1;s.position.y=1.3+u*.9;s.scale.setScalar(1-u*.6)});plq.rotation.z=Math.sin(T*1.4)*.08});
    GFIN(k);
  })();

  /* ================= 🚢 해양 3단계: 잠수정 조종사 임명 · 잠수정 명명식 (부두) ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#4a9ae8'],[.6,'#bfe0f8'],[1,'#fff4e0']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<8;i++){const x=(i*113)%w,y=h*.25+((i*37)%(h*.3));for(let j=0;j<4;j++){c.beginPath();c.arc(x+j*26,y+((j%2)*8),22+((i+j)%3)*8,0,PI*2);c.fill()}}},root,0,50,-112).material.fog=false;
    const sea=new THREE.Mesh(new THREE.BoxGeometry(400,1,300),new THREE.MeshLambertMaterial({color:0x2a7ac0}));sea.position.set(0,-.9,-60);root.add(sea);
    const waves=[];for(let i=0;i<46;i++)waves.push(G(2+(i%4),.1,.5,0xcfe8ff,-50+(i*37)%100,-.35,-40+(i*53)%70,root));
    /* 부두 + 항만 크레인 + 배 */
    B(42,1.2,9,0x8a8e98,0,.1,4);B(42,.3,9.2,0x6a6e78,0,-.4,4,{ns:true});for(let i=0;i<10;i++)B(.5,.6,.5,0xe8c82a,-19+i*4.2,.7,-.2,{ns:true});
    for(const x of[-20,20]){B(.6,10,.6,0xe8403a,x,5,-6);B(.6,.6,12,0xe8403a,x,10,-1);B(.3,6,.3,0x2a2a2a,x,7,3)}
    B(12,2,4,0xf4f4f6,-24,2,-22);B(4,3,3,0xf4f4f6,-26,4.5,-22);B(.8,5,.8,0xe8403a,-22,5,-22);B(16,2.6,4.4,0x3a5a8a,26,1.3,-26);B(8,2,3.6,0xe8a82a,24,3.4,-26);
    /* 잠수정(노란 선체 + 투명 돔 + 사령탑 + 프로펠러 + 조명) */
    const sub=grp(root,-3,2.8,4.4),sb=Bx(sub);const hull=new THREE.Mesh(new THREE.CylinderGeometry(2,2,10,24),Lm(0xf4c02a));hull.rotation.z=PI/2;sub.add(hull);const tip=new THREE.Mesh(new THREE.SphereGeometry(2,24,16),Lm(0xf4c02a));tip.position.x=5;tip.scale.set(.7,1,1);sub.add(tip);const tail=new THREE.Mesh(new THREE.ConeGeometry(2,3,24),Lm(0xe8b01a));tail.rotation.z=PI/2;tail.position.x=-6.4;sub.add(tail);
    sb(10,.3,.4,0x14141a,0,.4,2.02,{ns:true});sb(2.2,1.8,1.6,0xf4c02a,.6,2.6,0);sb(1.6,.8,1.4,0xe8b01a,.6,3.8,0);const dm=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,10,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.45,depthWrite:false}));dm.position.set(3.4,1.2,0);sub.add(dm);
    for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(.36,14),Lm(0x2a3a5a,0x1a2a4a));p.position.set(-3.4+i*1.6,.3,2.03);sub.add(p)}
    for(const z of[-1.2,1.2])sb(.3,.3,.3,0xfff4c0,5.6,0,z,{ns:true});const prop=grp(sub,-8,0,0),pbx=Bx(prop);pbx(.2,3.4,.3,0x6a6a72,0,0,0);pbx(.2,.3,3.4,0x6a6a72,0,0,0);
    canvasPlane(4.6,1.1,460,110,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.fillRect(0,0,w,h);c.fillStyle='#14234a';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('해누리 1호',w/2,h/2+4)},sub,-1,.4,2.06);
    B(3,.8,3,0x4a4a52,-3,.8,4.4);B(10,.2,.4,0x4a4a52,-3,1.4,4.4);
    /* 크레인 + 현수막 + 만국기 */
    B(.7,12,.7,0xe8a82a,6,6,-1);B(10,.6,.6,0xe8a82a,1.5,12,-1);B(.08,6,.08,0x2a2a2a,-2,9,-1);B(.08,6,.08,0x2a2a2a,0,9,-1);
    canvasPlane(14,1.5,1400,150,(c,w,h)=>{c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h);c.strokeStyle='#ffe27a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ffe27a';c.font="bold 64px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('잠수정 조종사 임명을 축하합니다',w/2,h/2+4)},root,-2,10.4,-.6);
    const flg=[];for(let i=0;i<26;i++){const t=i/25;flg.push(G(.5,.4,.04,PAL[i%8],-18+t*24,11.5-Math.sin(t*PI)*1.4,-.2,root))}
    /* 샴페인 명명식: 병이 선체에 부딪히며 거품이 터진다 */
    const bot=grp(root,0,0,0),bb=Bx(bot);const bc=new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,.8,10),Lm(0x1a3a1a));bot.add(bc);bb(.12,.3,.12,0x1a3a1a,0,.5,0);const rb=bb(.5,.05,.05,0xe8c82a,0,-.2,0);
    const foam=[];for(let i=0;i<26;i++)foam.push(G(.14,.14,.14,0xffffff,0,0,0,root));
    const o=regScene('ocean_pilot_party',{root,cx,spots:{stand:{x:3.6,y:.7,z:5.4,yaw:PI*.9}},cam:{pos:[16,8.4,29],look:[0,3.4,0]},env:{hemi:1.05,sun:1},bg:0xbfe0f8});
    const OR=(c)=>({top:c,bottom:c,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf4f4f6,pack:false});
    [[1.4,5.2,PI*1.1,'wave',0xff7a1a],[5.4,4.6,PI*.9,'cheers',0xff7a1a],[7.6,6.2,PI*.8,'wave',0xff7a1a],[-8.6,6.4,.2,'wave',0xff9a3a],[-6,7,-.1,'cheers',0xff7a1a],[10,5.4,PI,'wave',0xff7a1a],[2.8,7.2,PI*1.2,'wave',0xf4f4f6],[-10.2,5,.4,'wave',0xff7a1a]].forEach(([x,z,yw,po,c],i)=>addNpc(o,x,z,yw,{job:'해양 탐사원',tint:true,pose:po,y:po==='cheers'?undefined:.7,age:30+i*3,male:i%2===0,outfit:OR(c)}));
    addNpc(o,2.6,5.4,-PI*.4,{pose:'wave',y:.7,age:56,male:true,outfit:{top:0xf4f4f6,bottom:0x14234a,jacket:0x14234a,tie:0xe8c82a,skirt:false,ribbon:null,shoe:0x222,cap:0x14234a}});
    const gl=[];for(let i=0;i<7;i++){const g=grp(root,0,0,0),gb=Bx(g);gb(.5,.16,.14,0xf4f4f6,0,0,0,{ns:true});gb(.5,.04,.4,0xf4f4f6,0,.02,.2,{ns:true});gb(.5,.04,.4,0xf4f4f6,0,.02,-.2,{ns:true});gl.push({g,ph:i*1.1,r:6+i%3*2})}
    const bl=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),Lm(PAL[i%8]));m.position.set(-12+Math.random()*26,.6+Math.random()*9,1+Math.random()*7);m.userData.sp=.5+Math.random();root.add(m);bl.push(m)}
    ticks.push((T,pose,me)=>{waves.forEach((w,i)=>{w.position.y=-.35+Math.sin(T*1.4+i)*.1;w.position.x+=.01;if(w.position.x>50)w.position.x=-50});prop.rotation.x=T*8;sub.position.y=2.8+Math.sin(T*.8)*.05;
      flg.forEach((f,i)=>f.rotation.y=Math.sin(T*4+i)*.5);gl.forEach(g=>{const a=T*.4+g.ph;g.g.position.set(Math.cos(a)*g.r-4,10+Math.sin(a*2)*1.4,-8+Math.sin(a)*3);g.g.rotation.y=-a;g.g.children[1].rotation.z=Math.sin(T*8+g.ph)*.5;g.g.children[2].rotation.z=-Math.sin(T*8+g.ph)*.5});
      bl.forEach(m=>{m.position.y+=.012*m.userData.sp;if(m.position.y>10.5)m.position.y=.6});
      const p=T%6;const sw=Math.min(1,p/1.4);const ang=-PI/2+sw*PI*.62;bot.position.set(-.6-Math.cos(ang)*0+3.4*(1-Math.cos(sw*PI/2))-.6,2.6+Math.sin(sw*PI/2)*0-.2,6.9);bot.position.set(3.4-sw*2.6,3.2-sw*.6,6.5);bot.rotation.z=.5+sw*.8;bot.visible=p<4.2;
      foam.forEach((f,i)=>{const u=(p-1.4)/1.8,on=u>0&&u<1;f.visible=on;if(on){const a=i*2.3,v=1+(i%5)*.35;f.position.set(.8+Math.cos(a)*v*u*2,3+u*1.4+Math.sin(a)*u*1.2-u*u*1.8,6.5+Math.sin(a*1.7)*u*1.2);f.scale.setScalar(1-u*.6)}});
      if(me){placePerson(me,cx+3.6,.7,5.4,PI*.9)}});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();
  try{PLACE_N.polar_chief_party='기지 대장 취임 축하 파티';PLACE_N.ocean_pilot_party='잠수정 조종사 임명·명명식'}catch(e){}
})();
