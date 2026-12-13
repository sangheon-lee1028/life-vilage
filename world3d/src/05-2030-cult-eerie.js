/* ===== 🕯️ 교주: 음지의 쎄한 장면 3개 =====
 * cult_basement (1) 반지하 '공부 모임' — 깜빡이는 전구 하나, 둥글게 놓인 접이식 의자, 걷어 모은 휴대폰 바구니, 이상한 도형의 칠판, 문가에 가지런한 신발, 웃는 얼굴로 쳐다보는 사람들
 * cult_funpark  (3) 버려진 놀이공원 밤 집회 — 녹슨 대관람차의 붉은 불빛, 촛불 든 흰옷 신도 줄, 무대 위 거대한 눈 휘장, 안개, 멈춘 회전목마
 * cult_offering (3) 창고의 '헌납식' — 붉은 조명 아래 줄 선 신도들이 집문서·금붙이·돈다발을 큰 함에 넣고, 계수기가 돌고, 검은 옷 관리인들이 지켜본다
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('cult-eerie scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const ROBE=()=>GKOUT(0xe8e4dc,0xe8e4dc,{jacket:0xe8e4dc,shoe:0xe8e4dc});
  /* 눈 문양 (원 안의 눈 · 방사선) */
  const EYE=(c,cx,cy,r,col)=>{c.strokeStyle=col;c.fillStyle=col;c.lineWidth=r*.06;c.beginPath();c.arc(cx,cy,r,0,PI*2);c.stroke();c.beginPath();c.moveTo(cx-r*.7,cy);c.quadraticCurveTo(cx,cy-r*.6,cx+r*.7,cy);c.quadraticCurveTo(cx,cy+r*.6,cx-r*.7,cy);c.stroke();
    c.beginPath();c.arc(cx,cy,r*.2,0,PI*2);c.fill();for(let i=0;i<12;i++){const a=i/12*PI*2;c.beginPath();c.moveTo(cx+Math.cos(a)*r*1.1,cy+Math.sin(a)*r*1.1);c.lineTo(cx+Math.cos(a)*r*1.35,cy+Math.sin(a)*r*1.35);c.stroke()}};

  /* ===================== 🚪 반지하 '공부 모임' (1) ===================== */
  W(()=>{const k=init(GK('cult_basement',12,10,3.4,0x5a5448,0x6a6458,0x3a3630,'tile',{pos:[4.6,2.9,4.2],look:[-.8,1.1,-1.4]},{hemi:.25,sun:.05},0x0a0a08,{x:-.4,y:0,z:-2.4,yaw:0}));const{B,M,zb}=k;
    B(12,.2,10,0x3a3630,0,3.4,0,{ns:true});
    /* 천장 근처 작은 창 (신문지로 가림) · 습기 얼룩 · 배관 */
    const win=canvasPlane(2.4,.7,180,52,(c,w,h)=>{c.fillStyle='#d8d0b8';c.fillRect(0,0,w,h);c.fillStyle='#8a8270';for(let i=0;i<14;i++)c.fillRect(8+(i%7)*24,6+Math.floor(i/7)*22,18,3);c.fillStyle='rgba(40,30,20,.3)';c.fillRect(0,0,w,h)},k.root,2,2.9,zb+.05);
    for(let i=0;i<6;i++){const s=k.M(new THREE.CircleGeometry(.4+(i%3)*.2,12),0x4a4436,-4.6+i*1.8,2.6-(i%2)*.8,zb+.04,0,.5)}
    B(12,.12,.12,0x6a6a62,0,3.1,zb+.2,{ns:true});B(.12,3,.12,0x6a6a62,-5.6,1.5,zb+.2,{ns:true});
    /* 깜빡이는 전구 하나 (줄에 매달려 흔들) */
    const cord=B(.02,.9,.02,0x1a1a1a,0,2.95,-.6,{ns:true});const bulb=SPH(k,.12,0xfff0c0,0,2.45,-.6,0xffd88a);const bl=new THREE.PointLight(0xffd8a0,1.4,9);bl.position.set(0,2.3,-.6);k.root.add(bl);
    /* 둥근 접이식 의자 + 앉아 웃고 있는 사람들 (모두 주인공을 본다) */
    const seats=[];for(let i=0;i<8;i++){const a=i/8*PI*2+PI/8;const x=Math.cos(a)*2.2-.4,z=Math.sin(a)*1.6-.6;if(Math.abs(x+.4)<.6&&z<-1.6)continue;const ch=new THREE.Group();ch.position.set(x,0,z);ch.rotation.y=Math.atan2(-.4-x,-2.4-z);k.root.add(ch);Bx(ch)(.42,.04,.42,0x8a8a92,0,.45,0);Bx(ch)(.42,.4,.04,0x8a8a92,0,.68,-.2);seats.push([x,z,ch.rotation.y])}
    seats.forEach(([x,z,y],i)=>addNpc(k.o,x,z,y,{pose:'sit',age:22+i*6,male:i%2===0,outfit:GKOUT([0xd8d0c0,0x8a8a92,0xb8a888][i%3],0x4a4a52,{})}));
    /* 걷어 모은 휴대폰 바구니 · 칠판 · 문가 신발 · 찻잔 */
    B(.6,.3,.4,0x8a6a3a,1.6,.15,2.2);const phones=[];for(let i=0;i<8;i++){const p=B(.12,.02,.22,0x14141a,1.4+(i%4)*.12,.32+Math.floor(i/4)*.03,2.1+(i%2)*.15,{ns:true});p.rotation.y=i*.6;phones.push(G(k,.08,.01,.14,0x6ad0ff,1.4+(i%4)*.12,.34+Math.floor(i/4)*.03,2.1+(i%2)*.15))}
    canvasPlane(3,1.6,300,160,(c,w,h)=>{c.fillStyle='#e8e8e0';c.fillRect(0,0,w,h);c.strokeStyle='#2a2a2a';c.fillStyle='#2a2a2a';c.lineWidth=3;EYE(c,70,80,40,'#8a1a1a');
      c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('선택받은 144명',140,50);c.font="16px 'Malgun Gothic',sans-serif";c.fillText('· 가족에게 말하지 말 것',140,84);c.fillText('· 의심은 시험이다',140,110);c.fillText('· 다음 모임: 새벽 4시',140,136)},k.root,-.4,1.8,zb+.05);
    for(let i=0;i<10;i++)B(.16,.08,.32,[0x2a2a32,0xe8e4dc,0x8a3a2a,0x3a3a42][i%4],4.6+(i%2)*.2,.04,-3.6+i*.32,{ns:true});B(.1,2.4,1,0x4a3a2a,5.9,1.2,-2.4);
    for(let i=0;i<5;i++)k.M(new THREE.CylinderGeometry(.06,.05,.1,10),0xf4f4f0,-.6+i*.25,.48,-.4,0,undefined);
    /* 그림자 진 구석의 낯선 남자 (관리인) */
    k.npc(-5,-3.6,.6,'idle',true,45,GKOUT(0x14141a,0x14141a,{jacket:0x14141a}));
    k.ticks.push(T=>{const fl=Math.sin(T*23)>.85||Math.sin(T*3.7)>.97;bl.intensity=fl?.2:1.3+.1*Math.sin(T*5);bulb.material.emissive.setHex(fl?0x201810:0xffd88a);
      cord.rotation.z=Math.sin(T*.8)*.06;bulb.position.x=Math.sin(T*.8)*.05;phones.forEach((p,i)=>p.visible=Math.sin(T*.9+i*2.7)>.7)});GFIN(k)});

  /* ===================== 🎡 버려진 놀이공원 밤 집회 (3) ===================== */
  W(()=>{const k=init(GK('cult_funpark',48,40,24,0x3a3a32,0x0a0610,0x2a2a24,'concrete',{pos:[12,5.6,15],look:[-2,5,-6]},{hemi:.35,sun:.08},0x05030a,{x:0,y:1.2,z:-6.6,yaw:0}));const{B,M}=k;
    OPEN(k,['#02010a','#140a1e','#3a1020']);
    const moon=k.M(new THREE.SphereGeometry(2,18,12),0xd8b8a0,14,18,-40,0x8a5a4a);
    /* 녹슨 대관람차 (붉은 불빛이 하나씩 꺼졌다 켜짐) */
    const FW=new THREE.Group();FW.position.set(-12,11,-16);k.root.add(FW);const rim=new THREE.Mesh(new THREE.TorusGeometry(9,.2,6,40),new THREE.MeshLambertMaterial({color:0x6a3a2a}));FW.add(rim);
    for(let i=0;i<12;i++){const a=i/12*PI*2;const s=new THREE.Mesh(new THREE.BoxGeometry(.12,9,.12),new THREE.MeshLambertMaterial({color:0x5a3a2a}));s.rotation.z=a;s.position.set(Math.sin(a)*-4.5,Math.cos(a)*4.5,0);FW.add(s)}
    const cars=[],rl=[];for(let i=0;i<12;i++){const a=i/12*PI*2;const c=new THREE.Mesh(new THREE.BoxGeometry(1.2,1,1),new THREE.MeshLambertMaterial({color:[0x6a2a2a,0x3a4a5a][i%2]}));c.position.set(Math.cos(a)*9,Math.sin(a)*9-.8,0);c.rotation.z=(i%3-1)*.2;FW.add(c);cars.push(c);
      const l=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:0xff2a2a}));l.position.set(Math.cos(a)*9,Math.sin(a)*9,.3);FW.add(l);rl.push(l)}
    for(const s of[-1,1]){const leg=B(.5,13,.5,0x5a3a2a,-12+s*3,5.5,-16);leg.rotation.z=s*.24}
    /* 멈춘 회전목마 (지붕 찢김) */
    const CR=new THREE.Group();CR.position.set(14,0,-12);k.root.add(CR);Bx(CR)(7,.4,7,0x5a4a3a,0,.2,0);const roof=new THREE.Mesh(new THREE.ConeGeometry(4.6,2.4,10,1,true),new THREE.MeshLambertMaterial({color:0x6a2a3a,side:THREE.DoubleSide}));roof.position.y=5.2;CR.add(roof);
    for(let i=0;i<8;i++){const a=i/8*PI*2;Bx(CR)(.08,4,.08,0x8a7a5a,Math.cos(a)*2.6,2.2,Math.sin(a)*2.6,{ns:true});const h=Bx(CR)(.9,.6,.3,0xd8d0c0,Math.cos(a)*2.6,1.6,Math.sin(a)*2.6);h.rotation.y=-a}
    /* 무대 + 거대한 눈 휘장 (붉게 숨쉼) */
    B(12,1.2,5,0x2a2420,0,.6,-9);const eyeP=canvasPlane(9,9,300,300,(c,w,h)=>{c.fillStyle='rgba(10,4,8,.95)';c.fillRect(0,0,w,h);EYE(c,150,150,90,'#d8283a')},k.root,0,7.4,-11.6);
    for(const x of[-6,6])B(.3,12,.3,0x3a3a32,x,6,-11.6,{ns:true});
    /* 촛불 든 흰옷 신도 수백 명 (꼼짝 않고 무대를 본다) */
    const fol=[];for(let r=0;r<9;r++)for(let c=0;c<20;c++){const x=-17+c*1.8+(r%2)*.9,z=-3+r*1.7;fol.push({x,z,yaw:PI,top:0xe8e4dc,bottom:0xe8e4dc,hair:0x1a1a1a,ph:0})}PEOPLE(k,fol,{anim:'still'});
    const cand=fol.filter((p,i)=>i%2===0).map(p=>G(k,.07,.14,.07,0xffb050,p.x+.3,1.5,p.z-.25));
    /* 바닥 안개 · 녹슨 표지판 · 깨진 전구 아치 */
    const fog=[];for(let i=0;i<16;i++){const f=SPH(k,2.6,0x8a7a8a,0,.3,0,0x101018,.25);f.scale.set(2.4,.2,1.4);fog.push({m:f,ph:i/16,z:-10+(i%6)*4})}
    const arch=[];for(let i=0;i<20;i++){const a=i/19*PI;arch.push(G(k,.2,.2,.2,0xffd88a,-20+Math.cos(a)*-4+0,1+Math.sin(a)*6,10))}for(const x of[-24,-16])B(.3,7,.3,0x5a4a3a,x,3.5,10);
    k.sign('놀 이 동 산',-20,7.6,10.2,4,.7,'#8a6a4a','#1a1410',34);
    k.sign('"마지막 날, 우리만 남는다"',0,1.6,-6.4,8,.6,'#d8283a','#0a0408',30);
    for(const x of[-4,4])k.npc(x,-8.4,0,'idle',true,40,GKOUT(0x14141a,0x14141a,{jacket:0x14141a}));
    const rl2=new THREE.PointLight(0xd8283a,1.4,30);rl2.position.set(0,6,-8);k.root.add(rl2);
    k.ticks.push(T=>{FW.rotation.z=Math.sin(T*.05)*.02;rl.forEach((l,i)=>l.visible=Math.sin(T*1.3+i*2.1)>-.2);cars.forEach((c,i)=>c.rotation.z=(i%3-1)*.2+Math.sin(T*.9+i)*.05);
      rl2.intensity=1.1+.5*Math.sin(T*1.1);eyeP.scale.setScalar(1+.02*Math.sin(T*1.1));cand.forEach((c,i)=>c.scale.y=.8+.3*Math.abs(Math.sin(T*6+i*1.3)));
      fog.forEach(o=>{const q=(T*.02+o.ph)%1;o.m.position.set(-24+q*48,.3,o.z)});arch.forEach((a,i)=>a.visible=Math.sin(T*7+i*3.3)>-.4||i%4===0)});GFIN(k)});

  /* ===================== 📦 창고의 '헌납식' (3) ===================== */
  W(()=>{const k=init(GK('cult_offering',30,24,9,0x3a3632,0x1a1614,0x2a2622,'concrete',{pos:[8.6,4.6,8.6],look:[-1,1.8,-3]},{hemi:.3,sun:.05},0x0a0606,{x:0,y:.6,z:-4.6,yaw:.2}));const{B,M,zb}=k;
    B(30,.2,24,0x14100e,0,9,0,{ns:true});
    /* 붉은 조명 · 철골 · 높은 창의 철망 */
    const reds=[];for(let i=0;i<4;i++){const l=new THREE.PointLight(0xd81a2a,1.2,14);l.position.set(-9+i*6,7,-3);k.root.add(l);reds.push(l);B(.6,.3,.6,0x2a2a2a,-9+i*6,8.6,-3);G(k,.4,.06,.4,0xff2a2a,-9+i*6,8.4,-3)}
    for(let i=0;i<6;i++)B(.3,9,.3,0x3a3a42,-14+i*5.6,4.5,zb+.3,{ns:true});for(let i=0;i<5;i++){B(2.4,1,.1,0x1a1a20,-11+i*5.6,7,zb+.25,{ns:true});for(let j=0;j<6;j++)B(.02,1,.02,0x5a5a62,-12+i*5.6+j*.4,7,zb+.3,{ns:true})}
    /* 단상 + 큰 헌납함 (금빛 입구) + 눈 문양 */
    B(8,.6,4,0x2a1a14,0,.3,-5);const box=B(2.4,1.6,1.6,0x3a1a10,0,1.4,-3.6);B(1.2,.08,.3,0xd8b048,0,2.24,-3.6,{ns:true});
    canvasPlane(6,6,240,240,(c,w,h)=>{c.fillStyle='#0a0406';c.fillRect(0,0,w,h);EYE(c,120,120,70,'#d8b048')},k.root,0,5,zb+.2);
    k.sign('"모든 것을 내려놓으면 구원받는다"',0,8,zb+.25,12,.8,'#d8b048','#0a0406',36);
    /* 줄 선 신도들: 집문서 · 금붙이 · 돈다발 들고 */
    const line=[];for(let i=0;i<14;i++){const x=1.6+(i%2)*.4+i*.0,z=-2.4+i*1;line.push({x:(i<7?1.6:-1.6)+(i%2)*.2,z:-2.2+(i%7)*1.1,yaw:PI+(i<7?.3:-.3),top:[0xe8e4dc,0xb8b0a0,0x8a8a92][i%3],bottom:0x4a4a52,ph:i})}PEOPLE(k,line,{anim:'still'});
    const items=line.map((p,i)=>i%3===0?B(.3,.02,.4,0xf4f0e0,p.x,1.2,p.z-.4,{ns:true}):i%3===1?k.M(new THREE.TorusGeometry(.1,.03,6,10),0xf4c838,p.x,1.2,p.z-.4,0x6a4a00):B(.3,.14,.16,0x3a8a4a,p.x,1.2,p.z-.4,{ns:true}));
    /* 쌓이는 돈다발 · 금괴 · 계수기 (돌아감) · 장부 */
    const piles=[];for(let i=0;i<24;i++)piles.push(B(.5,.14,.24,[0x3a8a4a,0x4a9a5a][i%2],-4+(i%6)*.52,.68+Math.floor(i/6)*.15,-6,{ns:true}));
    for(let i=0;i<10;i++)k.M(new THREE.BoxGeometry(.5,.2,.24),0xf4c838,3+(i%4)*.52,.7+Math.floor(i/4)*.2,-6,0x6a4a00);
    B(1.4,.8,.8,0xc8c8d0,-4.6,.95,-3.8);const cnt=[];for(let i=0;i<6;i++)cnt.push(B(.3,.02,.14,0x3a8a4a,-4.6,1.4,-3.8,{ns:true}));
    B(1,.05,.7,0x6a3a1a,4.4,1.2,-3.6);canvasPlane(.9,.6,90,60,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.fillStyle='#2a2a2a';for(let i=0;i<6;i++)c.fillRect(6,6+i*9,60+(i*13)%20,2)},k.root,4.4,1.24,-3.6).rotation.x=-PI/2;
    /* 검은 옷 관리인들 · 감시 카메라 */
    for(const [x,z,y] of[[-6,-1,.8],[6,-1,-.8],[-3,-6.4,0],[3,-6.4,0]])k.npc(x,z,y,'idle',true,38,GKOUT(0x0a0a0e,0x0a0a0e,{jacket:0x0a0a0e,cap:0x0a0a0e}));
    const cam=[];for(const x of[-13,13]){B(.5,.3,.3,0xd8d8d0,x,7.6,zb+.6);cam.push(G(k,.08,.08,.08,0xff2a2a,x+(x<0?.26:-.26),7.6,zb+.75))}
    k.ticks.push(T=>{reds.forEach((l,i)=>l.intensity=.9+.4*Math.sin(T*1.4+i));
      items.forEach((m,i)=>{const q=(T*.12+i/14)%1;m.visible=q<.9;if(q>.7){m.position.y=1.2+(q-.7)*1.5}else m.position.y=1.2});
      cnt.forEach((c,i)=>{const q=(T*3+i/6)%1;c.position.set(-4.6+q*.5,1.4+Math.sin(q*PI)*.3,-3.8);c.rotation.z=q*3});cam.forEach(c=>c.visible=Math.floor(T*1.5)%2===0);
      const g=(T*.03)%1;piles.forEach((p,i)=>p.visible=i<6+Math.floor(g*18))});GFIN(k)});
})();
