/* ===== ⚽⚾🏀🏊 운동선수 4종 새 장면 20개 (축구·야구·농구 각 5 · 수영 5) =====
 * 축구  soc_youth_pitch(1-2) soc_tactics_board(2-3) soc_derby_tunnel(3-4) soc_rainy_match(3-4) soc_wc_parade(4 · 웅장)
 * 야구  bb_batting_cage(1-2)  bb_dugout(2-3)        bb_clutch_bat(3-4)    bb_postgame_water(3-4) bb_mlb_opening(4 · 웅장)
 * 농구  bk_streetcourt(1-2)   bk_freethrow(2-3)     bk_timeout(3-4)       bk_buzzer_beater(3-4)  bk_allstar_dunk(4 · 웅장)
 * 수영  sw_dawn_lane(1) sw_altitude_camp(2-3) sw_start_block(3) sw_open_water(3-4) sw_world_record(4-5 · 웅장)
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=(name,fn)=>{try{fn()}catch(e){console.warn('sport-top scene '+name,e)}};
  const OPEN=(k,stops,keepGround)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;if(!keepGround&&k.root.children[0])k.root.children[0].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2);sky(k.D*4,k.H*6,k.W/2+k.W*1.2,k.H*1.4,0,-PI/2)};
  /* 바닥 (OPEN 으로 지운 기본 바닥 대신 크게 깐다) */
  const FLOOR=(k,w,d,c,y)=>{const m=k.M(new THREE.PlaneGeometry(w,d),c,0,y||0,0);m.rotation.x=-PI/2;m.receiveShadow=true;return m};
  const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  /* 움직이는 사람 모양 (몸통 · 머리 · 팔다리 피벗) */
  const MAN=(k,top,bottom,o)=>{o=o||{};const g=new THREE.Group();k.root.add(g);const sk=o.skin||0xeab88f;
    bx(g,.5,.62,.3,top,0,1.05,0);bx(g,.36,.36,.34,sk,0,1.55,0);bx(g,.4,.14,.36,o.hair||0x2b1d14,0,1.76,-.01);
    const pv=(x,y,w,h,c)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);bx(p,w,h,.2,c,0,-h/2,0);return p};
    const aL=pv(-.34,1.32,.15,.6,top),aR=pv(.34,1.32,.15,.6,top),lL=pv(-.13,.74,.2,.74,bottom),lR=pv(.13,.74,.2,.74,bottom);
    if(o.scale)g.scale.setScalar(o.scale);return {g,aL,aR,lL,lR}};
  const BALL=(k,r,c,x,y,z)=>SPH(k,r,c||0xf4f4f0,x,y,z,0x303030);
  const GOAL=(k,x,z,ry,w,h)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;k.root.add(g);w=w||7.3;h=h||2.4;
    bx(g,.12,h,.12,0xf4f4f6,-w/2,h/2,0);bx(g,.12,h,.12,0xf4f4f6,w/2,h/2,0);bx(g,w+.12,.12,.12,0xf4f4f6,0,h,0);
    const net=new THREE.Mesh(new THREE.BoxGeometry(w,h,1.6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.16,wireframe:true}));net.position.set(0,h/2,-.8);g.add(net);return g};
  const CONE=(k,x,z,c)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,8),new THREE.MeshLambertMaterial({color:c||0xff7a1a}));m.position.set(x,.22,z);k.root.add(m);return m};
  /* 관중석: 한 줄씩 높아지는 계단 + 사람 모양 관중. (cx,cz) 첫 줄 중심, (dx,dz) 다음 줄 방향, len 너비 */
  const STAND=(k,cx,cz,len,dx,dz,rows,y0,rise,yaw,pal,anim)=>{const l=[],cols=Math.max(1,Math.floor(len/1.1)),alongX=dz!==0;
    for(let r=0;r<rows;r++){const x=cx+dx*r*1.1,z=cz+dz*r*1.1,y=y0+rise*r;
      if(alongX)k.B(len,y+.12,1.1,0x3a3a46,x,(y+.12)/2,z,{ns:true});else k.B(1.1,y+.12,len,0x3a3a46,x,(y+.12)/2,z,{ns:true});
      for(let c=0;c<cols;c++){const o=-len/2+(c+.5)*len/cols;l.push({x:alongX?x+o:x,y,z:alongX?z:z+o,yaw,top:pal[(c*5+r*3+((c*r)%4))%pal.length],bottom:[0x2a2a38,0x3a4256,0x4a4a56][(c+r)%3],ph:c*.7+r*1.3})}}
    return PEOPLE(k,l,{anim:anim||'cheer'})};
  const PAL1=[0xe8403a,0xf4f4f6,0x3a6ae8,0xf4d83a,0x3aa86a,0x2a2a3a];
  /* 불꽃놀이: 점 50개가 퍼졌다 떨어진다 */
  const FW=(k,x,y,z,col,per,ph,R)=>{const N=50,pos=new Float32Array(N*3),dir=[];for(let i=0;i<N;i++){const a=Math.random()*PI*2,b=Math.acos(2*Math.random()-1);dir.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)])}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const mat=new THREE.PointsMaterial({color:col,size:1.1,transparent:true,opacity:1,depthWrite:false});const p=new THREE.Points(geo,mat);p.frustumCulled=false;k.root.add(p);
    k.ticks.push(T=>{const q=((T+ph)%per)/per;if(q>.8){p.visible=false;return}p.visible=true;const e=Math.min(1,q/.5);for(let i=0;i<N;i++){pos[i*3]=x+dir[i][0]*e*(R||7);pos[i*3+1]=y+dir[i][1]*e*(R||7)-q*q*5;pos[i*3+2]=z+dir[i][2]*e*(R||7)}geo.attributes.position.needsUpdate=true;mat.opacity=Math.max(0,1-q*1.25)})};
  /* 비: 선분이 떨어진다 */
  const RAIN=(k,cx,cz,w,d,h,n)=>{const pos=new Float32Array(n*6),b=[];for(let i=0;i<n;i++)b.push([cx+(Math.random()-.5)*w,Math.random()*h,cz+(Math.random()-.5)*d,3+Math.random()*3]);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const l=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0xcfe0f4,transparent:true,opacity:.5}));l.frustumCulled=false;k.root.add(l);
    k.ticks.push(T=>{for(let i=0;i<n;i++){const q=b[i],y=((q[1]-T*q[3]*4)%h+h)%h;pos[i*6]=q[0];pos[i*6+1]=y;pos[i*6+2]=q[2];pos[i*6+3]=q[0]-.08;pos[i*6+4]=y+.7;pos[i*6+5]=q[2]}geo.attributes.position.needsUpdate=true})};
  const FLOODS=(k,pts,y,col)=>pts.forEach(([x,z])=>{k.B(.3,y,.3,0x6a6e76,x,y/2,z,{ns:true});G(k,2.4,1,.2,col||0xfff4d0,x,y+.4,z);GBEAM(k,x,y/2,z,col||0xfff0c8,y,3.2).rotation.x=0});
  const jersey=(a,b,x)=>GKOUT(a,b,x);

  /* ================================================================ ⚽ 축구선수 ================================================================ */
  /* ---- 새벽 유소년 훈련장 (1-2) ---- */
  W('soc_youth_pitch',()=>{const k=init(GK('soc_youth_pitch',44,34,22,0x6ab85a,0xcfd8e8,0x4a6a4a,'grass',{pos:[10,7,24],look:[0,1.2,-4]},{hemi:.85,sun:.55},0xf0b890,{x:0,y:0,z:6,yaw:0}));
    OPEN(k,['#3a4a7a','#e88a6a','#ffd8a0']);FLOOR(k,90,70,0x5aa04a);const sun=SPH(k,5,0xffe8a0,-14,5,-30,0xffd070);
    for(let i=0;i<9;i++)k.B(44,.05,.35,0x7ac86a,0,.02,-14+i*3.5-0,{ns:true});
    k.B(.3,.04,30,0xf4f4f0,-12,.04,0,{ns:true});k.B(.3,.04,30,0xf4f4f0,12,.04,0,{ns:true});k.B(24,.04,.3,0xf4f4f0,0,.04,-15,{ns:true});k.B(24,.04,.3,0xf4f4f0,0,.04,15,{ns:true});
    GOAL(k,0,-15,0,6,2.2);GOAL(k,0,15,PI,6,2.2);for(let i=0;i<8;i++)CONE(k,-7+i*2,-2+((i%2)?1:-1)*1.4);
    const kids=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe88a3a,0x8a3ac8];for(let i=0;i<6;i++)k.npc(-9+i*3.4,1+(i%2)*3,PI*.2*(i%3-1),i%3===0?'wave':'idle',i%4!==3,11+i%3,jersey(kids[i],0xf4f4f6));
    k.npc(8,9,PI*1.1,'preach',true,41,jersey(0x2a4a7a,0x1a2a4a,{cap:0x1a2a4a}));
    k.B(2.2,1.4,.08,0xf4f4f0,12,1.5,8,{ns:true});k.sign('드리블 · 패스 · 슛',12,1.6,8.06,2,1.1,'#2a4a7a','#f4f4f0',34);
    const bl=BALL(k,.22,0xf4f4f0,0,.25,0);const mist=[];for(let i=0;i<10;i++)mist.push(SPH(k,5,0xf4e8e8,-30+i*7,1.2,-8+(i%3)*9,0xe0d0d0,.18));
    const dew=[];for(let i=0;i<30;i++)dew.push(G(k,.12,.12,.12,0xffffff,-20+(i*13)%40,.08,-12+(i*7)%26));
    k.ticks.push(T=>{const q=T*.5,x=Math.sin(q*1.5)*8,z=-2+Math.cos(q*3)*1.2;bl.position.set(x,.25+Math.abs(Math.sin(T*6))*.12,z);mist.forEach((m,i)=>m.position.x=-30+((i*7+T*.6)%70)-5);dew.forEach((d,i)=>d.visible=Math.sin(T*2+i)>-.3);sun.position.y=5+Math.sin(T*.2)*.4});GFIN(k)});

  /* ---- 전술 분석실 (2-3) ---- */
  W('soc_tactics_board',()=>{const k=init(GK('soc_tactics_board',30,22,9,0x3a3e48,0x23262e,0x14161c,'concrete',{pos:[8,6,15],look:[0,2.2,-4]},{hemi:.55,sun:.25},0x14161c,{x:0,y:0,z:6,yaw:PI}));const zb=k.zb;
    /* 대형 화면: 피치 + 선수 점 이동 + 압박 화살표 */
    const cv=document.createElement('canvas');cv.width=768;cv.height=384;const cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);const scr=new THREE.Mesh(new THREE.PlaneGeometry(14,7),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,5,zb+.3);k.root.add(scr);
    const draw=T=>{cx.fillStyle='#14502a';cx.fillRect(0,0,768,384);cx.strokeStyle='#cfe8d0';cx.lineWidth=3;cx.strokeRect(20,20,728,344);cx.beginPath();cx.moveTo(384,20);cx.lineTo(384,364);cx.stroke();cx.beginPath();cx.arc(384,192,50,0,7);cx.stroke();cx.strokeRect(20,110,110,164);cx.strokeRect(638,110,110,164);
      for(let i=0;i<11;i++){const x=120+(i%4)*130+Math.sin(T*.8+i)*22,y=50+Math.floor(i/4)*110+Math.cos(T*.7+i)*14;cx.fillStyle='#e8403a';cx.beginPath();cx.arc(x,y,9,0,7);cx.fill()}
      for(let i=0;i<11;i++){const x=640-(i%4)*130+Math.cos(T*.6+i)*20,y=60+Math.floor(i/4)*110+Math.sin(T*.9+i)*14;cx.fillStyle='#4ac8ff';cx.beginPath();cx.arc(x,y,9,0,7);cx.fill()}
      cx.strokeStyle='#ffd23f';cx.lineWidth=5;const p=(T*.4)%1;cx.beginPath();cx.moveTo(180,300);cx.quadraticCurveTo(380,120,180+p*440,60+p*200);cx.stroke();cx.fillStyle='#ffd23f';cx.font='bold 26px sans-serif';cx.fillText('하이 프레싱 · 측면 오버랩',40,356);tex.needsUpdate=true};draw(0);
    k.B(14.4,7.4,.2,0x0a0a0e,0,5,zb+.1,{ns:true});
    k.sign('NEXT MATCH  vs  라이벌 FC',-10,8,zb+.2,7,.9,'#ffd23f','#0a0a0e',34);
    /* 선수 의자 3줄 + 감독 */
    for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=-7.5+c*3,z=1+r*2.6;k.B(1.6,.08,.9,0x5a3a22,x,.78,z+.7,{ns:true});k.B(.5,.5,.5,0x2a2a34,x,.25,z,{ns:true});addNpc(k.o,x,z,PI,{job:'축구선수',tint:true,pose:'sit',age:22+c+r,male:true,outfit:jersey([0xe8403a,0x3a6ae8,0xf4d83a][r],0x14141a,{})})}
    k.npc(5,-4,PI*.4,'preach',true,48,jersey(0x2a2a3a,0x14141a,{jacket:0x2a2a3a,tie:0x8a2a3a}));
    k.B(6,.06,.5,0xe8e8f0,-9,2.2,zb+.4,{ns:true});for(let i=0;i<5;i++)k.B(.8,1.2,.04,0xf4f4f0,-11+i*1.4,3.2,zb+.4,{ns:true});
    k.lamp(0,7.5,0,0x9ac8ff,1,28);const rows=G(k,14,.04,.04,0x4ac8ff,0,8.6,zb+.3);
    k.ticks.push(T=>{if(Math.floor(T*8)!==k._l){k._l=Math.floor(T*8);draw(T)}rows.visible=Math.floor(T*2)%2===0});GFIN(k)});

  /* ---- 더비 입장 터널 (3-4) ---- */
  W('soc_derby_tunnel',()=>{const k=init(GK('soc_derby_tunnel',14,46,6.4,0x3a3a42,0x6a6e76,0x2a2a32,'concrete',{pos:[0,2.6,22],look:[0,1.9,-14]},{hemi:.55,sun:.25},0x14141a,{x:0,y:0,z:18,yaw:PI}));
    /* 터널 끝의 눈부신 빛 + 함성 관중 */
    const light=G(k,9,5.4,.2,0xfff4d8,0,3,-22.5);const lg=new THREE.PointLight(0xfff0d0,2.2,40);lg.position.set(0,3,-18);k.root.add(lg);
    const cv=canvasPlane(9,5.4,180,108,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a6ad8');g.addColorStop(1,'#5aa84a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<260;i++){c.fillStyle=['#e8403a','#f4f4f6','#3a6ae8','#f4d83a'][i%4];c.fillRect((i*37)%w,18+((i*53)%60),3,5)}},k.root,0,3,-22.7);
    for(let i=0;i<5;i++){const z=-16+i*8.5;k.B(.2,6,.2,0x2a2a32,-6.7,3,z,{ns:true});k.B(.2,6,.2,0x2a2a32,6.7,3,z,{ns:true});k.B(14,.4,.5,0x2a2a32,0,6.2,z,{ns:true});G(k,.3,.1,2.4,0xe8f0ff,-3,6.1,z);G(k,.3,.1,2.4,0xe8f0ff,3,6.1,z)}
    const redJ=jersey(0xe8403a,0xf4f4f6,{}),bluJ=jersey(0x3a6ae8,0xf4f4f6,{});
    /* 마주 선 두 팀 줄 + 에스코트 어린이 + 심판 */
    for(let i=0;i<11;i++){k.npc(-2.2,15-i*1.8,PI*.5,'idle',true,23+i%8,redJ);k.npc(2.2,15-i*1.8,-PI*.5,'idle',true,23+i%8,bluJ);if(i<10){k.npc(-.9,14.4-i*1.8,PI,'idle',true,9,jersey(0xf4d83a,0x2a2a38,{}))}}
    k.npc(0,-1,0,'wave',true,42,jersey(0x14141a,0x14141a,{}));
    k.sign('DERBY  DAY',0,5.1,-22.2,5,.7,'#ffd23f','#14141a',36);
    const flashes=[];for(let i=0;i<14;i++)flashes.push(G(k,.1,.1,.05,0xffffff,-4+(i%7)*1.3,4.2+(i%2),-20));
    const beams=GBEAM(k,0,3,-12,0xfff4d8,24,3.4);beams.rotation.x=PI/2;
    k.ticks.push(T=>{lg.intensity=2.2+Math.sin(T*3)*.5;flashes.forEach((f,i)=>f.visible=Math.sin(T*7+i*2.3)>.8);light.scale.y=1+Math.sin(T*2)*.02});GFIN(k)});

  /* ---- 폭우 속 야간 경기 (3-4) ---- */
  W('soc_rainy_match',()=>{const k=init(GK('soc_rainy_match',60,46,26,0x2f6a34,0x1a2a3a,0x1a1a22,'grass',{pos:[12,8,28],look:[0,1.4,-6]},{hemi:.5,sun:.15},0x1a2230,{x:0,y:0,z:8,yaw:0}));
    OPEN(k,['#0a1020','#1a2a44','#3a4a62']);FLOOR(k,110,90,0x2a5a30);for(let i=0;i<9;i++)k.B(60,.05,.5,0x347a3a,0,.02,-18+i*4.5,{ns:true});
    k.B(.3,.04,40,0xe8f0f4,-24,.04,0,{ns:true});k.B(.3,.04,40,0xe8f0f4,24,.04,0,{ns:true});k.B(48,.04,.3,0xe8f0f4,0,.04,-20,{ns:true});k.B(48,.04,.3,0xe8f0f4,0,.04,20,{ns:true});
    for(let i=0;i<7;i++)k.M(new THREE.CircleGeometry(1.6+i%3,16),0x4a6a8a,-16+i*5.5,.05,-8+(i*7%16),0x1a2a3a,.55).rotation.x=-PI/2;
    GOAL(k,0,-20,0,7.3,2.4);GOAL(k,0,20,PI,7.3,2.4);FLOODS(k,[[-26,-22],[26,-22],[-26,22],[26,22]],17);
    STAND(k,0,-26,56,0,-1,5,0,1,0,PAL1);
    const A=[0xe8403a,0x3a6ae8];const sw=[];for(let i=0;i<8;i++){const m=MAN(k,A[i%2],0xf4f4f6);m.g.position.set(-10+i*2.6,0,-6+(i%3)*4);m.g.rotation.y=i*.7;sw.push(m)}
    const hero=MAN(k,0xe8403a,0xf4f4f6,{hair:0x151517});const bl=BALL(k,.22,0xf4f4f0);const spray=[];for(let i=0;i<12;i++)spray.push(SPH(k,.09,0xcfe0f4,0,0,0,0x4a6a8a,.6));
    RAIN(k,0,0,70,60,26,900);const lightning=k.lamp(0,20,-20,0xcfe0ff,0,200);
    k.ticks.push(T=>{const q=T*.6,x=Math.sin(q)*10,z=2+Math.cos(q*1.3)*5;hero.g.position.set(x,0,z);hero.g.rotation.y=Math.atan2(Math.cos(q)*10,-Math.sin(q*1.3)*6.5);const s=Math.sin(T*9);hero.lL.rotation.x=s*.8;hero.lR.rotation.x=-s*.8;hero.aL.rotation.x=-s*.7;hero.aR.rotation.x=s*.7;
      bl.position.set(x+Math.sin(hero.g.rotation.y)*.9,.24,z+Math.cos(hero.g.rotation.y)*.9);spray.forEach((p,i)=>{const t=(T*1.4+i/12)%1;p.position.set(x+Math.sin(i)*.5*t,.1+t*.6*(1-t)*3,z+Math.cos(i*2)*.5*t);p.material.opacity=.6*(1-t)});
      sw.forEach((m,i)=>{m.g.position.x+=Math.sin(T*.5+i)*.004;const t=Math.sin(T*5+i);m.lL.rotation.x=t*.5;m.lR.rotation.x=-t*.5});
      const f=Math.sin(T*.7)>.985||Math.sin(T*1.9+1)>.992;lightning.intensity=f?3:0});GFIN(k)});

  /* ---- 🏆 월드컵 귀국 카퍼레이드 (4 · 웅장) ---- */
  W('soc_wc_parade',()=>{const k=init(GK('soc_wc_parade',90,64,44,0x5a5a62,0x8ac0f0,0x4a4a52,'asphalt',{pos:[10,9,30],look:[0,5,-14]},{hemi:1,sun:.9},0x8ac0f0,{x:0,y:0,z:14,yaw:PI}));
    OPEN(k,['#2a6ad8','#8ac8f4','#f4e8d0']);FLOOR(k,260,200,0x4a4a52);
    k.B(20,.04,200,0x3a3a42,0,.03,-20,{ns:true});for(let i=0;i<30;i++)k.B(.3,.04,2.2,0xf4f4f0,0,.05,-50+i*4,{ns:true});
    /* 양옆 빌딩 + 현수막 + 인파 */
    for(const s of[-1,1])for(let i=0;i<9;i++){const h=20+(i*9)%22,z=-60+i*11;k.B(12,h,9,[0x8a9aa8,0xa8b0b8,0x7a8a98,0xb8a898][i%4],s*30,h/2,z);for(let j=0;j<Math.floor(h/3);j++)k.B(1.4,1.1,.1,0x3a5a7a,s*24,2+j*3,z+((j+i)%3-1)*2.6,{ns:true});k.sign('🇰🇷 대한민국 월드컵 영웅 환영',s*23.8,h-4,z,8,1.2,'#fff','#c83a3a',30,s>0?-PI/2:PI/2)}
    STAND(k,-13,-45,60,0,1,1,0,0,PI/2,PAL1);for(let r=0;r<3;r++){STAND(k,-12-r*1.4,-48,70,0,1,1,r*.5,0,PI/2,PAL1);STAND(k,12+r*1.4,-48,70,0,1,1,r*.5,0,-PI/2,PAL1)}
    /* 오픈탑 버스 + 선수단 + 트로피 */
    const bus=new THREE.Group();k.root.add(bus);bx(bus,4.6,1.6,14,0xc8283a,0,1.2,0);bx(bus,4.8,.2,14.2,0xf4f4f6,0,2.1,0);bx(bus,4.4,.25,13.8,0x2a2a32,0,2.3,0);for(const [x,z] of[[-2,-4.5],[2,-4.5],[-2,4.5],[2,4.5]])bx(bus,.5,1.1,1.1,0x14141a,x,.55,z);
    bx(bus,.2,2,.2,0xd8b84a,0,3.4,-6);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.3,.45,1,10),new THREE.MeshLambertMaterial({color:0xffd23f,emissive:0x8a6a10}));tr.position.set(0,3.2,-1);bus.add(tr);
    const pl=[];for(let i=0;i<8;i++){const m=MAN(k,0xc8283a,0x14141a);m.g.position.set(-1.4+(i%2)*2.8,2.4,-5.5+i*1.6);bus.add(m.g);m.g.parent=bus;pl.push(m)}
    k.sign('CHAMPIONS',0,1.4,7.06,4,.8,'#ffd23f','#c8283a',34);
    /* 꽃가루 · 폭죽 · 풍선 · 깃발 */
    GCONF(k,{x:0,y:0,z:-10,w:46,h:36,d:60,n:380});FW(k,-18,32,-30,0xff4a6a,3.6,0);FW(k,18,34,-34,0x4ac8ff,3.6,1.2);FW(k,0,38,-40,0xffd23f,3.6,2.4,9);FW(k,-30,30,-20,0x6aff8a,4.4,.6);FW(k,30,30,-22,0xff8a2a,4.4,3);
    for(let i=0;i<14;i++)SPH(k,.9,[0xe8403a,0x3a6ae8,0xf4d83a,0xf4f4f6][i%4],-16+(i%7)*5.2,16+(i%3)*2,-10-(i>6?14:0),0x202020);
    for(let i=0;i<10;i++)k.flag(i%2?-10.5:10.5,-40+i*5,'#fff','#c83a3a',7);
    const ring=GBEAM(k,0,22,-10,0xffe8a0,30,6);
    k.ticks.push(T=>{const z=((T*1.6)%90)-40;bus.position.set(0,0,-z*.6+10-(z>0?0:0));bus.position.z=14-((T*1.2)%60);pl.forEach((m,i)=>{m.aL.rotation.z=2.6+Math.sin(T*5+i)*.5;m.aR.rotation.z=-2.6-Math.sin(T*5+i+1)*.5;m.g.position.y=2.4+Math.max(0,Math.sin(T*5+i))*.2});tr.rotation.y=T*2;ring.material.opacity=.1+Math.sin(T*2)*.04});GFIN(k)});

  /* ================================================================ ⚾ 야구선수 ================================================================ */
  /* ---- 야간 배팅 케이지 (1-2) ---- */
  W('bb_batting_cage',()=>{const k=init(GK('bb_batting_cage',34,40,14,0x6a5a42,0x1a2236,0x14141a,'concrete',{pos:[11,5,20],look:[0,1.6,-6]},{hemi:.5,sun:.2},0x1a2236,{x:0,y:0,z:8,yaw:0}));OPEN(k,['#0a0e1c','#1a2440','#2a3858']);FLOOR(k,100,90,0x3a3e2a);
    /* 그물 터널 + 철골 */
    for(let i=0;i<6;i++){const z=-16+i*7;k.B(.25,8,.25,0x6a6e76,-6,4,z,{ns:true});k.B(.25,8,.25,0x6a6e76,6,4,z,{ns:true});k.B(12.4,.25,.25,0x6a6e76,0,8,z,{ns:true})}
    for(const [x,y,w,h] of[[-6,4,.04,8],[6,4,.04,8],[0,8.02,12,.04]]){const m=new THREE.Mesh(new THREE.BoxGeometry(x?w:w,x?h:.04,x?40:40),new THREE.MeshBasicMaterial({color:0x8a9ab0,transparent:true,opacity:.18,wireframe:true}));m.position.set(x,y,-3);k.root.add(m)}
    k.B(5,.1,4,0x4a4a52,0,.05,12,{ns:true});k.M(new THREE.CircleGeometry(.7,10),0xf4f4f0,0,.08,12,0x303030).rotation.x=-PI/2;
    /* 피칭 머신 + 공 바구니 + 타자 */
    const mc=new THREE.Group();mc.position.set(0,0,-14);k.root.add(mc);bx(mc,1.2,.9,1.6,0x2a6a3a,0,.9,0);bx(mc,.6,.5,.6,0x8a8a92,0,.45,0);const wh=bx(mc,1,1,.2,0x14141a,0,1.5,.8);
    const bat=new THREE.Group();const bm=MAN(k,0xf4f4f6,0x2a3a6a,{hair:0x2b1d14});bm.g.position.set(.8,0,12.4);bm.g.rotation.y=PI*1.2;const st=bx(bm.g,.1,1.1,.1,0xc8a060,.5,1.3,.5);
    for(let i=0;i<3;i++){k.B(.8,.7,.8,0xe8403a,-4.5+i*1.1,.35,13,{ns:true});for(let j=0;j<4;j++)BALL(k,.16,0xf4f4f0,-4.5+i*1.1+(j%2)*.2,.8+j*.05,13)}
    k.npc(-4,15,PI*.9,'preach',true,44,jersey(0x2a2a3a,0x2a2a3a,{cap:0x14141a}));
    const flood=[];FLOODS(k,[[-9,-12],[9,-12],[-9,10],[9,10]],11);const moth=[];for(let i=0;i<24;i++)moth.push(G(k,.07,.07,.07,0xfff0a0,0,0,0));
    const balls=[];for(let i=0;i<3;i++)balls.push(BALL(k,.18,0xf4f4f0));
    k.ticks.push(T=>{const per=2.6;balls.forEach((b,i)=>{const t=((T+i*per/3)%per)/per;if(t<.45){const u=t/.45;b.position.set(0,1.5-u*.6+Math.sin(u*3.14)*.3,-14+u*26)}else{const u=(t-.45)/.55;b.position.set(Math.sin(i)*u*8,1+u*8*(1-u*.4),12-u*30)}});
      st.rotation.z=Math.sin(T*(PI*2/2.6))*.9;wh.rotation.z=T*12;moth.forEach((m,i)=>m.position.set(-9+Math.sin(T*.7+i)*2,10+Math.cos(T*1.1+i*2)*1.4,-12+Math.sin(T*.5+i)*2))});GFIN(k)});

  /* ---- 더그아웃 (2-3) ---- */
  W('bb_dugout',()=>{const k=init(GK('bb_dugout',24,18,8,0x7a7a82,0x4a4a56,0x2a2a32,'concrete',{pos:[7,3.2,7.6],look:[0,1.8,-6]},{hemi:.8,sun:.5},0x8ac0f0,{x:0,y:0,z:5,yaw:PI}));
    OPEN(k,['#2a6ad8','#8ac8f4','#e8f4f8'],true);
    /* 뒷벽 + 지붕 + 앞은 트인 경기장 */
    k.B(24,8,.4,0x3a3a46,0,4,8.8);k.B(24,.5,12,0x2a2a32,0,7.6,3);k.B(.4,1.6,12,0x3a3a46,-12,.8,3);k.B(.4,1.6,12,0x3a3a46,12,.8,3);
    canvasPlane(24,1.6,480,32,(c,w,h)=>{c.fillStyle='#8a1a2a';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f0';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText('HOME  DUGOUT   ·   NEVER GIVE UP',w/2,25)},k.root,0,6.7,-3,0);
    /* 앞 난간 + 그 너머 푸른 그라운드와 관중석 */
    k.B(24,1.3,.3,0x2a3a6a,0,.65,-3.2);k.B(24,.12,.5,0xc8c8d0,0,1.34,-3.3,{ns:true});FLOOR(k,200,120,0x5aa04a,.01).position.z=-70;
    k.B(30,.05,10,0xb88a5a,0,.03,-12,{ns:true});k.B(.2,.05,40,0xf4f4f0,12,.05,-22,{ns:true});
    STAND(k,0,-52,100,0,-1,6,1,1.2,0,PAL1);k.B(100,7,1,0x2a2a3a,0,3.5,-64);
    /* 벤치 + 선수 · 방망이 거치대 · 물통 · 해바라기씨 */
    k.B(14,.18,1.2,0x7a5a3a,-2,.7,5,{ns:true});k.B(14,1.4,.2,0x5a3a22,-2,1.4,5.8,{ns:true});
    const cols=[0xf4f4f6,0xe8e8f0];const bn=[];for(let i=0;i<7;i++)bn.push(addNpc(k.o,-7.5+i*2,4.7,0,{job:'야구선수',tint:true,pose:'sit',age:24+i,male:true,outfit:jersey(cols[i%2],0x1a2a5a,{cap:0x1a2a5a})}));
    for(let i=0;i<6;i++){const b=bx(k.root,.1,1.9,.1,0xc8a060,8+i*.35,1,6.5);b.rotation.z=.12}k.B(2.2,.2,.5,0x5a4a3a,8.9,.5,6.8,{ns:true});
    k.B(.9,.9,.9,0xe8803a,10.8,.5,6.2);k.B(.12,.3,.12,0xf4f4f0,10.8,1.1,5.7,{ns:true});for(let i=0;i<8;i++)k.B(.2,.06,.14,0xf4f4f0,-4.6+(i*3%9)*.8,.1,3.3+(i%3)*.5,{ns:true});
    k.npc(-1,-1.4,0,'preach',true,50,jersey(0xf4f4f6,0x1a2a5a,{cap:0x1a2a5a}));k.npc(3,-1.2,0,'wave',true,28,jersey(0xf4f4f6,0x1a2a5a,{cap:0x1a2a5a}));
    k.sign('SCORE  HOME 3 : 3 AWAY  ·  8TH',0,6,8.5,9,.9,'#ffd23f','#0a0a0e',38,PI);
    const lampc=k.lamp(0,6,3,0xffe8c8,.9,22);const bird=[];for(let i=0;i<5;i++)bird.push(G(k,.4,.1,.15,0xffffff,0,22,-30));
    k.ticks.push(T=>{bird.forEach((b,i)=>b.position.set(-20+((T*3+i*9)%50),22+Math.sin(T+i)*2,-35))});GFIN(k)});

  /* ---- 9회말 2사 만루 타석 (3-4) ---- */
  W('bb_clutch_bat',()=>{const k=init(GK('bb_clutch_bat',70,70,34,0xb88a5a,0x2a3a5a,0x14141a,'sand',{pos:[7,5.2,22],look:[0,3,-8]},{hemi:.55,sun:.2},0x0e1424,{x:0,y:0,z:14,yaw:0}));
    OPEN(k,['#06091a','#12204a','#2a3a68']);FLOOR(k,160,150,0x347a3a,-.01);
    /* 다이아몬드 · 흙 · 베이스 · 마운드 */
    const dirt=k.M(new THREE.CircleGeometry(8,24),0xb88a5a,0,.02,-6);dirt.rotation.x=-PI/2;const mnd=k.M(new THREE.CylinderGeometry(1.8,2.4,.4,16),0xb88a5a,0,.2,-12);
    k.B(.9,.1,.9,0xf4f4f0,0,.09,12,{ns:true});for(const [x,z] of[[-12,-4],[0,-20],[12,-4]])k.B(.9,.12,.9,0xf4f4f0,x,.1,z,{ns:true});
    k.B(.3,.04,34,0xf4f4f0,12,.05,-4,{ns:true});k.B(.3,.04,34,0xf4f4f0,-12,.05,-4,{ns:true});
    /* 선수들 : 타자 · 포수 · 심판 · 투수 · 주자 3명 */
    const hb=jersey(0xf4f4f6,0x14143a,{cap:0x14143a}),aw=jersey(0xc8283a,0xf4f4f6,{cap:0xc8283a});
    const bat=MAN(k,0xf4f4f6,0x14143a,{hair:0x151517});bat.g.position.set(-1.1,0,12);bat.g.rotation.y=PI*1.5;const st=bx(bat.g,.12,1.2,.12,0xc8a060,.45,1.45,.3);
    k.npc(0,13.6,PI,'idle',true,30,aw);k.npc(0,15.2,PI,'idle',true,50,GKOUT(0x14141a,0x14141a,{cap:0x14141a}));
    const pit=MAN(k,0xc8283a,0xf4f4f6);pit.g.position.set(0,.4,-12);pit.g.rotation.y=0;
    k.npc(-12,-3,PI,'idle',true,27,hb);k.npc(0,-21,PI,'idle',true,27,hb);k.npc(12,-3,PI,'wave',true,27,hb);
    for(let i=0;i<4;i++)k.npc(-26+i*18,-14+(i%2)*3,0,'idle',true,26,aw);
    STAND(k,0,-40,100,0,-1,7,2,1.3,0,PAL1);STAND(k,-40,-18,60,1,0,6,1,1.2,PI/2,PAL1);STAND(k,40,-18,60,-1,0,6,1,1.2,-PI/2,PAL1);
    /* 전광판 · 조명탑 */
    k.B(32,8,1,0x0a0a0e,0,17,-54);canvasPlane(30,7,480,112,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 48px sans-serif';c.textAlign='center';c.fillText('9회말  2사 만루',w/2,50);c.fillStyle='#ff4a4a';c.font='bold 40px sans-serif';c.fillText('HOME 3  :  4 AWAY    S 2  B 3  O 2',w/2,98)},k.root,0,17,-53.4);
    FLOODS(k,[[-34,-30],[34,-30],[-34,16],[34,16]],26);
    const fl=[];for(let i=0;i<40;i++)fl.push(G(k,.12,.12,.04,0xffffff,-30+(i*13)%60,3+(i%5),-30));const ball=BALL(k,.18,0xf4f4f0,0,1.6,-12);
    k.ticks.push(T=>{const per=3.4,t=(T%per)/per;if(t<.5){const u=t/.5;ball.position.set(0,2.4-u*1.1,-12+u*24);pit.lL.rotation.x=-.9*(1-u);pit.aR.rotation.x=-2.8*(1-u)+1}else{ball.position.set(0,-9,0);pit.aR.rotation.x=.3}
      st.rotation.z=t>.45&&t<.6?-1.6+(t-.45)*10:0;fl.forEach((f,i)=>f.visible=Math.sin(T*9+i*3.1)>.85)});GFIN(k)});

  /* ---- 끝내기 홈런 물세례 (3-4) ---- */
  W('bb_postgame_water',()=>{const k=init(GK('bb_postgame_water',60,50,30,0x347a3a,0x2a3a5a,0x14141a,'grass',{pos:[8,6,20],look:[0,2.2,-2]},{hemi:.65,sun:.35},0x101830,{x:0,y:0,z:12,yaw:0}));OPEN(k,['#080c1c','#16264e','#3a4a78']);FLOOR(k,150,130,0x347a3a);
    const dirt=k.M(new THREE.CircleGeometry(7,24),0xb88a5a,0,.02,0);dirt.rotation.x=-PI/2;k.B(1,.1,1,0xf4f4f0,0,.09,0,{ns:true});
    STAND(k,0,-32,90,0,-1,6,1,1.3,0,[0xf4f4f6,0xc8283a,0xf4d83a,0x3a6ae8],'jack');STAND(k,-34,-10,50,1,0,5,1,1.3,PI/2,PAL1,'jack');STAND(k,34,-10,50,-1,0,5,1,1.3,-PI/2,PAL1,'jack');
    k.sign('끝내기 홈런!  5 : 4',0,16,-37.5,18,2,'#ffd23f','#0a0a0e',70);FLOODS(k,[[-30,-26],[30,-26],[-30,14],[30,14]],24);
    /* 홈 플레이트 앞 선수들의 환호 인파 + 한가운데 영웅 */
    const ring=[];for(let i=0;i<14;i++){const a=i/14*PI*2,r=3.4+(i%2)*.5;const m=MAN(k,0xf4f4f6,0x14143a);m.g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.g.rotation.y=-a-PI/2;ring.push(m)}
    const hero=MAN(k,0xf4f4f6,0x14143a,{hair:0x151517});hero.g.position.set(0,0,0);
    /* 물통을 든 선수 + 물줄기 */
    const bucket=[];for(let j=0;j<3;j++){const g=new THREE.Group();g.position.set(-6+j*6,2.8,-5+j*2.5);k.root.add(g);bx(g,.8,.7,.8,0xe8803a,0,0,0);bucket.push(g)}
    const drops=[];for(let i=0;i<90;i++)drops.push(SPH(k,.09,0x9ad8ff,0,0,0,0x2a6a9a,.8));
    GCONF(k,{x:0,y:0,z:0,w:20,h:14,d:20,n:240});FW(k,-16,22,-24,0xffd23f,3.2,0);FW(k,16,24,-26,0xff4a6a,3.2,1.6);
    k.ticks.push(T=>{ring.forEach((m,i)=>{const w=Math.max(0,Math.sin(T*5+i));m.g.position.y=w*.5;m.aL.rotation.z=2.5;m.aR.rotation.z=-2.5});hero.g.position.y=.3+Math.abs(Math.sin(T*4))*.7;hero.aL.rotation.z=2.8;hero.aR.rotation.z=-2.8;
      bucket.forEach((b,j)=>{const ph=(T*.5+j/3)%1;b.rotation.z=ph<.5?ph*1.6:0});drops.forEach((d,i)=>{const j=i%3,t=((T*1.1+i*.173)%1),b=bucket[j];d.position.set(b.position.x+(6*j===0?-j*0:0)*t+(-b.position.x)*t*.9+Math.sin(i)*.4,b.position.y-t*t*1.5*3+(1-t)*.6,b.position.z+(-b.position.z)*t*.9);d.visible=(((T*.5+j/3)%1)<.5)})});GFIN(k)});

  /* ---- ⚾ 메이저리그 개막전 (4 · 웅장) ---- */
  W('bb_mlb_opening',()=>{const k=init(GK('bb_mlb_opening',110,100,50,0x347a3a,0x8ac0f0,0x14141a,'grass',{pos:[14,12,48],look:[0,5,-8]},{hemi:1,sun:.95},0x8ac0f0,{x:0,y:0,z:26,yaw:0}));OPEN(k,['#2a6ad8','#7ab8f0','#e0eef8']);FLOOR(k,260,220,0x3a8a40);
    for(let i=0;i<14;i++)k.B(110,.05,3.5,0x4aa04a,0,.02,-44+i*7,{ns:true});
    /* 거대한 국기 : 외야 전체를 덮는 천 (줄무늬 + 별판) */
    const flag=canvasPlane(54,28,540,280,(c,w,h)=>{for(let i=0;i<13;i++){c.fillStyle=i%2?'#f4f4f6':'#c8283a';c.fillRect(0,i*h/13,w,h/13+1)}c.fillStyle='#2a3a8a';c.fillRect(0,0,w*.4,h*7/13);c.fillStyle='#fff';for(let r=0;r<9;r++)for(let q=0;q<11;q++)if((r+q)%2===0){c.fillRect(8+q*w*.4/11.4,6+r*h*7/13/9.2,5,5)}},k.root,0,.08,-14,0);flag.rotation.x=-PI/2;flag.position.set(0,.08,-30);flag.rotation.z=0;
    /* 내야 · 베이스 */
    const dirt=k.M(new THREE.CircleGeometry(12,28),0xb88a5a,0,.1,8);dirt.rotation.x=-PI/2;k.B(1,.1,1,0xf4f4f0,0,.15,22,{ns:true});for(const [x,z] of[[-14,8],[0,-6],[14,8]])k.B(1,.12,1,0xf4f4f0,x,.16,z,{ns:true});
    /* 양 팀 선수단 베이스 라인 도열 */
    const T1=[],T2=[];for(let i=0;i<22;i++){T1.push({x:-9-i*1.1+0,z:20-i*1.2,yaw:PI*.3+PI,top:0xf4f4f6,bottom:0x14143a,cap:0x14143a});T2.push({x:9+i*1.1,z:20-i*1.2,yaw:-PI*.3+PI,top:0xc8283a,bottom:0xf4f4f6,cap:0xc8283a})}PEOPLE(k,T1,{anim:'still'});PEOPLE(k,T2,{anim:'still'});
    /* 마이크 앞 국가 제창자 + 군악대 + 어린이 */
    k.npc(0,18,PI,'preach',false,29,GKOUT(0xc8283a,0x2a2a3a,{jacket:null,skirt:true}));const band=[];for(let i=0;i<24;i++)band.push({x:-12+(i%12)*2.2,z:-2+Math.floor(i/12)*1.8,yaw:0,top:0x1a2a6a,bottom:0xf4f4f6,cap:0xf4f4f6});PEOPLE(k,band,{anim:'jack'});
    /* 사방 관중석 + 대형 전광판 + 조명탑 */
    STAND(k,0,-58,160,0,-1,9,2,1.4,0,PAL1);STAND(k,-62,-10,110,1,0,8,2,1.4,PI/2,PAL1);STAND(k,62,-10,110,-1,0,8,2,1.4,-PI/2,PAL1);
    k.B(40,12,1.4,0x0a0a0e,0,26,-76);canvasPlane(38,10,570,150,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 74px sans-serif';c.textAlign='center';c.fillText('OPENING  DAY',w/2,80);c.fillStyle='#fff';c.font='bold 36px sans-serif';c.fillText('MAJOR LEAGUE  ·  새 시즌의 시작',w/2,130)},k.root,0,26,-75.2);
    FLOODS(k,[[-50,-60],[50,-60],[-62,24],[62,24]],34);
    /* 축하 비행 편대 + 연막 + 불꽃 + 풍선 */
    const jets=[];for(let i=0;i<5;i++){const g=new THREE.Group();k.root.add(g);bx(g,4,.5,.7,0x8a909a,0,0,0);bx(g,.6,.1,4,0x8a909a,-.4,0,0);bx(g,.6,.9,.1,0x8a909a,-1.8,.5,0);jets.push(g)}
    const trail=[];for(let i=0;i<5;i++)for(let j=0;j<12;j++)trail.push(SPH(k,.6,[0xc8283a,0xffffff,0x2a3a8a,0xffffff,0xc8283a][i],0,0,0,0x303030,.55));
    for(let i=0;i<6;i++)FW(k,-42+i*17,38+(i%2)*6,-60,[0xff4a6a,0x4ac8ff,0xffd23f,0xffffff][i%4],3.4,i*.6,8);
    for(let i=0;i<20;i++)SPH(k,1,[0xc8283a,0xf4f4f6,0x2a3a8a][i%3],-30+(i%10)*6.5,14+(i%4)*2,-52-(i>9?4:0),0x202020);
    GCONF(k,{x:0,y:0,z:0,w:80,h:30,d:60,n:300});
    k.ticks.push(T=>{jets.forEach((g,i)=>{const t=((T*.07+i*.012)%1),x=-110+t*220;g.position.set(x,32+(i%2)*1.6,-50+(i-2)*3.4);g.rotation.y=PI;for(let j=0;j<12;j++){const m=trail[i*12+j];m.position.set(x+4+j*3.4,32+(i%2)*1.6,-50+(i-2)*3.4);m.material.opacity=.55*(1-j/12)}})});GFIN(k)});

  /* ================================================================ 🏀 농구선수 ================================================================ */
  /* ---- 노을 야외 코트 (1-2) ---- */
  W('bk_streetcourt',()=>{const k=init(GK('bk_streetcourt',44,34,20,0x8a6a4a,0xc8785a,0x3a3a42,'asphalt',{pos:[10,6,22],look:[0,2.4,-4]},{hemi:.8,sun:.5},0xf0a070,{x:0,y:0,z:8,yaw:0}));OPEN(k,['#3a3a7a','#e8785a','#ffc888']);FLOOR(k,90,70,0x6a5a52);
    /* 코트 바닥 라인 */
    k.B(28,.03,15,0xb8603a,0,.03,-2,{ns:true});k.B(28,.04,.15,0xf4f4f0,0,.06,-9.5,{ns:true});k.B(28,.04,.15,0xf4f4f0,0,.06,5.5,{ns:true});k.B(.15,.04,15,0xf4f4f0,-14,.06,-2,{ns:true});k.B(.15,.04,15,0xf4f4f0,14,.06,-2,{ns:true});k.B(.15,.04,15,0xf4f4f0,0,.06,-2,{ns:true});
    for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*13,0,-2);k.root.add(g);bx(g,.3,6,.3,0x4a4a52,s*1.2,3,0);bx(g,.1,2.2,3.2,0xf4f4f6,s*.5,5.6,0);bx(g,.08,.9,1.4,0xe8403a,s*.46,5.4,0);const r=new THREE.Mesh(new THREE.TorusGeometry(.45,.04,6,16),new THREE.MeshLambertMaterial({color:0xff6a1a}));r.rotation.x=PI/2;r.position.set(s*-.3,5.2,0);g.add(r)}
    /* 철망 + 낙서 벽 */
    const fence=new THREE.Mesh(new THREE.BoxGeometry(44,7,.04),new THREE.MeshBasicMaterial({color:0x8a9ab0,transparent:true,opacity:.22,wireframe:true}));fence.position.set(0,3.5,9);k.root.add(fence);
    canvasPlane(26,7,520,140,(c,w,h)=>{c.fillStyle='#4a4a52';c.fillRect(0,0,w,h);for(let i=0;i<14;i++){c.fillStyle=['#ffd23f','#ff4a6a','#4ac8ff','#6aff8a','#c86aff'][i%5];c.font='bold '+(40+(i*7)%40)+"px 'Malgun Gothic',sans-serif";c.fillText(['HOOP','DREAM','3점슛','MVP','NO.23','농구'][i%6],10+(i*83)%440,40+((i*47)%90))}},k.root,-8,3.5,-15,0);
    /* 사람들 */
    const bw=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a];for(let i=0;i<5;i++)k.npc(-6+i*3,2+(i%2)*2.5,PI*(i%2?.8:1.2),i%2?'wave':'idle',true,15+i,jersey(bw[i%4],0x14141a,{}));
    for(let i=0;i<4;i++)addNpc(k.o,-17+i*1.4,6,PI,{pose:'sit',age:15,male:true,outfit:jersey(bw[i],0x2a2a38,{})});k.B(6,.3,.8,0x6a4a2a,-14,.45,6.4,{ns:true});
    const hero=MAN(k,0xe8403a,0x14141a,{hair:0x151517});const bl=SPH(k,.24,0xe87a2a,0,1,0,0x602000);const sun=SPH(k,6,0xffd8a0,6,7,-34,0xffa040);
    for(let i=0;i<5;i++)k.M(new THREE.CylinderGeometry(.8,.9,6+(i%3)*2,6),0x6a3a2a,-20+i*10,3,-26);
    const bds=[];for(let i=0;i<6;i++)bds.push(G(k,.5,.12,.2,0x14141a,0,16+i%3,-30));
    k.ticks.push(T=>{const per=2.6,t=(T%per)/per;const x=-8+t*8.2;hero.g.position.set(x,Math.max(0,Math.sin(Math.max(0,(t-.55)/.45*PI))*1.8),-2);hero.g.rotation.y=PI/2;const air=t>.55;hero.aR.rotation.z=air?-2.9:-.3;hero.aL.rotation.z=air?-1.2:.3;hero.lL.rotation.x=Math.sin(T*10)*.7*(air?0:1);hero.lR.rotation.x=-Math.sin(T*10)*.7*(air?0:1);
      bl.position.set(t<.55?x+.5:x+.5-(t-.55)*0+0,t<.55?.3+Math.abs(Math.sin(T*8))*.9:1.6+Math.sin((t-.55)/.45*PI)*1.9+(t-.55)*5,-2);if(t>.8)bl.position.x=x+.5+ (t-.8)*10;
      bds.forEach((b,i)=>b.position.x=-20+((T*3+i*7)%44))});GFIN(k)});

  /* ---- 한밤 체육관 자유투 (2-3) ---- */
  W('bk_freethrow',()=>{const k=init(GK('bk_freethrow',40,34,16,0xc8a068,0x16181e,0x0a0a0e,'wood',{pos:[11,4.6,16],look:[0,3,-6]},{hemi:.28,sun:.1},0x0a0a0e,{x:0,y:0,z:8,yaw:PI}));
    /* 코트 · 라인 · 골대 */
    k.B(.15,.04,20,0xf4f4f0,-9,.03,-2,{ns:true});k.B(.15,.04,20,0xf4f4f0,9,.03,-2,{ns:true});k.B(18,.04,.15,0xf4f4f0,0,.03,-12,{ns:true});k.B(18,.04,.15,0xf4f4f0,0,.03,4,{ns:true});k.B(5,.04,.15,0xf4f4f0,0,.03,-3,{ns:true});
    const hp=new THREE.Group();hp.position.set(0,0,-13);k.root.add(hp);bx(hp,.3,3.5,.3,0x4a4a52,0,1.75,-1.2);bx(hp,.2,3.4,.2,0x6a6e76,0,3.4,-1);bx(hp,2.1,1.4,.1,0xf4f4f6,0,4,-.9);bx(hp,.9,.7,.06,0xe8403a,0,3.8,-.82);const rim=new THREE.Mesh(new THREE.TorusGeometry(.5,.04,6,16),new THREE.MeshLambertMaterial({color:0xff6a1a}));rim.rotation.x=PI/2;rim.position.set(0,3.5,-.4);hp.add(rim);
    const net=new THREE.Mesh(new THREE.CylinderGeometry(.5,.28,.6,10,1,true),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,wireframe:true}));net.position.set(0,3.2,-.4);hp.add(net);
    /* 어두운 관중석(빈 좌석) + 한 줄기 스포트라이트 */
    for(let r=0;r<5;r++)k.B(40,.4+r*.5,1.4,0x1a1c24,0,.2+r*.25,-16-r*1.4,{ns:true});k.B(.3,.06,20,0xc8a068,0,.2,0,{ns:true});
    const cone=GBEAM(k,0,8,-1.5,0xfff4d8,16,5.4);cone.material.opacity=.2;const sp=new THREE.SpotLight(0xfff4e0,1.6,40,.5,.5);sp.position.set(0,15,0);sp.target.position.set(0,0,-2);k.root.add(sp);k.root.add(sp.target);
    const hero=MAN(k,0xe8403a,0x14141a,{hair:0x151517});hero.g.position.set(0,0,-2.8);const ball=SPH(k,.24,0xe87a2a,0,1.4,-2.4,0x602000);
    k.npc(11,-3,-PI/2,'idle',true,52,jersey(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a}));k.B(1,.1,1,0x8a8a92,10,.3,2,{ns:true});
    canvasPlane(10,.8,400,32,(c,w,h)=>{c.fillStyle='#16181e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText('연속 자유투 성공  ·  새벽 개인 훈련',w/2,24)},k.root,0,8.8,-15.6,0);
    const dust=[];for(let i=0;i<40;i++)dust.push(G(k,.04,.04,.04,0xffffff,0,0,0));
    k.ticks.push(T=>{const per=3.2,t=(T%per)/per;if(t<.25){hero.aR.rotation.x=-1.2+t*2;hero.aL.rotation.x=-1.2+t*2;ball.position.set(0,1.2+Math.sin(t/.25*PI)*.3,-2.4)}
      else if(t<.7){const u=(t-.25)/.45;hero.aR.rotation.x=-2.8+u*1.2;hero.aL.rotation.x=-2.8+u*1.2;hero.g.position.y=Math.sin(Math.min(1,u*2)*PI)*.1;ball.position.set(0,1.8+Math.sin(u*PI)*2.6+(3.3-1.8)*u,-2.4-u*10.5)}
      else{const u=(t-.7)/.3;ball.position.set(0,3.3-u*3,-12.9+u*.1);hero.aR.rotation.x=-.4;hero.aL.rotation.x=-.4}
      net.scale.y=t>.68&&t<.78?1.25:1;dust.forEach((d,i)=>d.position.set(Math.sin(T*.2+i)*3,2+((i*.7+T*.3)%12),-2+Math.cos(T*.3+i*2)*3))});GFIN(k)});

  /* ---- 작전 타임 (3-4) ---- */
  W('bk_timeout',()=>{const k=init(GK('bk_timeout',56,42,22,0xc8a068,0x1a1c2a,0x0a0a12,'wood',{pos:[8,6,20],look:[0,2.2,-4]},{hemi:.7,sun:.3},0x1a1c2a,{x:0,y:0,z:10,yaw:PI}));
    k.B(10,.04,.3,0xf4f4f0,-14,.03,-8,{ns:true});k.M(new THREE.CircleGeometry(4,24),0x6a3a8a,0,.03,-4,0x2a1a3a).rotation.x=-PI/2;
    STAND(k,0,-22,52,0,-1,8,.6,1.1,0,PAL1,'jack');STAND(k,-27,0,36,1,0,5,.6,1.1,PI/2,PAL1,'jack');STAND(k,27,0,36,-1,0,5,.6,1.1,-PI/2,PAL1,'jack');
    k.B(14,5,1.2,0x0a0a0e,0,17,-30);canvasPlane(13,4,260,80,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('4쿼터  00:41',w/2,34);c.fillStyle='#ff4a4a';c.fillText('HOME 88 : 90 AWAY   TIMEOUT',w/2,68)},k.root,0,17,-29.3);
    /* 벤치 + 벤치 선수 + 가운데 모인 선수 원 + 감독 */
    k.B(12,.2,1.2,0x2a2a3a,-12,.7,9,{ns:true});for(let i=0;i<6;i++)addNpc(k.o,-16+i*2,8.8,PI,{job:'농구선수',tint:true,pose:'sit',age:23+i,male:true,outfit:jersey(0x6a2a8a,0xf4d83a,{})});
    const ring=[];for(let i=0;i<5;i++){const a=i/5*PI*2+.3;const m=MAN(k,0x6a2a8a,0xf4d83a,{hair:[0x151517,0x2b1d14][i%2]});m.g.position.set(Math.cos(a)*2.2,0,Math.sin(a)*2.2);m.g.rotation.y=-a-PI/2;ring.push(m)}
    const coach=MAN(k,0x2a2a3a,0x14141a,{hair:0x8a8a92});coach.g.position.set(0,0,0);coach.g.rotation.y=PI*.2;const board=bx(coach.g,.9,.6,.06,0xf4f4f0,0,1.4,.4);
    k.B(.3,.4,.3,0x6a4a2a,6,.5,2);for(let i=0;i<5;i++)k.B(.5,.3,.5,[0xf4f4f0,0xf4d83a][i%2],-2.5+i*1.4,.2,4,{ns:true});
    for(let i=0;i<8;i++)addNpc(k.o,-22+i*3,-2+(i%2)*.5,0,{pose:i%2?'wave':'idle',age:20,male:false,outfit:GKOUT(0xe8403a,0xf4f4f6,{skirt:true})});
    const cam=[];for(let i=0;i<4;i++)cam.push(G(k,.12,.12,.04,0xffffff,-20+i*13,3,-12));
    k.lamp(0,12,0,0xffe8c8,1,40);for(const [x,z] of[[-15,-10],[15,-10]]){const b=GBEAM(k,x,12,z,0xfff0d0,12,2.8);b.rotation.z=x>0?.3:-.3}
    k.ticks.push(T=>{ring.forEach((m,i)=>{m.aL.rotation.x=-.4+Math.sin(T*3+i)*.3;m.aR.rotation.x=-.4;m.g.position.y=Math.max(0,Math.sin(T*4+i))*.04});coach.aR.rotation.x=-1.2+Math.sin(T*2.4)*.7;board.rotation.z=Math.sin(T*2)*.1;cam.forEach((c,i)=>c.visible=Math.sin(T*8+i*2.3)>.9)});GFIN(k)});

  /* ---- 버저비터 (3-4) ---- */
  W('bk_buzzer_beater',()=>{const k=init(GK('bk_buzzer_beater',60,46,24,0xc8a068,0x1a1c2a,0x0a0a12,'wood',{pos:[11,6,22],look:[0,3.6,-8]},{hemi:.65,sun:.3},0x1a1c2a,{x:0,y:0,z:12,yaw:0}));
    for(const s of[-1,1])k.B(.15,.04,30,0xf4f4f0,s*10,.03,-8,{ns:true});k.B(20,.04,.15,0xf4f4f0,0,.03,-18,{ns:true});k.M(new THREE.CircleGeometry(4,24),0x2a4a8a,0,.03,-12,0x101a30).rotation.x=-PI/2;
    STAND(k,0,-26,56,0,-1,9,.6,1.1,0,PAL1,'jack');STAND(k,-30,-6,50,1,0,6,.6,1.1,PI/2,PAL1,'jack');STAND(k,30,-6,50,-1,0,6,.6,1.1,-PI/2,PAL1,'jack');
    const hp=new THREE.Group();hp.position.set(0,0,-20);k.root.add(hp);bx(hp,.3,3.5,.3,0x4a4a52,0,1.75,-1.2);bx(hp,2.1,1.4,.1,0xf4f4f6,0,4.4,-.9);const rim=new THREE.Mesh(new THREE.TorusGeometry(.5,.04,6,16),new THREE.MeshLambertMaterial({color:0xff6a1a}));rim.rotation.x=PI/2;rim.position.set(0,3.9,-.4);hp.add(rim);
    const ledf=[];for(let i=0;i<16;i++){const a=i/16*PI*2;ledf.push(G(k,.14,.14,.1,0xff2a2a,Math.cos(a)*1.2,4.4+Math.sin(a)*.8,-20.9))}
    k.B(7,2.4,.6,0x0a0a0e,0,11,-26);const clk=canvasPlane(6.4,2,256,80,()=>{},k.root,0,11,-25.6,0);const ctx=clk.material.map.image.getContext('2d');const dr=t=>{ctx.fillStyle='#0a0a0e';ctx.fillRect(0,0,256,80);ctx.fillStyle='#ff2a2a';ctx.font='bold 64px monospace';ctx.textAlign='center';ctx.fillText('0.'+String(Math.max(0,t)).padStart(2,'0'),128,62);clk.material.map.needsUpdate=true};dr(30);
    /* 공중에 뜬 공 · 점프 슛 · 수비수 · 얼어붙은 선수 */
    const sh=MAN(k,0xf4f4f6,0x14143a,{hair:0x151517});const df=MAN(k,0x3a6ae8,0xf4f4f6);const ball=SPH(k,.24,0xe87a2a,0,2,-8,0x602000);
    const fr=[];for(let i=0;i<8;i++){const m=MAN(k,i%2?0xf4f4f6:0x3a6ae8,i%2?0x14143a:0xf4f4f6);m.g.position.set(-8+i*2.4,0,-12+(i%3)*3);m.g.rotation.y=PI;m.aL.rotation.z=2.6;m.aR.rotation.z=-2.6;fr.push(m)}
    for(let i=0;i<6;i++)addNpc(k.o,-14+i*2.4,2,PI,{job:'농구선수',tint:true,pose:'wave',age:30,male:true,outfit:jersey(0xf4f4f6,0x14143a,{})});k.B(16,.2,1,0x2a2a3a,0,.7,3,{ns:true});
    const flash=[];for(let i=0;i<50;i++)flash.push(G(k,.12,.12,.04,0xffffff,-26+(i*11)%52,2+(i%7)*1.4,-24));const rot=[];for(let i=0;i<4;i++){const b=GBEAM(k,-18+i*12,16,-6,0xff4a4a,14,1.8);rot.push(b)}
    k.ticks.push(T=>{const per=4,t=(T%per)/per;const u=Math.min(1,t/.7),left=Math.round(30*(1-u)*(1-u*.0));dr(Math.max(0,Math.ceil(30*(1-u))-1<0?0:Math.ceil(30*(1-u))-1));
      sh.g.position.set(0,Math.sin(Math.min(1,t/.35)*PI)*.8,-3);sh.aL.rotation.x=sh.aR.rotation.x=-2.6;df.g.position.set(.6,Math.sin(Math.min(1,t/.35)*PI)*.7,-4.4);df.g.rotation.y=PI;df.aL.rotation.z=2.9;
      if(t<.8){ball.position.set(0,2.8+Math.sin(u*PI)*4,-3-u*17)}else{ball.position.set(0,3.9-(t-.8)*8,-20)}
      const win=t>.8;ledf.forEach((l,i)=>l.visible=win?Math.floor(T*10+i)%2===0:true);flash.forEach((f,i)=>f.visible=win?Math.sin(T*14+i)>.4:Math.sin(T*6+i*3)>.97);rot.forEach((b,i)=>b.rotation.z=Math.sin(T*2+i)*.5);fr.forEach((m,i)=>m.g.position.y=win?Math.max(0,Math.sin(T*8+i))*.6:0)});GFIN(k)});

  /* ---- 🏀 올스타 덩크 콘테스트 (4 · 웅장) ---- */
  W('bk_allstar_dunk',()=>{const k=init(GK('bk_allstar_dunk',110,80,46,0x2a2a38,0x0a0a14,0x0a0a12,'wood',{pos:[16,12,40],look:[0,6,-10]},{hemi:.55,sun:.3},0x06060e,{x:0,y:0,z:20,yaw:PI}));
    /* LED 코트 바닥 + 중앙 로고 */
    const led=canvasPlane(54,32,540,320,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'#ffd23f');g.addColorStop(.5,'#d8402a');g.addColorStop(1,'#3a0a4a');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);c.beginPath();c.arc(w/2,h/2,70,0,7);c.stroke();c.fillStyle='#fff';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText('ALL-STAR',w/2,h/2+18)},k.root,0,.05,-6,0);led.rotation.x=-PI/2;led.position.set(0,.06,-6);
    /* 거대한 다단 관중석 (사방) + 박스석 + 대형 큐브 전광판 */
    STAND(k,0,-34,100,0,-1,12,.6,1.3,0,PAL1);STAND(k,-34,-6,64,1,-0,0,.6,1.3,PI/2,PAL1);STAND(k,-34,-2,60,-1,0,9,.6,1.3,PI/2,PAL1);STAND(k,34,-2,60,1,0,9,.6,1.3,-PI/2,PAL1);
    k.B(.1,.1,.1,0,0,0,0,{ns:true});const cube=new THREE.Group();cube.position.set(0,30,-6);k.root.add(cube);bx(cube,14,7,14,0x0a0a0e,0,0,0);
    const scr=canvasPlane(13.6,6.4,272,128,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('SLAM DUNK CONTEST',w/2,56);c.fillStyle='#fff';c.font='bold 26px sans-serif';c.fillText('올스타 덩크 콘테스트',w/2,98)},cube,0,0,7.1,0);scr.position.set(0,0,7.1);
    /* 덩크 소품: 골대 + 자동차 위로 */
    const hp=new THREE.Group();hp.position.set(0,0,-20);k.root.add(hp);bx(hp,.4,5,.4,0x4a4a52,0,2.5,-1.4);bx(hp,3,1.9,.12,0xf4f4f6,0,6.2,-1);bx(hp,1.2,.9,.06,0xe8403a,0,5.9,-.92);const rim=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,6,16),new THREE.MeshLambertMaterial({color:0xff6a1a}));rim.rotation.x=PI/2;rim.position.set(0,5.6,-.4);hp.add(rim);
    const car=new THREE.Group();car.position.set(0,0,-12);k.root.add(car);bx(car,2.4,.9,5,0xe8403a,0,.7,0);bx(car,2,.7,2.6,0x1a2a3a,0,1.45,-.2);for(const [x,z] of[[-1.2,-1.6],[1.2,-1.6],[-1.2,1.6],[1.2,1.6]])bx(car,.3,.8,.8,0x14141a,x,.4,z);
    const dunker=MAN(k,0xffd23f,0x2a2a3a,{hair:0x151517});const ball=SPH(k,.24,0xe87a2a,0,1,0,0x602000);
    /* 심사위원 테이블 + 점수판 */
    k.B(22,1,2,0x2a2a38,0,.5,12);const judges=[];for(let i=0;i<5;i++){addNpc(k.o,-8+i*4,13.6,PI,{pose:'sit',age:40+i*4,male:i%2===0,outfit:jersey(0x2a2a3a,0x14141a,{jacket:0x2a2a3a})});judges.push(G(k,1.4,1.6,.12,0xffd23f,-8+i*4,2,11.4))}
    /* 레이저 · 빔 · 폭죽 · 꽃가루 · 불기둥 */
    const lasers=[];for(let i=0;i<12;i++){const b=GBEAM(k,-40+i*7.4,26,-24,[0xff4a6a,0x4ac8ff,0xffd23f,0x6aff8a][i%4],34,1.6);b.material.opacity=.2;lasers.push(b)}
    for(let i=0;i<4;i++)FW(k,-30+i*20,24+(i%2)*6,-26,[0xff4a6a,0x4ac8ff,0xffd23f,0xffffff][i],3,i*.7,8);GCONF(k,{x:0,y:0,z:-6,w:80,h:32,d:50,n:360});
    const fl=[];for(const x of[-22,22]){for(let j=0;j<3;j++)fl.push(SPH(k,1,0xff8a2a,x,1+j*1.2,-24,0xff6a1a,.8))}
    const fo=[];for(let i=0;i<100;i++)fo.push(G(k,.14,.14,.04,0xffffff,-45+(i*11)%90,3+(i%9)*2.2,-30));
    k.ticks.push(T=>{const per=5,t=(T%per)/per;let x,y,z;if(t<.2){x=-26+t/.2*8;y=Math.abs(Math.sin(t*50))*.3;z=0}else if(t<.8){const u=(t-.2)/.6;x=-18+u*18;y=Math.sin(Math.min(1,u*1.2)*PI*.9)*6.4;z=-3-u*10;if(u>.97)y=Math.max(y,5.5)}else{const u=(t-.8)/.2;x=0;y=Math.max(0,5.5*(1-u));z=-13}
      dunker.g.position.set(x,y,z);dunker.g.rotation.y=t<.2?PI/2:-PI*.5-.3;const air=t>.3&&t<.82;dunker.aR.rotation.z=air?-3.1:-.4;dunker.aL.rotation.x=air?-1:.4;dunker.lL.rotation.x=air?-.9:Math.sin(T*9)*.5;dunker.lR.rotation.x=air?.5:-Math.sin(T*9)*.5;
      if(t>.2&&t<.82)ball.position.set(x,y+1.7,z);else if(t>=.82)ball.position.set(0,5.4-(t-.82)*30,-20.2);else ball.position.set(x,.35+Math.abs(Math.sin(T*8))*.8,z);
      judges.forEach((j,i)=>j.visible=t>.82&&(i+Math.floor(T*4))%7!==6||t<=.82&&Math.sin(T*3+i)>-.3);lasers.forEach((b,i)=>{b.rotation.z=Math.sin(T*1.2+i)*.7;b.rotation.x=Math.cos(T*.9+i)*.3});fl.forEach((f,i)=>{const on=t>.8;f.visible=on&&Math.sin(T*18+i)>-.7});fo.forEach((f,i)=>f.visible=Math.sin(T*10+i*2)>.88);cube.rotation.y=Math.sin(T*.3)*.15});GFIN(k)});

  /* ================================================================ 🏊 수영선수 ================================================================ */
  const WATER=0x3aa8e8;
  const LANES=(k,x0,x1,z0,n,gap,y,len)=>{for(let i=0;i<=n;i++){const z=z0+i*gap;for(let j=0;j<Math.floor((x1-x0)/.8);j++)k.M(new THREE.SphereGeometry(.11,6,4),[0xe8403a,0xf4f4f6,0x3a6ae8][(j>>1)%3],x0+j*.8,y,z)}};
  const SWIM=(k,top,bottom,sk)=>{const m=MAN(k,top,bottom,{skin:sk});m.g.rotation.x=PI/2;m.g.rotation.y=0;return m};
  /* 수영하는 사람 한 명을 매 프레임 움직이는 도우미: x 속도·팔 돌리기·물보라 */
  const STROKE=(m,T,sp,ph)=>{m.aL.rotation.x=-T*sp+ph;m.aR.rotation.x=-T*sp+ph+PI;m.lL.rotation.x=Math.sin(T*sp*2+ph)*.35;m.lR.rotation.x=-Math.sin(T*sp*2+ph)*.35};

  /* ---- 새벽 레인 (1) ---- */
  W('sw_dawn_lane',()=>{const k=init(GK('sw_dawn_lane',36,40,12,0xcfd8e0,0x9ab4d0,0x2a3a5a,'stone',{pos:[9,5,19],look:[0,.6,-6]},{hemi:.55,sun:.35},0xb8c8e0,{x:0,y:0,z:14,yaw:PI}));
    const pool=k.M(new THREE.BoxGeometry(22,.3,40),WATER,0,-.1,-2,0x0a2a4a,.85);pool.position.y=-.05;LANES(k,-11,11,-18,5,0,.04,0);
    for(let i=0;i<=5;i++){const z=-1;const rope=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,38),new THREE.MeshLambertMaterial({color:[0xe8403a,0xf4f4f6,0x3a6ae8][i%3]}));rope.position.set(-9+i*3.6,.08,-2);k.root.add(rope)}
    /* 커다란 창 + 새벽 하늘 */
    canvasPlane(34,8,64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a4a8a');g.addColorStop(.6,'#e8987a');g.addColorStop(1,'#ffd8a0');c.fillStyle=g;c.fillRect(0,0,w,h)},k.root,0,6,-19.8,0);for(let i=0;i<7;i++)k.B(.3,8,.3,0x2a3a5a,-15+i*5,6,-19.7,{ns:true});
    const ray=[];for(let i=0;i<5;i++){const b=GBEAM(k,-10+i*5,5,-19,0xffe0b0,10,1.2);b.rotation.x=.5;b.material.opacity=.08;ray.push(b)}
    /* 홀로 수영하는 선수 + 코치 + 시계 */
    const sw=SWIM(k,0x3a6ae8,0x14141a);sw.g.position.set(-5.4,.05,0);const wake=[];for(let i=0;i<14;i++)wake.push(SPH(k,.14,0xe8f6ff,0,.08,0,0x6a8aaa,.7));
    k.npc(-11.4,2,PI*.5,'preach',true,46,jersey(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a,cap:0x14141a}));k.B(.3,1.2,.3,0x14141a,-10.6,.6,-4,{ns:true});
    for(let i=0;i<4;i++)k.B(.9,.5,.6,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i],-14+i*0,.25,-12+i*1.5,{ns:true});k.B(22,.05,.5,0xe8e8f0,0,.03,19.2,{ns:true});
    canvasPlane(5,1.4,200,56,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font='bold 38px monospace';c.textAlign='center';c.fillText('05:42  1,500m',w/2,40)},k.root,12,5,-21.2,0);
    const mist=[];for(let i=0;i<10;i++)mist.push(SPH(k,3,0xf4f8ff,-14+(i%5)*7,.8,-12+Math.floor(i/5)*14,0xc8d8e8,.12));
    k.ticks.push(T=>{const x=-5.4+((T*1.1)%11)*0,z=((T*1.4)%36)-18;sw.g.position.set(-5.4,.05,-z*-1+0);sw.g.position.z=-18+((T*1.5)%36);sw.g.position.y=.04+Math.sin(T*5)*.03;STROKE(sw,T,4.2,0);sw.g.rotation.y=PI;sw.g.rotation.x=PI/2;
      const sz=sw.g.position.z;wake.forEach((w,i)=>{const t=(T*1.2+i/14)%1;w.position.set(-5.4+Math.sin(i*2)*.5*t,.06,sz-.6-t*2.5);w.material.opacity=.7*(1-t)});ray.forEach((b,i)=>b.material.opacity=.07+Math.sin(T*.6+i)*.03);mist.forEach((m,i)=>m.position.x=-14+(i%5)*7+Math.sin(T*.2+i)*1.5)});GFIN(k)});

  /* ---- 해외 전지훈련 리조트 풀 (2-3) ---- */
  W('sw_altitude_camp',()=>{const k=init(GK('sw_altitude_camp',70,56,26,0xe8d8b0,0x8ac0f0,0x2a5a7a,'sand',{pos:[14,8,26],look:[0,1.2,-6]},{hemi:1,sun:.95},0x8ac0f0,{x:0,y:0,z:14,yaw:PI}));OPEN(k,['#2a7ad8','#7ac0f0','#e8f4f8']);FLOOR(k,140,120,0xe8d8b0);
    /* 산과 바다가 보이는 풍경 */
    for(let i=0;i<5;i++)k.M(new THREE.ConeGeometry(16+(i%3)*5,22+(i%2)*10,5),[0x6a8a6a,0x7a9a7a,0x5a7a8a][i%3],-60+i*30,10,-60,0x0a1a0a);k.M(new THREE.PlaneGeometry(260,80),0x1a6aa0,0,.2,-50,0x061c30).rotation.x=-PI/2;
    /* 야외 50m 풀 */
    k.M(new THREE.BoxGeometry(34,.5,16),WATER,0,-.2,-4,0x0a3a5a,.9);k.B(36,.4,.5,0xf4f4f0,0,.05,-12.2,{ns:true});k.B(36,.4,.5,0xf4f4f0,0,.05,4.2,{ns:true});for(let i=0;i<=4;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(34,.1,.1),new THREE.MeshLambertMaterial({color:[0xe8403a,0xf4f4f6,0x3a6ae8][i%3]}));r.position.set(0,.06,-11+i*3.6);k.root.add(r)}
    const sws=[];for(let i=0;i<4;i++){const m=SWIM(k,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i],0x14141a);sws.push(m)}
    /* 야자수 · 파라솔 · 선베드 · 리조트 건물 */
    for(let i=0;i<8;i++){const x=-30+i*9,z=10+(i%2)*4;k.B(.4,7,.4,0x8a6a3a,x,3.5,z,{ns:true});for(let j=0;j<6;j++){const l=bx(k.root,4,.12,.8,0x3a9a4a,x+Math.cos(j)*1.8,7.2,z+Math.sin(j)*1.8);l.rotation.y=-j}}
    for(let i=0;i<5;i++){const x=-14+i*7;k.B(.12,2.6,.12,0xcfcfd8,x,1.3,8,{ns:true});k.M(new THREE.ConeGeometry(2.2,.8,8),[0xe8403a,0xf4d83a,0x3a8ae8,0x3aa86a,0xf4f4f6][i],x,2.8,8);k.B(1,.2,2.4,0xf4f4f6,x,.35,10.2,{ns:true})}
    k.B(30,10,10,0xf4ece0,-24,5,-30);for(let i=0;i<6;i++)k.B(1.6,2,.1,0x3a5a7a,-34+i*4,5,-24.9,{ns:true});k.sign('고지대 전지훈련 캠프',-24,11.4,-24.8,14,1.4,'#fff','#2a5a7a',34);
    /* 선수들 휴식 + 코치 + 스트레칭 */
    for(let i=0;i<4;i++)k.npc(-8+i*3.4,6.4,PI,i%2?'wave':'idle',i%3!==0,20+i,jersey([0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a][i],0x2a2a3a,{}));k.npc(14,6,PI*.9,'preach',true,43,jersey(0xf4f4f6,0x2a2a3a,{cap:0x2a5a7a}));
    const sun=SPH(k,6,0xfff4c0,30,32,-70,0xffe080);const bird=[];for(let i=0;i<6;i++)bird.push(G(k,.5,.1,.2,0xffffff,0,0,0));const spl=[];for(let i=0;i<20;i++)spl.push(SPH(k,.12,0xe8f6ff,0,0,0,0x6a8aaa,.7));
    k.ticks.push(T=>{sws.forEach((m,i)=>{const sp=1.2+i*.12,z=-9.4+i*3.6;m.g.position.set(-17+((T*sp*3+i*8)%34),.05+Math.sin(T*5+i)*.02,z);m.g.rotation.set(PI/2,-PI/2,0);STROKE(m,T,4+i*.3,i)});spl.forEach((s,i)=>{const t=(T*1.2+i/20)%1,m=sws[i%4];s.position.set(m.g.position.x-.8-t*.8,.1+Math.sin(t*PI)*.5,m.g.position.z+Math.sin(i*5)*.3);s.material.opacity=.7*(1-t)});bird.forEach((b,i)=>b.position.set(-40+((T*4+i*14)%90),20+Math.sin(T+i)*3,-30-i*3))});GFIN(k)});

  /* ---- 출발대 (3) ---- */
  W('sw_start_block',()=>{const k=init(GK('sw_start_block',50,40,16,0xcfd8e0,0x1a2a46,0x0a1a2a,'stone',{pos:[8,3.6,18],look:[0,1.6,-6]},{hemi:.6,sun:.4},0x0a1a2a,{x:0,y:0,z:12,yaw:PI}));
    k.M(new THREE.BoxGeometry(40,.5,30),WATER,0,-.3,-10,0x0a2a4a,.9);k.B(40,.5,3,0xe8e8f0,0,.05,5.5,{ns:true});
    /* 출발대 6개 + 선수 6명 웅크림 */
    const sw=[];for(let i=0;i<6;i++){const x=-12.5+i*5,b=new THREE.Group();b.position.set(x,0,4.2);k.root.add(b);bx(b,1.4,1.2,1.1,0x2a2a32,0,.6,0);bx(b,1.4,.12,1.1,[0xe8403a,0xf4f4f6,0x3a6ae8][i%3],0,1.24,.05);bx(b,.12,.6,.12,0xf4d83a,.6,1.3,-.5);
      const m=MAN(k,0x14143a,0x14143a);m.g.position.set(x,1.3,4.2);m.g.rotation.y=PI;m.g.rotation.x=.55;m.aL.rotation.x=-1.6;m.aR.rotation.x=-1.6;m.lL.rotation.x=-.9;m.lR.rotation.x=-.9;sw.push(m);
      canvasPlane(1.6,.8,64,32,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText(String(i+1),w/2,24)},k.root,x,2.6,2.2,0)}
    for(let i=0;i<7;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,28),new THREE.MeshLambertMaterial({color:[0xe8403a,0xf4f4f6,0x3a6ae8][i%3]}));r.position.set(-15+i*5,.06,-8);k.root.add(r)}
    /* 심판 + 시계 + 관중 + 전광판 */
    k.npc(-20,3,-PI/2,'preach',true,47,jersey(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6}));k.npc(20,3,PI/2,'idle',true,44,jersey(0xf4f4f6,0xf4f4f6,{jacket:0xf4f4f6}));
    STAND(k,0,-30,56,0,-1,7,1,1.1,0,PAL1,'wave');
    k.B(30,6,1,0x0a0a0e,0,11,-36);canvasPlane(29,5,580,100,(c,w,h)=>{c.fillStyle='#0a0a0e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 44px sans-serif';c.textAlign='center';c.fillText('남자 100m 자유형 결승',w/2,56);c.fillStyle='#fff';c.font='bold 28px sans-serif';c.fillText('Take your marks…',w/2,88)},k.root,0,11,-35.4,0);
    const lamp=[];for(let i=0;i<6;i++)lamp.push(G(k,.5,.12,.1,0xff2a2a,-12.5+i*5,3.4,2.2));const sb=SPH(k,.3,0xfff4d0,0,8,6,0xfff4d0);const fl=[];for(let i=0;i<40;i++)fl.push(G(k,.1,.1,.04,0xffffff,-26+(i*13)%52,2+(i%6)*1.4,-26));
    k.ticks.push(T=>{const per=7,t=(T%per)/per;const go=t>.62;sw.forEach((m,i)=>{if(!go){m.g.position.y=1.3;m.g.rotation.x=.55+Math.sin(T*2+i)*.03}else{const u=Math.min(1,(t-.62)/.2),v=(i%3)*.01;m.g.position.set(-12.5+i*5,1.3+Math.sin(u*PI)*1.2-u*1.4,4.2-u*7-v);m.g.rotation.x=.55+u*1.1}});lamp.forEach(l=>l.visible=go?false:Math.floor(T*2)%2===0||t>.5);fl.forEach((f,i)=>f.visible=go&&Math.sin(T*18+i)>.5)});GFIN(k)});

  /* ---- 오픈워터 (3-4) ---- */
  W('sw_open_water',()=>{const k=init(GK('sw_open_water',100,70,30,0x3aa8e8,0x8ac0f0,0x2a6a9a,'sand',{pos:[16,9,32],look:[0,0,-14]},{hemi:1,sun:.9},0x8ac0f0,{x:0,y:0,z:14,yaw:PI}));OPEN(k,['#e8885a','#f4c898','#c8e4f0']);
    const sea=k.M(new THREE.PlaneGeometry(300,260),0x0e4a80,0,0,-20,0x061c30);sea.rotation.x=-PI/2;const glit=[];for(let i=0;i<70;i++)glit.push(G(k,1.2,.03,.2,0xfff4d0,-60+(i*37)%120,.06,-70+(i*23)%90));
    const sun=SPH(k,7,0xffe0a0,0,6,-80,0xffa050);for(let i=0;i<4;i++)k.M(new THREE.ConeGeometry(14+i*4,10+(i%2)*6,5),0x4a6a6a,-70+i*45,4,-90,0x0a1a1a);
    /* 해변 · 관중 · 피니시 아치 */
    k.B(120,1,14,0xe8d8a8,0,.2,32);STAND(k,0,26,100,0,1,1,.6,0,PI,PAL1);STAND(k,0,28,100,0,1,1,.6,0,PI,PAL1);for(let i=0;i<6;i++)k.flag(-40+i*16,24,'#fff','#2a5a9a',6);
    const arch=new THREE.Group();arch.position.set(0,0,22);k.root.add(arch);bx(arch,.5,7,.5,0xf4f4f6,-6,3.5,0);bx(arch,.5,7,.5,0xf4f4f6,6,3.5,0);bx(arch,12.6,1.2,.5,0xe8403a,0,7,0);k.sign('FINISH',0,7.1,22.3,10,1,'#fff','#e8403a',40);
    /* 부표 코스 + 선두 그룹 수영 + 보트 + 카약 + 헬기 */
    const bu=[];for(let i=0;i<10;i++)bu.push(SPH(k,.9,i%2?0xff7a1a:0xffd23f,-26+i*6,.3,-6-Math.abs(Math.sin(i))*20,0x602000));for(let i=0;i<10;i++)k.B(.06,3,.06,0xf4f4f0,-26+i*6,1.5,-6-Math.abs(Math.sin(i))*20,{ns:true});
    const sws=[];for(let i=0;i<14;i++){const m=SWIM(k,[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xf4f4f6][i%5],0x14141a);sws.push(m)}
    const boat=new THREE.Group();boat.position.set(-10,0,-14);k.root.add(boat);bx(boat,3,1,8,0xf4f4f6,0,.4,0);bx(boat,1.6,1.2,2.4,0xe8403a,0,1.4,1);const kay=[];for(let i=0;i<4;i++){const g=new THREE.Group();k.root.add(g);bx(g,.8,.3,3.6,[0xffd23f,0xe8403a][i%2],0,.15,0);const pd=bx(g,.1,.1,2.2,0x2a2a32,0,.6,0);kay.push({g,pd})}
    const heli=new THREE.Group();k.root.add(heli);bx(heli,3.2,1.2,1.4,0xc8283a,0,0,0);bx(heli,3,.3,.3,0xc8283a,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);bx(rot,8,.05,.3,0x2a2a2a,0,0,0);bx(rot,.3,.05,8,0x2a2a2a,0,0,0);
    const wk=[];for(let i=0;i<30;i++)wk.push(SPH(k,.14,0xe8f6ff,0,.08,0,0x6a8aaa,.7));
    k.ticks.push(T=>{const lead=((T*1.6)%90)-40;sws.forEach((m,i)=>{const a=(i%5)*1.1-2.2,b=Math.floor(i/5)*-2.2;m.g.position.set(-38+((T*1.7+i*.1)%86),.06+Math.sin(T*4+i)*.03,-4+a*1.2+b-Math.sin((T*1.7)*.07)*2);m.g.rotation.set(PI/2,-PI/2,0);STROKE(m,T,4+i*.1,i)});
      wk.forEach((w,i)=>{const m=sws[i%14],t=(T*1.2+i/30)%1;w.position.set(m.g.position.x-1-t*2,.08,m.g.position.z+Math.sin(i)*.3);w.material.opacity=.7*(1-t)});
      boat.position.x=-38+((T*1.8)%86);boat.rotation.y=PI/2;kay.forEach((kk,i)=>{kk.g.position.set(-36+((T*1.65+i*3)%86),.1,-11-i*1.6);kk.g.rotation.y=PI/2;kk.pd.rotation.z=Math.sin(T*4+i)*.5});heli.position.set(-30+((T*3)%80),16,-24);rot.rotation.y=T*20;bu.forEach((b,i)=>b.position.y=.3+Math.sin(T*1.3+i)*.2);glit.forEach((g,i)=>g.visible=Math.sin(T*1.4+i*1.3)>0)});GFIN(k)});

  /* ---- 🌐 세계 신기록 돔 (4-5 · 웅장) ---- */
  W('sw_world_record',()=>{const k=init(GK('sw_world_record',120,96,48,0xcfd8e0,0x0a0e1c,0x06080e,'stone',{pos:[14,12,44],look:[0,2,-14]},{hemi:.5,sun:.25},0x06080e,{x:0,y:0,z:26,yaw:PI}));
    k.M(new THREE.BoxGeometry(60,.6,54),0x2aa0e0,0,-.3,-12,0x0a4a8a,.92);const wl=[];for(let i=0;i<=8;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,52),new THREE.MeshLambertMaterial({color:[0xe8403a,0xf4f4f6,0x3a6ae8][i%3]}));r.position.set(-24+i*6,.1,-12);k.root.add(r)}
    /* 사방 거대한 관중석 */
    STAND(k,0,-44,130,0,-1,12,1,1.3,0,PAL1,'wave');STAND(k,-40,-12,70,1,0,10,1,1.3,PI/2,PAL1);STAND(k,40,-12,70,-1,0,10,1,1.3,-PI/2,PAL1);
    /* 거대 LED 월 : WORLD RECORD */
    k.B(80,18,1.4,0x06080e,0,26,-62);const led=canvasPlane(78,16,780,160,()=>{},k.root,0,26,-61.2,0);const lc=led.material.map.image.getContext('2d');const dr=T=>{lc.fillStyle='#06080e';lc.fillRect(0,0,780,160);lc.fillStyle='#ffd23f';lc.font='bold 82px sans-serif';lc.textAlign='center';lc.fillText('WORLD  RECORD',390,84);lc.fillStyle=Math.floor(T*3)%2?'#ff4a6a':'#ffffff';lc.font='bold 46px monospace';lc.fillText('46.52   -0.05',390,140);led.material.map.needsUpdate=true};dr(0);
    /* 세계신기록 라인(빛) + 선수 + 물살 */
    const wr=G(k,.5,.12,1.8,0xffd23f,-24+6,.5,-12);const sw=SWIM(k,0x14143a,0x14143a);const sw2=SWIM(k,0xe8403a,0x14141a);const sw3=SWIM(k,0x3a6ae8,0x14141a);const wk=[];for(let i=0;i<40;i++)wk.push(SPH(k,.18,0xe8f6ff,0,.08,0,0x6a8aaa,.7));
    for(let i=0;i<9;i++){k.B(5,1,2,0xe8e8f0,-24+i*6,.5,12.5,{ns:true})}
    /* 레이저 쇼 · 빔 · 불기둥 · 폭죽 · 꽃가루 */
    const ls=[];for(let i=0;i<16;i++){const b=GBEAM(k,-56+i*7.4,34,-40,[0xff4a6a,0x4ac8ff,0xffd23f,0x6aff8a,0xc86aff][i%5],48,1.2);b.material.opacity=.22;ls.push(b)}
    for(let i=0;i<6;i++)FW(k,-45+i*18,30+(i%2)*6,-40,[0xff4a6a,0x4ac8ff,0xffd23f,0xffffff][i%4],3.4,i*.6,8);GCONF(k,{x:0,y:0,z:-12,w:90,h:42,d:70,n:420});
    const pyro=[];for(const x of[-34,34]){for(let j=0;j<4;j++)pyro.push(SPH(k,1.1,0xff8a2a,x,1+j*1.4,12,0xff6a1a,.85))}
    /* 카메라맨 + 기자 + 코치 */
    for(let i=0;i<8;i++){const x=-26+i*7.4;k.B(.8,1.4,.8,0x2a2a32,x,.7,15);k.B(1.2,.8,1,0x14141a,x,1.8,15,{ns:true});addNpc(k.o,x,16.4,PI,{pose:'idle',age:30,male:i%2===0,outfit:jersey(0x2a2a3a,0x14141a,{})})}
    k.npc(-27,10,-PI*.2,'wave',true,44,jersey(0xf4f4f6,0x2a2a3a,{cap:0x14143a}));k.npc(27,10,PI*.2,'wave',false,38,jersey(0xf4f4f6,0x2a2a3a,{}));
    const flash=[];for(let i=0;i<120;i++)flash.push(G(k,.12,.12,.04,0xffffff,-60+(i*11)%120,3+(i%12)*3,-44));
    k.ticks.push(T=>{const per=9,t=(T%per)/per;const x=-24+6;const z=14-t*52;sw.g.position.set(-18,.06+Math.sin(T*5)*.03,-30+((t*52)%52)*-0-0);sw.g.position.z=14-t*52*1.02;sw.g.rotation.set(PI/2,PI,0);STROKE(sw,T,5.2,0);
      const lag=Math.max(0,.04+Math.sin(t*3)*.01);sw2.g.position.set(-6,.06,14-t*52*(1-.05)-lag);sw2.g.rotation.set(PI/2,PI,0);STROKE(sw2,T,4.8,1);sw3.g.position.set(6,.06,14-t*52*.93);sw3.g.rotation.set(PI/2,PI,0);STROKE(sw3,T,4.6,2);
      wr.position.set(-18,.5,14-t*52*1.0+(t>.96?0:0)+ (t<.9?0:0)-(1-1)*0+ (-0));wr.position.z=14-t*52*.99-.4;
      wk.forEach((w,i)=>{const tt=(T*1.4+i/40)%1,m=i%2?sw:(i%4?sw2:sw3);w.position.set(m.g.position.x+Math.sin(i*3)*.5,.1,m.g.position.z+1+tt*3);w.material.opacity=.7*(1-tt)});
      if(Math.floor(T*4)!==k._l){k._l=Math.floor(T*4);dr(T)}ls.forEach((b,i)=>{b.rotation.z=Math.sin(T*1.1+i*.6)*.8;b.rotation.x=Math.cos(T*.8+i)*.4});pyro.forEach((p,i)=>p.visible=t>.9&&Math.sin(T*18+i)>-.6);flash.forEach((f,i)=>f.visible=t>.88?Math.sin(T*16+i*1.7)>.2:Math.sin(T*5+i*2)>.985)});GFIN(k)});

  /* 장소 이름 */
  if(typeof PLACE_N!=='undefined')Object.assign(PLACE_N,{soc_youth_pitch:'새벽 유소년 훈련장',soc_tactics_board:'전술 분석실',soc_derby_tunnel:'더비 입장 터널',soc_rainy_match:'폭우 속 야간 경기',soc_wc_parade:'월드컵 귀국 카퍼레이드',bb_batting_cage:'야간 배팅 케이지',bb_dugout:'더그아웃',bb_clutch_bat:'9회말 만루 타석',bb_postgame_water:'끝내기 홈런 물세례',bb_mlb_opening:'메이저리그 개막전',bk_streetcourt:'노을 야외 코트',bk_freethrow:'한밤 자유투 연습',bk_timeout:'작전 타임',bk_buzzer_beater:'버저비터',bk_allstar_dunk:'올스타 덩크 콘테스트',sw_dawn_lane:'새벽 레인',sw_altitude_camp:'해외 전지훈련 리조트',sw_start_block:'출발대',sw_open_water:'오픈워터 대회',sw_world_record:'세계신기록 돔'});
})();
