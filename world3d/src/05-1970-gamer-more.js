/* ===== 🎮 프로게이머 새 장소 =====
 * 1 gamer_tryout  공개 선발전 — 수십 대 PC 줄, 번호표 지원자들, 클립보드 든 스카우트, 대형 스크린 탈락/생존 표
 * 3 gamer_tunnel  데뷔전 입장 터널 — 어두운 통로 끝의 눈부신 무대 빛, 팀원 하이파이브 줄, 스태프, 환호 소리
 * 5 gamer_retire  영구결번 헌액식 — 거대한 유니폼이 천장으로 올라가고 팬들이 응원봉을 흔드는 경기장
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('gamer-more scene',e)}};
  const JERSEY=c=>GKOUT(c,0x1a1a22);
  const HAIR=[0x2b1d14,0x6a3d1e,0x2c3856,0x151517,0x8a2a3a,0xc87a3a];
  const NEON=[0x4ad8ff,0xff4ad8,0x8aff4a,0xffd23f];

  /* ---------- 1: 공개 선발전 ---------- */
  W(()=>{const k=init(GK('gamer_tryout',20,15,4.6,0x2a2e3a,0x1a1e2a,0x3a4a6a,'concrete',{pos:[7.6,6,9.6],look:[-.4,1.2,-2.2]},{hemi:.7,sun:.3},0x10131c,{x:-3.6,y:0,z:1.5,yaw:PI}));const{B,zb}=k;
    /* 대형 스크린: 생존 현황 */
    const st={t:0};canvasPlane(9,3.4,900,340,(c,w,h)=>{c.fillStyle='#0a0e1a';c.fillRect(0,0,w,h);c.fillStyle='#4ad8ff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('OPEN TRYOUT · 프로팀 공개 선발전',24,50);
      c.fillStyle='#ffd447';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('지원자 128명 → 합격 3명',24,92);
      for(let i=0;i<8;i++){const y=124+i*26,v=Math.max(.1,.5+.4*Math.sin(st.t*1.4+i*1.7));c.fillStyle='#2a3248';c.fillRect(24,y,520,16);c.fillStyle=i===3?'#ffd447':'#4ad8ff';c.fillRect(24,y,520*v,16);c.fillStyle='#e8f0ff';c.font="16px monospace";c.fillText('#'+String(17+i*9).padStart(3,'0'),560,y+14)}
      c.fillStyle='#ff4a4a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('● LIVE  탈락 41  ·  생존 87',620,320)},k.root,-.4,2.6,zb+.06);const scr=CPS[CPS.length-1];
    /* PC 줄 3열 × 6: 지원자 번호 */
    const ms=[];for(let r=0;r<3;r++)for(let i=0;i<6;i++){const x=-7.4+i*2.6,z=-1.6+r*2.4;if(r===1&&i===1)continue;
      B(1.6,.08,.8,0x3a3e4a,x,.86,z);B(.06,.84,.06,0x2a2a32,x-.7,.42,z,{ns:true});B(.06,.84,.06,0x2a2a32,x+.7,.42,z,{ns:true});
      ms.push(k.mon(x,1.08,z-.2,NEON[(r+i)%4]));G(k,1.3,.02,.5,NEON[(r*2+i)%4],x,.9,z+.1);
      k.chair(x,z+.7,0x14141a);if(!(r===1&&i===1))k.npc(x,z+.7,PI,'sit',(r+i)%3!==0,18+i+r,JERSEY([0x2a2a3a,0x3a2a2a,0x2a3a3a,0x3a3a2a][(i+r)%4]));
      k.sign(String(r*6+i+1).padStart(2,'0'),x,1.35,z+1.05,.3,.22,'#14141a','#ffd447',16)}
    k.o.snapSit=1;k.o.spots.sit={x:-5,y:0,z:1.5,yaw:PI};   /* 주인공은 비워 둔 14번 의자에 앉는다 */
    /* 주인공 자리 (14번): 빈 자리 + 책상 */
    {const x=-5,z=1.5-.0;B(1.6,.08,.8,0x3a3e4a,x,.86,z-.7);k.mon(x,1.08,z-.9,0x4aff8a);k.chair(x,z,0x14141a)}
    /* 스카우트 3명 (클립보드) · 심판 */
    [[-7.8,3.9,PI/2],[2,5.2,PI],[7.6,.4,-PI/2]].forEach(([x,z,y],i)=>k.npc(x,z,y,'readst',i!==1,[52,45,58][i],GKSUIT([0x2a2a32,0x4a3a4a,0x2a3a4a][i])));
    k.sign('PRO TEAM · SCOUT',-7.6,3.6,zb+.06,3,.4,'#14141a','#4ad8ff',22);
    k.lamp(0,3.8,-1,0x9ac8ff,.9,12);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)%2===0)scr.run()});GFIN(k)});

  /* ---------- 3: 데뷔전 입장 터널 ---------- */
  W(()=>{const k=init(GK('gamer_tunnel',9,22,4.2,0x1a1a22,0x14141c,0x2a2a3a,'concrete',{pos:[0,2.5,10],look:[0,1.9,-8]},{hemi:.35,sun:.12},0x06060a,{x:0,y:0,z:5,yaw:PI}));const{B,zb}=k;
    /* 바닥 LED 라인 (달려가듯 깜빡) */
    const strips=[];for(let i=0;i<16;i++)for(const sx of[-1,1])strips.push(G(k,.12,.03,.9,0x4ad8ff,sx*2.8,.03,8.5-i*1.2));
    /* 터널 끝: 눈부신 출입구 + 무대 빛 */
    canvasPlane(4,3.6,200,180,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,5,w/2,h/2,w*.62);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#9ad8ff');g.addColorStop(1,'#0a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h)},k.root,0,2,-10.6);const gl=k.root.children[k.root.children.length-1];
    B(4.4,.3,.6,0x2a2a32,0,3.95,-10.4);B(.3,3.8,.6,0x2a2a32,-2.1,1.9,-10.4);B(.3,3.8,.6,0x2a2a32,2.1,1.9,-10.4);
    k.sign('MAIN STAGE · 데뷔전 입장',0,4.2,-10,4,.4,'#14141a','#ffd447',24);
    /* 그 너머 관중 실루엣: 환호하는 사람들 */
    const aud=[];for(let r=0;r<3;r++)for(let i=0;i<9;i++)aud.push({x:-5+i*1.25,y:0,z:-12.4-r*1.5,yaw:0,top:[0x14141a,0xe8403a,0x3a6ae8,0xf4f4f6][(i+r)%4],bottom:0x1a1a22,hair:HAIR[(i+r)%6],ph:i*.5+r});PEOPLE(k,aud,{anim:'cheer'});
    /* 벽 스폰서 배너 */
    const spons=['NOVA ENERGY','PIXEL GEAR','STORM AIR','HYPER CHAIR'];
    for(let i=0;i<4;i++)for(const sx of[-1,1]){const t=spons[(i+(sx>0?2:0))%4];canvasPlane(1.8,.9,180,90,(c,w,h)=>{c.fillStyle=['#e8403a','#3a6ae8','#14141a','#3aa86a'][(i+(sx>0?1:0))%4];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 20px sans-serif";c.textAlign='center';c.fillText(t,w/2,h/2+7)},k.root,sx*4.38,2.2,6-i*4,sx>0?-PI/2:PI/2)}
    /* 팀원 하이파이브 줄 (양옆 2명씩) · 감독 · 스태프 */
    const JC=[0x3a6ae8,0x3a6ae8,0x3a6ae8,0x3a6ae8];
    [[-1.6,2.4],[1.6,1.4],[-1.6,-.6],[1.6,-1.8]].forEach(([x,z],i)=>k.npc(x,z,x<0?-PI/2:PI/2,'wave',i%2===0,19+i*2,JERSEY(JC[i])));
    k.npc(-2.4,-4.8,PI/2,'readst',true,52,GKSUIT(0x14141a));k.npc(2.4,-5.4,-PI/2,'idle',false,30,GKOUT(0x14141a,0x14141a));
    /* 스모그 */
    const smoke=[];for(let i=0;i<10;i++)smoke.push({m:SPH(k,.9,0xdde8ff,0,.5,-6-i*.4,0x203040,.12),ph:i/10});
    k.lamp(0,2.5,-8,0xbfe0ff,1.6,14);
    k.ticks.push(T=>{strips.forEach((s,i)=>s.visible=((Math.floor(T*10)+Math.floor(i/2))%4)<2);gl.rotation.z=0;
      smoke.forEach((s,i)=>{const p=(T*.2+s.ph)%1;s.m.position.set(Math.sin(T*.6+i)*1.6,.6+p*.6,-5.5-p*4);s.m.scale.setScalar(.8+p)})});GFIN(k)});

  /* ---------- 5: 영구결번 헌액식 ---------- */
  W(()=>{const k=init(GK('gamer_retire',32,24,12,0x14141a,0x0c0c12,0x2a2a3a,'wood',{pos:[0,6.2,14],look:[0,3.8,-4]},{hemi:.5,sun:.2},0x06060a,{x:0,y:.7,z:-2.6,yaw:0}));const{B,zb}=k;
    /* 무대 */
    B(9,.7,5,0x2a2a38,0,.35,-3);B(9.1,.05,5.1,0x4ad8ff,0,.72,-3,{ns:true});
    /* 거대한 유니폼: 천장으로 올라가는 영구결번 */
    canvasPlane(5,5.6,400,448,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#3a6ae8';c.beginPath();c.moveTo(120,40);c.lineTo(180,24);c.quadraticCurveTo(w/2,90,w-180,24);c.lineTo(w-120,40);c.lineTo(w-40,150);c.lineTo(w-100,190);c.lineTo(w-120,150);c.lineTo(w-120,h-30);c.lineTo(120,h-30);c.lineTo(120,150);c.lineTo(100,190);c.lineTo(40,150);c.closePath();c.fill();
      c.fillStyle='#ffd447';c.textAlign='center';c.font="bold 190px 'Malgun Gothic',sans-serif";c.fillText('7',w/2,320);c.font="bold 36px 'Malgun Gothic',sans-serif";c.fillText('FOREVER ACE',w/2,150);c.fillStyle='#fff';c.font="bold 30px sans-serif";c.fillText('LEGEND',w/2,380)},k.root,0,5,zb+2.4);const J=k.root.children[k.root.children.length-1];
    /* 양옆 우승 기록 패널 */
    for(const sx of[-1,1]){canvasPlane(3.6,5,360,500,(c,w,h)=>{c.fillStyle='#0a0e1a';c.fillRect(0,0,w,h);c.strokeStyle='#ffd447';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ffd447';c.textAlign='center';c.font="bold 34px 'Malgun Gothic',sans-serif";c.fillText(sx<0?'WORLD ×3':'MVP ×5',w/2,70);c.fillStyle='#e8f0ff';c.font="24px 'Malgun Gothic',sans-serif";['정규 시즌 우승','국제 대회 석권','연속 결승 진출','e스포츠 명예의 전당'].forEach((t,i)=>c.fillText(t,w/2,150+i*44));c.fillStyle='#4ad8ff';c.font="bold 90px sans-serif";c.fillText(sx<0?'🏆':'★',w/2,430)},k.root,sx*9,5,zb+2.4)}
    /* 무대 위: 같이 뛴 동료 · 전 감독 · 라이벌 · 꽃다발 */
    [[-2.6,-3.4,'wave',true,28],[2.6,-3.4,'wave',false,26],[-3.8,-3,'idle',true,55],[3.8,-3,'wave',true,27]].forEach(([x,z,p,m,a],i)=>k.npc(x,z+.7*0,PI*0,p,m,a,i===2?GKSUIT(0x14141a):JERSEY(0x3a6ae8)));
    /* 트로피 진열대 */
    B(1.2,1.1,.7,0x2a2a32,-4.2,1.2,-5);B(1.2,.04,.7,0x4ad8ff,-4.2,1.78,-5,{ns:true});for(let i=0;i<3;i++)SPH(k,.14,0xffd447,-4.6+i*.4,1.95,-5,0x806010);
    /* 관중: 응원봉 물결 (계단 없이 3줄) */
    const fans=[];for(let r=0;r<4;r++)for(let i=0;i<20;i++)fans.push({x:-11.4+i*1.2+(r%2)*.6,y:0,z:4.5+r*1.6,yaw:PI,top:[0x3a6ae8,0xf4f4f6,0x14141a,0xffd447,0x3a6ae8][(i+r)%5],bottom:0x2a2a32,hair:HAIR[(i*2+r)%6],ph:i*.35+r});
    PEOPLE(k,fans,{anim:'cheer'});
    const sticks=[];for(let r=0;r<4;r++)for(let i=0;i<20;i++){if((i+r)%2)continue;sticks.push(G(k,.08,.5,.08,[0x4ad8ff,0xffd447,0xff4ad8][(i+r)%3],-11.4+i*1.2+(r%2)*.6+.3,2.2,4.5+r*1.6))}
    GCONF(k,{n:200,x:0,w:20,z:-1,d:10,h:11,pal:[0xffd447,0x4ad8ff,0xffffff]});
    k.sign('영원한 에이스 · 7번 영구결번',0,10.6,zb+.1,9,.9,'#ffd447','#14141a',38);
    const sp=k.lamp(0,8,0,0xfff0d0,2,16);
    k.ticks.push(T=>{J.position.y=5+Math.sin(T*.6)*.18;sticks.forEach((s,i)=>{s.position.y=2.2+Math.sin(T*3+i)*.15;s.rotation.z=Math.sin(T*3+i)*.3});sp.intensity=1.8+Math.sin(T*1.4)*.25});GFIN(k)});
})();
