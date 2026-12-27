/* ===== 래퍼 장면 5개: 골목 사이퍼(1~3) · 힙합 페스티벌(4~5) · 레이블 런칭 파티(4) · 도심 벽화 블록 파티(5) · 헬기 등장 루프탑 공연(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const HIP=(c,cap)=>GKOUT(c||0x14141a,0x2a2a38,{jacket:c||0x14141a,cap:cap===undefined?0x14141a:cap});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};
  const chain=(k,x,y,z)=>G(.5,.06,.06,0xffd23f,x,y,z,k.root);
  /* 그래피티 벽 */
  const graffiti=(k,w,h,x,y,z,txt,ry)=>canvasPlane(w,h,Math.round(w*60),Math.round(h*60),(c,cw,ch)=>{c.fillStyle='#5a4a46';c.fillRect(0,0,cw,ch);for(let i=0;i<14;i++){c.fillStyle=['#ff3a8a','#3ae8ff','#ffe23a','#7aff3a','#a83aff'][i%5];c.globalAlpha=.85;c.beginPath();c.ellipse(((i*97)%cw),((i*61)%ch),40+(i%4)*20,24+(i%3)*14,i,0,PI*2);c.fill()}c.globalAlpha=1;c.font=`bold ${Math.round(ch*.36)}px Impact,sans-serif`;c.textAlign='center';c.lineWidth=ch*.04;c.strokeStyle='#14141a';c.strokeText(txt,cw/2,ch*.62);c.fillStyle='#fff';c.fillText(txt,cw/2,ch*.62)},k.root,x,y,z,ry);
  const lowrider=(k,x,z,ry,c)=>{const g=grp(k,x,0,z,ry);const body=new THREE.Group();g.add(body);const b=Bx(body);b(4,.5,1.7,c,0,.55,0,{ns:true});b(2,.45,1.6,c,-.3,1.05,0,{ns:true});b(1.8,.35,1.62,0x14141a,-.3,1.05,0,{ns:true});const wb=Bx(g);for(const dx of[-1.3,1.3])for(const dz of[-.85,.85])wb(.6,.6,.25,0xd8b84a,dx,.3,dz,{ns:true});return body};

  /* ===== 🎙️ 1~3단계: 골목 사이퍼 — 그래피티 벽 앞 원을 그린 래퍼들 ===== */
  (function(){
    const k=init(GK('rap_cypher',20,14,7,0x3a3a42,0x2a2a32,0x14141a,'asphalt',{pos:[10,6,9],look:[0,1.4,-2]},{hemi:.5,sun:.2},0x0a0a14));const{B,M,zb}=k;
    graffiti(k,18,6,0,3.2,zb+.2,'CYPHER');
    B(.2,5,.2,0x3a3a42,7,2.5,-1);const lamp=G(.8,.3,.5,0xffd890,6.6,5,-1,k.root);k.lamp(6.4,4.6,-1,0xffc870,1.2,10);
    const bb=grp(k,-.4,0,-2.6);Bx(bb)(1.2,.7,.5,0x2a2a32,0,.35,0);const spk=[];for(const dx of[-.3,.3]){const s=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.05,12),new THREE.MeshLambertMaterial({color:0x8a8a94}));s.rotation.x=PI/2;s.position.set(dx,.35,.27);bb.add(s);spk.push(s)}
    const ring=[];for(let i=0;i<7;i++){const a=i/7*PI*2,x=Math.cos(a)*2.6,z=-1+Math.sin(a)*1.8;ring.push(k.npc(x,z,face(x,z,0,-1),i===0?'wave':'idle',i%3!==2,18+i*2,HIP(PAL[i%8],i%2?0x14141a:null)))}
    const me=k.npc(0,-1,PI*.9,'wave',true,20,HIP(0xe8403a));B(.08,.24,.08,0x14141a,.25,1.4,-.8,{ns:true});
    for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.06,.06,.3,8),PAL[i],-6+i*.25,.15,-4);
    const notes=[];for(let i=0;i<10;i++)notes.push(canvasPlane(.8,.4,80,40,(c,w,h)=>{c.fillStyle=['#ff3a8a','#3ae8ff','#ffe23a'][i%3];c.font='bold 30px Impact,sans-serif';c.fillText(['YO','BARS','FLOW','SKRT','🔥'][i%5],4,32)},k.root,0,0,-1));
    k.ticks.push((T)=>{spk.forEach(s=>s.scale.setScalar(1+Math.abs(Math.sin(T*9))*.25));notes.forEach((n,i)=>{const u=((T*.3+i/10)%1);n.position.set(Math.sin(i*2.1)*2.4,1.8+u*3,-1+Math.cos(i*1.7)*1.4);n.visible=u<.85});lamp.visible=Math.sin(T*13)>-.9});
    GFIN(k);
  })();

  /* ===== 🔥 4~5단계: 힙합 페스티벌 메인 스테이지 — CO2 대포, 불기둥, 점프하는 관중 ===== */
  (function(){
    const k=init(GK('rap_festival',52,36,22,0x2a2a2a,0x05050c,0x14141a,'asphalt',{pos:[28,15,27],look:[0,4,-6]},{hemi:.5,sun:.2},0x03030a));const{B,M,zb}=k;
    B(30,2,10,0x14141a,0,1,-10);B(30,14,1,0x0a0a10,0,9,-15);const led=[];for(let c=0;c<14;c++)for(let r=0;r<6;r++)led.push(G(2,2,.06,0xff3a8a,-13+c*2,3+r*2,-14.4,k.root));
    canvasPlane(20,4,1600,320,(c,w,h)=>{c.font='bold 230px Impact,sans-serif';c.textAlign='center';c.lineWidth=16;c.strokeStyle='#14141a';c.strokeText('HIPHOP FEST',w/2,250);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#ff3a8a');g.addColorStop(.5,'#ffe23a');g.addColorStop(1,'#3ae8ff');c.fillStyle=g;c.fillText('HIPHOP FEST',w/2,250)},k.root,0,17.6,-14.3);
    const me=lift(k.npc(0,-7,0,'wave',true,28,HIP(0xffd23f,0x14141a)),2);chain(k,0,3.4,-6.7);
    B(4,1.2,1.6,0x2a2a32,-7,2.6,-11);for(const dx of[-.8,.8])k.M(new THREE.CylinderGeometry(.5,.5,.1,14),0x14141a,-7+dx,3.25,-11);lift(k.npc(-7,-12,0,'idle',true,30,HIP(0x3a3a4a,0x14141a)),2);
    const co2=[];for(const x of[-13,-9,9,13]){B(.8,.6,.8,0x3a3a42,x,2.3,-6);for(let j=0;j<5;j++){const m=G(.6,.8,.6,0xf4f8ff,x,2.6,-6,k.root);m.material.transparent=true;m.material.opacity=.45;co2.push([m,x,j])}}
    const fl=[];for(const x of[-11,11])for(let j=0;j<5;j++)fl.push([G(.6,.8,.6,j%2?0xff7a1a:0xffd23f,x,2.2,-13,k.root),x,j]);
    const crowd=[];for(let r=0;r<10;r++)for(let c=0;c<26;c++)crowd.push({x:-25+c*2+(r%2)*.7,z:-2+r*2,yaw:PI,top:[0x14141a,0xf4f4f6,0xe8403a,0xffd23f,0x3a6ae8][(c+r)%5],bottom:0x2a2a38,cap:(c+r)%3===0?0x14141a:null,ph:c*.25+r*.15});PEOPLE(k,crowd,{anim:'cheer'});
    const hands=[];for(let i=0;i<60;i++){const p=crowd[(i*7)%crowd.length];hands.push(G(.14,.5,.14,0xf0c8a0,p.x+.3,2.4,p.z,k.root))}
    const lz=[];for(let i=0;i<12;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,40),new THREE.MeshBasicMaterial({color:[0x3aff6a,0xff3a8a,0x3ae8ff][i%3]}));m.position.set(0,12,-14);k.root.add(m);lz.push(m)}
    k.ticks.push((T)=>{led.forEach((m,i)=>m.material.color.setHSL(((i%14)*.04+Math.floor(i/14)*.06+T*.15)%1,.9,.55));const burst=(T%4)<1;co2.forEach(([m,x,j])=>{const s=burst?.6+((T*4)%1)*.9:0;m.scale.set(s,s*1.6,s);m.position.y=2.6+j*1.1*s});fl.forEach(([f,x,j])=>{const on=(T%4)>2&&(T%4)<3;const s=on?1+Math.abs(Math.sin(T*14+j))*1.4:0;f.scale.set(s,s*1.8,s);f.position.y=2.2+j*.9*s});hands.forEach((h,i)=>h.position.y=2.4+Math.max(0,Math.sin(T*6+i))*.6);lz.forEach((l,i)=>{l.rotation.y=Math.sin(T*.8+i*.5)*.9;l.rotation.x=-.25+Math.cos(T*.6+i)*.15})});
    GFIN(k);
  })();

  /* ===== 💰 4단계 전용: 힙합 레이블 런칭 파티 — 금목걸이, 로우라이더 점프, 레이블 벽화 ===== */
  (function(){
    const k=init(GK('rap_label',34,24,10,0x2a2a2e,0x14141a,0xd8b84a,'concrete',{pos:[18,8,17],look:[0,2,-3]},{hemi:.6,sun:.25},0x08080c));const{B,M,zb}=k;
    graffiti(k,26,8,0,4.4,zb+.2,'GOLD CROWN REC.');
    const crown=grp(k,0,8.6,zb+.4);const cb=Bx(crown);cb(3,.6,.3,0xffd23f,0,0,0,{ns:true});for(let i=0;i<5;i++)cb(.4,.8,.3,0xffd23f,-1.2+i*.6,.6,0,{ns:true});
    const lr=[lowrider(k,-9,-1,.4,0x8a1a8a),lowrider(k,9,-1,-.4,0x1a6a8a)];
    k.npc(0,-3,0,'wave',true,34,GKOUT(0x14141a,0x14141a,{jacket:0xf4f4f6,cap:0xffd23f}));chain(k,0,1.45,-2.75);
    for(let i=0;i<4;i++){const x=-3+i*2,p=k.npc(x,-4.4,face(x,-4.4,0,0),'cheers',i%2===0,22+i*2,HIP(PAL[i+1]));chain(k,x,1.45,-4.15)}
    B(3,.1,1.2,0xf4f4f6,5,1,-5);k.sign('전속 계약서',5,1.06,-5,1.6,.5,'#14141a','#f4f4f6',18).rotation.x=-PI/2;
    B(4,1.1,1.6,0x2a2a32,-6,.55,-6);lift(k.npc(-6,-7,0,'idle',true,28,HIP(0x3a3a4a)),0);
    const crowd=[];for(let r=0;r<5;r++)for(let c=0;c<16;c++)crowd.push({x:-15+c*2+(r%2)*.6,z:3+r*1.6,yaw:PI,top:[0x14141a,0xffd23f,0xf4f4f6,0x8a1a8a][(c+r)%4],bottom:0x2a2a38,cap:(c+r)%2?0x14141a:null,ph:c*.3+r});PEOPLE(k,crowd,{anim:'cheer'});
    const bills=[];for(let i=0;i<70;i++)bills.push(G(.3,.02,.16,0x6ac87a,0,0,0,k.root));
    const lz=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,30),new THREE.MeshBasicMaterial({color:i%2?0xffd23f:0xff3a8a}));m.position.set(-12+i*3.4,9,-8);k.root.add(m);lz.push(m)}
    k.ticks.push((T)=>{lr.forEach((b,i)=>{const h=Math.max(0,Math.sin(T*3+i*1.5));b.position.y=h*.9;b.rotation.x=Math.sin(T*3+i)*.12*h});crown.rotation.y=Math.sin(T)*.3;bills.forEach((b,i)=>{const u=((T*.25+i/70)%1),a=i*2.39;b.position.set(Math.cos(a)*(1+(i%7)*1.4),8-u*7.6,-2+Math.sin(a)*(1+(i%5)));b.rotation.set(T*3+i,T*2,i)});lz.forEach((l,i)=>{l.rotation.y=Math.sin(T+i)*.8;l.rotation.x=.3})});
    GFIN(k);
  })();

  /* ===== 🎨 5단계 전용: 도심 벽화 공개 블록 파티 — 빌딩 한 면을 덮은 내 얼굴 ===== */
  (function(){
    const k=init(GK('rap_mural',46,30,28,0x3a3a42,0x6a8ab8,0x2a2a32,'asphalt',{pos:[24,10,24],look:[0,9,-6]},{hemi:.95,sun:.7},0x8aa8d8));const{B,M,zb}=k;
    B(22,26,4,0x8a6a5a,0,13,-11);canvasPlane(20,24,800,960,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff3a8a');g.addColorStop(.5,'#a83aff');g.addColorStop(1,'#3ae8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e8b890';c.beginPath();c.ellipse(w/2,h*.38,190,230,0,0,PI*2);c.fill();c.fillStyle='#14141a';c.fillRect(w/2-200,h*.17,400,90);c.fillRect(w/2-220,h*.23,440,30);c.fillStyle='#14141a';c.fillRect(w/2-130,h*.36,110,40);c.fillRect(w/2+20,h*.36,110,40);c.fillStyle='#ffd23f';c.beginPath();c.arc(w/2,h*.66,140,0,PI);c.lineWidth=26;c.strokeStyle='#ffd23f';c.stroke();c.font='bold 120px Impact,sans-serif';c.textAlign='center';c.lineWidth=12;c.strokeStyle='#14141a';c.strokeText('LEGEND',w/2,h*.9);c.fillStyle='#fff';c.fillText('LEGEND',w/2,h*.9)},k.root,0,13,-8.95);
    const cloth=G(20.4,24.4,.1,0x8a1a2a,0,13,-8.85,k.root);
    for(const x of[-17,17])B(8,18,6,0x6a6a72,x,9,-12);
    for(const x of[-11,11]){B(1.4,8,1.4,0x8a8a94,x,4,-7.6);B(1.6,.3,2,0x8a8a94,x,8.2,-7.6)}
    B(14,1.2,5,0x14141a,0,.6,-4);const me=lift(k.npc(0,-4,0,'wave',true,40,GKOUT(0x14141a,0x14141a,{jacket:0xffd23f,cap:0x14141a})),1.2);chain(k,0,2.65,-3.75);
    lowrider(k,-14,2,PI/2,0xc8102a);lowrider(k,14,2,-PI/2,0xf4d83a);
    const crowd=[];for(let r=0;r<9;r++)for(let c=0;c<22;c++)crowd.push({x:-21+c*2+(r%2)*.7,z:1+r*1.6,yaw:PI,top:PAL[(c*3+r)%8],bottom:0x2a2a38,cap:(c+r)%3===0?0x14141a:null,ph:c*.3+r*.2});PEOPLE(k,crowd,{anim:'cheer'});
    const spray=[];for(let i=0;i<40;i++)spray.push(G(.3,.3,.3,PAL[i%8],0,0,0,k.root));
    k.ticks.push((T)=>{const u=(T%14)/14;cloth.position.y=13+(u>.06?Math.min(30,(u-.06)*90):0);cloth.visible=u<.45;spray.forEach((s,i)=>{const v=((T*.5+i/40)%1),a=i*2.39;s.position.set(Math.cos(a)*v*12,26-v*v*20,-8+Math.sin(a)*3);s.scale.setScalar(1-v*.6);s.visible=u>.06})});
    GFIN(k);
  })();

  /* ===== 🚁 5단계 전용: 헬기 등장 루프탑 공연 — 초고층 옥상, 사방 빌딩 옥상까지 관중 ===== */
  (function(){
    const k=init(GK('rap_rooftop',46,32,30,0x2a2a32,0x05081a,0x14141a,'concrete',{pos:[24,18,24],look:[0,6,-4]},{hemi:.5,sun:.2},0x03050f));const{B,M,zb}=k;
    for(let i=0;i<18;i++){const h=10+((i*7)%9)*2,x=-22+((i*5)%9)*5.4,z=i<9?-14:-22;B(4.6,h,4,0x141a38,x,h/2-12,z,{ns:true});for(let j=0;j<h;j+=1.6)if((i+Math.round(j))%3)G(3.6,.3,.04,0xffd870,x,j-11,z+2.02,k.root)}
    B(24,1,18,0x2a2a32,0,-.5,-2);G(24.4,.1,18.4,0xff3a8a,0,-.08,-2,k.root);B(10,1,5,0x14141a,0,.5,-7);
    k.M(new THREE.CylinderGeometry(3,3,.08,24),0xf4d83a,6,.05,2);k.sign('H',6,.1,2,2.4,2.4,'#14141a','rgba(0,0,0,0)',200).rotation.x=-PI/2;
    const heli=grp(k,6,12,2);const hb=Bx(heli);hb(4,1.6,1.8,0x14141a,0,0,0,{ns:true});hb(3,.3,.3,0x14141a,3.2,.3,0,{ns:true});hb(1,.9,.06,0xffd23f,-.6,0,.92,{ns:true});const rot=hb(8,.06,.4,0x2a2a32,0,1.1,0,{ns:true});const sp=G(.4,.4,.4,0xffffff,0,-1,0,heli);
    const spot=new THREE.Mesh(new THREE.ConeGeometry(2.6,12,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));heli.add(spot);spot.position.y=-7;
    const me=lift(k.npc(0,-6,0,'wave',true,42,GKOUT(0x14141a,0x14141a,{jacket:0xc8102a,cap:0x14141a})),1);chain(k,0,2.45,-5.75);
    const crowd=[];for(let r=0;r<6;r++)for(let c=0;c<16;c++)crowd.push({x:-11+c*1.45+(r%2)*.5,z:-2+r*1.4,yaw:PI,top:PAL[(c+r*3)%8],bottom:0x14141a,ph:c*.3+r});PEOPLE(k,crowd,{anim:'cheer'});
    const far=[];for(const [x,z,y] of[[-16,-12,6],[16,-12,8],[-17,8,4],[17,8,6]])for(let i=0;i<12;i++)far.push({x:x-2+(i%4),y,z:z-1+Math.floor(i/4),yaw:face(x,z,0,-2),top:PAL[i%8],bottom:0x14141a,ph:i});PEOPLE(k,far,{anim:'cheer'});for(const [x,z,y] of[[-16,-12,6],[16,-12,8],[-17,8,4],[17,8,6]])B(5,y+12,3.6,0x141a38,x-.5,y/2-6,z,{ns:true});
    const lz=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,60),new THREE.MeshBasicMaterial({color:[0xff3a8a,0x3ae8ff,0x7aff3a,0xffe23a][i%4]}));m.position.set(0,2,-7);k.root.add(m);lz.push(m)}
    const fw=[];for(let b=0;b<4;b++){const cx=-16+b*11,cy=20+(b%2)*3;for(let i=0;i<20;i++){const a=RND()*PI*2,e=Math.acos(2*RND()-1);fw.push([G(.3,.3,.3,PAL[(i+b)%8],cx,cy,-16,k.root),cx,cy,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)*.3],b])}}
    k.ticks.push((T)=>{const u=(T%16)/16;heli.position.y=u<.4?12-u/.4*7:u<.7?5:5+(u-.7)/.3*10;heli.position.x=6+Math.sin(T*.5)*.6;rot.rotation.y=T*25;spot.rotation.z=Math.sin(T)*.2;lz.forEach((l,i)=>{l.rotation.y=(i/16)*PI*2+T*.6;l.rotation.x=-.3+Math.sin(T+i)*.2});fw.forEach(([m,cx,cy,d,b])=>{const v=(((T+b*.8)%3.6)/3.6),w=Math.min(1,v/.7);m.visible=v<.85;m.position.set(cx+d[0]*5*w,cy+d[1]*5*w-w*w*2.5,-16+d[2]*5*w)})});
    GFIN(k);
  })();
})();
