/* ===== 워터파크(친구와) + 앞으로 나아가는 수영 + 친구들이 곁에 함께하는 놀이 장면 ===== */
const SWIM_M={top:0x2a8ae8,bottom:0xe85a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x8ad0f0};
const SWIM_F={top:0xff7aa8,bottom:0xff7aa8,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x8ad0f0};
const swimOut=m=>m?SWIM_M:SWIM_F;
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,50,0xe8d8b0,0,'tile');
  const wm=new THREE.MeshLambertMaterial({color:0x4fc0f0,transparent:true,opacity:.86});
  const water=[];const rect=(x,z,w,d)=>{const m=new THREE.Mesh(geo(w,.14,d),wm);m.position.set(x,.35,z);root.add(m);water.push(m)};
  rect(0,-6.5,26,3.4);rect(0,4.5,26,3.4);rect(-11,-1,3.4,14);rect(11,-1,3.4,14);   // 유수풀(흐르는 강)
  // 물가 턱
  B(27.6,.5,.4,0xf4f4f0,0,.25,-8.4);B(27.6,.5,.4,0xf4f4f0,0,.25,6.4);B(.4,.5,15.2,0xf4f4f0,-12.8,.25,-1);B(.4,.5,15.2,0xf4f4f0,12.8,.25,-1);
  B(22.6,.5,.4,0xf4f4f0,0,.25,-4.7);B(22.6,.5,.4,0xf4f4f0,0,.25,2.7);B(.4,.5,7.4,0xf4f4f0,-9.3,.25,-1);B(.4,.5,7.4,0xf4f4f0,9.3,.25,-1);
  // 가운데 섬: 슬라이드 타워 + 착수 풀
  B(4,.4,4,0xf4e8c8,-6,.2,-1);B(3,8,3,0xff6a8a,-6,4.2,-1);B(3.6,.5,3.6,0xffd23f,-6,8.4,-1);
  for(const [dz,c,a] of[[1.6,0x4aa8ff,.62],[0,0x9be07a,.55],[-1.6,0xffd23f,.7]]){const s=B(1.2,.25,9,c,-1.2,4.2,-1+dz*.7,{ns:true});s.rotation.z=-a;}
  const splash=new THREE.Mesh(geo(5,.14,6),wm);splash.position.set(3.4,.35,-1);root.add(splash);water.push(splash);B(5.4,.5,.3,0xf4f4f0,3.4,.25,2.2);B(5.4,.5,.3,0xf4f4f0,3.4,.25,-4.2);
  B(.4,.5,6.4,0xf4f4f0,.7,.25,-1);B(.4,.5,6.4,0xf4f4f0,6.1,.25,-1);
  // 데크: 선베드 · 파라솔 · 슬러시 가게
  for(const [x,z,c] of[[-4,8.6,0xff6a8a],[0,9,0x4aa8ff],[4,8.6,0xffd23f],[8,9,0x9be07a],[-8,9,0xb08aff]]){B(.1,2.4,.1,0x777,x,1.2,z,{ns:true});meshIn(root,coneOf(1.8,.8,10),c,x,2.5,z);B(1.8,.14,.8,0xf6f6f0,x+.3,.3,z+1.2,{ns:true});B(.4,.5,.8,0xf6f6f0,x-.6,.55,z+1.2,{ns:true})}
  B(3,1.2,1.4,0xffd23f,15,.6,-3);B(3.2,.14,1.8,0xff6a8a,15,2.6,-3,{ns:true});B(.1,2.4,.1,0x777,13.6,1.2,-2.4,{ns:true});B(.1,2.4,.1,0x777,16.4,1.2,-2.4,{ns:true});
  canvasPlane(6,1.4,600,140,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#2a8ae8');g.addColorStop(1,'#4ad8d0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('WATER PARK',w/2,h/2)},root,-14,3,10);B(.2,3,.2,0x6a5a4a,-17.2,1.5,9.9);B(.2,3,.2,0x6a5a4a,-10.8,1.5,9.9);
  for(const [x,z] of[[-18,-6],[18,-8],[-18,8],[18,8],[0,-12]])palmIn(root,x,z,1.2);
  const ring=[[-11,-6.5],[11,-6.5],[11,4.5],[-11,4.5]];
  const o=regScene('waterpark',{root,cx,big:true,spots:{stand:{x:-4,y:0,z:9,yaw:Math.PI}},cam:{pos:[15,10.5,16.5],look:[0,1,0]},env:{hemi:.9,sun:.9},bg:0xbfe8ff,path:ring});
  o.swimPath=ring;o.swimY=.62;o.swimSp=2.1;o.water=water;
  // 친구들이 주인공과 같이 헤엄친다 (앞·뒤·옆에서)
  const FR=[{male:false,top:0xff7aa8},{male:true,top:0x2ad0a0},{male:false,top:0xffd23f}];
  [[2.6,0],[-2.6,0],[5,.0]].forEach(([off,_],i)=>addNpc(o,0,0,0,{path:ring.map(p=>[p[0]+(i%2?0:0),p[1]+(i===1?-.7:i===2?.9:0)]),follow:off,swim:true,male:FR[i].male,age:21,outfit:swimOut(FR[i].male)}));
  // 풀사이드 사람들
  addNpc(o,0,0,0,{path:ring,sp:1.4,d:20,swim:true,age:30,outfit:SWIM_M,y:.62});addNpc(o,0,0,0,{path:ring,sp:1.1,d:9,swim:true,age:26,male:false,outfit:SWIM_F,y:.62});
  addNpc(o,-2,8.2,0,{pose:'idle',age:24,male:false,outfit:SWIM_F});addNpc(o,5,8.4,Math.PI,{pose:'wave',age:25,outfit:SWIM_M});addNpc(o,14,-1.4,Math.PI,{pose:'idle',age:30,male:false});
  o.tick=(T)=>{water.forEach((w,i)=>{w.position.y=.35+Math.sin(T*1.4+i)*.03})};
})();
/* ---- 수영장(운동): 레인을 앞으로 헤엄친다 ---- */
aug('sport_swim',(root,B,o,tick)=>{
  o.swimPath=[[-10,-2.4],[10,-2.4]];o.swimY=.62;o.swimSp=2.4;
  addNpc(o,0,0,0,{job:'수영선수·경기',path:[[-10,-4.8],[10,-4.8]],follow:0,swim:true,age:23,male:false,outfit:SWIM_F});addNpc(o,0,0,0,{job:'수영선수·경기',path:[[-10,0],[10,0]],follow:1.4,swim:true,age:25,outfit:SWIM_M});
});
/* ---- 친구들과 함께하는 장면: 주인공 곁에 친구가 같이 있다 ---- */
aug('amuse',(root,B,o,tick)=>{
  const path=[[-10,4],[10,4],[10,0],[-10,0]];
  addNpc(o,0,0,0,{path,follow:2.4,age:21,male:false,outfit:{top:0xff8fb8,bottom:0x4a7acc,jacket:null,tie:null,skirt:true,ribbon:0xcc4a4a,shoe:0xeee}});
  addNpc(o,0,0,0,{path,follow:-2.4,age:22,male:true,outfit:{top:0xffd23f,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
});
aug('bowling',(root,B,o,tick)=>{   // 응원하는 친구들
  addNpc(o,-2.6,4.2,Math.PI,{pose:'wave',age:22,male:false,outfit:CASUAL(0xf0a8c0,0x5a6a98)});addNpc(o,2.4,4.2,Math.PI,{pose:'wave',age:23});
});
aug('karaoke',(root,B,o,tick)=>{
  addNpc(o,-.8,1.2,-.3,{pose:'sing',age:22,male:false,outfit:CASUAL(0xffd23f,0x4a4a56)});addNpc(o,1.6,.8,-.6,{pose:'dance',age:21,outfit:CASUAL(0x4ad0a0,0x3a3f52)});
});
aug('photobooth',(root,B,o,tick)=>{
  addNpc(o,-1.4,-1.2,0,{pose:'peace',age:21,male:false});addNpc(o,-2,-.4,0,{pose:'peace',age:22});
});
