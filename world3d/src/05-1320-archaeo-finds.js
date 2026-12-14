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

  /* 둥근 조각: 부모에 붙이는 램버트 물체 (s 는 [x,y,z] 늘이기) */
  const O=(p,g,c,x,y,z,s,cast)=>{const m=new THREE.Mesh(g,c.isMaterial?c:new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(s)m.scale.set(s[0],s[1],s[2]);m.castShadow=cast!==false;m.receiveShadow=true;p.add(m);return m};
  const BALL=new THREE.SphereGeometry(1,28,20),CYL=(a,b,h,n,open)=>new THREE.CylinderGeometry(a,b,h,n||20,1,!!open);
  /* 금색·청금석 가로줄 (파라오 두건) */
  const stripes=(repeat)=>{const cv=document.createElement('canvas');cv.width=8;cv.height=64;const g=cv.getContext('2d');g.fillStyle='#e0ac3c';g.fillRect(0,0,8,64);g.fillStyle='#1f3f86';g.fillRect(0,34,8,26);g.fillStyle='#8a6420';g.fillRect(0,31,8,3);g.fillRect(0,60,8,4);
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,repeat);return new THREE.MeshLambertMaterial({map:t})};
  function pharaoh(P){
    const STONE=0xcf9e66,SHADE=0xb0824e,GOLD=0xe0ac3c,BLUE=0x1f3f86,TURQ=0x2a9a98,RED=0xa83a26,INK=0x1c1410,LIP=0xa8603c;
    /* 어깨와 가슴, 넓은 목걸이 */
    O(P,new THREE.BoxGeometry(13.4,2.6,6),SHADE,0,.6,-.4);for(const d of[-1,1])O(P,BALL,SHADE,d*6,1.6,-.4,[1.9,1.5,2.9]);
    O(P,CYL(2.5,2.9,3),STONE,0,3.2,-.3);
    [[5.2,GOLD],[4.7,TURQ],[4.2,GOLD],[3.7,RED],[3.2,GOLD],[2.75,BLUE]].forEach(([r,col],i)=>{const m=O(P,new THREE.TorusGeometry(r,.27,8,40,Math.PI),col,0,4.1,2.7+i*.05,null,false);m.rotation.z=Math.PI;m.scale.y=.62});
    /* 얼굴 */
    O(P,BALL,STONE,0,8,.2,[3.8,4.6,3.4]);
    for(const d of[-1,1]){
      O(P,BALL,STONE,d*2,7.3,1.9,[1.25,1.1,1.1],false);                              // 광대
      const e=new THREE.Group();e.position.set(d*1.62,8.7,3.12);e.rotation.y=d*.34;P.add(e);
      O(e,BALL,INK,0,0,0,[1.12,.56,.22],false);O(e,BALL,0xf6ead0,0,0,.13,[.86,.34,.16],false);
      O(e,BALL,0x3a2410,-d*.06,0,.27,[.3,.3,.08],false);O(e,BALL,INK,-d*.06,0,.33,[.15,.15,.05],false);O(e,BALL,0xffffff,d*.04,.1,.37,[.06,.06,.03],false);
      const tail=O(e,new THREE.BoxGeometry(1,.17,.18),INK,d*1.36,-.05,-.1,null,false);tail.rotation.z=d*.1;tail.rotation.y=d*.3;
      O(e,BALL,SHADE,0,.31,.14,[1,.18,.24],false);                                  // 눈꺼풀
      const br=O(e,new THREE.TorusGeometry(1.55,.14,6,20,1.35),BLUE,0,-.5,.14,null,false);br.rotation.z=Math.PI/2-.68;
      O(P,new THREE.TorusGeometry(.6,.24,10,20),STONE,d*3.85,8.1,.7,[1,1.45,1]).rotation.y=d*.5;O(P,BALL,SHADE,d*3.82,8.1,.7,[.2,.55,.34],false);
      O(P,CYL(.2,.2,.3,12),GOLD,d*3.95,7.1,.9,null,false).rotation.x=Math.PI/2;          // 귀걸이
    }
    const nose=O(P,CYL(.2,.55,2.3,4),STONE,0,7.75,3.55);nose.rotation.y=Math.PI/4;nose.rotation.x=-.16;
    O(P,BALL,STONE,0,6.75,3.62,[.52,.34,.42],false);for(const d of[-1,1]){O(P,BALL,STONE,d*.42,6.7,3.46,[.3,.26,.3],false);O(P,BALL,INK,d*.26,6.48,3.66,[.13,.07,.1],false)}
    O(P,BALL,LIP,0,5.82,3.12,[1.28,.24,.34],false);O(P,BALL,LIP,0,5.42,3.06,[1.05,.27,.34],false);O(P,new THREE.BoxGeometry(2.15,.09,.2),INK,0,5.63,3.4,null,false);
    O(P,BALL,STONE,0,4.55,2.2,[1.5,.85,1.1],false);                                   // 턱
    /* 땋은 수염 */
    for(let i=0;i<9;i++)O(P,CYL(.62-i*.02,.58-i*.02,.34,10),i%2?GOLD:BLUE,0,3.72-i*.32,3.02);O(P,CYL(.66,.46,.46,10),GOLD,0,.72,3.02);
    /* 두건: 정수리 덮개 · 이마 띠 · 옆으로 펼쳐 내려오는 자락 */
    O(P,new THREE.SphereGeometry(1,40,16,0,Math.PI*2,0,Math.PI/2),stripes(7),0,10,-.15,[4.3,3.5,3.85]);
    O(P,CYL(1,1,.62,48,true),new THREE.MeshLambertMaterial({color:GOLD,side:THREE.DoubleSide}),0,10.12,-.15,[4.36,1,3.9]);
    O(P,CYL(1,1,.16,48,true),new THREE.MeshLambertMaterial({color:TURQ,side:THREE.DoubleSide}),0,10.12,-.15,[4.39,1,3.93],false);
    const wing=(d,pts,depth,z)=>{const sh=new THREE.Shape();pts.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](d*x,y));
      O(P,new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:1}),stripes(1/1.05),0,0,z)};
    for(const d of[-1,1]){
      wing(d,[[2.6,11.2],[4.5,10.6],[6.9,5.4],[6.6,4],[3.2,4],[3.3,8]],1,-2.1);        // 뒤로 펼친 자락
      wing(d,[[2.75,6.2],[3.7,6.5],[4.7,4.9],[4,.6],[2.7,.6]],.5,2.65);                            // 가슴에 늘어진 자락
      O(P,new THREE.BoxGeometry(1.8,.4,.9),GOLD,d*3.35,.55,2.95);
    }
    /* 이마의 코브라 */
    O(P,CYL(.16,.26,1.2,10),GOLD,0,10.75,3.85);O(P,BALL,GOLD,0,11.45,3.92,[.62,.86,.2]);O(P,BALL,BLUE,0,11.38,4.08,[.32,.62,.08],false);
    O(P,BALL,GOLD,0,12.3,4.08,[.28,.24,.34]);for(const d of[-1,1])O(P,BALL,RED,d*.14,12.36,4.36,[.07,.07,.05],false);
  }
  /* 🚁 취재 헬리콥터 (앞쪽이 +x). 돌려 주는 함수로 날개를 돌린다 */
  function chopper(P){
    const WHITE=0xf2f4f8,NAVY=0x1d3566,RED=0xd0322a,DARK=0x23252c,METAL=0x8a909c;
    O(P,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2),WHITE,0,0,0,[1.85,1.12,1.06]);
    O(P,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),NAVY,0,0,0,[1.85,1.12,1.06]);
    O(P,CYL(1,1,.17,40,true),new THREE.MeshLambertMaterial({color:RED,side:THREE.DoubleSide}),0,0,0,[1.865,1,1.072],false);
    const glass=new THREE.MeshPhongMaterial({color:0x2a5a8a,specular:0xcfeaff,shininess:90,emissive:0x0a1c30});
    O(P,BALL,glass,.98,.16,0,[.98,.8,.9]);O(P,CYL(.04,.04,1.3,8),WHITE,1.93,.2,0,null,false);
    for(const d of[-1,1]){O(P,BALL,glass,-.22,.34,d*.93,[.42,.36,.16],false);O(P,new THREE.BoxGeometry(.04,1.2,.04),DARK,.3,-.05,d*1.04,null,false);
      canvasPlane(1.5,.44,150,44,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#d0322a';g.font='900 32px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('PRESS',w/2,h/2+2)},P,-.45,-.34,d*1.09).rotation.y=d>0?0:Math.PI}
    O(P,BALL,WHITE,-.35,.98,0,[1.15,.42,.66]);for(const d of[-1,1])O(P,CYL(.13,.16,.42,12),DARK,-1.25,1.02,d*.34,null,false).rotation.z=Math.PI/2;
    const boom=O(P,CYL(.13,.42,3.3,16),WHITE,-3.05,.22,0);boom.rotation.z=Math.PI/2;
    const fin=(pts,col,depth,z)=>{const sh=new THREE.Shape();pts.forEach(([x,y],i)=>sh[i?'lineTo':'moveTo'](x,y));O(P,new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),col,0,0,z)};
    fin([[-4.2,.25],[-4.95,1.5],[-5.4,1.5],[-5,.2],[-5.25,-.55],[-4.85,-.55],[-4.3,.05]],RED,.14,-.07);
    O(P,new THREE.BoxGeometry(.5,.09,1.7),NAVY,-3.7,.24,0);for(const d of[-1,1])O(P,new THREE.BoxGeometry(.55,.55,.07),RED,-3.7,.28,d*.86);
    const tail=new THREE.Group();tail.position.set(-4.85,.5,.24);P.add(tail);for(let i=0;i<2;i++)O(tail,new THREE.BoxGeometry(.13,1.5,.04),DARK,0,0,0,null,false).rotation.z=i*Math.PI/2;O(tail,BALL,METAL,0,0,.03,[.13,.13,.08],false);
    /* 착륙 다리 */
    for(const d of[-1,1]){O(P,CYL(.09,.09,3.2,10),DARK,.05,-1.62,d*.86).rotation.z=Math.PI/2;const tip=O(P,CYL(.09,.09,.55,10),DARK,1.85,-1.49,d*.86);tip.rotation.z=-1.05;
      for(const x of[-.75,.8]){const st=O(P,CYL(.07,.07,.85,8),METAL,x,-1.24,d*.72);st.rotation.x=-d*.36}}
    /* 주 날개 */
    O(P,CYL(.11,.14,.55,10),METAL,-.1,1.52,0);const main=new THREE.Group();main.position.set(-.1,1.82,0);P.add(main);
    O(main,BALL,DARK,0,0,0,[.3,.17,.3]);
    for(let i=0;i<4;i++){const b=new THREE.Group();b.rotation.y=i*Math.PI/2;main.add(b);O(b,new THREE.BoxGeometry(3.5,.04,.26),DARK,2,0,0,null,false);O(b,new THREE.BoxGeometry(.42,.05,.27),0xf4c020,3.75,0,0,null,false)}
    O(main,new THREE.CircleGeometry(3.96,48),new THREE.MeshBasicMaterial({color:0xdfe6f2,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}),0,-.01,0,null,false).rotation.x=-Math.PI/2;
    /* 촬영 카메라와 깜빡이는 경고등 */
    O(P,BALL,DARK,1.35,-.92,0,[.34,.34,.34]);O(P,BALL,glass,1.66,-.94,0,[.13,.16,.16],false);
    const lamp=O(P,BALL,new THREE.MeshBasicMaterial({color:0xff2a2a}),-1.1,-1.02,0,[.13,.13,.13],false);
    return T=>{main.rotation.y=T*19;tail.rotation.z=T*31;lamp.visible=Math.sin(T*7)>0}}

  /* ===== 🗿 5단계: 사막의 거대 석상 — 모래에서 얼굴이 드러나고 전 세계 기자가 몰려든다 ===== */
  (function(){
    const k=init(GK('arch_colossus',46,30,20,0xe8c888,0xf4c890,0xc8a060,'concrete',{pos:[24,13,24],look:[0,5,-6]},{hemi:1,sun:.95},0xf4d0a0));const{B,M,zb}=k;k.o.wide=1;   // 석상 전체가 보이게 주인공 쪽으로 당기지 않는다
    for(const i of[0,1,7,8])k.M(new THREE.SphereGeometry(5+(i%3)*2,12,8),0xe8c080,-22+i*5.5,-1.5,zb+4+(i%2)*2);
    const head=grp(k,0,0,-7);pharaoh(head);
    const sand=G(26,4,12,0xe8c888,0,2,-5,k.root);
    for(let i=0;i<4;i++){B(.2,8,.2,0x8a8a94,-8+i*5.4,4,-1.6,{ns:true});B(5.4,.2,.2,0x8a8a94,-5.3+i*5.4,7.8,-1.6,{ns:true})}
    const cr=grp(k,12,0,-2);Bx(cr)(1,16,1,0xe8a81a,0,8,0);const jib=new THREE.Group();jib.position.y=16;cr.add(jib);Bx(jib)(14,.6,.6,0xe8a81a,-5,0,0);Bx(jib)(.06,6,.06,0x2a2a2a,-10,-3,0,{ns:true});Bx(jib)(1.6,1,1.6,0xc8a878,-10,-6.4,0);
    const press=[];for(let i=0;i<16;i++){const x=-12+i*1.6,z=7+(i%2)*1.2;k.npc(x,z,face(x,z,0,-7),i%3===0?'film':'idle',i%2===0,28+i*2,GKOUT(PAL[i%8],0x3a3a4a));press.push(G(.2,.2,.2,0xffffff,x,2.1,z-.4,k.root))}
    for(let i=0;i<6;i++){B(.1,1.8,.1,0x14141a,-10+i*4,.9,5.6,{ns:true});B(.6,.4,.6,0x14141a,-10+i*4,1.9,5.6,{ns:true})}
    B(10,.9,.5,0xe8a81a,0,.45,4.6,{ns:true});
    k.npc(0,2.6,PI,'wave',true,58,ARCH(0x8a6a3a));k.npc(2,2.4,face(2,2.4,0,-7),'cheers',false,40,ARCH(0xc8a878));k.npc(-2,2.4,face(-2,2.4,0,-7),'cheers',true,34,ARCH(0x6a8a6a));
    const brk=k.sign('[속보] 세기의 발견 — 사막에서 높이 14m 거대 석상',0,17.6,zb+.2,22,1.4,'#fff','#c8281a',50);
    const heli=grp(k,0,14,0);heli.name='heli';const rotors=chopper(heli);
    const grains=[];for(let i=0;i<40;i++)grains.push(G(.1,.1,.1,0xf4d8a0,0,0,0,k.root));
    k.ticks.push((T)=>{const u=Math.min(1,(T%30)/18);sand.scale.y=Math.max(.05,1-u);sand.position.y=2*sand.scale.y;cr.rotation.y=Math.sin(T*.2)*.4;press.forEach((p,i)=>p.visible=Math.sin(T*7+i*2.1)>.88);heli.position.set(Math.sin(T*.2)*16,14+Math.sin(T*.7),-2+Math.cos(T*.2)*5);heli.rotation.y=Math.atan2(Math.sin(T*.2)*5,Math.cos(T*.2)*16);rotors(T);brk.visible=Math.sin(T*2)>-.6;grains.forEach((g,i)=>{const v=((T*.7+i/40)%1),a=i*2.39;g.position.set(Math.cos(a)*5*v,4*sand.scale.y+v*3-v*v*3,-5+Math.sin(a)*3*v)})});
    GFIN(k);
  })();
})();
