/* ===== 우주선 장면 3개 =====
 *  spaceship_ascent  (4단계 전용): 우주선을 타고 발사 → 1단 분리 → 궤도 진입 → 정거장 도킹  (우주에 올라가는 순간)
 *  spaceship_return  (4~5단계)   : 궤도 이탈 → 대기권 재진입(플라스마) → 낙하산 → 착수              (지구로 돌아오는 순간)
 *  space_welcome     (5단계 전용): 무사히 돌아온 우주비행사를 회수선 갑판에서 환영 */
(function(){
  const PI=Math.PI;
  const SU=(c)=>({top:c||0xf4f4f6,bottom:c||0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
  const OR=()=>({top:0xff7a1a,bottom:0xff7a1a,jacket:0xff7a1a,tie:null,skirt:false,ribbon:null,shoe:0x333,cap:null,helmet:true,pack:true});
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const clamp=(x)=>Math.max(0,Math.min(1,x));
  const stars=(c,w,h,n,a,seed)=>{c.fillStyle='#fff';for(let i=0;i<n;i++){c.globalAlpha=a*(.4+((i*37+(seed||0))%10)/16);c.fillRect((i*173+(seed||0)*13)%w,(i*89)%(h*.9),i%7===0?3:2,i%7===0?3:2)}c.globalAlpha=1};
  const earthLimb=(c,w,h,rise)=>{const y=h*(1.55-rise);const g=c.createRadialGradient(w/2,y+h*1.2,h*.2,w/2,y+h*1.2,h*1.35);g.addColorStop(0,'#2a8aea');g.addColorStop(.8,'#1a5ab0');g.addColorStop(.96,'#6ac8ff');g.addColorStop(1,'rgba(150,220,255,0)');c.fillStyle=g;c.beginPath();c.arc(w/2,y+h*1.2,h*1.35,0,PI*2);c.fill();c.fillStyle='rgba(60,170,90,.8)';c.beginPath();c.ellipse(w*.3,y+h*.28,w*.1,h*.05,.3,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<8;i++){c.beginPath();c.ellipse(w*(.1+i*.11),y+h*(.2+(i%3)*.1),w*.05,h*.012,0,0,PI*2);c.fill()}};
  const station=(c,cx,cy,s)=>{c.save();c.translate(cx,cy);c.scale(s,s);c.fillStyle='#cfd4dc';c.fillRect(-170,-4,340,8);c.fillStyle='#1c44a8';for(const x of[-150,-100,100,150]){c.fillRect(x-24,-70,48,66);c.fillRect(x-24,6,48,66);c.strokeStyle='#d8b050';c.lineWidth=2;c.strokeRect(x-24,-70,48,66);c.strokeRect(x-24,6,48,66)}c.fillStyle='#f2f3f6';c.fillRect(-60,-22,120,44);c.fillStyle='#8a90a0';for(let i=0;i<6;i++)c.fillRect(-56+i*20,-22,3,44);c.fillStyle='#e8c82a';c.fillRect(60,-9,30,18);c.fillStyle='#cfd4dc';c.fillRect(-40,-38,10,16);c.restore()};
  const DUR=7;

  /* ---- 캡슐 내부 공통 ---- */
  function capsule(key,drawView,cap,shakeAmp,statusFn){
    const k=GK(key,12,9,5.4,0x3a3e48,0xc8ccd6,0x8a92a2,'tile',{pos:[6.8,2.9,6.8],look:[-.8,2.0,-2.6]},{hemi:.85,sun:.1},0x080a10,{x:-1.5,y:0,z:1.4,yaw:PI});const{B,M,zb}=k;k.ticks=[];
    B(12,.3,9,0x3a3e48,0,5.3,0,{ns:true});
    /* 앞 디스플레이(창 영상) */
    B(8.8,3.9,.4,0x1a1e28,0,3.1,zb+.2,{ns:true});
    const st={t:0};const vp=canvasPlane(8.2,3.3,820,330,(c,w,h)=>drawView(c,w,h,st.t),k.root,0,3.1,zb+.42);const vit=CPS[CPS.length-1];
    const stp=canvasPlane(3.2,1.5,320,150,(c,w,h)=>{c.fillStyle='#050c18';c.fillRect(0,0,w,h);c.strokeStyle='#2a6a9a';c.lineWidth=2;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#7bf0ff';c.font='bold 22px monospace';const L=statusFn(st.t);L.forEach((s,i)=>c.fillText(s,14,34+i*30))},k.root,-4.2,1.0,zb+.34);const sit=CPS[CPS.length-1];
    B(3.4,1.7,.2,0x1a1e28,-4.2,1.0,zb+.2,{ns:true});B(3.4,1.7,.2,0x1a1e28,4.2,1.0,zb+.2,{ns:true});
    const rp=canvasPlane(3.2,1.5,320,150,(c,w,h)=>{c.fillStyle='#050c18';c.fillRect(0,0,w,h);for(let i=0;i<12;i++){c.fillStyle=['#3aff7a','#ffd23f','#3ab8ff'][i%3];c.globalAlpha=.4+.6*Math.abs(Math.sin(st.t*3+i));c.fillRect(14+(i%4)*72,14+Math.floor(i/4)*44,54,30)}c.globalAlpha=1},k.root,4.2,1.0,zb+.34);const rit=CPS[CPS.length-1];
    /* 좌석 4개 + 승무원 */
    const seatX=[-1.5,1.6],seatZ=[1.4,3.5];const crew=[];
    const orange=0xe86a2a;
    for(const z of seatZ)for(const x of seatX){B(1.3,.54,1.4,orange,x,.27,z);B(1.2,1.6,.3,0xe8e8ee,x,1.2,z+.8).rotation.x=-.18;B(1.34,.14,.2,0x8a92a2,x,.55,z-.7,{ns:true})}
    [[1.6,1.4,'sit',0xf4f4f6],[-1.5,3.5,'sit',0xf4f4f6],[1.6,3.5,'sit',0xf4f4f6]].forEach(([x,z,po,c],i)=>{addNpc(k.o,x,z,PI,{pose:po,age:34+i*4,male:i!==1,outfit:SU(c)});crew.push([k.o.npcs[k.o.npcs.length-1].p,x,z,k.o.npcs[k.o.npcs.length-1].p.g.position.y])});
    /* 계기판 · 스위치 · 천장 패널 · 해치 · 손잡이 */
    for(let r=0;r<2;r++)for(let c=0;c<9;c++)B(.5,.22,.1,0x2a2e38,-4+c*1,2.0+r*.4,zb+.5,{ns:true});
    const warn=[];for(let i=0;i<10;i++)warn.push(G(.14,.14,.06,[0xff3a3a,0xffd23f,0x3aff7a][i%3],-4+i*.9,4.4,zb+.5,k.root));
    for(let i=0;i<8;i++)B(.7,.1,.5,0x8a92a2,-4.2+i*1.2,5.1,-1+(i%2)*2,{ns:true});
    M(new THREE.TorusGeometry(.9,.12,10,22),0xcfd4dc,5.9,2.6,-.4).rotation.y=PI/2;M(new THREE.CircleGeometry(.85,20),0x3a4252,5.92,2.6,-.4).rotation.y=-PI/2;
    for(let i=0;i<5;i++)B(.08,.5,.08,0xe8c82a,-5.8,1.5+i*.4,-1+i*.9,{ns:true});
    B(.1,.1,8,0x2a6ad8,-5.9,.4,0,{ns:true});B(.1,.1,8,0x2a6ad8,5.9,.4,0,{ns:true});
    const alarm=k.lamp(0,4.6,0,0xff4a3a,0,10);k.lamp(0,4.4,1,0xdfe8ff,.8,16);
    const capm=cap.map(t=>{const m=k.sign(t[1],0,4.7,zb+.5,5.8,.7,'#e8fff6','#10243e',28);m.visible=false;return [m,t[0]]});
    let t0=-99,last=-99,nextRun=0;const sx=[0,0];
    k.ticks.push((T,pose,me)=>{
      if(T-last>.4)t0=T;last=T;const t=Math.min(t0>-90?T-t0:0,DUR+.5);st.t=t;
      if(T>=nextRun){vit.run();sit.run();rit.run();nextRun=T+.05}
      const amp=shakeAmp(t);const jx=Math.sin(T*47)*amp,jy=Math.cos(T*53)*amp;k.root.position.set(k.o.cx+jx,jy,0);
      crew.forEach(([p,x,z,by])=>{p.g.position.x=k.o.cx+x+jx;p.g.position.y=by+jy});
      warn.forEach((w,i)=>w.visible=Math.sin(T*4+i)>-.3);alarm.intensity=(amp>.05&&Math.sin(T*8)>0)?1.3:0;
      capm.forEach(([m,ph])=>{m.visible=t>=ph[0]&&t<ph[1]});
      if(me)placePerson(me,k.o.cx+(-1.5)+jx,sitY(me)+jy,1.4,PI);
    });
    GFIN(k);return k;
  }

  /* ---- 발사 → 궤도 → 도킹 ---- */
  capsule('spaceship_ascent',(c,w,h,t)=>{
    if(t<3.6){const k=clamp((t-2.2)/1.4);const top=`rgb(${Math.round(26*(1-k))},${Math.round(74*(1-k))},${Math.round(168*(1-k))})`,bot=`rgb(${Math.round(154*(1-k)+4*k)},${Math.round(208*(1-k)+6*k)},${Math.round(244*(1-k)+20*k)})`;const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,w,h);
      if(t<2.6){const y0=h*.72+t*h*.45;c.fillStyle='#5a8a3a';c.fillRect(0,y0,w,h);c.fillStyle='#3a6a2a';for(let i=0;i<30;i++)c.fillRect((i*97)%w,y0+((i*31)%60),8,14);c.fillStyle='#8a8a90';c.fillRect(w*.4,y0-6,w*.08,10)}
      c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<7;i++){const y=((i*131+t*620)%(h+120))-60;c.beginPath();c.ellipse((i*167)%w,y,90+(i%3)*40,18,0,0,PI*2);c.fill()}
      if(t<2.4){const g2=c.createRadialGradient(w/2,h*1.05,10,w/2,h*1.05,h*.8);g2.addColorStop(0,'rgba(255,200,90,.9)');g2.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=g2;c.fillRect(0,0,w,h)}
      c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;for(let i=0;i<14;i++){const x=(i*61)%w,y=((i*83+t*900)%h);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+70);c.stroke()}
      if(t>2.5){stars(c,w,h,70,clamp((t-2.5)/1));const f=clamp(1-Math.abs(t-2.9)/.35);if(f>0){c.fillStyle=`rgba(255,255,255,${f})`;c.beginPath();c.arc(w/2,h*.55,60+f*40,0,PI*2);c.fill()}c.fillStyle='#9a9aa2';c.save();c.translate(w*.3-(t-2.5)*90,h*.45+(t-2.5)*120);c.rotate((t-2.5)*.8);c.fillRect(-10,-40,20,80);c.restore();c.save();c.translate(w*.7+(t-2.5)*90,h*.45+(t-2.5)*120);c.rotate(-(t-2.5)*.8);c.fillRect(-10,-40,20,80);c.restore()}}
    else{c.fillStyle='#02040c';c.fillRect(0,0,w,h);stars(c,w,h,160,1);earthLimb(c,w,h,Math.min(1,(t-3.6)/3.4)*.2+.0);
      if(t>5.2){const u=(t-5.2)/1.8,s=.12+u*1.5;station(c,w/2,h*.4,s);c.strokeStyle='#3aff7a';c.lineWidth=2;c.strokeRect(w/2-90,h*.4-60,180,120);c.beginPath();c.moveTo(w/2-130,h*.4);c.lineTo(w/2+130,h*.4);c.moveTo(w/2,h*.4-90);c.lineTo(w/2,h*.4+90);c.stroke();c.fillStyle='#3aff7a';c.font='bold 22px monospace';c.fillText('RANGE '+Math.round(160*(1-u))+' m',20,h-24);c.fillText('DOCKING',w-170,h-24);if(t>6.75){c.fillStyle=`rgba(255,255,255,${(t-6.75)/.25})`;c.fillRect(0,0,w,h)}}}
  },[[[0,2.2],'발사! 우주선이 하늘로 솟구친다'],[[2.2,3.6],'1단 분리 · 하늘이 어두워진다'],[[3.6,5.2],'궤도 진입 · 무중력'],[[5.2,7.5],'우주정거장에 도킹한다']],
  (t)=>t<3.6?0.12+Math.max(0,.1-Math.abs(t-2.9)*.08)*0:(t<3.6?.1:.05),
  (t)=>['T+ '+t.toFixed(1)+' s','ALT '+Math.round(Math.min(1,t/3.6)*(t<3.6?100:0)+(t>=3.6?400:0)*clamp((t-3.6)/1.5)+(t<3.6?0:0))+' km','VEL '+(t<3.6?(t*2.1).toFixed(1):(7.66).toFixed(2))+' km/s','G-LOAD '+(t<3.6?(3.5-Math.abs(t-2.6)*.5).toFixed(1):'0.0')]);

  /* ---- 재진입 → 낙하산 → 착수 ---- */
  capsule('spaceship_return',(c,w,h,t)=>{
    if(t<1.4){c.fillStyle='#02040c';c.fillRect(0,0,w,h);stars(c,w,h,140,1,3);earthLimb(c,w,h,.55);if(t>.7){const f=Math.abs(Math.sin((t-.7)*6));const g=c.createRadialGradient(w/2,0,10,w/2,0,h);g.addColorStop(0,`rgba(255,170,60,${.8*f})`);g.addColorStop(1,'rgba(255,100,20,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}}
    else if(t<4.2){const f=.75+.25*Math.sin(t*35);const g=c.createRadialGradient(w/2,h*.55,10,w/2,h*.55,w*.7);g.addColorStop(0,`rgba(255,255,240,${f})`);g.addColorStop(.3,`rgba(255,200,80,${f})`);g.addColorStop(.7,'rgba(230,70,20,1)');g.addColorStop(1,'rgba(90,10,10,1)');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,240,200,.8)';c.lineWidth=3;for(let i=0;i<26;i++){const x=(i*71)%w,y=((i*43+t*1500)%(h+200))-100;c.beginPath();c.moveTo(x,y);c.lineTo(x+(x-w/2)*.06,y+120);c.stroke()}c.fillStyle='rgba(255,80,60,.95)';c.font='bold 26px monospace';c.fillText('COMM BLACKOUT',20,h-20)}
    else{const k=clamp((t-4.2)/.8);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a62c0');g.addColorStop(1,'#9ad0f4');c.fillStyle=g;c.fillRect(0,0,w,h);if(k<1){const g2=c.createRadialGradient(w/2,h*.55,10,w/2,h*.55,w*.7);g2.addColorStop(0,`rgba(255,220,120,${.9*(1-k)})`);g2.addColorStop(1,`rgba(230,70,20,${.8*(1-k)})`);c.fillStyle=g2;c.fillRect(0,0,w,h)}
      c.fillStyle='#2a6ab0';c.fillRect(0,h*.76,w,h);c.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<10;i++)c.fillRect((i*89+t*20)%w,h*.78+((i*23)%80),40,3);
      const canopy=(x,y,r,c1)=>{c.fillStyle=c1;c.beginPath();c.ellipse(x,y,r,r*.55,0,PI,0);c.fill();c.fillStyle='#fff';for(let i=-2;i<=2;i++)c.fillRect(x+i*r/3-2,y-r*.55,4,r*.55);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;for(const dx of[-r,-r/2,0,r/2,r]){c.beginPath();c.moveTo(x+dx,y);c.lineTo(w/2,h*.74);c.stroke()}};
      if(t<5.4){canopy(w*.35,h*.2+(t-4.2)*40,60,'#ff8a2a');canopy(w*.65,h*.18+(t-4.2)*40,60,'#f4f4f6')}
      else{canopy(w*.26,h*.3,120,'#e8403a');canopy(w*.5,h*.2,150,'#f4f4f6');canopy(w*.74,h*.3,120,'#e8403a');c.fillStyle='#ffd23f';c.fillRect(w*.6,h*.8,30,10);c.fillStyle='#8a8a90';c.fillRect(w*.2,h*.79,40,12)}
      if(t>6.6){const u=(t-6.6)/.4;c.fillStyle=`rgba(255,255,255,${Math.max(0,1-u)*.9})`;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<24;i++){c.beginPath();c.arc(w*(.2+(i%12)*.05),h*(.9-u*.5*((i*7)%5)/4),6+(i%3)*3,0,PI*2);c.fill()}}}
  },[[[0,1.4],'궤도 이탈 엔진 점화'],[[1.4,4.2],'대기권 재진입 · 불꽃에 휩싸인다'],[[4.2,6.6],'낙하산 전개'],[[6.6,7.5],'착수 성공!']],
  (t)=>t<1.4?.01:(t<4.2?.09:(t<6.6?.035:(t<6.9?.12:.02))),
  (t)=>['T+ '+(t).toFixed(1)+' s','ALT '+(t<1.4?'400':t<4.2?String(Math.round(120*(1-(t-1.4)/2.8))):t<6.6?String(Math.round(10*(1-(t-4.2)/2.4))):'0')+' km','VEL '+(t<1.4?'7.66':t<4.2?String((7.6-(t-1.4)*1.9).toFixed(1)):t<6.6?String(Math.max(.02,(2-(t-4.2)*.8)).toFixed(2)):'0.00')+' km/s','G-LOAD '+(t>1.4&&t<4.2?'5.1':t<1.4?'0.0':'1.6')]);

  /* ================= 🌊 5단계 전용: 귀환 축하(회수선 갑판) ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    const sky=canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#2a6ad0'],[.55,'#8ac4f0'],[.82,'#ffd8a0'],[1,'#ffb870']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);const sg=c.createRadialGradient(w*.7,h*.8,4,w*.7,h*.8,120);sg.addColorStop(0,'rgba(255,255,220,1)');sg.addColorStop(1,'rgba(255,230,160,0)');c.fillStyle=sg;c.fillRect(0,0,w,h)},root,0,40,-120);sky.material.fog=false;
    const sea=new THREE.Mesh(new THREE.BoxGeometry(400,1,300),new THREE.MeshLambertMaterial({color:0x2a6ab0}));sea.position.set(0,-1.1,-60);root.add(sea);
    const waves=[];for(let i=0;i<60;i++)waves.push(G(2+(i%4),.12,.5,0xcfe8ff,-60+(i*37)%120,-.55,-40+(i*53)%80,root));
    /* 회수선 */
    B(32,1.4,13,0x6a7a8a,0,.1,-2);B(32.4,.3,13.4,0x2a3a5a,0,.9,-2,{ns:true});B(32,.06,13,0x8a949e,0,.84,-2,{ns:true});
    for(let i=0;i<17;i++){B(.08,1.1,.08,0xe8e8ee,-15+i*1.9,1.4,3.8,{ns:true});B(.08,1.1,.08,0xe8e8ee,-15+i*1.9,1.4,-7.8,{ns:true})}B(30,.08,.08,0xe8e8ee,0,1.9,3.8,{ns:true});B(30,.08,.08,0xe8e8ee,0,1.9,-7.8,{ns:true});
    B(7,6,5,0xe8ecf2,-11,3.8,-6.4);for(let i=0;i<5;i++)B(1,.8,.06,0x2a3a5a,-13.5+i*1.3,5,-3.88,{ns:true});B(.3,5,.3,0x8a8e98,-8,8,-6.4,{ns:true});
    B(.5,9,.5,0xe8c82a,12,5,-6);B(10,.5,.5,0xe8c82a,8,9.4,-6,{ns:true});B(.1,6,.1,0x2a2a2a,3,6.4,-6,{ns:true});
    /* 귀환 캡슐: 그을린 방열판 + 열린 해치 */
    const cap=new THREE.Group();cap.position.set(3,0,-1.6);root.add(cap);const cb=Bx(cap);const body=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.9,3.2,24),new THREE.MeshLambertMaterial({color:0xf0f0f4}));body.position.y=2.5;cap.add(body);const hs=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.8,.4,24),new THREE.MeshLambertMaterial({color:0x4a2a1a}));hs.position.y=.9;cap.add(hs);const tip=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,.4,16),new THREE.MeshLambertMaterial({color:0x8a8e98}));tip.position.y=4.3;cap.add(tip);cb(.9,1.2,.1,0x3a3e48,.4,2.6,1.3,{ns:true});
    for(const dx of[-1,1])cb(.14,.5,.14,0xd8283a,dx*1.3,2.2,0,{ns:true});
    /* 사람들 */
    const o=regScene('space_welcome',{root,cx,spots:{stand:{x:4.2,y:.9,z:1.2,yaw:PI*.8},sit:{x:4.2,y:.9,z:1.2,yaw:PI*.8}},cam:{pos:[13,6.4,15],look:[0,2.6,-3]},env:{hemi:1.05,sun:.9},bg:0x8ac4f0});
    [[1.2,.9,-.3,'wave',OR()],[2.4,2.4,.4,'wave',OR()],[5.8,.8,-.6,'wave',OR()]].forEach(([x,z,yw,po,out],i)=>addNpc(o,x,z,yw,{pose:po,y:.9,age:36+i*4,male:i!==1,outfit:out}));
    const WH={top:0xf4f4f6,bottom:0x3a3a4a,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null};
    [[0,1.8],[-2.2,.4],[7.4,2.2],[8.6,.3],[-4,2.6]].forEach(([x,z],i)=>addNpc(o,x,z,PI*(i%2?.4:.6),{pose:i%2?'wave':'idle',y:.9,age:30+i*4,male:i%2===0,outfit:WH}));
    for(let i=0;i<22;i++){const x=-14+i*1.3;addNpc(o,x,-5.2+(i%2)*.8,0,{pose:i%3===0?'wave':'idle',y:.9,age:24+i%12,male:i%2===0,outfit:{top:[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a][i%5],bottom:0x3a3a4a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}})}
    for(let i=0;i<6;i++)B(.06,1.8,.06,0xd8d8e0,-13+i*5.4,1.9,-6.6,{ns:true});const fl=[];for(let i=0;i<6;i++)fl.push(G(.9,.55,.04,[0xe8283a,0x1a3a8a,0xffffff][i%3],-12.5+i*5.4,2.5,-6.6,root));
    canvasPlane(20,1.8,1000,90,(c,w,h)=>{c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('무사히 돌아오셨습니다! 환영합니다',w/2,h/2+3)},root,0,9,-8);
    /* 헬리콥터 2대 + 고무보트 */
    const heli=[];for(let i=0;i<2;i++){const g=new THREE.Group();g.position.set(-8+i*18,11+i*2,-12+i*4);root.add(g);const gb=Bx(g);gb(3,1.2,1.4,i?0xe8403a:0xf4f4f6,0,0,0,{ns:true});gb(3,.3,.3,i?0xe8403a:0xf4f4f6,-2.8,.3,0,{ns:true});const r=gb(6,.06,.3,0x2a2a2a,0,.9,0,{ns:true});heli.push([g,r])}
    const boat=new THREE.Group();boat.position.set(11,-.3,6);root.add(boat);const bb=Bx(boat);bb(4,.6,1.6,0xff8a2a,0,0,0,{ns:true});for(const x of[-1,1])bb(.7,.5,.7,0xcfd4dc,x,.5,0,{ns:true});
    const bl=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),new THREE.MeshLambertMaterial({color:[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a][i%4]}));m.position.set(-12+Math.random()*26,.6+Math.random()*9,-8+Math.random()*12);m.userData.sp=.5+Math.random();root.add(m);bl.push(m)}
    const conf=[];for(let i=0;i<90;i++)conf.push(G(.14,.02,.1,[0xffd23f,0xe8403a,0x3a6ae8,0xffffff][i%4],-12+Math.random()*26,Math.random()*9,-7+Math.random()*12,root));
    ticks.push((T)=>{waves.forEach((w,i)=>{w.position.y=-.55+Math.sin(T*1.4+i)*.12;w.position.x+=.01;if(w.position.x>60)w.position.x=-60});fl.forEach((f,i)=>f.rotation.y=Math.sin(T*5+i)*.4);heli.forEach(([g,r],i)=>{r.rotation.y=T*30;g.position.y=11+i*2+Math.sin(T*.8+i)*.4});boat.position.y=-.3+Math.sin(T*1.6)*.15;boat.rotation.z=Math.sin(T*1.3)*.05;bl.forEach(m=>{m.position.y+=.012*m.userData.sp;if(m.position.y>11)m.position.y=.6});conf.forEach((m,i)=>{m.position.y-=.03+(i%4)*.01;m.rotation.y+=.1;if(m.position.y<.9)m.position.y=9});cap.position.y=Math.sin(T*1.2)*.05});
    o.tick=(T)=>ticks.forEach(f=>f(T));
  })();
  try{PLACE_N.spaceship_ascent='우주선 발사·도킹';PLACE_N.spaceship_return='우주선 귀환(재진입·착수)';PLACE_N.space_welcome='귀환 환영'}catch(e){}
})();
