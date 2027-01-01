/* ===== 정신과 의사 게임 — 내면의 파형 조율사: 인지 왜곡 가라앉히기 & 마음의 정원 피워내기 (직업별 미니게임 · 정신과 의사) =====
 * 상담실에서 내담자의 마음속(내면 심상 플로어)으로 들어간다. 왜곡 코어 3개(흑백논리·파국화·자기비난)를 차례로 진정시킨다.
 * W A S D : 심상 공간 이동 (가시 파형 링·자책 소용돌이 피하기 / 회색 안개에서는 느려짐)
 * K       : ① 회색 앵커 위 = 사실 앵커 점등(안전지대) ② 금빛 공명 링 위 = 타이밍 맞춰 재구성 파동 ③ 진정된 코어 앞 = 치유 파동
 * 시간 제한 없음, 점프 없음. 실수 = 엇박자 재구성 · 과부하 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const FR=11.2,PR=.45,RD=3.6,R0=1.5,RZ=60;
const CSS=`#mgPs{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPs canvas.main{display:block;width:100%;height:100%}
#mgPs .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPs .hud b{font-size:20px;white-space:nowrap}
#mgPs .hud .mid{text-align:center;font-size:17px}
#mgPs .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPs .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPs .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPs .bar.f i{background:#7ed957}


#mgPs .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPs .msg.on{opacity:1}
#mgPs .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPs .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPs .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPs .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPs .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPs .ov b{font-weight:800;color:#fff3b0}
#mgPs .ov .keys{font-size:15px;color:#ffe9a8}
#mgPs .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPs .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPs .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPs .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPs .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPs .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPs .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPs .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPs .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPs .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPs .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPs .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPs .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPs .ov{padding:20px 16px 44px}#mgPs .ic{gap:10px;padding:26px 22px 22px}#mgPs .ic h2{font-size:34px}#mgPs .ic p.lead{font-size:18px;line-height:1.4}#mgPs .ic ul.rl{gap:6px}#mgPs .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPs .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPs .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPs .ic h2{font-size:36px}#mgPs .ic ul.rl li{font-size:16px}}
#mgPs .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPs .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPs .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPs .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPs .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPs .bar{height:5px;margin-top:2px}#mgPs .hud b{font-size:16px}}
@media (pointer:coarse){#mgPs .stick{display:block}#mgPs .btn{display:flex}}







#mgPs canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPs .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPs .radio.on{opacity:1}
#mgPs .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPs .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPs .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPs .radio{top:36px;font-size:11.5px}#mgPs canvas.map{top:34px;width:90px;height:58px}#mgPs .hud b{font-size:16px}}

#mgPs .ov{background:rgba(6,10,6,.94)}
#mgPs .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPs .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPs .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPs .ic ul.rl li b{color:#ffe27a}
#mgPs .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPs .ic p.lead{font-size:20px}#mgPs .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPs .ic ul.rl li{font-size:16px}}
#mgPs canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPs .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPs .fade.on{opacity:.85}
#mgPs .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPs .bigmsg.on{opacity:1;transform:scale(1)}
#mgPs .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPs .gauge.on{display:block}
#mgPs .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPs .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPs .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPs .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPs .msg{font-size:28px;color:#fff}
#mgPs .hud b{font-size:22px}
@media (max-width:600px){#mgPs .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPs{background:#120e1c}
#mgPs .gbar{position:absolute;width:min(280px,38vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgPs .gbar.l{left:10px;top:142px}#mgPs .gbar.r{right:10px;top:40px;text-align:right}
#mgPs .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgPs .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .25s}
#mgPs .gbar.l u{background:linear-gradient(90deg,#b88aff,#ff5a8a)}#mgPs .gbar.l.hot div{animation:hot .35s infinite alternate}@keyframes hot{to{box-shadow:0 0 14px #ff5a8a}}
#mgPs .gbar.r u{background:linear-gradient(90deg,#ffb03a,#ff3a4a);margin-left:auto}#mgPs .gbar.r.calm u{background:linear-gradient(90deg,#7affd0,#3ad8a8)}
#mgPs .anc{position:absolute;right:10px;top:84px;display:flex;gap:6px;align-items:center;pointer-events:none;font:800 13px 'Noto Sans KR';color:#fff;text-shadow:0 1px 3px #000}#mgPs .anc i{width:20px;height:20px;border-radius:50%;border:2px solid #fff8;background:#0008}#mgPs .anc i.on{background:radial-gradient(#fff6c0,#ffc84a);border-color:#ffe9a0;box-shadow:0 0 10px #ffd447}
#mgPs .anc.th{top:112px}#mgPs .anc.th i.on{background:radial-gradient(#e0fff8,#7affd8);border-color:#bff8e8;box-shadow:0 0 10px #7affd8}#mgPs .anc.ch{top:140px}#mgPs .anc.ch b{padding:2px 8px;border-radius:8px;background:#0008;border:2px solid #fff6}#mgPs .anc.ch b.on{border-color:#ffd88a;color:#ffe9a0}
#mgPs .ecg{:absolute;left:10px;bottom:12px;width:220px;height:80px;border:2px solid #6a4a8a;border-radius:10px;background:#0c0814d0;pointer-events:none}
#mgPs .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#fffaf0;color:#3a2a1a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgPs .bub.on{opacity:1}#mgPs .bub small{display:block;font-size:13px;color:#a07a4a;margin-bottom:4px}
#mgPs .fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:25}
#mgPs .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important}
#mgPs .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff8ab0;text-shadow:0 2px 0 #2a0018,0 0 14px #ff3a8a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(20,0,20,.55) 20%,rgba(20,0,20,.55) 80%,transparent);padding:6px 0}#mgPs .alert.on{opacity:1}
#mgPs .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#fffaf0;border:4px solid #e8b84a;border-radius:16px;color:#4a3a1a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgPs .slate div{padding:18px 10px}#mgPs .slate small{display:block;font-size:15px;color:#a07a3a;margin-top:6px}
#mgPs .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#241a34;border:2px solid #e8b84a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgPs .rep b{color:#ffd88a}
@media (max-width:640px){#mgPs .ecg{width:140px;height:56px;bottom:90px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPsCss')){const s=document.createElement('style');s.id='mgPsCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPs';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const BG0=new THREE.Color(0x15101f),BG1=new THREE.Color(0xcfe8f6);scene.background=BG0.clone();scene.fog=new THREE.Fog(0x15101f,26,60);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xd8c8ff,0x2a1a30,.6);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xfff0e0,.5);sun.position.set(-6,16,8);scene.add(sun);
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
  const NOTES=[523,587,659,784,880,1047,1175,1319,1568,1760];let noteI=0;
  const sndPiano=(k)=>{const f=NOTES[(noteI++)%NOTES.length];tone(f,f,1.2,'sine',.08);tone(f*2,f*2,.6,'triangle',.02);if(k)tone(f*1.5,f*1.5,1.0,'sine',.04,.12)};
  const sndHeal=()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,f,1.6,'sine',.07,i*.1));noise(1.2,6000,1,'highpass',.02)};
  const sndMis=()=>{tone(311,277,.35,'triangle',.08);tone(330,294,.35,'triangle',.05)};
  const sndHit=()=>{tone(220,150,.3,'sawtooth',.06);noise(.2,1800,1,'bandpass',.07)};
  const sndAnchor=()=>{tone(392,784,.5,'sine',.08);tone(1175,1175,.8,'sine',.04,.15)};
  const sndSharp=a=>tone(1400,900,.08,'square',.025*a);
  const sndTick=()=>tone(660,660,.12,'sine',.1);
  const sndWarn=()=>tone(880,660,.12,'triangle',.04);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};

  /* ---- 공용 텍스처 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add){if(puffs.length>180)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#1a0a20';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 상담실 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const woodT=canvasTex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#a8784a':'#b8885a';g.fillRect(0,i*32,w,32);g.fillStyle='rgba(80,50,20,.25)';for(let k=0;k<6;k++)g.fillRect(rnd(0,w),i*32+rnd(4,28),rnd(30,90),2)}});woodT.wrapS=woodT.wrapT=THREE.RepeatWrapping;woodT.repeat.set(3,3);
    BX(12,.1,10,M(0xffffff,{map:woodT}),0,-.05,0,room);
    const rug=new THREE.Mesh(new THREE.CircleGeometry(2.8,40),M(0xc87a5a,{map:canvasTex(128,128,(g,w,h)=>{g.fillStyle='#c87a5a';g.fillRect(0,0,w,h);g.strokeStyle='#f0d8a8';g.lineWidth=5;[20,34,48,58].forEach(r=>{g.beginPath();g.arc(64,64,r,0,7);g.stroke()})})}));rug.rotation.x=-Math.PI/2;rug.position.y=.02;room.add(rug);
    const wallM=M(0xf2e4cc);BX(12,6,.2,wallM,0,3,-5,room);BX(.2,6,10,wallM,-6,3,0,room);BX(.2,6,10,wallM,6,3,0,room);BX(12,.3,.25,M(0xc8a878),0,.15,-4.85,room);
    /* 창문 */
    const win_=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.2),MB(0xffffff,{map:canvasTex(256,176,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9ad0f0');gr.addColorStop(1,'#e8f4ff');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#7ab86a';for(let i=0;i<6;i++){g.beginPath();g.arc(20+i*45,h-10,30,0,7);g.fill()}g.fillStyle='#fff';g.fillRect(w/2-4,0,8,h);g.fillRect(0,h/2-4,w,8)})}));win_.position.set(1.8,3.2,-4.88);room.add(win_);
    [[-.1,0xe8a87a],[3.7,0xe8a87a]].forEach(([x,c])=>BX(.6,2.8,.08,M(c),x,3.1,-4.8,room));BX(4.2,.12,.12,M(0x8a6a4a),1.8,4.55,-4.8,room);
    /* 책장 */
    BX(2.2,3.4,.6,M(0x8a5a3a),-4.2,1.7,-4.6,room);for(let r=0;r<4;r++){BX(2.1,.06,.55,M(0x6a4a2a),-4.2,.5+r*.8,-4.55,room);for(let k=0;k<9;k++){const bh=rnd(.45,.65);BX(.18,bh,.4,M(pick([0x8a2a2a,0x2a5a8a,0x3a6a3a,0xc8a84a,0x5a3a7a])),-5.1+k*.22,.53+r*.8+bh/2,-4.5,room)}}
    /* 액자 · 시계 */
    BX(1.3,.9,.05,M(0x6a4a2a),-1.6,3.6,-4.88,room);{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.7),MB(0xffffff,{map:canvasTex(160,100,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.fillStyle='#8a6a3a';g.font='bold 14px serif';g.textAlign='center';g.fillText('정신건강의학과',w/2,36);g.fillText('전문의 자격증',w/2,58);g.fillStyle='#c8282a';g.beginPath();g.arc(w/2,80,8,0,7);g.fill()})}));p.position.set(-1.6,3.6,-4.85);room.add(p)}
    CY(.45,.45,.06,M(0xffffff),4.5,4.4,-4.86,room,24).rotation.x=Math.PI/2;
    /* 안락의자 2 */
    [[-1.7,Math.PI/2,0x6a8a9a],[1.7,-Math.PI/2,0xc8946a]].forEach(([x,ry,c])=>{const g=new THREE.Group();g.position.set(x,0,.2);g.rotation.y=ry;room.add(g);const cm=M(c);BX(1.1,.45,1.0,cm,0,.25,0,g);BX(1.1,1.0,.25,cm,0,.85,-.45,g);[-1,1].forEach(s=>BX(.18,.65,1.0,cm,s*.55,.5,0,g));});
    /* 탁자 · 모래시계 · 찻잔 · 티슈 */
    CY(.55,.55,.06,M(0x8a5a3a),0,.62,.2,room,24);CY(.06,.08,.6,M(0x6a4a2a),0,.3,.2,room,8);
    {const hg=new THREE.Group();hg.position.set(-.15,.65,.25);room.add(hg);CY(.14,.14,.03,M(0x6a4a2a),0,0,0,hg,12);CY(.14,.14,.03,M(0x6a4a2a),0,.42,0,hg,12);const gm=MA(0xdfefff,.35);CY(.01,.12,.2,gm,0,.31,0,hg,12);CY(.12,.01,.2,gm,0,.11,0,hg,12);CY(.005,.09,.1,M(0xf0d08a),0,.06,0,hg,12);room.userData.sand=CY(.08,.005,.08,M(0xf0d08a),0,.25,0,hg,12)}
    [[.25,.1],[.2,.4]].forEach(([x,z])=>{CY(.07,.06,.09,M(0xffffff),x,.7,z,room,12);CY(.06,.06,.01,M(0x8a4a2a),x,.745,z,room,12)});BX(.25,.12,.15,M(0xe8f0f8),-.3,.71,-.05,room);
    /* 화분 · 스탠드 */
    [[-5,-3.6],[5,-3.8],[4.6,3.4]].forEach(([x,z],i)=>{CY(.32,.24,.5,M(0xc8784a),x,.25,z,room,12);for(let k=0;k<5;k++)SPH(rnd(.25,.38),M(pick([0x3a8a4a,0x4a9a3a,0x2f7a3a])),x+rnd(-.2,.2),.7+k*.13,z+rnd(-.2,.2),room)});
    CY(.03,.03,2.4,M(0x3a3a3a),-3.2,1.2,-1.6,room,6);CY(.4,.25,.45,M(0xfff0d0),-3.2,2.45,-1.6,room,16);{const l=glow(0xffd8a0,3.5,.55);l.position.set(-3.2,2.4,-1.6);room.add(l);const pl=new THREE.PointLight(0xffc880,.8,9);pl.position.set(-3.2,2.3,-1.6);room.add(pl)}}

  /* 벽 아랫단 · 그림 · 선반 · 옷걸이 · 천장 등 · 쌓인 책 */
  {const trim=M(0xc8a878),low=M(0xdcc49c);
    BX(11.8,1.3,.05,low,0,.65,-4.87,room);BX(11.8,.09,.09,trim,0,1.33,-4.85,room);for(let x=-5.4;x<=5.5;x+=1.2)BX(.06,1.2,.06,trim,x,.65,-4.84,room);
    for(const s of[-1,1]){BX(.05,1.3,9.8,low,s*5.87,.65,0,room);BX(.09,.09,9.8,trim,s*5.85,1.33,0,room);for(let z=-4.4;z<=4.5;z+=1.2)BX(.06,1.2,.06,trim,s*5.84,.65,z,room)}
    const art=k=>canvasTex(160,120,(g,w,h)=>{g.fillStyle=['#cfe4f0','#f6e0c8','#dcead0','#eadcf0'][k];g.fillRect(0,0,w,h);if(k%2===0){g.fillStyle='#6a9a6a';g.beginPath();g.moveTo(0,120);g.lineTo(50,50);g.lineTo(90,120);g.fill();g.fillStyle='#4a7a8a';g.beginPath();g.moveTo(50,120);g.lineTo(110,38);g.lineTo(160,120);g.fill();g.fillStyle='#f4c04a';g.beginPath();g.arc(128,30,14,0,7);g.fill()}else{for(let i=0;i<6;i++){g.fillStyle=['#e8806a','#f4c04a','#6aa8c8','#a88ac8'][(i+k)%4];g.beginPath();g.arc(28+(i%3)*52,34+Math.floor(i/3)*52,20,0,7);g.fill()}}g.strokeStyle='#7a5a3a';g.lineWidth=9;g.strokeRect(0,0,w,h)});
    const hang=(k,x,y,z,ry,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),MB(0xffffff,{map:art(k)}));m.position.set(x,y,z);m.rotation.y=ry;room.add(m)};
    hang(0,4.75,3.1,-4.87,0,1.5,1.15);hang(1,5.86,3.2,-1.6,-Math.PI/2,1.9,1.4);hang(2,5.86,3.5,1.5,-Math.PI/2,1.2,.9);hang(3,-5.86,3.2,-.4,Math.PI/2,1.9,1.4);hang(1,-5.86,3.4,2.6,Math.PI/2,1.1,.85);
    BX(1.5,.08,.4,trim,-1.6,2.55,-4.7,room);CY(.13,.1,.22,M(0xc8784a),-2.1,2.7,-4.7,room,10);SPH(.2,M(0x4a9a3a),-2.1,2.96,-4.7,room);for(let k=0;k<4;k++)BX(.11,.38,.26,M([0x8a2a2a,0x2a5a8a,0x3a6a3a,0xc8a84a][k]),-1.5+k*.13,2.78,-4.7,room);
    CY(.05,.07,2.2,M(0x6a4a2a),5.3,1.1,-3,room,8);CY(.35,.4,.08,M(0x6a4a2a),5.3,.04,-3,room,14);for(const a of[0,2.1,4.2])SPH(.08,M(0x6a4a2a),5.3+Math.cos(a)*.2,2.1,-3+Math.sin(a)*.2,room);BX(.5,.9,.18,M(0x4a5a7a),5.16,1.55,-2.86,room);
    CY(.05,.05,.7,M(0x8a6a4a),0,5.7,-1,room,6);CY(.28,.7,.4,M(0xf4e4c0),0,5.25,-1,room,20);
    
    for(let k=0;k<5;k++)BX(.6-k*.03,.11,.45,M([0x8a2a2a,0x2a5a8a,0xc8a84a,0x3a6a3a,0x5a3a7a][k]),-4.9,.06+k*.115,-2.6,room).rotation.y=(k%3-1)*.16}
  /* 마음의 바닥: 옅은 만다라 */
  const mandT=canvasTex(512,512,(g)=>{g.translate(256,256);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;for(const r of[46,110,190,244]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}for(let i=0;i<16;i++){g.save();g.rotate(i*Math.PI/8);g.beginPath();g.moveTo(0,-110);g.quadraticCurveTo(34,-150,0,-190);g.quadraticCurveTo(-34,-150,0,-110);g.stroke();g.beginPath();g.arc(0,-217,11,0,7);g.stroke();if(i%2===0){g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(22,-78,0,-108);g.quadraticCurveTo(-22,-78,0,-46);g.stroke()}g.restore()}});

  /* ================= 내면 심상 플로어 ================= */
  const mind=new THREE.Group();scene.add(mind);
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const c=rnd(-30,0)|0;g.fillStyle=`rgba(${220+c},${220+c},${230+c},.5)`;g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(1,4),0,7);g.fill()}g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;for(let r=40;r<256;r+=44){g.beginPath();g.arc(256,256,r,0,7);g.stroke()}});
  const floorM=M(0x3a3048,{map:floorT});{const f=new THREE.Mesh(new THREE.CircleGeometry(12.4,64),floorM);f.rotation.x=-Math.PI/2;mind.add(f)}
  const edgeM=MA(0xb88aff,.35);{const e=new THREE.Mesh(new THREE.RingGeometry(12.3,12.7,64),edgeM);e.rotation.x=-Math.PI/2;e.position.y=.02;mind.add(e)}
  {const m=new THREE.Mesh(new THREE.CircleGeometry(12,64),new THREE.MeshBasicMaterial({map:mandT,color:0xc8a8ff,transparent:true,opacity:.16,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.008;mind.add(m)}
  /* 떠다니는 섬 조각 · 먹구름 */
  const isles=[];for(let i=0;i<9;i++){const a=i/9*TAU+rnd(-.2,.2),r=rnd(15,20);const g=new THREE.Group();g.position.set(Math.cos(a)*r,rnd(-2,3),Math.sin(a)*r);mind.add(g);const c=new THREE.Mesh(new THREE.ConeGeometry(rnd(1,1.8),rnd(1.5,3),7),M(0x4a3a5a));c.rotation.x=Math.PI;g.add(c);const top=CY(rnd(1.1,1.9),rnd(1.1,1.9),.2,M(0x5a4a6a),0,.8,0,g,8);isles.push({g,top,ph:rnd(0,6)})}
  const clouds=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0x3a2a4a,transparent:true,depthWrite:false,opacity:.8}));s.scale.set(rnd(6,10),rnd(3,4.5),1);s.position.set(rnd(-16,16),rnd(6,9),rnd(-14,4));mind.add(s);clouds.push({s,v:rnd(.2,.5)})}
  /* 정원 (치유도에 따라 피어남) */
  const garden=[];
  const petal=[0xff8ab0,0xffd447,0xffffff,0xb88aff,0xff9a5a,0x8ad8ff];
  for(let i=0;i<150;i++){const a=rnd(0,TAU),r=Math.sqrt(Math.random())*11.6;const x=Math.cos(a)*r,z=Math.sin(a)*r;if(r<2.2)continue;const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(.001);mind.add(g);
    if(i%3){const st=CY(.025,.025,.5,M(0x3a8a3a),0,.25,0,g,4);const pc=M(pick(petal));for(let k=0;k<5;k++){const p=SPH(.09,pc,Math.cos(k*1.26)*.11,.52,Math.sin(k*1.26)*.11,g);p.scale.y*=.45}SPH(.06,M(0xffe07a),0,.55,0,g)}
    else{for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.ConeGeometry(.05,.4,4),M(0x5ab84a));b.position.set(rnd(-.12,.12),.2,rnd(-.12,.12));b.rotation.z=rnd(-.3,.3);g.add(b)}}
    garden.push({g,th:Math.random()*.92,s:0,ph:rnd(0,6)})}
  for(let i=0;i<7;i++){const a=i/7*TAU+.3,r=rnd(9.6,11);const g=new THREE.Group();g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.scale.setScalar(.001);mind.add(g);CY(.15,.22,1.6,M(0x7a5a3a),0,.8,0,g,6);const lc=M(pick([0x5aa84a,0x7ac85a,0xffb8d0]));SPH(1.0,lc,0,2.0,0,g);SPH(.7,lc,.5,2.4,.2,g);SPH(.7,lc,-.4,2.3,-.3,g);garden.push({g,th:.55+i*.06,s:0,ph:0,tree:true})}
  const flies=[];for(let i=0;i<8;i++){const g=new THREE.Group();mind.add(g);const wc=M(pick([0xffd447,0xff8ab0,0x8ad8ff]),{side:THREE.DoubleSide});const w1=new THREE.Mesh(new THREE.PlaneGeometry(.3,.22),wc),w2=w1.clone();w1.position.x=.15;w2.position.x=-.15;g.add(w1);g.add(w2);g.visible=false;flies.push({g,w1,w2,a:rnd(0,TAU),r:rnd(3,10),h:rnd(1,2.5),sp:rnd(.2,.5)})}
  /* 회색 회피 안개 */
  const FOGS=[[-8,-5],[8.5,-5.5],[-8.5,5.5],[7,7],[0,-9.5],[-2,8.6],[9.6,1.2],[-9.8,0]].map(([x,z])=>{const ss=[];for(let k=0;k<6;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0x8a8494,transparent:true,depthWrite:false,opacity:.5}));s.scale.set(rnd(2.2,3.2),rnd(1.2,1.8),1);s.position.set(x+rnd(-1.2,1.2),rnd(.4,1.1),z+rnd(-1.2,1.2));mind.add(s);ss.push({s,ph:rnd(0,6)})}return{x,z,r:2.3,ss,a:1}});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'정신과 의사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  /* 내담자 */
  const client=(()=>{const p=mk({male:Math.random()<.5,age:27});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(1.55,.12,.2);g.rotation.y=-Math.PI/2;room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const aura=glow(0xfff0c0,2.2,.0);scene.add(aura);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 사고 코어 ---- */
  const core=new THREE.Group();core.position.set(0,2.4,0);mind.add(core);
  CY(1.4,1.7,.4,M(0x4a3a5a),0,.2,0,mind,24);{const t_=new THREE.Mesh(new THREE.TorusGeometry(1.55,.06,6,40),MB(0xb88aff));t_.rotation.x=Math.PI/2;t_.position.y=.42;mind.add(t_)}
  const coreM=new THREE.MeshLambertMaterial({color:0xff3a4a,emissive:0x3a0010});const coreB=new THREE.Mesh(new THREE.SphereGeometry(1.0,28,18),coreM);core.add(coreB);
  const spikes=[];{const ico=new THREE.IcosahedronGeometry(1,1);const pos=ico.attributes.position;const seen=new Set();const up=new THREE.Vector3(0,1,0);const sm=new THREE.MeshLambertMaterial({color:0xff5a6a,emissive:0x2a0008});
    for(let i=0;i<pos.count;i++){const v=new THREE.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i)).normalize();const k=v.x.toFixed(2)+v.y.toFixed(2)+v.z.toFixed(2);if(seen.has(k))continue;seen.add(k);const c=new THREE.Mesh(new THREE.ConeGeometry(.16,.8,6),sm);c.quaternion.setFromUnitVectors(up,v);c.position.copy(v).multiplyScalar(1.15);const holder=new THREE.Group();holder.add(c);core.add(holder);spikes.push({c,v})}}
  const coreG=glow(0xff3a4a,5,.6);core.add(coreG);
  const coreLb=lab('',"#fff",1);coreLb.position.set(0,5.2,0);mind.add(coreLb);
  /* 공감 공명 링 */
  const resR=(()=>{const g=new THREE.Group();mind.add(g);for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.RingGeometry(RD-.1,RD+.1,6,1,i/24*TAU,TAU/24*.62),MA(0xffd88a,.7));m.rotation.x=-Math.PI/2;m.position.y=.05;g.add(m)}const band=new THREE.Mesh(new THREE.RingGeometry(RD-.9,RD+.9,64),MA(0xffd88a,.07));band.rotation.x=-Math.PI/2;band.position.y=.04;g.add(band);return g})();
  /* 가시 링 기하 */
  const spikeGeo=(()=>{const n=44,s=new THREE.Shape();for(let i=0;i<=n*2;i++){const a=i/(n*2)*TAU,r=i%2?1.1:.97;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y)}const h=new THREE.Path();h.absarc(0,0,.9,0,TAU,true);s.holes.push(h);return new THREE.ShapeGeometry(s)})();
  const smoothG=new THREE.RingGeometry(.94,1,72),smoothGG=new THREE.RingGeometry(.86,1.08,72);
  /* 앵커 */
  const FACTS=['지난주에 칭찬을 받았다','친구가 먼저 연락해 왔다','실수는 한 번뿐이었다','어젯밤엔 푹 잤다','도움을 청할 사람이 있다','끝까지 해낸 일이 있다','나를 아끼는 사람이 있다','조금씩 나아지고 있다','완벽하지 않아도 괜찮다'];
  const STAGES=[
    {name:'1단계 · 흑백논리 코어',kind:'bw',anc:[[0,-7.6],[6.8,4.4],[-6.8,4.4]],vort:1,col:0xff3a4a,word:'"전부 아니면 전무야"',tip:'붉은 링과 검은 링이 금빛 공명 링에서 만나는 순간 K = 회색지대 파동'},
    {name:'2단계 · 파국화 코어',kind:'cat',anc:[[7.4,-2.8],[-2.4,7.8],[-6.8,-4.6]],vort:2,col:0xff7a2a,word:'"이건 분명 최악으로 끝날 거야"',tip:'걱정 링이 부풀어 금빛 링에 닿기 직전 K = 현실 크기 축소'},
    {name:'3단계 · 자기비난 코어',kind:'self',anc:[[-7.6,-1.8],[3.8,-7.2],[4.8,6.4]],vort:2,col:0x9a4aff,word:'"다 내 탓이야"',tip:'링이 되돌아와 금빛 링을 지날 때 K = 자기연민 방패'}];
  const anchors=[],ancAll=[];
  function buildAnchors(S,si){anchors.splice(0).forEach(a=>{a.lb.visible=false;a.zone.visible=false;a.edge.visible=false});S.anc.forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);mind.add(g);
      CY(.7,.85,.35,M(0x6a6474),0,.18,0,g,8);const cr=new THREE.Mesh(new THREE.OctahedronGeometry(.42,0),new THREE.MeshLambertMaterial({color:0x8a8494,emissive:0x000000}));cr.position.y=1.0;g.add(cr);
      const zone=new THREE.Mesh(new THREE.CircleGeometry(2.1,40),MA(0x8affc8,0));zone.rotation.x=-Math.PI/2;zone.position.y=.03;g.add(zone);const edge=new THREE.Mesh(new THREE.RingGeometry(2.0,2.15,48),MA(0xfff0a0,0));edge.rotation.x=-Math.PI/2;edge.position.y=.04;g.add(edge);
      const gl=glow(0xffe08a,2.6,0);gl.position.y=1.0;g.add(gl);const lb=lab('현실 검증 앵커 · K','#d8d0e8',.8);lb.position.y=2.1;g.add(lb);
      ancAll.push(g);anchors.push({x,z,g,cr,zone,edge,gl,lb,lit:false,fact:FACTS[si*3+i],lt:0})})}
  /* 자동적 사고 풍선 */
  const THOUGHTS=[[['난 완전히 실패했어','이번엔 아쉬웠을 뿐이야'],['다들 날 싫어해','몇몇은 날 정말 아껴 줘'],['완벽 못 하면 의미 없어','80점도 충분히 의미 있어'],['좋거나 나쁘거나 둘 중 하나야','그 사이에도 많은 색이 있어']],
    [['시험 망치면 인생 끝이야','다시 도전할 기회는 있어'],['분명 큰 병일 거야','검사로 차분히 확인하자'],['모두가 날 비웃을 거야','대부분은 금방 잊어'],['절대 회복 못 할 거야','천천히 회복할 수 있어']],
    [['다 내 탓이야','내 책임은 일부일 뿐이야'],['난 쓸모없는 사람이야','오늘도 버틴 내가 대견해'],['또 실수했어, 한심해','실수는 배우는 과정이야'],['난 사랑받을 자격이 없어','나도 소중한 사람이야']]];
  const thTex=(txt,good)=>canvasTex(512,128,(g,w,h)=>{g.font='400 38px "Do Hyeon","Noto Sans KR",sans-serif';const tw=Math.min(w-30,g.measureText(txt).width+60);const x0=(w-tw)/2;g.fillStyle=good?'#fffaf0':'#2a1a38';g.strokeStyle=good?'#7affd8':'#9a6acc';g.lineWidth=6;g.beginPath();g.moveTo(x0+30,10);g.arcTo(x0+tw,10,x0+tw,90,30);g.arcTo(x0+tw,90,x0,90,30);g.arcTo(x0,90,x0,10,30);g.arcTo(x0,10,x0+tw,10,30);g.closePath();g.fill();g.stroke();
    g.beginPath();g.arc(w/2-20,104,9,0,7);g.fill();g.stroke();g.beginPath();g.arc(w/2-34,120,5,0,7);g.fill();g.stroke();g.fillStyle=good?'#1a4a3a':'#e8d0ff';g.textAlign='center';g.fillText(txt,w/2,63)});
  const thoughts=[],bflies=[];
  function buildThoughts(si){thoughts.splice(0).forEach(o=>{mind.remove(o.s);mind.remove(o.c)});THOUGHTS[si].forEach(([bad,good],i)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:thTex(bad,false),transparent:true,depthWrite:false}));sp.scale.set(4.4,1.1,1);sp.renderOrder=7;mind.add(sp);
      const c=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0x3a2050,transparent:true,depthWrite:false,opacity:.7}));c.scale.set(1.8,1.0,1);mind.add(c);
      thoughts.push({s:sp,c,bad,good,a:i*Math.PI/2+.7,w:(i%2?-1:1)*rnd(.08,.13),ph:rnd(0,6),x:0,z:0,y:2,st:'float',t:0})})}
  function mkFly(x,y,z,col){const g=new THREE.Group();g.position.set(x,y,z);mind.add(g);const wc=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide,emissive:col,emissiveIntensity:.3});const w1=new THREE.Mesh(new THREE.PlaneGeometry(.36,.26),wc),w2=w1.clone();w1.position.x=.18;w2.position.x=-.18;g.add(w1);g.add(w2);g.add(glow(col,.9,.6));return{g,w1,w2,x0:x,y0:y,z0:z,t:0}}
  /* 내면 아이 (3단계) */
  const child=(()=>{const g=new THREE.Group();mind.add(g);let p=null;try{p=mk({male:Math.random()<.5,age:8});if(p){fitPer(p,1.15);g.add(p.g)}}catch(e){}if(!p)SPH(.35,M(0xffdcc0),0,.6,0,g);const lb=lab('웅크린 내면 아이','#bfe0ff',.75);lb.position.y=1.9;g.add(lb);const gl=glow(0x8ac8ff,1.8,.5);gl.position.y=.7;g.add(gl);g.visible=false;return{g,p,lb,gl,x:-8.6,z:5.8,st:'hide',hd:0}})();
  /* 호흡 링 */
  const brRing=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(0x7affd8,.8));brRing.rotation.x=-Math.PI/2;brRing.visible=false;mind.add(brRing);
  const brTgt=new THREE.Mesh(new THREE.RingGeometry(1.25,1.45,48),MA(0xffd88a,.45));brTgt.rotation.x=-Math.PI/2;brTgt.visible=false;mind.add(brTgt);
  /* 자책 소용돌이 */
  const vortT=canvasTex(128,128,(g,w,h)=>{g.translate(64,64);for(let k=0;k<3;k++){g.rotate(TAU/3);g.strokeStyle='rgba(200,120,255,.9)';g.lineWidth=7;g.beginPath();for(let t=0;t<1;t+=.02){const r=6+t*54,a=t*5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}});
  const vorts=[];function buildVorts(n){vorts.splice(0).forEach(v=>mind.remove(v.g));for(let i=0;i<n;i++){const g=new THREE.Group();mind.add(g);const d=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:vortT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));d.rotation.x=-Math.PI/2;d.position.y=.08;g.add(d);const c=new THREE.Mesh(new THREE.ConeGeometry(.6,1.6,12,1,true),MA(0x9a4aff,.35));c.rotation.x=Math.PI;c.position.y=.9;g.add(c);g.add(glow(0x9a4aff,2,.6));vorts.push({g,d,c,a:i*Math.PI+rnd(0,1),w:(i%2?-1:1)*rnd(.22,.3),ph:rnd(0,6),x:0,z:0,hit:0})}}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff6d8;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl_=document.createElement('div');gl_.className='gbar l';gl_.innerHTML='<span>심리적 과부하</span><div><u></u></div>';wrap.appendChild(gl_);const glU=gl_.querySelector('u'),glS=gl_.querySelector('span');
  const gr_=document.createElement('div');gr_.className='gbar r';gr_.innerHTML='<span>왜곡 온도</span><div><u></u></div>';wrap.appendChild(gr_);const grU=gr_.querySelector('u'),grS=gr_.querySelector('span');
  const ancE=document.createElement('div');ancE.className='anc';ancE.innerHTML='현실 앵커 <i></i><i></i><i></i>';wrap.appendChild(ancE);const ancI=[...ancE.querySelectorAll('i')];
  const thE=document.createElement('div');thE.className='anc th';thE.innerHTML='생각 재구성 <i></i><i></i><i></i>';wrap.appendChild(thE);const thI=[...thE.querySelectorAll('i')];
  const chE=document.createElement('div');chE.className='anc ch';chE.innerHTML='<b>내면 아이 · 웅크림</b>';wrap.appendChild(chE);const chB=chE.querySelector('b');
  const ecg=document.createElement('canvas');ecg.className='ecg';ecg.width=220;ecg.height=80;wrap.appendChild(ecg);const eg=ecg.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,gl_,gr_,ancE,ecg,thE];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:9,hd:Math.PI,vx:0,vz:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,
    stage=0,heat=100,gauge=0,wave=null,gapT=2,calmRings=[],shields=[],pebbles=[],hp=0,hpT=0,beatT=0,bloomT=0,
    perfects=0,greats=0,mistimes=0,overloads=0,hits=0,lits=0,heals=0,reframed=0,reframes=0,breath=null,brCD=0,breaths=0,comforts=0;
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
  const inSafe=(x,z)=>anchors.some(a=>a.lit&&hyp(a.x-x,a.z-z)<2.1);
  const onBand=()=>Math.abs(hyp(P.x,P.z)-RD)<.95;
  const nearAnchor=()=>anchors.find(a=>!a.lit&&hyp(a.x-P.x,a.z-P.z)<1.75);
  const allLit=()=>anchors.every(a=>a.lit);
  const needs=()=>{const n=[];const u=anchors.filter(a=>!a.lit).length;if(u)n.push('현실 앵커 '+u+'개');if(reframed<3)n.push('생각 풍선 '+(3-reframed)+'개 재구성');if(stage===2&&!(child.st==='follow'&&hyp(child.x,child.z)<RD+2.2))n.push(child.st==='hide'?'내면 아이 데려오기':'내면 아이를 코어 곁으로');return n};
  const nearThought=()=>thoughts.find(o=>o.st==='float'&&hyp(o.x-P.x,o.z-P.z)<1.9);
  const nearChild=()=>stage===2&&child.st==='hide'&&hyp(child.x-P.x,child.z-P.z)<1.9;
  function calmCheck(){if(heat<=0){heat=0;say(needs().length?'코어가 진정됐어요 — 남은 일: '+needs().join(' · '):'코어가 진정됐어요 — 코어 앞에서 K로 치유 파동!',3.4)}}
  function setupStage(i){stage=i;const S=STAGES[i];heat=100;wave&&killWave();wave=null;gapT=2.2;buildAnchors(S,i);buildVorts(S.vort);buildThoughts(i);reframed=0;breath=null;child.st='hide';child.x=-8.6;child.z=5.8;child.g.visible=i===2;setLab(child.lb,'웅크린 내면 아이 · K','#bfe0ff');
    coreM.color.setHex(S.col);spikes.forEach(s=>s.c.material.color.setHex(S.col));coreG.material.color.setHex(S.col);
    P.x=0;P.z=9;P.vx=P.vz=0;P.hd=Math.PI;if(i>0)announce()}
  function announce(){const S=S_();shout(S.name,2.2);say(S.word+' — '+S.tip,5)}
  function killWave(){if(!wave)return;['m','mb','fillM'].forEach(k=>{if(wave[k]){mind.remove(wave[k]);wave[k].material.dispose()}});wave=null}
  function spawnWave(){const S=S_();const mk_=(col,op,add)=>{const m=new THREE.Mesh(spikeGeo,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));m.rotation.x=-Math.PI/2;m.position.y=.12;m.scale.setScalar(R0);mind.add(m);return m};
    if(S.kind==='bw'){wave={kind:'bw',r:R0,rb:2*RD-R0,v:1.9,m:mk_(0xff2a3a,.95,false),mb:mk_(0x0a0610,.85,false),hit:{},done:false}}
    else if(S.kind==='cat'){wave={kind:'cat',r:R0,t:0,m:mk_(0xff7a2a,.95,false),hit:{},boom:false};const f=new THREE.Mesh(new THREE.CircleGeometry(1,48),MA(0xff5a2a,.12));f.rotation.x=-Math.PI/2;f.position.y=.1;mind.add(f);wave.fillM=f}
    else{wave={kind:'self',r:R0,s:0,back:false,m:mk_(0x8a2aff,.95,false),hit:{}}}
    sndSharp(1-hp*.8)}
  /* 타이밍 판정 : 0=완벽 · 1=좋음 · -1=엇박 · -2=없음 */
  function judge(){if(!wave||wave.boom)return{q:-2};const w=wave;
    if(w.kind==='bw'){const d=Math.abs(w.r-RD);if(d<.4)return{q:0};if(d<.85)return{q:1};if(d<1.8)return{q:-1,why:w.r<RD?'조금 일러요 — 두 링이 금빛 링에서 만날 때':'지나갔어요 — 두 링이 만나는 순간에'};return{q:-2}}
    if(w.kind==='cat'){const d=w.r-(RD-.45);if(Math.abs(d)<.4)return{q:0};if(d>-1.0&&d<.75)return{q:1};if(d>-2)return{q:-1,why:'아직 작아요 — 금빛 링에 닿기 직전에'};return{q:-2}}
    {const d=Math.abs(w.r-RD);if(!w.back)return d<1.4?{q:-1,why:'나가는 중이에요 — 되돌아올 때 K!'}:{q:-2};if(d<.4)return{q:0};if(d<.85)return{q:1};if(d<1.8)return{q:-1,why:'금빛 링을 지날 때 K'};return{q:-2}}}
  function soothe(q){const w=wave;const r=w.r;const ang=Math.atan2(P.z,P.x);
    /* 가시 → 둥근 물결 */
    for(let k=0;k<3;k++){const m=new THREE.Mesh(k?smoothG:smoothGG,MA(k===1?0xffd88a:0x7affd8,.9));m.rotation.x=-Math.PI/2;m.position.y=.13;m.scale.setScalar(w.kind==='cat'?r:RD);mind.add(m);calmRings.push({m,t:-k*.12,r0:w.kind==='cat'?r:RD,grow:w.kind==='cat'?-(r-.4):.9+k*.5,life:1.4})}
    for(let k=0;k<26;k++){const a=k/26*TAU;puff(Math.cos(a)*RD,.4,Math.sin(a)*RD,k%2?0x7affd8:0xffd88a,.5,1.2,.6,1.2,.7,true)}
    if(w.kind==='cat'){const pb=SPH(.22,M(0xb8b0a8),Math.cos(ang)*(RD-.8),2.5,Math.sin(ang)*(RD-.8),mind);pb.scale.y*=.6;pebbles.push({m:pb,vy:0})}
    if(w.kind==='self'){const sh=new THREE.Mesh(new THREE.RingGeometry(.9,1.15,32,1,ang+Math.PI-1,2),MA(0xfff0c0,.9));sh.rotation.x=-Math.PI/2;sh.position.set(P.x,.6,P.z);sh.rotation.z=0;mind.add(sh);shields.push({m:sh,t:0});for(let k=0;k<14;k++)puff(P.x+rnd(-.6,.6),1,P.z+rnd(-.6,.6),0xffd88a,.4,1.0,1.5,1,.8,true)}
    if(w.kind==='bw'){const m=new THREE.Mesh(smoothG,MA(0xb8b8c0,.9));m.rotation.x=-Math.PI/2;m.position.y=.14;m.scale.setScalar(RD);mind.add(m);calmRings.push({m,t:0,r0:RD,grow:.4,life:1.2})}
    killWave();gapT=1.1;const dH=q===0?30:22;heat=Math.max(0,heat-dH);sndPiano(q===0);gestT=.6;okT=.3;
    if(q===0){perfects++;floatT(w.kind==='bw'?'회색지대 · PERFECT':w.kind==='cat'?'현실 크기로 · PERFECT':'자기연민 · PERFECT','#ffe9a0',P.x,2.8,P.z,2)}else{greats++;floatT('GOOD','#bff8e8',P.x,2.6,P.z,1.4)}
    if(heat<=0){calmCheck();sndHeal()}}
  function hurtP(txt,sx,sz,amt){if(inv>0||state!=='play')return;inv=1.3;hits++;gauge=Math.min(100,gauge+amt);fadeDmg=.45;shake=.25;sndHit();say(txt+' — 안전지대에서 숨을 골라요',2);P.stun=.35;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.8;P.z+=Math.sin(a)*.8;P.vx=P.vz=0;floatT('따끔!','#ff9ac0',P.x,2.5,P.z,1.4)}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.2;
    const an=nearAnchor();if(an){an.lit=true;an.lt=1;lits++;sndAnchor();gestT=.5;flashA=.15;floatT('✔ 사실 확인','#ffe9a0',an.x,2.8,an.z,1.6);setLab(an.lb,'"'+an.fact+'"','#fff0c0');FOGS.forEach(f=>{if(hyp(f.x-an.x,f.z-an.z)<4.2)f.clear=true});for(let k=0;k<16;k++)puff(an.x+rnd(-1.5,1.5),.3,an.z+rnd(-1.5,1.5),0xffe9a0,.4,1.3,1,1,.8,true);
      say(allLit()?'모든 현실 앵커 점등! '+(heat>0?'공명 링에서 왜곡을 진정시켜요':'코어 앞에서 K'):'안전지대가 펼쳐졌어요 — 이 안에서는 파동이 닿지 않아요',2.6);return}
    const th=nearThought();if(th){th.st='done';th.t=0;reframed++;reframes++;const o=th.s.material.map;th.s.material.map=thTex(th.good,true);o&&o.dispose();sndPiano(true);gestT=.6;okT=.25;floatT('인지 재구성!','#bff8e8',th.x,3.2,th.z,1.8);
      for(let k=0;k<12;k++)puff(th.x+rnd(-1,1),th.y,th.z+rnd(-.4,.4),pick([0x7affd8,0xffd88a,0xffffff]),.4,1.2,.6,1,.8,true);bflies.push(mkFly(th.x,th.y,th.z,pick([0xffd447,0xff8ab0,0x8ad8ff])));
      say(reframed>=3?'생각 재구성 완료! 나비가 코어의 열을 식혀요':'"'+th.bad+'" → "'+th.good+'"',2.6);return}
    if(nearChild()){child.st='follow';comforts++;sndPiano(true);gestT=.8;okT=.4;floatT('"네 잘못이 아니야"','#bfe0ff',child.x,2.6,child.z,2);setLab(child.lb,'내면 아이 · 함께 걷는 중','#ffe9a0');heat=Math.max(0,heat-10);for(let k=0;k<14;k++)puff(child.x+rnd(-.6,.6),.8,child.z+rnd(-.6,.6),0xffd88a,.4,1.2,1,1,.8,true);say('내면 아이가 손을 잡았어요 — 코어 곁까지 함께 가요',2.8);if(heat<=0)calmCheck();return}
    const dC=hyp(P.x,P.z);
    if(heat<=0&&dC<RD+1.2){const n=needs();if(n.length){sndTick();say('아직 남았어요: '+n.join(' · '),2.4);return}healStage();return}
    if(onBand()){const j=judge();if(j.q>=0){soothe(j.q);return}if(j.q===-1){mist++;mistimes++;sndMis();shake=.15;say(j.why+' (실수 +1)',2.2);floatT('엇박자','#ff9ac0',P.x,2.5,P.z,1.4);return}sndTick();say('링이 다가올 때까지 호흡을 골라요',1.4);return}
    if(inSafe(P.x,P.z)&&brCD<=0){breath={t:0};say('들이마셔요… 금빛 원에서 K를 떼요',3);return}
    sndTick();say(heat>0?'금빛 공명 링 위에 서서 타이밍에 K':'코어 앞으로 가서 K',1.6)}
  function kup(){if(!breath||state!=='play')return;const sc=.35+breath.t*.32;breath=null;
    if(sc>=1.18&&sc<=1.55){breaths++;brCD=2.2;gauge=Math.max(0,gauge-45);if(heat>0){heat=Math.max(0,heat-10);if(heat<=0)calmCheck()}sndPiano(true);okT=.4;floatT('깊은 호흡 · 평온','#bff8e8',P.x,2.8,P.z,1.8);for(let k=0;k<18;k++){const a=k/18*TAU;puff(P.x+Math.cos(a)*1.3,.4,P.z+Math.sin(a)*1.3,0x7affd8,.5,1.2,.8,1.2,.7,true)}say('호흡이 안정됐어요 — 과부하가 크게 내려갔어요',2)}
    else if(sc<1.18){brCD=.6;sndTick();say('조금 더 천천히, 끝까지 들이마셔요',1.8)}else{brCD=.6;sndTick();say('너무 오래 참았어요 — 금빛 원에서 떼요',1.8)}}
  function healStage(){heals++;state='heal';seqT=0;sndHeal();flashA=.9;punch=.4;shout('지금 여기, 당신은 안전합니다',3);
    for(let k=0;k<3;k++){const m=new THREE.Mesh(smoothG,MA(k%2?0xffd88a:0x7affd8,.9));m.rotation.x=-Math.PI/2;m.position.y=.15;m.scale.setScalar(1.5);mind.add(m);calmRings.push({m,t:-k*.25,r0:1.5,grow:14,life:2.2})}
    for(let k=0;k<40;k++){const a=rnd(0,TAU),r=rnd(1,10);puff(Math.cos(a)*r,.3,Math.sin(a)*r,pick([0xffd88a,0xff8ab0,0x7affd8]),.5,2,1.2,1,.8,true)}}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,greats,mistimes,overloads,hits,reframes,breaths,comforts,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>마음의 항해사 · 최우수 정신과 전문의<small>흑백논리 · 파국화 · 자기비난을 모두 따뜻한 물결로 바꿨습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>마음의 정원이 피어났어요</h2><p>${f<=1?'단 한 번의 엇박 없이 내담자의 리듬에 맞춰 걸었다. 마음을 읽는 최고의 전문의!':'흔들리는 순간에도 곁을 지키며 끝내 정원을 피워냈다. 믿음직한 정신과 전문의!'}</p><div class="rep"><b>상담 기록</b><br>재구성 PERFECT ${perfects} · GOOD ${greats} · 엇박자 ${mistimes}<br>현실 앵커 점등 ${lits}개 · 생각 재구성 ${reframes}개<br>깊은 호흡 ${breaths}회 · 내면 아이 ${comforts}번 안아 줌 · 치유 파동 ${heals}회<br>과부하 ${overloads}회 · 파동 피격 ${hits}회<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd88a">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;gauge=0;hp=0;hpT=0;perfects=greats=mistimes=overloads=hits=lits=heals=0;reframes=breaths=comforts=0;bflies.splice(0).forEach(b=>mind.remove(b.g));pcd=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));calmRings.splice(0).forEach(c=>mind.remove(c.m));shields.splice(0).forEach(c=>mind.remove(c.m));pebbles.splice(0).forEach(c=>mind.remove(c.m));
    FOGS.forEach(f=>{f.clear=false;f.a=1});garden.forEach(g=>{g.s=0;g.g.scale.setScalar(.001)});
    wrap.querySelectorAll('.slate').forEach(o=>o.remove());anchors.splice(0);ancAll.splice(0).forEach(g=>mind.remove(g));setupStage(0);state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    /* 연출 시퀀스 */
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('내담자','요즘엔… 전부 다 망한 것 같아요. 다 제 탓이고요.');else if(seqT>=3.2&&seqT<6)speak('나 (정신과 의사)','괜찮아요. 그 마음속을 함께 천천히 걸어 볼게요.');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;announce()}}
    else if(state==='heal'){seqT+=dt;if(seqT>3.2){if(stage<2){setupStage(stage+1);state='play'}else{state='bloom';seqT=0;shout('마음의 정원이 피어났어요',3)}}}
    else if(state==='bloom'){seqT+=dt;if(seqT>3.6)fadeE.style.opacity=Math.min(1,(seqT-3.6)/.8);if(seqT>4.5){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('내담자','선생님… 이제 조금 숨이 쉬어져요. 고맙습니다.');if(seqT>3.4)win()}
    /* 치유도 */
    hpT=(stage+(1-heat/100)*.55+anchors.filter(a=>a.lit).length/3*.3+(state==='heal'?.15:0))/3;if(state==='bloom'||state==='outro'||state==='win')hpT=1;hp+=(hpT-hp)*Math.min(1,dt*1.2);
    /* 심장박동 · 물방울 */
    if(AC&&(state==='play'||state==='heal'||state==='bloom')){beatT-=dt;if(beatT<=0){beatT=60/(100-hp*45)+(gauge>60?-.1:0);const v=.1*(1-hp*.75)+gauge*.0008;tone(62,44,.18,'sine',v);tone(58,40,.16,'sine',v*.7,.2)}if(hp>.25&&Math.random()<dt*hp*1.2)tone(rnd(1600,2400),rnd(2400,3000),.08,'sine',.025)}
    if(state==='play'){clock+=dt;const S=S_();
      /* 파동 */
      if(!wave&&heat>0){gapT-=dt;if(gapT<=0)spawnWave()}
      if(wave){const w=wave;
        if(w.kind==='bw'){w.r+=w.v*dt;w.rb-=w.v*dt;w.m.scale.setScalar(w.r);if(w.rb>.2){w.mb.scale.setScalar(w.rb);w.mb.visible=true}else w.mb.visible=false;if(w.r>RD+.85&&!w.done){w.done=true;heat=Math.min(100,heat+6);say('흑백 파동이 엇갈렸어요 — 다음엔 만나는 순간에 K',1.8)}if(w.r>12.5){killWave();gapT=1.2}}
        else if(w.kind==='cat'){if(!w.boom){w.t+=dt;w.r=R0+(RD-.45-R0)*Math.pow(w.t/2.3,2);if(w.r>RD+.75){w.boom=true;heat=Math.min(100,heat+6);sndWarn();say('걱정이 걷잡을 수 없이 부풀었어요! 안전지대로',2)}}else w.r+=9*dt;
          w.m.scale.setScalar(w.r);w.m.material.color.setHex(w.boom?0xff3a2a:0xff8a3a);w.fillM.scale.setScalar(w.r*.92);w.fillM.material.opacity=w.boom?.18:.1;if(w.r>13){killWave();gapT=1.2}}
        else{if(!w.back){w.s+=dt/1.9;w.r=R0+(RD+2.6-R0)*Math.sin(Math.min(1,w.s)*Math.PI/2);if(w.s>=1){w.back=true;w.s=0}}else{w.s+=dt/1.7;w.r=RD+2.6-(RD+2.6-R0)*Math.pow(Math.min(1,w.s),1.4);if(w.s>=1){heat=Math.min(100,heat+8);coreFlinch=.6;sndHit();say('자책이 스스로를 찔렀어요 — 되돌아올 때 금빛 링에서 K',2);killWave();gapT=1.3}}if(wave)w.m.scale.setScalar(w.r)}
        if(wave){const pd=hyp(P.x,P.z);const rs=[wave.r];if(wave.kind==='bw'&&wave.rb>.3)rs.push(wave.rb);rs.forEach((r,ix)=>{if(!wave.hit[ix]&&Math.abs(pd-r)<.4&&r>R0+.4&&!inSafe(P.x,P.z)&&!(onBand()&&Math.abs(r-RD)<1.0)){wave.hit[ix]=1;hurtP(wave.kind==='bw'?'흑백 파동에 스쳤어요':wave.kind==='cat'?'파국 파동에 휩쓸렸어요':'자책 파동에 찔렸어요',0,0,wave.boom?16:12)}})}}
      /* 소용돌이 */
      vorts.forEach((v,i)=>{v.a+=v.w*dt;const rr=6.4+2.6*Math.sin(clock*.35+v.ph);let x=Math.cos(v.a)*rr,z=Math.sin(v.a)*rr;anchors.forEach(a=>{if(!a.lit)return;const dx=x-a.x,dz=z-a.z,d=hyp(dx,dz);if(d<2.9&&d>1e-3){x=a.x+dx/d*2.9;z=a.z+dz/d*2.9}});v.x=x;v.z=z;v.g.position.set(x,0,z);v.d.rotation.z+=dt*4;v.c.rotation.y+=dt*5;
        if(Math.random()<dt*4)puff(x+rnd(-.5,.5),.4,z+rnd(-.5,.5),0x9a4aff,.4,1,1.2,1,.5,true);
        if(hyp(P.x-x,P.z-z)<.95&&!inSafe(P.x,P.z))hurtP('자책 소용돌이에 휘말렸어요',x,z,16)});
      /* 생각 풍선 */
      thoughts.forEach(o=>{if(o.st==='float'){o.a+=o.w*dt;const rr=7.2+2.2*Math.sin(clock*.25+o.ph);o.x=Math.cos(o.a)*rr;o.z=Math.sin(o.a)*rr;o.y=2+Math.sin(clock*1.3+o.ph)*.25}else{o.t+=dt;o.y+=dt*1.2;const op=Math.max(0,1-o.t/2.6);o.s.material.opacity=op;o.c.material.opacity=0}o.s.position.set(o.x,o.y,o.z);o.c.position.set(o.x,.9,o.z);if(o.st==='float')o.c.material.opacity=.6+.1*Math.sin(clock*2+o.ph)});
      for(let i=bflies.length-1;i>=0;i--){const b=bflies[i];b.t+=dt;const u=Math.min(1,b.t/1.8);b.g.position.set(lerp(b.x0,0,u),lerp(b.y0,2.6,u)+Math.sin(u*Math.PI)*2,lerp(b.z0,0,u));const fw=Math.sin(b.t*20)*.9;b.w1.rotation.y=fw;b.w2.rotation.y=-fw;b.g.rotation.y=Math.atan2(-b.x0,-b.z0);
        if(u>=1){mind.remove(b.g);bflies.splice(i,1);if(heat>0){heat=Math.max(0,heat-8);floatT('-8°','#bff8e8',0,4.2,0,1.4);if(heat<=0)calmCheck()}for(let k=0;k<8;k++)puff(rnd(-1,1),2.4,rnd(-1,1),0xffd88a,.4,1,1,1,.8,true)}}
      /* 내면 아이 */
      if(stage===2){if(child.st==='hide'){if(Math.random()<dt*2)puff(child.x+rnd(-.2,.2),1.0,child.z+rnd(-.2,.2),0x8ac8ff,.2,1.2,-.4,.2,.7,true)}else{const dx=P.x-child.x,dz=P.z-child.z,d=hyp(dx,dz);if(d>1.4){const sp=Math.min(6,(d-1.2)*3.5);child.x+=dx/d*sp*dt;child.z+=dz/d*sp*dt;child.hd=Math.atan2(dx,dz)}}child.g.position.set(child.x,0,child.z);child.g.rotation.y=child.hd}
      /* 호흡 */
      brCD=Math.max(0,brCD-dt);if(breath){breath.t+=dt;if(!inSafe(P.x,P.z)){breath=null;say('안전지대 안에서 호흡해요',1.6)}else if(.35+breath.t*.32>1.9){breath=null;brCD=.6;say('너무 오래 참았어요 — 금빛 원에서 떼요',1.8)}}
      /* 과부하 · 그라운딩 호흡 */
      if(inSafe(P.x,P.z))gauge=Math.max(0,gauge-dt*14);else gauge=Math.max(0,gauge-dt*1.2);
      if(gauge>=100){mist++;overloads++;gauge=50;shake=.4;fadeDmg=.6;flashA=.3;shout('과부하!',1.3);say('심리적 과부하 (실수 +1) — 빛나는 안전지대에서 숨을 골라요',2.6)}
      /* 안개 */
      FOGS.forEach(f=>{if(f.clear||hp>.8)f.a=Math.max(0,f.a-dt*.8)})}
    else if(state==='win'){winT+=dt}
    /* 효과 갱신 */
    for(let i=calmRings.length-1;i>=0;i--){const c=calmRings[i];c.t+=dt;if(c.t<0){c.m.visible=false;continue}c.m.visible=true;const u=c.t/c.life;c.m.scale.setScalar(Math.max(.05,c.r0+c.grow*(1-Math.pow(1-u,2))));c.m.material.opacity=.9*(1-u);if(u>=1){mind.remove(c.m);c.m.material.dispose();calmRings.splice(i,1)}}
    for(let i=shields.length-1;i>=0;i--){const c=shields[i];c.t+=dt;c.m.material.opacity=.9*(1-c.t/.9);c.m.scale.setScalar(1+c.t*.6);if(c.t>=.9){mind.remove(c.m);shields.splice(i,1)}}
    pebbles.forEach(p=>{if(p.m.position.y>.12){p.vy-=12*dt;p.m.position.y=Math.max(.12,p.m.position.y+p.vy*dt)}});
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    coreFlinch=Math.max(0,coreFlinch-dt);
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  let coreFlinch=0;
  function stepMove(dt){const [ix,iz,L2]=state==='play'||state==='heal'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);
    let slow=1;FOGS.forEach(f=>{if(f.a>.3&&hyp(f.x-P.x,f.z-P.z)<f.r&&!inSafe(P.x,P.z))slow=.6});const m=P.stun>0||breath?0:5.4*slow;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;const pr=hyp(P.x,P.z);if(pr>FR){P.x*=FR/pr;P.z*=FR/pr}if(pr<1.7+PR&&pr>1e-4){P.x*=(1.7+PR)/pr;P.z*=(1.7+PR)/pr}
    anchors.forEach(a=>{const dx=P.x-a.x,dz=P.z-a.z,d=hyp(dx,dz);if(d<.85+PR&&d>1e-4){P.x=a.x+dx/d*(.85+PR);P.z=a.z+dz/d*(.85+PR)}})}

  /* ---- 그리기 ---- */
  const cA=new THREE.Color(),cB=new THREE.Color();
  function draw(){
    const t=performance.now()/1000;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;mind.visible=!inRoom;
    /* 의사 캐릭터 */
    if(inRoom){meP.g.position.set(-1.55,.12,RZ+.2);meP.g.rotation.y=Math.PI/2;pShadow.visible=false;aura.visible=false;pose(meP,state==='outro'||state==='win'?'wave':'sit',t);if(client.p)pose(client.p,state==='outro'||state==='win'?'cheers':'sit',state==='outro'||state==='win'?t*3:t);
      if(room.userData.sand)room.userData.sand.scale.y=.6+.4*Math.abs(Math.sin(t*.3))}
    else{meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.visible=true;pShadow.position.set(P.x,.04,P.z);meP.g.visible=!(inv>0&&Math.floor(t*12)%2===0);aura.visible=true;aura.position.set(P.x,1,P.z);aura.material.opacity=inSafe(P.x,P.z)?.35+.1*Math.sin(t*3):0;
      if(child.p&&child.g.visible){const cm=child.st==='follow'&&hyp(P.x-child.x,P.z-child.z)>1.6;pose(child.p,state==='heal'||state==='bloom'?'cheers':child.st==='hide'?'flinch':cm?'run':'idle',child.st==='hide'?t*1.5:t*3)}child.gl.material.color.setHex(child.st==='hide'?0x8ac8ff:0xffd88a);
      brRing.visible=brTgt.visible=!!breath;if(breath){const sc=.35+breath.t*.32;brRing.scale.setScalar(sc);brRing.position.set(P.x,.12,P.z);brTgt.position.set(P.x,.11,P.z);const ok=sc>=1.18&&sc<=1.55;brRing.material.color.setHex(ok?0xffe9a0:0x7affd8);brTgt.material.opacity=ok?.9:.45}
      const mv=spd()>.5;if(breath)pose(meP,'pray',t*2);else if(state==='heal'||state==='bloom'||okT>0)pose(meP,'cheers',t*5);else if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,'aim',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1))}
    meP.g.visible=meP.g.visible||inRoom;
    /* 환경 변모 */
    cA.copy(BG0).lerp(BG1,hp);scene.background.copy(cA);scene.fog.color.copy(cA);scene.fog.near=inRoom?40:26+hp*10;
    hemiL.intensity=inRoom?1.0:.6+hp*.5;hemiL.color.setHex(inRoom?0xfff0e0:0xd8c8ff).lerp(cB.setHex(0xfff8e8),hp);
    floorM.color.copy(cA.setHex(0x3a3048)).lerp(cB.setHex(0x8ac86a),hp);edgeM.color.copy(cA.setHex(0xb88aff)).lerp(cB.setHex(0xffe9a0),hp);
    clouds.forEach(c=>{c.s.position.x+=c.v*.016;if(c.s.position.x>18)c.s.position.x=-18;c.s.material.opacity=.8*(1-hp)});
    isles.forEach(s=>{s.g.position.y+=Math.sin(t*.5+s.ph)*.003;s.top.material.color.copy(cA.setHex(0x5a4a6a)).lerp(cB.setHex(0x7ac85a),hp)});
    garden.forEach(g=>{const tg=clamp2((hp-g.th)*6,0,1);g.s+=(tg-g.s)*.06;g.g.scale.setScalar(Math.max(.001,g.s));if(!g.tree&&g.s>.5)g.g.rotation.z=Math.sin(t*1.5+g.ph)*.08});
    flies.forEach(f=>{f.g.visible=hp>.65&&!inRoom;if(!f.g.visible)return;f.a+=f.sp*.016;f.g.position.set(Math.cos(f.a)*f.r,f.h+Math.sin(t*2+f.r)*.3,Math.sin(f.a)*f.r);f.g.rotation.y=-f.a;const fw=Math.sin(t*18+f.r)*.9;f.w1.rotation.y=fw;f.w2.rotation.y=-fw});
    FOGS.forEach(f=>f.ss.forEach(s=>{s.s.material.opacity=.5*f.a;s.s.position.y=.7+Math.sin(t*.8+s.ph)*.2}));
    /* 코어 */
    const hk=heat/100;core.position.y=2.4+Math.sin(t*1.4)*.15;core.rotation.y+=.004+hk*.01;
    const S=S_();let col=S.col;if(S.kind==='bw')col=Math.sin(t*3)>0?0xff2a3a:0x221a2a;if(hk<=0)col=state==='heal'||state==='bloom'?0xffd88a:0x7affd8;
    cA.setHex(col);coreM.color.copy(cA);coreM.emissive.copy(cA).multiplyScalar(.25);coreG.material.color.copy(cA);
    const pul=1+Math.sin(t*(4+hk*6))*.05*(.3+hk)+coreFlinch*.25;coreB.scale.setScalar(pul*(S.kind==='cat'&&wave&&!wave.boom?1+wave.r*.04:1));
    spikes.forEach((s,i)=>{const l=.15+.85*hk;s.c.scale.set(1,l,1);s.c.position.copy(s.v).multiplyScalar(.95+.4*l+Math.sin(t*9+i)*.05*hk);s.c.material.color.copy(cA)});
    coreG.material.opacity=.35+.3*hk+(hk<=0?.3:0);
    setLab(coreLb,state==='heal'||state==='bloom'?'치유 완료 ✿':hk>0?S.name.split('· ')[1]+' '+Math.round(heat)+'°':(allLit()?'진정됨 · 코어 앞에서 K':'진정됨 · 앵커를 마저 켜요'),hk>0?'#ffb0c0':'#bff8e8');
    resR.children.forEach((m,i)=>{m.material.opacity=heat>0?.45+.35*Math.sin(t*3+i*.5):.15});resR.rotation.y=t*.1;
    /* 앵커 */
    anchors.forEach(a=>{a.lt=Math.max(0,a.lt-.016);a.cr.rotation.y+=.02;a.cr.position.y=1.0+Math.sin(t*2+a.x)*.1;a.cr.material.color.setHex(a.lit?0xffe08a:0x8a8494);a.cr.material.emissive.setHex(a.lit?0x7a5a10:0x000000);a.gl.material.opacity=a.lit?.7+.2*Math.sin(t*3):0;
      a.zone.material.opacity=a.lit?.13+.04*Math.sin(t*2):0;a.edge.material.opacity=a.lit?.5:0;a.zone.scale.setScalar(a.lit?1-a.lt*.8:1);
      if(!a.lit){const near=hyp(a.x-P.x,a.z-P.z)<1.75;setLab(a.lb,near?'K : 사실 확인':'현실 검증 앵커',near?'#fff0c0':'#c8c0d8')}});
    /* HUD */
    hpE.textContent='STAGE '+(stage+1)+' / 3';rtE.textContent='실수 '+mist;
    {const n=needs();midE.innerHTML=`<span>${S.name}</span><small>${heat>0?S.tip:(n.length?'남은 일: '+n.join(' · '):'모두 준비됐어요 — 코어 앞에서 K!')}</small>`}
    glU.style.width=gauge+'%';gl_.classList.toggle('hot',gauge>=70);glS.textContent='심리적 과부하 '+Math.round(gauge)+'%'+(gauge>=40?' · 안전지대에서 회복':'');
    grU.style.width=heat+'%';gr_.classList.toggle('calm',heat<=0);grS.textContent=heat>0?'왜곡 온도 '+Math.round(heat)+'°':'왜곡 진정 ✔';
    anchors.forEach((a,i)=>{if(ancI[i])ancI[i].className=a.lit?'on':''});thI.forEach((e,i)=>e.className=i<reframed?'on':'');chE.style.display=!inRoom&&stage===2?'':'none';{const ok=child.st==='follow';const tx=child.st==='hide'?'내면 아이 · 웅크림 (안개 속)':'내면 아이 · 함께 걷는 중';if(chB.textContent!==tx){chB.textContent=tx;chB.className=ok?'on':''}}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    /* 심박 ECG */
    {const W=ecg.width,H=ecg.height;eg.fillStyle='#0c0814';eg.fillRect(0,0,W,H);eg.strokeStyle='#2a1a3a';eg.lineWidth=1;for(let x=0;x<W;x+=20){eg.beginPath();eg.moveTo(x,0);eg.lineTo(x,H);eg.stroke()}
      const rate=(100-hp*45+gauge*.4)/60,amp=.5+gauge/150;eg.strokeStyle=gauge>60?'#ff6a9a':hp>.6?'#7affd8':'#d8a8ff';eg.shadowColor=eg.strokeStyle;eg.shadowBlur=6;eg.lineWidth=2.2;eg.beginPath();
      for(let x=0;x<W;x+=2){const ph=((x/W*2.2+t*rate)%1);let y=0;if(ph>.1&&ph<.14)y=-(ph-.1)*25*amp;else if(ph>=.14&&ph<.18)y=(1-(ph-.14)*25)*amp*-1+2*amp*((ph-.14)/.04);else if(ph>=.18&&ph<.22)y=amp*(1-(ph-.18)*25);else if(ph>.4&&ph<.55)y=-.18*Math.sin((ph-.4)/.15*Math.PI);y+=Math.sin(x*.3+t*12)*.03*(1-hp)*(1+gauge/50);const py=H*.55+y*H*.35;x?eg.lineTo(x,py):eg.moveTo(x,py)}eg.stroke();eg.shadowBlur=0;
      eg.fillStyle='#e8d8ff';eg.font='bold 12px "Noto Sans KR",sans-serif';eg.fillText('내담자 심박 '+Math.round(100-hp*45+gauge*.4)+' bpm',6,14)}
    const al=[];if(state==='play'){if(gauge>=70)al.push('마음이 버거워요 — 빛나는 안전지대로!');if(wave&&wave.boom)al.push('걱정이 폭주해요 — 안전지대로 피해요')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const an=nearAnchor(),th=nearThought();if(breath){const sc=.35+breath.t*.32;pr=sc<1.18?'들숨… 천천히':sc<=1.55?'지금 K에서 손을 떼요 — 날숨':'너무 길어요!'}else if(an)pr='K : 현실 검증 앵커 점등';else if(th)pr='K : 생각 재구성 — "'+th.bad+'"';else if(nearChild())pr='K : 내면 아이에게 다가가기';else if(heat<=0&&hyp(P.x,P.z)<RD+1.2)pr=needs().length?'남은 일: '+needs().join(' · '):'K : 치유 파동 — "지금 여기, 당신은 안전합니다"';else if(inSafe(P.x,P.z)&&gauge>15&&!onBand())pr='안전지대 : K를 꾹 눌러 깊은 호흡';else if(onBand()&&heat>0)pr=S.kind==='bw'?'두 링이 금빛 링에서 만날 때 K':S.kind==='cat'?'걱정 링이 금빛 링에 닿기 직전 K':(wave&&wave.back?'돌아오는 링이 금빛 링을 지날 때 K!':'링이 되돌아올 때를 기다려요')}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=inRoom?'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(60,30,10,.35) 100%)':gauge>=60?`radial-gradient(circle,rgba(0,0,0,0) 45%,rgba(120,20,80,${(gauge-60)/70}) 100%)`:`radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(20,10,40,${.55*(1-hp)}) 100%)`;
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3,3.1-k*.5,RZ+7.6-k*2.2);cam.lookAt(0,1.0,RZ-.3)}
    else if(state==='bloom'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*6*k,16+k*2,12-k*1);cam.lookAt(0,1,0)}
    else{const cx=clamp2(P.x*.5,-5,5),cz=clamp2(P.z*.42,-3.5,3.8);cam.position.set(sx+cx,16.5-punch*1.2+sy,cz+11.4-punch*.8);cam.lookAt(cx,0,cz+.2)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[정신과 의사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__psDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),anchors,vorts,FOGS,judge,onBand,thoughts,child,get reframed(){return reframed},get breath(){return breath},
    get wave(){return wave},get state(){return state},set state(v){state=v},get stage(){return stage},get heat(){return heat},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},set inv(v){inv=v},get hp(){return hp},
    get stats(){return{perfects,greats,mistimes,overloads,hits,lits,heals,reframes,breaths,comforts}}};
  rdFont();
  overlay(`<h2 class="howh">🫧 마음속 산책</h2><p>내담자의 마음에 가시 돋친 생각이 자랐다.<br>함께 걸으며 덩어리 셋을 달래라!</p><p>W A S D 걷기 · K 생각 바꾸기 / 파동에 맞춰 누르기<br>지치면 안전지대에서 K를 꾹 눌러 숨을 골라라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_psy={title:'정신과 의사 게임',run};
})();
