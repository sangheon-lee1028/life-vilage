/* ===== 금융인 게임 — 쌍둥이 자산(페어 트레이딩) 괴리 메우기: 벌어진 갭을 낚아채기 (직업별 미니게임 · 금융인) =====
 * 퀀트 트레이딩 플로어. 탄성 선으로 이어진 쌍둥이 자산 코어 A·B가 떠다니다 시장 충격에 벌어진다(초록 → 황금 → 붉은 번개).
 * W A S D : 코어를 따라 기동 · 붉은 스퀴즈 스파크 · 시장 쇼크 파동 피하기 (루머 안개는 느려짐)
 * K       : ① 한쪽 코어 옆 = 숏 락온(황금 와이어 연결) ② 반대 코어 옆 = 차익 체결(황금 구간일수록 고배율) · K 길게 = 헤지 보호막
 * 3단계(금·은 / 테크 선도·후발 / 매크로 2페어). 펀드 수익 100% 달성 시 클리어. 시간 제한 없음, 점프 없음.
 * 실수 = 스파크·쇼크 피격, 붉은 구간 체결, 괴리 폭주 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=12.4,BZ0=7.2,TR=.4;
const CSS=`#mgFn{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgFn canvas.main{display:block;width:100%;height:100%}
#mgFn .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgFn .hud b{font-size:20px;white-space:nowrap}
#mgFn .hud .mid{text-align:center;font-size:17px}
#mgFn .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgFn .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgFn .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgFn .bar.f i{background:#7ed957}


#mgFn .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgFn .msg.on{opacity:1}
#mgFn .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgFn .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgFn .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgFn .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgFn .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgFn .ov b{font-weight:800;color:#fff3b0}
#mgFn .ov .keys{font-size:15px;color:#ffe9a8}
#mgFn .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgFn .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgFn .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgFn .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgFn .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgFn .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgFn .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgFn .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgFn .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgFn .ic ul.rl li.w{border-left-color:#ff5a48}
#mgFn .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgFn .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgFn .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgFn .ov{padding:20px 16px 44px}#mgFn .ic{gap:10px;padding:26px 22px 22px}#mgFn .ic h2{font-size:34px}#mgFn .ic p.lead{font-size:18px;line-height:1.4}#mgFn .ic ul.rl{gap:6px}#mgFn .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgFn .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgFn .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgFn .ic h2{font-size:36px}#mgFn .ic ul.rl li{font-size:16px}}
#mgFn .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgFn .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgFn .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgFn .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgFn .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgFn .bar{height:5px;margin-top:2px}#mgFn .hud b{font-size:16px}}
@media (pointer:coarse){#mgFn .stick{display:block}#mgFn .btn{display:flex}}







#mgFn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgFn .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFn .radio.on{opacity:1}
#mgFn .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgFn .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgFn .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgFn .radio{top:36px;font-size:11.5px}#mgFn canvas.map{top:34px;width:90px;height:58px}#mgFn .hud b{font-size:16px}}

#mgFn .ov{background:rgba(6,10,6,.94)}
#mgFn .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgFn .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgFn .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgFn .ic ul.rl li b{color:#ffe27a}
#mgFn .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgFn .ic p.lead{font-size:20px}#mgFn .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgFn .ic ul.rl li{font-size:16px}}
#mgFn canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgFn .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFn .fade.on{opacity:.85}
#mgFn .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgFn .bigmsg.on{opacity:1;transform:scale(1)}
#mgFn .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgFn .gauge.on{display:block}
#mgFn .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgFn .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgFn .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgFn .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgFn .msg{font-size:28px;color:#fff}
#mgFn .hud b{font-size:22px}
@media (max-width:600px){#mgFn .bigmsg{font-size:44px}}
`;
const CSS2=`#mgFn{background:#07101c}
#mgFn .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgFn .gbar.l{left:10px}#mgFn .gbar.r{right:10px;text-align:right}
#mgFn .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgFn .gbar u{display:block;height:100%;width:0;text-decoration:none;transition:width .3s}
#mgFn .gbar.l u{background:linear-gradient(90deg,#3ac0ff,#8ae8ff)}#mgFn .gbar.r u{background:linear-gradient(90deg,#ffe27a,#ffb020);margin-left:auto}
#mgFn .gbar.r div:before,#mgFn .gbar.r div:after{content:'';position:absolute;top:-2px;bottom:-2px;width:2px;background:#fff8}#mgFn .gbar.r div:before{right:30%}#mgFn .gbar.r div:after{right:65%}
#mgFn .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgFn .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgFn .alert.on{opacity:1}
#mgFn .slate{position:absolute;left:50%;top:78%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#fffaf0;border:4px solid #d8a020;border-radius:12px;color:#3a2a00;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgFn .slate div{padding:20px 10px}#mgFn .slate small{display:block;font-size:15px;color:#a07000;margin-top:6px}
#mgFn .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#10202e;border:2px solid #ffc84a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgFn .rep b{color:#ffd447}
#mgFn .pips{position:absolute;right:10px;top:76px;display:flex;gap:6px;pointer-events:none}#mgFn .pips i{min-width:26px;height:26px;padding:0 6px;border-radius:6px;border:2px solid #fff8;background:#0008;font:900 13px 'Noto Sans KR';color:#fff;display:flex;align-items:center;justify-content:center;font-style:normal}#mgFn .pips i.ok{background:#ffc83a;border-color:#fff;color:#3a2a00}#mgFn .pips i.go{border-color:#ffd447;animation:hot .4s infinite alternate}@keyframes hot{to{border-color:#ffe27a;box-shadow:0 0 10px #ffc83a}}
#mgFn .pos{position:absolute;left:10px;top:76px;font:800 14px 'Noto Sans KR',sans-serif;padding:3px 10px;border-radius:12px;background:#0008;border:2px solid #6a7a9a;color:#aab;pointer-events:none}#mgFn .pos.on{border-color:#ffd447;color:#ffd447}#mgFn .pos.sh{border-color:#6ac8ff;color:#8ae0ff}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFnCss')){const s=document.createElement('style');s.id='mgFnCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgFn';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x07101c);scene.fog=new THREE.Fog(0x07101c,40,85);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xe0ecff,0x2a3040,.9));const sun=new THREE.DirectionalLight(0xfff4e0,.55);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndLock=()=>{tone(400,900,.15,'square',.05);tone(1200,1200,.08,'sine',.06,.1)};
  const sndBell=()=>{[1568,2093].forEach((f,i)=>tone(f,f,1.2,'sine',.14,i*.09));tone(3136,3136,.4,'sine',.04,.05);for(let i=0;i<6;i++)tone(2400+rnd(-300,300),2400,.08,'triangle',.03,.2+i*.05)};
  const sndBad=()=>{tone(300,120,.4,'sawtooth',.1);noise(.2,500,1,'lowpass',.12)};
  const sndHit=()=>{tone(180,80,.3,'sawtooth',.11);noise(.15,600,1,'lowpass',.2)};
  const sndWarn=()=>{tone(880,880,.06,'square',.03);tone(880,880,.06,'square',.03,.1)};
  const sndShield=()=>{tone(300,600,.3,'sine',.08);noise(.3,2000,1,'bandpass',.04)};
  const sndBlock=()=>{tone(1200,1600,.15,'triangle',.08);noise(.1,3000,1,'highpass',.05)};
  const sndSnap=()=>{noise(.15,2500,1,'highpass',.12);tone(700,200,.2,'square',.05)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndZap=()=>noise(.06,4000,1,'highpass',.04);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130))};

  /* ---- 퀀트 트레이딩 플로어 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#0c1828';g.fillRect(0,0,w,h);for(let i=0;i<=8;i++){g.strokeStyle=i%4===0?'rgba(255,200,80,.35)':'rgba(80,160,255,.18)';g.lineWidth=i%4===0?3:1.5;g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}g.fillStyle='rgba(120,200,255,.35)';for(let i=0;i<40;i++)g.fillRect(rnd(0,w),rnd(0,h),2,2)});
  floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(5,3);
  flat(new THREE.PlaneGeometry(26,15.6),M(0xffffff,{map:floorT}),0,0,0);
  flat(new THREE.PlaneGeometry(90,70),MB(0x050b14),0,-.05,0);
  {const em=M(0x1a2a40),tr=M(0x3ac0ff,{emissive:0x0a4a80});BX(26.6,.4,.3,em,0,.2,8);BX(26.6,.4,.3,em,0,.2,-8);BX(.3,.4,16,em,-13.2,.2,0);BX(.3,.4,16,em,13.2,.2,0);BX(26.6,.05,.32,tr,0,.42,8);BX(26.6,.05,.32,tr,0,.42,-8);BX(.32,.05,16,tr,-13.2,.42,0);BX(.32,.05,16,tr,13.2,.42,0)}
  /* 바닥 세계지도 · 서버 랙 · 황소와 곰 */
  {const map=canvasTex(1024,600,(g,w,h)=>{const land=[[200,190,120,80],[290,390,60,110],[500,170,80,55],[540,340,75,100],[700,190,170,95],[830,420,75,50]];for(const [cx,cy,rx,ry] of land){for(let x=cx-rx;x<=cx+rx;x+=11)for(let y=cy-ry;y<=cy+ry;y+=11){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<1-((x*7+y*13)%5)*.09){g.fillStyle='rgba(90,190,255,.42)';g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}}}
      g.strokeStyle='rgba(255,208,90,.55)';g.lineWidth=2.5;for(const [a,b] of[[0,2],[2,4],[0,1],[4,5],[2,3]]){const p=land[a],q=land[b];g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo((p[0]+q[0])/2,Math.min(p[1],q[1])-90,q[0],q[1]);g.stroke()}for(const p of land){g.fillStyle='#ffd447';g.beginPath();g.arc(p[0],p[1],7,0,7);g.fill()}});
    flat(new THREE.PlaneGeometry(25.6,15),new THREE.MeshBasicMaterial({map,transparent:true,opacity:.6,depthWrite:false}),0,.008,0);
    for(const sd of[-1,1]){for(let i=0;i<5;i++){const z=-6.4+i*3.1,x=sd*17.2;BX(1.5,3,1.9,M(0x18222e),x,1.5,z);for(let k=0;k<7;k++)for(let j=0;j<3;j++)BX(.04,.12,.2,MB([0x3ae08a,0x3ac0ff,0xffd447,0x24303e][(i*3+k*5+j)%4]),x-sd*.76,.5+k*.36,z-.5+j*.5)}
      const x=sd*15.6,z=7,c=M(sd<0?0xd8a838:0x8a5a48);BX(2,.4,1.7,M(0x2a3444),x,.2,z);BX(1.5,.8,.8,c,x,1.1,z);BX(.7,.65,.7,c,x-sd*.95,1.4,z);for(const dx of[-.55,.55])for(const dz of[-.25,.25])BX(.22,.35,.22,c,x+dx,.55,z+dz);
      for(const dz of[-.28,.28])if(sd<0)BX(.16,.45,.12,M(0xf4e8c8),x-sd*1.05,1.9,z+dz);else{const ear=new THREE.Mesh(US,c);ear.scale.setScalar(.18);ear.position.set(x-sd*.9,1.8,z+dz);scene.add(ear)}}}
  /* 홀로그램 차트 벽 */
  const chartT=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#04101e';g.fillRect(0,0,w,h);g.strokeStyle='rgba(80,160,255,.15)';for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
    let v=130;for(let i=0;i<64;i++){const o=v;v=clamp2(v+rnd(-22,22),40,220);const up=v<o;g.strokeStyle=g.fillStyle=up?'#3ae08a':'#ff4a5a';const x=i*16+4;g.fillRect(x,Math.min(o,v),9,Math.max(2,Math.abs(o-v)));g.beginPath();g.moveTo(x+4.5,Math.min(o,v)-rnd(4,14));g.lineTo(x+4.5,Math.max(o,v)+rnd(4,14));g.stroke()}
    g.strokeStyle='#ffd447';g.lineWidth=3;g.beginPath();let y2=140;for(let x=0;x<=w;x+=16){y2=clamp2(y2+rnd(-12,12),50,210);x?g.lineTo(x,y2):g.moveTo(x,y2)}g.stroke()});
  chartT.wrapS=THREE.RepeatWrapping;
  const chartM=MB(0xffffff,{map:chartT,transparent:true,opacity:.9});
  {const p=new THREE.Mesh(new THREE.PlaneGeometry(26,4.6),chartM);p.position.set(0,3.2,-8.6);scene.add(p);BX(26.6,.15,.2,M(0x3ac0ff,{emissive:0x0a5a9a}),0,5.55,-8.6);BX(26.6,.15,.2,M(0x3ac0ff,{emissive:0x0a5a9a}),0,.85,-8.6)}
  const tickT=canvasTex(1024,64,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.font='400 34px "Do Hyeon","Noto Sans KR",sans-serif';const it=['KOSPI ▲1.24%','금 ▲0.82%','은 ▼0.41%','USD/KRW 1,382 ▲','국채 3Y 3.12%','NASDAQ ▲0.95%','JPY/USD ▼0.33%','미 국채 10Y 4.21%'];let x=10;it.forEach(s=>{g.fillStyle=s.includes('▼')?'#ff6a6a':'#5aff9a';g.fillText(s,x,44);x+=g.measureText(s).width+40})});tickT.wrapS=THREE.RepeatWrapping;
  {const p=new THREE.Mesh(new THREE.PlaneGeometry(26,.6),MB(0xffffff,{map:tickT}));p.position.set(0,6.0,-8.58);scene.add(p)}
  /* 트레이딩 데스크 */
  const scrT=[0,1,2].map(k=>canvasTex(128,80,(g,w,h)=>{g.fillStyle='#020814';g.fillRect(0,0,w,h);g.strokeStyle=['#3ae08a','#ff5a5a','#ffd447'][k];g.lineWidth=3;g.beginPath();let y=40;for(let x=0;x<=w;x+=8){y=clamp2(y+rnd(-10,10),8,72);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}));
  for(let i=0;i<7;i++){const x=-10.5+i*3.5;[[x,-9.6]].forEach(([dx,dz])=>{BX(2.6,.8,1,M(0x22303e),dx,.4,dz);for(let k=0;k<2;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,.56),MB(0xffffff,{map:scrT[(i+k)%3]}));s.position.set(dx-.5+k*1,1.2,dz+.1);scene.add(s);BX(.95,.6,.05,M(0x111),dx-.5+k*1,1.2,dz+.06)}})}
  [-1,1].forEach(sd=>{for(let i=0;i<4;i++){const z=-5.4+i*3.6;BX(1,.8,2.6,M(0x22303e),sd*14.2,.4,z);const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,.56),MB(0xffffff,{map:scrT[i%3]}));s.position.set(sd*13.95,1.2,z);s.rotation.y=-sd*Math.PI/2;scene.add(s)}});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'금융인',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);
  const meShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));meShadow.rotation.x=-Math.PI/2;scene.add(meShadow);
  const shieldM=SPH(1.15,MA(0x4ab8ff,.0),0,1,0);const shieldR=flat(new THREE.RingGeometry(1.1,1.3,40),MA(0x6ad0ff,0),0,.08,0);
  const tether=BX(1,.09,.09,MA(0xffd447,.9),0,1,0);tether.visible=false;const tetherG=BX(1,.3,.3,MA(0xffb020,.25),0,1,0);tetherG.visible=false;
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 스테이지 · 페어 ---- */
  const STG=[{n:'금·은 귀금속 페어',goal:30,rate:.085,angV:.12,pairs:[{a:'금',ca:0xffc83a,ka:'gold',pa:2412,b:'은',cb:0xd8dce8,kb:'silver',pb:31.8}]},
    {n:'글로벌 테크 선도주·후발주',goal:65,rate:.11,angV:.28,lag:true,pairs:[{a:'선도주',ca:0x4aa8ff,ka:'stock',sa:'NVX',pa:912,b:'후발주',cb:0xb07aff,kb:'stock',sb:'AMX',pb:184}]},
    {n:'환율·국채 매크로 2페어',goal:100,rate:.1,angV:.22,pairs:[{a:'원/달러',ca:0x4ae08a,ka:'fx',sa:'₩',pa:1382,b:'국채 금리',cb:0xff9a4a,kb:'bond',sb:'국채',pb:3.12},{a:'엔/달러',ca:0xff6a9a,ka:'fx',sa:'¥',pa:149.2,b:'미 국채',cb:0x6ae0e0,kb:'bond',sb:'US T',pb:4.21}]}];
  const label=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='400 38px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)}),transparent:true,depthTest:false}));s.scale.set(2.8*(sc||1),.7*(sc||1),1);s.renderOrder=9;return s};
  const multC={};const multTex=k=>{if(multC[k])return multC[k];const t=canvasTex(256,80,(g,w,h)=>{const red=k==='R',cyan=k==='N';g.font='400 54px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#000';const s=red?'과열!':cyan?'정상':'x'+k;g.strokeText(s,w/2,58);g.fillStyle=red?'#ff5a4a':cyan?'#8ae8ff':'#ffd447';g.fillText(s,w/2,58)});multC[k]=t;return t};
  let stg=0,pairs=[],cores=[];const pG=new THREE.Group();scene.add(pG);
  const ZN=.35,ZR=.75;
  const zone=g=>g<ZN?'N':g<ZR?'G':'R';
  const multOf=g=>1.5+clamp2((g-ZN)/(ZR-ZN),0,1)*2.0;
  const GOLD=M(0xffc83a,{emissive:0x7a5000}),GOLD2=M(0xffe27a,{emissive:0x8a6a10}),SILV=M(0xe4e8f2,{emissive:0x3a4050}),SILV2=M(0xf8faff,{emissive:0x505868});
  const ingot=(m,m2,x,y,z,par)=>{BX(.52,.15,.27,m,x,y,z,par);BX(.42,.07,.19,m2,x,y+.11,z,par)};
  const coinFace=(sym,col)=>canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(54,50,6,64,64,64);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.6,col);gr.addColorStop(1,'#7a5a10');g.fillStyle=gr;g.beginPath();g.arc(64,64,62,0,6.283);g.fill();g.strokeStyle='rgba(90,60,0,.7)';g.lineWidth=5;g.beginPath();g.arc(64,64,52,0,6.283);g.stroke();g.fillStyle='#5a3a00';g.font='900 66px "Noto Sans KR",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sym,64,68)});
  const billT=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#5aa06a';g.fillRect(0,0,w,h);g.strokeStyle='#2a5a3a';g.lineWidth=4;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#d8f0d0';g.beginPath();g.arc(w/2,h/2,16,0,6.283);g.fill();g.fillStyle='#2a5a3a';g.font='900 22px sans-serif';g.textAlign='center';g.fillText('100',w/2,h/2+8)});
  const bondT=sym=>canvasTex(160,110,(g,w,h)=>{g.fillStyle='#f4ecd4';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a2a';g.lineWidth=5;g.strokeRect(5,5,w-10,h-10);g.lineWidth=1.5;g.strokeRect(12,12,w-24,h-24);g.fillStyle='#3a2a10';g.font='400 30px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(sym,w/2,46);g.font='700 15px sans-serif';g.fillText('TREASURY BOND',w/2,72);g.fillStyle='#c03030';g.beginPath();g.arc(w-34,h-28,12,0,6.283);g.fill()});
  function finObj(kind,col,sym,par){const o=new THREE.Group();o.position.y=.55;par.add(o);let spin=null;
    if(kind==='gold'||kind==='silver'){const m=kind==='gold'?GOLD:SILV,m2=kind==='gold'?GOLD2:SILV2;[[-.55,0],[0,0],[.55,0],[-.27,.2],[.27,.2],[0,.4]].forEach(([x,y],i)=>ingot(m,m2,x,y+.08,i<3?.08:.0,o));[[-.28,0,-.2],[.28,0,-.2]].forEach(([x,y,z])=>ingot(m,m2,x,y+.08,z,o));const st=new THREE.Mesh(new THREE.PlaneGeometry(.34,.12),MB(0xffffff,{map:canvasTex(64,24,(g,w,h)=>{g.fillStyle=kind==='gold'?'#c89a20':'#a0a8b8';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 16px sans-serif';g.textAlign='center';g.fillText(kind==='gold'?'999.9':'Ag',w/2,18)})}));st.position.set(0,.6,.2);st.rotation.x=-.4;o.add(st)}
    else if(kind==='stock'){BX(1.4,1.05,.04,MA(col,.18),0,.55,0,o);BX(1.44,.04,.06,MA(col,.9),0,1.08,0,o);BX(1.44,.04,.06,MA(col,.9),0,.02,0,o);const hs=[.35,.55,.42,.7,.9];hs.forEach((h,i)=>{const up=i!==2;const cm=M(up?0x3ae08a:0xff4a5a,{emissive:up?0x0a7a3a:0x8a0a1a});BX(.16,h*.8,.1,cm,-.5+i*.25,.1+h*.4+i*.04,.05,o);BX(.03,h*.8+.18,.04,cm,-.5+i*.25,.1+h*.4+i*.04,.05,o)});
      const ar=new THREE.Mesh(new THREE.ConeGeometry(.16,.3,4),M(0x3ae08a,{emissive:0x1a8a4a}));ar.position.set(.62,1.3,.05);o.add(ar);const tk=new THREE.Mesh(new THREE.PlaneGeometry(.9,.3),MB(0xffffff,{map:canvasTex(128,44,(g,w,h)=>{g.fillStyle='#06101e';g.fillRect(0,0,w,h);g.strokeStyle='#'+col.toString(16).padStart(6,'0');g.lineWidth=4;g.strokeRect(2,2,w-4,h-4);g.fillStyle='#fff';g.font='900 28px sans-serif';g.textAlign='center';g.fillText(sym,w/2,33)}),transparent:true}));tk.position.set(-.1,1.32,.06);o.add(tk)}
    else if(kind==='fx'){for(let i=0;i<4;i++){const b=BX(.82,.05,.42,M(0xffffff,{map:billT}),rnd(-.04,.04),.03+i*.055,.0,o);b.rotation.y=rnd(-.15,.15)}BX(.14,.24,.44,M(0xe8e0c0),0,.12,0,o);
      const cn=new THREE.Group();cn.position.y=.85;o.add(cn);const face=MB(0xffffff,{map:coinFace(sym,'#e8b830')});const cy=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.1,36),[M(0xc8961e,{emissive:0x5a3a00}),face,face]);cy.rotation.x=Math.PI/2;cn.add(cy);spin=cn}
    else if(kind==='bond'){const sc=CY(.13,.13,1.0,M(0xf4ecd4),0,.2,-.25,o,14);sc.rotation.z=Math.PI/2;[-.52,.52].forEach(x=>{const cp=CY(.16,.16,.06,M(0x8a6a2a),x,.2,-.25,o,14);cp.rotation.z=Math.PI/2});
      const pp=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.7),M(0xffffff,{map:bondT(sym),side:THREE.DoubleSide}));pp.position.set(0,.62,-.08);pp.rotation.x=-.25;o.add(pp);BX(.08,.72,.02,M(0xc03030),.3,.62,-.06,o).rotation.x=-.25;
      const pc=new THREE.Mesh(new THREE.PlaneGeometry(.36,.36),MB(0xffffff,{map:canvasTex(64,64,(g,w,h)=>{g.fillStyle='#ff9a4a';g.beginPath();g.arc(32,32,30,0,6.283);g.fill();g.fillStyle='#fff';g.font='900 36px sans-serif';g.textAlign='center';g.fillText('%',32,45)}),transparent:true}));pc.position.set(.55,1.1,0);o.add(pc);spin=pc}
    if(kind==='stock')o.rotation.x=-.5;
    return{o,spin}}
  const fmtP=v=>v>=1000?Math.round(v).toLocaleString():v>=100?v.toFixed(1):v.toFixed(2);
  function priceTex(c,chg){const up=chg>=0;return canvasTex(320,120,(g,w,h)=>{g.fillStyle='rgba(4,10,22,.82)';g.fillRect(8,6,w-16,h-12);g.strokeStyle='#'+c.col.toString(16).padStart(6,'0');g.lineWidth=4;g.strokeRect(8,6,w-16,h-12);g.textAlign='center';g.font='400 40px "Do Hyeon","Noto Sans KR",sans-serif';g.fillStyle='#fff';g.fillText(c.name,w/2,48);g.font='700 32px "Noto Sans KR",sans-serif';g.fillStyle=Math.abs(chg)<.05?'#cfd8e8':up?'#ff5a5a':'#4a9aff';g.fillText(fmtP(c.price*(1+chg/100))+' '+(Math.abs(chg)<.05?'─':up?'▲':'▼')+Math.abs(chg).toFixed(1)+'%',w/2,94)})}
  function mkCore(p,side,name,col){const d=p.d,kind=side==='A'?d.ka:d.kb,sym=side==='A'?d.sa:d.sb;const g=new THREE.Group();pG.add(g);
    const pd=CY(.75,.85,.18,M(0x1a2638),0,.09,0,g,24);const pr=flat(new THREE.RingGeometry(.78,.88,36),MA(col,.8),0,.19,0,g);
    const fo=finObj(kind,col,sym,g);const sp=fo.o;const ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,.04,6,40),MA(col,.6));ring.position.y=.75;ring.rotation.x=Math.PI/2;g.add(ring);
    const col2=CY(.05,.05,8,MA(col,.1),0,4,0,g,8);const halo=flat(new THREE.RingGeometry(1.2,1.5,32),MA(0xffd447,0),0,.07,0,g);
    const c={p,side,name,col,g,sp,ring,halo,spin:fo.spin,kind,x:0,z:0,price:side==='A'?d.pa:d.pb,pk:null};
    c.lb=new THREE.Sprite(new THREE.SpriteMaterial({map:priceTex(c,0),transparent:true,depthTest:false}));c.lb.scale.set(3.3,1.24,1);c.lb.position.y=3.0;c.lb.renderOrder=9;g.add(c.lb);return c}
  function loadStage(i){stg=i;const S0=STG[i];while(pG.children.length)pG.remove(pG.children[0]);cores=[];
    pairs=S0.pairs.map((d,k)=>{const p={d,k,cx:k===0?-3:4,cz:k===0?-1:2,tx:0,tz:0,ang:rnd(0,6.28),g:.1,gl:.1,ph:'calm',t:k===0?2.2:5.5,spT:0,lineCore:null};p.tx=p.cx;p.tz=p.cz;
      p.A=mkCore(p,'A',d.a,d.ca);p.B=mkCore(p,'B',d.b,d.cb);cores.push(p.A,p.B);
      p.lc=BX(1,.08,.08,MA(0x8ae8ff,.7),0,1,0,pG);p.lg=BX(1,.3,.3,MA(0x8ae8ff,.15),0,1,0,pG);p.bolts=[0,1,2,3].map(()=>BX(1,.06,.06,MA(0xff4a3a,.9),0,1,0,pG));
      p.mu=new THREE.Sprite(new THREE.SpriteMaterial({map:multTex('N'),transparent:true,depthTest:false}));p.mu.scale.set(2.2,.7,1);p.mu.renderOrder=10;pG.add(p.mu);return p});
    anchor=null;waves.splice(0).forEach(w=>{scene.remove(w.m)});sparks.splice(0).forEach(s=>scene.remove(s.m));wvT=5;
    fogs.forEach((f,k)=>{f.on=k<[2,3,4][i];f.g.visible=f.on});
    shout((i+1)+'단계 — '+S0.n,2.2);say(['황금빛으로 벌어지면 ① 한쪽 코어 K ② 반대 코어 K','선도주가 먼저 튀고 후발주가 늦게 따라와요 — 궤적을 읽어요','두 페어가 동시에 — 더 많이 벌어진 쪽부터 엮어요'][i],4)}
  function placePair(p,dt){const S0=STG[stg];const dx=p.tx-p.cx,dz=p.tz-p.cz,d=hyp(dx,dz);if(d<.4){p.tx=rnd(-(BX0-5),BX0-5);p.tz=rnd(-(BZ0-3),BZ0-3)}else{p.cx+=dx/d*.9*dt;p.cz+=dz/d*.9*dt}
    p.ang+=S0.angV*dt*(p.k?-1:1);const ux=Math.cos(p.ang),uz=Math.sin(p.ang);const ga=p.g,gb=S0.lag?p.gl:p.g;
    p.A.x=clamp2(p.cx+ux*(.8+ga*4.2),-BX0+.5,BX0-.5);p.A.z=clamp2(p.cz+uz*(.8+ga*4.2),-BZ0+.5,BZ0-.5);p.B.x=clamp2(p.cx-ux*(.8+gb*4.2),-BX0+.5,BX0-.5);p.B.z=clamp2(p.cz-uz*(.8+gb*4.2),-BZ0+.5,BZ0-.5)}

  /* ---- 위협 ---- */
  const waves=[],sparks=[];
  const fogs=[0,1,2,3].map(k=>{const g=new THREE.Group();scene.add(g);for(let j=0;j<5;j++){const m=flat(new THREE.CircleGeometry(rnd(.9,1.4),20),new THREE.MeshBasicMaterial({color:0x8a8aa0,transparent:true,opacity:.22,depthWrite:false}),rnd(-1.2,1.2),.1+j*.01,rnd(-1.2,1.2),g)}const lb=label('루머 안개','#c8c8e0',.7);lb.position.y=1.2;g.add(lb);return{g,x:rnd(-9,9),z:rnd(-5,5),tx:0,tz:0,r:2.2,on:false}});
  function spawnWave(){const a=rnd(0,6.28),d=rnd(2,6);const x=clamp2(P.x+Math.cos(a)*d,-BX0,BX0),z=clamp2(P.z+Math.sin(a)*d,-BZ0,BZ0);const mk_=flat(new THREE.CircleGeometry(.6,24),MA(0xff4a3a,.5),x,.08,z);const ring=flat(new THREE.RingGeometry(.94,1,64),MA(0xff6a4a,0),x,.09,z);waves.push({x,z,t:0,w:1.1,r:0,m:mk_,ring,hitP:false,hitT:false});sndWarn()}
  function spawnSpark(c){const a=Math.atan2(P.z-c.z,P.x-c.x)+rnd(-.6,.6);const m=SPH(.2,MB(0xff5a3a),c.x,1,c.z);const gl=SPH(.45,MA(0xff3a1a,.4),0,0,0,m);sparks.push({x:c.x,z:c.z,vx:Math.cos(a)*7.5,vz:Math.sin(a)*7.5,life:2.2,m});sndZap()}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='<span>헤지 보호막</span><div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u'),glS=gl.querySelector('span');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='<span>펀드 수익률</span><div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u'),grS=gr.querySelector('span');
  const pipE=document.createElement('div');pipE.className='pips';pipE.innerHTML='<i>금·은</i><i>테크</i><i>매크로</i>';wrap.appendChild(pipE);const pips=[...pipE.querySelectorAll('i')];
  const posE=document.createElement('div');posE.className='pos';wrap.appendChild(posE);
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
  const P={x:0,z:5.5,vx:0,vz:0,hd:Math.PI,kick:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,punch=0,beatT=0,beatN=0,winT=0,okT=0,wvT=5,stgT=0,
    anchor=null,profit=0,kHeld=false,kT=0,kUsed=false,shield=0,shCd=0,shOn=false,trades=0,perfects=0,hits=0,blocks=0,snaps=0,reds=0,collapses=0,slow=1;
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
  const nearCore=()=>{let b=null,bd=1.8;cores.forEach(c=>{const d=hyp(c.x-P.x,c.z-P.z);if(d<bd){bd=d;b=c}});return b};
  const partner=c=>c.side==='A'?c.p.B:c.p.A;
  function hurt(txt,sx,sz){if(inv>0||state!=='play')return;inv=1.5;mist++;hits++;fadeDmg=.55;shake=.35;sndHit();say(txt+' (실수 +1)',2);P.stun=.4;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.8;P.z+=Math.sin(a)*.8;P.vx=P.vz=0;spk(P.x,1,P.z,10,[0xff4a4a,0x222222,0xffffff],3);floatT('손실!','#ff6a6a',P.x,2.6,P.z,1.6)}
  function converge(p){p.ph='snap';p.t=.9;if(anchor&&anchor.p===p)anchor=null}
  function trade(p){const g=p.g,z=zone(g);const mx=(p.A.x+p.B.x)/2,mz=(p.A.z+p.B.z)/2;trades++;
    if(z==='R'){mist++;reds++;sndBad();shake=.3;fadeDmg=.4;shout('역방향 스퀴즈 손실!',1.4);say('붉은 과열 구간에서 체결하면 손실이에요 (실수 +1)',2.4);spk(mx,1,mz,20,[0xff3a2a,0x222222],4);floatT('손실 체결','#ff6a6a',mx,2.6,mz,2)}
    else if(z==='N'){profit+=2;sndTick();say('괴리가 작아 수익이 미미해요 — 황금빛까지 기다려요',2.2);floatT('+2%','#8ae8ff',mx,2.6,mz,1.8)}
    else{const m=multOf(g),gain=Math.round(6*m);profit+=gain;const pf=m>=3;if(pf)perfects++;sndBell();okT=.8;punch=.45;flashA=.35;shake=.15;shout(pf?'퍼펙트 스프레드 낚아채기!':'차익 실현!',1.5);floatT('+'+gain+'% (x'+m.toFixed(1)+')','#ffd447',mx,2.8,mz,2.6);
      spk(mx,1.2,mz,30,[0xffd447,0xffe9a0,0xffffff],5,3);spk(P.x,1.2,P.z,12,[0xffd447,0xffffff],3)}
    converge(p);anchor=null;profit=Math.min(100,profit)}
  function kdown(){if(state!=='play')return;if(kHeld)return;kHeld=true;kT=0;kUsed=false;gestT=.35;P.kick=.25;
    const n=nearCore();
    if(anchor&&n&&n===partner(anchor)){kUsed=true;trade(n.p);return}
    if(anchor&&n===anchor){kUsed=true;anchor=null;sndTick();say('락온을 풀었어요',1.2);return}
    if(n&&n.p.ph!=='snap'){kUsed=true;const sw=!!anchor;anchor=n;sndLock();floatT(sw?'락온 변경':'숏 락온!','#ffd447',n.x,2.8,n.z,1.6);spk(n.x,1,n.z,10,[0xffd447,0xffffff],2.5);if(!sw)say('이제 '+partner(n).name+' 코어로 가서 K!',2);return}}
  function kup(){kHeld=false;if(shOn){shOn=false;shCd=1.6}}
  function win(){if(state==='win')return;state='win';winT=0;anchor=null;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,profit:100,trades,perfects,hits,reds,collapses,time:Math.round(clock)}};flashA=.9;shout('전설의 퀀트 매니저!',3.6);say('펀드 수익률 100% 달성',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>전설의 퀀트 매니저<small>펀드 목표 수익 100% 달성</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>펀드 수익 100%!</h2><p>${f<=1?'단 한 번의 손실 없이 괴리를 정확히 낚아챘다. 시장이 기억할 전설의 퀀트!':'흔들리는 시장 속에서도 끝내 목표 수익을 달성했다. 믿음직한 펀드매니저!'}</p><div class="rep"><b>운용 보고서</b><br>차익 체결 ${trades}번 · 퍼펙트 스프레드 ${perfects}번<br>피격 ${hits}번 · 과열 체결 ${reds}번 · 괴리 폭주 ${collapses}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;profit=0;trades=perfects=hits=blocks=snaps=reds=collapses=0;shield=0;shCd=0;shOn=false;kHeld=false;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));loadStage(0);
    P.x=0;P.z=5.5;P.vx=P.vz=0;P.stun=0;P.hd=Math.PI;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[98,98,123,98,110,110,131,147];
  const segD=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz||1;const t=clamp2(((px-ax)*dx+(pz-az)*dz)/L,0,1);return hyp(px-ax-dx*t,pz-az-dz*t)};
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);shCd=Math.max(0,shCd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('장 시작!',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.45){beatT-=.45;const f=BASS[beatN++%BASS.length];tone(f,f,.4,'triangle',.05);if(beatN%2)tone(f*4,f*4,.08,'sine',.012)}}
    chartT.offset.x+=dt*.02;tickT.offset.x+=dt*.05;
    const S0=STG[stg];
    pairs.forEach(p=>{
      if(state==='play'){if(p.ph==='calm'){p.t-=dt;p.g+=(.1+.04*Math.sin(clock*2+p.k)-p.g)*Math.min(1,dt*2);if(p.t<=0){p.ph='shock';sndWarn();floatT('수급 충격!','#ffb03a',(p.A.x+p.B.x)/2,2.6,(p.A.z+p.B.z)/2,1.6)}}
        else if(p.ph==='shock'){p.g+=S0.rate*dt*(S0.lag?(1+.7*Math.sin(clock*2.4)):1);if(zone(p.g)==='R'){p.spT-=dt;if(p.spT<=0){p.spT=[.85,.7,.8][stg];spawnSpark(Math.random()<.5?p.A:p.B)}}
          if(p.g>=1){mist++;collapses++;sndBad();shake=.4;fadeDmg=.4;shout('괴리 폭주!',1.3);say(p.d.a+'·'+p.d.b+' 페어 강제 청산 (실수 +1)',2.4);spk((p.A.x+p.B.x)/2,1,(p.A.z+p.B.z)/2,24,[0xff3a2a,0x222222,0xffb03a],5);converge(p)}}
        else if(p.ph==='snap'){p.t-=dt;p.g+=(0-p.g)*Math.min(1,dt*7);if(p.t<=0){p.ph='calm';p.t=rnd(2.4,4.2)}}}
      p.gl+=(p.g-p.gl)*Math.min(1,dt*(S0.lag?1.2:9));placePair(p,dt)});
    if(state==='play'){clock+=dt;
      /* 헤지 */
      if(kHeld&&!kUsed){kT+=dt;if(kT>.22&&!shOn&&shCd<=0&&shield<=0){shOn=true;shield=2.4;sndShield()}}
      if(shOn){shield-=dt;if(shield<=0){shOn=false;shCd=2.2}}else shield=0;
      /* 와이어 끊김 */
      if(anchor&&hyp(anchor.x-P.x,anchor.z-P.z)>14){anchor=null;snaps++;sndSnap();say('너무 멀어져 와이어가 끊겼어요',1.8)}
      /* 쇼크 파동 */
      wvT-=dt;if(wvT<=0){wvT=[6.2,5.2,4.4][stg]*rnd(.85,1.15);spawnWave()}
      for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt;if(w.t<w.w){w.m.material.opacity=.25+.35*Math.abs(Math.sin(w.t*12))}else{w.m.material.opacity=0;w.r+=7*dt;w.ring.scale.setScalar(w.r);w.ring.material.opacity=Math.max(0,.85-w.r/8);
          if(!w.hitP&&Math.abs(hyp(P.x-w.x,P.z-w.z)-w.r)<.45){w.hitP=true;if(shOn){blocks++;sndBlock();floatT('헤지 방어!','#8ae0ff',P.x,2.6,P.z,1.4)}else hurt('시장 쇼크 파동에 맞았어요',w.x,w.z)}
          if(anchor&&!w.hitT){const d0=segD(w.x,w.z,P.x,P.z,anchor.x,anchor.z),d1=Math.max(hyp(P.x-w.x,P.z-w.z),hyp(anchor.x-w.x,anchor.z-w.z));if(w.r>d0&&w.r<d1){w.hitT=true;if(shOn){blocks++;sndBlock();floatT('포지션 방어!','#8ae0ff',P.x,2.8,P.z,1.4)}else{anchor=null;snaps++;sndSnap();say('쇼크 파동이 와이어를 끊었어요 — K 길게 = 헤지 보호막',2.6)}}}
          if(w.r>8){scene.remove(w.m);scene.remove(w.ring);waves.splice(i,1)}}}
      /* 스파크 */
      for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.life-=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;s.m.position.set(s.x,1,s.z);if(hyp(P.x-s.x,P.z-s.z)<.55){if(shOn){blocks++;sndBlock();s.life=0}else{hurt('스퀴즈 스파크에 맞았어요',s.x,s.z);s.life=0}}if(s.life<=0||Math.abs(s.x)>BX0+1||Math.abs(s.z)>BZ0+1){scene.remove(s.m);sparks.splice(i,1)}}
      /* 루머 안개 */
      slow=1;fogs.forEach(f=>{if(!f.on)return;const dx=f.tx-f.x,dz=f.tz-f.z,d=hyp(dx,dz);if(d<.4){f.tx=rnd(-10,10);f.tz=rnd(-5.5,5.5)}else{f.x+=dx/d*.8*dt;f.z+=dz/d*.8*dt}if(hyp(P.x-f.x,P.z-f.z)<f.r)slow=.5});
      /* 단계 */
      if(profit>=S0.goal){if(stg<2){state='stage';stgT=0;shout(['금·은 페어 수익 확정!','테크 페어 수익 확정!'][stg],1.6);sndWin()}else win()}}
    else if(state==='stage'){stgT+=dt;if(stgT>2.0){loadStage(stg+1);state='play'}}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-8,8),4,rnd(-4,4),8,[0xffd447,0xffffff,0xffc83a],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.4*slow;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(anchor){const dx=anchor.x-P.x,dz=anchor.z-P.z,d=hyp(dx,dz);if(d>9){P.vx+=dx/d*(d-9)*2.2*dt;P.vz+=dz/d*(d-9)*2.2*dt}}
    if(L2>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  const line=(m,ax,az,bx,bz,y,w)=>{const dx=bx-ax,dz=bz-az,L=hyp(dx,dz)||.01;m.position.set((ax+bx)/2,y,(az+bz)/2);m.rotation.set(0,-Math.atan2(dz,dx),0);m.scale.set(L,w,w)};
  const ZC={N:0x6ae0ff,G:0xffd447,R:0xff3a2a};
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win'||state==='stage'||okT>0)pose(meP,'cheers',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(shOn)pose(meP,'pray',t*3);else if(gestT>0)pose(meP,'aim',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    cores.forEach(c=>{c.g.position.set(c.x,0,c.z);c.sp.position.y=.55+Math.sin(t*2+c.x)*.08;c.ring.position.y=.75+.25*Math.sin(t*2.4+c.x);c.ring.material.opacity=.35+.3*Math.sin(t*3);c.sp.scale.setScalar(1.5*(anchor===c?1.15+.07*Math.sin(t*10):1));if(c.spin)c.spin.rotation.y=t*2.2;
      {const ch=(c.side==='A'?1:-1)*(c.p.g*9.5-.6)*(c.p.ph==='snap'?0:1),k=ch.toFixed(1);if(c.pk!==k&&(!c.pT||t-c.pT>.18)){c.pk=k;c.pT=t;const old=c.lb.material.map;c.lb.material.map=priceTex(c,+k);old&&old.dispose()}}
      const tgt=anchor?partner(anchor)===c:zone(c.p.g)==='G';c.halo.material.opacity=anchor===c?.8:tgt&&state==='play'?.45+.4*Math.sin(t*7):0;c.halo.material.color.setHex(anchor===c?0xffd447:anchor?0x6ae0ff:0xffd447)});
    pairs.forEach(p=>{const z=zone(p.g),col=ZC[z];line(p.lc,p.A.x,p.A.z,p.B.x,p.B.z,1,z==='R'?.06:.08+(z==='G'?.04*Math.sin(t*8):0));line(p.lg,p.A.x,p.A.z,p.B.x,p.B.z,1,z==='G'?.42:.26);p.lc.material.color.setHex(col);p.lg.material.color.setHex(col);p.lc.material.opacity=z==='G'?(Math.sin(t*14)>-.3?.95:.3):.75;p.lg.material.opacity=z==='G'?.28:.14;
      p.bolts.forEach((b,k)=>{b.visible=z==='R';if(z!=='R')return;const f0=k/4,f1=(k+1)/4;const nx=-(p.B.z-p.A.z),nz=p.B.x-p.A.x,nL=hyp(nx,nz)||1;const j0=k===0?0:rnd(-.6,.6),j1=k===3?0:rnd(-.6,.6);const ax=p.A.x+(p.B.x-p.A.x)*f0+nx/nL*j0,az=p.A.z+(p.B.z-p.A.z)*f0+nz/nL*j0,bx=p.A.x+(p.B.x-p.A.x)*f1+nx/nL*j1,bz=p.A.z+(p.B.z-p.A.z)*f1+nz/nL*j1;line(b,ax,az,bx,bz,1+rnd(-.15,.15),.07)});
      const key=z==='G'?multOf(p.g).toFixed(1):z;if(p.mk!==key){p.mk=key;p.mu.material.map=multTex(key)}p.mu.position.set((p.A.x+p.B.x)/2,1.9+(z==='G'?.1*Math.sin(t*6):0),(p.A.z+p.B.z)/2);p.mu.visible=p.ph!=='snap'});
    if(anchor&&state==='play'){tether.visible=tetherG.visible=true;line(tether,P.x,P.z,anchor.x,anchor.z,1,.09);line(tetherG,P.x,P.z,anchor.x,anchor.z,1,.3);const c=shOn?0x6ad0ff:0xffd447;tether.material.color.setHex(c);tetherG.material.color.setHex(c);tether.material.opacity=.7+.3*Math.sin(t*12)}else tether.visible=tetherG.visible=false;
    shieldM.position.set(P.x,1,P.z);shieldM.material.opacity=shOn?.2+.08*Math.sin(t*14):0;shieldR.position.set(P.x,.08,P.z);shieldR.material.opacity=shOn?.7:0;
    sparks.forEach(s=>s.m.scale.setScalar(.9+.3*Math.sin(t*30)));
    fogs.forEach(f=>{f.g.position.set(f.x,0,f.z);f.g.rotation.y=t*.2});
    /* HUD */
    hpE.textContent=(stg+1)+'단계 · '+STG[stg].n;rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>황금빛으로 벌어진 페어 — 한쪽 K → 반대쪽 K</span><small>초록 = 수익 미미 · 황금 = 고배율 · 붉은 번개 = 손실</small>`;
    glU.style.width=(shOn?shield/2.4*100:shCd>0?(1-shCd/2.2)*100:100)+'%';glS.textContent=shOn?'헤지 보호막 작동 중':shCd>0?'헤지 재충전':'헤지 보호막 (K 길게)';
    grS.textContent='펀드 수익률 '+Math.round(profit)+'% / 100%';grU.style.width=profit+'%';
    pips.forEach((e,i)=>{e.className=i<stg||(state==='win')?'ok':i===stg?'go':''});
    posE.textContent=anchor?(anchor.name+' 숏 락온 → '+partner(anchor).name+' 로!'):'포지션 없음';posE.className='pos'+(shOn?' sh':anchor?' on':'');
    const al=[];if(state==='play'){if(waves.some(w=>w.t<w.w))al.push('시장 쇼크 파동 경고 — 붉은 점에서 퍼져요');if(pairs.some(p=>p.ph==='shock'&&zone(p.g)==='R'))al.push('과열! 붉은 번개 — 지금 체결하면 손실');if(slow<1)al.push('루머 안개 — 느려져요')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const n=nearCore();if(n){if(anchor&&n===partner(anchor)){const z=zone(n.p.g);pr=z==='G'?'K : 차익 체결! x'+multOf(n.p.g).toFixed(1):z==='R'?'K : 체결 (과열 — 손실 위험)':'K : 체결 (수익 미미)'}else if(anchor===n)pr='K : 락온 풀기';else if(!anchor)pr=zone(n.p.g)==='G'?'K : 숏 락온!':'K : 락온 (벌어질 때까지 기다려도 OK)';else pr='K : 이 코어로 락온 변경'}else if(anchor)pr=partner(anchor).name+' 코어로 이동 · K 길게 = 헤지'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(0,0,20,.5) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    const cx=P.x*.25,cz=P.z*.2;cam.position.set(sx+cx,18.5-punch*1.2+sy,cz+13.4-punch*.8);cam.lookAt(cx,0,cz+.4);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[금융인 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__fnDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),loadStage,zone,
    get pairs(){return pairs},get cores(){return cores},get anchor(){return anchor},get state(){return state},get mist(){return mist},get profit(){return profit},get stg(){return stg},get waves(){return waves},get sparks(){return sparks},get shOn(){return shOn},
    get stats(){return{trades,perfects,hits,reds,collapses,snaps,blocks}},set wvT(v){wvT=v}};
  rdFont();
  overlay(`<h2 class="howh">📈 벌어진 쌍둥이</h2><p>똑같이 움직이던 두 종목이 벌어졌다.<br>황금빛 순간에 묶어 차익을 낚아라!</p><p>W A S D 이동 · K 잡기 → 반대쪽에서 체결 (길게 누르면 방패)<br>붉은 번개 때 체결하면 손해다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_fin={title:'금융인 게임',run};
})();
