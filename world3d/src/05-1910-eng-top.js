/* ===== ⚙️ 엔지니어 4·5단계 웅장한 장면 3개 =====
 * eng_rocket    (4·5) 로켓 엔진 연소 시험 — 노을 진 해안 시험대, 아래로 뿜는 불기둥과 충격파 고리, 사방으로 퍼지는 수증기 구름, 관측대의 연구진
 * eng_hyperloop (5)   초고속 자기부상 열차 첫 시운전 — 기둥 위 투명 튜브를 빛의 꼬리를 끌며 지나가는 캡슐, 역 플랫폼의 환호, 시속 1,200km
 * eng_fusion    (5)   핵융합 발전소 첫 점화 — 거대한 도넛 모양 장치 안에서 빛나는 플라스마 고리, 자석 코일, 통로 위의 연구진, '1억 ℃'
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('eng-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*5,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*5,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const COAT=(i,f)=>GKOUT(0xf4f4f6,0x2a2a38,{jacket:0xf4f4f6,skirt:!!f,tie:f?null:[0x1a3a8a,0x8a1a2a][i%2]});

  /* ===================== 🚀 로켓 엔진 연소 시험 (4·5) ===================== */
  W(()=>{const k=init(GK('eng_rocket',60,50,30,0x8a7a6a,0x2a2a48,0x6a5a4a,'concrete',{pos:[20,7,24],look:[-4,8,-6]},{hemi:.85,sun:.6},0x2a2a48,{x:7,y:1.2,z:9,yaw:-2.3}));const{B,M}=k;
    OPEN(k,['#1a1a4a','#6a4a8a','#e8806a','#ffc890']);
    /* 바다 + 수평선 */
    const sea=k.M(new THREE.PlaneGeometry(240,80),0x3a4a7a,0,-.2,-70,0x101830);sea.rotation.x=-PI/2;
    /* 시험대 탑 (철골) + 엔진 + 불꽃 도랑 */
    const X=-8,Z=-10;for(const [dx,dz] of[[-3,-3],[3,-3],[-3,3],[3,3]])B(.8,22,.8,0x5a5a62,X+dx,11,Z+dz);for(let y=4;y<22;y+=3.6){B(7,.4,.4,0x6a6a72,X,y,Z-3,{ns:true});B(7,.4,.4,0x6a6a72,X,y,Z+3,{ns:true});B(.4,.4,7,0x6a6a72,X-3,y,Z,{ns:true});B(.4,.4,7,0x6a6a72,X+3,y,Z,{ns:true})}
    B(9,1,9,0x7a7a82,X,10.5,Z);k.M(new THREE.CylinderGeometry(1.8,1.8,5,20),0xe8e8ec,X,13.5,Z);const noz=k.M(new THREE.CylinderGeometry(.9,2.2,3,24,1,true),0x3a3a42,X,8.5,Z);
    B(12,2,7,0x4a4a52,X,1,Z);B(10,.3,5,0x1a1a1a,X,2.1,Z,{ns:true});
    /* 불기둥 (겹친 원뿔 + 충격파 고리) */
    const fl=[[2,10,0xff6a1a,0xff4a0a],[1.5,9,0xffb42a,0xff8a1a],[1,8,0xfff0a0,0xffd06a],[.6,7,0x8ad8ff,0x6ab8ff]].map(([r,h,c,e])=>{const m=k.M(new THREE.ConeGeometry(r,h,20,1,true),c,X,7-h/2,Z,e,.75);m.rotation.x=PI;return m});
    const diam=[];for(let i=0;i<4;i++){const t=k.M(new THREE.TorusGeometry(.7-i*.08,.12,6,20),0xfff4c0,X,6-i*1.3,Z,0xfff0a0);t.rotation.x=PI/2;diam.push(t)}
    const fireL=new THREE.PointLight(0xff8a3a,3,60);fireL.position.set(X,3,Z);k.root.add(fireL);
    /* 사방으로 퍼지는 수증기 구름 */
    const cl=[];for(let i=0;i<26;i++){const a=i/26*PI*2;cl.push({m:SPH(k,1.6,0xf4ece4,X,1.5,Z,0x4a3a30,.6),a,ph:(i*.37)%1})}
    /* 관측대 + 연구진 + 계기판 */
    B(10,1.2,5,0x9a9aa2,8,.6,10);B(10,1.4,.2,0x6a8aa8,8,1.9,7.6,{ns:true});
    const crew=[];for(let i=0;i<7;i++)crew.push({x:4+i*1.2,y:1.2,z:9.6+(i%2)*1.2,yaw:-2.2,top:0xf4f4f6,bottom:0x2a2a38,ph:i});PEOPLE(k,crew,{anim:'still'});
    const st={t:0};canvasPlane(6,2,360,120,(c,w,h)=>{c.fillStyle='#0a0e1a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('엔진 연소 시험 · 추력',14,30);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText(Math.floor(980+Math.abs(Math.sin(st.t*.8))*40)+' 톤',14,80);
      c.fillStyle='#4aff8a';c.font="18px 'Malgun Gothic',sans-serif";c.fillText('연소 '+Math.floor(st.t%120)+'초 / 120초 · 정상',14,108)},k.root,12.6,3.6,10.2,-PI/3);const gauge=CPS[CPS.length-1];
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);gauge.run&&gauge.run()}
      fl.forEach((f,i)=>{f.scale.set(1+.08*Math.sin(T*30+i),1+.12*Math.sin(T*17+i*2),1+.08*Math.sin(T*25+i))});diam.forEach((d,i)=>d.scale.setScalar(1+.25*Math.sin(T*40+i*2)));fireL.intensity=2.6+.8*Math.sin(T*23);
      cl.forEach(o=>{const q=(T*.12+o.ph)%1;const r=3+q*22;o.m.position.set(X+Math.cos(o.a)*r,1.5+q*q*9,Z+Math.sin(o.a)*r*.8);o.m.scale.setScalar(1+q*2.6);o.m.material.opacity=.55*(1-q)})});GFIN(k)});

  /* ===================== 🚄 초고속 자기부상 열차 첫 시운전 (5) ===================== */
  W(()=>{const k=init(GK('eng_hyperloop',70,44,24,0x7aa85a,0x9ac8f0,0x5a7a4a,'grass',{pos:[13,13,20],look:[-3,5.4,-4]},{hemi:1,sun:.9},0x9ac8f0,{x:2,y:2,z:3.2,yaw:-.6}));const{B,M}=k;
    OPEN(k,['#3a7ae0','#8ac0f4','#e8f4f8']);
    /* 먼 산 · 호수 */
    [[-30,-40,14],[-6,-46,18],[22,-42,13],[44,-38,10]].forEach(([x,z,h])=>k.M(new THREE.ConeGeometry(h*1.4,h,8),0x6a8aa8,x,h/2-1,z,0x1a2a3a));
    const lake=k.M(new THREE.CircleGeometry(12,32),0x4a8ad8,18,.03,-18,0x0a2a4a);lake.rotation.x=-PI/2;lake.scale.y=.5;
    /* 기둥 위 투명 튜브 + 빛 고리 */
    const TY=6,TZ=-4;for(let i=0;i<14;i++){const x=-60+i*9.4;B(1.2,TY-1,1.2,0xe8e8ec,x,(TY-1)/2,TZ);B(3,.4,1.6,0xd8d8e0,x,TY-1,TZ)}
    const tube=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,130,24,1,true),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.28,side:THREE.DoubleSide}));tube.rotation.z=PI/2;tube.position.set(0,TY+.4,TZ);k.root.add(tube);
    const rings=[];for(let i=0;i<40;i++){const r=k.M(new THREE.TorusGeometry(1.45,.06,6,24),0x6ad0ff,-62+i*3.2,TY+.4,TZ,0x2a8aaa);r.rotation.y=PI/2;rings.push(r)}
    /* 캡슐 + 빛 꼬리 */
    const pod=new THREE.Group();k.root.add(pod);const pmat=new THREE.MeshLambertMaterial({color:0xf4f4f8,emissive:0x202028});const pb=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,5,16),pmat);pb.rotation.z=PI/2;pod.add(pb);for(const s of[-1,1]){const n=new THREE.Mesh(new THREE.SphereGeometry(.9,16,10),pmat);n.position.x=s*2.5;n.scale.x=s>0?1.8:1;pod.add(n)}
    const stripe=new THREE.Mesh(new THREE.BoxGeometry(6,.18,1.86),new THREE.MeshBasicMaterial({color:0x4ad8ff}));pod.add(stripe);
    const trail=[];for(let i=0;i<20;i++){const t=G(k,1.2,.5,.5,[0x4ad8ff,0xffffff][i%2],0,TY+.4,TZ);trail.push(t)}
    /* 역 플랫폼 + 지붕 + 환호하는 사람들 + 테이프 커팅 */
    B(26,2,8,0xd8d8e0,0,1,2.6);B(26,.3,9,0xf4f4f6,0,8.6,1.6);for(const x of[-12,-4,4,12])B(.3,6.6,.3,0xb8b8c0,x,5.3,5.6);
    k.sign('세계 최초 초고속 자기부상 열차 · 첫 시운전',0,9.6,6.1,16,1,'#fff','#1a3a8a',40);
    const ppl=[];for(let r=0;r<3;r++)for(let c=0;c<16;c++){const x=-11+c*1.45,z=4.6+r*1.1;if(Math.abs(x-2)<1.2&&r===0)continue;ppl.push({x,y:2,z,yaw:PI-.4,top:[0xff5a7a,0x6ad0ff,0xffd23f,0xf4f4f6,0x3a4a6a][(c+r)%5],bottom:0x2a2a38,ph:c+r})}
    PEOPLE(k,ppl,{anim:'cheer'});B(6,.04,.04,0xe8283a,-3,3.1,2.6,{ns:true});
    const st={t:0};canvasPlane(6,2,300,100,(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);c.fillStyle='#4ad8ff';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('현재 속도',w/2,30);c.fillStyle='#fff';c.font="bold 44px 'Malgun Gothic',sans-serif";c.fillText(Math.min(1200,Math.floor((st.t*300)%1500))+' km/h',w/2,80)},k.root,-9,4.4,6.2);const sp=CPS[CPS.length-1];
    GCONF(k,{n:120,x:0,w:24,z:4,d:6,h:9,pal:[0xffd23f,0xff5a7a,0x6ad0ff,0xffffff]});
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);sp.run&&sp.run()}
      const q=(T*.22)%1,x=-90+q*180;pod.position.set(x,TY+.4,TZ);trail.forEach((t,i)=>{t.position.x=x-3.6-i*1.3;t.scale.set(1,1-i/22,1-i/22);t.visible=x-3.6-i*1.3>-62});
      rings.forEach(r=>{const d=Math.abs(r.position.x-x);r.scale.setScalar(d<6?1.25:1)})});GFIN(k)});

  /* ===================== ☀️ 핵융합 발전소 첫 점화 (5) ===================== */
  W(()=>{const k=init(GK('eng_fusion',52,44,26,0x2a2e36,0x14161e,0x3a3e48,'concrete',{pos:[14,9,15],look:[-1,6,-5]},{hemi:.6,sun:.2},0x05060a,{x:4,y:4.4,z:3.6,yaw:-2.5}));const{B,M,zb}=k;
    B(52,.3,44,0x0c0e14,0,26,0,{ns:true});for(let i=0;i<8;i++)G(k,46,.05,.2,0xfff0d8,0,25.8,-18+i*5);
    /* 거대한 도넛 장치 + 자석 코일 18개 */
    const C={x:-3,y:7,z:-6};const tor=k.M(new THREE.TorusGeometry(7,2.6,24,64),0x8a8e98,C.x,C.y,C.z,0x14161e);tor.rotation.x=PI/2;
    for(let i=0;i<18;i++){const a=i/18*PI*2;const c=new THREE.Mesh(new THREE.TorusGeometry(3.2,.45,8,20),new THREE.MeshLambertMaterial({color:0xd8a040,emissive:0x2a1a04}));c.position.set(C.x+Math.cos(a)*7,C.y,C.z+Math.sin(a)*7);c.rotation.y=-a;k.root.add(c)}
    const cs=k.M(new THREE.CylinderGeometry(2.4,2.4,10,24),0x5a5e68,C.x,C.y,C.z);
    /* 플라스마 고리 (보라·분홍 빛이 숨쉬듯 도는) — 도넛 위쪽 창으로 보인다 */
    const pl=[];for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(7,.6-i*.15,12,80),new THREE.MeshBasicMaterial({color:[0xff6ad8,0xb88aff,0xffffff][i],transparent:true,opacity:[.55,.7,.9][i]}));t.rotation.x=PI/2;t.position.set(C.x,C.y+2.7,C.z);k.root.add(t);pl.push(t)}
    const pLight=new THREE.PointLight(0xff8ae8,2.4,40);pLight.position.set(C.x,C.y+4,C.z);k.root.add(pLight);
    const sparks=[];for(let i=0;i<40;i++)sparks.push({m:G(k,.12,.12,.12,[0xff6ad8,0xffffff,0xb88aff][i%3],0,0,0),ph:i/40,r:6.4+(i%5)*.3});
    /* 관 · 통로(높이 4.4) · 연구진 */
    for(let i=0;i<6;i++){const p=k.M(new THREE.CylinderGeometry(.35,.35,14,12),0xb8bcc4,-16+i*.9,7,zb+2);}
    B(14,.2,2.4,0x4a4e58,6,4.3,3.6);for(const s of[-1,1])B(14,.06,.06,0xffd23f,6,5.3,3.6+s*1.1,{ns:true});for(let i=0;i<5;i++)B(.3,4.3,.3,0x4a4e58,0+i*3,2.15,3.6);
    const sci=[];for(let i=0;i<10;i++)sci.push({x:-12+i*1.6,z:8+(i%2)*1.2,yaw:PI-.3,top:0xf4f4f6,bottom:0x2a2a38,ph:i});PEOPLE(k,sci,{anim:'cheer'});
    addNpc(k.o,7,3.4,-2.3,{job:'엔지니어',pose:'readst',y:4.4,age:50,male:false,outfit:COAT(0,true)});addNpc(k.o,9,3.8,-2.4,{job:'엔지니어',pose:'idle',y:4.4,age:58,male:true,outfit:COAT(1)});
    /* 큰 화면: 플라스마 온도 */
    const st={t:0};B(14,5,.3,0x020306,6,13,zb+.2,{ns:true});
    canvasPlane(13.6,4.6,500,170,(c,w,h)=>{c.fillStyle='#0a0414';c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle='#ff8ae8';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('핵융합 첫 점화 성공 · 플라스마 온도',w/2,34);
      c.fillStyle='#fff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.fillText((10000+Math.floor(Math.abs(Math.sin(st.t*.3))*200)).toLocaleString()+'만 ℃',w/2,104);c.fillStyle='#4aff8a';c.font="20px 'Malgun Gothic',sans-serif";c.fillText('연속 운전 '+Math.floor(st.t%300)+'초 · 출력 안정',w/2,146)},k.root,6,13,zb+.37);const scr=CPS[CPS.length-1];
    k.sign('인공 태양 「한빛」 핵융합 발전소',6,16.4,zb+.3,14,1,'#ffd23f','#05060a',44);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);scr.run&&scr.run()}
      pl.forEach((p,i)=>{p.rotation.z=T*(1+i*.6);p.scale.setScalar(1+.03*Math.sin(T*6+i));p.material.opacity=[.45,.6,.8][i]+.15*Math.sin(T*4+i)});pLight.intensity=2.2+.8*Math.sin(T*5);
      sparks.forEach(o=>{const a=T*(1.6+o.ph)+o.ph*20;o.m.position.set(C.x+Math.cos(a)*o.r,C.y+2.7+Math.sin(a*3)*.4,C.z+Math.sin(a)*o.r)})});GFIN(k)});
})();
