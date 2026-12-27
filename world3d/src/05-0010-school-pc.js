/* ===== 교실 · PC방 =====
 * 같은 단면도 방식. 반 친구와 다른 손님은 가만히 앉아 각자 할 일을 한다(가벼운 배경 인물). */
function buildSchool(cx){
  const root=new THREE.Group();root.position.x=cx;scene.add(root);root.visible=false;
  const W=17,D=13,H=5.6,B=roomShell(root,W,D,H,0xd9c8a0,0xf2f2ec,0xcfc7b0,'tile');
  /* 칠판: 분필 글씨와 그림이 있는 진짜 칠판 */
  B(9.8,3.3,.22,0x8a5a2b,0,3.1,-D/2);B(9.4,2.9,.1,0x2f5d46,0,3.1,-D/2+.07,{ns:true});B(9.4,.2,.3,0x8a5a2b,0,1.55,-D/2+.15);
  canvasPlane(9.2,2.7,736,216,(c,w,h)=>{
    c.fillStyle='rgba(240,244,236,.92)';c.font="bold 40px Jua,'Malgun Gothic',sans-serif";c.textBaseline='top';
    c.fillText('오늘의 수업',24,14);c.font="30px Jua,'Malgun Gothic',sans-serif";c.fillText('x² + 3x + 2 = 0  →  (x+1)(x+2)',24,70);
    c.fillText('The early bird catches the worm.',24,118);c.fillText('3월 · 수행평가 다음 주 금요일!',24,164);
    c.strokeStyle='rgba(240,244,236,.8)';c.lineWidth=3;c.beginPath();c.moveTo(560,40);c.lineTo(660,40);c.lineTo(610,-0);c.closePath();c.stroke();c.beginPath();c.arc(660,130,34,0,6.28);c.stroke();c.beginPath();c.moveTo(626,130);c.lineTo(694,130);c.stroke();
  },root,0,3.1,-D/2+.15);
  B(.5,.14,.14,0xf4f4f0,3.9,1.74,-D/2+.15,{ns:true});B(.4,.12,.14,0xf0d070,3.3,1.74,-D/2+.15,{ns:true});
  // 시계 · 게시판 · 시간표 · 태극기 대신 단색 깃발 · 급훈
  B(.9,.9,.1,0xf6f6f6,6.4,4.6,-D/2+.1,{ns:true});B(.06,.34,.04,0x222,6.4,4.7,-D/2+.16,{ns:true});B(.28,.06,.04,0x222,6.5,4.6,-D/2+.16,{ns:true});
  canvasPlane(3.2,.7,512,112,(c,w,h)=>{c.fillStyle='#fff3c4';c.fillRect(0,0,w,h);c.fillStyle='#5a3a22';c.font="bold 44px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('성실 · 배려 · 도전',w/2,h/2)},root,-3.6,4.7,-D/2+.12);
  B(2.6,1.7,.08,0xd9b36a,-7,3.4,-D/2+.1,{ns:true});for(let i=0;i<6;i++)B(.65,.5,.04,[0xff8fb8,0x8fd3ff,0xffe08a,0xb8e6a0,0xffffff,0xd8a8ff][i],-8+(i%3)*.8,3.8-Math.floor(i/3)*.7,-D/2+.15,{ns:true});
  canvasPlane(1.7,2.2,170,220,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.fillRect(0,0,w,28);c.fillStyle='#fff';c.font="bold 20px Jua,'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('시간표',w/2,22);c.fillStyle='#333';c.font="16px Jua,'Malgun Gothic',sans-serif";['국어','수학','영어','과학','체육','음악'].forEach((t,i)=>c.fillText(t,w/2,52+i*28))},root,-9.2,3.0,-D/2+.12);
  // 창문 (왼쪽 벽) + 커튼 + 창턱 화분
  for(let i=0;i<3;i++){const z=-3.6+i*3.6;B(.2,2.4,2.6,0xffffff,-W/2,3.3,z);B(.1,2,2.2,0x9fd3f2,-W/2+.07,3.3,z,{ns:true});B(.14,2,.1,0xffffff,-W/2+.08,3.3,z,{ns:true});B(.5,.14,2.6,0xe8e0c8,-W/2+.3,2.0,z);B(.3,.4,.3,0xb06a3a,-W/2+.4,2.3,z-.6);B(.4,.5,.4,0x3f9a4a,-W/2+.4,2.75,z-.6)}
  for(const z of[-5.2,-1.6,2])B(.2,3.2,.7,0x8fb8d8,-W/2+.2,3.1,z,{ns:true});
  B(.6,3.4,.18,0xd8d4c8,-W/2+.4,.9,1.8,{ns:true});   // 라디에이터
  // 교탁 + 교사용 물건
  B(2.6,1.2,1.3,0x9a7448,-4.6,.6,-4.9);B(2.8,.1,1.5,0xb0884e,-4.6,1.25,-4.9);B(.9,.12,.7,0xfafaf5,-5.2,1.36,-4.9,{ns:true});B(.7,.12,.5,0x4a7acc,-4.2,1.36,-4.8,{ns:true});
  meshIn(root,sphOf(.38),0x4a8acc,-3.9,1.65,-5.1);B(.12,.4,.12,0x555,-3.9,1.4,-5.1,{ns:true});   // 지구본
  // 뒤쪽 사물함 + 청소도구 + 쓰레기통
  for(let i=0;i<4;i++){B(1.05,2.2,.8,i%2?0x8a9aae:0x7a8a9e,-W/2+.7,1.1,-5.6+i*1.1);cabFace(B,.8,2.2,1.05,i%2?0x8a9aae:0x7a8a9e,-W/2+.7,1.1,-5.6+i*1.1,'locker','x')}   // 뒤쪽 왼쪽 구석의 낮은 사물함
  B(.6,.7,.6,0x4a7a9a,6.6,.35,-3.6);B(.08,2.6,.08,0xb08a5a,7.2,1.3,-4.6,{ns:true});
  // 책상 3열 x 3행: 책·공책·필통·가방
  const seats=[],bookCols=[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a,0x9a5acc,0xdd7a3a];
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const x=-4.6+c*4.4,z=-2.0+r*3.4,k=r*3+c;
    B(2.2,.1,1.4,0xdcc8a0,x,1.12,z);for(const dx of[-.95,.95])for(const dz of[-.55,.55])B(.1,1.07,.1,0x666,x+dx,.55,z+dz,{ns:true});
    B(1.6,.5,.06,0x8a6a40,x,.8,z+.6,{ns:true});
    // 교과서(두꺼운 책) + 펼친 공책 + 필통 + 연필
    B(.85,.12,.62,bookCols[k%6],x-.55,1.23,z-.2,{ns:true});B(.8,.04,.57,0xfaf8f0,x-.55,1.3,z-.2,{ns:true});
    B(.62,.03,.46,0xffffff,x+.15,1.19,z+.05,{ns:true});for(let l=0;l<4;l++)B(.5,.012,.02,0x9ab,x+.15,1.205,z-.1+l*.1,{ns:true});
    B(.5,.12,.18,[0xff8fb8,0x6ab8e8,0xb8e6a0][k%3],x+.7,1.22,z-.35,{ns:true});B(.05,.05,.35,0xf0c040,x+.1,1.22,z+.25,{ns:true});
    B(.5,.6,.2,bookCols[(k+2)%6],x+1.2,.5,z+.5,{ns:true});   // 책상 옆에 걸린 가방
    schoolChair(root,x,z+1.7,0xd9a84a);   // 어른 몸 크기에 맞춘 학교 의자(04-home.js)
    seats.push({x,z:z+1.7,r,c});
  }
  const me=seats.find(s=>s.r===1&&s.c===1);
  const lights=[];const l=new THREE.PointLight(0xfff4e0,.7,34);l.position.set(0,5,1);root.add(l);lights.push(l);
  const o={root,seats,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:2.1,y:0,z:3.1,yaw:Math.PI+.4}},cam:{pos:[13.5,8.6,10],look:[0,1.6,-.4]},env:{hemi:.78,sun:.55},lights,cx,me};
  // 선생님: 칠판 앞에서 설명한다 (학생들을 마주 본다)
  o.teacher=addNpc(Object.assign(o,{cx}),-2.2,-4.6,0,{pose:'preach',age:26,male:false,outfit:{top:0xf4efe4,jacket:0x6a5a7a,bottom:0x3a3a46,skirt:true,tie:null,ribbon:null,shoe:0x2a2a2a}});
  o.teacher.g.scale.setScalar(1.02);
  return o;
}

function buildPcbang(cx){
  const root=new THREE.Group();root.position.x=cx;scene.add(root);root.visible=false;
  const W=16,D=12,H=5.4,B=roomShell(root,W,D,H,0x262633,0x14141f,0x2a2a3c,'carpet');
  // 네온
  glow(W-1,.14,.1,0xff4fd8,0,4.9,-D/2+.1,root);glow(W-1,.14,.1,0x4fd8ff,0,.9,-D/2+.1,root);glow(.14,4,.1,0x4fd8ff,-W/2+.1,2.6,-D/2+.1,root);
  glow(.1,4.2,.14,0xff4fd8,-W/2+.12,2.4,-3,root);glow(.1,.14,W/2,0x4fd8ff,-W/2+.12,4.9,0,root);
  sign('PC방',4.2,1.3,'#14141f','#ff4fd8',root,0,3,-D/2+.18,0,{fs:.7,border:'#4fd8ff'});
  // 컴퓨터 자리: 2줄 x 4칸, 모두 뒤쪽 벽(-z)을 보고 앉는다
  const mons=[],seats=[];
  for(let r=0;r<2;r++)for(let c=0;c<4;c++){
    const x=-5.4+c*3.6,z=-3.6+r*4.4;
    B(3,.12,1.5,0x3a3a52,x,1.1,z-.2);for(const dx of[-1.3,1.3])B(.12,1.05,1.3,0x2a2a3c,x+dx,.55,z-.2,{ns:true});
    B(1.6,.9,.1,0x111118,x,1.8,z-.55);const scr=glow(1.45,.75,.04,[0x4fd8ff,0xff4fd8,0x7aff9a,0xffd24f][(r*4+c)%4],x,1.8,z-.49,root);mons.push(scr);
    B(.2,.5,.2,0x111118,x,1.4,z-.55,{ns:true});B(.9,.05,.34,0x1a1a24,x,1.19,z+.15,{ns:true});
    box(1,.12,1,[0xdd3a5a,0x3a8add,0x3add8a,0xddaa3a][(r*4+c)%4],x,.5,z+1.35,root);box(1,1,.14,[0xdd3a5a,0x3a8add,0x3add8a,0xddaa3a][(r*4+c)%4],x,1,z+1.8,root);box(.14,.5,.14,0x333,x,.25,z+1.35,root,{ns:true});
    seats.push({x,z:z+1.4,r,c,scr});
  }
  // 카운터
  B(4,1.2,1.4,0x3a3a52,5,.6,4.6);B(1.2,.9,.1,0x111118,5.6,1.8,4.4);glow(1,.7,.04,0x7aff9a,5.6,1.8,4.46,root);B(1.5,1.4,.06,0xff4fd8,5,2.6,4.2,{ns:true});
  // 자판기·간식
  B(1.2,3,1,0xdd3a3a,-7,1.5,3.6);glow(.9,1.8,.04,0xffe9a0,-6.4,1.8,3.6,root);
  const lights=[];
  for(const [c,i,x,z] of[[0xff4fd8,1.1,-4,-2],[0x4fd8ff,1.1,4,-2],[0xff4fd8,.6,0,3]]){const l=new THREE.PointLight(c,i,22);l.position.set(x,3.6,z);root.add(l);lights.push(l)}
  const me=seats.find(s=>s.r===0&&s.c===1);
  return {root,seats,mons,spots:{sit:{x:me.x,y:0,z:me.z,yaw:Math.PI},stand:{x:2,y:0,z:4.2,yaw:Math.PI+.4}},cam:{pos:[13.5,8.2,8.4],look:[0,1.6,-.8]},env:{hemi:.42,sun:.2},lights,cx,me};
}
