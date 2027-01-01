/* ===== 🔍 첫 신분증 분실 사건 (20살 공통 미니게임) =====
 * W A S D : 걷기 / K : 말 걸기 · 돕기 · 뒤지기 · 붙잡기
 * 가게 네 곳의 부탁을 들어주고 단서를 모아, 지갑을 마지막으로 꺼낸 곳을 추리한다. 시간 제한 없음.
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgIdc{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgIdc canvas{display:block;height:100%}
#mgIdc .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgIdc .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #5ac8a8;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgIdc .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgIdc .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgIdc .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgIdc .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgIdc .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgIdc .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgIdc .msg.on{opacity:1}
#mgIdc .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgIdc .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgIdc .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgIdc .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgIdc .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgIdcCss')){const s=document.createElement('style');s.id='mgIdcCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgIdc';root.appendChild(wrap);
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
  legend.textContent='W A S D 걷기 · K 말 걸기 / 돕기 / 추리 / 뒤지기 / 붙잡기';
  /* ---- 동네 ---- */
  scene.background.set(0xbfe4ff);
  /* 뒤편 동네: 집과 산 */
  for(let i=0;i<11;i++){const x=-17+i*3.4,h=2.6+(i*7%5)*.55,c=[0xf2c8a8,0xc8d8f0,0xf0e0a0,0xd8c8e8,0xc8e8c8][i%5];BX(2.9,h,1.4,c,x,h/2,-8.4);const r=CY(0,2.2,1.1,[0xc85a4a,0x5a7ab8,0x8a6a5a][i%3],x,h+.55,-8.4);r.rotation.y=Math.PI/4;r.scale.z=.5;for(let a=-.7;a<1;a+=1.4)for(let y=.9;y<h-.3;y+=1.1)BX(.55,.55,.05,MB(0x8ab8d8),x+a,y,-7.68)}
  for(const [x,r] of[[-12,9],[3,11],[15,8]]){const m=SP(r,0x8ac88a,x,-r*.35,-20,null,[1.3,1,.4]);m.castShadow=false}
  BX(34,.2,18,0x9aa8a0,0,-.13,-4);BX(26,.2,18,0x9aa8a0,0,-.11,0);BX(24,.03,3.0,0x6a6e78,0,.01,2.3);for(let x=-11;x<12;x+=1.6)BX(.7,.035,.09,0xffe080,x,.015,2.3);BX(24,.05,.14,0xf4f4f4,0,.02,.75);BX(24,.05,.14,0xf4f4f4,0,.02,3.85);
  const SHOP=[['분식집',-7.5,0xe85a5a,'👩‍🍳',0,52],['코인노래방',-2.5,0x8a5ad8,'🎤',1,31],['편의점',2.5,0x3aa86a,'🏪',0,24],['뽑기방',7.5,0xf0a030,'🧸',1,44]];
  const shops=SHOP.map(([nm,x,c,e,male_,age],i)=>{BX(4.6,2.9,.2,0xf4ead8,x,1.45,-5.1);for(const a of[-2.25,2.25])BX(.14,2.9,1.2,c,x+a,1.45,-4.6);for(let k=0;k<8;k++)BX(.58,.14,1.0,k%2?0xfff4e0:c,x-2.03+k*.58,3.05,-4.3).rotation.x=.2;
    label(e+' '+nm,x,3.65,-4.4,null,3.0,'#fff4d8','#3a1a1a');BX(2.6,.7,.6,c,x,.35,-3.3);BX(2.75,.08,.72,0xf0d8a8,x,.74,-3.3);
    const p=folk(male_,age,[0xf0f0f0,0x3a3a5a,0x3aa86a,0xc8783a][i],0x3a3a48,1.9);p.g.position.set(x,.2,-4.15);
    return{nm,x,c,i,p,tag:label('❗',x,2.5,-3.7,null,1.9,'#ffd447','#2a1a08'),talked:false,done:false}});
  for(const x of[-10.6,-5,0,5,10.6]){CY(.12,.16,1.3,0x8a6a4a,x,.65,-5.9);SP(.75,0x5a9a5a,x,1.7,-5.9)}
  for(const x of[-9.6,9.6]){CY(.06,.08,2.8,0x4a4a54,x,1.4,4.4);SP(.2,MB(0xfff2b0),x,2.9,4.4)}
  /* 보도블록 · 가게 진열창 · 만국기 · 벤치와 우체통 · 꽃 화단 · 구름 */
  {const flatB=(w,d,c,x,y,z)=>{const m=BX(w,.012,d,c,x,y,z);m.castShadow=false;return m};
    for(let i=0;i<30;i++)for(let j=0;j<9;j++){const x=-11.6+i*.8+(j%2)*.4,z=-4.3+j*.55;flatB(.76,.51,[0xb4beb4,0xa8b2aa,0xbcc4ba][(i*5+j*3)%3],x,-.004,z)}
    for(let i=0;i<30;i++)for(let j=0;j<5;j++){const x=-11.6+i*.8+(j%2)*.4,z=4.25+j*.55;flatB(.76,.51,[0xb4beb4,0xa8b2aa,0xbcc4ba][(i*3+j*5)%3],x,-.004,z)}
    for(let x=-1.6;x<=1.7;x+=.55)flatB(.3,2.9,0xf4f4f4,x+10,.03,2.3);
    SHOP.forEach(([nm,x,c],i)=>{for(const a of[-1.35,1.35]){BX(1.1,1.15,.06,0xffffff,x+a,1.75,-4.98);BX(.96,1.0,.03,MB(0xbfe4f4),x+a,1.75,-4.94);BX(.96,.07,.04,c,x+a,1.55,-4.91);for(let k=0;k<3;k++)BX(.2,.26,.05,[0xffd447,0xff8ab0,0x8ae8c8,0xc89aff][(k+i)%4],x+a-.28+k*.28,1.72,-4.9)}
      for(const a of[-2.0,2.0]){CY(.22,.16,.36,0xc8784a,x+a,.18,-3.9);SP(.28,0x4a9a50,x+a,.55,-3.9);for(let k=0;k<3;k++)SP(.07,[0xff6a8a,0xffd447,0xffffff][k],x+a-.16+k*.16,.72+(k%2)*.08,-3.7)}});
    for(let i=0;i<40;i++){const x=-11+i*.56,y=4.35+Math.sin(i*.55)*.16;const f=CY(0,.17,.32,[0xff5a6a,0xffd447,0x5ac8ff,0x8ae86a][i%4],x,y,-4.2);f.rotation.x=Math.PI;f.scale.z=.15;BX(.57,.025,.025,0x6a5a4a,x,y+.18,-4.2)}
    for(const x of[-11,11]){BX(1.8,.12,.6,0x9a6a44,x,.5,-2.2);BX(1.8,.5,.1,0x9a6a44,x,.85,-2.48);for(const a of[-.75,.75])BX(.1,.5,.5,0x4a4a54,x+a,.25,-2.2)}
    BX(.6,.95,.5,0xd8403a,10.9,.62,.1);BX(.66,.14,.56,0xa82a2a,10.9,1.15,.1);BX(.34,.06,.02,0x2a1a1a,10.9,.88,.37);
    for(const x of[-9,-5,-1,3,7]){BX(2.0,.16,.5,0x8a6a4a,x,.06,5.1);for(let k=0;k<6;k++){SP(.18,0x4a9a4a,x-.8+k*.32,.26,5.1);SP(.08,[0xff6a8a,0xffd447,0xffffff,0xc89aff][(k+(x+9)/4)%4|0],x-.8+k*.32,.46,5.1)}}
    for(const [x,y,z] of[[-10,7.2,-13],[1,8.2,-14],[10,6.8,-12]])for(let k=0;k<4;k++){const m=SP(.8+(k%2)*.35,MB(0xffffff),x+k,y+(k%2)*.3,z,null,[1,.65,.6]);m.castShadow=false}}

  /* ---- 어젯밤의 진실 ---- */
  const order=shuffle([0,1,2,3]);const ansPos=Math.floor(Math.random()*4),ans=order[ansPos];
  const paid=order.map((s,k)=>k===ansPos?true:k>ansPos?false:(k===0||Math.random()<.5));
  const NOPAY=['계산은 친구가 했고.','휴대폰으로 결제했어.','쿠폰으로 해서 돈은 안 냈어.'];
  const clueOf=i=>{const k=order.indexOf(i);return(k===0?'저녁 6시, 우리 가게가 첫 번째였어. ':`${SHOP[order[k-1]][0]}에서 바로 오는 길이랬어. `)+(paid[k]?'계산할 때 지갑에서 돈을 꺼냈지.':pick(NOPAY))};
  const clues=[null,null,null,null];
  /* ---- 가게별 부탁 ---- */
  // 0 분식집: 빈 그릇 치우기
  const bowls=[[-9.4,-1.1],[-7.6,-.5],[-5.9,-1.4]].map(([x,z])=>{CY(.4,.4,.06,0xc89a62,x,.62,z);CY(.06,.08,.6,0x8a6a48,x,.3,z);const m=G(null,x,.72,z);CY(.22,.14,.14,0xf4f4f4,0,0,0,m);CY(.18,.18,.02,0xd8483a,0,.07,0,m);m.visible=false;return{x,z,m,taken:false}});
  let bowlN=0;
  // 1 노래방: 색 발판 순서
  const PAD=[[0xe8483a,'빨강',-3.9],[0xf0c030,'노랑',-2.5],[0x3a7ae8,'파랑',-1.1]].map(([c,nm,x])=>{const mat=new THREE.MeshLambertMaterial({color:c,emissive:0});BX(1.0,.09,1.0,mat,x,.045,-1.0);return{c,nm,x,z:-1.0,mat,lit:0}});
  let song=[],songAt=0,showT=-1;
  const startSong=()=>{song=Array.from({length:4},()=>Math.floor(Math.random()*3));songAt=0;showT=0};
  // 2 편의점: 진열
  const GOODS=[['🥛','우유'],['🍜','라면'],['🍪','과자']];
  const shelves=shuffle(GOODS.slice()).map(([e,nm],k)=>{const x=1.0+k*1.5;BX(1.1,.7,.5,0x8ac8a8,x,.35,-1.9);BX(1.15,.06,.55,0xf4f4f4,x,.73,-1.9);label(nm+' 칸',x,.35,-1.62,null,1.25);return{e,nm,x,z:-1.9}});
  const boxes=GOODS.map(([e,nm],k)=>{const x=1.0+k*1.5,z=-.2;const g=G(null,x,0,z);BX(.55,.4,.45,0xc8a070,0,.2,0,g);icon(e,0,.75,0,.6,g);g.visible=false;return{e,nm,x,z,g,taken:false,done:false}});
  let boxN=0;
  // 3 뽑기방: 집게 타이밍
  const DOLL=shuffle([['🧸','곰'],['🐰','토끼'],['🐸','개구리']]);const want=pick([0,1,2]);
  BX(3.4,.6,1.0,0xf0a030,7.5,.3,-1.6);for(const a of[-1.65,1.65])CY(.05,.05,1.9,0xc8ccd4,7.5+a,1.5,-1.6);BX(3.4,.1,.2,0xc8ccd4,7.5,2.45,-1.6);
  DOLL.forEach(([e],k)=>icon(e,6.4+k*1.1,.95,-1.55,.7));
  const claw=G(null,7.5,2.1,-1.6);CY(.02,.02,.5,0x8a8a92,0,.2,0,claw);for(const a of[-.14,.14])BX(.05,.3,.05,0x8a8a92,a,-.15,0,claw).rotation.z=a>0?.4:-.4;claw.visible=false;
  /* ---- 방해: 배달 스쿠터 · 비둘기 ---- */
  const sc={x:14,z:2.3,dir:-1,wait:6,g:G(null,14,0,2.3)};BX(1.2,.4,.45,0xe8483a,0,.55,0,sc.g);BX(.5,.5,.5,0x3a3a42,-.45,1.0,0,sc.g);BX(.1,.7,.5,0xe8483a,.55,.85,0,sc.g);for(const a of[-.45,.5]){const w=CY(.25,.25,.16,0x1a1a20,a,.25,0,sc.g);w.rotation.x=Math.PI/2}
  BX(.34,.6,.34,0x3a78d8,.05,1.15,0,sc.g);SP(.22,0xffd447,.07,1.65,0,sc.g);
  const birds=Array.from({length:6},(_,i)=>{const g=G(null,0,0,0);SP(.14,0xc4c8d4,0,.19,0,g,[1.35,.95,1]);SP(.085,0x6a7090,.16,.34,0,g);CY(0,.035,.1,0xf0a030,.27,.33,0,g).rotation.z=-Math.PI/2;for(const s of[-1,1]){SP(.018,0x1a1a20,.2,.36,s*.07,g);SP(.09,0x70788c,-.02,.21,s*.11,g,[1.5,.7,.35]);BX(.025,.09,.025,0xf08030,.02,.045,s*.06,g)}BX(.16,.04,.13,0x50586c,-.23,.2,0,g);return{g,x:-3+i*.55+rnd(-.2,.2),z:3.3+rnd(-.2,.4),hx:0,fly:0}});birds.forEach(b=>b.hx=b.x);
  /* ---- 결말: 지갑 물고 간 고양이 ---- */
  const spots=[-1.5,0,1.5].map(()=>{const g=G(null,0,0,0);BX(.7,.5,.55,0xc8a070,0,.25,0,g);icon('❓',0,.95,0,.55,g);g.visible=false;return{g,x:0,z:0,open:false}});let secret=0;
  const cat={g:G(null,0,0,0),x:0,z:0,tx:0,tz:0,hit:0,rest:0};BX(.75,.34,.34,0xe89a3a,0,.36,0,cat.g);BX(.34,.32,.32,0xe89a3a,.45,.62,0,cat.g);for(const s of[-.1,.1]){CY(0,.08,.16,0xe89a3a,.45,.85,s,cat.g);SP(.035,MB(0x1a1a20),.63,.66,s,cat.g);for(const a of[-.26,.26])BX(.09,.22,.09,0xc87a2a,a,.11,s,cat.g)}BX(.26,.18,.08,0x6a3a1a,.68,.5,0,cat.g);BX(.09,.55,.09,0xe89a3a,-.45,.7,0,cat.g).rotation.z=.5;cat.g.visible=false;
  /* ---- 나 ---- */
  const me=hero({top:0x5ac8a8,bottom:0x3a4a6a,shoe:0xf4f4f4});
  const P={x:0,z:.2,yaw:Math.PI,stun:0,hold:null,safe:0};
  let held=null;const setHold=(k,e)=>{P.hold=k;if(held){scene.remove(held);held=null}if(k){held=G(null,0,0,0);icon(e,0,0,0,.65,held)}};
  let phase=0; // 0 단서 모으기 · 1 추리 · 2 상자 뒤지기 · 3 고양이 · 4 끝
  const task=['빈 그릇 3개를 하나씩 카운터로','빛난 순서대로 발판에서 K','상자를 같은 이름 칸에','집게가 목표 인형 위에 올 때 K'];
  let cur=-1;
  function draw(){hud.innerHTML=`<span>🔍 첫 신분증 분실 사건</span><span>💥 실수 ${fails}</span>`;
    goalEl.innerHTML=`<b>📒 수첩 ${clues.filter(Boolean).length}/4</b>`+shops.map(s=>`<div style="margin-bottom:4px"><b style="display:inline;font-size:16px">${s.nm}</b><br><small>${clues[s.i]||'아직 못 들음'}</small></div>`).join('')+'<small>💡 지갑은 <b style="display:inline;font-size:14px">마지막으로 꺼낸 곳</b>에 두고 왔다</small>';
    holdEl.innerHTML='<b>📌 지금 할 일</b><small>'+(phase===0?(cur>=0?(cur===3?`${DOLL[want][1]} 인형을 뽑아 주기`:task[cur])+(cur===0?` (${bowlN}/3)`:cur===2?` (${boxN}/3)`:''):'❗ 가게 주인에게 말 걸기'):phase===1?'지갑이 있는 가게 카운터에서 K':phase===2?'❓ 상자를 뒤져 보기':`지갑 문 고양이 붙잡기 (${cat.hit}/3)`)+'</small>'};
  const clueDone=s=>{s.done=true;s.tag.visible=false;clues[s.i]=clueOf(s.i);cur=-1;say(`${s.nm}: "고마워! ${clues[s.i]}"`,4.5);
    if(clues.every(Boolean)){phase=1;shops.forEach(o=>{o.tag.visible=true;o.tag.set('🔍 여기?','#fff','#2a1a24')})}draw()};
  const near=()=>{let best=null,bd=9;const see=(x,z,lim,o)=>{const d=Math.hypot(P.x-x,P.z-z);if(d<lim&&d<bd){bd=d;best=o}};
    if(phase===3){see(cat.x,cat.z,1.2,{kind:'cat',x:cat.x,z:cat.z,y:1.7});return best}
    if(phase===2){spots.forEach((s,k)=>{if(!s.open)see(s.x,s.z,1.0,{kind:'spot',s,k,x:s.x,z:s.z,y:1.7})});return best}
    shops.forEach(s=>see(s.x,-2.55,cur===s.i&&s.i===2?.55:1.0,{kind:'shop',s,x:s.x,z:-3.9,y:3.0}));
    if(phase===0){
      if(cur===0)bowls.forEach(b=>{if(!b.taken)see(b.x,b.z+.3,1.0,{kind:'bowl',b,x:b.x,z:b.z,y:1.5})});
      if(cur===1&&showT<0)PAD.forEach((p,k)=>see(p.x,p.z,.7,{kind:'pad',p,k,x:p.x,z:p.z,y:1.4}));
      if(cur===2){boxes.forEach(b=>{if(!b.taken&&!P.hold)see(b.x,b.z,.9,{kind:'box',b,x:b.x,z:b.z,y:1.6})});if(P.hold)shelves.forEach(h=>see(h.x,-1.2,.8,{kind:'shelf',h,x:h.x,z:h.z,y:1.6}))}
      if(cur===3)see(7.5,-.6,1.6,{kind:'claw',x:7.5,z:-1.6,y:3.0})}
    return best};
  function startCat(){phase=3;cat.g.visible=true;cat.x=shops[ans].x;cat.z=.4;cat.tx=0;cat.tz=3;cat.rest=0;shops.forEach(o=>o.tag.visible=false);say('🐈 냐옹! 고양이가 지갑을 물고 튀었다!',3)}
  function act(){if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='shop'){const s=n.s;
      if(phase===1){if(s.i===ans){phase=2;shops.forEach(o=>o.tag.visible=false);secret=Math.floor(Math.random()*3);spots.forEach((p,k)=>{p.x=s.x-1.5+k*1.5;p.z=.35;p.g.position.set(p.x,0,p.z);p.g.visible=true});bowls.forEach(b=>{if(Math.abs(b.x-s.x)<2)b.m.visible=false});boxes.forEach(b=>b.g.visible=false);say(`"맞아, 여기서 두고 갔을 거야. 상자를 뒤져 봐!"`,3)}
        else miss(`${s.nm}: "여긴 없어. 수첩을 다시 맞춰 봐!"`,2.6)}
      else if(s.done)say(`${s.nm}: "${clues[s.i]}"`,4);
      else if(s.i===0&&cur===0&&P.hold){setHold(null);bowlN++;if(bowlN>=3)clueDone(s);else say('하나 치웠다!',1)}
      else if(cur>=0&&cur!==s.i)say('하던 부탁부터 끝내자',1.4)
      else if(cur===s.i){if(s.i===1){startSong();say('"다시 들려줄게!"',1)}else say(task[s.i],1.6)}
      else{cur=s.i;s.talked=true;s.tag.set('…','#fff4d8','#2a1a24');
        if(s.i===0){bowls.forEach(b=>b.m.visible=true);say('"어제 일? 빈 그릇부터 치워 주면 생각날 것 같아."',3)}
        else if(s.i===1){startSong();say('"내 신곡 박자 좀 맞춰 줘. 순서를 잘 봐!"',2.4)}
        else if(s.i===2){boxes.forEach(b=>b.g.visible=true);say('"알바 첫날이라… 진열 좀 도와줘!"',3)}
        else{claw.visible=true;say(`"손님 아이가 ${DOLL[want][1]} 인형을 갖고 싶대. 뽑아 줘!"`,3.2)}}}
    else if(n.kind==='bowl'){if(P.hold){say('한 번에 하나씩!',1);return}n.b.taken=true;n.b.m.visible=false;setHold('bowl','🥣')}
    else if(n.kind==='pad'){n.p.lit=.45;if(n.k===song[songAt]){songAt++;if(songAt>=4){clueDone(shops[1])}else say(`좋아! (${songAt}/4)`,.7)}else{miss('"삑! 음 이탈! 다시 잘 봐."');startSong()}}
    else if(n.kind==='box'){n.b.taken=true;n.b.g.visible=false;setHold(n.b.nm,n.b.e)}
    else if(n.kind==='shelf'){const b=boxes.find(b=>b.nm===P.hold);if(n.h.nm===P.hold){setHold(null);b.done=true;b.g.visible=true;b.g.position.set(n.h.x,.76,n.h.z);boxN++;if(boxN>=3)clueDone(shops[2]);else say('착착!',.8)}else miss(`"거긴 ${n.h.nm} 칸이야!"`)}
    else if(n.kind==='claw'){const tx=claw.position.x,k=[0,1,2].find(k=>Math.abs(tx-(6.4+k*1.1))<.3);if(k===want){claw.visible=false;clueDone(shops[3])}else miss(k===undefined?'헛집었다!':`"그건 ${DOLL[k][1]}잖아!"`)}
    else if(n.kind==='spot'){n.s.open=true;n.s.g.visible=false;if(n.k===secret){spots.forEach(s=>s.g.visible=false);setHold(null);startCat()}else say(pick(['먼지뿐이다…','빈 상자다','양말 한 짝?!']),1.2)}
    else if(n.kind==='cat'){cat.hit++;if(cat.hit>=3){finish();return}say(pick(['손끝에 스쳤다!','거의 잡았다!']),1);cat.rest=0;cat.tx=P.x<0?rnd(3,9):rnd(-9,-3);cat.tz=rnd(.4,4);cat.x+=Math.sign(cat.tx-cat.x)*1.4}
    draw()}
  function finish(){state='over';phase=4;cat.g.visible=false;const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};draw();
    overlay(`<h2>🪪 지갑을 되찾았다!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'헛짚은 것 하나 없이. '}${g==='S'?'동네에서 명탐정 소리를 듣게 됐다!':g==='A'?'신분증 사진이 유난히 반가워 보인다.':g==='B'?'진땀 뺐지만 찾긴 찾았다.':'지갑에 목줄을 달까 진지하게 고민 중이다…'}</p>`,'챙기기',()=>end(result))}
    /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  /* 화면 비율이 달라도 pts 가 다 들어오도록 거리와 바라보는 곳을 잡는다 */
  const fit=(pts,dir,ty,tz)=>{cam.fov=40;cam.updateProjectionMatrix();const u=new THREE.Vector3(...dir).normalize(),v=new THREE.Vector3(),T=new THREE.Vector3(0,ty,tz);
    const at=d=>{T.z=tz;let x=0,y0=0,y1=0;for(let k=0;k<8;k++){cam.position.copy(T).addScaledVector(u,d);cam.lookAt(T);cam.updateMatrixWorld();x=0;y0=9;y1=-9;for(const p of pts){v.set(p[0],p[1],p[2]).project(cam);x=Math.max(x,Math.abs(v.x));y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}if(k<7)T.z-=(y0+.76)*d*.4}return x<=.97&&y1-y0<=1.74};
    let lo=6,hi=70;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(at(m))hi=m;else lo=m}at(hi);return{d:hi,u,tz:T.z,ty}};
  let view=null,half=7.5;
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;half=clamp(5.4*cam.aspect,5.4,7.4);view=fit([[-half,4.0,-4.4],[half,4.0,-4.4],[-half,0,3.9],[half,0,3.9]],[0,7.2,11.6],.6,-.6)}
  addEventListener('resize',rs);


  const clampP=(x,z)=>[clamp(x,-10.4,10.4),clamp(z,-2.7,4.6)];
  const blocked=(x,z)=>bowls.some(b=>Math.hypot(x-b.x,z-b.z)<.6)||shelves.some(h=>Math.abs(x-h.x)<.8&&Math.abs(z-h.z)<.48)||(Math.abs(x-7.5)<1.95&&Math.abs(z+1.6)<.72)||(phase===2&&spots.some(s=>!s.open&&Math.hypot(x-s.x,z-s.z)<.55));
  const walk=(dx,dz)=>{let [nx,nz]=clampP(P.x+dx,P.z+dz);if(!blocked(nx,P.z)||blocked(P.x,P.z))P.x=nx;if(!blocked(P.x,nz)||blocked(P.x,P.z))P.z=nz};
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}P.safe-=dt;if(P.stun>0)P.stun-=dt;
    let moving=false;
    if(state==='play'&&P.stun<=0){let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;walk(ix*5*dt,iz*5*dt);P.yaw=Math.atan2(ix,iz)}}
    if(state==='play'){
      if(showT>=0){showT+=dt;const k=Math.floor((showT-1)/.8);PAD.forEach(p=>p.lit=0);if(showT>1&&k<4){if((showT-1)%.8<.55)PAD[song[k]].lit=.1}if(k>=4){showT=-1;say('이제 순서대로 K!',1.4)}}
      if(sc.wait>0){sc.wait-=dt;if(sc.wait<=0){sc.dir=Math.random()<.5?1:-1;sc.x=-14*sc.dir;say('🛵 부릉! 배달 스쿠터!',1.2)}}
      else{sc.x+=sc.dir*7*dt;if(P.safe<=0&&Math.abs(P.x-sc.x)<.9&&Math.abs(P.z-sc.z)<.55){P.safe=2.5;P.stun=.6;P.z=sc.z-1.3;miss('🛵 "학생! 앞 좀 보고 다녀!"')}if(Math.abs(sc.x)>14){sc.wait=rnd(7,12)}}
      if(phase===3){if(cat.rest>0)cat.rest-=dt;else{const dx=cat.tx-cat.x,dz=cat.tz-cat.z,d=Math.hypot(dx,dz);if(d<.2){cat.rest=rnd(.8,1.4);cat.tx=rnd(-9,9);cat.tz=rnd(.4,4.2)}else{cat.x+=dx/d*4*dt;cat.z+=dz/d*4*dt;cat.g.rotation.y=Math.atan2(-dz,dx)}}}}
    cat.g.position.set(cat.x,cat.rest>0?0:Math.abs(Math.sin(t*10))*.12,cat.z);
    sc.g.position.set(sc.x,0,sc.z);sc.g.rotation.y=sc.dir>0?0:Math.PI;sc.g.visible=sc.wait<=0;
    birds.forEach((b,i)=>{if(b.fly<=0&&Math.hypot(P.x-b.x,P.z-b.z)<1.3)b.fly=6;let y=0;if(b.fly>0){b.fly-=dt;const k=6-b.fly;y=k<1.5?k*2.5:b.fly<1.5?b.fly*2.5:3.75}b.g.position.set(b.hx+(y?Math.sin(t*2+i)*1.2:0),y+(y?0:Math.abs(Math.sin(t*4+i))*.03),b.z);b.g.rotation.y=i+t*(y?2:.2)});
    PAD.forEach(p=>{if(showT<0&&p.lit>0)p.lit-=dt;p.mat.emissive.set(p.lit>0?0xbbbbbb:0)});
    claw.position.x=7.5+Math.sin(t*1.7)*1.35;
    shops.forEach((s,i)=>pose(s.p,'idle',t+i));
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;pose(me,moving?'walk':'idle',t);
    if(P.hold&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    if(held)held.position.set(P.x,2.4,P.z);
    ring.position.set(P.x,.06,P.z);const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    const cx0=clamp(P.x,-(11-half),11-half);cam.position.set(cx0,view.ty,view.tz).addScaledVector(view.u,view.d);cam.lookAt(cx0,view.ty,view.tz)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[분실 사건]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();rs();
  overlay(`<h2>🔍 첫 신분증 분실 사건</h2><p>스무 살에 처음 받은 신분증이 든 지갑이 사라졌다! 어젯밤 들른 가게 네 곳에서 부탁을 들어주고 이야기를 모으자.<br>순서를 맞춰 보면 지갑을 <b>마지막으로 꺼낸 곳</b>이 나온다.</p><p>W A S D 걷기 · K 말 걸기 / 돕기 / 뒤지기<br>골목을 달리는 배달 스쿠터 조심!</p>`,'시작하기',()=>{state='play';say('"어디서 두고 왔더라…"',2)});
  window.__idcDbg={blocked,walk,P,keys,act,step,shops,bowls,PAD,shelves,boxes,claw,DOLL,want,spots,cat,sc,order,ans,paid,clues,get song(){return song},get showT(){return showT},get secret(){return secret},get phase(){return phase},get state(){return state},get fails(){return fails}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c3_idcard={title:'첫 신분증 분실 사건',run};
})();
