/* ===== 🐯 속담이 진짜가 되는 마을 (중학교 → 고등학교 공통 미니게임) =====
 * 3D 게임. 국어 시간에 졸다가 속담이 그대로 벌어지는 마을에 떨어졌다.
 * 빈칸에 들어갈 것을 골라 속담 무대로 데려오면 속담이 눈앞에서 벌어진다. 속담 8개 중 5개.
 * W A S D : 걷기 / K : 들기 · 무대에 올리기 · 내려놓기
 * 방해: 할아버지가 "호랑이" 이야기를 꺼내면 호랑이가 온다(호랑이도 제 말 하면 온다).
 * 시간 제한 없음. 실수 = 틀린 것 올리기 · 호랑이에게 잡힘. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgPrv{position:absolute;inset:0;background:#9fd4f0;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgPrv canvas{display:block;width:100%;height:100%}
#mgPrv .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgPrv .prv{position:absolute;left:0;right:0;top:46px;width:max-content;max-width:92%;margin:0 auto;background:#fff6dc;color:#3a2410;border:4px solid #8a5a2a;border-radius:14px;padding:8px 24px;text-align:center;font-size:30px;pointer-events:none;box-shadow:0 6px 16px #0004;word-break:keep-all}
#mgPrv .prv small{display:block;font-size:16px;color:#8a6a3a}
#mgPrv .prv b{font-weight:400;color:#c23a2a}
#mgPrv .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(40,24,8,.8);text-align:center;font-size:16px;pointer-events:none}
#mgPrv .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all}
#mgPrv .msg.on{opacity:1}
#mgPrv .ov{position:absolute;inset:0;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgPrv .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgPrv .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgPrv .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgPrv .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

/* key = 데려와야 하는 것, q = 빈칸 속담, full = 완성, mean = 뜻 */
const PRV=[
  {key:'barn',n:'외양간',q:['소 잃고 ',' 고친다'],full:'소 잃고 외양간 고친다',mean:'일이 잘못된 뒤에 손을 써도 늦다'},
  {key:'tree',n:'나무',q:['원숭이도 ','에서 떨어진다'],full:'원숭이도 나무에서 떨어진다',mean:'아무리 잘해도 실수할 때가 있다'},
  {key:'mount',n:'태산',q:['티끌 모아 ',''],full:'티끌 모아 태산',mean:'작은 것도 모이면 큰 것이 된다'},
  {key:'rat',n:'쥐',q:['낮말은 새가 듣고 밤말은 ','가 듣는다'],full:'낮말은 새가 듣고 밤말은 쥐가 듣는다',mean:'아무도 없는 곳에서도 말조심'},
  {key:'frog',n:'개구리',q:['우물 안 ',''],full:'우물 안 개구리',mean:'넓은 세상을 모르는 사람'},
  {key:'dragon',n:'용',q:['개천에서 ',' 난다'],full:'개천에서 용 난다',mean:'어려운 환경에서도 훌륭한 사람이 나온다'},
  {key:'shrimp',n:'새우',q:['고래 싸움에 ',' 등 터진다'],full:'고래 싸움에 새우 등 터진다',mean:'강한 쪽 다툼에 약한 쪽이 피해를 본다'},
  {key:'lamp',n:'등잔',q:['',' 밑이 어둡다'],full:'등잔 밑이 어둡다',mean:'가까이 있는 것을 오히려 모른다'}];
const STAGE={x:0,z:-2.6,r:2.5};
const SPOTS=[[-7.4,-1.4],[-6.8,1.6],[-4.8,4.2],[-1.8,4.9],[1.8,4.9],[4.8,4.2],[6.8,1.6],[7.4,-1.4]];
const ROOM={x:8.8,z0:-4.4,z1:5.8};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPrvCss')){const s=document.createElement('style');s.id='mgPrvCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPrv';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x9fd4f0);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xffffff,0x6a7a40,.58));
  const sun=new THREE.DirectionalLight(0xfff0d0,.45);sun.position.set(-6,13,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par,seg)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||18),typeof c==='number'?M(c):c),x,y,z,par);
  const CN=(r,h,c,x,y,z,par,seg)=>put(new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||14),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,16,12),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const TO=(R,r,c,x,y,z,par,arc)=>put(new THREE.Mesh(new THREE.TorusGeometry(R,r,8,24,arc||Math.PI*2),M(c)),x,y,z,par);
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const label=(s,x,y,z,par,wd)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(320,72,g=>{g.fillStyle='rgba(255,248,224,.96)';g.fillRect(6,8,308,56);g.fillStyle='#3a2410';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,160,38)}),depthTest:false}));const w=wd||1.7;sp.scale.set(w,w*.225,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);return sp};

  /* ---- 마을 ---- */
  BX(60,.2,50,0x8ec45a,0,-.1,-4);
  BX(19,.02,11.6,0xe2c690,0,.004,.8);
  CY(STAGE.r,STAGE.r+.15,.36,0xc8a070,STAGE.x,.18,STAGE.z,null,36);CY(STAGE.r-.3,STAGE.r-.3,.04,0xf0dcb0,STAGE.x,.38,STAGE.z,null,36);
  label('속담 무대',STAGE.x-STAGE.r-.5,.45,STAGE.z+1.4,null,1.9);
  const house=(x,z,s)=>{const g=G(null,x,0,z);g.scale.setScalar(s||1);BX(3,1.6,2,0xf0e4c8,0,.8,0,g);for(const px of[-1.45,0,1.45])BX(.14,1.6,.14,0x6a4a2a,px,.8,1.02,g);BX(.62,1.0,.06,0x8a5a2a,-.7,.5,1.03,g);BX(.7,.5,.06,0xfff6dc,.75,.95,1.03,g);
    SP(2,0xd8a84a,0,1.6,0,g,[1,.55,.72]);SP(1.2,0xc8983a,0,2.25,0,g,[1,.45,.7])};
  house(-6.6,-6.2,1.05);house(6.6,-6.2,1.05);
  const pine=(x,z,s)=>{const g=G(null,x,0,z);g.scale.setScalar(s);CY(.16,.2,.9,0x7a5230,0,.45,0,g);CN(.9,1.2,0x3e8a46,0,1.4,0,g);CN(.68,1.0,0x4a9a50,0,2.1,0,g)};
  [[-10.6,-3,1.2],[-10.4,1,1],[-10.8,4.6,1.3],[10.6,-3,1.2],[10.4,1,1],[10.8,4.6,1.3],[-2.8,-7.4,1.3],[3,-7.6,1.1]].forEach(p=>pine(...p));
  for(let x=-9.4;x<=9.5;x+=.9){if(Math.abs(x)<2)continue;BX(.14,.7,.14,0x9a7040,x,.35,-4.9)}
  for(const s of[-1,1])BX(7.4,.1,.08,0x9a7040,s*5.7,.55,-4.9);
  /* 장승 */
  for(const s of[-1,1]){const g=G(null,s*3.4,0,-4.5);CY(.24,.3,1.9,0x8a6236,0,.95,0,g);BX(.56,.26,.4,0x6a4626,0,2.0,0,g);for(const e of[-1,1]){SP(.09,0xffffff,e*.11,1.55,.26,g);SP(.045,0x201408,e*.11,1.55,.34,g)}BX(.3,.1,.1,0xc23a2a,0,1.22,.28,g)}

  /* 장독대 · 우물 · 돌담 · 짚더미 · 꽃과 풀 · 먼 산과 구름 */
  {const jar=(x,z,s)=>{SP(.42*s,0x6a3a22,x,.38*s,z,null,[1,1.05,1]);CY(.24*s,.28*s,.16*s,0x5a2e1a,x,.82*s,z);CY(.3*s,.3*s,.07*s,0x3a2014,x,.93*s,z)};
    BX(2.6,.16,1.8,0xa8a294,-7.6,.08,-7.8);[[-8.4,-8.2,1],[-7.6,-8.2,1.15],[-6.8,-8.2,.9],[-8.1,-7.4,.75],[-7.2,-7.4,.8]].forEach(a=>jar(...a));
    CY(.9,1,.8,0x9a968c,8.4,.4,-8);CY(.66,.66,.06,0x2a4a6a,8.4,.82,-8);for(const s of[-1,1])BX(.14,1.8,.14,0x6a4a2a,8.4+s*.85,1.3,-8);BX(2.1,.12,.14,0x6a4a2a,8.4,2.2,-8);CY(.2,.17,.3,0x8a6a42,8.4,1.5,-8);BX(.03,.5,.03,0x3a2a1a,8.4,1.9,-8);
    for(let x=-12.4,i=0;x<=12.5;x+=.62,i++){if(Math.abs(x)<1.5)continue;BX(.6,.5+(i%3)*.08,.5,[0xa8a294,0x948e80,0xb8b2a4][i%3],x,.26,-9.4);if(i%2===0)BX(.7,.14,.62,0x4a4a52,x,.62+(i%3)*.06,-9.4)}
    for(const [x,z] of[[-10.2,6.4],[10.4,6.2],[12.2,-5.6]]){CY(.15,1,1.4,0xd8b458,x,.7,z,null,14);CY(.08,.34,.4,0xc8a048,x,1.55,z,null,10);CY(.72,.76,.12,0x8a6a34,x,.62,z,null,14)}
    const FC=[0xffffff,0xffd84a,0xff8ab0,0xc89af0];
    for(let i=0;i<170;i++){const x=-14+(i*7.37)%28,z=-9+(i*5.11)%17;if(Math.abs(x)<10&&z>-5.6&&z<7.2)continue;SP(.09,FC[i%4],x,.14,z);for(let k=-1;k<=1;k+=2)CN(.07,.3,0x5a9a3a,x+k*.16,.15,z+.08)}
    for(let i=0;i<90;i++){const x=-9+(i*3.77)%18,z=-4.4+(i*2.93)%10.6;CY(.07+(i%3)*.03,.09+(i%3)*.03,.02,i%3?0xc8aa74:0xf0dcae,x,.018,z,null,7)}
    for(const [x,z,r,h,c] of[[-17,-22,9,8,0x6a9a6a],[-4,-26,11,11,0x7aa880],[10,-23,10,9,0x6a9a6a],[22,-26,11,10,0x86b08a]])CN(r,h,c,x,h/2-1,z);
    for(const [x,y,z] of[[-11,7,-19],[5,8.5,-21],[15,6.5,-18]])for(let k=0;k<4;k++)SP(.9+(k%2)*.4,MB(0xffffff),x+k*1.1,y+(k%2)*.35,z,null,[1,.65,.8])}

  /* ---- 동물 모양 ---- */
  const eyes=(g,x,y,z,r)=>{for(const s of[-1,1]){SP(r,0xffffff,x+s*r*1.5,y,z,g);SP(r*.55,0x15100a,x+s*r*1.5,y,z+r*.7,g)}};
  const frogM=g=>{SP(.34,0x5cbc34,0,.3,0,g,[1.05,.75,1.1]);SP(.26,0x5cbc34,0,.46,.22,g,[1.2,.7,1]);SP(.22,0xe9eea6,0,.3,.24,g,[1.1,.7,.8]);eyes(g,0,.68,.3,.1);BX(.32,.03,.03,0x27501a,0,.43,.48,g);for(const s of[-1,1]){SP(.15,0x3f9428,s*.34,.18,-.1,g,[1,.7,1.6]);SP(.08,0x8ccc44,s*.26,.05,.3,g,[1.2,.5,1.4])}};
  const ratM=g=>{SP(.3,0x9a9aa4,0,.32,-.08,g,[1,.85,1.3]);SP(.22,0xaaaab4,0,.45,.3,g);CN(.12,.26,0xaaaab4,0,.41,.55,g).rotation.x=Math.PI/2;SP(.045,0xe87a8a,0,.41,.69,g);for(const s of[-1,1]){SP(.14,0xaaaab4,s*.2,.68,.24,g,[1,1,.35]);SP(.09,0xf0a8b0,s*.2,.68,.29,g,[1,1,.3]);SP(.04,0x15100a,s*.09,.53,.49,g);BX(.3,.012,.012,0xffffff,s*.2,.4,.58,g)}TO(.26,.03,0xe89aa0,0,.16,-.55,g,Math.PI*1.3).rotation.x=Math.PI/2;for(const s of[-1,1])SP(.08,0xe89aa0,s*.18,.07,.16,g)};
  const monkeyM=g=>{SP(.24,0x8a5a30,0,.34,0,g,[1,1.2,.9]);SP(.15,0xe8c098,0,.32,.15,g,[1,1.2,.6]);SP(.22,0x8a5a30,0,.74,.02,g);SP(.16,0xe8c098,0,.71,.13,g,[1.1,1,.7]);eyes(g,0,.77,.23,.045);for(const s of[-1,1]){SP(.09,0x8a5a30,s*.23,.76,0,g);SP(.055,0xe8c098,s*.24,.76,.05,g);const a=CY(.05,.05,.4,0x8a5a30,s*.28,.42,0,g);a.rotation.z=s*.8;CY(.06,.06,.22,0x8a5a30,s*.12,.08,0,g)}TO(.2,.035,0x8a5a30,0,.3,-.3,g,Math.PI*1.4).rotation.y=Math.PI/2};
  /* 누렁소(한우): 통통한 몸 · 어깨 혹 · 목살 · 긴 얼굴과 콧구멍 · 휜 뿔 · 옆으로 난 귀 · 발굽 · 술 달린 꼬리 · 코뚜레와 워낭. +x 를 보고, 다리와 머리를 돌려준다 */
  const cowM=g=>{const C=0xc4803a,D=0x9a5c26,L=0xecc99a,H=0x3a2a1a;
    const limb=(a,b,r1,r2,col,par)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),10),M(col));m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;(par||g).add(m);SP(r2,col,...b,par||g);return m};
    SP(.36,C,0,.72,0,g,[1.55,.95,.92]);SP(.34,C,.3,.76,0,g,[1,1.05,.95]);SP(.33,C,-.34,.74,0,g,[1,1,.98]);SP(.19,D,.3,1.03,0,g,[1.2,.8,.9]);SP(.24,L,-.02,.55,0,g,[1.7,.6,.85]);
    const legs=[];for(const x of[-.4,.38])for(const s of[-1,1]){const l=G(g,x,.66,s*.2);legs.push({l,ph:(x>0?0:Math.PI)+(s>0?0:1.2)});
      SP(.13,C,0,0,0,l,[1,1.2,.8]);limb([0,0,0],[x>0?.02:-.08,-.3,0],.11,.065,C,l);limb([x>0?.02:-.08,-.3,0],[0,-.57,0],.065,.05,D,l);CY(.062,.075,.09,H,.012,-.615,0,l);BX(.02,.09,.016,0x6a5a48,.085,-.615,0,l)}
    /* 목과 머리 */
    limb([.46,.82,0],[.76,1.0,0],.22,.15,C);SP(.14,L,.62,.7,0,g,[1.1,1.5,.5]);
    const h=G(g,.84,1.06,0);SP(.2,C,0,0,0,h,[1,1,1.05]);limb([.02,-.02,0],[.27,-.19,0],.165,.115,C,h);SP(.125,L,.3,-.22,0,h,[1,.92,1.12]);
    SP(.1,D,0,.15,0,h,[1,.55,1.2]);
    for(const s of[-1,1]){SP(.03,H,.415,-.2,s*.06,h,[.7,1,1]);
      SP(.055,0xffffff,.13,.04,s*.165,h);SP(.038,0x140c06,.162,.04,s*.187,h);SP(.012,MB(0xffffff),.195,.058,s*.2,h);BX(.11,.022,.03,H,.13,.105,s*.178,h).rotation.z=-.15;
      const e=SP(.11,C,-.07,.04,s*.3,h,[.55,.42,1.25]);e.rotation.x=s*.25;SP(.07,0xe8a890,-.04,.035,s*.31,h,[.4,.35,1.2]).rotation.x=s*.25;
      limb([-.02,.15,s*.12],[-.02,.24,s*.24],.05,.034,0xf0e4c0,h);limb([-.02,.24,s*.24],[.06,.36,s*.25],.034,.008,0xd8c49a,h)}
    BX(.1,.02,.13,0x7a3a2a,.33,-.29,0,h);const ring=TO(.06,.014,0xd8b040,.41,-.27,0,h);ring.rotation.y=Math.PI/2;
    {const t=TO(.19,.022,0xb83a2a,.68,.95,0,g);t.rotation.set(0,Math.PI/2,0);t.rotation.order='ZYX';t.rotation.z=.55;CY(.055,.085,.11,0xe8b830,.8,.74,0,g);SP(.03,H,.8,.675,0,g)}
    /* 꼬리 */
    const tail=G(g,-.66,.88,0);limb([0,0,0],[-.13,-.16,0],.035,.026,C,tail);limb([-.13,-.16,0],[-.14,-.48,0],.026,.018,C,tail);SP(.075,D,-.14,-.55,0,tail,[.75,1.4,.75]);
    return{legs,h,tail}};
  const shrimpM=g=>{for(let i=0;i<6;i++){const a=i/5*Math.PI*1.15-.2;SP(.19-i*.018,i%2?0xf88a6a:0xf87a58,Math.cos(a)*.3,.45+Math.sin(a)*.3,0,g)}eyes(g,.3,.52,.14,.05);for(const s of[-1,1])TO(.3,.012,0xc85038,.34,.62,s*.08,g,Math.PI*.8);CN(.13,.2,0xf87a58,-.33,.28,0,g).rotation.z=2.4};
  const dragonM=g=>{for(let i=0;i<9;i++){const a=i*.8;SP(.15-i*.01,i%2?0x3aa070:0x46b480,Math.sin(a)*.24,.2+i*.085,-Math.cos(a)*.16,g)}const h=G(g,0,1.02,.12);SP(.2,0x46b480,0,0,0,h);BX(.22,.1,.24,0x46b480,0,-.02,.2,h);BX(.18,.04,.18,0xc82a22,0,-.1,.17,h);eyes(h,0,.1,.14,.055);for(const s of[-1,1]){const k=CY(.01,.035,.28,0xf0d890,s*.1,.24,-.05,h);k.rotation.z=-s*.45;TO(.14,.01,0xf0d890,s*.17,-.05,.28,h,Math.PI)}};
  const barnM=g=>{BX(1.1,.62,.7,0xb8864a,0,.31,0,g);BX(.42,.46,.04,0x3a2410,0,.23,.36,g);for(let i=-1;i<=1;i++)BX(.05,.44,.05,0xe8c890,i*.13,.23,.39,g);for(const s of[-1,1]){const r=BX(.72,.09,.9,0xd8a84a,s*.3,.79,0,g);r.rotation.z=-s*.55}};
  const treeM=g=>{CY(.11,.16,.72,0x7a5230,0,.36,0,g);SP(.42,0x4a9a44,0,.94,0,g);SP(.3,0x5aaa50,-.3,.8,.1,g);SP(.3,0x3e8a3c,.3,.82,-.05,g);for(const p of[[-.2,.9,.36],[.24,1.0,.32],[.02,1.2,.28]])SP(.06,0xe8503a,...p,g)};
  const mountM=g=>{CN(.66,1.0,0x8a7a5a,0,.5,0,g,7);CN(.42,.7,0x9a8a68,-.4,.35,.1,g,6);CN(.21,.3,0xffffff,0,.86,0,g,7);for(const p of[[.34,.14,.4],[-.1,.12,.56]])CN(.13,.26,0x3e8a46,...p,g)};
  const lampM=g=>{CY(.34,.4,.09,0x6a4626,0,.05,0,g);CY(.06,.08,.66,0x8a6236,0,.42,0,g);CY(.25,.17,.12,0xc89038,0,.81,0,g);SP(.09,MB(0xffb030),0,.98,0,g,[1,1.7,1]);SP(.05,MB(0xfff2a0),0,.95,.04,g)};
  const ITEM={barn:barnM,tree:treeM,mount:mountM,rat:ratM,frog:frogM,dragon:dragonM,shrimp:shrimpM,lamp:lampM};

  /* 들고 다닐 것 8개 */
  const order=shuffle(PRV.slice());
  const items=order.map((p,i)=>{const [x,z]=SPOTS[i];CY(.72,.76,.1,0xc8a860,x,.05,z);CY(.56,.56,.02,0xd8bc78,x,.11,z);
    const g=G(null,x,.12,z);g.scale.setScalar(1.3);ITEM[p.key](g);const lb=label(p.n,x,2.2,z,null,2.2);return{p,g,lb,home:{x,z},x,z,used:false,fly:0,from:null}});
  const list=shuffle(PRV.slice()).slice(0,5);

  /* ---- 사람 ---- */
  const person=(o,H,col)=>{let p=null;try{p=W3.person(o)}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,col,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);p={g}}
    else{const hb=new THREE.Box3().setFromObject(p.g),h=Math.max(1,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(H/h)}
    scene.add(p.g);return p};
  const me=person({noProp:true,male:ctx.male!==false,age:16,look:ctx.look,outfit:Object.assign({},SS.outfit||{})},2.0,0x2a3a6a);
  const old=person({noProp:true,male:true,age:75,outfit:{top:0xf0e8d0,jacket:0x5a6a9a,bottom:0x6a5a4a}},2.3,0x5a6a9a);
  const OLD={x:-4.6,z:-3.4};old.g.position.set(OLD.x,0,OLD.z);old.g.rotation.y=.5;
  label('이야기 할아버지',OLD.x,2.45,OLD.z,null,1.9);
  const bubble=label('옛날에 호랑이가…',OLD.x+.4,3.2,OLD.z,null,3.2);bubble.visible=false;
  const P={x:0,z:2,yaw:Math.PI,stun:0,safe:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.58,.06,8,28),MB(0x1a8aff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.44,4),MB(0xff4a2a));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.material.depthTest=false;aim.visible=false;scene.add(aim);

  /* ---- 호랑이 ---- */
  const tiger=G(null);tiger.visible=false;const legs=[];
  {const O=0xf29a2a,K=0x241408,W=0xfff2dc;
    SP(.55,O,0,.86,0,tiger,[1.55,.9,.9]);SP(.42,W,.05,.66,0,tiger,[1.5,.6,.85]);
    for(const x of[-.55,-.24,.08,.4]){const s=TO(.5-Math.abs(x)*.22,.045,K,x,.88,0,tiger,Math.PI*1.1);s.rotation.set(0,Math.PI/2,-.15)}
    const h=G(tiger,.95,1.18,0);SP(.46,O,0,0,0,h,[.95,.95,1.05]);SP(.26,W,.3,-.14,0,h,[.9,.8,1.25]);SP(.08,0x8a3a3a,.55,-.05,0,h);BX(.04,.07,.3,K,.5,-.24,0,h);
    for(const s of[-1,1]){SP(.14,O,-.05,.42,s*.3,h);SP(.08,K,.03,.43,s*.3,h);SP(.11,0xffe24a,.36,.1,s*.19,h);SP(.05,K,.46,.1,s*.19,h,[.7,1.4,.6]);const b=BX(.05,.06,.2,K,.38,.26,s*.19,h);b.rotation.x=-s*.45;
      CN(.035,.12,0xffffff,.47,-.3,s*.11,h).rotation.z=Math.PI;for(const k of[-1,1])BX(.02,.015,.34,W,.46,-.14+k*.05,s*.38,h)}
    for(const k of[-1,0,1])BX(.04,.2,.05,K,.42-Math.abs(k)*.04,.34,k*.11,h);
    for(const x of[-.55,.55])for(const s of[-1,1]){const l=G(tiger,x,.7,s*.3);legs.push({l,ph:(x>0?0:Math.PI)+(s>0?0:.6)});CY(.15,.12,.6,O,0,-.3,0,l);SP(.17,W,.06,-.6,0,l,[1.2,.6,1]);TO(.135,.025,K,0,-.3,0,l).rotation.x=Math.PI/2}
    for(let i=0;i<6;i++)SP(.11-i*.006,i%2?K:O,-.9-i*.12-Math.sin(i*.5)*.05,.95+i*i*.028,0,tiger)}
  const T={st:'wait',t:4,x:-13,z:2,life:0};

  /* ---- 속담이 벌어지는 장면 (무대 위, u 는 0→1) ---- */
  const puff=(g,n,col,r)=>Array.from({length:n},()=>{const m=SP(r*rnd(.6,1.4),col,0,0,0,g);m.visible=false;return{m,a:rnd(0,6.3),d:rnd(.4,2),s:rnd(0,1)}});
  const SHOW={
    barn(g){const b=G(g,-.6,0,-.2);barnM(b);b.scale.setScalar(1.5);const c=G(g,.2,0,.95);const cw=cowM(c);c.scale.setScalar(1.25);const word=label('음메~ 잘 있어',0,1.9,.6,g,2);
      return u=>{const x=.2+u*3.6,drop=clamp((x-1.5)/.7,0,1)*.4;
        c.position.x=x;c.position.y=-drop+Math.abs(Math.sin(u*26))*.04;c.visible=u<.8;word.visible=u<.8;word.position.x=x;word.position.y=2.4;
        cw.legs.forEach(l=>l.l.rotation.z=Math.sin(u*26+l.ph)*.45);cw.h.rotation.z=Math.sin(u*26)*.07;cw.tail.rotation.x=Math.sin(u*40)*.5;b.rotation.z=u>.8?Math.sin(u*80)*.05:0}},
    tree(g){const tr=G(g,-.4,0,-.3);treeM(tr);tr.scale.setScalar(2);const mk=G(g,.5,0,.5);monkeyM(mk);mk.scale.setScalar(1.2);const word=label('으악!',.7,2.6,.5,g,1.3);
      return u=>{if(u<.45){mk.position.set(.5,1.5+Math.sin(u*25)*.05,.5);mk.rotation.z=0;word.visible=false}else{const k=Math.min(1,(u-.45)/.25);mk.position.set(.5+k*.8,1.5*(1-k*k),.5);mk.rotation.z=-k*4.7;word.visible=true}}},
    mount(g){const m=G(g,0,0,0);mountM(m);const d=puff(g,40,0xc8a878,.06);
      return u=>{const s=.15+u*u*2.1;m.scale.setScalar(s);d.forEach(p=>{const k=(u*2+p.s)%1;p.m.visible=u<.85;p.m.position.set(Math.cos(p.a)*p.d*(1.4-k),1.8*(1-k),Math.sin(p.a)*p.d*(1.4-k))})}},
    rat(g){const moon=G(g,-1.3,2.3,-.5);SP(.42,MB(0xfff2a0),0,0,0,moon);const r=G(g,.2,0,.2);ratM(r);const word=label('(쫑긋)',.9,2.1,.3,g,1.5);
      return u=>{r.scale.setScalar(1+Math.min(1,u*3)*.9);r.rotation.y=Math.sin(u*12)*.5;word.visible=Math.sin(u*25)>-.3}},
    frog(g){for(let i=0;i<14;i++){const a=i/14*Math.PI*2;BX(.45,.95,.24,i%2?0x9a9a94:0x86867e,Math.sin(a)*.95,.47,Math.cos(a)*.95,g).rotation.y=a}const f=G(g,0,.2,0);frogM(f);const word=label('세상은 동그랗구나!',0,2.7,0,g,2.8);
      return u=>{const k=(u*3)%1;f.position.y=.35+Math.sin(k*Math.PI)*.9;word.visible=u>.25}},
    dragon(g){const w=BX(3.6,.05,1.3,0x5ab8e8,0,.03,0,g);const d=G(g,0,0,0);dragonM(d);const s=puff(g,26,0x9ad8ff,.08);
      return u=>{const k=Math.max(0,(u-.2)/.8);d.scale.setScalar(.9+k*1.4);d.position.y=-1.1*(1-Math.min(1,u*4))+k*k*2.2;d.rotation.y=k*7;w.scale.z=1+Math.sin(u*30)*.08;s.forEach(p=>{const q=(u*2.5+p.s)%1;p.m.visible=u>.15;p.m.position.set(Math.cos(p.a)*p.d*q,Math.sin(q*Math.PI)*1.1,Math.sin(p.a)*p.d*q*.6)})}},
    shrimp(g){const whale=s=>{const w=G(g,s*2,.62,0);SP(.62,0x4a6ab0,0,0,0,w,[1.3,.95,1]);SP(.45,0xd8e4f4,-s*.1,-.22,0,w,[1.4,.65,.95]);for(const z of[-1,1]){SP(.09,0xffffff,-s*.55,.14,z*.44,w);SP(.05,0x101420,-s*.6,.14,z*.5,w)}for(const k of[-1,1])SP(.2,0x3a5a9a,s*.95,.18+k*.16,0,w,[1.2,.35,1]);return w};
      const a=whale(-1),b=whale(1);const sh=G(g,0,0,0);shrimpM(sh);const word=label('아이고 내 등!',0,2.5,0,g,2.2);
      return u=>{const x=.98+Math.abs(Math.cos(u*Math.PI*4))*.75;a.position.x=-x;b.position.x=x;const hit=x<1.12;sh.position.y=hit?.9:.4;sh.scale.set(hit?.65:1,hit?1.35:1,1);word.visible=u>.25}},
    lamp(g){const l=G(g,0,0,0);lampM(l);l.scale.setScalar(1.8);const dk=new THREE.Mesh(new THREE.CircleGeometry(1.1,32),MB(0x0a0814,{transparent:true,opacity:.75,depthWrite:false}));dk.rotation.x=-Math.PI/2;dk.position.y=.03;g.add(dk);
      const halo=SP(1.1,MB(0xffd860,{transparent:true,opacity:.25,depthWrite:false}),0,1.75,0,g);const key=G(g,.55,.09,.55);TO(.13,.035,0xe8c040,0,0,0,key).rotation.x=Math.PI/2;BX(.3,.04,.05,0xe8c040,.27,0,0,key);const word=label('열쇠 어디 갔지?',0,2.8,0,g,2.4);
      return u=>{halo.scale.setScalar(1+Math.sin(u*20)*.08);dk.scale.setScalar(Math.min(1,u*2.5));word.visible=u>.2}}};

  /* ---- 화면 글자 ---- */
  const el=(cls)=>{const d=document.createElement('div');d.className=cls;wrap.appendChild(d);return d};
  const hud=el('hud'),prvEl=el('prv'),legend=el('legend'),msg=el('msg');
  legend.textContent='W A S D 걷기 · K 들기 / 무대에 올리기 / 내려놓기 · 호랑이가 오면 달아나기';
  let msgT=0;const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  let qi=0,carry=null,fails=0,hint=false,state='ready',u=0,anim=null,t=0,raf=0,last=performance.now(),done=false,result=null;
  function draw(){const q=list[Math.min(qi,list.length-1)];
    hud.innerHTML=`<span>📖 속담 ${Math.min(qi+1,list.length)} / ${list.length}</span><span>💥 실수 ${fails}</span>`;
    prvEl.innerHTML=state==='show'||state==='over'?`<b>${q.full}</b><small>${q.mean}</small>`:`${q.q[0]}<b>(　　)</b>${q.q[1]}<small>${hint?'뜻: '+q.mean:'빈칸에 들어갈 것을 무대로 데려오자'}</small>`}
  const sendHome=it=>{it.fly=.001;it.from={x:it.g.position.x,y:it.g.position.y,z:it.g.position.z};it.x=it.home.x;it.z=it.home.z};
  const onStage=()=>Math.hypot(P.x-STAGE.x,P.z-STAGE.z)<STAGE.r+.9;
  const near=()=>{if(carry)return onStage()?{kind:'stage'}:null;
    let best=null,bd=1.4;items.forEach(it=>{if(it.used||it.fly)return;const d=Math.hypot(P.x-it.x,P.z-it.z);if(d<bd){bd=d;best={kind:'item',o:it}}});return best};
  function act(){
    if(state!=='play'||P.stun>0)return;const n=near();
    if(!carry){if(n)carry=n.o;return}
    const it=carry;carry=null;
    if(!n){it.x=clamp(P.x+Math.sin(P.yaw),-ROOM.x,ROOM.x);it.z=clamp(P.z+Math.cos(P.yaw),-.2,ROOM.z1);return}
    const q=list[qi];
    if(it.p.key!==q.key){fails++;hint=true;sendHome(it);say(`❌ "${q.q[0]}${it.p.n}${q.q[1]}"? 그런 속담은 없어`,2.4);draw();return}
    it.used=true;it.g.visible=it.lb.visible=false;state='show';u=0;if(T.st==='chase'||T.st==='leave'){T.st='wait';T.t=4}tiger.visible=bubble.visible=false;
    const g=G(null,STAGE.x,.4,STAGE.z);anim={g,f:SHOW[q.key](g)};anim.f(0);say('⭕ 속담이 진짜가 된다!',1.4);draw()}
  function finish(){
    state='over';tiger.visible=bubble.visible=false;draw();
    const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🐯 국어 시간 끝!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번.`:'실수 없이 완벽했다.'}<br>${list.map(q=>q.full).join('<br>')}</p>`,'계속하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.3?66:48;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  /* 할아버지와 장승은 지나갈 수 없다 */
  const blocked=(x,z)=>[[OLD.x,OLD.z,.6],[-3.4,-4.5,.5],[3.4,-4.5,.5]].some(([a,b,r])=>Math.hypot(x-a,z-b)<r);
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;const nx=clamp(P.x+ix*5.4*dt,-ROOM.x,ROOM.x),nz=clamp(P.z+iz*5.4*dt,ROOM.z0,ROOM.z1);if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.yaw=Math.atan2(ix,iz)}
    }
    const py=Math.hypot(P.x-STAGE.x,P.z-STAGE.z)<STAGE.r?.4:0;
    me.g.position.set(P.x,py,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.25:0;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,moving?'walk':'idle',t)}catch(e){}
    if(W3.pose&&old.g.children.length)try{W3.pose(old,'idle',t)}catch(e){}
    ring.position.set(P.x,py+.05,P.z);
    items.forEach(it=>{if(it.used)return;
      if(it===carry){it.x=P.x;it.z=P.z;it.g.position.set(P.x,py+2.15,P.z);it.lb.position.set(P.x,py+4.2,P.z)}
      else if(it.fly){it.fly=Math.min(1,it.fly+dt*1.8);const k=it.fly,f=it.from;it.g.position.set(f.x+(it.x-f.x)*k,f.y+(.12-f.y)*k+Math.sin(k*Math.PI)*2.4,f.z+(it.z-f.z)*k);it.lb.position.set(it.x,2.2,it.z);if(k>=1)it.fly=0}
      else{it.g.position.set(it.x,.12,it.z);it.lb.position.set(it.x,2.2,it.z)}});
    const n=state==='play'?near():null;aim.visible=!!n;
    if(n){const s=n.kind==='stage';aim.position.set(s?STAGE.x:n.o.x,(s?2.4:2.45)+Math.sin(t*7)*.12,s?STAGE.z:n.o.z)}
    /* 호랑이: 할아버지가 말을 꺼냄 → 나타나 쫓아옴 → 돌아감 */
    if(state==='play'){
      if(T.st==='wait'){T.t-=dt;if(T.t<=0){T.st='talk';T.t=1.8;bubble.visible=true}}
      else if(T.st==='talk'){bubble.visible=true;T.t-=dt;if(T.t<=0){T.st='chase';T.life=5.5;T.x=P.x>0?-12:12;T.z=clamp(P.z,0,5);tiger.visible=true;say('🐯 호랑이도 제 말 하면 온다!',1.6)}}
      else{bubble.visible=false;const leave=T.st==='leave';
        const tx=leave?(T.x<0?-14:14):P.x,tz=leave?T.z:P.z,dx=tx-T.x,dz=tz-T.z,d=Math.hypot(dx,dz)||1;
        const sp=leave?7:Math.abs(T.x)>ROOM.x?7:3.4+qi*.15;T.x+=dx/d*sp*dt;T.z+=dz/d*sp*dt;
        tiger.position.set(T.x,Math.abs(Math.sin(t*11))*.14,T.z);tiger.rotation.y=Math.atan2(-dz,dx);legs.forEach(l=>l.l.rotation.z=Math.sin(t*11+l.ph)*.65);
        if(!leave){T.life-=dt;if(T.life<=0)T.st='leave';
          if(P.safe<=0&&d<1.15){fails++;P.stun=1.1;P.safe=2.5;T.st='leave';if(carry){sendHome(carry);carry=null}say('🐯 어흥! 잡혔다',1.8);draw()}}
        else if(Math.abs(T.x)>13){T.st='wait';T.t=rnd(5,8);tiger.visible=false}}
    }
    if(state==='show'){u=Math.min(1,u+dt/3.8);anim.f(u);
      if(u>=1){scene.remove(anim.g);anim=null;qi++;hint=false;if(qi>=list.length){qi=list.length-1;finish();qi=list.length}else{state='play';draw()}}}
    const cx=P.x*.16;cam.position.set(cx,13.2,12.6);cam.lookAt(cx,0,-.4);
  }
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[속담 마을]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();
  overlay(`<h2>🐯 속담이 진짜가 되는 마을</h2><p>국어 시간에 깜빡 졸았더니, 속담이 그대로 벌어지는 마을이다!<br>빈칸에 들어갈 것을 골라 속담 무대로 데려오면 돌아갈 수 있다.</p><p>W A S D 걷기 · K 들기 / 올리기 / 내려놓기<br>할아버지가 호랑이 얘기를 꺼내면 조심해라!</p>`,'시작하기',()=>{state='play';draw()});
  window.__prvDbg={P,T,tiger,keys,act,step,STAGE,SHOW,get state(){return state},get fails(){return fails},get carry(){return carry},get items(){return items},get q(){return list[Math.min(qi,4)]},get qi(){return qi},list};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c1_proverb={title:'속담이 진짜가 되는 마을',run};
})();
