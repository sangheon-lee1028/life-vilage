/* ===== 한의사 게임 — 오행 상생 도미노 연쇄: 혈자리 침 한 방으로 다섯 원소 연쇄 점화 (직업별 미니게임 · 한의사) =====
 * 한의원에서 환자의 몸속 '오행 정원'으로 들어간다. 水→木→火→土→金→水 상생 고리를 기운 구슬이 돈다.
 * W A S D : 오행 정원 이동 (화 열파·수 한파·상극 섬광·과열 스파크 피하기)
 * K       : 원소별 조율 — 火 샘물 운반·붓기 / 土 틈 다지기 / 木 넝쿨 자르기 / 水 꾹 눌러 수위 맞추기 / 金 종소리 리듬 따라 치기
 *           모두 평형이면 중앙 태극 정혈 K = 상생 도미노 연쇄. 3순환이면 클리어. 시간 제한 없음, 점프 없음. 실수 = 엇박 자침 · 연쇄 끊김 · 기혈 과부하 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const RN=7,RA=5.15,RZ=60,PR=.45,RT=.62,FR=11.6;
const CSS=`#mgHm{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgHm canvas.main{display:block;width:100%;height:100%}
#mgHm .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgHm .hud b{font-size:20px;white-space:nowrap}
#mgHm .hud .mid{text-align:center;font-size:17px}
#mgHm .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgHm .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgHm .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgHm .bar.f i{background:#7ed957}


#mgHm .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgHm .msg.on{opacity:1}
#mgHm .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgHm .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgHm .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgHm .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgHm .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgHm .ov b{font-weight:800;color:#fff3b0}
#mgHm .ov .keys{font-size:15px;color:#ffe9a8}
#mgHm .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgHm .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgHm .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgHm .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgHm .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgHm .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgHm .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgHm .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgHm .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgHm .ic ul.rl li.w{border-left-color:#ff5a48}
#mgHm .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgHm .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgHm .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgHm .ov{padding:20px 16px 44px}#mgHm .ic{gap:10px;padding:26px 22px 22px}#mgHm .ic h2{font-size:34px}#mgHm .ic p.lead{font-size:18px;line-height:1.4}#mgHm .ic ul.rl{gap:6px}#mgHm .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgHm .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgHm .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgHm .ic h2{font-size:36px}#mgHm .ic ul.rl li{font-size:16px}}
#mgHm .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgHm .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgHm .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgHm .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgHm .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgHm .bar{height:5px;margin-top:2px}#mgHm .hud b{font-size:16px}}
@media (pointer:coarse){#mgHm .stick{display:block}#mgHm .btn{display:flex}}







#mgHm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgHm .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHm .radio.on{opacity:1}
#mgHm .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgHm .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgHm .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgHm .radio{top:36px;font-size:11.5px}#mgHm canvas.map{top:34px;width:90px;height:58px}#mgHm .hud b{font-size:16px}}

#mgHm .ov{background:rgba(6,10,6,.94)}
#mgHm .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgHm .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgHm .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgHm .ic ul.rl li b{color:#ffe27a}
#mgHm .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgHm .ic p.lead{font-size:20px}#mgHm .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgHm .ic ul.rl li{font-size:16px}}
#mgHm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgHm .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHm .fade.on{opacity:.85}
#mgHm .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgHm .bigmsg.on{opacity:1;transform:scale(1)}
#mgHm .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgHm .gauge.on{display:block}
#mgHm .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgHm .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgHm .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgHm .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgHm .msg{font-size:28px;color:#fff}
#mgHm .hud b{font-size:22px}
@media (max-width:600px){#mgHm .bigmsg{font-size:44px}}
`;
const CSS2=`#mgHm{background:#1a1410}
#mgHm .gbar{position:absolute;width:min(280px,38vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgHm .gbar.l{left:10px;top:142px}#mgHm .gbar.r{right:10px;top:40px;text-align:right}
#mgHm .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgHm .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .25s}
#mgHm .gbar.l u{background:linear-gradient(90deg,#ffb03a,#ff3a4a)}#mgHm .gbar.l.hot div{animation:hot .35s infinite alternate}@keyframes hot{to{box-shadow:0 0 14px #ff3a4a}}
#mgHm .gbar.r u{background:linear-gradient(90deg,#6a9aff,#8aee6a,#ffaa5a,#f0c070,#f4f8ff);margin-left:auto}
#mgHm .els{position:absolute;right:10px;top:84px;display:flex;gap:5px;pointer-events:none}
#mgHm .els i{font:900 17px 'Noto Serif KR','Noto Sans KR',serif;font-style:normal;width:30px;height:30px;line-height:28px;text-align:center;border-radius:50%;background:#0009;border:2px solid #fff4;color:#fff6;transition:all .2s}
#mgHm .els i.on{color:#fff;border-color:var(--c);box-shadow:0 0 12px var(--c);background:color-mix(in srgb,var(--c) 45%,#000)}#mgHm .els i.tg{animation:tg .5s infinite alternate}@keyframes tg{to{transform:scale(1.18)}}
#mgHm .combo{position:absolute;right:12px;top:122px;pointer-events:none;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffe9a0;text-shadow:0 2px 0 #3a2000,0 0 12px #ffb02a;text-align:right}#mgHm .combo small{display:block;font:800 12px 'Noto Sans KR';color:#fff;text-shadow:0 1px 3px #000}
#mgHm .dia{position:absolute;left:10px;bottom:12px;width:170px;height:170px;border:2px solid #8a6a3a;border-radius:12px;background:#1a120ad8;pointer-events:none}
#mgHm .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#fffaf0;color:#3a2a1a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgHm .bub.on{opacity:1}#mgHm .bub small{display:block;font-size:13px;color:#8a6a3a;margin-bottom:4px}
#mgHm .fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:25}
#mgHm .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgHm .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffb08a;text-shadow:0 2px 0 #2a0800,0 0 14px #ff6a2a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(30,10,0,.55) 20%,rgba(30,10,0,.55) 80%,transparent);padding:6px 0}#mgHm .alert.on{opacity:1}
#mgHm .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#fffaf0;border:4px solid #c8963a;border-radius:16px;color:#3a2a1a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgHm .slate div{padding:18px 10px}#mgHm .slate small{display:block;font-size:15px;color:#8a6a3a;margin-top:6px}
#mgHm .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#2a2014;border:2px solid #c8963a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgHm .rep b{color:#ffe0a0}
#mgHm .stl{position:absolute;right:10px;top:122px;display:flex;flex-direction:column;gap:4px;align-items:flex-end;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}#mgHm .stl b{padding:2px 9px;border-radius:9px;background:#0009;border:2px solid #ff8a5a;font-weight:800}#mgHm .stl b.ok{border-color:#9affc8;color:#bfffd8;background:#0a3a2a99}
#mgHm .combo{top:260px!important}
@media (max-width:640px){#mgHm .dia{width:112px;height:112px;bottom:90px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgHmCss')){const s=document.createElement('style');s.id='mgHmCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgHm';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const BG0=new THREE.Color(0x2a2a3a),BG1=new THREE.Color(0xbfe0f0);scene.background=BG0.clone();scene.fog=new THREE.Fog(0x2a2a3a,30,64);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xfff4e0,0x3a4a2a,.75);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xfff0d8,.6);sun.position.set(-8,18,10);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,lerp=(a,b,u)=>a+(b-a)*u,D2R=Math.PI/180;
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
  const PENTA=[392,440,523,587,659];
  const sndNeedle=(i,c)=>{const f=PENTA[i]*(1+Math.floor(c/5)*.5);tone(f,f,1.1,'sine',.08);tone(f*2,f*2,.5,'triangle',.025);tone(f*3,f*3,.25,'sine',.015,.03);noise(.08,6000,4,'highpass',.03)};
  const sndLaunch=()=>{tone(220,440,.4,'sine',.05);noise(.4,1200,1,'bandpass',.03,3000)};
  const sndLap=()=>{[392,440,523,587,659,784].forEach((f,i)=>tone(f,f,1.2,'sine',.07,i*.08));noise(1,5000,1,'highpass',.02)};
  const sndMis=()=>{tone(311,277,.35,'triangle',.08);tone(330,294,.35,'triangle',.05)};
  const sndBreak=()=>{tone(392,196,.6,'triangle',.08);noise(.5,800,1,'lowpass',.06)};
  const sndHit=()=>{tone(220,150,.3,'sawtooth',.06);noise(.2,1800,1,'bandpass',.07)};
  const sndFire=()=>noise(.6,700,1,'lowpass',.06,2400);
  const sndCold=()=>{[1568,2093].forEach((f,i)=>tone(f,f*1.03,.5,'sine',.025,i*.06))};
  const sndZap=()=>{tone(1200,300,.25,'square',.04);noise(.25,4000,3,'bandpass',.05)};
  const sndTick=()=>tone(660,660,.12,'sine',.1);
  const sndWarn=()=>tone(880,660,.12,'triangle',.04);
  const sndWin=()=>{[523,587,659,784,880,1047].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};

  /* ---- 공용 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add){if(puffs.length>220)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#1a1008';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 한의원 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const woodT=canvasTex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#9a6a3a':'#a8784a';g.fillRect(0,i*32,w,32);g.fillStyle='rgba(60,30,10,.25)';for(let k=0;k<6;k++)g.fillRect(rnd(0,w),i*32+rnd(4,28),rnd(30,90),2)}});woodT.wrapS=woodT.wrapT=THREE.RepeatWrapping;woodT.repeat.set(3,3);
    BX(12,.1,10,M(0xffffff,{map:woodT}),0,-.05,0,room);
    const hanji=M(0xf6ecd6),post=M(0x5a3a1e);BX(12,6,.2,hanji,0,3,-5,room);BX(.2,6,10,hanji,-6,3,0,room);BX(.2,6,10,hanji,6,3,0,room);
    [-5.8,-2,2,5.8].forEach(x=>BX(.3,6,.3,post,x,3,-4.85,room));BX(12,.3,.3,post,0,5.6,-4.85,room);BX(12,.3,.3,post,0,.15,-4.85,room);
    /* 살창 */
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(3,2.4),MB(0xffffff,{map:canvasTex(240,192,(g,w,h)=>{g.fillStyle='#fff8e8';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w*.3,h*.3,10,w*.3,h*.3,160);gr.addColorStop(0,'rgba(255,230,170,.7)');gr.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='#6a4a2a';g.lineWidth=6;for(let x=0;x<=w;x+=30){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}})}));p.position.set(-3.9,3.2,-4.88);room.add(p)}
    /* 족자 五行 */
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(1,2.4),MB(0xffffff,{map:canvasTex(100,240,(g,w,h)=>{g.fillStyle='#f4ead0';g.fillRect(0,0,w,h);g.fillStyle='#6a4a2a';g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10);g.fillStyle='#2a1a0a';g.font='bold 54px serif';g.textAlign='center';g.fillText('五',w/2,90);g.fillText('行',w/2,160);g.fillStyle='#c83a2a';g.fillRect(w/2-10,190,20,20)})}));p.position.set(0,3.4,-4.88);room.add(p)}
    /* 약장 */
    {const g=new THREE.Group();g.position.set(3.8,0,-4.5);room.add(g);BX(3.4,3.6,.7,M(0x7a4a24),0,1.8,0,g);const dm=M(0xa8743e),km=M(0xd8b04a);for(let r=0;r<6;r++)for(let c=0;c<5;c++){BX(.6,.5,.06,dm,-1.32+c*.66,.55+r*.56,.37,g);SPH(.04,km,-1.32+c*.66,.55+r*.56,.42,g)}
      const lt=canvasTex(256,256,(gg,w,h)=>{gg.clearRect(0,0,w,h);gg.fillStyle='#2a1a0a';gg.font='bold 22px serif';gg.textAlign='center';const N=['當歸','人蔘','甘草','黃芪','川芎','白朮','桂枝','大棗','生薑','陳皮','半夏','茯苓','芍藥','地黃','麥門','五味','杜仲','葛根','柴胡','防風','荊芥','薄荷','連翹','金銀','山藥','枸杞','菊花','蓮子','桔梗','杏仁'];for(let r=0;r<6;r++)for(let c=0;c<5;c++)gg.fillText(N[r*5+c],25+c*51.5,h-18-r*42)});const lp=new THREE.Mesh(new THREE.PlaneGeometry(3.3,3.4),new THREE.MeshBasicMaterial({map:lt,transparent:true,depthWrite:false}));lp.position.set(0,1.85,.41);g.add(lp)}
    /* 병풍 · 약재 다발 · 항아리 선반 · 경혈도 */
    {const pic=(w,h,map,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map}));m.position.set(x,y,z);m.rotation.y=ry||0;room.add(m)};
      const panel=k=>canvasTex(96,240,(g,w,h)=>{g.fillStyle='#5a3a24';g.fillRect(0,0,w,h);g.fillStyle='#efe4c8';g.fillRect(8,12,w-16,h-24);g.strokeStyle='#5a4a3a';g.lineWidth=4;g.beginPath();g.moveTo(w*.5,h-20);g.quadraticCurveTo(w*(k%2?.2:.8),h*.6,w*.52,h*.24);g.stroke();for(let i=0;i<14;i++){const x=20+(i*29+k*17)%(w-40),y=46+(i*41+k*23)%(h-110);g.fillStyle=['#d8607a','#3a7a4a','#e0a040','#3a7a4a'][(i+k)%4];g.beginPath();g.arc(x,y,5+i%3,0,7);g.fill()}});
      for(let k=0;k<4;k++)pic(.75,2.1,panel(k),-2.05+k*.72,1.2,-4.55+(k%2)*.12,k%2?-.22:.22);
      for(let i=0;i<9;i++){const x=-5.2+i*.5+(i>4?3.4:0),c=[0x8a9a4a,0xb89a50,0x9a6a3a][i%3];BX(.02,.4,.02,M(0x7a5a30),x,5.25,-4.6,room);for(let j=0;j<5;j++){const st=CY(.02,.05,.55,M(c),x+(j-2)*.045,4.75,-4.6,room,5);st.rotation.z=(j-2)*.16}}
      BX(1.9,.1,.5,M(0x6a3a1a),-3.9,1.5,-4.65,room);BX(.12,1.5,.45,M(0x5a301a),-4.75,.75,-4.65,room);BX(.12,1.5,.45,M(0x5a301a),-3.05,.75,-4.65,room);for(let i=0;i<4;i++){const x=-4.6+i*.47;SPH(.2,M([0x7a4a2a,0x4a6a6a,0x8a5a3a,0x5a4a6a][i]),x,1.76,-4.65,room);CY(.11,.11,.07,M(0xe8d8b0),x,1.98,-4.65,room,10);SPH(.18,M([0x5a4030,0x6a7a5a][i%2]),x,.75,-4.65,room)}
      const chart=t=>canvasTex(160,256,(g,w,h)=>{g.fillStyle='#6a4a2a';g.fillRect(0,0,w,h);g.fillStyle='#f4ead0';g.fillRect(8,8,w-16,h-16);g.fillStyle='#2a1a0a';g.font='bold 22px serif';g.textAlign='center';g.fillText(t,80,40);g.strokeStyle='#4a3a2a';g.lineWidth=3;g.beginPath();g.arc(80,76,20,0,7);g.moveTo(80,96);g.lineTo(80,176);g.moveTo(36,140);g.lineTo(80,108);g.lineTo(124,140);g.moveTo(52,234);g.lineTo(80,176);g.lineTo(108,234);g.stroke();g.fillStyle='#c83a2a';[[80,70],[80,108],[80,130],[80,156],[58,124],[102,124],[64,208],[96,208]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,4,0,7);g.fill()})});
      pic(1.4,2.2,chart('經穴圖'),-5.88,3.0,-1.8,Math.PI/2);pic(1.4,2.2,chart('養生訓'),-5.88,3.0,.3,Math.PI/2);pic(1.4,2.2,chart('鍼灸'),5.88,3.0,-.6,-Math.PI/2);
      [[-2.6,2.2,0x3a5a8a],[2.9,1.9,0x8a3a3a]].forEach(([x,z,c])=>{BX(.9,.12,.9,M(c),x,.07,z,room);BX(.5,.04,.5,M(0xd8b04a),x,.15,z,room)})}
    /* 침상 · 탁자 · 약탕기 */
    BX(1.6,.5,2.6,M(0x8a5a2e),.9,.25,.4,room);BX(1.5,.12,2.5,M(0xffffff),.9,.56,.4,room);BX(1.3,.16,.5,M(0xe8f0ff),.9,.68,-.6,room);
    BX(1.2,.08,.8,M(0x6a3a1a),-1.4,.7,.6,room);[[-1.9,.3],[-.9,.3],[-1.9,.9],[-.9,.9]].forEach(([x,z])=>BX(.08,.7,.08,M(0x5a301a),x,.35,z,room));
    BX(.5,.08,.25,M(0xc8a060),-1.6,.78,.6,room);for(let k=0;k<5;k++)CY(.012,.012,.3,M(0xd0d8e0),-1.75+k*.07,.86,.6,room,4).rotation.z=Math.PI/2;
    {CY(.2,.17,.3,M(0x8a5a3a),-1.0,.89,.55,room,12);CY(.12,.12,.05,M(0x6a3a1a),-1.0,1.06,.55,room,12);room.userData.pot=[-1.0,1.15,.55]}
    CY(.6,.6,.08,M(0xc8483a),-4.2,.04,1.6,room,20);
    for(let k=0;k<3;k++){const x=5,z=2-k*.5;CY(.25,.2,.45,M(0x6a4a3a),x,.22,z,room,10);for(let j=0;j<4;j++){const st=CY(.02,.02,1.4,M(0x5a9a3a),x+rnd(-.08,.08),.9,z+rnd(-.08,.08),room,4);st.rotation.z=rnd(-.15,.15)}}}

  /* ================= 오행 정원 ================= */
  const gdn=new THREE.Group();scene.add(gdn);
  const grassT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const c=rnd(-40,10)|0;g.fillStyle=`rgba(${200+c},${235+c},${190+c},.55)`;g.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(3,7))}});grassT.wrapS=grassT.wrapT=THREE.RepeatWrapping;grassT.repeat.set(4,4);
  const grassM=M(0x6a8a4a,{map:grassT});{const f=new THREE.Mesh(new THREE.CircleGeometry(30,64),grassM);f.rotation.x=-Math.PI/2;f.position.y=-.02;gdn.add(f)}
  /* 돌길 고리 */
  const stoneT=canvasTex(512,64,(g,w,h)=>{g.fillStyle='#b8ac98';g.fillRect(0,0,w,h);for(let i=0;i<22;i++){const x=i*23.3+rnd(-3,3);g.fillStyle=pick(['#d8ccb8','#c8bca8','#e0d6c4','#bcb09c']);g.beginPath();g.ellipse(x+11,32+rnd(-4,4),10,24,0,0,7);g.fill();g.strokeStyle='rgba(80,70,50,.4)';g.lineWidth=2;g.stroke()}});stoneT.wrapS=THREE.RepeatWrapping;stoneT.repeat.set(10,1);
  {const g=new THREE.RingGeometry(RN-.75,RN+.75,96,1);const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);uv.setXY(i,(Math.atan2(y,x)/TAU+.5),(hyp(x,y)-(RN-.75))/1.5)}const m=new THREE.Mesh(g,M(0xffffff,{map:stoneT}));m.rotation.x=-Math.PI/2;m.position.y=.01;gdn.add(m)}
  /* 중앙 태극 · 상극 별 */
  {const t=new THREE.Mesh(new THREE.CircleGeometry(1.5,48),MB(0xffffff,{map:canvasTex(256,256,(g,w,h)=>{g.translate(128,128);g.fillStyle='#e8dcc8';g.beginPath();g.arc(0,0,124,0,7);g.fill();g.fillStyle='#c83a2a';g.beginPath();g.arc(0,0,112,Math.PI,0);g.arc(56,0,56,0,Math.PI,true);g.arc(-56,0,56,0,Math.PI);g.fill();g.fillStyle='#2a4ab8';g.beginPath();g.arc(0,0,112,0,Math.PI);g.arc(-56,0,56,Math.PI,0,true);g.arc(56,0,56,Math.PI,0);g.fill();g.strokeStyle='#6a4a2a';g.lineWidth=6;g.beginPath();g.arc(0,0,118,0,7);g.stroke()})}));t.rotation.x=-Math.PI/2;t.position.y=.03;gdn.add(t);gdn.userData.tg=t}
  /* 장식 : 대나무 · 바위 · 석등 · 꽃 */
  const deco=[];
  for(let i=0;i<10;i++){const a=i/10*TAU+.3,r=rnd(10.4,11.6);const g=new THREE.Group();g.position.set(Math.sin(a)*r,0,-Math.cos(a)*r);gdn.add(g);if(i%3===0){for(let k=0;k<5;k++){const x=rnd(-.6,.6),z=rnd(-.6,.6),hh=rnd(3,5);CY(.08,.09,hh,M(0x6aa84a),x,hh/2,z,g,6);for(let j=1;j<5;j++)CY(.1,.1,.05,M(0x4a8a3a),x,j*hh/5,z,g,6);SPH(.45,M(0x5ab84a),x+.2,hh,z,g).scale.y*=.4}}
    else if(i%3===1){SPH(rnd(.6,1),M(0x8a8478),0,.3,0,g).scale.y*=.6;SPH(rnd(.4,.6),M(0x9a9488),.7,.2,.3,g).scale.y*=.6}
    else{BX(.7,.3,.7,M(0xa8a090),0,.15,0,g);BX(.25,.9,.25,M(0xa8a090),0,.75,0,g);BX(.7,.45,.7,M(0xb8b0a0),0,1.4,0,g);const lg=glow(0xffd88a,1.4,.5);lg.position.y=1.4;g.add(lg);new THREE.Mesh();const r_=new THREE.Mesh(new THREE.ConeGeometry(.65,.45,4),M(0x8a8478));r_.position.y=1.85;r_.rotation.y=Math.PI/4;g.add(r_)}}
  const garden=[];const petal=[0x6a9aff,0x8aee6a,0xffaa5a,0xf0c070,0xffffff,0xff8ab0];
  for(let i=0;i<170;i++){const a=rnd(0,TAU),r=Math.random()<.5?rnd(1.8,5.6):rnd(8.4,12.5);const x=Math.sin(a)*r,z=-Math.cos(a)*r;const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(.001);gdn.add(g);
    if(i%3){CY(.025,.025,.45,M(0x3a8a3a),0,.22,0,g,4);const pc=M(pick(petal));for(let k=0;k<5;k++){const p=SPH(.08,pc,Math.cos(k*1.26)*.1,.47,Math.sin(k*1.26)*.1,g);p.scale.y*=.45}SPH(.05,M(0xffe07a),0,.5,0,g)}
    else{for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.ConeGeometry(.05,.4,4),M(0x5ab84a));b.position.set(rnd(-.12,.12),.2,rnd(-.12,.12));b.rotation.z=rnd(-.3,.3);g.add(b)}}
    garden.push({g,th:Math.random()*.9,s:0,ph:rnd(0,6)})}
  const flies=[];for(let i=0;i<10;i++){const g=new THREE.Group();gdn.add(g);const wc=M(pick([0xffd447,0xff8ab0,0x8ad8ff,0xffffff]),{side:THREE.DoubleSide});const w1=new THREE.Mesh(new THREE.PlaneGeometry(.3,.22),wc),w2=w1.clone();w1.position.x=.15;w2.position.x=-.15;g.add(w1);g.add(w2);g.visible=false;flies.push({g,w1,w2,a:rnd(0,TAU),r:rnd(3,11),h:rnd(1,2.5),sp:rnd(.2,.5)})}

  /* ---- 오행 노드 ---- */
  const EL=[{k:'水',n:'수',c:0x3a6ae8,cs:'#6a9aff',nm:'신장'},{k:'木',n:'목',c:0x4ac83a,cs:'#8aee6a',nm:'간'},{k:'火',n:'화',c:0xff6a1a,cs:'#ffaa5a',nm:'심장'},{k:'土',n:'토',c:0xd89a3a,cs:'#f0c070',nm:'비장'},{k:'金',n:'금',c:0xd8e0f0,cs:'#f4f8ff',nm:'폐'}];
  const thOf=i=>(216+72*i)*D2R;
  const ringXZ=(th,r)=>({x:Math.sin(th)*r,z:-Math.cos(th)*r});
  const hanTex=(ch,col,on)=>canvasTex(128,128,(g,w,h)=>{g.beginPath();g.arc(64,64,56,0,7);g.fillStyle=on?col:'#2a241e';g.globalAlpha=on?.92:.8;g.fill();g.globalAlpha=1;g.lineWidth=6;g.strokeStyle=on?'#fff':'#8a7a64';g.stroke();g.fillStyle=on?'#1a1008':'#b8a888';g.font='900 72px "Noto Serif KR","Noto Sans KR",serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,68)});
  const nodes=EL.map((e,i)=>{const th=thOf(i),p=ringXZ(th,RN+1.7),a=ringXZ(th,RA);const g=new THREE.Group();g.position.set(p.x,0,p.z);g.rotation.y=-th;gdn.add(g);const parts={};
    CY(1.6,1.8,.3,M(0x8a7a62),0,.15,0,g,10);CY(1.45,1.45,.06,M(e.c),0,.32,0,g,10).material.color.lerp(new THREE.Color(0x3a3020),.55);
    if(i===0){const w=new THREE.Mesh(new THREE.CircleGeometry(1.25,32),new THREE.MeshPhongMaterial({color:0x2a5ac8,specular:0xffffff,shininess:90,transparent:true,opacity:.9}));w.rotation.x=-Math.PI/2;w.position.y=.36;g.add(w);parts.w=w;[[.9,.6],[-.8,.7],[.2,-1.0]].forEach(([x,z])=>SPH(.3,M(0x7a7a72),x,.4,z,g).scale.y*=.6);parts.rip=[];for(let k=0;k<2;k++){const r=new THREE.Mesh(new THREE.RingGeometry(.9,1,32),MA(0xbfe0ff,.5));r.rotation.x=-Math.PI/2;r.position.y=.38;g.add(r);parts.rip.push(r)}const jet=CY(.12,.25,1,MA(0x8ac0ff,.6),0,.85,0,g,10);parts.jet=jet}
    else if(i===1){CY(.22,.32,2.2,M(0x7a5232),0,1.4,0,g,8);const lm=M(0x3a8a2a);parts.leaf=[SPH(1.0,lm,0,2.8,0,g),SPH(.75,lm,.55,2.4,.3,g),SPH(.7,lm,-.5,2.5,-.3,g),SPH(.55,lm,0,3.5,.1,g)];parts.lm=lm}
    else if(i===2){CY(.8,.6,.7,M(0x5a5048),0,.7,0,g,8);CY(.85,.85,.1,M(0x3a3430),0,1.05,0,g,8);parts.fl=[];[[0,1.0,.55,1.6],[.25,.9,.35,1.0],[-.25,.9,.35,1.1],[0,.95,.3,2.0]].forEach(([x,y,r,hh],k)=>{const f=new THREE.Mesh(new THREE.ConeGeometry(r,hh,8),MB(k===3?0xffe07a:k%2?0xff8a2a:0xff5a1a,{transparent:true,opacity:.92}));f.position.set(x,1.1+hh/2,0);g.add(f);parts.fl.push({f,hh,ph:rnd(0,6)})})}
    else if(i===3){const om=M(0x8a5a2a);CY(.6,.45,.3,om,0,.5,0,g,14);CY(.75,.6,.6,om,0,.95,0,g,14);CY(.55,.75,.5,om,0,1.5,0,g,14);CY(.45,.55,.12,M(0x6a4020),0,1.8,0,g,14);CY(.3,.3,.08,M(0x3a2010),0,1.86,0,g,14);[[1.1,.3],[-1.0,-.5]].forEach(([x,z])=>SPH(.45,M(0xb8803a),x,.35,z,g).scale.y*=.5)}
    else{const bm=new THREE.MeshPhongMaterial({color:0xc8d0d8,specular:0xffffff,shininess:90,emissive:0x000000});const bell=new THREE.Group();bell.position.set(0,.36,0);g.add(bell);const b=new THREE.Mesh(new THREE.CylinderGeometry(.5,.95,1.9,20,1,true),bm);b.material.side=THREE.DoubleSide;b.position.y=1.0;bell.add(b);SPH(.5,bm,0,1.95,0,bell).scale.y*=.45;CY(.12,.12,.3,bm,0,2.2,0,bell,8);[.35,.9,1.5].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.95-(y/1.9)*.45+.02,.04,6,24),bm);r.rotation.x=Math.PI/2;r.position.y=y+.05;bell.add(r)});parts.bell=bell;parts.bm=bm;parts.sw=[];for(let k=0;k<3;k++){const sw=new THREE.Mesh(new THREE.TorusGeometry(1.25+k*.3,.03,4,32,Math.PI*1.2),MA(0xe8f0ff,.0));sw.rotation.x=Math.PI/2;sw.position.y=.8+k*.5;g.add(sw);parts.sw.push(sw)}}
    const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:hanTex(e.k,e.cs,false),transparent:true,depthTest:false}));const bp=ringXZ(th,RN+3.6);hl.scale.set(1.3,1.3,1);hl.position.set(bp.x,3.2,bp.z);hl.userData.y=3.2;hl.renderOrder=8;gdn.add(hl);
    const gl=glow(e.c,5,0);gl.position.set(p.x,1.6,p.z);gdn.add(gl);
    /* 혈자리 */
    const ac=new THREE.Group();ac.position.set(a.x,0,a.z);gdn.add(ac);const disk=new THREE.Mesh(new THREE.CircleGeometry(.75,32),MB(0xffffff,{map:canvasTex(128,128,(gg,w,h)=>{gg.clearRect(0,0,w,h);gg.fillStyle='rgba(40,30,20,.55)';gg.beginPath();gg.arc(64,64,60,0,7);gg.fill();gg.strokeStyle=e.cs;gg.lineWidth=5;gg.beginPath();gg.arc(64,64,56,0,7);gg.stroke();gg.setLineDash([6,8]);gg.beginPath();gg.arc(64,64,40,0,7);gg.stroke();gg.setLineDash([]);gg.fillStyle='#ffe9a0';gg.beginPath();gg.arc(64,64,10,0,7);gg.fill()}),transparent:true,depthWrite:false}));disk.rotation.x=-Math.PI/2;disk.position.y=.04;ac.add(disk);
    const needle=new THREE.Group();needle.visible=false;ac.add(needle);CY(.02,.02,1.1,M(0xe0e8f0),0,.55,0,needle,5);CY(.05,.05,.35,M(0xd8b04a),0,1.2,0,needle,8);SPH(.06,M(0xd8b04a),0,1.4,0,needle);const ng=glow(e.c,1.2,.0);ng.position.y=1.2;needle.add(ng);
    const alb=lab(e.k+' 혈자리','#fff',.95);alb.position.set(a.x,2.0,a.z);gdn.add(alb);
    return{i,e,th,x:p.x,z:p.z,ax:a.x,az:a.z,g,parts,hl,gl,ac,disk,needle,ng,alb,lit:false,lt:0,on:-1}});
  /* 상생 고리 빛줄기 (노드 사이 호) */
  const arcs=nodes.map((n,i)=>{const pts=[];for(let k=0;k<=24;k++){const th=thOf(i)+72*D2R*k/24;const p=ringXZ(th,RN);pts.push(new THREE.Vector3(p.x,.18,p.z))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,.13,6,false),new THREE.MeshBasicMaterial({color:EL[(i+1)%5].c,transparent:true,opacity:.12,depthWrite:false}));gdn.add(m);return{m,a:0}});
  /* 상극 별 (i → i+2) */
  const stars=nodes.map((n,i)=>{const A=nodes[i],B=nodes[(i+2)%5];const x0=A.ax*.92,z0=A.az*.92,x1=B.ax*.92,z1=B.az*.92;const L=hyp(x1-x0,z1-z0);const m=new THREE.Mesh(new THREE.PlaneGeometry(L,.3),new THREE.MeshBasicMaterial({color:0x8a2a4a,transparent:true,opacity:.25,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(z1-z0,x1-x0);m.position.set((x0+x1)/2,.05,(z0+z1)/2);gdn.add(m);
    const zap=new THREE.Mesh(new THREE.BoxGeometry(L,1.6,.25),new THREE.MeshBasicMaterial({color:0xff2a7a,transparent:true,opacity:0,depthWrite:false}));zap.rotation.y=-Math.atan2(z1-z0,x1-x0);zap.position.set((x0+x1)/2,.8,(z0+z1)/2);gdn.add(zap);return{m,zap,x0,z0,x1,z1,L,st:'idle',t:0}});
  /* 기운 구슬 */
  const orb=(()=>{const g=new THREE.Group();gdn.add(g);const core=SPH(.38,MB(0xffffff),0,0,0,g);const gl=glow(0xffffff,2.6,.9);g.add(gl);const gl2=glow(0xffffff,5,.35);g.add(gl2);return{g,core,gl,gl2,st:'stall',from:0,to:1,u:0,T:3,at:0}})();

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'한의사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  const patient=(()=>{const p=mk({male:Math.random()<.5,age:46});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(.9,.6,.5);g.rotation.y=-Math.PI/2;room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const slowFx=glow(0x8ac0ff,2,0);scene.add(slowFx);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 위험 · 연출 공용 ---- */
  const spikeGeo=(()=>{const n=40,s=new THREE.Shape();for(let i=0;i<=n*2;i++){const a=i/(n*2)*TAU,r=i%2?1.1:.96;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}const h=new THREE.Path();h.absarc(0,0,.88,0,TAU,true);s.holes.push(h);return new THREE.ShapeGeometry(s)})();
  const smoothG=new THREE.RingGeometry(.9,1,64);
  const waves=[],bursts=[],sparks=[];
  function ringFx(x,z,col,r0,r1,life,y,delay){const m=new THREE.Mesh(smoothG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y||.2,z);gdn.add(m);bursts.push({m,t:-(delay||0),r0,r1,life})}

  /* ---- 샘물 바가지 · 들고 가는 물 ---- */
  const bucket=(()=>{const th=thOf(0)+.5,p=ringXZ(th,RN-.4);const g=new THREE.Group();g.position.set(p.x,0,p.z);gdn.add(g);CY(.55,.45,.6,M(0x8a5a2a),0,.3,0,g,14);[.15,.45].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.53,.04,6,20),M(0x3a2a1a));r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)});
    const w=new THREE.Mesh(new THREE.CircleGeometry(.47,24),new THREE.MeshPhongMaterial({color:0x4a8aff,specular:0xffffff,shininess:90}));w.rotation.x=-Math.PI/2;w.position.y=.56;g.add(w);const gl=glow(0x6aa8ff,1.8,.5);gl.position.y=.8;g.add(gl);
    const lb=lab('샘물 · K로 뜨기','#bfe0ff',.85);lb.position.y=1.9;g.add(lb);return{g,x:p.x,z:p.z,gl,lb}})();
  const carryM=(()=>{const g=new THREE.Group();scene.add(g);SPH(.3,new THREE.MeshPhongMaterial({color:0x5a9aff,specular:0xffffff,shininess:100,transparent:true,opacity:.9}),0,0,0,g);g.add(glow(0x6aa8ff,1.4,.7));g.visible=false;return g})();
  /* 수위 게이지 */
  const lvRing=new THREE.Mesh(new THREE.RingGeometry(.92,1,56),new THREE.MeshBasicMaterial({color:0x8ac8ff,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));lvRing.rotation.x=-Math.PI/2;lvRing.visible=false;gdn.add(lvRing);
  let lvBand=null;
  const LV=l=>.35+l*1.55;
  /* 중앙 태극 정혈 */
  const cGlow=glow(0xffe9a0,4,0);cGlow.position.y=.4;gdn.add(cGlow);const cLab=lab('','#fff',1);cLab.position.set(0,1.9,0);gdn.add(cLab);
  const cRing=new THREE.Mesh(new THREE.RingGeometry(1.5,1.75,64),new THREE.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:0,depthWrite:false}));cRing.rotation.x=-Math.PI/2;cRing.position.y=.05;gdn.add(cRing);
  /* 넝쿨 · 갈라진 틈 */
  const crackT=canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);const gr=g.createRadialGradient(64,64,6,64,64,60);gr.addColorStop(0,'rgba(40,20,5,.85)');gr.addColorStop(1,'rgba(90,60,20,0)');g.fillStyle=gr;g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#1a0a00';g.lineWidth=5;for(let k=0;k<6;k++){g.beginPath();let x=64,y=64;g.moveTo(x,y);const a0=k*1.05+rnd(-.3,.3);for(let s=0;s<5;s++){x+=Math.cos(a0+rnd(-.5,.5))*11;y+=Math.sin(a0+rnd(-.5,.5))*11;g.lineTo(x,y)}g.stroke()}g.strokeStyle='rgba(255,170,60,.8)';g.lineWidth=2;g.beginPath();g.arc(64,64,54,0,7);g.stroke()});
  const fillT=canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);const gr=g.createRadialGradient(64,64,6,64,64,60);gr.addColorStop(0,'rgba(200,150,70,.95)');gr.addColorStop(1,'rgba(200,150,70,0)');g.fillStyle=gr;g.beginPath();g.arc(64,64,60,0,7);g.fill()});
  let vines=[],cracks=[];
  function clearVC(){vines.forEach(v=>{v.ms.forEach(m=>gdn.remove(m));gdn.remove(v.bud)});cracks.forEach(c=>gdn.remove(c.m));vines=[];cracks=[]}
  function mkVines(n,vs){const N=nodes[1];const bx=N.x*.76,bz=N.z*.76;const ang=Math.atan2(-N.z,-N.x);for(let k=0;k<n;k++){const a=ang+(k-(n-1)/2)*.55,ph=rnd(0,6),pts=[];for(let s=0;s<=4.4;s+=.28){const x=bx+Math.cos(a)*s+Math.cos(a+Math.PI/2)*Math.sin(s*1.4+ph)*.45,z=bz+Math.sin(a)*s+Math.sin(a+Math.PI/2)*Math.sin(s*1.4+ph)*.45;pts.push([x,z])}
      const vm=M(0x2f6a22),tm=M(0x6a3a1a);const ms=pts.map(([x,z],j)=>{const g=new THREE.Group();g.position.set(x,.2,z);g.visible=false;gdn.add(g);SPH(.17,vm,0,0,0,g);if(j%2){const c=new THREE.Mesh(new THREE.ConeGeometry(.06,.28,4),tm);c.position.set(.12,.08,0);c.rotation.z=-1;g.add(c);const c2=c.clone();c2.position.x=-.12;c2.rotation.z=1;g.add(c2)}return g});
      const bud=new THREE.Group();gdn.add(bud);SPH(.26,M(0x9aee5a),0,0,0,bud);bud.add(glow(0xc8ff7a,1.6,.8));vines.push({pts,ms,bud,len:.3,vs,cut:false,ft:0,tx:0,tz:0})}}
  function mkCracks(n){const N=nodes[3];const th=N.th;const ps=[];let guard=0;while(ps.length<n&&guard++<200){const t=th+rnd(-.42,.42),r=rnd(2.8,5.8);const p=ringXZ(t,r);if(ps.every(q=>hyp(q.x-p.x,q.z-p.z)>1.6)&&hyp(p.x-N.ax,p.z-N.az)>1.2)ps.push(p)}
    ps.forEach(p=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7),new THREE.MeshBasicMaterial({map:crackT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=rnd(0,6);m.position.set(p.x,.05,p.z);gdn.add(m);cracks.push({m,x:p.x,z:p.z,done:false,ft:0})})}

  /* ---- 순환(라운드) 설정 ---- */
  const ROUNDS=[
    {name:'1순환 · 과열된 火 · 갈라진 土',set:{2:{drops:2},3:{cracks:3}},fire:4.4,cold:0,star:0,sparks:0,tip:'火엔 샘물을 떠다 붓고(K), 土의 틈은 밟고 K로 다져요 · 열파는 초록 표시 사이 빈틈으로 피해요'},
    {name:'2순환 · 마른 水 · 웃자란 木 · 녹슨 金',set:{0:{band:[.62,.84],rate:.34},1:{vines:4,vs:.2},4:{notes:3}},fire:5.6,cold:6.5,star:4.8,sparks:0,tip:'水는 K를 꾹 눌러 금빛 구간에서 떼고, 木 넝쿨은 끝을 자르고, 金은 종소리를 듣고 따라 쳐요'},
    {name:'3순환 · 오행 대순환',set:{0:{band:[.66,.84],rate:.42},1:{vines:5,vs:.26},2:{drops:3},3:{cracks:4},4:{notes:4}},fire:4.8,cold:6,star:4,sparks:2,tip:'다섯 원소 모두 불균형! 순서는 자유 — 위험을 피해 하나씩 바로잡아요'}];
  const BADN=['마름','웃자람','과열','갈라짐','녹슮'];

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff6d8;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl_=document.createElement('div');gl_.className='gbar l';gl_.innerHTML='<span>기혈 과부하</span><div><u></u></div>';wrap.appendChild(gl_);const glU=gl_.querySelector('u'),glS=gl_.querySelector('span');
  const gr_=document.createElement('div');gr_.className='gbar r';gr_.innerHTML='<span>오행 균형</span><div><u></u></div>';wrap.appendChild(gr_);const grU=gr_.querySelector('u'),grS=gr_.querySelector('span');
  const elsE=document.createElement('div');elsE.className='els';elsE.innerHTML=EL.map(e=>`<i style="--c:${e.cs}">${e.k}</i>`).join('');wrap.appendChild(elsE);const elI=[...elsE.querySelectorAll('i')];
  const stl=document.createElement('div');stl.className='stl';wrap.appendChild(stl);
  const comboE=document.createElement('div');comboE.className='combo';wrap.appendChild(comboE);
  const dia=document.createElement('canvas');dia.className='dia';dia.width=170;dia.height=170;wrap.appendChild(dia);const dg=dia.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,gl_,gr_,elsE,stl,comboE,dia];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:2.6,hd:Math.PI,vx:0,vz:0,stun:0,cn:0,slow:0,carry:false};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,
    round=0,gauge=0,calmT=0,hp=0,fireT=3,coldT=4,starT=3,hold=false,lvl=.2,drops=0,ch=null,
    bell={st:'idle',pat:[],t:0,k:0,last:0,n:3},
    overflows=0,bellFails=0,overloads=0,hits=0,scoops=0,pours=0,lost=0,cuts=0,stomps=0,fills=0,rings=0,chains=0;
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
  const R_=()=>ROUNDS[Math.min(2,round)];
  const nearAcu=i=>hyp(nodes[i].ax-P.x,nodes[i].az-P.z)<1.35;
  const bad=i=>nodes[i].bad&&!nodes[i].ok;
  const allOk=()=>nodes.every(n=>n.ok);
  const todo=()=>nodes.filter(n=>!n.ok).map(n=>n.e.k+' '+BADN[n.i]);
  const nearVine=()=>vines.find(v=>!v.cut&&hyp(v.tx-P.x,v.tz-P.z)<1.15);
  const nearCrack=()=>cracks.find(c=>!c.done&&hyp(c.x-P.x,c.z-P.z)<1.05);
  const nearBucket=()=>hyp(bucket.x-P.x,bucket.z-P.z)<1.4;
  const nearCenter=()=>hyp(P.x,P.z)<1.6;
  const setData=i=>R_().set[i];
  function balance(i,txt){const n=nodes[i];n.ok=true;n.lt=1;sndNeedle(i,0);okT=.45;flashA=.2;floatT(txt||(n.e.k+' 평형!'),n.e.cs,n.x,3.2,n.z,2.2);for(let k=0;k<20;k++)puff(n.x+rnd(-1.4,1.4),rnd(.5,2.5),n.z+rnd(-1.4,1.4),n.e.c,.6,1.3,1,1,.75,true);ringFx(n.x,n.z,n.e.c,1,4,1);
    say(allOk()?'다섯 원소 모두 평형! 중앙 태극 정혈로 가서 K — 상생 도미노!':n.e.k+'('+n.e.n+') 평형 회복 — 남은 일: '+todo().join(' · '),3)}
  function setupRound(r){round=r;const S=R_();clearVC();waves.splice(0).forEach(w=>{gdn.remove(w.m);w.fm&&gdn.remove(w.fm)});stars.forEach(s=>{s.st='idle';s.zap.material.opacity=0});
    nodes.forEach(n=>{n.lit=false;n.needle.visible=false;n.bad=!!S.set[n.i];n.ok=!n.bad});arcs.forEach(a=>a.a=0);
    drops=S.set[2]?S.set[2].drops:0;lvl=.18;hold=false;P.carry=false;bell={st:'idle',pat:[],t:0,k:0,last:0,n:S.set[4]?S.set[4].notes:3};
    if(S.set[1])mkVines(S.set[1].vines,S.set[1].vs);if(S.set[3])mkCracks(S.set[3].cracks);
    if(lvBand){gdn.remove(lvBand);lvBand=null}if(S.set[0]){const [b0,b1]=S.set[0].band;lvBand=new THREE.Mesh(new THREE.RingGeometry(LV(b0),LV(b1),56),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide}));lvBand.rotation.x=-Math.PI/2;lvBand.position.set(nodes[0].ax,.08,nodes[0].az);gdn.add(lvBand)}
    buildSparks(S.sparks);fireT=2.5;coldT=4;starT=3;orb.st='off';ch=null}
  function announce(){shout(R_().name,2.4);say(R_().tip,5)}
  /* ---- 행동 ---- */
  function scoop(){P.carry=true;scoops++;sndCold();gestT=.5;for(let k=0;k<10;k++)puff(bucket.x+rnd(-.4,.4),.7,bucket.z+rnd(-.4,.4),0x8ac8ff,.35,.8,1,1,.8,true);say(bad(2)?'샘물을 떴어요 — 火 혈자리로 가져가 K (열파에 닿으면 증발!)':'샘물을 떴어요',2.2)}
  function pour(){P.carry=false;pours++;drops--;gestT=.6;sndCold();noise(.7,2500,1,'highpass',.05);const n=nodes[2];for(let k=0;k<22;k++)puff(n.x+rnd(-.8,.8),rnd(1,2.6),n.z+rnd(-.8,.8),0xffffff,.7,1.4,1.4,1.4,.55,false);floatT('치익- 水克火','#bfe0ff',n.ax,2.6,n.az,1.8);
    if(drops<=0)balance(2,'火 열기 진정!');else say('불길이 줄었어요 — 샘물 '+drops+'번 더',2.2)}
  function stomp(c){c.done=true;c.ft=0;stomps++;gestT=.5;punch=.12;tone(110,60,.25,'sine',.12);noise(.25,400,1,'lowpass',.1);for(let k=0;k<14;k++)puff(c.x+rnd(-.6,.6),.3,c.z+rnd(-.6,.6),0xc8a070,.5,1,.8,1.2,.7,false);c.m.material.map=fillT;floatT('다짐!','#f0c070',c.x,2,c.z,1.4);
    if(cracks.every(q=>q.done))balance(3,'土 단단히 다져짐!');else say('틈 '+cracks.filter(q=>!q.done).length+'곳 남았어요',1.6)}
  function cutVine(v){v.cut=true;v.ft=0;cuts++;gestT=.5;tone(1500,900,.08,'square',.04);tone(700,500,.1,'triangle',.05,.03);for(let k=0;k<10;k++)puff(v.tx+rnd(-.4,.4),.5,v.tz+rnd(-.4,.4),0x9aee5a,.35,.8,1,1,.8,true);floatT('싹둑!','#c8ff8a',v.tx,2,v.tz,1.4);
    if(vines.every(q=>q.cut))balance(1,'木 기운 정돈!');else say('넝쿨 '+vines.filter(q=>!q.cut).length+'개 남았어요',1.6)}
  function releaseWater(){const S=setData(0);if(!S)return;const [b0,b1]=S.band;if(lvl>=b0&&lvl<=b1){fills++;balance(0,'水 수위 딱 맞음!')}else if(lvl<b0){sndTick();say('조금 모자라요 — 다시 K를 꾹 눌러 금빛 구간까지',2)}else overflow('물이 넘쳤어요')}
  function overflow(t){hold=false;mist++;overflows++;lvl=.25;sndMis();shake=.2;const n=nodes[0];for(let k=0;k<18;k++)puff(n.x+rnd(-1.4,1.4),.6,n.z+rnd(-1.4,1.4),0x8ac8ff,.5,1,1.5,1,.7,true);say(t+' (실수 +1) — 금빛 구간에서 K를 떼요',2.4);floatT('넘침!','#ff9a8a',n.ax,2.4,n.az,1.5)}
  const BELLF=[523,659,784,880,1047];
  function bellPlay(){const n=bell.n;let tt=0;bell.pat=[0];for(let k=1;k<n;k++){tt+=pick([.38,.75]);bell.pat.push(tt)}if(new Set(bell.pat.slice(1).map((v,k)=>(v-bell.pat[k]).toFixed(2))).size<2&&n>2){bell.pat[n-1]+=.37}bell.st='play';bell.t=0;bell.k=0;say('종소리를 잘 들어요…',1.6)}
  function bellNote(k,me){const n=nodes[4];const f=BELLF[k%5];tone(f,f,1.1,'sine',.08);tone(f*2.76,f*2.76,.6,'sine',.02);ringFx(n.x,n.z,me?0xffe9a0:0xe8f0ff,.8,2.8,.7,.3);n.parts.bell.userData.kick=1}
  function bellPress(){const now=clock;const n=nodes[4];bellNote(bell.k,true);
    if(bell.k>0){const e=bell.pat[bell.k]-bell.pat[bell.k-1],a=now-bell.last;if(Math.abs(a-e)>Math.max(.15,e*.32)){bellFail(a<e?'너무 빨라요':'너무 느려요');return}}
    bell.last=now;bell.k++;floatT('♪ '+bell.k+'/'+bell.n,'#ffe9a0',n.ax,2.4,n.az,1.2);
    if(bell.k>=bell.n){rings++;bell.st='done';balance(4,'金 맑은 울림!')}}
  function bellFail(why){mist++;bellFails++;sndMis();shake=.15;bell.st='wait';bell.t=0;say('리듬이 어긋났어요 — '+why+' (실수 +1) · 다시 들려줄게요',2.4);floatT('엇박','#ff9a8a',nodes[4].ax,2.4,nodes[4].az,1.4)}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.15;
    if(bell.st==='listen'&&nearAcu(4)){bellPress();return}
    if(bell.st==='play'&&nearAcu(4)){sndTick();say('먼저 끝까지 들어요',1.2);return}
    if(P.carry&&nearAcu(2)&&bad(2)){pour();return}
    if(!P.carry&&nearBucket()){if(!bad(2)){sndTick();say('지금은 火가 평형이라 물이 필요 없어요',1.6);return}scoop();return}
    if(nearAcu(0)&&bad(0)){hold=true;say('수위가 오르는 중… 금빛 구간에서 K를 떼요',2);return}
    if(nearAcu(4)&&bad(4)&&(bell.st==='idle')){bellPlay();return}
    const v=nearVine();if(v){cutVine(v);return}
    const c=nearCrack();if(c){stomp(c);return}
    if(nearCenter()){if(allOk()){startChain();return}sndTick();say('아직 불균형: '+todo().join(' · '),2.2);return}
    sndTick();const n=nodes.find(q=>hyp(q.ax-P.x,q.az-P.z)<1.35);say(n&&n.ok?n.e.k+'는 이미 평형이에요':'불균형 원소를 찾아가요: '+todo().join(' · '),1.8)}
  function kup(){if(hold&&state==='play'){hold=false;releaseWater()}}
  /* ---- 상생 도미노 ---- */
  function startChain(){state='chain';ch={k:-1,t:0};orb.st='move';chains++;sndLaunch();shout('상생 도미노 연쇄!',1.6);gestT=.8;flashA=.3;nodes.forEach(n=>n.lit=false);arcs.forEach(a=>a.a=0);P.carry=false;hold=false}
  function ignite(i,c){const n=nodes[i];n.lit=true;n.lt=1;n.needle.visible=true;n.needle.position.y=1.2;sndNeedle(i,c);flashA=.15;
    for(let k=0;k<22;k++){const a=k/22*TAU;puff(n.ax+Math.cos(a)*.8,.4,n.az+Math.sin(a)*.8,n.e.c,.5,1.1,.8,1.2,.8,true)}for(let k=0;k<14;k++)puff(n.x+rnd(-1,1),rnd(.8,3),n.z+rnd(-1,1),n.e.c,.6,1.3,1.2,1,.7,true);ringFx(n.ax,n.az,n.e.c,.6,2.6+c*.4,.9);floatT('상생 연쇄 x'+(c+1),'#ffe9a0',n.ax,2.8,n.az,2)}
  function roundDone(){sndLap();flashA=.6;punch=.35;for(let k=0;k<3;k++)ringFx(0,0,EL[k].c,1,13,1.6,.25,k*.2);
    if(round>=2){round=3;orb.st='done';state='bloom';seqT=0;shout('오행 대순환 완성!',3);return}
    shout((round+1)+'순환 완성!',2);state='chainEnd';seqT=0}
  function hurt(txt,amt,sx,sz,slow,fire){if(state!=='play')return;if(slow)P.slow=Math.max(P.slow,1.6);if(fire&&P.carry){P.carry=false;lost++;floatT('증발!','#bfe0ff',P.x,3,P.z,1.4);for(let k=0;k<10;k++)puff(P.x+rnd(-.4,.4),2.4,P.z+rnd(-.4,.4),0xffffff,.5,1,1.4,1,.6,false)}if(inv>0)return;inv=1.0;hits++;gauge=Math.min(100,gauge+amt);calmT=1.5;fadeDmg=.4;shake=.2;sndHit();say(txt,1.8);if(hold){hold=false;releaseWater()}
    if(!slow){P.stun=.3;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.7;P.z+=Math.sin(a)*.7;P.vx=P.vz=0}floatT(slow?'으슬!':'앗!',slow?'#bfe0ff':'#ffc8a0',P.x,2.5,P.z,1.4)}
  function buildSparks(n){sparks.splice(0).forEach(v=>gdn.remove(v.g));for(let i=0;i<n;i++){const g=new THREE.Group();gdn.add(g);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,0),MB(0xffd07a));c.position.y=.9;g.add(c);const gl=glow(0xff7a2a,2.2,.85);gl.position.y=.9;g.add(gl);sparks.push({g,c,a:i*Math.PI,w:(i%2?-1:1)*.5,ph:rnd(0,6),x:0,z:0})}}
  const GAPW=.5;
  function wave(kind){const n=nodes[kind==='fire'?2:0];const mat=new THREE.MeshBasicMaterial({color:kind==='fire'?0xff5a1a:0x7ab8ff,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide});
    const o=Math.atan2(-(P.z-n.z),P.x-n.x)+Math.PI/3+rnd(-.5,.5);const gaps=[0,1,2].map(k=>o+k*TAU/3);const m=new THREE.Group();m.rotation.x=-Math.PI/2;m.position.set(n.x,.14,n.z);m.scale.setScalar(.8);
    gaps.forEach(gc=>{m.add(new THREE.Mesh(new THREE.RingGeometry(kind==='fire'?.84:.9,kind==='fire'?1.12:1,28,1,gc+GAPW,TAU/3-2*GAPW),mat));[-1,1].forEach(sg=>{const tip=new THREE.Mesh(new THREE.CircleGeometry(.09,10),new THREE.MeshBasicMaterial({color:0x9affc8,transparent:true,opacity:.95,depthWrite:false}));tip.position.set(Math.cos(gc+sg*GAPW),Math.sin(gc+sg*GAPW),.01);m.add(tip)})});gdn.add(m);
    let fm=null;if(kind==='cold'){fm=new THREE.Mesh(new THREE.CircleGeometry(1,48),MA(0x8ac0ff,.1));fm.rotation.x=-Math.PI/2;fm.position.set(n.x,.12,n.z);gdn.add(fm)}waves.push({m,mat,gaps,fm,kind,x:n.x,z:n.z,r:.8,t:0,hit:false});kind==='fire'?sndFire():sndCold()}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,overflows,bellFails,overloads,hits,pours,lost,cuts,stomps,fills,rings,chains,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>오행 대순환 · 명의 한의사<small>다섯 기운의 균형을 잡고 상생 도미노를 세 번 이어냈습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>몸속 자연이 다시 흐르기 시작했어요</h2><p>${f<=1?'물을 길어 불을 달래고, 흙을 다지고, 종소리까지 맞춘 완벽한 조율. 명의!':'흔들려도 다섯 기운을 끝까지 하나씩 바로잡은 믿음직한 한의사!'}</p><div class="rep"><b>진료 기록</b><br>火: 샘물 ${pours}번 부음 (증발 ${lost}) · 土: 틈 ${stomps}곳 다짐<br>木: 넝쿨 ${cuts}개 정리 · 水: 수위 조절 ${fills}번 (넘침 ${overflows})<br>金: 종소리 ${rings}번 맞춤 (엇박 ${bellFails}) · 상생 도미노 ${chains}회<br>기혈 과부하 ${overloads}회 · 피격 ${hits}회 · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffe0a0">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;gauge=0;hp=0;pcd=0;P.slow=0;
    overflows=bellFails=overloads=hits=scoops=pours=lost=cuts=stomps=fills=rings=chains=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));bursts.splice(0).forEach(b=>gdn.remove(b.m));
    nodes.forEach(n=>{n.on=-1});garden.forEach(g=>{g.s=0;g.g.scale.setScalar(.001)});
    setupRound(0);P.x=0;P.z=2.6;P.vx=P.vz=0;P.hd=Math.PI;
    wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('환자','요즘 기운이 없고… 손발은 차고 속은 열이 나요.');else if(seqT>=3.2&&seqT<6)speak('나 (한의사)','오행의 균형이 무너졌네요. 하나씩 바로잡아 볼게요.');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;announce()}}
    else if(state==='chainEnd'){seqT+=dt;if(seqT>1.8){setupRound(round+1);state='play';announce()}}
    else if(state==='bloom'){seqT+=dt;if(seqT>4)fadeE.style.opacity=Math.min(1,(seqT-4)/.8);if(seqT>4.9){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('환자','몸이 가볍고 손발까지 따뜻해졌어요! 고맙습니다, 선생님.');if(seqT>3.4)win()}
    const okN=nodes.filter(n=>n.bad&&n.ok).length,badN=Math.max(1,nodes.filter(n=>n.bad).length);
    const hpT=state==='bloom'||state==='outro'||state==='win'?1:(Math.min(3,round)+(state==='chain'||state==='chainEnd'?.9:okN/badN*.75))/3;hp+=(hpT-hp)*Math.min(1,dt*1.5);
    /* 도미노 */
    if(state==='chain'){ch.t+=dt;const D=ch.k<0?.6:.42;if(ch.t>=D){ch.t=0;if(ch.k<0){ch.k=0;ignite(0,0)}else{arcs[ch.k].a=1;ch.k++;const i=ch.k%5;ignite(i,ch.k);if(ch.k>=5){orb.st='rest';roundDone()}}}}
    if(state==='play'){clock+=dt;const S=R_();
      /* 水 수위 */
      if(hold){if(!nearAcu(0)){hold=false;releaseWater()}else{lvl+=S.set[0].rate*dt;if(Math.random()<dt*8)puff(nodes[0].x+rnd(-1,1),.6,nodes[0].z+rnd(-1,1),0x8ac8ff,.3,.8,1.2,1,.7,true);if(lvl>=1)overflow('물이 넘쳐흘렀어요')}}
      /* 金 종소리 */
      if(bell.st==='play'){bell.t+=dt;while(bell.k<bell.pat.length&&bell.t>=bell.pat[bell.k]){bellNote(bell.k,false);bell.k++}if(bell.t>bell.pat[bell.pat.length-1]+.55){bell.st='listen';bell.k=0;say('이제 같은 리듬으로 K! ('+bell.n+'번)',2.2)}}
      else if(bell.st==='listen'){if(!nearAcu(4)){bell.st='idle';say('종에서 멀어졌어요 — 다시 K로 들어요',1.6)}else if(bell.k>0){const e=bell.pat[bell.k]-bell.pat[bell.k-1];if(clock-bell.last>e+Math.max(.15,e*.32)+.05)bellFail('너무 느려요')}}
      else if(bell.st==='wait'){bell.t+=dt;if(bell.t>1.1){if(nearAcu(4))bellPlay();else bell.st='idle'}}
      /* 木 넝쿨 성장 */
      vines.forEach(v=>{if(v.cut)return;v.len=Math.min(v.pts.length-1,v.len+v.vs*dt/.28);const n=Math.floor(v.len);const [tx,tz]=v.pts[n];v.tx=tx;v.tz=tz;
        for(let j=0;j<n;j++){const [x,z]=v.pts[j];if(hyp(P.x-x,P.z-z)<.42){hurt('가시 넝쿨에 긁혔어요 — 끝의 새순을 K로 잘라요',10,x,z);break}}});
      /* 위험 */
      const fireI=S.fire*(bad(2)?.9:1);fireT-=dt;if(fireT<=0){fireT=fireI;wave('fire')}
      if(S.cold){coldT-=dt;if(coldT<=0){coldT=S.cold;wave('cold')}}
      for(let i=waves.length-1;i>=0;i--){const w=waves[i];const r0=w.r;w.t+=dt;w.r=.8+w.t*(w.kind==='fire'?3.4:3.0);w.m.scale.setScalar(w.r);w.mat.opacity=.9*Math.min(1,(9.5-w.r)/2.5);w.m.children.forEach(c=>{if(c.material!==w.mat)c.scale.setScalar(1/Math.max(1,w.r*.6))});if(w.fm){w.fm.scale.setScalar(w.r*.97);w.fm.material.opacity=.1*Math.min(1,(9.5-w.r)/2.5)}
        const d=hyp(P.x-w.x,P.z-w.z);const pa=Math.atan2(-(P.z-w.z),P.x-w.x);const inGap=w.gaps.some(gc=>{let q=pa-gc;q=Math.atan2(Math.sin(q),Math.cos(q));return Math.abs(q)<GAPW-.04/Math.max(1,d*.3)});if(!w.hit&&!inGap&&((r0-d)*(w.r-d)<=0||Math.abs(w.r-d)<.3)){w.hit=true;if(w.kind==='fire')hurt('화(火) 열파에 데었어요',13,w.x,w.z,false,true);else hurt('수(水) 한파! 잠시 발이 느려져요',6,w.x,w.z,true)}
        if(w.r>9.5){gdn.remove(w.m);w.fm&&gdn.remove(w.fm);waves.splice(i,1)}}
      if(S.star){starT-=dt;if(starT<=0){starT=S.star;const c=stars.filter(s=>s.st==='idle');if(c.length){const s=pick(c);s.st='tele';s.t=0;sndWarn()}}}
      stars.forEach(s=>{if(s.st==='idle')return;s.t+=dt;if(s.st==='tele'&&s.t>1.0){s.st='zap';s.t=0;sndZap();for(let k=0;k<12;k++){const u=Math.random();puff(lerp(s.x0,s.x1,u),.6,lerp(s.z0,s.z1,u),0xff5a9a,.5,.7,1.5,1,.8,true)}}
        if(s.st==='zap'){const vx=s.x1-s.x0,vz=s.z1-s.z0,u=clamp2(((P.x-s.x0)*vx+(P.z-s.z0)*vz)/(s.L*s.L),0,1);if(hyp(P.x-(s.x0+vx*u),P.z-(s.z0+vz*u))<.6)hurt('상극(相剋) 섬광에 맞았어요 — 번쩍이는 별줄기를 피해요',15,s.x0+vx*u,s.z0+vz*u);if(s.t>.4){s.st='idle';s.t=0}}});
      sparks.forEach(v=>{v.a+=v.w*dt;const rr=3.2+.8*Math.sin(clock*.7+v.ph);v.x=Math.cos(v.a)*rr;v.z=Math.sin(v.a)*rr;v.g.position.set(v.x,Math.sin(clock*3+v.ph)*.15,v.z);v.c.rotation.y+=dt*6;if(Math.random()<dt*8)puff(v.x,.9,v.z,0xff8a2a,.35,.6,.8,1,.7,true);if(hyp(P.x-v.x,P.z-v.z)<.9)hurt('과열 스파크에 닿았어요',13,v.x,v.z,false,true)});
      calmT=Math.max(0,calmT-dt);if(calmT<=0)gauge=Math.max(0,gauge-dt*6);
      if(gauge>=100){mist++;overloads++;gauge=50;shake=.4;fadeDmg=.6;flashA=.3;shout('기혈 과부하!',1.3);say('기혈 과부하 (실수 +1) — 열파·섬광·가시를 피해 다녀요',2.6)}}
    else if(state==='win'){winT+=dt}
    /* 넝쿨 · 틈 연출 */
    vines.forEach(v=>{if(v.cut){v.ft+=dt;const s=Math.max(.001,1-v.ft*2);v.ms.forEach(m=>m.scale.setScalar(s));v.bud.scale.setScalar(s)}});
    cracks.forEach(c=>{if(c.done){c.ft+=dt;c.m.material.opacity=Math.max(0,1-c.ft*.6)}});
    for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.t+=dt;if(b.t<0){b.m.visible=false;continue}b.m.visible=true;const u=Math.min(1,b.t/b.life);b.m.scale.setScalar(lerp(b.r0,b.r1,1-Math.pow(1-u,2)));b.m.material.opacity=.9*(1-u);if(u>=1){gdn.remove(b.m);bursts.splice(i,1)}}
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'||state==='chain'||state==='chainEnd'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);P.slow=Math.max(0,P.slow-dt);
    const m=P.stun>0||hold?0:5.6*(P.slow>0?.55:1)*(P.carry?.8:1);
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&hyp(P.vx,P.vz)>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;const pr=hyp(P.x,P.z);if(pr>FR){P.x*=FR/pr;P.z*=FR/pr}
    nodes.forEach(n=>{const dx=P.x-n.x,dz=P.z-n.z,d=hyp(dx,dz),r=1.7+PR;if(d<r&&d>1e-4){P.x=n.x+dx/d*r;P.z=n.z+dz/d*r}});
    {const dx=P.x-bucket.x,dz=P.z-bucket.z,d=hyp(dx,dz),r=.55+PR;if(d<r&&d>1e-4){P.x=bucket.x+dx/d*r;P.z=bucket.z+dz/d*r}}}

  /* ---- 오행도 ---- */
  function drawDia(){const W=dia.width,H=dia.height,cx=W/2,cy=H/2+6,R=56;dg.fillStyle='#1a120a';dg.fillRect(0,0,W,H);dg.fillStyle='#f0d8a8';dg.font='bold 12px "Noto Sans KR",sans-serif';dg.textAlign='left';dg.fillText('오행 균형도',8,16);
    const pt=(th,r)=>[cx+Math.sin(th)*r,cy-Math.cos(th)*r];
    dg.strokeStyle='rgba(200,60,100,.35)';dg.lineWidth=1.5;dg.beginPath();for(let k=0;k<=5;k++){const i=(k*2)%5;const [x,y]=pt(thOf(i),R*.86);k?dg.lineTo(x,y):dg.moveTo(x,y)}dg.stroke();
    stars.forEach((s,i)=>{if(s.st==='idle')return;const [x0,y0]=pt(thOf(i),R*.86),[x1,y1]=pt(thOf((i+2)%5),R*.86);dg.strokeStyle=s.st==='zap'?'#ff5a9a':'rgba(255,90,154,'+(.4+.4*Math.sin(performance.now()/60))+')';dg.lineWidth=3;dg.beginPath();dg.moveTo(x0,y0);dg.lineTo(x1,y1);dg.stroke()});
    for(let i=0;i<5;i++){dg.strokeStyle=arcs[i].a?EL[(i+1)%5].cs:'rgba(255,255,255,.2)';dg.lineWidth=arcs[i].a?4:2;dg.beginPath();dg.arc(cx,cy,R,thOf(i)-Math.PI/2,thOf(i)+72*D2R-Math.PI/2);dg.stroke()}
    {const ok=allOk();dg.fillStyle=ok?'#ffe9a0':'#4a3a2a';dg.beginPath();dg.arc(cx,cy,9,0,7);dg.fill()}
    const tt=performance.now()/1000;
    nodes.forEach((n,i)=>{const [x,y]=pt(n.th,R);dg.fillStyle=n.ok?n.e.cs:'#3a3026';dg.beginPath();dg.arc(x,y,13,0,7);dg.fill();dg.lineWidth=n.ok?2:3;dg.strokeStyle=n.ok?'#fff':'rgba(255,90,60,'+(.6+.4*Math.sin(tt*6))+')';dg.stroke();dg.fillStyle=n.ok?'#1a1008':'#ffb08a';dg.font='900 14px serif';dg.textAlign='center';dg.textBaseline='middle';dg.fillText(n.e.k,x,y+1);dg.textAlign='left';dg.textBaseline='alphabetic'});
    {const [bx,by]=[cx+bucket.x/RN*R*.95,cy+bucket.z/RN*R*.95];dg.fillStyle='#6aa8ff';dg.fillRect(bx-3,by-3,6,6)}
    const px=cx+P.x/RN*R*.95,py=cy+P.z/RN*R*.95;dg.fillStyle=P.carry?'#6aa8ff':'#fff';dg.beginPath();dg.arc(px,py,4,0,7);dg.fill();dg.strokeStyle='#000';dg.lineWidth=1;dg.stroke()}

  /* ---- 그리기 ---- */
  const cA=new THREE.Color(),cB=new THREE.Color();
  function draw(){
    const t=performance.now()/1000;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;gdn.visible=!inRoom;
    if(inRoom){meP.g.position.set(-.4,0,RZ+.6);meP.g.rotation.y=Math.PI/2;pShadow.visible=false;slowFx.visible=false;carryM.visible=false;pose(meP,state==='outro'||state==='win'?'wave':'idle',t);if(patient.p)pose(patient.p,state==='outro'||state==='win'?'cheers':'sit',state==='outro'||state==='win'?t*3:t);
      if(room.userData.pot&&Math.random()<.08){const [x,y,z]=room.userData.pot;puff(x+rnd(-.05,.05),y,z+RZ,0xffffff,.25,1.5,.5,2,.35,false)}}
    else{meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.visible=true;pShadow.position.set(P.x,.05,P.z);meP.g.visible=!(inv>0&&Math.floor(t*12)%2===0);slowFx.visible=P.slow>0;slowFx.position.set(P.x,.8,P.z);slowFx.material.opacity=P.slow>0?.5:0;
      carryM.visible=P.carry;carryM.position.set(P.x,2.55+Math.sin(t*5)*.06,P.z);
      const mv=hyp(P.vx,P.vz)>.5;if(state==='bloom'||state==='chain'||okT>0)pose(meP,'cheers',t*5);else if(P.stun>0)pose(meP,'flinch',t*3);else if(hold)pose(meP,'pray',t*2);else if(gestT>0)pose(meP,'aim',t*6);else if(P.carry)pose(meP,mv?'run':'idle',t*(mv?3:1));else pose(meP,mv?'run':'idle',t*(mv?hyp(P.vx,P.vz)*.9:1))}
    meP.g.visible=meP.g.visible||inRoom;
    /* 환경 */
    cA.copy(BG0).lerp(BG1,hp);scene.background.copy(cA);scene.fog.color.copy(cA);hemiL.intensity=inRoom?.9:.6+hp*.35;sun.intensity=inRoom?.5:.45+hp*.3;
    grassM.color.copy(cA.setHex(0x4a5a3a)).lerp(cB.setHex(0x8ac85a),hp);
    if(gdn.userData.tg)gdn.userData.tg.rotation.z=t*(allOk()?1.2:.3);
    garden.forEach(g=>{const tg=clamp2((hp-g.th)*6,0,1);g.s+=(tg-g.s)*.06;g.g.scale.setScalar(Math.max(.001,g.s));if(g.s>.5)g.g.rotation.z=Math.sin(t*1.5+g.ph)*.08});
    flies.forEach(f=>{f.g.visible=hp>.6&&!inRoom;if(!f.g.visible)return;f.a+=f.sp*.016;f.g.position.set(Math.cos(f.a)*f.r,f.h+Math.sin(t*2+f.r)*.3,Math.sin(f.a)*f.r);f.g.rotation.y=-f.a;const fw=Math.sin(t*18+f.r)*.9;f.w1.rotation.y=fw;f.w2.rotation.y=-fw});
    /* 노드 */
    nodes.forEach((n,i)=>{const on=n.ok||state==='bloom',lit=n.lit||state==='bloom',b=bad(i);n.lt=Math.max(0,n.lt-.02);if(n.on!==(on?1:0)){n.on=on?1:0;const o=n.hl.material.map;n.hl.material.map=hanTex(n.e.k,b?'#ff8a6a':n.e.cs,on);o&&o.dispose()}
      n.hl.position.y=3.2+Math.sin(t*2+i)*.12;n.hl.scale.setScalar((1.3+n.lt*.6)*(b?1+.06*Math.sin(t*6):1));n.gl.material.opacity=lit?.6+.2*Math.sin(t*3+i)+n.lt*.4:on?.22:b?.18+.12*Math.sin(t*5):0;n.gl.material.color.setHex(b?(i===0?0x3a5aa0:0xff3a2a):n.e.c);
      const pp=n.parts;
      if(i===0){const wl=b?.06+lvl*.4:.36;pp.w.position.y=wl;pp.w.material.color.setHex(b?0x2a4a8a:lit?0x4a8aff:0x2a5ac8);pp.rip.forEach((r,k)=>{const u=(t*.6+k*.5)%1;r.position.y=wl+.02;r.scale.setScalar(.3+u*.9);r.material.opacity=b?.05:(lit?.6:.3)*(1-u)});pp.jet.visible=lit;pp.jet.scale.y=.8+.3*Math.sin(t*6)}
      else if(i===1){const ov=b;pp.lm.color.setHex(ov?0x2a5a1a:lit?0x5ad84a:0x3a9a2a);pp.leaf.forEach((l,k)=>{l.position.y+=Math.sin(t*1.5+k)*.002})}
      else if(i===2){const hot=b,s=hot?1.45:lit?1.1:.6;pp.fl.forEach((f,k)=>{f.f.visible=true;f.f.material.color.setHex(hot?(k===3?0xffd07a:0xff2a0a):(k===3?0xffe07a:k%2?0xff8a2a:0xff5a1a));f.f.scale.set(s*(1+.12*Math.sin(t*12+f.ph)),s*(1+.2*Math.sin(t*9+f.ph)),s);f.f.position.y=1.1+f.hh*s/2});if((hot||lit)&&Math.random()<(hot?.5:.25))puff(n.x+rnd(-.4,.4),2.6,n.z+rnd(-.4,.4),hot?0xff4a1a:0xffaa3a,hot?.5:.3,.9,1.8,1,.8,true)}
      else if(i===3){n.g.children[1].material.color.setHex(b?0x5a4028:lit?0xf0b04a:0xb8863a)}
      else if(i===4){const bl=pp.bell;bl.userData.kick=Math.max(0,(bl.userData.kick||0)-.04);bl.rotation.z=Math.sin(t*(lit?3:1))*(lit?.06:.02)+Math.sin(t*20)*bl.userData.kick*.08;pp.bm.color.setHex(b?0x9a6a42:lit?0xf4f8ff:0xc8d0d8);pp.bm.emissive.setHex(bl.userData.kick>.3?0x403020:0);pp.sw.forEach((w,k)=>{w.rotation.z=t*(1.5+k*.4);w.material.opacity=lit?.5:bl.userData.kick*.6})}
      n.needle.visible=n.lit;n.ng.material.opacity=n.lit?.6+.3*Math.sin(t*5):0;if(n.needle.visible&&n.needle.position.y>0)n.needle.position.y=Math.max(0,n.needle.position.y-.08);
      const nr=hyp(n.ax-P.x,n.az-P.z)<1.35;let lt_='',lc='#d8ccb8';
      if(n.ok){lt_=n.e.k+'('+n.e.n+') ✔ 평형';lc='#bfffd8'}
      else if(i===0){lt_=hold?'수위 '+Math.round(lvl*100)+'% — 금빛에서 떼요':nr?'K 꾹 : 물 채우기':'水 마름 · K 꾹 눌러 채우기';lc='#bfe0ff'}
      else if(i===1){lt_='木 웃자람 · 넝쿨 끝 '+vines.filter(v=>!v.cut).length+'개 자르기';lc='#c8ff8a'}
      else if(i===2){lt_=P.carry?(nr?'K : 샘물 붓기':'火 과열 · 여기에 붓기'):'火 과열 · 샘물 '+drops+'번 필요';lc='#ffb08a'}
      else if(i===3){lt_='土 갈라짐 · 틈 '+cracks.filter(c=>!c.done).length+'곳 다지기';lc='#f0c070'}
      else{lt_=bell.st==='play'?'♪ 듣는 중…':bell.st==='listen'?'K로 따라 치기 '+bell.k+'/'+bell.n:nr?'K : 종소리 듣기':'金 녹슮 · 종소리 맞추기';lc='#f4f8ff'}
      setLab(n.alb,lt_,lc);n.alb.visible=state==='play';n.disk.scale.setScalar(b&&(i===0||i===2||i===4)?1.1+.06*Math.sin(t*6):1);n.disk.visible=i===0||i===2||i===4});
    arcs.forEach((a,i)=>{a.m.material.opacity=state==='bloom'?.85:a.a?.8+.15*Math.sin(t*5+i):.12;a.m.material.color.setHex(a.a||state==='bloom'?EL[(i+1)%5].c:0xb8ac98)});
    /* 넝쿨 · 틈 */
    vines.forEach(v=>{if(v.cut)return;const n=Math.floor(v.len);v.ms.forEach((m,j)=>{m.visible=j<n;m.position.y=.2+Math.sin(t*2+j)*.03});v.bud.position.set(v.tx,.35+Math.sin(t*4)*.05,v.tz);const nr=hyp(v.tx-P.x,v.tz-P.z)<1.15;v.bud.scale.setScalar(nr?1.3+.1*Math.sin(t*10):1)});
    cracks.forEach(c=>{if(!c.done){const nr=hyp(c.x-P.x,c.z-P.z)<1.05;c.m.scale.setScalar(nr?1.12:1+.04*Math.sin(t*4+c.x))}});
    /* 바가지 · 수위 */
    bucket.gl.material.opacity=bad(2)&&!P.carry?.5+.3*Math.sin(t*4):.15;bucket.lb.visible=state==='play'&&bad(2)&&!P.carry;
    lvRing.visible=state==='play'&&bad(0);if(lvRing.visible){lvRing.position.set(nodes[0].ax,.1,nodes[0].az);lvRing.scale.setScalar(LV(lvl));const S0=setData(0);const inb=S0&&lvl>=S0.band[0]&&lvl<=S0.band[1];lvRing.material.color.setHex(inb?0xffffff:0x8ac8ff)}if(lvBand)lvBand.visible=lvRing.visible;
    /* 중앙 */
    {const ok=allOk()&&state==='play';cGlow.material.opacity=ok?.5+.3*Math.sin(t*4):0;cRing.material.opacity=ok?.6+.3*Math.sin(t*4):0;cLab.visible=state==='play';setLab(cLab,ok?'태극 정혈 · K = 상생 도미노!':'태극 정혈 · 불균형 '+nodes.filter(n=>!n.ok).length+'곳',ok?'#ffe9a0':'#b8a888')}
    /* 구슬 */
    orb.g.visible=state==='chain'||state==='bloom';
    if(state==='chain'&&ch){let x,z;if(ch.k<0){const u=ch.t/.6;x=lerp(0,nodes[0].ax,u);z=lerp(0,nodes[0].az,u)}else{const u=Math.min(1,ch.t/.42);const th=thOf(ch.k%5)+72*D2R*u;const p=ringXZ(th,RN);x=p.x;z=p.z}orb.g.position.set(x,1+Math.sin(t*8)*.08,z);const c=EL[Math.max(0,ch.k)%5].c;orb.gl.material.color.setHex(c);orb.gl2.material.color.setHex(c);orb.core.material.color.setHex(0xffffff);for(let k=0;k<2;k++)puff(x+rnd(-.1,.1),.9,z+rnd(-.1,.1),c,.5,.9,.2,1.2,.8,true)}
    else if(state==='bloom'){orb.g.position.set(0,4+Math.sin(t)*.3,0);orb.gl2.scale.setScalar(8+Math.sin(t*2))}
    /* 상극 별 */
    stars.forEach(s=>{s.m.material.opacity=s.st==='tele'?.35+.35*Math.sin(t*30):round>0?.25:.12;s.m.material.color.setHex(s.st==='idle'?0x8a2a4a:0xff3a8a);s.zap.material.opacity=s.st==='zap'?.7*(1-s.t/.4):0});
    /* HUD */
    hpE.textContent=Math.min(3,round+1)+'순환 / 3';rtE.textContent='실수 '+mist;const S=R_();
    midE.innerHTML=`<span>${state==='bloom'?'오행 대순환 완성':S.name}</span><small>${state==='chain'?'상생 도미노 연쇄 중!':allOk()?'모두 평형 — 중앙 태극 정혈에서 K':'바로잡을 원소: '+todo().join(' · ')}</small>`;
    glU.style.width=gauge+'%';gl_.classList.toggle('hot',gauge>=70);glS.textContent='기혈 과부하 '+Math.round(gauge)+'%';
    grU.style.width=Math.round(hp*100)+'%';grS.textContent='오행 균형 '+Math.round(hp*100)+'%';
    elI.forEach((e,i)=>{const c=(nodes[i].ok?'on':'')+(bad(i)?' tg':'');if(e.className!==c)e.className=c});
    {const h=nodes.filter(n=>n.bad).map(n=>{const i=n.i;let tx;if(n.ok)tx='✔ '+n.e.k+' 평형';else if(i===0)tx=n.e.k+' 마름 · 수위 '+Math.round(lvl*100)+'%';else if(i===1)tx=n.e.k+' 웃자람 · 넝쿨 '+vines.filter(v=>!v.cut).length;else if(i===2)tx=n.e.k+' 과열 · 샘물 '+drops+(P.carry?' (운반 중)':'');else if(i===3)tx=n.e.k+' 갈라짐 · 틈 '+cracks.filter(c=>!c.done).length;else tx=n.e.k+' 녹슮 · 종소리 '+(bell.st==='listen'?bell.k+'/'+bell.n:'맞추기');return `<b class="${n.ok?'ok':''}">${tx}</b>`}).join('');if(stl.innerHTML!==h)stl.innerHTML=h}
    {const h=state==='chain'&&ch&&ch.k>=0?`상생 연쇄 x${Math.min(5,ch.k+1)}<small>水→木→火→土→金</small>`:'';if(comboE.innerHTML!==h)comboE.innerHTML=h}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    if(!inRoom)drawDia();
    const al=[];if(state==='play'){if(gauge>=70)al.push('기혈이 넘쳐요 — 위험을 피해요!');if(stars.some(s=>s.st==='tele'))al.push('상극 별줄기가 번쩍이려 해요!');if(P.carry)al.push('샘물 운반 중 — 열파의 빈틈(초록 표시)으로 피해요!');if(allOk())al.push('모두 평형! 중앙 태극 정혈로 →')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(bell.st==='listen'&&nearAcu(4))pr='들은 리듬대로 K! '+bell.k+'/'+bell.n;else if(bell.st==='play'&&nearAcu(4))pr='♪ 종소리를 들어요…';else if(hold){const S0=setData(0);pr=lvl>=S0.band[0]&&lvl<=S0.band[1]?'지금 떼요!':'수위 '+Math.round(lvl*100)+'% … 금빛 구간에서 K를 떼요'}else if(P.carry&&nearAcu(2)&&bad(2))pr='K : 샘물 붓기';else if(!P.carry&&nearBucket()&&bad(2))pr='K : 샘물 뜨기';else if(nearAcu(0)&&bad(0))pr='K를 꾹 눌러 물 채우기';else if(nearAcu(4)&&bad(4))pr='K : 종소리 듣기';else if(nearVine())pr='K : 넝쿨 새순 자르기';else if(nearCrack())pr='K : 틈 다지기';else if(nearCenter())pr=allOk()?'K : 상생 도미노 연쇄!':'아직 불균형 '+nodes.filter(n=>!n.ok).length+'곳';else if(P.carry)pr='샘물을 火 혈자리로';else if(allOk())pr='중앙 태극 정혈로!'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=inRoom?'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(60,30,10,.35) 100%)':gauge>=60?`radial-gradient(circle,rgba(0,0,0,0) 45%,rgba(160,40,10,${(gauge-60)/70}) 100%)`:P.slow>0?'radial-gradient(circle,rgba(0,0,0,0) 50%,rgba(60,120,220,.35) 100%)':`radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(20,15,10,${.5*(1-hp*.6)}) 100%)`;
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3,3.1-k*.4,RZ+7.4-k*2);cam.lookAt(.2,1.0,RZ-.2)}
    else if(state==='bloom'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*7*k,18+k*2,15-k*2);cam.lookAt(0,1,0)}
    else if(state==='chain'){cam.position.set(sx,22-punch,15.5);cam.lookAt(0,0,-.5)}
    else{const cx=clamp2(P.x*.42,-3.4,3.4),cz=clamp2(P.z*.42,-3.4,3.2);cam.position.set(sx+cx,19.5-punch*1.2+sy,cz+13.4-punch*.8);cam.lookAt(cx,0,cz-.7)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[한의사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__hmDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),nodes,orb,stars,bucket,allOk,
    get vines(){return vines},get cracks(){return cracks},get bell(){return bell},get lvl(){return lvl},get hold(){return hold},get drops(){return drops},get band(){const s=setData(0);return s&&s.band},
    get state(){return state},set state(v){state=v},get round(){return round},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},set inv(v){inv=v},get hp(){return hp},get clock(){return clock},
    get stats(){return{overflows,bellFails,overloads,hits,scoops,pours,lost,cuts,stomps,fills,rings,chains}}};
  rdFont();
  overlay(`<h2 class="howh">🌿 무너진 오행</h2><p>불·흙·나무·물·쇠의 균형이 깨졌다.<br>하나씩 다스리고 가운데에 침을 놓아라!</p><p>W A S D 걷기 · K 치료 (물은 길게, 쇠는 종소리 박자에)<br>열파와 한파, 섬광은 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_hanmed={title:'한의사 게임',run};
})();
