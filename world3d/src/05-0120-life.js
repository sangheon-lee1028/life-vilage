/* ===== 생활 장소: 물류센터 · 예식장 · 공원 · 놀이터 · 의회 · 공항 · 도서관 ===== */
const CASUAL2=(top,bottom)=>({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0});

/* ---- 택배 물류센터 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=13,H=6;
  roomShell(root,W,D,H,0x7a7a82,0xc8ccd4,0x5a5a62,'concrete');
  for(let i=0;i<3;i++){B(14,.3,1.4,0x3a3a42,0,.9+i*0,-1.6+i*3.4);B(14,.08,1.2,0x15151c,0,1.07,-1.6+i*3.4,{ns:true});for(let k=0;k<8;k++)B(1,.8,.8,[0xb08a5a,0xcfb07a,0xa07a4a][(k+i)%3],-6+k*1.7,1.5,-1.6+i*3.4)}
  for(const [x,z] of[[-7,-5],[7,-5.4],[8,-2.4]]){B(2.2,.2,2.2,0x8a6a3a,x,.15,z);for(let r=0;r<3;r++)B(2,.8,2,[0xb08a5a,0xcfb07a][(r)%2],x,.7+r*.82,z)}
  B(2.8,2.4,.2,0xe0b04a,-6,3,-D/2+.1);canvasPlane(2.6,.8,260,80,(c,w,h)=>{c.fillStyle='#e0b04a';c.fillRect(0,0,w,h);c.fillStyle='#3a2a1a';c.font="bold 36px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('상하차 구역',w/2,h/2)},root,-6,3,-D/2+.24);
  const o=regScene('warehouse',{root,cx,spots:{stand:{x:0,y:0,z:.1,yaw:Math.PI+.3}},cam:{pos:[13,8.6,10],look:[0,1.4,-.4]},env:{hemi:.7,sun:.35},bg:0xaab0b8});
  const l=new THREE.PointLight(0xfff4e0,.8,34);l.position.set(0,5.4,0);root.add(l);
  addNpc(o,-4,1.8,Math.PI,{pose:'lift',outfit:{top:0xe0a030,bottom:0x3a3a46,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333}});addNpc(o,5.4,-1.3,Math.PI,{pose:'lift',outfit:{top:0x4a7acc,bottom:0x3a3a46,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333}});
})();
/* ---- 예식장 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=14,H=6.4;
  roomShell(root,W,D,H,0xe8dcc8,0xfaf4ec,0xd8c8a8,'stone');
  B(2.4,.4,D-3,0xf4f0e8,0,.12,.6,{ns:true});B(2.6,.04,D-3,0xcc2f4a,0,.16,.6,{ns:true});
  B(8,.5,3,0x9a7a52,0,.25,-D/2+1.8);B(6,3.6,.3,0xfff8f0,0,2.6,-D/2+.3);for(let i=0;i<10;i++){B(.6,.6,.6,[0xff8fb8,0xfff0f4,0xffd0e0][i%3],-3+i*.65,.8+(i%2)*.4,-D/2+.8,{ns:true});B(.6,.6,.6,[0xfff0f4,0xff8fb8,0xffd0e0][i%3],-3+i*.65,4.4+(i%2)*.2,-D/2+.6,{ns:true})}
  for(const s of[-1,1])for(let r=0;r<5;r++){const x=s*3.6,z=-.8+r*1.7;B(4,.14,.8,0xe8dcc0,x,.55,z);B(4,.7,.14,0xe8dcc0,x,.95,z+.4);for(const dx of[-1.8,1.8])B(.14,.5,.6,0xb8a888,x+dx,.25,z,{ns:true});for(let k=0;k<3;k++)B(.4,.4,.4,[0xff8fb8,0xfff0f4][k%2],x-1.3+k*1.3,.8,z-.1,{ns:true})}
  const o=regScene('wedding',{root,cx,spots:{stand:{x:0,y:0,z:D/2-2,yaw:Math.PI},pulpit:{x:-1.4,y:.5,z:-D/2+2.6,yaw:0}},cam:{pos:[13,9,12.5],look:[0,1.6,-.4]},env:{hemi:.85,sun:.55},bg:0xf6eee6});
  o.vow={m:{x:-1.2,y:.5,z:-D/2+2.6,yaw:0},f:{x:.9,y:.5,z:-D/2+2.6,yaw:0}};   // 주인공이 직접 결혼하는 장면(wave 자세): 주인공 성별과 같은 쪽 신랑·신부 자리에 서고 그쪽 NPC 는 숨긴다
  const l=new THREE.PointLight(0xfff0e0,.8,34);l.position.set(0,5.6,.5);root.add(l);
  o.bride=addNpc(o,.9,-D/2+2.6,0,{pose:'idle',y:.5,male:false,age:26,outfit:{top:0xffffff,jacket:0xffffff,bottom:0xffffff,skirt:true,tie:null,ribbon:null,shoe:0xf0f0f0}});
  o.groom=addNpc(o,-1.2,-D/2+2.6,0,{pose:'idle',y:.5,age:28,outfit:{top:0xffffff,jacket:0x1a1a22,bottom:0x1a1a22,tie:0xffffff,skirt:false,ribbon:null,shoe:0x15151c}});
  addNpc(o,0,-D/2+1.5,0,{pose:'idle',y:.5,age:50,male:true,outfit:{top:0xf6f6f6,jacket:0x4a3a5a,bottom:0x3a3a46,tie:0x7a1f2b,skirt:false,ribbon:null,shoe:0x222}});
  for(const [x,z,m] of[[-3.6,.9,false],[3.6,.9,true],[-3.6,2.6,true],[3.6,4.3,false],[-3.6,4.3,false]])addNpc(o,x,z,Math.PI,{pose:'sit',y:0,male:m,age:Math.round(rand(24,60)),outfit:{top:pick1([0xd9a0b8,0x6a8ab8,0xb86a6a,0x7aa87a]),jacket:0x3a3a46,bottom:0x3a3a46,tie:null,skirt:false,ribbon:null,shoe:0x222}});
})();
/* ---- 공원 (산책 · 반려견 · 벚꽃/눈) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,50,grassMat);
  const pond=new THREE.Mesh(geo(11,.1,8),mat(0x4aa0e0));pond.position.set(6,.05,-3);root.add(pond);B(11.8,.3,.6,0xb0a890,6,.15,-7.3);B(11.8,.3,.6,0xb0a890,6,.15,1.3);B(.6,.3,8.8,0xb0a890,.4,.15,-3);B(.6,.3,8.8,0xb0a890,11.6,.15,-3);
  for(const [x,z] of[[3,-5],[8,-1],[9,-5]])B(1.2,.04,1.2,0x3f9a4a,x,.12,z,{ns:true});
  B(30,.08,2.4,0xe2c9a0,0,.07,6,{ns:true});B(2.4,.08,16,0xe2c9a0,-8,.07,-1,{ns:true});B(30,.08,2.4,0xe2c9a0,0,.07,-9,{ns:true});
  const path=[[-8,6],[10,6],[10,-9],[-8,-9]];
  for(const [x,z,s] of[[-14,-3,1.3],[-12,3,1.2],[-4,-4,1.4],[-5,2,1.2],[14,6,1.1],[0,-12,1.3],[16,-6,1.2],[-14,9,1.2],[2,10,1.1]])treeIn(root,x,z,s);
  for(const [x,z,r] of[[-4,4.4,0],[4,4.4,0],[-6,-7.6,Math.PI],[12,5,Math.PI/2]])benchIn(root,x,z,r);lampIn(root,0,7.4);lampIn(root,-9.4,-3);
  for(const [x,z,c] of[[-2,-1,0xff8fb8],[-1,-2,0xffe08a],[-3,-2.4,0xc78cff],[0,-.4,0xffe08a]]){B(.9,.1,.9,0x3fa84a,x,.1,z,{ns:true});B(.3,.4,.3,c,x-.2,.3,z,{ns:true});B(.3,.5,.3,c,x+.2,.35,z+.1,{ns:true})}
  const o=regScene('park',{root,cx,big:true,spots:{stand:{x:3.4,y:0,z:7.4,yaw:.5}},cam:{pos:[14,11,16],look:[1,1,-2]},env:{hemi:.85,sun:.85},bg:0xbfe4ff,path});
  const dog=new THREE.Group();dog.position.set(0,0,0);root.add(dog);box(.9,.5,.4,0xc89a5a,0,.55,0,dog);box(.4,.4,.4,0xc89a5a,.55,.8,0,dog);box(.3,.14,.3,0x6a4a2a,.78,.78,0,dog,{ns:true});box(.1,.3,.1,0xa07a4a,-.45,.8,0,dog);for(const x of[-.3,.3])for(const z of[-.14,.14])box(.12,.4,.12,0xa07a4a,x,.2,z,dog);o.dog=dog;
  o.tick=(T,pose,me)=>{dog.visible=!petA;if(o.root.visible&&me){const p=me.g.position;dog.position.set(p.x-cx+Math.sin(me.g.rotation.y+2.4)*1.6,0,p.z+Math.cos(me.g.rotation.y+2.4)*1.6);dog.rotation.y=me.g.rotation.y;dog.position.y=Math.abs(Math.sin(T*8))*.08}};
  addNpc(o,0,0,0,{path:[[-8,5.4],[10,5.4],[10,-8.4],[-8,-8.4]],sp:1.3,d:6,male:false});addNpc(o,-4,2.6,-1,{pose:'sit',age:68,y:0,outfit:CASUAL2(0x8a6a4a,0x4a4a56)});
})();
/* ---- 놀이터 (아이와 놀기) ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,44,0xe8d8b0,0,'sand');B(18,.12,14,0xcaa070,0,.06,-1,{ns:true});
  // 미끄럼틀 · 그네 · 시소 · 모래놀이
  B(3,3,3,0xff8a3a,-5,1.5,-6);B(.2,3.4,.2,0xdddddd,-3.6,1.7,-4.6,{ns:true});const sl=B(1.6,.2,4.6,0x4aa0ff,-5,1.5,-3);sl.rotation.x=.55;B(.2,2.6,1,0xdddddd,-6,1.3,-5.6,{ns:true});
  for(const dx of[-1.6,1.6]){B(.2,3.6,.2,0x888,4+dx,1.8,-4);B(.2,3.6,.2,0x888,4+dx,1.8,-6)}B(3.6,.2,.2,0x888,4,3.5,-4);B(3.6,.2,.2,0x888,4,3.5,-6);for(const z of[-4,-6])for(const dx of[-.7,.7]){B(.04,2.6,.04,0x444,4+dx,2.2,z,{ns:true})}
  const swings=[B(.8,.1,.5,0xcc4a4a,3.3,.9,-5,{ns:true}),B(.8,.1,.5,0x4a7acc,4.7,.9,-5,{ns:true})];
  B(4,.2,.6,0xe0b04a,0,.5,3);B(.5,.5,.5,0x666,0,.25,3);B(5,.5,5,0xe8d8a0,7,.25,3);B(.6,.6,.6,0xcc4a4a,6,.75,2.5,{ns:true});B(.6,.4,.6,0x4a7acc,7.5,.7,3.4,{ns:true});
  for(const [x,z,s] of[[-22,4,1.2],[22,-2,1.3],[-20,-14,1.1],[18,16,1.2]])treeIn(root,x,z,s);benchIn(root,-4,8,Math.PI);benchIn(root,10,-8,Math.PI/2);
  const o=regScene('playground',{root,cx,big:true,spots:{stand:{x:-1,y:0,z:6,yaw:Math.PI}},cam:{pos:[13,9,14],look:[0,1,-1]},env:{hemi:.88,sun:.85},bg:0xbfe4ff,path:[[-6,5],[8,5],[8,-1],[-6,-1]]});
  addNpc(o,-1.6,1.4,0,{fam:'kid',famIdx:0,pose:'idle',scale:.55,age:13,male:false,outfit:{top:0xff8fb8,bottom:0x4a7acc,jacket:null,tie:null,skirt:true,ribbon:0xcc4a4a,shoe:0xf0f0f0}});addNpc(o,5.2,2.4,-1,{fam:'kid',famIdx:1,pose:'wave',y:.5,scale:.5,age:13,outfit:{top:0xe0b04a,bottom:0x3a3a46,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333}});
  addNpc(o,0,0,0,{path:[[-5,4.2],[7,4.2],[7,-.2],[-5,-.2]],sp:1.7,d:2,scale:.52,age:13});
  o.tick=(T)=>{swings.forEach((s,i)=>{s.position.z=-5+Math.sin(T*1.6+i)*.9})};
})();
/* ---- 의회: 반원형 의석과 연단 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=20,D=15,H=8;
  roomShell(root,W,D,H,0x6a4a38,0xe2d8c4,0x4a3022,'wood');
  B(8,.6,2.6,0x5a3a28,0,.3,-D/2+1.6);B(3,1.6,1.4,0x3a2418,0,1.4,-D/2+1.6);B(1,1.6,.3,0xcaa75a,0,2.6,-D/2+1.5);B(10,2,.3,0x3a2418,0,3.6,-D/2+.3);
  canvasPlane(5,.8,500,80,(c,w,h)=>{c.fillStyle='#caa75a';c.fillRect(0,0,w,h);c.fillStyle='#3a2418';c.font="bold 40px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('의  회',w/2,h/2)},root,0,5.6,-D/2+.18);
  const seats=[];for(let r=0;r<4;r++){const n=7+r*2,rad=4.2+r*1.7;for(let i=0;i<n;i++){const a=Math.PI*(.12+.76*i/(n-1)),x=Math.cos(a)*rad*1.3-0,z=-Math.sin(a)*rad+3.6+r*.0;const px=Math.cos(a)*rad*1.25,pz=2.4+Math.sin(a)*rad*.7;B(1.2,.14,.9,0x7a2a3a,px,.55+r*.3,pz);B(1.2,.7,.14,0x7a2a3a,px,1+r*.3,pz+.4);B(1.4,.1,.5,0x4a3022,px,.95+r*.3,pz-.5,{ns:true});B(.6,.48,.3,0x2a1c14,px,.24+r*.3,pz+.2,{ns:true});if(r)B(1.4,r*.3,1.14,0x5a3a28,px,r*.15,pz-.05,{ns:true});seats.push({x:px,z:pz,r})}}
  const me=seats.find(s=>s.r===1)||seats[0];
  const o=regScene('assembly',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI,h:.7+me.r*.3},pulpit:{x:0,y:.6,z:-D/2+2.1,yaw:0},stand:{x:0,y:0,z:1,yaw:Math.PI}},cam:{pos:[15,10,13],look:[0,1.8,-.6]},env:{hemi:.75,sun:.4},bg:0xd8cfbc});
  o.me=me;const l=new THREE.PointLight(0xfff0d8,.8,40);l.position.set(0,6.4,0);root.add(l);
  for(const s of seats){if(s===me||RND()<.25)continue;addNpc(o,s.x,s.z,Math.PI,{pose:'sit',y:s.r*.3-.0,age:Math.round(rand(35,64)),male:RND()<.65,outfit:{top:0xffffff,jacket:pick1([0x2d3148,0x3a3f52,0x4a3a3a,0x2f4a5a]),bottom:0x2d3148,tie:pick1([0x7a1f2b,0x2a5fa8,0x2f8a4a]),skirt:false,ribbon:null,shoe:0x222}})}
})();
/* ---- 공항 터미널 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=20,D=14,H=7;
  roomShell(root,W,D,H,0xd8dce4,0xf2f4f8,0xb8c0cc,'tile');
  B(14,4,.2,0x9fd3f2,0,3.6,-D/2);B(14,.3,.3,0x888,0,5.7,-D/2+.2);const plane=new THREE.Group();plane.position.set(1,2.2,-D/2-5);root.add(plane);box(9,1.6,2,0xf6f6f6,0,0,0,plane);box(1.5,1.4,1.6,0xf6f6f6,5,0,0,plane);box(3,.3,6,0xe8e8ee,-.5,-.2,0,plane);box(1,2.4,.3,0xcc2f3f,-4,1.2,0,plane);
  canvasPlane(7,1.2,700,120,(c,w,h)=>{c.fillStyle='#15233f';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 40px Jua,'Malgun Gothic',sans-serif";c.textAlign='left';c.textBaseline='middle';c.fillText('도쿄   10:20   탑승 중',24,36);c.fillStyle='#8fd3ff';c.fillText('파리   13:45   지연',24,86)},root,-5.5,5.2,-D/2+.1);
  for(let r=0;r<3;r++){B(7,.14,1,0x4a5a7a,-4,.55,1+r*2);B(7,.8,.14,0x4a5a7a,-4,1,1.5+r*2);B(.2,.5,.8,0x888,-7.3,.25,1+r*2,{ns:true})}
  B(2,1,.8,0x2a5fa8,6,.5,-1);B(2.4,1.2,.4,0xcfd8e8,6,1.6,-1.6);B(.9,.9,.5,0xcc2f3f,3,.45,3);B(.7,.7,.45,0x2a8a5a,3.6,.35,3.2);B(1,.8,.5,0x7a5a3a,4.6,.4,3.5,{ns:true});
  const o=regScene('airport',{root,cx,spots:{stand:{x:1,y:0,z:4,yaw:.6}},cam:{pos:[14,9.4,11],look:[0,2,-.4]},env:{hemi:.9,sun:.55},bg:0xdfeaf4,path:[[.3,5],[7,5],[7,.6],[.3,.6]]});   /* 걷는 길은 대기 의자(x -7.5~-.5) 오른쪽 */
  const l=new THREE.PointLight(0xfff8f0,.6,40);l.position.set(0,6,1);root.add(l);
  addNpc(o,0,0,0,{path:[[.9,5.6],[7.7,5.6],[7.7,1.2],[.9,1.2]],sp:1.4,d:4});addNpc(o,-4,2.6,Math.PI,{pose:'sit',male:false,age:30});addNpc(o,6,-.1,Math.PI,{job:'승무원',pose:'idle',age:30,male:false,outfit:{top:0xf6f6f6,jacket:0x1a3a6a,bottom:0x1a3a6a,skirt:true,tie:null,ribbon:0xcc2f3f,shoe:0x222}});
  o.tick=(T)=>{plane.position.x=1+Math.sin(T*.1)*.5};
})();
/* ---- 도서관·서점 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=6;
  roomShell(root,W,D,H,0xb89a68,0xf0e6d0,0x8a6a42,'wood');
  for(let i=0;i<5;i++){B(2.6,4.6,.8,0x6a4a2a,-6+i*3,2.3,-D/2+.7);for(let r=0;r<5;r++)for(let k=0;k<6;k++)B(.34,.7,.5,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a,0x9a5acc,0xdd7a3a][(i+r+k)%6],-7+i*3+k*.4,.6+r*.88,-D/2+1.05,{ns:true})}
  B(.2,4.6,6,0x6a4a2a,-W/2+.4,2.3,2);for(let r=0;r<5;r++)for(let k=0;k<12;k++)B(.5,.7,.34,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a,0x9a5acc][(r+k)%5],-W/2+.7,.6+r*.88,-1+k*.4,{ns:true});
  const seats=[];for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-3+c*4,z=-.5+r*3.8;B(3.2,.12,1.8,0xa87a4a,x,1.0,z);for(const dx of[-1.4,1.4])for(const dz of[-.7,.7])B(.12,.95,.12,0x6a4a2a,x+dx,.5,z+dz,{ns:true});B(.3,.6,.3,0xffe9a0,x+1.1,1.4,z,{ns:true});glow(.5,.1,.5,0xfff0b0,x+1.1,1.75,z,root);B(.9,.1,.65,[0xcc4a4a,0x4a7acc][(r+c)%2],x-.6,1.1,z,{ns:true});chair(root,x,z+1.4,0x4a5a7a,0x4a5a7a);seats.push({x,z:z+1.45,r,c})}
  const me=seats.find(s=>s.r===1&&s.c===1);
  const o=regScene('library',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:0,y:0,z:4.8,yaw:Math.PI}},cam:{pos:[12,8,9.5],look:[-.3,1.6,-.4]},env:{hemi:.72,sun:.42},bg:0xe8dcc4});
  o.me=me;const l=new THREE.PointLight(0xffe9c0,.7,30);l.position.set(0,5,1);root.add(l);
  for(const s of seats){if(s===me||RND()<.3)continue;addNpc(o,s.x,s.z,Math.PI,{pose:'study',age:Math.round(rand(15,26)),male:RND()<.5})}
})();
