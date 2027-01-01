/* ===== 회계·세무사 게임 — 세금 레이저 굴절 미로: 공제 프리즘으로 세금 폭탄을 환급 빛줄기로 (직업별 미니게임 · 회계·세무사) =====
 * 특수 세무 광학 플로어. 위에서 붉은 '과세 표준 레이저'가 쏟아진다. 그대로 '납세자 코어'에 닿으면 세금 폭탄 게이지가 찬다.
 * W A S D : 걷기 · 공제 거울에 대고 밀면 한 칸씩 밀린다 · 가산세 파동(붉은 줄) 피하기
 * K       : 거울 앞에서 각도 전환 ( / ↔ \ ). 빔이 공제 거울을 모두 거쳐 황금빛이 되어 환급 게이트에 닿으면 세무조정 완료.
 * 4라운드(거울 2·3·4·5개). 시간 제한 없음, 점프 없음. 실수 = 가산세 파동 피격·세금 폭탄 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const COLS=11,ROWS=7,CS=1.8,BX0=10.4,BZ0=6.8,TR=.4;
const CSS=`#mgTx{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgTx canvas.main{display:block;width:100%;height:100%}
#mgTx .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgTx .hud b{font-size:20px;white-space:nowrap}
#mgTx .hud .mid{text-align:center;font-size:17px}
#mgTx .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgTx .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgTx .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgTx .bar.f i{background:#7ed957}


#mgTx .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgTx .msg.on{opacity:1}
#mgTx .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgTx .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgTx .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgTx .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgTx .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgTx .ov b{font-weight:800;color:#fff3b0}
#mgTx .ov .keys{font-size:15px;color:#ffe9a8}
#mgTx .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgTx .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgTx .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgTx .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgTx .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgTx .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgTx .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgTx .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgTx .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgTx .ic ul.rl li.w{border-left-color:#ff5a48}
#mgTx .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgTx .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgTx .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgTx .ov{padding:20px 16px 44px}#mgTx .ic{gap:10px;padding:26px 22px 22px}#mgTx .ic h2{font-size:34px}#mgTx .ic p.lead{font-size:18px;line-height:1.4}#mgTx .ic ul.rl{gap:6px}#mgTx .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgTx .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgTx .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgTx .ic h2{font-size:36px}#mgTx .ic ul.rl li{font-size:16px}}
#mgTx .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgTx .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgTx .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgTx .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgTx .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgTx .bar{height:5px;margin-top:2px}#mgTx .hud b{font-size:16px}}
@media (pointer:coarse){#mgTx .stick{display:block}#mgTx .btn{display:flex}}







#mgTx canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgTx .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgTx .radio.on{opacity:1}
#mgTx .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgTx .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgTx .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgTx .radio{top:36px;font-size:11.5px}#mgTx canvas.map{top:34px;width:90px;height:58px}#mgTx .hud b{font-size:16px}}

#mgTx .ov{background:rgba(6,10,6,.94)}
#mgTx .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgTx .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgTx .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgTx .ic ul.rl li b{color:#ffe27a}
#mgTx .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgTx .ic p.lead{font-size:20px}#mgTx .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgTx .ic ul.rl li{font-size:16px}}
#mgTx canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgTx .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgTx .fade.on{opacity:.85}
#mgTx .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgTx .bigmsg.on{opacity:1;transform:scale(1)}
#mgTx .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgTx .gauge.on{display:block}
#mgTx .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgTx .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgTx .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgTx .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgTx .msg{font-size:28px;color:#fff}
#mgTx .hud b{font-size:22px}
@media (max-width:600px){#mgTx .bigmsg{font-size:44px}}
`;
const CSS2=`#mgTx{background:#0e1424}
#mgTx .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgTx .gbar.l{left:10px}#mgTx .gbar.r{right:10px;text-align:right}
#mgTx .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgTx .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgTx .gbar.l u{background:linear-gradient(90deg,#ffb03a,#ff3a2a)}#mgTx .gbar.r u{background:linear-gradient(90deg,#ffe27a,#ffb020);margin-left:auto}
#mgTx .gbar.hot div{animation:hot .3s infinite alternate}@keyframes hot{to{border-color:#ff3a2a;box-shadow:0 0 12px #ff3a2a}}
#mgTx .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgTx .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgTx .alert.on{opacity:1}
#mgTx .slate{position:absolute;left:50%;top:78%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#fff8e6;border:4px solid #d8a020;border-radius:12px;color:#3a2a00;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgTx .slate div{padding:20px 10px}#mgTx .slate small{display:block;font-size:15px;color:#a07000;margin-top:6px}
#mgTx .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#2a2410;border:2px solid #ffc84a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgTx .rep b{color:#ffd447}
#mgTx .pips{position:absolute;right:10px;top:76px;display:flex;gap:6px;pointer-events:none}#mgTx .pips i{width:26px;height:26px;border-radius:6px;border:2px solid #fff8;background:#0008;font:900 14px 'Noto Sans KR';color:#fff;display:flex;align-items:center;justify-content:center;font-style:normal}#mgTx .pips i.ok{background:#ffc83a;border-color:#fff;color:#3a2a00}#mgTx .pips i.go{border-color:#ffd447;animation:hot .4s infinite alternate}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgTxCss')){const s=document.createElement('style');s.id='mgTxCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgTx';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0e1424);scene.fog=new THREE.Fog(0x0e1424,45,90);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xe8eeff,0x3a3a50,.9));const sun=new THREE.DirectionalLight(0xfff4e0,.55);sun.position.set(-4,16,10);scene.add(sun);
  const hyp=Math.hypot,clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const flat=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndRot=()=>{tone(900,1300,.09,'triangle',.08);tone(1800,1800,.05,'sine',.03,.05)};
  const sndPush=()=>{noise(.12,500,1,'lowpass',.12);tone(140,110,.1,'square',.04)};
  const sndHit=()=>{tone(180,80,.3,'sawtooth',.11);noise(.15,600,1,'lowpass',.2)};
  const sndWarn=()=>{tone(880,880,.06,'square',.03);tone(880,880,.06,'square',.03,.1)};
  const sndBoom=()=>{noise(.7,400,1,'lowpass',.35);tone(120,40,.6,'sawtooth',.14)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndStep=n=>{tone(600+n*160,600+n*160,.18,'sine',.09)};
  const sndClear=()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,f,.5,'triangle',.11,i*.07));noise(.5,3000,1,'highpass',.05,.1)};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130))};

  /* ---- 좌표 ---- */
  const CX=c=>(c-5)*CS,CZ=r=>(r-3)*CS;
  /* ---- 광학 플로어 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#18203a';g.fillRect(0,0,w,h);g.fillStyle='#1e2846';g.fillRect(6,6,w-12,h-12);g.strokeStyle='rgba(120,180,255,.45)';g.lineWidth=4;g.strokeRect(4,4,w-8,h-8);g.strokeStyle='rgba(120,180,255,.12)';g.lineWidth=2;g.beginPath();g.moveTo(w/2,20);g.lineTo(w/2,h-20);g.moveTo(20,h/2);g.lineTo(w-20,h/2);g.stroke();g.fillStyle='rgba(140,190,255,.5)';[[18,18],[w-18,18],[18,h-18],[w-18,h-18]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,5,0,6.283);g.fill()});g.strokeStyle='rgba(255,210,100,.13)';g.lineWidth=10;g.beginPath();g.arc(w/2,h/2,120,0,6.283);g.stroke();g.fillStyle='rgba(255,210,100,.13)';g.font='bold 150px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('₩',w/2,h/2+6)});
  floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(COLS,ROWS);
  flat(new THREE.PlaneGeometry(COLS*CS,ROWS*CS),M(0xffffff,{map:floorT}),0,0,0);
  const ringT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2e3a';g.fillRect(0,0,w,h);for(let i=-h;i<w;i+=32){g.strokeStyle='rgba(255,200,60,.08)';g.lineWidth=12;g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke()}});ringT.wrapS=ringT.wrapT=THREE.RepeatWrapping;ringT.repeat.set(7,5);
  flat(new THREE.PlaneGeometry((COLS+2)*CS,(ROWS+2)*CS),M(0xffffff,{map:ringT}),0,-.02,0);
  flat(new THREE.PlaneGeometry(80,60),MB(0x0a0e1a),0,-.06,0);
  {const W=(COLS+2)*CS,D=(ROWS+2)*CS,wm=M(0x3a4260),tr=M(0xffc83a,{emissive:0x6a4a00});
    BX(W+.6,.6,.3,wm,0,.3,D/2+.15);BX(W+.6,.6,.3,wm,0,.3,-D/2-.15);BX(.3,.6,D,wm,-W/2-.15,.3,0);BX(.3,.6,D,wm,W/2+.15,.3,0);
    BX(W+.6,.06,.32,tr,0,.62,D/2+.15);BX(W+.6,.06,.32,tr,0,.62,-D/2-.15);
    /* 뒷벽 : 세법 전광판 */
    BX(W+.6,4.2,.4,M(0x1a2034),0,2.1,-D/2-.6);
    const bd=new THREE.Mesh(new THREE.PlaneGeometry(12,1.5),MB(0xffffff,{map:canvasTex(768,96,(g,w,h)=>{g.fillStyle='#06101e';g.fillRect(0,0,w,h);g.strokeStyle='#ffc83a';g.lineWidth=5;g.strokeRect(3,3,w-6,h-6);g.font='400 52px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillStyle='#ffd86a';g.fillText('특수 세무 광학 플로어 · 세무조정실',w/2,66)})}));bd.position.set(0,3.2,-D/2-.38);scene.add(bd);
    for(let i=0;i<6;i++){const x=-11+i*4.4;BX(.3,4.2,.3,M(0x2a3250),x,2.1,-D/2-.35);SPH(.12,MB(0x8ad0ff),x,4.1,-D/2-.2)}}
  /* 바깥 사무실: 서류장 · 동전탑 · 서류 더미 · 큰 계산기 · 장부 선반 */
  {const W=(COLS+2)*CS,D=(ROWS+2)*CS,cab=M(0x5a6488),face=M(0x7a84a8),gold=M(0xffc83a,{emissive:0x5a3c00}),paper=M(0xdfe3ee),wood=M(0x6a4a34),green=M(0x2f7a58),red=M(0x9a3a48),blue=M(0x3a6ab8);
    const carpet=canvasTex(512,384,(g,w,h)=>{g.fillStyle='#1c2138';g.fillRect(0,0,w,h);for(let y=0;y*32<h;y++)for(let x=0;x*32<w;x++){g.fillStyle=(x+y)%2?'#222844':'#1a1f34';g.fillRect(x*32,y*32,31,31)}});
    flat(new THREE.PlaneGeometry(W+24,D+18),M(0xffffff,{map:carpet}),0,-.04,0);
    const cabinet=(x,z,ry)=>{const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;scene.add(c);BX(1.5,2,1,cab,0,1,0,c);for(let i=0;i<3;i++){BX(1.3,.52,.06,face,0,.38+i*.62,.52,c);BX(.4,.08,.06,gold,0,.45+i*.62,.56,c)}};
    const coins=(x,z)=>{for(let k=0;k<3;k++){const n=3+((k*5+Math.abs(x|0)+Math.abs(z|0))%5);for(let i=0;i<n;i++)CY(.32,.32,.12,gold,x+k*.55-.55,.07+i*.14,z+(k%2)*.4,scene,16)}};
    const stack=(x,z)=>{for(let i=0;i<9;i++)BX(1,.09,.75,paper,x+((i*7)%3-1)*.06,.06+i*.11,z+((i*5)%3-1)*.05);BX(1.02,.06,.2,red,x,1.06,z)};
    for(const sd of[-1,1]){const x=sd*(W/2+1.5);for(let z=-D/2+1,i=0;z<D/2;z+=2.3,i++){if(i%3===0)cabinet(x,z,-sd*Math.PI/2);else if(i%3===1)coins(x+sd*.3,z);else stack(x+sd*.2,z)}
      for(let z=-D/2,i=0;z<D/2+2;z+=3.4,i++){const xx=sd*(W/2+4.4);BX(2.2,.12,1.3,wood,xx,1.05,z);for(const a of[-.9,.9])BX(.12,1,1.1,wood,xx+a,.5,z);BX(.8,.55,.08,M(0x141826),xx-.3,1.45,z-.3);BX(.7,.44,.02,M(i%2?0x3affb0:0x3a9aff,{emissive:i%2?0x1a8a60:0x1a4a9a}),xx-.3,1.46,z-.25);BX(.45,.06,.6,paper,xx+.6,1.14,z+.1);BX(.9,.1,.8,blue,xx,.5,z+1.3);BX(.9,.9,.1,blue,xx,1,z+1.7)}
      for(let i=0;i<2;i++){const bx=sd*(6+i*3.2);BX(2.6,.1,.5,wood,bx,1.5,-D/2-.2);BX(2.6,.1,.5,wood,bx,2.5,-D/2-.2);for(let k=0;k<9;k++){const h=.7+(k%3)*.08;BX(.24,h,.36,[red,green,blue,paper][(k+i)%4],bx-1.08+k*.27,1.55+h/2,-D/2-.2);if(k<7)BX(.24,h*.8,.36,[blue,paper,red,green][(k+i)%4],bx-1+k*.27,2.55+h*.4,-D/2-.2)}}}
    const calc=new THREE.Group();calc.position.set(-W/2+2.4,0,D/2+1.8);scene.add(calc);BX(2.8,.35,2.2,M(0x3a4260),0,.18,0,calc);BX(2.3,.04,.55,M(0x9ae8b8,{emissive:0x2a6a4a}),0,.38,-.65,calc);for(let r=0;r<3;r++)for(let c=0;c<5;c++)BX(.34,.12,.3,c===4?gold:paper,-.92+c*.46,.42,-.1+r*.4,calc);
    for(let i=0;i<6;i++){coins(-W/2+6+i*3.1,D/2+1.9);if(i%2)stack(-W/2+7.5+i*3.1,D/2+1.7)}}
  const lvG=new THREE.Group();scene.add(lvG);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'회계·세무사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);
  const meShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));meShadow.rotation.x=-Math.PI/2;scene.add(meShadow);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 레벨 ---- */
  const MNAME=['비과세','세액공제','필요경비','인적공제','기부금공제'];
  const LV=[
    {em:2,core:2,gate:[8,-1],slots:[[2,3],[8,3]],pil:[],mir:[[4,5],[6,1]]},
    {em:8,core:8,gate:[11,5],slots:[[8,2],[3,2],[3,5]],pil:[[6,4],[1,1],[9,4]],mir:[[5,1],[6,5],[1,4]]},
    {em:5,core:5,gate:[2,7],slots:[[5,1],[9,1],[9,5],[2,5]],pil:[[1,2],[7,3],[3,3],[5,4]],mir:[[4,3],[6,2],[8,4],[2,2]]},
    {em:9,core:9,gate:[-1,5],slots:[[9,3],[6,3],[6,0],[3,0],[3,5]],pil:[[8,5],[5,2],[1,3],[7,1],[4,4],[10,5]],mir:[[2,2],[5,5],[7,4],[10,2],[1,1]]}];
  let L=null,lvI=0,mirrors=[],pillars=[],slots=[],fix=[],emitter=null,coreO=null,gateO=null;
  const label=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='400 36px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)}),transparent:true,depthTest:false}));s.scale.set(3.2*(sc||1),.8*(sc||1),1);s.renderOrder=9;return s};
  const ROTY=o=>o===0?Math.PI/4:-Math.PI/4;
  function loadLevel(i){lvI=i;L=LV[i];while(lvG.children.length)lvG.remove(lvG.children[0]);
    pillars=L.pil.map(([c,r])=>{const g=new THREE.Group();g.position.set(CX(c),0,CZ(r));lvG.add(g);BX(1.4,1.6,1.4,M(0x4a5272),0,.8,0,g);BX(1.5,.12,1.5,M(0xffc83a,{emissive:0x5a3a00}),0,1.62,0,g);const s=label('세법 기둥','#c8d4ff',.75);s.position.y=2.1;g.add(s);return{c,r}});
    slots=L.slots.map(([c,r])=>{const g=new THREE.Group();g.position.set(CX(c),0,CZ(r));lvG.add(g);const fr=flat(new THREE.RingGeometry(.72,.86,4,1,Math.PI/4),MA(0x6ae0ff,.7),0,.05,0,g);const in_=flat(new THREE.PlaneGeometry(1.2,1.2),MA(0x6ae0ff,.12),0,.04,0,g);const s=label('공제 자리','#8ae8ff',.75);s.position.y=.7;g.add(s);return{c,r,fr,in_,s}});
    mirrors=L.mir.map(([c,r],k)=>{const g=new THREE.Group();g.position.set(CX(c),0,CZ(r));lvG.add(g);
      BX(1.3,.22,1.3,M(0x5a6070),0,.11,0,g);CY(.5,.55,.14,M(0x8a90a0),0,.29,0,g,16);
      const pv=new THREE.Group();pv.position.y=.36;g.add(pv);const gm=M(0x9ae8ff,{emissive:0x2a7aa0,transparent:true,opacity:.85});const pane=BX(1.7,1.1,.1,gm,0,.55,0,pv);BX(1.78,.08,.16,M(0xd8dce8),0,1.12,0,pv);BX(1.78,.08,.16,M(0xd8dce8),0,0,0,pv);
      const s=label(MNAME[k],'#9ae8ff',.8);s.position.y=2.0;g.add(s);
      const o=Math.random()<.5?0:1;pv.rotation.y=ROTY(o);return{k,c,r,o,g,pv,gm,s,x:CX(c),z:CZ(r),fx:CX(c),fz:CZ(r),mt:1,hit:false}});
    /* 과세 표준 레이저 */
    emitter={c:L.em,r:-1};{const g=new THREE.Group();g.position.set(CX(L.em),0,CZ(-1));lvG.add(g);BX(1.6,1.4,1.3,M(0x5a1a1a,{emissive:0x300000}),0,.7,-.1,g);BX(1.8,.2,1.5,M(0x2a2a2a),0,1.45,-.1,g);const lens=CY(.35,.42,.5,M(0xff3a2a,{emissive:0xc00000}),0,.6,.55,g,14);lens.rotation.x=Math.PI/2;const s=label('과세 표준 레이저','#ff8a7a',.9);s.position.y=2.2;g.add(s)}
    /* 납세자 코어 */
    coreO={c:L.core,r:ROWS};{const g=new THREE.Group();g.position.set(CX(L.core),0,CZ(ROWS));lvG.add(g);CY(.6,.7,.4,M(0x3a3a4a),0,.2,0,g,16);const sp=SPH(.5,M(0xff4a3a,{emissive:0x900000}),0,.95,0,g);const ring=flat(new THREE.RingGeometry(.75,.9,32),MA(0xff3a2a,.5),0,.06,0,g);const s=label('납세자 코어','#ffb0a0',.85);s.position.y=2.0;g.add(s);coreO.sp=sp;coreO.ring=ring}
    /* 환급 게이트 */
    gateO={c:L.gate[0],r:L.gate[1]};{const g=new THREE.Group();g.position.set(CX(gateO.c),0,CZ(gateO.r));lvG.add(g);const side=gateO.c<0||gateO.c>=COLS;if(side)g.rotation.y=Math.PI/2;const gold=M(0xffc83a,{emissive:0x8a5a00});BX(.25,2.2,.3,gold,-.8,1.1,0,g);BX(.25,2.2,.3,gold,.8,1.1,0,g);BX(1.9,.3,.34,gold,0,2.25,0,g);const pl=BX(1.4,1.9,.06,MA(0xffe27a,.25),0,1.1,0,g);const s=label('환급 게이트','#ffe27a',.9);s.position.y=2.9;if(side)s.position.z=0;g.add(s);gateO.pl=pl;gateO.g=g}
    fix=[emitter,coreO,gateO];bomb=0;waves.splice(0).forEach(w=>{scene.remove(w.m)});wvT=4;clearT=0;
    say(['① 거울을 밀어 점선 칸에 넣고 ② K로 각도를 맞춰요','기둥이 빔을 막아요 — 돌아가는 길을 만들어요','거울 4개를 모두 거쳐야 해요','최종 세무조사 — 거울 5개, 파동도 거세져요'][i],3.6)}
  const mirAt=(c,r,ex)=>mirrors.find(m=>m!==ex&&m.c===c&&m.r===r);
  const pilAt=(c,r)=>pillars.some(p=>p.c===c&&p.r===r);
  /* 빔 추적 */
  function trace(){let c=emitter.c,r=0,dx=0,dz=1;const pts=[{x:CX(c),z:CZ(-1)+.6,n:0}],hits=[];let res='wall',n=0;
    for(let k=0;k<300;k++){if(c<0||c>=COLS||r<0||r>=ROWS){if(c===gateO.c&&r===gateO.r)res='gate';else if(c===coreO.c&&r===coreO.r)res='core';else res='wall';
        const ex=res==='wall'?{x:CX(c)-dx*.5*CS,z:CZ(r)-dz*.5*CS}:{x:CX(c)-dx*(res==='gate'?0:.25),z:CZ(r)-dz*(res==='gate'?0:.25)};pts.push({x:ex.x,z:ex.z,n});break}
      if(pilAt(c,r)){pts.push({x:CX(c)-dx*.7,z:CZ(r)-dz*.7,n});res='pillar';break}
      const m=mirAt(c,r);if(m){pts.push({x:CX(c),z:CZ(r),n});if(!hits.includes(m)){hits.push(m)}n=hits.length;const ox=dx,oz=dz;if(m.o===0){dx=-oz;dz=-ox}else{dx=oz;dz=ox}}
      c+=dx;r+=dz;if(k===299)res='loop'}
    return{pts,hits,res}}
  /* 빔 그리기 */
  const BCOL=[new THREE.Color(0xff2a1a),new THREE.Color(0xffe066)];
  const beamCol=(n,N)=>BCOL[0].clone().lerp(BCOL[1],N?n/N:0);
  const segs=[];for(let i=0;i<14;i++){const core=new THREE.Mesh(UB,MB(0xffffff));const glow=new THREE.Mesh(UB,MA(0xffffff,.28));scene.add(core,glow);segs.push({core,glow})}
  const hitSpark=SPH(.3,MA(0xffffff,.8),0,0,0);
  let lastT=null;

  /* ---- 가산세 파동 ---- */
  const waves=[];
  function spawnWave(axis,idx){const W=(COLS+2)*CS,D=(ROWS+2)*CS;const m=flat(new THREE.PlaneGeometry(axis==='r'?W:CS*.95,axis==='r'?CS*.95:D),MA(0xff2a2a,.2),axis==='r'?0:CX(idx),.09,axis==='r'?CZ(idx):0);waves.push({axis,idx,t:0,w:1.7,m,fired:false});sndWarn()}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='<span>세금 폭탄 게이지</span><div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='<span>환급 전환율</span><div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u'),grS=gr.querySelector('span');
  const pipE=document.createElement('div');pipE.className='pips';pipE.innerHTML='<i>1</i><i>2</i><i>3</i><i>4</i>';wrap.appendChild(pipE);const pips=[...pipE.querySelectorAll('i')];
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:CZ(ROWS),vx:0,vz:0,hd:Math.PI,kick:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,pcd=0,punch=0,beatT=0,beatN=0,winT=0,okT=0,bomb=0,wvT=4,clearT=0,pushT=0,pushCd=0,pushDir='',hits=0,bombs=0,rots=0,pushes=0,prevN=0,cleared=0;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK')kup()};
addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='K';
const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:100px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#0a122acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a122acc';wrap.querySelectorAll('.ov,.slate').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a122acc'}},2600)}
rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
let sid=null;const knob=stick2.firstChild;
const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',kup);kb.addEventListener('pointercancel',kup);kb.addEventListener('pointerleave',kup);
const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const spd=()=>hyp(P.vx,P.vz);
  const nearMir=()=>{let b=null,bd=1.75;mirrors.forEach(m=>{const d=hyp(m.x-P.x,m.z-P.z);if(d<bd){bd=d;b=m}});return b};
  function hurt(txt,sx,sz){if(inv>0||state!=='play')return;inv=1.5;mist++;hits++;fadeDmg=.55;shake=.35;sndHit();say(txt+' (실수 +1)',2);P.stun=.4;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.8;P.z+=Math.sin(a)*.8;P.vx=P.vz=0;spk(P.x,1,P.z,10,[0xff4a4a,0x222222,0xffffff],3);floatT('가산세!','#ff6a6a',P.x,2.6,P.z,1.8)}
  function kdown(){if(state!=='play')return;gestT=.4;P.kick=.25;if(pcd>0)return;pcd=.2;
    const m=nearMir();if(!m){sndTick();say('공제 거울 가까이에서 K를 눌러 각도를 돌려요',1.8);return}
    m.o=1-m.o;rots++;sndRot();spk(m.x,1,m.z,8,[0x9ae8ff,0xffffff],2.5);floatT(m.o===0?'／ 각도':'＼ 각도','#9ae8ff',m.x,2.6,m.z,1.2)}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,rounds:4,rots,pushes,hits,bombs,time:Math.round(clock)}};flashA=.9;shout('최대 환급 달성!',3.6);say('세무조정 4건 모두 확정',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>최대 환급 세무조정 완료<small>세금 폭탄을 모두 환급 빛줄기로 바꿨습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>세무조정 완료!</h2><p>${f<=1?'가산세 한 번 없이 완벽한 절세 설계. 고객 전원이 최대 환급을 받았다!':'아슬아슬했지만 세금 폭탄을 모두 환급으로 돌려놓았다. 믿음직한 세무사!'}</p><div class="rep"><b>세무조정 보고서</b><br>조정 완료 4건 · 거울 각도 전환 ${rots}번 · 거울 밀기 ${pushes}칸<br>가산세 파동 피격 ${hits}번 · 세금 폭탄 ${bombs}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;pcd=0;punch=0;inv=0;okT=0;winT=0;hits=bombs=rots=pushes=0;cleared=0;prevN=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));loadLevel(0);
    P.x=0;P.z=CZ(ROWS)-.2;P.vx=P.vz=0;P.stun=0;P.hd=Math.PI;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[110,131,147,131,110,98,110,123];
  function tryPush(m,dc,dr){const nc=m.c+dc,nr=m.r+dr;if(nc<0||nc>=COLS||nr<0||nr>=ROWS||pilAt(nc,nr)||mirAt(nc,nr,m)){sndTick();return false}m.fx=m.x;m.fz=m.z;m.c=nc;m.r=nr;m.mt=0;pushes++;sndPush();spk(m.x,.3,m.z,5,[0x8a90a0,0xffffff],1.5);return true}
  function collide(){const solid=[];mirrors.forEach(m=>solid.push([m.x,m.z,.65]));pillars.forEach(p=>solid.push([CX(p.c),CZ(p.r),.7]));fix.forEach(f=>solid.push([CX(f.c),CZ(f.r),.7]));
    solid.forEach(([x,z,h])=>{const hw=h+TR,dx=P.x-x,dz=P.z-z;if(Math.abs(dx)<hw&&Math.abs(dz)<hw){if(hw-Math.abs(dx)<hw-Math.abs(dz))P.x=x+(dx<0?-hw:hw);else P.z=z+(dz<0?-hw:hw)}})}
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);pushCd=Math.max(0,pushCd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('세무조정 시작!',1.2)}}
    if(AC&&(state==='play'||state==='win'||state==='clear')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.45,'triangle',.05);if(beatN%2)tone(f*3,f*3,.1,'sine',.012)}}
    mirrors.forEach(m=>{if(m.mt<1){m.mt=Math.min(1,m.mt+dt/.16)}const tx=CX(m.c),tz=CZ(m.r);m.x=m.fx+(tx-m.fx)*m.mt;m.z=m.fz+(tz-m.fz)*m.mt});
    const T=trace();lastT=T;const N=mirrors.length;
    mirrors.forEach(m=>m.hit=T.hits.includes(m));
    if(state==='play'){clock+=dt;
      if(T.hits.length>prevN&&T.hits.length<=N){sndStep(T.hits.length)}prevN=T.hits.length;
      /* 세금 폭탄 */
      if(T.res==='core'){bomb+=dt/[9,8,7,6][lvI];if(bomb>=1){bomb=0;mist++;bombs++;shake=.6;flashA=.5;fadeDmg=.5;sndBoom();shout('세금 폭탄!',1.4);say('빔이 납세자 코어에 너무 오래 닿았어요 (실수 +1)',2.4);spk(CX(coreO.c),1,CZ(coreO.r),30,[0xff3a2a,0xffb03a,0x222222],5,3)}}else bomb=Math.max(0,bomb-dt*.3);
      /* 가산세 파동 */
      wvT-=dt;if(wvT<=0){wvT=[5.2,4.4,3.7,3.1][lvI]*rnd(.85,1.15);const nearP=Math.random()<.55;const pc=clamp2(Math.round(P.x/CS+5),-1,COLS),pr=clamp2(Math.round(P.z/CS+3),-1,ROWS);
        if(Math.random()<.5)spawnWave('r',nearP?pr:Math.floor(rnd(-1,ROWS+1)));else spawnWave('c',nearP?pc:Math.floor(rnd(-1,COLS+1)));
        if(lvI>=2){if(Math.random()<.5)spawnWave('c',Math.floor(rnd(-1,COLS+1)));else spawnWave('r',Math.floor(rnd(-1,ROWS+1)))}}
      /* 클리어 */
      if(T.res==='gate'&&T.hits.length===N){state='clear';clearT=0;cleared++;okT=1;punch=.4;flashA=.6;shake=.2;sndClear();shout('최대 환급 세무조정 완료!',2);const gx=CX(gateO.c),gz=CZ(gateO.r);spk(gx,1.4,gz,36,[0xffe066,0xffffff,0xffc83a],5,3);floatT('환급 확정!','#ffe066',gx,3,gz,2.4);waves.splice(0).forEach(w=>scene.remove(w.m))}
      /* 밀기 */
      const [ix,iz]=inDir();let dir='';if(Math.abs(ix)>.6&&Math.abs(iz)<.45)dir=ix>0?'d':'a';else if(Math.abs(iz)>.6&&Math.abs(ix)<.45)dir=iz>0?'s':'w';
      if(dir&&P.stun<=0){const dc=dir==='d'?1:dir==='a'?-1:0,dr=dir==='s'?1:dir==='w'?-1:0;const m=mirrors.find(m=>m.mt>=1&&(dc?(Math.abs(m.z-P.z)<.75&&(m.x-P.x)*dc>.6&&(m.x-P.x)*dc<1.25):(Math.abs(m.x-P.x)<.75&&(m.z-P.z)*dr>.6&&(m.z-P.z)*dr<1.25)));
        if(m&&dir===pushDir){pushT+=dt;if(pushT>.16&&pushCd<=0){tryPush(m,dc,dr);pushT=0;pushCd=.28}}else{pushT=0}pushDir=m?dir:''}else{pushT=0;pushDir=''}}
    else if(state==='clear'){clearT+=dt;if(clearT>2.4){if(lvI<3){loadLevel(lvI+1);P.x=0;P.z=CZ(ROWS)-.2;P.vx=P.vz=0;state='play';shout(lvI===3?'최종 라운드!':'조정 '+(lvI+1)+' / 4',1.4)}else win()}}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-8,8),4,rnd(-4,4),8,[0xffe066,0xffffff,0xffc83a],2,3)}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt;if(!w.fired){w.m.material.opacity=.15+.3*Math.abs(Math.sin(w.t*10));if(w.t>=w.w){w.fired=true;w.t=0;w.m.material.color.setHex(0xffffff);const inS=w.axis==='r'?Math.abs(P.z-CZ(w.idx))<CS/2+.1:Math.abs(P.x-CX(w.idx))<CS/2+.1;if(inS&&state==='play')hurt('가산세 파동에 맞았어요',w.axis==='r'?P.x:CX(w.idx)-1,w.axis==='r'?CZ(w.idx)-1:P.z);shake=Math.max(shake,.12);
          for(let k=0;k<8;k++){const u=rnd(-1,1);spk(w.axis==='r'?u*11:CX(w.idx),.4,w.axis==='r'?CZ(w.idx):u*7.5,2,[0xff4a3a,0xffd0a0],2)}}}
      else{w.m.material.opacity=Math.max(0,.7-w.t*2.5);if(w.t>.3){scene.remove(w.m);waves.splice(i,1)}}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.0;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);collide();P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win'||state==='clear')pose(meP,'cheers',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,'wave',t*9);else if(pushDir)pose(meP,'carry',t*4);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    const T=lastT||trace(),N=mirrors.length;
    /* 빔 */
    for(let i=0;i<segs.length;i++){const sg=segs[i],a=T.pts[i],b=T.pts[i+1];if(!a||!b){sg.core.visible=sg.glow.visible=false;continue}const dx=b.x-a.x,dz=b.z-a.z,Lg=hyp(dx,dz)||.01;const col=beamCol(a.n,N);const full=T.res==='gate'&&T.hits.length===N;const th=.12+a.n*.03+(full?.08:0);
      [sg.core,sg.glow].forEach((m,j)=>{m.visible=true;m.position.set((a.x+b.x)/2,1.0,(a.z+b.z)/2);m.rotation.set(0,-Math.atan2(dz,dx),0);const w=j?th*3.2+.08*Math.sin(t*12+i):th;m.scale.set(Lg+(j?0:.05),w,w);m.material.color.copy(j?col:col.clone().lerp(new THREE.Color(0xffffff),.15))});sg.glow.material.opacity=.32+.1*Math.sin(t*9)}
    {const e=T.pts[T.pts.length-1];hitSpark.position.set(e.x,1,e.z);hitSpark.scale.setScalar(.8+.3*Math.sin(t*20));hitSpark.material.color.copy(beamCol(e.n,N))}
    mirrors.forEach(m=>{m.g.position.set(m.x,0,m.z);const tg=ROTY(m.o);m.pv.rotation.y+=(tg-m.pv.rotation.y)*.3;m.gm.emissive.setHex(m.hit?0xffc83a:0x2a7aa0);m.gm.color.setHex(m.hit?0xfff0b0:0x9ae8ff);m.s.material.opacity=1});
    slots.forEach(s=>{const occ=mirrors.some(m=>m.c===s.c&&m.r===s.r);s.fr.material.opacity=occ?.9:.4+.3*Math.sin(t*4);s.fr.material.color.setHex(occ?0xffd447:0x6ae0ff);s.s.visible=!occ});
    if(coreO){const hot=T.res==='core';coreO.sp.scale.setScalar(1+(hot?.12*Math.sin(t*(10+bomb*20)):0)+bomb*.35);coreO.ring.material.opacity=hot?.4+.4*Math.abs(Math.sin(t*8)):.2}
    if(gateO){const ok=T.res==='gate';gateO.pl.material.opacity=ok?(T.hits.length===N?.6+.2*Math.sin(t*10):.35):.18}
    /* HUD */
    const done_=T.hits.length;
    hpE.textContent='세무조정 '+Math.min(4,cleared+(state==='clear'?0:1))+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>붉은 세금 빔 → 공제 거울 모두 통과 → 환급 게이트</span><small>거울 ${done_} / ${N} 통과${T.res==='gate'&&done_<N?' · 거울을 더 거쳐야 환급돼요':''}</small>`;
    glU.style.width=Math.round(bomb*100)+'%';gl.classList.toggle('hot',bomb>.6);grS.textContent='환급 전환율 '+Math.round(done_/N*100)+'%';grU.style.width=Math.round((state==='clear'?1:done_/N)*100)+'%';
    pips.forEach((e,i)=>{e.className=i<cleared?'ok':i===cleared&&state!=='win'?'go':''});
    const al=[];if(state==='play'){if(waves.some(w=>!w.fired))al.push('가산세 파동 경고 — 붉은 줄에서 벗어나요');if(T.res==='core'&&bomb>.45)al.push('세금 폭탄 임박! 빔을 납세자 코어에서 돌려요')}
    alertE.textContent=al.join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const m=nearMir();if(m)pr='K : 거울 각도 돌리기 · 대고 걸으면 밀기';else if(done_===0)pr='거울로 다가가 밀거나 K로 돌려요'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=bomb>.6?`radial-gradient(circle,rgba(0,0,0,0) 50%,rgba(120,0,0,${(bomb-.6)*1.2}) 100%)`:'radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(0,0,20,.45) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    cam.position.set(sx+P.x*.08,19-punch*1.2+sy,13.6-punch*.8);cam.lookAt(P.x*.06,0,.6);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[회계·세무사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__txDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),trace,loadLevel,tryPush,
    get mirrors(){return mirrors},get L(){return L},get lvI(){return lvI},get state(){return state},get mist(){return mist},get bomb(){return bomb},get waves(){return waves},get cleared(){return cleared},set wvT(v){wvT=v}};
  rdFont();
  overlay(`<h2 class="howh">🧾 빛나는 환급</h2><p>붉은 세금 광선이 쏟아진다.<br>거울로 꺾어 황금 환급으로 바꿔라!</p><p>W A S D 거울 밀기 · K 거울 돌리기<br>광선에 오래 닿으면 세금 폭탄. 붉은 줄은 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_tax={title:'회계·세무사 게임',run};
})();
