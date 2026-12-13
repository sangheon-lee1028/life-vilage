/* ===== 새 장면 5곳: 🍷 와인 셀러 · 🍇 포도밭 · ☕ 바리스타 챔피언십 무대 · 🌱 커피 농장 · 🎪 서커스 빅탑 ===== */
(function(){
  const CL=(c,j,sk)=>({top:c,bottom:0x2a2a38,jacket:j||null,tie:null,skirt:!!sk,ribbon:null,shoe:0x222,cap:null});
  /* ===== 🍷 와인 셀러: 참나무 통 · 와인 랙 · 촛불 테이블 · 시음 ===== */
  (function(){
    const {root,B,o}=homeScene('wine_cellar',20,13,5.4,0x5a4a3a,0x6a5a4a,0x3a2a1c,'wood',null,{stand:{x:.6,y:0,z:1.6,yaw:Math.PI},sit:{x:.6,y:0,z:1.6,yaw:Math.PI}},{pos:[2.5,4,10],look:[0,1.6,-2.4]},{hemi:.7,sun:.15},0x1a120a);
    for(let r=0;r<2;r++)for(let i=0;i<7;i++){const b=meshIn(root,cylOf(.62,.62,1.3,16),r?0x6a4426:0x7a5230,-8+i*1.5,.65+r*1.2,-5.4,true);b.rotation.z=Math.PI/2;for(const dx of[-.35,.35]){const h=meshIn(root,cylOf(.64,.64,.06,16),0x2a2a2a,-8+i*1.5+dx*0,.65+r*1.2,-5.4,false);h.rotation.z=Math.PI/2;h.position.x=-8+i*1.5+dx}}
    for(let k=0;k<2;k++){B(4,3.4,.8,0x4a2e1a,8.6,1.7,-3+k*5.8,{ns:false});for(let r=0;r<5;r++)for(let c=0;c<7;c++)meshIn(root,cylOf(.1,.1,.5,8),[0x2a4a2a,0x4a1a2a,0x6a2a2a][(r+c)%3],7+c*.5,.4+r*.62,-3+k*5.8+.45,false).rotation.x=Math.PI/2}
    B(4.4,.14,2.4,0x5a3a22,-1.5,1,-.4);for(const [dx,dz] of[[-2,-1],[2,-1],[-2,1],[2,1]])B(.18,1,.18,0x3a2418,-1.5+dx,.5,-.4+dz,{ns:true});
    const cand=[];for(let i=0;i<3;i++){B(.1,.3,.1,0xf4efe4,-3+i*1.8,1.22,-.4,{ns:true});cand.push(glow(.1,.1,.1,0xffd070,-3+i*1.8,1.42,-.4,root))}
    for(let i=0;i<6;i++){meshIn(root,cylOf(.12,.05,.26,10),0xe8f0f8,-3.2+i*.9,1.2,-.9+(i%2)*1.1,false);meshIn(root,sphOf(.1),0x8a1a2a,-3.2+i*.9,1.28,-.9+(i%2)*1.1,false)}
    for(let i=0;i<5;i++)glow(.3,.12,.3,0xffd070,-7+i*3.5,5,-1,root);
    const L=new THREE.PointLight(0xffb060,1,22);L.position.set(0,3.6,-1);root.add(L);
    const V={top:0xf4f0e8,bottom:0x15151a,jacket:0x15151a,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null};
    addNpc(o,-1.5,-2.2,0,{job:'소믈리에',pose:'cheers',age:38,male:true,outfit:V});addNpc(o,-3.4,-.2,Math.PI*.5,{pose:'idle',age:33,male:false,outfit:CL(0x8a1a2a)});addNpc(o,.4,-.2,-Math.PI*.5,{pose:'cheers',age:44,male:true,outfit:CL(0x3a4a6a,0x2a2a32)});
    o.tick=T=>{cand.forEach((m,i)=>setC(m,Math.sin(T*9+i*2)>-.7?0xffd070:0xc89040));L.intensity=.9+Math.sin(T*4)*.08};
  })();
  /* ===== 🍇 포도밭: 줄지은 포도나무 · 언덕 위 샤토 · 수확 바구니 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,200,160,0x6ab85a);
    for(let r=0;r<9;r++){const x=-18+r*4.6;B(.18,1.4,40,0x4a8a3a,x,.7,-4,{ns:true});for(let k=0;k<14;k++)B(.14,1.4,.14,0x6a4a2a,x,.7,-22+k*3,{ns:true});for(let k=0;k<22;k++)meshIn(root,sphOf(.22),0x5a1a6a,x+(k%2?.25:-.25),.5+(k%3)*.25,-22+k*1.8,false)}
    for(let i=0;i<6;i++)B(30,6+i*1.2,10,0x7ab864,-30+i*14,3+i*.6,-60-i*4,{ns:true});
    B(12,6,8,0xd8c8a8,0,3,-44);B(5,10,5,0xcfbf9f,-6,5,-44);B(5,10,5,0xcfbf9f,6,5,-44);meshIn(root,coneOf(3.8,3.4,4),0x8a3a2a,-6,11.6,-44,false).rotation.y=Math.PI/4;meshIn(root,coneOf(3.8,3.4,4),0x8a3a2a,6,11.6,-44,false).rotation.y=Math.PI/4;B(12.6,.8,8.6,0x8a3a2a,0,6.4,-44,{ns:true});
    for(let i=0;i<4;i++){box(.9,.5,.7,0x8a6a42,12+i*.6,.25,3,root,{ns:true});for(let k=0;k<6;k++)meshIn(root,sphOf(.12),0x5a1a6a,11.8+i*.6+(k%3)*.14,.58,2.9+Math.floor(k/3)*.14,false)}
    for(let i=0;i<7;i++)treeIn(root,-30+i*10,-34,1.4,0x3a8a3a,0x2f7a30);
    const sun=glow(3,3,.2,0xfff0b0,20,22,-70,root);
    const o=regScene('vineyard',{root,cx,spots:{stand:{x:-3,y:0,z:5,yaw:Math.PI},sit:{x:-3,y:0,z:5,yaw:Math.PI}},cam:{pos:[8,3.6,14],look:[0,2.6,-14]},env:{hemi:1,sun:.9},bg:0xa8d4f4});
    const FM=(c)=>({top:c,bottom:0x6a5a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x4a3a2a,cap:0xe8d8a8});
    addNpc(o,-1,3,Math.PI*.9,{pose:'idle',age:48,male:true,outfit:FM(0xf4f0e8)});addNpc(o,3,2.2,Math.PI*1.2,{pose:'carry',age:30,male:false,outfit:FM(0xc8b080)});addNpc(o,-6.4,1,Math.PI*.6,{pose:'carry',age:36,male:true,outfit:FM(0x6a8aa8)});addNpc(o,9,3.6,Math.PI,{pose:'wave',age:25,male:false,outfit:FM(0xe8a0b8)});
    const lf=[];for(let i=0;i<30;i++)lf.push(glow(.12,.12,.04,0xfff0b0,rand(-14,14),rand(.4,6),rand(-6,10),root));
    o.tick=T=>{lf.forEach((m,i)=>{m.position.y+=Math.sin(T+i)*.003;m.position.x+=.01;if(m.position.x>14)m.position.x=-14})};
  })();
  /* ===== ☕ 바리스타 챔피언십: 대형 에스프레소 머신 · 심사석 · 전광판 · 관객 ===== */
  (function(){
    const {root,B,o}=homeScene('cafe_champ',22,14,7,0x2a2420,0x3a302a,0x1a1410,'wood',null,{stand:{x:0,y:.6,z:-2.6,yaw:Math.PI},sit:{x:0,y:.6,z:-2.6,yaw:Math.PI}},{pos:[0,4.4,11.5],look:[0,2,-4]},{hemi:.85,sun:.2},0x120c08);
    B(14,.6,6,0x4a3a2c,0,.3,-4.6);B(14.2,.08,6.2,0xe8d8b8,0,.64,-4.6,{ns:true});
    B(7,1,1.6,0xe8e8ec,0,1.1,-5.3);B(7.2,.14,1.8,0x2a2a2e,0,1.68,-5.3);   // 카운터
    B(2.4,1.6,1.2,0xb8bcc4,-1.2,2.5,-5.4);B(2.6,.2,1.3,0x8a8e96,-1.2,3.4,-5.4,{ns:true});for(let i=0;i<3;i++){B(.16,.6,.2,0x2a2a2e,-2+i*.8,1.9,-4.7,{ns:true});B(.26,.3,.26,0xf4f4f4,-2+i*.8,1.62,-4.5,{ns:true})}   // 에스프레소 머신
    B(.8,1.2,.8,0x2a2a2e,2.2,2.3,-5.4);meshIn(root,sphOf(.3),0x3a2418,2.2,3.1,-5.4,false);   // 그라인더
    for(let i=0;i<4;i++)meshIn(root,cylOf(.18,.14,.28,12),0xffffff,.6+i*.55,1.88,-4.5,false);
    B(7.4,.8,.1,0x14141c,0,5.3,-7.6,{ns:true});
    canvasPlane(7,2.2,700,220,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#3a2418');g.addColorStop(1,'#8a5a38');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.shadowColor='#ffd070';c.shadowBlur=14;c.font="bold 60px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('☕ BARISTA CHAMPIONSHIP',w/2,h/2)},root,0,4.6,-7.5);
    B(6,.8,1.1,0x4a3a2c,6.6,.4,1.4);for(let i=0;i<3;i++){B(.4,.02,.3,0xf4f4f4,5.2+i*1.3,.85,1.4,{ns:true})}
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(let i=0;i<3;i++)addNpc(o,5.2+i*1.3,2.6,Math.PI,{pose:i===1?'clap':'idle',age:40+i*5,male:i!==1,outfit:{...D(i===1?0xe8a0b8:0x2a2a32),jacket:i===1?null:0x2a2a32}});
    for(let r=0;r<3;r++)for(const x of[-9.5,-8,8,9.5])addNpc(o,x,1+r*1.8,x<0?.6:-.6,{pose:(x+r)%2?'clap':'wave',y:.3+r*.3,age:22+(r*7+Math.abs(x)|0)%25,male:(r+x)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa][(r+Math.abs(x))%4|0])});
    const bar=new THREE.Group();addNpc(o,.2,-3.6,0,{job:'바리스타',pose:'stir',y:.6,age:30,male:false,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x15151a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    const st=steam(root,-1.2,3.5,-5.2,5,0xffffff,4,3,1.2);
    const L=[0xffb060,0xff8a8a,0xffe08a].map((c,i)=>{const l=new THREE.PointLight(c,.9,18);l.position.set(-4+i*4,5.6,-2);root.add(l);return l});
    o.tick=T=>{st(T);L.forEach((l,i)=>l.intensity=.7+Math.abs(Math.sin(T*1.5+i*2))*.6)};
  })();
  /* ===== 🌱 커피 농장: 산비탈 계단밭 · 붉은 커피 열매 · 건조대 · 수확하는 사람들 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,200,160,0x5a9a4a);
    for(let t=0;t<5;t++){const z=-6-t*7,h=1+t*1.4;B(60,h,6,0x6aaa52,0,h/2,z,{ns:t>0});for(let i=0;i<16;i++){const x=-22+i*2.9;meshIn(root,sphOf(.7),0x2a7a3a,x,h+.6,z+(i%2?1:-1),false);for(let k=0;k<4;k++)meshIn(root,sphOf(.09),0xcc1a2a,x+(k%2?.35:-.35),h+.8+(k%3)*.15,z+(i%2?1:-1)+(k<2?.55:-.55),false)}}
    for(let i=0;i<5;i++)B(28-i*3,14+i*3,12,[0x6a8a7a,0x7a9a8a,0x5a7a6a][i%3],-30+i*14,7+i*1.5,-60-i*3,{ns:true});
    for(let i=0;i<4;i++){B(4.4,.18,2,0x8a6a42,-9+i*5,.5,4,{ns:true});B(4.2,.1,1.8,0x4a2a18,-9+i*5,.62,4,{ns:true});for(let k=0;k<2;k++)B(.1,.5,.1,0x5a4028,-10.8+i*5+k*3.6,.25,4,{ns:true})}   // 건조대
    B(5,3.2,4,0xc8b08a,20,1.6,-8);B(5.6,.4,4.6,0x8a4a2a,20,3.4,-8,{ns:true});B(1,2,.1,0x6a4a2a,20,1,-5.94,{ns:true});
    const sun=glow(3,3,.2,0xfff4c0,-24,22,-70,root);
    const o=regScene('coffee_farm',{root,cx,spots:{stand:{x:-2,y:0,z:6.5,yaw:Math.PI},sit:{x:-2,y:0,z:6.5,yaw:Math.PI}},cam:{pos:[5,4.6,16],look:[0,3.4,-12]},env:{hemi:1,sun:.9},bg:0x9ad0f0});
    const FM=(c)=>({top:c,bottom:0x6a5a3a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x4a3a2a,cap:0xe8d8a8});
    addNpc(o,-5,4.2,Math.PI*.8,{pose:'carry',age:42,male:false,outfit:FM(0xcc3a3a)});addNpc(o,2,5,Math.PI*1.1,{pose:'idle',age:34,male:true,outfit:FM(0x3a8ae8)});addNpc(o,6.4,3.2,Math.PI*1.3,{pose:'wave',age:27,male:false,outfit:FM(0xffd23f)});addNpc(o,-10,2,Math.PI*.6,{pose:'carry',age:50,male:true,outfit:FM(0x3aaa6a)});
    const bd=[];for(let i=0;i<30;i++)bd.push(glow(.1,.1,.04,0xfff0b0,rand(-14,14),rand(.4,6),rand(-6,10),root));
    o.tick=T=>{bd.forEach((m,i)=>{m.position.y+=Math.sin(T+i)*.003;m.position.x+=.008;if(m.position.x>14)m.position.x=-14})};
  })();
  /* ===== 🎪 서커스 빅탑: 줄무늬 천막 · 공연 링 · 공중그네 · 줄타기 · 객석 ===== */
  (function(){
    const {root,B,o}=homeScene('circus_tent',26,22,12,0x3a1a2a,0xcc3a3a,0x2a1018,'carpet',null,{stand:{x:0,y:.2,z:0,yaw:Math.PI},sit:{x:0,y:.2,z:0,yaw:Math.PI}},{pos:[0,5.4,8],look:[0,4.2,-6]},{hemi:.9,sun:.2},0x120610);
    for(let i=0;i<16;i++){const a=i/16*Math.PI*2;B(3,12,.3,i%2?0xf4f0e8:0xcc3a3a,Math.sin(a)*12.4,6,Math.cos(a)*10.4,{ns:true}).rotation.y=a}
    const ring=meshIn(root,cylOf(6,6,.3,40),0xe8c870,0,.15,-1,false);meshIn(root,cylOf(5.6,5.6,.34,40),0x8a1a2a,0,.17,-1,false);
    B(.2,12,.2,0xe8c870,-4.4,6,-4,{ns:true});B(.2,12,.2,0xe8c870,4.4,6,-4,{ns:true});B(9,.14,.14,0x8a8a92,0,10,-4,{ns:true});
    const sw=new THREE.Group();sw.position.set(-3,10,-4);root.add(sw);box(.05,5,.05,0x8a8a92,-.5,-2.5,0,sw,{ns:true});box(.05,5,.05,0x8a8a92,.5,-2.5,0,sw,{ns:true});box(1.2,.1,.1,0xe8c870,0,-5,0,sw,{ns:true});
    B(10,.04,.04,0xf4f4f4,0,4.4,-5,{ns:true});B(.1,4.4,.1,0x8a8a92,-5,2.2,-5,{ns:true});B(.1,4.4,.1,0x8a8a92,5,2.2,-5,{ns:true});
    for(let r=0;r<3;r++)for(let i=0;i<10;i++){const a=-1.2+i*.27;B(1.3,.5+r*.4,.9,[0x8a1a2a,0x6a1a3a,0xcc3a3a][r],Math.sin(a)*(9+r*1.4),.3+r*.35,-1-Math.cos(a)*(9+r*1.4),{ns:true}).rotation.y=-a}
    const spots=[0xfff0c0,0xff6aa8,0x6ad8ff].map((c,i)=>{const l=new THREE.PointLight(c,1.4,26);l.position.set(-4+i*4,9,-2);root.add(l);return l});
    const bulbs=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;bulbs.push(glow(.3,.3,.3,[0xffd23f,0xff6aa8,0xffffff][i%3],Math.sin(a)*11,9.6,Math.cos(a)*9.4,root))}
    const D=(c)=>({top:c,bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
    for(let r=0;r<2;r++)for(let i=0;i<8;i++){const a=-1.1+i*.31;addNpc(o,Math.sin(a)*(9+r*1.4),-1-Math.cos(a)*(9+r*1.4),0,{pose:(i+r)%3?'clap':'wave',y:.5+r*.35,age:18+((i*7+r*3)%35),male:(i+r)%2===0,outfit:D([0xe8a0b8,0x6a8aa8,0xc8b080,0x8a6aaa,0x3a4a6a][(i+r)%5])})}
    const CS=(c,sk)=>({top:c,bottom:c,jacket:null,tie:null,skirt:!!sk,ribbon:0xffd23f,shoe:0xeee,cap:null});
    addNpc(o,0,-1,0,{job:'곡예사',tint:true,pose:'wave',age:30,male:false,outfit:CS(0xff6a9a,true),y:.2});addNpc(o,-2.4,-1.4,.3,{job:'곡예사',tint:true,pose:'dance',age:27,male:true,outfit:CS(0x3a8ae8),y:.2});addNpc(o,2.6,-1.2,-.3,{job:'곡예사',tint:true,pose:'dance',age:26,male:false,outfit:CS(0xffd23f,true),y:.2});
    addNpc(o,0,-5,0,{job:'곡예사',tint:true,pose:'wave',age:31,male:true,outfit:CS(0xb06aff),y:4.4});
    o.tick=T=>{sw.rotation.z=Math.sin(T*1.4)*.55;spots.forEach((l,i)=>{l.intensity=1.1+Math.abs(Math.sin(T*1.7+i*2))*.8;l.position.x=Math.sin(T*.7+i*2)*5});bulbs.forEach((m,i)=>setC(m,Math.sin(T*4-i*.5)>0?[0xffd23f,0xff6aa8,0xffffff][i%3]:0x5a4a38))};
  })();
})();
