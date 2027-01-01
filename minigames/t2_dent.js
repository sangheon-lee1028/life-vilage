/* ===== 치과의사 게임 — 미세 진동 & 신경 반응 조율: 치열 아치 충치 제거 & 광중합 복원 (직업별 미니게임 · 치과의사) =====
 * 진료실에서 환자의 입속(말굽형 치열 아치 플로어)으로 들어간다. 단계마다 충치 치아를 한 겹씩 깎고 레진 충전 → 광중합으로 복원한다.
 * W A S D : 치열 아치 안 이동 (붉은 치수 통증 파동·신경 스파크 피하기 / 타액 수류에 밀림)
 * K       : ① 충치 치아 옆 = 주황 링이 금빛 원에 겹칠 때 미세 삭제 ② 다 깎은 치아 = 레진 충전 ③ 푸른 링이 겹칠 때 = 광중합 경화
 * 시간 제한 없음, 점프 없음. 실수 = 엇박 삭제·경화 · 통증 한계 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const AX=7.4,BZ=8.6,Z0=2.2,RZ=60,PR=.45,RT=.62,R1=2.0;
const CSS=`#mgDn{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgDn canvas.main{display:block;width:100%;height:100%}
#mgDn .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgDn .hud b{font-size:20px;white-space:nowrap}
#mgDn .hud .mid{text-align:center;font-size:17px}
#mgDn .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgDn .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgDn .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgDn .bar.f i{background:#7ed957}


#mgDn .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgDn .msg.on{opacity:1}
#mgDn .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgDn .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgDn .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgDn .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgDn .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgDn .ov b{font-weight:800;color:#fff3b0}
#mgDn .ov .keys{font-size:15px;color:#ffe9a8}
#mgDn .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgDn .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgDn .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgDn .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgDn .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgDn .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgDn .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgDn .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgDn .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgDn .ic ul.rl li.w{border-left-color:#ff5a48}
#mgDn .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgDn .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgDn .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgDn .ov{padding:20px 16px 44px}#mgDn .ic{gap:10px;padding:26px 22px 22px}#mgDn .ic h2{font-size:34px}#mgDn .ic p.lead{font-size:18px;line-height:1.4}#mgDn .ic ul.rl{gap:6px}#mgDn .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgDn .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgDn .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgDn .ic h2{font-size:36px}#mgDn .ic ul.rl li{font-size:16px}}
#mgDn .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgDn .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgDn .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgDn .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgDn .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgDn .bar{height:5px;margin-top:2px}#mgDn .hud b{font-size:16px}}
@media (pointer:coarse){#mgDn .stick{display:block}#mgDn .btn{display:flex}}







#mgDn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgDn .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDn .radio.on{opacity:1}
#mgDn .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgDn .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgDn .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgDn .radio{top:36px;font-size:11.5px}#mgDn canvas.map{top:34px;width:90px;height:58px}#mgDn .hud b{font-size:16px}}

#mgDn .ov{background:rgba(6,10,6,.94)}
#mgDn .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgDn .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgDn .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgDn .ic ul.rl li b{color:#ffe27a}
#mgDn .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgDn .ic p.lead{font-size:20px}#mgDn .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgDn .ic ul.rl li{font-size:16px}}
#mgDn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgDn .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDn .fade.on{opacity:.85}
#mgDn .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgDn .bigmsg.on{opacity:1;transform:scale(1)}
#mgDn .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgDn .gauge.on{display:block}
#mgDn .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgDn .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgDn .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgDn .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgDn .msg{font-size:28px;color:#fff}
#mgDn .hud b{font-size:22px}
@media (max-width:600px){#mgDn .bigmsg{font-size:44px}}
`;
const CSS2=`#mgDn{background:#2a0f1c}
#mgDn .gbar{position:absolute;width:min(280px,38vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgDn .gbar.l{left:10px;top:142px}#mgDn .gbar.r{right:10px;top:40px;text-align:right}
#mgDn .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgDn .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .25s}
#mgDn .gbar.l u{background:linear-gradient(90deg,#ffb03a,#ff3a4a)}#mgDn .gbar.l.hot div{animation:hot .35s infinite alternate}@keyframes hot{to{box-shadow:0 0 14px #ff3a4a}}
#mgDn .gbar.r u{background:linear-gradient(90deg,#9af0ff,#ffffff);margin-left:auto}
#mgDn .chart{position:absolute;right:10px;top:86px;display:flex;flex-direction:column;gap:4px;align-items:flex-end;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgDn .chart b{padding:2px 9px;border-radius:9px;background:#0009;border:2px solid #fff5;font-weight:800}#mgDn .chart b.cut{border-color:#ffb86a}#mgDn .chart b.fill{border-color:#f0e0b0;color:#fff4d0}#mgDn .chart b.cure{border-color:#7ad8ff;color:#d8f4ff}#mgDn .chart b.done{border-color:#bfffd8;color:#bfffd8;background:#0a3a2a99}#mgDn .chart b.ice{box-shadow:0 0 10px #7ad8ff}
#mgDn .sect{position:absolute;left:10px;bottom:12px;width:200px;height:150px;border:2px solid #8a4a5a;border-radius:10px;background:#1a0a12d8;pointer-events:none}
#mgDn .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#fffaf4;color:#3a2a2a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgDn .bub.on{opacity:1}#mgDn .bub small{display:block;font-size:13px;color:#4a8aa0;margin-bottom:4px}
#mgDn .fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:25}
#mgDn .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgDn .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff9a8a;text-shadow:0 2px 0 #2a0008,0 0 14px #ff3a4a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(30,0,10,.55) 20%,rgba(30,0,10,.55) 80%,transparent);padding:6px 0}#mgDn .alert.on{opacity:1}
#mgDn .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#fffaf4;border:4px solid #7ad8ff;border-radius:16px;color:#2a3a4a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgDn .slate div{padding:18px 10px}#mgDn .slate small{display:block;font-size:15px;color:#4a8aa0;margin-top:6px}
#mgDn .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1a2a3a;border:2px solid #7ad8ff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgDn .rep b{color:#bfeeff}
@media (max-width:640px){#mgDn .sect{width:130px;height:98px;bottom:90px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDnCss')){const s=document.createElement('style');s.id='mgDnCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgDn';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const BG0=new THREE.Color(0x2a0f1c),BG1=new THREE.Color(0xffe8ee);scene.background=BG0.clone();scene.fog=new THREE.Fog(0x2a0f1c,28,62);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xfff4f4,0x5a2030,.8);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xfffaf0,.55);sun.position.set(-4,18,10);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,lerp=(a,b,u)=>a+(b-a)*u;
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
  const sndDrill=d=>{noise(.16,5200-d*900,3,'bandpass',.09);tone(2600-d*500,2200-d*500,.14,'square',.018);tone(1320,1320,.12,'sine',.04,.05)};
  const sndChip=()=>tone(1760,2349,.1,'sine',.05);
  const sndFill=()=>{tone(392,523,.3,'sine',.07);noise(.3,900,1,'lowpass',.04)};
  const sndCure=()=>{tone(2200,1800,.05,'square',.05);tone(2093,2093,.9,'sine',.07,.05);tone(3136,3136,.6,'sine',.03,.08)};
  const sndMis=()=>{tone(311,277,.35,'triangle',.08);tone(330,294,.35,'triangle',.05)};
  const sndHit=()=>{tone(1800,600,.18,'sawtooth',.05);noise(.18,3000,2,'bandpass',.06)};
  const sndTele=()=>tone(520,560,.14,'triangle',.035);
  const sndFrost=()=>{[1568,2093,2637].forEach((f,i)=>tone(f,f*1.02,.5,'sine',.025,i*.05))};
  const sndTick=()=>tone(660,660,.12,'sine',.1);
  const sndWarn=()=>tone(880,660,.12,'triangle',.05);
  const sndClean=()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,f,.9,'sine',.07,i*.09))};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};

  /* ---- 공용 텍스처 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add){if(puffs.length>180)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#2a0a14';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 진료실 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const tileT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8f4f2';g.fillRect(0,0,w,h);g.strokeStyle='#c8dcd8';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke()}});tileT.wrapS=tileT.wrapT=THREE.RepeatWrapping;tileT.repeat.set(4,3);
    BX(12,.1,10,M(0xffffff,{map:tileT}),0,-.05,0,room);
    const wallM=M(0xf4f8fa);BX(12,6,.2,wallM,0,3,-5,room);BX(.2,6,10,wallM,-6,3,0,room);BX(.2,6,10,wallM,6,3,0,room);BX(12,1.2,.22,M(0x9ad8d0),0,.6,-4.88,room);
    const win_=new THREE.Mesh(new THREE.PlaneGeometry(3,2),MB(0xffffff,{map:canvasTex(240,160,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8ac8f0');gr.addColorStop(1,'#e8f6ff');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(w/2-4,0,8,h);g.fillRect(0,h/2-4,w,8);g.fillStyle='#ffffffcc';g.beginPath();g.arc(50,40,16,0,7);g.arc(70,38,20,0,7);g.fill()})}));win_.position.set(-3.2,3.3,-4.88);room.add(win_);
    /* 포스터 */
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.8),MB(0xffffff,{map:canvasTex(140,180,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2a8aa0';g.font='bold 15px sans-serif';g.textAlign='center';g.fillText('하루 3번',w/2,28);g.fillText('3분 양치!',w/2,48);g.fillStyle='#fffaf0';g.strokeStyle='#8ab';g.lineWidth=3;g.beginPath();g.moveTo(40,70);g.lineTo(100,70);g.lineTo(96,120);g.lineTo(84,160);g.lineTo(72,125);g.lineTo(60,160);g.lineTo(46,120);g.closePath();g.fill();g.stroke();g.fillStyle='#2a3a4a';g.beginPath();g.arc(58,95,4,0,7);g.arc(82,95,4,0,7);g.fill();g.beginPath();g.arc(70,104,8,.2,Math.PI-.2);g.stroke()})}));p.position.set(1.2,3.3,-4.88);room.add(p)}
    /* 유닛 체어 */
    const chair=new THREE.Group();chair.position.set(.6,0,.2);room.add(chair);const sky=M(0x5ac8c8),wht=M(0xf4f6f8);
    CY(.55,.7,.4,wht,0,.2,0,chair,16);CY(.2,.2,.5,wht,0,.6,0,chair,10);BX(1.0,.28,1.6,sky,0,.95,.3,chair);
    {const bk=new THREE.Group();bk.position.set(0,1.0,-.45);bk.rotation.x=-.55;chair.add(bk);BX(1.0,1.5,.26,sky,0,.75,0,bk);BX(.6,.3,.3,sky,0,1.62,.05,bk)}
    BX(.9,.2,.7,sky,0,.62,1.35,chair);[-1,1].forEach(s=>BX(.12,.1,.9,wht,s*.58,1.25,.2,chair));
    /* 조명 암 */
    CY(.07,.07,3.6,wht,1.6,1.8,-.9,room,8);BX(.1,.1,1.6,wht,1.6,3.55,-.1,room);{const lp=new THREE.Group();lp.position.set(1.0,3.4,.6);room.add(lp);BX(.9,.2,.5,wht,0,0,0,lp);const lg=glow(0xfff8d8,2.6,.8);lg.position.y=-.2;lp.add(lg);const pl=new THREE.PointLight(0xfff4e0,.7,8);pl.position.set(0,-.4,0);lp.add(pl)}
    /* 기구 트레이 · 타구 */
    CY(.05,.05,1.1,wht,-1.0,.55,.9,room,8);BX(.9,.06,.6,M(0xd8e8f0),-1.0,1.12,.9,room);[[-1.3,.8],[-1.1,.9],[-.9,1.0],[-.7,.85]].forEach(([x,z])=>BX(.04,.03,.4,M(0xb8c8d8),x,1.17,z,room));
    CY(.25,.15,.25,M(0xe8f4ff),1.55,1.05,.9,room,14);CY(.04,.04,.9,wht,1.55,.5,.9,room,6);
    /* 캐비닛 · 화분 */
    BX(3,1.1,.7,M(0xffffff),3.6,.55,-4.4,room);BX(3,.08,.74,M(0x9ad8d0),3.6,1.12,-4.4,room);[3.0,3.9].forEach(x=>CY(.12,.12,.3,M(0xc8e8ff),x,1.3,-4.4,room,10));
    CY(.32,.24,.5,M(0xffffff),-5,.25,-3.6,room,12);for(let k=0;k<5;k++)SPH(rnd(.25,.38),M(pick([0x3a9a5a,0x4aa84a])),-5+rnd(-.2,.2),.7+k*.13,-3.6+rnd(-.2,.2),room)}

  /* 방 꾸미기: 길을 막지 않게 벽에 붙이거나 바닥에 납작하게 */
  {const P=(w,h,map,x,y,z,ry,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);m.rotation.y=ry||0;room.add(m);return m};
    const flat=(w,d,map,x,y,z,o)=>{const m=P(w,d,map,x,y,z,0,o);m.rotation.x=-Math.PI/2;return m};
    const walls=map=>{P(12,6,map,0,3,-4.89);P(9.9,6,map,-5.89,3,.05,Math.PI/2);P(9.9,6,map,5.89,3,.05,-Math.PI/2)};
    const win=(x,y,z,ry,sky)=>P(2.2,1.7,canvasTex(220,170,(g,w,h)=>{g.fillStyle='#f4ecd8';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);
      g.fillStyle=sky[2];for(let i=0;i<7;i++){g.fillRect(12+i*29,h-60-(i*37%50),24,48+(i*37%50))}g.fillStyle='#f4ecd8';g.fillRect(w/2-4,8,8,h-16);g.fillRect(8,h/2-4,w-16,8)}),x,y,z,ry,{emissive:0x333333});
    const clock=(x,y)=>P(.8,.8,canvasTex(96,96,(g)=>{g.fillStyle='#4a3a34';g.beginPath();g.arc(48,48,47,0,7);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.fillStyle='#4a3a34';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(48+Math.sin(a)*33-2,48-Math.cos(a)*33-2,4,4)}g.lineWidth=5;g.strokeStyle='#4a3a34';g.beginPath();g.moveTo(48,48);g.lineTo(48,22);g.moveTo(48,48);g.lineTo(68,56);g.stroke()}),x,y,-4.84,0,{transparent:true});
    walls(canvasTex(512,256,(g,w,h)=>{g.fillStyle='#dcecf0';g.fillRect(0,0,w,h);g.fillStyle='rgba(80,160,180,.13)';for(let i=0;i<30;i++){const x=(i*89)%w,y=(i*47)%160;g.beginPath();g.arc(x,y,3,0,7);g.fill()}
      g.fillStyle='#7fc4c4';g.fillRect(0,h-64,w,64);g.strokeStyle='#e8fbfb';g.lineWidth=2;for(let y=h-64;y<h;y+=21)for(let x=(Math.round(y/21)%2?16:0)-32;x<w;x+=32)g.strokeRect(x,y,32,21);g.fillStyle='#4a9aa0';g.fillRect(0,h-70,w,7)}));
    flat(11.8,9.9,canvasTex(472,396,(g,w,h)=>{g.fillStyle='#738f9c';g.fillRect(0,0,w,h);for(let y=0;y*66<h;y++)for(let x=0;x*66<w;x++){g.fillStyle=(x+y)%2?'#93aeb8':'#a6bcc2';g.fillRect(x*66+2,y*66+2,62,62)}for(let y=0;y*66<=h;y++)for(let x=0;x*66<=w;x++){g.fillStyle='#4f8f9a';g.save();g.translate(x*66,y*66);g.rotate(.785);g.fillRect(-7,-7,14,14);g.restore()}}),0,.012,.05);
    flat(3.0,3.6,canvasTex(150,180,(g,w,h)=>{g.fillStyle='rgba(60,130,140,.5)';g.beginPath();g.ellipse(75,90,74,89,0,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.beginPath();g.ellipse(75,90,64,79,0,0,7);g.stroke()}),.6,.022,.5,{transparent:true});
    /* 상부장 · 치아 모형 */
    for(let k=0;k<3;k++){const x=2.9+k*.95;BX(.9,1.0,.45,M(0x9ad8d0),x,2.75,-4.64,room);BX(.78,.86,.02,M(0xeefaf8),x,2.75,-4.4,room);BX(.06,.26,.04,M(0x4a7a80),x+.28,2.6,-4.37,room)}
    BX(.5,.14,.3,M(0xe87a8a),4.7,1.24,-4.4,room);for(let k=0;k<5;k++)BX(.08,.16,.08,M(0xffffff),4.52+k*.09,1.38,-4.34,room);
    /* 옆벽: 엑스레이 판 · 세면대 · 진료 안내 */
    P(2.6,1.5,canvasTex(260,150,(g,w,h)=>{g.fillStyle='#e8f4f8';g.fillRect(0,0,w,h);g.fillStyle='#14243a';g.fillRect(10,10,w-20,h-20);g.strokeStyle='#9ac8e8';g.fillStyle='rgba(170,215,240,.75)';for(let i=0;i<10;i++){const x=24+i*22,dy=Math.pow(i-4.5,2)*1.4;g.fillRect(x,36+dy,17,30);g.fillRect(x+3,66+dy,4,14);g.fillRect(x+10,66+dy,4,14);g.fillRect(x,102-dy*.6,17,24)}}),5.86,3.1,-1.6,-Math.PI/2,{emissive:0x556677});
    win(5.86,3.2,1.6,-Math.PI/2,['#8accf0','#eaf8ff','#8ab8a8']);
    BX(.6,.14,1.2,M(0xffffff),-5.55,1.05,-1.2,room);BX(.35,.95,.6,M(0xdce8ec),-5.66,.5,-1.2,room);BX(.12,.34,.08,M(0x8a9aa8),-5.72,1.3,-1.2,room);BX(.26,.07,.08,M(0x8a9aa8),-5.6,1.45,-1.2,room);
    P(1.2,1.5,canvasTex(120,150,(g,w,h)=>{g.fillStyle='#9ad8e8';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(6,6,w-12,h-12);g.fillStyle='#2a8aa0';g.font='bold 17px sans-serif';g.textAlign='center';g.fillText('손 씻기',60,30);g.beginPath();g.moveTo(60,48);g.quadraticCurveTo(96,100,60,114);g.quadraticCurveTo(24,100,60,48);g.fill();g.fillStyle='#2a4a5a';g.font='14px sans-serif';g.fillText('30초 이상',60,136)}),-5.86,2.7,-1.2,Math.PI/2);
    win(-5.86,3.2,1.4,Math.PI/2,['#8accf0','#eaf8ff','#8ab8a8']);
    clock(-1.0,4.2)}
  /* ================= 구강 무대 ================= */
  const mouth=new THREE.Group();scene.add(mouth);
  const archPt=(th,k)=>({x:AX*(k||1)*Math.sin(th),z:Z0-BZ*(k||1)*Math.cos(th)});
  /* 구강저 (혀 아래 점막) */
  const veinT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const c=rnd(-30,0)|0;g.fillStyle=`rgba(${240+c},${200+c},${210+c},.5)`;g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(1,3),0,7);g.fill()}g.strokeStyle='rgba(150,40,70,.45)';g.lineWidth=2;for(let k=0;k<14;k++){g.beginPath();let x=rnd(0,w),y=rnd(0,h);g.moveTo(x,y);for(let s=0;s<8;s++){x+=rnd(-18,18);y+=rnd(-18,18);g.lineTo(x,y)}g.stroke()}});veinT.wrapS=veinT.wrapT=THREE.RepeatWrapping;veinT.repeat.set(5,5);
  {const f=new THREE.Mesh(new THREE.CircleGeometry(30,64),new THREE.MeshPhongMaterial({color:0xc05068,map:veinT,specular:0x6a3a40,shininess:45}));f.rotation.x=-Math.PI/2;f.position.y=-.42;mouth.add(f)}
  /* 혀 : 가장자리가 둥글게 말려 내려가는 젖은 혀 */
  const TRX=AX-.55,TRZ=BZ+.6,TZ=Z0+1.4;
  const tongueH=(x,z)=>{const q=hyp(x/TRX,(z-TZ)/TRZ);let y=q<.8?0:q>1?-.42:-.42*Math.pow((q-.8)/.2,1.8);return y-.06*Math.exp(-x*x/.35)*(q<.85?1:0)};
  const tongueT=canvasTex(512,512,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,20,w/2,h/2,w/2);gr.addColorStop(0,'#ffe8ea');gr.addColorStop(.72,'#fbd2d8');gr.addColorStop(1,'#d88898');g.fillStyle=gr;g.fillRect(0,0,w,h);
    for(let i=0;i<5200;i++){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*w/2;const x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r;const big=Math.random()<.025;g.fillStyle=big?'rgba(220,110,130,.32)':Math.random()<.5?'rgba(255,240,242,.45)':'rgba(220,140,155,.28)';g.beginPath();g.arc(x,y,big?rnd(2.5,4):rnd(.8,1.8),0,7);g.fill()}
    g.strokeStyle='rgba(190,90,110,.55)';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(w/2,30);g.quadraticCurveTo(w/2+6,h/2,w/2-2,h*.88);g.stroke();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.beginPath();g.moveTo(w/2+9,40);g.quadraticCurveTo(w/2+14,h/2,w/2+8,h*.86);g.stroke()});
  const tongueM=new THREE.MeshPhongMaterial({color:0xe8949e,map:tongueT,specular:0x3a2626,shininess:35});
  {const g=new THREE.RingGeometry(.001,1,120,30);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*TRX,z=p.getZ(i)*TRZ;p.setXYZ(i,x,tongueH(x,z+TZ),z)}g.computeVertexNormals();const f=new THREE.Mesh(g,tongueM);f.position.set(0,.02,TZ);mouth.add(f)}
  /* 잇몸 · 입술 · 볼 안쪽 벽 */
  const gumM=new THREE.MeshPhongMaterial({color:0xf2909e,specular:0x7a5050,shininess:55});{const pts=[];for(let th=-1.86;th<=1.861;th+=.06){const p=archPt(th);pts.push(new THREE.Vector3(p.x,.2,p.z))}const cv=new THREE.CatmullRomCurve3(pts);const tb=new THREE.Mesh(new THREE.TubeGeometry(cv,140,1.05,14,false),gumM);tb.scale.y=.55;mouth.add(tb);
    const pts2=[];for(let th=-1.95;th<=1.951;th+=.06){const p=archPt(th,1.24);pts2.push(new THREE.Vector3(p.x,.35,p.z))}const lip=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2),140,1.1,14,false),new THREE.MeshPhongMaterial({color:0xd86478,specular:0x7a4a4a,shininess:40}));lip.scale.y=.6;mouth.add(lip)}
  {const N=110,MM=10,pos=[],col=[],idx=[];const c0=new THREE.Color(0xe07888),c1=new THREE.Color(0xa83a52),c2=new THREE.Color(0x3a0c18),cc=new THREE.Color();
    for(let i=0;i<=N;i++){const th=-2.15+i/N*4.3;for(let j=0;j<=MM;j++){const v=j/MM,k=1.3+v*.7+Math.pow(v,3)*.2,y=.2+Math.pow(v,1.5)*6.2+Math.sin(th*9)*.12*v;const p=archPt(th,k);pos.push(p.x,y,p.z);cc.copy(c0).lerp(c1,Math.min(1,v*1.6));if(v>.6)cc.lerp(c2,(v-.6)/.4);col.push(cc.r,cc.g,cc.b)}}
    for(let i=0;i<N;i++)for(let j=0;j<MM;j++){const a=i*(MM+1)+j,b=a+MM+1;idx.push(a,b,a+1,b,b+1,a+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();mouth.add(new THREE.Mesh(g,new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,specular:0x1a1010,shininess:20,map:veinT})))}
  /* 젖은 광택 */
  const sheens=[];for(let i=0;i<9;i++){const s=glow(0xffffff,rnd(.8,1.6),0);const a=rnd(0,TAU),r=Math.sqrt(Math.random())*.7;s.position.set(Math.cos(a)*r*TRX,.12,TZ+Math.sin(a)*r*TRZ);mouth.add(s);sheens.push({s,ph:rnd(0,6)})}
  /* 무영등 */
  const spot=new THREE.SpotLight(0xfff8ee,.6,70,.62,.6,1);spot.position.set(0,22,9);spot.target.position.set(0,0,-.5);mouth.add(spot);mouth.add(spot.target);
  const lampG=glow(0xfff6e0,10,.06);lampG.position.set(0,14,-4);mouth.add(lampG);
  /* 반짝 효과(최종) */
  const twinkles=[];for(let i=0;i<20;i++){const s=glow(0xffffff,.9,0);mouth.add(s);twinkles.push({s,ph:rnd(0,6),i})}

  /* ---- 치아 ---- */
  const TH=[.08,.235,.39,.56,.75,.97,1.22,1.48];
  const KIND=['inc','inc','can','pm','pm','mol','mol','mol'];
  const NAMES=['중절치','측절치','송곳니','제1소구치','제2소구치','제1대구치','제2대구치','제3대구치'];
  const DIM={inc:[1.12,.78,1.75],can:[1.05,.95,1.9],pm:[1.22,1.12,1.5],mol:[1.62,1.45,1.35]};
  const toothTex=canvasTex(32,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffffff');gr.addColorStop(.7,'#f6efe0');gr.addColorStop(1,'#e8d8b8');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(4,6,4,h*.5)});
  const crackTex=canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);const gr=g.createRadialGradient(64,64,4,64,64,60);gr.addColorStop(0,'rgba(60,34,20,.95)');gr.addColorStop(.55,'rgba(110,70,40,.75)');gr.addColorStop(1,'rgba(140,100,60,0)');g.fillStyle=gr;g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle='#1a0a04';g.lineWidth=4;for(let k=0;k<5;k++){g.beginPath();let x=64,y=64;g.moveTo(x,y);const a0=k*1.3+rnd(-.3,.3);for(let s=0;s<5;s++){x+=Math.cos(a0+rnd(-.6,.6))*11;y+=Math.sin(a0+rnd(-.6,.6))*11;g.lineTo(x,y)}g.stroke()}});
  const grooveTex=canvasTex(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(150,120,80,.55)';g.lineWidth=3;g.beginPath();g.moveTo(8,32);g.quadraticCurveTo(32,26,56,32);g.moveTo(32,8);g.quadraticCurveTo(38,32,32,56);g.stroke()});
  const GEO={};
  function toothGeo(kd,w,h,d){const k=kd;if(GEO[k])return GEO[k];const bv=.13,W=w-2*bv,H=h-bv,s=new THREE.Shape();
    if(kd==='inc'){s.moveTo(-.3*W,0);s.quadraticCurveTo(-.52*W,.35*H,-.5*W,.8*H);s.quadraticCurveTo(-.5*W,H,-.36*W,H);s.lineTo(.36*W,H);s.quadraticCurveTo(.5*W,H,.5*W,.8*H);s.quadraticCurveTo(.52*W,.35*H,.3*W,0);s.lineTo(-.3*W,0)}
    else if(kd==='can'){s.moveTo(-.3*W,0);s.quadraticCurveTo(-.54*W,.35*H,-.48*W,.72*H);s.quadraticCurveTo(-.3*W,.95*H,0,1.12*H);s.quadraticCurveTo(.3*W,.95*H,.48*W,.72*H);s.quadraticCurveTo(.54*W,.35*H,.3*W,0);s.lineTo(-.3*W,0)}
    else{const n=kd==='mol'?.38:.33;s.moveTo(-n*W,0);s.quadraticCurveTo(-.56*W,.3*H,-.5*W,.7*H);s.quadraticCurveTo(-.5*W,.94*H,-.34*W,.94*H);s.lineTo(.34*W,.94*H);s.quadraticCurveTo(.5*W,.94*H,.5*W,.7*H);s.quadraticCurveTo(.56*W,.3*H,n*W,0);s.lineTo(-n*W,0)}
    const D=Math.max(.05,d-2*bv);const g=new THREE.ExtrudeGeometry(s,{depth:D,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3,curveSegments:10});g.translate(0,0,-D/2);g.computeVertexNormals();GEO[k]=g;return g}
  const teeth=[];
  [-1,1].forEach(s=>TH.forEach((th0,i)=>{const th=s*th0,p=archPt(th),kd=KIND[i],[w,d,h]=DIM[kd];
    let nx=Math.sin(th)/AX,nz=-Math.cos(th)/BZ;const nl=hyp(nx,nz);nx/=nl;nz/=nl;
    const g=new THREE.Group();g.position.set(p.x,0,p.z);g.rotation.y=Math.atan2(-nx,-nz);mouth.add(g);
    const mat=new THREE.MeshPhongMaterial({color:0xf8f2e4,emissive:0x000000,specular:0x6a6a60,shininess:70});
    const cr=new THREE.Mesh(toothGeo(kd,w,h,d),mat);cr.position.y=.1;g.add(cr);{const gc=new THREE.Mesh(toothGeo(kd,w,h,d),gumM);gc.scale.set(1.13,.78/h,1.17);gc.position.y=.06;g.add(gc)}const topY=.1+h;
    let pitY=topY+.012;
    if(kd==='mol'||kd==='pm'){const cs=kd==='mol'?[[-1,-1],[1,-1],[-1,1],[1,1]]:[[0,-1],[0,1]];const r=kd==='mol'?w*.2:w*.24;cs.forEach(([a,b])=>{const c=SPH(r,mat,a*w*.23,topY-.08,b*d*.23,g);c.scale.y*=.5});
      const gr=new THREE.Mesh(new THREE.PlaneGeometry(w*.75,d*.75),new THREE.MeshBasicMaterial({map:grooveTex,transparent:true,depthWrite:false}));gr.rotation.x=-Math.PI/2;gr.position.y=topY+.01;g.add(gr);pitY=topY+.03}
    const crack=new THREE.Mesh(new THREE.PlaneGeometry(w*.8,d*.8),new THREE.MeshBasicMaterial({map:crackTex,transparent:true,depthWrite:false}));crack.rotation.x=-Math.PI/2;crack.position.y=pitY+.005;crack.visible=false;g.add(crack);
    const pit=new THREE.Mesh(new THREE.CircleGeometry(kd==='mol'?.46:.4,28),new THREE.MeshBasicMaterial({color:0x3a2214}));pit.rotation.x=-Math.PI/2;pit.position.y=pitY;pit.visible=false;g.add(pit);
    const resin=SPH(.4,new THREE.MeshLambertMaterial({color:0xf4e8c8,emissive:0x2a2010}),0,pitY,0,g);resin.scale.set(.001,.001,.001);resin.visible=false;
    const pulp=glow(0xff3a4a,1.6,0);pulp.position.y=pitY-.25;g.add(pulp);
    const ice=glow(0x8ad8ff,2.8,0);ice.position.y=topY*.6;g.add(ice);
    const shine=glow(0xffffff,1.2,0);shine.position.set(w*.25,topY+.1,d*.3);g.add(shine);
    const lb=lab('','#fff',1.0);lb.position.y=topY+1.45;lb.visible=false;g.add(lb);
    const name=(s<0?'왼쪽 ':'오른쪽 ')+NAMES[i];
    teeth.push({g,mat,kd,w,d,h,topY,pitY,x:p.x,z:p.z,nx,nz,crack,pit,resin,pulp,ice,shine,lb,name,side:s,i,target:false,ph:'none',depth:0,layers:2,frost:0,pst:'idle',pt:3,ps:0,pr:.8,hitE:0,ft:0,dT:0,tint:0})}));
  const T_=(s,i)=>teeth[(s<0?0:8)+i];

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'치과의사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  const patient=(()=>{const p=mk({male:Math.random()<.5,age:24});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(.6,.98,.05);room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 타격 링 · 광중합 빔 ---- */
  const ringM=new THREE.Mesh(new THREE.RingGeometry(.9,1,56),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));ringM.rotation.x=-Math.PI/2;ringM.renderOrder=6;ringM.visible=false;mouth.add(ringM);
  const bandM=new THREE.Mesh(new THREE.RingGeometry(RT-.1,RT+.1,56),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));bandM.rotation.x=-Math.PI/2;bandM.renderOrder=5;bandM.visible=false;mouth.add(bandM);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.42,.05,1,14,1,true),MA(0x5ab8ff,.6));beam.visible=false;mouth.add(beam);
  const beamG=glow(0x5ab8ff,1.6,.0);mouth.add(beamG);
  const spikeGeo=(()=>{const n=36,s=new THREE.Shape();for(let i=0;i<=n*2;i++){const a=i/(n*2)*TAU,r=i%2?1.12:.96;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}const h=new THREE.Path();h.absarc(0,0,.88,0,TAU,true);s.holes.push(h);return new THREE.ShapeGeometry(s)})();
  const smoothG=new THREE.RingGeometry(.9,1,64);

  /* ---- 스테이지 ---- */
  const STAGES=[
    {name:'1단계 · 앞니·작은어금니 기초 치료',tg:[[1,1],[-1,3]],layers:2,v:1.05,per:5.8,rmax:2.9,sparks:0,streams:[[[-5.6,4.2],[5.6,4.2]]],frost:8.5,tip:'주황 링이 금빛 원에 겹칠 때 K로 삭제 → K 레진 충전 → 푸른 링에 K 광중합'},
    {name:'2단계 · 어금니 깊은 홈 & 이중 신경 파동',tg:[[1,5],[-1,6]],layers:3,v:1.22,per:4.8,rmax:3.2,sparks:1,streams:[[[-5.6,4.2],[5.6,4.2]],[[0,-3.4],[0,2.4]]],frost:8,tip:'두 통증 파동의 간격을 읽어요 · 마지막 신경 근접 층은 더 정밀하게'},
    {name:'3단계 · 전악 구강 케어 마스터',tg:[[-1,0],[1,3],[-1,5],[1,7]],layers:3,v:1.3,per:5.0,rmax:3.2,sparks:2,streams:[[[-5.6,4.6],[5.6,4.6]],[[4.2,-1.8],[1.4,-4.6]],[[-1.2,2.6],[-1.2,-2.2]]],frost:7.5,tip:'남은 충치를 모두 복원해 환한 미소를 완성해요'}];
  const TOTAL=STAGES.reduce((a,S)=>a+S.tg.length*(S.layers+2),0);
  let targets=[];
  /* 타액 수류 */
  const flowT=canvasTex(128,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(225,248,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();for(let x=0;x<=w;x+=4){const y=12+k*20+Math.sin(x/w*TAU*2+k)*5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.fillStyle='rgba(255,255,255,.9)';g.fillStyle='rgba(255,255,255,.55)';[[30,32],[94,30]].forEach(([x,y])=>{g.beginPath();g.moveTo(x+10,y);g.lineTo(x,y-7);g.lineTo(x,y+7);g.fill()})});flowT.wrapS=THREE.RepeatWrapping;
  const streams=[];
  function buildStreams(S){streams.splice(0).forEach(o=>{mouth.remove(o.m);o.bb.forEach(q=>mouth.remove(q.b))});S.streams.forEach(([[x0,z0],[x1,z1]])=>{const L=hyp(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L;const tx=flowT.clone();tx.needsUpdate=true;tx.wrapS=THREE.RepeatWrapping;tx.repeat.set(L/2.2,1);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(L,1.5),new THREE.MeshBasicMaterial({map:tx,color:0xc8f0ff,transparent:true,opacity:.95,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(dz,dx);m.position.set((x0+x1)/2,.1,(z0+z1)/2);mouth.add(m);const bb=[];for(let k=0;k<9;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshPhongMaterial({color:0xffffff,transparent:true,opacity:.55,specular:0xffffff,shininess:100}));b.scale.setScalar(rnd(.06,.16));mouth.add(b);bb.push({b,u:rnd(0,L),v:rnd(-.5,.5),sp:rnd(.8,1.3)})}streams.push({m,tx,x0,z0,dx,dz,L,bb})})}
  /* 신경 자극 스파크 */
  const sparks=[];
  function buildSparks(n){sparks.splice(0).forEach(v=>mouth.remove(v.g));for(let i=0;i<n;i++){const g=new THREE.Group();mouth.add(g);const c=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,0),MB(0xfff6a0));c.position.y=.9;g.add(c);const gl=glow(0xffe04a,2.2,.85);gl.position.y=.9;g.add(gl);
      const zs=[];for(let k=0;k<4;k++){const z=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.7),MB(0xfff6c0));z.position.y=.9;g.add(z);zs.push(z)}sparks.push({g,c,zs,a:i*Math.PI+.5,w:(i%2?-1:1)*rnd(.32,.4),ph:rnd(0,6),x:0,z:0})}}
  /* 통증 · 냉기 링 */
  const bursts=[];
  function burst(x,z,col,r0,r1,dur,dmg,txt,spiky){const m=new THREE.Mesh(spiky?spikeGeo:smoothG,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.15,z);m.scale.setScalar(r0);mouth.add(m);bursts.push({m,x,z,r0,r1,r:r0,t:0,dur,dmg,txt,hit:false})}
  const frostWave={m:null,r:0,on:false,T:3};
  {const m=new THREE.Mesh(new THREE.RingGeometry(.94,1,72),new THREE.MeshBasicMaterial({color:0x9ae0ff,transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(0,.14,Z0-1);m.visible=false;mouth.add(m);frostWave.m=m;
    const m2=new THREE.Mesh(new THREE.RingGeometry(.7,1,72),new THREE.MeshBasicMaterial({color:0xc8f0ff,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));m2.position.z=.001;m.add(m2)}
  /* 통증 파동 메시 (치아별) */
  const pulseMs=[];

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#f0fbff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl_=document.createElement('div');gl_.className='gbar l';gl_.innerHTML='<span>환자 통증</span><div><u></u></div>';wrap.appendChild(gl_);const glU=gl_.querySelector('u'),glS=gl_.querySelector('span');
  const gr_=document.createElement('div');gr_.className='gbar r';gr_.innerHTML='<span>구강 건강</span><div><u></u></div>';wrap.appendChild(gr_);const grU=gr_.querySelector('u'),grS=gr_.querySelector('span');
  const chartE=document.createElement('div');chartE.className='chart';wrap.appendChild(chartE);
  const sect=document.createElement('canvas');sect.className='sect';sect.width=200;sect.height=150;wrap.appendChild(sect);const sg=sect.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,gl_,gr_,chartE,sect];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:7,hd:Math.PI,vx:0,vz:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,
    stage=0,gauge=0,calmT=0,lastCut=-9,prog=0,hp=0,ring={t:null,r:R1,gap:.3},
    perfects=0,goods=0,mistimes=0,overloads=0,hits=0,cuts=0,fills=0,cures=0,icecuts=0,spams=0;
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
  const S_=()=>STAGES[stage];
  const left=()=>targets.filter(t=>t.ph!=='done');
  const active=()=>{let b=null,bd=2.45;targets.forEach(t=>{if(t.ph==='done')return;const d=hyp(t.x-P.x,t.z-P.z);if(d<bd){bd=d;b=t}});return b};
  const nearestT=()=>{let b=null,bd=1e9;left().forEach(t=>{const d=hyp(t.x-P.x,t.z-P.z);if(d<bd){bd=d;b=t}});return b};
  const finalLayer=t=>t.ph==='cut'&&t.depth===t.layers-1;
  function resetTooth(t){t.target=false;t.ph='none';t.depth=0;t.frost=0;t.pst='idle';t.crack.visible=false;t.pit.visible=false;t.resin.visible=false;t.resin.scale.setScalar(.001);t.pulp.material.opacity=0;t.ice.material.opacity=0;t.lb.visible=false;t.shine.material.opacity=0;t.mat.color.setHex(0xf8f2e4);t.mat.emissive.setHex(0)}
  function setupStage(i){stage=i;const S=STAGES[i];bursts.splice(0).forEach(b=>mouth.remove(b.m));pulseMs.splice(0).forEach(m=>mouth.remove(m));
    targets=S.tg.map(([s,k],j)=>{const t=T_(s,k);t.target=true;t.ph='cut';t.depth=0;t.layers=S.layers;t.frost=0;t.pst='idle';t.pt=2.6+j*S.per/S.tg.length;t.crack.visible=true;t.crack.material.opacity=1;t.pit.visible=false;t.resin.visible=false;t.lb.visible=true;t.doneT=0;
      const m=new THREE.Mesh(spikeGeo,new THREE.MeshBasicMaterial({color:0xff3a4a,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(t.x,.16,t.z);m.visible=false;mouth.add(m);pulseMs.push(m);t.pm=m;return t});
    buildStreams(S);buildSparks(S.sparks);frostWave.on=false;frostWave.T=3;frostWave.m.visible=false;ring={t:null,r:R1,gap:.3};
    P.x=0;P.z=7;P.vx=P.vz=0;P.hd=Math.PI;if(i>0)announce()}
  function announce(){const S=S_();shout(S.name,2.2);say(S.tip,4.5)}
  function hurt(txt,amt,sx,sz){if(inv>0||state!=='play')return;inv=1.0;hits++;gauge=Math.min(100,gauge+amt);calmT=1.6;fadeDmg=.45;shake=.22;sndHit();say(txt,1.8);P.stun=.3;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.7;P.z+=Math.sin(a)*.7;P.vx=P.vz=0;floatT('찌릿!','#ffd0a0',P.x,2.5,P.z,1.4);spk(P.x,1.2,P.z,10,[0xfff6a0,0xff8a4a],2.5)}
  function judgeRing(t){if(ring.t!==t||ring.gap>0)return{q:-2};const d=Math.abs(ring.r-RT);const fin=finalLayer(t);const pf=fin?.1:.13,gd=fin?.21:.27;if(d<pf)return{q:0};if(d<gd)return{q:1};if(d<.65)return{q:-1,why:ring.r>RT?'조금 일러요 — 링이 금빛 원에 겹칠 때':'지나갔어요 — 다음 링에서 다시'};return{q:-2}}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.2;
    const t=active();
    if(!t){sndTick();const n=nearestT();say(n?'치료할 치아 옆으로 가요 — '+n.name:'',1.6);return}
    if(t.ph==='cut'){
      if(clock-lastCut<.5){lastCut=clock;spams++;hurt('신경 근접 경고! 연타하면 찌릿해요',12,t.x,t.z);return}
      lastCut=clock;const j=judgeRing(t);
      if(j.q>=0){const fin=finalLayer(t);t.depth++;cuts++;if(t.frost>0)icecuts++;if(j.q===0){perfects++;floatT(fin?'신경 보존 · PERFECT':'치익- PERFECT','#ffe9a0',t.x,t.topY+1.6,t.z,2)}else{goods++;floatT('GOOD','#fff4d0',t.x,t.topY+1.5,t.z,1.4)}
        sndDrill(t.depth-1);sndChip();gestT=.5;okT=.25;punch=.15;spk(t.x,t.topY+.2,t.z,12,t.depth===1?[0xffffff,0xf4eee0,0x5a3a20]:t.depth===2?[0xf0d890,0xe8c870,0x5a3a20]:[0xf0d890,0xff8a8a],2.2,8);
        ring.r=R1;ring.gap=.4;prog++;
        if(t.depth>=t.layers){t.ph='fill';say(t.name+' 충치 제거 완료! K로 레진 충전',2.4);sndClean()}else say(t.depth===t.layers-1?'신경 근접 층 — 링이 정확히 겹칠 때만 K!':'법랑질 제거 — 이제 상아질 층',2);return}
      if(j.q===-1){mist++;mistimes++;sndMis();shake=.15;say(j.why+' (실수 +1)',2.2);floatT('헛삭제','#ff9a8a',t.x,t.topY+1.4,t.z,1.4);return}
      sndTick();say('링이 금빛 원으로 줄어들 때까지 기다려요',1.4);return}
    if(t.ph==='fill'){t.ph='filling';t.ft=0;fills++;prog++;sndFill();gestT=.6;t.resin.visible=true;floatT('레진 충전','#fff4d0',t.x,t.topY+1.5,t.z,1.6);for(let k=0;k<10;k++)puff(t.x+rnd(-.4,.4),t.topY+.3,t.z+rnd(-.4,.4),0xfff0d0,.35,.8,.6,1,.8,false);return}
    if(t.ph==='filling'){sndTick();return}
    if(t.ph==='cure'){const j=judgeRing(t);
      if(j.q>=0){t.ph='done';t.doneT=0;cures++;prog++;if(j.q===0){perfects++;floatT('딱- 쨍! PERFECT','#bfeeff',t.x,t.topY+1.6,t.z,2.1)}else{goods++;floatT('경화 GOOD','#d8f4ff',t.x,t.topY+1.5,t.z,1.5)}
        sndCure();flashA=.25;okT=.45;gestT=.5;t.pst='idle';if(t.pm)t.pm.visible=false;for(let k=0;k<16;k++){const a=k/16*TAU;puff(t.x+Math.cos(a)*.9,t.topY+.2,t.z+Math.sin(a)*.9,0xbfeeff,.4,1,.8,1,.8,true)}
        const L=left().length;say(L?'복원 완료! 남은 충치 '+L+'개':'모든 치아 복원!',2.2);if(!L)stageClear();return}
      if(j.q===-1){mist++;mistimes++;sndMis();shake=.15;say('경화 타이밍이 어긋났어요 — 푸른 링이 원에 겹칠 때 (실수 +1)',2.2);floatT('경화 빗나감','#ff9a8a',t.x,t.topY+1.4,t.z,1.4);return}
      sndTick();say('푸른 광중합 링이 내려앉을 때까지 기다려요',1.4)}}
  function kup(){}
  function stageClear(){state='clean';seqT=0;sndClean();shout(stage<2?'치료 완료 · 다음 구역으로':'구강 건강 100%',2.4);targets.forEach(t=>{if(t.pm)t.pm.visible=false});bursts.splice(0).forEach(b=>mouth.remove(b.m))}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,goods,mistimes,overloads,hits,cuts,fills,cures,icecuts,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>환한 미소 완성 · 최우수 치과의사<small>충치 '+cures+'개를 통증 없이 깨끗하게 복원했습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>환한 미소가 돌아왔어요</h2><p>${f<=1?'단 한 번의 헛손질 없이 신경까지 지켜낸 섬세한 손끝. 최고의 치과의사!':'긴장되는 순간에도 침착하게 끝까지 복원해냈다. 믿음직한 치과의사!'}</p><div class="rep"><b>진료 기록</b><br>PERFECT ${perfects} · GOOD ${goods} · 헛삭제·경화 빗나감 ${mistimes}<br>미세 삭제 ${cuts}층 (냉각 중 삭제 ${icecuts}층)<br>레진 충전 ${fills}개 · 광중합 복원 ${cures}개<br>통증 한계 ${overloads}회 · 찌릿 ${hits}회 (연타 ${spams}회)<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#bfeeff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;gauge=0;hp=0;prog=0;lastCut=-9;perfects=goods=mistimes=overloads=hits=cuts=fills=cures=icecuts=spams=0;pcd=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));
    teeth.forEach(resetTooth);wrap.querySelectorAll('.slate').forEach(o=>o.remove());setupStage(0);state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('환자','어금니가 찌릿하고… 찬물만 마셔도 시려요.');else if(seqT>=3.2&&seqT<6)speak('나 (치과의사)','아프지 않게 꼼꼼히 치료해 드릴게요. 아- 해 보세요!');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;announce()}}
    else if(state==='clean'){seqT+=dt;if(seqT>2.8){if(stage<2){setupStage(stage+1);state='play'}else{state='smile';seqT=0;shout('환한 미소 완성!',3)}}}
    else if(state==='smile'){seqT+=dt;if(seqT>3.6)fadeE.style.opacity=Math.min(1,(seqT-3.6)/.8);if(seqT>4.5){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('환자','와… 하나도 안 아팠어요! 이제 마음껏 웃을 수 있겠어요.');if(seqT>3.4)win()}
    const hpT=state==='smile'||state==='outro'||state==='win'?1:prog/TOTAL;hp+=(hpT-hp)*Math.min(1,dt*2);
    if(state==='play'){clock+=dt;const S=S_();
      /* 냉기 파동 */
      if(!frostWave.on){frostWave.T-=dt;if(frostWave.T<=0){frostWave.on=true;frostWave.r=.3;frostWave.m.visible=true;sndFrost()}}
      else{frostWave.r+=2.8*dt;frostWave.m.scale.setScalar(frostWave.r);frostWave.m.material.opacity=.75*Math.min(1,(13-frostWave.r)/3);
        targets.forEach(t=>{if(t.ph==='done'||t.frost>0)return;const d=hyp(t.x,t.z-(Z0-1));if(Math.abs(d-frostWave.r)<.5){t.frost=4.2;t.pst='idle';t.pt=Math.max(t.pt,1.2);floatT('❄ 냉각','#bfeeff',t.x,t.topY+1.3,t.z,1.5);for(let k=0;k<10;k++)puff(t.x+rnd(-.7,.7),t.topY*.6,t.z+rnd(-.7,.7),0xbfeeff,.45,1.1,.5,1,.7,true)}});
        if(frostWave.r>13){frostWave.on=false;frostWave.T=S.frost;frostWave.m.visible=false}}
      /* 치아별 : 냉각 · 통증 파동 */
      targets.forEach(t=>{if(t.ph==='done'){t.doneT+=dt;return}
        if(t.frost>0){const f0=t.frost;t.frost-=dt;if(f0>1.0&&t.frost<=1.0)sndWarn();if(t.frost<=0){t.frost=0;burst(t.x,t.z,0x7ad8ff,.6,2.7,.55,10,'시림 과민 링! 냉각이 끝날 땐 물러나요',false);sndFrost()}}
        if(t.frost>0){if(t.pm)t.pm.visible=false;return}
        const rmax=S.rmax+t.depth*.3;
        if(t.pst==='idle'){t.pt-=dt;if(t.pt<=0){t.pst='tele';t.ps=0;sndTele()}}
        else if(t.pst==='tele'){t.ps+=dt;if(t.ps>=.8){t.pst='out';t.ps=0;t.pr=.8;t.hitE=0}}
        else{const pr0=t.pr;t.ps+=dt;if(t.pst==='out'){t.pr=lerp(.8,rmax,Math.min(1,t.ps/.9));if(t.ps>=.9){t.pst='hold';t.ps=0}}else if(t.pst==='hold'){if(t.ps>=.25){t.pst='in';t.ps=0;t.hitE=0}}else{t.pr=lerp(rmax,.8,Math.min(1,t.ps/.7));if(t.ps>=.7){t.pst='idle';t.pt=S.per-1.85;t.pm.visible=false}}
          if(t.pst!=='idle'){t.pm.visible=true;t.pm.scale.setScalar(t.pr);const dP=hyp(P.x-t.x,P.z-t.z);if(!t.hitE&&t.pr>.9&&((pr0-dP)*(t.pr-dP)<=0||Math.abs(t.pr-dP)<.3)){t.hitE=1;hurt('치수 통증 파동! 파동이 수축한 뒤 다가가요',14+t.depth*2,t.x,t.z)}}}});
      /* 충전 애니메이션 */
      targets.forEach(t=>{if(t.ph==='filling'){t.ft+=dt;const u=Math.min(1,t.ft/.6);{const k=.4*u*(t.kd==='mol'?1.1:1);t.resin.scale.set(k,.4*u*.4,k)};if(u>=1){t.ph='cure';ring.r=R1;ring.gap=.3;say('푸른 광중합 링이 원에 겹칠 때 K — 경화!',2.2)}}});
      /* 타격 링 */
      const at=active();
      if(at&&(at.ph==='cut'||at.ph==='cure')){if(ring.t!==at){ring.t=at;ring.r=R1;ring.gap=.35}if(ring.gap>0)ring.gap-=dt;else{const v=at.ph==='cure'?.95:S.v*(finalLayer(at)?.9:1)*(at.frost>0?.55:1);ring.r-=v*dt;if(ring.r<.12){ring.r=R1;ring.gap=.28}}}else ring.t=null;
      /* 스파크 */
      sparks.forEach((v,i)=>{v.a+=v.w*dt;const rr=4.4+1.1*Math.sin(clock*.5+v.ph);const x=Math.cos(v.a)*rr,z=Z0-.6+Math.sin(v.a)*rr*1.1;v.x=x;v.z=z;v.g.position.set(x,Math.sin(clock*3+v.ph)*.15,z);v.c.rotation.y+=dt*6;v.c.rotation.x+=dt*4;v.zs.forEach((zz,k)=>{zz.rotation.set(rnd(0,3),rnd(0,3),0);zz.visible=Math.random()<.7});
        if(hyp(P.x-x,P.z-z)<.9)hurt('신경 자극 스파크에 닿았어요',16,x,z)});
      /* 통증·냉기 버스트 */
      for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];const r0=b.r;b.t+=dt;const u=Math.min(1,b.t/b.dur);b.r=lerp(b.r0,b.r1,1-Math.pow(1-u,2));b.m.scale.setScalar(b.r);b.m.material.opacity=.9*(1-u*.6);const dP=hyp(P.x-b.x,P.z-b.z);if(!b.hit&&b.dmg&&((r0-dP)*(b.r-dP)<=0||Math.abs(b.r-dP)<.3)){b.hit=true;hurt(b.txt,b.dmg,b.x,b.z)}if(u>=1){mouth.remove(b.m);bursts.splice(i,1)}}
      /* 통증 게이지 */
      calmT=Math.max(0,calmT-dt);if(calmT<=0)gauge=Math.max(0,gauge-dt*5);
      if(gauge>=100){mist++;overloads++;gauge=50;shake=.4;fadeDmg=.6;flashA=.3;shout('환자가 움찔!',1.3);say('통증 한계 (실수 +1) — 파동이 가라앉을 때 다가가요',2.6)}}
    else if(state==='win'){winT+=dt}
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'||state==='clean'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);
    const m=P.stun>0?0:5.4;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&hyp(P.vx,P.vz)>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    let fx_=0,fz_=0;if(state==='play')streams.forEach(s=>{const rx=P.x-s.x0,rz=P.z-s.z0,u=rx*s.dx+rz*s.dz,v=-rx*s.dz+rz*s.dx;if(u>-.2&&u<s.L+.2&&Math.abs(v)<.8){fx_+=s.dx*2.2;fz_+=s.dz*2.2}});
    P.x+=(P.vx+fx_)*dt;P.z+=(P.vz+fz_)*dt;
    /* 치열 안쪽 경계 */
    const ea=AX-1.35,eb=BZ-1.35;if(P.z<Z0){const q=hyp(P.x/ea,(P.z-Z0)/eb);if(q>1){P.x/=q;P.z=Z0+(P.z-Z0)/q}}else{P.x=clamp2(P.x,-ea,ea)}P.z=Math.min(P.z,8.2);
    teeth.forEach(t=>{const dx=P.x-t.x,dz=P.z-t.z,d=hyp(dx,dz),r=Math.max(t.w,t.d)*.55+PR;if(d<r&&d>1e-4){P.x=t.x+dx/d*r;P.z=t.z+dz/d*r}})}

  /* ---- 단면도 ---- */
  function drawSect(t){const W=sect.width,H=sect.height;sg.fillStyle='#1a0a12';sg.fillRect(0,0,W,H);sg.save();
    sg.fillStyle='#ffd8e0';sg.font='bold 12px "Noto Sans KR",sans-serif';sg.fillText(t?'단면 · '+t.name:'치아 단면도',6,15);
    if(!t){sg.fillStyle='#c8a8b0';sg.font='11px "Noto Sans KR",sans-serif';sg.fillText('충치 치아에 다가가면',30,80);sg.fillText('단면이 보여요',46,96);sg.restore();return}
    const cx=W/2-20,top=28;
    /* 잇몸 */
    sg.fillStyle='#c85a6a';sg.fillRect(cx-56,top+66,112,60);
    /* 상아질(치아 전체) */
    const tooth=()=>{sg.beginPath();sg.moveTo(cx-40,top+8);sg.quadraticCurveTo(cx,top-6,cx+40,top+8);sg.lineTo(cx+38,top+62);sg.lineTo(cx+26,top+116);sg.lineTo(cx+12,top+118);sg.lineTo(cx+4,top+76);sg.lineTo(cx-4,top+76);sg.lineTo(cx-12,top+118);sg.lineTo(cx-26,top+116);sg.lineTo(cx-38,top+62);sg.closePath()};
    tooth();sg.fillStyle='#f0d898';sg.fill();
    /* 법랑질 */
    sg.beginPath();sg.moveTo(cx-40,top+8);sg.quadraticCurveTo(cx,top-6,cx+40,top+8);sg.lineTo(cx+39,top+40);sg.lineTo(cx+30,top+40);sg.lineTo(cx+30,top+16);sg.quadraticCurveTo(cx,top+6,cx-30,top+16);sg.lineTo(cx-30,top+40);sg.lineTo(cx-39,top+40);sg.closePath();sg.fillStyle=t.ph==='done'?'#ffffff':'#fbf6ee';sg.fill();
    /* 치수(신경) */
    const near=finalLayer(t)||(t.ph!=='cut'&&t.ph!=='done');const pg=.6+.4*Math.sin(performance.now()/1000*(near?9:3));
    sg.beginPath();sg.moveTo(cx-14,top+52);sg.quadraticCurveTo(cx,top+40,cx+14,top+52);sg.lineTo(cx+8,top+76);sg.lineTo(cx+16,top+112);sg.lineTo(cx+12,top+112);sg.lineTo(cx,top+80);sg.lineTo(cx-12,top+112);sg.lineTo(cx-16,top+112);sg.lineTo(cx-8,top+76);sg.closePath();sg.fillStyle=`rgba(255,${60+40*(1-pg)|0},80,${.7+.3*pg})`;sg.fill();
    /* 충치 · 삭제 */
    const L=t.layers,dep=t.ph==='cut'?t.depth:L;const dy=k=>top+4+k*(36/L);
    const cav=(k0,k1,col)=>{sg.beginPath();sg.moveTo(cx-16+k0*1.5,dy(k0));sg.lineTo(cx+16-k0*1.5,dy(k0));sg.lineTo(cx+16-k1*3,dy(k1));sg.lineTo(cx-16+k1*3,dy(k1));sg.closePath();sg.fillStyle=col;sg.fill()};
    if(t.ph==='cut'){cav(dep,L,'#4a2a14');for(let k=dep;k<L;k++){sg.strokeStyle='#1a0a04';sg.lineWidth=1.5;sg.beginPath();sg.moveTo(cx-6+k*3,dy(k)+2);sg.lineTo(cx+2,dy(k+1)-2);sg.stroke()}}
    if(dep>0&&t.ph==='cut')cav(0,dep,'#1a0a12');
    if(t.ph==='fill')cav(0,L,'#1a0a12');
    if(t.ph==='filling'||t.ph==='cure')cav(0,L,'#f4e8c8');
    if(t.ph==='done')cav(0,L,'#ffffff');
    /* 단계 라벨 */
    sg.font='bold 11px "Noto Sans KR",sans-serif';const lx=cx+50;
    const st=[['법랑질',dep>=1||t.ph!=='cut','#ffffff'],['상아질',dep>=2||t.ph!=='cut','#f0d898'],['신경 근접',dep>=3||(L===2&&t.ph!=='cut'),'#ff7a8a']];
    st.forEach(([n,ok,c],k)=>{if(L===2&&k===2){sg.fillStyle='#8a6a70';sg.fillText('신경 보존',lx,top+20+k*18);return}sg.fillStyle=ok?'#9affc8':c;sg.fillText((ok?'✔ ':'· ')+n,lx,top+20+k*18)});
    sg.fillStyle=t.ph==='done'?'#9affc8':t.ph==='cure'||t.ph==='filling'?'#8ad8ff':t.ph==='fill'?'#fff0c0':'#ffb87a';
    sg.fillText(t.ph==='done'?'복원 완료':t.ph==='cure'?'광중합 대기':t.ph==='filling'?'충전 중':t.ph==='fill'?'레진 충전':'삭제 '+t.depth+'/'+t.layers,lx,top+82);
    if(t.frost>0){sg.fillStyle='#8ad8ff';sg.fillText('❄ 냉각 '+t.frost.toFixed(1)+'s',lx,top+100)}
    sg.restore()}

  /* ---- 그리기 ---- */
  const cA=new THREE.Color(),cB=new THREE.Color();
  function draw(){
    const t=performance.now()/1000;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;mouth.visible=!inRoom;
    if(inRoom){meP.g.position.set(-.7,0,RZ+.5);meP.g.rotation.y=Math.PI/2+.25;pShadow.visible=false;pose(meP,state==='outro'||state==='win'?'wave':'idle',t);if(patient.p){pose(patient.p,state==='outro'||state==='win'?'cheers':'sit',state==='outro'||state==='win'?t*3:t)}}
    else{{const py=Math.max(-.4,tongueH(P.x,P.z));meP.g.position.set(P.x,py,P.z);pShadow.position.set(P.x,py+.06,P.z)}meP.g.rotation.y=P.hd;pShadow.visible=true;meP.g.visible=!(inv>0&&Math.floor(t*12)%2===0);
      const mv=hyp(P.vx,P.vz)>.5;if(state==='clean'||state==='smile'||okT>0)pose(meP,'cheers',t*5);else if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,'aim',t*6);else pose(meP,mv?'run':'idle',t*(mv?hyp(P.vx,P.vz)*.9:1))}
    meP.g.visible=meP.g.visible||inRoom;
    /* 환경 */
    cA.copy(BG0).lerp(BG1,hp*.35);scene.background.copy(cA);scene.fog.color.copy(cA);
    hemiL.intensity=inRoom?.8:.8+hp*.25;hemiL.color.setHex(inRoom?0xffffff:0xfff4f4);hemiL.groundColor.setHex(inRoom?0x8a9a9a:0x5a2030);lampG.material.opacity=.04+hp*.06;hemiL.intensity=inRoom?.8:.5+hp*.2;sheens.forEach(o=>o.s.material.opacity=inRoom?0:.1+.08*Math.sin(t*1.3+o.ph));
    /* 치아 */
    const at=state==='play'?active():null;
    teeth.forEach(T=>{if(!T.target&&T.ph==='none'){T.mat.color.setHex(0xf8f2e4);T.mat.emissive.setHex(0);return}
      if(T.ph==='done'){T.mat.color.setHex(0xffffff);T.mat.emissive.setHex(0x2a2a2a);T.pit.visible=false;T.crack.visible=false;T.resin.visible=true;T.resin.material.color.setHex(0xffffff);T.pulp.material.opacity=0;T.ice.material.opacity=0;
        const k=Math.max(0,1-(T.doneT||0)/2);T.shine.material.opacity=.25+.55*Math.max(0,Math.sin(t*2+T.x))*.6+k*.6;T.lb.visible=T.target&&(T.doneT||0)<1.6;if(T.lb.visible)setLab(T.lb,'✔ 복원 완료','#bfffd8');return}
      cA.setHex(0xf2e2bc);if(T.frost>0){cA.lerp(cB.setHex(0xbfe6ff),.7);if(T.frost<1&&Math.floor(t*8)%2)cA.setHex(0x8ad8ff)}if(T.pst==='tele')cA.lerp(cB.setHex(0xff7a7a),.5+.4*Math.sin(t*30));T.mat.color.copy(cA);T.mat.emissive.setHex(T.pst==='tele'?0x3a0000:0);
      T.ice.material.opacity=T.frost>0?.5+.15*Math.sin(t*4):0;T.shine.material.opacity=0;
      if(T.ph==='cut'){T.crack.visible=true;T.crack.material.opacity=Math.max(.15,1-T.depth/T.layers*.8);T.pit.visible=T.depth>0;T.pit.material.color.setHex(T.depth>=T.layers-1&&T.layers>2?0xd87a7a:T.depth>0?0xd8b868:0x3a2214);T.pit.scale.setScalar(1+T.depth*.08)}
      else{T.crack.visible=false;T.pit.visible=true;T.pit.material.color.setHex(0xe8c890)}
      const pulpA=T.ph==='cut'?(T.layers>2&&T.depth>=T.layers-1?.75:T.depth/T.layers*.5):T.ph==='fill'?.4:.15;T.pulp.material.opacity=pulpA*(.7+.3*Math.sin(t*(T.pst==='tele'?20:5)));
      if(T.ph==='cure'||T.ph==='filling')T.resin.material.color.setHex(T.ph==='cure'?0xf4ead0:0xf0e0b8);
      const near=at===T;const txt=T.frost>0?'❄ 냉각 중 — 링이 느려요':T.ph==='cut'?(near?(finalLayer(T)?'신경 근접 · 정밀 삭제':'K : 미세 삭제'):'충치 '+T.depth+'/'+T.layers):T.ph==='fill'?'K : 레진 충전':T.ph==='filling'?'충전 중…':'광중합 대기';
      setLab(T.lb,txt,T.frost>0?'#bfeeff':T.ph==='cut'?(near?'#ffe9a0':'#ffc8a8'):T.ph==='cure'?'#bfeeff':'#fff4d0');
      if(T.pm&&T.pst==='idle')T.pm.visible=false;if(T.pm&&T.pm.visible)T.pm.material.opacity=.9})
    /* 링 */
    if(at&&ring.t===at&&(at.ph==='cut'||at.ph==='cure')){const cure=at.ph==='cure',y=at.pitY+.2;ringM.visible=ring.gap<=0;bandM.visible=true;ringM.position.set(at.x,y+.02,at.z);bandM.position.set(at.x,y,at.z);ringM.scale.setScalar(Math.max(.05,ring.r));
      const d=Math.abs(ring.r-RT),inb=d<.27;ringM.material.color.setHex(cure?(inb?0xffffff:0x5ab8ff):(inb?0xffffff:finalLayer(at)?0xff6a4a:0xffa040));bandM.material.color.setHex(cure?0x8ae8ff:finalLayer(at)?0xffb06a:0xffd447);bandM.material.opacity=inb?.95:.6;bandM.scale.setScalar(finalLayer(at)?.92:1);
      beam.visible=cure;beamG.material.opacity=cure?.6:0;if(cure){const hx=P.x+Math.sin(P.hd)*.4,hz=P.z+Math.cos(P.hd)*.4,hy=1.5;const dx=at.x-hx,dy_=y-hy,dz=at.z-hz,L=Math.hypot(dx,dy_,dz);beam.position.set((hx+at.x)/2,(hy+y)/2,(hz+at.z)/2);beam.scale.set(1,L,1);beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),new THREE.Vector3(dx/L,dy_/L,dz/L));beamG.position.set(at.x,y+.2,at.z);beamG.scale.setScalar(1.4+.3*Math.sin(t*10))}}
    else{ringM.visible=bandM.visible=beam.visible=false;beamG.material.opacity=0}
    /* 수류 */
    streams.forEach(s=>{s.tx.offset.x-=.016*1.2;s.bb.forEach(q=>{q.u+=q.sp*2.2*.016;if(q.u>s.L)q.u-=s.L;const x=s.x0+s.dx*q.u-s.dz*q.v,z=s.z0+s.dz*q.u+s.dx*q.v;q.b.position.set(x,Math.max(-.3,tongueH(x,z))+.14,z)})});
    /* 냉기 · 반짝 */
    twinkles.forEach(w=>{if(state==='smile'||state==='clean'){const T=teeth[(w.i*3+Math.floor(t*2))%16];w.s.position.set(T.x,T.topY+.3,T.z);w.s.material.opacity=Math.max(0,Math.sin(t*6+w.ph))*.9;w.s.scale.setScalar(.6+Math.sin(t*9+w.ph)*.3)}else w.s.material.opacity=0});
    /* HUD */
    hpE.textContent='STAGE '+(stage+1)+' / 3';rtE.textContent='실수 '+mist;const S=S_();
    {const L=left().length;midE.innerHTML=`<span>${S.name}</span><small>${state==='clean'||state==='smile'?'치료 완료!':at?(at.ph==='cut'?(at.frost>0?'냉각 중 — 링이 느려졌어요. 끝나기 전에 깎고 물러나요':'주황 링이 금빛 원에 겹칠 때 K'):at.ph==='fill'?'K로 레진 충전':at.ph==='cure'?'푸른 링이 원에 겹칠 때 K = 광중합':'충전 중…'):'남은 충치 '+L+'개 · 붉은 통증 파동은 물러서서 피해요'}</small>`}
    glU.style.width=gauge+'%';gl_.classList.toggle('hot',gauge>=70);glS.textContent='환자 통증 '+Math.round(gauge)+'%'+(gauge>=40?' · 잠시 물러나 가라앉히기':'');
    grU.style.width=Math.round(hp*100)+'%';grS.textContent='구강 건강 '+Math.round(hp*100)+'%';
    {const h=targets.map(T=>{const c=T.ph==='done'?'done':T.ph==='cure'||T.ph==='filling'?'cure':T.ph==='fill'?'fill':'cut';const tx=T.ph==='done'?'✔ 복원':T.ph==='cure'?'광중합':T.ph==='filling'?'충전 중':T.ph==='fill'?'충전 대기':'삭제 '+T.depth+'/'+T.layers;return `<b class="${c}${T.frost>0?' ice':''}">${T.name} · ${tx}</b>`}).join('');if(chartE.innerHTML!==h)chartE.innerHTML=h}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    drawSect(at||(state==='play'?nearestT():null));
    const al=[];if(state==='play'){if(gauge>=70)al.push('환자가 많이 아파해요 — 파동에서 물러나요!');if(targets.some(T=>T.pst==='tele'&&hyp(T.x-P.x,T.z-P.z)<4))al.push('신경이 달아올라요 — 통증 파동이 온다!');if(targets.some(T=>T.frost>0&&T.frost<1&&hyp(T.x-P.x,T.z-P.z)<3))al.push('냉각이 끝나요 — 시림 과민 링 주의!')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(at){if(at.ph==='cut'){const inb=ring.gap<=0&&Math.abs(ring.r-RT)<.27;pr=inb?'지금 K!':(finalLayer(at)?'신경 근접 — 링이 정확히 겹칠 때 K':'링이 금빛 원에 겹칠 때 K')}else if(at.ph==='fill')pr='K : 레진 충전';else if(at.ph==='cure')pr=ring.gap<=0&&Math.abs(ring.r-RT)<.27?'지금 K! 광중합':'푸른 링이 원에 겹칠 때 K';}else{const n=nearestT();if(n)pr='다음 치료: '+n.name}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=inRoom?'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(20,40,50,.3) 100%)':gauge>=60?`radial-gradient(circle,rgba(0,0,0,0) 45%,rgba(160,20,30,${(gauge-60)/70}) 100%)`:`radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(40,5,15,${.5*(1-hp*.6)}) 100%)`;
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3-.2,3.2-k*.4,RZ+6.8-k*2);cam.lookAt(.2,1.2,RZ)}
    else if(state==='smile'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*5*k,15+k*2,13-k*2);cam.lookAt(0,1,0)}
    else{const cx=clamp2(P.x*.45,-4,4),cz=clamp2(P.z*.48,-4.2,3.2);cam.position.set(sx+cx,15.5-punch*1.2+sy,cz+10.8-punch*.8);cam.lookAt(cx,0,cz-.2)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[치과의사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__dnDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),teeth,active,judgeRing,RT,
    get targets(){return targets},get ring(){return ring},get state(){return state},set state(v){state=v},get stage(){return stage},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},set inv(v){inv=v},get hp(){return hp},get frostWave(){return frostWave},
    get stats(){return{perfects,goods,mistimes,overloads,hits,cuts,fills,cures,icecuts,spams}}};
  rdFont();
  overlay(`<h2 class="howh">🦷 아프지 않은 치료</h2><p>겁먹은 환자가 입을 벌렸다.<br>통증 없이 충치를 모두 고쳐라!</p><p>W A S D 이동 · K 갈기 → 채우기 → 굳히기 (고리가 금빛 원에 겹칠 때)<br>연타하면 찌릿! 붉은 통증 파동은 물러서서 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_dent={title:'치과의사 게임',run};
})();
