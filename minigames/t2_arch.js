/* ===== 🏺 고고학자 게임 — 피라미드 탈출 (직업별 미니게임 · 고고학자 3→4단계) =====
 * 3D 게임. 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 달린다.
 * 피라미드 깊은 곳의 보석 방까지 들어가 보석을 집으면, 석관 속 미라들이 깨어나 쫓아온다.
 * 보석을 든 채로 입구까지 그대로 도망치면 성공!
 * 조작: W A S D 이동 · 스페이스 점프 (폰: 왼쪽 조이스틱 + 오른쪽 점프 버튼)
 *   낮은 돌무더기·구덩이는 점프로 넘고, 미라에게 닿으면 목숨이 하나 깎인다(3개).
 * 시간 제한은 없다. 점수: 탈출 1000 + 남은 목숨 ×250 + 빨리 탈출한 보너스(최대 300). 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const T=2.6,WH=2.5;
/* # 벽 · . 바닥 · S 입구 · G 보석 · C 석관 · h 돌무더기(점프) · p 구덩이(점프) · M 순찰 미라 */
const MAP=[
'#############',
'#####...#####',
'#####.G.#####',
'####.....####',
'###C.....C###',
'###.......###',
'###C.....C###',
'#####...#####',
'#####hhh#####',
'####.....####',
'####.ppp.####',
'####.....####',
'#####...#####',
'###C.....C###',
'###.......###',
'###...M...###',
'###.......###',
'###C.....C###',
'#####...#####',
'####.....####',
'####pp...####',
'####.....####',
'####...pp####',
'####.....####',
'#####...#####',
'#####hhh#####',
'#####...#####',
'###...M...###',
'###.#####.###',
'###.#####.###',
'###...M...###',
'#####...#####',
'####.....####',
'####.hhh.####',
'####.....####',
'####.ppp.####',
'####.....####',
'#####...#####',
'###.......###',
'###..M.M..###',
'###.......###',
'#####...#####',
'#####hhh#####',
'####.....####',
'####C...C####',
'#####...#####',
'#####...#####',
'#####.S.#####',
'#############'];
const ROWS=MAP.length,COLS=MAP[0].length;
const tx=c=>(c-(COLS-1)/2)*T,tz=r=>r*T;
const cOf=x=>Math.round(x/T+(COLS-1)/2),rOf=z=>Math.round(z/T);
const tile=(r,c)=>(MAP[r]&&MAP[r][c])||'#';
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const CSS=`#mgArch{position:absolute;inset:0;background:#120c08;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgArch canvas{display:block;width:100%;height:100%}
#mgArch .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgArch .hud b{font-size:22px}
#mgArch .hud .mid{text-align:center;font-size:15px;opacity:.95;max-width:46%}
#mgArch .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .35s;padding:0 16px}
#mgArch .msg.on{opacity:1}
#mgArch .ov{position:absolute;inset:0;background:rgba(10,6,3,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgArch .ov h2{margin:0;font-size:32px;color:#ffd447}
#mgArch .ov{--a:#ffd23a;--b:#38ffa8}
#mgArch .ov{overflow-x:hidden;overflow-y:auto}
#mgArch .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgArch .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgArch .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgArch .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgArch .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgArch .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgArch .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgArch .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgArch .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgArch .ic ul.rl li.w{border-left-color:var(--b)}
#mgArch .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgArch .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgArch .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgArch .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgArch .ihd{gap:8px;margin-bottom:4px}
#mgArch .ic h2{font-size:52px}
#mgArch .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgArch .ic ul.rl{gap:14px}
#mgArch .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgArch .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgArch .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgArch .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgArch .ov{padding:20px 16px 44px}#mgArch .ic{gap:10px;padding:26px 22px 22px}#mgArch .ic h2{font-size:34px}#mgArch .ic p.lead{font-size:18px;line-height:1.4}#mgArch .ic ul.rl{gap:6px}#mgArch .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgArch .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgArch .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgArch .ic h2{font-size:36px}#mgArch .ic ul.rl li{font-size:16px}}
#mgArch .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgArch .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgArch .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgArch .ov b{font-weight:800;color:#fff3b0}
#mgArch .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgArch .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgArch .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgArch .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgArch .ov .keys{font-size:15px;color:#ffe9a8}
#mgArch button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffd447;color:#2a1a08;cursor:pointer}
#mgArch .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgArch .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgArch .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:96px;height:96px;border-radius:50%;background:rgba(255,212,71,.35);border:2px solid rgba(255,212,71,.8);display:none;align-items:center;justify-content:center;font-size:20px}
@media (pointer:coarse){#mgArch .stick{display:block}#mgArch .jump{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function floorTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#b99865';g.fillRect(0,0,w,h);for(let i=0;i<400;i++){g.fillStyle=`rgba(${Math.random()<.5?'90,66,36':'220,190,140'},${Math.random()*.18})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*10,2+Math.random()*4)}g.strokeStyle='rgba(60,40,20,.55)';g.lineWidth=3;g.strokeRect(1,1,w-2,h-2);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()})}
function wallTex(){return canvasTex(256,128,(g,w,h)=>{g.fillStyle='#a8845a';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){g.fillStyle=`rgba(${Math.random()<.5?'70,50,28':'210,180,130'},${Math.random()*.15})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*12,2+Math.random()*4)}
  g.strokeStyle='#3d6e78';g.fillStyle='#3d6e78';g.lineWidth=3;
  for(let k=0;k<3;k++){const x=30+k*80,y=64;g.beginPath();g.ellipse(x,y-14,14,7,0,0,7);g.stroke();g.beginPath();g.arc(x,y-14,3,0,7);g.fill();   // 눈
    g.beginPath();g.moveTo(x,y+4);g.lineTo(x,y+34);g.moveTo(x-10,y+14);g.lineTo(x+10,y+14);g.stroke();g.beginPath();g.arc(x,y+4,6,0,7);g.stroke()}   // 앙크
  g.strokeStyle='rgba(50,30,14,.6)';g.lineWidth=2;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(0,10);g.lineTo(w,10);g.moveTo(0,h-10);g.lineTo(w,h-10);g.stroke()},1,1)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgArchCss')){const s=document.createElement('style');s.id='mgArchCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgArch';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x120c08);scene.fog=new THREE.Fog(0x120c08,13,32);
  const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xc9a878,0x20140a,.62));
  const plight=new THREE.PointLight(0xffb868,1.5,15,1.6);scene.add(plight);
  const fm=new THREE.MeshLambertMaterial({map:floorTex()});fm.map.repeat.set(1,1);
  const wmat=new THREE.MeshLambertMaterial({map:wallTex()}),wfade=new THREE.MeshLambertMaterial({map:wmat.map,transparent:true,opacity:.22,depthWrite:false});
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};

  /* ---- 맵 만들기 ---- */
  const walls=[],coffins=[],torches=[],pits=[],hurdles=[];
  let gemPos=null,startPos=null;const patrol=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    const ch=tile(r,c),x=tx(c),z=tz(r);
    if(ch==='#'){let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(tile(r+a,c+b)!=='#')near=true;
      if(near){const w=BX(T,WH,T,wmat,x,WH/2,z);walls.push(w)}
      continue}
    if(ch==='p'){pits.push({x,z,r,c});BX(T,.2,T,M(0x050302),x,-3,z);for(let k=0;k<5;k++){const sp=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,5),M(0x8a8478));sp.position.set(x+(Math.random()-.5)*1.8,-2.5,z+(Math.random()-.5)*1.8);scene.add(sp)}continue}
    BX(T,.2,T,fm,x,-.1,z).castShadow=false;
    if(ch==='h'){const h=BX(T*.9,.62,.8,M(0x8d7550),x,.31,z);hurdles.push({x,z,r,c});BX(.5,.3,.5,M(0x7a6444),x+.6,.77,z);BX(.4,.22,.4,M(0x7a6444),x-.5,.73,z+.1)}
    if(ch==='C'){const dir=tile(r,c-1)==='#'?1:-1;const cf=new THREE.Group();cf.position.set(x,0,z);scene.add(cf);
      BX(1.15,.8,2.1,M(0x6b5a3a),0,.4,0,cf);const lid=BX(1.25,.32,2.2,M(0xd2a63a),0,.96,0,cf);BX(.5,.06,.6,M(0x2a6a8a),0,1.14,-.5,cf);
      coffins.push({x,z,r,c,g:cf,lid,open:0,dir,done:0})}
    if(ch==='S'){startPos={x,z}}
    if(ch==='G'){gemPos={x,z}}
    if(ch==='M')patrol.push({x,z,r,c});
  }
  /* 입구 빛기둥 · 보석 받침대 · 횃불 */
  const exitBeam=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.6,7,16,1,true),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));
  exitBeam.position.set(startPos.x,3.5,startPos.z+T*.6);scene.add(exitBeam);
  BX(1.4,.5,1.4,M(0x8a6a3a),gemPos.x,.25,gemPos.z);BX(1,.12,1,M(0xd2a63a),gemPos.x,.55,gemPos.z);
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.42),new THREE.MeshBasicMaterial({color:0x34ffa8}));gem.position.set(gemPos.x,1.5,gemPos.z);scene.add(gem);
  const gemLight=new THREE.PointLight(0x34ffa8,1.6,11);gemLight.position.set(gemPos.x,1.8,gemPos.z);scene.add(gemLight);
  for(const w of walls){ // 횃불: 바닥과 닿은 벽 중 몇 곳
    if(Math.random()>.22)continue;let dx=0,dz=0;
    if(tile(rOf(w.position.z)+1,cOf(w.position.x))!=='#')dz=1;else if(tile(rOf(w.position.z)-1,cOf(w.position.x))!=='#')dz=-1;else if(tile(rOf(w.position.z),cOf(w.position.x)+1)!=='#')dx=1;else if(tile(rOf(w.position.z),cOf(w.position.x)-1)!=='#')dx=-1;else continue;
    const fx=w.position.x+dx*(T/2+.12),fz=w.position.z+dz*(T/2+.12);
    BX(.14,.7,.14,M(0x5a3a1a),fx,1.5,fz);const fl=new THREE.Mesh(new THREE.SphereGeometry(.2,8,8),new THREE.MeshBasicMaterial({color:0xffa030}));fl.position.set(fx,1.98,fz);scene.add(fl);
    torches.push({fl,ph:Math.random()*6,x:fx-dx*.4,z:fz-dz*.4});
  }
  const tpool=[];for(let i=0;i<5;i++){const l=new THREE.PointLight(0xff8a3a,.9,8,1.8);l.position.set(0,-9,0);scene.add(l);tpool.push(l)}   // 횃불 빛은 주인공 가까운 5곳에만
  /* ---- 캐릭터: 인생 마을에서 고른 주인공 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function mkMe(){
    if(W3.person)return W3.person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'고고학자',noProp:true,outfit:Object.assign({},SS.outfit||{})});
    return null}
  let me=mkMe();
  if(!me){ // 인생 마을 3D가 없을 때를 위한 아주 단순한 대역
    const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a6fb0),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);
    me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh){o.castShadow=true}});
  const hBox=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hBox.max.y-hBox.min.y);
  const hold=new THREE.Group();hold.position.set(0,PH+.5,0);me.g.add(hold);hold.visible=false;
  const hgem=new THREE.Mesh(new THREE.OctahedronGeometry(.3),new THREE.MeshBasicMaterial({color:0x34ffa8}));hold.add(hgem);
  const hl=new THREE.PointLight(0x34ffa8,1.2,6);hold.add(hl);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 미라 ---- */
  const mummies=[];
  function mkMummy(){
    const w3=W3.person;let p=null;
    if(w3){try{p=w3({male:true,age:26,skin:0xcdc19b,hair:0xdbd2b2,outfit:{top:0xe9e0c6,bottom:0xdcd2b4,shoe:0xcabe9a,jacket:null,tie:null,ribbon:null,skirt:false}})}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.8,1.6,.5,M(0xe2d8bc),0,1.4,0,g);BX(.6,.6,.6,M(0xd8cfae),0,2.5,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    p.g.scale.setScalar(1.04);
    for(let i=0;i<5;i++){const s=BX(1.2,.07,.8,M(i%2?0xcfc4a2:0xb8ad8a),0,PH*.28+i*PH*.13,0,p.g);s.rotation.z=(i%2?.12:-.12);s.castShadow=false}
    for(const ex of[-.15,.15]){const e=new THREE.Mesh(new THREE.SphereGeometry(.05,6,6),new THREE.MeshBasicMaterial({color:0xff2a1a}));e.position.set(ex,PH*.9,.28);p.g.add(e)}
    return p}
  const addMummy=(x,z,kind,wake)=>{const p=mkMummy();p.g.position.set(x,0,z);scene.add(p.g);const m={p,x,z,vx:0,vz:0,kind,awake:wake,rise:wake?1:0,ph:Math.random()*6,dir:Math.random()<.5?1:-1,hx:0,hz:0,yaw:0,flow:0};if(!wake)p.g.visible=false;mummies.push(m);return m};
  for(const q of patrol)addMummy(q.x,q.z,'patrol',true);
  const coffinMummy=new Map();
  for(const c of coffins){const m=addMummy(c.x,c.z,'coffin',false);m.cof=c;coffinMummy.set(c,m)}

  /* ---- 입력 ---- */
  const keys={};let jumpQ=0,joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)){e.preventDefault();e.stopPropagation()}
    if(k===' '){if(!e.repeat)jumpQ=.18}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const jb=document.createElement('div');jb.className='jump';jb.textContent='점프';
  wrap.append(stick,jb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  jb.addEventListener('pointerdown',e=>{e.preventDefault();jumpQ=.18});

  /* ---- 화면 ---- */
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="tm"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),tmE=hud.querySelector('.tm'),midE=hud.querySelector('.mid');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 상태 ---- */
  const P={x:startPos.x,z:startPos.z-0.1,y:0,vy:0,yaw:Math.PI,hp:3,inv:0,hasGem:false,kx:0,kz:0,ft:0,fall:0};
  const lead={x:0,z:0};cam.position.set(P.x,10.8,P.z+6.2);
  let time=0,state='ready',clock=0,shake=0,end=null,safe={x:P.x,z:P.z},hitCount=0,pitFalls=0;
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* 길 찾기(미라용): 입구 쪽 플레이어 칸에서 퍼져 나가는 거리표 */
  let dist=null,distT=0;
  function flow(){const d=Array.from({length:ROWS},()=>Array(COLS).fill(999));const pr=rOf(P.z),pc=cOf(P.x);if(tile(pr,pc)==='#')return;const q=[[pr,pc]];d[pr][pc]=0;
    for(let i=0;i<q.length;i++){const[r,c]=q[i];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+a,nc=c+b,ch=tile(nr,nc);if(ch==='#'||ch==='p'||d[nr][nc]<=d[r][c]+1)continue;d[nr][nc]=d[r][c]+1;q.push([nr,nc])}}dist=d}
  const solidAt=(x,z,y,r0)=>{ // 플레이어가 지나갈 수 없는 곳
    const R=r0||.42;
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const r=rOf(z)+a,c=cOf(x)+b,ch=tile(r,c);if(ch==='#'||ch==='C'||(ch==='h'&&y<.6)){
      const cx=tx(c),cz=tz(r);const hw=ch==='C'?.62:ch==='h'?T*.46:T/2,hd=ch==='C'?1.1:ch==='h'?.42:T/2;
      const nx=Math.max(cx-hw,Math.min(x,cx+hw)),nz=Math.max(cz-hd,Math.min(z,cz+hd));if((x-nx)**2+(z-nz)**2<R*R)return true}}
    return false};
  const wallAt=(x,z,r0)=>{const R=r0||.45;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const r=rOf(z)+a,c=cOf(x)+b;if(tile(r,c)==='#'){const cx=tx(c),cz=tz(r);const nx=Math.max(cx-T/2,Math.min(x,cx+T/2)),nz=Math.max(cz-T/2,Math.min(z,cz+T/2));if((x-nx)**2+(z-nz)**2<R*R)return true}}return false};

  function startGame(){state='play';say('🏺 보석 방까지 들어가라!',2.6)}
  function finish(ok,why){
    if(end)return;state='over';
    const hp=Math.max(0,P.hp),tl=time,bonus=Math.max(0,300-Math.max(0,tl-70)*2.5);
    let sc=ok?Math.round(1000+hp*250+bonus):(P.hasGem?420:120);
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:hp,time:Math.round(tl),hits:hitCount,pits:pitFalls,gem:P.hasGem}};
    setTimeout(()=>overlay(`<h2>${ok?'🏺 탈출 성공!':'💀 '+why}</h2><p>${ok?'보석을 들고 피라미드를 빠져나왔다!':'이번에는 피라미드가 이겼다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>목숨 ${'❤️'.repeat(hp)||'없음'} · 걸린 시간 ${Math.round(tl)}초</p>`,'▶ 결과 받기',done),ok?900:500)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  function hurt(kx,kz,fall){
    if(P.inv>0||state!=='play')return;
    P.hp--;hitCount++;P.inv=1.6;shake=.35;const L=Math.hypot(kx,kz)||1;P.kx=kx/L*7;P.kz=kz/L*7;
    say(fall?'🕳️ 구덩이에 빠졌다!':'👻 미라에게 붙잡혔다!',1.1);
    if(P.hp<=0)finish(false,'미라에게 붙잡혔다')}

  function step(dt){
    clock+=dt;
    if(state==='play'){
      time+=dt;
      /* 이동 */
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.stun=(P.stun||0)-dt;const sp=(P.fall>0||P.stun>0)?0:6.3,onG=P.y<=.001;
      let vx=ix*sp+P.kx,vz=iz*sp+P.kz;P.kx*=Math.pow(.0008,dt);P.kz*=Math.pow(.0008,dt);
      const nx=P.x+vx*dt,nz=P.z+vz*dt;
      if(!solidAt(nx,P.z,P.y))P.x=nx;if(!solidAt(P.x,nz,P.y))P.z=nz;
      if(L>.12&&P.fall<=0){const ty=Math.atan2(ix,iz);let d=ty-P.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;P.yaw+=d*Math.min(1,dt*14)}
      /* 점프 */
      jumpQ-=dt;if(jumpQ>0&&onG&&P.fall<=0){P.vy=8.2;jumpQ=0}
      P.vy-=22*dt;P.y+=P.vy*dt;if(P.y<0&&!P.pitIn){P.y=0;P.vy=0}
      /* 구덩이 */
      const ch=tile(rOf(P.z),cOf(P.x));
      if(ch==='p'&&P.y<=.05&&P.fall<=0){const px=tx(cOf(P.x)),pz=tz(rOf(P.z));if(Math.abs(P.x-px)<T*.46&&Math.abs(P.z-pz)<T*.46){P.fall=.7;pitFalls++;P.pitIn=1}}
      if(P.fall>0){P.fall-=dt;P.y-=9*dt;P.vy=0;if(P.fall<=0){P.pitIn=0;P.y=0;P.x=safe.x;P.z=safe.z;P.stun=.5;hurt(0,1,true);P.inv=Math.max(P.inv,1.6)}}
      else if(onG&&ch!=='p'&&ch!=='h'){safe.x=P.x;safe.z=P.z}
      P.inv-=dt;
      /* 보석 */
      if(!P.hasGem&&Math.hypot(P.x-gemPos.x,P.z-gemPos.z)<1.25){
        P.hasGem=true;gem.visible=false;gemLight.visible=false;hold.visible=true;shake=1.1;
        say('💎 보석을 손에 넣었다! 미라들이 깨어난다 — 입구로 도망쳐!',3.4);
        
      }
      /* 탈출 */
      if(P.hasGem&&tile(rOf(P.z),cOf(P.x))==='S'&&P.z>startPos.z-.4){finish(true)}
    }
    /* 석관 열기 · 미라 */
    for(const c of coffins){if(P.hasGem&&c.open===0&&Math.hypot(P.x-c.x,P.z-c.z)<15)c.open=.001;
      if(c.open>0&&c.open<1){c.open=Math.min(1,c.open+dt*1.1);c.lid.position.x=c.dir*c.open*1.4;c.lid.rotation.z=-c.dir*c.open*.25;
      const m=coffinMummy.get(c);if(c.open>.45&&!m.awake){m.awake=true;m.p.g.visible=true;m.rise=0}}}
    distT-=dt;if(distT<=0){flow();distT=.25}
    for(const m of mummies){
      if(!m.awake)continue;
      if(m.rise<1){m.rise=Math.min(1,m.rise+dt*.9);m.p.g.position.y=-1.6+1.6*m.rise;m.p.g.rotation.x=(1-m.rise)*-1.2;pose(m.p,'idle',clock);m.p.g.position.x=m.x;m.p.g.position.z=m.z;continue}
      m.p.g.rotation.x=0;
      let tx2=0,tz2=0,spd=0;
      const near=Math.hypot(P.x-m.x,P.z-m.z);
      if(state==='play'&&((m.kind==='coffin'&&P.hasGem)||(m.kind==='patrol'&&(near<4.2||(P.hasGem&&near<17))))){
        const r=rOf(m.z),c=cOf(m.x);let best=null,bd=(dist&&dist[r]&&dist[r][c]!==undefined)?dist[r][c]:999;
        if(near<2.4){tx2=P.x-m.x;tz2=P.z-m.z}
        else if(dist){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nr=r+a,nc=c+b;if(!dist[nr]||dist[nr][nc]===undefined)continue;if(a&&b&&(tile(r+a,c)==='#'||tile(r,c+b)==='#'))continue;if(dist[nr][nc]<bd){bd=dist[nr][nc];best=[nr,nc]}}
          if(best){tx2=tx(best[1])-m.x;tz2=tz(best[0])-m.z}}
        spd=m.kind==='patrol'?2.7:3.1;
      }else if(m.kind==='patrol'){ // 순찰
        const nx=m.x+m.dir*1.2*dt;if(wallAt(nx,m.z,.55))m.dir*=-1;else{tx2=m.dir;tz2=0;spd=1.2}
      }
      const L=Math.hypot(tx2,tz2);
      if(L>.01&&spd){const ox=m.x,oz=m.z;const nx=m.x+tx2/L*spd*dt,nz=m.z+tz2/L*spd*dt;if(!wallAt(nx,m.z,.5))m.x=nx;if(!wallAt(m.x,nz,.5))m.z=nz;
        const ty=Math.atan2(tx2,tz2);let d=ty-m.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;m.yaw+=d*Math.min(1,dt*8)}
      m.p.g.position.set(m.x,0,m.z);m.p.g.rotation.y=m.yaw;
      pose(m.p,'walk',clock*(spd?.9:.3)+m.ph);
      if(m.p.arms&&m.p.arms[0]){m.p.arms[0].rotation.x=-1.45;m.p.arms[1].rotation.x=-1.45}
      if(state==='play'&&P.inv<=0&&P.fall<=0&&P.y<1.1&&Math.hypot(P.x-m.x,P.z-m.z)<.95)hurt(P.x-m.x,P.z-m.z)
    }
    /* 주인공 모습 */
    me.g.position.set(P.x,P.y,P.z);me.g.rotation.y=P.yaw;
    const moving=(Math.abs(keys['w']||0)+Math.abs(keys['a']||0)+Math.abs(keys['s']||0)+Math.abs(keys['d']||0)+(keys['arrowup']||0)+(keys['arrowdown']||0)+(keys['arrowleft']||0)+(keys['arrowright']||0)>0)||Math.hypot(joy.x,joy.y)>.15;
    if(state==='ready'||(state==='over'&&!(end&&end.stats.escaped)))pose(me,'idle',clock);
    else if(state==='over')pose(me,'wave',clock);
    else if(P.y>.05)pose(me,'run',.9);else if(moving)P.ft+=dt,pose(me,'run',P.ft);else pose(me,'idle',clock);
    if(P.inv>0&&state==='play')me.g.visible=Math.floor(clock*14)%2===0;else me.g.visible=true;
    hgem.rotation.y=clock*3;
    /* 장식 */
    gem.rotation.y=clock*1.8;gem.position.y=1.5+Math.sin(clock*2.2)*.12;
    for(const t of torches){const f=1+Math.sin(clock*13+t.ph)*.12;t.fl.scale.setScalar(f);t.d=(t.x-P.x)**2+(t.z-P.z)**2}
    torches.slice().sort((a,b)=>a.d-b.d).slice(0,5).forEach((t,i)=>{const l=tpool[i];l.position.set(t.x,1.95,t.z);l.intensity=.85+Math.sin(clock*11+t.ph)*.15});
    exitBeam.material.opacity=.22+(P.hasGem?.22:0)+Math.sin(clock*3)*.05;
    plight.position.set(P.x,2.7,P.z+.6);
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    /* 주인공을 화면 가운데에 두고, 가는 쪽을 조금 앞서 비춘다(돌아올 때도 앞이 보이게) */
    const vx=(P.x-(P.px===undefined?P.x:P.px))/Math.max(dt,.001),vz=(P.z-(P.pz===undefined?P.z:P.pz))/Math.max(dt,.001);P.px=P.x;P.pz=P.z;
    const k=Math.min(1,dt*3);lead.x+=(Math.max(-1,Math.min(1,vx*.12))-lead.x)*k;lead.z+=(Math.max(-1.4,Math.min(1.4,vz*.16))-lead.z)*k;
    const tgx=P.x+lead.x,tgz=P.z+lead.z,kc=Math.min(1,dt*7);
    cam.position.x+=(tgx+sx-cam.position.x)*kc;cam.position.z+=(tgz+6.2-cam.position.z)*kc;cam.position.y=10.8+sy;
    cam.lookAt(cam.position.x,0.6,cam.position.z-6.2);
    /* 카메라를 가리는 벽은 투명하게 */
    for(const w of walls){const f=w.position.z>P.z+.5&&w.position.z<cam.position.z+1&&Math.abs(w.position.x-P.x)<T*2.2;const m=f?wfade:wmat;if(w.material!==m)w.material=m}
    /* 화면 글자 */
    hpE.textContent='❤️'.repeat(Math.max(0,P.hp))+'🖤'.repeat(3-Math.max(0,P.hp));
    tmE.textContent='';
    midE.textContent=P.hasGem?'💎 보석을 든 채 입구로!':'🏺 보석 방으로 들어가라';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[고고학자 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__archDbg={me,cam,hold,P,mummies,coffins,get state(){return state},get time(){return time},step,finish:(a,b)=>finish(a,b),solidAt,MAP};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#3a2a14"/><stop offset=".65" stop-color="#120a04"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#160e06"/><polygon points="0,600 800,600 560,330 240,330" fill="#1a1208"/><polygon points="0,0 240,190 240,330 0,600" fill="#241a0e"/><polygon points="800,0 560,190 560,330 800,600" fill="#241a0e"/><rect x="240" y="190" width="320" height="140" fill="#160e06"/>
<g stroke="#6a4a22" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g fill="#3a2a14" opacity=".9"><rect x="20" y="130" width="14" height="10"/><rect x="40" y="150" width="14" height="10"/><rect x="20" y="170" width="14" height="10"/><rect x="40" y="190" width="14" height="10"/><rect x="766" y="130" width="14" height="10"/><rect x="746" y="150" width="14" height="10"/><rect x="766" y="170" width="14" height="10"/><rect x="746" y="190" width="14" height="10"/></g>
<g stroke="#c8a040" stroke-width="2.5" fill="none" opacity=".55" filter="url(#igl)"><path d="M70,230 h30 m-15,0 v24 m-15,-12 h30"/><circle cx="130" cy="240" r="10"/><path d="M60,300 l18,-18 l18,18 z"/><path d="M730,230 h-30 m15,0 v24 m15,-12 h-30"/><circle cx="670" cy="240" r="10"/><path d="M740,300 l-18,-18 l-18,18 z"/></g>
<rect x="352" y="196" width="96" height="130" fill="#ffe9a0" opacity=".55" filter="url(#igs)"/><rect x="368" y="206" width="64" height="116" fill="#fff4c8" opacity=".5"/>
<rect x="106" y="260" width="8" height="46" fill="#3a2a18"/><g filter="url(#igl)"><ellipse cx="110" cy="252" rx="13" ry="22" fill="#ff8a1a"/><ellipse cx="110" cy="256" rx="7" ry="14" fill="#ffd23a"/></g><circle cx="110" cy="252" r="70" fill="#ff8a1a" opacity=".12" filter="url(#igs)"/><rect x="686" y="260" width="8" height="46" fill="#3a2a18"/><g filter="url(#igl)"><ellipse cx="690" cy="252" rx="13" ry="22" fill="#ff8a1a"/><ellipse cx="690" cy="256" rx="7" ry="14" fill="#ffd23a"/></g><circle cx="690" cy="252" r="70" fill="#ff8a1a" opacity=".12" filter="url(#igs)"/>
<polygon points="400,300 440,350 400,420 360,350" fill="#38ffa8" opacity=".9" filter="url(#igl)"/><polygon points="400,312 426,350 400,400 374,350" fill="#b8ffe0" opacity=".8"/><rect x="368" y="420" width="64" height="40" fill="#2a1e0e" stroke="#8a6a30" stroke-width="2"/><ellipse cx="400" cy="470" rx="180" ry="30" fill="none" stroke="#38ffa8" stroke-width="2.5" opacity=".6" filter="url(#igl)"/>
<g fill="#08060a" stroke="#2a2018" stroke-width="2"><rect x="160" y="400" width="44" height="140" rx="16"/><rect x="600" y="400" width="44" height="140" rx="16"/><rect x="256" y="340" width="30" height="90" rx="12"/><rect x="520" y="340" width="30" height="90" rx="12"/></g><g fill="#7affd0" filter="url(#igl)"><ellipse cx="166" cy="430" rx="4.5" ry="2.4"/><ellipse cx="186" cy="430" rx="4.5" ry="2.4"/><ellipse cx="606" cy="430" rx="4.5" ry="2.4"/><ellipse cx="626" cy="430" rx="4.5" ry="2.4"/></g><g fill="#7affd0" filter="url(#igl)"><ellipse cx="256" cy="364" rx="4.5" ry="2.4"/><ellipse cx="276" cy="364" rx="4.5" ry="2.4"/><ellipse cx="520" cy="364" rx="4.5" ry="2.4"/><ellipse cx="540" cy="364" rx="4.5" ry="2.4"/></g><g fill="#3a2a14"><polygon points="90,590 130,540 170,590"/><polygon points="640,590 690,530 740,590"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ffd23a;--b:#38ffa8"><div class="ihd"><span class="tag">PHARAOH'S TOMB</span><h2>🏺 고고학자 게임</h2></div><p class="lead">보석을 집으면 <b>미라들이 깨어난다!</b> 입구까지 도망쳐라.</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>Space</b> 점프</span></li><li><i>2</i><span>돌무더기와 구덩이는 점프로 넘는다</span></li><li class="w"><i>!</i><span>목숨 ❤️ 3개</span></li></ul></div>`,'▶ 시작',()=>{startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_arch={title:'고고학자 게임',run};
})();
