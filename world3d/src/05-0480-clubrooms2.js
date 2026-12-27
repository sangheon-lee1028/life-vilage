/* ===== 동아리방 2차 다듬기: 창문 · 햇빛 · 벽 장식 · 움직이는 소품(음표, 기포, 불꽃, 깜빡이는 LED …) ===== */
(function(){
  const ext=(key,fn)=>{const o=SCENES[key];if(!o)return;const root=o.root,B=Bx(root),prev=o.tick,ticks=[];
    const yawTo=(x,z)=>Math.atan2(camera.position.x-((o.cx||0)+x),camera.position.z-z);
    fn({root,B,o,ticks,yawTo});o.tick=T=>{if(prev)prev(T);for(const f of ticks)f(T)}};
  const win=(root,B,x,y,z,w,h,ry)=>{   // 창문 + 하늘 + 햇빛 줄기
    B(.18,h+.3,w+.3,0xffffff,x,y,z);
    const p=canvasPlane(w,h,100,140,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7ec8ff');g.addColorStop(1,'#e6f6ff');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(30,40,16,0,7);c.arc(48,36,20,0,7);c.arc(68,42,15,0,7);c.fill();c.fillStyle='#fff';c.fillRect(W/2-2,0,4,H);c.fillRect(0,H/2-2,W,4)},root,x+.1,y,z,Math.PI/2);
    const sh=B(2.4,.06,w*1.2,0xfff6d0,x+1.2,y-1,z,{ns:true});sh.rotation.z=-.5;sh.material=new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.16,depthWrite:false});return p};
  const clock=(root,B,x,y,z)=>{B(.8,.8,.08,0xffffff,x,y,z);canvasPlane(.7,.7,100,100,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(50,50,46,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(50,50);g.lineTo(50,20);g.moveTo(50,50);g.lineTo(72,58);g.stroke()},root,x,y,z+.06)};
  const board=(root,B,x,y,z,ry)=>{B(2.2,1.4,.1,0xb08850,x,y,z);const cols=['#ffd23f','#ff8ab0','#7ad8ff','#9aff9a','#ffffff'];canvasPlane(2,1.2,200,120,(c,W,H)=>{c.fillStyle='#c89a62';c.fillRect(0,0,W,H);for(let i=0;i<8;i++){c.save();c.translate(20+(i%4)*46,16+Math.floor(i/4)*54);c.rotate((i%3-1)*.1);c.fillStyle='#fff';c.fillRect(0,0,38,44);c.fillStyle=cols[i%5];c.fillRect(4,4,30,28);c.restore()}},root,x,y,z+.06)};   // 사진 게시판
  const note=(root,ch,col)=>canvasPlane(.5,.5,64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=col;g.font='50px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,w/2,h/2)},root,0,0,0);
  /* 🎸 밴드부 */
  ext('club_band',({root,B,o,ticks,yawTo})=>{
    win(root,B,-6.4,2.3,.4,2.6,1.7);clock(root,B,-1.6,3.3,-4.3);board(root,B,-4.8,2.3,-4.3);
    B(4.2,.03,3,0x5a2a3a,-1.2,.02,-1.4,{ns:true});B(1.5,.12,.5,0x222,-1.6,1.1,-3.9);B(.05,1,.05,0x888,-1.6,.55,-3.9,{ns:true});for(let i=0;i<10;i++)B(.12,.06,.4,i%3===1?0x111:0xf4f4f0,-2.2+i*.13,1.18,-3.9,{ns:true});   // 키보드
    for(let i=0;i<4;i++)canvasPlane(.8,.8,80,80,(c,w,h)=>{c.fillStyle='#111';c.beginPath();c.arc(40,40,38,0,7);c.fill();c.fillStyle=['#c23a3a','#2a6ab0','#e8b040','#3a8a4a'][i];c.beginPath();c.arc(40,40,14,0,7);c.fill()},root,-6.38,1.4+(i%2)*1.0,-1.6+Math.floor(i/2)*1.1,Math.PI/2);   // 벽의 LP판
    const leds=[0,1,2,3].map(i=>glow(.06,.06,.06,[0x44ff66,0xff4444][i%2],(i<2?.2:1.8)+i*.2,1.3,-3.27,root));
    const notes=[];for(let i=0;i<7;i++)notes.push(note(root,['♪','♫','♬'][i%3],['#ffd23f','#ff6a8a','#6adfff','#9aff7a'][i%4]));
    ticks.push(T=>{notes.forEach((m,i)=>{const k=(T*.28+i/7)%1,ang=i*1.7;m.position.set(-3.4+Math.sin(T*.9+ang)*1.2+k*1.6,1.8+k*1.9,-2.2+Math.cos(ang)*.6);m.rotation.y=yawTo(m.position.x,m.position.z);m.scale.setScalar(.7+Math.sin(k*3.14)*.5);m.material.transparent=true;m.material.opacity=Math.sin(k*3.14)});leds.forEach((l,i)=>{l.material.opacity=.5+Math.abs(Math.sin(T*(3+i)))*.5;l.material.transparent=true})});
  });
  /* 🔬 과학탐구반 */
  ext('club_science',({root,B,ticks})=>{
    win(root,B,-6.4,2.3,.6,2.6,1.7);clock(root,B,-.2,3.4,-4.3);
    B(.5,1.9,.4,0xf0f0e8,-5.6,.95,-3.7,{ns:true});B(.4,.4,.4,0xf0f0e8,-5.6,2.1,-3.7,{ns:true});for(const dx of[-.3,.3])B(.1,1,.1,0xf0f0e8,-5.6+dx,.5,-3.7,{ns:true});   // 인체 모형
    for(let k=0;k<3;k++){B(.6,.5,.4,0x6a8aa8,-5.6+k*.0,.25+k*0,.0,{ns:true}).visible=false}
    B(2.4,.1,.5,0x8a6a42,-5.4,2.2,-1.8);for(let i=0;i<5;i++)meshIn(root,cylOf(.14,.14,.4,8),[0xff7a7a,0x7ad8ff,0x9aff7a,0xffd23f,0xd88aff][i],-6.3+i*.4,2.55,-1.8,false);   // 벽 선반 시약병
    const flame=glow(.14,.3,.14,0xff8a2a,.0,1.35,-2.2,root);meshIn(root,cylOf(.1,.14,.3,8),0x888,0,1.2,-2.2,false);
    const dna=[];for(let i=0;i<14;i++){dna.push([glow(.14,.14,.14,0x4aa8ff,0,0,0,root),glow(.14,.14,.14,0xff5a8a,0,0,0,root)])}
    const bub=[];for(let i=0;i<8;i++)bub.push(glow(.09,.09,.09,0x9aff9a,0,0,0,root));
    ticks.push(T=>{flame.scale.set(1+Math.sin(T*18)*.15,1+Math.sin(T*13)*.3,1);dna.forEach(([a,b],i)=>{const y=.9+i*.16,ang=T*1.6+i*.6;a.position.set(5.2+Math.cos(ang)*.35,y,-3.6+Math.sin(ang)*.35);b.position.set(5.2-Math.cos(ang)*.35,y,-3.6-Math.sin(ang)*.35)});bub.forEach((m,i)=>{const k=(T*.5+i/8)%1;m.position.set(-3.4+Math.sin(i*2+T)*.12,1.2+k*.9,-2.2);m.scale.setScalar(.6+k)})});
  });
  /* 🤲 봉사 동아리 */
  ext('club_volunteer',({root,B,ticks,yawTo})=>{
    win(root,B,-6.4,2.3,.4,2.6,1.7);clock(root,B,-2.6,3.4,-4.3);
    canvasPlane(2.4,1.5,240,150,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#e8486a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('봉사 일정',12,28);c.fillStyle='#555';c.font="15px 'Malgun Gothic',sans-serif";['화 · 도시락 나눔','목 · 연탄 봉사','토 · 아동센터'].forEach((t,i)=>c.fillText(t,14,60+i*28))},root,-6.38,2.2,-1.8,Math.PI/2);   // 일정표
    B(1,.9,.8,0xe8486a,-5.3,.45,1.4);B(.7,.1,.5,0x8a1a2a,-5.3,.95,1.4,{ns:true});   // 모금함
    B(.5,.5,.5,0xfff6d8,-1.4,.25,-3.9);for(let i=0;i<3;i++)B(.5,.18,.7,[0xf8a0b8,0x9ad8f8,0xf8e08a][i],-5.2,.1+i*.19,-3.2);   // 담요
    B(.3,.5,.3,0xffffff,3.4,1.3,-2.2,{ns:true});for(let i=0;i<4;i++)B(.18,.18,.18,[0xff7a9a,0xffd23f,0xff9a5a,0xffffff][i],3.3+i*.06,1.7+i*.05,-2.2,{ns:true});   // 꽃병
    const sp=[];for(let i=0;i<6;i++)sp.push(glow(.08,.08,.08,0xfff0a8,0,0,0,root));
    ticks.push(T=>sp.forEach((m,i)=>{const k=(T*.4+i/6)%1;m.position.set(-1+i*1.3+Math.sin(T+i)*.3,1.6+k*1.4,-2.5+Math.cos(i)*.5);m.scale.setScalar(1.3-k)}));
  });
  /* 📖 독서 동아리 */
  ext('club_book',({root,B,ticks})=>{
    win(root,B,-6.4,2.4,.4,2.6,1.8);clock(root,B,0,3.5,-4.3);
    B(3.6,.03,2.4,0x8a2a3a,0,.02,.6,{ns:true});B(.08,3.2,.12,0x6a4a2a,-3.2,1.6,-3.9,{ns:true});B(.08,3.2,.12,0x6a4a2a,-3.5,1.6,-3.9,{ns:true});for(let i=0;i<8;i++)B(.4,.06,.1,0x6a4a2a,-3.35,.4+i*.4,-3.9,{ns:true});   // 책장 사다리
    B(.8,.5,.8,0x8a5a32,-3.8,.25,1.6);B(.3,.2,.3,0xffffff,-3.8,.65,1.6,{ns:true});const st=steam(root,-3.8,.9,1.6,2,0xf4f4f0,.6,.12,.1);
    B(.4,.08,.4,0x3a6a3a,5.2,1.6,-3.2);meshIn(root,new THREE.SphereGeometry(.35,12,10),0x3a7ac8,5.2,1.35,-3.2,false);B(.05,.7,.05,0x888,5.2,.85,-3.2,{ns:true});   // 지구본
    const pg=[];for(let i=0;i<6;i++)pg.push(glow(.2,.01,.14,0xfff4d6,0,0,0,root));
    ticks.push(T=>{st(T);pg.forEach((m,i)=>{const k=(T*.18+i/6)%1;m.position.set(-1.6+i*.6,1.3+k*1.8,-1.6+Math.sin(T+i)*.3);m.rotation.set(T+i,T*.7,0);m.material.opacity=Math.sin(k*3.14);m.material.transparent=true})});
  });
  /* 🍳 요리 동아리 */
  ext('club_cook',({root,B,ticks})=>{
    win(root,B,-6.4,2.4,.4,2.6,1.7);clock(root,B,-5,3.3,-4.3);
    B(1.3,2.4,1,0xe8ecf0,-5.6,1.2,-3.6);B(.05,.5,.05,0x888,-5.0,1.4,-3.08,{ns:true});B(.05,1.2,.05,0x888,-5.0,.6,-3.08,{ns:true});cabFace(B,1.3,2.4,1,0xe8ecf0,-5.6,1.2,-3.6,'fridge');   // 냉장고
    B(1.8,.9,1.2,0xc8ccd2,-5.4,.45,.6);B(1.5,.1,.9,0x4a5a6a,-5.4,.95,.6,{ns:true});B(.1,.35,.1,0xaaa,-5.8,1.2,.6,{ns:true});B(.4,.08,.1,0xaaa,-5.65,1.38,.6,{ns:true});   // 싱크대
    B(1.1,.08,.6,0xc8a070,2.2,1.12,-3.2,{ns:true});for(let i=0;i<5;i++)B(.2,.12,.2,[0xe84a4a,0x3f9a4a,0xffd23f,0xff8a2a,0xe8d8b0][i],1.8+i*.22,1.22,-3.2,{ns:true});   // 도마와 채소
    for(let i=0;i<5;i++){B(.04,.4,.04,0x6a5a42,-1.4+i*.35,3.0,-4.35,{ns:true});B(.2,.3,.2,[0xf4f0e0,0xd8402a,0x3f9a4a][i%3],-1.4+i*.35,2.7,-4.35,{ns:true})}   // 매달린 마늘·고추
    canvasPlane(1.6,1.1,160,110,(c,W,H)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,W,H);c.fillStyle='#a8482a';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('오늘의 레시피',10,24);c.fillStyle='#555';c.font="13px 'Malgun Gothic',sans-serif";['· 계란 3개','· 버터 한 스푼','· 소금 한 꼬집','· 중불에서 천천히'].forEach((t,i)=>c.fillText(t,12,48+i*18))},root,-2.8,2.2,-4.34);
    const sz=[];for(let i=0;i<8;i++)sz.push(glow(.05,.05,.05,0xffd88a,0,0,0,root));
    ticks.push(T=>sz.forEach((m,i)=>{const k=(T*1.2+i/8)%1;m.position.set(-2.8+(i%2)*2.2+Math.sin(i*3)*.2,1.3+Math.sin(k*3.14)*.5,-3.2+(i%3)*.1);m.scale.setScalar(1.2-k)}));
  });
  /* 📷 촬영 동아리 */
  ext('club_film',({root,B,ticks,yawTo})=>{
    clock(root,B,5.4,3.3,-4.3);
    B(.1,2.4,.1,0x333,-3.4,1.2,.4,{ns:true});B(.08,.08,2.2,0x222,-3.4,2.4,-.6,{ns:true});B(.25,.18,.25,0x222,-3.4,2.4,-1.7,{ns:true});   // 붐마이크
    B(.9,.1,.9,0x222,3.8,.5,1.6);B(.06,.5,.06,0x555,3.5,.25,1.3,{ns:true});B(.06,.5,.06,0x555,4.1,.25,1.9,{ns:true});B(.8,.4,.06,0x222,3.8,.9,1.2).rotation.x=-.2;   // 디렉터 체어
    for(let i=0;i<2;i++)for(const x of[-1.4,0,1.4])B(.08,.05,3.4,0x555,x,.03,-1.4,{ns:true});
    B(1.6,1,.1,0x15151a,-5.2,1.3,-1.8);const mon=canvasPlane(1.4,.8,140,80,(c,W,H)=>{c.fillStyle='#113';c.fillRect(0,0,W,H);c.fillStyle='#3a7a5a';c.fillRect(20,20,100,50);c.fillStyle='#ffd0a0';c.beginPath();c.arc(70,38,10,0,7);c.fill()},root,-5.2,1.3,-1.74);
    const rec=[0,1].map(i=>glow(.14,.14,.14,0xff2a2a,-5.8+i*.2,1.9,-1.7,root));
    for(let i=0;i<3;i++){const r=meshIn(root,cylOf(.3,.3,.06,16),0x2a2a30,5.4,.5+i*.1,-1.8,false);r.rotation.x=Math.PI/2}   // 필름 릴
    const dust=[];for(let i=0;i<8;i++)dust.push(glow(.04,.04,.04,0xffffff,0,0,0,root));
    ticks.push(T=>{mon.material.opacity=.85+Math.sin(T*9)*.1;mon.material.transparent=true;rec[0].material.opacity=Math.sin(T*4)>0?1:.2;rec[0].material.transparent=true;dust.forEach((m,i)=>{const k=(T*.25+i/8)%1;m.position.set(-.6+Math.sin(i*2+T*.5)*1.8,.8+k*2.4,-2.4+Math.cos(i)*.8);m.scale.setScalar(.8+Math.sin(k*3.14))})});
  });
  /* 🎭 연극부 */
  ext('club_theater',({root,B,ticks})=>{
    B(1.6,2.2,.3,0x5a3a2a,-6.2,1.1,-.4);canvasPlane(1.3,1.9,130,190,(c,W,H)=>{c.fillStyle='#2a2a34';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#c8e0f0');g.addColorStop(1,'#7a98b0');c.fillStyle=g;c.fillRect(8,8,W-16,H-16);for(let i=0;i<8;i++){c.fillStyle='#fff6c0';c.beginPath();c.arc(14+i%2*(W-28),24+Math.floor(i/2)*38,7,0,7);c.fill()}},root,-6.04,1.1,-.4,Math.PI/2);   // 화장대 거울
    for(let i=0;i<5;i++){B(.05,1.6,.05,0x555,-6.2,.8,2+i*0,{ns:true}).visible=false}
    B(.06,2,.06,0x6a4a2a,-6,1,2.4,{ns:true});B(1.6,.06,.06,0x6a4a2a,-6,2,2.4,{ns:true});for(let i=0;i<4;i++)B(.4,1.2,.12,[0xc23a3a,0x2a6ab0,0xe8b040,0x7a4aa8][i],-6.6+i*.45,1.3,2.4,{ns:true});   // 의상 행거
    const beams=[0xffe8a8,0xffd0ff,0xa8e8ff].map((c,i)=>{const m=meshIn(root,coneOf(1.3,4,14),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.1,depthWrite:false}),-2.8+i*2.8,2.3,-2.4,false);return m});
    const fog=[];for(let i=0;i<8;i++)fog.push(glow(.9,.18,.9,0xf0e8f8,0,0,0,root));
    ticks.push(T=>{beams.forEach((m,i)=>{m.rotation.z=Math.sin(T*.7+i*2)*.35;m.rotation.x=Math.cos(T*.5+i)*.2});fog.forEach((m,i)=>{m.position.set(-3+i*.9+Math.sin(T*.4+i)*.5,.6+Math.sin(T+i)*.08,-2.4+Math.cos(T*.3+i)*.8);m.material.opacity=.12;m.material.transparent=true})});
  });
  /* ⚽ 체육부 */
  ext('club_sports',({root,B,ticks})=>{
    win(root,B,-6.9,2.7,.4,2.6,1.6);clock(root,B,-1.2,3.4,-4.85);
    B(2.6,.1,.5,0x8a6a42,-6.5,2.3,-1.8);for(let i=0;i<3;i++){meshIn(root,cylOf(.16,.1,.4,10),0xe8c840,-7.2+i*.7,2.7,-1.8,false);meshIn(root,cylOf(.22,.22,.04,10),0xe8c840,-7.2+i*.7,2.45,-1.8,false)}   // 트로피 선반
    B(.5,1.1,.5,0xcfe8ff,6,.55,1.8);B(.3,.3,.3,0x4aa8e8,6,1.3,1.8,{ns:true});   // 정수기
    for(let i=0;i<5;i++)B(.05,2.6,.05,0xc8a870,-3+i*.9,1.3,-4.8,{ns:true});for(let i=0;i<7;i++)B(4,.05,.05,0xc8a870,-1,.3+i*.4,-4.75,{ns:true});   // 스웨덴 월바
    canvasPlane(2.4,.9,240,90,(c,W,H)=>{c.fillStyle='#111';c.fillRect(0,0,W,H);c.fillStyle='#ff5a4a';c.font='bold 40px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('2 : 1',W/2,H/2)},root,4,3.4,-4.78);   // 점수판
    const bl=meshIn(root,new THREE.SphereGeometry(.26,12,10),0xe8702a,-3.4,.3,.8,false);
    ticks.push(T=>{const k=Math.abs(Math.sin(T*3.2));bl.position.set(-3.4,.28+k*1.1,.8);bl.scale.set(1,1-(1-k)*.08,1)});
  });
  /* 🎨 미술부 */
  ext('club_art',({root,B,ticks})=>{
    win(root,B,-6.4,2.4,.6,2.8,1.8);clock(root,B,2.2,3.4,-4.3);
    for(let i=0;i<4;i++){B(.5,.7,.5,0xf4f0e8,-5.4,.35+i*0,-3+i*.0,{ns:true}).visible=false}
    B(1.4,1.4,.8,0xf4f0e8,-5.6,.7,-3.8);B(.9,.9,.6,0xf4f0e8,-5.6,1.85,-3.8,{ns:true});   // 대형 석고상
    B(1.6,1.6,.1,0x8a6a42,4.8,1.2,-3.6);for(let i=0;i<3;i++)canvasPlane(.4,.55,60,80,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,['#ff8a5a','#5ad8ff','#d88aff'][i]);g.addColorStop(1,'#ffffff');c.fillStyle=g;c.fillRect(0,0,W,H)},root,4.2+i*.5,1.2,-3.52);   // 건조대 그림
    for(let i=0;i<3;i++)B(.4,.5,.4,[0xe85a5a,0x5ab8e8,0xe8d03a][i],5.4,.25+0,-1.2+i*.5,{ns:true});   // 물감통
    const drop=glow(.07,.12,.07,0xff5a5a,-3.2,1.2,-2.4,root);
    const dust=[];for(let i=0;i<9;i++)dust.push(glow(.04,.04,.04,0xfff6d8,0,0,0,root));
    ticks.push(T=>{const k=(T*.5)%1;drop.position.set(-3.2,1.2-k*1.1,-2.4);drop.material.opacity=1-k;drop.material.transparent=true;dust.forEach((m,i)=>{const kk=(T*.14+i/9)%1;m.position.set(-5+kk*3+Math.sin(i)*.4,1+Math.sin(i*2+T*.7)*.6+1,.4+Math.cos(i)*1.2)})});
  });
  /* 💻 코딩 동아리 */
  ext('club_coding',({root,B,o,ticks,yawTo})=>{
    win(root,B,-6.4,2.4,.8,2.6,1.7);clock(root,B,2,3.4,-4.3);
    B(4.4,.05,.05,0xfffbe8,-1.5,3.7,-1.6,{ns:true});const strip=glow(4.4,.06,.2,0xcfe8ff,-1.5,3.72,-1.6,root);   // 천장 조명
    const syms=[];for(let i=0;i<7;i++)syms.push(canvasPlane(.5,.5,64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=['#4aff8a','#7ac8ff','#ffd23f','#ff9ad0'][i%4];g.font="bold 30px monospace";g.textAlign='center';g.textBaseline='middle';g.fillText(['</>','{ }','01','&&','=>','#','++'][i],w/2,h/2)},root,0,0,0));
    const mons=o.mons||[];
    ticks.push(T=>{syms.forEach((m,i)=>{const k=(T*.22+i/7)%1;m.position.set(-4.2+(i%4)*2.6+Math.sin(T+i)*.3,2.1+k*1.5,-1.8+Math.cos(i)*.2);m.rotation.y=yawTo(m.position.x,m.position.z);m.scale.setScalar(.6+Math.sin(k*3.14)*.5);m.material.transparent=true;m.material.opacity=Math.sin(k*3.14)*.9});mons.forEach((m,i)=>{m.material.opacity=.9+Math.sin(T*7+i*2)*.08;m.material.transparent=true})});
  });
  /* 🗣️ 토론부 */
  ext('club_debate',({root,B,ticks})=>{
    win(root,B,-6.4,2.4,.4,2.6,1.7);clock(root,B,-4.8,3.4,-4.3);
    for(const [x,c,t] of[[-4.6,0x2a6ab0,'찬'],[4.6,0xd8362a,'반']]){B(.06,2.4,.06,0x888,x,1.2,-3.4,{ns:true});const f=canvasPlane(1.1,.7,110,70,(g,W,H)=>{g.fillStyle='#'+c.toString(16).padStart(6,'0');g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font="bold 40px 'Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H/2)},root,x+.6,2.1,-3.4);f.userData.fl=1}
    B(1.6,.8,1,0x6a4a2a,0,.4,-.4);B(1.8,.1,1.1,0x8a6a42,0,.85,-.4,{ns:true});B(.4,.12,.14,0x4a3a2a,.3,.97,-.4,{ns:true});B(.1,.25,.1,0x4a3a2a,.3,1.1,-.4,{ns:true});   // 심판석과 의사봉
    for(const x of[-1.4,1.4]){B(.05,1.4,.05,0x555,x,.7,-1.6,{ns:true});B(.14,.2,.14,0x222,x,1.5,-1.6,{ns:true})}   // 마이크 스탠드
    canvasPlane(1.8,1,180,100,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#2a6ab0';c.fillRect(20,60,40,30);c.fillStyle='#d8362a';c.fillRect(100,30,40,60);c.fillStyle='#222';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('현재 득표',10,22)},root,5.4,2.2,-1.6);
    const flags=root.children.filter(m=>m.userData&&m.userData.fl);
    ticks.push(T=>flags.forEach((f,i)=>{f.rotation.y=Math.sin(T*3+i*2)*.2;f.position.y=2.1+Math.sin(T*2+i)*.03}));
  });
  /* 🐾 동물·원예반 */
  ext('club_animal',({root,B,ticks})=>{
    B(2.8,.06,1.8,0x5ab8e8,-4.2,.04,2);B(3.2,.14,2.2,0x8a8a80,-4.2,.0,2).position.y=-.02;   // 연못
    const rip=[0,1,2].map(i=>glow(.5,.02,.5,0xcdeaff,-4.2,.1,2,root));
    for(let i=0;i<3;i++){B(1,.8,.8,0xd8c068,5.6,.4,2+i*1,{ns:true});B(1.05,.05,.85,0xe8d078,5.6,.82,2+i*1,{ns:true})}   // 건초더미
    B(7,.8,.12,0xb08850,0,.4,-5.2);for(let i=0;i<15;i++)B(.1,1.1,.1,0xb08850,-3.5+i*.5,.55,-5.2,{ns:true});   // 나무 울타리
    const bees=[];for(let i=0;i<3;i++)bees.push(glow(.14,.1,.14,0xffd23f,0,0,0,root));
    const bird=glow(.22,.14,.14,0x5a8ad8,0,0,0,root);
    const hop=[0,2].map((ci,i)=>{const r=makeAnimal('rabbit',ci);r.g.scale.setScalar(1.5);r.g.position.set(-2+i*4.4,0,1.6);root.add(r.g);return r});
    ticks.push(T=>{rip.forEach((m,i)=>{const k=(T*.35+i/3)%1;m.scale.set(1+k*4,1,1+k*4);m.material.opacity=.5*(1-k);m.material.transparent=true});bees.forEach((m,i)=>{m.position.set(-1+i*2.2+Math.sin(T*3+i)*.6,1.4+Math.sin(T*4+i*2)*.25,-3+Math.cos(T*2+i)*.9)});bird.position.set(Math.sin(T*.5)*5,3.4+Math.sin(T*1.3)*.3,-2);hop.forEach((r,i)=>{const ang=T*.45+i*3.2,cx0=-2+i*4.4;r.g.position.set(cx0+Math.cos(ang)*1.1,0,1.6+Math.sin(ang)*.8);r.g.rotation.y=-ang;r.tick(T,'walk',i*2)})});
  });
})();
