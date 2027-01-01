/* ===== 정보요원 게임 — 그림자 침투 & 사각지대 도청: 감시 스포트라이트 회피 & 기밀 락온 (직업별 미니게임 · 정보요원) =====
 * 경비 카메라 스포트라이트·경비원 손전등·레이저가 얽힌 고보안 시설. 벽·기둥·가구가 만드는 그림자(사각지대)에 숨어 도청 단말기 4곳을 털고 탈출 게이트로 간다.
 * W A S D : 잠입 이동 — 노란 부채꼴 빛(카메라·경비원 시야)에 들어가면 경보 게이트가 오른다. 가구·벽 뒤는 빛이 안 닿는다.
 * K       : ① 파란 단말기 앞 = 도청 시작 → 링이 맞물릴 때 다시 K = 수신 완료 (움직이면 취소) ② 카메라·레이저 근처 = 교란 펄스(주변 장치 6초 정지)
 * 단말기 4곳을 털면 초록 탈출 게이트가 열린다. 시간 제한 없음, 점프 없음. 실수 = 경보 폭발 · 레이저 접촉 · 경비원 접촉 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=14,BZ0=8,TR=.4;
const CSS=`#mgSp{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSp canvas.main{display:block;width:100%;height:100%}
#mgSp .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSp .hud b{font-size:20px;white-space:nowrap}
#mgSp .hud .mid{text-align:center;font-size:17px}
#mgSp .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgSp .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgSp .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgSp .bar.f i{background:#7ed957}


#mgSp .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgSp .msg.on{opacity:1}
#mgSp .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgSp .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgSp .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSp .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSp .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSp .ov b{font-weight:800;color:#fff3b0}
#mgSp .ov .keys{font-size:15px;color:#ffe9a8}
#mgSp .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgSp .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSp .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSp .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSp .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgSp .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSp .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSp .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSp .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSp .ic ul.rl li.w{border-left-color:#ff5a48}
#mgSp .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSp .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgSp .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSp .ov{padding:20px 16px 44px}#mgSp .ic{gap:10px;padding:26px 22px 22px}#mgSp .ic h2{font-size:34px}#mgSp .ic p.lead{font-size:18px;line-height:1.4}#mgSp .ic ul.rl{gap:6px}#mgSp .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSp .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSp .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSp .ic h2{font-size:36px}#mgSp .ic ul.rl li{font-size:16px}}
#mgSp .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSp .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSp .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgSp .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgSp .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgSp .bar{height:5px;margin-top:2px}#mgSp .hud b{font-size:16px}}
@media (pointer:coarse){#mgSp .stick{display:block}#mgSp .btn{display:flex}}







#mgSp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgSp .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSp .radio.on{opacity:1}
#mgSp .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgSp .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgSp .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgSp .radio{top:36px;font-size:11.5px}#mgSp canvas.map{top:34px;width:90px;height:58px}#mgSp .hud b{font-size:16px}}

#mgSp .ov{background:rgba(6,10,6,.94)}
#mgSp .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgSp .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgSp .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgSp .ic ul.rl li b{color:#ffe27a}
#mgSp .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgSp .ic p.lead{font-size:20px}#mgSp .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgSp .ic ul.rl li{font-size:16px}}
#mgSp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgSp .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSp .fade.on{opacity:.85}
#mgSp .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgSp .bigmsg.on{opacity:1;transform:scale(1)}
#mgSp .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgSp .gauge.on{display:block}
#mgSp .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgSp .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgSp .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgSp .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgSp .msg{font-size:28px;color:#fff}
#mgSp .hud b{font-size:22px}
@media (max-width:600px){#mgSp .bigmsg{font-size:44px}}
`;
const CSS2=`#mgSp{background:#070a12}
#mgSp .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgSp .gbar.l{left:10px}#mgSp .gbar.r{right:10px;text-align:right}
#mgSp .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgSp .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgSp .gbar.l u{background:linear-gradient(90deg,#7aff9a,#ffd447,#ff4a4a)}#mgSp .gbar.r u{background:linear-gradient(90deg,#3a8aff,#8ae0ff);margin-left:auto}
#mgSp .gbar.hot div{border-color:#ff5a4a;animation:spp .4s infinite alternate}@keyframes spp{to{box-shadow:0 0 16px #ff3a3a}}
#mgSp .kids{position:absolute;left:10px;top:70px;display:flex;gap:6px;pointer-events:none}
#mgSp .kids i{width:20px;height:20px;border-radius:4px;border:3px solid #fff;background:#2a3044;box-shadow:0 1px 4px #0008}#mgSp .kids i.go{background:#ffd447}#mgSp .kids i.fol{background:#3a9aff}
#mgSp .eye{position:absolute;left:10px;top:100px;font:800 14px 'Noto Sans KR',sans-serif;padding:3px 10px;border-radius:12px;background:#0008;border:2px solid #7aff9a;color:#7aff9a;pointer-events:none}#mgSp .eye.bad{border-color:#ff4a4a;color:#ff6a6a;animation:spp .4s infinite alternate}
#mgSp .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgSp .alert{position:absolute;left:0;right:0;top:20%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.62) 20%,rgba(10,0,0,.62) 80%,transparent);padding:6px 0}#mgSp .alert.on{opacity:1}
#mgSp .slate{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#101a2a;border:4px solid #3a9aff;border-radius:12px;color:#aee0ff;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgSp .slate div{padding:20px 10px}#mgSp .slate small{display:block;font-size:15px;color:#6ab0ff;margin-top:6px}
#mgSp .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#0f1a2e;border:2px solid #3a9aff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgSp .rep b{color:#8ae0ff}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSpCss')){const s=document.createElement('style');s.id='mgSpCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgSp';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a12);scene.fog=new THREE.Fog(0x070a12,40,85);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0x8aa0d8,0x20243a,.78));const sun=new THREE.DirectionalLight(0x8aa8ff,.3);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndStart=()=>{tone(500,800,.2,'triangle',.1);tone(1000,1000,.1,'sine',.05,.2)};
  const sndTickR=()=>tone(900,900,.04,'square',.025);
  const sndOk=()=>{[659,880,1175,1568].forEach((f,i)=>tone(f,f,.5,'sine',.12,i*.07))};
  const sndBad=()=>{tone(220,110,.3,'sawtooth',.09);tone(233,116,.3,'square',.04,.04)};
  const sndEmp=()=>{noise(.35,2400,1,'bandpass',.14,200);tone(1400,200,.4,'sawtooth',.07)};
  const sndHit=()=>{tone(180,80,.25,'sawtooth',.1);noise(.12,600,1,'lowpass',.18)};
  const sndAlarm=()=>{[0,.3,.6,.9].forEach((d,i)=>tone(i%2?700:1000,i%2?700:1000,.28,'square',.05,d))};
  const sndWarn=()=>{tone(1000,1000,.05,'square',.02)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[392,523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.0,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*140))};

  /* ---- 시설 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#161b2c';g.fillRect(0,0,w,h);g.strokeStyle='rgba(80,110,180,.35)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}for(let i=0;i<30;i++){g.fillStyle='rgba(120,160,255,.05)';g.fillRect(rnd(0,w),rnd(0,h),rnd(8,40),rnd(8,40))}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(4.5,2.6);
  flat(new THREE.PlaneGeometry(29,17),M(0xffffff,{map:floorT}),0,0,0);
  flat(new THREE.PlaneGeometry(90,60),MB(0x05070d),0,-.05,0);
  const BLK=[];
  function addBlock(x,z,w,d,h,col,em){const m=BX(w,h,d,M(col,em?{emissive:em,emissiveIntensity:.5}:{}),x,h/2,z);BLK.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m}
  const WC=0x2a3350;
  const wallSeg=(x,z0,z1)=>{const d=z1-z0;addBlock(x,(z0+z1)/2,.5,d,2.6,WC);BX(.52,.12,d,M(0x4a9aff,{emissive:0x2a6aff,emissiveIntensity:.8}),x,2.5,(z0+z1)/2)};
  wallSeg(-6.5,-8,-2.5);wallSeg(-6.5,1.5,8);wallSeg(.5,-8,-4.5);wallSeg(.5,-.5,8);wallSeg(7,-8,3);wallSeg(7,6.5,8);
  /* 기둥 · 가구 (그림자 사각지대) */
  const pil=[[-10,-2.6],[-3.0,2.0],[3.6,.4],[10.5,.8],[-3.2,-5.6],[3.6,5.2]];pil.forEach(([x,z])=>addBlock(x,z,1.2,1.2,2.2,0x3a4466));
  const furn=[[-11.4,-4.4,3.0,1.1,.9,0x4a3a5a],[-12.0,5.0,2.6,1.2,1.0,0x3a4a5a],[-1.2,6.2,2.6,1.1,1.0,0x4a3a3a],[4.8,-4.4,2.4,1.1,1.0,0x3a4a5a],[10.4,-2.4,1.2,2.6,1.0,0x4a3a5a],[11.8,4.6,1.2,2.4,1.0,0x3a4a3a],[-9,-6.0,1.1,1.6,1.0,0x3a3a4a],[-2.2,-1.0,2.6,1.1,.9,0x4a4a5a],[9.2,6.8,2.6,1.0,.9,0x3a4a5a]];
  furn.forEach(([x,z,w,d,h,c])=>addBlock(x,z,w,d,h,c));
  /* 꾸밈: 책상 위 물건 · 기둥 머리 · 바닥 구역 · 바깥벽 · 도시 야경 */
  {const dk=M(0x141826),scr=c=>M(c,{emissive:c,emissiveIntensity:.7}),paper=M(0xc8ccd8),leaf=M(0x2f7a58),pot=M(0x8a5a4a);
    furn.forEach(([x,z,w,d,h],i)=>{const long=w>=d,a=(long?w:d)*.28;BX(w+.08,.07,d+.08,M(0x7a86a8),x,h+.03,z);
      BX(long?.6:.08,.42,long?.08:.6,dk,x-(long?a:0),h+.3,z-(long?0:a));BX(long?.5:.02,.3,long?.02:.5,scr(i%2?0x2ac8a8:0x3a8aff),x-(long?a:-.06),h+.31,z-(long?-.06:a));
      BX(.36,.03,.26,paper,x+(long?.1:0),h+.09,z+(long?.1:.1));if(i%2){CY(.14,.11,.2,pot,x+(long?a:0),h+.17,z+(long?0:a),scene,8);SPH(.2,leaf,x+(long?a:0),h+.42,z+(long?0:a))}else BX(.3,.18,.24,M(0x9a4a5a),x+(long?a:0),h+.16,z+(long?0:a))});
    pil.forEach(([x,z])=>{BX(1.4,.14,1.4,M(0x5a6a98),x,2.27,z);BX(1.3,.16,1.3,M(0x222a44),x,.08,z);BX(1.22,.06,1.22,scr(0x2a6aff),x,1.9,z)});
    const zone=(x,z,w,d,col)=>flat(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:canvasTex(256,256,(g,W,H)=>{g.fillStyle=col;g.globalAlpha=.14;g.fillRect(0,0,W,H);g.globalAlpha=.6;g.strokeStyle=col;g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);}),transparent:true,depthWrite:false}),x,.012,z);
    zone(-10.4,0,7.4,15.6,'#7a9aff');zone(-3,0,6.4,15.6,'#4ae0c0');zone(3.75,0,6,15.6,'#c88aff');zone(10.7,0,6.8,15.6,'#ffb45a');
    const wm=M(0x222a46),win=canvasTex(128,96,(g,w,h)=>{g.fillStyle='#0a1230';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){const bh=28+(i*37%46);g.fillStyle='#16224a';g.fillRect(i*22,h-bh,19,bh);g.fillStyle='#ffd88a';for(let y=h-bh+5;y<h-6;y+=11)if((y+i)%3)g.fillRect(i*22+4+(y%2)*7,y,4,5)}g.strokeStyle='#5a6a9a';g.lineWidth=6;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke()});
    BX(29.6,2.4,.3,wm,0,1.2,-8.65);for(let x=-12;x<=12;x+=4){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.7),new THREE.MeshBasicMaterial({map:win}));m.position.set(x,1.3,-8.49);scene.add(m)}
    for(const sx of[-14.65,14.65]){BX(.3,.9,17.6,wm,sx,.45,0);BX(.34,.08,17.6,scr(0x2a6aff),sx,.94,0)}BX(29.6,.5,.3,wm,0,.25,8.65);
    const roof=M(0x10162a),lit=MB(0xffd88a),cool=MB(0x7ac8ff);
    for(let i=0;i<70;i++){const side=i%4,x=side<2?(side?1:-1)*rnd(17.5,34):rnd(-32,32),z=side<2?rnd(-18,18):(side===2?-rnd(12,24):rnd(11.5,20)),w=rnd(2,5),d=rnd(2,5),h=rnd(.6,3);BX(w,h,d,roof,x,h/2-2.6,z);for(let k=0;k<4;k++)BX(.3,.06,.3,k%2?lit:cool,x+rnd(-w/2.4,w/2.4),h-2.55,z+rnd(-d/2.4,d/2.4))}}
  /* 도청 단말기 */
  const TERM=[{x:-11.5,z:-6.4,n:'회의 테이블'},{x:-2.6,z:4.9,n:'서버 단말기'},{x:3.4,z:-6.5,n:'비밀 금고'},{x:11.4,z:6.4,n:'통신 단말기'}].map(t=>Object.assign(t,{done:false}));
  TERM.forEach(t=>{BX(1.4,.6,.9,M(0x2a3a6a),t.x,.3,t.z);t.scr=BX(1.0,.04,.6,M(0x3a9aff,{emissive:0x2a8aff,emissiveIntensity:1}),t.x,.64,t.z);t.ring=flat(new THREE.RingGeometry(1.2,1.4,32),MA(0x3a9aff,.5),t.x,.08,t.z);t.out=flat(new THREE.RingGeometry(.97,1.0,40),MA(0xffffff,0),t.x,.1,t.z)});
  /* 탈출 게이트 */
  const GATE={x:13.2,z:-6.4,open:false};BX(.4,2.6,.4,M(0x444),GATE.x,1.3,GATE.z-1.6);BX(.4,2.6,.4,M(0x444),GATE.x,1.3,GATE.z+1.6);BX(.4,.3,3.6,M(0x444),GATE.x,2.6,GATE.z);const gLight=BX(.3,.3,3.0,M(0xff3a3a,{emissive:0xff0000,emissiveIntensity:1}),GATE.x,2.3,GATE.z);const gPad=flat(new THREE.PlaneGeometry(2.4,3.0),MA(0xff4a4a,.3),GATE.x-.8,.05,GATE.z);
  /* 레이저 */
  const LAS=[{ax:-6.5,az:-2.2,bx:-6.5,bz:1.2,cyc:6,on:2.6,off:0},{ax:.5,az:-4.2,bx:.5,bz:-.8,cyc:7,on:3,off:2},{ax:7,az:3.3,bx:7,bz:6.2,cyc:6.5,on:2.6,off:4},{ax:2.6,az:2.6,bx:6.2,bz:2.6,cyc:5,on:2,off:1},{ax:9,az:-2.6,bx:13,bz:-2.6,cyc:5.5,on:2.2,off:3}].map(l=>{const L=hyp(l.bx-l.ax,l.bz-l.az);l.L=L;l.dis=0;l.m=BX(L,.1,.08,MA(0xff2a2a,.9),(l.ax+l.bx)/2,.8,(l.az+l.bz)/2);l.m.rotation.y=-Math.atan2(l.bz-l.az,l.bx-l.ax);l.g=BX(L,.02,.5,MA(0xff2a2a,.25),(l.ax+l.bx)/2,.04,(l.az+l.bz)/2);l.g.rotation.y=l.m.rotation.y;BX(.2,1.1,.2,M(0x666),l.ax,.55,l.az);BX(.2,1.1,.2,M(0x666),l.bx,.55,l.bz);return l});
  const lasOn=l=>{const c=(clock+l.off)%l.cyc;return c<l.on};const lasWarn=l=>{const c=(clock+l.off)%l.cyc;return c>l.cyc-1.0};
  /* 감시 카메라 */
  const CAMS=[{x:-9,z:-7.6,a:1.57,amp:.8,sp:.9,R:7.5},{x:-3.2,z:7.6,a:-1.57,amp:.9,sp:.8,R:7},{x:-6.3,z:-.5,a:0,amp:1.0,sp:1.1,R:6.5},{x:4.2,z:7.6,a:-1.57,amp:.8,sp:.85,R:8},{x:10.5,z:-7.6,a:1.57,amp:.9,sp:.95,R:8.5},{x:.7,z:-6.9,a:.2,amp:.8,sp:.8,R:6.5}].map((c,i)=>Object.assign(c,{ph:i*1.3,dis:0,half:.36,ang:c.a}));
  CAMS.forEach(c=>{c.g=new THREE.Group();c.g.position.set(c.x,2.2,c.z);scene.add(c.g);BX(.7,.4,.5,M(0x333a50),0,0,0,c.g);c.lens=CY(.14,.14,.4,M(0x111),.45,0,0,c.g,8);c.lens.rotation.z=Math.PI/2;c.led=SPH(.08,M(0xff2a2a,{emissive:0xff0000}),-.2,.28,0,c.g)});
  /* ---- 시야 부채꼴 ---- */
  const NR=26;
  function mkFan(col){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array((NR+2)*3),3));const idx=[];for(let i=0;i<=NR;i++)idx.push(0,i+1,i+2>NR+1?NR+1:i+2);geo.setIndex(idx);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;m.position.y=.07;scene.add(m);return m}
  function rayDist(ox,oz,dx,dz,mx){let best=mx;for(const b of BLK){let t0=0,t1=best;let ok=true;
      if(Math.abs(dx)<1e-6){if(ox<b.x0||ox>b.x1)ok=false}else{let a=(b.x0-ox)/dx,c=(b.x1-ox)/dx;if(a>c){const t=a;a=c;c=t}t0=Math.max(t0,a);t1=Math.min(t1,c)}
      if(ok){if(Math.abs(dz)<1e-6){if(oz<b.z0||oz>b.z1)ok=false}else{let a=(b.z0-oz)/dz,c=(b.z1-oz)/dz;if(a>c){const t=a;a=c;c=t}t0=Math.max(t0,a);t1=Math.min(t1,c)}}
      if(ok&&t0<=t1&&t0>=0&&t0<best)best=t0}return best}
  function updFan(m,s,a,half,R){const p=m.geometry.attributes.position.array;p[0]=s.x;p[1]=0;p[2]=s.z;for(let i=0;i<=NR;i++){const an=a-half+2*half*i/NR,dx=Math.cos(an),dz=Math.sin(an),d=rayDist(s.x,s.z,dx,dz,R);p[3+i*3]=s.x+dx*d;p[4+i*3]=0;p[5+i*3]=s.z+dz*d}m.geometry.attributes.position.needsUpdate=true}
  function sees(s,a,half,R,px,pz){const dx=px-s.x,dz=pz-s.z,d=hyp(dx,dz);if(d>R||d<.01)return false;if(Math.abs(wrapA(Math.atan2(dz,dx)-a))>half)return false;return rayDist(s.x,s.z,dx/d,dz/d,d)>=d-.25}
  CAMS.forEach(c=>{c.fan=mkFan(0xfff0a0)});
  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'정보요원',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const aRing=flat(new THREE.RingGeometry(.9,1.05,32),MA(0xff3a3a,0),0,.1,0);
  const GUARDS=[{pts:[[-4.2,-5.5],[-4.2,4.2],[-1.2,4.2],[-1.2,-5.5]],sp:2.0},{pts:[[8.8,-6],[12.4,-3.4],[12.4,5.8],[8.8,5.8]],sp:2.1}].map((g,i)=>{const p=mk({male:true,age:36,skin:0xf2c9a8,hair:0x111111,outfit:{top:0x2a2f40,jacket:null,bottom:0x1a1f30,shoe:0x111}});const gr=new THREE.Group();if(p)gr.add(p.g);else BX(.4,.9,.3,M(0x2a2f40),0,.6,0,gr);scene.add(gr);return Object.assign(g,{p,g:gr,x:g.pts[0][0],z:g.pts[0][1],wi:1,a:0,pause:0,fan:mkFan(0xffc870),sh:mkShadow(.5),mv:false})});
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='경보 게이지<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='기밀 수집<div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const kidsE=document.createElement('div');kidsE.className='kids';kidsE.innerHTML='<i></i><i></i><i></i><i></i>';wrap.appendChild(kidsE);const kd4=[...kidsE.querySelectorAll('i')];
  const eyeE=document.createElement('div');eyeE.className='eye';wrap.appendChild(eyeE);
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
  const empRing=flat(new THREE.RingGeometry(.96,1,48),MA(0x6ac8ff,0),0,.15,0);

  /* ---- 상태 ---- */
  const START={x:-13,z:6.5};
  const P={x:START.x,z:START.z,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,alarm=0,pcd=0,hitstop=0,punch=0,beatT=0,beatN=0,winT=0,got=0,empCd=0,empT=0,sync=null,syncCd=0,seen=false,seenBy='',blown=0,lasHits=0,guardHits=0,empUses=0,perfects=0,fails=0,okT=0,check={x:START.x,z:START.z},exposure=0;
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
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
  function nearTerm(){let b=null,bd=1.9;TERM.forEach(t=>{if(!t.done){const d=hyp(t.x-P.x,t.z-P.z);if(d<bd){bd=d;b=t}}});return b}
  function nodesNear(){const r=[];CAMS.forEach(c=>{if(hyp(c.x-P.x,c.z-P.z)<5.5)r.push(c)});LAS.forEach(l=>{const d=distSeg(P.x,P.z,l.ax,l.az,l.bx,l.bz);if(d<5.5)r.push(l)});return r}
  function distSeg(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,t=clamp2(((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz),0,1);return hyp(px-(ax+dx*t),pz-(az+dz*t))}
  function addAlarm(v){alarm=clamp2(alarm+v,0,100)}
  function blow(){blown++;mist++;alarm=30;flashA=.7;shake=.6;fadeDmg=.7;sndAlarm();shout('경보 발령!',1.8);say('마지막 안전 지점으로 후퇴 (실수 +1)',2.6);P.x=check.x;P.z=check.z;P.vx=P.vz=0;sync=null;inv=2.2;spk(P.x,1,P.z,14,[0xff4a4a,0xffffff],3)}
  function kdown(){if(state!=='play')return;gestT=.4;P.kick=.25;if(pcd>0)return;
    if(sync){pcd=.2;const r=sync.r,d=Math.abs(r-.8);if(d<.3){const perfect=d<.12;if(perfect)perfects++;finishSync(perfect)}else{fails++;addAlarm(12);sndBad();floatT('타이밍 실패','#ff6a6a',sync.t.x,2.4,sync.t.z,2.2);say('링이 맞물릴 때 K!',1.6);sync=null;syncCd=.6}return}
    const t=nearTerm();
    if(t&&syncCd<=0){pcd=.25;sync={t,tm:0,r:2.4};sndStart();say('링이 안쪽 링에 맞물릴 때 K! (움직이면 취소)',2.4);return}
    if(empCd<=0){const ns=nodesNear();if(ns.length){pcd=.3;empCd=5;empT=0;empUses++;ns.forEach(n=>n.dis=6);sndEmp();flashA=.12;floatT('교란 펄스!','#6ac8ff',P.x,2.6,P.z,2.8);return}}
    pcd=.2;sndTick();say(empCd>0?'교란 펄스 재충전 중 '+Math.ceil(empCd)+'초':'단말기 앞 · 카메라/레이저 근처에서 K',1.6)}
  function finishSync(perfect){const t=sync.t;t.done=true;got++;check={x:P.x,z:P.z};sync=null;okT=.6;sndOk();flashA=.25;punch=.3;alarm=Math.max(0,alarm-20);floatT(perfect?'수신 완료! 완벽':'수신 완료!','#8ae0ff',t.x,2.6,t.z,3);spk(t.x,1,t.z,16,[0x3a9aff,0xaee0ff,0xffffff],3);t.scr.material.emissive.setHex(0x2aff8a);t.ring.material.color.setHex(0x7aff9a);
    if(got>=4){GATE.open=true;shout('기밀 확보! 탈출하라',2);say('초록 탈출 게이트로 이동하세요',3.2);sndStart()}else say('기밀 '+got+'/4 확보',2)}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,taps:4,blown,lasHits,guardHits,empUses,perfects,time:Math.round(clock)}};flashA=.9;shout('임무 완료!',3.6);say('흔적 없이 탈출 성공',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>임무 완료 — 흔적 없는 탈출<small>기밀 4건을 모두 확보했습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>임무 완료!</h2><p>${f<=1?'경보 한 번 울리지 않고 시설을 빠져나왔다. 기밀 4건은 이미 본부 서버에 도착했다.':'우여곡절 끝에 시설을 빠져나왔다. 기밀 4건은 본부에 무사히 전달됐다.'}</p><div class="rep"><b>작전 보고서</b><br>도청 완료 4곳(완벽 ${perfects}번) · 교란 펄스 ${empUses}번<br>경보 폭발 ${blown}번 · 레이저 접촉 ${lasHits}번 · 경비원 접촉 ${guardHits}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#8ae0ff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;alarm=0;pcd=0;hitstop=0;punch=0;inv=0;got=0;empCd=0;sync=null;syncCd=0;blown=lasHits=guardHits=empUses=perfects=fails=0;okT=0;winT=0;check={x:START.x,z:START.z};GATE.open=false;
    TERM.forEach(t=>{t.done=false;t.scr.material.emissive.setHex(0x2a8aff);t.ring.material.color.setHex(0x3a9aff)});CAMS.forEach(c=>c.dis=0);LAS.forEach(l=>l.dis=0);GUARDS.forEach(g=>{g.x=g.pts[0][0];g.z=g.pts[0][1];g.wi=1;g.pause=0});
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    P.x=START.x;P.z=START.z;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('그림자에 숨어 파란 단말기 4곳을 털어라',3.6)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[82,82,98,82,73,73,87,82];
  function push(o,r){BLK.forEach(b=>{const cx=clamp2(o.x,b.x0,b.x1),cz=clamp2(o.z,b.z0,b.z1),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else{o.x+=r}}})}
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);empCd=Math.max(0,empCd-dt);syncCd=Math.max(0,syncCd-dt);empT+=dt;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('잠입 개시',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.5,'triangle',.06)}}
    const run_=state==='play'||state==='win'||state==='count';
    if(run_){CAMS.forEach(c=>{c.dis=Math.max(0,c.dis-dt);c.ang=c.a+c.amp*Math.sin(clock*c.sp+c.ph)});LAS.forEach(l=>{l.dis=Math.max(0,l.dis-dt)});
      GUARDS.forEach(g=>{if(g.pause>0){g.pause-=dt;g.a+=Math.sin(clock*3)*.012;g.mv=false}else{const tg=g.pts[g.wi],dx=tg[0]-g.x,dz=tg[1]-g.z,d=hyp(dx,dz);if(d<.15){g.wi=(g.wi+1)%g.pts.length;g.pause=.9}else{g.x+=dx/d*g.sp*dt;g.z+=dz/d*g.sp*dt;g.a+=wrapA(Math.atan2(dz,dx)-g.a)*Math.min(1,dt*6);g.mv=true}}})}
    if(state==='play'){clock+=dt;
      /* 도청 링 */
      if(sync){sync.tm+=dt;sync.r=2.4-1.6*(sync.tm/1.8);if(Math.floor(sync.tm*12)!==Math.floor((sync.tm-dt)*12))sndTickR();if(spd()>1.2){sync=null;say('도청 취소 — 다시 단말기 앞에서 K',1.6)}else if(sync.tm>1.95){fails++;addAlarm(8);sndBad();say('너무 늦었어요 — 다시 K',1.6);sync=null;syncCd=.6}}
      /* 노출 판정 */
      seen=false;seenBy='';let rate=0;
      CAMS.forEach(c=>{if(c.dis<=0&&sees(c,c.ang,c.half,c.R,P.x,P.z)){seen=true;seenBy='카메라';rate=Math.max(rate,30)}});
      GUARDS.forEach(g=>{if(sees(g,g.a,.5,5.2,P.x,P.z)){seen=true;seenBy='경비원';rate=Math.max(rate,44)}});
      if(seen)addAlarm(rate*dt*(inv>0?0:1));else alarm=Math.max(0,alarm-14*dt);
      /* 레이저 · 경비원 접촉 */
      if(inv<=0){LAS.forEach(l=>{if(l.dis<=0&&lasOn(l)&&distSeg(P.x,P.z,l.ax,l.az,l.bx,l.bz)<.5){lasHits++;mist++;addAlarm(35);inv=1.4;P.stun=.4;fadeDmg=.5;shake=.3;sndHit();say('레이저에 닿았어요 (실수 +1)',1.8);const cx=(l.ax+l.bx)/2,cz=(l.az+l.bz)/2;const nx=P.x-cx,nz=P.z-cz,nl=hyp(nx,nz)||1;P.x+=nx/nl*.9;P.z+=nz/nl*.9;P.vx=P.vz=0;sync=null}});
        GUARDS.forEach(g=>{if(inv<=0&&hyp(g.x-P.x,g.z-P.z)<.85){guardHits++;mist++;addAlarm(40);inv=1.4;P.stun=.5;fadeDmg=.5;shake=.3;sndHit();say('경비원과 부딪혔어요 (실수 +1)',1.8);const nx=P.x-g.x,nz=P.z-g.z,nl=hyp(nx,nz)||1;P.x+=nx/nl*1.1;P.z+=nz/nl*1.1;P.vx=P.vz=0;sync=null}})}
      if(alarm>=100)blow();
      if(GATE.open&&hyp(P.x-GATE.x,P.z-GATE.z)<1.6)win()}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(GATE.x+rnd(-2,2),3,GATE.z+rnd(-2,2),6,[0x3a9aff,0xffffff,0x7aff9a],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:4.6;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;push(P,TR);P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win')pose(meP,'dance',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(okT>0)pose(meP,'cheers',t*6);else if(sync)pose(meP,'idle',t);else if(gestT>0)pose(meP,'shoot',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    aRing.position.set(P.x,.1,P.z);aRing.scale.setScalar(.8+alarm/100*1.6);aRing.material.opacity=alarm>3?Math.min(.9,.2+alarm/100*.7)*(.7+.3*Math.sin(t*10)):0;
    CAMS.forEach(c=>{c.g.rotation.y=-c.ang;const on=c.dis<=0;c.fan.visible=on;if(on){updFan(c.fan,c,c.ang,c.half,c.R);const se=seen&&seenBy==='카메라'&&sees(c,c.ang,c.half,c.R,P.x,P.z);c.fan.material.color.setHex(se?0xff5a4a:0xfff0a0);c.fan.material.opacity=se?.34:.2}c.led.visible=on?Math.sin(t*6)>0:false});
    GUARDS.forEach((g,i)=>{g.g.position.set(g.x,0,g.z);g.g.rotation.y=-g.a+Math.PI/2;g.sh.position.set(g.x,.06,g.z);if(g.p)pose(g.p,g.mv?'run':'idle',t*(g.mv?4:1)+i);updFan(g.fan,g,g.a,.5,5.2);const se=seen&&seenBy==='경비원'&&sees(g,g.a,.5,5.2,P.x,P.z);g.fan.material.color.setHex(se?0xff5a4a:0xffc870);g.fan.material.opacity=se?.36:.24});
    LAS.forEach(l=>{const on=l.dis<=0&&lasOn(l),warn=l.dis<=0&&!on&&lasWarn(l);l.m.visible=on||(warn&&Math.sin(t*30)>0);l.m.material.opacity=on?.95:.5;l.g.material.opacity=on?.3:warn?.15:0});
    TERM.forEach(tm=>{const act=sync&&sync.t===tm;tm.ring.material.opacity=tm.done?.25:.35+.2*Math.sin(t*3);tm.out.material.opacity=act?.95:0;if(act){tm.out.scale.setScalar(Math.max(.3,sync.r)/.98);const ok=Math.abs(sync.r-.8)<.3;tm.out.material.color.setHex(ok?0x7aff9a:0xffffff)}});
    gLight.material.color.setHex(GATE.open?0x3aff7a:0xff3a3a);gLight.material.emissive.setHex(GATE.open?0x00ff40:0xff0000);gPad.material.color.setHex(GATE.open?0x3aff7a:0xff4a4a);gPad.material.opacity=GATE.open?.35+.2*Math.sin(t*4):.3;
    empRing.position.set(P.x,.15,P.z);{const f=empT/.6;empRing.material.opacity=f<1?.8*(1-f):0;empRing.scale.setScalar(.8+f*5.5)}
    /* HUD */
    hpE.textContent='도청 '+got+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>고보안 시설 잠입</span><small>${state!=='play'?'':GATE.open?'→ 초록 게이트로 탈출':sync?'링이 맞물릴 때 K':'그림자에 숨어 파란 단말기로'}</small>`;
    glU.style.width=alarm+'%';grU.style.width=(state==='win'?100:got*25)+'%';gl.classList.toggle('hot',alarm>60);
    kd4.forEach((e,i)=>{e.className=TERM[i].done?'fol':(sync&&sync.t===TERM[i]?'go':'')});
    eyeE.textContent=state!=='play'?'':seen?'발각됨 — '+seenBy+' 시야':'그림자 속 (안전)';eyeE.classList.toggle('bad',seen);eyeE.style.display=state==='play'?'':'none';
    const al=[];if(state==='play'){if(seen)al.push(seenBy+' 시야에 걸렸어요 — 벽·가구 뒤로!');if(alarm>70)al.push('경보 임박! 숨으세요');LAS.forEach(l=>{if(l.dis<=0&&lasWarn(l)&&distSeg(P.x,P.z,l.ax,l.az,l.bx,l.bz)<7&&!al.includes('레이저 가동 임박 — 깜빡이는 선 조심'))al.push('레이저 가동 임박 — 깜빡이는 선 조심')});GUARDS.forEach(g=>{if(hyp(g.x-P.x,g.z-P.z)<6&&!seen&&!al.includes('경비원 접근 중'))al.push('경비원 접근 중')})}
    alertE.textContent=al.slice(0,3).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(sync)pr='링이 맞물릴 때 K!';else{const nt=nearTerm();if(nt)pr='K : 도청 시작 ('+nt.n+')';else if(GATE.open&&hyp(P.x-GATE.x,P.z-GATE.z)<6)pr='게이트로!';else if(empCd<=0&&nodesNear().length)pr='K : 교란 펄스 (주변 카메라·레이저 정지)'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 50%,rgba(0,0,10,.62) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    const cx=clamp2(P.x*.85,-9,9),cz=clamp2(P.z*.6,-3,3);cam.position.set(sx+cx,17.0-punch*1.2+sy,cz+12.4-punch*.8);cam.lookAt(cx,0,cz+.2);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[정보요원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__spDbg={P,TERM,CAMS,LAS,GUARDS,GATE,BLK,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),sees,
    get state(){return state},get alarm(){return alarm},set alarm(v){alarm=v},get mist(){return mist},get got(){return got},get sync(){return sync},get seen(){return seen},get empCd(){return empCd},get clock(){return clock},get stats(){return{blown,lasHits,guardHits,empUses,perfects,fails}}};
  rdFont();
  overlay(`<h2 class="howh">🕶️ 그림자 잠입</h2><p>경비가 빛을 비추는 건물 안.<br>단말기 네 곳을 털고 빠져나가라!</p><p>W A S D 이동 · K 도청 / 방해 전파<br>노란 빛에 걸리면 경보. 벽 뒤는 안전하다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_spy={title:'정보요원 게임',run};
})();
