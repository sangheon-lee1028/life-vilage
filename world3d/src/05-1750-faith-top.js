/* ===== ✝️ 목사 · 🪷 스님 4·5단계 전용 장면 (웅장하게 · 새로운 느낌) =====
 * 목사 4 담임 목사   : pastor_dawn      새벽 기도회 — 동이 트며 밝아지는 거대한 스테인드글라스, 촛불 수백 개, 엎드려 기도하는 성도들
 *                     pastor_cantata   성탄 칸타타 — 흰 가운 성가대 3단, 반짝이는 대형 트리와 별, 창밖에 내리는 눈
 * 목사 5 교단 총회장 : pastor_crusade   연합 대성회 — 밤 스타디움, 거대한 LED 십자가, 하늘로 솟는 빛기둥, 손을 든 군중 수천 명
 *                     pastor_dedication 새 성전 봉헌식 — 유리 돔 성전과 첨탑, 리본 커팅, 날아오르는 흰 비둘기, 꽃 아치
 * 스님 4 주지 스님   : monk_lantern     연등회 — 밤하늘을 덮은 연등 수백 개, 석탑, 연등 행렬, 코끼리 장엄등
 *                     monk_bell        구름바다 위 범종 — 산꼭대기 종각, 운해와 해돋이, 당목이 종을 치면 퍼지는 소리 고리
 * 스님 5 큰스님      : monk_dharma      대법회 — 거대한 황금 불상, 연꽃 좌대, 앉아서 법문을 듣는 수천 불자, 향 연기
 *                     monk_grotto      석굴 수행 — 돔 동굴 속 하얀 석불과 광배, 계단식 촛불, 입구로 드는 빛줄기와 떠도는 먼지
 * 주인공(목사·스님)이 서는 자리는 각 장면의 spot. 포즈는 77g-faith-aura-stages.js 의 FA_POSE. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const CYL=(k,r1,r2,h,c,x,y,z,em,seg)=>k.M(new THREE.CylinderGeometry(r1,r2,h,seg||20),c,x,y,z,em);
  const CONE=(k,r,h,c,x,y,z,em,seg)=>k.M(new THREE.ConeGeometry(r,h,seg||16),c,x,y,z,em);
  const LAMP=(k,c,i,d,x,y,z)=>{const l=new THREE.PointLight(c,i,d);l.position.set(x,y,z);k.root.add(l);return l};
  const W=fn=>{try{fn()}catch(e){console.warn('faith-top scene',e)}};
  /* 야외: GK 가 만든 벽 2개·걸레받이 2개를 숨기고, 뒤와 왼쪽에 하늘 그림(위→아래 색)을 세운다 */
  const OPEN=(k,top,bot,hills)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2);
    if(hills)for(let i=0;i<9;i++){const x=-k.W*1.2+i*k.W*.3,h=hills[1]*(.6+((i*7)%5)*.12);CONE(k,hills[1]*.9,h,hills[0],x,h/2-1,-k.D/2-k.D*.55-(i%3)*4,0,7)}};
  const ROBE=(c,s)=>GKOUT(c,c,{jacket:s||null});            // 성가대 가운 · 법복
  const MONK=()=>GKOUT(0x8a8a7a,0x8a8a7a,{jacket:0xb8742a});   // 회색 승복 + 가사
  const SUITW=c=>GKOUT(0xf4f4f6,c||0x2a2a3a,{jacket:c||0x2a2a3a});
  /* 촛불 여러 개 (흔들리는 불꽃) */
  const CANDLES=(k,pts,h)=>{const fl=pts.map(([x,y,z])=>{k.B(.09,h||.34,.09,0xf4f0e0,x,y+(h||.34)/2,z,{ns:true});return G(k,.07,.15,.07,0xffb84a,x,y+(h||.34)+.08,z)});
    k.ticks.push(T=>fl.forEach((f,i)=>{f.scale.y=.75+.45*Math.abs(Math.sin(T*7+i*1.9));f.scale.x=.9+.2*Math.sin(T*9+i)}))};
  /* 연등 하나 (연꽃 모양: 공 + 꽃잎 고리) */
  const LOTUS=(k,x,y,z,c,s)=>{s=s||1;const b=SPH(k,.32*s,c,x,y,z,c,.95);for(let i=0;i<6;i++){const a=i/6*PI*2;k.M(new THREE.SphereGeometry(.14*s,8,6),c,x+Math.cos(a)*.3*s,y-.16*s,z+Math.sin(a)*.3*s,c)}return b};

  /* ===================== ✝️ 새벽 기도회 ===================== */
  W(()=>{const k=init(GK('pastor_dawn',22,18,9,0x3a2a1e,0x1c1a2a,0x2a2030,'wood',{pos:[6.5,6.2,9],look:[0,3,-5.6]},{hemi:.3,sun:.06},0x05060e,{x:0,y:1,z:-9+.3+2.1,yaw:0}));const{B,zb}=k;
    /* 단상 · 강대상 */
    B(10,1,4.4,0x4a3020,0,.5,zb+2.2);B(10.2,.06,4.6,0x7a1a2a,0,1.03,zb+2.2,{ns:true});B(1.5,1.3,.7,0x5a3a22,0,1.65,zb+3.3);B(1.7,.08,.9,0x7a5232,0,2.33,zb+3.3,{ns:true});
    /* 거대한 스테인드글라스 (동이 트며 밝아진다) */
    const st={t:0};canvasPlane(8,8,400,400,(c,w,h)=>{const b=.45+.55*Math.max(0,Math.sin(st.t*.25));c.fillStyle='#0a0a14';c.fillRect(0,0,w,h);
      const cols=['#c8302a','#2a5ac8','#e8b83a','#3aa86a','#8a3ac8','#e86a3a'];const cx=w/2,cy=h/2;
      for(let r=0;r<6;r++)for(let i=0;i<12+r*4;i++){const a0=i/(12+r*4)*PI*2,a1=(i+1)/(12+r*4)*PI*2,r0=r*30+10,r1=r0+28;c.globalAlpha=b*(.55+.45*((i+r)%3)/2);c.fillStyle=cols[(i+r)%6];c.beginPath();c.arc(cx,cy,r1,a0,a1);c.arc(cx,cy,r0,a1,a0,true);c.fill()}
      c.globalAlpha=1;c.strokeStyle='#14141a';c.lineWidth=5;for(let r=0;r<7;r++){c.beginPath();c.arc(cx,cy,r*30+10,0,PI*2);c.stroke()}
      c.fillStyle=`rgba(255,240,200,${b})`;c.fillRect(cx-14,cy-150,28,300);c.fillRect(cx-90,cy-70,180,26)},k.root,0,5.2,zb+.12);const win=CPS[CPS.length-1];
    B(8.6,8.6,.2,0x2a2030,0,5.2,zb+.02,{ns:true});
    /* 창으로 비스듬히 드는 빛 */
    const beams=[];for(let i=0;i<5;i++){const m=GBEAM(k,-3+i*1.5,5,zb+4,0xffe0b0,10,1);m.rotation.x=-.5;beams.push(m)}
    /* 성도들: 앞쪽은 엎드려 기도, 뒤쪽은 서서 손을 모은다 */
    for(let r=0;r<2;r++)for(let c=-3;c<=3;c++){if(c===0)continue;k.npc(c*1.6,zb+6+r*1.8,PI,'pray',(c+r)%2===0,30+((c*7+r*11+40)%40),GKOUT([0xe8e0d0,0x6a7a8a,0x8a5a4a,0x3a4a6a][(c+r+4)%4],0x3a3a46))}
    const back=[];for(let r=0;r<4;r++)for(let c=0;c<12;c++){if(c>=5&&c<=6)continue;back.push({x:-8.8+c*1.6,z:zb+10+r*1.6,yaw:PI,top:[0xe8e0d0,0x5a6a7a,0x7a5a4a,0x3a4256][(c+r)%4],bottom:0x2a2a34,ph:c+r})}PEOPLE(k,back,{anim:'still'});
    /* 통로 촛불 + 단상 촛대 */
    const pts=[];for(let i=0;i<14;i++)for(const x of[-1.1,1.1])pts.push([x,0,zb+5+i*.9]);for(let i=0;i<9;i++)pts.push([-4+i,1.06,zb+.9]);CANDLES(k,pts);
    k.sign('새벽 기도회 · 오전 5시',-7.6,6.6,zb+.15,4.2,.8,'#ffe8b0','#2a1a14',34);
    const warm=LAMP(k,0xffd8a0,.9,24,0,6,zb+2);const cool=LAMP(k,0x6a7ab8,.6,30,0,7,6);
    k.ticks.push(T=>{st.t=T;win.run();const b=.45+.55*Math.max(0,Math.sin(T*.25));warm.intensity=.6+.9*b;beams.forEach(m=>m.material.opacity=.05+.12*b)});GFIN(k)});

  /* ===================== ✝️ 성탄 칸타타 ===================== */
  W(()=>{const k=init(GK('pastor_cantata',24,18,10,0x5a2a24,0xf0e6d6,0xc8a870,'carpet',{pos:[13,7.2,12],look:[2,3.4,-4]},{hemi:.7,sun:.3},0x1a1428,{x:0,y:0,z:-9+.3+6.4,yaw:PI}));const{B,M,zb}=k;
    /* 성가대 3단 (흰 가운 + 붉은 영대) */
    for(let r=0;r<3;r++)B(16-r*2,.5+r*.5,1.4,0x7a5232,0,(.5+r*.5)/2,zb+3.6-r*1.3);
    const choir=[];for(let r=0;r<3;r++)for(let c=0;c<12-r*1;c++){choir.push({x:-7.2+r*.6+c*1.3,y:.5+r*.5,z:zb+3.6-r*1.3,yaw:0,top:0xf4f4f6,bottom:0xf4f4f6,hair:[0x2b1d14,0x151517,0x6a3d1e][(c+r)%3],ph:c*.5+r})}
    PEOPLE(k,choir,{anim:'wave'});for(const p of choir)if((p.x*10|0)%2===0)B(.16,.5,.04,0xb02a2a,p.x,p.y+.95,p.z+.17,{ns:true});
    /* 대형 트리: 층층 원뿔 + 반짝이는 전구 + 별 */
    const tx=8,tz=zb+3;for(let i=0;i<4;i++)CONE(k,2.2-i*.45,2.2,0x1f6a3a,tx,1.2+i*1.4,tz,0x06200e);B(.5,1,.5,0x5a3a22,tx,.5,tz);
    const bulbs=[];for(let i=0;i<46;i++){const a=i*2.4,hh=.6+i*.13,rr=2.1-hh*.33;bulbs.push(SPH(k,.12,0xffffff,tx+Math.cos(a)*rr,hh,tz+Math.sin(a)*rr,0xffffff))}
    const star=k.M(new THREE.OctahedronGeometry(.55),0xffe27a,tx,7.2,tz,0xffc82a);
    /* 왼쪽 큰 창: 눈 내리는 밤 */
    B(.2,5,6,0x2a2030,-11.9,4,0);B(.1,4.6,5.6,0x1a2a4a,-11.8,4,0,{ns:true});
    const snow=[];for(let i=0;i<40;i++)snow.push(G(k,.06,.06,.06,0xffffff,-11.7,1.8+Math.random()*4.4,-2.6+Math.random()*5.2));
    /* 화환 · 천장에 매달린 금빛 별 · 현수막 */
    for(const x of[-9,-3,3])CYL(k,.9,.9,.24,0x1f6a3a,x,6.6,zb+.2,0x06200e,24).rotation.x=PI/2;
    const hang=[];for(let i=0;i<9;i++){const x=-8+i*2,y=8-((i%3)*.6);B(.02,9-y,.02,0xd8c890,x,y+(9-y)/2,1,{ns:true});hang.push(k.M(new THREE.OctahedronGeometry(.3),0xffd84a,x,y,1,0xc89a2a))}
    k.sign('성탄 칸타타 · 기쁘다 구주 오셨네',0,8.4,zb+.15,10,1,'#fff6d8','#8a1a2a',48);
    /* 지휘대(주인공이 선다) · 회중석 */
    B(1.6,.3,1.6,0x5a3a22,0,.15,zb+6.4);
    const cong=[];for(let r=0;r<4;r++)for(let c=0;c<12;c++){if(c===5||c===6)continue;cong.push({x:-8.8+c*1.6,z:zb+9+r*1.7,yaw:PI,top:[0xc83a3a,0x2a6a3a,0xf4f4f6,0x3a4a8a,0x8a6a4a][(c+r)%5],bottom:0x2a2a34,ph:c})}PEOPLE(k,cong,{anim:'still'});
    LAMP(k,0xffe0b0,1.1,30,0,8,zb+4);const tl=LAMP(k,0xffd890,.9,14,tx,4,tz+2);
    k.ticks.push(T=>{bulbs.forEach((b,i)=>b.material.emissive.setHSL(((i*.13)+T*.05)%1,.9,.5*(.5+.5*Math.sin(T*3+i))));star.rotation.y=T*.8;star.material.emissive.setHSL(.13,1,.45+.15*Math.sin(T*2));
      hang.forEach((h,i)=>h.rotation.y=T+i);snow.forEach((s,i)=>{s.position.y-=.012+(i%3)*.004;if(s.position.y<1.8)s.position.y=6.2});tl.intensity=.7+.3*Math.sin(T*2)});GFIN(k)});

  /* ===================== ✝️ 연합 대성회 (스타디움) ===================== */
  W(()=>{const k=init(GK('pastor_crusade',56,40,26,0x1a2a1a,0x05050a,0x14141a,'grass',{pos:[26,15,30],look:[0,5,-8]},{hemi:.4,sun:.12},0x03040a,{x:0,y:1.8,z:-8,yaw:0}));const{B,zb}=k;
    /* 무대 + 거대한 LED 십자가 */
    B(30,1.8,10,0x14141a,0,.9,-13);B(30.4,.08,10.4,0xf4f4f6,0,1.84,-13,{ns:true});
    const cross=[];for(let y=0;y<11;y++)cross.push(G(k,1.4,1.2,.2,0xfff4d8,0,4+y*1.3,-17.6));for(let x=-3;x<=3;x++)if(x!==0)cross.push(G(k,1.2,1.4,.2,0xfff4d8,x*1.3,11.8,-17.6));
    B(34,16,.6,0x08080c,0,9,-18.2,{ns:true});
    /* 하늘로 솟는 빛기둥 (부채꼴로 흔들린다) */
    const beams=[];for(let i=0;i<12;i++){const m=GBEAM(k,-22+i*4,13,-15,[0xfff4d8,0x8ac8ff,0xffe27a][i%3],26,2.4);m.rotation.z=PI;beams.push(m)}
    /* 손을 든 군중 수천 */
    const pal=[0xf4f4f6,0x3a6ae8,0xe8403a,0xf4d83a,0x3aa86a,0x2a2a3a,0x8a6ad0];const crowd=[];
    for(let r=0;r<14;r++)for(let c=0;c<30;c++){const x=-27+c*1.85,z=-5+r*1.9;crowd.push({x,z,yaw:PI,top:pal[(c*3+r)%7],bottom:0x1a1a22,ph:c*.3+r*.6})}
    PEOPLE(k,crowd,{anim:'cheer'});
    /* 스탠드 조명탑 · 현수막 · 금빛 꽃가루 */
    for(const [x,z] of[[-26,-18],[26,-18],[-26,18],[26,18]]){B(.8,22,.8,0x3a3a42,x,11,z);for(let i=0;i<4;i++)G(k,.9,.7,.1,0xfff4d8,x-1.4+i*.9,22,z+(z<0?.5:-.5))}
    k.sign('2030 한마음 연합 대성회',0,19.6,-17.8,18,2,'#fff4d8','#1a2a5a',80);
    GCONF(k,{n:240,x:0,w:52,z:2,d:32,h:22,pal:[0xffe27a,0xfff4d8,0xffd23f]});
    k.npc(-6,-10,0,'strum',true,30,GKOUT(0x14141a,0x14141a));k.npc(6,-10,0,'drum',false,28,GKOUT(0x14141a,0x14141a));for(const x of[-10,-8,8,10])k.npc(x,-14,0,'wave',x>0,26,ROBE(0xf4f4f6));
    k.ticks.push(T=>{beams.forEach((m,i)=>{m.rotation.z=PI+Math.sin(T*.6+i*.7)*.35;m.material.opacity=.08+.06*Math.sin(T*1.5+i)});cross.forEach((m,i)=>m.material.color.setHSL(.12,.6,.6+.25*Math.sin(T*2-i*.3)))});GFIN(k)});

  /* ===================== ✝️ 새 성전 봉헌식 ===================== */
  W(()=>{const k=init(GK('pastor_dedication',40,30,22,0xd8d0c0,0x9ac8e8,0xe8e4dc,'stone',{pos:[16,9,20],look:[0,6,-6]},{hemi:1,sun:.7},0x9ac8e8,{x:0,y:0,z:-3.2,yaw:0}));const{B,M,zb}=k;OPEN(k,'#5aa8e8','#cfe8f8',[0x7aa87a,9]);
    /* 유리 돔 성전 + 흰 기둥 + 첨탑 십자가 */
    B(24,9,8,0xf4f4f6,0,4.5,-11);for(let i=0;i<9;i++)B(1.8,7,.2,0x8ac8e8,-9.6+i*2.4,4.6,-6.9,{ns:true});
    const dome=k.M(new THREE.SphereGeometry(6,28,14,0,PI*2,0,PI/2),0xbfe4f8,0,9,-11,0x2a4a6a,.75);
    for(let i=0;i<8;i++){const r=B(.12,6.2,.12,0xf4f4f6,Math.cos(i/8*PI*2)*3,11.6,-11+Math.sin(i/8*PI*2)*3,{ns:true});r.rotation.z=Math.cos(i/8*PI*2)*.5;r.rotation.x=-Math.sin(i/8*PI*2)*.5}
    B(1.2,8,1.2,0xf4f4f6,9,13,-12);CONE(k,1,3,0xf4f4f6,9,18.5,-12);B(.3,3,.3,0xd8b84a,9,21.4,-12);B(1.6,.3,.3,0xd8b84a,9,22.2,-12);
    /* 계단 · 꽃 아치 · 리본 */
    for(let i=0;i<4;i++)B(14-i,.3,1,0xe8e4dc,0,.15+i*.3,-6.2+.0-i*.0+ (3-i)*.9);
    for(const s of[-1,1]){for(let i=0;i<9;i++){const a=i/8*PI;SPH(k,.45,[0xff8ab8,0xffffff,0xffd23f][i%3],s*3.2+Math.cos(a)*1.6*s*0,Math.sin(a)*3.4+.4,-3.2+Math.cos(a)*1.6,[0x5a1a3a,0x2a2a2a,0x4a3a0a][i%3])}}
    B(7,.12,.06,0xd8202a,0,1.3,-2.6,{ns:true});const bow=M(new THREE.TorusGeometry(.35,.12,8,16),0xd8202a,0,1.3,-2.55);
    /* 날아오르는 흰 비둘기 */
    const doves=[];for(let i=0;i<14;i++){const g=new THREE.Group();Bx(g)(.36,.18,.18,0xffffff,0,0,0);const wl=Bx(g)(.5,.04,.2,0xf4f4f6,-.3,.04,0,{ns:true}),wr=Bx(g)(.5,.04,.2,0xf4f4f6,.3,.04,0,{ns:true});k.root.add(g);doves.push({g,wl,wr,a:i/14*PI*2,r:4+(i%4)*1.6,h:4+(i%5)})}
    /* 하객 · 성가대 · 현수막 */
    const guests=[];for(let r=0;r<5;r++)for(let c=0;c<16;c++){if(c>=7&&c<=8)continue;guests.push({x:-12+c*1.6,z:1+r*1.8,yaw:PI,top:[0x2a2a3a,0xf4f4f6,0x3a4a6a,0xc8a0b8,0x5a3a2a][(c+r)%5],bottom:0x2a2a34,ph:c})}PEOPLE(k,guests,{anim:'cheer'});
    for(const x of[-2.4,2.4])k.npc(x,-2.9,0,'idle',x>0,50,SUITW(0x2a2a3a));
    k.sign('새 성전 봉헌 예배',0,10.4,-6.85,9,1.3,'#fff6d8','#2a3a6a',60);
    GCONF(k,{n:120,x:0,w:24,z:1,d:14,h:12,pal:[0xffffff,0xff8ab8,0xffd23f]});
    k.ticks.push(T=>{doves.forEach((d,i)=>{const a=d.a+T*.5;d.g.position.set(Math.cos(a)*d.r,d.h+Math.sin(T*1.3+i)*.6,-5+Math.sin(a)*d.r*.6);d.g.rotation.y=-a;d.wl.rotation.z=Math.sin(T*12+i)*.7;d.wr.rotation.z=-Math.sin(T*12+i)*.7});bow.rotation.z=Math.sin(T*2)*.15;dome.material.emissive.setHSL(.56,.5,.12+.05*Math.sin(T))});GFIN(k)});

  /* ===================== 🪷 연등회 ===================== */
  W(()=>{const k=init(GK('monk_lantern',40,30,16,0x5a4a3a,0x0a0c18,0x2a1a14,'stone',{pos:[14,8,18],look:[0,4,-4]},{hemi:.3,sun:.06},0x05060f,{x:0,y:0,z:-5,yaw:0}));const{B,M,zb}=k;OPEN(k,'#04050c','#1a1430',[0x0a0c14,12]);
    /* 대웅전: 붉은 기둥 + 처마가 솟은 기와 지붕 */
    B(18,1,6,0x8a8a80,0,.5,-12);for(let i=0;i<6;i++)B(.5,5,.5,0xa82a2a,-7.5+i*3,3.5,-10);B(17,4.6,4,0x3a5a3a,0,3.4,-12.6);
    for(let i=0;i<3;i++)B(20-i*2.6,.5,7.4-i*1.4,[0x2a2a30,0x34343c,0x3e3e46][i],0,6.3+i*.7,-12);
    for(const s of[-1,1]){const e=B(2.4,.3,.6,0x2a2a30,s*10.4,6.9,-8.8,{ns:true});e.rotation.z=s*.35}
    k.sign('대웅전',0,5.3,-9.7,3,.9,'#2a1a10','#f4d8a0',44);
    /* 석탑 */
    B(2.4,.6,2.4,0xb8b4a8,9,.3,-4);for(let i=0;i<5;i++){B(2-i*.3,.9,2-i*.3,0xc8c4b8,9,1.05+i*1.25,-4);B(2.6-i*.3,.18,2.6-i*.3,0xa8a498,9,1.6+i*1.25,-4,{ns:true})}
    /* 밤하늘을 덮은 연등: 줄마다 매달고 바람에 흔들린다 */
    const cols=[0xff4a6a,0xff9a3a,0xffd23f,0x6ad86a,0x5aa8ff,0xc86aff,0xffffff];const lan=[];
    for(let r=0;r<9;r++){B(36,.03,.03,0x2a2a2a,0,9.5-((r%2)*.4),-8+r*2.6,{ns:true});for(let c=0;c<20;c++){const m=LOTUS(k,-17+c*1.8,9-((r%2)*.4),-8+r*2.6,cols[(c+r*3)%7],.9);lan.push({m,x:m.position.x,ph:c*.5+r})}}
    /* 연등 행렬 + 코끼리 장엄등 */
    const walkers=[];for(let i=0;i<16;i++){walkers.push({x:-14+i*1.8,z:3,yaw:-PI/2,top:[0xf4f4f6,0xe8c8a8,0x8a8a7a,0xc8a0b8][i%4],bottom:0x4a4a56,ph:i})}PEOPLE(k,walkers,{anim:'wave'});
    const hand=walkers.map((p,i)=>LOTUS(k,p.x,2.4,p.z+.4,cols[i%7],.45));
    const ele=new THREE.Group();k.root.add(ele);const EB=Bx(ele);EB(3,2,1.8,0xf4f4f6,0,2,0);EB(1.4,1.4,1.4,0xf4f4f6,1.9,2.4,0);EB(.4,1.6,.4,0xf4f4f6,2.6,1.4,0);for(const [x,z] of[[-1,-.6],[-1,.6],[1,-.6],[1,.6]])EB(.6,1.2,.6,0xf4f4f6,x,.6,z);EB(3.2,.3,2,0xd8202a,0,3.1,0);EB(1,.8,1,0xffd23f,0,3.6,0);
    const elight=new THREE.PointLight(0xfff0c8,1.2,10);elight.position.set(0,2.5,0);ele.add(elight);ele.position.set(-6,0,6);
    const pts=[];for(let i=0;i<12;i++)pts.push([-5.5+i,1,-8.6]);CANDLES(k,pts);
    k.sign('부처님 오신 날 · 연등회',0,12.6,-14.6,12,1.4,'#ffe8b0','#5a1a10',64);
    LAMP(k,0xffb86a,1.2,40,0,8,0);LAMP(k,0xff6a8a,.6,30,-12,6,4);
    k.ticks.push(T=>{lan.forEach((l,i)=>{l.m.position.x=l.x+Math.sin(T*.8+l.ph)*.12;l.m.material.emissiveIntensity=.7+.3*Math.sin(T*2+l.ph)});
      ele.position.x=-14+((T*1.2)%28);hand.forEach((h,i)=>{h.position.y=2.4+Math.sin(T*2+i)*.08})});GFIN(k)});

  /* ===================== 🪷 구름바다 위 범종 ===================== */
  W(()=>{const k=init(GK('monk_bell',30,24,14,0x6a6a62,0xf0c8a0,0x5a5048,'stone',{pos:[12,6.4,14],look:[-1,3,-2]},{hemi:.9,sun:.5},0xf4c8a0,{x:-2.6,y:0,z:.2,yaw:-PI/2}));const{B,M,zb}=k;OPEN(k,'#5a6aa8','#ffc890');
    /* 바위 정상 + 종각(붉은 기둥 4 · 기와) */
    B(14,1,12,0x7a7a70,0,-.4,-2);for(const [x,z] of[[-3,-4],[3,-4],[-3,1.6],[3,1.6]])B(.5,5.4,.5,0xa82a2a,x,2.7,z);
    for(let i=0;i<3;i++)B(9-i*2.2,.5,8.4-i*2,[0x2a2a30,0x34343c,0x3e3e46][i],0,5.6+i*.6,-1.2);
    for(const s of[-1,1])for(const t of[-1,1]){const e=B(1.8,.25,.5,0x2a2a30,s*4.6,6.1,-1.2+t*4.1,{ns:true});e.rotation.z=s*.4}
    /* 거대한 청동 범종 + 연꽃 무늬 띠 + 당목 */
    const bell=new THREE.Group();bell.position.set(0,5.3,-1.2);k.root.add(bell);
    const bb=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,3.2,28),new THREE.MeshLambertMaterial({color:0x4a6a5a,emissive:0x0a1a14}));bb.position.y=-1.8;bell.add(bb);
    const top=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,10,0,PI*2,0,PI/2),new THREE.MeshLambertMaterial({color:0x4a6a5a}));top.position.y=-.2;bell.add(top);
    for(const y of[-.8,-2.8]){const band=new THREE.Mesh(new THREE.TorusGeometry(y<-2?1.45:1.18,.07,8,28),new THREE.MeshLambertMaterial({color:0xc8a84a,emissive:0x3a2a0a}));band.rotation.x=PI/2;band.position.y=y;bell.add(band)}
    const log=new THREE.Group();log.position.set(-3.4,3.4,-1.2);k.root.add(log);const L=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,3.2,12),new THREE.MeshLambertMaterial({color:0x7a5232}));L.rotation.z=PI/2;L.position.x=1.2;log.add(L);
    for(const z of[-.5,.5]){const rope=new THREE.Mesh(new THREE.BoxGeometry(.04,2,.04),new THREE.MeshLambertMaterial({color:0xd8c890}));rope.position.set(1.2,1,z*.0);log.add(rope)}
    /* 퍼지는 소리 고리 */
    const rings=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.04,6,40),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:0}));m.rotation.x=PI/2;m.position.set(0,3.6,-1.2);k.root.add(m);return m});
    /* 운해: 산 아래를 덮은 구름 + 구름 위로 솟은 먼 봉우리들 + 해돋이 */
    const clouds=[];for(let i=0;i<70;i++){const a=i/70*PI*2,r=10+(i%5)*2.4;const m=SPH(k,1.6+(i%4)*.6,0xffffff,Math.cos(a)*r,-1.2+(i%3)*.3,-2+Math.sin(a)*r,0xf8e0d0,.92);m.scale.y=.45;clouds.push({m,a,r})}
    for(const [x,z,h] of[[-16,-16,9],[-8,-20,12],[6,-19,10],[16,-15,8],[22,-6,6]])CONE(k,4,h,0x4a5a6a,x,h/2-2,z,0x101820,6);
    const sun=SPH(k,2.2,0xffd27a,-4,4,-22,0xffa84a);G(k,9,.2,.2,0xffe0b0,-4,4,-21.6);
    k.sign('산사의 아침 · 범종 33타',6.4,4.6,-5.3,4,.8,'#fff4e0','#5a2a1a',36);
    LAMP(k,0xffc890,1,40,-4,6,-14);
    k.ticks.push(T=>{const ph=(T%4)/4;const sw=Math.max(0,Math.sin(ph*PI*2));log.position.x=-3.4+(ph<.5?-sw*1.2:0);bell.rotation.z=Math.sin(T*6)*.02*Math.max(0,1-ph*2);
      rings.forEach((m,i)=>{const p=((T/4)%1+i/3)%1;const s=1+p*14;m.scale.set(s,s,1);m.material.opacity=.45*(1-p)});
      clouds.forEach((c,i)=>{const a=c.a+T*.01;c.m.position.x=Math.cos(a)*c.r;c.m.position.z=-2+Math.sin(a)*c.r});sun.position.y=4+Math.sin(T*.05)*.3});GFIN(k)});

  /* ===================== 🪷 대법회 (황금 불상) ===================== */
  W(()=>{const k=init(GK('monk_dharma',48,36,26,0x8a7a5a,0xe8c8a0,0x6a5a42,'stone',{pos:[20,11,26],look:[0,7,-8]},{hemi:.85,sun:.45},0xf0d0a8,{x:0,y:1.6,z:-6.4,yaw:0}));const{B,M,zb}=k;OPEN(k,'#f0a868','#ffe8c0',[0x6a7a5a,14]);
    /* 연꽃 좌대 위 거대한 황금 좌불 */
    const GOLD=0xd8a83a,GE=0x5a3a0a,bx=0,bz=-14;
    for(let i=0;i<14;i++){const a=i/14*PI*2;const p=k.M(new THREE.SphereGeometry(1.6,10,8),0xe88aa8,bx+Math.cos(a)*4.6,1.6,bz+Math.sin(a)*3,0x3a1a20);p.scale.set(1,.5,1.4)}
    CYL(k,4.6,5,2,0xc8a07a,bx,1,bz,0x1a100a,28);
    CYL(k,4.2,4.4,1.8,GOLD,bx,3,bz,GE,28);B(7,2,5,GOLD,bx,4.6,bz);CYL(k,2.8,3.2,6,GOLD,bx,8.4,bz,GE,24);
    for(const s of[-1,1]){B(1.2,4,1.2,GOLD,bx+s*3.2,8.6,bz+.4);B(1.4,1,2,GOLD,bx+s*1.2,6,bz+1.8)}
    SPH(k,2.1,GOLD,bx,13.4,bz,GE);SPH(k,1,GOLD,bx,15.4,bz,GE);
    const halo=k.M(new THREE.TorusGeometry(4.2,.3,8,48),0xffe08a,bx,12.4,bz-1.6,0xc8902a);const halo2=k.M(new THREE.CircleGeometry(4,40),0xfff2c8,bx,12.4,bz-1.7,0xd8b05a,.35);
    /* 법상(주인공이 앉아 법문) */
    B(6,1.6,3,0xa82a2a,0,.8,-6.4);B(6.2,.1,3.2,0xd8b84a,0,1.62,-6.4,{ns:true});
    /* 앉아서 법문을 듣는 수천 불자 (낮게 앉은 모습) + 방석 */
    const pal=[0x8a8a7a,0xe8dcc8,0xc8a0b8,0x6a7a8a,0xd8c8a8];const ppl=[];
    for(let r=0;r<12;r++)for(let c=0;c<24;c++){const x=-22+c*1.9,z=-2+r*1.6;if(Math.abs(x)<1.6)continue;ppl.push({x,y:-.5,z,yaw:PI,top:pal[(c+r*2)%5],bottom:pal[(c+r)%5],ph:c+r})}
    PEOPLE(k,ppl,{anim:'still'});for(const p of ppl)if((p.x*3|0)%2===0)B(1.2,.12,1.1,0xb8742a,p.x,.06,p.z,{ns:true});
    /* 오색 번 · 향 연기 기둥 · 연등 줄 */
    for(let i=0;i<10;i++){const x=-21+i*4.7;B(.12,9,.12,0x5a3a22,x,4.5,-10,{ns:true});B(1,4,.06,[0xd8202a,0xffd23f,0x2a6ae8,0xf4f4f6,0x3aa86a][i%5],x+.6,7,-10,{ns:true})}
    const smoke=[];for(const x of[-7,7])for(let j=0;j<10;j++)smoke.push({m:SPH(k,.5,0xe8e0d8,x,2+j*.9,-8,0,.25),x,j});CYL(k,.6,.8,1.4,0x7a5a2a,-7,.7,-8,0,10);CYL(k,.6,.8,1.4,0x7a5a2a,7,.7,-8,0,10);
    k.sign('백만 불자 대법회',0,23,-17.7,14,2,'#5a1a10','#ffe8b0',80);
    LAMP(k,0xffe0a0,1.4,40,0,16,-8);
    k.ticks.push(T=>{halo.rotation.z=T*.2;halo2.material.opacity=.28+.1*Math.sin(T*1.2);smoke.forEach(s=>{const p=((T*.25+s.j/10)%1);s.m.position.y=1.6+p*9;s.m.position.x=s.x+Math.sin(T+s.j)*.4;s.m.material.opacity=.3*(1-p);s.m.scale.setScalar(.6+p*1.6)})});GFIN(k)});

  /* ===================== 🪷 석굴 수행 ===================== */
  W(()=>{const k=init(GK('monk_grotto',20,20,12,0x5a5650,0x3a3832,0x4a4640,'stone',{pos:[5.5,4.4,8],look:[0,4,-4.4]},{hemi:.25,sun:.05},0x08080a,{x:0,y:0,z:2.6,yaw:PI}));const{B,M,zb}=k;
    /* 돔 동굴 + 둘레 돌기둥 */
    const dome=k.M(new THREE.SphereGeometry(9.4,32,16,0,PI*2,0,PI/2),0x4a4640,0,0,-1,0x0a0a08);dome.material.side=THREE.BackSide;
    for(let i=0;i<10;i++){const a=PI+i/9*PI;B(.8,7,.8,0x6a665e,Math.cos(a)*7.6,3.5,-1+Math.sin(a)*7.6)}   // 뒤쪽 반원에만 (카메라를 가리지 않게)
    /* 하얀 화강암 석불 + 연화대 + 광배 */
    const STONE=0xe8e4da,SE=0x2a2824;CYL(k,2.2,2.6,1.4,0xc8c4ba,0,.7,-5.4,SE,24);
    for(let i=0;i<12;i++){const a=i/12*PI*2;const p=k.M(new THREE.SphereGeometry(.7,8,6),0xd8d2c6,Math.cos(a)*2.2,1.5,-5.4+Math.sin(a)*1.4,SE);p.scale.set(1,.5,1.2)}
    B(3.6,1.4,2.4,STONE,0,2.4,-5.4);CYL(k,1.4,1.7,3,STONE,0,4.4,-5.4,SE,20);for(const s of[-1,1])B(.7,2.2,.7,STONE,s*1.7,4.2,-5.2);B(1.8,.4,1,STONE,0,3.1,-4.5);
    SPH(k,1,STONE,0,6.6,-5.4,SE);SPH(k,.42,STONE,0,7.7,-5.4,SE);
    const halo=k.M(new THREE.CircleGeometry(2.6,40),0xfff0c8,0,6.4,-6.6,0x8a6a2a,.6);const hr=k.M(new THREE.TorusGeometry(2.6,.1,6,48),0xd8b05a,0,6.4,-6.55,0x6a4a1a);
    /* 벽의 돋을새김 보살상 */
    for(let i=0;i<6;i++){const a=PI*1.15+i/5*PI*.7;const x=Math.cos(a)*8.6,z=-1-Math.sin(a)*8.6*-1;canvasPlane(1.6,3,80,150,(c,w,h)=>{c.fillStyle='#5a564e';c.fillRect(0,0,w,h);c.strokeStyle='#8a867c';c.lineWidth=4;c.beginPath();c.arc(w/2,32,16,0,PI*2);c.stroke();c.beginPath();c.moveTo(w/2,48);c.lineTo(w/2-22,h-20);c.lineTo(w/2+22,h-20);c.closePath();c.stroke();c.beginPath();c.arc(w/2,32,26,0,PI*2);c.stroke()},k.root,x,3.4,z,Math.atan2(-x,-(z+1)))}
    /* 계단식 촛불 */
    const pts=[];for(let t=0;t<3;t++){B(8-t*1.6,.4,.6,0x5a564e,0,.2+t*.4,-2.8-t*.6);for(let i=0;i<10-t*2;i++)pts.push([-3.6+t*.8+i*.8,.4+t*.4,-2.8-t*.6])}CANDLES(k,pts,.3);
    /* 입구로 드는 빛줄기 + 떠도는 먼지 */
    const beam=GBEAM(k,0,4,6,0xfff0c8,12,1.8);beam.rotation.x=1.15;
    const motes=[];for(let i=0;i<50;i++)motes.push({m:G(k,.04,.04,.04,0xfff4d8,(Math.random()-.5)*3,1+Math.random()*4,1+Math.random()*5),ph:i});
    k.npc(-2.2,1.2,PI,'pray',true,62,GKOUT(0x8a8a7a,0x8a8a7a,{jacket:0xb8742a}));k.npc(2.2,1.2,PI,'pray',false,58,GKOUT(0x8a8a7a,0x8a8a7a,{jacket:0xb8742a}));
    const gl=LAMP(k,0xffc87a,1,16,0,2,-3);LAMP(k,0xfff0d8,.7,20,0,6,6);
    k.ticks.push(T=>{gl.intensity=.8+.25*Math.sin(T*3)+.1*Math.sin(T*7);halo.material.opacity=.45+.15*Math.sin(T*.8);hr.rotation.z=T*.1;
      motes.forEach(o=>{o.m.position.y+=Math.sin(T*.7+o.ph)*.003;o.m.position.x+=Math.cos(T*.5+o.ph)*.002})});GFIN(k)});
})();
