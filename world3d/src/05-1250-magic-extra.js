/* ===== 마술사 1~2단계 · 2~3단계 장면: 어린이 생일파티 마술 / 유람선 선상 마술쇼 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const TUX=()=>GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0xc83a3a});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const hat=(k,x,z,y)=>{const{B}=k;B(.7,.06,.7,0x14141a,x,y,z,{ns:true});B(.46,.5,.46,0x14141a,x,y+.28,z,{ns:true});B(.48,.08,.48,0xc83a3a,x,y+.08,z,{ns:true})};

  /* ===== 🎂 1~2단계: 어린이 생일파티 마술 — 모자에서 토끼가 튀어나온다 ===== */
  (function(){
    const k=init(GK('magic_kids_party',18,14,5,0xc8a070,0xfde8f0,0xe8b0c8,'wood',{pos:[10,6.5,10],look:[0,1.2,-2]},{hemi:.95,sun:.5},0xfdeef4));const{B,M,zb}=k;
    k.sign('지우의 7번째 생일 축하해!',0,3.8,zb+.2,8,.8,'#fff','#e8608a',34);
    for(let i=0;i<16;i++){const t=i/15,x=-7+t*14,sag=.6*(1-Math.pow(2*t-1,2));G(.5,.4,.04,PAL[i%8],x,4.6-sag,zb+.3,k.root)}
    B(4.6,.9,1.4,0x6a8ac8,-5,.45,zb+1);B(4.6,1,.3,0x6a8ac8,-5,1.2,zb+.4);
    B(2.2,.1,1.2,0xf4f4f4,4.8,.85,zb+1.4);for(const dx of[-1,1])B(.1,.85,1,0xd8c8b8,4.8+dx,.42,zb+1.4,{ns:true});k.M(new THREE.CylinderGeometry(.5,.5,.4,16),0xf4d8e0,4.8,1.1,zb+1.4);k.M(new THREE.CylinderGeometry(.36,.36,.3,16),0xffffff,4.8,1.45,zb+1.4);for(let i=0;i<7;i++)glow(.05,.2,.05,0xffd23f,4.6+i*.06,1.7,zb+1.3,k.root);
    for(const x of[-7.4,7.4])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.4,10,8),PAL[(i+(x>0?3:0))%8],x+(i%2?.35:-.35),1.2+i*.45,zb+.8);
    B(1.6,.9,1,0x8a1a2a,0,.45,-2.6);B(1.7,.06,1.1,0xd8b84a,0,.92,-2.6,{ns:true});
    B(.6,.06,.6,0x14141a,.2,.96,-2.6,{ns:true});B(.42,.5,.42,0x14141a,.2,1.24,-2.6,{ns:true});
    const rab=grp(k,.2,1.1,-2.6),rb=Bx(rab);rb(.3,.3,.28,0xf8f8f8,0,0,0,{ns:true});rb(.08,.32,.06,0xf8f8f8,-.08,.3,0,{ns:true});rb(.08,.32,.06,0xf8f8f8,.08,.3,0,{ns:true});rb(.05,.05,.02,0xe8608a,0,0,.15,{ns:true});
    const fan=grp(k,-.9,1.5,-3.6);const cards=[];for(let i=0;i<7;i++){const c=new THREE.Group();fan.add(c);const m=G(.3,.44,.02,i%2?0xf4f4f4:0xfff0f0,0,.3,0,c);G(.08,.08,.03,i%2?0xc83a3a:0x14141a,0,.38,0,c);cards.push(c)}
    k.npc(0,-3.6,0,'wave',true,30,TUX());hat(k,0,-3.6,1.93);
    const sp=[];for(let i=0;i<14;i++)sp.push(G(.1,.1,.1,[0xffe27a,0xffffff,0xff9ad8][i%3],0,0,0,k.root));
    for(let i=0;i<8;i++){const a=PI*(.12+.76*i/7),x=Math.cos(a)*3.6,z=-2.6+Math.sin(a)*3.4;addNpc(k.o,x,z,Math.atan2(-x,-2.6-z),{pose:i%2?'cheers':'wave',age:7,male:i%2===0,scale:.62,outfit:GKOUT(PAL[i%8],[0x3a4256,0x5a6a98][i%2],{skirt:i%2===1})})}
    k.npc(6.4,1.8,-PI*.75,'film',false,36,GKOUT(0xe8b0c8,0x3a3a4a));k.npc(-6.6,1.6,PI*.75,'idle',true,38,GKOUT(0x6a8aa8,0x3a3a4a));
    k.plant(-7.8,4.5,1.6);k.lamp(0,4,-1,0xfff0e0,.9,16);
    k.ticks.push((T)=>{const u=(T%4)/4,up=u<.5?Math.sin(u*2*PI)*.6:0;rab.position.y=1.0+Math.max(0,up);rab.visible=up>.05;
      cards.forEach((c,i)=>{c.rotation.z=(i-3)*.22*(.5+.5*Math.sin(T*1.6))});
      sp.forEach((s,i)=>{const t=((T*.9+i/14)%1),a=i*2.4;s.position.set(.2+Math.cos(a)*t*1.3,1.5+t*1.6,-2.6+Math.sin(a)*t*.6);s.visible=up>.2});
    });
    GFIN(k);
  })();

  /* ===== 🚢 2~3단계: 유람선 선상 마술쇼 — 노을 속 공중부양과 비둘기 ===== */
  (function(){
    const k=init(GK('magic_cruise',30,20,10,0xa8784a,0x2a4a7a,0xf4f4f6,'wood',{pos:[16,8,15],look:[0,2.2,-3.6]},{hemi:.85,sun:.45},0xf0a870));const{B,M,zb}=k;
    canvasPlane(29.6,9.6,1184,384,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a3a7a');g.addColorStop(.55,'#f08a5a');g.addColorStop(.62,'#ffc87a');g.addColorStop(.64,'#2a5a8a');g.addColorStop(1,'#1a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffe0a0';c.beginPath();c.arc(w*.7,h*.6,46,PI,0);c.fill();c.fillStyle='rgba(255,220,160,.5)';for(let i=0;i<14;i++)c.fillRect(w*.7-40+((i*13)%80),h*.64+i*8,30,3)},k.root,0,4.8,zb+.18);
    B(30,1,.2,0xf4f4f6,0,.5,zb+1.2);for(let i=0;i<30;i++)B(.08,1,.08,0xf4f4f6,-14.5+i,.5,zb+1.2,{ns:true});B(30,.12,.3,0x8a5a2a,0,1.05,zb+1.2,{ns:true});
    B(9,.6,4.4,0x6a4a2a,0,.3,-5.2);B(9.2,.08,4.6,0xd8b84a,0,.62,-5.2,{ns:true});
    for(let i=0;i<13;i++){const a=PI*i/12,x=Math.cos(a)*4.4,y=.6+Math.sin(a)*4.2;G(.22,.22,.22,i%2?0xffe8a0:0xff9a6a,x,y,-6.8,k.root)}
    k.sign('선상 매직 쇼',0,5.4,-6.8,4.2,.7,'#ffe27a','#14234a',30);
    k.npc(-2,-5.2,0,'wave',true,34,TUX());hat(k,-2,-5.2,2.53);
    const lev=k.npc(1.2,-5.2,PI/2,'sleep',false,27,GKOUT(0xe8403a,0xe8403a,{skirt:true}));
    const hoop=M(new THREE.TorusGeometry(.9,.06,8,24),0xd8b84a,1.2,2,-5.2);hoop.rotation.y=PI/2;
    const doves=[];for(let i=0;i<8;i++){const d=grp(k,0,0,0),db=Bx(d);db(.36,.18,.2,0xf8f8f8,0,0,0,{ns:true});const w1=db(.1,.04,.5,0xf8f8f8,0,.06,0,{ns:true});doves.push([d,w1])}
    B(.8,.36,.54,0xf4f4f6,0,.36,2.74);B(.8,.8,.12,0xf4f4f6,0,.8,3.02,{ns:true});B(.12,.18,.4,0x8a5a2a,0,.09,2.76,{ns:true});Object.assign(k.o.spots.sit,{x:0,z:2.6,yaw:PI,h:.54});Object.assign(k.o.spots.stand,{x:0,z:1.3});/* 가운데 빈자리가 주인공 자리 */for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=-6.25+c*2.5,z=-.4+r*2.6;B(.8,.36,.54,0xf4f4f6,x,.36,z+.54);B(.8,.8,.12,0xf4f4f6,x,.8,z+.82,{ns:true});B(.12,.18,.4,0x8a5a2a,x,.09,z+.56,{ns:true});k.npc(x,z+.4,PI,(r+c)%3===0?'cheers':'sit',(r+c)%2===0,24+((r*7+c*5)%40),GKOUT(PAL[(r*3+c)%8],0x3a3a4a))}
    B(.3,9,.3,0xf4f4f6,-13,4.5,-4);B(.3,9,.3,0xf4f4f6,13,4.5,-4);for(let i=0;i<22;i++){const t=i/21,x=-13+t*26,sag=1.6*(1-Math.pow(2*t-1,2));G(.18,.18,.18,[0xffe0a0,0xffc86a,0xfff4c8][i%3],x,8.4-sag,-4,k.root)}
    B(1.4,6,1.4,0xe8403a,10,3,-8);B(1.6,.6,1.6,0x14141a,10,6.3,-8,{ns:true});
    k.walk([[-13,7.6],[13,7.6],[13,8.4],[-13,8.4]],.6,0,true,28,GKOUT(0xf4f4f6,0x14141a,{jacket:0xf4f4f6}));
    k.lamp(0,6,-4,0xffd8a0,1.2,20);k.lamp(0,5,4,0xffc890,.6,20);
    k.ticks.push((T)=>{if(lev&&lev.g){lev.g.position.y=1.5+Math.sin(T*1.2)*.25}hoop.position.x=1.2+Math.sin(T*.7)*1.4;
      doves.forEach(([d,w],i)=>{const u=((T*.25+i/8)%1),a=i*.8;d.position.set(-2+Math.cos(a)*u*9,2.4+u*6,-5.2+Math.sin(a)*u*4+u*3);d.rotation.y=-a;w.scale.z=.4+Math.abs(Math.sin(T*12+i))*.8});
    });
    GFIN(k);
  })();
})();
