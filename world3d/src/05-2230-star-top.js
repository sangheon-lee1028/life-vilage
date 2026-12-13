/* ===== ✨ 스타·공연 직업 새 장면 9개 =====
 * 미스코리아 ms_profile_shoot(1) ms_global_parade(4-5 · 웅장) ms_crown_pass(5 · 웅장)
 * 아이돌 idol_dorm(1) idol_rooftop(1) idol_no1_trophy(3) idol_airport(4 · 웅장)
 * 배우 actor_extras_tent(1) actor_cannes_stairs(4-5 · 웅장)
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('star-top scene '+name,e)}};
  const OPEN=(k,stops,keepGround)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(!keepGround&&k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  /* 움직이는 사람 (skirt 를 주면 드레스 치마) */
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);const sk=o.skin||0xeab88f;
    bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,sk,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);if(o.longHair)bx(g,.44,.7,.12,o.hair||0x2b1d14,0,1.4,-.2);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const r={g,aL:pv(-.34,1.32,.15,.6,top),aR:pv(.34,1.32,.15,.6,top),lL:pv(-.13,.74,.2,.74,bottom),lR:pv(.13,.74,.2,.74,bottom)};
    if(o.skirt){const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.75,.9,10),new THREE.MeshLambertMaterial({color:o.skirt}));c.position.y=.55;g.add(c)}
    if(o.scale)g.scale.setScalar(o.scale);return r};
  const FW=(k,x,y,z,col,per,ph,R)=>{const N=50,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  /* 관객석: 계단 + 사람 모양 관객. dz=+1 이면 뒤로 갈수록 +z */
  const STAND=(k,cx,cz,len,rows,dz,pal,yaw,rise,anim)=>{const l=[],cols=Math.floor(len/1.1);for(let r=0;r<rows;r++){const y=r*(rise||0),z=cz+dz*r*1.1;if(rise)k.B(len,y+.12,1.1,0x3a3a46,cx,(y+.12)/2,z,{ns:true});for(let c=0;c<cols;c++)l.push({x:cx-len/2+(c+.5)*1.1,y,z,yaw:yaw||0,top:pal[(c*5+r*3+((c*r)%4))%pal.length],bottom:[0x2a2a38,0x3a4256,0x4a4a56][(c+r)%3],ph:c*.7+r*1.3})}return PEOPLE(k,l,{anim:anim||'cheer'})};
  const PINK=[0xff6aa8,0xf4f4f6,0xc86aff,0x6ac8ff,0xffd23f,0xff4a6a];
  /* 형광 응원봉 (인스턴스) */
  const STICKS=(k,x0,x1,z0,rows,dz,y0,rise,cols)=>{const nc=Math.floor((x1-x0)/1.1),N=nc*rows,im=new THREE.InstancedMesh(new THREE.BoxGeometry(.08,.5,.08),new THREE.MeshBasicMaterial({color:0xffffff}),N);im.frustumCulled=false;const col=new THREE.Color(),d=new THREE.Object3D(),L=[];let i=0;for(let r=0;r<rows;r++)for(let c=0;c<nc;c++){col.setHex(cols[(c+r)%cols.length]);im.setColorAt(i,col);L.push([x0+(c+.5)*1.1,y0+r*rise+2.1,z0+dz*r*1.1,c*.7+r]);i++}k.root.add(im);
    k.ticks.push(T=>{L.forEach((q,j)=>{d.position.set(q[0]+Math.sin(T*3+q[3])*.25,q[1]+Math.abs(Math.sin(T*3+q[3]))*.2,q[2]);d.rotation.z=Math.sin(T*3+q[3])*.5;d.updateMatrix();im.setMatrixAt(j,d.matrix)});im.instanceMatrix.needsUpdate=true})};
  const SPOTS=(k,pts,y,len)=>pts.map(([x,z,c])=>{const b=GBEAM(k,x,y,z,c||0xfff0c8,len||y,2.2);b.material.opacity=.16;return b});

  /* ================================================================ 👑 미스코리아 ================================================================ */
  /* ---- 프로필 사진 촬영 · 지역 예선 접수 (1) ---- */
  W('ms_profile_shoot',()=>{const k=init(GK('ms_profile_shoot',32,24,9,0xe8e0d8,0xf4ece4,0xd8c8b8,'wood',{pos:[9,6,16],look:[0,2,-3]},{hemi:.9,sun:.5},0xf4ece4,{x:6,y:0,z:6,yaw:PI*1.2}));const zb=k.zb;
    k.B(8,7,.3,0xf8f8fa,0,3.5,zb+1);k.B(8,.04,6,0xf8f8fa,0,.04,zb+3.4,{ns:true});
    for(const x of[-5,5]){k.B(.1,4,.1,0x2a2a32,x,2,zb+5.5,{ns:true});k.B(1.8,1.8,.5,0x2a2a32,x,4.3,zb+5.5,{ns:true});G(k,1.5,1.5,.1,0xfffbf0,x,4.3,zb+5.2)}
    const model=MAN(k,0xe8c8d8,0xe8c8d8,{skirt:0xc8286a,longHair:true,hair:0x2b1d14});model.g.position.set(0,0,zb+4);
    bx(model.g,.18,.9,.34,0xffd23f,0,1.05,.04).rotation.z=.7;
    addNpc(k.o,-1,6.5,PI,{pose:'idle',age:40,male:true,outfit:GKOUT(0x2a2a32,0x2a2a32,{})});k.B(.1,1.6,.1,0x2a2a32,-1,.8,5.6,{ns:true});k.B(.5,.4,.5,0x14141a,-1,1.8,5.6,{ns:true});
    k.npc(3.6,3,-PI*.6,'wave',false,26,GKOUT(0xf4f4f6,0x2a2a32,{}));k.B(1.4,1.8,.06,0xf4f4f6,3.2,1.2,3.4,{ns:true});
    k.B(9,1,1.6,0xf4e8e0,-9,.5,-6);k.B(9.2,.12,1.8,0xc8286a,-9,1.06,-6,{ns:true});k.sign('미스코리아 지역 예선 접수',-9,5,zb+.25,10,1.2,'#fff','#c8286a',34);
    for(let i=0;i<2;i++)addNpc(k.o,-11+i*4,-4.6,0,{pose:'typing',age:30+i,male:false,outfit:GKOUT(0xf4f4f6,0x2a2a38,{jacket:0xc8286a})});
    const col=[0xe8c8d8,0xd8e8f4,0xf4e8c8,0xe8d8f4];for(let i=0;i<4;i++){k.B(.5,.5,.5,0x8a6a5a,9,.25,-6+i*1.6,{ns:true});addNpc(k.o,10.2,-6+i*1.6,-PI/2,{job:'미스코리아',tint:true,pose:'sit',age:20+i,male:false,outfit:GKOUT(col[i],0xf4f4f6,{skirt:true})});canvasPlane(.5,.3,50,30,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c8286a';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText(String(7+i*3),w/2,24)},k.root,10.15,1.2,-6+i*1.6,-PI/2)}
    k.plant(-14,8,1.4);k.plant(14,8,1.4);const flash=G(k,6,6,.1,0xffffff,0,3,zb+1.5);flash.visible=false;
    k.ticks.push(T=>{const q=(T%3)/3;model.aL.rotation.z=.15;model.aR.rotation.z=-.15-Math.max(0,Math.sin(T*.8))*.1;model.g.rotation.y=Math.sin(T*.8)*.25;flash.visible=q>.5&&q<.54});GFIN(k)});

  /* ---- 👑 글로벌 대회 · 국가 의상 퍼레이드 (4-5 웅장) ---- */
  W('ms_global_parade',()=>{const k=init(GK('ms_global_parade',110,80,40,0x2a1a3a,0x1a1030,0x0a0814,'wood',{pos:[18,10,38],look:[0,4,-12]},{hemi:.6,sun:.3},0x120a24,{x:0,y:0,z:22,yaw:PI}));
    k.B(60,.8,22,0x3a2a52,0,.4,-18);k.B(8,.9,34,0xf4eef8,0,.45,2);G(k,8,.06,34,0xff9ad0,0,.93,2);for(let i=0;i<20;i++){G(k,.2,.1,.2,0xffd8f0,-4.2,.95,-14+i*1.7);G(k,.2,.1,.2,0xffd8f0,4.2,.95,-14+i*1.7)}
    const led=canvasPlane(56,18,560,180,()=>{},k.root,0,15,-29.4,0);const lc=led.material.map.image.getContext('2d');const dr=T=>{const g=lc.createLinearGradient(0,0,560,180);g.addColorStop(0,'#3a0a5a');g.addColorStop(.5+Math.sin(T)*.3,'#c8286a');g.addColorStop(1,'#1a2a6a');lc.fillStyle=g;lc.fillRect(0,0,560,180);lc.fillStyle='#ffe8a0';lc.font='bold 62px sans-serif';lc.textAlign='center';lc.fillText('GLOBAL BEAUTY',280,86);lc.font='bold 30px sans-serif';lc.fillStyle='#fff';lc.fillText('세계 대회 · 국가 의상 퍼레이드',280,132);led.material.map.needsUpdate=true};dr(0);
    const FC=[['#c8283a','#fff'],['#2a4a9a','#fff'],['#2a8a4a','#ffd23f'],['#f4d23a','#2a4a9a'],['#fff','#c8283a'],['#14141a','#ffd23f'],['#8a2a8a','#fff'],['#2a8aca','#fff']];
    for(let i=0;i<16;i++){const x=-26+i*3.5,c=FC[i%8];k.B(.08,4,.08,0xd8d8e0,x,2.8,-26,{ns:true});canvasPlane(2.2,1.4,88,56,(cx,w,h)=>{cx.fillStyle=c[0];cx.fillRect(0,0,w,h);cx.fillStyle=c[1];cx.fillRect(0,h*.38,w,h*.24);cx.beginPath();cx.arc(w*.3,h*.5,h*.22,0,7);cx.fill()},k.root,x+1.1,4.4,-26)}
    const pal=[0xc8286a,0x2a6ae8,0xf4d23a,0x2aa86a,0xe8803a,0x8a2ac8,0xf4f4f6,0xe8403a,0x2ac8c8,0xffa0c8,0x6a4a2a,0xc8a82a];const wk=[];
    for(let i=0;i<12;i++){const m=MAN(k,pal[i],pal[(i+3)%12],{skirt:pal[i],longHair:true,hair:[0x2b1d14,0x6a3d1e,0xd8c070,0x151517][i%4]});bx(m.g,.9,.08,.5,0xffd23f,0,1.5,.2).rotation.z=.2;wk.push(m)}
    k.B(24,1,2.4,0x2a1a3a,0,.5,16);for(let i=0;i<7;i++)addNpc(k.o,-9+i*3,17.5,PI,{pose:'sit',age:40+i*3,male:i%2===0,outfit:GKOUT(0x14141a,0x14141a,{jacket:0x14141a})});
    STAND(k,-22,24,26,6,1,PINK,PI,.9);STAND(k,22,24,26,6,1,PINK,PI,.9);STICKS(k,-35,-9,24,6,1.1,0,.9,[0xff6aa8,0xc86aff,0x6ac8ff,0xffd23f]);STICKS(k,9,35,24,6,1.1,0,.9,[0xff6aa8,0xc86aff,0x6ac8ff,0xffd23f]);
    const sp=SPOTS(k,[[-20,-14,0xff9ad0],[20,-14,0x9ac8ff],[-8,-16,0xffe8a0],[8,-16,0xc89aff],[0,-10,0xffffff]],30,30);
    GCONF(k,{x:0,y:0,z:-4,w:60,h:34,d:50,n:360,pal:[0xff6aa8,0xffd23f,0xffffff,0xc86aff]});for(let i=0;i<4;i++)FW(k,-30+i*20,26,-26,[0xff6aa8,0xffd23f,0xc86aff,0x6ac8ff][i],3.2,i*.7,8);
    k.ticks.push(T=>{wk.forEach((m,i)=>{const t=((T*.06+i/12)%1);m.g.position.set(0,.9,-14+t*34);const s=Math.sin(T*3+i);m.lL.rotation.x=s*.4;m.lR.rotation.x=-s*.4;m.aL.rotation.z=.2;m.aR.rotation.z=-.2;m.g.visible=t<.97});sp.forEach((b,i)=>{b.rotation.z=Math.sin(T*1.1+i*1.4)*.6;b.rotation.x=Math.cos(T*.9+i)*.3});if(Math.floor(T*4)!==k._l){k._l=Math.floor(T*4);dr(T)}});GFIN(k)});

  /* ---- 👑 왕관 전달식 (5 웅장) ---- */
  W('ms_crown_pass',()=>{const k=init(GK('ms_crown_pass',90,70,36,0xf4eee8,0x1a1228,0x0a0814,'wood',{pos:[14,10,32],look:[0,5,-8]},{hemi:.6,sun:.3},0x120a20,{x:0,y:0,z:18,yaw:PI}));
    for(let i=0;i<8;i++){k.B(30-i*1.4,.5,3,0xf4eee8,0,.25+i*.5,-4-i*3,{ns:true});k.B(6,.52,3,0xc8283a,0,.26+i*.5,-4-i*3,{ns:true})}
    for(let i=0;i<22;i++){const a=i/21*PI;SPH(k,.55,[0xff6a8a,0xf4f4f6,0xff9ac0][i%3],Math.cos(a)*9,Math.sin(a)*9+3,-30,0x401020,1)}
    const crown=new THREE.Group();crown.position.set(0,8.8,-27.5);k.root.add(crown);bx(crown,5,1,5,0xffd23f,0,0,0);for(let i=0;i<8;i++){const a=i/8*PI*2;const c=new THREE.Mesh(new THREE.ConeGeometry(.55,1.8,4),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a4a00}));c.position.set(Math.cos(a)*2.1,1.3,Math.sin(a)*2.1);crown.add(c);const j=SPH(k,.22,[0xff4a6a,0x4ac8ff][i%2],0,0,0,0x303030);j.position.set(Math.cos(a)*2.1,2.3,Math.sin(a)*2.1);crown.add(j)}
    const old=MAN(k,0xf4e8c8,0xf4e8c8,{skirt:0xc89a2a,longHair:true,hair:0x2b1d14});old.g.position.set(-1.1,4.5,-18);old.g.rotation.y=PI*.15;old.aL.rotation.z=2.6;
    const nw=MAN(k,0xf4f4f6,0xf4f4f6,{skirt:0xc8286a,longHair:true,hair:0x151517});nw.g.position.set(1.1,4.5,-18);nw.g.rotation.y=-PI*.15;bx(nw.g,.18,.9,.34,0xffd23f,0,1.05,.04).rotation.z=.7;
    const smallC=new THREE.Group();smallC.position.set(-.3,6.7,-17);k.root.add(smallC);bx(smallC,.6,.14,.6,0xffd23f,0,0,0);for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.08,.3,4),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x6a4a00}));c.position.set(-.24+i*.12,.2,0);smallC.add(c)}
    const gown=[0xc8286a,0x2a6ae8,0xf4d23a,0x2aa86a,0x8a2ac8,0xe8403a];for(let i=0;i<14;i++){const s=i%2?1:-1,r=Math.floor(i/2);const m=MAN(k,gown[i%6],gown[i%6],{skirt:gown[i%6],longHair:true,hair:[0x2b1d14,0x6a3d1e,0x151517][i%3]});m.g.position.set(s*5.5,.9+r*.9,-6-r*4);m.g.rotation.y=-s*PI*.35;m.aL.rotation.z=.2;m.aR.rotation.z=-.2;if(i%3===0)m.aR.rotation.z=-2.4}
    STAND(k,0,10,60,6,1,PINK,PI,.8);STICKS(k,-30,30,10,6,1.1,0,.8,[0xff6aa8,0xffd23f,0xc86aff]);k.sign('왕관 전달식  ·  새로운 여왕의 탄생',0,22,-31,26,2,'#ffe8a0','#1a1228',46);
    SPOTS(k,[[-18,-10,0xffe8a0],[18,-10,0xff9ad0],[0,-4,0xffffff],[-8,-20,0xc89aff],[8,-20,0xffd23f]],30,30);GCONF(k,{x:0,y:0,z:-14,w:50,h:30,d:36,n:420,pal:[0xff6a8a,0xffe0f0,0xffd23f,0xffffff]});for(let i=0;i<5;i++)FW(k,-32+i*16,28,-32,[0xff6aa8,0xffd23f,0xffffff][i%3],3.4,i*.6,9);
    const fl=[];for(let i=0;i<60;i++)fl.push(G(k,.12,.12,.04,0xffffff,-30+(i*13)%60,2+(i%7)*1.2,12));
    k.ticks.push(T=>{crown.rotation.y=T*.7;crown.position.y=8.8+Math.sin(T*1.4)*.2;const t=(T%6)/6;smallC.position.y=t<.5?6.7+t*.4:6.9+(t-.5)*.4;smallC.position.x=t<.5?-.3+t*1.2:.3;old.aL.rotation.z=2.6-Math.sin(Math.min(1,t*2)*PI)*.4;fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*2.3)>.88)});GFIN(k)});

  /* ================================================================ 🎤 아이돌 ================================================================ */
  /* ---- 연습생 합숙소 (1) ---- */
  W('idol_dorm',()=>{const k=init(GK('idol_dorm',22,16,6.5,0xc8b898,0xe8e0e8,0xb8a898,'wood',{pos:[7,5,12],look:[0,1.5,-1]},{hemi:.7,sun:.35},0xe8e0e8,{x:0,y:0,z:5,yaw:PI}));const zb=k.zb;
    for(let i=0;i<3;i++){const x=-7+i*3.2;for(const [dx,dz] of[[-1,-2],[1,-2],[-1,2],[1,2]])k.B(.14,3.2,.14,0x8a6a4a,x+dx*.5,1.6,-3+dz*.9,{ns:true});k.B(1.3,.3,4,[0x8a9ad8,0xd89a8a,0x9ad89a][i],x,.9,-3,{ns:true});k.B(1.3,.3,4,[0xd8c88a,0x9ac8d8,0xd89ac8][i],x,2.1,-3,{ns:true});k.B(.9,.2,.7,0xf4f0e8,x,2.35,-4.5,{ns:true})}
    addNpc(k.o,-7,-3,0,{pose:'sleep',y:1.2,age:17,male:false,outfit:GKOUT(0xe8e0f4,0xe8e0f4,{})});
    k.B(9,4,.1,0xcfe8f8,5,2.2,zb+.2,{ns:true});k.B(9.3,.2,.2,0x3a3a46,5,.2,zb+.3,{ns:true});k.sign('D-3  월말 평가',-1,5,zb+.25,6,.9,'#ff4a6a','#fff',34);canvasPlane(3,4,60,80,(c,w,h)=>{c.fillStyle='#2a1a4a';c.fillRect(0,0,w,h);c.fillStyle='#ff9ad0';c.font='bold 18px sans-serif';c.textAlign='center';c.fillText('DEBUT',w/2,34);c.fillText('DREAM',w/2,58)},k.root,-10.9,3,-3,PI/2);
    k.desk(7,-1,3,1.2,0x7a5a3a,0x6ad0ff);k.B(.7,.5,.5,0xb04a3a,8,1.2,-1,{ns:true});k.B(.4,.3,.3,0xf4f0e8,8.8,.95,-.5,{ns:true});canvasPlane(1.6,1,80,50,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font='bold 13px sans-serif';c.fillText('체중·보컬 체크',6,16);for(let i=0;i<5;i++){c.fillRect(6,24+i*5,60-i*8,2)}},k.root,10.9,3,3,-PI/2);
    k.npc(5,2,PI,'study',false,18,GKOUT(0xff9ad0,0x3a3a56,{}));addNpc(k.o,-2,3,PI*.8,{pose:'cheers',age:17,male:false,outfit:GKOUT(0x9ad8ff,0x3a3a56,{})});k.npc(0,0,PI*.3,'idle',false,19,GKOUT(0xf4f4f6,0x2a2a38,{}));
    for(let i=0;i<8;i++)k.B(.6,.5,.4,[0xe8803a,0xe8e8f0,0xc8283a,0x3a9ac8][i%4],-9+(i%4)*.7,.3,5+(i>>2)*.6,{ns:true});k.lamp(0,5.6,0,0xfff4d8,.9,16);G(k,.6,.6,.1,0xffffff,9,5,zb+.2);
    const z=[];for(let i=0;i<3;i++)z.push(k.sign('Z',-6.4,4.4,-4.5,.5,.5,'#8aa0ff','#e8e0e8',30,PI));k.ticks.push(T=>{z.forEach((s,i)=>{const q=((T*.4+i*.33)%1);s.position.set(-6.4+q*.8,3.8+q*1.4,-4.5)})});GFIN(k)});

  /* ---- 옥상 야간 안무 연습 (1) ---- */
  W('idol_rooftop',()=>{const k=init(GK('idol_rooftop',40,30,20,0x5a5e66,0x0a1228,0x2a2e36,'concrete',{pos:[9,6,20],look:[0,2,-4]},{hemi:.55,sun:.2},0x0a1228,{x:0,y:0,z:8,yaw:PI}));OPEN(k,['#04061a','#1a1a4a','#6a3a6a']);FLOOR(k,120,100,0x4a4e56);
    k.B(40,1.1,.3,0x6a6e76,0,.55,-13);for(let i=0;i<22;i++){const h=10+(i*11)%26,x=-52+i*5;k.B(4,h,4,0x14182a,x,h/2-8,-30-(i%3)*6);for(let j=0;j<h/2.6;j++)if((i+j)%3)G(k,.5,.6,.1,[0xffe8a0,0xa8d8ff][(i+j)%2],x-1+((j*3)%3),-6+j*2.4,-27.9-(i%3)*6)}
    SPH(k,4,0xf4f0d8,-20,26,-60,0xe8e0b0);const st=[];for(let i=0;i<50;i++)st.push(G(k,.2,.2,.04,0xffffff,-60+(i*29)%120,22+(i%8)*3,-62));
    k.B(4,3,4,0x6a7a8a,-14,1.5,-9);for(let i=0;i<14;i++)SPH(k,.16,0xffd88a,-16+i*2.4,5.2+Math.sin(i*.9)*.4,-10,0xffb040);k.B(36,.06,.06,0x2a2a32,0,5.6,-10,{ns:true});
    k.B(.9,.7,.5,0x14141a,6,.35,-3);G(k,.5,.5,.06,0xff6aa8,6,.4,-2.7);
    const dn=[];const C=[0xff9ad0,0x9ad8ff,0xf4d23a,0xc89aff,0x9aff9a];for(let i=0;i<5;i++){const m=MAN(k,C[i],0x2a2a38,{longHair:i%2===0,hair:[0x2b1d14,0x6a3d1e,0x151517][i%3]});m.g.position.set(-5+i*2.5,0,i%2?-1:1);dn.push(m)}
    k.npc(11,2,-PI*.6,'sit',false,18,GKOUT(0xf4f4f6,0x3a3a56,{}));k.B(.9,.4,.4,0x2a2a32,10.4,.3,2,{ns:true});
    for(let i=0;i<3;i++)k.B(.3,.5,.3,[0xe8403a,0x3a9ae8,0xf4d83a][i],-12+i*.5,.25,6,{ns:true});
    const gl=k.lamp(6,3,-2,0xff6aa8,.9,12);
    k.ticks.push(T=>{const ph=T*2.4*PI;dn.forEach((m,i)=>{const s=Math.sin(ph+(i%2?PI:0));m.aL.rotation.z=2.4*Math.max(0,s)+.2;m.aR.rotation.z=-2.4*Math.max(0,-s)-.2;m.lL.rotation.x=s*.5;m.lR.rotation.x=-s*.5;m.g.position.y=Math.abs(Math.sin(ph/2))*.25;m.g.rotation.y=Math.sin(ph/4)*.06*(i-2)});gl.intensity=.9+Math.sin(ph)*.4;st.forEach((s,i)=>s.visible=Math.sin(T*2+i*1.7)>-.5)});GFIN(k)});

  /* ---- 음악방송 1위 앵콜 (3) ---- */
  W('idol_no1_trophy',()=>{const k=init(GK('idol_no1_trophy',70,52,26,0x1a1a2a,0x0a0a18,0x0a0a12,'concrete',{pos:[12,8,26],look:[0,3.5,-8]},{hemi:.55,sun:.25},0x0a0a18,{x:0,y:0,z:14,yaw:PI}));
    k.B(36,1,14,0x2a2a3a,0,.5,-14);for(let i=0;i<5;i++)k.B(6,.2,.1,[0xff4a8a,0x4ad8ff,0xffd23f,0xc86aff,0x4aff8a][i],-14+i*7,1.1,-7,{ns:true});
    const led=canvasPlane(34,13,340,130,()=>{},k.root,0,9,-22.6,0);const lc=led.material.map.image.getContext('2d');const dr=T=>{const g=lc.createLinearGradient(0,0,340,130);g.addColorStop(0,'#ff4a8a');g.addColorStop(1,'#4a4aff');lc.fillStyle=g;lc.fillRect(0,0,340,130);lc.fillStyle='#fff';lc.font='bold 72px sans-serif';lc.textAlign='center';lc.fillText('1',90,96);lc.font='bold 44px sans-serif';lc.fillText('이번 주 1위',230,60);lc.font='bold 26px sans-serif';lc.fillStyle='#ffe8a0';lc.fillText('앵콜 무대  ·  축하합니다!',230,100);led.material.map.needsUpdate=true};dr(0);
    const tr=new THREE.Group();tr.position.set(0,1,-7);k.root.add(tr);bx(tr,1.2,.3,1.2,0x2a2a32,0,.15,0);bx(tr,.5,1.2,.5,0xffd23f,0,.9,0);const cup=SPH(k,.6,0xffd23f,0,1.8,0,0x6a4a00);tr.add(cup);cup.position.set(0,1.9,0);
    k.npc(-14,-8,PI*.1,'preach',true,34,GSTUX(0x14141a));k.npc(14,-8,-PI*.1,'preach',false,30,GSDRESS(0x3a2a8a));
    const mem=[];const C=[0xff9ad0,0x9ad8ff,0xf4d23a,0xc89aff,0x9aff9a];for(let i=0;i<5;i++){const m=MAN(k,C[i],0xf4f4f6,{hair:[0x2b1d14,0x2c3856,0x6a3d1e,0x151517,0xd8c070][i]});m.g.position.set(-4+i*2,1,-11);mem.push(m)}
    STAND(k,-14,10,26,6,1,PINK,PI,.5);STAND(k,14,10,26,6,1,PINK,PI,.5);STICKS(k,-27,-1,10,6,1.1,0,.5,[0xff6aa8,0xffd23f,0xc86aff,0x6ac8ff]);STICKS(k,1,27,10,6,1.1,0,.5,[0xff6aa8,0xffd23f,0xc86aff,0x6ac8ff]);
    k.B(1.6,2,1.6,0x2a2a32,0,1,4);k.B(1.2,1.2,2,0x14141a,0,2.4,4);const cr=new THREE.Group();cr.position.set(-22,0,-4);k.root.add(cr);bx(cr,.4,6,.4,0x6a6e76,0,3,0);bx(cr,.4,.4,10,0x6a6e76,0,6,3).rotation.x=.4;bx(cr,1,1,1.4,0x14141a,0,7.4,7);
    SPOTS(k,[[-16,-10,0xff9ad0],[16,-10,0x9ac8ff],[0,-6,0xffffff],[-8,-14,0xffe8a0],[8,-14,0xc89aff]],22,22);GCONF(k,{x:0,y:0,z:-8,w:36,h:22,d:20,n:300,pal:[0xff6aa8,0xffd23f,0xffffff,0x6ac8ff]});for(let i=0;i<3;i++)FW(k,-20+i*20,22,-22,[0xff6aa8,0xffd23f,0xc86aff][i],3,i*.6,7);
    k.ticks.push(T=>{tr.rotation.y=T;mem.forEach((m,i)=>{const s=Math.sin(T*4+i);m.aL.rotation.z=1.2+Math.max(0,s)*1.4;m.aR.rotation.z=-1.2-Math.max(0,-s)*1.4;m.g.position.y=1+Math.max(0,s)*.15;if(i===2){m.aL.rotation.z=2.8;m.aR.rotation.z=-.3}});if(Math.floor(T*4)!==k._l){k._l=Math.floor(T*4);dr(T)}});GFIN(k)});

  /* ---- ✈️ 공항 팬 환영 인파 (4 웅장) ---- */
  W('idol_airport',()=>{const k=init(GK('idol_airport',100,64,26,0xe8e8ee,0xf0f4f8,0x9aa8b8,'stone',{pos:[16,9,32],look:[0,3,-8]},{hemi:1,sun:.6},0xf0f4f8,{x:0,y:0,z:18,yaw:PI}));const zb=k.zb;
    canvasPlane(96,16,64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a8ae8');g.addColorStop(1,'#d8ecf8');c.fillStyle=g;c.fillRect(0,0,w,h)},k.root,0,9,zb-.3,0);for(let i=0;i<12;i++)k.B(.4,16,.4,0x6a7a8a,-48+i*8.7,9,zb-.1,{ns:true});
    const plane=new THREE.Group();plane.position.set(-60,6,zb-14);k.root.add(plane);bx(plane,22,3,3,0xf4f4f8,0,0,0);bx(plane,3,.4,22,0xf4f4f8,1,0,0);bx(plane,2,3,.4,0xe8403a,-10,2,0);bx(plane,2.4,1,2.6,0x2a3a5a,10,.6,0);
    k.B(8,.04,56,0xff6aa8,0,.03,-4,{ns:true});for(const s of[-1,1])for(let i=0;i<14;i++){k.B(.14,1.1,.14,0xd8d8e0,s*4.8,.55,-26+i*4,{ns:true});k.B(.05,.05,4,0xff4a8a,s*4.8,1.05,-24+i*4,{ns:true})}
    const fans=sx=>{const l=[];for(let r=0;r<7;r++)for(let c=0;c<24;c++)l.push({x:sx*(6.2+r*1.2),z:-26+c*2,yaw:-sx*PI/2,top:PINK[(c+r*3)%6],bottom:0x2a2a38,ph:c*.6+r});return PEOPLE(k,l,{anim:'cheer'})};fans(-1);fans(1);
    const bn=['WELCOME','월드투어 성공','♥ 사랑해요 ♥','1st in the World','돌아와줘서 고마워','WORLD TOUR'];for(let i=0;i<8;i++){const s=i%2?1:-1,z=-20+i*5;canvasPlane(3.2,1.2,160,60,(c,w,h)=>{c.fillStyle=['#ff6aa8','#fff','#c86aff','#6ac8ff'][i%4];c.fillRect(0,0,w,h);c.fillStyle=i%4===1?'#c8286a':'#fff';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText(bn[i%6],w/2,38)},k.root,s*7.4,3.2,z,-s*PI/2)}
    k.sign('WORLD TOUR  ·  WELCOME HOME',0,12,zb+.4,24,2,'#fff','#c8286a',52);for(let i=0;i<14;i++)SPH(k,.8,PINK[i%6],-18+i*2.8,9+(i%3)*1.4,-6,0x301020);
    const flash=[];for(let i=0;i<50;i++)flash.push(G(k,.2,.2,.06,0xffffff,(i%2?1:-1)*(5.5+(i%5)*.5),2.6+(i%4)*.4,-20+(i*7)%40));
    const mem=[];const C=[0xff9ad0,0x9ad8ff,0xf4d23a,0xc89aff,0x9aff9a,0xffffff];for(let i=0;i<6;i++){const m=MAN(k,C[i],0x2a2a38,{hair:[0x2b1d14,0x2c3856,0x6a3d1e,0x151517,0xd8c070,0x2c3856][i]});bx(m.g,.5,.14,.06,0x14141a,0,1.58,.19);mem.push(m)}
    const guard=[];for(let i=0;i<10;i++)guard.push(MAN(k,0x14141a,0x14141a));
    k.B(1.4,.9,2.4,0x8a8e96,-3,.45,-18);k.B(1.4,.9,2.4,0x8a8e96,3,.45,-14);for(let i=0;i<4;i++)k.B(.8,.6,.5,[0xe8403a,0x3a6ae8,0xf4d83a,0x2aa86a][i],-3,1.2+(i>>1)*.6,-18,{ns:true});
    k.ticks.push(T=>{plane.position.x=-60+((T*1.5)%120);const t=((T*.05)%1);mem.forEach((m,i)=>{m.g.position.set((i%3-1)*1.6,0,-26+t*52+Math.floor(i/3)*-2);m.g.rotation.y=PI;const s=Math.sin(T*5+i);m.lL.rotation.x=s*.5;m.lR.rotation.x=-s*.5;m.aR.rotation.z=-1.6-Math.max(0,Math.sin(T*3+i));m.aL.rotation.z=.2});
      guard.forEach((m,i)=>{const sd=i%2?1:-1;m.g.position.set(sd*3.4,0,-26+t*52+(Math.floor(i/2)-2)*2.4);m.g.rotation.y=PI;const s=Math.sin(T*5+i);m.lL.rotation.x=s*.5;m.lR.rotation.x=-s*.5});flash.forEach((f,i)=>f.visible=Math.sin(T*14+i*2.7)>.82)});GFIN(k)});

  /* ================================================================ 🎬 배우 ================================================================ */
  /* ---- 단역 대기 천막 (1) ---- */
  W('actor_extras_tent',()=>{const k=init(GK('actor_extras_tent',60,44,20,0x7a6a4a,0xe8c8a0,0x5a4a3a,'sand',{pos:[12,8,24],look:[0,2,-6]},{hemi:.85,sun:.7},0xf0c898,{x:0,y:0,z:12,yaw:PI}));OPEN(k,['#4a6ab8','#f0a878','#ffe0b0']);FLOOR(k,150,120,0x8a7a58);
    k.B(22,.3,12,0xf4f4f0,0,5,2);for(const x of[-10.5,10.5])for(const z of[-3.5,7.5])k.B(.3,5,.3,0x8a8e96,x,2.5,z,{ns:true});k.B(22,1.2,.2,0xf4f4f0,0,4.4,8,{ns:true});k.sign('단역 · 보조출연 대기',0,6,8.1,10,1,'#2a2a32','#f4f4f0',32);
    for(let i=0;i<3;i++){k.B(5,.1,1.4,0xe8d8b8,-6+i*6,.9,2,{ns:true});for(const dx of[-2.2,2.2])k.B(.12,.9,.12,0x8a8e96,-6+i*6+dx,.45,2,{ns:true});for(let j=0;j<4;j++)k.B(.5,.2,.4,[0xe8803a,0xf4f4f0,0x8aa0d8][j%3],-7.6+i*6+j*1.1,1.05,2,{ns:true})}
    const cost=[GKOUT(0xf4f4f6,0xf4f4f6,{}),GKOUT(0xa0482a,0x5a3a22,{}),GKOUT(0x2a3a6a,0x2a3a6a,{jacket:0x2a3a6a}),GKOUT(0x6a8a4a,0x4a5a3a,{cap:0x4a5a3a}),GKOUT(0xe8c8d8,0xc89aa8,{skirt:true}),GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0xc83a3a})];
    for(let i=0;i<9;i++){const x=-8+(i%5)*4,z=-1+Math.floor(i/5)*5;addNpc(k.o,x,z+1.2,PI,{pose:i%3===0?'sit':'idle',age:20+i*3,male:i%2===0,outfit:cost[i%6]});if(i%3===0)k.B(.5,.5,.5,0x6a5a3a,x,.25,z+1.2,{ns:true})}
    for(let i=0;i<5;i++){k.B(6,3+(i%2),5,[0xb89a6a,0xa8895a][i%2],-22+i*9,2,-22);k.B(7,1,6,0x5a4a3a,-22+i*9,4.5+(i%2)*.5,-22)}
    const cr=new THREE.Group();cr.position.set(14,0,-10);k.root.add(cr);bx(cr,.6,6,.6,0x2a2a32,0,3,0);const arm=new THREE.Group();arm.position.y=6;cr.add(arm);bx(arm,12,.3,.3,0x2a2a32,-5,0,0);bx(arm,1.2,.9,1.4,0x14141a,-11,-.4,0);bx(arm,1.4,.5,.5,0x2a2a32,1,.2,0);
    k.npc(8,-2,PI*.9,'preach',true,45,GKOUT(0x14141a,0x14141a,{jacket:0x14141a,cap:0x14141a}));k.B(.9,.9,.9,0x2a2a32,9,.45,-1.4,{ns:true});k.B(.5,.9,.1,0xf4f4f0,12,.5,0,{ns:true});
    k.B(9,3.4,3.6,0xdcdce4,-24,1.7,-6);k.B(2.6,1.4,.1,0x8ab8e8,-27,2.2,-4.1,{ns:true});k.sign('★ 주연 대기실',-24,3.2,-4.1,5,.8,'#ffd23f','#2a2a32',28);
    SPH(k,6,0xffd0a0,-30,12,-60,0xff9050);const sl=[];for(let i=0;i<10;i++)sl.push(G(k,.5,.12,.25,0xffffff,0,12,-40));const clap=bx(k.root,.9,.14,.5,0x14141a,11.6,1.4,0);
    k.ticks.push(T=>{arm.rotation.y=Math.sin(T*.4)*.8;arm.rotation.z=Math.sin(T*.6)*.08;clap.rotation.z=Math.max(0,Math.sin(T*2))*.5;sl.forEach((s,i)=>s.position.set(-26+((T*2+i*7)%60),12+Math.sin(T+i),-40))});GFIN(k)});

  /* ---- 🎞️ 국제영화제 계단 레드카펫 (4-5 웅장) ---- */
  W('actor_cannes_stairs',()=>{const k=init(GK('actor_cannes_stairs',110,80,44,0xe8d8c0,0x1a2a5a,0x0a1228,'stone',{pos:[16,10,40],look:[0,6,-14]},{hemi:.75,sun:.4},0x1a2a5a,{x:0,y:0,z:22,yaw:PI}));OPEN(k,['#0a1a4a','#6a3a6a','#f0906a']);FLOOR(k,300,200,0xd8c8a8);
    k.B(64,22,14,0xf0e4d0,0,11,-40);for(let i=0;i<12;i++)k.B(1.8,16,1.8,0xf8f0e0,-26+i*4.7,8,-32,{ns:true});k.B(60,2,4,0xe0d0b8,0,18,-32,{ns:true});k.sign('INTERNATIONAL  FILM  FESTIVAL',0,20.5,-31.8,34,2.4,'#ffe8a0','#2a1a14',46);for(let i=0;i<6;i++)k.B(3,6,.2,0x8a6a3a,-12+i*4.8,3,-33,{ns:true});
    for(let i=0;i<14;i++){k.B(34-i*.6,.5,2.2,0xe8dcc8,0,.25+i*.5,-6-i*2,{ns:true});k.B(12,.52,2.2,0xc8142a,0,.26+i*.5,-6-i*2,{ns:true})}
    for(const s of[-1,1])for(let i=0;i<14;i++){k.B(.1,1.2,.1,0xd8b84a,s*6.4,1+i*.5,-6-i*2,{ns:true});k.B(.04,.04,2.2,0xc8142a,s*6.4,1.4+i*.5,-5-i*2,{ns:true})}
    const ph=[];for(const s of[-1,1])for(let r=0;r<4;r++)for(let c=0;c<14;c++)ph.push({x:s*(9+r*1.3),y:.5+c*.45,z:-6-c*1.9,yaw:s>0?-PI/2:PI/2,top:[0x14141a,0x2a2a38,0x3a3a4a][(c+r)%3],bottom:0x14141a});PEOPLE(k,ph,{anim:'cheer'});
    STAND(k,-26,0,22,4,1,PINK,PI,.5);STAND(k,26,0,22,4,1,PINK,PI,.5);const flash=[];for(let i=0;i<80;i++){const s=i%2?1:-1;flash.push(G(k,.2,.2,.06,0xffffff,s*(9+(i%4)*1.3),1.6+((i*7)%14)*.45,-6-((i*5)%14)*1.9))}
    const act=[];const G2=[0xc8142a,0x14143a,0xf4d23a,0x2a8a6a,0x8a2ac8,0xf4f4f6];for(let i=0;i<10;i++){const f=i%2===0;act.push(MAN(k,f?G2[i%6]:0x14141a,f?G2[i%6]:0x14141a,f?{skirt:G2[i%6],longHair:true,hair:[0x2b1d14,0xd8c070,0x151517][i%3]}:{}))}
    for(let i=0;i<6;i++)FW(k,-40+i*16,30+(i%2)*6,-46,[0xffd23f,0xff6aa8,0x6ac8ff,0xffffff][i%4],3.2,i*.55,9);
    SPOTS(k,[[-18,-20,0xffe8a0],[18,-20,0xffe8a0],[-8,-30,0xffffff],[8,-30,0xffffff]],44,44);
    for(let i=0;i<8;i++){const x=-44+i*12.6;k.B(.6,7,.6,0x6a4a2a,x,3.5,12,{ns:true});for(let j=0;j<6;j++){const l=bx(k.root,4,.12,.8,0x2a8a4a,x+Math.cos(j)*1.8,7.2,12+Math.sin(j)*1.8);l.rotation.y=-j}}
    k.ticks.push(T=>{act.forEach((m,i)=>{const t=((T*.04+i/10)%1);m.g.position.set(((i%3)-1)*1.8,.5+t*6.5,-4-t*26);m.g.rotation.y=PI;const s=Math.sin(T*4+i);m.lL.rotation.x=s*.4;m.lR.rotation.x=-s*.4;m.aR.rotation.z=-1.8-Math.max(0,Math.sin(T*3+i));m.aL.rotation.z=.2});flash.forEach((f,i)=>f.visible=Math.sin(T*13+i*2.9)>.82)});GFIN(k)});

  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{ms_profile_shoot:'프로필 촬영·예선 접수',ms_global_parade:'세계 대회 국가 의상 퍼레이드',ms_crown_pass:'왕관 전달식',idol_dorm:'연습생 합숙소',idol_rooftop:'옥상 야간 안무 연습',idol_no1_trophy:'음악방송 1위 앵콜',idol_airport:'공항 팬 환영 인파',actor_extras_tent:'단역 대기 천막',actor_cannes_stairs:'국제영화제 레드카펫 계단'});
})();
