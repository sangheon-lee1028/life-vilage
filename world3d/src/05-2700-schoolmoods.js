/* ===== 🏫 학교 사건 연출: 사건마다 방·주인공 자리·카메라·조명·소품이 전부 다르다 =====
 * 열쇠 sm_* 는 사건 연결표(99zzzzzzzzz-event-scenes.js)가 쓴다. 방 하나를 사건 하나가 통째로 쓴다.
 * o.fix = 정해 둔 카메라 그대로(06-stage aimCamera), o.lit = 장면 전용 조명(05-0265 hevLights), o.smTick = 움직이는 소품. */
(function(){
const UNI=m=>({top:0xf6f6f6,jacket:0x2a3a5a,bottom:0x3a3f52,tie:0x8a2a3a,skirt:!m,ribbon:null,shoe:0x222222});
const GYM=(m,c)=>({top:c||0x2a6ac8,jacket:null,bottom:c||0x2a4a8a,tie:null,skirt:false,ribbon:null,shoe:0xeeeeee});
const TCH=(m,j)=>({top:0xffffff,jacket:j||0x5a4a3a,bottom:0x3a3a46,tie:m?0x7a1f2b:null,skirt:!m,ribbon:null,shoe:0x222222});
const txt=(k,pw,ph,x,y,z,draw,ry)=>canvasPlane(pw,ph,Math.round(pw*130),Math.round(ph*130),draw,k.root,x,y,z,ry);
/* 칠판: 첫 줄은 크게 */
const board=(k,x,y,z,pw,ph,lines,ry,col)=>{k.B(ry?.1:pw+.2,ph+.2,ry?pw+.2:.1,0x8a6a44,x-(ry?.06:0),y,z-(ry?0:.06),{ns:true});
  txt(k,pw,ph,x,y,z+(ry?0:.01),(c,w,h)=>{c.fillStyle=col||'#1f5a42';c.fillRect(0,0,w,h);lines.forEach((l,i)=>hT(c,l,w/2,h*(i+1)/(lines.length+1),Math.min(i?34:52,w/(l.length*.95+1)),i?'#e8f4ea':'#fff6b0'))},ry)};
/* 창문: 하늘색으로 시간대를 보여 준다. side 'l' 은 왼쪽 벽 */
const win=(k,side,a,sky,w,h)=>{w=w||2.2;h=h||1.7;const g=new THREE.Group();k.root.add(g);if(side==='l'){g.position.set(-k.W/2+.04,2.6,a);g.rotation.y=Math.PI/2}else g.position.set(a,2.6,-k.D/2+.04);
  box(w+.16,h+.16,.06,0xf0ead8,0,0,0,g,{ns:true});glow(w,h,.02,sky,0,0,.05,g);box(.07,h,.04,0xf0ead8,0,0,.08,g,{ns:true});box(w,.07,.04,0xf0ead8,0,0,.08,g,{ns:true})};
/* 책상+의자: (x,z)는 책상 가운데, r=0 이면 앉은 사람이 -z 를 본다. 돌려주는 값이 앉는 자리 */
const desk=(k,x,z,r,o)=>{o=o||{};const g=new THREE.Group();g.position.set(x,o.y||0,z);g.rotation.y=r||0;k.root.add(g);
  box(1.7,.09,1.0,o.top||0xe0c89a,0,1.1,0,g);for(const dx of[-.76,.76])for(const dz of[-.4,.4])box(.09,1.05,.09,0x6a6e78,dx,.54,dz,g,{ns:true});
  box(1.56,.05,.66,0x8a8e98,0,.86,-.12,g,{ns:true});box(1.72,.035,1.02,0x8a6a45,0,1.05,0,g,{ns:true});for(const dx of[-.76,.76])for(const dz of[-.4,.4])box(.13,.05,.13,0x2a2a30,dx,.025,dz,g,{ns:true});   // 책 넣는 칸 · 테두리 · 발
  if(!o.noChair)schoolChair(g,0,1.05,o.chair);
  if(!o.bare){box(.6,.04,.44,0xfafaf4,-.3,1.17,.1,g,{ns:true});box(.34,.05,.06,0xd84a4a,.35,1.17,.2,g,{ns:true})}
  return {g,x:x+Math.sin(r||0)*1.05,z:z+Math.cos(r||0)*1.05,yaw:Math.PI+(r||0)}};
const kid=(k,x,z,yaw,pose,male,outfit,o2)=>addNpc(k.o,x,z,yaw,Object.assign({pose,male,age:16,outfit:outfit||UNI(male)},o2||{}));
const sitAt=(k,d,male,pose,outfit,o2)=>kid(k,d.x,d.z,d.yaw,pose||'study',male,outfit,o2);
/* 떠다니는 것 */
const floaters=(k,n,make)=>{const L=[];for(let i=0;i<n;i++)L.push(make(i));return L};
const bubble=(k,x,y,z,t,bg,fg,ry)=>{const p=txt(k,1.3,.56,x,y,z,(c,w,h)=>{c.clearRect(0,0,w,h);hBox(c,2,2,w-4,h-12,bg||'#fff',26);c.fillStyle=bg||'#fff';c.beginPath();c.moveTo(w*.42,h-14);c.lineTo(w*.5,h);c.lineTo(w*.58,h-14);c.fill();hT(c,t,w/2,(h-12)/2,Math.min(38,w/(t.length*.95+.6)),fg||'#222')},ry||0);return p};
const cone=(k,x,z,col,op,r,h)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.2,h||4.2,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op||.13,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,(h||4.2)/2,z);m.userData.fx=1;k.root.add(m);return m};
const bulb=(k,x,y,z,col,i,d)=>{const l=new THREE.PointLight(col,i,d||9);l.position.set(x,y,z);k.root.add(l);return l};

/* key, {room:[W,D,H,바닥,벽,굽도리], lit, cam:[px,py,pz, lx,ly,lz], hero:{x,z,yaw,sit}, make(k)} */
const SM=(key,d)=>{
  const {root,cx}=newRoot(),B=Bx(root),[W,D,H,fl,wa,tr,fk]=d.room;
  roomShell(root,W,D,H,fl,wa,tr,fk||'wood');
  const h=d.hero,sp={stand:{x:h.x,y:h.y||0,z:h.z,yaw:h.yaw},sit:h.sit?{x:h.x,y:0,z:h.z,yaw:h.yaw,h:h.h}:null};
  const c=d.cam,o=regScene(key,{root,cx,spots:sp,cam:{pos:[c[0],c[1],c[2]],look:[c[3],c[4],c[5]]},env:{hemi:.8,sun:.4},bg:d.lit.sky,fix:1,lit:d.lit});
  const k={o,root,B,W,D,H};
  o.smTick=d.make(k)||null;
};

/* ① 야자 꿀잠: 캄캄한 창가, 스탠드 하나, 낮게 가까이 */
SM('sm_doze',{room:[11,9,4.2,0x8a6a48,0x3a4466,0x2a2e48],lit:HL(0x0e1430,.34,0x7080c0,.1,0x8090ff),
  hero:{x:-3.2,z:-.55,yaw:0,sit:1},cam:[-.9,2.2,3.3,-3.1,1.35,.2],
  make:k=>{desk(k,-3.2,.5,Math.PI);win(k,'l',-.8,0x1a2a5a);win(k,'b',-1.6,0x1a2a5a);glow(.35,.35,.02,0xfff2c0,-1.3,3.1,-4.4,k.root);
    k.B(.08,.5,.08,0x333,-3.95,1.4,.55);glow(.3,.14,.3,0xffd080,-3.95,1.7,.55,k.root);bulb(k,-3.7,2.0,.6,0xffb860,1.5,6);
    for(const [x,z] of[[0,-1.4],[2.6,-1.4],[2.6,1.4]]){const s=desk(k,x,z,0,{bare:1})}
    const Z=floaters(k,4,i=>txt(k,.34,.34,-3.0,2.3,-.5,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,'Z',w/2,h/2,40,'#cfe0ff')}));
    return T=>Z.forEach((m,i)=>{const u=(T*.3+i/4)%1;m.position.set(-3.0+u*.9,2.1+u*1.2,-.45);m.scale.setScalar(.5+u)})}});

/* ② 급식비·교재비: 노을 지는 교실 뒤편, 안내문 앞에서 옆모습 */
SM('sm_fee',{room:[11,9,4.2,0xb08a5a,0xe8c8a0,0x9a7048],lit:HL(0xe8905a,.5,0xffc890,.55,0xff9a50),
  hero:{x:-.6,z:-2.0,yaw:Math.PI+.35},cam:[3.4,2.3,.5,-.4,1.8,-2.6],
  make:k=>{k.B(3.6,2.2,.08,0xb8905a,-1.3,2.3,-4.44,{ns:true});
    txt(k,1.6,1.9,-2.0,2.3,-4.38,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);hT(c,'가정통신문',w/2,28,28,'#222');[['급식비','68,000원'],['교재비','42,000원'],['체험학습','35,000원']].forEach((r,i)=>{hT(c,r[0],16,80+i*40,20,'#444','left');hT(c,r[1],w-16,80+i*40,20,'#c82a2a','right')});hT(c,'이번 주까지 납부',w/2,h-30,22,'#c82a2a')});
    txt(k,1.0,.8,-.3,2.5,-4.38,(c,w,h)=>{c.fillStyle='#fff6a8';c.fillRect(0,0,w,h);hT(c,'미납자는',w/2,34,22,'#333');hT(c,'행정실로',w/2,70,24,'#c82a2a')});
    win(k,'l',0,0xffb070,3.4,2.0);for(const [x,z] of[[-3.2,1.4],[-.6,1.4],[2.0,1.4],[2.0,-1.2]])desk(k,x,z,0);k.B(1.6,1.3,.7,0x8a6a44,2.6,.65,-4.1);
    k.B(.36,.02,.26,0xfafaf4,-.35,1.3,-2.3,{ns:true})}});

/* ③ 놀림: 머리 위 차가운 불빛, 셋에게 둘러싸여, 위에서 내려다본다 */
SM('sm_tease',{room:[11,10,4.4,0x8a8e98,0x9aa0ac,0x5a606a,'tile'],lit:HL(0x333a48,.4,0xa0b0d0,.2,0xc0d0f0),
  hero:{x:0,z:.45,yaw:0,sit:1},cam:[3.4,4.9,5.0,0,.9,.6],
  make:k=>{desk(k,0,1.5,Math.PI);kid(k,-1.7,.3,1.57,'wave',true);kid(k,1.7,.4,-1.45,'idle',false);kid(k,-1.0,-1.1,.6,'wave',true);
    for(const x of[-3.6,3.6])for(const z of[-2.4,1.8])desk(k,x,z,0,{bare:1});board(k,0,2.6,-4.9,4.4,1.7,['자 습']);
    cone(k,0,.6,0xcfe0ff,.14,1.7,4.6);bulb(k,0,3.6,.6,0xd0e0ff,1.2,8);
    const a=bubble(k,-2.0,2.45,.3,'ㅋㅋㅋ'),b=bubble(k,1.9,2.55,.4,'야, 쟤 봐'),c=bubble(k,-.9,2.7,-1.1,'ㅋㅋ');
    return T=>[a,b,c].forEach((m,i)=>{m.position.y=[2.45,2.55,2.7][i]+Math.abs(Math.sin(T*4+i*2))*.12})}});

/* ④ 체육복·가방이 사라짐: 사물함 복도, 텅 빈 칸 */
SM('sm_gone',{room:[12,7,4.2,0x9aa0a8,0xc8d4dc,0x7a8a98,'tile'],lit:HL(0x8a98ac,.58,0xd0e0f8,.28,0xd0e0ff),
  hero:{x:.55,z:-1.45,yaw:Math.PI-.55},cam:[-2.9,1.5,1.2,.35,1.45,-2.6],
  make:k=>{for(let i=0;i<10;i++){const x=-4.5+i*1.0,open=i===5;k.B(.94,2.7,.6,open?0x2a2e38:(i%2?0x6a8ab0:0x7a9ac0),x,1.35,-3.15);
      if(open){k.B(.08,2.6,.86,0x8aaad0,x+.5,1.35,-2.45);k.B(.8,.06,.5,0x5a5f68,x,1.9,-3.0,{ns:true})}else{k.B(.06,.3,.05,0x333,x+.3,1.5,-2.83,{ns:true});k.B(.5,.1,.04,0xfafaf4,x,2.3,-2.83,{ns:true})}}
    txt(k,.8,.34,.5,2.95,-2.8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);hT(c,'2-3 · 17번',w/2,h/2,22,'#333')});
    k.B(1.6,.12,.5,0x8a6a44,-3.4,.5,-1.2);for(const x of[-4.1,-2.7])k.B(.1,.46,.4,0x555,x,.23,-1.2,{ns:true});
    bulb(k,.5,3.4,-1.6,0xe0f0ff,.8,7);const q=txt(k,.5,.6,.5,3.0,-1.9,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,'?',w/2,h/2,70,'#ffd23f')});
    return T=>{q.position.y=3.0+Math.sin(T*2)*.1}}});

/* ⑤ 표적: 넓게 물러나서, 구석에 혼자. 멀리서 수군거리는 무리 */
SM('sm_target',{room:[13,11,4.6,0x6a5a48,0x6a6878,0x3a3848],lit:HL(0x1c1c2a,.4,0x9090b8,.14,0xa0a0d0),
  hero:{x:3.7,z:2.25,yaw:Math.PI,sit:1},cam:[7.0,4.2,6.4,.8,1.1,-.2],
  make:k=>{desk(k,3.7,1.2,0);k.B(.5,.02,.06,0x8a2a2a,3.6,1.19,1.35,{ns:true});k.B(.06,.02,.4,0x8a2a2a,4.0,1.19,1.2,{ns:true});
    for(const [x,z] of[[-4,-2.4],[-1.4,-2.4],[1.2,-2.4],[-4,.4],[-1.4,.4],[1.2,.4],[-4,3.2],[-1.4,3.2]])desk(k,x,z,0,{bare:1});
    kid(k,-4.6,-4.2,.9,'idle',true);kid(k,-3.4,-4.4,-.2,'wave',false);kid(k,-2.3,-4.1,-1.0,'idle',false);
    crumple(k.root,2.6,3.0,1);crumple(k.root,2.9,2.4,2);crumple(k.root,4.6,3.6,3);
    cone(k,3.7,2.0,0xfff2d0,.12,1.5,4.6);bulb(k,3.7,3.4,2.2,0xfff0d0,1.4,6);
    const a=bubble(k,-3.6,2.7,-4.0,'쟤 또 혼자야','#d8d4e8','#333',.5);return T=>{a.position.y=2.7+Math.sin(T*1.4)*.08}}});

/* ⑥ 괴롭힘에 끼었다: 학교 뒤편 담벼락, 해 질 녘, 당하는 아이 어깨 너머로 */
SM('sm_gang',{room:[12,9,3.4,0x6a6660,0x9a5a48,0x4a3a34,'stone'],lit:HL(0x8a3a30,.45,0xff9a70,.4,0xff6a40),
  hero:{x:-.4,z:-.9,yaw:.2},cam:[2.3,2.3,4.6,-.5,1.35,-.8],
  make:k=>{for(let i=0;i<7;i++)k.B(.04,3.3,.05,0x7a4a3a,-5.4+i*1.8,1.65,-4.45,{ns:true});
    kid(k,-1.9,-.6,.7,'wave',true);kid(k,1.0,-1.2,-.4,'idle',true);kid(k,.45,1.5,Math.PI+.2,'idle',false,null,{scale:.86});
    for(const x of[3.4,4.4]){meshIn(k.root,cylOf(.42,.36,1.0,14),0x3a6a4a,x,.5,-3.6);k.B(.9,.1,.9,0x2a4a34,x,1.05,-3.6,{ns:true})}
    for(let i=0;i<5;i++)k.B(.9,.5,.7,0xb89058,-4.6+(i%2)*.9,.25+Math.floor(i/3)*.52,-3.4+(i%3)*.2);
    txt(k,2.6,.7,0,2.6,-4.38,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,'CCTV 없는 곳',w/2,h/2,34,'#e8d0b0')});bulb(k,-3,2.8,1,0xff7a40,1.0,9)}});

/* ⑦ 피해 학생이 전학 감: 비어 버린 책상에 긴 저녁빛 */
SM('sm_left',{room:[11,9,4.2,0xa8845a,0xd8c0a0,0x8a6a48],lit:HL(0xc8985a,.42,0xffd8a0,.5,0xffb050),
  hero:{x:-1.1,z:.5,yaw:1.95},cam:[2.5,2.1,3.5,.1,1.3,.2],
  make:k=>{desk(k,.9,-.3,0,{bare:1});k.B(.42,.02,.3,0xfafaf4,.9,1.17,-.3,{ns:true});meshIn(k.root,cylOf(.09,.07,.26,10),0x9ac8e8,1.4,1.28,-.5,false);for(let i=0;i<5;i++)meshIn(k.root,sphOf(.07),i%2?0xfafaf4:0xffd23f,1.4+Math.cos(i*1.26)*.1,1.52,-.5+Math.sin(i*1.26)*.1,false);
    for(const [x,z] of[[-2.4,-2.2],[.9,-2.8],[3.6,-1.0],[3.6,1.8],[-3.6,1.6]])desk(k,x,z,0);
    win(k,'l',-1.2,0xffc060,3.0,2.2);board(k,1.0,2.6,-4.4,4.2,1.6,['오늘의 당번','빈 자리 1']);
    const m=new THREE.Mesh(new THREE.BoxGeometry(5.4,.02,1.3),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.22,depthWrite:false}));m.position.set(-1.4,.04,-.6);m.rotation.y=-.15;m.userData.fx=1;k.root.add(m);bulb(k,-3,2.2,-1,0xffa840,1.2,9)}});

/* ⑧ 떨리는 발표: 칠판 앞에 서고, 교실 맨 뒤에서 모두의 뒤통수 너머로 */
SM('sm_talk',{room:[12,11,4.6,0xc8a070,0xf0ead8,0x9a7a50],lit:HL(0x9a8a78,.5,0xfff0d8,.3,0xffe8c0),
  hero:{x:0,z:-3.4,yaw:0},cam:[1.5,3.0,2.6,-.1,1.6,-2.9],
  make:k=>{board(k,0,2.7,-5.4,5.4,2.0,['나의 꿈 발표','3번 ▶ 지금 차례']);let n=0;
    for(const z of[-1.2,1.4])for(const x of[-3.6,-1.2,1.2,3.6]){const d=desk(k,x,z,0);if(!(z>1&&x===1.2))sitAt(k,d,n%2===0,n%3?'sit':'study');n++}
    cone(k,0,-3.4,0xfff6d0,.15,1.3,4.6);bulb(k,0,3.6,-3.0,0xfff0c0,1.3,7);
    const s=floaters(k,3,i=>meshIn(k.root,sphOf(.07),0x7ac8ff,0,0,0,false));const t=bubble(k,1.5,3.0,-3.4,'저… 저는…');
    return T=>{s.forEach((m,i)=>{const u=(T*.7+i/3)%1;m.position.set((i-1)*.45,2.55-u*.8,-3.2);m.userData.fx=1});t.position.x=1.5+Math.sin(T*24)*.025}}});

/* ⑨ 조별 과제 독박: 붙인 책상 네 개, 혼자만 남아 서류 산 */
SM('sm_group',{room:[11,9,4.2,0x8a7458,0xb8bccc,0x6a6e80],lit:HL(0x1c2038,.36,0x9aa8e0,.14,0x9ab0ff),
  hero:{x:-.9,z:-.55,yaw:0,sit:1},cam:[1.7,2.7,4.3,-.2,1.35,-.2],
  make:k=>{desk(k,-.9,.5,Math.PI,{bare:1});desk(k,.82,.5,Math.PI,{bare:1});desk(k,-.9,1.52,0,{noChair:1,bare:1});desk(k,.82,1.52,0,{noChair:1,bare:1});
    schoolChair(k.root,.4,2.9);schoolChair(k.root,-1.9,3.1);
    for(const [x,z,n] of[[.2,.4,12],[1.2,.9,8],[-.1,1.5,16],[-1.5,1.6,5]])for(let i=0;i<n;i++)k.B(.5,.035,.38,[0xfafaf4,0xf0ead8,0xe4eefa][i%3],x+(rnd(i,x)-.5)*.08,1.17+i*.037,z,{ns:true});
    k.B(.6,.05,.45,0x3a3a44,-1.5,1.17,.45);glow(.5,.32,.02,0x8ac8ff,-1.5,1.38,.7,k.root);
    txt(k,3.0,1.5,1.6,2.0,-4.4,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);hT(c,'3모둠 역할',w/2,30,30,'#222');[['자료 조사','나'],['발표 자료','나'],['발표','나'],['응원','셋']].forEach((r,i)=>{hT(c,r[0],40,72+i*30,22,'#444','left');hT(c,r[1],w-40,72+i*30,24,r[1]==='나'?'#d82a2a':'#888','right')})});
    bulb(k,-.4,2.6,.8,0xffe0a0,1.3,6);scatter(k.root,8,(i,x,z)=>crumple(k.root,x-.3,z+2.2,i))}});

/* ⑩ 부반장 당선: 교탁 앞, 개표 칠판, 색종이. 올려다보는 구도 */
SM('sm_elect',{room:[12,10,4.8,0xc89a68,0xfff0d8,0xa87848],lit:HL(0xffe0a0,.7,0xfff0d0,.6,0xffd880),
  hero:{x:1.2,z:-1.5,yaw:.15},cam:[.1,1.15,3.6,.6,2.05,-2.2],
  make:k=>{board(k,.2,2.9,-4.9,6.0,2.4,['반장 선거 개표','김민준  正正正  15','★ 나  正正丅  12','→ 부반장 당선!']);
    k.B(1.5,1.3,.8,0x9a6a3a,-1.0,.65,-2.6);k.B(.6,.5,.5,0xfafaf4,-1.0,1.55,-2.6);k.B(.3,.03,.08,0x222,-1.0,1.81,-2.6,{ns:true});
    kid(k,3.2,-2.2,-.5,'wave',false);for(const [x,z] of[[-3.4,.4],[3.8,.4]]){const d=desk(k,x,z,0);sitAt(k,d,x<0,'sit')}
    const P=floaters(k,60,i=>{const m=hb(k.root,.1,.14,.012,[0xff4a6a,0xffd23f,0x4ad8ff,0x6ae07a,0xc87aff][i%5],0,0,0);m.userData.fx=1;return m});bulb(k,1.2,3.4,0,0xffd860,.9,8);
    return T=>P.forEach((m,i)=>{const u=(T*.22+rnd(i,2))%1;m.position.set(-2.6+rnd(i,1)*6.4,4.4-u*4.3,-3.6+rnd(i,3)*4);m.rotation.set(T+i,T*1.4,0)})}});

/* ⑪ 형광등 아래 졸음과의 싸움: 긴 줄을 옆에서 */
SM('sm_tube',{room:[14,8,4.0,0x8a9488,0xc4d4c4,0x6a7a6a,'tile'],lit:HL(0x223028,.44,0xd0ffd8,.14,0xe0ffe0),
  hero:{x:.9,z:-.35,yaw:Math.PI,sit:1},cam:[4.4,2.3,1.2,.2,1.45,-.7],
  make:k=>{const seats=[];for(const x of[-4.5,-2.7,-.9,.9])seats.push(desk(k,x,-1.4,0));sitAt(k,seats[0],true,'study');sitAt(k,seats[1],false,'study');sitAt(k,seats[2],true,'sit');
    for(const x of[-4.5,-2.7,-.9,.9])desk(k,x,1.6,0,{bare:1});
    const T3=[];for(const x of[-4,-.4,3]){k.B(2.4,.1,.36,0x888c90,x,3.55,-1,{ns:true});T3.push(glow(2.2,.07,.26,0xf4fff4,x,3.46,-1,k.root));bulb(k,x,3.2,-.8,0xe8fff0,.6,6)}
    board(k,-1.8,2.3,-3.9,4.4,1.3,['야간 자율 학습','정숙']);
    k.B(.7,.7,.1,0x2a2e34,2.6,2.6,-3.9,{ns:true});txt(k,.6,.6,2.6,2.6,-3.83,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);hT(c,'10:47',w/2,h/2,24,'#222')});
    for(let i=0;i<3;i++)meshIn(k.root,cylOf(.08,.08,.24,10),[0x2a6ac8,0xd84a4a,0x2a8a4a][i],.35-i*.2,1.27,-1.7,false);
    return T=>T3.forEach((m,i)=>{m.visible=!(i===2&&(T*1.7%1)<.12)})}});

/* ⑫ 대형 강의실 뒷자리: 계단식 맨 위에서 교수님과 눈 마주침 */
SM('sm_bigdoze',{room:[15,13,6,0x7a5a40,0x8a8ea0,0x4a4e60],lit:HL(0x2a2c40,.46,0xc0c8f0,.22,0xd0d8ff),
  hero:{x:1.2,z:4.65,y:1.2,yaw:Math.PI,sit:1,h:1.74},cam:[4.2,4.3,8.2,.9,2.2,.2],
  make:k=>{for(let r=0;r<4;r++){const z=-.8+r*1.75,y=r*.4;if(r)k.B(14.6,y,1.75,0x6a5040,0,y/2,z+.2);k.B(12,.1,.55,0xc8a070,0,y+1.0,z-.55);for(let i=0;i<7;i++)k.B(.1,.95,.1,0x3a2a20,-5.7+i*1.9,y+.5,z-.55,{ns:true});
      if(r<3)for(let i=0;i<5;i++){const x=-4.8+i*2.2+(r%2)*.6;schoolChair(k.root,x,z+.2,0x4a5a7a);if(y===0&&(i+r)%2===0)kid(k,x,z+.2,Math.PI,'sit',i%2===0,null,{age:21,outfit:undefined})}}
    const g=new THREE.Group();g.position.y=1.2;k.root.add(g);schoolChair(g,1.2,4.65,0x4a5a7a);
    board(k,0,3.4,-6.4,7.0,2.4,['경제학 원론','수요 곡선과 공급 곡선']);
    addNpc(k.o,-1.4,-4.6,.25,{pose:'idle',male:true,age:56,outfit:TCH(true,0x4a4a5a)});
    cone(k,-1.4,-4.6,0xfff2d0,.13,1.3,5.4);bulb(k,-1.4,3.6,-4,0xfff0c0,1.1,8);
    const e=bubble(k,-1.4,3.0,-4.3,'거기, 뒤에!','#fff','#c82a2a');const z=txt(k,.6,.6,1.9,3.8,4.1,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,'!',w/2,h/2,66,'#ffd23f')});
    return T=>{z.position.y=3.8+Math.abs(Math.sin(T*5))*.14;e.position.y=3.0+Math.sin(T*2)*.05}}});

/* ⑬ 맨 앞자리 필기왕: 교수님 쪽에서 본 아침 강의실 */
SM('sm_front',{room:[11,10,4.6,0xc8a878,0xeef4fa,0x8aa0b8],lit:HL(0xbfe4ff,.72,0xfff8ea,.7,0xfff2c8),
  hero:{x:.5,z:-.55,yaw:Math.PI,sit:1},cam:[2.3,2.35,-3.1,.1,1.5,-.4],
  make:k=>{desk(k,.5,-1.6,0);for(let i=0;i<3;i++)k.B(.4,.05,.3,[0xffd23f,0xff8fb8,0x8fd3ff][i],1.1,1.18+i*.05,-1.8,{ns:true});
    for(const [x,z] of[[-2.6,-.6],[3.1,.8],[.5,2.2],[-2.6,2.2]]){const d=desk(k,x,z,0,{bare:x>0});if(x<0)sitAt(k,d,z<0,'sit',null,{age:21})}
    addNpc(k.o,-1.3,-2.9,.55,{pose:'wave',male:false,age:49,outfit:TCH(false,0x6a3a5a)});
    board(k,0,2.7,-4.9,5.6,2.0,['통계학','평균 · 분산 · 표준편차']);win(k,'l',.6,0xcfeaff,3.6,2.2);
    const t=bubble(k,-1.5,3.0,-2.8,'자네 이름이?','#fff','#1a4a7a',2.4);const s=floaters(k,8,i=>glow(.06,.06,.06,0xfff2a0,0,0,0,k.root));bulb(k,-3,3,0,0xfff0c0,.8,8);
    return T=>s.forEach((m,i)=>{const u=(T*.4+i/8)%1;m.userData.fx=1;m.position.set(.5+Math.sin(i*2.3)*.9,1.3+u*1.6,-1.2+Math.cos(i)*.4)})}});

/* ⑭ 빼빼로데이: 책상을 붙여 둘러앉아, 분홍빛 */
SM('sm_pepero',{room:[11,9,4.2,0xd8b088,0xffe0e8,0xd898a8],lit:HL(0xffc0d0,.64,0xffe8f0,.45,0xff9ab8),
  hero:{x:0,z:-.95,yaw:0,sit:1},cam:[.3,3.6,4.9,0,1.25,0],
  make:k=>{desk(k,0,.1,Math.PI,{bare:1,top:0xf0d0b0});desk(k,0,1.12,0,{noChair:1,bare:1,top:0xf0d0b0});
    for(const [x,z,yaw,m] of[[-1.45,.6,1.57,false],[1.45,.6,-1.57,true]]){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw+Math.PI;k.root.add(g);schoolChair(g,0,0);kid(k,x,z,yaw,'sit',m)}
    for(let i=0;i<9;i++){const x=-.6+(i%3)*.6,z=.1+Math.floor(i/3)*.5;k.B(.42,.14,.2,[0xc82a3a,0x6a2a1a,0xf0a0b8][i%3],x,1.22,z,{ns:true});for(let j=0;j<3;j++){const s=hb(k.root,.035,.035,.3,0x4a2a18,x-.1+j*.1,1.33,z+.12);s.rotation.x=-.5}}
    board(k,0,2.7,-4.4,4.6,1.5,['11 · 11','♥ 빼빼로데이 ♥'],0,'#8a3a5a');
    const H=floaters(k,18,i=>{const a=hHeart(k.root,[0xff5a8a,0xff9ab8][i%2])(i);a.userData.fx=1;return a});bulb(k,0,3,1,0xff9ac0,1.0,8);
    return T=>H.forEach((m,i)=>{const u=(T*.18+rnd(i,2))%1;m.position.set((rnd(i,1)-.5)*6,1.2+u*2.8,-2+rnd(i,3)*3);m.rotation.y=T+i})}});

/* ⑮ 스승의 날 롤링페이퍼: 교탁의 선생님께 건네기 */
SM('sm_roll',{room:[12,10,4.6,0xc89a68,0xfff6e0,0xb8884a],lit:HL(0xfff0c8,.72,0xfff8e8,.6,0xffe090),
  hero:{x:-1.0,z:-1.9,yaw:1.9},cam:[1.4,2.5,3.4,-.2,1.6,-2.2],
  make:k=>{addNpc(k.o,.9,-2.4,-1.2,{pose:'wave',male:false,age:38,outfit:TCH(false,0x8a5a7a)});
    k.B(.9,.62,.05,0xfafaf4,0,1.6,-2.1,{ns:true});txt(k,.84,.56,0,1.6,-2.06,(c,w,h)=>{c.fillStyle='#fffdf0';c.fillRect(0,0,w,h);hT(c,'♥감사♥',w/2,h/2,18,'#d82a5a');['#2a6ac8','#2a8a4a','#e07a1a','#8a3ac8'].forEach((col,i)=>{hT(c,'고마워요',i%2?w-26:26,i<2?12:h-12,12,col)})},.0);
    k.B(1.8,1.1,.8,0x9a6a3a,2.6,.55,-2.8);meshIn(k.root,cylOf(.12,.09,.26,10),0x5a8ac8,2.6,1.23,-2.8,false);for(let i=0;i<6;i++)meshIn(k.root,sphOf(.11),0xe8303a,2.6+Math.cos(i)*.16,1.52+(i%2)*.1,-2.8+Math.sin(i)*.16,false);
    kid(k,-2.4,-2.4,1.2,'wave',false);kid(k,-2.0,-.6,2.3,'idle',true);
    board(k,0,2.9,-4.9,5.4,1.9,['스승의 은혜','선생님 고맙습니다!']);
    for(let i=0;i<12;i++){const x=(i<6?-5.0:3.6)+(i%3)*.5;meshIn(k.root,sphOf(.26),[0xff5a7a,0xffd23f,0x5ab0ff,0x6ae07a][i%4],x,3.4+(i%2)*.4,-4.5+(i%3)*.1,false)}
    for(const [x,z] of[[-3.8,1.6],[3.8,1.6]])desk(k,x,z,0);bulb(k,0,3.4,-.5,0xfff0b0,.8,8)}});

/* ⑯ 빌려 입은 큰 체육복: 반 팻말 있는 복도에서 마주 서기 */
SM('sm_borrow',{room:[13,7,4.2,0xd0c0a0,0xd8ecd0,0x7a9a70,'tile'],lit:HL(0xcfe8d0,.68,0xf0fff0,.55,0xfff8d0),
  hero:{x:-.8,z:-.6,yaw:1.35},cam:[.2,1.7,3.7,0,1.45,-.8],
  make:k=>{for(const [x,n] of[[-3.6,'2-2'],[3.4,'2-3']]){k.B(1.6,2.9,.1,0x9a7a50,x,1.45,-3.45,{ns:true});k.B(.9,.7,.06,0x9fd3f2,x,2.2,-3.38,{ns:true});k.B(.12,.12,.08,0xd8c060,x+.6,1.4,-3.36,{ns:true});
      txt(k,.9,.4,x,3.3,-3.38,(c,w,h)=>{c.fillStyle='#2a5a3a';c.fillRect(0,0,w,h);hT(c,n,w/2,h/2,34,'#fff')})}
    kid(k,1.0,-.6,-1.35,'idle',true,GYM(true,0x6a2ac8),{scale:1.1});
    k.B(.62,.52,.12,0xc8303a,.1,1.45,-.6,{ns:true});for(const y of[1.3,1.58])k.B(.64,.05,.13,0xffffff,.1,y,-.6,{ns:true});
    for(let i=0;i<3;i++)win(k,'b',-1.2+i*1.2,0xcfeaff,.9,1.3);bulb(k,0,3.4,0,0xffffff,.6,9);
    const a=bubble(k,1.3,2.85,-.6,'좀 클 걸?'),b=bubble(k,-1.3,2.6,-.6,'소매가…','#fff6a8');return T=>{a.position.y=2.85+Math.sin(T*2)*.06;b.position.y=2.6+Math.sin(T*2+2)*.06}}});

/* ⑰ 에어컨 눈치싸움: 푹푹 찌는 교실, 리모컨을 든 나 */
SM('sm_aircon',{room:[11,9,4.4,0xd0a060,0xffd8a0,0xd08040],lit:HL(0xffb040,.6,0xffe0a0,.65,0xff9820),
  hero:{x:.4,z:-1.2,yaw:.1},cam:[1.7,.95,3.3,.0,2.15,-2.0],
  make:k=>{k.B(3.0,.8,.5,0xf4f6fa,0,3.5,-4.2);k.B(2.7,.1,.1,0x8a9098,0,3.2,-3.92,{ns:true});
    txt(k,.9,.34,.85,3.6,-3.93,(c,w,h)=>{c.fillStyle='#0a2a3a';c.fillRect(0,0,w,h);hT(c,'26°C',w/2,h/2,34,'#6affd0')});
    const air=floaters(k,10,i=>{const m=glow(.5,.03,.03,0xbfeaff,0,0,0,k.root);m.userData.fx=1;return m});
    k.B(.2,.36,.07,0xfafaf4,.75,1.35,-.85,{ns:true});k.B(.1,.07,.02,0xd82a2a,.75,1.45,-.8,{ns:true});
    kid(k,-1.9,-1.4,.8,'wave',true,GYM(true,0xf0f0f0));kid(k,2.2,-1.6,-.8,'wave',false);
    meshIn(k.root,cylOf(.04,.04,2.0,8),0x888888,-3.8,1.0,-2.6,false);const fan=new THREE.Group();fan.position.set(-3.8,2.2,-2.5);fan.rotation.y=.6;k.root.add(fan);for(let i=0;i<3;i++){const b=new THREE.Group();b.rotation.z=i*2.09;fan.add(b);hb(b,.16,.62,.03,0x7ac8e8,0,.32,0)}
    for(const [x,z] of[[-3.4,1.2],[3.4,1.2]]){const d=desk(k,x,z,0);sitAt(k,d,x>0,'sit')}
    win(k,'l',-.4,0xfff2a0,3.0,2.0);bulb(k,-3,3,0,0xffc040,1.2,9);
    const a=bubble(k,-2.0,2.8,-1.4,'더워!!','#ff8a5a','#fff'),b=bubble(k,2.4,2.8,-1.6,'추운데…','#8fd3ff');
    return T=>{fan.rotation.z=T*9;air.forEach((m,i)=>{const u=(T*.7+i/10)%1;m.position.set(-1.2+(i%5)*.6,3.1-u*1.5,-3.8+u*1.6)});a.position.y=2.8+Math.sin(T*6)*.05;b.position.x=2.4+Math.sin(T*18)*.02}}});

/* ⑱ 짝꿍 제비뽑기: 새 짝과 나란히, 정면 가까이 */
SM('sm_seat',{room:[11,9,4.2,0xc8a478,0xdcecff,0x7a9ac8],lit:HL(0xbcd8ff,.68,0xf0f6ff,.55,0xfff0d0),
  hero:{x:-.9,z:.15,yaw:0,sit:1},cam:[.5,2.3,4.0,0,1.45,.4],
  make:k=>{desk(k,-.9,1.2,Math.PI);const d=desk(k,.9,1.2,Math.PI);sitAt(k,d,false,'sit');
    for(const [x,z] of[[-3.2,-1.6],[0,-1.9],[3.2,-1.6]]){const s=desk(k,x,z,Math.PI);sitAt(k,s,x<=0,'sit')}
    k.B(.5,.4,.4,0xe8a0b0,2.9,1.35,1.3);k.B(1.0,1.1,.8,0x9a6a3a,2.9,.55,1.3);for(let i=0;i<6;i++)k.B(.14,.02,.1,0xfafaf4,2.5+rnd(i,1)*.8,1.11,1.55+rnd(i,2)*.12,{ns:true});
    for(const [x,n] of[[-.9,'17'],[.9,'17']])txt(k,.34,.2,x,1.06,1.74,(c,w,h)=>{c.fillStyle='#fff6a8';c.fillRect(0,0,w,h);hT(c,n,w/2,h/2,28,'#c82a2a')});
    board(k,0,2.8,-4.4,4.4,1.5,['자리 바꾸는 날','같은 번호 = 짝꿍']);
    const a=bubble(k,1.6,2.4,.2,'…안녕?','#fff');bulb(k,0,3,2,0xffffff,.5,8);return T=>{a.position.y=2.4+Math.sin(T*2)*.05}}});

/* ⑲ 졸다가 눈 마주친 선생님: 선생님 어깨 뒤에서 올려다보는 나 */
SM('sm_caught',{room:[11,9,4.2,0x7a5a40,0x54506a,0x34304a],lit:HL(0x161028,.3,0x8a80c0,.1,0x9a90ff),
  hero:{x:-.2,z:.55,yaw:-.0,sit:1},cam:[2.9,2.7,4.3,.3,1.55,.9],
  make:k=>{desk(k,-.2,1.6,Math.PI);addNpc(k.o,1.6,1.5,-1.95,{pose:'idle',male:true,age:45,outfit:TCH(true,0x3a4a3a)});
    k.B(.5,.07,.4,0x2a6ac8,-.55,1.2,1.5,{ns:true});
    for(const [x,z] of[[-3,-1.6],[0,-2.0],[3,-1.6]]){const d=desk(k,x,z,0);sitAt(k,d,x<0,'study')}
    board(k,-1,2.6,-4.4,4.2,1.5,['야자 2교시','조용히']);win(k,'l',.4,0x10183a,2.8,1.9);
    cone(k,-.2,.8,0xffe0a0,.15,1.2,4.2);bulb(k,0,3.2,1.2,0xffd080,1.6,6);
    const e=bubble(k,1.7,2.6,1.4,'…','#fff','#222',.6),s=txt(k,.45,.5,-.8,2.6,.6,(c,w,h)=>{c.clearRect(0,0,w,h);hT(c,'💧',w/2,h/2,40)},.6);
    return T=>{s.position.y=2.6-((T*.5)%1)*.35}}});

/* ⑳ 혼자 있던 쉬는 시간, 이어폰 한쪽: 햇살 드는 창가, 옆모습 둘 */
SM('sm_earphone',{room:[11,9,4.2,0xc8a070,0xe8f4e8,0x8ab090],lit:HL(0xd8f0e0,.66,0xfff8e0,.66,0xffe8a0),
  hero:{x:-2.4,z:.55,yaw:Math.PI,sit:1},cam:[-.3,2.25,-3.2,-1.7,1.4,.4],
  make:k=>{desk(k,-2.4,-.5,0,{bare:1});const d=desk(k,-.85,-.5,0,{bare:1});sitAt(k,d,false,'sit');
    win(k,'l',.2,0xbfeaff,4.0,2.3);for(const [x,z] of[[2.6,-1.4],[2.6,1.6],[-2.4,-3.0]])desk(k,x,z,0,{bare:1});
    k.B(.3,.07,.46,0x2a2a32,-1.6,1.18,-.5,{ns:true});for(const [x0,x1] of[[-2.25,-1.6],[-1.6,-1.0]]){const m=hb(k.root,Math.abs(x1-x0),.02,.02,0xffffff,(x0+x1)/2,1.55,.3);m.rotation.z=x0<-2?-.55:.55;m.userData.fx=1}
    for(let i=0;i<14;i++){const m=hb(k.root,.14,.02,.09,0x7ac86a,-5.2+rnd(i,1)*.6,3.3+rnd(i,2)*.6,-1+rnd(i,3)*2.6);m.userData.fx=1}
    const N=floaters(k,9,i=>{const a=hNote(k.root)(i);a.userData.fx=1;return a});bulb(k,-4.2,2.6,.6,0xfff0b0,1.1,7);
    return T=>N.forEach((m,i)=>{const u=(T*.22+i/9)%1;m.position.set(-1.7+Math.sin(i*2+T)*.5+u*.8,1.9+u*1.7,.2+Math.cos(i)*.3)})}});

/* ㉑ 수강신청 마감: 새벽 PC방, 모니터에 빨간 마감 */
SM('sm_sugfail',{room:[11,8,4.0,0x2a2a38,0x23233a,0x14142a,'tile'],lit:HL(0x080818,.28,0x6a6ae0,.06,0x8080ff),
  hero:{x:0,z:-.25,yaw:Math.PI,sit:1},cam:[2.5,2.6,2.3,-.2,1.55,-1.4],
  make:k=>{const scr=(x,big,col,bg)=>{k.B(1.3,.85,.08,0x14141c,x,1.75,-1.55,{ns:true});k.B(.14,.3,.1,0x333,x,1.25,-1.55,{ns:true});txt(k,1.2,.75,x,1.75,-1.5,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);hT(c,'수강신청 10:00:01',w/2,18,15,'#fff');hT(c,big,w/2,h*.56,34,col);hT(c,'대기 인원 2,847명',w/2,h-12,13,'#ccc')})};
    for(const x of[-2.4,0,2.4]){desk(k,x,-1.3,0,{bare:1,top:0x3a3a4a,chair:0x8a2ac8});scr(x,x?'접속 지연':'마감','#ff4a4a',x?'#1a2a5a':'#3a0a14');k.B(.8,.05,.3,0x222,x,1.18,-1.0,{ns:true});glow(.7,.02,.04,x?0x4ad8ff:0xff40a0,x,1.22,-.86,k.root)}
    addNpc(k.o,2.4,-.25,Math.PI,{pose:'game',male:true,age:22});
    for(const [x,col] of[[-4.4,0xff40a0],[4.2,0x40d0ff]]){glow(.1,2.6,.1,col,x,1.8,-3.8,k.root);bulb(k,x,2.4,-2.6,col,.9,7)}
    const r=bulb(k,0,2.0,-.9,0xff2a2a,1.4,4),t=bubble(k,-.9,2.75,-.6,'안 돼…!','#fff','#c81a1a');return T=>{r.intensity=1.0+Math.abs(Math.sin(T*5))*.9;t.position.x=-.9+Math.sin(T*30)*.02}}});

/* ㉒ 수강신청 성공: 아침 방, 꽉 찬 시간표 앞에서 만세 */
SM('sm_sugok',{room:[10,8,4.2,0xd8b080,0xfff4c8,0xd8a050],lit:HL(0xbfe4ff,.82,0xfff8ea,.8,0xffe890),
  hero:{x:1.5,z:-.7,yaw:-.25},cam:[-.5,1.5,3.9,.2,1.85,-2.0],
  make:k=>{txt(k,3.4,2.4,-.6,2.4,-3.9,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const cols=['#ff8a8a','#ffd23f','#8fd3ff','#9be07a','#c8a0ff'];['월','화','수','목','금'].forEach((d,i)=>{const x=20+i*(w-40)/5,cw=(w-40)/5-6;hT(c,d,x+cw/2,24,24,'#333');if(i===4){hT(c,'공 강',x+cw/2,h/2+10,24,'#d82a5a');return}for(let j=0;j<4;j++)if((i+j)%3!==2)hBox(c,x,46+j*62,cw,54,cols[(i+j*2)%5],10)});},0);
    k.B(3.6,2.6,.06,0x8a6a44,-.6,2.4,-3.96,{ns:true});
    desk(k,-3.2,-2.6,0,{bare:1});k.B(.8,.05,.55,0x9aa0b0,-3.2,1.17,-2.6);glow(.7,.5,.02,0x8affb0,-3.2,1.45,-2.86,k.root);
    k.B(1.9,.45,2.6,0x8a6a44,3.9,.23,-2.4);k.B(1.8,.2,2.5,0x5a9ae8,3.9,.55,-2.4);k.B(1.2,.2,.6,0xfafaf4,3.9,.72,-3.3,{ns:true});
    win(k,'l',-.4,0xaee0ff,2.6,1.9);
    const P=floaters(k,46,i=>{const m=hb(k.root,.1,.13,.012,[0xff4a6a,0xffd23f,0x4ad8ff,0x6ae07a][i%4],0,0,0);m.userData.fx=1;return m});const t=bubble(k,2.6,2.9,-.7,'오늘은 내가 승자!','#ffd23f');
    return T=>P.forEach((m,i)=>{const u=(T*.3+rnd(i,2))%1;m.position.set(1.5+(rnd(i,1)-.5)*4.4,.3+u*3.6,-.7+(rnd(i,3)-.5)*2.4);m.rotation.set(T*2+i,T+i,0)})}});

/* ㉓ 1교시 지각: 뒷문을 살짝 열고 들어오는데 교수님 시선 */
SM('sm_late',{room:[13,11,4.6,0x9a8468,0xa8b4c8,0x5a6a84],lit:HL(0x6a7a98,.46,0xc8d8ff,.3,0xd0e0ff),
  hero:{x:3.6,z:3.7,yaw:Math.PI+.55},cam:[.0,2.7,-.2,3.0,1.5,3.6],
  make:k=>{k.B(.16,3.0,.16,0x6a4a2a,2.7,1.5,4.9);k.B(.16,3.0,.16,0x6a4a2a,4.7,1.5,4.9);k.B(2.16,.16,.16,0x6a4a2a,3.7,3.05,4.9);const dr=hb(k.root,1.7,2.9,.1,0x9a7a50,5.2,1.45,4.2,1.25);dr.userData.fx=1;
    const m=new THREE.Mesh(new THREE.BoxGeometry(1.8,.02,2.4),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.34,depthWrite:false}));m.position.set(3.4,.04,3.4);m.rotation.y=.55;m.userData.fx=1;k.root.add(m);
    let n=0;for(const z of[-1.8,.6])for(const x of[-3.8,-1.4,1.0]){const d=desk(k,x,z,0);sitAt(k,d,n%2===0,n%3?'sit':'study',null,{age:21,outfit:n%2?GYM(true,0x8a6a9a):GYM(true,0x4a8a7a)});n++}
    for(const [x,w] of[[1.0,3.2],[5.6,1.8]])k.B(w,3.9,.18,0xa8b4c8,x,1.95,4.95);k.B(2.1,.8,.18,0xa8b4c8,3.7,3.5,4.95);
    addNpc(k.o,1.5,2.7,.95,{pose:'idle',male:true,age:58,outfit:TCH(true,0x5a4a3a)});
    board(k,-1.2,2.8,-5.4,5.6,2.0,['1교시 · 09:00','출석 체크 완료']);
    k.B(.8,.8,.1,0x2a2e34,3.6,3.4,-5.4,{ns:true});txt(k,.7,.7,3.6,3.4,-5.33,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);hT(c,'09:17',w/2,h/2,28,'#d82a2a')});
    bulb(k,3.8,2.8,3.8,0xfff0b0,1.3,6);const e=bubble(k,1.5,2.75,2.7,'(못 본 척)','#fff','#333',3.7);return T=>{e.position.y=2.75+Math.sin(T*1.5)*.05}}});

/* ㉔ 전학 첫날: 낯선 교실 앞, 모두의 눈길 */
SM('sm_newschool',{room:[12,10,4.6,0xb89068,0xe0e4ec,0x8a90a0],lit:HL(0x9aa8c0,.6,0xe0e8ff,.45,0xfff0d0),
  hero:{x:-.9,z:-2.9,yaw:.25},cam:[-3.6,2.3,3.0,.2,1.45,-2.2],
  make:k=>{addNpc(k.o,1.0,-3.1,-.3,{pose:'wave',male:true,age:40,outfit:TCH(true,0x4a5a7a)});
    board(k,0,2.7,-4.9,5.2,1.9,['전학생','새 친구가 왔어요']);
    let n=0;for(const z of[-.6,1.9])for(const x of[-2.6,.4,3.4]){const d=desk(k,x,z,0,{bare:n===5});if(n!==5)sitAt(k,d,n%2===0,n%2?'sit':'study');n++}
    k.B(.8,.6,.6,0xc89a62,-2.4,.3,-3.6);k.B(.82,.06,.14,0xe0c890,-2.4,.62,-3.6,{ns:true});k.B(.55,.7,.3,0x3a6a9a,-1.9,.35,-2.4);
    win(k,'l',.8,0xdfe8f8,3.0,1.9);const a=bubble(k,2.6,2.55,-.6,'누구?','#fff','#333',-.7),b=bubble(k,3.4,2.35,1.9,'어디서?','#fff','#333',-.7);
    cone(k,-.9,-2.9,0xfff6e0,.1,1.2,4.6);return T=>{a.position.y=2.55+Math.sin(T*2)*.06;b.position.y=2.35+Math.sin(T*2+2)*.08}}});

/* ㉕ 비밀이 퍼진 복도: 긴 복도를 걷는 나, 뒤에서 수군수군 */
SM('sm_secret',{room:[9,15,4.4,0x6a6478,0x7a6a8a,0x3a3050,'tile'],lit:HL(0x1a1030,.34,0xa890e0,.14,0xa080ff),
  hero:{x:.6,z:3.0,yaw:.12},cam:[1.5,2.0,7.6,-.3,1.5,.2],
  make:k=>{for(let i=0;i<5;i++){const z=-5.8+i*2.6;k.B(.08,1.5,1.7,0x2a2440,-4.4,2.5,z,{ns:true});glow(.04,1.3,1.5,i%2?0x8a70c0:0x6a58a0,-4.34,2.5,z,k.root);k.B(.1,.08,1.9,0x8a7aa8,-4.36,1.7,z,{ns:true})}
    for(let i=0;i<4;i++)k.B(.9,2.6,.6,i%2?0x54487a:0x625690,-1.8+i*1.0,1.3,-7.0);
    kid(k,-3.0,.4,.9,'idle',false);kid(k,-2.3,-.5,.4,'wave',true);kid(k,3.1,-1.6,-.6,'idle',true);kid(k,2.3,-2.4,-.1,'wave',false);
    const B=[bubble(k,-2.9,2.55,.4,'들었어?','#d8c8ff','#2a1a4a',.3),bubble(k,-2.0,3.1,-.5,'진짜래','#fff','#333',.2),bubble(k,2.9,2.55,-1.6,'쟤잖아','#d8c8ff','#2a1a4a',-.2),bubble(k,2.0,3.15,-2.4,'헐…','#fff')];
    cone(k,.6,3.0,0xe0d0ff,.13,1.1,4.4);bulb(k,.6,3.2,3.4,0xe0d0ff,1.1,6);
    return T=>B.forEach((m,i)=>{m.position.y=[2.55,3.1,2.55,3.15][i]+Math.sin(T*2.4+i*1.7)*.1})}});
})();
