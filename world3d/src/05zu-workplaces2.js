/* ===== 직장 공간 2차 다듬기: 사무실 · 대기업 · 개발사 · 법률사무소 · 관공서 · 방송국 · 스튜디오 · 연구실 · 증권사 =====
 * 천장 조명 · 시계 · 탕비실 · 복합기 · 휴게 공간 · 오가는 직원 · 직종별 소품과 움직임 */
(function(){
  const ext=(key,fn)=>{const o=SCENES[key];if(!o)return;const root=o.root,B=Bx(root),prev=o.tick,ticks=[];fn({root,B,o,ticks});o.tick=(T,a,b)=>{if(prev)prev(T,a,b);for(const f of ticks)f(T)}};
  const clock=(root,B,x,y,z,ry)=>{B(.9,.9,.08,0xffffff,x,y,z);const p=canvasPlane(.8,.8,100,100,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(50,50,46,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(50,50);g.lineTo(50,18);g.moveTo(50,50);g.lineTo(74,58);g.stroke();g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(50+Math.cos(i*.5236)*40,50+Math.sin(i*.5236)*40);g.lineTo(50+Math.cos(i*.5236)*45,50+Math.sin(i*.5236)*45);g.stroke()}},root,x,y,z+.06,ry||0);return p};
  const lights=()=>{};   // 지붕이 열린 방이라 공중에 뜬 조명은 오히려 어색해서 쓰지 않는다
  const plant=(root,B,x,z,s)=>{s=s||1;B(.6*s,.6*s,.6*s,0xb06a3a,x,.3*s,z);B(.9*s,1.1*s,.9*s,0x3f9a4a,x,1.1*s,z,{ns:true});B(.6*s,.7*s,.6*s,0x4aaa5a,x,1.8*s,z,{ns:true})};
  const coffee=(root,B,ticks,x,z,ry)=>{B(1.8,1,.8,0x3a3a46,x,.5,z);B(.5,.7,.5,0x1a1a22,x-.4,1.35,z,{ns:true});B(.3,.2,.3,0xffffff,x+.3,1.1,z,{ns:true});B(.2,.2,.2,0xf4f0e8,x+.7,1.1,z+.1,{ns:true});const st=steam(root,x+.3,1.4,z,2,0xf4f0e8,.7,.12,.1);ticks.push(T=>st(T))};
  const printer=(root,B,ticks,x,z)=>{B(1.2,.9,.9,0xd8dce4,x,.45,z);B(1.1,.12,.8,0x5a6a8a,x,.96,z,{ns:true});const sh=glow(.6,.02,.5,0xfffffd,x,1.1,z,root);const lt=glow(.08,.08,.08,0x45ff67,x+.4,.8,z+.45,root);ticks.push(T=>{const k=(T*.6)%1;sh.position.set(x,1.02+Math.sin(k*3.14)*.35,z+.1-k*.3);sh.material.transparent=true;lt.material.opacity=Math.sin(T*6)>0?1:.2;lt.material.transparent=true})};
  const walker=(o,path,sp,d,suit,male)=>addNpc(o,0,0,0,{path,sp:sp||1.3,d:d||0,age:28,male,outfit:suit});
  const SU=(t,b,j,tie)=>({top:t,bottom:b||0x2f3548,jacket:j||null,tie:tie||null,skirt:false,ribbon:null,shoe:0x222});
  const SKT=(t,b)=>({top:t,bottom:b||0x3a3a52,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0x222});
  /* 🏢 회사 사무실(칸막이) */
  ext('office',({root,B,ticks,o})=>{
    o.cam.near=[10,6,7.6];
    lights(root,B,[-5.5,0,5.5],[-3.4,1.2],5.5);
    B(3,1.7,.1,0xffffff,-4,3.6,-6.4,{ns:true});canvasPlane(2.8,1.5,280,150,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a6ad8';[40,70,55,95,120].forEach((v,i)=>c.fillRect(24+i*48,140-v,34,v));c.fillStyle='#d8362a';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('이달의 매출 ▲ 12%',16,24)},root,-4,3.6,-6.33);
    coffee(root,B,ticks,6.5,-5.2);printer(root,B,ticks,-8,4.8);plant(root,B,-8.4,-5.6,1);B(1,.5,.8,0x8a7a62,-8.2,.25,2.2);
    B(.9,1.8,.8,0xb8c0cc,-8.3,.9,-4.8);B(.8,.04,.7,0x8a92a0,-8.3,.6,-4.8,{ns:true});B(.8,.04,.7,0x8a92a0,-8.3,1.2,-4.8,{ns:true});   // 서류 캐비닛
    walker(o,[[-8,5.8],[8,5.8],[8,5.1],[-8,5.1]],1.2,0,SU(0xffffff,0x3a3f52,0x3a3f52,0x7a1f2b),true);
    walker(o,[[-2.75,5],[-2.75,-5],[-2.2,-5],[-2.2,5]],1.0,4,SKT(0xf6f6f6,0x3a3f52),false);
  });
  /* 🏙️ 대기업(통창) */
  ext('work_corp',({root,B,ticks,o})=>{
    lights(root,B,[-6,-1.5,3,7],[-1.2,2.5],5.9);
    B(.1,2.8,1.1,0xaab0bc,-9.85,1.4,1.2);B(.1,2.8,1.1,0xaab0bc,-9.85,1.4,2.4);const ind=canvasPlane(1.2,.4,120,40,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#ff9a2a';g.font='bold 28px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('12 ▲',w/2,h/2)},root,-9.78,3.1,1.8,Math.PI/2);   // 엘리베이터
    B(2.6,.1,.1,0xcfd4dc,-9.8,3.5,1.8,{ns:true});
    B(.1,1.8,3.2,0xffffff,-9.85,3.2,-3.3);canvasPlane(3,1.6,300,160,(c,w,h)=>{c.fillStyle='#f4f8ff';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('2분기 사업 전략',14,32);c.strokeStyle='#d8362a';c.lineWidth=4;c.beginPath();c.moveTo(20,130);c.lineTo(100,90);c.lineTo(170,105);c.lineTo(260,45);c.stroke()},root,-9.78,3.2,-3.3,Math.PI/2);   // 발표 화면
    B(2.8,.5,1,0x3a4a6a,-7.4,.25,4.8);B(2.8,.9,.3,0x3a4a6a,-7.4,.7,5.25);B(1.4,.1,.8,0xd8c8a8,-7.4,.45,3.6);B(.2,.2,.2,0xffffff,-7.1,.6,3.6,{ns:true});plant(root,B,-9.2,3.2,1);   // 휴게 공간
    coffee(root,B,ticks,9,-4.9);printer(root,B,ticks,9,-1.6);clock(root,B,0,4.8,-6.3);
    for(let i=0;i<3;i++){B(.4,.4,.4,0xffffff,-8+i*1.5,1.3,-1.4,{ns:true});B(.3,.02,.4,0xeeeeee,-7.2+i*1.5,1.1,-1.4,{ns:true})}   // 회의 서류
    const pr=glow(.14,.14,.14,0x46ff68,-9.6,3.6,-3.3,root);ticks.push(T=>{ind.material.opacity=.85+Math.sin(T*2)*.12;ind.material.transparent=true;pr.material.opacity=Math.sin(T*4)>0?1:.3;pr.material.transparent=true});
    walker(o,[[0,5.6],[0,-4.8],[1.2,-4.8],[1.2,5.6]],1.3,0,SU(0xffffff,0x2f3548,0x2f3548,0x2a5fa8),true);
    walker(o,[[-4,5.8],[-9,5.8],[-9,4.6],[-4,4.6]],1.1,3,SKT(0xf6f6f6,0x2f3548),false);
  });
  /* 🚀 개발·스타트업 */
  ext('work_dev',({root,B,ticks,o})=>{
    lights(root,B,[-4,0,4],[-2,2.5],4.9);
    B(2.6,.9,1.4,0x3a8a5a,-5.5,.45,-1.2);B(2.8,.08,1.5,0x2a6a4a,-5.5,.92,-1.2,{ns:true});for(let i=0;i<4;i++){B(.04,.08,1.3,0xcfcfd6,-6.4+i*.6,1.05,-1.2,{ns:true});B(.12,.34,.12,i%2?0xe8402a:0x2a6ab0,-6.4+i*.6,.8,-1.0,{ns:true})}B(.14,.14,.14,0xffffff,-5.5,1.1,-1.2,{ns:true});   // 푸즈볼 테이블
    B(1.8,.9,1,0xe8d8b0,6.8,.45,1.8);B(.8,.14,.8,0xc8402a,6.5,1.0,1.8,{ns:true});B(.8,.14,.8,0xe8b030,7.2,1.0,1.9,{ns:true});B(.7,.1,.7,0xf4f0e8,6.8,1.1,1.8,{ns:true}).rotation.y=.4;   // 피자 상자
    const st=[];for(let i=0;i<16;i++)st.push(glow(.16,.16,.16,[0xffd13e,0xff7ba8,0x7bd8fe,0x9bff7b][i%4],-7+i*.92,4.4,-5.8,root));
    const rb=new THREE.Group();root.add(rb);meshIn(rb,cylOf(.38,.38,.12,16),0x2a2a32,0,.1,0,false);glow(.1,.1,.1,0x44ff66,.2,.2,0,rb);   // 로봇 청소기
    B(1.4,.1,.7,0xd8c8a0,-6,.9,4.6);B(.8,.9,.1,0x333,-6,1.5,4.4,{ns:true});   // 스탠딩 데스크
    B(.26,.26,.26,0xffd23f,.2,1.12,-1.9,{ns:true});B(.1,.1,.1,0xff8a2a,.28,1.28,-1.82,{ns:true});   // 러버덕
    clock(root,B,6.5,3.6,-5.9);plant(root,B,7.2,-4.6,1);plant(root,B,-7.4,-4.2,1);
    ticks.push(T=>{st.forEach((m,i)=>{m.material.opacity=.55+Math.abs(Math.sin(T*2+i))*.45;m.material.transparent=true});rb.position.set(Math.sin(T*.4)*4,0,2.8+Math.cos(T*.4)*1.4);rb.rotation.y=T*.4});
    walker(o,[[-4,5.4],[6,5.4],[6,4.3],[-4,4.3]],1.2,0,SU(0xff8f6a,0x3a4256),true);
  });
  /* ⚖️ 법률 사무소 */
  ext('work_law',({root,B,ticks,o})=>{
    lights(root,B,[-3,2],[-1,2.5],4.5);
    for(let i=0;i<4;i++){B(.9,.7,.06,0x4a2a1a,-6.9,3.0+(i%2)*.0,-3+i*1.3,{ns:true});canvasPlane(.78,.58,78,58,(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);c.fillStyle='#7a1f2b';c.font="bold 11px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('위  촉  장',w/2,16);c.fillStyle='#888';for(let k=0;k<4;k++)c.fillRect(8,24+k*8,w-16,2)},root,-6.86,3.0,-3+i*1.3,Math.PI/2)}   // 액자 증서
    B(5,.03,3.2,0x6a1f2b,.5,.02,-1.5,{ns:true});B(.7,.06,.7,0xcaa75a,-6,.03,-.5);B(.06,1.9,.06,0x555,-6,.95,-.5,{ns:true});glow(.9,.5,.9,0xffd88a,-6,2.1,-.5,root);   // 러그 · 플로어 램프
    B(2.4,.5,1,0x4a2a1a,5,.25,3.2);B(2.4,.9,.3,0x4a2a1a,5,.7,3.65);B(1.2,.1,.7,0x6a4a3a,5,.4,1.8);B(.3,.5,.3,0x8ab0e8,5,.7,1.8,{ns:true});   // 가죽 소파 · 물병
    B(.06,2.2,.06,0x888,-5.4,1.1,3.6,{ns:true});canvasPlane(1.1,.7,110,70,(c,w,h)=>{c.fillStyle='#2a5fa8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,14);c.fillStyle='#d8362a';c.fillRect(0,56,w,14)},root,-4.8,1.9,3.6);   // 깃발
    meshIn(root,new THREE.SphereGeometry(.34,14,12),0x3a7ac8,2.6,1.55,-1.5,false);B(.1,.6,.1,0xcaa75a,2.6,1.2,-1.5,{ns:true});   // 지구본
    clock(root,B,2,3.6,-4.9);ticks.push(T=>{});
    walker(o,[[-3,4],[4,4],[4,3.2],[-3,3.2]],1.1,2,SU(0xf6f6f6,0x4a3a5a,0x4a3a5a,0x7a1f2b),true);
  });
  /* 🏛️ 관공서 */
  ext('work_gov',({root,B,ticks,o})=>{
    lights(root,B,[-5,0,5],[-1,3],5);
    for(let i=0;i<7;i++){const x=-6+i*2;B(.08,.9,.08,0xcaa75a,x,.45,.9,{ns:true});B(.3,.06,.3,0xcaa75a,x,.03,.9,{ns:true});if(i<6)B(1.9,.06,.05,0xcc2f3f,x+1,.78,.9,{ns:true})}   // 안내선 기둥
    B(1.6,1.2,.6,0x8a96ae,-7.5,.6,-3.5);canvasPlane(1.4,1,140,100,(c,w,h)=>{c.fillStyle='#f6f6f0';c.fillRect(0,0,w,h);c.fillStyle='#2a5fa8';c.font="bold 14px 'Malgun Gothic',sans-serif";c.fillText('민원 서식',8,18);c.fillStyle='#888';for(let r=0;r<5;r++)c.fillRect(8,28+r*14,w-16,6)},root,-7.5,1.6,-3.14);   // 서식대
    canvasPlane(1.6,1.1,160,110,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c23a3a';c.beginPath();c.arc(80,55,26,Math.PI,0);c.fill();c.fillStyle='#2a5fa8';c.beginPath();c.arc(80,55,26,0,Math.PI);c.fill();c.fillStyle='#111';for(const [x,y] of[[18,16],[142,16],[18,94],[142,94]])c.fillRect(x-8,y-6,16,12)},root,-2,3.6,-5.9);   // 태극기
    plant(root,B,8,3.6,1);plant(root,B,-8.4,-4.4,1);clock(root,B,5,4.3,-5.9);B(1,.9,.8,0x4a5a7a,8.2,.45,-4.6);B(.5,.4,.4,0x1a1a22,8.2,1.1,-4.6,{ns:true});
    const nl=[glow(.5,.5,.02,0xffd240,-1.3,4.2,-5.8,root),glow(.5,.5,.02,0xff6a3b,-.6,4.2,-5.8,root)];
    ticks.push(T=>{nl[0].material.opacity=Math.sin(T*2)>0?1:.35;nl[0].material.transparent=true});
    walker(o,[[-6,.4],[6,.4],[6,-.2],[-6,-.2]],.9,0,SU(0xe8e8d8,0x6a5a42),true);
  });
  /* 📺 방송국 */
  ext('work_news',({root,B,ticks,o})=>{
    lights(root,B,[-4,1,5],[-1,3],4.9);
    B(3.4,.9,1,0x2a5fa8,6,.45,3);B(3.6,.08,1.1,0xe8e8f0,6,.95,3,{ns:true});B(4,2.4,.1,0x2a5fa8,6,1.9,1.9);const bd=glow(3.6,2,.04,0x4a8ae8,6,1.9,1.96,root);canvasPlane(2,.6,200,60,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('뉴스 9',w/2,h/2)},root,6,2.2,1.98);   // 앵커 데스크와 배경
    for(const x of[4.2,7.8]){B(.06,2.6,.06,0x333,x,1.3,5,{ns:true});B(.7,.5,.4,0x222,x,2.7,5,{ns:true});glow(.5,.4,.04,0xfff4d8,x,2.7,5.22,root)}   // 조명 장비
    const on=glow(2.2,.45,.04,0xff3a3a,0,4.4,-5.75,root);
    for(const [x,c2,t] of[[-5,'#e8e8e8','뉴욕 08:12'],[-3.6,'#e8e8e8','런던 13:12'],[-2.2,'#e8e8e8','서울 21:12']])canvasPlane(1.2,.5,120,50,(c,w,h)=>{c.fillStyle='#15151c';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2)},root,x,4.4,-5.9);   // 세계 시각
    coffee(root,B,ticks,-7.2,-4.8);plant(root,B,-7.6,3.6,1);
    ticks.push(T=>{on.material.opacity=Math.sin(T*3)>0?1:.25;on.material.transparent=true;bd.material.opacity=.8+Math.sin(T*1.5)*.15;bd.material.transparent=true});
    walker(o,[[-5,5.4],[3,5.4],[3,4.4],[-5,4.4]],1.3,0,SU(0xf6f6f6,0x3a4256),false);
  });
  /* 🎨 스튜디오(아틀리에) */
  ext('work_studio',({root,B,ticks,o})=>{
    o.cam.near=[8,4.1,5.8];
    lights(root,B,[-4,1],[-1.5,2],4.5);
    B(.1,1.3,.1,0x6a5a4a,-5.4,.65,2.2,{ns:true});B(.7,1.1,.4,0xf4e8d8,-5.4,1.5,2.2);B(.5,.5,.3,0xf0d8c0,-5.4,2.25,2.2,{ns:true});B(.9,.1,.9,0x6a5a4a,-5.4,.05,2.2,{ns:true});   // 마네킹
    for(let i=0;i<5;i++)B(.5,.5,.5,[0xe84a6a,0x4a8acc,0xffd23f,0x4acc8a,0xcc4acc][i],6.2,.25+i*.5,-3+(i%2)*.6,{ns:true});   // 원단 롤
    B(2.6,.9,1.3,0x9a7a52,0,.45,3.6);B(2.8,.1,1.4,0xf4f0e8,0,.95,3.6,{ns:true});for(let i=0;i<6;i++)B(.4,.02,.3,[0xff8f6a,0x6ad0ff,0xffd23f,0x9be07a,0xcc6aff,0xff6aa8][i],-1+i*.45,1.02,3.6,{ns:true});   // 작업 테이블 · 색지
    for(let i=0;i<3;i++){B(.04,1.1,.04,0x555,-1.5+i*1.5,3.5,2.4,{ns:true});B(.7,.9,.06,[0xf8c0d0,0xc0d8f8,0xf8e8a0][i],-1.5+i*1.5,3.0,2.38,{ns:true})}   // 걸린 의상 스케치
    const dr=glow(.07,.12,.07,0xff4a6a,-4.5,1.2,-1.6,root);const dust=[];for(let i=0;i<8;i++)dust.push(glow(.04,.04,.04,0xfff0d0,0,0,0,root));
    ticks.push(T=>{const k=(T*.5)%1;dr.position.set(-4.5,1.3-k*1.1,-1.6);dust.forEach((m,i)=>{const kk=(T*.15+i/8)%1;m.position.set(2+Math.sin(i+T*.5)*2.5,1+kk*2.4,-3+Math.cos(i)*1.5)})});
    clock(root,B,-1,3.6,-5.4);plant(root,B,-6.5,-4.2,1);
    addNpc(o,-4.5,-.7,Math.PI,{job:'디자이너',pose:'paint',age:28,male:false,outfit:SKT(0xffffff,0x4a4a56)});
  });
  /* 🔬 연구실 */
  ext('work_lab',({root,B,ticks,o})=>{
    o.cam.near=[8,4.1,5.8];
    lights(root,B,[-4,0,4],[-1.5,2],4.5);
    const cf=meshIn(root,cylOf(.35,.35,.4,16),0xe8eef4,-4,1.36,-2,false);const lid=meshIn(root,cylOf(.38,.38,.06,16),0x5a6a8a,-4,1.6,-2,false);
    B(1.2,2.2,1,0xe8ecf0,-6.4,1.1,-4);B(.06,.5,.04,0x888,-5.9,1.3,-3.48,{ns:true});canvasPlane(.9,.4,90,40,(c,w,h)=>{c.fillStyle='#111';c.fillRect(0,0,w,h);c.fillStyle='#4aff8a';c.font='bold 20px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('-80 °C',w/2,h/2)},root,-6.4,1.9,-3.46);   // 초저온 냉동고
    B(2.4,.1,.5,0x8a92a0,-2,2.4,-4.8);for(let i=0;i<6;i++)meshIn(root,cylOf(.14,.14,.4,8),[0xff7a7a,0x7ad8ff,0x9aff7a,0xffd23f,0xd88aff,0xffffff][i],-3+i*.4,2.7,-4.8,false);
    B(.9,.5,.5,0xe8ecf0,5.8,.25,2.6);B(.6,.3,.6,0xd8dce4,5.8,.65,2.6,{ns:true});   // 세척대
    for(let i=0;i<3;i++){B(.5,1.2,.1,0xffffff,-6.2+i*.6,2.3,2.4,{ns:true})}   // 걸린 가운
    const bub=[];for(let i=0;i<7;i++)bub.push(glow(.08,.08,.08,0x9affc8,0,0,0,root));
    const mon=canvasPlane(1.6,.9,160,90,(c,w,h)=>{c.fillStyle='#0a1a12';c.fillRect(0,0,w,h);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let x=0;x<w;x+=4)c.lineTo(x,45+Math.sin(x/9)*24*Math.sin(x/37));c.stroke()},root,2,2.6,-4.9);
    clock(root,B,5.5,3.6,-4.9);
    ticks.push(T=>{cf.rotation.y=T*14;lid.rotation.y=T*14;bub.forEach((m,i)=>{const k=(T*.45+i/7)%1;m.position.set(-2.6+(i%3)*.65+Math.sin(i*2+T)*.1,1.2+k*.8,-2);m.scale.setScalar(.6+k)});mon.material.opacity=.85+Math.sin(T*6)*.1;mon.material.transparent=true});
    addNpc(o,-.6,-.7,Math.PI,{job:'엔지니어',pose:'tube',age:30,male:true,outfit:{top:0xffffff,jacket:0xffffff,bottom:0x3a4256,tie:null,skirt:false,ribbon:null,shoe:0x222}});
    walker(o,[[-5.5,3.8],[4,3.8],[4,3],[-5.5,3]],1.0,0,{top:0xffffff,jacket:0xffffff,bottom:0x3a4256,tie:null,skirt:false,ribbon:null,shoe:0x222},false);
  });
  /* 📈 증권사 트레이딩 룸 */
  ext('work_fin',({root,B,ticks,o})=>{
    o.env.hemi=.75;o.env.sun=.3;
    lights(root,B,[-4,1,6],[-1,2.5],4.9);
    for(const [x,t] of[[-6,'뉴욕 NYSE'],[-4.4,'런던 LSE'],[-2.8,'도쿄 TSE']])canvasPlane(1.4,.7,140,70,(c,w,h)=>{c.fillStyle='#0a0f1c';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 17px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(t,w/2,24);c.fillStyle='#4ad08a';c.font='bold 22px monospace';c.fillText('+0.8%',w/2,54)},root,x,4.1,-5.4);   // 세계 거래소
    const led=[];for(let i=0;i<14;i++)led.push(glow(.5,.12,.04,0x4ad08a,-6.5+i*.94,1.05,-5.45,root));   // 티커 LED
    coffee(root,B,ticks,7,-4.6);plant(root,B,-7.4,-4.4,1);clock(root,B,3.6,4.4,-5.4);
    B(1,.9,.8,0x3a3f4a,-7,.45,3.4);for(let i=0;i<3;i++)B(.3,.2,.3,[0xe84a4a,0x4ad08a,0xffd23f][i],-7.2+i*.3,1.05,3.4,{ns:true});   // 전화기 뱅크
    ticks.push(T=>led.forEach((m,i)=>setC(m,Math.floor(T*2.4+i*.7)%3===0?0xff5a5a:Math.floor(T*2.4+i)%5===0?0xffd23f:0x4ad08a)));
    walker(o,[[-4,5.2],[6,5.2],[6,4.2],[-4,4.2]],1.4,0,SU(0xffffff,0x1f2433,0x1f2433,0x2a5fa8),true);
    walker(o,[[-6.5,0],[-6.5,4.8],[-5.8,4.8],[-5.8,0]],1.0,3,SKT(0xf6f6f6,0x1f2433),false);
  });
})();
