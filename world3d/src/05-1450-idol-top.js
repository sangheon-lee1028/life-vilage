/* ===== 아이돌 장면 5개: 연습생 월말 평가(1~2) · 뮤직비디오 촬영(3~4) · 월드투어 돔 공연(4~5) · 유엔 총회 연설(5) · 데뷔 10주년 콘서트(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const STAGE=[0xff6ab0,0x6ad8ff,0xf4f4f6,0xd8b0ff,0xffd23f];
  const IDOL=(i,m)=>GKOUT(STAGE[i%5],0x14141a,{skirt:!m&&i%2===1,shoe:0xf4f4f6});
  const TRAIN=(i)=>GKOUT([0x2a2a32,0xf4f4f6,0x3a3a4a][i%3],0x2a2a32);
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const members=(k,x0,z,y,pose,gap,face0)=>{const ps=[];for(let i=0;i<5;i++)ps.push(lift(k.npc(x0+i*(gap||1.4),z+(i%2)*.5,face0||0,pose||'dance',i%2===0,21+i,IDOL(i,i%2===0)),y||0));return ps};

  /* ===== 📋 1~2단계: 연습생 월말 평가 — 거울 앞 5명, 심사석의 등급판이 뒤집힌다 ===== */
  (function(){
    const k=init(GK('idol_eval',22,16,6,0xc8b89a,0xeef0f4,0x3a3a46,'wood',{pos:[11,6,10],look:[0,1.4,-2.4]},{hemi:1,sun:.5},0xeef0f4));const{B,M,zb}=k;
    B(20,4.4,.1,0xcfe8f8,0,2.4,zb+.18,{ns:true});for(let i=0;i<8;i++)G(2.4,.08,.6,0xffffff,-8.4+i*2.4,5.8,-2,k.root);
    k.sign('○○ 엔터테인먼트 · 월말 평가',0,5.2,zb+.25,9,.7,'#fff','#ff6ab0',30);
    for(let i=0;i<5;i++){const x=-4+i*2;k.npc(x,-3.4+(i%2)*.6,PI,'dance',i%2===0,16+i,TRAIN(i));k.sign(String(i+1),x,1.25,-3.25+(i%2)*.6,.36,.36,'#14141a','#fff',22)}
    B(7,.9,1.2,0x2a2a32,0,.45,2.4);for(let i=0;i<3;i++){const x=-2.2+i*2.2;k.chair(x,3.4,0x14141a);k.npc(x,3.4,PI,'sit',i!==1,40+i*6,SUIT(0x14141a));B(.5,.04,.36,0xf4f4f4,x,.92,2.2,{ns:true})}
    const grades=[];for(let i=0;i<5;i++){const g=grp(k,-4+i*2,2.4,1.6);grades.push(g);['A','B','C','F'].forEach((t,j)=>{const s=k.sign(t,0,0,0,.7,.7,'#fff',['#3aa86a','#3a6ae8','#e88a3a','#e8403a'][j],44);g.add(s);s.visible=j===0})}
    B(.4,.6,.4,0x6ac8e8,-8,.3,-1);B(.4,.6,.4,0x6ac8e8,-7.4,.3,-1);
    k.ticks.push((T)=>{grades.forEach((g,i)=>{const j=Math.floor(T*.7+i*1.7)%4;g.children.forEach((s,n)=>s.visible=n===j)})});
    GFIN(k);
  })();

  /* ===== 🎬 3~4단계: 뮤직비디오 촬영 — 사탕 같은 세트, 회전 무대, 연기 ===== */
  (function(){
    const k=init(GK('idol_mv',28,20,10,0xf8d8e8,0xfde8f4,0xff6ab0,'concrete',{pos:[15,8,15],look:[0,2,-3]},{hemi:1,sun:.5},0xfde8f4));const{B,M,zb}=k;
    const shapes=[];[[-9,-5,0xff6ab0,'s'],[9,-5,0x6ad8ff,'t'],[-7,-8,0xffd23f,'c'],[7,-8,0xd0b0ff,'s'],[0,-9,0x7aff9a,'t']].forEach(([x,z,c,t],i)=>{const g=t==='s'?new THREE.SphereGeometry(1.6,16,12):t==='t'?new THREE.TorusGeometry(1.5,.5,12,24):new THREE.CylinderGeometry(1.2,1.2,3,16);const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,2.4,z);k.root.add(m);shapes.push(m)});
    const ring=k.M(new THREE.TorusGeometry(4.5,.15,8,40),0xffffff,0,4.8,-6,0xffffff);
    const plat=grp(k,0,0,-3);plat.add(k.M(new THREE.CylinderGeometry(4,4,.4,40),0xf4f4f6,0,.2,0));const ms=[];for(let i=0;i<5;i++){const a=i/5*PI*2,x=Math.cos(a)*2,z=Math.sin(a)*2;const p=k.npc(0,0,0,'dance',i%2===0,22+i,IDOL(i,i%2===0));if(p&&p.g){plat.add(p.g);p.g.userData.ride=1;p.g.position.set(x,.4,z);p.g.rotation.y=Math.atan2(x,z)}ms.push(p)}
    const smoke=[];for(let i=0;i<14;i++){const m=G(1.2,.8,1.2,0xffffff,0,0,0,k.root);m.material.transparent=true;m.material.opacity=.35;smoke.push(m)}
    const cr=grp(k,9,0,4);Bx(cr)(1.6,1,1.6,0x2a2a32,0,.5,0);Bx(cr)(.4,3,.4,0x3a3a42,0,2.4,0);const arm=new THREE.Group();arm.position.y=3.8;cr.add(arm);Bx(arm)(7,.25,.25,0x3a3a42,-3,0,0,{ns:true});Bx(arm)(.5,.5,.8,0x14141a,-6.4,-.3,0,{ns:true});
    for(const dz of[-.3,.3])B(10,.06,.06,0x8a8a94,-2,.05,5+dz,{ns:true});const dolly=grp(k,-4,0,5);Bx(dolly)(1,.5,1,0x2a2a32,0,.4,0);Bx(dolly)(.5,.5,.8,0x14141a,0,1.2,0,{ns:true});
    k.npc(-9,4,face(-9,4,0,-3),'wave',true,42,GKOUT(0x14141a,0x14141a,{cap:0xff6ab0}));for(let i=0;i<3;i++){B(.9,.6,.08,0x14141a,-11+i*1,1.4,6,{ns:true});G(.8,.5,.02,0xff9ad8,-11+i*1,1.4,5.95,k.root)}
    k.sign('MV SHOOT · "SUGAR RUSH"',0,8.6,zb+.2,10,.9,'#fff','#ff6ab0',36);
    k.ticks.push((T)=>{plat.rotation.y=T*.4;shapes.forEach((s,i)=>{s.rotation.y=T*.6+i;s.position.y=2.4+Math.sin(T+i)*.4});ring.rotation.z=T*.3;ring.material.color.setHSL((T*.15)%1,.8,.7);smoke.forEach((s,i)=>{const u=((T*.15+i/14)%1),a=i*2.39;s.position.set(Math.cos(a)*(3+u*4),.3+u*.8,-3+Math.sin(a)*(3+u*3));s.scale.setScalar(.6+u*1.4)});cr.rotation.y=Math.sin(T*.3)*.5;dolly.position.x=-4+Math.sin(T*.5)*3});
    GFIN(k);
  })();

  /* 🌊 응원봉 바다: 팬마다 하나씩, 그리고 양옆 2~4층 난간에도. 한 색이 무대에서부터 퍼져 나가고 밝기가 물결친다 */
  const lightSea=(k,fans)=>{
    const pts=fans.map((p,i)=>({x:p.x+.3,y:1.85,z:p.z,ph:p.x*.35+i*.07}));
    const up=[];for(const d of[-1,1])for(let f=0;f<3;f++){const y=4.6+f*3.1;k.B(1.7,.35,34,0x14141c,d*29,y,2,{ns:true});
      for(let i=0;i<34;i++){const z=-13.6+i*.95,x=d*(28.7+(i%2)*.4),top=y+.18;up.push({x,y:top,z,yaw:-d*PI/2,top:[0x14141a,0xf4f4f6,0xff6ab0][(i+f)%3],bottom:0x14141a,ph:i*.5+f*2});pts.push({x:x-d*.3,y:top+1.85,z,ph:i*.5+f*2})}}
    PEOPLE(k,up,{anim:'cheer'});
    const N=pts.length,rod=new THREE.CylinderGeometry(.07,.05,.72,8);rod.translate(0,.36,0);
    const mk=(g,m)=>{const im=new THREE.InstancedMesh(g,m,N);im.frustumCulled=false;k.root.add(im);return im};
    const sticks=mk(rod,new THREE.MeshBasicMaterial({color:0xffffff})),halo=mk(new THREE.SphereGeometry(.27,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));
    const HUES=[.92,.55,.13,.76],o=new THREE.Object3D(),col=new THREE.Color();
    return T=>{const step=Math.floor(T/6),front=(T%6)*16;
      pts.forEach((p,i)=>{const dist=Math.hypot(p.x*.8,p.z+16),h=HUES[(dist<front?step:step+3)%4],wave=Math.max(0,Math.sin(dist*.42-T*4.2)),sw=Math.sin(T*2.6+p.ph*.25)*.42;
        o.position.set(p.x,p.y,p.z);o.rotation.set(0,0,sw);o.scale.setScalar(1);o.updateMatrix();sticks.setMatrixAt(i,o.matrix);
        o.position.set(p.x-Math.sin(sw)*.58,p.y+Math.cos(sw)*.58,p.z);o.rotation.set(0,0,0);o.scale.setScalar(.75+wave*.6);o.updateMatrix();halo.setMatrixAt(i,o.matrix);
        col.setHSL(h,.95,.45+wave*.3);sticks.setColorAt(i,col);halo.setColorAt(i,col)});
      for(const m of[sticks,halo]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}}};
  /* ✨ 무대 장식: 통로 가장자리 LED, 움직이는 무대의 네온 테, 무대 위에서 뻗는 레이저 */
  const stageDeco=(k,cart)=>{
    const lit=[];for(const d of[-1,1])for(let i=0;i<26;i++){const m=G(.14,.14,.7,0xffffff,d*1.52,1.62,-11.5+i,k.root);lit.push([m,i])}
    for(let i=0;i<24;i++){const m=G(1,.14,.14,0xffffff,-11.5+i,2.02,-9.48,k.root);lit.push([m,i])}
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.75,.09,8,40),new THREE.MeshBasicMaterial({color:0xffffff}));ring.rotation.x=PI/2;ring.position.y=.32;cart.add(ring);
    const laser=[];for(let i=0;i<10;i++){const d=i<5?-1:1,n=i%5,g=new THREE.CylinderGeometry(.05,.16,30,6,1,true);g.translate(0,15,0);
      const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:n%2?0x6ad8ff:0xff6ab0,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(d*(5+n*1.6),2.1,-17);k.root.add(m);laser.push([m,d,n])}
    k.ticks.push(T=>{lit.forEach(([m,i])=>m.material.color.setHSL((.9+Math.sin(T*.7)*.1+1)%1,.9,Math.sin(i*.6-T*6)>0?.75:.4));ring.material.color.setHSL((T*.12)%1,.9,.65);
      laser.forEach(([m,d,n])=>{m.rotation.z=-d*(.25+n*.17+Math.sin(T*.9+n)*.2);m.rotation.x=.18+Math.sin(T*.6+n*1.3)*.22})})};

  /* ===== 🌏 4~5단계: 월드투어 돔 공연 — 응원봉 바다가 한 색으로 물결친다, 이동 무대 ===== */
  (function(){
    const k=init(GK('idol_dome',60,42,26,0x0a0a14,0x05050c,0xff6ab0,'concrete',{pos:[30,17,30],look:[0,4,-4]},{hemi:.5,sun:.2},0x020208,{x:0,y:1.6,z:13,yaw:0}));const{B,M,zb}=k;k.o.wide=1;   // 돔 전체가 보이게 주인공 쪽으로 당기지 않는다
    k.ticks.push(()=>{if(scene.background.setHex)scene.background.setHex(0x020208);scene.fog.color.setHex(0x020208)});
    B(24,2,9,0x14141a,0,1,-14);B(30,16,1,0x0a0a10,0,10,-19);const led=[];for(let c=0;c<14;c++)for(let r=0;r<7;r++)led.push(G(2,2,.06,0xff6ab0,-13+c*2,3+r*2,-18.4,k.root));
    canvasPlane(22,3,1760,240,(c,w,h)=>{c.font='bold 170px sans-serif';c.textAlign='center';const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#ff6ab0');g.addColorStop(.5,'#fff');g.addColorStop(1,'#6ad8ff');c.fillStyle=g;c.fillText('WORLD TOUR · TOKYO DOME',w/2,180)},k.root,0,21.4,-18.3);
    members(k,-2.8,-12,2,'dance',1.4);
    B(3,1.6,26,0x14141a,0,.8,1);B(10,1.6,10,0x14141a,0,.8,16);const cart=grp(k,0,1.6,0);cart.name='cart';Bx(cart)(2.6,.3,2.6,0x3a2a5a,0,.15,0);const cm=[];for(let i=0;i<3;i++){const m=i===1,p=addNpc(k.o,0,0,0,{pose:'wave',male:m,age:22+i,body:'fit',grade:'S',look:Object.assign(faceTraits(m),{glasses:false,freckles:false,mole:null,mouthShape:'smile',eyeShape:'big',grade:'S'}),outfit:GKOUT([0xff6ab0,0x6ad8ff,0xd8b0ff][i],0x14141a,{skirt:!m,shoe:0xf4f4f6})});if(p&&p.g){cart.add(p.g);p.g.userData.ride=1;p.g.position.set(-.8+i*.8,.3,0)}cm.push(p)}
    const fans=[];for(let r=0;r<12;r++)for(let c=0;c<30;c++){const x=-28+c*1.95+(r%2)*.6,z=-8+r*2.4;if(Math.abs(x)<2.6)continue;if(z>10&&Math.abs(x)<6)continue;fans.push({x,z,yaw:face(x,z,0,-12),top:[0x14141a,0xf4f4f6,0xff6ab0][(c+r)%3],bottom:0x14141a,ph:x*.2+z*.1})}PEOPLE(k,fans,{anim:'cheer'});
    const sea=lightSea(k,fans);stageDeco(k,cart);
    const balloons=[];for(let i=0;i<40;i++){const m=M(new THREE.SphereGeometry(.45,8,6),[0xff6ab0,0xffffff,0x6ad8ff][i%3],-20+RND()*40,26,-12+RND()*26);m.userData.sp=.5+RND();balloons.push(m)}
    const fw=[];for(let b=0;b<4;b++){const cx=-18+b*12,cy=20;for(let i=0;i<18;i++){const a=RND()*PI*2,e=Math.acos(2*RND()-1);fw.push([G(.3,.3,.3,[0xff6ab0,0xffffff,0x6ad8ff,0xffd23f][i%4],cx,cy,-17,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    const bm=[];for(let i=0;i<12;i++)bm.push(GBEAM(k,-22+i*4,25,-10,[0xff6ab0,0x6ad8ff,0xffffff][i%3],24,2.2));
    k.ticks.push((T)=>{led.forEach((m,i)=>{const dx=Math.floor(i/7)-6.5,dy=i%7-3,r=Math.hypot(dx,dy*1.5),v=Math.max(0,Math.sin(r*.95-T*3.2));m.material.color.setHSL((.84+r*.018+Math.sin(T*.4)*.08+1)%1,.85,.12+v*v*.46)});
      sea(T);
      cart.position.z=1+Math.sin(T*.25)*8;balloons.forEach(m=>{m.position.y-=.02*m.userData.sp;if(m.position.y<1)m.position.y=26});
      fw.forEach(([m,cx,cy,d,b])=>{const v=(((T+b*.9)%3.6)/3.6),w=Math.min(1,v/.7);m.visible=v<.85;m.position.set(cx+d[0]*5*w,cy+d[1]*5*w-w*w*2.5,-17+d[2]*5*w)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.5;b.rotation.x=Math.cos(T*.5+i)*.3})});
    GFIN(k);
  })();

  /* ===== 🇺🇳 5단계 전용: 유엔 총회 연설 — 초록 대리석 벽, 각국 대표단 앞에서 ===== */
  (function(){
    const k=init(GK('idol_un',40,28,16,0x4a3a2a,0x2a5a4a,0xd8b84a,'carpet',{pos:[21,11,20],look:[0,4,-6]},{hemi:.9,sun:.4},0x1a2a24,{x:0,y:1.6,z:-7.3,yaw:0}));const{B,M,zb}=k;// 주인공은 연설대 뒤
    B(24,14,.6,0x2a6a5a,0,7,zb+.4);B(24.4,.4,.8,0xd8b84a,0,14,zb+.4);canvasPlane(5,5,500,500,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.strokeStyle='#e8d890';c.lineWidth=10;c.beginPath();c.arc(w/2,h/2,200,0,PI*2);c.stroke();for(let i=0;i<4;i++){c.beginPath();c.arc(w/2,h/2,50+i*45,0,PI*2);c.stroke()}for(let i=0;i<8;i++){c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+Math.cos(i*PI/4)*200,h/2+Math.sin(i*PI/4)*200);c.stroke()}},k.root,0,9.4,zb+.72);
    B(8,1.6,3,0x5a3a22,0,.8,-8);B(3,1.8,1,0x2a5a4a,0,1.5,-6.4);k.M(new THREE.CylinderGeometry(.6,.6,.08,16),0xd8b84a,0,2.1,-5.88).rotation.x=PI/2;
    for(let i=0;i<5;i++)if(i!==2)lift(k.npc([-3.3,-2.2,0,2.2,3.3][i],-7,0,'idle',i%2===0,26+i,SUIT([0x14141a,0x2a2a3a,0x3a3a4a][i%3],STAGE[i])),1.6);
    B(10,.06,1.2,0xd8b84a,0,1.62,-7.4,{ns:true});
    const tiers=[];for(let r=0;r<6;r++){const y=r*.5;B(36,y+.1,1.6,0x5a3a22,0,y/2,-1+r*2,{ns:true});for(let c=0;c<20;c++){const x=-17+c*1.8;tiers.push({x,y,z:-1+r*2,yaw:PI,top:[0x14141a,0x2a2a3a,0xf4f4f6,0x3a3a4a][(c+r)%4],bottom:0x14141a,ph:c+r})}}PEOPLE(k,tiers,{anim:'sit'});
    for(const p of tiers){B(.56,.1,.5,0x8a2a2a,p.x,p.y+.4,p.z+.03,{ns:true});B(.56,.7,.08,0x8a2a2a,p.x,p.y+.8,p.z+.24,{ns:true});B(.4,.36,.36,0x2a1a10,p.x,p.y+.18,p.z+.06,{ns:true})}   // 의자(대표들은 -z 를 본다)
    for(let r=0;r<6;r++){const y=r*.5,z=-1+r*2;B(36,.08,.42,0x8a5a32,0,y+.9,z-.56,{ns:true});B(36,.86,.05,0x4a2a18,0,y+.47,z-.75,{ns:true})}
    for(let i=0;i<10;i++){const x=-18+i*4;B(.06,3,.06,0xcfcfd4,x,1.5,-12,{ns:true});G(.9,.6,.04,PAL[i%8],x+.5,2.6,-12,k.root)}
    B(8,4.5,.3,0x0a0a12,-14,6,-10,{ns:true});canvasPlane(7.6,4.2,760,420,(c,w,h)=>{c.fillStyle='#0a1a2e';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 48px sans-serif';c.textAlign='center';c.fillText('UN GENERAL ASSEMBLY',w/2,90);c.fillStyle='#ffe27a';c.font='bold 40px sans-serif';c.fillText('Youth & Future · Special Address',w/2,170);c.fillStyle='#cfe8f0';c.font='34px sans-serif';c.fillText('"Speak yourself"',w/2,280)},k.root,-14,6,-9.84);
    const flash=[];for(let i=0;i<8;i++){const x=-10+i*2.8;k.npc(x,12,PI,'film',i%2===0,30+i*3,GKOUT(0x2a2a32,0x2a2a32));flash.push(G(.22,.22,.22,0xffffff,x,2.1,11.6,k.root))}
    k.lamp(0,10,-6,0xfff0d8,1.2,30);
    k.ticks.push((T)=>flash.forEach((f,i)=>f.visible=Math.sin(T*7+i*2.3)>.88));
    GFIN(k);
  })();

  /* ===== 🎂 5단계 전용: 데뷔 10주년 콘서트 — 팬들이 카드로 만든 '10', 멤버들의 인사 ===== */
  (function(){
    const k=init(GK('idol_10th',50,36,22,0x0a0a14,0x05050c,0xffd23f,'concrete',{pos:[2,26,24],look:[0,2,-5]},{hemi:.5,sun:.2},0x020208,{x:0,y:2,z:-8.9,yaw:0}));const{B,M,zb}=k;// 주인공은 무대 위
    B(22,2,8,0x14141a,0,1,-12);B(26,12,.6,0x0a0a10,0,8,-16);canvasPlane(24,10,1440,600,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,40,w/2,h/2,w/2);g.addColorStop(0,'#5a3a10');g.addColorStop(1,'#08060a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 300px sans-serif';c.textAlign='center';c.fillText('10',w/2,330);c.fillStyle='#fff';c.font='bold 80px sans-serif';c.fillText('THANK YOU FOR 10 YEARS',w/2,470);c.font='50px sans-serif';c.fillText('2016 — 2026',w/2,550)},k.root,0,8,-15.6);
    const ms=members(k,-2.8,-11,2,'wave',1.4);
    const cake=grp(k,4.6,2,-10);for(let i=0;i<3;i++)Bx(cake)(1.6-i*.4,.5,1.6-i*.4,[0xf4f4f6,0xff6ab0,0xf4f4f6][i],0,.25+i*.5,0);for(let i=0;i<10;i++)glow(.05,.22,.05,0xffd23f,4.6-.45+i*.1,3.75,-10,k.root);
    const grid=[];const C=26,R=10;const ten=(c,r)=>{const x=c-3,y=r;const one=(x>=3&&x<=4)&&y>=0&&y<10;const zero=(x>=8&&x<=15)&&y>=0&&y<10&&!((x>=10&&x<=13)&&(y>=2&&y<=7));return one||zero};
    for(let r=0;r<R;r++)for(let c=0;c<C;c++){const x=-24+c*1.85,z=-6+r*2.1;grid.push({x,z,yaw:PI,top:ten(c,R-1-r)?0xffd23f:0x2a2a3a,bottom:0x14141a,ph:c*.2+r})}PEOPLE(k,grid,{anim:'still'});
    k.sign('♥ 10년 동안 고마워 · 앞으로도 함께 ♥',0,1.05,-7.95,18,1.6,'#4a3008','#ffe27a',96);   // 객석을 가리지 않게 무대 앞면에
    const planes=[];for(let i=0;i<30;i++)planes.push(G(.3,.04,.5,0xffffff,0,0,0,k.root));
    const bm=[];for(let i=0;i<10;i++)bm.push(GBEAM(k,-18+i*4,21,-8,[0xffd23f,0xffffff][i%2],20,2));
    k.ticks.push((T)=>{planes.forEach((p,i)=>{const u=((T*.2+i/30)%1),a=i*2.39;p.position.set(Math.cos(a)*u*18,2.6+Math.sin(u*PI)*8,14-u*24+Math.sin(a)*2);p.rotation.set(-.3,a,Math.sin(T+i)*.3)});bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.5+i)*.4)});
    GFIN(k);
  })();
})();
