/* ===== 🪖 장교·부사관 공용 장면 3개 =====
 * mil_range  (1단계) 실탄 사격장 — 사로 7칸, 모래주머니, 쓰러졌다 일어나는 표적, 총구 불꽃·연기, 통제탑 방송 자막
 * mil_trench (2단계) 진지 공사 — 지그재그 참호를 다 같이 삽으로 판다, 날아가는 흙덩이, 커지는 흙더미, 모래주머니 쌓기, 위장망
 * mil_pt     (3단계) 연병장 단체 훈련 — 병사 80명이 구령에 맞춰 팔벌려뛰기, 뒤편 장애물 코스를 달리는 병사들, 연막, 구령 자막
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,10,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('army-common scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*4,0,k.H*1.4,-k.D/2-k.D*.8,0);sky(k.D*3,k.H*4,-k.W/2-k.W*.8,k.H*1.4,0,PI/2)};
  const SOLD=(c)=>GKOUT(c||0x4a5a3a,0x3a4a2a,{jacket:c||0x4a5a3a,cap:0x3a4a2a,shoe:0x1a1a14});
  /* 교관이 외치는 구령: 말풍선을 돌아가며 띄운다 */
  const CAP=(k,lines,x,y,z,sc,tl)=>{const cs=lines.map(t=>balloon(t,k.root,x,y,z,{s:sc||1.8,who:k.o,tail:tl||0}));cs.forEach(c=>c.visible=false);return T=>{const i=Math.floor(T/2.8)%cs.length;cs.forEach((c,j)=>c.visible=j===i)}};
  const SAND=(k,x,z,n,rows)=>{for(let r=0;r<(rows||2);r++)for(let i=0;i<n;i++)k.B(.56,.24,.34,[0xc8b488,0xbca878][(i+r)%2],x+(i-(n-1)/2)*.58+(r%2)*.29,.12+r*.25,z,{ns:true})};

  /* ===================== 🎯 실탄 사격장 (1단계) ===================== */
  W(()=>{const k=init(GK('mil_range',40,44,10,0x7a8a4a,0xbfd8f0,0x6a7a5a,'grass',{pos:[6.4,3.8,13.6],look:[-2.4,1.2,-2]},{hemi:1,sun:.9},0xbfd8f0,{x:0,y:.3,z:6.4,yaw:PI}));const{B}=k;
    OPEN(k,['#5a9ae0','#a8d0f4','#e8f0e8']);
    /* 사대(콘크리트) + 사로 번호 + 모래주머니 */
    B(28,.3,3,0xa8a8a0,0,.15,7.2);const LX=[-9.9,-6.6,-3.3,0,3.3,6.6,9.9];
    LX.forEach((x,i)=>{k.sign(String(i+1),x,2.6,8.6,.7,.7,'#fff','#c83a3a',48);B(.1,2.4,.1,0xd8d8d0,x+1.65,1.2,6.4,{ns:true});SAND(k,x,5.2,3,2);for(let j=0;j<4;j++)B(.05,.05,.12,0xd8b84a,x+.4+j*.15,.32,6.6+(j%2)*.2,{ns:true})});
    /* 표적 (사람 모양 + 동심원): 맞으면 뒤로 넘어갔다가 다시 선다 */
    const tg=[];LX.forEach((x,i)=>{const z=-8-(i%3)*4;B(1.4,.5,.6,0x6a5a3a,x,.25,z+.4);const g=new THREE.Group();g.position.set(x,.5,z);k.root.add(g);
      const m=canvasPlane(.9,1.5,90,150,(c,w,h)=>{c.fillStyle='#4a5a3a';c.beginPath();c.arc(w/2,34,22,0,PI*2);c.fill();c.fillRect(w/2-38,56,76,h-56);c.strokeStyle='#f4f4f4';c.lineWidth=3;for(const r of[10,22,34]){c.beginPath();c.arc(w/2,96,r,0,PI*2);c.stroke()}},g,0,.75,0);
      const dust=SPH(k,.35,0xc8b488,x,.8,z+.2,0,.0);tg.push({g,ph:i*1.37,dust,x,z})});
    /* 뒤 흙둑 + 통제탑 + 붉은 깃발 */
    B(36,4,4,0x8a7a5a,0,2,-20);B(36,.3,4.2,0x6a8a3a,0,4.1,-20,{ns:true});
    B(3,5,3,0x7a8a6a,17,2.5,-1);B(3.6,.3,3.6,0x4a5a3a,17,5.15,-1);B(.1,.8,2.4,0xcfe0f0,15.45,3.8,-1,{ns:true});k.flag(17,-4,'#c8283a','#c8283a',7);
    k.npc(-1.4,7.9,PI*.85,'wave',true,40,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));
    /* 사수들 (가운데 칸은 주인공) + 뒤에서 지켜보는 조교 */
    LX.forEach((x,i)=>{if(x!==0)k.npc(x,6.4,PI,'aim',i%3!==1,21+i,SOLD())});
    for(const x of[-5,5])k.npc(x,9.4,PI,'idle',true,26,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0xd8b84a}));
    for(const n of k.o.npcs){const q=n.p.g.position;if(q.z>5.7&&q.z<8.7)q.y=.3}   /* 사대(높이 .3) 위에 선다 */
    /* 총구 불꽃 + 연기 */
    const fx=LX.map((x,i)=>({f:G(k,.22,.22,.22,0xffd24a,x+.08,1.45,5.3),s:SPH(k,.18,0xe8e8e4,x,1.5,5.2,0x404040,.6),ph:i*.71}));
    const tick=CAP(k,['사로 준비 끝!','조준… 사격 개시!','명중! 잘했다!','사격 중지!'],-1.4,3.3,7.9,1.3,-1);
    k.ticks.push(T=>{tick(T);fx.forEach(o=>{const q=(T*.9+o.ph)%1;o.f.visible=q<.05;const s=(q-.0)*2;o.s.visible=q<.5;o.s.position.y=1.5+s*.8;o.s.scale.setScalar(.6+s*2);o.s.material.opacity=.55*(1-q*2)});
      tg.forEach(o=>{const q=(T*.35+o.ph)%1;o.g.rotation.x=q<.55?0:q<.62?-(q-.55)/.07*1.4:q<.9?-1.4:-1.4*(1-(q-.9)/.1);o.dust.material.opacity=q>.55&&q<.68?.6*(1-(q-.55)/.13):0;o.dust.scale.setScalar(1+(q-.55)*8)})});GFIN(k)});

  /* ===================== ⛏️ 진지 공사 (2단계) ===================== */
  W(()=>{const k=init(GK('mil_trench',34,30,9,0x7a8a4a,0xbfd8f0,0x5a4a2a,'grass',{pos:[8.4,5.4,10.4],look:[-1.2,.6,-2.4]},{hemi:1,sun:1},0xbfd8f0,{x:.4,y:0,z:.9,yaw:2.3}));const{B,M}=k;
    OPEN(k,['#4a8ad8','#a8d0f4','#f4ecd8']);
    /* 지그재그 참호: 어두운 바닥 + 양쪽 흙둑 + 판자 벽 */
    const seg=[[-14,-1,-6,-2.4],[-6,-2.4,0,-.6],[0,-.6,7,-2.6],[7,-2.6,14,-1.2]];
    seg.forEach(([x1,z1,x2,z2])=>{const L=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),cx=(x1+x2)/2,cz=(z1+z2)/2;
      const fl=B(L+.6,.04,1.4,0x3a2a1a,cx,.02,cz,{ns:true});fl.rotation.y=-a;
      for(const s of[-1,1]){const ox=-Math.sin(a)*s*1.2,oz=Math.cos(a)*s*1.2;const b=B(L+.8,.7,.9,0x7a5a3a,cx+ox,.35,cz+oz);b.rotation.y=-a;const p=B(L,.6,.06,0x8a6a42,cx+ox*.6,.35,cz+oz*.6,{ns:true});p.rotation.y=-a}});
    SAND(k,-9,-3.8,8,3);SAND(k,9,-4,7,3);
    /* 삽질하는 병사들 + 흙더미 + 날아가는 흙덩이 */
    const diggers=[[-11,-.4],[-7.4,-1.1],[-3.4,-.1],[3.6,-.4],[6.4,-1.1],[10.6,-.6]];
    const piles=[],clods=[];diggers.forEach(([x,z],i)=>{k.npc(x,z+1.3,PI+(i%2?.3:-.3),'dig',i%4!==3,20+i*2,SOLD(i%2?0x4a5a3a:0x55653f));
      const pl=k.M(new THREE.ConeGeometry(.8,.7,10),0x6a4a2a,x+1,.35,z+2.6);piles.push(pl);for(let j=0;j<3;j++)clods.push({m:(m=>(m.userData.fx=1,m))(B(.14,.12,.14,0x5a3a1a,0,0,0,{ns:true})),x,z:z+1.1,tx:x+1,tz:z+2.6,ph:i*.37+j*.33})});
    /* 손수레 · 곡괭이 · 통나무 · 물통 · 천막 · 위장망 */
    const wb=new THREE.Group();wb.position.set(2.6,0,3.6);wb.rotation.y=.6;k.root.add(wb);const WB=Bx(wb);WB(1,.4,.7,0x3a5a3a,0,.55,0);WB(.9,.2,.6,0x5a3a1a,0,.78,0);WB(.06,.06,1.2,0x3a3a3a,-.3,.5,.9);WB(.06,.06,1.2,0x3a3a3a,.3,.5,.9);const wh=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.1,12),new THREE.MeshLambertMaterial({color:0x1a1a1a}));wh.rotation.z=PI/2;wh.position.set(0,.22,-.4);wb.add(wh);
    for(let i=0;i<6;i++)B(3,.24,.24,0x8a6a3a,-6+(i%3)*.04,.12+Math.floor(i/3)*.24,4+(i%3)*.26,{ns:true});
    for(let i=0;i<3;i++){const p=B(.05,1.1,.05,0x8a6a3a,-3.4+i*.3,.55,4.4,{ns:true});p.rotation.z=.25;B(.5,.06,.06,0x5a5a62,-3.4+i*.3+.14,1.08,4.4,{ns:true})}
    for(let i=0;i<4;i++)B(.3,.44,.18,0x3a4a2a,-1.6+i*.36,.22,4.8,{ns:true});
    const tent=k.M(new THREE.ConeGeometry(2.4,2.2,4),0x4a5a3a,-12,1.1,7);tent.rotation.y=PI/4;
    for(let i=0;i<70;i++)B(.5,.04,.5,[0x3a4a2a,0x5a6a3a,0x6a5a3a][i%3],9+(i%10)*.5,2.2+((i*7)%5)*.02,4+Math.floor(i/10)*.5,{ns:true});for(const [x,z] of[[9,4],[13.4,4],[9,7.4],[13.4,7.4]])B(.08,2.2,.08,0x6a5a3a,x,1.1,z,{ns:true});
    k.npc(-1,3.4,PI*.9,'wave',true,34,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));
    const tick=CAP(k,['해 지기 전에!','한 삽 더!','두 줄 더!','10분 휴식!'],-1,3.6,3.4,1.8);
    k.ticks.push(T=>{tick(T);piles.forEach((p,i)=>{const g=(T*.05+i*.13)%1;p.scale.set(.8+g*.8,.8+g*.9,.8+g*.8)});
      clods.forEach(c=>{const q=(T*1.5+c.ph)%1;const u=Math.min(1,q*1.6);c.m.visible=q<.62;c.m.position.set(c.x+(c.tx-c.x)*u,.4+Math.sin(u*PI)*1.3,c.z+(c.tz-c.z)*u);c.m.rotation.x=T*6})});GFIN(k)});

  /* ===================== 🏋️ 연병장 단체 훈련 (3단계) ===================== */
  W(()=>{const k=init(GK('mil_pt',52,40,10,0xb8a878,0xbfd8f0,0x6a7a6a,'concrete',{pos:[-13,6.4,-8.6],look:[1,1.2,4]},{hemi:1,sun:.9},0xbfd8f0,{x:0,y:0,z:.6,yaw:PI}));const{B,M}=k;
    OPEN(k,['#5a9ae0','#a8d0f4','#eef0e4']);
    /* 사열대 + 교관 + 확성기 */
    B(6,1,3,0x8a8a7a,0,.5,-6);B(6,2.6,.3,0x5a6a4a,0,2.3,-7.4);k.sign('○○사단 전투체력 훈련',0,3.2,-7.2,5.6,.7,'#fff','#2a3a2a',30);
    k.npc(-1.5,-5.4,0,'wave',true,44,GKOUT(0x3a4a2a,0x2a3a1a,{jacket:0x3a4a2a,cap:0x1a1a14,tie:0xd8b84a}));k.o.npcs[k.o.npcs.length-1].p.g.position.y=1;
    for(const x of[-2.6,2.6]){B(.1,2.4,.1,0x6a6a6a,x,2.2,-6.4,{ns:true});k.M(new THREE.ConeGeometry(.3,.5,10,1,true),0xe8e8e8,x,3.4,-6.2).rotation.x=-PI/2}
    /* 병사 80명: 주인공(맨 앞 가운데)과 다 같이 팔벌려뛰기 */
    const ppl=[];for(let r=0;r<8;r++)for(let c=0;c<10;c++){const x=-9+c*2,z=.6+r*1.8;if(r===0&&(c===4||c===5))continue;ppl.push({x,z,yaw:PI,top:[0x4a5a3a,0x55653f][(r+c)%2],bottom:0x3a4a2a,cap:0x3a4a2a,ph:0})}
    PEOPLE(k,ppl,{anim:'jack'});
    /* 뒤편 장애물 코스: 타이어 · 벽 · 그물 · 밧줄 탑, 그 위를 달리는 병사들 */
    for(let i=0;i<10;i++){const t=k.M(new THREE.TorusGeometry(.38,.14,6,14),0x1a1a1a,-20+i*.9,.15,20+(i%2)*.9);t.rotation.x=PI/2}
    B(4,2.2,.4,0x8a6a42,-8,1.1,21);for(let i=0;i<5;i++)B(.04,.04,3.6,0xd8c8a0,-2+i*.5,.6,21,{ns:true});B(2.4,.04,3.6,0x6a6a5a,-1,.62,21,{ns:true});
    B(.4,7,.4,0x6a5a3a,6,3.5,21);B(.4,7,.4,0x6a5a3a,9,3.5,21);B(3.4,.3,.3,0x6a5a3a,7.5,7,21);   // 두 기둥 사이에 매듭 밧줄 두 줄(기둥 하나에 한 줄이면 교수대처럼 보인다)
    for(const x of [7,8]){B(.1,6.4,.1,0xd8c8a0,x,3.8,21,{ns:true});for(let y=1.4;y<6.5;y+=.9)B(.24,.18,.24,0xb89a6a,x,y,21,{ns:true})}
    const P=[[-20,19],[-9,19.4],[-2,19.4],[5,19.4],[12,19.6],[18,19],[18,23],[-20,23]];
    for(let i=0;i<8;i++)addNpc(k.o,0,0,0,{path:P,sp:2.4,d:i*5.6,age:20+i,male:i%4!==3,outfit:SOLD(i%2?0x4a5a3a:0x55653f)});
    k.npc(8.4,21.6,PI,'jack',true,22,SOLD());
    /* 국기·부대기 · 연막(초록) · 흙먼지 */
    k.flag(-22,-14,'#fff','#c83a3a',9);k.flag(22,-14,'#2a5a2a','#ffd23f',9);
    const smoke=[];for(let i=0;i<10;i++)smoke.push({m:SPH(k,.6,[0x8ad88a,0xc8f0c8][i%2],19,1,24,0x204020,.5),ph:i/10});
    const tick=CAP(k,['하나! 둘! 셋! 넷!','팔 쭉!','구호 생략!','최고 기록!'],-1.5,3.4,-5.4,1.2,-1);
    k.ticks.push(T=>{tick(T);smoke.forEach(s=>{const q=(T*.2+s.ph)%1;s.m.position.set(19-q*3,1+q*5,24+Math.sin(q*6+s.ph*9));s.m.scale.setScalar(1+q*3);s.m.material.opacity=.5*(1-q)})});GFIN(k)});
})();
