/* ===== 기자 4~5단계 장면 4개: 대선 개표방송 스튜디오(4~5) · 윤전기 인쇄 공장(4~5) · 편집국장 취임 축하(4) · 언론사 대표 취임 옥상 축하(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const STAFF=(c)=>GKOUT(c||0x6a7a8a,0x2a2a32);
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const paper=(title,sub)=>(c,w,h)=>{c.fillStyle='#f4f0e4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font=`bold ${Math.round(h*.06)}px serif`;c.textAlign='center';c.fillText('○○일보',w/2,h*.08);c.fillRect(w*.05,h*.1,w*.9,4);c.font=`bold ${Math.round(h*.11)}px sans-serif`;c.fillText(title,w/2,h*.25);c.font=`${Math.round(h*.05)}px sans-serif`;c.fillText(sub,w/2,h*.33);c.fillStyle='#8a8a94';c.fillRect(w*.08,h*.38,w*.5,h*.3);c.fillStyle='#c8c8d0';for(let i=0;i<12;i++)c.fillRect(w*.62,h*.38+i*h*.04,w*.3,h*.015);for(let i=0;i<8;i++)c.fillRect(w*.08,h*.72+i*h*.03,w*.84,h*.012)};

  /* ===== 🗳️ 4~5단계: 대선 개표방송 특별 스튜디오 — 바닥 전체가 LED 지도, 득표 막대가 솟는다 ===== */
  (function(){
    const k=init(GK('news_election_center',44,30,14,0x0a0e1a,0x0a0e1a,0x2a4a8a,'concrete',{pos:[24,14,23],look:[0,2,-4]},{hemi:.6,sun:.25},0x04060c));const{B,M,zb}=k;
    canvasPlane(24,16,960,640,(c,w,h)=>{c.fillStyle='#06101e';c.fillRect(0,0,w,h);c.strokeStyle='#1a3a6a';c.lineWidth=2;for(let i=0;i<24;i++){c.beginPath();c.moveTo(i*40,0);c.lineTo(i*40,h);c.stroke()}for(let i=0;i<16;i++){c.beginPath();c.moveTo(0,i*40);c.lineTo(w,i*40);c.stroke()}const reg=[[420,80,120,90,'#3a6ae8'],[400,180,160,100,'#e8403a'],[380,290,140,120,'#3a6ae8'],[540,300,110,140,'#e8403a'],[360,420,170,110,'#e8403a'],[530,450,130,90,'#3a6ae8'],[440,560,80,40,'#3a6ae8']];for(const r of reg){c.fillStyle=r[4];c.globalAlpha=.75;c.fillRect(r[0],r[1],r[2],r[3]);c.globalAlpha=1;c.strokeStyle='#fff';c.strokeRect(r[0],r[1],r[2],r[3])}},k.root,0,.03,-2).rotation.x=-PI/2;
    const bars=[];[[-2,-7,0x3a6ae8],[-1.4,-4.8,0xe8403a],[-2.2,-2.4,0x3a6ae8],[2,-2,0xe8403a],[-2.6,1,0xe8403a],[1.6,1.6,0x3a6ae8],[-1.4,4.4,0x3a6ae8]].forEach(([x,z,c],i)=>{const b=k.M(new THREE.BoxGeometry(1,1,1),c,x,.5,z,c===0x3a6ae8?0x0a1a4a:0x4a0a0a);bars.push([b,2+((i*3)%5)])});
    B(34,8,.3,0x04060c,0,5,zb+.4,{ns:true});
    canvasPlane(33,7.6,1650,380,(c,w,h)=>{c.fillStyle='#08142a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 70px sans-serif';c.fillText('제○○대 대통령 선거 개표방송',40,90);c.fillStyle='#3a6ae8';c.fillRect(40,150,820,90);c.fillStyle='#e8403a';c.fillRect(860,150,750,90);c.fillStyle='#fff';c.font='bold 54px sans-serif';c.fillText('기호1  50.8%',70,212);c.fillText('기호2  47.6%',890,212);c.fillStyle='#ffe27a';c.font='bold 48px sans-serif';c.fillText('개표율 87.3%  ·  출구조사 적중',40,320)},k.root,0,5,zb+.58);
    B(10,1.1,2.6,0x14234a,0,.55,-11);G(9.6,.12,.04,0x4ac8ff,0,.3,-9.68,k.root);for(const x of[-3,-1,1,3]){k.chair(x,-12.2,0x2a2a3a);k.npc(x,-12.2,0,'sit',x<0,36+Math.abs(x)*4,x%2?DRESS(0x3a6ae8):SUIT(0x14142a,0xc83a3a))}
    k.npc(-6,-5,face(-6,-5,0,-2),'wave',true,48,SUIT(0x2a2a3a,0xd8b84a));
    const cr=grp(k,13,0,4);Bx(cr)(2,1,2,0x2a2a32,0,.5,0);Bx(cr)(.5,4,.5,0x3a3a42,0,3,0);const arm=new THREE.Group();arm.position.y=5;cr.add(arm);Bx(arm)(10,.3,.3,0x3a3a42,-4,0,0,{ns:true});Bx(arm)(.6,.6,1,0x14141a,-9,-.4,0,{ns:true});
    for(let r=0;r<2;r++)for(let i=0;i<10;i++){const x=-17+i*1.6,z=8+r*1.8;B(1.4,.08,.8,0x2a2a32,x,.8,z);G(.5,.32,.04,PAL[(i+r)%8],x,1.15,z-.3,k.root);k.chair(x,z+.7,0x2a2a32);k.npc(x,z+.7,PI,'sit',(i+r)%2===0,24+i*2,STAFF(PAL[(i*3+r)%8]))}
    for(let i=0;i<8;i++)G(2.4,.3,.6,0xfff4e0,-14+i*4,13,-4,k.root);const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-15+i*6,13,-2,[0x6aa8ff,0xff6a6a][i%2],12,1.6));
    k.ticks.push((T)=>{bars.forEach(([b,h],i)=>{const v=Math.min(1,((T*.25+i*.1)%1.4))*h;b.scale.y=Math.max(.05,v);b.position.y=v/2});arm.rotation.z=Math.sin(T*.4)*.25;cr.rotation.y=Math.sin(T*.2)*.5;bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.6+i)*.35)});
    GFIN(k);
  })();

  /* ===== 🗞️ 4~5단계: 윤전기 인쇄 공장 — 거대한 윤전기 사이로 종이가 흐르고 신문이 쏟아진다 ===== */
  (function(){
    const k=init(GK('news_press_hall',46,28,14,0x5a5a62,0xcfd4dc,0x2a2a32,'concrete',{pos:[25,13,22],look:[0,3,-4]},{hemi:.95,sun:.5},0xc8ccd4));const{B,M,zb}=k;
    const rolls=[];for(let u=0;u<4;u++){const x=-15+u*9;B(6,8,4,0x2a3a5a,x,4,-6);B(6.2,.3,4.2,0xd8b84a,x,8.1,-6,{ns:true});for(let j=0;j<3;j++){const r=k.M(new THREE.CylinderGeometry(.6,.6,4.4,14),0x8a8a94,x-2+j*2,2.4+j*1.8,-6);r.rotation.x=PI/2;rolls.push(r)}k.sign('윤전기 '+(u+1)+'호',x,6.6,-3.98,2.6,.5,'#fff','#2a3a5a',22)}
    const webs=[];for(let u=0;u<3;u++){const w=G(3,.02,3.4,0xf4f0e4,-10.5+u*9,6,-6,k.root);webs.push(w)}
    const reel=k.M(new THREE.CylinderGeometry(1.4,1.4,3.6,18),0xf4f0e4,-21,1.4,-6);reel.rotation.x=PI/2;
    B(30,.6,1.6,0x3a3a42,4,.9,1);const stacks=[];for(let i=0;i<12;i++){const g=grp(k,0,1.2,1);for(let j=0;j<5;j++)Bx(g)(1.2,.06,.9,0xf4f0e4,0,j*.07,0,{ns:true});stacks.push(g)}
    for(let i=0;i<6;i++){const s=grp(k,12+(i%3)*1.4,0,5+Math.floor(i/3)*1.2);for(let j=0;j<14;j++)Bx(s)(1.2,.06,.9,0xf4f0e4,0,.03+j*.07,0,{ns:true})}
    const fp=canvasPlane(3.6,5,360,500,paper('특종','편집국 단독 보도 — 전 국민이 놀란 진실'),k.root,-6,4,2.4);fp.rotation.x=-.2;
    for(let i=0;i<10;i++){const x=-18+i*3.6;k.npc(x,-2.6,i%2?PI:0,i%3===0?'wave':'idle',i%2===0,26+i*3,GKOUT(0x3a4a6a,0x2a2a32,{cap:0xe8a81a}))}
    k.npc(-6,4.4,0,'wave',true,50,SUIT(0x14141a,0xc83a3a));k.npc(-4,4.6,face(-4,4.6,-6,2.4),'cheers',false,40,DRESS(0x3a6ae8));k.npc(-8,4.6,face(-8,4.6,-6,2.4),'film',true,34,STAFF(0x6a6a7a));
    k.sign('내일 아침 신문 · 초판 200만 부 인쇄 중',0,11.6,zb+.2,18,1,'#ffe27a','#2a2a32',42);
    for(let i=0;i<6;i++)G(3,.3,.6,0xfff8e8,-18+i*7,13,-2,k.root);
    k.ticks.push((T)=>{rolls.forEach((r,i)=>{r.rotation.y=T*(i%2?6:-6)});webs.forEach((w,i)=>{w.position.y=6+Math.sin(T*8+i)*.03});reel.rotation.y=T*1.5;stacks.forEach((g,i)=>{g.position.x=(((T*2.4+i*2.6)%31)+31)%31-11.5})});
    GFIN(k);
  })();

  /* ===== 🗞️ 4단계 전용: 편집국장 취임 — 특종 1면이 찍혀 나온 날, 편집국이 들썩인다 ===== */
  (function(){
    const k=init(GK('news_editor_party',30,20,7,0x6a6a72,0xe8ecf0,0x2a3a5a,'carpet',{pos:[16,8,14],look:[0,1.8,-3]},{hemi:.95,sun:.45},0xe4e8ec));const{B,M,zb}=k;
    canvasPlane(5,7,350,490,paper('편집국장 취임','특종 1면 · 오늘 아침 전국 가판대 매진'),k.root,0,4,zb+.2);B(5.3,7.3,.1,0x14141a,0,4,zb+.12,{ns:true});
    k.sign('축 편집국장 취임',-8,5.4,zb+.2,6,.8,'#fff','#c83a3a',34);k.sign('★ 올해의 기자상 · 특종상',8,5.4,zb+.2,7,.8,'#14141a','#ffe27a',30);
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-10+i*5,z=-1+r*4;B(3,.08,1.4,0xf4f4f6,x,.8,z);B(.7,.45,.06,0x14141a,x-.6,1.1,z-.4,{ns:true});G(.6,.36,.02,0x6ab0ff,x-.6,1.1,z-.36,k.root);for(let j=0;j<4;j++)B(.6,.04+j*.02,.45,0xf4f0e4,x+.6,.84+j*.05,z,{ns:true})}
    k.npc(0,-4.6,0,'wave',true,52,SUIT(0x14142a,0xc83a3a));B(1.4,.12,.8,0xf4f0e4,1.4,1.4,-4.6,{ns:true});
    const crew=[[-3,-2.4],[-1.4,-2],[1.4,-2],[3,-2.4],[-4.6,-.6],[4.6,-.6],[-2,1.2],[2,1.2],[0,2.4],[-6,2],[6,2]];crew.forEach(([x,z],i)=>k.npc(x,z,face(x,z,0,-4.6),i%2?'cheers':'wave',i%2===0,26+i*3,i%3===0?DRESS(PAL[i%8]):SUIT(0x3a3a4a,PAL[i%8])));
    const flying=[];for(let i=0;i<22;i++){const g=grp(k,0,0,0);Bx(g)(.6,.02,.44,0xf4f0e4,0,0,0,{ns:true});Bx(g)(.4,.022,.06,0x14141a,0,0,-.12,{ns:true});flying.push(g)}
    for(const x of[-14,14])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.42,10,8),PAL[(i+1)%8],x+(i%2?.35:-.35),1.2+i*.45,-4);
    k.lamp(0,6,0,0xfff8f0,1,26);
    k.ticks.push((T)=>{flying.forEach((g,i)=>{const u=((T*.4+i/22)%1),a=i*2.39,r=1.5+(i%6)*.8;g.position.set(Math.cos(a)*r,1.5+Math.sin(u*PI)*4,-2+Math.sin(a)*r*.6);g.rotation.set(u*6+i,u*4,u*3)})});
    GFIN(k);
  })();

  /* ===== 🌃 5단계 전용: 언론사 대표 취임 — 사옥 옥상, 거대한 회사 간판 불이 켜지는 밤 ===== */
  (function(){
    const k=init(GK('news_ceo_rooftop',34,22,16,0x3a3a44,0x0a1030,0x2a2a3a,'concrete',{pos:[18,9,17],look:[0,4.4,-4]},{hemi:.5,sun:.2},0x060a1e));const{B,M,zb}=k;
    for(let i=0;i<24;i++){const h=5+((i*7)%9)*1.2,x=-16+i*1.4;B(1.2,h,1,0x141a38,x,h/2-2,zb+.6,{ns:true});for(let j=0;j<h;j+=1.1)if((i*3+Math.round(j))%3===0)G(.18,.22,.04,0xffd870,x+((Math.round(j)%2)-.5)*.5,j-1.4,zb+1.12,k.root)}
    B(34,1,.4,0x2a2a3a,0,.5,-7.4);
    const sign=grp(k,0,0,-9);Bx(sign)(.4,6,.4,0x4a4a52,-8,3,0);Bx(sign)(.4,6,.4,0x4a4a52,8,3,0);const letters=[];'○○미디어그룹'.split('').forEach((ch,i)=>{const p=k.sign(ch,0,0,0,1.8,2,'#fff','rgba(0,0,0,0)',150);sign.add(p);p.position.set(-6.3+i*2.1,7.4,.3);letters.push(p)});const bg=G(15,2.6,.2,0x14234a,0,7.4,0,sign);
    const tick=canvasPlane(30,.9,1500,45,(c,w,h)=>{c.fillStyle='#c8281a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 30px sans-serif';c.textBaseline='middle';const s='○○미디어그룹 신임 대표 취임 · 창간 100주년 · 진실을 향한 다음 100년      ';c.fillText(s,10,h/2);c.fillText(s,w/2+10,h/2)},k.root,0,1.4,-7.15);tick.material.map.wrapS=THREE.RepeatWrapping;
    for(let i=0;i<16;i++){const t=i/15,x=-12+t*24,sag=1*(1-Math.pow(2*t-1,2));G(.2,.2,.2,0xffe0a0,x,5-sag,-2,k.root)}for(const x of[-12,12])B(.12,5.2,.12,0x2a2a2a,x,2.6,-2,{ns:true});
    k.npc(0,-4.4,0,'wave',false,54,DRESS(0x14141a));k.M(new THREE.CylinderGeometry(.08,.05,.3,8),0xffe8a0,.4,1.45,-4.1);
    const guests=[[-2.6,-3],[2.6,-3],[-4.4,-1],[4.4,-1],[-1.4,-1.2],[1.4,-1.2],[-6,1],[6,1],[-3,1.6],[3,1.6],[0,2.4]];guests.forEach(([x,z],i)=>k.npc(x,z,face(x,z,0,-4.4),i%2?'cheers':'wave',i%2===0,30+i*3,i%3===0?DRESS(PAL[(i+2)%8]):SUIT(0x14141a,PAL[i%8])));
    for(const [x,z] of[[-9,2],[9,2]]){B(1.2,.9,1.2,0xf4f4f6,x,.45,z);for(let j=0;j<5;j++)k.M(new THREE.CylinderGeometry(.06,.04,.24,8),0xffe8a0,x-.4+j*.2,1.02,z)}
    const fw=[];for(let b=0;b<3;b++){const cx=-9+b*9,cy=12+(b%2)*1.5;for(let i=0;i<22;i++){const a=Math.random()*PI*2,e=Math.acos(2*Math.random()-1);fw.push([G(.22,.22,.22,PAL[(i+b*3)%8],cx,cy,-10,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    k.lamp(0,6,-3,0xffd8a0,1,22);
    k.ticks.push((T)=>{const on=Math.min(letters.length,Math.floor((T%14)/.6));letters.forEach((l,i)=>l.visible=i<on);tick.material.map.offset.x=(T*.03)%.5;fw.forEach(([m,cx,cy,d,b])=>{const u=(((T+b*1.3)%3.6)/3.6),v=Math.min(1,u/.7);m.visible=u<.85&&on>=letters.length;m.position.set(cx+d[0]*4.5*v,cy+d[1]*4.5*v-v*v*2,-10+d[2]*4.5*v)})});
    GFIN(k);
  })();
})();
