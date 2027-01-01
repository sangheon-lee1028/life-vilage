/* ===== 🌊 해양 탐사원 게임 — 심해 암흑 소나 탐사: 열수 분출공 샘플 채취 & 수압 돌파 (직업별 미니게임 · 해양 탐사원 3→4단계) =====
 * 3D 수심 4,000m 심해 협곡. 주인공은 인생 마을 캐릭터(생김새 그대로)가 소형 심해 잠수정에 타고 탐사한다.
 * W A S D : 관성이 살아 있는 부력 유영. 잠수정이 바라보는 쪽으로 좁은 서치라이트가 비춘다.
 * K 짧게 : 소나(SONAR) 펄스 — 지나간 지형이 2.5초간 청록 등고선으로 드러난다. 단, 잠든 심해 생물 근처에서 쏘면 깨어난다.
 * K 길게 : 열수 분출공 코어 앞에서 누르고 있으면 로봇 팔이 샘플을 채취한다 (분출이 잦아든 틈에만!).
 * 분출공은 붉은 경고 진동 → 초고온 열수 분출을 반복한다. 깨어난 생물이 접근하면 정숙 유영(저속)으로 숨어라.
 * 4곳의 샘플을 모두 채취하고 모선 도킹 스테이션(초록 비콘)으로 귀환하면 임무 완료. 시간 제한 없음.
 * 실수 = 암벽 충돌 · 열수 피격 · 심해 생물 공격 · 선체 파손. 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const X0=-14.6,X1=14.6,Z0=-8.6,Z1=10.6,SUBR=.85;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgSea{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSea canvas.main{display:block;width:100%;height:100%}
#mgSea .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSea .hud b{font-size:20px;white-space:nowrap}
#mgSea .hud .mid{text-align:center;font-size:17px}
#mgSea .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgSea .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgSea .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgSea .bar.f i{background:#7ed957}


#mgSea .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgSea .msg.on{opacity:1}
#mgSea .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgSea .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgSea .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSea .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSea .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSea .ov b{font-weight:800;color:#fff3b0}
#mgSea .ov .keys{font-size:15px;color:#ffe9a8}
#mgSea .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgSea .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSea .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSea .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSea .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgSea .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSea .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSea .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSea .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSea .ic ul.rl li.w{border-left-color:#ff5a48}
#mgSea .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSea .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgSea .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSea .ov{padding:20px 16px 44px}#mgSea .ic{gap:10px;padding:26px 22px 22px}#mgSea .ic h2{font-size:34px}#mgSea .ic p.lead{font-size:18px;line-height:1.4}#mgSea .ic ul.rl{gap:6px}#mgSea .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSea .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSea .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSea .ic h2{font-size:36px}#mgSea .ic ul.rl li{font-size:16px}}
#mgSea .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSea .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSea .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgSea .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgSea .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgSea .bar{height:5px;margin-top:2px}#mgSea .hud b{font-size:16px}}
@media (pointer:coarse){#mgSea .stick{display:block}#mgSea .btn{display:flex}}







#mgSea canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgSea .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSea .radio.on{opacity:1}
#mgSea .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgSea .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgSea .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgSea .radio{top:36px;font-size:11.5px}#mgSea canvas.map{top:34px;width:90px;height:58px}#mgSea .hud b{font-size:16px}}

#mgSea .ov{background:rgba(6,10,6,.94)}
#mgSea .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgSea .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgSea .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgSea .ic ul.rl li b{color:#ffe27a}
#mgSea .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgSea .ic p.lead{font-size:20px}#mgSea .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgSea .ic ul.rl li{font-size:16px}}
#mgSea canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgSea .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSea .fade.on{opacity:.85}
#mgSea .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgSea .bigmsg.on{opacity:1;transform:scale(1)}
#mgSea .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgSea .gauge.on{display:block}
#mgSea .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgSea .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgSea .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgSea .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgSea .msg{font-size:28px;color:#fff}
#mgSea .hud b{font-size:22px}
@media (max-width:600px){#mgSea .bigmsg{font-size:44px}}
`;
const CSS2=`#mgSea .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgSea .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #9ae8ff;overflow:hidden;position:relative}#mgSea .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#1a8ac0,#4ae8ff);text-decoration:none}
#mgSea .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#cfeaff}
#mgSea .flashw{position:absolute;inset:0;background:#9ae8ff;opacity:0;pointer-events:none}
#mgSea .chip{position:absolute;left:50%;top:92px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif}
#mgSea .chip span{padding:4px 12px;border-radius:14px;background:#02101ddd;color:#cfeaff;border:2px solid #4ae8ff66}
#mgSea .chip span.hot{border-color:#ff6a4a;color:#ffb09a}#mgSea .chip span.ok{border-color:#4aff9a;color:#4aff9a}
#mgSea .arm{position:absolute;left:50%;top:60%;transform:translateX(-50%);width:210px;height:14px;border-radius:7px;background:#0008;border:2px solid #fff;overflow:hidden;pointer-events:none;opacity:0}#mgSea .arm.on{opacity:1}#mgSea .arm u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff9a3a,#ffe27a);text-decoration:none}
#mgSea .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#cfeaff;background:#02101d;border:2px solid #4ae8ff;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgSea .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---- 지형 ---- */
const ROCKS=[[-9.2,-3.8,2.2,2.4],[-9.2,6.4,2.3,2.8],[-5.4,1.2,1.7,2.2],[-1.6,-3.4,2,2.6],[-1.2,3.6,1.6,2],[1.6,9.4,1.8,2.2],[5.2,.2,2.1,2.6],[7.2,-6.2,1.6,2],[7.4,7.4,1.7,2.2],[13,.2,1.7,2.4],[-4.2,9.2,1.6,2],[-12.8,-6.4,1.6,2.2],[-12.8,8.6,1.6,2.2],[5,-7.2,1.3,1.8],[-7.4,-8.2,1.2,2]];
const VENTS=[[-3.2,-6.4],[3.2,5.2],[9.6,-4.6],[11.4,6.4]];
const DOCK={x:-13,z:1,r:2.7};
const CREATS=[{t:'squid',x:1.6,z:-1.2,det:4.8},{t:'angler',x:8.8,z:2.2,det:4.2}];
const WHIRLS=[[-6.2,-2.2,2.8],[4.8,-3.6,2.6]];
const SAMPLE_NAMES=['황화 구리 광물','초고온 열수 미생물','망간 단괴 결정','희귀 금속 침전물'];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSeaCss')){const s=document.createElement('style');s.id='mgSeaCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgSea';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x01030a);scene.fog=new THREE.FogExp2(0x01040c,.028);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0x3a5a8a,0x05080f,.28));
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null,amb=null,prop=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  function startAmb(){const a=ac();if(!a||amb)return;amb={g:a.createGain(),os:[]};amb.g.gain.value=.07;amb.g.connect(a.destination);[48,72.3,96.5].forEach((f,i)=>{const o=a.createOscillator();o.type='sine';o.frequency.value=f;const lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.05+i*.04;lg.gain.value=f*.02;lf.connect(lg);lg.connect(o.frequency);lf.start();const g=a.createGain();g.gain.value=.6/(i+1);o.connect(g);g.connect(amb.g);o.start();amb.os.push(o,lf)});
    prop={o:a.createOscillator(),g:a.createGain(),f:a.createBiquadFilter()};prop.o.type='sawtooth';prop.o.frequency.value=55;prop.f.type='lowpass';prop.f.frequency.value=260;prop.g.gain.value=0;prop.o.connect(prop.f);prop.f.connect(prop.g);prop.g.connect(a.destination);prop.o.start()}
  function stopAmb(){try{amb&&amb.os.forEach(o=>o.stop());prop&&prop.o.stop()}catch(e){}amb=null;prop=null}
  const sndPing=()=>{tone(1500,1000,.9,'sine',.22);tone(1500,1000,.9,'sine',.1,.28);tone(1500,1000,.9,'sine',.05,.6);noise(.35,3500,3,'bandpass',.05)};
  const sndSample=()=>{[392,523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,f,.5,'sine',.15),i*110))};
  const sndErupt=()=>{noise(1.6,180,.6,'lowpass',.5,60);tone(70,30,1.4,'sawtooth',.18)};
  const sndWarn=()=>{tone(90,70,.5,'square',.1);noise(.4,300,2,'lowpass',.15)};
  const sndHit=()=>{tone(150,40,.4,'sawtooth',.28);noise(.3,500,1,'lowpass',.4)};
  const sndBump=()=>{tone(110,60,.25,'triangle',.25);noise(.2,350,1,'lowpass',.3)};
  const sndRoar=()=>{tone(90,200,.9,'sawtooth',.2);tone(60,140,1,'square',.08);noise(.8,300,1.2,'lowpass',.2,900)};
  const sndBeacon=v=>tone(560,540,.16,'sine',.03+.1*v);
  const sndWin=()=>{[392,523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.9,'sine',.16),i*130))};
  const sndTick=()=>tone(820,820,.04,'square',.05);

  /* ---- 바닥 · 심해 환경 ---- */
  const floorT=canvasTex(512,384,(g,w,h)=>{g.fillStyle='#0b1a26';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle='rgba('+(Math.random()<.5?'30,60,80':'8,16,24')+','+(.08+Math.random()*.2)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,2+Math.random()*14,1+Math.random()*6,Math.random()*3,0,6.3);g.fill()}});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(76,60),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,1);scene.add(floor);floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(5,4);
  /* 소나 등고선 바닥 (셰이더) */
  const fxU={uC:{value:new THREE.Vector3(0,0,0)},uR:{value:0},uAge:{value:99}};
  const fxMat=new THREE.ShaderMaterial({uniforms:fxU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'varying vec2 vP;uniform vec3 uC;uniform float uR;uniform float uAge;float h(vec2 p){return sin(p.x*.45)+sin(p.y*.55+1.)+sin((p.x+p.y)*.28)+sin(length(p-vec2(3.,2.))*.6)+sin(length(p+vec2(6.,4.))*.5);}void main(){float d=distance(vP,uC.xz);float inside=step(d,uR);float c=abs(fract(h(vP)*.9)-.5);float line=1.-smoothstep(.0,.07,c);float edge=exp(-abs(d-uR)*1.6)*step(uAge,1.6);float fade=1.-smoothstep(1.0,2.5,uAge);gl_FragColor=vec4(.15,.85,.95,(line*inside*.5+edge*.5)*fade);}'});
  const fxPlane=new THREE.Mesh(new THREE.PlaneGeometry(40,32),fxMat);fxPlane.rotation.x=-Math.PI/2;fxPlane.position.set(0,.03,1);scene.add(fxPlane);
  /* 암벽 외곽 (시각용) */
  {const mat=M(0x1c2a38,{flatShading:true});for(let i=0;i<44;i++){const a=i/44*Math.PI*2,rx=21,rz=17;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(2.4+hash(i)*1.8,0),mat);m.position.set(Math.cos(a)*rx+(hash(i+7)-.5)*2,1,Math.sin(a)*rz+1+(hash(i+3)-.5)*2);m.scale.y=1.8;m.rotation.set(hash(i),hash(i+1)*6,0);scene.add(m)}}

  /* 해저 장식: 바닥 무늬와 가장자리 발광 산호 (암초 위치는 드러내지 않는다) */
  {const glowMap=canvasTex(1024,768,(g,w,h)=>{g.strokeStyle='rgba(60,150,190,.16)';g.lineWidth=3;for(let y=20;y<h;y+=34){g.beginPath();for(let x=0;x<=w;x+=16){const yy=y+Math.sin(x*.02+y)*9+Math.sin(x*.007+y*.3)*14;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
      const star=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283,rr=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()};
      for(let i=0;i<46;i++)star(hash(i+11)*w,hash(i+31)*h,5+hash(i+5)*8,['rgba(255,120,90,.5)','rgba(190,120,255,.45)','rgba(90,220,200,.45)'][i%3]);
      for(let i=0;i<900;i++){g.fillStyle='rgba(120,230,255,'+(.12+hash(i+2)*.4)+')';g.fillRect(hash(i)*w,hash(i+900)*h,2,2)}});
    const fp=new THREE.Mesh(new THREE.PlaneGeometry(44,34),new THREE.MeshBasicMaterial({map:glowMap,transparent:true,opacity:.65,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fp.rotation.x=-Math.PI/2;fp.position.set(0,.02,1);scene.add(fp);
    const COL=[0x2aa890,0x7a4ac8,0xc85a7a,0x2a78c8,0x3ab86a];const glowM=COL.map(c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.62}));
    const cone=new THREE.ConeGeometry(.09,1,6),ball=new THREE.SphereGeometry(.14,8,6);
    for(let i=0;i<54;i++){const a=i/54*Math.PI*2+hash(i+40)*.08,k=.84+hash(i+41)*.07,x=Math.cos(a)*21*k,z=Math.sin(a)*17*k+1,mt=glowM[i%5],kind=i%3;
      for(let j=0;j<4+(i%3);j++){const dx=(hash(i*9+j)-.5)*1.3,dz=(hash(i*9+j+3)-.5)*1.1;
        if(kind===0){const hh=.5+hash(i+j)*.8,m=new THREE.Mesh(cone,mt);m.scale.y=hh;m.position.set(x+dx,hh/2,z+dz);m.rotation.z=(hash(j+i)-.5)*.6;scene.add(m)}
        else{const m=new THREE.Mesh(ball,mt);m.position.set(x+dx,.14+(kind===1?j*.07:0),z+dz);m.scale.setScalar(kind===1?1.1:.7);scene.add(m)}}}
    const ray=canvasTex(64,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(90,170,220,0)');gr.addColorStop(.5,'rgba(90,170,220,.5)');gr.addColorStop(1,'rgba(90,170,220,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=f;g.fillRect(0,0,w,h)});
    for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4+hash(i+60)*2,14),new THREE.MeshBasicMaterial({map:ray,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.set(-17+i*6.6,6,-9+hash(i+61)*8);m.rotation.z=.28;scene.add(m)}}
  /* ---- 소나로 드러나는 오브젝트 ---- */
  const revs=[];
  const wireMat=()=>new THREE.LineBasicMaterial({color:0x4ae8ff,transparent:true,opacity:0,depthWrite:false});
  function addWire(obj,mesh,parent){const mt=wireMat();const w=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry,18),mt);w.position.copy(mesh.position);w.rotation.copy(mesh.rotation);w.scale.copy(mesh.scale);(parent||obj.g).add(w);obj.mats.push(mt)}
  function addContours(obj,r,h){for(let k=0;k<3;k++){const rr=r*(1-.16*k),pts=[];for(let i=0;i<=48;i++){const a=i/48*6.283;pts.push(new THREE.Vector3(Math.cos(a)*rr*(1+.06*Math.sin(a*3+k)),.12+k*h/3,Math.sin(a)*rr*(1+.06*Math.cos(a*2+k))))}const mt=wireMat();const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),mt);obj.g.add(l);obj.mats.push(mt)}}
  function mkRev(x,z){const obj={g:new THREE.Group(),mats:[],rev:0,x,z,sprites:[]};obj.g.position.set(x,0,z);scene.add(obj.g);revs.push(obj);return obj}
  const rockMat=M(0x2a3b4c,{flatShading:true});
  const ROCKO=ROCKS.map((r,i)=>{const o=mkRev(r[0],r[1]);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(r[2],1),rockMat);m.scale.y=r[3]/r[2]*.9;m.position.y=r[3]*.4;m.rotation.y=hash(i)*6;o.g.add(m);addWire(o,m);addContours(o,r[2]*1.05,r[3]*.9);return o});
  /* 열수 분출공 */
  const ventMatDark=M(0x2a1a14,{flatShading:true});
  const VENTO=VENTS.map((v,i)=>{const o=mkRev(v[0],v[1]);o.i=i;const cone=new THREE.Mesh(new THREE.ConeGeometry(1.2,2,8,1,true),ventMatDark);cone.position.y=1;o.g.add(cone);addWire(o,cone);
    const ember=SP(.28,MB(0xff5a2a),0,2.1,0,o.g);o.ember=ember;
    const plume=new THREE.Mesh(new THREE.CylinderGeometry(1.4,.8,6,16,1,true),new THREE.MeshBasicMaterial({color:0xff6a2a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));plume.position.y=3.2;o.g.add(plume);o.plume=plume;
    const hz=new THREE.Mesh(new THREE.RingGeometry(4.1,4.25,48),new THREE.MeshBasicMaterial({color:0xff4a3a,transparent:true,opacity:0,depthWrite:false}));hz.rotation.x=-Math.PI/2;hz.position.y=.15;o.g.add(hz);o.hz=hz;o.hzW=hz.material;
    const mk=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,56,(c,w,h)=>{c.fillStyle='rgba(2,16,30,.85)';c.fillRect(0,0,w,h);c.fillStyle='#4ae8ff';c.font='bold 25px sans-serif';c.textAlign='center';c.fillText('🧪 열수 분출공',w/2,38)}),transparent:true,opacity:0,depthWrite:false}));mk.position.y=4;o.g.add(mk);o.mk=mk;o.mats.push(mk.material);
    o.state='calm';o.t=rnd(1.5,4.5)+i*.8;o.sampled=false;o.prog=0;o.warnSnd=false;return o});
  /* 심해 생물 */
  function mkCreature(c){const o=mkRev(c.x,c.z);o.c=c;o.home=[c.x,c.z];o.state='sleep';o.t=0;o.px=c.x;o.pz=c.z;o.hd=rnd(0,6);o.atk=0;o.lx=c.x;o.lz=c.z;o.lost=0;o.vx=0;o.vz=0;
    const body=new THREE.Group();o.body=body;o.g.add(body);body.position.y=.9;const dk=M(c.t==='squid'?0x3a1a40:0x2a2030,{flatShading:true});
    if(c.t==='squid'){const mantle=new THREE.Mesh(new THREE.ConeGeometry(.9,3.4,10),dk);mantle.rotation.x=Math.PI/2;mantle.position.z=-.6;body.add(mantle);addWire(o,mantle,body);const head=SP(.7,dk,0,0,.9,body);for(let i=0;i<8;i++){const a=i/8*6.283;const t=CY(.07,.03,2.4,dk,Math.cos(a)*.4,Math.sin(a)*.4,2.1,body,5);t.rotation.x=Math.PI/2}[-1,1].forEach(s=>SP(.17,MB(0xffe27a),s*.5,.15,1.35,body))}
    else{const bd=SP(1,dk,0,0,0,body);bd.scale.set(1.1,.9,1.5);const jaw=new THREE.Mesh(new THREE.ConeGeometry(.7,1,8),dk);jaw.rotation.x=-Math.PI/2;jaw.position.set(0,-.2,1.3);body.add(jaw);addWire(o,bd,body);for(let i=0;i<6;i++)CY(.04,.0,.45,MB(0xeeeeee),(i-2.5)*.18,-.4,1.55,body,4).rotation.x=Math.PI;const stalk=CY(.04,.04,1.4,dk,0,.9,.6,body,4);stalk.rotation.x=-.9;const lure=SP(.2,MB(0x9ae8ff),0,1.5,1.2,body);o.lure=lure;SP(.12,MB(0xff4a4a),.5,.35,1.2,body);SP(.12,MB(0xff4a4a),-.5,.35,1.2,body)}
    const dr=new THREE.Mesh(new THREE.RingGeometry(c.det-.08,c.det,56),new THREE.MeshBasicMaterial({color:0xffaa3a,transparent:true,opacity:0,depthWrite:false}));dr.rotation.x=-Math.PI/2;dr.position.y=.18;scene.add(dr);dr.position.x=c.x;dr.position.z=c.z;o.dr=dr;o.mats.push(dr.material);
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,56,(g,w,h)=>{g.fillStyle='rgba(30,10,0,.85)';g.fillRect(0,0,w,h);g.fillStyle='#ffb04a';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText(c.t==='squid'?'🦑 대왕오징어':'🐟 심해 아귀',w/2,38)}),transparent:true,opacity:0,depthWrite:false}));lab.position.y=3.4;o.g.add(lab);o.lab=lab;o.mats.push(lab.material);return o}
  const CREATO=CREATS.map(mkCreature);
  /* 소용돌이 */
  const WHIRLO=WHIRLS.map(w=>{const o=mkRev(w[0],w[1]);o.r=w[2];const tex=canvasTex(128,128,(g,W,H)=>{g.translate(64,64);for(let a=0;a<4;a++){g.rotate(1.57);g.strokeStyle='rgba(120,220,255,.85)';g.lineWidth=4;g.beginPath();for(let t=0;t<1;t+=.03){const ang=t*4,r=t*58;g.lineTo(Math.cos(ang)*r,Math.sin(ang)*r)}g.stroke()}});const m=new THREE.Mesh(new THREE.PlaneGeometry(w[2]*2.2,w[2]*2.2),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;m.position.y=.2;o.g.add(m);o.sw=m;o.mats.push(m.material);return o});
  /* 도킹 비콘 */
  const dockG=new THREE.Group();dockG.position.set(DOCK.x,0,DOCK.z);scene.add(dockG);
  {CY(DOCK.r,DOCK.r,.25,M(0x1a3a3a),0,.12,0,dockG,28);const rg=new THREE.Mesh(new THREE.RingGeometry(DOCK.r-.3,DOCK.r-.1,40),MA(0x4aff9a,.8));rg.rotation.x=-Math.PI/2;rg.position.y=.3;dockG.add(rg);dockG.userData.rg=rg;const beam=new THREE.Mesh(new THREE.CylinderGeometry(.5,DOCK.r*.9,9,24,1,true),new THREE.MeshBasicMaterial({color:0x4aff9a,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=4.5;dockG.add(beam);dockG.userData.beam=beam;const pl=new THREE.PointLight(0x4aff9a,1.4,12,1.5);pl.position.y=2.5;dockG.add(pl);
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(4.2,.9),new THREE.MeshBasicMaterial({map:canvasTex(256,56,(c,w,h)=>{c.fillStyle='rgba(2,30,20,.85)';c.fillRect(0,0,w,h);c.fillStyle='#4aff9a';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText('⚓ 모선 도킹 스테이션',w/2,38)}),transparent:true}));lab.position.y=5.2;dockG.add(lab);dockG.userData.lab=lab;const tower=CY(.25,.25,3.2,M(0x4a6a6a),-1.6,1.6,0,dockG,8);SP(.22,MB(0x4aff9a),-1.6,3.3,0,dockG)}
  /* 발광 플랑크톤 · 해파리 (자연 이정표) */
  const PLN=260,plp=new Float32Array(PLN*3),plc=new Float32Array(PLN*3);for(let i=0;i<PLN;i++){const r=ROCKS[i%ROCKS.length],a=hash(i)*6.28,d=r[2]*(1+hash(i+5)*.5);plp[i*3]=r[0]+Math.cos(a)*d;plp[i*3+1]=.2+hash(i+9)*r[3]*.8;plp[i*3+2]=r[1]+Math.sin(a)*d;const c=i%3?[.3,1,.8]:[.4,.7,1];plc[i*3]=c[0];plc[i*3+1]=c[1];plc[i*3+2]=c[2]}
  const plg=new THREE.BufferGeometry();plg.setAttribute('position',new THREE.BufferAttribute(plp,3));plg.setAttribute('color',new THREE.BufferAttribute(plc,3));const plPts=new THREE.Points(plg,new THREE.PointsMaterial({size:.16,vertexColors:true,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(plPts);
  const JELLY=[];[[-9.2,-1.2],[-7.4,8.2],[-5.4,-.6],[13,2.2],[5.2,-1.9],[-1.2,5.4],[7.4,5.4],[1.6,7.6],[-12.6,-4],[10,-7]].forEach((p,i)=>{const g=new THREE.Group();g.position.set(p[0],1.4,p[1]);scene.add(g);const b=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8,0,6.3,0,1.57),MA(i%2?0x7affc8:0x8aa8ff,.6));g.add(b);for(let k=0;k<4;k++){const t=CY(.015,.015,.8,MA(i%2?0x7affc8:0x8aa8ff,.4),(k-1.5)*.15,-.4,0,g,4)}const pl=new THREE.PointLight(i%2?0x4affc0:0x6a8aff,.5,4,2);g.add(pl);JELLY.push({g,ph:i*1.3})});
  const SNN=160,snp=new Float32Array(SNN*3);for(let i=0;i<SNN;i++){snp[i*3]=rnd(-18,18);snp[i*3+1]=rnd(.2,6);snp[i*3+2]=rnd(-12,14)}const sng=new THREE.BufferGeometry();sng.setAttribute('position',new THREE.BufferAttribute(snp,3));const snow=new THREE.Points(sng,new THREE.PointsMaterial({color:0x9ac8e8,size:.07,transparent:true,opacity:.5,depthWrite:false}));scene.add(snow);

  /* ---- 잠수정 + 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(45,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'해양 탐사원',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xff9a1a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const subG=new THREE.Group();scene.add(subG);const meRoot=new THREE.Group();subG.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHt=Math.max(1.6,hb.max.y-hb.min.y),SC=1.3/PHt;me.g.scale.multiplyScalar(SC);me.g.position.y=.35;
  {BX(.55,.5,.4,M(0xff9a1a),0,.95,0,me.g)}
  const bub=new THREE.Mesh(new THREE.SphereGeometry(1.0,20,14),new THREE.MeshLambertMaterial({color:0x9adcff,transparent:true,opacity:.22,emissive:0x0a2a3a}));bub.position.y=.85;subG.add(bub);
  const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,.4,22),M(0xd8dde4,{emissive:0x101418}));hull.position.y=.2;subG.add(hull);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.0,.07,8,28),MB(0x4ae8ff));rim.rotation.x=Math.PI/2;rim.position.y=.42;subG.add(rim);
  const propG=new THREE.Group();propG.position.set(0,.3,-1.15);meRoot.add(propG);for(let i=0;i<3;i++){const bl=BX(.08,.5,.04,M(0x555a66),0,0,0,propG);bl.rotation.z=i*2.09}
  const armG=new THREE.Group();armG.position.set(0,.18,.9);meRoot.add(armG);const armSeg1=BX(.1,.1,.8,M(0xaab0bb),0,0,.4,armG),armSeg2=BX(.1,.1,.7,M(0xaab0bb),0,0,.0,armG);const claw=SP(.13,MB(0xff9a3a),0,0,0,armG);armG.visible=false;
  const subLight=new THREE.PointLight(0x6ab8e8,.7,5,2);subLight.position.y=1.2;subG.add(subLight);
  const spot=new THREE.SpotLight(0xd0ecff,3.6,28,.4,.5,1);scene.add(spot);scene.add(spot.target);
  const coneM=new THREE.Mesh(new THREE.ConeGeometry(3,10,24,1,true),new THREE.MeshBasicMaterial({color:0x9ad8ff,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));coneM.geometry.translate(0,-5,0);scene.add(coneM);
  const pingMesh=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(.96,1,64),MA(0x4ae8ff,.8));m.rotation.x=-Math.PI/2;m.position.y=.2;m.visible=false;scene.add(m);return m});
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const fx=[];const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.1),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(-.5,2),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.1)})}};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const chip=document.createElement('div');chip.className='chip';wrap.appendChild(chip);
  const armE=document.createElement('div');armE.className='arm';armE.innerHTML='<u></u>';wrap.appendChild(armE);const armU=armE.firstChild;
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:DOCK.x+1.5,z:DOCK.z,vx:0,vz:0,hd:0,hit:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,hullHP=100,samples=0,walls=0,ventHits=0,creHits=0,rescues=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,camX=0,camZ=0;
  let pingCD=0,pingAge=99,pingR0=0,pingOn=false,kHeld=false,pend=false,kT=0,armP=0,beaconT=2,sonarCount=0,quietT=0;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK')kup()};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📡<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#02203acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#02203acc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#02203acc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',kup);kb.addEventListener('pointercancel',kup);
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 규칙 ---- */
  const spd=()=>hyp(P.vx,P.vz);
  const noisy=()=>spd()>1.8||pingAge<1.2;
  const nearVent=()=>VENTO.find(v=>!v.sampled&&hyp(P.x-v.x,P.z-v.z)<2.9);
  function damage(n,kind){if(P.hit>0||state!=='play')return false;P.hit=.9;mist++;hullHP=Math.max(0,hullHP-n);fadeDmg=.7;shake=.35;sndHit();armP=0;pend=false;if(kind==='vent')ventHits++;else if(kind==='cre')creHits++;else walls++;if(hullHP<=0)rescue();return true}
  function rescue(){rescues++;mist++;hullHP=100;P.x=DOCK.x+1.5;P.z=DOCK.z;P.vx=P.vz=0;P.stun=.8;P.hit=1.5;CREATO.forEach(c=>{if(c.state==='hunt'){c.state='search';c.lost=0}});shout('🛟 선체 파손! 모선으로 긴급 회수',1.8);say('수압 장갑이 한계를 넘어 모선이 끌어올렸어요 (실수 +1). 샘플은 안전해요',2.8);sndWarn()}
  function ping(){
    if(state!=='play')return;if(pingCD>0){say('소나 재충전 중…',.7);return}
    pingCD=1.1;pingOn=true;pingR0=0;pingAge=0;sonarCount++;sndPing();flashA=Math.max(flashA,.12);
    fxU.uC.value.set(P.x,0,P.z);
    CREATO.forEach(c=>{if(c.state==='sleep'&&hyp(c.px-P.x,c.pz-P.z)<c.c.det){c.state='hunt';c.lost=0;c.lx=P.x;c.lz=P.z;sndRoar();shout('⚠ 심해 생물이 소리에 깨어났다!',1.6);say('서치라이트·소나를 멈추고 저속 유영으로 숨어라 (정숙 모드)',3)}});
    pingR=0}
  let pingR=0;
  function kdown(){if(state!=='play')return;kHeld=true;kT=0;const v=nearVent();if(v&&P.stun<=0){pend=true}else{pend=false;ping()}}
  function kup(){if(!kHeld)return;kHeld=false;if(pend&&kT<.25&&state==='play')ping();pend=false;armP=0}
  function win(){
    if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,samples,walls,ventHits,creHits,rescues,sonar:sonarCount,time:Math.round(clock)}};sndWin();flashA=1;shout('⚓ 모선 도킹 완료! 임무 성공',3.6);
    setTimeout(()=>{overlay(`<h2>🌊 임무 완료!</h2><p>수심 4,000m 열수 분출공 4곳의 샘플을 모선에 안전하게 반입했다.</p><div class="rep"><b>탐사 기록 보고서</b><br>${SAMPLE_NAMES.map((n,i)=>'#'+(i+1)+' '+n+' ✔').join('<br>')}<br>소나 발사 ${sonarCount}회 · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (암벽 ${walls} · 열수 ${ventHits} · 심해 생물 ${creHits} · 선체 파손 ${rescues})</p>`,'▶ 결과 받기',done)},3000)}
  function startGame(){mist=0;hullHP=100;samples=0;walls=0;ventHits=0;creHits=0;rescues=0;clock=0;sonarCount=0;end=null;armP=0;pend=false;kHeld=false;pingCD=0;pingOn=false;pingAge=99;fxU.uR.value=0;fxU.uAge.value=99;
    P.x=DOCK.x+1.5;P.z=DOCK.z;P.vx=P.vz=0;P.stun=0;P.hit=0;P.hd=0;
    VENTO.forEach((v,i)=>{v.state='calm';v.t=rnd(5,8)+i*1.2;v.sampled=false;v.prog=0});
    CREATO.forEach(c=>{c.state='sleep';c.px=c.home[0];c.pz=c.home[1];c.t=0;c.atk=0});revs.forEach(r=>r.rev=0);
    fx.splice(0).forEach(f=>scene.remove(f.m));state='count';count=3;say('🌊 수심 4,000m … 칠흑 같은 어둠. K 소나로 길을 그려라',2.6);startAmb()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();stopAmb();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    pingCD=Math.max(0,pingCD-dt);pingAge+=dt;P.hit=Math.max(0,P.hit-dt);P.stun=Math.max(0,P.stun-dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(400,400,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('🌊 잠항 시작!',1);say('초록 비콘이 모선이에요. K 짧게 = 소나 · 분출공 앞에서 K 길게 = 샘플 채취',3.4)}}
    /* 소나 파동 */
    if(pingOn){pingR+=15*dt;fxU.uR.value=pingR;fxU.uAge.value=pingAge;revs.forEach(r=>{if(r._pg!==sonarCount){const d=hyp(r.x-fxU.uC.value.x,r.z-fxU.uC.value.z);if(pingR>=d){r._pg=sonarCount;r.rev=2.5}}});if(pingR>26)pingOn=false}
    else fxU.uAge.value=pingAge;
    if(state==='play'||state==='win'){if(state==='play'){clock+=dt;stepSub(dt)}stepVents(dt);stepCreatures(dt);stepWhirl(dt)}
    revs.forEach(r=>{if(r.rev>0){r.rev-=dt}const a=r.rev>0?Math.min(1,r.rev/.7):0;r.mats.forEach(m=>{m.opacity=a*(m.isMesh?1:.95)});if(r.hz)r.hzW.opacity=Math.max(a*.7,r.hzBase||0)});
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    /* 비콘 */
    beaconT-=dt;if(beaconT<=0&&state==='play'){beaconT=2.6;const d=hyp(P.x-DOCK.x,P.z-DOCK.z);sndBeacon(clamp(1-d/28,0,1))}
    if(prop){const v=spd();prop.g.gain.value=state==='play'?Math.min(.05,.008+v*.009):0;prop.o.frequency.value=48+v*9}
  }
  function stepSub(dt){
    const [ix,iz,L]=inDir();
    const sampling=pend&&kHeld&&kT>=.25;
    let acc=P.stun>0?0:11;if(sampling)acc=0;
    P.vx+=(ix*acc-2.5*P.vx)*dt;P.vz+=(iz*acc-2.5*P.vz)*dt;
    if(L>.15&&acc>0){const tgt=Math.atan2(ix,iz);let d=tgt-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-6*dt,6*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;
    /* 충돌 : 암벽 */
    for(const r of ROCKS){const dx=P.x-r[0],dz=P.z-r[1],d=hyp(dx,dz),md=r[2]*1.0+SUBR;if(d<md&&d>1e-4){const nx=dx/d,nz=dz/d,vn=P.vx*nx+P.vz*nz;P.x=r[0]+nx*md;P.z=r[1]+nz*md;if(vn<0){if(vn<-3.6){damage(8,'wall');sndBump();spk(P.x,.6,P.z,6,[0xcfeaff,0x6a8aaa],2.5)}P.vx-=1.5*vn*nx;P.vz-=1.5*vn*nz}}}
    if(P.x<X0){if(P.vx<-3.6){damage(8,'wall');sndBump()}P.x=X0;P.vx=Math.abs(P.vx)*.4}if(P.x>X1){if(P.vx>3.6){damage(8,'wall');sndBump()}P.x=X1;P.vx=-Math.abs(P.vx)*.4}
    if(P.z<Z0){if(P.vz<-3.6){damage(8,'wall');sndBump()}P.z=Z0;P.vz=Math.abs(P.vz)*.4}if(P.z>Z1){if(P.vz>3.6){damage(8,'wall');sndBump()}P.z=Z1;P.vz=-Math.abs(P.vz)*.4}
    /* 로봇 팔 채취 */
    if(kHeld&&pend){kT+=dt;const v=nearVent();if(v&&kT>=.25){if(spd()>2.4){armP=0}else if(v.state!=='calm'){armP=0;if(!P._warnSay||P._warnSay<=0){say(v.state==='warn'?'⚠ 분출 직전! 물러나!':'🔥 분출 중! 물러나라',1);P._warnSay=1}}else{armP+=dt;if(Math.floor(armP*8)%2===0)sndTick();if(armP>=1.4){v.sampled=true;samples++;armP=0;pend=false;kHeld=false;sndSample();flashA=.3;shout('🧪 샘플 '+samples+'/4 격납!',1.4);say(SAMPLE_NAMES[samples-1]+' 채취 완료',2.4);spk(v.x,1.5,v.z,18,[0xffd447,0xff9a3a,0xffffff],4);if(samples>=4)say('🟢 모든 샘플 확보! 초록 비콘(모선)으로 귀환하라',4)}}}else{armP=0}}
    P._warnSay=Math.max(0,(P._warnSay||0)-dt);
    if(samples>=4&&hyp(P.x-DOCK.x,P.z-DOCK.z)<DOCK.r-.4)win();
  }
  function stepVents(dt){
    VENTO.forEach(v=>{if(v.sampled){v.state='calm';v.plume.material.opacity=0;v.ember.material.color.setHex(0x3a2a22);return}
      v.t-=dt;if(v.state==='calm'&&v.t<=0){v.state='warn';v.t=2.8;v.warnSnd=false;if(hyp(P.x-v.x,P.z-v.z)<14)sndWarn()}
      else if(v.state==='warn'&&v.t<=0){v.state='erupt';v.t=1.5;if(hyp(P.x-v.x,P.z-v.z)<16)sndErupt()}
      else if(v.state==='erupt'&&v.t<=0){v.state='calm';v.t=rnd(7.5,10)}
      const ph=performance.now()/1000;
      if(v.state==='calm'){v.plume.material.opacity=Math.max(0,v.plume.material.opacity-dt*2);v.ember.material.color.setHex(0xff5a2a);v.ember.scale.setScalar(1+Math.sin(ph*3+v.i)*.15)}
      else if(v.state==='warn'){v.ember.material.color.setHex(Math.floor(ph*10)%2?0xff2a1a:0xffaa4a);v.hzBase=.5+Math.sin(ph*20)*.3;if(hyp(P.x-v.x,P.z-v.z)<8)shake=Math.max(shake,.1)}
      else{v.plume.material.opacity=Math.min(.5,v.plume.material.opacity+dt*3);v.plume.scale.set(1+Math.sin(ph*9)*.08,1,1+Math.cos(ph*7)*.08);v.hzBase=.4;if(hyp(P.x-v.x,P.z-v.z)<3.3){damage(12,'vent');P.vx+=(P.x-v.x)*1.5;P.vz+=(P.z-v.z)*1.5}if(hyp(P.x-v.x,P.z-v.z)<14)shake=Math.max(shake,.08)}
      if(v.state==='calm')v.hzBase=0})
  }
  function stepCreatures(dt){
    CREATO.forEach(c=>{const ph=performance.now()/1000;
      if(c.state==='sleep'){c.body.position.y=.9+Math.sin(ph*1.2+c.home[0])*.12;c.body.rotation.y=c.hd;if(state==='play'&&hyp(P.x-c.px,P.z-c.pz)<1.8&&spd()>2.8){c.state='hunt';c.lost=0;sndRoar();shout('⚠ 심해 생물이 깨어났다!',1.4)}}
      else{
        const sp=c.c.t==='squid'?1.9:2.4;const dist=hyp(P.x-c.px,P.z-c.pz);c.atk=Math.max(0,c.atk-dt);
        if(c.state==='hunt'){const sees=state==='play'&&(noisy()?dist<9:dist<1.8);if(sees){c.lx=P.x;c.lz=P.z;c.lost=0}else c.lost+=dt;if(c.lost>2){c.state='search';c.lost=0;c.t=0}
          const dx=c.lx-c.px,dz=c.lz-c.pz,d=hyp(dx,dz);if(d>.4){c.vx=dx/d*sp;c.vz=dz/d*sp}else{c.vx=c.vz=0}
          if(dist<1.4&&c.atk<=0&&state==='play'){if(damage(15,'cre')){c.atk=3.2;c.state='search';c.lost=0;c.t=0;P.vx=(P.x-c.px)/dist*7;P.vz=(P.z-c.pz)/dist*7;shout(c.c.t==='squid'?'🦑 대왕오징어 공격!':'🐟 심해 아귀 공격!',1)}}}
        else if(c.state==='search'){c.t+=dt;const a=ph*.8+c.home[0];c.vx=Math.cos(a)*1.1;c.vz=Math.sin(a)*1.1;if(c.t>6){c.state='return'}if(state==='play'&&noisy()&&dist<7&&c.atk<=0){c.state='hunt';c.lost=0;sndRoar()}}
        else if(c.state==='return'){const dx=c.home[0]-c.px,dz=c.home[1]-c.pz,d=hyp(dx,dz);if(d<.5){c.state='sleep';c.vx=c.vz=0}else{c.vx=dx/d*1.8;c.vz=dz/d*1.8}if(state==='play'&&noisy()&&dist<6){c.state='hunt';c.lost=0;sndRoar()}}
        c.px+=c.vx*dt;c.pz+=c.vz*dt;
        for(const r of ROCKS){const dx=c.px-r[0],dz=c.pz-r[1],d=hyp(dx,dz),md=r[2]+.9;if(d<md&&d>1e-4){c.px=r[0]+dx/d*md;c.pz=r[1]+dz/d*md}}
        if(hyp(c.vx,c.vz)>.2)c.hd=Math.atan2(c.vx,c.vz);c.body.rotation.y=c.hd;c.body.position.y=.9+Math.sin(ph*3)*.1}
      c.g.position.set(c.px,0,c.pz)});
  }
  function stepWhirl(dt){if(state!=='play')return;WHIRLO.forEach(w=>{w.sw.rotation.z+=dt*1.4;const dx=P.x-w.x,dz=P.z-w.z,d=hyp(dx,dz);if(d<w.r+1.4&&d>.1){const f=1-d/(w.r+1.4);const tx=-dz/d,tz=dx/d;P.vx+=(tx*4-dx/d*1.5)*f*dt*2;P.vz+=(tz*4-dz/d*1.5)*f*dt*2}})}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    subG.position.set(P.x,.2+Math.sin(t*1.6)*.06,P.z);meRoot.rotation.y=P.hd;
    const mv=spd()>.5;if(P.stun>0)pose(me,'flinch',t*3);else if(kHeld&&pend&&armP>0)pose(me,'lift',t*4);else pose(me,'idle',t);
    propG.rotation.z+=spd()*.3+.1;armG.visible=armP>0;if(armG.visible){armSeg1.rotation.x=Math.sin(t*14)*.08;claw.position.z=.85+Math.sin(t*10)*.03}
    /* 서치라이트 */
    const q=!noisy();const hx=Math.sin(P.hd),hz=Math.cos(P.hd);
    spot.position.set(P.x-hx*.4,3.2,P.z-hz*.4);spot.target.position.set(P.x+hx*8,0,P.z+hz*8);spot.intensity+=((q?1.2:3.6)-spot.intensity)*.12;
    coneM.position.set(P.x,.9,P.z);coneM.rotation.set(0,0,0);coneM.lookAt(P.x+hx*10,.2,P.z+hz*10);coneM.rotateX(Math.PI/2);coneM.material.opacity+=((q?.025:.075)-coneM.material.opacity)*.12;
    subLight.intensity=q?.45:.8;
    /* 소나 링 */
    pingMesh.forEach((m,i)=>{const rr=pingR-i*1.4;if(pingOn&&rr>.3){m.visible=true;m.position.set(fxU.uC.value.x,.2,fxU.uC.value.z);m.scale.setScalar(rr);m.material.opacity=Math.max(0,(.75-i*.2)*(1-pingR/26))}else m.visible=false});
    /* 해파리 */
    JELLY.forEach(j=>{j.g.position.y=1.5+Math.sin(t*.9+j.ph)*.4;j.g.rotation.y=t*.2+j.ph});
    plPts.material.opacity=.45+.3*Math.sin(t*1.5);
    const sp2=snow.geometry.attributes.position.array;for(let i=0;i<SNN;i++){sp2[i*3+1]+=.004;if(sp2[i*3+1]>6)sp2[i*3+1]=.2}snow.geometry.attributes.position.needsUpdate=true;
    /* 비콘 */
    dockG.userData.rg.material.opacity=.55+.35*Math.sin(t*3);dockG.userData.beam.material.opacity=.07+.05*Math.sin(t*3);dockG.userData.lab.quaternion.copy(cam.quaternion);
    revs.forEach(r=>{if(r.mk)r.mk.quaternion.copy(cam.quaternion);if(r.lab)r.lab.quaternion.copy(cam.quaternion)});
    /* HUD */
    hpE.textContent='🧪 샘플 '+samples+' / 4';rtE.textContent='🛡 선체 '+hullHP+'%';
    midE.innerHTML=`<span>수심 4,000m</span><small>실수 ${mist}</small>`;
    scU.style.width=(armP>0?armP/1.4*100:samples/4*100)+'%';scS.textContent=armP>0?'🦾 로봇 팔 채취 중… (K 유지, 분출 주의)':(samples>=4?'모든 샘플 확보 — 모선 도킹 스테이션으로 귀환!':'소나 핑 '+(pingCD>0?'재충전 중':'준비 완료')+' · K 짧게 = 소나 / 분출공 앞 K 길게 = 채취');
    armE.className='arm'+(armP>0?' on':'');armU.style.width=armP>0?armP/1.4*100+'%':'0';
    const awake=CREATO.some(c=>c.state==='hunt');let ch=`<span class="${q?'ok':'hot'}">${q?'🤫 정숙':'🔊 소음'}</span>`;if(awake)ch+='<span class="hot">⚠ 생물 추적 중</span>';
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    let pr='';if(state==='play'){const v=nearVent();if(awake)pr='🤫 서치라이트·소나 멈추고 저속 유영 (속도↓)로 숨어라!';else if(samples>=4)pr='🟢 초록 비콘(모선 도킹)으로 귀환!';else if(v&&v.state==='calm')pr='🦾 K 길게 누르기 = 로봇 팔 샘플 채취';else if(v)pr='🔥 분출 주기 — 잦아들 때까지 대기';else pr='K = 소나 펄스 (어둠 속 지형·분출공 확인)'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='🦾'||pr[0]==='🟢');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background=hullHP<40?'radial-gradient(circle,rgba(255,0,0,0) 40%,rgba(255,40,40,.45) 100%)':'radial-gradient(circle,rgba(0,0,0,0) 45%,rgba(0,0,0,.5) 100%)';
    {camX+=(P.x*.45-camX)*.07;camZ+=(P.z*.3-camZ)*.07;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.7;sy=rnd(-1,1)*shake*.5}cam.position.set(camX+sx,24+sy,18.5+camZ*.5);cam.lookAt(camX*.8,0,.6+camZ*.8)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[해양 탐사원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  /* 디버그 */
  function reach(){const N=.5,cols=Math.round((X1-X0)/N)+1,rows=Math.round((Z1-Z0)/N)+1;const free=(x,z)=>{if(x<X0||x>X1||z<Z0||z>Z1)return false;for(const r of ROCKS)if(hyp(x-r[0],z-r[1])<r[2]+SUBR+.05)return false;return true};const seen=new Uint8Array(cols*rows);const q=[];const sx=Math.round((DOCK.x+1.5-X0)/N),sz=Math.round((DOCK.z-Z0)/N);q.push([sx,sz]);seen[sz*cols+sx]=1;let n=0;while(q.length){const[a,b]=q.pop();n++;for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]]){const na=a+da,nb=b+db;if(na<0||nb<0||na>=cols||nb>=rows||seen[nb*cols+na])continue;if(!free(X0+na*N,Z0+nb*N))continue;seen[nb*cols+na]=1;q.push([na,nb])}}
    const can=(x,z,rad)=>{for(let a=-rad;a<=rad;a+=N)for(let b=-rad;b<=rad;b+=N){if(hyp(a,b)>rad)continue;const ia=Math.round((x+a-X0)/N),ib=Math.round((z+b-Z0)/N);if(ia>=0&&ib>=0&&ia<cols&&ib<rows&&seen[ib*cols+ia])return true}return false};
    return {cells:n,vents:VENTS.map(v=>can(v[0],v[1],2.4)),dockBack:can(DOCK.x,DOCK.z,1.5),creatures:CREATS.map(c=>can(c.x,c.z,2))}}
  window.__seDbg={P,VENTO,CREATO,WHIRLO,ROCKS,keys,reach,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),ping,win:()=>win(),get state(){return state},get samples(){return samples},get mist(){return mist},get hull(){return hullHP},get armP(){return armP},get pend(){return pend},get walls(){return walls}};
  rdFont();
  overlay(`<h2 class="howh">🌊 수심 4,000m</h2><p>칠흑의 심해에 잠수정 하나.<br>샘플 네 개를 캐서 모선으로 돌아와라!</p><p>W A S D 헤엄 · K 짧게 소나 / 길게 채취<br>뜨거운 분출이 잦아들 때 캐라. 소나는 괴생물을 깨운다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_ocean={title:'해양 탐사원 게임',run};
})();
