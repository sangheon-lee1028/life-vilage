/* ===== 의사 상담실 3곳: 치과 · 한의원 · 동물병원 (병원마다 상담하는 모습이 다르다) ===== */
(function(){
  const PI=Math.PI;
  const DOC=(c)=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6,tie:c||null});
  const PAT=(c)=>GKOUT(c,0x4a4a5a);
  (function(){   // 치과 상담실
    const k=GK('dental_consult',14,9,4.2,0xe8f0ee,0xf4f8f6,0x8ac8c0,'concrete');const {B,M,zb}=k;
    k.desk(0,-1.2,3.2,1.2,0xf4f4f6);B(3.4,.1,1.4,0x8ac8c0,0,.95,-1.2,{ns:true});
    M(new THREE.SphereGeometry(.22,10,8),0xf4f4f6,-.8,1.1,-1.2);for(let i=0;i<8;i++)B(.1,.14,.1,0xf8f8f0,-.9+i*.1,1.12,-1.0,{ns:true});B(.5,.28,.34,0xe8a0a0,-.6,1.1,-1.35,{ns:true});
    k.papers(.8,.96,-1.2,3,0xf4f8ff);B(.3,.4,.06,0x8ac8c0,1.2,1.16,-1.4,{ns:true});
    B(3.4,2.2,.1,0x15151c,0,2.6,zb+.1,{ns:true});canvasPlane(3.2,2,320,200,(c,cw,ch)=>{c.fillStyle='#0a1a22';c.fillRect(0,0,cw,ch);c.fillStyle='#cfe8f0';for(let i=0;i<14;i++){c.beginPath();c.roundRect?c.roundRect(20+i*20,60+((i%7)*8),14,50,5):c.fillRect(20+i*20,60+((i%7)*8),14,50);c.fill()}for(let i=0;i<14;i++){c.beginPath();c.roundRect?c.roundRect(20+i*20,130+((i%7)*6),14,46,5):c.fillRect(20+i*20,130+((i%7)*6),14,46);c.fill()}c.fillStyle='#ffd23f';c.beginPath();c.arc(150,84,10,0,PI*2);c.fill();c.fillStyle='#fff';c.font='16px sans-serif';c.fillText('파노라마 X-ray · 임플란트 부위',20,28)},k.root,0,2.6,zb+.18);
    k.sign('치과 상담실 · 치료 계획 설명',-4.8,3.6,zb+.1,3.6,.5,'#fff','#2a8a80',20);
    k.chair(-.8,-2.4,0xe8f0ee);k.npc(-.8,-2.4,0,'sit',true,42,DOC(0x2a8a80));k.chair(1.2,.6,0x8ac8c0);k.npc(1.2,.6,PI,'sit',false,34,PAT(0xe8a0a0));
    B(1.2,2,.5,0xe8e8f0,-5.6,1,-3.4);B(.8,.14,.4,0x8ac8c0,-5.6,1.2,-3.12,{ns:true});B(.8,.14,.4,0x8ac8c0,-5.6,1.7,-3.12,{ns:true});
    k.plant(5.8,-3.4,1.4);k.sign('올바른 칫솔질',5.4,2.2,zb+.1,1.4,1.8,'#2a8a80','#f4fff8',20);
    k.lamp(0,3.8,0,0xf4fffc,.9,14);
  })();
  (function(){   // 한의원 진맥 상담
    const k=GK('hanbang_consult',15,9,4.2,0xb8905a,0xf0e4cc,0x6a4a2a,'wood');const {B,M,zb}=k;
    B(14,3.4,.3,0x6a4a2a,0,1.7,zb+.15,{ns:true});for(let r=0;r<6;r++)for(let c=0;c<14;c++)B(.86,.42,.12,[0x8a5a2a,0x7a4a1a][(r+c)%2],-6.5+c*.96,.35+r*.5,zb+.35,{ns:true});for(let r=0;r<6;r++)for(let c=0;c<14;c++)B(.12,.1,.06,0xd8b84a,-6.5+c*.96,.35+r*.5,zb+.44,{ns:true});
    k.sign('한의원 · 맥진·침·한약',0,3.9,zb+.1,5,.5,'#f4e8c8','#4a2a1a',22);
    B(3,.5,1.4,0x5a3a22,0,.25,-.8);B(3.2,.08,1.6,0x7a5a3a,0,.52,-.8,{ns:true});
    for(const x of[-2.2,2.2])B(1.2,.18,1.2,0xc8483a,x,.1,-.8);
    B(.6,.3,.5,0xf4eed8,-.4,.7,-.8,{ns:true});M(new THREE.CylinderGeometry(.14,.14,.2,10),0x8a6a4a,.5,.7,-.8);M(new THREE.CylinderGeometry(.1,.1,.2,10),0x8a6a4a,.8,.7,-.7);
    for(let i=0;i<7;i++){M(new THREE.CylinderGeometry(.04,.04,1.2,6),[0xd8b84a,0x8a5a2a,0x6a8a3a][i%3],-5.6+i*.5,3.2,zb+.8,0);B(.04,.1,.04,0x4a2a1a,-5.6+i*.5,3.8,zb+.8,{ns:true})}
    B(.4,1.7,.4,0xe8d8b0,5.6,.85,-1.2);M(new THREE.SphereGeometry(.22,10,8),0xe8c8a0,5.6,1.85,-1.2);for(let i=0;i<5;i++)glow(.08,.08,.08,0xc83a3a,5.6+(i%2?.18:-.18),.6+i*.28,-1.04,k.root);
    for(const x of[-6.8,6.8]){M(new THREE.SphereGeometry(.5,10,8),0xe8a040,x,2.6,2.6,0xc86a1a,.9);B(.04,.4,.04,0x5a3a22,x,3.3,2.6,{ns:true})}
    k.win(5.8,2.4,zb+.2,2.2,1.6,0xe8e0b8);
    k.npc(-2.2,-.8,PI*.5,'sit',true,52,GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xe8e0d0,cap:0x1a1a1a}));k.npc(2.2,-.8,-PI*.5,'sit',false,63,GKOUT(0xc8a888,0x6a5a4a));
    k.lamp(0,3.6,0,0xffe8c0,.9,14);
  })();
  (function(){   // 동물병원 상담
    const k=GK('vet_consult',15,9,4.2,0xe8ecee,0xf0f6f4,0xe88a3a,'concrete');const {B,M,zb}=k;
    B(3,.18,1.4,0xcfd4d8,0,.95,-1.2);for(const dx of[-1.2,1.2])for(const dz of[-.5,.5])B(.1,.9,.1,0x8a8a92,dx,.45,-1.2+dz,{ns:true});
    const dog=new THREE.Group();dog.position.set(0,1.25,-1.2);k.root.add(dog);const Db=Bx(dog);Db(.9,.4,.4,0xe8b878,0,.1,0,{ns:true});Db(.34,.34,.34,0xe8b878,.55,.35,0,{ns:true});Db(.14,.14,.1,0x4a2a1a,.7,.4,.18,{ns:true});Db(.14,.14,.1,0x4a2a1a,.7,.4,-.18,{ns:true});for(const [dx,dz] of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]])Db(.1,.34,.1,0xe8b878,dx,-.14,dz,{ns:true});const tail=Db(.4,.08,.08,0xe8b878,-.55,.25,0,{ns:true});
    B(.1,.3,.1,0x2a2a32,-1.2,1.2,-1.2,{ns:true});
    for(let i=0;i<2;i++){B(1.2,.8,.8,0xcfd4d8,-5.4+i*1.6,.4,-3.4);B(1,.6,.7,0x8ab8d8,-5.4+i*1.6,.9,-3.4,{ns:true});for(let j=0;j<6;j++)B(.04,.5,.04,0x8a8a92,-5.9+i*1.6+j*.2,.9,-3.04,{ns:true});B(.4,.3,.3,0xe8a050,-5.4+i*1.6,.95,-3.4,{ns:true})}
    B(1.4,1.8,.5,0xe88a3a,5.6,.9,-3.4);for(let i=0;i<4;i++)B(1.2,.04,.4,0xf4f4f6,5.6,.4+i*.4,-3.2,{ns:true});for(let i=0;i<8;i++)B(.2,.3,.2,[0xc83a3a,0x3a6ae8,0xf4d83a][i%3],5.2+(i%4)*.25,.55+Math.floor(i/4)*.4,-3.1,{ns:true});
    B(2.2,1.4,.1,0x15151c,-.4,2.6,zb+.1,{ns:true});canvasPlane(2,1.2,200,120,(c,cw,ch)=>{c.fillStyle='#0a1a22';c.fillRect(0,0,cw,ch);c.strokeStyle='#cfe8f0';c.lineWidth=4;c.beginPath();c.moveTo(40,90);c.lineTo(80,40);c.lineTo(140,50);c.lineTo(170,90);c.moveTo(80,40);c.lineTo(60,90);c.stroke();c.fillStyle='#fff';c.font='14px sans-serif';c.fillText('X-ray · 우측 앞다리',10,18)},k.root,-.4,2.6,zb+.18);
    k.sign('동물병원 · 반려동물 상담',-5.2,3.6,zb+.1,4,.5,'#fff','#c8602a',20);k.sign('예방접종 안내',5.6,2.6,zb+.1,1.6,1.8,'#c8602a','#fff8ec',16);
    B(.8,.1,.8,0x8a8a92,3.6,.9,1.8);B(.1,.8,.1,0x8a8a92,3.6,.45,1.8,{ns:true});
    k.npc(-.6,-2.4,0,'idle',true,38,DOC(0xe88a3a));k.npc(1.6,-.4,PI,'idle',false,31,PAT(0xe8c8a0));k.npc(2.8,-.4,PI,'idle',true,9,PAT(0xa8d8e8));
    k.o.tick=(T)=>{tail.rotation.z=Math.sin(T*8)*.5;dog.position.y=1.25+Math.sin(T*2)*.01};
    k.lamp(0,3.8,0,0xfffaf0,.9,14);
  })();
})();
