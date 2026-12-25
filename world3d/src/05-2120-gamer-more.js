/* ===== 🎮 프로게이머 장면 3개 =====
 * gamer_pcbang  (1·2) 새벽 4시 PC방 랭크 올리기 — 끝없는 모니터 불빛, 컵라면·에너지 음료, 꾸벅 조는 친구, 비 오는 창, '마스터 승급!' 화면
 * gamer_house   (2·3) 팀 숙소 스크림 — 거실에 나란히 놓인 5개 자리, 전술 화이트보드 앞 코치, 스크림 점수판, 벽의 팀 깃발과 트로피 자리
 * gamer_arena   (4·5) 세계 결승 경기장 — 유리 부스 두 팀, 경기장 위로 날아오르는 증강현실 용, 수만 관중의 응원봉 파도, 거대 화면, 꽃가루
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('gamer-more scene',e)}};
  const JERSEY=(c)=>GKOUT(c,0x14141a,{jacket:c,shoe:0xf4f4f6});
  /* 모니터 (게임 화면이 바뀜) */
  const MON=(k,x,y,z,ry,w)=>{w=w||.9;k.B(w+.06,w*.6+.06,.05,0x0a0a0e,x,y,z,{ns:true}).rotation.y=ry;const g=G(k,w,w*.6,.02,0x4ad8ff,x+Math.sin(ry)*.03,y,z+Math.cos(ry)*.03);g.rotation.y=ry;return g};

  /* ===================== 🌧️ 새벽 4시 PC방 (1·2) ===================== */
  W(()=>{const k=init(GK('gamer_pcbang',16,12,4,0x2a2a32,0x14141c,0x1e1e28,'tile',{pos:[5.6,2.8,5],look:[-1,1.2,-1.4],near:[2.6,1.5,2.8]},{hemi:.3,sun:.05},0x05050a,{x:0,y:0,z:-.2,yaw:PI}));const{B,M,zb}=k;
    B(16,.2,12,0x0a0a10,0,4,0,{ns:true});for(let i=0;i<5;i++)G(k,14,.04,.12,0x8a4aff,0,3.9,-5+i*2.4);
    /* 줄지은 PC 자리 3줄 (모니터 불빛 · 키보드 RGB) */
    const mons=[],rgb=[];for(let r=0;r<3;r++){const z=-3.6+r*2.6;B(14,.08,.9,0x2a2a32,0,.8,z);B(14,1,.06,0x1a1a22,0,1.2,z-.42,{ns:true});for(let i=0;i<9;i++){const x=-6.4+i*1.6;mons.push(MON(k,x,1.3,z-.2,0,.9));rgb.push(G(k,.6,.02,.2,0xff4ad8,x,.86,z+.15));B(.5,.5,.5,0x14141a,x,.25,z+.8)}}
    const cols=[0x4ad8ff,0xff4a6a,0x4aff8a,0xffd23f,0x8a6aff];
    /* 컵라면 · 에너지 음료 캔 · 과자 봉지 */
    for(let i=0;i<14;i++){const x=-6+(i*1.1)%12,z=-3.4+Math.floor(i/5)*2.6;if(i%2)k.M(new THREE.CylinderGeometry(.12,.09,.18,10),0xf4f0e8,x,.93,z+.25,0x202020);else k.M(new THREE.CylinderGeometry(.05,.05,.18,8),[0x3aa86a,0x2a6ae8,0xc8283a][i%3],x,.93,z+.3,0x101010)}
    const steam=[];for(let i=0;i<6;i++)steam.push({m:SPH(k,.08,0xffffff,0,0,0,0x404040,.35),ph:i/6,x:-5+i*2,z:-3.15});
    /* 게임하는 손님들 · 졸고 있는 친구 */
    [[-4.8,-2.8],[-1.6,-2.8],[1.6,-2.8],[-3.2,-.2],[3.2,-.2],[-6.4,2.4],[4.8,2.4]].forEach(([x,z],i)=>addNpc(k.o,x,z+.8,PI,{pose:'game',age:19+i,male:i%3!==1,outfit:GKOUT([0x2a2a32,0x3a4a6a,0x6a3a3a,0xf4f4f6][i%4],0x2a2a38,{})}));
    const sleepy=addNpc(k.o,-1.6,2.4+.8,PI,{pose:'sleep',age:20,male:true,outfit:GKOUT(0x5a6a3a,0x2a2a38,{})});
    /* 주인공 앞 큰 화면: '마스터 승급!' */
    const st={t:0};canvasPlane(.9,.54,180,108,(c,w,h)=>{const q=(st.t%10)/10;c.fillStyle='#0a0a1a';c.fillRect(0,0,w,h);if(q<.7){c.fillStyle='#4ad8ff';c.font="bold 14px 'Malgun Gothic',sans-serif";c.fillText('랭크 게임 · 승리 '+Math.floor(q*14+1)+'연승',10,20);c.strokeStyle='#4aff8a';c.lineWidth=2;c.beginPath();for(let i=0;i<20;i++)c.lineTo(10+i*8,90-i*3-Math.sin(i+st.t*3)*6);c.stroke()}
      else{c.fillStyle='#ffd23f';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🏆 마스터 승급!',w/2,58);c.font="12px 'Malgun Gothic',sans-serif";c.fillStyle='#fff';c.fillText('상위 0.1% 진입',w/2,82)}},k.root,.4,1.3,-1.13);const big=CPS[CPS.length-1];
    /* 비 오는 창 · 카운터 · 시계 '04:12' */
    for(let i=0;i<4;i++){B(2.6,1.6,.05,0x0a1020,-5+i*3.4,2.4,zb+.05,{ns:true})}const rain=[];for(let i=0;i<30;i++)rain.push({m:G(k,.02,.3,.02,0x8ab8e8,-6+(i*0.43)%13,0,zb+.1),ph:(i*.137)%1});
    B(3,1,1,0x3a3a42,5.6,.5,4.6);G(k,2.6,.04,.04,0xff4ad8,5.6,1.02,4.1);k.sign('04:12',4.6,3.2,zb+.06,1.4,.5,'#ff4a6a','#05050a',30);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);big.run&&big.run();mons.forEach((m,i)=>{if((i+st.l)%7===0)setC(m,cols[(i+st.l)%5])})}
      rgb.forEach((r,i)=>r.material.color.setHSL(((T*.2)+i*.05)%1,.9,.6));steam.forEach(o=>{const q=(T*.4+o.ph)%1;o.m.position.set(o.x,1.05+q*.6,o.z);o.m.material.opacity=.35*(1-q)});
      rain.forEach(o=>{const q=(T*.8+o.ph)%1;o.m.position.y=3.2-q*1.6});sleepy.g.rotation.x=Math.sin(T*.6)*.05});GFIN(k)});

  /* ===================== 🏠 팀 숙소 스크림 (2·3) ===================== */
  W(()=>{const k=init(GK('gamer_house',16,12,4,0xc8b8a0,0xe8e4dc,0xa89878,'wood',{pos:[5.6,3,5.6],look:[-1,1.3,-1.6]},{hemi:.7,sun:.3},0xe8e4dc,{x:-.8,y:0,z:-1.6,yaw:PI}));const{B,M,zb}=k;
    /* 나란히 놓인 5자리 (게이밍 의자 · 듀얼 모니터) */
    const mons=[];B(10,.08,1,0x14141a,-1,.8,-3.2);for(let i=0;i<5;i++){const x=-5+i*2;mons.push(MON(k,x-.35,1.35,-3.5,0,.7));mons.push(MON(k,x+.35,1.35,-3.5,0,.7));G(k,.6,.02,.2,0xff4ad8,x,.86,-3)}
    [-5,-3,-1,1,3].forEach((x,i)=>{if(i===2)return;addNpc(k.o,x,-2.1,PI,{job:'프로게이머',tint:true,pose:'game',age:19+i,male:true,outfit:JERSEY(0xc8283a)})});
    /* 코치 + 전술 화이트보드 (지도 위 화살표가 그려짐) */
    k.npc(5.2,-1.6,-1.2,'preach',true,34,GKOUT(0x14141a,0x2a2a32,{jacket:0x14141a}));
    const st={t:0};B(3.4,2.2,.08,0xf4f4f0,5.6,2,-4.6);canvasPlane(3.2,2,240,150,(c,w,h)=>{c.fillStyle='#f4f4f0';c.fillRect(0,0,w,h);c.strokeStyle='#8a8a92';c.lineWidth=2;c.strokeRect(20,10,200,130);c.beginPath();c.moveTo(20,140);c.lineTo(220,10);c.stroke();
      for(let i=0;i<5;i++){c.fillStyle='#2a6ae8';c.beginPath();c.arc(40+i*10,120-i*6,6,0,PI*2);c.fill();c.fillStyle='#c8283a';c.beginPath();c.arc(200-i*10,30+i*6,6,0,PI*2);c.fill()}
      const q=(st.t%6)/6;c.strokeStyle='#14a84a';c.lineWidth=4;c.beginPath();c.moveTo(60,110);c.lineTo(60+q*110,110-q*70);c.stroke()},k.root,5.6,2,-4.54);const wb=CPS[CPS.length-1];
    /* 스크림 점수판 (벽 TV) · 팀 깃발 · 빈 트로피 자리 · 소파 · 피자 */
    B(3,1.7,.1,0x0a0a0e,-1,3,zb+.1);canvasPlane(2.8,1.5,280,150,(c,w,h)=>{c.fillStyle='#0a0a1a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('스크림 · 오늘 연습',w/2,28);
      const a=Math.floor(st.t/7)%6,b=Math.max(0,Math.floor(st.t/11)%4);c.font="bold 52px sans-serif";c.fillStyle='#ff4a6a';c.fillText(a,w*.3,100);c.fillStyle='#fff';c.fillText(':',w/2,100);c.fillStyle='#4ad8ff';c.fillText(b,w*.7,100);c.font="14px 'Malgun Gothic',sans-serif";c.fillStyle='#9ab';c.fillText('우리 팀   vs   해외 강팀',w/2,135)},k.root,-1,3,zb+.17);const sb=CPS[CPS.length-1];
    canvasPlane(2,1.2,200,120,(c,w,h)=>{c.fillStyle='#c8283a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px sans-serif";c.textAlign='center';c.fillText('TEAM RED',w/2,72)},k.root,-5.6,3,zb+.06);
    B(1.4,.1,.6,0x8a6a3a,4.2,2.6,zb+.3);B(.6,.04,.4,0xd8b048,4.2,2.66,zb+.3,{ns:true});k.sign('우승 트로피 자리',4.2,3.1,zb+.06,1.4,.3,'#8a6a3a','#e8e4dc',16);
    B(4,.5,1.2,0x3a4a6a,-3,.25,3.6);B(4,.8,.3,0x3a4a6a,-3,.8,4.1);B(1,.06,1,0xd8a050,-3,.55,2.4);for(let i=0;i<4;i++){const t=k.M(new THREE.CylinderGeometry(.4,.4,.02,3,1,false,i*PI/2,PI/2),0xe8a050,-3,.6,2.4,0x301808)}
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);wb.run&&wb.run();sb.run&&sb.run();mons.forEach((m,i)=>{if((i+st.l)%5===0)setC(m,[0x4ad8ff,0xff4a6a,0x4aff8a,0xffd23f][(i+st.l)%4])})}});GFIN(k)});

  /* ===================== 🐉 세계 결승 경기장 (4·5) ===================== */
  W(()=>{const k=init(GK('gamer_arena',70,56,32,0x14141a,0x05050a,0x1a1a22,'concrete',{pos:[18,10,22],look:[0,8,-6]},{hemi:.4,sun:.1},0x02020a,{x:-6,y:2.2,z:-4,yaw:PI*.9}));const{B,M,zb}=k;
    B(70,.3,56,0x02020a,0,32,0,{ns:true});
    /* 중앙 무대 + 두 팀 유리 부스 (빨강 · 파랑) */
    B(30,2,10,0x14141a,0,1,-6);G(k,30.2,.08,.1,0x4ad8ff,0,2.04,-1);
    for(const [x,c] of[[-7,0xff4a6a],[7,0x4ad8ff]]){const gb=k.M(new THREE.BoxGeometry(9,3.4,3.2),0xa8d8f8,x,3.9,-5,0,.18);G(k,9,.06,.06,c,x,5.6,-3.4);G(k,9,.06,.06,c,x,2.2,-3.4);
      for(let i=0;i<5;i++){B(.6,.06,.4,0x14141a,x-3.4+i*1.7,2.9,-4.6);G(k,.6,.36,.02,c,x-3.4+i*1.7,3.3,-5.2);if(!(c===0xff4a6a&&i===2))addNpc(k.o,x-3.4+i*1.7,-3.9,PI,{job:'프로게이머',tint:true,pose:'game',y:2.2,age:21+i,male:true,outfit:JERSEY(c===0xff4a6a?0xc8283a:0x2a4ad8)})}}
    /* 거대 화면 3장 (경기 화면 · 점수) */
    const st={t:0};const scr=[];[[0,14,-27,40,14],[-30,12,-10,20,10],[30,12,-10,20,10]].forEach(([x,y,z,w,h],i)=>{const ry=i===0?0:(i===1?PI/3:-PI/3);B(w+1,h+1,.4,0x0a0a0e,x,y,z,{ns:true}).rotation.y=ry;
      const p=canvasPlane(w,h,Math.round(w*14),Math.round(h*14),(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);g.addColorStop(0,'#1a0a2a');g.addColorStop(1,'#0a1a3a');c.fillStyle=g;c.fillRect(0,0,cw,ch);
        if(i===0){c.fillStyle='#ff4a6a';c.font=`bold ${ch*.3}px sans-serif`;c.textAlign='center';c.fillText(2+Math.floor(st.t/12)%2,cw*.32,ch*.62);c.fillStyle='#fff';c.fillText(':',cw/2,ch*.62);c.fillStyle='#4ad8ff';c.fillText('2',cw*.68,ch*.62);c.fillStyle='#ffd23f';c.font=`bold ${ch*.1}px 'Malgun Gothic',sans-serif`;c.fillText('WORLD FINAL · 5세트 결승',cw/2,ch*.2)}
        else{for(let j=0;j<40;j++){c.fillStyle=j%2?'#ff4a6a':'#4ad8ff';c.beginPath();c.arc((j*53+st.t*40*(j%2?1:-1))%cw,(j*37)%ch,4,0,PI*2);c.fill()}c.fillStyle='#fff';c.font=`bold ${ch*.12}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.fillText(i===1?'우리 팀 · 바론 획득!':'시청자 1억 2천만',cw/2,ch*.55)}},k.root,x,y,z+.22*Math.cos(ry),ry);scr.push(CPS[CPS.length-1])});
    /* 증강현실 용 (경기장 위를 날아다니며 날갯짓) */
    const dr=new THREE.Group();k.root.add(dr);const dm=new THREE.MeshLambertMaterial({color:0x8a2aff,emissive:0x3a0a6a,transparent:true,opacity:.85});
    const body=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,10),dm);body.scale.set(2.4,1,1);dr.add(body);const neck=new THREE.Mesh(new THREE.CylinderGeometry(.5,.8,3,10),dm);neck.rotation.z=-1;neck.position.set(3.6,1.2,0);dr.add(neck);
    const head=new THREE.Mesh(new THREE.ConeGeometry(.8,2.4,8),dm);head.rotation.z=-PI/2;head.position.set(5.4,2.2,0);dr.add(head);const eyes=[-.3,.3].map(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.15,8,6),new THREE.MeshBasicMaterial({color:0xffd23f}));e.position.set(5,2.5,z);dr.add(e);return e});
    const tail=new THREE.Mesh(new THREE.ConeGeometry(.7,6,8),dm);tail.rotation.z=PI/2;tail.position.set(-6,0,0);dr.add(tail);
    const wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(0,.8,s*1);dr.add(w);const m=new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(-3,0,s*7),new THREE.Vector3(2,0,s*5),new THREE.Vector3(0,0,0),new THREE.Vector3(-3,0,s*7),new THREE.Vector3(-4,0,s*2)]),new THREE.MeshBasicMaterial({color:0xb86aff,transparent:true,opacity:.6,side:THREE.DoubleSide}));w.add(m);return w});
    const sparks=[];for(let i=0;i<30;i++)sparks.push({m:G(k,.2,.2,.2,[0xb86aff,0x4ad8ff,0xffd23f][i%3],0,0,0),ph:i/30});
    /* 수만 관중 (응원봉 파도) */
    const fans=[];for(let r=0;r<10;r++)for(let c=0;c<34;c++){const a=-1.1+c/33*2.2,R=16+r*1.8;fans.push({x:Math.sin(a)*R,y:r*.8,z:-4+Math.cos(a)*R*.8,yaw:a+PI,top:c<17?0xc8283a:0x2a4ad8,bottom:0x14141a,ph:c*.25})}
    for(let r=0;r<10;r++){const ring=new THREE.Mesh(new THREE.CylinderGeometry(16+r*1.8,16+r*1.8,.8,48,1,true,-1.15,2.3),new THREE.MeshLambertMaterial({color:0x1a1a22,side:THREE.DoubleSide}));ring.scale.z=.8;ring.position.set(0,r*.8-.4,-4);k.root.add(ring);const tread=new THREE.Mesh(new THREE.RingGeometry(14.2+r*1.8,16.2+r*1.8,48,1,Math.PI/2-1.15,2.3),new THREE.MeshLambertMaterial({color:0x22222c,side:THREE.DoubleSide}));tread.rotation.x=Math.PI/2;tread.scale.y=.8;tread.position.set(0,r*.8,-4);k.root.add(tread)}
    PEOPLE(k,fans,{anim:'wave'});const sticks=fans.filter((p,i)=>i%2===0).map(p=>G(k,.08,.45,.08,p.top===0xc8283a?0xff4a6a:0x4ad8ff,p.x+.3,p.y+2.1,p.z));
    const beams=[];for(let i=0;i<10;i++)beams.push(GBEAM(k,-27+i*6,26,-8,[0xff4a6a,0x4ad8ff,0xb86aff][i%3],24,2));
    GCONF(k,{n:200,x:0,w:40,z:-4,d:24,h:26,pal:[0xff4a6a,0x4ad8ff,0xffd23f,0xffffff]});
    k.lamp(0,14,-4,0xb86aff,1.2,40);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);scr.forEach(s=>s.run&&s.run())}
      const a=T*.3;dr.position.set(Math.cos(a)*14,14+Math.sin(T*.7)*2,-8+Math.sin(a)*8);dr.rotation.y=-a-PI/2;dr.rotation.z=Math.sin(T*.7)*.1;wings.forEach((w,i)=>w.rotation.x=(i?1:-1)*Math.sin(T*4)*.5);head.rotation.y=Math.sin(T*2)*.2;
      sparks.forEach(o=>{const q=(T*.6+o.ph)%1;const p=dr.position;o.m.position.set(p.x+Math.cos(o.ph*30)*q*4,p.y-q*3,p.z+Math.sin(o.ph*30)*q*4);o.m.visible=q<.8});
      sticks.forEach((s,i)=>{s.rotation.z=Math.sin(T*3+i*.2)*.5});beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.6+i)*.4)});GFIN(k)});
})();
