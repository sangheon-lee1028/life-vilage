/* ===== 👔 면접 복장 챙기기 (취업 공통 미니게임) =====
 * 3D 게임. 면접 날 늦잠. 엉망인 방에서 회사가 원하는 옷을 찾아 입고, 씻고, 머리와 표정까지 만든 뒤 현관을 나선다.
 * W A S D : 걷기 / K : 옷 입기 · 세수 · 머리 바꾸기 · 면도(화장) · 표정 연습 · 현관 나가기 · 강아지에게서 빼앗기
 * 방해: 강아지 '초코'가 덤벼들어 입은 것을 물고 달아난다. 오른쪽 위 거울로 내 모습을 확인한다.
 * 시간 제한 없음. 실수 = 덜 챙긴 채 현관에 감(한 번에 2) · 강아지에게 빼앗김(1). 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgDrs{position:absolute;inset:0;background:#2a2230;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgDrs canvas{display:block;width:100%;height:100%}
#mgDrs .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgDrs .side{position:absolute;right:0;top:0;bottom:0;background:#3a2c3c;border-left:5px solid #c8a060;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgDrs .note{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.55;word-break:keep-all}
#mgDrs .note b{display:block;font-weight:400;font-size:20px;color:#b83a4a}
#mgDrs .mir{position:relative;flex:1;min-height:0;border:5px solid #c8a060;border-radius:14px;box-sizing:border-box;background:#9ac4dc}
#mgDrs .mir span{position:absolute;left:0;right:0;bottom:2px;text-align:center;font-size:15px;text-shadow:0 1px 4px #000}
#mgDrs .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgDrs .msg{position:absolute;left:0;right:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all}
#mgDrs .msg.on{opacity:1}
#mgDrs .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgDrs .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgDrs .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgDrs .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgDrs .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

/* 입을 것: 자리, 이름, 모양, 색 */
const WEAR={
  navyJ:{s:'top',n:'남색 정장 재킷',c:0x233a6a,o:{top:0xf2f2f2,jacket:0x233a6a}},
  blackJ:{s:'top',n:'검은 정장 재킷',c:0x1c1c22,o:{top:0xf2f2f2,jacket:0x1c1c22}},
  knit:{s:'top',n:'베이지 니트',c:0xd8b888,o:{top:0xd8b888,jacket:null}},
  hood:{s:'top',n:'회색 후드티',c:0x8a8e98,o:{top:0x8a8e98,jacket:null,hood:0x8a8e98}},
  leather:{s:'top',n:'빨간 가죽 재킷',c:0xc22a2a,o:{top:0x222226,jacket:0xc22a2a}},
  blackP:{s:'bot',n:'검은 정장 바지',c:0x202028,o:{bottom:0x202028}},
  beigeP:{s:'bot',n:'베이지 면바지',c:0xc8a878,o:{bottom:0xc8a878}},
  jeans:{s:'bot',n:'청바지',c:0x4a7ac0,o:{bottom:0x4a7ac0}},
  dress:{s:'shoe',n:'검은 구두',c:0x141418,o:{shoe:0x141418}},
  sneak:{s:'shoe',n:'흰 운동화',c:0xe8e8ee,o:{shoe:0xe8e8ee}},
  tieN:{s:'acc',n:'남색 넥타이',nf:'남색 리본',c:0x1c3a7a,o:{tie:0x1c3a7a},of:{ribbon:0x1c3a7a}},
  tieR:{s:'acc',n:'무지개 넥타이',nf:'반짝이 리본',c:0xe84ab0,o:{tie:0xe84ab0},of:{ribbon:0xe84ab0}},
  glass:{s:'acc',n:'동그란 안경',c:0x5a4030,o:{},look:{glasses:true,frame:0x5a4030}}};
const PAJ={top:0x9ad0e8,jacket:null,bottom:0x9ad0e8,shoe:0xf0a0b8,tie:null,ribbon:null,skirt:false,hat:0,cap:null,hood:null,bag:null,costume:null};
const HAIR={m:[['spiky','까치집'],['sidepart','가르마'],['twoblock','투블럭'],['pomade','올백']],f:[['hippie','부스스'],['bun','올림머리'],['bob','단발'],['ponytail','말총머리']]};
const FACE=[['tired','졸린 얼굴'],['neutral','무표정'],['happy','환한 미소'],['arrogant','거만한 표정']];
const CORP=[
  {n:'햇살은행',top:'navyJ',bot:'blackP',shoe:'dress',acc:'tieN',hm:'sidepart',hf:'bun',
   tip:g=>['남색 정장 재킷 + 검은 정장 바지','검은 구두, 남색 '+(g?'넥타이':'리본'),'머리는 '+(g?'단정한 가르마':'올림머리'),'씻고 '+(g?'면도':'화장')+', 환한 미소']},
  {n:'토끼랩 (IT 스타트업)',top:'knit',bot:'beigeP',shoe:'sneak',acc:'glass',hm:'twoblock',hf:'bob',
   tip:g=>['정장 말고 베이지 니트 + 면바지','깨끗한 흰 운동화, 동그란 안경','머리는 '+(g?'투블럭':'단발'),'씻고 '+(g?'면도':'화장')+', 환한 미소']},
  {n:'별빛호텔',top:'blackJ',bot:'blackP',shoe:'dress',acc:'tieN',hm:'pomade',hf:'ponytail',
   tip:g=>['검은 정장 재킷 + 검은 정장 바지','검은 구두, 남색 '+(g?'넥타이':'리본'),'머리는 '+(g?'올백':'말총머리'),'씻고 '+(g?'면도':'화장')+', 환한 미소']}];
const STATIONS=[['wash','세면대',-6.8],['hair','머리 거울',-3.4],['groom','화장대',0],['face','표정 거울',3.4],['door','현관문',6.8]];
const SZ=-3.9;
const SPOTS=[[-7.6,-.9],[-5.2,.2],[-7.2,2.3],[-5.4,4.4],[-2.9,3],[-1.3,4.9],[1.3,4.9],[2.9,3],[5.4,4.4],[7.2,2.3],[5.2,.2],[7.6,-.9],[-2.6,.4]];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDrsCss')){const s=document.createElement('style');s.id='mgDrsCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,g2=male?'m':'f';
  const wrap=document.createElement('div');wrap.id='mgDrs';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2230);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff6ea,0x605060,.72));
  const sun=new THREE.DirectionalLight(0xfff0d8,.45);sun.position.set(-5,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,14,10),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const label=(s,x,y,z,par,wd)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(384,72,g=>{g.fillStyle='rgba(255,250,236,.95)';g.fillRect(6,8,372,56);g.fillStyle='#2a1a24';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,192,38)}),depthTest:false}));const w=wd||2;sp.scale.set(w,w*.1875,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);return sp};

  /* ---- 방 ---- */
  BX(20,.2,14,0xc8a478,0,-.1,0);for(let z=-6;z<6.5;z+=1.1)BX(20,.012,.04,0xa88458,0,.006,z);
  BX(5.4,.02,3.6,0x8a9ac8,0,.012,1.8);
  BX(20,5,.3,0xf0dcc8,0,2.4,-5.3);BX(.3,5,12,0xe4ccb6,-9.6,2.4,.4);BX(.3,5,12,0xe4ccb6,9.6,2.4,.4);
  /* 세면대 */
  {const x=-6.8;BX(1.6,.9,.8,0xf4f8fa,x,.45,SZ-.6);SP(.45,0x9ad8f0,x,.9,SZ-.55,null,[1.3,.25,.8]);CY(.05,.05,.5,0xb8c0c8,x,1.15,SZ-.9);BX(.1,.08,.35,0xb8c0c8,x,1.38,SZ-.75);BX(1.4,1.3,.06,0x9ab8c8,x,2.4,-5.12);CY(.07,.07,.5,0x3a9ae8,x+.55,1.15,SZ-.6).rotation.z=.3}
  /* 머리 거울 · 표정 거울 */
  for(const [x,col] of[[-3.4,0x8a5a3a],[3.4,0xc86a8a]]){BX(1.5,2.2,.12,col,x,1.55,-5.05);BX(1.25,1.95,.04,MB(0xbfe4f4),x,1.55,-4.97);BX(.08,1.2,.02,MB(0xffffff),x-.3,1.8,-4.94).rotation.z=-.5}
  BX(1.3,.08,.4,0x8a5a3a,-3.4,.75,-4.8);BX(.5,.07,.16,0x222228,-3.6,.83,-4.75);CY(.1,.1,.3,0xe8c84a,-3.0,.94,-4.8);
  /* 화장대 */
  BX(2,.1,.8,0xd8a878,0,.9,-4.6);for(const s of[-1,1])BX(.1,.9,.7,0xb8885a,s*.9,.45,-4.6);BX(1.1,1.1,.06,MB(0xcfeaf6),0,1.8,-5.1);
  for(const [x,c,h] of[[-.6,0xe86a8a,.35],[-.3,0x6ab8d8,.5],[.3,0xf0d060,.28],[.62,0xa8a8b0,.4]])CY(.09,.11,h,c,x,.95+h/2,-4.55);
  /* 현관문 */
  BX(1.9,3.4,.12,0x6a4a34,6.8,1.7,-5.08);BX(1.6,3.1,.1,0x9a6a44,6.8,1.6,-5.0);SP(.11,0xf0c840,6.25,1.55,-4.9);BX(1.9,.05,1.1,0x6a6a72,6.8,.04,-4.4);
  STATIONS.forEach(([k,n,x])=>label(n,x,k==='door'?3.8:3.15,-4.7,null,1.9));
  /* 벽 장식 · 침대 · 어질러진 것 */
  {const g=G(null,-8.4,0,4.2);BX(1.9,.5,2.6,0x8a5a3a,0,.25,0,g);BX(1.8,.22,2.5,0xf4f0ea,0,.6,0,g);BX(1.8,.16,1.5,0x6a8ad8,0,.76,.5,g).rotation.z=.03;BX(1.2,.2,.55,0xffffff,0,.8,-.85,g)}
  {const g=G(null,8.6,0,4.4);BX(1.2,1.7,.8,0x9a6a44,0,.85,0,g);for(const y of[.5,1.1])BX(1.0,.04,.02,0x5a3a24,0,y,-.41,g)}
  for(const [x,z,c] of[[-4,2,0xd8d0c0],[4.2,1.6,0xc8d8c0],[.8,3.4,0xe8c8c8],[-6,-2.2,0xd0c8e0],[6.2,-2,0xe8e0b0]]){const p=BX(rnd(.35,.6),.03,rnd(.3,.5),c,x,.03,z);p.rotation.y=rnd(0,3)}

  /* 벽지 · 창문과 커튼 · 액자 · 옷걸이 · 책장 · 러그 무늬 */
  {
  const deco=(w,h,px,draw,x,y,z,ry,rx)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.position.set(x,y,z);if(rx){m.rotation.x=-Math.PI/2;m.rotation.z=ry||0}else m.rotation.y=ry||0;m.receiveShadow=true;scene.add(m);return m};
    const F="'Noto Sans KR','Malgun Gothic',sans-serif";
    for(let x=-9;x<=9.1;x+=.9)BX(.22,3.9,.01,0xe8d0ba,x,3.0,-5.145);BX(19,.95,.05,0xc89a78,0,.47,-5.14);BX(19,.1,.09,0x9a6a4a,0,.98,-5.13);
    const win=(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8ac8f4');gr.addColorStop(1,'#dff0fc');g.fillStyle=gr;g.fillRect(12,12,w-24,h-24);g.fillStyle='#fff';for(const [x,y,r] of[[60,60,20],[84,52,26],[108,62,18]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillStyle='#8ab47a';g.beginPath();g.arc(70,h+30,80,0,7);g.arc(200,h+40,90,0,7);g.fill();g.fillStyle='#fff';g.fillRect(w/2-5,12,10,h-24)};
    deco(2.4,1.8,256,win,9.43,2.6,-1.4,-Math.PI/2);
    for(const s of[-1,1]){BX(.12,2.3,.6,0xe88a8a,9.38,2.55,-1.4+s*1.45)}BX(.1,.1,3.7,0x8a5a3a,9.38,3.75,-1.4);
    const frame=k=>(g,w,h)=>{g.fillStyle='#8a5a3a';g.fillRect(0,0,w,h);g.fillStyle=['#fff3d8','#dff0e8'][k];g.fillRect(12,12,w-24,h-24);g.fillStyle='#3a2a24';g.textAlign='center';g.font='900 34px '+F;if(k){g.fillText('첫인상은',w/2,80);g.fillText('3초!',w/2,126)}else{g.fillStyle='#f6c8a0';g.beginPath();g.arc(70,90,30,0,7);g.arc(150,80,34,0,7);g.arc(110,130,26,0,7);g.fill();g.fillStyle='#3a2a24';g.font='700 24px '+F;g.fillText('우리 가족',w/2,172)}};
    deco(1.4,1.25,224,frame(0),-5.1,3.0,-5.08);deco(1.4,1.25,224,frame(1),1.7,3.5,-5.08);
    BX(.1,.1,2.6,0x8a5a3a,-9.2,2.7,.4);for(const dz of[-1.25,1.25])BX(.1,2.7,.1,0x8a5a3a,-9.2,1.35,.4+dz);[0x3a6a8a,0xc8a060,0x7a4a6a,0x4a7a5a].forEach((c,i)=>{const z=-.5+i*.6;BX(.03,.25,.03,0x666670,-9.2,2.55,z);BX(.16,1.05,.48,c,-9.2,1.9,z)});
    for(const y of[.9,1.7,2.5]){BX(.5,.09,2.4,0x9a6a44,-9.2,y,-3.3);for(let i=0;i<8;i++)BX(.34,.5-(i%3)*.08,.2,[0x3a6ab0,0xc85a4a,0x4a8a5a,0xe8b040][i%4],-9.2,y+.29-(i%3)*.04,-4.3+i*.27)}
    const rug=(g,w,h)=>{g.strokeStyle='#f4ecdc';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);g.lineWidth=4;g.strokeRect(34,34,w-68,h-68);g.fillStyle='rgba(244,236,220,.7)';for(let i=0;i<7;i++){const x=70+i*(w-140)/6;g.beginPath();g.moveTo(x,h/2-22);g.lineTo(x+18,h/2);g.lineTo(x,h/2+22);g.lineTo(x-18,h/2);g.fill()}};
    deco(5.4,3.6,512,rug,0,.026,1.8,0,1);
    for(const [x,z] of[[9,1.8],[-1.7,-4.8]]){CY(.28,.22,.45,0xc8784a,x,.23,z);SP(.36,0x4a9a50,x,.75,z);SP(.22,0x5aaa58,x+.15,1.05,z)}}

  /* ---- 바닥의 옷 ---- */
  const MODEL={
    top(g,w){const c=w.c;BX(.62,.7,.24,c,0,.55,0,g);for(const s of[-1,1])BX(.18,.62,.2,c,s*.42,.55,0,g).rotation.z=s*.28;if(w.o.jacket){BX(.2,.42,.02,0xf4f4f4,0,.68,.125,g);for(const s of[-1,1])BX(.08,.45,.02,shadeC(c,1.35),s*.12,.68,.135,g).rotation.z=s*.22}else if(w.o.hood){SP(.2,c,0,.95,-.08,g,[1,.8,.8]);BX(.3,.18,.02,shadeC(c,.8),0,.38,.13,g)}else for(const y of[.3,.42])BX(.62,.04,.01,shadeC(c,.85),0,y,.125,g);BX(.5,.04,.04,0x8a8a90,0,1.0,0,g);CY(.02,.02,.3,0x8a8a90,0,1.12,0,g)},
    bot(g,w){const c=w.c;BX(.56,.18,.26,c,0,.82,0,g);for(const s of[-1,1])BX(.25,.72,.24,c,s*.15,.4,0,g);BX(.56,.06,.28,shadeC(c,.7),0,.9,0,g);if(w.n==='청바지')for(const s of[-1,1])BX(.18,.12,.01,0x8ab0e0,s*.15,.45,.125,g)},
    shoe(g,w){for(const s of[-1,1]){const x=s*.22;SP(.2,w.c,x,.17,.06,g,[.85,.65,1.55]);BX(.3,.07,.62,w.n==='흰 운동화'?0xb0b0b8:0x3a2a1a,x,.05,.06,g);if(w.n==='흰 운동화')BX(.22,.03,.2,0x3a9ae8,x,.29,.04,g);else SP(.05,0xaab0c0,x,.27,.2,g,[1.4,.5,.7])}},
    acc(g,w,k){if(k==='glass'){for(const s of[-1,1]){const t=put(new THREE.Mesh(new THREE.TorusGeometry(.2,.035,8,24),M(w.c)),s*.23,.5,0,g);t.castShadow=true}BX(.1,.04,.04,w.c,0,.52,0,g)}
      else if(!male){for(const s of[-1,1]){const t=put(new THREE.Mesh(new THREE.ConeGeometry(.22,.36,12),M(w.c)),s*.18,.5,0,g);t.rotation.z=s*Math.PI/2}SP(.09,shadeC(w.c,1.3),0,.5,0,g);for(const s of[-1,1])BX(.1,.36,.03,w.c,s*.09,.27,0,g).rotation.z=s*.2}
      else{BX(.16,.12,.08,w.c,0,.98,0,g);BX(.19,.66,.05,w.c,0,.57,0,g);const t=put(new THREE.Mesh(new THREE.ConeGeometry(.135,.2,4),M(w.c)),0,.15,0,g);t.rotation.z=Math.PI;t.rotation.y=Math.PI/4;if(k==='tieR')for(const [y,c] of[[.75,0xffd23f],[.57,0x3ac8a0],[.39,0x4a7ae8]])BX(.2,.08,.06,c,0,y,0,g).rotation.z=.4}}};
  function shadeC(c,f){const k=new THREE.Color(c).multiplyScalar(f);return k.getHex()}
  const nameOf=k=>!male&&WEAR[k].nf?WEAR[k].nf:WEAR[k].n;
  const items={};shuffle(Object.keys(WEAR)).forEach((k,i)=>{const w=WEAR[k],[x,z]=SPOTS[i];CY(.66,.7,.08,0xf4ecdc,x,.04,z);
    const g=G(null,x,.1,z);MODEL[w.s](g,w,k);const lb=label(nameOf(k),x,1.55,z,null,2.1);items[k]={k,w,g,lb,x,z}});

  /* ---- 내 모습 (방 안 + 거울) ---- */
  const LK=SS.look||null;
  const st={hair:0,face:0,washed:false,groomed:false,top:null,bot:null,shoe:null,acc:null};
  const mirScene=new THREE.Scene();mirScene.background=new THREE.Color(0x9ac4dc);
  mirScene.add(new THREE.HemisphereLight(0xffffff,0x605868,.75));{const d=new THREE.DirectionalLight(0xfff4e0,.35);d.position.set(2,3,4);mirScene.add(d)}
  const mirCam=new THREE.PerspectiveCamera(30,.72,.1,30),faceCam=new THREE.PerspectiveCamera(22,1,.1,30);let headY=2;
  function body(){
    const out=Object.assign({},PAJ);let lk=Object.assign({},LK||{},{style:HAIR[g2][st.hair][0],expr:FACE[st.face][0],glasses:false});
    for(const slot of['top','bot','shoe','acc']){const k=st[slot];if(!k)continue;const w=WEAR[k];Object.assign(out,(!male&&w.of)||w.o);if(w.look)Object.assign(lk,w.look)}
    let p=null;try{p=W3.person({noProp:true,male,age:24,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:lk,expr:FACE[st.face][0],outfit:out})}catch(e){console.warn(e)}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,out.jacket||out.top,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);return{g}}
    const hb=new THREE.Box3().setFromObject(p.g),h=Math.max(1,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(2.45/h);
    if(p.head){   // 안 씻었으면 눈곱과 침, 면도(화장) 전후
      if(!st.washed){SP(.045,0xf0e8a0,-.24,.3,.34,p.head);BX(.035,.14,.02,0x9ad8f8,.12,.08,.34,p.head)}
      if(male&&!st.groomed)for(let i=0;i<22;i++)BX(.018,.018,.012,0x3a302c,rnd(-.2,.2),rnd(.05,.17),.335,p.head);
      if(!male&&st.groomed){for(const s of[-1,1])SP(.06,0xf28a9a,s*.23,.24,.3,p.head,[1.2,.7,.3]);SP(.05,0xd83a5a,0,.155,.33,p.head,[1.5,.55,.35])}}
    return p}
  let me=null,mir=null;
  function dress(){
    if(me)scene.remove(me.g);if(mir)mirScene.remove(mir.g);
    me=body();scene.add(me.g);mir=body();mirScene.add(mir.g);
    if(mir.head){mir.g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(mir.head);headY=(b.min.y+b.max.y)/2}
    Object.values(items).forEach(it=>{const worn=st[it.w.s]===it.k||dogHas===it.k;it.g.visible=it.lb.visible=!worn})}

  const P={x:0,z:1.6,yaw:Math.PI,stun:0,safe:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.2,.4,4),MB(0xffd447));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.material.depthTest=false;aim.visible=false;scene.add(aim);

  /* ---- 강아지 초코 (+x 를 본다) ---- */
  const dog=G(null,-8,0,0),legs=[];let tail;
  {const C=0x8a5430,L=0xd8a870;SP(.34,C,0,.52,0,dog,[1.45,.92,.9]);SP(.24,L,.14,.4,0,dog,[1.3,.7,.85]);
    for(const x of[-.32,.3])for(const s of[-1,1]){const l=G(dog,x,.4,s*.18);legs.push({l,ph:(x>0?0:Math.PI)+(s>0?0:.7)});CY(.085,.07,.36,C,0,-.18,0,l);SP(.095,L,.04,-.37,0,l,[1.3,.65,1])}
    const h=G(dog,.56,.86,0);SP(.29,C,0,0,0,h);SP(.15,L,.24,-.08,0,h,[1.2,.85,1.1]);SP(.06,0x1a100a,.41,-.04,0,h);SP(.045,0xf06a7a,.3,-.21,0,h,[1.4,.4,1]);
    for(const s of[-1,1]){SP(.055,0xffffff,.23,.08,s*.11,h);SP(.035,0x140c06,.268,.08,s*.115,h);SP(.13,0x5a3418,-.04,.06,s*.29,h,[.8,1.55,.5]).rotation.x=-s*.35}
    const c=put(new THREE.Mesh(new THREE.TorusGeometry(.17,.035,8,20),M(0xd83a3a)),.42,.68,0,dog);c.rotation.y=Math.PI/2;SP(.05,0xf0c840,.56,.55,0,dog);
    tail=G(dog,-.46,.66,0);CY(.035,.07,.38,C,-.09,.15,0,tail).rotation.z=.6}
  const bark=label('멍! 멍!',0,1.75,0,dog,1.5);bark.visible=false;
  const carryG=G(dog,.95,.45,0);carryG.scale.setScalar(.55);
  const D={st:'roam',t:6,x:-8,z:2,dx:1,dz:0};let dogHas=null;

  /* ---- 화면 글자 ---- */
  const el=(cls)=>{const d=document.createElement('div');d.className=cls;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const note=document.createElement('div'),mirEl=document.createElement('div');note.className='note';mirEl.className='mir';side.append(note,mirEl);
  const mirCv=document.createElement('canvas');mirCv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;border-radius:9px';mirEl.appendChild(mirCv);mirEl.insertAdjacentHTML('beforeend','<span>거울 속의 나</span>');
  const mirR=new THREE.WebGLRenderer({antialias:true,canvas:mirCv});mirR.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  legend.textContent='W A S D 걷기 · K 입기 / 씻기 / 바꾸기 / 나가기 · 강아지가 물고 가면 쫓아가서 K';
  const corp=CORP[Math.floor(Math.random()*CORP.length)];
  note.innerHTML=`<b>📄 ${corp.n} 면접 안내</b>`+corp.tip(male).map(s=>'· '+s).join('<br>');
  setTimeout(()=>{if(!done)rs()},60);
  let msgT=0;const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,result=null,tries=0;
  const draw=()=>{hud.innerHTML=`<span>👔 면접 가는 날</span><span>💥 실수 ${fails}</span>`};
  /* 아직 안 맞는 것 */
  const wrong=()=>{const w=[];if(st.top!==corp.top)w.push('윗옷');if(st.bot!==corp.bot)w.push('바지');if(st.shoe!==corp.shoe)w.push('신발');if(st.acc!==corp.acc)w.push('소품');
    if(HAIR[g2][st.hair][0]!==(male?corp.hm:corp.hf))w.push('머리');if(!st.washed)w.push('세수');if(!st.groomed)w.push(male?'면도':'화장');if(FACE[st.face][0]!=='happy')w.push('표정');return w};
  const near=()=>{
    if(dogHas&&Math.hypot(P.x-D.x,P.z-D.z)<1.5)return{kind:'dog',x:D.x,z:D.z};
    let best=null,bd=1.25;Object.values(items).forEach(it=>{if(!it.g.visible)return;const d=Math.hypot(P.x-it.x,P.z-it.z);if(d<bd){bd=d;best={kind:'item',o:it,x:it.x,z:it.z}}});
    STATIONS.forEach(([k,n,x])=>{const d=Math.hypot(P.x-x,P.z-(SZ+.4));if(d<1.45&&d-.2<bd){bd=d;best={kind:k,x,z:SZ-.3}}});
    return best};
  function act(){
    if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='dog'){const k=dogHas;dogHas=null;st[WEAR[k].s]=k;carryG.clear();D.st='rest';D.t=3;say('되찾았다! '+nameOf(k),1.4)}
    else if(n.kind==='item'){const it=n.o;if(dogHas&&WEAR[dogHas].s===it.w.s){say('초코가 문 것부터 되찾자!',1.4);return}st[it.w.s]=it.k;say(nameOf(it.k)+' 착용',1.1)}
    else if(n.kind==='wash'){st.washed=true;say('어푸어푸! 세수와 양치 끝',1.4)}
    else if(n.kind==='hair'){st.hair=(st.hair+1)%HAIR[g2].length;say('머리: '+HAIR[g2][st.hair][1],1.1)}
    else if(n.kind==='groom'){st.groomed=true;say(male?'수염을 말끔하게 밀었다':'화장 완료',1.4)}
    else if(n.kind==='face'){st.face=(st.face+1)%FACE.length;say('표정: '+FACE[st.face][1],1.1)}
    else if(n.kind==='door'){const w=wrong();tries++;if(!w.length){finish();return}
      fails+=2;say(`이대로는 못 나가! 다시 볼 것: ${w.join(' · ')}`,3.4);draw();return}
    dress()}
  function finish(){
    state='over';dog.visible=false;const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>👔 면접 준비 완료!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 번에 완벽하게 차려입었다. '}"${corp.n}" 면접관${g==='S'?'이 첫인상에 활짝 웃는다.':g==='A'?'이 첫인상에 고개를 끄덕인다.':g==='B'?'이 조금 급해 보인다고 적는다.':'이 시계를 힐끗 본다.'}</p>`,'출발하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss();mirR.dispose();mirR.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  let VW=800,VH=600,MW=180,MH=250,FH=150;
  function rs(){const W=wrap.clientWidth||innerWidth;VH=wrap.clientHeight||innerHeight;const PW=Math.round(clamp(W*.24,210,300));VW=Math.max(320,W-PW);
    renderer.setSize(VW,VH,false);renderer.domElement.style.width=VW+'px';
    side.style.width=PW+'px';for(const d of[hud,legend,msg])d.style.right=PW+'px';
    cam.aspect=VW/VH;cam.fov=clamp(2*Math.atan(.53/cam.aspect)*180/Math.PI,40,78);cam.updateProjectionMatrix();
    MW=Math.max(100,mirEl.clientWidth);MH=Math.max(160,mirEl.clientHeight);FH=Math.round(Math.min(MW,MH*.42));mirR.setSize(MW,MH,false);
    mirCam.aspect=MW/(MH-FH);mirCam.updateProjectionMatrix();faceCam.aspect=MW/FH;faceCam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  function moveDog(dt){
    let sp=0;const d=Math.hypot(P.x-D.x,P.z-D.z)||.01;D.t-=dt;bark.visible=D.st==='warn';
    if(D.st==='roam'){sp=1.6;if(Math.random()<dt*.7){const a=rnd(0,6.3);D.dx=Math.cos(a);D.dz=Math.sin(a)}if(D.t<=0){D.st='warn';D.t=1.1}}
    else if(D.st==='warn'){D.dx=(P.x-D.x)/d;D.dz=(P.z-D.z)/d;if(D.t<=0){D.st='chase';D.t=3.6}}
    else if(D.st==='chase'){sp=4.5;D.dx=(P.x-D.x)/d;D.dz=(P.z-D.z)/d;
      if(d<.85&&P.safe<=0){const has=['acc','shoe','top'].filter(s=>st[s]);P.safe=3;
        if(has.length){const s=has[Math.floor(Math.random()*has.length)];dogHas=st[s];st[s]=null;fails++;const w=WEAR[dogHas];MODEL[w.s](carryG,w,dogHas);D.st='flee';D.t=7;say('🐶 초코가 '+nameOf(dogHas)+'을(를) 물고 튄다!',2.2);dress();draw()}
        else{P.stun=.7;D.st='rest';D.t=2.5;say('🐶 초코가 덮쳤다!',1.2)}}
      else if(D.t<=0){D.st='rest';D.t=2}}
    else if(D.st==='flee'){sp=4.2;let ax=(D.x-P.x)/d,az=(D.z-P.z)/d;ax+=D.x>6?-(D.x-6)*.7:D.x<-6?(-6-D.x)*.7:0;az+=D.z>3.6?-(D.z-3.6)*.7:D.z<-1?(-1-D.z)*.7:0;const n=Math.hypot(ax,az)||1;D.dx=ax/n;D.dz=az/n;
      if(d>4.5)sp=1.2;if(D.t<=0){D.st='tired';D.t=3.5;say('초코가 지쳤다. 지금이야!',1.6)}}
    else if(D.st==='tired'){if(D.t<=0){D.st='flee';D.t=4}}
    else if(D.t<=0){D.st='roam';D.t=rnd(5,8)}
    if(sp){const nx=clamp(D.x+D.dx*sp*dt,-8.6,8.6),nz=clamp(D.z+D.dz*sp*dt,-2.6,5.4);if(nx===D.x||Math.abs(nx)>=8.6)D.dx*=-1;if(nz<=-2.6||nz>=5.4)D.dz*=-1;D.x=nx;D.z=nz}
    dog.position.set(D.x,sp>3?Math.abs(Math.sin(t*13))*.16:0,D.z);dog.rotation.y=Math.atan2(-D.dz,D.dx);
    legs.forEach(l=>l.l.rotation.z=sp?Math.sin(t*(sp>3?14:8)+l.ph)*.6:0);tail.rotation.x=Math.sin(t*14)*.6}
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;P.x=clamp(P.x+ix*5.2*dt,-8.8,8.8);P.z=clamp(P.z+iz*5.2*dt,SZ+.2,5.5);
        if(P.x<-7.1&&P.z>2.7){if(P.x-ix*5.2*dt>=-7.1)P.x=-7.1;else P.z=2.7}if(P.x>7.7&&P.z>3.7){if(P.x-ix*5.2*dt<=7.7)P.x=7.7;else P.z=3.7}
        P.yaw=Math.atan2(ix,iz)}
    }
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.25:0;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,moving?'walk':'idle',t)}catch(e){}
    mir.g.rotation.y=Math.sin(t*.8)*.22;if(W3.pose&&mir.g.children.length)try{W3.pose(mir,'idle',t)}catch(e){}
    ring.position.set(P.x,.05,P.z);
    if(state==='play')moveDog(dt);
    const n=state==='play'?near():null;aim.visible=!!n;
    if(n)aim.position.set(n.x,(n.kind==='item'?1.95:n.kind==='dog'?2.2:3.65)+Math.sin(t*7)*.1+(n.kind==='door'?.55:0),n.z);
    const cx=P.x*.14;cam.position.set(cx,13,11.8);cam.lookAt(cx,0,-.3)}
  function render(){
    renderer.render(scene,cam);
    mirR.setScissorTest(true);
    faceCam.position.set(0,headY+.05,3.1);faceCam.lookAt(0,headY,0);mirR.setViewport(0,MH-FH,MW,FH);mirR.setScissor(0,MH-FH,MW,FH);mirR.render(mirScene,faceCam);
    mirCam.position.set(0,1.7,Math.max(5.6,3.4/mirCam.aspect));mirCam.lookAt(0,1.22,0);mirR.setViewport(0,0,MW,MH-FH);mirR.setScissor(0,0,MW,MH-FH);mirR.render(mirScene,mirCam)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);render()}catch(e){console.warn('[면접 복장]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();dress();
  overlay(`<h2>👔 면접 복장 챙기기</h2><p>면접 날인데 늦잠을 잤다! 안내문을 보고 옷을 찾아 입고, 씻고, 머리와 표정까지 챙겨 현관으로 나가자.<br>오른쪽 위 거울에서 내 모습을 확인할 수 있다.</p><p>W A S D 걷기 · K 입기 / 씻기 / 바꾸기 / 나가기<br>강아지 초코가 입은 것을 물고 달아날 수 있다!</p>`,'시작하기',()=>{state='play'});
  window.__drsDbg={P,D,keys,act,step,st,corp,items,STATIONS,SZ,HAIR:HAIR[g2],FACE,wrong,dress,get state(){return state},get fails(){return fails},get dogHas(){return dogHas}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c2_dress={title:'면접 복장 챙기기',run};
})();
