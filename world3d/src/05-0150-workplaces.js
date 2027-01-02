/* ===== 직업별 일터: 같은 '회사'가 아니라 하는 일마다 전혀 다른 공간 =====
 * work_corp(대기업·외국계) · work_dev(개발·스타트업) · work_law(변호사·법무) · work_gov(공무원·공기업)
 * work_news(기자·콘텐츠) · work_studio(아티스트·디자이너) · work_lab(연구·엔지니어) · work_fin(금융·회계) */
const TXT=(c,w,h,t,col,bg,fs)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=col;c.font=`bold ${fs||34}px Jua,'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2)};
/* 책상 + 모니터 + 의자. 앉는 자리는 의자 (z+1.35) */
function wdesk(root,x,z,o){o=o||{};const B=Bx(root);
  B(2.2,.12,1.1,o.top||0xc8b08a,x,.95,z);for(const dx of[-1,1])for(const dz of[-.45,.45])B(.1,.9,.1,0x6a5a48,x+dx,.48,z+dz,{ns:true});
  B(.9,.55,.06,0x15151c,x,1.4,z-.3,{ns:true});glow(.8,.45,.04,o.scr||0x8fd3ff,x,1.4,z-.26,root);B(.14,.3,.14,0x333,x,1.12,z-.3,{ns:true});
  if(o.two){B(.9,.55,.06,0x15151c,x+1,1.4,z-.1,{ns:true});glow(.8,.45,.04,o.scr||0x8fd3ff,x+1,1.4,z-.06,root)}
  B(.6,.04,.25,0x222,x,1.02,z+.2,{ns:true});chair(root,x,z+1.3,o.chair||0x2f4a7a,o.chair||0x2f4a7a);return {x,z:z+1.35}}
function shellAdd(root,W,D,H,a,b,c,k,wk){roomShell(root,W,D,H,a,b,c,k,wk)}
/* ---- 대기업: 유리 통창 + 도시 전경 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=20,D=13,H=6;
  shellAdd(root,W,D,H,0xb8bcc4,0xe8ecf2,0x8a8f9a,'carpet');
  canvasPlane(W-1,4.2,900,190,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ec0ff');g.addColorStop(1,'#d8ecff');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<26;i++){const bw=24+RND()*30,bh=40+RND()*120;c.fillStyle=`rgba(${70+i%5*20},${90+i%4*18},${120+i%3*20},.9)`;c.fillRect(i*36,h-bh,bw,bh)}},root,0,3.2,-D/2+.1);
  B(W-1,.15,.2,0x555a66,0,5.4,-D/2+.15,{ns:true});for(let i=0;i<7;i++)B(.12,4.2,.2,0x555a66,-8.4+i*2.8,3.2,-D/2+.15,{ns:true});
  // 회의 테이블
  B(7,.16,2.2,0x3a2a22,-5.4,1.0,-1.4);for(let i=0;i<6;i++){chair(root,-8+i*1.1,-2.9,0x2a2f3c,0x2a2f3c).rotation.y=Math.PI;/* 탁자 뒤쪽 의자는 탁자를 보게 */chair(root,-8+i*1.1,.1,0x2a2f3c,0x2a2f3c)}
  const seats=[];for(let r=0;r<2;r++)for(let c=0;c<2;c++)seats.push(wdesk(root,3.6+c*3.6,.2+r*3.6,{two:true}));
  const o=regScene('work_corp',{root,cx,spots:{sit:{x:seats[0].x,y:0,z:seats[0].z,yaw:Math.PI},stand:{x:0,y:0,z:4.5,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[14,8.6,11],look:[1,1.6,-.6]},env:{hemi:.85,sun:.7},bg:0xcfe4f8});
  const l=new THREE.PointLight(0xfff4e0,.6,40);l.position.set(0,5,1);root.add(l);
  for(const s of seats.slice(1))addNpc(o,s.x,s.z,Math.PI,{pose:'game',age:30,outfit:{top:0xffffff,jacket:0x2f3548,bottom:0x2f3548,tie:0x7a1f2b,skirt:false,ribbon:null,shoe:0x222}});
  addNpc(o,-5.4,-3.1,0,{pose:'sit',age:44,y:0,outfit:{top:0xffffff,jacket:0x1f2433,bottom:0x1f2433,tie:0x2a5fa8,skirt:false,ribbon:null,shoe:0x222}});
})();
/* ---- 개발·스타트업: 알록달록 오픈 오피스 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  shellAdd(root,W,D,H,0xcaa36a,0xf6f1e6,0x8a6a3a,'wood');
  canvasPlane(5,2.6,500,260,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const cols=['#ffd23f','#ff8fb8','#7ad8ff','#9be07a'];for(let i=0;i<24;i++){c.fillStyle=cols[i%4];c.save();c.translate(20+(i%8)*60,20+Math.floor(i/8)*80);c.rotate((RND()-.5)*.2);c.fillRect(0,0,48,48);c.restore()}c.fillStyle='#333';c.font="bold 18px sans-serif";c.fillText('SPRINT 12  · TODO / DOING / DONE',14,246)},root,-4.5,2.8,-D/2+.1);
  canvasPlane(2.4,1.5,300,190,(c,w,h)=>{c.fillStyle='#1a1f2b';c.fillRect(0,0,w,h);c.font='15px monospace';const L=['const life = new Life();','life.start(2013);','while(!life.over){','  life.tick();','}'];L.forEach((t,i)=>{c.fillStyle=['#7ad8ff','#ffd23f','#ff8fb8','#9be07a','#fff'][i];c.fillText(t,12,30+i*26)})},root,2.4,3.0,-D/2+.1);
  // 빈백 · 간식 바 · 스탠딩 데스크
  for(const [x,z,c] of[[-6,3.5,0xff6a8a],[-4.6,4.5,0x4a90e2],[-6.2,5.4,0xffd23f]])meshIn(root,sphOf(.7),c,x,.5,z);
  B(3,1.1,.8,0x3a3a46,6,.55,-3);B(.6,.5,.5,0xcc2f3f,5,1.35,-3,{ns:true});B(.3,.4,.3,0xffffff,7,1.3,-3,{ns:true});
  const seats=[wdesk(root,.6,-1.6,{two:true,scr:0x9be07a,chair:0xcc4a4a,top:0xf0e4c8}),wdesk(root,4,1.4,{scr:0xffd23f,chair:0x3a8a5a,top:0xf0e4c8}),wdesk(root,-3,1.2,{scr:0x7ad8ff,chair:0xe0a030,top:0xf0e4c8})];
  const o=regScene('work_dev',{root,cx,spots:{sit:{x:seats[0].x,y:0,z:seats[0].z,yaw:Math.PI},stand:{x:0,y:0,z:4.5,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[12,8,10],look:[0,1.6,-.4]},env:{hemi:.85,sun:.5},bg:0xf2ece0});
  const l=new THREE.PointLight(0xfff0d8,.6,30);l.position.set(0,4.4,1);root.add(l);
  for(const s of seats.slice(1))addNpc(o,s.x,s.z,Math.PI,{job:'개발자',tint:true,pose:'game',age:27,male:RND()<.5,outfit:{top:pick1([0xff8f6a,0x6ad0ff,0xffd23f]),bottom:0x3a4256,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  addNpc(o,6,-1.9,Math.PI,{job:'개발자',tint:true,pose:'idle',age:30,outfit:{top:0x8a5acc,bottom:0x3a4256,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
})();
/* ---- 법률 사무소 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=10,H=4.6;
  shellAdd(root,W,D,H,0x4a3022,0xd8c8a8,0x3a2418,'wood');
  for(let i=0;i<4;i++){B(2.6,4,.7,0x4a2a1a,-5.4+i*3.6,2,-D/2+.6);for(let r=0;r<5;r++)for(let k=0;k<6;k++)B(.34,.6,.4,[0x7a1f2b,0x2a3a5a,0x2f5a3a,0x6a4a2a][(r+k+i)%4],-6.4+i*3.6+k*.4,.45+r*.78,-D/2+.95,{ns:true})}
  B(3.2,.2,1.6,0x4a2a1a,.5,1.0,-1.5);B(3.4,.04,1.8,0x1f3a2a,.5,1.12,-1.5,{ns:true});B(.1,.9,.1,0x4a2a1a,-1,.5,-2.1,{ns:true});B(.1,.9,.1,0x4a2a1a,2,.5,-2.1,{ns:true});B(.1,.9,.1,0x4a2a1a,-1,.5,-.9,{ns:true});B(.1,.9,.1,0x4a2a1a,2,.5,-.9,{ns:true});
  // 정의의 저울
  B(.5,.1,.5,0xcaa75a,3.4,1.2,-2,{ns:true});B(.06,.9,.06,0xcaa75a,3.4,1.7,-2,{ns:true});B(.9,.05,.05,0xcaa75a,3.4,2.15,-2,{ns:true});B(.4,.04,.3,0xcaa75a,2.95,1.95,-2,{ns:true});B(.4,.04,.3,0xcaa75a,3.85,1.95,-2,{ns:true});
  for(const dx of[-.8,.9])B(.8,.12,.6,0x6a4a3a,dx,.6,-2.8,{ns:true});
  canvasPlane(1.4,1,140,100,(c,w,h)=>{TXT(c,w,h,'변호사 사무소','#caa75a','#2a1810',20)},root,-4,3.2,D/2-.1,Math.PI);
  chair(root,.5,.1,0x3a2a22,0x3a2a22);chair(root,-.6,-3.9,0x7a1f2b,0x7a1f2b);chair(root,1.7,-3.9,0x7a1f2b,0x7a1f2b);
  const o=regScene('work_law',{root,cx,spots:{sit:{x:.5,y:0,z:.15,yaw:Math.PI},stand:{x:0,y:0,z:3,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[9.5,6,7.5],look:[.5,1.4,-1.5]},env:{hemi:.55,sun:.3},bg:0xd8c8b0});
  const l=new THREE.PointLight(0xffe9c0,.8,24);l.position.set(.5,3.6,-1);root.add(l);
  addNpc(o,-.6,-3.85,0,{job:'법조인',pose:'sit',age:38,y:.0,outfit:{top:0xf0f0f0,jacket:0x4a3a5a,bottom:0x4a3a5a,tie:null,skirt:false,ribbon:null,shoe:0x222}});
})();
/* ---- 관공서 민원 창구 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=12,H=5;
  shellAdd(root,W,D,H,0xc8ccd4,0xe6eaf0,0x8a96ae,'tile');
  B(14,1.1,.6,0x8a96ae,0,.55,-1.6);B(14,.1,1,0x5a6a8a,0,1.12,-1.6);
  for(let i=0;i<4;i++){const x=-5.4+i*3.6;B(.1,1.5,.1,0x5a6a8a,x-1.7,1.9,-1.6,{ns:true});B(.1,1.5,.1,0x5a6a8a,x+1.7,1.9,-1.6,{ns:true});B(3.4,.7,.06,0x6a8aaa,x,2.9,-1.6,{ns:true});B(1.3,.55,.06,0x15151c,x,1.65,-1.9,{ns:true});glow(1.1,.4,.04,0x8fd3ff,x,1.65,-1.86,root)}
  const num=canvasPlane(4,.9,400,90,(c,w,h)=>{TXT(c,w,h,'대기번호  127   →  3번 창구','#ffd23f','#15233f',32)},root,0,4.2,-D/2+.1);
  B(.8,1.4,.7,0xcc3a4a,-7.5,.7,3);B(.5,.4,.05,0xfff2b0,-7.5,1.1,2.64,{ns:true});
  for(let r=0;r<3;r++)B(5,.16,.7,0x6a7a9a,2,.55,2.2+r*1.4);
  B(.1,3.2,.1,0xaaa,7.5,1.6,-D/2+.7,{ns:true});B(1.2,.8,.05,0xf6f6f6,7.5,3.4,-D/2+.7,{ns:true});B(.1,3.2,.1,0xaaa,8.2,1.6,-D/2+.7,{ns:true});B(1.2,.8,.05,0x2a5fa8,8.2,3.4,-D/2+.7,{ns:true});
  const o=regScene('work_gov',{root,cx,spots:{sit:{x:-1.8,y:0,z:-2.9,yaw:0,h:.54},stand:{x:-1.8,y:0,z:-2.9,yaw:0}},cam:{near:[10.5,6.6,7.4],pos:[8,5.6,5.6],look:[-1,1.4,-2.6]},env:{hemi:.85,sun:.5},bg:0xe4ecf4});
  const l=new THREE.PointLight(0xffffff,.6,32);l.position.set(0,4.6,1);root.add(l);
  for(const x of[1.8,5.4])addNpc(o,x,-2.9,0,{job:'외교관',tint:true,pose:'game',y:0,age:35,outfit:{top:0xf6f6f6,jacket:0x4a5a7a,bottom:0x3a4256,tie:null,skirt:false,ribbon:null,shoe:0x222}});
  for(const [x,z,m] of[[-1.8,-.4,true],[1.8,-.4,false],[3,2.2,true]])addNpc(o,x,z,Math.PI,{pose:'idle',male:m,age:Math.round(rand(25,70))});
})();
/* ---- 방송국·편집국 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  shellAdd(root,W,D,H,0x2f3b4a,0x3a4a5e,0x1a222e,'carpet');
  const tvs=[];for(let i=0;i<5;i++){B(2.6,1.7,.15,0x15151c,-5.2+i*2.7,3.1,-D/2+.2,{ns:true});tvs.push(glow(2.4,1.5,.04,[0x2a5fa8,0xcc3a4a,0x2f8a5a,0x8a5acc,0xe0a030][i],-5.2+i*2.7,3.1,-D/2+.3,root))}
  B(2.4,.5,.1,0xcc2f2f,-D/2+.2,3.8,3,{ns:true});canvasPlane(2.2,.5,220,50,(c,w,h)=>{TXT(c,w,h,'ON AIR','#fff','#cc2f2f',30)},root,0,4.4,-D/2+.1);
  const seats=[wdesk(root,.6,-.6,{two:true,scr:0xffffff,top:0xb8c0cc,chair:0x4a5a7a}),wdesk(root,-4.4,1.2,{top:0xb8c0cc}),wdesk(root,5,1.4,{top:0xb8c0cc})];
  // 카메라 삼각대
  B(.1,1.5,.1,0x222,-6.5,.75,4,{ns:true});B(.6,.4,.5,0x15151c,-6.5,1.7,4,{ns:true});B(.3,.2,.3,0x333,-6.5,1.7,3.7,{ns:true});
  const o=regScene('work_news',{root,cx,spots:{sit:{x:seats[0].x,y:0,z:seats[0].z,yaw:Math.PI},stand:{x:0,y:0,z:4.5,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[11.5,7.2,10.5],look:[0,1.6,-.4]},env:{hemi:.55,sun:.2},bg:0x2a3442});
  const l=new THREE.PointLight(0xdfe8ff,.7,28);l.position.set(0,4.4,1);root.add(l);
  for(const s of seats.slice(1))addNpc(o,s.x,s.z,Math.PI,{job:'기자',pose:'game',age:32,outfit:{top:0xf6f6f6,jacket:null,bottom:0x3a4256,tie:null,skirt:false,ribbon:null,shoe:0x222}});
  o.tick=(T)=>{tvs.forEach((m,i)=>{setC(m,Math.floor(T*.7+i)%2?[0x2a5fa8,0xcc3a4a,0x2f8a5a,0x8a5acc,0xe0a030][i]:0x3a4a6a)})};
})();
/* ---- 아틀리에: 이젤·캔버스·물감 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=11,H=4.6;
  shellAdd(root,W,D,H,0xe8d8b8,0xfbf6ec,0xc8b088,'wood');
  B(5,3,.15,0xbfe4ff,3.5,2.6,-D/2+.1,{ns:true});B(5.2,.12,.2,0x8a6a3a,3.5,1.1,-D/2+.2,{ns:true});
  for(const [x,z,r,c] of[[-4.5,-1.6,.15,0xff8f6a],[-2,-2.4,-.1,0x6ad0ff],[-6,1,.3,0xffd23f]]){B(.1,2,.1,0x8a6a3a,x-.5,1,z,{ns:true});B(.1,2,.1,0x8a6a3a,x+.5,1,z,{ns:true});const cv=B(1.4,1.1,.06,0xfafafa,x,1.6,z+.1,{ns:true});cv.rotation.y=r;B(.4,.4,.05,c,x-.2,1.7,z+.15,{ns:true}).rotation.y=r;B(.5,.3,.05,0x4a8acc,x+.2,1.45,z+.15,{ns:true}).rotation.y=r}
  for(let i=0;i<6;i++)B(.3,.3,.3,[0xff4a4a,0xffd23f,0x4a8acc,0x4acc8a,0xcc4acc,0xff8f3a][i],-1+i*.45,.9,-4.6,{ns:true});B(3,.8,.9,0x9a7a52,0,.4,-4.6);
  // 캔버스 벽 걸이
  for(let i=0;i<4;i++)canvasPlane(1.4,1.1,140,110,(c,w,h)=>{c.fillStyle=['#ffe0b0','#b0e0ff','#e0b0ff','#b0ffd0'][i];c.fillRect(0,0,w,h);for(let k=0;k<7;k++){c.fillStyle=['#ff6a4a','#4a8acc','#ffd23f','#4acc8a'][(i+k)%4];c.beginPath();c.arc(20+k*18,30+(k*37%60),10+(k%3)*6,0,7);c.fill()}},root,-6+i*1.8,3.2,-D/2+.1);
  const s=wdesk(root,2.4,.2,{scr:0xff8fb8,top:0xf0e4c8,chair:0xcc6a4a});
  B(.8,.05,.5,0x15151c,s.x,1.04,s.z-1.3,{ns:true});   // 그림 태블릿
  const o=regScene('work_studio',{root,cx,spots:{sit:{x:s.x,y:0,z:s.z,yaw:Math.PI},stand:{x:-2,y:0,z:1.2,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[10.5,6.6,8.4],look:[-.2,1.4,-.8]},env:{hemi:.95,sun:.7},bg:0xf6f0e4});
  const l=new THREE.PointLight(0xfff0d8,.5,24);l.position.set(0,4,0);root.add(l);
  addNpc(o,-4,0,Math.PI+.4,{job:'디자이너',pose:'idle',age:29,male:false,outfit:{top:0xffffff,jacket:null,bottom:0x4a4a56,tie:null,skirt:false,ribbon:0xff8fb8,shoe:0xeee}});
})();
/* ---- 연구실 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=10,H=4.6;
  shellAdd(root,W,D,H,0xdfe4ea,0xf2f5f8,0x9aa8ba,'tile');
  canvasPlane(5,2.4,500,240,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#2a5fa8';c.lineWidth=3;c.font='26px serif';c.fillStyle='#2a5fa8';c.fillText('E = mc²',30,50);c.fillText('∫ f(x) dx = F(b) - F(a)',30,100);c.fillText('ΔG = ΔH - TΔS',30,150);c.beginPath();c.moveTo(300,200);for(let x=0;x<190;x++)c.lineTo(300+x,200-Math.sin(x/18)*40);c.stroke()},root,-3.5,2.6,-D/2+.1);
  for(let i=0;i<3;i++){const x=-4+i*3.6;B(3,.14,1.3,0x3a3f4a,x,1.0,-2);B(2.9,.95,1.2,0xcfd6df,x,.48,-2);for(let k=0;k<4;k++)meshIn(root,cylOf(.12,.16,.5),[0x4acc8a,0xff6a6a,0x6ad0ff,0xffd23f][(i+k)%4],x-1+k*.65,1.35,-2)}
  B(.5,.7,.4,0x333,2.2,1.4,-2,{ns:true});B(.2,.5,.2,0x666,2.2,1.9,-2,{ns:true});   // 현미경
  const s=wdesk(root,3.4,.8,{scr:0x4acc8a,top:0xdfe4ea,chair:0x4a7a9a});
  B(2.4,2.6,1.2,0xb8c0cc,6,1.3,-3.4);B(2.2,1.2,.1,0xbfe4ff,6,1.7,-2.76,{ns:true});   // 흄후드
  const o=regScene('work_lab',{root,cx,spots:{sit:{x:s.x,y:0,z:s.z,yaw:Math.PI},stand:{x:0,y:0,z:2.6,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[10,6.4,8.2],look:[.4,1.4,-1.2]},env:{hemi:.9,sun:.6},bg:0xeaf0f6});
  const l=new THREE.PointLight(0xffffff,.6,24);l.position.set(0,4,0);root.add(l);
  const COAT={top:0xffffff,jacket:0xffffff,bottom:0x3a4256,tie:null,skirt:false,ribbon:null,shoe:0x222};
  addNpc(o,-2,-.6,Math.PI,{job:'엔지니어',pose:'idle',age:30,outfit:COAT});addNpc(o,-4,-.5,Math.PI,{job:'엔지니어',pose:'game',y:.0,age:28,male:false,outfit:COAT});
})();
/* ---- 금융·증권 트레이딩 룸 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=11,H=5;
  shellAdd(root,W,D,H,0x2a2f3c,0x1c2130,0x14182a,'carpet');
  const tick=[];canvasPlane(10,2.4,1000,240,(c,w,h)=>{c.fillStyle='#0a0f1c';c.fillRect(0,0,w,h);c.strokeStyle='#4ad08a';c.lineWidth=4;c.beginPath();let y=150;c.moveTo(0,y);for(let x=0;x<w;x+=20){y+= (RND()-.45)*26;y=Math.max(30,Math.min(210,y));c.lineTo(x,y)}c.stroke();c.fillStyle='#fff';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('KOSPI 2,741.3  ▲ 1.2%',24,36)},root,0,3.4,-D/2+.1);
  for(let i=0;i<8;i++)tick.push(glow(.5,.2,.04,0x4ad08a,-3.5+i*1,2.1,-D/2+.2,root));
  const seats=[wdesk(root,.6,-.4,{two:true,scr:0x4ad08a,top:0x3a3f4a,chair:0x2a2f3c}),wdesk(root,-3.6,1.2,{two:true,scr:0xff6a6a,top:0x3a3f4a,chair:0x2a2f3c}),wdesk(root,4.8,-2.6,{two:true,scr:0x4ad08a,top:0x3a3f4a,chair:0x2a2f3c})];
  const o=regScene('work_fin',{root,cx,spots:{sit:{x:seats[0].x,y:0,z:seats[0].z,yaw:Math.PI},stand:{x:0,y:0,z:4.5,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[12,7.4,10.5],look:[0,1.6,-.4]},env:{hemi:.45,sun:.15},bg:0x161a2a});
  const l=new THREE.PointLight(0xb8d0ff,.7,28);l.position.set(0,4.4,1);root.add(l);
  for(const s of seats.slice(1))addNpc(o,s.x,s.z,Math.PI,{job:'금융인',pose:'game',age:33,outfit:{top:0xffffff,jacket:0x1f2433,bottom:0x1f2433,tie:0x2a5fa8,skirt:false,ribbon:null,shoe:0x222}});
  o.tick=(T)=>{tick.forEach((m,i)=>setC(m,Math.floor(T*3+i)%3===0?0xff5a5a:0x4ad08a))};
})();
