/* ===== 🌟 새 바탕 장면 5곳 (14차) — 편집국·빙하 시추·강 다리·음반 공장·실습실 =====
 * newsroom_floor 야간 편집국 · ice_core_camp 빙하 시추 캠프 · bridge_dusk 노을 강 다리 · vinyl_plant 음반 프레스 공장 · handson_lab 해외 연수 실습실
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL}=window.VILKIT;
  const PI=Math.PI;
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('novel room16 '+name,e)}};
  const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
  const run=(k,bg,f)=>{k.o.tick=T=>{if(bg!=null){scene.background.setHex(bg);scene.fog.color.setHex(bg)}if(f)f(T);for(const g of k.ticks)g(T)}};
  const out=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
  const mesh=(root,geo,color,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);root.add(m);return m};
  const cyl=(g,rt,rb,h,c,x,y,z)=>mesh(g,new THREE.CylinderGeometry(rt,rb,h,14),c,x,y,z);
  const label=(root,w,h,text,fg,bg,x,y,z,px)=>canvasPlane(w,h,w*100,h*100,(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=`bold ${px||50}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2)},root,x,y,z);

  /* ============ 📰 야간 편집국 ============ */
  W('newsroom_floor',()=>{
    const k=IN('newsroom_floor',26,14,5.4,0x2a3040,0x1c2230,0x0e121a,'concrete',{pos:[13,6,14.4],look:[0,2,-3.6]},{hemi:.6,sun:.12},0x080a10,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 방송 모니터 벽 */
    const heads=['속보','증시','날씨','사건','정치','국제'];
    for(let i=0;i<6;i++){const x=-6.5+i*2.6;B(2.3,1.6,.12,0x0a0a10,x,3.3,zb+.1);canvasPlane(2.1,1.4,210,140,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,['#1a4a8a','#2a2a5a','#1a6a8a'][i%3]);g.addColorStop(1,'#0a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e82a3a';c.fillRect(0,h-34,w,34);c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic'";c.fillText(heads[i],10,h-10);c.font="bold 40px 'Malgun Gothic'";c.fillText(heads[i],24,64)},root,x,3.3,zb+.18)}
    label(root,2.4,.5,'ON  AIR','#ffffff','#c82a2a',0,4.9,zb+.2,40);
    /* 양쪽 기자 책상 줄 (가운데는 비움) */
    for(const sx of[-1,1])for(let r=0;r<2;r++){const x=sx*(6+r*3.2),z=-4.6;B(2.4,.1,1.2,0x4a4e5a,x,.95,z);for(const dx of[-1,1])B(.1,.9,1.1,0x2a2e38,x+dx*1.1,.45,z,{ns:true});B(.8,.5,.06,0x0a0a10,x,1.4,z-.3);glow(.7,.4,.03,0x8ad8ff,x,1.4,z-.26,root);B(.4,.03,.3,0xf4f0e0,x+.8,1.02,z+.1,{ns:true});chair(root,x,z+1,0x3a3e4a,0x3a3e4a);k.npc(x,z+1,PI,'typing',(r+sx)%2===0,26+r*7,out([0x8a9ab8,0xc8a8b8][r],0x2a2a3a))}
    /* 코르크 사건판 + 편집장 */
    B(4,2.2,.1,0x8a6a42,-9.6,2.4,-2.2);for(let i=0;i<8;i++)B(.5,.4,.02,[0xf4f0e0,0xffe880,0xff9a9a][i%3],-11+(i%4)*.8,2.9-Math.floor(i/4)*.8+.0,-2.14,{ns:true});
    k.npc(-3.4,-1.8,PI*.4,'idle',true,50,out(0xe8e8f0,0x2a2a3a,{tie:0x7a1f2b}));
    /* 신문 더미 + 조명 */
    for(let i=0;i<3;i++)B(1.1,.3+i*.15,.8,0xe8e4d8,4.2+i*.2,.2+i*.05,-1.1);
    for(let i=0;i<4;i++)glow(2.4,.1,.4,i===2?0x3a4a5a:0xeaf4ff,-9+i*6,5,-3,root);k.lamp(0,4.6,-3,0xcfe0ff,.7,18);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ ❄️ 빙하 시추 캠프 ============ */
  W('ice_core_camp',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8ab4e0');g.addColorStop(1,'#f0f6fc');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.7);c.lineTo(w*.25,h*.5);c.lineTo(w*.5,h*.68);c.lineTo(w*.75,h*.45);c.lineTo(w,h*.65);c.lineTo(w,h);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(0,h*.45,w,6)};
    const k=OUT('ice_core_camp',0xf2f6fa,sky,{pos:[9.4,4.8,13.6],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:1.05,sun:.7},0xd8e8f6);const {B,M,root}=k;
    /* 시추탑: 철골 삼각 구조 + 윈치 */
    const rg=grp(root,5,0,-8);for(const [x,z] of[[-1,-1],[1,-1],[-1,1],[1,1]])box(.14,6,.14,0xd8442a,x*.9,3,z*.9,rg);for(let i=0;i<5;i++){box(2,.08,.08,0x8a8e96,0,.8+i*1.1,-.9,rg,{ns:true});box(2,.08,.08,0x8a8e96,0,.8+i*1.1,.9,rg,{ns:true})}box(2.2,.4,2.2,0x3a3e48,0,6.1,0,rg);box(.2,6,.2,0xc8ccd4,0,3,0,rg,{ns:true});box(2.6,.5,2.6,0x4a4e58,0,.25,0,rg);
    /* 얼음 코어 거치대 */
    B(5,.6,1.1,0x6a4a2a,-5.5,.3,-6);for(let i=0;i<7;i++)mesh(root,new THREE.CylinderGeometry(.12,.12,1.4,10),i%2?0xe8f4ff:0xc8e4f8,-7.2+i*.55,.75,-6,0,0,PI/2);
    /* 텐트 두 동 + 썰매 상자 */
    for(const [x,z,c] of[[-9.5,-3.4,0xe86a2a],[9.6,-2.4,0x2a6ac8]])M(new THREE.ConeGeometry(1.7,1.8,4),c,x,.9,z).rotation.y=PI/4;
    B(1.6,.8,.9,0x3a5a8a,-3.6,.4,-3.4);B(1.1,.7,.8,0xc83a2a,-3.2,1.15,-3.4);B(2.4,.1,1,0x6a4a2a,1.6,.1,-5.6);B(.9,.6,.8,0x2a2a32,1.2,.45,-5.6);
    /* 깃발 + 눈얼음 덩어리 */
    for(const x of[-5.4,4.6]){cyl(root,.04,.04,2.2,0x6a6e76,x,1.1,-1.4);B(.6,.4,.03,0xe82a2a,x+.32,2,-1.4,{ns:true})}
    for(let i=0;i<9;i++)M(new THREE.DodecahedronGeometry(.5+rnd(i)*.5,0),0xe4f0fa,-14+i*3.4,.4,-11.6+rnd(i+4)*2);
    k.npc(.4,-2,PI*.9,'idle',true,39,out(0xe8742a,0x2a3a5a,{jacket:0xe8742a,cap:0x2a3a5a}));k.npc(3.6,-2.8,-PI*.8,'idle',false,31,out(0x2a6ae8,0x2a3a5a,{jacket:0x2a6ae8,cap:0xf4f4f4}));
    const sn=[];for(let i=0;i<70;i++){const m=glow(.07,.07,.07,0xffffff,0,0,0,root);m.userData.fx=1;sn.push([m,i])}k.ticks.push(T=>sn.forEach(([m,i])=>{const q=(T*.1+rnd(i))%1;m.position.set(-12+rnd(i+5)*24+Math.sin(T+i)*.4,7-q*7,-10+rnd(i+9)*16)}));
    k.o.snapSit=0;run(k,0xd8e8f6);
  });

  /* ============ 🌉 노을 강 다리 ============ */
  W('bridge_dusk',()=>{
    const sky=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a2a6a');g.addColorStop(.55,'#e8745a');g.addColorStop(1,'#ffd890');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#2a1a3a';for(let i=0;i<16;i++){const bh=40+rnd(i)*110;c.fillRect(i*(w/16),h-bh,w/16-2,bh);c.fillStyle='#ffd878';for(let j=0;j<10;j++)if(rnd(i*7+j)>.6)c.fillRect(i*(w/16)+5+(j%3)*9,h-bh+8+Math.floor(j/3)*15,4,7);c.fillStyle='#2a1a3a'}};
    const k=OUT('bridge_dusk',0x5a5a66,sky,{pos:[9.4,4.6,13.4],look:[0,1.8,-5]},{x:0,y:0,z:2.4,yaw:PI},{hemi:.8,sun:.45},0xe8745a);const {B,M,root}=k;
    /* 강물 + 난간 + 주탑·케이블 */
    const wt=B(80,.06,26,0x2a4a7a,0,.03,-22,{ns:true});
    B(36,.08,.14,0xd8d8e0,0,1.2,-8.6,{ns:true});for(let i=0;i<19;i++)B(.08,1.2,.08,0xd8d8e0,-17+i*1.9,.6,-8.6,{ns:true});
    for(const x of[-12,12]){B(.8,9,.8,0xc8ccd4,x,4.5,-8.8);B(.6,.5,.6,0xc8ccd4,x,9.2,-8.8)}
    for(let i=0;i<9;i++){const x=-11+i*2.75,hh=1.4+Math.abs(x)*.28;B(.04,Math.max(hh,1),.04,0xd8d8e0,x,1.2+hh/2,-8.8,{ns:true})}
    /* 가로등 + 벤치 + 자전거 */
    for(const x of[-8,0,8]){B(.1,4,.1,0x2a2a32,x,2,-7.6,{ns:true});glow(.5,.3,.5,0xffe8a8,x,4.1,-7.6,root);k.lamp(x,3.9,-7.4,0xffd890,.5,8)}
    B(2.4,.2,.8,0x6a4a2a,-5,.5,-6.8);B(2.4,.6,.1,0x6a4a2a,-5,.9,-7.2,{ns:true});B(.1,.5,.7,0x2a2a32,-6,.25,-6.8,{ns:true});B(.1,.5,.7,0x2a2a32,-4,.25,-6.8,{ns:true});
    for(const dx of[0,.9]){mesh(root,new THREE.TorusGeometry(.35,.04,6,14),0x2a2a32,5.6+dx,.4,-6.6,0,PI/2,0)}B(.9,.05,.05,0xc82a2a,6.05,.7,-6.6,{ns:true});
    /* 노을 반사 띠 + 보행자 */
    const r=B(4,.04,18,0xffb070,0,.07,-18,{ns:true});r.material=new THREE.MeshBasicMaterial({color:0xffb070,transparent:true,opacity:.35,depthWrite:false});
    k.npc(-2.6,-3.4,PI*.15,'idle',false,34,out(0xe8c8d0,0x3a3a4a,{skirt:true}));k.npc(4.2,-4,-PI*.2,'idle',true,42,out(0x4a5a7a,0x2a2a32,{jacket:0x4a5a7a}));
    k.o.snapSit=0;run(k,0xe8745a);
  });

  /* ============ 💿 음반 프레스 공장 ============ */
  W('vinyl_plant',()=>{
    const k=IN('vinyl_plant',24,12,5,0x4a4a52,0x3a3a44,0x1a1a20,'concrete',{pos:[12,5.6,13.4],look:[0,1.8,-3.2]},{hemi:.8,sun:.2},0x0e0e14,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽: LP 재킷 칸막이 선반 */
    for(let r=0;r<3;r++){B(14,.1,.6,0x2a2a32,-1,1.2+r*1.2,zb+.5,{ns:true});for(let i=0;i<24;i++)B(.5,.9,.06,[0xe82a5a,0x2a8ae8,0xf4c82a,0xf4f0e0,0x4ac88a][(i+r)%5],-7.6+i*.6,1.7+r*1.2,zb+.55,{ns:true})}
    /* 프레스 기계 2대 (오른쪽) */
    for(const [x,z] of[[3.6,-5.6],[6.4,-5.6]]){const p=grp(root,x,0,z);box(1.8,1.2,1.4,0x7a7e86,0,.6,0,p);box(1.5,.5,1.1,0xd8742a,0,1.45,0,p);box(1.2,.3,.9,0x3a3a42,0,1.85,0,p);cyl(p,.1,.1,1,0x9a9ea6,-.7,1.3,.6);cyl(p,.1,.1,1,0x9a9ea6,.7,1.3,.6);glow(.3,.3,.04,0xff7a2a,.6,.8,.72,p)}
    k.lamp(5,2.4,-3.4,0xff9a4a,.8,9);
    /* 검은 디스크 더미 + 컨베이어 */
    B(7,.7,.9,0x2a2a32,-3,.35,-5.4);for(let i=0;i<7;i++)mesh(root,new THREE.CylinderGeometry(.34,.34,.05,18),0x0a0a0e,-5.8+i*.9,.74,-5.4);
    B(.12,.2,.9,0xc82a2a,-.3,.8,-5.4,{ns:true});
    /* 포장 작업대 + 금반 액자 */
    B(3,1,1.2,0x6a5a4a,-8,.5,-3);B(3.2,.08,1.4,0xc8b898,-8,1.04,-3,{ns:true});for(let i=0;i<4;i++)B(.7,.04,.7,[0xe82a5a,0x2a8ae8,0xf4c82a,0x4ac88a][i],-8.8+i*.55,1.1+i*.04,-3,{ns:true});
    for(let i=0;i<3;i++){B(1,1,.08,0x2a2a32,-4+i*1.5,3.8,zb+.1);cyl(root,.3,.3,.06,0xf4c82a,-4+i*1.5,3.8,zb+.18).rotation.x=PI/2}
    k.npc(5,-3.9,PI,'idle',true,44,out(0xd8742a,0x2a2a32,{jacket:0xd8742a,cap:0x2a2a32}));k.npc(-8,-4.2,0,'idle',false,30,out(0xe8e0d0,0x2a2a32));
    for(let i=0;i<4;i++)glow(2.4,.1,.4,0xfff4e0,-8+i*5.4,4.6,-2.5,root);k.lamp(0,4.2,-2.5,0xffe8c8,.8,16);
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🧪 해외 연수 실습실 ============ */
  W('handson_lab',()=>{
    const k=IN('handson_lab',26,13,5,0xdcdcd4,0xe4e4de,0x6a8a9a,'concrete',{pos:[13,6,13.6],look:[0,1.8,-3.4]},{hemi:.95,sun:.25},0x1c2024,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 큰 영상 화면 (실습 확대 화면) */
    B(9.4,3.6,.14,0x14161a,0,3,zb+.1);canvasPlane(9,3.2,900,320,(c,w,h)=>{c.fillStyle='#0a1a2a';c.fillRect(0,0,w,h);c.fillStyle='#e8f0f4';c.beginPath();c.ellipse(w*.5,h*.55,230,90,0,0,7);c.fill();c.fillStyle='#e8a8a8';c.fillRect(w*.3,h*.5,w*.4,34);c.fillStyle='#fff';for(let i=0;i<14;i++)c.fillRect(w*.3+i*(w*.4/14)+4,h*.44,16,46);c.fillStyle='#8ad8ff';c.font="bold 30px 'Malgun Gothic'";c.fillText('LIVE  CLOSE-UP',30,46)},root,0,3,zb+.2);
    /* 연수생 실습대 4곳 (양쪽 날개) */
    for(const sx of[-1,1])for(let r=0;r<2;r++){const x=sx*(6+r*3.4),z=-5.6;B(2.6,.1,1.2,0xf4f4f0,x,.95,z);for(const dx of[-1,1])B(.1,.9,1.1,0x8a8e96,x+dx*1.2,.45,z,{ns:true});
      const jaw=grp(root,x,1.02,z);box(.6,.18,.4,0xf4f0e8,0,.1,0,jaw);box(.5,.1,.3,0xe8a8a8,0,.22,0,jaw);cyl(root,.03,.03,.9,0x3a3a42,x+.9,1.5,z-.3);glow(.5,.1,.3,0xfffff0,x+.9,1.98,z-.1,root);
      chair(root,x,z+1,0x4a5a6a,0x4a5a6a);k.npc(x,z+1,PI,'sit',(r+sx)%2===0,27+r*5,out(0xf4f4f4,0x2a3a4a,{jacket:0xf4f4f4}))}
    /* 지도 강사 + 실습 도구 카트 */
    k.npc(-2,-4.8,PI*.1,'idle',true,52,out(0x2a6a8a,0x2a2a32,{jacket:0xf4f4f4}));
    B(1.6,.9,.9,0xc8ccd4,3.4,.45,-4.6);B(1.7,.06,1,0x8a8e96,3.4,.93,-4.6,{ns:true});for(let i=0;i<4;i++)B(.3,.12,.2,[0xe8e0d0,0x6a8a9a][i%2],2.9+i*.34,1.02,-4.6,{ns:true});
    /* 해외 학회 배너 */
    for(const x of[-11.6,11.6]){B(.1,3,1.4,0x2a5a8a,x,2.2,-2.2,{ns:true});}
    label(root,3.4,.5,'INTERNATIONAL  HANDS-ON','#ffffff','#2a5a8a',-8.4,3.9,zb+.3,28);
    for(let i=0;i<5;i++)glow(2.4,.1,.4,0xf4fcff,-10+i*5,4.7,-3,root);k.lamp(0,4.3,-3,0xeaf4ff,.9,18);
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
