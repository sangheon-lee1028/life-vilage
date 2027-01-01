/* ===== 외교관 게임 — 재난 현장 영사 작전: 긴급 여권 발급 · 외교 통로 개방 · 교민 호송 (직업별 미니게임 · 외교관) =====
 * 대형 재난이 터진 해외 공항 광장. 네 구역(공항 터미널 → 무너진 시내 → 운하 → 활주로)에 흩어진 교민 9명을 찾아 임시 여권을 발급하고, 검문소를 열어 오른쪽 '전세기 탑승 게이트'까지 호송한다.
 * W A S D : 이동 — 낙하물 경보 링 · 가스 경보 링 · 달려오는 인파 · 붉은 재난 파동을 피한다. 교민은 내 뒤를 따라온다.
 * K       : ① 교민 앞 = 긴급 여권 발급/안심/무전 연결(대열 합류) ② 닫힌 검문소 앞 = 외교관 신분증 제시(통로 개방) ③ 붉은 재난 파동 경보 때 = 영사 보호 쉴드
 * 9명을 모두 게이트 안으로 보내면 전세기가 이륙한다. 시간 제한 없음, 점프 없음. 실수 = 나 또는 교민이 재난에 맞음 / 같은 순간(3초)의 피해는 실수 1번 · 쉴드는 대열 전체 보호 · 가스는 나만 주의 / 등급 0~2 S · 3~6 A · 7~12 B · 13+ C */
(function(){
const gradeOf=f=>f<=2?'S':f<=6?'A':f<=12?'B':'C';
const BX0=28,BZ0=12,TR=.4,NRG=2.0,GX=23,SHR=4.2,TOTAL=9,CANAL=5,BRIDGE=[-5,6];
const CSS=`#mgDp{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgDp canvas.main{display:block;width:100%;height:100%}
#mgDp .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgDp .hud b{font-size:20px;white-space:nowrap}
#mgDp .hud .mid{text-align:center;font-size:17px}
#mgDp .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgDp .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgDp .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgDp .bar.f i{background:#7ed957}


#mgDp .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgDp .msg.on{opacity:1}
#mgDp .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgDp .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgDp .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgDp .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgDp .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgDp .ov b{font-weight:800;color:#fff3b0}
#mgDp .ov .keys{font-size:15px;color:#ffe9a8}
#mgDp .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgDp .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgDp .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgDp .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgDp .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgDp .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgDp .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgDp .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgDp .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgDp .ic ul.rl li.w{border-left-color:#ff5a48}
#mgDp .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgDp .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgDp .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgDp .ov{padding:20px 16px 44px}#mgDp .ic{gap:10px;padding:26px 22px 22px}#mgDp .ic h2{font-size:34px}#mgDp .ic p.lead{font-size:18px;line-height:1.4}#mgDp .ic ul.rl{gap:6px}#mgDp .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgDp .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgDp .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgDp .ic h2{font-size:36px}#mgDp .ic ul.rl li{font-size:16px}}
#mgDp .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgDp .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgDp .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgDp .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgDp .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgDp .bar{height:5px;margin-top:2px}#mgDp .hud b{font-size:16px}}
@media (pointer:coarse){#mgDp .stick{display:block}#mgDp .btn{display:flex}}







#mgDp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgDp .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDp .radio.on{opacity:1}
#mgDp .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgDp .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgDp .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgDp .radio{top:36px;font-size:11.5px}#mgDp canvas.map{top:34px;width:90px;height:58px}#mgDp .hud b{font-size:16px}}

#mgDp .ov{background:rgba(6,10,6,.94)}
#mgDp .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgDp .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgDp .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgDp .ic ul.rl li b{color:#ffe27a}
#mgDp .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgDp .ic p.lead{font-size:20px}#mgDp .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgDp .ic ul.rl li{font-size:16px}}
#mgDp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgDp .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDp .fade.on{opacity:.85}
#mgDp .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgDp .bigmsg.on{opacity:1;transform:scale(1)}
#mgDp .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgDp .gauge.on{display:block}
#mgDp .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgDp .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgDp .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgDp .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgDp .msg{font-size:28px;color:#fff}
#mgDp .hud b{font-size:22px}
@media (max-width:600px){#mgDp .bigmsg{font-size:44px}}
`;
const CSS2=`#mgDp{background:#2a2030}
#mgDp .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgDp .gbar.l{left:10px}#mgDp .gbar.r{right:10px;text-align:right}
#mgDp .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgDp .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgDp .gbar.l u{background:linear-gradient(90deg,#ff6a6a,#ffd447,#7aff9a)}#mgDp .gbar.r u{background:linear-gradient(90deg,#5ab0ff,#aee0ff);margin-left:auto}
#mgDp .gbar.hot div{border-color:#ff5a4a;animation:dpp .5s infinite alternate}@keyframes dpp{to{box-shadow:0 0 14px #ff5a4a}}
#mgDp .kids{position:absolute;left:10px;top:70px;display:flex;gap:6px;pointer-events:none}
#mgDp .kids i{width:18px;height:18px;border-radius:50%;border:3px solid #fff;background:#3a4260;box-shadow:0 1px 4px #0008}#mgDp .kids i.go{background:#ffd447}#mgDp .kids i.fol{background:#5ab0ff}#mgDp .kids i.ok{background:#7aff9a}
#mgDp .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgDp .alert{position:absolute;left:0;right:0;top:20%;text-align:center;font:900 30px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff4a4a;text-shadow:0 2px 0 #3a0000,0 0 18px #ff0000;pointer-events:none;opacity:0;background:linear-gradient(90deg,transparent,rgba(10,0,0,.62) 20%,rgba(10,0,0,.62) 80%,transparent);padding:6px 0}#mgDp .alert.on{opacity:1;animation:dpa .35s infinite alternate}@keyframes dpa{to{transform:scale(1.06)}}
#mgDp .slate{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#f4ecd8;border:4px solid #2a5aa0;border-radius:12px;color:#1a2a4a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgDp .slate div{padding:20px 10px}#mgDp .slate small{display:block;font-size:15px;color:#2a5aa0;margin-top:6px}
#mgDp .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1d2a46;border:2px solid #5ab0ff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgDp .rep b{color:#ffd447}
#mgDp canvas.mini{position:absolute;right:10px;top:84px;width:184px;height:88px;border:2px solid #fff9;border-radius:8px;background:#0a122acc;pointer-events:none}
#mgDp .arrow{position:absolute;left:0;top:0;width:46px;height:46px;margin:-23px;border-radius:50%;border:3px solid #fff;display:none;align-items:center;justify-content:center;font:900 13px 'Noto Sans KR',sans-serif;color:#1a1020;box-shadow:0 2px 10px #0009;pointer-events:none}
#mgDp .arrow::after{content:'';position:absolute;left:50%;top:50%;width:0;height:0;border:8px solid transparent;border-left-color:#fff;transform:translate(-50%,-50%) rotate(var(--r)) translateX(31px)}
#mgDp .radio{top:140px;left:10px;max-width:min(40vw,300px);font:700 13px 'Noto Sans KR',sans-serif}
#mgDp .radio b{display:block;color:#8ad0ff;font-size:11px}
@media (max-width:600px){#mgDp canvas.mini{width:120px;height:57px;top:80px}#mgDp .radio{top:142px;max-width:70vw}}
@media (pointer:coarse){#mgDp .prompt{bottom:168px!important;font-size:19px!important}#mgDp .gauge{bottom:220px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDpCss')){const s=document.createElement('style');s.id='mgDpCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgDp';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x4a3a4a);scene.fog=new THREE.Fog(0x4a3a4a,45,90);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xffe0c8,0x4a4258,.78));const sun=new THREE.DirectionalLight(0xffc890,.72);sun.position.set(-8,18,9);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);{const c=sun.shadow.camera;c.left=-20;c.right=20;c.top=16;c.bottom=-16;c.near=1;c.far=60}sun.shadow.bias=-.0006;scene.add(sun,sun.target);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const flat=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndIssue=()=>{[659,880,1175].forEach((f,i)=>tone(f,f,.4,'sine',.12,i*.08))};
  const sndRadio=()=>{noise(.18,2200,2,'bandpass',.1);tone(1200,1200,.08,'square',.04,.2);tone(900,900,.08,'square',.04,.3)};
  const sndGate=()=>{noise(.2,300,1,'lowpass',.25);[392,494,587,784].forEach((f,i)=>tone(f,f,.5,'triangle',.1,.1+i*.08))};
  const sndShield=()=>{tone(300,1200,.5,'sine',.12);tone(600,2400,.5,'triangle',.05)};
  const sndHit=()=>{tone(180,80,.25,'sawtooth',.1);noise(.12,600,1,'lowpass',.18)};
  const sndRock=()=>{noise(.5,200,.6,'lowpass',.35,60);tone(90,40,.4,'sine',.14)};
  const sndSiren=()=>{[0,.35,.7,1.05].forEach((d,i)=>tone(i%2?600:900,i%2?600:900,.34,'sawtooth',.045,d))};
  const sndWarn=()=>{tone(880,880,.07,'square',.03);tone(880,880,.07,'square',.03,.12)};
  const sndSaved=()=>{[784,988,1319].forEach((f,i)=>tone(f,f,.5,'sine',.12,i*.09))};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130))};

  /* ---- 네 구역: ① 공항 터미널 ② 무너진 시내 ③ 운하 ④ 활주로 ---- */
  const tileTex=(base,line,crack,rx,ry)=>{const t=canvasTex(512,512,(g,w,h)=>{g.fillStyle=line;g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const sh=rnd(-8,8);g.fillStyle=`rgb(${base[0]+sh|0},${base[1]+sh|0},${base[2]+sh|0})`;g.fillRect(x*128+3,y*128+3,122,122)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},255,.05)`;g.fillRect(rnd(0,w),rnd(0,h),3,3)}g.strokeStyle='rgba(30,28,36,.55)';g.lineWidth=3;for(let i=0;i<crack;i++){g.beginPath();let px=rnd(0,w),py=rnd(0,h);g.moveTo(px,py);for(let k=0;k<4;k++){px+=rnd(-30,30);py+=rnd(-30,30);g.lineTo(px,py)}g.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t};
  const ZW=(x0,x1,tex)=>{const m=flat(new THREE.PlaneGeometry(x1-x0,BZ0*2+4),M(0xffffff,{map:tex}),(x0+x1)/2,0,0);m.receiveShadow=true};
  ZW(-30,-14,tileTex([150,146,152],'#6a6670',5,2.2,4));ZW(-14,-1,tileTex([96,92,100],'#55525c',16,1.6,3.5));ZW(-1,12,tileTex([138,126,112],'#665a50',8,1.8,4));ZW(12,30,tileTex([112,116,126],'#5a5e68',4,2.2,3.5));
  flat(new THREE.PlaneGeometry(130,90),MB(0x2c2434),0,-.05,0);
  /* 시내 횡단보도 · 길 안내선 */
  for(const x of[-11.5,-3.5])for(let i=0;i<9;i++)flat(new THREE.PlaneGeometry(1.8,.55),MB(0xd8d4cc,{transparent:true,opacity:.55}),x,.03,-4+i);
  for(let i=0;i<18;i++)flat(new THREE.PlaneGeometry(1.4,.18),MA(0xffd447,.55),-27+i*3.0,.04,0);
  /* 게이트 너머 활주로 */
  flat(new THREE.PlaneGeometry(62,20),M(0x3c404c),60,-.02,-6);for(let x=31;x<90;x+=4){flat(new THREE.PlaneGeometry(2.2,.3),MB(0xe8e4d8),x,.02,-8);for(const z of[-14.5,1.5])BX(.3,.18,.3,M(0xffe27a,{emissive:0xc89020}),x,.09,z)}
  /* 운하: 물 + 다리 두 곳 */
  const waterT=canvasTex(128,512,(g,w,h)=>{g.fillStyle='#1c4a72';g.fillRect(0,0,w,h);for(let i=0;i<160;i++){g.strokeStyle=`rgba(150,210,255,${rnd(.08,.35)})`;g.lineWidth=rnd(1,3);const x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+9,y-5,x+20,y);g.stroke()}});waterT.wrapS=waterT.wrapT=THREE.RepeatWrapping;waterT.repeat.set(1,2);
  flat(new THREE.PlaneGeometry(2.4,BZ0*2+4),MB(0xffffff,{map:waterT}),CANAL,.05,0);
  for(const s of[-1.3,1.3]){let z0=-BZ0-2;for(const b of[...BRIDGE,BZ0+2+1.4]){const z1=b-1.4;if(z1>z0){BX(.28,.34,z1-z0,M(0x9a8a78),CANAL+s,.17,(z0+z1)/2);for(let z=z0+.6;z<z1;z+=1.5)BX(.16,.7,.16,M(0x6a5a4a),CANAL+s,.45,z)}z0=b+1.4}}
  BRIDGE.forEach(z=>{BX(3.4,.12,2.8,M(0x8a6a48),CANAL,.06,z);for(let i=-5;i<=5;i++)BX(.06,.14,2.8,M(0x5a4028),CANAL+i*.3,.065,z);for(const s of[-1.45,1.45]){BX(3.4,.1,.12,M(0xc8a878),CANAL,.85,z+s);for(const x of[-1.6,0,1.6])BX(.14,.9,.14,M(0xc8a878),CANAL+x,.45,z+s)}});
  /* 전세기 게이트 구역 */
  flat(new THREE.PlaneGeometry(7,BZ0*2+4),MA(0x9ad8ff,.22),GX+3.5,.05,0);
  const gateGlow=flat(new THREE.PlaneGeometry(.4,BZ0*2+4),MA(0x7affc0,.8),GX,.06,0);
  const flagT=canvasTex(128,86,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#e03a3a';g.beginPath();g.arc(64,43,20,Math.PI,0);g.fill();g.fillStyle='#2a5ac0';g.beginPath();g.arc(64,43,20,0,Math.PI);g.fill();g.fillStyle='#111';[[16,12],[112,12],[16,74],[112,74]].forEach(([x,y])=>g.fillRect(x-9,y-5,18,10))});
  const flags=[];[.5,3.8,7.1,10.4].forEach(z=>{CY(.08,.08,4.6,M(0xcccccc),GX+.4,2.3,z,scene,6);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.2),new THREE.MeshBasicMaterial({map:flagT,side:THREE.DoubleSide}));f.position.set(GX+1.35,3.9,z);scene.add(f);flags.push(f)});
  /* 전세기 + 탑승 계단 */
  const PLANE={x:25.6,z:-8};const plane=new THREE.Group();plane.position.set(PLANE.x,0,PLANE.z);scene.add(plane);
  {const w=M(0xf4f4f8),b=M(0x2a5ac0);const body=CY(1.15,1.15,8.4,w,0,1.9,0,plane,20);body.rotation.z=Math.PI/2;body.castShadow=true;const nose=SPH(1.15,w,4.2,1.9,0,plane);nose.scale.set(1.7,1.15,1.15);const tail=CY(.35,1.15,2.4,w,-5.4,2.05,0,plane,16);tail.rotation.z=Math.PI/2;
    BX(2.0,.16,9.4,M(0xdde2ee),.2,1.5,0,plane);BX(.9,.12,3.6,M(0xdde2ee),-5.7,2.3,0,plane);const fin=BX(1.4,2.2,.16,b,-5.8,3.3,0,plane);fin.rotation.z=.35;
    BX(8.2,.14,.06,b,0,1.75,1.15,plane);for(let i=0;i<11;i++)BX(.34,.42,.05,M(0x4a7ab0,{emissive:0x1a3050}),-3.2+i*.66,2.25,1.14,plane);BX(.7,1.2,.06,M(0x1a2a44),3.3,1.75,1.14,plane);
    for(const z of[-2.6,2.6]){const e=CY(.45,.45,1.4,M(0x8a90a0),.6,1.0,z,plane,14);e.rotation.z=Math.PI/2}
    for(const[x,z] of[[2.8,0],[-.4,-1.1],[-.4,1.1]]){CY(.07,.07,.8,M(0x555560),x,.55,z,plane,6);const wh=CY(.3,.3,.25,M(0x15151a),x,.3,z,plane,12);wh.rotation.x=Math.PI/2}}
  const stairs=new THREE.Group();stairs.position.set(PLANE.x+3.3,0,PLANE.z+1.3);scene.add(stairs);for(let i=0;i<7;i++){BX(1.1,.18,.4,M(0xe8b030),0,1.15-i*.17,i*.36,stairs)}BX(.08,.1,2.6,M(0xc8ccd4),-.6,1.45,1.05,stairs).rotation.x=.44;BX(.08,.1,2.6,M(0xc8ccd4),.6,1.45,1.05,stairs).rotation.x=.44;
  /* 뒤쪽 도시: 높이가 다른 건물, 깨진 창, 기운 건물 */
  const winT_=[0,1,2].map(k=>canvasTex(64,128,(g,w,h)=>{g.fillStyle=['#5a5468','#6a5a58','#4a5466'][k];g.fillRect(0,0,w,h);for(let y=8;y<h-8;y+=14)for(let x=6;x<w-8;x+=14){const r=Math.random();g.fillStyle=r<.3?'#ffd890':r<.42?'#1a1420':'#8a90a8';g.fillRect(x,y,9,9);if(r>.93){g.strokeStyle='#111';g.beginPath();g.moveTo(x,y);g.lineTo(x+9,y+9);g.stroke()}}}));
  for(let x=-31,i=0;x<32;i++){const w=rnd(3,5),h=x>19?rnd(1.6,2.6):rnd(3.5,8.5),b=BX(w,h,3,M(0xffffff,{map:winT_[i%3]}),x+w/2,h/2,-BZ0-3.4-rnd(0,1.2));b.castShadow=false;if(i%5===2&&x<19){b.rotation.z=rnd(-.13,.13);BX(w*.7,.5,3.1,M(0x3a3440),x+w/2+rnd(-.4,.4),h,b.position.z).rotation.z=rnd(-.4,.4)}else BX(w*.5,.4,2,M(0x3a3440),x+w/2,h+.2,b.position.z);x+=w+.5}
  BX(BX0*2+6,.6,.35,M(0x8a6a50),0,.3,-BZ0-.9);BX(BX0*2+6,.5,.35,M(0x8a6a50),0,.25,BZ0+.9);
  for(let x=-27;x<30;x+=3.2){BX(.9,rnd(.3,.8),.9,M([0x5a5a64,0x6a5a50,0x4a4a54][x*7&1?0:2]),x+rnd(-.6,.6),.25,BZ0+rnd(1.8,3.6)).rotation.y=rnd(0,3)}
  /* 구역 표지판 */
  [['① 공항 터미널',-21],['② 시내 대피로',-7.5],['③ 운하 다리',5],['④ 전세기 활주로',17.5]].forEach(([txt,x])=>{const t=canvasTex(512,96,(g,w,h)=>{g.fillStyle='#14305a';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#fff';g.font='800 48px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(txt,w/2,65)});const m=new THREE.Mesh(new THREE.PlaneGeometry(5,.94),MB(0xffffff,{map:t}));m.position.set(x,2.5,-BZ0-.6);scene.add(m);for(const d of[-2.2,2.2])CY(.07,.07,2.2,M(0x888890),x+d,1.1,-BZ0-.65,scene,6)});
  /* 잔해 · 불타는 차 · 무너진 기둥 (장애물) */
  const softT=canvasTex(64,64,(g,w,h)=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
  const fires=[],smokes=[];
  const addFire=(x,z,sz,light)=>{const cs=[0,1,2].map(i=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.28*sz-i*.06,.9*sz-i*.15,7),MA([0xff4a14,0xff9a1a,0xffe08a][i],.85));c.position.set(x+rnd(-.1,.1),.9+i*.05,z+rnd(-.1,.1));scene.add(c);return c});
    for(let i=0;i<6;i++){const sm=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0x2a2630,transparent:true,depthWrite:false,opacity:.4}));scene.add(sm);smokes.push({s:sm,x,z,ph:i/6,sz})}
    let l=null;if(light){l=new THREE.PointLight(0xff7a2a,1.1,9,1.6);l.position.set(x,2,z);scene.add(l)}fires.push({cs,l,ph:rnd(0,6)})};
  const OBS=[];
  const rubble=(x,z,r)=>{OBS.push({x,z,r});for(let i=0;i<5;i++){const m=BX(rnd(.5,1.0),rnd(.35,.9),rnd(.5,1.0),M([0x6a6a74,0x8a7a6a,0x5a5a64][i%3]),x+rnd(-.45,.45),rnd(.2,.45),z+rnd(-.45,.45));m.rotation.set(rnd(-.3,.3),rnd(0,3),rnd(-.3,.3))}if(r>.9)BX(.09,1.6,.09,M(0x8a4a2a),x+rnd(-.3,.3),.8,z).rotation.z=rnd(-.6,.6)};
  const wreck=(x,z,ry,col,burn)=>{OBS.push({x,z,r:1.2});const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);BX(2.1,.55,1.05,M(col),0,.55,0,g);BX(1.1,.45,.98,M(col),-.1,1.02,0,g);BX(.9,.3,1.0,M(0x2a3444),-.1,1.02,0,g);for(const[a,b] of[[.7,.55],[-.7,.55],[.7,-.55],[-.7,-.55]]){const w=CY(.27,.27,.18,M(0x141418),a,.28,b,g,10);w.rotation.x=Math.PI/2}g.rotation.z=.08;if(burn)addFire(x+.4,z,1.2,burn>1)};
  const column=(x,z,ry)=>{const c=CY(.42,.48,3.0,M(0xb8b0a4),x,.45,z,scene,12);c.rotation.set(0,ry,Math.PI/2);c.castShadow=true;OBS.push({x:x-Math.cos(ry)*.8,z:z+Math.sin(ry)*.8,r:.6},{x:x+Math.cos(ry)*.8,z:z-Math.sin(ry)*.8,r:.6})};
  [[-23,-4.5,.9],[-24.5,7.5,1.0],[-18,3.8,1.1],[-19.5,-7,.9],[-10,5.2,1.0],[-6,-5.5,1.2],[-12,-10.5,.8],[-3,4.5,.9],[1.2,-1.4,.8],[8.5,2,1.1],[10,-4.5,.9],[1,10.5,.8],[16,-2,1.0],[19,7,1.0],[14.5,10,.9],[21,-3,.8]].forEach(a=>rubble(...a));
  wreck(-21,10.2,.4,0x3a6aa8,0);wreck(-8,1.8,-.5,0xc8a02a,2);wreck(-4.5,10.4,.2,0xa83a32,1);wreck(9,8.6,1.2,0x6a7a8a,2);wreck(17,3.5,-.3,0xd8d8d8,0);wreck(15,-9.5,.6,0x3a7a5a,1);
  column(-16.5,-3.2,.5);column(-9,-7,-.3);column(8,-1.5,1.3);
  addFire(-27,-11,1.6);addFire(-2,-11.3,1.8,true);addFire(11,11.6,1.4);addFire(14,-12,1.5);
  /* 가로수 · 가로등 */
  for(let x=-26;x<22;x+=6.4){const z=(Math.round(x/6.4)%2?-1:1)*(BZ0+.2);CY(.1,.14,1.2,M(0x6a4a30),x,.6,z,scene,6);SPH(.65,M(0x4a6a3a),x,1.7,z);CY(.07,.07,3,M(0x50505a),x+3.2,1.5,-z,scene,6);BX(.5,.14,.14,M(0xffe0a0,{emissive:0xc89040}),x+3.2,3,-z)}
  /* 바닥 얼룩 · 흩어진 서류 · 공항 전광판과 짐 · 구호 천막 */
  {const scorch=canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(20,12,10,.65)');gr.addColorStop(1,'rgba(20,12,10,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
    for(const [x,z,s] of[[-11,-8,4],[-5,2,3],[2,7,3.5],[9,-9,4.5],[14,4,3],[-2,-3,2.5],[19,-6,3.5],[-16,9,3]])flat(new THREE.PlaneGeometry(s,s*.8),new THREE.MeshBasicMaterial({map:scorch,transparent:true,depthWrite:false}),x,.025,z);
    for(let i=0;i<46;i++){const p=flat(new THREE.PlaneGeometry(.34,.46),MB([0xf0ece0,0xd8e4f0,0xf0e0b0][i%3]),-28+(i*7.37)%54,.035,-10+(i*3.91)%20);p.rotation.z=i*1.3}
    const bd=canvasTex(512,192,(g,w,h)=>{g.fillStyle='#0a1220';g.fillRect(0,0,w,h);g.font='bold 30px monospace';g.fillStyle='#ffd447';g.fillText('DEPARTURES 출발',16,34);[['KE 081 서울','특별기','#5aff9a'],['OZ 512 도쿄','결항','#ff6a6a'],['TG 654 방콕','결항','#ff6a6a'],['SQ 017 싱가포르','지연','#ffb040']].forEach(([a,b,c],i)=>{g.fillStyle='#e8eefc';g.fillText(a,16,76+i*34);g.fillStyle=c;g.fillText(b,390,76+i*34)})});
    {const z=-BZ0-2.1,m=new THREE.Mesh(new THREE.PlaneGeometry(7,2.6),new THREE.MeshBasicMaterial({map:bd}));m.position.set(-21,3,z);scene.add(m);BX(7.3,2.9,.2,M(0x2a2e3a),-21,3,z-.12);for(const dx of[-3,3])BX(.2,1.8,.2,M(0x50505a),-21+dx,.9,z-.1)}
    for(let i=0;i<14;i++){const x=-28+(i%7)*.95+(i>6?8.6:0),z=-BZ0-1.7-(i%2)*.4,c=[0xd8483a,0x3a78c8,0x4a8a5a,0xe8a030,0x7a5ab8][i%5];BX(.6,.8,.35,M(c),x,.4,z);BX(.24,.12,.08,M(0x22222a),x,.86,z)}
    for(const [x,c] of[[-9.5,0xe8e4d8],[-5,0x5a7a5a],[3,0xe8e4d8]]){const z=BZ0+4.6,r=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,2.8,3),M(c));r.rotation.z=Math.PI/2;r.position.set(x,.6,z);scene.add(r);BX(.22,.7,.05,M(0xd8302a),x,1.2,z+.9).rotation.x=-.5;BX(.7,.22,.05,M(0xd8302a),x,1.2,z+.9).rotation.x=-.5}
    for(let i=0;i<22;i++){const x=10+(i%11)*.75,z=BZ0+1.9+((i/11)|0)*.1;BX(.72,.26,.46,M(i%2?0xb89a6a:0xa88a5c),x,.13+((i/11)|0)*.26,BZ0+1.9)}}
  /* 구조 헬기 */
  const heli=new THREE.Group();scene.add(heli);{const o=M(0xf4f4f8),r=M(0xd8302a);SPH(.7,o,0,0,0,heli).scale.set(1.2,.75,.7);BX(1.8,.22,.22,o,-1.3,.05,0,heli);BX(.1,.7,.1,r,-2.2,.25,0,heli);BX(.9,.16,.72,r,.1,0,0,heli)}
  const rotor=BX(3.6,.04,.16,M(0x22222a),0,.66,0,heli),trot=BX(.05,.8,.08,M(0x22222a),-2.2,.25,.12,heli);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.2,2.2,7,24,1,true),MA(0xdff2ff,.07));scene.add(beam);const beamD=flat(new THREE.CircleGeometry(2.2,28),MA(0xdff2ff,.14),0,.09,0);
  /* 검문소 */
  const WALLS=[{x:-14,gz:0},{x:-1,gz:-6},{x:12,gz:5}].map(w=>Object.assign(w,{open:0,hold:0}));
  WALLS.forEach((w,i)=>{const lo=-BZ0-1,hi=BZ0+1,a0=w.gz-1.4,a1=w.gz+1.4,s1=a0-lo,s2=hi-a1;BX(.5,1.6,s1,M(0x7a7a86),w.x,.8,lo+s1/2);BX(.5,1.6,s2,M(0x7a7a86),w.x,.8,a1+s2/2);BX(.52,.2,s1,M(0xffd447),w.x,1.55,lo+s1/2);BX(.52,.2,s2,M(0xffd447),w.x,1.55,a1+s2/2);
    for(const d of[a0-.2,a1+.2]){CY(.09,.09,3.2,M(0x3a3a44),w.x,1.6,d,scene,6);BX(.3,.24,.3,M(0xffe8a0,{emissive:0xffb020}),w.x,3.25,d)}
    w.bar=new THREE.Group();w.bar.position.set(w.x,1.0,w.gz);scene.add(w.bar);for(let k=0;k<5;k++)BX(.36,.26,.5,M(k%2?0xffffff:0xe03a3a),0,0,-1.0+k*.5,w.bar);
    w.post=BX(.3,1.6,.3,M(0x333),w.x,.8,w.gz-1.4);BX(.3,1.6,.3,M(0x333),w.x,.8,w.gz+1.4);
    w.ring=flat(new THREE.RingGeometry(1.7,2.0,32),MA(0xffd447,0),w.x,.08,w.gz)});
  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){p.g.traverse(o=>{if(o.isMesh)o.castShadow=true});const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'외교관',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const shield=new THREE.Mesh(new THREE.SphereGeometry(SHR,24,16),new THREE.MeshBasicMaterial({color:0x6ac8ff,transparent:true,opacity:0,depthWrite:false}));shield.position.y=.2;scene.add(shield);
  const shRing=flat(new THREE.RingGeometry(SHR-.12,SHR,48),MA(0xaef0ff,0),0,.1,0);
  const icC=new Map();
  function iconTex(k){if(icC.has(k))return icC.get(k);const t=canvasTex(128,128,(g)=>{g.fillStyle='#fff';g.strokeStyle='#1a2a4a';g.lineWidth=5;g.beginPath();g.moveTo(50,92);g.lineTo(64,120);g.lineTo(78,92);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(64,56,46,0,6.283);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(53,90,22,6);
    if(k==='pass'){g.fillStyle='#ffd447';g.beginPath();g.arc(64,56,34,0,6.283);g.fill();g.fillStyle='#8a5a00';g.font='900 56px sans-serif';g.textAlign='center';g.fillText('!',64,76)}
    else if(k==='panic'){g.strokeStyle='#e03a4a';g.lineWidth=7;g.lineJoin='round';g.beginPath();g.moveTo(24,58);g.lineTo(46,58);g.lineTo(54,30);g.lineTo(68,86);g.lineTo(78,50);g.lineTo(84,58);g.lineTo(104,58);g.stroke()}
    else if(k==='radio'){g.fillStyle='#2a5ac0';g.fillRect(48,36,32,48);g.fillStyle='#8ad0ff';g.fillRect(53,42,22,14);g.fillStyle='#111';g.fillRect(70,22,5,16);g.fillStyle='#8ad0ff';for(let i=0;i<3;i++)g.fillRect(54+i*8,62,5,5)}
    else if(k==='book'){g.fillStyle='#1a3a8a';g.fillRect(44,32,40,50);g.fillStyle='#ffd447';g.beginPath();g.arc(64,52,11,0,6.283);g.fill();g.fillStyle='#e03a3a';g.beginPath();g.arc(64,52,6,Math.PI,0);g.fill();g.fillStyle='#2a5ac0';g.beginPath();g.arc(64,52,6,0,Math.PI);g.fill()}
    else if(k==='calm'){g.fillStyle='#5ab0ff';g.beginPath();g.moveTo(64,82);g.bezierCurveTo(26,56,44,24,64,44);g.bezierCurveTo(84,24,102,56,64,82);g.fill()}
    else if(k==='star'){g.fillStyle='#ffd447';g.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*Math.PI/5,r=i%2?10:24;g.lineTo(64+Math.cos(a)*r,56+Math.sin(a)*r)}g.closePath();g.fill()}
    else if(k==='hurt'){g.fillStyle='#e03a3a';g.fillRect(56,30,16,52);g.fillRect(38,48,52,16)}});icC.set(k,t);return t}
  const NAT=[{k:'pass',x:-20,z:6},{k:'panic',x:-26,z:-9},{k:'radio',x:-16.5,z:-9},{k:'pass',x:-9,z:-2.6},{k:'panic',x:-11,z:9},{k:'radio',x:-4,z:-9.5},{k:'panic',x:1.6,z:8.4},{k:'pass',x:9.4,z:-9},{k:'radio',x:19,z:-4.5}];
  const SK=[0xffdcc0,0xf2c9a8,0xe6b48c,0xffdcc0,0xf2c9a8,0xe6b48c,0xffdcc0,0xf2c9a8,0xe6b48c],TOPC=[0xe05a5a,0x5aa0e0,0xe0c05a,0x6ac08a,0xb07ad8,0xe0905a,0xe87aa0,0x5ac0c0,0xc0c0d0];
  const people=NAT.map((o,i)=>{const p=mk({male:i%2===1,costume:'외교관',noProp:true,swap:{[0x1a2244]:TOPC[i]},age:[28,45,33,52,24,38,61,30,42][i],skin:SK[i],hair:[0x2a1a10,0x4a3220,0x1a1410,0x8a8a8a,0x6a4a30,0x2a2030,0xb8b8b8,0x1a1410,0x4a3220][i],outfit:{top:TOPC[i],jacket:null,bottom:[0x3a4a6a,0x5a3a3a,0x3a5a3a,0x4a4a5a,0x6a5a3a,0x3a3a5a,0x4a3a5a,0x3a5a6a,0x2a2a3a][i],shoe:0x222222}});const g=new THREE.Group();if(p){p.g.scale.multiplyScalar(.9);g.add(p.g)}else{BX(.3,.5,.22,M(TOPC[i]),0,.4,0,g);BX(.26,.26,.26,M(0xffdcc0),0,.8,0,g)}scene.add(g);
    const bub=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex(o.k),transparent:true,depthTest:false}));bub.scale.set(1.5,1.5,1);bub.position.y=2.2;bub.renderOrder=10;g.add(bub);
    const rg=flat(new THREE.RingGeometry(.85,1.05,28),MA(0xffd447,.0),o.x,.09,o.z);
    return{i,k:o.k,ox:o.x,oz:o.z,x:o.x,z:o.z,px:o.x,g,p,bub,rg,sh:mkShadow(.45),st:'idle',calmT:0,inv:0,hd:0,wv:0,hurtT:0,vx:0,vz:0}});
  const guards=WALLS.map((w,i)=>[-2.0,2.0].map(dz=>{const z=w.gz+dz;const p=mk({male:true,age:30,skin:0xf2c9a8,hair:0x1a1410,outfit:{top:0x3a4a2a,jacket:null,bottom:0x2a3a1a,shoe:0x111}});const g=new THREE.Group();if(p)g.add(p.g);else BX(.4,.9,.3,M(0x3a4a2a),0,.6,0,g);g.position.set(w.x+.7,0,z);g.rotation.y=dz<0?.5:Math.PI-.5;scene.add(g);return{p,g}})).flat();
  const crowd=[0,1,2].map(i=>{const p=mk({male:i!==1,age:30+i*5,skin:SK[i],hair:0x2a1a10,outfit:{top:[0xaaaaaa,0x8a6a4a,0x6a8aaa][i],jacket:null,bottom:0x3a3a3a,shoe:0x222}});const g=new THREE.Group();if(p){p.g.scale.multiplyScalar(.95);g.add(p.g)}else BX(.4,.9,.3,M(0x888),0,.6,0,g);g.visible=false;scene.add(g);return{p,g,x:0,z:0}});
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(512,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz*2,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='교민 안전도<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='구출 진행<div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const kidsE=document.createElement('div');kidsE.className='kids';kidsE.innerHTML='<i></i>'.repeat(TOTAL);wrap.appendChild(kidsE);const kd6=[...kidsE.querySelectorAll('i')];
  const mini=document.createElement('canvas');mini.className='mini';mini.width=368;mini.height=176;wrap.appendChild(mini);const mg=mini.getContext('2d');
  const arrows=[0,1,2].map(()=>{const e=document.createElement('div');e.className='arrow';wrap.appendChild(e);return e});
  const radio=document.createElement('div');radio.className='radio';wrap.appendChild(radio);let radioT=0;
  const call=(who,t,s)=>{radio.innerHTML='<b></b>';radio.firstChild.textContent='📻 '+who;radio.appendChild(document.createTextNode(t));radio.classList.add('on');radioT=s||4.5;sndRadio()};
  const ZONES=['','시내로 들어섰네. 인파와 차량을 조심하게.','운하는 다리 두 곳으로만 건널 수 있네.','전세기가 보이는군. 마지막까지 방심하지 말게.'];let zoneMax=0;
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
  const P={x:-26,z:0,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,safety=100,pcd=0,hitstop=0,punch=0,beatT=0,beatN=0,winT=0,calm=0,saved=0,issued=0,gates=0,shields=0,injured=0,crisis=0,okT=0,shT=0,shCool=0,rockT=3,crowdT=8,waveT=11,waveId=0,vehT=16,barT=26,barWarn=0,vehId=0;
  const trail=[];let trailLast=null,lastHit=-9;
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
  const stage=()=>Math.min(3,Math.floor(saved/3));
  const protectedAt=(x,z)=>shT>0&&hyp(x-P.x,z-P.z)<SHR;
  const followers=()=>people.filter(n=>n.st==='follow');
  /* 재난 */
  const rocks=[],gas=[{x:-22,z:1,r:1.6,off:0},{x:-17.5,z:8,r:1.6,off:4},{x:-7,z:-2,r:1.6,off:1.5},{x:-6.5,z:8,r:1.5,off:5},{x:1,z:2,r:1.6,off:3},{x:9,z:-7,r:1.5,off:4.5},{x:15.5,z:.5,r:1.6,off:6},{x:19.5,z:10,r:1.5,off:2.2}];
  const gasM=gas.map(z=>({d:flat(new THREE.CircleGeometry(z.r,28),MA(0x9aff4a,.0),z.x,.06,z.z),r:flat(new THREE.RingGeometry(z.r-.12,z.r,32),MA(0xc8ff6a,.0),z.x,.08,z.z)}));
  const gasPh=(z)=>{const c=(clock+z.off)%7.5;return c<3?0:c<4.2?1:2};
  let cw=null;const cwStrip=flat(new THREE.PlaneGeometry(1,1),MA(0xffd447,0),0,.07,0);
  const wave={st:'idle',t:0,dir:1,id:0,bz:0};
  const ash=[0,1,2,3,4,5].map(i=>({x:[-19,-8,3,9,16,-2][i],z:[-3,3,-2,5,-6,8][i],vx:[.55,-.45,.5,-.4,.45,-.5][i],vz:[.3,-.3,.35,-.25,.3,-.35][i],r:2.8,m:flat(new THREE.CircleGeometry(2.8,24),MA(0x55555c,.5),0,.3,0),m2:flat(new THREE.CircleGeometry(3.6,24),MA(0x77777e,.22),0,.28,0)}));
  const inAsh=b=>ash.some(a=>hyp(b.x-a.x,b.z-a.z)<a.r);
  const veh={st:'idle',t:0,dir:1,z:0,x:0,id:0,g:new THREE.Group()};scene.add(veh.g);veh.g.visible=false;BX(4.2,1.3,1.9,M(0xffb020),0,.9,0,veh.g);BX(3.8,.5,2.0,M(0x9ad8ff),0,1.35,0,veh.g);BX(.2,.5,.5,M(0xffffaa,{emissive:0xffff80}),2.1,.6,.6,veh.g);BX(.2,.5,.5,M(0xffffaa,{emissive:0xffff80}),2.1,.6,-.6,veh.g);
  const vehStrip=flat(new THREE.PlaneGeometry(46,2.4),MA(0xffa020,0),0,.07,0);
  const waveM=flat(new THREE.PlaneGeometry(BX0*2+8,2.6),MA(0xff2a2a,0),0,.12,0);const waveEdge=flat(new THREE.PlaneGeometry(BX0*2+8,.5),MA(0xff2a2a,0),0,.1,0);
  function injure(who,txt,sx,sz){if(who!==P&&shT>0)return;if(who===P){if(inv>0||state!=='play')return;inv=1.5;P.stun=.45;if(sx!==undefined){const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.8;P.z+=Math.sin(a)*.8}P.vx=P.vz=0;spk(P.x,1,P.z,8,[0xff4a5a,0xffffff],2.5)}
    else{if(who.inv>0||who.st==='saved')return;who.inv=1.8;who.hurtT=1.2;spk(who.x,1,who.z,8,[0xff4a5a,0xffffff],2.5);floatT('부상!','#ff6a6a',who.x,2.8,who.z,2.2)}
    const nw=clock-lastHit>3;if(nw){mist++;lastHit=clock;say(txt+' (실수 +1)',2)}injured++;safety=clamp2(safety-(nw?9:2),0,100);calm=0;fadeDmg=.5;shake=.3;sndHit();
    if(safety<=0){mist++;crisis++;safety=60;shout('작전 위기!',1.6);say('안전도가 바닥났어요 (실수 +1)',2.4);flashA=.35}}
  function allBodies(){return [P,...people.filter(n=>n.st==='follow'||n.st==='calm')]}
  function hitArea(x,z,r,txt){allBodies().forEach(b=>{if(hyp(b.x-x,b.z-z)<r+.3&&!protectedAt(b.x,b.z))injure(b,txt,x,z)})}
  function spawnRock(ww){const bodies=[P,...followers()];const t=Math.random()<.65?bodies[Math.floor(Math.random()*bodies.length)]:{x:P.x+rnd(-12,12),z:rnd(-BZ0+1,BZ0-1)};let x=clamp2(t.x+rnd(-.9,.9),-BX0+.5,GX-.5),z=clamp2(t.z+rnd(-.9,.9),-BZ0+.5,BZ0-.5);
    const ring=flat(new THREE.CircleGeometry(1.05,24),MA(0xff3a3a,.35),x,.09,z);const rk=BX(.9,.9,.9,M(0x6a6a74),x,8,z);rocks.push({x,z,t:0,w:ww||1.5,ring,rk});if(!ww)sndWarn()}
  function spawnVeh(){veh.dir=Math.random()<.5?1:-1;veh.z=clamp2(P.z+rnd(-3.5,3.5),-BZ0+1,BZ0-1);veh.cx=clamp2(P.x,-12,12);veh.x=veh.cx-veh.dir*23;veh.st='warn';veh.t=0;veh.id=++vehId;sndSiren()}
  function spawnCrowd(){const dir=Math.random()<.5?1:-1,x=clamp2(P.x+rnd(-7,9),-BX0+3,GX-3);cw={x,dir,t:0,w:2.0,run:false,z:dir*-(BZ0+1.6)};crowd.forEach((c,i)=>{c.g.visible=false;c.x=x+(i-1)*1.2});sndWarn()}
  function kdown(){if(state!=='play')return;gestT=.45;P.kick=.25;if(pcd>0)return;pcd=.3;
    if((wave.st==='warn'||wave.st==='go')&&shT<=0&&shCool<=0){shT=4.2;shCool=2;shields++;sndShield();flashA=.2;punch=.25;shout('대열 전체 보호 쉴드!',1.2);floatT('보호 쉴드','#8ae0ff',P.x,2.8,P.z,2.6);return}
    let nb=null,nd=NRG;people.forEach(n=>{if(n.st==='idle'){const d=hyp(n.x-P.x,n.z-P.z);if(d<nd){nd=d;nb=n}}});
    if(nb){nb.st=nb.k==='panic'?'calm':'follow';nb.calmT=1.2;nb.bub.material.map=iconTex(nb.k==='panic'?'calm':'book');nb.bub.material.needsUpdate=true;issued++;sndIssue();if(nb.k==='radio')sndRadio();wave.pulse=0;
      const txt={pass:'긴급 임시 여권 발급!',panic:'안심 파동 — 진정시켰어요',radio:'무전 연결 — 합류!'}[nb.k];floatT(txt,'#8ad0ff',nb.x,2.9,nb.z,2.8);spk(nb.x,1,nb.z,12,[0x5ab0ff,0xaee0ff,0xffffff],3);flashA=.12;punch=.2;
      const n=followers().length+(nb.st==='calm'?1:0);say('여기는 현장 대응팀, 교민 '+(saved+n)+'명 확보 — 게이트로 이동합니다',2.6);return}
    let gw=null;WALLS.forEach(w=>{if(w.open<=0&&hyp(w.x-P.x,w.gz-P.z)<2.6)gw=w});
    if(gw){gw.open=14;gw.hold=0;gates++;sndGate();flashA=.15;floatT('외교 통로 개방!','#ffd447',gw.x,2.8,0,3);shout('외교관 신분증 제시!',1.2);spk(gw.x,1.2,0,14,[0xffd447,0xffffff],3);return}
    sndTick();say('교민 곁 · 닫힌 검문소 앞 · 재난 파동 경보 때 K',1.6)}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*35,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,rescued:TOTAL,issued,gates,shields,injured,crisis,time:Math.round(clock)}};flashA=.9;shout('구출 완료!',3.6);say('9명 모두 전세기 게이트 안으로!',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>구출 완료 — 대한민국 최우수 현장 영사<small>교민 9명이 전세기에 탑승합니다</small></div>';wrap.appendChild(sl);
    people.forEach((n,i)=>{n.tx=PLANE.x+3.3+rnd(-.2,.2);n.tz=PLANE.z+3.9+i*.55;n.board=.3+i*.28});
    setTimeout(()=>{sl.remove();overlay(`<h2>구출 완료!</h2><p>${f<=0?'단 한 명의 부상도 없이 9명 모두 전세기에 올랐다. 외교부는 현장 영사에게 최우수 표창을 수여했다!':'9명 모두 전세기에 올랐다. 현장 영사의 침착한 호송 덕분에 교민들은 무사히 고국으로 돌아간다.'}</p><div class="rep"><b>영사 작전 일지</b><br>긴급 여권·무전 조치 ${issued}번 · 외교 통로 개방 ${gates}번 · 보호 쉴드 ${shields}번<br>부상 발생 ${injured}번 · 작전 위기 ${crisis}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},9000)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;lastHit=-9;end=null;safety=100;pcd=0;hitstop=0;punch=0;inv=0;saved=issued=gates=shields=injured=crisis=0;okT=0;calm=0;winT=0;shT=0;shCool=0;rockT=4;crowdT=9;waveT=12;vehT=16;barT=26;barWarn=0;veh.st='idle';
    rocks.splice(0).forEach(r=>{scene.remove(r.ring);scene.remove(r.rk)});cw=null;crowd.forEach(c=>c.g.visible=false);wave.st='idle';wave.t=0;trail.length=0;trailLast=null;
    WALLS.forEach(w=>{w.open=0;w.hold=0});fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    people.forEach((n,i)=>{n.st='idle';n.x=n.px=n.ox;n.z=n.oz;n.inv=0;n.hurtT=0;n.calmT=0;n.bub.material.map=iconTex(n.k);n.bub.material.needsUpdate=true;n.bub.visible=true;n.in=false;n.y=0;n.board=0;n.g.visible=true});
    P.x=-26;P.z=0;zoneMax=0;radioT=0;radio.classList.remove('on');camSnap=true;plane.position.set(PLANE.x,0,PLANE.z);plane.rotation.z=0;stairs.position.x=PLANE.x+3.3;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('교민에게 가까이 가서 K — 여권을 발급해요',3.6);call('대사','교민 아홉 명이 네 구역에 흩어져 있네. 미니맵을 보게.',6)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[98,98,110,98,87,87,104,98];
  const gateClosed=w=>w.open<=0;
  function wallPush(o,r,px){WALLS.forEach(w=>{const blocked=gateClosed(w)||Math.abs(o.z-w.gz)>1.35;if(blocked&&Math.abs(o.x-w.x)<.3+r){const side=px<w.x?-1:1;o.x=w.x+side*(.3+r)}});
    if(Math.abs(o.x-CANAL)<1.2+r&&!BRIDGE.some(z=>Math.abs(o.z-z)<=1.35-r*.5)){if(Math.abs(px-CANAL)<1.2+r){const z=BRIDGE.reduce((a,b)=>Math.abs(o.z-a)<Math.abs(o.z-b)?a:b);o.z=clamp2(o.z,z-1.35+r*.5,z+1.35-r*.5)}else o.x=CANAL+(px<CANAL?-1:1)*(1.2+r)}}
  function trackTrail(){if(!trailLast||hyp(P.x-trailLast.x,P.z-trailLast.z)>.2){trailLast={x:P.x,z:P.z};trail.push(trailLast);if(trail.length>500)trail.shift()}}
  function trailPoint(d){let acc=0,px=P.x,pz=P.z;for(let i=trail.length-1;i>=0;i--){const q=trail[i],s=hyp(q.x-px,q.z-pz);if(acc+s>=d){const f=(d-acc)/(s||1);return[px+(q.x-px)*f,pz+(q.z-pz)*f]}acc+=s;px=q.x;pz=q.z}return[px,pz]}
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);shT=Math.max(0,shT-dt);shCool=Math.max(0,shCool-dt);
    if(radioT>0){radioT-=dt;if(radioT<=0)radio.classList.remove('on')}if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('영사 작전 개시!',1.2);sndSiren()}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.45,'triangle',.06)}}
    WALLS.forEach(w=>{if(w.open>0){const inGap=people.some(n=>n.st!=='saved'&&Math.abs(n.x-w.x)<1.1&&Math.abs(n.z-w.gz)<1.6)||(Math.abs(P.x-w.x)<1.1&&Math.abs(P.z-w.gz)<1.6);if(!inGap)w.open-=dt;else w.open=Math.max(w.open,1)}});
    if(state==='play'){clock+=dt;calm+=dt;const stg=stage();{const z=P.x<-14?0:P.x<-1?1:P.x<12?2:3;if(z>zoneMax){zoneMax=z;call('대사',ZONES[z])}}if(calm>3)safety=Math.min(100,safety+1.2*dt);
      /* 낙하물 */
      rockT-=dt;if(rockT<=0){rockT=[3.0,2.6,2.2,1.9][stg]*rnd(.8,1.15);spawnRock()}
      for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];r.t+=dt;r.rk.position.y=Math.max(.4,8*(1-r.t/r.w)+.4);r.ring.material.opacity=.25+.3*Math.abs(Math.sin(r.t*8));
        if(r.t>=r.w){hitArea(r.x,r.z,1.05,'낙하물에 맞았어요');sndRock();shake=Math.max(shake,.15);spk(r.x,.4,r.z,14,[0x8a8a94,0xc0c0c8,0x6a6a74],3);scene.remove(r.ring);scene.remove(r.rk);rocks.splice(i,1)}}
      /* 가스 */
      gas.forEach((z,i)=>{if(gasPh(z)===2){[P].forEach(b=>{if(hyp(b.x-z.x,b.z-z.z)<z.r&&!protectedAt(b.x,b.z))injure(b,'가스 누출 구역이에요',z.x,z.z)})}});
      /* 인파 */
      if(!cw){crowdT-=dt;if(crowdT<=0){crowdT=[10,8.5,7.5,6.5][stg];spawnCrowd()}}
      else{cw.t+=dt;if(cw.t>=cw.w){if(!cw.run){cw.run=true;crowd.forEach(c=>c.g.visible=true)}cw.z+=cw.dir*6.4*dt;crowd.forEach((c,i)=>{c.x=cw.x+(i-1)*1.2;c.z=cw.z;allBodies().forEach(b=>{if(hyp(b.x-c.x,b.z-c.z)<.75&&!protectedAt(b.x,b.z))injure(b,'달려오는 인파에 부딪혔어요',c.x,c.z)})});if(Math.abs(cw.z)>BZ0+2){cw=null;crowd.forEach(c=>c.g.visible=false)}}}
      /* 재난 파동 */
      if(wave.st==='idle'){waveT-=dt;if(waveT<=0){wave.st='warn';wave.t=0;wave.dir=Math.random()<.5?1:-1;wave.id=++waveId;wave.bz=-wave.dir*(BZ0+2);sndSiren();shout('재난 파동 접근!',1.6)}}
      else if(wave.st==='warn'){wave.t+=dt;if(wave.t>=2.4){wave.st='go';wave.t=0}}
      else if(wave.st==='go'){wave.t+=dt;wave.bz+=wave.dir*6.2*dt;allBodies().forEach(b=>{if(Math.abs(b.z-wave.bz)<1.3+.3&&!protectedAt(b.x,b.z)&&b.wv!==wave.id){b.wv=wave.id;injure(b,'재난 파동에 휩쓸렸어요',b.x,wave.bz)}});if(Math.abs(wave.bz)>BZ0+2.6){wave.st='idle';waveT=[16,14,12,10][stg]}}
      /* 화산재 구름 */
      ash.forEach(a=>{a.x+=a.vx*dt;a.z+=a.vz*dt;if(Math.abs(a.x)>BX0-2)a.vx*=-1;if(Math.abs(a.z)>BZ0-1.5)a.vz*=-1});
      /* 돌진 차량 */
      if(veh.st==='idle'){vehT-=dt;if(vehT<=0){vehT=[15,12,10,9][stg]*rnd(.85,1.15);spawnVeh()}}
      else if(veh.st==='warn'){veh.t+=dt;if(veh.t>=2.4){veh.st='go';veh.t=0}}
      else{veh.x+=veh.dir*11*dt;allBodies().forEach(b=>{if(Math.abs(b.z-veh.z)<1.25&&Math.abs(b.x-veh.x)<2.3&&!protectedAt(b.x,b.z))injure(b,'달려오는 차량에 부딪혔어요',veh.x,veh.z)});if((veh.x-veh.cx)*veh.dir>23)veh.st='idle'}
      /* 여진 */
      barWarn=Math.max(0,barWarn-dt);if(stg>=1){barT-=dt;if(barT<=0){barT=rnd(22,30);barWarn=2.4;sndSiren();shout('여진 경보!',1.4);for(let k=0;k<5;k++)spawnRock(2.4)}}
      /* 교민 */
      trackTrail();const fo=followers();
      people.forEach(n=>{n.inv=Math.max(0,n.inv-dt);n.hurtT=Math.max(0,n.hurtT-dt);n.px=n.x;
        if(n.st==='calm'){n.calmT-=dt;if(n.calmT<=0){n.st='follow';n.bub.material.map=iconTex('book');n.bub.material.needsUpdate=true}}
        else if(n.st==='follow'){const j=fo.indexOf(n);const [tx,tz]=trailPoint((j+1)*.92);const dx=tx-n.x,dz=tz-n.z,d=hyp(dx,dz);const v=Math.min(5.8,d*6)*(inAsh(n)?.55:1);if(d>.05){n.vx=dx/d*v;n.vz=dz/d*v}else n.vx=n.vz=0;n.x+=n.vx*dt;n.z+=n.vz*dt;wallPush(n,.35,n.px);
          OBS.forEach(o=>{const d2=hyp(n.x-o.x,n.z-o.z);if(d2<o.r+.35){const a=Math.atan2(n.z-o.z,n.x-o.x);n.x=o.x+Math.cos(a)*(o.r+.35);n.z=o.z+Math.sin(a)*(o.r+.35)}});n.x=clamp2(n.x,-BX0,BX0+1);n.z=clamp2(n.z,-BZ0,BZ0);
          if(n.x>GX+.5){n.st='saved';saved++;sndSaved();n.bub.material.map=iconTex('star');n.bub.material.needsUpdate=true;n.tx=GX+1+rnd(0,3.4);n.tz=rnd(-3.5,7);floatT('안전 게이트 도착!','#7aff9a',n.x,2.8,n.z,2.8);spk(n.x,1,n.z,14,[0x7aff9a,0xffffff,0xaee0ff],3);say('교민 '+saved+'명 구출 — 현장 대응팀, 게이트 확보',2.4);if(saved>=TOTAL)setTimeout(win,900);else if(saved===3)call('대사','세 명 확보! 잘하고 있네.');else if(saved===6)call('대사','여섯 명! 전세기 엔진에 시동을 걸었네.')}}
        else if(n.st==='saved'){n.vx=n.vz=0;n.x+=(n.tx-n.x)*Math.min(1,dt*2);n.z+=(n.tz-n.z)*Math.min(1,dt*2)}
        else if(n.st==='idle'){const d=hyp(P.x-n.x,P.z-n.z);if(d<TR+.4){const a=Math.atan2(P.z-n.z,P.x-n.x);P.x=n.x+Math.cos(a)*(TR+.4);P.z=n.z+Math.sin(a)*(TR+.4)}}});
      if(safety<=0){mist++;crisis++;safety=60}}
    else if(state==='win'){winT+=dt;people.forEach(n=>{n.board-=dt;const bx=PLANE.x+3.3,bz=PLANE.z+3.7;if(n.board>0){n.x+=(n.tx-n.x)*Math.min(1,dt*2);n.z+=(n.tz-n.z)*Math.min(1,dt*2);n.vx=n.vz=0;return}
        const gz=n.z>bz+.1?bz:PLANE.z+1.3,dx=bx-n.x,dz=gz-n.z,d=hyp(dx,dz);if(d>.08){n.vx=dx/d*3.2;n.vz=dz/d*3.2;n.x+=n.vx*dt;n.z+=n.vz*dt}else{n.vx=n.vz=0;if(gz<bz)n.in=true}n.y=clamp2((bz-n.z)/(bz-PLANE.z-1.3),0,1)*1.15});
      if(winT>5.2){const k=winT-5.2;plane.position.x=PLANE.x+k*k*2.1;plane.position.y=Math.max(0,k-1.3)**2*1.5;plane.rotation.z=clamp2((k-1)*.14,0,.24);stairs.position.x=PLANE.x+3.3-Math.min(3,k*3);if(k<.1)noise(3.5,140,.6,'lowpass',.4,900)}
      if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(GX,10),4,rnd(-4,4),6,[0xe03a3a,0x2a5ac0,0xffffff,0xffd447],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.2*(inAsh(P)?.55:1);
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    const px=P.x;P.x+=P.vx*dt;P.z+=P.vz*dt;wallPush(P,TR,px);
    OBS.forEach(o=>{const d=hyp(P.x-o.x,P.z-o.z);if(d<o.r+TR){const a=Math.atan2(P.z-o.z,P.x-o.x);P.x=o.x+Math.cos(a)*(o.r+TR);P.z=o.z+Math.sin(a)*(o.r+TR)}});
    P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win')pose(meP,'dance',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(shT>0||okT>0)pose(meP,'cheers',t*6);else if(gestT>0)pose(meP,'wave',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    shield.position.set(P.x,.2,P.z);shield.material.opacity=shT>0?.16+.06*Math.sin(t*10):0;shRing.position.set(P.x,.1,P.z);shRing.material.opacity=shT>0?.7:0;
    let nearN=null;if(state==='play'){let nd=NRG;people.forEach(n=>{if(n.st==='idle'){const d=hyp(n.x-P.x,n.z-P.z);if(d<nd){nd=d;nearN=n}}})}
    people.forEach((n,i)=>{n.g.position.set(n.x,n.y||0,n.z);n.g.visible=!n.in;n.sh.visible=!n.in&&!n.y;n.sh.position.set(n.x,.06,n.z);const sp=hyp(n.vx||0,n.vz||0);if(sp>.2)n.hd+=wrapA(Math.atan2(n.vx,n.vz)-n.hd)*.25;n.g.rotation.y=(n.st==='saved'||state==='win')&&sp<.2?0:n.hd;
      if(n.p){if(n.hurtT>0)pose(n.p,'flinch',t*4+i);else if(n.st==='idle')pose(n.p,n.k==='panic'?'flinch':n.k==='radio'?'wave':'idle',t*(n.k==='panic'?3:5)+i);else if(n.st==='saved')pose(n.p,sp>.3?'run':'wave',t*5+i);else if(n.st==='calm')pose(n.p,'idle',t);else pose(n.p,sp>.3?'run':'idle',t*(2.6+sp)+i)}
      n.bub.position.y=2.1+.07*Math.sin(t*4+i);n.bub.visible=state!=='win';n.bub.scale.setScalar(n.st==='idle'?1.5:.8);n.bub.scale.z=1;n.rg.material.opacity=n.st==='idle'?(n===nearN?.85:.3+.2*Math.sin(t*4+i)):0;n.rg.position.set(n.x,.09,n.z);n.rg.material.color.setHex(n.k==='pass'?0xffd447:n.k==='panic'?0xff6a7a:0x6ac8ff)});
    /* 검문소 */
    WALLS.forEach((w,i)=>{const closed=w.open<=0;const blink=!closed&&w.open<2&&Math.sin(t*14)>0;w.bar.position.y+=((closed?1.0:2.6)-w.bar.position.y)*.2;w.bar.rotation.z+=((closed?0:-1.3)-w.bar.rotation.z)*.2;const near=state==='play'&&closed&&hyp(w.x-P.x,w.gz-P.z)<2.6;w.ring.material.opacity=near?.8:closed?.2+.15*Math.sin(t*3):0;w.ring.position.z=w.gz;gateGlow.material.opacity=.5+.3*Math.sin(t*3)});
    guards.forEach((g,i)=>{if(g.p)pose(g.p,WALLS[Math.floor(i/2)].open>0?'wave':'idle',t*4)});
    /* 낙하물 · 가스 · 인파 · 파동 */
    gas.forEach((z,i)=>{const ph=gasPh(z);gasM[i].d.material.opacity=ph===2?.5:ph===1?.18+.18*Math.sin(t*16):0;gasM[i].r.material.opacity=ph===2?.9:ph===1?.7:.25});
    if(cw){const w=cw.w;cwStrip.material.opacity=!cw.run?.3+.3*Math.sin(t*14):0;cwStrip.scale.set(3.8,BZ0*2+4,1);cwStrip.rotation.x=-Math.PI/2;cwStrip.position.set(cw.x,.07,0)}else cwStrip.material.opacity=0;
    ash.forEach(a=>{a.m.position.set(a.x,.3,a.z);a.m2.position.set(a.x,.28,a.z);a.m.material.opacity=.4+.1*Math.sin(t*1.5+a.x);a.m2.scale.setScalar(1+.06*Math.sin(t*2+a.z))});
    veh.g.visible=veh.st==='go';veh.g.position.set(veh.x,0,veh.z);veh.g.rotation.y=veh.dir>0?0:Math.PI;vehStrip.position.set(veh.cx||0,.07,veh.z);vehStrip.material.opacity=veh.st==='warn'?.25+.35*Math.abs(Math.sin(t*12)):0;
    crowd.forEach((c,i)=>{c.g.position.set(c.x,0,c.z);c.g.rotation.y=cw&&cw.dir<0?Math.PI:0;if(c.p)pose(c.p,'run',t*10+i)});
    {const warn=wave.st==='warn',go=wave.st==='go';waveM.material.opacity=go?.5:0;waveM.position.z=wave.bz;waveEdge.material.opacity=warn?.2+.5*Math.abs(Math.sin(t*9)):0;waveEdge.position.z=-wave.dir*(BZ0+.6);const al=[];if(warn)al.push(shT>0?'쉴드 유지!':'재난 파동 접근 — K : 보호 쉴드!');if(barWarn>0)al.push('여진 경보! 낙하물 다발 — 붉은 링 피하기');if(veh.st==='warn')al.push('차량 돌진 경보 — 주황 띠 피하기');if(cw&&!cw.run)al.push('인파가 달려와요 — 노란 띠 피하기');if(gas.some(z=>gasPh(z)===1))al.push('가스 누출 경고 — 깜빡이는 초록 링 피하기');if(!al.length&&rocks.some(r=>r.t<r.w))al.push('낙하물 경보 — 붉은 링 피하기');
      alertE.style.whiteSpace='pre-line';alertE.style.fontSize='22px';alertE.textContent=al.slice(0,3).join('\n');alertE.classList.toggle('on',al.length>0&&state==='play')}
    /* HUD */
    const fo=followers();hpE.textContent='구출 '+saved+' / '+TOTAL;rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>재난 현장 영사 작전</span><small>${state!=='play'?'':saved>=TOTAL?'':fo.length||people.some(n=>n.st==='calm')?'→ 오른쪽 전세기 게이트로 호송':'교민에게 가서 K'}</small>`;
    glU.style.width=safety+'%';grU.style.width=(state==='win'?100:saved/TOTAL*100)+'%';gl.classList.toggle('hot',safety<35);
    people.forEach((n,i)=>{kd6[i].className=n.st==='saved'?'ok':n.st==='follow'||n.st==='calm'?'fol':''});
    let pr='';if(state==='play'){if((wave.st==='warn'||wave.st==='go')&&shT<=0&&shCool<=0)pr='K : 영사 보호 쉴드!';else if(nearN)pr='K : '+{pass:'긴급 임시 여권 발급',panic:'안심시키고 합류',radio:'무전 연결 · 합류'}[nearN.k];else{const gw=WALLS.find(w=>w.open<=0&&hyp(w.x-P.x,w.gz-P.z)<2.6);if(gw)pr='K : 외교관 신분증 제시'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(40,10,10,.4) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    /* 분위기: 불꽃 · 연기 · 헬기 · 깃발 · 물결 */
    fires.forEach(f=>{f.cs.forEach((c,i)=>{const k=1+.22*Math.sin(t*(11+i*3)+f.ph);c.scale.set(1,k,1)});if(f.l)f.l.intensity=1+.3*Math.sin(t*13+f.ph)});
    smokes.forEach(q=>{const u=(t*.16+q.ph)%1;q.s.position.set(q.x+u*1.6,1.2+u*4.5*q.sz*.7,q.z-u*.5);q.s.scale.setScalar((.7+u*2.4)*q.sz*.8);q.s.material.opacity=.45*(1-u)});
    waterT.offset.y=t*.06;flags.forEach((f,i)=>{f.rotation.y=Math.sin(t*3+i)*.22});
    {const hx=clamp2(P.x+Math.sin(t*.23)*13,-24,20),hz=Math.cos(t*.31)*7-2;heli.position.set(hx,7.2+Math.sin(t)*.3,hz);heli.rotation.y=Math.sin(t*.2)*.6;rotor.rotation.y=t*24;trot.rotation.z=t*30;beam.position.set(hx,3.6,hz);beamD.position.set(hx,.09,hz)}
    /* 카메라: 평소엔 나를 따라가고, 마지막엔 전세기를 따라간다 */
    let cx=clamp2(P.x,-BX0+11,BX0-9),cz=clamp2(P.z*.75,-BZ0+6,BZ0-5),cy=14.2-punch*1.2,cd=10.8-punch*.8,ly=0;
    if(state==='win'){const k=Math.max(0,winT-5.2);cx=plane.position.x-1.5-Math.min(k*k*.7,6);cz=PLANE.z+2;cy=8.5+Math.min(6,plane.position.y*.5);cd=12.5;ly=plane.position.y*.75}
    const e=camSnap?1:.09;camSnap=false;camC.x+=(cx-camC.x)*e;camC.y+=(cy-camC.y)*e;camC.z+=(cz-camC.z)*e;camC.d+=(cd-camC.d)*e;camC.l+=(ly-camC.l)*e;
    cam.position.set(sx+camC.x,camC.y+sy,camC.z+camC.d);cam.lookAt(camC.x,camC.l,camC.z+.2);
    sun.position.set(camC.x-8,18,camC.z+9);sun.target.position.set(camC.x,0,camC.z);
    mini.style.display=state==='win'?'none':'';drawMini(t);drawArrows();
    renderer.render(scene,cam)}
  const camC={x:-17,y:14.2,z:0,d:10.8,l:0};let camSnap=true;
  const KC={pass:'#ffd447',panic:'#ff6a7a',radio:'#6ac8ff'},_pv=new THREE.Vector3();
  function drawMini(t){const W=mini.width,H=mini.height,X=x=>(x+BX0+1)/(BX0*2+3)*W,Z=z=>(z+BZ0+1)/(BZ0*2+2)*H;mg.clearRect(0,0,W,H);
    [['#3a3648',-30,-14],['#2c2a36',-14,-1],['#443c34',-1,12],['#343a48',12,30]].forEach(([c,a,b])=>{mg.fillStyle=c;mg.fillRect(X(a),0,X(b)-X(a),H)});
    mg.fillStyle='#2a6a9a';mg.fillRect(X(CANAL-1.2),0,X(CANAL+1.2)-X(CANAL-1.2),H);mg.fillStyle='#a8845a';BRIDGE.forEach(z=>mg.fillRect(X(CANAL-1.6),Z(z-1.4),X(CANAL+1.6)-X(CANAL-1.6),Z(z+1.4)-Z(z-1.4)));
    mg.fillStyle='rgba(122,255,192,.4)';mg.fillRect(X(GX),0,W-X(GX),H);mg.font='bold 34px sans-serif';mg.textAlign='center';mg.fillStyle='#fff';mg.fillText('✈',X(PLANE.x),Z(PLANE.z)+12);
    WALLS.forEach(w=>{mg.fillStyle=w.open>0?'#5aff8a':'#ffd447';mg.fillRect(X(w.x)-3,0,6,Z(w.gz-1.4));mg.fillRect(X(w.x)-3,Z(w.gz+1.4),6,H-Z(w.gz+1.4));if(w.open<=0){mg.fillStyle='#ff4a4a';mg.fillRect(X(w.x)-3,Z(w.gz-1.4),6,Z(w.gz+1.4)-Z(w.gz-1.4))}});
    people.forEach(n=>{if(n.in)return;mg.beginPath();mg.arc(X(n.x),Z(n.z),n.st==='idle'?8+2*Math.sin(t*5):5,0,7);mg.fillStyle=n.st==='idle'?KC[n.k]:n.st==='saved'?'#7aff9a':'#5ab0ff';mg.fill();if(n.st==='idle'){mg.lineWidth=2;mg.strokeStyle='#fff';mg.stroke()}});
    mg.save();mg.translate(X(P.x),Z(P.z));mg.rotate(-P.hd);mg.fillStyle='#fff';mg.strokeStyle='#000';mg.lineWidth=2;mg.beginPath();mg.moveTo(0,13);mg.lineTo(9,-9);mg.lineTo(-9,-9);mg.closePath();mg.fill();mg.stroke();mg.restore()}
  /* 화면 밖의 교민은 가장자리 화살표로 (가까운 3명) */
  function drawArrows(){const W=wrap.clientWidth,H=wrap.clientHeight;cam.updateMatrixWorld();const list=state==='play'?people.filter(n=>n.st==='idle').map(n=>{_pv.set(n.x,1,n.z).project(cam);return{n,x:(_pv.x+1)/2*W,y:(1-_pv.y)/2*H,d:hyp(n.x-P.x,n.z-P.z)}}).filter(o=>o.x<0||o.x>W||o.y<60||o.y>H).sort((a,b)=>a.d-b.d).slice(0,3):[];
    arrows.forEach((e,i)=>{const o=list[i];if(!o){e.style.display='none';return}const cx=W/2,cy=H/2,dx=o.x-cx,dy=o.y-cy,k=Math.min((W/2-40)/(Math.abs(dx)||1),(H/2-(dy<0?150:95))/(Math.abs(dy)||1));e.style.display='flex';e.style.left=(cx+dx*k)+'px';e.style.top=(cy+dy*k)+'px';e.style.background=KC[o.n.k];e.style.setProperty('--r',Math.atan2(dy,dx)+'rad');e.textContent=Math.round(o.d)+'m'})}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[외교관 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__dpDbg={OBS,cam,ash,veh,set vehT(v){vehT=v},set barT(v){barT=v},P,people,WALLS,gas,rocks,wave,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),GX,
    get state(){return state},get safety(){return safety},get mist(){return mist},get saved(){return saved},get shT(){return shT},get cw(){return cw},set rockT(v){rockT=v},set crowdT(v){crowdT=v},set waveT(v){waveT=v},get stats(){return{issued,gates,shields,injured,crisis}}};
  rdFont();
  overlay(`<h2 class="howh">🛫 마지막 전세기</h2><p>혼란에 빠진 나라에 교민 아홉이 남았다.<br>모두 찾아 전세기까지 데려가라!</p><p>W A S D 걷기 · K 여권 발급 / 검문소 열기 / 보호막<br>붉은 고리와 띠는 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;radio.classList.remove('on');radioT=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_diplomat={title:'외교관 게임',run};
})();
