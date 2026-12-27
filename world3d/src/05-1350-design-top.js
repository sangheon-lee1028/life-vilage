/* ===== 디자이너 4~5단계 장면 3개(파리 패션위크 · 미디어 파사드 · 디자인 엑스포) + 5단계 전용 대표 축하 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const DIR=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);

  /* ===== 👗 4~5단계: 파리 패션위크 런웨이 — 모델이 걷고 플래시가 폭포처럼 터진다 ===== */
  (function(){
    const k=init(GK('design_runway',40,28,12,0x14141a,0x0a0a0e,0x2a2a32,'concrete',{pos:[22,11,20],look:[0,1.6,-3]},{hemi:.6,sun:.25},0x050508));const{B,M,zb}=k;
    B(4,.6,26,0xf4f4f6,0,.3,-1);G(4.1,.04,26,0xffffff,0,.62,-1,k.root);
    B(20,9,.4,0x14141a,0,4.5,zb+.3);canvasPlane(14,3,1400,300,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 150px serif';c.textAlign='center';c.fillText('MAISON ○○○',w/2,170);c.font='54px serif';c.fillText('PARIS FASHION WEEK · S/S COLLECTION',w/2,260)},k.root,0,6.4,zb+.52);
    B(4,6,.4,0xf4f4f6,0,3,zb+.6);const gate=G(3.6,5.6,.06,0xffffff,0,2.9,zb+.82,k.root);
    const looks=[0xe8403a,0xf4f4f6,0x14141a,0xd8b84a,0x8a3ac8,0x3a6ae8];
    for(let i=0;i<6;i++)k.walk([[0,-11],[0,11],[.6,11],[.6,-11]],.9,i*7.4,false,22+i,GKOUT(looks[i],looks[(i+2)%6],{skirt:i%2===0,jacket:i%3===0?looks[(i+1)%6]:null}));
    const front=[];for(const s of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<10;i++){const x=s*(3.2+r*1.3),z=-10+i*2.2;k.chair(x,z,0xf4f4f6);k.npc(x,z,s>0?-PI/2:PI/2,'sit',(i+r)%2===0,24+((i*7+r*5)%40),(i+r)%2?SUIT(PAL[(i+r)%8]===0xf4f4f6?0x14141a:0x14141a,PAL[(i*3)%8]):DRESS(PAL[(i+r*2)%8]))}
    const fl=[];for(let i=0;i<24;i++){const x=-3.6+(i%12)*.66,z=13.4+Math.floor(i/12)*.9;fl.push(G(.25,.25,.25,0xffffff,x,1.9+Math.floor(i/12)*.4,z,k.root))}for(let i=0;i<12;i++)k.npc(-3.6+i*.66,14.2,PI,'film',i%2===0,28+i,DIR());
    k.npc(-6.4,-12,face(-6.4,-12,0,-11),'wave',false,44,DIR());
    for(let i=0;i<12;i++)G(.4,.4,.4,0xfff8e8,0,9,-12+i*2.2,k.root);const bm=[];for(let i=0;i<5;i++)bm.push(GBEAM(k,0,10,-10+i*5,0xfff4e0,10,1.4));
    k.ticks.push((T)=>{fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*2.13)>.8);gate.material.color.setHSL((T*.05)%1,.2,.95)});
    GFIN(k);
  })();

  /* ===== 🏙️ 4~5단계: 랜드마크 미디어 파사드 — 내가 디자인한 영상이 빌딩 전체를 덮는다 ===== */
  (function(){
    const k=init(GK('design_facade',46,30,30,0x3a3a44,0x0a0e24,0x2a2a3a,'concrete',{pos:[24,10,26],look:[0,10,-8]},{hemi:.5,sun:.2},0x05081a));const{B,M,zb}=k;
    for(let i=0;i<10;i++){const h=8+((i*7)%6)*2,x=-22+i*4.6;if(Math.abs(x)<9)continue;B(4,h,3,0x141a38,x,h/2,zb+2);for(let j=0;j<h;j+=1.4)G(3,.3,.04,(i+Math.round(j))%3===0?0xffd870:0x2a3a5a,x,j+.8,zb+3.52,k.root)}
    B(16,26,6,0x1a1a26,0,13,-10);const px=[];const C=14,R=22;for(let r=0;r<R;r++)for(let c=0;c<C;c++){px.push([G(1.04,1.08,.06,0x3a6ae8,-6.76+c*1.04,1+r*1.1,-6.95,k.root),c,r])}
    k.sign('MEDIA FACADE · 디자인 디렉터 ○○○ 작품 ‹흐름›',0,27.6,-6.9,15,1.2,'#fff','#14141a',40);
    const crowd=[];for(let r=0;r<5;r++)for(let c=0;c<16;c++){const x=-15+c*2+(r%2),z=3+r*1.8;crowd.push({x,z,yaw:PI,top:PAL[(c*3+r)%8],bottom:0x2a2a38,ph:c*.5+r})}PEOPLE(k,crowd,{anim:'cheer'});
    const phones=[];for(let i=0;i<30;i++){const p=crowd[(i*7)%crowd.length];phones.push(G(.12,.2,.04,0xbfe8ff,p.x+.3,2.2,p.z-.3,k.root))}
    k.npc(0,-.4,PI,'wave',false,42,DIR());k.npc(2,-.2,face(2,-.2,0,-7),'cheers',true,38,SUIT(0x2a2a3a));k.npc(-2,-.2,face(-2,-.2,0,-7),'idle',true,50,SUIT(0x14141a,0xd8b84a));
    k.lamp(0,8,-3,0x8aa8ff,1,30);
    k.ticks.push((T)=>{const mode=Math.floor(T/6)%3;px.forEach(([m,c,r])=>{let h;if(mode===0)h=(c*.04+r*.02+T*.12)%1;else if(mode===1){const dx=c-6.5,dy=r-11;h=(Math.hypot(dx,dy)*.05-T*.2)%1;if(h<0)h+=1}else h=(Math.sin(c*.6+T)*.5+Math.cos(r*.4-T*1.3)*.5+2)%1;m.material.color.setHSL(h,.85,.55)});phones.forEach((p,i)=>p.visible=Math.sin(T*2+i)>-.3)});
    GFIN(k);
  })();

  /* ===== 🌐 4~5단계: 세계 디자인 엑스포 파빌리온 — 공중에 뜬 오브제와 회전 무대의 콘셉트카 ===== */
  (function(){
    const k=init(GK('design_expo',44,30,16,0xeef0f4,0xf4f6fa,0xb8c0c8,'concrete',{pos:[24,13,22],look:[0,3,-4]},{hemi:1,sun:.55},0xeef2f6));const{B,M,zb}=k;
    k.sign('WORLD DESIGN EXPO · 대한민국관',0,14,zb+.2,18,1.4,'#14141a','#f4f6fa',54);
    const ribs=[];for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(9,.25,8,40,PI),new THREE.MeshLambertMaterial({color:0xd8dce4}));r.position.set(0,0,-10+i*2.6);k.root.add(r);ribs.push(r)}
    const turn=grp(k,0,0,-3);{const d=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.4,40),new THREE.MeshLambertMaterial({color:0x2a2a32}));d.position.y=.2;turn.add(d)}const car=new THREE.Group();car.position.y=.4;turn.add(car);const cb=Bx(car);cb(4.4,.7,1.9,0xf4f4f6,0,.55,0,{ns:true});cb(2.2,.6,1.7,0x14141a,-.2,1.15,0,{ns:true});cb(4.5,.08,1.95,0x4ac8ff,0,.3,0,{ns:true});for(const dx of[-1.4,1.4])for(const dz of[-.95,.95])cb(.7,.7,.25,0x2a2a32,dx,.35,dz,{ns:true});
    const objs=[];[[-11,6,-5,0xe8403a,'k'],[11,7,-5,0x3a6ae8,'o'],[-8,9,-10,0xf4d83a,'i'],[9,10,-11,0x8a3ac8,'d'],[0,11,-9,0x3aa86a,'t']].forEach(([x,y,z,c,t],i)=>{const g=t==='k'?new THREE.TorusKnotGeometry(1.1,.3,60,8):t==='o'?new THREE.TorusGeometry(1.3,.35,10,24):t==='i'?new THREE.IcosahedronGeometry(1.4):t==='d'?new THREE.DodecahedronGeometry(1.3):new THREE.OctahedronGeometry(1.5);const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);k.root.add(m);objs.push([m,y,i])});
    for(let i=0;i<6;i++){const x=-15+i*6;B(2,1.2,2,0xf4f4f6,x,.6,6);k.M(new THREE.SphereGeometry(.6,14,10),PAL[i],x,1.8,6)}
    const path=[[-16,3],[16,3],[16,9],[-16,9]];for(let i=0;i<12;i++)k.walk(path,.6,i*7,i%2===0,22+i*3,i%2?DRESS(PAL[i%8]):SUIT(0x3a3a4a,PAL[(i+3)%8]));
    k.npc(-4.6,1,face(-4.6,1,0,-3),'wave',false,40,DIR());for(let i=0;i<5;i++){const x=-2+i*1.4;k.npc(x,2,face(x,2,0,-3),i%2?'film':'idle',i%2===0,30+i*4,SUIT(0x2a2a3a,PAL[i]))}
    k.lamp(0,10,0,0xffffff,.8,40);
    k.ticks.push((T)=>{turn.rotation.y=T*.4;objs.forEach(([m,y,i])=>{m.position.y=y+Math.sin(T*.8+i)*.5;m.rotation.y=T*.5+i;m.rotation.x=T*.3})});
    GFIN(k);
  })();

  /* ===== 🎊 5단계 전용: 디자인 스튜디오 대표 — 직원들의 깜짝 축하, 컬러칩 폭죽 ===== */
  (function(){
    const k=init(GK('design_ceo_party',30,20,8,0xe8e4dc,0xf6f4f0,0x14141a,'concrete',{pos:[16,8.5,15],look:[0,2,-3]},{hemi:1,sun:.55},0xf4f2ee));const{B,M,zb}=k;
    canvasPlane(24,5,1200,250,(c,w,h)=>{c.fillStyle='#f6f4f0';c.fillRect(0,0,w,h);for(let i=0;i<36;i++){c.fillStyle=['#e8403a','#3a6ae8','#f4d83a','#3aa86a','#e8608a','#14141a','#8a3ac8','#e88a3a'][i%8];c.fillRect(20+(i%12)*98,20+Math.floor(i/12)*76,84,60)}},k.root,0,4.4,zb+.2);
    k.sign('STUDIO ○○○ · 대표 취임 & 레드닷 대상',0,7.4,zb+.2,14,.9,'#fff','#14141a',36);
    B(3,1,1.6,0xf4f4f6,0,.5,-3);const cake=grp(k,0,1,-3);for(let i=0;i<3;i++)Bx(cake)(1.4-i*.36,.4,1.4-i*.36,[0xe8403a,0xf4d83a,0x3a6ae8][i],0,.2+i*.4,0);for(let i=0;i<5;i++)glow(.05,.2,.05,0xffd23f,-.3+i*.15,2.4,-3,k.root);
    B(1.4,1.8,.1,0xd8102a,2.4,1.9,-3.6);k.sign('red dot',2.4,2.2,-3.54,1.2,.4,'#fff','#d8102a',22);
    k.npc(0,-4.6,0,'wave',false,46,DIR());
    const crew=[[-3,-2.2],[-1.4,-1.4],[1.4,-1.4],[3,-2.2],[-4.6,-.4],[4.6,-.4],[-2.4,.8],[2.4,.8],[0,1.6],[-6,1.4],[6,1.4],[0,3]];crew.forEach(([x,z],i)=>k.npc(x,z,face(x,z,0,-4.6),i%2?'cheers':'wave',i%2===0,24+i*2,i%3===0?DRESS(PAL[i%8]):GKOUT(PAL[(i+3)%8],0x2a2a32)));
    for(const x of[-11,11]){const cn=grp(k,x,0,-1);Bx(cn)(.6,.6,.6,0x2a2a32,0,.3,0);const t=Bx(cn)(.3,1.2,.3,0xd8b84a,0,1,0);t.rotation.z=x<0?-.4:.4}
    const chips=[];for(let i=0;i<70;i++)chips.push(G(.24,.03,.36,PAL[i%8],0,0,0,k.root));
    for(let i=0;i<3;i++)B(3,2.4,.1,0xf4f4f6,-10+i*10,1.6,6,{ns:true});
    k.lamp(0,7,0,0xffffff,.9,26);
    k.ticks.push((T)=>{chips.forEach((c,i)=>{const u=((T*.4+i/70)%1),s=i%2?1:-1,v=u*9;c.position.set(s*11-s*v*1.2,1.6+v*1.4-v*v*.2,-1+Math.sin(i)*2.4);c.rotation.set(v*2+i,v,i)})});
    GFIN(k);
  })();
})();
