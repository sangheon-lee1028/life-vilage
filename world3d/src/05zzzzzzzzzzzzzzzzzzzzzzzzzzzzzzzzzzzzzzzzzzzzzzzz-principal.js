/* ===== 교사 4~5단계(교감·교장) 장면 3개: 운동장 아침 조회 · 졸업장 수여식 · 급식실 검식 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const PRIN=()=>GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x3a3a4a,tie:0x8a2a3a});
  const VICE=()=>GKOUT(0xf4f4f6,0x2a2a32,{jacket:0x5a4a3a,tie:0x2a4a9a});
  const UNI=(m)=>GKOUT(0xf4f4f6,0x1a2a4a,{jacket:0x1a2a4a,tie:m?0x8a2a3a:null,skirt:!m});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  const lift=(p,y)=>{if(p&&p.g)p.g.position.y=y;return p};

  /* ===== 🏫 운동장 아침 조회 — 조회대 위 교장 훈화, 국기가 올라간다 ===== */
  (function(){
    const k=init(GK('principal_assembly',42,30,16,0xc8a478,0xbfe0f8,0x8a7a5a,'concrete',{pos:[22,13,22],look:[0,2.4,-5]},{hemi:1,sun:.9},0xbfe0f8));const{B,M,zb}=k;
    B(36,11,4,0xf0e8d8,0,5.5,zb+2.2);for(let r=0;r<3;r++)for(let c=0;c<14;c++)G(1.6,1.4,.06,0x8ac8f0,-15.6+c*2.4,2.4+r*3.2,zb+4.24,k.root);B(36,.5,4.4,0x6a8a6a,0,11.2,zb+2.2,{ns:true});
    const clk=grp(k,0,9.4,zb+4.3);k.M(new THREE.CylinderGeometry(.9,.9,.1,20),0xffffff,0,9.4,zb+4.3).rotation.x=PI/2;
    k.sign('○○고등학교',0,7.6,zb+4.3,6,.9,'#1a2a4a','#f0e8d8',40);
    B(7,1.2,3,0x8a8a94,0,.6,-6.6);for(let i=0;i<4;i++)B(2,.3,.6,0x8a8a94,0,.15+i*.3,-4.8+i*-.3+1.2,{ns:true});B(1.4,1.3,.8,0x6a4a2a,0,1.85,-6.4);B(.06,.6,.06,0x2a2a2a,.3,2.8,-6.2,{ns:true});
    lift(k.npc(0,-7.2,0,'wave',true,58,PRIN()),1.2);lift(k.npc(-2.4,-7.4,0,'idle',false,52,VICE()),1.2);
    for(const x of[-4.4,4.4]){B(.1,4,.1,0x8a8a94,x,2,-6.2,{ns:true});B(.6,.8,.5,0x2a2a32,x,4,-6.2,{ns:true})}
    B(.2,13,.2,0xcfcfd4,-12,6.5,-7);const fl=grp(k,-12,1,-7);canvasPlane(2,1.3,200,130,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c83a3a';c.beginPath();c.arc(w/2,h/2,30,PI,0);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(w/2,h/2,30,0,PI);c.fill()},fl,1.1,0,0);
    for(let c=0;c<8;c++)for(let r=0;r<10;r++){const m=(c+r)%2===0;k.npc(-12.6+c*3.6+(r%2?.15:-.15),-2+r*1.15,PI,'idle',m,16+((c+r)%3),UNI(m))}   /* 전교생 80명: 8개 반 × 10줄, 모두 교복 입은 학생 */
    for(let c=0;c<8;c++){k.npc(-12.6+c*3.6+1.3,-2.6,PI,'idle',c%2===0,30+c*3,GKOUT(PAL[c%8],0x3a3a4a));k.sign((c+1)+'반',-12.6+c*3.6,.3,-2.6,.9,.4,'#fff','#2a4a9a',18)}
    for(const [x,z] of[[-18,6],[18,6],[-18,-2],[18,-2]]){B(.5,2.4,.5,0x6a4a2a,x,1.2,z);k.M(new THREE.SphereGeometry(1.8,10,8),0x4a9a4a,x,3.6,z)}
    k.ticks.push((T)=>{const u=(T%16)/16;fl.position.y=1+Math.min(1,u/.7)*10.6;fl.rotation.y=Math.sin(T*3)*.15});
    GFIN(k);
  })();

  /* ===== 🎓 졸업장 수여식 — 졸업생이 줄지어 나와 교장에게 졸업장을 받는다 ===== */
  (function(){
    const k=init(GK('principal_graduation',34,24,10,0xb8885a,0xf0e8dc,0x6a4a2a,'wood',{pos:[18,9,17],look:[0,2,-4]},{hemi:.95,sun:.45},0xf0e8dc));const{B,M,zb}=k;
    B(22,1,5,0x6a3a2a,0,.5,zb+3);B(22.4,.1,5.2,0xd8b84a,0,1.02,zb+3,{ns:true});B(20,5,.2,0x8a1a2a,0,3.6,zb+.5,{ns:true});
    k.sign('제○○회 졸업식',0,5,zb+.65,9,1.2,'#fff','#8a1a2a',54);k.sign('너희의 내일을 응원한다',0,3.4,zb+.65,7,.7,'#ffe27a','#8a1a2a',30);
    for(let i=0;i<6;i++)lift(k.npc(-8+i*2.6+(i>2?2.6:0),zb+3,0,'sit',i%2===0,48+i*3,GKOUT(0xf4f4f6,0x2a2a32,{jacket:[0x3a3a4a,0x5a4a3a][i%2]})),.5);
    for(let i=0;i<6;i++)k.chair(-8+i*2.6+(i>2?2.6:0),zb+3);
    B(5,.04,10,0xa81a2a,0,.03,-1,{ns:true});
    B(1.6,.9,.8,0x6a4a2a,0,.45,-5.6);for(let i=0;i<8;i++)B(.5,.04,.36,0xf4f0d8,-.4+(i%2)*.1,.92+i*.04,-5.6,{ns:true});
    k.npc(0,-6.4,0,'wave',true,60,PRIN());k.npc(1.8,-6.4,0,'idle',false,53,VICE());
    const dip=G(.5,.36,.04,0xf4f0d8,0,1.3,-5.1,k.root);
    for(let i=0;i<4;i++)k.walk([[-7,6],[-1.2,-2],[-.4,-4.6],[.6,-4.6],[1.4,-2],[7,6]],.75,i*6,i%2===0,18,UNI(i%2===0));
    for(let r=0;r<4;r++)for(let c=0;c<10;c++){const x=-11+c*2.4+(c>4?2:0),z=1+r*1.6;if(Math.abs(x)<2.4)continue;k.chair(x,z,0x3a3a4a);k.npc(x,z,PI,'sit',(r+c)%2===0,18,UNI((r+c)%2===0));if((r*10+c)%3===0)M(new THREE.SphereGeometry(.24,8,6),PAL[(r+c)%8],x+.3,1.2,z-.3)}
    const flash=[];for(let i=0;i<10;i++){const x=-14+i*3.1,z=9.4;k.npc(x,z,PI,i%2?'film':'idle',i%2===0,44+i,GKOUT(PAL[(i+3)%8],0x3a3a4a));flash.push(G(.22,.22,.22,0xffffff,x,2.1,z-.4,k.root))}
    for(const x of[-15.4,15.4])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.42,10,8),PAL[(i+1)%8],x+(i%2?.35:-.35),1.2+i*.45,-4);
    k.lamp(0,8,0,0xfff4e0,1,34);
    k.ticks.push((T)=>{flash.forEach((f,i)=>f.visible=Math.sin(T*7+i*2.3)>.9);dip.visible=Math.sin(T*.9)>0});
    GFIN(k);
  })();

  /* ===== 🍱 급식실 검식 — 교장이 학생들 사이에서 같은 밥을 먹는다 ===== */
  (function(){
    const k=init(GK('principal_lunch',30,20,6,0xdfe4e0,0xf4f2ea,0x6a8a6a,'concrete',{pos:[16,8,14],look:[0,1.2,-2.4]},{hemi:1,sun:.5},0xeef0ea));const{B,M,zb}=k;
    B(16,1,1.4,0xcfd4dc,-3,.5,zb+2.4);B(16,.06,1.5,0xa8b0b8,-3,1.03,zb+2.4,{ns:true});
    const steam=[];for(let i=0;i<5;i++){const x=-9.4+i*3.2;k.M(new THREE.CylinderGeometry(.6,.55,.6,14),0xb8bcc4,x,1.35,zb+2.4);k.M(new THREE.CylinderGeometry(.55,.55,.04,14),[0xd8783a,0xc8401a,0xf4e8c8,0xe8c040,0x6a8a3a][i],x,1.62,zb+2.4);for(let j=0;j<3;j++)steam.push([G(.2,.2,.2,0xffffff,x,0,zb+2.4,k.root),x,j])}
    for(let i=0;i<4;i++)k.npc(-8+i*3.6,zb+1.2,0,'idle',i%2===1,44+i*4,GKOUT(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6,cap:0xf4f4f6}));
    canvasPlane(6,2.4,480,192,(c,w,h)=>{c.fillStyle='#1a3a2a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font='bold 34px sans-serif';c.fillText('오늘의 급식',20,46);c.fillStyle='#fff';c.font='28px sans-serif';c.fillText('김치볶음밥 · 미역국 · 돈가스',20,100);c.fillText('깍두기 · 요구르트',20,146)},k.root,8,3.6,zb+.2);
    const q=[[12,3],[12,-1],[-12,-1],[-12,-4.4],[6,-4.4],[6,-1],[12,-1]];
    for(let i=0;i<6;i++)k.walk([[13,6],[-12,-3.6],[4,-3.6],[13,6]],.7,i*4.5,i%2===0,17,UNI(i%2===0));
    for(let t=0;t<3;t++){const z=-.6+t*3;B(14,.08,1.4,0xe8e0c8,0,.8,z);for(const dx of[-6.6,0,6.6])B(.1,.8,1.2,0x8a8a94,dx,.4,z,{ns:true});
      for(let i=0;i<6;i++){for(const s of[-1,1]){const x=-6+i*2.4,zz=z+s*1.1;if(t===0&&i===2&&s===1)continue;k.chair(x,zz,0x6a8a6a);k.npc(x,zz,s>0?PI:0,'sit',(i+t+s)%2===0,17,UNI((i+t)%2===0));B(.6,.04,.44,0xb8bcc4,x,.86,z+s*.35,{ns:true})}}}
    k.chair(-1.2,.5,0x8a2a3a);k.npc(-1.2,.5,PI,'sit',true,60,PRIN());B(.7,.04,.5,0xb8bcc4,-1.2,.86,-.25,{ns:true});for(let i=0;i<4;i++)B(.14,.06,.14,[0xd8783a,0xc8401a,0xe8c040,0xf4e8c8][i],-1.45+i*.17,.9,-.25,{ns:true});
    k.npc(-3.6,1.6,face(-3.6,1.6,-1.2,.5),'idle',false,52,VICE());
    k.sign('교장 선생님과 함께하는 점심',0,5.2,zb+.2,8,.7,'#fff','#6a8a6a',30);
    k.lamp(0,5.4,0,0xfff8f0,1,26);
    k.ticks.push((T)=>{steam.forEach(([s,x,j],i)=>{const u=((T*.5+j/3+i*.07)%1);s.position.set(x+Math.sin(T*2+i)*.15,1.8+u*1.6,zb+2.4);s.scale.setScalar(1-u*.8)})});
    GFIN(k);
  })();
})();
