/* ===== 🌟 새 바탕 장면 5곳 (15차) — 차고 창업·대사관·법원 계단·바다 소아치과·빨래방 =====
 * garage_startup 야간 차고 스타트업 · embassy_hall 대사관 접견 홀 · courthouse_steps 법원 계단 앞 · ocean_kids_clinic 바다 소아치과 · laundromat_night 심야 코인 빨래방
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room17 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 💡 야간 차고 스타트업 ============ */
  W('garage_startup',()=>{
    const k=IN('garage_startup',24,13,4.6,0x5a5a60,0x4a4a54,0x24242c,'concrete',{pos:[12,5.4,13.4],look:[0,1.8,-3.2]},{hemi:.7,sun:.15},0x0c0e14,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: 반쯤 올라간 차고 문 + 밤 거리 */
    canvasPlane(7,3.2,700,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#14204a');g.addColorStop(1,'#3a3a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffd878';for(let i=0;i<6;i++)c.fillRect(40+i*110,100+rnd(i)*80,16,16)},root,4.4,2,zb+.22);
    B(7.4,1.4,.12,0x8a8e96,4.4,3.9,zb+.3);for(let i=0;i<5;i++)B(7.4,.04,.14,0x6a6e76,4.4,3.3+i*.28,zb+.34,{ns:true});
    /* 화이트보드 + 포스트잇 */
    B(5,2.4,.1,0xf4f4f0,-6,2.4,zb+.15);canvasPlane(4.6,2,460,200,(c,w,h)=>{c.strokeStyle='#2a6ae8';c.lineWidth=4;c.strokeRect(30,30,130,70);c.strokeRect(300,30,130,70);c.beginPath();c.moveTo(160,65);c.lineTo(300,65);c.stroke();c.strokeStyle='#e82a2a';c.beginPath();c.arc(230,150,34,0,7);c.stroke();c.fillStyle='#222';c.font="bold 22px 'Malgun Gothic'";c.fillText('MVP',70,72);c.fillText('투자',340,72)},root,-6,2.4,zb+.22);
    for(let i=0;i<6;i++)B(.4,.4,.02,[0xffe880,0xff9a9a,0x9ad0ff][i%3],-7.6+i*.6,1.6+(i%2)*.2,zb+.2,{ns:true});
    /* 긴 작업 책상 + 노트북 + 개발자들 */
    B(6.4,.1,1.2,0x7a5a3a,4.8,.95,-5.2);for(const dx of[-3,3])B(.1,.9,1.1,0x3a2a1a,4.8+dx,.45,-5.2,{ns:true});
    for(const x of[2.8,4.8,6.8]){B(.7,.04,.5,0x3a3e48,x,1.03,-5.3,{ns:true});B(.7,.5,.04,0x2a2e38,x,1.3,-5.55);glow(.6,.4,.02,0x8ad0ff,x,1.3,-5.5,root);chair(root,x,-4.1,0x2a2a32,0x2a2a32);k.npc(x,-4.1,PI,'typing',x!==4.8,24+(x|0)%5,out([0x6a8a6a,0x8a6a8a,0x6a7a9a][(x|0)%3],0x2a2a3a))}
    /* 피자 상자 + 빈백 + 서버 랙 */
    for(let i=0;i<3;i++)B(.9,.1,.9,0xe8d8b8,-1.6+0,.15+i*.12,-5.8);
    M(new THREE.SphereGeometry(.8,10,8),0xc84a3a,-8.8,.5,-2.8);
    B(.9,2,.8,0x24242c,10.8,1,-3.2);for(let i=0;i<5;i++)glow(.7,.06,.04,[0x4aff8a,0xffb02a][i%2],10.8,.5+i*.35,-2.78,root);
    /* 대표 + 전구 줄 */
    k.npc(-3,-4.2,PI*.25,'idle',true,29,out(0x2a2a32,0x2a3a5a,{jacket:0x3a3a42}));
    for(let i=0;i<9;i++)glow(.3,.3,.3,0xffd890,-10+i*2.5,3.9+(i%2)*.2,-2.5,root);k.lamp(0,3.6,-2.5,0xffd8a0,.9,16);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🏛️ 대사관 접견 홀 ============ */
  W('embassy_hall',()=>{
    const k=IN('embassy_hall',26,14,6.4,0xd8d0c0,0xe8e0d0,0x8a6a3a,'wood',{pos:[13,6.4,14.4],look:[0,2.2,-3.8]},{hemi:.95,sun:.3},0x14161c,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 국기 열 + 문장 */
    const cols=[0xe82a2a,0x2a5ae8,0xf4f4f4,0x2a9a4a,0xf4c82a,0xe86a2a,0x8a2ae8];
    for(let i=0;i<7;i++){const x=-9+i*3;cyl(root,.05,.05,3.4,0xc8a860,x,3.2,zb+.6);B(1.5,1,.04,cols[i],x+.8,4.5,zb+.6,{ns:true});B(.5,1,.05,cols[(i+3)%7],x+.28,4.5,zb+.64,{ns:true})}
    cyl(root,1,1,.1,0xc8a860,0,2,zb+.2).rotation.x=PI/2;label(root,1.5,1.5,'🌐','#2a2a5a','#d8c890',0,2,zb+.28,90);
    /* 기둥 + 카펫 */
    for(const x of[-10,10])B(1,6.4,1,0xe8e4d8,x,3.2,-3);B(3,.03,14,0x8a1f2b,0,.02,-3,{ns:true});
    /* 접수 카운터 + 직원 */
    B(5,1.1,1.2,0x5a3a22,4.4,.55,-6);B(5.2,.08,1.4,0xc8a870,4.4,1.14,-6,{ns:true});B(.7,.5,.06,0x14161a,3.4,1.5,-6.1);glow(.6,.4,.03,0x8ad0ff,3.4,1.5,-6.04,root);B(.5,.04,.4,0xf4f0e0,5.4,1.2,-6,{ns:true});
    k.npc(4.4,-7,0,'idle',false,34,out(0x2a3a5a,0x2a2a32,{jacket:0x2a3a5a}));
    /* 대기 벤치 + 외교관 */
    for(const x of[-8.4,-5.4]){B(2.4,.5,.8,0x4a3a2a,x,.25,-4.6)}
    k.npc(-2.6,-4.6,PI*.2,'idle',true,50,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0x7a1f2b}));k.npc(3.2,-3.4,-PI*.25,'idle',false,38,out(0x3a3a4a,0x2a2a32,{jacket:0x3a3a4a}));
    /* 샹들리에 */
    const ch=grp(root,0,5.2,-3);cyl(ch,.05,.05,1,0x8a6a3a,0,.5,0);for(let i=0;i<8;i++){const a=i/8*PI*2;glow(.25,.35,.25,0xffe8b0,Math.cos(a)*1,0,Math.sin(a)*1,ch)}k.lamp(0,4.8,-3,0xffe8b8,1.1,22);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ⚖️ 법원 계단 앞 ============ */
  W('courthouse_steps',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7aa8d8');g.addColorStop(1,'#f0ece0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';for(let i=0;i<5;i++){c.beginPath();c.ellipse(80+i*190,60+rnd(i)*50,70,20,0,0,7);c.fill()}};
    const k=OUT('courthouse_steps',0xa8a89c,sky,{pos:[9.4,4.8,13.6],look:[0,2.4,-5.4]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1,sun:.7},0xb8d4f0);const {B,M,root}=k;
    /* 건물 정면: 기둥 6개 + 박공 + 문 */
    B(22,.8,6,0xd8d4c8,0,.4,-11);B(22,9,.6,0xe4e0d4,0,5,-13.6);for(let i=0;i<6;i++)cyl(root,.55,.6,7,0xf0ece0,-8.5+i*3.4,4.3,-10.6);
    B(22,.9,5.4,0xd8d4c8,0,8.2,-11);const pd=M(new THREE.ConeGeometry(11.6,2.6,3),0xd8d4c8,0,9.9,-11);pd.rotation.y=PI/2;pd.scale.set(.5,1,1);pd.rotation.y=PI/2;
    B(2.6,4.4,.2,0x3a2a1a,0,2.9,-13.2);label(root,3.2,.7,'COURT  OF  JUSTICE','#3a2a1a','#d8c890',0,6.6,-10.2,28);
    /* 계단 (뒤쪽 높아짐) */
    for(let i=0;i<4;i++)B(20-i*1.4,.28,1.2,0xd0ccc0,0,.14+i*.28,-8.2-0-(i*0),{ns:false}).position.z=-6.8-i*1.1;
    /* 정의의 여신 석상 + 기자 마이크 + 사람들 */
    const st=grp(root,-8,0,-4.4);box(1.4,1.2,1.4,0xc8c4b8,0,.6,0,st);cyl(st,.35,.45,1.6,0xe8e4d8,0,2,0);M(new THREE.SphereGeometry(.28,10,8),0xe8e4d8,-8,3.1,-4.4);B(.05,.05,1.2,0xc8a860,-7.4,2.8,-4.4,{ns:true});
    B(.06,1.3,.06,0x2a2a32,3.2,.65,-2.6);for(const dx of[0,.3,-.3])B(.18,.1,.1,[0xe82a2a,0x2a6ae8,0xf4f4f4][dx>0?0:dx<0?1:2],3.2+dx,1.35,-2.6,{ns:true});
    k.npc(2.4,-3.2,-PI*.2,'idle',true,38,out(0x2a2a3a,0x2a2a32,{jacket:0x2a2a3a,tie:0x7a1f2b}));k.npc(4.8,-3.4,-PI*.4,'idle',false,29,out(0xe8c8d0,0x3a3a4a));k.npc(-2.2,-3.8,PI*.15,'idle',true,45,out(0x1a1a22,0x1a1a22,{jacket:0x1a1a22,tie:0xc82a2a}));
    /* 비둘기 */
    for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.12,6,5),0xa8a8b0,-5+i*1.2+rnd(i),.12,-1+rnd(i+4)*2);
    k.o.snapSit=0;run(k,0xb8d4f0);
  });

  /* ============ 🐢 바다 소아치과 ============ */
  W('ocean_kids_clinic',()=>{
    const k=IN('ocean_kids_clinic',20,11,4.4,0x7ad0d8,0x58b8d0,0xf4f4f0,'carpet',{pos:[10,5.2,12.6],look:[0,1.6,-2.6]},{hemi:1,sun:.3},0x1a2c34,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 바다 벽화: 파도·거북·물고기 */
    canvasPlane(18.4,3.8,920,190,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#58c8e8');g.addColorStop(1,'#1a7aa8');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++){c.beginPath();c.arc(60+i*120,20,40,0,PI);c.fill()}c.fillStyle='#4aa86a';c.beginPath();c.ellipse(240,110,60,34,0,0,7);c.fill();c.beginPath();c.arc(310,106,18,0,7);c.fill();c.fillStyle='#2a7a4a';for(let i=0;i<3;i++)c.fillRect(205+i*30,90,24,20);c.fillStyle='#ff9a2a';for(let i=0;i<6;i++){c.beginPath();c.ellipse(520+i*55,60+rnd(i)*80,18,10,0,0,7);c.fill()}c.fillStyle='#f4a8c8';c.beginPath();c.arc(780,70,34,PI,0);c.fill();c.fillRect(750,70,60,6)},root,0,2.6,zb+.2);
    /* 치과 의자 + 조명 팔 (오른쪽) */
    const dc=grp(root,3.8,0,-5);box(1.4,.5,1.4,0x2a8ac8,0,.5,0,dc);box(1.2,.2,1.6,0x2a8ac8,0,.9,.3,dc);const bk=box(1.2,.2,1.6,0x2a8ac8,0,1.4,-.9,dc);bk.rotation.x=-.5;cyl(dc,.12,.2,.5,0x8a8e96,0,.25,0);box(.3,2.6,.3,0xc8ccd4,1.2,1.3,-.6,dc);box(1.4,.2,.3,0xc8ccd4,.6,2.6,-.6,dc);glow(.5,.15,.5,0xfffff0,0,2.5,-.6,dc);k.lamp(3.8,2.5,-4.6,0xfffff0,.7,8);
    k.npc(2.2,-4.1,PI*.35,'idle',false,34,out(0xf4f4f4,0x3a6a8a,{jacket:0xf4f4f4}));
    /* 아이용 대기 벤치 + 아이 + 보호자 */
    B(2.6,.4,.7,0xf4c82a,-5.4,.2,-4.4);B(2.6,.5,.12,0xf4c82a,-5.4,.65,-4.8,{ns:true});
    k.npc(-6.1,-3.2,PI*.1,'idle',true,7,out(0xe86a8a,0x2a3a5a));k.npc(-4.2,-3.2,-PI*.1,'idle',false,35,out(0xe8e0d0,0x2a2a3a));
    /* 해파리 조명 (천장에서 둥실) + 장난감 선반 */
    const jf=[];for(let i=0;i<5;i++){const g=grp(root,-6+i*3,3.4,-2.6);g.add(new THREE.Mesh(new THREE.SphereGeometry(.4,10,8,0,PI*2,0,PI/2),new THREE.MeshBasicMaterial({color:[0xf4a8c8,0xa8d8f4,0xd8a8f4][i%3],transparent:true,opacity:.75})));jf.push([g,i])}
    k.ticks.push(T=>jf.forEach(([g,i])=>{g.position.y=3.4+Math.sin(T*1.2+i)*.18}));
    B(3.4,1.4,.5,0xf4f4f0,-1,.7,zb+.6);for(let i=0;i<5;i++)B(.4,.4,.4,[0xe82a5a,0x2a8ae8,0xf4c82a,0x4ac88a,0xe86a2a][i],-2.4+i*.6,1.6,zb+.6);
    k.lamp(0,3.8,-2.4,0xe8fcff,.9,16);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🧺 심야 코인 빨래방 ============ */
  W('laundromat_night',()=>{
    const k=IN('laundromat_night',22,11,4.2,0xb8bcc0,0xd8dcd8,0x3a6a9a,'concrete',{pos:[11,5,12.6],look:[0,1.6,-2.6]},{hemi:.7,sun:.12},0x0a0c10,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 드럼세탁기 줄 (둥근 창이 돌아가며 빛남) */
    const dr=[];for(let i=0;i<7;i++){const x=-8.4+i*1.8;B(1.5,1.6,1.1,0xe8ecf0,x,.8,zb+.9);B(1.5,.2,1.1,0x3a6a9a,x,1.7,zb+.9,{ns:true});const d=mesh(root,new THREE.CylinderGeometry(.5,.5,.1,18),0x1a2a3a,x,.85,zb+1.5,PI/2);const gl=mesh(root,new THREE.CylinderGeometry(.4,.4,.04,18),[0x4ac8ff,0xff8ae8,0xffe84a][i%3],x,.85,zb+1.54,PI/2);gl.material=new THREE.MeshBasicMaterial({color:[0x4ac8ff,0xff8ae8,0xffe84a][i%3]});dr.push([gl,i])}
    k.ticks.push(T=>dr.forEach(([g,i])=>{g.material.color.setHSL((.55+Math.sin(T*.6+i)*.1+(i%3)*.15)%1,.8,.55+Math.sin(T*3+i)*.1)}));
    /* 건조기 2단 (오른쪽) */
    for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=5.2+i*1.7;B(1.5,1.1,1.1,0xd0d4d8,x,.55+r*1.15,-5.2);mesh(root,new THREE.CylinderGeometry(.4,.4,.06,16),0x2a3a4a,x,.55+r*1.15,-4.62,PI/2)}
    /* 접이 테이블 + 빨래 바구니 + 의자 줄 */
    B(3.2,.1,1.2,0xf4f0e8,-3,.95,-4.4);for(const dx of[-1.4,1.4])B(.1,.9,1.1,0x8a8e96,-3+dx,.45,-4.4,{ns:true});B(.9,.5,.7,0xe86a2a,-3.5,1.28,-4.4);B(.5,.12,.4,0x4a8ae8,-2.4,1.06,-4.4,{ns:true});
    B(.14,.5,2.8,0xe86a2a,-9.8,.7,-2.2,{ns:true});B(1.3,.1,2.8,0xe86a2a,-9.2,.45,-2.2);B(.1,.45,2.8,0x6a6e76,-9.2,.22,-2.2,{ns:true});
    /* 자판기 + 네온 간판 */
    B(1.3,2.2,1,0xc82a3a,7.6,1.1,-2.8);glow(.9,1,.04,0xffe8a8,7.6,1.3,-2.3,root);
    label(root,3.8,.8,'24H  LAUNDRY','#ffe84a','#14181e',0,3.6,zb+.3,46);k.lamp(0,3.2,-3,0xe8f4ff,.7,14);
    k.npc(-1.2,-3.2,PI*.1,'idle',false,27,out(0xe8d0c0,0x2a3a5a,{skirt:false}));k.npc(3,-2.4,-PI*.3,'idle',true,33,out(0x5a6a8a,0x2a2a32));
    for(let i=0;i<4;i++)glow(2.2,.1,.4,i===1?0x3a4a5a:0xeaffff,-6+i*4,4,-2.5,root);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
