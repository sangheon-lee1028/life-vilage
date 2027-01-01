/* ===== ✈️ 첫 해외여행 공항 대작전 (20살 공통 미니게임) =====
 * W A S D : 걷기 / K : 체크인 · 짐 집기/넣기 · 캐리어 붙잡기 · 탑승
 * 차례: 환전 → 체크인 → 수하물 무게 맞추기 → 보안검색 → 면세점 심부름(기억) → 바뀌는 게이트 → 기내 좌석 찾기
 * 방해: 단체 관광객 · 탐지견 · 청소 카트 · 굴러가는 캐리어. 시간 제한 없음.
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgAir{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgAir canvas{display:block;height:100%}
#mgAir .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgAir .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #4ac8c8;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgAir .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgAir .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgAir .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgAir .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgAir .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgAir .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgAir .msg.on{opacity:1}
#mgAir .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgAir .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgAir .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgAir .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgAir .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgAirCss')){const s=document.createElement('style');s.id='mgAirCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgAir';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c2838);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff6ea,0x605868,.72));
  const sun=new THREE.DirectionalLight(0xfff0d8,.45);sun.position.set(-5,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,12,9),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const label=(s,x,y,z,par,wd,bg,fg)=>{const c=document.createElement('canvas');c.width=384;c.height=72;const g=c.getContext('2d');
    const paint=(t,b,f)=>{g.clearRect(0,0,384,72);g.fillStyle=b||'rgba(255,250,236,.96)';g.fillRect(6,8,372,56);g.fillStyle=f||'#2a1a24';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,192,38,356)};
    paint(s,bg,fg);const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));const w=wd||2;sp.scale.set(w,w*.1875,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);
    sp.set=(t,b,f)=>{paint(t,b,f);tx.needsUpdate=true};return sp};
  const person=(o,h)=>{let p=null;try{p=W3.person(Object.assign({noProp:true,age:28},o))}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,(o.outfit||{}).top||0x5a6a8a,0,.65,0,g);BX(.4,.4,.4,0xffdcc0,0,1.35,0,g);scene.add(g);return{g}}
    const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar((h||2.05)/Math.max(1,b.max.y-b.min.y));scene.add(p.g);return p};
  const pose=(p,n,t)=>{if(W3.pose&&p.g.children.length)try{W3.pose(p,n,t)}catch(e){}};



  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=8;aim.visible=false;scene.add(aim);
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const goalEl=document.createElement('div'),holdEl=document.createElement('div');goalEl.className=holdEl.className='card';side.append(goalEl,holdEl);
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const miss=(s,sec)=>{fails++;say(s,sec||2);draw()};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}
  const hero=o=>person({male,age:20,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:Object.assign({jacket:null,tie:null,ribbon:null,skirt:false,hood:null,cap:null,hat:0,bag:null,costume:null},o)});
  const folk=(m,age,top,bottom,h)=>person({male:!!m,age,outfit:{top,jacket:null,tie:null,ribbon:null,bottom,skirt:false}},h||1.95);
  const board=(w,h,px,x,y,z,paint)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);const tx=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);scene.add(m);m.set=f=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);tx.needsUpdate=true};m.set(paint);return m};
  const txt=(g,s,x,y,px,col,max)=>{g.fillStyle=col;g.font="900 "+px+"px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,max)};

  legend.textContent='W A S D 걷기 · K 환전 / 체크인 / 짐 빼기 / 담기 / 사기 / 탑승 / 앉기';
  /* ---- 공항 ---- */
  BX(26,.2,32,0xd8dce4,0,-.1,-2.5);for(let x=-12;x<13;x+=1.6)BX(.03,.012,32,0xb8c0cc,x,.006,-2.5);for(let z=-18;z<13;z+=1.6)BX(26,.012,.03,0xb8c0cc,0,.006,z);
  BX(26,4.4,.3,0xc8d8e8,0,2.1,-18.4);for(const x of[-13,13])BX(.3,2.0,32,0xc8d0dc,x,1.0,-2.5);
  /* 창밖 비행기 */
  BX(24,1.7,.06,MB(0x9ad8f8),0,3.1,-18.2);
  {const p=G(null,-5,3.0,-18.05);BX(3.6,.55,.1,MB(0xf8f8fc),0,0,0,p);BX(.5,.9,.1,MB(0x3a78d8),-1.7,.55,0,p);BX(1.2,.2,.12,MB(0xc8d0dc),.1,-.3,.02,p);for(let i=0;i<8;i++)BX(.18,.14,.12,MB(0x3a5a8a),-.9+i*.3,.08,.01,p)}
  /* 안내 바닥선 · 기둥 · 광고판 · 출발 전광판 · 화분 · 짐수레 */
  {const F="'Noto Sans KR','Malgun Gothic',sans-serif";
    const pl=(w,h,px,draw,x,y,z,ry,flatY)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,color:0xe8e8e8}));m.position.set(x,y,z);if(flatY)m.rotation.x=-Math.PI/2;else m.rotation.y=ry||0;scene.add(m);return m};
    for(const s of[-1,1]){BX(.14,.012,30,0xf0c040,s*11.2,.012,-2.5);BX(.14,.012,30,0x4a8ad8,s*10.8,.012,-2.5)}
    const arrow=(g,w,h)=>{g.fillStyle='rgba(74,138,216,.55)';g.beginPath();g.moveTo(w/2,8);g.lineTo(w-14,h*.55);g.lineTo(w*.66,h*.55);g.lineTo(w*.66,h-8);g.lineTo(w*.34,h-8);g.lineTo(w*.34,h*.55);g.lineTo(14,h*.55);g.fill()};
    for(const z of[.9,-1.7,-7,-12.6])pl(.9,1.3,96,arrow,0,.022,z,0,true);
    for(const z of[5,-2,-9,-15.5])for(const s of[-1,1]){CY(.36,.36,3.4,0xe8ecf2,s*12.4,1.7,z);CY(.42,.42,.16,0x8a98b0,s*12.4,.1,z);CY(.42,.42,.14,0x8a98b0,s*12.4,3.3,z)}
    const ad=(bg,t,u)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#fff';g.textAlign='center';g.font='900 46px '+F;g.fillText(t,w/2,h*.48);g.font='700 26px '+F;g.fillText(u,w/2,h*.78)};
    [[5,'#2a8ab0','제주 바다','이번 여름엔 여기!'],[-2,'#c86a4a','교토 단풍','천 년의 골목길'],[-9,'#6a5ab0','파리의 밤','직항 주 3회'],[-15.5,'#3a8a5a','알프스','눈 덮인 봉우리']].forEach(([z,c,t,u],i)=>{pl(2.8,1.3,384,ad(c,t,u),-12.82,1.25,z+2.2,Math.PI/2);pl(2.8,1.3,384,ad(c,t,u),12.82,1.25,z-2.2,-Math.PI/2)});
    const dep=(g,w,h)=>{g.fillStyle='#10141c';g.fillRect(0,0,w,h);g.fillStyle='#ffb020';g.font='900 30px '+F;g.fillText('✈ 출발 DEPARTURES',20,40);g.font='700 23px '+F;[['10:20','도쿄','탑승중'],['10:55','방콕','수속중'],['11:30','파리','지연'],['12:05','시드니','정시']].forEach((r,i)=>{g.fillStyle='#e8ecf4';g.fillText(r[0],24,80+i*32);g.fillText(r[1],160,80+i*32);g.fillStyle=r[2]==='지연'?'#ff5a4a':'#4aff8a';g.fillText(r[2],320,80+i*32)})};
    for(const x of[-9,9])pl(4,1.7,448,dep,x,2.9,-18.14);
    for(const [x,z] of[[-11.9,9.8],[11.9,9.8],[-11.9,1.2],[11.9,-5],[-11.9,-12.4],[11.9,-12.4]]){CY(.45,.35,.7,0x6a6e7a,x,.35,z);SP(.55,0x4a9a50,x,1.15,z);SP(.34,0x5aaa58,x+.2,1.65,z)}
    for(const [x,z,c] of[[-10,5.6,0xe84a3a],[10.2,6.4,0x3a78d8],[-9.6,-1.6,0x4ab870]]){BX(1.1,.14,.75,0x9aa0ac,x,.28,z);BX(.08,.9,.6,0x9aa0ac,x-.55,.75,z);for(const a of[-.4,.4])for(const b of[-.28,.28])CY(.12,.12,.1,0x1a1a20,x+a,.12,z+b).rotation.x=Math.PI/2;BX(.8,.5,.55,c,x+.05,.6,z);BX(.6,.34,.45,0xf0b840,x,1.02,z)}}

  /* 구역 칸막이: 가운데 문만 열고 닫는다 */
  const rail=z=>{for(const s of[-1,1]){BX(11.4,.1,.1,0x3a4a6a,s*7.3,.85,z);for(let x=1.7;x<13;x+=2.2)CY(.07,.09,.9,0xc8ccd4,s*x,.45,z)}
    for(const s of[-1,1])BX(.25,1.5,.3,0x8a98b0,s*1.55,.75,z);
    const bar=BX(2.9,.16,.12,0xe84a3a,0,.95,z),lamp=SP(.17,MB(0xff4a3a),1.55,1.66,z);return{z,open(){bar.visible=false;lamp.material.color.set(0x3ae86a);this.is=true},is:false}};
  const D1=rail(-.4),D2=rail(-5.6),D3=rail(-11.2);
  /* 1) 체크인 */
  const AIRS=shuffle([['마을항공',0x2a8a5a],['구름항공',0x5a7ac8],['바다항공',0x2a9ab0]]);
  const counters=AIRS.map(([nm,c],i)=>{const x=-5.4+i*5.4;BX(3,.95,.9,c,x,.47,2.2);BX(3.2,.09,1.0,0xf4f4f8,x,.98,2.2);BX(.6,.4,.08,0x22242c,x+.8,1.25,2.2);
    const p=folk(i%2,27,0xf4f4f8,0x2a3a5a,2.0);p.g.position.set(x-.4,.3,1.25);label(nm,x,.62,2.95,null,2.6,'#2a3a6a','#fff');return{nm,x,p}});
  /* 2) 보안검색 */
  BX(2.2,.8,.9,0x8a92a4,0,.4,-3.2);BX(2.3,.08,1.0,0x3a3c46,0,.84,-3.2);label('🎒 내 가방',0,1.95,-3.6,null,2);
  BX(2.2,.7,1.0,0x5a8ac0,-6,.35,-3.2);BX(2.0,.06,.85,0xc8d8e8,-6,.73,-3.2);label('✅ 검색대 바구니',-6,1.9,-3.2,null,3.2,'#2a8a5a','#fff');
  CY(.75,.6,1.0,0xc84a4a,6,.5,-3.2);CY(.62,.62,.03,0x2a1a1a,6,1.01,-3.2);label('🚫 버리는 통',6,1.9,-3.2,null,2.8,'#c83a2a','#fff');
  const ITEMS=[['💻','노트북',1],['📱','휴대폰',1],['🔋','보조배터리',1],['📷','카메라',1],['🧴','큰 생수병',0],['✂️','가위',0],['🔪','과도',0],['🧨','폭죽',0]];
  const bag=shuffle(shuffle(ITEMS.filter(i=>i[2])).slice(0,4).concat(shuffle(ITEMS.filter(i=>!i[2])).slice(0,4)));
  const icon=(e,x,y,z,w)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.font="72px 'Segoe UI Emoji',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(e,64,70);
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(w||.8,w||.8,1);s.position.set(x,y,z);s.renderOrder=6;scene.add(s);return s};
  /* 3) 게이트 */
  const GATES=[['A1',-9],['B2',-3],['C3',3],['D4',9]];
  GATES.forEach(([n,x])=>{BX(2.4,2.6,.25,0x3a4a6a,x,1.3,-18.1);BX(1.8,2.2,.1,0x1a2438,x,1.1,-17.94);BX(1.0,1.0,.6,0x8a92a4,x+1.5,.5,-16.8);label('게이트 '+n,x,3.2,-17.7,null,2.4,'#ffd447','#2a1a08')});
  for(const x of[-6,0,6])for(let i=-1;i<=1;i++){BX(.6,.1,.6,0x4a5a8a,x+i*.66,.5,-13.9);BX(.6,.6,.1,0x4a5a8a,x+i*.66,.85,-13.62);BX(.5,.45,.5,0x8a92a4,x+i*.66,.22,-13.9)}
  let gate=pick(GATES)[0],changes=0,chT=1.2;
  const sign=board(3.6,.9,512,0,3.6,-11.2,()=>{});
  const signDraw=()=>sign.set((g,w,h)=>{g.fillStyle='#10141c';g.fillRect(0,0,w,h);txt(g,'마을항공 도쿄행  게이트 '+gate,w/2,h/2,40,'#ffb020',w-20)});

  /* 0) 환전소 */
  const money=shuffle([['달러 💵',0x3a7a4a],['엔화 💴',0x8a3a6a],['유로 💶',0x3a5a9a]]);
  const booths=money.map(([nm,c],i)=>{const x=-6+i*6;BX(2.4,.9,.8,c,x,.45,7.6);BX(2.6,.08,.9,0xf4f4f8,x,.94,7.6);const p=folk(i%2,31,0xf4f4f8,0x2a2a3a,1.9);p.g.position.set(x,.25,6.75);label(nm,x,.5,8.1,null,2.2,'#fff8e6','#2a1a20');return{nm,x,p}});
  label('💱 환전소',-9.6,2.4,7.4,null,2.6,'#2a3a6a','#fff');
  /* 2) 수하물 저울 */
  const SX=9.6,SZ2=2.6;BX(1.7,.22,1.3,0x3a3c46,SX,.11,SZ2);BX(1.5,.05,1.1,0x8a92a4,SX,.25,SZ2);
  const wbd=board(2.4,.8,384,SX,2.3,SZ2-.8,()=>{});CY(.05,.05,2.0,0x8a8a92,SX,1.0,SZ2-.85);
  const HEAVY=shuffle([['🏋️','아령',4],['🧸','곰 인형',2],['🧥','겨울 코트',3],['🍜','라면 묶음',1],['📚','두꺼운 만화책',5]]).map((h,i)=>{const x=5.2+i*1.6,z=5.2;const s=icon(h[0],x,.75,z,.8);const l=label(h[1]+' '+h[2]+'kg',x,.2,z+.55,null,1.45);s.visible=l.visible=false;return{nm:h[1],kg:h[2],x,z,s,l,out:false}});
  let onScale=false;const weight=()=>27-HEAVY.reduce((a,h)=>a+(h.out?h.kg:0),0);
  const wDraw=()=>wbd.set((g,w,h)=>{g.fillStyle='#10141c';g.fillRect(0,0,w,h);const k=weight();txt(g,onScale?k+' kg':'수하물 저울',w/2,h*.4,onScale?64:44,!onScale?'#fff':k<=23?'#4aff8a':'#ff5a4a',w-20);txt(g,'제한 23kg',w/2,h*.82,28,'#c8d0dc')});
  /* 4) 면세점: 엄마 심부름 (잠깐 보여 주고 지운다) */
  const GOODS=[['🧴','선크림'],['💄','립스틱'],['🍫','초콜릿'],['🕶️','선글라스'],['⌚','손목시계'],['🧣','스카프'],['🍵','녹차 세트'],['🧸','기념 인형']];
  const shelves=shuffle(GOODS.slice()).map(([e,nm],i)=>{const x=-9+(i%4)*6,z=i<4?-7.2:-9.4;BX(2.0,.6,.7,0x8a6a9a,x,.3,z);BX(2.1,.08,.8,0xf4f0f8,x,.64,z);const s=icon(e,x,1.15,z,.8);label(nm,x,.3,z+.45,null,1.5);return{e,nm,x,z,s,got:false}});
  label('🛍 면세점',0,3.0,-6.2,null,2.6,'#6a2a8a','#fff');
  const wish=shuffle(shelves.slice()).slice(0,3);let memoT=0,bought=0;
  /* 6) 기내 (멀리 따로 만든다) */
  const CX=40,SEAT=[['A',-2.35],['B',-1.4],['C',1.4],['D',2.35]],ROWS=[10,11,12,13,14,15,16,17],rowZ=r=>5-(r-10)*2.1;
  const my={row:pick([13,14,15,16,17]),col:pick(['A','B','C','D'])};
  BX(8,.2,22,0x3a4a6a,CX,-.1,-2.5);BX(1.7,.02,22,0x8a3a4a,CX,.02,-2.5);for(const s of[-3.6,3.6]){BX(.25,1.6,22,0xe8ecf4,CX+s,.8,-2.5);for(let z=6;z>-13;z-=1.4)BX(.06,.55,.7,MB(0x9ad8f8),CX+s*.96,1.1,z)}
  const TONE=[0xd86a6a,0x5a9ad8,0x7ab86a,0xe8b050,0x9a7ac8,0xe890b0];
  ROWS.forEach((r,ri)=>{const z=rowZ(r);for(const s of[-1,1]){const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='#ffd447';g.beginPath();g.arc(48,48,46,0,7);g.fill();txt(g,String(r),48,51,58,'#2a1a08');const q=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));q.scale.set(.66,.66,1);q.position.set(CX+s*.55,.3,z-.15);q.renderOrder=5;scene.add(q)};
    SEAT.forEach(([col,dx],ci)=>{const x=CX+dx;BX(.82,.18,.7,0x2a3a7a,x,.45,z);BX(.82,.6,.16,0x34488a,x,.82,z+.38);
      const mine=r===my.row&&col===my.col;if(!mine&&(ri*5+ci*3)%7){const c=TONE[(ri*3+ci)%6];BX(.5,.55,.34,c,x,.82,z+.1);SP(.22,0xf6d2b4,x,1.34,z+.08);SP(.23,[0x2a1a10,0x5a3a20,0x1a1a20][(ri+ci)%3],x,1.42,z+.13,null,[1,.75,1]);BX(.46,.16,.34,0x3a3a48,x,.62,z-.16)}})});
  const crew={z:-9,dir:1,p:folk(0,28,0x2a3a6a,0x2a3a6a,1.95)};const trolley=G(null,CX,0,-9);BX(.8,.85,.65,0xc8ccd4,0,.55,0,trolley);for(const a of[-.2,.2]){CY(.09,.09,.3,0x4ab870,a,1.14,0,trolley)}
  for(const s of[-.3,.3])SP(.1,0x1a1a20,s,.1,0,trolley);crew.p.g.visible=true;
  /* ---- 방해 ---- */
  const tour={x:-10,dir:1,z:4.3,m:[[0,0x1c],[1,0],[0,0]].map((_,i)=>folk(i%2,50,[0xffd447,0xff8a5a,0xffd447][i],0x5a5a6a,1.85))};
  const flag=G(null,0,0,0);CY(.03,.03,2.6,0x8a8a92,0,1.3,0,flag);BX(.7,.4,.04,0xe84a3a,.36,2.4,0,flag);
  const dog={x:-4,dir:1,z:-1.9};const dg=G(null,dog.x,0,dog.z);BX(.9,.42,.4,0x8a5a2a,0,.48,0,dg);BX(.38,.38,.36,0x8a5a2a,.55,.78,0,dg);BX(.22,.16,.22,0x3a2a1a,.8,.72,0,dg);for(const s of[-.14,.14]){BX(.1,.22,.06,0x3a2a1a,.5,1.02,s,dg);for(const a of[-.3,.3])BX(.11,.3,.11,0x6a4420,a,.15,s,dg)}BX(.32,.09,.09,0x8a5a2a,-.58,.68,0,dg).rotation.z=-.6;
  label('탐지견',0,1.5,0,dg,1.4,'#2a3a6a','#fff');
  const cart={x:8,dir:-1,z:-15.4};const cg=G(null,cart.x,0,cart.z);BX(1.5,.5,.9,0xf0c040,0,.5,0,cg);BX(.1,.9,.8,0x8a8a92,.7,1.1,0,cg);for(const a of[-.55,.55])for(const b of[-.45,.45])CY(.2,.2,.14,0x1a1a20,a,.2,b,cg).rotation.x=Math.PI/2;

  /* ---- 나 · 캐리어 ---- */
  const me=hero({top:0x5ab0e8,bottom:0x3a4a6a,shoe:0xf4f4f4});
  const P={x:0,z:11,yaw:Math.PI,stun:0,safe:0,hold:null};
  const bagG=G(null,0,0,11.8);BX(.62,.85,.38,0xe8603a,0,.55,0,bagG);BX(.66,.08,.42,0xffd447,0,.62,0,bagG);BX(.05,.5,.05,0x8a8a92,-.18,1.2,0,bagG);BX(.05,.5,.05,0x8a8a92,.18,1.2,0,bagG);BX(.42,.06,.06,0x2a2a32,0,1.46,0,bagG);for(const a of[-.22,.22])SP(.09,0x1a1a20,a,.09,0,bagG);
  const C={x:0,z:11.8,roll:false,vx:0,vz:0,t:rnd(9,14)};
  let heldIc=null;
  let phase=0,idx=0,hasPass=false;
  const setHold=it=>{P.hold=it;if(heldIc){scene.remove(heldIc);heldIc=null}if(it)heldIc=icon(it[0],P.x,2.6,P.z,.75)};
  const top=icon(bag[0][0],0,1.35,-3.2,.85);top.visible=true;
  const STEP=['엔화 환전','마을항공 체크인','수하물 23kg 맞추기','짐 검사','면세점 심부름','게이트 탑승','내 자리 앉기'];
  function draw(){hud.innerHTML=`<span>✈️ 첫 해외여행 공항 대작전</span><span>💥 실수 ${fails}</span>`;
    goalEl.innerHTML='<b>🧳 도쿄까지</b>'+STEP.map((n,i)=>`<div class="${phase>i?'ok':''}">${'①②③④⑤⑥⑦'[i]} ${n}${i===3&&phase===3?` ${idx}/${bag.length}`:''}${i===5&&phase===5?' '+gate:''}</div>`).join('')+
      (phase===2?'<small>저울에서 K → 바닥의 짐을 K로 빼기 → 다시 저울에서 K<br>너무 많이 빼도 안 된다</small>':phase===3?'<small>전자기기는 바구니 · 액체와 날붙이, 화약은 버리기</small>':phase===4?(memoT>0?`<div style="background:#ffd447;border-radius:8px;padding:4px 8px">📱 엄마: ${wish.map(w=>w.e+w.nm).join(', ')} 사 와! (${Math.ceil(memoT)})</div>`:`<small>엄마가 부탁한 것 3개 (${bought}/3)<br>문자는 지워졌다. 기억해!</small>`):phase===6?`<small>좌석 <b style="display:inline;font-size:18px">${my.row}${my.col}</b> · A B는 왼쪽, C D는 오른쪽</small>`:'');
    holdEl.innerHTML='<b>✋ 손에 든 것</b>'+(P.hold?P.hold[0]+' '+P.hold[1]:'없음')+(hasPass?`<br><small>🎫 도쿄행 ${my.row}${my.col}</small>`:'')};
  /* ---- 행동 ---- */
  const near=()=>{let best=null,bd=9;const see=(x,z,lim,o)=>{const d=Math.hypot(P.x-x,P.z-z);if(d<lim&&d<bd){bd=d;best=o}};
    if(C.roll){see(C.x,C.z,1.5,{kind:'bag',x:C.x,z:C.z,y:2.3});if(best)return best}
    if(phase===0)booths.forEach(c=>see(c.x,8.6,1.4,{kind:'booth',c,x:c.x,z:7.6,y:2.4}));
    if(phase===1)counters.forEach(c=>see(c.x,3.2,1.5,{kind:'counter',c,x:c.x,z:2.2,y:2.3}));
    if(phase===2){see(SX,SZ2+1.0,1.2,{kind:'scale',x:SX,z:SZ2,y:3.3});if(onScale)HEAVY.forEach(h=>see(h.x,h.z,.85,{kind:'heavy',h,x:h.x,z:h.z,y:1.9}))}
    if(phase===3){see(0,-2.3,1.4,{kind:'mybag',x:0,z:-3.2,y:2.6});see(-5,-2.8,1.5,{kind:'tray',x:-6,z:-3.2,y:2.6});see(5,-2.9,1.5,{kind:'trash',x:6,z:-3.2,y:2.6})}
    if(phase===4&&memoT<=0)shelves.forEach(g=>{if(!g.got)see(g.x,g.z+1.0,1.3,{kind:'goods',g,x:g.x,z:g.z,y:2.2})});
    if(phase===5)GATES.forEach(([n,x])=>see(x,-16.2,1.5,{kind:'gate',n,x,z:-17.6,y:3.9}));
    if(phase===6)ROWS.forEach(r=>{const z=rowZ(r);if(Math.abs(P.z-z)<1.0&&Math.abs(P.x-CX)>.2)see(P.x,z,1.0,{kind:'seat',r,left:P.x<CX,x:CX+(P.x<CX?-1.8:1.8),z,y:2.4})});
    return best};
  const swapTop=()=>{top.material.map.dispose();const n=icon(bag[idx][0],0,1.35,-3.2,.85);top.material.map=n.material.map;scene.remove(n);top.visible=true};
  function act(){if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='bag'){C.roll=false;C.t=rnd(10,16);say('캐리어를 붙잡았다!',1.2)}
    else if(n.kind==='booth'){if(n.c.nm.startsWith('엔화')){phase=1;say('"엔화 챙겼다! 이제 체크인하자."',2.4)}else miss(`"어, 도쿄 가는데 ${n.c.nm.split(' ')[0]}를 바꿀 뻔했네!"`)}
    else if(n.kind==='counter'){if(n.c.nm==='마을항공'){hasPass=true;phase=2;say(`직원: "${my.row}${my.col} 좌석이에요. 짐은 옆 저울에서 23kg까지!"`,3)}else miss(`직원: "손님, 여기는 ${n.c.nm}이에요."`)}
    else if(n.kind==='scale'){if(!onScale){onScale=true;HEAVY.forEach(h=>{h.s.visible=h.l.visible=true});C.roll=false;say('삐—! 27kg. 바닥의 짐을 골라 빼자',2.4)}
      else{const k=weight();if(k>23)miss(`직원: "아직 ${k}kg이에요!"`);else if(k<22){miss('"필요한 것까지 다 뺐잖아…" 다시 담았다');HEAVY.forEach(h=>{h.out=false;h.s.material.opacity=1})}
        else{phase=3;HEAVY.forEach(h=>{h.s.visible=h.l.visible=false});D1.open();say(`직원: "${k}kg, 통과! 보안검색대로 가세요."`,2.6)}}wDraw()}
    else if(n.kind==='heavy'){const h=n.h;h.out=!h.out;h.s.material.opacity=h.out?.3:1;say(h.nm+(h.out?' 뺐다':' 다시 담았다')+` (${weight()}kg)`,1.2);wDraw()}
    else if(n.kind==='mybag'){if(P.hold){say('손에 든 것부터 담자',1);return}if(idx>=bag.length)return;setHold(bag[idx]);top.visible=false;say(bag[idx][1],.9)}
    else if(n.kind==='tray'||n.kind==='trash'){if(!P.hold){say('가방에서 물건을 꺼내자',1.1);return}
      const ok=(n.kind==='tray')===!!P.hold[2],nm=P.hold[1];setHold(null);idx++;
      if(ok)say(n.kind==='tray'?`${nm} 통과!`:`${nm} 은(는) 안 되지. 버렸다`,1.2);else miss(n.kind==='tray'?`삐비빅! ${nm} 은(는) 반입 금지!`:`앗, ${nm} 은(는) 버리면 안 되는데!`);
      if(idx<bag.length)swapTop();else{phase=4;D2.open();memoT=7;say('📱 엄마한테 문자가 왔다! 빨리 외우자',3)}}
    else if(n.kind==='goods'){const g=n.g;if(wish.includes(g)){g.got=true;g.s.visible=false;bought++;say(`${g.nm} 샀다! (${bought}/3)`,1.3);if(bought>=3){phase=5;D3.open();signDraw();say(`전광판: "마을항공 도쿄행, 게이트 ${gate}"`,3)}}else miss(`"${g.nm}…? 엄마가 이건 아니랬는데"`)}
    else if(n.kind==='gate'){if(C.roll){say('캐리어를 먼저 챙기자!',1.2);return}
      if(n.n===gate){phase=6;P.x=CX;P.z=7;P.hold=null;C.roll=false;bagG.visible=false;say(`승무원: "어서 오세요! ${my.row}${my.col} 좌석입니다."`,3)}else miss(`직원: "${n.n}은 다른 비행기예요! 내 건 ${gate}!"`)}
    else if(n.kind==='seat'){const sideOk=n.left===(my.col<'C');if(n.r===my.row&&sideOk){phase=7;const x=CX+SEAT.find(a=>a[0]===my.col)[1];P.x=x;P.z=rowZ(my.row)+.05;finish()}
      else miss(n.r===my.row?'"아, 반대쪽이네! 죄송합니다"':`손님: "여긴 제 자리인데요?" (${n.r}열)`)}
    draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};draw();
    overlay(`<h2>✈️ 이륙 성공!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 치의 허둥댐도 없었다. '}${g==='S'?'창밖 구름을 보며 여유롭게 주스를 마신다. 여행 고수의 탄생!':g==='A'?'무사히 앉았다. 이제 도쿄다!':g==='B'?'땀범벅이 되어 겨우 안전벨트를 맸다.':'마지막 탑승 안내 방송에 이름이 불린 뒤에야 앉았다…'}</p>`,'출발!',()=>end(result))}
  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;cam.fov=clamp(2*Math.atan(.53/cam.aspect)*180/Math.PI,40,78);cam.updateProjectionMatrix()}
  addEventListener('resize',rs);


  function canStand(x,z){if(phase>=6)return Math.abs(x-CX)<.75&&z<7.5&&z>-10.8;
    if(x<-12.3||x>12.3||z>12.6||z<-16.6)return false;
    if(z<8.1&&z>6.2&&[-6,0,6].some(a=>Math.abs(x-a)<1.45))return false;
    if(Math.abs(x-9.6)<1.0&&Math.abs(z-2.6)<.85)return false;
    if(phase>=1&&[[-7.2],[-9.4]].some(([r])=>Math.abs(z-r)<.55)&&[-9,-3,3,9].some(a=>Math.abs(x-a)<1.2))return false;
    for(const d of[D1,D2,D3])if(Math.abs(z-d.z)<.45&&!(d.is&&Math.abs(x)<1.25))return false;
    if(counters.some(c=>Math.abs(x-c.x)<1.85&&z<2.9&&z>.6))return false;
    if(z<-2.55&&z>-3.85&&(Math.abs(x)<1.4||Math.abs(x+6)<1.4||Math.abs(x-6)<1.0))return false;
    if(z<-13.2&&z>-14.4&&[-6,0,6].some(a=>Math.abs(x-a)<1.3))return false;return true}
  function move(dx,dz){if(canStand(P.x+dx,P.z))P.x+=dx;if(canStand(P.x,P.z+dz))P.z+=dz}
  function bump(s,fx,fz){P.safe=1.8;P.stun=.4;const d=Math.hypot(P.x-fx,P.z-fz)||1;move((P.x-fx)/d*.7,(P.z-fz)/d*.7);miss(s)}
  function world(dt){
    tour.x+=tour.dir*2.1*dt;if(tour.x>10){tour.x=10;tour.dir=-1}if(tour.x<-10){tour.x=-10;tour.dir=1}
    if(P.safe<=0&&[0,1,2].some(i=>Math.hypot(P.x-(tour.x-tour.dir*i*.9),P.z-tour.z)<.75))bump('단체 관광객과 쾅! "아이고!"',tour.x,tour.z);
    dog.x+=dog.dir*1.9*dt;if(dog.x>8){dog.x=8;dog.dir=-1}if(dog.x<-8){dog.x=-8;dog.dir=1}
    if(P.safe<=0&&Math.hypot(P.x-dog.x,P.z-dog.z)<.8)bump('🐕 "킁킁… 멍!" 가방을 다시 뒤졌다',dog.x,dog.z);
    cart.x+=cart.dir*3.2*dt;if(cart.x>11){cart.x=11;cart.dir=-1}if(cart.x<-11){cart.x=-11;cart.dir=1}
    if(P.safe<=0&&Math.abs(P.x-cart.x)<1.15&&Math.abs(P.z-cart.z)<.8)bump('🛺 "비켜요, 비켜!"',cart.x,cart.z);
    if(phase===5&&P.z<-11.6){chT-=dt;if(changes<3&&chT<=0){changes++;chT=rnd(3.5,5);gate=pick(GATES.filter(g=>g[0]!==gate))[0];signDraw();draw();say(`📢 "게이트가 ${gate}(으)로 변경되었습니다!"`,3)}}
    /* 캐리어: 가끔 제멋대로 굴러간다 (보안검색 때는 맡겨 둔다) */
    if(memoT>0){memoT-=dt;draw()}
    if(phase>=6){crew.z+=crew.dir*1.5*dt;if(crew.z>3){crew.z=3;crew.dir=-1}if(crew.z<-10){crew.z=-10;crew.dir=1}
      if(P.safe<=0&&Math.abs(P.z-(crew.z))<.95){P.safe=2;P.stun=.4;P.z=clamp(P.z+(P.z>crew.z?1.4:-1.4),-10.8,7.5);miss('승무원: "손님, 카트 지나갈게요!"')}return}
    if(phase!==3&&!onScale||phase>3&&phase<6){if(!C.roll){C.t-=dt;if(C.t<=0){C.roll=true;const a=rnd(0,6.3);C.vx=Math.cos(a)*2.3;C.vz=Math.sin(a)*1.2;C.life=9;say('🧳 캐리어가 굴러간다! 잡아!',2)}}
      else{C.life-=dt;const nx=C.x+C.vx*dt,nz=C.z+C.vz*dt;if(canStand(nx,C.z))C.x=nx;else C.vx*=-1;if(canStand(C.x,nz))C.z=nz;else C.vz*=-1;
        if(C.life<=0){C.roll=false;C.t=rnd(9,15);miss('안내방송: "주인 없는 가방이 있습니다…" 창피하다')}}}}
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    let moving=false;
    if(state==='play'&&P.stun<=0){let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;move(ix*4.6*dt,iz*4.6*dt);P.yaw=Math.atan2(ix,iz)}}
    if(state==='play')world(dt);
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*24)*.15:0;pose(me,moving?'walk':'idle',t);
    if(P.hold&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    if(heldIc)heldIc.position.set(P.x,2.65,P.z);
    if(!C.roll){if(phase===2&&onScale){C.x=SX;C.z=SZ2}else if(phase!==3){const bx=P.x-Math.sin(P.yaw)*.75,bz=P.z-Math.cos(P.yaw)*.75;C.x+=(bx-C.x)*Math.min(1,dt*10);C.z+=(bz-C.z)*Math.min(1,dt*10)}else{C.x=1.9;C.z=-1.2}}
    if(phase===7){me.g.position.set(P.x,.32,P.z-.05);me.g.rotation.y=Math.PI;pose(me,'sit',t)}
    trolley.position.set(CX,0,crew.z);crew.p.g.position.set(CX,0,crew.z-.75*1);crew.p.g.rotation.y=0;pose(crew.p,state==='play'&&phase>=6?'walk':'idle',t);if(crew.p.arms)crew.p.arms.forEach(a=>a.rotation.x=-1.1);
    booths.forEach((c,i)=>pose(c.p,'idle',t+i));
    bagG.position.set(C.x,phase===2&&onScale?.27:0,C.z);bagG.rotation.y=C.roll?t*7:P.yaw;bagG.rotation.z=C.roll?.12:0;
    tour.m.forEach((p,i)=>{p.g.position.set(tour.x-tour.dir*i*.9,0,tour.z);p.g.rotation.y=tour.dir*Math.PI/2;pose(p,state==='play'?'walk':'idle',t+i)});flag.position.set(tour.x+tour.dir*.45,0,tour.z);
    dg.position.set(dog.x,0,dog.z);dg.rotation.y=dog.dir>0?0:Math.PI;cg.position.set(cart.x,0,cart.z);
    counters.forEach((c,i)=>pose(c.p,'idle',t+i));
    ring.position.set(P.x,.06,P.z);const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    if(phase>=6){const cz=clamp(P.z,-7,4);cam.position.set(CX,11,cz+8.5);cam.lookAt(CX,0,cz-1.2);sun.position.set(CX-5,13,7);sun.target.position.set(CX,0,0);sun.target.updateMatrixWorld()}
    else{const cz=clamp(P.z,-14.5,9);cam.position.set(P.x*.25,13.5,cz+11.8);cam.lookAt(P.x*.25,0,cz-.9)}}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[공항]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();signDraw();wDraw();rs();
  overlay(`<h2>✈️ 첫 해외여행 공항 대작전</h2><p>스무 살 첫 해외여행! 마을항공 도쿄행을 놓치지 말자.<br>환전 → 체크인 → 짐 무게 → 보안검색 → 면세점 → 게이트 → 내 자리. 게이트는 갑자기 바뀔 수 있다!</p><p>W A S D 걷기 · K 로 고르기 · 집기 · 담기 · 앉기<br>단체 관광객 · 탐지견 · 청소 카트 · 기내 카트 · 굴러가는 캐리어 조심!</p>`,'시작하기',()=>{state='play';say('"좋아, 첫 해외여행이다!"',1.8)});
  window.__airDbg={P,C,keys,act,step,counters,booths,HEAVY,shelves,wish,my,rowZ,crew,weight,bag,GATES,get memo(){return memoT},setGate(g){gate=g;signDraw();draw()},get gate(){return gate},get phase(){return phase},get idx(){return idx},get state(){return state},get fails(){return fails},tour,dog,cart,canStand};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c3_airport={title:'첫 해외여행 공항 대작전',run};
})();
