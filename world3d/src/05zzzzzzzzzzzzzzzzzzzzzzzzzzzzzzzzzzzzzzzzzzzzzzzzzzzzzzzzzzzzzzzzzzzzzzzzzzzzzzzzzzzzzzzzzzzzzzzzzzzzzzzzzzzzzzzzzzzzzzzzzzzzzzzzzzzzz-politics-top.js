/* ===== 🏛️ 정치인(대통령 루트) 재미 + 어울림 새 장면 4개 =====
 * pl_dongne_meeting(2) 경로당 윷놀이·떡 간담회 · pl_campaign_truck(2-3) 로고송 유세차 율동 · pl_debate_stage(3-4) TV 토론회 · pl_liberation_day(4-5) 경축식 에어쇼·의장대
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const CYL=(k,r1,r2,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('politics-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const TILE=(k,w,d,c1,c2,n,x,y,z)=>{const p=canvasPlane(w,d,256,Math.round(256*d/w),(c,cw,ch)=>{const s=cw/n;for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(ch/s);j++){c.fillStyle=(i+j)%2?c1:c2;c.fillRect(i*s,j*s,s+1,s+1)}},k.root,x||0,y||.03,z||0,0);p.rotation.x=-PI/2;return p};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,o.skin||0xeab88f,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};if(o.scale)g.scale.setScalar(o.scale);return r};
  const SASH=(m,c)=>{const s=bx(m.g,.12,.8,.34,c,.0,1.05,0);s.rotation.z=.8;return s};
  const WALK=(m,T,i,a)=>{m.lL.rotation.x=Math.sin(T*6+i)*(a||.5);m.lR.rotation.x=-Math.sin(T*6+i)*(a||.5)};
  const SCREEN=(k,w,h,x,y,z,ry,fn,frame)=>{const cv=document.createElement('canvas');cv.width=320;cv.height=Math.round(320*h/w);const cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=ry||0;k.root.add(m);
    if(frame!==false){const f=new THREE.Mesh(new THREE.BoxGeometry(w+.5,h+.5,.2),new THREE.MeshLambertMaterial({color:0x14141a}));f.position.set(x,y,z-.14);f.rotation.y=ry||0;k.root.add(f)}
    const fnn=T=>{fn(cx,cv.width,cv.height,T);tex.needsUpdate=true};fnn(0);return fnn};
  const FWK=(k,x,y,z,col,per,ph,R)=>{const N=44,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  const NOTES=(k,x,y,z,n,col)=>{const a=[];for(let i=0;i<n;i++)a.push(k.sign(['♪','♬','♫','♩'][i%4],x,y,z,.9,.9,col||'#ff4a8a','rgba(0,0,0,0)',44));k.ticks.push(T=>{a.forEach((s,i)=>{const t=(T*.4+i/n)%1;s.position.set(x+Math.sin(T+i*2)*1.4+t*1.5,y+t*5,z+Math.cos(i)*1.2);s.visible=t<.95})})};
  const FLAG=(k,x,y,z,w,h)=>canvasPlane(w,h,300,Math.round(300*h/w),(c,cw,ch)=>{c.fillStyle='#fff';c.fillRect(0,0,cw,ch);const cx=cw/2,cy=ch/2,r=ch*.25;c.fillStyle='#cd2e3a';c.beginPath();c.arc(cx,cy,r,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(cx,cy,r,0,PI);c.fill();c.fillStyle='#cd2e3a';c.beginPath();c.arc(cx-r/2,cy,r/2,0,PI);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(cx+r/2,cy,r/2,PI,0);c.fill();c.fillStyle='#000';const bar=(px,py,rot)=>{c.save();c.translate(px,py);c.rotate(rot);for(let i=-1;i<=1;i++)c.fillRect(-ch*.1,i*ch*.045-ch*.014,ch*.2,ch*.028);c.restore()};bar(ch*.22,ch*.2,-.55);bar(cw-ch*.22,ch*.2,.55);bar(ch*.22,ch*.8,.55);bar(cw-ch*.22,ch*.8,-.55)},k.root,x,y,z,0);

  /* ================================================================ 정치인 · 경로당 윷놀이·떡 간담회 (2) */
  W('pl_dongne_meeting',()=>{const k=init(GK('pl_dongne_meeting',64,44,20,0xd8c8a0,0xf0e8d0,0x8a7a5a,'wood',{pos:[12,8,22],look:[0,2,-6]},{hemi:1,sun:.8},0xe8f0f8,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#8ac0f0','#cfe6f8','#fbf4dc']);FLOOR(k,260,200,0xd8c898);
    /* 경로당 건물 : 기와 지붕 + 툇마루 + 현수막 */
    k.B(26,7,10,0xe8d8b8,0,3.5,-18);const roof=k.B(30,.8,14,0x3a3a42,0,8,-18);roof.rotation.x=0;for(let i=0;i<7;i++)k.B(30,.5,2,0x4a4a54,0,7.6+i*.0,-24+i*2.2,{ns:true});k.B(32,1.2,2,0x2a2a32,0,8.8,-18);
    for(const x of[-10,-4,4,10]){k.B(.7,6,.7,0x6a3a2a,x,3,-12.6,{ns:true})}k.B(26,.5,3.6,0xb88a5a,0,.8,-12.4);for(let i=0;i<3;i++){k.B(3,3.2,.2,0xf8f0d8,-7+i*7,3.4,-12.9,{ns:true});k.B(3.2,.2,.3,0x6a3a2a,-7+i*7,5.1,-12.8,{ns:true})}
    k.sign('🏠 행복 경로당',0,10.4,-11.6,12,1.8,'#fff','#2a6a3a',36);k.sign('우리 동네 가로등 설치 확정! 구의원 ○○○',0,13.2,-11.2,30,1.6,'#fff','#c8283a',30);
    /* 평상(마루) + 윷판 + 어르신 6명 + 윷가락 */
    k.B(16,.6,9,0xb88a5a,-2,.9,-2);for(const x of[-9,5])for(const z of[-5.5,1.5])k.B(.5,.9,.5,0x6a4a2a,x,.45,z,{ns:true});k.B(8,.08,6,0xe8c868,-2,1.24,-2,{ns:true});
    const mat=canvasPlane(7,5,200,140,(c,w,h)=>{c.fillStyle='#e8c868';c.fillRect(0,0,w,h);c.strokeStyle='#a83a2a';c.lineWidth=3;c.strokeRect(20,12,w-40,h-24);c.beginPath();c.moveTo(20,12);c.lineTo(w-20,h-12);c.moveTo(w-20,12);c.lineTo(20,h-12);c.stroke();for(const [x,y] of[[20,12],[w-20,12],[20,h-12],[w-20,h-12],[w/2,h/2],[w/2,12],[20,h/2],[w-20,h/2],[w/2,h-12]]){c.fillStyle='#a83a2a';c.beginPath();c.arc(x,y,8,0,7);c.fill()}},k.root,-2,1.3,-2,0);mat.rotation.x=-PI/2;
    const eld=[];const ec=[0xe8d8b8,0xc8a8d8,0x9ac8b8,0xe8b878,0xd8d8e8,0xe8a8a8];for(let i=0;i<6;i++){const a=i/6*PI*2,m=MAN(k,ec[i],[0x4a4a52,0x6a5a4a][i%2],{hair:0xd8d8d8,scale:.95});m.g.position.set(-2+Math.cos(a)*5.2,1.2,-2+Math.sin(a)*3.4);m.g.rotation.y=-a-PI/2;m.lL.rotation.x=-1.4;m.lR.rotation.x=-1.4;eld.push(m)}
    const yut=[];for(let i=0;i<4;i++){const y=bx(k.root,.2,.1,1.1,0xe8d8a8,0,0,0);yut.push(y)}
    /* 떡 시루(김) + 수박 + 막걸리 상 */
    k.B(3,.9,3,0x8a6a4a,6,.5,3);const ts=CYL(k,1.1,1.3,1.2,0xc8c8d0,6,1.5,3,0x101018);for(let i=0;i<6;i++)bx(k.root,.9,.4,.6,[0xf4f0e8,0x9ad898,0xf4b8c8][i%3],6-.9+(i%3)*.9,2.3,3-.5+Math.floor(i/3)*.9);const steam=[];for(let i=0;i<10;i++)steam.push(SPH(k,.35,0xf4f4f6,0,0,0,0x606060,.55));
    for(let i=0;i<3;i++){SPH(k,.7,0x3aa84a,9+i*1.4,1.2,3,0x0a2a0a).scale.set(1,.9,1)}for(let i=0;i<4;i++)bx(k.root,.25,.5,.25,0xf4f4f6,3.2+i*.5,1.2,5);
    /* 구의원 : 어깨띠 + 절하며 떡 접시 건넴 + 보좌관 + 확성기 반장 */
    const cl=MAN(k,0x2a3a6a,0x14141c,{hair:0x14100c});SASH(cl,0xe8203a);cl.g.position.set(4,0,6);cl.g.rotation.y=PI*1.1;const tray=bx(cl.g,.9,.08,.6,0xf4f0e8,0,1.1,-.5);
    const aide=MAN(k,0x6a6a7a,0x2a2a34,{hair:0x2b1d14});aide.g.position.set(7,0,7);aide.g.rotation.y=PI*1.2;bx(aide.g,.5,.34,.05,0x3a6aa8,.2,1.0,-.3);
    const ban=MAN(k,0xe8a83a,0x3a3a46,{hair:0x8a8a8a});ban.g.position.set(-10,0,6);ban.g.rotation.y=PI*.95;bx(ban.g,.3,.4,.5,0xf4f4f6,.3,1.5,-.4);k.sign('반장 : 조용히 해주세요~',-10,3.4,6,6,.8,'#fff','#8a3a2a',26);
    /* 트로트 노래방 : 스피커 + 마이크 든 할머니 + 음표 */
    k.B(1.6,2.6,1.4,0x14141a,-15,1.3,4);k.B(1.6,2.6,1.4,0x14141a,-11,1.3,4);G(k,.6,.6,.1,0xff4a8a,-15,1.8,3.3);G(k,.6,.6,.1,0xff4a8a,-11,1.8,3.3);const sg=MAN(k,0xff9ad0,0x6a3a8a,{hair:0xd8d8d8});sg.g.position.set(-13,0,4.6);sg.g.rotation.y=PI;bx(sg.g,.1,.4,.1,0x14141a,.35,1.7,-.3);NOTES(k,-13,3,4,8);k.sign('🎤 트로트 한마당',-13,5.4,3.8,7,.9,'#fff','#8a2a6a',28);
    /* 동네 : 가로수 + 낡은 가로등 + 주민 + 강아지 */
    for(let i=0;i<5;i++){const x=-28+i*14;k.B(.8,6,.8,0x6a4a2a,x,3,-6,{ns:true});k.M(new THREE.SphereGeometry(3.4,10,8),[0x3a9a4a,0x4aaa5a,0xe8a83a][i%3],x,7.4,-6,0x0a1a0a)}
    k.B(.3,6,.3,0x4a4a52,16,3,2,{ns:true});k.B(1.2,.3,.3,0x4a4a52,16.5,6,2,{ns:true});k.sign('← 여기에 새 가로등',16,7.6,2,6,.8,'#fff','#2a6ac8',26);const dog=bx(k.root,1,.6,.5,0xe8c898,12,.5,9);bx(dog,.4,.4,.4,0xe8c898,.6,.3,0);
    const pp=[];for(let i=0;i<5;i++){const m=MAN(k,[0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0][i],0x3a3a4a,{scale:.9});m.g.position.set(-22+i*3.2,0,10+(i%2)*1.4);m.g.rotation.y=PI*.9;pp.push(m)}
    k.ticks.push(T=>{const ph=(T*.7)%2,t=ph%1;yut.forEach((y,i)=>{if(ph<1){y.position.set(-2+Math.sin(i*2)*.8,1.3+Math.sin(t*PI)*5,-2+Math.cos(i*3)*.6);y.rotation.set(t*9+i,t*5,t*7)}else{y.position.set(-2+(i-1.5)*.35,1.36,-2);y.rotation.set(0,i*.3,i%2?0:PI)}});
      eld.forEach((m,i)=>{m.aR.rotation.x=-1.0+Math.sin(T*3+i)*(ph<1?.6:.1);m.g.position.y=1.2+(ph<1&&i%2?Math.abs(Math.sin(T*6))*.1:0)});steam.forEach((s,i)=>{const q=(T*.3+i/10)%1;s.position.set(6+Math.sin(i*3)*.4,2.4+q*3,3);s.scale.setScalar(.6+q*1.6);s.material.opacity=.55*(1-q)});
      cl.g.rotation.x=Math.max(0,Math.sin(T*1.4))*.5;cl.aL.rotation.x=-1.1;cl.aR.rotation.x=-1.1;sg.aR.rotation.z=-2.1+Math.sin(T*4)*.3;pp.forEach((m,i)=>{m.aR.rotation.z=-2.4+Math.sin(T*5+i)*.3;m.g.position.y=Math.max(0,Math.sin(T*5+i))*.2});dog.position.x=12+Math.sin(T)*3;dog.rotation.y=Math.cos(T)>0?0:PI});GFIN(k)});

  /* ================================================================ 정치인 · 로고송 유세차 율동 (2-3) */
  W('pl_campaign_truck',()=>{const k=init(GK('pl_campaign_truck',72,48,24,0x7a7e88,0xc8d8f0,0x6a6e78,'stone',{pos:[14,10,24],look:[0,2.5,-6]},{hemi:1,sun:.9},0xc8d8f0,{x:14,y:0,z:14,yaw:PI*1.15}));OPEN(k,['#7ab0e8','#c0daf4','#f8f0dc']);FLOOR(k,280,220,0x8a8e98);
    /* 사거리 : 횡단보도 + 신호등 + 상가 빌딩 */
    k.B(80,.05,14,0x4a4e58,0,.03,-6,{ns:true});for(let i=0;i<14;i++)k.B(.5,.06,4,0xf4f4f6,-26+i*4,.07,-6,{ns:true});k.B(80,.3,6,0x9a9ea8,0,.15,-16);
    for(let i=0;i<6;i++){const h=10+(i*5)%9,x=-30+i*12;k.B(10,h,8,[0xd8c8b0,0xb8c8d8,0xd8b8b0,0xc8d8c0][i%4],x,h/2,-26);for(let j=0;j<4;j++)for(let r=0;r<Math.floor(h/3.4);r++)G(k,1.6,1.4,.1,0xcfe8ff,x-3.3+j*2.2,2.6+r*3.4,-21.9)}
    k.sign('⭐ 제발 한 표 ⭐  기호 2번 ○○○',0,17,-21.6,30,2,'#fff','#c8283a',34);
    /* 유세 트럭 : 적재함 무대 + LED + 스피커 + 후보 */
    const truck=new THREE.Group();truck.position.set(0,0,-3);k.root.add(truck);bx(truck,14,1.4,5,0x2a2a34,0,1.5,0);bx(truck,14.6,.3,5.6,0x8a8e98,0,2.3,0);bx(truck,3.6,3,4.6,0xf4f4f6,-8.8,2.2,0);bx(truck,2.8,1.4,4.2,0x9ad8ff,-9.4,3.2,0);for(const x of[-6,0,6])for(const z of[-2.4,2.4])bx(truck,1.6,1.6,.5,0x14141a,x,.8,z);
    const led=SCREEN(k,12,5,0,8.2,-5.4,0,(c,w,h,T)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#c8283a');g.addColorStop(1,'#ff6a3a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 40px sans-serif';c.fillText('기호 2번  ○○○',14,66);c.font='bold 20px sans-serif';c.fillStyle='#ffe08a';c.fillText('"일 잘하는 우리 동네 일꾼"',14,100);const b=Math.floor(T*2)%2;c.fillStyle=b?'#fff':'#ffe08a';c.fillText('♪ 로고송 따라 불러요 ♪',w-190,h-14)});
    k.B(.4,6,.4,0x6a6e78,-6,5.2,-5.4,{ns:true});k.B(.4,6,.4,0x6a6e78,6,5.2,-5.4,{ns:true});for(const x of[-6.8,6.8]){k.B(1.2,2,1,0x14141a,x,8.2,-5.4);G(k,.6,.6,.1,0xffe08a,x,8.2,-4.8)}
    for(let i=0;i<14;i++)SPH(k,.6,[0xe8403a,0xf4f4f6,0x3a6ac8][i%3],-12+i*1.85,11+Math.sin(i)*.8,-5.2,0x181010);
    /* 후보 : 트럭 위에서 손 흔들며 90도 인사 / 율동팀 4명 + 큰 얼굴 피켓 */
    const cand=MAN(k,0x1a2a5a,0x14141c,{hair:0x14100c,scale:1.15});SASH(cand.g?cand:cand,0xe8203a);cand.g.position.set(1,2.5,-3);cand.g.rotation.y=0;
    const danc=[];for(let i=0;i<5;i++){const m=MAN(k,i%2?0xe8203a:0xf4f4f6,i%2?0xf4f4f6:0xe8203a,{hair:[0x14100c,0x6a3a1a][i%2],scale:.95});m.g.position.set(-5+i*2.4,2.5,-2);danc.push(m);SASH(m,0xffd23f)}
    const face=canvasPlane(2.6,3,100,115,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#eab88f';c.beginPath();c.arc(w/2,h*.45,34,0,7);c.fill();c.fillStyle='#14100c';c.fillRect(w/2-36,h*.45-40,72,18);c.fillStyle='#000';c.fillRect(w/2-14,h*.45-4,6,6);c.fillRect(w/2+8,h*.45-4,6,6);c.beginPath();c.arc(w/2,h*.45+12,10,0,PI);c.stroke();c.fillStyle='#c8283a';c.font='bold 16px sans-serif';c.fillText('2번 ○○○',16,h-10)},k.root,10,3.8,6,0);k.B(.1,3,.1,0x8a6a4a,10,1.5,6.0,{ns:true});
    /* 길 위 : 명함 돌리는 선거운동원 + 악수하는 시민 + 상인 + 반대편 상대 후보 트럭 */
    const sup=[];for(let i=0;i<8;i++){const m=MAN(k,i%2?0xe8203a:0xf4f4f6,0x2a2a34,{hair:0x2b1d14,scale:.95});SASH(m,i%2?0xf4f4f6:0xe8203a);m.g.position.set(-14+i*3.6,0,6+(i%3)*1.6);m.g.rotation.y=PI*.9;sup.push(m)}
    const cit=[];for(let i=0;i<10;i++){const m=MAN(k,[0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0,0xe8803a][i%5],[0x3a3a4a,0x5a4a3a][i%2],{hair:[0x14100c,0x6a3a1a,0x2c3856][i%3],scale:.95});m.g.position.set(-18+i*3.6,0,11+(i%2)*1.8);m.g.rotation.y=PI;cit.push(m)}
    const rv=new THREE.Group();rv.position.set(-24,0,-12);k.root.add(rv);bx(rv,9,2,3.4,0x2a4a8a,0,1.8,0);bx(rv,2.4,2.4,3,0xf4f4f6,-5,1.6,0);k.sign('기호 1번 ○○○ (상대)',-24,5,-10,8,1,'#fff','#2a4a8a',24);
    const card=[];for(let i=0;i<30;i++)card.push(G(k,.4,.03,.55,[0xe8203a,0xf4f4f6,0xffd23f][i%3],0,0,0));NOTES(k,-9,6,-3,10,'#ffd23f');NOTES(k,9,6,-3,10,'#ff4a8a');
    const bal=[];for(let i=0;i<14;i++)bal.push(SPH(k,.7,[0xe8403a,0xf4f4f6,0x3a6ac8][i%3],0,0,0,0x181010));
    k.ticks.push(T=>{led(T);const bt=Math.sin(T*7);danc.forEach((m,i)=>{const ph=i%2?0:PI;m.aL.rotation.z=2.4*Math.sin(T*7+ph);m.aR.rotation.z=-2.4*Math.sin(T*7+ph+.2);m.g.position.y=2.5+Math.abs(Math.sin(T*7+ph))*.5;m.lL.rotation.x=Math.sin(T*7+ph)*.5;m.lR.rotation.x=-Math.sin(T*7+ph)*.5});cand.aR.rotation.z=-2.4+Math.sin(T*4)*.35;cand.aL.rotation.x=-.2;cand.g.rotation.x=Math.max(0,Math.sin(T*.8))*.4;
      sup.forEach((m,i)=>{m.aR.rotation.x=-1.2+Math.sin(T*3+i)*.4;m.aL.rotation.x=-1.0});cit.forEach((m,i)=>{m.aL.rotation.z=Math.sin(T*4+i)>.7?2.2:.1;m.g.position.y=Math.max(0,Math.sin(T*4+i*2))*.12});
      card.forEach((c,i)=>{const t=(T*.6+i/30)%1,s=sup[i%8].g.position;c.position.set(s.x+t*(2+Math.sin(i)*3),2.2+Math.sin(t*PI)*2-t*1.4,s.z+t*5);c.rotation.set(t*8,t*6,0);c.visible=t<.9});
      bal.forEach((b,i)=>{const t=(T*.07+i/14)%1;b.position.set(-16+i*2.5,6+t*14,-2+Math.sin(i)*4)});truck.position.y=Math.abs(bt)*.03});GFIN(k)});

  /* ================================================================ 정치인 · TV 대선후보 토론회 (3-4) */
  W('pl_debate_stage',()=>{const k=init(GK('pl_debate_stage',70,48,22,0x1a2440,0x0a1430,0x14224a,'stone',{pos:[12,9,24],look:[0,3,-6]},{hemi:.95,sun:.35},0x0a1430,{x:12,y:0,z:16,yaw:PI*1.15}));OPEN(k,['#040814','#0a1838','#16306a']);FLOOR(k,280,200,0x1a2038);TILE(k,70,44,'#1a2850','#14204a',35,0,.03,-4);
    /* TV 스튜디오 무대 : 반짝이는 바닥 + 중앙 로고 원 + 가장자리 네온(파랑·빨강) */
    k.B(40,.6,18,0x0e1a3a,0,.3,-7);const disc=canvasPlane(14,14,200,200,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'#2a5aff');g.addColorStop(1,'#0a1a4a');c.fillStyle=g;c.beginPath();c.arc(w/2,h/2,w/2-4,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.fillStyle='#fff';c.font='bold 38px sans-serif';c.textAlign='center';c.fillText('2025',w/2,h/2-6);c.font='bold 26px sans-serif';c.fillText('대선 토론',w/2,h/2+30)},k.root,0,.66,-7,0);disc.rotation.x=-PI/2;
    G(k,40,.12,.2,0x6ac8ff,-0,.62,2.1);G(k,.2,.12,18,0x6ac8ff,-20,.62,-7);G(k,.2,.12,18,0xff6a8a,20,.62,-7);
    /* 뒤 배경 : 대형 LED 3면(가운데 타이틀 + 양옆 후보 소개 카드) */
    const bgd=SCREEN(k,26,9,0,9.5,-17,0,(c,w,h,T)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0a2a6a');g.addColorStop(1,'#3a0a5a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<12;i++)c.fillRect(((i*37+T*20)%w),0,3,h);c.fillStyle='#fff';c.font='bold 27px sans-serif';c.fillText('대통령선거 후보 TV 토론회',w*.1,h*.45);c.fillStyle='#ffd23f';c.font='bold 17px sans-serif';c.fillText('주제 : 민생 · 경제 · 안보',w*.1,h*.68)});
    const card=(x,col,num,name,pol,ry)=>SCREEN(k,8,9.5,x,9.5,-15.5,ry,(c,w,h,T)=>{c.fillStyle='#0a1228';c.fillRect(0,0,w,h);c.fillStyle=col;c.fillRect(0,0,w,34);c.fillStyle='#fff';c.font='bold 20px sans-serif';c.fillText('기호 '+num+'번  '+name,10,24);c.fillStyle='#eab88f';c.beginPath();c.arc(w/2,92,38,0,7);c.fill();c.fillStyle=num===1?'#14100c':'#9a9a9a';c.fillRect(w/2-40,48,80,24);c.fillStyle='#000';c.fillRect(w/2-14,86,6,6);c.fillRect(w/2+8,86,6,6);c.fillStyle='#fff';c.font='bold 15px sans-serif';pol.forEach((t,i)=>c.fillText('✔ '+t,12,160+i*26))});
    card(-17.5,'#2a4aaa',1,'○○○',['일자리 100만 개','청년 주거 지원','국방 강화'],0);card(17.5,'#aa2a3a',2,'△△△',['감세·규제 완화','의료 개혁','외교 다변화'],0);
    /* 조명 트러스 + 스포트라이트 */
    for(let i=0;i<9;i++){const col=[0x6ac8ff,0xff6a8a,0xffd23f][i%3];G(k,.6,.3,.6,col,-24+i*6,15,-10);GBEAM(k,-24+i*6,15,-10,col,15,2.2).material.opacity=.09}k.B(54,.5,.5,0x6a6e78,0,15.4,-10,{ns:true});
    /* 연단 2개 : 크게, 서로 마주보도록 안쪽으로 기울임 + 이름판 + 마이크 + 물컵 + 메모지 */
    const podium=(x,c1,glow,ry,num)=>{const g=new THREE.Group();g.position.set(x,.6,-4.5);g.rotation.y=ry;k.root.add(g);bx(g,5.6,3.4,2.6,c1,0,1.7,0);bx(g,5.9,.3,2.9,0xe8e8f0,0,3.55,0);bx(g,4.2,.1,.1,glow,0,2.6,1.36).material=new THREE.MeshBasicMaterial({color:glow});bx(g,.14,1.7,.14,0x14141a,1.7,4.4,-.3);bx(g,.8,.14,.14,0x14141a,1.4,5.2,-.3);bx(g,.4,.4,.4,0x14141a,1.0,5.2,-.3);bx(g,.4,.5,.4,0xcfeeff,-1.8,3.9,0);bx(g,1.1,.04,.8,0xf4f0e8,-.4,3.73,.2);
      const nm=canvasPlane(4.4,1.4,160,50,(c,w,h)=>{c.fillStyle=num===1?'#1a3aaa':'#aa1a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('기호 '+num+'번',w/2,22);c.font='bold 18px sans-serif';c.fillText(num===1?'○○○ 후보':'△△△ 후보',w/2,43)},g,0,1.9,1.32,0);return g};
    podium(-9,0x2a4aaa,0x6ac8ff,.28,1);podium(9,0xaa2a3a,0xff6a8a,-.28,2);
    const cands=[];for(const [x,c1,hr,ry] of[[-9,0x1a2a5a,0x14100c,.28],[9,0x3a1a2a,0x9a9a9a,-.28]]){const m=MAN(k,c1,0x14141c,{hair:hr,scale:1.5});m.g.position.set(x+(x<0?-.4:.4),.6,-6.4);m.g.rotation.y=ry*2;bx(m.g,.1,.3,.05,x<0?0x3a6aff:0xff3a4a,.15,1.25,-.2);bx(m.g,.1,.28,.05,0xf4f4f6,-.15,1.25,-.2);cands.push(m)}
    /* 사회자 : 중앙 뒤 곡선 책상 + 사회자 + 질문 카드 + 시계 */
    k.B(9,1.3,2.4,0xe8e8f0,0,1.25,-11.4);G(k,8.2,.14,.1,0xffd23f,0,1.9,-10.15);const mod=MAN(k,0xf4f4f6,0x2a2a34,{hair:0x6a3a1a,scale:1.4});mod.g.position.set(0,.6,-12.4);mod.g.rotation.y=0;bx(mod.g,.35,.12,.35,0xf4b8c8,.4,1.2,-.3);k.sign('사회자  이○○ 아나운서',0,2.3,-10.1,7,.8,'#fff','#14224a',24);
    const timer=SCREEN(k,6,3,0,6.4,-13.4,0,(c,w,h,T)=>{c.fillStyle='#05080f';c.fillRect(0,0,w,h);const s=90-Math.floor((T*3)%90);c.fillStyle=s<15?'#ff4a4a':'#6aff9a';c.font='bold 70px monospace';c.fillText('0'+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),24,84);c.fillStyle='#9ab0d8';c.font='bold 15px sans-serif';c.fillText('1번 후보 발언',w-130,h-10)});
    /* 지지율 · 팩트체크 : 무대 양옆 상단 패널 */
    const poll=SCREEN(k,10,5,-25,8.5,-8,.5,(c,w,h,T)=>{c.fillStyle='#0a1430';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 20px sans-serif';c.fillText('실시간 지지율',14,30);const a=.5+Math.sin(T*.7)*.12;c.fillStyle='#3a6aff';c.fillRect(14,50,(w-28)*a,36);c.fillStyle='#ff3a4a';c.fillRect(14+(w-28)*a,50,(w-28)*(1-a),36);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.fillText(Math.round(a*100)+'%',20,76);c.fillText(Math.round((1-a)*100)+'%',w-70,76);c.fillStyle='#ffd23f';c.font='bold 17px sans-serif';c.fillText('시청률 38.2% ▲',14,h-16)});
    const fact=SCREEN(k,10,4.4,25,8.5,-8,-.5,(c,w,h,T)=>{c.fillStyle='#14090a';c.fillRect(0,0,w,h);const i=Math.floor(T*.6)%4;const L=[['"일자리 100만 개 만들겠다"','판단 보류 ⏳'],['"세금은 한 푼도 안 올린다"','사실 아님 ✖'],['"작년 성장률 2.3%"','사실 ✔'],['"사과는 한 번도 안 했다"','일부 사실 △']];c.fillStyle='#fff';c.font='bold 18px sans-serif';c.fillText('🔍 실시간 팩트체크',12,28);c.fillStyle='#ffd23f';c.font='bold 17px sans-serif';c.fillText(L[i][0],12,66);c.fillStyle=L[i][1].includes('✔')?'#6aff9a':L[i][1].includes('✖')?'#ff4a4a':'#ffd23f';c.font='bold 26px sans-serif';c.fillText(L[i][1],12,106)});
    /* 방송 카메라 4대(무대를 향해, 붉은 탈리) + 지미집 */
    const cams=[];for(const [x,z,ry] of[[-12,6,.2],[0,7,0],[12,6,-.2]]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=PI+ry;k.root.add(g);bx(g,.5,1.8,.5,0x2a2a32,0,.9,0);bx(g,1.4,1.2,2.2,0x14141a,0,2.3,0);bx(g,.7,.7,1,0x2a2a32,0,2.3,1.5);bx(g,1,.6,.1,0x3a8aff,0,3.1,0);const tal=G(k,.35,.35,.1,0xff2a2a,x,3.2,z-(Math.cos(ry)*1.2));cams.push([g,tal])}
    const jib=new THREE.Group();jib.position.set(-24,0,-2);k.root.add(jib);bx(jib,.6,6,.6,0x2a2a32,0,3,0);const arm=new THREE.Group();arm.position.set(0,6,0);jib.add(arm);bx(arm,14,.3,.3,0x6a6e78,5,0,0);bx(arm,1,.8,1.4,0x14141a,12,-.4,0);
    /* 스태프 : 분장사(땀 닦기) + 카메라맨 + 플로어 디렉터(큐 사인) */
    const mk=MAN(k,0xe8d8c8,0x3a3a46,{hair:0x6a3a1a});mk.g.position.set(-3.2,.6,-4);mk.g.rotation.y=-PI/2;bx(mk.g,.35,.12,.35,0xf4b8c8,.5,1.4,-.3);
    const fd=MAN(k,0x14141a,0x14141c,{hair:0x14100c});fd.g.position.set(14,0,3);fd.g.rotation.y=PI;bx(fd.g,.46,.2,.4,0x2a2a32,0,1.86,0);const sweat=[];for(let i=0;i<6;i++)sweat.push(SPH(k,.12,0x9ad8ff,0,0,0,0x2a6a9a,.9));
    k.sign('● ON AIR',-26,3,5,5,1,'#fff','#c8142a',32);k.sign('LIVE  대통령선거 후보 토론회',24,3,5,10,1,'#fff','#14224a',26);
    /* 방청석 : 가운데 통로 두고 파랑·빨강 응원 2열, 낮게 */
    const aud=[];for(let r=0;r<2;r++)for(let c=0;c<16;c++){const left=c<8;const m=MAN(k,left?0x3a6aff:0xff3a4a,0x2a2a34,{hair:[0x14100c,0x6a3a1a,0x2c3856][(r+c)%3],scale:.85});m.g.position.set(-25+c*3.3+(left?0:2),r*.5,13+r*2.2);m.g.rotation.y=PI;aud.push(m);if(c%3===0)bx(m.g,.9,.7,.05,left?0x3a6aff:0xff3a4a,.4,1.9,-.2)}
    k.ticks.push(T=>{bgd(T);timer(T);poll(T);fact(T);const sp=Math.floor(T*.15)%2;cands.forEach((m,i)=>{const on=sp===i;m.aR.rotation.x=on?-1.2+Math.sin(T*5)*.4:-.3;m.aR.rotation.z=on?.3:.1;m.aL.rotation.x=on?-.5+Math.sin(T*4)*.2:-.2;m.g.position.y=.6+(on?Math.abs(Math.sin(T*5))*.05:0)});
      aud.forEach((m,i)=>{const left=(i%16)<8;const on=left?sp===0:sp===1;m.aR.rotation.z=on?-2.4+Math.sin(T*6+i)*.4:-.4;m.g.position.y=Math.floor(i/16)*.5+(on?Math.abs(Math.sin(T*6+i))*.12:0)});cams.forEach((c,i)=>{c[0].rotation.y=PI+Math.sin(T*.4+i)*.12;c[1].visible=Math.floor(T*2+i)%4!==0});arm.rotation.y=Math.sin(T*.35)*.5;
      mk.aR.rotation.x=-1.3+Math.sin(T*8)*.3;fd.aR.rotation.x=-2.2+Math.sin(T*3)*.4;mod.aR.rotation.x=-.8+Math.sin(T*2)*.1;sweat.forEach((s,i)=>{const t=(T*.8+i/6)%1;const c=cands[(Math.floor(T*.15)+1)%2];s.position.set(c.g.position.x+.3+(i%2?.3:-.3),3.4-t*1.4,c.g.position.z+.4);s.visible=t<.9})});GFIN(k)});

  /* ================================================================ 정치인 · 광복절 경축식 에어쇼·의장대 (4-5) */
  W('pl_liberation_day',()=>{const k=init(GK('pl_liberation_day',100,64,34,0x8a8e98,0xc8e0f8,0x6a6e78,'stone',{pos:[16,13,32],look:[0,5,-12]},{hemi:1.05,sun:.95},0xc8e0f8,{x:16,y:0,z:20,yaw:PI*1.15}));OPEN(k,['#4a98e8','#9ccaf4','#f4f0dc']);FLOOR(k,340,260,0x9a9ea8);
    /* 광장 : 붉은 카펫 + 단상 + 거대 태극기 + 기둥 + 현수막 */
    k.B(14,.05,60,0xc8142a,0,.04,2,{ns:true});k.B(34,2.2,12,0x6a6e78,0,1.1,-18);k.B(34.4,.4,12.4,0xe8e4d8,0,2.3,-18);FLAG(k,0,15,-24,26,17.4);k.B(27,18,.6,0x6a6e78,0,15,-24.4,{ns:true});
    for(const x of[-18,18]){CYL(k,.5,.5,26,0xe8e4d8,x,13,-22);const f=FLAG(k,x+2.6,24,-22,5,3.4)}
    k.sign('광복 80주년 경축식',0,6.4,-11.8,22,1.8,'#fff','#c8142a',36);
    /* 의장대 : 흰 정복 3열 행진 + 총검 / 군악대 + 국빈 VIP 스탠드 */
    const gd=[];for(let r=0;r<3;r++)for(let c=0;c<10;c++){const m=MAN(k,0xf4f4f6,0x1a2a5a,{hair:0x14100c,scale:1});bx(m.g,.46,.2,.42,0xf4f4f6,0,1.86,0);bx(m.g,.06,1.9,.06,0x8a8e98,.45,1.2,-.1);m.g.position.set(-12+c*2.6,0,-2+r*2.6);m.g.rotation.y=PI;gd.push(m)}
    const band=[];for(let i=0;i<8;i++){const m=MAN(k,0xc8142a,0x1a2a5a,{hair:0x14100c});bx(m.g,.46,.24,.42,0xc8142a,0,1.86,0);bx(m.g,.9,.5,.5,0xe8c838,0,1.2,-.4);m.g.position.set(-26+i*2.2,0,6);m.g.rotation.y=PI;band.push(m)}
    for(let i=0;i<16;i++){const x=-14+(i%8)*4,z=-17+Math.floor(i/8)*2.4;if(i<8){const m=MAN(k,[0x1a2a5a,0x3a3a46,0x6a2a3a][i%3],0x14141c,{hair:[0x14100c,0x2c3856][i%2]});m.g.position.set(x,2.5,z);m.g.rotation.y=0;m.aR.rotation.z=0;band.push(m)}}
    const pres=MAN(k,0x14224a,0x14141c,{hair:0x8a8a8a,scale:1.15});pres.g.position.set(0,2.5,-14);pres.g.rotation.y=0;k.B(3.4,1.6,1.6,0x6a4a2a,0,3.3,-13);k.sign('대통령',0,3.2,-12.1,3.2,.7,'#fff','#14224a',28);
    /* 에어쇼 : 전투기 5기 + 태극 색연막 트레일(점) */
    const jets=[];for(let i=0;i<5;i++){const g=new THREE.Group();k.root.add(g);bx(g,3.2,.5,.8,0x6a6e78,0,0,0);bx(g,.8,.1,3.6,0x5a5e68,.3,0,0);bx(g,.8,.7,.1,0x5a5e68,-1.2,.5,0);G(k,.2,.2,.2,0xffa83a,-1.8,0,0);jets.push(g)}
    const trailN=36,trails=jets.map((g,i)=>{const pos=new Float32Array(trailN*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const col=[0xe8203a,0xf4f4f6,0x1a5ae8,0xf4f4f6,0xe8203a][i];const p=new THREE.Points(geo,new THREE.PointsMaterial({color:col,size:1.8,transparent:true,opacity:.8,depthWrite:false}));p.frustumCulled=false;k.root.add(p);return{pos,geo,hist:[]}});
    /* 군중 : 태극기 흔드는 시민들(인스턴스 몸통 + 머리) */
    const N=260,body=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.9,.34),new THREE.MeshLambertMaterial({color:0xffffff}),N),head=new THREE.InstancedMesh(new THREE.BoxGeometry(.34,.34,.34),new THREE.MeshLambertMaterial({color:0xeab88f}),N);body.frustumCulled=head.frustumCulled=false;k.root.add(body);k.root.add(head);const col=new THREE.Color(),d=new THREE.Object3D(),cp=[];
    for(let i=0;i<N;i++){const x=-32+(i%26)*2.5+(Math.random()-.5)*.8,z=12+Math.floor(i/26)*1.7;cp.push([x,z,Math.random()*6]);col.setHSL(Math.random()<.5?0:.58,.55,.5+Math.random()*.25);body.setColorAt(i,col);col.setHSL(.07,.4,.7);head.setColorAt(i,col)}
    const fl=[];for(let i=0;i<40;i++){const f=FLAG(k,0,0,0,.9,.6);fl.push(f)}
    /* 풍선 방출 + 불꽃 + 비둘기 */
    const bal=[];for(let i=0;i<30;i++)bal.push(SPH(k,.7,[0xe8203a,0xf4f4f6,0x1a5ae8][i%3],0,0,0,0x181010));for(let i=0;i<5;i++)FWK(k,-36+i*18,38,-40,[0xe8203a,0xf4f4f6,0x6a9aff,0xffd23f,0xe8203a][i],3.2,i*.6,9);
    const dove=[];for(let i=0;i<10;i++)dove.push(G(k,.5,.08,.2,0xf4f4f6,0,0,0));
    k.ticks.push(T=>{gd.forEach((m,i)=>{const mv=Math.floor(T*1.2)%2;m.lL.rotation.x=Math.sin(T*5)*.5;m.lR.rotation.x=-Math.sin(T*5)*.5;m.g.position.z=-2+Math.floor(i/10)*2.6+Math.sin(T*.5)*1.5});band.forEach((m,i)=>{m.aR.rotation.x=-1.2+Math.sin(T*6+i)*.3;m.aL.rotation.x=-1.0});pres.aR.rotation.x=-1.2+Math.sin(T*2)*.3;
      jets.forEach((g,i)=>{const t=(T*.12)%1,x=-70+t*140,y=24+i%2*1.5+Math.sin(T+i)*.3,z=-30+(i-2)*4;g.position.set(x,y,z+(i-2)*1.0*t);g.rotation.z=0;const tr=trails[i];tr.hist.unshift([g.position.x-2,g.position.y,g.position.z]);if(tr.hist.length>trailN)tr.hist.pop();for(let j=0;j<trailN;j++){const h=tr.hist[Math.min(j,tr.hist.length-1)];tr.pos[j*3]=h[0]-j*.9;tr.pos[j*3+1]=h[1];tr.pos[j*3+2]=h[2]}tr.geo.attributes.position.needsUpdate=true});
      for(let i=0;i<N;i++){const c=cp[i],j=Math.max(0,Math.sin(T*3+c[2]))*.18;d.position.set(c[0],.45+j,c[1]);d.updateMatrix();body.setMatrixAt(i,d.matrix);d.position.set(c[0],1.15+j,c[1]);d.updateMatrix();head.setMatrixAt(i,d.matrix)}body.instanceMatrix.needsUpdate=true;head.instanceMatrix.needsUpdate=true;
      fl.forEach((f,i)=>{const c=cp[(i*6)%N];f.position.set(c[0]+.4,2.2+Math.sin(T*6+i)*.35,c[1]);f.rotation.z=Math.sin(T*6+i)*.5});bal.forEach((b,i)=>{const t=(T*.07+i/30)%1;b.position.set(-30+i*2.1,2+t*28,-8+Math.sin(i*2)*5)});dove.forEach((d2,i)=>d2.position.set(-30+((T*3+i*7)%70),14+Math.sin(T+i)*3,-8-i))});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{pl_dongne_meeting:'경로당 윷놀이·떡 간담회',pl_campaign_truck:'로고송 유세차 율동',pl_debate_stage:'대선후보 TV 토론회',pl_liberation_day:'광복절 경축식 에어쇼'});
})();
