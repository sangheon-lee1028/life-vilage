/* ===== 👑 디자이너 5단계 전용: 패션 위크 피날레 · 브랜드 대표 인사 =====
 * design_finale  유리 돔 지붕의 대전시궁 · 거울처럼 빛나는 긴 런웨이 · 피날레 모델 행렬 · 끝에서 꽃다발 들고 인사하는 대표
 *                기립박수 맨 앞줄 · 파파라치 플래시 · 공중의 거대한 금빛 모노그램 · 흩날리는 꽃잎과 금빛 조명
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  try{const k=GK('design_finale',56,50,28,0xe8e4dc,0xf4efe4,0xd8b048,'tile',{pos:[11,6,16],look:[-1,3.6,-6]},{hemi:.85,sun:.4},0x1a1410,{x:0,y:.8,z:-14,yaw:0});k.ticks=[];const{B,M,zb}=k;
    /* 유리 돔 지붕 (철골 아치 · 투명 유리 · 황혼빛 하늘) */
    const dome=new THREE.Mesh(new THREE.SphereGeometry(26,32,12,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0xbfd8f0,transparent:true,opacity:.2,side:THREE.DoubleSide}));dome.scale.y=.5;dome.position.y=16;k.root.add(dome);
    for(let i=0;i<16;i++){const a=i/16*PI*2;const arc=new THREE.Mesh(new THREE.TorusGeometry(26,.18,6,40,PI/2),new THREE.MeshLambertMaterial({color:0x3a4a3a}));const g=new THREE.Group();g.position.y=16;g.rotation.y=a;g.scale.y=.5;k.root.add(g);g.add(arc)}
    for(const s of[-1,1])for(let i=0;i<6;i++)B(.6,16,.6,0x3a4a3a,s*20,8,-20+i*8,{ns:true});
    /* 거울 런웨이 (길게) + 양쪽 빛 테두리 */
    B(5,.8,36,0x1a1a1e,0,.4,-2);const strip=[];for(const s of[-1,1])strip.push(G(k,.12,.05,36,0xfff0c8,s*2.5,.82,-2));const shine=k.M(new THREE.PlaneGeometry(4.8,36),0xe8e8f0,0,.82,-2,0x3a3a42,.35);shine.rotation.x=-PI/2;
    /* 끝 무대: 거대한 금빛 모노그램 · 계단 · 꽃 아치 */
    B(14,1.2,6,0x14141a,0,.6,-20);for(let i=0;i<3;i++)B(8-i*1.6,.4,1,0x14141a,0,1.4+i*.4,-21.6-i*.6);
    const mono=canvasPlane(10,10,300,300,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#e8c860';c.lineWidth=10;c.beginPath();c.arc(150,150,130,0,PI*2);c.stroke();c.lineWidth=4;c.beginPath();c.arc(150,150,112,0,PI*2);c.stroke();
      c.fillStyle='#e8c860';c.font="bold 150px Georgia,serif";c.textAlign='center';c.textBaseline='middle';c.fillText('K',118,158);c.save();c.translate(186,150);c.scale(-1,1);c.fillText('K',0,8);c.restore();
      for(let i=0;i<5;i++){const x=95+i*27;c.beginPath();c.moveTo(x,40);c.lineTo(x+10,20);c.lineTo(x+20,40);c.fill()}},k.root,0,11,-23);
    const flowers=[];for(let i=0;i<40;i++){const a=i/39*PI;flowers.push(SPH(k,.32,[0xf4f0e8,0xe8a0b8,0xd8283a,0xf4d8e0][i%4],Math.cos(a)*-7,1.6+Math.sin(a)*7,-22.6,0x301018))}
    /* 피날레 모델 행렬 (런웨이 위를 걸어 나와 돌아간다) */
    const GOWN=[[0x14141a,0x14141a],[0xf4f0e8,0xf4f0e8],[0xc8102a,0xc8102a],[0xe8c860,0xe8c860],[0x2a2a4a,0x2a2a4a],[0xf4d8e0,0xf4d8e0]];
    const models=[];for(let i=0;i<10;i++){const c=GOWN[i%6];const p=addNpc(k.o,0,0,0,{pose:'walk',y:.8,age:22+i%5,male:i%4===3,outfit:GKOUT(c[0],c[1],{jacket:c[0],skirt:i%4!==3,shoe:0x14141a})});models.push({p,ph:i/10})}
    /* 대표 옆: 꽃다발 · 뒤따르는 수석 디자이너들 */
    const bq=[];for(let i=0;i<9;i++)bq.push(SPH(k,.1,[0xd8283a,0xf4f0e8,0xe8a0b8][i%3],(i%3-1)*.14+.5,2.4+Math.floor(i/3)*.12,-13.6,0x301018));
    for(const x of[-2,2])k.npc(x,-16,0,'wave',x<0,34,GKOUT(0x14141a,0x14141a,{jacket:0x14141a}));
    /* 기립박수하는 맨 앞줄 · 객석 수백 명 · 파파라치 플래시 */
    const aud=[];for(const s of[-1,1])for(let r=0;r<7;r++)for(let c=0;c<16;c++)aud.push({x:s*(3.6+r*1.3),y:r*.3,z:-17+c*2.1,yaw:s>0?-PI/2:PI/2,top:[0x14141a,0xf4f0e8,0xc8102a,0x2a2a4a,0xe8c860,0x8a5a3a][(r+c)%6],bottom:0x14141a,ph:c*.3+r});
    for(const s of[-1,1])for(let r=0;r<7;r++)B(1.3,r*.3+.01,34,0x2a2420,s*(3.6+r*1.3),r*.15,-2,{ns:true});
    PEOPLE(k,aud,{anim:'cheer'});
    const ph=[];for(let i=0;i<14;i++){const x=(i%2?1:-1)*(1.4+(i%3)*.3),z=14-(i%7)*.6;k.npc(x,z,PI+(i%2?.3:-.3),'film',i%3!==0,30,GKOUT(0x2a2a32,0x2a2a32,{}));const f=G(k,.3,.3,.04,0xffffff,x,1.7,z-.4);f.visible=false;ph.push(f)}
    /* 꽃잎 · 금빛 조명 빔 · 자막 */
    GCONF(k,{n:220,x:0,w:16,z:-8,d:30,h:18,pal:[0xd8283a,0xf4d8e0,0xe8c860,0xf4f0e8]});
    const beams=[];for(let i=0;i<8;i++)beams.push(GBEAM(k,-14+i*4,22,-18+(i%2)*10,[0xfff0c8,0xe8c860][i%2],24,2));
    k.sign('GLOBAL FASHION WEEK · 피날레 · 올해의 디자이너',0,18.6,-24,20,1.4,'#e8c860','#1a1410',56);
    k.lamp(0,12,-14,0xffe8c0,1.6,30);k.lamp(0,10,6,0xffd8a0,.8,40);
    k.ticks.push(T=>{models.forEach((o,i)=>{const q=(T*.07+o.ph)%1;const out=q<.5;const z=out?-16.8+q*2*28.8:12-(q-.5)*2*28.8;o.p.g.position.set(k.o.cx+(out?-1.3:1.3),.8,z);o.p.g.rotation.y=out?0:PI});
      beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.5+i)*.3);ph.forEach((f,i)=>f.visible=Math.sin(T*7+i*9.7)>.9);strip.forEach(s=>s.material.color.setHSL(.12,.8,.8+.1*Math.sin(T*2)));
      mono.scale.setScalar(1+.02*Math.sin(T*1.2));flowers.forEach((f,i)=>f.scale.setScalar(1+.08*Math.sin(T*2+i)))});GFIN(k)}catch(e){console.warn('design-king scene',e)}
})();
