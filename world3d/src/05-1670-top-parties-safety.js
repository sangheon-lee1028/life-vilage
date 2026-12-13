/* ===== 🚓 경찰관 · 🚒 소방관 5단계 전용 장면 =====
 *  police_chief_party : 경찰청장 취임식 — 경찰청 앞 광장, 제복 행렬의 경례, 경찰 악대, 꽃가루
 *  police_raid        : 범죄 조직 일망타진 — 밤 항구 창고, 순찰차 경광등, 특공대 포위, 손을 든 조직원들, 헬기 탐조등 (폭력 없이 체포 장면만)
 *  fire_chief_party   : 소방청장 취임식 — 소방차 두 대가 물대포로 물 아치를 만들고, 그 아래 붉은 카펫
 *  fire_inferno       : 초고층 대형 화재 진압 — 불타는 빌딩, 굴절 사다리차, 물줄기, 연기 기둥, 구조 헬기 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const POL=()=>GKOUT(0x9ac8e8,0x1a2a4a,{tie:0x1a2a4a,cap:0x1a2a4a});
  const POLDRESS=()=>GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0x1a2a4a,cap:0x1a2a4a});
  const SWAT=()=>GKOUT(0x1a1a1e,0x1a1a1e,{cap:0x1a1a1e,shoe:0x080808});
  const THUG=(c)=>GKOUT(c,0x1a1a22,{});
  const FIRE=()=>Object.assign({},FIREGEAR);
  const FIREDRESS=()=>GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0xc82a2a,cap:0x1a2a4a});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const OUT=(key,gc,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,100,80,gc,0);
    if(sky)canvasPlane(340,180,680,360,sky,root,0,44,-66).material.fog=false;
    const o=regScene(key,{root,cx,spots:{stand:spot,sit:spot},cam,env:env||{hemi:1,sun:.9},bg:bgc||0xcfe4f8});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),y});
    return k};
  const SKY=(stops)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){c.beginPath();c.arc((i*97)%w,h*.25+((i*41)%60),24+(i%3)*10,0,PI*2);c.fill()}};
  const DAY=SKY([[0,'#3a7ad8'],[.7,'#cfe4f8'],[1,'#fff4e0']]);
  const NIGHT=(glowCol)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04060e');g.addColorStop(.75,'#141a30');g.addColorStop(1,glowCol||'#1a2440');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<60;i++)c.fillRect((i*137)%w,(i*71)%(h*.6),2,2)};
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#f4d83a';c.lineWidth=Math.max(4,ch*.05);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#fff';c.font=`bold ${Math.round(ch*.46)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z);
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  /* 물줄기·불씨·연기: 출발점에서 포물선으로 날아가는 입자 */
  const STREAM=(k,from,to,n,col,peak,size,op)=>{const ps=[];for(let i=0;i<n;i++)ps.push(SPH(k,size||.18,col,0,0,0,0x224466,op||.75));
    k.ticks.push(T=>ps.forEach((m,i)=>{const u=(T*.6+i/n)%1;m.position.set(from[0]+(to[0]-from[0])*u,from[1]+(to[1]-from[1])*u+Math.sin(u*PI)*(peak||3),from[2]+(to[2]-from[2])*u);m.scale.setScalar(.7+u*.8)}))};
  /* 순찰차 / 소방차 */
  const patrolCar=(k,x,z,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(4.2,1,1.9,0xf4f4f6,0,.8,0);b(2.2,.8,1.7,0xf4f4f6,-.2,1.6,0);b(4.24,.3,1.94,0x1a3a8a,0,.75,0,{ns:true});b(2,.6,1.72,0x2a3a4a,-.2,1.62,0,{ns:true});for(const [wx,wz] of[[-1.3,-.95],[-1.3,.95],[1.3,-.95],[1.3,.95]])b(.7,.7,.3,0x14141a,wx,.35,wz);
    const r=b(.5,.22,.5,0xff2a2a,-.5,2.1,0,{ns:true}),bl=b(.5,.22,.5,0x2a6aff,.1,2.1,0,{ns:true});g.rotation.y=ry||0;return [r,bl]};
  const fireTruck=(k,x,z,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);b(7,2.2,2.4,0xd82a1a,0,1.5,0);b(2,2.6,2.4,0xd82a1a,3.6,1.7,0);b(1.8,1,2.3,0x2a3a4a,3.8,2.4,0,{ns:true});b(7.04,.2,2.44,0xf4f4f6,0,1.1,0,{ns:true});b(7.04,.12,2.44,0xf4d83a,0,1.5,0,{ns:true});
    for(const [wx,wz] of[[-2.4,-1.2],[-2.4,1.2],[0,-1.2],[0,1.2],[3.4,-1.2],[3.4,1.2]])b(.9,.9,.3,0x14141a,wx,.45,wz);
    const r=b(.5,.25,.5,0xff2a2a,3.4,3.1,-.6,{ns:true}),bl=b(.5,.25,.5,0x2a6aff,3.4,3.1,.6,{ns:true});g.rotation.y=ry||0;return {g,lights:[r,bl]}};
  const blink=(k,pairs,lights)=>k.ticks.push(T=>{const on=Math.sin(T*10)>0;pairs.forEach(([a,b])=>{a.visible=on;b.visible=!on});if(lights){lights[0].intensity=on?1.6:0;lights[1].intensity=on?0:1.6}});

  /* ================= 🚓 경찰청장 취임식 ================= */
  try{(function(){
    const k=OUT('police_chief_party',0xc9c3b4,DAY,{pos:[0,7,21],look:[0,4,-6]},{x:0,y:1.4,z:-6.4,yaw:0});const{B,M}=k;
    B(36,14,5,0xdcdcd8,0,7,-17);for(let r=0;r<3;r++)for(let i=0;i<10;i++)B(2.4,2.6,.1,0x7aa8d0,-13.5+i*3,3+r*3.8,-14.4,{ns:true});
    B(10,6,.3,0x1a2a4a,0,3,-14.4,{ns:true});
    /* 경찰 참수리 마크 */
    canvasPlane(4,4,400,400,(c,w,h)=>{c.fillStyle='#1a2a4a';c.beginPath();c.arc(w/2,h/2,190,0,PI*2);c.fill();c.strokeStyle='#e8c25a';c.lineWidth=14;c.stroke();c.fillStyle='#e8c25a';c.beginPath();c.moveTo(w/2,60);c.lineTo(w/2+120,h/2+40);c.lineTo(w/2,h-70);c.lineTo(w/2-120,h/2+40);c.closePath();c.fill();c.fillStyle='#1a2a4a';c.font="bold 110px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('★',w/2,h/2+20)},k.root,0,12.4,-14.3);
    BAN(k,'제○○대 경찰청장 취임식',0,9.2,-14.3,14,1.5,'#1a2a4a','#fff','#e8c25a');
    /* 단상 */
    B(12,1.4,4,0xe4e0d6,0,.7,-6.6);B(12.2,.06,4.2,0x8a1a2a,0,1.42,-6.6,{ns:true});for(let i=0;i<3;i++)B(6,.45*(i+1),1,0xd8d4c8,0,.225*(i+1),-3.8+i*.0-i*0,{ns:true});
    for(const x of[-5,5])k.flag?0:(()=>{B(.12,7,.12,0xcfcfd8,x,3.5,-6.4,{ns:true});canvasPlane(2.2,1.5,220,150,(c,w,h)=>{c.fillStyle=x<0?'#fff':'#1a2a4a';c.fillRect(0,0,w,h);if(x<0){c.fillStyle='#c8303a';c.beginPath();c.arc(w/2,h/2,34,PI,0);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(w/2,h/2,34,0,PI);c.fill()}else{c.fillStyle='#e8c25a';c.font="bold 60px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('★',w/2,h/2)}},k.root,x+1.1,6.2,-6.4)})();
    for(let i=0;i<4;i++)k.npc(-4.5+i*3+(i>1?0:0),-7.4,0,'wave',i%2===0,56+i*3,POLDRESS(),1.4);
    /* 제복 행렬: 경례하는 경찰관 5열 × 6 */
    for(let r=0;r<4;r++)for(let i=0;i<7;i++){const x=-12+i*4,z=2+r*2.2;k.npc(x+(i>2?2:0)-(i<3?0:0),z,PI,(r+i)%3===0?'peace':'idle',(i+r)%3!==0,24+((i*7+r*5)%30),POL())}
    /* 경찰 악대 */
    for(let i=0;i<6;i++)k.npc(13+((i%2)*1.6),-3+Math.floor(i/2)*1.8,-PI/2,i%2?'drum':'strum',true,28+i*3,POLDRESS());
    const bl=[];for(let i=0;i<20;i++){const m=SPH(k,.34,[0xf4f4f6,0x3a6ae8,0x1a2a4a,0xe8c25a][i%4],-16+i*1.7,7+(i%3)*.4,-12);bl.push(m)}
    GCONF(k,{x:0,z:-2,w:26,d:14,h:12,n:170,pal:[0xf4f4f6,0x3a6ae8,0xe8c25a,0x1a2a4a]});
    const fl=new THREE.PointLight(0xffffff,0,40);fl.position.set(0,6,14);k.root.add(fl);
    k.ticks.push(T=>{bl.forEach((m,i)=>m.position.y=7+(i%3)*.4+Math.sin(T*1.3+i)*.15);const p=T%5;fl.intensity=(p>3.5&&p<3.6)||(p>4.3&&p<4.38)?5:0});GFIN(k);
  })()}catch(e){console.warn('safety scene',e)}

  /* ================= 🚓 범죄 조직 일망타진 (밤 항구 창고) ================= */
  try{(function(){
    const k=OUT('police_raid',0x4a4a52,NIGHT('#2a1a3a'),{pos:[0,8,19],look:[0,2.4,-4]},{x:-1.6,y:0,z:3.2,yaw:PI*.92},{hemi:.32,sun:.08},0x04060e);const{B,M}=k;
    /* 창고 + 컨테이너 더미 */
    B(30,9,10,0x3a3a44,0,4.5,-16);B(8,6,.2,0x2a2a32,0,3,-10.9,{ns:true});glow(7.6,5.6,.05,0xffd88a,0,3,-10.8,k.root);
    const cc=[0xb83a2a,0x2a6a9a,0x3a8a4a,0xd8a83a,0x6a3a8a];for(let i=0;i<6;i++){B(6,2.6,2.4,cc[i%5],-20+(i%2)*1,1.3+Math.floor(i/2)%2*0+((i>3)?2.6:0),-6+(i%3)*2.6)}for(let i=0;i<4;i++)B(6,2.6,2.4,cc[(i+2)%5],19,1.3+(i>1?2.6:0),-6+(i%2)*2.8);
    /* 무릎 꿇고 손 든 조직원들 */
    for(let i=0;i<8;i++){const x=-7+i*2,z=-6.4+(i%2)*.8;k.npc(x,z,0,'peace',true,24+i*4,THUG([0x1a1a1e,0x3a2a2a,0x2a2a3a,0xe8e8e8][i%4]),-.45)}
    /* 특공대 포위 (총은 겨누지 않고 서서 지킨다) */
    for(let i=0;i<9;i++){const a=PI*(.08+i*.105),x=Math.cos(a)*9,z=-4+Math.sin(a)*4.4;k.npc(x,z,Math.atan2(-x,-4-z+4),'idle',true,28+i*2,SWAT())}
    for(let i=0;i<4;i++)k.npc(-6+i*4,-1.2,PI,i%2?'idle':'readst',i!==2,30+i*4,POL());
    /* 압수품: 돈 가방 · 상자 */
    for(let i=0;i<5;i++){B(.9,.5,.6,0x1a1a1e,-3+i*1.5,.25,-3.2);B(.6,.04,.3,0x4a8a3a,-3+i*1.5,.52,-3.2,{ns:true})}
    BAN(k,'○○ 범죄 조직 일망타진 — 47명 검거',0,8.2,-10.8,14,1.1,'#0a0a14','#fff','#2a6aff');
    /* 순찰차 경광등 */
    const pairs=[];[[-13,2,.5],[-9,6,.2],[9,6,-.2],[13,2,-.5],[0,8,0]].forEach(([x,z,ry])=>pairs.push(patrolCar(k,x,z,ry)));
    const red=new THREE.PointLight(0xff2a2a,0,24);red.position.set(-10,3,2);k.root.add(red);const blue=new THREE.PointLight(0x2a6aff,0,24);blue.position.set(10,3,2);k.root.add(blue);
    blink(k,pairs,[red,blue]);
    /* 헬기 + 탐조등 */
    const hg=grp(k.root,0,12,-10),hb=Bx(hg);hb(3.2,1.3,1.3,0x1a2a4a,0,0,0);hb(2.6,.3,.3,0x1a2a4a,-2.6,.2,0);hb(.7,.12,.1,0xf4f4f6,0,0,.67,{ns:true});const rot=grp(hg,0,.85,0);Bx(rot)(6.4,.06,.3,0x14141a,0,0,0);Bx(rot)(.3,.06,6.4,0x14141a,0,0,0);
    const beam=new THREE.Mesh(new THREE.ConeGeometry(2.6,12,18,1,true),new THREE.MeshBasicMaterial({color:0xfff8d8,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));k.root.add(beam);
    const sl=new THREE.SpotLight(0xffffff,2,36,.3,.5);k.root.add(sl);k.root.add(sl.target);
    k.ticks.push(T=>{rot.rotation.y=T*16;hg.position.x=Math.sin(T*.35)*5;hg.position.y=12+Math.sin(T)*.3;const tx=Math.sin(T*.5)*5;beam.position.set((hg.position.x+tx)/2,6,(-10-5)/2);beam.lookAt(hg.position.x,12,-10);beam.rotateX(PI/2);sl.position.copy(hg.position);sl.target.position.set(tx,0,-5)});
    GFIN(k);
  })()}catch(e){console.warn('safety scene',e)}

  /* ================= 🚒 소방청장 취임식 — 물 아치 ================= */
  try{(function(){
    const k=OUT('fire_chief_party',0xc9c3b4,DAY,{pos:[0,7,22],look:[0,4,-5]},{x:0,y:0,z:-5,yaw:0});const{B,M}=k;
    B(34,12,5,0xe8e0d4,0,6,-18);for(let i=0;i<6;i++)B(4.2,5,.2,0xb82a1a,-12.5+i*5,2.5,-15.4,{ns:true});
    BAN(k,'제○○대 소방청장 취임식',0,10,-15.3,14,1.5,'#b82a1a','#fff','#f4d83a');
    canvasPlane(3.6,3.6,360,360,(c,w,h)=>{c.fillStyle='#b82a1a';c.beginPath();c.arc(w/2,h/2,170,0,PI*2);c.fill();c.strokeStyle='#f4d83a';c.lineWidth=12;c.stroke();c.fillStyle='#f4d83a';c.beginPath();c.moveTo(w/2,50);c.quadraticCurveTo(w/2+110,h/2,w/2,h-60);c.quadraticCurveTo(w/2-110,h/2,w/2,50);c.fill();c.fillStyle='#b82a1a';c.beginPath();c.moveTo(w/2,130);c.quadraticCurveTo(w/2+50,h/2+20,w/2,h-90);c.quadraticCurveTo(w/2-50,h/2+20,w/2,130);c.fill()},k.root,0,7.2,-15.3);
    /* 붉은 카펫 길 */
    B(3.4,.04,22,0x8a1a2a,0,.03,2,{ns:true});
    /* 양쪽 소방차 + 물대포 아치 */
    const tL=fireTruck(k,-9,0,PI/2),tR=fireTruck(k,9,0,-PI/2);
    const cL=grp(k.root,-9,3,1.6),cR=grp(k.root,9,3,1.6);Bx(cL)(.3,.3,1.4,0xcfcfd8,.4,.4,0).rotation.z=.6;Bx(cR)(.3,.3,1.4,0xcfcfd8,-.4,.4,0).rotation.z=-.6;
    STREAM(k,[-8.6,3.8,1.6],[8.6,3.8,1.6],70,0xbfe4ff,6.5,.2,.7);STREAM(k,[8.6,3.8,-1],[-8.6,3.8,-1],70,0xbfe4ff,6.5,.2,.7);
    /* 줄지어 경례하는 소방관들 */
    for(let i=0;i<8;i++)for(const s of[-1,1])k.npc(s*2.6,-3+i*1.8,s>0?-PI/2:PI/2,i%3===0?'peace':'idle',(i+(s>0))%3!==0,24+i*4,i%2?FIREDRESS():FIRE());
    for(let i=0;i<4;i++)k.npc(-6+i*4+(i>1?0:0),-7,0,'wave',i%2===0,55+i*3,FIREDRESS());
    for(let i=0;i<10;i++)k.npc(-14+i*3.1,13+(i%2),PI,i%3===0?'film':'wave',i%2===0,10+i*6,CAS(PAL[i%8]));
    const rb=new THREE.Mesh(new THREE.TorusGeometry(8,.16,6,40,PI),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));rb.position.set(0,4,0);k.root.add(rb);
    const pairs=[tL.lights,tR.lights];blink(k,pairs);
    GCONF(k,{x:0,z:0,w:22,d:16,h:12,n:150,pal:[0xe8403a,0xffffff,0xf4d83a,0x3a6ae8]});GFIN(k);
  })()}catch(e){console.warn('safety scene',e)}

  /* ================= 🚒 초고층 대형 화재 진압 ================= */
  try{(function(){
    const k=OUT('fire_inferno',0x3a3a40,NIGHT('#5a1a0a'),{pos:[0,13,34],look:[0,15,-8]},{x:3,y:0,z:5,yaw:PI*.9},{hemi:.35,sun:.1},0x0a0406);const{B,M}=k;
    /* 초고층 빌딩 + 창마다 불 */
    B(16,34,10,0x2a2a32,0,17,-16);const fires=[];
    for(let r=0;r<11;r++)for(let i=0;i<5;i++){const x=-6+i*3,y=2+r*3;const burn=(r>3&&r<10&&(i+r)%3!==0)||(r>5&&i>1);B(2.2,2,.1,burn?0x1a0a04:0x4a6a8a,x,y,-10.9,{ns:true});if(burn){const f=glow(2,1.6,.1,[0xff6a1a,0xffa82a,0xff3a0a][(i+r)%3],x,y-.1,-10.8,k.root);fires.push([f,(i*3+r*7)%10]);for(let q=0;q<2;q++){const c=M(new THREE.ConeGeometry(.5,1.6,5),[0xff5a0a,0xffb030][q],x-.5+q,y+1.1,-10.4,[0xaa3000,0xaa6a00][q]);fires.push([c,(i+r+q*5)%10,1])}}}
    /* 지붕 위 거대한 불기둥 + 연기 */
    const big=[];for(let i=0;i<14;i++){const m=M(new THREE.ConeGeometry(.9+(i%3)*.4,3+(i%4),6),[0xff5a0a,0xffa020,0xffd04a][i%3],-6+i*.95,35,-14+(i%2)*2,[0xaa3000,0xaa5a00,0xaa8a10][i%3]);big.push(m)}
    const smoke=[];for(let i=0;i<26;i++)smoke.push(SPH(k,1.6,0x2a2a2e,0,0,0,0,.55));
    const glowL=new THREE.PointLight(0xff6a1a,2.4,60);glowL.position.set(0,18,-8);k.root.add(glowL);
    /* 굴절 사다리차: 사다리가 빌딩 중턱까지 */
    const lt=fireTruck(k,-9,-2,.3);const lad=grp(k.root,-8.4,3,-2.6),lb=Bx(lad);lb(.6,.2,10,0xcfcfd8,0,0,-5);for(let i=0;i<10;i++)lb(.7,.08,.08,0xe8e8f0,0,.12,-i,{ns:true});lad.rotation.x=.75;lad.rotation.y=.12;
    const bucket=grp(lad,0,0,-10);Bx(bucket)(1.4,.9,1.2,0xd82a1a,0,.3,0);bucket.rotation.x=-.75;addNpc(k.o,-9.3,-9.5,PI,{job:'소방관',pose:'aim',age:34,male:true,outfit:FIRE(),y:10.1});
    /* 물줄기: 바구니·땅에서 창으로 */
    STREAM(k,[-9,11.2,-10],[-5.4,14,-10.7],40,0xbfe4ff,2,.22,.75);
    const rt=fireTruck(k,10,0,-.4);STREAM(k,[7,3.2,-1],[3,11,-10.6],50,0xbfe4ff,4,.22,.75);STREAM(k,[-2,1.2,1],[-3,8,-10.6],45,0xbfe4ff,3,.2,.75);
    /* 호스 든 소방관들 + 구조된 시민 */
    for(let i=0;i<6;i++)k.npc(-6+i*2.6,1+(i%2)*1.2,PI,i<3?'aim':'carry',true,26+i*4,FIRE());
    for(let i=0;i<4;i++)k.npc(9+(i%2)*1.6,7+Math.floor(i/2)*1.6,-PI*.8,'idle',i%2===0,20+i*12,CAS([0xd8c8b8,0x8a8a9a,0xc8a8b8,0x9ab8c8][i]));
    /* 구조 헬기 */
    const hg=grp(k.root,10,26,-6),hb=Bx(hg);hb(3.4,1.4,1.4,0xe8802a,0,0,0);hb(2.8,.3,.3,0xe8802a,-2.8,.2,0);const rot=grp(hg,0,.9,0);Bx(rot)(6.8,.06,.3,0x14141a,0,0,0);Bx(rot)(.3,.06,6.8,0x14141a,0,0,0);
    BAN(k,'초고층 화재 · 대응 3단계 발령',0,1.6,6.5,7,.8,'#b82a1a','#fff','#f4d83a');
    const pairs=[lt.lights,rt.lights];const red=new THREE.PointLight(0xff2a2a,0,20);red.position.set(-9,4,2);k.root.add(red);const blue=new THREE.PointLight(0x2a6aff,0,20);blue.position.set(10,4,2);k.root.add(blue);blink(k,pairs,[red,blue]);
    k.ticks.push(T=>{fires.forEach(([f,o,cone])=>{const s=.75+.35*Math.abs(Math.sin(T*6+o));f.scale.set(cone?.8+.3*s:1,s*(cone?1.4:1),cone?.8+.3*s:1)});big.forEach((m,i)=>{m.scale.y=.8+.45*Math.abs(Math.sin(T*5+i));m.position.y=35+Math.abs(Math.sin(T*3+i))*.6});
      smoke.forEach((m,i)=>{const u=(T*.08+i/26)%1;m.position.set(-5+(i%7)*1.6+u*8,36+u*24,-14+(i%3));m.scale.setScalar(.8+u*2.6);m.material.opacity=.55*(1-u)});
      glowL.intensity=2+.6*Math.sin(T*7);rot.rotation.y=T*16;hg.position.x=10+Math.sin(T*.4)*3;hg.position.y=26+Math.sin(T*.9)*.5});
    GFIN(k);
  })()}catch(e){console.warn('safety scene',e)}

  try{Object.assign(PLACE_N,{police_chief_party:'경찰청장 취임식',police_raid:'범죄 조직 일망타진',fire_chief_party:'소방청장 취임식 (물 아치)',fire_inferno:'초고층 대형 화재 진압'})}catch(e){}
})();
