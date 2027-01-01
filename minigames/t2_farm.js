/* ===== 🌾 농부 게임 — 논두렁 물꼬 트기 & 수로 배수: 마른 논 살리기 & 홍수 범람 차단 (직업별 미니게임 · 농부) =====
 * 계단식 농장. 위쪽 샘에서 내려오는 물줄기를 '물꼬(수문)'로 갈라 4개 구역의 작물에 알맞게 대 준다.
 * W A S D : 논두렁을 오간다. 진흙은 느리고, 두더지 흙무더기(붉은 링)는 피한다.
 * K       : ① 물꼬(수문) 앞 = 물길 전환 (왼쪽 → 오른쪽 → 반반)
 *           ② 밭 위(범람 위험) = 흙둑 다짐 파동 — 수위를 낮추고 한동안 범람을 막는다
 *           ③ 막힌 수로(잡초 뿌리) · 무너진 둑 앞 = 걷어내고 다져서 물길 복구
 * 4개 구역의 작물 생장을 모두 100% 풍작으로 만들면 클리어. 시간 제한 없음, 점프 키 없음.
 * 실수 = 두더지에 맞음 · 밭이 바짝 마름 · 밭이 물에 잠김 — 0~1 = S · 2~5 = A · 6~9 = B · 10+ = C */
(function(){
const X0=-12.4,X1=12.4,Z0=-9.2,Z1=7.7,TR=.4,F=10;
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const FX=[-9,-3,3,9],FZ0=.8,FZ1=6.6,FHW=2.7;
const EVAP=[1.2,3.0,1.8,3.6];
const GP=[{x:0,z:-5.2},{x:-6,z:-2.4},{x:6,z:-2.4}];
const SEGS={trunk:[[0,-8.6],[0,-5.2]],bL:[[0,-5.2],[-6,-5.2],[-6,-2.4]],bR:[[0,-5.2],[6,-5.2],[6,-2.4]],f1:[[-6,-2.4],[-9,-2.4],[-9,.5]],f2:[[-6,-2.4],[-3,-2.4],[-3,.5]],f3:[[6,-2.4],[3,-2.4],[3,.5]],f4:[[6,-2.4],[9,-2.4],[9,.5]]};
const ISSUE_SEGS=['bL','bR','f1','f2','f3','f4'];
const STN=['◀ 왼쪽','오른쪽 ▶','◀ ▶ 반반'];
const MUD=[[-4,-.6,2.2,1.3],[4.4,-1,2.2,1.3],[0,2.4,2.4,1.5],[-11,-6,1.8,1.2],[11.2,-6,1.8,1.2]];
const CSS=`#mgFa{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgFa canvas.main{display:block;width:100%;height:100%}
#mgFa .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgFa .hud b{font-size:20px;white-space:nowrap}
#mgFa .hud .mid{text-align:center;font-size:17px}
#mgFa .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgFa .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgFa .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgFa .bar.f i{background:#7ed957}


#mgFa .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgFa .msg.on{opacity:1}
#mgFa .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgFa .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgFa .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgFa .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgFa .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgFa .ov b{font-weight:800;color:#fff3b0}
#mgFa .ov .keys{font-size:15px;color:#ffe9a8}
#mgFa .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgFa .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgFa .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgFa .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgFa .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgFa .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgFa .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgFa .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgFa .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgFa .ic ul.rl li.w{border-left-color:#ff5a48}
#mgFa .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgFa .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgFa .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgFa .ov{padding:20px 16px 44px}#mgFa .ic{gap:10px;padding:26px 22px 22px}#mgFa .ic h2{font-size:34px}#mgFa .ic p.lead{font-size:18px;line-height:1.4}#mgFa .ic ul.rl{gap:6px}#mgFa .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgFa .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgFa .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgFa .ic h2{font-size:36px}#mgFa .ic ul.rl li{font-size:16px}}
#mgFa .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgFa .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgFa .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgFa .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgFa .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgFa .bar{height:5px;margin-top:2px}#mgFa .hud b{font-size:16px}}
@media (pointer:coarse){#mgFa .stick{display:block}#mgFa .btn{display:flex}}







#mgFa canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgFa .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFa .radio.on{opacity:1}
#mgFa .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgFa .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgFa .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgFa .radio{top:36px;font-size:11.5px}#mgFa canvas.map{top:34px;width:90px;height:58px}#mgFa .hud b{font-size:16px}}

#mgFa .ov{background:rgba(6,10,6,.94)}
#mgFa .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgFa .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgFa .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgFa .ic ul.rl li b{color:#ffe27a}
#mgFa .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgFa .ic p.lead{font-size:20px}#mgFa .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgFa .ic ul.rl li{font-size:16px}}
#mgFa canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgFa .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFa .fade.on{opacity:.85}
#mgFa .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgFa .bigmsg.on{opacity:1;transform:scale(1)}
#mgFa .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgFa .gauge.on{display:block}
#mgFa .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgFa .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgFa .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgFa .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgFa .msg{font-size:28px;color:#fff}
#mgFa .hud b{font-size:22px}
@media (max-width:600px){#mgFa .bigmsg{font-size:44px}}
`;
const CSS2=`#mgFa .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgFa .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #b8e07a;overflow:hidden;position:relative}#mgFa .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#4aa860,#ffe27a);text-decoration:none}
#mgFa .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#f4ffe0}
#mgFa .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgFa .chip{position:absolute;top:44px;right:10px;display:flex;flex-direction:column;align-items:stretch;gap:3px;width:min(300px,56vw);pointer-events:none;font:800 14px 'Noto Sans KR',sans-serif}
#mgFa .chip span{display:block;text-align:left;padding:4px 10px;border-radius:10px;background:#12200cdd;border:2px solid #ffffff44;color:#f4ffe0}
#mgFa .chip span.ok{border-color:#4aff8a;color:#b8ffd0;background:#0c2a14ee}#mgFa .chip span.hot{border-color:#ff7a4a;color:#ffd0b0;background:#2a140cee}#mgFa .chip span.wet{border-color:#4aa0ff;color:#c0e0ff;background:#0c1c2aee}
#mgFa .chip span b{margin-right:6px}
#mgFa .prompt{bottom:128px!important;font-size:26px!important;padding:10px 26px!important;font-weight:900!important}
#mgFa .cards{position:absolute;left:10px;right:10px;bottom:58px;display:flex;gap:6px;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#f4ffe0}
#mgFa .cards div{flex:1;min-width:0;background:#10200ccc;border:2px solid #ffffff44;border-radius:10px;padding:3px 6px}
#mgFa .cards div.dry{border-color:#ff7a4a}#mgFa .cards div.wet{border-color:#4aa0ff}#mgFa .cards div.good{border-color:#4aff8a}#mgFa .cards div.done{border-color:#ffe27a;background:#2a2a0ccc}
#mgFa .cards .mb{position:relative;height:8px;background:#000a;border-radius:4px;margin:3px 0;overflow:hidden}#mgFa .cards .mb i{position:absolute;top:0;bottom:0;left:35%;width:40%;background:#4aff8a44}#mgFa .cards .mb u{position:absolute;top:0;bottom:0;left:0;width:0;background:#4aa0ff;text-decoration:none}
#mgFa .cards .gg{height:6px;background:#000a;border-radius:3px;overflow:hidden}#mgFa .cards .gg u{display:block;height:100%;width:0;background:linear-gradient(90deg,#4aa860,#ffe27a);text-decoration:none}
#mgFa .slate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-3deg);width:min(420px,84vw);background:#1a2a0a;border:4px solid #ffe27a;border-radius:12px;color:#fff;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;z-index:30;pointer-events:none}
#mgFa .slate div{padding:20px 10px}#mgFa .slate small{display:block;font-size:15px;color:#ffe27a;margin-top:6px}
#mgFa .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#f4ffe0;background:#12200c;border:2px solid #b8e07a;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgFa .rep b{color:#ffe27a}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
function polyLen(p){let L=0;for(let i=1;i<p.length;i++)L+=hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function polyAt(p,d){for(let i=1;i<p.length;i++){const l=hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l||i===p.length-1){const f=clamp(d/(l||1),0,1);return[p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f]}d-=l}return p[p.length-1]}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFaCss')){const s=document.createElement('style');s.id='mgFaCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgFa';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x9ad0f0);scene.fog=new THREE.Fog(0x9ad0f0,40,80);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xfff4dc,0x6a7a4a,.68);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0d0,.6);sun.position.set(-8,20,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,12,9);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const flat=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndGate=()=>{noise(.07,900,3,'bandpass',.35);tone(180,90,.12,'square',.14);noise(.5,500,.7,'bandpass',.12,1400)};
  const sndTamp=()=>{tone(120,45,.3,'sine',.4);noise(.25,300,1,'lowpass',.35)};
  const sndFix=()=>{tone(330,330,.1,'triangle',.12);tone(440,440,.1,'triangle',.12,.1);tone(660,660,.2,'triangle',.12,.2)};
  const sndHit=()=>{tone(150,60,.35,'sawtooth',.2);noise(.2,500,1,'lowpass',.3)};
  const sndFlood=()=>{noise(.8,600,.6,'bandpass',.3,200);tone(200,80,.5,'sine',.2)};
  const sndWilt=()=>{tone(300,120,.6,'sawtooth',.12);tone(220,90,.6,'sawtooth',.1,.15)};
  const sndWarnS=()=>{tone(880,880,.08,'square',.05);tone(880,880,.08,'square',.05,.12)};
  const sndFrog=()=>{tone(180,260,.1,'square',.07);tone(160,240,.1,'square',.07,.14)};
  const sndGrow=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,f,.4,'sine',.1,i*.08))};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*140));for(let i=0;i<24;i++)setTimeout(()=>noise(.06,rnd(1200,3400),1,'bandpass',.1),500+i*90)};
  let humT=0,frogT=4;function amb(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=.9;noise(.8,rnd(900,1800),1.5,'bandpass',.04,rnd(500,1200))}frogT-=dt;if(frogT<=0){frogT=rnd(3,7);sndFrog()}}

  /* ---- 농장 ---- */
  const grassT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#7ab04a';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba('+(70+Math.random()*50|0)+','+(130+Math.random()*60|0)+',60,.4)';g.fillRect(Math.random()*w,Math.random()*h,rnd(2,6),rnd(2,6))}});grassT.wrapS=grassT.wrapT=THREE.RepeatWrapping;grassT.repeat.set(6,5);
  flat(new THREE.PlaneGeometry(36,28),M(0xffffff,{map:grassT}),0,-.01,-1);
  /* 둘레 풍경: 산 · 논밭 조각 · 울타리 · 꽃 · 헛간 · 풍차 · 볏짚 · 허수아비 · 구름 */
  {const cone=(r,h,c,x,y,z,seg)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||7),M(c));m.position.set(x,y,z);scene.add(m);return m};
    flat(new THREE.PlaneGeometry(110,80),M(0x6e9e42),0,-.06,-10);
    [[-26,0x7aa0a8,9],[-12,0x6a94a0,12],[3,0x7aa0a8,8],[17,0x6a94a0,11],[30,0x7aa0a8,9]].forEach(([x,c,h],i)=>{cone(h*1.15,h,c,x,h/2-.4,-31-(i%2)*3,6);cone(h*.3,h*.26,0xf4f8ff,x,h*.87-.4,-31-(i%2)*3,6)});
    const patch=(c1,c2)=>canvasTex(128,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let y=6;y<h;y+=18)g.fillRect(0,y,w,8);g.strokeStyle='#8a6a44';g.lineWidth=8;g.strokeRect(0,0,w,h)});
    [[-22,-6,'#c8b44a','#e0cc62'],[-22,3,'#5a9a3a','#74b44c'],[22,-6,'#5a9a3a','#74b44c'],[22,3,'#c8b44a','#e0cc62'],[-23,11.5,'#a87a4a','#8a5e36'],[23,11.5,'#a87a4a','#8a5e36']].forEach(([x,z,a,b])=>flat(new THREE.PlaneGeometry(8,7.4),M(0xffffff,{map:patch(a,b)}),x,.02,z));
    {const dirt=M(0xc8a878);for(const s of[-1,1])flat(new THREE.PlaneGeometry(1.5,24),dirt,s*16.4,.012,0);flat(new THREE.PlaneGeometry(34,1.4),dirt,0,.014,9.6)}
    const wood=M(0x9a6a3a);for(const s of[-1,1]){for(let z=-10;z<=8;z+=1.5)BX(.18,.9,.18,wood,s*15.4,.45,z);BX(.09,.12,18,wood,s*15.4,.72,-1);BX(.09,.12,18,wood,s*15.4,.4,-1)}
    for(let i=0;i<150;i++){const side=i%3,x=side===0?-13.8-(i*.37)%1.3:side===1?13.8+(i*.41)%1.3:-15+(i*2.71)%30,z=side===2?10.6+(i*.53)%1.8:-2+(i*1.93)%10;BX(.06,.24,.06,M(0x3a8a3a),x,.12,z);SPH(.13,M([0xff7a9a,0xffd447,0xffffff,0xc89aff,0xff9a4a][i%5]),x,.28,z)}
    {const x=12.5,z=-11;BX(4,2.6,3,M(0xb8443a),x,1.3,z);const r=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.1,4.4,3),M(0x6a3a30));r.rotation.z=Math.PI/2;r.position.set(x,3.2,z);r.scale.x=.7;scene.add(r);BX(1.2,1.7,.1,M(0x6a2a24),x,.85,z+1.52);for(const dx of[-1.3,1.3])BX(.7,.7,.1,M(0xf4ecd8),x+dx,1.7,z+1.52)}
    {const x=-13.5,z=-12;CY(.6,1.1,4.6,M(0xe8e0d0),x,2.3,z,null,10);cone(.85,.9,0x8a4a3a,x,5.0,z,10);const hub=new THREE.Group();hub.position.set(x,4.3,z+1.05);hub.rotation.z=.35;scene.add(hub);for(let k=0;k<4;k++){const a=new THREE.Group();a.rotation.z=k*Math.PI/2;hub.add(a);BX(.12,2.6,.08,wood,0,1.3,0,a);BX(.7,1.8,.05,M(0xf4f0e4),.38,1.6,0,a)}SPH(.25,M(0x5a3a1c),0,0,.1,hub)}
    for(const [x,z] of[[-14,5],[-14.2,6.6],[14,4.4],[14.3,6.2],[14,5.4]]){const h=CY(.75,.75,1,M(0xe0bc50),x,.5,z,null,14);h.rotation.z=Math.PI/2;CY(.5,.5,1.04,M(0xc8a040),x,.5,z,null,14).rotation.z=Math.PI/2}
    {const x=-13.6,z=1;BX(.14,2.2,.14,wood,x,1.1,z);BX(1.7,.12,.12,wood,x,1.55,z);BX(.8,.8,.35,M(0x4a7ac8),x,1.4,z);SPH(.33,M(0xf0d8a8),x,2.15,z);cone(.66,.45,0xd8a840,x,2.55,z,14);for(const s of[-1,1])cone(.16,.4,0xe0bc50,x+s*.9,1.55,z,6).rotation.z=s*Math.PI/2}
    for(let i=0;i<9;i++){const x=-18+i*4.6+(i%2),z=-14-(i%3)*1.5;if(Math.abs(x)<4)continue;CY(.2,.26,1.3,M(0x7a5232),x,.65,z,null,8);SPH(1.2,M(i%2?0x4a9a44:0x5aac4e),x,2.1,z);SPH(.8,M(0x68b85a),x+.6,2.8,z+.2)}
    for(const [x,y,z] of[[-18,11,-34],[-2,13,-36],[14,10,-34],[26,12,-32]])for(const [dx,r] of[[0,1.7],[1.8,1.2],[-1.8,1.1]]){const m=SPH(r,MB(0xffffff),x+dx,y,z);m.scale.y=r*.55}
    for(const [x,z] of[[-.9,-7.6],[1,-9.3]]){SPH(.28,M(0xffffff),x,1.12,z).scale.z=.42;SPH(.17,M(0xffffff),x+.28,1.38,z);cone(.07,.2,0xf0a030,x+.5,1.37,z,6).rotation.z=-Math.PI/2}}
  /* 위쪽 계단 단 */
  BX(30,.7,6.6,M(0x8a6a44),0,.35,-6.2);BX(30,.15,6.7,M(0x6aa040),0,.74,-6.2);for(let i=0;i<20;i++)BX(1.4,.65,.14,M(0x8a8a82),-14+i*1.5,.33,-2.95);
  /* 샘(수원) */
  const pond=CY(2.4,2.6,.2,MB(0x4a9ae0,{transparent:true,opacity:.9}),0,.85,-8.5,scene,24);CY(2.6,2.8,.35,M(0x8a8a82),0,.8,-8.5,scene,24).scale.y=.7;pond.position.y=.9;
  for(let i=0;i<10;i++){const a=i/10*6.283;SPH(.35,M(0x9a9a92),Math.cos(a)*2.7,1,-8.5+Math.sin(a)*2.7)}
  const lily=[[-.8,.3],[.9,-.4],[.2,.9]].map(p=>{const m=flat(new THREE.CircleGeometry(.35,10),MB(0x3a9a4a),p[0],1.02,-8.5+p[1]);return m});
  /* 밭 */
  const FIELD=[];
  for(let i=0;i<4;i++){const x=FX[i];const g=new THREE.Group();scene.add(g);
    BX(FHW*2+.6,.3,FZ1-FZ0+.6,M(0x6a4a2a),x,.1,(FZ0+FZ1)/2,g);
    const soil=new THREE.Mesh(UB,new THREE.MeshLambertMaterial({color:0xa67c52}));soil.scale.set(FHW*2,.14,FZ1-FZ0);soil.position.set(x,.26,(FZ0+FZ1)/2);g.add(soil);
    const wat=flat(new THREE.PlaneGeometry(FHW*2,FZ1-FZ0),new THREE.MeshBasicMaterial({color:0x4a9ae0,transparent:true,opacity:0,depthWrite:false}),x,.36,(FZ0+FZ1)/2,g);
    const plants=[],mat=new THREE.MeshLambertMaterial({color:0x4aa840});
    for(let r=0;r<4;r++){BX(FHW*2-.4,.06,.18,M(0x5a3a1c),x,.35,FZ0+.9+r*1.45,g);for(let c=0;c<5;c++){const pg=new THREE.Group();pg.position.set(x-FHW+.7+c*((FHW*2-1.4)/4),.36,FZ0+.9+r*1.45);const cone=new THREE.Mesh(new THREE.ConeGeometry(.28,.9,6),mat);cone.position.y=.45;pg.add(cone);const cone2=new THREE.Mesh(new THREE.ConeGeometry(.2,.7,5),mat);cone2.position.set(.15,.35,.1);cone2.rotation.z=-.4;pg.add(cone2);g.add(pg);plants.push(pg)}}
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,80,(c,w,h)=>{c.fillStyle='rgba(30,20,8,.85)';c.fillRect(0,0,w,h);c.strokeStyle='#ffe27a';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#ffe27a';c.font='bold 44px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText((i+1)+'구역',w/2,56)}),transparent:true}));lab.rotation.x=-Math.PI/2;lab.position.set(x,.4,FZ1+.25);g.add(lab);
    const icon=new THREE.Sprite(new THREE.SpriteMaterial({map:null,transparent:true,depthTest:false}));icon.scale.set(1.5,1.5,1);icon.position.set(x,3.1,3.7);icon.renderOrder=9;icon.visible=false;scene.add(icon);
    const ring=flat(new THREE.RingGeometry(FHW-.1,FHW+.1,4),MA(0x4aa0ff,.0),x,.42,(FZ0+FZ1)/2,g);ring.rotation.z=Math.PI/4;ring.scale.set(1.05,(FZ1-FZ0)/(FHW*2)*1.0,1);
    FIELD.push({x,soil,wat,plants,mat,icon,ring,m:[25,40,30,45][i],g:0,lev:0,done:false,evT:0,dryT:0,wetT:0,glow:0})}
  const iconTex=(txt,col)=>canvasTex(128,128,(g,w,h)=>{g.fillStyle='rgba(20,14,6,.85)';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle=col;g.lineWidth=7;g.stroke();g.font='64px sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(txt,64,86)});
  const ICON={dry:iconTex('💧','#ff7a4a'),wet:iconTex('🌊','#4aa0ff'),ok:iconTex('🌱','#4aff8a')};
  /* 수로 */
  const SEGV={};
  Object.keys(SEGS).forEach(k=>{const pts=SEGS[k],len=polyLen(pts);const wmat=new THREE.MeshBasicMaterial({color:0x4ab0ff,transparent:true,opacity:.1,depthWrite:false});const y=k==='trunk'||k==='bL'||k==='bR'?.78:.3;
    for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=hyp(b[0]-a[0],b[1]-a[1]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,rot=Math.atan2(b[0]-a[0],b[1]-a[1]);const tr=BX(.95,.12,l+.95,M(0x5a5048),cx,y,cz);tr.rotation.y=rot;const w=BX(.62,.04,l+.6,wmat,cx,y+.09,cz);w.rotation.y=rot}
    const dashes=[];const n=Math.max(3,Math.floor(len/1.1));for(let i=0;i<n;i++){const d=new THREE.Mesh(UB,MB(0xdff4ff,{transparent:true,opacity:.85}));d.scale.set(.2,.03,.4);d.visible=false;d.renderOrder=3;scene.add(d);dashes.push(d)}
    SEGV[k]={pts,len,wmat,dashes,y,flow:0,vis:0,issue:null,mid:polyAt(pts,len*.5)}});
  /* 물꼬(수문) */
  const GATE=[];
  GP.forEach((p,i)=>{const g=new THREE.Group();g.position.set(p.x,i===0?.78:.3,p.z);scene.add(g);BX(1.7,.5,1.2,M(0x8a6a3a),0,.3,0,g);BX(.2,1.2,.2,M(0x5a3a1c),-.7,.9,0,g);BX(.2,1.2,.2,M(0x5a3a1c),.7,.9,0,g);const gate=BX(1.2,.7,.12,M(0xb08a4a),0,.75,0,g);const lever=new THREE.Group();lever.position.set(0,1.15,.4);g.add(lever);CY(.06,.06,1.0,M(0x7a4a22),0,.5,0,lever,6);SPH(.18,M(0xd04a3a),0,1.02,0,lever);
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.8),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));sg.position.set(0,2.7,0);sg.rotation.x=-.9;g.add(sg);
    const ring=flat(new THREE.RingGeometry(1.7,1.9,32),MA(0xffe27a,.35),p.x,(i===0?.82:.34),p.z);
    GATE.push({g,lever,sg,ring,st:2,drawn:-1,name:['A','B','C'][i]})});
  function drawSign(gt){if(gt.drawn===gt.st)return;gt.drawn=gt.st;gt.sg.material.map=canvasTex(256,80,(c,w,h)=>{c.fillStyle='rgba(30,20,8,.9)';c.fillRect(0,0,w,h);c.strokeStyle='#ffe27a';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#ffe27a';c.font='bold 36px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText('물꼬 '+gt.name+' '+STN[gt.st],w/2,54)});gt.sg.material.needsUpdate=true}
  /* 장식 */
  const barn=new THREE.Group();barn.position.set(-12,.78,-7);scene.add(barn);BX(3,2.2,2.6,M(0xb04a3a),0,1.1,0,barn);const roof=BX(3.4,.3,3,M(0x6a3a2a),0,2.4,0,barn);roof.rotation.z=.0;BX(1,1.3,.1,M(0xe8d0a0),0,.7,1.32,barn);
  [[11.5,-7],[-12.5,3],[12.4,3],[-13,-2]].forEach(p=>{CY(.2,.3,1.4,M(0x6a4a2a),p[0],.7,p[1],scene,6);SPH(1.1,M(0x3a8a3a),p[0],2.1,p[1])});
  for(let i=0;i<16;i++)BX(.12,.8,.12,M(0x8a6a3a),-12+i*1.6,.4,7.5);BX(26,.1,.1,M(0x8a6a3a),0,.65,7.5);
  const scare=new THREE.Group();scare.position.set(-12,0,5.5);scene.add(scare);CY(.05,.05,1.9,M(0x6a4a2a),0,.95,0,scare,6);BX(1.3,.08,.08,M(0x6a4a2a),0,1.5,0,scare);SPH(.3,M(0xe8c070),0,1.95,0,scare);CY(.4,.4,.05,M(0xd8b050),0,2.15,0,scare,10);
  /* 개구리(장식) */
  const frogs=[];for(let i=0;i<3;i++){const g=new THREE.Group();SPH(.22,M(0x4aa840),0,.2,0,g).scale.set(.26,.18,.3);SPH(.07,M(0xffffff),-.1,.35,.1,g);SPH(.07,M(0xffffff),.1,.35,.1,g);scene.add(g);frogs.push({g,x:[-1.8,5.2,-7.5][i],z:[-4.2,-3.7,-4][i],t:rnd(0,3)})}
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};
  /* 진흙 */
  MUD.forEach(m=>{const e=flat(new THREE.CircleGeometry(1,20),MB(0x5a3a22,{transparent:true,opacity:.75}),m[0],.05,m[1]);e.scale.set(m[2],m[3],1);e.rotation.z=0;e.rotation.x=-Math.PI/2});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  let meP=person({male,age:Math.max(26,Math.min(55,SS.age||38)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'농부',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x4a6a3a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  CY(.62,.62,.05,M(0xe8c868),0,1.9,0,tG,16);CY(.3,.34,.2,M(0xe8c868),0,2.0,0,tG,12);
  /* ---- 효과 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const waveM=flat(new THREE.RingGeometry(.9,1,48),MA(0xc89a5a,.9),0,.3,0);waveM.visible=false;let waveT=0;
  function wave(x,z,col){waveT=.7;waveM.material.color.setHex(col);waveM.position.set(x,.3,z);waveM.visible=true}
  const exMark=()=>{const t=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#e0302a';g.beginPath();g.arc(32,32,28,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.font='bold 42px sans-serif';g.textAlign='center';g.fillText('!',32,46)});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));sp.scale.set(1.0,1.0,1);sp.renderOrder=9;scene.add(sp);return sp};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const cards=document.createElement('div');cards.className='cards';cards.innerHTML=[0,1,2,3].map(i=>`<div><span>${i+1}구역</span> <span class="pc"></span><div class="mb"><i></i><u></u></div><div class="gg"><u></u></div></div>`).join('');wrap.appendChild(cards);
  const cardE=[...cards.children].map(c=>({c,pc:c.querySelector('.pc'),mu:c.querySelector('.mb u'),gu:c.querySelector('.gg u')}));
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
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?78:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:-2.8,vx:0,vz:0,hd:Math.PI,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,wt=0,issueT=10,moleT=9,tampCd=0,gateCd=0,mud=1,gateCount=0,tamps=0,fixes=0,molesHit=0,wilts=0,floods=0;
  const MOLES=[],ISSUES=[];
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🌾<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#1a2a0acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#1a2a0acc';wrap.querySelectorAll('.ov,.slate').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#1a2a0acc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const spd=()=>hyp(P.vx,P.vz);
  const stageNow=()=>{const m=FIELD.reduce((a,f)=>a+f.g,0)/4;return Math.min(3,Math.floor(m/25))};

  /* ---- 물 흐름 ---- */
  const share=s=>s===0?[1,0]:s===1?[0,1]:[.5,.5];
  const fac=k=>{const is=SEGV[k].issue;return !is?1:is.type==='weed'?0:.45};
  function computeFlow(){const s1=share(GATE[0].st),s2=share(GATE[1].st),s3=share(GATE[2].st);
    const L=F*s1[0]*fac('bL'),R=F*s1[1]*fac('bR');
    const f=[L*s2[0]*fac('f1'),L*s2[1]*fac('f2'),R*s3[0]*fac('f3'),R*s3[1]*fac('f4')];
    SEGV.trunk.flow=F;SEGV.bL.flow=L;SEGV.bR.flow=R;SEGV.f1.flow=f[0];SEGV.f2.flow=f[1];SEGV.f3.flow=f[2];SEGV.f4.flow=f[3];return f}
  /* ---- 사건(막힘/무너짐), 두더지 ---- */
  function spawnIssue(){const free=ISSUE_SEGS.filter(k=>!SEGV[k].issue);if(!free.length)return;
    const k=free[Math.floor(Math.random()*free.length)],type=Math.random()<.55?'weed':'leak';const pos=SEGV[k].mid;
    const mark=exMark();mark.position.set(pos[0],2.4,pos[1]);const ring=flat(new THREE.RingGeometry(1.2,1.34,32),MA(0xff3a2a,.8),pos[0],SEGV[k].y+.14,pos[1]);
    const obj=new THREE.Group();obj.position.set(pos[0],SEGV[k].y+.1,pos[1]);scene.add(obj);
    if(type==='weed'){for(let i=0;i<7;i++){const w=new THREE.Mesh(new THREE.ConeGeometry(.12,rnd(.7,1.1),5),M(0x2a8a2a));w.position.set(rnd(-.45,.45),.4,rnd(-.45,.45));w.rotation.z=rnd(-.5,.5);obj.add(w)}}
    else{for(let i=0;i<6;i++)SPH(rnd(.16,.28),M(0x8a6a44),rnd(-.5,.5),.15,rnd(-.5,.5),obj);flat(new THREE.CircleGeometry(.9,16),MB(0x4ab0ff,{transparent:true,opacity:.55}),0,.05,0,obj)}
    SEGV[k].issue={type,mark,ring,obj,k,x:pos[0],z:pos[1]};ISSUES.push(SEGV[k].issue);sndWarnS();say(type==='weed'?'🌿 수로가 잡초 뿌리로 막혔어요! 가까이 가서 K':'💥 둑이 무너져 물이 새요! 가까이 가서 K',2.6)}
  function clearIssue(is){scene.remove(is.mark);scene.remove(is.ring);scene.remove(is.obj);SEGV[is.k].issue=null;const i=ISSUES.indexOf(is);if(i>=0)ISSUES.splice(i,1)}
  function spawnMole(){const q={x:clamp(P.x+P.vx*.8+rnd(-2.2,2.2),X0+1,X1-1),z:clamp(P.z+P.vz*.8+rnd(-2.2,2.2),Z0+2,Z1-1)};const r=1.0,T=1.4;
    const ring=flat(new THREE.RingGeometry(r-.12,r,28),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}),q.x,.43,q.z);const mound=SPH(.5,M(0x6a4a2a),q.x,.3,q.z);mound.scale.y=.45;const mole=new THREE.Group();mole.position.set(q.x,.2,q.z);SPH(.34,M(0x5a4a44),0,.3,0,mole);SPH(.1,M(0xf0a0a0),0,.3,.32,mole);scene.add(mole);mole.visible=false;
    MOLES.push({x:q.x,z:q.z,r,T,t:0,ring,mound,mole});sndWarnS()}
  /* ---- 사건 처리 ---- */
  function hurt(why){if(P.stun>0||inv>0)return;inv=1.6;P.stun=.45;P.vx*=.2;P.vz*=.2;mist++;fadeDmg=.6;shake=.3;sndHit();say(why+' (실수 +1)',1.8)}
  function kdown(){if(state!=='play')return;gestT=.5;P.kick=.3;
    let best=null,bd=1e9,type='';
    ISSUES.forEach(is=>{const d=hyp(P.x-is.x,P.z-is.z);if(d<2.4&&d<bd){best=is;bd=d;type='issue'}});
    if(!best)GATE.forEach((gt,i)=>{const d=hyp(P.x-GP[i].x,P.z-GP[i].z);if(d<2.1&&d<bd){best=i;bd=d;type='gate'}});
    if(type==='issue'){const is=best;wave(is.x,is.z,0xc89a5a);sndTamp();sndFix();spk(is.x,.6,is.z,12,[0x8a6a44,0x4ab0ff,0xffffff],3);fixes++;say(is.type==='weed'?'🌿 뿌리를 걷어내 물길이 뚫렸어요!':'🧱 둑을 다져서 새는 물을 막았어요!',2);clearIssue(is);return}
    if(type==='gate'){const gt=GATE[best];gt.st=(gt.st+1)%3;gateCount++;drawSign(gt);sndGate();wave(GP[best].x,GP[best].z,0x4ab0ff);spk(GP[best].x,.9,GP[best].z,8,[0x4ab0ff,0xffffff],2.5);say('철컥! 물꼬 '+gt.name+' → '+STN[gt.st],1.6);return}
    /* 밭 위: 둑 다지기 */
    const fi=FIELD.findIndex(f=>Math.abs(P.x-f.x)<FHW+.6&&P.z>FZ0-.8&&P.z<FZ1+1.2);
    if(fi>=0){if(tampCd>0){say('조금만 있다가 다시 다져요',1);return}tampCd=1.1;const f=FIELD[fi];tamps++;sndTamp();wave(P.x,P.z,0xc89a5a);spk(P.x,.5,P.z,14,[0x8a6a44,0xc89a5a],3);const hi=f.m>70;f.m=Math.max(10,f.m-(hi?15:0));f.lev=hi?8:4;shout(hi?'🪨 흙둑 다짐! 수위 안정':'🪨 둑을 단단히 다졌어요',1.2);return}
    wave(P.x,P.z,0x9a9a9a);say('물꼬 앞 · 밭 위 · 막힌 수로/무너진 둑 앞에서 K!',1.6)}
  function startGame(){mist=0;clock=0;end=null;wt=0;issueT=12;moleT=10;tampCd=0;gateCd=0;gateCount=0;tamps=0;fixes=0;molesHit=0;wilts=0;floods=0;inv=0;P.x=0;P.z=-2.8;P.vx=P.vz=0;P.hd=Math.PI;P.stun=0;
    FIELD.forEach((f,i)=>{f.m=[25,40,30,45][i];f.g=0;f.lev=0;f.done=false;f.evT=0;f.dryT=0;f.wetT=0});
    GATE.forEach(gt=>{gt.st=2;gt.drawn=-1;drawSign(gt)});
    ISSUES.slice().forEach(clearIssue);MOLES.splice(0).forEach(m=>{scene.remove(m.ring);scene.remove(m.mound);scene.remove(m.mole)});
    fx.splice(0).forEach(f=>scene.remove(f.m));wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('🌾 물꼬(수문)에서 K로 물길을 바꿔 4개 구역 작물을 키워요!',3.6)}
  function finish(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,gates:gateCount,tamps,fixes,wilts,floods,moles:molesHit,time:Math.round(clock)}};flashA=.8;shout('🌾 대풍작이다!',3.6);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>🌾 4개 구역 모두 풍작!<small>물길의 달인 · 수확 완료</small></div>';wrap.appendChild(sl);setTimeout(sndWin,300);
    setTimeout(()=>{sl.remove();overlay(`<h2>🌾 대풍작!</h2><p>메마르던 논밭마다 푸른 벼와 채소가 가득 자랐다. 올해 농사는 대성공이다!</p><div class="rep"><b>영농 보고서</b><br>물꼬 전환 ${gateCount} · 둑 다지기 ${tamps} · 수로 복구 ${fixes}<br>마름 ${wilts} · 범람 ${floods} · 두더지 ${molesHit} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffe27a">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},3800)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);waveT=Math.max(0,waveT-dt);inv=Math.max(0,inv-dt);tampCd=Math.max(0,tampCd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    amb(dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('🌾 농사 시작!',1.2)}}
    if(state==='play'||state==='win'){if(state==='play'){clock+=dt;wt+=dt}stepMove(dt);if(state==='play'){stepFields(dt);stepEvents(dt)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];mud=MUD.some(m=>{const dx=(P.x-m[0])/m[2],dz=(P.z-m[1])/m[3];return dx*dx+dz*dz<1})?.5:1;const mx=P.stun>0?0:5.2*mud;P.vx+=(ix*mx-P.vx)*Math.min(1,dt*9);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*9);
    if(L>.15&&mx>0&&P.kick<=0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x=clamp(P.x+P.vx*dt,X0+TR,X1-TR);P.z=clamp(P.z+P.vz*dt,Z0+TR,Z1-TR);P.stun=Math.max(0,P.stun-dt)}
  function stepFields(dt){const fl=computeFlow();const sg=stageNow();
    FIELD.forEach((f,i)=>{if(f.done)return;f.evT=Math.max(0,f.evT-dt);f.lev=Math.max(0,f.lev-dt);
      f.m+=(fl[i]-EVAP[i]*(1+.1*sg))*dt;
      if(f.m>=100){if(f.lev>0){f.m=96}else if(f.evT<=0){f.evT=3;floods++;mist++;f.g=Math.max(0,f.g-12);f.m=78;fadeDmg=.5;shake=.3;sndFlood();say('🌊 '+(i+1)+'구역이 물에 잠겼어요! 작물이 상했어요 (실수 +1)',2.4);spk(f.x,.8,3.7,20,[0x4ab0ff,0xffffff],4)}else f.m=90}
      else if(f.m<=0){f.m=0;if(f.evT<=0){f.evT=3;wilts++;mist++;f.g=Math.max(0,f.g-12);f.m=22;fadeDmg=.5;sndWilt();say('🥀 '+(i+1)+'구역이 바짝 말랐어요! 작물이 시들었어요 (실수 +1)',2.4);spk(f.x,.8,3.7,14,[0xa67c52,0xe8c870],3)}}
      const rate=f.m>=35&&f.m<=75?4.0:(f.m>=20&&f.m<35)||(f.m>75&&f.m<=85)?1.8:0;f.g=Math.min(100,f.g+rate*dt);f.glow=rate>=4?1:0;
      if(f.g>=100&&!f.done){f.done=true;sndGrow();shout('🌾 '+(i+1)+'구역 풍작!',1.6);spk(f.x,1.4,3.7,24,[0xffe27a,0x9aff7a,0xffffff],4,3)}});
    if(FIELD.every(f=>f.done))finish()}
  function stepEvents(dt){const sg=stageNow();
    issueT-=dt;if(issueT<=0){issueT=rnd(.85,1.2)*[16,13,11,9][sg];spawnIssue()}
    moleT-=dt;if(moleT<=0){moleT=rnd(.85,1.2)*[12,10,8,7][sg];spawnMole()}
    for(let i=MOLES.length-1;i>=0;i--){const m=MOLES[i];m.t+=dt;m.ring.material.opacity=.4+.5*Math.abs(Math.sin(m.t*12));if(m.t>=m.T-.15)m.mole.visible=true;
      if(m.t>=m.T){if(hyp(P.x-m.x,P.z-m.z)<m.r){molesHit++;hurt('두더지가 튀어나왔어요')}spk(m.x,.5,m.z,8,[0x8a6a44,0x5a3a22],2.5);scene.remove(m.ring);scene.remove(m.mound);scene.remove(m.mole);MOLES.splice(i,1)}}}

  /* ---- 그리기 ---- */
  const tmpA=new THREE.Color(),tmpB=new THREE.Color();
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;meShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'lift':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    /* 물길 */
    const fl=state==='ready'?[0,0,0,0]:computeFlow();
    Object.keys(SEGV).forEach(k=>{const s=SEGV[k];s.vis+=(s.flow-s.vis)*.08;s.wmat.opacity=s.vis>.3?.7:.08;const n=s.dashes.length;s.dashes.forEach((d,i)=>{if(s.vis<.3||state==='ready'){d.visible=false;return}const dd=((t*3.2+i*(s.len/n))%s.len),p=polyAt(s.pts,dd);d.visible=true;d.position.set(p[0],s.y+.13,p[1]);d.material.opacity=clamp(s.vis/4,.2,.9);d.scale.set(.2,.03,.1+.3*clamp(s.vis/6,0,1))})});
    GATE.forEach((gt,i)=>{drawSign(gt);gt.lever.rotation.z=(gt.st===0?-.7:gt.st===1?.7:0);gt.ring.material.opacity=hyp(P.x-GP[i].x,P.z-GP[i].z)<2.1?.7:.25;gt.sg.lookAt(cam.position)});
    ISSUES.forEach(is=>{is.mark.position.set(is.x,2.5+Math.sin(t*8)*.12,is.z);is.mark.scale.setScalar(1+.15*Math.abs(Math.sin(t*9)));is.ring.material.opacity=.4+.4*Math.abs(Math.sin(t*7))});
    /* 밭 */
    FIELD.forEach((f,i)=>{const w=clamp(f.m/100,0,1);tmpA.setHex(0xb88a58);tmpB.setHex(0x3a2418);f.soil.material.color.copy(tmpA.lerp(tmpB,clamp(f.m/70,0,1)));
      f.wat.material.opacity=f.m>82?clamp((f.m-82)/18,0,1)*.6:0;
      const grow=.28+.95*(f.g/100);const col=f.m<15?0xb8a040:f.m>88?0x3a9a8a:f.g>=100?0x7ad040:0x4aa840;f.mat.color.setHex(col);
      f.plants.forEach((p,k)=>{p.scale.setScalar(grow);p.rotation.z=Math.sin(t*2+k)*.04;if(f.done)p.position.y=.36+Math.abs(Math.sin(t*3+k))*.05});
      const st=f.done?'done':f.m<20?'dry':f.m>82?'wet':(f.m>=35&&f.m<=75)?'good':'';
      f.icon.visible=!f.done&&(f.m<20||f.m>82||(f.glow&&Math.sin(t*3)>.9));f.icon.material.map=f.m<20?ICON.dry:f.m>82?ICON.wet:ICON.ok;f.icon.material.needsUpdate=true;f.icon.position.y=3.1+Math.sin(t*5)*.12;
      f.ring.material.opacity=f.lev>0?.5:0;
      const c=cardE[i];c.c.className=st;c.pc.textContent=f.done?'🌾 풍작!':'생장 '+Math.floor(f.g)+'%';c.mu.style.width=clamp(f.m,0,100)+'%';c.mu.style.background=f.m<20?'#ff7a4a':f.m>82?'#4aa0ff':'#4aff8a';c.gu.style.width=f.g+'%'});
    frogs.forEach((fr,i)=>{fr.t+=.016;const jump=Math.max(0,Math.sin(fr.t*2.4+i)),hop=jump>.9?Math.sin((jump-.9)*31)*.5:0;fr.g.position.set(fr.x,SEGV.trunk.y*0+(i===1?.8:.3)+hop*.4,fr.z)});
    lily.forEach((l,i)=>{l.rotation.z=t*.2+i});
    waveM.visible=waveT>0;if(waveT>0){const f=1-waveT/.7;waveM.scale.setScalar(.5+f*3.5);waveM.material.opacity=(1-f)*.9}
    /* HUD */
    const mean=FIELD.reduce((a,f)=>a+f.g,0)/4;
    hpE.textContent='🌾 풍작 '+FIELD.filter(f=>f.done).length+' / 4';rtE.textContent='실수 '+mist;midE.innerHTML=`<span>논두렁 물꼬 트기</span><small>물꼬 전환 ${gateCount}</small>`;
    scU.style.width=(state==='win'?100:mean)+'%';scS.textContent='농장 전체 생장 '+Math.floor(state==='win'?100:mean)+'% · 초록 구간(수분 35~75)에서 자라요';
    let ch='',pr='',hot=false;
    if(state==='play'){
      FIELD.forEach((f,i)=>{if(f.done)return;if(f.m<20)ch+=`<span class="hot"><b>💧</b>${i+1}구역 목말라요! 물꼬를 돌려 물을 보내요</span>`;else if(f.m>82)ch+=`<span class="wet"><b>🌊</b>${i+1}구역 범람 위험! 밭 위에서 K(둑 다지기)</span>`});
      ISSUES.forEach(is=>{ch+=`<span class="hot"><b>${is.type==='weed'?'🌿':'💥'}</b>${is.type==='weed'?'수로 막힘':'둑 무너짐'}! 붉은 느낌표로 가서 K</span>`});
      if(!ch)ch+=`<span class="ok"><b>✅</b>순조로워요! 초록 구간을 유지하세요<small></small></span>`;
      const is=ISSUES.find(is=>hyp(P.x-is.x,P.z-is.z)<2.4);
      if(is){pr='K! '+(is.type==='weed'?'뿌리 걷어내기':'둑 보수');hot=true}
      else{const gi=GP.findIndex(p=>hyp(P.x-p.x,P.z-p.z)<2.1);if(gi>=0){const gt=GATE[gi];pr='K! 물꼬 '+gt.name+' 전환 ('+STN[gt.st]+' → '+STN[(gt.st+1)%3]+')';hot=true}
      else{const fi=FIELD.findIndex(f=>Math.abs(P.x-f.x)<FHW+.6&&P.z>FZ0-.8&&P.z<FZ1+1.2);if(fi>=0&&!FIELD[fi].done){pr=FIELD[fi].m>70?'K! 흙둑 다지기 (수위 낮추기)':'K! 둑 다지기';hot=FIELD[fi].m>70}}}}
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',hot);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(20,40,0,.3) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(P.x*.05+sx,19.5+sy,13.8);cam.lookAt(P.x*.04,0,-.6);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[농부 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__faDbg={P,FIELD,GATE,GP,SEGV,ISSUES,MOLES,keys,joy,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),computeFlow,spawnIssue,spawnMole,EVAP,get state(){return state},get mist(){return mist},get stage(){return stageNow()},get stats(){return{gateCount,tamps,fixes,wilts,floods,molesHit}},get wt(){return wt}};
  rdFont();
  overlay(`<h2 class="howh">🌾 물꼬 트는 날</h2><p>가뭄 끝에 물이 내려온다.<br>네 논 모두 풍작을 만들어라!</p><p>W A S D 논두렁 걷기 · K 물길 바꾸기 / 둑 고치기<br>넘쳐도 안 된다. 두더지는 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_farm={title:'농부 게임',run};
})();
