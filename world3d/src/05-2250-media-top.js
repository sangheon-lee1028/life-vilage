/* ===== 📺 미디어 직업 신박한 새 장면 6개 =====
 * 크리에이터 cr_blanket_fort(1-2) 이불 요새 방송실 · cr_domino_arena(3-4) 초대형 도미노 챌린지 · cr_africa_charity(5) 아프리카 우물 · 학교 기부
 * 기자 rp_stakeout(1) 비 오는 밤 차량 잠복 · rp_typhoon_live(3) 태풍 현장 생중계 · rp_giant_press(5) 창간 100주년 초대형 윤전기
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('media-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,o.skin||0xeab88f,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};if(o.scale)g.scale.setScalar(o.scale);return r};
  const FW=(k,x,y,z,col,per,ph,R)=>{const N=50,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  const RAIN=(k,cx,cz,w,d,h,n,slant)=>{const pos=new Float32Array(n*6),b=[];for(let i=0;i<n;i++)b.push([cx+(Math.random()-.5)*w,Math.random()*h,cz+(Math.random()-.5)*d,3+Math.random()*3]);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const l=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0xcfe0f4,transparent:true,opacity:.5}));l.frustumCulled=false;k.root.add(l);
    k.ticks.push(T=>{for(let i=0;i<n;i++){const q=b[i],y=((q[1]-T*q[3]*4)%h+h)%h;pos[i*6]=q[0]+(slant||0)*y*.1;pos[i*6+1]=y;pos[i*6+2]=q[2];pos[i*6+3]=q[0]+(slant||0)*y*.1-(.08+(slant||0)*.12);pos[i*6+4]=y+.7;pos[i*6+5]=q[2]}geo.attributes.position.needsUpdate=true})};
  const TXT=(k,text,x,y,z,w,h,fg,bg,ry,fs)=>k.sign(text,x,y,z,w,h,fg,bg,fs,ry);
  const ACACIA=(k,x,z,s)=>{s=s||1;k.B(.5*s,4*s,.5*s,0x6a4a2a,x,2*s,z,{ns:true});const c=k.M(new THREE.CylinderGeometry(3.4*s,2.4*s,.9*s,10),0x5a8a3a,x,4.4*s,z,0x0a1a0a);c.scale.y=1};

  /* ---------------------------------------------------------------- 크리에이터 · 이불 요새 방송실 (1-2) */
  W('cr_blanket_fort',()=>{const k=init(GK('cr_blanket_fort',26,20,7,0xc8a878,0xd8c8e8,0x8a6aa8,'wood',{pos:[7,6,14],look:[0,1.8,-2]},{hemi:.75,sun:.35},0xd8c8e8,{x:6,y:0,z:6,yaw:PI*1.2}));const zb=k.zb;
    /* 침대 + 이불을 걸쳐 만든 텐트 */
    k.B(7,.7,9,0x8a6a4a,-1,.35,-5);k.B(6.6,.4,8.6,0xf4eef8,-1,.9,-5,{ns:true});
    for(const [x,z] of[[-4,-9],[2,-9],[-4,-1],[2,-1]])k.B(.16,3.8,.16,0x8a6a4a,x,2.3,z,{ns:true});
    const tent=(ry,x)=>{const c=canvasPlane(7.2,9.6,90,120,(cx,w,h)=>{cx.fillStyle='#8a6ad8';cx.fillRect(0,0,w,h);for(let i=0;i<30;i++){cx.fillStyle=['#ffd23f','#ff9ad0','#9ad8ff'][i%3];cx.beginPath();cx.arc((i*37)%w,(i*53)%h,3,0,7);cx.fill()}},k.root,x,3.3,-5,0);c.rotation.set(-PI/2+.0,0,0);c.rotation.order='ZXY';c.rotation.z=ry;c.rotation.y=PI/2;return c};
    const t1=tent(.5,-3.2),t2=tent(-.5,1.2);t1.rotation.set(0,0,0);t2.rotation.set(0,0,0);
    for(const [x,s] of[[-3.2,-1],[1.2,1]]){const m=new THREE.Mesh(new THREE.BoxGeometry(.12,9.6,7.2),new THREE.MeshLambertMaterial({color:0x8a6ad8}));m.position.set(x,3.2,-5);m.rotation.z=s*.55;m.rotation.order='ZXY';t1.visible=false;t2.visible=false;m.rotation.z=-s*.5;k.root.add(m);m.scale.set(1,.0001,1);m.visible=false;
      const sl=new THREE.Mesh(new THREE.BoxGeometry(2.6,.12,9),new THREE.MeshLambertMaterial({color:s<0?0x8a6ad8:0x6aa0e8}));sl.position.set(-1+s*1.45,3.4,-5);sl.rotation.z=-s*.7;k.root.add(sl)}
    /* 텐트 안 : 요정 전구 · 링라이트 · 폰 삼각대 · 크리에이터 */
    for(let i=0;i<16;i++)SPH(k,.1,[0xffd88a,0xff9ad0,0x9ad8ff][i%3],-3.3+i*.42,2.9+Math.sin(i*.8)*.2,-.4,0xffb040);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.07,8,24),new THREE.MeshBasicMaterial({color:0xfff4e0}));ring.position.set(-1,2.1,-2.2);k.root.add(ring);k.B(.08,1.5,.08,0x2a2a32,-1,1.4,-2.2,{ns:true});k.B(.4,.7,.06,0x14141a,-1,2.1,-2.3,{ns:true});
    addNpc(k.o,-1,-3.5,0,{pose:'sit',y:.95,age:15,male:false,outfit:GKOUT(0xff9ad0,0x3a3a56,{})});k.B(1.2,.7,.8,0xe8e8f0,-2.6,1.3,-3.5,{ns:true});G(k,.9,.5,.04,0x6ad0ff,-2.6,1.7,-3.9);
    for(let i=0;i<4;i++)k.B(.5,.4,.4,[0xe8803a,0xf4f0e8,0xc8283a,0x3a9ac8][i],.4+i*.2,1.3+Math.floor(i/2)*.0,-3.8+i*.3,{ns:true});
    /* 구독자 카운터 + 떠오르는 채팅 말풍선 */
    const cv=document.createElement('canvas');cv.width=240;cv.height=90;const cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);const cnt=new THREE.Mesh(new THREE.PlaneGeometry(4.4,1.6),new THREE.MeshBasicMaterial({map:tex}));cnt.position.set(6,5,zb+.3);k.root.add(cnt);const drw=n=>{cx.fillStyle='#14141a';cx.fillRect(0,0,240,90);cx.fillStyle='#ff4a4a';cx.font='bold 22px sans-serif';cx.fillText('● LIVE  시청자 3명',12,32);cx.fillStyle='#ffd23f';cx.font='bold 34px sans-serif';cx.fillText('구독자 '+n+'명',12,74);tex.needsUpdate=true};drw(87);
    const msg=['ㅋㅋㅋ','첫 시청자!','구독 눌렀어요','오늘도 파이팅','목소리 좋다','엄마 오심ㅋㅋ'];const bub=msg.map((t,i)=>TXT(k,t,0,0,0,1.8,.6,'#2a2a38','#fffbe8',0,26));
    /* 방문 틈으로 엄마 + 말풍선 */
    k.B(.2,5,3,0x6a4a2a,12.8,2.5,4);G(k,.05,4.6,1.2,0xfff4d8,12.7,2.4,4);k.npc(11.5,4,-PI/2,'preach',false,45,GKOUT(0xe8d8c8,0x6a5a7a,{}));TXT(k,'밥 먹어~ 방송 그만!',10.2,3.4,4,3.6,.7,'#c8283a','#fffbe8',-PI/2*0,24);
    /* 방 꾸미기 : 포스터 · 인형 · 책상 PC */
    for(let i=0;i<3;i++)canvasPlane(1.6,2.2,60,80,(c,w,h)=>{c.fillStyle=['#ff9ad0','#9ad8ff','#ffd23f'][i];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 16px sans-serif';c.textAlign='center';c.fillText('STAR',w/2,40)},k.root,-9+i*2.2,3.6,zb+.2,0);
    k.desk(-9,5,3,1.2,0x7a5a3a,0x6ad0ff);for(let i=0;i<5;i++)SPH(k,.35,[0xffd23f,0xff9ad0,0x9ad8ff,0xf4f4f6,0xc89aff][i],-10+i*.5,.35,8.5,0x201020);
    k.lamp(0,6,0,0xffe8d0,.8,18);const catb=bx(k.root,.9,.5,.5,0xe8a86a,8,.5,-2);
    k.ticks.push(T=>{ring.material.color.setHex(Math.floor(T*2)%2?0xfff4e0:0xffe8f8);bub.forEach((b,i)=>{const t=((T*.18+i/6)%1);b.position.set(-3+i*1.2+Math.sin(T+i)*.3,2.2+t*3.6,-.2);b.material.opacity=1;b.visible=t<.92});const n=87+Math.floor(T*.7)%40;if(n!==k._n){k._n=n;drw(n)}catb.position.y=.5+Math.abs(Math.sin(T*2))*.03});GFIN(k)});

  /* ---------------------------------------------------------------- 크리에이터 · 초대형 도미노 챌린지 (3-4) */
  W('cr_domino_arena',()=>{const k=init(GK('cr_domino_arena',70,50,22,0xc8a068,0x1a1c2a,0x0a0a12,'wood',{pos:[14,12,26],look:[0,1,-6]},{hemi:.7,sun:.4},0x14162a,{x:20,y:0,z:14,yaw:PI*1.2}));
    /* 도미노 : 뱀처럼 휘감는 길을 무지개 색으로 (인스턴스) */
    const rows=14,per=44,N=rows*per,im=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,1.1,.6),new THREE.MeshLambertMaterial({color:0xffffff}),N);im.frustumCulled=false;const col=new THREE.Color(),d=new THREE.Object3D(),P=[];
    for(let r=0;r<rows;r++)for(let c=0;c<per;c++){const i=r*per+c,fw=r%2===0;const x=(fw?c:per-1-c)*.62-13.6,z=-16+r*1.5;P.push([x,z,fw?1:-1]);col.setHSL(i/N,.85,.55);im.setColorAt(i,col)}k.root.add(im);
    const fallAt=(T,i)=>{const t=(T*22)%(N+90)-i;return Math.max(0,Math.min(1.45,t*.12))};
    const upd=T=>{for(let i=0;i<N;i++){const p=P[i],a=fallAt(T,i);d.position.set(p[0]+Math.sin(a)*.55*p[2],.55*Math.cos(a)+.04,p[1]);d.rotation.set(0,0,-a*p[2]);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true};upd(0);
    /* 커다란 시계 · 구호 · 드론 · 관객석 */
    k.B(14,5,.6,0x0a0a12,0,12,-24);const clk=canvasPlane(13.4,4.4,268,88,()=>{},k.root,0,12,-23.6,0);const cc=clk.material.map.image.getContext('2d');const dr=T=>{cc.fillStyle='#0a0a12';cc.fillRect(0,0,268,88);cc.fillStyle='#ffd23f';cc.font='bold 28px sans-serif';cc.textAlign='center';cc.fillText('도미노 100,000개 챌린지',134,32);cc.fillStyle='#ff4a4a';cc.font='bold 38px monospace';const s=Math.floor(T)+4000;cc.fillText('D+'+String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),134,74);clk.material.map.needsUpdate=true};dr(0);
    const dr1=[];for(let i=0;i<4;i++){const g=new THREE.Group();k.root.add(g);bx(g,.8,.2,.8,0x2a2a32,0,0,0);bx(g,1.6,.04,.1,0x14141a,0,.12,0);bx(g,.1,.04,1.6,0x14141a,0,.12,0);bx(g,.3,.3,.3,0xff4a4a,0,-.2,.3);dr1.push(g)}
    /* 창작자 + 스태프 + 구독자 방청객 */
    const hero=MAN(k,0xffd23f,0x2a3a6a,{hair:0xd8a8c8});hero.g.position.set(-15.5,0,-17);hero.g.rotation.y=PI/2;const cam=new THREE.Group();cam.position.set(-17,0,-14);k.root.add(cam);bx(cam,.5,.5,.8,0x14141a,0,1.5,0);bx(cam,.1,1.5,.1,0x2a2a32,0,.75,0);
    for(let i=0;i<8;i++)addNpc(k.o,-24+i*1.6,-20+(i%2)*1.6,PI*.7,{pose:i%3===0?'wave':'idle',age:20+i,male:i%2===0,outfit:GKOUT([0xff9ad0,0x9ad8ff,0xf4d23a,0xc89aff][i%4],0x2a2a38,{})});
    const crowd=[];for(let r=0;r<4;r++)for(let c=0;c<22;c++)crowd.push({x:-12+c*1.2,y:r*.4,z:14+r*1.2,yaw:PI,top:[0xff6aa8,0xf4f4f6,0xc86aff,0x6ac8ff,0xffd23f][(c+r)%5],bottom:0x2a2a38});PEOPLE(k,crowd,{anim:'cheer'});k.B(28,.5,5,0x3a3a46,0,.15,16.6,{ns:true});
    /* 손에 든 '마지막 한 개' 포디움 */
    k.B(1.6,1.2,1.6,0xe8e8f0,-18,.6,-16);k.sign('LAST  ONE',-18,2.4,-15.2,3,.6,'#ffd23f','#14141a',30);
    const sp=[];for(const [x,z,c] of[[-16,-6,0xff9ad0],[16,-6,0x9ac8ff],[0,-14,0xffe8a0]]){const b=GBEAM(k,x,12,z,c,20,2.4);b.material.opacity=.15;sp.push(b)}
    GCONF(k,{x:0,y:0,z:-4,w:36,h:16,d:30,n:140,pal:[0xff4a6a,0xffd23f,0x4ac8ff,0x6aff8a]});
    k.ticks.push(T=>{upd(T);dr(T);dr1.forEach((g,i)=>{g.position.set(-14+((T*(2+i*.4)+i*9)%30),9+Math.sin(T+i)*.8,-12+i*5);g.rotation.y=T});hero.aR.rotation.z=-2.4+Math.sin(T*3)*.3;hero.aL.rotation.z=.2;sp.forEach((b,i)=>b.rotation.z=Math.sin(T+i)*.4)});GFIN(k)});

  /* ---------------------------------------------------------------- 크리에이터 · 🌍 아프리카 우물 · 학교 기부 (5) */
  W('cr_africa_charity',()=>{const k=init(GK('cr_africa_charity',110,80,44,0xd8a868,0xf0c898,0x8a5a2a,'sand',{pos:[16,10,38],look:[0,4,-12]},{hemi:1,sun:.9},0xf0c898,{x:0,y:0,z:18,yaw:PI}));OPEN(k,['#2a5ab8','#e8885a','#ffd898']);FLOOR(k,300,240,0xd8a060);
    /* 저무는 큰 해 + 킬리만자로 같은 설산 */
    SPH(k,9,0xffe0a0,-18,12,-90,0xff9a40);k.M(new THREE.ConeGeometry(30,34,6),0x8a6a5a,40,15,-90,0x2a1a0a);k.M(new THREE.ConeGeometry(12,10,6),0xf4f4f8,40,32,-90,0xc8c8d0);
    for(let i=0;i<10;i++)ACACIA(k,-50+i*11,-40-((i*7)%20),1+(i%3)*.4);for(let i=0;i<3;i++){k.B(2,9,2,0x8a6a4a,-34+i*30,4.5,-24,{ns:true});k.M(new THREE.SphereGeometry(5,8,6),0x4a7a3a,-34+i*30,10,-24,0x0a1a0a)}
    /* 마을 흙집 (짚 지붕) */
    for(let i=0;i<7;i++){const x=-44+i*5,z=-20-(i%2)*6;k.M(new THREE.CylinderGeometry(2.2,2.2,2.6,12),0xb88a5a,x,1.3,z,0x1a0e04);k.M(new THREE.ConeGeometry(3,2.4,12),0xc8a850,x,3.8,z,0x2a1a04)}
    /* 새로 지은 학교 : 흰 벽 · 무지개색 문 · 지붕 태양광판 */
    k.B(22,6,8,0xf4f0e8,22,3,-16);k.B(24,.6,10,0x6a8aca,22,6.3,-16);for(let i=0;i<6;i++){k.B(2.4,3.4,.2,[0xe8403a,0xf4d23a,0x3a9ae8,0x3aa86a,0xe8803a,0x8a3ac8][i],12.5+i*3.5,1.7,-11.9,{ns:true})}
    for(let i=0;i<8;i++){const s=k.B(2.2,.1,1.4,0x1a2a5a,12+i*2.6,6.9,-16,{ns:true});s.rotation.x=-.4}k.sign('희망 학교  ·  구독자 1000만 기부 프로젝트',22,8.4,-11.8,22,1.8,'#fff','#2a6ac8',34);
    /* 우물 : 새 펌프에서 솟는 맑은 물 + 물동이 줄 */
    k.M(new THREE.CylinderGeometry(2,2.2,1.2,14),0x8a8a92,-4,.6,-6,0x101018);k.B(.5,4,.5,0x4a4a52,-4,2.6,-6);k.B(2.4,.4,.4,0x4a4a52,-3,4.6,-6);const water=[];for(let i=0;i<40;i++)water.push(SPH(k,.18,0x6ac8ff,0,0,0,0x2a7aba,.85));k.M(new THREE.CircleGeometry(2.4,14),0x3a9ae8,-4,1.22,-6,0x0a3a6a).rotation.x=-PI/2;
    k.sign('💧 깨끗한 물',-4,6,-6,6,1.2,'#fff','#2a8ae8',34);
    /* 아이들 : 환호 + 물동이 + 학용품 상자 */
    const kids=[];for(let i=0;i<10;i++){const m=MAN(k,[0xe8403a,0xf4d23a,0x3a9ae8,0x3aa86a,0xe8803a][i%5],[0xf4f4f6,0x3a4a6a][i%2],{skin:[0x6a4a32,0x5a3a26,0x7a5a3a][i%3],hair:0x14100c,scale:.62});m.g.position.set(-14+i*2.1,0,6+(i%3)*2);m.g.rotation.y=PI*(i%2?.9:1.1);kids.push(m)}
    for(let i=0;i<5;i++){const m=MAN(k,[0xf4d23a,0xe8403a,0x3a9ae8][i%3],0x3a4a6a,{skin:0x6a4a32,hair:0x14100c,scale:.7});m.g.position.set(-12+i*1.5,0,-2);m.g.rotation.y=PI*.5;const b=bx(m.g,.5,.5,.5,0xb88a5a,0,2.4,0);kids.push(m)}
    for(let i=0;i<8;i++)k.B(1.4,1,1,[0xf4f0e8,0xe8c898,0x8aa0d8][i%3],6+(i%4)*1.5,.5+Math.floor(i/4)*1,8,{ns:true});k.sign('쌀 · 책 · 의약품',9,3,8,6,1,'#fff','#c8283a',30);
    /* 크리에이터 + 촬영팀 + 현지 어른들 */
    const hero=MAN(k,0xf4f4f6,0x2a3a6a,{hair:0xff9ad0});hero.g.position.set(2,0,10);hero.g.rotation.y=PI*.9;const dr=new THREE.Group();k.root.add(dr);bx(dr,.8,.2,.8,0x2a2a32,0,0,0);bx(dr,1.6,.04,.1,0x14141a,0,.12,0);bx(dr,.1,.04,1.6,0x14141a,0,.12,0);
    k.npc(0,13,PI,'idle',true,28,GKOUT(0x2a2a38,0x3a3a46,{}));k.B(.5,.5,.8,0x14141a,0,1.7,13.8,{ns:true});for(let i=0;i<4;i++)addNpc(k.o,-22+i*2,0,PI*.6,{pose:'wave',age:30+i*8,male:i%2===0,outfit:GKOUT([0xe8403a,0xf4d23a,0x3aa86a,0x8a3ac8][i],0x6a4a2a,{skirt:i%2===1})});
    /* 기린 · 새 · 하트 */
    const gi=[];for(let i=0;i<3;i++){const g=new THREE.Group();k.root.add(g);bx(g,2,1.6,.9,0xd8a838,0,2.6,0);bx(g,.5,2.6,.5,0xd8a838,.9,3.9,0);bx(g,.8,.5,.5,0xd8a838,1.2,5.4,0);for(const x of[-.7,.7])for(const z of[-.3,.3])bx(g,.2,2,.2,0xb88a28,x,1,z);gi.push(g)}
    const heart=[];for(let i=0;i<20;i++)heart.push(SPH(k,.35,0xff4a6a,0,0,0,0xaa1030,.9));const bird=[];for(let i=0;i<8;i++)bird.push(G(k,.5,.08,.2,0x14141a,0,0,0));
    for(let i=0;i<4;i++)FW(k,-30+i*20,30,-50,[0xffd23f,0xff6a6a,0x6ac8ff,0xffffff][i],3.4,i*.7,9);
    k.ticks.push(T=>{water.forEach((w,i)=>{const t=(T*1.1+i/40)%1,a=i*2.399;const r=Math.sin(t*PI)*2.6*(t<.5?t*2:1)*0+t*2.8;w.position.set(-3+Math.cos(a)*r*.35+Math.cos(a)*t*.6,5.4+Math.sin(t*PI)*4-(t>.5?(t-.5)*3:0),-6+Math.sin(a)*r*.35);w.position.x=-4+Math.cos(a)*t*3;w.position.z=-6+Math.sin(a)*t*3;w.position.y=4.6+Math.sin(t*PI)*5*(1-t*.3)-t*3.4;w.material.opacity=.85*(1-t*.4)});
      kids.forEach((m,i)=>{if(i<10){m.g.position.y=Math.max(0,Math.sin(T*5+i))*.4;m.aL.rotation.z=2.6;m.aR.rotation.z=-2.6}else{const s=Math.sin(T*4+i);m.lL.rotation.x=s*.4;m.lR.rotation.x=-s*.4}});
      hero.aR.rotation.z=-2.2+Math.sin(T*3)*.4;hero.aL.rotation.z=.2;dr.position.set(2+Math.sin(T*.5)*4,8+Math.sin(T)*.6,10+Math.cos(T*.5)*3);dr.rotation.y=T;gi.forEach((g,i)=>{g.position.set(-30+((T*.4+i*12)%80),0,-46-i*3)});
      heart.forEach((h,i)=>{const t=(T*.25+i/20)%1;h.position.set(-8+Math.sin(i*3.1)*14,2+t*14,6+Math.cos(i*2.3)*6);h.material.opacity=.9*(1-t)});bird.forEach((b,i)=>b.position.set(-50+((T*4+i*14)%110),20+Math.sin(T+i)*3,-30-i*3))});GFIN(k)});

  /* ---------------------------------------------------------------- 기자 · 비 오는 밤 차량 잠복 취재 (1) */
  W('rp_stakeout',()=>{const k=init(GK('rp_stakeout',54,40,22,0x2a2e36,0x0a1020,0x14182a,'asphalt',{pos:[10,7,22],look:[0,3.5,-8]},{hemi:.4,sun:.12},0x0a1020,{x:-6,y:0,z:8,yaw:PI*.9}));OPEN(k,['#04060e','#0c1430','#1a2448']);FLOOR(k,160,120,0x22262e);
    /* 길 + 보도 + 가로등 + 편의점 */
    k.B(60,.04,12,0x2a2e36,0,.02,4,{ns:true});k.B(60,.04,.3,0xe8d84a,0,.04,4,{ns:true});k.B(60,.3,5,0x4a4e56,0,.15,-4);for(const x of[-18,0,18]){k.B(.3,7,.3,0x4a4e56,x,3.5,-2,{ns:true});k.B(1.6,.2,.5,0x4a4e56,x+.6,7,-2,{ns:true});G(k,1.2,.2,.6,0xffe8a0,x+1.2,6.9,-2);const b=GBEAM(k,x+1.2,3.5,-2,0xffe8a0,7,2.2);b.material.opacity=.1}
    k.B(8,4,6,0x3a4a6a,-22,2,-10);G(k,7,1.2,.1,0x6aff8a,-22,4.6,-6.9);k.sign('24시 편의점',-22,3.4,-6.9,6,1,'#fff','#2a8a4a',28);
    /* 목표 건물 : 불 켜진 창들 + 한 창의 실루엣 */
    k.B(18,26,10,0x2a3044,10,13,-14);for(let r=0;r<8;r++)for(let c=0;c<5;c++){if((r*5+c)%3!==0)G(k,2,1.5,.1,[0xffe8a0,0xa8d8ff,0x6a7a8a][(r+c)%3],4.4+c*3,3+r*3,-8.95);}
    const win=G(k,2.6,2.2,.1,0xffd070,10,12,-8.9);const sil=bx(k.root,.5,1.6,.1,0x14141a,10,12,-8.8);const sil2=bx(k.root,.5,1.5,.1,0x14141a,11,11.9,-8.8);
    /* 잠복 차량 : 문을 연 승합차 + 안쪽 기자와 장비 */
    const van=new THREE.Group();van.position.set(-6,0,6);k.root.add(van);bx(van,5,2.2,2.4,0x3a3e48,0,1.5,0);bx(van,1.8,1.2,2.2,0x8aa0c8,2.2,1.9,0);for(const x of[-1.6,1.6])for(const z of[-1.2,1.2])bx(van,.8,.8,.3,0x14141a,x,.4,z);G(k,.4,.4,.1,0xffe8a0,2.6,1.1,1.25);G(k,.4,.4,.1,0xffe8a0,2.6,1.1,-1.25);
    const rep=addNpc(k.o,-6.5,6.3,PI*.2,{job:'기자',pose:'sit',y:.7,age:29,male:true,outfit:GKOUT(0x3a4a2a,0x2a2a32,{jacket:0x3a4a2a,cap:0x14141a})});
    k.B(.1,1.2,.1,0x2a2a32,-4,.9,7.8,{ns:true});const lens=bx(k.root,.5,.5,1.8,0x14141a,-4,1.7,7.2);lens.rotation.y=-.5;const bm=GBEAM(k,2,2,0,0xff3030,12,.08);bm.material.opacity=.35;bm.rotation.z=PI/2;
    k.B(.5,.5,.5,0xf4f0e8,-7.4,.9,6.2,{ns:true});const steam=[];for(let i=0;i<8;i++)steam.push(SPH(k,.16,0xffffff,0,0,0,0xcccccc,.4));k.B(.8,.6,.6,0xe8803a,-7,.4,5.4,{ns:true});
    /* 수상한 인물 · 고양이 */
    const sus=MAN(k,0x14141a,0x14141a,{hair:0x14141a});bx(sus.g,.7,.14,.5,0x2a2a32,0,1.85,0);const cat=bx(k.root,.8,.5,.4,0xe8a86a,14,.5,-3);
    TXT(k,'잠복 D+3 · 오늘은 나온다',-12,8,-9,9,.9,'#ffd23f','#14141a',0,30);
    RAIN(k,0,0,70,50,24,900,0);const lg=k.lamp(10,16,-10,0xcfe0ff,0,200);const fl=G(k,5,5,.1,0xffffff,-2,3,8);fl.visible=false;
    k.ticks.push(T=>{const t=(T*.06)%1;sus.g.position.set(-24+t*60,.3,-1.2);sus.g.rotation.y=PI/2;const s=Math.sin(T*5);sus.lL.rotation.x=s*.5;sus.lR.rotation.x=-s*.5;cat.position.x=14-((T*.3)%40)+4;cat.position.y=.5+Math.abs(Math.sin(T*6))*.1;
      sil.position.x=10+Math.sin(T*.7)*.7;sil2.position.x=11-Math.sin(T*.5)*.6;win.material.color.setHex(Math.floor(T*.3)%5===4?0x6a4a2a:0xffd070);steam.forEach((p,i)=>{const q=(T*.4+i/8)%1;p.position.set(-7.4+Math.sin(q*6+i)*.1,1.2+q*1.6,6.2);p.material.opacity=.4*(1-q)});fl.visible=(T%4)>3.85;lg.intensity=Math.sin(T*.6)>.97?3:0});GFIN(k)});

  /* ---------------------------------------------------------------- 기자 · 태풍 현장 생중계 (3) */
  W('rp_typhoon_live',()=>{const k=init(GK('rp_typhoon_live',70,50,24,0x4a5a66,0x3a4658,0x2a3240,'concrete',{pos:[12,6,24],look:[0,3,-8]},{hemi:.55,sun:.2},0x3a4658,{x:0,y:0,z:10,yaw:PI}));OPEN(k,['#1a2230','#3a4658','#6a7a8a']);FLOOR(k,200,140,0x4a5258);
    /* 방파제 + 거대한 파도 */
    k.B(70,2.2,3,0x8a8e96,0,1.1,-4);k.B(70,.3,3.4,0xb8bcc4,0,2.3,-4);const wv=[];for(let i=0;i<9;i++){const w=k.M(new THREE.CylinderGeometry(3,3.6,6,12),0x2a6a9a,-34+i*8.5,-1,-14-(i%3)*3,0x0a2a4a,.92);w.scale.set(1.6,1,1);wv.push(w)}
    const sea=k.M(new THREE.PlaneGeometry(260,120),0x1a4a78,0,.1,-50,0x061c30);sea.rotation.x=-PI/2;const spl=[];for(let i=0;i<60;i++)spl.push(SPH(k,.35,0xe8f4ff,0,0,0,0x6a8aaa,.8));
    /* 휘어진 가로등 · 간판 · 날아가는 쓰레기통 · 우산 */
    const lp=new THREE.Group();lp.position.set(-18,0,6);k.root.add(lp);bx(lp,.3,8,.3,0x4a4e56,0,4,0);bx(lp,2,.2,.3,0x4a4e56,1,8,0);const pal=bx(k.root,1.2,.9,.1,0xe8403a,14,.45,-1);
    const um=new THREE.Group();k.root.add(um);const dm=new THREE.Mesh(new THREE.ConeGeometry(.9,.6,10),new THREE.MeshLambertMaterial({color:0xe8403a}));um.add(dm);bx(um,.05,1.4,.05,0x2a2a32,0,-.6,0);const bin=bx(k.root,.7,1,.7,0x3a8a4a,0,1,0);
    /* 기자 : 노란 우비 · 마이크 · 바람에 기울어짐 · 카메라맨 · 중계차 */
    const rep=MAN(k,0xf4d23a,0x2a2a38,{hair:0x2b1d14});rep.g.position.set(0,0,4);bx(rep.g,.3,.1,.1,0x14141a,.5,1.3,.3);const mic=bx(rep.g,.12,.5,.12,0x2a2a32,.3,1.55,.35);const cm=MAN(k,0x2a3a5a,0x14141a,{hair:0x151517});cm.g.position.set(4,0,6.5);cm.g.rotation.y=PI*1.1;bx(cm.g,.7,.5,1.2,0x14141a,0,1.7,.6);bx(cm.g,.9,.6,1.4,0xf4d23a,0,1.9,.6);
    const van=new THREE.Group();van.position.set(-14,0,6);k.root.add(van);bx(van,5.4,2.6,2.6,0xf4f4f8,0,1.7,0);bx(van,5.4,.5,2.62,0xe8403a,0,1,0);const dish=new THREE.Mesh(new THREE.CylinderGeometry(1.4,.2,.6,16),new THREE.MeshLambertMaterial({color:0xcfd4dc}));dish.position.set(0,4.2,0);dish.rotation.x=.9;van.add(dish);bx(van,.15,1.4,.15,0x6a6e76,0,3.2,0);
    /* 화면 오버레이 : LIVE · 태풍 특보 */
    TXT(k,'● LIVE  제 ○호 태풍 현장 연결',0,15,-2,18,1.3,'#fff','#c8283a',0,42);TXT(k,'강풍 · 폭우 · 해일 주의',0,13.4,-2,12,.9,'#ffd23f','#14161c',0,32);
    RAIN(k,0,0,80,50,26,1100,3);const lg=k.lamp(0,22,-10,0xcfe0ff,0,240);
    k.ticks.push(T=>{wv.forEach((w,i)=>{const s=Math.sin(T*1.1+i*.9);w.position.y=-1+Math.max(0,s)*4;w.position.z=-14-(i%3)*3+Math.max(0,s)*5});spl.forEach((p,i)=>{const t=(T*1.2+i/60)%1,ix=i%9;p.position.set(-34+ix*8.5+Math.sin(i)*3,2+Math.sin(t*PI)*7,-6-t*3);p.material.opacity=.8*(1-t)});
      const g=Math.sin(T*1.3)*.5+.5;rep.g.rotation.z=-.22-g*.15;rep.g.rotation.y=Math.sin(T*.7)*.1;rep.g.position.x=Math.sin(T*1.3)*.5;rep.aR.rotation.x=-1.3;rep.aL.rotation.z=.9+Math.sin(T*6)*.2;lp.rotation.z=-.15-g*.1;pal.rotation.z=Math.sin(T*3)*.3;
      um.position.set(-30+((T*5)%80),5+Math.sin(T*2)*2,2+Math.sin(T)*3);um.rotation.z=T*3;bin.position.set(40-((T*6)%90),1+Math.abs(Math.sin(T*4))*1.5,-2);bin.rotation.z=T*5;dish.rotation.y=T;lg.intensity=(Math.sin(T*.9)>.96||Math.sin(T*2.3+1)>.985)?3.5:0;cm.g.rotation.z=.08+g*.05});GFIN(k)});

  /* ---------------------------------------------------------------- 기자 · 창간 100주년 초대형 윤전기 (5) */
  W('rp_giant_press',()=>{const k=init(GK('rp_giant_press',110,70,34,0x5a5e66,0x2a2e38,0x14161c,'concrete',{pos:[16,11,34],look:[0,5,-10]},{hemi:.8,sun:.4},0x14161c,{x:0,y:0,z:18,yaw:PI}));
    /* 거대 윤전기 : 줄지은 색 인쇄 탑 + 종이 롤 + 흐르는 종이 */
    const cols=[0x2a8ad8,0xe8403a,0xf4d23a,0x14141a];for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-24+i*10,z=-20+r*0;k.B(8,12,6,0x3a3e48,x,6,z-r*0);k.B(7.4,2,6.2,cols[i],x,12,z);for(let j=0;j<3;j++)k.M(new THREE.CylinderGeometry(1.4,1.4,6.4,16),0xcfd4dc,x,3+j*3,z,0x101014).rotation.z=PI/2*0;}
    const rolls=[];for(let i=0;i<8;i++){const c=k.M(new THREE.CylinderGeometry(1.6,1.6,3,18),0xf4f0e8,-30+i*4.6,1.6,-6,0x101010);c.rotation.z=PI/2;c.rotation.x=0;rolls.push(c)}
    /* 컨베이어 + 쏟아지는 신문 (인스턴스) */
    k.B(70,.8,4,0x2a2e36,0,.4,2);k.B(70,.1,3.4,0x14141a,0,.85,2,{ns:true});const NP=60,im=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.12,.65),new THREE.MeshLambertMaterial({color:0xf4f0e0}),NP);im.frustumCulled=false;k.root.add(im);const d=new THREE.Object3D();
    const heads=['창간 100주년','역사를 기록하다','100년의 진실'];canvasPlane(14,3,280,60,(c,w,h)=>{c.fillStyle='#f4f0e0';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font='bold 30px serif';c.textAlign='center';c.fillText('創刊 100周年 特別號',w/2,28);c.font='bold 18px sans-serif';c.fillText('첫 윤전기 가동 · 100년의 기록',w/2,50)},k.root,0,4.6,-20.5,0);
    /* 시작 버튼 포디움 + 대표 + 귀빈 + 인쇄공 */
    k.B(3,1.1,1.6,0xe8e8f0,-6,.55,12);G(k,.7,.3,.7,0x2aff6a,-6,1.25,12);k.B(16,.1,6,0xc8142a,0,.05,10,{ns:true});k.npc(-6,13,0,'preach',true,56,GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:0xc8142a}));
    for(let i=0;i<8;i++)addNpc(k.o,-14+i*2.4,9+(i%2)*2,PI,{pose:i%3===0?'wave':'idle',age:30+i*4,male:i%2===0,outfit:GKOUT(0x2a2a3a,0x14141a,{jacket:0x2a2a3a,tie:0xc8142a})});
    for(let i=0;i<10;i++)addNpc(k.o,-30+i*4,-1+(i%2)*.0,0,{pose:'idle',age:26+i*3,male:true,outfit:GKOUT(0x5a6a8a,0x2a3040,{jacket:0xe8803a})});
    /* 천장 크레인 · 조명 · 풍선 · 신문 꽃가루 */
    const cr=new THREE.Group();cr.position.set(0,17,-8);k.root.add(cr);bx(cr,70,.6,.6,0x6a6e76,0,0,0);const hk=bx(cr,1.4,1.4,1.4,0xf4d23a,0,-1.2,0);for(let i=0;i<6;i++){G(k,1.4,.2,1.4,0xfff4d8,-24+i*9.6,16.8,-8);const b=GBEAM(k,-24+i*9.6,12,-8,0xfff4d8,10,1.8);b.material.opacity=.1}
    GCONF(k,{x:0,y:0,z:-4,w:70,h:30,d:50,n:420,pal:[0xf4f0e0,0xe8e4d4,0x14141a,0xc8142a]});for(let i=0;i<14;i++)SPH(k,.9,[0xc8142a,0xf4f4f6,0x1a2a4a][i%3],-26+i*4.2,14+(i%3)*1.6,-12,0x181010);
    for(let i=0;i<4;i++)FW(k,-30+i*20,28,-30,[0xffd23f,0xff4a4a,0xffffff,0x6ac8ff][i],3.4,i*.6,8);
    k.ticks.push(T=>{rolls.forEach((r,i)=>r.rotation.x=T*3);for(let i=0;i<NP;i++){const t=((T*.12+i/NP)%1);d.position.set(-34+t*68,1.0,2+Math.sin(i*5)*.5);d.rotation.set(0,Math.sin(i)*.2,0);d.updateMatrix();im.setMatrixAt(i,d.matrix);}im.instanceMatrix.needsUpdate=true;cr.position.x=Math.sin(T*.2)*18;hk.position.y=-1.2+Math.sin(T*.8)*.6});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{cr_blanket_fort:'이불 요새 방송실',cr_domino_arena:'초대형 도미노 챌린지',cr_africa_charity:'아프리카 우물·학교 기부',rp_stakeout:'비 오는 밤 차량 잠복',rp_typhoon_live:'태풍 현장 생중계',rp_giant_press:'창간 100주년 윤전기'});
})();
