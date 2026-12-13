/* ===== 🧊 극지 연구원 게임 — 빙붕 균열 & 코어 샘플 채취: 살얼음판 탐사 (직업별 미니게임 · 극지 연구원 3→4단계) =====
 * 3D 빙붕 위 탐사. 주인공은 인생 마을 캐릭터(생김새 그대로)가 방한복을 입고 뛴다.
 * W A S D 로 이동 — 밟은 얼음은 약해져 붉은 균열이 퍼지다가 갈라져 바다가 된다(같은 길을 반복해서 밟지 마라!).
 * K : 코어 채취 포인트에서 = 시추 드릴(3초간 제자리에서 버텨야 함) · 기지 드론 패드에서(샘플을 들고 있을 때) = 드론으로 전송 ·
 *     돌풍 경보가 울릴 때 = 아이스 피켈 고정(바람에 안 밀린다).
 * 물에 빠지면 실수(들고 있던 샘플도 잃음). 5곳의 샘플을 모두 드론으로 보내면 클리어. 시간 제한 없음(빙붕은 가장자리부터 서서히 부서진다).
 * 점수/등급: 완료 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const GW=30,GH=20,X0=-15,Z0=-9,NC=GW*GH,PX=24;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgPo{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPo canvas.main{display:block;width:100%;height:100%}
#mgPo .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPo .hud b{font-size:20px;white-space:nowrap}
#mgPo .hud .mid{text-align:center;font-size:17px}
#mgPo .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPo .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPo .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPo .bar.f i{background:#7ed957}


#mgPo .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPo .msg.on{opacity:1}
#mgPo .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPo .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPo .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPo .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPo .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPo .ov b{font-weight:800;color:#fff3b0}
#mgPo .ov .keys{font-size:15px;color:#ffe9a8}
#mgPo .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPo .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPo .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPo .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPo .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPo .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPo .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPo .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPo .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPo .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPo .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPo .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPo .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPo .ov{padding:20px 16px 44px}#mgPo .ic{gap:10px;padding:26px 22px 22px}#mgPo .ic h2{font-size:34px}#mgPo .ic p.lead{font-size:18px;line-height:1.4}#mgPo .ic ul.rl{gap:6px}#mgPo .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPo .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPo .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPo .ic h2{font-size:36px}#mgPo .ic ul.rl li{font-size:16px}}
#mgPo .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPo .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPo .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPo .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPo .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPo .bar{height:5px;margin-top:2px}#mgPo .hud b{font-size:16px}}
@media (pointer:coarse){#mgPo .stick{display:block}#mgPo .btn{display:flex}}







#mgPo canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPo .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPo .radio.on{opacity:1}
#mgPo .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPo .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPo .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPo .radio{top:36px;font-size:11.5px}#mgPo canvas.map{top:34px;width:90px;height:58px}#mgPo .hud b{font-size:16px}}

#mgPo .ov{background:rgba(6,10,6,.94)}
#mgPo .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPo .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPo .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPo .ic ul.rl li b{color:#ffe27a}
#mgPo .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPo .ic p.lead{font-size:20px}#mgPo .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPo .ic ul.rl li{font-size:16px}}
#mgPo canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPo .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPo .fade.on{opacity:.85}
#mgPo .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPo .bigmsg.on{opacity:1;transform:scale(1)}
#mgPo .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPo .gauge.on{display:block}
#mgPo .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPo .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPo .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPo .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPo .msg{font-size:28px;color:#fff}
#mgPo .hud b{font-size:22px}
@media (max-width:600px){#mgPo .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPo .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgPo .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgPo .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#3aa0ff,#9ae8ff);text-decoration:none;transition:width .25s}
#mgPo .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgPo .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgPo .gale{position:absolute;left:50%;top:92px;transform:translateX(-50%);padding:5px 16px;border-radius:18px;background:#d8f0ffee;color:#0a2a4a;font:900 18px 'Noto Sans KR',sans-serif;pointer-events:none;opacity:0;transition:opacity .2s;box-shadow:0 4px 18px #0008}
#mgPo .gale.on{opacity:1}#mgPo .gale.blow{background:#ff4a4aee;color:#fff}
#mgPo .drill{position:absolute;left:50%;top:56%;transform:translateX(-50%);width:200px;height:14px;border-radius:7px;background:#0008;border:2px solid #fff;overflow:hidden;pointer-events:none;opacity:0}
#mgPo .drill.on{opacity:1}#mgPo .drill u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff9a3a,#ffe27a);text-decoration:none}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const cellOf=(x,z)=>[Math.floor(x-X0),Math.floor(z-Z0)];
const idx=(cx,cz)=>cz*GW+cx;
const inb=(cx,cz)=>cx>=0&&cz>=0&&cx<GW&&cz<GH;
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const PAD={x:0,z:8,r:2.4};
const SITES=[];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPoCss')){const s=document.createElement('style');s.id='mgPoCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPo';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a5a96);scene.fog=new THREE.Fog(0x7fb0d8,60,190);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xcfe8ff,0x2a3a5a,1.0));
  const sun=new THREE.DirectionalLight(0xdfeeff,.6);sun.position.set(-8,26,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndCrackWarn=()=>{noise(.12,3500,4,'bandpass',.18);tone(900,600,.08,'square',.05)};
  const sndBreak=()=>{noise(.5,300,.7,'lowpass',.5,80);tone(120,40,.4,'sawtooth',.25);noise(.15,4200,3,'highpass',.3)};
  const sndFall=()=>{noise(.6,900,.6,'lowpass',.5,150);tone(300,60,.5,'sine',.25)};
  const sndGust=()=>{noise(1.4,500,.5,'bandpass',.3,1500)};
  const sndAnchor=()=>{tone(1400,900,.12,'square',.2);noise(.1,3000,3,'highpass',.4);tone(300,200,.2,'triangle',.2)};
  const sndDrill=()=>{tone(90+Math.random()*20,110,.12,'sawtooth',.12);noise(.1,1200,1,'bandpass',.1)};
  const sndDone=()=>{[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,f,.2,'triangle',.2),i*100))};
  const sndLaunch=()=>{noise(.9,300,.5,'bandpass',.3,2500);[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,.25,'triangle',.2),i*90))};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.24),i*110))};
  const sndHit=()=>{tone(200,70,.3,'sawtooth',.25);noise(.25,500,1,'lowpass',.35)};

  /* ---- 얼음판 (격자) ---- */
  const stress=new Float32Array(NC),cst=new Uint8Array(NC),ctm=new Float32Array(NC),prot=new Uint8Array(NC);
  const dirty=new Set();let brokenN=0,usable=0;
  const baseCan=document.createElement('canvas');baseCan.width=GW*PX;baseCan.height=GH*PX;
  {const g=baseCan.getContext('2d');const gr=g.createLinearGradient(0,0,GW*PX,GH*PX);gr.addColorStop(0,'#d8f0ff');gr.addColorStop(.5,'#b8e0f8');gr.addColorStop(1,'#cfe8fa');g.fillStyle=gr;g.fillRect(0,0,GW*PX,GH*PX);
    for(let i=0;i<500;i++){g.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'120,180,230')+','+(.06+Math.random()*.14)+')';g.fillRect(Math.random()*GW*PX,Math.random()*GH*PX,10+Math.random()*60,2+Math.random()*3)}
    for(let i=0;i<40;i++){g.strokeStyle='rgba(255,255,255,'+(.15+Math.random()*.25)+')';g.lineWidth=2+Math.random()*3;g.beginPath();const x=Math.random()*GW*PX,y=Math.random()*GH*PX;g.moveTo(x,y);g.bezierCurveTo(x+30,y+10,x+60,y-14,x+100+Math.random()*80,y+4);g.stroke()}for(let i=0;i<30;i++){g.fillStyle='rgba(60,130,200,.12)';g.beginPath();g.ellipse(Math.random()*GW*PX,Math.random()*GH*PX,20+Math.random()*50,8+Math.random()*18,Math.random()*3,0,6.3);g.fill()}g.strokeStyle='rgba(90,150,210,.18)';g.lineWidth=1;for(let i=0;i<=GW;i++){g.beginPath();g.moveTo(i*PX,0);g.lineTo(i*PX,GH*PX);g.stroke()}for(let j=0;j<=GH;j++){g.beginPath();g.moveTo(0,j*PX);g.lineTo(GW*PX,j*PX);g.stroke()}}
  const floorTex=canvasTex(GW*PX,GH*PX,()=>{});const FC=floorTex.userData.c.getContext('2d');
  const sea=canvasTex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#0a4a78');gr.addColorStop(.5,'#0e6a98');gr.addColorStop(1,'#08406a');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<320;i++){g.strokeStyle='rgba('+(Math.random()<.5?'170,230,255':'60,150,210')+','+(.08+Math.random()*.2)+')';g.lineWidth=1+Math.random()*2;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+20,y-7,x+46,y);g.stroke()}for(let i=0;i<14;i++){g.fillStyle='rgba(235,248,255,.8)';const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.ellipse(x,y,6+Math.random()*10,3+Math.random()*4,Math.random()*3,0,6.3);g.fill()}});sea.wrapS=sea.wrapT=THREE.RepeatWrapping;sea.repeat.set(10,7);
  const seaM=new THREE.Mesh(new THREE.PlaneGeometry(260,200),new THREE.MeshBasicMaterial({map:sea}));seaM.rotation.x=-Math.PI/2;seaM.position.set(0,-.35,-10);scene.add(seaM);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH),new THREE.MeshBasicMaterial({map:floorTex,transparent:true}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,Z0+GH/2);scene.add(floor);
  /* 얼음판 두께 (옆면) */
  {const cliffT=canvasTex(128,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f2fbff');gr.addColorStop(.2,'#bfe6fa');gr.addColorStop(.6,'#5fb4e6');gr.addColorStop(1,'#1c6aa8');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<24;i++){g.fillStyle='rgba(255,255,255,'+(.08+Math.random()*.18)+')';g.fillRect(Math.random()*w,Math.random()*h*.8,2+Math.random()*3,8+Math.random()*28)}});cliffT.wrapS=THREE.RepeatWrapping;cliffT.repeat.set(8,1);const cm=MB(0xffffff,{map:cliffT});
    BX(GW,.9,.1,cm,0,-.45,Z0+GH);BX(GW,.9,.1,cm,0,-.45,Z0);BX(.1,.9,GH,cm,X0,-.45,Z0+GH/2);BX(.1,.9,GH,cm,X0+GW,-.45,Z0+GH/2);
    for(const[w,d,x,z]of[[GW+.8,.5,0,Z0-.2],[GW+.8,.5,0,Z0+GH+.2],[.5,GH,X0-.2,Z0+GH/2],[.5,GH,X0+GW+.2,Z0+GH/2]]){const sn=BX(w,.12,d,MB(0xf4fbff),x,.0,z);sn.position.y=.02}}
  function drawCell(i){const cx=i%GW,cz=Math.floor(i/GW),x=cx*PX,y=cz*PX;
    FC.clearRect(x,y,PX,PX);
    if(cst[i]===2)return;
    FC.drawImage(baseCan,x,y,PX,PX,x,y,PX,PX);
    const s=stress[i];
    if(s>.15){FC.fillStyle='rgba(30,70,130,'+Math.min(.35,s*.3)+')';FC.fillRect(x,y,PX,PX)}
    if(s>.22||cst[i]===1){const n=1+Math.floor(s*4.5);FC.strokeStyle='rgba(230,40,40,'+Math.min(.95,.35+s*.6)+')';FC.lineWidth=2;FC.lineCap='round';for(let k=0;k<n;k++){const a=hash(i*7+k)*6.28,len=PX*(.35+hash(i*3+k)*.45);const ox=x+PX*(.2+hash(i*5+k)*.6),oy=y+PX*(.2+hash(i*11+k)*.6);FC.beginPath();FC.moveTo(ox,oy);FC.lineTo(ox+Math.cos(a)*len*.5,oy+Math.sin(a)*len*.5);FC.lineTo(ox+Math.cos(a+.7)*len,oy+Math.sin(a+.7)*len*.7);FC.stroke()}}
    if(cst[i]===1&&Math.floor(clock*14)%2){FC.fillStyle='rgba(255,60,60,.35)';FC.fillRect(x,y,PX,PX)}}
  function fullRedraw(){FC.clearRect(0,0,GW*PX,GH*PX);for(let i=0;i<NC;i++)drawCell(i);floorTex.needsUpdate=true}
  /* 미끄러운 결빙 구역 */
  const ICE=[],ICEX=[];
  /* 배경 : 설산 · 오로라 · 기지 */
  const FS=(c,o)=>M(c,Object.assign({flatShading:true},o||{}));
  /* 하늘 돔 : 극지 박명 (남색 → 청록 → 분홍빛 지평선) */
  {const skyT=canvasTex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#071a3e');gr.addColorStop(.35,'#1b4a86');gr.addColorStop(.62,'#4a8fc8');gr.addColorStop(.82,'#d9b8c8');gr.addColorStop(.92,'#ffd9b0');gr.addColorStop(1,'#bfe4fa');g.fillStyle=gr;g.fillRect(0,0,w,h)});const dome=new THREE.Mesh(new THREE.SphereGeometry(150,24,16),new THREE.MeshBasicMaterial({map:skyT,side:THREE.BackSide,fog:false}));dome.position.set(0,-4,0);scene.add(dome);
    const sunT=canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,250,225,1)');r.addColorStop(.18,'rgba(255,236,190,.95)');r.addColorStop(.5,'rgba(255,190,150,.35)');r.addColorStop(1,'rgba(255,170,150,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});const sun2=new THREE.Mesh(new THREE.PlaneGeometry(46,46),new THREE.MeshBasicMaterial({map:sunT,transparent:true,depthWrite:false,fog:false}));sun2.position.set(-34,8,-98);scene.add(sun2);
    const STN=420,stp=new Float32Array(STN*3);for(let q=0;q<STN;q++){const a=rnd(0,6.28),e=rnd(.25,1.2),r=140;stp[q*3]=Math.cos(a)*Math.cos(e)*r;stp[q*3+1]=Math.sin(e)*r;stp[q*3+2]=-Math.abs(Math.sin(a)*Math.cos(e)*r)-10}const stg=new THREE.BufferGeometry();stg.setAttribute('position',new THREE.BufferAttribute(stp,3));scene.add(new THREE.Points(stg,new THREE.PointsMaterial({color:0xffffff,size:1.3,sizeAttenuation:false,transparent:true,opacity:.8,fog:false})))}
  /* 먼 빙하 산맥 (2겹) */
  for(let layer=0;layer<2;layer++){for(let q=0;q<14;q++){const h=rnd(14,34)*(layer?1:.7),r=rnd(9,17);const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,5+(q%3)),FS(layer?0xdbeaf8:0xb4cde8));m.position.set(-110+q*17+rnd(-4,4),h/2-2,-72-layer*26+rnd(-5,5));m.rotation.y=rnd(0,6);scene.add(m);const cap=new THREE.Mesh(new THREE.ConeGeometry(r*.46,h*.38,5+(q%3)),FS(0xffffff));cap.position.set(m.position.x,m.position.y+h*.32,m.position.z);cap.rotation.y=m.rotation.y;scene.add(cap)}}
  /* 가까운 얼음 절벽 · 결정 */
  for(let q=0;q<26;q++){const h=rnd(4,12),r=rnd(1.8,4);const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,5),FS(q%3?0xcfeaff:0x8fd0f2,{transparent:true,opacity:.92}));c.position.set(-40+q*3.2+rnd(-1,1),h/2-.6,Z0-14-rnd(0,7));c.rotation.set(rnd(-.12,.12),rnd(0,6),rnd(-.12,.12));scene.add(c)}
  for(let q=0;q<5;q++){const wid=rnd(10,18),hh=rnd(3,6);const b=BX(wid,hh,rnd(4,7),FS(0xe2f2ff),-36+q*18+rnd(-3,3),hh/2-.6,Z0-11-rnd(0,3));b.rotation.y=rnd(-.15,.15);BX(wid*.96,.45,5,MB(0xffffff),b.position.x,hh-.5,b.position.z)}
  /* 바다 위 빙산 (물 아래 청록색 부분이 비친다) */
  const BERGS=[];for(let q=0;q<13;q++){const side=q%2?1:-1,x=side*(rnd(18,38)),z=rnd(-8,26);if(Math.abs(x)<18)continue;const s=rnd(1.4,3.6);const g=new THREE.Group();g.position.set(x,-.2,z);scene.add(g);const top=new THREE.Mesh(new THREE.IcosahedronGeometry(s,0),FS(0xf2fbff));top.scale.set(1,rnd(.7,1.3),1);top.position.y=s*.5;g.add(top);const sub=new THREE.Mesh(new THREE.IcosahedronGeometry(s*1.15,0),FS(0x4ad0e8,{transparent:true,opacity:.55}));sub.position.y=-s*.5;sub.scale.y=.8;g.add(sub);const sp2=new THREE.Mesh(new THREE.ConeGeometry(s*.45,s*1.8,5),FS(0xe0f4ff));sp2.position.set(s*.4,s*1.2,0);g.add(sp2);g.rotation.y=rnd(0,6);BERGS.push({g,ph:rnd(0,6),y0:-.2})}
  for(let q=0;q<22;q++){const m=new THREE.Mesh(new THREE.CylinderGeometry(rnd(.8,2.2),rnd(.8,2.2),.18,7),M(0xeaf6ff));m.position.set(rnd(-40,40),-.28,rnd(-24,26));if(Math.abs(m.position.x)<16&&m.position.z>Z0-1&&m.position.z<Z0+GH+1){m.position.x+=m.position.x<0?-18:18}scene.add(m);BERGS.push({g:m,ph:rnd(0,6),y0:-.28})}
  /* 먼 빙산 위의 북극곰 */
  {const bg=new THREE.Group();bg.position.set(-27,2.6,Z0-2);scene.add(bg);BX(3,2.2,3,FS(0xeaf5ff),0,-1.1,0,bg);const bb=new THREE.Group();bb.position.y=.7;bg.add(bb);const wh=M(0xfff8ee);BX(1.5,.8,.8,wh,0,0,0,bb);BX(.5,.5,.5,wh,.95,.25,0,bb);BX(.18,.14,.2,M(0x222),1.22,.3,0,bb);for(const[x,z]of[[-.5,-.28],[-.5,.28],[.5,-.28],[.5,.28]])BX(.22,.5,.22,wh,x,-.5,z,bb);bg.userData.bb=bb;BERGS.push({g:bg,bear:1,ph:0,y0:2.6})}
  const aurMat=canvasTex(512,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(60,255,160,0)');gr.addColorStop(.25,'rgba(60,255,170,.8)');gr.addColorStop(.55,'rgba(110,170,255,.7)');gr.addColorStop(.8,'rgba(190,90,255,.6)');gr.addColorStop(1,'rgba(180,60,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle='rgba(0,0,0,'+Math.random()*.35+')';g.fillRect(Math.random()*w,0,2+Math.random()*4,h)}const v=g.createLinearGradient(0,0,0,h);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.55,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=v;g.fillRect(0,0,w,h)});
  const AURS=[];for(let q=0;q<3;q++){const a=new THREE.Mesh(new THREE.PlaneGeometry(110,30),new THREE.MeshBasicMaterial({map:aurMat,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false,opacity:.75-q*.15}));a.position.set(-10+q*14,30+q*5,Z0-52-q*8);a.rotation.y=.12*(q-1);scene.add(a);AURS.push(a)}
  {const bs=new THREE.Group();bs.position.set(PAD.x+12,0,PAD.z+.5);scene.add(bs);BX(4,2.4,2.6,M(0xd8402a),0,1.2,0,bs);BX(4.2,.3,2.8,M(0x2a2a30),0,2.5,0,bs);BX(.8,1.2,.1,MB(0xffe27a),-1.2,1.3,1.32,bs);CY(.05,.05,3,M(0x555),1.6,3.5,0,bs,5);const fl=BX(1.1,.7,.05,MB(0xff4a4a),2.15,4.7,0,bs)
    BX(1.7,1.4,1.7,M(0x2f6fbf),-5.2,.7,2.6,bs);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.4,.9,4),M(0xf0f0f0));rf.position.set(-5.2,1.85,2.6);rf.rotation.y=.78;bs.add(rf);
    const dm=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,6.3,0,1.57),M(0xf4f4f4));dm.position.set(3.5,0,2.6);bs.add(dm);BX(.1,.6,.1,M(0x555),3.5,1.3,2.6,bs);
    for(let q=0;q<3;q++)CY(.3,.3,.7,M(q?0x2a7ad8:0xd8402a),-3+q*.7,.35,-2.6,bs,10);BX(1.8,.5,1,M(0xff9a1a),-1.5,.55,3.2,bs);BX(.8,.45,.8,M(0x222),-1.2,1,3.2,bs);for(const x of[-2.2,-.8])BX(.5,.14,1.1,M(0x111),x,.2,3.2,bs);
    const fl2=BX(.06,3,.06,M(0xdddddd),-6,1.5,-1,bs);BX(.9,.55,.04,MB(0x4ad8ff),-5.55,2.8,-1,bs)
  }
  /* 눈보라 */
  const SN=600,snPos=new Float32Array(SN*3);for(let i=0;i<SN;i++){snPos[i*3]=rnd(-24,24);snPos[i*3+1]=rnd(.3,12);snPos[i*3+2]=rnd(-14,18)}
  const snGeo=new THREE.BufferGeometry();snGeo.setAttribute('position',new THREE.BufferAttribute(snPos,3));const snow=new THREE.Points(snGeo,new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.8,depthWrite:false}));scene.add(snow);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(45,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'극지 연구원',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a5a8a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHt=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PHt;me.g.scale.multiplyScalar(SC);const H=PHt*SC;
  {BX(H*.42/SC,H*.34/SC,H*.28/SC,M(0xff7a1a),0,H*.58/SC,0,me.g);const hood=SP(.32,M(0xff7a1a),0,H*.88/SC,-.08,me.g);hood.scale.set(1.1,.9,1);BX(.5,.14,.1,MB(0x9ad8ff),0,H*.92/SC,.24,me.g)}
  const pickG=new THREE.Group();meRoot.add(pickG);{CY(.04,.04,1.6,M(0x7a5a32),0,0,0,pickG,6);BX(.9,.1,.1,M(0xcfd6e0),0,.8,0,pickG);pickG.position.set(.5,1.3,.3);pickG.visible=false}
  const coreCarry=CY(.16,.16,.9,MB(0x9ae8ff,{transparent:true,opacity:.9}),0,0,0,meRoot,10);coreCarry.position.set(-.5,1.6,-.2);coreCarry.rotation.z=.4;coreCarry.visible=false;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.05;scene.add(shadowM);

  /* ---- 패드 · 드론 · 시추 지점 ---- */
  const pad=new THREE.Group();pad.position.set(PAD.x,.08,PAD.z);scene.add(pad);
  CY(PAD.r,PAD.r,.2,M(0x3a4a68),0,0,0,pad,24);const padR=new THREE.Mesh(new THREE.RingGeometry(PAD.r-.3,PAD.r-.1,40),MA(0x4ad8ff,.9));padR.rotation.x=-Math.PI/2;padR.position.y=.15;pad.add(padR);
  const padLab=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,64,(c,w,h)=>{c.fillStyle='rgba(10,24,44,.9)';c.fillRect(0,0,w,h);c.fillStyle='#9ae8ff';c.font='bold 30px sans-serif';c.textAlign='center';c.fillText('🚁 수송 드론 패드',w/2,44)}),transparent:true}));padLab.position.set(0,4.3,0);pad.add(padLab);
  const drone=new THREE.Group();drone.position.set(PAD.x,1.2,PAD.z);scene.add(drone);{BX(1,.3,1,M(0x2a2e3a),0,0,0,drone);for(const[x,z]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){CY(.4,.4,.04,M(0x9aa),x,.15,z,drone,10);BX(.06,.06,.06,MB(0x4aff9a),x,.2,z,drone)}const cap=CY(.16,.16,.7,MB(0x9ae8ff),0,-.5,0,drone,10);cap.visible=false;drone.userData.cap=cap}
  let droneT=0,droneState='idle';
  const siteObjs=[];
  function rigModel(done){const g=new THREE.Group();scene.add(g);for(const a of[0,2.1,4.2])CY(.05,.05,2.6,M(0x7a7a88),Math.cos(a)*.7,1.2,Math.sin(a)*.7,g,5).rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2);const drl=CY(.12,.12,1.8,M(0xd8d8e0),0,1.1,0,g,8);const rg=new THREE.Mesh(new THREE.RingGeometry(1.0,1.25,28),MA(done?0x4ad8ff:0xff9a3a,.9));rg.rotation.x=-Math.PI/2;rg.position.y=.08;g.add(rg);const hole=new THREE.Mesh(new THREE.CircleGeometry(.5,16),MB(0x0a3a6a));hole.rotation.x=-Math.PI/2;hole.position.y=.06;g.add(hole);return {g,drl,rg}}
  const liveRig=rigModel(false);liveRig.g.visible=false;
  function mkSpot(x,z){const r=rigModel(true);r.g.position.set(x,0,z);r.drl.position.y=.8;r.drl.scale.y=.6;return {x,z,g:r.g,drl:r.drl,rg:r.rg,done:true}}

  /* ---- 이펙트 ---- */
  const fx=[],FLOES=[];
  const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.13,.13,.13),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(1,5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1)})}};
  function mkFloe(){const side=Math.floor(Math.random()*4);let x,z,vx,vz;const sp=rnd(3.2,4.4);if(side===0){x=-19;z=rnd(-7,9);vx=sp;vz=rnd(-.8,.8)}else if(side===1){x=19;z=rnd(-7,9);vx=-sp;vz=rnd(-.8,.8)}else if(side===2){z=-13;x=rnd(-12,12);vz=sp;vx=rnd(-.8,.8)}else{z=15;x=rnd(-12,12);vz=-sp;vx=rnd(-.8,.8)}
    const g=new THREE.Group();g.position.set(x,.5,z);scene.add(g);const r=rnd(1.1,1.6);const body=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),M(0xe8f6ff));body.scale.y=.55;g.add(body);const b2=new THREE.Mesh(new THREE.DodecahedronGeometry(r*.6,0),M(0xbfe0f8));b2.position.set(r*.7,-.1,r*.3);b2.scale.y=.5;g.add(b2);
    FLOES.push({x,z,vx,vz,g,r:r+.35,spin:rnd(-.8,.8)})}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const galeE=document.createElement('div');galeE.className='gale';wrap.appendChild(galeE);
  const drillE=document.createElement('div');drillE.className='drill';drillE.innerHTML='<u></u>';wrap.appendChild(drillE);const drillU=drillE.firstChild;
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:PAD.x,z:PAD.z-2.4,vx:0,vz:0,fx:0,fz:-1,ft:0,stun:0,fall:0,act:0,actT:0,cd:0,anchor:0,anchorCd:0,drill:null,sample:0,inv:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,falls=0,delivered=0,anchors=0,shake=0,fadeDmg=0,flashA=0,end=null,camX=0,count=0,winT=0,collT=3.5,floeT=9,winFlash=0;
  const gust={phase:'idle',t:6,dx:1,dz:0,hit:false};
  const fails=()=>falls;
  const collapsePct=()=>usable?Math.round(brokenN/usable*100):0;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='Space'){e.preventDefault();if(!e.repeat)jump()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='⛏<br>K';const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#0a2a4acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.appendChild(rs);let rsT=0;
  function restartAsk(){if(state==='ready'||state==='over')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a2a4acc';cleanupOv();startGame();return}rsT=2.6;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a2a4acc'}},2600)}
  const cleanupOv=()=>{wrap.querySelectorAll('.ov').forEach(o=>o.remove())};
  rs.addEventListener('pointerdown',e=>{e.stopPropagation()});rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  const jb=document.createElement('div');jb.className='btn j';jb.innerHTML='⤒<br>점프';wrap.append(stick,kb,jb);jb.addEventListener('pointerdown',e=>{e.preventDefault();jump()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 얼음 로직 ---- */
  function addStress(i,v){if(prot[i]||cst[i]===2)return;stress[i]=Math.min(1.2,stress[i]+v);dirty.add(i);if(stress[i]>=1&&cst[i]===0){cst[i]=1;ctm[i]=.55;sndCrackWarn()}}
  function breakCell(i){cst[i]=2;stress[i]=1;brokenN++;dirty.add(i);const cx=i%GW,cz=Math.floor(i/GW);spk(cx+X0+.5,.3,cz+Z0+.5,12,[0xffffff,0xbfe0f8,0x6ab0e0],4);sndBreak();shake=Math.max(shake,.08);
    for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,nz=cz+dz;if(inb(nx,nz))addStress(idx(nx,nz),.28)}}
  const isWaterAt=(x,z)=>{const[cx,cz]=cellOf(x,z);return !inb(cx,cz)||cst[idx(cx,cz)]===2};
  function initIce(){stress.fill(0);cst.fill(0);ctm.fill(0);prot.fill(0);brokenN=0;
    for(let cz=0;cz<GH;cz++)for(let cx=0;cx<GW;cx++){const x=cx+X0+.5,z=cz+Z0+.5;if(hyp(x-PAD.x,z-PAD.z)<PAD.r+.6)prot[idx(cx,cz)]=1}
    usable=NC-prot.reduce((a,b)=>a+b,0);
    for(let k=0;k<14;k++){const i=Math.floor(rnd(0,NC));if(!prot[i]&&hyp((i%GW)+X0+.5-P.x,Math.floor(i/GW)+Z0+.5-P.z)>5)stress[i]=rnd(.45,.7)}
    for(let cx=0;cx<GW;cx++){stress[idx(cx,0)]=Math.max(stress[idx(cx,0)],.35);stress[idx(cx,GH-1)]=Math.max(stress[idx(cx,GH-1)],.35)}
    for(let cz=0;cz<GH;cz++){stress[idx(0,cz)]=Math.max(stress[idx(0,cz)],.35);stress[idx(GW-1,cz)]=Math.max(stress[idx(GW-1,cz)],.35)}
    ICE.splice(0).forEach(o=>scene.remove(o.m));ICEX.splice(0).forEach(o=>scene.remove(o));for(let k=0;k<3;k++){const x=rnd(-10,10),z=rnd(-5,5);if(SITES.some(s=>hyp(s[0]-x,s[1]-z)<3.5)){k--;continue}const m=new THREE.Mesh(new THREE.CircleGeometry(2.3,28),new THREE.MeshBasicMaterial({color:0x6fa6dc,transparent:true,opacity:.55}));m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);scene.add(m);const sh=new THREE.Mesh(new THREE.RingGeometry(2.0,2.3,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));sh.rotation.x=-Math.PI/2;sh.position.set(x,.035,z);scene.add(sh);ICEX.push(sh);ICE.push({x,z,r:2.3,m})}
    fullRedraw()}

  /* ---- K ---- */
  const JT=.8;function jump(){if(state!=='play'||P.jt>0||P.fall>0||P.stun>0||P.drill||P.anchor>0)return;P.jt=JT;tone(420,760,.14,'sine',.16);noise(.08,2200,2,'highpass',.1);spk(P.x,.1,P.z,4,[0xffffff,0xbfe0f8],1.5)}
  const airY=()=>P.jt>0?1.5*Math.sin(Math.PI*(1-P.jt/JT)):0;
  function nearSite(){if(delivered+(P.sample?1:0)>=5||nearPad())return null;const[cx,cz]=cellOf(P.x,P.z);if(!inb(cx,cz)||cst[idx(cx,cz)]===2)return null;return {x:P.x,z:P.z}}
  const nearPad=()=>hyp(P.x-PAD.x,P.z-PAD.z)<PAD.r+.3;
  function kdown(){
    if(state!=='play'||P.fall>0||P.stun>0)return;
    const gustNear=gust.phase!=='idle';
    if(gustNear&&P.anchorCd<=0){anchorNow();return}
    if(P.drill)return;
    if(P.sample&&nearPad()){deliver();return}
    const s=!P.sample&&nearSite();if(s){if(siteObjs.some(o=>hyp(o.x-P.x,o.z-P.z)<2.6)){say('이미 시추한 곳이다 — 조금 떨어진 다른 곳에서!',1.6);return}P.drill={site:s,t:0,tick:0};P.vx=P.vz=0;say('⛏ 시추 중… 3초간 제자리에서 버텨라! (돌풍엔 K = 피켈)',2.4);sndDrill();return}
    if(P.anchorCd<=0){anchorNow();return}
  }
  function anchorNow(){P.anchor=1.9;P.anchorCd=3.2;P.vx=P.vz=0;P.act=.4;P.actT=0;sndAnchor();spk(P.x,.2,P.z,10,[0xffffff,0xbfe0f8],3);if(gust.phase!=='idle'){anchors++;shout('🧗 아이스 피켈 고정!',.9)}else say('⛏ 피켈 고정 (쿨타임 3초)',1)}
  function deliver(){P.sample=0;delivered++;coreCarry.visible=false;sndLaunch();flashA=.35;shout('🚁 샘플 전송! '+delivered+' / 5',1.4);droneState='launch';droneT=0;drone.userData.cap.visible=true;spk(PAD.x,1.5,PAD.z,18,[0x9ae8ff,0xffffff],5);if(delivered>=5)win();else say('다음 코어 채취 지점으로! 같은 길은 얼음이 약해져 있다',2.4)}
  function win(){
    if(state==='win'||state==='over')return;state='win';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,falls,delivered,anchors,collapse:collapsePct(),fails:f,time:Math.round(clock)}};sndWin();flashA=1;shout('🧊 코어 샘플 5종 확보! 탐사 성공',4);
    setTimeout(()=>{overlay(`<h2>🧊 탐사 성공!</h2><p>5곳의 심층 코어를 모두 기지로 보냈다. 고대 기후의 기록이 확보됐다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (빙하에 빠짐) · 피켈로 돌풍 버팀 ${anchors}회 · 빙붕 붕괴 ${collapsePct()}% · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done)},3200)}
  function resetGame(){FLOES.splice(0).forEach(f=>scene.remove(f.g));P.x=PAD.x;P.z=PAD.z-2.4;P.vx=P.vz=0;P.stun=0;P.fall=0;P.act=0;P.cd=0;P.anchor=0;P.anchorCd=0;P.jt=0;P.drill=null;P.sample=0;P.inv=0;coreCarry.visible=false;delivered=0;
    siteObjs.splice(0).forEach(s=>scene.remove(s.g));initIce();gust.phase='idle';gust.t=6;collT=3.5;floeT=9;droneState='idle';drone.position.set(PAD.x,1.2,PAD.z);drone.userData.cap.visible=false;
    state='count';count=3;say('🧊 빙붕 탐사 시작! 밟은 얼음은 약해진다',1.8)}
  function startGame(){end=null;winT=0;drone.visible=true;falls=0;anchors=0;clock=0;resetGame()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt0){
    const dt=dt0;
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.4);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('🧊 탐사 시작!',1);say('아무 곳에서나 K로 시추 → 파란 드론 패드로 가져가라',3)}}
    if(state==='play'){clock+=dt0;stepPlayer(dt);stepIce(dt);stepWeather(dt)}
    if(state==='win')winT+=dt0;
    /* 드론 */
    if(droneState==='launch'){droneT+=dt0;drone.position.set(PAD.x+droneT*6,1.2+droneT*droneT*5,PAD.z-droneT*3);drone.rotation.z=-.3;if(droneT>2.2){droneState='away';droneT=0;drone.visible=false}}
    else if(droneState==='away'){droneT+=dt0;if(droneT>1.5&&state!=='win'){droneState='idle';drone.visible=true;drone.rotation.z=0;drone.position.set(PAD.x,1.2,PAD.z);drone.userData.cap.visible=false}}
    else{drone.position.y=1.2+Math.sin(performance.now()/300)*.12}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=10*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<-.3){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  function stepIce(dt){
    let any=false;
    for(let i=0;i<NC;i++){
      if(cst[i]===1){ctm[i]-=dt;dirty.add(i);if(ctm[i]<=0)breakCell(i)}
      else if(cst[i]===0&&stress[i]>0&&stress[i]<.6&&!prot[i]){stress[i]=Math.max(0,stress[i]-.05*dt);if(stress[i]>.01&&Math.random()<.02)dirty.add(i)}}
    /* 가장자리부터 서서히 붕괴 (전체의 70%까지만 진행) */
    collT-=dt;if(collT<=0&&brokenN/usable<.7){collT=rnd(2.6,3.6);for(let k=0;k<2;k++){for(let t=0;t<25;t++){const i=Math.floor(rnd(0,NC)),cx=i%GW,cz=Math.floor(i/GW);if(prot[i]||cst[i]===2)continue;let wet=false;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,nz=cz+dz;if(!inb(nx,nz)||cst[idx(nx,nz)]===2)wet=true}if(wet){addStress(i,.35);break}}}}
    if(dirty.size){dirty.forEach(i=>drawCell(i));dirty.clear();floorTex.needsUpdate=true}}
  function stepWeather(dt){
    /* 돌풍 */
    gust.t-=dt;
    if(gust.phase==='idle'&&gust.t<=0){gust.phase='warn';gust.t=1.5;const a=rnd(0,6.28);gust.dx=Math.cos(a);gust.dz=Math.sin(a);gust.hit=false;sndGust();say('💨 돌풍 경보! 방향을 확인하고 K = 아이스 피켈',1.5)}
    else if(gust.phase==='warn'&&gust.t<=0){gust.phase='blow';gust.t=1.7}
    else if(gust.phase==='blow'&&gust.t<=0){gust.phase='idle';gust.t=rnd(7,10)-Math.min(2,delivered*.5)}
    if(gust.phase==='blow'&&P.fall<=0){if(P.anchor>0){/* 버팀 */}else{if(P.drill&&!gust.hit){gust.hit=true;P.drill=null;say('돌풍에 밀려 시추가 중단됐다!',1.6);fadeDmg=.3}}}
    /* 유빙 */
    floeT-=dt;if(floeT<=0&&FLOES.length<(delivered>=2?3:2)){mkFloe();floeT=rnd(7,10)}
    for(let i=FLOES.length-1;i>=0;i--){const f=FLOES[i];f.x+=f.vx*dt;f.z+=f.vz*dt;f.g.position.set(f.x,.5+Math.sin(clock*2+i)*.06,f.z);f.g.rotation.y+=f.spin*dt;
      const[cx,cz]=cellOf(f.x,f.z);if(inb(cx,cz)&&cst[idx(cx,cz)]!==2&&Math.random()<dt*6)addStress(idx(cx,cz),.35);
      if(P.fall<=0&&P.inv<=0&&airY()<.7&&hyp(P.x-f.x,P.z-f.z)<f.r+.45){const dx=P.x-f.x,dz=P.z-f.z,L=hyp(dx,dz)||1;P.vx=dx/L*9;P.vz=dz/L*9;P.stun=.45;P.inv=.7;P.drill=null;shake=.25;fadeDmg=.4;sndHit();shout('🧊 유빙 충돌!',.9);spk(P.x,1,P.z,10,[0xffffff,0xbfe0f8],4)}
      if(Math.abs(f.x)>24||f.z<-18||f.z>20){scene.remove(f.g);FLOES.splice(i,1)}}
    /* 눈보라 */
    const pa=snGeo.attributes.position.array;const wx=gust.phase==='blow'?gust.dx*14:(gust.phase==='warn'?gust.dx*6:-1.5),wz=gust.phase==='blow'?gust.dz*14:(gust.phase==='warn'?gust.dz*6:.4);
    for(let i=0;i<SN;i++){pa[i*3]+=wx*dt;pa[i*3+2]+=wz*dt;pa[i*3+1]-=1.2*dt;if(pa[i*3+1]<.2)pa[i*3+1]=12;if(pa[i*3]>24)pa[i*3]=-24;if(pa[i*3]<-24)pa[i*3]=24;if(pa[i*3+2]>18)pa[i*3+2]=-14;if(pa[i*3+2]<-14)pa[i*3+2]=18}snGeo.attributes.position.needsUpdate=true}
  function stepPlayer(dt){
    P.jt=Math.max(0,(P.jt||0)-dt);P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);P.act=Math.max(0,P.act-dt);P.actT+=dt;P.inv=Math.max(0,P.inv-dt);P.anchor=Math.max(0,P.anchor-dt);P.anchorCd=Math.max(0,P.anchorCd-dt);
    if(P.fall>0){P.fall-=dt;if(P.fall<=0){/* 기지로 구조 */P.x=PAD.x;P.z=PAD.z-1.2;P.vx=P.vz=0;P.inv=1.4;P.stun=.3;me.g.scale.setScalar(SC)}else{me.g.scale.setScalar(SC*Math.max(.05,P.fall/1.2));return}}
    const [ix,iz,L]=inDir();
    const slick=ICE.some(o=>hyp(P.x-o.x,P.z-o.z)<o.r);
    let sp=P.jt>0?8:6;if(P.stun>0)sp=0;if(P.anchor>0||P.drill)sp=P.drill?0:1.5;
    const acc=P.anchor>0?50:(slick?4:30);
    if(P.drill&&L>.3){P.drill=null;say('시추를 멈췄다 — 다시 K',1.2)}
    P.vx+=clamp(ix*sp-P.vx,-acc*dt,acc*dt);P.vz+=clamp(iz*sp-P.vz,-acc*dt,acc*dt);
    if(P.drill){P.vx=P.vz=0}
    if(gust.phase==='blow'&&P.anchor<=0){P.x+=gust.dx*5.5*dt;P.z+=gust.dz*5.5*dt}
    P.x=clamp(P.x+P.vx*dt,X0+.4,X0+GW-.4);P.z=clamp(P.z+P.vz*dt,Z0+.4,Z0+GH-1.6);
    if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}
    /* 발밑 얼음 약화 */
    const[cx,cz]=cellOf(P.x,P.z);const ci=idx(cx,cz);
    if(P.jt>0){P.lastCi=-1}else if(ci!==P.lastCi){P.lastCi=ci;if(!prot[ci]&&cst[ci]!==2&&hyp(P.vx,P.vz)>.6){addStress(ci,.2);if(Math.random()<.5){noise(.08,3800,4,'bandpass',.1);spk(P.x,.15,P.z,3,[0xffffff,0xbfe0f8],1.6)}}}
    if(P.jt<=0&&!P.drill&&!prot[ci]&&cst[ci]!==2){addStress(ci,(hyp(P.vx,P.vz)>.6?.5:.25)*dt)}
    /* 시추 진행 */
    if(P.drill){P.drill.t+=dt;P.drill.tick-=dt;if(P.drill.tick<=0){P.drill.tick=.18;sndDrill();spk(P.x,.3,P.z,3,[0xffffff,0xbfe0f8],2)}shake=Math.max(shake,.03);
      if(P.drill.t>=2.8){const s=P.drill.site;P.drill=null;P.sample=1;siteObjs.push(mkSpot(s.x,s.z));coreCarry.visible=true;sndDone();flashA=.3;shout('🧊 코어 샘플 확보!',1.2);say('드론 패드(파란 원)로 가져가 K!',2.4);spk(s.x,1,s.z,18,[0x9ae8ff,0xffffff],5)}}
    /* 낙수 */
    if(P.fall<=0&&P.inv<=0&&P.jt<=0&&isWaterAt(P.x,P.z)){fallIn()}
  }
  function fallIn(){falls++;P.fall=1.2;P.drill=null;P.anchor=0;P.vx=P.vz=0;sndFall();shake=.3;fadeDmg=.7;shout('🌊 얼음이 갈라져 빠졌다!',1.3);spk(P.x,.4,P.z,22,[0xffffff,0x6ab0e0,0x2a6aa0],5);
    if(P.sample){P.sample=0;coreCarry.visible=false;const t=siteObjs.pop();if(t)scene.remove(t.g);say('샘플을 잃었다! 다른 곳에서 다시 시추하자',2)}}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,P.fall>0?-.4*(1-P.fall/1.2):airY(),P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.z=P.stun>0?Math.sin(t*40)*.08:0;
    if(P.fall>0)pose(me,'flinch',t*4);else if(P.jt>0)pose(me,'cheers',t*8);else if(P.stun>0)pose(me,'flinch',t*3);else if(P.drill||P.act>0||P.anchor>0)pose(me,'lift',P.actT*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,state==='win'?'cheers':'idle',t);
    pickG.visible=P.anchor>0;pickG.position.set(.5,P.anchor>0?.9:1.3,.5);pickG.rotation.x=P.anchor>0?.9:0;
    shadowM.position.set(P.x,.05,P.z);
    seaM.material.map.offset.set(t*.004,t*.003);BERGS.forEach((o,n)=>{o.g.position.y=o.y0+Math.sin(t*.8+o.ph)*.08;if(!o.bear)o.g.rotation.z=Math.sin(t*.5+o.ph)*.03;else o.g.userData.bb.position.x=Math.sin(t*.4)*.5});AURS.forEach((a,n)=>{a.material.opacity=(.7-n*.15)*(.75+.25*Math.sin(t*.9+n*2));a.position.x=-10+n*14+Math.sin(t*.15+n)*5});
    snow.visible=true;
    liveRig.g.visible=!!P.drill;if(P.drill){liveRig.g.position.set(P.drill.site.x,0,P.drill.site.z);liveRig.drl.position.y=1.1+Math.sin(t*50)*.05-(P.drill.t/2.8)*.5;liveRig.rg.scale.setScalar(1+Math.sin(t*10)*.08)}
    padLab.quaternion.copy(cam.quaternion);padR.material.opacity=P.sample?.6+Math.sin(t*8)*.35:.9;
    /* HUD */
    hpE.textContent='🧊 코어 샘플 '+delivered+' / 5'+(P.sample?' · 📦 운반 중':'');
    rtE.textContent='❄ 빙붕 붕괴 '+collapsePct()+'%';
    midE.innerHTML=`<span>피켈 버팀 ${anchors}회</span><small>실수(추락) ${fails()}</small>`;
    scU.style.width=(delivered/5*100)+'%';scS.textContent=`샘플 전송 ${delivered}/5 — 같은 길을 반복해 밟으면 얼음이 갈라진다`;
    galeE.className='gale'+(gust.phase!=='idle'?' on':'')+(gust.phase==='blow'?' blow':'');galeE.textContent=gust.phase==='warn'?'💨 돌풍 경보! ('+['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(gust.dz,gust.dx)/(Math.PI/4))+8)%8]+') K = 피켈':(gust.phase==='blow'?(P.anchor>0?'🧗 버티는 중!':'💨 돌풍! K = 피켈'):'');
    drillE.className='drill'+(P.drill?' on':'');drillU.style.width=P.drill?Math.min(100,P.drill.t/2.8*100)+'%':'0';
    let pr='';if(state==='play'){if(P.fall>0)pr='🌊 구조 중…';else if(P.stun>0)pr='충격으로 휘청…';else if(P.drill)pr='⛏ 시추 중… 움직이지 마라';else if(gust.phase!=='idle'&&P.anchorCd<=0)pr='💨 K = 아이스 피켈 고정!';else if(P.sample&&nearPad())pr='🚁 K = 드론으로 전송!';else if(!P.sample&&nearSite())pr='⛏ K = 여기서 코어 시추 (아무 곳이나 OK)';else if(P.sample)pr='📦 드론 패드(파란 원)로 이동!';else pr='얼음판 아무 곳에서나 K = 코어 시추 (밟은 얼음은 약해진다)'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='⛏'&&pr.includes('K')||pr[0]==='💨'||pr[0]==='🚁');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=gust.phase==='blow'?'radial-gradient(circle,rgba(255,255,255,0) 40%,rgba(200,230,255,.45) 100%)':'';
    {camX+=(P.x*.2-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}if(gust.phase==='blow'){sx+=Math.sin(t*40)*.06}cam.position.set(camX+sx,17+sy,(Z0+GH/2)+23.5);cam.lookAt(camX*.7,2.5,(Z0+GH/2)-5)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[극지 연구원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__poDbg={P,siteObjs,FLOES,ICE,gust,keys,stress,cst,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get delivered(){return delivered},get falls(){return falls},get anchors(){return anchors},get fails(){return fails()},get collapse(){return collapsePct()},get brokenN(){return brokenN},mkFloe,cellOf,idx,GW,GH,X0,Z0,PAD,SITES,addStress,breakCell,isWaterAt};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="og1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1830"/><stop offset="1" stop-color="#1c4a7a"/></linearGradient><radialGradient id="ogv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#og1)"/><path d="M0 200L120 90L220 200L320 70L420 200L560 80L700 200L800 120V240H0Z" fill="#dff0ff" opacity=".85"/><path d="M0 130Q200 40 400 120T800 70" stroke="#3cffa0" stroke-width="30" fill="none" opacity=".35"/>
<polygon points="40,600 760,600 690,300 110,300" fill="#cfe8fa"/><path d="M300 360L330 410L310 470L350 520" stroke="#e62828" stroke-width="5" fill="none"/><path d="M520 340L500 400L540 450" stroke="#e62828" stroke-width="5" fill="none"/>
<polygon points="600,480 700,520 640,590 560,560" fill="#0a2a4a"/><circle cx="260" cy="470" r="46" fill="none" stroke="#ff9a3a" stroke-width="6"/><circle cx="520" cy="540" r="38" fill="none" stroke="#4ad8ff" stroke-width="6"/>
<g fill="#ff7a1a"><rect x="378" y="400" width="44" height="76" rx="10"/></g><circle cx="400" cy="382" r="17" fill="#f2c9a8"/><ellipse cx="400" cy="372" rx="22" ry="14" fill="#ff7a1a"/><rect x="430" y="400" width="6" height="80" fill="#7a5a32"/><rect x="415" y="400" width="36" height="6" fill="#cfd6e0"/>
<g stroke="#fff" stroke-width="3" opacity=".6"><path d="M100 250l40 10M300 280l40 10M620 260l40 10M700 330l40 10"/></g><rect width="800" height="600" fill="url(#ogv)"/></svg></div><div class="ic" style="--a:#3aa0ff;--b:#9ae8ff"><div class="ihd"><span class="tag">POLAR EXPEDITION · 살얼음판 탐사</span><h2>🧊 극지 연구원 게임</h2></div><p class="lead">빙붕 위에서 <b>코어 샘플 5개</b>를 채취해 드론으로 보내라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 이동! 내가 <b>밟은 얼음은 약해져 붉은 균열</b>이 생기고 결국 갈라져요. 같은 길을 자꾸 밟지 마세요</span></li><li><i>2</i><span><b>얼음판 아무 곳에서나 K</b> = 시추 시작! 3초 동안 <b>제자리에서</b> 버티면 샘플 획득 (시추 중엔 얼음이 약해지지 않아요)</span></li><li><i>★</i><span><b>SPACE</b> = 점프! 공중에서는 발밑 얼음이 안 약해지고 유빙도 피할 수 있어요. 갈라진 틈도 뛰어넘을 수 있어요 (착지할 곳이 바다면 빠져요)</span></li><li><i>3</i><span>샘플을 들고 <b>파란 드론 패드</b>에서 <b>K</b> = 전송! (5개 전송하면 클리어)</span></li><li><i>4</i><span><b>💨 돌풍 경보</b>가 뜨면 <b>K = 아이스 피켈</b>로 버티기! 안 하면 밀려나요. 🧊 유빙 충돌과 미끄러운 검은 얼음도 조심</span></li><li class="w"><i>!</i><span>물에 빠지면 실수 (들고 있던 샘플도 잃어요). 시간 제한은 없지만 빙붕은 가장자리부터 서서히 부서져요</span></li></ul></div>`,'▶ 탐사 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_polar={title:'극지 연구원 게임',run};
})();
