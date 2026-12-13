/* ===== 정보요원 전용 6곳: 안가 · 잠복 차량 · 사이버 상황실 · 암호 해독실 · 국경 검문소 · 비밀 접선 ===== */
(function(){
  const PI=Math.PI;
  const FEED=(seed)=>(c,cw,ch)=>{c.fillStyle='#0a1a14';c.fillRect(0,0,cw,ch);c.fillStyle='#2aff8a';for(let i=0;i<14;i++){const x=(Math.sin(i*12.9+seed)*43758.5%1+1)%1,y=(Math.sin(i*78.2+seed)*12345.6%1+1)%1;c.fillRect(x*cw,y*ch,6+((i*5)%10),3)}c.strokeStyle='#2aff8a66';c.strokeRect(6,6,cw-12,ch-12)};
  (function(){   // 안가
    const k=GK('safehouse',12,8,3.2,0x6a5a46,0x8a8070,0x4a4034,'wood',{pos:[7.4,4.4,7],look:[0,1.1,-.6]},{hemi:.5,sun:.2},0x1a1814);const {B,M,zb}=k;
    k.lamp(0,2.6,0,0xffd890,.9,12);
    B(2,.4,3.8,0x4a5a4a,-4.4,.25,-1.6);B(1.8,.2,3.4,0x6a6a5a,-4.4,.5,-1.6,{ns:true});
    k.desk(1.6,-2.4,3.2,1.2,0x7a6a52);k.mon(.8,1.08,-2.7,0x6ad0ff,.2);k.mon(2.4,1.08,-2.7,0x6aff9a,-.2);k.papers(1.6,.86,-2.1,4);k.chair(1.6,-1.2,0x3a3a42);
    for(const x of[-.2,3.6])B(.4,.2,.3,0xe8d8b8,x,.9,-2.1,{ns:true});
    B(3.4,2,.1,0x8a6a42,-1.4,1.9,zb+.1,{ns:true});canvasPlane(3.2,1.8,320,180,(c,cw,ch)=>{c.fillStyle='#b8905a';c.fillRect(0,0,cw,ch);c.strokeStyle='#c83a3a';c.lineWidth=3;const pts=[[40,40],[140,100],[230,50],[110,150],[280,140]];c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();for(const p of pts){c.fillStyle='#f4f4f4';c.fillRect(p[0]-16,p[1]-20,32,40);c.fillStyle='#555';c.fillRect(p[0]-12,p[1]-16,24,22)}},k.root,-1.4,1.9,zb+.2);
    B(2,2,.1,0x1a1a22,4.2,1.9,zb+.1,{ns:true});for(let i=0;i<9;i++)glow(1.7,.1,.05,0x4a5a8a,4.2,1.15+i*.2,zb+.18,k.root);
    B(1,.8,.6,0x3a3a3a,-2.2,.4,1.8);B(.9,.1,.5,0x8a8a92,-2.2,.85,1.8,{ns:true});B(.4,.3,.3,0xe8e0c8,2.4,.15,1.4,{ns:true});B(.4,.3,.3,0xe8e0c8,2.9,.15,1.6,{ns:true});
    k.npc(1.6,-1.8,PI,'sit',true,34,Object.assign(GKSPY(),{}));k.npc(5,-.8,-PI*.5,'idle',false,29,GKSPY());
  })();
  (function(){   // 잠복 차량
    const k=GK('stakeout',11,6,3,0x2a2a32,0x3a3a44,0x1a1a22,'concrete',{pos:[5.4,3.6,6.4],look:[0,1,-.4]},{hemi:.55,sun:.15},0x0e0e14);const {B,M,zb}=k;
    k.lamp(0,2.4,0,0xaac8ff,.6,9);
    B(10,.4,1.2,0x1a1a22,0,1.0,zb+.5);B(10,.12,1.4,0x2a2a32,0,.78,zb+.6);
    for(let i=0;i<5;i++){B(1.6,1,.14,0x15151c,-4+i*2,1.7,zb+.3,{ns:true});canvasPlane(1.4,.82,140,82,FEED(i*3),k.root,-4+i*2,1.7,zb+.38)}
    B(.5,.7,.5,0x6a6a72,0,.35,.8);k.chair(-2.4,zb+1.6,0x4a4a56);k.chair(0.8,zb+1.6,0x4a4a56);k.chair(3,zb+1.6,0x4a4a56);
    B(.3,.3,.3,0x3a3a42,-1.2,1.34,zb+.8,{ns:true});B(.4,.5,.4,0xe8d8b8,1.8,1.3,zb+.9,{ns:true});
    B(3,.08,1.4,0x1a1a22,0,2.9,.4,{ns:true});
    B(.1,1.4,2,0x1a2a3a,5.2,1.7,.2,{ns:true});glow(.05,1.2,1.8,0x4a6a9a,5.18,1.7,.2,k.root);
    k.npc(-2.4,zb+2.2,PI,'sit',true,35,GKSPY());k.npc(.8,zb+2.2,PI,'sit',false,28,GKSPY());k.npc(3,zb+2.2,PI,'sit',true,41,GKSPY());
    k.o.tick=(T)=>{k.root.children.forEach(m=>{if(m.userData&&m.userData.feed)m.userData.feed(T)})};
  })();
  (function(){   // 사이버 상황실
    const k=GK('cyber_ops',16,10,4.2,0x1a2238,0x14182a,0x2a3a5a,'concrete',{pos:[9,5.4,8.4],look:[0,1.6,-1]},{hemi:.5,sun:.15},0x0a0e1a);const {B,M,zb}=k;
    B(13,3.2,.2,0x0a0e1a,0,2.6,zb+.1,{ns:true});
    const wall=canvasPlane(12.6,3,1260,300,(c,cw,ch)=>{c.fillStyle='#06101c';c.fillRect(0,0,cw,ch);c.fillStyle='#16324a';for(let i=0;i<46;i++)for(let j=0;j<10;j++)if(((i*7+j*13)%5)<3)c.fillRect(120+i*20,40+j*20,14,12);const t=performance.now()/1000;c.fillStyle='#ff4a4a';for(let i=0;i<9;i++){const x=120+((i*97+Math.floor(t*2)*31)%900),y=40+((i*53)%180);c.beginPath();c.arc(x,y,6+(i+Math.floor(t))%3*2,0,Math.PI*2);c.fill()}c.fillStyle='#2aff8a';c.font='16px monospace';for(let i=0;i<12;i++)c.fillText('0x'+((i*2654435761+Math.floor(t*3)*40503)>>>0).toString(16).slice(0,8)+' ACCESS '+((i*37)%255),10,26+i*22);c.fillStyle='#ffd23f';c.font='bold 22px sans-serif';c.fillText('THREAT LEVEL 3',1060,36)},k.root,0,2.6,zb+.22);
    k.o.tick=(T)=>{if(Math.floor(T*2)!==k._f){k._f=Math.floor(T*2);try{wall.parent&&0}catch(e){}}};
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=-4.4+c*4.4,z=-.9+r*2.2;k.desk(x,z,2.6,.9,0x2a3a5a,[0x6ad0ff,0x6aff9a,0xffb84a][(r+c)%3]);k.mon(x+.9,1.08,z-.2,0x6ad0ff);k.chair(x,z+.9,0x1a2238);if((r+c)%2===0)k.npc(x,z+.9,PI,'sit',(r+c)%4===0,26+r*4+c,GKOUT([0x2a3a5a,0x3a2a4a,0x2a4a4a][c],0x1a1a22))}
    const bar=glow(12,.1,.08,0xff3a3a,0,.2,zb+.35,k.root);k.o.tick=(T)=>{try{bar.material.color.setHex(Math.sin(T*4)>0?0xff3a3a:0x6a1a1a)}catch(e){}};
    k.lamp(0,3.6,0,0x6a9aff,.9,16);k.sign('사이버 보안 상황실',-5.4,3.8,zb+.12,3.4,.5,'#9ad8ff','#0a1a2a',26);
  })();
  (function(){   // 암호 해독실
    const k=GK('decode_room',12,8,3.4,0x5a5448,0xd8d0bc,0x4a4034,'wood');const {B,M,zb}=k;
    canvasPlane(6,2.6,600,260,(c,cw,ch)=>{c.fillStyle='#16241e';c.fillRect(0,0,cw,ch);c.fillStyle='#d8f0d0';c.font='22px monospace';for(let r=0;r<10;r++){let s='';for(let i=0;i<30;i++)s+=((r*13+i*7)%10)+' ';c.fillText(s,12,28+r*24)}c.strokeStyle='#ffd23f';c.lineWidth=3;c.strokeRect(120,48,160,28);c.strokeRect(300,120,120,28)},k.root,-2.6,2.1,zb+.1);
    B(2.8,.9,1.4,0x3a3a3a,3.2,.45,-2.2);B(2.4,.5,1,0x4a4a4a,3.2,1.15,-2.3,{ns:true});for(let r=0;r<3;r++)for(let i=0;i<9;i++)B(.2,.12,.2,0xe8e0c8,2.4+i*.2,1.45+r*.02,-2.1+r*.25,{ns:true});for(let i=0;i<3;i++)M(new THREE.CylinderGeometry(.28,.28,.1,14),0x8a8a92,2.5+i*.7,1.5,-2.6);
    k.desk(-3.4,-.4,2.4,1,0x6a5a42);k.desk(.4,-.4,2.4,1,0x6a5a42);k.mon(-3,1.08,-.7,0x6aff9a);k.papers(.4,.86,-.4,6);k.papers(-3.6,.86,-.2,5);k.chair(-3.4,.7,0x3a3a42);k.chair(.4,.7,0x3a3a42);
    for(const x of[-3.4,.4]){B(.2,.14,.2,0x2a2a2a,x+.8,.9,-.6,{ns:true});B(.04,.4,.04,0x2a2a2a,x+.8,1.1,-.6,{ns:true});k.lamp(x+.8,1.4,-.5,0xffd890,.5,4)}
    for(let i=0;i<4;i++)B(1,1.2,.8,0xe8e0c8,-5.2+(i%2)*1.1,.6+Math.floor(i/2)*1.2,-3.1,{ns:true});
    k.sign('암호 해독실',5,3.1,zb+.1,2.6,.5,'#fff','#2a2a3a',26);
    k.npc(-3.4,.5,PI,'sit',true,40,GKOUT(0x6a6a72,0x2a2a32,{jacket:0xe8e8f0}));k.npc(.4,.5,PI,'sit',false,31,GKSPY());k.npc(3.2,-.8,PI,'idle',true,52,GKSPY());
  })();
  (function(){   // 국경 검문소
    const k=GK('border_check',18,10,5.4,0x4a4a52,0x2a3a5a,0x3a3a46,'concrete',{pos:[10.8,5,8.6],look:[0,1.2,-.4]},{hemi:.6,sun:.2},0x141c2c);const {B,M,zb}=k;
    B(18,.05,10,0x3a3a42,0,.04,0,{ns:true});for(let i=0;i<9;i++)B(1,.03,.18,0xe8e8f0,-8+i*2,.06,.4,{ns:true});
    B(2.6,2.6,2.4,0xe8ecf4,-3.4,1.3,-1.8);B(2.6,1,.1,0x9ac8e8,-3.4,1.7,-.58,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9ac8e8,transparent:true,opacity:.4});B(2.8,.2,2.6,0x6a6a72,-3.4,2.7,-1.8);k.sign('국경 검문소',-3.4,3.1,-.5,2,.4,'#fff','#2a3a5a',22);
    const arm=B(3.4,.2,.2,0xf4f4f6,-.6,1.2,-.3,{ns:true});for(let i=0;i<4;i++)B(.4,.22,.22,0xc83a3a,-1.8+i*.8,1.2,-.3,{ns:true});B(.4,1.2,.4,0x4a4a52,-2.5,.6,-.3);
    for(const [x,z] of[[-8,-3.4],[8,-3.4]])for(let i=0;i<6;i++){B(.08,2.2,.08,0x6a6a72,x+(x<0?i:-i)*1.2,1.1,z,{ns:true})}
    B(18,.05,.05,0x6a6a72,0,1.8,-3.4,{ns:true});B(18,.05,.05,0x6a6a72,0,1.2,-3.4,{ns:true});B(18,.05,.05,0x6a6a72,0,.6,-3.4,{ns:true});
    B(.6,5,.6,0x6a6a72,7.2,2.5,-3.8);B(2,1.4,2,0x4a5a4a,7.2,5.2,-3.8);glow(.3,.3,.3,0xfff0c0,7.2,4.8,-3.2,k.root);
    k.flag(-7.4,-.4,'#fff','#c83a3a',3.4);k.flag(7.4,.4,'#2a4a9a','#f4e8a8',3.4);
    B(1.8,.9,3.4,0x2a3a6a,2.4,.7,.7);B(1.5,.6,1.7,0x3a4a7a,2.4,1.4,.9,{ns:true});for(const dz of[-.6,2])for(const dx of[-.9,.9])M(new THREE.CylinderGeometry(.3,.3,.2,12),0x15151c,2.4+dx,.3,.7+dz).rotation.z=PI/2;glow(.3,.2,.05,0xfff4c0,1.7,.8,2.4,k.root);glow(.3,.2,.05,0xfff4c0,3.1,.8,2.4,k.root);
    const sp=k.lamp(6,4.4,-2,0xfff4e0,1,14);
    k.npc(-2.4,-.4,0,'idle',true,34,GKOUT(0x3a4a2a,0x3a4a2a,{jacket:0x3a4a2a,cap:0x3a4a2a}));k.npc(1.4,1.4,0,'idle',true,45,GKSPY());k.npc(-4.8,1.2,PI*.5,'idle',false,29,GKOUT(0x3a4a2a,0x3a4a2a,{jacket:0x3a4a2a,cap:0x3a4a2a}));
    k.o.tick=(T)=>{arm.position.y=1.2+Math.max(0,Math.sin(T*.5))*.9;arm.rotation.z=Math.max(0,Math.sin(T*.5))*.5;sp.intensity=.8+Math.sin(T*3)*.2};
  })();
  (function(){   // 비밀 접선 (비 오는 공원 밤)
    const k=GK('dead_drop',16,12,6,0x2a3a2a,0x1a2030,0x2a2a2a,'grass',{pos:[9.6,6,9.8],look:[0,1,-1]},{hemi:.45,sun:.1},0x10141c);const {B,M,zb}=k;
    B(4,.04,12,0x4a4a52,0,.05,0,{ns:true});B(.6,.14,3.4,0x4a3a2a,-2.4,.08,-1,{ns:true});
    B(1.8,.12,.6,0x6a4a2a,-1.8,.9,-1.6);B(1.8,.6,.1,0x6a4a2a,-1.8,1.2,-1.9,{ns:true});for(const dx of[-.8,.8]){B(.1,.9,.1,0x2a2a2a,-1.8+dx,.45,-1.6,{ns:true})}B(.4,.04,.3,0xf4f4f4,-1.8,.8,-1.5,{ns:true});
    B(.3,4.2,.3,0x2a2a32,2.4,2.1,-2.8);glow(.5,.5,.5,0xffd88a,2.4,4.3,-2.8,k.root);k.lamp(2.4,4.2,-2.6,0xffd890,1.1,12);
    B(.8,3.6,.8,0x4a3422,-5.4,1.8,-4);for(let i=0;i<6;i++)M(new THREE.SphereGeometry(1.5-i*.1,10,8),0x2a5a3a,-5.4+Math.sin(i*2)*1,3.6+i*.55,-4+Math.cos(i*2)*.8,0x0a1a0a);
    for(const [x,z] of[[5,-4.4],[6.4,-1],[-7,2]])k.plant(x,z,1.6);
    M(new THREE.CylinderGeometry(.9,.9,.06,16),0xc83a3a,-3.4,2.4,-.2).scale.set(1,.5,1);B(.04,1.8,.04,0x2a2a2a,-3.4,1.5,-.2,{ns:true});
    const rain=[];for(let i=0;i<120;i++){const m=glow(.025,.5,.025,0xaac8f0,(Math.random()-.5)*15,Math.random()*6,(Math.random()-.5)*11,k.root);m.userData.s=.14+Math.random()*.1;rain.push(m)}
    k.o.tick=(T)=>{for(const m of rain){m.position.y-=m.userData.s*3;if(m.position.y<0)m.position.y=6}};
    k.npc(-3.4,-.2,0,'idle',true,38,GKOUT(0x6a5a4a,0x3a3a3a,{jacket:0x6a5a4a}));k.npc(3.8,1.6,PI,'idle',false,31,GKOUT(0x2a2a34,0x1a1a22,{jacket:0x2a2a34}));
  })();
})();
