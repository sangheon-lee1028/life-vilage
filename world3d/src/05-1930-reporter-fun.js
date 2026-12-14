/* ===== 📰 기자: 소소하고 재밌는 사건 취재 3개 =====
 * rep_cat_tree   (1·2) 은행나무 고양이 3시간째 농성 — 나무 꼭대기에서 버티는 고양이, 사다리 든 소방관, 참치캔 흔드는 할머니, 구경하는 동네 사람들
 * rep_pumpkin    (2·3) 왕호박 선발대회 — 저울 위 거대한 호박, 올라가는 무게, 박수 치는 농부들, 돌아다니는 염소, 트랙터
 * rep_seagull    (3)   해수욕장 생중계 중 갈매기 습격 — 새우깡을 노리고 몰려드는 갈매기 떼, 날아가는 파라솔, 웃음 터진 피서객, 생방송 자막
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,14,10),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('reporter-fun scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*4,0,k.H*1.4,-k.D/2-k.D*.8,0);sky(k.D*3,k.H*4,-k.W/2-k.W*.8,k.H*1.4,0,PI/2)};
  const CASUAL=(i,f)=>GKOUT([0xff8a8a,0x6aa8e8,0xf4d23a,0x8ad88a,0xc8a8e8,0xf4f4f6][i%6],[0x2a3a5a,0x5a4a3a,0x2a2a32][i%3],{skirt:!!f});
  const CAMMAN=()=>GKOUT(0x3a3a42,0x2a2a32,{cap:0x14141a});
  /* 방송 자막 (아래 띠) */
  const LOWER=(k,lines,x,y,z,w,ry)=>{const st={i:0};canvasPlane(w,1.1,Math.round(w*60),66,(c,cw,ch)=>{c.fillStyle='#c8102a';c.fillRect(0,0,150,ch);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('LIVE',28,44);
    c.fillStyle='rgba(10,14,30,.92)';c.fillRect(150,0,cw-150,ch);c.fillStyle='#fff';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText(lines[st.i%lines.length],170,44)},k.root,x,y,z,ry);const it=CPS[CPS.length-1];
    return T=>{const n=Math.floor(T/3.2);if(n!==st.n){st.n=n;st.i=n;it.run&&it.run()}}};
  /* 상자로 만든 고양이 */
  const CAT=(k,col)=>{const g=new THREE.Group();k.root.add(g);const CB=Bx(g);CB(.5,.3,.26,col,0,0,0);CB(.28,.26,.26,col,.32,.12,0);CB(.07,.1,.06,col,.38,.3,.08);CB(.07,.1,.06,col,.38,.3,-.08);
    for(const [x,z] of[[-.18,.08],[-.18,-.08],[.16,.08],[.16,-.08]])CB(.07,.2,.07,col,x,-.2,z);const tail=CB(.06,.4,.06,col,-.3,.18,0);tail.rotation.z=.5;CB(.04,.04,.02,0x2a8a2a,.47,.16,.07,{ns:true});CB(.04,.04,.02,0x2a8a2a,.47,.16,-.07,{ns:true});return{g,tail}};

  /* ===================== 🐱 은행나무 고양이 3시간째 농성 (1·2) ===================== */
  W(()=>{const k=init(GK('rep_cat_tree',30,24,12,0x8ab86a,0xbfe0f8,0x6a8a5a,'grass',{pos:[8,4.6,11],look:[-1.4,3.4,-3]},{hemi:1,sun:.9},0xbfe0f8,{x:1.6,y:0,z:2.2,yaw:-.5}));const{B,M}=k;
    OPEN(k,['#6ab0f0','#a8d4f8','#eef6f4']);
    /* 골목 · 담장 · 집 */
    B(30,.04,3,0xc8c0b0,0,.02,5,{ns:true});for(let i=0;i<5;i++){const x=-12+i*6;B(5,3.6,4,[0xe8d8c0,0xd8e0e8,0xf0e0d0][i%3],x,1.8,-9);k.M(new THREE.ConeGeometry(3.8,1.8,4),[0xa84a3a,0x3a5a8a,0x5a7a4a][i%3],x,4.5,-9).rotation.y=PI/4}
    B(30,1.4,.3,0xd8d0c0,0,.7,-6.2);
    /* 은행나무 (노란 잎) + 꼭대기 가지의 고양이 */
    const TX=-3.4,TZ=-3;B(.7,7,.7,0x6a4a2a,TX,3.5,TZ);const br=B(2.6,.2,.2,0x6a4a2a,TX+1,6.6,TZ,{ns:true});br.rotation.z=.25;
    const leaves=[];for(let i=0;i<12;i++){const s=SPH(k,1.2+(i%3)*.3,[0xf4c83a,0xe8b82a,0xffd84a][i%3],TX+Math.cos(i*1.7)*1.6,6.4+Math.sin(i*2.3)*1.1,TZ+Math.sin(i*1.7)*1.2,0x3a2a00);leaves.push(s)}
    const cat=CAT(k,0xf0a050);cat.g.position.set(TX+1.9,7.15,TZ+.2);cat.g.rotation.y=-PI/2-.4;
    const meow=balloon('냐아앙~',k.root,TX+1.9,7.9,TZ+.2,{s:1.5,color:'#c8503a'});
    /* 떨어지는 은행잎 */
    const fall=[];for(let i=0;i<24;i++)fall.push({m:G(k,.14,.02,.1,0xf4c83a,0,0,0),ph:i/24});
    /* 소방관 + 사다리 · 참치캔 흔드는 할머니 · 구경꾼 */
    const lad=new THREE.Group();lad.position.set(TX+1.4,0,TZ+1.4);lad.rotation.x=-.25;k.root.add(lad);const LB=Bx(lad);LB(.06,6,.06,0xc8c8d0,-.3,3,0);LB(.06,6,.06,0xc8c8d0,.3,3,0);for(let i=0;i<12;i++)LB(.6,.05,.05,0xc8c8d0,0,.4+i*.48,0);
    k.npc(TX+1.4,TZ+2.6,PI,'idle',true,34,GKOUT(0xd8a020,0x2a2a32,{jacket:0xd8a020,cap:0xc8283a}));
    k.npc(-6.4,1.6,.6,'wave',false,74,GKOUT(0xc87a9a,0x5a4a5a,{jacket:0x8a5a7a,skirt:true}));const can=k.M(new THREE.CylinderGeometry(.12,.12,.1,12),0xc8c8d0,-6,1.5,1.9);
    const ppl=[];[[-8.6,2.4],[-7.6,3.6],[-1,4.4],[.2,5.2],[3.6,4.6],[5,3.4],[6.6,4.2],[-4.6,4.8]].forEach(([x,z],i)=>ppl.push({x,z,yaw:Math.atan2(TX-x,TZ-z),top:[0xff8a8a,0x6aa8e8,0xf4d23a,0x8ad88a,0xc8a8e8,0xf4f4f6][i%6],bottom:0x2a3a5a,ph:i}));
    PEOPLE(k,ppl,{anim:'wave'});
    /* 카메라맨 · 강아지 (같이 구경) */
    k.npc(4.6,1.4,-1.6,'film',true,30,CAMMAN());
    const dog=new THREE.Group();dog.position.set(-.4,.25,3.4);k.root.add(dog);const DB=Bx(dog);DB(.6,.3,.3,0xf4f4f0,0,0,0);DB(.3,.3,.28,0xf4f4f0,.36,.16,0);DB(.08,.14,.08,0x8a6a4a,.4,.36,.1);DB(.08,.14,.08,0x8a6a4a,.4,.36,-.1);for(const [x,z] of[[-.2,.1],[-.2,-.1],[.2,.1],[.2,-.1]])DB(.08,.2,.08,0xf4f4f0,x,-.22,z);const dt=DB(.06,.28,.06,0xf4f4f0,-.34,.14,0);dog.rotation.y=-2.2;
    const tick=LOWER(k,['은행나무 고양이, 3시간째 "안 내려가" 농성 중','참치캔 작전 실패… 할머니 "츄르를 가져와"','소방관 출동했지만 고양이 한 칸 더 올라가','[속보] 고양이, 스스로 내려옴… 구조대 허탈'],-3.4,7.4,-6.4,12,.5);
    k.ticks.push(T=>{tick(T);const ph=Math.floor(T/3.2)%4;cat.tail.rotation.z=.5+Math.sin(T*4)*.4;
      if(ph===3){const q=((T/3.2)%1);cat.g.position.set(TX+1.9-q*.6,Math.max(.36,7.15-q*7.4),TZ+.2+q*.8)}else cat.g.position.set(TX+1.9,7.15,TZ+.2);
      meow.visible=ph!==3&&Math.sin(T*3)>0;can.position.x=-6+Math.sin(T*7)*.12;dt.rotation.z=Math.sin(T*12)*.5;
      fall.forEach(o=>{const q=(T*.12+o.ph)%1;o.m.position.set(TX+Math.sin(o.ph*30+T)*2.4,8-q*8,TZ+Math.cos(o.ph*20)*2+q*2);o.m.rotation.set(T*2+o.ph*9,T,0)});leaves.forEach((l,i)=>l.rotation.y=Math.sin(T+i)*.1)});GFIN(k)});

  /* ===================== 🎃 왕호박 선발대회 (2·3) ===================== */
  W(()=>{const k=init(GK('rep_pumpkin',34,26,12,0x8aa85a,0xbfdcf0,0x6a7a4a,'grass',{pos:[8,4.6,10.4],look:[-1.6,1.8,-3]},{hemi:1,sun:.95},0xbfdcf0,{x:2.2,y:0,z:1.6,yaw:-.7}));const{B,M}=k;
    OPEN(k,['#5aa0e8','#a8d0f4','#f4f0dc']);
    /* 마을 천막 · 현수막 · 깃발 줄 */
    B(14,.2,6,0xf4f4f6,-2,4.2,-5);for(const [x,z] of[[-8.8,-7.8],[4.8,-7.8],[-8.8,-2.2],[4.8,-2.2]])B(.15,4.2,.15,0xd8d8d0,x,2.1,z,{ns:true});
    k.sign('제17회 왕호박 선발대회 🎃',-2,5,-2.1,9,1,'#fff','#d8701a',48);
    const flags=[];for(let i=0;i<20;i++){const f=k.M(new THREE.ConeGeometry(.2,.4,3),[0xff5a5a,0xffd23f,0x4ab8ff,0x6ad86a][i%4],-14+i*1.5,6-Math.sin(i/19*PI)*.6,-1.4);f.rotation.x=PI;flags.push(f)}
    /* 대형 저울 + 거대 호박 + 무게 표시 */
    const S={x:-2,z:-4};B(4,.5,4,0x6a6a72,S.x,.25,S.z);B(4.2,.08,4.2,0xb8b8c0,S.x,.54,S.z,{ns:true});
    const pk=SPH(k,1.7,0xf08a1a,S.x,2.1,S.z,0x4a2000);pk.scale.set(1.25,.85,1.15);for(let i=0;i<8;i++){const r=SPH(k,1.72,0xd8701a,S.x,2.1,S.z,0x3a1800);r.scale.set(.3,.86,1.16);r.rotation.y=i*PI/8;}
    B(.25,.5,.25,0x4a6a2a,S.x,3.7,S.z,{ns:true});
    const st={t:0};canvasPlane(3,1.4,240,112,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);const q=(st.t%14)/14,kg=q<.6?Math.floor(q/.6*512):512;c.fillStyle=q>.6?'#ffd23f':'#4aff8a';c.font="bold 52px monospace";c.textAlign='center';c.fillText(kg+' kg',w/2,64);
      c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillStyle=q>.6?'#ff6a4a':'#9ab';c.fillText(q>.6?'🏆 역대 최고 기록!':'측정 중…',w/2,98)},k.root,S.x+3.2,2.4,S.z+1.2,-.5);const disp=CPS[CPS.length-1];
    /* 경쟁 호박들 (조금 작다) + 1등 리본 */
    [[-9,-4,1],[-6.4,-1.4,.8],[3.6,-4,.9],[6.4,-1.6,.7]].forEach(([x,z,s])=>{const p=SPH(k,s,[0xf0a03a,0xe89a2a,0xd8c060,0x9ab84a][Math.floor(x+20)%4],x,s*.8,z,0x2a1400);p.scale.y=.8;B(.12,.3,.12,0x4a6a2a,x,s*1.6,z,{ns:true})});
    const rib=k.M(new THREE.CircleGeometry(.4,16),0x3a6ae8,S.x+1.4,3.2,S.z+1.9,0x1a2a6a);rib.rotation.y=.3;
    /* 농부들 (멜빵바지 · 밀짚모자) 박수 */
    const ppl=[];for(let i=0;i<14;i++){const a=-1.4+i*.2;ppl.push({x:S.x+Math.sin(a)*6.4,z:S.z+Math.cos(a)*5.2+1,yaw:a+PI,top:[0x3a6ab8,0xc83a3a,0xf4f4f6,0x6a8a3a][i%4],bottom:0x2a4a7a,cap:0xe8d08a,ph:i})}
    PEOPLE(k,ppl,{anim:'cheer'});
    k.npc(S.x-1.4,S.z+2.4,.4,'wave',true,66,GKOUT(0x3a6ab8,0x2a4a7a,{cap:0xe8d08a}));
    /* 염소 2마리 (호박 노림) · 트랙터 */
    const goats=[];for(let i=0;i<2;i++){const g=new THREE.Group();k.root.add(g);const GB=Bx(g);GB(.8,.45,.38,0xf4f4ec,0,.6,0);GB(.32,.34,.28,0xf4f4ec,.5,.86,0);GB(.06,.2,.06,0xb8b0a0,.52,1.1,.1);GB(.06,.2,.06,0xb8b0a0,.52,1.1,-.1);GB(.08,.14,.06,0xd8d0c0,.62,.66,0);for(const [x,z] of[[-.28,.14],[-.28,-.14],[.28,.14],[.28,-.14]])GB(.09,.4,.09,0xe8e4dc,x,.2,z);goats.push(g)}
    const tr=new THREE.Group();tr.position.set(9,0,-6);tr.rotation.y=-.6;k.root.add(tr);const TB=Bx(tr);TB(2.4,1,1.4,0xc8283a,0,1,0);TB(1.2,1.2,1.3,0xc8283a,-.6,2,0);TB(.9,.9,.08,0xa8d8f8,-.6,2.1,.66,{ns:true});
    for(const [x,r] of[[-.8,.8],[1,.5]])for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.4,16),new THREE.MeshLambertMaterial({color:0x1a1a1a}));w.rotation.x=PI/2;w.position.set(x,r,s*.8);tr.add(w)}
    k.npc(6.6,3,-1.4,'film',true,28,CAMMAN());
    const tick=LOWER(k,['왕호박 선발대회 현장… 무게 측정 중','512kg! 소 한 마리 무게 호박 등장','농부 "비결은 매일 클래식 들려준 것"','염소, 1등 호박 몰래 한 입… 심사 중단'],-3.4,7.2,-7.6,12,.5);
    k.ticks.push(T=>{st.t=T;tick(T);if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);disp.run&&disp.run()}
      flags.forEach((f,i)=>f.rotation.z=Math.sin(T*3+i)*.25);pk.scale.y=.85+Math.sin(T*2)*.01;
      goats.forEach((g,i)=>{const a=T*.3+i*PI;g.position.set(S.x+Math.cos(a)*3.4,0,S.z+2.6+Math.sin(a)*1.2);g.rotation.y=-a-(i?0:PI)});rib.rotation.z=Math.sin(T*2)*.2});GFIN(k)});

  /* ===================== 🐦 해수욕장 생중계 중 갈매기 습격 (3) ===================== */
  W(()=>{const k=init(GK('rep_seagull',40,30,14,0xf0dca8,0x8ac8f0,0xd8c088,'tile',{pos:[8,4.4,10],look:[-1.4,2.4,-4]},{hemi:1,sun:1},0x8ac8f0,{x:1.4,y:0,z:1.2,yaw:-.6}));const{B,M}=k;
    OPEN(k,['#3a9ae8','#8ac8f0','#e8f4f8']);
    /* 바다 · 파도 · 수평선의 배 */
    const sea=k.M(new THREE.PlaneGeometry(200,60),0x2a8ad8,0,.02,-40,0x0a3a6a);sea.rotation.x=-PI/2;const waves=[];for(let i=0;i<8;i++){const w=G(k,40,.08,.5,0xf4fcff,0,.06,-10.5-i*1.4);waves.push(w)}
    const boat=B(3,1,1.2,0xf4f4f6,14,.4,-30);
    /* 파라솔 · 돗자리 · 피서객 */
    const um=[];[[-10,-2,0xff5a5a],[-6,1,0x4ab8ff],[6,-1,0xffd23f],[10,2,0x6ad86a],[-2,-5,0xff8ad8]].forEach(([x,z,c],i)=>{B(.08,2.4,.08,0xf4f4f6,x,1.2,z,{ns:true});const u=k.M(new THREE.ConeGeometry(1.8,.8,10),c,x,2.6,z,0x2a2a2a);um.push(u);B(2.2,.03,1.4,[0xf4f4f6,0x4ab8ff,0xff8a8a][i%3],x+.6,.03,z+1.2,{ns:true})});
    const fly=um[0];
    const ppl=[];[[-9,0],[-5.4,2.6],[6.4,.6],[9.4,3.6],[-1.6,-3.6],[3.2,3.8],[-3.4,4.4],[11,-.6],[-11.6,3]].forEach(([x,z],i)=>ppl.push({x,z,yaw:Math.atan2(1.4-x,1.2-z),top:[0xff8a8a,0x6aa8e8,0xf4d23a,0x8ad88a,0xc8a8e8,0xf4f4f6][i%6],bottom:[0x2a6ae8,0xff5a5a,0x2a2a32][i%3],ph:i*.7}));
    PEOPLE(k,ppl,{anim:'cheer'});
    /* 카메라맨 (새우깡 봉지 든) + 몰려드는 갈매기 떼 */
    k.npc(4.4,3.4,-2.2,'film',true,30,CAMMAN());const bag=B(.3,.4,.12,0xd8282a,4.9,1.2,3.4);
    const gulls=[];for(let i=0;i<14;i++){const g=new THREE.Group();k.root.add(g);const GB=Bx(g);GB(.5,.18,.2,0xf4f4f6,0,0,0);GB(.16,.16,.16,0xf4f4f6,.3,.08,0);GB(.12,.04,.05,0xffb42a,.44,.06,0);
      const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl);g.add(wr);Bx(wl)(.3,.03,.6,0xb8bcc4,0,0,.3);Bx(wr)(.3,.03,.6,0xb8bcc4,0,0,-.3);gulls.push({g,wl,wr,ph:i/14,r:1.4+(i%4)*.6,h:2.2+(i%5)*.5})}
    /* 하늘로 날아간 새우깡 조각 · 날아가는 파라솔 · 모래성 */
    const chips=[];for(let i=0;i<10;i++)chips.push({m:B(.1,.04,.05,0xf0c070,0,0,0,{ns:true}),ph:i/10});
    for(let i=0;i<3;i++){B(.8-i*.2,.4,.8-i*.2,0xe0c890,-3.6,.2+i*.4,2.6,{ns:true})}k.M(new THREE.ConeGeometry(.15,.3,6),0xe0c890,-3.6,1.35,2.6);
    const tick=LOWER(k,['해운대 피서 인파 생중계… 오늘 30만 명','앗! 갈매기 떼가 카메라맨 새우깡을…','파라솔도 바람에 날아가는 중','기자 "방송 사고 아닙니다… 아마도"'],-3.6,6.2,-8.4,12,.5);
    k.ticks.push(T=>{tick(T);waves.forEach((w,i)=>{w.position.z=-10.5-i*1.4+((T*.5+i*.3)%1.4);w.scale.x=.6+.4*Math.sin(T+i)});boat.position.x=14-((T*.6)%30);
      gulls.forEach(o=>{const a=T*(1.2+o.ph)+o.ph*PI*2;o.g.position.set(4.6+Math.cos(a)*o.r,o.h+Math.sin(T*3+o.ph*9)*.3,3.2+Math.sin(a)*o.r);o.g.rotation.y=-a-PI/2;const f=Math.sin(T*14+o.ph*20)*.7;o.wl.rotation.x=f;o.wr.rotation.x=-f});
      bag.rotation.z=Math.sin(T*6)*.5;chips.forEach(o=>{const q=(T*.7+o.ph)%1;o.m.position.set(4.9+Math.cos(o.ph*30)*q*2,1.4+q*2.4-q*q*1.6,3.4+Math.sin(o.ph*30)*q*2);o.m.rotation.y=T*5});
      const q=(T*.12)%1;fly.position.set(-10+q*16,2.6+Math.sin(q*PI)*4,-2-q*4);fly.rotation.z=T*2;fly.rotation.x=Math.sin(T*3)*.6});GFIN(k)});
})();
