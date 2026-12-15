/* ===== 전투기 조종사 5단계: 수많은 적 전투기의 미사일을 피해 도망치는 탈출 비행 =====
 * 정면에서 내 전투기를 바라보는 구도 — 뒤에서 적기 11대가 추격하며 미사일·기관포를 쏘고, 나는 플레어를 뿌리고 배럴롤로 피한다. */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const MB=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op});
  const {root,cx}=newRoot(),ticks=[];
  const env=grp(root,0,3,0);
  const sky=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#12082e'],[.35,'#5a1e6a'],[.62,'#d8483a'],[.82,'#ff9a50'],[1,'#ffe0a0']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);const sg=c.createRadialGradient(w*.5,h*.86,4,w*.5,h*.86,190);sg.addColorStop(0,'rgba(255,240,190,1)');sg.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)},env,0,56,-112);sky.material.fog=false;
  const zp=(z0,T,sp,len)=>((z0-T*sp)%len+len)%len-(len-14);
  /* 협곡 바위 기둥 + 속도감 구름 줄무늬 */
  const spires=[];for(let i=0;i<20;i++){const h=12+(i*7)%16,x=(i%2?1:-1)*(11+((i*13)%11));const m=G(3+(i%3)*1.4,h,3+(i%4),i%3?0x2a1a2e:0x3a2236,x,-16+h/2-6,0,env);spires.push([m,i*11.3])}
  const streak=[];for(let i=0;i<46;i++)streak.push([G(.35,.25,6+(i%4)*3,0xffd8b0,((i*37)%44)-22,((i*17)%20)-9,0,env),i*7.7,((i*37)%44)-22]);
  /* 내 전투기: 기수가 카메라(+z)를 향한다 */
  const lead=grp(root,0,3,0);const L=sharpJet(lead,0x7c848e);L.g.rotation.y=-PI/2;L.eng.visible=false;
  /* 적기 11대 — 내 뒤(-z)에서 추격 */
  const EN=[];const eg=[[-3,1,-20],[4,-1,-24],[-9,3,-27],[9,2,-30],[-15,0,-34],[15,-1,-36],[0,5,-38],[-6,-3,-42],[7,4,-46],[-12,5,-52],[13,3,-58]];
  eg.forEach(([x,y,z],i)=>{const g=grp(env,x,y,z);const j=sharpJet(g,[0x4a1a22,0x2a2a32,0x5a2a1a][i%3]);j.g.rotation.y=-PI/2;j.g.scale.setScalar(.95);EN.push({g,x,y,z,i,j})});
  /* 미사일 8발(적기에서 발사) · 연기 꼬리 · 폭발 */
  const missile=()=>{const m=grp(env,0,0,0);m.rotation.order='YXZ';const c1=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,2,6),new THREE.MeshLambertMaterial({color:0xf0f2f6}));c1.rotation.x=PI/2;m.add(c1);const c2=new THREE.Mesh(new THREE.ConeGeometry(.14,.6,6),new THREE.MeshLambertMaterial({color:0xd8283a}));c2.rotation.x=PI/2;c2.position.z=1.3;m.add(c2);const fl=new THREE.Mesh(new THREE.ConeGeometry(.2,1.8,6),MB(0xffa83a,.9));fl.rotation.x=-PI/2;fl.position.z=-1.8;m.add(fl);return m};
  const MS=[];for(let i=0;i<8;i++){const m=missile();const tr=[];for(let j=0;j<12;j++)tr.push(G(.4,.4,.4,0xf4f0ea,0,0,0,env));const fx=grp(env,0,0,0);const fire=[];for(let j=0;j<4;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),MB([0xfff0b0,0xffa83a,0xff5a1a,0x8a2a0a][j],.95));s.visible=false;fx.add(s);fire.push(s)}MS.push({m,tr,fx,fire,i,kill:i%2===0,en:i%EN.length*1+i%3})}
  /* 기관포 예광탄 */
  const TR=[];for(let i=0;i<26;i++)TR.push([G(.12,.12,2.4,0xffe27a,0,0,0,env),i]);
  /* 플레어 */
  const FL=[];for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),MB(0xfff4c0));s.visible=false;env.add(s);const tr=[];for(let j=0;j<4;j++)tr.push(G(.3,.3,.3,0xffc86a,0,0,0,env));FL.push({s,tr,i})}
  /* HUD */
  const warn=canvasPlane(7.6,.9,760,90,(c,w,h)=>{c.fillStyle='rgba(150,10,10,.88)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('경고! 미사일 다수 접근 · MISSILE',w/2,h/2+2)},root,-4.6,8.6,-4);
  const info=canvasPlane(7.2,.8,720,80,(c,w,h)=>{c.fillStyle='rgba(10,20,50,.8)';c.fillRect(0,0,w,h);c.fillStyle='#8fe8ff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('적기 11대 추격 · 플레어 투하 · 이탈 기동',w/2,h/2+2)},root,4.8,8.4,-4);
  box(.8,.12,.9,0x2a2f3a,0,3.14,1.2,root);box(.8,.7,.12,0x2a2f3a,0,3.55,0.7,root);   // 조종석(앉는 면 3.2)
    const o=regScene('jet_escape',{root,cx,spots:{stand:{x:0,y:3,z:1.2,yaw:0},sit:{x:0,y:0,h:3.2,z:1.2,yaw:0}},cam:{pos:[4.2,5.2,17],look:[0,3.4,-13]},env:{hemi:1.05,sun:1.15},bg:0xd8483a});
  const lerp=(a,b,k)=>a+(b-a)*k,ease=(k)=>k*k*(3-2*k);
  ticks.push((T)=>{
    /* 배럴롤: 9초마다 1.5초 동안 월드가 한 바퀴 돈다 */
    const rp=T%9,rolling=rp<1.5;env.rotation.z=(rolling?ease(rp/1.5)*PI*2:0)+Math.sin(T*.8)*.12;
    spires.forEach(([m,z0])=>{m.position.z=zp(z0,T,38,110)});
    streak.forEach(([m,z0,x0])=>{m.position.z=zp(z0,T,70,100)});
    EN.forEach(e=>{e.g.position.set(e.x+Math.sin(T*.9+e.i)*3,e.y+Math.cos(T*.7+e.i*2)*1.8,e.z+Math.sin(T*.4+e.i)*3);e.g.rotation.z=Math.sin(T*.9+e.i)*.45;e.j.eng.scale.setScalar(.8+Math.abs(Math.sin(T*20+e.i))*.5)});
    /* 미사일 */
    MS.forEach(s=>{const per=6.5,t=((T+s.i*.81)%per)/per,en=EN[s.en%EN.length];const S0={x:en.x+Math.sin(T*.9+en.i)*3,y:en.y+Math.cos(T*.7+en.i*2)*1.8,z:en.z+3};
      const END=s.kill?{x:Math.sin(s.i*2.1)*3.5,y:-1.4,z:-7}:{x:(s.i%4<2?1:-1)*5.2,y:1.4,z:6};
      const k=Math.min(1,t/.82),e2=ease(k);let px=lerp(S0.x,END.x,e2)+Math.sin(t*22+s.i)*.7*(1-k),py=lerp(S0.y,END.y,e2)+Math.cos(t*18+s.i)*.5*(1-k),pz=lerp(S0.z,END.z,e2);
      const live=s.kill?t<.82:t<1;let post=0;if(!s.kill&&t>.82){const u=(t-.82)/.18;px=END.x+(END.x>0?1:-1)*u*4;py=END.y+u*1.5;pz=END.z+u*16;post=1}
      s.m.visible=live;if(live){s.m.position.set(px,py,pz);const dx=px-S0.x,dy=py-S0.y,dz=pz-S0.z;s.m.rotation.y=Math.atan2(post?(END.x>0?1:-1)*4:dx,post?16:dz);s.m.rotation.x=-Math.atan2(post?1.5:dy,Math.hypot(post?4:dx,post?16:dz))}
      s.tr.forEach((b,j)=>{const kk=Math.max(0,k-j*.045);const on=t<.95&&k>0&&(live||!s.kill);b.visible=on&&(s.kill?t<.9:true);if(b.visible){const e3=ease(kk);b.position.set(lerp(S0.x,END.x,e3),lerp(S0.y,END.y,e3),lerp(S0.z,END.z,e3));b.scale.setScalar(.5+j*.07)}});
      const bt=t-.82;s.fx.position.set(END.x,END.y,END.z);s.fire.forEach((f,j)=>{const on=s.kill&&bt>0&&bt<.16;f.visible=on;if(on){const sz=Math.sin(Math.min(bt/.1,1)*PI/2)*(2.8-j*.45)*(1-Math.max(0,bt-.08)/.1);f.scale.setScalar(Math.max(.01,sz));f.position.set(Math.sin(j*2)*.4,Math.cos(j*3)*.3,0)}})});
    /* 기관포 예광탄 */
    TR.forEach(([m,i])=>{const en=EN[i%EN.length],u=((T*1.4+i*.19)%1);m.position.set(en.x*.7*(1-u)+Math.sin(i)*.8,en.y*(1-u)+.2,lerp(en.z+4,8,u));m.visible=u<.97});
    /* 플레어: 3.2초마다 6발 */
    const fp=T%3.2;FL.forEach(f=>{const u=fp/1.9,on=fp<1.9&&f.i<6;f.s.visible=on;f.tr.forEach(b=>b.visible=on);if(on){const sx=((f.i%2)?1:-1)*(.4+(f.i>>1)*.5),x=sx*(1+u*5),y=-.4-u*u*3.5,z=-3-u*7;f.s.position.set(x,y,z);f.s.scale.setScalar(1.2-u*.5+Math.abs(Math.sin(T*30+f.i))*.3);f.tr.forEach((b,j)=>{b.position.set(sx*(1+(u-j*.07)*5),-.4-Math.pow(Math.max(0,u-j*.07),2)*3.5,-3-Math.max(0,u-j*.07)*7);b.scale.setScalar(.45-j*.08)})}});
    warn.visible=Math.sin(T*7)>-.2;
  });
  o.tick=(T)=>ticks.forEach(f=>f(T));
  try{PLACE_N.jet_escape='적 편대 추격 회피 비행'}catch(e){}
})();
