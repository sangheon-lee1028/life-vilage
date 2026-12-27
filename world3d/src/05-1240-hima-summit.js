/* ===== 여행 가이드 5단계: 정상 3장면 — 하늘·지형·구도·움직이는 장치가 전부 다르다 =====
 *  ① 정상 도착 · 태극기 꽂기  — 한낮, 짙은 남색 하늘, 거친 바위 봉우리를 올려다보는 구도, 눈보라 속에서 깃대를 박는다
 *  ② 태극기 단체 사진         — 맑은 오후, 넓은 눈 능선, 3단으로 선 단체, 드론과 사진사가 촬영
 *  ③ 일출 세리머니            — 새벽, 별이 남은 보랏빛→주황 하늘, 헤드랜턴 불빛의 대원들이 떠오르는 해를 맞이한다(뒷모습) */
(function(){
  const PI=Math.PI;
  const GEAR=(c,cap)=>({top:c,bottom:0x2a3a5a,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||0xcc3a3a,pack:true});
  const COL=[0xcc3a3a,0x3a8ae8,0xe8a838,0x3aaa6a,0xff8a2a,0x8a5ad0,0xe8608a];
  const PK=(root,x,z,r,h,c,y0)=>{meshIn(root,coneOf(r,h,5),c,x,h/2+(y0||-1),z,false);meshIn(root,coneOf(r*.45,h*.38,5),0xffffff,x,h*.81+(y0||-1),z,false)};
  function tgkDraw(c,w,h){
    c.fillStyle='#fff';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,r=h*.25;
    c.save();c.translate(cx,cy);c.rotate(-.55);
    c.fillStyle='#cd2e3a';c.beginPath();c.arc(0,0,r,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(0,0,r,0,PI);c.fill();
    c.fillStyle='#cd2e3a';c.beginPath();c.arc(-r/2,0,r/2,0,PI);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(r/2,0,r/2,PI,0);c.fill();c.restore();
    const dx=w*.36,dy=h*.34,L=h*.2,t=h*.034,gap=h*.062;
    const tri=(pat,x,y,sx,sy)=>{const th=Math.atan2(sy*dy,sx*dx);c.save();c.translate(x,y);c.rotate(th+PI/2);c.fillStyle='#111';for(let i=0;i<3;i++){const yy=(i-1)*gap;if(pat[i])c.fillRect(-L/2,yy-t/2,L,t);else{c.fillRect(-L/2,yy-t/2,L*.45,t);c.fillRect(L*.05,yy-t/2,L*.45,t)}}c.restore()};
    tri([1,1,1],cx-dx,cy-dy,1,1);tri([0,1,0],cx+dx,cy-dy,-1,1);tri([1,0,1],cx-dx,cy+dy,1,-1);tri([0,0,0],cx+dx,cy+dy,-1,-1);
  }
  function tgkFlag(root,ticks,x,y,z,w,h,amp,sp){
    const m=canvasPlane(w,h,Math.round(w*110),Math.round(h*110),tgkDraw,root,x,y,z);m.geometry.dispose();m.geometry=new THREE.PlaneGeometry(w,h,18,4);m.material.side=THREE.DoubleSide;
    const pos=m.geometry.attributes.position,n=pos.count,x0=[],y0=[];for(let i=0;i<n;i++){x0.push(pos.getX(i));y0.push(pos.getY(i))}
    ticks.push(T=>{for(let i=0;i<n;i++){const u=(x0[i]+w/2)/w;pos.setZ(i,Math.sin(T*(sp||4.2)+x0[i]*2.4)*(amp||.2)*u);if(amp>.3)pos.setY(i,y0[i]+Math.sin(T*(sp||4.2)*1.3+x0[i]*2)*.1*u)}pos.needsUpdate=true});return m}
  /* 하늘 그림판: 안개(fog) 영향 없이 맨 뒤에 깔린다 */
  function sky(root,stops,extra,z){const w=360,h=170;const m=canvasPlane(w,h,720,340,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,cw,ch);if(extra)extra(c,cw,ch)},root,0,h/2-34,z||-84);m.material.fog=false;return m}
  const reg=(key,root,cx,spots,cam,env,bg)=>regScene(key,{root,cx,spots,cam,env,bg});
  const cloudSea=(root,B,ticks,col,y,n)=>{const cl=[];for(let i=0;i<n;i++)cl.push(cloudify(B(1,1,1,col,-46+(i*13)%92,y-(i%3)*.9,-24+(i*7)%52,{ns:true}),8+(i%4)*2.4,1.4,6+(i%3)*2));ticks.push(T=>cl.forEach(m=>{m.position.x+=.012;if(m.position.x>48)m.position.x=-48}))};

  /* ============ ① 정상 도착 · 태극기 꽂기 ============ */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,200,160,0xcfe0f0,-9);
    sky(root,[[0,'#050f4a'],[.45,'#123a9a'],[.8,'#3a78d0'],[1,'#8ac0f0']],(c,w,h)=>{const g=c.createRadialGradient(w*.18,h*.22,4,w*.18,h*.22,h*.5);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.25,'rgba(255,240,190,.55)');g.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
    cloudSea(root,B,ticks,0xf4f8ff,-4,26);
    const ROCK=[0x4a4a54,0x5a5a66,0x3a3a44,0x6a6a76];
    const rk=(w,h,d,x,y,z,i,ry)=>{const b=B(w,h,d,ROCK[i%4],x,y,z);if(ry)b.rotation.y=ry;B(w*.9,.22,d*.9,0xffffff,x,y+h/2+.1,z,{ns:true});return b};
    B(16,1.7,4,0x5a5a66,0,.85,1.9);B(14.4,.1,3.6,0xffffff,0,1.72,1.9,{ns:true});
    rk(11,1.6,7,0,.8,-3,0,.1);rk(8,1.8,5.4,-.4,2.3,-3.6,1,-.15);rk(5.2,1.8,3.8,-.8,4.0,-4,2,.2);rk(2.8,1.6,2.4,-1,5.6,-4.2,3,-.1);
    for(let i=0;i<9;i++)rk(.8+(i%3)*.4,.7+(i%2)*.4,.8,-6+i*1.5,.4,1.4+(i%3)*.5,i,i*.7);
    meshIn(root,coneOf(7,12,5),0x4a4a54,-14,-1,-12,false);meshIn(root,coneOf(5,8,5),0xf4f8ff,-14,3.2,-12,false);meshIn(root,coneOf(9,16,5),0x3a3a44,18,-1,-16,false);meshIn(root,coneOf(5,7,5),0xf4f8ff,18,4.4,-16,false);
    B(.16,8.4,.16,0xd8d8e0,-1,10,-4.2,{ns:true});B(.28,.28,.28,0xd8b84a,-1,14.3,-4.2,{ns:true});
    tgkFlag(root,ticks,1.5,12.9,-4.2,5.2,3.4,.5,7.5);
    for(let s=0;s<3;s++){const end=[[-6.5,1.6,1.5],[5.6,1.3,-1.2],[-4.2,2.4,-5.6]][s],n=14;for(let i=0;i<=n;i++){const t=i/n;B(.42,.32,.04,COL[(i+s*2)%7],-1+(end[0]+1)*t,14-(14-end[1])*t-Math.sin(t*PI)*-.35+Math.sin(t*PI)*-.4,-4.2+(end[2]+4.2)*t,{ns:true})}}
    const o=reg('hima_summit_flag',root,cx,{stand:{x:3.2,y:1.75,z:1.8,yaw:.5}},{pos:[7,2.4,10],look:[-.5,6.4,-4]},{hemi:1.15,sun:1.4},0x123a9a);
    addNpc(o,-1.6,-3.2,.2,{pose:'carry',age:34,male:true,outfit:GEAR(0xcc3a3a),y:6.45});addNpc(o,-.2,-3.6,-.3,{pose:'wave',age:29,male:false,outfit:GEAR(0x3a8ae8),y:6.45});
    [[-2.4,-1.6,.3,'wave'],[1.8,-2.2,-.2,'wave'],[-4.2,-.4,.5,'idle']].forEach(([x,z,yw,p],i)=>addNpc(o,x,z,yw,{pose:p,age:30+i*5,male:i%2===0,outfit:GEAR(COL[(i+2)%7]),y:2.45}));
    [[-5.4,1.4,.4],[-2.4,2.2,-.1],[1.2,2,.2],[5.6,.8,-.4]].forEach(([x,z,yw],i)=>addNpc(o,x,z,yw,{pose:'wave',age:26+i*4,male:i%2===1,outfit:GEAR(COL[(i+4)%7]),y:1.75}));
    for(const [x,z] of[[-3,1.2],[2.4,1.4],[-7,.8]]){B(.06,1.8,.06,0x8a8a94,x,2.5,z,{ns:true});B(.5,.1,.06,0x6a6a72,x+.2,3.3,z,{ns:true})}
    B(9,.05,.05,0xff8a2a,.5,2.1,1.8,{ns:true});
    const sp=[];for(let i=0;i<90;i++)sp.push(B(1.2+(i%3)*.5,.05,.05,0xffffff,-12+(i*7)%26,1+(i*5)%11,-6+(i%7)*1.6,{ns:true}));
    ticks.push(T=>sp.forEach((m,i)=>{m.position.x+=.34+(i%4)*.05;if(m.position.x>14)m.position.x=-12;m.visible=Math.sin(T*3+i)>-.4}));
    const gl=new THREE.PointLight(0xfff0d0,1.2,40);gl.position.set(-8,8,6);root.add(gl);
    o.tick=T=>ticks.forEach(f=>f(T));
  })();

  /* ============ ② 태극기 단체 사진 ============ */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,200,160,0xe8f2fc,-9);
    sky(root,[[0,'#1f86e0'],[.5,'#5ab4f0'],[1,'#d4eefc']],(c,w,h)=>{c.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<14;i++){const x=(i*97)%w,y=h*.35+((i*53)%(h*.4));for(let j=0;j<5;j++){c.beginPath();c.arc(x+j*26,y+((j%2)*8),22+((i+j)%3)*8,0,PI*2);c.fill()}}});
    cloudSea(root,B,ticks,0xffffff,-5,22);
    for(const [x,z,r,h] of[[-34,-66,14,36],[0,-74,18,50],[36,-64,13,34],[-64,-52,11,24],[66,-54,11,26]])PK(root,x,z,r,h,0x7a8096,-3);
    B(30,1.4,9,0xf4f8ff,0,.7,-3);for(let i=0;i<14;i++)B(1.7,.8+(i%3)*.3,1.2,0xffffff,-12+i*1.85,1.6,2.2,{ns:true});
    B(11,.6,1.6,0xe8f0fa,0,1.7,-3.2);B(11,1.2,1.6,0xe8f0fa,0,2.0,-4.8);
    B(.16,6,.16,0xd8d8e0,-5.2,4.4,-3,{ns:true});B(.16,6,.16,0xd8d8e0,5.2,4.4,-3,{ns:true});
    tgkFlag(root,ticks,0,6.1,-3,10,3.4,.22,4);
    canvasPlane(5.4,.9,540,90,(c,w,h)=>{c.fillStyle='#14335a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('대한민국 원정대 · 8,848m',w/2,h/2+2)},root,0,1.3,2.55);
    const o=reg('hima_summit_photo',root,cx,{stand:{x:0,y:1.4,z:-.8,yaw:0}},{pos:[3,4,18],look:[0,4.2,-4]},{hemi:1.1,sun:1.2},0x5ab4f0);
    for(let i=0;i<5;i++)addNpc(o,-3.2+i*1.6,-.6+(i%2)*.1,0,{pose:'idle',age:27+i*3,male:i%2===0,outfit:GEAR(COL[i%7]),y:1.2});
    for(let i=0;i<6;i++)addNpc(o,-4+i*1.6,-3.2,0,{pose:'wave',age:28+i*3,male:i%2===1,outfit:GEAR(COL[(i+2)%7],i%2?0xf4f4f6:0xcc3a3a),y:2.35});
    for(let i=0;i<5;i++)addNpc(o,-3.2+i*1.6,-4.9,0,{pose:'wave',age:30+i*3,male:i%2===0,outfit:GEAR(COL[(i+4)%7]),y:3.0});
    addNpc(o,6.2,7.2,PI*1.05,{pose:'film',age:35,male:true,outfit:GEAR(0x3aaa6a)});B(.06,1.5,.06,0x333,5.2,.75+1.3,8,{ns:true});
    const fl2=glow(.55,.55,.55,0xffffff,5.4,2.9,7.6,root);
    const dr=new THREE.Group();root.add(dr);const db=Bx(dr);db(1,.28,1,0x2a2a32,0,0,0,{ns:true});db(.5,.2,.5,0x15151c,0,-.22,0,{ns:true});const rotors=[];for(const [dx,dz] of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]]){db(.1,.1,.1,0x5a5a66,dx*.7,.06,dz*.7,{ns:true});rotors.push(db(.9,.03,.12,0xdcdce8,dx,.14,dz,{ns:true}))}const led=glow(.12,.12,.12,0xff2a2a,.4,.1,.5,dr);
    const sp=[];for(let i=0;i<44;i++)sp.push(glow(.1,.1,.1,0xffffff,-7+(i*5)%14,1.6+(i*3)%6,-4+(i%5)*1.3,root));
    ticks.push(T=>{dr.position.set(Math.cos(T*.5)*6.5,6.6+Math.sin(T*1.1)*.4,3+Math.sin(T*.5)*3.5);dr.rotation.y=-T*.5+PI/2;rotors.forEach((r,i)=>r.rotation.y=T*40+i);led.visible=Math.sin(T*8)>0;fl2.visible=Math.sin(T*2.2)>.82;sp.forEach((m,i)=>m.visible=Math.sin(T*5+i*1.7)>.1)});
    o.tick=T=>ticks.forEach(f=>f(T));
  })();

  /* ============ ③ 일출 세리머니 (새벽 · 뒷모습) ============ */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    ground(root,200,160,0x6a74a8,-9);
    sky(root,[[0,'#06062a'],[.3,'#2a1e66'],[.55,'#7a3a7a'],[.74,'#e0605a'],[.88,'#ffa860'],[1,'#ffe0a0']],(c,w,h)=>{c.fillStyle='#fff';for(let i=0;i<150;i++){const x=(i*173)%w,y=(i*89)%(h*.5);c.globalAlpha=.4+((i*7)%6)/10;c.fillRect(x,y,i%5===0?3:2,i%5===0?3:2)}c.globalAlpha=1});
    const sunG=new THREE.Group();root.add(sunG);sunG.position.set(-6,0,-78);
    const halo=new THREE.Mesh(new THREE.CircleGeometry(23,48),new THREE.MeshBasicMaterial({color:0xff9a50,transparent:true,opacity:.28,depthWrite:false,fog:false}));sunG.add(halo);
    const sun=new THREE.Mesh(new THREE.CircleGeometry(4.6,40),new THREE.MeshBasicMaterial({color:0xfff0c0,fog:false}));sun.position.z=.4;sunG.add(sun);
    cloudSea(root,B,ticks,0x9a7aa8,-5,22);
    for(const [x,z,r,h] of[[-44,-62,12,24],[30,-66,13,28],[62,-52,10,20],[-70,-48,10,18]])PK(root,x,z,r,h,0x2e2a52,-3);
    B(28,1.4,11,0x8a96c8,0,.7,-2);B(14,.8,5,0x9aa6d4,-4,1.6,-2,{ns:true});
    for(let i=0;i<5;i++)B(1.2+(i%2)*.5,.9+(i%3)*.5,1.2,0x5a5a8a,6+i*1.2,1.9+(i%2)*.4,-4+(i%3)*.8,{ns:true});
    B(1.8,1.6,1.8,0x6a6a84,-7,2,-4);B(1.2,1.4,1.2,0x7a7a94,-7,3.4,-4);B(.9,.9,.9,0x8a8aa4,-7,4.4,-4);
    B(.14,5.4,.14,0xd8d8e0,-7,6.6,-4,{ns:true});tgkFlag(root,ticks,-5.7,8.6,-4,2.6,1.75,.2,4);
    const lines=[[-7,9.2,-4,-11,1.8,1],[-7,9.2,-4,-2,1.9,-.4]];lines.forEach(([x1,y1,z1,x2,y2,z2],s)=>{for(let i=0;i<=12;i++){const t=i/12;B(.4,.3,.04,COL[(i+s*3)%7],x1+(x2-x1)*t,y1+(y2-y1)*t-Math.sin(t*PI)*.5,z1+(z2-z1)*t,{ns:true})}});
    const camp=[[-16,-10],[-12.5,-12.5],[-19,-12]];camp.forEach(([x,z],i)=>{meshIn(root,coneOf(1.6,1.5,4),COL[i%7],x,.85,z,false).rotation.y=PI/4;glow(.8,.8,.4,0xffc060,x,.8,z+.6,root)});
    const o=reg('hima_summit_sunrise',root,cx,{stand:{x:-1.2,y:1.4,z:2.2,yaw:PI}},{pos:[-8.5,3.6,13],look:[-3,4.2,-10]},{hemi:.55,sun:.5},0x2a1e66);
    const heads=[];
    const poses=[[-4.4,.6,'wave'],[-2.4,1.4,'wave'],[1.6,.8,'wave'],[3.8,1.8,'idle']];
    poses.forEach(([x,z,p],i)=>{addNpc(o,x,z,PI,{pose:p,age:28+i*4,male:i%2===0,outfit:GEAR(COL[(i+1)%7]),y:1.4});heads.push([x,z])});
    [[-.2,-.8],[5.6,-.4]].forEach(([x,z],i)=>{addNpc(o,x-.3,z,PI,{pose:'wave',age:30+i*5,male:true,outfit:GEAR(COL[(i*3)%7]),y:1.4});addNpc(o,x+.3,z,PI,{pose:'wave',age:26+i*4,male:false,outfit:GEAR(COL[(i*3+4)%7]),y:1.4});heads.push([x-.3,z],[x+.3,z])});
    heads.push([-1.2,2.2]);
    const beams=[];for(const [x,z] of heads){glow(.14,.14,.14,0xfff8d0,x,3.15,z-.3,root);const m=new THREE.Mesh(new THREE.ConeGeometry(.7,3.4,10,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,2.6,z-1.8);m.rotation.x=-PI/2+.2;root.add(m);beams.push(m)}
    const wl=new THREE.PointLight(0xff9a60,1.8,60);wl.position.set(-6,5,-14);root.add(wl);
    const sp=[];for(let i=0;i<50;i++)sp.push(glow(.07,.07,.07,0xffd8a0,-9+(i*5)%20,1.6+(i*3)%6,-5+(i%6)*1.2,root));
    ticks.push(T=>{const k=Math.min(1,(T%30)/26);sunG.position.y=-11+k*18;halo.scale.setScalar(.8+k*.5);wl.intensity=1+k*1.6;beams.forEach((b,i)=>b.material.opacity=.07+.09*Math.abs(Math.sin(T*1.3+i)));sp.forEach((m,i)=>{m.position.x+=.03;if(m.position.x>12)m.position.x=-9;m.visible=Math.sin(T*3+i*1.3)>-.2})});
    o.tick=T=>ticks.forEach(f=>f(T));
  })();
  try{PLACE_N.hima_summit_flag='정상 태극기 꽂기';PLACE_N.hima_summit_photo='정상 태극기 단체 사진';PLACE_N.hima_summit_sunrise='정상 일출 세리머니'}catch(e){}
})();
