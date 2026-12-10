/* ===== 농부: 승진 단계마다 땅이 커진다 — 텃밭 → 밭 → 경운기 → 트랙터 농장 → 끝없는 대농장 ===== */
(function(){
  const PI=Math.PI;
  const FARM=(c)=>GKOUT(c,0x5a4a3a,{cap:0xd8c070});
  /* 밭: 이랑마다 작물이 자란다 (캔버스 평면) */
  function field(k,w,d,x,z,o){o=o||{};const px=Math.round(w*22),pz=Math.round(d*22);const m=canvasPlane(w,d,px,pz,(c,cw,ch)=>{c.fillStyle=o.soil||'#6a4a2a';c.fillRect(0,0,cw,ch);const n=Math.max(4,Math.round(d/(o.gap||1.0)));for(let i=0;i<n;i++){const y=(i+.5)*ch/n;c.fillStyle=o.row||'#5a3a1e';c.fillRect(0,y-ch/n*.28,cw,ch/n*.56);if(o.crop){c.fillStyle=o.crop;for(let j=0;j<cw/(o.dot||14);j++){c.beginPath();c.arc(j*(o.dot||14)+6,y,(o.r||3.4),0,PI*2);c.fill()}}}},k.root);m.rotation.x=-PI/2;m.position.set(x,.06,z);return m}
  function fence(k,x0,x1,z,c){for(let x=x0;x<=x1;x+=1.2){k.B(.12,.9,.12,c||0x8a6a3a,x,.45,z,{ns:true})}k.B(x1-x0,.08,.08,c||0x8a6a3a,(x0+x1)/2,.75,z,{ns:true});k.B(x1-x0,.08,.08,c||0x8a6a3a,(x0+x1)/2,.4,z,{ns:true})}
  function tractor(k,s,body,y){const g=new THREE.Group();k.root.add(g);const T=Bx(g);const M=(geo,c,x,yy,z)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,yy,z);g.add(m);return m};
    T(2.2*s,.9*s,1.1*s,body,0,.9*s,0,{ns:true});T(1.2*s,.7*s,1*s,body,.6*s,1.6*s,0,{ns:true});T(1.3*s,.06*s,1.1*s,0x2a2a32,.5*s,2.5*s,0,{ns:true});for(const dz of[-.5,.5])for(const dx of[.2,1])T(.06*s,.8*s,.06*s,0x2a2a32,dx*s,2.1*s,dz*s,{ns:true});
    T(.9*s,.6*s,.9*s,0x2a2a32,-.9*s,1.5*s,0,{ns:true});M(new THREE.CylinderGeometry(.1*s,.1*s,.8*s,8),0x2a2a2a,-1.15*s,2.2*s,.3*s);
    for(const dz of[-.75,.75]){M(new THREE.CylinderGeometry(.85*s,.85*s,.4*s,16),0x1a1a1a,.5*s,.85*s,dz*s).rotation.x=PI/2;M(new THREE.CylinderGeometry(.4*s,.4*s,.42*s,12),0xd8c04a,.5*s,.85*s,dz*s).rotation.x=PI/2;M(new THREE.CylinderGeometry(.5*s,.5*s,.3*s,14),0x1a1a1a,-1*s,.5*s,dz*.7*s).rotation.x=PI/2}
    T(.4*s,.5*s,.4*s,0xe8b878,.6*s,1.7*s,0,{ns:true});T(.3*s,.3*s,.3*s,0xeab88f,.6*s,2.1*s,0,{ns:true});T(.4*s,.1*s,.4*s,0xd8c070,.6*s,2.3*s,0,{ns:true});
    g.position.y=y||0;return g}
  /* 1단계: 작은 텃밭 */
  (function(){
    const k=GK('farm_plot',16,11,6,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[9,6.2,9],look:[0,.6,-.6]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    field(k,6,4.4,0,-.4,{soil:'#7a5a34',row:'#5a3a1e',crop:'#6ab04a',dot:13,r:2.6,gap:.9});
    fence(k,-3.4,3.4,-2.9);fence(k,-3.4,3.4,2.1);B(.12,.9,4.9,0x8a6a3a,-3.4,.45,-.4,{ns:true});B(.12,.9,4.9,0x8a6a3a,3.4,.45,-.4,{ns:true});
    B(.1,1.8,.1,0x8a6a3a,-2,.9,-1.2,{ns:true});B(1.2,.1,.1,0x8a6a3a,-2,1.5,-1.2,{ns:true});B(.4,.5,.2,0xd8c070,-2,1.6,-1.2,{ns:true});M(new THREE.ConeGeometry(.3,.4,8),0xd8b84a,-2,2.1,-1.2);
    B(2.4,2.2,1.8,0xb8885a,-6,1.1,-3.6);B(2.8,.3,2.2,0x8a3a2a,-6,2.3,-3.6,{ns:true});B(.8,1.3,.08,0x6a4a2a,-6,.7,-2.66,{ns:true});
    M(new THREE.CylinderGeometry(.34,.28,.4,10),0x3a8ac8,3.8,.2,2.6);B(.6,.05,.6,0xcfcfd8,3.8,.45,2.6,{ns:true});
    B(.9,.3,.6,0x6a4a2a,4.4,.5,-1);B(.08,.6,.08,0x2a2a2a,4.4,.9,-.7,{ns:true});M(new THREE.CylinderGeometry(.22,.22,.12,12),0x2a2a2a,4.4,.3,-.4).rotation.z=PI/2;
    B(.1,1.4,.1,0x8a6a3a,5.6,.7,-2.4,{ns:true});B(.5,.12,.1,0xcfcfd8,5.8,1.4,-2.4,{ns:true});
    k.sign('우리 텃밭',-4.6,.9,2.2,1.4,.34,'#fff','#5a3a1e',16);
    k.npc(-1,-.4,PI*.3,'water',true,22,FARM(0xe8d8b8));k.npc(1.8,.2,PI,'carry',true,64,FARM(0x6a8a4a));
    k.o.tick=(T)=>{};
  })();
  /* 2단계: 조금 커진 밭 */
  (function(){
    const k=GK('farm_field',24,16,7,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[14,8,13],look:[-.4,.4,-1.4]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    field(k,14,8,0,-1,{soil:'#7a5a34',row:'#5a3a1e',crop:'#4aa83a',dot:12,r:3,gap:.9});field(k,6,8,-9.4,-1,{soil:'#8a6a3a',row:'#6a4a22',crop:'#d8b84a',dot:12,r:3,gap:.9});
    fence(k,-12,8,-5.6);fence(k,-12,8,3.6);
    B(3.4,2.6,2.4,0xc8986a,-9.6,1.3,-9.4);B(3.9,.4,2.9,0x8a3a2a,-9.6,2.8,-9.4,{ns:true});B(4,2.8,3,0x8a4a2a,-5,1.4,-9.6);B(4.4,.4,3.4,0x4a3a3a,-5,3,-9.6,{ns:true});
    M(new THREE.CylinderGeometry(.6,.6,.8,12),0x8a8a92,8.6,.4,-3);B(.1,1.6,.1,0x5a3a22,8.2,1.2,-3,{ns:true});B(.1,1.6,.1,0x5a3a22,9,1.2,-3,{ns:true});
    for(let i=0;i<6;i++)M(new THREE.CylinderGeometry(.5,.5,.8,12),0xe8c860,7+(i%3)*1.1,.4+Math.floor(i/3)*.8,3+(i%2)*.0).rotation.z=PI/2;
    const cult=new THREE.Group();k.root.add(cult);const Cb=Bx(cult);Cb(1.2,.7,.7,0xc83a3a,0,.8,0,{ns:true});Cb(.1,1,.1,0x2a2a2a,-.5,1.5,0,{ns:true});Cb(.8,.08,.08,0x2a2a2a,-.9,1.9,0,{ns:true});for(const dz of[-.35,.35])Cb(.14,.5,.14,0x6a6a72,.4,.35,dz,{ns:true});const wh=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.5,12),new THREE.MeshLambertMaterial({color:0x2a2a2a}));wh.rotation.x=PI/2;wh.position.set(-.2,.34,0);cult.add(wh);
    B(1.4,.8,.8,0x8a6a3a,-3,.4,4.6);M(new THREE.CylinderGeometry(.3,.3,.12,10),0x2a2a2a,-3,.3,5.1).rotation.z=PI/2;
    k.npc(-4,-2.6,PI,'water',true,30,FARM(0xe8d8b8));k.npc(3,-3.2,PI,'carry',false,28,FARM(0xe8a0a0));k.npc(5.4,.8,PI*.5,'idle',true,66,FARM(0x6a8a4a));
    k.sign('○○ 농장',-7.4,.6,-7.8,1.6,.4,'#fff','#4a2a1a',16);
    k.o.tick=(T)=>{const p=(T*.07)%1;cult.position.set(-6+p*12,0,-1.6+(Math.floor(T*.07)%2)*2.1);cult.rotation.y=PI/2*0};
  })();
  /* 3단계: 큰 밭과 경운기 */
  (function(){
    const k=GK('farm_tiller',32,22,8,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[18,10,17],look:[-.6,.3,-2]},{hemi:1,sun:.7},0xbfe0f4);const {B,M,zb}=k;
    field(k,20,12,2,-1.6,{soil:'#7a5a34',row:'#5a3a1e',crop:'#3a9a2a',dot:12,r:3.4,gap:.9});field(k,8,12,-11,-1.6,{soil:'#8a6a3a',row:'#6a4a22',crop:'#e8c84a',dot:12,r:3.4,gap:.9});
    fence(k,-15,12,-8);fence(k,-15,12,4.8);
    B(5,3.6,3.4,0xc8986a,-12,1.8,-12.6);B(5.6,.5,4,0x8a3a2a,-12,3.8,-12.6,{ns:true});M(new THREE.CylinderGeometry(1.3,1.3,6,16),0xe8e0c8,-6,3,-13);M(new THREE.ConeGeometry(1.5,1.2,16),0x8a8a92,-6,6.6,-13);B(.9,1.6,.1,0x4a3a2a,-6,.8,-11.7,{ns:true});
    for(let i=0;i<5;i++)B(.2,.2,12,0x3a8ac8,-7+i*0,.3+i*.0,-1.6+i*.0).visible=false;B(.24,.24,14,0x3a8ac8,13.6,.3,-1.6,{ns:true});
    const tl=new THREE.Group();k.root.add(tl);const Tb=Bx(tl);Tb(1.6,.9,1,0xc83a3a,0,1,0,{ns:true});Tb(.14,1.2,.14,0x2a2a2a,-.7,1.9,.3,{ns:true});Tb(1.2,.08,.08,0x2a2a2a,-1.1,2.5,0,{ns:true});for(const dz of[-.55,.55]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.3,14),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(.2,.5,dz);tl.add(w)}Tb(1.6,.6,1.4,0x8a6a3a,1.8,.7,0,{ns:true});Tb(.4,.5,.3,0xe8b878,-.2,1.7,0,{ns:true});Tb(.3,.3,.3,0xeab88f,-.2,2.1,0,{ns:true});Tb(.4,.08,.4,0xd8c070,-.2,2.3,0,{ns:true});
    const trail=B(.01,.01,.01,0x4a2a14,0,.07,0,{ns:true});
    for(let i=0;i<8;i++)B(1,.6,.7,0xe8c860,10+(i%4)*1.2,.3+Math.floor(i/4)*.6,6+(i%2)*.0,{ns:true});
    k.npc(-6.4,-5.6,PI,'water',true,32,FARM(0xe8d8b8));k.npc(4.2,-7,PI,'carry',false,29,FARM(0xe8a0a0));k.npc(-2,5.6,PI*.4,'idle',true,68,FARM(0x6a8a4a));k.npc(9,3.4,PI,'wave',true,40,FARM(0x3a6ac8));
    k.sign('○○ 농장 · 경운기 작업',-12,.6,-10.8,2,.4,'#fff','#4a2a1a',14);
    k.o.tick=(T)=>{const lane=Math.floor(T*.06)%5,p=(T*.06)%1;tl.position.set(-10+p*18,0,-6.4+lane*1.8);tl.rotation.y=0};
  })();
  /* 4단계: 트랙터 농장 */
  (function(){
    const k=GK('farm_tractor',48,30,10,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[26,13,24],look:[-1,.4,-3]},{hemi:1,sun:.75},0xbfe0f4);const {B,M,zb}=k;
    field(k,32,16,3,-3,{soil:'#7a5a34',row:'#5a3a1e',crop:'#3a9a2a',dot:12,r:3.6,gap:1.1});field(k,11,16,-18,-3,{soil:'#8a6a3a',row:'#6a4a22',crop:'#e8c84a',dot:12,r:3.6,gap:1.1});
    B(24,.05,.3,0x5a5a62,0,.05,10,{ns:true});fence(k,-22,18,-11.4);fence(k,-22,18,5.6);
    B(7,5,4.6,0xc8986a,-17,2.5,-14);B(7.8,.7,5.4,0x8a3a2a,-17,5.2,-14,{ns:true});B(1.4,2.4,.1,0x4a3a2a,-17,1.2,-11.6,{ns:true});
    for(let i=0;i<2;i++){M(new THREE.CylinderGeometry(1.6,1.6,8,18),0xe8e0c8,-8+i*4,4,-14);M(new THREE.ConeGeometry(1.8,1.4,18),0x8a8a92,-8+i*4,8.7,-14)}
    B(4.6,3,3.4,0xe8d8b8,-3,1.5,-14);B(5.2,.5,4,0x6a3a2a,-3,3.2,-14,{ns:true});
    const t1=tractor(k,1.6,0x3aa84a,0);const t2=tractor(k,1.2,0xe8603a,0);
    const trailer=new THREE.Group();k.root.add(trailer);const Rb=Bx(trailer);Rb(3,1,1.6,0x8a6a3a,0,.9,0,{ns:true});for(let i=0;i<6;i++)Rb(.4,.4,.4,0xe8c860,-1+i*.4,1.6,(i%2?.3:-.3),{ns:true});for(const dx of[-.9,.9])for(const dz of[-.8,.8]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.2,12),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(dx,.4,dz);trailer.add(w)}
    B(2,1.2,1.4,0x3a6ac8,12,.9,8);B(1.4,.8,1.2,0x3a6ac8,12.4,1.7,8,{ns:true});
    for(let i=0;i<10;i++)B(.4,.4,.4,0xe8c860,8+(i%5)*.5,.2+Math.floor(i/5)*.4,10,{ns:true});
    k.npc(-14,-9.6,PI,'idle',true,44,FARM(0x3a6ac8));k.npc(2,6.8,PI,'wave',true,38,FARM(0xe8d8b8));k.npc(9,5,PI*.6,'carry',false,30,FARM(0xe8a0a0));k.npc(-8,3.4,PI*.4,'idle',true,64,FARM(0x6a8a4a));
    k.sign('○○ 농장 대표',-17,.7,-11.5,2.4,.5,'#fff','#4a2a1a',18);
    k.o.tick=(T)=>{const lane=Math.floor(T*.04)%6,p=(T*.04)%1;t1.position.set(-14+p*30,0,-9+lane*2.2);t1.rotation.y=0;trailer.position.set(-14+p*30-3.4,0,-9+lane*2.2);t2.position.set(14-((T*.05)%1)*28,0,7.2);t2.rotation.y=PI};
  })();
  /* 5단계: 지평선까지 이어지는 대농장 */
  (function(){
    const k=GK('farm_vast',76,48,16,0x6aa84a,0xbfe0f4,0x6a8a4a,'grass',{pos:[40,26,38],look:[-2,.4,-4]},{hemi:1,sun:.8},0xbfe0f4);const {B,M,zb}=k;
    const FC=[['#7a5a34','#3a9a2a'],['#8a6a3a','#e8c84a'],['#6a4a2a','#6ab04a'],['#8a7a4a','#d8a838'],['#7a5a34','#c8d85a'],['#6a4a2a','#4aa83a']];
    let idx=0;for(let r=0;r<3;r++)for(let c=0;c<6;c++){const w=11,d=10,x=-30+c*(w+1.2),z=-17+r*(d+1.4);const f=FC[(c+r*2)%FC.length];field(k,w,d,x+w/2-4,z+d/2,{soil:f[0],row:'#4a2a14',crop:f[1],dot:12,r:3.8,gap:1.3})}
    for(let r=0;r<3;r++)B(76,.05,.6,0x6a6a72,0,.05,-12+r*11.4,{ns:true});
    const pivot=new THREE.Group();pivot.position.set(30,0,14);k.root.add(pivot);const Pb=Bx(pivot);Pb(.6,3,.6,0xcfcfd8,0,1.5,0,{ns:true});Pb(18,.3,.3,0xcfcfd8,9,3,0,{ns:true});for(let i=0;i<5;i++){Pb(.3,1.4,.3,0xcfcfd8,3.6+i*3.4,2.3,0,{ns:true});Pb(.4,.1,.4,0x3a8ac8,3.6+i*3.4,1.5,0,{ns:true})}
    const silos=[];for(let i=0;i<5;i++){M(new THREE.CylinderGeometry(2.2,2.2,12,20),0xe8e0c8,-34+i*5,6,-20.6);M(new THREE.ConeGeometry(2.4,1.8,20),0x8a8a92,-34+i*5,12.9,-20.6)}B(10,6,5,0xc8986a,-27,3,-21);B(11,.8,6,0x8a3a2a,-27,6.4,-21,{ns:true});B(7,4,4,0xe8d8b8,-12,2,-21.4);B(7.6,.6,4.6,0x6a3a2a,-12,4.2,-21.4,{ns:true});
    const tr=[];for(let i=0;i<3;i++)tr.push(tractor(k,2,[0x3aa84a,0xe8603a,0x3a6ac8][i],0));
    const comb=new THREE.Group();k.root.add(comb);const Cb=Bx(comb);Cb(4.4,2.4,2.6,0xe8c83a,0,1.8,0,{ns:true});Cb(1.6,1.6,2,0xe8c83a,1.6,3.3,0,{ns:true});Cb(1.4,.06,2.2,0x2a2a32,1.6,4.1,0,{ns:true});Cb(1,2,3.6,0xc8a830,3.2,.7,0,{ns:true});Cb(1.4,.4,3.6,0x8a8a92,4.2,.3,0,{ns:true});for(const dz of[-1.3,1.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.5,16),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(.8,.9,dz);comb.add(w)}Cb(.5,.5,.5,0xe8b878,1.6,3.6,0,{ns:true});Cb(.34,.34,.34,0xeab88f,1.6,4.1,0,{ns:true});
    const drone=new THREE.Group();k.root.add(drone);const Dd=Bx(drone);Dd(.8,.2,.8,0x2a2a32,0,0,0,{ns:true});for(const [dx,dz] of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]]){Dd(.1,.06,.1,0x2a2a32,dx*.8,0,dz*.8,{ns:true});Dd(.7,.03,.1,0x6a6a72,dx*1.1,.1,dz*1.1,{ns:true})}
    for(let i=0;i<4;i++)B(2,1.2,3.4,0x3a6ac8,24+i*2.4,.7,-20,{ns:true});
    for(let i=0;i<10;i++)k.npc(-26+i*5.2,18,PI,i%2?'carry':'water',i%3!==0,24+i*4,FARM([0xe8d8b8,0xe8a0a0,0x6a8a4a,0x3a6ac8][i%4]));
    k.sign('○○ 농업 법인',-16,.4,18.6,5,.8,'#fff','#2a4a1a',26);
    k.o.tick=(T)=>{tr.forEach((t,i)=>{const lane=i;const p=((T*.035+i*.33)%1);t.position.set(-30+p*60,0,-14+lane*11.4+(Math.sin(i)*1));t.rotation.y=0});const q=(T*.03)%1;comb.position.set(34-q*66,0,2.4);comb.rotation.y=PI;pivot.children[1].parent.rotation.y=T*.18;drone.position.set(Math.cos(T*.25)*20,6+Math.sin(T*1.2)*.4,Math.sin(T*.25)*10-4);drone.rotation.y=T;drone.children.slice(1).forEach(c=>{})};
  })();
})();
