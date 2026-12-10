/* ===== 🎤 래퍼 1 · 2 · 5단계 전용 =====
 * rap_underpass (1) 지하도 버스킹 — 그라피티 벽, 깜빡이는 형광등, 붐박스, 동전 모자, 멈춰 선 사람들, 지나가는 발걸음
 * rap_laundry   (2) 새벽 3시 빨래방 녹음 — 돌아가는 세탁기들이 비트, 'OPEN 24H' 네온, 휴대폰으로 찍는 친구, 가사 노트, 거품
 * rap_legend    (5) 힙합 레전드 헌정 스타디움 — 불기둥, 거대한 금 목걸이 풍선, 'LEGEND' 화면, 손을 흔드는 5만 관중, 레이저와 꽃가루
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('rap-more scene',e)}};
  const STREET=(i)=>GKOUT([0x2a2a32,0xc8283a,0xf4d23a,0x3a6ae8,0xf4f4f0][i%5],[0x2a3a5a,0x3a3a42][i%2],{cap:i%2?0x14141a:null});
  const GRAF=(c,w,h,seed)=>{c.fillStyle='#5a5a62';c.fillRect(0,0,w,h);const cols=['#ff4ad8','#4ad8ff','#ffd23f','#4aff8a','#ff6a2a','#b86aff'];for(let i=0;i<8;i++){c.fillStyle=cols[(i+seed)%6];c.beginPath();c.ellipse((i*61+seed*37)%w,(i*29)%h,40+(i%3)*20,18+(i%2)*10,i,0,PI*2);c.fill()}
    c.font=`bold ${Math.round(h*.32)}px 'Malgun Gothic',sans-serif`;c.lineWidth=6;c.strokeStyle='#14141a';c.fillStyle=cols[seed%6];const t=['FLOW','REAL','힙합','HUSTLE'][seed%4];c.strokeText(t,20,h*.7);c.fillText(t,20,h*.7)};

  /* ===================== 🚇 지하도 버스킹 (1) ===================== */
  W(()=>{const k=init(GK('rap_underpass',26,8,4,0x6a6a62,0x7a7a72,0x4a4a42,'tile',{pos:[6.2,2.8,1.4],look:[-1.2,1.3,-1.6]},{hemi:.45,sun:.08},0x0a0a08,{x:.4,y:0,z:-.6,yaw:.6}));const{B,M,zb}=k;
    B(26,.2,8,0x4a4a42,0,4,0,{ns:true});
    /* 그라피티 벽 (뒷벽 4판) */
    for(let i=0;i<4;i++)canvasPlane(6,3.2,300,160,(c,w,h)=>GRAF(c,w,h,i),k.root,-9+i*6,1.9,zb+.05);
    /* 깜빡이는 형광등 줄 · 기둥 · 바닥 타일 줄 */
    const lamps=[];for(let i=0;i<6;i++)lamps.push(G(k,2,.06,.2,0xe8f4ff,-10+i*4,3.88,0));const ll=new THREE.PointLight(0xd8f0ff,1,14);ll.position.set(0,3.4,0);k.root.add(ll);
    for(const x of[-8,0,8])B(.6,4,.6,0x8a8a82,x,2,1.6);for(let i=0;i<13;i++)B(.04,.01,8,0x5a5a52,-12+i*2,.01,0,{ns:true});
    /* 붐박스 · 마이크 스탠드 · 동전 모자 · 손글씨 판 */
    const bx=new THREE.Group();bx.position.set(-1.4,0,-1.6);k.root.add(bx);Bx(bx)(1,.6,.4,0x2a2a32,0,.3,0);const spk=[-.28,.28].map(x=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.05,16),new THREE.MeshLambertMaterial({color:0x14141a}));s.rotation.x=PI/2;s.position.set(x,.3,.21);bx.add(s);return s});
    B(.04,1.4,.04,0x2a2a2a,.4,.7,-1,{ns:true});const hat=k.M(new THREE.CylinderGeometry(.3,.25,.12,14),0x2a2a32,.9,.06,.4,0);for(let i=0;i<6;i++)k.M(new THREE.CylinderGeometry(.05,.05,.01,10),0xd8b048,.8+(i%3)*.1,.13,.35+Math.floor(i/3)*.1,0x4a3008);
    canvasPlane(1,.7,100,70,(c,w,h)=>{c.fillStyle='#e8d8b8';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 13px 'Malgun Gothic',sans-serif";c.fillText('첫 믹스테이프',10,24);c.fillText('들어 주세요 🙏',10,46)},k.root,-2.6,.6,-1.2).rotation.y=.4;
    /* 멈춰 선 사람들 · 지나가는 발걸음 */
    const ppl=[];[[2.6,1.2],[3.4,.4],[1.8,2],[4.2,1.6],[3,2.6]].forEach(([x,z],i)=>ppl.push({x,z,yaw:Math.atan2(.4-x,-.6-z),top:[0xf4f4f0,0x3a4a6a,0x8a5a3a,0xc87a9a,0x2a2a32][i],bottom:0x2a2a38,ph:i}));PEOPLE(k,ppl,{anim:'cheer'});
    for(let i=0;i<4;i++)k.walk([[-12,3.1+(i%2)*.6],[12,3.1+(i%2)*.6]],1.2+i*.2,i*6,i%2===0,24+i*8,STREET(i));
    const notes=[];for(let i=0;i<8;i++){const m=canvasPlane(.4,.4,40,40,(c,w,h)=>{c.fillStyle='#4ad8ff';c.font="bold 34px serif";c.fillText(['♪','♫'][i%2],4,34)},k.root,0,0,0);notes.push({m,ph:i/8})}
    k.ticks.push(T=>{lamps.forEach((l,i)=>l.visible=!(i===2&&Math.sin(T*19)>.8));ll.intensity=Math.sin(T*19)>.8?.6:1;spk.forEach((s,i)=>s.scale.setScalar(1+.12*Math.abs(Math.sin(T*8+i))));
      notes.forEach(o=>{const q=(T*.3+o.ph)%1;o.m.position.set(-1.4+Math.sin(q*6+o.ph*9),1+q*2.4,-1.4);o.m.material.opacity=1-q})});GFIN(k)});

  /* ===================== 🧺 새벽 3시 빨래방 녹음 (2) ===================== */
  W(()=>{const k=init(GK('rap_laundry',14,10,3.6,0xe8e4dc,0xd8e8f0,0xb8c8d0,'tile',{pos:[4.8,2.6,4.4],look:[-.8,1.3,-1.4]},{hemi:.7,sun:.15},0x0a0e1a,{x:.6,y:0,z:.4,yaw:-.6}));const{B,M,zb}=k;
    B(14,.2,10,0xf4f4f6,0,3.6,0,{ns:true});for(let i=0;i<3;i++)G(k,10,.04,.3,0xf4fcff,0,3.48,-3+i*3);
    /* 세탁기 줄 (원형 문 · 돌아가는 빨래 색) */
    const drums=[];for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-5+i*1.8,y=.5+r*1.1;B(1.6,1.05,.9,0xf4f4f6,x,y,zb+.5);const door=new THREE.Mesh(new THREE.TorusGeometry(.32,.06,8,24),new THREE.MeshLambertMaterial({color:0xb8bcc4}));door.position.set(x,y,zb+.96);k.root.add(door);
      const dg=new THREE.Group();dg.position.set(x,y,zb+.94);k.root.add(dg);for(let j=0;j<4;j++){const c=new THREE.Mesh(new THREE.CircleGeometry(.14,10),new THREE.MeshBasicMaterial({color:[0xff4a6a,0x4ad8ff,0xf4d23a,0x8a6aff,0x4aff8a][(i+j+r)%5]}));c.position.set(Math.cos(j*PI/2)*.13,Math.sin(j*PI/2)*.13,0);dg.add(c)}drums.push(dg);G(k,.08,.04,.02,0x4aff8a,x+.6,y+.38,zb+.96)}
    /* 'OPEN 24H' 네온 · 창밖 새벽 · 벤치 · 세제 · 거품 */
    const neon=k.sign('OPEN 24H',3,2.8,4.9,2.4,.5,'#ff4ad8','#0a0e1a',30);neon.rotation.y=PI;
    for(let i=0;i<3;i++)B(2.6,1.6,.04,0x0a1030,-3+i*3,1.8,4.98,{ns:true});
    B(3,.45,.6,0x8a6a4a,-2,.45,2.4);for(let i=0;i<4;i++)k.M(new THREE.CylinderGeometry(.12,.14,.4,10),[0x3a8ae8,0xff8a3a,0x4aff8a][i%3],5.6,.95+0*i,-2+i*.4,0x101010);B(.8,.9,1.6,0xc8ccd4,5.6,.45,-1.4);
    const bub=[];for(let i=0;i<20;i++)bub.push({m:SPH(k,.06+(i%3)*.03,0xe8f8ff,0,0,0,0x4a8aaa,.5),ph:i/20,x:-5+(i%6)*1.8});
    /* 휴대폰으로 찍는 친구 · 가사 노트 든 친구 · 빨래 바구니 */
    k.npc(3.2,1.8,-2.2,'film',true,22,STREET(1));k.npc(-2.4,2.4,PI*.1,'readst',false,21,STREET(3));
    B(.7,.4,.5,0xd8b048,1.4,.2,-1.2);for(let i=0;i<5;i++)B(.3,.1,.25,[0xff8ab8,0x6aa8e8,0xf4f4f0][i%3],1.3+(i%2)*.2,.42+Math.floor(i/2)*.06,-1.2,{ns:true});
    canvasPlane(.6,.8,60,80,(c,w,h)=>{c.fillStyle='#f8f4e8';c.fillRect(0,0,w,h);c.strokeStyle='#2a6ae8';for(let i=0;i<7;i++){c.beginPath();c.moveTo(4,12+i*10);c.lineTo(56,12+i*10);c.stroke()}c.fillStyle='#14141a';c.font="8px 'Malgun Gothic',sans-serif";c.fillText('돌고 도는 내 인생',4,20);c.fillText('세탁기처럼',4,40)},k.root,-2.1,.72,2.42).rotation.x=-1.2;
    const beat=[];for(let i=0;i<8;i++)beat.push(G(k,.12,.12,.04,0xff4ad8,-.4+i*.15,3,zb+.1));
    k.ticks.push(T=>{drums.forEach((d,i)=>d.rotation.z=T*(4+(i%3))*(i%2?1:-1));neon.material.color&&neon.scale.setScalar(1+.02*Math.sin(T*5));
      bub.forEach(o=>{const q=(T*.25+o.ph)%1;o.m.position.set(o.x+Math.sin(q*5+o.ph*9)*.4,.6+q*2.6,-2.4+q*.8);o.m.material.opacity=.5*(1-q)});beat.forEach((b,i)=>b.scale.y=1+3*Math.abs(Math.sin(T*6+i*.8)))});GFIN(k)});

  /* ===================== 👑 힙합 레전드 헌정 스타디움 (5) ===================== */
  W(()=>{const k=init(GK('rap_legend',80,64,40,0x1a1a22,0x05050a,0x14141a,'concrete',{pos:[20,9,24],look:[0,8,-10]},{hemi:.4,sun:.1},0x02020a,{x:0,y:2.4,z:-10,yaw:0}));const{B,M}=k;
    B(80,.3,64,0x02020a,0,40,0,{ns:true});
    /* 거대 무대 (돌출 런웨이) + LED 'LEGEND' 벽 */
    B(34,2.4,10,0x14141a,0,1.2,-15);B(6,2.4,14,0x14141a,0,1.2,-3);G(k,34.2,.08,.1,0xd8b048,0,2.44,-10);
    const st={t:0};B(40,16,.4,0x05050a,0,12,-20.4,{ns:true});canvasPlane(39,15.4,780,308,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a1a00');g.addColorStop(1,'#140a2a');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.fillStyle=`hsl(${45+Math.sin(st.t)*10},90%,${55+Math.sin(st.t*2)*10}%)`;c.font="bold 150px Impact,'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('LEGEND',w/2,h*.62);
      c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillStyle='#fff';c.fillText('20주년 헌정 공연 · 5만 관중 · 전석 매진',w/2,h*.85);for(let i=0;i<30;i++){c.fillStyle='rgba(255,210,63,.5)';c.fillRect((i*53+st.t*60)%w,(i*29)%h,3,3)}},k.root,0,12,-20.15);const led=CPS[CPS.length-1];
    /* 거대한 금 목걸이 · 왕관 풍선 */
    const chain=new THREE.Group();chain.position.set(0,26,-16);k.root.add(chain);for(let i=0;i<24;i++){const a=PI*.1+i/23*PI*.8;const l=new THREE.Mesh(new THREE.TorusGeometry(.9,.3,8,16),new THREE.MeshLambertMaterial({color:0xe8c040,emissive:0x4a3000}));l.position.set(Math.cos(a)*10,-Math.sin(a)*6,0);l.rotation.y=i%2?PI/2:0;chain.add(l)}
    const crown=new THREE.Group();crown.position.set(0,18.6,-16);chain.add(crown);crown.position.set(0,-7.4,0);const cb=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,1.6,16,1,true),new THREE.MeshLambertMaterial({color:0xe8c040,emissive:0x4a3000,side:THREE.DoubleSide}));crown.add(cb);for(let i=0;i<8;i++){const a=i/8*PI*2;const sp=new THREE.Mesh(new THREE.ConeGeometry(.4,1.4,6),new THREE.MeshLambertMaterial({color:0xe8c040,emissive:0x4a3000}));sp.position.set(Math.cos(a)*2.4,1.4,Math.sin(a)*2.4);crown.add(sp);const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.25),new THREE.MeshBasicMaterial({color:[0xff2a4a,0x4ad8ff][i%2]}));gem.position.set(Math.cos(a)*2.45,0,Math.sin(a)*2.45);crown.add(gem)}
    /* 불기둥 6개 (주기적으로 확 솟음) */
    const fires=[];for(const x of[-15,-9,-3,3,9,15]){B(1,.6,1,0x2a2a2a,x,2.7,-11);const f=[0,1,2].map(i=>k.M(new THREE.ConeGeometry(.8-i*.2,5-i,10),[0xff4a0a,0xff8a1a,0xffd06a][i],x,5.5,-11,[0xff3a0a,0xff6a1a,0xffb04a][i]));const l=new THREE.PointLight(0xff7a2a,0,24);l.position.set(x,6,-11);k.root.add(l);fires.push({f,l,ph:(x+15)/30})}
    /* 5만 관중 (손 흔들기) — 인스턴스 사람 · 레이저 · 꽃가루 */
    const crowd=[];for(let r=0;r<14;r++)for(let c=0;c<40;c++){const x=-30+c*1.55+(r%2)*.7,z=2+r*1.6;if(Math.abs(x)<4&&z<10)continue;crowd.push({x,z,yaw:PI,top:[0x14141a,0xf4f4f0,0xd8b048,0xc8283a,0x2a2a32][(c+r)%5],bottom:0x14141a,ph:c*.3})}PEOPLE(k,crowd,{anim:'wave'});
    const lz=[];for(let i=0;i<12;i++)lz.push(G(k,.06,.06,60,[0xd8b048,0xff4ad8,0x4ad8ff][i%3],(i<6?-17:17),3,-10));
    GCONF(k,{n:240,x:0,w:50,z:0,d:30,h:30,pal:[0xd8b048,0xffffff,0xc8283a,0x14141a]});
    for(const x of[-6,6])k.npc(x,-12,0,'wave',true,30,GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0x14141a}));
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);led.run&&led.run()}chain.rotation.z=Math.sin(T*.6)*.08;crown.rotation.y=T*.4;
      fires.forEach((o,i)=>{const q=(T*.35+o.ph*.3)%1,on=q<.25,s=on?Math.sin(q/.25*PI):0;o.f.forEach((m,j)=>{m.visible=on;m.scale.set(1,.3+s*1.2+.1*Math.sin(T*20+j),1);m.position.y=2.9+(.3+s*1.2)*2.5});o.l.intensity=on?5*s:0});
      lz.forEach((l,i)=>{l.rotation.y=(i<6?1:-1)*(.4+Math.sin(T*.8+i)*.6);l.rotation.x=-.25+Math.sin(T*.5+i*2)*.15})});GFIN(k)});
})();
