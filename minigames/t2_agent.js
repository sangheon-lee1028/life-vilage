/* ===== 상담원 게임 — 3자 통화 쿠션어 변환 패링: 중재자의 언어 연금술 (직업별 미니게임 · 상담원) =====
 * 왼쪽 격앙된 고객, 오른쪽 무뚝뚝한 현장 담당자. 가운데 통화 브릿지에서 날아오는 '거친 말'을 쿠션어로 바꿔 상대에게 전달한다.
 * W A S D : 중재 라인 이동. 붉은 해골 링(변환 불가 폭언 코어)은 K로 못 바꾼다 — 비켜 피하기.
 * K       : 말이 패링 링에 닿기 직전에 누르면 쿠션어 구슬로 변환 — 고객의 말 → 담당자의 경직도↓, 담당자의 말 → 고객의 분노↓
 *           완벽한 타이밍(PERFECT)이 3번 쌓인 뒤 K 길게 = 중재 라운드 브릿지 펄스(그 통화 즉시 합의)
 * 변환하지 않고 흘려보낸 거친 말은 그대로 상대에게 꽂혀 상대의 게이지가 오른다. 양쪽 게이지가 가득 차면 대형 클레임!
 * 3건의 통화를 모두 합의로 이끌면 클리어. 시간 제한 없음, 점프 키 없음. 실수 = 말에 맞음 · 대형 클레임
 * 등급은 실수 횟수 — 0~1 = S · 2~5 = A · 6~9 = B · 10+ = C */
(function(){
const X0=-3.9,X1=3.9,Z0=-5.0,Z1=5.0,TR=.4,SX=10.6,RP=1.9,RG=3.1;
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const CALLS=[
 {n:'배송 지연 클레임',tag:'배송 담당',ci:3.0,ri:3.8,cs:4.0,rs:3.4,core:0,burst:0,gain:[9,13,6]},
 {n:'기술 장애 클레임',tag:'기술 담당',ci:2.4,ri:3.1,cs:4.8,rs:4.0,core:11,burst:.15,gain:[8,12,5]},
 {n:'정산 오류 클레임',tag:'정산 담당',ci:2.0,ri:2.6,cs:5.5,rs:4.6,core:8,burst:.25,gain:[7,11,5]}];
const CW=['환불해 주세요!','왜 아직도 안 돼요?','책임자 바꿔요!','말이 돼요?','몇 번째 전화인 줄 알아요?'],RW=['규정상 불가합니다','접수 순서입니다','방침입니다','처리 못 합니다','기다리셔야 합니다'];
const CC=['충분히 속상하셨을 텐데요, 제가 꼼꼼히 확인해 보겠습니다','불편을 드려 죄송합니다, 바로 도와드리겠습니다','답답하셨죠, 제가 끝까지 챙겨 보겠습니다'],RC=['현장 사정상 해당 조건이 필요하지만, 대안을 검토 중입니다','가능한 범위를 같이 찾아보겠습니다','확인 후 다른 방법으로 안내드리겠습니다'];
const CSS=`#mgAg{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgAg canvas.main{display:block;width:100%;height:100%}
#mgAg .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgAg .hud b{font-size:20px;white-space:nowrap}
#mgAg .hud .mid{text-align:center;font-size:17px}
#mgAg .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgAg .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgAg .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgAg .bar.f i{background:#7ed957}


#mgAg .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgAg .msg.on{opacity:1}
#mgAg .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgAg .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgAg .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgAg .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgAg .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgAg .ov b{font-weight:800;color:#fff3b0}
#mgAg .ov .keys{font-size:15px;color:#ffe9a8}
#mgAg .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgAg .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgAg .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgAg .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgAg .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgAg .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgAg .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgAg .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgAg .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgAg .ic ul.rl li.w{border-left-color:#ff5a48}
#mgAg .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgAg .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgAg .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgAg .ov{padding:20px 16px 44px}#mgAg .ic{gap:10px;padding:26px 22px 22px}#mgAg .ic h2{font-size:34px}#mgAg .ic p.lead{font-size:18px;line-height:1.4}#mgAg .ic ul.rl{gap:6px}#mgAg .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgAg .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgAg .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgAg .ic h2{font-size:36px}#mgAg .ic ul.rl li{font-size:16px}}
#mgAg .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgAg .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgAg .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgAg .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgAg .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgAg .bar{height:5px;margin-top:2px}#mgAg .hud b{font-size:16px}}
@media (pointer:coarse){#mgAg .stick{display:block}#mgAg .btn{display:flex}}







#mgAg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgAg .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAg .radio.on{opacity:1}
#mgAg .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgAg .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgAg .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgAg .radio{top:36px;font-size:11.5px}#mgAg canvas.map{top:34px;width:90px;height:58px}#mgAg .hud b{font-size:16px}}

#mgAg .ov{background:rgba(6,10,6,.94)}
#mgAg .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgAg .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgAg .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgAg .ic ul.rl li b{color:#ffe27a}
#mgAg .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgAg .ic p.lead{font-size:20px}#mgAg .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgAg .ic ul.rl li{font-size:16px}}
#mgAg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgAg .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAg .fade.on{opacity:.85}
#mgAg .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgAg .bigmsg.on{opacity:1;transform:scale(1)}
#mgAg .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgAg .gauge.on{display:block}
#mgAg .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgAg .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgAg .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgAg .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgAg .msg{font-size:28px;color:#fff}
#mgAg .hud b{font-size:22px}
@media (max-width:600px){#mgAg .bigmsg{font-size:44px}}
`;
const CSS2=`#mgAg .flashw{position:absolute;inset:0;background:#fff6c8;opacity:0;pointer-events:none}
#mgAg .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgAg .gbar.l{left:10px}#mgAg .gbar.r{right:10px;text-align:right}
#mgAg .gbar div{height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgAg .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgAg .gbar.l u{background:linear-gradient(90deg,#ffb06a,#ff4a3a)}#mgAg .gbar.r u{background:linear-gradient(90deg,#9ad0ff,#4a6ac8);margin-left:auto}
#mgAg .gbar.hot div{border-color:#ff5a4a;animation:agp .5s infinite alternate}@keyframes agp{to{box-shadow:0 0 14px #ff5a4a}}
#mgAg .mlog{position:absolute;top:84px;left:50%;transform:translateX(-50%);width:min(640px,94vw);text-align:center;pointer-events:none;font:800 16px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 2px 5px #000;min-height:44px}
#mgAg .mlog span{display:block;opacity:.95;margin-top:2px;padding:3px 10px;border-radius:10px;background:#0a122acc}#mgAg .mlog span.c{border-left:4px solid #ffb06a}#mgAg .mlog span.r{border-right:4px solid #9ad0ff}#mgAg .mlog small{color:#ffe27a;margin-left:6px}
#mgAg .tray{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgAg .tray .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffe27a;overflow:hidden}#mgAg .tray .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#9ad0ff,#ffe27a);text-decoration:none}
#mgAg .tray small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff8e0}
#mgAg .stk{position:absolute;left:50%;bottom:58px;transform:translateX(-50%);display:flex;gap:7px;pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;align-items:center;text-shadow:0 1px 3px #000}
#mgAg .stk i{width:18px;height:18px;border-radius:50%;border:3px solid #ffe27a;background:#0008}#mgAg .stk i.on{background:radial-gradient(#fff6c8,#ffd447);box-shadow:0 0 10px #ffd447}
#mgAg .combo{position:absolute;left:14px;top:30%;transform:translateY(-50%);font:900 34px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffe27a;text-shadow:0 2px 0 #7a4a00,0 0 14px #ff9a2a;pointer-events:none;opacity:0;transition:opacity .2s}#mgAg .combo.on{opacity:1}#mgAg .combo small{display:block;font-size:13px;color:#fff;text-shadow:0 1px 3px #000}
#mgAg .prompt{bottom:96px!important;font-size:24px!important;padding:10px 24px!important;font-weight:900!important}
#mgAg .slate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-3deg);width:min(440px,86vw);background:#0a122a;border:4px solid #ffe27a;border-radius:12px;color:#fff;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;z-index:30;pointer-events:none}
#mgAg .slate div{padding:20px 10px}#mgAg .slate small{display:block;font-size:15px;color:#ffe27a;margin-top:6px}
#mgAg .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#eef4ff;background:#0a122a;border:2px solid #9ad0ff;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgAg .rep b{color:#ffe27a}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgAgCss')){const s=document.createElement('style');s.id='mgAgCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgAg';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x141a2e);scene.fog=new THREE.Fog(0x141a2e,34,66);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xdfe8ff,0x3a3a50,.95);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0e0,.7);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndGood=()=>{[523,659,784].forEach((f,i)=>tone(f,f,.5,'triangle',.1,i*.05))};
  const sndPerfect=()=>{[523,659,784,1047].forEach((f,i)=>{tone(f,f,.7,'sine',.12,i*.06);tone(f*2,f*2,.4,'triangle',.04,i*.06)})};
  const sndHit=()=>{tone(150,60,.3,'sawtooth',.16);noise(.18,500,1,'lowpass',.28)};
  const sndClaim=()=>{[0,.18,.36].forEach(d=>tone(740,480,.16,'square',.12,d));noise(.5,800,.7,'bandpass',.2,200)};
  const sndWarnS=()=>{tone(880,880,.06,'square',.04);tone(880,880,.06,'square',.04,.1)};
  const sndSkull=()=>{tone(220,160,.3,'sawtooth',.09);tone(233,170,.3,'sawtooth',.07)};
  const sndWhiff=()=>{noise(.09,1800,2,'highpass',.1)};
  const sndPulse=()=>{[392,494,587,784].forEach((f,i)=>tone(f,f,1.1,'sine',.1,i*.1));noise(.8,500,.5,'bandpass',.1,1800)};
  const sndDeal=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.9,'sine',.13),i*120))};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,1.1,'sine',.14),i*130));for(let i=0;i<20;i++)setTimeout(()=>noise(.06,rnd(1200,3400),1,'bandpass',.09),500+i*90)};
  let humT=0;function amb(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=2.2;noise(1.6,240,.5,'lowpass',.025)}}

  /* ---- 사무실 · 중재 데스크 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#232a44';g.fillRect(0,0,w,h);for(let i=0;i<800;i++){g.fillStyle='rgba(150,170,230,'+rnd(.03,.09)+')';g.fillRect(Math.random()*w,Math.random()*h,rnd(1,5),rnd(1,3))}g.strokeStyle='rgba(120,150,230,.18)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(3,2);
  flat(new THREE.PlaneGeometry(34,20),M(0xffffff,{map:floorT}),0,0,0);
  /* 좌(고객) 우(담당자) 구역 */
  const zoneL=flat(new THREE.PlaneGeometry(6,12),MA(0xff6a4a,.1),-8.2,.03,0),zoneR=flat(new THREE.PlaneGeometry(6,12),MA(0x6a8aff,.1),8.2,.03,0);
  /* 브릿지 */
  const bridge=flat(new THREE.CircleGeometry(1,40),MA(0xffe27a,.06),0,.04,0);bridge.scale.set(4.8,5.6,1);
  const bridgeRing=flat(new THREE.RingGeometry(.97,1,48),MA(0xffe27a,.5),0,.05,0);bridgeRing.scale.set(4.8,5.6,1);
  [[-SX+1.4,0],[SX-1.4,0]].forEach((p,i)=>{BX(.2,.06,11,MB(i?0x6a8aff:0xff6a4a,{transparent:true,opacity:.35}),p[0]+(i?-1.6:1.6),.05,0)});
  /* 데스크 장식 */
  const desk=(x,z,col)=>{BX(2.4,.5,3.8,M(0x4a4a60),x,.25,z);BX(1.6,.9,.12,M(0x15151a),x,1.1,z-.8).rotation.y=0;BX(1.4,.7,.06,MB(col),x,1.1,z-.72)};
  desk(-11.6,-3.2,0xff8a6a);desk(-11.6,3.2,0xffa88a);desk(11.6,-3.2,0x8aaaff);desk(11.6,3.2,0x6a8aff);
  /* 파티션 */
  for(let i=0;i<8;i++){BX(2.4,2.4,.18,M(i%2?0x3a4a6a:0x4a5a7a),-14+i*4,1.2,-8.6)}
  [[-12.5,-8.2],[12.5,-8.2]].forEach(p=>{CY(.3,.4,.8,M(0x4a3a2a),p[0],.4,p[1],scene,10);SPH(.7,M(0x3a8a4a),p[0],1.3,p[1])});
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const hs=new THREE.Mesh(new THREE.TorusGeometry(.3,.04,6,16,Math.PI),M(0x222228));hs.position.set(0,1.95,0);hs.rotation.set(0,0,0);tG.add(hs);CY(.05,.05,.3,M(0x222228),.3,1.7,.2,tG,6).rotation.z=.6;
  const CUST=mk({male:false,age:41,skin:0xf2c9a8,hair:0x2a1a12,outfit:{top:0xc83a2a,jacket:null,bottom:0x3a3a4a,shoe:0x222222}}),REP=mk({male:true,age:46,skin:0xe6b48c,hair:0x1a1410,outfit:{top:0xe8e8ee,jacket:0x3a4a6a,bottom:0x2a2a3a,shoe:0x222222}});
  const custG=new THREE.Group();custG.position.set(-SX+.6,0,0);scene.add(custG);if(CUST){custG.add(CUST.g);CUST.g.rotation.y=Math.PI/2}const repG=new THREE.Group();repG.position.set(SX-.6,0,0);scene.add(repG);if(REP){repG.add(REP.g);REP.g.rotation.y=-Math.PI/2}
  [custG,repG].forEach((g,i)=>{const a=flat(new THREE.RingGeometry(1.2,1.5,24),MA(i?0x6a8aff:0xff6a4a,.5),g.position.x,.06,0);g.userData.aura=a;mkShadow(.7).position.set(g.position.x,.04,0)});
  /* ---- 탄막 ---- */
const bullets=[],pend=[],fl=[];
  const txC=new Map();
  function screenTex(txt,mode){const key=mode+'|'+txt;if(txC.has(key))return txC.get(key);
    const tx=canvasTex(256,128,(g,w,h)=>{
      const bg=mode==='c'?['#ff6a44','#8c1208']:mode==='r'?['#7d98c8','#2c3d62']:mode==='g'?['#fff8cc','#ffb82e']:['#3a0808','#000'];
      const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,bg[0]);gr.addColorStop(1,bg[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);g.textAlign='center';
      if(mode==='core'){g.strokeStyle='#ff4a4a';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(84,20);g.lineTo(172,84);g.moveTo(172,20);g.lineTo(84,84);g.stroke();g.fillStyle='#ff8a8a';g.font='bold 24px "Noto Sans KR",sans-serif';g.fillText('폭언',w/2,116);g.lineWidth=6;g.strokeRect(3,3,w-6,h-6)}
      else if(mode==='g'){g.strokeStyle='#c47a00';g.lineWidth=12;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(92,50);g.lineTo(118,76);g.lineTo(168,22);g.stroke();g.fillStyle='#7a4a00';g.font='bold 26px "Noto Sans KR",sans-serif';g.fillText('쿠션어',w/2,110)}
      else{g.fillStyle='rgba(255,255,255,.85)';g.font='bold 18px "Noto Sans KR",sans-serif';g.fillText('수신 중…',w/2,24);
        g.fillStyle='#fff';g.font='bold 30px "Noto Sans KR",sans-serif';
        const ws=txt.split(' '),ls=[];let cur='';ws.forEach(w2=>{const tt=cur?cur+' '+w2:w2;if(g.measureText(tt).width>230&&cur){ls.push(cur);cur=w2}else cur=tt});ls.push(cur);
        const y0=72-(ls.length-1)*17;ls.slice(0,3).forEach((l,i)=>g.fillText(l,w/2,y0+i*36+8));
        if(mode==='c'){g.strokeStyle='rgba(30,0,0,.75)';g.lineWidth=2;g.beginPath();g.moveTo(206,0);g.lineTo(180,38);g.lineTo(200,62);g.lineTo(172,128);g.stroke()}}});
    txC.set(key,tx);return tx}
  function buildPhone(style,word,mode){const g=new THREE.Group(),gold=mode==='g';
    if(style==='d'){
      BX(1.3,.3,.95,M(gold?0xe8a820:0x56637e,gold?{emissive:0x6a4200}:{}),0,0,0,g);BX(1.36,.06,1.01,M(gold?0xffd86a:0x3a4560),0,-.14,0,g);
      const sc=new THREE.Mesh(new THREE.PlaneGeometry(.95,.48),new THREE.MeshBasicMaterial({map:screenTex(word,mode)}));sc.rotation.x=-Math.PI/2;sc.position.set(-.08,.16,.22);g.add(sc);
      for(let i=0;i<5;i++)BX(.13,.05,.1,M(gold?0xfff0b0:0xc8d4ea),-.5+i*.25,.16,-.17,g);
      const hc=gold?0xfff0b0:0x1e2434;BX(1.5,.2,.3,M(hc),0,.32,-.3,g);BX(.3,.3,.38,M(hc),-.64,.26,-.3,g);BX(.3,.3,.38,M(hc),.64,.26,-.3,g)}
    else{const bc=mode==='core'?0x1a0a0a:gold?0xffc23a:0x7a1a12,em=mode==='core'?0x600000:gold?0x7a4a00:0x300806;
      BX(1.4,.14,.78,M(bc,{emissive:em}),0,0,0,g);
      const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.26,.64),new THREE.MeshBasicMaterial({map:screenTex(word,mode)}));sc.rotation.x=-Math.PI/2;sc.position.set(0,.078,0);g.add(sc);
      SPH(.05,M(0x050508),.62,.08,.28,g)}
    return g}
  function makeBullet(kind,x,z,vx,o){o=o||{};const g=new THREE.Group();
    const pv=new THREE.Group();pv.add(buildPhone(kind==='r'?'d':'s',o.word||'',kind));if(kind==='core')pv.scale.setScalar(1.3);g.add(pv);
    const gc=kind==='c'?0xff4a2a:kind==='r'?0x6a8aff:0xff1a1a;
    const gl2=flat(new THREE.CircleGeometry(1,24),MA(gc,.28),0,-.8,0,g);gl2.scale.setScalar(kind==='core'?1.4:1.0);
    const rg=flat(new THREE.RingGeometry(.85,1,28),MA(gc,.5),0,-.78,0,g);
    const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:kind==='core'?wordTex('폭언!','#ff6a6a'):wordTex(o.word,kind==='c'?'#ffb06a':'#9ad0ff'),transparent:true,depthTest:false}));lab.scale.set(2.3,.58,1);lab.position.y=1.05;lab.renderOrder=9;g.add(lab);
    g.position.set(x,.9,z);scene.add(g);const b=Object.assign({kind,g,pv,rg,x,z,pz:z,vx,vz:0,t:0,dead:false,conv:false,ph:rnd(0,6),amp:0,fr:0,z0:z,perf:false,hit:false,body:pv,lab,hd:0},o);bullets.push(b);return b}
  const wordTex=(txt,col)=>canvasTex(256,64,(g,w,h)=>{g.fillStyle='rgba(10,12,26,.85)';g.fillRect(0,6,w,h-12);g.strokeStyle=col;g.lineWidth=4;g.strokeRect(2,8,w-4,h-16);g.fillStyle=col;let fs=30;g.font='bold 30px "Noto Sans KR",sans-serif';while(fs>14&&g.measureText(txt).width>w-24){fs--;g.font='bold '+fs+'px "Noto Sans KR",sans-serif'}g.textAlign='center';g.fillText(txt,w/2,43)});
  function convertBullet(b,perfect){b.conv=true;b.perf=perfect;b.vx=(b.vx>0?1:-1)*10;b.amp=0;b.vz=0;scene.remove(b.g);const g=new THREE.Group(),pv=new THREE.Group();pv.add(buildPhone(b.kind==='r'?'d':'s','','g'));pv.rotation.y=b.vx<0?Math.PI:0;g.add(pv);
    const gl=new THREE.Mesh(US,MA(0xffd447,.35));gl.scale.setScalar(1.0);g.add(gl);const tr=new THREE.Mesh(UB,MA(0xffe27a,.35));tr.scale.set(2.2,.1,.5);tr.position.x=b.vx>0?-1.4:1.4;g.add(tr);
    g.position.set(b.x,.9,b.z);scene.add(g);b.g=g;b.pv=pv;b.trail=tr;b.gl=gl}
  /* 떠오르는 글자 · 감정 이모지 · 먼지 */
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}
  const emoC=new Map();const FACE={calm:['#ffd86a',0,1],ok:['#9be88a',0,1],mad1:['#ffb04a',1,-1],mad2:['#ff6a3a',2,-1],mad3:['#d82a2a',3,-1],flat:['#d8c8a0',0,0],cold:['#9ab8e0',1,-.4],ice:['#6a8ad8',2,-.7]};
  const emoTex=ch=>{if(!emoC.has(ch))emoC.set(ch,canvasTex(96,96,g=>{const F=FACE[ch]||FACE.calm;g.fillStyle=F[0];g.beginPath();g.arc(48,48,40,0,6.283);g.fill();g.strokeStyle='#2a1a10';g.lineWidth=4;g.stroke();g.fillStyle='#2a1a10';g.beginPath();g.arc(33,44,4.5,0,6.283);g.arc(63,44,4.5,0,6.283);g.fill();
    if(F[1]){g.lineWidth=5;g.lineCap='round';const k=F[1]*4;g.beginPath();g.moveTo(24,32-k*.3);g.lineTo(42,36+k);g.moveTo(72,32-k*.3);g.lineTo(54,36+k);g.stroke()}
    g.lineWidth=5;g.lineCap='round';g.beginPath();if(F[2]>0){g.arc(48,58,15,.2,Math.PI-.2)}else if(F[2]===0){g.moveTo(34,68);g.lineTo(62,68)}else{g.arc(48,78,15+F[2]*-2,Math.PI+.3,-.3)}g.stroke()}));return emoC.get(ch)};
  const mkEmo=x=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emoTex('mad1'),transparent:true,depthTest:false}));s.scale.set(1.5,1.5,1);s.position.set(x,3.4,0);s.renderOrder=10;scene.add(s);s.userData.ch='mad1';return s};
  const emoL=mkEmo(-SX+1.6),emoR=mkEmo(SX-1.6);
  const dust=(()=>{const n=90,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=rnd(-14,14);pos[i*3+1]=rnd(.5,7);pos[i*3+2]=rnd(-8,8)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));const pt=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffe9a8,size:.09,transparent:true,opacity:.5,depthWrite:false}));scene.add(pt);return pt})();
  for(let i=0;i<8;i++)BX(1.8,1.3,.1,MB(i%3?0x2a3f6a:0x6a5a3a),-14+i*4,3.8,-9.1);
  const comboE=document.createElement('div');comboE.className='combo';wrap.appendChild(comboE);
  /* ---- 효과 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const pRing=flat(new THREE.RingGeometry(RP-.08,RP,48),MA(0xffe27a,.5),0,.12,0),pOut=flat(new THREE.RingGeometry(RG-.05,RG,48),MA(0xffffff,.16),0,.11,0);
  const waveM=flat(new THREE.RingGeometry(.9,1,48),MA(0xffe27a,.9),0,.2,0);waveM.visible=false;let waveT=0,waveCol=0xffe27a;
  function wave(col){waveT=.6;waveCol=col;waveM.material.color.setHex(col);waveM.position.set(P.x,.2,P.z);waveM.visible=true}
  const pulseM=flat(new THREE.RingGeometry(.9,1,64),MA(0xfff0a0,.8),0,.22,0);pulseM.visible=false;let pulseT=0;

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='고객 분노<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='현장 경직도<div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const mlog=document.createElement('div');mlog.className='mlog';wrap.appendChild(mlog);
  const stk=document.createElement('div');stk.className='stk';stk.innerHTML='쿠션어 스택 <i></i><i></i><i></i>';wrap.appendChild(stk);const pips=[...stk.querySelectorAll('i')];
  const tray=document.createElement('div');tray.className='tray';tray.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(tray);const trU=tray.querySelector('u'),trS=tray.querySelector('small');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function logLine(side,from,to,tag){const s=document.createElement('span');s.className=side;s.innerHTML=`${from} → ${to}${tag?`<small>${tag}</small>`:''}`;mlog.appendChild(s);while(mlog.children.length>2)mlog.firstChild.remove();setTimeout(()=>{try{s.remove()}catch(e){}},4200)}
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?80:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:0,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,wt=0,call=0,AC_=40,AR=40,RES=0,stack=0,tc=2,tr=3,tcore=9,lull=0,pcd=0,kHeld=false,kHold=0,pulsed=false,perfects=0,goods=0,pulses=0,claims=0,hits=0,whiffs=0,dealT=0,resolvedWait=0,combo=0,bestCombo=0,chains=0,hitstop=0,punch=0,custT=0,repT=0,custR=0,repR=0,comboPop=0,fever=0,fvLvl=0,waved=false,cardT=7,card=null;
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
  const CD=()=>CALLS[call];

  /* ---- 로직 ---- */
  function hurt(why){if(inv>0)return;inv=1.2;P.stun=.3;stack=0;combo=0;mist++;hits++;fadeDmg=.6;shake=.3;sndHit();AC_=clamp(AC_+3,0,100);AR=clamp(AR+3,0,100);say(why+' (실수 +1)',1.8)}
function sndRing(s){if(s)[0,.08,.16,.3,.38,.46].forEach(d=>tone(1500,1800,.06,'square',.028,d));else[0,.12,.3,.42].forEach(d=>tone(700,820,.1,'square',.03,d))}
  const CW2=['급해요!','지금 당장!','빨리요!'];
  function queue(side,o){o=o||{};let z,x;if(side==='c'){z=o.z!=null?o.z:rnd(-4.2,4.2);x=-8.6}else{z=o.z!=null?o.z:clamp(P.z+rnd(-1.2,1.2),-4.6,4.6);x=8.6}
    const col=side==='c'?0xff5a3a:0x6a8aff;const m=flat(new THREE.RingGeometry(.5,.7,24),MA(col,.85),x,.13,z),bar=flat(new THREE.PlaneGeometry(1.8,.5),MA(col,.25),x+(side==='c'?1:-1),.12,z);
    babble(side);pend.push({t:.55,m,bar,side,z,o});if(side==='c')custT=.55;else repT=.55}
  function releasePend(p){scene.remove(p.m);scene.remove(p.bar);const c=CD(),o=p.o;
    if(p.side==='c'){const ang=AC_/100;if(o.fast)makeBullet('c',-9.0,p.z,c.cs*1.5,{word:pick(CW2),amp:0,fr:0,z0:p.z,fast:true});else makeBullet('c',-9.0,p.z,c.cs*(1+ang*.35)*rnd(.9,1.1),{word:pick(CW),amp:o.fan?0:.7+ang*2.0,fr:1.6+ang*2.2,z0:p.z});sndRing(1)}
    else{makeBullet('r',9.0,p.z,-c.rs*rnd(.95,1.1),{word:pick(RW),z0:p.z});sndRing(0)}}
  function stepPend(dt){for(let i=pend.length-1;i>=0;i--){const p=pend[i];p.t-=dt;p.m.scale.setScalar(1+.35*Math.sin(p.t*28));p.bar.material.opacity=.15+.25*Math.abs(Math.sin(p.t*14));if(p.t<=0){pend.splice(i,1);releasePend(p)}}}
  function clearPend(){pend.splice(0).forEach(p=>{scene.remove(p.m);scene.remove(p.bar)})}
  function babble(s){for(let i=0;i<4;i++){if(s==='c')tone(rnd(520,900),rnd(520,900),.06,'sine',.045,i*.07);else tone(rnd(140,240),rnd(120,200),.08,'sawtooth',.03,i*.09)}}
  function startFever(){fever=6;flashA=.5;punch=.6;sndPulse();shout('집중 상담 타임!',1.6);say('6초간 링이 커지고 전부 PERFECT!',2.4)}
  function burst(){const zs=[-4.4,-2.2,0,2.2,4.4];shout('클레임 폭주! 빈틈으로!',1.7);const g1=Math.floor(rnd(0,5));zs.forEach((z,i)=>{if(i!==g1)queue('c',{z,fan:true})});
    if(call>=1){const g2=Math.floor(rnd(0,5));zs.forEach((z,i)=>{if(i!==g2)queue('r',{z})})}}
  function spawnCard(){const g=new THREE.Group();BX(.95,.07,.62,M(0xffd447,{emissive:0x8a5a00}),0,0,0,g);BX(.7,.09,.38,MB(0xfff6c8),0,0,0,g);const rg=flat(new THREE.RingGeometry(.8,1,24),MA(0xffe27a,.6),0,-.55,0,g);const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:wordTex('쿠션어 카드','#ffe27a'),transparent:true,depthTest:false}));lab.scale.set(2,.5,1);lab.position.y=.9;lab.renderOrder=9;g.add(lab);
    let x,z,k=0;do{x=rnd(-3.2,3.2);z=rnd(-4.2,4.2)}while(hyp(x-P.x,z-P.z)<3&&k++<20);g.position.set(x,.7,z);scene.add(g);card={g,x,z,life:12,rg}}
  function dropCard(){if(card){scene.remove(card.g);card=null}}
  function stepCard(dt){if(!card){cardT-=dt;if(cardT<=0)spawnCard();return}card.life-=dt;card.g.rotation.y+=dt*2.4;card.g.position.y=.7+.12*Math.sin(clock*4);card.rg.scale.setScalar(1+.2*Math.sin(clock*6));
    if(hyp(card.x-P.x,card.z-P.z)<1.0){stack=Math.min(3,stack+1);RES=clamp(RES+4,0,100);sndGood();floatT('쿠션어 카드 +1','#ffe27a',card.x,2,card.z,2.6);spk(card.x,.8,card.z,10,[0xffe27a,0xffffff],3);dropCard();cardT=rnd(11,15)}
    else if(card.life<=0){dropCard();cardT=rnd(8,11)}}
  function spawnC(){const r=Math.random();if(call>=1&&r<.18)queue('c',{fast:true});else if(call>=2&&r<.33){const z=rnd(-2.6,2.6);[-1.8,0,1.8].forEach(d=>queue('c',{z:clamp(z+d,-4.8,4.8),fan:true}))}else queue('c')}
  function spawnR(){queue('r')}
  function spawnCore(){const fromL=Math.random()<.5;const lane=clamp(P.z+rnd(-.8,.8),-4.6,4.6);makeBullet('core',fromL?-9.0:9.0,lane,(fromL?1:-1)*6.2,{z0:lane});sndSkull();say('검은 폰! 변환 불가 — 비켜 피하세요',1.8)}
  function chain(o){convertBullet(o,false);combo++;bestCombo=Math.max(bestCombo,combo);chains++;RES=clamp(RES+CD().gain[2]*.7,0,100);o.src=o.kind;tone(900,1500,.12,'triangle',.12);spk(o.x,1,o.z,10,[0xffe27a,0xffffff],3);floatT('연쇄 통화!','#9affc8',o.x,2.0,o.z,2.6)}
  function kdown(){if(state!=='play')return;gestT=.4;P.kick=.25;kHeld=true;kHold=0;pulsed=false;
    if(pcd>0)return;
    let best=null,bd=1e9;bullets.forEach(b=>{if(b.dead||b.conv||b.kind==='core')return;const d=hyp(b.x-P.x,b.z-P.z);const toward=(b.vx>0&&b.x<P.x+.8)||(b.vx<0&&b.x>P.x-.8);if(d<RG&&toward&&d<bd){best=b;bd=d}});
    if(!best){const cr=bullets.find(b=>!b.dead&&b.kind==='core'&&hyp(b.x-P.x,b.z-P.z)<RG);if(cr){say('변환 불가 폭언! 비켜 피하세요',1.2);pcd=.3}else{sndWhiff();pcd=.3;whiffs++;combo=0}return}
    const perfect=fever>0||bd<=RP,c=CD();pcd=.2;convertBullet(best,perfect);combo++;
    const ex=bullets.filter(o=>o!==best&&!o.dead&&!o.conv&&o.kind!=='core'&&hyp(o.x-P.x,o.z-P.z)<=(fever>0?RG:RP)&&((o.vx>0&&o.x<P.x+.8)||(o.vx<0&&o.x>P.x-.8)));
    ex.forEach(o=>{convertBullet(o,true);o.src=o.kind;combo++;perfects++;RES=clamp(RES+c.gain[1]*.6,0,100);spk(o.x,1,o.z,8,[0xffe27a,0xffffff],3)});
    if(ex.length){floatT(ex.length===1?'더블 변환!':'트리플 변환!','#9affc8',P.x,2.7,P.z-1,2.8);tone(1100,1700,.14,'triangle',.12)}
    bestCombo=Math.max(bestCombo,combo);if(combo>=8&&Math.floor(combo/8)>fvLvl){fvLvl=Math.floor(combo/8);startFever()}
    const mult=1+Math.min(combo,10)*.05,fromC=best.kind==='c',gain=c.gain[perfect?1:2]*mult;RES=clamp(RES+gain,0,100);
    if(perfect){perfects++;stack=Math.min(3,stack+1);sndPerfect();flashA=.25;hitstop=.09;punch=.7;shout('PERFECT 쿠션어!',.9);wave(0xfff0a0);spk(best.x,1,best.z,14,[0xffe27a,0xffffff],3)}
    else{goods++;sndGood();punch=.25;wave(0xffd447);spk(best.x,1,best.z,6,[0xffd447,0xffffff],2)}
    floatT('해결 +'+Math.round(gain),perfect?'#fff0a0':'#ffd447',best.x,1.9,best.z,2.2);
    if(combo===5||combo===10)say(''+combo+' 콤보! 해결 보너스가 커져요',1.6);
    best.src=fromC?'c':'r';logLine(fromC?'c':'r',best.word,pick(fromC?CC:RC),perfect?'PERFECT':'')}
  function kup(){kHeld=false;kHold=0}
  function pulse(){pulsed=true;pulses++;clearPend();stack=0;sndPulse();pulseT=1.1;pulseM.visible=true;flashA=.5;shake=.25;
    bullets.forEach(b=>{if(!b.dead){b.dead=true;scene.remove(b.g)}});bullets.length=0;shout('중재 라운드 브릿지 펄스!',1.6);AC_=Math.min(AC_,30);AR=Math.min(AR,30);RES=100;spk(P.x,1.3,P.z,30,[0xffe27a,0xffffff,0x9ad0ff],5)}
  function resolveCall(){clearPend();spk(0,1.6,0,50,[0xffe27a,0xffffff,0x9affc8],9);hitstop=.25;sndDeal();flashA=.6;bullets.forEach(b=>{if(!b.dead){b.dead=true;scene.remove(b.g)}});bullets.length=0;
    const nm=CD().n;if(call>=2){finish();return}
    state='deal';dealT=0;shout('합의 성사! '+nm,2.4);say('다음 통화 연결 중…',2.2)}
  function nextCall(){call++;waved=false;AC_=40;AR=40;RES=0;stack=0;tc=2.4;tr=3.2;tcore=CD().core||999;lull=1;state='play';say('새 통화 — '+CD().n+' ('+CD().tag+')',3)}
  function claim(){claims++;mist++;stack=0;combo=0;clearPend();fadeDmg=.6;shake=.5;sndClaim();shout('대형 클레임 발생!',1.8);bullets.forEach(b=>{if(!b.dead){b.dead=true;scene.remove(b.g)}});bullets.length=0;AC_=55;AR=55;RES=Math.max(0,RES-20);lull=2.2;say('양쪽이 폭발했어요… 다시 진정시키세요 (실수 +1)',2.4)}
  function startGame(){fever=0;fvLvl=0;waved=false;cardT=7;dropCard();mist=0;combo=0;bestCombo=0;chains=0;hitstop=0;punch=0;clearPend();fl.splice(0).forEach(f=>scene.remove(f.s));clock=0;end=null;wt=0;call=0;AC_=40;AR=40;RES=0;stack=0;tc=3;tr=4;tcore=999;lull=1.5;pcd=0;kHeld=false;kHold=0;perfects=0;goods=0;pulses=0;claims=0;hits=0;whiffs=0;inv=0;P.x=0;P.z=0;P.vx=P.vz=0;P.stun=0;
    bullets.forEach(b=>scene.remove(b.g));bullets.length=0;fx.splice(0).forEach(f=>scene.remove(f.m));mlog.innerHTML='';wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;tcore=CD().core||999;say('전화기가 링에 닿기 직전 K — 쿠션 전화로 바꿔 상대에게 전달!',3.6)}
  function finish(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,bestCombo,chains,perfects,goods,pulses,claims,hits,time:Math.round(clock)}};flashA=.8;shout('마스터 중재 상담원!',3.6);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>마스터 중재 상담원 인증<small>3건 모두 합의 성사</small></div>';wrap.appendChild(sl);setTimeout(sndWin,300);
    setTimeout(()=>{sl.remove();overlay(`<h2>마스터 중재 상담원!</h2><p>세 건의 아슬아슬한 3자 통화가 모두 훈훈한 합의로 끝났다. 말을 다듬는 솜씨가 센터의 전설이 됐다!</p><div class="rep"><b>중재 보고서</b><br>PERFECT 쿠션어 ${perfects} · 일반 쿠션어 ${goods} · 연쇄 통화 ${chains} · 최고 콤보 ${bestCombo}<br>브릿지 펄스 ${pulses} · 전화기에 맞음 ${hits} · 대형 클레임 ${claims} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffe27a">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},3800)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    custT=Math.max(0,custT-dt);repT=Math.max(0,repT-dt);custR=Math.max(0,custR-dt);repR=Math.max(0,repR-dt);punch=Math.max(0,punch-dt*2.2);comboPop=Math.max(0,comboPop-dt*3);
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.5;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);waveT=Math.max(0,waveT-dt);pulseT=Math.max(0,pulseT-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    amb(dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('통화 연결!',1.2)}}
    if(state==='deal'){dealT+=dt;stepMove(dt);if(dealT>2.6)nextCall()}
    if(state==='play'||state==='win'){if(state==='play'){clock+=dt;wt+=dt}stepMove(dt);if(state==='play'){stepHold(dt);stepSpawn(dt);stepPend(dt);stepCard(dt);fever=Math.max(0,fever-dt);if(combo===0)fvLvl=0;if(!waved&&RES>=50){waved=true;burst()}stepBullets(dt);stepGauge(dt)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'||state==='deal'?inDir():[0,0,0];const mx=P.stun>0?0:5.4;P.vx+=(ix*mx-P.vx)*Math.min(1,dt*10);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*10);
    if(L>.15&&mx>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x=clamp(P.x+P.vx*dt,X0+TR,X1-TR);P.z=clamp(P.z+P.vz*dt,Z0+TR,Z1-TR);P.stun=Math.max(0,P.stun-dt)}
  function stepHold(dt){if(kHeld){kHold+=dt;if(kHold>=.7&&!pulsed){if(stack>=3)pulse();else{pulsed=true;say('PERFECT 쿠션어를 3번 쌓은 뒤에 K를 길게 누르세요 ('+stack+' / 3)',2)}}}}
  function stepSpawn(dt){const c=CD();if(lull>0){lull-=dt;return}
    tc-=dt*(1+AC_/90);if(tc<=0){tc=c.ci*rnd(.85,1.15);spawnC();if(Math.random()<c.burst)setTimeout(()=>{if(state==='play')spawnC()},450)}
    tr-=dt*(1+AR_()/90);if(tr<=0){tr=c.ri*rnd(.85,1.15);spawnR();if(Math.random()<c.burst)setTimeout(()=>{if(state==='play')spawnR()},500)}
    if(c.core){tcore-=dt;if(tcore<=0){tcore=c.core*rnd(.85,1.15);spawnCore()}}}
  const AR_=()=>AR;
  function stepBullets(dt){for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];if(b.dead){bullets.splice(i,1);continue}b.t+=dt;b.pz=b.z;b.x+=b.vx*dt;
      if(b.kind==='c'&&!b.conv){b.z=clamp(b.z0+b.amp*Math.sin(b.t*b.fr+b.ph),-5.3,5.3)}else if(!b.conv){b.z=b.z0}
      b.g.position.set(b.x,.9+(b.conv?.12*Math.sin(b.t*10):.08*Math.sin(b.t*9+b.ph)),b.z);
      if(!b.conv){const dzs=(b.z-b.pz)/Math.max(dt,1e-3),s=b.vx>0?1:-1,tg=-Math.atan2(dzs*s,Math.abs(b.vx));b.hd+=(tg-b.hd)*Math.min(1,dt*12);
        if(b.kind==='core'){b.pv.rotation.y=b.t*4;b.pv.rotation.z=Math.sin(b.t*30)*.05}else{b.pv.rotation.y=b.hd;b.pv.rotation.z=Math.sin(b.t*38+b.ph)*.14}
        const f=(b.t*1.8)%1;b.rg.scale.setScalar(.8+f*.9);b.rg.material.opacity=.55*(1-f);b.lab.position.y=1.05}
      else{b.trail.position.x=b.vx>0?-1.4:1.4;b.pv.rotation.z=Math.sin(b.t*20)*.1;b.gl.scale.setScalar(1.0+.12*Math.sin(b.t*20));
        for(const o of bullets){if(o.dead||o.conv||o.kind==='core'||o.vx*b.vx>=0)continue;if(Math.abs(o.x-b.x)<1.1&&Math.abs(o.z-b.z)<1.0)chain(o)}}
      if(!b.conv&&hyp(b.x-P.x,b.z-P.z)<(b.kind==='core'?.85:.7)){b.dead=true;scene.remove(b.g);spk(b.x,.9,b.z,8,[0xff6a4a,0xffffff],3);hurt(b.kind==='core'?'검은 폰에 맞았어요':'전화기에 맞았어요');continue}
      if((b.vx>0&&b.x>=9.6)||(b.vx<0&&b.x<=-9.6)){b.dead=true;scene.remove(b.g);const toR=b.vx>0;
        if(b.conv){const amt=b.perf?15:8;if(toR){AR=clamp(AR-amt,0,100);repR=.7;spk(SX-1.2,1.2,b.z,10,[0xffe27a,0xffffff],3);floatT('−'+amt,'#9affc8',SX-1.4,2.6,b.z,1.8)}else{AC_=clamp(AC_-amt,0,100);custR=.7;spk(-SX+1.2,1.2,b.z,10,[0xffe27a,0xffffff],3);floatT('−'+amt,'#9affc8',-SX+1.4,2.6,b.z,1.8)}}
        else if(b.kind==='core'){if(toR)AR=clamp(AR+10,0,100);else AC_=clamp(AC_+10,0,100);floatT('+10','#ff6a6a',toR?SX-1.4:-SX+1.4,2.6,b.z,1.8)}
        else{if(toR)AR=clamp(AR+8,0,100);else AC_=clamp(AC_+8,0,100);sndWarnS();spk(toR?SX-1.2:-SX+1.2,1.1,b.z,6,[0xff6a4a,0x9a9ab0],2.5);floatT('+8','#ff8a6a',toR?SX-1.4:-SX+1.4,2.6,b.z,1.6)}
        continue}}}
  function stepGauge(dt){
    if(AC_>=99.9&&AR>=99.9){claim();return}
    AC_=clamp(AC_-.5*dt,0,100);AR=clamp(AR-.5*dt,0,100);
    if(AC_>=99.9||AR>=99.9){if(!stepGauge.w||wt-stepGauge.w>4){stepGauge.w=wt;say(''+(AC_>=99.9?'고객 분노':'현장 경직')+' 한계! 반대쪽 말을 변환해 진정시키세요',2.2)}
      stepGauge.full=(stepGauge.full||0)+dt;if(stepGauge.full>5){stepGauge.full=0;claim()}}else stepGauge.full=0;
    if(RES>=100&&state==='play')resolveCall()}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;meShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'shoot':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    if(CUST)pose(CUST,custT>0?'shoot':custR>0?'cheers':AC_>70?'flinch':'idle',t*(custT>0||custR>0?6:AC_>70?5:1.2));if(REP)pose(REP,repT>0?'shoot':repR>0?'cheers':AR>80?'flinch':'idle',t*(repT>0||repR>0?6:AR>80?5:1.1));
    const eL=custR>0?'ok':AC_<30?'calm':AC_<60?'mad1':AC_<85?'mad2':'mad3',eR=repR>0?'ok':AR<30?'calm':AR<60?'flat':AR<85?'cold':'ice';
    [[emoL,eL],[emoR,eR]].forEach(([s,ch],i)=>{if(s.userData.ch!==ch){s.userData.ch=ch;s.material.map=emoTex(ch);s.material.needsUpdate=true}s.position.y=3.4+.12*Math.sin(t*3+i)});
    const dp=dust.geometry.attributes.position;for(let i=0;i<dp.count;i++){let y=dp.getY(i)+.004;if(y>7)y=.5;dp.setY(i,y)}dp.needsUpdate=true;
    const ck=combo>=2?combo:0;if(comboE._k!==ck){comboE._k=ck;comboE.innerHTML=ck?`×${ck}<small>COMBO · 해결 +${Math.round(Math.min(combo,10)*5)}%</small>`:'';comboE.classList.toggle('on',!!ck);if(ck)comboPop=.5}comboE.style.transform=`translateY(-50%) scale(${1+comboPop*.6})`;
    custG.userData.aura.material.opacity=.15+.5*AC_/100*(.7+.3*Math.sin(t*8));repG.userData.aura.material.opacity=.15+.5*AR/100*(.7+.3*Math.sin(t*8));
    zoneL.material.opacity=.05+.2*AC_/100;zoneR.material.opacity=.05+.2*AR/100;
    /* 패링 링 */
    pRing.position.set(P.x,.12,P.z);pOut.position.set(P.x,.11,P.z);
    const inP=bullets.some(b=>!b.dead&&!b.conv&&b.kind!=='core'&&hyp(b.x-P.x,b.z-P.z)<=(fever>0?RG:RP)&&((b.vx>0&&b.x<P.x+.8)||(b.vx<0&&b.x>P.x-.8)));pRing.scale.setScalar(fever>0?RG/RP:1);pRing.material.color.setHex(fever>0?0xfff0a0:inP?0x6aff9a:0xffe27a);pRing.material.opacity=inP?.95:.45;
    waveM.visible=waveT>0;if(waveT>0){const f=1-waveT/.6;waveM.position.set(P.x,.2,P.z);waveM.scale.setScalar(.6+f*3.2);waveM.material.opacity=(1-f)*.9}
    pulseM.visible=pulseT>0;if(pulseT>0){const f=1-pulseT/1.1;pulseM.position.set(P.x,.22,P.z);pulseM.scale.setScalar(.8+f*14);pulseM.material.opacity=(1-f)*.8}
    bridgeRing.material.opacity=.35+.2*Math.sin(t*3);
    /* HUD */
    hpE.textContent='통화 '+(Math.min(3,call+1))+' / 3';rtE.textContent='실수 '+mist;midE.innerHTML=`<span>${CD().n}</span><small>${CD().tag}</small>`;
    glU.style.width=AC_+'%';grU.style.width=AR+'%';gl.classList.toggle('hot',AC_>80);gr.classList.toggle('hot',AR>80);
    pips.forEach((p,i)=>p.classList.toggle('on',i<stack));
    trU.style.width=(state==='win'?100:RES)+'%';trS.textContent='통화 해결도 '+Math.floor(state==='win'?100:RES)+'%'+(stack>=3?' · 스택 완성! K를 길게 눌러 브릿지 펄스':' · PERFECT 쿠션어 '+stack+' / 3');
    let pr='';if(state==='play'){if(stack>=3)pr='K 길게! 브릿지 펄스';else if(inP)pr='K! 지금 쿠션어로!';else if(fever>0)pr='집중 상담 타임 '+Math.ceil(fever)+'초';}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',!!pr);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(0,8,30,.4) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(sx+P.x*.12,15.6-punch*1.6+sy,11.2-punch);cam.lookAt(P.x*.1,0,.4);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[상담원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__agDbg={P,bullets,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),RP,RG,SX,get state(){return state},get call(){return call},get mist(){return mist},get AC(){return AC_},get AR(){return AR},get RES(){return RES},get stack(){return stack},get combo(){return combo},get stats(){return{chains,bestCombo,perfects,goods,pulses,claims,hits,whiffs}},set AC(v){AC_=v},set AR(v){AR=v},set stack(v){stack=v}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#141a2e"/><rect y="300" width="800" height="300" fill="#232a44"/><ellipse cx="400" cy="450" rx="150" ry="90" fill="#ffe27a22" stroke="#ffe27a" stroke-width="4"/><circle cx="90" cy="420" r="40" fill="#f2c9a8"/><rect x="62" y="450" width="56" height="80" rx="16" fill="#c83a2a"/><circle cx="710" cy="420" r="40" fill="#e6b48c"/><rect x="682" y="450" width="56" height="80" rx="16" fill="#3a4a6a"/><g><rect x="165" y="375" width="64" height="38" rx="7" fill="#7a1a12" stroke="#ff6a4a" stroke-width="3" transform="rotate(-12 197 394)"/><rect x="172" y="381" width="50" height="26" rx="4" fill="#ff6a44" transform="rotate(-12 197 394)"/><rect x="268" y="455" width="64" height="38" rx="7" fill="#7a1a12" stroke="#ff6a4a" stroke-width="3" transform="rotate(10 300 474)"/><rect x="560" y="410" width="70" height="40" rx="6" fill="#56637e"/><rect x="552" y="398" width="86" height="14" rx="7" fill="#1e2434"/><rect x="610" y="480" width="70" height="40" rx="6" fill="#56637e"/><rect x="602" y="468" width="86" height="14" rx="7" fill="#1e2434"/></g><circle cx="400" cy="450" r="62" fill="none" stroke="#6aff9a" stroke-width="6"/><rect x="446" y="426" width="50" height="30" rx="6" fill="#ffc23a" stroke="#fff0a0" stroke-width="3"/><circle cx="400" cy="450" r="24" fill="#f2c9a8"/><rect x="380" y="468" width="40" height="60" rx="12" fill="#2a3a5a"/><path d="M380 440q20-22 40 0" stroke="#222" stroke-width="7" fill="none"/><text x="150" y="330" font-size="26" fill="#ffb06a" font-family="sans-serif">환불해 주세요!</text><text x="560" y="390" font-size="26" fill="#9ad0ff" font-family="sans-serif">규정상 불가합니다</text></svg></div><div class="ic" style="--a:#ffb06a;--b:#9ad0ff"><div class="ihd"><span class="tag">3WAY CALL · 쿠션어 변환</span><h2>상담원 게임</h2></div><p class="lead">날아오는 <b>폭언 전화</b>를 쿠션 전화로!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동, 전화가 <b>링</b>에 닿기 직전 <b>K</b> = 쿠션 전화로 변환</span></li><li><i>2</i><span><b>검은 폰</b>은 변환 불가 — 피하고, <b>금빛 카드</b>는 먹으면 스택+1</span></li><li><i>3</i><span><b>PERFECT 3번</b> 후 <b>K 길게</b> = 즉시 합의</span></li><li class="w"><i>!</i><span>연속 변환 8번이면 <b>집중 상담 타임</b>! 3통화 합의하면 클리어</span></li></ul></div>`,'▶ 상담 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_agent={title:'상담원 게임',run};
})();
