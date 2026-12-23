/* ===== 여행 구역 9곳: 작은 무대 하나씩(국내·일본·중국·유럽·이집트·미국·러시아·브라질·호주) =====
 * 키는 travel_xx. 주인공은 걷거나 서서 구경한다. 계절은 국내에서만 반영된다. */
const TRAVEL_CAM={pos:[15,11.5,17],look:[0,1.4,0]};
function travelZone(key,gcol,sky,build,path,extraCam){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,64,54,gcol);
  const o=regScene(key,{root,cx,big:true,spots:{stand:{x:-4,y:0,z:6,yaw:.5}},cam:extraCam||TRAVEL_CAM,env:{hemi:.85,sun:.9},bg:sky,path:path||[[-8,6],[8,6],[8,-3],[-8,-3]]});
  build(root,B,o,cx);
  return o;
}
const stoneRoad=(B,x,z,w,d)=>B(w,.1,d,0xd2ccc0,x,.05,z,{ns:true});

/* 국내: 한옥 마을 */
travelZone('travel_kr',grassMat,null,(root,B,o)=>{
  stoneRoad(B,0,3,24,3);stoneRoad(B,0,-6,16,2);
  for(const [x,z,ry] of[[-9,-6,0],[0,-8,0],[9,-6,0],[-13,2,.4]]){const h=hutIn(root,x,z,6,3,4.6,0xf4ecd8,0x4a4a52,{ry,door:0x8a5a2b,win:0xe8d8a8});box(7.4,.5,5.6,0x4a4a52,0,3.6,-2.3,h);box(.4,.5,5.6,0x4a4a52,-3.8,3.2,-2.3,h);box(.4,.5,5.6,0x4a4a52,3.8,3.2,-2.3,h);box(7.6,.2,.3,0x8a5a2b,0,3.2,.55,h)}
  box(.5,3.6,.5,0x8a5a2b,-2,1.8,10);box(.5,3.6,.5,0x8a5a2b,2,1.8,10);box(6.4,.6,1.6,0x4a4a52,0,4,10);   // 대문
  for(let i=0;i<14;i++)box(1.6,1.2,.5,0xd8cfb8,-10+i*1.6,.6,9.2,root,{ns:true});
  for(const [x,z] of[[-12,10],[12,8],[14,-2],[-15,-4],[5,10]])pineIn(root,x,z,1.1);
  for(const [x,z,s] of[[11,2,1],[-11,-1,1.1]])treeIn(root,x,z,s);
  for(const [x,z] of[[-4,4.8],[5,4.8]])glow(.5,.9,.5,0xff8a4a,x,2.6,z,root);
  sign('한옥마을',5,1,'#5a3a22','#f4ecd8',root,0,5.3,10.8,0);
  addNpc(o,0,0,0,{path:[[-9,3.4],[9,3.4],[9,-1.4],[-9,-1.4]],sp:1.4,d:5});addNpc(o,3,5.5,Math.PI,{male:false});
});
/* 일본: 벚꽃 골목 + 도리이 */
travelZone('travel_jp',0xa8b890,0xcfe8f8,(root,B,o)=>{
  stoneRoad(B,0,2,30,4.5);stoneRoad(B,0,-7,14,2);
  // 도리이
  B(.7,5.6,.7,0xc0392b,-2.4,2.8,-12);B(.7,5.6,.7,0xc0392b,2.4,2.8,-12);B(7.4,.6,.8,0x1a1a22,0,6,-12);B(6.2,.5,.6,0xc0392b,0,4.9,-12);
  for(let i=0;i<7;i++)B(.18,.4,.18,0xc0392b,-2.4+i*.8,0,-8,root,{ns:true});
  // 목조 상점가: 양옆
  for(const [x,z,ry] of[[-9,-3,.15],[-4,-3.4,0],[4,-3.4,0],[9,-3,-.15]]){const h=hutIn(root,x,z,4.6,3,3.6,0x7a5232,0x3a2a22,{ry,door:0x5a3a22,win:0xffe8a8});box(.7,.8,.7,0xcc2f3f,-1.4,2,.5,h,{ns:true});box(.7,.8,.7,0xcc2f3f,1.4,2,.5,h,{ns:true})}
  for(let i=0;i<9;i++)glow(.55,.8,.55,0xff3a3a,-12+i*3,4.2,5,root);B(30,.06,.06,0x3a2a22,0,4.8,5,{ns:true});
  const cherry=new THREE.MeshLambertMaterial({color:0xffb7d0}),cherry2=new THREE.MeshLambertMaterial({color:0xf59ac0});
  for(const [x,z,s] of[[-13,3,1.3],[-13,-4,1.2],[13,3,1.3],[13,-4,1.2],[-7,8,1.1],[7,8,1.1],[0,-9,1.2]])treeIn(root,x,z,s,cherry,cherry2);
  for(const [x,z] of[[-6,5.2],[6,5.2]]){box(.5,1.6,.5,0x9a9a90,x,.8,z,root);box(1.1,.5,1.1,0x9a9a90,x,1.8,z,root);glow(.4,.3,.4,0xffe08a,x,1.6,z,root)}
  addNpc(o,0,0,0,{path:[[-10,3],[10,3],[10,0],[-10,0]],sp:1.3,d:4});addNpc(o,6,2,-1,{male:false});
});
/* 중국: 붉은 패루 + 등롱 + 탑 */
travelZone('travel_cn',0xc9c3b4,0xd8e4ee,(root,B,o)=>{
  B(30,.1,5,0xb4ad9a,0,.05,3,{ns:true});
  const gate=new THREE.Group();gate.position.set(0,0,-9);root.add(gate);
  for(const x of[-5,-1.7,1.7,5])box(.9,6,.9,0xc0392b,x,3,0,gate);box(11.6,.8,1.4,0xc0392b,0,6.2,0,gate);box(12.6,.5,2.2,0xd9a83a,0,6.9,0,gate);box(8,.6,1.6,0xd9a83a,0,7.6,0,gate);box(4,.5,1.4,0xd9a83a,0,8.2,0,gate);
  for(let i=0;i<4;i++){box(5-i*.8,1.5,5-i*.8,0xc0392b,16,1+i*2.1,-8,root);box(6-i*.8,.4,6-i*.8,0x2f3a2a,16,2.1+i*2.1,-8,root)}meshIn(root,coneOf(1.6,2,4),0xd9a83a,16,9.6,-8);
  for(let i=0;i<14;i++){const x=-14+i*2.1;box(.06,.8,.06,0x6a2a1a,x,5,4,root,{ns:true});glow(.9,1.1,.9,0xe0302a,x,4.3,4,root)}B(30,.08,.08,0x6a2a1a,0,5.4,4,{ns:true});
  for(const x of[-10,10]){B(1.4,1,1,0x9a9a90,x,.5,6);B(1,1.1,.9,0xb0b0a4,x,1.5,6.1);B(.7,.5,.7,0xb0b0a4,x,2.3,6.2)}
  for(const [x,z] of[[-14,-2],[14,6],[-15,8]])pineIn(root,x,z,1.2);
  addNpc(o,0,0,0,{path:[[-10,3.4],[10,3.4],[10,.4],[-10,.4]],sp:1.4,d:3});addNpc(o,6,2,-1.2,{male:false});
});
/* 유럽: 시계탑 광장 */
travelZone('travel_eu',0xbab2a2,0xcfe4f6,(root,B,o)=>{
  B(34,.1,24,0xc9c1b0,0,.05,0,{ns:true});for(let i=0;i<10;i++)B(34,.02,.1,0xa89f8c,0,.12,-10+i*2.2,{ns:true});
  const tw=new THREE.Group();tw.position.set(0,0,-10);root.add(tw);box(3.2,11,3.2,0xd8c9a8,0,5.5,0,tw);box(3.8,.6,3.8,0x8a6a4a,0,11.2,0,tw);meshIn(tw,coneOf(2.4,3.4,4),0x4a6a8a,0,13,0).rotation.y=Math.PI/4;
  glow(2,2,.12,0xf6f1d8,0,8.6,1.7,tw);box(.08,.8,.06,0x222,0,8.8,1.78,tw,{ns:true});box(.7,.07,.06,0x222,.2,8.6,1.78,tw,{ns:true});
  const cs=[0xe8b86a,0xd89a8a,0x9ac8d8,0xe8d8a0,0xb8d89a];
  for(let i=0;i<5;i++){hutIn(root,-12+i*3.4-(i>1?0:0),-12,3.2,6+i%3*1.2,4.6,cs[i],[0x8a4a3a,0x4a5a6a][i%2],{win:0x9fd3f2,noDoor:i!==2})}
  meshIn(root,cylOf(2.4,2.6,.8,16),0xc9c9c0,-8,.4,2);meshIn(root,cylOf(2,2,.4,16),0x5ab8e8,-8,.85,2,false);meshIn(root,cylOf(.3,.3,2.2,8),0xc9c9c0,-8,1.6,2);
  for(const [x,z,c] of[[8,3,0xcc4a4a],[11,5,0x4a7acc],[8,7,0xe0b04a]]){B(1.4,.1,1.4,0xffffff,x,1,z);B(.1,1,.1,0x555,x,.5,z,{ns:true});meshIn(root,coneOf(1.6,.8,8),c,x,2.4,z);B(.1,1.4,.1,0x777,x,1.7,z,{ns:true})}
  for(const [x,z] of[[-13,4],[13,-2],[-14,-5]])lampIn(root,x,z);treeIn(root,14,6,1.1);treeIn(root,-15,8,1.1);
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,-4],[-9,-4]],sp:1.4,d:5});addNpc(o,5,0,-1,{male:false});addNpc(o,9,5,2,{});
},[[-9,5],[9,5],[9,-4],[-9,-4]]);
/* 이집트: 피라미드 + 스핑크스 */
travelZone('travel_eg',0xe8c878,0xf6e0b0,(root,B,o)=>{
  for(const [x,z,r,h] of[[-2,-16,10,10],[14,-14,6.6,6.6],[-17,-12,5,5]]){const p=meshIn(root,coneOf(r,h,4),0xd8b868,x,h/2,z);p.rotation.y=Math.PI/4}
  const sp=new THREE.Group();sp.position.set(10,0,0);root.add(sp);box(4.6,1.6,1.8,0xd8b068,0,1,0,sp);box(1.6,1.4,1.4,0xd8b068,-2.5,1.9,0,sp);box(1.9,.5,1.8,0x4a7acc,-2.5,2.8,0,sp);box(1.7,1.2,1.6,0xdcb470,-2.5,2.3,0,sp);box(1.2,.5,1.2,0xd8b068,2.9,.5,0,sp);
  for(const [x,z] of[[-11,4],[-13,-1],[5,9],[-5,10]])palmIn(root,x,z,1.1);
  const camel=new THREE.Group();camel.position.set(-5,0,1);camel.rotation.y=.8;root.add(camel);box(2.2,1.2,1,0xc89a5a,0,1.9,0,camel);box(.6,1.4,.6,0xc89a5a,1.1,2.5,0,camel);box(.9,.5,.6,0xc89a5a,1.5,3.2,0,camel);box(.7,.7,.7,0xb88a4a,-.3,2.8,0,camel);for(const x of[-.8,.8])for(const z of[-.3,.3])box(.25,1.5,.25,0xb88a4a,x,.75,z,camel);
  for(let i=0;i<5;i++)B(8-i,.1,.6,0xd2ae64,2,.05,6+i*.9,{ns:true});
  addNpc(o,0,0,0,{path:[[-8,6],[8,6],[8,-2],[-8,-2]],sp:1.2,d:2,outfit:{top:0xf4f0d8,bottom:0xd8c090,jacket:null,tie:null,skirt:false,ribbon:null,cap:0xf4f0d8}});addNpc(o,-2,3.5,.6,{male:false});
},[[-8,6],[8,6],[8,-2],[-8,-2]]);
/* 미국: 대도시 거리 */
travelZone('travel_us',0x5a5a62,0xcfe0f0,(root,B,o)=>{
  B(60,.12,8,0x3a3a42,0,.06,3,{ns:true});for(let i=-14;i<=14;i+=3)B(1.6,.05,.2,0xf4f4f4,i,.14,3,{ns:true});B(60,.15,3,0x8a8a92,0,.07,-3.5,{ns:true});B(60,.15,3,0x8a8a92,0,.07,9.5,{ns:true});
  for(let i=0;i<6;i++)B(.5,.06,5,0xf4f4f4,-3+i*.9,.14,3,{ns:true});   // 횡단보도
  const cols=[0x9aaab8,0xc8b89a,0x7a8a9a,0xb8c0c8,0x8a98a8];
  for(let i=0;i<5;i++){const h=hutIn(root,-14+i*7,-8,6,12+i%3*4,6,cols[i],0x4a4a52,{win:0x7ac8f0,noDoor:i!==1});for(let r=0;r<5;r++)box(5.4,.15,.05,0x8a98a8,0,2+r*2.4,.06,h,{ns:true})}
  for(const [x,c] of[[-8,0xf2c230],[6,0xf2c230],[10,0xf2c230]]){const t=new THREE.Group();t.position.set(x,0,x<0?4.2:1.8);root.add(t);box(3.6,.8,1.7,c,0,.7,0,t);box(2,.7,1.6,c,-.2,1.4,0,t);box(1.9,.5,1.64,0x9fd3f2,-.2,1.4,0,t,{ns:true});for(const wx of[-1.2,1.2])for(const wz of[-.85,.85])box(.7,.7,.3,0x222,wx,.35,wz,t)}
  B(1.6,1.1,1,0xcc3a2a,3,.8,-4.4);B(2,.15,1.4,0xf6f6f6,3,1.9,-4.4);B(.1,1.2,.1,0x555,2.4,1.5,-4.4,{ns:true});
  B(.2,5,.2,0x4a4a56,-11,2.5,9.5);B(.8,2,.5,0x222,-11,4.6,9.5);glow(.4,.4,.1,0x3aff5a,-11,4.2,9.8,root);
  for(const [x,z] of[[-15,-4],[15,-4],[-15,10],[15,10]])treeIn(root,x,z,.9);
  addNpc(o,0,0,0,{path:[[-12,-3.5],[12,-3.5],[12,9.5],[-12,9.5]],sp:1.7,d:0});addNpc(o,4,-3,.4,{male:false});addNpc(o,-6,9.5,3,{});
},[[-10,-3.5],[10,-3.5],[10,9.5],[-10,9.5]],{pos:[15,11.5,19],look:[0,2,2]});
/* 러시아: 눈 덮인 광장 + 양파 지붕 성당 */
travelZone('travel_ru',0xf4f8ff,0xdfe7f1,(root,B,o)=>{
  const dome=(x,z,r,c,h,base)=>{const g=new THREE.Group();g.position.set(x,0,z);root.add(g);box(r*1.4,h,r*1.4,base,0,h/2,0,g);const d=meshIn(g,sphOf(r),c,0,h+r*.9,0);d.scale.set(1,1.4,1);meshIn(g,coneOf(r*.35,r*1.1,8),0xffd23f,0,h+r*2.4,0);return g};
  dome(0,-12,2.6,0xc0392b,5,0xf0e6d0);dome(-5.4,-10,1.9,0x2f9a5a,3.6,0xc0392b);dome(5.4,-10,1.9,0x2a5fa8,3.6,0xf0e6d0);dome(-8.4,-8,1.5,0xe0b030,3,0x2f9a5a);dome(8.4,-8,1.5,0xc0392b,3,0xe0b030);
  for(const [x,z,s] of[[-14,3,1.3],[14,2,1.2],[-15,-3,1],[15,-4,1.1],[-11,9,1],[11,9,1.1]])pineIn(root,x,z,s,0x2f6f3a,true);
  B(26,.06,4,0xdce4ee,0,.05,3,{ns:true});
  for(const [x,z] of[[-8,5],[8,5],[0,8]]){lampIn(root,x,z);box(.7,.3,.7,0xffffff,x,3.6,z,root,{ns:true})}
  for(let i=0;i<3;i++){const g=meshIn(root,sphOf(.8-i*.18),0xffffff,-3,.7+i*1,6);g.position.y=.7+i*.95}B(.1,.1,.1,0xe06a2a,-3,2.2,6.8,{ns:true});
  const coat={top:0x6a2a2a,jacket:0x6a2a2a,bottom:0x3a3a46,tie:null,skirt:false,ribbon:null,shoe:0x222222};
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,0],[-9,0]],sp:1.2,d:3,outfit:coat});addNpc(o,4,3,2.2,{outfit:Object.assign({},coat,{top:0x2a4a7a,jacket:0x2a4a7a})});
},[[-8,6],[8,6],[8,-1],[-8,-1]]);
/* 브라질: 해변 + 언덕 위 거대한 동상 */
travelZone('travel_br',0xf2d9a0,0xbfe4ff,(root,B,o)=>{
  const sea=new THREE.Mesh(geo(64,.2,22),mat(0x3aa0e8));sea.position.set(0,.02,16);root.add(sea);B(64,.1,2,0xffffff,0,.14,5.2,{ns:true});
  B(24,5,8,0x4a9a4a,0,2.5,-17);B(16,3,6,0x5aaa5a,-14,1.5,-13);
  const st=new THREE.Group();st.position.set(0,5,-17);st.scale.setScalar(1.5);root.add(st);box(1.5,3.4,1,0xf4f4f0,0,1.7,0,st);box(9,.7,.8,0xf4f4f0,0,3,0,st);box(1.1,1.1,1,0xf4f4f0,0,4,0,st);
  for(const [x,z] of[[-12,2],[13,3],[-5,-2],[9,-3],[-14,-6]])palmIn(root,x,z,1.2);
  for(const [x,z,c] of[[-6,7,0xcc4a4a],[2,9,0x4a7acc],[8,6.5,0xe0b04a],[-2,5.8,0x3add8a]]){B(.1,2,.1,0x555,x,1,z,{ns:true});meshIn(root,coneOf(1.8,.9,10),c,x,2.1,z);B(1.8,.12,.7,0xf6f6e0,x+.2,.1,z+1.2,{ns:true})}
  addNpc(o,0,0,0,{path:[[-9,6],[9,6],[9,2],[-9,2]],sp:1.3,d:2});addNpc(o,-7.5,6.8,.5,{male:false});addNpc(o,5,4.2,-1,{});
},[[-8,6],[8,6],[8,1.5],[-8,1.5]],{pos:[14,10,18],look:[0,3,-1]});
/* 호주: 항구 + 조개껍질 모양 오페라하우스 */
travelZone('travel_au',0x6ab85a,0xbfe4ff,(root,B,o)=>{
  const sea=new THREE.Mesh(geo(64,.2,26),mat(0x3a9ae0));sea.position.set(0,.02,-14);root.add(sea);B(34,.1,6,0xd8d0c0,0,.06,-1,{ns:true});
  for(let i=0;i<4;i++){const h=3.2+i*1.1;const sh=box(2.6+i*.4,h,.6,0xf6f4ee,-9+i*2.8,h/2+.3,-9-i*.2,root);sh.rotation.z=.18-i*.02;sh.rotation.y=-.4;const sh2=box(2.2+i*.3,h*.8,.6,0xeee8da,-8.4+i*2.8,h*.4+.3,-8-i*.2,root);sh2.rotation.z=-.12}
  B(10,.8,7,0xd8d0c0,-4,.4,-9.4);B(40,.6,.6,0x7a7a82,0,6,-18);for(let i=0;i<11;i++)B(.2,3.2,.2,0x7a7a82,-18+i*3.6,4.4,-18,root,{ns:true});
  const k=new THREE.Group();k.position.set(10,0,3);k.rotation.y=-1;root.add(k);box(1.2,1.5,.8,0xb88a5a,0,1.4,0,k);box(.5,1,.5,0xb88a5a,.5,2.4,0,k);box(.6,.5,.4,0xb88a5a,.8,3.0,0,k);box(1.4,.3,.3,0xa07a4a,-1.2,.8,0,k);for(const z of[-.25,.25])box(.3,1,.3,0xa07a4a,.1,.5,z,k);
  for(const [x,z,s] of[[-14,4,1.2],[14,6,1.2],[-16,-2,1],[12,-5,1.1]])treeIn(root,x,z,s);
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,-1],[-9,-1]],sp:1.3,d:2});addNpc(o,-3,3,.6,{male:false});
},[[-9,5],[9,5],[9,-1],[-9,-1]]);
