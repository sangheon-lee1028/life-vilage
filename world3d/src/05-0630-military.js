/* ===== 장교 루트 장면 3곳: 🗺️ 작전실 · 🌃 야간 수도(군 병력 배치, 충돌 없음) · 🏛️ 국방부 장관 집무실 =====
 * 모든 장면은 지도·병력 배치·서류·깃발만 보여 주고, 폭력이나 피해는 표현하지 않는다. */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a3a2a,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||null});
  const UNI=(c)=>OUT(c||0x4a5a3a,c||0x4a5a3a,null,c||0x4a5a3a);
  /* 🗺️ 작전실 */
  (function(){
    const {root,B,o}=homeScene('war_room',18,12,5.4,0x2a2e36,0x1c2028,0x101418,'carpet',null,{sit:{x:0,y:0,z:1.4,yaw:Math.PI},stand:{x:0,y:0,z:1.4,yaw:Math.PI}},{pos:[6.4,5.2,8.6],look:[0,1.4,-1.4]},{hemi:.6,sun:.08},0x0a0c10);
    B(7,.3,4,0x3a4034,0,1.0,-1.6);canvasPlane(6.6,3.6,660,360,(c,w,h)=>{c.fillStyle='#1c3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#3a7a5a';c.lineWidth=1;for(let i=0;i<w;i+=30){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}for(let j=0;j<h;j+=30){c.beginPath();c.moveTo(0,j);c.lineTo(w,j);c.stroke()}c.fillStyle='#4a8a5a';c.fillRect(70,60,200,140);c.fillRect(300,100,240,120);c.fillStyle='#2a5a8a';c.fillRect(330,230,260,70);c.strokeStyle='#ff4a4a';c.lineWidth=3;c.beginPath();c.moveTo(140,130);c.lineTo(400,160);c.lineTo(520,170);c.stroke();[[140,130],[400,160],[520,170]].forEach(([x,y])=>{c.fillStyle='#ff4a4a';c.fillRect(x-8,y-8,16,16)});c.fillStyle='#4aa8ff';[[90,100],[330,120]].forEach(([x,y])=>{c.fillRect(x-6,y-6,12,12)})},root,0,1.17,-1.6).rotation.x=-Math.PI/2;   // 작전 지도 테이블
    canvasPlane(8,3.4,800,340,(c,w,h)=>{c.fillStyle='#04101a';c.fillRect(0,0,w,h);c.fillStyle='#2a8a5a';c.fillRect(60,70,260,160);c.fillRect(380,100,300,140);c.strokeStyle='#ffd23f';c.lineWidth=3;c.beginPath();c.moveTo(80,200);c.bezierCurveTo(250,60,450,250,720,90);c.stroke();c.fillStyle='#7bdcff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('JOINT OPERATIONS CENTER',40,50)},root,0,3.4,-5.88);
    for(const x of[-5,5]){B(2,.9,1,0x2a3042,x,.45,-3.2);glow(1.4,.5,.02,0x4aff8a,x,1.5,-3.6,root);B(1.6,.7,.08,0x0a0e18,x,1.5,-3.7,{ns:true})}
    const L=new THREE.PointLight(0xffe8c0,.9,26);L.position.set(0,4.6,-1);root.add(L);
    for(const [x,z,r,a] of[[-3.2,-1.6,Math.PI/2,52],[3.2,-1.6,-Math.PI/2,48],[0,-3.6,0,45],[-1.6,.4,Math.PI,41]])addNpc(o,x,z,r,{job:'장교',pose:'idle',age:a,male:true,outfit:UNI(0x4a5a3a)});
    addNpc(o,2,-3,0,{job:'장교',pose:'typing',age:30,male:false,outfit:UNI(0x4a5a3a)});
  })();
  /* 🌃 쿠데타 진격: 넓은 대로를 따라 전차 5대와 보병 수십 명이 청사를 향해 전진한다.
   * 멀리서 내려다보는 시점. 섬광·연기·탐조등·헬기만 보이고, 다친 사람은 표현하지 않는다. */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,160,150,0x23232b,0,'asphalt');
    /* 대로: 넓은 차선과 중앙선, 양옆 인도 */
    B(30,.06,150,0x30303a,0,.04,-30,{ns:true});for(let z=-100;z<26;z+=4)B(.3,.03,2,0xe8d868,0,.07,z,{ns:true});for(const x of[-10,10])for(let z=-100;z<26;z+=6)B(.2,.03,3,0xe8e8ec,x,.07,z,{ns:true});
    B(7,.3,150,0x6a6a72,-18.5,.15,-30);B(7,.3,150,0x6a6a72,18.5,.15,-30);
    /* 양옆 건물과 가로등 */
    const winG=[];
    for(const sx of[-1,1])for(let i=0;i<9;i++){const h=9+((i*7)%11),z=18-i*10.5,x=sx*(26+((i*3)%4));B(10,h,9,[0x2a2e40,0x30344a,0x262a3a,0x34384e][i%4],x,h/2,z);for(let k=0;k<h*.9;k++)if(RND()<.55)winG.push(glow(.9,.7,.05,0xffe49a,x-sx*5.04,1.6+k*1.05,z+((k*7)%7)-3,root))}
    for(const sx of[-1,1])for(let i=0;i<12;i++){const z=22-i*9;B(.2,6.4,.2,0x4a4e58,sx*15.5,3.2,z,{ns:true});B(1.6,.18,.18,0x4a4e58,sx*14.8,6.4,z,{ns:true});glow(.5,.16,.3,0xfff0c0,sx*14,6.3,z,root)}
    for(const sx of[-1,1])for(let i=0;i<8;i++)treeIn(root,sx*17,16-i*13,1.1);
    /* 대로 끝의 청사 */
    B(34,16,9,0xd8d0c0,0,8,-62);for(let i=0;i<10;i++)B(.9,16,.9,0xe8e0d0,-15+i*3.3,8,-57,{ns:true});B(36,1.2,10.5,0xc8c0b0,0,16.6,-62);B(10,5,7,0xc8c0b0,0,19.5,-62);B(.14,7,.14,0x999,0,25,-62,{ns:true});B(4,2.4,.08,0xcc3a3a,2,27.5,-62,{ns:true});
    for(let r=0;r<2;r++)for(let i=0;i<14;i++)winG.push(glow(1.2,2,.05,0xffe49a,-15+i*2.3,3.6+r*6,-57.4,root));
    B(34,.5,3,0xb8b0a0,0,.25,-56);for(let i=0;i<6;i++)B(34,.3,1,0xc8c0b0,0,.2+i*.2,-54-i*.7,{ns:true});
    /* 전차 */
    const tanks=[];
    const mkTank=(x,z,sc)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI/2;g.scale.setScalar(sc||1);root.add(g);
      box(5.2,1.1,2.8,0x4a5a3a,0,1.1,0,g);box(5.6,.8,.8,0x2a2e24,0,.55,1.6,g,{ns:true});box(5.6,.8,.8,0x2a2e24,0,.55,-1.6,g,{ns:true});
      for(let i=0;i<5;i++){for(const zz of[-2,2]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,10),new THREE.MeshLambertMaterial({color:0x2a2e24}));w.rotation.x=Math.PI/2;w.position.set(-2+i*1,.5,zz);g.add(w)}}
      box(2.6,.95,2,0x55663f,-.2,2.1,0,g);box(3.8,.26,.26,0x3a4a2a,2.4,2.15,0,g,{ns:true});box(.7,.35,.35,0x2a2e24,.5,2.75,.6,g,{ns:true});box(.4,.4,.4,0x3a4a2a,-.9,2.75,0,g,{ns:true});
      const fl=glow(.8,.8,.8,0xffd070,4.5,2.15,0,g);fl.visible=false;
      glow(.14,.24,.44,0xfff4d0,2.7,1.2,.9,g);glow(.14,.24,.44,0xfff4d0,2.7,1.2,-.9,g);
      tanks.push({g,fl,x,z});return g};
    [[0,2],[-7,6],[7,6],[-13.5,10],[13.5,10]].forEach(([x,z])=>mkTank(x,z,1));
    /* 장갑차 두 대 (뒤쪽) */
    const apcs=[];[[-5,16],[5,16]].forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI/2;root.add(g);box(4.6,1.6,2.4,0x4a5a3a,0,1.3,0,g);box(1.8,.8,1.8,0x55663f,.8,2.4,0,g);box(.2,.2,1.6,0x2a2e24,1.8,2.6,0,g,{ns:true});for(const wx of[-1.6,0,1.6])for(const wz of[-1.25,1.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.4,12),new THREE.MeshLambertMaterial({color:0x16161c}));w.rotation.x=Math.PI/2;w.position.set(wx,.5,wz);g.add(w)}apcs.push({g,z});});
    /* 탐조등 빔과 헬기 */
    const beams=[];for(const x of[-16,16]){const m=new THREE.Mesh(new THREE.ConeGeometry(3.4,34,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,15,-10);root.add(m);beams.push(m);glow(.6,.6,.6,0xfff4c0,x,.6,-10,root)}
    const heli=[];[[-8,22,-40],[9,24,-30]].forEach(([x,y,z])=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);box(3.4,1.4,1.6,0x3a4a2a,0,0,0,g);box(3.2,.3,.3,0x3a4a2a,-3,.3,0,g,{ns:true});box(.1,1,.1,0x555,0,1,0,g,{ns:true});const rot=box(7.5,.06,.4,0x222,0,1.5,0,g,{ns:true});glow(.5,.3,.5,0xff3a3a,0,-.8,0,g);heli.push({g,rot,x,y,z})});
    const o=regScene('coup_night',{root,cx,spots:{stand:{x:0,y:0,z:27,yaw:Math.PI},sit:{x:0,y:0,z:27,yaw:Math.PI}},cam:{pos:[0,10,36],look:[0,3.2,-18]},env:{hemi:.45,sun:.06},bg:0x060814});
    const L1=new THREE.PointLight(0xfff4c0,1,80);L1.position.set(0,12,-20);root.add(L1);const L2=new THREE.PointLight(0xffb040,0,60);L2.position.set(0,3,-36);root.add(L2);
    /* 보병: 열다섯 줄에 가까운 대형 (가로 9명 × 세로 5줄 = 45명) — 소총을 앞으로 겨눈 자세 */
    const sold=[];
    for(let r=0;r<5;r++)for(let c=0;c<9;c++){
      const x=-13+c*3.25+(r%2?1.5:0)*(c<8?1:0),z=11+r*3.4;
      if(r===0&&(c===0||c===8))continue;   // 양옆 전차(x=±13.5)가 서는 자리
      if(r===2&&c===4)continue;   // 주인공이 서는 자리(x=0, z=17.8)
      if(r%2?(c===2||c===5):(c===2||c===6))continue;   // 가로등·보루가 서 있는 자리(양쪽 x≈±5~6.5)는 비워 대열이 지나가며 끼지 않게
      addNpc(o,x,z,Math.PI,{pose:'aim',age:21+((c*5+r*3)%8),male:true,outfit:{top:0x3a4a2a,bottom:0x3a4a2a,jacket:0x3a4a2a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0x3a4a2a}});
      sold.push({p:o.npcs[o.npcs.length-1].p,x,z})}
    /* 구경하는 시민들(인도, 멀리서) */
    for(let i=0;i<12;i++){const sx=i%2?1:-1;addNpc(o,sx*18.5,14-i*5.4,sx>0?-Math.PI/2:Math.PI/2,{pose:'idle',age:20+i*3,male:i%3!==0,outfit:{top:[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa][i%4],bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}})}
    const sm=[steam(root,-12,.6,-12,6,0xcfd2d8,5,3,1.6),steam(root,10,.6,-18,6,0xcfd2d8,5,3,1.6),steam(root,0,.6,-26,6,0xcfd2d8,6,4,1.8),steam(root,-8,.6,0,6,0xcfd2d8,4,2.6,1.3)];
    const FL=[];for(let i=0;i<16;i++){const f=glow(.5,.5,.5,0xffe8a0,0,0,0,root);f.visible=false;FL.push(f)}
    const ADV=14,SPD=1.1;
    o.tick=(T,pose,me)=>{
      const adv=(T*SPD)%ADV;   // 진격: 14걸음마다 제자리로 돌아와 반복
      tanks.forEach((t,i)=>{t.g.position.z=t.z-adv;t.fl.visible=Math.sin(T*7+i*2.3)>.93;t.g.rotation.z=Math.sin(T*8+i)*.008});
      apcs.forEach((a,i)=>{a.g.position.z=a.z-adv});
      sold.forEach((s,i)=>{s.p.g.position.z=s.z-adv;s.p.g.position.x=cx+s.x+Math.sin(T*2+i)*.06});
      if(me&&(pose==='wave'||pose==='idle'))placePerson(me,cx+0,0,17.8-adv,Math.PI);
      beams.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i*2)*.5;b.rotation.x=Math.cos(T*.4+i)*.25});
      heli.forEach((h,i)=>{h.rot.rotation.y=T*22;h.g.position.x=h.x+Math.sin(T*.4+i*2)*3;h.g.position.y=h.y+Math.sin(T*.9+i)*.5});
      FL.forEach((f,i)=>{const on=Math.sin(T*10+i*3.7)>.92;f.visible=on;if(on)f.position.set(-14+((i*7)%28),1+((i*3)%4)*.5,-30-adv*.2-((i*5)%14))});
      L2.intensity=Math.sin(T*9)>.9?1.6:0;winG.forEach((w,i)=>{if(i%7===0)setC(w,Math.sin(T*2+i)>-.3?0xffe49a:0x40301a)});
      sm.forEach(f=>f(T));L1.intensity=.9+Math.sin(T*3)*.08};
  })();
  /* 🏛️ 국방부 장관 집무실 */
  (function(){
    const {root,B,o}=homeScene('defense_office',16,10,4.6,0x6a5a4a,0xd8ccb8,0x4a3a2a,'wood',null,{sit:{x:0,y:0,z:-2.2,yaw:0},stand:{x:.45,y:0,z:-2.0,yaw:0}},{pos:[5.6,3.8,7],look:[0,1.4,-1.6]},{hemi:.85,sun:.3},0xe8dcc8);
    B(3.6,.14,1.6,0x4a2e1a,0,1.0,-3);B(3.8,.9,1.7,0x3a2414,0,.45,-3);B(.5,.3,.4,0x15151a,-.8,1.25,-3.1,{ns:true});B(.8,.04,.6,0xf4f0e0,.6,1.1,-3,{ns:true});B(.04,.3,.04,0x888,1.2,1.22,-3.2,{ns:true});
    for(const [x,c] of[[-2.4,0xcc3a3a],[2.4,0x2a4a8a]]){B(.06,3.4,.06,0x9a8a5a,x,1.7,-4.5,{ns:true});B(1.4,.9,.05,c,x+.7*(x<0?1:-1),3.2,-4.5,{ns:true})}   // 국기와 부대기
    canvasPlane(3.2,1.6,320,160,(c,w,h)=>{c.fillStyle='#1c3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#4a8a5a';c.lineWidth=2;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ffd23f';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('국방부 장관',w/2,h*.4);c.fillStyle='#fff';c.font="18px 'Malgun Gothic',sans-serif";c.fillText('MINISTER OF DEFENSE',w/2,h*.68)},root,0,3.2,-4.84);
    B(5,1.8,.4,0x6a4a2a,-5.2,.9,-4.6);for(let i=0;i<5;i++)for(let k=0;k<3;k++)B(.2,.34,.5,[0x8a3a3a,0x3a5a8a,0xc8a050,0x3a7a5a][(i+k)%4],-6.9+i*.7,.4+k*.55,-4.4,{ns:true});
    sofaPair(B,2.4,.5,.9,0x5a2a2a,4.6,.25,-1.4,.8,.2,.7,-1.0);   // 소파
    const L=new THREE.PointLight(0xfff0d0,.8,22);L.position.set(0,4,0);root.add(L);
    addNpc(o,-3,1.4,.4,{job:'장교',pose:'idle',age:42,male:true,outfit:UNI(0x4a5a3a)});
  })();
})();
