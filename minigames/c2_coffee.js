/* ===== ☕ 첫 출근 커피 심부름 (취업 공통 미니게임) =====
 * 3D 게임. 팀원 다섯 명의 주문대로 음료를 만들어 쟁반에 쌓고 자리마다 가져다준다.
 * W A S D : 걷기 / K : 컵 꺼내기 · 내리기 · 우유 · 버리기 · 건네기
 * 쟁반의 컵이 많을수록, 오래 걷고 확 꺾을수록 출렁인다. 멈추면 가라앉는다.
 * 방해: 돌아다니는 부장님 · 청소 로봇 · 굴러오는 의자. 시간 제한 없음.
 * 실수 = 쏟음 · 잘못 건넴. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgCof{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgCof canvas{display:block;height:100%}
#mgCof .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgCof .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #c8a060;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgCof .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgCof .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgCof .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgCof .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgCof .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgCof .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgCof .msg.on{opacity:1}
#mgCof .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgCof .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgCof .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgCof .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgCof .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

const MENU={'아메리카노':['hot','coffee',0],'아이스 아메리카노':['ice','coffee',0],'라떼':['hot','coffee',1],'아이스 라떼':['ice','coffee',1],'녹차':['hot','tea',0],'녹차 라떼':['hot','tea',1],'아이스 녹차':['ice','tea',0]};
const HOW=n=>{const [t,b,m]=MENU[n];return [t==='hot'?'따뜻한 컵':'얼음 컵',b==='coffee'?'커피':'녹차'].concat(m?['우유']:[]).join(' → ')};
const nameOf=c=>{for(const n in MENU){const [t,b,m]=MENU[n];if(c.t===t&&c.base===b&&!!m===c.milk)return n}
  if(!c.base)return c.t==='hot'?'빈 컵':'얼음 컵';return (c.t==='ice'?'아이스 ':'')+(c.base==='coffee'?'커피':'녹차')+(c.milk?' 라떼':'')};
const STATIONS=[['hot','따뜻한 컵',-7.2],['ice','얼음 컵',-4.4],['coffee','커피 머신',-1.5],['tea','녹차',1.4],['milk','우유',4.2],['sink','싱크대(버리기)',7.1]];
const SZ=-4.5;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCofCss')){const s=document.createElement('style');s.id='mgCofCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgCof';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2a38);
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

  /* ---- 사무실 ---- */
  BX(19,.2,12,0xc4ccd4,0,-.1,.3);for(let x=-9;x<9.5;x+=1.5)BX(.03,.012,12,0xacb4bc,x,.006,.3);
  BX(19,4.6,.3,0xe8e4da,0,2.2,-5.85);BX(.3,4.6,12,0xd8d4ca,-9.6,2.2,.3);BX(.3,4.6,12,0xd8d4ca,9.6,2.2,.3);
  for(const x of[-6,0,6]){BX(2.6,1.3,.06,MB(0xbfe4f4),x,3.4,-5.68);BX(.08,1.3,.07,0xf8f8f8,x,3.4,-5.66)}
  /* 탕비대 */
  BX(17.4,.95,1,0x8a6a4a,0,.47,SZ-.4);BX(17.6,.1,1.1,0xe8e0d0,0,1.0,SZ-.4);
  {const z=SZ-.45;
    for(let i=0;i<3;i++){CY(.17,.15,.34,0xd8483a,-7.6+i*.42,1.22,z);CY(.19,.14,.46,new THREE.MeshLambertMaterial({color:0xbfe4f4,transparent:true,opacity:.7}),-4.8+i*.42,1.28,z)}
    BX(1.3,1.15,.7,0x2a2a32,-1.5,1.62,z);BX(1.1,.3,.05,0xc8ccd4,-1.5,2.0,z+.37);SP(.06,MB(0x4aff8a),-1.1,2.0,z+.4);CY(.05,.05,.2,0xc8ccd4,-1.5,1.55,z+.42);CY(.14,.12,.24,0xf4f4f4,-1.5,1.17,z+.42);
    CY(.3,.34,.62,0xc8d0d8,1.1,1.36,z);CY(.06,.06,.1,0x2a2a30,1.1,1.72,z);BX(.55,.34,.4,0x3a8a4a,1.8,1.22,z);
    for(const s of[0,.45]){BX(.34,.62,.34,0xf8f8f4,4+s,1.36,z);BX(.34,.14,.34,0x3a78c8,4+s,1.4,z+.01);CY(0,.24,.2,0xf8f8f4,4+s,1.76,z)}
    BX(1.3,.06,.8,0x9aa4ae,7.1,1.07,z);CY(.05,.05,.5,0xc8d0d8,7.1,1.32,z-.3);BX(.08,.08,.36,0xc8d0d8,7.1,1.55,z-.15)}
  const stTags=STATIONS.map(([k,n,x])=>label(n,x,2.65,SZ-.3,null,2.2));

  /* 카펫 · 게시판 · 달력 · 시계 · 화분 · 책장 · 복합기 */
  {
  const deco=(w,h,px,draw,x,y,z,ry,rx)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.position.set(x,y,z);if(rx){m.rotation.x=-Math.PI/2;m.rotation.z=ry||0}else m.rotation.y=ry||0;m.receiveShadow=true;scene.add(m);return m};
    const F="'Noto Sans KR','Malgun Gothic',sans-serif";
    const carpet=(g,w,h)=>{g.fillStyle='#8a9ab4';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){g.fillStyle=(x/16+y/16)%2?'#92a2bc':'#8494ae';g.fillRect(x,y,16,16)}g.strokeStyle='#5a6a88';g.lineWidth=12;g.strokeRect(6,6,w-12,h-12)};
    deco(17,2.9,768,carpet,0,.014,.75,0,1);
    /* 탕비대 앞은 나무 마루, 앞쪽 구석에는 휴게 러그와 커피 표시 */
    const wood=(g,w,h)=>{g.fillStyle='#c89a6a';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=18){g.fillStyle=(y/18)%2?'#bc8e5e':'#d0a474';g.fillRect(0,y,w,16);g.fillStyle='#a87c50';for(let x=((y/18)%3)*60;x<w;x+=180)g.fillRect(x,y,3,16)}};
    deco(18,1.5,1024,wood,0,.012,SZ+.75,0,1);
    const mat=(g,w,h)=>{g.fillStyle='#b8705a';g.beginPath();g.arc(w/2,h/2,w/2-4,0,7);g.fill();g.strokeStyle='#f4e4cc';g.lineWidth=10;g.beginPath();g.arc(w/2,h/2,w/2-22,0,7);g.stroke();g.fillStyle='#f4e4cc';g.fillRect(86,116,70,66);g.lineWidth=12;g.beginPath();g.arc(164,142,18,-1.5,1.5);g.stroke();g.lineWidth=7;for(const x of[102,124,146]){g.beginPath();g.moveTo(x,104);g.bezierCurveTo(x-14,90,x+14,80,x,64);g.stroke()}};
    for(const x of[-6.4,6.4])deco(3,3,256,mat,x,.016,4.3,0,1);
    const board=(g,w,h)=>{g.fillStyle='#b88a58';g.fillRect(0,0,w,h);g.fillStyle='#d8ac74';g.fillRect(10,10,w-20,h-20);[['#fff',20,26,'월간 목표'],['#ffe880',190,34,'회식 금요일'],['#b8ecc8',30,140,'점심 당번'],['#ffb8d0',200,150,'칼퇴 하자']].forEach(([c,x,y,t])=>{g.fillStyle=c;g.fillRect(x,y,150,86);g.fillStyle='#3a2a20';g.font='900 22px '+F;g.fillText(t,x+14,y+34);g.fillRect(x+16,y+50,110,4);g.fillRect(x+16,y+64,80,4);g.fillStyle='#e8403a';g.beginPath();g.arc(x+75,y+6,7,0,7);g.fill()})};
    const cal=(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d8483a';g.fillRect(0,0,w,52);g.fillStyle='#fff';g.font='900 32px '+F;g.textAlign='center';g.fillText('3 월',w/2,38);g.fillStyle='#3a3a44';g.font='700 18px '+F;for(let i=0;i<31;i++)g.fillText(i+1,26+(i%7)*34,84+Math.floor(i/7)*34);g.strokeStyle='#e8403a';g.lineWidth=4;g.beginPath();g.arc(26+1*34,78+1*34,15,0,7);g.stroke()};
    deco(3.4,2.4,384,board,-9.43,2.5,-1.4,Math.PI/2);deco(1.8,1.9,256,cal,9.43,2.6,-1.8,-Math.PI/2);
    const clock=(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(w/2,h/2,w/2-6,0,7);g.fill();g.strokeStyle='#2a3a4a';g.lineWidth=9;g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(w/2,26);g.lineTo(w/2,h/2);g.lineTo(w/2-26,h/2);g.stroke()};
    deco(.9,.9,128,clock,3,3.65,-5.68);deco(.9,.9,128,clock,-3,3.65,-5.68);
    for(const [x,z] of[[-8.9,-4.9],[8.9,-4.9],[-8.9,4.6],[8.9,4.6]]){CY(.36,.28,.55,0xc8784a,x,.28,z);SP(.44,0x4a9a50,x,.95,z,null,[1,1.1,1]);SP(.3,0x5aaa58,x+.18,1.35,z+.05);SP(.24,0x3a8a46,x-.2,1.2,z+.1)}
    for(const s of[-1,1]){BX(.55,1.8,2.2,0xb89470,s*9.15,.9,2.1);for(const y of[.25,.85,1.45])for(let i=0;i<7;i++)BX(.4,.42-(i%3)*.05,.2,[0x3a6ab0,0xc85a4a,0x4a8a5a,0xe8b040][(i+(s>0?1:0))%4],s*8.98,y+.22,1.25+i*.27)}
    BX(1.4,.95,.9,0xd8dce2,-8.6,.48,-3.2);BX(1.2,.16,.75,0x3a3e48,-8.6,1.04,-3.2);BX(.7,.04,.5,0xfaf8f0,-8.6,1.15,-3.2);
    for(let x=-7.5;x<=7.6;x+=2.5)BX(1.6,.1,.1,MB(0xfffbe8),x,4.42,-5.66)}

  /* ---- 팀원 ---- */
  const DZ=.3;   // 의자 자리
  const PEOPLE=[['김 대리',1,0x6a9ad8,0x2a2a38],['이 주임',0,0xe89ab0,0x3a3a48],['박 사원',1,0x7ab88a,0x4a4a5a],['최 과장',0,0xb89ad8,0x2a2a34]];
  const orders=shuffle(Object.keys(MENU)).slice(0,5);
  const mates=PEOPLE.map(([nm,m,top,bot],i)=>{const x=-6.3+i*4.2;
    /* 의자: 사람은 +z(앞)를 보고 앉으므로 등받이는 뒤(-z) */
    BX(.85,.12,.7,0x3a4050,x,.7,DZ-.05);BX(.85,.6,.12,0x3a4050,x,1.1,DZ-.42);CY(.07,.07,.6,0x6a6a72,x,.34,DZ);CY(.36,.36,.06,0x6a6a72,x,.04,DZ);
    /* 책상: 다리 앞쪽. 사람이 가려지지 않게 낮게, 모니터는 옆으로 */
    BX(2.2,.08,.7,0xe0c8a0,x,.8,DZ+1.0);for(const s of[-1,1])BX(.1,.77,.6,0x8a8a92,x+s*1.0,.39,DZ+1.0);
    BX(.55,.34,.05,0x22222a,x-.75,1.1,DZ+1.1);BX(.08,.1,.05,0x22222a,x-.75,.89,DZ+1.1);BX(.5,.04,.22,0x55555e,x-.1,.86,DZ+.85);
    const p=person({male:!!m,age:30+i*4,outfit:{top,jacket:null,tie:null,bottom:bot,skirt:false}},2.0);p.g.position.set(x,.2,DZ);
    return{nm,p,x,z:DZ,order:orders[i],done:false,cupAt:[x+.6,.85,DZ+.95],tag:label(nm,x,2.75,DZ,null,2.6)}});
  const boss={nm:'부장님',order:orders[4],done:false,x:5,z:3.6,dx:-1,dz:0,t:2,stop:0,cupAt:null};
  boss.p=person({male:true,age:52,outfit:{top:0xf2f2f2,jacket:0x5a4a3a,tie:0x8a2a2a,bottom:0x3a322a,skirt:false}},2.15);boss.tag=label('부장님',0,2.75,0,null,2.6);
  const all=mates.concat([boss]);
  const tagSet=a=>a.tag.set(a.done?`${a.nm} ✔`:`${a.nm}: ${a.order}`,a.done?'#3a9a6a':'rgba(255,250,236,.96)',a.done?'#fff':'#2a1a24');
  all.forEach(tagSet);

  /* ---- 방해물 ---- */
  const robot=G(null,-8,0,-2);CY(.55,.6,.28,0xe8e8ee,0,.18,0,robot);CY(.35,.35,.1,0x3a3a44,0,.36,0,robot);const rl=SP(.09,MB(0x4ac8ff),.3,.44,0,robot);
  const R={x:-8,z:-2,dir:1};
  const chair=G(null,-20,0,3);BX(.75,.12,.7,0xc84a4a,0,.55,0,chair);BX(.12,.85,.7,0xc84a4a,-.4,1.0,0,chair);CY(.07,.07,.45,0x6a6a72,0,.3,0,chair);for(const a of[0,1.26,2.51,3.77,5.03]){BX(.45,.06,.08,0x4a4a52,Math.cos(a)*.2,.1,Math.sin(a)*.2,chair).rotation.y=-a;SP(.08,0x18181c,Math.cos(a)*.42,.08,Math.sin(a)*.42,chair)}
  const chairWarn=label('❗ 의자 조심',0,1.2,3,null,2,'#e84a3a','#fff');chairWarn.visible=false;
  const C={st:'wait',t:6,x:-20,z:3,dir:1};

  /* ---- 나 · 쟁반 ---- */
  const me=person({male,age:24,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:{top:0xf2f2f2,jacket:null,tie:male?0x1c3a7a:null,ribbon:male?null:0x1c3a7a,bottom:0x2a2e3a,shoe:0x141418,skirt:false,hood:null,cap:null,hat:0,bag:null,costume:null}});
  const P={x:0,z:3.4,yaw:Math.PI,stun:0,safe:0,w:0,dir:null};
  const tray=G(null,0,0,0);BX(1.15,.06,.6,0x8a5a3a,0,0,0,tray);
  const cups=[];const puddles=[];
  const cupMesh=(c,par,x,y,z)=>{const g=G(par,x,y,z);const liquid=!c.base?null:c.base==='coffee'?(c.milk?0xc89a6a:0x4a2a1a):(c.milk?0xb8d890:0x7aa83a);
    if(c.t==='hot'){CY(.15,.13,.34,0xf8f4ec,0,.17,0,g);const h=put(new THREE.Mesh(new THREE.TorusGeometry(.09,.028,6,14),M(0xf8f4ec)),.17,.18,0,g);if(liquid!=null)CY(.125,.125,.02,liquid,0,.35,0,g)}
    else{if(liquid!=null)CY(.13,.11,.34,liquid,0,.2,0,g);CY(.165,.13,.46,new THREE.MeshLambertMaterial({color:0xbfe4f4,transparent:true,opacity:.45,depthWrite:false}),0,.23,0,g);for(const [a,b] of[[-.05,.04],[.06,-.03],[0,-.07]])BX(.08,.08,.08,0xeaf8ff,a,.42,b,g);CY(.014,.014,.5,0xe84a4a,.06,.42,0,g).rotation.z=-.25}
    return g};
  const trayDraw=()=>{while(tray.children.length>1)tray.remove(tray.children[1]);cups.forEach((c,i)=>cupMesh(c,tray,(i-(cups.length-1)/2)*.37,.03,0))};
  const meter=new THREE.Sprite(new THREE.SpriteMaterial({depthTest:false}));const mcv=document.createElement('canvas');mcv.width=128;mcv.height=20;const mtx=new THREE.CanvasTexture(mcv);meter.material.map=mtx;meter.scale.set(1.4,.22,1);meter.renderOrder=7;scene.add(meter);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=8;aim.visible=false;scene.add(aim);

  /* ---- 화면 글자 ---- */
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const listEl=document.createElement('div'),trayEl=document.createElement('div');listEl.className=trayEl.className='card';side.append(listEl,trayEl);
  legend.textContent='W A S D 걷기 · K 컵 / 내리기 / 우유 / 버리기 / 건네기';
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0,changed=false;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const draw=()=>{hud.innerHTML=`<span>☕ 첫 출근 커피 심부름</span><span>💥 실수 ${fails}</span>`;
    listEl.innerHTML='<b>📝 주문 메모</b>'+all.map(a=>`<div class="${a.done?'ok':''}">${a.nm} — ${a.order}${a.done?'':`<br><small>${HOW(a.order)}</small>`}</div>`).join('');
    trayEl.innerHTML=`<b>🫖 쟁반 (${cups.length}/3)</b>`+(cups.length?cups.map((c,i)=>`${i+1}. ${nameOf(c)}`).join('<br>'):'비어 있음')+(cups.length>1?'<br><small>많이 들수록 잘 출렁인다</small>':'')};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 행동 ---- */
  const topWhere=f=>{for(let i=cups.length-1;i>=0;i--)if(f(cups[i]))return cups[i];return null};
  const near=()=>{
    let best=null,bd=9;
    all.forEach(a=>{if(a.done)return;const d=a===boss?Math.hypot(P.x-a.x,P.z-a.z):Math.hypot(P.x-a.x,(P.z-(DZ+1.95))*1.1);const lim=a===boss?1.6:1.35;if(d<lim&&d<bd){bd=d;best={kind:'give',a,x:a.x,z:a.z,y:3.3}}});
    STATIONS.forEach(([k,n,x])=>{const d=Math.hypot(P.x-x,P.z-(SZ+.8));if(d<1.45&&d<bd){bd=d;best={kind:k,x,z:SZ-.3,y:3.2}}});
    return best};
  function act(){
    if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='hot'||n.kind==='ice'){if(cups.length>=3){say('쟁반이 꽉 찼다',1.1);return}cups.push({t:n.kind,base:null,milk:false});say(n.kind==='hot'?'따뜻한 컵':'얼음 컵',.9)}
    else if(n.kind==='coffee'||n.kind==='tea'){const c=topWhere(c=>!c.base);if(!c){say('빈 컵이 있어야 해',1.1);return}c.base=n.kind;say((n.kind==='coffee'?'지이잉— ':'쪼르륵— ')+nameOf(c),1.1)}
    else if(n.kind==='milk'){const c=topWhere(c=>c.base&&!c.milk);if(!c){say('커피나 녹차를 먼저 담자',1.1);return}c.milk=true;say('우유를 넣어 '+nameOf(c),1.1)}
    else if(n.kind==='sink'){const c=cups.pop();if(!c){say('버릴 컵이 없다',1);return}say(nameOf(c)+' 을(를) 버렸다',1)}
    else if(n.kind==='give'){const a=n.a,i=cups.findIndex(c=>nameOf(c)===a.order);
      if(i<0){if(!cups.some(c=>c.base)){say(`"${a.order} 부탁해요."`,1.4);return}fails++;say(`"어… 저는 ${a.order}인데요."`,2)}
      else{const c=cups.splice(i,1)[0];a.done=true;tagSet(a);
        if(a===boss){a.held=cupMesh(c,boss.p.g,.42,.95,.3)}else cupMesh(c,scene,a.cupAt[0],a.cupAt[1],a.cupAt[2]);
        say(`${a.nm}: "${pick(['고마워요!','센스 있네!','딱 이거였어!'])}"`,1.6);
        /* 부장님의 변심 */
        if(!changed&&!boss.done&&all.filter(x=>x.done).length>=2){changed=true;const [tp,b,m]=MENU[boss.order];const nw=Object.keys(MENU).find(k=>{const v=MENU[k];return v[0]!==tp&&v[1]===b&&v[2]===m})||Object.keys(MENU).find(k=>MENU[k][0]!==tp);
          boss.order=nw;tagSet(boss);setTimeout(()=>{if(!done)say(`부장님: "아, 마음 바뀌었어. ${nw}로!"`,3)},1500)}
        if(all.every(x=>x.done))finish()}}
    trayDraw();draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>☕ 심부름 완료!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 방울도 안 흘렸다. '}${g==='S'?'"이번 신입, 물건이네!" 첫날부터 소문이 났다.':g==='A'?'"고마워요. 앞으로 잘해 봐요."':g==='B'?'걸레질까지 하고 겨우 자리에 앉았다.':'사무실 바닥에서 커피 향이 진동한다…'}</p>`,'내 자리로',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;cam.fov=clamp(2*Math.atan(.53/cam.aspect)*180/Math.PI,40,78);cam.updateProjectionMatrix()}
  addEventListener('resize',rs);

  /* 걸을 수 있는 곳: 책상·의자는 지나갈 수 없다 */
  const blocked=(x,z)=>mates.some(a=>Math.abs(x-a.x)<1.4&&z>DZ-.75&&z<DZ+1.65);
  function bump(msgText,fromX,fromZ){P.safe=1.6;P.stun=.35;const d=Math.hypot(P.x-fromX,P.z-fromZ)||1,nx=clamp(P.x+(P.x-fromX)/d*.6,-8.9,8.9),nz=clamp(P.z+(P.z-fromZ)/d*.6,SZ+.6,5.2);if(!blocked(nx,nz)){P.x=nx;P.z=nz}
    say(msgText,1.4);if(cups.length)P.w+=.6+cups.length*.15}
  function spill(){const c=cups.pop();if(!c){P.w=0;return}fails++;P.w=.15;say(`🫗 앗! ${nameOf(c)} 쏟았다`,2);
    const col=!c.base?0x9ad8f0:c.base==='coffee'?0x6a3a1a:0x8ab84a;const m=CY(.5,.5,.02,M(col),P.x+rnd(-.3,.3),.02+puddles.length*.002,P.z+rnd(-.3,.3));m.scale.z=.7;puddles.push(m);trayDraw();draw()}

  function world(dt){
    /* 부장님 */
    boss.t-=dt;if(boss.stop>0)boss.stop-=dt;
    else{const nx=boss.x+boss.dx*1.7*dt,nz=boss.z+boss.dz*1.7*dt;
      if(boss.t<=0||nx<-8.4||nx>8.4||nz<2.6||nz>4.9){const a=rnd(0,6.3);boss.dx=Math.cos(a);boss.dz=Math.sin(a)*.5;boss.t=rnd(1.5,3.5);if(Math.random()<.35)boss.stop=rnd(.8,1.6);
        if(nx<-8.4)boss.dx=1;if(nx>8.4)boss.dx=-1;if(nz<2.6)boss.dz=.6;if(nz>4.9)boss.dz=-.6}
      else{boss.x=nx;boss.z=nz}}
    const bm=boss.stop<=0;boss.p.g.position.set(boss.x,0,boss.z);boss.p.g.rotation.y=bm?Math.atan2(boss.dx,boss.dz):Math.atan2(P.x-boss.x,P.z-boss.z);pose(boss.p,bm?'walk':'idle',t);boss.tag.position.set(boss.x,2.75,boss.z);
    if(P.safe<=0&&Math.hypot(P.x-boss.x,P.z-boss.z)<.8)bump('부장님: "어이쿠, 앞 좀 보게!"',boss.x,boss.z);
    /* 청소 로봇 */
    R.x+=R.dir*2.6*dt;if(R.x>8.4){R.x=8.4;R.dir=-1}if(R.x<-8.4){R.x=-8.4;R.dir=1}robot.position.set(R.x,0,R.z);robot.rotation.y+=dt*3;rl.material.color.set(Math.sin(t*8)>0?0x4ac8ff:0x1a4a6a);
    if(P.safe<=0&&Math.hypot(P.x-R.x,P.z-R.z)<.85)bump('🤖 "삐빅! 청소 중입니다"',R.x,R.z);
    /* 굴러오는 의자 */
    C.t-=dt;
    if(C.st==='wait'){if(C.t<=0){C.st='warn';C.t=1.2;C.dir=P.x<0?-1:1;C.dir*=-1;C.z=clamp(P.z>1.95?P.z:3.4,2.4,5);C.x=-C.dir*9}}
    else if(C.st==='warn'){chairWarn.position.set(-C.dir*7.6,1.5,C.z);if(C.t<=0)C.st='roll'}
    else{C.x+=C.dir*7.5*dt;if(P.safe<=0&&Math.hypot(P.x-C.x,P.z-C.z)<.85)bump('🪑 쾅! 의자가 굴러왔다',C.x,C.z);if(Math.abs(C.x)>10){C.st='wait';C.t=rnd(4,7)}}
    chairWarn.visible=C.st==='warn'&&Math.sin(t*14)>-.3;chair.visible=C.st!=='wait';chair.position.set(C.st==='warn'?-C.dir*8.8:C.x,0,C.z);chair.rotation.y=C.st==='roll'?t*8:0}

  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    let moving=false;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;const nx=clamp(P.x+ix*4.6*dt,-8.9,8.9),nz=clamp(P.z+iz*4.6*dt,SZ+.6,5.2);
        if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.yaw=Math.atan2(ix,iz);
        const a=Math.atan2(ix,iz);if(P.dir!=null){const d=Math.abs(Math.atan2(Math.sin(a-P.dir),Math.cos(a-P.dir)));if(d>1.2)P.w+=.07*cups.length}P.dir=a}
      else P.dir=null}
    if(cups.length){if(moving)P.w+=dt*.12*cups.length;else if(P.stun<=0)P.w=Math.max(0,P.w-dt*.9);if(P.w>=1)spill()}else P.w=0;
    if(state==='play')world(dt);
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*24)*.15:0;
    pose(me,moving?'walk':'idle',t);
    if(cups.length&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    const sh=P.w*P.w*.22;tray.visible=cups.length>0;tray.position.set(P.x+Math.sin(P.yaw)*.62,1.02,P.z+Math.cos(P.yaw)*.62);tray.rotation.set(Math.sin(t*11)*sh*.6,P.yaw,Math.sin(t*14)*sh);
    meter.visible=cups.length>0;if(meter.visible){const g=mcv.getContext('2d');g.fillStyle='#201828';g.fillRect(0,0,128,20);g.fillStyle=P.w<.45?'#4ac87a':P.w<.75?'#ffd447':'#ff5a4a';g.fillRect(3,3,122*Math.min(1,P.w),14);mtx.needsUpdate=true;meter.position.set(P.x,2.55,P.z)}
    mates.forEach((a,i)=>{pose(a.p,'sit',t+i);if(a.p.legs)a.p.legs.forEach(l=>{l.rotation.x=-1.45;if(l.userData.knee)l.userData.knee.rotation.x=1.4})});
    ring.position.set(P.x,.06,P.z);
    const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    cam.position.set(P.x*.12,13,12);cam.lookAt(P.x*.12,0,-.5)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[커피 심부름]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();trayDraw();rs();
  overlay(`<h2>☕ 첫 출근 커피 심부름</h2><p>첫 출근 날, 팀원 다섯 명의 음료를 맡았다! 탕비대에서 주문대로 만들어 자리까지 가져다주자.<br>컵은 한 번에 세 잔까지. 많이 들수록 잘 출렁이고, 멈추면 가라앉는다.</p><p>W A S D 걷기 · K 컵 / 내리기 / 우유 / 버리기 / 건네기<br>돌아다니는 부장님 · 청소 로봇 · 굴러오는 의자 조심!</p>`,'시작하기',()=>{state='play';say('"첫날이니까 잘해야지!"',1.8)});
  window.__cofDbg={P,keys,act,step,cups,all,mates,boss,R,C,MENU,STATIONS,SZ,DZ,trayDraw,draw,get state(){return state},get fails(){return fails}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c2_coffee={title:'첫 출근 커피 심부름',run};
})();
