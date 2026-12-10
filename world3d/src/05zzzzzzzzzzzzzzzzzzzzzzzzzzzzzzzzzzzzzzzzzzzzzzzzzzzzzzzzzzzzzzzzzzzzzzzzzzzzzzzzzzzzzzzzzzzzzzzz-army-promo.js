/* ===== 🎖️ 군 진급·취임 축하 장면 4개 =====
 * mil_general   (장교 4)   장군 진급 축하식 — 별이 새겨진 붉은 장군기, 삼정검 수여대, 의장대 두 줄, 박수 치는 장병, 꽃다발, 금빛 꽃가루
 * mil_minister  (장교 5)   국방부 장관 취임식 — 연병장 대규모 사열 대형, 군악대, 전차 행렬, 하늘의 축하 비행(색 연기), 예포 연기
 * mil_sgm_party (부사관 3) 상사 진급 축하 파티 — 생활관에서 케이크·치킨·풍선, 후임들 박수, 큰 계급장 현수막
 * mil_csm       (부사관 4) 원사 진급식 — 연병장 단상, 가족 꽃다발, 대대원 경례, '30년 군 생활의 꽃' 현수막, 포토존
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('army-promo scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*5,0,k.H*2,-k.D/2-k.D*.8,0);sky(k.D*3,k.H*5,-k.W/2-k.W*.8,k.H*2,0,PI/2)};
  const SOLD=(c)=>GKOUT(c||0x4a5a3a,0x3a4a2a,{jacket:c||0x4a5a3a,cap:0x3a4a2a,shoe:0x1a1a14});
  const DRESS=()=>GKOUT(0xf4f4f6,0x2a3a2a,{jacket:0x2a3a2a,tie:0x14141a,cap:0x2a3a2a,shoe:0x0a0a0a});
  const GUARD=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x1a2a5a,cap:0xf4f4f6,shoe:0x0a0a0a});
  /* 별 하나를 그린 캔버스 */
  const STAR=(c,cx,cy,r,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr=i%2?r*.42:r;c.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}c.closePath();c.fill()};
  const BALLOONS=(k,list)=>{const bs=[];list.forEach(([x,y,z,c],i)=>{const b=SPH(k,.32,c,x,y,z,0x202020);b.scale.y=1.2;k.B(.01,.9,.01,0xf4f4f4,x,y-.75,z,{ns:true});bs.push({b,y,ph:i})});return T=>bs.forEach(o=>o.b.position.y=o.y+Math.sin(T*1.4+o.ph)*.08)};

  /* ===================== ⭐ 장군 진급 축하식 (장교 4) ===================== */
  W(()=>{const k=init(GK('mil_general',34,28,11,0x6a2a2a,0xece4d4,0x8a6a3a,'wood',{pos:[6,4.4,4.6],look:[-.4,2.2,-6.6]},{hemi:.95,sun:.45},0xece4d4,{x:0,y:.8,z:-6.2,yaw:.25}));const{B,M,zb}=k;
    /* 단상 · 붉은 카펫 길 */
    B(12,.8,4,0x5a1a1a,0,.4,-8);B(12.2,.06,4.2,0xd8b048,0,.82,-8,{ns:true});B(3,.03,16,0xa8142a,0,.02,2,{ns:true});
    /* 뒤 벽: 붉은 장군기(별) + 태극 무늬 없는 국기 대신 부대기 · 큰 현수막 */
    const flag=canvasPlane(4.2,3,210,150,(c,w,h)=>{c.fillStyle='#b8141e';c.fillRect(0,0,w,h);c.strokeStyle='#e8c860';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);STAR(c,w/2,h/2,46,'#f4e08a')},k.root,-4.6,4.6,zb+.1);
    B(.12,7,.12,0xd8b048,-7,3.5,zb+.3,{ns:true});k.flag(6,zb+.6,'#2a5a2a','#ffd23f',7);
    k.sign('준장 진급을 축하합니다',2.6,5.6,zb+.1,8,1.1,'#ffe8a0','#5a1a1a',56);
    canvasPlane(3,1,210,70,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);STAR(c,w/2,h/2,26,'#f4e08a')},k.root,2.6,4.3,zb+.12);
    /* 삼정검 수여대 (유리 상자 안 칼) + 꽃다발 탁자 */
    B(1.6,1,.8,0x3a2412,-2.4,1.3,-7.4);const sw=B(1.3,.06,.08,0xe8e8f0,-2.4,1.86,-7.4,{ns:true});B(.3,.1,.14,0xd8b048,-1.7,1.86,-7.4,{ns:true});
    const glass=k.M(new THREE.BoxGeometry(1.5,.5,.6),0xcfe8f8,-2.4,2.06,-7.4,0,.25);
    B(1.4,.9,.7,0xf4f4f6,2.6,1.25,-7.4);for(let i=0;i<7;i++)SPH(k,.14,[0xff4a6a,0xffd23f,0xffffff,0xff8ab8][i%4],2.2+(i%4)*.25,1.9+Math.floor(i/4)*.2,-7.4,0x301010);
    /* 의장대 두 줄 (카펫 양옆, 서로 마주 봄) + 박수 치는 장병들 */
    for(let i=0;i<6;i++)for(const s of[-1,1])k.npc(s*2.1,-3.6+i*1.8,s>0?-PI/2:PI/2,'idle',true,23,GUARD());
    const crowd=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)for(const s of[-1,1])crowd.push({x:s*(5+c*1.2),z:-3+r*1.8,yaw:PI+s*.5,top:[0x4a5a3a,0xf4f4f6,0x2a3a2a][(r+c)%3],bottom:0x2a3a2a,cap:0x3a4a2a,ph:c+r});
    PEOPLE(k,crowd,{anim:'cheer'});
    k.npc(-1.6,-6.8,.6,'wave',true,58,DRESS());k.npc(1.6,-6.8,-.6,'idle',false,52,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x3a2a4a,skirt:true}));
    GCONF(k,{n:160,x:0,w:22,z:-2,d:18,h:10,pal:[0xffd23f,0xffe8a0,0xffffff,0xd8b048]});
    const lt=k.lamp(0,7,-6,0xfff0d0,1.2,14);
    k.ticks.push(T=>{flag.rotation.y=Math.sin(T*1.2)*.05;glass.material.opacity=.2+.08*Math.sin(T*2);lt.intensity=1.1+.15*Math.sin(T*3)});GFIN(k)});

  /* ===================== 🇰 국방부 장관 취임식 (장교 5) ===================== */
  W(()=>{const k=init(GK('mil_minister',70,56,16,0xb8a878,0xbfd8f0,0x6a7a6a,'concrete',{pos:[17,9,3],look:[-1,3,-15]},{hemi:1,sun:1},0xbfd8f0,{x:.4,y:2.04,z:-17.2,yaw:.5}));const{B,M}=k;
    OPEN(k,['#2a6ad0','#7ab8f0','#d8ecf8']);
    /* 사열대(큰 단상 + 지붕) + 연설대 */
    B(16,2,6,0x8a8a82,0,1,-19);B(16.2,.08,6.2,0xa8142a,0,2.04,-19,{ns:true});for(const x of[-7.6,7.6])B(.4,7,.4,0xf4f4f6,x,5.5,-21.6);B(17,.5,6.6,0x2a3a5a,0,9.2,-19.2);
    B(1.3,1.2,.7,0x3a2412,-1.6,2.6,-16.8);k.M(new THREE.CircleGeometry(.3,24),0xd8b048,-1.6,2.7,-16.44,0x4a3008);
    k.sign('제○○대 국방부 장관 취임식',0,8.4,-15.85,14,1.3,'#fff','#1a2a5a',56);
    for(let i=0;i<5;i++)addNpc(k.o,-6+i*1.4+(i>2?7.4:0),-19.6,.2,{pose:'idle',y:2.04,age:50+i*3,male:i!==2,outfit:DRESS()});
    /* 대규모 사열 대형: 각 군 6개 부대 */
    const units=[[0x4a5a3a,0x3a4a2a],[0xf4f4f6,0x1a2a5a],[0x3a4a6a,0x2a3a5a],[0x55653f,0x3a4a2a],[0xf4f4f6,0x14141a],[0x4a5a3a,0x3a4a2a]];
    units.forEach(([t,b],u)=>{const x0=-26+u*9;PFORM(k,x0,-8,6,7,1.15,1.35,t,b,u===1||u===4?0xf4f4f6:0x3a4a2a,PI);k.flag(x0+2.9,-9.6,['#2a5a2a','#1a3a8a','#3a6ae8','#8a2a2a','#f4f4f6','#4a5a3a'][u],'#ffd23f',4.4)});
    /* 군악대 (붉은 제복, 금관 악기) */
    for(let r=0;r<3;r++)for(let c=0;c<8;c++){const x=18+c*1.2,z=-6+r*1.5;k.npc(x,z,-PI/2+.3,'idle',true,24,GKOUT(0xc8283a,0x14141a,{jacket:0xc8283a,cap:0xf4f4f6}));const h=k.M(new THREE.TorusGeometry(.18,.05,6,12),0xe8c860,x-.3,1.25,z,0x4a3008);h.rotation.y=PI/2}
    const drum=k.M(new THREE.CylinderGeometry(.5,.5,.5,16),0xf4f4f6,19,1,-2.6);drum.rotation.x=PI/2;
    /* 전차 행렬 */
    for(let i=0;i<4;i++){const x=-24+i*7,z=6;B(4,1,2.2,0x4a5a3a,x,.9,z);B(2.2,.8,1.6,0x55653f,x,1.8,z);const gun=B(2.6,.16,.16,0x3a4a2a,x+2.2,1.9,z,{ns:true});B(4.2,.5,.4,0x1a1a1a,x,.3,z-1.1,{ns:true});B(4.2,.5,.4,0x1a1a1a,x,.3,z+1.1,{ns:true})}
    /* 축하 비행 4기 (색 연기 꼬리) + 예포 연기 */
    const jets=[];const sm=[];for(let i=0;i<4;i++){const g=new THREE.Group();k.root.add(g);const JB=Bx(g);JB(1.8,.3,.4,0xa8b0b8,0,0,0);JB(.6,.06,2,0x8a9098,-.1,0,0);JB(.3,.5,.06,0x8a9098,-.8,.25,0);jets.push(g);
      const trail=[];for(let j=0;j<16;j++)trail.push(G(k,.5,.5,.5,[0xff4a6a,0xffffff,0x3a8ae8,0xffd23f][i],0,0,0));sm.push(trail)}
    const puffs=[];for(let i=0;i<6;i++)puffs.push({m:SPH(k,.7,0xe8e8e4,-30,1.5,-14+i*1.5,0x303030,.6),ph:i/6});
    for(let i=0;i<6;i++){B(1.6,.5,.8,0x4a5a3a,-30,.5,-14+i*1.5);B(1.6,.12,.12,0x2a3a2a,-29,.9,-14+i*1.5,{ns:true})}
    GCONF(k,{n:160,x:0,w:20,z:-16,d:8,h:12,pal:[0xffd23f,0xffffff,0xff4a6a,0x3a8ae8]});
    k.ticks.push(T=>{const p=((T*.12)%1),X=-60+p*120;jets.forEach((g,i)=>{const off=(i-1.5)*2.2;g.position.set(X-Math.abs(i-1.5)*2,22+off*.3,-26+off);sm[i].forEach((s,j)=>{s.position.set(X-Math.abs(i-1.5)*2-1.6-j*1.4,22+off*.3,-26+off);s.visible=p>.02&&j<p*60;s.scale.setScalar(1+j*.08)})});
      puffs.forEach(o=>{const q=(T*.3+o.ph)%1;o.m.position.y=1.2+q*4;o.m.position.x=-29+q*2;o.m.scale.setScalar(.6+q*3);o.m.material.opacity=.6*(1-q)});drum.rotation.z=Math.sin(T*8)*.05});GFIN(k)});

  /* ===================== 🎂 상사 진급 축하 파티 (부사관 3) ===================== */
  W(()=>{const k=init(GK('mil_sgm_party',14,11,4.4,0x9a8a6a,0xe8e4d4,0x6a7a5a,'tile',{pos:[5.6,3.8,6.4],look:[-.6,1.4,-1.6]},{hemi:1,sun:.5},0xe8e4d4,{x:-.4,y:0,z:-.9,yaw:.4}));const{B,M,zb}=k;
    /* 현수막 · 큰 계급장 · 관물대 */
    k.sign('상사 진급을 축하합니다! 🎉',0,3.6,zb+.08,7,.8,'#fff','#3a5a2a',46);
    canvasPlane(1.6,1.2,160,120,(c,w,h)=>{c.fillStyle='#2a3a2a';c.fillRect(0,0,w,h);c.strokeStyle='#e8c860';c.lineWidth=7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(30,30+i*18);c.lineTo(w/2,48+i*18);c.lineTo(w-30,30+i*18);c.stroke()}c.beginPath();c.arc(w/2,98,12,0,PI*2);c.stroke()},k.root,-4.4,2.4,zb+.08);
    for(let i=0;i<6;i++){B(1,2.2,.6,0x6a7a5a,2+i*.0+(i%3)*1.05,1.1,zb+.4+Math.floor(i/3)*0);}
    /* 긴 탁자: 케이크(초 · 불꽃) · 치킨 · 피자 · 음료 */
    B(5,.1,1.4,0xd8c8a8,-1,.78,-2.4);for(const [dx,dz] of[[-2.3,-.6],[2.3,-.6],[-2.3,.6],[2.3,.6]])B(.08,.76,.08,0x6a5a3a,-1+dx,.38,-2.4+dz,{ns:true});
    k.M(new THREE.CylinderGeometry(.42,.42,.3,20),0xfff0f4,-1,.98,-2.4);k.M(new THREE.CylinderGeometry(.3,.3,.22,20),0xffb4c8,-1,1.24,-2.4);
    const fl=[];for(let i=0;i<4;i++){const a=i/4*PI*2;B(.03,.16,.03,0xffffff,-1+Math.cos(a)*.18,1.43,-2.4+Math.sin(a)*.18,{ns:true});fl.push(G(k,.04,.08,.04,0xffb42a,-1+Math.cos(a)*.18,1.56,-2.4+Math.sin(a)*.18))}
    B(.8,.12,.6,0xf4f0e8,-2.8,.9,-2.3);for(let i=0;i<6;i++)SPH(k,.11,0xc8803a,-3+(i%3)*.2,1.02,-2.4+Math.floor(i/3)*.2,0x301808);
    k.M(new THREE.CylinderGeometry(.4,.4,.04,20),0xe8a050,.8,.85,-2.3);for(let i=0;i<5;i++)B(.1,.26,.1,[0x3aa86a,0xe8402a,0x3a6ae8][i%3],1.4+i*.18,.96,-2,{ns:true});
    /* 박수 치는 후임·동기들 */
    const ppl=[];for(let i=0;i<9;i++){const a=-PI*.85+i*PI*.21;ppl.push({x:-1+Math.cos(a)*3.2,z:-2.2-Math.sin(a)*-1.6+1.4,yaw:Math.atan2(-1-(-1+Math.cos(a)*3.2),-2.4-(-2.2-Math.sin(a)*-1.6+1.4)),top:[0x4a5a3a,0x55653f,0xd8d4c4][i%3],bottom:0x3a4a2a,cap:i%2?0x3a4a2a:null,ph:i})}
    PEOPLE(k,ppl,{anim:'cheer'});
    const bal=BALLOONS(k,[[-5,3,zb+.4,0xff5a7a],[-4.4,3.2,zb+.5,0xffd23f],[4.6,3.1,zb+.4,0x3a8ae8],[5.2,2.9,zb+.6,0xffffff],[-5.6,2.6,1,0x3aa86a],[5.6,2.7,1.2,0xff8ab8]]);
    const chain=[];for(let i=0;i<14;i++)chain.push(G(k,.18,.18,.04,[0xff5a7a,0xffd23f,0x3a8ae8,0x3aa86a][i%4],-6+i*.92,3.1-Math.sin(i/13*PI)*.4,zb+.12));
    GCONF(k,{n:90,x:-1,w:8,z:-1,d:5,h:4.2,pal:[0xff5a7a,0xffd23f,0x3a8ae8,0xffffff]});
    k.ticks.push(T=>{bal(T);fl.forEach((f,i)=>f.scale.y=.8+.4*Math.abs(Math.sin(T*9+i)));chain.forEach((c,i)=>c.rotation.z=Math.sin(T*2+i)*.3)});GFIN(k)});

  /* ===================== 🌸 원사 진급식 (부사관 4) ===================== */
  W(()=>{const k=init(GK('mil_csm',40,32,10,0xb8a878,0xbfd8f0,0x6a7a6a,'concrete',{pos:[10,5.6,10],look:[-.6,1.8,-5]},{hemi:1,sun:.95},0xbfd8f0,{x:0,y:.8,z:-7,yaw:.3}));const{B,M}=k;
    OPEN(k,['#4a90e0','#a8d4f4','#f4f0e0']);
    /* 단상 + 현수막 + 부대 건물 */
    B(10,.8,4,0x8a8a82,0,.4,-8.4);B(10.2,.05,4.2,0xa8142a,0,.82,-8.4,{ns:true});B(30,6,4,0x7a8a6a,0,3,-14);for(let i=0;i<8;i++)B(1.6,1.4,.1,0xcfe0d0,-11+i*3.1,3.6,-11.94,{ns:true});
    k.sign('원사 진급 · 30년 군 생활의 꽃',0,6.8,-11.9,12,1.2,'#fff','#2a3a2a',52);
    /* 벚나무 */
    const pet=[];for(const x of[-13,-8.4,8.4,13]){B(.4,3,.4,0x6a4a3a,x,1.5,-10);for(let i=0;i<6;i++){const s=SPH(k,1,0xffc8dc,x+Math.cos(i)*1,3.6+(i%2)*.6,-10+Math.sin(i)*1,0x402030);pet.push(s)}}
    const fall=[];for(let i=0;i<40;i++)fall.push({m:G(k,.1,.02,.08,0xffb4cc,0,0,0),ph:i/40,x:-14+(i*7)%28});
    /* 대대장 + 가족 (꽃다발) */
    k.npc(-1.6,-7.6,.4,'wave',true,48,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));
    const fam=[[1.4,-6.6,-.5,false,50],[2.4,-6.2,-.6,true,22],[3.2,-6,-.7,false,17]];fam.forEach(([x,z,y,m,a])=>{k.npc(x,z,y,'idle',m,a,GKOUT(m?0x2a3a5a:0xf4e4ec,0x2a2a32,{jacket:m?0x2a3a5a:0xe88aa8,skirt:!m}));for(let i=0;i<5;i++)SPH(k,.1,[0xff4a6a,0xffffff,0xffd23f][i%3],x-.25+(i%3)*.1,1.25+Math.floor(i/3)*.12,z+.35,0x301010)});
    /* 경례하는 대대원 */
    PFORM(k,-11,0,12,4,2,1.6,0x4a5a3a,0x3a4a2a,0x3a4a2a,PI);
    /* 포토존 액자 */
    B(3.4,.12,.12,0xd8b048,10,3.2,-3,{ns:true});B(3.4,.12,.12,0xd8b048,10,.2,-3,{ns:true});B(.12,3.1,.12,0xd8b048,8.36,1.7,-3,{ns:true});B(.12,3.1,.12,0xd8b048,11.64,1.7,-3,{ns:true});k.sign('원사 ★ 축하',10,3.6,-3,2.6,.5,'#fff','#a8142a',30);
    const bal=BALLOONS(k,[[8.2,3.6,-3,0xff5a7a],[11.8,3.8,-3,0xffd23f],[8,3,-3.2,0xffffff],[12,3.1,-3.2,0x3a8ae8]]);
    k.ticks.push(T=>{bal(T);fall.forEach(o=>{const q=(T*.12+o.ph)%1;o.m.position.set(o.x+Math.sin(T+o.ph*20)*.6,6-q*6,-9+Math.cos(o.ph*30)*3+q*5);o.m.rotation.set(T*2+o.ph,T,0)})});GFIN(k)});
})();
