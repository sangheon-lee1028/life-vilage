/* ===== 범죄 장면(음지 직업)끼리 함께 쓰는 도구·소품 =====
 * 장면 파일은 필요할 때만 실행되므로, 함께 쓰는 것은 여기에 두고 window 에 내놓아 늘 먼저 실행되게 한다. */
window.VILKIT=(function(){
  const PI=Math.PI;
  const CAS=(t,b)=>GKOUT(t,b||0x3a3a46,{});
  const DARKC=(c)=>GKOUT(c||0x22222a,0x17171d,{jacket:c||0x22222a});
  const SURG=(c)=>GKOUT(c||0x3a6a5a,c||0x3a6a5a,{cap:c||0x3a6a5a});
  const RAG=(c)=>GKOUT(c||0x9a9488,0x5a564c,{shoe:0x6a5a4a});
  const RICH=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x2a1a3a,tie:0xd8b84a});
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((k.o.snapSit=1),addNpc)(k.o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y:y});return k};
  const OUT=(key,gc,sky,cam,spot,env,bgc)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,110,90,gc,0);
    if(sky)canvasPlane(320,170,640,340,sky,root,0,40,-62).material.fog=false;
    const o=regScene(key,{root,cx,spots:{stand:spot,sit:spot},cam,env:env||{hemi:1,sun:.9},bg:bgc||0x0a1020});
    const M=(g,c,x,y,z,em,op)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const k={root,B,o,M,ticks:[]};
    k.npc=(x,z,yaw,pose,male,age,outfit,y)=>((o.snapSit=1),addNpc)(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT(),job:outfit&&outfit._job,y:y});
    k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};
    return k};
  const NIGHT=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#050814');g.addColorStop(1,'#1a2440');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f4ecc8';c.beginPath();c.arc(w*.8,h*.2,16,0,PI*2);c.fill();for(let i=0;i<60;i++)c.fillRect((i*137)%w,(i*71)%(h*.6),2,2)};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const CYL=(k,rt,rb,h,c,x,y,z,em,op)=>k.M(cylOf(rt,rb,h,16),c,x,y,z,em,op);
  const BAN=(k,text,x,y,z,w,h,bg,fg,bd)=>canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle=bg||'#1a1a22';c.fillRect(0,0,cw,ch);c.strokeStyle=bd||'#8a1a1a';c.lineWidth=Math.max(4,ch*.06);c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg||'#e8e0d0';c.font=`bold ${Math.round(ch*.44)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z);
  const beam=(k,x,y,z,c,op,r)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.8,y,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff4d0,transparent:true,opacity:op||.1,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y/2,z);k.root.add(m);return m};
  const DARK=(k,c)=>{k.ticks.push(()=>{scene.background.setHex(c);scene.fog.color.setHex(c)})};
  /* 빌며 외치는 말풍선(위아래로 떨림) */
  /* (x,z)는 말하는 사람 자리: 가장 가까운 사람 머리 위에 꼬리가 닿는다. o.fix=1 은 주인공처럼 (x,y,z)를 그대로 꼬리 끝으로 */
  const cry=(k,text,x,y,z,o)=>balloon(text,k.root,x,y,z,{s:k.o.wide?1.8:1,color:'#7a1414',who:o&&o.fix?null:k.o,tail:(o&&o.tail)||0,up:(o&&o.up)||0});      /* 멀리서 보는 장면은 말풍선을 크게 */
  /* 무릎 꿇고 두 손 모아 비는 사람 */
  const beg=(k,x,z,yaw,male,age,c)=>k.npc(x,z,yaw,'kneel',male,age,RAG(c));
  /* 피 얼룩: 납작한 조각 몇 개를 겹친 블록 모양 */
  const splat=(k,x,y,z,s,wall)=>{const c=[0x6a0a0a,0x8a1010,0x52080a];for(let i=0;i<7;i++){const a=i*2.4,r=(i?.18+((i*13)%5)*.09:0)*s,w=(i?.14+((i*7)%4)*.06:.5)*s,u=x+Math.cos(a)*r,v=Math.sin(a)*r;
      if(wall){k.B(w,w,.02,c[i%3],u,y+v,z,{ns:true})}else k.B(w,.02,w,c[i%3],u,y+i*.002,z+v,{ns:true})}
    if(wall)for(let i=0;i<3;i++)k.B(.05*s,(.4+i*.22)*s,.02,c[1],x-.2*s+i*.2*s,y-(.3+i*.11)*s,z+.01,{ns:true})};
  /* 냉장 상자 */
  const cooler=(p,x,y,z,s)=>{const g=grp(p,x,y,z),b=Bx(g);b(.9,.55,.6,0xd8e8f0,0,.28,0);b(.94,.14,.64,0x2a6a9a,0,.62,0);b(.5,.08,.08,0x3a3a42,0,.75,0,{ns:true});b(.3,.2,.02,0xc82a2a,0,.3,.31,{ns:true});g.scale.setScalar(s||1);return g};
  /* 깜박이는 알전구 */
  const bulb=(k,x,y,z,c,i)=>{k.B(.03,1.2,.03,0x14141a,x,y+.7,z,{ns:true});const g=glow(.22,.3,.22,c||0xffe8a0,x,y,z,k.root),l=k.lamp(x,y-.3,z,c||0xffd890,i||1,11);
    k.ticks.push(T=>{const f=(Math.sin(T*13+x*3)+Math.sin(T*7.3+z))>-1.3?1:.12;g.visible=f>.5;l.intensity=(i||1)*f})};
  const cage=(k,x,z,w,d,h)=>{for(let i=0;i<=Math.round(w/.45);i++)k.B(.08,h,.08,0x5a5248,x-w/2+i*.45,h/2,z+d/2,{ns:true});for(let i=0;i<=Math.round(d/.45);i++)for(const s of[-1,1])k.B(.08,h,.08,0x5a5248,x+s*w/2,h/2,z-d/2+i*.45,{ns:true});k.B(w+.1,.12,.12,0x6a5a48,x,h,z+d/2);for(const s of[-1,1])k.B(.12,.12,d,0x6a5a48,x+s*w/2,h,z)};
  const money=(k,x,y,z,n)=>{for(let i=0;i<n;i++)k.B(.46,.1,.24,i%3?0x6aa86a:0xd8b84a,x+(i%4)*.5,y+Math.floor(i/8)*.11,z+(Math.floor(i/4)%2)*.3,{ns:true})};

  /* ---------- 공통 소품 ---------- */
  const lam=c=>new THREE.MeshLambertMaterial({color:c});
  const put=(g,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,lam(c));m.position.set(x,y,z);g.add(m);return m};
  /* 바퀴: 타이어 + 휠 + 가운데 캡 (차 옆면이 z 방향) */
  const wheel=(g,x,z,r,w)=>{for(const [rr,ww,c] of[[r,w||.28,0x17171b],[r*.58,(w||.28)+.04,0xb8bcc4],[r*.2,(w||.28)+.08,0x55585f]])put(g,new THREE.CylinderGeometry(rr,rr,ww,18),c,x,r,z).rotation.x=PI/2};
  const lightbox=(g,x,y,z,w,h,d,c)=>glow(w,h,d,c,x,y,z,g);
  const plate=(g,x,y,z,ry)=>{const m=put(g,new THREE.BoxGeometry(.04,.22,.62),0xf4f4f0,x,y,z);const n=put(g,new THREE.BoxGeometry(.05,.07,.42),0x2a2a30,x,y,z);if(ry){m.rotation.y=ry;n.rotation.y=ry}};
  /* 승합차 (앞이 +x) */
  const van=(k,x,z,yaw,c,rust)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;
    b(3.3,1.55,1.9,c,-.55,1.45,0);b(1.15,.8,1.9,c,1.65,1.07,0);b(.75,.6,1.86,c,1.4,1.95,0);b(3.3,.1,1.8,c,-.55,2.27,0,{ns:true});
    const ws=put(g,new THREE.BoxGeometry(.07,.86,1.66),0x2e4a66,1.93,1.9,0);ws.rotation.z=.5;
    for(const s of[-1,1]){b(.66,.52,.04,0x5a8ab0,1.35,1.93,s*.945,{ns:true});for(let i=0;i<3;i++){b(.82,.5,.04,0x34485c,-1.75+i*.98,1.82,s*.962,{ns:true});b(.3,.04,.02,0x9ac0dc,-1.9+i*.98,1.96,s*.99,{ns:true})}
      b(.04,1.45,.02,0x55585f,.62,1.4,s*.962,{ns:true});b(.04,1.45,.02,0x55585f,-.4,1.4,s*.962,{ns:true});b(.22,.06,.05,0x55585f,.3,1.42,s*.975,{ns:true});b(3.2,.05,.02,0x8a8f98,-.55,1.5,s*.965,{ns:true});
      b(.16,.3,.14,0x2a2a30,2.05,1.72,s*1.12,{ns:true});b(.05,.05,.2,0x2a2a30,2.0,1.66,s*1.0,{ns:true})}
    b(.18,.3,2.0,0x3a3d44,2.3,.72,0);b(.18,.3,2.0,0x3a3d44,-2.26,.72,0);b(.06,.3,.9,0x22252a,2.24,1.08,0,{ns:true});for(let i=0;i<4;i++)b(.02,.03,.86,0xb8bcc4,2.28,.99+i*.07,0,{ns:true});
    for(const s of[-1,1]){lightbox(g,2.245,1.16,s*.7,.05,.2,.3,0xfff6cc);b(.05,.34,.2,0xc8201a,-2.23,1.3,s*.8,{ns:true});b(.05,.1,.2,0xe8a020,-2.23,1.05,s*.8,{ns:true})}
    plate(g,2.4,.74,0);plate(g,-2.36,.74,0);b(.04,1.3,.03,0x55585f,-2.215,1.5,0,{ns:true});
    for(const s of[-1,1]){b(3,.07,.07,0x3a3d44,-.55,2.42,s*.7,{ns:true})}for(let i=0;i<4;i++)b(.07,.07,1.46,0x3a3d44,-1.9+i*.9,2.42,0,{ns:true});
    for(const xx of[-1.45,1.5])for(const s of[-1,1]){b(.98,.2,.1,0x2a2a30,xx,.82,s*.94,{ns:true});wheel(g,xx,s*.9,.43,.3)}
    if(rust){for(const [rx,ry,rw] of[[-1.7,1.05,.5],[.1,.95,.34],[-.9,1.2,.18],[1.75,.9,.26]]){b(rw,rw*.5,.02,0x8a4a22,rx,ry,.975,{ns:true});b(rw*.45,rw*.3,.02,0x5a2e14,rx+.06,ry-.03,.985,{ns:true})}}
    return g};
  /* 냉동 탑차 (앞이 +x) */
  const reefer=(k,x,z,yaw)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;
    b(4.4,2.5,2.2,0xe6eaf2,-.7,2.3,0);for(let i=0;i<9;i++)for(const s of[-1,1])b(.06,2.4,.02,0xc2c8d4,-2.7+i*.5,2.3,s*1.11,{ns:true});for(const y of[1.08,3.52])b(4.46,.1,2.26,0x8a93a2,-.7,y,0,{ns:true});
    for(const s of[-1,1]){b(1.9,.5,.02,0x1a5a9a,-.7,2.7,s*1.13,{ns:true});b(1.3,.1,.02,0xffffff,-.7,2.72,s*1.145,{ns:true})}
    b(.55,.8,1.7,0xc8ced8,1.75,3.1,0);for(let i=0;i<5;i++)b(.02,.05,1.4,0x4a5260,2.04,2.85+i*.13,0,{ns:true});
    for(const s of[-.55,.55]){b(.05,2.3,.05,0x6a7280,-2.94,2.3,s,{ns:true});b(.1,.06,.5,0x6a7280,-2.95,1.9,s*.7,{ns:true})}b(.03,2.4,.04,0x6a7280,-2.92,2.3,0,{ns:true});
    b(1.35,1.7,2.1,0x2f5478,2.35,1.75,0);b(1.3,.14,2.05,0x26486a,2.3,2.66,0,{ns:true});const ws=put(g,new THREE.BoxGeometry(.06,.75,1.8),0x8ac4e8,3.05,2.12,0);ws.rotation.z=.12;
    for(const s of[-1,1]){b(.7,.6,.04,0x8ac4e8,2.45,2.12,s*1.06,{ns:true});b(.03,1.4,.02,0x1c3650,1.95,1.6,s*1.065,{ns:true});b(.2,.06,.05,0xd8dce4,2.15,1.55,s*1.08,{ns:true});b(.14,.5,.12,0x22252a,3.05,1.95,s*1.3,{ns:true});b(.5,.07,.2,0x3a3d44,2.45,.72,s*1.06,{ns:true});
      lightbox(g,3.05,1.3,s*.72,.05,.2,.34,0xfff6cc);b(.05,.3,.18,0xc8201a,-2.95,1.0,s*.9,{ns:true})}
    b(.2,.36,2.2,0x2a2c32,3.06,.9,0);b(.06,.42,1.1,0x1a1c20,3.04,1.45,0,{ns:true});for(let i=0;i<4;i++)b(.02,.04,1.05,0xd8dce4,3.09,1.3+i*.1,0,{ns:true});plate(g,3.18,.9,0);plate(g,-2.96,.8,0);
    b(5.8,.22,1.5,0x2a2c32,.1,.95,0,{ns:true});for(const xx of[-2.1,-1.05,2.35])for(const s of[-1,1])wheel(g,xx,s*1.02,.5,.34);
    return g};
  /* 배달 오토바이 (앞이 +x) */
  const moto=(k,x,z,yaw,c)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;
    wheel(g,-.82,0,.42,.16);wheel(g,.86,0,.42,.16);
    for(const s of[-.12,.12]){const f=put(g,new THREE.CylinderGeometry(.04,.04,1.05,8),0xc8ccd4,.71,.86,s);f.rotation.z=.32;b(.7,.07,.05,0x55585f,-.55,.5,s,{ns:true})}
    b(.5,.14,.22,0x2a2c32,.9,.86,0,{ns:true});b(.42,.1,.26,c,-.92,.9,0,{ns:true});
    b(.62,.46,.36,0x3a3d44,-.02,.6,0);for(let i=0;i<4;i++)b(.5,.03,.4,0x8a8f98,.0,.46+i*.09,0,{ns:true});
    b(.7,.36,.42,c,.14,1.02,0);b(.3,.08,.3,0x14141a,.14,1.23,0,{ns:true});b(.78,.14,.36,0x14141a,-.5,.96,0);b(.3,.2,.34,c,-.86,1.04,0,{ns:true});
    const ex=put(g,new THREE.CylinderGeometry(.075,.075,1.15,10),0xb8bcc4,-.58,.46,.26);ex.rotation.z=PI/2-.08;
    b(.3,.44,.4,c,.74,1.2,0);lightbox(g,.91,1.24,0,.06,.2,.24,0xfff6cc);b(.08,.06,.95,0x2a2c32,.6,1.5,0,{ns:true});for(const s of[-.5,.5]){b(.1,.08,.16,0x14141a,.6,1.5,s,{ns:true});b(.04,.16,.04,0x8a8f98,.62,1.62,s*.86,{ns:true});b(.05,.1,.18,0xc8ccd4,.62,1.72,s*.9,{ns:true})}
    b(.66,.06,.5,0x55585f,-1.0,1.12,0,{ns:true});b(.08,.1,.14,0xc8201a,-1.22,.94,0,{ns:true});b(.04,.6,.04,0x55585f,-.2,.3,.34,{ns:true}).rotation.x=-.4;
    cooler(g,-1.02,1.16,0,.85);return g};
  /* 가로등 · 전봇대 · 자판기 · 분리수거 · 실외기 · 고깔 · 팔레트 · 드럼통 */
  const streetlamp=(k,x,z)=>{CYL(k,.08,.11,4.6,0x4a5058,x,2.3,z);k.B(.9,.07,.07,0x4a5058,x+.4,4.55,z,{ns:true});k.B(.42,.14,.24,0x3a4048,x+.85,4.5,z,{ns:true});glow(.34,.06,.18,0xfff0c0,x+.85,4.41,z,k.root);k.lamp(x+.85,4,z+.4,0xffd890,1.1,11)};
  const pole=(k,x,z)=>{CYL(k,.13,.17,6.4,0x6a5a48,x,3.2,z);for(const y of[5.6,6.1]){k.B(1.5,.09,.09,0x5a4a3a,x,y,z,{ns:true});for(const s of[-.65,.65])k.B(5.5,.025,.025,0x14141a,x+s+2.7,y-.12,z,{ns:true})}k.B(.46,.6,.4,0x8a929c,x,4.6,z+.2,{ns:true})};
  const vending=(k,x,z,c)=>{k.B(1.15,2.2,.75,c||0x1a5ac8,x,1.1,z);canvasPlane(.95,1.3,120,160,(q,w,h)=>{q.fillStyle='#eaf6ff';q.fillRect(0,0,w,h);const P=['#e8403a','#3a9a5a','#f4b81a','#3a6ae8','#8a3ac8','#2a2a2a'];for(let r=0;r<3;r++){for(let i=0;i<4;i++){q.fillStyle=P[(r*4+i)%6];q.fillRect(8+i*28,12+r*50,18,32)}q.fillStyle='#55585f';q.fillRect(4,46+r*50,w-8,4)}},k.root,x,1.35,z+.39);k.B(.8,.26,.04,0x14141a,x,.45,z+.39,{ns:true})};
  const bins=(k,x,z)=>{[0x2a7a4a,0x2a5a9a,0x6a6a72].forEach((c,i)=>{k.B(.62,.85,.6,c,x+i*.7,.43,z);k.B(.68,.1,.66,0x22252a,x+i*.7,.9,z,{ns:true});k.B(.3,.2,.02,0xf4f4f0,x+i*.7,.5,z+.31,{ns:true})});k.B(.5,.4,.45,0x1a1a20,x+2.15,.2,z+.1);k.B(.44,.32,.4,0x2a2a30,x+2.45,.16,z+.45)};
  const acunit=(k,x,y,z)=>{k.B(.9,.62,.36,0xd8d8d2,x,y,z);CYL(k,.23,.23,.05,0x4a5058,x-.15,y,z+.19).rotation.x=PI/2;for(let i=0;i<4;i++)k.B(.22,.03,.02,0x8a8f98,x+.27,y-.18+i*.12,z+.19,{ns:true})};
  const pipe=(k,x,z,h)=>{CYL(k,.07,.07,h,0x7a8088,x,h/2,z);for(let y=.8;y<h;y+=1.3)k.B(.2,.07,.12,0x55585f,x,y,z-.02,{ns:true})};
  const cone=(k,x,z)=>{k.B(.4,.06,.4,0x2a2a30,x,.03,z,{ns:true});CYL(k,.04,.17,.6,0xe8681a,x,.35,z);CYL(k,.085,.115,.12,0xf4f4f0,x,.36,z)};
  const pallet=(k,x,z,n)=>{for(const dz of[-.4,0,.4])k.B(1.3,.12,.14,0x8a6a42,x,.06,z+dz,{ns:true});for(let i=0;i<5;i++)k.B(.2,.06,1,0xa8845a,x-.55+i*.275,.15,z,{ns:true});for(let i=0;i<(n||0);i++){const bx=x-.3+(i%2)*.6,by=.43+Math.floor(i/2)*.5;k.B(.56,.48,.8,0xc8a060,bx,by,z);k.B(.12,.49,.81,0xa8844a,bx,by,z,{ns:true})}};
  const drum=(k,x,z,c)=>{CYL(k,.38,.38,.95,c||0x2a5a8a,x,.48,z);for(const y of[.12,.48,.84])CYL(k,.4,.4,.05,0x22303c,x,y,z)};
  /* 벽시계 · 달력 · 서류함 · 정수기 · 옷걸이 · 선풍기 · 소화기 · 화이트보드 */
  const clock=(k,x,y,z,hh,mm)=>canvasPlane(.7,.7,128,128,(q,w,h)=>{q.fillStyle='#2a2a30';q.beginPath();q.arc(64,64,63,0,PI*2);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(64,64,55,0,PI*2);q.fill();q.strokeStyle='#222';q.lineCap='round';for(let i=0;i<12;i++){const a=i*PI/6;q.lineWidth=3;q.beginPath();q.moveTo(64+Math.sin(a)*45,64-Math.cos(a)*45);q.lineTo(64+Math.sin(a)*52,64-Math.cos(a)*52);q.stroke()}const hand=(a,l,t)=>{q.lineWidth=t;q.beginPath();q.moveTo(64,64);q.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);q.stroke()};hand((hh%12+mm/60)*PI/6,28,7);hand(mm*PI/30,42,4)},k.root,x,y,z);
  const calendar=(k,x,y,z,month)=>canvasPlane(.7,.9,140,180,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);q.fillStyle='#c82a2a';q.fillRect(0,0,w,42);q.fillStyle='#fff';q.font="bold 26px 'Malgun Gothic',sans-serif";q.textAlign='center';q.fillText(month,w/2,30);for(let r=0;r<5;r++)for(let i=0;i<7;i++){q.fillStyle=i?'#8a8f98':'#c82a2a';q.fillRect(10+i*18,56+r*23,10,10)}q.strokeStyle='#c82a2a';q.lineWidth=3;q.beginPath();q.arc(69,107,12,0,PI*2);q.stroke()},k.root,x,y,z);
  const files=(k,x,z,n)=>{for(let i=0;i<n;i++){const xx=x+i*.72;k.B(.68,1.7,.6,0x8a929c,xx,.85,z);for(let j=0;j<4;j++){k.B(.6,.36,.02,0xa8b0ba,xx,.25+j*.42,z+.31,{ns:true});k.B(.2,.05,.03,0x3a4048,xx,.32+j*.42,z+.33,{ns:true})}}for(let i=0;i<n*3;i++)k.B(.12,.34,.4,[0x2a5a9a,0x9a3a2a,0x3a7a4a,0xc8a040][i%4],x-.2+i*.23,1.88,z,{ns:true})};
  const cooler2=(k,x,z)=>{k.B(.56,1.05,.5,0xf0f0ea,x,.53,z);CYL(k,.24,.24,.5,0x7ac4ee,x,1.32,z,0x0a2a3a,.75);CYL(k,.1,.1,.1,0x2a6aa8,x,1.62,z);k.B(.07,.1,.08,0x2a6ae8,x-.12,.82,z+.27,{ns:true});k.B(.07,.1,.08,0xe8403a,x+.12,.82,z+.27,{ns:true});k.B(.4,.05,.14,0x8a8f98,x,.68,z+.28,{ns:true})};
  const rack=(k,x,z)=>{CYL(k,.04,.04,1.9,0x4a3a2a,x,.95,z);CYL(k,.34,.38,.08,0x4a3a2a,x,.04,z);k.B(.6,.06,.06,0x4a3a2a,x,1.85,z,{ns:true});k.B(.34,.8,.18,0x26262e,x-.26,1.4,z+.02);k.B(.34,.72,.18,0x5a4a32,x+.26,1.44,z+.02);k.B(.44,.14,.44,0x1c221e,x,2.02,z,{ns:true})};
  const fan=(k,x,z)=>{CYL(k,.28,.32,.07,0x8a929c,x,.04,z);CYL(k,.035,.035,1.2,0x8a929c,x,.65,z);const h=grp(k.root,x,1.4,z+.08),hb=Bx(h);CYL(k,.42,.42,.05,0xc8d0d8,x,1.4,z,0,.35).rotation.x=PI/2;const bl=grp(h,0,0,.02),bb=Bx(bl);for(let i=0;i<3;i++){const a=grp(bl,0,0,0);a.rotation.z=i*PI*2/3;Bx(a)(.14,.34,.02,0x5a9ad8,0,.18,0)}hb(.12,.12,.12,0x4a5058,0,0,0);k.ticks.push(T=>bl.rotation.z=T*11)};
  const exting=(k,x,z)=>{CYL(k,.13,.13,.55,0xc8201a,x,.3,z);CYL(k,.05,.05,.12,0x2a2a30,x,.63,z);k.B(.18,.05,.05,0x2a2a30,x+.08,.66,z,{ns:true});k.B(.12,.18,.02,0xf4f4f0,x,.32,z+.13,{ns:true})};
  const board=(k,x,y,z,w,h,title,lines)=>{k.B(w+.14,h+.14,.06,0x8a929c,x,y,z,{ns:true});canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(q,cw,ch)=>{q.fillStyle='#fdfdf8';q.fillRect(0,0,cw,ch);q.fillStyle='#1a3a6a';q.font="bold 22px 'Malgun Gothic',sans-serif";q.textAlign='left';q.fillText(title,12,30);q.fillStyle='#2a2a30';q.font="17px 'Malgun Gothic',sans-serif";lines.forEach((t,i)=>q.fillText(t,14,60+i*26))},k.root,x,y,z+.04);k.B(w*.8,.05,.1,0x8a929c,x,y-h/2-.09,z+.05,{ns:true})};
  const sofa=(k,x,z,c)=>{k.B(2.5,.34,.9,c,x,.34,z);k.B(2.5,.72,.24,c,x,.82,z+.42);for(const s of[-1,1])k.B(.26,.62,.92,c,x+s*1.24,.55,z);for(const s of[-.58,.58]){k.B(1.08,.14,.72,c,x+s,.57,z-.05,{ns:true});k.B(1.06,.02,.02,0x14141a,x+s,.65,z-.41,{ns:true})}for(const s of[-1.1,1.1])k.B(.1,.18,.1,0x2a1a10,x+s,.09,z-.3,{ns:true})};
  const lowtable=(k,x,z)=>{k.B(1.5,.08,.75,0x3a2416,x,.55,z);for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])k.B(.08,.52,.08,0x2a1a0e,x+a*.66,.26,z+b*.3,{ns:true});CYL(k,.17,.15,.07,0x8a929c,x-.3,.63,z);for(let i=0;i<3;i++)k.B(.14,.03,.03,0xf4f4f0,x-.34+i*.05,.68,z+(i-1)*.05,{ns:true});CYL(k,.07,.07,.2,0x2a7a4a,x+.35,.69,z-.1);CYL(k,.05,.04,.1,0xf4f4f0,x+.1,.64,z+.18)};
  /* 병원 소품 */
  const exambed=(k,x,z)=>{k.B(2.3,.18,.9,0x3a8a7a,x,.78,z);k.B(.55,.14,.8,0x4a9a8a,x-.85,.92,z);k.B(.9,.02,.92,0xf4f6fa,x+.2,.89,z,{ns:true});for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])k.B(.09,.7,.09,0xc8ccd4,x+a*1.02,.35,z+b*.36,{ns:true});k.B(2.1,.06,.06,0xc8ccd4,x,.28,z+.36,{ns:true});CYL(k,.12,.12,.82,0xf4f6fa,x+1.3,.86,z).rotation.x=PI/2};
  const medcab=(k,x,z)=>{k.B(1.5,2.3,.5,0xe8ecee,x,1.15,z);for(let r=0;r<3;r++){k.B(1.36,.04,.44,0x9aa4ac,x,1.02+r*.46,z+.02,{ns:true});for(let i=0;i<7;i++){const c=[0xb8742a,0xf4f4f6,0x3a8ac8,0x6aa86a][(i+r*3)%4];CYL(k,.07,.07,.24+((i+r)%3)*.04,c,x-.56+i*.19,1.18+r*.46,z+.12);k.B(.09,.05,.09,0x2a2a30,x-.56+i*.19,1.34+r*.46,z+.12,{ns:true})}}k.M(new THREE.BoxGeometry(1.4,1.42,.03),0xaee4ff,x,1.69,z+.27,0x0a2030,.18);k.B(.04,1.42,.05,0x8a929c,x,1.69,z+.29,{ns:true});for(const s of[-.34,.34]){k.B(.62,.7,.03,0xd0d6da,x+s,.45,z+.26,{ns:true});k.B(.05,.14,.05,0x55585f,x+s*.2,.5,z+.29,{ns:true})}};
  const xray=(k,x,y,z)=>canvasPlane(1.5,1.1,200,150,(q,w,h)=>{q.fillStyle='#d8e4ea';q.fillRect(0,0,w,h);for(const ox of[8,104]){q.fillStyle='#0a1a26';q.fillRect(ox,8,88,134);q.strokeStyle='rgba(200,230,255,.8)';q.lineWidth=4;q.beginPath();q.moveTo(ox+44,20);q.lineTo(ox+44,130);q.stroke();q.lineWidth=3;for(let i=0;i<6;i++){q.beginPath();q.ellipse(ox+44,40+i*13,30-i,8,0,PI*.1,PI*.9,true);q.stroke()}}},k.root,x,y,z);
  const sink=(k,x,z)=>{k.B(1,.85,.6,0xd8dcda,x,.43,z);k.B(1.06,.08,.66,0xf8faf8,x,.9,z);k.B(.6,.03,.4,0x9ab0bc,x,.945,z+.02,{ns:true});CYL(k,.03,.03,.3,0xc8ccd4,x,1.08,z-.22);k.B(.05,.05,.2,0xc8ccd4,x,1.22,z-.14,{ns:true});k.M(new THREE.BoxGeometry(.8,.9,.04),0xbfe4f4,x,1.9,z-.28,0x1a2a34);CYL(k,.06,.06,.2,0x3a9a7a,x+.36,1.04,z-.1)};
  const scale=(k,x,z)=>{k.B(.6,.1,.6,0xd8dcda,x,.05,z);k.B(.07,1.3,.07,0x8a929c,x,.7,z-.24,{ns:true});k.B(.36,.22,.1,0xf4f4f0,x,1.4,z-.22);k.B(.24,.08,.02,0x2a6a4a,x,1.41,z-.16,{ns:true})};
  const wheelchair=(k,x,z,ry)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=ry||0;b(.62,.08,.6,0x26262e,0,.6,0);b(.08,.7,.6,0x26262e,-.3,.98,0);for(const s of[-.38,.38]){put(g,new THREE.TorusGeometry(.34,.045,8,22),0x3a3d44,-.1,.38,s);put(g,new THREE.TorusGeometry(.12,.035,8,14),0x3a3d44,.36,.14,s);b(.5,.05,.06,0xc8ccd4,.02,.84,s*.92);b(.05,.44,.05,0xc8ccd4,.26,.62,s*.92)}b(.24,.04,.5,0xc8ccd4,.48,.18,0)};
  const curtain=(k,x,z,w)=>{k.B(w,.05,.05,0x8a929c,x,2.35,z,{ns:true});for(const s of[-1,1])k.B(.06,2.35,.06,0x8a929c,x+s*w/2,1.18,z,{ns:true});const n=Math.round(w/.22);for(let i=0;i<n;i++)k.B(.2,1.75,i%2?.1:.04,i%2?0x8ac4b4:0x78b4a4,x-w/2+.11+i*(w/n),1.42,z,{ns:true})};

  /* ---------- 범죄 장면 공통: 가구·기기·찾아온 스타 ---------- */
  /* 의자: yaw 방향을 보고 앉는다 (등받이는 뒤) */
  /* ---------- 소품 ---------- */
  const seat=(k,x,z,yaw,c)=>{const g=grp(k.root,x,0,z);g.rotation.y=(yaw||0)+PI;chair(g,0,0,c||0x3a3a46,c||0x3a3a46)};
  const desk=(k,x,z,w,d,c)=>{w=w||1.8;d=d||.8;k.B(w,.07,d,c||0x6a4a32,x,.78,z);for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])k.B(.07,.75,.07,0x2a2a30,x+a*(w/2-.08),.375,z+b*(d/2-.08),{ns:true})};
  /* 감시 카메라: 빨간 불 */
  const cctv=(k,x,y,z,yaw)=>{const g=grp(k.root,x,y,z),b=Bx(g);g.rotation.y=yaw||0;b(.1,.1,.2,0x55585f,0,.16,-.12,{ns:true});b(.22,.2,.38,0xd8dce0,0,0,.05);b(.12,.12,.04,0x14141a,0,0,.26,{ns:true});const r=glow(.05,.05,.02,0xff2a2a,.08,.06,.26,g);k.ticks.push(T=>r.visible=(T*1.6%1)<.6)};
  const ringlight=(k,x,z,y)=>{CYL(k,.03,.03,y,0x2a2c32,x,y/2,z);for(let i=0;i<3;i++){const a=i*PI*2/3;k.B(.5,.04,.05,0x2a2c32,x+Math.cos(a)*.22,.04,z+Math.sin(a)*.22,{ns:true}).rotation.y=-a}const t=new THREE.Mesh(new THREE.TorusGeometry(.32,.05,8,28),new THREE.MeshBasicMaterial({color:0xfff6e0}));t.position.set(x,y+.3,z);k.root.add(t)};
  const tripod=(k,x,z,yaw)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;for(const a of[0,2.1,4.2]){const l=grp(g,Math.sin(a)*.2,.6,Math.cos(a)*.2);l.rotation.z=Math.sin(a)*.28;l.rotation.x=-Math.cos(a)*.28;Bx(l)(.04,1.25,.04,0x2a2c32,0,0,0)}b(.34,.24,.2,0x17171d,0,1.34,0);b(.14,.14,.12,0x3a3d44,0,1.34,.15);b(.08,.06,.06,0x55585f,.08,1.49,0,{ns:true})};
  const blinds=(k,x,y,z,w,h)=>{const n=Math.floor(h/.16);k.B(w+.14,.12,.1,0x2a2a30,x,y+h/2+.06,z,{ns:true});for(let i=0;i<n;i++)k.B(w,.1,.03,0x4a4650,x,y-h/2+.08+i*.16,z+.05,{ns:true})};
  const nightwin=(k,x,y,z,w,h)=>{k.B(w+.16,h+.16,.08,0x2a2a30,x,y,z,{ns:true});canvasPlane(w,h,Math.round(w*60),Math.round(h*60),(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#060a1c');g.addColorStop(1,'#3a2a52');c.fillStyle=g;c.fillRect(0,0,cw,ch);for(let i=0;i<cw/22;i++){const bh=ch*(.2+((i*37)%55)/100);c.fillStyle='#14142a';c.fillRect(i*22,ch-bh,19,bh);for(let j=0;j<bh/11-1;j++)for(let m=0;m<3;m++)if((i*7+j*3+m*5)%4===0){c.fillStyle=(i+j)%5?'#f4d88a':'#7ac8ff';c.fillRect(i*22+3+m*5,ch-bh+5+j*11,3,5)}}},k.root,x,y,z+.05)};
  const bed=(k,x,z)=>{k.B(2,.4,3,0x5a4030,x,.2,z);k.B(1.9,.2,2.9,0xc8d0e0,x,.5,z);k.B(1.92,.12,1.8,0x5a6a9a,x,.64,z+.55);k.B(1.2,.2,.55,0xf4f4f6,x,.7,z-1.1);k.B(2.1,1.1,.16,0x4a3020,x,.55,z-1.55)};
  const counter=(k,x,z,w)=>{k.B(w,1.05,.8,0x6a4a32,x,.53,z);k.B(w+.2,.1,1,0x2a1c10,x,1.1,z);k.B(.6,.5,.45,0x3a3d44,x-w/3,1.4,z);CYL(k,.14,.11,.3,0xd8dce4,x-w/3+.6,1.3,z);for(let i=0;i<4;i++)CYL(k,.08,.06,.16,0xf4f4f0,x+i*.24,1.23,z)};
  const cup=(k,x,y,z,c)=>{CYL(k,.08,.06,.2,c||0xf4f4f0,x,y+.1,z);CYL(k,.085,.085,.03,0x5a3a22,x,y+.2,z)};
  const snack=(k,x,y,z)=>{CYL(k,.17,.12,.18,0xe83a2a,x,y+.09,z);CYL(k,.18,.18,.02,0xf4f4f0,x,y+.19,z);k.B(.03,.02,.3,0xc8a060,x+.05,y+.21,z,{ns:true});CYL(k,.07,.07,.24,0x2a6ae8,x+.34,y+.12,z-.1)};
  const bag=(k,x,y,z)=>{k.B(.9,.4,.45,0x1c1c22,x,y+.2,z);k.B(.5,.06,.06,0x3a3a42,x,y+.46,z,{ns:true});for(let i=0;i<6;i++)k.B(.22,.08,.16,i%3?0x6aa86a:0xd8b84a,x-.26+(i%3)*.26,y+.44+Math.floor(i/3)*.02,z+(i<3?-.1:.1),{ns:true})};
  const carton=(k,x,z,n)=>{for(let i=0;i<n;i++){k.B(.7,.5,.6,0xb89460,x+(i%2)*.08,.25+i*.5,z);k.B(.14,.51,.61,0x96763e,x+(i%2)*.08,.25+i*.5,z,{ns:true})}};
  /* 승용차 (앞이 +x): 트렁크 열림 */
  const sedan=(k,x,z,yaw,c,open)=>{const g=grp(k.root,x,0,z),b=Bx(g);g.rotation.y=yaw||0;
    b(3.9,.62,1.8,c,0,.76,0);b(1.9,.6,1.66,c,.15,1.36,0);for(const s of[-1,1]){b(.82,.42,.04,0x34485c,-.28,1.38,s*.84,{ns:true});b(.78,.42,.04,0x34485c,.64,1.38,s*.84,{ns:true});b(.16,.14,.2,c,1.15,1.14,s*1.02,{ns:true});b(.2,.05,.04,0xb8bcc4,-.1,.92,s*.91,{ns:true})}
    for(const [px,r] of[[1.14,-.55],[-.84,.55]]){const w=put(g,new THREE.BoxGeometry(.06,.72,1.58),0x2e4a66,px,1.36,0);w.rotation.z=-r}
    for(const xx of[-1.3,1.3])for(const s of[-1,1])wheel(g,xx,s*.86,.4,.3);
    for(const s of[-1,1]){lightbox(g,1.96,.84,s*.62,.04,.14,.34,0xfff6cc);b(.04,.16,.34,0xc8201a,-1.96,.88,s*.62,{ns:true})}plate(g,1.98,.6,0);plate(g,-1.98,.62,0);
    if(open){const l=grp(g,-1.05,1.09,0);l.rotation.z=-1.05;Bx(l)(.9,.07,1.7,c,-.45,0,0);b(.8,.04,1.5,0x14141a,-1.5,1.09,0,{ns:true})}else b(.9,.06,1.72,c,-1.5,1.09,0);
    return g};
  /* 연예인: 아이돌급 얼굴 · 화려한 옷 · 지어낸 인물 */
  const STARS=[
    {m:false,h:0xe8c468,st:'longm',o:()=>GKOUT(0xd8b84a,0xd8b84a,{skirt:true,shoe:0xd8b84a})},
    {m:true,h:0x2b282e,st:'sidepart',o:()=>GKOUT(0xf8f8fa,0xf4f4f6,{jacket:0xf4f4f8,tie:0x1a1a22,shoe:0xf4f4f6})},
    {m:false,h:0x2b282e,st:'halfup',o:()=>GKOUT(0xc8162a,0xc8162a,{skirt:true,shoe:0xc8162a})},
    {m:true,h:0xc8a060,st:'twoblock',o:()=>GKOUT(0x1a1a22,0x17171d,{jacket:0x8aa8d8,shoe:0xf4f4f6})},
    {m:false,h:0x8a4a2a,st:'ponytail',o:()=>GKOUT(0xf0d0e0,0xf0d0e0,{skirt:true,shoe:0xf4f4f6,ribbon:0xff6f9a})},
    {m:true,h:0x6e4a33,st:'swept',o:()=>GKOUT(0x2a2a32,0x17171d,{jacket:0x6a1a2a,tie:0xd8b84a})},
    {m:false,h:0x45301f,st:'bob',o:()=>GKOUT(0x2a5ac8,0x2a5ac8,{skirt:true,shoe:0x14141a})},
    {m:true,h:0xb0b4c0,st:'pomade',o:()=>GKOUT(0x14141a,0x14141a,{jacket:0xd8dce8,tie:0x14141a})}];
  const star=(k,i,x,z,yaw,pose,y)=>{const s=STARS[i%STARS.length];k.o.snapSit=1;return addNpc(k.o,x,z,yaw||0,{pose:pose||'kneel',male:s.m,age:22+i%5,grade:'S',body:'fit',hair:s.h,look:Object.assign(faceTraits(s.m),{style:s.st,grade:'S',faceShape:'oval',noseShape:'normal',glasses:false,mole:null,freckles:false,eyeShape:'big',mouthShape:'smile'}),outfit:s.o(),y:y})};
  /* 무릎 꿇은 연예인 + 비추는 조명 + 바닥에 떨어진 선글라스 */
  const kneelStar=(k,i,x,z,yaw,y)=>{const y0=y||0;star(k,i,x,z,yaw,'kneel',y);const fx=Math.sin(yaw),fz=Math.cos(yaw);for(const s of[-1,1])k.B(.13,.03,.08,0x14141a,x+fx*.55+s*.09,y0+.02,z+fz*.55,{ns:true});k.B(.06,.02,.02,0x14141a,x+fx*.55,y0+.03,z+fz*.55,{ns:true})};
  const flashcam=(k,x,y,z)=>{const g=glow(.16,.16,.16,0xffffff,x,y,z,k.root);k.ticks.push(T=>g.visible=((T*.9+x*.7)%1)<.08)};
  /* ===== 새 바탕 장면 파일(05-24xx-novel-rooms*)이 함께 쓰는 짧은 도우미 =====
   * 예전엔 파일마다 복사해 두었다. 장면 쪽에서는 const {IN,OUT,rnd,out,mesh,cyl,label,run,fin,wrap}=window.VILKIT; 로 가져온다. */
  const nvRnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const nvRun=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const nvOut=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const nvMesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const nvCyl=(g,rt,rb,h,c,x,y,z)=>nvMesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const nvLabel=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);
  const nvFin=k=>{k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)}};
  const nvWrap=prefix=>(name,fn)=>{try{fn()}catch(e){console.warn(prefix+' '+name,e)}};
  return {rnd:nvRnd,run:nvRun,out:nvOut,mesh:nvMesh,cyl:nvCyl,label:nvLabel,fin:nvFin,wrap:nvWrap,seat,desk,cctv,ringlight,tripod,blinds,nightwin,bed,counter,cup,snack,bag,carton,sedan,STARS,star,kneelStar,flashcam,CAS,DARKC,SURG,RAG,RICH,IN,OUT,NIGHT,grp,CYL,BAN,beam,DARK,cry,beg,splat,cooler,bulb,cage,money,lam,put,wheel,lightbox,plate,van,reefer,moto,streetlamp,pole,vending,bins,acunit,pipe,cone,pallet,drum,clock,calendar,files,cooler2,rack,fan,exting,board,sofa,lowtable,exambed,medcab,xray,sink,scale,wheelchair,curtain};
})();
