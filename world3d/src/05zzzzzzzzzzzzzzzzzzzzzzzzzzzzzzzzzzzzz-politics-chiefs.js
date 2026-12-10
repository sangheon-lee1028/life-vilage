/* ===== 정치인 4·5단계 + 경찰청장·소방청장 5단계 (장면마다 구조가 다르다) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x2a2a3a];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const COP=(c)=>GKOUT(0x2a4a7a,0x1a2a4a,{jacket:0x2a4a7a,cap:c||0x1a2a4a});
  const FIRE=(c)=>GKOUT(0x3a3a42,0x3a3a42,{jacket:c||0xd8a82a,cap:c||0xd8a82a});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0xc83a3a});
  const DRESS=(c)=>GKOUT(c||0xe8608a,c||0xe8608a,{skirt:true});
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,16),c,x,y,z,em,op);
  const FORM=(k,x0,z0,cols,rows,gx,gz,bodyC)=>PFORM(k,x0,z0,cols,rows,gx,gz,bodyC,0x1a2a4a,0x14203a);
  const truck=(k,x,z,yaw)=>{const g=grp(k,x,0,z);g.rotation.y=yaw||0;const b=Bx(g);b(5.6,1.8,2.2,0xc82a2a,0,1.3,0);b(1.8,1.7,2.2,0xc82a2a,-3.4,1.25,0);b(.1,.8,2,0xbfe4ff,-4.3,1.6,0,{ns:true});b(5.6,.12,2.3,0xf4f4f4,0,1.15,0,{ns:true});for(const dx of[-3.2,-1.4,1.6,3.4])for(const dz of[-1.1,1.1])b(.9,.9,.3,0x1a1a1a,dx,.45,dz,{ns:true});b(.5,.3,2.3,0xffd23f,-3.4,2.3,0,{ns:true});return {g,b}};

  /* ================= 🏛️ 4단계 국회의원: 선거 사무소 — 개표 현황판 + 당선 장미 ================= */
  (function(){
    const k=init(GK('mp_elected',30,18,7,0xc8c0b0,0xf6f0e4,0x2a4a9a,'carpet',{pos:[16,8.5,14],look:[0,2.2,-3.2]},{hemi:.95,sun:.4},0xe8e4d8));const{B,M,zb}=k;
    canvasPlane(7,5.2,420,312,(c,w,h)=>{c.fillStyle='#14335a';c.fillRect(0,0,w,h);c.fillStyle='#8aa8c8';c.beginPath();c.arc(w/2,110,64,0,PI*2);c.fill();c.fillRect(w/2-90,170,180,90);c.fillStyle='#fff';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('기호 2번  ○○○',w/2,40);c.fillStyle='#ffe27a';c.font='bold 30px sans-serif';c.fillText('국민과 함께, 지역과 함께',w/2,295)},k.root,0,3.6,zb+.2);
    const rose=grp(k,2.6,4.6,zb+.5);const rm=Bx(rose);rm(1.4,1.4,.12,0xe8303a,0,0,0,{ns:true});rm(.9,.9,.14,0xff5a6a,0,0,.04,{ns:true});rm(.4,.4,.16,0xffa0a8,0,0,.08,{ns:true});rm(.4,1.5,.08,0xe8303a,-.35,-1.2,0,{ns:true});rm(.4,1.5,.08,0xe8303a,.35,-1.2,0,{ns:true});
    const win=k.sign('당선 확정',0,6.4,zb+.3,8,1.1,'#fff','#c83a3a',44);
    B(7.4,5.4,.18,0x4a3a22,-8.5,3.2,-3);B(7,5,.1,0xf4f4f6,-8.5,3.2,-2.9,{ns:true});
    k.sign('개표 현황',-8.5,5.2,-2.82,4,.6,'#14335a','#f4f4f6',26);
    const cand=[['○○○',0x2a4a9a,.54],['△△△',0xc83a3a,.31],['□□□',0x3aa86a,.15]];const bars=[];cand.forEach((c,i)=>{const x=-10.3+i*1.8;k.sign(c[0],x,1.2,-2.82,1.4,.4,'#2a2a2a','rgba(0,0,0,0)',20);B(1,.04,.3,0x2a2a2a,x,1.5,-2.84,{ns:true});const b=G(1,4,.08,c[1],x,1.6,-2.82,k.root);bars.push([b,c[2]])});
    const star=k.sign('★ 당선 확실',-8.5,0.55,-2.8,3.6,.5,'#c83a3a','rgba(0,0,0,0)',24);
    B(3.4,2,.14,0x15151c,9,4,-3.2,{ns:true});canvasPlane(3.2,1.8,320,180,(c,w,h)=>{c.fillStyle='#14233a';c.fillRect(0,0,w,h);c.fillStyle='#e8231a';c.fillRect(0,h*.6,w,h*.22);c.fillStyle='#fff';c.font='bold 26px sans-serif';c.fillText('속보  국회의원 당선 확실',10,h*.77);c.fillStyle='#8aa8c8';c.beginPath();c.arc(w*.25,h*.3,h*.17,0,PI*2);c.fill()},k.root,9,4,-3.1);
    B(5,.14,1.6,0x8a6a3a,6.5,.9,-5);for(const x of[4.2,8.8])B(.12,.9,1.4,0x4a3a22,x,.45,-5,{ns:true});for(let i=0;i<6;i++)M(new THREE.CylinderGeometry(.24,.24,.12,10),0xf4e8d0,5+i*.5,1,-5);for(let i=0;i<3;i++)M(new THREE.SphereGeometry(.2,8,6),[0xe8403a,0xf4d83a,0x3aa86a][i],8+i*.3,1.1,-5);
    const rows=[[-4,-1.4],[-2,.4],[0,-1.2],[2,.6],[4,-.8],[-6,1],[6,1.4],[-1,2.4],[1.4,2.6],[3.8,2.2]];rows.forEach((p,i)=>k.npc(p[0],p[1],face(p[0],p[1],0,-3.4),i%2?'cheers':'wave',i%3!==0,28+i*3,i%2?GKOUT(PAL[i%8],0x3a3a4a,{jacket:PAL[i%8]}):DRESS(PAL[(i+3)%8])));
    k.npc(0,-3.6,0,'wave',true,45,GKOUT(0xf4f4f6,0x1a1a2a,{jacket:0x2a2a3a,tie:0x2a4a9a}));k.npc(2.4,-3.6,0,'cheers',false,42,DRESS(0xe8608a));k.npc(-2.4,-3.6,0,'cheers',true,52,SUIT(0x3a3a4a));
    for(const x of[-13,13])for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.42,10,8),PAL[i%8],x+(i%2?.4:-.4),1+i*.45,-4);
    GCONF(k,{x:0,z:0,w:18,d:10,h:7,n:120,pal:[0x2a4a9a,0xffd23f,0xffffff,0xe8403a]});k.lamp(0,6,0,0xfff8e8,1.1,24);
    k.ticks.push((T)=>{const f=Math.min(1,(T%12)/9);bars.forEach(([b,v])=>{const h=Math.max(.05,4.4*v*f);b.scale.y=h/4;b.position.y=1.6+h/2});rose.scale.setScalar(f>.95?1+Math.abs(Math.sin(T*6))*.25:1);star.visible=win.visible=f>.95&&Math.sin(T*6)>-.5});
    GFIN(k);
  })();

  /* ================= 👑 5단계 대통령: 방송국 뉴스 스튜디오 — 당선 확정 속보 ================= */
  (function(){
    const k=init(GK('president_news',32,22,9,0x14141c,0x0a0a14,0x14142a,'carpet',{pos:[18,8.5,17],look:[0,2.6,-4.4]},{hemi:.75,sun:.3},0x050510));const{B,M,zb}=k;
    const mk=(w,h,x,draw)=>canvasPlane(w,h,Math.round(w*70),Math.round(h*70),draw,k.root,x,4.8,zb+.2);
    B(9.4,5.8,.2,0x0a1424,-9.6,4.8,zb+.1,{ns:true});B(9.8,5.8,.2,0x14234a,0,4.8,zb+.1,{ns:true});B(9.4,5.8,.2,0x0a1424,9.6,4.8,zb+.1,{ns:true});
    mk(9,5.4,-9.6,(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);c.fillStyle='#8aa8c8';c.beginPath();c.arc(w/2,h*.34,h*.16,0,PI*2);c.fill();c.fillRect(w*.3,h*.52,w*.4,h*.3);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('○○○ 후보',w/2,h*.93)});
    mk(9.4,5.4,0,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#14336a');g.addColorStop(1,'#6a1a2a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 62px sans-serif';c.textAlign='center';c.fillText('제 ○○대 대통령',w/2,h*.3);c.fillStyle='#ffe27a';c.font='bold 86px sans-serif';c.fillText('당선 확정',w/2,h*.58);c.fillStyle='#fff';c.font='bold 40px sans-serif';c.fillText('○○○ 후보 득표율 52.1%',w/2,h*.8)});
    mk(9,5.4,9.6,(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);c.fillStyle='#2a4a7a';for(let i=0;i<5;i++)for(let j=0;j<7;j++)if((i*3+j*5)%7>1)c.fillRect(w*.2+j*38,h*.15+i*40,34,34);c.fillStyle='#fff';c.font='bold 32px sans-serif';c.textAlign='center';c.fillText('전국 개표 99.8%',w/2,h*.93)});
    const bA=G(3,.3,.08,0x3a6ae8,-9.6,1.4,zb+.25,k.root),bB=G(3,.3,.08,0xe8403a,-9.6,.9,zb+.25,k.root);
    const lt=canvasPlane(26,.9,1300,45,(c,w,h)=>{c.fillStyle='#c8281a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.textBaseline='middle';const s='속보  ○○○ 후보 대통령 당선 확정   전국 개표 99.8%   당선인 첫 입장 발표 예정      ';c.fillText(s,10,h/2);c.fillText(s,w/2+10,h/2)},k.root,0,.45,zb+.3);lt.material.map.wrapS=THREE.RepeatWrapping;
    B(9,1,2.4,0x14234a,0,.5,-3.6);G(8.6,.14,.04,0x4ac8ff,0,.2,-2.38,k.root);k.sign('속보',-3.2,.6,-2.38,1.4,.6,'#fff','#c8281a',26);
    for(const x of[-1.6,1.6]){k.chair(x,-4.6,0x2a2a3a);k.npc(x,-4.6,0,'sit',x<0,36+x*5,x<0?SUIT(0x2a2a3a,0xc83a3a):DRESS(0x3a6ae8))}
    for(let i=0;i<3;i++){const x=-6+i*6,z=3.2+((i*7)%3)*.8;B(.12,1.6,.12,0x3a3a42,x,.8,z,{ns:true});B(1,.8,1.2,0x1a1a22,x,1.9,z);B(.5,.5,.5,0x2a2a32,x,1.9,z-.8,{ns:true});G(.3,.3,.1,0xff2a2a,x+.3,2.2,z-.2,k.root);k.npc(x,z+1.3,PI,'idle',i!==1,32+i*3,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a}))}
    const onair=k.sign('ON AIR',-12,6.6,-5,3,.8,'#fff','#c8281a',30);
    B(3,2.6,.15,0x1a2a3a,13.4,3.2,-1,{ns:true});for(let i=0;i<3;i++){B(.5,1,.2,0x0a0a12,12.4+i*1,2.8,-.9,{ns:true})}
    for(let i=0;i<10;i++)G(1.4,.3,.6,0xfff8e0,-12+i*2.7,8.4,-3+(i%2)*3,k.root);
    k.walk([[-11,5],[11,5],[11,5.8],[-11,5.8]],.7,0,true,34,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a}));
    GCONF(k,{x:0,z:-2,w:16,d:8,h:8,n:90,pal:[0xffd23f,0xffffff,0x3a6ae8,0xe8403a]});k.lamp(0,7,-2,0xf4f8ff,1,28);
    k.ticks.push((T)=>{lt.material.map.offset.x=(T*.03)%.5;const f=(Math.sin(T*.7)+1)/2;bA.scale.x=.3+f*.7;bA.position.x=-9.6-1.5+3*bA.scale.x/2;bB.scale.x=.4-f*.1;bB.position.x=-9.6-1.5+3*bB.scale.x/2;onair.visible=Math.sin(T*2.4)>-.4});
    GFIN(k);
  })();

  /* ================= 🚔 5단계 경찰청장: 경찰청 앞 광장 — 사열식 ================= */
  (function(){
    const k=init(GK('police_commissioner',36,22,12,0x3a3a42,0xbfd8f0,0x6a7a8a,'asphalt',{pos:[19,9,19],look:[0,2,-3]},{hemi:1,sun:.9},0xbfd8f0));const{B,M,zb}=k;
    B(22,9,3,0xcfd4dc,0,4.5,-9);for(let r=0;r<4;r++)for(let c=0;c<10;c++)G(1.2,1,.06,(r*3+c*5)%6===0?0xffe8a0:0x4a7aaa,-9+c*2,1.6+r*2,-7.45,k.root);B(5,3,.4,0x2a3a5a,0,1.5,-7.4);k.sign('경찰청',0,10,-7.4,7,1.4,'#fff','#1a2a4a',54);
    B(5,.05,17,0x8a1a2a,0,.04,2.5,{ns:true});
    FORM(k,-9,-3.4,6,4,1.1,1.4,0x2a4a7a);FORM(k,3.6,-3.4,6,4,1.1,1.4,0x2a4a7a);
    for(let i=0;i<4;i++){const x=-3+i*2;B(.06,3.6,.06,0xcfcfd8,x,1.8,5.4,{ns:true});G(1,.7,.04,['#fff','#2a4a9a','#c83a3a','#2a3a6a'].map(s=>parseInt(s.slice(1),16))[i],x+.55,3.1,5.4,k.root);k.npc(x,6.2,PI,'idle',true,28,COP())}
    const ch=k.walk([[0,7.6],[0,-4],[0,-4.1],[0,7.6]],.55,0,true,57,GKOUT(0x2a4a7a,0x1a2a4a,{jacket:0x2a4a7a,cap:0x1a2a4a,tie:0xd8b84a}));
    k.walk([[1.3,7.8],[1.3,-3.8],[1.3,-3.9],[1.3,7.8]],.55,0,true,40,COP());k.walk([[-1.3,7.8],[-1.3,-3.8],[-1.3,-3.9],[-1.3,7.8]],.55,0,false,34,COP());
    const cars=[];for(const [x,z,yaw] of[[-12,3,PI/2],[12,3,-PI/2]]){const g=grp(k,x,0,z);g.rotation.y=yaw;const b=Bx(g);b(4.2,.9,1.9,0xf4f4f6,0,.7,0);b(2,.8,1.8,0xf4f4f6,-.2,1.5,0);b(4.2,.4,1.92,0x2a4a9a,0,.6,0,{ns:true});for(const dx of[-1.3,1.3])for(const dz of[-.9,.9])b(.8,.8,.3,0x1a1a1a,dx,.4,dz,{ns:true});const r=G(.5,.2,.4,0xff2a2a,-.2,2,.5,g),bl=G(.5,.2,.4,0x2a6aff,-.2,2,-.5,g);cars.push([r,bl])}
    const heli=grp(k,0,9,-4);const hb=Bx(heli);hb(2.4,1,1,0x2a4a7a,0,0,0,{ns:true});hb(2.2,.2,.3,0x2a4a7a,2.2,.2,0,{ns:true});const rot=hb(4.6,.06,.3,0x2a2a2a,0,.7,0,{ns:true});
    k.sign('경찰청장 취임 · 사열식',0,7,-2,10,.9,'#fff','#1a2a4a',36);B(.14,7,.14,0x6a4a2a,-5.2,3.5,-2,{ns:true});B(.14,7,.14,0x6a4a2a,5.2,3.5,-2,{ns:true});
    for(const x of[-15,15])for(let i=0;i<3;i++)k.flag(x,-4+i*3,'#fff','#2a4a9a',5);
    GCONF(k,{x:0,z:2,w:10,d:12,h:10,n:100,pal:[0x2a4a9a,0xffffff,0xffd23f]});
    k.ticks.push((T)=>{cars.forEach(([r,b])=>{const on=Math.sin(T*8)>0;r.visible=on;b.visible=!on});heli.position.x=Math.sin(T*.25)*13;heli.position.y=9+Math.sin(T*.9);rot.rotation.y=T*20});
    GFIN(k);
  })();

  /* ================= 🚒 5단계 소방청장: 소방서 앞 — 소방차 물대포 환영 아치 ================= */
  (function(){
    const k=init(GK('fire_chief_hq',36,22,12,0x4a4a52,0xbfd8f0,0x6a7a8a,'asphalt',{pos:[19,8,19],look:[0,3,-3]},{hemi:1,sun:.9},0xbfd8f0));const{B,M,zb}=k;
    B(22,7,3,0xe8dcd0,0,3.5,-9);B(14,5,.4,0x3a3a42,0,2.5,-7.4);for(let i=0;i<4;i++)B(3,4.6,.2,0xc82a2a,-5.2+i*3.5,2.4,-7.2);k.sign('소방청',0,8.2,-7.4,6,1.2,'#fff','#8a1a1a',48);
    B(4,.05,18,0x8a1a2a,0,.04,2,{ns:true});
    const tl=truck(k,-10,-2,0),tr=truck(k,10,-2,PI);
    const lad=(g,s)=>{const l=Bx(g);const m=l(8,.2,.5,0xd8d8e0,s*-1,3.8,0,{ns:true});m.rotation.z=s*.35;return m};lad(tl.g,1);lad(tr.g,1);
    const SN=22;const sA=[],sB=[];for(let i=0;i<SN;i++){sA.push(G(.22,.22,.22,0xdff0ff,0,0,0,k.root));sB.push(G(.22,.22,.22,0xdff0ff,0,0,0,k.root))}
    for(let i=0;i<9;i++){const z=5-i*1.7;k.npc(-3,z,PI/2,'idle',i%2===0,28+i*2,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a,cap:0xd8a82a}));k.npc(3,z,-PI/2,'idle',i%2===1,30+i*2,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a,cap:0xd8a82a}))}
    k.walk([[0,8],[0,-4.5],[0,-4.6],[0,8]],.5,0,true,57,GKOUT(0x3a3a42,0x3a3a42,{jacket:0xd8a82a,cap:0xd8a82a,tie:0xd8b84a}));
    k.sign('소방청장 취임 · 환영 물대포 아치',0,9.2,-5,12,.9,'#fff','#8a1a1a',36);
    for(const x of[-15,15])for(let i=0;i<3;i++)k.flag(x,-6+i*3,'#c83a2a','#fff',5);
    const mist=[];for(let i=0;i<10;i++)mist.push(G(.9,.9,.9,0xeaf4ff,0,5.5,-2,k.root));
    GCONF(k,{x:0,z:1,w:8,d:12,h:9,n:90,pal:[0xffd23f,0xffffff,0xe8403a]});
    k.ticks.push((T)=>{const run=(arr,x0)=>arr.forEach((p,i)=>{const u=((T*.5+i/SN)%1);const x=x0*(1-u),y=1+u*(1-u)*4*6.2+.4;p.position.set(x,y,-2+Math.sin(i)*.15);p.scale.setScalar(.9)});run(sA,-9);run(sB,9);mist.forEach((m,i)=>{m.position.set(Math.sin(T*1.1+i)*.9,5.4+Math.abs(Math.sin(T*1.7+i*2))*.6,-2+Math.cos(T+i)*.5);m.scale.setScalar(.6+Math.abs(Math.sin(T*2+i))*.5)})});
    GFIN(k);
  })();
})();
