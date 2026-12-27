/* ===== 마을(지방) 다듬기: 논밭 · 헛간 · 풍차 · 개울 · 가축 · 구름 · 새 · 굴뚝 연기 =====
 * 도시(S.city>0)가 아닐 때 village 그룹에 함께 보인다. */
const VP={clouds:[],blades:null,smoke:[],birds:[],cows:[],hens:[]};
(function(){
  const V2=(w,h,d,c,x,y,z,p,o)=>cbox(w,h,d,c,x,y,z,p||village,o);
  /* 논 · 밭 */
  const field=(x,z,w,d,col,rows)=>{V2(w+.6,.12,d+.6,0xa8884a,x,.06,z,null,{ns:true});V2(w,.14,d,0x7ac8e0,x,.1,z,null,{ns:true});
    for(let i=0;i<rows;i++)for(let k=0;k<Math.floor(w/1.1);k++)V2(.12,.45,.12,col,x-w/2+.6+k*1.1,.34,z-d/2+.7+i*(d-1.4)/Math.max(1,rows-1),null,{ns:true})};
  for(const [x,z,c] of[[-34,-18,0x6ab83a],[-34,-9,0x8fc84a],[-34,0,0xc8b84a],[-34,9,0x7ac84a],[-34,18,0x6ab83a],[36,-18,0xc8b84a],[36,-9,0x8fc84a],[36,0,0x6ab83a],[36,9,0xd0c050]])field(x,z,11,6.2,c,4);
  /* 헛간 · 사일로 · 건초더미 · 허수아비 */
  const barn=new THREE.Group();barn.position.set(-27,0,26);village.add(barn);
  V2(8,4.5,6,0xb8402a,0,2.25,0,barn);V2(8.6,.4,6.6,0x6a3a2a,0,4.7,0,barn);V2(7,.4,6,0x7a3a2a,0,5.2,0,barn);V2(5,.5,5.4,0x6a3a2a,0,5.7,0,barn);V2(2.6,3.2,.2,0xf4e8d0,0,1.7,3.05,barn);
  V2(.2,3.3,.2,0x8a5a3a,-1.3,1.7,3.1,barn);V2(.2,3.3,.2,0x8a5a3a,1.3,1.7,3.1,barn);
  const silo=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,7,14),new THREE.MeshLambertMaterial({color:0xc8ccd4}));silo.position.set(-21.5,3.5,24);village.add(silo);const dome=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,8,0,6.3,0,1.57),new THREE.MeshLambertMaterial({color:0x8a8e98}));dome.position.set(-21.5,7,24);village.add(dome);
  for(const [x,z] of[[-17,26],[-15.4,27.4],[-18.4,28]]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.9,1,1.4,10),new THREE.MeshLambertMaterial({color:0xe0c050}));h.position.set(x,.7,z);village.add(h)}
  V2(.12,2,.12,0x7a5a3a,30,1,18,null,{ns:true});V2(1.4,.12,.12,0x7a5a3a,30,1.8,18,null,{ns:true});V2(.5,.5,.5,0xe8c898,30,2.3,18,null,{ns:true});V2(.7,.14,.7,0xc8a050,30,2.7,18,null,{ns:true});V2(.5,.8,.3,0x4a6aa0,30,1.4,18,null,{ns:true});   // 허수아비
  /* 풍차 */
  const wm=new THREE.Group();wm.position.set(30,0,26);village.add(wm);V2(2.4,7,2.4,0xf0ece0,0,3.5,0,wm);V2(3,.6,3,0x8a5a3a,0,7.2,0,wm);
  const bl=new THREE.Group();bl.position.set(0,6.5,1.5);wm.add(bl);for(let i=0;i<4;i++){const a=new THREE.Group();a.rotation.z=i*Math.PI/2;bl.add(a);V2(.3,4.2,.12,0xe8e8f0,0,2.4,0,a,{ns:true});V2(1.1,3,.06,0xf8f4e8,.6,2.6,0,a,{ns:true})}VP.blades=bl;
  /* 개울 + 나무다리 */
  V2(90,.12,3.6,0x6ac0e8,0,.05,-27,null,{ns:true});V2(90,.14,.5,0x8a8a84,0,.08,-25.1,null,{ns:true});V2(90,.14,.5,0x8a8a84,0,.08,-28.9,null,{ns:true});
  V2(4,.3,5.2,0x8a5a2b,12,.4,-27,null);V2(4,.9,.14,0x6a4a22,12,.9,-24.6,null,{ns:true});V2(4,.9,.14,0x6a4a22,12,.9,-29.4,null,{ns:true});
  /* 가축: 소 · 닭 */
  const cow=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;village.add(g);V2(1.8,1,.9,0xf4f0e8,0,1.1,0,g);V2(.7,.7,.7,0xf4f0e8,1.1,1.4,0,g);V2(.5,.3,.5,0xe8b0a0,1.5,1.2,0,g,{ns:true});for(const [dx,dz] of[[-.6,-.3],[-.6,.3],[.6,-.3],[.6,.3]])V2(.2,.7,.2,0xd8d0c0,dx,.35,dz,g,{ns:true});V2(.6,.5,.92,0x2a2a2a,-.2,1.2,0,g,{ns:true});for(const e of[-1,1]){V2(.12,.14,.3,0xf4f0e8,1.05,1.8,e*.42,g,{ns:true});V2(.08,.24,.08,0xe8d8a8,1.15,1.88,e*.2,g,{ns:true});V2(.06,.08,.02,0x222222,1.46,1.55,e*.2,g,{ns:true})}V2(.08,.7,.08,0xd8d0c0,-.95,1.05,0,g,{ns:true}).rotation.z=-.35;VP.cows.push(g)};
  cow(-30,19,.4);cow(-27,16.5,2);cow(-24,19,-.8);
  V2(11,.12,.12,0x8a5a3a,-27,.9,14,null,{ns:true});V2(11,.12,.12,0x8a5a3a,-27,.5,14,null,{ns:true});for(let i=0;i<6;i++)V2(.14,1.1,.14,0x8a5a3a,-32+i*2,.55,14,null,{ns:true});   // 울타리
  for(let i=0;i<4;i++){const h=new THREE.Group();h.position.set(-14+i*1.2,0,22+i*.4);village.add(h);V2(.4,.35,.3,[0xf4f0e0,0xc87a3a][i%2],0,.3,0,h,{ns:true});V2(.2,.2,.2,[0xf4f0e0,0xc87a3a][i%2],.25,.55,0,h,{ns:true});V2(.08,.1,.1,0xe8402a,.38,.62,0,h,{ns:true});VP.hens.push(h)}
  /* 굴뚝 연기 (헛간 옆 오두막) */
  V2(3.2,2.4,3,0xe8d8b8,-12,1.2,30,null);V2(3.6,.4,3.4,0x6a3a2a,-12,2.6,30,null);V2(.5,1.4,.5,0x7a5a4a,-11.2,3.4,30,null,{ns:true});
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.45,1),new THREE.MeshLambertMaterial({color:0xf4f4f4,transparent:true,opacity:.6}));m.position.set(-11.2,4.4,30);village.add(m);VP.smoke.push(m)}
  /* 버스 정류장 */
  V2(.12,2.4,.12,0x6a6a72,22,1.2,15.6,null,{ns:true});V2(.9,.5,.08,0x2a8a5a,22,2.5,15.6,null,{ns:true});V2(2.6,.14,1.3,0x7a7a84,23.6,2.4,16.4,null,{ns:true});V2(.1,2.4,.1,0x7a7a84,22.4,1.2,16.9,null,{ns:true});V2(.1,2.4,.1,0x7a7a84,24.8,1.2,16.9,null,{ns:true});V2(2.2,.12,.5,0x8a5a2b,23.6,.6,16.9,null,{ns:true});
  /* 구름 · 새 */
  {const cg=clumpGeo([[0,0,0,2.1],[2.1,-.3,0,1.5],[-2.2,-.35,.2,1.6],[1,.8,-.3,1.45],[-1,.6,.3,1.35],[3.8,-.6,0,1],[-3.9,-.6,0,1.05]]),cm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,fog:false,depthWrite:false});
    const puff=(x,y,z,k,sp)=>{const g=new THREE.Group();g.position.set(x,y,z);village.add(g);const m=new THREE.Mesh(cg,cm);m.scale.set(k*1.2,k*.6,k);g.add(m);VP.clouds.push({g,sp})};
    for(let i=0;i<7;i++)puff(rand(-60,60),rand(24,34),rand(-50,40),rand(.9,1.4),rand(.4,1));
    for(let i=0;i<16;i++){const an=i/16*6.283+rand(0,.2),r=rand(68,86);puff(Math.cos(an)*r,9+(i%3)*5+rand(0,3),Math.sin(an)*r,rand(1.3,2.2),rand(.1,.3))}}
  for(let i=0;i<5;i++){const g=new THREE.Group();village.add(g);for(const s2 of[-1,1]){const w=new THREE.Group();g.add(w);V2(.55,.04,.2,0x6a6a78,s2*.3,0,0,w,{ns:true});V2(.3,.03,.12,0x54545f,s2*.68,0,.04,w,{ns:true})}VP.birds.push({g,a:rand(0,6.3),r:rand(14,30),h:rand(12,18),sp:rand(.3,.6)})}
  /* 인도 · 횡단보도 · 건물 앞 화단 */
  {const walk=(w,d,x,z)=>V2(w,.14,d,0xd8d0c4,x,.07,z,null,{ns:true});
    for(const z of[-10.9,10.9])walk(32.4,.8,0,z);for(const x of[-15.9,15.9])walk(.8,21,x,0);
    for(const z of[-14.75,14.75])walk(39,.46,0,z);for(const x of[-19.8,19.8])walk(.5,29,x,0);
    for(const x of[-6,6])for(const z of[-13,13])for(let i=0;i<4;i++)V2(.3,.03,2.4,0xf4f4ee,x+i*.55,.135,z,null,{ns:true});
    const leaf=clumpGeo([[0,.28,0,.34],[.3,.2,.06,.24],[-.3,.22,-.04,.26],[.05,.45,-.02,.2]]),lm=[0x4a9a48,0x5cae52,0x3d8a44].map(c=>mat(c)),petal=[0xff8fb8,0xffd23f,0xffffff,0xc78cff],bud=new THREE.IcosahedronGeometry(.08,0);
    [[-19,-14.95],[-16.2,-14.95],[1.6,-14.95],[3.2,-14.95],[15.2,-14.95],[17,-14.95],[-2.2,14.95],[8,14.95],[19,14.95],[-17,14.95]].forEach(([x,z],i)=>{const m=new THREE.Mesh(leaf,lm[i%3]);m.position.set(x,0,z);m.castShadow=true;village.add(m);
      for(let k=0;k<6;k++){const f=new THREE.Mesh(bud,mat(petal[(i+k)%4]));f.position.set(x-.4+k*.16,.34+((k*7)%3)*.1,z+(z>0?-.26:.26));village.add(f)}})}
})();
function villageTick(T,dt){
  if(VP.blades)VP.blades.rotation.z=T*1.1;
  for(const c of VP.clouds){c.g.position.x+=c.sp*dt;if(c.g.position.x>70)c.g.position.x=-70}
  VP.smoke.forEach((m,i)=>{const k=(T*.22+i/5)%1;m.position.y=4.4+k*5;m.position.x=-11.2+k*2.5;m.scale.setScalar(.6+k*1.6);m.material.opacity=.6*(1-k)});
  VP.birds.forEach((b,i)=>{const a=b.a+T*b.sp;b.g.position.set(Math.cos(a)*b.r,b.h+Math.sin(T*2+i)*.6,Math.sin(a)*b.r);b.g.rotation.y=-a;b.g.children.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(T*9+i)*.5)});
  VP.cows.forEach((c,i)=>{c.position.y=Math.abs(Math.sin(T*.7+i))*.03;c.rotation.y+=Math.sin(T*.4+i)*.0015});
  VP.hens.forEach((h,i)=>{h.position.x+=Math.sin(T*.8+i*2)*.004;h.position.y=Math.abs(Math.sin(T*3+i*2))*.05;h.rotation.y=Math.sin(T*.6+i)*.8});
}
