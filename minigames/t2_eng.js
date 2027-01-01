/* ===== 엔지니어 게임 — 공진 주파수 상쇄 & 회전 토크 동기화: 폭주하는 대형 기계 진동 잡기 (직업별 미니게임 · 엔지니어) =====
 * 중공업 플랜트. 터빈·원심분리기·댐퍼 코어가 공진한다. 편심 반대쪽 댐퍼 스팟에서 역위상 펄스로 진동을 상쇄하고, 토크를 동기화한다.
 * W A S D : 플랜트 바닥 이동 (붉은 공진 링·충격 파편 피하기 — 댐퍼 스팟 위는 안전)
 * K       : ① 붉은 링이 노란 댐퍼 원에 겹칠 때 = 역위상 펄스(편심 반대쪽 스팟에서만) ② 진폭이 낮아지면 = 흰 공이 황금 구간에 들 때 토크 동기화
 * 시간 제한 없음, 점프 없음. 실수 = 위상 불일치 · 링/파편 피격 · 균열 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=13.4,BZ0=8.2,PR=.45,RD=3.2,R0=1.3,R1=7.2;
const CSS=`#mgEn{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgEn canvas.main{display:block;width:100%;height:100%}
#mgEn .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgEn .hud b{font-size:20px;white-space:nowrap}
#mgEn .hud .mid{text-align:center;font-size:17px}
#mgEn .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgEn .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgEn .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgEn .bar.f i{background:#7ed957}


#mgEn .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgEn .msg.on{opacity:1}
#mgEn .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgEn .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgEn .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgEn .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgEn .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgEn .ov b{font-weight:800;color:#fff3b0}
#mgEn .ov .keys{font-size:15px;color:#ffe9a8}
#mgEn .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgEn .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgEn .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgEn .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgEn .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgEn .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgEn .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgEn .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgEn .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgEn .ic ul.rl li.w{border-left-color:#ff5a48}
#mgEn .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgEn .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgEn .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgEn .ov{padding:20px 16px 44px}#mgEn .ic{gap:10px;padding:26px 22px 22px}#mgEn .ic h2{font-size:34px}#mgEn .ic p.lead{font-size:18px;line-height:1.4}#mgEn .ic ul.rl{gap:6px}#mgEn .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgEn .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgEn .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgEn .ic h2{font-size:36px}#mgEn .ic ul.rl li{font-size:16px}}
#mgEn .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgEn .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgEn .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgEn .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgEn .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgEn .bar{height:5px;margin-top:2px}#mgEn .hud b{font-size:16px}}
@media (pointer:coarse){#mgEn .stick{display:block}#mgEn .btn{display:flex}}







#mgEn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgEn .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgEn .radio.on{opacity:1}
#mgEn .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgEn .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgEn .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgEn .radio{top:36px;font-size:11.5px}#mgEn canvas.map{top:34px;width:90px;height:58px}#mgEn .hud b{font-size:16px}}

#mgEn .ov{background:rgba(6,10,6,.94)}
#mgEn .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgEn .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgEn .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgEn .ic ul.rl li b{color:#ffe27a}
#mgEn .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgEn .ic p.lead{font-size:20px}#mgEn .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgEn .ic ul.rl li{font-size:16px}}
#mgEn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgEn .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgEn .fade.on{opacity:.85}
#mgEn .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgEn .bigmsg.on{opacity:1;transform:scale(1)}
#mgEn .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgEn .gauge.on{display:block}
#mgEn .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgEn .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgEn .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgEn .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgEn .msg{font-size:28px;color:#fff}
#mgEn .hud b{font-size:22px}
@media (max-width:600px){#mgEn .bigmsg{font-size:44px}}
`;
const CSS2=`#mgEn{background:#0c0f14}
#mgEn .gbar{position:absolute;top:40px;width:min(300px,40vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgEn .gbar.l{left:10px;top:142px}#mgEn .gbar.r{right:10px;text-align:right}
#mgEn .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgEn .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .2s}
#mgEn .gbar.l u{background:linear-gradient(90deg,#ffb03a,#ff3a2a)}#mgEn .gbar.l.hot div{animation:hot .3s infinite alternate}@keyframes hot{to{box-shadow:0 0 14px #ff3a2a}}
#mgEn .amps{position:absolute;right:10px;top:40px;display:flex;flex-direction:column;gap:4px;pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000;text-align:right}
#mgEn .amps div{min-width:190px}#mgEn .amps i{display:block;height:12px;border-radius:6px;border:2px solid #fff8;background:#000a;overflow:hidden;margin-top:2px}#mgEn .amps b{display:block;height:100%;margin-left:auto;background:linear-gradient(90deg,#ff3a2a,#ffb03a);transition:width .2s}#mgEn .amps div.sy b{background:linear-gradient(90deg,#ffd447,#fff0a0)}#mgEn .amps div.tq b{background:linear-gradient(90deg,#3af0ff,#8affd8)}
#mgEn .combo{position:absolute;left:10px;top:190px;font:900 18px 'Do Hyeon','Noto Sans KR',sans-serif;color:#3af0ff;text-shadow:0 2px 0 #00303a,0 0 10px #3af0ff;pointer-events:none}
#mgEn .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important}
#mgEn .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgEn .alert.on{opacity:1}
#mgEn .slate{position:absolute;left:50%;top:76%;transform:translate(-50%,-50%);width:min(460px,86vw);background:#0a1a24;border:3px solid #3af0ff;border-radius:12px;color:#cff;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 0 40px #3af0ff55;z-index:30;pointer-events:none}
#mgEn .slate div{padding:18px 10px}#mgEn .slate small{display:block;font-size:15px;color:#8ad8e8;margin-top:6px}
#mgEn .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#0a1a24;border:2px solid #3af0ff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgEn .rep b{color:#3af0ff}
#mgEn .osc{position:absolute;left:10px;bottom:12px;width:240px;height:96px;border:2px solid #2a6a7a;border-radius:8px;background:#031016d0;pointer-events:none;box-shadow:0 0 12px #3af0ff33}
@media (max-width:640px){#mgEn .amps div{min-width:120px}#mgEn .osc{width:150px;height:64px;bottom:90px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgEnCss')){const s=document.createElement('style');s.id='mgEnCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgEn';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c0f14);scene.fog=new THREE.Fog(0x0c0f14,40,80);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xdfe8ff,0x2a2620,.95);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xfff4e0,.6);sun.position.set(-6,16,8);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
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
  const sndThump=a=>{tone(58,38,.45,'sine',.08+.16*Math.min(1,a));noise(.15,180,1,'lowpass',.06*a)};
  const sndPerfect=()=>{tone(880,1320,.18,'triangle',.08);tone(1760,1760,.35,'sine',.06,.08)};
  const sndGreat=()=>tone(700,1050,.18,'triangle',.07);
  const sndMis=()=>{tone(220,140,.3,'sawtooth',.09);noise(.2,2500,1,'bandpass',.12)};
  const sndHit=()=>{tone(160,70,.3,'sawtooth',.11);noise(.2,900,1,'lowpass',.2)};
  const sndSync=()=>{tone(200,800,.6,'sawtooth',.04);[392,494,587,784].forEach((f,i)=>tone(f,f,.7,'triangle',.07,.15+i*.06))};
  const sndOver=()=>{tone(100,1600,.9,'sawtooth',.06);noise(.8,3000,1,'highpass',.06)};
  const sndWarn=()=>{tone(1000,1000,.06,'square',.03);tone(800,800,.06,'square',.03,.09)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.12);tone(f*2,f*2,.5,'triangle',.04)},i*130))};
  let hum=null;function humStart(){const a=ac();if(!a||hum)return;try{const o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();o.type='sawtooth';o.frequency.value=60;f.type='lowpass';f.frequency.value=300;g.gain.value=.022;o.connect(f);f.connect(g);g.connect(a.destination);o.start();hum={o,f,g}}catch(e){}}

  /* ---- 플랜트 플로어 ---- */
  const plateT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4a5058';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const c=rnd(-14,14);g.fillStyle=`rgba(${80+c},${86+c},${94+c},.5)`;g.fillRect(rnd(0,w),rnd(0,h),2,2)}
    g.strokeStyle='#2e3238';g.lineWidth=4;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke()}
    g.strokeStyle='rgba(140,150,160,.35)';g.lineWidth=2;for(let y=0;y<h;y+=32)for(let x=(y/32%2)*16;x<w;x+=32){g.beginPath();g.moveTo(x,y+6);g.lineTo(x+10,y+16);g.stroke()}
    g.fillStyle='#8a929a';for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){[[8,8],[120,8],[8,120],[120,120]].forEach(([a,b])=>{g.beginPath();g.arc(i*128+a,j*128+b,3,0,7);g.fill()})}});
  plateT.wrapS=plateT.wrapT=THREE.RepeatWrapping;plateT.repeat.set(7,4);
  flat(new THREE.PlaneGeometry(29,18.4),M(0xffffff,{map:plateT}),0,0,0);
  flat(new THREE.PlaneGeometry(100,80),M(0x1a1c20),0,-.05,0);
  const hzT=canvasTex(256,32,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.fillStyle='#f2c81a';for(let x=-32;x<w+32;x+=32){g.beginPath();g.moveTo(x,h);g.lineTo(x+16,h);g.lineTo(x+32,0);g.lineTo(x+16,0);g.fill()}});hzT.wrapS=THREE.RepeatWrapping;
  [[0,-9.2,29,.5],[0,9.2,29,.5],[-14.5,0,.5,18.4],[14.5,0,.5,18.4]].forEach(([x,z,w,d])=>{const t=hzT.clone();t.wrapS=THREE.RepeatWrapping;t.repeat.set(Math.max(w,d)/2,1);t.needsUpdate=true;const m=flat(new THREE.PlaneGeometry(Math.max(w,d),.5),MB(0xffffff,{map:t}),x,.02,z);if(d>w)m.rotation.z=Math.PI/2});
  /* 바닥 도색: 작업 구역 · 보행선 · 안내 글자 · 드럼통과 공구함 */
  {const paint=canvasTex(1024,640,(g,w,h)=>{const X=x=>(x+14.5)/29*w,Z=z=>(z+9.2)/18.4*h;g.strokeStyle='rgba(242,200,26,.75)';g.lineWidth=7;g.setLineDash([26,14]);g.strokeRect(X(-12),Z(-7),X(12)-X(-12),Z(7)-Z(-7));g.setLineDash([]);
      g.fillStyle='rgba(30,120,90,.35)';g.fillRect(X(-14.2),Z(-1),X(-7)-X(-14.2),Z(1)-Z(-1));g.fillRect(X(7),Z(-1),X(14.2)-X(7),Z(1)-Z(-1));
      g.fillStyle='rgba(255,255,255,.55)';for(const s of[-1,1])for(let k=0;k<5;k++){const x=X(s*(8+k*1.3));g.beginPath();g.moveTo(x+s*14,Z(0));g.lineTo(x-s*8,Z(-.6));g.lineTo(x-s*8,Z(.6));g.fill()}
      g.font='900 34px sans-serif';g.textAlign='center';g.fillStyle='rgba(242,200,26,.8)';g.fillText('DANGER · 회전체 주의',X(0),Z(6.2));g.fillText('ZONE A',X(-9),Z(-5));g.fillText('ZONE B',X(9),Z(-5));
      for(const [x,z] of[[-5,3],[6,-4],[10,5],[-10,6],[2,-6]]){const gr=g.createRadialGradient(X(x),Z(z),4,X(x),Z(z),60);gr.addColorStop(0,'rgba(10,8,6,.22)');gr.addColorStop(1,'rgba(10,8,6,0)');g.fillStyle=gr;g.fillRect(X(x)-70,Z(z)-70,140,140)}});
    flat(new THREE.PlaneGeometry(29,18.4),new THREE.MeshBasicMaterial({map:paint,transparent:true,depthWrite:false}),0,.012,0);
    for(const s of[-1,1]){[[6.2,0xc8a020],[7,0x2a6ac8],[7.8,0xc84a2a]].forEach(([z,c])=>{CY(.4,.4,1.1,M(c),s*15.8,.55,z,null,14);CY(.42,.42,.08,M(0x2a2e34),s*15.8,.8,z,null,14)});BX(1.1,.7,2,M(0xc83a2a),s*15.9,.35,-6.8);BX(1.15,.12,2.05,M(0x8a929c),s*15.9,.76,-6.8)}}
  /* 뒷벽 · 배관 · 탱크 · 관제실 */
  BX(40,10,.6,M(0x3a4048),0,5,-11.5);for(let i=0;i<9;i++)BX(.4,10,.8,M(0x2a3038),-18+i*4.5,5,-11.1);
  [[1.2,.9,0xc84a2a],[3.0,.6,0x3a7ac8],[4.4,.5,0x6a7a3a]].forEach(([y,r,c])=>{const p=CY(r*.5,r*.5,40,M(c),0,y+1.5,-10.6,null,12);p.rotation.z=Math.PI/2;for(let i=0;i<8;i++){const f=CY(r*.6,r*.6,.2,M(0x9a9aa0),-17+i*5,y+1.5,-10.6,null,12);f.rotation.z=Math.PI/2}});
  [-17.5,-15,15,17.5].forEach((x,i)=>{CY(1.1,1.1,5.5,M(i%2?0xb8bcc4:0xd8dce4),x,2.75,-8,null,20);const t=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,10,0,TAU,0,Math.PI/2),M(i%2?0xb8bcc4:0xd8dce4));t.position.set(x,5.5,-8);scene.add(t);BX(.5,.4,.02,MB(0xffd447),x,3,-6.88)});
  {const g=new THREE.Group();g.position.set(0,0,-10.9);scene.add(g);BX(8,3.2,.3,M(0x2a3038),0,6.4,0,g);const gl=BX(7.2,2.2,.05,MB(0x6ad0ff,{transparent:true,opacity:.55}),0,6.5,.18,g);
    const s=new THREE.Mesh(new THREE.PlaneGeometry(6,.6),MB(0xffffff,{map:canvasTex(384,40,(gg,w,h)=>{gg.fillStyle='#1a2a3a';gg.fillRect(0,0,w,h);gg.fillStyle='#8ae8ff';gg.font='400 28px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText('진동 제어 관제실 · VIBRATION LAB',w/2,30)})}));s.position.set(0,4.4,.2);g.add(s);BX(9,.2,1.5,M(0x5a6068),0,4.7,.8,g)}
  for(let i=0;i<6;i++){const x=-12+i*4.8;const pn=BX(1.4,1.8,.5,M(0x5a6a7a),x,.9,9.9);const sc_=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),MB(0xffffff,{map:canvasTex(128,80,(g,w,h)=>{g.fillStyle='#04121a';g.fillRect(0,0,w,h);g.strokeStyle='#3af0ff';g.lineWidth=3;g.beginPath();for(let x2=0;x2<w;x2++)g.lineTo(x2,40+Math.sin(x2*.15+i)*20*Math.exp(-x2/90));g.stroke()})}));sc_.position.set(x,1.3,9.64);sc_.rotation.y=Math.PI;scene.add(sc_)}

  /* ---- 연기 · 증기 ---- */
  const softT2=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.5,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add){if(puffs.length>160)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT2,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  /* ---- 난간 · 케이블 트레이 ---- */
  const YR=M(0xf2c81a);
  for(let i=0;i<=14;i++){[-1,1].forEach(sd=>CY(.06,.06,1.0,YR,sd*14.9,.5,-9+i*1.29,null,6))}
  [-1,1].forEach(sd=>{const r=CY(.06,.06,18.2,YR,sd*14.9,1.0,0,null,6);r.rotation.x=Math.PI/2;const r2=CY(.05,.05,18.2,YR,sd*14.9,.55,0,null,6);r2.rotation.x=Math.PI/2});
  [-1,1].forEach(sd=>BX(28,.12,.5,M(0x2a2e34),0,.06,sd*9.85));
  /* ---- 발전기 · 펌프 ---- */
  const fans=[];
  [[-17,-3.5],[-17,2.5],[17,-3.5],[17,2.5]].forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    if(i%2===0){BX(2.6,2.2,3.6,M(0x4a6a5a),0,1.1,0,g);for(let k=0;k<7;k++)BX(2.7,.06,.06,M(0x2a3a34),0,.5+k*.25,1.82,g);const fn=new THREE.Group();fn.position.set(0,2.25,0);g.add(fn);CY(.9,.9,.12,M(0x2a2e34),0,0,0,g,20).position.y=2.22;for(let k=0;k<5;k++){const b=BX(.75,.03,.22,M(0x8a929c),.38,.05,0,null);const pv=new THREE.Group();pv.rotation.y=k/5*TAU;b.rotation.x=.4;pv.add(b);fn.add(pv)}fans.push(fn);
      const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.45),MB(0xffffff,{map:canvasTex(256,64,(gg,w,h)=>{gg.fillStyle='#1a2a24';gg.fillRect(0,0,w,h);gg.fillStyle='#8affb0';gg.font='bold 30px monospace';gg.textAlign='center';gg.fillText('GEN-0'+(i/2+1)+' 6.6kV',w/2,42)})}));pl.position.set(x>0?-1.31:1.31,1.6,0);pl.rotation.y=x>0?-Math.PI/2:Math.PI/2;g.add(pl)}
    else{CY(.9,.9,2.4,M(0x2a6ac8),0,1.2,0,g,18);const t=new THREE.Mesh(new THREE.SphereGeometry(.9,18,8,0,TAU,0,Math.PI/2),M(0x2a6ac8));t.position.y=2.4;g.add(t);const pp=CY(.28,.28,3.2,M(0x9aa0a8),x>0?-1.6:1.6,.6,0,g,10);pp.rotation.z=Math.PI/2;BX(.5,.5,.5,M(0xc84a2a),x>0?-1.1:1.1,.6,0,g)}});
  /* ---- 벽 계기판 · 경광등 ---- */
  const dialT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f0f0e8';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=5;g.stroke();g.lineWidth=3;for(let i=0;i<=10;i++){const a=Math.PI*.75+i/10*Math.PI*1.5;g.strokeStyle=i>=8?'#d02a1a':'#222';g.beginPath();g.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44);g.lineTo(64+Math.cos(a)*56,64+Math.sin(a)*56);g.stroke()}g.fillStyle='#d02a1a';g.beginPath();g.arc(64,64,52,Math.PI*1.95,Math.PI*2.25);g.lineTo(64,64);g.fill();g.fillStyle='#222';g.font='bold 16px monospace';g.textAlign='center';g.fillText('mm/s',64,100)});
  const dials=[-11,-6.5,6.5,11].map((x,i)=>{const d=new THREE.Mesh(new THREE.CircleGeometry(.8,32),MB(0xffffff,{map:dialT}));d.position.set(x,3.2,-11.15);scene.add(d);CY(.85,.85,.12,M(0x5a5e66),x,3.2,-11.2,null,24).rotation.x=Math.PI/2;const n=new THREE.Group();n.position.set(x,3.2,-11.08);scene.add(n);BX(.06,.62,.03,MB(0xd02a1a),0,.28,0,n);SPH(.08,MB(0x222222),0,0,0,n);return{n,v:0,i}});
  const beacons=[-13,0,13].map(x=>{CY(.25,.3,.2,M(0x2a2e34),x,8.2,-11.1,null,10);const b=SPH(.22,MB(0x5a0a00),x,8.45,-11.0);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:softT2,color:0xff2a1a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));gl.scale.set(3,3,1);gl.position.set(x,8.45,-10.8);scene.add(gl);return{b,gl}});
  /* ---- 바닥 증기 그레이팅 ---- */
  const grT=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#14161a';g.fillRect(0,0,w,h);g.fillStyle='#5a6068';for(let i=0;i<8;i++)g.fillRect(0,i*8,w,3)});
  const VENTS=[[-12.5,-7.6],[12.5,-7.6],[-12.5,7.8],[12.5,7.8]].map(([x,z],i)=>{flat(new THREE.PlaneGeometry(1.6,1.6),M(0xffffff,{map:grT}),x,.03,z);return{x,z,t:i*1.7}});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'엔지니어',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  function helmet(p,col){if(!p||!p.head||p.costume)return;const m=M(col||0xffd21a);const d=new THREE.Mesh(new THREE.SphereGeometry(.44,16,10,0,TAU,0,1.6),m);d.position.y=.55;d.scale.y=.85;p.head.add(d);CY(.5,.5,.05,m,0,.55,.06,p.head,18);BX(.09,.1,.7,m,0,.93,0,p.head)}
  helmet(meP,0xffffff);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(sc,sc,1);return s};
  const WK=[];[[-9,-9.6,0xffd21a],[9.5,-9.6,0xffffff],[-13.6,9.8,0xffd21a]].forEach(([x,z,hc],i)=>{const p=mk({male:i!==1,age:30+i*8,costume:'엔지니어',noProp:true});if(!p)return;p.g.position.set(x,0,z);scene.add(p.g);helmet(p,hc);WK.push({p,ph:i})});
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}
  const labTex=(txt,col)=>canvasTex(320,64,(g,w,h)=>{g.font='400 36px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(3.2*(sc||1),.64*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ---- 기계 코어 ---- */
  const DIRS=[[1,0],[0,1],[-1,0],[0,-1]],DN=['동','남','서','북'];
  const arrowGeo=(()=>{const s=new THREE.Shape();s.moveTo(0,.45);s.lineTo(.5,-.1);s.lineTo(.2,-.1);s.lineTo(.2,-.5);s.lineTo(-.2,-.5);s.lineTo(-.2,-.1);s.lineTo(-.5,-.1);s.closePath();return new THREE.ShapeGeometry(s)})();
  const ringG=new THREE.RingGeometry(.93,1,72),ringGG=new THREE.RingGeometry(.8,1.1,72);
  const chevT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#24303a';g.fillRect(0,0,w,h);g.strokeStyle='#5a6a78';g.lineWidth=6;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#e8f8ff';for(let k=0;k<2;k++){const y=34+k*34;g.beginPath();g.moveTo(64,y);g.lineTo(98,y+26);g.lineTo(84,y+26);g.lineTo(64,y+11);g.lineTo(44,y+26);g.lineTo(30,y+26);g.closePath();g.fill()}});
  function buildCore(c){const g=new THREE.Group();g.position.set(c.x,0,c.z);scene.add(g);c.g=g;
    CY(1.75,1.9,.3,M(0x3a3e44),0,.15,0,g,24);for(let i=0;i<8;i++){const a=i/8*TAU;CY(.08,.08,.12,M(0xb8bcc4),Math.cos(a)*1.65,.34,Math.sin(a)*1.65,g,6)}
    const body=new THREE.Group();g.add(body);c.body=body;const rot=new THREE.Group();c.rot=rot;
    if(c.kind==='turbine'){const hs=new THREE.Mesh(new THREE.TorusGeometry(1.3,.2,8,32),M(0xf2b81a));hs.rotation.x=Math.PI/2;hs.position.y=.9;body.add(hs);[0,1,2,3].forEach(i=>{const a=i/4*TAU+.4;BX(.18,.6,.18,M(0x5a5e66),Math.cos(a)*1.3,.6,Math.sin(a)*1.3,body)});
      rot.position.y=.9;body.add(rot);CY(.38,.42,.7,M(0x8a929c),0,0,0,rot,16);for(let i=0;i<8;i++){const b=BX(1.0,.06,.32,M(0xd8dce4),.62,0,0,null);const pv=new THREE.Group();pv.rotation.y=i/8*TAU;b.rotation.x=.45;pv.add(b);rot.add(pv)}SPH(.2,M(0xc84a2a),0,.38,0,rot)}
    else if(c.kind==='centri'){CY(1.15,1.15,1.3,M(0xc8ccd4),0,.95,0,body,24);CY(1.17,1.17,.18,M(0x2a7ac8),0,1.3,0,body,24);CY(1.17,1.17,.18,M(0x2a7ac8),0,.6,0,body,24);
      rot.position.y=1.62;body.add(rot);CY(.9,.9,.1,M(0x5a6068),0,0,0,rot,24);for(let i=0;i<4;i++){const pv=new THREE.Group();pv.rotation.y=i/4*TAU;rot.add(pv);BX(.8,.12,.18,M(0xf2b81a),.45,.08,0,pv);CY(.14,.14,.3,M(0xe8e8ec),.85,.15,0,pv,10)}}
    else{[0,1,2,3].forEach(i=>{const a=i/4*TAU+Math.PI/4;CY(.12,.12,3.2,M(0x5a5e66),Math.cos(a)*1.45,1.6,Math.sin(a)*1.45,body,8)});[[0,1.45,3.1,.25],[0,-1.45,3.1,.25],[1.45,0,.25,3.1],[-1.45,0,.25,3.1]].forEach(([x,z,w,d])=>BX(w,.25,d,M(0xc84a2a),x,3.25,z,body));
      rot.position.y=1.4;body.add(rot);SPH(1.0,M(0x8a929c),0,0,0,rot);for(let i=0;i<6;i++){const pv=new THREE.Group();pv.rotation.y=i/6*TAU;rot.add(pv);BX(.12,.5,.12,M(0xf2b81a),.98,0,0,pv)}CY(.03,.03,1.8,M(0x222222),0,.95,0,body,4).position.y=2.3}
    c.gl=glow(0xff3a2a,4);c.gl.position.y=1.2;g.add(c.gl);
    [-1.3,1.3].forEach(px=>{const pp=CY(.22,.22,7.4,M(0x6a7a8a),px,.3,-5.1,g,10);pp.rotation.x=Math.PI/2;for(let k=0;k<4;k++){const f=CY(.3,.3,.1,M(0xb8bcc4),px,.3,-2.2-k*1.9,g,10);f.rotation.x=Math.PI/2}});
    {const b=new THREE.Mesh(new THREE.TorusGeometry(1.72,.07,6,32),M(0x8a929c));b.rotation.x=Math.PI/2;b.position.y=.31;g.add(b)}
    c.bc=SPH(.16,MB(0xff3a2a),0,c.kind==='damper'?3.5:2.0,0,g);c.bcG=glow(0xff3a2a,1.6);c.bc.add(c.bcG);CY(.12,.14,.2,M(0x2a2e34),0,c.kind==='damper'?3.38:1.88,0,g,8);
    c.dz=flat(new THREE.RingGeometry(RD-.12,RD+.12,72),MA(0xffd447,.5),c.x,.04,c.z);
    c.arw=flat(arrowGeo,MB(0xff4a3a,{transparent:true,opacity:.95,depthTest:false}),c.x,3.0,c.z);c.arw.scale.setScalar(1.5);c.arw.renderOrder=8;
    c.pads=DIRS.map(([dx,dz],i)=>{const pg=new THREE.Group();pg.position.set(c.x+dx*RD,0,c.z+dz*RD);scene.add(pg);BX(1.5,.08,1.5,M(0x2a3038),0,.04,0,pg);[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]].forEach(([a,b])=>CY(.08,.08,.1,M(0xb8bcc4),a,.1,b,pg,6));const pis=new THREE.Group();pis.position.y=.08;pg.add(pis);CY(.18,.2,.3,M(0x8a929c),0,.15,0,pis,12);const cap=CY(.24,.24,.05,MB(0x3a4a56),0,.31,0,pis,12);const top=flat(new THREE.PlaneGeometry(1.3,1.3),MB(0xffffff,{map:chevT,transparent:true}),0,.1,0,pg);top.rotation.z=Math.atan2(dx,dz);const rg=flat(new THREE.RingGeometry(.72,.86,4,1),MA(0x3af0ff,0),0,.1,0,pg);rg.rotation.z=Math.PI/4;const lb=lab('여기서 K!','#8affff',.7);lb.position.y=1.6;lb.visible=false;pg.add(lb);return{x:c.x+dx*RD,z:c.z+dz*RD,g:pg,top,rg,lb,i,pis,cap,pt:0}});
    c.arcM=null;c.mk=SPH(.22,MB(0xffffff),0,.3,0);c.mk.visible=false;c.mkG=glow(0xffffff,1);c.mk.add(c.mkG);
    c.lb=lab('',"#fff",.95);c.lb.position.set(0,3.9,0);g.add(c.lb);c.sm=[]}
  function dropCore(c){[c.g,c.dz,c.arw,c.mk,c.arcM].forEach(m=>m&&scene.remove(m));c.pads.forEach(p=>scene.remove(p.g))}
  const STAGES=[
    {name:'1단계 · 단일 회전축 공진',cores:[{x:0,z:-.6,kind:'turbine',T:2.6,v:2.2,every:4,arc:1.7,ws:1.3}]},
    {name:'2단계 · 이중 축 간섭',cores:[{x:-6.4,z:-.6,kind:'centri',T:2.8,v:2.3,every:3,arc:1.45,ws:1.6},{x:6.4,z:-.6,kind:'turbine',T:2.3,v:2.5,every:3,arc:1.45,ws:1.8}]},
    {name:'3단계 · 고속 공진 폭주',cores:[{x:0,z:-.6,kind:'damper',T:1.85,v:2.8,every:2,arc:1.25,ws:2.1,a0:1.1}]}];

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#bff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl_=document.createElement('div');gl_.className='gbar l';gl_.innerHTML='<span>구조물 한계 (균열 위험)</span><div><u></u></div>';wrap.appendChild(gl_);const glU=gl_.querySelector('u'),glS=gl_.querySelector('span');
  const ampE=document.createElement('div');ampE.className='amps';wrap.appendChild(ampE);
  const osc=document.createElement('canvas');osc.className='osc';osc.width=240;osc.height=96;wrap.appendChild(osc);const og=osc.getContext('2d');
  const comboE=document.createElement('div');comboE.className='combo';wrap.appendChild(comboE);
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
  const P={x:0,z:5.5,hd:Math.PI,vx:0,vz:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,
    stage=0,stT=0,gauge=0,combo=0,CORES=[],waves=[],bursts=[],frags=[],fragT=3,warnT=0,
    perfects=0,greats=0,misfires=0,ringHits=0,fragHits=0,cracks=0,overs=0,syncs=0,cancels=0;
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
  const onPad=()=>{for(const c of CORES)for(const p of c.pads)if(hyp(p.x-P.x,p.z-P.z)<.95)return{c,p};return null};
  const nearCore=()=>{let b=null,bd=5.6;CORES.forEach(c=>{const d=hyp(c.x-P.x,c.z-P.z);if(d<bd&&!c.sync){bd=d;b=c}});return b};
  function setupStage(i){CORES.forEach(dropCore);waves.splice(0).forEach(w=>scene.remove(w.m));frags.splice(0).forEach(f=>{scene.remove(f.m);scene.remove(f.w)});
    stage=i;const S=STAGES[i];CORES=S.cores.map(o=>{const c=Object.assign({},o,{arcLen:o.arc,amp:o.a0||1,ph:0,ecc:Math.floor(Math.random()*4),passed:0,sync:false,tq:false,ma:rnd(0,TAU),as:0,spin:0,syT:0});buildCore(c);return c});
    gauge=Math.min(gauge,30);combo=0;fragT=3;P.x=0;P.z=5.5;P.vx=P.vz=0;shout(S.name,2);say(i===0?'노란 원에 붉은 링이 닿는 순간, 화살표 반대쪽 스팟에서 K!':i===1?'두 기계의 박자가 달라요 — 한쪽씩 차례로 진정시켜요':'박자가 빨라지고 편심이 매번 바뀌어요! 빠르게 옮겨 타요',3.6)}
  function hurt(txt,sx,sz,ft,kd_){if(inv>0||state!=='play')return;inv=1.5;mist++;if(kd_==='f')fragHits++;else ringHits++;fadeDmg=.55;shake=.35;sndHit();say(txt+' (실수 +1)',2);P.stun=.45;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.9;P.z+=Math.sin(a)*.9;P.vx=P.vz=0;spk(P.x,1,P.z,12,[0xff4a3a,0xffd0a0,0xffffff],3.5);floatT(ft||'쾅!','#ff8a6a',P.x,2.6,P.z,1.6);gauge=Math.min(100,gauge+4)}
  const beams=[];let oscT=0;
  function burst(x,z,r0,col,life,grow){const m=flat(ringG,MA(col,.9),x,.12,z);m.scale.setScalar(r0);bursts.push({m,r0,t:0,life,grow});return m}
  function misfire(txt,c){mist++;misfires++;combo=0;sndMis();shake=.25;fadeDmg=.35;say(txt+' (실수 +1)',2.2);floatT('위상 불일치!','#ff6a5a',P.x,2.6,P.z,1.6);spk(P.x,.8,P.z,14,[0xff3a2a,0xffb03a,0xffffff],4);if(c){c.amp=Math.min(1.4,c.amp+.05)}gauge=Math.min(100,gauge+5)}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.2;gestT=.35;
    const c=nearCore();if(!c){sndTick();say('기계 가까이 댐퍼 스팟(사각 패드)에서 K',1.5);return}
    if(c.tq){/* 토크 동기화 */let d=((c.ma-c.as)%TAU+TAU)%TAU;if(d<=c.arcLen){c.sync=true;c.tq=false;syncs++;sndSync();okT=1;flashA=.4;punch=.3;shout('TORQUE SYNCED!',1.5);floatT('황금 동기화!','#ffe27a',c.x,3.4,c.z,2);spk(c.x,1.2,c.z,30,[0xffd447,0xfff0a0,0xffffff],5,3);burst(c.x,c.z,1.2,0xffd447,1,6);gauge=Math.max(0,gauge-15);
        if(CORES.every(k=>k.sync)){state='clear';stT=0;sndWin();shout(stage<2?'STAGE CLEAR':'완전 안정화!',2.4)}else say('한 대 안정화! 나머지 기계로 이동',2)}
      else{misfire('토크 링이 황금 구간 밖이에요',null)}return}
    const op=onPad();
    /* 댐퍼 원에 가장 가까운 링 */
    let w=null,bd=1e9;waves.forEach(x=>{if(x.c!==c||x.dead)return;const dd=Math.abs(x.r-RD);if(dd<bd){bd=dd;w=x}});
    if(!op||op.c!==c){sndTick();say('빛나는 사각 댐퍼 스팟에 올라가서 K',1.6);return}
    const want=(c.ecc+2)%4;
    if(!w||bd>1.15){misfire(w&&w.r<RD?'너무 일러요 — 링이 노란 원에 닿을 때':'엇박자예요 — 링이 노란 원에 닿을 때',c);return}
    if(op.p.i!==want){sndTick();say('여기가 아니에요 — 빛나는 '+DN[want]+'쪽 스팟으로!',1.8);return}
    const pf=bd<.5;w.dead=true;cancels++;oscT=.6;op.p.pt=.3;
    for(let k=0;k<22;k++){const a=k/22*TAU;spk(c.x+Math.cos(a)*w.r,.25,c.z+Math.sin(a)*w.r,1,k%2?0xff5a3a:0x3af0ff,1.2,4)}
    {const dx=c.x-op.p.x,dz=c.z-op.p.z,L=hyp(dx,dz);const bm=BX(Math.abs(dx)>.1?L:.16,.16,Math.abs(dz)>.1?L:.16,MA(0x3af0ff,.95),(c.x+op.p.x)/2,.8,(c.z+op.p.z)/2);beams.push({m:bm,t:0})}
    for(let k=0;k<6;k++)puff(op.p.x+rnd(-.4,.4),.4,op.p.z+rnd(-.4,.4),0x8affff,.6,.6,1,1.4,.6,true);
    const dA=pf?.4:.3;c.amp=Math.max(0,c.amp-dA);gauge=Math.max(0,gauge-(pf?6:3));
    burst(op.p.x,op.p.z,.4,0x3a9aff,.5,4.2);burst(c.x,c.z,RD,0x3af0ff,.7,-.5);spk(op.p.x,.6,op.p.z,14,[0x3af0ff,0x8affff,0xffffff],3);
    if(pf){perfects++;combo++;sndPerfect();floatT('PERFECT · 0 Hz','#8affff',op.p.x,2.6,op.p.z,1.8)}else{greats++;combo=0;sndGreat();floatT('GREAT','#8ad8ff',op.p.x,2.6,op.p.z,1.5)}
    if(pf&&combo>=3&&gauge>=40){combo=0;overs++;sndOver();flashA=.8;shake=.4;shout('DAMPING OVERDRIVE!',1.8);say('연속 퍼펙트 3회 — 공진 완전 소멸!',2.4);CORES.forEach(k=>{if(!k.sync){k.amp=Math.max(0,k.amp-.45);burst(k.x,k.z,1,0x3af0ff,1,8)}});gauge=Math.max(0,gauge-35)}
    if(c.amp<.25&&!c.tq){c.tq=true;c.amp=Math.min(c.amp,.2);say('진폭 진정! 흰 공이 황금 구간에 들 때 K = 토크 동기화',3);sndTick()}}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,greats,misfires,ringHits,fragHits,cracks,overs,syncs,time:Math.round(clock)}};flashA=.9;shout('플랜트 완전 안정화!',3.6);say('모든 기계 0 Hz · 토크 동기화 완료',4);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>VIBRATION 0.00 Hz · TORQUE SYNC 100%<small>폭주하던 대형 기계 4대를 모두 잠재웠습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>플랜트 안정화 완료!</h2><p>${f<=1?'파형을 읽는 귀와 정확한 손. 공진을 지배하는 수석 엔지니어!':'흔들리는 플랜트를 끝까지 붙잡아 안정시켰다. 믿음직한 현장 엔지니어!'}</p><div class="rep"><b>진동 분석 리포트</b><br>퍼펙트 ${perfects} · 그레이트 ${greats} · 위상 불일치 ${misfires}<br>토크 동기화 ${syncs}회 · 오버드라이브 ${overs}회<br>링 피격 ${ringHits} · 파편 피격 ${fragHits} · 균열 ${cracks}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#3af0ff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5000)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;gauge=0;perfects=greats=misfires=ringHits=fragHits=cracks=overs=syncs=cancels=0;pcd=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));bursts.splice(0).forEach(b=>scene.remove(b.m));puffs.splice(0).forEach(f=>scene.remove(f.s));beams.splice(0).forEach(b=>scene.remove(b.m));
    wrap.querySelectorAll('.slate').forEach(o=>o.remove());setupStage(0);state='count';count=3}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{hum&&hum.o.stop()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('가동 시작!',1.2)}}
    if(state==='clear'){stT+=dt;if(stT>2.6){if(stage<2){setupStage(stage+1);state='play'}else win()}}
    const sumA=CORES.reduce((a,c)=>a+(c.sync?0:c.amp),0);
    if(hum&&AC){const calm=CORES.length?CORES.filter(c=>c.sync).length/CORES.length:0;hum.o.frequency.value=55+sumA*12+calm*120;hum.f.frequency.value=250+calm*1400;hum.g.gain.value=.018+sumA*.012}
    CORES.forEach(c=>{c.spin+=dt*(c.sync?9:c.tq?6:3+c.amp*3);c.ma+=dt*c.ws});
    if(state==='play'){clock+=dt;
      CORES.forEach(c=>{if(c.sync||c.tq)return;c.ph+=dt;if(c.ph>=c.T){c.ph-=c.T;const m=flat(ringG,MA(0xff3a2a,.85),c.x,.11,c.z);m.scale.setScalar(R0);m.add(new THREE.Mesh(ringGG,MA(0xff2a1a,.25)));waves.push({c,r:R0,m,dead:false,passed:false,hit:false});sndThump(c.amp);c.g&&(shake=Math.max(shake,.08*c.amp))}});
      for(let i=waves.length-1;i>=0;i--){const w=waves[i];const c=w.c;w.r+=c.v*dt;w.m.scale.setScalar(w.r);w.m.material.opacity=(w.r>RD+1.15?.25:.85)*Math.min(1,.35+c.amp);w.m.children[0].material.opacity=w.m.material.opacity*.35;
        if(!w.passed&&w.r>RD+1.15){w.passed=true;c.passed++;if(!w.dead){c.amp=Math.min(1.4,c.amp+.03);gauge=Math.min(100,gauge+2*c.amp)}if(c.passed%c.every===0){let e;do{e=Math.floor(Math.random()*4)}while(e===c.ecc);c.ecc=e}}
        if(!w.hit&&c.amp>=.7&&!onPad()){const d=hyp(P.x-c.x,P.z-c.z);if(Math.abs(d-w.r)<.32&&w.r>R0+.3){w.hit=true;hurt('공진 링에 휩쓸렸어요',c.x,c.z,'진동!')}}
        if(w.r>R1||w.dead){scene.remove(w.m);w.m.material.dispose();w.m.children[0].material.dispose();waves.splice(i,1)}}
      gauge=Math.min(100,gauge+dt*sumA*.8);
      if(gauge>=100){mist++;cracks++;gauge=55;sndHit();shake=.6;flashA=.4;fadeDmg=.5;shout('균열 발생!',1.4);say('구조물 한계 초과 (실수 +1) — 진폭을 빨리 낮춰요',2.4);CORES.forEach(c=>spk(c.x,1.5,c.z,20,[0xff3a2a,0x8a8a8a,0xffffff],5))}
      /* 충격 파편 */
      if(sumA>.3){fragT-=dt;if(fragT<=0){fragT=Math.max(1.8,4.6-sumA*1.0-stage*.3)*rnd(.85,1.2);const live=CORES.filter(c=>!c.sync);const c=pick(live);const tx=clamp2(P.x+rnd(-2.2,2.2),-BX0,BX0),tz=clamp2(P.z+rnd(-2.2,2.2),-BZ0,BZ0);
        const w=flat(new THREE.RingGeometry(.75,.9,32),MA(0xffb03a,.6),tx,.13,tz);const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.22,0),MB(0xffd0a0));scene.add(m);m.add(glow(0xff7a2a,1.2));frags.push({sx:c.x,sz:c.z,tx,tz,t:0,T:1.5,w,m});sndWarn()}}
      for(let i=frags.length-1;i>=0;i--){const f=frags[i];f.t+=dt;const u=Math.min(1,f.t/f.T);f.m.position.set(f.sx+(f.tx-f.sx)*u,1.5+Math.sin(u*Math.PI)*3.5-u*1.4,f.sz+(f.tz-f.sz)*u);f.m.rotation.x+=dt*9;f.w.material.opacity=.35+.4*Math.abs(Math.sin(f.t*14));
        if(u>=1){spk(f.tx,.3,f.tz,10,[0xffb03a,0xffffff,0x8a8a8a],3);if(hyp(P.x-f.tx,P.z-f.tz)<.8){hurt('튀어 오른 충격 파편에 맞았어요',f.tx,f.tz,'파편!','f')}scene.remove(f.m);scene.remove(f.w);frags.splice(i,1)}}}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-6,6),3,rnd(-3,3),8,[0x3af0ff,0xffd447,0xffffff],2,3)}
    for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.t+=dt;const u=b.t/b.life;b.m.scale.setScalar(Math.max(.05,b.r0+b.grow*u));b.m.material.opacity=.9*(1-u);if(u>=1){scene.remove(b.m);bursts.splice(i,1)}}
    stepMove(dt);
    oscT=Math.max(0,oscT-dt);
    for(let i=beams.length-1;i>=0;i--){const b=beams[i];b.t+=dt;b.m.material.opacity=.95*(1-b.t/.35);b.m.scale.y=.16*(1+b.t*4);if(b.t>=.35){scene.remove(b.m);b.m.material.dispose();beams.splice(i,1)}}
    VENTS.forEach(v=>{v.t+=dt;if(v.t%6<1.4&&Math.random()<dt*10)puff(v.x+rnd(-.5,.5),.2,v.z+rnd(-.5,.5),0xe8eef4,.7,1.6,1.6,2,.45)});
    CORES.forEach(c=>{if(!c.g)return;const top=c.kind==='damper'?3.3:1.6;if(!c.sync&&c.amp>.5&&Math.random()<dt*c.amp*5)puff(c.x+rnd(-.6,.6),top,c.z+rnd(-.6,.6),0xd8dce4,.6,1.4,1.4,1.8,.5);if(!c.sync&&c.amp>.8&&Math.random()<dt*3)spk(c.x+rnd(-1.2,1.2),1,c.z+rnd(-1.2,1.2),3,[0xffb03a,0xffffff],2.5);
      if(c.sync&&Math.random()<dt*6){const a=rnd(0,TAU);puff(c.x+Math.cos(a)*1.6,.5,c.z+Math.sin(a)*1.6,0xffd447,.35,1.5,1.2,.5,.8,true)}});
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'||state==='clear'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);const m=P.stun>0?0:5.6;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);
    CORES.forEach(o=>{const dx=P.x-o.x,dz=P.z-o.z,d=hyp(dx,dz),mn=1.9+PR;if(d<mn&&d>1e-4){P.x=o.x+dx/d*mn;P.z=o.z+dz/d*mn}})}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.position.set(P.x,.04,P.z);meP.g.visible=!(inv>0&&Math.floor(t*12)%2===0);
    const mv=spd()>.5;if(state==='win'||state==='clear'||okT>0)pose(meP,'cheers',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,'aim',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    WK.forEach(w=>pose(w.p,state==='win'||state==='clear'?'cheers':'idle',state==='win'||state==='clear'?t*6+w.ph:t+w.ph));
    const op=state==='play'?onPad():null;
    const sumA2=CORES.reduce((a,c)=>a+(c.sync?0:c.amp),0);
    fans.forEach((f,i)=>f.rotation.y=t*(8+i));
    dials.forEach(d=>{const tg=Math.min(1,sumA2/1.3)+Math.sin(t*23+d.i)*.04*sumA2;d.v+=(tg-d.v)*.1;d.n.rotation.z=Math.PI*.75-d.v*Math.PI*1.5});
    const alarm=gauge>=60&&state==='play';beacons.forEach((b,i)=>{const on=alarm&&Math.sin(t*9+i*2)>0;b.b.material.color.setHex(on?0xff2a1a:0x4a0a00);b.gl.material.opacity=on?.8:0});
    if(alarm)hemiL.color.setRGB(1,.75+.2*Math.sin(t*9),.7+.2*Math.sin(t*9));else hemiL.color.setHex(0xdfe8ff);
    CORES.forEach(c=>{const col=c.sync?0xffd447:c.tq?0x3af0ff:0xff3a2a;c.bc.material.color.setHex(Math.sin(t*(c.sync?3:10))>0?col:0x222222);c.bcG.material.color.setHex(col);c.bcG.material.opacity=Math.sin(t*(c.sync?3:10))>0?.9:.1});
    /* 오실로스코프 */
    {const W=osc.width,H=osc.height;og.fillStyle='#031016';og.fillRect(0,0,W,H);og.strokeStyle='#0e3a44';og.lineWidth=1;for(let x=0;x<W;x+=24){og.beginPath();og.moveTo(x,0);og.lineTo(x,H);og.stroke()}for(let y=0;y<H;y+=16){og.beginPath();og.moveTo(0,y);og.lineTo(W,y);og.stroke()}
      const live=CORES.filter(c=>!c.sync);const allS=CORES.length&&live.length===0;const wf=x=>live.reduce((a,c,j)=>a+(c.tq?.08:c.amp)*Math.sin(x*.09*(2.6/c.T)+t*TAU/c.T*1.5+j*1.3),0);const sc=H*.32/Math.max(1,live.length*.8);
      og.lineWidth=2.5;og.strokeStyle=allS?'#ffd447':'#ff4a3a';og.shadowColor=og.strokeStyle;og.shadowBlur=6;og.beginPath();for(let x=0;x<W;x+=2){const y=H/2-(allS?Math.sin(x*.05+t*4)*2:wf(x)*sc);x?og.lineTo(x,y):og.moveTo(x,y)}og.stroke();
      if(oscT>0){og.strokeStyle='#3af0ff';og.shadowColor='#3af0ff';og.globalAlpha=Math.min(1,oscT*2.5);og.beginPath();for(let x=0;x<W;x+=2){const y=H/2+wf(x)*sc;x?og.lineTo(x,y):og.moveTo(x,y)}og.stroke();og.globalAlpha=1}
      og.shadowBlur=0;og.fillStyle='#8ae8ff';og.font='bold 12px monospace';const c0=nearCore()||live[0];og.fillText(allS?'VIB 0.00 mm/s · SYNC':'VIB '+(sumA2*9.8).toFixed(1)+' mm/s'+(c0?' · '+(1/c0.T*10).toFixed(1)+' Hz':''),6,14)}
    CORES.forEach(c=>{const e=DIRS[c.ecc],a=c.sync?0:c.amp;const wob=Math.sin(t*TAU/c.T*2)*a;
      c.body.position.set(e[0]*wob*.18,Math.abs(wob)*.05,e[1]*wob*.18);c.body.rotation.z=-e[0]*wob*.07;c.body.rotation.x=e[1]*wob*.07;c.rot.rotation.y=c.spin;
      const col=c.sync?0xffd447:c.tq?0x3af0ff:0xff3a2a;c.gl.material.color.setHex(col);c.gl.material.opacity=c.sync?.55+.15*Math.sin(t*3):c.tq?.4:.2+.5*a*Math.abs(Math.sin(t*TAU/c.T));
      const live=!c.sync&&!c.tq&&state==='play';c.dz.material.opacity=live?.45+.25*Math.sin(t*6):0;
      c.arw.visible=live;c.arw.rotation.z=Math.atan2(-e[0],-e[1]);c.arw.position.set(c.x+e[0]*(1.1+.15*Math.sin(t*8)),3.0,c.z+e[1]*(1.1+.15*Math.sin(t*8)));
      const want=(c.ecc+2)%4;c.pads.forEach(p=>{const ok=live&&p.i===want;p.top.material.color.setHex(ok?0x6ae8ff:0x8a9aa8);p.cap.material.color.setHex(ok?(Math.sin(t*8)>0?0x3af0ff:0x1a8aa8):0x3a4a56);p.pt=Math.max(0,p.pt-.05);p.pis.scale.y=1-.55*Math.sin(Math.min(1,p.pt/.3)*Math.PI);p.rg.material.opacity=ok?.5+.4*Math.abs(Math.sin(t*6)):0;p.lb.visible=ok&&!(op&&op.p===p)});
      /* 토크 링 */
      if(c.tq&&!c.arcM){c.as=rnd(0,TAU);c.arcM=flat(new THREE.RingGeometry(1.95,2.55,32,1,c.as,c.arcLen),MA(0xffd447,.75),c.x,.13,c.z)}
      c.mk.visible=c.tq;if(c.tq){c.mk.position.set(c.x+Math.cos(c.ma)*2.25,.35,c.z-Math.sin(c.ma)*2.25);const d=((c.ma-c.as)%TAU+TAU)%TAU;const inA=d<=c.arcLen;c.mk.material.color.setHex(inA?0xffd447:0xffffff)}
      if(c.arcM){c.arcM.visible=c.tq}
      setLab(c.lb,c.sync?'TORQUE SYNCED ✔':c.tq?'토크 동기화 대기':'진폭 '+Math.round(a*100)+'% · 편심 '+DN[c.ecc],c.sync?'#ffe27a':c.tq?'#8affff':'#ff9a8a')});
    /* HUD */
    hpE.textContent='STAGE '+(stage+1)+' / 3';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>${STAGES[stage].name}</span><small>붉은 링이 노란 원에 닿을 때 · 화살표 반대쪽 스팟에서 K → 진폭↓ → 황금 구간에서 K</small>`;
    glU.style.width=gauge+'%';gl_.classList.toggle('hot',gauge>=70);glS.textContent='구조물 한계 '+Math.round(gauge)+'%'+(gauge>=40?' · 퍼펙트×3 = 오버드라이브':'');
    const ah=CORES.map((c,i)=>`<div class="${c.sync?'sy':c.tq?'tq':''}">${['①','②'][i]} ${c.kind==='turbine'?'터빈':c.kind==='centri'?'원심분리기':'댐퍼 코어'} ${c.sync?'SYNCED':c.tq?'토크 대기':Math.round(c.amp*100)+'%'}<i><b style="width:${c.sync?100:c.tq?100:Math.min(100,c.amp/1.4*100)}%"></b></i></div>`).join('');if(ampE.innerHTML!==ah)ampE.innerHTML=ah;
    comboE.textContent=combo>0?'PERFECT ×'+combo:'';
    const al=[];if(state==='play'){if(gauge>=75)al.push('⚠ 구조물 균열 임박 — 진폭을 낮춰요!');if(frags.some(f=>hyp(P.x-f.tx,P.z-f.tz)<2))al.push('충격 파편 낙하 — 주황 원에서 벗어나요')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const c=nearCore();if(c){if(c.tq)pr='흰 공이 황금 구간에 들 때 K : 토크 동기화';else if(op&&op.c===c){const want=(c.ecc+2)%4;pr=op.p.i===want?'붉은 링이 노란 원에 닿을 때 K!':'편심 반대쪽('+DN[want]+') 스팟으로!'}else pr='빛나는 사각 스팟('+DN[(c.ecc+2)%4]+')으로 이동'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=gauge>=70?`radial-gradient(circle,rgba(0,0,0,0) 50%,rgba(140,20,0,${(gauge-70)/60}) 100%)`:'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(0,5,15,.45) 100%)';
    let sx=0,sy=0;const sk=shake+(state==='play'?CORES.reduce((a,c)=>a+(c.sync?0:c.amp),0)*.04:0);if(sk>0){sx=rnd(-1,1)*sk*.5;sy=rnd(-1,1)*sk*.4}
    const cx=clamp2(P.x*.55,-6,6),cz=clamp2(P.z*.45,-3,3);cam.position.set(sx+cx,17.5-punch*1.2+sy,cz+12-punch*.8);cam.lookAt(cx,0,cz+.2);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[엔지니어 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__enDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),onPad,nearCore,
    get CORES(){return CORES},get waves(){return waves},get state(){return state},get stage(){return stage},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},set inv(v){inv=v},
    get stats(){return{perfects,greats,misfires,ringHits,fragHits,cracks,overs,syncs}}};
  rdFont();
  overlay(`<h2 class="howh">⚙️ 폭주하는 기계</h2><p>대형 기계가 제 진동에 부서지고 있다.<br>반대 박자로 잠재워라!</p><p>W A S D 빛나는 자리로 · K 고리가 노란 원에 닿을 때<br>엇박은 실수. 자리를 벗어나 파편을 피해라.</p>`,'시작하기 (K)',()=>{ac();humStart();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_eng={title:'엔지니어 게임',run};
})();
