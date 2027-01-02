/* ===== 🌸☀️🍁⛄ 집 계절 꾸미기: 창밖 풍경과 계절 소품이 S.season 을 따라 바뀐다 ===== */
/* homeSeason(집, 창 {x,y,z,w,h}, 자리 {a,b,bed}) — 장면으로 만드는 집(신혼집·전셋집)은 나중에 지어지므로 함수로 둔다(05-0190 에서 부른다) */
function homeSeason(h,W,P){
  const view=season=>(c,w,h)=>{
    const sky=[['#a9d8ff','#eaf6ff'],['#3f9be8','#bfe6ff'],['#ffb470','#ffe6bc'],['#1c2a52','#53679a']][season];
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,sky[0]);g.addColorStop(1,sky[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
    const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
    const hill=(y,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,h);c.lineTo(0,y);c.quadraticCurveTo(w*.3,y-h*.14,w*.6,y);c.quadraticCurveTo(w*.85,y+h*.08,w,y-h*.05);c.lineTo(w,h);c.fill()};
    const tree=(x,y,r,cols)=>{c.fillStyle='#6a4428';c.fillRect(x-r*.12,y,r*.24,h-y);for(let i=0;i<26;i++)dot(x+Math.cos(i*2.4)*r*((i%7)/7),y+Math.sin(i*2.4)*r*.75*((i%5)/5),r*.34,cols[i%cols.length])};
    if(season===0){hill(h*.76,'#9ed27a');tree(w*.2,h*.46,w*.24,['#ffc2d6','#ff9fc0','#ffe0ea']);tree(w*.84,h*.58,w*.18,['#ffc2d6','#ffaac8']);
      for(let i=0;i<34;i++)dot((i*97)%w,(i*53)%h,3+i%3,'#ffd0de')}
    if(season===1){dot(w*.8,h*.18,w*.09,'#fff3a0');for(const [x,y] of[[.22,.2],[.34,.23],[.28,.16]])dot(w*x,h*y,w*.09,'#fff');hill(h*.74,'#3f9f4a');tree(w*.16,h*.52,w*.22,['#2f8f3c','#46a84c','#1f7a34']);tree(w*.88,h*.6,w*.17,['#2f8f3c','#55b055'])}
    if(season===2){hill(h*.76,'#c99a52');tree(w*.2,h*.46,w*.24,['#e0622a','#c93a22','#f0a82c']);tree(w*.82,h*.52,w*.2,['#f0b030','#e07a2a']);
      for(let i=0;i<22;i++)dot((i*89)%w,(i*61)%h,4,['#e0762a','#c94a22','#e8a92c'][i%3])}
    if(season===3){dot(w*.78,h*.2,w*.07,'#fff6d8');hill(h*.74,'#dfe8f6');hill(h*.86,'#f6f9ff');
      for(const [x,y,s] of[[.18,.52,1],[.3,.6,.7],[.84,.56,.9]]){c.fillStyle='#2c4a4a';for(let i=0;i<3;i++){c.beginPath();c.moveTo(w*x,h*(y+i*.07*s));c.lineTo(w*(x-.09*s),h*(y+.14*s+i*.07*s));c.lineTo(w*(x+.09*s),h*(y+.14*s+i*.07*s));c.fill()}}
      for(let i=0;i<70;i++)dot((i*71)%w,(i*43)%h,2+i%3,'#fff')}
    c.fillStyle='#fff';c.fillRect(w/2-4,0,8,h);c.fillRect(0,h*.5-4,w,8)};

  const root=h.root,prev=h.tick,fns=[],onTick=f=>fns.push(f);
  h.tick=(T,pose,me)=>{if(prev)prev(T,pose,me);for(const f of fns)f(T,pose,me)};
  const G=[0,1,2,3].map(()=>{const g=new THREE.Group();g.visible=false;root.add(g);return g});
    const add=(g,geo,col,x,y,z,em)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:col,emissive:em||0}));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
    const box=(g,w,h,d,col,x,y,z,em)=>add(g,new THREE.BoxGeometry(w,h,d),col,x,y,z,em);
    const ball=(g,r,col,x,y,z,em)=>add(g,new THREE.SphereGeometry(r,12,10),col,x,y,z,em);
    const cyl=(g,r1,r2,h,col,x,y,z,em)=>add(g,new THREE.CylinderGeometry(r1,r2,h,16),col,x,y,z,em);
    const panes=G.map((g,s)=>canvasPlane(W.w,W.h,Math.round(W.w*128),Math.round(W.h*128),view(s),g,W.x,W.y,W.z));
    const stool=(g,x,z)=>{cyl(g,.42,.42,.08,0xc89a6a,x,.62,z);cyl(g,.07,.1,.6,0x8a5a3a,x,.3,z)};
    const blanket=(g,col,trim)=>{const [x,y,z,w,d]=P.bed;box(g,w,.14,d,col,x,y+.07,z);box(g,w,.16,.24,trim,x,y+.09,z-d/2)};
    const [ax,az]=P.a,[bx,bz]=P.b;
    /* 봄: 꽃병과 화분, 연분홍 이불 */
    {const g=G[0];stool(g,ax,az);cyl(g,.14,.1,.34,0xf4f0e8,ax,.83,az);for(let i=0;i<7;i++){const a=i*.9,r=i?.17:0;box(g,.025,.34,.025,0x4a8a3a,ax+Math.cos(a)*r*.5,1.1,az+Math.sin(a)*r*.5);ball(g,.09,[0xff9dbd,0xffd3e0,0xfff0a0][i%3],ax+Math.cos(a)*r,1.28+(i%2)*.06,az+Math.sin(a)*r)}
      for(let i=0;i<3;i++){const x=bx+i*.45,z=bz+(i%2)*.25;cyl(g,.17,.13,.28,0xc86a4a,x,.14,z);ball(g,.2,0x5aa84a,x,.42,z);ball(g,.08,[0xffe04a,0xff7aa0,0xffffff][i],x,.6,z)}
      blanket(g,0xffc8d8,0xffffff)}
    /* 여름: 도는 선풍기, 수박, 얇은 하늘색 이불 */
    const fan=new THREE.Group();
    {const g=G[1];cyl(g,.38,.42,.1,0xe8eef4,bx,.05,bz);cyl(g,.05,.05,1.3,0xe8eef4,bx,.72,bz);const head=new THREE.Group();head.position.set(bx,1.5,bz);head.rotation.y=Math.atan2(-bx,-1-bz);g.add(head);
      add(head,new THREE.TorusGeometry(.46,.035,8,28),0x9ab8d0,0,0,.08);cyl(head,.14,.14,.22,0x9ab8d0,0,0,-.06).rotation.x=Math.PI/2;fan.position.z=.08;head.add(fan);
      for(let i=0;i<3;i++){const b=box(fan,.17,.38,.02,0x7ad0f0,0,0,0);const a=i*Math.PI*2/3;b.position.set(-Math.sin(a)*.22,Math.cos(a)*.22,0);b.rotation.z=a}
      stool(g,ax,az);cyl(g,.36,.36,.04,0xffffff,ax,.68,az);for(let i=0;i<3;i++){const x=ax-.2+i*.2;const s=add(g,new THREE.CylinderGeometry(.2,.2,.09,3),0xff4a5a,x,.8,az);s.rotation.x=Math.PI/2;box(g,.34,.05,.1,0x2f8f3c,x,.72,az)}
      blanket(g,0xbfe4ff,0xffffff)}
    /* 가을: 감 바구니, 낙엽, 주황 담요 */
    {const g=G[2];stool(g,ax,az);cyl(g,.34,.26,.2,0xa8763a,ax,.76,az);for(let i=0;i<5;i++){const a=i*1.26,r=i?.18:0;ball(g,.13,0xf08a20,ax+Math.cos(a)*r,.92+(i?0:.14),az+Math.sin(a)*r);box(g,.06,.03,.06,0x4a7a2a,ax+Math.cos(a)*r,1.05+(i?0:.14),az+Math.sin(a)*r)}
      for(let i=0;i<12;i++){const m=box(g,.24,.015,.16,[0xe0762a,0xc94a22,0xe8a92c][i%3],bx+Math.cos(i*2.4)*(.2+i*.07),.055+i*.001,bz+Math.sin(i*2.4)*(.15+i*.05));m.rotation.y=i*1.7}
      blanket(g,0xd87a2a,0xf4d090)}
    /* 겨울: 난로(불빛), 귤, 두꺼운 붉은 담요 */
    const glowL=new THREE.PointLight(0xff8a30,.9,7);
    {const g=G[3];box(g,.9,1,.6,0x3a3a42,bx,.6,bz);box(g,.7,.5,.05,0xff9a30,bx,.62,bz+.31,0xcc5a10);for(let i=0;i<4;i++)box(g,.04,.52,.04,0x2a2a32,bx-.27+i*.18,.62,bz+.35);for(const dx of[-.35,.35])box(g,.12,.1,.5,0x2a2a32,bx+dx,.05,bz);cyl(g,.16,.16,.14,0xc8c8d0,bx,1.17,bz);glowL.position.set(bx,.8,bz+.8);g.add(glowL);
      stool(g,ax,az);cyl(g,.34,.34,.06,0xe8e0d0,ax,.69,az);for(let i=0;i<5;i++){const a=i*1.26,r=i?.18:0;ball(g,.11,0xffa020,ax+Math.cos(a)*r,.82+(i?0:.12),az+Math.sin(a)*r)}
      blanket(g,0xb83a3a,0xf4f0e8);const [x,y,z,w,d]=P.bed;for(let i=-1;i<=1;i++)box(g,w+.02,.02,.14,0xf4d0a0,x,y+.15,z+i*d*.25)}
    onTick(T=>{const s=S.season|0;G.forEach((g,i)=>g.visible=i===s);fan.rotation.z=T*11;panes[s].material.color.setHex([0xffffff,0xfff2dc,0xffb488,0x4e609c][S.tod||0]);   // 창밖도 시간대를 따라간다
    if(s===3)glowL.intensity=.85+.15*Math.sin(T*7)});
}
/* 기본 집 3곳 — 소품 자리(a 작은 받침, b 바닥)는 침대·책상·주인공 자리를 비켜서 */
homeSeason(WORLD.home.rich,{x:0,y:3.4,z:-6.3,w:3.2,h:3},{a:[-2.9,-.6],b:[-2.9,2.3],bed:[4.6,1.12,-2.5,4.25,2.4]});
homeSeason(WORLD.home.mid,{x:.8,y:3.2,z:-5.3,w:2.4,h:2.2},{a:[-1.3,-4.4],b:[-3.2,1.9],bed:[3.7,.96,-2.1,2.65,2.4]});
homeSeason(WORLD.home.poor,{x:1.8,y:3.2,z:-3.8,w:1.7,h:1.5},{a:[-.2,-3.1],b:[-1.9,1.9],bed:[2.6,.34,-1.2,2.85,2]});
