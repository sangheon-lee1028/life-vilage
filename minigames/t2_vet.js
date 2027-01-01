/* ===== 수의사 게임 — 꼬리·귀 신호 읽기 & 겁먹은 동물 달래기 (직업별 미니게임 · 수의사) =====
 * 동물병원에서 동물 케어 정원으로. 겁먹은 고양이·강아지·토끼·여우를 놀라게 하지 않고 달래서 치료한다.
 * 동물마다 다가가는 법이 다르다 —
 *   고양이 : 꼬리 채찍질·귀 눕힘이면 멈추고, 천천히 눈 깜빡이면 다가가 K
 *   강아지 : 붉은 시선(정면)으로 들어가면 무서워함 → 옆·뒤로 돌아가 K
 *   토끼   : 당근 밭에서 K로 당근을 들고 와 떨어뜨리면 먹으러 옴 → 먹는 동안 뒤에서 K
 *   여우   : 경계 링이 숨처럼 부풀었다 줄어듦 → 날숨(푸른 링) 때 K로 호흡 맞추기
 * 신뢰가 차면 치료 — 고양이 가시 뽑기(K 꾹·떼기) / 강아지·여우 붕대 감기(K 후 한 바퀴) / 토끼 엉킨 가시 떼기 / 여우 소독
 * 시간 제한 없음, 점프 없음. 실수 = 놀라게 해서 도망 · 치료 실패 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const RZ=60,PR=.45,FR=12;
const CSS=`#mgVt{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgVt canvas.main{display:block;width:100%;height:100%}
#mgVt .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgVt .hud b{font-size:20px;white-space:nowrap}
#mgVt .hud .mid{text-align:center;font-size:17px}
#mgVt .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgVt .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgVt .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgVt .bar.f i{background:#7ed957}


#mgVt .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgVt .msg.on{opacity:1}
#mgVt .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgVt .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgVt .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgVt .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgVt .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgVt .ov b{font-weight:800;color:#fff3b0}
#mgVt .ov .keys{font-size:15px;color:#ffe9a8}
#mgVt .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgVt .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgVt .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgVt .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgVt .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgVt .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgVt .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgVt .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgVt .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgVt .ic ul.rl li.w{border-left-color:#ff5a48}
#mgVt .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgVt .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgVt .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgVt .ov{padding:20px 16px 44px}#mgVt .ic{gap:10px;padding:26px 22px 22px}#mgVt .ic h2{font-size:34px}#mgVt .ic p.lead{font-size:18px;line-height:1.4}#mgVt .ic ul.rl{gap:6px}#mgVt .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgVt .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgVt .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgVt .ic h2{font-size:36px}#mgVt .ic ul.rl li{font-size:16px}}
#mgVt .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgVt .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgVt .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgVt .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgVt .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgVt .bar{height:5px;margin-top:2px}#mgVt .hud b{font-size:16px}}
@media (pointer:coarse){#mgVt .stick{display:block}#mgVt .btn{display:flex}}







#mgVt canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgVt .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgVt .radio.on{opacity:1}
#mgVt .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgVt .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgVt .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgVt .radio{top:36px;font-size:11.5px}#mgVt canvas.map{top:34px;width:90px;height:58px}#mgVt .hud b{font-size:16px}}

#mgVt .ov{background:rgba(6,10,6,.94)}
#mgVt .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgVt .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgVt .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgVt .ic ul.rl li b{color:#ffe27a}
#mgVt .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgVt .ic p.lead{font-size:20px}#mgVt .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgVt .ic ul.rl li{font-size:16px}}
#mgVt canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgVt .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgVt .fade.on{opacity:.85}
#mgVt .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgVt .bigmsg.on{opacity:1;transform:scale(1)}
#mgVt .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgVt .gauge.on{display:block}
#mgVt .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgVt .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgVt .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgVt .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgVt .msg{font-size:28px;color:#fff}
#mgVt .hud b{font-size:22px}
@media (max-width:600px){#mgVt .bigmsg{font-size:44px}}
`;
const CSS2=`#mgVt{background:#1e2a1a}
#mgVt .cards{position:absolute;right:10px;top:40px;display:flex;flex-direction:column;gap:5px;align-items:flex-end;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgVt .cards b{display:block;min-width:190px;padding:4px 9px;border-radius:10px;background:#000a;border:2px solid #fff4;font-weight:800}
#mgVt .cards b.ok{border-color:#9affc8;background:#0a3a2acc}#mgVt .cards b.tr{border-color:#7ad8ff}#mgVt .cards b.hot{border-color:#ff6a4a;box-shadow:0 0 10px #ff6a4a}
#mgVt .cards s{display:block;height:6px;border-radius:3px;background:#0008;margin-top:3px;overflow:hidden;text-decoration:none}#mgVt .cards s i{display:block;height:100%}
#mgVt .sig{position:absolute;left:10px;bottom:12px;width:210px;height:150px;border:2px solid #6a8a4a;border-radius:12px;background:#121a0cd8;pointer-events:none}
#mgVt .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#fffaf0;color:#3a2a1a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgVt .bub.on{opacity:1}#mgVt .bub small{display:block;font-size:13px;color:#5a8a3a;margin-bottom:4px}
#mgVt .fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:25}
#mgVt .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgVt .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffc08a;text-shadow:0 2px 0 #2a0800,0 0 14px #ff6a2a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(30,10,0,.55) 20%,rgba(30,10,0,.55) 80%,transparent);padding:6px 0}#mgVt .alert.on{opacity:1}
#mgVt .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#fffaf0;border:4px solid #6ac85a;border-radius:16px;color:#2a3a1a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgVt .slate div{padding:18px 10px}#mgVt .slate small{display:block;font-size:15px;color:#5a8a3a;margin-top:6px}
#mgVt .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1a2a14;border:2px solid #6ac85a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgVt .rep b{color:#bfffa0}
@media (max-width:640px){#mgVt .sig{width:150px;height:110px;bottom:90px}#mgVt .cards b{min-width:140px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgVtCss')){const s=document.createElement('style');s.id='mgVtCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgVt';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xbfe0f0);scene.fog=new THREE.Fog(0xbfe0f0,30,66);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xfff8e8,0x4a6a3a,.8);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xfff0d8,.6);sun.position.set(-8,18,10);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,lerp=(a,b,u)=>a+(b-a)*u;
  const angD=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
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
  const sndPurr=()=>{for(let k=0;k<6;k++)noise(.09,140,2,'lowpass',.12,null);for(let k=0;k<5;k++)tone(70,60,.08,'sawtooth',.03,k*.1)};
  const sndWag=()=>{tone(660,880,.12,'sine',.06);tone(880,1100,.12,'sine',.05,.12)};
  const sndHiss=()=>noise(.55,5000,1,'highpass',.12);
  const sndGrowl=()=>{tone(110,90,.5,'sawtooth',.05);noise(.4,300,2,'lowpass',.06)};
  const sndSqueak=()=>tone(1800,2400,.1,'sine',.05);
  const sndYip=()=>{tone(900,1300,.12,'triangle',.06);tone(1300,800,.15,'triangle',.05,.12)};
  const sndBreath=()=>noise(.8,700,1,'lowpass',.035,300);
  const sndHeal=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,f,1,'sine',.07,i*.09))};
  const sndMis=()=>{tone(311,277,.35,'triangle',.08);tone(330,294,.35,'triangle',.05)};
  const sndTick=()=>tone(660,660,.12,'sine',.1);
  const sndPick=()=>{tone(523,784,.15,'sine',.07);noise(.12,2000,1,'bandpass',.04)};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};

  /* ---- 공용 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const heartT=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#ff6a8a';g.beginPath();g.moveTo(32,54);g.bezierCurveTo(6,36,8,10,32,22);g.bezierCurveTo(56,10,58,36,32,54);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(22,24,5,0,7);g.fill()});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add,map){if(puffs.length>220)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:map||softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  const hearts=(x,y,z,n)=>{for(let k=0;k<n;k++)puff(x+rnd(-.5,.5),y+rnd(0,.4),z+rnd(-.5,.5),0xffffff,.45,1.3,1.1,.3,.95,false,heartT)};
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#14200c';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 동물병원 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const tileT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f4f0e4';g.fillRect(0,0,w,h);g.strokeStyle='#ddd4c0';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke()}});tileT.wrapS=tileT.wrapT=THREE.RepeatWrapping;tileT.repeat.set(4,3);
    BX(12,.1,10,M(0xffffff,{map:tileT}),0,-.05,0,room);const wallM=M(0xe8f4e0);BX(12,6,.2,wallM,0,3,-5,room);BX(.2,6,10,wallM,-6,3,0,room);BX(.2,6,10,wallM,6,3,0,room);BX(12,1.1,.22,M(0x8ac86a),0,.55,-4.88,room);
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.3),MB(0xffffff,{map:canvasTex(180,130,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#4a9a3a';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('행복 동물병원',w/2,30);g.fillStyle='#e8a84a';[[90,85,22],[60,58,9],[78,50,9],[102,50,9],[120,58,9]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()})})}));p.position.set(-2.2,3.4,-4.88);room.add(p)}
    /* 진료대 */
    BX(2.2,.12,1.1,M(0xd8dee4),.8,1.0,-.4,room);[[-.2,-.8],[1.8,-.8],[-.2,0],[1.8,0]].forEach(([x,z])=>CY(.05,.05,1,M(0xb8c0c8),x,.5,z,room,6));
    /* 케이지 */
    for(let k=0;k<3;k++){const x=3.4+k*1.0;BX(.9,.8,.8,M(0xf0f0f0),x,.4,-4.3,room);for(let j=0;j<5;j++)BX(.03,.7,.03,M(0x8a8a8a),x-.36+j*.18,.45,-3.88,room)}
    for(let k=0;k<3;k++){const x=3.4+k*1.0;BX(.9,.8,.8,M(0xf0f0f0),x,1.25,-4.3,room)}
    BX(2.6,1.0,.8,M(0xc8a878),-4,.5,-3.5,room);BX(2.6,.1,.9,M(0xa88858),-4,1.05,-3.5,room);
    CY(.32,.24,.5,M(0xffffff),-5,.25,1.6,room,12);for(let k=0;k<5;k++)SPH(rnd(.25,.38),M(pick([0x3a9a5a,0x4aa84a])),-5+rnd(-.2,.2),.7+k*.13,1.6+rnd(-.2,.2),room)}

  /* 방 꾸미기: 길을 막지 않게 벽에 붙이거나 바닥에 납작하게 */
  {const P=(w,h,map,x,y,z,ry,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);m.rotation.y=ry||0;room.add(m);return m};
    const flat=(w,d,map,x,y,z,o)=>{const m=P(w,d,map,x,y,z,0,o);m.rotation.x=-Math.PI/2;return m};
    const walls=map=>{P(12,6,map,0,3,-4.89);P(9.9,6,map,-5.89,3,.05,Math.PI/2);P(9.9,6,map,5.89,3,.05,-Math.PI/2)};
    const win=(x,y,z,ry,sky)=>P(2.2,1.7,canvasTex(220,170,(g,w,h)=>{g.fillStyle='#f4ecd8';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);
      g.fillStyle=sky[2];for(let i=0;i<7;i++){g.fillRect(12+i*29,h-60-(i*37%50),24,48+(i*37%50))}g.fillStyle='#f4ecd8';g.fillRect(w/2-4,8,8,h-16);g.fillRect(8,h/2-4,w-16,8)}),x,y,z,ry,{emissive:0x333333});
    const clock=(x,y)=>P(.8,.8,canvasTex(96,96,(g)=>{g.fillStyle='#4a3a34';g.beginPath();g.arc(48,48,47,0,7);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.fillStyle='#4a3a34';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(48+Math.sin(a)*33-2,48-Math.cos(a)*33-2,4,4)}g.lineWidth=5;g.strokeStyle='#4a3a34';g.beginPath();g.moveTo(48,48);g.lineTo(48,22);g.moveTo(48,48);g.lineTo(68,56);g.stroke()}),x,y,-4.84,0,{transparent:true});
    walls(canvasTex(512,256,(g,w,h)=>{g.fillStyle='#cfe3c4';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,0,14,h)}g.fillStyle='rgba(120,160,110,.35)';for(let i=0;i<22;i++){const x=(i*97)%w,y=18+(i*53)%150;g.beginPath();g.arc(x,y+7,6,0,7);g.fill();[[-7,-2],[-2,-7],[4,-7],[9,-2]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,2.6,0,7);g.fill()})}
      g.fillStyle='#8a6a44';g.fillRect(0,h-52,w,52);g.fillStyle='#f4ecd8';g.fillRect(0,h-56,w,6);for(let x=0;x<w;x+=26){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,h-50,2,50)}}));
    flat(11.8,9.9,canvasTex(472,396,(g,w,h)=>{for(let y=0;y*44<h;y++)for(let x=0;x*44<w;x++){g.fillStyle=(x+y)%2?'#8fb3a6':'#bdb08e';g.fillRect(x*44,y*44,44,44);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x*44+2,y*44+2,40,3)}
      g.fillStyle='rgba(120,90,60,.35)';for(let i=0;i<6;i++){const x=70+i*24,y=360-i*26+(i%2)*14;g.beginPath();g.arc(x,y,6,0,7);g.fill();[[-6,-7],[0,-10],[6,-7]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,y+b,2.4,0,7);g.fill()})}}),0,.012,.05);
    flat(3.6,2.2,canvasTex(180,110,(g,w,h)=>{g.fillStyle='#e8a85a';g.fillRect(0,0,w,h);g.fillStyle='#f6ddb0';g.fillRect(10,10,w-20,h-20);g.fillStyle='#e8a85a';g.fillRect(18,18,w-36,h-36)}),.8,.022,-.4);
    win(1.6,3.3,-4.84,0,['#8accf0','#eaf8ff','#7ab868']);clock(-.2,4.2);
    /* 케이지 위 약품 선반 */
    for(const y of [2.35,3.25]){BX(2.9,.08,.4,M(0xa87a4a),4.4,y,-4.68,room);for(let k=0;k<7;k++){const x=3.2+k*.4;CY(.13,.13,.34+(k%3)*.08,M([0xf4f0e8,0xe87a7a,0x6ab0d8,0xf0c860][(k+(y>3?1:0))%4]),x,y+.22+(k%3)*.04,-4.66,room,10);CY(.1,.1,.06,M(0x4a5a6a),x,y+.43+(k%3)*.08,-4.66,room,10)}}
    /* 사료 포대 */
    [[-1.3,0xd8884a],[-.65,0x5a8ac8],[0,0xc85a6a]].forEach(([x,c])=>{BX(.55,.85,.36,M(c),x,.43,-4.52,room);BX(.36,.3,.02,M(0xfff4dc),x,.5,-4.33,room);BX(.5,.12,.3,M(c),x,.9,-4.52,room)});
    /* 옆벽: 강아지·고양이 그림, 대기 의자 */
    const poster=(t,c)=>canvasTex(140,180,(g,w,h)=>{g.fillStyle='#7a5a3a';g.fillRect(0,0,w,h);g.fillStyle='#fff8ea';g.fillRect(7,7,w-14,h-14);g.fillStyle=c;g.beginPath();g.arc(70,92,34,0,7);g.fill();for(const s of [-1,1]){g.beginPath();g.moveTo(70+s*12,62);g.lineTo(70+s*34,44);g.lineTo(70+s*33,80);g.fill()}g.fillStyle='#2a1a14';g.fillRect(56,86,7,7);g.fillRect(78,86,7,7);g.beginPath();g.arc(70,103,5,0,7);g.fill();g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(t,70,158)});
    P(1.3,1.7,poster('예방접종','#d89a5a'),-5.86,3.2,-2.4,Math.PI/2);P(1.3,1.7,poster('중성화 상담','#8a8f9a'),-5.86,3.2,-.4,Math.PI/2);
    win(5.86,3.2,-1.2,-Math.PI/2,['#8accf0','#eaf8ff','#7ab868']);
    BX(.6,.12,2.4,M(0x5a9ab8),-5.55,.6,-1.4,room);BX(.14,.7,2.4,M(0x5a9ab8),-5.8,1.0,-1.4,room);for(const z of [-2.4,-.4])BX(.5,.55,.1,M(0x6a6a72),-5.55,.3,z,room)}
  /* ================= 동물 케어 정원 ================= */
  const gdn=new THREE.Group();scene.add(gdn);
  const grassT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const c=rnd(-40,10)|0;g.fillStyle=`rgba(${200+c},${235+c},${190+c},.55)`;g.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(3,7))}});grassT.wrapS=grassT.wrapT=THREE.RepeatWrapping;grassT.repeat.set(5,5);
  {const f=new THREE.Mesh(new THREE.CircleGeometry(34,64),M(0x7ab85a,{map:grassT}));f.rotation.x=-Math.PI/2;f.position.y=-.02;gdn.add(f)}
  /* 울타리 · 나무 · 덤불 · 꽃 */
  for(let i=0;i<44;i++){const a=i/44*TAU,r=13.2;const x=Math.cos(a)*r,z=Math.sin(a)*r;BX(.18,1.1,.18,M(0xf4efe0),x,.55,z,gdn);const a2=(i+.5)/44*TAU;const b=BX(1.9,.14,.1,M(0xf4efe0),Math.cos(a2)*r,.8,Math.sin(a2)*r,gdn);b.rotation.y=-a2+Math.PI/2;const b2=BX(1.9,.14,.1,M(0xf4efe0),Math.cos(a2)*r,.4,Math.sin(a2)*r,gdn);b2.rotation.y=-a2+Math.PI/2}
  for(let i=0;i<12;i++){const a=i/12*TAU+.2,r=rnd(14.5,17);const g=new THREE.Group();g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);gdn.add(g);CY(.25,.35,2.4,M(0x7a5232),0,1.2,0,g,8);const lm=M(pick([0x4a9a3a,0x5aaa4a,0x3a8a3a]));SPH(1.5,lm,0,3.2,0,g);SPH(1.1,lm,.8,2.8,.4,g);SPH(1.0,lm,-.7,3.0,-.4,g)}
  const bushes=[[-10.2,-2],[10.4,-1],[-3.5,-10.4],[4.2,-10.3],[-10,6.4],[9.6,7.2],[1,11]];bushes.forEach(([x,z])=>{for(let k=0;k<3;k++)SPH(rnd(.7,1),M(0x3a8a3a),x+rnd(-.6,.6),.5,z+rnd(-.6,.6),gdn).scale.y*=.75});
  for(let i=0;i<120;i++){const a=rnd(0,TAU),r=rnd(3,12.6);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.random()<.5){const pc=M(pick([0xffffff,0xffd447,0xff8ab0,0xb88aff]));for(let k=0;k<4;k++){const p=SPH(.06,pc,x+Math.cos(k*1.57)*.07,.12,z+Math.sin(k*1.57)*.07,gdn);p.scale.y*=.5}}else{for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.ConeGeometry(.04,.3,4),M(0x5aa84a));b.position.set(x+rnd(-.1,.1),.15,z+rnd(-.1,.1));gdn.add(b)}}}
  /* 진료 매트 (가운데) */
  const MATS=[[-1.7,-1.4],[1.7,-1.4],[-1.7,1.6],[1.7,1.6]];
  MATS.forEach(([x,z],i)=>{BX(2.2,.08,1.7,M([0x8ad8f0,0xf0b0c8,0xf8e08a,0xb8e8a0][i]),x,.04,z,gdn);BX(1.9,.02,1.4,M(0xffffff),x,.09,z,gdn).material.color.setHex(0xfafaf4)});
  {const kit=new THREE.Group();kit.position.set(0,0,.1);gdn.add(kit);BX(.8,.5,.55,M(0xffffff),0,.25,0,kit);BX(.3,.08,.04,M(0xe83a3a),0,.3,.29,kit);BX(.08,.3,.04,M(0xe83a3a),0,.3,.29,kit)}
  /* 당근 밭 */
  const CARROT={x:0,z:9.2};{const g=new THREE.Group();g.position.set(CARROT.x,0,CARROT.z);gdn.add(g);BX(3,.25,1.6,M(0x7a5032),0,.12,0,g);for(let k=0;k<8;k++){const x=-1.2+(k%4)*.8,z=k<4?-.4:.4;const c=new THREE.Mesh(new THREE.ConeGeometry(.12,.35,6),M(0xff8a2a));c.rotation.x=Math.PI;c.position.set(x,.3,z);g.add(c);for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.ConeGeometry(.05,.35,4),M(0x4ab83a));l.position.set(x+rnd(-.06,.06),.6,z+rnd(-.06,.06));l.rotation.z=rnd(-.4,.4);g.add(l)}}const lb=lab('당근 밭 · K로 뽑기','#ffc88a',.85);lb.position.y=1.6;g.add(lb);CARROT.lb=lb;CARROT.g=g}
  const carrotMesh=()=>{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.16,.55,6),M(0xff8a2a));c.rotation.z=Math.PI/2;g.add(c);for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.ConeGeometry(.06,.35,4),M(0x4ab83a));l.position.set(.38,0,rnd(-.08,.08));l.rotation.z=-Math.PI/2+rnd(-.3,.3);g.add(l)}return g};
  const carryC=carrotMesh();carryC.visible=false;scene.add(carryC);
  let groundC=null;

  /* ---- 동물 모형 ---- */
  function quad(o){const g=new THREE.Group();const root=new THREE.Group();root.scale.setScalar(o.sc);g.add(root);const cm=M(o.col),bm=M(o.belly),dm=M(o.dark);
    const body=new THREE.Group();body.position.y=o.leg+o.bh/2;root.add(body);BX(o.bw,o.bh,o.bl,cm,0,0,0,body);BX(o.bw*.82,o.bh*.3,o.bl*.82,bm,0,-o.bh*.38,.02,body);if(o.chest)BX(o.bw*.7,o.bh*.6,.06,bm,0,0,o.bl/2+.01,body);
    const hd=new THREE.Group();hd.position.set(0,o.bh*.35,o.bl/2);body.add(hd);const hs=o.hs;BX(hs,hs*.85,hs*.9,cm,0,hs*.32,hs*.25,hd);
    if(o.sn>0){BX(hs*.52,hs*.34,o.sn,bm,0,hs*.12,hs*.7+o.sn/2-.02,hd);BX(.11,.08,.06,dm,0,hs*.26,hs*.7+o.sn-.01,hd)}else BX(.08,.06,.04,M(0xff9ab0),0,hs*.25,hs*.71,hd);
    const lids=[];[-1,1].forEach(s=>{BX(.09,.1,.03,M(0x1a1008),s*hs*.24,hs*.45,hs*.71,hd);const l=BX(.11,.12,.035,cm,s*hs*.24,hs*.5,hs*.715,hd);l.scale.y=.05;l.position.y=hs*.5;lids.push(l);BX(.05,.03,.035,M(0xffffff),s*hs*.24+.02,hs*.48,hs*.716,hd)});
    const ears=[];[-1,1].forEach(s=>{const e=new THREE.Group();e.position.set(s*hs*.3,hs*.72,hs*.18);hd.add(e);
      if(o.ear==='tri'){const c=new THREE.Mesh(new THREE.ConeGeometry(o.ew,o.eh,4),cm);c.position.y=o.eh/2;c.rotation.y=Math.PI/4;e.add(c);if(o.tip){const t=new THREE.Mesh(new THREE.ConeGeometry(o.ew*.45,o.eh*.42,4),dm);t.position.y=o.eh*.8;t.rotation.y=Math.PI/4;e.add(t)}const inn=new THREE.Mesh(new THREE.ConeGeometry(o.ew*.55,o.eh*.6,4),M(0xffb8c0));inn.position.set(0,o.eh*.38,.04);inn.rotation.y=Math.PI/4;e.add(inn)}
      else if(o.ear==='long'){BX(.15,o.eh,.07,cm,0,o.eh/2,0,e);BX(.08,o.eh*.8,.02,M(0xffb8c8),0,o.eh/2,.045,e);e.rotation.z=s*.12}
      else{e.position.y=hs*.6;e.position.x=s*hs*.52;BX(.12,o.eh,.24,dm,0,-o.eh/2+.06,0,e)}
      ears.push({e,s})});
    const tail=new THREE.Group();tail.position.set(0,o.bh*.25,-o.bl/2);body.add(tail);const tsegs=[];
    if(o.tail==='puff'){SPH(.16,M(0xffffff),0,0,-.08,tail)}
    else if(o.tail==='bushy'){[[.09,.06,-.16,cm],[.14,.13,-.36,cm],[.17,.21,-.6,cm],[.15,.28,-.82,cm],[.11,.33,-1.0,bm]].forEach(([r,y,z,mm])=>{const s=SPH(r,mm,0,y,z,tail);s.scale.z*=1.35;tsegs.push(s)})}
    else{let prev=tail;for(let k=0;k<o.tn;k++){const sg=new THREE.Group();sg.position.z=k?-o.tl:0;prev.add(sg);BX(.08,.08,o.tl,k===o.tn-1&&o.tipTail?dm:cm,0,0,-o.tl/2,sg);sg.rotation.x=-.25;tsegs.push(sg);prev=sg}}
    const legs=[];[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([sx,sz])=>{const lg=new THREE.Group();lg.position.set(sx*(o.bw/2-o.lw/2),-o.bh/2+.02,sz*(o.bl/2-o.lw*.8));body.add(lg);BX(o.lw,o.leg,o.lw,cm,0,-o.leg/2,0,lg);BX(o.lw*1.05,o.leg*.28,o.lw*1.1,o.sock?dm:bm,0,-o.leg*.86,.01,lg);legs.push(lg)});
    const wound=new THREE.Mesh(new THREE.PlaneGeometry(.28,.28),new THREE.MeshBasicMaterial({map:canvasTex(64,64,(gg,w,h)=>{gg.clearRect(0,0,w,h);gg.fillStyle='rgba(200,30,40,.85)';gg.beginPath();gg.ellipse(32,32,22,14,.4,0,7);gg.fill();gg.strokeStyle='#7a0a10';gg.lineWidth=4;gg.beginPath();gg.moveTo(18,26);gg.lineTo(46,38);gg.stroke()}),transparent:true,depthWrite:false}));wound.position.set(o.bw/2+.01,0,0);wound.rotation.y=Math.PI/2;body.add(wound);
    const band=BX(o.bw*1.06,o.bh*.3,.2,M(0xffffff),0,0,-o.bl*.1,body);band.visible=false;
    return{g,root,body,hd,ears,tail,tsegs,legs,lids,wound,band,o}}
  const KINDS={
    cat:{nm:'고양이',sc:1.4,col:0x9a9aa6,belly:0xf0f0f4,dark:0x4a4a54,bw:.5,bh:.46,bl:.9,leg:.34,lw:.13,hs:.5,sn:0,ear:'tri',ew:.12,eh:.24,tail:'thin',tn:5,tl:.16,chest:1,sock:0},
    dog:{nm:'강아지',sc:1.35,col:0xd8a860,belly:0xf8e8cc,dark:0x7a4a22,bw:.6,bh:.56,bl:1.1,leg:.46,lw:.17,hs:.56,sn:.28,ear:'flop',eh:.34,tail:'thin',tn:3,tl:.17,chest:1,sock:0},
    rab:{nm:'토끼',sc:1.35,col:0xf4efe8,belly:0xffffff,dark:0xb8a8a8,bw:.52,bh:.5,bl:.72,leg:.16,lw:.17,hs:.46,sn:0,ear:'long',eh:.58,tail:'puff',chest:0,sock:0},
    fox:{nm:'여우',sc:1.42,col:0xe2722a,belly:0xfff4e8,dark:0x2a1a12,bw:.48,bh:.48,bl:1.02,leg:.42,lw:.12,hs:.48,sn:.3,ear:'tri',ew:.14,eh:.3,tip:1,tail:'bushy',chest:1,sock:1}};
  const ringG=new THREE.RingGeometry(.88,1,64);
  const animals=[['cat',-7.4,-4.6],['dog',7.6,-4.2],['rab',-7.2,5.0],['fox',7.0,5.6]].map(([k,x,z],i)=>{const o=KINDS[k];const q=quad(o);q.g.position.set(x,0,z);gdn.add(q.g);
    const ring=new THREE.Mesh(ringG,new THREE.MeshBasicMaterial({color:0xffc83a,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.07;gdn.add(ring);
    const ring2=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({color:0xff6a3a,transparent:true,opacity:.08,depthWrite:false}));ring2.rotation.x=-Math.PI/2;ring2.position.y=.06;gdn.add(ring2);
    const lb=lab(o.nm,'#fff',.9);gdn.add(lb);const st=lab('','#fff',.78);gdn.add(st);
    const a={i,k,o,q,ring,ring2,lb,st,x,z,hd:Math.atan2(-x,-z),F:55,T:0,ph:'wild',mood:'tense',moodT:rnd(0,1.5),flee:null,run:0,hop:0,eat:0,gaze:0,gazeT:0,gazeTgt:0,br:rnd(0,3),s:0,R:3,hp:0,tr:{},spook:0,home:[x,z]};
    if(k==='dog'){const cone=new THREE.Mesh(new THREE.CircleGeometry(1,24,-.62,1.24),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));cone.rotation.x=-Math.PI/2;cone.position.y=.08;gdn.add(cone);a.cone=cone}
    return a});
  const FLEE=[...Array(8)].map((_,k)=>{const a=k/8*TAU+TAU/16;return[Math.cos(a)*9.2,Math.sin(a)*9.2]}).filter(([x,z])=>hyp(x-CARROT.x,z-CARROT.z)>3.5);
  /* 치료 도구 */
  const tensR=new THREE.Mesh(new THREE.RingGeometry(.92,1,56),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));tensR.rotation.x=-Math.PI/2;tensR.visible=false;gdn.add(tensR);
  const TB=[.58,.8],TV=l=>.5+l*1.6;const tensB=new THREE.Mesh(new THREE.RingGeometry(TV(TB[0]),TV(TB[1]),56),new THREE.MeshBasicMaterial({color:0x9affc8,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));tensB.rotation.x=-Math.PI/2;tensB.visible=false;gdn.add(tensB);
  let wrapM=null;const wrapArc=(x,z,p)=>{if(wrapM){gdn.remove(wrapM);wrapM.geometry.dispose()}if(p<=0)return;wrapM=new THREE.Mesh(new THREE.RingGeometry(1.75,2.0,48,1,0,TAU*Math.min(1,p)),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));wrapM.rotation.x=-Math.PI/2;wrapM.position.set(x,.1,z);gdn.add(wrapM)};
  const wrapGuide=new THREE.Mesh(new THREE.RingGeometry(1.2,2.6,48),new THREE.MeshBasicMaterial({color:0x7ad8ff,transparent:true,opacity:.12,depthWrite:false}));wrapGuide.rotation.x=-Math.PI/2;wrapGuide.position.y=.06;wrapGuide.visible=false;gdn.add(wrapGuide);
  const burrs=[];
  const spotM=new THREE.Group();gdn.add(spotM);spotM.visible=false;{const d=new THREE.Mesh(new THREE.RingGeometry(.4,.55,32),MB(0x9affc8,{transparent:true,opacity:.9,side:THREE.DoubleSide}));d.rotation.x=-Math.PI/2;d.position.y=.08;spotM.add(d);spotM.add(glow(0x9affc8,1.2,.6))}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'수의사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  const owner=(()=>{const p=mk({male:Math.random()<.5,age:34});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(2.4,0,.4);g.rotation.y=-Math.PI/2;room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const aShadows=animals.map(a=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.8),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;gdn.add(m);return m});
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}
  const claws=[];

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff6d8;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const cards=document.createElement('div');cards.className='cards';wrap.appendChild(cards);
  const sig=document.createElement('canvas');sig.className='sig';sig.width=210;sig.height=150;wrap.appendChild(sig);const sg=sig.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,cards,sig];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:2.4,hd:Math.PI,vx:0,vz:0,stun:0,cn:0,carrot:false};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,hold=null,
    startles=0,fails=0,pats=0,carrots=0,wraps=0,healed=0;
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
  const moving=()=>hyp(P.vx,P.vz)>.6;
  const dA=a=>hyp(a.x-P.x,a.z-P.z);
  const near=a=>dA(a)<2.0;
  const target=()=>{let b=null,bd=1e9;animals.forEach(a=>{if(a.ph==='healed'||a.flee)return;const d=dA(a);if(d<bd){bd=d;b=a}});return b};
  /* 동물별 '지금 무서워하는가' 판정 */
  function tenseNow(a){if(a.k==='cat')return a.mood==='tense';if(a.k==='dog')return inCone(a);if(a.k==='rab')return !(a.eat>0&&behind(a));if(a.k==='fox')return a.br<1.8;return true}
  function inCone(a){const ang=Math.atan2(P.x-a.x,P.z-a.z);return Math.abs(angD(ang,a.gaze))<.62&&dA(a)<a.R+1.2}
  function behind(a){const ang=Math.atan2(P.x-a.x,P.z-a.z);return Math.abs(angD(ang,a.hd))>1.3}
  const foxR=a=>{const base=4.4-a.s*.55,mn=2.1-a.s*.2;return a.br<1.8?lerp(mn,base,Math.sin(a.br/1.8*Math.PI/2)):lerp(base,mn,(a.br-1.8)/1.4)};
  const sigText=a=>{if(a.ph!=='wild')return a.ph==='healed'?'건강해졌어요':'치료를 기다려요';
    if(a.k==='cat')return a.mood==='tense'?'꼬리 채찍질 · 귀 눕힘 → 멈춰요':'천천히 눈 깜빡 → 다가가요';
    if(a.k==='dog')return inCone(a)?'정면 시선 안 → 옆·뒤로 돌아가요':'시선 밖 → 옆에서 다가가요';
    if(a.k==='rab')return a.eat>0?(behind(a)?'먹는 중 · 뒤쪽 → 다가가요':'먹는 중 · 정면은 피해요'):'귀 쫑긋 · 발 구르기 → 당근으로 꾀어요';
    return a.br<1.8?'들숨 · 링이 부풀어요 → 멈춰요':'날숨 · 푸른 링 → K로 호흡 맞추기'};
  function scare(a,amt,txt){if(a.ph!=='wild'||a.flee)return;a.F=Math.min(100,a.F+amt);if(txt)say(txt,1.8);if(a.F>=100)startle(a)}
  function startle(a){mist++;startles++;a.T=Math.max(0,a.T-30);if(a.k==='fox')a.s=Math.max(0,a.s-1);shake=.3;fadeDmg=.25;
    ({cat:sndHiss,dog:sndGrowl,rab:sndSqueak,fox:sndYip})[a.k]();floatT(a.k==='cat'?'하악!':a.k==='dog'?'으르릉!':a.k==='rab'?'쿵쿵!':'캥!','#ff9a7a',a.x,2.4,a.z,1.8);shout(a.o.nm+'가 놀라 도망쳤어요',1.6);say('놀라게 했어요 (실수 +1) — 신호를 읽고 천천히 다시 다가가요',2.6);
    const m=new THREE.Mesh(new THREE.RingGeometry(.85,1,40,1,0,TAU),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(a.x,.15,a.z);gdn.add(m);claws.push({m,x:a.x,z:a.z,t:0,hit:false});
    let best=null,bd=-1;FLEE.forEach(([x,z])=>{if(animals.some(o=>o!==a&&hyp(o.x-x,o.z-z)<3))return;const d=hyp(x-P.x,z-P.z)+rnd(0,2);if(d>bd&&hyp(x-a.x,z-a.z)>3){bd=d;best=[x,z]}});if(best){a.flee={tx:best[0],tz:best[1]}}a.eat=0}
  function calmFx(a,txt){a.T=Math.min(100,a.T+34);pats++;okT=.4;gestT=.6;floatT(txt,'#ffe0f0',a.x,2.6,a.z,1.8);hearts(a.x,1.6,a.z,4);a.F=Math.max(0,a.F-35);
    if(a.T>=100){a.T=100;toTreat(a)}}
  function toTreat(a){a.ph='treat';a.F=0;a.tr={};sndHeal();shout(a.o.nm+'가 마음을 열었어요!',1.8);
    const how={cat:'앞발에 가시! 가까이서 K를 꾹 — 초록 구간에서 떼요',dog:'다리 상처 — K로 붕대를 대고, 강아지 둘레를 한 바퀴 돌아요',rab:'털에 엉킨 가시 3개 — 표시된 곳마다 K',fox:'옆구리 상처 — 초록 표시에서 K로 소독한 뒤 붕대 한 바퀴'}[a.k];say(how,4);
    if(a.k==='rab'){burrs.splice(0).forEach(b=>gdn.remove(b.g));[0,2.1,4.2].forEach((ang,k)=>{const g=new THREE.Group();const x=a.x+Math.sin(a.hd+ang)*1.25,z=a.z+Math.cos(a.hd+ang)*1.25;g.position.set(x,0,z);gdn.add(g);const c=SPH(.16,M(0x7a5a2a),0,.5,0,g);for(let j=0;j<6;j++){const s=new THREE.Mesh(new THREE.ConeGeometry(.04,.18,4),M(0x5a3a1a));const v=new THREE.Vector3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize();s.position.set(v.x*.16,.5+v.y*.16,v.z*.16);s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v);g.add(s)}const d=new THREE.Mesh(new THREE.RingGeometry(.38,.5,28),MB(0x9affc8,{transparent:true,opacity:.85,side:THREE.DoubleSide}));d.rotation.x=-Math.PI/2;d.position.y=.07;g.add(d);burrs.push({g,x,z,done:false})})}
    if(a.k==='fox'){a.tr.step='clean';const ang=a.hd+Math.PI/2;a.tr.sx=a.x+Math.sin(ang)*1.4;a.tr.sz=a.z+Math.cos(ang)*1.4}
    if(a.k==='dog')a.tr.step='band'}
  function healA(a){a.ph='healed';healed++;a.hp=1;sndHeal();flashA=.25;okT=.6;shout(a.o.nm+' 치료 완료!',1.8);hearts(a.x,1.8,a.z,10);wrapArc(0,0,0);wrapGuide.visible=false;spotM.visible=false;tensR.visible=tensB.visible=false;hold=null;
    const [mx,mz]=MATS[a.i];a.flee={tx:mx,tz:mz,home:true};a.q.band.visible=a.k==='dog'||a.k==='fox';a.q.wound.visible=false;
    if(healed>=4){state='party';seqT=0;shout('모든 동물 치료 완료!',3)}else say('다음 동물에게 가요 — 남은 '+(4-healed)+'마리',2.4)}
  function failT(a,txt){mist++;fails++;sndMis();shake=.2;({cat:sndHiss,dog:sndGrowl,rab:sndSqueak,fox:sndYip})[a.k]();say(txt+' (실수 +1)',2.4);floatT('아야!','#ff9a7a',a.x,2.4,a.z,1.6)}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.18;
    /* 당근 */
    if(!P.carrot&&hyp(P.x-CARROT.x,P.z-CARROT.z)<2.7){P.carrot=true;carrots++;sndPick();gestT=.4;say('당근을 뽑았어요 — 토끼 근처(경계 링 밖)에 K로 내려놓아요',2.6);return}
    const a=target();
    if(P.carrot&&(!a||a.k!=='rab'||!near(a))){const r=animals.find(q=>q.k==='rab');P.carrot=false;if(groundC)gdn.remove(groundC);groundC=carrotMesh();groundC.position.set(P.x,.18,P.z);gdn.add(groundC);groundC.userData={x:P.x,z:P.z,t:0};sndPick();say(r.ph==='wild'?'당근을 놓았어요 — 조금 떨어져서 기다려요':'당근을 놓았어요',2);return}
    if(!a||!near(a)){if(a&&a.ph==='treat'&&(a.k==='dog'||a.k==='fox')&&a.tr.step==='wrap'){sndTick();say('강아지 둘레를 따라 돌아요',1.4);return}
      if(a&&a.k==='rab'&&a.ph==='treat'){const b=burrs.find(q=>!q.done&&hyp(q.x-P.x,q.z-P.z)<1.0);if(b){b.done=true;gdn.remove(b.g);sndPick();gestT=.5;floatT('쏙!','#c8ff8a',b.x,1.6,b.z,1.3);if(burrs.every(q=>q.done))healA(a);return}}
      if(a&&a.k==='fox'&&a.ph==='treat'&&a.tr.step==='clean'&&hyp(a.tr.sx-P.x,a.tr.sz-P.z)<1.1){cleanFox(a);return}
      sndTick();say(a?a.o.nm+'에게 더 가까이 가요 ('+sigText(a)+')':'',1.8);return}
    if(a.ph==='wild'){const tn=tenseNow(a);
      if(a.k==='cat'){if(tn){scare(a,38,'꼬리를 휘두르는 중엔 손대면 싫어해요');sndHiss();return}calmFx(a,'골골골-');sndPurr();return}
      if(a.k==='dog'){if(tn){scare(a,34,'정면에서 손을 뻗으면 무서워해요 — 옆으로');sndGrowl();return}calmFx(a,a.T<1?'킁킁… 살랑!':'살랑살랑!');sndWag();return}
      if(a.k==='rab'){if(!(a.eat>0)){scare(a,40,'토끼가 경계 중이에요 — 당근으로 먼저 꾀어요');return}if(!behind(a)){scare(a,30,'먹는 중엔 뒤쪽에서 쓰다듬어요');return}calmFx(a,'오물오물… 쫑긋');sndSqueak();return}
      if(a.k==='fox'){if(a.br<1.8){scare(a,30,'들숨 중이에요 — 푸른 날숨 때 맞춰요');return}if(a.tr.lastBr===a.brN){sndTick();say('한 번의 날숨에 한 번만 — 다음 숨을 기다려요',1.6);return}a.tr.lastBr=a.brN;a.s++;sndBreath();calmFx(a,'후우… 호흡 '+a.s+'/3');a.T=Math.min(100,a.s*34);if(a.T>=100){a.T=100;if(a.ph==='wild')toTreat(a)}return}}
    if(a.ph==='treat'){
      if(a.k==='cat'){hold={a,l:0};say('살살 당겨요… 초록 구간에서 K를 떼요',2);return}
      if(a.k==='dog'||(a.k==='fox'&&a.tr.step==='band')){a.tr.step='wrap';a.tr.acc=0;a.tr.last=Math.atan2(P.x-a.x,P.z-a.z);wrapGuide.visible=true;wrapGuide.position.set(a.x,.06,a.z);sndPick();say('붕대를 댔어요 — '+a.o.nm+' 둘레를 한 바퀴 돌아요 (멀어지면 멈춰요)',2.6);return}
      if(a.k==='fox'&&a.tr.step==='clean'){if(hyp(a.tr.sx-P.x,a.tr.sz-P.z)<1.1){cleanFox(a);return}sndTick();say('초록 표시(상처 쪽)로 가서 K',1.6);return}
      if(a.k==='rab'){const b=burrs.find(q=>!q.done&&hyp(q.x-P.x,q.z-P.z)<1.0);if(b){b.done=true;gdn.remove(b.g);sndPick();gestT=.5;floatT('쏙!','#c8ff8a',b.x,1.6,b.z,1.3);if(burrs.every(q=>q.done))healA(a);return}sndTick();say('초록 표시 위에서 K — 남은 가시 '+burrs.filter(q=>!q.done).length+'개',1.6);return}
      sndTick()}}
  function cleanFox(a){a.tr.step='band';sndBreath();gestT=.6;for(let k=0;k<16;k++)puff(a.tr.sx+rnd(-.4,.4),.9,a.tr.sz+rnd(-.4,.4),0xd8f4ff,.4,1,.8,1,.7,false);floatT('소독 완료','#d8f4ff',a.x,2.4,a.z,1.6);say('이제 여우 곁에서 K로 붕대를 대고 한 바퀴!',2.4)}
  function kup(){if(!hold||state!=='play')return;const h=hold;hold=null;tensR.visible=tensB.visible=false;if(h.l>=TB[0]&&h.l<=TB[1]){floatT('가시 쏙!','#c8ff8a',h.a.x,2.4,h.a.z,1.6);sndPick();healA(h.a)}else if(h.l<TB[0]){sndTick();say('아직 덜 뽑혔어요 — 다시 K를 꾹',1.8)}else failT(h.a,'너무 세게 당겼어요')}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,startles,fails,pats,carrots,healed,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>동물이 먼저 다가오는 수의사<small>겁먹은 네 동물을 모두 달래고 치료했습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>모두 꼬리를 흔들어요</h2><p>${f<=1?'한 번도 놀라게 하지 않고 마음을 연 손길. 동물들이 줄을 서는 수의사!':'놀라 도망친 아이도 끝까지 기다려 준 다정한 수의사!'}</p><div class="rep"><b>진료 기록</b><br>달래기 ${pats}번 · 당근 ${carrots}개<br>놀라 도망침 ${startles}번 · 치료 실수 ${fails}번<br>치료 완료 ${healed}마리 · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#bfffa0">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;pcd=0;hold=null;startles=fails=pats=carrots=wraps=healed=0;P.carrot=false;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));claws.splice(0).forEach(c=>gdn.remove(c.m));burrs.splice(0).forEach(b=>gdn.remove(b.g));if(groundC){gdn.remove(groundC);groundC=null}wrapArc(0,0,0);wrapGuide.visible=false;spotM.visible=false;
    animals.forEach(a=>{a.x=a.home[0];a.z=a.home[1];a.hd=Math.atan2(-a.x,-a.z)+Math.PI;a.F=55;a.T=0;a.ph='wild';a.flee=null;a.eat=0;a.s=0;a.hp=0;a.tr={};a.q.wound.visible=true;a.q.band.visible=false;a.mood='tense';a.moodT=rnd(0,1.5);a.br=rnd(0,3);a.brN=0});
    P.x=0;P.z=2.4;P.vx=P.vz=0;P.hd=Math.PI;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('보호자','다친 아이들이 겁에 질려서 정원 구석에 숨어 버렸어요…');else if(seqT>=3.2&&seqT<6)speak('나 (수의사)','괜찮아요. 꼬리랑 귀를 보면서 천천히 다가가 볼게요.');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('겁먹은 동물 4마리',2);say('동물마다 신호가 달라요 — 왼쪽 아래 「신호 해석」을 보며 다가가요',4.5)}}
    else if(state==='party'){seqT+=dt;if(Math.random()<.2){const a=pick(animals);hearts(a.x,1.6,a.z,1)}if(seqT>4.2)fadeE.style.opacity=Math.min(1,(seqT-4.2)/.8);if(seqT>5.1){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('보호자','다들 꼬리를 흔들어요! 정말 고맙습니다, 선생님.');if(seqT>3.4)win()}
    if(state==='play'||state==='party'){if(state==='play')clock+=dt;
      animals.forEach(a=>{
        /* 이동(도망·귀가·토끼 당근) */
        if(a.flee){const dx=a.flee.tx-a.x,dz=a.flee.tz-a.z,d=hyp(dx,dz);const sp=a.flee.home?2.6:7;if(d>.15){a.x+=dx/d*Math.min(d,sp*dt);a.z+=dz/d*Math.min(d,sp*dt);a.hd=Math.atan2(dx,dz);a.run=1}else{a.run=0;if(a.flee.home)a.hd=0;else{a.F=45;a.hd=Math.atan2(-a.x,-a.z)}a.flee=null}}
        else a.run=Math.max(0,a.run-dt*4);
        if(a.ph==='healed')return;
        if(a.ph==='wild'&&state==='play'){
          /* 동물별 리듬 */
          if(a.k==='cat'){a.moodT-=dt;if(a.moodT<=0){a.mood=a.mood==='tense'?'calm':'tense';a.moodT=a.mood==='tense'?rnd(2.2,3.0):rnd(2.0,2.6)}}
          if(a.k==='dog'){a.gazeT-=dt;if(a.gazeT<=0){a.gazeT=rnd(1.6,2.4);const toP=Math.atan2(P.x-a.x,P.z-a.z);a.gazeTgt=Math.random()<.45?toP:toP+(Math.random()<.5?-1:1)*rnd(1.2,2.4)}a.gaze+=clamp2(angD(a.gazeTgt,a.gaze),-2.2*dt,2.2*dt)}
          if(a.k==='fox'){const b0=a.br;a.br+=dt;if(a.br>=3.2){a.br=0}if(b0<1.8&&a.br>=1.8){a.brN=(a.brN||0)+1;sndBreath();for(let k=0;k<6;k++)puff(a.x+Math.sin(a.hd)*.8,.9,a.z+Math.cos(a.hd)*.8,0xd8f0ff,.35,1,.4,1.5,.6,false)}}
          if(a.k==='rab'){if(a.eat>0){a.eat-=dt;if(Math.random()<dt*3)tone(2200,2000,.03,'sine',.02);if(a.eat<=0){if(groundC){gdn.remove(groundC);groundC=null}say('토끼가 당근을 다 먹었어요',1.4)}}
            else if(groundC&&!a.flee){const c=groundC.userData;const dc=hyp(c.x-a.x,c.z-a.z);if(hyp(P.x-c.x,P.z-c.z)>2.6&&dc<9){if(dc>.7){a.hop+=dt;const sp=2.4;a.x+=(c.x-a.x)/dc*sp*dt;a.z+=(c.z-a.z)/dc*sp*dt;a.hd=Math.atan2(c.x-a.x,c.z-a.z)}else{a.eat=7;a.hd=Math.atan2(c.x-a.x,c.z-a.z);say('토끼가 당근을 먹기 시작했어요 — 뒤쪽으로 돌아가 K',2.4)}}}}
          /* 경계 반경 */
          a.R=a.k==='fox'?foxR(a):1.9+a.F/100*3.0;
          if(!a.flee){const d=dA(a);const tn=tenseNow(a);
            if(a.k==='fox'){const r1=a.R;const pr=a.prR==null?r1:a.prR;if(a.br<1.8&&((pr-d)*(r1-d)<=0)&&d<r1+.1)scare(a,45,'여우가 숨을 들이켜며 움찔해요 — 링이 부풀 땐 바깥에서 기다려요');a.prR=r1;if(d<r1-.2&&moving()&&a.br<1.8)a.F=Math.min(100,a.F+40*dt);if(a.F>=100)startle(a)}
            else if(d<a.R&&moving()&&tn){a.F=Math.min(100,a.F+(a.k==='rab'?60:52)*dt);if(a.F>=100)startle(a)}
            if(!(d<a.R&&moving()&&tn))a.F=Math.max(a.k==='rab'&&!(a.eat>0)?40:0,a.F-(d<a.R?9:15)*dt)}}
        else if(a.ph==='treat'&&state==='play'){
          if((a.k==='dog'||a.k==='fox')&&a.tr.step==='wrap'){const d=dA(a),ang=Math.atan2(P.x-a.x,P.z-a.z);if(d>1.2&&d<2.7){a.tr.acc+=Math.abs(angD(ang,a.tr.last))*(Math.abs(angD(ang,a.tr.last))<.5?1:0)}a.tr.last=ang;wrapArc(a.x,a.z,a.tr.acc/TAU);if(a.tr.acc>=TAU){wraps++;floatT('붕대 완성!','#ffffff',a.x,2.4,a.z,1.6);healA(a)}}}});
      /* 가시 뽑기 */
      if(hold&&state==='play'){if(!near(hold.a)){hold=null;tensR.visible=tensB.visible=false;say('너무 멀어졌어요',1.2)}else{hold.l+=.55*dt;tensR.visible=tensB.visible=true;tensR.position.set(hold.a.x,.1,hold.a.z);tensB.position.set(hold.a.x,.09,hold.a.z);tensR.scale.setScalar(TV(hold.l));const inb=hold.l>=TB[0]&&hold.l<=TB[1];tensR.material.color.setHex(inb?0xffffff:hold.l>TB[1]?0xff6a4a:0xffd88a);if(hold.l>=1.05){const h=hold;hold=null;tensR.visible=tensB.visible=false;failT(h.a,'너무 세게 당겼어요')}}}
      /* 발톱 파동 */
      for(let i=claws.length-1;i>=0;i--){const c=claws[i];c.t+=dt;const r=.6+c.t*7;c.m.scale.setScalar(r);c.m.material.opacity=.9*(1-c.t/.45);if(!c.hit&&hyp(P.x-c.x,P.z-c.z)<r&&hyp(P.x-c.x,P.z-c.z)<3.2){c.hit=true;P.stun=.5;const a=Math.atan2(P.z-c.z,P.x-c.x);P.x+=Math.cos(a)*1.2;P.z+=Math.sin(a)*1.2;P.vx=P.vz=0;fadeDmg=.35;floatT('앗!','#ffc8a0',P.x,2.4,P.z,1.3)}if(c.t>.45){gdn.remove(c.m);claws.splice(i,1)}}}
    else if(state==='win'){winT+=dt}
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'||state==='party'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);
    const nearWild=animals.some(a=>a.ph==='wild'&&!a.flee&&dA(a)<a.R+1.5);
    const m=P.stun>0||hold?0:(nearWild?3.4:5.4);
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&hyp(P.vx,P.vz)>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;const pr=hyp(P.x,P.z);if(pr>FR){P.x*=FR/pr;P.z*=FR/pr}
    animals.forEach(a=>{const dx=P.x-a.x,dz=P.z-a.z,d=hyp(dx,dz),r=.75+PR;if(d<r&&d>1e-4){P.x=a.x+dx/d*r;P.z=a.z+dz/d*r}});
    {const dx=P.x-CARROT.x,dz=P.z-CARROT.z;if(Math.abs(dx)<1.5+PR&&Math.abs(dz)<.8+PR){if(Math.abs(dx)/(1.5+PR)>Math.abs(dz)/(.8+PR))P.x=CARROT.x+Math.sign(dx)*(1.5+PR);else P.z=CARROT.z+Math.sign(dz)*(.8+PR)}}}

  /* ---- 신호 해석 패널 ---- */
  function drawSig(a){const W=sig.width,H=sig.height;sg.fillStyle='#121a0c';sg.fillRect(0,0,W,H);sg.fillStyle='#d8f0b8';sg.font='bold 12px "Noto Sans KR",sans-serif';sg.textAlign='left';sg.fillText(a?'신호 해석 · '+a.o.nm:'신호 해석',8,16);
    if(!a){sg.fillStyle='#a8c098';sg.font='12px "Noto Sans KR"';sg.fillText('동물에게 다가가면',50,74);sg.fillText('몸짓을 읽어 줘요',52,92);return}
    const t=performance.now()/1000,tn=a.ph==='wild'&&tenseNow(a),cx=58,cy=82;
    /* 얼굴 */
    const fc='#'+a.o.col.toString(16).padStart(6,'0');sg.fillStyle=fc;sg.fillRect(cx-22,cy-18,44,38);
    const flat=a.ph==='wild'&&tn;sg.save();[-1,1].forEach(s=>{sg.save();sg.translate(cx+s*14,cy-18);sg.rotate(s*(flat&&a.k!=='rab'?1.2:.15));sg.fillStyle=fc;sg.beginPath();if(a.k==='rab'){sg.fillRect(-5,-30,10,30)}else if(a.k==='dog'){sg.restore();sg.save();sg.translate(cx+s*24,cy-14);sg.fillStyle='#'+a.o.dark.toString(16).padStart(6,'0');sg.fillRect(-5,0,10,24)}else{sg.moveTo(-9,0);sg.lineTo(9,0);sg.lineTo(0,-20);sg.fill()}sg.restore()});sg.restore();
    const blink=a.k==='cat'&&a.mood==='calm'&&Math.sin(t*2)>.6;sg.fillStyle='#1a1008';[-1,1].forEach(s=>{if(blink)sg.fillRect(cx+s*10-4,cy-4,8,2);else sg.fillRect(cx+s*10-3,cy-6,6,7)});
    if(a.k==='fox'&&a.ph==='wild'){const ex=a.br>=1.8;sg.fillStyle=ex?'rgba(160,220,255,.9)':'rgba(255,255,255,.2)';for(let k=0;k<3;k++){sg.beginPath();sg.arc(cx+30+k*10,cy+12-k*4,4+k*2,0,7);sg.fill()}}
    /* 꼬리 */
    sg.strokeStyle=fc;sg.lineWidth=a.k==='fox'?10:6;sg.lineCap='round';sg.beginPath();const tw=a.k==='cat'&&a.mood==='tense'&&a.ph==='wild'?Math.sin(t*12)*14:a.k==='dog'&&!tn?Math.sin(t*16)*(6+a.T/8):Math.sin(t*2)*3;sg.moveTo(cx-24,cy+16);sg.quadraticCurveTo(cx-40,cy+10,cx-44+tw,cy-6);sg.stroke();
    /* 판정 */
    const ok=a.ph!=='wild'||!tn;sg.fillStyle=ok?'#9affc8':'#ff8a6a';sg.font='900 15px "Do Hyeon","Noto Sans KR",sans-serif';sg.fillText(a.ph!=='wild'?(a.ph==='treat'?'치료 준비 완료':'건강해요'):ok?'안심 신호':'경계 신호',104,60);
    sg.fillStyle='#e8f4d8';sg.font='bold 11px "Noto Sans KR",sans-serif';const tx=sigText(a).split(' → ');sg.fillText(tx[0],104,80);if(tx[1]){sg.fillStyle=ok?'#9affc8':'#ffc08a';sg.fillText('→ '+tx[1],104,98)}
    /* 경계·신뢰 막대 */
    sg.fillStyle='#0008';sg.fillRect(8,124,94,8);sg.fillRect(108,124,94,8);sg.fillStyle='#ff8a4a';sg.fillRect(8,124,94*a.F/100,8);sg.fillStyle='#ff7ab0';sg.fillRect(108,124,94*a.T/100,8);sg.fillStyle='#c8d8b8';sg.font='10px "Noto Sans KR"';sg.fillText('경계',8,145);sg.fillText('신뢰',108,145)}

  /* ---- 그리기 ---- */
  function poseA(a,t){const q=a.q,o=a.o;const wild=a.ph==='wild',tn=wild&&tenseNow(a);
    q.g.position.set(a.x,0,a.z);q.g.rotation.y=a.hd;
    const flat=wild&&(tn||a.F>70);q.ears.forEach(({e,s})=>{if(o.ear==='flop'){e.rotation.z=s*(flat?.05:.35+Math.sin(t*3)*.05)}else if(o.ear==='long'){e.rotation.x=lerp(e.rotation.x,a.eat>0?-.35+Math.sin(t*2)*.1:flat?.08+Math.sin(t*9)*.06:-.7,.2)}else{e.rotation.x=lerp(e.rotation.x,flat?-1.05:0,.2);if(0)e.rotation.x=lerp(e.rotation.x,-.35+Math.sin(t*2)*.1,.2)}});
    /* 꼬리 */
    if(o.tail==='thin'){const lash=a.k==='cat'&&wild&&a.mood==='tense',wag=a.k==='dog'&&(!tn||a.ph!=='wild');q.tail.rotation.y=lash?Math.sin(t*10)*.9:wag?Math.sin(t*(a.ph==='healed'?16:10))*(.3+a.T/100*.6):Math.sin(t*1.5)*.2;q.tail.rotation.x=a.k==='dog'&&tn?.9:a.k==='cat'&&!lash&&wild?-.6:-.2;q.tsegs.forEach((s,k)=>s.rotation.x=a.k==='cat'?(lash?-.15:-.35):-.1)}
    else if(o.tail==='bushy'){q.tail.rotation.x=tn?.5:a.ph==='healed'?-.2:.1;q.tail.rotation.y=a.ph==='healed'?Math.sin(t*8)*.5:Math.sin(t*1.2)*.15;q.tail.scale.setScalar(tn?1.25:1)}
    else{q.tail.scale.setScalar(tn?1.2:1)}
    /* 머리 */
    const toP=angD(Math.atan2(P.x-a.x,P.z-a.z),a.hd);let hy=0,hx=0;if(a.k==='dog'&&wild)hy=clamp2(angD(a.gaze,a.hd),-1,1);else if(wild&&!(a.eat>0))hy=clamp2(toP,-.8,.8)*(dA(a)<8?1:0);if(a.eat>0)hx=.5+Math.sin(t*8)*.08;else if(wild&&!tn)hx=.28;else if(a.ph==='treat')hx=.15;q.hd.rotation.y=lerp(q.hd.rotation.y,hy,.15);q.hd.rotation.x=lerp(q.hd.rotation.x,hx,.15);
    /* 눈 */
    const blink=a.k==='cat'&&wild&&a.mood==='calm'?(Math.sin(t*2)>.5?1:.05):(Math.sin(t*1.3+a.i*2)>.97?1:.05);q.lids.forEach(l=>l.scale.y=blink);
    /* 몸 */
    const run=a.run>.2;q.legs.forEach((l,k)=>l.rotation.x=run?Math.sin(t*18+(k%2?Math.PI:0)+(k>1?Math.PI/2:0))*.9:0);
    const lie=a.ph==='treat'||(a.ph==='healed'&&!a.flee);q.body.position.y=(o.leg+o.bh/2)*(lie?.45:1)+(a.k==='rab'&&(a.run>.2||a.hop>0&&a.flee==null&&!(a.eat>0)&&groundC)?Math.abs(Math.sin(t*10))*.25:0);q.legs.forEach(l=>l.visible=!lie);
    const tr=wild&&a.F>35?Math.sin(t*55)*.02*a.F/100:0;q.root.position.x=tr;q.root.scale.y=1-(wild?a.F/100*.12:0);q.body.scale.z=1+Math.sin(t*(a.k==='fox'?2:3))*.025;
    q.wound.visible=a.ph!=='healed'}
  function draw(){
    const t=performance.now()/1000;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;gdn.visible=!inRoom;
    if(inRoom){meP.g.position.set(-.8,0,RZ+.8);meP.g.rotation.y=Math.PI/2;pShadow.visible=false;carryC.visible=false;pose(meP,state==='outro'||state==='win'?'wave':'idle',t);if(owner.p)pose(owner.p,state==='outro'||state==='win'?'cheers':'idle',state==='outro'||state==='win'?t*3:t)}
    else{meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.visible=true;pShadow.position.set(P.x,.05,P.z);meP.g.visible=true;carryC.visible=P.carrot;carryC.position.set(P.x,2.5+Math.sin(t*5)*.05,P.z);carryC.rotation.y=t;
      const mv=hyp(P.vx,P.vz)>.5;const nearW=animals.some(a=>a.ph==='wild'&&!a.flee&&dA(a)<a.R+1.5);if(state==='party'||okT>0)pose(meP,'cheers',t*5);else if(P.stun>0)pose(meP,'flinch',t*3);else if(hold)pose(meP,'aim',t*2);else if(gestT>0)pose(meP,'aim',t*6);else if(nearW&&!mv)pose(meP,'sit',t);else pose(meP,mv?'run':'idle',t*(mv?hyp(P.vx,P.vz)*(nearW?.6:.9):1))}
    meP.g.visible=meP.g.visible||inRoom;
    const tg=state==='play'?target():null;
    animals.forEach((a,i)=>{poseA(a,t);aShadows[i].position.set(a.x,.04,a.z);
      const show=state==='play'&&a.ph==='wild'&&!a.flee;const tn=show&&tenseNow(a);
      a.ring.visible=a.ring2.visible=show;if(show){const wob=tn?1+Math.sin(t*30)*.02:1;a.ring.position.set(a.x,.07,a.z);a.ring2.position.set(a.x,.06,a.z);a.ring.scale.setScalar(a.R*wob);a.ring2.scale.setScalar(a.R);
        const blue=a.k==='fox'?a.br>=1.8:!tn;a.ring.material.color.setHex(blue?0x5ac8ff:a.F>65?0xff4a2a:0xffb83a);a.ring.material.opacity=blue?.75:.85;a.ring2.material.color.setHex(blue?0x5ac8ff:0xff6a3a);a.ring2.material.opacity=blue?.08:.06+a.F/100*.1}
      if(a.cone){a.cone.visible=show;if(show){a.cone.position.set(a.x,.08,a.z);a.cone.scale.setScalar(a.R+1.2);a.cone.rotation.z=a.gaze-Math.PI/2;a.cone.material.opacity=inCone(a)?.32:.18}}
      const sc=a.o.sc;a.lb.position.set(a.x,(a.o.leg+a.o.bh+a.o.hs)*sc+1.25,a.z);a.st.position.set(a.x,(a.o.leg+a.o.bh+a.o.hs)*sc+.75,a.z);a.lb.visible=a.st.visible=state==='play';
      setLab(a.lb,a.o.nm+(a.ph==='healed'?' ♥':''),a.ph==='healed'?'#ffb8d8':'#ffffff');
      let st='',sc_='#fff';if(a.ph==='wild'){st=a.flee?'도망치는 중…':tn?'경계 중':'안심';sc_=a.flee?'#ffb08a':tn?'#ffb08a':'#9affc8'}else if(a.ph==='treat'){st='치료할 수 있어요';sc_='#9ae8ff'}else{st='건강 100%';sc_='#ffc8e0'}setLab(a.st,st,sc_)});
    /* 치료 표시 */
    {const fx_=animals.find(a=>a.k==='fox'&&a.ph==='treat'&&a.tr.step==='clean');spotM.visible=!!fx_&&state==='play';if(fx_){spotM.position.set(fx_.tr.sx,0,fx_.tr.sz);spotM.scale.setScalar(1+.08*Math.sin(t*6))}}
    if(groundC){groundC.rotation.y=Math.sin(t)*.2}
    CARROT.lb.visible=state==='play'&&animals.some(a=>a.k==='rab'&&a.ph==='wild')&&!P.carrot;
    /* HUD */
    hpE.textContent='치료 '+healed+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>${state==='party'?'모두 건강해졌어요!':'겁먹은 동물 달래기'}</span><small>${tg?tg.o.nm+' — '+sigText(tg):'모두 치료 완료'}</small>`;
    {const h=animals.map(a=>{const c=a.ph==='healed'?'ok':a.ph==='treat'?'tr':a.F>70&&a.ph==='wild'?'hot':'';const st=a.ph==='healed'?'건강 100% ♥':a.ph==='treat'?'치료 준비':a.flee?'도망 중':'경계 '+Math.round(a.F)+' · 신뢰 '+Math.round(a.T);const bar=a.ph==='wild'?`<s><i style="width:${a.T}%;background:#ff7ab0"></i></s>`:'';return `<b class="${c}">${a.o.nm} · ${st}${bar}</b>`}).join('');if(cards.innerHTML!==h)cards.innerHTML=h}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    if(!inRoom)drawSig(tg&&dA(tg)<9?tg:null);
    const al=[];if(state==='play'){const hot=animals.find(a=>a.ph==='wild'&&!a.flee&&a.F>72&&dA(a)<a.R+1);if(hot)al.push(hot.o.nm+'가 겁에 질렸어요 — 멈춰요!');if(P.carrot)al.push('당근을 들고 있어요 — 토끼 경계 링 밖에 K로 내려놓기')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(hold){const inb=hold.l>=TB[0]&&hold.l<=TB[1];pr=inb?'지금 떼요!':hold.l>TB[1]?'너무 세요!':'살살 당기는 중…'}else if(!P.carrot&&hyp(P.x-CARROT.x,P.z-CARROT.z)<2.7&&animals.some(a=>a.k==='rab'&&a.ph==='wild'))pr='K : 당근 뽑기';else if(tg){const d=dA(tg);
        if(tg.ph==='wild'){if(d<2.0){const tn=tenseNow(tg);pr=tg.k==='cat'?(tn?'꼬리 채찍질 — 기다려요':'K : 쓰다듬기 (골골)'):tg.k==='dog'?(tn?'정면이에요 — 옆으로 돌아가요':'K : 손 내밀어 쓰다듬기'):tg.k==='rab'?(tg.eat>0?(behind(tg)?'K : 살살 쓰다듬기':'앞쪽이에요 — 뒤로 돌아가요'):'당근으로 먼저 꾀어요'):(tg.br>=1.8?'K : 날숨에 호흡 맞추기':'들숨 — 기다려요')}else if(tg.k==='fox'&&d<3.6)pr=tg.br>=1.8?'날숨 — 링이 줄어요, 다가가요':'들숨 — 링 밖에서 기다려요';else pr=sigText(tg)}
        else if(tg.ph==='treat'){if(tg.k==='cat')pr=d<2?'K를 꾹 — 초록 구간에서 떼요':'고양이 곁으로';else if(tg.k==='rab')pr='초록 표시의 가시마다 K';else if(tg.k==='fox'&&tg.tr.step==='clean')pr='초록 표시(상처 쪽)에서 K : 소독';else pr=tg.tr.step==='wrap'?'둘레를 따라 한 바퀴 '+Math.round((tg.tr.acc||0)/TAU*100)+'%':(d<2?'K : 붕대 대기':tg.o.nm+' 곁으로')}}}
    if(P.carrot)pr='토끼 경계 링 밖에서 K : 당근 놓기';
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=inRoom?'radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(40,50,20,.3) 100%)':'radial-gradient(circle,rgba(0,0,0,0) 62%,rgba(20,40,10,.3) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3,3.1-k*.4,RZ+7.4-k*2);cam.lookAt(.2,1.0,RZ-.2)}
    else if(state==='party'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*4*k,12-k*2,11-k*2);cam.lookAt(0,.6,0)}
    else{const cx=clamp2(P.x*.45,-4,4),cz=clamp2(P.z*.45,-4,4);cam.position.set(sx+cx,17-punch+sy,cz+12);cam.lookAt(cx,0,cz-.6)}
    if(camOv){cam.position.set(camOv[0],camOv[1],camOv[2]);cam.lookAt(camOv[3],camOv[4],camOv[5])}
    renderer.render(scene,cam)}
  let camOv=null;
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[수의사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__vtDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),animals,CARROT,burrs,tenseNow,inCone,behind,foxR,
    get hold(){return hold},get groundC(){return groundC},get state(){return state},set state(v){state=v},get mist(){return mist},set inv(v){inv=v},set camOv(v){camOv=v},get clock(){return clock},get healed(){return healed},
    get stats(){return{startles,fails,pats,carrots,wraps,healed}}};
  rdFont();
  overlay(`<h2 class="howh">🐾 겁먹은 환자들</h2><p>고양이, 강아지, 토끼, 여우가 다쳐서 왔다.<br>놀라지 않게 달래 치료하라!</p><p>W A S D 살금살금 · K 달래기 / 치료<br>경계할 때 움직이면 달아난다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_vet={title:'수의사 게임',run};
})();
