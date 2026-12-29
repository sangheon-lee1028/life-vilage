/* ===== 학교 · 대학교 야외 장면 품질 업그레이드 =====
 * 학교 건물(창문 4층 · 현관 기둥 · 시계 · 교명) 앞에 운동장·트랙·스탠드·천막이 놓이고, 체육대회·축제·졸업식이 모두 "학교 안"에서 열린다. */
const GYM=(c,b)=>({top:c,bottom:b||0x24305a,shoe:0xf0f0f0,jacket:null,tie:null,skirt:false,ribbon:null});
const SCHOOL_COLOR=0xe6dfcf;
function schoolBlock(root,B,x,z,w,floors,color,opts){
  opts=opts||{};const fh=3.4,H=fh*floors,D=8,lit=opts.night?0xffe08a:0xa8d4f0;
  B(w,H,D,color,x,H/2,z);
  for(let f=0;f<floors;f++){
    B(w+.3,.3,D+.3,0xefe9dc,x,f*fh+.15,z+.02,{ns:true});
    const cols=Math.floor(w/3.2);
    for(let i=0;i<cols;i++){const wx=x-w/2+1.6+i*3.2;if(f<2&&Math.abs(wx-x)<5.2)continue;
      B(2.2,1.8,.14,0xf6f4ee,wx,f*fh+2.2,z+D/2+.03,{ns:true});glow(1.9,1.5,.06,(opts.night&&((i*7+f*3)%5!==0))?0xffe08a:lit,wx,f*fh+2.2,z+D/2+.1,root);B(.08,1.5,.08,0xf6f4ee,wx,f*fh+2.2,z+D/2+.12,{ns:true})}
  }
  B(w+.6,.6,D+.6,0xdcd6c8,x,H+.3,z);B(2.4,2,2.4,0x9aa8b0,x+w/2-4,H+1.6,z-1);   // 지붕 · 옥상 물탱크
  // 현관: 기둥 4개 + 지붕 + 계단 + 유리문
  for(const dx of[-3.6,-1.2,1.2,3.6])B(.6,5.4,.6,0xf8f4ea,x+dx,2.7,z+D/2+2.8);
  B(9.6,.6,5.6,0xe8e2d4,x,5.7,z+D/2+2.6);B(9,.2,2,0xcfc9bc,x,.1,z+D/2+5.4);B(8.4,.35,1.4,0xd8d2c4,x,.18,z+D/2+4.4);
  B(4.4,3.2,.2,0x2a3440,x,1.6,z+D/2+.1);glow(1.9,2.8,.06,0x9acbe8,x-1,1.5,z+D/2+.22,root);glow(1.9,2.8,.06,0x9acbe8,x+1,1.5,z+D/2+.22,root);
  canvasPlane(7.6,1,760,100,(c,pw,ph)=>{c.fillStyle='#16335e';c.fillRect(0,0,pw,ph);c.fillStyle='#fff';c.font="bold 54px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(opts.name||'○○학교',pw/2,ph/2+2)},root,x,6.6,z+D/2+.4);
  canvasPlane(1.7,1.7,170,170,(c,pw,ph)=>{c.fillStyle='#f6f2e6';c.beginPath();c.arc(85,85,80,0,7);c.fill();c.strokeStyle='#333';c.lineWidth=5;c.beginPath();c.arc(85,85,80,0,7);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(85,85);c.lineTo(85,32);c.moveTo(85,85);c.lineTo(122,98);c.stroke()},root,x,H-1.4,z+D/2+.2);
  return H}
function flagPole(root,B,x,z,col){B(.16,9,.16,0xcfcfcf,x,4.5,z,{ns:true});B(2.2,1.3,.05,col||0x16335e,x+1.1,8.2,z,{ns:true});meshIn(root,sphOf(.2),0xe0b030,x,9.2,z,false)}
function bannerLine(root,B,x1,x2,z,y,n){const dx=(x2-x1)/n;for(let i=0;i<=n;i++)B(.55,.6,.04,[0xff4a4a,0xffd23f,0x4a9aff,0x3add8a,0xff8fb8,0xffffff][i%6],x1+i*dx,y-Math.sin(i/n*Math.PI)*.7,z,{ns:true});B(Math.abs(x2-x1),.04,.04,0xdddddd,(x1+x2)/2,y+.3,z,{ns:true})}
function schoolFence(root,B,x1,x2,z){const n=Math.floor(Math.abs(x2-x1)/1.2);for(let i=0;i<=n;i++)B(.07,1.6,.07,0x666b72,Math.min(x1,x2)+i*1.2,.8,z,{ns:true});B(Math.abs(x2-x1),.05,.05,0x777c84,(x1+x2)/2,1.5,z,{ns:true});B(Math.abs(x2-x1),.05,.05,0x777c84,(x1+x2)/2,.5,z,{ns:true})}
function hedgeRow(root,B,x1,x2,z){B(Math.abs(x2-x1),.9,1,0x3f8a3a,(x1+x2)/2,.45,z)}
function schoolSkyline(root,B,z){for(let i=0;i<14;i++){const w=rand(5,9),h=rand(9,22);B(w,h,6,[0xb8b8c0,0xa8aab4,0xc8c4bc,0x9aa0aa][i%4],-50+i*8,h/2,z,{ns:true});for(let k=0;k<Math.min(8,Math.floor(h/2.5));k++)B(.9,.8,.06,0x8ab0cc,-50+i*8-w/3,2+k*2.4,z+3.05,{ns:true})}
  for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(rand(14,22),rand(14,24),5),mat(0x6a8a6a));h.position.set(-60+i*20,rand(5,10),z-14);root.add(h)}}
/* 운동장 트랙 (한 장의 캔버스 텍스처) */
function trackPlane(root,y){
  const m=canvasPlane(44,26,880,520,(c,w,h)=>{
    c.fillStyle='#4f9a3f';c.fillRect(0,0,w,h);for(let i=0;i<22;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';c.fillRect(i*40,0,40,h)}
    const st=(cx,cy,ww,hh,ins)=>{const r=hh/2-ins,x0=cx-ww/2+ins,x1=cx+ww/2-ins,y0=cy-hh/2+ins,y1=cy+hh/2-ins;c.beginPath();c.moveTo(x0+r,y0);c.lineTo(x1-r,y0);c.arc(x1-r,cy,r,-Math.PI/2,Math.PI/2);c.lineTo(x0+r,y1);c.arc(x0+r,cy,r,Math.PI/2,Math.PI*1.5);c.closePath()};
    st(440,260,800,440,0);c.fillStyle='#c4623c';c.fill();
    for(let i=0;i<=6;i++){st(440,260,800,440,i*22);c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke()}
    st(440,260,800,440,132);c.fillStyle='#58a846';c.fill();
    c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(190,150,500,220);c.beginPath();c.moveTo(440,150);c.lineTo(440,370);c.stroke();c.beginPath();c.arc(440,260,42,0,7);c.stroke();c.strokeRect(190,205,60,110);c.strokeRect(630,205,60,110);
    c.fillStyle='#fff';c.fillRect(60,38,6,44);c.font="bold 20px sans-serif";c.textAlign='center';c.fillText('START',100,60)},root,0,0,0);
  m.rotation.x=-Math.PI/2;m.position.y=y||.03;return m}
function stadiumPath(a,b,r,lane){const pts=[],n=10;for(let i=0;i<=n;i++)pts.push([-a+i*(2*a/n),-b]);for(let i=1;i<n;i++){const t=-Math.PI/2+i*Math.PI/n;pts.push([a+Math.cos(t)*r,Math.sin(t)*r])}for(let i=0;i<=n;i++)pts.push([a-i*(2*a/n),b]);for(let i=1;i<n;i++){const t=Math.PI/2+i*Math.PI/n;pts.push([-a+Math.cos(t)*r,Math.sin(t)*r])}return pts}
function goalPost(root,B,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);box(.12,2.4,.12,0xffffff,0,1.2,-1.8,g,{ns:true});box(.12,2.4,.12,0xffffff,0,1.2,1.8,g,{ns:true});box(.12,.12,3.7,0xffffff,0,2.4,0,g,{ns:true});for(let i=0;i<5;i++)box(.02,2.2,.02,0xeeeeee,-.9,1.2,-1.5+i*.75,g,{ns:true});return g}
function bleacher(root,B,x,z,w,rows,ry,c1,c2){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);for(let r=0;r<rows;r++){box(w,.5,1.1,0xc8c8cc,0,.25+r*.55,-r*1.0,g);box(w-.2,.12,.9,[c1||0x4a7acc,c2||0xf0f0f0][r%2],0,.55+r*.55,-r*1.0,g,{ns:true})}box(w,rows*.55,.3,0x9a9aa2,0,rows*.28,-rows*1.0-.4,g);return g}
function teamTent(root,B,x,z,col,label){B(5.2,.25,3.2,col,x,3.4,z);for(const dx of[-2.4,2.4])for(const dz of[-1.4,1.4])B(.12,3.4,.12,0xcfcfd4,x+dx,1.7,z+dz,{ns:true});B(5.2,.8,.06,col,x,3,z+1.62,{ns:true});canvasPlane(2.4,.6,240,60,(c,pw,ph)=>{c.fillStyle='rgba(0,0,0,0)';c.fillStyle='#ffffff';c.font="bold 42px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(label,pw/2,ph/2)},root,x,3,z+1.66);for(let i=0;i<5;i++)B(.7,.5,.7,[0xe0b04a,0xf4f4f0][i%2],x-2+i*1,.3,z-.4,{ns:true})}
function arch(root,B,x,z,w,text,bg,fg){B(.3,5.4,.3,0xcfcfd4,x-w/2,2.7,z);B(.3,5.4,.3,0xcfcfd4,x+w/2,2.7,z);canvasPlane(w,1.3,w*90,117,(c,pw,ph)=>{const g=c.createLinearGradient(0,0,pw,0);g.addColorStop(0,bg);g.addColorStop(1,'#2a5fa8');c.fillStyle=g;c.fillRect(0,0,pw,ph);c.fillStyle=fg||'#fff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(text,pw/2,ph/2+2)},root,x,5.2,z)}
function schoolSurroundings(root,B,night){
  ground(root,150,110,night?0x2a4a2a:0x6ab85a,0,'grass');
  B(60,.1,16,0xd8d2c4,0,.05,-12,{ns:true});   // 건물 앞 포장 광장
  schoolBlock(root,B,0,-22,46,4,SCHOOL_COLOR,{name:'○○학교',night});
  schoolBlock(root,B,-34,-18,22,3,0xd9d2c0,{night});schoolBlock(root,B,34,-18,22,3,0xd9d2c0,{night});   // 양옆 별관
  flagPole(root,B,-9,-12);flagPole(root,B,9,-12,0xc0392b);
  for(const x of[-26,-14,14,26])treeIn(root,x,-10,1.2);
  schoolSkyline(root,B,-46);
}
/* ====== 체육대회: 학교 운동장 ====== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  schoolSurroundings(root,B,false);
  const Z=7;   // 건물 앞 포장 광장(z -4까지)이 트랙을 덮지 않게 운동장 전체를 남쪽으로 내린다
  trackPlane(root,.04).position.z=Z;
  goalPost(root,B,-19,Z,0);goalPost(root,B,19,Z,Math.PI);
  bleacher(root,B,-27,2+Z,14,5,Math.PI/2,0x4a7acc,0xf0f0f0);bleacher(root,B,27,2+Z,14,5,-Math.PI/2,0xf0f0f0,0xcc4a4a);
  teamTent(root,B,-14,-9,0x4a7acc,'청 팀');teamTent(root,B,-8,-9,0x4a7acc,'청 팀');teamTent(root,B,8,-9,0xcc4a4a,'홍 팀');teamTent(root,B,14,-9,0xcc4a4a,'홍 팀');
  arch(root,B,0,-7.4,12,'제 ○ 회 체 육 대 회','#cc4a4a','#fff');
  bannerLine(root,B,-30,30,-6,5.6,34);bannerLine(root,B,-30,30,14+Z,5.4,34);
  for(const x of[-30,30]){B(.2,6,.2,0x8a6a3a,x,3,-6);B(.2,6,.2,0x8a6a3a,x,3,14+Z)}
  schoolFence(root,B,-30,30,17+Z);hedgeRow(root,B,-30,30,17.8+Z);
  for(const x of[-34,-22,22,34])treeIn(root,x,16+Z,1.2);
  B(.12,.12,21,0xc8a060,0,.8,Z+2.4,{ns:true}).rotation.y=Math.PI/2;   // 줄다리기 줄
  const lane=(a,r)=>stadiumPath(a,r,r).map(([x,z])=>[x,z+Z]);
  const path=lane(9,8.25);
  const o=regScene('sportsday',{root,cx,big:true,spots:{stand:{x:-3,y:0,z:-3.6+Z,yaw:0}},cam:{pos:[6,22,37],look:[0,0,4]},env:{hemi:.92,sun:.95},bg:0xbfe4ff,path});   // 트랙 전체가 보이고, 아래 선택창에 가리지 않게 위쪽에 놓는다
  const BL=(a)=>GYM(0x4a7acc,0xf0f0f0),RD=GYM(0xcc4a4a,0xf0f0f0);
  const LANES=[9.9,8.8,7.7,6.6,5.5,9.35];   // 달리는 친구들은 실제 트랙의 레인 위를 달린다
  for(let i=0;i<6;i++){const lr=LANES[i];addNpc(o,0,0,0,{path:lane(9,lr),sp:2.8+i*.1,d:i*9,age:15+i%3,male:i%2===0,outfit:i%2?RD:BL()})}
  /* 주인공이 계주 주자일 때는 엔진이 트랙 경로를 따라 달리게 한다. 노란 원이 주인공의 위치를 알려 준다 */
  {const ring=glow(1.5,.05,1.5,0xffe040,0,.08,0,root);ring.visible=false;o.tick=(T,pose,me)=>{ring.visible=false;if(pose==='run'&&me){ring.visible=true;ring.position.set(me.g.position.x-cx,.08,me.g.position.z)}}}
  [[-10,2.4,'lift',0],[10,2.4,'lift',1],[-8,2.4,'lift',0],[8,2.4,'lift',1],[-6,2.4,'lift',0],[6,2.4,'lift',1]].forEach(([x,z,p,t],i)=>addNpc(o,x,Z+2.8,x<0?Math.PI/2:-Math.PI/2,{pose:p,age:15+i%2,male:i%2===0,outfit:t?RD:BL()}));   // 줄다리기
  for(let r=0;r<4;r++)for(let c=0;c<7;c++)addNpc(o,-29+r*1.0,Z-3+c*2.1,Math.PI/2,{pose:(r+c)%3?'wave':'sit',y:r*.55,age:15+c%3,male:(r+c)%2===0,outfit:BL()});
  for(let r=0;r<4;r++)for(let c=0;c<7;c++)addNpc(o,29-r*1.0,Z-3+c*2.1,-Math.PI/2,{pose:(r+c)%3?'wave':'sit',y:r*.55,age:15+c%3,male:(r+c)%2===1,outfit:RD});
  addNpc(o,-1,-9.5,0,{pose:'idle',age:38,male:true,outfit:{top:0xf4f4f4,jacket:0x3a4a6a,bottom:0x2a3040,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222}});addNpc(o,3,-8.5,0,{pose:'wave',age:34,male:false,outfit:CASUAL(0xf0f0f0,0x3a3f52)});
})();
/* ====== 축제 반 부스: 학교 앞마당 ====== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  schoolSurroundings(root,B,false);
  arch(root,B,0,2,14,'우 리 학 교 축 제','#ff6a8a','#fff');
  const cols=[0xff6a8a,0x4aa8ff,0xffd23f,0x9be07a,0xb08aff,0xff8a3a];
  for(let i=0;i<6;i++){const x=-15+i*6;B(4.6,.15,3,cols[i],x,3.1,-4.8);for(const dx of[-2.1,2.1])B(.14,3,.14,0xcfcfcf,x+dx,1.5,-3.5,{ns:true});B(4.4,1,1.3,0xf4f0e0,x,.5,-3.6);B(4.4,.1,1.5,0xc8a878,x,1.05,-3.6,{ns:true});
    signT(root,['떡볶이','츄러스','팥빙수','핫도그','타로 카페','귀신의 집'][i],x,3.8,-3.7,3.2,'#'+cols[i].toString(16).padStart(6,'0'),'#fff',0);for(let k=0;k<5;k++)glow(.2,.2,.2,[0xffe08a,0xff8fb8,0xfff6d0][k%3],x-1.8+k*.9,3.15,-3.4,root)}
  for(let i=0;i<10;i++)meshIn(root,sphOf(.3),[0xff6a8a,0xffd23f,0x4aa8ff,0x9be07a][i%4],-18+i*4,5,3);
  bannerLine(root,B,-24,24,1,5.8,30);
  for(const x of[-18,18])B(.2,6,.2,0x8a6a3a,x,3,1);
  const o=regScene('school_booth',{root,cx,big:true,spots:{stand:{x:0,y:0,z:-5,yaw:0}},cam:{pos:[3,5.2,9],look:[0,2.2,-8]},env:{hemi:.92,sun:.8},bg:0xbfe4ff,path:[[-14,2],[14,2],[14,4],[-14,4]]});
  const st=steam(root,0,1.3,-4.2,3,0xf4f4f0,.8,.15,.12);o.tick=T=>st(T);
  const AP=(c)=>({top:c,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee});
  addNpc(o,-1.4,-4.6,0,{pose:'idle',age:16,male:false,outfit:AP(0xffd23f)});addNpc(o,1.4,-4.6,0,{pose:'wave',age:16,male:true,outfit:AP(0xff6a8a)});
  for(let i=0;i<16;i++)addNpc(o,-14+(i%8)*3.6+Math.sin(i)*.6,-1.2+Math.floor(i/8)*1.8,Math.PI,{pose:i%4?'idle':'wave',age:15+i%4,male:i%2>0,outfit:SCHU?SCHU(i%2?0x2a3a5a:0x3a2a4a):CASUAL(0xffffff,0x3a3f52)});
  addNpc(o,0,0,0,{path:[[-14,3.4],[14,3.4]],sp:1,d:2,age:16,male:false});addNpc(o,0,0,0,{path:[[14,4.4],[-14,4.4]],sp:.9,d:6,age:17,male:true});
})();
/* ====== 축제 무대: 해 질 녘 학교 운동장 ====== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  schoolSurroundings(root,B,true);
  B(14,1.1,6,0x2a2a38,0,.55,-6);B(14.4,.12,6.4,0x8a5aff,0,1.14,-6,{ns:true});B(15,.3,.3,0x888,0,7.4,-8.6,{ns:true});for(const x of[-7.4,7.4])B(.3,7.4,.3,0x888,x,3.7,-8.6,{ns:true});
  B(10,5,.3,0x15151c,0,4.4,-8.7);canvasPlane(9.6,4.6,960,460,(c,pw,ph)=>{const g=c.createLinearGradient(0,0,pw,ph);g.addColorStop(0,'#3a1a6a');g.addColorStop(1,'#ff4fa8');c.fillStyle=g;c.fillRect(0,0,pw,ph);c.fillStyle='#fff';c.font="bold 96px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('우리학교 가을 축제',pw/2,ph/2-30);c.font="48px 'Malgun Gothic',sans-serif";c.fillText('STAGE  18:00',pw/2,ph/2+70)},root,0,4.4,-8.5);
  const ls=[];for(const [c,x] of[[0xff4fd8,-5],[0x4fd8ff,5],[0xffd23f,0],[0x7aff9a,-2.5],[0x8a5aff,2.5]]){const l=new THREE.PointLight(c,1.3,18);l.position.set(x,6,-5);root.add(l);ls.push(l);glow(.4,.4,.4,c,x,7.1,-7,root)}
  for(const x of[-6.4,6.4])B(1,3,1,0x15151c,x,2.6,-4.6);
  bannerLine(root,B,-30,30,-2,6.4,34);
  const o=regScene('school_stage',{root,cx,big:true,spots:{stand:{x:0,y:1.2,z:-5.6,yaw:0},sit:{x:0,y:1.2,z:-5.6,yaw:0}},cam:{pos:[5,6.6,12.6],look:[0,3,-6]},env:{hemi:.45,sun:.15},bg:0x1a1438});
  o.tick=T=>ls.forEach((l,i)=>{l.intensity=.8+Math.abs(Math.sin(T*2.6+i))*1.5});
  for(let r=0;r<4;r++)for(let c=0;c<11;c++)addNpc(o,-10+c*2+(r%2)*.6,-1+r*1.5,Math.PI,{pose:(r+c)%3?'wave':'dance',age:15+c%4,male:(r*c)%2>0,outfit:SCHU?SCHU(c%2?0x2a3a5a:0x3a2a4a):CASUAL(0xffffff,0x3a3f52)});
  addNpc(o,-2.6,-6.2,0,{pose:'dance',y:1.2,age:16,male:false});addNpc(o,2.6,-6.2,0,{pose:'dance',y:1.2,age:16,male:true});
})();
/* ====== 졸업식: 학교 현관 앞 ====== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  schoolSurroundings(root,B,false);
  canvasPlane(14,1.4,1400,140,(c,pw,ph)=>{c.fillStyle='#fff';c.fillRect(0,0,pw,ph);c.fillStyle='#16335e';c.font="bold 84px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('졸업을 진심으로 축하합니다',pw/2,ph/2+4)},root,0,11,-17.4);
  for(let i=0;i<14;i++)meshIn(root,sphOf(.4),[0xff6a8a,0xffd23f,0x4aa8ff,0x9be07a,0xb08aff][i%5],-9+i*1.4,6.2+Math.sin(i)*.35,-8);
  B(.14,3,.14,0xcfcfcf,-9,1.5,-8);B(.14,3,.14,0xcfcfcf,9,1.5,-8);B(18.3,.3,.2,0xff8fb8,0,3,-8,{ns:true});
  for(const x of[-6,-3.5,3.5,6]){B(.7,.5,.7,0xb06a3a,x,.25,-3);for(let k=0;k<5;k++)meshIn(root,sphOf(.22),[0xff6a8a,0xffd23f,0xffffff,0xb08aff,0x9be07a][k],x-.3+k*.15,.65,-3)}
  B(2.4,1.8,.1,0xf4f0e0,-12,1.3,-4);B(.1,1,.1,0x6a4a2a,-12,.5,-4,{ns:true});canvasPlane(2,1.4,200,140,(c,pw,ph)=>{c.fillStyle='#fff8e8';c.fillRect(0,0,pw,ph);c.fillStyle='#c84a6a';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('졸업 포토존',pw/2,80)},root,-12,1.3,-3.93);
  const o=regScene('graduation',{root,cx,big:true,spots:{stand:{x:0,y:0,z:0,yaw:0}},cam:{pos:[3.6,5.4,13],look:[0,3.2,-6]},env:{hemi:.95,sun:.85},bg:0xcfeaff});
  addNpc(o,-2.6,.2,.3,{pose:'wave',age:46,male:false,outfit:CASUAL(0xc88aa0,0x4a4a56)});addNpc(o,2.7,.2,-.3,{pose:'wave',age:49,male:true,outfit:{top:0x4a5a7a,jacket:0x2a3040,bottom:0x2a3040,tie:0xcc4a4a,skirt:false,ribbon:null,shoe:0x222}});
  addNpc(o,-1.2,1.6,.2,{pose:'peace',age:17,male:false,outfit:SCHU(0x2a3a5a)});addNpc(o,1.3,1.8,-.2,{pose:'peace',age:17,male:true,outfit:SCHU(0x2a3a5a)});addNpc(o,4.6,-1.6,-.8,{pose:'idle',age:40,male:false,outfit:CASUAL(0xffffff,0x3a3f52)});
  for(let i=0;i<8;i++)addNpc(o,-14+i*4+Math.sin(i)*.8,-6.4-(i%2)*1.4,i%2?.3:-.3,{pose:i%3?'peace':'wave',age:17,male:i%2>0,outfit:SCHU(i%2?0x2a3a5a:0x3a2a4a)});
  addNpc(o,0,0,0,{path:[[-14,7],[14,7]],sp:1,d:3,age:16,male:true,outfit:SCHU(0x3a2a4a)});
})();

/* ====== 대학교 캠퍼스: 본관 · 시계탑 · 도서관 · 분수대 광장 ====== */
function univBase(root,B,night){
  ground(root,170,120,night?0x2a4a2a:0x6ab85a,0,'grass');
  // 벽돌 보도 (십자 + 광장)
  B(70,.1,5,0xd2b894,0,.05,6,{ns:true});B(5,.1,40,0xd2b894,0,.05,-6,{ns:true});B(60,.1,5,0xd2b894,0,.05,-12,{ns:true});B(22,.1,22,0xe0d2b8,0,.06,-4,{ns:true});
  // 본관 (벽돌색 5층) + 시계탑
  schoolBlock(root,B,0,-30,56,5,0xb8704f,{name:'○○대학교',night});
  B(6,26,6,0xb8704f,0,13,-28);meshIn(root,coneOf(4.6,6,4),0x4a5a6a,0,29,-28);B(3.4,3.4,.2,0xf6f2e6,0,22,-24.9,{ns:true});canvasPlane(3,3,150,150,(c,pw,ph)=>{c.fillStyle='#f6f2e6';c.beginPath();c.arc(75,75,70,0,7);c.fill();c.strokeStyle='#333';c.lineWidth=5;c.beginPath();c.arc(75,75,70,0,7);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(75,75);c.lineTo(75,28);c.moveTo(75,75);c.lineTo(108,88);c.stroke()},root,0,22,-24.78);
  // 도서관 (유리 파사드) · 공과대 (회색 격자창)
  B(26,16,10,0xe6e6ea,-40,8,-16);B(24.6,14,.2,0x9ec8e0,-40,8,-10.9);glow(24,13.6,.06,night?0xffe8a0:0xa8d4f0,-40,8,-10.8,root);for(let i=0;i<9;i++)B(.2,14,.3,0xf4f4f6,-51+i*2.75,8,-10.7,{ns:true});signT(root,'중 앙 도 서 관',-40,15.2,-10.6,8,'#2a3a4a','#fff',0);
  schoolBlock(root,B,42,-16,26,4,0xcfd4dc,{name:'공과대학',night});
  // 정문
  B(1.6,6,1.6,0xcfcac0,-9,3,22);B(1.6,6,1.6,0xcfcac0,9,3,22);B(20,1.4,1.6,0xcfcac0,0,6.2,22);signT(root,'○○ 대 학 교',0,6.2,23,9,'#16335e','#ffd23f',0);
  // 분수대
  const wm=meshIn(root,cylOf(4.2,4.2,.8,28),0xd8d4c8,0,.4,-4);const wt=meshIn(root,cylOf(3.6,3.6,.9,28),0x4fc0f0,0,.42,-4);meshIn(root,cylOf(.5,.8,2.6,12),0xd8d4c8,0,1.7,-4);
  for(const [x,z,s] of[[-18,4,1.4],[18,4,1.4],[-26,-8,1.3],[26,-8,1.3],[-12,14,1.2],[12,14,1.2],[-30,12,1.3],[30,12,1.3]])treeIn(root,x,z,s,0xffb8d0,0xff9ab8);
  for(const [x,z,r] of[[-6,8.8,0],[6,8.8,0],[-6,3.2,Math.PI],[6,3.2,Math.PI],[-8,-16,0],[8,-16,0]])benchIn(root,x,z,r);
  for(const x of[-16,-6,6,16]){lampIn(root,x,8.8)}
  for(let i=0;i<4;i++)B(.2,.9,2.2,0x6a6a72,-24,.45,16+i*1.2,{ns:true});   // 자전거 거치대
  schoolSkyline(root,B,-62);
}
const UCAS=(i)=>({top:[0xf4f4f4,0x5a8de0,0xf0a8c0,0x3a3f52,0x9ad0a8][i%5],bottom:[0x3a4256,0x5a6a98,0x2a2a38][i%3],jacket:i%4===0?0x6a7a8a:null,tie:null,skirt:i%3===1,ribbon:null,shoe:0xe8e8e8});
function univCrowd(o,n){for(let i=0;i<n;i++)addNpc(o,-22+(i*7.3)%44,2+(i*5.1)%16,rand(0,6),{pose:i%3?'idle':'wave',age:20+i%5,male:i%2>0,outfit:UCAS(i)})}
(function(){   // 평소 캠퍼스
  const {root,cx}=newRoot(),B=Bx(root);univBase(root,B,false);
  const path=[[-16,6],[16,6],[16,-12],[-16,-12]];
  const o=regScene('campus',{root,cx,big:true,spots:{stand:{x:-6,y:0,z:6,yaw:1.4}},cam:{pos:[24,17,32],look:[0,2,-10]},env:{hemi:.9,sun:.95},sky:true,path});
  addNpc(o,0,0,0,{path:[[-14,7.4],[14,7.4],[14,-11],[-14,-11]],sp:1.5,d:6,age:21,male:true,outfit:UCAS(1)});addNpc(o,0,0,0,{path:[[14,4.6],[-14,4.6],[-14,-13],[14,-13]],sp:1.3,d:20,age:22,male:false,outfit:UCAS(2)});
  addNpc(o,0,0,0,{path:[[-20,-12.4],[20,-12.4]],sp:1.1,d:5,age:23,male:true,outfit:UCAS(3)});
  univCrowd(o,14);
})();
(function(){   // 동아리 박람회 · 새내기 OT
  const {root,cx}=newRoot(),B=Bx(root);univBase(root,B,false);
  const cols=[0xff6a8a,0x4aa8ff,0xffd23f,0x9be07a,0xb08aff,0xff8a3a,0x3add8a];
  for(let i=0;i<7;i++){const x=-27+i*9;B(5.2,.15,3,cols[i],x,3.2,-12);for(const dx of[-2.4,2.4])B(.14,3.2,.14,0xcfcfcf,x+dx,1.6,-10.7,{ns:true});B(5,.9,1.2,0xf4f0e0,x,.45,-10.8);signT(root,['밴드부','영화 동아리','봉사단','축구부','댄스부','연극부','사진부'][i],x,3.9,-10.9,3.4,'#'+cols[i].toString(16).padStart(6,'0'),'#fff',0)}
  arch(root,B,0,2,16,'동 아 리 박 람 회','#ff6a8a','#fff');bannerLine(root,B,-30,30,0,6,34);
  const o=regScene('campus_fair',{root,cx,big:true,spots:{stand:{x:-4,y:0,z:6,yaw:1.4}},cam:{pos:[20,12,24],look:[0,2,-9]},env:{hemi:.92,sun:.95},sky:true,path:[[-22,-6],[22,-6],[22,-8.4],[-22,-8.4]]});
  addNpc(o,0,0,0,{path:[[-22,-5],[22,-5]],sp:1,d:4,age:20,male:false,outfit:UCAS(2)});addNpc(o,0,0,0,{path:[[22,-7],[-22,-7]],sp:1.1,d:9,age:21,male:true,outfit:UCAS(1)});
  for(let i=0;i<7;i++)addNpc(o,-27+i*9,-11.6,0,{pose:'wave',age:22,male:i%2>0,outfit:UCAS(i)});
  univCrowd(o,22);
})();
(function(){   // 대동제(축제) 밤 무대
  const {root,cx}=newRoot(),B=Bx(root);univBase(root,B,true);
  B(16,1.2,6,0x2a2a38,0,.6,-8);B(16.4,.12,6.4,0xff4fa8,0,1.26,-8,{ns:true});B(17,.3,.3,0x888,0,8,-10.6,{ns:true});for(const x of[-8.4,8.4])B(.3,8,.3,0x888,x,4,-10.6,{ns:true});
  canvasPlane(11,5,1100,500,(c,pw,ph)=>{const g=c.createLinearGradient(0,0,pw,ph);g.addColorStop(0,'#1a2a8a');g.addColorStop(1,'#ff4fa8');c.fillStyle=g;c.fillRect(0,0,pw,ph);c.fillStyle='#fff';c.font="bold 110px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('대 동 제',pw/2,ph/2-40);c.font="50px 'Malgun Gothic',sans-serif";c.fillText('FESTIVAL NIGHT',pw/2,ph/2+80)},root,0,5,-10.4);
  const ls=[];for(const [c,x] of[[0xff4fd8,-6],[0x4fd8ff,6],[0xffd23f,0],[0x7aff9a,-3],[0x8a5aff,3]]){const l=new THREE.PointLight(c,1.4,20);l.position.set(x,7,-6);root.add(l);ls.push(l);glow(.4,.4,.4,c,x,8.2,-9,root)}
  for(const x of[-18,-12,12,18]){B(4,2.6,2.2,[0xff6a3a,0x3aa8ff,0xffd23f,0x9be07a][Math.abs(x)%4],x,1.6,-1);glow(3.2,1,.1,0xffe08a,x,2.2,.2,root);signT(root,['푸드트럭','치킨','츄러스','음료'][Math.abs(x)%4],x,3.4,.2,3,'#222','#ffd23f',0)}
  bannerLine(root,B,-30,30,4,6.8,34);
  const o=regScene('campus_fest',{root,cx,big:true,spots:{stand:{x:0,y:1.3,z:-7.4,yaw:0},sit:{x:0,y:1.3,z:-7.4,yaw:0}},cam:{pos:[6,8,18],look:[0,3.4,-8]},env:{hemi:.5,sun:.15},bg:0x120a30});
  o.tick=T=>ls.forEach((l,i)=>{l.intensity=.35+Math.abs(Math.sin(T*2.6+i))*.6});
  for(let r=0;r<4;r++)for(let c=0;c<12;c++)addNpc(o,-11+c*2+(r%2)*.7,-2+r*1.6,Math.PI,{pose:(r+c)%3?'wave':'dance',age:20+c%5,male:(r*c)%2>0,outfit:UCAS(r+c)});
  addNpc(o,-2.8,-8.2,0,{pose:'dance',y:1.3,age:22,male:false});addNpc(o,2.8,-8.2,0,{pose:'dance',y:1.3,age:23,male:true});
})();
