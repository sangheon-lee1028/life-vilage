/* ===== 👨‍🍳 요리 4단계(헤드 셰프): 새로운 장소 =====
 * cook_menu_lab (4) 가을 코스 신메뉴 시식회 — 테스트 키친, 헤드 셰프가 핀셋으로 마지막 접시를 완성,
 *   뒤엔 팀 셰프들이 줄지어 서 있고, 앞 긴 시식 테이블엔 오너·소믈리에·매니저가 점수표를 들고 앉아 있다.
 *   칠판엔 코스 스케치, 벽엔 허브 정원, 히트램프 아래 7접시.
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('cook-more scene',e)}};
  const CHEF=c=>GKOUT(0xf4f4f0,0x2a2a32,{jacket:c||0xf4f4f0,cap:0xf4f4f0,shoe:0x1a1a1a});
  const FOOD=[[0xc8402a,0x3a8a4a],[0xe8c040,0x8a4a2a],[0x6a2a5a,0xe8e4d8],[0xf0a060,0x3a6a2a],[0x8a3a1a,0xd8b048],[0xe8e4d8,0xc8402a],[0x4a2a1a,0xf4d8a0]];

  /* ---------- 4: 가을 코스 신메뉴 시식회 ---------- */
  W(()=>{const k=init(GK('cook_menu_lab',18,13,4.4,0xd8d4cc,0xf2eee6,0x6a5a4a,'concrete',{pos:[4.6,6.6,9.6],look:[-.8,1.1,-2.2]},{hemi:1,sun:.5},0xf2eee6,{x:-.6,y:0,z:-2.9,yaw:0}));const{B,zb}=k;
    /* 뒷벽: 코스 스케치 칠판 */
    canvasPlane(6,2.4,600,240,(c,w,h)=>{c.fillStyle='#1e2a24';c.fillRect(0,0,w,h);c.strokeStyle='#c8a060';c.lineWidth=8;c.strokeRect(4,4,w-8,h-8);
      c.fillStyle='#f4f0e0';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('가을 코스 · 신메뉴 시식회',w/2,42);
      const names=['전채','수프','생선','셔벗','메인','디저트'];
      names.forEach((n,i)=>{const x=60+i*96,y=130;c.strokeStyle='#f4f0e0';c.lineWidth=3;c.beginPath();c.arc(x,y,34,0,PI*2);c.stroke();
        c.fillStyle=['#e86a4a','#e8c040','#8ab8e8','#c8e8a0','#a0522d','#f0a0c0'][i];c.beginPath();c.arc(x,y,16,0,PI*2);c.fill();
        c.fillStyle='#f4f0e0';c.font="20px 'Malgun Gothic',sans-serif";c.fillText(n,x,y+60)});
      c.fillStyle='#ffd447';c.font="bold 18px 'Malgun Gothic',sans-serif";c.fillText('★ 헤드 셰프 최종 확인',w-120,h-14)},k.root,-2.4,2.6,zb+.05);
    /* 오른쪽 뒷벽: 허브 정원 */
    B(3.4,2.4,.2,0x6a4a2a,4.6,2.2,zb+.12);const herbs=[];
    for(let r=0;r<4;r++)for(let i=0;i<7;i++){const h=SPH(k,.2,[0x3a8a3a,0x5aa84a,0x2a6a3a,0x7ab85a][(r+i)%4],3.2+i*.47,1.3+r*.58,zb+.32);h.scale.set(1,.8,.6);herbs.push(h)}
    k.sign('HERB GARDEN',4.6,3.6,zb+.24,2.2,.36,'#f4f0e0','#2a3a2a',22);
    /* 패스 카운터 (헤드 셰프 쪽) · 히트램프 · 접시 7개 */
    B(7.6,.94,1.1,0xb8bcc4,-.8,.47,-2.1);B(7.8,.06,1.2,0xe8eaee,-.8,.97,-2.1);
    const lamps=[];for(let i=0;i<4;i++){const x=-3.8+i*2;B(.04,.6,.04,0x8a8a92,x,3.4,-1.7,{ns:true});B(1.2,.08,.26,0x3a3a42,x,3.08,-1.7);lamps.push(G(k,1,.03,.2,0xff9a4a,x,3.02,-1.7))}
    k.lamp(-.8,2.2,-1.6,0xffc890,.8,7);
    const dish=(x,y,z,i)=>{CYL(k,.24,.2,.04,0xfafaf6,x,y,z);const f=FOOD[i%FOOD.length];const a=SPH(k,.08,f[0],x-.04,y+.06,z);a.scale.set(1,.6,1);SPH(k,.04,f[1],x+.07,y+.05,z+.04);B(.12,.01,.02,0x3a8a3a,x,y+.03,z-.1,{ns:true});return a};
    const plates=[];for(let i=0;i<7;i++)plates.push(dish(-4.2+i*1.15,1.02,-2,i));
    /* 마지막 접시 (헤드 셰프 앞) — 핀셋 위 소스 방울이 반짝 */
    const drop=G(k,.05,.05,.05,0xc8402a,-.6,1.24,-2.1);
    /* 팀 셰프 줄: 헤드 셰프 뒤 한 줄로 서서 기다린다 */
    for(let i=0;i<6;i++){const x=-4.6+i*1.5;if(Math.abs(x+.6)<.8)continue;k.npc(x,-3.3,0,'idle',i%3!==1,22+i*3,CHEF(i%2?0xf4f4f0:0xe8e4dc))}
    /* 뒤쪽 조리대: 김 나는 냄비 2개 */
    B(5,.9,.8,0x9a9ea6,-6.2,.45,zb+.8);const steam=[];
    for(const x of[-7.4,-5.6]){CYL(k,.32,.3,.4,0x7a7a82,x,1.1,zb+.8);for(let j=0;j<3;j++)steam.push({m:SPH(k,.2,0xffffff,x,1.4,zb+.8,0x505050,.4),x,ph:j/3})}
    /* 시식 테이블 (앞) · 흰 식탁보 · 접시 · 와인잔 · 점수표 */
    B(7,.06,1.3,0xfafaf6,-.2,.92,.4);B(7.1,.3,1.36,0xf4f2ec,-.2,.76,.4,{ns:true});
    for(const dx of[-3.2,3])for(const dz of[-.5,.5])B(.08,.88,.08,0x5a4a3a,-.2+dx,.44,.4+dz,{ns:true});
    const cards=[];const TASTER=[[0x2a2a32,true,58,'오너'],[0x6a1a2a,false,40,'소믈리에'],[0x3a4a6a,true,45,'매니저'],[0x5a5a4a,false,33,'파티시에'],[0x2a3a4a,true,50,'투자자']];
    TASTER.forEach(([c,m,a],i)=>{const x=-3+i*1.4;k.chair(x,1.35,0x4a3a2a);k.npc(x,1.35,PI,'sit',m,a,GKOUT(c,0x2a2a32));
      dish(x,.96,.1,i+2);const g=CYL(k,.05,.03,.18,0xe8f0f4,x+.36,1.04,.2);g.material.transparent=true;g.material.opacity=.6;
      const cd=new THREE.Group();cd.position.set(x-.34,.96,.42);k.root.add(cd);const CB=Bx(cd);CB(.24,.01,.32,0xfafaf0,0,0,0);
      for(let s=0;s<5;s++)CB(.035,.012,.035,s<4+(i%2)?0xffc830:0xc8c8c0,-.08+s*.04,.01,-.08);cards.push(cd)});
    k.sign('시식 평가표 · ★ 5점 만점',-.2,1.25,1.08,2,.24,'#3a2a1a','#fafaf0',14);
    /* 바닥 배너 */
    k.sign('HEAD CHEF · 테스트 키친',-6.6,3.2,zb+.06,3,.5,'#f4f0e0','#6a1a1a',26);
    k.plant(-8,zb+1.8);k.plant(8,zb+1.8);
    k.ticks.push(T=>{lamps.forEach((l,i)=>l.material.color.setHSL(.07,1,.55+.06*Math.sin(T*2+i)));
      drop.position.y=1.24-((T*.8)%1)*.2;drop.visible=((T*.8)%1)<.9;
      steam.forEach(s=>{const p=(T*.35+s.ph)%1;s.m.position.set(s.x+Math.sin(T+p*6)*.1,1.4+p*1.4,zb+.8);s.m.scale.setScalar(.6+p);s.m.material.opacity=.45*(1-p)});
      herbs.forEach((h,i)=>h.rotation.z=Math.sin(T*1.3+i)*.08);
      cards.forEach((c,i)=>c.rotation.x=-.2-Math.max(0,Math.sin(T*1.2+i*1.3))*.5);
      plates.forEach((p,i)=>p.rotation.y=T*.4+i)});
    GFIN(k)});
})();
