/* ===== 🤸 곡예사 2 · 3단계 전용 (신박하게) =====
 * acro_firemarket (2) 야시장 불 저글링 — 등불 걸린 노점 사이, 공중에 원을 그리며 도는 불 방망이, 입으로 뿜는 불꽃, 둘러선 구경꾼, 김 나는 꼬치
 * acro_gears      (3) 시계탑 톱니바퀴 무대 — 거대한 톱니바퀴들이 맞물려 돌고, 그 사이 그네를 타는 곡예사들, 흔들리는 추, 금빛 증기와 전구
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('acro-new scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const ACRO=(c)=>GKOUT(c,c,{jacket:c,shoe:0x14141a});

  /* ===================== 🔥 야시장 불 저글링 (2) ===================== */
  W(()=>{const k=init(GK('acro_firemarket',32,24,12,0x3a3430,0x0a0a1a,0x2a2420,'concrete',{pos:[2.6,2.2,2.9],look:[-.4,1.7,-.6],keep:1},{hemi:.45,sun:.08},0x05050e,{x:0,y:0,z:0,yaw:.4}));const{B,M}=k;
    OPEN(k,['#02020a','#0a0a24','#2a1430']);
    /* 노점 줄 (빨간 천막 · 등불 · 김 나는 꼬치) */
    const steam=[],lan=[];for(const s of[-1,1])for(let i=0;i<5;i++){const x=-10+i*5,z=s*6;B(3.6,1,1.6,0x6a4a2a,x,.5,z);B(4,.1,2.2,[0xc8283a,0xe8a020,0x3a6ae8][i%3],x,2.6,z);for(const dx of[-1.8,1.8])B(.08,2.6,.08,0x5a3a2a,x+dx,1.3,z-s*.9,{ns:true});
      for(let j=0;j<3;j++)lan.push(G(k,.3,.4,.3,[0xff5a3a,0xffb84a,0xff8a5a][j],x-1.2+j*1.2,2.3,z-s*1));for(let j=0;j<6;j++)B(.04,.04,.6,0x8a5a2a,x-1+j*.4,1.1,z,{ns:true});steam.push({x,z,ph:i/5+(s>0?.5:0),m:SPH(k,.25,0xffffff,x,1.4,z,0x404040,.35)})}
    k.sign('야시장 · 오늘 밤 불 쇼!',0,5,-8.6,8,.8,'#ffd23f','#2a0a0a',36);
    /* 등불 줄 (머리 위) */
    for(let i=0;i<26;i++)lan.push(G(k,.22,.3,.22,[0xff5a3a,0xffb84a][i%2],-13+i*1.04,4.4-Math.sin(i/25*PI)*.6,0));
    /* 공중에 원을 그리며 도는 불 방망이 3개 + 불꼬리 */
    const clubs=[];for(let i=0;i<3;i++){const g=new THREE.Group();k.root.add(g);Bx(g)(.06,.7,.06,0xf4f4f0,0,0,0);const f=[0,1].map(j=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.16-j*.06,.5-j*.15,8),new THREE.MeshBasicMaterial({color:[0xff6a1a,0xffd06a][j]}));m.position.y=.45;g.add(m);return m});clubs.push({g,f,ph:i/3})}
    const trail=[];for(let i=0;i<30;i++)trail.push({m:G(k,.1,.1,.1,0xffa02a,0,0,0),ph:i/30});
    /* 입으로 뿜는 불꽃 (동료 곡예사) */
    const blower=k.npc(-3.6,-1.4,.9,'idle',true,28,ACRO(0x14141a));const fb=[0,1,2].map(i=>SPH(k,.4-i*.1,[0xff4a0a,0xff8a1a,0xffd06a][i],-3,1.8,-1,[0xff3a0a,0xff6a1a,0xffb04a][i],.8));
    const fl=new THREE.PointLight(0xff8a2a,1.6,14);fl.position.set(0,2.6,0);k.root.add(fl);
    /* 둘러선 구경꾼 (환호) · 바닥 분필 원 */
    const ppl=[];for(let i=0;i<16;i++){const a=PI*.05+i*PI*.12;ppl.push({x:Math.cos(a)*4.4,z:Math.sin(a)*3.2+.4,yaw:Math.atan2(-Math.cos(a),-Math.sin(a)),top:[0xf4f4f0,0x3a4a6a,0xc87a4a,0xff8ab8,0x6ab8e8][i%5],bottom:0x2a2a38,ph:i})}PEOPLE(k,ppl,{anim:'cheer'});
    const ring=k.M(new THREE.TorusGeometry(2.4,.04,4,48),0xf4f4f0,0,.03,0,0x606060);ring.rotation.x=PI/2;
    k.ticks.push(T=>{clubs.forEach(o=>{const a=T*3+o.ph*PI*2;o.g.position.set(Math.cos(a)*.7,2.8+Math.sin(a)*1.1,-.2);o.g.rotation.z=T*8+o.ph*5;o.f.forEach((m,j)=>m.scale.set(1,.8+.3*Math.abs(Math.sin(T*12+j)),1))});
      trail.forEach(o=>{const a=T*3-o.ph*1.4;o.m.position.set(Math.cos(a)*.7,2.8+Math.sin(a)*1.1,-.2);o.m.scale.setScalar(1-o.ph);o.m.material.opacity=1-o.ph});
      const q=(T*.4)%1,on=q<.3;fb.forEach((b,i)=>{b.visible=on;const e=on?q/.3:0;b.position.set(-3+e*2.6*(1+i*.2),1.8+e*.4,-1+e*.8);b.scale.setScalar(.6+e*2*(1-i*.2));b.material.opacity=.8*(1-e)});fl.intensity=1.4+(on?1.4:0)+.3*Math.sin(T*9);
      steam.forEach(o=>{const p=(T*.4+o.ph)%1;o.m.position.set(o.x,1.3+p*1.4,o.z);o.m.material.opacity=.35*(1-p)});lan.forEach((l,i)=>l.position.y+=Math.sin(T*1.3+i)*.002)});GFIN(k)});

  /* ===================== ⚙️ 시계탑 톱니바퀴 무대 (3) ===================== */
  W(()=>{const k=init(GK('acro_gears',36,26,20,0x2a2018,0x140e0a,0x3a2a1a,'wood',{pos:[10,7,13],look:[-1,7,-4]},{hemi:.45,sun:.15},0x0a0806,{x:0,y:1.2,z:1.4,yaw:0}));const{B,M,zb}=k;
    B(36,.3,26,0x0a0806,0,20,0,{ns:true});
    /* 거대한 톱니바퀴들 (맞물려 회전) */
    const GEAR=(r,teeth,col)=>{const g=new THREE.Group();const disk=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.4,40),new THREE.MeshLambertMaterial({color:col,emissive:0x2a1800}));disk.rotation.x=PI/2;g.add(disk);
      for(let i=0;i<teeth;i++){const a=i/teeth*PI*2;const t=new THREE.Mesh(new THREE.BoxGeometry(r*.18,r*.22,.4),new THREE.MeshLambertMaterial({color:col,emissive:0x2a1800}));t.position.set(Math.cos(a)*(r+r*.08),Math.sin(a)*(r+r*.08),0);t.rotation.z=a;g.add(t)}
      const hub=new THREE.Mesh(new THREE.TorusGeometry(r*.55,r*.06,8,32),new THREE.MeshLambertMaterial({color:0x2a1a0a}));g.add(hub);for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(r*1.1,r*.08,.42),new THREE.MeshLambertMaterial({color:0x2a1a0a}));s.rotation.z=i*PI/6;g.add(s)}return g};
    const gears=[[0,11,-10,6,24,0xc8a050,1],[-9.4,6,-9,3.6,16,0xb8803a,-1.6],[8.6,15,-9.4,3.2,14,0xd8b060,-1.86],[9.8,4.6,-8.6,2.4,12,0xa8703a,2.5],[-8,15.6,-9.6,2.6,12,0xc89848,2.3]].map(([x,y,z,r,t,c,sp])=>{const g=GEAR(r,t,c);g.position.set(x,y,z);k.root.add(g);return{g,sp}});
    /* 시계 문자판 (가운데 큰 톱니 위) · 흔들리는 추 */
    const face=canvasPlane(7,7,280,280,(c,w,h)=>{c.fillStyle='rgba(244,232,200,.9)';c.beginPath();c.arc(140,140,130,0,PI*2);c.fill();c.strokeStyle='#3a2a1a';c.lineWidth=6;c.stroke();c.fillStyle='#3a2a1a';c.font="bold 26px Georgia,serif";c.textAlign='center';c.textBaseline='middle';['XII','III','VI','IX'].forEach((t,i)=>{const a=i*PI/2-PI/2;c.fillText(t,140+Math.cos(a)*100,140+Math.sin(a)*100)})},k.root,0,11,-9.6);
    const hands=[0,1].map(i=>{const h=B(.2,i?3.6:2.6,.1,0x2a1a0a,0,11,-9.5,{ns:true});return h});
    const pend=new THREE.Group();pend.position.set(0,5.4,-8.4);k.root.add(pend);Bx(pend)(.12,4,.12,0xc8a050,0,-2,0,{ns:true});const bob=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.2,24),new THREE.MeshLambertMaterial({color:0xd8b048,emissive:0x4a3000}));bob.rotation.x=PI/2;bob.position.y=-4.2;pend.add(bob);
    /* 톱니 사이 그네 (공중그네) 3개 + 곡예사 */
    const sw=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-6+i*6,16,-4);k.root.add(g);for(const dx of[-.5,.5])Bx(g)(.03,6,.03,0xd8c8a0,dx,-3,0,{ns:true});Bx(g)(1.2,.1,.2,0xc8283a,0,-6,0);
      const p=addNpc(k.o,0,0,0,{job:'곡예사',tint:true,pose:'wave',age:24+i*3,male:i!==1,outfit:ACRO([0xc8283a,0xd8b048,0x3a6ae8][i])});sw.push({g,p,ph:i*1.3})}
    /* 바닥 무대 · 증기 · 전구 줄 · 관객 */
    B(18,1.2,6,0x3a2a1a,0,.6,-2);G(k,18,.06,.1,0xffd88a,0,1.22,1);
    const steam=[];for(let i=0;i<14;i++)steam.push({m:SPH(k,.6,0xf4e8c8,0,0,0,0x4a3a20,.35),ph:i/14,x:[-9,9][i%2]});
    const bulbs=[];for(let i=0;i<30;i++)bulbs.push(G(k,.18,.18,.18,0xffd88a,-15+i*1.03,18.4-Math.sin(i/29*PI)*1.6,-6));
    const aud=[];for(let r=0;r<5;r++)for(let c=0;c<20;c++)aud.push({x:-14+c*1.5,z:5+r*1.6,yaw:PI,top:[0x3a2a1a,0x8a3a2a,0x2a3a4a,0xd8c8a0][(c+r)%4],bottom:0x1a1410,ph:c*.3});PEOPLE(k,aud,{anim:'cheer'});
    k.sign('시계탑 서커스 「멈추지 않는 시간」',0,19,-9.8,12,1,'#f4d88a','#140e0a',44);
    k.lamp(0,12,-4,0xffd8a0,1.4,30);
    k.ticks.push(T=>{gears.forEach(o=>o.g.rotation.z=T*.15*o.sp);hands[0].rotation.z=-T*.05;hands[1].rotation.z=-T*.6;pend.rotation.z=Math.sin(T*1.6)*.35;
      sw.forEach(o=>{const a=Math.sin(T*1.2+o.ph)*.6;o.g.rotation.x=a;const y=16-6*Math.cos(a)+.1,z=-4+6*Math.sin(a);o.p.g.position.set(k.o.cx+o.g.position.x,y-.1,z);o.p.g.rotation.x=a});
      steam.forEach(o=>{const q=(T*.2+o.ph)%1;o.m.position.set(o.x+Math.sin(q*5)*.6,1+q*10,-8);o.m.scale.setScalar(1+q*2);o.m.material.opacity=.35*(1-q)});bulbs.forEach((b,i)=>b.visible=Math.sin(T*2+i)>-.6)});GFIN(k)});
})();
