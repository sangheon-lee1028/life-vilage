/* ===== 🎩 마술사 1 · 3 · 5단계 전용 =====
 * magic_cvs     (1) 새벽 편의점 앞 카드 마술 — 형광 간판 아래 파라솔 테이블, 공중으로 부채꼴처럼 날아오르는 카드, 놀란 야간 알바 친구들, 컵라면
 * magic_mirror  (3) 거울 미로 무대 '분신술' — 끝없이 비치는 거울 기둥 사이 여러 명의 마술사, 공중에 뜬 장미, 보라 연기, 놀란 관객
 * magic_vanish  (5) 세계가 지켜본 '탑 사라지기' 대마술 — 밤바다 너머 거대한 탑 앞 붉은 장막, 장막이 오르면 탑이 사라졌다 다시 나타난다, 탐조등 · 헬기 · 중계 · 불꽃
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('magic-more scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const CARD=(k)=>{const m=canvasPlane(.24,.34,24,34,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#c8283a';c.strokeRect(1,1,w-2,h-2);c.fillStyle='#c8283a';c.font="bold 14px serif";c.fillText('♥',6,22)},k.root,0,0,0);m.material.side=THREE.DoubleSide;return m};
  const TUX=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0xc8283a});

  /* ===================== 🏪 새벽 편의점 앞 카드 마술 (1) ===================== */
  W(()=>{const k=init(GK('magic_cvs',22,16,6,0x5a5a62,0x0a0e1e,0x3a3a42,'concrete',{pos:[5,2.6,5.4],look:[-.8,1.3,-1.4]},{hemi:.5,sun:.08},0x05060e,{x:.2,y:0,z:.2,yaw:.6}));const{B,M,zb}=k;
    OPEN(k,['#02030a','#0a1030','#1a1a3a']);
    /* 편의점 (환한 유리 · 간판 · 진열대) */
    B(12,4,.3,0xe8e8ec,-1,2,-4.6);const win=G(k,10,2.4,.05,0xf4fcff,-1,1.6,-4.4);k.sign('24시 편의점',-1,3.6,-4.42,4,.6,'#fff','#2a8a4a',30);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)B(1.6,.08,.4,[0xff8a3a,0x3a8ae8,0xf4d23a,0x3aa86a][(i+j)%4],-5+i*2.6,.8+j*.5,-4.7,{ns:true});
    /* 파라솔 테이블 · 컵라면 · 의자 */
    B(1.6,.06,1,0xf4f4f0,0,.75,-.6);B(.08,.75,.08,0x8a8a92,0,.37,-.6,{ns:true});B(.06,2.4,.06,0xd8d8d0,0,1.2,-.6,{ns:true});k.M(new THREE.ConeGeometry(1.8,.7,8),0x3a8a5a,0,2.5,-.6,0x0a2a0a);
    for(let i=0;i<3;i++)k.M(new THREE.CylinderGeometry(.12,.09,.18,10),0xf4f0e8,-.5+i*.4,.87,-.7,0x202020);const steam=[];for(let i=0;i<3;i++)steam.push({m:SPH(k,.08,0xffffff,0,0,0,0x404040,.4),ph:i/3,x:-.5+i*.4});
    /* 놀란 친구들 (야간 알바 조끼) */
    [[-1.4,-1.2,.9],[1.4,-1.4,-.9],[.4,-2,0]].forEach(([x,z,y],i)=>k.npc(x,z,y,i===2?'cheers':'wave',i!==1,20+i,GKOUT(0x2a8a4a,0x2a2a38,{jacket:0x2a8a4a})));
    /* 부채꼴로 날아오르는 카드 + 공중에 멈춘 한 장 (반짝) */
    const cards=[];for(let i=0;i<20;i++)cards.push({m:CARD(k),ph:i/20});const star=[];for(let i=0;i<8;i++)star.push(G(k,.06,.06,.06,0xffe8a0,0,0,0));
    /* 가로등 · 오토바이 · 고양이 */
    B(.1,4,.1,0x3a3a42,4.4,2,-2.6,{ns:true});G(k,.5,.2,.5,0xfff0c8,4.4,4,-2.6);const lp=new THREE.PointLight(0xfff0c8,.8,8);lp.position.set(4.4,3.6,-2.6);k.root.add(lp);
    const bike=new THREE.Group();bike.position.set(-5,0,-1);k.root.add(bike);Bx(bike)(1.6,.5,.4,0xc8283a,0,.7,0);for(const x of[-.6,.6]){const w=new THREE.Mesh(new THREE.TorusGeometry(.3,.08,6,16),new THREE.MeshLambertMaterial({color:0x14141a}));w.position.set(x,.35,0);bike.add(w)}
    k.ticks.push(T=>{const q=(T*.3)%1;cards.forEach((o,i)=>{const a=-PI*.15+o.ph*PI*1.3,r=.6+Math.sin(q*PI)*1.6;o.m.position.set(.2+Math.cos(a)*r,1.2+Math.sin(a)*r*.8+Math.sin(q*PI)*.6,-.2);o.m.rotation.set(0,T*3+i,a);o.m.visible=q<.85});
      star.forEach((s,i)=>{const a=T*2+i/8*PI*2;s.position.set(.2+Math.cos(a)*.3,2.2+Math.sin(a)*.3,-.2);s.visible=q>.4&&q<.85});steam.forEach(o=>{const p=(T*.4+o.ph)%1;o.m.position.set(o.x,.95+p*.6,-.7);o.m.material.opacity=.4*(1-p)});win.material.color.setHSL(.55,.3,.92+.04*Math.sin(T*9))});GFIN(k)});

  /* ===================== 🪞 거울 미로 무대 '분신술' (3) ===================== */
  W(()=>{const k=init(GK('magic_mirror',28,22,10,0x14101e,0x0a0814,0x1e182a,'tile',{pos:[4.2,4.2,8],look:[0,1.9,-1.5],keep:1},{hemi:.5,sun:.1},0x05040a,{x:0,y:.6,z:.5,yaw:0}));const{B,M,zb}=k;
    B(28,.2,22,0x05040a,0,10,0,{ns:true});
    /* 무대 · 거울 기둥 8개 (은빛 · 빛 반사 띠) */
    B(14,.6,8,0x1e182a,0,.3,-3);G(k,14,.04,.1,0xb86aff,0,.62,1);
    const mirrors=[];for(let i=0;i<8;i++){const a=i/8*PI*2;const x=Math.cos(a)*4.6,z=-3+Math.sin(a)*2.6;const m=k.M(new THREE.BoxGeometry(1.4,4.6,.1),0xd8e0f0,x,2.9,z,0x3a3a5a);m.rotation.y=-a+PI/2;const s=G(k,.08,4.4,.12,0xffffff,x,2.9,z);s.rotation.y=-a+PI/2;mirrors.push({m,s,ph:i})}
    /* 분신들 (같은 옷의 마술사가 거울마다 비친다) */
    const clones=[];for(let i=0;i<6;i++){const a=i/6*PI*2+PI/6;const p=addNpc(k.o,Math.cos(a)*3.2,-3+Math.sin(a)*1.8,-a+PI/2,{job:'마술사',pose:'wave',y:.6,age:30,male:true,outfit:TUX()});clones.push({p,a})}
    /* 공중에 뜬 장미 · 보라 연기 · 비둘기 */
    const rose=new THREE.Group();k.root.add(rose);const bud=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshLambertMaterial({color:0xd8102a,emissive:0x400008}));bud.scale.y=1.3;rose.add(bud);const stem=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.7,6),new THREE.MeshLambertMaterial({color:0x2a8a3a}));stem.position.y=-.4;rose.add(stem);
    const smoke=[];for(let i=0;i<16;i++)smoke.push({m:SPH(k,.8,0x8a5ad8,0,0,0,0x2a0a4a,.35),ph:i/16});
    const doves=[];for(let i=0;i<5;i++){const g=new THREE.Group();k.root.add(g);Bx(g)(.3,.16,.16,0xffffff,0,0,0);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);Bx(wl)(.2,.02,.36,0xffffff,0,0,.18);Bx(wr)(.2,.02,.36,0xffffff,0,0,-.18);doves.push({g,wl,wr,ph:i/5})}
    /* 관객 (놀라서 들썩) · 조명 빔 · 간판 */
    const aud=[];for(let r=0;r<6;r++)for(let c=0;c<16;c++)aud.push({x:-10.5+c*1.4,z:3.4+r*1.5,yaw:PI,top:[0x14141a,0xb86aff,0xf4f4f0,0x3a4a6a][(c+r)%4],bottom:0x14141a,ph:c*.4+r});PEOPLE(k,aud,{anim:'cheer'});
    const beams=[];for(let i=0;i<6;i++)beams.push(GBEAM(k,-7.5+i*3,9,-3,[0xb86aff,0x6ad0ff,0xffffff][i%3],10,1.4));
    k.sign('거울 미로 쇼 「일곱 개의 나」',0,8.4,zb+.2,10,.9,'#d8b8ff','#05040a',40);
    k.ticks.push(T=>{clones.forEach((c,i)=>{const a=c.a+T*.3;c.p.g.position.set(k.o.cx+Math.cos(a)*3.2,.6,-3+Math.sin(a)*1.8);c.p.g.rotation.y=-a+PI/2;c.p.g.visible=Math.sin(T*1.4+i*1.1)>-.6});
      mirrors.forEach(o=>{o.s.position.y=2.9+Math.sin(T*2+o.ph)*1.6;o.m.material.emissive.setHSL(.75,.5,.12+.08*Math.sin(T*1.5+o.ph))});rose.position.set(Math.sin(T*.7)*1.2,2.6+Math.sin(T*1.3)*.3,-1.4);rose.rotation.y=T;
      smoke.forEach(o=>{const q=(T*.15+o.ph)%1;o.m.position.set(Math.cos(o.ph*30)*q*6,.8+q*.6,-3+Math.sin(o.ph*30)*q*3);o.m.scale.setScalar(1+q*2);o.m.material.opacity=.35*(1-q)});
      doves.forEach(o=>{const a=T*.6+o.ph*PI*2;o.g.position.set(Math.cos(a)*5,6+Math.sin(T+o.ph*9)*.6,-3+Math.sin(a)*3);o.g.rotation.y=-a-PI/2;const f=Math.sin(T*12+o.ph*9)*.7;o.wl.rotation.x=f;o.wr.rotation.x=-f});beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.7+i)*.4)});GFIN(k)});

  /* ===================== 🗼 세계가 지켜본 '탑 사라지기' 대마술 (5) ===================== */
  W(()=>{const k=init(GK('magic_vanish',90,70,50,0x2a2a32,0x02030a,0x1a1a22,'concrete',{pos:[16,6.4,16],look:[-2,15,-40]},{hemi:.4,sun:.08},0x02030a,{x:0,y:2,z:8,yaw:0}));const{B,M}=k;
    OPEN(k,['#01020a','#060a24','#14143a']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 밤바다 · 건너편 도시 불빛 · 별 */
    const sea=k.M(new THREE.PlaneGeometry(400,200),0x04081a,0,-.2,-60,0x020410);sea.rotation.x=-PI/2;for(let i=0;i<60;i++){const x=-120+i*4,h=4+(i*7)%16;B(3,h,3,0x0a0c18,x,h/2,-110,{ns:true});G(k,.6,.4,.05,0xffd88a,x,h*.6,-108.4)}
    for(let i=0;i<150;i++)G(k,.25,.25,.25,0xffffff,-100+(i*37)%200,30+((i*13)%50),-130-(i%5));
    /* 거대한 탑 (철골 격자 · 불빛) — 사라졌다 나타남 */
    const tower=new THREE.Group();tower.position.set(0,0,-50);k.root.add(tower);const TB=Bx(tower);for(let i=0;i<10;i++){const w=10-i*.9,y=i*5;for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=TB(.5,5.2,.5,0x8a7a5a,dx*w/2,y+2.6,dz*w/2,{ns:true})}TB(w,.4,.4,0x8a7a5a,0,y+5,-w/2,{ns:true});TB(w,.4,.4,0x8a7a5a,0,y+5,w/2,{ns:true});TB(.4,.4,w,0x8a7a5a,-w/2,y+5,0,{ns:true});TB(.4,.4,w,0x8a7a5a,w/2,y+5,0,{ns:true})}
    TB(1,8,1,0x8a7a5a,0,54,0);const tl=[];for(let i=0;i<40;i++){const y=i*1.3,w=(10-y/5*.9)/2;const l=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),new THREE.MeshBasicMaterial({color:0xffd88a}));l.position.set((i%2?1:-1)*w,y,(i%4<2?1:-1)*w);tower.add(l);tl.push(l)}const top=new THREE.Mesh(new THREE.SphereGeometry(.8,10,8),new THREE.MeshBasicMaterial({color:0xff3a3a}));top.position.y=58;tower.add(top);
    /* 붉은 거대 장막 (틀 + 오르내리는 천) */
    for(const x of[-14,14])B(1.4,66,1.4,0xd8b048,x,33,-40);B(30,2,1.6,0xd8b048,0,66,-40);
    const cur=new THREE.Mesh(new THREE.PlaneGeometry(27,64,20,1),new THREE.MeshLambertMaterial({color:0xa8101a,emissive:0x300004,side:THREE.DoubleSide}));cur.position.set(0,32,-39.6);k.root.add(cur);const cb=cur.geometry.attributes.position.array.slice();
    /* 무대 (주인공) · 탐조등 · 헬기 · 중계 카메라 · 관중 · 불꽃 */
    B(14,1.6,8,0x14141a,0,.8,8);G(k,14.2,.06,.1,0xd8b048,0,1.62,12);
    const sl=[];for(let i=0;i<8;i++){const b=GBEAM(k,-28+i*8,30,-20,0xf4f0ff,60,5);b.material.opacity=.07;b.geometry.rotateX(PI);sl.push(b)}
    const helis=[];for(let i=0;i<2;i++){const g=new THREE.Group();k.root.add(g);Bx(g)(3,1.1,1.2,0x14141a,0,0,0);const r=new THREE.Group();r.position.y=.8;g.add(r);Bx(r)(6,.05,.2,0x2a2a2a,0,0,0);Bx(r)(.2,.05,6,0x2a2a2a,0,0,0);const l=G(k,.3,.3,.3,0xff2a2a,0,0,0);g.add(l);l.position.set(-1.4,-.4,0);helis.push({g,r,l,ph:i*PI})}
    for(const x of[-10,10]){B(.06,2.4,.06,0x2a2a2a,x,1.2,16,{ns:true});B(.8,.6,1.2,0x14141a,x,2.6,16)}
    const crowd=[];for(let r=0;r<10;r++)for(let c=0;c<40;c++){const x=-40+c*2+(r%2),z=16+r*1.6;if(Math.abs(x)<8&&r<3)continue;crowd.push({x,z,yaw:PI,top:[0x14141a,0xf4f4f0,0xc8283a,0x3a4a6a,0xd8b048][(c+r)%5],bottom:0x14141a,ph:c*.3})}PEOPLE(k,crowd,{anim:'cheer'});
    const fw=[];for(let f=0;f<6;f++){const g=[];for(let i=0;i<30;i++)g.push(G(k,.6,.6,.6,[0xd8b048,0xff4a6a,0x4ad8ff,0xffffff,0xb86aff,0x4aff8a][f],0,0,0));fw.push({g,x:-40+f*16,y:50+(f%2)*8,z:-60,ph:f*.17})}
    const cap=k.sign('세계 생중계 · 「탑이 사라진다」',0,4.4,12.1,10,.9,'#f4e8a0','#02030a',40);
    const st={t:0};
    k.ticks.push(T=>{st.t=T;const q=(T*.06)%1;
      /* 장막: 0~.2 내려와 있음(탑 가림) → .2~.35 올라감 → .35~.6 탑 없음 → .6~.75 내려옴 → .75~ 다시 올라가며 탑 등장 */
      let up=q<.2?0:q<.35?(q-.2)/.15:q<.6?1:q<.7?1-(q-.6)/.1:q<.85?0:(q-.85)/.15;cur.scale.y=1-up*.95;cur.position.y=66-(64*(1-up*.95))/2;
      tower.visible=!(q>.25&&q<.88);const p=cur.geometry.attributes.position;for(let j=0;j<p.count;j++){const x=cb[j*3];p.array[j*3+2]=Math.sin(x*.4+T*1.4)*.6}p.needsUpdate=true;
      tl.forEach((l,i)=>l.visible=Math.sin(T*3+i)>-.5);top.visible=Math.floor(T*2)%2===0;sl.forEach((b,i)=>{b.rotation.z=Math.sin(T*.4+i)*.5;b.rotation.x=Math.cos(T*.3+i)*.2});
      helis.forEach(o=>{const a=T*.2+o.ph;o.g.position.set(Math.cos(a)*40,40,-30+Math.sin(a)*20);o.g.rotation.y=-a;o.r.rotation.y=T*20;o.l.visible=Math.floor(T*2)%2===0});
      const showFw=q>.35&&q<.6||q>.85;fw.forEach(o=>{const pp=((T*.4+o.ph)%1);o.g.forEach((m,i)=>{const a=i/30*PI*2;m.position.set(o.x+Math.cos(a)*pp*10,o.y+Math.sin(a)*pp*10-pp*pp*4,o.z);m.visible=showFw&&pp<.85;m.scale.setScalar(1-pp*.6)})});
      cap.visible=Math.floor(T/3)%2===0});GFIN(k)});
})();
