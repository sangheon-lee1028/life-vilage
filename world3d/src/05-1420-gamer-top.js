/* ===== 프로게이머 장면 4개: 감독 코칭(1~2) · 게임 예능 촬영(4~5) · 시즌 MVP(4) · 월드 챔피언십 우승(5) =====
 * 프로게이머답게: RGB 게이밍 데스크 · 듀얼 모니터의 게임 화면(미니맵·체력바·KDA) · 팀 유니폼 · 헤드셋 · 레이싱 의자 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const TEAM=0xc8102a,TEAM2=0x14141a;
  const JERSEY=(c)=>GKOUT(c||TEAM,0x14141a,{jacket:c||TEAM});
  const COACH=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0x14141a});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  /* 게임 화면: 3개 라인 맵 · 포탑 · 챔피언 · 체력바 · 미니맵 · KDA */
  const gameScr=(seed,kda)=>(c,w,h)=>{c.fillStyle='#0e2a1a';c.fillRect(0,0,w,h);c.strokeStyle='#c8b070';c.lineWidth=h*.05;c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.92,h*.08);c.stroke();c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.08,h*.08);c.lineTo(w*.92,h*.08);c.stroke();c.beginPath();c.moveTo(w*.08,h*.92);c.lineTo(w*.92,h*.92);c.lineTo(w*.92,h*.08);c.stroke();
    for(let i=0;i<8;i++){c.fillStyle=i%2?'#3a8aff':'#ff4a4a';c.beginPath();c.arc(w*(.15+((i*37+seed)%70)/100),h*(.2+((i*53+seed)%60)/100),h*.05,0,PI*2);c.fill();c.fillStyle='#3aff6a';c.fillRect(w*(.12+((i*37+seed)%70)/100),h*(.12+((i*53+seed)%60)/100),w*.06,h*.02)}
    c.fillStyle='rgba(0,0,0,.6)';c.fillRect(w*.74,h*.66,w*.24,h*.3);c.fillStyle='#3a8aff';c.fillRect(w*.76,h*.9,6,6);c.fillStyle='#ff4a4a';c.fillRect(w*.95,h*.68,6,6);c.fillStyle='rgba(0,0,0,.7)';c.fillRect(0,0,w,h*.1);c.fillStyle='#fff';c.font=`bold ${Math.round(h*.07)}px sans-serif`;c.fillText(kda||'KDA 7/1/9',w*.03,h*.08)};
  const station=(k,x,z,ry,rgb,seed,col)=>{const g=grp(k,x,0,z,ry);const b=Bx(g);b(1.8,.08,.9,0x14141a,0,.8,0);b(.08,.8,.8,0x14141a,-.86,.4,0,{ns:true});b(.08,.8,.8,0x14141a,.86,.4,0,{ns:true});const strip=G(1.8,.04,.04,0xff2a6a,0,.76,.46,g);rgb.push(strip);
    for(const dx of[-.48,.48]){b(.9,.55,.05,0x0a0a0a,dx,1.3,-.3,{ns:true});canvasPlane(.86,.5,172,100,gameScr(seed+(dx>0?17:0)),g,dx,1.3,-.27)}
    b(.8,.04,.26,0x2a2a32,0,.85,.1,{ns:true});const kb=G(.76,.02,.22,0x6af0ff,0,.875,.1,g);rgb.push(kb);b(.12,.04,.18,0x2a2a32,.6,.85,.12,{ns:true});
    const ch=grp(k,0,0,0);g.add(ch);ch.position.set(0,0,.9);const cb=Bx(ch);cb(.7,.12,.7,0x14141a,0,.5,0);cb(.7,1.2,.14,0x14141a,0,1.1,.3);cb(.2,1.2,.16,col||TEAM,-.26,1.1,.3,{ns:true});cb(.2,1.2,.16,col||TEAM,.26,1.1,.3,{ns:true});return g};
  const rgbTick=(arr,T)=>arr.forEach((m,i)=>m.material.color.setHSL(((T*.25)+i*.07)%1,1,.55));
  const logo=(k,x,y,z,w,h,txt,c1,c2)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=c1||'#14141a';c.fillRect(0,0,cw,ch);c.strokeStyle=c2||'#c8102a';c.lineWidth=ch*.08;c.beginPath();c.moveTo(cw*.08,ch*.85);c.lineTo(cw*.16,ch*.15);c.lineTo(cw*.24,ch*.85);c.stroke();c.fillStyle='#fff';const fs=Math.min(ch*.55,cw*.66/(txt.length*.62));c.font=`bold ${Math.round(fs)}px sans-serif`;c.textBaseline='middle';c.fillText(txt,cw*.3,ch*.55)},k.root,x,y,z);

  /* 🏆 우승컵: 받침 · 잘록한 목 · 벌어진 잔 · 손잡이 두 개 · 보석 */
  function trophy(P){
    const GOLD=new THREE.MeshPhongMaterial({color:0xf0b92a,emissive:0x4a3000,specular:0xfff2c0,shininess:80,side:THREE.DoubleSide}),DARK=new THREE.MeshLambertMaterial({color:0x1a1420});
    const O=(g,m,y)=>{const o=new THREE.Mesh(g,m);o.position.y=y||0;o.castShadow=true;P.add(o);return o};
    O(new THREE.CylinderGeometry(.62,.72,.45,24),DARK,.22);O(new THREE.CylinderGeometry(.5,.6,.14,24),GOLD,.52);
    O(new THREE.LatheGeometry([[.42,.58],[.16,.8],[.12,1.25],[.24,1.38],[.14,1.5],[.34,1.72],[.62,2.05],[.76,2.55],[.82,3.05],[.92,3.14],[.84,3.18],[.74,3.08],[.62,2.5],[.02,2.2]].map(([x,y])=>new THREE.Vector2(x,y)),32),GOLD);
    for(const d of[-1,1]){const h=O(new THREE.TorusGeometry(.46,.085,10,28,Math.PI*1.25),GOLD,2.5);h.position.x=d*.78;h.rotation.z=d>0?-Math.PI*.62:Math.PI*.37}
    O(new THREE.TorusGeometry(.79,.05,8,36),GOLD,2.72).rotation.x=Math.PI/2;
    const gem=O(new THREE.OctahedronGeometry(.19),new THREE.MeshPhongMaterial({color:0x4ac8ff,emissive:0x0a4a80,shininess:90}),2.5);gem.position.z=.8}

  /* 🐉 AR 드래곤 (앞쪽이 +x). 몸은 마디를 이어 물결치고, 날개는 두 번 꺾여 펄럭이며, 가끔 불을 뿜는다. 돌려 주는 함수에 시각(T)을 넣어 움직인다 */
  function buildDragon(P){
    const mat=(c,e,op)=>new THREE.MeshPhongMaterial({color:c,emissive:e,specular:0x9adfff,shininess:55,transparent:op!==undefined,opacity:op===undefined?1:op,side:THREE.DoubleSide});
    const BODY=mat(0x1a9ae0,0x083a66),BELLY=mat(0xffe39a,0x5a4210),BACK=mat(0x2a3ac8,0x0c1250),SKIN=mat(0x8a48f0,0x2e1070,.88),BONE=mat(0x3a7ae8,0x0e2a70),HORN=mat(0xfff0c0,0x6a5420),TOOTH=mat(0xffffff,0x555555);
    const EYE=new THREE.MeshBasicMaterial({color:0xfff23a}),PUPIL=new THREE.MeshBasicMaterial({color:0x14040a}),GLOW=new THREE.MeshBasicMaterial({color:0xff8a2a});
    const BALL=new THREE.SphereGeometry(1,20,14),CONE=new THREE.ConeGeometry(1,1,10),UP=new THREE.Vector3(0,1,0);
    const O=(p,g,m,x,y,z,sx,sy,sz)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(sx!==undefined)o.scale.set(sx,sy,sz);p.add(o);return o};
    /* a→b 로 뻗는 뼈·뿔·발톱: r1 은 a 쪽, r2 는 b 쪽 굵기 */
    const bone=(p,a,b,r1,r2,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),L=d.length();const o=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,L,8),m||BONE);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.normalize());p.add(o);return o};
    /* 몸통과 꼬리 */
    const N=56,segs=[];
    const rad=s=>s<.34?.42+.55*Math.sin(s/.34*PI/2):.97*Math.pow(1-(s-.34)/.66,1.15)+.07;
    for(let i=0;i<N;i++){const s=i/(N-1),r=rad(s),g=new THREE.Group();P.add(g);O(g,BALL,BODY,0,0,0,Math.max(r*1.3,.26),r,r*.92);
      if(s<.72)O(g,BALL,BELLY,0,-r*.3,0,Math.max(r,.2),r*.78,r*.72);
      if(i%3===1){const sp=O(g,CONE,BACK,-.1,r+r*.34,0,r*.22,r*.95,r*.09);sp.rotation.z=.55}
      segs.push({g,s,r})}
    const tip=new THREE.Group();P.add(tip);{const sh=new THREE.Shape();sh.moveTo(.3,0);sh.lineTo(-.5,.75);sh.quadraticCurveTo(-.55,.2,-1.5,0);sh.quadraticCurveTo(-.55,-.2,-.5,-.75);O(tip,new THREE.ShapeGeometry(sh),SKIN,0,0,0)}
    /* 머리 */
    const head=new THREE.Group();P.add(head);
    O(head,BALL,BODY,.35,.12,0,.8,.62,.6);
    bone(head,[.7,.12,0],[2.05,.02,0],.42,.22,BODY);O(head,BALL,BODY,2.05,.03,0,.3,.24,.27);
    for(const d of[-1,1]){
      O(head,BALL,BACK,2.18,.16,d*.14,.1,.08,.08);                                    // 콧구멍
      O(head,BALL,BACK,.85,.52,d*.36,.42,.14,.2).rotation.z=-.22;                       // 눈두덩
      O(head,BALL,EYE,.93,.34,d*.48,.17,.13,.09);O(head,BALL,PUPIL,.98,.34,d*.56,.035,.11,.03);
      bone(head,[.05,.55,d*.3],[-.75,1.15,d*.55],.2,.11,HORN);bone(head,[-.75,1.15,d*.55],[-1.75,1.3,d*.68],.11,.01,HORN);
      bone(head,[0,.2,d*.52],[-.85,.35,d*.95],.11,.01,HORN);bone(head,[.15,-.12,d*.52],[-.6,-.25,d*.98],.09,.01,HORN);
      bone(head,[1.85,.02,d*.26],[1.5,-.3,d*.75],.05,.03,HORN);bone(head,[1.5,-.3,d*.75],[.5,-.45,d*1.05],.03,.006,HORN);   // 수염
      for(let i=0;i<5;i++){const x=1.05+i*.22;bone(head,[x,-.16,d*(.33-i*.035)],[x+.02,-.4+(i%2)*.06,d*(.33-i*.035)],.05,.004,TOOTH)}
    }
    const jaw=new THREE.Group();jaw.position.set(.55,-.22,0);head.add(jaw);
    bone(jaw,[0,-.04,0],[1.3,-.12,0],.3,.14,BODY);bone(jaw,[0,-.18,0],[1.2,-.22,0],.2,.08,BELLY);
    for(const d of[-1,1])for(let i=0;i<4;i++){const x=.6+i*.2;bone(jaw,[x,.04,d*(.21-i*.025)],[x,.27,d*(.21-i*.025)],.045,.004,TOOTH)}
    const throat=O(jaw,BALL,GLOW,.55,.06,0,.34,.07,.16);
    /* 날개: 안쪽 마디와 바깥 마디가 따로 꺾인다 */
    const wing=(d)=>{const inner=new THREE.Group(),outer=new THREE.Group();P.add(inner);inner.add(outer);outer.position.set(.55,0,d*3);
      const mem=(p,draw)=>{const sh=new THREE.Shape();draw(sh);const g=new THREE.ShapeGeometry(sh,10);g.rotateX(PI/2);if(d<0)g.scale(1,1,-1);g.computeVertexNormals();O(p,g,SKIN,0,0,0)};
      mem(inner,sh=>{sh.moveTo(1,0);sh.lineTo(.55,3);sh.lineTo(-2.7,3.3);sh.quadraticCurveTo(-1.9,2.3,-2.9,1.6);sh.quadraticCurveTo(-2,1,-2.5,0)});
      mem(outer,sh=>{sh.moveTo(0,0);sh.quadraticCurveTo(.9,2.6,-.5,5);sh.quadraticCurveTo(-1,3.4,-2.6,3.7);sh.quadraticCurveTo(-2,2.2,-3.9,2);sh.quadraticCurveTo(-2.6,1,-3.25,.3)});
      bone(inner,[1,0,0],[.55,0,d*3],.24,.17);
      for(const [x,z] of[[-.5,5],[-2.6,3.7],[-3.9,2]])bone(outer,[0,0,0],[x,0,d*z],.11,.015);
      bone(inner,[.55,0,d*3],[-2.7,0,d*3.3],.08,.02);bone(outer,[0,0,0],[.55,.25,d*.45],.1,.005,HORN);
      return{inner,outer,d}};
    const wings=[wing(1),wing(-1)];
    /* 다리와 발톱 */
    const legs=[];for(const [s,big] of[[.27,.8],[.52,1]])for(const d of[-1,1]){const g=new THREE.Group();P.add(g);
      O(g,BALL,BODY,0,0,d*.12,.42*big,.55*big,.34*big);bone(g,[0,-.25*big,d*.18],[-.55*big,-1*big,d*.3],.22*big,.13*big,BODY);bone(g,[-.55*big,-1*big,d*.3],[.05,-1.4*big,d*.32],.14*big,.09*big,BODY);
      for(const o of[-1,0,1])bone(g,[.05,-1.4*big,d*.32],[.55*big,-1.55*big,d*.32+o*.22],.07*big,.004,HORN);legs.push({g,s,d})}
    /* 불길과 반짝이 */
    const add=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false});
    const flame=[];for(let i=0;i<110;i++)flame.push(O(P,BALL,add([0xfff2b0,0xffa028,0xff4a1a][i%3],.42),0,0,0,.1,.1,.1));
    const spark=[];for(let i=0;i<34;i++)spark.push(O(P,new THREE.BoxGeometry(.11,.11,.11),add(i%2?0x6af0ff:0xc88aff,.9),0,0,0));
    const at=(s,T)=>[3.2-s*11.4,1.7*Math.pow(Math.max(0,1-s/.3),1.6)+.42*Math.sin(s*8-T*3.2)*s,.75*Math.sin(s*6.5-T*2.4)*s*s];
    return T=>{
      for(const q of segs){const p=at(q.s,T),n=at(Math.min(1,q.s+.02),T);q.g.position.set(p[0],p[1],p[2]);q.g.rotation.set(0,Math.atan2(n[2]-p[2],p[0]-n[0]),Math.atan2(p[1]-n[1],p[0]-n[0]))}
      {const p=at(1,T),n=at(.97,T);tip.position.set(p[0],p[1],p[2]);tip.rotation.z=Math.atan2(n[1]-p[1],n[0]-p[0])}
      const h=at(0,T),breath=Math.max(0,Math.sin(T*1.1));
      head.position.set(h[0],h[1]+.05,h[2]);head.rotation.set(0,Math.sin(T*.8)*.16,.05+Math.sin(T*1.6)*.07);
      jaw.rotation.z=-.14-breath*.42;throat.visible=breath>.15;
      for(const w of wings){const f=Math.sin(T*3);const root=at(.3,T);w.inner.position.set(root[0],root[1]+.55,root[2]+w.d*.6);w.inner.rotation.x=-w.d*(.3+f*.42);w.outer.rotation.x=-w.d*Math.sin(T*3-1)*.45}
      for(const l of legs){const p=at(l.s,T),r=rad(l.s);l.g.position.set(p[0],p[1]-r*.35,p[2]+l.d*r*.7);l.g.rotation.z=Math.sin(T*3+l.s*9)*.1-.1}
      head.updateMatrix();
      flame.forEach((f,i)=>{const u=(T*1.5+i/110)%1,q=i*2.39,sp=u*u*1.25;f.visible=breath>.2;f.position.set(2.2+u*4.8,-.2-u*.5+Math.sin(q+T*7)*sp,Math.cos(q+T*5)*sp).applyMatrix4(head.matrix);const k2=(.12+u*.55)*(1-u*.45)*Math.min(1,breath*1.6);f.scale.set(k2*1.3,k2,k2)});
      spark.forEach((c,i)=>{const u=(T*.45+i/34)%1,p=at(.45+.55*((i*7)%34)/34,T),q=i*2.39;c.position.set(p[0]-u*3,p[1]+Math.sin(q)*(.6+u*1.4),p[2]+Math.cos(q)*(.6+u*1.4));c.rotation.set(T*3+i,T*2,i);const k2=1-u;c.scale.set(k2,k2,k2)})}}

  /* ===== 🎧 1~2단계: 감독 코칭 — 게이밍 하우스 연습실, 리플레이 분석 ===== */
  (function(){
    const k=init(GK('gamer_coaching',24,16,6,0x14141a,0x1a1a24,0xc8102a,'carpet',{pos:[12,6.5,11],look:[0,1.4,-2.4]},{hemi:.55,sun:.25},0x0a0a10));const{B,M,zb}=k;const rgb=[];
    logo(k,-7,4.4,zb+.2,6,1.4,'NOVA GAMING');
    B(8,4.4,.15,0x0a0a0a,3,2.8,zb+.2,{ns:true});canvasPlane(7.8,4.2,780,420,(c,w,h)=>{gameScr(5,'REPLAY · 23:41 한타')(c,w,h);c.strokeStyle='#ffe27a';c.lineWidth=8;c.setLineDash([20,12]);c.beginPath();c.moveTo(w*.2,h*.7);c.quadraticCurveTo(w*.45,h*.3,w*.7,h*.35);c.stroke();c.setLineDash([]);c.fillStyle='#ffe27a';c.beginPath();c.moveTo(w*.7,h*.35);c.lineTo(w*.64,h*.3);c.lineTo(w*.66,h*.42);c.fill();c.beginPath();c.strokeStyle='#ff4a4a';c.arc(w*.5,h*.45,60,0,PI*2);c.stroke()},k.root,3,2.8,zb+.3);
    for(let i=0;i<5;i++){const x=-8+i*4;station(k,x,-.6,PI,rgb,i*11,TEAM);k.npc(x,.3,0,'sit',i!==2,18+i,JERSEY());B(.36,.12,.36,0x14141a,x+.6,1.45,-.9,{ns:true})}
    k.npc(-1,-3.6,0,'wave',true,38,COACH());const pen=G(.04,.04,.5,0xffe27a,-.6,1.5,-3.4,k.root);k.npc(2.4,-3.4,face(2.4,-3.4,3,-7),'idle',false,30,GKOUT(0x2a2a32,0x2a2a32));B(.4,.5,.04,0x14141a,2.8,1.2,-3.2,{ns:true});
    B(3,2,.08,0xf4f4f6,-8,2.2,zb+.2,{ns:true});k.sign('밴픽 · 1세트',-8,3,zb+.26,2.6,.4,'#14141a','#f4f4f6',18);for(let i=0;i<10;i++)G(.36,.36,.02,i<5?0x3a8aff:0xff4a4a,-9.2+(i%5)*.6,2.3-Math.floor(i/5)*.6,zb+.26,k.root);
    for(let i=0;i<10;i++)k.M(new THREE.CylinderGeometry(.06,.06,.22,8),[0x3aff6a,0x3a8aff][i%2],-9+i*.3,.9,3);B(3.4,.8,.8,0x2a2a32,-7.6,.4,3);
    for(let i=0;i<12;i++){const s=G(.9,.06,.06,0xff2a6a,-11+i*2,5.6,zb+.3,k.root);rgb.push(s)}
    k.lamp(0,4,0,0x8a6aff,.8,20);
    k.ticks.push((T)=>{rgbTick(rgb,T);pen.position.x=-.6+Math.sin(T*2)*.3});
    GFIN(k);
  })();

  /* ===== 📺 4~5단계: 게임 예능 촬영 — 반응속도 대결 · 퀴즈 버저 · 웃음 자막 ===== */
  (function(){
    const k=init(GK('gamer_variety',30,20,8,0x3a2a5a,0x1a0e2a,0xff4ad8,'carpet',{pos:[16,8,14],look:[0,1.8,-3]},{hemi:.85,sun:.4},0x14081e));const{B,M,zb}=k;const rgb=[];
    canvasPlane(14,4.4,1400,440,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#ff4ad8');g.addColorStop(1,'#4ac8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 130px sans-serif';c.textAlign='center';c.fillText('겜잘알 대결',w/2,200);c.font='bold 60px sans-serif';c.fillText('프로게이머 vs 연예인 · 반응속도 챌린지',w/2,320)},k.root,0,4.6,zb+.2);
    station(k,-4,-3,0,rgb,3,TEAM);station(k,4,-3,0,rgb,9,0x3a6ae8);lift(k.npc(-4,-3.9,PI,'sit',true,24,JERSEY()),0);k.npc(4,-3.9,PI,'sit',false,26,GKOUT(0xffd23f,0x14141a));
    const rx=[];for(const x of[-4,4]){B(2.4,1,.1,0x0a0a0a,x,3.1,-4.6,{ns:true});rx.push([G(2.2,.8,.04,0x3aff6a,x,3.1,-4.54,k.root),x])}
    k.sign('VS',0,3.1,-4.6,1.2,.8,'#fff','#ff4ad8',50);
    const buz=[];for(let i=0;i<4;i++){const x=-6+i*4;B(1.2,1,1,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i],x,.5,0);buz.push(k.M(new THREE.CylinderGeometry(.35,.35,.2,14),0xff2a2a,x,1.1,0));k.npc(x,1,PI,'cheers',i%2===0,24+i*3,i%2?GKOUT(PAL[i+3],0x14141a):JERSEY())}
    const mc=k.npc(10,-1,face(10,-1,0,0),'wave',true,36,SUIT(0xff4ad8,0x14141a));B(.04,.4,.04,0x14141a,9.7,1.4,-.8,{ns:true});
    for(let i=0;i<3;i++){const x=-10+i*10;B(.06,1.6,.06,0x3a3a42,x,.8,6,{ns:true});B(.6,.5,.8,0x14141a,x,1.8,6,{ns:true})}
    const aud=[];for(let r=0;r<3;r++)for(let c=0;c<14;c++)aud.push({x:-13+c*2,y:r*.4,z:7.4+r*1.4,yaw:PI,top:PAL[(c+r)%8],bottom:0x14141a,ph:c+r});PEOPLE(k,aud,{anim:'cheer'});for(let r=1;r<3;r++)B(27.4,r*.4,1.4,0x2a1a44,0,r*.2,7.4+r*1.4,{ns:true});
    const subs=['ㅋㅋㅋㅋ','반응속도 0.12초?!','이게 프로다','실화냐','ㄷㄷㄷ','레전드 컨트롤'].map((t,i)=>{const w=Math.max(2,t.length*.42+.6);return canvasPlane(w,.7,Math.round(w*80),56,(c,cw,ch)=>{c.fillStyle='#ffe27a';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.strokeStyle='#14141a';c.lineWidth=8;c.strokeText(t,cw/2,44);c.fillText(t,cw/2,44)},k.root,0,0,-1)});
    for(let i=0;i<10;i++){const s=G(2.4,.08,.08,0xff4ad8,-12+i*2.6,7.2,zb+.4,k.root);rgb.push(s)}
    k.ticks.push((T)=>{rgbTick(rgb,T);const u=(T%3)/3;rx.forEach(([m,x],i)=>m.material.color.setHex(u<.6?0xff2a2a:(i===0?0x3aff6a:0xff2a2a)));buz.forEach((b,i)=>{b.position.y=1.1-(Math.sin(T*3+i*1.6)>.85?.1:0)});subs.forEach((s,i)=>{const v=((T*.18+i/subs.length)%1);s.position.set(-8+((i*37)%16),2+v*3.6,-1+((i*13)%3));s.visible=v<.85})});
    GFIN(k);
  })();

  /* ===== 🏅 4단계 전용: 시즌 MVP — 리그 스튜디오, 내 스탯이 LED를 덮는다 ===== */
  (function(){
    const k=init(GK('gamer_mvp',34,24,12,0x0a0a12,0x05050a,0xc8102a,'concrete',{pos:[18,9,18],look:[0,3,-4]},{hemi:.6,sun:.25},0x030308));const{B,M,zb}=k;const rgb=[];
    B(26,9,.3,0x05050a,0,5.6,zb+.3,{ns:true});canvasPlane(25,8.6,1250,430,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#3a0a14');g.addColorStop(1,'#0a0a1a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#c8102a';c.fillRect(0,0,16,h);c.fillStyle='#fff';c.font='bold 100px sans-serif';c.fillText('SEASON MVP',60,130);c.fillStyle='#ffe27a';c.font='bold 70px sans-serif';c.fillText('NOVA · ○○○ (MID)',60,230);c.fillStyle='#fff';c.font='bold 48px sans-serif';c.fillText('KDA 8.4   ·   킬 관여 78%   ·   POG 14회',60,320);c.fillStyle='#3aff6a';for(let i=0;i<12;i++)c.fillRect(760+i*36,400-i*20-((i*13)%30),26,i*20+((i*13)%30))},k.root,0,5.6,zb+.48);
    B(14,1,6,0x14141a,0,.5,-6);const edge=G(14.2,.08,6.2,0xc8102a,0,.97,-6,k.root);rgb.push(edge);
    lift(k.npc(0,-5.6,0,'wave',true,23,JERSEY()),1);const tro=grp(k,1.2,1,-5.6);const tc=new THREE.Mesh(new THREE.OctahedronGeometry(.45),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a5010}));tc.position.y=1.4;tro.add(tc);Bx(tro)(.4,.8,.4,0x14141a,0,.4,0,{ns:true});
    for(let i=0;i<4;i++)lift(k.npc(-5+i*2.2+(i>1?2.2:0),-7,face(-5+i*2.2+(i>1?2.2:0),-7,0,-5.6),'cheers',i%2===0,21+i,JERSEY()),1);
    const holo=grp(k,-9,1,-4);const hb=Bx(holo);const HC=0x6af0ff;hb(.8,1.4,.5,HC,0,1.6,0,{ns:true});hb(.6,.6,.6,HC,0,2.6,0,{ns:true});hb(.2,1.6,.2,HC,.6,1.8,0,{ns:true}).rotation.z=-.6;hb(1.6,.08,.08,0xffe27a,1.2,2.6,0,{ns:true});holo.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.55}});k.M(new THREE.CylinderGeometry(1.2,1.2,.1,20),0x6af0ff,-9,1,-4,0x2a6a8a);
    const fans=[];for(let r=0;r<6;r++)for(let c=0;c<18;c++)fans.push({x:-17+c*2+(r%2)*.6,y:r*.35,z:2+r*1.5,yaw:PI,top:(c+r)%3?TEAM:0xf4f4f6,bottom:0x14141a,ph:c*.4+r});PEOPLE(k,fans,{anim:'cheer'});for(let r=0;r<6;r++)B(36,r*.35+.1,1.5,0x14141a,0,r*.17,2+r*1.5,{ns:true});
    for(let i=0;i<8;i++){const p=fans[i*11];k.sign('○○○ MVP',p.x,p.y+2.4,p.z-.2,1.4,.5,'#fff','#c8102a',20)}
    for(let i=0;i<10;i++){const s=G(2.4,.1,.1,0xc8102a,-12+i*2.7,11,-2,k.root);rgb.push(s)}const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-12+i*4.8,11.5,-5,[0xc8102a,0xffffff][i%2],11,1.4));
    k.ticks.push((T)=>{rgbTick(rgb,T);tro.rotation.y=T;holo.rotation.y=T*.6;bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.8+i)*.4)});
    GFIN(k);
  })();

  /* ===== 🐉 5단계 전용: 월드 챔피언십 우승 — 돔 경기장, AR 드래곤, 우승컵 ===== */
  (function(){
    const k=init(GK('gamer_worlds',58,40,28,0x0a0a12,0x05050a,0x3a6ae8,'concrete',{pos:[20,13,19],look:[0,4,-6]},{hemi:.55,sun:.2},0x020206));const{B,M,zb}=k;const rgb=[];k.o.wide=1;   // 용과 무대가 다 보이게 주인공 쪽으로 당기지 않는다
    k.ticks.push(()=>{if(scene.background.setHex)scene.background.setHex(0x020206);scene.fog.color.setHex(0x020206)});   // 바닥 밖으로 낮 하늘이 보이지 않게

    B(18,1.6,10,0x14141a,0,.8,-6);const edge=G(18.2,.1,10.2,0x3a6ae8,0,1.5,-6,k.root);rgb.push(edge);
    for(let i=0;i<5;i++)station(k,-6+i*3,-9,0,rgb,i*7,TEAM).position.y=1.6;
    const cup=grp(k,0,1.6,-4.2);trophy(cup);
    for(let i=0;i<5;i++){const x=-3+i*1.5;lift(k.npc(x,-5.6,0,i===2?'wave':'clap',i!==1,22+i,JERSEY()),1.6)}
    for(const x of[-19,19]){B(10,6,.4,0x0a0a12,x,9,-14);canvasPlane(9.6,5.6,960,560,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a4a');g.addColorStop(1,'#3a0a14');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 90px sans-serif';c.textAlign='center';c.fillText('WORLD',w/2,190);c.fillText('CHAMPIONS',w/2,300);c.fillStyle='#fff';c.font='bold 64px sans-serif';c.fillText('NOVA GAMING',w/2,430)},k.root,x,9,-13.78)}
    logo(k,0,13,zb+1,14,3,'NOVA · WORLDS','#0a0a1a','#ffe27a');
    const stands=[];for(let r=0;r<7;r++){const a=24+r*1.6,b=15+r*1.3;for(let i=0;i<70+r*6;i++){const t=i/(70+r*6)*PI*2,x=Math.cos(t)*a,z=Math.sin(t)*b-2;if(z<-12||z>6)continue;if(i%2===0)stands.push({x,y:r*.9,z,yaw:Math.atan2(-x,-(z+2)),top:[TEAM,0x3a6ae8,0xf4f4f6,0xffd23f][(i+r)%4],bottom:0x14141a,ph:t*8+r});}}PEOPLE(k,stands,{anim:'wave'});
    /* 관중석 계단: 줄마다 끊김 없는 띠 (윗면 + 앞벽) */
    for(let r=1;r<7;r++){const a=24+r*1.6,b=15+r*1.3,h=r*.9,v=[];const P=(t,d,y)=>[Math.cos(t)*(a+d),y,Math.sin(t)*(b+d)-2];const Q=(p,q,s,u)=>v.push(...p,...q,...s,...p,...s,...u);for(let i=0;i<120;i++){const t=i/120*PI*2,t2=(i+1)/120*PI*2,z=Math.sin(t)*b-2;if(z<-13.4||z>7.6)continue;Q(P(t,-.8,h),P(t2,-.8,h),P(t2,.8,h),P(t,.8,h));Q(P(t,-.8,0),P(t2,-.8,0),P(t2,-.8,h),P(t,-.8,h))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();k.root.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x14141a,side:THREE.DoubleSide})))}
    const dragon=grp(k,0,14,-4);dragon.name='dragon';const fly=buildDragon(dragon);
    const conf=[];for(let i=0;i<160;i++)conf.push(G(.2,.03,.14,[0xffd23f,0x3a6ae8,0xffffff,TEAM][i%4],0,0,0,k.root));
    const bm=[];for(let i=0;i<12;i++){const t=i/12*PI*2;bm.push(GBEAM(k,Math.cos(t)*22,26,Math.sin(t)*14-2,[0x3a6ae8,0xffe27a,0xffffff][i%3],26,2.2))}
    k.ticks.push((T)=>{rgbTick(rgb,T);cup.position.y=1.6+Math.abs(Math.sin(T*1.5))*.8;cup.rotation.y=T*.5;const a=T*.35;dragon.position.set(Math.cos(a)*16,13+Math.sin(T*.9)*2,-4+Math.sin(a)*9);dragon.rotation.y=-a-PI/2;fly(T);
      conf.forEach((c,i)=>{const u=((T*.14+i/160)%1),q=i*2.39,r=1+(i%13)*1.6;c.position.set(Math.cos(q)*r,24-u*23,-4+Math.sin(q)*r*.6);c.rotation.set(T*3+i,T+i,i)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.5;b.rotation.x=Math.cos(T*.5+i)*.4})});
    GFIN(k);
  })();
})();
