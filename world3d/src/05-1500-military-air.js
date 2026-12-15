/* ===== 전투기 조종사 4·5단계 장면 =====
 *  4단계: 교관이 되어 후배 조종사를 가르친다
 *  4~5단계: 미사일로 적 전투기를 격추한다
 *  5단계: 비행단장 취임 축하(공군 기지) · 적 기지 폭격 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op});
  const FS=(c,cap)=>GKOUT(c||0x5a6a4a,0x4a5a3a,{jacket:c||0x5a6a4a,cap:cap||null,tie:0xe8c82a});
  const mkSky=(env,stops,extra)=>{const m=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);if(extra)extra(c,w,h)},env,0,60,-110);m.material.fog=false;return m};
  const missile=(parent)=>{const m=grp(parent,0,0,0);m.rotation.order='YXZ';const c1=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1.8,6),new THREE.MeshLambertMaterial({color:0xf0f2f6}));c1.rotation.x=PI/2;m.add(c1);const c2=new THREE.Mesh(new THREE.ConeGeometry(.13,.55,6),new THREE.MeshLambertMaterial({color:0xd8283a}));c2.rotation.x=PI/2;c2.position.z=1.15;m.add(c2);for(const r of[0,PI/2]){const f=new THREE.Mesh(new THREE.BoxGeometry(.9,.03,.3),new THREE.MeshLambertMaterial({color:0x4a4e58}));f.position.z=-.7;f.rotation.z=r;m.add(f)}const fl=new THREE.Mesh(new THREE.ConeGeometry(.15,1.6,6),MB(0xffa83a,.9));fl.rotation.x=-PI/2;fl.position.z=-1.6;m.add(fl);m.visible=false;return m};
  const aim=(m,from,to)=>{const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z;m.rotation.y=Math.atan2(dx,dz);m.rotation.x=-Math.atan2(dy,Math.hypot(dx,dz))};
  const lerp3=(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,z:a.z+(b.z-a.z)*k});
  const FIRE=(parent,n)=>{const f=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),MB([0xfff0b0,0xffa83a,0xff5a1a,0x8a2a0a][i%4],.95));m.visible=false;parent.add(m);f.push(m)}return f};
  const DEB=(parent,n,c)=>{const d=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.3+(i%3)*.15,.25,.3),new THREE.MeshLambertMaterial({color:c||0x2a2a30}));m.visible=false;m.userData.v=[Math.cos(i*2.4)*(3+i%4),2+(i%5)*1.2,Math.sin(i*1.9)*(3+i%3)];parent.add(m);d.push(m)}return d};

  /* ================= 🎯 4~5단계: 미사일로 적 전투기 격추 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const env=grp(root,0,3,0),eb=Bx(env);
    mkSky(env,[[0,'#06185a'],[.5,'#2a6ad0'],[.85,'#8ac8f4'],[1,'#f4f0e0']],(c,w,h)=>{const sg=c.createRadialGradient(w*.2,h*.38,4,w*.2,h*.38,160);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)});
    const cl=[];for(let i=0;i<34;i++)cl.push(eb(10+(i%4)*4,1.4+(i%3),8+(i%3)*4,0xffffff,-70+(i*29)%140,-15-(i%4)*.9,-80+(i*17)%100,{ns:true}));
    const lead=grp(root,0,3,0);const L=sharpJet(lead,0x7c848e);L.g.rotation.y=PI/2;
    const fw=grp(root,-11,4,4);const F=sharpJet(fw,0x5c646e);F.g.rotation.y=PI/2;
    const en=grp(root,0,0,0);const E=sharpJet(en,0x5a2228);E.g.rotation.y=PI/2;E.g.scale.setScalar(.95);
    const ret=canvasPlane(5,5,200,200,(c,w,h)=>{c.strokeStyle='#ff3a2a';c.lineWidth=7;c.strokeRect(24,24,w-48,h-48);for(const [x,y] of[[w/2,10],[w/2,h-10],[10,h/2],[w-10,h/2]]){c.beginPath();c.moveTo(w/2,h/2);c.lineTo(x,y);c.stroke()}c.fillStyle='#ff3a2a';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('LOCK',w/2,h-34)},root,0,0,0);ret.visible=false;
    const ms=missile(root),trail=[];for(let i=0;i<18;i++)trail.push(G(.35,.35,.35,0xf4f4f4,0,0,0,root));
    const fx=grp(root,0,0,0),fire=FIRE(fx,6),deb=DEB(fx,18),wreck=DEB(root,5,0x3a2a2a);
    const hud=canvasPlane(7,.8,700,80,(c,w,h)=>{c.fillStyle='rgba(10,20,50,.78)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('교전 · 적 전투기 포착 · 미사일 발사 준비',w/2,h/2+2)},root,-5,8.4,-6);
    const kill=canvasPlane(9,1.4,900,140,(c,w,h)=>{c.fillStyle='rgba(120,20,20,.85)';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('적 전투기 격추 성공!',w/2,h/2+4)},root,-3,8.6,-8);kill.visible=false;
    const EP=(p)=>{const q=Math.min(p,5);return {x:22-q*3.2,y:5-q*.2+Math.sin(p*1.4)*.3,z:-30-q*.8}};
    const START={x:1.6,y:2.4,z:-3},HIT=EP(5);
    box(.8,.12,.9,0x2a2f3a,0,3.14,-1.2,root);box(.8,.7,.12,0x2a2f3a,0,3.55,-0.7,root);   // 조종석(앉는 면 3.2)
    const o=regScene('jet_dogfight_kill',{root,cx,spots:{stand:{x:0,y:3,z:-.5,yaw:PI},sit:{x:0,y:0,h:3.2,z:-1.2,yaw:PI}},cam:{pos:[3,5.2,12.5],look:[.2,3.9,-14]},env:{hemi:1.15,sun:1.2},bg:0x2a6ad0});
    ticks.push((T)=>{
      env.rotation.z=Math.sin(T*.3)*.1;cl.forEach(m=>{m.position.z+=.6;if(m.position.z>9)m.position.z=-95});L.eng.scale.setScalar(.8+Math.abs(Math.sin(T*22))*.5);F.eng.scale.setScalar(.8+Math.abs(Math.sin(T*20))*.5);fw.position.y=4+Math.sin(T*1.1)*.25;
      const p=T%13;const e=EP(p);
      en.visible=p<5||p>=12;ret.visible=p>2.4&&p<5&&Math.sin(T*10)>-.3;
      if(p<5||p>=12){const pe=p>=12?EP(0):e;en.position.set(pe.x,pe.y,pe.z);en.rotation.y=.35;en.rotation.z=Math.sin(p*1.2)*.25;E.eng.scale.setScalar(.8+Math.abs(Math.sin(T*18))*.5);ret.position.set(pe.x,pe.y,pe.z+.5)}
      /* 미사일 */
      const k=(p-3.5)/1.5;ms.visible=p>3.5&&p<5;
      if(ms.visible){const pos=lerp3(START,HIT,k);ms.position.set(pos.x,pos.y,pos.z);aim(ms,START,HIT)}
      trail.forEach((t,i)=>{const kk=k-i*.05;const on=p>3.5&&p<6.4&&kk>0;t.visible=on;if(on){const kk2=Math.min(1,kk),pos=lerp3(START,HIT,kk2);t.position.set(pos.x,pos.y,pos.z+Math.random()*.05);const f=p<5?1:Math.max(0,1-(p-5)/1.4);t.scale.setScalar((.5+i*.07)*f+.01)}});
      /* 폭발 */
      const t=p-5;fx.position.set(HIT.x,HIT.y,HIT.z);
      fire.forEach((m,i)=>{const on=t>0&&t<1.8;m.visible=on;if(on){const s=Math.sin(Math.min(t/1.3,1)*PI/2)*(2.6-i*.3)*(1-Math.max(0,t-1.1)/1.2);m.scale.setScalar(Math.max(.01,s));m.position.set(Math.sin(i*2)*.5,Math.cos(i*3)*.4,0)}});
      deb.forEach((m,i)=>{const on=t>0&&t<3.5;m.visible=on;if(on){const v=m.userData.v;m.position.set(v[0]*t,v[1]*t-2.6*t*t,v[2]*t);m.rotation.set(t*4+i,t*3,t*2)}});
      wreck.forEach((m,i)=>{const on=t>.2&&t<4.5;m.visible=on;if(on){const u=t-.2;m.position.set(HIT.x+(i-2)*.6-u*.5,HIT.y-u*u*2.4,HIT.z-u*.6);m.rotation.set(u*5+i,u*4,u*3)}});
      hud.visible=p<5;kill.visible=p>5.3&&p<10.5;kill.scale.setScalar(1+Math.sin(T*8)*.03);
    });
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();

  /* ================= 💥 5단계: 적 기지 폭격 ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const env=grp(root,0,3,0);mkSky(env,[[0,'#2a3a6a'],[.5,'#c8885a'],[.82,'#f0c890'],[1,'#e8d8b8']],(c,w,h)=>{const sg=c.createRadialGradient(w*.7,h*.78,4,w*.7,h*.78,170);sg.addColorStop(0,'rgba(255,230,170,.95)');sg.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)});
    const gy=-8;B(500,.6,500,0xb89a6a,0,gy-.3,-100,{ns:true});B(500,.6,500,0xa88a5a,0,gy-.35,-100,{ns:true});
    const run=B(13,.1,600,0x3a3a42,-6,gy+.05,-150,{ns:true});const dashes=[];for(let i=0;i<30;i++)dashes.push(G(.5,.05,3,0xf4f4ee,-6,gy+.12,0,root));
    const lead=grp(root,0,3,0);const L=sharpJet(lead,0x7c848e);L.g.rotation.y=PI/2;
    const fw=grp(root,-14,3.6,-6);const F=sharpJet(fw,0x5c646e);F.g.rotation.y=PI/2;const fw2=grp(root,14,3.6,-9);const F2=sharpJet(fw2,0x5c646e);F2.g.rotation.y=PI/2;
    const PER=120,SP=8,LAUNCH=-35,HITZ=-24;
    const STR=[];const mkStruct=(type,x,i)=>{const g=grp(root,x,gy,0),b=Bx(g),tg=(i%2===0);
      if(type==='hangar'){b(8,3.6,10,0x7a7a82,0,1.8,0);b(8.4,.5,10.4,0x5a5a62,0,3.8,0);b(5,2.8,.2,0x2a2a30,0,1.4,5.1)}
      else if(type==='tank'){const c=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,4,14),new THREE.MeshLambertMaterial({color:0xe8e8ee}));c.position.y=2;g.add(c);const c2=new THREE.Mesh(new THREE.CylinderGeometry(2.62,2.62,.8,14),new THREE.MeshLambertMaterial({color:0xd8283a}));c2.position.y=2.6;g.add(c2)}
      else if(type==='radar'){b(.8,5,.8,0x4a4a52,0,2.5,0);const d=new THREE.Mesh(new THREE.SphereGeometry(2,12,8,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0xcfd4dc}));d.position.y=5.4;d.rotation.x=-.9;g.add(d);g.userData.dish=d;b(5,.6,5,0x3a3a42,0,.3,0)}
      else{b(5,1.6,3.4,0x4a5a3a,0,.8,0);b(.5,.5,3,0x2a2a30,-1,2,0).rotation.z=.6;b(.5,.5,3,0x2a2a30,1,2,0).rotation.z=-.6;b(5.6,.3,4,0x3a3a32,0,.15,0)}
      const rub=Bx(g);const rubble=grp(g,0,0,0);const rb=Bx(rubble);rb(5,.8,5,0x2a2a2a,0,.4,0);rb(2,1.4,2,0x1a1a1a,1,.9,-1);rb(1.6,1,1.8,0x3a2a22,-1.4,.7,.8);rubble.visible=false;
      const body=[...g.children].filter(c=>c!==rubble);
      const fxg=grp(g,0,0,0);const fire=FIRE(fxg,6),deb=DEB(fxg,12),smoke=[];for(let s=0;s<8;s++){const m=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),MB(0x2a2a2e,.8));m.visible=false;fxg.add(m);smoke.push(m)}
      return {g,x,tg,body,rubble,fire,deb,smoke,i,fxg,dish:g.userData.dish}};
    const types=['hangar','tank','radar','sam','hangar','tank','sam','radar','tank','hangar','sam','radar'];
    types.forEach((t,i)=>STR.push(mkStruct(t,[10,-18,22,-2+(i%2?12:-24),-20,14,24,-26,20,-14,12,-22][i]*(i%3?1:1),i)));
    const ms=missile(root),mt=[];for(let i=0;i<14;i++)mt.push(G(.4,.4,.4,0xf4f4f4,0,0,0,root));
    const aa=[];for(let i=0;i<24;i++)aa.push(G(.14,1.4,.14,0xffe27a,0,0,0,root));
    const mfrom={x:0,y:2.4,z:-3};
    const hud=canvasPlane(7.6,.8,760,80,(c,w,h)=>{c.fillStyle='rgba(60,10,10,.8)';c.fillRect(0,0,w,h);c.fillStyle='#ffd27a';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('적 기지 폭격 · 목표 파괴 진행 중',w/2,h/2+2)},root,-5,8.4,-6);
    box(.8,.12,.9,0x2a2f3a,0,3.14,-1.2,root);box(.8,.7,.12,0x2a2f3a,0,3.55,-0.7,root);   // 조종석(앉는 면 3.2)
    const o=regScene('jet_base_strike',{root,cx,spots:{stand:{x:0,y:3,z:-.5,yaw:PI},sit:{x:0,y:0,h:3.2,z:-1.2,yaw:PI}},cam:{pos:[4,8.6,15],look:[-1,.2,-24]},env:{hemi:1.1,sun:1.1},bg:0xc8885a});
    ticks.push((T)=>{
      env.rotation.z=Math.sin(T*.35)*.08;L.eng.scale.setScalar(.8+Math.abs(Math.sin(T*22))*.5);F.eng.scale.setScalar(.8+Math.abs(Math.sin(T*20))*.5);F2.eng.scale.setScalar(.8+Math.abs(Math.sin(T*19))*.5);fw.position.y=3.6+Math.sin(T*1.1)*.25;fw2.position.y=3.6+Math.sin(T*1.3+1)*.25;
      dashes.forEach((d,i)=>{d.position.z=(((i*20+T*SP*2.2)%190)+190)%190-170});
      let mis=null;
      STR.forEach((s,i)=>{const z=((i*(PER/12)+T*SP)%PER)-(PER-12);s.g.position.set(s.x,gy,z);s.g.scale.setScalar(1.4);
        const dest=s.tg&&z>=HITZ&&z<60,flying=s.tg&&z>=LAUNCH&&z<HITZ;
        if(!(s.tg&&z>=HITZ)){s.body.forEach(b=>b.visible=true);s.rubble.visible=false;s.fire.forEach(m=>m.visible=false);s.deb.forEach(m=>m.visible=false);s.smoke.forEach(m=>m.visible=false)}
        if(s.dish)s.dish.rotation.y=T*1.5;
        if(flying){const k=(z-LAUNCH)/(HITZ-LAUNCH);const tp={x:s.x,y:gy+1.8,z:z};const from={x:mfrom.x+(i%4<2?1:-1)*1.6,y:mfrom.y,z:mfrom.z};const pos=lerp3(from,tp,k);ms.visible=true;ms.position.set(pos.x,pos.y,pos.z);aim(ms,from,tp);mis={from,tp,k};}
        if(dest){const t=(z-HITZ)/SP;s.body.forEach(b=>b.visible=t<.15);s.rubble.visible=t>=.1;
          s.fire.forEach((m,j)=>{const on=t<2.2;m.visible=on;if(on){const sc=Math.sin(Math.min(t/1.2,1)*PI/2)*(3.2-j*.35)*(1-Math.max(0,t-1.4)/.9);m.scale.setScalar(Math.max(.01,sc));m.position.set(Math.sin(j*2)*1.2,1.6+Math.abs(Math.cos(j*3))*1.6,Math.cos(j)*1)}});
          s.deb.forEach((m,j)=>{const on=t<3;m.visible=on;if(on){const v=m.userData.v;m.position.set(v[0]*t,1.4+v[1]*t*1.5-2.4*t*t,v[2]*t);m.rotation.set(t*4+j,t*3,0)}});
          s.smoke.forEach((m,j)=>{const on=t>.3;m.visible=on;if(on){const u=Math.min(1,(t-.3)/4.5);m.position.set(Math.sin(j*1.7)*.7+u*1.5,2+u*14+j*1.3,Math.cos(j*2.1)*.7);m.scale.setScalar(1+u*2.2+j*.12);m.material.opacity=.75*(1-u*.5)}})}
      });
      if(!mis)ms.visible=false;
      mt.forEach((m,i)=>{const kk=mis?mis.k-i*.04:-1,on=mis&&kk>0;m.visible=!!on;if(on){const p=lerp3(mis.from,mis.tp,kk);m.position.set(p.x,p.y,p.z);m.scale.setScalar(.5+i*.04)}});
      aa.forEach((a,i)=>{const s=STR[i%STR.length];const u=((T*1.8+i*.37)%1);const sz=s.g.position.z;a.visible=sz>-90&&sz<-8;a.position.set(s.x+Math.sin(i*5)*3,gy+2+u*12,sz+3);a.scale.y=.6+u});
    });
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();

  /* ================= 🎖️ 5단계: 비행단장 취임 축하 (공군 기지) ================= */
  (function(){
    const k=GK('jet_wing_cmd',48,28,16,0x8a8a86,0xa8d0f0,0x6a7a8a,'concrete',{pos:[20,10,24],look:[0,3.4,-7]},{hemi:.95,sun:1},0xa8d0f0,{x:0,y:1.02,z:-1,yaw:0});const{B,M,zb}=k;k.ticks=[];
    {const n0=k.npc;k.npc=(x,z,yaw,pose,male,age,outfit)=>{const q=n0(x,z,yaw,pose==='cheers'?'wave':pose,male,age,outfit);if(Math.abs(x)<6.8&&z>-3.4&&z<2.4)q.g.position.y=1.02;return q}}   // 단상 윗면 높이 1.02 에 사람을 세운다(앉는 자세는 서서 환호로)
    B(34,6,5,0x6a7a6a,0,3,-12.4);for(let i=0;i<7;i++)B(3.4,3.4,.2,0x2a2a30,-12+i*4,1.7,-9.8);B(34,.8,5.4,0x4a5a4a,0,6.4,-12.4);k.sign('제○○전투비행단',0,8,-9.8,13,1.2,'#fff','#2a3a5a',40);
    const park=[];for(let i=0;i<4;i++){const j=sharpJet(k.root,[0x7c848e,0x6c747e,0x7c848e,0x6c747e][i],-11+i*7.4,.7,-5.5);j.g.rotation.y=-PI/2;j.g.scale.setScalar(1.3);park.push(j)}
    B(14,.9,6,0x6a1a2a,0,.45,-.5);B(14.2,.14,6.2,0xd8b84a,0,.95,-.5,{ns:true});B(1.8,1.5,1,0x4a4a52,-4,1.65,-2.2);k.sign('비행단장 취임',-4,1.7,-1.68,1.4,.6,'#ffe27a','#2a3a5a',22);
    B(4,.06,18,0x8a1a2a,0,.04,10,{ns:true});
    k.npc(0,-2.4,0,'wave',true,58,GKOUT(0xe8e8ee,0x2a3a5a,{jacket:0x2a3a5a,cap:0x2a3a5a,tie:0xe8c82a}));
    k.npc(3.2,-1.6,-.4,'wave',true,54,GKOUT(0xe8e8ee,0x2a3a5a,{jacket:0x2a3a5a,cap:0x2a3a5a,tie:0xe8c82a}));k.npc(-3.2,-1.6,.4,'cheers',false,40,GKOUT(0xe8608a,0xe8608a,{skirt:true}));
    canvasPlane(2.6,1.7,260,170,(c,w,h)=>{c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,48,0,PI*2);c.fill();c.fillStyle='#cd2e3a';c.beginPath();c.arc(w/2,h/2,30,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(w/2,h/2,30,0,PI);c.fill()},k.root,3.2,3.4,-1.6);
    const FM=(x0,z0,cols,rows,gx,gz)=>PFORM(k,x0,z0,cols,rows,gx,gz,0x5a6a4a,0x5a6a4a,0x2a3a5a);
    FM(-8.4,3,4,8,1.2,1.5);FM(4.2,3,4,8,1.2,1.5);
    for(let i=0;i<5;i++)k.flag(-14+i*7,-5,['#fff','#2a4a9a','#c83a3a','#1a3a8a','#fff'][i],['#c83a3a','#f4e8a8','#fff','#d8b84a','#2a4a9a'][i],7);
    k.sign('비행단장 취임을 축하합니다',0,11,-2,16,1.1,'#ffe27a','#1a2a4a',44);
    const fly=[];for(let i=0;i<3;i++){const g=grp(k.root,0,13,0);const j=sharpJet(g,0x7c848e);fly.push({g,j,i});}
    const trails=[];for(let i=0;i<3;i++)for(let n=0;n<14;n++)trails.push(G(.5,.5,.5,[0xe8283a,0xf4f4f4,0x2a5ad8][i],0,0,0,k.root));
    const bl=[];for(let i=0;i<26;i++){const m=M(new THREE.SphereGeometry(.45,10,8),[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a][i%4],-14+Math.random()*28,Math.random()*10,3+Math.random()*10);m.userData.sp=.6+Math.random();bl.push(m)}
    GCONF(k,{x:0,z:5,w:20,d:14,h:13,n:180,pal:[0x2a4a9a,0xffd23f,0xffffff,0xe8403a]});k.lamp(0,12,0,0xfff8e8,.9,50);
    k.ticks.push((T)=>{fly.forEach(({g,i})=>{const u=((T*.12+i*.012)%1),x=-34+u*68,off=[[0,0],[-3,-3],[-3,3]][i];g.position.set(x+off[0],13+Math.sin(T*.5)*.3,-3+off[1]);});trails.forEach((t,idx)=>{const i=Math.floor(idx/14),n=idx%14,f=fly[i];t.position.set(f.g.position.x-4.6-n*.9,f.g.position.y,f.g.position.z);t.scale.setScalar(.4+n*.09);t.visible=Math.abs(f.g.position.x)<36});bl.forEach(m=>{m.position.y=(m.position.y+.014*m.userData.sp)%13});park.forEach((p,i)=>p.eng.visible=false)});
    GFIN(k);
  })();

  /* ================= 👨‍🏫 4단계: 교관이 되어 후배 조종사를 가르친다 ================= */
  (function(){
    const k=GK('jet_instructor',26,16,8,0x7a7a82,0xdfe3ea,0x2a3a5a,'concrete',{pos:[11,6.4,13.5],look:[0,2,-3]},{hemi:1,sun:.5},0xdde2ea,{x:0,y:0,z:-5,yaw:0});const{B,M,zb}=k;k.ticks=[];
    B(18,5.4,.2,0x0a1a2a,0,3.7,zb+.2,{ns:true});
    canvasPlane(17.4,5,1100,320,(c,w,h)=>{c.fillStyle='#0a1a2a';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,220,255,.35)';c.lineWidth=2;for(let i=0;i<14;i++){c.beginPath();c.moveTo(i*80,0);c.lineTo(i*80,h);c.stroke()}for(let j=0;j<5;j++){c.beginPath();c.moveTo(0,j*64);c.lineTo(w,j*64);c.stroke()}c.strokeStyle='#6aff8a';c.lineWidth=5;c.beginPath();c.moveTo(80,260);c.bezierCurveTo(300,40,520,300,760,100);c.stroke();c.strokeStyle='#ff6a5a';c.beginPath();c.moveTo(140,60);c.bezierCurveTo(380,260,560,20,900,200);c.stroke();c.fillStyle='#ffe27a';c.font="bold 46px 'Malgun Gothic',sans-serif";c.fillText('공중전 기동 · 고도 에너지 관리',60,300-250+34);c.font="28px 'Malgun Gothic',sans-serif";c.fillStyle='#cfe8f0';c.fillText('① 선회권 우위 확보   ② 속도 유지   ③ 미사일 사거리 진입',700,300)},k.root,0,3.7,zb+.32);
    const ic1=G(.5,.2,.9,0x6aff8a,0,0,zb+.4,k.root),ic2=G(.5,.2,.9,0xff6a5a,0,0,zb+.4,k.root);
    k.sign('전투기 교관 과정 · FIGHTER INSTRUCTOR',0,7.2,zb+.2,12,.9,'#fff','#1a2a4a',32);
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-5.4+c*3.6,z=-.6+r*2.6;k.desk(x,z,2.4,1,0x7a5a3a,false);B(.5,.3,.4,0xf4f4f0,x-.5,.94,z,{ns:true});k.chair(x,z+1.0,0x3a3a46);k.npc(x,z+1.0,PI,(r+c)%5===0?'wave':'study',(r+c)%3!==1,22+((r*4+c)*3)%8,GKOUT(0x5a6a4a,0x3a4a2a,{jacket:0x5a6a4a,tie:0xe8c82a}))}
    const jm=grp(k.root,7.6,2.4,-4.4);const jmj=sharpJet(jm,0x7c848e);jmj.g.scale.setScalar(.36);jmj.eng.visible=false;B(.8,2,.8,0x3a3a42,7.6,1,-4.4);B(2,.2,2,0x2a2a32,7.6,.1,-4.4);
    const sim=(x)=>{B(2.4,2,2.4,0x2a3040,x,1,-6.2);B(2,1.4,.12,0x15151c,x,1.4,-4.96,{ns:true});glow(1.8,1.1,.04,0x6ad8ff,x,1.4,-4.9,k.root)};sim(-10);sim(-7.4);
    k.npc(-3.4,-6.1,PI*.15,'wave',true,38,GKOUT(0x5a6a4a,0x3a4a2a,{jacket:0x5a6a4a,tie:0xe8c82a}));
    for(let i=0;i<6;i++)B(.5,.5,.5,0xe8e8ee,-12+i*.7,.25,-6.5,{ns:true});
    k.plant(12,4,2);k.lamp(0,7,0,0xfff8e8,1.1,34);
    k.ticks.push((T)=>{const u=(T*.18)%1;const bz=zb+.4;ic1.position.set(-7.4+u*14.8,2.2+Math.sin(u*PI*2)*1.2,bz);ic1.rotation.z=Math.cos(u*PI*2)*.5;const v=((T*.18+.3)%1);ic2.position.set(-6+v*14,3.2+Math.sin(v*PI*3)*1,bz);ic2.rotation.z=-Math.cos(v*PI*3)*.5;jm.rotation.y=T*.5});
    GFIN(k);
  })();
  try{PLACE_N.jet_dogfight_kill='적 전투기 격추';PLACE_N.jet_base_strike='적 기지 폭격';PLACE_N.jet_wing_cmd='비행단장 취임식';PLACE_N.jet_instructor='교관 강의'}catch(e){}
})();
