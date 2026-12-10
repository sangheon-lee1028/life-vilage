/* ===== 🎨 디자이너 2·3단계 장면 =====
 * design_moodboard : 무드보드 프레젠테이션 룸 — 벽 한 면을 채운 색 카드·로고 시안, 로고가 바뀌어 가는 프로젝션, 컬러칩 부채, 클라이언트 회의
 * design_popup     : 팝업 스토어 오픈 — 원색 패널로 지은 팝업 매장, 거대한 입체 도형, 네온 간판, 줄 선 손님들, 포토존과 풍선
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf (무드보드는 발표, 팝업은 손 흔들기). */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('design-mid scene',e)}};
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const PAL=['#ff5a5f','#ffb400','#00a699','#2a5ad8','#8a3ac8','#14141a','#f4f0e8','#ff8ab8'];

  /* ===================== 무드보드 프레젠테이션 룸 ===================== */
  W(()=>{const k=init(GK('design_moodboard',16,12,5.4,0xd8c8a8,0xf4f2ee,0xe0d8c8,'wood',{pos:[7.4,5.2,8.4],look:[-.6,2,-2.6]},{hemi:1,sun:.55},0xf4f2ee,{x:-1.2,y:0,z:-6+.3+2,yaw:0}));const{B,M,zb}=k;
    /* 벽 한 면의 무드보드: 색 카드 · 사진 · 로고 시안 (조금씩 흔들림) */
    B(10.6,3.6,.08,0xfafafa,-.6,2.5,zb+.04,{ns:true});
    const cards=[];for(let r=0;r<3;r++)for(let c=0;c<7;c++){const i=r*7+c,x=-5.2+c*1.5,y=1.35+r*1.15;
      canvasPlane(1.25,.95,125,95,(cx,w,h)=>{const a=PAL[i%8],b=PAL[(i*3+2)%8];cx.fillStyle=a;cx.fillRect(0,0,w,h);
        if(i%3===0){cx.fillStyle=b;cx.beginPath();cx.arc(w/2,h/2,h*.32,0,PI*2);cx.fill()}
        else if(i%3===1){cx.fillStyle=b;cx.fillRect(w*.15,h*.2,w*.7,h*.18);cx.fillRect(w*.15,h*.5,w*.45,h*.14)}
        else{cx.fillStyle='#fff';cx.font=`bold ${h*.42}px 'Malgun Gothic',sans-serif`;cx.textAlign='center';cx.fillText(['Aa','가','★','◆'][i%4],w/2,h*.66)}},k.root,x,y,zb+.1);cards.push(CPS[CPS.length-1])}
    for(let i=0;i<9;i++)B(.18,.18,.02,[0xffd23f,0xff8ab8,0x8ad8ff][i%3],-5+i*1.2,3.95,zb+.12,{ns:true});   // 압정 메모
    /* 왼쪽 벽 프로젝션: 로고가 세 단계로 바뀌어 간다 */
    const st={t:0};canvasPlane(4.6,2.6,460,260,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#f4f0e8';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('BRAND RENEWAL',24,40);
      const step=Math.floor(st.t/2.5)%3;for(let i=0;i<3;i++){const x=70+i*150,on=i<=step;c.globalAlpha=on?1:.25;c.fillStyle=PAL[[0,2,4][i]];
        if(i===0){c.fillRect(x-40,110,80,80)}else if(i===1){c.beginPath();c.arc(x,150,44,0,PI*2);c.fill()}else{c.beginPath();c.moveTo(x,100);c.lineTo(x+48,190);c.lineTo(x-48,190);c.closePath();c.fill()}
        c.fillStyle='#f4f0e8';c.font="16px 'Malgun Gothic',sans-serif";c.fillText(['1차 시안','2차 시안','최종'][i],x-26,230)}c.globalAlpha=1},k.root,-7.9,2.6,-1.2,PI/2);const proj=CPS[CPS.length-1];
    G(k,.1,.1,.1,0xffffff,0,4.9,-1.2);
    /* 회의 테이블 + 노트북 + 컬러칩 부채 + 시제품 */
    B(5.6,.08,1.8,0xfafafa,.4,.78,.8);for(const [dx,dz] of[[-2.6,-.8],[2.6,-.8],[-2.6,.8],[2.6,.8]])B(.08,.76,.08,0x9a9a9a,.4+dx,.38,.8+dz,{ns:true});
    for(const x of[-1.4,.8,2.4]){B(.55,.03,.38,0xc8c8cc,x,.83,1.2,{ns:true});const s=B(.55,.36,.03,0x2a2a32,x,1.0,1.02,{ns:true});s.rotation.x=-.25;G(k,.48,.28,.01,0x8ad8ff,x,1.02,1.04)}
    const fan=new THREE.Group();fan.position.set(-.2,.84,.5);k.root.add(fan);for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.06,.01,.5),new THREE.MeshLambertMaterial({color:new THREE.Color().setHSL(i/10,.75,.55)}));b.position.set(Math.sin(i*.16)*.25,i*.004,-Math.cos(i*.16)*.25+.25);b.rotation.y=i*.16;fan.add(b)}
    B(.3,.5,.3,0xff5a5f,1.6,1.07,.4);SPH(k,.18,0x00a699,2.0,.98,.5);B(.4,.12,.25,0x2a5ad8,2.4,.88,.4);   // 패키지 시제품
    for(const x of[-1.4,.8,2.4])k.chair&&k.chair(x,2.0,0x3a3a46);
    k.npc(-1.4,2.0,PI,'sit',true,38,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x2a2a3a,tie:0x8a2a3a}));k.npc(.8,2.0,PI,'sit',false,34,GKOUT(0xf0a8c0,0x3a3a46));k.npc(2.4,2.0,PI,'sit',true,29,GKOUT(0x14141a,0x2a2a2a));
    /* 펜던트 조명 · 화분 */
    for(const x of[-1.4,.8,2.4]){B(.02,1.4,.02,0x2a2a2a,x,4.7,.8,{ns:true});const s=k.M(new THREE.ConeGeometry(.3,.3,16),0x14141a,x,3.95,.8);G(k,.2,.04,.2,0xfff4d8,x,3.82,.8)}
    k.plant(6.8,zb+.7,1.1);k.plant(-7.2,4.4,1);
    k.sign('2분기 브랜드 리뉴얼 · 최종 보고',3.6,4.6,zb+.1,4.2,.6,'#14141a','#f4f0e8',30);
    k.ticks.push(T=>{st.t=T;proj.run&&(Math.floor(T*4)%2===0)&&proj.run();cards.forEach((c,i)=>{if(c.mesh)c.mesh.position.z=zb+.1+Math.sin(T*1.3+i)*.01});fan.rotation.y=Math.sin(T*.6)*.3});GFIN(k)});

  /* ===================== 팝업 스토어 오픈 ===================== */
  W(()=>{const k=init(GK('design_popup',30,22,12,0xd8d4cc,0xb8d8f0,0xc8c4bc,'stone',{pos:[12,7.6,15],look:[-1,3,-3]},{hemi:1,sun:.7},0xb8d8f0,{x:3.2,y:0,z:1.2,yaw:-.6}));const{B,M,zb}=k;OPEN(k,'#6ab0e8','#e0f0fa');
    /* 원색 패널로 지은 팝업 매장 */
    const SX=-3,SZ=-6;B(12,6,6,0xf4f0e8,SX,3,SZ);
    [[0xff5a5f,-4.5],[0xffb400,-1.5],[0x00a699,1.5],[0x2a5ad8,4.5]].forEach(([c,dx])=>B(2.9,5.6,.2,c,SX+dx,2.9,SZ+3.05,{ns:true}));
    B(3,3.4,.24,0x14141a,SX,1.7,SZ+3.12,{ns:true});G(k,2.6,3,.05,0xfff4d8,SX,1.6,SZ+3.2);    // 열린 입구 안쪽 불빛
    /* 네온 간판 (깜빡이며 색이 돈다) */
    const neon=[];'POP-UP'.split('').forEach((ch,i)=>{const m=G(k,.9,1,.12,0xff3a8a,SX-3.2+i*1.3,6.8,SZ+3.1);neon.push(m)});
    k.sign('SEOUL DESIGN POP-UP · 오늘 오픈',SX,5.5,SZ+3.2,8,.8,'#14141a','#ffe27a',44);
    /* 거대한 입체 도형 조형물 */
    const cube=M(new THREE.BoxGeometry(2.2,2.2,2.2),0xffb400,6.2,1.6,-4.2,0x3a2a00);cube.rotation.set(.5,.6,0);
    const ball=SPH(k,1.4,0xff5a5f,9,1.4,-1.2,0x3a0a0a);
    const ring=M(new THREE.TorusGeometry(1.3,.35,12,32),0x2a5ad8,8.4,3.6,-5.4,0x0a1a3a);
    /* 포토존: 꽃 벽 + 링 조명 */
    B(3.6,3,.2,0xf4f0e8,-11,1.5,-2,{ns:true});for(let i=0;i<40;i++)SPH(k,.2,[0xff8ab8,0xffffff,0xffd23f,0xff5a5f][i%4],-12.6+(i%10)*.36,.4+Math.floor(i/10)*.7,-1.85,[0x4a1a2a,0x2a2a2a,0x4a3a0a,0x4a0a0a][i%4]);
    const rl=M(new THREE.TorusGeometry(.7,.06,8,32),0xffffff,-9,1.8,0,0xffffff);rl.rotation.y=PI/2;
    /* 줄 선 손님들 + 쇼핑백 + 풍선 */
    const q=[];for(let i=0;i<14;i++)q.push({x:-1+i*.9,z:-1.6-Math.sin(i*.5)*.4,yaw:-PI/2+(i%3)*.2,top:[0xf4f4f6,0xff8ab8,0x2a5ad8,0x14141a,0xffb400,0x00a699][i%6],bottom:[0x3a4256,0x2a2a2a,0xd8c8a8][i%3],ph:i});
    PEOPLE(k,q,{anim:'wave'});
    for(let i=0;i<5;i++)k.npc(-6+i*1.4,1.6+(i%2)*.8,PI*.9,'wave',i%2===0,22+i*3,GKOUT([0xff5a5f,0xf4f4f6,0x2a5ad8,0xffb400,0x14141a][i],0x3a4256));
    const bl=[];for(let i=0;i<12;i++){const x=SX-5.6+(i%6)*2.2+(i>5?1:0),y=7.6+(i%3)*.5;B(.02,y-5.8,.02,0xd8d8d8,x,5.8+(y-5.8)/2,SZ+3.3,{ns:true});bl.push({m:SPH(k,.35,[0xff5a5f,0xffb400,0x00a699,0x2a5ad8,0xff8ab8][i%5],x,y,SZ+3.3),y,i})}
    B(.4,.5,.15,0xffb400,4,.6,1.6,{ns:true});B(.4,.5,.15,0x2a5ad8,4.4,.6,1.6,{ns:true});
    GCONF(k,{n:90,x:SX,w:14,z:-2,d:8,h:9,pal:[0xff5a5f,0xffb400,0x00a699,0x2a5ad8,0xffffff]});
    k.ticks.push(T=>{neon.forEach((m,i)=>{m.material.color.setHSL(((T*.2)+i*.08)%1,.9,.55);m.visible=Math.sin(T*3+i)>-.85});cube.rotation.y=.6+T*.4;ring.rotation.x=T*.6;ball.position.y=1.4+Math.abs(Math.sin(T*1.5))*.4;
      bl.forEach(b=>{b.m.position.y=b.y+Math.sin(T*1.2+b.i)*.15})});GFIN(k)});
})();
