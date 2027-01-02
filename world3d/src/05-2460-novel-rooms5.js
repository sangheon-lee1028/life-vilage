/* ===== 🌟 새 바탕 장면 5곳 (5차) — 회의실·회사·시상식·강연·법무 자리에 변화 =====
 * ryokan_room 다다미 료칸 객실 · gold_vault 금고실 · museum_gala 미술관 갈라 · planetarium_hall 천문관 강연장 · archive_stacks 심야 기록보관소
 * 사건 쪽 연결: src/js/74*.js 의 EVO/EVS('직업','사건 이름','바탕|분위기|소품|팻말') 의 바탕 이름만 바꾼다. */
(function(){
  const {IN,OUT,grp,CYL,wrap,rnd,out,mesh}=window.VILKIT;
  const PI=Math.PI;
  const W=wrap('novel room5');
  const sparkle=(k,list,per)=>{k.ticks.push(T=>list.forEach((m,i)=>{m.visible=Math.sin(T*(per||2.2)+i*1.9)>-.45}))};

  /* ============ 🍵 다다미 료칸 객실 ============ */
  W('ryokan_room',()=>{
    const k=IN('ryokan_room',20,12,4.6,0xc8c088,0xe8dcc0,0x5a3a22,'wood',{pos:[11,5.8,14.2],look:[0,1.5,-2.6]},{hemi:1,sun:.4},0xe8dcc0,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 다다미 줄무늬(아주 얇은 선) */
    for(let i=0;i<10;i++)B(.04,.005,12,0x8a8a50,-9+i*2,.012,0,{ns:true});for(let j=0;j<6;j++)B(20,.005,.04,0x8a8a50,0,.012,-5+j*2,{ns:true});
    /* 뒷벽: 장지문과 도코노마 */
    for(const x of[-6.5,-3.5,3.5,6.5]){B(2.8,3.3,.12,0xfaf2dc,x,1.8,zb+.1);for(let j=0;j<3;j++)B(.05,3.3,.14,0x5a3a22,x-1+j*1,1.8,zb+.12,{ns:true});for(let j=0;j<5;j++)B(2.8,.05,.14,0x5a3a22,x,.4+j*.75,zb+.12,{ns:true});glow(2.6,3.1,.03,0xffe6b0,x,1.8,zb+.0,root)}
    B(3.4,3.4,.5,0x3a2a1a,0,1.7,zb+.2);B(2.8,2.8,.1,0xe8d8b0,0,1.8,zb+.5);B(.8,2.2,.04,0xf4ecd8,-.6,2.1,zb+.56,{ns:true});B(.5,2,.02,0x2a2a2a,-.6,2.1,zb+.6,{ns:true});
    B(.5,.1,.5,0x6a4a2a,.7,.6,zb+.7);CYL(k,.1,.1,.3,0x4a8a9a,.7,.8,zb+.7);for(let i=0;i<4;i++)B(.03,.6+i*.15,.03,0x3a8a4a,.7+(i-1.5)*.08,1.2+i*.05,zb+.7,{ns:true});
    /* 오른쪽 창: 정원 (대나무 · 석등) */
    B(.12,3.2,8,0xfaf2dc,9.7,1.8,-.5);B(.1,3.2,7.6,0xcfe6a8,10.2,1.8,-.5,{ns:true});for(let i=0;i<8;i++)B(.12,3.2,.06,0x5a3a22,9.7,1.8,-4+i*1,{ns:true});
    for(let i=0;i<9;i++){const z=-3.6+i*.95;CYL(k,.1,.12,4,0x6a9a3a,10.8,2,z);B(.4,.04,.04,0x8aba4a,10.8,3.4,z,{ns:true})}
    B(.8,.9,.8,0x8a8a8a,10.4,.5,.6);B(1,.2,1,0x7a7a7a,10.4,1.05,.6,{ns:true});glow(.5,.4,.5,0xffd890,10.4,.7,.6,root);
    /* 낮은 상(차 탁자) */
    B(3.6,.12,1.6,0x4a2a16,-4,.42,-3);for(const dx of[-1.6,1.6])for(const dz of[-.6,.6])B(.12,.4,.12,0x3a2010,-4+dx,.2,-3+dz,{ns:true});
    for(let i=0;i<3;i++)CYL(k,.12,.1,.12,0xf4f0e8,-5+i*.9,.54,-3);CYL(k,.2,.16,.3,0x3a3a42,-3.2,.64,-3.2);
    /* 방석(두께 있게) */
    for(const [x,z] of[[-6.2,-3],[-4,-4.6],[-1.8,-3],[-4,-1.4]])B(.9,.12,.9,0x6a2a2a,x,.08,z,{ns:true});
    /* 등롱 · 병풍 */
    for(const x of[-8,8]){B(.7,.9,.7,0x3a2a1a,x,.45,2.8);glow(.5,.7,.5,0xffd890,x,1.05,2.8,root)}
    for(let i=0;i<3;i++)B(1.1,2.4,.08,[0xd8c8a0,0xc8b888,0xd8c8a0][i],7.2+i*1.05,1.2,-4.6-(i%2)*.15,{ns:true});
    k.lamp(0,3.8,-1,0xffe6b8,.8,14);
    /* 기모노 입은 사람 서 있기 */
    k.npc(-7.8,-.2,PI*.6,'idle',false,34,out(0xc84a6a,0xe8d8c0));k.npc(-2.4,-.3,PI*.9,'idle',true,52,out(0x4a5a8a,0x2a2a34));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 💰 금고실 ============ */
  W('gold_vault',()=>{
    const k=IN('gold_vault',20,12,5,0x4a4e56,0x62666e,0x3a3e46,'concrete',{pos:[10.4,5.8,14],look:[0,1.8,-2.8]},{hemi:.85,sun:.3},0x1a1c22,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 거대한 금고 문 */
    mesh(root,new THREE.CylinderGeometry(2.6,2.6,.7,32),0x9aa0aa,-3.4,2.7,zb+.55,PI/2,0,0);mesh(root,new THREE.CylinderGeometry(2.1,2.1,.8,32),0x7a808a,-3.4,2.7,zb+.6,PI/2,0,0);
    mesh(root,new THREE.TorusGeometry(2.7,.18,8,36),0x5a5e68,-3.4,2.7,zb+.9);
    for(let i=0;i<8;i++){const a=i*PI/4;mesh(root,new THREE.BoxGeometry(2.4,.22,.18),0xc8ccd4,-3.4,2.7,zb+1,0,0,a)}
    mesh(root,new THREE.CylinderGeometry(.55,.55,.3,16),0xd8b040,-3.4,2.7,zb+1.15,PI/2,0,0);
    for(let i=0;i<12;i++){const a=i*PI/6;mesh(root,new THREE.SphereGeometry(.1,6,5),0xd8dae0,-3.4+Math.cos(a)*2.4,2.7+Math.sin(a)*2.4,zb+.95)}
    B(.5,.5,.3,0x3a3e46,.2,2.7,zb+.4);glow(.3,.3,.05,0xff2a2a,.2,2.7,zb+.6,root);
    /* 대여금고 벽 */
    B(6,4,.5,0x3a3e46,6.4,2.2,zb+.2);for(let r=0;r<8;r++)for(let c=0;c<12;c++)B(.38,.34,.06,(r+c)%2?0x9aa0aa:0xb0b6c0,3.8+c*.46,.5+r*.46,zb+.5,{ns:true});
    /* 금괴 탁자와 금괴 더미 */
    B(5,.14,1.8,0x2a2a32,-7.4,.9,-.6);for(const dx of[-2.3,2.3])for(const dz of[-.7,.7])B(.12,.9,.12,0x2a2a32,-7.4+dx,.45,-.6+dz,{ns:true});
    const gl=[];for(let r=0;r<3;r++)for(let c=0;c<5-r;c++){B(.7,.3,.34,0xe8b830,-9.2+c*.78+r*.39,1.12+r*.3,-.6);gl.push(glow(.1,.1,.1,0xffffff,-9.2+c*.78+r*.39,1.34+r*.3,-.4,root))}sparkle(k,gl,1.3);
    /* 금 수레 */
    B(1.6,.1,1,0x2a2a32,5.6,.5,-.8);for(let r=0;r<2;r++)for(let c=0;c<3;c++)B(.46,.28,.3,0xe8b830,5.2+c*.5,.72+r*.28,-.8);for(const dx of[-.7,.7]){mesh(root,new THREE.CylinderGeometry(.2,.2,.1,10),0x2a2a2a,5.6+dx,.2,-1.2,PI/2,0,0);mesh(root,new THREE.CylinderGeometry(.2,.2,.1,10),0x2a2a2a,5.6+dx,.2,-.4,PI/2,0,0)}
    /* 레이저 보안선 (바닥 가까이, 가운데는 비움) */
    const ls=[];for(const sx of[-1,1])for(let i=0;i<5;i++)ls.push(glow(.03,.03,6,0xff2a2a,sx*(2.2+i*.2),.4+i*.5,-2.2,root));k.ticks.push(T=>ls.forEach((m,i)=>{m.visible=Math.sin(T*3+i)>-.7;m.material.opacity=.7}));
    /* 감시 카메라 */
    for(const x of[-8.6,8.6]){B(.3,.3,.5,0x2a2a32,x,4.4,-3.5);glow(.1,.1,.06,0xff2a2a,x,4.4,-3.2,root)}
    k.lamp(0,4.6,-2,0xcfe0ff,.9,16);k.lamp(-7.4,2.6,-.6,0xffd890,.6,8);
    k.npc(-9.8,1.2,PI*.8,'idle',true,42,GKSUIT(0x1a1a22));
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🖼️ 미술관 갈라 ============ */
  W('museum_gala',()=>{
    const k=IN('museum_gala',22,13,6.8,0xe8e0d0,0x7a2a3a,0xd8c8a0,'tile',{pos:[11.4,6.6,15],look:[0,2,-3]},{hemi:1,sun:.5},0xcfc4b0,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 뒷벽 대형 그림들 */
    const art=(x,y,w,h,seed)=>{B(w+.4,h+.4,.12,0xc8a030,x,y,zb+.1);canvasPlane(w,h,w*60,h*60,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,cw,ch);const hs=[['#2a4a8a','#e8a050'],['#8a2a4a','#f4d878'],['#2a6a5a','#e8e0a8'],['#4a3a6a','#f08a6a']][seed%4];g.addColorStop(0,hs[0]);g.addColorStop(1,hs[1]);c.fillStyle=g;c.fillRect(0,0,cw,ch);for(let i=0;i<14;i++){c.fillStyle=`hsla(${(seed*70+i*37)%360},60%,${40+i*3}%,.6)`;c.beginPath();c.arc(rnd(i+seed)*cw,rnd(i+seed*3)*ch,10+rnd(i+9)*cw*.14,0,PI*2);c.fill()}},root,x,y,zb+.18)};
    art(-7,3.2,3,2.4,0);art(-2.4,3.4,3.6,3,1);art(2.6,3.2,3,2.4,2);art(7.2,3.4,3.2,2.8,3);
    for(const x of[-7,-2.4,2.6,7.2])glow(2.6,.1,.1,0xfff0c0,x,5.1,zb+.3,root);
    /* 받침대 조각상 */
    const st=(x,z,c)=>{B(1,1.3,1,0xf4f0e8,x,.65,z);CYL(k,.28,.34,1,c,x,1.8,z);mesh(root,new THREE.SphereGeometry(.26,10,8),c,x,2.5,z)};
    st(-9,-2.6,0xe8e4dc);st(9,-2.6,0xd8c8a8);st(-5,-5,0xe8e4dc);st(5.4,-5,0xc8d8e0);
    /* 벨벳 로프 */
    for(const [x0,x1,z] of[[-8,-3,-1.6],[3,8,-1.6]]){const n=5;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;CYL(k,.06,.1,.9,0xd8b030,x,.45,z);mesh(root,new THREE.SphereGeometry(.1,6,5),0xd8b030,x,.95,z)}B(x1-x0,.07,.07,0x8a1a2a,(x0+x1)/2,.85,z,{ns:true})}
    /* 샹들리에 */
    for(const x of[-6,0,6]){B(.04,2,.04,0x3a3a42,x,5.8,-1.5,{ns:true});const cg=grp(root,x,4.6,-1.5);for(let i=0;i<8;i++){const a=i*PI/4;glow(.2,.3,.2,0xffe8a0,Math.cos(a)*.7,0,Math.sin(a)*.7,cg)}glow(.4,.4,.4,0xffe8a0,0,.2,0,cg);}
    k.lamp(0,4.4,-1.5,0xfff0d0,1,20);
    /* 손님들 */
    k.npc(-8,.4,PI*.8,'idle',true,50,GKSUIT(0x2a2a3a));k.npc(-7,.5,-PI*.8,'idle',false,46,out(0x8a2a5a,0x8a2a5a,{skirt:true}));k.npc(8,.4,PI*.9,'idle',true,38,GKSUIT(0x3a3a4a));k.npc(9,.5,-PI*.8,'idle',false,34,out(0x2a5a8a,0x2a5a8a,{skirt:true}));
    k.walk([[-5,5],[5,5],[5,5.6],[-5,5.6]],.5,0,true,29,GKSUIT(0x1a1a1a));
    /* 샴페인 탁자 */
    B(2.2,.1,1.2,0xf4f0e8,-10.2,.95,3.6);B(.5,.95,.5,0x6a6a72,-10.2,.47,3.6);for(let i=0;i<5;i++)B(.1,.3,.1,0xe8e0a0,-10.8+i*.3,1.15,3.6,{ns:true});
    k.o.snapSit=0;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 🌠 천문관 강연장 ============ */
  W('planetarium_hall',()=>{
    const k=IN('planetarium_hall',22,15,8,0x2a2a38,0x1a1a28,0x14141e,'carpet',{pos:[11.6,6.6,16],look:[0,2.2,-3]},{hemi:.8,sun:.15},0x0a0a16,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    /* 별 돔 */
    {const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#04061a');gr.addColorStop(1,'#1a1a4a');g.fillStyle=gr;g.fillRect(0,0,1024,512);for(let i=0;i<500;i++){g.fillStyle=`rgba(255,255,${200+rnd(i)*55|0},${.4+rnd(i+5)*.6})`;const s=.6+rnd(i+9)*2;g.fillRect(rnd(i+1)*1024,rnd(i+2)*512,s,s)}g.fillStyle='rgba(180,150,255,.18)';g.beginPath();g.ellipse(500,250,400,40,.35,0,PI*2);g.fill();
      const t=new THREE.CanvasTexture(c);const dome=new THREE.Mesh(new THREE.SphereGeometry(13,32,14,0,PI*2,0,PI/2),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide}));dome.position.set(0,3.2,-.5);root.add(dome);k.ticks.push(T=>{dome.rotation.y=T*.01})}
    /* 별자리 선 */
    const cl=[[ -6,6.4,-6],[-4.4,7.2,-6.4],[-3,6.2,-6.6],[-2.2,7.4,-7],[-.8,6.6,-7.4]];for(let i=0;i<cl.length-1;i++){const [a,b]=[cl[i],cl[i+1]];const dx=b[0]-a[0],dy=b[1]-a[1];const m=glow(Math.hypot(dx,dy),.04,.04,0x9ad0ff,(a[0]+b[0])/2,(a[1]+b[1])/2,a[2],root);m.rotation.z=Math.atan2(dy,dx)}for(const p of cl)glow(.2,.2,.2,0xffffff,p[0],p[1],p[2],root);
    /* 가운데 별 투영기 */
    B(1.6,.5,1.6,0x2a2a32,6.4,.25,-4.4);CYL(k,.3,.4,1.2,0x4a4a56,6.4,1.1,-4.4);mesh(root,new THREE.SphereGeometry(.5,12,10),0x8a8a96,6.4,2,-4.4);mesh(root,new THREE.SphereGeometry(.5,12,10),0x8a8a96,6.4,2.9,-4.4);B(.14,.7,.14,0x4a4a56,6.4,2.45,-4.4,{ns:true});for(let i=0;i<6;i++)glow(.1,.1,.1,0xffe8a0,6.4+Math.cos(i)*.45,2+(i%2)*.9,-4.4+Math.sin(i)*.45,root);
    /* 연단 + 화면 */
    B(2.2,.12,1.2,0x2a2a38,-6,.95,-4);B(2,.94,1,0x3a3a4a,-6,.47,-4);B(1.6,.6,.05,0x0a0a14,-6,1.4,-4.4);glow(1.4,.5,.03,0x7bdcff,-6,1.4,-4.36,root);
    {const g=grp(root,-9.6,3.2,-5);const s=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,14),new THREE.MeshLambertMaterial({color:0x3a7ac8}));g.add(s);for(let i=0;i<7;i++){const c2=new THREE.Mesh(new THREE.SphereGeometry(.4+rnd(i)*.3,8,6),new THREE.MeshLambertMaterial({color:0x4aa05a}));const a=i*1.1,b=rnd(i)*2-1;c2.position.set(Math.cos(a)*1.2*Math.cos(b),Math.sin(b)*1.2,Math.sin(a)*1.2*Math.cos(b));g.add(c2)}k.ticks.push(T=>{g.rotation.y=T*.3})}
    /* 둥근 객석 (양옆, 가운데 비움) */
    for(const sx of[-1,1])for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=sx*(7.4+r*1.3),z=-1-c*1.2;chair(root,x,z,0x3a3a5a,0x3a3a5a)}
    k.npc(-7.4,-1,PI,'sit',false,28,out(0xc8a0d8,0x2a2a38));k.npc(8.7,-2.2,PI,'sit',true,33,out(0x6a8ab0,0x2a2a38));k.npc(7.4,-3.4,PI,'sit',true,19,out(0xe8a05a,0x2a2a38));
    /* 바닥 둘레 조명 */
    const fl=[];for(let i=0;i<26;i++){const a=i/26*PI*2;fl.push(glow(.3,.04,.3,0x6a8aff,Math.cos(a)*10,.05,Math.sin(a)*6.5-3,root))}sparkle(k,fl,.7);
    /* 극지 포럼: 가운데 빙하 그래프 화면 + 빙산과 펭귄 */
    B(6.4,3.4,.16,0x14161e,0,2.6,-7.2);canvasPlane(6,3,600,300,(c,w,h)=>{c.fillStyle='#08203a';c.fillRect(0,0,w,h);c.fillStyle='#e8f6ff';c.font="bold 30px 'Malgun Gothic'";c.fillText('북극 바다 얼음 40년',28,46);const v=[200,186,190,160,152,120,108,70];v.forEach((n,i)=>{c.fillStyle=i>5?'#ff8a6a':'#8ad8ff';c.fillRect(36+i*68,270-n,44,n)})},root,0,2.6,-7.1);
    label(root,6,.6,'극지 기후 국제 포럼','#ffffff','#2a5a8a',0,4.8,-7.1,34);
    for(const sx of[-1,1]){const x=sx*4.6,z=-6.2;mesh(root,new THREE.ConeGeometry(1.3,2.2,5),0xdff2ff,x,1.1,z);mesh(root,new THREE.ConeGeometry(.8,1.4,5),0xbfe4ff,x+sx*1.1,.7,z+.5);
      for(let i=0;i<2;i++){const px=x-sx*(.4+i*.7),pz=z+1.6+i*.3;const b=mesh(root,new THREE.SphereGeometry(.24,10,8),0x1a1e2a,px,.36,pz);b.scale.y=1.5;const t=mesh(root,new THREE.SphereGeometry(.17,10,8),0xf4f8ff,px,.32,pz+.12);t.scale.y=1.5;mesh(root,new THREE.SphereGeometry(.16,10,8),0x1a1e2a,px,.8,pz);mesh(root,new THREE.ConeGeometry(.06,.16,6),0xffa03a,px,.78,pz+.18,Math.PI/2,0,0)}}
    for(const y of[3.22,-3.22])mesh(root,new THREE.SphereGeometry(.75,14,10),0xf4fbff,-9.6,3.2+y*.31,-5).scale.y=.6;
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });

  /* ============ 📚 심야 기록보관소 ============ */
  W('archive_stacks',()=>{
    const k=IN('archive_stacks',22,14,6.2,0x4a3a2a,0x3a2a1c,0x2a1c10,'wood',{pos:[11.4,6.2,15],look:[0,2,-3.4]},{hemi:.7,sun:.25},0x1a120a,{x:0,y:0,z:2.4,yaw:PI});const {B,M,root,D:D0}=k;
    const zb=-D0/2+.3;
    /* 높은 서가: 뒤쪽과 양옆 줄 */
    const sh=(x,z,ry)=>{const g=grp(root,x,0,z);g.rotation.y=ry||0;const b=Bx(g);b(3.4,4.4,.7,0x3a2616,0,2.2,0);for(let r=0;r<6;r++){b(3.2,.06,.74,0x5a3a22,0,.5+r*.7,0,{ns:true});for(let i=0;i<10;i++)b(.22,.55,.5,[0x8a3a2a,0x3a5a7a,0x6a5a2a,0x4a6a4a,0x7a4a6a][(i+r)%5],-1.4+i*.31,.8+r*.7,.12,{ns:true})}return g};
    for(let i=0;i<5;i++)sh(-8+i*4,zb+.9,0);
    for(const sx of[-1,1])for(let i=0;i<3;i++)sh(sx*9.8,-3.8+i*3.8,PI/2*sx*-1);
    /* 굴러가는 사다리 */
    B(.08,3.6,.08,0x8a6a3a,-4,1.8,zb+1.5,{ns:true});B(.08,3.6,.08,0x8a6a3a,-3.4,1.8,zb+1.5,{ns:true});for(let i=0;i<7;i++)B(.7,.05,.08,0x8a6a3a,-3.7,.4+i*.5,zb+1.5,{ns:true});
    /* 달빛 창 */
    B(2.6,3.4,.12,0x1a1a22,4,3.8,zb+.2);glow(2.2,3,.04,0x9ab8e8,4,3.8,zb+.3,root);B(.08,3,.06,0x1a1a22,4,3.8,zb+.34,{ns:true});B(2.2,.08,.06,0x1a1a22,4,3.8,zb+.34,{ns:true});
    mesh(root,new THREE.ConeGeometry(2.4,7,4,1,true),0xcfe0ff,4,2.8,zb+3.2,0,PI/4,0).material=new THREE.MeshBasicMaterial({color:0xcfe0ff,transparent:true,opacity:.07,side:THREE.DoubleSide});
    /* 열람대 (양쪽, 가운데는 비움) + 뱅커스 램프 */
    for(const x of[-7,7]){B(4.2,.1,1.4,0x5a3a22,x,.92,-2.4);for(const dx of[-1.9,1.9])for(const dz of[-.55,.55])B(.1,.92,.1,0x3a2616,x+dx,.46,-2.4+dz,{ns:true});B(.34,.3,.22,0x2a7a4a,x-.8,1.1,-2.4,{ns:true});glow(.3,.04,.2,0xffe8a0,x-.8,1.28,-2.4,root);k.lamp(x-.8,1.5,-2.4,0xffe0a0,.5,5);for(let i=0;i<4;i++)B(.5,.08+i*.03,.36,[0xd8c8a0,0xc8b890,0xe0d4b0][i%3],x+.6+(i%2)*.15,1+i*.06,-2.3,{ns:true})}
    chair(root,-7,-1.2,0x3a2a1a,0x3a2a1a);k.npc(-7,-1.2,PI,'sit',true,58,out(0xd8d0b8,0x3a3a42));
    /* 서류 상자 카트 */
    B(1.6,.1,.9,0x4a3a2a,2,.5,.6);for(let i=0;i<4;i++)B(.5,.4,.7,[0xd8c8a0,0xc8b888][i%2],1.5+i*.35,.75,.6);for(const dx of[-.6,.6]){mesh(root,new THREE.CylinderGeometry(.16,.16,.08,10),0x1a1a1a,2+dx,.16,.3,PI/2,0,0);mesh(root,new THREE.CylinderGeometry(.16,.16,.08,10),0x1a1a1a,2+dx,.16,.9,PI/2,0,0)}
    /* 먼지와 램프 */
    const dust=[];for(let i=0;i<36;i++)dust.push(glow(.04,.04,.04,0xe8f0ff,1.6+rnd(i)*4,.5+rnd(i+3)*5,-8+rnd(i+7)*5,root));k.ticks.push(T=>dust.forEach((m,i)=>{m.position.y+=Math.sin(T*.5+i)*.003;m.visible=Math.sin(T*1.1+i*2)>-.5}));
    k.lamp(0,5.2,-2,0xffd890,.8,16);k.walk([[-2,.4],[3,.4]],.35,0,false,40,out(0x3a3a4a,0x2a2a34));
    k.o.snapSit=1;k.o.tick=T=>{for(const g of k.ticks)g(T)};
  });
})();
