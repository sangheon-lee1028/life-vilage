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
    const aud=[];for(let r=0;r<3;r++)for(let c=0;c<14;c++)aud.push({x:-13+c*2,y:r*.4,z:7.4+r*1.4,yaw:PI,top:PAL[(c+r)%8],bottom:0x14141a,ph:c+r});PEOPLE(k,aud,{anim:'cheer'});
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
    const k=init(GK('gamer_worlds',58,40,28,0x0a0a12,0x05050a,0x3a6ae8,'concrete',{pos:[20,13,19],look:[0,4,-6]},{hemi:.55,sun:.2},0x020206));const{B,M,zb}=k;const rgb=[];
    B(18,1.6,10,0x14141a,0,.8,-6);const edge=G(18.2,.1,10.2,0x3a6ae8,0,1.5,-6,k.root);rgb.push(edge);
    for(let i=0;i<5;i++)station(k,-6+i*3,-9,0,rgb,i*7,TEAM).position.y=1.6;
    const cup=grp(k,0,1.6,-5);const cc=new THREE.Mesh(new THREE.CylinderGeometry(.7,.35,1.6,20),new THREE.MeshLambertMaterial({color:0xcfd4dc,emissive:0x2a2a3a}));cc.position.y=2.6;cup.add(cc);Bx(cup)(.5,1.6,.5,0xcfd4dc,0,1,0,{ns:true});
    for(let i=0;i<5;i++){const x=-3+i*1.5;lift(k.npc(x,-5.6,0,i===2?'wave':'cheers',i!==1,22+i,JERSEY()),1.6)}
    for(const x of[-19,19]){B(10,6,.4,0x0a0a12,x,9,-14);canvasPlane(9.6,5.6,960,560,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1a4a');g.addColorStop(1,'#3a0a14');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 90px sans-serif';c.textAlign='center';c.fillText('WORLD',w/2,190);c.fillText('CHAMPIONS',w/2,300);c.fillStyle='#fff';c.font='bold 64px sans-serif';c.fillText('NOVA GAMING',w/2,430)},k.root,x,9,-13.78)}
    logo(k,0,13,zb+1,14,3,'NOVA · WORLDS','#0a0a1a','#ffe27a');
    const stands=[];for(let r=0;r<7;r++){const a=24+r*1.6,b=15+r*1.3;for(let i=0;i<70+r*6;i++){const t=i/(70+r*6)*PI*2,x=Math.cos(t)*a,z=Math.sin(t)*b-2;if(z<-12||z>6)continue;if(i%2===0)stands.push({x,y:r*.9,z,yaw:Math.atan2(-x,-(z+2)),top:[TEAM,0x3a6ae8,0xf4f4f6,0xffd23f][(i+r)%4],bottom:0x14141a,ph:t*8+r});if(i%3===0){const m=B(2.4,r*.9+.2,1.6,0x14141a,x,(r*.9)/2,z,{ns:true});m.rotation.y=-t}}}PEOPLE(k,stands,{anim:'wave'});
    const dragon=grp(k,0,14,-4);const db=Bx(dragon);const DC=0x6af0ff;db(4,1.2,1.2,DC,0,0,0,{ns:true});db(1.4,1,1,DC,2.6,.4,0,{ns:true});db(.6,.4,.6,0xffe27a,3.3,.5,0,{ns:true});for(let i=0;i<4;i++)db(1,.6-i*.1,.6-i*.1,DC,-2.4-i*1,-.1*i,0,{ns:true});const wL=new THREE.Group();dragon.add(wL);Bx(wL)(3,.1,2.6,0x8a6aff,0,0,1.6,{ns:true});const wR=new THREE.Group();dragon.add(wR);Bx(wR)(3,.1,2.6,0x8a6aff,0,0,-1.6,{ns:true});dragon.traverse(m=>{if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.7}});
    const conf=[];for(let i=0;i<160;i++)conf.push(G(.2,.03,.14,[0xffd23f,0x3a6ae8,0xffffff,TEAM][i%4],0,0,0,k.root));
    const bm=[];for(let i=0;i<12;i++){const t=i/12*PI*2;bm.push(GBEAM(k,Math.cos(t)*22,26,Math.sin(t)*14-2,[0x3a6ae8,0xffe27a,0xffffff][i%3],26,2.2))}
    k.ticks.push((T)=>{rgbTick(rgb,T);cup.position.y=1.6+Math.abs(Math.sin(T*1.5))*.8;cup.rotation.y=T*.5;const a=T*.35;dragon.position.set(Math.cos(a)*16,13+Math.sin(T*.9)*2,-4+Math.sin(a)*9);dragon.rotation.y=-a-PI/2;wL.rotation.x=Math.sin(T*4)*.6;wR.rotation.x=-Math.sin(T*4)*.6;
      conf.forEach((c,i)=>{const u=((T*.14+i/160)%1),q=i*2.39,r=1+(i%13)*1.6;c.position.set(Math.cos(q)*r,24-u*23,-4+Math.sin(q)*r*.6);c.rotation.set(T*3+i,T+i,i)});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.6+i)*.5;b.rotation.x=Math.cos(T*.5+i)*.4})});
    GFIN(k);
  })();
})();
