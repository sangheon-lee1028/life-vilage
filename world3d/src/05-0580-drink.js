/* ===== 술 마시기 장면 · 밤의 포장마차 =====
 * 천막 아래 테이블마다 의자가 양쪽에 마주 놓이고, 앉은 사람들은 서로를 바라보며 술잔을 들었다 내린다.
 * 주인공도 한 자리에 앉아 술잔을 든다. 주방 쪽에는 국물을 끓이는 주인이 서 있다. */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,60,40,0x2c2c34,0,'asphalt');B(60,.18,1.2,0x70727c,0,.09,3.4);
  /* 천막 지붕과 기둥, 전구 */
  const roofM=new THREE.MeshLambertMaterial({color:0xe85a3a,transparent:true,opacity:.35});
  B(30,.2,9,roofM,0,4.2,-3.4,{ns:true});for(const x of[-14,-5,5,14])for(const z of[-7.6,.8])B(.16,4.2,.16,0xb8b8c0,x,2.1,z,{ns:true});
  for(let i=0;i<22;i++)glow(.2,.2,.2,[0xffd23f,0xff4a4a,0xffffff,0x7aeaff][i%4],-14+i*1.3,3.95,-3.4+Math.sin(i*1.7)*1.6,root);
  /* 주방 카운터 */
  B(9,1,1.2,0x7a5a3a,-8,.5,-8.2);B(9.2,.14,1.4,0xb88a58,-8,1.05,-8.2,{ns:true});B(1.4,.6,1,0x888a92,-10.5,1.4,-8.2,{ns:true});B(.9,.5,.8,0xd8d8e0,-7,1.35,-8.2,{ns:true});   // 솥·냄비
  for(let i=0;i<6;i++)B(.16,.4,.16,[0x2fa05a,0x8a5a2a,0xe8e0c0][i%3],-11+i*.5,1.3,-7.7,{ns:true});
  signT(root,'포장마차',-8,3.2,-8.6,4,'#2a0a0a','#ffd23f',0);
  const steamF=steam(root,-10.5,1.7,-8.2,5,0xe8ecf4,1.5,.3,.2);
  /* 테이블: 양쪽에 의자 */
  const tz=-3.4,bot=[0x2fa05a,0x2fa05a,0x8a5a2a,0xe8e0c0];
  const tx=[-7,-2.5,2,6.5];
  for(const x of tx){
    B(1.5,.1,1.3,0xb8845a,x,.98,tz);B(.14,.9,.14,0x555,x,.5,tz,{ns:true});B(.7,.05,.7,0x555,x,.04,tz,{ns:true});
    B(.5,.18,.5,0xf0e4b0,x,1.12,tz-.1,{ns:true});B(.34,.12,.34,0xe85a3a,x+.4,1.1,tz+.2,{ns:true});B(.36,.14,.36,0xd8d8e0,x-.4,1.12,tz+.1,{ns:true});
    for(let i=0;i<4;i++)B(.12,.4,.12,bot[i],x-.5+i*.26,1.25,tz+.4,{ns:true});
    for(const dz of[-1.1,1.1]){B(.7,.1,.7,0x3a6fb0,x,.52,tz+dz);B(.7,.8,.1,0x3a6fb0,x,.95,tz+dz+(dz<0?-.3:.3));for(const dx of[-.28,.28])for(const ez of[-.28,.28])B(.07,.5,.07,0x444,x+dx,.25,tz+dz+ez,{ns:true})}
  }
  for(const x of[-15,15]){B(.18,5,.18,0x555a66,x,2.5,3,{ns:true});glow(.6,.14,.3,0xfff2b0,x+.3,4.9,3,root)}
  const o=regScene('drink_pocha',{root,cx,spots:{sit:{x:2,y:0,z:tz-1.1,yaw:0,h:.54},stand:{x:2,y:0,z:tz-1.1,yaw:0}},cam:{pos:[-.3,3.6,9.6],look:[-.3,1.5,-3.2]},env:{hemi:.7,sun:.22},bg:0x0a0e1c});
  const pl=new THREE.PointLight(0xffc880,1.3,26);pl.position.set(-2,3.8,-3);root.add(pl);const pl2=new THREE.PointLight(0xffb060,1,22);pl2.position.set(9,3.8,-3);root.add(pl2);
  const CAS=t=>({top:t,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const cols=[0xcc4a4a,0x4a8acc,0xe0b04a,0xcc2f6a,0x3a3a46,0x3aaa7a,0xf4a8c0,0x8a5aff];
  let n=0;
  const seat=(x,far,pose)=>{const c=cols[n%cols.length];addNpc(o,x,tz+(far?-1.1:1.1),far?0:Math.PI,{pose,age:21+n%8,male:n%2===0,outfit:CAS(c)});n++};
  seat(-7,true,'cheers');seat(-7,false,'sit');seat(-2.5,true,'sit');seat(-2.5,false,'cheers');
  seat(2,false,'cheers');seat(6.5,true,'cheers');seat(6.5,false,'sit');   // 2번 테이블은 주인공 맞은편
  addNpc(o,-8.4,-7.4,0,{pose:'idle',age:52,male:false,outfit:CAS(0xf0f0f0)});
  o.tick=T=>{steamF(T);pl.intensity=1.2+Math.sin(T*2)*.1};
})();
