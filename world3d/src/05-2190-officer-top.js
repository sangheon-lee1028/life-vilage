/* ===== ⭐ 장교(장군 · 국방부 장관) 4·5단계 장면 3개 =====
 * off_carrier (4·5) 항공모함 갑판 사열 — 끝없는 바다 위 거대한 갑판, 줄지은 전투기, 증기를 뿜으며 이륙하는 한 대, 색색 조끼 갑판병, 호위함 대열
 * off_parade  (5)   국군의 날 시가행진 — 대로를 가득 메운 전차 · 미사일 차량 · 행진 부대, 빌딩 숲의 시민 10만, 색 연기 축하 비행, 꽃가루
 * off_bunker  (5)   지하 전략 지휘통제실 — 거대한 곡면 상황판, 붉은 경보등, 날아오는 궤적을 요격하는 선, 줄지은 콘솔의 참모들, 가운데 선 장관
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('officer-top scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const DRESS=()=>GKOUT(0xf4f4f6,0x2a3a2a,{jacket:0x2a3a2a,tie:0x14141a,cap:0x2a3a2a,shoe:0x0a0a0a});
  /* 전투기 (몸통 · 날개 · 꼬리 · 조종석) */
  const JET=(k,col)=>{const g=new THREE.Group();k.root.add(g);const JB=Bx(g);JB(5,.6,.8,col||0x8a909a,0,0,0);JB(2.4,.12,5,col||0x8a909a,-.4,0,0);JB(1,.1,2,col||0x8a909a,-2.2,0,0);JB(.8,1.2,.1,col||0x8a909a,-2.2,.6,.6);JB(.8,1.2,.1,col||0x8a909a,-2.2,.6,-.6);JB(1.2,.4,.5,0x2a3a5a,1.4,.4,0);const n=new THREE.Mesh(new THREE.ConeGeometry(.4,1.2,8),new THREE.MeshLambertMaterial({color:col||0x8a909a}));n.rotation.z=-PI/2;n.position.x=3.1;g.add(n);return g};

  /* ===================== ⚓ 항공모함 갑판 사열 (4·5) ===================== */
  W(()=>{const k=init(GK('off_carrier',90,60,30,0x4a4e56,0x8ac0e8,0x3a3e46,'concrete',{pos:[-6,12,30],look:[2,1,-4]},{hemi:1,sun:.9},0x8ac0e8,{x:4,y:.6,z:2,yaw:-1.8}));const{B,M}=k;
    OPEN(k,['#2a6ad8','#7ab4f0','#d8ecf8']);if(k.root.children[0])k.root.children[0].visible=false;
    const sea=k.M(new THREE.PlaneGeometry(500,400),0x1a5a9a,0,-6,-60,0x0a2a4a);sea.rotation.x=-PI/2;const gl=[];for(let i=0;i<60;i++)gl.push(G(k,1.4,.03,.2,0xe8f4ff,-100+(i*37)%200,-5.9,-150+(i*23)%200));
    /* 갑판 (회색 · 노란 선 · 비스듬한 활주로) + 함교 섬 */
    B(80,6,22,0x4a4e56,0,-3,-2);B(80,.04,.3,0xf4d23a,0,.02,-2,{ns:true});const ang=B(60,.04,.3,0xf4f4f0,-6,.03,-6,{ns:true});ang.rotation.y=.14;for(let i=0;i<20;i++)B(1.4,.04,.2,0xf4f4f0,-36+i*4,.03,-2,{ns:true});
    B(8,10,5,0x5a5e66,20,5,6);B(9,1,6,0x4a4e56,20,10.4,6);B(.4,6,.4,0x6a6e76,20,13.6,6);const radar=B(3,.2,.6,0x8a8e96,20,15,6);k.sign('17',22,4,3.4,3,2,'#f4f4f0','#5a5e66',90);
    /* 줄지은 전투기 8대 · 이륙하는 1대 (캐터펄트 증기 · 불꽃) */
    for(let i=0;i<8;i++){const j=JET(k);j.position.set(-30+i*5,.5,6+(i%2)*.6);j.rotation.y=-PI/2+.3}
    const launch=JET(k,0x6a707a);const steam=[];for(let i=0;i<14;i++)steam.push({m:SPH(k,1,0xffffff,0,0,0,0x606060,.5),ph:i/14});const ab=new THREE.Mesh(new THREE.ConeGeometry(.4,2,10),new THREE.MeshBasicMaterial({color:0xff8a2a}));ab.rotation.z=PI/2;launch.add(ab);ab.position.x=-3.4;
    /* 색색 조끼 갑판병 · 사열 대형 · 지휘부 */
    const crew=[];const cc=[0xf4d23a,0xc8283a,0x3a6ae8,0x3aa86a,0x8a3a8a,0xf4f4f0];for(let i=0;i<24;i++)crew.push({x:-28+(i%12)*4.4,z:-9+Math.floor(i/12)*1.4,yaw:PI*.5,top:cc[i%6],bottom:0x3a3a42,cap:cc[i%6],ph:i});PEOPLE(k,crew,{anim:'still'});
    const form=[];for(let r=0;r<4;r++)for(let c=0;c<16;c++)form.push({x:-8+c*1.2,z:-1+r*1.2,yaw:PI*.5+PI,top:0xf4f4f6,bottom:0x1a2a4a,cap:0xf4f4f6,ph:0});PEOPLE(k,form,{anim:'still'});
    for(const [x,z] of[[5.4,3],[5.4,1]])k.npc(x,z,-PI/2,'idle',true,50,DRESS());
    /* 호위함 대열 · 헬기 · 갈매기 */
    const esc=[];for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(-60+i*40,-5,-60-(i%2)*20);k.root.add(g);Bx(g)(24,3,4,0x6a6e76,0,0,0);Bx(g)(6,5,3,0x7a7e86,2,3.5,0);Bx(g)(1,4,1,0x7a7e86,2,7,0);esc.push(g)}
    const heli=new THREE.Group();k.root.add(heli);Bx(heli)(3.2,1.2,1.4,0x5a6a4a,0,0,0);Bx(heli)(3,.3,.3,0x5a6a4a,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);Bx(rot)(7,.05,.25,0x2a2a2a,0,0,0);Bx(rot)(.25,.05,7,0x2a2a2a,0,0,0);
    k.flag(36,-10,'#fff','#c83a3a',8);k.sign('연합 함대 사열 · 국방부 장관 승함',0,18,-20,18,1.4,'#fff','#1a3a6a',52);
    k.ticks.push(T=>{const q=(T*.1)%1,x=-34+Math.pow(q,1.8)*120;launch.position.set(x,.5+(x>30?(x-30)*.15:0),-6+(x+34)*.14*.14*7);launch.rotation.y=.14;launch.rotation.z=x>30?.15:0;ab.scale.setScalar(.8+.4*Math.abs(Math.sin(T*20)));
      steam.forEach(o=>{const p=(T*.5+o.ph)%1;o.m.position.set(-34+p*6,.5+p*2,-6.6+p*.8);o.m.scale.setScalar(1+p*2);o.m.material.opacity=.5*(1-p)});radar.rotation.y=T;
      const a=T*.15;heli.position.set(Math.cos(a)*40,16,-10+Math.sin(a)*20);heli.rotation.y=-a;rot.rotation.y=T*20;esc.forEach((e,i)=>e.position.y=-5+Math.sin(T*.5+i)*.2);gl.forEach((g,i)=>g.visible=Math.sin(T*1.4+i*1.3)>0)});GFIN(k)});

  /* ===================== 🎉 국군의 날 시가행진 (5) ===================== */
  W(()=>{const k=init(GK('off_parade',80,60,40,0x5a5a62,0x8ac0f0,0x4a4a52,'concrete',{pos:[6,13,27],look:[0,2,-16]},{hemi:1,sun:.9},0x8ac0f0,{x:0,y:2.4,z:9,yaw:PI}));const{B,M}=k;
    OPEN(k,['#3a7ae0','#8ac0f0','#e8f4fa']);
    /* 대로 · 양옆 빌딩 숲 (현수막 · 태극 무늬 없는 국기 깃발) */
    B(18,.04,80,0x3a3a42,0,.02,-10,{ns:true});for(let i=0;i<20;i++)B(.3,.04,2,0xf4f4f0,0,.03,-48+i*4,{ns:true});
    for(const s of[-1,1])for(let i=0;i<8;i++){const h=18+(i*7)%16,z=-46+i*10;B(10,h,8,[0x8a9aa8,0xa8b0b8,0x7a8a98][i%3],s*20,h/2,z);for(let j=0;j<8;j++)B(1.4,1,.1,0x3a5a7a,s*15+(s>0?-.06:.06)*0+s*-0.05,3+j*2,z-3+(j%3)*2.4,{ns:true});k.flag(s*14.6,z,'#fff','#c83a3a',10)}
    /* 사열대 (장관 단상) */
    B(14,2.4,5,0xf4f4f0,0,1.2,11);B(14.2,.1,5.2,0xc8283a,0,2.44,11,{ns:true});B(14,.4,5,0x2a3a5a,0,7,11);for(const x of[-6.8,6.8])B(.4,4.6,.4,0xd8d8e0,x,4.7,9);
    for(let i=0;i<6;i++)addNpc(k.o,-5+i*1.6+(i>2?1.6:0),11.6,PI,{pose:'idle',y:2.4,age:50+i,male:i!==4,outfit:DRESS()});
    /* 행진 대열: 전차 6대 → 미사일 차량 4대 → 행진 부대 (앞으로 흘러감) */
    const units=[];const TANK=()=>{const g=new THREE.Group();k.root.add(g);const TB=Bx(g);TB(3.4,1,6,0x4a5a3a,0,.9,0);TB(2.6,.9,2.8,0x55653f,0,1.9,-.3);TB(.24,.24,4,0x3a4a2a,0,2,2.8);TB(.4,.6,6.4,0x1a1a1a,-1.6,.4,0);TB(.4,.6,6.4,0x1a1a1a,1.6,.4,0);return g};
    const MSL=()=>{const g=new THREE.Group();k.root.add(g);const TB=Bx(g);TB(3,1.4,8,0x4a5a3a,0,1.2,0);TB(2.6,1.6,2,0x55653f,0,2.2,3);const m=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,7,12),new THREE.MeshLambertMaterial({color:0xf4f4f0}));m.rotation.x=PI/2+.3;m.position.set(0,3,-1);g.add(m);const n=new THREE.Mesh(new THREE.ConeGeometry(.5,1.4,12),new THREE.MeshLambertMaterial({color:0xc8283a}));n.rotation.x=PI/2+.3;n.position.set(0,4.1,2.4);g.add(n);return g};
    for(let i=0;i<6;i++)units.push({g:TANK(),x:(i%2?-3.4:3.4),off:i*5});for(let i=0;i<4;i++)units.push({g:MSL(),x:(i%2?-3.4:3.4),off:32+i*6});
    const march=[];for(let r=0;r<8;r++)for(let c=0;c<6;c++)march.push({x:-5+c*2,z:0,yaw:0,top:[0x4a5a3a,0xf4f4f6,0x2a3a6a][Math.floor(r/3)%3],bottom:0x2a2a32,cap:[0x3a4a2a,0xf4f4f6,0x1a2a4a][Math.floor(r/3)%3],ph:r,_r:r});const mu=PEOPLE(k,march,{anim:'still',instanced:1});
    /* 시민 인파 (양쪽 보도) · 꽃가루 · 축하 비행 */
    const ppl=[];for(const s of[-1,1])for(let r=0;r<4;r++)for(let i=0;i<34;i++)ppl.push({x:s*(10+r*1.1),z:-46+i*1.6,yaw:s>0?-PI/2:PI/2,top:[0xf4f4f0,0xc8283a,0x3a6ae8,0xffd23f,0x3aa86a][(i+r)%5],bottom:0x2a2a38,ph:i*.3+r});PEOPLE(k,ppl,{anim:'cheer',instanced:1});
    GCONF(k,{n:240,x:0,w:36,z:-10,d:60,h:28,pal:[0xc8283a,0x3a6ae8,0xffffff,0xffd23f]});
    const jets=[],sm=[];for(let i=0;i<5;i++){const j=JET(k,0xb8bcc4);j.scale.setScalar(.8);jets.push(j);const tr=[];for(let t=0;t<16;t++)tr.push(G(k,.8,.8,.8,[0xc8283a,0xffffff,0x3a6ae8,0xffffff,0xc8283a][i],0,0,0));sm.push(tr)}
    k.sign('국군의 날 시가행진',0,9,8.6,10,1.2,'#fff','#2a3a5a',50);
    k.ticks.push(T=>{units.forEach(u=>{const z=-50+((T*3+u.off)%70);u.g.position.set(u.x,0,z);u.g.visible=z<8});
      march.forEach(p=>{p.z=-50+((T*3+56+p._r*1.4)%70);p.y=p.z<8?0:-50});mu(T);
      const q=(T*.08)%1,X=-80+q*160;jets.forEach((j,i)=>{const off=(i-2)*3;j.position.set(X-Math.abs(i-2)*3,30+off*.4,-20+off);j.rotation.y=0;sm[i].forEach((s,t)=>{s.position.set(X-Math.abs(i-2)*3-3-t*1.8,30+off*.4,-20+off);s.visible=t<q*80;s.scale.setScalar(1+t*.1)})})});GFIN(k)});

  /* ===================== 🛡️ 지하 전략 지휘통제실 (5) ===================== */
  W(()=>{const k=init(GK('off_bunker',48,40,16,0x1a1e24,0x0e1218,0x2a2e34,'concrete',{pos:[12,7,14],look:[-1,4,-6]},{hemi:.4,sun:.1},0x05070a,{x:0,y:1.2,z:2,yaw:0}));const{B,M,zb}=k;
    B(48,.3,40,0x0a0c10,0,16,0,{ns:true});for(let i=0;i<8;i++)G(k,40,.06,.3,0xe8f0ff,0,15.8,-16+i*4.4);
    /* 곡면 대형 상황판 (가상 지도 · 궤적 · 요격선) */
    const st={t:0};const scr=new THREE.Mesh(new THREE.CylinderGeometry(22,22,11,48,1,true,PI*.75,PI*.5),new THREE.MeshBasicMaterial({side:THREE.BackSide}));scr.position.set(0,7.6,8);k.root.add(scr);
    const cv=document.createElement('canvas');cv.width=1024;cv.height=360;const ctx=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);scr.material.map=tex;
    const draw=t=>{ctx.fillStyle='#03101a';ctx.fillRect(0,0,1024,360);ctx.strokeStyle='rgba(74,216,255,.15)';for(let i=0;i<40;i++){ctx.beginPath();ctx.moveTo(i*26,0);ctx.lineTo(i*26,360);ctx.stroke()}for(let i=0;i<14;i++){ctx.beginPath();ctx.moveTo(0,i*26);ctx.lineTo(1024,i*26);ctx.stroke()}
      ctx.fillStyle='#0e3a2a';[[380,60,120,240],[470,110,90,160],[560,40,80,60]].forEach(([x,y,w,h])=>{ctx.beginPath();ctx.ellipse(x+w/2,y+h/2,w/2,h/2,.2,0,PI*2);ctx.fill()});ctx.strokeStyle='#4aff8a';ctx.lineWidth=2;ctx.strokeRect(370,50,240,260);
      const q=(t*.12)%1;for(let i=0;i<4;i++){const sx=900-i*40,sy=60+i*50,ex=480,ey=180;const p=Math.min(1,q*1.6),px=sx+(ex-sx)*p,py=sy+(ey-sy)*p-Math.sin(p*PI)*80;ctx.strokeStyle='#ff4a5a';ctx.setLineDash([8,6]);ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo((sx+ex)/2,(sy+ey)/2-80,px,py);ctx.stroke();ctx.setLineDash([]);
        if(q>.35){const r=Math.min(1,(q-.35)*2.5);ctx.strokeStyle='#4ad8ff';ctx.beginPath();ctx.moveTo(500,240);ctx.lineTo(500+(px-500)*r,240+(py-240)*r);ctx.stroke();if(r>=1){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(px,py,14+Math.sin(t*20)*4,0,PI*2);ctx.fill()}}}
      ctx.fillStyle='#ff4a5a';ctx.font="bold 26px 'Malgun Gothic',sans-serif";ctx.fillText(q<.35?'⚠ 미확인 비행체 4 탐지':q<.75?'요격 진행 중…':'✔ 전량 요격 성공',30,40);ctx.fillStyle='#9ab';ctx.font="16px 'Malgun Gothic',sans-serif";ctx.fillText('국가 위기 대응 · 데프콘 단계 조정',30,70);tex.needsUpdate=true};draw(0);
    /* 붉은 경보등 · 줄지은 콘솔과 참모들 · 가운데 지휘대 */
    const alarms=[];for(let i=0;i<6;i++){const a=SPH(k,.3,0xff2a2a,-15+i*6,14,-12,0xff2a2a);alarms.push(a)}const al=new THREE.PointLight(0xff2a2a,0,40);al.position.set(0,12,-6);k.root.add(al);
    const mons=[];for(let r=0;r<3;r++){const z=-6+r*3,w=24-r*2;B(w,.9,1,0x2a2e34,0,.45+r*.3,z);B(w,.3*r+.01,3,0x1a1e24,0,r*.15,z+.6,{ns:true});for(let i=0;i<9-r;i++){const x=-w/2+1.4+i*2.6;mons.push(G(k,1,.6,.04,[0x4ad8ff,0x4aff8a,0xffd23f][(i+r)%3],x,1.4+r*.3,z-.3));addNpc(k.o,x,z+.9,PI,{pose:'typing',y:r*.3,age:30+i*2,male:(i+r)%3!==0,outfit:GKOUT(0x4a5a3a,0x3a4a2a,{jacket:0x4a5a3a})})}}
    B(4,1.2,3,0x2a2e34,0,.6,2);G(k,4.2,.04,3.2,0x4ad8ff,0,1.22,2);for(const [x,z] of[[-2.6,3.6],[2.6,3.6],[-3,1],[3,1]])k.npc(x,z,PI*.9,'idle',true,52,DRESS());
    k.sign('국방부 지하 전략 지휘통제실',0,14,zb+.2,12,.9,'#4ad8ff','#05070a',40);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*6)!==st.l){st.l=Math.floor(T*6);draw(T)}const q=(T*.12)%1,alert=q<.75;alarms.forEach((a,i)=>a.visible=alert&&Math.floor(T*3+i)%2===0);al.intensity=alert?1.4+Math.sin(T*8):0;
      mons.forEach((m,i)=>{if((i+Math.floor(T*2))%11===0)setC(m,alert?0xff4a5a:0x4aff8a)})});GFIN(k)});
})();
