/* ===== 프로 경기장 4곳: 축구 경기장 · 야구 경기장 · 농구 아레나 · 수영 대회장 (종목마다 경기 방식이 다르다) ===== */
const KIT=(c,b)=>({top:c,bottom:b||0xf6f6f6,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222});
const REF={top:0xffd23f,bottom:0x15151c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x111};
const crowd=(B,x0,z0,n,rows,dx,dz,dy,cols,rot)=>{for(let r=0;r<rows;r++)for(let c=0;c<n;c++){const p=B(.55,.7,.4,cols[(r+c)%cols.length],x0+(rot?r*dz:c*dx),.9+r*dy,z0+(rot?c*dx:r*dz),{ns:true})}};
/* ---- 축구 경기장: 잔디 줄무늬, 골대, 사방 관중석, 조명탑, 전광판, 두 팀 선수 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,90,70,0x2f6a3a,0,'concrete');
  for(let i=0;i<10;i++)B(2.6,.05,22,i%2?0x3f9a4a:0x4aaa54,-12+i*2.6+1.3,.07,0,{ns:true});
  const line=(w,d,x,z)=>B(w,.04,d,0xffffff,x,.11,z,{ns:true});line(26,.15,0,11);line(26,.15,0,-11);line(.15,22,13,0);line(.15,22,-13,0);line(.15,22,0,0);line(3,.15,11.5,0);
  meshIn(root,cylOf(2.6,2.6,.04,28),0xffffff,0,.12,0,false);meshIn(root,cylOf(2.5,2.5,.06,28),0x3f9a4a,0,.13,0,false);
  for(const s of[-1,1]){B(.2,2.4,.2,0xf6f6f6,s*13,1.2,-2.2);B(.2,2.4,.2,0xf6f6f6,s*13,1.2,2.2);B(.2,.2,4.6,0xf6f6f6,s*13,2.4,0);const nm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.35});B(1.8,2.3,4.4,nm,s*13.9,1.2,0,{ns:true});line(3.5,.15,s*11.3,-4.2);line(3.5,.15,s*11.3,4.2);line(.15,8.4,s*9.6,0)}
  // 관중석 (사방): 층층이 두 팀 응원 색
  const cols=[0x2a5fa8,0xcc2f3f,0xf6f6f0,0xffd23f];
  for(let r=0;r<6;r++){B(34,.6,1.6,0x4a4a5a,0,.3+r*.6,-14-r*1.5);B(34,.6,1.6,0x4a4a5a,0,.3+r*.6,14+r*1.5);B(1.6,.6,26,0x4a4a5a,-19-r*1.5,.3+r*.6,0);B(1.6,.6,26,0x4a4a5a,19+r*1.5,.3+r*.6,0)}
  const wavers=[];for(let r=0;r<6;r++)for(let c=0;c<24;c++){const a=B(.6,.7,.45,cols[(r+c)%4],-13+c*1.15,1.1+r*.6,-14.2-r*1.5,{ns:true});wavers.push(a);B(.6,.7,.45,cols[(r*2+c)%4],-13+c*1.15,1.1+r*.6,14.2+r*1.5,{ns:true})}
  for(let r=0;r<5;r++)for(let c=0;c<16;c++){B(.45,.7,.6,cols[(r+c)%4],-19.2-r*1.5,1.1+r*.6,-9+c*1.15,{ns:true});B(.45,.7,.6,cols[(r*3+c)%4],19.2+r*1.5,1.1+r*.6,-9+c*1.15,{ns:true})}
  canvasPlane(10,3,800,240,(c,w,h)=>{c.fillStyle='#0a0f1c';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 70px sans-serif";c.textAlign='center';c.fillText('HOME 1 : 1 AWAY',w/2,100);c.fillStyle='#4ad08a';c.font="bold 50px sans-serif";c.fillText("67'",w/2,190)},root,0,10,-26,0);
  B(10.4,3.4,.4,0x15151c,0,10,-26.3);
  for(const [x,z] of[[-22,-17],[22,-17],[-22,17],[22,17]]){B(.5,14,.5,0x888,x,7,z);B(3.4,1.6,.5,0xfff8d0,x,14.4,z,{ns:true});glow(3.2,1.4,.1,0xfffbe8,x,14.4,z+.3,root)}
  const ball=meshIn(root,sphOf(.4),0xf6f6f6,3,.45,2);
  const o=regScene('stadium_soccer',{root,cx,big:true,spots:{stand:{x:-1,y:0,z:3,yaw:.4},kick:{x:-1,y:0,z:3,yaw:Math.PI/2}},cam:{pos:[15,11,22],look:[0,1,0]},env:{hemi:.8,sun:.85},bg:0x7ec0ff});
  const loop=(rx,rz,dx,dz)=>[[dx-rx,dz-rz],[dx+rx,dz-rz],[dx+rx,dz+rz],[dx-rx,dz+rz]];
  const A=KIT(0x2a5fa8),Bt=KIT(0xcc2f3f);
  for(let i=0;i<4;i++)addNpc(o,0,0,0,{job:'축구선수',tint:true,path:loop(9-i,5,i*1.5-4,(i%2?3:-3)),sp:2.8+i*.2,d:i*6,outfit:A,age:24});
  for(let i=0;i<4;i++)addNpc(o,0,0,0,{job:'축구선수',tint:true,path:loop(9-i,5,i*1.5-2,(i%2?-3:3)),sp:3+i*.15,d:i*7+3,outfit:Bt,age:25});
  addNpc(o,-12.4,0,Math.PI/2,{job:'축구선수',tint:true,pose:'idle',outfit:KIT(0x3add8a),age:28});addNpc(o,12.4,0,-Math.PI/2,{job:'축구선수',tint:true,pose:'idle',outfit:KIT(0xffa23a),age:30});addNpc(o,2,-1,0,{path:loop(6,3,0,0),sp:2.2,d:0,outfit:REF,age:42});
  o.tick=(T,pose)=>{const k=T*1.6;ball.position.set(Math.sin(k*.7)*7+(pose==='kick'?-1:0),.45+Math.abs(Math.sin(k*3))*(pose==='kick'?.8:.3),Math.cos(k*.5)*3.5+3);};
})();
/* ---- 야구 경기장: 다이아몬드, 외야 펜스와 광고판, 스탠드, 투수와 포수와 심판 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,100,80,0x2f6a3a,0,'concrete');
  const dirt=0xc0956a;
  B(30,.06,30,0x4aaa54,0,.07,-6,{ns:true});
  const dia=B(16,.08,16,dirt,0,.1,0,{ns:true});dia.rotation.y=Math.PI/4;const inf=B(11,.1,11,0x4aaa54,0,.12,-1,{ns:true});inf.rotation.y=Math.PI/4;
  meshIn(root,cylOf(2.3,2.3,.06,24),dirt,0,.14,0,false);
  for(const [x,z] of[[0,-1.6],[8,-8],[-8,-8],[0,-16.2]]){B(1.1,.14,1.1,0xffffff,x,.2,z,{ns:true})}   // 홈·1·3·2루
  B(1.2,.1,.6,0xffffff,0,.2,0,{ns:true});B(.12,.4,.12,0xffd23f,-3,.2,.4);
  // 외야 펜스 + 광고판
  for(let i=0;i<20;i++){const a=-Math.PI*.85+i/19*Math.PI*.7;B(3.6,2.4,.4,[0x2a5fa8,0xcc2f3f,0xffd23f,0x2f9a5a][i%4],Math.sin(a)*34,1.2,-Math.cos(a)*34-8,{ns:false}).rotation.y=-a}
  // 스탠드와 관중
  const cols=[0x2a5fa8,0xf6f6f0,0xcc2f3f];
  for(let r=0;r<6;r++){B(22,.6,1.6,0x4a4a5a,0,.3+r*.6,8+r*1.6);for(let c=0;c<17;c++)B(.6,.7,.45,cols[(r+c)%3],-10+c*1.25,1.1+r*.6,8.2+r*1.6,{ns:true})}
  for(const s of[-1,1])for(let r=0;r<5;r++){B(1.6,.6,16,0x4a4a5a,s*(14+r*1.6),.3+r*.6,-2);for(let c=0;c<12;c++)B(.45,.7,.6,cols[(r+c)%3],s*(14.2+r*1.6),1.1+r*.6,-9+c*1.3,{ns:true})}
  // 전광판
  canvasPlane(14,4,980,280,(c,w,h)=>{c.fillStyle='#0a1a14';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 52px sans-serif";c.fillText('TEAM    1 2 3 4 5 6 7 8 9   R',24,66);c.fillStyle='#ffd23f';c.fillText('HOME     0 1 0 2 0 0 1 0 ·   4',24,140);c.fillText('AWAY     1 0 0 0 1 0 2 0 ·   4',24,214)},root,0,9,-48,0);B(14.4,4.4,.4,0x0a0a12,0,9,-48.3);
  for(const [x,z] of[[-18,-30],[18,-30],[-24,10],[24,10]]){B(.5,13,.5,0x888,x,6.5,z);glow(3,1.4,.4,0xfffbe8,x,13.4,z,root)}
  B(5,1.4,2,0x3a4a6a,-9,.7,3);B(5,1.4,2,0x3a4a6a,9,.7,3);   // 더그아웃
  const ball=meshIn(root,sphOf(.22),0xffffff,0,1.4,-3);
  const o=regScene('stadium_baseball',{root,cx,big:true,spots:{stand:{x:.8,y:0,z:1.2,yaw:Math.PI-.5}},cam:{pos:[13,10.5,6],look:[0,1.2,-5]},env:{hemi:.8,sun:.85},bg:0x7ec0ff});
  const W1=KIT(0xffffff),W2=KIT(0x2a5fa8);W2.cap=0x2a5fa8;W1.cap=0xcc2f3f;
  addNpc(o,0,-3.4,0,{job:'야구선수',tint:true,pose:'shoot',age:28,outfit:Object.assign({},W2)});   // 투수(와인드업)
  addNpc(o,-.2,.9,Math.PI,{job:'야구선수',tint:true,pose:'sit',y:0,scale:.9,age:30,outfit:Object.assign({},W1)});   // 포수
  addNpc(o,.2,2.2,Math.PI,{pose:'idle',age:48,outfit:{top:0x15151c,bottom:0x15151c,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x111,cap:0x15151c}});   // 심판
  for(const [x,z] of[[8,-8.8],[-8,-8.8],[0,-17],[-14,-14],[14,-14],[-4,-12],[4,-12]])addNpc(o,x,z,Math.PI,{job:'야구선수',tint:true,pose:'idle',age:27,outfit:Object.assign({},W2)});
  addNpc(o,0,0,0,{job:'야구선수',tint:true,path:[[8,-8],[0,-16.2],[-8,-8],[0,-1.6]],sp:3,d:2,age:23,outfit:Object.assign({},W1)});   // 주자
  o.tick=(T,pose)=>{const k=(T*.7)%1;ball.position.set(pose==='swing'?Math.sin(T*2)*6:0,1.4+(pose==='swing'?Math.abs(Math.sin(T*2))*3:Math.sin(k*3)*.2),pose==='swing'?-3-(Math.sin(T*2)+1)*8:-3+k*3.8)};
})();
/* ---- 농구 아레나: 실내 코트, 사방 관중석, 점보트론, 치어리더 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=46,D=34,H=14;
  roomShell(root,W,D,H,0x1a1a26,0x14141e,0x2a2a3a,'carpet');
  B(26,.1,15,0xd0903a,0,.06,0,{ns:true});B(4,.02,15,0xbf7a2a,-8,.12,0,{ns:true});B(4,.02,15,0xbf7a2a,8,.12,0,{ns:true});
  const ln=(w,d,x,z)=>B(w,.04,d,0xffffff,x,.14,z,{ns:true});ln(24,.15,0,7);ln(24,.15,0,-7);ln(.15,14,12,0);ln(.15,14,-12,0);ln(.15,14,0,0);
  meshIn(root,cylOf(2,2,.04,24),0xffffff,0,.15,0,false);meshIn(root,cylOf(1.9,1.9,.06,24),0xd0903a,0,.16,0,false);
  for(const s of[-1,1]){B(.2,4.6,.2,0x555,s*12.8,2.3,0);B(.15,.15,1.6,0x555,s*12.2,4.4,0);B(.15,1.8,2.8,0xf6f6f6,s*11.8,4.8,0);B(.15,.9,1.2,0xcc3a2a,s*11.7,4.6,0,{ns:true});B(.15,.15,1.2,0xff7a2a,s*11.3,4.2,0,{ns:true});ln(.15,5.8,s*8.4,0);ln(3,.15,s*10.2,-2.9);ln(3,.15,s*10.2,2.9)}
  const cols=[0xcc2f3f,0x2a5fa8,0xf6f6f0,0xffd23f];
  for(let r=0;r<7;r++){B(30,.6,1.5,0x2a2a3a,0,.3+r*.6,-10-r*1.4);B(30,.6,1.5,0x2a2a3a,0,.3+r*.6,10+r*1.4);for(let c=0;c<24;c++){B(.55,.7,.45,cols[(r+c)%4],-13+c*1.12,1.1+r*.6,-10.2-r*1.4,{ns:true});B(.55,.7,.45,cols[(r*2+c)%4],-13+c*1.12,1.1+r*.6,10.2+r*1.4,{ns:true})}}
  const jt=glow(7,3.4,7,0x1a2aff,0,10.4,0,root);B(7.6,4.2,7.6,0x15151c,0,10.4,0);canvasPlane(6.4,2.4,640,240,(c,w,h)=>{c.fillStyle='#0a0f1c';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 100px sans-serif";c.textAlign='center';c.fillText('86 : 84',w/2,110);c.fillStyle='#fff';c.font="bold 44px sans-serif";c.fillText('4Q  0:12',w/2,190)},root,0,10.4,3.85,0);
  const lights=[];for(const [x,z,c] of[[-9,-8,0xff4a8a],[9,-8,0x4a8aff],[-9,8,0x8aff4a],[9,8,0xffd23f]]){const l=new THREE.PointLight(c,.8,30);l.position.set(x,11,z);root.add(l);lights.push(l)}
  const ball=meshIn(root,sphOf(.4),0xe07a2a,2,.4,2);
  const o=regScene('arena_basketball',{root,cx,big:true,spots:{stand:{x:4,y:0,z:1.6,yaw:Math.PI/2}},cam:{pos:[14,9,16],look:[0,1.4,0]},env:{hemi:.7,sun:.25},bg:0x0a0a12});
  const H1=KIT(0xcc2f3f,0x15151c),H2=KIT(0x2a5fa8,0x15151c);
  const loop=(rx,rz,dx,dz)=>[[dx-rx,dz-rz],[dx+rx,dz-rz],[dx+rx,dz+rz],[dx-rx,dz+rz]];
  for(let i=0;i<4;i++)addNpc(o,0,0,0,{job:'농구선수',tint:true,path:loop(8,4,i-1,0),sp:2.6+i*.2,d:i*8,outfit:H1,age:25});
  for(let i=0;i<4;i++)addNpc(o,0,0,0,{job:'농구선수',tint:true,path:loop(8,4,-i+1,0),sp:2.8+i*.15,d:i*9+4,outfit:H2,age:26});
  addNpc(o,-4,-8,0,{pose:'idle',outfit:REF,age:45});
  for(let i=0;i<4;i++)addNpc(o,-6+i*2.6,9,Math.PI,{pose:'wave',male:false,age:22,outfit:{top:0xff4a8a,bottom:0xff4a8a,jacket:null,tie:null,skirt:true,ribbon:0xffd23f,shoe:0xeee}});
  o.tick=(T,pose)=>{const k=(T*1.1)%1,up=pose==='shoot';ball.position.set(up?lerp(4,11.3,k):2+Math.sin(T)*2,up?.9+Math.sin(k*Math.PI)*4.6:.4+Math.abs(Math.sin(T*4))*.8,up?lerp(1.6,0,k):2);lights.forEach((l,i)=>l.intensity=.6+Math.abs(Math.sin(T*2+i))*.9);setC(jt,[0x1a2aff,0xff2a6a,0x2aff8a][Math.floor(T*.6)%3])};
})();
/* ---- 수영 대회장: 8레인 경기 풀, 스타팅 블록, 관중석, 전광판, 함께 헤엄치는 선수들 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=40,D=26,H=11;
  roomShell(root,W,D,H,0xdfe8f0,0xf0f4f8,0x9ab8d0,'tile');
  const wm=new THREE.MeshLambertMaterial({color:0x4fc0f0,transparent:true,opacity:.9});
  const pool=new THREE.Mesh(geo(24,.2,12),wm);pool.position.set(0,.3,0);root.add(pool);B(25,.6,.5,0xf4f4f0,0,.3,-6.3);B(25,.6,.5,0xf4f4f0,0,.3,6.3);B(.5,.6,13,0xf4f4f0,-12.3,.3,0);B(.5,.6,13,0xf4f4f0,12.3,.3,0);
  for(let i=0;i<9;i++){const z=-5.4+i*1.35;for(let k=0;k<24;k++)B(.5,.14,.14,k%2?0xcc4a4a:0xf4f4f0,-11.5+k,.46,z,{ns:true});if(i<8)B(.02,.02,1,0xffffff,0,.31,z+.67,{ns:true})}
  for(let i=0;i<8;i++){const z=-4.7+i*1.35;B(.9,.6,.9,0x2a2a32,-12.9,.8,z);B(.6,.04,.5,0xf6f6f6,-12.9,1.12,z,{ns:true});canvasPlane(.5,.3,50,30,(c,w,h)=>{c.fillStyle='#2a5fa8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText(String(i+1),w/2,23)},root,-13.4,1.4,z,Math.PI/2)}
  for(let r=0;r<6;r++){B(34,.6,1.5,0x8aa0b8,0,.3+r*.6,-9-r*1.4);for(let c=0;c<26;c++)B(.55,.7,.45,[0x2a5fa8,0xf6f6f0,0xcc2f3f,0xffd23f][(r+c)%4],-16+c*1.25,1.1+r*.6,-9.2-r*1.4,{ns:true})}
  const sb=glow(10,3,.3,0x0a1a3a,0,8,-D/2+.8,root);canvasPlane(9.4,2.6,940,260,(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);c.fillStyle='#4ad8ff';c.font="bold 56px sans-serif";c.textAlign='left';c.fillText('MEN 100m FREE   FINAL',30,70);c.fillStyle='#fff';c.font="bold 44px sans-serif";['1  LANE 4   47.82','2  LANE 5   48.10','3  LANE 3   48.31'].forEach((t,i)=>c.fillText(t,30,130+i*50))},root,0,8,-D/2+.96,0);
  const lanes=[];for(let i=0;i<8;i++)lanes.push(-4.7+i*1.35);
  const myLane=lanes[3];
  const o=regScene('pool_meet',{root,cx,big:true,spots:{stand:{x:-12.9,y:0,z:myLane,yaw:Math.PI/2}},cam:{pos:[12,9,13],look:[0,.8,-1]},env:{hemi:.9,sun:.5},bg:0xdfeaf4});
  o.swimPath=[[-11.4,myLane],[11.4,myLane]];o.swimY=.62;o.swimSp=3.4;
  [0,1,2,4,5,6,7].forEach((i,j)=>addNpc(o,0,0,0,{job:'수영선수·경기',path:[[-11.4,lanes[i]],[11.4,lanes[i]]],follow:[1.8,3.2,-.8,.6,-2,2.6,-1.4][j],swim:true,age:22,male:j%2===0,outfit:(j%2===0?{top:[0x2a5fa8,0xcc2f3f,0x2ad0a0,0xffd23f][j%4],bottom:[0x2a5fa8,0xcc2f3f,0x2ad0a0,0xffd23f][j%4],jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}:swimOut(false))}));
  for(const [x,z,p] of[[-14,5,'idle'],[-14,-5.6,'idle']])addNpc(o,x,z,Math.PI/2,{pose:p,age:40,outfit:REF});
  for(const [x,z] of[[-8,-9.6],[-4,-9.6],[0,-11],[4,-11],[8,-9.6],[-12,-12.4],[10,-12.4]])addNpc(o,x,z,0,{pose:'wave',age:Math.round(rand(16,40)),male:Math.random()<.5});
  o.tick=(T)=>{pool.position.y=.3+Math.sin(T*2)*.02};
})();
