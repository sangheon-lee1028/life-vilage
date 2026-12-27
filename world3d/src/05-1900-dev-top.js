/* ===== 💻 개발자 4·5단계 웅장한 장면 3개 =====
 * dev_ai_dc     (4·5) AI 데이터센터 「아틀라스」 가동 — 끝없는 서버 랙 숲, 깜빡이는 불빛, 냉각 안개, 유리 다리, 공중의 신경망 홀로그램
 * dev_keynote   (5)   세계 개발자 대회 기조연설 — 거대 LED 무대에 새 AI 「NOVA」 공개, 휴대폰 불빛 든 관객 수백 명, 레이저
 * dev_billion   (5)   세계 동시 출시 관제실 — 세계 지도에 사용자 불빛이 번지고, 사용자 수가 10억 명을 넘는 순간 팀 전체 환호
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('dev-top scene',e)}};
  const DEV=(i)=>GKOUT([0x2a2a32,0x3a4a6a,0xf4f4f6,0x5a3a6a,0x2a5a4a][i%5],0x2a2a38,{});

  /* ===================== 🧠 AI 데이터센터 「아틀라스」 가동 (4·5) ===================== */
  W(()=>{const k=init(GK('dev_ai_dc',52,44,16,0x10121a,0x07080e,0x14161e,'tile',{pos:[11,8.4,13],look:[-.4,4.4,-6]},{hemi:.45,sun:.1},0x020308,{x:0,y:4,z:2,yaw:.5}));const{B,M,zb}=k;
    B(52,.3,44,0x05060a,0,16,0,{ns:true});for(let i=0;i<8;i++)G(k,46,.05,.2,0x4ad8ff,0,15.8,-18+i*5);
    /* 서버 랙 숲 + 깜빡이는 불빛 (인스턴스) */
    const leds=[];for(const s of[-1,1])for(let r=0;r<6;r++){const x=s*(4+r*3.2);for(let i=0;i<12;i++){const z=-18+i*2.6;B(.9,3.6,2.2,0x14161e,x,1.8,z);for(let j=0;j<8;j++)leds.push([x-s*.46,.5+j*.4,z-.8+(j%3)*.7])}}
    const LN=leds.length,lm=new THREE.InstancedMesh(new THREE.BoxGeometry(.05,.06,.18),new THREE.MeshBasicMaterial({color:0xffffff}),LN);lm.frustumCulled=false;const d=new THREE.Object3D(),col=new THREE.Color();
    leds.forEach((p,i)=>{d.position.set(...p);d.updateMatrix();lm.setMatrixAt(i,d.matrix);col.setHex(0x4ad8ff);lm.setColorAt(i,col)});k.root.add(lm);
    /* 냉각 안개 */
    const mist=[];for(let i=0;i<16;i++)mist.push({m:SPH(k,1.6,0xc8e8ff,0,.6,0,0x203040,.18),ph:i/16,x:(i%2?1:-1)*(5+(i*3)%14),z:-18+(i*5)%30});mist.forEach(o=>o.m.scale.set(2,.4,1));
    /* 유리 다리 (높이 4) + 빛나는 난간 */
    const br=k.M(new THREE.BoxGeometry(3,.12,30),0x9ad8ff,0,3.94,-4,0x1a3a5a,.45);for(const s of[-1,1]){G(k,.05,.05,30,0x4ad8ff,s*1.5,4.9,-4);for(let i=0;i<11;i++)B(.04,1,.04,0x6a8aa8,s*1.5,4.4,-18.6+i*3,{ns:true})}
    for(let i=0;i<4;i++)B(.4,3.9,.4,0x2a2e3a,0,1.95,-16+i*8);
    /* 공중 신경망 홀로그램: 4층 마디 + 연결선 + 흐르는 신호 */
    const net=new THREE.Group();net.position.set(0,10,-8);k.root.add(net);const L=[5,8,8,4],nodes=[];
    L.forEach((n,l)=>{const row=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.28,12,8),new THREE.MeshBasicMaterial({color:[0x4ad8ff,0x8a6aff,0xff6ad8,0xffd23f][l]}));m.position.set(-6+l*4,(i-(n-1)/2)*1.1,0);net.add(m);row.push(m)}nodes.push(row)});
    const sigs=[];for(let l=0;l<3;l++)nodes[l].forEach((a,i)=>nodes[l+1].forEach((b,j)=>{if((i+j)%2)return;const g=new THREE.BufferGeometry().setFromPoints([a.position,b.position]);net.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0x6ad0ff,transparent:true,opacity:.25})));
      if((i*3+j)%3===0){const s=new THREE.Mesh(new THREE.SphereGeometry(.1,6,4),new THREE.MeshBasicMaterial({color:0xffffff}));net.add(s);sigs.push({s,a:a.position,b:b.position,ph:(i*.37+j*.21+l*.3)%1})}}));
    /* 간판 · 연산 계기판 */
    const st={t:0};k.sign('AI 데이터센터 「아틀라스」 가동',0,14.2,zb+.2,16,1.1,'#6ad0ff','#020308',46);
    canvasPlane(10,2.4,500,120,(c,w,h)=>{c.fillStyle='rgba(2,3,8,.9)';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('실시간 연산 성능',w/2,34);c.fillStyle='#fff';c.font="bold 46px 'Malgun Gothic',sans-serif";c.fillText((1.18+Math.abs(Math.sin(st.t*.4))*.09).toFixed(3)+' 엑사플롭스',w/2,92)},k.root,0,6.4,zb+.25);const gauge=CPS[CPS.length-1];
    for(const [x,z,y,f] of[[1.2,0,-.4,0],[-1,1.2,2.6,1]])addNpc(k.o,x,z,y,{job:'개발자',pose:f?'typing':'readst',y:4,age:30+x*4,male:!f,outfit:DEV(f?3:1)});
    k.lamp(0,10,-8,0x8a6aff,1.2,22);k.lamp(0,6,4,0x4ad8ff,.8,16);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);gauge.run&&gauge.run();
        for(let i=0;i<LN;i++){const r=(i*7919+st.l*104729)%100;col.setHex(r<55?0x4ad8ff:r<80?0x4aff8a:r<92?0x0a1a2a:0xffb42a);lm.setColorAt(i,col)}lm.instanceColor.needsUpdate=true}
      net.rotation.y=Math.sin(T*.3)*.5;sigs.forEach(o=>{const q=(T*.6+o.ph)%1;o.s.position.lerpVectors(o.a,o.b,q)});nodes.forEach((r,l)=>r.forEach((m,i)=>m.scale.setScalar(1+.35*Math.max(0,Math.sin(T*3-l*1.2+i)))));
      mist.forEach(o=>{const q=(T*.06+o.ph)%1;o.m.position.set(o.x+Math.sin(q*6)*1.2,.4+q*.6,o.z+q*4);o.m.material.opacity=.2*Math.sin(q*PI)})});GFIN(k)});

  /* ===================== 🎤 세계 개발자 대회 기조연설 (5) ===================== */
  W(()=>{const k=init(GK('dev_keynote',60,46,26,0x0c0c12,0x06060a,0x14141a,'tile',{pos:[9,6,9],look:[0,4.6,-13]},{hemi:.45,sun:.1},0x020206,{x:0,y:1.4,z:-11.4,yaw:.15}));const{B,M,zb}=k;
    B(60,.3,46,0x040406,0,26,0,{ns:true});
    /* 무대 + 빛 테두리 */
    B(30,1.4,8,0x14141a,0,.7,-15);const edge=G(k,30,.08,.1,0x6ad0ff,0,1.42,-11);
    /* 거대 LED: 새 AI 「NOVA」 공개 (빛나는 구슬이 숨 쉰다) */
    const st={t:0};B(36,13,.4,0x020204,0,9,zb+.2,{ns:true});
    canvasPlane(35,12.4,700,248,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#0a0420');g.addColorStop(.5,'#1a0a3a');g.addColorStop(1,'#04122a');c.fillStyle=g;c.fillRect(0,0,w,h);
      const r=70+Math.sin(st.t*1.6)*8,rg=c.createRadialGradient(w*.3,h/2,4,w*.3,h/2,r);rg.addColorStop(0,'#ffffff');rg.addColorStop(.35,'#b88aff');rg.addColorStop(.7,'#4ad8ff');rg.addColorStop(1,'rgba(74,216,255,0)');c.fillStyle=rg;c.beginPath();c.arc(w*.3,h/2,r,0,PI*2);c.fill();
      for(let i=0;i<3;i++){c.strokeStyle=`rgba(180,140,255,${.5-i*.15})`;c.lineWidth=2;c.beginPath();c.ellipse(w*.3,h/2,r+20+i*16,(r+20+i*16)*.35,st.t*.5+i,0,PI*2);c.stroke()}
      c.fillStyle='#fff';c.font="bold 86px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('NOVA',w*.5,h*.48);c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillStyle='#cfc0ff';c.fillText('생각하는 AI · 전 세계 동시 공개',w*.5,h*.66);
      c.font="18px 'Malgun Gothic',sans-serif";c.fillStyle='#8ad8ff';c.fillText('지금 '+(1200000+Math.floor(st.t*9137)).toLocaleString()+'명이 생중계 시청 중',w*.5,h*.8)},k.root,0,9,zb+.42);const led=CPS[CPS.length-1];
    k.sign('GLOBAL DEV SUMMIT 2030 · 기조연설',0,16.4,zb+.4,20,1.2,'#fff','#020206',52);
    /* 관객 수백 명 + 휴대폰 불빛 */
    const aud=[];for(let r=0;r<11;r++)for(let c=0;c<28;c++){const x=-25+c*1.85+(r%2)*.9,z=-6+r*1.9;if(Math.abs(x)<1.4)continue;aud.push({x,z,y:r*.18,yaw:PI,top:[0x2a2a32,0x3a4a6a,0xf4f4f6,0x5a3a6a,0x14141a][(c+r)%5],bottom:0x1a1a22,ph:c*.4+r})}
    PEOPLE(k,aud,{anim:'cheer'});const ph=aud.filter((p,i)=>i%4===0).map(p=>G(k,.12,.2,.03,0xe8f4ff,p.x+.3,2.3+p.y,p.z));
    /* 레이저 · 조명 빔 · 무대 위 홀로그램 고리 */
    const lz=[];for(let i=0;i<10;i++){const l=G(k,.06,.06,40,[0x6ad0ff,0xb88aff,0xff6ad8][i%3],(i<5?-14:14),2,-11);lz.push(l)}
    const beams=[];for(let i=0;i<6;i++)beams.push(GBEAM(k,-15+i*6,18,-10,[0xb88aff,0x6ad0ff,0xfff0c8][i%3],16,1.8));
    const halo=k.M(new THREE.TorusGeometry(1.6,.05,6,48),0xb88aff,0,5,-11.6,0xb88aff);halo.rotation.x=PI/2;
    k.lamp(0,8,-9,0xd8c8ff,1.4,16);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);led.run&&led.run()}
      lz.forEach((l,i)=>{l.rotation.y=(i<5?1:-1)*(.3+Math.sin(T*.7+i)*.5);l.rotation.x=-.15+Math.sin(T*.5+i*2)*.12});beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.6+i)*.35);
      ph.forEach((p,i)=>p.position.x+=Math.sin(T*2+i)*.004);halo.position.y=5+Math.sin(T*1.5)*.3;halo.scale.setScalar(1+.1*Math.sin(T*3));edge.visible=Math.floor(T*2)%4!==0});GFIN(k)});

  /* ===================== 🌏 세계 동시 출시 · 사용자 10억 명 (5) ===================== */
  W(()=>{const k=init(GK('dev_billion',40,30,13,0x16181e,0x0c0e14,0x1e222a,'wood',{pos:[7,6.4,12],look:[3,4.6,-8]},{hemi:.6,sun:.2},0x05060a,{x:0,y:0,z:-.6,yaw:.5}));const{B,M,zb}=k;
    B(40,.3,30,0x0a0c12,0,13,0,{ns:true});
    const st={t:0};const cyc=()=>(st.t%16)/16;
    /* 세계 지도: 사용자 불빛이 번져 간다 */
    B(26,9.4,.3,0x020306,-5,6.4,zb+.2,{ns:true});
    canvasPlane(25.4,9,600,212,(c,w,h)=>{c.fillStyle='#03101e';c.fillRect(0,0,w,h);c.fillStyle='#10304a';[[60,40,130,70],[100,110,60,80],[260,30,90,60],[280,90,70,90],[340,30,170,80],[450,130,70,50]].forEach(([x,y,lw,lh])=>{c.beginPath();c.ellipse(x+lw/2,y+lh/2,lw/2,lh/2,0,0,PI*2);c.fill()});
      const p=cyc();for(let i=0;i<420;i++){const x=(i*97)%w,y=(i*61)%h;const land=[[60,40,130,70],[100,110,60,80],[260,30,90,60],[280,90,70,90],[340,30,170,80],[450,130,70,50]].some(([a,b,lw,lh])=>((x-a-lw/2)/(lw/2))**2+((y-b-lh/2)/(lh/2))**2<1);if(!land)continue;
        if((i%97)/97<Math.min(1,p*1.6)){c.fillStyle=['#4aff8a','#6ad0ff','#ffd23f'][i%3];c.fillRect(x,y,3,3)}}
      c.fillStyle='#9cf';c.font="16px 'Malgun Gothic',sans-serif";c.fillText('출시 국가 192곳 · 지원 언어 87개',12,h-12)},k.root,-5,6.4,zb+.37);const map=CPS[CPS.length-1];
    /* 큰 사용자 수 계기판 */
    B(10,5,.3,0x020306,14,7,zb+1,{ns:true});
    canvasPlane(9.6,4.6,400,190,(c,w,h)=>{const p=cyc(),done=p>.62;c.fillStyle=done?'#2a0a3a':'#050a14';c.fillRect(0,0,w,h);c.textAlign='center';
      c.fillStyle='#ffd23f';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText(done?'🎉 사용자 10억 명 돌파! 🎉':'전 세계 사용자 수',w/2,40);
      const n=done?1000000000:Math.floor(990000000+Math.pow(p/.62,3)*10000000);c.fillStyle='#fff';c.font="bold 50px 'Malgun Gothic',sans-serif";c.fillText(n.toLocaleString(),w/2,112);c.font="20px 'Malgun Gothic',sans-serif";c.fillStyle='#9cf';c.fillText('명',w/2,150)},k.root,14,7,zb+1.17);const ctr=CPS[CPS.length-1];
    /* 책상 · 팀원 (돌파 순간 환호) */
    for(let r=0;r<2;r++){B(24,.1,1.4,0x2a2e3a,-2,.8,2+r*3.4);for(let i=0;i<10;i++){G(k,.6,.36,.03,[0x4aff8a,0x6ad0ff][i%2],-12.6+i*2.3,1.15,1.5+r*3.4)}}
    const team=[];for(let r=0;r<2;r++)for(let i=0;i<10;i++)team.push({x:-12.6+i*2.3,z:3.2+r*3.4,yaw:PI,top:[0x2a2a32,0x3a4a6a,0xf4f4f6,0x5a3a6a,0x2a5a4a][(i+r)%5],bottom:0x2a2a38,ph:i*.6+r});
    const upd=PEOPLE(k,team,{anim:'still',instanced:1});const cheerL=team.map(p=>Object.assign({},p,{y:-50}));const upc=PEOPLE(k,cheerL,{anim:'cheer',instanced:1});
    /* 풍선 · 꽃가루 · 케이크 */
    const bal=[];for(let i=0;i<10;i++){const b=SPH(k,.34,[0xff5a7a,0xffd23f,0x6ad0ff,0x4aff8a,0xb88aff][i%5],-16+i*3.4,10.6,-4+(i%3)*2,0x202020);b.scale.y=1.2;bal.push(b)}
    const conf=GCONF(k,{n:160,x:0,w:30,z:0,d:18,h:12,pal:[0xffd23f,0xff5a7a,0x6ad0ff,0xffffff]});
    for(const [x,z,y,f] of[[1.6,-1.4,-.3,1],[-1.6,-1.2,.4,0]])k.npc(x,z,y,'wave',!f,32+x*3,DEV(f?3:0));
    k.lamp(0,9,-4,0xc8e0ff,1.2,30);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);ctr.run&&ctr.run();if(st.l%2===0)map.run&&map.run()}
      const done=cyc()>.62;team.forEach(p=>p.y=done?-50:0);cheerL.forEach(p=>p.y=done?0:-50);upd(T);upc(T);
      bal.forEach((b,i)=>b.position.y=(done?6+Math.sin(T+i)*.3:10.6));});GFIN(k)});
})();
