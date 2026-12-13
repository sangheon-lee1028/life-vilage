/* ===== 👑 미스코리아 5단계(글로벌 대표) 전용 장면 2개 =====
 * ms_world_assembly 세계 평화 총회 친선대사 연설 — 반원형 계단식 총회장, 각국 대표 수백 명의 기립박수,
 *                   뒤편 황금 지구 휘장 · 깃발 24개 · 양쪽 대형 화면 생중계 · 기자석 플래시 · 연단 위 한 줄기 빛
 * ms_palace_gala    로열 갈라 '올해의 세계 여성상' — 대리석 대계단을 레드카펫 따라 내려오는 주인공,
 *                   빛나는 샹들리에 3개 · 금빛 기둥 · 창밖 불꽃놀이 · 샴페인 탑 · 현악단 · 박수 치는 하객 · 장미 꽃잎
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const W=fn=>{try{fn()}catch(e){console.warn('miss-global scene',e)}};
  const DS=(geo,c,em)=>new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide}));
  const GOLD=0xd8b048;

  /* ===================== 🌍 세계 평화 총회 친선대사 연설 ===================== */
  W(()=>{const k=init(GK('ms_world_assembly',52,44,24,0x3a2a2a,0x16233e,0x2a3a5e,'wood',{pos:[11,7.4,2],look:[0,3.4,-10.5]},{hemi:.7,sun:.25},0x0a1222,{x:0,y:1.2,z:-10.2,yaw:.55}));const{B,M}=k;
    const PZ=-10,A0=-1.25,AL=2.5;
    /* 연단 단상 + 금색 테두리 + 계단 */
    B(14,1.2,7,0x24304a,0,.6,-12);B(14,.06,7,0x2a3a6e,0,1.22,-12,{ns:true});for(const s of[-1,1]){B(14.2,.1,.14,GOLD,0,1.22,-12+s*3.5,{ns:true});B(.14,.1,7.2,GOLD,s*7,1.22,-12,{ns:true})}for(let i=0;i<3;i++)B(6,.4*(i+1),.8,0x24304a,0,.2*(i+1),-8.1+(2-i)*.8);
    /* 연설대(나무 · 금 휘장) + 마이크 2 */
    B(1.3,1.15,.7,0x5a3a22,-.1,1.8,-9.2);B(1.45,.08,.85,0x3a2412,-.1,2.4,-9.2,{ns:true});
    const em=k.M(new THREE.CircleGeometry(.32,24),GOLD,-.1,1.85,-8.84,0x6a5010);
    for(const dx of[-.35,.15]){const m=B(.03,.4,.03,0x2a2a2a,-.1+dx,2.6,-9.1,{ns:true});m.rotation.x=.5}
    /* 반원형 계단식 좌석 (단 · 앞판 · 책상) + 각국 대표 */
    const dele=[];const tops=[0x1a1a24,0x2a3a5a,0x3a3a42,0xf4f4f6,0x6a2a2a,0x2a4a3a,0xd8b84a,0x8a3a6a];
    for(let r=0;r<8;r++){const R=9+r*1.9,y=r*.5;
      const top=DS(new THREE.RingGeometry(R-.95,R+.95,48,1,-PI/2+A0-.02,AL+.04),0x5a2a2a);top.rotation.x=-PI/2;top.position.set(0,y+.01,PZ);k.root.add(top);
      if(r>0){const ri=DS(new THREE.CylinderGeometry(R-.95,R-.95,.5,48,1,true,A0,AL),0x3a1e1e);ri.position.set(0,y-.25,PZ);k.root.add(ri)}
      const dk=DS(new THREE.CylinderGeometry(R-.5,R-.5,.75,48,1,true,A0,AL),0x7a5232,0x1a0a00);dk.position.set(0,y+.38,PZ);k.root.add(dk);
      const n=12+r*2;for(let i=0;i<n;i++){const a=A0+AL*(i+.5)/n;dele.push({x:Math.sin(a)*(R+.2),y,z:PZ+Math.cos(a)*(R+.2),yaw:a+PI,top:tops[(i*3+r)%8],bottom:0x1a1a22,ph:i*.4+r})}}
    PEOPLE(k,dele,{anim:'cheer'});
    /* 바깥 벽: 각국 대표석 뒤 큰 기둥 띠 */
    for(let i=0;i<14;i++){const a=A0+AL*i/13,R=26;const c=B(.8,12,.8,0x22304e,Math.sin(a)*R,6,PZ+Math.cos(a)*R,{ns:true});c.rotation.y=a}
    /* 뒤편 황금 지구 휘장 (월계관) */
    canvasPlane(9,9,360,360,(c,w,h)=>{const cx=w/2,cy=h/2;c.strokeStyle='#e8c860';c.fillStyle='#e8c860';c.lineWidth=6;
      c.beginPath();c.arc(cx,cy,110,0,PI*2);c.stroke();c.beginPath();c.ellipse(cx,cy,55,110,0,0,PI*2);c.stroke();c.beginPath();c.moveTo(cx,cy-110);c.lineTo(cx,cy+110);c.stroke();
      for(const t of[-60,0,60]){c.beginPath();c.moveTo(cx-Math.sqrt(110*110-t*t),cy+t);c.lineTo(cx+Math.sqrt(110*110-t*t),cy+t);c.stroke()}
      for(const s of[-1,1])for(let i=0;i<11;i++){const a=PI/2+s*(.5+i*.2),r=140;c.save();c.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.rotate(a+s*.8);c.beginPath();c.ellipse(0,0,8,20,0,0,PI*2);c.fill();c.restore()}},k.root,0,10.4,k.zb+.1);
    k.sign('세계 평화 총회 · 글로벌 친선대사 특별 연설',0,4.4,k.zb+.12,16,1.1,'#e8c860','#0e1830',48);
    /* 각국 깃발 24개 (무늬는 모두 지어낸 것) */
    const pats=[['#c8283a','#ffffff','#1a3a8a'],['#2a8a4a','#ffffff','#e8a020'],['#1a3a8a','#ffd23f','#1a3a8a'],['#e8a020','#2a2a2a','#c8283a'],['#ffffff','#c8283a','#ffffff'],['#3a6ae8','#ffffff','#3a6ae8'],['#2a2a2a','#c8283a','#ffd23f'],['#6a2a8a','#ffffff','#2a8a4a']];
    const flags=[];for(let i=0;i<24;i++){const x=-19+i*(38/23),z=k.zb+1.4+Math.abs(x)*.12;B(.08,6,.08,0xd8d8e0,x,3,z,{ns:true});B(.12,.14,.12,GOLD,x+0,6.06,z,{ns:true});
      const p=pats[i%8],vert=i%3===0;const f=canvasPlane(1.5,1,90,60,(c,w,h)=>{p.forEach((col,j)=>{c.fillStyle=col;if(vert)c.fillRect(j*w/3,0,w/3+1,h);else c.fillRect(0,j*h/3,w,h/3+1)});if(i%4===1){c.fillStyle='#ffd23f';c.beginPath();c.arc(w/2,h/2,10,0,PI*2);c.fill()}},k.root,x+.8,5.3,z);flags.push(f)}
    /* 양쪽 대형 화면: 친선대사 생중계 */
    const st={t:0};const scr=[];for(const s of[-1,1]){B(9.4,5.6,.3,0x0a0a10,s*15,8,-13,{ns:true}).rotation.y=-s*.5;
      const m=canvasPlane(9,5.2,360,208,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2a5a');g.addColorStop(1,'#0a1020');c.fillStyle=g;c.fillRect(0,0,w,h);
        c.fillStyle='#ffd8c0';c.beginPath();c.arc(w/2,92,34,0,PI*2);c.fill();c.fillStyle='#2a1a14';c.beginPath();c.arc(w/2,80,38,PI,0);c.fill();c.fillStyle='#e84a7a';c.fillRect(w/2-50,126,100,60);
        c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w/2-24,52);c.lineTo(w/2-14,36);c.lineTo(w/2,48);c.lineTo(w/2+14,36);c.lineTo(w/2+24,52);c.fill();
        c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('글로벌 친선대사',14,34);c.font="16px 'Malgun Gothic',sans-serif";c.fillText('전 세계 190개국 생중계',14,58);
        if(Math.floor(st.t*2)%2===0){c.fillStyle='#e8283a';c.beginPath();c.arc(w-70,26,8,0,PI*2);c.fill()}c.fillStyle='#fff';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('LIVE',w-58,33)},k.root,s*15,8,-12.8,-s*.5);scr.push(CPS[CPS.length-1])}
    /* 기자석 + 플래시 */
    const press=[];for(let i=0;i<12;i++)press.push({x:-6+i*1.1,z:-5.4+(i%2)*.8,yaw:PI,top:[0x2a2a32,0x4a4a52,0x1a2a3a][i%3],bottom:0x1a1a22,cap:i%4===0?0x14141a:null});PEOPLE(k,press,{anim:'still'});
    const fl=press.map(p=>{const g=G(k,.35,.35,.05,0xffffff,p.x,2.1,p.z-.3);g.visible=false;return g});
    /* 천장 빛 고리 · 연단 위 한 줄기 빛 · 무대 조명 */
    const ring=[];for(let i=0;i<40;i++){const a=i/40*PI*2;ring.push(G(k,.4,.12,.4,0xfff0c8,Math.cos(a)*14,21,PZ+6+Math.sin(a)*14))}
    const sb=GBEAM(k,0,9,-10.2,0xfff4d8,15,2);sb.material.opacity=.2;k.lamp(0,8,-8,0xfff0d8,1.6,16);k.lamp(0,14,6,0xc8d8ff,.8,40);
    k.npc(-4.6,-12.4,.3,'idle',true,52,GKOUT(0x14141a,0x14141a,{tie:0x8a1a2a,jacket:0x14141a}));k.npc(4.6,-12.4,-.3,'idle',false,46,GKOUT(0x2a3a5a,0x2a3a5a,{jacket:0x2a3a5a,skirt:true}));
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);scr.forEach(s=>s.run&&s.run())}
      fl.forEach((g,i)=>g.visible=Math.sin(T*7.3+i*12.9)>.93);flags.forEach((f,i)=>{f.rotation.y=Math.sin(T*1.6+i*.6)*.18});
      ring.forEach((g,i)=>g.material.color.setHSL(.12,.6,.6+.25*Math.sin(T*1.5+i*.4)));sb.material.opacity=.17+.05*Math.sin(T*2)});GFIN(k)});

  /* ===================== ✨ 로열 갈라 · 올해의 세계 여성상 ===================== */
  W(()=>{const k=init(GK('ms_palace_gala',44,40,26,0xf0e6d6,0xf2e8d2,0xd8b048,'tile',{pos:[6.4,8.2,12],look:[0,5.4,-8]},{hemi:.85,sun:.35},0x1a1008,{x:0,y:2.8,z:-7.2,yaw:.4}));const{B,M}=k;const zb=k.zb;
    /* 바닥 대리석 무늬 · 중앙 레드카펫 */
    for(let i=0;i<10;i++)for(let j=0;j<9;j++)if((i+j)%2===0)B(4,.02,4,0xd8ccb8,-18+i*4,.012,-16+j*4,{ns:true});
    B(3.4,.03,20,0xa8142a,0,.03,8,{ns:true});for(const s of[-1,1])B(.12,.035,20,GOLD,s*1.76,.035,8,{ns:true});
    /* 대리석 대계단 16칸 + 레드카펫 + 금빛 난간 */
    const N=16;for(let i=0;i<N;i++){const h=(i+1)*.4,z=-2.4-i*.8;B(10,h,.8,0xf4eee4,0,h/2,z);B(10.04,.06,.82,0xe0d4c0,0,h-.03,z,{ns:true});B(3.4,.03,.82,0xa8142a,0,h+.02,z,{ns:true});B(3.4,.4,.03,0x8a1022,0,h-.2,z+.41,{ns:true})}
    B(34,6.4,6,0xf4eee4,0,3.2,-17.6);B(3.4,.03,6,0xa8142a,0,6.42,-17.6,{ns:true});
    for(const s of[-1,1]){for(let i=0;i<N;i+=2){const h=(i+1)*.4;k.M(new THREE.CylinderGeometry(.08,.1,1,8),0xf8f4ec,s*4.8,h+.5,-2.4-i*.8)}
      const rl=B(.18,.16,13.4,GOLD,s*4.8,4.2,-8.4,{ns:true});rl.rotation.x=.4636;
      for(let i=0;i<9;i++)k.M(new THREE.CylinderGeometry(.08,.1,1,8),0xf8f4ec,s*(5.4+i*1.4),6.9,-14.8);B(13,.16,.18,GOLD,s*11.2,7.45,-14.8,{ns:true})}
    /* 계단참 위: 아치 문 + 금빛 현수막 */
    B(6,8,.4,0x3a1a10,0,10.4,zb+.3);const door=G(k,5.2,7.4,.1,0xffe0a0,0,10.1,zb+.55);k.M(new THREE.TorusGeometry(3,.3,8,24,PI),GOLD,0,14.1,zb+.6,0x4a3008);
    k.sign('로열 갈라 · 올해의 세계 여성상',0,14.6,zb+.8,11,1.1,'#f8e0a0','#3a1a10',56);
    /* 뒤 벽 아치 창: 창밖 불꽃놀이 */
    const st={t:0};const wins=[];for(const x of[-13,-7.6,7.6,13]){B(4.4,10.4,.3,GOLD,x,13,zb+.2,{ns:true});
      canvasPlane(4,10,120,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a0a2a');g.addColorStop(1,'#2a1a4a');c.fillStyle=g;c.fillRect(0,0,w,h);
        for(let b=0;b<3;b++){const ph=(st.t*.35+b*.33+x*.07)%1,cx=20+((b*53+Math.floor(st.t*.35+b*.33+x)*37)%80),cy=50+b*60,r=ph*44;c.globalAlpha=1-ph;c.strokeStyle=['#ffd23f','#ff6a9a','#8ad8ff'][b];c.lineWidth=3;
          for(let s=0;s<14;s++){const a=s/14*PI*2;c.beginPath();c.moveTo(cx+Math.cos(a)*r*.5,cy+Math.sin(a)*r*.5);c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.stroke()}}
        c.globalAlpha=1;c.fillStyle='#d8b048';c.fillRect(w/2-2,0,4,h);c.fillRect(0,h*.45,w,4)},k.root,x,13,zb+.4);wins.push(CPS[CPS.length-1])}
    /* 금빛 기둥 */
    for(const z of[-12,-4])for(const s of[-1,1]){const x=s*15;k.M(new THREE.CylinderGeometry(.75,.75,22,16),0xf6f0e4,x,11,z);B(2,.6,2,GOLD,x,22.2,z);B(2,.6,2,GOLD,x,.3,z)}
    /* 샹들리에 3개 (크리스털 수백 개, 천천히 돈다) */
    const chs=[];[[0,13.6,-6,1.2],[-8,12.6,0,.9],[8,12.6,0,.9]].forEach(([x,y,z,s])=>{const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);k.root.add(g);
      const rt=new THREE.Mesh(new THREE.TorusGeometry(2.2,.12,8,40),new THREE.MeshLambertMaterial({color:GOLD,emissive:0x4a3008}));rt.rotation.x=PI/2;g.add(rt);
      const rt2=rt.clone();rt2.scale.setScalar(.6);rt2.position.y=-1.4;g.add(rt2);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,5,6),new THREE.MeshBasicMaterial({color:GOLD}));ch.position.y=2.5;g.add(ch);
      const cnt=96,im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.13),new THREE.MeshBasicMaterial({color:0xffffff}),cnt);im.frustumCulled=false;const d=new THREE.Object3D(),col=new THREE.Color();
      for(let i=0;i<cnt;i++){const tier=i%4,a=i/cnt*PI*2*4,r=[2.2,1.75,1.3,.8][tier];d.position.set(Math.cos(a)*r,-.4-tier*.6-((i>>2)%3)*.25,Math.sin(a)*r);d.scale.set(1,1.8,1);d.updateMatrix();im.setMatrixAt(i,d.matrix);col.setHex([0xfff6d8,0xffffff,0xfff0b8][i%3]);im.setColorAt(i,col)}
      g.add(im);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10),new THREE.MeshBasicMaterial({color:0xfff0c0}));bulb.position.y=-2.4;g.add(bulb);chs.push({g,im})});
    k.lamp(0,15,-4,0xffe8c0,1.4,36);k.lamp(0,9,-7,0xfff4e0,1.2,12);
    const sb=GBEAM(k,0,9.4,-7.2,0xfff4d8,13,1.7);
    /* 샴페인 탑 */
    B(3,1,3,0xf8f4ec,-7.6,.5,-3.6);for(let t=0;t<5;t++){const n=5-t;for(let i=0;i<n;i++)for(let j=0;j<n;j++)k.M(new THREE.CylinderGeometry(.16,.07,.3,10),0xffe8a0,-7.6+(i-(n-1)/2)*.36,1.15+t*.3,-3.6+(j-(n-1)/2)*.36,0x6a4a10,.85)}
    const bub=[];for(let i=0;i<10;i++)bub.push(G(k,.04,.04,.04,0xfff8d0,-7.6,1,-3.6));
    /* 현악단 4명 + 보면대 */
    for(let i=0;i<4;i++){const x=7+i*1.3,z=-3.4+(i%2)*.8;k.npc(x,z,-.5,'idle',i%2===0,40+i*4,GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0xf4f4f4,skirt:i%2===1}));
      const vi=B(.36,1,.16,0x7a3a12,x+.3,.9,z+.3);vi.rotation.z=.3;B(.04,1,.04,0x2a2a2a,x-.1,.5,z+.7,{ns:true});B(.5,.36,.04,0x2a2a2a,x-.1,1.1,z+.7,{ns:true})}
    /* 경호원 2명 · 하객 (박수) */
    for(const s of[-1,1])k.npc(s*2.8,-.8,s*-.3+PI*0,'idle',true,38,GKOUT(0x0a0a0e,0x0a0a0e,{jacket:0x0a0a0e,tie:0x0a0a0e}));
    const guests=[];const gp=[0x14141a,0xa8142a,0x1a2a6a,0xe8c860,0x14141a,0x5a1a6a,0xf4f4f6,0x0a4a3a];
    for(let r=0;r<6;r++)for(let c=0;c<9;c++)for(const s of[-1,1]){const x=s*(2.6+c*1.3),z=1+r*1.8+(c%2)*.4;guests.push({x,z,yaw:PI+s*-.35,top:gp[(c*3+r+(s>0?1:0))%8],bottom:0x14141a,ph:c*.5+r})}
    PEOPLE(k,guests,{anim:'cheer'});
    const flash=[];for(let i=0;i<16;i++){const p=guests[(i*13)%guests.length];const g=G(k,.3,.3,.05,0xffffff,p.x,2.1,p.z-.4);g.visible=false;flash.push(g)}
    GCONF(k,{n:180,x:0,w:30,z:0,d:26,h:20,pal:[0xc8102a,0xff5a7a,0xffffff,0xffd8e0]});
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*6)!==st.l){st.l=Math.floor(T*6);wins.forEach(w=>w.run&&w.run())}
      chs.forEach((o,i)=>{o.g.rotation.y=T*.08*(i%2?-1:1)});flash.forEach((g,i)=>g.visible=Math.sin(T*6.1+i*7.7)>.94);
      door.material.color.setHSL(.11,.8,.72+.06*Math.sin(T*1.2));sb.material.opacity=.13+.05*Math.sin(T*1.8);
      bub.forEach((b,i)=>{const p=(T*.4+i/10)%1;b.position.set(-7.6+Math.sin(i*3)*.5,1.2+p*1.6,-3.6+Math.cos(i*5)*.5);b.visible=p<.9})});GFIN(k)});
})();
