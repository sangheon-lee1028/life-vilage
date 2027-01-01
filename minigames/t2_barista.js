/* ===== ☕ 바리스타 게임 — 카페 오픈 첫날, 챔피언 도전 (직업별 미니게임 · 바리스타) =====
 * ① 로스팅(색 맞춰 K) ② 탬핑(WASD 수평 + K) · 추출(K) ③ 라떼아트(WASD 로 우유를 부어 하트·별) ④ 손님 러시(음료 배달) → 시상식.
 * 시간 제한 없음, 점프 없음. 실수 = 덜/과 로스팅 · 기울어진 탬핑 · 과추출 · 음료 쏟기 / 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgBar{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgBar canvas.main{display:block;width:100%;height:100%}
#mgBar .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgBar .hud b{font-size:20px;white-space:nowrap}
#mgBar .hud .mid{text-align:center;font-size:17px}
#mgBar .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgBar .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgBar .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgBar .bar.f i{background:#7ed957}


#mgBar .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgBar .msg.on{opacity:1}
#mgBar .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgBar .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgBar .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgBar .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgBar .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgBar .ov b{font-weight:800;color:#fff3b0}
#mgBar .ov .keys{font-size:15px;color:#ffe9a8}
#mgBar .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgBar .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgBar .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgBar .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgBar .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgBar .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgBar .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgBar .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgBar .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgBar .ic ul.rl li.w{border-left-color:#ff5a48}
#mgBar .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgBar .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgBar .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgBar .ov{padding:20px 16px 44px}#mgBar .ic{gap:10px;padding:26px 22px 22px}#mgBar .ic h2{font-size:34px}#mgBar .ic p.lead{font-size:18px;line-height:1.4}#mgBar .ic ul.rl{gap:6px}#mgBar .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgBar .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgBar .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgBar .ic h2{font-size:36px}#mgBar .ic ul.rl li{font-size:16px}}
#mgBar .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgBar .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgBar .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgBar .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgBar .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgBar .bar{height:5px;margin-top:2px}#mgBar .hud b{font-size:16px}}
@media (pointer:coarse){#mgBar .stick{display:block}#mgBar .btn{display:flex}}







#mgBar canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgBar .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBar .radio.on{opacity:1}
#mgBar .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgBar .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgBar .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgBar .radio{top:36px;font-size:11.5px}#mgBar canvas.map{top:34px;width:90px;height:58px}#mgBar .hud b{font-size:16px}}

#mgBar .ov{background:rgba(6,10,6,.94)}
#mgBar .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgBar .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgBar .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgBar .ic ul.rl li b{color:#ffe27a}
#mgBar .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgBar .ic p.lead{font-size:20px}#mgBar .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgBar .ic ul.rl li{font-size:16px}}
#mgBar canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgBar .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBar .fade.on{opacity:.85}
#mgBar .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgBar .bigmsg.on{opacity:1;transform:scale(1)}
#mgBar .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgBar .gauge.on{display:block}
#mgBar .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgBar .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgBar .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgBar .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgBar .msg{font-size:28px;color:#fff}
#mgBar .hud b{font-size:22px}
@media (max-width:600px){#mgBar .bigmsg{font-size:44px}}
`;
const CSS2=`#mgBar{background:#24150c}
#mgBar .flashw{position:absolute;inset:0;background:#fff6c8;opacity:0;pointer-events:none}
#mgBar .hud .mid{background:#1a0c04c8;border-radius:12px;padding:3px 14px}
#mgBar .obj{position:absolute;left:50%;top:56px;transform:translateX(-50%);width:min(560px,92vw);box-sizing:border-box;text-align:center;font:900 21px 'Noto Sans KR',sans-serif;text-shadow:0 2px 6px #000;background:#1a0c04c0;border:2px solid #ffc080;border-radius:16px;padding:9px 14px;pointer-events:none;display:none;word-break:keep-all;line-height:1.45}
#mgBar .obj.on{display:block}#mgBar .obj small{display:block;font-size:14px;color:#ffd9a8;font-weight:700}
#mgBar .gau{position:absolute;left:50%;bottom:max(26px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(560px,88vw);pointer-events:none;display:none;font:900 15px 'Noto Sans KR',sans-serif;text-align:center;text-shadow:0 2px 4px #000}
#mgBar .gau.on{display:block}#mgBar .gau .tr{position:relative;height:30px;border-radius:15px;border:3px solid #fff;overflow:hidden;margin-top:5px}
#mgBar .gau .z{position:absolute;top:0;bottom:0;border:3px solid #ffe27a;box-sizing:border-box;background:#ffe27a55;box-shadow:0 0 12px #ffe27a}
#mgBar .gau .n{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#fff;box-shadow:0 0 8px #000}
#mgBar .sg{position:absolute;left:50%;bottom:calc(max(26px,env(safe-area-inset-bottom)) + 68px);transform:translateX(-50%);width:min(380px,70vw);pointer-events:none;display:none;font:800 13px 'Noto Sans KR',sans-serif;text-align:center;text-shadow:0 2px 4px #000}#mgBar .sg.on{display:block}#mgBar .sg div{height:14px;border-radius:7px;border:2px solid #fff;background:#000a;overflow:hidden;margin-top:3px}#mgBar .sg u{display:block;height:100%;width:0;background:#e8a040;text-decoration:none}#mgBar .sg.hot u{background:#ff4a3a}#mgBar .sg.hot span{color:#ff9a8a}
#mgBar .lv{position:absolute;right:max(16px,3vw);top:45%;width:150px;height:150px;margin-top:-75px;border-radius:50%;background:#10200fcc;border:4px solid #fff;pointer-events:none;display:none}
#mgBar .lv.on{display:block}#mgBar .lv:after{content:'';position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;border:3px dashed #ffe27a}
#mgBar .lv i{position:absolute;width:34px;height:34px;margin:-17px;border-radius:50%;background:#8aff7a;box-shadow:0 0 12px #8aff7a}#mgBar .lv.off i{background:#ff8a5a;box-shadow:0 0 12px #ff8a5a}
#mgBar .stars{position:absolute;left:0;right:0;bottom:4%;text-align:center;font-size:52px;letter-spacing:6px;color:#ffd447;text-shadow:0 0 18px #ff9a2a,0 4px 0 #7a3a00;pointer-events:none;display:none}#mgBar .stars.on{display:block}
#mgBar .stars small{display:block;font:800 18px 'Noto Sans KR',sans-serif;color:#fff;letter-spacing:0;text-shadow:0 2px 5px #000}
#mgBar .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff3e0;background:#26140a;border:2px solid #ffc080;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgBar .rep b{color:#ffe27a}
@media (pointer:coarse){#mgBar .gau{bottom:176px}#mgBar .sg{bottom:244px}#mgBar .lv{top:auto;bottom:168px;margin:0;width:110px;height:110px}#mgBar .stars{bottom:24%}}
@media (max-width:600px){#mgBar .obj{font-size:16px;top:98px}#mgBar .stars{font-size:38px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const BATCH=[{n:'에티오피아 · 약배전',lo:43,hi:52,sp:19,st:.55},{n:'콜롬비아 · 중배전',lo:60,hi:68,sp:23,st:.65},{n:'수마트라 · 강배전',lo:76,hi:83,sp:27,st:.75}];
const STOPS=[[0,0x8aa850],[25,0xc8c060],[47,0xc08a48],[64,0x8a4e24],[80,0x4a2812],[100,0x100804]];
const DRINKS=[{n:'아메리카노',c:0x4a2408,e:'☕'},{n:'카페라떼',c:0xf0d8b0,e:'🥛'},{n:'딸기에이드',c:0xff5a7a,e:'🍓'}];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgBarCss')){const s=document.createElement('style');s.id='mgBarCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgBar';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a180e);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xfff0dc,0x5a3a28,.92));const sun=new THREE.DirectionalLight(0xffe4c0,.55);sun.position.set(-5,14,9);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||20),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,9),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const floorP=(w,d,mt,par,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mt);m.rotation.x=-Math.PI/2;m.position.z=z||0;par.add(m);return m};
  const soft=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const puff=(col,add)=>new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:col,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndGood=()=>[523,659,784].forEach((f,i)=>tone(f,f,.4,'triangle',.12,i*.06));
  const sndBad=()=>{tone(220,90,.35,'sawtooth',.16);tone(233,95,.35,'sawtooth',.1)};
  const sndWin=()=>[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,f,.8,'sine',.13,i*.12));
  const sndCrack=()=>tone(rnd(900,2200),200,.03,'square',.05);
  const sndPop=()=>tone(700,1400,.12,'sine',.16);
  const sndThud=()=>tone(160,60,.2,'sine',.3);
  const sndPour=()=>tone(rnd(260,520),rnd(200,420),.09,'sine',.025);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{if(p&&p.p)try{W3.pose&&W3.pose(p.p,n,t)}catch(e){}};
  function actor(o,h){const g=new THREE.Group(),p=person(o);if(p){const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(h/Math.max(1.2,b.max.y-b.min.y));g.add(p.g)}else{BX(.6,1.2,.4,M((o.outfit&&o.outfit.top)||0x888888),0,.9,0,g);BX(.5,.5,.5,M(0xffdcc0),0,1.8,0,g)}return{g,p}}
  const outfit=(top,bottom,o)=>Object.assign({top,jacket:null,tie:null,bottom,shoe:0x1a1a1a},o||{});
  const myOpt={male,age:Math.max(22,Math.min(50,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'바리스타',noProp:true,outfit:Object.assign({},SS.outfit||{})};
  function me(h,par){const a=actor(myOpt,h);if(!(a.p&&a.p.costume))BX(h*.2,h*.3,.05,M(0x3a6a4a),0,h*.42,h*.12,a.g);par.add(a.g);return a}

  /* ---- 카페 배경 ---- */
  const wallTex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#9a5a3e';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let k=0;k<11;k++){g.fillStyle=`hsl(${14+Math.random()*10},${38+Math.random()*12}%,${32+Math.random()*10}%)`;g.fillRect(k*52-(r%2?26:0)+2,r*16+2,48,12)}g.fillStyle='#20100a';g.fillRect(150,20,212,62);g.strokeStyle='#e8c890';g.lineWidth=4;g.strokeRect(154,24,204,54);g.fillStyle='#ffe2b0';g.font='900 30px sans-serif';g.textAlign='center';g.fillText('CAFE VILLAGE',256,62)});
  /* 카페 꾸밈: 마룻바닥 · 선반 · 창 · 칠판 · 화분 */
  const plankT=canvasTex(1024,720,(g,w,h)=>{for(let y=0,r=0;y<h;y+=36,r++){for(let x=-(r*113%220);x<w;x+=220){g.fillStyle=['#7a4e30','#8a5a38','#6e4428'][(r+(x/220|0)+3)%3];g.fillRect(x,y,218,34);g.fillStyle='rgba(255,220,170,.14)';g.fillRect(x,y,218,3)}g.fillStyle='rgba(20,8,4,.5)';g.fillRect(0,y+34,w,2)}});
  const winT=canvasTex(240,220,(g,w,h)=>{g.fillStyle='#3a2014';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffc890');gr.addColorStop(1,'#ffe8c0');g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);g.fillStyle='#b87a6a';for(let i=0;i<6;i++){const bh=50+i*41%60;g.fillRect(12+i*36,h-12-bh,32,bh)}g.fillStyle='#fff2d0';for(let i=0;i<12;i++)g.fillRect(20+i*18,h-50+(i%3)*8,7,9);g.fillStyle='#3a2014';g.fillRect(w/2-5,8,10,h-16);g.fillRect(8,h*.42,w-16,8)});
  const menuT=canvasTex(260,200,(g,w,h)=>{g.fillStyle='#8a5a30';g.fillRect(0,0,w,h);g.fillStyle='#1e2a24';g.fillRect(9,9,w-18,h-18);g.fillStyle='#fff4dc';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText('MENU',w/2,40);g.font='17px sans-serif';[['에스프레소','3,000'],['아메리카노','3,500'],['카페라떼','4,200'],['바닐라라떼','4,800'],['핸드드립','5,500']].forEach(([a,b],i)=>{g.textAlign='left';g.fillText(a,28,72+i*25);g.textAlign='right';g.fillText(b,w-28,72+i*25)})});
  function cafeDress(g){const pic=(w,h,map,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map}));m.position.set(x,y,z);g.add(m)};
    const f=new THREE.Mesh(new THREE.PlaneGeometry(34,24),new THREE.MeshLambertMaterial({map:plankT}));f.rotation.x=-Math.PI/2;f.position.set(0,.03,4);g.add(f);
    BX(34,1.5,.2,M(0x4a2e1e),0,.75,-6.85,g);BX(34,.16,.34,M(0xc8a878),0,1.56,-6.8,g);for(let x=-15;x<=15;x+=1.6)BX(.1,1.2,.06,M(0x6a4430),x,.72,-6.72,g);
    pic(3.4,3.1,winT,-11,4.4,-6.9);pic(3.4,3.1,winT,11,4.4,-6.9);pic(3.2,2.4,menuT,6.4,5.2,-6.9);
    for(const y of[3.2,4.9]){BX(4.4,.12,.6,M(0xb8885a),-6.2,y,-6.65,g);for(let i=0;i<7;i++){const x=-8+i*.62,k=(i+(y>4?2:0))%4;if(k<2){CY(.22,.22,.6,M(k?0x5a2e18:0x9a6a3a),x,y+.36,-6.65,g,12);CY(.23,.23,.1,M(0xd8c8a8),x,y+.7,-6.65,g,12)}else if(k===2){CY(.2,.15,.28,M(0xfff4e8),x,y+.2,-6.65,g,12);CY(.2,.15,.28,M(0xe8b0a0),x,y+.5,-6.65,g,12)}else BX(.4,.66,.34,M(0x2f5a48),x,y+.39,-6.65,g)}}
    BX(3.4,.12,.6,M(0xb8885a),6.4,3.2,-6.65,g);for(let i=0;i<5;i++){CY(.2,.16,.26,M([0xd86a5a,0xfff4e8,0x5a8ac8][i%3]),5.2+i*.6,3.4,-6.65,g,12)}
    for(const x of[-8.8,8.8]){CY(.5,.38,.9,M(0xc8764a),x,.45,-5.8,g,14);for(let i=0;i<9;i++)SP(.42-i*.02,M([0x3a7a40,0x4a9a4a,0x2f6a36][i%3]),x+((i%3)-1)*.34,1.15+i*.17,-5.8+((i%2)-.5)*.3,g)}}
  function room(ox,w){const g=new THREE.Group();g.position.set(ox,0,0);g.visible=false;scene.add(g);const b=new THREE.Mesh(new THREE.PlaneGeometry(w||34,17),MB(0xffffff,{map:wallTex}));b.position.set(0,6.5,-7);g.add(b);floorP(w||34,24,M(0x8a6240),g,4);cafeDress(g);
    for(const x of[-5,0,5]){BX(.04,2,.04,M(0x222222),x,9,-4,g);const l=puff(0xffd080,true);l.position.set(x,7.8,-4);l.scale.setScalar(2.6);g.add(l)}return g}

  /* ① 로스팅 */
  const R1=room(0);let beanMat=M(0x8aa850);
  const drum=new THREE.Group();drum.position.set(0,2.6,-1);R1.add(drum);
  {const shell=new THREE.Mesh(new THREE.CylinderGeometry(2,2,1.6,32,1,true),M(0x70747c,{side:THREE.DoubleSide}));shell.rotation.x=Math.PI/2;drum.add(shell);const back=new THREE.Mesh(new THREE.CircleGeometry(2,32),M(0x33261e));back.position.z=-.75;drum.add(back);const rim=new THREE.Mesh(new THREE.TorusGeometry(2,.16,8,36),M(0xc8a040,{emissive:0x3a2800}));rim.position.z=.8;drum.add(rim)}
  BX(4.6,.7,2.2,M(0x3a2a20),0,.35,-1,R1);const fire=[...Array(9)].map((_,i)=>{const s=puff([0xff7a10,0xffc030][i%2],true);s.position.set((i-4)*.42,.75,.1);R1.add(s);return s});
  CY(.5,.9,1,M(0x70747c),0,5.1,-1,R1);
  const beans=[...Array(90)].map(()=>{const m=SP(.15,beanMat,0,0,0,drum);m.scale.set(1.25,.85,.9);return{m,a:rnd(0,6.3),r:rnd(.1,1.7),z:rnd(-.55,.55),ph:rnd(0,9)}});
  const tray=new THREE.Group();tray.position.set(3.7,0,1);R1.add(tray);CY(1.3,1.3,.2,M(0xa8b4bc),0,.8,0,tray);CY(.1,.1,.8,M(0x555a60),0,.4,0,tray);
  const tbeans=[...Array(60)].map(()=>{const a=rnd(0,6.3),r=Math.sqrt(Math.random())*1.15,m=SP(.13,beanMat,Math.cos(a)*r,.98,Math.sin(a)*r,tray);m.visible=false;return m});
  const smoke=[...Array(14)].map((_,i)=>{const s=puff(0xd8d0c8);R1.add(s);return{s,ph:i/14,x:rnd(-.6,.6)}});
  const me1=me(3.1,R1);me1.g.position.set(-3.9,0,.6);me1.g.rotation.y=.7;

  /* ② 탬핑 · 추출 */
  const R2=room(60);
  BX(12,1.2,3.4,M(0x5a3a26),0,.6,-.4,R2);BX(12.3,.16,3.6,M(0xd8c8a8),0,1.28,-.4,R2);
  const pf=new THREE.Group();pf.position.set(0,1.36,.1);R2.add(pf);{CY(1.25,1.15,.6,M(0xc8ccd4),0,.3,0,pf,28);CY(1.1,1.1,.06,M(0x4a2a14),0,.62,0,pf,28);BX(2,.26,.34,M(0x17110d),2,.3,0,pf)}
  const tamper=new THREE.Group();tamper.position.set(0,2.55,.1);R2.add(tamper);{CY(.98,.98,.34,M(0xb8bcc4),0,0,0,tamper,28);CY(.22,.3,.55,M(0x8a5a2a),0,.45,0,tamper);SP(.42,M(0x8a5a2a),0,.95,0,tamper)}
  const mach=new THREE.Group();mach.position.set(0,1.36,-1);R2.add(mach);{BX(4.4,2.6,1.2,M(0xb82a2a),0,1.9,-.4,mach);BX(4.6,.24,1.5,M(0xd8dce0),0,3.3,-.25,mach);BX(1.7,.5,1.1,M(0xc8ccd4),0,1.8,.55,mach);for(const x of[-.3,.3])CY(.09,.09,.3,M(0x8a8e96),x,1.45,.9,mach);for(const x of[-1.6,1.6])CY(.26,.26,.1,MB(0xfff6e0),x,2.6,.25,mach).rotation.x=Math.PI/2;BX(3,.12,1.4,M(0x60646c),0,.06,.8,mach)}
  const cup=new THREE.Group();cup.position.set(0,1.5,-.1);R2.add(cup);{const w=new THREE.Mesh(new THREE.CylinderGeometry(.62,.48,.95,24,1,true),M(0xffffff,{transparent:true,opacity:.35,side:THREE.DoubleSide}));w.position.y=.48;cup.add(w);const r=new THREE.Mesh(new THREE.TorusGeometry(.62,.045,8,28),M(0xffffff));r.rotation.x=Math.PI/2;r.position.y=.96;cup.add(r)}
  const liq=CY(.54,.46,1,M(0x3a1a06),0,.5,0,cup,24),crema=CY(.555,.555,.08,M(0xd89a50,{emissive:0x3a2000}),0,.5,0,cup,24);
  const streams=[-.3,.3].map(x=>CY(.045,.03,1,MB(0x7a4014),x,2.3,-.1,R2,8));
  const me2=me(3.1,R2);me2.g.position.set(-3.9,0,-2.9);me2.g.rotation.y=.45;

  /* ③ 라떼아트 */
  const R3=new THREE.Group();R3.position.set(120,0,0);R3.visible=false;scene.add(R3);
  floorP(40,30,M(0x6a4428),R3).position.y=-.6;CY(4.3,4.3,.2,M(0xf4ead8),0,-.45,0,R3,48);
  {const w=new THREE.Mesh(new THREE.CylinderGeometry(3.3,2.7,1,48,1,true),M(0xfdfaf4,{side:THREE.DoubleSide}));w.position.y=.1;R3.add(w);const r=new THREE.Mesh(new THREE.TorusGeometry(3.3,.14,10,56),M(0xfdfaf4));r.rotation.x=Math.PI/2;r.position.y=.6;R3.add(r);const h=new THREE.Mesh(new THREE.TorusGeometry(.8,.24,10,24),M(0xfdfaf4));h.rotation.x=Math.PI/2;h.position.set(3.9,.2,0);R3.add(h)}
  const artC=document.createElement('canvas');artC.width=artC.height=512;const artG=artC.getContext('2d'),artT=new THREE.CanvasTexture(artC);
  const art=new THREE.Mesh(new THREE.CircleGeometry(3.2,56),MB(0xffffff,{map:artT}));art.rotation.x=-Math.PI/2;art.position.y=.42;R3.add(art);
  const pitcher=new THREE.Group();R3.add(pitcher);{const b=new THREE.Group();b.position.set(.9,1.6,0);b.rotation.z=.75;pitcher.add(b);CY(.55,.68,1.3,M(0xc8ccd4),0,0,0,b);const h=new THREE.Mesh(new THREE.TorusGeometry(.4,.09,8,18),M(0x9a9ea8));h.position.set(.75,0,0);b.add(h)}
  const milk=CY(.07,.05,1.1,MB(0xffffff),0,.95,0,pitcher,8);
  const tip=new THREE.Mesh(new THREE.RingGeometry(.3,.4,24),MB(0x7affb0,{transparent:true,opacity:.95,depthTest:false}));tip.rotation.x=-Math.PI/2;tip.position.y=.5;tip.renderOrder=8;pitcher.add(tip);
  const dotG=new THREE.Group();R3.add(dotG);

  /* ④ 손님 러시 */
  const R4=new THREE.Group();R4.position.set(180,0,0);R4.visible=false;scene.add(R4);
  floorP(22,14,M(0x9a7048),R4);for(let x=-10;x<=10;x+=1.6)BX(.05,.02,14,M(0x7a5434),x,.01,0,R4);
  BX(22,2.6,.3,M(0x8a4e34),0,1.3,-6.4,R4);BX(14,1.1,1.1,M(0x5a3a26),0,.55,-5,R4);BX(14.3,.14,1.3,M(0xd8c8a8),0,1.17,-5,R4);
  const stations=DRINKS.map((d,i)=>{const x=(i-1)*4.6,g=new THREE.Group();g.position.set(x,1.24,-5);R4.add(g);BX(1.5,1.1,.8,M([0xb82a2a,0x3a7ab8,0x4a9a5a][i]),0,.55,-.1,g);cupModel(d.c,g,0,0,.5,.8);const s=sprTxt(d.e+' '+d.n,'#fff',3);s.position.set(0,2,0);g.add(s);const pad=new THREE.Mesh(new THREE.RingGeometry(.7,.95,28),MB(0xffe27a,{transparent:true,opacity:.7}));pad.rotation.x=-Math.PI/2;pad.position.set(x,.04,-3.5);R4.add(pad);return{x,pad}});
  function cupModel(col,par,x,y,z,s){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);CY(.34,.26,.6,M(0xffffff,{transparent:true,opacity:.55}),0,.3,0,g,16);CY(.3,.24,.46,M(col),0,.26,0,g,16);BX(.05,.5,.05,M(0x222222),.12,.68,0,g).rotation.z=-.25;return g}
  function sprTxt(t,col,w){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,80,(g,W,H)=>{g.fillStyle='rgba(30,14,6,.9)';g.fillRect(4,8,W-8,H-16);g.strokeStyle='#ffc080';g.lineWidth=4;g.strokeRect(4,8,W-8,H-16);g.fillStyle=col;g.textAlign='center';g.font='bold 34px "Noto Sans KR",sans-serif';g.fillText(t,W/2,53)}),transparent:true,depthTest:false}));s.scale.set(w,w*.3125,1);s.renderOrder=9;return s}
  const CUSTO=[[-7,.4,{male:false,age:26,skin:0xffdcc0,hair:0x3a2014,outfit:outfit(0xe84a7a,0x3a3a5a)}],[-3.6,3,{male:true,age:44,skin:0xe6b48c,hair:0x151515,outfit:outfit(0x2a6ac8,0x22222a)}],[0,.6,{male:false,age:68,skin:0xf2c9a8,hair:0xd8d8d8,outfit:outfit(0x8a5ac0,0x4a3a3a)}],[3.6,3.2,{male:true,age:19,skin:0xffdcc0,hair:0x4a2a10,outfit:outfit(0x3aa06a,0x2a2a3a)}],[7,.4,{male:false,age:33,skin:0xe6b48c,hair:0x1a1410,outfit:outfit(0xd8a020,0x3a2a2a)}]];
  const custs=CUSTO.map(([x,z,o],i)=>{CY(.85,.85,.1,M(0xe8d8b8),x+1.15,.9,z,R4);CY(.1,.14,.9,M(0x4a3020),x+1.15,.45,z,R4,10);const a=actor(o,2.2);a.g.position.set(x,0,z);R4.add(a.g);const mug=cupModel(0x4a2408,R4,x+1.15,.95,z,.9);mug.visible=false;return{a,x,z,mug,bub:null,want:0,done:false}});
  const kid=actor({male:true,age:7,skin:0xffdcc0,hair:0x2a1a10,outfit:outfit(0xff8a2a,0x3a5ac8)},1.5);R4.add(kid.g);
  const cat=new THREE.Group();R4.add(cat);{BX(.95,.42,.42,M(0xe89a40),0,.4,0,cat);BX(.4,.38,.4,M(0xe89a40),.6,.62,0,cat);for(const z of[-.12,.12])BX(.1,.18,.1,M(0xe89a40),.62,.88,z,cat);BX(.6,.09,.09,M(0xc87a28),-.65,.66,0,cat).rotation.z=-.7;for(const x of[-.3,.3])for(const z of[-.13,.13])BX(.1,.24,.1,M(0xc87a28),x,.12,z,cat)}
  const me4=me(2.3,R4);const held=new THREE.Group();R4.add(held);

  /* ⑤ 시상 */
  const R5=room(240,38);
  CY(1.8,2,.7,M(0xffc830,{emissive:0x4a3000}),0,.35,0,R5,28);
  const me5=me(3,R5);me5.g.position.set(0,.7,0);
  const trophy=new THREE.Group();trophy.position.set(0,4.6,.3);R5.add(trophy);{const gm=M(0xffc830,{emissive:0x7a5200});CY(.5,.2,.65,gm,0,.3,0,trophy);CY(.08,.08,.4,gm,0,-.15,0,trophy,8);BX(.65,.14,.65,M(0x22222a),0,-.4,0,trophy);for(const x of[-.55,.55]){const t=new THREE.Mesh(new THREE.TorusGeometry(.18,.05,8,14),gm);t.position.set(x,.35,0);trophy.add(t)}}
  const photo=new THREE.Mesh(new THREE.PlaneGeometry(3,3),MB(0xffffff,{map:artT}));photo.position.set(-4.4,3.6,-2);R5.add(photo);const frame=BX(3.3,3.3,.1,M(0xc8a040,{emissive:0x3a2800}),-4.4,3.6,-2.1,R5);
  const judge=actor({male:true,age:58,skin:0xf2c9a8,hair:0xc8c8c8,outfit:outfit(0xf4f4f4,0x22222a,{jacket:0x22222a,tie:0xc82a2a})},2.7);judge.g.position.set(3.4,0,.6);judge.g.rotation.y=-.45;R5.add(judge.g);
  const fans=CUSTO.slice(0,4).map(([, ,o],i)=>{const a=actor(o,2.1);a.g.position.set([-5.6,-3,5.6,4.6][i],0,[1.6,2.8,2,-1.6][i]);a.g.rotation.y=[.4,.2,-.4,-.3][i];R5.add(a.g);return a});

  /* ---- 화면 ---- */
  const el=(c,h)=>{const e=document.createElement('div');e.className=c;if(h)e.innerHTML=h;wrap.appendChild(e);return e};
  const vig=el('vig'),flashE=el('flashw'),dmg=el('dmg');
  const hud=el('hud','<b class="hp"></b><div class="mid"></div><b class="rt"></b>');const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const obj=el('obj'),gau=el('gau','<span></span><div class="tr"><div class="z"></div><div class="n"></div></div>'),gLab=gau.querySelector('span'),gTr=gau.querySelector('.tr'),gZ=gau.querySelector('.z'),gN=gau.querySelector('.n');
  const sg=el('sg','<span></span><div><u></u></div>'),sgL=sg.querySelector('span'),sgU=sg.querySelector('u');
  const lv=el('lv','<i></i>'),lvI=lv.firstChild,stars=el('stars'),msg=el('msg'),big=el('bigmsg');
  let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.6};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.3};
  const html=(e,t)=>{if(e._h!==t){e._h=t;e.innerHTML=t}};
  const show=(e,on)=>e.classList.toggle('on',!!on);
  const fx=[];const spk=(x,y,z,n,cols,sp)=>{for(let i=0;i<n;i++){const m=BX(.12,.12,.05,MB(cols[i%cols.length],{transparent:true}),x,y,z);fx.push({m,vx:rnd(-1,1)*sp,vy:rnd(1,6),vz:rnd(-1,1)*sp*.5,life:rnd(.6,1.5)})}};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(h,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=h+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',ph='roast',T=0,clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,G=null,perfects=0,spills=0,served=0,joyHeld=false,resultShown=false;
  function err(why){mist++;fadeDmg=.5;shake=.3;sndBad();say(why+' (실수 +1)',1.8)}
  function beanColor(v){v=clamp(v,0,100);for(let i=1;i<STOPS.length;i++)if(v<=STOPS[i][0]){const a=STOPS[i-1],b=STOPS[i];return new THREE.Color(a[1]).lerp(new THREE.Color(b[1]),(v-a[0])/(b[0]-a[0]))}return new THREE.Color(STOPS[STOPS.length-1][1])}
  const STAGE={roast:[1,'원두 로스팅'],tamp:[2,'에스프레소 내리기'],pull:[2,'에스프레소 내리기'],art:[3,'라떼아트'],rush:[4,'오픈 첫날 손님 러시'],award:[4,'바리스타 챔피언']};
  function setPhase(p){ph=p;T=0;R1.visible=p==='roast';R2.visible=p==='tamp'||p==='pull';R3.visible=p==='art';R4.visible=p==='rush';R5.visible=p==='award';
    const s=p==='tamp'||p==='pull';[obj,gau,lv,stars].forEach(e=>show(e,false));
    if(p==='roast'){G={i:0,v:0,out:0,fill:0,crack:0,drop:0,st:0,dir:'',spin:0,surge:0};tbeans.forEach(m=>m.visible=false);beanMat.color.copy(beanColor(0))}
    else if(p==='tamp'){G={x:.7,y:-.5,n:0,press:0,wait:0}}
    else if(p==='pull'){G={on:false,v:0,done:0}}
    else if(p==='art'){G={i:0,x:0,z:2.6,pts:[],done:0,last:null};setArt(0)}
    else if(p==='rush'){G={x:1.8,z:1.6,vx:0,vz:0,hd:Math.PI,held:-1,inv:0,done:0};served=0;const wants=[0,1,2,1,0].sort(()=>Math.random()-.5);custs.forEach((c,i)=>{c.done=false;c.want=wants[i];c.mug.visible=false;if(c.bub)R4.remove(c.bub);c.bub=sprTxt(DRINKS[c.want].e+' '+DRINKS[c.want].n,'#fff',2.7);c.bub.position.set(c.x,3,c.z);R4.add(c.bub)});setHeld(-1)}
    gTr.style.background=p==='roast'?'linear-gradient(90deg,#8aa850,#c8c060 25%,#c08a48 47%,#8a4e24 64%,#4a2812 80%,#100804)':'linear-gradient(90deg,#1a0c04,#5a2c0c 50%,#d89a50 80%,#f4e0c0)';
    shout(['','☕ 1단계 · 로스팅','☕ 2단계 · 에스프레소','🎨 3단계 · 라떼아트','🏃 4단계 · 손님 러시'][p==='pull'?0:p==='award'?0:STAGE[p][0]]||(p==='pull'?'추출 시작 준비!':'🏆 바리스타 챔피언!'),1.5)}
  function setHeld(i){if(G)G.held=i;while(held.children.length)held.remove(held.children[0]);if(i>=0)cupModel(DRINKS[i].c,held,0,0,0,1.15)}

  /* 라떼아트 도안 */
  const SHAPES=[{n:'하트',pts:()=>[...Array(24)].map((_,i)=>{const t=Math.PI+i/24*Math.PI*2;return[16*Math.sin(t)**3/8,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/8]})},
    {n:'별',pts:()=>{const v=[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.95:2.35;return[Math.cos(a)*r,Math.sin(a)*r+.15]});const out=[];for(let i=0;i<10;i++){const p=v[i],q=v[(i+1)%10];for(let k=0;k<3;k++)out.push([p[0]+(q[0]-p[0])*k/3,p[1]+(q[1]-p[1])*k/3])}return out}}];
  const uv=(x,z)=>[(x/3.2+1)*256,(z/3.2+1)*256];
  function cremaBase(){const g=artG,r=g.createRadialGradient(256,256,20,256,256,256);r.addColorStop(0,'#c8823a');r.addColorStop(.75,'#a8622a');r.addColorStop(1,'#6a3814');g.fillStyle=r;g.fillRect(0,0,512,512);artT.needsUpdate=true}
  function foam(x,z,r){const[u,v]=uv(x,z);const g=artG,gr=g.createRadialGradient(u,v,1,u,v,r);gr.addColorStop(0,'rgba(255,250,240,.95)');gr.addColorStop(.7,'rgba(255,245,230,.75)');gr.addColorStop(1,'rgba(255,240,215,0)');g.fillStyle=gr;g.beginPath();g.arc(u,v,r,0,6.283);g.fill();artT.needsUpdate=true}
  function fillShape(pts){const g=artG;g.save();g.shadowColor='#fff8ec';g.shadowBlur=24;g.fillStyle='#fffaf0';g.strokeStyle='#fffaf0';g.lineWidth=22;g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>{const[u,v]=uv(p[0],p[1]);i?g.lineTo(u,v):g.moveTo(u,v)});g.closePath();g.fill();g.stroke();g.restore();artT.needsUpdate=true}
  function setArt(i){cremaBase();G.i=i;G.done=0;G.shape=SHAPES[i];while(dotG.children.length)dotG.remove(dotG.children[0]);G.pts=SHAPES[i].pts().map(p=>{const m=SP(.14,MB(0xffe27a,{transparent:true,opacity:.95}),p[0],.5,p[1],dotG);return{x:p[0],z:p[1],m,hit:false}})}

  /* ---- 입력 ---- */
  function stir(d){if(state!=='play'||ph!=='roast'||G.out||G.dir===d)return;G.dir=d;G.st=Math.max(0,G.st-.27);G.spin=d==='a'?1:-1;G.spin=Math.abs(G.spin);G.turn=(G.turn||0)+(d==='a'?.9:-.9);tone(d==='a'?240:300,180,.09,'triangle',.1)}
  function kdown(){
    if(state!=='play')return;
    if(ph==='roast'&&!G.out&&T>.8){const b=BATCH[G.i];if(G.v>=b.lo&&G.v<=b.hi){G.out=1;G.drop=0;const mid=Math.abs(G.v-(b.lo+b.hi)/2)<(b.hi-b.lo)*.22;if(mid)perfects++;sndGood();flashA=.35;shout(mid?'✨ 완벽한 배전!':'👍 잘 볶았어요!',1.2)}else{err(G.v<b.lo?'아직 덜 볶였어요':'너무 볶았어요 — 새 원두로');if(G.v>b.hi){G.v=0;G.st=0}}}
    else if(ph==='tamp'&&G.wait<=0&&T>.5){if(hyp(G.x,G.y)<.3){G.n++;G.press=.45;G.wait=.8;sndThud();shake=.15;spk(60,2.2,.1,12,[0x8a5a2a,0x5a3010],2);if(hyp(G.x,G.y)<.14){perfects++;say('✨ 완벽한 수평!',1)}else say('좋아요! '+G.n+' / 3',1);if(G.n>=3)G.fin=1.1}else{G.wait=.6;err('기울어진 채로 눌렀어요')}}
    else if(ph==='pull'&&!G.done&&T>.6){if(!G.on){G.on=true;sndPop()}else if(G.v>=72&&G.v<=88){G.done=1.6;if(G.v>=77&&G.v<=84)perfects++;sndGood();flashA=.35;shout('☕ 크레마 완벽!',1.3)}else if(G.v<72)err('아직 연해요 — 더 기다려요')}
    else if(ph==='art'&&!G.done)say('피처를 WASD 로 움직여 노란 점을 모두 지나가요',1.4)}
  const kmap={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'};
  const kd=e=>{const c=e.code,d=kmap[c];if(d){keys[d]=1;e.preventDefault();if(!e.repeat&&(d==='a'||d==='d'))stir(d)}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}};
  const ku=e=>{const d=kmap[e.code];if(d)keys[d]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=el('stick','<i></i>'),kb=el('btn k','K');
  const rs=document.createElement('button');rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:5px 10px;border-radius:14px;border:2px solid #fff8;background:#1a0c04cc;color:#fff;font:700 12px "Noto Sans KR",sans-serif;cursor:pointer';wrap.appendChild(rs);
  let rsT=0;function restartAsk(){if(state!=='play')return;if(rsT>0){rsT=0;startGame();return}rsT=2.6}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z]};

  function startGame(){mist=0;clock=0;end=null;perfects=spills=served=0;resultShown=false;fx.splice(0).forEach(f=>scene.remove(f.m));msg.classList.remove('on');state='play';setPhase('roast')}
  function finish(){state='win';setPhase('award');const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,spills,served,time:Math.round(clock)}};sndWin();flashA=.8}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(rsT>0)rsT-=dt;
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=9*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.rotation.x+=dt*6;f.m.material.opacity=clamp(f.life*1.6,0,1);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    if(state==='ready')return;
    T+=dt;
    if(state==='win'){if(Math.random()<.35)spk(240+rnd(-6,6),8,rnd(-2,2),4,[0xffd447,0xff4a8a,0x5ab0ff,0x5aff8a],2);
      if(T>5.5&&!resultShown){resultShown=true;const f=mist;overlay(`<h2>🏆 바리스타 챔피언!</h2><p>볶고, 내리고, 그리고, 나르기까지! 심사위원이 첫 모금에 엄지를 들었다. 카페 앞에 줄이 늘어선다.</p><div class="rep"><b>챔피언 기록</b><br>완벽 ${perfects}번 · 손님 ${served}명 대접 · 쏟음 ${spills}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${end.grade}</b> · ${end.score}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)}return}
    clock+=dt;const[ix,iz]=inDir();
    if(ph==='roast'){const b=BATCH[G.i];
      if(!G.out){if(T>.8){const was=G.v,flare=1+.45*Math.sin(clock*2.7)+.18*Math.sin(clock*6.1+1);G.surge=flare;G.v+=b.sp*flare*dt;G.st=Math.min(1,G.st+b.st*dt);G.spin=Math.max(0,G.spin-dt*3);const jx=Math.abs(joy.x)>.55?(joy.x<0?'a':'d'):'';if(jx&&jx!==G.jx)stir(jx);G.jx=jx;if(G.st>=1){err('원두가 눌어붙었어요 — A·D 로 저어 주세요');G.st=0;G.v=0;T=0}G.crack-=dt;if(G.v>36&&G.crack<=0){sndCrack();G.crack=rnd(.05,G.v>70?.14:.4)}if(was<b.lo&&G.v>=b.lo)sndPop();if(G.v>=100){err('원두가 새까맣게 탔어요 — 다시');G.v=0;G.st=0;T=0}}beanMat.color.copy(beanColor(G.v))}
      else{G.drop+=dt;tbeans.forEach((m,i)=>m.visible=i<G.drop*55);if(G.drop>1.8){if(G.i<2){G.i++;G.v=0;G.st=0;G.dir='';G.out=0;T=0;tbeans.forEach(m=>m.visible=false);beanMat.color.copy(beanColor(0))}else setPhase('tamp')}}}
    else if(ph==='tamp'){G.wait=Math.max(0,G.wait-dt);G.press=Math.max(0,G.press-dt);
      if(G.fin){G.fin-=dt;if(G.fin<=0)setPhase('pull')}
      else{const k=.75+G.n*.25;G.x+=(Math.sin(clock*1.3)*.22*k+Math.sin(clock*2.9+1)*.14*k+ix*1.15)*dt;G.y+=(Math.cos(clock*1.1+2)*.22*k+Math.sin(clock*2.3)*.14*k+iz*1.15)*dt;const L=hyp(G.x,G.y);if(L>1){G.x/=L;G.y/=L}}}
    else if(ph==='pull'){if(G.done){G.done-=dt;if(G.done<=0)setPhase('art')}
      else if(G.on){G.v+=17*dt;if(Math.random()<.3)sndPour();if(G.v>=100){err('너무 오래 내려 써졌어요 — 다시');G.v=0;G.on=false}}}
    else if(ph==='art'){if(G.done){G.done-=dt;if(Math.random()<.25)spk(120+rnd(-3,3),2,rnd(-2,2),3,[0xffe27a,0xffffff,0xff9ac0],2);if(G.done<=0){if(G.i===0){setArt(1);G.x=0;G.z=2.6;shout('이번엔 별!',1.2)}else setPhase('rush')}}
      else if(T>.5){G.x+=ix*3.4*dt;G.z+=iz*3.4*dt;const L=hyp(G.x,G.z);if(L>2.95){G.x*=2.95/L;G.z*=2.95/L}
        if(hyp(ix,iz)>.2){foam(G.x,G.z,15);if(Math.random()<.2)sndPour()}
        for(const p of G.pts)if(!p.hit&&hyp(p.x-G.x,p.z-G.z)<.42){p.hit=true;p.m.visible=false;foam(p.x,p.z,30);sndPop()}
        if(G.pts.every(p=>p.hit)){G.done=2.4;fillShape(G.pts.map(p=>[p.x,p.z]));flashA=.45;sndWin();shout('🎨 '+G.shape.n+' 라떼 완성!',1.8)}}}
    else if(ph==='rush')stepRush(dt,ix,iz)}
  function stepRush(dt,ix,iz){
    if(G.done){G.done-=dt;if(G.done<=0)finish();return}
    G.inv=Math.max(0,G.inv-dt);G.vx+=(ix*7-G.vx)*Math.min(1,dt*10);G.vz+=(iz*7-G.vz)*Math.min(1,dt*10);G.x=clamp(G.x+G.vx*dt,-9,9);G.z=clamp(G.z+G.vz*dt,-3.9,5);if(hyp(G.vx,G.vz)>.8)G.hd=Math.atan2(G.vx,G.vz);
    for(const c of custs){const dx=G.x-c.x,dz=G.z-c.z,d=hyp(dx,dz);if(d<.8&&d>.001){G.x=c.x+dx/d*.8;G.z=c.z+dz/d*.8}
      if(!c.done&&G.held>=0&&d<1.5){if(G.held===c.want){c.done=true;served++;c.mug.visible=true;c.mug.children[1].material=M(DRINKS[c.want].c);R4.remove(c.bub);c.bub=sprTxt('💖 맛있어!','#ffd9e8',2.3);c.bub.position.set(c.x,3,c.z);R4.add(c.bub);setHeld(-1);sndGood();spk(180+c.x,2.5,c.z,14,[0xff6a9a,0xffd447,0xffffff],3);if(served===5){G.done=2;shout('🎉 모두 대접 완료!',1.6);sndWin()}}else if(T>G.wrongT||!G.wrongT){G.wrongT=T+1.5;say('“제가 시킨 건 '+DRINKS[c.want].n+'예요!”',1.2)}}}
    stations.forEach((s,i)=>{if(G.held!==i&&G.z<-2.8&&Math.abs(G.x-s.x)<1.2){setHeld(i);sndPop();say(DRINKS[i].n+' 들었어요',.9)}});
    const kx=Math.sin(T*.85)*8.2,kz=1.9+Math.sin(T*1.7)*.5,cx=Math.sin(T*.6+2.5)*7.5,cz=-1.7+Math.cos(T*1.2)*.6;G.k=[kx,kz];G.c=[cx,cz];
    if(G.inv<=0&&T>2&&(hyp(G.x-kx,G.z-kz)<.8||hyp(G.x-cx,G.z-cz)<.75)){G.inv=1.8;const dr=G.held>=0;if(dr){spills++;spk(180+G.x,1.5,G.z,16,[DRINKS[G.held].c,0xffffff],3);setHeld(-1);err('부딪혀서 음료를 쏟았어요')}else{sndThud();shake=.2;say('조심! 부딪혔어요',1)}}}

  /* ---- 그리기 ---- */
  function setCam(x,y,z,lx,ly,lz){let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.3;sy=rnd(-1,1)*shake*.25}cam.position.set(x+sx,y+sy,z);cam.lookAt(lx+sx,ly+sy,lz)}
  function draw(){
    const t=performance.now()/1000,port=wrap.clientWidth<wrap.clientHeight,play=state==='play';
    if(ph==='roast'){const b=BATCH[G.i];
      beans.forEach(o=>{const a=o.a+(G.out?0:clock*2.6+(G.turn||0)),low=Math.sin(a+o.ph)*.3;o.m.position.set(Math.cos(a)*o.r,-Math.abs(Math.sin(a))*o.r*.9-.1+low*.3,o.z);o.m.rotation.set(a*2,a,o.ph);o.m.visible=G.out?o.ph/9>G.drop*.8:true});
      drum.position.x=G.out?0:Math.sin(t*26)*.02;fire.forEach((s,i)=>{const h=G.out?.15:(.5+.5*Math.abs(Math.sin(t*9+i*1.7)))*(G.surge||1);s.scale.set(.55,h*1.3,1)});
      const hot=G.out?0:clamp((G.v-30)/70,0,1);smoke.forEach(o=>{const u=(t*.6+o.ph)%1;o.s.position.set(o.x+u*o.x,4.2+u*3,-.4);o.s.scale.setScalar(.5+u*1.8);o.s.material.opacity=(1-u)*hot*.85;o.s.material.color.setHex(G.v>b.hi?0x555050:0xe8e0d8)});
      pose(me1,G.out?'cheers':'lift',t*(G.out?7:2.5));setCam(0,3.6,port?13.5:10,0,port?2.6:2.5,-1)}
    else if(ph==='tamp'||ph==='pull'){const tm=ph==='tamp';me2.g.position.x=port?-3.1:-3.9;tamper.visible=pf.visible=tm;mach.visible=cup.visible=!tm;streams.forEach(s=>s.visible=!tm&&G.on&&!G.done);
      if(tm){const down=G.press>0?Math.sin(G.press/.45*Math.PI)*.55:0;tamper.position.y=2.75-down-(G.fin?.0:0);tamper.rotation.set(G.y*.42,0,-G.x*.42);pose(me2,G.fin?'cheers':'lift',t*(G.fin?7:2));setCam(60,4.8,port?11:7.8,60,port?2.3:1.9,0)}
      else{const h=Math.max(.02,clamp(G.v/100,0,1)*.82);liq.scale.y=h;liq.position.y=h/2+.03;crema.position.y=h+.05;crema.visible=G.v>2;liq.visible=G.v>0;streams.forEach(s=>{s.scale.y=1.25-h*.7;s.position.y=2.8-(1.25-h*.7)/2;s.scale.x=s.scale.z=1+Math.sin(t*30)*.2});pose(me2,G.done?'cheers':G.on?'idle':'wave',t*(G.done?7:2));setCam(60,3.9,port?11.5:8,60,port?2.7:2.5,-.4)}}
    else if(ph==='art'){pitcher.position.set(G.x,0,G.z);const pour=!G.done&&hyp(...inDir())>.2;milk.visible=pour;pitcher.visible=!G.done;G.pts.forEach((p,i)=>{if(!p.hit)p.m.scale.setScalar(1+.35*Math.max(0,Math.sin(t*5-i*.4)))});setCam(120,port?13.5:8.6,port?5.5:4.6,120,0,port?0:-.1)}
    else if(ph==='rush'){me4.g.position.set(G.x,G.inv>1.2?Math.abs(Math.sin(t*25))*.2:0,G.z);me4.g.rotation.y=G.hd;pose(me4,G.done?'cheers':hyp(G.vx,G.vz)>1?'run':'idle',t*(G.done?7:8));held.position.set(G.x+Math.sin(G.hd)*.55,1.25,G.z+Math.cos(G.hd)*.55);
      const k=G.k||[-8,1.9],c=G.c||[6,-1.7];kid.g.rotation.y=k[0]>kid.g.position.x?Math.PI/2:-Math.PI/2;kid.g.position.set(k[0],0,k[1]);pose(kid,'run',t*11);cat.rotation.y=c[0]>cat.position.x?0:Math.PI;cat.position.set(c[0],Math.abs(Math.sin(t*10))*.1,c[1]);
      custs.forEach((cu,i)=>{cu.a.g.position.y=cu.done?Math.abs(Math.sin(t*5+i))*.2:0;cu.a.g.rotation.y=cu.done?0:Math.atan2(G.x-cu.x,G.z-cu.z)*.35;pose(cu.a,cu.done?'cheers':'wave',t*(cu.done?7:3)+i);cu.bub.position.y=3+Math.sin(t*3+i)*.1});stations.forEach(s=>s.pad.scale.setScalar(1+.08*Math.sin(t*5)));
      const fx0=port?G.x*.75:G.x*.2;setCam(180+fx0,port?16:12.5,port?11:9.6,180+fx0,0,port?-1.8:-1.5)}
    else{pose(me5,'cheers',t*6);pose(judge,T<2.2?'idle':'clap',t*7);fans.forEach((a,i)=>{pose(a,'clap',t*7+i);a.g.position.y=Math.abs(Math.sin(t*6+i))*.18});trophy.position.y=4.7+Math.sin(t*3)*.15;trophy.rotation.y=t*1.4;photo.visible=frame.visible=true;const u=Math.min(1,T/4);setCam(240+Math.sin(T*.5)*1.2,4.4,(port?17:12.5)-u*1.5,240,2.8,0)}
    renderer.render(scene,cam);
    /* HUD */
    const st=STAGE[ph];hpE.textContent=play?st[0]+' / 4 단계':'';rtE.textContent=play?'실수 '+mist:'';html(midE,st[1]);midE.style.display=play?'':'none';
    rs.style.display=play?'':'none';rs.textContent=rsT>0?'정말? 한 번 더!':'↻ 처음부터 (R)';
    show(obj,play);show(sg,play&&ph==='roast'&&!G.out);if(ph==='roast'){sgU.style.width=(G.st||0)*100+'%';sg.classList.toggle('hot',G.st>.65);html(sgL,'눌어붙음 — <b>A · D</b> 번갈아 젓기'+(G.surge>1.3?' · 🔥 불길 치솟음!':''))}show(gau,play&&(ph==='roast'&&!G.out||ph==='pull'&&!G.done));show(lv,play&&ph==='tamp'&&!G.fin);
    if(play){
      if(ph==='roast'){const b=BATCH[G.i];html(obj,'바늘이 <b style="color:#ffe27a">노란 칸</b>에 오면 <b>K</b> — 원두 꺼내기 · <b>A · D</b> 로 계속 젓기<small>'+(G.i+1)+' / 3 번째 · '+b.n+'</small>');gLab.textContent='볶인 정도';gZ.style.left=b.lo+'%';gZ.style.width=(b.hi-b.lo)+'%';gN.style.left=clamp(G.v,0,100)+'%'}
      else if(ph==='tamp'){html(obj,'<b>W A S D</b> 로 탬퍼 수평 맞추고 <b>K</b> — 꾹!<small>초록 방울을 가운데 점선 안에 · '+G.n+' / 3</small>');lvI.style.left=(50+G.x*38)+'%';lvI.style.top=(50+G.y*38)+'%';lv.classList.toggle('off',hyp(G.x,G.y)>=.3)}
      else if(ph==='pull'){html(obj,G.on?'크레마가 <b style="color:#ffe27a">노란 칸</b>에 오면 <b>K</b> — 멈추기':'<b>K</b> — 추출 버튼 누르기');gLab.textContent='추출량';gZ.style.left='72%';gZ.style.width='16%';gN.style.left=clamp(G.v,0,100)+'%'}
      else if(ph==='art'){const n=G.pts.filter(p=>p.hit).length;html(obj,G.done?'🎨 '+G.shape.n+' 라떼 완성!':'<b>W A S D</b> 로 우유를 부어 <b>'+G.shape.n+'</b> 그리기<small>노란 점을 모두 지나가요 · '+n+' / '+G.pts.length+'</small>')}
      else if(ph==='rush')html(obj,'카운터에서 음료를 집어 <b>주문한 손님</b>에게!<small>뛰는 아이와 고양이 조심 · 대접 '+served+' / 5</small>')}
    show(stars,state==='win'&&T>1.6);if(state==='win'){const n=mist<=1?5:mist<=4?4:3,k=Math.min(n,Math.floor((T-1.6)*4)+1);html(stars,'★'.repeat(Math.max(0,k))+'☆'.repeat(5-Math.max(0,k))+'<small>심사위원 평가</small>')}
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 62%,rgba(30,10,0,.4) 100%)'}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[바리스타 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__barDbg={keys,joy,kdown,step:dt=>step(dt),draw,startGame,cleanup:()=>cleanup(),BATCH,custs,stations,get state(){return state},get ph(){return ph},get G(){return G},get T(){return T},get mist(){return mist}};
  rdFont();
  setPhase('roast');shout('',.01);
  overlay(`<h2 class="howh">☕ 카페 오픈 첫날</h2><p>로스팅부터 손님 러시까지.<br>네 고비를 넘고 챔피언이 되자!</p><p>W A S D 움직이기 · K 볶기 / 추출 / 내놓기<br>음료를 나를 땐 뛰노는 아이와 고양이를 조심!</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_barista={title:'바리스타 게임',run};
})();
