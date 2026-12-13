/* ===== 의료 개인 장면 B: 한의사 · 수의사 (3단계 개원 · 4단계 · 5단계) ===== */
(function(){
  const PI=Math.PI;
  const HAN=(c)=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:c||0xe8e0d0,cap:0x1a1a1a});
  const VET=(c)=>GKOUT(c||0x3a8a8a,c||0x3a8a8a);
  const steam=(k,list)=>{const sm=[];for(const [x,y,z] of list)for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,8,6),new THREE.MeshLambertMaterial({color:0xf4f4f4,transparent:true,opacity:.4}));m.position.set(x,y,z);m.userData.b=[x,y,z,i/3];k.root.add(m);sm.push(m)}(k.ticks=k.ticks||[]).push((T)=>{for(const m of sm){const b=m.userData.b,p=(T*.3+b[3])%1;m.position.set(b[0],b[1]+p*1.8,b[2]);m.scale.setScalar(.5+p*1.4);m.material.opacity=.45*(1-p)}})};
  /* ================= 🌿 한의사 ================= */
  (function(){   // 3단계: 개원한 내 한의원 (침구실)
    const k=GK('hanbang_own',18,11,4.4,0xb8905a,0xf0e4cc,0x6a4a2a,'wood');const {B,M,zb}=k;
    B(16,3,.3,0x6a4a2a,0,1.5,zb+.15,{ns:true});for(let r=0;r<5;r++)for(let c=0;c<16;c++)B(.9,.4,.12,[0x8a5a2a,0x7a4a1a][(r+c)%2],-7.5+c*1,.4+r*.52,zb+.35,{ns:true});
    k.sign('○○ 한의원 · 침 · 뜸 · 한약',0,3.8,zb+.1,6.6,.6,'#f4e8c8','#4a2a1a',22);
    for(let i=0;i<4;i++){const x=-5.4+i*3.6;B(1.2,.5,2.4,0xe8e0d0,x,.5,-1);B(1.1,.12,2.2,0xf4eed8,x,.8,-1,{ns:true});B(.1,2.2,.1,0x6a4a2a,x-.7,1.4,-2.2,{ns:true});B(.1,2.2,.1,0x6a4a2a,x+.7,1.4,-2.2,{ns:true});B(1.5,.06,.06,0x6a4a2a,x,2.5,-2.2,{ns:true});B(1.4,1.5,.05,0xf4eed8,x-.4,1.6,-2.2,{ns:true});k.npc(x,-1,PI*.5,'sleep',i%2===0,40+i*8,GKOUT(0xe8e0d0,0xe8e0d0));if(i<3)k.npc(x+1.6,-.2,PI*.5,'idle',i!==1,36+i*6,HAN())}
    const smoke=[[-5.4,1.2,-1],[-1.8,1.2,-1],[1.8,1.2,-1],[5.4,1.2,-1]];steam(k,smoke);
    B(3.6,1,1,0x5a3a22,0,.5,4);B(3.8,.1,1.2,0x7a5a3a,0,1.05,4,{ns:true});for(let i=0;i<4;i++)M(new THREE.CylinderGeometry(.16,.2,.3,10),0xe8e0d0,-1+i*.6,1.25,4);M(new THREE.CylinderGeometry(.34,.4,.5,12),0x2a2a2a,1.4,1.3,4);k.npc(0,4.9,PI,'idle',false,29,HAN(0xe8d8b8));
    for(const x of[-8,8]){M(new THREE.SphereGeometry(.5,10,8),0xe8a040,x,2.8,3,0xc86a1a,.9)}k.win(7.4,2.4,zb+.2,2.4,1.6,0xe8e0b8);k.lamp(0,3.6,0,0xffe8c0,.9,16);
  })();
  (function(){   // 4단계: 한방병원 진료과 (병동 + 추나·침구 치료실)
    const k=GK('hanbang_hospital',26,16,5.4,0xc8a878,0xf0e8d4,0x6a4a2a,'wood');const {B,M,zb}=k;
    for(let i=0;i<6;i++){const x=-9+i*3.4;B(1.2,.5,2.4,0xf4f0e0,x,.5,-4);B(1.1,.3,2.2,0x9ac8b0,x,.8,-4,{ns:true});B(.1,.8,.1,0x6a4a2a,x,1,-5.4,{ns:true});k.npc(x,-4,0,'sleep',i%2===0,50+i*3,GKOUT(0xc8d8c8,0xc8d8c8))}
    k.sign('○○ 한방병원 · 한방내과 병동',-4,3.7,zb+.1,8,.6,'#f4e8c8','#4a2a1a',22);
    for(let i=0;i<3;i++){const x=5+i*2.6;B(1.4,.7,2.2,0xe8e0d0,x,.5,-1.6);B(1.3,.1,2,0xf4eed8,x,.9,-1.6,{ns:true});k.npc(x,-1.6,PI*.5,'sleep',i%2===0,40+i*10,GKOUT(0xe8e0d0,0xe8e0d0));k.npc(x,.1,PI,'idle',i%2===1,34+i*4,HAN())}
    B(4,.9,1.2,0x5a3a22,-6,.45,2.4);B(4.2,.1,1.4,0x7a5a3a,-6,.95,2.4,{ns:true});k.mon(-6.8,1.4,2.4,0x6ad0ff);k.papers(-5,1,2.4,3);k.npc(-6,3.4,PI,'idle',true,44,HAN());
    steam(k,[[8,1.2,3.6],[10,1.2,3.6]]);for(let i=0;i<2;i++){B(1.2,1.2,1,0x2a2a2a,8+i*2,.6,4);M(new THREE.CylinderGeometry(.4,.5,.4,12),0x6a6a72,8+i*2,1.4,4)}k.sign('약탕실',9,2.6,4.6,1.4,.4,'#fff','#5a3a22',16);
    k.plant(-11.6,4,1.8);k.walk([[-10,6.4],[10,6.4],[10,7],[-10,7]],.7,0,true,34,HAN(0xf4f4f6));k.lamp(0,4.8,0,0xffe8c0,1,22);
  })();
  (function(){   // 5단계: 한방병원장 — 약탕원 (대형 약재 제조 시설)
    const k=GK('hanbang_director',30,20,8,0xb8a888,0xe8e4d8,0x6a4a2a,'concrete',{pos:[18,9.4,16],look:[0,1.8,-3]},{hemi:1,sun:.5},0xece8dc);const {B,M,zb}=k;
    const pots=[];for(let r=0;r<2;r++)for(let c=0;c<7;c++){const x=-10+c*3.3,z=-5+r*4;B(1.6,1.1,1.6,0x6a6a72,x,.55,z);M(new THREE.CylinderGeometry(.7,.8,.6,14),0x8a8a92,x,1.3,z);M(new THREE.CylinderGeometry(.74,.74,.08,14),0x2a2a2a,x,1.62,z);pots.push([x,1.7,z]);k.B(.12,1.6,.12,0xcfcfd8,x+.9,.8,z,{ns:true})}
    steam(k,pots.slice(0,10));
    for(let i=0;i<6;i++){B(1.2,.9,1,0xc8a878,-12+i*1.4,.45,6.8);B(.9,.3,.7,0x8a5a2a,-12+i*1.4,1,6.8,{ns:true})}
    B(14,.3,1,0x5a5a62,5,.8,6.6);for(let i=0;i<14;i++)B(.5,.2,.3,[0xf4f4f6,0xc8a878][i%2],-1+i*.9,1.05,6.6,{ns:true});
    B(12,2.8,.15,0x3a2a1a,0,3,zb+.1,{ns:true});for(let r=0;r<5;r++)for(let c=0;c<18;c++)B(.6,.5,.1,[0x8a5a2a,0x7a4a1a][(r+c)%2],-5.8+c*.68,.5+r*.6,zb+.25,{ns:true});
    k.sign('○○ 한방병원 · 약탕원',0,6.4,zb+.1,10,1,'#f4e8c8','#4a2a1a',40);k.sign('탕전 · 제환 · 포장',-8,4.4,zb+.1,3.4,.5,'#fff','#5a3a22',18);
    for(let i=0;i<5;i++)k.npc(-9+i*4.2,-1.6,PI,'idle',i%2===0,30+i*4,GKOUT(0xf4f4f6,0xf4f4f6,{cap:0xf4f4f6}));
    k.npc(2,2,PI,'idle',true,58,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x2a2a3a,tie:0x8a2a3a}));for(let i=0;i<3;i++)k.npc(.4+i*1.2,3.4,PI,'idle',i%2===0,44+i*3,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x3a3a4a}));
    k.walk([[-12,9],[12,9],[12,8.4],[-12,8.4]],.8,0,false,30,GKOUT(0xf4f4f6,0xf4f4f6,{cap:0xf4f4f6}));k.lamp(0,7,0,0xfff4e0,1.2,28);GFIN(k);
  })();
  /* ================= 🐾 수의사 ================= */
  const dog=(k,x,y,z,col,s)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);const D=Bx(g);D(.9*s,.4*s,.4*s,col,0,.1*s,0,{ns:true});D(.34*s,.34*s,.34*s,col,.55*s,.35*s,0,{ns:true});for(const [dx,dz] of[[-.3,-.14],[-.3,.14],[.3,-.14],[.3,.14]])D(.1*s,.34*s,.1*s,col,dx*s,-.14*s,dz*s,{ns:true});D(.4*s,.08*s,.08*s,col,-.55*s,.25*s,0,{ns:true});return g};
  (function(){   // 3단계: 개원한 내 동물병원
    const k=GK('vet_own',18,11,4.4,0xe8ecee,0xf2f8f4,0xe88a3a,'concrete');const {B,M,zb}=k;
    for(let r=0;r<2;r++)for(let c=0;c<5;c++){B(1.4,.9,1.1,0xcfd4d8,-6+c*1.6,.5+r*.95,zb+.8);B(1.2,.7,.06,0x8ab8d8,-6+c*1.6,.5+r*.95,zb+1.37,{ns:true});for(let j=0;j<4;j++)B(.03,.7,.03,0x8a8a92,-6.4+c*1.6+j*.27,.5+r*.95,zb+1.4,{ns:true});if((r+c)%3!==1)dog(k,-6+c*1.6,.5+r*.95,zb+.8,[0xe8b878,0xf4f4f4,0xa89878,0xe8d8a8][(r+c)%4],.5)}
    MCOUNTER(k,4,3.6,5.4,0xfff4e8);k.npc(4,4.6,PI,'idle',false,28,VET(0xe88a3a));k.sign('○○ 동물병원 · 24시',4,3.7,zb+.1,5.4,.6,'#fff','#c8602a',22);
    B(2,.9,1.2,0xcfd4d8,-4,.45,1);dog(k,-4,1.25,1,0xe8b878,1);k.npc(-4,2.4,PI,'idle',true,38,MDOC(0xe88a3a));k.npc(-2.6,2.6,PI,'idle',false,31,MPAT(0xe8c8a0));
    for(let i=0;i<3;i++){B(.6,.5,.8,0x6a8ab8,-6+i*1.2,.25,6);B(.5,.3,.6,0xe8a050,-6+i*1.2,.65,6,{ns:true});k.npc(-5.6+i*2.4,5,PI,'sit',i!==1,26+i*8,MPAT([0xe88a8a,0x8ac8e8,0xe8d88a][i]))}
    B(.9,1.8,.5,0xe88a3a,8,.9,-3);for(let i=0;i<8;i++)B(.2,.3,.2,[0xc83a3a,0x3a6ae8,0xf4d83a][i%3],7.7+(i%3)*.3,.4+Math.floor(i/3)*.4,-2.7,{ns:true});
    for(const x of[-8.2,8.2])k.plant(x,4,1.5);k.lamp(0,3.8,0,0xfffaf0,.9,16);
  })();
  (function(){   // 4단계: 동물의료센터 (CT · 수술실 · 중환자실)
    const k=GK('vet_center',26,16,5.6,0xe0e4e8,0xf2f6f6,0xe88a3a,'concrete');const {B,M,zb}=k;
    M(new THREE.TorusGeometry(1.5,.5,12,26),0xe8e8f0,-8,1.7,-3.4);B(2.6,.5,3.6,0x6a6a72,-8,.9,-3.4);B(1,.3,3,0xcfd4d8,-8,1.2,-3.4,{ns:true});dog(k,-8,1.55,-3.4,0xe8b878,.9);B(2,1.2,1.4,0x3a4a5a,-5.6,.6,-5.4);k.mon(-5.6,1.7,-5.6,0x6ad0ff);k.sign('CT · MRI 영상의학',-8,3.6,zb+.1,3.6,.5,'#fff','#3a5a6a',18);
    B(3.2,.9,1.6,0xcfd4d8,0,.45,-3.4);dog(k,0,1.2,-3.4,0xa89878,1);for(const dx of[-1.4,1.4]){B(.12,3,.12,0xcfcfd8,dx,1.5,-3.4,{ns:true})}B(3.4,.12,.12,0xcfcfd8,0,3,-3.4,{ns:true});for(let i=0;i<3;i++)glow(.8,.1,.6,0xffffff,-.8+i*.8,2.9,-3.4,k.root);k.npc(-1.4,-3.4,PI*.5,'idle',true,44,GKOUT(0x3a8a8a,0x3a8a8a,{cap:0x3a8a8a}));k.npc(1.4,-3.4,-PI*.5,'idle',false,34,GKOUT(0x3a8a8a,0x3a8a8a,{cap:0x3a8a8a}));k.npc(0,-2.2,0,'idle',true,50,GKOUT(0x3a8a8a,0x3a8a8a,{cap:0x3a8a8a}));k.sign('수술실',0,3.6,zb+.1,2,.5,'#fff','#c83a3a',18);
    for(let i=0;i<8;i++){B(1.2,.8,1,0xcfd4d8,5+(i%4)*1.5,.4+Math.floor(i/4)*.85,-5);B(1,.6,.06,0x8ab8d8,5+(i%4)*1.5,.4+Math.floor(i/4)*.85,-4.46,{ns:true});if(i%2===0)dog(k,5+(i%4)*1.5,.4+Math.floor(i/4)*.85,-5,[0xe8b878,0xf4f4f4,0xa89878][i%3],.4)}k.sign('중환자실(ICU)',7.5,3,zb+.1,3,.5,'#fff','#e88a3a',18);
    MCOUNTER(k,-5,5.4,6,0xfff4e8);k.npc(-5,6.4,PI,'idle',false,28,VET(0xe88a3a));
    k.sign('○○ 동물의료센터',3,4.6,zb+.1,8,.9,'#fff','#c8602a',30);
    for(let i=0;i<4;i++)k.npc(2+i*2,3.4,PI,'idle',i%2===0,28+i*8,MPAT([0xe88a8a,0x8ac8e8,0xe8d88a,0xa8d8a8][i]));
    for(let i=0;i<2;i++)dog(k,3+i*4,.5,5,[0xe8b878,0xf4f4f4][i],.8);k.lamp(0,5,0,0xfffaf0,1.1,22);
  })();
  (function(){   // 5단계: 동물병원 그룹 본사
    const k=GK('vet_group',30,20,7.5,0xd8dce0,0xf4f6f6,0xe88a3a,'concrete',{pos:[18,9,16],look:[0,2.4,-3.4]},{hemi:1,sun:.5},0xe8eef0);const {B,M,zb}=k;
    B(22,5,.2,0x14283a,0,3.6,zb+.1,{ns:true});canvasPlane(21.6,4.6,1300,276,(c,cw,ch)=>{c.fillStyle='#0e2234';c.fillRect(0,0,cw,ch);c.fillStyle='#1c4a5a';c.fillRect(30,24,520,228);c.fillStyle='#ffb84a';for(let i=0;i<44;i++){c.beginPath();c.arc(50+((i*89)%480),44+((i*61)%190),7,0,PI*2);c.fill()}c.fillStyle='#ffe8a0';c.font='bold 46px sans-serif';c.fillText('전국 140개 동물병원',590,80);c.fillStyle='#cfe8f0';c.font='30px sans-serif';c.fillText('연 진료 건수 38만',590,136);c.fillText('반려동물 건강 데이터 플랫폼',590,184);c.fillText('해외 지점 확장 3개국',590,232)},k.root,0,3.6,zb+.22);
    k.sign('○○ 동물병원 그룹',0,7,zb+.1,10,1,'#fff','#c8602a',42);
    B(10,.14,3,0x5a6a7a,-2,.9,-.4);for(const dx of[-4.6,4.6])for(const dz of[-1.2,1.2])B(.14,.9,.14,0x3a4a5a,-2+dx,.45,-.4+dz,{ns:true});for(let i=0;i<6;i++){k.chair(-5.8+i*1.8,-1.8,0x2a3a4a);k.chair(-5.8+i*1.8,1,0x2a3a4a);k.npc(-5.8+i*1.8,-1.8,0,'sit',i%2===0,44+i*2,MSUIT([0x2a2a3a,0x3a2a3a][i%2]));k.npc(-5.8+i*1.8,1,PI,'sit',i%3===0,36+i,MDOC(0xe88a3a))}
    B(2.4,2,2.4,0xf4f4f6,8.4,1,-1);B(1.4,1.4,1.4,0xe8e0d0,8.4,2.6,-1);dog(k,8.4,3.6,-1,0xe8b878,1.6);k.sign('우리 가족 마스코트',8.4,.5,.22,2,.4,'#c8602a','#fff',14);
    for(let i=0;i<4;i++){B(1.2,2.4,.3,0xe8e8f0,-12+i*2.4,1.2,zb+1);k.sign('지점 '+(i+1),-12+i*2.4,2.4,zb+1.18,1,.4,'#c8602a','#fff',13);B(1,1.8,.06,0xcfe8f4,-12+i*2.4,1.2,zb+1.2,{ns:true})}
    k.npc(2,4,PI,'idle',true,55,MSUIT(0x1a1a2a));for(let i=0;i<3;i++)k.npc(.2+i*1.2,5.4,PI,'idle',i%2===0,42+i*3,MDOC(0xe88a3a));
    B(.4,.4,.4,0x2a2a2a,-12,.2,5);k.plant(-13,6,2);k.plant(13,6,2);k.lamp(0,6.6,0,0xfff4e8,1.2,28);
  })();
})();
