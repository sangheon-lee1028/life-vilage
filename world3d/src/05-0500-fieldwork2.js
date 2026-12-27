/* ===== 현장 직장 2차 다듬기: 병원(대기실·진료실·병실·동물병원) · 경찰서 · 소방서 =====
 * 소품 · 안내선 · 모니터 · 경광등 · 오가는 의료진/경찰/소방관 · 환자와 피의자 */
(function(){
  const ext=(key,fn)=>{const o=SCENES[key];if(!o)return;const root=o.root,B=Bx(root),prev=o.tick,ticks=[];fn({root,B,o,ticks});o.tick=(T,a,b)=>{if(prev)prev(T,a,b);for(const f of ticks)f(T)}};
  const clock=(root,B,x,y,z,ry)=>{B(.9,.9,.08,0xffffff,x,y,z);canvasPlane(.8,.8,100,100,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(50,50,46,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(50,50);g.lineTo(50,18);g.moveTo(50,50);g.lineTo(74,58);g.stroke()},root,x,y,z+.06,ry||0)};
  const plant=(root,B,x,z)=>{B(.6,.6,.6,0xb06a3a,x,.3,z);B(.9,1.1,.9,0x3f9a4a,x,1.1,z,{ns:true});B(.6,.7,.6,0x4aaa5a,x,1.8,z,{ns:true})};
  const poster=(root,x,y,z,ry,w,h,draw)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),draw,root,x,y,z,ry);
  const walker=(o,path,sp,d,outfit,male)=>addNpc(o,0,0,0,{path,sp:sp||1.1,d:d||0,age:30,male,outfit});
  const NURSE=(c)=>({top:c||0xf8b8c8,bottom:c||0xf8b8c8,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf4f4f4,cap:null});
  const COAT={top:0xffffff,bottom:0x3a4256,jacket:0xffffff,tie:null,skirt:false,ribbon:null,shoe:0x222};
  const GOWN={top:0xbfe4f4,bottom:0xbfe4f4,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xe8e8e8};
  const POL={top:0x2a3a6a,bottom:0x1f2a4a,jacket:0x2a3a6a,tie:0x15151c,skirt:false,ribbon:null,shoe:0x15151c,cap:0x1f2a4a};
  const FG={top:0xe8b020,bottom:0x2a2a30,jacket:0xe8b020,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:0xe8402a};
  /* 🏥 병원 대기실 (16×12) */
  ext('hospital',({root,B,ticks,o})=>{
    B(.1,2.8,1.1,0xb8c0cc,-7.9,1.4,-3.4);B(.1,2.8,1.1,0xb8c0cc,-7.9,1.4,-2.2);B(2.6,.1,.1,0xcfd4dc,-7.9,2.95,-2.8,{ns:true});
    const er=glow(1.3,.5,.04,0xff3a3a,-7.85,3.4,-2.8,root);
    poster(root,-7.8,3.4,-2.8,Math.PI/2,1.2,.45,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('응급실 ER',w/2,h/2)});
    for(const [x,c] of[[-5.2,0x4a8ae8],[-4.7,0x3aaa6a],[-4.2,0xe8402a]])B(.25,.02,8,c,x,.03,1,{ns:true});   // 바닥 안내선
    B(.8,2,1,0xe84a4a,-7.5,1,.4);glow(.05,1,.7,0xfff4d8,-7.08,1.2,.4,root);B(.2,.1,.6,0x2a2a32,-7.1,.4,.4,{ns:true});   // 자판기
    B(2,1.2,.1,0x15151c,-7.9,2.8,2.8);const tv=poster(root,-7.84,2.8,2.8,Math.PI/2,1.8,1,(c,w,h)=>{c.fillStyle='#2a6a8a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('건강 정보',w/2,50);c.font="16px 'Malgun Gothic',sans-serif";c.fillText('손 씻기 30초!',w/2,80)});
    B(2.6,1.1,.8,0x7aa8c8,6.6,.55,-1.8);B(2.4,.9,.7,0x8ac8e8,6.6,.62,-1.8,{ns:true});const fish=[0,1,2,3].map(i=>glow(.2,.12,.08,[0xff8a2a,0xffd23f,0xff5a8a,0x7ad8ff][i],6.6,.7,-1.8,root));   // 수족관
    B(2,.14,.8,0xe8ecf0,-5.8,.9,3.8);B(1.9,.1,.7,0xffffff,-5.8,1.0,3.8,{ns:true});for(const dx of[-.8,.8])B(.1,.8,.1,0x888,-5.8+dx,.45,3.8,{ns:true});   // 이동 침대
    for(let i=0;i<4;i++)B(.5,.5,.5,[0xe84a4a,0x4a8ae8,0xffd23f,0x4acc8a][i],-4.6+i*.55,.25,5.2,{ns:true});   // 어린이 코너
    poster(root,4.2,3.4,-5.9,0,1.2,1.6,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a6ad8';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('손 씻기',w/2,28);c.fillStyle='#4aa8e8';c.beginPath();c.arc(w/2,90,30,0,7);c.fill()});
    poster(root,5.6,3.4,-5.9,0,1.2,1.6,(c,w,h)=>{c.fillStyle='#fff6e8';c.fillRect(0,0,w,h);c.fillStyle='#d8362a';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('건강검진',w/2,28);c.fillStyle='#2a8a4a';c.fillRect(30,50,w-60,10);c.fillRect(30,74,w-80,10)});
    clock(root,B,0.8,4.4,-5.9);
    ticks.push(T=>{er.material.opacity=Math.sin(T*3)>0?1:.25;er.material.transparent=true;tv.material.opacity=.85+Math.sin(T*5)*.1;tv.material.transparent=true;fish.forEach((f,i)=>{f.position.set(6.6+Math.sin(T*.8+i*1.7)*.9,.6+Math.sin(T*1.3+i)*.2+.1,-1.8+Math.cos(T*.8+i*1.7)*.2);})});
    walker(o,[[-6,-2.2],[7,-2.2],[7,-1.6],[-6,-1.6]],1.2,0,NURSE(0xf8b8c8),false);
    walker(o,[[-6.5,1.4],[7,1.4],[7,2.0],[-6.5,2.0]],1.0,5,COAT,true);
    walker(o,[[-4.2,-2],[-4.2,5],[-4.8,5],[-4.8,-2]],.5,0,GOWN,true);
  });
  /* 🩺 진료실 (14×10) */
  const clinicExtra=({root,B,ticks,o},vet)=>{
    B(1,.5,.5,0xe8ecf0,-3.4,.25,-4.3);B(.4,1.4,.3,0xf4f4ec,-3.4,1.2,-4.3);B(.4,.4,.4,0xf4f4ec,-3.4,2.1,-4.3,{ns:true});   // 인체 모형
    B(1.2,.9,.8,0xd8dce4,3,.45,-4.4);B(1.1,.08,.7,0x7a8aa0,3,.92,-4.4,{ns:true});B(.1,.3,.1,0xaaa,3,1.15,-4.6,{ns:true});B(.3,.06,.1,0xaaa,3.15,1.3,-4.5,{ns:true});   // 세면대
    B(.9,.7,.5,0x2a2a32,6.2,1.5,-2.7);const ecg=poster(root,6.2,1.5,-2.44,0,.8,.55,(c,w,h)=>{c.fillStyle='#04120a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let x=0;x<w;x+=2){const p=(x%40)/40;c.lineTo(x,h/2-(p>.4&&p<.46?26:p>.46&&p<.52?-14:Math.sin(x/6)*2))}c.stroke()});
    const blip=glow(.07,.07,.04,0x6affc0,6.0,1.5,-2.4,root);
    B(.5,.1,.3,0x2a2a32,-.2,1.2,-3.1,{ns:true});B(.12,.4,.12,0x333,-.2,1.0,-3.1,{ns:true});B(.5,.25,.35,0xf4f4f0,.9,1.2,-3.3,{ns:true});B(.1,.08,.5,0x888,.2,1.2,-3.0,{ns:true});   // 책상 소품(청진기·혈압계)
    for(let i=0;i<5;i++)meshIn(root,cylOf(.12,.12,.34,8),[0xff7a7a,0x7ad8ff,0x9aff7a,0xffd23f,0xd88aff][i],-5.8+i*.28,2.4,-4.2,false);   // 약장 시약병
    B(.05,2.2,2.4,0xcfeee8,3.6,1.3,-.2,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfeee8,transparent:true,opacity:.35});   // 침대 커튼
    poster(root,-2.5,3,-4.88,0,1.2,1.6,(c,w,h)=>{c.fillStyle='#fffdf0';c.fillRect(0,0,w,h);c.fillStyle='#c23a3a';c.fillRect(w/2-3,30,6,90);c.fillStyle='#e8a8a0';c.fillRect(w/2-22,50,44,40);c.fillStyle='#333';c.font="bold 14px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(vet?'강아지 해부도':'인체 해부도',w/2,18)});
    clock(root,B,0,3.9,-4.9);plant(root,B,-6,3.6);
    ticks.push(T=>{blip.position.x=5.85+((T*.5)%1)*.8;blip.position.y=1.5+(Math.sin(T*9)>.9?.12:0);ecg.material.opacity=.92+Math.sin(T*5)*.05;ecg.material.transparent=true});
    walker(o,[[-4.5,3.7],[4,3.7],[4,2.9],[-4.5,2.9]],1.0,0,NURSE(vet?0x8ad8c8:0xb8e0f0),false);
  };
  ext('clinic',(c)=>{clinicExtra(c,false);addNpc(c.o,3.2,1.2,Math.PI,{job:'간호사',pose:'wave',age:34,male:false,outfit:NURSE(0xb8e0f0)})});
  /* 🐾 동물병원 */
  ext('vet',(c)=>{
    clinicExtra(c,true);const {root,B,ticks}=c;
    const dog=(x,z,col)=>{B(.7,.45,.5,col,x,.5,z);B(.4,.4,.4,col,x+.45,.8,z);B(.1,.3,.1,0x6a4a2a,x+.4,1.1,z-.15,{ns:true});B(.1,.3,.1,0x6a4a2a,x+.4,1.1,z+.15,{ns:true});B(.12,.12,.4,col,x-.45,.7,z,{ns:true})};
    for(let i=0;i<3;i++){B(1.3,1.1,1.2,0xe8ecf0,-5.6,.55,.6+i*1.3);B(1.2,.04,1.1,0xc8d0d8,-5.6,.1,.6+i*1.3,{ns:true});for(let k=0;k<5;k++)B(.04,.9,.04,0x888,-5.0,.55,.1+i*1.3+k*.25,{ns:true})}   // 케이지 3칸
    dog(-5.7,.6,0xc8a060);B(.5,.3,.4,0xe8e0d0,-5.7,.3,1.9);B(.3,.3,.3,0xe8e0d0,-5.4,.55,1.9);B(.4,.3,.4,0x3a3a42,-5.7,.3,3.2);B(.3,.3,.3,0x3a3a42,-5.4,.55,3.2);   // 케이지 속 동물들
    B(1.6,1,.8,0xe8ecf0,1.2,.5,3.8);B(1.4,.1,.7,0x6a8aa8,1.2,1.05,3.8,{ns:true});dog(1,3.8,0xe8d8b0);   // 진료대 위 강아지
    B(.9,.2,.9,0x888890,-1.5,.1,3.8);B(.7,.5,.1,0x15151c,-1.5,.45,3.5,{ns:true});   // 체중계
  });
  /* 🛏️ 병실 (12×9) */
  ext('hospital_ward',({root,B,ticks,o})=>{
    for(const x of[-1.2,.5,1.0])B(.06,2.4,2.6,0xcfeee8,x,1.3,-1.4,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xcfeee8,transparent:true,opacity:.35});   // 칸막이 커튼
    const mon=poster(root,-.4,1.8,-3.84,0,1,.65,(c,w,h)=>{c.fillStyle='#04120a';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let x=0;x<w;x+=2){const p=(x%46)/46;c.lineTo(x,h/2-(p>.4&&p<.46?30:p>.46&&p<.52?-16:Math.sin(x/7)*2))}c.stroke();c.fillStyle='#ff6a6a';c.font='bold 18px monospace';c.fillText('♥ 72',8,20)});
    const blip=glow(.08,.08,.04,0x6affc0,-.8,1.8,-3.78,root);
    const drops=[0,1].map(i=>glow(.06,.1,.06,0xcfeaff,-.8,3,-3.6,root));
    B(.7,.9,.7,0xe8dcc8,2.4,.45,-3.8);B(.3,.3,.3,0xcfeaff,2.4,1.15,-3.8,{ns:true});for(let i=0;i<3;i++)B(.12,.4,.12,[0xff7a9a,0xffd23f,0xffffff][i],2.3+i*.1,1.5,-3.8,{ns:true});B(.4,.2,.4,0xc8a060,2.8,1.05,-3.7,{ns:true});B(.14,.14,.14,0xe8402a,2.7,1.25,-3.7,{ns:true});   // 꽃병 · 과일 바구니
    for(let i=0;i<5;i++)B(.5,.4,.04,[0xffd8e0,0xd8f0ff,0xfff4b8,0xe0ffd8,0xffe0f8][i],-5.5,2.4+(i%2)*.0+.0,-3+i*.9,{ns:true});   // 쾌유 카드
    poster(root,-5.5,2.6,-.6,Math.PI/2,2,1,(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);c.fillStyle='#d8362a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('면회 시간 14:00~20:00',w/2,40);c.fillStyle='#555';c.font="15px 'Malgun Gothic',sans-serif";c.fillText('조용히 해 주세요',w/2,72)});
    clock(root,B,-4,3.4,-4.4);
    addNpc(o,2.8,.4,0,{pose:'sleep',y:1.03,age:60,male:true,outfit:GOWN});
    ticks.push(T=>{blip.position.x=-.85+((T*.6)%1)*.9;blip.position.y=1.8+(Math.sin(T*9)>.9?.15:0);mon.material.opacity=.92+Math.sin(T*6)*.05;mon.material.transparent=true;drops.forEach((d,i)=>{const k=(T*.8+i*.5)%1;d.position.set(-.8,2.9-k*1.3,-3.6);d.material.opacity=1-k;d.material.transparent=true})});
    walker(o,[[-4,3.6],[4.8,3.6],[4.8,2.9],[-4,2.9]],.9,0,NURSE(0xb8e0f0),false);
  });
  /* 🚓 경찰서 (16×12) */
  ext('police',({root,B,ticks,o})=>{
    const rl=glow(.5,.4,.05,0xff2b2b,-.6,4.9,-5.85,root),bl=glow(.5,.4,.05,0x2b6aff,.6,4.9,-5.85,root);   // 경광등
    for(let i=0;i<10;i++)B(.06,2.6,.06,0x555,5.6+i*.24,1.3,-2.6,{ns:true});B(.06,2.6,3.4,0x555,5.6,1.3,-4.3,{ns:true});B(.06,2.6,3.4,0x555,8,1.3,-4.3,{ns:true});B(2.2,.4,.8,0x6a6a72,6.8,.2,-5.4);B(.8,.1,.8,0x888890,6.8,.5,-5.4,{ns:true});   // 유치장
    addNpc(o,6.9,-4.4,0,{pose:'sad',age:28,male:true,outfit:{top:0x6a6a72,bottom:0x6a6a72,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x333}});
    for(let i=0;i<4;i++){B(.8,2.4,.5,0x6a7a8a,-7.6,1.2,-3+i*.9,{ns:true});cabFace(B,.5,2.4,.8,0x6a7a8a,-7.6,1.2,-3+i*.9,'locker','x')}   // 사물함
    poster(root,6,3.3,-5.9,0,2.6,1.7,(c,w,h)=>{c.fillStyle='#c8b88a';c.fillRect(0,0,w,h);c.strokeStyle='#d8362a';c.lineWidth=3;const pts=[[40,50],[120,40],[200,70],[70,130],[170,140]];c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();pts.forEach(([x,y],i)=>{c.fillStyle='#fff';c.fillRect(x-16,y-20,32,36);c.fillStyle='#8a8a8a';c.fillRect(x-12,y-16,24,20)});c.fillStyle='#d8362a';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('수사 현황',10,22)});   // 수사 보드
    poster(root,-1.6,3.5,-5.9,0,1.6,1.1,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c23a3a';c.beginPath();c.arc(80,55,26,Math.PI,0);c.fill();c.fillStyle='#2a5fa8';c.beginPath();c.arc(80,55,26,0,Math.PI);c.fill()});   // 태극기
    for(const x of[-4,3]){B(.5,.3,.3,0x2a2a32,x+1,1.3,-3.6,{ns:true});B(.04,.4,.04,0x888,x+1.1,1.6,-3.6,{ns:true})}   // 무전기
    B(1.8,1,.8,0x3a3a46,-7,.5,4.6);B(.5,.7,.5,0x1a1a22,-7.4,1.35,4.6,{ns:true});B(.3,.2,.3,0xffffff,-6.6,1.1,4.6,{ns:true});const st=steam(root,-7.4,1.8,4.6,2,0xf4f4f0,.7,.12,.1);ticks.push(T=>st(T));   // 커피
    clock(root,B,-4,4.6,-5.9);
    ticks.push(T=>{const k=Math.floor(T*2)%2;rl.material.opacity=k?1:.15;bl.material.opacity=k?.15:1;rl.material.transparent=bl.material.transparent=true});
    walker(o,[[-6,4.8],[6,4.8],[6,4.0],[-6,4.0]],1.3,0,POL,true);
    walker(o,[[-6.5,-1.2],[-6.5,3],[-5.8,3],[-5.8,-1.2]],1.0,3,{top:0xe8e0d0,bottom:0x3a3a46,jacket:0x6a5a42,tie:null,skirt:false,ribbon:null,shoe:0x222},true);   // 형사
  });
  /* 🚒 소방서 (16×10) */
  ext('work_fire',({root,B,ticks,o})=>{
    for(let i=0;i<4;i++){const x=-7.6;B(.9,2.4,.7,0x6a6a72,x,1.2,-1.5+i*1.0,{ns:true});B(.5,.4,.5,0xe8b020,x+.2,2.7,-1.5+i*1.0,{ns:true});B(.4,.5,.4,0x222,x+.2,.25,-1.1+i*1.0,{ns:true})}   // 방화복 락커
    meshIn(root,cylOf(.09,.09,5,10),0xc8ccd4,-5.6,2.5,-3.6,false);B(1.6,.1,1.6,0x6a6a72,-5.6,4.9,-3.6,{ns:true});   // 미끄럼 봉
    const bell=glow(.6,.4,.06,0xff2c2c,-.8,4.2,-4.85,root);B(.8,.5,.08,0x333,-.8,4.2,-4.88,{ns:true});
    poster(root,-.4,2.6,-4.88,0,3.2,1.6,(c,w,h)=>{c.fillStyle='#0a1220';c.fillRect(0,0,w,h);c.fillStyle='#4a8ae8';c.fillRect(8,8,120,h-16);c.strokeStyle='#8ac8ff';c.lineWidth=2;for(let i=1;i<6;i++){c.beginPath();c.moveTo(8+i*20,8);c.lineTo(8+i*20,h-8);c.stroke();c.beginPath();c.moveTo(8,8+i*16);c.lineTo(128,8+i*16);c.stroke()}c.fillStyle='#ff4a4a';c.beginPath();c.arc(70,60,6,0,7);c.fill();c.fillStyle='#ffd23f';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('출동 대기',140,30);c.fillStyle='#9affc8';c.font="14px 'Malgun Gothic',sans-serif";['01 화재 신고 접수','02 구급 출동 완료','03 훈련 일정'].forEach((t,i)=>c.fillText(t,140,56+i*22))});   // 출동 상황판
    B(2.4,.9,1.1,0x9a7a52,-4.5,.45,2.6);B(.5,.1,.5,0xf4f0e8,-5.2,1.0,2.6,{ns:true});B(.5,.1,.5,0xf4f0e8,-3.8,1.0,2.6,{ns:true});B(.3,.2,.3,0xcc4a3a,-4.5,1.1,2.6,{ns:true});const fs=steam(root,-4.5,1.4,2.6,2,0xf4f4f0,.7,.12,.1);   // 식탁
    B(2,.2,1,0x6a6a72,-7,.3,3.6);B(2,.2,1,0x6a6a72,-7,1.3,3.6);B(.1,1.6,.1,0x555,-8,.8,3.6,{ns:true});B(.1,1.6,.1,0x555,-6,.8,3.6,{ns:true});B(1.8,.12,.9,0x3a5a8a,-7,.45,3.6,{ns:true});   // 2층 침대
    B(.8,.3,.3,0xe8c8a0,5.6,.2,3.4);B(.3,.3,.3,0xe8c8a0,6.2,.3,3.4,{ns:true});   // 구조 훈련용 인형
    meshIn(root,cylOf(.5,.5,.6,12),0x2a2a32,5.6,.3,1.6,false);meshIn(root,cylOf(.38,.38,.12,12),0xe8b020,5.6,.64,1.6,false);   // 호스 릴
    for(let i=0;i<8;i++)B(.08,.08,.6,0xaaa,7.9,.6+i*.55,-3.8+(i%2)*0,{ns:true});B(.08,4.4,.08,0xaaa,7.9,2.8,-3.9,{ns:true});B(.08,4.4,.08,0xaaa,7.9,2.8,-3.5,{ns:true});   // 사다리
    clock(root,B,2.5,3.9,-4.9);
    ticks.push(T=>{fs(T);bell.material.opacity=Math.sin(T*4)>0?1:.3;bell.material.transparent=true});
    walker(o,[[-6.5,4.2],[6.5,4.2],[6.5,3.4],[-6.5,3.4]],2.2,0,FG,true);
    walker(o,[[-6,-3.2],[-3,-3.2],[-3,.8],[-6,.8]],1.2,4,{top:0xe84a2a,bottom:0x2a2a30,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222},false);
  });
})();
