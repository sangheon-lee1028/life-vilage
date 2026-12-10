/* ===== 🎬 영화감독: 액션·공포·SF·괴수 영화 촬영 4개 =====
 * film_action_car (2·3) 액션영화 자동차 점프 — 경사대를 날아오르는 차, 뒤에서 터지는 불덩이, 와이어 매단 스턴트맨, 크레인 카메라, "액션!"
 * film_horror     (3)   공포영화 흉가 촬영 — 안개 낀 밤 흉가, 번쩍이는 가짜 번개, 긴 머리 흰옷 귀신 배우, 붐 마이크, 겁먹은 스태프
 * film_space_epic (4)   초대형 SF 우주 전쟁 — 360도 LED 벽 속 행성과 함대, 실물 크기 우주선, 와이어 탄 우주복 배우들, 로봇 카메라 팔
 * film_kaiju      (5)   괴수 블록버스터 — 물탱크에서 솟아오른 20m 괴수가 푸른 광선을 뿜고, 도시 세트가 연달아 터지며, 인공 비 속 엑스트라 수백 명이 달아난다
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('film-more scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*5,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*5,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const CREW=(i)=>GKOUT([0x14141a,0x3a3a42,0x2a2a32][i%3],0x2a2a32,{cap:i%2?0x14141a:null});
  /* 영화 카메라 (삼각대) */
  const CAM=(k,x,z,ry,h)=>{h=h||1.4;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;k.root.add(g);const CB=Bx(g);for(const a of[0,2.1,4.2])CB(.04,h,.04,0x2a2a2a,Math.cos(a)*.25,h/2,Math.sin(a)*.25,{ns:true});
    CB(.4,.36,.7,0x14141a,0,h+.18,0);CB(.2,.2,.3,0x2a2a32,0,h+.18,.48);CB(.5,.5,.06,0x14141a,0,h+.18,.66);CB(.3,.3,.04,0x1a1a20,0,h+.5,-.1);return g};
  /* 크레인 카메라 (팔이 천천히 오르내림) */
  const JIB=(k,x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;k.root.add(g);const JB=Bx(g);JB(1.4,.6,1.4,0x2a2a32,0,.3,0);JB(.3,2.2,.3,0x3a3a42,0,1.7,0);
    const arm=new THREE.Group();arm.position.y=2.8;g.add(arm);Bx(arm)(6,.2,.2,0x4a4a52,1.8,0,0);Bx(arm)(.5,.5,.5,0x6a6a72,-1.6,0,0);const cm=new THREE.Group();cm.position.set(4.8,-.4,0);arm.add(cm);Bx(cm)(.4,.36,.6,0x14141a,0,0,0);return arm};
  /* 슬레이트 (딱딱이) */
  const SLATE=(k,x,y,z,ry,txt)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;k.root.add(g);const s=canvasPlane(.8,.6,120,90,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 13px 'Malgun Gothic',sans-serif";c.fillText(txt,8,40);c.fillText('SCENE 37  TAKE 4',8,64)},g,0,0,0);
    const top=new THREE.Group();top.position.set(-.4,.32,0);g.add(top);const tb=Bx(top);for(let i=0;i<5;i++)tb(.16,.1,.03,i%2?0x14141a:0xf4f4f6,.08+i*.16,.05,0);return{g,top}};

  /* ===================== 🚗 액션영화 자동차 점프 (2·3) ===================== */
  W(()=>{const k=init(GK('film_action_car',44,34,14,0x6a6a70,0xa8c8e8,0x4a4a50,'concrete',{pos:[10,5.4,13],look:[-3,2.6,-4]},{hemi:1,sun:.9},0xa8c8e8,{x:3.4,y:0,z:4,yaw:-2.2}));const{B,M}=k;
    OPEN(k,['#4a8ad8','#a8cce8','#f0e8d8']);
    /* 폐공장 배경 · 드럼통 · 경사대 */
    for(let i=0;i<4;i++){B(8,8+(i%2)*3,6,0x8a7a6a,-18+i*10,4+(i%2)*1.5,-15);for(let j=0;j<4;j++)B(1.2,1.6,.1,0x2a3a4a,-20.4+i*10+j*1.6,6,-11.94,{ns:true})}
    for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.4,.4,1.1,12),[0xc8501a,0x3a6aa8,0x6a6a6a][i%3],-12+(i%4)*.9,.55,-6+Math.floor(i/4)*.9);
    const ramp=B(4,.3,6,0x8a8a90,-9,1,-2);ramp.rotation.x=0;ramp.rotation.z=.32;B(4,.3,6,0x8a8a90,6,1,-2).rotation.z=-.32;
    /* 날아오르는 차 */
    const car=new THREE.Group();k.root.add(car);const CB=Bx(car);CB(3.6,.8,1.8,0xc8102a,0,.6,0);CB(1.8,.7,1.6,0xa80a1a,-.2,1.3,0);CB(1.6,.5,1.62,0x1a2a3a,-.2,1.3,0,{ns:true});
    for(const [x,z] of[[-1.2,.9],[1.2,.9],[-1.2,-.9],[1.2,-.9]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.3,14),new THREE.MeshLambertMaterial({color:0x14141a}));w.rotation.x=PI/2;w.position.set(x,.4,z);car.add(w)}
    /* 폭발 불덩이 (커졌다 사라짐) + 파편 + 연기 */
    const fire=[0xfff0a0,0xffb42a,0xff5a1a].map((c,i)=>SPH(k,1,c,0,0,0,c,.85-i*.15));const smoke=SPH(k,1,0x3a3a3a,0,0,0,0,.6);
    const deb=[];for(let i=0;i<14;i++)deb.push({m:B(.3,.1,.2,0x3a3a3a,0,0,0,{ns:true}),a:i/14*PI*2,v:.5+(i%3)*.3});
    const bl=new THREE.PointLight(0xff8a2a,0,30);k.root.add(bl);
    /* 와이어 스턴트맨 · 크레인 카메라 · 카메라 2대 · 스태프 */
    const sman=k.npc(6,-5,PI/2,'run',true,30,GKOUT(0x14141a,0x14141a,{jacket:0x2a2a2a}));
    const arm=JIB(k,9,-8,-2.2);CAM(k,-2,6,-PI*.9);CAM(k,10,2,-1.4);
    const sl=SLATE(k,2,1.6,3,-.6,'액션 「질주 본능」');
    k.npc(1.2,5.4,-2.6,'film',true,30,CREW(0));k.npc(5.6,5,-2,'idle',false,26,CREW(1));k.npc(-4,7,2.6,'idle',true,34,CREW(2));
    const act=k.sign('🎬 액션!',3.4,3.6,4.6,2.4,.7,'#fff','#c8102a',44);
    k.ticks.push(T=>{const q=(T*.2)%1;
      /* 차: 왼쪽에서 달려와 경사대로 날아오름 */
      const x=-22+q*44,air=x>-9&&x<6?Math.sin((x+9)/15*PI)*5:0;car.position.set(x,air+(x>-11&&x<-7?(x+11)*.3:0),-2);car.rotation.z=x>-9&&x<6?-Math.cos((x+9)/15*PI)*.35:0;car.visible=q<.95;
      /* 폭발: 차가 공중에 뜬 순간 뒤 드럼통에서 */
      const e=(q-.42)/.3;fire.forEach((f,i)=>{f.visible=e>0&&e<1;f.position.set(-10.6,1+e*3,-5.6);f.scale.setScalar((1+i*.5)*(.5+e*3.2)*(1-e*.3));f.material.opacity=(.9-i*.15)*(1-e)});
      smoke.visible=e>.3&&e<1.6;smoke.position.set(-10.6,3+e*4,-5.6);smoke.scale.setScalar(2+e*4);smoke.material.opacity=.5*Math.max(0,1-e/1.6);bl.position.set(-10.6,3,-5);bl.intensity=e>0&&e<1?4*(1-e):0;
      deb.forEach(o=>{o.m.visible=e>0&&e<1.2;o.m.position.set(-10.6+Math.cos(o.a)*e*6*o.v,1+e*6*o.v-e*e*5,-5.6+Math.sin(o.a)*e*6*o.v);o.m.rotation.set(T*5,T*3,0)});
      arm.rotation.z=Math.sin(T*.5)*.25;act.visible=q<.3;sl.top.rotation.z=q<.06?.5-q*8:0});GFIN(k)});

  /* ===================== 👻 공포영화 흉가 촬영 (3) ===================== */
  W(()=>{const k=init(GK('film_horror',34,28,12,0x3a3a30,0x0e1020,0x2a2a24,'grass',{pos:[8,4,11],look:[-1.6,2.6,-4]},{hemi:.35,sun:.1},0x05060e,{x:3,y:0,z:3.4,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#02030a','#0e1028','#1e1a3a']);
    /* 흉가: 기울어진 2층 집 · 깨진 창 · 앙상한 나무 · 달 */
    const H=new THREE.Group();H.position.set(-4,0,-7);H.rotation.z=.03;k.root.add(H);const HB=Bx(H);HB(9,7,5,0x4a4038,0,3.5,0);const roof=new THREE.Mesh(new THREE.ConeGeometry(6.6,3.6,4),new THREE.MeshLambertMaterial({color:0x2a2420}));roof.rotation.y=PI/4;roof.position.y=8.8;H.add(roof);
    const wins=[];for(const [x,y] of[[-2.6,2],[2.6,2],[-2.6,5],[2.6,5]]){HB(1.6,1.8,.1,0x14100c,x,y,2.52,{ns:true});const w=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.6,.04),new THREE.MeshBasicMaterial({color:0xffe08a}));w.position.set(x,y,2.56);H.add(w);wins.push(w)}HB(1.6,2.8,.1,0x2a1a10,0,1.4,2.54);
    const moon=k.M(new THREE.SphereGeometry(2.4,20,14),0xf4f0d8,10,16,-30,0xd8d4b8);
    for(const x of[-13,8]){B(.5,6,.5,0x2a2018,x,3,-4);for(let i=0;i<4;i++){const b=B(.16,2.4,.16,0x2a2018,x+(i%2?.8:-.8),5.4+i*.3,-4,{ns:true});b.rotation.z=(i%2?-1:1)*.7}}
    for(let i=0;i<8;i++)B(.4,.9+(i%3)*.2,.12,0x6a6a66,-12+i*1.4,.45,1.6+(i%2)*.6);
    /* 안개 (바닥을 흐름) */
    const fog=[];for(let i=0;i<14;i++){const f=SPH(k,2.4,0xb8c0d8,0,.4,0,0x202430,.22);f.scale.set(2.2,.25,1.4);fog.push({m:f,ph:i/14,z:-6+(i%5)*2.4})}
    /* 귀신 배우 (흰 옷 · 긴 머리) — 창문 앞에서 스르르 */
    const ghost=k.npc(-4,-4.2,0,'idle',false,22,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,skirt:true,shoe:0xf4f4f6}));const hair=B(.5,1,.2,0x0a0a0a,-4,1.4,-3.9,{ns:true});
    /* 조명 · 붐 마이크 · 카메라 · 겁먹은 스태프 */
    const lt=[];for(const [x,z] of[[-10,1],[4,-1]]){B(.06,3,.06,0x2a2a2a,x,1.5,z,{ns:true});const h=B(.8,.6,.5,0x2a2a2a,x,3.1,z);lt.push(G(k,.6,.4,.04,0xb8d0ff,x,3.1,z-.27))}
    const boom=B(.05,.05,4,0x3a3a3a,0,3.4,-1.4,{ns:true});boom.rotation.y=.8;B(.12,.12,.4,0x6a6a6a,-1.3,3.3,-2.8,{ns:true});k.npc(1.4,0,-2.6,'idle',true,28,CREW(1));
    CAM(k,0,3,-PI+.4);k.npc(-1,4.2,2.8,'film',true,32,CREW(0));
    const scared=[];[[5.6,4.2],[6.6,2.6],[7.2,4.6]].forEach(([x,z],i)=>scared.push({x,z,yaw:-2.2,top:[0x14141a,0x3a3a42,0x5a3a6a][i],bottom:0x2a2a32,ph:i*.4}));PEOPLE(k,scared,{anim:'wave'});
    const sl=SLATE(k,1.6,1.6,4.4,-.6,'공포 「그 집의 밤」');
    const cap=k.sign('컷! …방금 창문에 누구 있었어요?',-1,7.4,-4,10,.9,'#ff5a5a','#05060e',38);
    /* 번개 */
    const flash=new THREE.PointLight(0xc8d8ff,0,80);flash.position.set(0,18,-6);k.root.add(flash);const bolt=G(k,.2,10,.2,0xe8f0ff,8,14,-20);
    k.ticks.push(T=>{const q=(T*.25)%1,fl=(q>.6&&q<.64)||(q>.68&&q<.7);flash.intensity=fl?4:0;bolt.visible=fl;bolt.rotation.z=Math.sin(T*9)*.2;
      wins.forEach((w,i)=>w.visible=Math.sin(T*1.7+i*2.3)>(i===2?-.2:.3));fog.forEach(o=>{const p=(T*.03+o.ph)%1;o.m.position.set(-16+p*32,.4,o.z)});
      const gx=-4+Math.sin(T*.4)*1.4;ghost.g.position.x=k.o.cx+gx;hair.position.x=gx;ghost.g.position.z=-4.2+Math.sin(T*.25)*.6;hair.position.z=ghost.g.position.z+.3;
      cap.visible=q>.64&&q<.95;lt.forEach((l,i)=>l.visible=Math.sin(T*13+i*4)>-.85);sl.top.rotation.z=q>.95?.5:0});GFIN(k)});

  /* ===================== 🚀 초대형 SF 우주 전쟁 세트 (4) ===================== */
  W(()=>{const k=init(GK('film_space_epic',56,48,24,0x14161c,0x05060a,0x1e2028,'concrete',{pos:[15,8,16],look:[-1,6,-6]},{hemi:.55,sun:.2},0x020306,{x:4,y:0,z:4,yaw:-2.3}));const{B,M}=k;
    B(56,.3,48,0x05060a,0,24,0,{ns:true});for(let i=0;i<10;i++)G(k,50,.06,.3,0xe8f0ff,0,23.8,-21+i*4.6);
    /* 360도 LED 벽 (반원통): 행성 · 성운 · 함대 · 레이저가 오간다 */
    const st={t:0};const LR=21;
    const ledTex=canvasPlane(1,1,900,260,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#05031a');g.addColorStop(1,'#1a0a3a');c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<160;i++){c.fillStyle=`rgba(255,255,255,${.3+((i*7)%7)/10})`;c.fillRect((i*137)%w,(i*71)%h,2,2)}
      const ng=c.createRadialGradient(w*.25,h*.4,10,w*.25,h*.4,160);ng.addColorStop(0,'rgba(255,90,200,.55)');ng.addColorStop(1,'rgba(255,90,200,0)');c.fillStyle=ng;c.fillRect(0,0,w,h);
      const pg=c.createRadialGradient(w*.62,h*.55,10,w*.6,h*.6,110);pg.addColorStop(0,'#ffd08a');pg.addColorStop(.6,'#c8602a');pg.addColorStop(1,'#3a1a0a');c.fillStyle=pg;c.beginPath();c.arc(w*.6,h*.6,100,0,PI*2);c.fill();
      c.strokeStyle='rgba(255,220,160,.6)';c.lineWidth=4;c.beginPath();c.ellipse(w*.6,h*.6,170,30,-.2,0,PI*2);c.stroke();
      for(let i=0;i<9;i++){const x=(i*113+st.t*40*(i%2?1:-1))%w,y=40+(i*37)%160;c.fillStyle='#c8d0e0';c.beginPath();c.moveTo(x,y);c.lineTo(x-26,y-7);c.lineTo(x-26,y+7);c.fill()}
      for(let i=0;i<10;i++){const p=(st.t*.8+i*.13)%1,x=(i*97)%w;c.strokeStyle=i%2?'#ff3a4a':'#4ad8ff';c.lineWidth=3;c.beginPath();c.moveTo(x+p*200,40+(i*29)%180);c.lineTo(x+p*200+40,40+(i*29)%180-6);c.stroke()}},null,0,0,0);
    const it=CPS[CPS.length-1];const wall=new THREE.Mesh(new THREE.CylinderGeometry(LR,LR,18,64,1,true,PI*.25,PI*1.5),new THREE.MeshBasicMaterial({map:ledTex.material.map,side:THREE.BackSide}));wall.position.set(0,9,-4);k.root.add(wall);wall.onBeforeRender=function(){if(!it.cv)it.run=it.run||(()=>{});};
    /* 실물 크기 우주선 세트 */
    const ship=new THREE.Group();ship.position.set(-5,2.6,-7);ship.rotation.y=.5;k.root.add(ship);const SB=Bx(ship);
    SB(12,2.2,4,0xc8ccd4,0,0,0);SB(5,1.6,3,0xb8bcc4,-1,1.8,0);SB(2,1.2,2.6,0x2a3a5a,-3,2.2,0,{ns:true});SB(3,.3,9,0xa8acb4,2,0,0);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,2,16),new THREE.MeshLambertMaterial({color:0x6a6e78}));e.rotation.z=PI/2;e.position.set(6.8,0,s*1.4);ship.add(e)}
    const thr=[];for(const s of[-1,1]){const g=new THREE.Mesh(new THREE.CircleGeometry(.7,16),new THREE.MeshBasicMaterial({color:0x4ad8ff}));g.rotation.y=PI/2;g.position.set(7.82,0,s*1.4);ship.add(g);thr.push(g)}
    for(let i=0;i<4;i++)B(.5,1.6,.5,0x3a3a42,-9+i*3,.8,-7+(i%2)*2,{ns:true});
    /* 와이어 탄 우주복 배우 3명 */
    const fly=[];for(let i=0;i<3;i++){const p=addNpc(k.o,0,0,0,{pose:'run',y:3,age:30,male:i!==1,outfit:GKOUT(0xf4f4f6,0xe8e8ec,{jacket:0xf4f4f6,cap:0xf4f4f6})});const w=B(.02,10,.02,0x1a1a1a,0,0,0,{ns:true});fly.push({p,w,ph:i*2.1})}
    /* 로봇 카메라 팔 2대 · 카메라 · 스태프 수십 명 */
    const robo=[];for(const [x,z] of[[6,-1],[-12,1]]){B(1.2,.8,1.2,0xe8a020,x,.4,z);const g=new THREE.Group();g.position.set(x,.8,z);k.root.add(g);const a1=new THREE.Group();g.add(a1);Bx(a1)(.4,3,.4,0xe8a020,0,1.5,0);const a2=new THREE.Group();a2.position.y=3;a1.add(a2);Bx(a2)(.36,2.4,.36,0xe8a020,0,1.2,0);Bx(a2)(.5,.4,.7,0x14141a,0,2.5,.2);robo.push({a1,a2})}
    CAM(k,9,6,-2.4,1.6);CAM(k,-4,8,PI-.2,1.4);
    const crew=[];for(let i=0;i<18;i++)crew.push({x:-14+(i%9)*3.4,z:9+Math.floor(i/9)*2,yaw:PI,top:[0x14141a,0x3a3a42,0x2a2a32][i%3],bottom:0x2a2a32,cap:i%3?0x14141a:null,ph:i});PEOPLE(k,crew,{anim:'still'});
    const sl=SLATE(k,2.4,1.6,5.6,-.5,'SF 「별의 전쟁」');
    k.sign('제작비 3,000억 · SF 블록버스터 「별의 전쟁」',0,20.4,-24.4,24,1.4,'#ffd23f','#020306',56);
    k.lamp(0,14,0,0xc8d8ff,1.2,40);k.lamp(-5,6,-4,0xff8ad8,.8,16);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);it.cv||ledTex.onBeforeRender&&ledTex.onBeforeRender();it.run&&it.run();}
      ship.position.y=2.6+Math.sin(T*.8)*.15;thr.forEach(g=>g.scale.setScalar(1+.2*Math.sin(T*20)));
      fly.forEach((o,i)=>{const x=-6+i*3+Math.sin(T*.6+o.ph)*1.6,y=4+Math.sin(T*.9+o.ph)*1,z=-1+i*.8;o.p.g.position.set(k.o.cx+x,y,z);o.p.g.rotation.y=T*.3+o.ph;o.w.position.set(x,y+6.6,z)});
      robo.forEach((r,i)=>{r.a1.rotation.z=Math.sin(T*.5+i)*.4;r.a2.rotation.z=Math.sin(T*.7+i*2)*.7;r.a1.rotation.y=T*.2*(i?1:-1)})});GFIN(k)});

  /* ===================== 🦖 괴수 블록버스터 (5) ===================== */
  W(()=>{const k=init(GK('film_kaiju',80,64,40,0x3a3a40,0x0a0e1a,0x2a2a30,'concrete',{pos:[20,10,26],look:[-2,10,-10]},{hemi:.55,sun:.25},0x05070e,{x:6,y:0,z:6,yaw:-2.5}));const{B,M}=k;
    OPEN(k,['#05060e','#141a30','#3a2a4a']);
    /* 물탱크 (거대 수조) + 물결 */
    const tank=k.M(new THREE.BoxGeometry(30,.4,18),0x1a3a5a,0,.2,-16,0x0a1a2a);const ripple=[];for(let i=0;i<10;i++){const r=k.M(new THREE.TorusGeometry(2,.08,6,32),0x8ad8ff,0,.45,-16,0x4a8aaa,.6);r.rotation.x=PI/2;ripple.push({r,ph:i/10})}
    /* 도시 미니어처 세트 (빌딩 · 불 켜진 창) */
    const bld=[];for(let i=0;i<22;i++){const x=-30+(i%11)*6,z=-6-(i>10?12:0)+(i%2)*1.5;if(Math.abs(x)<15||(x>8&&z>-10))continue;const h=6+(i*7)%10;B(4,h,4,[0x3a3e48,0x4a4e58,0x2e3240][i%3],x,h/2,z);for(let j=0;j<3;j++)bld.push(G(k,.6,.4,.05,0xffd88a,x-1+j,h*.6,z+2.03))}
    /* 괴수 (높이 20m): 몸 · 목 · 머리 · 빛나는 등가시 · 꼬리 · 팔 */
    const KZ=-16;const kai=new THREE.Group();kai.position.set(0,0,KZ);k.root.add(kai);const KB=Bx(kai);const kc=0x2a3a2e;
    KB(6,9,5,kc,0,6,0);KB(4.4,5,4,kc,0,12.4,.6);const head=new THREE.Group();head.position.set(0,15.6,1.6);kai.add(head);const HB=Bx(head);HB(3.6,2.4,4.4,kc,0,0,.6);const jaw=new THREE.Group();jaw.position.set(0,-1,2.4);head.add(jaw);Bx(jaw)(3.2,.8,2.6,0x22302a,0,-.4,.6);
    const eyes=[];for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.BoxGeometry(.6,.3,.1),new THREE.MeshBasicMaterial({color:0xff3a1a}));e.position.set(s*1.1,.5,2.86);head.add(e);eyes.push(e)}
    const spikes=[];for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(.6+i%2*.2,1.8,5),new THREE.MeshBasicMaterial({color:0x4ad8ff}));s.position.set(0,4+i*1.6,-2.8-(i<3?0:(i-3)*.1));s.rotation.x=-.4;kai.add(s);spikes.push(s)}
    const tail=new THREE.Group();tail.position.set(0,3,-2.5);kai.add(tail);for(let i=0;i<6;i++)Bx(tail)(2.4-i*.3,2-i*.25,2.4,kc,0,-i*.2,-1.2-i*2.2);
    const arms=[];for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*3.6,9,1);kai.add(a);Bx(a)(1.2,4,1.2,kc,0,-2,0);Bx(a)(1.4,.6,1.6,0x22302a,0,-4.2,.4);arms.push(a)}
    /* 푸른 광선 + 폭발 */
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.4,30,16,1,true),new THREE.MeshBasicMaterial({color:0x6ae8ff,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));k.root.add(beam);
    const bcore=new THREE.Mesh(new THREE.CylinderGeometry(.25,.6,30,12),new THREE.MeshBasicMaterial({color:0xffffff}));k.root.add(bcore);
    const ex=[];for(let i=0;i<4;i++){const x=[-22,-14,16,24][i],z=[-6,-18,-6,-18][i];ex.push({f:[0xfff0a0,0xffa02a,0xff4a1a].map((c,j)=>SPH(k,1,c,x,6,z,c,.8-j*.15)),x,z,ph:i*.25})}
    const kl=new THREE.PointLight(0x6ae8ff,0,60);kl.position.set(0,14,-10);k.root.add(kl);const fl=new THREE.PointLight(0xff8a2a,0,60);k.root.add(fl);
    /* 인공 비 (빗줄기) + 탐조등 */
    const rain=[];for(let i=0;i<90;i++)rain.push({m:G(k,.03,.9,.03,0xa8c8e8,-30+(i*37)%60,0,-24+(i*23)%40),ph:(i*.137)%1});
    const sl=[];for(const x of[-34,34]){const b=GBEAM(k,x,14,-12,0xe8f0ff,30,4);b.material.opacity=.1;sl.push(b)}
    /* 달아나는 엑스트라 수백 명 (뛰듯이 흔들림) */
    const ext=[];for(let i=0;i<200;i++){const x=-28+(i%25)*2.3+(Math.floor(i/25)%2)*1.1,z=2+Math.floor(i/25)*1.5;if(Math.abs(x-6)<2.4&&z<7)continue;ext.push({x,z,yaw:-.1+(i%5)*.05,top:[0xc8283a,0x3a6ae8,0xf4d23a,0xf4f4f6,0x3aa86a,0x6a4a8a][i%6],bottom:0x2a2a38,ph:i*.37})}
    PEOPLE(k,ext,{anim:'wave'});
    /* 촬영 장비: 크레인 카메라 2 · 헬기 카메라 · 감독 의자 · 모니터 */
    const j1=JIB(k,14,6,-2.6),j2=JIB(k,-16,8,-.6);
    const heli=new THREE.Group();k.root.add(heli);const HB2=Bx(heli);HB2(3,1.2,1.4,0x14141a,0,0,0);HB2(3,.3,.3,0x14141a,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);Bx(rot)(7,.05,.25,0x3a3a3a,0,0,0);Bx(rot)(.25,.05,7,0x3a3a3a,0,0,0);
    CAM(k,4,10,PI-.3,1.6);B(1.6,1,.08,0x14141a,8,1.6,8.4);G(k,1.4,.8,.03,0x6ae8ff,8,1.6,8.45);
    const ch=new THREE.Group();ch.position.set(9.6,0,7.4);ch.rotation.y=-2.4;k.root.add(ch);const ChB=Bx(ch);ChB(.8,.06,.7,0x2a2a2a,0,.7,0);ChB(.8,.5,.06,0x2a2a2a,0,1.05,-.32);const cs=k.sign('감독',9.6,1.05,7.1,.6,.22,'#fff','#2a2a2a',14);cs.rotation.y=-2.4;
    const sla=SLATE(k,4,1.6,7.4,-.4,'괴수 「심연의 왕」');
    k.sign('글로벌 블록버스터 「심연의 왕」 · 클라이맥스 촬영',0,30,-31,30,1.8,'#6ae8ff','#05070e',72);
    k.ticks.push(T=>{const q=(T*.16)%1;
      /* 괴수: 수조에서 솟아오르고 → 포효 → 광선 */
      const rise=Math.min(1,q/.25);kai.position.y=-14+rise*14;kai.rotation.y=Math.sin(T*.3)*.25;head.rotation.x=q>.3&&q<.45?-.35:Math.sin(T*.8)*.08;jaw.rotation.x=q>.3&&q<.75?.5:.08;
      arms.forEach((a,i)=>a.rotation.x=Math.sin(T*1.2+i*PI)*.3-.2);tail.rotation.y=Math.sin(T*.9)*.4;eyes.forEach(e=>e.scale.y=q>.3?1.4:1);
      const on=q>.45&&q<.75;spikes.forEach((s,i)=>{const g=q>.3?Math.min(1,(q-.3)/.15):0;s.material.color.setRGB(.3+g*.4,.85,1);s.scale.setScalar(1+g*.4*Math.abs(Math.sin(T*8-i*.6)))});
      const hp=new THREE.Vector3();head.getWorldPosition(hp);beam.visible=bcore.visible=on;if(on){const tgt=new THREE.Vector3(-18+Math.sin(T*.8)*12,2,-2);const mid=hp.clone().add(tgt).multiplyScalar(.5);const len=hp.distanceTo(tgt);
        for(const b of[beam,bcore]){b.position.copy(mid);b.scale.set(1+.15*Math.sin(T*30),len/30,1+.15*Math.sin(T*30));b.lookAt(tgt);b.rotateX(PI/2)}}
      kl.intensity=on?5:q>.3?1.5:0;
      ex.forEach(o=>{const e=((q-.5-o.ph*.2)/.2);o.f.forEach((f,j)=>{f.visible=e>0&&e<1;f.scale.setScalar((1+j*.5)*(1+e*5)*(1-e*.3));f.material.opacity=(.85-j*.15)*(1-e);f.position.y=4+e*4})});
      const fe=ex.find(o=>{const e=(q-.5-o.ph*.2)/.2;return e>0&&e<1});fl.intensity=fe?4:0;if(fe)fl.position.set(fe.x,6,fe.z);
      ripple.forEach(o=>{const p=(T*.4+o.ph)%1;o.r.scale.setScalar(1+p*6);o.r.material.opacity=.6*(1-p)*(q<.35?1:.3)});
      rain.forEach(o=>{const p=(T*1.6+o.ph)%1;o.m.position.y=26-p*26});sl.forEach((b,i)=>b.rotation.z=Math.sin(T*.4+i*2)*.5);bld.forEach((b,i)=>b.visible=Math.sin(T*.5+i*2.3)>-.7);
      const ha=T*.25;heli.position.set(Math.cos(ha)*24,22,-8+Math.sin(ha)*10);heli.rotation.y=-ha;rot.rotation.y=T*20;j1.rotation.z=Math.sin(T*.4)*.3;j2.rotation.z=Math.cos(T*.4)*.3;sla.top.rotation.z=q<.04?.5:0});GFIN(k)});
})();
