/* ===== 농부 전용 장면: 비닐하우스 · 과수원 ===== */
(function(){
  const PI=Math.PI;
  const FARM=(t)=>({top:t,bottom:0x5a4a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x4a3a2a,cap:0xd8c070});
  const mk=(root)=>{const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};return {M}};
  /* 🍅 비닐하우스: 반원 뼈대, 토마토 줄, 물 호스, 수확 상자 */
  (function(){
    const {root,B,o}=homeScene('greenhouse',16,10,4.6,0x6a4a2a,0xe8f2e4,0x8aa878,'concrete',null,{stand:{x:1.2,y:0,z:1.4,yaw:PI},sit:{x:1.2,y:0,z:1.4,yaw:PI}},{pos:[8.6,5,8],look:[0,1.2,-.8]},{hemi:1,sun:.55},0xf0f8e8);
    const {M}=mk(root);
    B(15,.06,9,0x5a3a20,0,.04,0,{ns:true});
    for(let r=0;r<3;r++){const z=-3+r*2.4;B(14,.35,.7,0x4a2e1a,0,.2,z,{ns:true});
      for(let i=0;i<14;i++){const x=-6.5+i;B(.05,1.5+((i+r)%3)*.2,.05,0x6a8a3a,x,.95,z,{ns:true});M(new THREE.SphereGeometry(.34,8,6),0x4aa83a,x,1.2,z,0x1a3a10);if((i+r)%2===0)M(new THREE.SphereGeometry(.16,10,8),0xe8402a,x+.15,.95+((i+r)%3)*.2,z+.1,0x4a1008)}}
    for(let i=0;i<6;i++){B(.1,4.2,.1,0xcfd6d0,-7+i*2.8,2.1,-4.6,{ns:true});B(.1,4.2,.1,0xcfd6d0,-7+i*2.8,2.1,4.6,{ns:true});B(.1,.1,9.2,0xcfd6d0,-7+i*2.8,4.2,0,{ns:true})}
    B(15,.04,9.2,0xeaf6e6,0,4.35,0,{ns:true}).material=new THREE.MeshLambertMaterial({color:0xeaf6e6,transparent:true,opacity:.14});
    B(1.2,.6,.8,0xc89a5a,5.6,.3,3.2);B(1.2,.6,.8,0xc89a5a,5.6,.9,3.2);for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.16,10,8),0xe8402a,5.2+(i%3)*.25,1.28,3+Math.floor(i/3)*.3,0x4a1008);
    B(.1,.1,8,0x2a6a3a,-5.2,.12,3.2,{ns:true});
    const mist=[];for(let i=0;i<20;i++){const m=M(new THREE.SphereGeometry(.05,6,6),0xcfe8ff,-4+Math.random()*8,Math.random()*2,2.4+Math.random()*.8,0x4a6a8a,.6);m.userData.ph=Math.random()*6;mist.push(m)}
    o.tick=(T)=>{for(const m of mist){m.position.y=((T*.5+m.userData.ph)%2);m.material.opacity=.6*(1-m.position.y/2)}};
    addNpc(o,-1.4,-.7,.3,{job:'농부',tint:true,pose:'water',age:48,male:true,outfit:FARM(0x6a8a4a)});addNpc(o,2.8,-1.2,PI*.5,{job:'농부',tint:true,pose:'idle',age:36,male:false,outfit:FARM(0xe8c8a0)});
  })();
  /* 🍎 과수원: 사과나무 줄, 사다리, 수확 상자, 원두막 */
  (function(){
    const {root,B,o}=homeScene('orchard',18,12,6,0x8ac860,0xcfe8f8,0x6aa848,'grass',null,{stand:{x:1.2,y:0,z:1.6,yaw:PI},sit:{x:1.2,y:0,z:1.6,yaw:PI}},{pos:[7.6,8.4,10.4],look:[0,.7,-.4]},{hemi:1,sun:.7},0xbfe0f4);
    const {M}=mk(root);
    for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-6+i*3,z=-4.6+r*3;B(.4,1.6,.4,0x6a4a2a,x,.8,z,{ns:true});for(let k=0;k<5;k++)M(new THREE.SphereGeometry(.7-k*.03,10,8),0x3a9a3a,x+Math.sin(k*2)*.55,2.3+Math.cos(k)*.3,z+Math.cos(k*2)*.5,0x103a10);
      for(let k=0;k<9;k++)M(new THREE.SphereGeometry(.2,8,6),0xe83a3a,x+Math.sin(k*2.3)*.9,1.9+Math.cos(k*1.7)*.5,z+Math.cos(k*2.3)*.8+.3,0x4a1010)}
    B(.1,3.2,.1,0xc89a5a,.6,1.6,-2.6,{ns:true});B(.1,3.2,.1,0xc89a5a,1.1,1.6,-2.6,{ns:true});for(let i=0;i<6;i++)B(.5,.05,.05,0xc89a5a,.85,.4+i*.5,-2.6,{ns:true});
    B(1.2,.6,.8,0xc89a5a,-5.6,.3,3.4);B(1.2,.6,.8,0xc89a5a,-5.6,.9,3.4);for(let i=0;i<6;i++)M(new THREE.SphereGeometry(.17,10,8),0xe83a3a,-5.9+(i%3)*.3,1.28,3.2+Math.floor(i/3)*.3,0x4a1010);
    B(2.4,.1,2,0xb8864a,7,2.2,-4,{ns:true});for(const [x,z] of[[5.9,-4.9],[8.1,-4.9],[5.9,-3.1],[8.1,-3.1]])B(.12,2.2,.12,0x8a6a3a,x,1.1,z,{ns:true});
    B(2,.5,1.8,0xc8a060,7,.5,-4,{ns:true});
    const fall=[];for(let i=0;i<12;i++){const m=M(new THREE.SphereGeometry(.12,8,6),0xe83a3a,-3+Math.random()*6,0,-1+Math.random()*3,0x4a1010);m.userData.ph=Math.random()*6;fall.push(m)}
    o.tick=(T)=>{for(const m of fall){const p=(T*.25+m.userData.ph)%1;m.position.y=3-p*2.7;m.visible=p<.95}};
    addNpc(o,-1.2,.6,.3,{job:'농부',tint:true,pose:'carry',age:52,male:true,outfit:FARM(0x7a9a5a)});addNpc(o,2.2,1.6,-.4,{job:'농부',tint:true,pose:'idle',age:30,male:false,outfit:FARM(0xf0d8a0)});
  })();
})();
