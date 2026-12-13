/* ===== 운동선수 전용 대형 장면 8곳: 월드컵 결승·우승 · 월드시리즈·명예의 전당 · NBA 파이널·영구결번식 · 올림픽 수영장·시상식 =====
 * 세계적인 대회처럼 보이도록 크게: 수백 명의 관중(파도타기), 조명탑, 전광판, 불꽃놀이, 꽃가루. */
(function(){
  const PI=Math.PI;
  const FAN=[0xe8403a,0xe8403a,0xe8403a,0x3a6ae8,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0x2a2a3a,0xe88a3a];
  /* 관중석: 층층이 쌓인 계단 + 수백 명의 관중(파도타기) */
  function crowdTier(k,o){   /* 사람 모양 관중(PEOPLE)이 계단식으로 앉아 파도타기를 한다 */
    const rows=o.rows,gap=o.gap||.74,per=Math.floor(Math.abs(o.to-o.from)/gap),pal=o.pal||FAN,l=[];
    for(let r=0;r<rows;r++){const y=o.y0+r*o.rise,off=r*o.step;
      if(o.axis==='z')k.B(Math.abs(o.to-o.from)+.6,o.rise+.2,o.step+.1,0x5a5a68,(o.from+o.to)/2,y-.1,o.fixed-off,{ns:true});
      else k.B(o.step+.1,o.rise+.2,Math.abs(o.to-o.from)+.6,0x5a5a68,o.fixed-off,y-.1,(o.from+o.to)/2,{ns:true});
      for(let i=0;i<per;i++){const cc=o.from+(o.to>o.from?1:-1)*(i+.5)*gap,x=o.axis==='z'?cc:o.fixed-off,z=o.axis==='z'?o.fixed-off:cc;
        const yaw=o.axis==='z'?(o.fixed>0?PI:0):(o.fixed>0?-PI/2:PI/2);l.push({x,y:y+.05,z,yaw,top:pal[(i*7+r*13+((i*r)%5))%pal.length],bottom:0x2a2a38,ph:cc*.22+r*.5})}}
    return PEOPLE(k,l,{anim:'wave'})}
  /* 조명탑 */
  function tower(k,x,z,h,c){k.B(.5,h,.5,0x6a6a74,x,h/2,z,{ns:true});k.B(3.2,2,.4,0x2a2a32,x,h+.8,z,{ns:true});for(let i=0;i<3;i++)for(let j=0;j<2;j++)glow(.8,.7,.1,c||0xfff4d8,x-1+i*1,h+.4+j*.9,z+.26,k.root);k.lamp(x,h,z+1,c||0xfff4d8,.55,34)}
  /* 꽃가루 */
  function confetti(k,o){const N=o.n||300;const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.02,.08),new THREE.MeshBasicMaterial({color:0xffffff}),N);const d=new THREE.Object3D(),col=new THREE.Color();const b=[];const pal=o.pal||[0xff4a6a,0xffd23f,0x4ac8ff,0xffffff,0x6aff8a,0xff8a3a];for(let i=0;i<N;i++){b.push([o.x+(Math.random()-.5)*o.w,Math.random()*o.h,o.z+(Math.random()-.5)*o.d,Math.random()*6,.5+Math.random()*.8]);col.setHex(pal[i%pal.length]);im.setColorAt(i,col)}im.frustumCulled=false;k.root.add(im);
    const upd=(T)=>{for(let i=0;i<N;i++){const q=b[i];const y=((q[1]-T*q[4]*1.6)%o.h+o.h)%o.h;d.position.set(q[0]+Math.sin(T*1.5+q[3])*.5,y,q[2]);d.rotation.set(T*3+q[3],T*2,T);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true};upd(0);(k.ticks=k.ticks||[]).push(upd)}
  /* 불꽃놀이 */
  function fireworks(k,o){const bursts=[];const pal=[0xff4a6a,0xffd23f,0x4ac8ff,0x6aff8a,0xff8aff,0xffffff];for(let b=0;b<o.n;b++){const g=new THREE.Group();g.position.set(o.x+(Math.random()-.5)*o.w,o.y+Math.random()*o.h,o.z);k.root.add(g);const ps=[];for(let i=0;i<22;i++){const m=glow(.28,.28,.28,pal[b%pal.length],0,0,0,g);const a=i/22*PI*2,e=(i%3)*.5-.4;ps.push([m,Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)])}bursts.push({g,ps,ph:b*1.3+Math.random()})}
    (k.ticks=k.ticks||[]).push((T)=>{for(const bu of bursts){const p=((T*.45+bu.ph)%2.2)/2.2;const r=p*o.r;for(const q of bu.ps){q[0].position.set(q[1]*r,q[2]*r-p*p*2,q[3]*r);q[0].scale.setScalar(Math.max(.05,1-p))}bu.g.visible=p<.85}})}
  /* 선수 달리기 (경기 중) */
  const RUN=(k,paths,sp,teamA,teamB)=>paths.forEach((p,i)=>addNpc(k.o,0,0,0,{path:p,sp:sp+(i%3)*.4,d:i*2.5,age:24+i%8,male:true,outfit:i%2?teamA:teamB}));
  const KIT=(a,b)=>GKOUT(a,b||0xf4f4f6);
  const ref=()=>GKOUT(0xf4d83a,0x1a1a22);
  const fin=(k)=>{k.o.tick=(T)=>{for(const f of k.ticks)f(T)}};
  const pitchTex=(w,h,pw,ph,bands,line)=>canvasPlane(w,h,pw,ph,(c,cw,ch)=>{for(let i=0;i<bands;i++){c.fillStyle=i%2?'#2f8a3a':'#3a9a46';c.fillRect(i*cw/bands,0,cw/bands+1,ch)}c.strokeStyle='#f4f4f4';c.lineWidth=5;c.strokeRect(14,14,cw-28,ch-28);c.beginPath();c.moveTo(cw/2,14);c.lineTo(cw/2,ch-14);c.stroke();c.beginPath();c.arc(cw/2,ch/2,ch*.14,0,PI*2);c.stroke();c.strokeRect(14,ch*.25,cw*.15,ch*.5);c.strokeRect(cw-14-cw*.15,ch*.25,cw*.15,ch*.5);c.strokeRect(14,ch*.38,cw*.06,ch*.24);c.strokeRect(cw-14-cw*.06,ch*.38,cw*.06,ch*.24)},null);
  const flat=(m,y,x,z)=>{m.rotation.x=-PI/2;m.position.set(x,y,z);return m};
  /* ================= ⚽ 월드컵 결승전 ================= */
  (function(){
    const k=GK('worldcup_final',44,30,20,0x2f8a3a,0x1a2036,0x2a2a3a,'grass',{pos:[27,17,26],look:[-2,1,-3]},{hemi:.9,sun:.35},0x0c1020);const {B,M,root}=k;
    const pt=pitchTex(26,16,960,590,12);root.add(pt);flat(pt,.05,0,1);
    for(const sx of[-1,1]){B(.1,2.4,6.4,0xf4f4f6,sx*13,1.2,1,{ns:true});B(.1,.1,6.4,0xf4f4f6,sx*13,2.4,1,{ns:true});B(2,2.4,.06,0xcfe8ff,sx*14,1.2,1,{ns:true}).material=new THREE.MeshBasicMaterial({color:0xe8f4ff,transparent:true,opacity:.25})}
    for(let i=0;i<14;i++)glow(2,.7,.12,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i%4],-12+i*1.9,.4,9.7,root);
    k.sign('월드컵 결승전',0,.4,9.78,6,.55,'#fff','#1a2a5a',30);
    crowdTier(k,{axis:'z',fixed:-7.8,from:-21,to:21,rows:11,y0:.4,rise:.66,step:.66});crowdTier(k,{axis:'x',fixed:-14.2,from:-7,to:10,rows:11,y0:.4,rise:.66,step:.66});
    const sb=canvasPlane(10,3.2,640,200,(c,cw,ch)=>{c.fillStyle='#0a1228';c.fillRect(0,0,cw,ch);c.fillStyle='#ffd23f';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('월드컵 결승전',cw/2,50);c.fillStyle='#fff';c.font='bold 80px monospace';c.fillText('2 : 2',cw/2,140);c.fillStyle='#4ac8ff';c.font='24px sans-serif';c.fillText('연장 전반 118분',cw/2,182)},root,0,13.4,-14.6);B(10.4,3.6,.4,0x2a2a32,0,13.4,-14.9,{ns:true});
    for(const [x,z] of[[-21,-14],[21,-14],[21,12],[-20,12]])tower(k,x,z,14,0xfff4d8);
    RUN(k,[[[-6,-2],[6,-2],[6,4],[-6,4]],[[-8,0],[8,0],[8,5],[-8,5]],[[-4,-4],[4,4],[-4,4],[4,-4]],[[-10,2],[10,2],[10,-2],[-10,-2]],[[-2,-5],[2,6],[-2,6],[2,-5]],[[-12,-3],[12,-3],[12,6],[-12,6]],[[0,-5],[10,5],[0,5],[-10,-5]],[[-6,5],[6,-4],[-6,-4],[6,5]]],3,KIT(0xe8403a),KIT(0x2a5ae8));
    addNpc(k.o,.5,1.6,PI*.3,{pose:'idle',age:42,male:true,outfit:ref()});
    const ball=M(new THREE.SphereGeometry(.3,12,10),0xffffff,0,.4,1);k.ticks=k.ticks||[];k.ticks.push((T)=>{ball.position.set(Math.sin(T*.7)*8,.4+Math.abs(Math.sin(T*5))*.5,1.4+Math.sin(T*.5)*2.5)});
    fireworks(k,{n:5,x:0,z:-13,y:14,w:30,h:4,r:3.6});
    fin(k);
  })();
  /* ================= 🏆 월드컵 우승 세리머니 ================= */
  (function(){
    const k=GK('worldcup_trophy',40,28,18,0x2f8a3a,0x1a2036,0x2a2a3a,'grass',{pos:[24,12,22],look:[-.6,2.2,-4]},{hemi:1,sun:.4},0x0c1020);const {B,M,root}=k;
    B(14,.3,8,0x1a3a7a,0,.25,-2,{ns:true});B(12,.3,6,0x2a4a9a,0,.55,-2,{ns:true});B(10,.3,4,0x3a5ac8,0,.85,-2,{ns:true});
    B(18,.05,10,0xc83a4a,0,.06,5,{ns:true});
    M(new THREE.CylinderGeometry(.6,.9,.5,16),0x2a6a3a,0,1.3,-2);M(new THREE.CylinderGeometry(.35,.55,1.6,16),0xffd23f,0,2.35,-2,0x6a5000);M(new THREE.SphereGeometry(.85,18,14),0xffd23f,0,3.6,-2,0x6a5000);
    const sp=glow(.5,.5,.5,0xfff8c0,0,4.6,-2,root);k.lamp(0,5,-1,0xffe8a0,1.3,16);
    k.sign('월드컵 챔피언',0,9,-13.6,12,1.6,'#ffe8a0','#1a2a6a',72);B(12.8,2.2,.4,0xd8b84a,0,9,-13.7,{ns:true});
    crowdTier(k,{axis:'z',fixed:-8.6,from:-19,to:19,rows:8,y0:.4,rise:.68,step:.68});crowdTier(k,{axis:'x',fixed:-13.2,from:-8,to:9,rows:8,y0:.4,rise:.68,step:.68});
    for(const [x,z] of[[-19,-12],[19,-12]])tower(k,x,z,12,0xfff4d8);
    for(let i=0;i<6;i++){const x=-7+i*2.8;B(.1,4,.1,0xcfcfd8,x,2.2,-7.6,{ns:true});canvasPlane(1.2,.8,120,80,(c,cw,ch)=>{c.fillStyle=['#fff','#2a4a9a','#c83a3a','#3a8a4a','#f4d83a','#2a2a2a'][i];c.fillRect(0,0,cw,ch);c.fillStyle=['#c83a3a','#f4e8a8','#fff','#fff','#2a4a9a','#d8b84a'][i];c.beginPath();c.arc(cw/2,ch/2,22,0,PI*2);c.fill()},root,x+.65,3.8,-7.5)}
    const W=KIT(0xc83a3a);for(let i=0;i<9;i++)addNpc(k.o,-5.2+i*1.3,-2+(i%2)*1.2,PI*(.9+(i%3)*.07),{job:'축구선수',tint:true,pose:i%3===0?'cheers':'wave',age:24+i,male:true,outfit:i%2?KIT(0xc83a3a):KIT(0xc83a3a,0xc83a3a)});
    addNpc(k.o,0,.8,PI,{job:'축구선수',tint:true,pose:'cheers',age:30,male:true,outfit:KIT(0xc83a3a)});
    confetti(k,{x:0,z:0,w:26,d:16,h:14,n:420});fireworks(k,{n:6,x:0,z:-13,y:12,w:30,h:4,r:4});
    k.ticks.push((T)=>{sp.scale.setScalar(1+Math.sin(T*6)*.3)});fin(k);
  })();
  /* ================= ⚾ 월드시리즈 ================= */
  (function(){
    const k=GK('world_series',44,34,20,0x4a8a3a,0x1a2036,0x2a2a3a,'grass',{pos:[27,17,28],look:[-2,.5,-2]},{hemi:.9,sun:.35},0x0c1020);const {B,M,root}=k;
    const field=canvasPlane(30,30,640,640,(c,cw,ch)=>{c.fillStyle='#2f8a3a';c.fillRect(0,0,cw,ch);for(let i=0;i<14;i++){c.fillStyle=i%2?'#2a7a34':'#369a42';c.fillRect(0,i*ch/14,cw,ch/14)}c.fillStyle='#c8905a';c.beginPath();c.moveTo(cw/2,ch*.84);c.lineTo(cw*.74,ch*.58);c.lineTo(cw/2,ch*.32);c.lineTo(cw*.26,ch*.58);c.closePath();c.fill();c.fillStyle='#3a9a46';c.beginPath();c.moveTo(cw/2,ch*.78);c.lineTo(cw*.68,ch*.58);c.lineTo(cw/2,ch*.38);c.lineTo(cw*.32,ch*.58);c.closePath();c.fill();c.fillStyle='#c8905a';c.beginPath();c.arc(cw/2,ch*.58,24,0,PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(cw/2,ch*.84);c.lineTo(cw*.04,ch*.42);c.moveTo(cw/2,ch*.84);c.lineTo(cw*.96,ch*.42);c.stroke();c.fillStyle='#fff';for(const [x,y] of[[.5,.84],[.74,.58],[.5,.32],[.26,.58]])c.fillRect(cw*x-9,ch*y-9,18,18)},root);flat(field,.05,0,-2);
    for(let i=0;i<22;i++){const a=PI*(.12+.76*i/21),x=Math.cos(a)*16*-1+0,z=-Math.sin(a)*17+9}
    B(44,3.4,.8,0x1a4a2a,0,1.7,-13);B(.8,3.4,34,0x1a4a2a,-17.6,1.7,0);k.sign('월드시리즈 · 7차전',0,7.4,-16.6,12,2.2,'#ffe8a0','#12286a',60);B(12.6,2.6,.4,0x2a2a32,0,7.4,-16.8,{ns:true});
    for(let i=0;i<21;i++)glow(1.4,.8,.1,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i%4],-20+i*2,2.6,-12.6,root);
    crowdTier(k,{axis:'z',fixed:-13.8,from:-21,to:21,rows:5,y0:3.6,rise:.62,step:.66});crowdTier(k,{axis:'x',fixed:-18.4,from:-12,to:14,rows:5,y0:3.6,rise:.62,step:.66});
    for(const [x,z] of[[-21,-15],[21,-15],[21,14],[-21,14]])tower(k,x,z,14,0xfff4d8);
    B(.1,10,.1,0xf4d83a,-12,5,-3.4,{ns:true});B(.1,10,.1,0xf4d83a,12,5,-3.4,{ns:true});
    addNpc(k.o,0,.4,0,{job:'야구선수',tint:true,pose:'shoot',age:29,male:true,outfit:KIT(0xf4f4f6,0xf4f4f6)});addNpc(k.o,1.1,8.2,PI*.5,{job:'야구선수',tint:true,pose:'swing',age:31,male:true,outfit:KIT(0x1a2a6a,0xf4f4f6)});addNpc(k.o,-.3,9.6,PI,{pose:'idle',age:44,male:true,outfit:ref()});
    for(const [x,z] of[[7.8,.6],[-7.8,.6],[0,-8],[-3.8,-3],[3.8,-3],[-11,-9],[0,-11.4],[11,-9]])addNpc(k.o,x,z,PI,{job:'야구선수',tint:true,pose:'idle',age:27,male:true,outfit:KIT(0xf4f4f6,0xf4f4f6)});
    addNpc(k.o,8.2,1.6,-PI*.5,{job:'야구선수',tint:true,pose:'run',age:25,male:true,outfit:KIT(0x1a2a6a,0xf4f4f6)});
    fireworks(k,{n:5,x:0,z:-16,y:11,w:30,h:5,r:3.6});fin(k);
  })();
  /* ================= 🏛️ 명예의 전당 헌액식 ================= */
  (function(){
    const k=GK('hall_of_fame',26,18,10,0x8a6a4a,0xe8dcc0,0x8a6a2a,'wood',{pos:[15,8.4,14],look:[0,2.4,-2.4]},{hemi:1,sun:.3},0x2a2018);const {B,M,root}=k;
    B(24,.06,12,0x8a1a2a,0,.04,-.8,{ns:true});
    B(12,.5,4,0x6a4a2a,0,.25,-6.2);B(12.4,.2,4.4,0xd8b84a,0,.55,-6.2,{ns:true});
    for(let r=0;r<5;r++)for(let c=0;c<7;c++){const x=-6+c*2,z=-.6+r*1.5;chair(root,x,z,0x8a1a2a,0x8a1a2a);if((r*7+c)%2===0)addNpc(k.o,x,z+.5*0,0,{pose:'sit',age:55+((r+c)%20),male:(r+c)%3!==0,outfit:GKSUIT([0x2a2a3a,0x3a2a3a,0x2a3a4a,0x4a3a2a][(r+c)%4])})}
    canvasPlane(13,5.4,1300,540,(c,cw,ch)=>{c.fillStyle='#2a1c10';c.fillRect(0,0,cw,ch);for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=24+i*140,y=22+r*128;c.fillStyle='#b8862a';c.fillRect(x,y,116,104);c.fillStyle='#d8b84a';c.fillRect(x+6,y+6,104,92);c.fillStyle='#6a4a10';c.beginPath();c.arc(x+58,y+38,18,0,PI*2);c.fill();c.fillStyle='#4a3008';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('LEGEND',x+58,y+72);c.fillText('No.'+(r*9+i+1),x+58,y+90)}},root,0,4.6,-8.6);
    B(13.6,5.8,.3,0x4a3018,0,4.6,-8.8,{ns:true});
    B(2.4,3,.5,0x2a1c10,0,2.4,-5.4,{ns:true});canvasPlane(2,2.6,200,260,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#f4e0a0');g.addColorStop(1,'#b8862a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.strokeStyle='#6a4a10';c.lineWidth=6;c.strokeRect(10,10,cw-20,ch-20);c.fillStyle='#4a3008';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText('명예의 전당',cw/2,70);c.beginPath();c.arc(cw/2,130,34,0,PI*2);c.fill();c.font='bold 22px sans-serif';c.fillText('HALL OF FAME',cw/2,215)},root,0,2.4,-5.12);
    B(.1,1.4,.1,0x2a2a2a,2.6,1.2,-5,{ns:true});B(.7,.6,.7,0x6a4a2a,2.6,.6,-5);M(new THREE.SphereGeometry(.1,8,6),0x2a2a2a,2.6,1.9,-5);
    for(const x of[-9,-4.6,4.6,9]){B(.9,9,.9,0xe8dcc0,x,4.6,-8);B(1.2,.4,1.2,0xd8b84a,x,.2,-8,{ns:true})}
    k.sign('명예의 전당 헌액식',0,8.4,-8.7,9,1.1,'#ffe8a0','#4a1018',44);
    for(const x of[-5,0,5]){const l=k.lamp(x,8,-3,0xffe0a0,1,16);for(let i=0;i<6;i++){const a=i/6*PI*2;glow(.18,.18,.18,0xffe8b0,x+Math.cos(a)*.9,8.4,-3+Math.sin(a)*.9,root)}B(.06,1.4,.06,0x8a6a2a,x,9.3,-3,{ns:true})}
    addNpc(k.o,.1,-5,PI*.02,{job:'야구선수',tint:true,pose:'idle',age:42,male:true,outfit:KIT(0x1a2a6a,0xf4f4f6)});addNpc(k.o,-1.6,-5,0,{pose:'idle',age:60,male:true,outfit:GKSUIT(0x2a2a3a)});
    confetti(k,{x:0,z:-3,w:16,d:8,h:9,n:160,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xffffff]});fin(k);
  })();
  /* ================= 🏀 NBA 파이널 아레나 ================= */
  (function(){
    const k=GK('nba_finals',42,28,18,0xb88a4a,0x14182a,0x2a2a3a,'wood',{pos:[25,15,23],look:[-1,1.4,-2]},{hemi:.85,sun:.3},0x0a0e1a);const {B,M,root}=k;
    const court=canvasPlane(26,15,780,450,(c,cw,ch)=>{c.fillStyle='#c8964a';c.fillRect(0,0,cw,ch);for(let i=0;i<26;i++){c.fillStyle=i%2?'#c28f46':'#cc9a50';c.fillRect(i*cw/26,0,cw/26+1,ch)}c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(14,14,cw-28,ch-28);c.beginPath();c.moveTo(cw/2,14);c.lineTo(cw/2,ch-14);c.stroke();c.beginPath();c.arc(cw/2,ch/2,ch*.14,0,PI*2);c.stroke();for(const s of[0,1]){const x0=s?cw-14:14,dir=s?-1:1;c.strokeRect(s?cw-14-cw*.19:14,ch*.33,cw*.19,ch*.34);c.beginPath();c.arc(x0+dir*cw*.19,ch/2,ch*.17,s?PI*.5:-PI*.5,s?PI*1.5:PI*.5);c.stroke();c.beginPath();c.arc(x0+dir*cw*.06,ch/2,ch*.45,s?PI*.64:-PI*.36,s?PI*1.36:PI*.36);c.stroke()}c.fillStyle='rgba(20,30,90,.45)';c.beginPath();c.arc(cw/2,ch/2,ch*.12,0,PI*2);c.fill();c.fillStyle='#fff';c.font='bold 46px sans-serif';c.textAlign='center';c.fillText('FINAL',cw/2,ch/2+16)},root);flat(court,.05,0,.6);
    for(const sx of[-1,1]){B(.2,3.2,.2,0x3a3a46,sx*13.6,1.6,.6,{ns:true});B(.12,1.8,2.8,0xf4f4f6,sx*13.2,3.4,.6,{ns:true});M(new THREE.TorusGeometry(.4,.06,6,16),0xe8603a,sx*12.6,3,.6).rotation.x=PI/2;B(.04,.5,.04,0xf4f4f6,sx*12.6,2.8,.6,{ns:true})}
    crowdTier(k,{axis:'z',fixed:-7.6,from:-20,to:20,rows:10,y0:.5,rise:.64,step:.64});crowdTier(k,{axis:'x',fixed:-13.8,from:-7,to:9,rows:10,y0:.5,rise:.64,step:.64});
    const jt=new THREE.Group();jt.position.set(0,10.6,.6);root.add(jt);const JB=Bx(jt);JB(5.4,2.6,5.4,0x15151c,0,0,0,{ns:true});
    const jc=[];for(const [x,z,ry] of[[0,2.72,0],[0,-2.72,PI],[2.72,0,PI/2],[-2.72,0,-PI/2]]){const p=canvasPlane(5,2.3,400,184,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#1a2a8a');g.addColorStop(1,'#8a1a3a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.fillStyle='#ffe8a0';c.font='bold 64px sans-serif';c.textAlign='center';c.fillText('FINALS',cw/2,86);c.fillStyle='#fff';c.font='bold 40px monospace';c.fillText('98 : 98',cw/2,150)},jt,x,0,z,ry);jc.push(p)}
    for(let i=0;i<3;i++)B(.08,4,.08,0x6a6a74,-1.6+i*1.6,12.6,.6,{ns:true});
    for(let i=0;i<9;i++){const x=-12+i*3;B(1.6,2.4,.1,[0xe8403a,0x3a6ae8,0xf4d83a][i%3],x,12,-13.6,{ns:true});k.sign(String(i*3+3),x,12,-13.52,1.2,.8,'#fff',['#e8403a','#3a6ae8','#d8a82a'][i%3],40)}
    const beams=[];for(let i=0;i<5;i++){const b=M(new THREE.ConeGeometry(1.6,12,16,1,true),0xcfe0ff,-8+i*4,6,.6,0,.1);b.userData.i=i;beams.push(b)}
    for(const [x,z] of[[-19,-10],[19,-10],[19,12],[-19,12]])k.lamp(x,12,z,0xe8f0ff,.5,30);
    RUN(k,[[[-8,-3],[8,-3],[8,4],[-8,4]],[[-10,1],[10,1],[10,-2],[-10,-2]],[[-6,4],[6,-3],[-6,-3],[6,4]],[[0,-4],[9,3],[0,4],[-9,-3]],[[-9,-4],[9,5],[-9,5],[9,-4]]],2.7,KIT(0xe8403a,0xe8403a),KIT(0x2a4ae8,0x2a4ae8));
    addNpc(k.o,10,.6,-PI*.5,{job:'농구선수',tint:true,pose:'shoot',age:27,male:true,outfit:KIT(0xe8403a,0xe8403a)});addNpc(k.o,2.2,5.6,PI,{pose:'idle',age:45,male:true,outfit:ref()});
    for(let i=0;i<6;i++)addNpc(k.o,-7+i*1.5,6.4,PI,{pose:'dance',age:23,male:false,outfit:GKOUT(0xf4d83a,0xf4d83a)});
    k.ticks=k.ticks||[];k.ticks.push((T)=>{jt.rotation.y=T*.25;beams.forEach(b=>{b.rotation.z=Math.sin(T*.8+b.userData.i)*.5;b.rotation.x=Math.cos(T*.6+b.userData.i)*.3})});
    confetti(k,{x:0,z:0,w:24,d:14,h:12,n:150,pal:[0xe8403a,0x3a6ae8,0xffffff]});fin(k);
  })();
  /* ================= 🧢 영구결번식 ================= */
  (function(){
    const k=GK('jersey_retire',38,26,16,0xb88a4a,0x0a0e1a,0x2a2a3a,'wood',{pos:[22,13,20],look:[-.4,3.4,-2]},{hemi:.4,sun:.1},0x04060c);const {B,M,root}=k;
    const court=canvasPlane(22,13,660,390,(c,cw,ch)=>{c.fillStyle='#3a2a18';c.fillRect(0,0,cw,ch);c.strokeStyle='#8a6a3a';c.lineWidth=5;c.strokeRect(14,14,cw-28,ch-28);c.beginPath();c.arc(cw/2,ch/2,ch*.14,0,PI*2);c.stroke();c.fillStyle='#ffe8a0';c.font='bold 56px sans-serif';c.textAlign='center';c.fillText('LEGEND',cw/2,ch/2+18)},root);flat(court,.05,0,.6);
    const spot=M(new THREE.ConeGeometry(4,14,22,1,true),0xfff0c0,0,7,.6,0,.18);spot.material.side=THREE.DoubleSide;k.lamp(0,12,.6,0xfff0c0,1.6,22);
    crowdTier(k,{axis:'z',fixed:-6.8,from:-18,to:18,rows:9,y0:.5,rise:.66,step:.68,pal:[0x2a2a3a,0x3a3a4a,0x2a3a5a,0x4a2a3a]});crowdTier(k,{axis:'x',fixed:-12,from:-6,to:8,rows:9,y0:.5,rise:.66,step:.68,pal:[0x2a2a3a,0x3a3a4a,0x2a3a5a,0x4a2a3a]});
    const lights=[];for(let i=0;i<150;i++){const m=glow(.12,.12,.12,0xfff4c0,(Math.random()-.5)*34,1.2+Math.random()*5.6,-7.2-Math.random()*5.4,root);m.userData.ph=Math.random()*6;lights.push(m)}
    const ban=new THREE.Group();ban.position.set(0,8,-.4);root.add(ban);const Bb=Bx(ban);Bb(3,5,.12,0xe8403a,0,0,0,{ns:true});Bb(3.3,.3,.2,0xd8b84a,0,2.6,0,{ns:true});Bb(.1,3,.1,0xcfcfd8,-1.5,3,0,{ns:true});Bb(.1,3,.1,0xcfcfd8,1.5,3,0,{ns:true});
    canvasPlane(2.6,3,260,300,(c,cw,ch)=>{c.fillStyle='#e8403a';c.fillRect(0,0,cw,ch);c.fillStyle='#fff';c.font='bold 220px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('7',cw/2,ch*.5);c.font='bold 36px sans-serif';c.fillText('LEGEND',cw/2,ch*.9)},ban,0,.1,.08);
    for(let i=0;i<4;i++){const x=-9+i*6;B(1.6,2.4,.1,0x3a4a8a,x,12,-12.6,{ns:true});B(1.6,2.4,.1,0x8a2a3a,x+3,12.2,-12.6,{ns:true})}
    addNpc(k.o,0,1.6,PI,{job:'농구선수',tint:true,pose:'wave',age:40,male:true,outfit:KIT(0xe8403a,0xe8403a)});
    for(let i=0;i<5;i++)addNpc(k.o,-4+i*2,3.6,PI,{pose:'cheers',age:i%2?10:38,male:i%3!==0,outfit:GKSUIT([0x2a2a3a,0x4a2a3a,0x2a3a4a][i%3]),scale:i%2?.6:1});
    for(let i=0;i<4;i++)addNpc(k.o,-6+i*4,-1.2,PI*.9,{job:'농구선수',tint:true,pose:'idle',age:30+i,male:true,outfit:KIT([0x3a6ae8,0xf4d83a,0x3aa86a,0xe88a3a][i],0xf4f4f6)});
    confetti(k,{x:0,z:0,w:20,d:12,h:15,n:260,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xe8403a]});
    k.ticks=k.ticks||[];k.ticks.push((T)=>{ban.position.y=7+Math.min(1,((T*.2)%1.5))*1;lights.forEach(m=>{m.visible=Math.sin(T*3+m.userData.ph)>-.3});spot.material.opacity=.14+Math.sin(T*2)*.04});fin(k);
  })();
  /* ================= 🏊 올림픽 수영 경기장 ================= */
  (function(){
    const k=GK('olympic_aquatics',46,30,16,0x3a6a8a,0x1a2a46,0x2a3a5a,'concrete',{pos:[27,14,26],look:[-1,.6,-2]},{hemi:.95,sun:.4},0x0c1626);const {B,M,root}=k;
    B(46,.06,30,0x8ab8c8,0,.04,0,{ns:true});
    const water=M(new THREE.PlaneGeometry(30,16,30,18),0x2a7ad0,0,.2,0,0x0a2a5a,.8);water.rotation.x=-PI/2;const pos=water.geometry.attributes.position;
    B(31,.4,.6,0x6a7a8a,0,.2,-8.3,{ns:true});B(31,.4,.6,0x6a7a8a,0,.2,8.3,{ns:true});B(.6,.4,17,0x6a7a8a,-15.3,.2,0,{ns:true});B(.6,.4,17,0x6a7a8a,15.3,.2,0,{ns:true});
    const lane=canvasPlane(30,16,900,480,(c,cw,ch)=>{c.clearRect(0,0,cw,ch);c.fillStyle='#10151c';for(let i=0;i<9;i++){c.fillRect(0,i*ch/8-3,cw,6)}c.fillStyle='#e8403a';for(let i=1;i<8;i++)for(let j=0;j<30;j++)c.fillRect(j*cw/30,i*ch/8-4,cw/60,8);c.fillStyle='#10151c';c.fillRect(cw*.5-3,0,6,ch);for(let i=0;i<8;i++)c.fillRect(0,(i+.5)*ch/8-2,cw*.04,4)},root);flat(lane,.22,0,0);
    for(let i=0;i<8;i++){B(.8,.5,1,0x2a3a5a,-14.8,.5,-7+i*2,{ns:true});k.sign(String(i+1),-15.2,.9,-7+i*2,.5,.4,'#fff','#2a3a5a',20,PI/2)}
    crowdTier(k,{axis:'z',fixed:-9.4,from:-22,to:22,rows:9,y0:.5,rise:.62,step:.62});crowdTier(k,{axis:'x',fixed:-16.6,from:-8,to:10,rows:10,y0:.5,rise:.62,step:.62});
    const sb=canvasPlane(12,3.2,720,192,(c,cw,ch)=>{c.fillStyle='#06101c';c.fillRect(0,0,cw,ch);c.fillStyle='#4ac8ff';c.font='bold 34px sans-serif';c.fillText('남자 100m 자유형 결승',20,40);c.font='bold 26px monospace';const nm=['KOR','USA','AUS','GBR','JPN','FRA','ITA','BRA'];const t=(performance.now()/1000)%50;nm.forEach((n,i)=>{c.fillStyle=i===0?'#ffd23f':'#e8f0ff';c.fillText((i+1)+' '+n+'  '+(46.2+i*.31).toFixed(2),20+(i%2)*340,84+Math.floor(i/2)*28)})},root,0,10.4,-14.7);B(12.4,3.6,.4,0x1a2230,0,10.4,-14.9,{ns:true});
    for(let i=0;i<8;i++)glow(.2,.2,.2,0xe8403a,-16+i*4.6,13,-14.6,root);
    for(let i=0;i<8;i++){const x=-14+i*4;B(.1,3.8,.1,0xcfcfd8,x,2,-8.9,{ns:true});canvasPlane(1.4,.9,120,80,(c,cw,ch)=>{c.fillStyle=['#fff','#2a4a9a','#c83a3a','#3a8a4a','#f4d83a','#2a2a2a','#c83a8a','#3a8ac8'][i];c.fillRect(0,0,cw,ch);c.fillStyle=['#c83a3a','#f4e8a8','#fff','#fff','#2a4a9a','#d8b84a','#fff','#fff'][i];c.beginPath();c.arc(cw/2,ch/2,22,0,PI*2);c.fill()},root,x+.7,3.4,-8.8)}
    B(2.4,6.4,2.4,0x6a7a8a,19,3.2,2);B(3,.3,3,0xcfd8e0,19,6.5,2,{ns:true});
    for(const [x,z] of[[-22,-13],[22,-13],[22,13],[-21,13]])tower(k,x,z,12,0xfff4f8);
    const sw=GKOUT(0x2a6ae8,0x2a6ae8);for(let i=0;i<8;i++)addNpc(k.o,0,0,0,{job:'수영선수·경기',tint:true,path:[[-13.4,-7+i*2],[13.4,-7+i*2]],sp:2+(i%4)*.35,d:i*3.2,swim:true,age:23,male:true,outfit:GKOUT([0x2a6ae8,0xe8403a,0xf4d83a,0x3aa86a][i%4],[0x2a6ae8,0xe8403a,0xf4d83a,0x3aa86a][i%4]),y:.3});
    for(let i=0;i<4;i++)addNpc(k.o,-9+i*5,9.4,PI,{pose:'idle',age:40+i,male:i%2===0,outfit:GKOUT(0xf4f4f6,0x2a3a5a)});
    k.ticks=k.ticks||[];k.ticks.push((T)=>{for(let i=0;i<pos.count;i++)pos.setZ(i,Math.sin(T*2+pos.getX(i)*.9+pos.getY(i)*.6)*.07);pos.needsUpdate=true});
    fireworks(k,{n:4,x:0,z:-14.4,y:12,w:30,h:3,r:3});fin(k);
  })();
  /* ================= 🥇 올림픽 시상식 ================= */
  (function(){
    const k=GK('olympic_podium',40,28,17,0x6a7a9a,0x1a2442,0x2a3a5a,'concrete',{pos:[24,12,22],look:[-.4,2.2,-4]},{hemi:1,sun:.35},0x0a1226);const {B,M,root}=k;
    B(20,.3,10,0x2a4a9a,0,.15,-2.4,{ns:true});B(4,1.6,3,0xd8b84a,0,.95,-3,{ns:true});B(4,1.1,3,0xcfd8e0,-4.2,.7,-3,{ns:true});B(4,.8,3,0xc8884a,4.2,.55,-3,{ns:true});
    for(const [x,n,c] of[[0,'1','#8a6a10'],[-4.2,'2','#6a7a8a'],[4.2,'3','#7a4a2a']])k.sign(n,x,1.2-(n==='1'?0:n==='2'?.2:.4)-.2+.35,-1.44,1.4,1.2,'#fff',c,80);
    const fl=[];for(let i=0;i<3;i++){const x=[-4.2,0,4.2][i];B(.1,6.6,.1,0xcfcfd8,x,4,-7,{ns:true});const f=canvasPlane(2,1.3,140,90,(c,cw,ch)=>{c.fillStyle=['#2a4a9a','#fff','#c83a3a'][i];c.fillRect(0,0,cw,ch);c.fillStyle=['#f4e8a8','#c83a3a','#fff'][i];c.beginPath();c.arc(cw/2,ch/2,26,0,PI*2);c.fill()},root,x+1,7-(i===1?0:1.2),-6.9);fl.push([f,i])}
    const cd=M(new THREE.CylinderGeometry(1.4,1,2.2,18),0x8a8a92,0,2,-8.2);const flame=[];for(let i=0;i<5;i++){const m=M(new THREE.ConeGeometry(.5+i*.05,1.6+(i%2)*.8,8),i%2?0xff8a2a:0xffd23f,(i-2)*.28,3.5,-8.2,0xff6a1a,.85);m.userData.ph=i;flame.push(m)}const fL=k.lamp(0,4,-7.6,0xff9a3a,1.4,16);
    k.sign('올림픽 시상식',0,12.6,-13.6,11,1.6,'#ffe8a0','#12286a',60);B(11.6,2.2,.4,0x2a2a32,0,12.6,-13.8,{ns:true});
    crowdTier(k,{axis:'z',fixed:-9.2,from:-19,to:19,rows:8,y0:2.4,rise:.64,step:.62});crowdTier(k,{axis:'x',fixed:-14.2,from:-8,to:9,rows:8,y0:2.4,rise:.64,step:.62});
    for(const [x,z] of[[-19,-11],[19,-11]])tower(k,x,z,12,0xfff4f8);
    addNpc(k.o,0,-3,PI,{job:'수영선수',tint:true,pose:'wave',age:25,male:true,outfit:GKOUT(0x2a4a9a,0x2a4a9a,{jacket:0x2a4a9a})});addNpc(k.o,-4.2,-3,PI,{job:'수영선수',tint:true,pose:'cheers',age:24,male:false,outfit:GKOUT(0xc83a3a,0xc83a3a,{jacket:0xc83a3a})});addNpc(k.o,4.2,-3,PI,{job:'수영선수',tint:true,pose:'cheers',age:27,male:true,outfit:GKOUT(0x3a8a4a,0x3a8a4a,{jacket:0x3a8a4a})});
    for(let i=0;i<7;i++)addNpc(k.o,-7+i*2.3,2.4,PI,{pose:i%2?'cheers':'wave',age:22+i,male:i%3!==0,outfit:GKOUT([0xf4f4f6,0x2a4a9a,0xc83a3a][i%3],0x2a2a3a,{jacket:[0xf4f4f6,0x2a4a9a,0xc83a3a][i%3]})});
    for(let i=0;i<3;i++)addNpc(k.o,-1.8+i*1.8,1.2,PI,{pose:'idle',age:30+i,male:i!==1,outfit:GKOUT(0xf4f4f6,0x2a3a5a)});
    confetti(k,{x:0,z:0,w:24,d:14,h:14,n:380});fireworks(k,{n:6,x:0,z:-13.4,y:12,w:30,h:3,r:4});
    k.ticks=k.ticks||[];k.ticks.push((T)=>{flame.forEach(m=>{const s=1+Math.sin(T*9+m.userData.ph)*.2;m.scale.set(s,1+Math.sin(T*11+m.userData.ph)*.25,s)});fL.intensity=1.3+Math.sin(T*10)*.3;fl.forEach(([f,i])=>{f.position.y=(i===1?7:5.8)+Math.sin(T*2+i)*.06})});fin(k);
  })();
})();
