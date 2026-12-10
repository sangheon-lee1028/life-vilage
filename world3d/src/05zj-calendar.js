/* ===== 학교 행사(수학여행 · 축제 · 졸업식) · 추석 · 운전 연수 · 자동차 장면 ===== */
const SCHU=(c,b)=>({top:0xf4f4f4,jacket:c||0x2a3a5a,bottom:b||0x2a3a5a,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222});
const HANBOK=(top,bot,sk)=>({top,bottom:bot,jacket:null,tie:null,skirt:!!sk,ribbon:null,shoe:0xf4f0e0});
/* ---- 🎤 수학여행 밤 장기자랑 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=13,H=5.6;
  roomShell(root,W,D,H,0x8a6a4a,0x3a2f4a,0x2a2238,'wood');
  B(10,.7,4,0x6a4a2a,0,.35,-4.2);B(10.4,.15,4.4,0x8a5a3a,0,.75,-4.2,{ns:true});
  signT(root,'수학여행 밤 장기자랑',0,4.6,-D/2+.15,7,'#15102a','#ffd23f',0);
  const mb=meshIn(root,sphOf(.55),0xdfe6ff,0,4.2,-3.2);glow(.3,.3,.3,0xffffff,0,4.2,-3.2,root);
  const ls=[];for(const [c,x] of[[0xff4fd8,-4],[0x4fd8ff,4],[0xffd23f,0],[0x7aff9a,-2],[0x8a5aff,2]]){const l=new THREE.PointLight(c,1,14);l.position.set(x,4,-3);root.add(l);ls.push(l)}
  for(const x of[-4.6,4.6])B(.9,2.2,.9,0x1a1a22,x,1.1,-5.6);
  const o=regScene('trip_stage',{root,cx,spots:{stand:{x:0,y:.75,z:-3.6,yaw:0},sit:{x:0,y:.75,z:-3.6,yaw:0}},cam:{pos:[3,8.2,9.6],look:[0,1.4,-3.4]},env:{hemi:.7,sun:.25},bg:0x241a3a});
  o.tick=T=>{mb.rotation.y=T;ls.forEach((l,i)=>{l.intensity=.6+Math.abs(Math.sin(T*2.4+i))*1.2})};
  for(let r=0;r<3;r++)for(let c=0;c<6;c++)addNpc(o,-4.5+c*1.8,.6+r*1.5,Math.PI,{pose:(r+c)%2?'wave':'sit',age:16,male:(r+c)%3>0,outfit:CASUAL(pick1([0xff8fb8,0x4ad0a0,0xffd23f,0x8a9aff,0xf4f4f4]),0x3a3f52)});
})();
/* ---- 🛏️ 수학여행 숙소: 베개 싸움 ---- */
(function(){
  const {root,B,o}=homeScene('trip_room',11,8,3.6,0xc8a878,0xf4ead2,0xb08a58,'wood',null,{stand:{x:0,y:0,z:1,yaw:Math.PI},sit:{x:0,y:0,z:1,yaw:Math.PI}},{pos:[6.6,5.4,6.8],look:[0,1,-.4]},{hemi:.8,sun:.4},0xe8dcc0);
  for(const [x,c] of[[-3.6,0xe8a8c8],[-1.2,0xa8c8e8],[1.2,0xc8e8a8],[3.6,0xf0d8a0]]){B(1.8,.14,4.6,c,x,.1,-.6,{ns:true});B(.9,.2,.6,0xffffff,x,.25,-2.4,{ns:true})}
  const pil=[];for(let i=0;i<4;i++)pil.push(box(.7,.22,.45,[0xffffff,0xffe8f0,0xe8f0ff,0xfff0d8][i],0,1.2,0,root,{ns:true}));
  o.tick=T=>pil.forEach((m,i)=>{m.position.set(Math.sin(T*2+i*1.6)*2.6,1.3+Math.abs(Math.sin(T*3+i))*1.2,Math.cos(T*1.7+i*2)*1.6-.2);m.rotation.set(T*3+i,T*2,0)});
  B(1.6,2,.2,0x6a5a4a,-5.1,1,-3.7);B(3,.9,.1,0xfff4d8,0,2.8,-3.9);
  addNpc(o,-2.4,-1.8,.5,{pose:'wave',age:16,male:true,outfit:PJ(0x8aa8e8)});addNpc(o,2.6,-1.6,-.5,{pose:'wave',age:16,male:false,outfit:PJ(0xe8a8c8)});addNpc(o,-3,1.6,2.4,{pose:'dance',age:16,male:false,outfit:PJ(0xa8e8c8)});addNpc(o,3.2,1.4,-2.4,{pose:'wave',age:16,male:true,outfit:PJ(0xf0d8a0)});
})();
/* ---- 🍢 축제 반 부스 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,44,28,0xc9c3b4,0,'stone');
  const cols=[0xff6a8a,0x4aa8ff,0xffd23f,0x9be07a,0xb08aff];
  for(let i=0;i<5;i++){const x=-12+i*6,cc=cols[i];B(4.6,.15,3,cc,x,3,-5.4);for(const dx of[-2.1,2.1])B(.14,3,.14,0xcfcfcf,x+dx,1.5,-4.1,{ns:true});B(4.4,1,1.3,0xf4f0e0,x,.5,-4.2);B(4.4,.1,1.5,0xc8a878,x,1.05,-4.2,{ns:true});
    signT(root,['분식','츄러스','팥빙수','핫도그','타로'][i],x,3.7,-4.3,3,'#'+cc.toString(16).padStart(6,'0'),'#fff',0);for(let k=0;k<5;k++)glow(.2,.2,.2,[0xffe08a,0xff8fb8,0xfff6d0][k%3],x-1.8+k*.9,3.2,-4,root)}
  for(let i=0;i<8;i++){const m=meshIn(root,sphOf(.3),[0xff6a8a,0xffd23f,0x4aa8ff,0x9be07a][i%4],-14+i*4,4.8,1);B(.02,1.6,.02,0xdddddd,-14+i*4,4,1,{ns:true})}
  for(const x of[-17,17])treeIn(root,x,-1,1,0xe8a838,0xf0b848);
  const o=regScene('school_booth',{root,cx,big:true,spots:{stand:{x:0,y:0,z:-5.4,yaw:0}},cam:{pos:[3,5,8.2],look:[0,1.2,-3.8]},env:{hemi:.92,sun:.7},bg:0xbfe4ff});
  const st=steam(root,0,1.2,-4.4,3,0xf4f4f0,.8,.15,.12);o.tick=T=>st(T);
  const AP=(c)=>({top:c,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee});
  addNpc(o,-1.4,-4.8,0,{pose:'idle',age:16,male:false,outfit:AP(0xffd23f)});addNpc(o,1.4,-4.8,0,{pose:'wave',age:16,male:true,outfit:AP(0xff6a8a)});
  for(let i=0;i<5;i++)addNpc(o,-1.2+(i%3)*.7,-2.8+Math.floor(i/3)*-.1+i*.9,Math.PI,{pose:'idle',age:16+i%3,male:i%2>0,outfit:SCHU(i%2?0x2a3a5a:0x3a2a4a)});
  addNpc(o,0,0,0,{path:[[-12,5],[12,5]],sp:1.1,d:2,age:16,male:false});addNpc(o,0,0,0,{path:[[12,6.2],[-12,6.2]],sp:.9,d:6,age:17,male:true});
})();
/* ---- 🎭 축제 무대 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,44,28,0x4a4a56,0,'asphalt');
  B(12,1,5,0x2a2a38,0,.5,-6);B(12.4,.12,5.4,0x8a5aff,0,1.02,-6,{ns:true});B(13,.3,.3,0x888,0,6.2,-8.2,{ns:true});for(const x of[-6.4,6.4])B(.3,6,.3,0x888,x,3,-8.2,{ns:true});
  signT(root,'우리학교 가을 축제',0,5.4,-8.3,7,'#15102a','#ffd23f',0);
  const ls=[];for(const [c,x] of[[0xff4fd8,-4],[0x4fd8ff,4],[0xffd23f,0],[0x7aff9a,-2],[0x8a5aff,2]]){const l=new THREE.PointLight(c,1.2,16);l.position.set(x,5.4,-5);root.add(l);ls.push(l);glow(.4,.4,.4,c,x,5.9,-7,root)}
  for(const x of[-5.5,5.5])B(.9,2.6,.9,0x15151c,x,1.3+.5,-4);
  const o=regScene('school_stage',{root,cx,big:true,spots:{stand:{x:0,y:1.05,z:-5.6,yaw:0},sit:{x:0,y:1.05,z:-5.6,yaw:0}},cam:{pos:[4,5.6,9.6],look:[0,2,-5]},env:{hemi:.3,sun:.1},bg:0x0c0a1c});
  o.tick=T=>ls.forEach((l,i)=>{l.intensity=.7+Math.abs(Math.sin(T*2.6+i))*1.4});
  for(let r=0;r<3;r++)for(let c=0;c<8;c++)addNpc(o,-6.3+c*1.8+(r%2)*.5,-2+r*1.4,Math.PI,{pose:(r+c)%3?'wave':'dance',age:16,male:(r*c)%2>0,outfit:SCHU(c%2?0x2a3a5a:0x3a2a4a)});
  addNpc(o,-2.4,-6.2,0,{pose:'dance',y:1.05,age:16,male:false});addNpc(o,2.4,-6.2,0,{pose:'dance',y:1.05,age:16,male:true});
})();
/* ---- 🎓 졸업식 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,46,28,0xc9c3b4,0,'stone');
  B(30,7,1.6,0xe8d8b0,0,3.5,-11);for(let i=0;i<8;i++)B(2,2.2,.2,0x9fd3f2,-12+i*3.4,4.2,-10.1,{ns:true});
  signT(root,'졸업을 축하합니다',0,6.2,-10.1,10,'#fff','#2a5fa8',0);
  for(let i=0;i<9;i++){meshIn(root,sphOf(.4),[0xff6a8a,0xffd23f,0x4aa8ff,0x9be07a,0xb08aff][i%5],-6+i*1.5,5.4+Math.sin(i)*.3,-9.8)}
  B(.12,2.6,.12,0xcfcfcf,-6,1.3,-6);B(.12,2.6,.12,0xcfcfcf,6,1.3,-6);B(12.3,.3,.2,0xff8fb8,0,2.6,-6,{ns:true});   // 꽃 아치
  for(const x of[-5,-3,3,5]){B(.5,.4,.5,0xb06a3a,x,.2,-1.5);for(let k=0;k<4;k++)meshIn(root,sphOf(.2),[0xff6a8a,0xffd23f,0xffffff,0xb08aff][k],x-.2+k*.14,.55,-1.5)}
  for(const [x,z] of[[-16,-4],[16,-4]])treeIn(root,x,z,1.1,0xff9ab8,0xffb8d0);
  const o=regScene('graduation',{root,cx,big:true,spots:{stand:{x:0,y:0,z:.2,yaw:0}},cam:{pos:[3.4,3.8,8.6],look:[0,1.4,-.4]},env:{hemi:.95,sun:.8},bg:0xcfeaff});
  addNpc(o,-2.6,.4,.3,{pose:'wave',age:46,male:false,outfit:CASUAL(0xc88aa0,0x4a4a56)});addNpc(o,2.7,.4,-.3,{pose:'wave',age:49,male:true,outfit:{top:0x4a5a7a,jacket:0x2a3040,bottom:0x2a3040,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222}});
  addNpc(o,-1.2,1.6,.2,{pose:'peace',age:17,male:false,outfit:SCHU(0x2a3a5a)});addNpc(o,1.3,1.8,-.2,{pose:'peace',age:17,male:true,outfit:SCHU(0x2a3a5a)});addNpc(o,4.6,-1.4,-.8,{pose:'idle',age:40,male:false,outfit:CASUAL(0xffffff,0x3a3f52)});
  addNpc(o,0,0,0,{path:[[-10,6],[10,6]],sp:1,d:3,age:16,male:true,outfit:SCHU(0x3a2a4a)});
})();
/* ---- 🌕 추석: 거실 상차림 ---- */
(function(){
  const {root,B,o}=homeScene('chuseok',15,11,4.6,0xc8a070,0xf8ecd0,0xb08a58,'wood',null,{sit:{x:-2,y:0,z:2.5,yaw:Math.PI},stand:{x:-2,y:0,z:3.2,yaw:Math.PI}},{pos:[10,7.4,8.8],look:[0,1.1,0]},{hemi:.75,sun:.4},0xe8d8b8);
  B(6,.14,2.6,0x6a3a22,0,1.0,0);for(const [dx,dz] of[[-2.8,-1.1],[2.8,-1.1],[-2.8,1.1],[2.8,1.1]])B(.16,1,.16,0x4a2a16,dx,.5,dz,{ns:true});
  for(let i=0;i<6;i++){B(.7,.1,.5,0xf4f4f0,-2.4+i*.95,1.1,-.5,{ns:true});B(.5,.12,.4,[0xe8b04a,0xf0e8d0,0xcc4a4a,0x8a5a3a,0x7ab87a,0xf4d8a0][i],-2.4+i*.95,1.18,-.5,{ns:true})}
  for(let i=0;i<5;i++){B(.9,.1,.6,0xffffff,-2+i*1,1.1,.7,{ns:true});for(let k=0;k<4;k++)meshIn(root,sphOf(.13),k%2?0xf4f0e0:0xd8f0c8,-2.3+i*1+k*.2,1.25,.7)}   // 송편
  for(let i=0;i<4;i++)meshIn(root,sphOf(.22),i%2?0xe88a3a:0xc84a4a,-.9+i*.6,1.3,.1);   // 과일
  for(const x of[-4.6,0,4.6])for(const z of[-2.6,2.8]){B(.9,.14,.9,0x8a4a3a,x,.45,z,{ns:true})}
  const win=B(.2,2.6,3.4,0x1a2a4a,-7.3,2.5,-1,{ns:true});const moon=glow(.1,1.4,1.4,0xfff2b0,-7.2,2.9,-1,root);
  signT(root,'즐거운 한가위',2.6,3.6,-5.4,3,'#c84a4a','#fff',0);
  const lt=new THREE.PointLight(0xffe2b0,.9,24);lt.position.set(0,3.8,.5);root.add(lt);
  addNpc(o,-1.2,-2,0,{pose:'sit',age:72,male:false,hair:0xd8d8dc,outfit:HANBOK(0xe8a8c0,0xe8a8c0,true)});addNpc(o,1.2,-2,0,{pose:'sit',age:75,male:true,hair:0xd8d8dc,outfit:HANBOK(0x8aa8c8,0x8aa8c8)});
  addNpc(o,3.8,.4,-Math.PI/2,{pose:'sit',age:49,male:true,outfit:CASUAL(0x6a8aa8,0x3a3f52)});addNpc(o,-4.2,.4,Math.PI/2,{pose:'sit',age:46,male:false,outfit:HANBOK(0xc8b0e8,0xe8c8f0,true)});
  addNpc(o,2,2.6,Math.PI,{pose:'sit',age:9,male:false,outfit:HANBOK(0xff8fb8,0xff8fb8,true)});
})();
/* ---- 🚗 자동차 (열린 지붕형: 운전석 사람이 보인다) ---- */
function carBody(g,c,x,z,yaw,open){
  const q=new THREE.Group();q.position.set(x,0,z);q.rotation.y=yaw||0;g.add(q);
  const bx=(w,h,d,col,px,py,pz,op)=>box(w,h,d,col,px,py,pz,q,op||{ns:true});
  bx(2.4,.55,4.8,c,0,.55,0);bx(2.2,.2,1.2,c,0,.9,-1.8);   // 차체 · 본네트
  bx(.12,.9,2.4,0xbfe4ff,0,1.1,-.7);q.children[q.children.length-1].material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.45});q.children[q.children.length-1].rotation.x=-.35;   // 앞유리
  for(const sx of[-1.25,1.25])for(const sz of[-1.5,1.5])bx(.3,.7,.7,0x15151c,sx,.35,sz);   // 바퀴
  glow(.5,.2,.1,0xfff2b0,-.8,.8,-2.42,q);glow(.5,.2,.1,0xfff2b0,.8,.8,-2.42,q);glow(.5,.2,.1,0xff3a3a,-.8,.8,2.42,q);glow(.5,.2,.1,0xff3a3a,.8,.8,2.42,q);
  if(!open){bx(2.2,.9,2.2,c,0,1.4,.6);const gl=bx(2.2,.7,2.3,0xbfe4ff,0,1.45,.6);gl.material=new THREE.MeshLambertMaterial({color:0xbfe4ff,transparent:true,opacity:.4});bx(2.3,.1,2.3,c,0,1.9,.6)}
  return q}
function openSeats(g,x,z){const bx=(w,h,d,c,px,py,pz)=>box(w,h,d,c,x+px,py,z+pz,g,{ns:true});for(const sx of[-.6,.6]){bx(.8,.3,.8,0x3a3f4a,sx,.7,.9);bx(.8,.8,.2,0x3a3f4a,sx,1.1,1.35)}bx(.1,.1,.1,0x222,-.6,1.2,-.1);const w=bx(.6,.06,.6,0x222,-.6,1.3,.15);w.rotation.x=-.9}
(function(){   // 📘 운전면허 학원 코스
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,50,34,0x6a6a72,0,'asphalt');
  for(let i=0;i<14;i++)B(.2,.02,2.6,0xffffff,-12+i*1.9,.03,-5,{ns:true});
  for(let i=0;i<8;i++){meshIn(root,coneOf(.3,.7,10),0xff7a2a,-8+i*2.2,.35,-1.6);meshIn(root,coneOf(.3,.7,10),0xff7a2a,-8+i*2.2,.35,1.6)}
  B(5,.1,3,0xf4f4f0,9,.05,5,{ns:true});B(.1,2.2,.1,0x888,-12,1.1,-8,{ns:true});B(1.6,1,.1,0x2a8a5a,-12,2.4,-8,{ns:true});
  signT(root,'운전면허 학원',-9,3.2,-8.2,5,'#2a8a5a','#fff',0);B(7,3,4,0xe8e0d0,-9,1.5,-11);B(7.4,.3,4.4,0x8a4a3a,-9,3.1,-11);
  for(const x of[-14,14])treeIn(root,x,-6,1,0x4a9a4a,0x3a8a3a);
  const g=new THREE.Group();root.add(g);carBody(g,0xf4f4f0,0,0,0,true);openSeats(g,0,0);
  signT(g,'연 수 중',0,1.7,2.5,1.4,'#ffd23f','#222',0);
  const o=regScene('driving_school',{root,cx,big:true,spots:{sit:{x:-.6,y:0,z:.9,yaw:Math.PI,h:.62},stand:{x:-4,y:0,z:2,yaw:.6}},cam:{pos:[4.4,3.6,-4.8],look:[-.2,1.3,.5]},env:{hemi:.9,sun:.8},bg:0xbfe4ff});
  addNpc(o,.6,.9,Math.PI,{pose:'sit',y:.62-.0,age:48,male:true,outfit:{top:0x4a6a9a,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222}});
  addNpc(o,8,6,Math.PI,{pose:'idle',age:30,male:false});
})();
(function(){   // 🛣️ 드라이브: 풍경이 뒤로 흘러간다
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,80,0x6ab85a,0,'grass');B(6,.05,80,0x3a3a44,0,.03,0,{ns:true});for(let i=0;i<20;i++)B(.2,.02,1.4,0xffe08a,0,.06,-35+i*4,{ns:true});
  const sx=[];for(let i=0;i<16;i++){const side=i%2?1:-1,t=treeIn(root,side*(5+Math.random()*3),-30+i*4,1.1);sx.push(t)}
  for(let i=0;i<6;i++){const m=lampIn(root,i%2?4:-4,-30+i*10)}
  const sun=new THREE.Mesh(sphOf(4),new THREE.MeshBasicMaterial({color:0xffe0a0}));sun.position.set(10,8,-38);root.add(sun);
  const g=new THREE.Group();root.add(g);carBody(g,0xe85a3a,0,0,0,true);openSeats(g,0,0);
  const o=regScene('car_drive',{root,cx,big:true,spots:{sit:{x:-.6,y:0,z:.9,yaw:Math.PI,h:.62},stand:{x:-3,y:0,z:3,yaw:Math.PI}},cam:{pos:[4.6,3.2,-4.6],look:[-.2,1.4,.4]},env:{hemi:.9,sun:.8},bg:0xbfe4ff});
  o.couple={side:-1.2,back:0};
  o.tick=T=>{sx.forEach((t,i)=>{t.position.z=((i*4+T*12)%64)-32})};
})();
(function(){   // 💥 접촉사고
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,56,34,0x6a6a72,0,'asphalt');for(let i=0;i<12;i++)B(.2,.02,1.8,0xffe08a,-12+i*3,.03,0,{ns:true});
  B(60,.2,.4,0x9a9aa2,0,.1,-7,{ns:true});for(const x of[-14,12])treeIn(root,x,-10,1,0x4a9a4a,0x3a8a3a);
  const g=new THREE.Group();root.add(g);carBody(g,0xe85a3a,-1.2,2.4,Math.PI/2,false);carBody(g,0x3a6ac8,2.8,2.1,Math.PI/2+.08,false);
  const h1=glow(.4,.4,.2,0xffb040,-1.2,1.5,5,root),h2=glow(.4,.4,.2,0xffb040,1.4,1.5,4.6,root);
  signT(root,'△',0,.9,4.4,1.2,'#ff3a3a','#fff',0);
  const o=regScene('car_fender',{root,cx,big:true,spots:{stand:{x:-2.6,y:0,z:.2,yaw:.5}},cam:{pos:[7,8.4,11.6],look:[.4,.8,1.6]},env:{hemi:.85,sun:.7},bg:0xcfdcea});
  o.tick=T=>{const f=Math.sin(T*6)>0;setC(h1,f?0xffb040:0x503010);setC(h2,f?0x503010:0xffb040)};
  addNpc(o,2,.2,-2.4,{pose:'wave',age:44,male:true,outfit:{top:0x6a7a8a,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222}});
})();
(function(){   // 🔧 정비소
  const {root,B,o}=homeScene('car_garage',16,10,5,0x7a7a82,0xc8c8d0,0x5a5a62,'concrete',null,{stand:{x:-4.2,y:0,z:2.4,yaw:Math.PI/3}},{pos:[10.4,7,9.6],look:[0,1.4,-.6]},{hemi:.7,sun:.35},0x8a8a92);
  const g=new THREE.Group();g.position.y=1.6;root.add(g);carBody(g,0x3a6ac8,0,-1,Math.PI/2,false);B(.3,1.6,.3,0x888,-2,.8,-1);B(.3,1.6,.3,0x888,2,.8,-1);
  B(6,.2,.6,0xe0b030,0,.1,3.4,{ns:true}).visible=false;
  B(.2,2.6,6,0x9a6a3a,-7.7,1.6,-.4);for(let r=0;r<3;r++)for(let i=0;i<6;i++)B(.2,.3,.6,[0xcc4a4a,0x4a7acc,0xe0b04a,0x888][(r+i)%4],-7.4,1+r*.8,-2.6+i*.9,{ns:true});
  for(let i=0;i<4;i++)B(1,.35,1,0x15151c,5.6,.2+i*.36,-3.4+(i%2)*.1,{ns:true});
  signT(root,'정비 · 점검',3.6,3.2,-4.9,3.4,'#c84a2a','#fff',0);
  const lt=new THREE.PointLight(0xffffff,.9,24);lt.position.set(0,4.4,0);root.add(lt);
  addNpc(o,-1.2,2.6,Math.PI,{pose:'idle',age:42,male:true,outfit:{top:0x3a5a8a,bottom:0x3a5a8a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222}});
})();
