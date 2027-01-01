/* ===== 📦 첫 자취방 이사 대작전 (20살 공통 미니게임) =====
 * W A S D : 걷기 / K : 들기 · 놓기 · 확인 · 치우기
 * 가구 7개를 규칙대로 놓고, 엄마가 오기 전에 방을 치운다. 시간 제한 없음.
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgMov{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgMov canvas{display:block;height:100%}
#mgMov .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgMov .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #f0a04a;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgMov .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgMov .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgMov .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgMov .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgMov .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgMov .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgMov .msg.on{opacity:1}
#mgMov .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgMov .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgMov .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgMov .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgMov .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMovCss')){const s=document.createElement('style');s.id='mgMovCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgMov';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a1c3a);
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
    const paint=(t,b,f)=>{g.clearRect(0,0,384,72);g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";const bw=Math.min(372,Math.max(64,g.measureText(t).width+40));g.fillStyle=b||'rgba(255,250,236,.96)';g.fillRect(192-bw/2,8,bw,56);g.fillStyle=f||'#2a1a24';g.textAlign='center';g.textBaseline='middle';g.fillText(t,192,38,356)};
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

  const icon=(e,x,y,z,s,par)=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='rgba(255,252,240,.95)';g.beginPath();g.arc(48,48,44,0,7);g.fill();g.font="56px 'Segoe UI Emoji',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(e,48,52);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));sp.scale.set(s||.8,s||.8,1);sp.position.set(x,y,z);sp.renderOrder=6;(par||scene).add(sp);return sp};
  legend.textContent='W A S D 걷기 · K 들기 / 놓기 / 확인 / 치우기';
  /* ---- 원룸 (가로 8칸 × 세로 6칸) ---- */
  const CS=1.3,NC=8,NR=6,cx=c=>(c-3.5)*CS,cz=r=>(r-2.5)*CS,toC=x=>Math.round(x/CS+3.5),toR=z=>Math.round(z/CS+2.5);
  const flip=Math.random()<.5,F=c=>flip?7-c:c;
  const WIN=[[F(4),0],[F(5),0]],OUT=[[F(1),0],[F(6),0],[F(0),2],[F(7),1]],WATER=[[F(7),0],[F(7),1]],DOOR=[F(3),5];
  const has=(list,c,r)=>list.some(a=>a[0]===c&&a[1]===r);
  scene.background.set(0xbfe4ff);BX(40,.2,30,0x8ab87a,0,-.14,0);
  for(let c=0;c<NC;c++)for(let r=0;r<NR;r++){const m=BX(CS-.03,.04,CS-.03,(c+r)%2?0xd8b888:0xcfae7e,cx(c),0,cz(r));m.castShadow=false}
  BX(NC*CS+.4,.04,2.4,0xa8a8b0,0,-.01,cz(5)+CS/2+1.2);
  const WZ=cz(0)-CS/2-.12,WX=NC*CS/2+.12;
  BX(NC*CS+.5,2.2,.2,0xf2e8d8,0,1.1,WZ);for(const s of[-1,1])BX(.2,.9,NR*CS,0xe8dcc8,s*WX,.45,0);
  {const x=(cx(WIN[0][0])+cx(WIN[1][0]))/2;BX(2.4,1.1,.06,0xf8f8f8,x,1.35,WZ+.1);BX(2.2,.95,.03,MB(0xa8dcf8),x,1.35,WZ+.14);BX(.06,.95,.02,0xf8f8f8,x,1.35,WZ+.16);label('🪟 창문',x,2.45,WZ+.2,null,1.6)}
  OUT.forEach(([c,r])=>{const side=r>0,x=side?(c<4?-WX+.14:WX-.14):cx(c),z=side?cz(r):WZ+.14,y=side?1.05:.75;BX(side?.06:.3,.34,side?.3:.06,0xffffff,x,y,z);icon('🔌',x,y+.45,z,.55)});
  icon('🚰',cx(WATER[0][0]),1.6,WZ+.25,.65);
  {const m=BX(CS*.8,.03,CS*.7,0x4a7a5a,cx(DOOR[0]),.035,cz(DOOR[1]));m.castShadow=false;label('🚪 현관',cx(DOOR[0]),.3,cz(5)+CS/2+.1,null,1.5)}
  /* 꾸밈: 벽시계·액자, 방 밖의 덤불·나무·이삿짐 */
  {const x=cx(F(3));const a=CY(.3,.3,.06,0x3a3a44,x,1.6,WZ+.12);a.rotation.x=Math.PI/2;const b=CY(.25,.25,.02,0xfdfcf6,x,1.6,WZ+.16);b.rotation.x=Math.PI/2;BX(.03,.17,.01,0x1a1a22,x,1.67,WZ+.18);BX(.14,.03,.01,0x1a1a22,x+.06,1.6,WZ+.18);
    const px=cx(F(2));BX(.8,.62,.05,0x8a6a48,px,1.45,WZ+.12);BX(.68,.5,.02,MB(0xbfe4ff),px,1.45,WZ+.15);SP(.09,MB(0xfff0a0),px+.16,1.56,WZ+.16);BX(.68,.17,.02,MB(0x7ab86a),px,1.29,WZ+.165)}
  for(const s of[-1,1]){for(const [z,r] of[[-3.4,.62],[-1.7,.42],[.2,.55],[2.2,.4]]){SP(r,0x5a9a4a,s*(WX+1.0),r*.6,z);SP(r*.6,0x6aae58,s*(WX+1.55),r*.45,z+.5)}
    CY(.14,.18,1.2,0x8a6a48,s*(WX+2.3),.6,-2.6);SP(.9,0x4a8a48,s*(WX+2.3),1.7,-2.6)}
  for(const [x,z,w,h] of[[6.0,3.6,.9,.6],[6.15,4.55,.65,.45],[-6.1,4.1,.8,.55]]){BX(w,h,w*.8,0xc8a070,x,h/2,z);BX(w*.18,.02,w*.82,0xe8d0a0,x,h+.01,z)}
  /* 마룻결 · 벽지 아랫단 · 커튼 · 골목길과 이삿짐 트럭 · 이웃집 · 울타리 · 꽃 · 구름 */
  {const line=(w,d,c,x,y,z)=>{const m=BX(w,.004,d,c,x,y,z);m.castShadow=false;return m};
    for(let c=0;c<NC;c++)for(let r=0;r<NR;r++)for(let k=-1;k<=1;k+=2)line(CS-.1,.018,0xbc9a6c,cx(c),.022,cz(r)+k*CS/6);
    BX(NC*CS+.4,.42,.04,0xc8a888,0,.21,WZ+.12);BX(NC*CS+.4,.06,.07,0x9a7a5a,0,.45,WZ+.13);
    {const x=(cx(WIN[0][0])+cx(WIN[1][0]))/2;for(const s of[-1,1]){BX(.34,1.25,.06,0xf09a8a,x+s*1.34,1.33,WZ+.18);BX(.4,.1,.1,0xd87a6a,x+s*1.34,1.05,WZ+.2)}BX(3.2,.08,.08,0x8a6a48,x,2.0,WZ+.16)}
    /* 앞 골목 */
    line(30,2.0,0x7a7e88,0,.0,7.5);for(let x=-13;x<14;x+=1.8)line(.8,.09,0xffe080,x,.006,7.5);line(30,.18,0xd8d4c8,0,.012,6.45);
    /* 이삿짐 트럭 */
    {const g=G(null,-7.85,0,1.4);g.rotation.y=-Math.PI/2+.06;g.scale.setScalar(.74);BX(2.6,1.5,1.6,0xf4f4f8,-.5,1.15,0,g);BX(2.62,.3,1.62,0x3a8ad8,-.5,1.0,0,g);BX(1.1,1.15,1.6,0x3a8ad8,1.4,.95,0,g);BX(.04,.5,1.3,MB(0xbfe4ff),1.97,1.2,0,g);BX(4,.18,1.5,0x3a3a44,.2,.4,0,g);
      for(const a of[-1.25,1.4])for(const b of[-.82,.82]){const w=CY(.34,.34,.22,0x1a1a20,a,.34,b,g);w.rotation.x=Math.PI/2;const h=CY(.14,.14,.24,0xc8ccd4,a,.34,b,g);h.rotation.x=Math.PI/2}}
    /* 이웃집 */
    for(let i=0;i<7;i++){const x=-11.4+i*3.8,h=1.7+(i*5%3)*.4,z=WZ-2.9;BX(2.8,h,1.6,[0xf2c8a8,0xc8d8f0,0xf0e0a0,0xd8c8e8,0xc8e8c8][i%5],x,h/2,z);const r=CY(0,2.15,1.0,[0xc85a4a,0x5a7ab8,0x8a6a5a][i%3],x,h+.5,z);r.rotation.y=Math.PI/4;r.scale.z=.6;for(const a of[-.65,.65])BX(.6,.55,.05,MB(0xbfe4f4),x+a,h*.6,z+.82)}
    for(let x=-12;x<=12;x+=.55){BX(.12,.6,.1,0xf4f0e4,x,.3,WZ-1.2)}BX(24,.08,.06,0xf4f0e4,0,.42,WZ-1.2);
    /* 오른쪽 작은 텃밭과 자전거 */
    for(let i=0;i<24;i++){const x=7.6+(i%6)*.55,z=3.6+Math.floor(i/6)*.55;SP(.13,0x5aaa4a,x,.13,z);SP(.07,[0xff8ab0,0xffd447,0xffffff,0xc89aff][(i+Math.floor(i/6))%4],x,.28,z)}
    {const g=G(null,8.8,0,1.0);g.rotation.y=1.2;for(const a of[-.55,.55]){const t=put(new THREE.Mesh(new THREE.TorusGeometry(.34,.05,8,24),M(0x2a2a30)),a,.38,0,g)}BX(1.0,.07,.07,0xe84a3a,0,.6,0,g);BX(.07,.45,.07,0xe84a3a,-.3,.55,0,g);BX(.28,.07,.14,0x2a2a30,-.3,.8,0,g);BX(.07,.55,.07,0xe84a3a,.5,.62,0,g);BX(.06,.06,.5,0x2a2a30,.5,.92,0,g)}
    for(let i=0;i<70;i++){const x=(i%2?1:-1)*(6.6+(i*3.31)%6),z=-3.6+(i*2.17)%9.4;SP(.06,[0xffffff,0xffd84a,0xff8ab0][i%3],x,.03,z)}
    for(const [x,y,z] of[[-9,6,-12],[2,7,-13],[11,5.6,-11]])for(let k=0;k<4;k++){const m=SP(.7+(k%2)*.3,MB(0xffffff),x+k*.9,y+(k%2)*.3,z,null,[1,.65,.6]);m.castShadow=false}}

  /* 벽에 붙은 확인 벨 */
  const BELL={x:cx(DOOR[0])+(flip?-1.6:1.6),z:cz(5)+CS/2+.55};CY(.08,.1,1.0,0x8a8a92,BELL.x,.5,BELL.z);BX(.4,.3,.2,0xe84a3a,BELL.x,1.1,BELL.z);const bellTag=label('🔔 다 놨다!',BELL.x,1.65,BELL.z,null,1.8);
  /* ---- 가구 ---- */
  const DEF={bed:['침대','🛏',2,2],desk:['책상','📚',2,1],fridge:['냉장고','🧊',1,1],washer:['세탁기','🫧',1,1],tv:['TV','📺',2,1],closet:['옷장','👔',2,1],plant:['화분','🪴',1,1]};
  const build=(id,w,h)=>{const g=G(null,0,0,0),W=w*CS-.14,D=h*CS-.14;
    if(id==='bed'){BX(W,.35,D,0x8a5a3a,0,.2,0,g);BX(W-.12,.2,D-.12,0xf4f0ea,0,.47,0,g);BX(W-.1,.14,D*.6,0x6a8ad8,0,.6,D*.17,g);BX(W*.55,.16,D*.2,0xffffff,0,.63,-D*.3,g);BX(W,.8,.12,0x7a4a2a,0,.5,-D/2,g)}
    else if(id==='desk'){BX(W,.09,D*.75,0xdcc096,0,.75,0,g);for(const a of[-1,1])for(const b of[-1,1])BX(.09,.72,.09,0x8a6a48,a*(W/2-.08),.36,b*(D*.3),g);BX(.5,.34,.05,0x22242c,0,1.02,-D*.2,g);BX(.44,.28,.02,MB(0x5a8ac0),0,1.02,-D*.2+.035,g)}
    else if(id==='fridge'){BX(W*.8,1.6,D*.8,0xe8f0f4,0,.8,0,g);BX(W*.82,.03,D*.82,0x9aa8b0,0,1.05,0,g);BX(.05,.35,.05,0x8a8a92,W*.3,1.3,D*.42,g)}
    else if(id==='washer'){BX(W*.85,.9,D*.85,0xf4f4f8,0,.45,0,g);CY(.3,.3,.05,0x5a8ac0,0,.93,0,g);CY(.2,.2,.02,0xa8dcf8,0,.96,0,g)}
    else if(id==='tv'){BX(W,.4,D*.6,0x7a5a3a,0,.2,0,g);if(w>=h){BX(W*.75,.7,.08,0x1a1a22,0,.82,0,g);BX(W*.68,.6,.02,MB(0x4a9ad8),0,.82,.05,g)}else{BX(.08,.7,D*.75,0x1a1a22,0,.82,0,g);BX(.1,.6,D*.68,MB(0x4a9ad8),0,.82,0,g)}}
    else if(id==='closet'){BX(W,1.7,D*.75,0xb8855a,0,.85,0,g);BX(.03,1.6,.02,0x6a4630,0,.85,D*.38,g);for(const a of[-.1,.1])SP(.05,0xf0c840,a,.9,D*.4,g)}
    else{CY(.25,.18,.4,0xc8784a,0,.2,0,g);for(const [a,b,c,r] of[[0,.65,0,.28],[-.18,.85,0,.2],[.17,.9,.05,.18]])SP(r,0x4a9a48,a,b,c,g)}
    return g};
  const items=Object.keys(DEF).map((id,k)=>{const [nm,e,w,h]=DEF[id];const it={id,nm,e,w,h,c:-1,r:-1,cw:w,ch:h,g:null,tag:null,hx:-4.9+k*1.63,hz:cz(5)+CS/2+1.45};return it});
  const show=it=>{if(it.g)scene.remove(it.g);if(it.tag)scene.remove(it.tag);
    if(it.c<0){it.g=build(it.id,it.w,it.h);it.g.scale.setScalar(.45);it.g.position.set(it.hx,0,it.hz);it.tag=label(it.e+' '+it.nm,it.hx,.2,it.hz+.6,null,1.6)}
    else{it.g=build(it.id,it.cw,it.ch);const x=(cx(it.c)+cx(it.c+it.cw-1))/2,z=(cz(it.r)+cz(it.r+it.ch-1))/2;it.g.position.set(x,0,z);it.tag=label(it.e+' '+it.nm,x,it.id==='closet'||it.id==='fridge'?2.2:1.55,z,null,1.8)}};
  items.forEach(show);
  const cells=it=>{const a=[];for(let i=0;i<it.cw;i++)for(let j=0;j<it.ch;j++)a.push([it.c+i,it.r+j]);return a};
  const at=(c,r)=>items.find(it=>it.c>=0&&c>=it.c&&c<it.c+it.cw&&r>=it.r&&r<it.r+it.ch);
  const ghost=BX(1,.06,1,MB(0x4aff8a,{transparent:true,opacity:.55}),0,.09,0);ghost.castShadow=false;ghost.visible=false;
  /* 놓을 자리: 바라보는 쪽 바로 앞 칸부터. 옆벽에 붙으면 긴 가구는 세로로 돌아간다 */
  const spot=()=>{const it=P.hold;if(!it||!it.id||phase!==0)return null;const pc=toC(P.x),pr=toR(P.z);let dx=Math.round(Math.sin(P.yaw)),dz=Math.round(Math.cos(P.yaw));if(Math.abs(Math.sin(P.yaw))>Math.abs(Math.cos(P.yaw)))dz=0;else dx=0;
    let w=it.w,h=it.h;if(w===2&&h===1&&dx&&(pc+dx<=0||pc+dx>=NC-1)){w=1;h=2}
    let c,r;if(dx){c=dx>0?pc+1:pc-w;r=clamp(pr-(h===2&&toR(P.z-.33*CS)<pr?1:0),0,NR-h)}else{r=dz>0?pr+1:pr-h;c=clamp(pc-(w===2&&P.x<cx(pc)?1:0),0,NC-w)}
    const inside=c>=0&&r>=0&&c+w<=NC&&r+h<=NR;let free=inside;if(inside)for(let i=0;i<w;i++)for(let j=0;j<h;j++)if(at(c+i,r+j)||(c+i===DOOR[0]&&r+j===DOOR[1]))free=false;
    return{c,r,w,h,inside,free}};
  /* ---- 집들이 확인 ---- */
  const byId=id=>items.find(i=>i.id===id);
  function problems(){const out=[];const on=(it,list)=>cells(it).some(([c,r])=>has(list,c,r));
    for(const id of['fridge','tv','washer','desk'])if(!on(byId(id),OUT))out.push(`${byId(id).nm}에 콘센트가 안 닿는다`);
    if(!on(byId('washer'),WATER))out.push('세탁기 옆에 수도가 없다');
    if(!on(byId('desk'),WIN))out.push('책상이 어두워서 창가로');
    if(!on(byId('plant'),WIN))out.push('화분은 햇빛(창가)이 필요하다');
    const bed=byId('bed'),fr=byId('fridge'),tv=byId('tv');
    if(cells(bed).some(([c,r])=>cells(fr).some(([a,b])=>Math.abs(a-c)<=1&&Math.abs(b-r)<=1)))out.push('냉장고 소리에 잠이 안 온다');
    if(cells(bed).some(([c,r])=>r>=4))out.push('침대가 현관 바람을 맞는다');
    const see=cells(bed).some(([c,r])=>cells(tv).some(([a,b])=>{if(a!==c&&b!==r)return false;const n=Math.abs(a-c)+Math.abs(b-r);if(n<2)return false;for(let k=1;k<n;k++){const o=at(c+Math.sign(a-c)*k,r+Math.sign(b-r)*k);if(o&&o!==bed&&o!==tv)return false}return true}));
    if(!see)out.push('침대에 누워서 TV가 안 보인다');
    const seen=new Set([DOOR+'']),q=[DOOR];while(q.length){const [c,r]=q.shift();for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c+a,r+b];if(n[0]<0||n[1]<0||n[0]>=NC||n[1]>=NR||seen.has(n+'')||at(n[0],n[1]))continue;seen.add(n+'');q.push(n)}}
    const shut=items.filter(it=>it.id!=='plant'&&!cells(it).some(([c,r])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>seen.has([c+a,r+b]+''))));
    if(shut.length)out.push(`${shut.map(i=>i.nm).join(', ')}까지 갈 길이 막혔다`);
    return out}
  /* ---- 엄마 방문 ---- */
  const MESS=[['🧦','양말 더미','washer'],['👕','벗어 둔 옷','closet'],['🍗','남은 치킨','fridge'],['🍪','과자 봉지','bin'],['🍾','빈 병','bin'],['🎮','게임기','desk']];
  const WHERE={washer:'세탁기',closet:'옷장',fridge:'냉장고',desk:'책상 서랍',bin:'쓰레기봉투'};
  const mess=[];const BIN={x:cx(DOOR[0])+(flip?1.6:-1.6),z:cz(5)+CS/2+.6};
  const binG=G(null,BIN.x,0,BIN.z);SP(.42,0x3a3a46,0,.34,0,binG,[1,.95,1]);CY(.1,.18,.2,0x3a3a46,0,.76,0,binG);label('🗑 쓰레기봉투',0,1.2,0,binG,1.8);binG.visible=false;
  const mom={p:person({male:false,age:48,outfit:{top:0xc85a7a,bottom:0x4a3a5a,jacket:null,tie:null,ribbon:null,skirt:false}},1.95),z:12};mom.p.g.visible=false;
  function startMess(){phase=1;binG.visible=true;bellTag.visible=false;
    const free=[],seen=new Set([DOOR+'']),q=[DOOR];while(q.length){const [c,r]=q.shift();if(!(c===DOOR[0]&&r===DOOR[1]))free.push([c,r]);for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c+a,r+b];if(n[0]<0||n[1]<0||n[0]>=NC||n[1]>=NR||seen.has(n+'')||at(n[0],n[1]))continue;seen.add(n+'');q.push(n)}}shuffle(free);
    MESS.forEach(([e,nm,to],k)=>{const [c,r]=free[k%free.length];const s=icon(e,cx(c),.45,cz(r),.8);mess.push({e,nm,to,x:cx(c),z:cz(r),s,taken:false})});
    say('📱 "엄마 지금 버스 내렸다~" 치워!!',3.4)}
  /* ---- 나 ---- */
  const me=hero({top:0xf0a04a,bottom:0x3a4a6a,shoe:0xf4f4f4});
  const P={x:cx(DOOR[0]),z:cz(5),yaw:Math.PI,hold:null,stun:0};
  let held=null,phase=0,hidden=0,checks=0,why=[];
  const setHold=o=>{P.hold=o;if(held){scene.remove(held);held=null}if(o){held=G(null,0,0,0);icon(o.e,0,0,0,.8,held)}};
  function draw(){hud.innerHTML=`<span>📦 첫 자취방 이사 대작전</span><span>💥 실수 ${fails}</span>`;
    goalEl.innerHTML=phase===0?`<b>📋 놓는 법</b><small>🔌 냉장고 · TV · 세탁기 · 책상<br>🚰 세탁기는 수도 옆<br>🪟 책상 · 화분은 창가<br>🛏 침대는 냉장고와 떨어뜨리고,<br>　 현관 쪽 두 줄은 피하기<br>📺 침대에서 TV가 일직선으로<br>🚶 현관에서 모든 가구까지 길</small>`+(why.length?`<div style="margin-top:6px;color:#c83a2a;font-size:14px">${why.map(s=>'✗ '+s).join('<br>')}</div>`:'')
      :`<b>🧹 엄마 오기 전에</b>`+MESS.map(([e,nm,to],k)=>`<div class="${mess[k]&&mess[k].done?'ok':''}">${e} ${nm} → ${WHERE[to]}</div>`).join('');
    holdEl.innerHTML='<b>✋ 든 것</b>'+(P.hold?P.hold.e+' '+P.hold.nm:'없음')+(phase===0?`<br><small>놓은 가구 ${items.filter(i=>i.c>=0).length}/7</small>`:'')};
  const near=()=>{let best=null,bd=9;const see=(x,z,lim,o)=>{const d=Math.hypot(P.x-x,P.z-z);if(d<lim&&d<bd){bd=d;best=o}};
    if(phase===0){if(P.hold)return null;
      items.forEach(it=>{if(it.c<0)see(it.hx,it.hz-.4,1.0,{kind:'take',it,x:it.hx,z:it.hz,y:1.5})});
      if(items.every(i=>i.c>=0))see(BELL.x,BELL.z,1.1,{kind:'bell',x:BELL.x,z:BELL.z,y:2.3});
      if(best)return best;const it=at(toC(P.x+Math.sin(P.yaw)*CS*.8),toR(P.z+Math.cos(P.yaw)*CS*.8));return it?{kind:'take',it,x:it.g.position.x,z:it.g.position.z,y:2.5}:null}
    if(phase===1){if(!P.hold){mess.forEach(m=>{if(!m.taken)see(m.x,m.z,.9,{kind:'mess',m,x:m.x,z:m.z,y:1.5})})}
      else{see(BIN.x,BIN.z,1.2,{kind:'put',to:'bin',x:BIN.x,z:BIN.z,y:1.9});
        items.forEach(it=>{if(!['washer','closet','fridge','desk'].includes(it.id))return;const d=Math.min(...cells(it).map(([c,r])=>Math.hypot(P.x-cx(c),P.z-cz(r))));if(d<CS*1.25&&d<bd){bd=d;best={kind:'put',to:it.id,x:it.g.position.x,z:it.g.position.z,y:2.5}}})}}
    if(phase===2)see(cx(DOOR[0]),cz(5),1.2,{kind:'open',x:cx(DOOR[0]),z:cz(5)+.5,y:1.8});
    return best};
  function act(){if(state!=='play')return;
    if(phase===0&&P.hold){const s=spot();if(!s.inside){say('벽 밖이야! 방향을 바꾸자',1.2);return}if(!s.free){say((at(s.c,s.r)?'거긴 가구가 있어':'현관은 막으면 안 돼'),1.2);return}
      const it=P.hold;Object.assign(it,{c:s.c,r:s.r,cw:s.w,ch:s.h});show(it);setHold(null);if(!canStand(P.x,P.z)){P.x=cx(toC(P.x));P.z=cz(toR(P.z))}draw();return}
    const n=near();if(!n)return;
    if(n.kind==='take'){const it=n.it;it.c=-1;scene.remove(it.g);scene.remove(it.tag);it.g=it.tag=null;setHold(it);say(it.nm+' 번쩍!',.9)}
    else if(n.kind==='bell'){checks++;why=problems();if(why.length){fails+=why.length;say(`😵 고칠 곳 ${why.length}군데!`,2.4)}else startMess()}
    else if(n.kind==='mess'){n.m.taken=true;n.m.s.visible=false;setHold(n.m)}
    else if(n.kind==='put'){const m=P.hold;if(n.to!==m.to){miss(`"${m.nm}을(를) ${WHERE[n.to]}에…? 안 돼!"`)}else{m.done=true;hidden++;setHold(null);
      if(hidden>=MESS.length){phase=2;say('🔔 띵동! "엄마 왔다~" 현관에서 K',3)}else say(hidden===3?'📱 "다 와 간다~"':'숨겼다!',1.2)}}
    else if(n.kind==='open'){phase=3;mom.p.g.visible=true;mom.z=cz(5)+CS/2+2;P.x=cx(DOOR[0]);P.z=cz(5)-.35;P.yaw=0;say('엄마: "어머, 깨끗하게 해 놓고 사네!"',3);setTimeout(()=>{if(!done)finish()},2600)}
    draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails,checks}};draw();
    overlay(`<h2>🏠 입주 완료!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 번에 척척. '}${g==='S'?'엄마가 인테리어 업자 해도 되겠다고 하신다!':g==='A'?'제법 사람 사는 방이 됐다.':g==='B'?'허리는 아프지만 잘 곳은 생겼다.':'첫날 밤은 상자 위에서 잤다…'}</p>`,'쉬기',()=>end(result))}
    /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  /* 화면 비율이 달라도 pts 가 다 들어오도록 거리와 바라보는 곳을 잡는다 */
  const fit=(pts,dir,ty,tz)=>{cam.fov=40;cam.updateProjectionMatrix();const u=new THREE.Vector3(...dir).normalize(),v=new THREE.Vector3(),T=new THREE.Vector3(0,ty,tz);
    const at=d=>{T.z=tz;let x=0,y0=0,y1=0;for(let k=0;k<8;k++){cam.position.copy(T).addScaledVector(u,d);cam.lookAt(T);cam.updateMatrixWorld();x=0;y0=9;y1=-9;for(const p of pts){v.set(p[0],p[1],p[2]).project(cam);x=Math.max(x,Math.abs(v.x));y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}if(k<7)T.z-=((y0+y1)/2-.01)*d*.4}return x<=.97&&y1-y0<=1.74};
    let lo=6,hi=70;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(at(m))hi=m;else lo=m}at(hi);return{d:hi,u,tz:T.z,ty}};
  let view=null;
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;const zf=cz(5)+CS/2+2.2;view=fit([[-5.5,2.6,WZ],[5.5,2.6,WZ],[-5.8,0,zf],[5.8,0,zf]],[0,11,7.6],0,1)}
  addEventListener('resize',rs);


  const solid=(x,z)=>{const c=toC(x),r=toR(z);return r>=0&&r<NR&&c>=0&&c<NC&&!!at(c,r)};
  const canStand=(x,z)=>{if(Math.abs(x)>NC*CS/2-.25||z<cz(0)-CS/2+.3||z>cz(5)+CS/2+2.0)return false;
    if(Math.hypot(x-BELL.x,z-BELL.z)<.4||(phase>=1&&Math.hypot(x-BIN.x,z-BIN.z)<.6))return false;
    for(const [a,b] of[[.24,.24],[-.24,.24],[.24,-.24],[-.24,-.24]])if(solid(x+a,z+b))return false;return true};
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;
    if(state==='play'&&phase<3){let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;P.yaw=Math.atan2(ix,iz);const nx=P.x+ix*4.5*dt,nz=P.z+iz*4.5*dt;if(canStand(nx,P.z))P.x=nx;if(canStand(P.x,nz))P.z=nz}}
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;pose(me,moving?'walk':'idle',t);
    if(P.hold&&me.arms){me.arms[0].rotation.set(-2.7,0,-.15);me.arms[1].rotation.set(-2.7,0,.15)}
    if(held)held.position.set(P.x,2.55,P.z);
    if(mom.p.g.visible){const to=cz(5)+1.2;const walk=mom.z>to;if(walk)mom.z=Math.max(to,mom.z-1.4*dt);mom.p.g.position.set(cx(DOOR[0]),0,mom.z);mom.p.g.rotation.y=Math.PI;pose(mom.p,walk?'walk':'wave',t)}
    const s=state==='play'?spot():null;ghost.visible=!!(s&&s.inside);if(ghost.visible){ghost.scale.set(s.w*CS-.1,1,s.h*CS-.1);ghost.position.set((cx(s.c)+cx(s.c+s.w-1))/2,.09,(cz(s.r)+cz(s.r+s.h-1))/2);ghost.material.color.set(s.free?0x4aff8a:0xff4a4a)}
    ring.position.set(P.x,.08,P.z);const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    cam.position.set(0,view.ty,view.tz).addScaledVector(view.u,view.d);cam.lookAt(0,view.ty,view.tz)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[자취방]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();rs();
  overlay(`<h2>📦 첫 자취방 이사 대작전</h2><p>스무 살, 드디어 내 방! 현관 앞 가구 7개를 규칙에 맞게 놓고 벨을 눌러 확인하자.<br>그런데 엄마가 오신다는데… 방이 엉망이다!</p><p>W A S D 걷기 · K 들기 / 놓기<br>초록 칸이 놓일 자리. 옆벽을 보고 놓으면 긴 가구는 세로로 돈다.</p>`,'시작하기',()=>{state='play';say('"자, 짐부터 들이자!"',2)});
  window.__movDbg={startMess,P,keys,act,step,items,show,problems,mess,BIN,BELL,DOOR,OUT,WIN,WATER,flip,cx,cz,spot,at,canStand,get phase(){return phase},get state(){return state},get fails(){return fails}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c3_movein={title:'첫 자취방 이사 대작전',run};
})();
