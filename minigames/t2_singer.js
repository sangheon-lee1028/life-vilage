/* ===== 🎤 가수 게임 — 폐극장의 유령 오케스트라와 악보 수거 (직업별 미니게임 · 가수 3→4단계) =====
 * 3D 게임. 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 달린다.
 * 단풍 숲속 오래된 야외 원형 극장. 밤이 되자 깨어난 유령 지휘자와 악기 망령들이 쫓아온다.
 * 흩어진 악보 10장을 모두 모은 뒤 무대 한가운데 마이크 앞에서 Space → 노래가 울려 퍼지며 유령들이 성불!
 * 조작: W A S D 이동 · 스페이스 점프 (폰: 왼쪽 조이스틱 + 오른쪽 점프 버튼)
 *   날아오는 음표 유령과 바이올린 활 충격파는 점프로 넘거나 피한다. 지휘봉 박자에 맞춰 솟았다 꺼지는 발판을 타고 올라가면
 *   높은 곳의 악보(샹들리에)를 주울 수 있고, 발판 위에 서 있으면 땅을 훑는 공격도 피한다.
 * 목숨 4개. 시간 제한은 없다. 점수: 성공 1000 + 남은 목숨 ×250 + 빨리 끝낸 보너스(최대 300). 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const STEP=.56,BEAT=3.4,R_MAX=33,NEED=10;
/* 계단식 객석(북쪽 반원): [안쪽 반지름, 바깥 반지름, 높이] */
const TIERS=[[8,10,.5],[10,12,1],[12,14,1.5],[14,16.2,2]];
const CSS=`#mgSing{position:absolute;inset:0;background:#070a18;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSing canvas{display:block;width:100%;height:100%}
#mgSing .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSing .hud b{font-size:22px}
#mgSing .hud .mid{text-align:center;font-size:17px;opacity:.97;max-width:60%}
#mgSing .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .35s;padding:0 16px}
#mgSing .msg.on{opacity:1}
#mgSing .ov{--a:#ffb347;--b:#6ad8ff;position:absolute;inset:0;background:rgba(6,8,20,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSing .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSing .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSing .ov b{font-weight:800;color:#fff3b0}
#mgSing .ov .keys{font-size:15px;color:#ffe9a8}
#mgSing .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgSing .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSing .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSing .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSing .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgSing .ic h2{font-size:52px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSing .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSing .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSing .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSing .ic ul.rl li.w{border-left-color:var(--b)}
#mgSing .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgSing .ic ul.rl li.w i{background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSing .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:sgbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes sgbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSing .ov{padding:20px 16px 44px}#mgSing .ic{gap:10px;padding:26px 22px 22px}#mgSing .ic h2{font-size:34px}#mgSing .ic p.lead{font-size:18px;line-height:1.4}#mgSing .ic ul.rl{gap:6px}#mgSing .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSing .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSing .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSing .ic h2{font-size:36px}#mgSing .ic ul.rl li{font-size:16px}}
#mgSing .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSing .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSing .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:96px;height:96px;border-radius:50%;background:rgba(255,179,71,.35);border:2px solid rgba(255,179,71,.85);display:none;align-items:center;justify-content:center;font-size:20px}
@media (pointer:coarse){#mgSing .stick{display:block}#mgSing .jump{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function leafTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a1a12';g.fillRect(0,0,w,h);const C=['#b8431c','#e28a1f','#8a2a14','#d9a21f','#6a3a1a','#c4561f'];
  for(let i=0;i<520;i++){g.save();g.translate(Math.random()*w,Math.random()*h);g.rotate(Math.random()*6.3);g.fillStyle=C[(Math.random()*C.length)|0];g.globalAlpha=.55+Math.random()*.4;g.beginPath();g.ellipse(0,0,3+Math.random()*5,1.6+Math.random()*2.6,0,0,7);g.fill();g.restore()}},14,14)}
function plankTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#4a3326';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#54392a':'#3f2b1f';g.fillRect(0,i*32,w,32);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,i*32,w,2)}for(let i=0;i<160;i++){g.fillStyle=`rgba(255,220,170,${Math.random()*.07})`;g.fillRect(Math.random()*w,Math.random()*h,10+Math.random()*30,1)}},3,3)}
function stoneTex(c1,c2){return canvasTex(128,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,'+Math.random()*.18+')':c2.replace('A',Math.random()*.1);g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*8,2+Math.random()*3)}
  g.fillStyle='rgba(60,110,70,.22)';for(let i=0;i<22;i++)g.fillRect(Math.random()*w,Math.random()*h,6+Math.random()*14,3)},4,1)}
function sheetTex(){return canvasTex(128,160,(g,w,h)=>{g.fillStyle='#f3e6c0';g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,80,30,.8)';g.lineWidth=3;g.strokeRect(2,2,w-4,h-4);
  g.strokeStyle='#4a3a28';g.lineWidth=1.6;for(let k=0;k<3;k++){const y0=28+k*40;for(let i=0;i<5;i++){g.beginPath();g.moveTo(10,y0+i*5);g.lineTo(w-10,y0+i*5);g.stroke()}
    g.fillStyle='#2a1a10';for(let n=0;n<5;n++){const x=22+n*21,y=y0+Math.floor(Math.random()*5)*5;g.beginPath();g.ellipse(x,y,4,3,-.3,0,7);g.fill();g.fillRect(x+3,y-16,1.6,16)}}},1,1)}
/* 눈·입이 달린 음표 유령 (모양·재질은 하나를 같이 쓴다) */
const NG={head:null,stem:null,flag:null,eye:null};
function mkNote(col,eyes){if(!NG.head){NG.head=new THREE.SphereGeometry(.3,10,8);NG.stem=new THREE.BoxGeometry(.08,.85,.08);NG.flag=new THREE.BoxGeometry(.32,.12,.06);NG.eye=new THREE.SphereGeometry(.06,6,6)}
  const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col});
  const h=new THREE.Mesh(NG.head,m);h.scale.set(1.2,.85,1);g.add(h);
  const s=new THREE.Mesh(NG.stem,m);s.position.set(.33,.42,0);g.add(s);
  const f=new THREE.Mesh(NG.flag,m);f.position.set(.48,.8,0);f.rotation.z=-.5;g.add(f);
  if(eyes){const w=new THREE.MeshBasicMaterial({color:0xffffff}),k=new THREE.MeshBasicMaterial({color:0x101830});
    for(const ex of[-.1,.12]){const e=new THREE.Mesh(NG.eye,w);e.position.set(ex,.04,.27);g.add(e);const p=new THREE.Mesh(NG.eye,k);p.scale.setScalar(.55);p.position.set(ex,.04,.32);g.add(p)}}
  return g}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSingCss')){const s=document.createElement('style');s.id='mgSingCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgSing';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a1022);scene.fog=new THREE.Fog(0x0a1022,24,62);
  const cam=new THREE.PerspectiveCamera(52,1,.1,200);
  scene.add(new THREE.HemisphereLight(0x6a80c0,0x1e1410,.5));
  const moon=new THREE.DirectionalLight(0x8aa8ff,.6);moon.position.set(-14,26,10);moon.castShadow=true;
  moon.shadow.mapSize.set(1024,1024);const sc=moon.shadow.camera;sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;sc.near=1;sc.far=70;scene.add(moon);
  const plight=new THREE.PointLight(0xffd8a0,1.1,13,1.6);scene.add(plight);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,cs)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);m.castShadow=cs!==false;m.receiveShadow=true;(par||scene).add(m);return m};

  /* ---- 땅 · 무대 · 객석 ---- */
  const ground=new THREE.Mesh(new THREE.CircleGeometry(60,48),new THREE.MeshLambertMaterial({map:leafTex()}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const stage=new THREE.Mesh(new THREE.CylinderGeometry(6.2,6.4,.5,40),new THREE.MeshLambertMaterial({map:plankTex()}));stage.position.y=.25;stage.receiveShadow=true;stage.castShadow=true;scene.add(stage);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(6.25,.12,6,48),MB(0x6ad8ff,{transparent:true,opacity:.7}));rim.rotation.x=Math.PI/2;rim.position.y=.52;scene.add(rim);
  const stoneM=[0,1,2,3].map(i=>new THREE.MeshLambertMaterial({map:stoneTex(['#5a6070','#626878','#6a7080','#727888'][i],'rgba(255,255,255,A)')}));
  function sector(i0,o0,h,mt){const s=new THREE.Shape();s.absarc(0,0,o0,0,Math.PI,false);s.absarc(0,0,i0,Math.PI,0,true);
    const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:48});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mt);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
  TIERS.forEach((t,i)=>{sector(t[0],t[1],t[2],stoneM[i]);
    const e=new THREE.Mesh(new THREE.RingGeometry(t[0],t[0]+.14,48,1,0,Math.PI),MB(0x3a6aa0,{transparent:true,opacity:.8}));e.rotation.x=-Math.PI/2;e.position.y=t[2]+.02;scene.add(e)});
  /* 바깥 폐허 둔덕 + 기둥 (북쪽) */
  const hillT=leafTex();hillT.repeat.set(.12,.12);const hill=sector(19.6,40,5,new THREE.MeshLambertMaterial({map:hillT,color:0xaaaaaa}));
  const bank=sector(16.2,19.6,5,new THREE.MeshLambertMaterial({map:stoneTex('#3e4350','rgba(255,255,255,A)')}));
  for(let i=0;i<9;i++){const a=Math.PI*(.07+i*.108),r=17.8,h=1.8+((i*7)%4)*.9;
    const col=new THREE.Mesh(new THREE.CylinderGeometry(.55,.65,h,8),M(0x80869a));col.position.set(Math.cos(a)*r,5+h/2,-Math.sin(a)*r);col.castShadow=true;scene.add(col);
    const cap=BX(1.5,.35,1.5,M(0x80869a),Math.cos(a)*r,5+h+.1,-Math.sin(a)*r);cap.rotation.y=a;if(i%3===1)cap.visible=false}
  /* 마이크 */
  const mic=new THREE.Group();scene.add(mic);mic.position.set(0,.5,0);
  BX(.9,.1,.9,M(0x2a2a30),0,.05,0,mic);BX(.08,1.55,.08,M(0xc0c4d0),0,.85,0,mic);
  const micHead=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),M(0x30343e));micHead.position.set(0,1.72,0);mic.add(micHead);
  const micGlow=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.6,9,18,1,true),MB(0xffd878,{transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));micGlow.position.set(0,5,0);scene.add(micGlow);
  const micRing=new THREE.Mesh(new THREE.RingGeometry(1.3,1.5,36),MB(0xffd878,{transparent:true,opacity:.35,side:THREE.DoubleSide}));micRing.rotation.x=-Math.PI/2;micRing.position.y=.53;scene.add(micRing);
  const micLight=new THREE.PointLight(0xffd878,.5,10);micLight.position.set(0,2.4,.4);scene.add(micLight);

  /* ---- 박자에 맞춰 솟는 발판 · 샹들리에 ---- */
  const PIL=[],CHD=[];
  function mkPillar(x,z,ph){const g=new THREE.Group();scene.add(g);const body=BX(2.2,6,2.2,M(0x5a6278),0,-3,0,g);
    const plateM=MB(0x4aa0e0);const plate=new THREE.Mesh(new THREE.BoxGeometry(2.3,.1,2.3),plateM);plate.position.y=.04;g.add(plate);
    const rune=new THREE.Mesh(new THREE.RingGeometry(.5,.62,24),MB(0xcff4ff,{transparent:true,opacity:.9,side:THREE.DoubleSide}));rune.rotation.x=-Math.PI/2;rune.position.y=.1;g.add(rune);
    g.position.set(x,0,z);PIL.push({x,z,hw:1.1,ph,top:.4,g,plateM,rune})}
  [[-6.9,6,0],[6.9,6,0],[0,9.9,0],[-3.8,7.4,Math.PI],[3.8,7.4,Math.PI],[-13,12,0],[13,12,0],[-14.2,-1,Math.PI],[14.2,-1,Math.PI],[-16.9,21,0],[16.9,23,0],[-26,18,Math.PI],[26,20,Math.PI],[0,21,Math.PI],[-8,15,0],[8,15,0]].forEach(a=>mkPillar(a[0],a[1],a[2]));
  function mkChandelier(x,z){const g=new THREE.Group();g.position.set(x,3,z);scene.add(g);
    const disk=BX(3,.35,3,M(0x6a5030),0,-.17,0,g);BX(3.1,.1,3.1,M(0xd2a63a),0,.03,0,g,false);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.07,6,24),M(0xd2a63a));ring.rotation.x=Math.PI/2;ring.position.y=.12;g.add(ring);
    for(let i=0;i<6;i++){const a=i/6*6.283,cx=Math.cos(a)*1.3,cz=Math.sin(a)*1.3;BX(.1,.35,.1,M(0xe8dcc0),cx,.3,cz,g,false);const f=new THREE.Mesh(new THREE.SphereGeometry(.09,6,6),MB(0x9ad8ff));f.position.set(cx,.56,cz);g.add(f)}
    for(const[cx,cz]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]]){const ch=BX(.06,7,.06,MB(0x8a7a5a,{transparent:true,opacity:.35}),cx*.9,3.5,cz*.9,g,false);ch.userData.skip=1}
    const l=new THREE.PointLight(0x9ad8ff,.7,7);l.position.y=1.2;g.add(l);
    const fm=[];g.traverse(o=>{if(o.isMesh&&!o.userData.skip){o.material=o.material.clone();o.material.transparent=true;fm.push(o.material)}});
    CHD.push({x,z,hw:1.5,top:3,g,fm,fade:0})}
  [[-10,6],[10,6],[0,13],[-20,21],[20,23]].forEach(a=>mkChandelier(a[0],a[1]));

  const OBS=[];
  [[-22,3,0],[-24,8,0],[-30,12,0],[-25,15,0],[22,4,0],[25,9,0],[30,13,0],[24,16,0],[-12,20,0],[-4,25,0],[6,24,0],[14,18,0],[-14,28,0],[12,29,0],[0,31,0],[-30,3,1],[30,4,1],[-18,11,1],[18,12,1],[-6,19,1],[4,17,1],[-27,22,1],[27,24,1]].forEach(o=>{
    const low=!!o[2],hw=low?1.3:.8,top=low?.5:3.5+Math.random()*1.5;
    if(low){BX(hw*2,top+1,hw*2,M(0x5a6070),o[0],top/2-.5,o[1])}
    else{const c=new THREE.Mesh(new THREE.CylinderGeometry(.7,.85,top,8),M(0x80869a));c.position.set(o[0],top/2,o[1]);c.castShadow=true;scene.add(c);BX(1.6,.35,1.6,M(0x6a7084),o[0],top+.1,o[1]);BX(1.8,.5,1.8,M(0x5a6070),o[0],.25,o[1])}
    OBS.push({x:o[0],z:o[1],hw,top})});
  /* ---- 바닥 높이 · 충돌 (층이 있는 판) ---- */
  function baseTop(x,z){const r=Math.hypot(x,z);if(r<6.2)return .5;if(z<0){if(r>=16.2)return 99;for(const t of TIERS)if(r>=t[0]&&r<t[1])return t[2]}return 0}
  function surfaces(x,z){const o=[[-9,baseTop(x,z)]];
    for(const p of PIL)if(Math.abs(x-p.x)<p.hw&&Math.abs(z-p.z)<p.hw)o.push([-9,p.top]);
    for(const q of OBS)if(Math.abs(x-q.x)<q.hw&&Math.abs(z-q.z)<q.hw)o.push([-9,q.top]);
    for(const c of CHD)if(Math.abs(x-c.x)<c.hw&&Math.abs(z-c.z)<c.hw)o.push([c.top-.4,c.top]);
    return o}
  let PH=1.9;
  const OFF=[[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34]];
  function blockedAt(x,z,y){for(const f of OFF){for(const s of surfaces(x+f[0],z+f[1]))if(s[1]>y+STEP&&s[0]<y+PH-.15)return true}return false}
  function floorAt(x,z,y){let f=-9;for(const s of surfaces(x,z))if(s[1]<=y+STEP&&s[1]>f)f=s[1];return f}

  /* ---- 단풍나무 숲 · 낙엽 · 달 ---- */
  const trunkM=M(0x4a2e1c),leafM=[0xc4451c,0xe28a1f,0xa42a14,0xd9a21f].map(c=>M(c,{flatShading:true}));
  for(let i=0;i<80;i++){const a=i/80*6.283+Math.random()*.05;let r=36+Math.random()*9;const north=Math.sin(a)<-.02;if(north)r=22+Math.random()*13;const x=Math.cos(a)*r,z=Math.sin(a)*r,h=3+Math.random()*2,gy=north?5:0;
    const t=new THREE.Mesh(new THREE.CylinderGeometry(.3,.45,h,6),trunkM);t.position.set(x,gy+h/2,z);t.castShadow=true;scene.add(t);
    const lm=leafM[i%4];for(let k=0;k<3;k++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(2.1-k*.35,0),lm);s.position.set(x+(Math.random()-.5)*1.2,gy+h+.4+k*1.1,z+(Math.random()-.5)*1.2);s.castShadow=true;scene.add(s)}}
  const NL=170,lpos=new Float32Array(NL*3),lcol=new Float32Array(NL*3),lph=[];
  for(let i=0;i<NL;i++){lpos[i*3]=(Math.random()-.5)*44;lpos[i*3+1]=Math.random()*10;lpos[i*3+2]=(Math.random()-.5)*44;lph.push(Math.random()*6);
    const c=new THREE.Color([0xe2701f,0xc4451c,0xe8b02a][i%3]);lcol[i*3]=c.r;lcol[i*3+1]=c.g;lcol[i*3+2]=c.b}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(lpos,3));lg.setAttribute('color',new THREE.BufferAttribute(lcol,3));
  const leaves=new THREE.Points(lg,new THREE.PointsMaterial({size:.28,vertexColors:true,transparent:true,opacity:.9}));scene.add(leaves);
  const moonMesh=new THREE.Mesh(new THREE.SphereGeometry(5,16,12),MB(0xfff4d6));moonMesh.position.set(-26,44,-70);scene.add(moonMesh);

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function mkMe(){if(W3.person)return W3.person({male,age:Math.max(22,Math.min(28,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'가수',noProp:true,outfit:Object.assign({},SS.outfit||{})});return null}
  let me=mkMe();
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xb04a6f),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const hb=new THREE.Box3().setFromObject(me.g);PH=Math.max(1.6,hb.max.y-hb.min.y);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 유령들 ---- */
  const ghostMats=[];
  function ghostify(p,emis){p.g.traverse(o=>{if(!o.isMesh)return;const f=m=>{const c=m.clone();c.transparent=true;c.opacity=.58;c.depthWrite=false;if(c.emissive)c.emissive.setHex(emis||0x2a6aa8);ghostMats.push({m:c,o:.58});return c};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);o.castShadow=false})}
  function mkGhostPerson(skin,hair,outfit){let p=null;if(W3.person){try{p=W3.person({male:true,age:30,skin,hair,outfit})}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.8,1.6,.5,M(0x9ab8e8),0,1.4,0,g,false);BX(.6,.6,.6,M(0xcfe0ff),0,2.5,0,g,false);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    ghostify(p);return p}
  const tux={top:0x16161e,bottom:0x16161e,shoe:0x050508,jacket:null,tie:null,ribbon:null,skirt:false};
  const cond=mkGhostPerson(0xcfe8ff,0xe8f4ff,tux);cond.g.scale.setScalar(1.3);cond.g.position.set(0,1.3,-3.7);scene.add(cond.g);
  const eyeM=MB(0xff5a5a);for(const ex of[-.14,.14]){const e=new THREE.Mesh(new THREE.SphereGeometry(.05,6,6),eyeM);e.position.set(ex,PH*.93,.26);cond.g.add(e)}
  const baton=new THREE.Group();scene.add(baton);BX(.05,1.2,.05,MB(0xffffff),0,.6,0,baton,false);const tip=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),MB(0xffe08a));tip.position.y=1.2;baton.add(tip);
  const beatRing=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),MB(0x6ad8ff,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));beatRing.rotation.x=-Math.PI/2;beatRing.position.set(0,.56,-3.7);scene.add(beatRing);
  const VIOLIN=[[-17,2],[17,2],[-7,16],[7,16],[-25,12],[25,14],[-12,26],[12,27],[0,33]];
  const players=VIOLIN.map((v,i)=>{const p=mkGhostPerson(0xd6e6ff,0xcfdcf0,{top:0x2a2e48,bottom:0x23263a,shoe:0x101018,jacket:null,tie:null,ribbon:null,skirt:false});
    p.g.position.set(v[0],1.2,v[1]);scene.add(p.g);
    const vi=new THREE.Group();vi.position.set(.3,PH*.62,.3);vi.rotation.z=.5;p.g.add(vi);BX(.38,.62,.12,MB(0x8a5a2a),0,0,0,vi,false);BX(.08,.4,.08,MB(0x3a2410),0,.5,0,vi,false);
    const bow=BX(.04,.04,1.0,MB(0xe8e0c0),-.3,.05,.1,vi,false);
    return{p,x:v[0],z:v[1],ph:i*1.7,tele:0,aim:null,line:null}});
  /* 객석에 앉은 구경꾼 유령 (무해) */
  const specs=[];
  for(let i=0;i<18;i++){const t=TIERS[i%4],r=(t[0]+t[1])/2,a=.2+Math.PI*.6*((i*.618)%1)+.1,x=Math.cos(a)*r,z=-Math.sin(a)*r;
    const g=new THREE.Group();const m=MB(0xbcd8ff,{transparent:true,opacity:.42,depthWrite:false});
    const hd=new THREE.Mesh(new THREE.SphereGeometry(.34,10,8),m);hd.position.y=.5;g.add(hd);const bd=new THREE.Mesh(new THREE.ConeGeometry(.36,.8,10),m);bd.position.y=.05;g.add(bd);
    for(const ex of[-.12,.12]){const e=new THREE.Mesh(new THREE.SphereGeometry(.05,6,6),MB(0x203060));e.position.set(ex,.55,.3);g.add(e)}
    g.position.set(x,t[2]+.45,z);g.rotation.y=Math.atan2(-x,-z)+Math.PI;scene.add(g);specs.push({g,y:t[2]+.45,ph:i*.9,m})}

  /* ---- 악보 ---- */
  const sheetM=new THREE.MeshBasicMaterial({map:sheetTex(),side:THREE.DoubleSide});
  const SP=[[-10.6,-10.6,2],[10.6,-10.6,2],[0,-15,2],[-10,6,3],[10,6,3],[0,13,3],[-27,9,0,1],[28,11,0,1],[-20,21,3,1],[20,23,3,1]];
  const sheets=SP.map(s=>{const g=new THREE.Group(),y=s[2]+1.15;const pg=new THREE.Mesh(new THREE.PlaneGeometry(.8,1),sheetM);g.add(pg);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.5,.9,s[3]?4:12,12,1,true),MB(0xffd878,{transparent:true,opacity:s[3]?.09:.16,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));beam.position.y=(s[3]?2:6)-.5;g.add(beam);
    const l=new THREE.PointLight(0xffd878,s[3]?.55:.9,s[3]?4:6);g.add(l);
    g.position.set(s[0],y,s[1]);scene.add(g);return{x:s[0],z:s[1],y,g,pg,beam,l,got:false,hid:!!s[3]}});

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
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 상태 ---- */
  const P={x:0,z:7,y:0,vy:0,yaw:Math.PI,hp:4,inv:0,kx:0,kz:0,ft:0,got:0};
  const lead={x:0,z:0};let camY=0;cam.position.set(P.x,12,P.z+7);
  let time=0,state='ready',clock=0,shake=0,end=null,hitCount=0,singT=0,noteT=5,waveT=9,nearMsg=0;
  const notes=[],waves=[],gold=[];
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const noteGhM=0xff3050,spikeG=new THREE.ConeGeometry(.09,.34,5),haloG=new THREE.SphereGeometry(.72,12,10),mkG=new THREE.RingGeometry(.55,.8,24),waveGeo=new THREE.BoxGeometry(6.4,.9,.35),waveM=MB(0x8af0ff,{transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false});

  function startGame(){state='play';say('🎼 숨은 악보까지 '+NEED+'장을 모아라!',2.8)}
  function finish(ok,why){
    if(end)return;state='over';
    const hp=Math.max(0,P.hp),tl=time,bonus=Math.max(0,300-Math.max(0,tl-260)*1.5);
    const sc=ok?Math.round(1000+hp*250+bonus):120+P.got*60;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:hp,time:Math.round(tl),hits:hitCount,sheets:P.got}};
    setTimeout(()=>overlay(`<h2>${ok?'🎤 유령들이 성불했다!':'💀 '+why}</h2><p>${ok?'가을 발라드가 폐극장에 울려 퍼졌다.':'유령 오케스트라의 연주가 목소리를 삼켰다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>악보 ${P.got}/${NEED} · 목숨 ${'❤️'.repeat(hp)||'없음'} · 걸린 시간 ${Math.round(tl)}초</p>`,'▶ 결과 받기',done),ok?900:500)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  function hurt(kx,kz,txt){
    if(P.inv>0||state!=='play')return;
    P.hp--;hitCount++;P.inv=1.6;shake=.35;const L=Math.hypot(kx,kz)||1;P.kx=kx/L*7;P.kz=kz/L*7;
    say(txt||'👻 유령에게 맞았다!',1.1);
    if(P.hp<=0)finish(false,'목소리를 잃었다')}
  const clearHaz=()=>{for(const n of notes){scene.remove(n.g);scene.remove(n.mk)}notes.length=0;for(const w of waves)scene.remove(w.m);waves.length=0;for(const v of players)if(v.line){scene.remove(v.line);v.line=null;v.tele=0}};
  function pickG(){const c=players.filter(v=>{const d=Math.hypot(v.x-P.x,v.z-P.z);return d>9&&d<26});if(c.length)return c[(Math.random()*c.length)|0];return players.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0]}
  function spawnNote(){
    if(notes.length>=7)return;const v=pickG();
    let dx=P.x-v.x+(Math.random()-.5)*2,dz=P.z-v.z+(Math.random()-.5)*2;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;const sp=5+P.got*.3;
    const g=mkNote(noteGhM,true);
    const hm=MB(0xff2040,{transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false});g.add(new THREE.Mesh(haloG,hm));
    const sm=MB(0xffd0d8);for(let i=0;i<7;i++){const a=i/7*6.283,sk=new THREE.Mesh(spikeG,sm);sk.position.set(Math.cos(a)*.34,Math.sin(a)*.26,Math.sin(a*2)*.1);sk.rotation.z=a-Math.PI/2;g.add(sk)}
    for(let i=1;i<=4;i++){const tr=new THREE.Mesh(haloG,MB(0xff2040,{transparent:true,opacity:.22-i*.04,blending:THREE.AdditiveBlending,depthWrite:false}));tr.scale.setScalar(.7-i*.1);tr.position.z=-i*.55;g.add(tr)}
    g.scale.setScalar(1.7);g.position.set(v.x,1,v.z);scene.add(g);
    const mk=new THREE.Mesh(mkG,MB(0xff2040,{transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,depthTest:false}));mk.rotation.x=-Math.PI/2;mk.renderOrder=4;scene.add(mk);
    notes.push({g,mk,x:v.x,z:v.z,vx:dx*sp,vz:dz*sp,y:1,t:0})}
  function startWave(){
    const free=players.filter(v=>!v.tele&&Math.hypot(v.x-P.x,v.z-P.z)<30);if(!free.length||waves.length>=3)return;const v=free[(Math.random()*free.length)|0];
    let dx=P.x-v.x,dz=P.z-v.z;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;v.aim={dx,dz};v.tele=1.05;
    const ln=new THREE.Mesh(new THREE.BoxGeometry(.3,.05,46),MB(0xff6a6a,{transparent:true,opacity:.7,depthTest:false}));ln.renderOrder=5;
    ln.position.set(v.x+dx*23,.16,v.z+dz*23);ln.rotation.y=Math.atan2(dx,dz);scene.add(ln);v.line=ln}

  function step(dt){
    clock+=dt;
    /* 박자 발판 */
    for(const p of PIL){const s=Math.sin(Math.PI*2*clock/BEAT+p.ph),k=.5+.5*Math.tanh(4*s);p.top=.4+1.3*k;p.g.position.y=p.top;p.plateM.color.setRGB(.2+.45*k,.45+.4*k,.7+.3*k);p.rune.material.opacity=.4+.55*k}
    if(state==='play'){
      time+=dt;
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      const sp=6.3;let vx=ix*sp+P.kx,vz=iz*sp+P.kz;P.kx*=Math.pow(.0008,dt);P.kz*=Math.pow(.0008,dt);
      const was=blockedAt(P.x,P.z,P.y);
      const nx=P.x+vx*dt,nz=P.z+vz*dt;
      if(was||!blockedAt(nx,P.z,P.y))P.x=nx;if(was||!blockedAt(P.x,nz,P.y))P.z=nz;
      const rr=Math.hypot(P.x,P.z);if(rr>R_MAX){P.x*=R_MAX/rr;P.z*=R_MAX/rr}
      if(L>.12){const ty=Math.atan2(ix,iz);let d=ty-P.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;P.yaw+=d*Math.min(1,dt*14)}
      /* 마이크 앞에서 Space → 노래 */
      const dm=Math.hypot(P.x,P.z-.2);
      if(P.got>=NEED&&dm<2.4&&jumpQ>0){jumpQ=0;state='sing';singT=0;clearHaz();say('🎤 ♪ 가을 발라드가 울려 퍼진다…',3.6);P.x=0;P.z=1.1;P.y=.5;P.vy=0;shake=.5}
      else{
        const fl=floorAt(P.x,P.z,P.y);const onG=P.y<=fl+.001;
        jumpQ-=dt;if(jumpQ>0&&onG){P.vy=8.2;jumpQ=0}
        P.vy-=22*dt;const ny=P.y+P.vy*dt;
        if(P.vy<=0&&ny<=fl){P.y=fl;P.vy=0}else P.y=ny;
      }
      P.inv-=dt;
      /* 악보 */
      for(const s of sheets){if(s.got)continue;if(Math.hypot(P.x-s.x,P.z-s.z)<1.25&&Math.abs(P.y+.9-s.y)<1.9){s.got=true;s.g.visible=false;P.got++;shake=.3;
        say(P.got>=NEED?'🎼 악보 '+NEED+'장 완성! 무대 한가운데 마이크로 가서 Space!':'🎼 악보 '+P.got+'/'+NEED+' 획득!',P.got>=NEED?3.6:1.6)}}
      if(P.got>=NEED&&dm<2.4&&nearMsg<=0){say('🎤 Space 를 눌러 노래하라!',1.8);nearMsg=2.5}
      nearMsg-=dt;
      /* 공격: 음표 유령 · 활 충격파 */
      const ease=Math.max(0,Math.min(1,(time-4)/6));
      noteT-=dt;if(noteT<=0){spawnNote();noteT=Math.max(1.5,3.4-P.got*.2)*(.8+Math.random()*.5)}
      waveT-=dt;if(waveT<=0){startWave();waveT=Math.max(3.4,7.5-P.got*.45)*(.8+Math.random()*.5)}
      for(let i=notes.length-1;i>=0;i--){const n=notes[i];n.t+=dt;n.x+=n.vx*dt;n.z+=n.vz*dt;const by=baseTop(n.x,n.z);n.y+=((by>=99?n.y:by+.75)-n.y)*Math.min(1,dt*8);
        n.g.position.set(n.x,n.y+Math.sin(n.t*7)*.08,n.z);n.mk.position.set(n.x,(by>=99?0:by)+.06,n.z);n.mk.scale.setScalar(1+.15*Math.sin(n.t*12));n.g.rotation.y=Math.atan2(n.vx,n.vz);n.g.rotation.z=Math.sin(n.t*9)*.18;
        if(n.t>9||Math.hypot(n.x,n.z)>44){scene.remove(n.g);scene.remove(n.mk);notes.splice(i,1);continue}
        if(Math.hypot(P.x-n.x,P.z-n.z)<.95&&P.y<n.y+.45&&P.y+PH>n.y-.45){hurt(P.x-n.x,P.z-n.z,'🎵 음표 유령에게 맞았다!');scene.remove(n.g);scene.remove(n.mk);notes.splice(i,1)}}
      for(const v of players){if(v.tele>0){v.tele-=dt;if(v.line)v.line.material.opacity=.35+.45*Math.abs(Math.sin(clock*18));
        if(v.tele<=0){if(v.line){scene.remove(v.line);v.line=null}
          const m=new THREE.Mesh(waveGeo,waveM);m.rotation.y=Math.atan2(v.aim.dx,v.aim.dz);scene.add(m);waves.push({m,x:v.x,z:v.z,dx:v.aim.dx,dz:v.aim.dz,d:0})}}}
      for(let i=waves.length-1;i>=0;i--){const w=waves[i];const sp=8.5;w.x+=w.dx*sp*dt;w.z+=w.dz*sp*dt;w.d+=sp*dt;w.m.position.set(w.x,baseTop(w.x,w.z)+.45,w.z);
        if(w.m.position.y>50)w.m.position.y=.45;
        if(w.d>46){scene.remove(w.m);waves.splice(i,1);continue}
        const rx=P.x-w.x,rz=P.z-w.z,lv=rx*w.dx+rz*w.dz,lu=rx*w.dz-rz*w.dx;
        if(Math.abs(lv)<.6&&Math.abs(lu)<3.2&&P.y-baseTop(P.x,P.z)<.85)hurt(-w.dx,-w.dz,'🎻 활 충격파에 맞았다!')}
    }else if(state==='sing'){
      singT+=dt;P.yaw+=(0-P.yaw)*Math.min(1,dt*6);
      const k=Math.min(1,singT/3.2);for(const g of ghostMats)g.m.opacity=g.o*(1-k);
      for(const s of specs)s.m.opacity=.42*(1-k);
      for(let i=0;i<2;i++)if(Math.random()<dt*14){const g=mkNote(0xffd878,false);g.scale.setScalar(.5+Math.random()*.4);g.position.set((Math.random()-.5)*5,1.6,(Math.random()-.5)*5);scene.add(g);gold.push({g,t:0,vx:(Math.random()-.5)*1.4,vz:(Math.random()-.5)*1.4})}
      if(singT>3.7)finish(true);
    }
    for(let i=gold.length-1;i>=0;i--){const q=gold[i];q.t+=dt;q.g.position.x+=q.vx*dt;q.g.position.z+=q.vz*dt;q.g.position.y+=2.2*dt;q.g.rotation.y+=dt*3;if(q.t>2.4){scene.remove(q.g);gold.splice(i,1)}else q.g.scale.setScalar(Math.max(.01,(.5+.1*q.t)*(1-q.t/2.6)))}
    for(const c of CHD){const dx=Math.abs(c.x-P.x),dz=c.z-P.z,hide=dx<3&&dz>-2.2&&dz<4.6&&P.y<2.6?1:0;c.fade+=(hide-c.fade)*Math.min(1,dt*8);const o=1-.78*c.fade;for(const m of c.fm)m.opacity=o}
    /* 주인공 모습 */
    me.g.position.set(P.x,P.y,P.z);me.g.rotation.y=P.yaw;
    const moving=(Math.abs(keys['w']||0)+Math.abs(keys['a']||0)+Math.abs(keys['s']||0)+Math.abs(keys['d']||0)+(keys['arrowup']||0)+(keys['arrowdown']||0)+(keys['arrowleft']||0)+(keys['arrowright']||0)>0)||Math.hypot(joy.x,joy.y)>.15;
    if(state==='ready'||(state==='over'&&!(end&&end.stats.escaped)))pose(me,'idle',clock);
    else if(state==='over'||state==='sing')pose(me,'wave',clock);
    else if(P.y>baseTop(P.x,P.z)+.05&&P.vy!==0)pose(me,'run',.9);else if(moving)P.ft+=dt,pose(me,'run',P.ft);else pose(me,'idle',clock);
    if(P.inv>0&&state==='play')me.g.visible=Math.floor(clock*14)%2===0;else me.g.visible=true;
    /* 지휘자 · 악기 유령 · 장식 */
    const bph=Math.PI*2*clock/BEAT*2,sw=Math.sin(bph);
    cond.g.position.y=1.3+Math.sin(clock*1.6)*.15;pose(cond,'idle',clock);
    if(cond.arms&&cond.arms[0]){cond.arms[0].rotation.x=-1.9+.8*sw;cond.arms[1].rotation.x=-.6}
    baton.position.set(.55+.1*sw,2.9+.55*Math.max(0,-Math.cos(bph))*0+.45*sw,-3.1);baton.rotation.z=-.5+.5*sw;
    const bp=((clock/(BEAT/2))%1);beatRing.position.set(0,.56,-3.7);beatRing.scale.setScalar(1+bp*7);beatRing.material.opacity=Math.max(0,.55*(1-bp)*(state==='play'?1:.4));
    for(const v of players){v.p.g.position.y=1.2+Math.sin(clock*1.5+v.ph)*.18;const ty=Math.atan2(P.x-v.x,P.z-v.z);v.p.g.rotation.y=ty;pose(v.p,'idle',clock+v.ph)}
    for(const s of specs){s.g.position.y=s.y+Math.sin(clock*1.3+s.ph)*.08}
    for(const s of sheets){if(s.got)continue;s.g.rotation.y=clock*1.6;s.g.position.y=s.y+Math.sin(clock*2.2+s.x)*.14}
    const ready=P.got>=NEED;micGlow.material.opacity=ready?.2+Math.sin(clock*4)*.05:.07;micGlow.material.color.setHex(ready?0xffd878:0x8ab8ff);micRing.material.opacity=ready?.55+Math.sin(clock*5)*.2:.18;micLight.intensity=ready?1.3:.4;micHead.material.emissive&&micHead.material.emissive.setHex(ready?0x886a20:0);
    const la=leaves.geometry.attributes.position;for(let i=0;i<NL;i++){let y=la.array[i*3+1]-dt*(1+(i%4)*.35);if(y<0){y=9+Math.random()*3;la.array[i*3]=P.x+(Math.random()-.5)*40;la.array[i*3+2]=P.z+(Math.random()-.5)*40}la.array[i*3+1]=y;la.array[i*3]+=Math.sin(clock*.8+lph[i])*dt*.8}la.needsUpdate=true;
    plight.position.set(P.x,P.y+3,P.z+.6);
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    const vx=(P.x-(P.px===undefined?P.x:P.px))/Math.max(dt,.001),vz=(P.z-(P.pz===undefined?P.z:P.pz))/Math.max(dt,.001);P.px=P.x;P.pz=P.z;
    const kk=Math.min(1,dt*3);lead.x+=(Math.max(-1,Math.min(1,vx*.12))-lead.x)*kk;lead.z+=(Math.max(-1.4,Math.min(1.4,vz*.16))-lead.z)*kk;
    camY+=(P.y*.75-camY)*Math.min(1,dt*3);
    const zoom=state==='sing'?Math.min(1,singT/2.5):0,tgx=P.x+lead.x,tgz=P.z+lead.z,kc=Math.min(1,dt*7);
    cam.position.x+=(tgx+sx-cam.position.x)*kc;cam.position.z+=(tgz+7-zoom*2.6-cam.position.z)*kc;cam.position.y=12+camY+sy-zoom*6.2;
    cam.lookAt(cam.position.x,.6+camY+zoom*1.2,cam.position.z-7+zoom*2.6);
    hpE.textContent='❤️'.repeat(Math.max(0,P.hp))+'🖤'.repeat(Math.max(0,4-Math.max(0,P.hp)));
    midE.textContent=state==='sing'?'🎤 ♪':(P.got>=NEED?'🎤 무대 가운데 마이크로! (Space)':'🎼 악보 '+P.got+' / '+NEED+(sheets.some(q=>!q.got&&q.hid&&Math.hypot(P.x-q.x,P.z-q.z)<9)?'  🔍 가까이에 숨은 악보!':''));
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[가수 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__singDbg={P,sheets,PIL,CHD,notes,waves,players,get state(){return state},get time(){return time},step,finish:(a,b)=>finish(a,b),blockedAt,floorAt,baseTop,cam,cleanup:()=>{cleanup()},
    collectAll(){for(const s of sheets)if(!s.got){s.got=true;s.g.visible=false;P.got++}}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="sgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sgs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
<radialGradient id="sgv" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<linearGradient id="sgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset=".6" stop-color="#1a1230"/><stop offset="1" stop-color="#241020"/></linearGradient></defs>
<rect width="800" height="600" fill="url(#sgb)"/>
<g fill="#fff" opacity=".7"><circle cx="90" cy="60" r="1.6"/><circle cx="210" cy="110" r="1.2"/><circle cx="330" cy="50" r="1.5"/><circle cx="470" cy="90" r="1.2"/><circle cx="560" cy="40" r="1.6"/><circle cx="730" cy="130" r="1.3"/><circle cx="150" cy="170" r="1.1"/></g>
<circle cx="610" cy="120" r="90" fill="#cfe0ff" opacity=".22" filter="url(#sgs)"/><circle cx="610" cy="120" r="50" fill="#fff4d6"/><circle cx="594" cy="108" r="9" fill="#e8dcb8" opacity=".6"/><circle cx="628" cy="136" r="6" fill="#e8dcb8" opacity=".5"/>
<g opacity=".9"><circle cx="40" cy="250" r="90" fill="#8a2a14"/><circle cx="120" cy="210" r="70" fill="#c4451c"/><circle cx="60" cy="330" r="80" fill="#e28a1f"/><circle cx="760" cy="240" r="95" fill="#8a2a14"/><circle cx="690" cy="205" r="65" fill="#e28a1f"/><circle cx="750" cy="330" r="80" fill="#c4451c"/></g>
<polygon points="400,60 290,430 510,430" fill="#ffd878" opacity=".13" filter="url(#sgs)"/>
<g fill="none" stroke="#4a5a88" stroke-width="2"><ellipse cx="400" cy="400" rx="330" ry="150" fill="#10142a"/><ellipse cx="400" cy="400" rx="285" ry="125" fill="#161a34"/><ellipse cx="400" cy="400" rx="240" ry="100" fill="#1c2040"/><ellipse cx="400" cy="400" rx="195" ry="76" fill="#222648"/></g>
<rect x="60" y="250" width="680" height="150" fill="#0a1022" opacity=".0"/>
<g fill="#7a86a8" opacity=".85"><rect x="96" y="268" width="16" height="70" rx="3"/><rect x="170" y="238" width="16" height="64" rx="3"/><rect x="620" y="238" width="16" height="64" rx="3"/><rect x="690" y="268" width="16" height="70" rx="3"/><rect x="250" y="222" width="14" height="50" rx="3" opacity=".7"/><rect x="540" y="222" width="14" height="50" rx="3" opacity=".7"/></g>
<ellipse cx="400" cy="440" rx="150" ry="38" fill="#3a2a22" stroke="#ffb347" stroke-width="2.5" filter="url(#sgl)"/><ellipse cx="400" cy="436" rx="150" ry="38" fill="#4a3326"/>
<g filter="url(#sgl)"><ellipse cx="400" cy="436" rx="70" ry="16" fill="none" stroke="#ffd878" stroke-width="2.4" opacity=".75"/></g>
<rect x="397" y="372" width="5" height="62" fill="#c0c4d0"/><circle cx="399.5" cy="368" r="9" fill="#30343e" stroke="#ffd878" stroke-width="2" filter="url(#sgl)"/>
<g opacity=".9" filter="url(#sgl)"><ellipse cx="400" cy="318" rx="34" ry="50" fill="#9ad0ff" opacity=".55"/><circle cx="400" cy="262" r="19" fill="#cfe8ff" opacity=".8"/><circle cx="392" cy="260" r="3.2" fill="#ff5a5a"/><circle cx="408" cy="260" r="3.2" fill="#ff5a5a"/><line x1="440" y1="296" x2="486" y2="240" stroke="#fff" stroke-width="3"/><circle cx="487" cy="239" r="5" fill="#ffe08a"/></g>
<g fill="#cfe0ff" opacity=".6" filter="url(#sgl)"><path d="M150,380 q0,-50 30,-50 q30,0 30,50 q-10,-10 -20,0 q-10,-10 -20,0 q-10,-10 -20,0 z"/><path d="M590,380 q0,-50 30,-50 q30,0 30,50 q-10,-10 -20,0 q-10,-10 -20,0 q-10,-10 -20,0 z"/><path d="M260,330 q0,-34 20,-34 q20,0 20,34 q-7,-7 -13,0 q-7,-7 -13,0 q-7,-7 -14,0 z" opacity=".7"/><path d="M500,330 q0,-34 20,-34 q20,0 20,34 q-7,-7 -13,0 q-7,-7 -13,0 q-7,-7 -14,0 z" opacity=".7"/></g>
<g fill="#0a1022"><circle cx="170" cy="354" r="3"/><circle cx="190" cy="354" r="3"/><circle cx="610" cy="354" r="3"/><circle cx="630" cy="354" r="3"/></g>
<g stroke="#9ad8ff" stroke-width="3" fill="#9ad8ff" filter="url(#sgl)" opacity=".9"><ellipse cx="72" cy="150" rx="11" ry="7" transform="rotate(-20 72 150)"/><line x1="81" y1="148" x2="81" y2="110"/><ellipse cx="742" cy="120" rx="11" ry="7" transform="rotate(-20 742 120)"/><line x1="751" y1="118" x2="751" y2="80"/><ellipse cx="60" cy="470" rx="10" ry="6" transform="rotate(-20 60 470)"/><line x1="68" y1="468" x2="68" y2="436"/></g>
<g fill="#ffb347" filter="url(#sgl)" opacity=".95"><rect x="330" y="470" width="30" height="38" rx="2" fill="#f3e6c0" stroke="#ffb347" stroke-width="2"/><rect x="340" y="478" width="10" height="2" fill="#4a3a28"/><rect x="340" y="486" width="10" height="2" fill="#4a3a28"/><rect x="340" y="494" width="10" height="2" fill="#4a3a28"/></g>
<g fill="#e2701f" opacity=".9"><ellipse cx="120" cy="450" rx="9" ry="4" transform="rotate(30 120 450)"/><ellipse cx="260" cy="520" rx="8" ry="3.5" transform="rotate(-20 260 520)"/><ellipse cx="560" cy="500" rx="9" ry="4" transform="rotate(40 560 500)"/><ellipse cx="690" cy="440" rx="8" ry="3.5" transform="rotate(-30 690 440)"/><ellipse cx="450" cy="545" rx="9" ry="4" transform="rotate(15 450 545)"/><ellipse cx="170" cy="150" rx="8" ry="3.5" transform="rotate(50 170 150)"/><ellipse cx="660" cy="320" rx="8" ry="3.5" transform="rotate(-40 660 320)"/></g>
<rect width="800" height="600" fill="url(#sgv)"/></svg></div><div class="ic" style="--a:#ffb347;--b:#6ad8ff"><div class="ihd"><span class="tag">GHOST ORCHESTRA</span><h2>🎤 가수 게임</h2></div><p class="lead">폐극장의 <b>유령 오케스트라</b>를 피해 악보 10장을 모아라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>Space</b> 점프</span></li><li><i>2</i><span>날아오는 음표와 활 충격파는 점프로 넘는다</span></li><li><i>3</i><span>박자에 솟는 발판을 타고 높은 악보까지 · 곳곳에 숨은 악보도 찾아라</span></li><li class="w"><i>!</i><span>악보를 다 모으면 무대 마이크 앞에서 <b>Space</b> · 목숨 ❤️ 4개</span></li></ul></div>`,'▶ 시작',()=>{startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_singer={title:'가수 게임',run};
})();
