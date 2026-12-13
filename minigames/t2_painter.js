/* ===== 🎨 화가 게임 — 그림 속 세계로의 잠입: 붓으로 길 그리기 & 추상 몬스터 봉인 (직업별 미니게임 · 화가·사진작가 3→4단계) =====
 * 3D 게임(아틀리에 위에서 내려다본 시점). 주인공은 인생 마을 캐릭터(생김새 그대로)가 베레모를 쓰고 마법 붓을 든다. 시간 제한 없음.
 * 바닥은 흑백 목탄 스케치. 안전한 색칠 구역에서 흑백 구역으로 나가면 붓길(물감 선)이 그려진다. 안전 구역으로 돌아와 영역을 둘러싸면 'K = 봉인'!
 * 봉인한 영역은 명화(해바라기·별이 빛나는 밤·수련)로 채색되고 갇힌 괴물은 꽃·나비로 정화된다. 한 번에 3마리 이상 = 걸작 봉인!
 * 괴물이 그리는 중인 붓길이나 나를 건드리면 붓길이 끊겨 출발점으로 튕겨난다(실수). 위기엔 K = 색채 파동(물감 충전 소모).
 * 중앙의 입체파 왜곡 코어를 작은 고리 안에 가두면 명화 완성!
 * 점수/등급: 완성 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수(붓길 끊김) 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const GW=32,GH=20,CX0=-16,CZ0=-9,NC=GW*GH,CORE_MAX=Math.round(NC*.12);
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgPt{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPt canvas.main{display:block;width:100%;height:100%}
#mgPt .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPt .hud b{font-size:20px;white-space:nowrap}
#mgPt .hud .mid{text-align:center;font-size:17px}
#mgPt .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPt .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPt .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPt .bar.f i{background:#7ed957}


#mgPt .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPt .msg.on{opacity:1}
#mgPt .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPt .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPt .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPt .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPt .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPt .ov b{font-weight:800;color:#fff3b0}
#mgPt .ov .keys{font-size:15px;color:#ffe9a8}
#mgPt .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPt .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPt .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPt .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPt .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPt .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPt .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPt .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPt .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPt .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPt .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPt .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPt .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPt .ov{padding:20px 16px 44px}#mgPt .ic{gap:10px;padding:26px 22px 22px}#mgPt .ic h2{font-size:34px}#mgPt .ic p.lead{font-size:18px;line-height:1.4}#mgPt .ic ul.rl{gap:6px}#mgPt .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPt .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPt .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPt .ic h2{font-size:36px}#mgPt .ic ul.rl li{font-size:16px}}
#mgPt .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPt .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPt .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPt .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPt .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPt .bar{height:5px;margin-top:2px}#mgPt .hud b{font-size:16px}}
@media (pointer:coarse){#mgPt .stick{display:block}#mgPt .btn{display:flex}}







#mgPt canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPt .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPt .radio.on{opacity:1}
#mgPt .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPt .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPt .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPt .radio{top:36px;font-size:11.5px}#mgPt canvas.map{top:34px;width:90px;height:58px}#mgPt .hud b{font-size:16px}}

#mgPt .ov{background:rgba(6,10,6,.94)}
#mgPt .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPt .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPt .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPt .ic ul.rl li b{color:#ffe27a}
#mgPt .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPt .ic p.lead{font-size:20px}#mgPt .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPt .ic ul.rl li{font-size:16px}}
#mgPt canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPt .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPt .fade.on{opacity:.85}
#mgPt .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPt .bigmsg.on{opacity:1;transform:scale(1)}
#mgPt .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPt .gauge.on{display:block}
#mgPt .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPt .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPt .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPt .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPt .msg{font-size:28px;color:#fff}
#mgPt .hud b{font-size:22px}
@media (max-width:600px){#mgPt .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPt .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgPt .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgPt .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8453c,#f2c230,#3aa0e8,#8a5ad0);text-decoration:none;transition:width .25s}
#mgPt .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgPt .pig{position:absolute;left:12px;top:64px;font:800 15px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 4px #000;pointer-events:none}
#mgPt .pig b{display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:4px;vertical-align:-3px;border:2px solid #fff}
#mgPt .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgPt .ring{position:absolute;left:50%;top:44%;width:74px;height:74px;margin:-37px;border-radius:50%;border:5px solid #ffd23f;pointer-events:none;opacity:0}
#mgPt .ring.on{opacity:1;animation:ptPulse .6s ease-in-out infinite}
@keyframes ptPulse{50%{transform:scale(1.25)}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const cellOf=(x,z)=>[Math.floor(x-CX0),Math.floor(z-CZ0)];
const idx=(cx,cz)=>cz*GW+cx;
const inb=(cx,cz)=>cx>=0&&cz>=0&&cx<GW&&cz<GH;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPtCss')){const s=document.createElement('style');s.id='mgPtCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPt';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x14110f);scene.fog=new THREE.Fog(0x14110f,50,120);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xfff4e0,0x3a3030,.95));
  const sun=new THREE.DirectionalLight(0xfff0e0,.55);sun.position.set(6,26,12);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndScratch=()=>noise(.05,2200,1.5,'bandpass',.07);
  const sndSeal=()=>{noise(.4,600,.7,'lowpass',.4,200);tone(140,90,.7,'sine',.35);setTimeout(()=>tone(180,120,.6,'sine',.2),120);[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,f,.25,'triangle',.18),i*90))};
  const sndMaster=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.22),i*85))};
  const sndBreak=()=>{tone(220,60,.35,'sawtooth',.25);noise(.25,900,1,'bandpass',.3)};
  const sndWave=()=>{noise(.3,500,.8,'bandpass',.3,2400);tone(400,900,.25,'triangle',.15)};
  const sndPlop=()=>{tone(300,120,.12,'sine',.25)};
  const sndPick=()=>{tone(880,1320,.1,'triangle',.18)};
  const sndSpit=()=>{tone(180,300,.15,'sawtooth',.14)};
  const sndPulse=()=>{tone(90,50,.6,'sawtooth',.2)};
  const sndPhase=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.22,'triangle',.2),i*110))};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.24),i*110))};

  /* ---- 명화 (해바라기 · 별이 빛나는 밤 · 수련) — 바닥에 칠해지는 그림 ---- */
  const PW=GW*20,PH2=GH*20;
  const painting=document.createElement('canvas');painting.width=PW;painting.height=PH2;
  {const g=painting.getContext('2d');
    const sky=g.createLinearGradient(0,0,0,PH2*.55);sky.addColorStop(0,'#10206a');sky.addColorStop(1,'#3a6ac8');g.fillStyle=sky;g.fillRect(0,0,PW,PH2*.55);
    g.fillStyle='#3a8a3a';g.fillRect(0,PH2*.5,PW*.62,PH2*.5);g.fillStyle='#1a6a8a';g.fillRect(PW*.62,PH2*.5,PW*.38,PH2*.5);
    const strokes=(n,fn)=>{for(let i=0;i<n;i++)fn()};
    strokes(1400,()=>{const x=Math.random()*PW,y=Math.random()*PH2*.55,a=Math.sin(x*.02+y*.03)*2;g.strokeStyle=['#ffe27a','#8ad0ff','#2a4aa8','#e8f0ff','#5a8ae8'][Math.floor(Math.random()*5)];g.lineWidth=2+Math.random()*4;g.globalAlpha=.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+10*Math.cos(a),y+10*Math.sin(a)+6,x+22*Math.cos(a+.6),y+22*Math.sin(a+.6));g.stroke()});
    for(const[cx,cy,r]of[[PW*.18,PH2*.18,26],[PW*.55,PH2*.12,18],[PW*.8,PH2*.2,22]]){for(let k=0;k<5;k++){g.strokeStyle=k%2?'#ffe27a':'#fff7c0';g.lineWidth=4;g.globalAlpha=.9;g.beginPath();g.arc(cx,cy,r-k*4,k*.5,k*.5+5);g.stroke()}g.fillStyle='#fff7c0';g.beginPath();g.arc(cx,cy,5,0,7);g.fill()}
    g.globalAlpha=1;
    strokes(500,()=>{const x=Math.random()*PW*.62,y=PH2*.5+Math.random()*PH2*.5;g.strokeStyle=['#2a7a2a','#4aa04a','#6ac06a'][Math.floor(Math.random()*3)];g.lineWidth=3+Math.random()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-6,6),y-14);g.stroke()});
    strokes(70,()=>{const x=Math.random()*PW*.6,y=PH2*.55+Math.random()*PH2*.42,r=9+Math.random()*9;g.fillStyle='#f6c224';for(let k=0;k<12;k++){g.beginPath();g.ellipse(x+Math.cos(k/12*6.28)*r*.9,y+Math.sin(k/12*6.28)*r*.9,r*.55,r*.25,k/12*6.28,0,7);g.fill()}g.fillStyle='#6a3a10';g.beginPath();g.arc(x,y,r*.5,0,7);g.fill()});
    strokes(900,()=>{const x=PW*.62+Math.random()*PW*.38,y=PH2*.5+Math.random()*PH2*.5;g.strokeStyle=['#2a9aa8','#4ac0c0','#8ae0d8','#1a6a8a'][Math.floor(Math.random()*4)];g.lineWidth=2+Math.random()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y+rnd(-2,2));g.stroke()});
    strokes(22,()=>{const x=PW*.64+Math.random()*PW*.33,y=PH2*.56+Math.random()*PH2*.4;g.fillStyle='#3a9a4a';g.beginPath();g.ellipse(x,y,16,8,0,0,6.1);g.fill();g.fillStyle=['#ff9ac8','#ffd0e8','#fff'][Math.floor(Math.random()*3)];g.beginPath();g.arc(x+4,y-2,5,0,7);g.fill()});
    g.fillStyle='rgba(0,0,0,.0)';
  }
  /* ---- 바닥: 목탄 스케치 종이 ---- */
  const floorTex=canvasTex(PW,PH2,(g,w,h)=>{g.fillStyle='#cfc8b8';g.fillRect(0,0,w,h);for(let i=0;i<1600;i++){g.fillStyle='rgba(60,55,50,'+(Math.random()*.18)+')';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,1)}g.strokeStyle='rgba(40,36,34,.35)';g.lineWidth=2;for(let i=0;i<140;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-40,40),y+rnd(-30,30));g.stroke()}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,w,h)});
  const FC=floorTex.userData.c.getContext('2d');
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH),new THREE.MeshBasicMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(CZ0+CZ0+GH)/2);scene.add(floor);
  const ovTex=canvasTex(PW,PH2,()=>{});const OC=ovTex.userData.c.getContext('2d');
  const ov=new THREE.Mesh(new THREE.PlaneGeometry(GW,GH),new THREE.MeshBasicMaterial({map:ovTex,transparent:true,depthWrite:false}));ov.rotation.x=-Math.PI/2;ov.position.set(0,.03,(CZ0+CZ0+GH)/2);scene.add(ov);
  BX(GW+8,.8,GH+8,M(0x0d0b0a),0,-.45,(CZ0+CZ0+GH)/2);
  /* 금박 액자 */
  const frameMats=[];const fm=M(0x7a5a1a);frameMats.push(fm);
  const cz=(CZ0+CZ0+GH)/2;
  BX(GW+3,.7,1.3,fm,0,.2,CZ0-.8);BX(GW+3,.7,1.3,fm,0,.2,CZ0+GH+.8);BX(1.3,.7,GH+3,fm,-GW/2-.8,.2,cz);BX(1.3,.7,GH+3,fm,GW/2+.8,.2,cz);
  /* 이젤 · 팔레트 · 큰 캔버스 */
  const bn=canvasTex(1024,320,(g,w,h)=>{g.fillStyle='#d8d0bc';g.fillRect(0,0,w,h);g.strokeStyle='#2a2622';g.lineWidth=4;for(let i=0;i<60;i++){g.beginPath();g.moveTo(Math.random()*w,Math.random()*h);g.lineTo(Math.random()*w,Math.random()*h);g.globalAlpha=.1;g.stroke()}g.globalAlpha=1;g.fillStyle='#2a2622';g.font='bold 70px sans-serif';g.textAlign='center';g.fillText('미완성 대작',w/2,140);g.font='bold 34px sans-serif';g.fillStyle='#8a2a2a';g.fillText('차원의 균열이 번지고 있다…',w/2,206);g.fillStyle='#c8403a';g.fillRect(40,260,60,40);g.fillStyle='#f2c230';g.fillRect(110,260,60,40);g.fillStyle='#3a90e0';g.fillRect(180,260,60,40)});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(26,8),new THREE.MeshBasicMaterial({map:bn}));back.position.set(0,7,CZ0-3.4);scene.add(back);BX(27,9,.5,M(0x3a2a1a),0,7,CZ0-3.8);
  function easel(x,z,col){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);for(const a of[-.6,0,.6])CY(.07,.07,3.6,M(0x7a5230),a,1.8,a*.5,g,5).rotation.z=a*.15;BX(1.6,1.2,.1,M(col),0,2.3,.2,g);return g}
  easel(-GW/2-3,-4,0xd8a84a);easel(GW/2+3,3,0x4a8ad8);easel(-GW/2-3,6,0x6aa86a);
  const palette=(x,z)=>{const g=new THREE.Group();g.position.set(x,.3,z);scene.add(g);const b=CY(1.2,1.2,.12,M(0xb08a5a),0,0,0,g,20);b.scale.z=.7;for(let i=0;i<5;i++){const c=SP(.2,MB([0xe8453c,0xf2c230,0x3aa0e8,0x4ac04a,0xd05ad0][i]),Math.cos(i*1.2)*.7,.15,Math.sin(i*1.2)*.4,g)}};
  palette(-GW/2-3,0);palette(GW/2+3,-4);
  const motes=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),MB(0xffffff,{transparent:true,opacity:.25}));m.position.set(rnd(-GW/2,GW/2),rnd(1,8),rnd(CZ0,CZ0+GH));scene.add(m);motes.push(m)}

  /* ---- 그리드 상태 ---- */
  const own=new Uint8Array(NC),trailSet=new Uint8Array(NC);
  let ownCount=0,trail=[],drawing=false,startPos={x:0,z:10},pending=null,pendT=0,revealQ=[],ovDirty=true;
  const cellOwn=(cx,cz)=>!inb(cx,cz)||own[idx(cx,cz)];
  function ownCell(i,delay){if(own[i])return;own[i]=1;ownCount++;revealQ.push({i,t:clock+delay})}
  function paintCell(i){const cx=i%GW,cz=Math.floor(i/GW);FC.drawImage(painting,cx*20,cz*20,20,20,cx*20,cz*20,20,20);floorTex.needsUpdate=true}
  /* 초기 안전 구역: 테두리 2칸 */
  function initGrid(){own.fill(0);trailSet.fill(0);ownCount=0;trail=[];drawing=false;pending=null;revealQ=[];
    FC.clearRect(0,0,PW,PH2);FC.drawImage(floorTex.userData.base||floorTex.userData.c,0,0);}
  /* 바닥 기본 종이를 따로 보관 */
  floorTex.userData.base=(()=>{const c=document.createElement('canvas');c.width=PW;c.height=PH2;c.getContext('2d').drawImage(floorTex.userData.c,0,0);return c})();
  function resetFloor(){FC.drawImage(floorTex.userData.base,0,0);own.fill(0);trailSet.fill(0);ownCount=0;revealQ=[];
    for(let cz=0;cz<GH;cz++)for(let cx=0;cx<GW;cx++){if(cx<2||cz<2||cx>=GW-2||cz>=GH-2){const i=idx(cx,cz);own[i]=1;ownCount++;paintCell(i)}}floorTex.needsUpdate=true}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(20,Math.min(40,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'화가·사진작가',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a5a8a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHt=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PHt;me.g.scale.multiplyScalar(SC);const H=PHt*SC;
  {CY(.34,.3,.14,M(0xb01830),0,H*.97/SC,0,me.g,14);BX(H*.42/SC,.14,H*.28/SC,M(0x2a4a8a),0,H*.74/SC,0,me.g)}
  const brush=new THREE.Group();meRoot.add(brush);{const h=CY(.05,.05,2.2,M(0x7a4a22),0,0,0,brush,6);h.rotation.x=Math.PI/2;const tip=SP(.2,MB(0xffd23f),0,0,1.2,brush);brush.userData.tip=tip;brush.position.set(.6,1.4,.4)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.05;scene.add(shadowM);

  /* ---- 괴물 ---- */
  const MON=[],PROJ=[],POLL=[],PIG=[],fx=[],waves=[],pulses=[];
  const charcoal=M(0x151515),charc2=M(0x2a2a2a);
  function mkCrawler(x,z){const g=new THREE.Group();g.position.set(x,.5,z);scene.add(g);const b=SP(.6,charcoal,0,0,0,g);b.scale.set(1.3,.6,1);const legs=[];for(let i=0;i<6;i++){const l=BX(.08,.08,.9,charcoal,0,-.1,0,g);l.rotation.y=i*1.05;legs.push(l)}SP(.12,MB(0xffffff),.25,.15,.45,g);SP(.12,MB(0xffffff),-.25,.15,.45,g);
    const o={kind:'crawler',x,z,g,legs,hd:rnd(0,6.28),sp:2.3,frz:0,ph:rnd(0,6),R:.6};MON.push(o);return o}
  function mkSpitter(x,z){const g=new THREE.Group();g.position.set(x,.9,z);scene.add(g);const b=SP(.85,M(0x0a0a14),0,0,0,g);b.scale.set(1,1.2,1);const m=SP(.3,MB(0xc02a2a),0,.2,.7,g);for(let i=0;i<3;i++)SP(.18,M(0x14142a),rnd(-.6,.6),1.1+i*.2,rnd(-.4,.4),g);
    const tel=SP(.3,MB(0x222233),0,.3,1.1,g);tel.visible=false;const o={kind:'spitter',x,z,g,hd:rnd(0,6.28),sp:1,frz:0,fire:rnd(1.5,3),tele:0,tel,R:.9};MON.push(o);return o}
  function mkCore(x,z){const g=new THREE.Group();g.position.set(x,1.6,z);scene.add(g);const parts=[];for(let i=0;i<7;i++){const m=new THREE.Mesh(i%2?new THREE.TetrahedronGeometry(.9+i*.05):new THREE.BoxGeometry(1.1,.6+i*.1,.8),M(i%3?0x151520:0x2a0a2a));m.position.set(rnd(-.8,.8),rnd(-.6,.6),rnd(-.8,.8));m.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));g.add(m);parts.push(m)}
    const eye=SP(.35,MB(0xff3aa0),0,0,0,g);const glow=new THREE.Mesh(new THREE.RingGeometry(1.6,1.9,32),MA(0xff3aa0,.5));glow.rotation.x=-Math.PI/2;glow.position.y=-1.5;g.add(glow);
    const o={kind:'core',x,z,g,parts,eye,hd:rnd(0,6.28),sp:1.1,frz:0,pulse:3,R:1.3};MON.push(o);return o}
  const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.14),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffe27a,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(2,6),vz:rnd(-1,1)*(sp||4),life:rnd(.7,1.4),petal:Math.random()<.4})}}
  function purify(o){spk(o.x,1,o.z,22,[0xff6a8a,0xffd23f,0x6ad8ff,0xffffff,0x8aff8a],4);scene.remove(o.g)}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const pigE=document.createElement('div');pigE.className='pig';wrap.appendChild(pigE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:10,vx:0,vz:0,fx:0,fz:-1,ft:0,stun:0,act:0,actT:0,cd:0,charges:2,boost:0,inv:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,breaks=0,seals=0,masters=0,phase=1,shake=0,fadeDmg=0,flashA=0,end=null,camX=0,count=0,pigT=3,winT=0,coreRef=null,cheer=0;
  const fails=()=>breaks;
  const restored=()=>ownCount/NC*100;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🖌<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 붓길 · 영역 ---- */
  const hue=i=>'hsl('+((i*23)%360)+',90%,55%)';
  function drawOverlay(){OC.clearRect(0,0,PW,PH2);
    if(pending){OC.fillStyle='rgba(255,226,120,.38)';for(const c of pending.fill){OC.fillRect((c%GW)*20,Math.floor(c/GW)*20,20,20)}}
    trail.forEach((c,i)=>{const x=(c%GW)*20,y=Math.floor(c/GW)*20;OC.fillStyle=hue(i);OC.beginPath();OC.arc(x+10,y+10,9,0,7);OC.fill();OC.fillStyle='rgba(255,255,255,.55)';OC.beginPath();OC.arc(x+7,y+7,3,0,7);OC.fill()});
    POLL.forEach(p=>{OC.fillStyle='rgba(10,10,20,.78)';OC.beginPath();OC.arc((p.x-CX0)*20,(p.z-CZ0)*20,p.r*20,0,7);OC.fill();OC.fillStyle='rgba(60,60,90,.5)';OC.beginPath();OC.arc((p.x-CX0)*20-6,(p.z-CZ0)*20-6,p.r*7,0,7);OC.fill()});
    ovTex.needsUpdate=true}
  function addTrail(i){if(trailSet[i])return false;trailSet[i]=1;trail.push(i);ovDirty=true;sndScratch();return true}
  function clearTrail(){trail.forEach(i=>trailSet[i]=0);trail=[];ovDirty=true}
  function inPoll(x,z){return POLL.some(p=>hyp(x-p.x,z-p.z)<p.r)}
  function breakTrail(why){
    if(P.inv>0)return;
    if(drawing){breaks++;clearTrail();drawing=false;P.x=startPos.x;P.z=startPos.z;P.vx=P.vz=0;P.stun=.8;P.inv=1;shake=.3;fadeDmg=.6;sndBreak();shout('✂ 붓길이 끊겼다!',1.1);say(why||'괴물이 붓길을 건드렸다',1.6);spk(P.x,1,P.z,14,[0x333333,0xff6a8a],4)}
  }
  /* 플러드필: 붓길을 벽으로 간주해 영역 분리 */
  function analyze(){
    const comp=new Int16Array(NC).fill(-1);const comps=[];const q=[];
    const core=MON.find(m=>m.kind==='core');let coreCell=-1;if(core){const [a,b]=cellOf(core.x,core.z);if(inb(a,b))coreCell=idx(a,b)}
    for(let s=0;s<NC;s++){if(own[s]||trailSet[s]||comp[s]>=0)continue;const id=comps.length;const cells=[s];comp[s]=id;let hasCore=false;
      for(let h=0;h<cells.length;h++){const c=cells[h];if(c===coreCell)hasCore=true;const cx=c%GW,cz=Math.floor(c/GW);for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,nz=cz+dz;if(!inb(nx,nz))continue;const n=idx(nx,nz);if(own[n]||trailSet[n]||comp[n]>=0)continue;comp[n]=id;cells.push(n)}}
      comps.push({id,cells,hasCore})}
    return {comp,comps,coreCell}}
  function closeLoop(){
    const A=analyze();const fillComps=[];let coreSeal=false;
    for(const c of A.comps){if(!c.hasCore)fillComps.push(c);else if(c.cells.length<=CORE_MAX&&A.comps.length>1)coreSeal=c}
    /* 코어 영역이 작으면 봉인 (다른 영역이 있어야 = 붓길이 영역을 갈랐을 때) */
    if(coreSeal)fillComps.push(coreSeal);
    if(!fillComps.length){ /* 단순 붓길 → 안전한 길로 확정 */
      const n=trail.length;trail.forEach((c,i)=>{ownCell(c,i*.02)});clearTrail();drawing=false;if(n)say('붓길이 안전한 길이 되었다',1.2);return}
    const fill=[];fillComps.forEach(c=>fill.push(...c.cells));
    pending={fill,comps:fillComps,coreSeal:!!coreSeal};pendT=8;drawing=false;ovDirty=true;
    const mons=MON.filter(m=>{const [a,b]=cellOf(m.x,m.z);return inb(a,b)&&fill.includes(idx(a,b))}).length;
    say('🖌 고리 완성! K = 봉인 ('+fill.length+'칸'+(mons?' · 괴물 '+mons+'마리':'')+')',3)}
  function commit(){
    if(!pending)return;const pc=pending;pending=null;
    let sealed=0,coreSealed=false;const sealedCells=new Set(pc.fill);
    /* 영역 안 괴물 정화 */
    for(let i=MON.length-1;i>=0;i--){const m=MON[i];const [a,b]=cellOf(m.x,m.z);if(inb(a,b)&&sealedCells.has(idx(a,b))){if(m.kind==='core')coreSealed=true;else sealed++;purify(m);MON.splice(i,1)}}
    const cx0=pc.fill.reduce((s,c)=>s+(c%GW),0)/pc.fill.length+CX0,cz0=pc.fill.reduce((s,c)=>s+Math.floor(c/GW),0)/pc.fill.length+CZ0;
    const t0=clock;pc.fill.forEach(c=>{const d=hyp((c%GW)+CX0-cx0,Math.floor(c/GW)+CZ0-cz0);ownCell(c,d*.035)});
    trail.forEach((c,i)=>ownCell(c,.02*i));clearTrail();ovDirty=true;
    seals++;sndSeal();flashA=.5;shake=.15;cheer=Math.max(cheer,.6);
    spk(cx0,1.2,cz0,Math.min(60,10+pc.fill.length*.4),[0xffd23f,0xff6a8a,0x6ad8ff,0x8aff8a,0xffffff],6);
    for(let k=0;k<Math.min(12,pc.fill.length/6);k++)spk(cx0+rnd(-3,3),1,cz0+rnd(-2,2),4,[0xffffff,0xffd0e8],3);
    if(sealed>=3){masters++;P.charges=Math.min(5,P.charges+2);sndMaster();flashA=.9;shout('🖼 걸작 봉인! Masterpiece Seal!',1.8);say('괴물 '+sealed+'마리를 한꺼번에 정화! 물감 +2',2.2)}
    else if(sealed>0){P.charges=Math.min(5,P.charges+1);shout('🎨 봉인 성공! 괴물 '+sealed+'마리 정화',1.2)}
    else shout('🎨 봉인 성공!',1);
    checkPhase();
    if(coreSealed)win();
    else if(ownCount>=NC)win()}
  function checkPhase(){const r=restored();const np=r>=75?3:r>=45?2:1;if(np>phase){phase=np;sndPhase();flashA=.5;shout(np===2?'🎨 채색 단계! 괴물이 늘어난다':'🖼 완성 직전! 코어를 가둬라',1.6);if(np===2){mkCrawler(...freeSpot());mkSpitter(...freeSpot())}else{mkCrawler(...freeSpot())}}}
  function freeSpot(){for(let t=0;t<60;t++){const cx=Math.floor(rnd(3,GW-3)),cz=Math.floor(rnd(3,GH-3));if(!own[idx(cx,cz)]&&hyp(cx+CX0+.5-P.x,cz+CZ0+.5-P.z)>7)return[cx+CX0+.5,cz+CZ0+.5]}return[0,0]}
  function win(){
    if(state==='win'||state==='over')return;state='win';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,breaks,seals,masters,restored:Math.round(restored()),fails:f,time:Math.round(clock)}};sndWin();cheer=1;flashA=1;shout('🖼 명화 완성! 코어를 봉인했다',4);
    /* 남은 영역도 모두 채색 */
    for(let i=0;i<NC;i++)if(!own[i]){const d=Math.abs(i%GW-GW/2)+Math.abs(Math.floor(i/GW)-GH/2);ownCell(i,.3+d*.04)}
    frameMats.forEach(m=>m.color.setHex(0xffc830));
    setTimeout(()=>{overlay(`<h2>🖼 명화 완성!</h2><p>차원의 균열이 닫히고 작업실의 조명이 환하게 켜졌다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (붓길 끊김) · 봉인 ${seals}회 · 걸작 봉인 ${masters}회 · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done)},3400)}
  function reset(){MON.splice(0).forEach(m=>scene.remove(m.g));PROJ.splice(0).forEach(p=>scene.remove(p.m));PIG.splice(0).forEach(p=>scene.remove(p.g));POLL.length=0;
    resetFloor();trail=[];drawing=false;pending=null;P.x=0;P.z=10;P.vx=P.vz=0;P.stun=0;P.act=0;P.cd=0;P.charges=2;P.boost=0;P.inv=0;phase=1;pigT=3;
    mkCore(0,-.5);for(let i=0;i<3;i++)mkCrawler(...freeSpot());mkSpitter(...freeSpot());
    state='count';count=3;say('🎨 아틀리에에 잠입! 붓길로 영역을 둘러싸라',1.8);ovDirty=true}
  function startGame(){breaks=seals=masters=0;clock=0;reset()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- K ---- */
  function kdown(){
    if(state!=='play'||P.stun>0)return;
    if(pending){commit();return}
    if(P.cd>0)return;
    if(P.charges<=0){P.cd=.4;say('물감이 없다! 🎨 물감 방울을 주워라',1.4);return}
    P.charges--;P.cd=1;P.act=.5;P.actT=0;sndWave();flashA=.15;shake=.1;
    const fx0=P.fx,fz0=P.fz,L=hyp(fx0,fz0)||1,dx=fx0/L,dz=fz0/L;
    waves.push({x:P.x,z:P.z,dx,dz,t:0});
    for(const m of MON){const ex=m.x-P.x,ez=m.z-P.z,d=hyp(ex,ez);if(d>5.2||d<.01)continue;const dot=(ex*dx+ez*dz)/d;if(dot<.5)continue;
      const push=m.kind==='core'?1.2:3.2;const nx=m.x+ex/d*push,nz=m.z+ez/d*push;const [a,b]=cellOf(nx,nz);if(inb(a,b)&&!own[idx(a,b)]){m.x=nx;m.z=nz}
      m.frz=m.kind==='core'?.6:2;spk(m.x,1,m.z,8,[0xffd23f,0x6ad8ff,0xff6a8a],4)}
    for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i],ex=p.x-P.x,ez=p.z-P.z,d=hyp(ex,ez);if(d<5.2&&(ex*dx+ez*dz)/(d||1)>.4){scene.remove(p.m);PROJ.splice(i,1);spk(p.x,1,p.z,8,[0xffd23f,0xffffff],3)}}
  }

  /* ---- 갱신 ---- */
  function step(dt0){
    const dt=dt0;
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.4);cheer=Math.max(0,cheer-dt0*.4);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    /* 색 번짐 연출 */
    if(revealQ.length){let n=0;for(let i=revealQ.length-1;i>=0;i--){if(revealQ[i].t<=clock+1e-6){paintCell(revealQ[i].i);revealQ.splice(i,1);n++}}}
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('🎨 잠입 시작!',1);say('색칠 구역에서 흑백 구역으로 나가 붓길을 그려라',3)}}
    if(state==='win'){winT+=dt0;clock+=0}
    if(state==='play'||state==='win'){clock+=state==='play'?dt0:0}
    if(state==='play'){
      stepPlayer(dt);stepMonsters(dt);
      pigT-=dt;if(pigT<=0&&PIG.length<3){spawnPig();pigT=rnd(6,9)}
      for(let i=PIG.length-1;i>=0;i--){const p=PIG[i];p.g.rotation.y+=dt*2;p.g.position.y=.8+Math.sin(clock*3+i)*.15;if(hyp(P.x-p.x,P.z-p.z)<1.2){sndPick();P.charges=Math.min(5,P.charges+1);P.boost=6;spk(p.x,1,p.z,12,[p.col,0xffffff],4);say('🎨 물감 획득! 파동 충전 · 붓 속도 UP',1.4);scene.remove(p.g);PIG.splice(i,1)}}
      if(pending){pendT-=dt;if(pendT<=0){pending=null;clearTrail();say('물감이 말라버렸다… 다시 그려라',1.4);ovDirty=true}}
    }
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=(f.petal?3:10)*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.2);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt0;if(w.t>.45)waves.splice(i,1)}
    for(let i=pulses.length-1;i>=0;i--){const p=pulses[i];p.R+=7*dt;p.m.scale.setScalar(Math.max(.1,p.R));p.m.material.opacity=Math.max(0,.8-p.R/16);if(state==='play'&&drawing&&!P.inv&&Math.abs(hyp(P.x-p.x,P.z-p.z)-p.R)<.7)breakTrail('🌀 왜곡 파동에 붓길이 일그러졌다');
      if(state==='play'&&drawing&&trail.some(c=>Math.abs(hyp((c%GW)+CX0+.5-p.x,Math.floor(c/GW)+CZ0+.5-p.z)-p.R)<.5))breakTrail('🌀 왜곡 파동에 붓길이 일그러졌다');if(p.R>20){scene.remove(p.m);pulses.splice(i,1)}}
    for(let i=POLL.length-1;i>=0;i--){POLL[i].t-=dt0;if(POLL[i].t<=0){POLL.splice(i,1);ovDirty=true}}
  }
  function spawnPig(){const cols=[0xe8453c,0x3a90e8,0xf2c230];const col=cols[Math.floor(Math.random()*3)];const x=rnd(-14,14),z=rnd(-7,9);const g=new THREE.Group();g.position.set(x,.8,z);scene.add(g);const d=SP(.4,MB(col),0,0,0,g);d.scale.y=1.3;const rg=new THREE.Mesh(new THREE.RingGeometry(.7,.85,20),MA(col,.8));rg.rotation.x=-Math.PI/2;rg.position.y=-.7;g.add(rg);PIG.push({x,z,g,col})}
  function stepPlayer(dt){
    const [ix,iz]=inDir();P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);P.act=Math.max(0,P.act-dt);P.actT+=dt;P.inv=Math.max(0,P.inv-dt);P.boost=Math.max(0,P.boost-dt);
    const poll=inPoll(P.x,P.z);
    let sp=5.6*(P.boost>0?1.3:1);if(P.stun>0)sp=0;else if(poll)sp=3;
    const acc=poll?7:34;P.vx+=clamp(ix*sp-P.vx,-acc*dt,acc*dt);P.vz+=clamp(iz*sp-P.vz,-acc*dt,acc*dt);
    let nx=clamp(P.x+P.vx*dt,CX0+.3,CX0+GW-.3),nz=clamp(P.z+P.vz*dt,CZ0+.3,CZ0+GH-.3);
    /* 봉인 대기 중에는 흑백 구역으로 못 나감 */
    if(pending){const[a,b]=cellOf(nx,P.z);if(inb(a,b)&&!own[idx(a,b)]){nx=P.x}const[a2,b2]=cellOf(P.x,nz);if(inb(a2,b2)&&!own[idx(a2,b2)]){nz=P.z}}
    const pc=cellOf(P.x,P.z);
    P.x=nx;P.z=nz;if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}
    const[cx,cz]=cellOf(P.x,P.z);if(!inb(cx,cz))return;const ci=idx(cx,cz);
    if(!drawing){ if(!own[ci]&&!pending){ /* 흑백 구역 진입 → 붓길 시작 */
        drawing=true;startPos={x:(pc[0]+CX0)+.5,z:(pc[1]+CZ0)+.5};if(!inb(pc[0],pc[1])||!own[idx(pc[0],pc[1])]){startPos={x:P.x,z:P.z}}
        if(inPoll(P.x,P.z)){drawing=false;breakTrail('오염 구역에는 붓길이 그려지지 않는다')}
        else addTrail(ci)}}
    else{
      if(own[ci]){closeLoop();return}
      if(inPoll(P.x,P.z)){breakTrail('🖤 먹물 오염 구역에 붓길이 번졌다');return}
      if(trailSet[ci]){ /* 자기 붓길과 맞물림 → 고리 완성 */
        const k=trail.indexOf(ci);if(k>=0&&k<trail.length-2){closeLoop();return}}
      else{const last=trail[trail.length-1],lx=last%GW,lz=Math.floor(last/GW);if(lx!==cx&&lz!==cz){const mid=idx(cx,lz);if(!own[mid]&&!trailSet[mid])addTrail(mid)}addTrail(ci)}
    }
  }
  function stepMonsters(dt){
    const core=MON.find(m=>m.kind==='core');
    for(let i=MON.length-1;i>=0;i--){const m=MON[i];
      m.frz=Math.max(0,m.frz-dt);
      if(m.frz>0){m.g.position.set(m.x,m.g.position.y,m.z);continue}
      if(m.kind==='crawler'){
        /* 붓길을 갉아먹으러 접근 */
        let tx=null,tz=null;if(trail.length&&drawing){let bd=1e9;for(const c of trail){const x=(c%GW)+CX0+.5,z=Math.floor(c/GW)+CZ0+.5,d=hyp(x-m.x,z-m.z);if(d<bd){bd=d;tx=x;tz=z}}if(bd>16){tx=null}}
        if(tx!=null){m.hd=Math.atan2(tz-m.z,tx-m.x)}else{m.hd+=rnd(-1,1)*dt*2.5}
        const nx=m.x+Math.cos(m.hd)*m.sp*dt,nz=m.z+Math.sin(m.hd)*m.sp*dt;const[a,b]=cellOf(nx,nz);
        if(inb(a,b)&&!own[idx(a,b)]){m.x=nx;m.z=nz}else{m.hd+=Math.PI*(.6+Math.random()*.8)}
        m.ph+=dt*10;m.legs.forEach((l,k)=>{l.rotation.y=k*1.05+Math.sin(m.ph+k)*.25});m.g.position.set(m.x,.5,m.z);m.g.rotation.y=-m.hd+Math.PI/2;
        /* 붓길 · 플레이어 접촉 */
        const[ca,cb]=cellOf(m.x,m.z);if(inb(ca,cb)&&trailSet[idx(ca,cb)]&&drawing)breakTrail('🐛 목탄 크롤러가 붓길을 갉아먹었다');
        if(drawing&&hyp(P.x-m.x,P.z-m.z)<1.0)breakTrail('🐛 크롤러가 붓을 덮쳤다');
      }else if(m.kind==='spitter'){
        m.hd+=rnd(-1,1)*dt*1.2;const nx=m.x+Math.cos(m.hd)*m.sp*dt,nz=m.z+Math.sin(m.hd)*m.sp*dt;const[a,b]=cellOf(nx,nz);if(inb(a,b)&&!own[idx(a,b)]){m.x=nx;m.z=nz}else m.hd+=Math.PI*.8;
        m.g.position.set(m.x,.9+Math.sin(clock*3)*.05,m.z);
        m.fire-=dt;if(m.tele>0){m.tele-=dt;m.tel.visible=true;m.tel.scale.setScalar(.6+(1-m.tele/.7)*1.4);if(m.tele<=0){m.tel.visible=false;
            const tx=drawing&&trail.length?((trail[trail.length-1]%GW)+CX0+.5):P.x,tz=drawing&&trail.length?(Math.floor(trail[trail.length-1]/GW)+CZ0+.5):P.z;const d=hyp(tx-m.x,tz-m.z)||1;
            const pm=SP(.35,MB(0x14141e),m.x,1,m.z);PROJ.push({m:pm,x:m.x,z:m.z,vx:(tx-m.x)/d*8,vz:(tz-m.z)/d*8,tx,tz,L:d,run:0});sndSpit()}}
        else if(m.fire<=0){m.tele=.7;m.fire=rnd(3.1,4.3)}
        m.g.lookAt(P.x,m.g.position.y,P.z);
      }else{ /* 코어 */
        m.hd+=rnd(-1,1)*dt*1.5;const nx=m.x+Math.cos(m.hd)*m.sp*dt,nz=m.z+Math.sin(m.hd)*m.sp*dt;const[a,b]=cellOf(nx,nz);if(inb(a,b)&&!own[idx(a,b)]){m.x=nx;m.z=nz}else m.hd+=Math.PI*(.7+Math.random()*.6);
        m.g.position.set(m.x,1.6+Math.sin(clock*2)*.15,m.z);m.parts.forEach((p,k)=>{p.rotation.x+=dt*(.4+k*.1);p.rotation.y+=dt*(.5-k*.07)});m.eye.scale.setScalar(1+Math.sin(clock*6)*.2);
        m.pulse-=dt;if(m.pulse<=0){m.pulse=Math.max(3,rnd(4.2,5.4)-phase*.4);sndPulse();const r=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(0xff3aa0,.8));r.rotation.x=-Math.PI/2;r.position.set(m.x,.08,m.z);scene.add(r);pulses.push({m:r,x:m.x,z:m.z,R:.5})}
        if(drawing&&hyp(P.x-m.x,P.z-m.z)<1.5)breakTrail('🌀 코어에 붓이 휘말렸다');
      }}
    /* 먹물 탄환 */
    for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];p.x+=p.vx*dt;p.z+=p.vz*dt;p.run+=8*dt;p.m.position.set(p.x,1+Math.sin(p.run*.5)*.4,p.z);
      const[a,b]=cellOf(p.x,p.z);let hit=false;
      if(drawing&&inb(a,b)&&trailSet[idx(a,b)])hit=true;
      if(hyp(p.x-P.x,p.z-P.z)<.9){hit=true;if(!drawing&&P.inv<=0){P.stun=.5;shake=.15;fadeDmg=.3;sndBreak()}}
      if(p.run>=p.L||hit){scene.remove(p.m);PROJ.splice(i,1);POLL.push({x:p.x,z:p.z,r:1.7,t:7});sndPlop();ovDirty=true;spk(p.x,.5,p.z,10,[0x14141e,0x555570],3);
        if(drawing&&trail.some(c=>hyp((c%GW)+CX0+.5-p.x,Math.floor(c/GW)+CZ0+.5-p.z)<2))breakTrail('🖤 먹물 방울이 붓길을 덮었다');
        else if(drawing&&hyp(P.x-p.x,P.z-p.z)<1.7)breakTrail('🖤 먹물 오염 구역에 붓길이 번졌다')}}
  }

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    if(ovDirty){drawOverlay();ovDirty=false}
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.z=P.stun>0?Math.sin(t*40)*.08:0;
    brush.rotation.y=Math.atan2(P.fx,P.fz);brush.position.set(P.x+Math.sin(Math.atan2(P.fx,P.fz)+.8)*.7-P.x,1.4,Math.cos(Math.atan2(P.fx,P.fz)+.8)*.7);
    brush.userData.tip.material.color.setHSL((t*.5)%1,.95,.55);
    if(P.stun>0)pose(me,'flinch',t*3);else if(P.act>0)pose(me,'lift',P.actT*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,state==='win'?'cheers':'idle',t);
    shadowM.position.set(P.x,.05,P.z);
    /* 색채 파동 부채꼴 */
    drawWaves(t);
    motes.forEach(m=>{m.position.y+=.003;if(m.position.y>8)m.position.y=1;m.quaternion.copy(cam.quaternion)});
    if(state==='win'){frameMats.forEach(m=>m.emissive&&m.emissive.setHex(0x553300))}
    /* HUD */
    hpE.textContent='🎨 명화 복원 '+Math.floor(restored())+'%';
    rtE.textContent=['','① 스케치','② 채색','③ 완성 직전'][phase];
    const core=MON.find(m=>m.kind==='core');
    midE.innerHTML=`<span>봉인 ${seals}회 · 걸작 ${masters}회</span><small>붓길 끊김(실수) ${fails()}</small>`;
    scU.style.width=restored()+'%';scS.textContent='중앙의 입체파 코어를 작은 고리에 가두면 명화 완성!';
    pigE.innerHTML=Array.from({length:Math.max(P.charges,0)},(_,i)=>'<b style="background:'+['#e8453c','#3a90e8','#f2c230','#4ac04a','#d05ad0'][i%5]+'"></b>').join('')+(P.charges?'':'<span style="color:#ff9a9a">물감 없음</span>')+(P.boost>0?' ⚡':'');
    let pr='';if(state==='play'){if(P.stun>0)pr='정신 차리는 중…';else if(pending)pr='🖌 K = 봉인!';else if(drawing)pr='안전한 구역으로 돌아와 고리를 닫아라 (괴물을 피해라!)';else pr='색칠 구역에서 흑백 구역으로 나가 붓길을 그려라'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='🖌');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    {camX+=(P.x*.25-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}cam.position.set(camX+sx,24+sy,(CZ0+GH/2)+17.5);cam.lookAt(camX*.7,0,(CZ0+GH/2)-.5)}
    renderer.render(scene,cam)}
  const waveMeshes=[];
  function drawWaves(t){while(waveMeshes.length<waves.length){const g=new THREE.CircleGeometry(5.2,24,0,2.1);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;scene.add(m);waveMeshes.push(m)}
    while(waveMeshes.length>waves.length){const m=waveMeshes.pop();scene.remove(m);m.geometry.dispose()}
    waves.forEach((w,i)=>{const m=waveMeshes[i];m.position.set(w.x,.12,w.z);m.rotation.z=-Math.atan2(w.dz,w.dx)-1.05;m.scale.setScalar(.4+w.t/.45*.9);m.material.color.setHSL((w.t*2+t)%1,.9,.6);m.material.opacity=Math.max(0,.75*(1-w.t/.45))})}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[화가 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__ptDbg={P,MON,PROJ,POLL,PIG,keys,own,trailSet,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get restored(){return restored()},get drawing(){return drawing},get pending(){return pending},get trail(){return trail},get breaks(){return breaks},get seals(){return seals},get masters(){return masters},get fails(){return fails()},get phase(){return phase},cellOf,breakTrail,closeLoop,commit,mkCrawler,mkSpitter,mkCore,analyze,GW,GH,CX0,CZ0,CORE_MAX,get ownCount(){return ownCount}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1410"/><stop offset="1" stop-color="#3a2a20"/></linearGradient><radialGradient id="pgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#pg1)"/><rect x="150" y="300" width="500" height="260" fill="#cfc8b8"/><rect x="150" y="300" width="250" height="130" fill="#10206a"/><circle cx="260" cy="350" r="22" fill="none" stroke="#ffe27a" stroke-width="6"/><circle cx="260" cy="350" r="10" fill="none" stroke="#fff7c0" stroke-width="5"/><rect x="150" y="400" width="250" height="160" fill="#3a8a3a"/><g fill="#f6c224"><circle cx="200" cy="470" r="14"/><circle cx="270" cy="500" r="14"/><circle cx="340" cy="460" r="14"/></g>
<g fill="none" stroke-width="9" stroke-linecap="round"><path d="M400 430 L400 380 L470 380 L470 430" stroke="#e8453c"/><path d="M470 430 L540 430" stroke="#f2c230"/></g>
<g fill="#151515"><ellipse cx="560" cy="360" rx="34" ry="20"/><ellipse cx="610" cy="470" rx="34" ry="20"/><circle cx="520" cy="500" r="26"/></g><g fill="#fff"><circle cx="572" cy="356" r="5"/><circle cx="622" cy="466" r="5"/></g>
<g fill="#3a5a8a"><rect x="378" y="430" width="44" height="76" rx="10"/></g><circle cx="400" cy="412" r="17" fill="#f2c9a8"/><ellipse cx="400" cy="398" rx="24" ry="8" fill="#b01830"/><rect x="425" y="430" width="8" height="70" fill="#7a4a22" transform="rotate(25 430 460)"/><circle cx="470" cy="512" r="12" fill="#ffd23f"/>
<text x="400" y="110" text-anchor="middle" font-size="46" font-weight="bold" fill="#e8d8b8" font-family="sans-serif">미완성 대작</text><rect width="800" height="600" fill="url(#pgv)"/></svg></div><div class="ic" style="--a:#e8453c;--b:#f2c230"><div class="ihd"><span class="tag">ATELIER · 그림 속 세계로 잠입</span><h2>🎨 화가 게임</h2></div><p class="lead">붓길로 괴물을 가둬 <b>흑백 아틀리에를 명화로</b> 되돌려라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 색칠된 안전 구역에서 <b>흑백 구역</b>으로 나가면 <b>색깔 붓길</b>이 그려져요</span></li><li><i>2</i><span>붓길로 영역을 <b>빙 둘러싸고 안전 구역으로 돌아오면</b> <b>K = 봉인!</b> 안쪽이 명화로 변하고 갇힌 괴물이 사라져요 (3마리 이상 = 걸작 봉인)</span></li><li><i>3</i><span>괴물이 <b>붓길이나 나</b>를 건드리면 붓길이 끊겨 출발점으로 튕겨나요 (실수). 🐛갉아먹는 크롤러 · 🖤먹물을 쏘는 블롭 · 🌀왜곡 파동 코어</span></li><li><i>4</i><span>위험할 땐 <b>K = 색채 파동</b>으로 괴물을 밀어내고 얼려요 (🎨 물감 방울을 주워 충전)</span></li><li class="w"><i>★</i><span>한가운데 <b>입체파 코어</b>를 작은 고리 안에 가두면 명화 완성! 시간 제한 없음</span></li></ul></div>`,'▶ 붓 들고 잠입',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_painter={title:'화가 게임',run};
})();
