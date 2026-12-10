/* ===== 어린이집 교사 4~5단계(원감·원장) 전용 장면 2개: 가족 운동회 · 졸업식 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const TEACH=(c)=>GKOUT(c||0xf4c8d8,0x3a4a6a,{jacket:c||0xf4c8d8});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const kid=(k,x,z,yaw,pose,i,out)=>addNpc(k.o,x,z,yaw,{pose:pose||'idle',age:6,male:i%2===0,scale:.6,outfit:out||GKOUT(PAL[i%8],[0x3a4256,0x5a6a98][i%2],{skirt:i%2===1})});
  const kidRun=(k,path,i,d,sp)=>addNpc(k.o,0,0,0,{path,sp:sp||1.6,d:d||0,age:6,male:i%2===0,scale:.6,outfit:GKOUT(PAL[i%8],0x3a4256)});

  /* ===== 🏃 4~5단계: 가족 운동회 — 큰 공 굴리기, 줄다리기, 결승 테이프, 학부모 천막 ===== */
  (function(){
    const k=init(GK('kinder_sportsday',34,24,10,0x7ab84a,0xbfe0f4,0x5a8a3a,'grass',{pos:[19,10,18],look:[0,1,-3]},{hemi:1,sun:.8},0xbfe0f4));const{B,M,zb}=k;
    for(let i=0;i<5;i++){const x=-14+i*7;B(5,.1,4,0xf4f4f6,x,3,-9);for(const [dx,dz] of[[-2.4,-1.9],[2.4,-1.9],[-2.4,1.9],[2.4,1.9]])B(.1,3,.1,0xcfcfd4,x+dx,1.5,-9+dz,{ns:true});for(let j=0;j<6;j++){const px=x-2+j*.8;addNpc(k.o,px,-8.4,0,{pose:j%2?'cheers':'film',age:34+j,male:j%2===0,outfit:GKOUT(PAL[(i+j)%8],0x3a3a4a)})}}
    for(let i=0;i<18;i++){const t=i/17,x=-15+t*30,sag=1.1*(1-Math.pow(2*t-1,2));G(.5,.4,.04,PAL[i%8],x,5-sag,-6,k.root)}for(const x of[-15,15])B(.12,5,.12,0xcfcfd4,x,2.5,-6,{ns:true});
    for(let i=0;i<12;i++){const a=PI*i/11;k.M(new THREE.SphereGeometry(.4,8,6),PAL[i%8],-8+Math.cos(a)*3,Math.sin(a)*3+.2,2)}
    const ball=k.M(new THREE.SphereGeometry(1.2,16,12),0xe8403a,0,1.2,0);const bl=[];for(let i=0;i<5;i++)bl.push(kid(k,0,0,0,'run',i));
    B(.1,1,.1,0xf4f4f6,10,.5,-3,{ns:true});B(.1,1,.1,0xf4f4f6,10,.5,3,{ns:true});const tape=G(.05,.08,6,0xe8403a,10,.9,0,k.root);
    const rope=G(10,.1,.1,0xc8a060,0,.6,5,k.root);const tug=[];for(let i=0;i<8;i++)tug.push([kid(k,-4.5+i*1.1+(i>3?1.2:0),5,i<4?-PI/2:PI/2,'carry',i),i]);G(.3,.3,.3,0xe8403a,0,.8,5,k.root);
    for(let i=0;i<4;i++)kidRun(k,[[-12,-3],[10,-3],[10,-2],[-12,-2]],i,i*2,2.6);
    const me=k.npc(-12,1,face(-12,1,0,0),'wave',false,48,TEACH(0xe8608a));B(.3,.2,.5,0xf4d83a,-11.6,1.55,1.2,{ns:true});
    for(let i=0;i<3;i++)k.npc(-12+i*1.4,3,face(-12+i*1.4,3,0,0),'cheers',false,28+i*3,TEACH([0xf4c8d8,0xc8e8f4,0xf4e8a8][i]));
    k.sign('제7회 ○○어린이집 가족 운동회',0,6.8,zb+.2,14,1,'#fff','#3a8ad8',40);
    k.ticks.push((T)=>{const u=(T%8)/8;const bx=-10+u*20;ball.position.x=bx;ball.rotation.z=-u*20;bl.forEach((p,i)=>{if(p&&p.g){p.g.position.x=k.root.position.x+bx-1.6-(i%3)*.5;p.g.position.z=-1+(i-2)*.6}});tape.visible=u<.95;const pull=Math.sin(T*.8)*.6;rope.position.x=pull;tug.forEach(([p,i])=>{if(p&&p.g)p.g.position.x=k.root.position.x-4.5+i*1.1+(i>3?1.2:0)+pull})});
    GFIN(k);
  })();

  /* ===== 🎓 4~5단계: 졸업식 — 작은 학사모, 추억 사진 슬라이드, 꽃다발 든 부모님 ===== */
  (function(){
    const k=init(GK('kinder_graduation',28,20,7,0xe8c8a0,0xfdf4e8,0xe8a0b0,'wood',{pos:[15,8,14],look:[0,1.4,-3]},{hemi:1,sun:.5},0xfdf4e8));const{B,M,zb}=k;
    B(14,.6,4,0xe8a0b0,0,.3,-6.4);k.sign('제5회 졸업식 · 꿈나무반',0,5.4,zb+.2,10,1,'#fff','#e8608a',44);
    B(6,3.4,.1,0x14141a,8,3.2,zb+.2,{ns:true});const photos=[];for(let i=0;i<4;i++){const p=canvasPlane(5.6,3,560,300,(c,w,h)=>{c.fillStyle=['#fde8f0','#e8f4fd','#f4fde8','#fdf8e0'][i];c.fillRect(0,0,w,h);for(let j=0;j<3;j++){c.fillStyle='#f0c8a0';c.beginPath();c.arc(120+j*160,140,40,0,PI*2);c.fill();c.fillStyle=['#e8403a','#3a6ae8','#3aa86a','#f4d83a'][(i+j)%4];c.fillRect(85+j*160,180,70,80)}c.fillStyle='#8a3a5a';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText(['첫 등원','소풍','재롱잔치','졸업 사진'][i],w/2,50)},k.root,8,3.2,zb+.28);photos.push(p)}
    const GOWN=(i)=>GKOUT(0x2a3a8a,0x2a3a8a,{jacket:0x2a3a8a,cap:0x14141a,skirt:i%2===1});
    for(let r=0;r<3;r++)for(let c=0;c<8;c++){const x=-7+c*2,z=-2+r*1.6;B(.6,.36,.6,PAL[(c+r)%8],x,.18,z);kid(k,x,z,PI,'cheers',c+r,GOWN(c+r))}
    const me=k.npc(0,-6.6,0,'wave',false,50,TEACH(0xe8608a));if(me&&me.g)me.g.position.y=.6;
    kid(k,1.4,-5.6,PI*1.1,'idle',3,GOWN(3));const dip=G(.4,.3,.04,0xf4ecd8,.7,1.6,-6.1,k.root);
    for(let i=0;i<3;i++){const p=k.npc(-4+i*1.6,-6.6,0,'cheers',false,30+i*3,TEACH([0xf4c8d8,0xc8e8f4,0xf4e8a8][i]));if(p&&p.g)p.g.position.y=.6}
    const flash=[];for(let i=0;i<12;i++){const x=-11+i*2;addNpc(k.o,x,5.4,PI,{pose:i%2?'film':'idle',age:34+i,male:i%2===0,outfit:GKOUT(PAL[(i+3)%8],0x3a3a4a)});if(i%2===0)k.M(new THREE.SphereGeometry(.24,8,6),PAL[i%8],x+.3,1.4,5);flash.push(G(.22,.22,.22,0xffffff,x,2.1,5,k.root))}
    for(const x of[-13,13])for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.42,10,8),PAL[(i+2)%8],x+(i%2?.35:-.35),1.2+i*.45,-5);
    const caps=[];for(let i=0;i<8;i++){const c=grp(k,0,0,0);Bx(c)(.4,.05,.4,0x14141a,0,0,0,{ns:true});caps.push(c)}
    k.ticks.push((T)=>{const n=Math.floor(T/4)%4;photos.forEach((p,i)=>p.visible=i===n);flash.forEach((f,i)=>f.visible=Math.sin(T*7+i*2.3)>.88);dip.position.x=.7+Math.sin(T*1.2)*.2;caps.forEach((c,i)=>{const u=((T*.3+i/8)%1);c.position.set(-7+i*2,1+Math.sin(u*PI)*4,-1);c.rotation.set(T*3+i,T*2,i)})});
    GFIN(k);
  })();
})();
