/* ===== 고고학자 '세기의 발견' 장면 3개: 황금 왕릉 개봉(4~5) · 정글 속 잃어버린 도시(4~5) · 사막의 거대 석상(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const ARCH=(c)=>GKOUT(0xe8d8b0,0x8a7a5a,{jacket:c||0xb8a070,cap:0xc8b080});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const beam=(k,x,y,z,len,r,c,op)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,len,16,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op||.12,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,y,z);k.root.add(m);return m};

  /* ===== 👑 4~5단계: 황금 왕릉 개봉 — 천장 구멍으로 빛이 쏟아지고 황금관이 드러난다 ===== */
  (function(){
    const k=init(GK('arch_golden_tomb',26,20,9,0x6a5a42,0x5a4a36,0x3a2a1a,'concrete',{pos:[13,8,13],look:[0,1.6,-2.4]},{hemi:.4,sun:.15},0x0e0a08));const{B,M,zb}=k;
    for(let i=0;i<10;i++){B(2.4,8,.6,0x6a5a42,-11+i*2.45,4,zb+.3);canvasPlane(2,2.2,200,220,(c,w,h)=>{c.fillStyle='#8a6a3a';c.fillRect(0,0,w,h);c.strokeStyle='#d8b84a';c.lineWidth=5;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#d8b84a';for(let j=0;j<4;j++){c.beginPath();c.arc(w/2,40+j*45,14,0,PI*2);c.fill()}},k.root,-11+i*2.45,4.4,zb+.62)}
    B(4,.6,9,0x8a7a5a,-5,.3,-1);B(4,.6,9,0x8a7a5a,5,.3,-1);
    const lid=grp(k,0,1.5,-3);Bx(lid)(2.4,.3,4.6,0xd8b84a,0,0,0);Bx(lid)(1.4,.2,1.6,0xffe27a,0,.2,-1.2,{ns:true});
    B(2.6,1.1,4.8,0xc8a03a,0,.55,-3);k.M(new THREE.SphereGeometry(.5,12,10),0xffe27a,0,1.3,-4.6,0x6a5010);
    const gold=[];for(let i=0;i<40;i++){const a=i*2.39,r=2.4+(i%6)*.5,x=Math.cos(a)*r,z=-3+Math.sin(a)*r*.8;const m=i%4===0?k.M(new THREE.CylinderGeometry(.22,.3,.5,8),0xffd23f,x,.25,z,0x5a4000):B(.4,.2+(i%3)*.15,.3,[0xffd23f,0xe8b830,0xd8a020][i%3],x,.1,z);gold.push(m)}
    for(let i=0;i<6;i++)k.M(new THREE.SphereGeometry(.18,8,6),[0xe83a3a,0x3a8ae8,0x3ae86a][i%3],-2+i*.8,.3,-.4,0x2a0a0a);
    const shaft=beam(k,0,5,-3,10,2.4,0xfff0c0,.2);G(3,.2,3,0xfff4d8,0,8.9,-3,k.root);
    const dust=[];for(let i=0;i<50;i++)dust.push(G(.06,.06,.06,0xfff0c0,0,0,0,k.root));
    const sparks=[];for(let i=0;i<18;i++)sparks.push(G(.12,.12,.12,0xffffff,0,0,0,k.root));
    const team=[[-3.4,1.4],[-1.4,2.4],[1.6,2.2],[3.6,1.2],[-4.6,-.6],[4.8,-.8]];const torches=[];
    team.forEach(([x,z],i)=>{k.npc(x,z,face(x,z,0,-3),i===1?'wave':i%2?'cheers':'idle',i%2===0,30+i*5,ARCH(PAL[(i+2)%8]));torches.push(beam(k,x,1.4,z-1.2,3,.7,0xfff8d0,.1))});
    torches.forEach((t,i)=>{const [x,z]=team[i];t.rotation.x=-PI/2.3;t.rotation.y=face(x,z,0,-3)});
    k.npc(0,4,PI,'film',true,36,GKOUT(0x3a3a4a,0x2a2a32,{cap:0x14141a}));
    k.lamp(0,6,-3,0xffd890,1.6,16);const gl=k.lamp(0,1.4,-3,0xffc84a,1.2,8);
    k.sign('3,000년 만에 열린 왕의 무덤',0,8,zb+.7,9,.8,'#ffe27a','#2a1a0a',34);
    k.ticks.push((T)=>{lid.position.x=Math.min(2.6,(T%20)/6*2.6);lid.rotation.z=-Math.min(.25,(T%20)/6*.25);gl.intensity=1+Math.sin(T*2)*.3;dust.forEach((d,i)=>{const u=((T*.06+i/50)%1),a=i*2.39;d.position.set(Math.cos(a)*(.4+(i%5)*.4),8.6-u*8.4,-3+Math.sin(a)*(.4+(i%5)*.4))});sparks.forEach((s,i)=>{const g=gold[(i*7)%gold.length];s.position.set(g.position.x,g.position.y+.4,g.position.z);s.visible=Math.sin(T*6+i*2.7)>.75})});
    GFIN(k);
  })();

  /* ===== 🌿 4~5단계: 정글 속 잃어버린 도시 — 라이다 레이저가 숲을 훑자 거대 피라미드가 드러난다 ===== */
  (function(){
    const k=init(GK('arch_lost_city',44,30,18,0x3a6a2a,0x9ad0b8,0x2a5a2a,'grass',{pos:[24,13,24],look:[0,4,-6]},{hemi:1,sun:.7},0x9ad0b8));const{B,M,zb}=k;
    const pyr=grp(k,0,0,-7);for(let i=0;i<7;i++){const w=16-i*2;Bx(pyr)(w,1.4,w*.8,[0x9a9478,0x8a8468][i%2],0,.7+i*1.4,0)}Bx(pyr)(2.6,2.6,2.2,0x8a8468,0,11,0);Bx(pyr)(1.4,1.6,.2,0x2a2418,0,10.6,1.12,{ns:true});Bx(pyr)(2.4,9.8,.3,0x7a7458,0,5,6.6);for(let i=0;i<14;i++)Bx(pyr)(2.4,.2,.6,0x6a6448,0,.7+i*.7,6.6-i*.32,{ns:true});
    const vines=[];for(let i=0;i<30;i++){const m=G(.3,1.6+(i%4)*.6,.3,0x3a8a3a,-7+(i%10)*1.5,1.6+Math.floor(i/10)*3,-7+(6.4-Math.floor(i/10)*1.4),k.root);vines.push(m)}
    for(let i=0;i<4;i++){const x=-16+i*3.2;Bx(grp(k,x,0,-2))(2.4,3+(i%2),2.4,0x8a8468,0,1.5,0)}for(let i=0;i<3;i++)Bx(grp(k,12+i*3,0,-3))(2.6,2+i,2.4,0x9a9478,0,1+i*.5,0);
    for(let i=0;i<26;i++){const x=-20+((i*61)%40),z=-13+((i*37)%24);if((Math.abs(x)<9&&z<1&&z>-13)||(z>-2&&Math.abs(x)<17))continue;B(.6,4,.6,0x5a3a22,x,2,z);k.M(new THREE.SphereGeometry(2+(i%3)*.5,8,6),[0x2a7a2a,0x3a8a3a,0x2a6a2a][i%3],x,4.8,z)}
    const scan=new THREE.Mesh(new THREE.BoxGeometry(.06,18,30),new THREE.MeshBasicMaterial({color:0x4aff8a,transparent:true,opacity:.35,depthWrite:false}));scan.position.set(0,6,-6);k.root.add(scan);
    const grid=[];for(let i=0;i<18;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,24),new THREE.MeshBasicMaterial({color:0x4aff8a,transparent:true,opacity:.5}));m.position.set(-17+i*2,.1+((i*3)%5)*.02,-6);k.root.add(m);grid.push(m)}
    const drone=grp(k,0,12,0);const dr=Bx(drone);dr(.8,.25,.8,0xf4f4f6,0,0,0,{ns:true});const pr=[];for(const [dx,dz] of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])pr.push(dr(.7,.03,.1,0x2a2a2a,dx,.18,dz,{ns:true}));G(.2,.2,.2,0xff2a2a,0,-.2,0,drone);
    for(let i=0;i<3;i++){const t=grp(k,10+i*2.6,0,8);Bx(t)(2,1.6,2.2,[0xd8a83a,0x3a8a4a,0xe8743a][i],0,.8,0)}
    B(3,.1,1.6,0x8a6a4a,6,1,6);for(let i=0;i<3;i++)B(.6,.4,.06,0x14141a,5+i*1,1.3,5.6,{ns:true});
    const team=[[2,5],[3.6,6.2],[0,6.4],[-2,5.4],[5.2,4.2],[-3.6,6.6],[1,8]];team.forEach(([x,z],i)=>k.npc(x,z,face(x,z,0,-7),i%3===0?'wave':i%2?'cheers':'idle',i%2===0,28+i*4,ARCH(PAL[(i+1)%8])));
    k.npc(6,7,PI*1.1,'film',false,33,GKOUT(0x3a6a4a,0x3a3a2a,{cap:0x3a6a4a}));
    const birds=[];for(let i=0;i<8;i++){const b=grp(k,0,0,0);const bb=Bx(b);bb(.3,.1,.2,PAL[i%8],0,0,0,{ns:true});birds.push([b,bb(.06,.04,.6,PAL[i%8],0,.04,0,{ns:true})])}
    k.sign('지도에 없던 도시 · 라이다로 찾다',0,15.4,zb+.2,14,1.2,'#14341a','#e8f4d8',46);
    k.ticks.push((T)=>{const u=(T%10)/10;scan.position.x=-20+u*40;grid.forEach(g=>{g.visible=g.position.x<scan.position.x});vines.forEach((v,i)=>{v.visible=v.position.x>scan.position.x-2||((T*.1+i)%3)<1});drone.position.set(Math.sin(T*.3)*10,12+Math.sin(T)*.4,-6+Math.cos(T*.3)*6);pr.forEach(p=>p.rotation.y=T*30);birds.forEach(([b,w],i)=>{const a=T*.6+i*.8;b.position.set(Math.cos(a)*(10+i),13+Math.sin(T*2+i),-6+Math.sin(a)*(7+i*.5));b.rotation.y=-a;w.scale.z=.3+Math.abs(Math.sin(T*10+i))})});
    GFIN(k);
  })();

  /* ===== 🗿 5단계: 사막의 거대 석상 — 모래에서 얼굴이 드러나고 전 세계 기자가 몰려든다 ===== */
  (function(){
    const k=init(GK('arch_colossus',46,30,20,0xe8c888,0xf4c890,0xc8a060,'concrete',{pos:[24,13,24],look:[0,5,-6]},{hemi:1,sun:.95},0xf4d0a0));const{B,M,zb}=k;
    for(let i=0;i<9;i++)k.M(new THREE.SphereGeometry(5+(i%3)*2,12,8),0xe8c080,-22+i*5.5,-1.5,zb+4+(i%2)*2);
    const head=grp(k,0,0,-7);const hb=Bx(head);
    hb(10,12,8,0xc8a878,0,6,0);hb(11,2.4,8.6,0xb89868,0,12.6,0);hb(8,1.2,.6,0x9a7a52,0,9.4,4.1,{ns:true});
    for(const dx of[-2.4,2.4]){hb(2.2,1,.5,0x6a5a3a,dx,8.2,4.1,{ns:true});hb(1,.6,.6,0x2a2418,dx,8.2,4.2,{ns:true})}hb(1.6,3,1.4,0xb89868,0,6.2,4.4);hb(4,.8,.5,0x8a6a4a,0,3.6,4.1,{ns:true});
    for(const dx of[-5.6,5.6])hb(1.2,6,3,0xc8a878,dx,6,0);hb(2.6,8,1,0xd8b84a,-5.8,4,1.6,{ns:true});hb(2.6,8,1,0xd8b84a,5.8,4,1.6,{ns:true});
    const sand=G(26,4,12,0xe8c888,0,2,-5,k.root);
    for(let i=0;i<4;i++){B(.2,8,.2,0x8a8a94,-8+i*5.4,4,-1.6,{ns:true});B(5.4,.2,.2,0x8a8a94,-5.3+i*5.4,7.8,-1.6,{ns:true})}
    const cr=grp(k,12,0,-2);Bx(cr)(1,16,1,0xe8a81a,0,8,0);const jib=new THREE.Group();jib.position.y=16;cr.add(jib);Bx(jib)(14,.6,.6,0xe8a81a,-5,0,0);Bx(jib)(.06,6,.06,0x2a2a2a,-10,-3,0,{ns:true});Bx(jib)(1.6,1,1.6,0xc8a878,-10,-6.4,0);
    const press=[];for(let i=0;i<16;i++){const x=-12+i*1.6,z=7+(i%2)*1.2;k.npc(x,z,face(x,z,0,-7),i%3===0?'film':'idle',i%2===0,28+i*2,GKOUT(PAL[i%8],0x3a3a4a));press.push(G(.2,.2,.2,0xffffff,x,2.1,z-.4,k.root))}
    for(let i=0;i<6;i++){B(.1,1.8,.1,0x14141a,-10+i*4,.9,5.6,{ns:true});B(.6,.4,.6,0x14141a,-10+i*4,1.9,5.6,{ns:true})}
    B(10,.9,.5,0xe8a81a,0,.45,4.6,{ns:true});
    k.npc(0,2.6,PI,'wave',true,58,ARCH(0x8a6a3a));k.npc(2,2.4,face(2,2.4,0,-7),'cheers',false,40,ARCH(0xc8a878));k.npc(-2,2.4,face(-2,2.4,0,-7),'cheers',true,34,ARCH(0x6a8a6a));
    const brk=k.sign('[속보] 세기의 발견 — 사막에서 높이 14m 거대 석상',0,17.6,zb+.2,22,1.4,'#fff','#c8281a',50);
    const heli=grp(k,0,14,0);const hh=Bx(heli);hh(3,1.2,1.4,0x3a5a8a,0,0,0,{ns:true});hh(2.4,.3,.3,0x3a5a8a,2.6,.2,0,{ns:true});const rot=hh(6,.06,.3,0x2a2a2a,0,.8,0,{ns:true});
    const grains=[];for(let i=0;i<40;i++)grains.push(G(.1,.1,.1,0xf4d8a0,0,0,0,k.root));
    k.ticks.push((T)=>{const u=Math.min(1,(T%30)/18);sand.scale.y=Math.max(.05,1-u);sand.position.y=2*sand.scale.y;cr.rotation.y=Math.sin(T*.2)*.4;press.forEach((p,i)=>p.visible=Math.sin(T*7+i*2.1)>.88);heli.position.set(Math.sin(T*.2)*16,14+Math.sin(T*.7),-2+Math.cos(T*.2)*5);heli.rotation.y=Math.cos(T*.2)>0?0:PI;rot.rotation.y=T*24;brk.visible=Math.sin(T*2)>-.6;grains.forEach((g,i)=>{const v=((T*.7+i/40)%1),a=i*2.39;g.position.set(Math.cos(a)*5*v,4*sand.scale.y+v*3-v*v*3,-5+Math.sin(a)*3*v)})});
    GFIN(k);
  })();
})();
