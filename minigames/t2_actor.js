/* ===== 🎭 배우 게임 — 거울 속 대역 & 큐사인 릴레이: 시차 분신 연기 (직업별 미니게임 · 배우) =====
 * '시간 분열 거울 방' 원테이크. 내가 지나간 길을 2.5초 뒤의 푸른 '연기 잔상(과거의 나)'이 똑같이 따라온다.
 * W A S D : 이동. 내가 그리는 길이 곧 2.5초 뒤 잔상의 길이다. 바닥의 필름 스트립(영사기 궤적)이 잔상 도착 시간을 보여 준다.
 * K       : ① 파란 B 스팟을 밟고 지나간 뒤, 잔상이 B에 도착하는 순간 금색 A 스팟 위에서 K = 시차 데칼코마니 컷!
 *           ② 단독 큐사인 조명(황금 단일 스팟) 위에서 K = 독백 컷 — 레이저·거울 벽·스파크를 잠시 멈춘다
 * 잔상과 너무 가까이 겹치면 시간선 왜곡(필름 노이즈)으로 필름 내구도가 깎인다. Act 1 → Act 2(움직이는 스팟) → Act 3(클라이맥스 대치).
 * 시간 제한 없음, 점프 키 없음. 실수 = 레이저·거울 벽·스파크·시간선 왜곡 · 등급은 실수 횟수 — 0~1 = S · 2~5 = A · 6~9 = B · 10+ = C */
(function(){
const X0=-9.6,X1=9.6,Z0=-6.6,Z1=6.2,TR=.4,D=2.5,RB=1.35;
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const CUES=7,ACT_AT=[0,2,5];
const ACTN=['Act 1 · 거울의 회랑','Act 2 · 움직이는 카메라 레일','Act 3 · 클라이맥스 대치'];
const CSS=`#mgAc{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgAc canvas.main{display:block;width:100%;height:100%}
#mgAc .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgAc .hud b{font-size:20px;white-space:nowrap}
#mgAc .hud .mid{text-align:center;font-size:17px}
#mgAc .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgAc .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgAc .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgAc .bar.f i{background:#7ed957}


#mgAc .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgAc .msg.on{opacity:1}
#mgAc .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgAc .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgAc .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgAc .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgAc .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgAc .ov b{font-weight:800;color:#fff3b0}
#mgAc .ov .keys{font-size:15px;color:#ffe9a8}
#mgAc .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgAc .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgAc .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgAc .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgAc .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgAc .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgAc .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgAc .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgAc .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgAc .ic ul.rl li.w{border-left-color:#ff5a48}
#mgAc .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgAc .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgAc .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgAc .ov{padding:20px 16px 44px}#mgAc .ic{gap:10px;padding:26px 22px 22px}#mgAc .ic h2{font-size:34px}#mgAc .ic p.lead{font-size:18px;line-height:1.4}#mgAc .ic ul.rl{gap:6px}#mgAc .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgAc .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgAc .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgAc .ic h2{font-size:36px}#mgAc .ic ul.rl li{font-size:16px}}
#mgAc .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgAc .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgAc .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgAc .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgAc .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgAc .bar{height:5px;margin-top:2px}#mgAc .hud b{font-size:16px}}
@media (pointer:coarse){#mgAc .stick{display:block}#mgAc .btn{display:flex}}







#mgAc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgAc .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAc .radio.on{opacity:1}
#mgAc .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgAc .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgAc .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgAc .radio{top:36px;font-size:11.5px}#mgAc canvas.map{top:34px;width:90px;height:58px}#mgAc .hud b{font-size:16px}}

#mgAc .ov{background:rgba(6,10,6,.94)}
#mgAc .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgAc .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgAc .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgAc .ic ul.rl li b{color:#ffe27a}
#mgAc .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgAc .ic p.lead{font-size:20px}#mgAc .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgAc .ic ul.rl li{font-size:16px}}
#mgAc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgAc .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAc .fade.on{opacity:.85}
#mgAc .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgAc .bigmsg.on{opacity:1;transform:scale(1)}
#mgAc .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgAc .gauge.on{display:block}
#mgAc .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgAc .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgAc .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgAc .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgAc .msg{font-size:28px;color:#fff}
#mgAc .hud b{font-size:22px}
@media (max-width:600px){#mgAc .bigmsg{font-size:44px}}
`;
const CSS2=`#mgAc .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgAc .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #9ad0ff;overflow:hidden;position:relative}#mgAc .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#4aa0ff,#ffe27a);text-decoration:none}
#mgAc .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#e8f2ff}
#mgAc .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgAc .noisew{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.18) 0 2px,rgba(0,0,0,.28) 2px 4px);mix-blend-mode:overlay}
#mgAc .chip{position:absolute;top:44px;right:10px;display:flex;flex-direction:column;align-items:stretch;gap:3px;width:min(300px,56vw);pointer-events:none;font:800 14px 'Noto Sans KR',sans-serif}
#mgAc .chip span{display:block;text-align:left;padding:4px 10px;border-radius:10px;background:#0a1224dd;border:2px solid #ffffff44;color:#e8f2ff}
#mgAc .chip span.ok{border-color:#4aff8a;color:#b8ffd0;background:#0c2a14ee}#mgAc .chip span.hot{border-color:#ff5a4a;color:#ffc0b4;background:#2a0c08ee}
#mgAc .chip span b{margin-right:8px}#mgAc .chip span.ok small{display:none}#mgAc .chip span small{display:block;font-size:12px;opacity:.85;font-weight:600;margin-top:2px}
#mgAc .prompt{bottom:70px!important;font-size:30px!important;padding:12px 30px!important;font-weight:900!important}
#mgAc .film{position:absolute;inset:8px;border:3px solid rgba(154,208,255,.3);border-radius:6px;pointer-events:none}
#mgAc .film i{position:absolute;right:14px;top:10px;font:800 12px 'Noto Sans KR',sans-serif;color:#9ad0ff;letter-spacing:1px;text-shadow:0 1px 3px #000;font-style:normal}
#mgAc .dur{position:absolute;left:14px;top:96px;width:130px;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#e8f2ff;text-shadow:0 1px 3px #000}
#mgAc .dur div{height:10px;border-radius:5px;background:#000a;border:2px solid #9ad0ff;overflow:hidden;margin-top:2px}#mgAc .dur u{display:block;height:100%;width:100%;background:linear-gradient(90deg,#4aa0ff,#9ad0ff);text-decoration:none}
#mgAc .slate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-4deg);width:min(420px,84vw);background:#0a0f1c;border:4px solid #fff;border-radius:8px;color:#fff;font:800 22px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;overflow:hidden;z-index:30;pointer-events:none}
#mgAc .slate b{display:block;height:34px;background:repeating-linear-gradient(115deg,#fff 0 22px,#111 22px 44px);transform-origin:left bottom;animation:clapA .5s ease-in .35s both}
#mgAc .slate div{padding:16px 10px}#mgAc .slate small{display:block;font-size:14px;color:#9ad0ff;margin-top:6px}
@keyframes clapA{0%{transform:rotate(-26deg)}60%{transform:rotate(0)}100%{transform:rotate(0)}}
#mgAc .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#e8f2ff;background:#0a1224;border:2px solid #9ad0ff;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgAc .rep b{color:#ffe27a}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgAcCss')){const s=document.createElement('style');s.id='mgAcCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgAc';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a1020);scene.fog=new THREE.Fog(0x0a1020,32,64);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xcfe0ff,0x2a3050,.85);scene.add(hemi);const sun=new THREE.DirectionalLight(0xe8f0ff,.7);sun.position.set(-6,18,8);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const flat=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndShutter=()=>{noise(.05,3600,2,'highpass',.4);tone(300,120,.05,'square',.18);noise(.08,2200,2,'highpass',.3)};
  const sndPerfect=()=>{sndShutter();[523,659,784,1047].forEach((f,i)=>tone(f,f,.5,'sine',.12,.1+i*.08))};
  const sndHit=()=>{tone(150,60,.35,'sawtooth',.2);noise(.2,500,1,'lowpass',.3)};
  const sndZap=()=>{noise(.25,3000,3,'bandpass',.3,500);tone(900,200,.2,'sawtooth',.12)};
  const sndNoise=()=>{noise(.35,1500,.6,'bandpass',.28);tone(80,60,.3,'square',.1)};
  const sndWarnS=()=>{tone(880,880,.08,'square',.05);tone(880,880,.08,'square',.05,.12)};
  const sndMono=()=>{tone(392,392,.6,'sine',.12);tone(523,523,.8,'sine',.1,.15)};
  const sndClap=()=>{noise(.08,3000,2,'highpass',.5);tone(220,110,.1,'square',.2)};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*140));for(let i=0;i<24;i++)setTimeout(()=>noise(.06,rnd(1200,3400),1,'bandpass',.1),500+i*90)};
  const sndNG=()=>{tone(300,300,.2,'square',.1);tone(220,220,.4,'square',.1,.25)};
  let humT=0;function amb(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=1.6;noise(1.4,260,.5,'lowpass',.03)}}

  /* ---- 거울 방 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#10182c';g.fillRect(0,0,w,h);const gr=g.createRadialGradient(w/2,h/2,10,w/2,h/2,w*.6);gr.addColorStop(0,'rgba(120,170,255,.28)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(150,190,255,.28)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}for(let i=0;i<120;i++){g.fillStyle='rgba(200,225,255,'+rnd(.04,.12)+')';g.fillRect(Math.random()*w,Math.random()*h,rnd(2,10),1.5)}});
  flat(new THREE.PlaneGeometry(22,16),M(0xffffff,{map:floorT}),0,0,-.2);
  const mirT=canvasTex(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#2a4a7a');gr.addColorStop(.5,'#8ab4e8');gr.addColorStop(1,'#1c2c50');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(40,0);g.lineTo(100,0);g.lineTo(30,h);g.lineTo(-30,h);g.fill();g.beginPath();g.moveTo(150,0);g.lineTo(170,0);g.lineTo(100,h);g.lineTo(80,h);g.fill()});
  for(let i=0;i<8;i++){const x=-9.8+i*2.8;BX(2.5,5.2,.2,MB(0xffffff,{map:mirT}),x,2.7,-7.6);BX(2.7,.22,.3,M(0xd8b040),x,5.4,-7.55);BX(.12,5.2,.3,M(0xd8b040),x+1.4,2.7,-7.55)}
  [-1,1].forEach(sd=>{for(let i=0;i<5;i++){const z=-5.4+i*2.8;const m=BX(.2,5.2,2.5,MB(0xffffff,{map:mirT}),sd*11.2,2.7,z);BX(.3,.22,2.7,M(0xd8b040),sd*11.15,5.4,z)}});
  [-1,1].forEach(sd=>{[-1,1].forEach(sz=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.35,2.3,9,16,1,true),MA(0xcfe4ff,.07));c.position.set(sd*7,4.6,sz*3.5);scene.add(c)})});
  /* 장식 카메라 · 슬레이트 */
  const dcam=new THREE.Group();dcam.position.set(-8.8,0,5.6);scene.add(dcam);[[-.3,-.3],[.3,-.3],[0,.4]].forEach(p=>BX(.06,1.3,.06,M(0x44464e),p[0],.65,p[1],dcam));BX(.8,.55,1.1,M(0x15151a),0,1.5,0,dcam);const dcl=CY(.2,.2,.5,M(0x0a0a10),0,1.5,-.8,dcam,10);dcl.rotation.x=Math.PI/2;const dled=new THREE.Mesh(US,MB(0xff3030));dled.scale.setScalar(.07);dled.position.set(.3,1.82,.2);dcam.add(dled);
  const dcam2=dcam.clone();dcam2.position.set(8.8,0,5.6);dcam2.rotation.y=-.3;scene.add(dcam2);dcam.rotation.y=.3;
  /* 큰 원형 조명(Act 3) */
  const bigC=new THREE.Group();scene.add(bigC);bigC.visible=false;flat(new THREE.RingGeometry(5.0,5.35,64),MA(0xffe9a8,.8),0,.07,0,bigC);flat(new THREE.CircleGeometry(5.0,48),MA(0xffe9a8,.1),0,.05,0,bigC);const bigBeam=new THREE.Mesh(new THREE.CylinderGeometry(5,5.2,10,32,1,true),MA(0xffe9a8,.06));bigBeam.position.y=5;bigC.add(bigBeam);
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};

  /* ---- 사람(나 + 잔상) ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  function tint(g,emi,mix,col,op){g.traverse(o=>{if(!o.material)return;const arr=Array.isArray(o.material)?o.material:[o.material];const nn=arr.map(m=>{const c=m.clone();if(op!=null){c.transparent=true;c.opacity=op;c.depthWrite=false}if(c.emissive)c.emissive.setHex(emi);if(c.color&&col!=null)c.color.lerp(new THREE.Color(col),mix);return c});o.material=Array.isArray(o.material)?nn:nn[0]})}
  const pOpt={male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'배우',noProp:true,outfit:Object.assign({},SS.outfit||{})};
  let meP=person(pOpt),gP=person(pOpt);
  const fallback=()=>{const g=new THREE.Group();BX(.5,.9,.34,M(0x2a2a3a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);return{g}};
  if(!meP)meP=fallback();else fitPer(meP,1.85);if(!gP)gP=fallback();else fitPer(gP,1.85);
  tint(meP.g,0x3a2a00,.0,null,null);tint(gP.g,0x2a60ff,.55,0x6aa8ff,.55);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const gG=new THREE.Group();scene.add(gG);gG.add(gP.g);
  const meShadow=mkShadow(.6),gShadow=mkShadow(.6);
  const meRing=flat(new THREE.RingGeometry(.55,.7,28),MA(0xffd447,.9),0,.1,0);const gRing=flat(new THREE.RingGeometry(.55,.7,28),MA(0x4aa0ff,.9),0,.1,0);
  /* 영사기 궤적(필름 스트립) */
  const SEG=64,segs=[];for(let i=0;i<SEG;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:0x6aa8ff,transparent:true,opacity:.6,depthWrite:false}));m.visible=false;m.renderOrder=2;scene.add(m);segs.push(m)}
  const ticks=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.RingGeometry(.2,.32,16),MB(0xffffff,{transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);ticks.push(m)}

  /* ---- 스팟 ---- */
  const lbl=(txt,col)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.7),new THREE.MeshBasicMaterial({map:canvasTex(256,64,(c,w,h)=>{c.fillStyle='rgba(8,12,24,.85)';c.fillRect(0,0,w,h);c.strokeStyle=col;c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.fillStyle=col;c.font='bold 34px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText(txt,w/2,44)}),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
  function mkSpot(col,txt,hx){const g=new THREE.Group();g.visible=false;scene.add(g);flat(new THREE.RingGeometry(1.1,1.34,40),MA(col,.95),0,.12,0,g);const fill=flat(new THREE.CircleGeometry(1.1,36),MA(col,.2),0,.1,0,g);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.7,4,14,1,true),MA(col,.18));beam.position.y=2;g.add(beam);const l=lbl(txt,hx);l.position.set(0,.13,1.9);g.add(l);const sh=flat(new THREE.RingGeometry(.9,1.02,44),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}),0,.16,0,g);return{g,fill,beam,sh}}
  const SA=mkSpot(0xffd447,'A · 나 (금색)','#ffd447'),SB=mkSpot(0x4aa0ff,'B · 잔상 (파랑)','#6aa8ff'),SO=mkSpot(0xfff0c0,'단독 조명 · K','#fff0c0');SA.sh.visible=false;SO.sh.visible=false;
  const spA={x:0,z:0,bx:0,bz:0,ax:0,az:0,ph:0},spB={x:0,z:0,bx:0,bz:0,ax:0,az:0,ph:0},solo={x:0,z:0,life:0,on:false};

  /* ---- 위험물 ---- */
  const HZ={lasers:[],bars:[],sparks:[]};
  function clearHaz(){HZ.lasers.forEach(l=>{scene.remove(l.m);scene.remove(l.g)});HZ.bars.forEach(b=>scene.remove(b.m));HZ.sparks.forEach(s=>{scene.remove(s.ring);scene.remove(s.fill)});HZ.lasers=[];HZ.bars=[];HZ.sparks=[]}
  function buildHaz(act){clearHaz();
    const L=(side,zc,amp,sp,ph)=>{const len=12;const cx=side<0?X0+len/2:X1-len/2;const m=BX(len,.07,.09,MB(0xff3030),cx,.65,zc);const g=flat(new THREE.PlaneGeometry(len,.9),MA(0xff3030,.3),cx,.06,zc);HZ.lasers.push({side,zc,amp,sp,ph,len,cx,m,g,z:zc})};
    const B=(x,z,len,om,ph)=>{const m=BX(len,2.4,.34,MB(0x9ad0ff,{transparent:true,opacity:.55}),x,1.2,z);const e=BX(len+.1,.06,.38,MB(0xffffff),0,1.22,0,m);e.scale.set(1,.03,1.2);HZ.bars.push({x,z,len,om,ph,m,a:ph})};
    if(act===0){L(-1,-1.4,3.6,.45,0)}
    else if(act===1){L(-1,-2.2,3.4,.5,0);L(1,2.0,3.4,.55,2)}
    else{L(-1,-2.6,3.4,.6,0);L(1,2.4,3.4,.65,2);B(-4.2,-.5,4.6,.4,0);B(4.2,.5,4.6,-.42,1.2)}}
  function barSeg(b){const c=Math.cos(b.a),s=Math.sin(b.a),h=b.len/2;return[b.x-c*h,b.z-s*h,b.x+c*h,b.z+s*h]}
  function distSeg(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,t=clamp(((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1),0,1);return hyp(px-(ax+dx*t),pz-(az+dz*t))}
  function spawnSpark(){const q={x:clamp(P.x+P.vx*.7+rnd(-2,2),X0+1,X1-1),z:clamp(P.z+P.vz*.7+rnd(-2,2),Z0+1,Z1-1)};const r=1.3,T=2.1;const ring=flat(new THREE.RingGeometry(r-.14,r,36),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}),q.x,.11,q.z);const fill=flat(new THREE.CircleGeometry(r,30),MA(0xffd447,.14),q.x,.04,q.z);HZ.sparks.push({x:q.x,z:q.z,r,T,t:0,ring,fill});sndWarnS()}

  /* ---- 효과 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const waveM=flat(new THREE.RingGeometry(.9,1,48),MA(0xffd447,.9),0,.2,0);waveM.visible=false;let waveT=0;
  function wave(x,z,col){waveT=.7;waveM.material.color.setHex(col);waveM.position.set(x,.2,z);waveM.visible=true}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const noiseE=document.createElement('div');noiseE.className='noisew';wrap.appendChild(noiseE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const film=document.createElement('div');film.className='film';film.innerHTML='<i>● REC 35mm</i>';wrap.appendChild(film);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const durE=document.createElement('div');durE.className='dur';durE.innerHTML='필름 내구도<div><u></u></div>';wrap.appendChild(durE);const durU=durE.querySelector('u');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const chip=document.createElement('div');chip.className='chip';wrap.appendChild(chip);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?76:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:3.2,vx:0,vz:0,hd:Math.PI,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,dur=100,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,wt=0,cuesDone=0,act=0,cue=null,cueWait=2,perfects=0,solos=0,noises=0,hurts=0,combo=0,noiseCd=0,noiseT=0,stillT=0,bVisit=-99,hazClock=0,freeze=0,sparkT=8,soloT=12,decalT=0,decalPose=0,grayT=0,lastPerfT=-99;
  const hist=[];let histAcc=0;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🎭<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#0a1224cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1224cc';wrap.querySelectorAll('.ov,.slate').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1224cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const spd=()=>hyp(P.vx,P.vz);

  /* ---- 잔상 기록 ---- */
  function ghostAt(t){if(!hist.length)return{x:P.x,z:P.z,hd:P.hd,mv:0};if(t<=hist[0].t)return hist[0];for(let i=hist.length-1;i>=0;i--){const a=hist[i];if(a.t<=t){const b=hist[i+1];if(!b)return a;const f=clamp((t-a.t)/Math.max(.001,b.t-a.t),0,1);return{x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,hd:a.hd,mv:a.mv}}}return hist[0]}
  const ghost=()=>ghostAt(wt-D);
  function rec(dt){histAcc+=dt;if(histAcc>=.05||!hist.length){histAcc=0;hist.push({t:wt,x:P.x,z:P.z,hd:P.hd,mv:spd()>.5?1:0});while(hist.length>3&&hist[1].t<wt-D-.6)hist.shift()}}
  /* ---- 큐 ---- */
  function placeCue(){const finale=act===2;let ax,az,bx,bz,k=0;const tr=hist.filter(h=>h.t>wt-D-.3);tr.push({x:P.x,z:P.z});const clr=(x,z,r)=>tr.every(h=>hyp(h.x-x,h.z-z)>r);
    if(finale){const sg=Math.random()<.5?1:-1;ax=sg*2.4;az=0;bx=-sg*2.4;bz=0}
    else{do{ax=rnd(-7,7);az=rnd(-4.2,3.8);bx=rnd(-7,7);bz=rnd(-4.2,3.8);k++}while((hyp(ax-bx,az-bz)<4.8||hyp(ax-bx,az-bz)>8.2||hyp(ax-P.x,az-P.z)<2.2||(act===1&&(Math.abs(ax)>5.4||Math.abs(bx)>5.4))||!clr(ax,az,k<60?3.0:1.8)||!clr(bx,bz,k<60?2.4:1.6))&&k<120)}
    const mv=act===1;Object.assign(spA,{x:ax,z:az,bx:ax,bz:az,ax:0,az:mv?1.1:0,ph:rnd(0,6)});Object.assign(spB,{x:bx,z:bz,bx:bx,bz:bz,ax:mv?1.5:0,az:0,ph:rnd(0,6)})}
  function spawnCue(){placeCue();cue={t:0,fin:act===2};SA.g.visible=SB.g.visible=true;bVisit=-99;sndWarnS();say(act===1?'스팟이 레일을 따라 움직여요! 미리 계산해서 동선을 그리세요':act===2?'피날레! 큰 조명 안에서 등을 맞대는 구도로 K':'파란 B 스팟을 밟고 지나가세요 — 2.5초 뒤 잔상이 따라와요',3.2)}
  function endCue(){cue=null;SA.g.visible=SB.g.visible=false}
  const aligned=()=>!!cue&&wt>D&&hyp(P.x-spA.x,P.z-spA.z)<RB&&(()=>{const g=ghost();return hyp(g.x-spB.x,g.z-spB.z)<RB})();
  function perfect(){cuesDone++;perfects++;combo++;const g=ghost();
    sndPerfect();flashA=.9;grayT=.22;shake=.25;decalT=1.4;decalPose=cue.fin?1:0;
    wave(spA.x,spA.z,0xffd447);spk(spA.x,1.4,spA.z,16,[0xffd447,0xffffff],4);spk(spB.x,1.4,spB.z,16,[0x6aa8ff,0xffffff],4);
    shout(cue.fin?'🎬 피날레 데칼코마니 컷!':'🎭 시차 데칼코마니!'+(combo>1?' 콤보 ×'+combo:''),1.8);
    P.hd=Math.atan2(spB.x-spA.x,spB.z-spA.z);
    endCue();cueWait=2;noiseCd=3.2;
    if(cuesDone>=CUES){finish();return}
    const na=cuesDone>=ACT_AT[2]?2:cuesDone>=ACT_AT[1]?1:0;if(na!==act){act=na;buildHaz(act);bigC.visible=act===2;say('다음 장면 — '+ACTN[act],3.2);cueWait=3}}
  function hurt(why){if(P.stun>0||inv>0)return;inv=1.6;P.stun=.45;P.vx*=.2;P.vz*=.2;mist++;hurts++;combo=0;dur=Math.max(0,dur-10);fadeDmg=.6;shake=.35;sndHit();say(why+' (실수 +1)',1.8);if(dur<=0)burnt()}
  function burnt(){dur=100;sndNG();shout('필름이 타버렸다! 이 컷을 다시',2);endCue();cueWait=2.5;clearTmp()}
  function clearTmp(){HZ.sparks.forEach(s=>{scene.remove(s.ring);scene.remove(s.fill)});HZ.sparks=[]}
  function kdown(){if(state!=='play')return;gestT=.5;P.kick=.3;
    if(cue&&aligned()){perfect();return}
    if(solo.on&&hyp(P.x-solo.x,P.z-solo.z)<1.8){mono();return}
    if(cue&&hyp(P.x-spA.x,P.z-spA.z)<1.9){const g=ghost();const dB=hyp(g.x-spB.x,g.z-spB.z);wave(P.x,P.z,0x9a9a9a);say(wt<=D?'잔상이 준비되는 중이에요':dB<3.2?'아깝다! 잔상이 B 스팟에 닿는 순간에 K!':'아직 잔상이 B에 오지 않았어요 — B를 밟고 지나간 뒤 2.5초 기다려요',2.2);return}
    wave(P.x,P.z,0x9a9a9a);say('금색 A 스팟이나 단독 조명 위에서 K!',1.4)}
  function mono(){solo.on=false;SO.g.visible=false;solos++;freeze=4;clearTmp();sndMono();wave(solo.x,solo.z,0xfff0c0);flashA=.4;spk(solo.x,1.6,solo.z,14,[0xfff0c0,0xffffff],3,2);shout('🎤 독백 컷! 소품이 잠시 멈췄어요',1.8);soloT=rnd(11,15)}
  function startGame(){mist=0;dur=100;clock=0;end=null;wt=0;cuesDone=0;act=0;perfects=0;solos=0;noises=0;hurts=0;combo=0;noiseCd=0;noiseT=0;freeze=0;hazClock=0;sparkT=9;soloT=14;decalT=0;grayT=0;P.x=0;P.z=3.2;P.vx=P.vz=0;P.hd=Math.PI;P.stun=0;hist.length=0;hist.push({t:-D-.2,x:P.x,z:P.z,hd:P.hd,mv:0},{t:0,x:P.x,z:P.z,hd:P.hd,mv:0});histAcc=0;endCue();clearTmp();solo.on=false;SO.g.visible=false;buildHaz(0);bigC.visible=false;cueWait=3;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('🎭 B 스팟(파랑)을 밟고 → 2.5초 뒤 잔상이 올 때 A 스팟(금색)에서 K!',3.4)}
  function finish(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,solos,noises,hurts,time:Math.round(clock)}};sndClap();flashA=.9;shout('컷! 오케이! 시간 분열 신 크랭크업!',3.6);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<b></b><div>SCENE 7 · TAKE 1<small>컷! 오케이! 크랭크업!</small></div>';wrap.appendChild(sl);setTimeout(sndWin,600);
    setTimeout(()=>{sl.remove();overlay(`<h2>🎭 명장면 완성!</h2><p>과거의 나와 마주 선 한 컷이 필름에 새겨졌다. 시사회장이 기립박수로 가득 찬다!</p><div class="rep"><b>연기 보고서</b><br>시차 데칼코마니 ${perfects} · 독백 컷 ${solos}<br>시간선 왜곡 ${noises} · 소품 충돌 ${hurts} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#9ad0ff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},4200)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);waveT=Math.max(0,waveT-dt);noiseCd=Math.max(0,noiseCd-dt);inv=Math.max(0,inv-dt);noiseT=Math.max(0,noiseT-dt);decalT=Math.max(0,decalT-dt);grayT=Math.max(0,grayT-dt);freeze=Math.max(0,freeze-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    amb(dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1);sndClap()}if(count<=0){state='play';P.cn=0;shout('🎬 레디… 액션!',1.2)}}
    if(state==='play'||state==='win'){if(state==='play'){clock+=dt;wt+=dt}stepMove(dt);if(state==='play'){rec(dt);stepCue(dt);stepHaz(dt);stepNoise(dt)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const mx=P.stun>0?0:5.2;P.vx+=(ix*mx-P.vx)*Math.min(1,dt*9);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*9);
    if(L>.15&&mx>0&&P.kick<=0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x=clamp(P.x+P.vx*dt,X0+TR,X1-TR);P.z=clamp(P.z+P.vz*dt,Z0+TR,Z1-TR);P.stun=Math.max(0,P.stun-dt)}
  function stepCue(dt){
    if(!cue){cueWait-=dt;if(cueWait<=0)spawnCue()}
    else{cue.t+=dt;const mv=act===1;if(mv){spA.x=spA.bx+spA.ax*Math.sin(wt*.35+spA.ph);spA.z=spA.bz+spA.az*Math.sin(wt*.35+spA.ph);spB.x=spB.bx+spB.ax*Math.sin(wt*.38+spB.ph);spB.z=spB.bz+spB.az*Math.sin(wt*.55+spB.ph)}
      if(hyp(P.x-spB.x,P.z-spB.z)<RB)bVisit=wt}
    if(!solo.on&&state==='play'&&(act>=0)){soloT-=dt;if(soloT<=0){let x,z,k=0;do{x=rnd(-7.5,7.5);z=rnd(-4.5,4.2);k++}while((cue&&(hyp(x-spA.x,z-spA.z)<3||hyp(x-spB.x,z-spB.z)<3))&&k<40);solo.x=x;solo.z=z;solo.on=true;solo.life=11;SO.g.visible=true;SO.g.position.set(x,0,z)}}
    else if(solo.on){solo.life-=dt;if(solo.life<=0){solo.on=false;SO.g.visible=false;soloT=rnd(8,12)}}}
  function stepHaz(dt){if(freeze<=0)hazClock+=dt;
    HZ.lasers.forEach(l=>{l.z=l.zc+l.amp*Math.sin(hazClock*l.sp+l.ph);if(freeze<=0&&P.stun<=0&&state==='play'&&(l.side<0?P.x<X0+l.len+.2:P.x>X1-l.len-.2)&&Math.abs(P.z-l.z)<.3)hurt('적외선 레이저에 걸렸어요')});
    HZ.bars.forEach(b=>{b.a=b.ph+hazClock*b.om;if(state==='play'){const s=barSeg(b);const dx=s[2]-s[0],dz=s[3]-s[1],tt=clamp(((P.x-s[0])*dx+(P.z-s[1])*dz)/(dx*dx+dz*dz||1),0,1),qx=s[0]+dx*tt,qz=s[1]+dz*tt,d=hyp(P.x-qx,P.z-qz);if(d<.65){if(freeze<=0)hurt('회전 거울 벽에 부딪혔어요');let nx=P.x-qx,nz=P.z-qz;const L=hyp(nx,nz);if(L<1e-4){nx=-dz;nz=dx;const L2=hyp(nx,nz)||1;nx/=L2;nz/=L2}else{nx/=L;nz/=L}P.x=clamp(qx+nx*.75,X0+TR,X1-TR);P.z=clamp(qz+nz*.75,Z0+TR,Z1-TR)}}});
    if(act>=0&&freeze<=0&&state==='play'){sparkT-=dt;if(sparkT<=0){sparkT=rnd(.85,1.2)*[13,11,9][act];spawnSpark()}}
    for(let i=HZ.sparks.length-1;i>=0;i--){const s=HZ.sparks[i];if(freeze<=0)s.t+=dt;const f=Math.min(1,s.t/s.T);s.ring.material.opacity=.4+.5*Math.abs(Math.sin(s.t*12));if(s.t>=s.T){if(state==='play'&&hyp(P.x-s.x,P.z-s.z)<s.r)hurt('스파크 함정에 맞았어요');spk(s.x,.4,s.z,12,[0xffd447,0xffffff,0x6aa8ff],3);sndZap();scene.remove(s.ring);scene.remove(s.fill);HZ.sparks.splice(i,1)}}}
  function stepNoise(dt){if(wt<=D+.2)return;const g=ghost();const d=hyp(P.x-g.x,P.z-g.z);
    if(d<1.0&&g.mv&&noiseCd<=0){noiseCd=2.4;noiseT=.6;noises++;mist++;combo=0;dur=Math.max(0,dur-14);sndNoise();shake=.3;say('시간선 왜곡! 잔상과 너무 가까워요 (실수 +1)',1.8);if(dur<=0)burnt()}
    else if(d>2.6&&state==='play')dur=Math.min(100,dur+2.5*dt)}

  /* ---- 그리기 ---- */
  const tmpC=new THREE.Color();
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;meShadow.position.set(P.x,.04,P.z);meRing.position.set(P.x,.1,P.z);
    const g=ghost(),showG=state==='play'||state==='win'||state==='count';gG.visible=showG;gG.position.set(g.x,0,g.z);gG.rotation.y=g.hd;gShadow.position.set(g.x,.04,g.z);gRing.position.set(g.x,.1,g.z);gRing.visible=showG;
    const mv=spd()>.5,gm=!!g.mv;
    if(decalT>0){const fin=decalPose===1;tG.rotation.y=fin?Math.atan2(spB.x-spA.x,spB.z-spA.z)+Math.PI:Math.atan2(spB.x-spA.x,spB.z-spA.z);gG.rotation.y=fin?Math.atan2(spA.x-spB.x,spA.z-spB.z)+Math.PI:Math.atan2(spA.x-spB.x,spA.z-spB.z);pose(meP,fin?'shoot':'cheers',t*5);pose(gP,fin?'shoot':'cheers',t*5)}
    else{if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'shoot':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));pose(gP,gm?'run':'idle',t*(gm?5:1))}
    gP.g.visible=true;
    dled.material.color.setHex(Math.sin(t*5)>0?0xff3030:0x501010);
    /* 영사기 궤적 */
    const t0=wt-D;let n=0;const pts=[];pts.push(g);for(const h of hist){if(h.t>t0)pts.push(h)}pts.push({x:P.x,z:P.z});
    for(let i=0;i<SEG;i++){const m=segs[i];if(state==='ready'||i>=pts.length-1){m.visible=false;continue}const a=pts[i],b=pts[i+1],dx=b.x-a.x,dz=b.z-a.z,L=hyp(dx,dz);if(L<.02){m.visible=false;continue}m.visible=true;m.position.set((a.x+b.x)/2,.13,(a.z+b.z)/2);m.scale.set(.24,.02,L+.02);m.rotation.y=Math.atan2(dx,dz);const f=i/Math.max(1,pts.length-2);tmpC.setHex(0x4aa0ff).lerp(new THREE.Color(0xffd447),f);m.material.color.copy(tmpC);m.material.opacity=.25+.45*f}
    ticks.forEach((tk,i)=>{const tt=t0+.5*(i+1);if(state!=='play'||tt>wt){tk.visible=false;return}const q=ghostAt(tt);tk.visible=true;tk.position.set(q.x,.14,q.z)});
    /* 스팟 */
    if(cue){SA.g.position.set(spA.x,0,spA.z);SB.g.position.set(spB.x,0,spB.z);const al=aligned(),dB=hyp(g.x-spB.x,g.z-spB.z);
      SB.sh.visible=true;SB.sh.scale.setScalar(1+clamp(dB-RB,0,5)*.4);SB.sh.material.color.setHex(dB<RB?0x6aff9a:0xffffff);
      SA.fill.material.opacity=al?.5:.18;SB.fill.material.opacity=dB<RB?.5:.18;SA.g.children[0].scale.setScalar(1+.04*Math.sin(t*6));SB.g.children[0].scale.setScalar(1+.04*Math.sin(t*6+1));
      if(al)SA.sh.visible=false}
    if(solo.on){SO.g.position.set(solo.x,0,solo.z);SO.g.children[0].scale.setScalar(.8+.05*Math.sin(t*5));SO.g.children[1].scale.setScalar(.8);SO.g.children[2].scale.setScalar(.8)}
    /* 위험물 */
    HZ.lasers.forEach(l=>{l.m.position.z=l.z;l.g.position.z=l.z;const on=freeze<=0;l.m.material.color.setHex(on?0xff3030:0x6a4a4a);l.g.material.opacity=on?.25+.12*Math.sin(t*20):.05});
    HZ.bars.forEach(b=>{b.m.rotation.y=-b.a;b.m.material.opacity=freeze>0?.2:.55});
    waveM.visible=waveT>0;if(waveT>0){const f=1-waveT/.7;waveM.scale.setScalar(.5+f*6);waveM.material.opacity=(1-f)*.9}
    if(bigC.visible){bigC.children[0].material.opacity=.6+.2*Math.sin(t*3)}
    /* HUD */
    hpE.textContent='🎭 Act '+(act+1)+' / 3';rtE.textContent='컷 '+cuesDone+' / '+CUES;midE.innerHTML=`<span>${ACTN[act]}</span><small>실수 ${mist}</small>`;
    durU.style.width=dur+'%';durU.style.background=dur<35?'linear-gradient(90deg,#ff5a4a,#ffb06a)':'linear-gradient(90deg,#4aa0ff,#9ad0ff)';
    const pctG=Math.min(99,Math.round(cuesDone/CUES*100));scU.style.width=(state==='win'?100:pctG)+'%';scS.textContent='명장면 완성도 '+(state==='win'?100:pctG)+'%'+(combo>1?' · 시차 콤보 ×'+combo:'');
    let ch='',pr='',hot=false;
    if(state==='play'){
      if(wt<=D+.2)ch+=`<span><b>⏳</b>잔상 준비 중… 이제부터 내가 그린 길을 따라와요</span>`;
      if(cue){const near=hyp(P.x-spA.x,P.z-spA.z)<RB+.3,al=aligned();const rem=bVisit+D-wt,vis=bVisit>-50&&rem>-.8;
        ch+=`<span style="border-color:#6aa8ff;color:#fff"><b>🎭</b>${cue.fin?'피날레':'시차 데칼코마니'} — B(파랑) 밟고 → A(금색)에서 K</span>`;
        ch+=`<span class="${vis?'ok':''}"><b>${vis?'✅':'①'}</b>파란 B 스팟을 밟고 지나가기<small>밟은 순간부터 2.5초 뒤 잔상이 B에 와요</small></span>`;
        ch+=`<span class="${near?'ok':''}"><b>${near?'✅':'②'}</b>금색 A 스팟으로 이동해서 서 있기</span>`;
        ch+=`<span class="${al?'ok':''}"><b>${al?'✅':'③'}</b>잔상이 B에 닿는 순간 K${vis&&rem>0?' — '+rem.toFixed(1)+'초 후':''}<small>B의 흰 링이 줄어들어 초록이 되면 지금!</small></span>`;
        pr=al?'🎭 지금! K!':(vis&&rem>0&&near?'잔상이 오는 중… '+rem.toFixed(1)+'초':(near?'먼저 B 스팟을 밟고 오세요':(vis?'A 스팟으로!':'파란 B 스팟으로 가세요')));hot=al}
      else ch+=`<span>다음 큐 준비 중…</span>`;
      if(solo.on)ch+=`<span class="ok"><b>🎤</b>황금 단독 조명에서 K = 레이저·거울 벽 잠시 정지</span>`;
      if(freeze>0)ch+=`<span class="ok">소품 정지 ${freeze.toFixed(1)}초</span>`}
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',hot);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.9,flashA):0;noiseE.style.opacity=noiseT>0?.7+.3*Math.sin(t*60):0;
    renderer.domElement.style.filter=grayT>0?'grayscale(1) contrast(1.5) brightness(1.2)':noiseT>0?'saturate(.4) contrast(1.3)':'';
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,8,30,.45) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(P.x*.08+sx,17.2+sy,12.6);cam.lookAt(P.x*.06,0,.3);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[배우 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__acDbg={P,keys,joy,HZ,hist,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),aligned,ghost,ghostAt,spA,spB,solo,D,RB,get cue(){return cue},get state(){return state},get act(){return act},get mist(){return mist},get dur(){return dur},get cuesDone(){return cuesDone},get wt(){return wt},get stats(){return{perfects,solos,noises,hurts,combo}},get freeze(){return freeze}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#0a1020"/><g fill="#2a4a7a" stroke="#d8b040" stroke-width="4"><rect x="40" y="80" width="170" height="260"/><rect x="230" y="80" width="170" height="260"/><rect x="420" y="80" width="170" height="260"/><rect x="610" y="80" width="150" height="260"/></g><g fill="#ffffff22"><path d="M70 80l50 0-70 260-50 0z"/><path d="M260 80l50 0-70 260-50 0z"/><path d="M450 80l50 0-70 260-50 0z"/></g><rect y="340" width="800" height="260" fill="#10182c"/><g stroke="#96beff55" stroke-width="2"><path d="M0 400H800M0 470H800M0 540H800M100 340L0 600M300 340L240 600M500 340L560 600M700 340L800 600"/></g><circle cx="250" cy="470" r="46" fill="#ffd44733" stroke="#ffd447" stroke-width="7"/><circle cx="560" cy="440" r="46" fill="#4aa0ff33" stroke="#4aa0ff" stroke-width="7"/><circle cx="560" cy="440" r="70" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><path d="M250 470C320 380 480 520 560 440" stroke="#6aa8ff" stroke-width="12" fill="none" stroke-dasharray="14 10" opacity=".8"/><circle cx="250" cy="430" r="20" fill="#f2c9a8"/><rect x="232" y="448" width="36" height="50" rx="10" fill="#d8b040"/><circle cx="560" cy="400" r="20" fill="#6aa8ff" opacity=".6"/><rect x="542" y="418" width="36" height="50" rx="10" fill="#6aa8ff" opacity=".6"/><rect x="120" y="500" width="520" height="8" fill="#ff3030" opacity=".7"/></svg></div><div class="ic" style="--a:#4aa0ff;--b:#ffe27a"><div class="ihd"><span class="tag">MIRROR ROOM · 시차 분신 연기</span><h2>🎭 배우 게임</h2></div><p class="lead"><b>2.5초 전의 나</b>와 마주 서는 컷을 만들어라</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 내가 지나간 길을 푸른 잔상이 따라와요</span></li><li><i>2</i><span><b>파랑 B 스팟</b> 지난 뒤 <b>금색 A 스팟</b>에서 잔상이 B에 닿는 순간 <b>K</b></span></li><li><i>3</i><span>레이저·회전 거울·스파크는 피하기</span></li><li class="w"><i>🎭</i><span>3개 Act를 끝내면 클리어! 시간 제한 없음</span></li></ul></div>`,'▶ 촬영 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_actor={title:'배우 게임',run};
})();
