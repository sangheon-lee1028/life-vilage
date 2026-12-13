/* ===== 🏆 영화제 레드카펫: 붉은 카펫 · 포토월 · 카메라 플래시 · 궁전 계단 · 환호하는 팬들 · 서치라이트 ===== */
(function(){
  const {root,cx}=newRoot(),B=Bx(root);
  ground(root,160,120,0x1a1a22);
  /* 레드카펫과 계단 */
  B(5.6,.08,34,0xb01a2a,0,.06,-6,{ns:true});B(6,.04,34.4,0xe8c870,0,.03,-6,{ns:true});
  for(let i=0;i<8;i++){B(8-i*.1,.3,1.2,0xd8d0c0,0,.15+i*.3,-23+i*1.2);B(5.6,.04,1.2,0xb01a2a,0,.32+i*.3,-23+i*1.2,{ns:true})}
  /* 궁전 */
  B(46,16,8,0xe8e0d0,0,8,-34);B(48,1.4,9,0xd0c8b8,0,16.6,-34);B(14,4,6,0xd0c8b8,0,19.2,-34);
  for(let i=0;i<14;i++)B(1.2,16,1.2,0xf4efe4,-19.5+i*3,8,-29,{ns:true});
  const wins=[];for(let r=0;r<2;r++)for(let i=0;i<12;i++)wins.push(glow(1.4,2.4,.05,0xffe49a,-17.5+i*3.2,4+r*6.4,-29.9,root));
  canvasPlane(14,3.4,980,238,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#5a0a1a');g.addColorStop(.5,'#c01a3a');g.addColorStop(1,'#5a0a1a');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#e8c870';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ffe8a0';c.shadowColor='#ffd23f';c.shadowBlur=22;c.font="bold 78px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('🌿 FILM FESTIVAL 🌿',w/2,h/2)},root,0,12.6,-29.7);
  /* 기둥 로프(황금 스탠션)와 포토월 */
  const posts=[];for(const sx of[-1,1])for(let i=0;i<14;i++){const z=7-i*2.2;B(.12,1.1,.12,0xe8c870,sx*3.1,.55,z,{ns:true});B(.28,.1,.28,0xe8c870,sx*3.1,1.12,z,{ns:true});if(i<13)B(.04,.04,2.2,0xb01a2a,sx*3.1,.95,z-1.1,{ns:true})}
  for(const sx of[-1,1]){B(.4,5,22,0x1a1a26,sx*13,2.5,-3);canvasPlane(20,4.2,800,168,(c,w,h)=>{c.fillStyle='#14141c';c.fillRect(0,0,w,h);c.fillStyle='#2a2a3c';for(let i=0;i<16;i++)for(let k=0;k<4;k++)if((i+k)%2===0)c.fillRect(i*50,k*42,50,42);c.fillStyle='#e8c870';c.font="bold 30px sans-serif";for(let i=0;i<6;i++)c.fillText('FF',20+i*130,40+(i%3)*50)},root,sx*12.6,2.4,-3).rotation.y=sx<0?Math.PI/2:-Math.PI/2}   // 포토월
  /* 포토그래퍼 구역과 팬 구역 */
  const o=regScene('red_carpet',{root,cx,spots:{stand:{x:0,y:0,z:3.5,yaw:Math.PI},sit:{x:0,y:0,z:3.5,yaw:Math.PI}},cam:{pos:[8,5.6,16],look:[0,3.4,-10]},env:{hemi:.9,sun:.15},bg:0x05060d,big:true});
  const BL={top:0x15151a,bottom:0x15151a,jacket:0x15151a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null};
  const fl=[];
  for(const sx of[-1,1])for(let r=0;r<2;r++)for(let i=0;i<7;i++){const x=sx*(5.6+r*1.5),z=5-i*2.6;addNpc(o,x,z,sx<0?-Math.PI/2:Math.PI/2,{pose:'film',y:r*.4,age:28+i,male:(i+r)%2===0,outfit:BL});fl.push(glow(.5,.5,.5,0xffffff,sx*4.6,2.2+r*.3,z,root));fl[fl.length-1].visible=false}
  const FAN=[0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a,0xcc3a3a];
  for(const sx of[-1,1])for(let i=0;i<9;i++)addNpc(o,sx*(9.4+(i%2)*1.2),9-i*2.2,sx<0?-Math.PI/2:Math.PI/2,{pose:i%3?'cheers':'wave',age:19+i*2,male:i%2===0,outfit:{top:FAN[i%6],bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
  /* 레드카펫을 걷는 스타들: 턱시도와 이브닝 드레스 */
  const GOWN=[0xff6a9a,0x3a6aff,0xffd23f,0xb06aff,0x15151a];
  [[-1.2,-1,.2],[1.2,-4,-.3],[-1,-7.5,.3],[1.3,-11,-.2],[-.6,-15,.1]].forEach(([x,z,yaw],i)=>addNpc(o,x,z,Math.PI+yaw,{pose:i%2?'wave':'idle',age:28+i*4,male:i%2===0,outfit:i%2===0?{top:0xf4f0e8,bottom:0x15151a,jacket:0x15151a,tie:0xcc3a3a,skirt:false,ribbon:null,shoe:0x222,cap:null}:{top:GOWN[i],bottom:GOWN[i],jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee,cap:null}}));
  /* 야자수와 가로등 */
  for(const sx of[-1,1])for(let i=0;i<4;i++)palmIn(root,sx*16,6-i*9,1.3);
  const lamps=[];for(const sx of[-1,1])for(let i=0;i<8;i++){B(.14,4.2,.14,0x666,sx*4,2.1,6-i*4,{ns:true});lamps.push(glow(.5,.2,.5,0xfff0c0,sx*4,4.3,6-i*4,root))}
  /* 서치라이트 */
  const beams=[];for(const x of[-16,-6,6,16]){const m=new THREE.Mesh(new THREE.ConeGeometry(2.6,42,16,1,true),new THREE.MeshBasicMaterial({color:0xfff4c0,transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,21,-18);root.add(m);beams.push(m);glow(.8,.8,.8,0xfff4c0,x,.5,-18,root)}
  for(let i=0;i<80;i++)glow(.18,.18,.04,0xffffff,rand(-60,60),rand(14,40),-60,root);
  const L=new THREE.PointLight(0xffe8b0,1,50);L.position.set(0,8,2);root.add(L);const L2=new THREE.PointLight(0xff4a5a,.9,30);L2.position.set(0,2,-12);root.add(L2);
  o.tick=T=>{beams.forEach((m,i)=>{m.rotation.z=Math.sin(T*.5+i*1.7)*.5;m.rotation.x=Math.cos(T*.4+i)*.25});
    fl.forEach((f,i)=>{const on=Math.sin(T*11+i*3.1)>.92;f.visible=on});
    wins.forEach((w,i)=>{if(i%5===0)setC(w,Math.sin(T*1.5+i)>-.2?0xffe49a:0x40301a)});
    lamps.forEach((m,i)=>setC(m,Math.sin(T*2+i)>-.9?0xfff0c0:0xa89870));
    L.intensity=.9+Math.abs(Math.sin(T*9))*.4};
})();
