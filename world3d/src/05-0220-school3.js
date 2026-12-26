/* ===== 학교 생활 장소: 급식실 · 강당(입학·졸업식) · 옥상 · 교무실 · 시험장 · 과학실 + 기존 교실 디테일 ===== */
const UNI=(male,top)=>({top:top||0xf6f6f6,jacket:0x2a3358,bottom:male?0x4a4a56:0x2a3358,tie:male?0xcc3a3a:null,skirt:!male,ribbon:male?null:0xcc3a3a,shoe:0x222});
const stuNpc=(o,x,z,yaw,pose,y)=>addNpc(o,x,z,yaw,{pose,y,age:Math.round(rand(14,18)),male:RND()<.5,outfit:null}) && 0;
function uniNpc(o,x,z,yaw,pose,opt){const m=RND()<.5;return addNpc(o,x,z,yaw,Object.assign({pose,age:Math.round(rand(14,18)),male:m,outfit:UNI(m)},opt||{}))}
/* ---- 급식실 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=18,D=12,H=5;
  roomShell(root,W,D,H,0xe0d8c0,0xf6f2e4,0xc8bca0,'tile');
  canvasPlane(4.6,2,460,200,(c,w,h)=>{c.fillStyle='#2f5d46';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText('오늘의 급식',24,44);c.font="26px 'Malgun Gothic',sans-serif";['잡곡밥  미역국','제육볶음  김치','계란말이  깍두기','요구르트'].forEach((t,i)=>c.fillText(t,24,86+i*34))},root,-5,3.2,-D/2+.1);
  // 배식대: 스테인리스 + 식판 + 급식 선생님
  B(8,1.1,1.2,0xcfd2d8,0,.55,-4.2);B(8.2,.1,1.3,0xe8eaee,0,1.15,-4.2);for(let i=0;i<4;i++){B(1.5,.2,.9,[0xe8b04a,0xcc4a4a,0x8aa070,0xf4e8d0][i],-3+i*2,1.28,-4.2,{ns:true});B(.4,.3,.4,0x888,-3+i*2,1.4,-4.2,{ns:true})}B(1.4,.12,1,0xb0b4ba,-4.8,1.25,-3.4,{ns:true});
  // 긴 식탁 + 벤치
  for(const z of[-.4,1.9,4.2]){B(12,.12,1.1,0xd8c8a0,0,.95,z);B(12,.14,.4,0x8a6a4a,0,.55,z-.9);B(12,.14,.4,0x8a6a4a,0,.55,z+.9);for(let i=0;i<7;i++)B(.12,.9,.12,0x6a5a42,-5.5+i*1.85,.5,z,{ns:true});for(let i=0;i<10;i++)B(.6,.05,.4,0xb0b4ba,-5+i*1.1,1.04,z+(i%2?.3:-.3),{ns:true})}
  B(1,1.6,.9,0xcfd2d8,7,.8,3);B(.9,.15,.7,0x4a9ac8,7,1.7,3,{ns:true});   // 정수기
  const o=regScene('school_cafeteria',{root,cx,spots:{sit:{x:-1.4,y:0,z:2.8,yaw:Math.PI,h:.54},stand:{x:-4.8,y:0,z:-2.5,yaw:0}},cam:{pos:[13,8.4,10.4],look:[0,1.3,.4]},env:{hemi:.85,sun:.4},bg:0xf0ece0});
  const l=new THREE.PointLight(0xfff8e8,.7,32);l.position.set(0,4.4,1);root.add(l);
  addNpc(o,4,-4.9,0,{pose:'idle',age:48,male:false,outfit:{top:0xf6f6f6,bottom:0x4a4a56,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xf6f6f6}});
  for(const [x,z,p] of[[-4.2,.5,'sit'],[-2,.5,'sit'],[2,.5,'sit'],[4.4,2.8,'sit'],[-3.6,2.8,'sit'],[1,5.1,'sit'],[-3,5.1,'sit'],[3.8,5.1,'sit']])uniNpc(o,x,z,Math.PI,p,{y:-.08});
  uniNpc(o,-2.2,-2.6,0,'idle');uniNpc(o,.4,-2.6,0,'idle');
})();
/* ---- 강당: 입학식·졸업식 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=20,D=15,H=7;
  roomShell(root,W,D,H,0x8a7250,0xe8e0cc,0x6a5a42,'wood');
  B(14,.7,4,0x6a4a2a,0,.35,-D/2+2.4);B(16,.2,.2,0xcc3a3a,0,5.4,-D/2+.3,{ns:true});
  canvasPlane(11,1.6,880,130,(c,w,h)=>{c.fillStyle='#fff6d8';c.fillRect(0,0,w,h);c.fillStyle='#7a2f2f';c.font="bold 62px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('제 13회 입학식 · 졸업식',w/2,h/2)},root,0,4.6,-D/2+.12);
  B(1.8,1.3,1,0x5a3a22,0,1.4,-D/2+2.4);B(.12,2.2,.12,0x888,.5,2.1,-D/2+2.4,{ns:true});B(.15,.15,.5,0x333,.5,3.2,-D/2+2.2,{ns:true});   // 연단 + 마이크
  B(.1,5.6,.1,0xcfcfcf,-6.4,2.8,-D/2+1.2,{ns:true});B(2,1.2,.05,0xf6f6f6,-5.4,5,-D/2+1.2,{ns:true});B(.1,5.6,.1,0xcfcfcf,6.4,2.8,-D/2+1.2,{ns:true});B(2,1.2,.05,0x2a5fa8,5.4,5,-D/2+1.2,{ns:true});
  const seats=[];for(let r=0;r<5;r++)for(let c=-4;c<=4;c++){if(c===0)continue;const x=c*1.9,z=-1+r*2.1;B(1.2,.12,.8,0x3a4a7a,x,.5,z);B(1.2,.7,.1,0x3a4a7a,x,.95,z+.4);seats.push({x,z,r,c})}
  for(let i=0;i<8;i++){B(.6,.6,.6,[0xff8fb8,0xffd23f,0xf4f0e8][i%3],-4.2+i*1.2,.9,-D/2+3.2,{ns:true});}
  const me=seats.find(s=>s.r===2&&s.c===-1);
  const o=regScene('school_hall',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:me.x,y:0,z:me.z+1.4,yaw:Math.PI}},cam:{pos:[14,9,12.5],look:[0,1.8,-1]},env:{hemi:.8,sun:.4},bg:0xd8d0bc});
  const l=new THREE.PointLight(0xfff4e0,.7,40);l.position.set(0,6,0);root.add(l);o.me=me;
  addNpc(o,0,-D/2+2.4+.35,0,{job:'교사',pose:'preach',y:.7,age:55,male:true,outfit:{top:0xf0f0f0,jacket:0x3a3a46,bottom:0x3a3a46,tie:0x2a5fa8,skirt:false,ribbon:null,shoe:0x222}});
  for(const s of seats){if(s===me||RND()<.2)continue;uniNpc(o,s.x,s.z,Math.PI,'sit',{y:0})}
})();
/* ---- 옥상: 땡땡이 · 고백 · 노을 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,40,34,0xb8b8b0,0,'concrete');B(16,.2,12,0xcfcfc4,0,.1,0);
  for(let i=0;i<40;i++){B(.06,2.6,.06,0x888,-8+i*.4,1.3,-6,{ns:true});B(.06,2.6,.06,0x888,-8+i*.4,1.3,6,{ns:true})}B(16,.08,.08,0x888,0,2.6,-6,{ns:true});B(16,.08,.08,0x888,0,2.6,6,{ns:true});for(let i=0;i<30;i++){B(.06,2.6,.06,0x888,-8,1.3,-6+i*.4,{ns:true});B(.06,2.6,.06,0x888,8,1.3,-6+i*.4,{ns:true})}
  B(2,2.4,1,0xa8a8a0,6,1.2,-4);B(.9,1.6,.7,0x2a5fa8,3.4,.8,-4.4);glow(.6,.8,.05,0xdff4ff,3.4,1.2,-4.02,root);   // 계단실·자판기
  B(2.4,.5,.8,0x8a6a4a,-3,.35,3);B(2.4,.9,.14,0x8a6a4a,-3,.8,3.4);B(2.4,.5,.8,0x8a6a4a,2,.35,3.4);
  for(const [x,z,c] of[[-4,-3,0x2a8a5a],[-1,-4,0x4a7acc]])B(1.2,.7,1.2,c,x,.45,z);
  // 멀리 보이는 동네 (노을)
  for(let i=0;i<22;i++){const h=3+(i*7%9);B(3,h,3,[0xb8a898,0xc8b8a8,0xa8a0a0][i%3],-30+i*3,h/2,-22);if(i%2)glow(.5,.5,.1,0xffe08a,-30+i*3,h*.6,-20.4,root)}
  const sun=glow(5,5,.4,0xff9a4a,-6,8,-30,root);
  const o=regScene('rooftop',{root,cx,big:false,spots:{stand:{x:-1,y:0,z:1.6,yaw:Math.PI},sit:{x:-3,y:0,z:3.05,yaw:Math.PI,h:.7}},cam:{pos:[9.4,5.6,10],look:[0,1.5,-1]},env:{hemi:.7,sun:.55},bg:0xf4b88a});
  addNpc(o,2,3.4,Math.PI,{pose:'sit',age:16,male:false,outfit:UNI(false),y:.0});
})();
/* ---- 교무실: 선생님 책상들 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=11,H=4.6;
  roomShell(root,W,D,H,0xc8b898,0xf0ece0,0x9a8a68,'tile');
  B(.2,2.6,3,0xffffff,-W/2+.1,3,-1);B(.1,2.2,2.6,0x9fd3f2,-W/2+.17,3,-1,{ns:true});
  for(let i=0;i<3;i++)B(2.4,2.6,.5,0x8a9aae,-5+i*2.6,1.3,-D/2+.5);for(let r=0;r<3;r++)for(let k=0;k<10;k++)B(.3,.5,.3,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a][(r+k)%4],-5.8+(k%4)*.5+ Math.floor(k/4)*2.6*0,.5+r*.8,-D/2+.8,{ns:true}).visible=false;
  const seats=[];for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4+c*3.8,z=-1.2+r*3.6;B(2.6,.12,1.4,0xb8a07a,x,1.0,z);for(const [dx,dz] of[[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]])B(.1,.95,.1,0x6a5a42,x+dx,.5,z+dz,{ns:true});
    for(let k=0;k<4;k++)B(.7,.1+k*.06,.5,[0xf6f6f0,0xe8dcc4,0xc8d8e8][k%3],x-.6+(k%2)*.4,1.1+k*.06,z-.3,{ns:true});B(.5,.3,.4,0x2a2a32,x+.7,1.25,z-.2,{ns:true});chair(root,x,z+1.3,0x4a5a7a,0x4a5a7a);seats.push({x,z:z+1.35,r,c})}
  B(1,1.8,.8,0xdfe6ee,6.6,.9,-4.2);B(.4,.5,.4,0xcc4a4a,6.6,2,-4.2,{ns:true});B(1.8,1.2,1,0xcfd2d8,5.2,.6,-4.2);   // 정수기·커피
  canvasPlane(2.6,1.8,260,180,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.fillRect(0,0,w,34);c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('이달의 학사 일정',w/2,25);c.fillStyle='#333';c.font="18px 'Malgun Gothic',sans-serif";c.textAlign='left';['5/8 중간고사','5/20 체육대회','6/3 현충일','6/25 학부모 상담'].forEach((t,i)=>c.fillText(t,16,64+i*28))},root,0,3.2,-D/2+.1);
  const me=seats[4];
  const o=regScene('teacher_office',{root,cx,spots:{stand:{x:1.7,y:0,z:1.0,yaw:0},sit:null},cam:{pos:[11,7,9.2],look:[0,1.3,-.4]},env:{hemi:.85,sun:.4},bg:0xe8e4d6});
  const l=new THREE.PointLight(0xfff8f0,.7,28);l.position.set(0,4,0);root.add(l);
  for(const [i,s] of seats.entries()){if(i===4)continue;addNpc(o,s.x,s.z,Math.PI,{job:'교사',pose:i%2?'game':'sit',age:40+i*3,male:i%2===0,outfit:{top:0xf6f6f6,jacket:i%2?0x4a5a7a:0x5a4a3a,bottom:0x3a3a46,tie:i%2?null:0x7a1f2b,skirt:false,ribbon:null,shoe:0x222}})}
  o.snapSit=1;
  addNpc(o,me.x,me.z,Math.PI,{job:'교사',pose:'game',age:42,male:false,outfit:{top:0xffffff,jacket:0x8a5a7a,bottom:0x3a3a46,tie:null,skirt:true,ribbon:null,shoe:0x222}});
})();
/* ---- 시험장: 수능·모의고사·기말 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=12,H=5;
  roomShell(root,W,D,H,0xcfc8b4,0xe8eae6,0x8a9098,'tile');
  canvasPlane(5,1.4,500,140,(c,w,h)=>{c.fillStyle='#14202a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('조용히! 시험 중',w/2,h/2)},root,-2.6,3.6,-D/2+.1);
  B(1.3,1.3,.1,0xf6f6f6,3.6,4.2,-D/2+.1,{ns:true});B(.06,.5,.04,0x222,3.6,4.3,-D/2+.16,{ns:true});B(.4,.05,.04,0x222,3.7,4.2,-D/2+.16,{ns:true});   // 시계
  B(2.4,1.2,1,0x6a5a42,-4,.6,-4.6);B(.5,.1,.6,0xf6f6f0,-3.6,1.3,-4.6,{ns:true});B(.4,.3,.3,0x333,-4.4,1.35,-4.6,{ns:true});   // 감독관 책상
  const seats=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-4.8+c*3.2,z=-1.4+r*3.2;B(1.8,.1,1.2,0xe0d0a8,x,1.1,z);for(const dx of[-.8,.8])for(const dz of[-.5,.5])B(.1,1.05,.1,0x666,x+dx,.55,z+dz,{ns:true});B(.7,.05,.5,0xfafaf5,x-.2,1.17,z+.05,{ns:true});B(.3,.06,.06,0xcc4a4a,x+.4,1.17,z+.2,{ns:true});schoolChair(root,x,z+1.05,0x7a8aa0);seats.push({x,z:z+1.05,r,c})}
  const me=seats.find(s=>s.r===1&&s.c===1);
  const o=regScene('school_exam',{root,cx,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:0,y:0,z:4.5,yaw:Math.PI}},cam:{near:[10.5,6.6,7.4],pos:[12.5,8.4,10],look:[0,1.5,-.6]},env:{hemi:.8,sun:.3},bg:0xdfe4e6});o.me=me;
  const l=new THREE.PointLight(0xf4f8ff,.8,32);l.position.set(0,4.4,.5);root.add(l);
  for(const s of seats){if(s===me)continue;uniNpc(o,s.x,s.z,Math.PI,'study',{y:-.16})}
  addNpc(o,-2.2,-4.6,0,{job:'교사',pose:'idle',age:45,male:true,outfit:{top:0xf6f6f6,jacket:0x4a4a56,bottom:0x3a3a46,tie:0x2a5fa8,skirt:false,ribbon:null,shoe:0x222}});
})();
/* ---- 과학실 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=16,D=11,H=4.8;
  roomShell(root,W,D,H,0x8a8a92,0xe4eaee,0x5a6270,'tile');
  B(9,2.4,.14,0x2f5d46,-2,3,-D/2+.1,{ns:true});canvasPlane(8.6,2.1,860,210,(c,w,h)=>{c.fillStyle='rgba(240,244,236,.92)';c.font="bold 44px 'Malgun Gothic',sans-serif";c.fillText('산·염기 중화 반응',24,52);c.font="34px 'Malgun Gothic',sans-serif";c.fillText('HCl + NaOH → NaCl + H₂O',24,110);c.fillText('pH 지시약: 페놀프탈레인',24,160)},root,-2,3,-D/2+.18);
  const seats=[];for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=-4.4+c*4.2,z=-.8+r*3.8;B(3,.14,1.6,0x2a2f3a,x,1.0,z);B(2.9,.9,1.5,0x6a727e,x,.5,z);meshIn(root,cylOf(.18,.22,.5,10),[0x4acc8a,0xff6a6a,0x6ad0ff][(r+c)%3],x-.9,1.3,z-.2);meshIn(root,sphOf(.22),0xffd23f,x-.2,1.25,z+.1);meshIn(root,cylOf(.1,.1,.55,8),0xcfe8f4,x+.4,1.3,z-.2);B(.3,.4,.3,0x333,x+1,1.25,z,{ns:true});
    B(.5,.5,.5,0x8a8a92,x-.6,.25,z+1.2,{ns:true});B(.5,.5,.5,0x8a8a92,x+.6,.25,z+1.2,{ns:true});seats.push({x,z:z+1.25})}
  B(2.6,.14,1.2,0x2a2f3a,6,1.0,-4);B(.9,.9,.9,0xcfd2d8,6.3,1.5,-4,{ns:true});   // 교탁
  for(let i=0;i<3;i++){B(.4,1.6,.4,0xdde4e8,-7.4,.8,-4+i*2.4,{ns:true});}   // 해골모형 대신 표본장 느낌
  B(1.4,3.2,.6,0xc8d0d8,-7.2,1.6,3);B(1.2,.1,.5,0xaab4be,-7.2,1.2,3,{ns:true});for(let i=0;i<8;i++)meshIn(root,cylOf(.1,.1,.4,8),[0x4acc8a,0xff6a6a,0x6ad0ff,0xffd23f][i%4],-7.5+(i%4)*.3,1.5+Math.floor(i/4)*.8,3.1);
  const me=seats[4];
  const o=regScene('science_lab',{root,cx,spots:{sit:null,stand:{x:me.x,y:0,z:me.z-.4,yaw:Math.PI}},cam:{pos:[11,7.2,9],look:[0,1.4,.2]},env:{hemi:.8,sun:.4},bg:0xe4eaee});
  const l=new THREE.PointLight(0xf4fcff,.7,28);l.position.set(0,4.2,.5);root.add(l);
  for(const [i,s] of seats.entries()){if(i===4)continue;uniNpc(o,s.x+(i%2?-.6:.6),s.z-.4,Math.PI,'idle')}
  addNpc(o,6,-4.8,0,{pose:'preach',age:46,male:true,outfit:{top:0xffffff,jacket:0xffffff,bottom:0x3a3f52,tie:null,skirt:false,ribbon:null,shoe:0x222}});
})();
/* ---- 기존 교실 디테일 보강 ---- */
LATE.push(()=>aug('school',(root,B,o,tick)=>{   // 시간표 · 급식 우유 상자 · 분리수거함 · 천장 형광등 · 흔들리는 커튼
  canvasPlane(2.2,2.4,220,240,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.fillRect(0,0,w,34);c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('1학년 3반 시간표',w/2,25);c.fillStyle='#333';c.font="17px 'Malgun Gothic',sans-serif";['국어  수학  영어','과학  사회  체육','음악  미술  기술','도덕  역사  자율'].forEach((t,i)=>c.fillText(t,w/2,64+i*34))},root,-5.5,3.6,-6.5+.2);
  B(1.2,1,.8,0xe8eef4,7.4,.5,4.8);B(1.2,1,.8,0xcfe8d0,7.4,.5,3.8);B(1.2,1,.8,0xe8d8b0,7.4,.5,2.8);   // 분리수거함 3통
  B(1.4,.7,1.2,0xfafaf5,7.2,.35,-5.4);for(let i=0;i<6;i++)B(.4,.4,.5,0xfafaf5,6.7+(i%3)*.5,.8+Math.floor(i/3)*.4,-5.4,{ns:true});   // 우유 상자
}));
/* 고등학교 야자실에 졸고 있는 학생·간식·D-day 달력 */
aug('school_high',(root,B,o,tick)=>{
  canvasPlane(1.8,2,180,200,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#cc2f3f';c.fillRect(0,0,w,40);c.fillStyle='#fff';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('11월',w/2,30);c.fillStyle='#333';c.font="20px sans-serif";for(let i=0;i<28;i++)c.fillText(String(i+1),20+(i%7)*23,70+Math.floor(i/7)*28);c.strokeStyle='#cc2f3f';c.lineWidth=3;for(let i=0;i<12;i++){c.beginPath();c.moveTo(10+(i%7)*23,60+Math.floor(i/7)*28);c.lineTo(30+(i%7)*23,80+Math.floor(i/7)*28);c.stroke()}},root,6.2,3.4,-6+.1);
  B(1.6,2,.6,0xe8e8f0,-7.4,1,4.4);for(let i=0;i<4;i++)B(.4,.3,.4,[0xcc4a4a,0xffd23f,0x4a7acc,0x3add8a][i],-7.4+(i%2)*.4-.2,2.2+Math.floor(i/2)*.3,4.4,{ns:true});   // 간식 선반
});
/* ---- 교수 연구실: 면담·진로 상담 ---- */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=12,D=9,H=4.4;
  roomShell(root,W,D,H,0x9a7a58,0xece4d2,0x5a4632,'tile');
  for(const sx of[-3.9,3.9]){B(2.8,3.2,.5,0x6a4a30,sx,1.6,-D/2+.3);for(let r=0;r<4;r++)for(let k=0;k<9;k++)B(.22,.52,.3,[0xcc4a4a,0x3a6ab8,0x4a9a6a,0xd8a84a,0x7a5a9a][(r*2+k)%5],sx-1.1+k*.27,.45+r*.75,-D/2+.5,{ns:true})}   // 책장 둘
  canvasPlane(2.4,1.2,240,120,(c,w,h)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,w,h);c.strokeStyle='#8a6a3a';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#3a2a1a';c.textAlign='center';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('교수 연구실',w/2,56);c.font="18px 'Malgun Gothic',sans-serif";c.fillText('면담 14:00 ~ 17:00',w/2,92)},root,0,3.1,-D/2+.1);
  B(2.8,.12,1.3,0x7a5436,0,1.02,-1.2);B(2.6,.9,.08,0x6a4830,0,.5,-.62);for(const dx of[-1.3,1.3])B(.1,.96,1.2,0x6a4830,dx,.48,-1.2,{ns:true});
  B(.6,.05,.45,0xfafaf5,-.3,1.11,-1.0,{ns:true});B(.5,.34,.05,0x2a2a32,.85,1.28,-1.35,{ns:true});for(let i=0;i<4;i++)B(.55,.07,.42,[0xf6f6f0,0xe8dcc4,0xc8d8e8][i%3],-1.0,1.12+i*.07,-1.35,{ns:true});
  const g=new THREE.Group();g.position.set(0,0,-2.3);g.rotation.y=Math.PI;root.add(g);chair(g,0,0,0x3a3a46,0x3a3a46);
  B(1.0,.08,.7,0x8a6a48,3.4,.55,1.2);B(.1,.52,.1,0x5a4632,3.4,.27,1.2,{ns:true});B(.5,.12,.35,0x3a6ab8,3.4,.65,1.2,{ns:true});   // 손님용 작은 탁자
  const o=regScene('prof_office',{root,cx,spots:{stand:{x:.5,y:0,z:.55,yaw:Math.PI},sit:null},cam:{pos:[7.4,4.6,5.2],look:[0,1.2,-.7]},env:{hemi:.85,sun:.4},bg:0xe8e0d0});
  o.snapSit=1;
  const l=new THREE.PointLight(0xfff0d8,.6,22);l.position.set(0,3.8,0);root.add(l);
  addNpc(o,0,-2.3,0,{pose:'sit',age:58,male:true,outfit:{top:0xf6f6f6,jacket:0x5a4a3a,bottom:0x3a3a46,tie:0x2a4a6a,skirt:false,ribbon:null,shoe:0x222}});
})();
