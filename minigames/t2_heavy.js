/* ===== 건축·정비 게임 — 굴삭기 '하중 중심 & 지반 다짐' 밸런스: 웅덩이 메우기 & 전복 방지 (직업별 미니게임 · 건축·정비) =====
 * 건축 현장. 연약 지반 웅덩이 4곳을 흙으로 메우고, 진동 다짐으로 굳혀 기초 공사 안정도 100%를 만든다.
 * W A S D : 굴삭기 주행·선회 (묵직한 관성, 흙을 많이 실을수록 느리고 잘 기운다)
 * K       : ① 흙더미 위 = 버킷으로 퍼 담기(최대 3단) ② 웅덩이 옆 = 흙 쏟기 ③ 채운 웅덩이 위 = 타이밍 링에 맞춰 진동 다짐
 *           ④ 기울기 경고(붉은 링) 중 = 카운터 밸런스(균형 보정, 최우선)
 * 시간 제한 없음, 점프 없음. 실수 = 전복 · 낙석 피격 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=13.2,BZ0=7.6,VR=1.0;
const CSS=`#mgHv{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgHv canvas.main{display:block;width:100%;height:100%}
#mgHv .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgHv .hud b{font-size:20px;white-space:nowrap}
#mgHv .hud .mid{text-align:center;font-size:17px}
#mgHv .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgHv .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgHv .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgHv .bar.f i{background:#7ed957}


#mgHv .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgHv .msg.on{opacity:1}
#mgHv .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgHv .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgHv .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgHv .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgHv .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgHv .ov b{font-weight:800;color:#fff3b0}
#mgHv .ov .keys{font-size:15px;color:#ffe9a8}
#mgHv .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgHv .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgHv .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgHv .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgHv .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgHv .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgHv .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgHv .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgHv .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgHv .ic ul.rl li.w{border-left-color:#ff5a48}
#mgHv .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgHv .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgHv .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgHv .ov{padding:20px 16px 44px}#mgHv .ic{gap:10px;padding:26px 22px 22px}#mgHv .ic h2{font-size:34px}#mgHv .ic p.lead{font-size:18px;line-height:1.4}#mgHv .ic ul.rl{gap:6px}#mgHv .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgHv .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgHv .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgHv .ic h2{font-size:36px}#mgHv .ic ul.rl li{font-size:16px}}
#mgHv .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgHv .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgHv .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgHv .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgHv .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgHv .bar{height:5px;margin-top:2px}#mgHv .hud b{font-size:16px}}
@media (pointer:coarse){#mgHv .stick{display:block}#mgHv .btn{display:flex}}







#mgHv canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgHv .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHv .radio.on{opacity:1}
#mgHv .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgHv .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgHv .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgHv .radio{top:36px;font-size:11.5px}#mgHv canvas.map{top:34px;width:90px;height:58px}#mgHv .hud b{font-size:16px}}

#mgHv .ov{background:rgba(6,10,6,.94)}
#mgHv .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgHv .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgHv .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgHv .ic ul.rl li b{color:#ffe27a}
#mgHv .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgHv .ic p.lead{font-size:20px}#mgHv .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgHv .ic ul.rl li{font-size:16px}}
#mgHv canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgHv .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHv .fade.on{opacity:.85}
#mgHv .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgHv .bigmsg.on{opacity:1;transform:scale(1)}
#mgHv .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgHv .gauge.on{display:block}
#mgHv .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgHv .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgHv .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgHv .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgHv .msg{font-size:28px;color:#fff}
#mgHv .hud b{font-size:22px}
@media (max-width:600px){#mgHv .bigmsg{font-size:44px}}
`;
const CSS2=`#mgHv{background:#1a1610}
#mgHv .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgHv .gbar.l{left:10px}#mgHv .gbar.r{right:10px;text-align:right}
#mgHv .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgHv .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .3s}
#mgHv .gbar.r u{background:linear-gradient(90deg,#9aa0a8,#e8ecf0);margin-left:auto}
#mgHv .tilt{position:absolute;left:10px;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgHv .tilt div{position:relative;height:14px;border-radius:7px;margin-top:2px;border:2px solid #fff8;background:linear-gradient(90deg,#ff3a2a 0,#ffb03a 18%,#3ae08a 38%,#3ae08a 62%,#ffb03a 82%,#ff3a2a 100%)}
#mgHv .tilt b{position:absolute;top:-5px;width:6px;height:20px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 6px #000}
#mgHv .tilt.hot div{animation:hot .25s infinite alternate}@keyframes hot{to{box-shadow:0 0 14px #ff3a2a}}
#mgHv .load{position:absolute;left:10px;top:76px;display:flex;gap:5px;align-items:center;pointer-events:none;font:800 13px 'Noto Sans KR';color:#fff;text-shadow:0 1px 3px #000}#mgHv .load i{width:22px;height:22px;border-radius:5px;border:2px solid #fff8;background:#0008}#mgHv .load i.on{background:#a0703a;border-color:#ffd08a}
#mgHv .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgHv .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgHv .alert.on{opacity:1}
#mgHv .slate{position:absolute;left:50%;top:78%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#fff6d8;border:4px solid #f2b81a;border-radius:12px;color:#3a2a00;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgHv .slate div{padding:20px 10px}#mgHv .slate small{display:block;font-size:15px;color:#a07000;margin-top:6px}
#mgHv .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#2a2410;border:2px solid #f2b81a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgHv .rep b{color:#ffd447}
#mgHv.job .tilt,#mgHv.job .load,#mgHv.job .gbar,#mgHv.job .prompt,#mgHv.job .alert,#mgHv.job .rsbtn{display:none!important}
#mgHv.job .slate{top:42%}
#mgHv.job .hud .mid{max-width:56%;background:rgba(10,14,28,.72);border-radius:12px;padding:5px 12px}
#mgHv.job .msg{top:24%}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgHvCss')){const s=document.createElement('style');s.id='mgHvCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgHv';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=canvasTex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a8ad0');gr.addColorStop(.6,'#a8cce8');gr.addColorStop(1,'#e8eef0');g.fillStyle=gr;g.fillRect(0,0,w,h)});scene.fog=new THREE.Fog(0xc8dcea,48,100);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xfff4e0,0x6a5a40,.92));const sun=new THREE.DirectionalLight(0xffe8c0,.85);sun.position.set(-6,16,8);scene.add(sun);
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
  const sndScoop=()=>{noise(.35,700,1,'lowpass',.14);tone(140,90,.25,'square',.04)};
  const sndDump=()=>{noise(.6,500,1,'lowpass',.2);noise(.4,1800,1,'bandpass',.05,.15)};
  const sndThump=()=>{tone(70,35,.45,'sine',.3);noise(.3,250,1,'lowpass',.3)};
  const sndMiss=()=>tone(300,220,.15,'triangle',.06);
  const sndBal=()=>{tone(300,600,.2,'square',.05);tone(900,900,.1,'sine',.06,.12)};
  const sndHit=()=>{tone(180,80,.3,'sawtooth',.11);noise(.15,600,1,'lowpass',.2)};
  const sndCrash=()=>{noise(.9,400,1,'lowpass',.35);tone(110,40,.7,'sawtooth',.14)};
  const sndWarn=()=>{tone(880,880,.06,'square',.03);tone(880,880,.06,'square',.03,.1)};
  const sndBeep=()=>tone(1100,1100,.08,'square',.025);
  const sndDone=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,f,.45,'triangle',.11,i*.08))};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130))};

  /* ---- 연기 · 먼지 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.5,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op){if(puffs.length>140)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.7}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.7})}
  const rings=[];
  /* ---- 건축 현장 ---- */
  const dirtT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#9a7a52';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){const c=rnd(-24,24);g.fillStyle=`rgba(${120+c},${92+c},${60+c},.5)`;g.fillRect(rnd(0,w),rnd(0,h),rnd(2,6),rnd(2,6))}
    for(let k=0;k<3;k++){const y0=rnd(60,450);g.strokeStyle='rgba(60,44,26,.35)';g.lineWidth=10;g.setLineDash([12,8]);g.beginPath();g.moveTo(0,y0);g.bezierCurveTo(170,y0+rnd(-80,80),340,y0+rnd(-80,80),512,y0+rnd(-40,40));g.stroke();g.beginPath();g.moveTo(0,y0+26);g.bezierCurveTo(170,y0+26+rnd(-80,80),340,y0+26+rnd(-80,80),512,y0+26+rnd(-40,40));g.stroke()}g.setLineDash([])});
  dirtT.wrapS=dirtT.wrapT=THREE.RepeatWrapping;dirtT.repeat.set(3,2);
  flat(new THREE.PlaneGeometry(29,17.6),M(0xffffff,{map:dirtT}),0,0,0);
  flat(new THREE.PlaneGeometry(90,70),M(0x6a8a4a),0,-.05,0);
  /* 펜스 */
  const fenceT=canvasTex(256,64,(g,w,h)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,w,h);g.fillStyle='#ff7a1a';for(let x=-64;x<w;x+=48){g.beginPath();g.moveTo(x,h);g.lineTo(x+24,h);g.lineTo(x+64,0);g.lineTo(x+40,0);g.fill()}g.fillStyle='#1a2a4a';g.fillRect(0,0,w,8);g.fillRect(0,h-8,w,8)});fenceT.wrapS=THREE.RepeatWrapping;
  {const mk_=(w,x,z,ry)=>{const t=fenceT.clone();t.wrapS=THREE.RepeatWrapping;t.repeat.set(w/3,1);t.needsUpdate=true;const m=BX(w,1.1,.1,M(0xffffff,{map:t}),x,.55,z);m.rotation.y=ry||0;for(let i=0;i<=w/2.5;i++){const px=-w/2+i*2.5;const v=new THREE.Vector3(px,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),ry||0);CY(.05,.05,1.3,M(0x8a8a90),x+v.x,.65,z+v.z,null,6)}};
    mk_(29.4,0,-8.9);mk_(12,-8.7,8.9);mk_(12,8.7,8.9);mk_(17.8,-14.6,0,Math.PI/2);mk_(17.8,14.6,0,Math.PI/2)}
  /* 타워 크레인 */
  {const g=new THREE.Group();g.position.set(-11,0,-11.5);scene.add(g);const Y=M(0xf2b81a);for(let i=0;i<8;i++){[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(([x,z])=>BX(.1,1.6,.1,Y,x,.8+i*1.6,z,g));BX(.9,.08,.9,Y,0,1.6+i*1.6,0,g)}BX(14,.4,.5,Y,4,13,0,g);BX(3,.6,.7,M(0x5a5a60),-3,12.7,0,g);BX(1,.9,1,M(0x2a3a5a),0,12.4,.6,g);CY(.02,.02,5,M(0x333333),8,10.5,0,g,4);BX(.6,.3,.6,M(0x5a5a60),8,8,0,g)}
  /* 현장 사무소 */
  {const g=new THREE.Group();g.position.set(10.5,0,-11);scene.add(g);BX(5,2.4,2.4,M(0x3a6aa0),0,1.2,0,g);for(let i=0;i<3;i++)BX(.9,.7,.05,MB(0xbfe0ff),-1.5+i*1.5,1.4,1.22,g);const s=new THREE.Mesh(new THREE.PlaneGeometry(3,.5),MB(0xffffff,{map:canvasTex(300,50,(gg,w,h)=>{gg.fillStyle='#fff';gg.fillRect(0,0,w,h);gg.fillStyle='#1a2a4a';gg.font='400 34px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText('현장 사무소 · 안전제일',w/2,38)})}));s.position.set(0,2.15,1.22);g.add(s)}
  /* 배수로 */
  flat(new THREE.PlaneGeometry(29,.6),M(0x4a5058),0,.02,8.1);flat(new THREE.PlaneGeometry(29,.3),M(0x3a6a8a),0,.03,8.1);
  /* 장애물 : 철근 더미 · 자재 */
  const OBS=[];
  const brickT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#d8d0c0';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=-1;x<4;x++){g.fillStyle=`rgb(${150+rnd(-20,20)|0},${60+rnd(-10,10)|0},${40+rnd(-8,8)|0})`;g.fillRect(x*36+(y%2)*18+2,y*16+2,32,12)}});
  function rebar(x,z,w,d,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);BX(w,.15,d,M(0x6a4a2a),0,.08,0,g);for(let i=0;i<9;i++){const r=CY(.05,.05,w*.95,M(0x8a4a2a),0,.22+Math.floor(i/3)*.1,-d/2+.15+(i%3)*(d-.3)/2,g,6);r.rotation.z=Math.PI/2}const rw=ry?d:w,rd=ry?w:d;OBS.push({x,z,w:rw,d:rd})}
  function pallet(x,z,k){BX(1.3,.16,1.3,M(0x8a6a3a),x,.08,z);for(let i=0;i<3;i++)BX(1.3,.05,.18,M(0x6a4a2a),x,.18,z-.5+i*.5);
    if(k===0){for(let l=0;l<4;l++)for(let a=0;a<2;a++)for(let b=0;b<3;b++){const sw=l%2;const bx=BX(sw?.36:.58,.17,sw?.58:.36,M(l%2?0xc8a870:0xb8985e),x+(sw?-.4+b*.4:-.3+a*.6),.3+l*.18,z+(sw?-.3+a*.6:-.4+b*.4));}const tg=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.3),MB(0xffffff,{map:canvasTex(128,40,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);g.fillStyle='#c8281a';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('시멘트 40kg',w/2,30)})}));tg.position.set(x,.75,z+.66);scene.add(tg)}
    else if(k===1){BX(1.15,.9,1.15,M(0xffffff,{map:brickT}),x,.65,z)}
    else{const cm=M(0x9a9a94),dk=M(0x3a3a38);[[-.33,.5],[.33,.5],[0,1.05]].forEach(([pz,py])=>{const c=CY(.32,.32,1.2,cm,x,py,z+pz,null,16);c.rotation.z=Math.PI/2;[-1,1].forEach(sd=>{const e=new THREE.Mesh(new THREE.CircleGeometry(.22,16),dk);e.position.set(x+sd*.61,py,z+pz);e.rotation.y=sd*Math.PI/2;scene.add(e)})})}
    OBS.push({x,z,w:1.3,d:1.3})}
  rebar(1.5,-.2,3.2,1.0);rebar(-5.5,-0.5,2.6,1.0,Math.PI/2);pallet(4.5,6.6,0);pallet(-8.2,6.6,1);pallet(12.4,6.4,2);
  for(let i=0;i<10;i++){const x=pick([-1,1])*rnd(2,13),z=pick([-1,1])*rnd(6.8,7.6);const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.03,.22,.55,M(0xff6a1a),0,.28,0,g,10);CY(.12,.14,.08,M(0xffffff),0,.34,0,g,10)}

  /* ---- 주변 : 도로 · 아파트 · 공사 중 건물 · 나무 ---- */
  const aptT=canvasTex(128,256,(g,w,h)=>{g.fillStyle='#e4e0d8';g.fillRect(0,0,w,h);for(let y=0;y<8;y++){g.fillStyle='#cfc8bc';g.fillRect(0,y*32+27,w,5);for(let x=0;x<4;x++){g.fillStyle=Math.random()<.25?'#ffe9a8':'#7a98b8';g.fillRect(8+x*30,y*32+6,20,18)}}});
  function apt(x,z,w,h,d,col){const t=aptT.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/4,h/8);t.needsUpdate=true;BX(w,h,d,M(col||0xffffff,{map:t}),x,h/2,z);BX(w+.3,.4,d+.3,M(0x8a8a90),x,h+.2,z);BX(1.4,1.2,1.4,M(0x9a9aa0),x+w*.25,h+.9,z)}
  apt(-25,-21,8,19,6);apt(-15.5,-25,7,25,6,0xf4ece0);apt(21,-22,9,21,6);apt(30,-12,6,15,6,0xf0e8f0);apt(-32,-9,6,13,6);apt(12,-28,7,28,6,0xe8f0f4);
  {const g=new THREE.Group();g.position.set(1,0,-16.5);scene.add(g);const cg=M(0xa8a8a2);
    for(let f=0;f<6;f++){BX(12.4,.3,6,cg,0,f*3+.15,0,g);if(f<5)for(let i=0;i<5;i++)for(let j=0;j<2;j++)BX(.4,3,.4,cg,-5.8+i*2.9,f*3+1.65,-2.6+j*5.2,g)}
    for(let i=0;i<14;i++)CY(.03,.03,.9,M(0x8a4a2a),-5.5+i*.85,18.2,2.6,g,4);
    const pm=M(0xc8c8cc);for(let i=0;i<10;i++)CY(.05,.05,16,pm,-6.4+i*1.42,8,3.4,g,5);for(let j=0;j<11;j++){const h_=CY(.05,.05,13,pm,0,.8+j*1.5,3.4,g,5);h_.rotation.z=Math.PI/2}
    const net=new THREE.Mesh(new THREE.PlaneGeometry(13,7),new THREE.MeshLambertMaterial({color:0x2a8a4a,transparent:true,opacity:.7,side:THREE.DoubleSide}));net.position.set(0,12,3.55);g.add(net);
    const bn=new THREE.Mesh(new THREE.PlaneGeometry(6,1),MB(0xffffff,{map:canvasTex(384,64,(gg,w,h)=>{gg.fillStyle='#1a4aa0';gg.fillRect(0,0,w,h);gg.fillStyle='#fff';gg.font='400 40px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText('인생건설 · 마을센터 신축공사',w/2,46)})}));bn.position.set(0,6.4,3.6);g.add(bn)}
  flat(new THREE.PlaneGeometry(120,4.2),M(0x4a4c52),0,-.03,12.6);for(let i=-14;i<=14;i++)flat(new THREE.PlaneGeometry(1.6,.15),MB(0xf0e8c0),i*3.2,-.02,12.6);flat(new THREE.PlaneGeometry(120,1.4),M(0xb8b0a4),0,-.025,15.4);
  function tree(x,z,s){s=s||1;CY(.12*s,.16*s,1.2*s,M(0x6a4a2a),x,.6*s,z,null,6);const c=M(pick([0x3a7a3a,0x4a8a3a,0x2f6a34]));SPH(.9*s,c,x,1.7*s,z);SPH(.65*s,c,x+.3*s,2.3*s,z-.1*s)}
  for(let i=-5;i<=5;i++)tree(i*5.2+rnd(-.6,.6),16.6+rnd(-.3,.3),rnd(.9,1.2));for(let i=0;i<7;i++){tree(-21.5+rnd(-1,1),-9+i*3.2,rnd(.9,1.3));tree(22+rnd(-1,1),-9+i*3.2,rnd(.9,1.3))}
  /* 출입구 */
  [-2.8,2.8].forEach(x=>{BX(.3,2.6,.3,M(0x2a4a8a),x,1.3,8.9)});{const sg=new THREE.Mesh(new THREE.PlaneGeometry(5.9,.7),MB(0xffffff,{map:canvasTex(384,48,(g,w,h)=>{g.fillStyle='#2a4a8a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='400 32px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText('공사 차량 출입구 · 안전제일',w/2,36)})}));sg.position.set(0,2.45,9.06);scene.add(sg)}
  for(let i=0;i<6;i++){const x=(i<3?-1:1)*(3.6+(i%3)*1.1);BX(1,.8,.4,M(i%2?0xffffff:0xe8281a),x,.4,9.8)}
  /* 덤프트럭 · 레미콘 · 컨테이너 · 화장실 · 조명탑 */
  function dumpTruck(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
    BX(1.9,.35,5.2,M(0x2a2a2e),0,.75,0,g);BX(2.1,1.5,1.5,M(0xe85a1a),0,1.55,1.9,g);BX(1.9,.6,.06,MA(0x9ad0ff,.7),0,1.9,2.66,g);BX(2.15,.25,.1,M(0x9a9aa0),0,.9,2.66,g);
    const bed=new THREE.Group();bed.position.set(0,1.0,-.7);g.add(bed);BX(2.2,.12,3.4,M(0xb84a14),0,0,0,bed);[-1,1].forEach(sd=>BX(.1,1,3.4,M(0xc85a1a),sd*1.05,.5,0,bed));BX(2.2,1,.1,M(0xc85a1a),0,.5,-1.65,bed);BX(2.2,1.15,.1,M(0xc85a1a),0,.57,1.65,bed);
    const d=SPH(1.1,M(0x7a5a32),0,.85,0,bed);d.scale.multiply(new THREE.Vector3(.92,.42,1.4));
    [1.8,-1.2,-2.1].forEach(wz=>[-1,1].forEach(sd=>{const w=CY(.48,.48,.4,M(0x1a1a1a),sd*.95,.48,wz,g,14);w.rotation.z=Math.PI/2;const hc=CY(.22,.22,.42,M(0x9a9aa0),sd*.95,.48,wz,g,10);hc.rotation.z=Math.PI/2}));
    BX(.4,.2,.06,MB(0xfff6d0),-.7,1.0,2.67,g);BX(.4,.2,.06,MB(0xfff6d0),.7,1.0,2.67,g);return g}
  dumpTruck(-18.6,2.2,0);
  const mixDrum=(()=>{const g=new THREE.Group();g.position.set(18.6,0,-1.2);g.rotation.y=Math.PI;scene.add(g);
    BX(1.9,.35,5.4,M(0x2a2a2e),0,.75,0,g);BX(2.1,1.5,1.4,M(0xf4f4f0),0,1.55,2.0,g);BX(1.9,.6,.06,MA(0x9ad0ff,.7),0,1.9,2.71,g);BX(2.12,.3,1.42,M(0x2a6ad8),0,.95,2.0,g);
    [2,-.8,-1.9].forEach(wz=>[-1,1].forEach(sd=>{const w=CY(.48,.48,.4,M(0x1a1a1a),sd*.95,.48,wz,g,14);w.rotation.z=Math.PI/2}));
    const dg=new THREE.Group();dg.position.set(0,2.1,-.6);dg.rotation.x=Math.PI/2+.22;g.add(dg);const dr=new THREE.Group();dg.add(dr);
    CY(.75,1.05,2.0,M(0xeeeef0),0,-.2,0,dr,16);CY(1.05,.55,1.3,M(0xeeeef0),0,1.45,0,dr,16);CY(1.07,1.07,.22,M(0xff7a1a),0,.7,0,dr,16);
    for(let i=0;i<6;i++){const a=i/6*6.283;BX(.12,1.6,.12,M(0x2a6ad8),Math.cos(a)*.95,0,Math.sin(a)*.95,dr)}return dr})();
  const cntT=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,0,3,h)}});
  [[18.6,1.2,-7.6,0x2a6aa8,0],[18.9,3.6,-7.4,0xc8402a,.08]].forEach(([x,y,z,c,r])=>{const m=BX(5.8,2.4,2.4,M(c,{map:cntT}),x,y,z);m.rotation.y=Math.PI/2+r});
  [-18.4,-17.2].forEach((x,i)=>{BX(1.0,2.2,1.0,M(0x2a6ad8),x,1.1,8.2);BX(1.1,.12,1.1,M(0xe8e8e8),x,2.26,8.2);BX(.7,1.7,.04,M(0xf0f0f0),x,1.0,8.72)});
  const flood=[];[[-13.9,-8.3],[13.9,-8.3],[-13.9,8.3],[13.9,8.3]].forEach(([x,z])=>{CY(.08,.12,6,M(0x8a8a90),x,3,z,null,6);const pn=BX(1.2,.6,.2,M(0x3a3a40),x,6.1,z);pn.lookAt(0,0,0);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xfff2c0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.55}));gl.scale.set(1.8,1.8,1);gl.position.set(x*.98,6.1,z*.98);scene.add(gl);flood.push(gl)});
  for(let i=0;i<8;i++){const sb=SPH(.3,M(0xc8b890),-13.9+(i%4)*.55,.15+Math.floor(i/4)*.25,3.5,null);sb.scale.multiply(new THREE.Vector3(1,.45,.7))}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'건축·정비',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  function helmet(p,col){if(!p||!p.head||p.costume)return;const m=M(col||0xffd21a);const d=new THREE.Mesh(new THREE.SphereGeometry(.44,16,10,0,6.283,0,1.6),m);d.position.y=.55;d.scale.y=.85;p.head.add(d);CY(.5,.5,.05,m,0,.55,.06,p.head,18);BX(.09,.1,.7,m,0,.93,0,p.head)}
  helmet(meP,0xffffff);
  const WK=[];[[1.6,9.9,0,'wave',0xff7a1a],[12.6,-9.7,0,'idle',0xffffff],[-16.4,4.8,.8,'idle',0xffd21a],[16.3,3.4,-.8,'idle',0xffd21a],[-6,-9.8,0,'idle',0xffd21a]].forEach(([x,z,ry,ps,hc],i)=>{const p=mk({male:i!==1,age:28+i*6,costume:'건축·정비',noProp:true});if(!p)return;p.g.position.set(x,0,z);p.g.rotation.y=ry;scene.add(p.g);helmet(p,hc);WK.push({p,ps,ph:i*.7})});
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  /* ---- 굴삭기 ---- */
  const veh=new THREE.Group();scene.add(veh);const body=new THREE.Group();veh.add(body);
  const YEL=M(0xf2b81a),DK=M(0x2a2a2e),GR=M(0x4a4a52);
  const treadT=canvasTex(32,64,(g,w,h)=>{g.fillStyle='#1e1e22';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){g.fillStyle='#4a4a52';g.fillRect(0,y,w,6);g.fillStyle='#0e0e10';g.fillRect(0,y+6,w,2)}});
  const trM=[0,1].map(()=>{const t=treadT.clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,5);t.needsUpdate=true;return M(0xffffff,{map:t})});
  [-1,1].forEach(sd=>{BX(.5,.48,2.4,trM[sd<0?0:1],sd*.82,.24,0,body);BX(.06,.26,1.9,M(0xf2b81a),sd*1.08,.26,0,body);for(let i=0;i<4;i++){const w=CY(.2,.2,.52,GR,sd*.82,.24,-.85+i*.57,body,10);w.rotation.z=Math.PI/2}});
  BX(1.2,.18,1.8,GR,0,.52,0,body);
  const upper=new THREE.Group();upper.position.y=.62;body.add(upper);
  BX(1.9,.75,1.9,YEL,0,.42,-.1,upper);BX(1.9,.6,.55,M(0x3a3a40),0,.5,-1.15,upper);BX(.12,.5,.12,DK,.6,1.0,-.9,upper);
  BX(.85,.95,.9,M(0xe8a810),-.48,1.27,.25,upper);const glass=BX(.78,.6,.05,MA(0x9ad0ff,.45),-.48,1.38,.71,upper);BX(.05,.6,.8,MA(0x9ad0ff,.35),-.92,1.38,.25,upper);
  const seat=new THREE.Group();seat.position.set(-.48,.84,.22);upper.add(seat);seat.add(meP.g);meP.g.scale.multiplyScalar(.62);
  const stripe=canvasTex(128,32,(g,w,h)=>{for(let x=-32;x<w;x+=32){g.fillStyle='#111';g.fillRect(0,0,w,h);}for(let x=-32;x<w+32;x+=32){g.fillStyle='#f2c81a';g.beginPath();g.moveTo(x,h);g.lineTo(x+16,h);g.lineTo(x+32,0);g.lineTo(x+16,0);g.fill()}});
  BX(1.92,.12,.05,MB(0xffffff,{map:stripe}),0,.12,.86,upper);
  const boom=new THREE.Group();boom.position.set(.35,.75,.75);upper.add(boom);BX(.26,.3,2.0,YEL,0,0,1.0,boom);CY(.06,.06,1.6,M(0xbababa),.0,.25,.7,boom,6).rotation.x=Math.PI/2-.15;CY(.09,.09,.9,M(0x3a3a40),.0,.25,.25,boom,8).rotation.x=Math.PI/2-.15;CY(.05,.05,1.1,M(0xbababa),0,.3,1.5,boom,6).rotation.x=Math.PI/2+.25;
  const stick=new THREE.Group();stick.position.set(0,0,2.0);boom.add(stick);BX(.2,.24,1.5,YEL,0,0,.75,stick);
  const bucket=new THREE.Group();bucket.position.set(0,0,1.5);stick.add(bucket);BX(.75,.45,.5,M(0x555560),0,-.1,.2,bucket);for(let i=0;i<4;i++)BX(.08,.15,.12,M(0x888890),-.27+i*.18,-.38,.42,bucket);
  const dirtIn=SPH(.32,M(0x7a5a32),0,.12,.2,bucket);dirtIn.visible=false;
  const vShadow=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.8),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));vShadow.rotation.x=-Math.PI/2;scene.add(vShadow);
  const tiltRing=flat(new THREE.RingGeometry(1.7,1.95,48),MA(0x3ae08a,.0),0,.06,0);
  const beacon=SPH(.09,MB(0xff8a1a),.6,1.62,-.9,upper);
  const bGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xff9a2a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));bGlow.scale.set(1.1,1.1,1);bGlow.position.set(.6,1.62,-.9);upper.add(bGlow);
  [-.7,-.26].forEach(x=>{SPH(.07,MB(0xfff6d0),x,1.66,.72,upper);const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xfff0c0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.6}));hg.scale.set(.5,.5,1);hg.position.set(x,1.66,.78);upper.add(hg)});
  {const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.36),MB(0xffffff,{map:canvasTex(256,64,(g,w,h)=>{g.fillStyle='#f2b81a';g.fillRect(0,0,w,h);g.fillStyle='#1a1a1a';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('VL-220  인생중기',w/2,44)})}));pl.position.set(.955,.5,-.2);pl.rotation.y=Math.PI/2;upper.add(pl)}
  const exhaust=new THREE.Object3D();exhaust.position.set(.6,1.3,-.9);upper.add(exhaust);
  const marks=[];{const mm=new THREE.MeshBasicMaterial({color:0x5a4228,transparent:true,opacity:.3,depthWrite:false});const mg=new THREE.PlaneGeometry(.46,.2);for(let i=0;i<220;i++){const m=new THREE.Mesh(mg,mm);m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);marks.push(m)}}
  let markI=0,markD=0,cheerT=0;
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 흙더미 · 웅덩이 ---- */
  const label=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(320,64,(g,w,h)=>{g.font='400 38px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)}),transparent:true,depthTest:false}));s.scale.set(3.4*(sc||1),.68*(sc||1),1);s.renderOrder=9;return s};
  const PILES=[[-12,5.2],[-12,-5],[0,-6.6],[12.2,-.6],[3,3.2]].map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const mc=M(i%2?0x8a8478:0x8a6a42),mc2=M(i%2?0x9a9488:0x7a5a36);const m0=SPH(1.35,mc,0,0,0,g);m0.scale.y*=.75;for(let k=0;k<5;k++){const a=k*1.26+rnd(-.3,.3);const m=SPH(rnd(.55,.8),k%2?mc2:mc,Math.cos(a)*.85,0,Math.sin(a)*.85,g);m.scale.y*=.7}for(let k=0;k<14;k++){const a=k*.45,r=rnd(1.1,1.6);SPH(rnd(.08,.2),M(i%2?0x6a6a66:0x5a4a38),Math.cos(a)*r,.06,Math.sin(a)*r,g)}if(i%2)for(let k=0;k<10;k++)SPH(rnd(.08,.14),M(0xb8b0a4),rnd(-.7,.7),rnd(.5,.9),rnd(-.7,.7),g);else{const sh=new THREE.Group();sh.position.set(.7,0,.9);sh.rotation.z=-.5;g.add(sh);CY(.03,.03,1.2,M(0x8a6a3a),0,.9,0,sh,5);BX(.25,.32,.04,M(0x6a6a70),0,.25,0,sh)}const lb=label(i%2?'골재 더미':'흙더미','#ffe0a0',1.05);lb.position.y=2.1;g.add(lb);return{x,z,r:1.6,g,dip:0}});
  const pitT=canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'#2a3438');gr.addColorStop(.7,'#4a4638');gr.addColorStop(1,'rgba(90,70,40,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(160,200,220,.3)';for(let i=0;i<4;i++){g.beginPath();g.arc(64,64,14+i*9,rnd(0,3),rnd(3,6));g.stroke()}});
  const conT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#b8b8b0';g.fillRect(0,0,w,h);g.strokeStyle='#8a8a84';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke()}for(let i=0;i<200;i++){g.fillStyle='rgba(90,90,80,.25)';g.fillRect(rnd(0,w),rnd(0,h),2,2)}});
  const soilT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#6a4a2a';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const c=rnd(-20,20);g.fillStyle=`rgba(${110+c},${80+c},${48+c},.7)`;g.fillRect(rnd(0,w),rnd(0,h),rnd(2,5),rnd(2,5))}});
  const PITS=[{x:-7.5,z:-3,r:1.8,need:3,n:'A'},{x:6.5,z:-3.6,r:1.9,need:4,n:'B'},{x:-3,z:4.4,r:1.8,need:4,n:'C'},{x:9,z:3.6,r:2.0,need:5,n:'D'}].map(p=>{const g=new THREE.Group();g.position.set(p.x,0,p.z);scene.add(g);
    p.water=flat(new THREE.CircleGeometry(p.r,40),new THREE.MeshBasicMaterial({map:pitT,transparent:true}),0,.03,0,g);p.edge=flat(new THREE.RingGeometry(p.r,p.r+.25,48),MA(0xff3a2a,.5),0,.05,0,g);
    for(let k=0;k<18;k++){const a=k/18*6.283+rnd(-.1,.1);const b=SPH(rnd(.18,.3),M(k%3?0x6a5034:0x5a4028),Math.cos(a)*(p.r+.15),.02,Math.sin(a)*(p.r+.15),g);b.scale.y*=.45}p.soil=CY(p.r*.4,p.r*.96,.9,M(0xffffff,{map:soilT}),0,.45,0,g,24);p.soil.scale.set(.6,.01,.6);p.sy=0;p.flag=new THREE.Group();p.flag.position.set(p.r*.7,0,-p.r*.5);g.add(p.flag);CY(.03,.03,1.4,M(0xeeeeee),0,.7,0,p.flag,5);{const f=new THREE.Mesh(new THREE.PlaneGeometry(.55,.36),new THREE.MeshLambertMaterial({color:0x2ac86a,side:THREE.DoubleSide}));f.position.set(.28,1.2,0);p.flag.add(f);p.flagM=f}p.flag.visible=false;p.conc=flat(new THREE.CircleGeometry(p.r,40),M(0xffffff,{map:conT}),0,.05,0,g);p.conc.visible=false;
    p.tgt=flat(new THREE.RingGeometry(.95,1.05,48),MA(0xffd447,0),0,.08,0,g);p.tr=flat(new THREE.RingGeometry(.93,1,48),MA(0xffffff,0),0,.09,0,g);
    p.lb=label('',"#fff",.9);p.lb.position.y=1.5;g.add(p.lb);p.g=g;p.fill=0;p.tamp=0;p.st='soft';p.rt=0;p.lk='';return p});
  function pitLabel(p){const k=p.st+p.fill+p.tamp;if(k===p.lk)return;p.lk=k;const txt=p.st==='soft'?'웅덩이 '+p.n+' · 흙 '+p.fill+'/'+p.need:p.st==='filled'?'웅덩이 '+p.n+' · 다짐 '+p.tamp+'/3':'다짐 완료 ✔';const col=p.st==='soft'?'#ff9a8a':p.st==='filled'?'#ffe27a':'#8affb0';const o=p.lb.material.map;p.lb.material.map=canvasTex(320,64,(g,w,h)=>{g.font='400 38px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)});o&&o.dispose()}

  /* ---- 낙석 ---- */
  const rocks=[];
  function spawnRock(){const hor=Math.random()<.6;let x0,z0,dx,dz;if(hor){const z=clamp2(P.z+rnd(-2.5,2.5),-BZ0+.5,BZ0-.5);const fromL=Math.random()<.5;x0=fromL?-BX0-1:BX0+1;z0=z;dx=fromL?1:-1;dz=0}else{const x=clamp2(P.x+rnd(-3,3),-BX0+.5,BX0-.5);x0=x;z0=-BZ0-1;dx=0;dz=1}
    const len=hor?2*BX0+2:2*BZ0+2;const line=flat(new THREE.PlaneGeometry(hor?len:1.3,hor?1.3:len),MA(0xff5a2a,.2),hor?0:x0,.07,hor?z0:0);const m=new THREE.Group();const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),M(0x6a6058));m.add(rk);m.visible=false;scene.add(m);
    rocks.push({x:x0,z:z0,dx,dz,t:0,w:1.4,go:false,line,m,rk,len,d:0,hit:false});sndWarn()}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const tl=document.createElement('div');tl.className='tilt';tl.innerHTML='<span>차체 기울기</span><div><b></b></div>';wrap.appendChild(tl);const tlB=tl.querySelector('b'),tlS=tl.querySelector('span');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='<span>기초 공사 안정도</span><div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u'),grS=gr.querySelector('span');
  const ldE=document.createElement('div');ldE.className='load';ldE.innerHTML='적재 <i></i><i></i><i></i>';wrap.appendChild(ldE);const ldI=[...ldE.querySelectorAll('i')];
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '||e.code==='KeyK'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ================= 장비 교대: 타워 크레인 · 콘크리트 타설 · 로드 롤러 ================= */
  let job=null,pendJob=0,kHeld=false,jobsDone=0;
  const jcam=new THREE.PerspectiveCamera(42,1,.1,300);
  const JOBS=[
    {name:'타워 크레인',title:'🏗️ 장비 교대 : 타워 크레인',help:'A D 이동 · W S 줄 올리고 내리기 · 흔들림이 멎으면 K로 내려놓기'},
    {name:'콘크리트 타설',title:'🚛 장비 교대 : 콘크리트 타설',help:'A D 호스 이동 · K를 꾹 눌러 붓고 초록 칸에서 떼기'},
    {name:'로드 롤러',title:'🚜 장비 교대 : 로드 롤러',help:'W A S D 운전 · 새 아스팔트를 전부 까맣게 다지기 · 라바콘 조심'}];
  function jobBase(ground){const sc=new THREE.Scene();sc.background=scene.background;sc.add(new THREE.HemisphereLight(0xfff4e0,0x6a5a40,.62));const d=new THREE.DirectionalLight(0xffe8c0,.45);d.position.set(-5,14,10);sc.add(d);
    flat(new THREE.PlaneGeometry(160,120),M(ground),0,-.02,0,sc);
    [[-24,-34,7,10],[-13,-38,6,14],[13,-36,8,11],[25,-32,6,8],[1,-44,7,15]].forEach(([x,z,w,h])=>{BX(w,h,4,M(0x9aa4b4),x,h/2,z,sc);for(let y=2;y<h-1;y+=2.4)BX(w*.82,.8,.1,M(0x7a98b8),x,y,z+2.02,sc)});return sc}
  function worker(sc,x,y,z,o){const p=mk(Object.assign({male:true,age:35,costume:'건축·정비',noProp:true},o||{}));if(!p)return null;p.g.position.set(x,y,z);sc.add(p.g);helmet(p,0xffd21a);return p}
  function bar(sc,mt,r){const m=CY(r,r,1,mt,0,0,0,sc,8);const a=new THREE.Vector3(),b=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);m.set=(x0,y0,z0,x1,y1,z1)=>{a.set(x0,y0,z0);b.set(x1,y1,z1).sub(a);const L=b.length()||.001;m.scale.set(1,L,1);m.position.copy(a).addScaledVector(b,.5);m.quaternion.setFromUnitVectors(up,b.normalize())};return m}
  /* ---- 1. 타워 크레인 : 흔들리는 철골 빔 끼우기 ---- */
  function jobCrane(){const sc=jobBase(0xa89270),Y=M(0xf2b81a),ST=M(0xc8402a),CO=M(0xa8a8a2),JY=11;
    for(let i=0;i<8;i++){[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].forEach(([x,z])=>BX(.1,1.5,.1,Y,-7.2+x,.75+i*1.5,z-.9,sc));BX(.9,.09,.09,Y,-7.2,1.5+i*1.5,-.5,sc);const dg=BX(.08,1.7,.08,Y,-7.2,.75+i*1.5,-.5,sc);dg.rotation.z=i%2?.55:-.55}
    BX(15.6,.22,.3,Y,-.8,JY+.5,0,sc);BX(15.6,.14,.2,Y,-.8,JY+1.15,0,sc);for(let x=-8;x<6.8;x+=.9){const d=BX(.08,.85,.08,Y,x,JY+.82,0,sc);d.rotation.z=(x/.9|0)%2?.65:-.65}BX(1.6,1,.9,M(0x5a5a60),-8.6,JY+.2,0,sc);BX(1.1,1,1,M(0x2a3a5a),-7.2,JY-.3,.2,sc);
    [-3.4,0,3.4].forEach(x=>{BX(.55,3,.7,CO,x,1.5,0,sc);BX(1,.25,1,M(0x70706a),x,.12,0,sc)});
    const up=[-1.7,1.7].map(x=>{const m=BX(.34,2.5,.5,ST,x,4.55,0,sc);m.visible=false;return m});
    const trolley=BX(.8,.35,.6,M(0x3a3a40),0,JY+.28,0,sc),cable=bar(sc,M(0x222222),.03),s1=bar(sc,M(0x222222),.025),s2=bar(sc,M(0x222222),.025),hook=BX(.3,.3,.3,M(0xf2b81a),0,0,0,sc);
    const mkBeam=()=>{const g=new THREE.Group();sc.add(g);BX(3.3,.08,.55,ST,0,.17,0,g);BX(3.3,.08,.55,ST,0,-.17,0,g);BX(3.3,.34,.12,ST,0,0,0,g);return g};
    const beam=mkBeam(),ghostM=MA(0xffd447,.35),ghost=BX(3.3,.46,.6,ghostM,0,0,0,sc),arrow=CY(0,.3,.6,MB(0xffd447),0,0,0,sc,4);arrow.rotation.x=Math.PI;
    const SL=[{x:-1.7,y:3.2},{x:1.7,y:3.2},{x:0,y:6}];
    const me=worker(sc,-5.6,0,1.6,{male,look,age:28}),w2=worker(sc,5.6,0,1.2,{age:45});if(w2)w2.g.rotation.y=-.5;
    const J={scene:sc,n:0,tx:-5,tv:0,L:5,th:0,om:0,fall:null,cheer:0,half:7.4,cy:5.6,
      prog:()=>'철골 '+J.n+' / 3',
      bpos(){return[J.tx+Math.sin(J.th)*J.L,JY-Math.cos(J.th)*J.L]},
      ok(){const s=SL[J.n],[bx,by]=J.bpos(),vx=J.tv+J.L*J.om*Math.cos(J.th);return s&&Math.abs(bx-s.x)<.55&&Math.abs(by-s.y)<.65&&Math.abs(vx)<1.3},
      update(dt){const[ix,iz]=inDir();J.cheer=Math.max(0,J.cheer-dt);
        const pv=J.tv,want=ix*3;J.tv+=clamp2(want-J.tv,-4.5*dt,4.5*dt);J.tx+=J.tv*dt;if(J.tx<-5.8||J.tx>5.4){J.tx=clamp2(J.tx,-5.8,5.4);J.tv=0}
        J.L=clamp2(J.L+iz*2.4*dt,2,8.1);const a=(J.tv-pv)/Math.max(dt,.001);
        const wind=J.n===2?Math.sin(clock*.9)*.14:0;J.om+=(-9/J.L*Math.sin(J.th)-a/J.L*Math.cos(J.th)*.7+wind-1.1*J.om)*dt;J.th+=J.om*dt;
        if(J.fall){const f=J.fall;f.vy-=14*dt;f.g.position.y+=f.vy*dt;f.g.rotation.z+=f.spin*dt;if(f.g.position.y<.4){sc.remove(f.g);J.fall=null;sndCrash();shake=.5}}},
      k(){if(J.fall||J.n>=3)return;const s=SL[J.n],[bx,by]=J.bpos(),dx=bx-s.x,dy=by-s.y;
        if(Math.abs(dx)>1.8||dy>1.8||dy<-1.2){sndTick();say(dy>1.8?'S 로 줄을 더 내려요':'노란 자리까지 옮겨요',1.4);return}
        if(J.ok()){const g=mkBeam();g.position.set(s.x,s.y,0);J.n++;J.cheer=1.6;sndThump();sndDone();flashA=.25;shake=.2;say(J.n<3?'딱 맞게 들어갔어요!':'골조 완성!',1.6);
          if(J.n===2)up.forEach(m=>m.visible=true);if(J.n===2)say('2층 빔! 바람이 불어요',2);J.tx=-5;J.tv=0;J.L=4;J.th=0;J.om=0;if(J.n>=3)finishJob('골조 조립 완료!')}
        else{mist++;const g=mkBeam();g.position.set(bx,by,0);J.fall={g,vy:0,spin:dx>0?-2:2};fadeDmg=.45;say('빗나갔어요! 흔들림이 멎고 자리가 초록일 때 (실수 +1)',2.4);J.tx=-5;J.tv=0;J.L=4;J.th=0;J.om=0}},
      anim(t){const[bx,by]=J.bpos(),live=J.n<3;trolley.position.x=J.tx;hook.position.set(bx-Math.sin(J.th)*1,by+Math.cos(J.th)*1,0);cable.set(J.tx,JY+.2,0,hook.position.x,hook.position.y,0);
        beam.visible=cable.visible=live;s1.visible=s2.visible=live;beam.position.set(bx,by,0);beam.rotation.z=J.th*.35;s1.set(hook.position.x,hook.position.y,0,bx-1.3,by+.2,0);s2.set(hook.position.x,hook.position.y,0,bx+1.3,by+.2,0);
        const s=SL[J.n];ghost.visible=arrow.visible=!!s;if(s){ghost.position.set(s.x,s.y,0);ghostM.color.setHex(J.ok()?0x4aff7a:0xffd447);ghostM.opacity=.3+.2*Math.sin(t*6);arrow.position.set(s.x,s.y+1.1+Math.sin(t*5)*.2,0)}
        const c=J.cheer>0||J.out>0;if(me)pose(me,c?'cheers':'wave',c?t*6:t);if(w2)pose(w2,c?'clap':'idle',t)}};
    return J}
  /* ---- 2. 콘크리트 타설 : 거푸집 4칸 ---- */
  function jobPour(){const sc=jobBase(0x9a8a70),wood=M(0xc89a5a),dk=M(0x8a6a3a),con=M(0x9c9c96),wet=M(0x86867f),LO=.74,HI=.93;
    BX(12,.3,2.6,M(0x77776f),0,.15,0,sc);
    const F=[2.6,3.3,2.1,3.7].map((H,i)=>{const x=-3.6+i*2.4;BX(1.9,H,.12,wood,x,.3+H/2,-.75,sc);[-1,1].forEach(s=>BX(.14,H,1.5,dk,x+s*.95,.3+H/2,0,sc));BX(1.76,H,.04,MA(0x9ad0ff,.07),x,.3+H/2,.76,sc);
      for(let j=-1;j<=1;j++)CY(.035,.035,H+.5,M(0x8a4a2a),x+j*.5,.3+(H+.5)/2,-.3,sc,5);
      const fill=BX(1.74,1,1.3,con,x,.3,0,sc),top=BX(1.74,.07,1.3,wet,x,.3,0,sc);
      const band=BX(1.9,H*(HI-LO),.05,MA(0x3aff7a,.28),x,.3+H*(LO+HI)/2,.8,sc);[LO,HI].forEach((v,n)=>BX(2,.05,.06,MB(n?0xff5a4a:0x4aff7a),x,.3+H*v,.82,sc));
      const fl=new THREE.Group();fl.position.set(x,.3+H,.75);sc.add(fl);CY(.03,.03,.9,M(0xeeeeee),0,.45,0,fl,5);BX(.55,.34,.04,MB(0x2ac86a),.3,.72,0,fl);fl.visible=false;
      return{x,H,lv:0,done:false,fill,top,band,fl}});
    /* 레미콘 + 펌프 붐 */
    const truck=new THREE.Group();truck.position.set(-7.6,0,-2.4);sc.add(truck);BX(3.6,.4,1.6,M(0x2a2a2e),0,.8,0,truck);BX(1.1,1.4,1.6,M(0xf4f4f0),1.5,1.7,0,truck);BX(.06,.6,1.3,MA(0x9ad0ff,.8),2.08,1.9,0,truck);
    const drum=new THREE.Group();drum.position.set(-.5,2,0);drum.rotation.z=1.25;truck.add(drum);const dr=new THREE.Group();drum.add(dr);CY(.95,.6,2.3,M(0xeeeef0),0,0,0,dr,14);CY(.97,.93,.3,M(0xff7a1a),0,.2,0,dr,14);for(let i=0;i<5;i++)BX(.12,2,.12,M(0x2a6ad8),Math.cos(i*1.257)*.82,0,Math.sin(i*1.257)*.82,dr);
    [-1.3,.2,1.6].forEach(x=>[-.85,.85].forEach(z=>{const w=CY(.45,.45,.3,M(0x1a1a1a),x,.45,z,truck,12);w.rotation.x=Math.PI/2}));
    const b1=bar(sc,M(0xe85a1a),.17),b2=bar(sc,M(0xe85a1a),.13),hose=bar(sc,M(0x333338),.16),stream=bar(sc,M(0x8e8e88),.14),noz=BX(.5,.3,.5,M(0x555560),0,0,0,sc);
    const splat=flat(new THREE.CircleGeometry(.6,18),M(0x86867f),0,.32,1.0,sc);splat.visible=false;
    const me=worker(sc,6,0,1.4,{male,look,age:28}),w2=worker(sc,-6,0,1.8,{age:50});if(me)me.g.rotation.y=-.5;
    const NY=5.4,J={scene:sc,nx:-3.6,flow:0,over:0,half:6.3,cy:2.9,cheer:0,
      prog:()=>'타설 '+F.filter(f=>f.done).length+' / 4',F,
      under(){return F.find(f=>Math.abs(J.nx-f.x)<.95)},
      update(dt){const[ix]=inDir();J.nx=clamp2(J.nx+ix*3.3*dt,-4.8,4.8);J.cheer=Math.max(0,J.cheer-dt);
        J.flow+=((kHeld?1:0)-J.flow)*Math.min(1,dt*(kHeld?5:8));
        const f=J.under();splat.visible=J.flow>.15&&(!f||f.done);if(splat.visible)splat.position.x=J.nx;
        if(f&&!f.done&&J.flow>.02){f.lv+=J.flow*dt*.4*(2.8/f.H)*(1+.25*Math.sin(clock*7));
          if(f.lv>=1){mist++;f.lv=.45;J.flow=0;kHeld=false;fadeDmg=.4;shake=.3;sndCrash();say('넘쳤어요! 빨간 선 전에 손을 떼요 (실수 +1)',2.4)}}
        if(f&&!f.done&&!kHeld&&J.flow<.08&&f.lv>=LO){f.done=true;J.cheer=1.4;sndDone();flashA=.2;say('딱 좋아요!',1.2);if(F.every(q=>q.done))finishJob('기둥 타설 완료!')}
        else if(f&&!f.done&&!kHeld&&J.flow<.08&&f.lv>.05&&J.was)say('조금만 더! 초록 칸까지',1.2);J.was=kHeld;
        if(J.flow>.2&&Math.random()<dt*7)noise(.18,420,1,'lowpass',.1)},
      k(){},
      anim(t){F.forEach(f=>{const h=Math.max(.01,f.lv*f.H);f.fill.scale.y=h;f.fill.position.y=.3+h/2;f.fill.visible=f.top.visible=f.lv>.005;f.top.position.y=.3+h+Math.sin(t*8+f.x)*(f.done?0:.015);f.top.material=f.done?con:wet;f.fl.visible=f.done;f.band.material.opacity=f.done?0:.22+.12*Math.sin(t*5)});
        const x=J.nx;b1.set(-7.6,2.8,-2.4,x*.4-3,8.4,-1.2);b2.set(x*.4-3,8.4,-1.2,x,NY+1.5,0);hose.set(x,NY+1.5,0,x,NY,0);noz.position.set(x,NY,0);
        const f=J.under(),sy=f&&!f.done?.3+f.lv*f.H:.3;stream.visible=J.flow>.06;stream.set(x,NY,0,x+Math.sin(t*30)*.03,sy,0);stream.scale.x=stream.scale.z=.4+J.flow*.6;
        dr.rotation.y=t*3;const c=J.cheer>0||J.out>0;if(me)pose(me,c?'cheers':'wave',c?t*6:t);if(w2)pose(w2,c?'clap':'idle',t)}};
    return J}
  /* ---- 3. 로드 롤러 : 새 아스팔트 다지기 ---- */
  function jobRoll(){const sc=jobBase(0x6a8a4a);
    BX(14.6,.1,7.6,M(0x44464c),0,0,0,sc);[-1,1].forEach(s=>{BX(15.4,.3,.5,M(0xc8c4b8),0,.1,s*4.05,sc);BX(.5,.3,8.6,M(0xc8c4b8),s*7.55,.1,0,sc)});
    const fresh=[M(0x8a6a54),M(0x7c5e4a)],done=M(0x1c1d22),cells=[];for(let i=0;i<14;i++)for(let j=0;j<7;j++){const x=-6.5+i,z=-3+j;const m=BX(.98,.12,.98,fresh[(i+j)%2],x,.06,z,sc);cells.push({x,z,m,done:false,skip:false})}
    const lines=[];for(let x=-6;x<=6;x+=2){const l=BX(1,.02,.14,MB(0xffd447),x,.135,0,sc);l.visible=false;lines.push({l,x})}
    const cones=[[-3.5,-2],[-.5,1],[2.5,-1],[4.5,2],[.5,-3]].map(([x,z])=>{const g=new THREE.Group();g.position.set(x,.12,z);sc.add(g);BX(.6,.06,.6,M(0xff6a1a),0,.03,0,g);CY(.05,.24,.75,M(0xff6a1a),0,.4,0,g,10);CY(.12,.16,.14,M(0xffffff),0,.42,0,g,10);const c=cells.find(c=>c.x===x&&c.z===z);if(c)c.skip=true;return{x,z,g,hit:false,vy:0,vx:0,vz:0,c}});
    const rl=new THREE.Group();sc.add(rl);const Y=M(0xf2b81a);const d1=CY(.6,.6,1.9,M(0x8a8c94),0,.66,1.05,rl,18),d2=CY(.6,.6,1.9,M(0x8a8c94),0,.66,-1.05,rl,18);d1.rotation.z=d2.rotation.z=Math.PI/2;
    [d1,d2].forEach(d=>{for(let i=0;i<6;i++)BX(.12,1.92,.12,M(0x5a5c64),Math.cos(i*1.047)*.56,0,Math.sin(i*1.047)*.56,d)});
    BX(1.5,.45,2.1,Y,0,1.35,0,rl);BX(1.2,.55,.6,Y,0,1.7,-.75,rl);[-1,1].forEach(s=>[-1.05,1.05].forEach(z=>BX(.1,.8,.14,Y,s*1.02,.95,z,rl)));[-.6,.6].forEach(x=>[-.35,.5].forEach(z=>BX(.07,1.5,.07,M(0x2a2a2e),x,2.3,z,rl)));BX(1.5,.1,1.2,Y,0,3.08,.08,rl);
    const me=person({male,age:28,look,costume:'건축·정비',noProp:true,outfit:Object.assign({},SS.outfit||{})});if(me){fitPer(me,1.45);me.g.position.set(0,1.35,.15);rl.add(me.g);helmet(me,0xffffff)}
    const w2=worker(sc,-8.4,0,-2.5,{age:48}),w3=worker(sc,8.4,0,2,{male:false,age:33});if(w2)w2.g.rotation.y=1.3;if(w3)w3.g.rotation.y=-1.3;
    const steam=[];const need=cells.filter(c=>!c.skip).length;
    const J={scene:sc,x:-6,z:2.5,vx:0,vz:0,hd:Math.PI/2,got:0,hitT:0,half:8.3,cy:0,top:1,
      prog:()=>'다짐 '+Math.min(100,Math.round(J.got/need/.92*100))+'%',cones,cells,
      update(dt){const[ix,iz,L]=inDir();J.hitT=Math.max(0,J.hitT-dt);
        J.vx+=clamp2(ix*4.2-J.vx,-9*dt,9*dt);J.vz+=clamp2(iz*4.2-J.vz,-9*dt,9*dt);J.x=clamp2(J.x+J.vx*dt,-6.6,6.6);J.z=clamp2(J.z+J.vz*dt,-3.1,3.1);
        if(L>.15){let d=Math.atan2(ix,iz)-J.hd;while(d>Math.PI/2)d-=Math.PI;while(d<-Math.PI/2)d+=Math.PI;J.hd+=clamp2(d,-4*dt,4*dt)}
        const sn=Math.sin(J.hd),cs=Math.cos(J.hd);cells.forEach(c=>{if(c.done||c.skip)return;const dx=c.x-J.x,dz=c.z-J.z,al=dx*sn+dz*cs,sd=dx*cs-dz*sn;if(Math.abs(al)<1.6&&Math.abs(sd)<1.2){c.done=true;c.m.material=done;J.got++;if(J.got%3===0){noise(.14,260,1,'lowpass',.12);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xffffff,transparent:true,depthWrite:false,opacity:.55}));s.position.set(c.x,.4,c.z);sc.add(s);steam.push({s,life:1})}}});
        cones.forEach(o=>{if(!o.hit&&hyp(o.x-J.x,o.z-J.z)<.9){o.hit=true;o.vy=5;o.vx=(o.x-J.x)*3;o.vz=(o.z-J.z)*3;mist++;fadeDmg=.4;shake=.3;sndHit();say('라바콘을 밟았어요! (실수 +1)',2);J.vx*=-.3;J.vz*=-.3;if(o.c){o.c.skip=false;o.c.done=true;o.c.m.material=done}}
          if(o.hit&&o.g.visible){o.vy-=14*dt;o.g.position.x+=o.vx*dt;o.g.position.y+=o.vy*dt;o.g.position.z+=o.vz*dt;o.g.rotation.x+=dt*9;if(o.g.position.y<-1)o.g.visible=false}});
        if(!J.out&&J.got>=need*.92){cells.forEach(c=>{c.done=true;c.m.material=done});lines.forEach(q=>q.l.visible=true);finishJob('도로 포장 완료!')}},
      k(){sndBal();say('빵빵!',.8)},
      anim(t){rl.position.set(J.x,.05,J.z);rl.rotation.y=J.hd;const sp=hyp(J.vx,J.vz);d1.rotation.x+=sp*.025;d2.rotation.x+=sp*.025;rl.position.y=.05+(sp>.5?Math.abs(Math.sin(t*22))*.025:0);
        for(let i=steam.length-1;i>=0;i--){const f=steam[i];f.life-=.018;f.s.position.y+=.022;f.s.scale.setScalar(.6+(1-f.life)*1.4);f.s.material.opacity=Math.max(0,f.life*.5);if(f.life<=0){sc.remove(f.s);f.s.material.dispose();steam.splice(i,1)}}
        const c=J.out>0;if(me)pose(me,c?'cheers':'sit',c?t*6:t);if(w2)pose(w2,c?'clap':'wave',t*1.3);if(w3)pose(w3,c?'cheers':'idle',c?t*6:t)}};
    return J}
  const jslate=()=>wrap.querySelectorAll('.slate.jb').forEach(o=>o.remove());
  function startJob(i){rocks.splice(0).forEach(r=>{scene.remove(r.m);scene.remove(r.line)});pendJob=0;kHeld=false;
    job=[jobCrane,jobPour,jobRoll][i]();job.i=i;job.intro=2.6;job.out=0;state='job';wrap.classList.add('job');msg.classList.remove('on');big.classList.remove('on');sndDone();
    const sl=document.createElement('div');sl.className='slate jb';sl.innerHTML='<div>'+JOBS[i].title+'<small>'+JOBS[i].help+'</small></div>';wrap.appendChild(sl)}
  function finishJob(t){job.out=2.4;jobsDone++;kHeld=false;shout(t,1.8);flashA=.35;sndDone()}
  function endJob(){jslate();job=null;kHeld=false;wrap.classList.remove('job')}
  function stepJob(dt){clock+=dt;const J=job;
    if(J.intro>0){J.intro-=dt;if(J.intro<=0)jslate()}
    else if(J.out>0){J.out-=dt;if(J.out<=0){const i=J.i;endJob();state='play';P.sp=0;tilt=0;rkT=5;inv=1.5;say('다시 굴삭기! 남은 웅덩이 '+(4-done_())+'곳',2.4);return}if(J.i===2)J.anim(performance.now()/1000)}
    else J.update(dt)}
  function drawJob(){const J=job,t=performance.now()/1000,asp=cam.aspect;jcam.aspect=asp;jcam.updateProjectionMatrix();const tan=Math.tan(jcam.fov*Math.PI/360);
    if(!(J.i===2&&J.out>0&&J.intro<=0))J.anim(t);
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.35;sy=rnd(-1,1)*shake*.3}
    if(J.top){const half=asp<.9?4.8:J.half,d=Math.max(14,half/(tan*asp)),fx_=asp<.9?clamp2(J.x*.75,-3.5,3.5):0;jcam.position.set(fx_+sx,d*.82+sy,d*.58);jcam.lookAt(fx_,0,asp<.9?1:.3)}
    else{const d=Math.max(J.cy*2.6+4,J.half*(asp<.9?.86:1)/(tan*asp));jcam.position.set(sx+Math.sin(t*.3)*.5,J.cy+2.2+sy,d);jcam.lookAt(0,asp<.9?J.cy-1:J.cy+.5,0)}
    hpE.textContent=J.prog();rtE.textContent='실수 '+mist;const h='<span>'+JOBS[J.i].name+'</span><small>'+JOBS[J.i].help+'</small>';if(midE.innerHTML!==h)midE.innerHTML=h;
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;vig.style.background='none';
    renderer.render(J.scene,jcam)}

  /* ---- 상태 ---- */
  const P={x:-11,z:0,hd:Math.PI/2,sp:0,yaw:0,stun:0,cn:0,vx:0,vz:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,beatT=0,beatN=0,winT=0,okT=0,
    load=0,bias=0,tilt=0,rollT=0,rollDir=1,armT=0,armMode='',rkT=6,bal=0,rolls=0,hits=0,scoops=0,dumps=0,tamps=0,misses=0,bals=0,pcd=0,beepT=0,edgeK=1,mudK=1;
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
  const done_=()=>PITS.filter(p=>p.st==='solid').length;
  const nearPile=()=>PILES.find(p=>hyp(p.x-P.x,p.z-P.z)<p.r+.9);
  const nearPit=()=>{let b=null,bd=1e9;PITS.forEach(p=>{const d=hyp(p.x-P.x,p.z-P.z);if(d<p.r+1.6&&d<bd){bd=d;b=p}});return b};
  const warnOn=()=>Math.abs(tilt)>.6;
  function hurt(txt,sx,sz){if(inv>0||state!=='play'||rollT>0)return;inv=1.6;mist++;hits++;fadeDmg=.55;shake=.4;sndHit();say(txt+' (실수 +1)',2);P.stun=.6;P.sp*=.2;tilt+=(Math.random()<.5?-1:1)*.35;spk(P.x,1,P.z,12,[0x8a8078,0x444444,0xffffff],3);floatT('쾅!','#ff6a6a',P.x,2.8,P.z,1.4)}
  function rollover(){mist++;rolls++;rollT=2.0;rollDir=Math.sign(tilt)||1;load=0;bias=0;P.sp=0;sndCrash();shake=.7;flashA=.4;fadeDmg=.5;shout('전복!',1.6);say('차체가 넘어갔어요 — 실은 흙도 쏟아졌어요 (실수 +1)',2.6);spk(P.x,.8,P.z,24,[0x7a5a32,0xf2b81a,0x333333],5)}
  function kdown(){if(state==='job'){kHeld=true;if(job&&job.intro<=0&&!job.out)job.k();return}if(state!=='play'||rollT>0||pendJob>0)return;if(pcd>0)return;pcd=.25;
    if(warnOn()){bals++;tilt*=.25;bias*=.4;sndBal();flashA=.15;floatT('카운터 밸런스!','#8affb0',P.x,3,P.z,1.6);armMode='bal';armT=.4;return}
    const pt=nearPit();
    if(pt&&pt.st==='filled'&&hyp(pt.x-P.x,pt.z-P.z)<pt.r+.6){const rr=.4+2.4*(1-pt.rt);if(Math.abs(rr-1)<.28){pt.tamp++;tamps++;pt.rt=0;sndThump();{const rg=flat(new THREE.RingGeometry(.85,1,48),MA(0xffe8b0,.8),pt.x,.1,pt.z);rings.push({m:rg,t:0})}for(let k=0;k<10;k++){const a=k/10*6.283;puff(pt.x+Math.cos(a)*pt.r,.3,pt.z+Math.sin(a)*pt.r,0xc8a878,.7,1,.4,1.6)}shake=.25;punch=.3;armMode='tamp';armT=.5;spk(pt.x,.3,pt.z,16,[0x9a8a6a,0xd8c8a0],4);floatT('쿵! 다짐 '+pt.tamp+'/3','#ffe27a',pt.x,2.4,pt.z,1.5);
        if(pt.tamp>=3){pt.st='solid';cheerT=2.4;sndDone();okT=.8;flashA=.35;shout('지반 '+pt.n+' 다짐 완료!',1.5);spk(pt.x,.6,pt.z,26,[0xd8d8d0,0xffffff,0x8affb0],5,3);if(done_()>=4)setTimeout(win,900);else pendJob=1.7}}
      else{misses++;sndMiss();say('타이밍 링이 노란 원에 겹칠 때 K!',1.6);pt.rt=0}return}
    if(pt&&pt.st==='soft'&&load>0){const add=Math.min(load,pt.need-pt.fill);pt.fill+=add;dumps++;load-=add;if(load===0)bias=0;sndDump();armMode='dump';armT=.6;{const bp=new THREE.Vector3();bucket.getWorldPosition(bp);for(let i=0;i<12;i++)setTimeout(()=>{if(cleaned)return;spk(bp.x+rnd(-.2,.2),bp.y-.2,bp.z+rnd(-.2,.2),3,[0x7a5a32,0x9a7a4a,0x5a4028],.5,9)},i*35);for(let k=0;k<5;k++)puff(pt.x+rnd(-1,1),.4,pt.z+rnd(-1,1),0xb89a70,.9,1.2,.5,1.4,.5)}spk(pt.x,.8,pt.z,18,[0x7a5a32,0x9a7a4a],3);floatT('흙 +'+add,'#ffd08a',pt.x,2.2,pt.z,1.4);
      if(pt.fill>=pt.need){pt.st='filled';pt.rt=0;say('웅덩이 '+pt.n+' 메움! 위에 올라가 링 타이밍에 K로 다져요',3)}else say('웅덩이 '+pt.n+' 흙 '+pt.fill+'/'+pt.need+' — 더 퍼 와요',1.8);return}
    if(pt&&pt.st==='soft'&&load===0&&!nearPile()){sndTick();say('흙더미에서 K로 흙을 먼저 퍼 와요',1.6);return}
    const pl=nearPile();if(pl){if(load>=3){sndTick();say('버킷이 가득 찼어요 (3단)',1.4);return}load++;scoops++;pl.dip=.6;bias+=rnd(-.3,.3);sndScoop();armMode='scoop';armT=.6;spk(pl.x,.6,pl.z,10,[0x7a5a32,0x9a8a6a],2.5);floatT('적재 '+load+'단','#ffd08a',P.x,3,P.z,1.2);if(Math.abs(bias)>.35)say('흙이 한쪽으로 쏠렸어요 — 급선회 조심!',2);return}
    sndTick();say('흙더미·웅덩이 가까이에서 K',1.4)}
  function kup(){kHeld=false}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,rolls,hits,scoops,dumps,tamps,bals,jobs:jobsDone,time:Math.round(clock)}};flashA=.9;shout('기초 공사 완료!',3.6);say('안정도 100% 달성',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>기초 공사 안정도 100%<small>연약 지반 4곳을 모두 단단히 다졌습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>기초 공사 완료!</h2><p>${f<=1?'단 한 번의 전복 없이 완벽한 하중 조절. 현장 최고의 장비 오퍼레이터!':'흔들리는 차체를 붙잡아 가며 끝내 기초를 다져냈다. 믿음직한 현장 기술자!'}</p><div class="rep"><b>공사 일지</b><br>흙 퍼 담기 ${scoops}번 · 쏟기 ${dumps}번 · 진동 다짐 ${tamps}번<br>크레인 · 타설 · 롤러 작업 ${jobsDone}건 완료<br>카운터 밸런스 ${bals}번 · 전복 ${rolls}번 · 낙석 피격 ${hits}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){endJob();pendJob=0;jobsDone=0;mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;load=0;bias=0;tilt=0;rollT=0;rkT=6;rolls=hits=scoops=dumps=tamps=misses=bals=0;pcd=0;
    PITS.forEach(p=>{p.fill=0;p.tamp=0;p.st='soft';p.rt=0;p.lk=''});rocks.splice(0).forEach(r=>{scene.remove(r.m);scene.remove(r.line)});
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));marks.forEach(m=>m.visible=false);PITS.forEach(p=>p.sy=0);
    P.x=-11;P.z=0;P.hd=Math.PI/2;P.sp=0;P.yaw=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('① 흙더미에서 K ② 웅덩이 옆에서 K ③ 다 메우면 링 타이밍에 K',4)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[82,82,98,82,110,98,82,73];
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);armT=Math.max(0,armT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(state==='job'){stepJob(dt);return}
    if(state==='play'&&pendJob>0){pendJob-=dt;if(pendJob<=0){startJob(done_()-1);return}}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('작업 개시!',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.42,'triangle',.06);if(beatN%2)noise(.05,3000,1,'highpass',.015)}}
    PITS.forEach(p=>{if(p.st==='filled')p.rt=(p.rt+dt/1.25)%1});
    if(state==='play'){clock+=dt;
      /* 전복 */
      if(rollT>0){rollT-=dt;if(rollT<=0){tilt=0;inv=1.2;say('차체를 다시 세웠어요',1.4)}}
      else{
        /* 지형 */
        edgeK=1;mudK=1;PITS.forEach(p=>{const d=hyp(p.x-P.x,p.z-P.z);if(p.st==='soft'){if(d<p.r)mudK=.45;else if(d<p.r+1.2)edgeK=2.2}});
        const tgt=bias*(load/3)*.6+P.sp*P.yaw*.12*(.3+load*.55)*edgeK+(mudK<1?Math.sin(clock*5)*.25:0)+(load>0&&P.sp>1?Math.sin(clock*3.1)*.05*load:0);
        tilt+=(tgt-tilt)*Math.min(1,dt*1.8);
        if(Math.abs(tilt)>=1)rollover();
        if(warnOn()){beepT-=dt;if(beepT<=0){beepT=.3;sndBeep()}}}
      /* 낙석 */
      rkT-=dt;if(rkT<=0&&pendJob<=0){rkT=[6.5,5.5,4.5,3.8,3.8][done_()]*rnd(.85,1.15);spawnRock();if(done_()>=2&&Math.random()<.4)spawnRock()}
      for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];r.t+=dt;if(!r.go){r.line.material.opacity=.15+.3*Math.abs(Math.sin(r.t*11));if(r.t>=r.w){r.go=true;r.m.visible=true;r.line.material.opacity=.08}}
        else{r.d+=9*dt;r.x+=r.dx*9*dt;r.z+=r.dz*9*dt;r.m.position.set(r.x,.55+Math.abs(Math.sin(r.d*1.3))*1.2,r.z);r.rk.rotation.x+=dt*8;r.rk.rotation.z+=dt*6;if(!r.hit&&hyp(P.x-r.x,P.z-r.z)<VR+.5){r.hit=true;hurt('튀어 오른 돌멩이에 맞았어요',r.x,r.z)}
          if(r.d>r.len){scene.remove(r.m);scene.remove(r.line);rocks.splice(i,1)}}}}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-8,8),4,rnd(-4,4),8,[0xf2b81a,0xffffff,0x8affb0],2,3)}
    stepMove(dt);
    cheerT=Math.max(0,cheerT-dt);PILES.forEach(p=>p.dip=Math.max(0,p.dip-dt));
    {const sp=Math.abs(P.sp);if(state!=='ready'){const ep=new THREE.Vector3();exhaust.getWorldPosition(ep);if(Math.random()<dt*(2+sp*.8+load*1.2+(armT>0?6:0)))puff(ep.x,ep.y,ep.z,0x4a4a4e,.3,1.6,1.5,1.3,.55)}
      if(sp>1.2&&rollT<=0&&Math.random()<dt*9){const bx=-Math.sin(P.hd)*1.2,bz=-Math.cos(P.hd)*1.2;[-1,1].forEach(sd=>puff(P.x+bx+Math.cos(P.hd)*sd*.8,.25,P.z+bz-Math.sin(P.hd)*sd*.8,0xc8a878,.5,1.1,.5,1.5,.5))}
      markD+=sp*dt;if(markD>.32&&rollT<=0){markD=0;[-1,1].forEach(sd=>{const m=marks[markI++%marks.length];m.visible=true;m.position.set(P.x+Math.cos(P.hd)*sd*.82,.035,P.z-Math.sin(P.hd)*sd*.82);m.rotation.z=P.hd})}}
    rocks.forEach(r=>{if(r.go&&Math.random()<dt*12)puff(r.x,.3,r.z,0xb89a70,.6,.8,.3,1.4,.5)});
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.t+=dt;r.m.scale.setScalar(1+r.t*5);r.m.material.opacity=.8*(1-r.t/.6);if(r.t>=.6){scene.remove(r.m);rings.splice(i,1)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'&&rollT<=0?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);
    const maxS=(4.8-load*.4)*mudK;let ts=0,yaw=0;
    if(L2>.15&&P.stun<=0){const th=Math.atan2(ix,iz);let d=th-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;const yr=2.4-load*.3;yaw=clamp2(d*4,-yr,yr);P.hd+=yaw*dt;ts=maxS*Math.min(1,L2)*Math.max(.4,Math.cos(d))}
    P.yaw+=(yaw-P.yaw)*Math.min(1,dt*6);
    const acc=ts>P.sp?3.2-load*.4:2.6-load*.25;P.sp+=clamp2(ts-P.sp,-acc*dt,acc*dt);
    P.vx=Math.sin(P.hd)*P.sp;P.vz=Math.cos(P.hd)*P.sp;P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);
    OBS.forEach(o=>{const hw=o.w/2+VR*.85,hd=o.d/2+VR*.85,dx=P.x-o.x,dz=P.z-o.z;if(Math.abs(dx)<hw&&Math.abs(dz)<hd){if(hw-Math.abs(dx)<hd-Math.abs(dz))P.x=o.x+(dx<0?-hw:hw);else P.z=o.z+(dz<0?-hd:hd);if(P.sp>2.2&&state==='play'){tilt+=(Math.random()<.5?-1:1)*.3;shake=.2;say('자재에 부딪혀 차체가 흔들려요',1.4);noise(.2,400,1,'lowpass',.15)}P.sp*=.3}})}

  /* ---- 그리기 ---- */
  function draw(){
    if(state==='job'&&job){drawJob();return}
    const t=performance.now()/1000;
    veh.position.set(P.x,0,P.z);veh.rotation.y=P.hd;vShadow.position.set(P.x,.05,P.z);vShadow.rotation.z=-P.hd;
    const rz=rollT>0?rollDir*(rollT>1.4?(2-rollT)/.6*1.45:rollT>.5?1.45:rollT/.5*1.45):-tilt*.32;body.rotation.z=rz;body.position.y=rollT>0?Math.abs(Math.sin(rz))*.6:Math.abs(tilt)*.15+(P.sp>.5?Math.abs(Math.sin(t*14))*.02:0);
    /* 붐 */
    let ba=-.35,sa=.9,bk=.4;if(armT>0){const k=Math.sin(armT/.6*Math.PI);if(armMode==='scoop'){ba=-.35+k*.55;sa=.9+k*.5;bk=.4-k*1.2}else if(armMode==='dump'){ba=-.35-k*.25;sa=.9-k*.4;bk=.4+k*1.3}else if(armMode==='tamp'){ba=-.35+k*.6;sa=.9+k*.2}else{ba=-.35-k*.2}}
    boom.rotation.x=ba;stick.rotation.x=sa;bucket.rotation.x=bk;dirtIn.visible=load>0;dirtIn.scale.setScalar(.6+load*.25);
    upper.rotation.y=Math.sin(t*.6)*.04;const bon=Math.sin(t*10)>0;beacon.material.color.setHex(bon?0xff8a1a:0x5a2a00);bGlow.material.opacity=bon?.9:.1;
    {const tr=P.sp*.9,ty=P.yaw*.7;trM[0].map.offset.y-=(tr+ty)*.016;trM[1].map.offset.y-=(tr-ty)*.016}
    mixDrum.rotation.y+=.03;flood.forEach((f,i)=>f.material.opacity=.45+.1*Math.sin(t*3+i));
    WK.forEach(w=>{const ps=(state==='win'||cheerT>0)?'cheers':w.ps;pose(w.p,ps,ps==='idle'?t+w.ph:t*6+w.ph)});
    PILES.forEach(p=>p.g.scale.set(1+p.dip*.12,1-p.dip*.35,1+p.dip*.12));
    if(state==='win')pose(meP,'cheers',t*6);else pose(meP,'sit',t);
    const at=Math.abs(tilt);tiltRing.position.set(P.x,.06,P.z);tiltRing.material.opacity=at>.35?.35+.5*Math.abs(Math.sin(t*(at>.6?14:6))):0;tiltRing.material.color.setHex(at>.6?0xff3a2a:0xffb03a);
    PITS.forEach(p=>{pitLabel(p);const soft=p.st==='soft';p.water.visible=soft||p.fill<p.need;p.edge.material.opacity=soft?.3+.3*Math.sin(t*4):0;p.soil.visible=p.st!=='solid';const hy=p.st==='soft'?p.fill/p.need*.85:p.st==='filled'?.5-p.tamp*.13:0;p.sy+=(hy-p.sy)*.12;const sc=.6+.4*Math.min(1,p.fill/p.need);p.soil.scale.set(sc,Math.max(.01,p.sy),sc);p.soil.position.y=.9*p.sy/2-.04;p.conc.visible=p.st==='solid';p.conc.position.y=.07;p.flag.visible=p.st==='solid';p.flagM.rotation.y=Math.sin(t*4+p.x)*.35;p.water.rotation.z=t*.15;
      const on=p.st==='filled'&&state==='play';p.tgt.material.opacity=on?.85:0;p.tr.material.opacity=on?.9:0;if(on){p.tr.scale.setScalar(.4+2.4*(1-p.rt));const ok=Math.abs(.4+2.4*(1-p.rt)-1)<.28;p.tr.material.color.setHex(ok?0x8affb0:0xffffff);p.tgt.scale.setScalar(1)}});
    rocks.forEach(r=>{});
    /* HUD */
    const dn=done_();hpE.textContent='지반 다짐 '+dn+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>흙 퍼 담기 → 웅덩이에 쏟기 → 진동 다짐</span><small>${load>0?'적재 '+load+'단 — 웅덩이 옆에서 K':'흙더미 위에서 K로 퍼 담기'} · 붉은 링 = K로 균형</small>`;
    tlB.style.left=(50+clamp2(tilt,-1,1)*48)+'%';tl.classList.toggle('hot',at>.6);tlS.textContent=at>.6?'⚠ 전복 경고 — K로 카운터 밸런스!':'차체 기울기'+(Math.abs(bias)>.3&&load?' (편하중)':'');
    const stab=PITS.reduce((a,p)=>a+(p.st==='solid'?25:p.st==='filled'?(10+p.tamp*5):p.fill/p.need*10),0);grS.textContent='기초 공사 안정도 '+Math.round(stab)+'%';grU.style.width=stab+'%';
    ldI.forEach((e,i)=>e.className=i<load?'on':'');
    const al=[];if(state==='play'){if(at>.6&&rollT<=0)al.push('전복 경고! K = 카운터 밸런스');if(rocks.some(r=>!r.go))al.push('낙석 경고 — 주황 줄에서 벗어나요');if(edgeK>1&&load>0&&rollT<=0)al.push('웅덩이 가장자리 — 급선회 금지')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'&&rollT<=0){const pt=nearPit(),pl=nearPile();if(at>.6)pr='K : 카운터 밸런스!';else if(pt&&pt.st==='filled'&&hyp(pt.x-P.x,pt.z-P.z)<pt.r+.6)pr='링이 노란 원에 겹칠 때 K : 진동 다짐';else if(pt&&pt.st==='soft'&&load>0)pr='K : 흙 쏟기 ('+load+'단)';else if(pl)pr=load<3?'K : 버킷으로 퍼 담기':'버킷 가득 — 웅덩이로!'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=at>.6?`radial-gradient(circle,rgba(0,0,0,0) 50%,rgba(140,20,0,${(at-.6)*1.1}) 100%)`:'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(30,20,0,.35) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    const cx=clamp2(P.x*.55,-6,6),cz=clamp2(P.z*.45,-3,3);cam.position.set(sx+cx,18-punch*1.2+sy,cz+12.6-punch*.8);cam.lookAt(cx,0,cz+.3);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[건축·정비 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__hvDbg={startJob,get job(){return job},get pend(){return pendJob},P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),PITS,PILES,OBS,
    get state(){return state},get mist(){return mist},get load(){return load},get tilt(){return tilt},set tilt(v){tilt=v},get rocks(){return rocks},get rollT(){return rollT},set rkT(v){rkT=v},
    get stats(){return{rolls,hits,scoops,dumps,tamps,misses,bals}}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#9a7a52"/><ellipse cx="560" cy="380" rx="150" ry="70" fill="#2a3438"/><ellipse cx="560" cy="380" rx="150" ry="70" fill="none" stroke="#ff3a2a" stroke-width="8" stroke-dasharray="20 10"/><path d="M80 360 L240 230 L300 360Z" fill="#7a5a32"/><g transform="translate(330,250)"><rect x="0" y="80" width="170" height="40" rx="12" fill="#2a2a2e"/><rect x="20" y="20" width="120" height="64" fill="#f2b81a"/><rect x="30" y="-20" width="50" height="44" fill="#e8a810"/><path d="M130 40 L230 0 L270 80" fill="none" stroke="#f2b81a" stroke-width="16"/><rect x="250" y="70" width="40" height="34" fill="#555"/></g><circle cx="560" cy="380" r="40" fill="none" stroke="#ffd447" stroke-width="6"/></svg></div><div class="ic" style="--a:#f2b81a;--b:#ff7a1a"><div class="ihd"><span class="tag">굴삭기 · 크레인 · 타설 · 롤러</span><h2>건축·정비 게임</h2></div><p class="lead">굴삭기로 웅덩이 4곳을 메우고 <b>진동 다짐</b>으로 단단히 굳혀라!</p><ul class="rl"><li><i>1</i><span><b>흙더미</b> 위에서 <b>K</b> = 퍼 담기(최대 3단) → <b>웅덩이</b> 옆에서 <b>K</b> = 쏟기</span></li><li><i>2</i><span>다 메운 웅덩이 위에서 하얀 링이 <b>노란 원에 겹칠 때 K</b> × 3번 = 다짐 완료</span></li><li class="w"><i>!</i><span>많이 싣고 급선회하면 기울어요. <b>붉은 경고 링</b>이 뜨면 바로 <b>K</b>! 낙석 줄도 피하세요</span></li><li><i>★</i><span>웅덩이를 하나 다질 때마다 <b>타워 크레인 → 콘크리트 타설 → 로드 롤러</b>로 장비 교대!</span></li></ul></div>`,'▶ 작업 개시',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_heavy={title:'건축·정비 게임',run};
})();
