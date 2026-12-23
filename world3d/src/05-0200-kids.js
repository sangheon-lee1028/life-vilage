/* ===== 아이 전용 장면 6곳: 아기방 · 놀이방 · 어린이집 · 가족 식사 · 생일 파티 · 운동회 ===== */
const KID=(top,bottom,skirt)=>({top,bottom,jacket:null,tie:null,skirt:!!skirt,ribbon:skirt?0xcc4a6a:null,shoe:0xf0f0f0});
const kidNpc=(o,x,z,yaw,pose,top,bottom,skirt,y,famIdx)=>addNpc(o,x,z,yaw,Object.assign({pose,scale:.5,age:13,male:!skirt,y:y,outfit:KID(top,bottom,skirt)},famIdx!==undefined?{fam:'kid',famIdx}:{}));   // famIdx: 우리 집 아이 자리(0=첫째)
const PARENT=(top,bottom)=>({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333});
/* ---- 아기방: 아기 침대 · 모빌 · 야간 조명 · 흔들의자 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=9,D=8,H=4.2;
  roomShell(root,W,D,H,0xe8d8c0,0xdbe8f4,0xf4e8d8,'wood');
  for(let i=0;i<14;i++)glow(.18,.18,.18,0xfff2b0,-3.6+(i%7)*1.2,2.4+Math.floor(i/7)*.9+(i%3)*.15,-D/2+.1,root);   // 벽 별 스티커
  canvasPlane(2.2,.9,220,90,(c,w,h)=>{c.fillStyle='#fff6e8';c.fillRect(0,0,w,h);c.fillStyle='#e89aa8';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('우리 아기방',w/2,h/2)},root,-2.4,3.4,-D/2+.08);
  // 아기 침대 (창살)
  B(2.4,.12,3.4,0xf4e8d8,2,.6,-1.8);for(let i=0;i<9;i++){B(.08,1,.08,0xf4e8d8,.9+i*.28,1.1,-3.4,{ns:true});B(.08,1,.08,0xf4e8d8,.9+i*.28,1.1,-.2,{ns:true})}for(const z of[-3.4,-.2])B(2.4,.1,.1,0xf4e8d8,2,1.6,z,{ns:true});
  B(2.2,.2,3.2,0xcfe4f8,2,.78,-1.8);B(.1,1,3.4,0xf4e8d8,.8,1.1,-1.8,{ns:true});B(.1,1,3.4,0xf4e8d8,3.2,1.1,-1.8,{ns:true});
  const mob=new THREE.Group();mob.position.set(2,3.4,-1.8);root.add(mob);box(.06,1.4,.06,0xd8c8a8,0,-.7,0,mob);for(let i=0;i<4;i++){const a=i*Math.PI/2;box(.06,.7,.06,0xd8c8a8,Math.cos(a)*.8,-.35,Math.sin(a)*.8,mob,{ns:true});box(.34,.34,.34,[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a][i],Math.cos(a)*.8,-.9,Math.sin(a)*.8,mob,{ns:true})}
  // 흔들의자 · 장난감 상자 · 기저귀 교환대 · 야간 조명
  B(1.4,.18,1.2,0xc8a878,-2.6,.5,1.8);B(1.4,1.1,.18,0xc8a878,-2.6,1.1,2.3);for(const z of[1.4,2.2])B(.1,.3,1.8,0xa88858,-2.6,.15,z-.4,{ns:true}).visible=false;
  B(1.6,.9,1,0xf4e8d8,-3.2,.45,-2.8);B(1.5,.1,.8,0xa8d8c8,-3.2,.95,-2.8,{ns:true});for(let i=0;i<3;i++)B(.3,.3,.3,[0xff8fb8,0xffd23f,0x8fd3ff][i],-3.6+i*.4,1.15,-2.8,{ns:true});
  B(1.2,.7,.9,0xd8a878,-.6,.35,3);B(.5,.5,.5,0xff8fb8,-.8,.95,3,{ns:true});B(.3,.3,.3,0xffd23f,-.3,.9,3,{ns:true});
  const nl=glow(.26,.26,.26,0xffe09a,4,1.3,-3.4,root);B(.4,.5,.4,0xf4e8d8,4,.6,-3.4);
  const o=regScene('nursery',{root,cx,spots:{sit:{x:-2.6,y:0,z:1.95,yaw:Math.PI,h:.7},stand:{x:0,y:0,z:.6,yaw:.8}},cam:{pos:[7.8,5.6,6.4],look:[.4,1.2,-1.2]},env:{hemi:.6,sun:.3},bg:0xf4ece0});
  const l=new THREE.PointLight(0xffe0b0,.7,16);l.position.set(0,3,0);root.add(l);
  addNpc(o,2,-1.8,0,{pose:'sleep',scale:.33,y:.9,age:13,fam:'baby'});
  o.tick=(T)=>{mob.rotation.y=T*.5;nl.scale.setScalar(1+Math.sin(T*2)*.08)};
})();
/* ---- 놀이방: 매트 · 블록 · 그림 · 책 · 주방 놀이 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.4;
  roomShell(root,W,D,H,0xcfe4c8,0xfff6e0,0xe8c878,'wood');
  const cols=[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a];
  for(let i=0;i<9;i++)B(1.2,.08,1.2,cols[i%4],-1.8+(i%3)*1.2,.06,-.4+Math.floor(i/3)*1.2,{ns:true});   // 퍼즐 매트
  for(let i=0;i<7;i++)B(.5,.5,.5,cols[i%4],2.4+(i%3)*.52,.3+Math.floor(i/3)*.5,1.4-(i%2)*.1,{ns:true});   // 쌓은 블록
  B(1.8,1.8,.12,0xffffff,-4.4,1.9,-3.9);canvasPlane(1.7,1.7,170,170,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#e0302a';c.beginPath();c.arc(60,70,34,0,7);c.fill();c.fillStyle='#4a9aff';c.fillRect(100,80,50,60);c.fillStyle='#3f9a4a';c.beginPath();c.moveTo(20,150);c.lineTo(70,110);c.lineTo(120,150);c.fill()},root,-4.4,1.9,-3.82);B(.1,2.4,.1,0x8a6a3a,-5.1,1.2,-3.6,{ns:true});B(.1,2.4,.1,0x8a6a3a,-3.7,1.2,-3.6,{ns:true});
  B(1.4,.12,1.2,0xe8c878,-3.4,.7,.6);for(const [dx,dz] of[[-.55,-.45],[.55,-.45],[-.55,.45],[.55,.45]])B(.1,.65,.1,0xc8a858,-3.4+dx,.34,.6+dz,{ns:true});B(.4,.05,.4,0xff8fb8,-3.6,.76,.6,{ns:true});B(.3,.05,.3,0x4a9aff,-3.1,.76,.7,{ns:true});
  B(2.4,1.1,.7,0xfff0f0,3.8,.55,-3.7);B(.5,.5,.1,0x15151c,3.2,1,-3.3,{ns:true});B(.4,.3,.4,0xcc4a4a,4,1.25,-3.7,{ns:true});B(.5,.2,.5,0xc0c4cc,4.5,1.15,-3.7,{ns:true});
  B(.6,1.2,2.8,0xe8c878,-W/2+.4,.6,2);for(let r=0;r<2;r++)for(let k=0;k<7;k++)B(.34,.5,.3,cols[(r+k)%4],-W/2+.7,.3+r*.55,.7+k*.38,{ns:true});
  meshIn(root,sphOf(.7),0xff8fb8,4.4,.7,3.2);meshIn(root,sphOf(.55),0x8fd3ff,3.4,.55,3.8);
  const o=regScene('kidsroom',{root,cx,spots:{sit:{x:-3.4,y:0,z:1.6,yaw:Math.PI,h:.5},stand:{x:.6,y:0,z:1.6,yaw:Math.PI+.6}},cam:{pos:[9,6.2,7.8],look:[0,1.1,-.4]},env:{hemi:.85,sun:.5},bg:0xfff4e0});
  const l=new THREE.PointLight(0xfff4e0,.7,24);l.position.set(0,3.8,0);root.add(l);
  kidNpc(o,-3.4,-.2,0,'study',0xffd23f,0x4a7acc,false,0,0);kidNpc(o,1.6,.2,Math.PI,'idle',0xff8fb8,0x4a7acc,true,undefined,1);kidNpc(o,3.2,-1.6,.6,'idle',0x8fd3ff,0x3a3f52,false);
})();
/* ---- 어린이집: 낮은 책상 · 벽화 · 사물함 · 선생님 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=15,D=10,H=4.6;
  roomShell(root,W,D,H,0xf4e0a8,0xfff8e8,0xffb84a,'wood');
  canvasPlane(9,2.6,900,260,(c,w,h)=>{c.fillStyle='#bfe8ff';c.fillRect(0,0,w,h);c.fillStyle='#8fd87a';c.fillRect(0,170,w,90);const pals=[['#ff8f6a',90],['#ffd23f',260],['#8f6aff',430],['#ff6aa8',600],['#6aa8ff',770]];pals.forEach(([col,x])=>{c.fillStyle=col;c.beginPath();c.arc(x,130,46,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-14,120,8,0,7);c.arc(x+14,120,8,0,7);c.fill();c.fillStyle='#333';c.beginPath();c.arc(x-14,121,3,0,7);c.arc(x+14,121,3,0,7);c.fill()});c.fillStyle='#fff';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('해님반 친구들',w/2,60)},root,0,3.2,-D/2+.1);
  for(let i=0;i<8;i++)B(1.5,1.6,.9,[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a][i%4],-5.6+i*1.6,.8,-4.5);
  for(const [x,z,c] of[[-4,.4,0xff8fb8],[-.6,.2,0xffd23f],[2.8,.4,0x8fd3ff],[-3,3.2,0x9be07a],[.6,3.2,0xff8fb8],[4,3.4,0xffd23f]]){B(1.9,.1,1.2,0xe8c878,x,.62,z);for(const [dx,dz] of[[-.8,-.5],[.8,-.5],[-.8,.5],[.8,.5]])B(.1,.58,.1,c,x+dx,.3,z+dz,{ns:true});B(.5,.5,.5,c,x-.5,.3,z+1,{ns:true});B(.5,.5,.5,c,x+.5,.3,z+1,{ns:true})}
  B(4,.06,3,0xcfe4f8,4,.04,-1.4,{ns:true});B(1,.7,1,0xff8fb8,3.3,.4,-1.4,{ns:true});B(.8,.5,.8,0xffd23f,4.4,.3,-1.2,{ns:true});
  B(1.6,2.4,.5,0xe8c878,6.6,1.2,1);for(let r=0;r<3;r++)B(1.4,.1,.4,0x8a6a3a,6.6,.5+r*.8,1,{ns:true});
  const o=regScene('daycare',{root,cx,spots:{stand:{x:.4,y:0,z:5.4,yaw:Math.PI},sit:null},cam:{pos:[11.5,7.6,10.4],look:[0,1.3,-.2]},env:{hemi:.9,sun:.5},bg:0xfff4dc});
  const l=new THREE.PointLight(0xfff4e0,.7,28);l.position.set(0,4,1);root.add(l);
  addNpc(o,-2,4.4,Math.PI,{job:'어린이집 교사',pose:'idle',age:27,male:false,outfit:{top:0xffd23f,bottom:0x4a4a56,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0}});
  kidNpc(o,-4,1.1,Math.PI,'idle',0xff8fb8,0x4a7acc,true);kidNpc(o,-.6,.8,Math.PI,'idle',0xffd23f,0x4a7acc,false);kidNpc(o,2.8,1.1,Math.PI,'idle',0x8fd3ff,0x3a3f52,false);kidNpc(o,3.8,-1.2,1,'idle',0x9be07a,0x3a3f52,true);kidNpc(o,-3,4,Math.PI,'idle',0xcc4a4a,0x4a7acc,true);
})();
/* ---- 가족 식사: 식탁 · 배우자 · 아이들 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.6;
  roomShell(root,W,D,H,0xd8b888,0xfff4e4,0xe8c8a0,'wood');
  B(2.6,3,.2,0xffffff,-2,3,-D/2);B(2.2,2.6,.1,0xbfe4ff,-2,3,-D/2+.06,{ns:true});B(.8,3,.2,0xf4b8a8,-3.6,3,-D/2+.15,{ns:true});B(.8,3,.2,0xf4b8a8,-.4,3,-D/2+.15,{ns:true});
  B(3.4,1.1,.9,0xf4f0e8,3.8,.55,-3.8);B(3.5,.1,1,0x8a8a92,3.8,1.15,-3.8);B(.9,1.1,.7,0xe8eaee,5.6,.55,-3.8);B(.7,.3,.5,0xcc4a4a,3.4,1.35,-3.8,{ns:true});
  // 식탁 + 반찬
  B(3.8,.14,2,0xc8a070,0,1.0,0);for(const [dx,dz] of[[-1.7,-.8],[1.7,-.8],[-1.7,.8],[1.7,.8]])B(.14,.95,.14,0x8a6a3a,dx,.5,dz,{ns:true});
  B(2.6,.04,1.4,0xfff4f4,0,1.09,0,{ns:true});for(const [x,z,c] of[[-.8,0,0xcc4a4a],[0,-.3,0x3f9a4a],[.8,.2,0xe0b04a],[0,.4,0xf4e8d0],[-.3,.1,0x8a5a2b],[.3,-.4,0xff8f6a]])B(.5,.14,.4,c,x,1.18,z,{ns:true});
  for(const [x,z,pc] of[[-1.2,-1.5,0x4a7acc],[1.2,-1.5,0xcc4a6a]])chair(root,x,z,pc,pc);
  chair(root,-1.2,1.5+0,0x8a5a2b,0x8a5a2b);chair(root,1.2,1.5,0x8a5a2b,0x8a5a2b);
  const o=regScene('familymeal',{root,cx,spots:{sit:{x:-1.2,y:0,z:-1.55,yaw:0,h:.54},stand:{x:3,y:0,z:1.4,yaw:Math.PI}},cam:{pos:[8.4,6.6,8],look:[0,1.2,-.2]},env:{hemi:.85,sun:.5},bg:0xfff0dc});
  const l=new THREE.PointLight(0xffe0b0,.9,22);l.position.set(0,3.6,0);root.add(l);
  addNpc(o,1.2,-1.55,0,{fam:'mate',pose:'sit',age:26,male:false,y:0,outfit:{top:0xf0a8c0,bottom:0x6a5a7a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  kidNpc(o,-1.2,1.55,Math.PI,'sit',0xffd23f,0x4a7acc,false,.2,0);kidNpc(o,1.2,1.55,Math.PI,'sit',0xff8fb8,0x4a7acc,true,.2,1);
})();
/* ---- 생일 파티: 케이크 · 풍선 · 축하 현수막 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=11,D=9,H=4.6;
  roomShell(root,W,D,H,0xe8d0a8,0xfff0f4,0xf4b8c8,'wood');
  canvasPlane(5.6,1.2,560,120,(c,w,h)=>{c.fillStyle='#ff8fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('HAPPY BIRTHDAY!',w/2,h/2)},root,0,3.6,-D/2+.1);
  B(4,.14,2,0xfff4f4,0,1.0,-.6);for(const dx of[-1.7,1.7])B(.14,.95,.14,0xe8c8c8,dx,.5,-.6,{ns:true});B(.14,.95,.14,0xe8c8c8,-1.7,.5,.2,{ns:true});
  B(1.3,.5,1.3,0xfff0d8,0,1.3,-.6);B(1.1,.4,1.1,0xff8fb8,0,1.7,-.6);B(.9,.3,.9,0xfff0d8,0,2.0,-.6);for(let i=0;i<5;i++)glow(.08,.3,.08,0xffd23f,-.3+i*.15,2.35,-.6,root);
  for(let i=0;i<5;i++)B(.5,.5,.5,[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a,0xcc4a4a][i],-3.8+i*.7,.28,2.6,{ns:true});
  const balloons=[];for(let i=0;i<9;i++){const b=meshIn(root,sphOf(.42),[0xff6a8a,0xffd23f,0x6ad0ff,0x9be07a,0xb08aff][i%5],-4.6+i*1.15,3+((i*5)%3)*.35,-3.6);b.scale.set(1,1.25,1);balloons.push(b);B(.03,1.6,.03,0xe8e8e8,-4.6+i*1.15,2.1,-3.6,{ns:true})}
  const o=regScene('birthdayparty',{root,cx,spots:{stand:{x:0,y:0,z:1.5,yaw:Math.PI},sit:null},cam:{pos:[8.6,6.4,8],look:[0,1.4,-.4]},env:{hemi:.9,sun:.5},bg:0xfff0f4});
  const l=new THREE.PointLight(0xffe8d8,.9,22);l.position.set(0,3.6,0);root.add(l);
  const HAT=t=>({top:t,bottom:0x4a7acc,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:0xff8fb8});
  addNpc(o,-1.9,1.3,Math.PI,{fam:'kid',famIdx:0,pose:'idle',scale:.5,age:13,male:false,outfit:Object.assign(KID(0xff8fb8,0x4a7acc,true),{cap:0xffd23f})});
  addNpc(o,1.9,1.3,Math.PI,{fam:'kid',famIdx:1,pose:'wave',scale:.5,age:13,outfit:HAT(0xffd23f)});addNpc(o,3.6,.2,-1.4,{pose:'wave',age:27,male:false});addNpc(o,-3.6,.4,1.4,{pose:'wave',age:30});
  o.tick=(T)=>balloons.forEach((b,i)=>{b.position.y=3+((i*5)%3)*.35+Math.sin(T*1.3+i)*.12});
})();
/* ---- 운동회: 만국기 · 천막 · 줄다리기 · 달리기 트랙 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,48,grassMat);
  B(30,.06,14,0xc0956a,0,.05,0,{ns:true});for(let i=0;i<5;i++)B(28,.04,.2,0xffffff,0,.1,-5+i*2.5,{ns:true});
  // 만국기
  for(const z of[-9,9])for(let i=0;i<22;i++)B(.5,.5,.04,[0xff4a4a,0xffd23f,0x4a9aff,0x3add8a,0xff8fb8][i%5],-12+i*1.15,5.2-Math.sin(i/21*Math.PI)*.6,z,{ns:true});
  for(const [x,z] of[[-13,-9],[13,-9],[-13,9],[13,9]])B(.2,6,.2,0x8a6a3a,x,3,z);
  // 응원 천막 (청팀/백팀)
  for(const [x,c,t] of[[-9,0x4a7acc,0],[9,0xf4f4f4,1]]){B(5,.3,3,c,x,3.6,-11);for(const dx of[-2.3,2.3])B(.14,3.6,.14,0x8a8a92,x+dx,1.8,-11,{ns:true});for(let i=0;i<4;i++)B(1.1,.6,.8,[0xe0b04a,0xcc4a4a][i%2],x-1.6+i*1.05,.3,-11,{ns:true})}
  // 줄다리기 줄 + 결승선 + 공 굴리기
  B(10,.12,.12,0xc8a060,0,.5,3);for(const x of[-4.6,-3.6,3.6,4.6])B(.35,.8,.35,x<0?0x4a7acc:0xcc4a4a,x,.4,3,{ns:true});B(.12,.8,.12,0xffffff,0,.55,3,{ns:true});
  meshIn(root,sphOf(.9),0xffd23f,-2,.9,-3);meshIn(root,sphOf(.9),0xff8fb8,2,.9,-4);
  for(const [x,z,s] of[[-18,6,1.3],[18,-2,1.2],[16,10,1.2]])treeIn(root,x,z,s);
  const path=[[-9,6],[9,6],[9,-6],[-9,-6]];
  const o=regScene('sportsday',{root,cx,big:true,spots:{stand:{x:0,y:0,z:6.8,yaw:Math.PI}},cam:{pos:[14,11,16],look:[0,1,-1]},env:{hemi:.9,sun:.9},bg:0xbfe4ff,path});
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,-5],[-9,-5]],sp:2.4,d:4,scale:.5,age:13,outfit:KID(0xffd23f,0x4a7acc,false)});addNpc(o,0,0,0,{path:[[-9,4],[9,4],[9,-4],[-9,-4]],sp:2.1,d:10,scale:.5,age:13,male:false,outfit:KID(0xff8fb8,0x4a7acc,true)});
  addNpc(o,-2.4,3,Math.PI/2,{pose:'lift',scale:.55,age:13,outfit:KID(0x4a7acc,0x3a3f52,false)});addNpc(o,2.4,3,-Math.PI/2,{pose:'lift',scale:.55,age:13,outfit:KID(0xcc4a4a,0x3a3f52,false)});
  addNpc(o,-9,-9.6,0,{pose:'wave',age:30,male:false});addNpc(o,9,-9.6,0,{pose:'wave',age:34});
})();
