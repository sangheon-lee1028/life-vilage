/* ===== NASA 연구원 4단계(우주비행사) 전용: 임명 축하 — 아스트로넛 워크아웃 =====
 * 환호하는 가족·동료 사이 레드카펫을 오렌지 우주복 대원들이 손 흔들며 걸어 우주 버스로 향한다. 멀리 발사대의 로켓, 머리 위로 T-38 축하 비행. */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const ORG=(c)=>({top:c||0xff7a1a,bottom:c||0xff7a1a,jacket:c||0xff7a1a,tie:null,skirt:false,ribbon:null,shoe:0x333,cap:null,helmet:true,pack:true});
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const k=GK('astro_celebrate',46,26,16,0x6a6a70,0x9ac8f0,0x6a7a8a,'asphalt',{pos:[14,12.5,26],look:[1,2.2,-2]},{hemi:1,sun:1},0x9ac8f0,{x:-9.5,y:0,z:0,yaw:PI/2});const{B,M,zb}=k;k.ticks=[];
  /* 운영동 건물 + 엠블럼 */
  B(30,8,6,0xdcdce4,-8,4,-12);for(let i=0;i<9;i++)B(2.4,5.4,.1,0x7ab4e8,-20+i*3.2,4,-8.95,{ns:true});B(30.4,.6,6.4,0x8a8a94,-8,8.3,-12,{ns:true});
  canvasPlane(5,5,300,300,(c,w,h)=>{c.fillStyle='#1a3a8a';c.beginPath();c.arc(w/2,h/2,140,0,PI*2);c.fill();c.strokeStyle='#e8283a';c.lineWidth=14;c.beginPath();c.moveTo(40,210);c.quadraticCurveTo(w/2,40,260,170);c.stroke();c.fillStyle='#fff';for(let i=0;i<40;i++)c.fillRect((i*83)%w,(i*47)%h,3,3);c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('우주항공',w/2,190)},k.root,-8,5,-8.9);
  k.sign('우주비행 운영동',-8,9.4,-8.9,10,.9,'#fff','#1a2a5a',32);
  /* 멀리 발사대의 로켓 */
  const rk=grp(k.root,20,0,-14),rb=Bx(rk);const cyl=(r,h,c,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,18),new THREE.MeshLambertMaterial({color:c}));m.position.y=y;rk.add(m)};cyl(1.6,14,0xf6f6f8,8);cyl(1.62,1,0x222226,3);cyl(1.62,1,0x222226,9);const nose=new THREE.Mesh(new THREE.ConeGeometry(1.6,3.4,18),new THREE.MeshLambertMaterial({color:0xcc3a3a}));nose.position.y=16.7;rk.add(nose);for(const x of[-2.4,2.4])cyl;
  for(const x of[-2.5,2.5]){const m=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,9,12),new THREE.MeshLambertMaterial({color:0xf0f0f2}));m.position.set(x,5,0);rk.add(m)}
  for(let i=0;i<14;i++){rb(.3,.3,.3,0x8a2a2a,5,i*1.3+.6,0,{ns:true});rb(.3,.3,.3,0x8a2a2a,5,i*1.3+.6,1.4,{ns:true})}rb(.28,18,.28,0x8a2a2a,5,9,0,{ns:true});rb(.28,18,.28,0x8a2a2a,5,9,1.4,{ns:true});
  const vent=[];for(let i=0;i<5;i++)vent.push(G(.9,.9,.9,0xf4f4f6,2.4,6+i*.5,0,rk));
  /* 레드카펫 · 방벽 · 군중 */
  B(38,.05,3.6,0xa81a2a,0,.04,0,{ns:true});B(38,.04,3.9,0xd8b84a,0,.02,0,{ns:true});
  for(const z of[-2.3,2.3]){B(38,.9,.1,0xcfcfd8,0,.5,z,{ns:true});for(let i=0;i<20;i++)B(.12,1,.12,0x8a8a92,-18+i*1.9,.5,z,{ns:true})}
  GCROWD(k,{x0:-18,x1:18,z0:3.2,rows:3,gx:.95,gz:1.5,y:0,rise:.25,pal:[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0x8a3ac8]});
  GCROWD(k,{x0:-18,x1:18,z0:-7.4,rows:3,gx:.95,gz:1.5,y:0,rise:.25,pal:[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0x8a3ac8]});
  const flags=[];for(let i=0;i<22;i++){const x=-17+i*1.65,z=i%2?4.6:-4.6;B(.05,1.4,.05,0xd8d8e0,x,2.6,z,{ns:true});flags.push(G(.7,.45,.04,[0xe8283a,0x1a3a8a,0xffffff][i%3],x+.38,3.15,z,k.root))}
  /* 우주 버스 */
  const van=grp(k.root,15,0,0),vb=Bx(van);vb(6,2.4,2.6,0xd8dce4,0,1.9,0);vb(6.04,.3,2.64,0x1a3a8a,0,1.1,0,{ns:true});for(let i=0;i<5;i++)vb(.9,.7,.06,0x5a7a9a,-2+i*1,2.4,1.33,{ns:true});for(const x of[-2,2])for(const z of[-1.3,1.3])vb(.9,.9,.3,0x15151c,x,.5,z,{ns:true});vb(.8,.3,.6,0xe8283a,2.2,3.3,0,{ns:true});
  const vlight=G(.4,.3,.4,0xff3a2a,15.5,3.4,0,k.root);
  /* 걷는 대원 + 환송 직원 */
  for(let i=0;i<5;i++)k.walk([[-16,-.3],[13,-.3],[13,.3],[-16,.3]],.78,i*3.4,i%2===0,32+i*3,ORG(i%2?0xff9a3a:0xff7a1a));
  k.npc(-10.5,.4,PI/2,'wave',false,34,ORG(0xff9a3a));
  for(let i=0;i<3;i++)k.npc(-12+i*3.4,3.1,PI,'film',i%2===0,30+i*4,GKOUT(0x2a3a5a,0x2a2a38,{jacket:0x2a3a5a}));
  k.npc(-14,-3,PI*.1,'cheers',false,40,GKOUT(0xe8608a,0xe8608a,{skirt:true}));
  /* 현수막 + 풍선 + 헬륨 */
  B(.14,8,.14,0x6a4a2a,-17,4,-.2,{ns:true});B(.14,8,.14,0x6a4a2a,13,4,-.2,{ns:true});
  canvasPlane(29,1.8,1500,92,(c,w,h)=>{c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('우주비행사 임명을 축하합니다!',w/2,h/2+3)},k.root,-2,7.4,-.2);
  const bl=[];for(let i=0;i<34;i++){const m=M(new THREE.SphereGeometry(.45,10,8),PAL[i%8],-18+Math.random()*34,1+Math.random()*9,-8+Math.random()*16);m.userData.sp=.5+Math.random();bl.push(m)}
  /* 축하 비행 3대 */
  const fly=[];for(let i=0;i<3;i++){const g=grp(k.root,0,13,-3);const j=sharpJet(g,0x7c848e);g.scale.setScalar(.9);fly.push({g,j,i})}
  const trails=[];for(let i=0;i<3;i++)for(let n=0;n<14;n++)trails.push(G(.5,.5,.5,[0xe8283a,0xf4f4f4,0x2a5ad8][i],0,0,0,k.root));
  GCONF(k,{x:0,z:0,w:34,d:14,h:15,n:240,pal:[0xffd23f,0xffffff,0xe8403a,0x3a6ae8]});k.lamp(0,12,0,0xfff8e8,.9,60);
  k.ticks.push((T)=>{flags.forEach((f,i)=>{f.rotation.y=Math.sin(T*5+i)*.5;f.position.y=3.15+Math.sin(T*4+i)*.06});vent.forEach((v,i)=>{const u=((T*.5+i*.2)%1);v.position.set(2.4+u*1.6,6+u*5,0);v.scale.setScalar(.5+u*1.4);v.visible=true});vlight.visible=Math.sin(T*6)>0;bl.forEach(m=>{m.position.y=(m.position.y+.012*m.userData.sp)%11});
    fly.forEach(({g,j,i})=>{const u=((T*.1+i*.012)%1),x=-34+u*68,off=[[0,0],[-3,-3],[-3,3]][i];g.position.set(x+off[0],13+Math.sin(T*.5)*.3,-4+off[1]);j.eng.scale.setScalar(.8+Math.abs(Math.sin(T*22+i))*.5)});
    trails.forEach((t,idx)=>{const i=Math.floor(idx/14),n=idx%14,f=fly[i];t.position.set(f.g.position.x-5-n*1,f.g.position.y,f.g.position.z);t.scale.setScalar(.4+n*.09);t.visible=Math.abs(f.g.position.x)<36})});
  GFIN(k);
  try{PLACE_N.astro_celebrate='우주비행사 임명 축하'}catch(e){}
})();
