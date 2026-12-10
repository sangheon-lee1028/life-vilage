/* ===== 미용사 장면 5개: 샴푸대·뒷정리(1~2) · 마감 후 마네킹 연습(1~2) · 웨딩 헤어(3~5) · 패션쇼 백스테이지 헤어팀(3~5) · 내 뷰티 브랜드 런칭(5) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const STY=(c)=>GKOUT(0x14141a,0x14141a,{jacket:c||0x14141a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const mirror=(k,x,z,w,lights)=>{const{B}=k;B(w+.2,1.8,.1,0x2a2a32,x,1.9,z,{ns:true});B(w,1.6,.06,0xcfe8f8,x,1.9,z+.06,{ns:true});if(lights)for(let i=0;i<Math.round(w/.4);i++){glow(.14,.14,.06,0xfff4c8,x-w/2+.2+i*.4,2.8,z+.1,k.root);glow(.14,.14,.06,0xfff4c8,x-w/2+.2+i*.4,1,z+.1,k.root)}};
  const salonChair=(k,x,z,c)=>{const{B}=k;B(.7,.1,.7,c||0x14141a,x,.55,z);B(.7,.8,.12,c||0x14141a,x,.95,z+.32);B(.1,.5,.1,0x8a8a94,x,.27,z,{ns:true})};

  /* ===== 🚿 1~2단계: 샴푸대·뒷정리 — 작은 동네 미용실의 스태프 하루 ===== */
  (function(){
    const k=init(GK('hair_shampoo',16,12,5,0xe8e0d8,0xf6efe8,0xd8a8b8,'wood',{pos:[7.5,5,7],look:[0,1.1,-1.4]},{hemi:1,sun:.5},0xf6efe8));const{B,M,zb}=k;
    k.sign('동네 미용실 ‹예쁨›',0,4,zb+.2,4.4,.6,'#fff','#d8789a',26);
    for(let i=0;i<2;i++){const x=-3+i*2.4;B(1,.9,.8,0x2a2a32,x,.45,zb+1);k.M(new THREE.CylinderGeometry(.35,.3,.2,12),0xf4f4f4,x,1,zb+.8);B(.8,.5,1.2,0x2a2a32,x,.55,zb+2)}
    k.npc(-3,zb+2.3,PI,'sit',false,40,GKOUT(0xf4f4f6,0x3a3a4a));k.npc(-3,zb+.2,0,'stir',false,20,STY(0xd8789a));
    const foam=[];for(let i=0;i<8;i++)foam.push(G(.12,.12,.12,0xffffff,-3,1.2,zb+1,k.root));
    for(let i=0;i<2;i++){mirror(k,2+i*2,zb+.2,1.4,false);salonChair(k,2+i*2,zb+1.4)}
    k.npc(2,zb+1.4,PI,'sit',true,35,GKOUT(0x6a8aa8,0x2a2a32));k.npc(2.6,zb+2.1,PI*1.2,'idle',false,32,STY(0x14141a));
    for(let i=0;i<14;i++)B(.12,.02,.04,[0x2b1d14,0x6a3d1e,0x14141a][i%3],1+((i*37)%30)/10,.02,-1+((i*17)%20)/10,{ns:true});
    const broom=grp(k,2.6,0,0);Bx(broom)(.05,1.4,.05,0xc8a060,0,.8,0,{ns:true});Bx(broom)(.5,.2,.1,0x3a3a3a,0,.1,0,{ns:true});k.npc(3.2,.4,-PI/2,'idle',true,19,STY(0xd8789a));
    B(.06,1.4,1.6,0x8a8a94,-6.6,1.2,1,{ns:true});for(let i=0;i<6;i++)B(.06,.5,.3,[0xf4f4f4,0xd8789a,0xf4e8d0][i%3],-6.55,1.4,.4+i*.25,{ns:true});
    k.lamp(0,4,0,0xfff4f0,.8,14);
    k.ticks.push((T)=>{foam.forEach((f,i)=>{const u=((T*.5+i/8)%1);f.position.set(-3+Math.sin(i*2+T)*.3,1.15+u*.5,zb+1+Math.cos(i)*.2);f.scale.setScalar(1-u*.6)});broom.rotation.z=Math.sin(T*3)*.4;broom.position.x=2.6+Math.sin(T*.8)*.8});
    GFIN(k);
  })();

  /* ===== ✂️ 1~2단계: 마감 후 마네킹 커트 연습 — 불 꺼진 미용실, 혼자 남은 밤 ===== */
  (function(){
    const k=init(GK('hair_practice',14,11,5,0xd8d0c8,0x3a3a4a,0x6a5a6a,'wood',{pos:[6.5,4.4,6],look:[0,1.3,-1.4]},{hemi:.4,sun:.15},0x14141e));const{B,M,zb}=k;
    mirror(k,0,zb+.2,2,true);B(1.6,.08,.6,0xf4f4f6,0,1,zb+.6);
    const head=grp(k,0,1.4,zb+.9);Bx(head)(.36,.44,.36,0xf0c8a0,0,0,0,{ns:true});const hair=Bx(head)(.42,.3,.42,0x3a2418,0,.2,-.02,{ns:true});Bx(head)(.08,.4,.08,0x8a8a94,0,-.4,0,{ns:true});
    const cut=[];for(let i=0;i<10;i++)cut.push(G(.06,.02,.12,0x3a2418,0,0,0,k.root));
    k.npc(.9,zb+1.8,face(.9,zb+1.8,0,zb+.9),'paint',false,21,STY(0xd8789a));
    k.win(4,2.2,zb+.18,2.4,1.8,0x1a2a4a);G(.3,.3,.04,0xfff4c8,4.6,2.8,zb+.25,k.root);
    k.sign('CLOSED',-4,2.6,zb+.2,1.6,.5,'#fff','#8a1a2a',22);k.lamp(0,2.6,zb+1.4,0xffe8c0,1,6);
    for(let i=0;i<4;i++)salonChair(k,-4+i*2.6,2,0x2a2a32);
    k.ticks.push((T)=>{hair.scale.y=1-((T*.05)%1)*.4;cut.forEach((c,i)=>{const u=((T*.4+i/10)%1);c.position.set(Math.sin(i*2.4)*.3,1.6-u*.9,zb+.9+Math.cos(i*2.4)*.3);c.rotation.z=T+i})});
    GFIN(k);
  })();

  /* ===== 👰 3~5단계: 웨딩 헤어·메이크업 — 호텔 브라이덜 룸, 거울 앞 신부 ===== */
  (function(){
    const k=init(GK('hair_bridal',22,15,6,0xf4ece4,0xfbf4f0,0xd8b8a8,'carpet',{pos:[11,6,10],look:[0,1.5,-2.2]},{hemi:1,sun:.5},0xfbf4f0));const{B,M,zb}=k;
    k.sign('Bridal Room · 오늘의 신부',0,4.8,zb+.2,6,.6,'#8a5a4a','#fbf4f0',26);
    mirror(k,0,zb+.2,3,true);salonChair(k,0,zb+1.6,0xf4f4f6);k.npc(0,zb+1.6,PI,'sit',false,29,GKOUT(0xffffff,0xffffff,{skirt:true}));
    const veil=k.M(new THREE.ConeGeometry(.5,1.2,12,1,true),0xffffff,0,1.9,zb+1.9,0,.45);
    k.npc(.9,zb+1.8,face(.9,zb+1.8,0,zb+1.6),'paint',false,34,STY(0x14141a));k.npc(-.9,zb+1.8,face(-.9,zb+1.8,0,zb+1.6),'stir',true,30,STY(0x3a3a4a));
    B(1.2,.1,.6,0xf4f4f6,2,1,zb+.6);for(let i=0;i<8;i++)k.M(new THREE.CylinderGeometry(.05,.05,.2,8),PAL[i],1.6+i*.1,1.15,zb+.6);
    for(let i=0;i<4;i++){const x=-6+i*1.4;k.npc(x,1.2,face(x,1.2,0,zb+1.6),i%2?'cheers':'film',false,26+i*2,DRESS([0xf4c8d8,0xd8c8f4][i%2]))}
    const rack=grp(k,6,0,-2);Bx(rack)(.06,2.2,.06,0xcfcfd4,-1,1.1,0,{ns:true});Bx(rack)(.06,2.2,.06,0xcfcfd4,1,1.1,0,{ns:true});Bx(rack)(2,.06,.06,0xcfcfd4,0,2.2,0,{ns:true});k.M(new THREE.ConeGeometry(.6,1.8,12),0xffffff,0,1.2,0);
    for(let i=0;i<6;i++)k.M(new THREE.SphereGeometry(.25,8,6),[0xffffff,0xf4c8d8][i%2],-7+i*.4,1.2,zb+.6);B(2.6,.8,.6,0xf4ece4,-6,.4,zb+.6);
    const petals=[];for(let i=0;i<30;i++)petals.push(G(.1,.02,.08,[0xffc8d8,0xffffff][i%2],0,0,0,k.root));
    k.lamp(0,4,0,0xfff4e8,1,16);
    k.ticks.push((T)=>{veil.rotation.y=Math.sin(T)*.1;petals.forEach((p,i)=>{const u=((T*.15+i/30)%1),a=i*2.39;p.position.set(Math.cos(a)*(1+(i%6)),4.5-u*4.4,Math.sin(a)*3-1);p.rotation.set(T+i,T,i)})});
    GFIN(k);
  })();

  /* ===== 💇 3~5단계: 패션쇼 백스테이지 헤어팀 — 조명 거울 줄, 모델 10명, 분주한 팀 ===== */
  (function(){
    const k=init(GK('hair_fashion_backstage',30,18,7,0x3a3a42,0x1a1a22,0xf4f4f6,'concrete',{pos:[16,8,14],look:[0,1.6,-2.6]},{hemi:.8,sun:.35},0x0e0e14));const{B,M,zb}=k;
    k.sign('BACKSTAGE · HAIR TEAM · 쇼 시작 15분 전',0,5.6,zb+.2,12,.8,'#fff','#14141a',32);
    for(let i=0;i<10;i++){const x=-11.7+i*2.6;mirror(k,x,zb+.2,2,true);salonChair(k,x,zb+1.6,0x14141a);k.npc(x,zb+1.6,PI,'sit',i%3===0,20+i,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0x8a8a94}));k.npc(x+.8,zb+2.2,face(x+.8,zb+2.2,x,zb+1.6),i%2?'paint':'stir',i%2===0,24+i*2,STY(i%2?0x14141a:0x3a3a4a))}
    const steam=[];for(let i=0;i<10;i++)steam.push(G(.14,.14,.14,0xffffff,0,0,0,k.root));
    const clock=k.sign('15:00',10,4.4,zb+.25,2.4,.8,'#ff4a4a','#14141a',40);
    k.walk([[-13,4],[13,4],[13,5],[-13,5]],1.6,0,false,22,DRESS(0xe8403a));k.walk([[13,3],[-13,3],[-13,2.4],[13,2.4]],1.8,3,true,25,GKOUT(0x14141a,0x14141a));
    k.npc(0,6,PI,'wave',false,38,GKOUT(0xf4f4f6,0x14141a,{jacket:0xd8789a}));
    B(4,1.6,.6,0x2a2a32,-10,.8,6);for(let i=0;i<10;i++)B(.3,.06,.4,PAL[i%8],-11.6+i*.36,1.65,6,{ns:true});
    k.lamp(0,5,0,0xffffff,.8,30);
    k.ticks.push((T)=>{steam.forEach((s,i)=>{const u=((T*.6+i/10)%1),x=-11.7+i*2.6;s.position.set(x+.2,2.3+u*.8,zb+1.5);s.scale.setScalar(1-u*.7)});clock.visible=Math.sin(T*3)>-.5});
    GFIN(k);
  })();

  /* ===== 🌸 5단계 전용: 내 뷰티 브랜드 런칭 — 거대한 샴푸병 무대, 인플루언서와 기자 ===== */
  (function(){
    const k=init(GK('hair_brand',36,24,12,0xfbe8ef,0xfdf2f6,0xd8789a,'concrete',{pos:[19,9,18],look:[0,3,-4]},{hemi:1,sun:.5},0xfdf2f6));const{B,M,zb}=k;
    B(14,1,6,0xf4f4f6,0,.5,-6);const bot=grp(k,0,1,-7);const bb=k.M(new THREE.CylinderGeometry(1.6,1.8,6,24),0xd8789a,0,4,-7);const cap=k.M(new THREE.CylinderGeometry(.9,1.2,1.2,20),0xf4f4f6,0,7.6,-7);k.sign('○○ BEAUTY',0,4.2,-5.25,2.6,.8,'#fff','#d8789a',40);
    for(const x of[-5,5]){k.M(new THREE.CylinderGeometry(.8,.9,3,20),[0xf4c8d8,0xd8c8f4][x>0?1:0],x,2.5,-7);k.M(new THREE.CylinderGeometry(.5,.6,.6,16),0xf4f4f6,x,4.3,-7)}
    k.sign('LAUNCHING · 대표 ○○○',0,10.6,zb+.2,12,1.2,'#d8789a','#fdf2f6',50);
    k.npc(0,-4.4,0,'wave',false,42,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xd8789a}));for(const x of[-2.4,2.4])k.npc(x,-4.4,0,'cheers',x<0,32,STY(0x14141a));
    for(let i=0;i<10;i++){const x=-12+i*2.7;k.npc(x,2.4+(i%2)*.6,face(x,2.4,0,-5),i%2?'film':'cheers',i%3===0,20+i*2,DRESS(PAL[i%8]))}
    const press=[];for(let i=0;i<8;i++){const x=-9+i*2.6;k.npc(x,6,face(x,6,0,-5),'film',i%2===0,30+i*3,GKOUT(0x2a2a32,0x2a2a32));press.push(G(.22,.22,.22,0xffffff,x,2.1,5.6,k.root))}
    for(const x of[-15,15])for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.45,10,8),[0xd8789a,0xffffff,0xf4c8d8][i%3],x+(i%2?.35:-.35),1.2+i*.45,-4);
    const bubbles=[];for(let i=0;i<40;i++){const m=M(new THREE.SphereGeometry(.2+Math.random()*.2,10,8),0xffe8f4,-6+Math.random()*12,Math.random()*9,-7+Math.random()*4,0,.45);m.userData.sp=.5+Math.random();bubbles.push(m)}
    k.ticks.push((T)=>{cap.rotation.y=T*.6;press.forEach((p,i)=>p.visible=Math.sin(T*8+i*2.3)>.85);bubbles.forEach(m=>{m.position.y=(m.position.y+.015*m.userData.sp)%10})});
    GFIN(k);
  })();
})();
