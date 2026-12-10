/* ===== 🌾 농부 계약 체결 장면 =====
 * 1-2 farm_contract_hall   마을회관 쌀 수매 계약 — 이장님·농협 직원과 막도장 찍기, 쌀가마, 막걸리
 * 4-5 farm_contract_export 수출 계약 체결식 — 비닐하우스 단지 앞 야외 서명 테이블, 정장 바이어, 카메라 플래시, 컨테이너 트럭
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,16),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('farm-contract scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const FARM=c=>GKOUT(c||0x5a7a3a,0x4a4a3a,{cap:0xe8d8a0});

  /* ---------- 1-2: 마을회관 쌀 수매 계약 ---------- */
  W(()=>{const k=init(GK('farm_contract_hall',14,10,3.6,0xb89868,0xf0e4c8,0x7a5a3a,'wood',{pos:[5.2,4.6,6.6],look:[0,1.1,-1.4]},{hemi:1,sun:.4},0xf0e4c8,{x:-1.3,y:0,z:-2.3,yaw:0}));const{B,zb}=k;
    /* 뒷벽 미닫이 창: 황금 들판 */
    canvasPlane(7,2,700,200,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bfe0f4');g.addColorStop(.55,'#f4e8c0');g.addColorStop(.56,'#d8b040');g.addColorStop(1,'#a88020');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,80,10,.5)';c.lineWidth=3;for(let i=0;i<40;i++){c.beginPath();c.moveTo(i*18,h);c.lineTo(i*18+30,h*.56);c.stroke()}c.fillStyle='#3a7a3a';c.beginPath();c.moveTo(0,h*.56);c.quadraticCurveTo(w*.3,h*.38,w*.6,h*.56);c.fill();c.strokeStyle='#5a3a1a';c.lineWidth=10;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/3,0);c.lineTo(w/3,h);c.moveTo(w*2/3,0);c.lineTo(w*2/3,h);c.stroke()},k.root,-1.2,2.1,zb+.06);
    k.sign('○○마을 회관 · 추곡 수매 계약',-1.2,3.35,zb+.08,5.6,.4,'#f4e8c0','#5a2a1a',24);
    /* 달력 · 새마을 깃발 느낌 현판 */
    canvasPlane(.9,1.2,90,120,(c,w,h)=>{c.fillStyle='#fafaf0';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.fillRect(0,0,w,30);c.fillStyle='#fff';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('10월',w/2,22);c.fillStyle='#14141a';c.font="bold 34px sans-serif";c.fillText('수매',w/2,76);c.font="16px 'Malgun Gothic',sans-serif";c.fillText('D-3',w/2,104)},k.root,4.8,2.1,zb+.06);
    /* 쌀가마 더미 (오른쪽 벽) */
    for(let r=0;r<3;r++)for(let i=0;i<4-r;i++){const s=B(.9,.45,.6,0xe8d8a8,4.6-i*.95-r*.48,.25+r*.45,zb+.9);B(.92,.04,.14,0xc8302a,4.6-i*.95-r*.48,.3+r*.45,zb+.9,{ns:true})}
    k.sign('햅쌀 80kg',4.2,1.7,zb+.55,1,.22,'#14141a','#f4e8c0',14);
    /* 긴 회의 탁자: 계약서 · 막도장 · 인주 · 막걸리 */
    B(5.6,.08,1.5,0x8a5a2a,0,.9,-1.4);B(.12,.88,.12,0x5a3a1a,-2.6,.44,-.8,{ns:true});B(.12,.88,.12,0x5a3a1a,2.6,.44,-.8,{ns:true});B(.12,.88,.12,0x5a3a1a,-2.6,.44,-2,{ns:true});B(.12,.88,.12,0x5a3a1a,2.6,.44,-2,{ns:true});
    B(.9,.01,1.2,0xfafaf0,-.9,.95,-1.4);k.sign('수 매 계 약 서',-.9,.97,-1.4,.8,.2,'#14141a','#fafaf0',10);
    B(.34,.16,.34,0xc8302a,.4,1.0,-1.5);const stamp=CYL(k,.07,.07,.28,0x8a5a2a,.4,1.28,-1.5);
    B(.9,.01,1.2,0xfafaf0,1.9,.95,-1.4);
    const pot=CYL(k,.18,.22,.28,0xe8e4d8,1.6,1.1,-.85);CYL(k,.12,.12,.04,0xe8e4d8,1.6,1.26,-.85);
    for(const x of[2.1,2.5])CYL(k,.1,.07,.1,0xf4f0e0,x,1.0,-.85);
    /* 앉은 사람들: 주인공(농부) 옆 이장님 / 맞은편 농협 직원 */
    k.chair(-1.3,-2.3,0x5a3a1a);k.chair(.9,-2.3,0x5a3a1a);
    k.npc(.9,-2.3,0,'sit',true,63,GKOUT(0xe8e4d0,0x4a4a3a,{cap:0xc8a050}));
    k.chair(-.9,-.5,0x3a3a46);k.chair(1.8,-.5,0x3a3a46);
    k.npc(-.9,-.5,PI,'sit',true,38,GKSUIT(0x2a3a5a));k.npc(1.8,-.5,PI,'sit',false,34,GKSUIT(0x3a3a4a));
    /* 구경하는 동네 사람들 */
    k.npc(-5,-3.3,PI*.2,'idle',false,60,FARM(0xc8a0a0));k.npc(-4.2,-3.6,-PI*.1,'idle',true,55,FARM(0x7a8a5a));k.npc(5.4,-.5,-PI/2,'idle',true,47,FARM(0x5a7a8a));
    k.lamp(0,3.2,-1.4,0xffe8b0,.7,9);
    const steam=SPH(k,.1,0xffffff,1.6,1.5,-.85,0x505050,.4);
    k.ticks.push(T=>{const p=(T*.9)%1;stamp.position.y=1.28-Math.max(0,Math.sin(p*PI*2))*.2;steam.position.y=1.4+((T*.4)%1)*.5;steam.material.opacity=.4*(1-((T*.4)%1))});GFIN(k)});

  /* ---------- 4-5: 수출 계약 체결식 ---------- */
  W(()=>{const k=init(GK('farm_contract_export',34,24,10,0x7aa84a,0x8ac0e8,0x6a8a4a,'concrete',{pos:[3.2,5.2,6.6],look:[0,1.6,-4.4]},{hemi:1.1,sun:.9},0xa8d4f0,{x:-.9,y:0,z:-4.2,yaw:0}));const{B,zb}=k;
    OPEN(k,['#6ab0e8','#bfe0f4','#eaf4e0']);
    /* 뒤: 비닐하우스 단지 3동 */
    for(let i=0;i<3;i++){const x=-9+i*9;B(7,.3,6,0x8a7a5a,x,.15,-11);const arc=k.M(new THREE.CylinderGeometry(3,3,6,16,1,true,0,PI),0xe8f4f0,x,.3,-11,0x205020,.45);arc.rotation.z=PI/2;arc.rotation.y=PI/2;arc.scale.set(1,1,1);for(let j=0;j<5;j++)B(.1,.1,.1,0x3a8a3a,x-2.4+j*1.2,.6,-11,{ns:true});B(.12,2.4,.12,0xc8c8d0,x,1.5,-8,{ns:true})}
    /* 큰 현수막 */
    k.sign('수출 계약 체결식 · 프리미엄 딸기 50톤',0,4.4,-7,9,.8,'#ffffff','#c8302a',40);
    /* 서명 테이블: 흰 식탁보 · 계약서 · 펜 · 꽃 */
    B(3.6,.08,1.2,0xfafaf6,0,.92,-3.4);B(3.62,.8,1.22,0xfafaf6,0,.5,-3.4,{ns:true});
    B(1,.01,.7,0xe8e4d8,-.9,.98,-3.4);B(1,.01,.7,0xe8e4d8,.9,.98,-3.4);k.sign('EXPORT CONTRACT',0,1.02,-3.4,1.4,.2,'#14141a','#fafaf0',10);
    const pen=B(.03,.03,.22,0x14141a,-.6,1.04,-3.3,{ns:true});
    for(let i=0;i<3;i++)SPH(k,.1,[0xe8403a,0xf4d83a,0xf4f4f6][i],1.5,1.1+i*.04,-3.4+i*.06);
    /* 서명 중: 주인공(왼쪽) · 바이어(오른쪽 정장) · 양쪽 일행 */
    k.npc(.9,-4.2,0,'idle',true,46,GKSUIT(0x14141a));
    [[-2.8,-4.6,true,40,0x2a3a5a],[-3.8,-4.4,false,36,0x4a2a3a],[2.8,-4.6,true,52,0x2a2a32],[3.8,-4.4,true,44,0x3a4a4a]].forEach(([x,z,m,a,c],i)=>k.npc(x,z,0,'wave',m,a,GKSUIT(c)));
    k.npc(-5.6,-4.2,0,'idle',true,50,FARM(0x5a8a3a));k.npc(-6.6,-4,0,'idle',false,42,FARM(0x8a5a3a));
    /* 카메라맨 줄 (플래시) */
    const fl=[];[[-5.4,.6],[-3.8,1.6],[3.6,1.6],[5.4,.6],[0,2.4]].forEach(([x,z],i)=>{k.npc(x,z,PI,'film',i%2===0,28+i*3,GKOUT(0x2a2a32,0x2a2a32));fl.push(G(k,.5,.5,.1,0xffffff,x,1.7,z-.4))});
    /* 팔레트: 딸기 상자 · 컨테이너 트럭 */
    for(let r=0;r<2;r++)for(let i=0;i<4;i++)for(let h=0;h<3;h++)B(.7,.4,.5,0xe8403a,-9+i*.8+r*.0,.2+h*.42+.1,-3+r*.0-r*.6,{ns:true});
    B(.9,.1,.7,0x8a6a3a,-8.4,.05,-3.1);
    B(7,3,2.4,0xe8e8ee,10,1.9,-6);B(2,2.4,2.4,0x2a5aa8,6,1.7,-6);B(7.02,.4,2.42,0x2a5aa8,10,.5,-6);for(const x of[7,9,12])CYL(k,.5,.5,.4,0x14141a,x,.5,-4.8).rotation.x=PI/2;
    k.sign('KOREA FRESH · 해외 수출',10,2.6,-4.77,5,.5,'#ffffff','#2a5aa8',22);
    k.plant(-12,2);k.plant(12,2);
    k.ticks.push(T=>{fl.forEach((f,i)=>f.visible=Math.sin(T*7+i*2.1)>.82);pen.position.set(-.6+Math.sin(T*3)*.05,1.04,-3.3)});GFIN(k)});
})();
