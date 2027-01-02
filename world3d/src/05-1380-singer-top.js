/* ===== 가수 장면 4개: 오디션 예선(1~2) · 주경기장 월드투어(4~5) · 연말 가요대상(4~5) · 명예의 거리 별 제막(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const STAR=(c)=>GKOUT(c||0xf4f4f6,0x14141a,{jacket:c||0xf4f4f6});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const mic=(k,x,z,y)=>{k.B(.04,1.4,.04,0x3a3a42,x,(y||0)+.7,z,{ns:true});k.B(.12,.18,.12,0x14141a,x,(y||0)+1.5,z,{ns:true})};

  /* ===== 🎤 1~2단계: 오디션 예선 — 번호표를 단 참가자, 심사위원 셋 ===== */
  (function(){
    const k=init(GK('singer_audition',20,14,5,0x8a8a94,0xe8e8ec,0x3a3a46,'concrete',{pos:[10,6,9],look:[0,1.2,-2]},{hemi:.95,sun:.45},0xe8e8ec));const{B,M,zb}=k;Object.assign(k.o.spots.stand,{x:3,z:2.4});Object.assign(k.o.spots.sit,{x:3,z:2.4});
    k.sign('○○ 오디션 · 1차 예선',0,4,zb+.2,7,.8,'#fff','#8a3ac8',32);
    B(5,.9,1.2,0x2a2a32,0,.45,1.4);for(let i=0;i<3;i++){const x=-1.6+i*1.6;k.chair(x,2.4,0x14141a);k.npc(x,2.4,PI,'sit',i!==1,38+i*6,i===1?DRESS(0x14141a):SUIT(0x2a2a3a));B(.4,.3,.04,0xf4f4f6,x,1.05,1,{ns:true})}
    B(1.4,.04,1.4,0xf4d83a,0,.02,-2.4,{ns:true});mic(k,0,-2);const me=k.npc(0,-2.6,0,'idle',true,19,STAR(0x3a6ae8));k.sign('No.247',0,1.15,-2.42,.5,.3,'#14141a','#fff',16);
    for(let i=0;i<6;i++){k.chair(-8+i*1.1,-4.6,0x6a6a72);k.npc(-8+i*1.1,-4.6,0,'sit',i%2===0,17+i,GKOUT(PAL[i%8],0x2a2a38))}
    B(.06,1.6,.06,0x3a3a42,3.6,.8,-1,{ns:true});B(.8,.5,.4,0x14141a,3.6,1.7,-1,{ns:true});k.npc(4.4,-.4,face(4.4,-.4,0,-2.6),'film',true,30,GKOUT(0x2a2a32,0x2a2a32));
    const nt=[];for(let i=0;i<6;i++)nt.push(canvasPlane(.4,.5,40,50,(c,w,h)=>{c.fillStyle='#8a3ac8';c.font='bold 42px serif';c.fillText('♪',4,42)},k.root,0,2,-2.6));
    k.lamp(0,4,-2,0xfff0e0,1,12);
    k.ticks.push((T)=>nt.forEach((n,i)=>{const u=((T*.3+i/6)%1);n.position.set(Math.sin(i*2+T)*.8,1.8+u*2.4,-2.4);n.visible=u<.9}));
    GFIN(k);
  })();

  /* ===== 🏟️ 4~5단계: 주경기장 월드투어 — 5만 관중, 응원봉 바다, 불기둥 ===== */
  (function(){
    const k=init(GK('singer_stadium',56,40,24,0x2a4a2a,0x05050a,0x2a2a32,'grass',{pos:[30,17,30],look:[0,3,-6]},{hemi:.55,sun:.2},0x05050a,{x:1,y:1.6,z:2.4,yaw:PI}));const{B,M,zb}=k;
    B(28,1.6,9,0x14141a,0,.8,-12);B(4,1.6,16,0x14141a,0,.8,0);B(9,1.6,9,0x14141a,0,.8,9);
    B(32,14,.6,0x0a0a10,0,8,-17,{ns:true});const led=[];for(let c=0;c<12;c++)for(let r=0;r<5;r++)led.push(G(2.4,2.4,.06,0xff4a9a,-13.2+c*2.4,2.5+r*2.5,-16.6,k.root));
    const me=lift(k.npc(0,9,PI,'wave',true,30,STAR(0xd8b84a)),1.6);mic(k,0,9.6,1.6);
    for(let i=0;i<6;i++)lift(k.npc(-10+i*4,-11,0,'cheers',i%2===0,24,GKOUT(0x14141a,0x14141a,{jacket:0x14141a})),1.6);
    const fl=[];for(const x of[-13,-8,8,13])for(let j=0;j<6;j++)fl.push([G(.6,.8,.6,j%2?0xff7a1a:0xffd23f,x,1.6,-9,k.root),x,j]);
    const crowd=[],sticks=[];for(let r=0;r<10;r++)for(let c=0;c<30;c++){const x=-27+c*1.85,z=-6+r*2.1;if(Math.abs(x)<3.2&&z<8)continue;if(Math.abs(x)<5.4&&z>4&&z<14)continue;crowd.push({x,z,yaw:Math.atan2(-x,9-z)*0+PI,top:PAL[(c*3+r)%8],bottom:0x14141a,ph:c*.4+r*.7})}PEOPLE(k,crowd,{anim:'wave'});
    crowd.forEach((p,i)=>{if(i%2===0)sticks.push(G(.1,.5,.1,0xff4a9a,p.x+.35,2.2,p.z,k.root))});
    for(const [x,z] of[[-26,-18],[26,-18]]){B(.8,20,.8,0x4a4a52,x,10,z);for(let i=0;i<4;i++)G(.9,.7,.1,0xfff4d8,x-1.4+i*.9,20,z+(z<0?.5:-.5),k.root)}
    const bm=[];for(let i=0;i<10;i++)bm.push(GBEAM(k,-18+i*4,22,-12,[0xff4a9a,0x6aa8ff,0xffe27a][i%3],22,2.2));
    k.sign('WORLD TOUR · SEOUL MAIN STADIUM',0,16.6,-16.6,22,1.6,'#fff','#8a1a5a',56);
    k.ticks.push((T)=>{led.forEach((m,i)=>m.material.color.setHSL(((i%12)*.03+Math.floor(i/12)*.05+T*.1)%1,.85,.55));const h=((T*.15)%1);sticks.forEach((s,i)=>{s.material.color.setHSL((h+(i%30)*.01)%1,.9,.6);s.rotation.z=Math.sin(T*4+i*.3)*.5});fl.forEach(([f,x,j])=>{const on=Math.sin(T*1.6+x)>.5;const s=on?1+Math.abs(Math.sin(T*14+j))*1.4:0;f.scale.set(s,s*1.8,s);f.position.y=1.8+j*.9*s});bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.9+i)*.5;b.rotation.x=Math.cos(T*.7+i)*.3})});
    GFIN(k);
  })();

  /* ===== 🏆 4~5단계: 연말 가요대상 — 아티스트석 원형 테이블, 대상 발표 순간 ===== */
  (function(){
    const k=init(GK('singer_awards',46,32,16,0x14141a,0x08080e,0xd8b84a,'carpet',{pos:[25,13,24],look:[0,3,-6]},{hemi:.7,sun:.3},0x05050a));const{B,M,zb}=k;
    B(36,12,.4,0x05050a,0,7,zb+.3,{ns:true});canvasPlane(34,11,1700,550,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,40,w/2,h/2,w/2);g.addColorStop(0,'#8a6a10');g.addColorStop(1,'#08060a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 90px sans-serif';c.textAlign='center';c.fillText('○○ MUSIC AWARDS',w/2,150);c.fillStyle='#ffe27a';c.font='bold 200px sans-serif';c.fillText('대 상',w/2,380);c.fillStyle='#fff';c.font='bold 70px sans-serif';c.fillText('올해의 가수 ○○○',w/2,490)},k.root,0,7,zb+.52);
    B(26,1.4,9,0x1a1a26,0,.7,-10);G(26,.06,9.04,0xd8b84a,0,1.42,-10,k.root);
    const me=lift(k.npc(0,-9,0,'wave',false,29,DRESS(0xf4f4f6)),1.4);mic(k,.8,-8.6,1.4);const tro=grp(k,-.9,1.4,-9);const cup=new THREE.Mesh(new THREE.CylinderGeometry(.35,.18,.9,16),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a5010}));cup.position.y=1.3;tro.add(cup);
    for(const x of[-4,4])lift(k.npc(x,-10.4,face(x,-10.4,0,-9),'cheers',x<0,45,x<0?SUIT(0x14141a,0xd8b84a):DRESS(0x8a1a2a)),1.4);
    for(let t=0;t<12;t++){const x=-17+(t%6)*6.8,z=-1+Math.floor(t/6)*6;k.M(new THREE.CylinderGeometry(1.6,1.6,.1,18),0xf4f4f6,x,.9,z);k.M(new THREE.CylinderGeometry(.2,.2,.9,8),0x2a2a32,x,.45,z);for(let i=0;i<6;i++){const a=i/6*PI*2,px=x+Math.cos(a)*2.2,pz=z+Math.sin(a)*2.2;k.npc(px,pz,face(px,pz,0,-9),i%2?'cheers':'wave',(i+t)%2===0,20+((i*5+t*3)%15),(i+t)%3===0?DRESS(PAL[(i+t)%8]):GKOUT(PAL[(i*3+t)%8],0x14141a,{jacket:0x14141a}))}}
    const aud=[];for(let r=0;r<4;r++)for(let c=0;c<22;c++)aud.push({x:-21+c*2,y:r*.5,z:11+r*1.6,yaw:PI,top:PAL[(c+r*3)%8],bottom:0x14141a,ph:c*.4+r});PEOPLE(k,aud,{anim:'cheer'});for(let r=0;r<4;r++)B(46,r*.5+.1,1.6,0x2a1a1a,0,r*.25,11+r*1.6,{ns:true});
    const conf=[];for(let i=0;i<120;i++)conf.push(G(.16,.03,.1,[0xffd23f,0xffffff,0xff6ab0][i%3],0,0,0,k.root));
    const bm=[];for(let i=0;i<8;i++)bm.push(GBEAM(k,-14+i*4,15,-9,[0xffe27a,0xffffff][i%2],14,1.6));
    k.ticks.push((T)=>{tro.rotation.y=T;conf.forEach((c,i)=>{const u=((T*.15+i/120)%1),a=i*2.39,r=1+(i%11)*1.8;c.position.set(Math.cos(a)*r,15-u*14,-6+Math.sin(a)*r*.6);c.rotation.set(T*3+i,T+i,i)});bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.8+i)*.4)});
    GFIN(k);
  })();

  /* ===== ⭐ 5단계 전용: 명예의 거리 별 제막 — 핸드프린팅, 팬들의 꽃길 ===== */
  (function(){
    const k=init(GK('singer_walk_of_fame',40,26,16,0xc8b8a8,0x8ab0d8,0x8a7a6a,'concrete',{pos:[9,5.5,3.5],look:[-1,.8,-2]},{hemi:1,sun:.8},0x8ab0d8));const{B,M,zb}=k;
    for(let i=0;i<8;i++){const h=8+((i*5)%4)*2,x=-17+i*4.8;B(4.4,h,3,[0xe8d8c8,0xd8c8b8,0xc8d0d8][i%3],x,h/2,zb+1.6);for(let r=0;r<Math.floor(h/2);r++)for(let c=0;c<3;c++)G(.9,1,.04,0x8ac8f0,x-1.3+c*1.3,1.4+r*2,zb+3.12,k.root)}
    k.sign('명예의 거리 · WALK OF FAME',0,9.6,zb+3.2,14,1.2,'#ffe27a','#8a1a2a',50);
    B(40,.04,4,0x8a7a6a,0,.03,-2,{ns:true});for(let i=0;i<8;i++){const x=-17.5+i*5;B(1.6,.05,1.6,0xe8a0a8,x,.06,-2,{ns:true});k.M(new THREE.OctahedronGeometry(.5),0xd8b84a,x,.12,-2).scale.set(1,.1,1)}
    const star=k.M(new THREE.OctahedronGeometry(.9),0xffe27a,0,.14,-2,0x8a6a10);star.scale.set(1,.12,1);B(2.8,.06,2.8,0xf4a0b0,0,.05,-2,{ns:true});
    const cloth=G(3,.6,3,0x8a1a2a,0,.4,-2,k.root);
    B(1.4,.3,1,0x9a9a9a,2.6,.15,-.6);for(const dx of[-.3,.3])B(.3,.04,.42,0x5a5a5a,2.6+dx,.32,-.6,{ns:true});
    k.npc(.4,-.6,PI*.9,'wave',true,62,SUIT(0x14141a,0xd8b84a));k.npc(-2.4,-.8,face(-2.4,-.8,0,-2),'cheers',false,48,DRESS(0x3a6ae8));
    B(2,.04,14,0xff8ab0,0,.04,6,{ns:true});const fans=[];for(let r=0;r<2;r++)for(let i=0;i<9;i++)for(const s of[-1,1])fans.push({x:s*(2.2+r*1.2),z:3.2+i*1.2,yaw:s>0?-PI/2:PI/2,top:PAL[(i*3+r+(s>0?2:0))%8],bottom:0x2a2a38,ph:i*.6+r});PEOPLE(k,fans,{anim:'cheer'});
    const press=[];for(let i=0;i<8;i++){const x=-9+i*1.3;k.npc(x,1.6,face(x,1.6,0,-2),'film',i%2===0,30+i*3,GKOUT(0x2a2a32,0x2a2a32));press.push(G(.2,.2,.2,0xffffff,x+.1,2.1,1.2,k.root))}
    const petals=[];for(let i=0;i<60;i++)petals.push(G(.16,.03,.12,[0xff8ab0,0xffffff,0xffd23f][i%3],0,0,0,k.root));
    k.ticks.push((T)=>{const u=(T%12)/12;cloth.visible=u<.35;cloth.position.y=.4+(u>.25?(u-.25)*30:0);star.rotation.y=T*.5;press.forEach((p,i)=>p.visible=Math.sin(T*8+i*2.3)>.85);petals.forEach((p,i)=>{const v=((T*.2+i/60)%1),a=i*2.39;p.position.set(Math.cos(a)*(1+(i%5)),8-v*8,6+Math.sin(a)*6);p.rotation.set(T+i,T*2,i)})});
    GFIN(k);
  })();
})();
