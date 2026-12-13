/* ===== 💻⚙️ 개발자·엔지니어 새 장면 8개 (고퀄 버전) =====
 * 개발자(소프트웨어) dv_hackathon(1) 24시간 해커톤 · dv_bug_zoo(2-3) 국립 버그 박물관 · dv_commit_garden(3-4) 커밋 잔디밭
 * 엔지니어(하드웨어·구조) en_wind_tunnel(1) 풍동 실험 · en_bridge_contest(1-2) 막대 다리 대회 · en_crash_test(2) 충돌 시험장 · en_turbine_hall(3) 수력 터빈홀 · en_shake_table(3-4) 초고층 내진 진동대 실험
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const CYL=(k,r1,r2,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('devengi-top scene '+name,e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const TILE=(k,w,d,c1,c2,n,x,y,z)=>{const p=canvasPlane(w,d,256,Math.round(256*d/w),(c,cw,ch)=>{const s=cw/n;for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(ch/s);j++){c.fillStyle=(i+j)%2?c1:c2;c.fillRect(i*s,j*s,s+1,s+1)}},k.root,x||0,y||.03,z||0,0);p.rotation.x=-PI/2;return p};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,o.skin||0xeab88f,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};if(o.scale)g.scale.setScalar(o.scale);return r};
  const HELM=(m,c)=>{bx(m.g,.46,.2,.42,c||0xf4d23a,0,1.86,0)};
  const VEST=(m,c)=>{bx(m.g,.54,.5,.34,c||0xff8a2a,0,1.05,0);bx(m.g,.55,.07,.35,0xf4f4f6,0,1.0,0)};
  const WALK=(m,T,i,a)=>{m.lL.rotation.x=Math.sin(T*6+i)*(a||.5);m.lR.rotation.x=-Math.sin(T*6+i)*(a||.5)};
  const BUBBLES=(k,cx,cz,w,d,h,n,col)=>{const b=[];for(let i=0;i<n;i++)b.push([cx+(Math.random()-.5)*w,Math.random(),cz+(Math.random()-.5)*d,.5+Math.random()*.8]);
    const pos=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const p=new THREE.Points(geo,new THREE.PointsMaterial({color:col||0xdff6ff,size:.6,transparent:true,opacity:.8,depthWrite:false}));p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{for(let i=0;i<n;i++){const q=b[i],t=(q[1]+T*.08*q[3])%1;pos[i*3]=q[0]+Math.sin(T*2+i)*.3;pos[i*3+1]=1+t*h;pos[i*3+2]=q[2]}geo.attributes.position.needsUpdate=true})};
  const SCREEN=(k,w,h,x,y,z,ry,fn,frame)=>{const cv=document.createElement('canvas');cv.width=320;cv.height=Math.round(320*h/w);const cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=ry||0;k.root.add(m);
    if(frame!==false){const f=new THREE.Mesh(new THREE.BoxGeometry(w+.5,h+.5,.2),new THREE.MeshLambertMaterial({color:0x14141a}));f.position.set(x,y,z-.14);f.rotation.y=ry||0;k.root.add(f)}
    const fnn=T=>{fn(cx,cv.width,cv.height,T);tex.needsUpdate=true};fnn(0);return fnn};
  /* 공유 텍스처 모니터 : 코드 / 터미널 (여러 모니터가 한 텍스처 사용) */
  const SHAREDTEX=(fn)=>{const cv=document.createElement('canvas');cv.width=128;cv.height=80;const cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);const mat=new THREE.MeshBasicMaterial({map:tex});return{mat,draw:T=>{fn(cx,128,80,T);tex.needsUpdate=true}}};
  const CODEDRAW=(bg,cols)=>(c,w,h,T)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);for(let i=0;i<9;i++){const L=((Math.floor(T*2)+i)*7)%23;c.fillStyle=cols[(i+Math.floor(T))%cols.length];c.fillRect(6+(i%3)*8,6+i*8,10+L,4)}};
  const FWK=(k,x,y,z,col,per,ph,R)=>{const N=44,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  const TRUSS=(k,x,y,z,len,axis)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);if(axis==='z'){bx(g,.25,.25,len,0x9aa0aa,-.5,.5,0);bx(g,.25,.25,len,0x9aa0aa,.5,.5,0);bx(g,.25,.25,len,0x9aa0aa,0,-.4,0);for(let i=0;i<len/1.6;i++)bx(g,1,.1,.1,0x7a808a,0,.05,-len/2+i*1.6)}else{bx(g,len,.25,.25,0x9aa0aa,0,.5,-.5);bx(g,len,.25,.25,0x9aa0aa,0,.5,.5);bx(g,len,.25,.25,0x9aa0aa,0,-.4,0);for(let i=0;i<len/1.6;i++)bx(g,.1,.1,1,0x7a808a,-len/2+i*1.6,.05,0)}return g};
  const BULBS=(k,x0,x1,y,z,n,cols)=>{for(let i=0;i<n;i++){const t=i/(n-1);SPH(k,.17,cols[i%cols.length],x0+(x1-x0)*t,y-Math.sin(t*PI)*1.1,z,0xffc860)}};
  const LIGHTSTRIP=(k,x,y,z,w,d,c)=>G(k,w,.14,d,c||0xfff4d8,x,y,z);

  /* ================================================================ 개발자 · 24시간 해커톤 (1) */
  W('dv_hackathon',()=>{const k=init(GK('dv_hackathon',64,44,20,0x6a6a78,0x14182a,0x0a0a14,'stone',{pos:[12,9,22],look:[0,1.5,-6]},{hemi:.85,sun:.3},0x14182a,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#0a0e22','#14203c','#22305a']);FLOOR(k,260,200,0x3a3a4a);
    /* 바닥 : 형광 라인 카펫 + 스폰서 로고 타일 */
    TILE(k,60,34,'#2a2e44','#242840',30,0,.03,-4);for(let i=0;i<6;i++)G(k,.2,.04,34,[0x6aff9a,0x6ac8ff,0xff9ad0][i%3],-24+i*9.6,.06,-4);
    /* 천장 트러스 + 무빙 라이트 빔 + 전구 줄 */
    for(let i=0;i<3;i++){TRUSS(k,0,13,-14+i*10,56,'x');for(let j=0;j<7;j++){const col=[0x6aff9a,0x6ac8ff,0xff9ad0,0xffd23f][(i+j)%4];G(k,.5,.3,.5,col,-24+j*8,12.4,-14+i*10);GBEAM(k,-24+j*8,12.4,-14+i*10,col,12,2).material.opacity=.07}}
    BULBS(k,-30,30,11.5,2,22,[0xffd88a,0xff9ad0,0x9ad8ff]);BULBS(k,-30,30,10.6,8,22,[0x9ad8ff,0xffd88a,0xff9ad0]);
    /* 공유 모니터 텍스처 3종 */
    const T1=SHAREDTEX(CODEDRAW('#0d1b2a',['#6aff9a','#6ac8ff','#ffd23f','#ff9ad0'])),T2=SHAREDTEX(CODEDRAW('#1a1024',['#c89aff','#ff9ad0','#9affc8'])),T3=SHAREDTEX(CODEDRAW('#0a0a0a',['#3aff6a','#2acf50']));const TT=[T1,T2,T3];
    /* 긴 책상 3줄 : 모니터(공유 코드) + 노트북 + 개발자 + 에너지드링크 + 키보드 불빛 */
    const mans=[];for(let r=0;r<3;r++){k.B(36,.3,2.6,0xe8e4d8,0,2,-14+r*6.5,{ns:true});for(const x of[-16,-6,6,16])k.B(.3,2,.3,0x8a8e98,x,1,-14+r*6.5,{ns:true});
      for(let c=0;c<8;c++){const x=-15+c*4.2,z=-14+r*6.5;const mon=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.4),TT[(r+c)%3].mat);mon.position.set(x,3.2,z-.9);k.root.add(mon);bx(k.root,2.4,1.6,.12,0x14141a,x,3.2,z-.96);bx(k.root,.2,.6,.2,0x2a2a32,x,2.5,z-.9);
        bx(k.root,1.6,.08,.6,0x2a2a32,x,2.18,z+.1);G(k,1.5,.04,.5,[0xff4a8a,0x6ac8ff,0x6aff9a][c%3],x,2.24,z+.1);const mm=MAN(k,[0x3a4a6a,0x6a3a5a,0x2a5a4a,0xe8803a,0x3a3a3a][(c+r)%5],0x2a2a34,{hair:[0x14100c,0x6a3a1a,0xc8a838][c%3]});mm.g.position.set(x,.2,z+1.7);mm.g.rotation.y=PI;mm.g.scale.setScalar(.95);mans.push(mm);bx(k.root,.9,.14,.9,0x4a4a56,x,.9,z+1.7);
        if(c%2===0){bx(k.root,.34,.8,.34,[0x3aff6a,0xff4a8a,0x3a9aff][c%3],x+1.3,2.55,z-.3);bx(k.root,.5,.5,.5,0xf4f4f6,x-1.3,2.4,z+.2)}}}
    /* 뒤쪽 거대 LED 월 : 매트릭스 비 + 마감 타이머 */
    const rain=[];for(let i=0;i<46;i++)rain.push({x:Math.random(),y:Math.random(),s:.5+Math.random()});
    const wall=SCREEN(k,26,9,-10,9,-21.5,0,(c,w,h,T)=>{c.fillStyle='#02060a';c.fillRect(0,0,w,h);c.font='11px monospace';rain.forEach(q=>{const y=((q.y+T*.18*q.s)%1)*h;for(let j=0;j<6;j++){c.fillStyle='rgba(60,255,120,'+(1-j/6)*.8+')';c.fillText(String.fromCharCode(0x30a0+Math.floor(((q.x*97+j*13+Math.floor(T*4))%64))),q.x*w,y-j*11)}})});
    const clock=SCREEN(k,10,6,12,9,-21.5,0,(c,w,h,T)=>{c.fillStyle='#050a14';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font='bold 20px monospace';c.fillText('● HACKATHON 24H',12,32);const s=11500-Math.floor(T*3);c.fillStyle='#6aff9a';c.font='bold 52px monospace';c.fillText(String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),12,96);c.fillStyle='#ffd23f';c.font='bold 17px sans-serif';c.fillText('1등 상금 1,000만원 · 제출 마감까지',12,h-14)});
    /* 스폰서 배너 + 안내 사인 */
    for(let i=0;i<4;i++)k.sign(['CLOUD','AI LAB','DEV CORP','OPEN SRC'][i],-27+i*18,7,-21,5.4,2.6,'#fff',['#2a4aaa','#6a2aaa','#aa2a4a','#2a8a5a'][i],32);k.sign('🍕 피자·커피 무제한 존',-24,5.6,8,10,1.1,'#fff','#8a3a2a',26);
    /* 휴게 구역 : 빈백 + 잠든 개발자 + 커피바 + 화이트보드(포스트잇) */
    for(let i=0;i<5;i++){const b=SPH(k,1.2,[0xe8403a,0x3a9ae8,0xf4d23a,0x8a3ac8,0x3aa86a][i],-26+i*2.6,.7,12+(i%2)*1.6,0x201010);b.scale.set(1,.65,1)}addNpc(k.o,-26,12,PI*.5,{job:'개발자',tint:true,pose:'sleep',y:.9,age:24,male:true,outfit:GKOUT(0x3a3a4a,0x2a2a34,{})});k.sign('zzz...',-26,3.2,12,2,.8,'#fff','#2a3a5a',30);
    k.B(7,1,2,0x6a4a2a,24,.5,10);for(let i=0;i<10;i++)bx(k.root,.4,.5,.4,0xf4f0e8,20.5+i*.7,1.25,10);k.sign('☕ 커피바',24,2.8,10.6,5,.8,'#fff','#4a2a1a',28);
    const wb=canvasPlane(7,4,256,150,(c,w,h)=>{c.fillStyle='#f8f8f4';c.fillRect(0,0,w,h);for(let i=0;i<24;i++){c.fillStyle=['#ffd23f','#ff9ad0','#9ad8ff','#9affc8'][i%4];c.fillRect(8+(i%6)*40,10+Math.floor(i/6)*34,32,26)}c.fillStyle='#2a2a38';c.font='bold 16px sans-serif';c.fillText('IDEA BOARD',70,h-8)},k.root,26,5.5,-18,-PI/2*.2);
    /* 심사위원석 + 트로피 + 멘토 + 로봇 청소기 + 드론 */
    k.B(10,.4,2,0x6a4a2a,0,.9,-4,{ns:true});for(let i=0;i<3;i++)k.npc(-3+i*3,-2.2,0,i===1?'preach':'idle',i!==2,38+i*6,GKOUT(0xf4f4f6,0x2a2a34,{jacket:0x2a3a5a}));k.npc(14,8,PI*1.1,'wave',false,34,GKOUT(0xe8403a,0x2a2a34,{jacket:0x14141a}));
    const trophy=CYL(k,.7,.25,1.6,0xffd23f,-10,1.3,-4,0x6a4a08);const dr=[];for(let i=0;i<3;i++){const d=new THREE.Group();k.root.add(d);bx(d,.8,.2,.8,0x2a2a32,0,0,0);bx(d,1.6,.04,.1,0x14141a,0,.12,0);bx(d,.1,.04,1.6,0x14141a,0,.12,0);G(k,.2,.1,.2,[0xff4a4a,0x4aff6a,0x4a8aff][i],0,-.15,0);dr.push(d)}
    const cursor=G(k,.4,.8,.1,0xffffff,0,0,0);
    k.ticks.push(T=>{T1.draw(T);T2.draw(T+1.3);T3.draw(T+2.1);wall(T);clock(T);mans.forEach((m,i)=>{m.aL.rotation.x=-1.2+Math.sin(T*9+i)*.25;m.aR.rotation.x=-1.2+Math.cos(T*8+i)*.25;m.g.position.y=.2+Math.sin(T*.7+i)*.02});trophy.rotation.y=T;dr.forEach((d,i)=>d.position.set(Math.sin(T*.5+i*2)*16,14+Math.sin(T+i)*.8,-10+Math.cos(T*.5+i*2)*8));cursor.position.set(-18+((T*2)%20),1.0,-21.4);cursor.visible=false});GFIN(k)});

  /* ================================================================ 개발자 · 국립 버그 박물관 (2-3) */
  W('dv_bug_zoo',()=>{const k=init(GK('dv_bug_zoo',64,44,20,0xd8d4c8,0xf0ece0,0x8a8a9a,'stone',{pos:[12,9,22],look:[0,2,-6]},{hemi:1,sun:.6},0xe8f0f8,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#a8c8e8','#d0e4f4','#f4f0e0']);FLOOR(k,260,200,0xd8d4c8);TILE(k,60,40,'#e8e4d8','#c8c8d0',24,0,.03,-4);
    /* 박물관 건축 : 기둥 + 현수막 + 천장 조명 */
    for(let i=0;i<5;i++){for(const s of[-1]){const x=-24+i*12;CYL(k,.9,1,16,0xf0ece0,x,8,s*24);k.B(2.2,.6,2.2,0xc8c4b8,x,.3,s*24);k.B(2.2,.6,2.2,0xc8c4b8,x,15.8,s*24)}}
    for(let i=0;i<4;i++)k.sign(['BUG','FIX','TEST','DEPLOY'][i],-18+i*12,10,-21,6,5,'#fff',['#8a2a2a','#2a6a8a','#6a2a8a','#2a8a4a'][i],34);
    k.sign('🏛️ 국립 버그 박물관  ·  잡은 버그는 전시합니다',0,13.2,-21.2,30,2,'#fff','#2a4a6a',32);
    /* 중앙 : 거대 벌레 조각상 + 받침대 + 스포트라이트 */
    const pedestal=CYL(k,4,4.6,1.4,0xc8c4b8,0,.7,-4);const big=new THREE.Group();big.position.set(0,3.6,-4);k.root.add(big);bx(big,3.4,2,2.2,0xff4a4a,0,.4,0);SPH(k,1.2,0xff4a4a,1.9,.6,0,0x300808).parent===null;bx(big,.5,.5,.5,0xffffff,2.5,1.1,.6);bx(big,.5,.5,.5,0xffffff,2.5,1.1,-.6);for(let i=0;i<3;i++)for(const s of[-1,1]){const l=bx(big,.22,1.8,.22,0x14141a,-1+i*1,-.7,s*1.2);l.rotation.x=s*.5}for(const s of[-1,1]){const a=bx(big,.15,1.4,.15,0x14141a,3.1,2,s*.5);a.rotation.z=-.6}
    GBEAM(k,0,16,-4,0xfff4d8,16,3.4).material.opacity=.1;k.sign('★ 최다 포획 : Heisenbug (보면 사라짐)',0,6.6,-1.8,10,.9,'#fff','#8a1a1a',26);
    /* 유리 케이지 6개 : 이름표 + 벌레 + 보너스 소품 */
    const names=['NullPointer','RaceCondition','MemoryLeak','OffByOne','Heisenbug','Deadlock'],cols=[0x3aff6a,0xff4a4a,0x8a3aff,0xffd23f,0x3ac8ff,0xff8a3a],bugs=[];
    for(let i=0;i<6;i++){const x=-20+(i%3)*20,z=-14+Math.floor(i/3)*18;k.B(9,.5,7,0x4a4a5a,x,.25,z);const gl=k.B(9,6,7,0xcfeeff,x,3.5,z,{ns:true});if(gl.material){gl.material.transparent=true;gl.material.opacity=.15}
      for(const [dx,dz] of[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]])k.B(.25,6.2,.25,0x6a6e78,x+dx,3.5,z+dz,{ns:true});k.B(9.4,.3,7.4,0x6a6e78,x,6.6,z,{ns:true});
      k.sign('🐛 '+names[i],x,7.8,z+3.8,8,1,'#fff','#2a2a3a',28);const g=new THREE.Group();g.position.set(x,1.6,z);k.root.add(g);bx(g,1.6,1,1,cols[i],0,.5,0);SPH(k,.7,cols[i],0,.8,.9,0x101010);for(let j=0;j<3;j++){bx(g,.12,.8,.12,0x14141a,-.6+j*.6,.1,.6).rotation.z=.5;bx(g,.12,.8,.12,0x14141a,-.6+j*.6,.1,-.6).rotation.z=-.5}bx(g,.2,.2,.2,0xffffff,.45,1.1,1.1);bx(g,.2,.2,.2,0xffffff,-.45,1.1,1.1);bugs.push(g);
      for(let j=0;j<4;j++)k.B(.45,.45,.45,[0xffd23f,0xff9ad0][j%2],x-3+j*2,.75,z+2.7,{ns:true});k.B(.9,.9,.1,0xf4f0e8,x+3.6,1.6,z+3.6,{ns:true});G(k,.8,.8,.04,0xffd23f,x+3.6,1.6,z+3.7)}
    /* 사육사(QA) : 포충망 들고 도망친 벌레 추격 */
    const net=[];for(let i=0;i<2;i++){const m=MAN(k,[0x2a6a8a,0x6a3a8a][i],0x3a3a4a,{hair:0x14100c});const pole=bx(m.g,.06,2.4,.06,0x8a6a4a,.5,1.6,-.3);const ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,6,14),new THREE.MeshLambertMaterial({color:0xf4f4f6}));ring.position.set(.5,2.9,-.3);m.g.add(ring);net.push(m)}
    const run=new THREE.Group();k.root.add(run);bx(run,.8,.4,.5,0x3aff6a,0,.3,0);for(const s of[-1,1])bx(run,.08,.4,.08,0x14141a,.2*s,.1,.3);
    /* 관람객 : 돋보기 어린이 + 가이드 */
    k.npc(-2,10,PI*1.1,'preach',true,40,GKOUT(0xe8e4d8,0x3a3a4a,{jacket:0x2a6a8a}));const kids=[];for(let i=0;i<8;i++){const m=MAN(k,[0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0,0xe8803a][i%6],0x3a3a4a,{scale:.7});m.g.position.set(-16+i*2.6,0,11+(i%2));m.g.rotation.y=PI*.95;kids.push(m);const lens=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,6,12),new THREE.MeshLambertMaterial({color:0xffd23f}));lens.position.set(.4,1.5,-.3);m.g.add(lens)}
    k.B(3,2.2,2,0xc8283a,18,1.1,11);k.sign('버그 신고함',18,2.9,12.1,2.8,.7,'#fff','#8a1a2a',26);k.B(6,1.4,2,0x8a6a4a,-24,.7,10);for(let i=0;i<5;i++)SPH(k,.4,[0x3aff6a,0xff4a4a,0xffd23f,0x8a3aff,0x3ac8ff][i],-26+i*1.2,1.8,10,0x102010);k.sign('🧸 굿즈샵',-24,3.2,10.8,4,.8,'#fff','#8a3a8a',26);
    const scr=SCREEN(k,10,5,24,6,-2,-PI/2*.5,(c,w,h,T)=>{c.fillStyle='#0a0e14';c.fillRect(0,0,w,h);c.font='bold 14px monospace';const L=['Exception in thread "main"','  NullPointerException','    at Zoo.feed(Zoo.java:42)','    at Main.main(Main.java:7)','','Fixed ✔ 오늘 12마리 포획'];L.forEach((t,i)=>{c.fillStyle=i===5?'#6aff9a':'#ff6a6a';c.fillText(t,10,28+i*24)});if(Math.floor(T*2)%2)c.fillRect(10,h-20,10,3)});
    const sym=[];for(let i=0;i<14;i++)sym.push(k.sign(['{ }','( )',';','[ ]','</>','=>'][i%6],0,0,0,1.4,.9,'#6aff9a','#0a0e14',34));
    k.ticks.push(T=>{scr(T);big.rotation.y=T*.5;bugs.forEach((g,i)=>{g.position.x+=Math.sin(T*1.3+i)*.012;g.position.z+=Math.cos(T*1.1+i*2)*.01;g.rotation.y=Math.sin(T*.8+i)*.8;g.position.y=1.6+Math.abs(Math.sin(T*2+i))*.3});
      const rx=-24+((T*3)%48);run.position.set(rx,0,5);net.forEach((m,i)=>{m.g.position.set(rx-4-i*2.2,0,5.4+i*.5);m.g.rotation.y=-PI/2;WALK(m,T,i,.6);m.aR.rotation.x=-1.3+Math.sin(T*6)*.3});kids.forEach((m,i)=>{m.aR.rotation.x=-1.1+Math.sin(T*2+i)*.2;m.g.position.y=Math.max(0,Math.sin(T*4+i))*.08});
      sym.forEach((s,i)=>{const t=(T*.1+i/14)%1;s.position.set(-24+(i*7.1%48),6+t*8,-8+(i*3.7%10));s.rotation.y=T*.4})});GFIN(k)});

  /* ================================================================ 개발자 · 커밋 잔디밭 (3-4) */
  W('dv_commit_garden',()=>{const k=init(GK('dv_commit_garden',80,56,26,0x3a8a4a,0xc8e0f0,0x2a5a3a,'grass',{pos:[14,12,28],look:[0,1,-6]},{hemi:1,sun:.9},0xc8e0f0,{x:14,y:0,z:16,yaw:PI*1.15}));OPEN(k,['#6aa8e0','#a8d0f0','#e8f4e0']);FLOOR(k,300,240,0x4a7a3a);
    /* 기여 그래프 : 7행 x 40열 타일, 단계마다 높이도 변함 */
    const rows=7,cols2=40,N=rows*cols2,im=new THREE.InstancedMesh(new THREE.BoxGeometry(1.5,1,1.5),new THREE.MeshLambertMaterial({color:0xffffff}),N);im.frustumCulled=false;k.root.add(im);const col=new THREE.Color(),d=new THREE.Object3D(),lv=[];const shades=[0xebedf0,0x9be9a8,0x40c463,0x30a14e,0x216e39];
    const setT=i=>{const r=Math.floor(i/cols2),c=i%cols2,h=.25+lv[i]*.35;d.position.set(-30+c*1.62,h/2,-14+r*1.62);d.scale.set(1,h,1);d.updateMatrix();im.setMatrixAt(i,d.matrix);col.setHex(shades[lv[i]]);im.setColorAt(i,col)};
    for(let i=0;i<N;i++){lv.push(Math.floor(Math.random()*5)*(Math.random()<.7?1:0));setT(i)}
    for(let i=0;i<7;i++)k.sign(['월','화','수','목','금','토','일'][i],-32.4,.5,-14+i*1.62,1.2,.8,'#fff','#216e39',26).rotation.y=PI/2;for(let i=0;i<12;i++)k.sign((i+1)+'월',-30+i*5.3,.5,-16.2,2,.7,'#fff','#216e39',26);
    k.sign('1년치 커밋  ·  잔디 심기 365일',0,5.6,-20,30,2,'#fff','#216e39',34);
    /* 주변 : 나무 + 벤치 + 연못 + 꽃밭 */
    for(let i=0;i<12;i++){const x=-44+i*8,z=-26-(i*7%8);k.B(.8,5,.8,0x6a4a2a,x,2.5,z,{ns:true});k.M(new THREE.SphereGeometry(3.4,10,8),[0x3a9a4a,0x4aaa5a,0x2a8a3a][i%3],x,6.6,z,0x0a1a0a)}
    const pond=k.M(new THREE.CircleGeometry(5,22),0x4a9ae0,26,.06,6,0x0a2a4a,.85);pond.rotation.x=-PI/2;for(let i=0;i<6;i++)k.B(2,.5,.8,0x8a6a4a,-28+i*3,.25,22,{ns:true});for(let i=0;i<40;i++)SPH(k,.22,[0xff9ad0,0xffd23f,0xffffff,0xc89aff][i%4],-34+(i*7.3)%68,.4,14+(i*3.1)%10,0x201020);
    /* 개발자들 : 물뿌리개로 '잔디'에 물 주기(커밋) */
    const devs=[];for(let i=0;i<8;i++){const m=MAN(k,[0x2a3a5a,0x8a3a5a,0x3a5a8a,0x5a3a2a][i%4],0x2a2a34,{hair:[0x14100c,0x6a3a1a,0xc8a838][i%3]});m.g.position.set(-24+i*7,1,-5.5+(i%3)*3.2);m.g.rotation.y=i%2?PI:0;devs.push(m);const can=bx(m.g,.5,.4,.3,0x3aa8e8,.6,.9,-.2);const sp=bx(m.g,.5,.06,.06,0x3aa8e8,.95,.9,-.2)}
    /* 전광판 : 커밋 로그 + 스타 + 기여자 */
    const log=SCREEN(k,14,6,-14,11,-14,0,(c,w,h,T)=>{c.fillStyle='#0d1117';c.fillRect(0,0,w,h);c.font='bold 14px monospace';const M=['fix: 새벽 장애 원인 수정','feat: 결제 모듈 v2','refactor: 레거시 걷어내기','docs: README 한글화','merge: 12개 PR 통합','feat: 다크모드 ✨'];for(let i=0;i<6;i++){c.fillStyle=i===0?'#3fb950':'#8b949e';c.fillText('● '+(Math.floor(T*.5)+i)%900+'  '+M[(Math.floor(T*.5)+i)%6],8,24+i*26)}});
    const stars=SCREEN(k,9,4,16,11,-14,0,(c,w,h,T)=>{c.fillStyle='#0d1117';c.fillRect(0,0,w,h);c.fillStyle='#e3b341';c.font='bold 40px sans-serif';c.fillText('⭐ '+(12400+Math.floor(T*7)),16,64);c.fillStyle='#8b949e';c.font='bold 18px sans-serif';c.fillText('GitHub Stars  ·  기여자 3,204명',16,h-18)});
    /* 관중석 + 응원 + 머지 버튼 + 폭죽 */
    for(let i=0;i<14;i++)addNpc(k.o,-24+i*3.8,12+(i%3)*1.6,PI*.9,{pose:i%3?'cheers':'wave',age:22+i,male:i%2===0,outfit:GKOUT([0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0,0x8a3ac8][i%6],0x2a2a34,{})});
    k.B(3,1,3,0x3a3a46,0,.5,3.4);const btn=k.M(new THREE.CylinderGeometry(1,1,.4,16),0x2ea043,0,1.2,3.4,0x0a4a1a);k.sign('Merge pull request',0,3,3.4,6,1,'#fff','#238636',30);
    for(let i=0;i<4;i++)FWK(k,-26+i*17,34,-30,[0x40c463,0xffffff,0x9be9a8,0xffd23f][i],3.2,i*.7,9);
    const bal=[];for(let i=0;i<16;i++)bal.push(SPH(k,.7,[0x40c463,0x30a14e,0x9be9a8,0xf4f4f6][i%4],0,0,0,0x103a18));
    k.ticks.push(T=>{log(T);stars(T);devs.forEach((m,i)=>{m.aR.rotation.x=-1.0+Math.sin(T*3+i)*.5});for(let j=0;j<5;j++){const idx=(Math.floor(T*14)+j*37)%N;lv[idx]=(lv[idx]+1)%5;setT(idx)}im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;btn.position.y=1.2-Math.max(0,Math.sin(T*2))*.12;bal.forEach((b,i)=>{const t=(T*.06+i/16)%1;b.position.set(-30+i*4,2+t*16,-2+Math.sin(i)*6)})});GFIN(k)});

  /* ================================================================ 엔지니어 · 풍동 실험 (1) */
  W('en_wind_tunnel',()=>{const k=init(GK('en_wind_tunnel',64,44,18,0xc8ccd4,0xd8dce4,0x8a8e98,'stone',{pos:[12,8,22],look:[0,2.5,-6]},{hemi:1,sun:.6},0xdce4ee,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#6a7a92','#a8b4c6','#e4e8ee']);FLOOR(k,260,200,0xb8bcc4);TILE(k,64,40,'#c8ccd4','#bcc0c8',32,0,.03,0);
    /* 풍동 본체 : 철제 프레임 + 투명 시험부 + 팬 하우징 + 확산부 + 귀환 덕트 */
    k.B(44,.5,9,0x4a4e58,0,.25,-8);for(let i=0;i<12;i++){k.B(.3,6,9.4,0x6a6e78,-20+i*3.6,3.2,-8,{ns:true})}k.B(44,.3,.3,0x6a6e78,0,6.2,-12.6,{ns:true});k.B(44,.3,.3,0x6a6e78,0,6.2,-3.4,{ns:true});
    const tube=k.B(44,5.4,8.6,0xcfeeff,0,3.2,-8,{ns:true});if(tube.material){tube.material.transparent=true;tube.material.opacity=.14}
    const dc=k.M(new THREE.CylinderGeometry(4.4,2.8,8,18),0x6a6e78,-26,3.2,-8,0x08080a);dc.rotation.z=PI/2;const fan=new THREE.Group();fan.position.set(-22,3.2,-8);k.root.add(fan);for(let i=0;i<6;i++){const b=bx(fan,.3,4.4,.8,0x9aa0aa,0,0,0);b.rotation.x=i*PI/3}fan.rotation.y=PI/2;
    CYL(k,3,3,.8,0x3a3e48,-18.6,3.2,-8,0x08080a).rotation.z=PI/2;const duct=k.B(38,2,2,0x8a8e98,0,10,-8);k.B(2,6,2,0x8a8e98,-18,7,-8);k.B(2,6,2,0x8a8e98,18,7,-8);
    /* 시험 모형 : 회전 턴테이블 위 자동차 + 압력 센서 + 레이저 */
    const tt=CYL(k,2.6,2.6,.3,0x3a3e48,0,.65,-8,0x08080a);const car=new THREE.Group();car.position.set(0,1.5,-8);k.root.add(car);bx(car,3.4,.7,1.5,0xe8403a,0,0,0);bx(car,1.8,.62,1.3,0xcfeeff,-.2,.6,0);bx(car,.6,.12,1.6,0x14141a,-1.5,.75,0);for(const x of[-1.1,1.1])for(const z of[-.8,.8])bx(car,.55,.55,.2,0x14141a,x,-.3,z);for(let i=0;i<8;i++)G(k,.12,.12,.12,[0x6aff9a,0xffd23f][i%2],-1.4+i*.4,.4+(i%3)*.2,.78);
    const las=G(k,.04,5,.04,0xff3a3a,2.5,3.4,-8);las.material.opacity=.7;
    /* 연기 유선 : 6가닥 흐름이 차를 휘감아 지나감 */
    const smoke=[];for(let r=0;r<6;r++)for(let i=0;i<26;i++)smoke.push({m:SPH(k,.13,[0xf4f4f6,0xffd23f,0x9ad8ff][r%3],0,0,0,0x606060,.85),r,i});
    /* 제어실 유리창 + 데이터 PC 4대 + 연구원 */
    k.B(12,5,6,0x8a8e98,16,2.5,2);const win=k.B(10,2.4,.2,0x3a6a8a,16,3,-.9,{ns:true});if(win.material){win.material.transparent=true;win.material.opacity=.55}
    const gr=SCREEN(k,8,4.5,8,6,-1,-.4,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.strokeStyle='#6aff9a';c.lineWidth=2;c.beginPath();for(let x=0;x<w;x++){const y=h*.5+Math.sin(x*.08+T*4)*h*.18+Math.sin(x*.3+T*9)*h*.05;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#ffd23f';c.font='bold 16px monospace';c.fillText('Cd = 0.29   풍속 120 km/h',10,20);c.fillStyle='#ff9ad0';c.fillText('양력 -184 N',10,h-10)});
    const gr2=SCREEN(k,6,4.5,-4,6,0,.3,(c,w,h,T)=>{c.fillStyle='#10100a';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){const v=.5+Math.sin(T*2+i)*.4;c.fillStyle='hsl('+(120-v*120)+',90%,50%)';c.fillRect(8+i*18,h-8-v*h*.6,14,v*h*.6)}c.fillStyle='#fff';c.font='bold 15px monospace';c.fillText('표면 압력 분포 (Pa)',8,18)});
    const crew=[];for(let i=0;i<5;i++){const m=MAN(k,[0xf4f4f6,0xe8a83a,0x3a9ae8,0xf4f4f6,0x3aa86a][i],0x2a3a5a,{hair:[0x14100c,0x6a3a1a][i%2]});m.g.position.set(-8+i*3,0,2+(i%2)*1.4);m.g.rotation.y=PI;if(i%2)HELM(m,0xf4d23a);crew.push(m)}
    k.sign('풍동 실험실  ·  항력계수 측정',0,11.5,-14,22,1.6,'#fff','#3a4a6a',32);for(let i=0;i<6;i++)k.B(.35,.35,.35,[0xe8403a,0xf4d23a][i%2],-14+i*1.2,.5,4,{ns:true});k.B(3,1.2,1.4,0x8a6a4a,-14,.6,8);for(let i=0;i<3;i++)bx(k.root,1.2,.08,.9,0xf4f0e8,-14.6+i*.6,1.3+i*.08,8);
    const pap=[];for(let i=0;i<5;i++)pap.push(G(k,.7,.06,.5,0xffffff,0,0,0));
    k.ticks.push(T=>{gr(T);gr2(T);fan.children.forEach((b,i)=>{b.rotation.x=T*16+i*PI/3});smoke.forEach(s=>{const t=(T*.5+s.i/26)%1,x=-20+t*40,y=1.5+s.r*.65;let dy=0;if(Math.abs(x)<3.2)dy=(s.r<4?1.2:-.3)*(1.3-Math.abs(x)/3.2*1.3)*(s.r<3?1:.5);s.m.position.set(x,y+dy,-8+Math.sin(s.r*2.1)*.7)});car.rotation.y=T*.4;tt.rotation.y=T*.4;crew.forEach((m,i)=>{m.aR.rotation.x=-1+Math.sin(T*2+i)*.2});
      pap.forEach((p,i)=>{p.position.set(-6+((T*5+i*8)%40),7.2+Math.sin(T*2+i)*.5,-1+i*.5);p.rotation.z=Math.sin(T*3+i)*.2})});GFIN(k)});

  /* ================================================================ 엔지니어 · 막대 다리 하중 대회 (1-2) */
  W('en_bridge_contest',()=>{const k=init(GK('en_bridge_contest',64,44,18,0xe8dcc0,0xf0e8d0,0x8a7a5a,'wood',{pos:[12,8,22],look:[0,2,-6]},{hemi:1,sun:.5},0xf0e8d0,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#8ab0d8','#d0e0f0','#f8f0d8']);FLOOR(k,260,200,0xd8c8a0);TILE(k,64,40,'#e0d4b0','#d4c8a0',32,0,.03,0);
    /* 대회장 : 현수막 + 풍선 아치 + 조명 트러스 */
    TRUSS(k,0,16,-14,50,'x');for(let i=0;i<6;i++){G(k,.5,.3,.5,0xfff4d8,-20+i*8,15.4,-14);GBEAM(k,-20+i*8,15.4,-14,0xfff4d8,14,2).material.opacity=.07}
    k.sign('제12회 전국 공학 꿈나무 막대 다리 대회',0,14,-18,30,2,'#fff','#2a4a8a',32);for(let i=0;i<16;i++)SPH(k,.7,[0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a][i%4],-14+i*1.9,10+Math.sin(i*.4)*2.4,-18,0x201010);
    /* 중앙 시험 무대 : 지지대 + 막대 트러스 다리 + 하중 추 + 유압 잭 */
    k.B(30,.8,12,0x8a6a4a,0,.4,-8);for(const x of[-12,12]){k.B(3,3.4,6,0x6a6e78,x,2.1,-8);k.B(3.4,.4,6.4,0x3a3e48,x,3.9,-8)}
    const bridge=new THREE.Group();k.root.add(bridge);for(const z of[-8.8,-7.2]){bx(bridge,26,.2,.2,0xd8b878,0,4.1,z);bx(bridge,26,.2,.2,0xd8b878,0,6,z)}
    for(let i=0;i<15;i++){const x=-12+i*1.7;for(const z of[-8.8,-7.2]){bx(bridge,.18,1.9,.18,0xe8c898,x,5.05,z)}bx(bridge,.2,.2,1.6,0xd8b878,x,4.1,-8);if(i<14){for(const z of[-8.8,-7.2]){const m=bx(bridge,2.1,.14,.14,0xd8b878,x+.85,5.05,z);m.rotation.z=i%2?.9:-.9}}}
    for(let i=0;i<14;i++)bx(bridge,1.8,.14,1.8,0xf4e8c8,-11.1+i*1.7,4.2,-8);
    const weight=new THREE.Group();weight.position.set(0,0,-8);k.root.add(weight);bx(weight,2.4,1.6,1.8,0x3a3e48,0,5,0);k.B(.12,6,.12,0x8a8e98,0,9,-8,{ns:true});const jack=bx(k.root,1.6,2.4,1.6,0xc8402a,0,1.6,-8);
    const sc=SCREEN(k,10,4,0,11,-14,0,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 22px sans-serif';c.fillText('막대 다리 하중 대회',10,30);const kg=Math.min(48,Math.floor((T*2)%60));c.fillStyle=kg>44?'#ff6a6a':'#6aff9a';c.font='bold 54px monospace';c.fillText(kg+' kg',10,96);c.fillStyle='#8aa0b8';c.font='15px sans-serif';c.fillText('무게 80g의 다리가 견딘 하중',10,h-12)});
    /* 대기 중인 다른 팀 다리 모형(작업대 위) 4개 */
    for(let t=0;t<4;t++){const x=-22+t*5.4,z=6;k.B(4.4,.2,2.4,0xe8e4d8,x,1.6,z);for(const [dx,dz] of[[-2,-1],[2,-1],[-2,1],[2,1]])k.B(.2,1.6,.2,0x8a8e98,x+dx,.8,z+dz,{ns:true});
      for(let i=0;i<9;i++){const h=.5+Math.sin(i/8*PI)*.5;bx(k.root,.1,h,.1,0xe8c898,x-1.6+i*.4,1.8+h/2,z);bx(k.root,.5,.06,.5,0xd8b878,x-1.6+i*.4,1.7,z)}k.sign('팀 '+(t+1),x,3.3,z,2,.6,'#fff',['#e8403a','#3a9ae8','#3aa86a','#e8803a'][t],26)}
    /* 응원 학생 + 심사위원 + 무게추 상자 + 현장 사진기사 */
    const kids=[];for(let i=0;i<8;i++){const m=MAN(k,[0xe8403a,0x3a9ae8,0xf4d23a,0x3aa86a,0xff9ad0,0xe8803a][i%6],0x3a3a4a,{hair:0x2b1d14,scale:.85});m.g.position.set(-14+i*3.8,0,10+(i%2)*2);m.g.rotation.y=PI;kids.push(m)}
    k.sign('우리 다리가 짱!',-12,3.6,11.4,5,.9,'#fff','#e8403a',28);k.sign('공학 꿈나무 파이팅',10,3.6,11.4,6,.9,'#fff','#3a6ac8',28);
    for(let i=0;i<3;i++)k.npc(-6+i*4,-1.8,0,i===1?'preach':'idle',i!==1,40+i*6,GKOUT(0xf4f4f6,0x2a2a34,{jacket:0xf4f4f6}));k.B(10,.5,1.6,0x6a4a2a,0,1,-1.2,{ns:true});k.npc(18,2,PI*1.1,'wave',true,34,GKOUT(0xf4d23a,0x2a2a34,{}));for(let i=0;i<5;i++)k.B(.9,.9,.9,[0x3a3e48,0x6a6e78][i%2],-22+i*1.3,.45,-1.6,{ns:true});
    const conf=[];for(let i=0;i<32;i++)conf.push(G(k,.2,.04,.2,[0xff4a4a,0xffd23f,0x6ac8ff,0x6aff9a][i%4],0,0,0));
    k.ticks.push(T=>{sc(T);const kg=Math.min(48,Math.floor((T*2)%60));weight.position.y=-Math.min(.5,kg/90);bridge.position.y=-Math.min(.35,kg/130);jack.scale.y=1+Math.min(.5,kg/90)*0;kids.forEach((m,i)=>{m.aL.rotation.z=2.4+Math.sin(T*5+i)*.3;m.aR.rotation.z=-2.4-Math.sin(T*5+i)*.3;m.g.position.y=Math.max(0,Math.sin(T*5+i))*.3});
      conf.forEach((c,i)=>{const t=(T*.2+i/32)%1;c.position.set(-16+(i*5.3)%32,16-t*16,-8+Math.sin(i)*6);c.rotation.y=T*3+i})});GFIN(k)});

  /* ================================================================ 엔지니어 · 충돌 시험장 (2) */
  W('en_crash_test',()=>{const k=init(GK('en_crash_test',70,46,18,0xb8bcc4,0xd8dce4,0x8a8e98,'stone',{pos:[12,9,22],look:[0,1.5,-6]},{hemi:1,sun:.6},0xd8dce4,{x:12,y:0,z:12,yaw:PI*1.15}));OPEN(k,['#6a7a92','#a8b4c6','#dce2ea']);FLOOR(k,280,200,0xa8acb4);TILE(k,70,40,'#b4b8c0','#a8acb4',35,0,.03,0);
    /* 레일 + 슬레드 + 콘크리트 벽(변형 배리어) + 충돌 지점 노란 격자 */
    k.B(60,.2,2.6,0x4a4e58,-6,.1,-6);for(let i=0;i<30;i++)k.B(.3,.05,2.8,0xf4d23a,-30+i*2,.22,-6,{ns:true});
    k.B(6,9,12,0x8a8e98,14,4.5,-6);const barrier=k.B(2,3.2,6,0xe8a83a,11.2,1.6,-6);for(let i=0;i<5;i++)k.B(.1,7,.1,0xf4d23a,10.9,3.5,-9+i*1.5,{ns:true});for(let j=0;j<6;j++)k.B(.1,.1,12,0xf4d23a,10.9,1.5+j*1.2,-6,{ns:true});
    const car=new THREE.Group();k.root.add(car);bx(car,4,1,1.9,0xe8403a,0,.9,0);bx(car,2.2,.8,1.7,0xcfeeff,-.2,1.8,0);bx(car,.1,.05,1.8,0x14141a,2.05,.6,0);for(const x of[-1.3,1.3])for(const z of[-.95,.95])bx(car,.8,.8,.2,0x14141a,x,.4,z);const dummy=new THREE.Group();dummy.position.set(-.3,1.7,.35);car.add(dummy);bx(dummy,.5,.7,.4,0xf4d23a,0,0,0);bx(dummy,.38,.38,.38,0xf4d23a,0,.7,0);bx(dummy,.4,.14,.4,0x14141a,0,.4,.2);const front=bx(car,.8,.9,1.9,0xe8403a,2,.9,0);for(let i=0;i<8;i++){bx(car,.26,.26,.04,0xf4f4f6,-1.8+i*.5,.9,1.0);bx(car,.26,.26,.04,0x14141a,-1.8+i*.5,.9,1.0).scale.set(.5,.5,1)}
    const air=SPH(k,.9,0xf4f4f6,0,0,0,0x606060,.95);const flash=G(k,.5,.5,.5,0xffffff,0,0,0);const deb=[];for(let i=0;i<26;i++)deb.push(G(k,.25,.2,.2,[0xe8403a,0xcfeeff,0x8a8e98,0xffd23f][i%4],0,-9,0));
    /* 고속카메라 6대 + 조명 패널 + 안전 펜스 + 모니터 월 */
    for(let i=0;i<6;i++){const x=-14+i*6;k.B(1,.9,1.4,0x2a2e38,x,1.4,1);k.B(.25,1.4,.25,0x6a6e78,x,.7,1);bx(k.root,.5,.5,.3,0x14141a,x,1.4,.2);G(k,.25,.25,.1,0xff3a3a,x,1.9,.2)}
    for(let i=0;i<8;i++){G(k,2.6,.2,1.2,0xffffff,-24+i*7,9.5,-6);GBEAM(k,-24+i*7,9.2,-6,0xffffff,9,1.6).material.opacity=.09}
    for(let i=0;i<10;i++){k.B(.15,1.8,.15,0xf4d23a,-24+i*5.3,.9,4,{ns:true});k.B(5.3,.15,.15,0xf4d23a,-24+i*5.3+2.6,1.5,4,{ns:true});k.B(5.3,.15,.15,0xf4d23a,-24+i*5.3+2.6,.8,4,{ns:true})}
    k.sign('충돌 시험  ·  시속 56km 정면 충돌 (ODB)',0,12.2,-14,28,1.8,'#fff','#c8283a',32);
    const gr=SCREEN(k,9,4.5,-14,7.5,-12,0,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 16px monospace';c.fillText('머리 가속도  HIC 412',8,22);const ph=(T*.2)%1;c.strokeStyle='#ff6a6a';c.lineWidth=2;c.beginPath();for(let x=0;x<w*Math.min(1,ph*1.5);x++){const y=h-24-Math.exp(-Math.pow((x/w-.5)*7,2))*h*.6;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='#6aff9a';c.fillText(ph>.7?'합격 ★★★★★':'측정 중…',8,h-6)});
    const gr2=SCREEN(k,9,4.5,2,7.5,-12,0,(c,w,h,T)=>{c.fillStyle='#10100a';c.fillRect(0,0,w,h);c.fillStyle='#9ad8ff';c.font='bold 15px monospace';c.fillText('차체 변형  (고속 10,000fps)',8,20);const ph=(T*.2)%1,cr=ph>.6?Math.min(1,(ph-.6)*5):0;c.fillStyle='#e8403a';c.fillRect(30,50,140-cr*50,40);c.fillStyle='#aaa';c.fillRect(190,40,24,70);for(let i=0;i<8;i++){c.fillStyle='hsl('+(120-cr*120*(i/8))+',90%,50%)';c.fillRect(30+i*14,100,12,6)}});
    /* 연구원 + 의료·소방 대기 + 분석 책상 */
    const staff=[];for(let i=0;i<6;i++){const m=MAN(k,i<4?0xf4f4f6:0xe8403a,0x2a2a34,{hair:[0x14100c,0x6a3a1a][i%2]});HELM(m,i<4?0xf4d23a:0xf4f4f6);m.g.position.set(-14+i*3.6,0,7+(i%2)*1.6);m.g.rotation.y=PI;staff.push(m)}
    k.B(8,1,3,0x8a6a4a,20,.5,6);for(let i=0;i<3;i++)bx(k.root,1.4,.1,.9,0x14141a,18+i*1.8,1.1,6);
    k.ticks.push(T=>{gr(T);gr2(T);const ph=(T*.2)%1,rt=Math.min(1,ph/.55),hit=ph>.55,crush=hit?Math.min(1,(ph-.55)*5):0;const sx=-20+rt*28.8;car.position.set(hit?8.8-crush*1.0:sx,0,-6);front.scale.x=1-crush*.6;front.position.x=2-crush*.5;dummy.position.x=-.3+crush*1.6;dummy.rotation.z=-crush*.5;barrier.scale.x=1-crush*.4;air.scale.setScalar(hit?Math.max(.01,crush*1.7):.01);air.position.set(car.position.x+.6,1.7,-6);flash.position.set(11,2.2,-6);flash.visible=hit&&crush<.4;flash.scale.setScalar(1+crush*6);
      deb.forEach((d,i)=>{if(hit){const q=(ph-.55)*3;d.position.set(11+Math.cos(i)*q*4-1,1.2+Math.abs(Math.sin(q*3+i))*2.2,-6+Math.sin(i*2.1)*q*5)}else d.position.y=-9});staff.forEach((m,i)=>{m.aL.rotation.x=-.5;m.aR.rotation.x=-1.1+Math.sin(T*2+i)*.2})});GFIN(k)});

  /* ================================================================ 엔지니어 · 수력발전 터빈홀 (3) */
  W('en_turbine_hall',()=>{const k=init(GK('en_turbine_hall',70,50,24,0x8a8e98,0x6a7a8a,0x4a5a6a,'stone',{pos:[12,10,24],look:[0,3,-6]},{hemi:.95,sun:.4},0x3a4a5a,{x:12,y:0,z:14,yaw:PI*1.15}));OPEN(k,['#2a3a4a','#4a5a6a','#7a8a9a']);FLOOR(k,280,220,0x6a6e78);TILE(k,70,44,'#7a7e88','#6a6e78',28,0,.03,-4);
    /* 홀 구조 : 뒤 벽 + 기둥 + 천장 보 + 조명 + 큰 창(댐 방수로 풍경) */
    k.B(70,22,1,0x5a6a7a,0,11,-26);for(let i=0;i<8;i++){k.B(1.6,22,1.6,0x4a5a6a,-30+i*8.6,11,-25);G(k,3,.2,.8,0xfff4d8,-30+i*8.6,21.4,-14);GBEAM(k,-30+i*8.6,21,-14,0xfff4d8,20,2.4).material.opacity=.06}
    for(let i=0;i<7;i++)k.B(1,1.2,50,0x4a5a6a,-26+i*8.6,22,-2,{ns:true});
    const view=canvasPlane(40,8,300,60,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ac8f0');g.addColorStop(1,'#d8ecf8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#6a8a5a';c.fillRect(0,h*.5,w,h*.5);c.fillStyle='#dce8f0';for(let i=0;i<14;i++)c.fillRect(i*22,h*.45,14,h*.5);c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<14;i++)c.fillRect(i*22+3,h*.45,8,h*.5)},k.root,0,14,-25.4,0);
    /* 터빈-발전기 3기 + 난간 + 계단 + 케이블 */
    const rot=[];for(let i=0;i<3;i++){const x=-22+i*22,z=-10;k.B(14,.8,14,0x4a4e58,x,.4,z);const body=k.M(new THREE.CylinderGeometry(4.6,4.6,6,22),0x3a6aa8,x,4,z,0x0a1a3a);CYL(k,5,5,.5,0x8a8e98,x,1.2,z);CYL(k,5,5,.5,0x8a8e98,x,6.8,z);k.M(new THREE.CylinderGeometry(3,3,1.4,22),0x8a8e98,x,7.6,z,0x101018);
      const hub=new THREE.Group();hub.position.set(x,8.6,z);k.root.add(hub);for(let j=0;j<6;j++){const b=bx(hub,.6,.4,3.2,0xe8403a,0,0,0);b.rotation.y=j*PI/3;b.position.set(Math.sin(j*PI/3)*1.6,0,Math.cos(j*PI/3)*1.6)}rot.push(hub);
      for(let j=0;j<12;j++){const a=j/12*PI*2;k.B(.14,1.3,.14,0xf4d23a,x+Math.cos(a)*6.4,1.4,z+Math.sin(a)*6.4,{ns:true})}k.B(.14,.14,.14,0xf4d23a,x,1,z);G(k,2,.3,.3,0x6aff9a,x,5.4,z+4.7);
      k.B(2,.3,5,0x9aa0aa,x+8,.7,z+3);for(let s=0;s<5;s++)k.B(2,.3,.9,0x9aa0aa,x+8,.3+s*.35,z+4.4+s*.9,{ns:true});k.sign((i+1)+'호기',x,10.4,z,3,.8,'#fff','#2a4a8a',32)}
    /* 천장 크레인 + 수압관 + 밸브 + 배전반 */
    const cr=new THREE.Group();cr.position.set(0,17,-6);k.root.add(cr);bx(cr,70,.8,.8,0xf4d23a,0,0,0);bx(cr,1.2,1.6,3,0x3a3e48,0,-1,0);const hk=bx(cr,1.4,1.4,1.4,0xe8a83a,0,-2.6,0);const rope=bx(cr,.08,1,.08,0x2a2a32,0,-1.4,0);
    for(let i=0;i<3;i++){CYL(k,2.2,2.2,22,0x5a6a7a,-22+i*22,11,-20,0x08080a);for(let j=0;j<3;j++)CYL(k,2.5,2.5,.5,0x8a8e98,-22+i*22,4+j*7,-20);const wheel=CYL(k,.9,.9,.2,0xc8283a,-22+i*22,5,-17.6);wheel.rotation.x=PI/2}
    for(let i=0;i<5;i++){k.B(3,4.5,1.6,0x6a6e78,-26+i*3.3,2.25,-22);G(k,.4,.4,.1,[0x6aff9a,0xff4a4a,0xffd23f][i%3],-26+i*3.3,3.6,-21.1);G(k,.4,.4,.1,0x6aff9a,-27+i*3.3,2.6,-21.1)}
    k.sign('○○ 수력발전소  ·  1호기 정기 점검 (안전)',0,13,-24.4,24,1.6,'#fff','#2a4a8a',30);
    const gauge=SCREEN(k,8,4.5,-14,6,-3,0,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.fillStyle='#6aff9a';c.font='bold 17px monospace';c.fillText('출력  '+(228+Math.floor(Math.sin(T)*4))+' MW',8,28);c.fillStyle='#6ac8ff';c.fillText('유량  84 ㎥/s',8,54);c.fillStyle='#ffd23f';c.fillText('진동  정상 ✔',8,80);c.strokeStyle='#ff9ad0';c.beginPath();for(let x=0;x<w;x++){const y=h-22+Math.sin(x*.2+T*8)*8;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});
    /* 점검 엔지니어 : 안전모 · 형광 조끼 · 태블릿 · 청진봉 */
    const eng=[];for(let i=0;i<6;i++){const m=MAN(k,[0xf4a83a,0xf4f4f6,0x3a9ae8][i%3],0x2a3040,{hair:0x14100c});HELM(m,[0xf4d23a,0xf4f4f6][i%2]);VEST(m,0xff8a2a);m.g.position.set(-26+i*9.5,0,1+(i%2)*2);m.g.rotation.y=PI;eng.push(m);bx(m.g,.5,.34,.04,0x14141a,.15,1.0,-.3)}
    const wat=[];for(let i=0;i<60;i++)wat.push(SPH(k,.16,0x6ac8ff,0,0,0,0x1a5a9a,.8));
    k.ticks.push(T=>{gauge(T);rot.forEach((h,i)=>h.rotation.y=T*(1.4+i*.2));cr.position.x=Math.sin(T*.2)*16;const dd=Math.sin(T*.7)*.5;hk.position.y=-2.6+dd;rope.scale.y=2.4+dd;rope.position.y=-1.4+dd/2;eng.forEach((m,i)=>{m.aR.rotation.x=-1.2+Math.sin(T*2+i)*.2;m.aL.rotation.x=-.6});
      wat.forEach((w,i)=>{const t=(T*.8+i/60)%1;w.position.set(-22+(i%3)*22+Math.sin(i*3)*1.4,26-t*26,-22+t*10);w.material.opacity=.8*(1-t*.5)})});GFIN(k)});

  /* ================================================================ 엔지니어 · 초고층 내진 진동대 실험 (3-4) */
  W('en_shake_table',()=>{const k=init(GK('en_shake_table',90,60,32,0xb8bcc4,0xd8dce4,0x8a8e98,'stone',{pos:[16,14,30],look:[0,6,-10]},{hemi:1,sun:.7},0xd8dce4,{x:16,y:0,z:20,yaw:PI*1.15}));OPEN(k,['#5a6a82','#98a8be','#d8dee8']);FLOOR(k,320,260,0xa8acb4);TILE(k,90,56,'#b4b8c0','#a8acb4',45,0,.03,-4);
    /* 지진 시험동 : 강당 같은 거대 홀 + 반력벽 + 천장 크레인 */
    k.B(90,30,1.4,0x8a8e98,0,15,-32);for(let i=0;i<9;i++)k.B(1.6,30,2,0x6a6e78,-40+i*10,15,-31);for(let i=0;i<10;i++){G(k,3,.2,.8,0xfff4d8,-40+i*9,29,-20);}for(let i=0;i<4;i++)k.B(1.2,1.4,64,0x6a6e78,-30+i*20,30,-4,{ns:true});
    const crane=new THREE.Group();crane.position.set(0,26,-12);k.root.add(crane);bx(crane,90,.9,1,0xf4d23a,0,0,0);bx(crane,1.8,1.6,3,0x3a3e48,0,-1.2,0);const hook=bx(crane,.8,.8,.8,0xe8a83a,0,-5,0);const rope=bx(crane,.1,1,.1,0x2a2a32,0,-2.5,0);
    /* 진동대 : 거대 유압 플랫폼 + 액추에이터 + 바닥 피트 */
    k.B(26,.4,18,0x14141a,0,.2,-12);const plat=new THREE.Group();plat.position.set(0,1.4,-12);k.root.add(plat);bx(plat,20,1.6,14,0x6a6e78,0,0,0);for(let i=0;i<8;i++)bx(plat,.5,.1,14,0xf4d23a,-9+i*2.6,.85,0);
    const acts=[];for(const [x,z] of[[-12,-4],[-12,4],[12,-4],[12,4],[-4,-12.5],[4,-12.5]]){k.B(1.4,.6,1.4,0x3a3e48,x,.5,z-12+ (z>0?0:0));const a=k.M(new THREE.CylinderGeometry(.45,.45,3,10),0xe8403a,x,1.6,z-12,0x300808);acts.push(a)}
    /* 시험 구조물 : 20층 건물 모형 (코어 + 층 슬래브 + 기둥 + 가속도 센서) + 상부 TMD 추 */
    const bld=new THREE.Group();plat.add(bld);bx(bld,4,26,4,0x8a8e98,0,15,0);const slabs=[];for(let i=0;i<14;i++){bx(bld,9,.4,9,0xd8dce4,0,2.4+i*1.8,0);if(i<13)for(const x of[-4,4])for(const z of[-4,4])bx(bld,.4,1.6,.4,0xc8402a,x,3.2+i*1.8,z)}
    for(let i=0;i<14;i+=3){G(k,.4,.4,.4,[0x6aff9a,0xffd23f,0xff4a4a][i%3],0,0,0).visible=false}
    const tmd=new THREE.Group();tmd.position.set(0,0,0);bld.add(tmd);bx(tmd,1.6,1.6,1.6,0x3a3e48,0,28.4,0);for(const dx of[-2,2])bx(tmd,.1,2,.1,0x8a8e98,dx,29.4,0);
    const sensors=[];for(let i=0;i<14;i++){const s=G(k,.3,.3,.3,0x6aff9a,0,0,0);k.root.remove(s);bld.add(s);s.position.set(4.6,2.6+i*1.8,4.6);sensors.push(s)}
    /* 현장 : 센서 케이블 + 데이터 수집 랙 + 엔지니어 + 대형 모니터 */
    for(let i=0;i<5;i++){k.B(3,6,2,0x2a2e38,-30+i*3.4,3,6);for(let j=0;j<5;j++)G(k,.4,.1,.1,[0x6aff9a,0xff4a4a,0xffd23f][(i+j)%3],-30+i*3.4,1.2+j*1,7.05)}
    const gr=SCREEN(k,14,7,-14,16,-30,0,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 20px monospace';c.fillText('내진 진동대 실험  ·  규모 7.0 (JMA 파형)',12,28);for(let k2=0;k2<3;k2++){c.strokeStyle=['#6aff9a','#6ac8ff','#ff9ad0'][k2];c.beginPath();for(let x=0;x<w;x++){const y=70+k2*50+Math.sin(x*.07+T*6+k2)*Math.sin(x*.01+T)*18;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.fillStyle='#fff';c.font='15px monospace';c.fillText('층간변위각 1/150  ·  TMD 감쇠 62%',12,h-10)});
    const gr2=SCREEN(k,9,7,6,16,-30,0,(c,w,h,T)=>{c.fillStyle='#0a1218';c.fillRect(0,0,w,h);c.font='bold 17px monospace';c.fillStyle='#9ad8ff';c.fillText('변위 / 가속도',10,24);const a=Math.abs(Math.sin(T*6)),b=Math.abs(Math.sin(T*6+.6));c.fillStyle='#6aff9a';c.fillRect(20,h-20-a*120,30,a*120);c.fillStyle='#ffd23f';c.fillRect(70,h-20-b*90,30,b*90);c.fillStyle='#ff9ad0';c.fillRect(120,h-20-a*60,30,a*60)});
    k.sign('초고층 건물 내진 성능 검증',0,25,-31,30,2,'#fff','#c8402a',34);
    const eng=[];for(let i=0;i<7;i++){const m=MAN(k,[0xf4f4f6,0xe8a83a,0x3a9ae8][i%3],0x2a3040,{hair:[0x14100c,0x6a3a1a][i%2]});HELM(m,i%2?0xf4f4f6:0xf4d23a);VEST(m,0xff8a2a);m.g.position.set(-22+i*3.4,0,10+(i%2)*1.6);m.g.rotation.y=PI;eng.push(m);bx(m.g,.5,.34,.04,0x14141a,.15,1.0,-.3)}
    k.B(8,1,3,0x8a6a4a,20,.5,9);for(let i=0;i<3;i++)bx(k.root,1.4,.1,.9,0x14141a,18+i*1.8,1.1,9);k.npc(22,12,PI*1.1,'preach',true,46,GKOUT(0xf4f4f6,0x2a2a34,{jacket:0xf4f4f6}));
    const dust=[];for(let i=0;i<40;i++)dust.push(G(k,.2,.2,.2,0xd8d0c0,0,0,0));
    k.ticks.push(T=>{gr(T);gr2(T);const sh=Math.sin(T*6)*Math.sin(T*.7)*.9,sh2=Math.sin(T*5.3+1)*Math.sin(T*.5)*.4;plat.position.x=sh;plat.position.z=-12+sh2;bld.rotation.z=-sh*.045;bld.position.x=0;tmd.position.x=-sh*.9;tmd.children[0].position.x=-sh*.6;acts.forEach((a,i)=>a.scale.y=1+Math.sin(T*6+i)*.15);crane.position.x=Math.sin(T*.2)*10;hook.position.y=-5+Math.sin(T*.6)*.3;
      sensors.forEach((s,i)=>s.material.color.setHex(Math.abs(Math.sin(T*6+i*.4))>.8?0xff4a4a:0x6aff9a));eng.forEach((m,i)=>{m.aR.rotation.x=-1.1+Math.sin(T*2+i)*.2;m.aL.rotation.x=-.4});dust.forEach((d,i)=>{const t=(T*.5+i/40)%1;d.position.set(-9+(i*5.3)%18,1+t*5,-18+(i*3.1)%12);d.visible=Math.abs(sh)>.3})});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{dv_hackathon:'24시간 해커톤',dv_bug_zoo:'국립 버그 박물관',dv_commit_garden:'커밋 잔디밭',en_wind_tunnel:'풍동 실험실',en_bridge_contest:'막대 다리 하중 대회',en_crash_test:'충돌 시험장',en_turbine_hall:'수력발전 터빈홀',en_shake_table:'초고층 내진 진동대 실험'});
})();
