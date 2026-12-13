/* ===== ⚽ 축구선수 게임 — 단독 돌파 & 1:1 골키퍼 대결 (직업별 미니게임 · 축구선수 3→4단계) =====
 * 3D 게임(뒤쪽 높은 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 붉은 유니폼을 입고 뛴다. 동료 없이 혼자 하프라인에서 시작한다.
 * 조작: W A S D 드리블(눌러 방향을 바꾸는 리듬) · K 킥 (폰: 조이스틱 + K 버튼)
 *   · 수비수가 덤비면 바닥에 붉은 태클 선이 먼저 뜬다. 선에서 벗어나거나 A/D로 급전환(크루이프 턴)하면 헛태클 → 수비수가 넘어진다.
 *   · 박스 밖에서 K 짧게 = 공을 앞으로 길게 차놓고 치고 달린다(치달). 뺏기면 하이리스크.
 *   · 슛 존에서 K 짧게 = 낮고 빠른 땅볼 슛 / 길게 눌렀다 떼기 = 게이지 초록 구간에서 감아차기 (A/D 구석 · W 높게).
 *   · 골키퍼는 공격수의 시선과 위치를 따라 각을 좁힌다. 한쪽으로 몰아 쏠리게 한 뒤 반대 구석으로.
 * 3골을 넣으면 클리어. 공을 뺏기거나 슛이 막히면 하프라인에서 다시. 시간 제한은 없다.
 * 점수: 성공 1000 + 실패(뺏김·막힘·빗나감)가 적을수록 최대 +400. 등급(실패 횟수 기준) S 실패 0 · A 1 · B 2~3 · C 4+ */
(function(){
const GRADES=[['S',1300],['A',1200],['B',1050],['C',0]];
const XW=18,ZG=-52,ZS=4.6,GW=3.66,GH=2.44,ZONE=-28,GOALS=3;
const CSS=`#mgSoc{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSoc canvas.main{display:block;width:100%;height:100%}
#mgSoc .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSoc .hud b{font-size:20px;white-space:nowrap}
#mgSoc .hud .mid{text-align:center;font-size:17px}
#mgSoc .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgSoc .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgSoc .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgSoc .bar.f i{background:#7ed957}


#mgSoc .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgSoc .msg.on{opacity:1}
#mgSoc .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgSoc .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgSoc .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSoc .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSoc .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSoc .ov b{font-weight:800;color:#fff3b0}
#mgSoc .ov .keys{font-size:15px;color:#ffe9a8}
#mgSoc .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgSoc .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSoc .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSoc .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSoc .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgSoc .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSoc .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSoc .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSoc .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSoc .ic ul.rl li.w{border-left-color:#ff5a48}
#mgSoc .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSoc .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgSoc .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSoc .ov{padding:20px 16px 44px}#mgSoc .ic{gap:10px;padding:26px 22px 22px}#mgSoc .ic h2{font-size:34px}#mgSoc .ic p.lead{font-size:18px;line-height:1.4}#mgSoc .ic ul.rl{gap:6px}#mgSoc .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSoc .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSoc .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSoc .ic h2{font-size:36px}#mgSoc .ic ul.rl li{font-size:16px}}
#mgSoc .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSoc .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSoc .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgSoc .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgSoc .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgSoc .bar{height:5px;margin-top:2px}#mgSoc .hud b{font-size:16px}}
@media (pointer:coarse){#mgSoc .stick{display:block}#mgSoc .btn{display:flex}}







#mgSoc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgSoc .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSoc .radio.on{opacity:1}
#mgSoc .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgSoc .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgSoc .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgSoc .radio{top:36px;font-size:11.5px}#mgSoc canvas.map{top:34px;width:90px;height:58px}#mgSoc .hud b{font-size:16px}}

#mgSoc .ov{background:rgba(6,10,6,.94)}
#mgSoc .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgSoc .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgSoc .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgSoc .ic ul.rl li b{color:#ffe27a}
#mgSoc .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgSoc .ic p.lead{font-size:20px}#mgSoc .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgSoc .ic ul.rl li{font-size:16px}}
#mgSoc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgSoc .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSoc .fade.on{opacity:.85}
#mgSoc .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgSoc .bigmsg.on{opacity:1;transform:scale(1)}
#mgSoc .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgSoc .gauge.on{display:block}
#mgSoc .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgSoc .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgSoc .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgSoc .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgSoc .msg{font-size:28px;color:#fff}
#mgSoc .hud b{font-size:22px}
@media (max-width:600px){#mgSoc .bigmsg{font-size:44px}}
`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSocCss')){const s=document.createElement('style');s.id='mgSocCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgSoc';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a1226);scene.fog=new THREE.Fog(0x0a1226,70,170);
  const cam=new THREE.PerspectiveCamera(50,1,.1,220);
  scene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a6a3a,1.15));
  const sun=new THREE.DirectionalLight(0xfff4dc,.9);sun.position.set(14,40,16);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sgn=v=>v<0?-1:1;
  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,thump,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.linearRampToValueAtTime(f1,t+dur);f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);
    if(thump){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(thump,t);o.frequency.exponentialRampToValueAtTime(40,t+dur*.8);og.gain.setValueAtTime(vol*.9,t);og.gain.exponentialRampToValueAtTime(.001,t+dur*.85);o.connect(og);og.connect(a.destination);o.start(t);o.stop(t+dur)}}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  const sndKick=p=>noise(.14,500+p*500,.8,'lowpass',.5+p*.3,150+p*60),
    sndPass=()=>noise(.1,700,.8,'lowpass',.35,130),
    sndSlide=()=>noise(.32,1800,.6,'highpass',.22,0,700),
    sndTurn=()=>{noise(.1,2400,1,'bandpass',.12);tone(520,780,.1,'triangle',.1)},
    sndPost=()=>{noise(.12,3000,1,'highpass',.4);tone(900,880,.7,'triangle',.3);tone(1350,1320,.5,'sine',.15);tone(300,200,.25,'square',.12)},
    sndNet=()=>{noise(.55,700,.4,'lowpass',.55,0,300);noise(.3,3500,1,'highpass',.12)},
    sndSave=()=>{noise(.18,420,.8,'lowpass',.6,110)},
    sndWhistle=()=>{tone(2700,3000,.16,'sine',.12);setTimeout(()=>tone(2700,3000,.3,'sine',.12),200)},
    sndTackle=()=>{noise(.22,500,.6,'lowpass',.55,120)},
    sndWin=()=>{[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,f,.28,'triangle',.18),i*130))};
  /* 관중 함성 (잡음을 부풀려 물결처럼) */
  function cheerSnd(big){const a=ac();if(!a)return;const dur=big?3.4:1.1,t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const k=i/n;d[i]=(Math.random()*2-1)*Math.sin(Math.PI*Math.pow(k,.5))*(big?(.7+.3*Math.sin(k*40)):1)}
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(big?1300:900,t+dur*.5);f.Q.value=.5;const g=a.createGain();g.gain.value=big?.55:.28;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function groanSnd(){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(120,t+.9);f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.1,t+.15);g.gain.exponentialRampToValueAtTime(.001,t+.95);o.connect(f);f.connect(g);g.connect(a.destination);o.start(t);o.stop(t+1)}

  /* ---- 경기장 ---- */
  const PZ0=-56,PZ1=22,PL=PZ1-PZ0;
  const pitchTex=canvasTex(480,Math.round(PL*12),(g,w,h)=>{
    const X=x=>(x+20)*12,Z=z=>(z-PZ0)*12;
    for(let i=0;i<14;i++){g.fillStyle=i%2?'#2f8a3c':'#38993f';g.fillRect(0,i*h/14,w,h/14+1)}
    g.globalAlpha=.07;for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.fillRect(Math.random()*w,Math.random()*h,2,5)}g.globalAlpha=1;
    g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=3;
    g.strokeRect(X(-XW),Z(ZG),XW*2*12,Z(PZ1-1)-Z(ZG));
    g.beginPath();g.moveTo(X(-XW),Z(ZS-.6));g.lineTo(X(XW),Z(ZS-.6));g.stroke();
    g.beginPath();g.arc(X(0),Z(ZS-.6),9*12,Math.PI,2*Math.PI);g.stroke();
    g.strokeRect(X(-12),Z(ZG),24*12,16*12);g.strokeRect(X(-5.5),Z(ZG),11*12,5.5*12);
    g.beginPath();g.arc(X(0),Z(ZG+11),9*12,.2*Math.PI,.8*Math.PI);g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(X(0),Z(ZG+11),4,0,7);g.fill();
    g.setLineDash([10,9]);g.strokeStyle='rgba(255,230,120,.75)';g.lineWidth=4;g.beginPath();g.moveTo(X(-XW),Z(ZONE));g.lineTo(X(XW),Z(ZONE));g.stroke();g.setLineDash([]);
  });
  const pitch=new THREE.Mesh(new THREE.PlaneGeometry(40,PL),new THREE.MeshLambertMaterial({map:pitchTex}));pitch.rotation.x=-Math.PI/2;pitch.position.set(0,0,(PZ0+PZ1)/2);scene.add(pitch);
  BX(120,.2,150,M(0x14301a),0,-.12,-20);
  /* 골대 + 그물 */
  const netTex=canvasTex(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*8,0);g.lineTo(i*8,64);g.stroke();g.beginPath();g.moveTo(0,i*8);g.lineTo(64,i*8);g.stroke()}},6,3);
  const netMat=new THREE.MeshBasicMaterial({map:netTex,transparent:true,side:THREE.DoubleSide,depthWrite:false});
  const goalG=new THREE.Group();scene.add(goalG);
  const white=M(0xf4f4f4,{emissive:0x333333});
  CY(.07,.07,GH,white,-GW,GH/2,ZG,goalG);CY(.07,.07,GH,white,GW,GH/2,ZG,goalG);
  {const cb=CY(.07,.07,GW*2,white,0,GH,ZG,goalG);cb.rotation.z=Math.PI/2}
  const GD=2.4;
  const netBack=new THREE.Mesh(new THREE.PlaneGeometry(GW*2,GH),netMat);netBack.position.set(0,GH/2,ZG-GD);goalG.add(netBack);
  const netTop=new THREE.Mesh(new THREE.PlaneGeometry(GW*2,GD),netMat);netTop.rotation.x=Math.PI/2;netTop.position.set(0,GH,ZG-GD/2);goalG.add(netTop);
  for(const s of[-1,1]){const ns=new THREE.Mesh(new THREE.PlaneGeometry(GD,GH),netMat);ns.rotation.y=Math.PI/2;ns.position.set(s*GW,GH/2,ZG-GD/2);goalG.add(ns);const bk=CY(.04,.04,GD,white,s*GW,GH,ZG-GD/2,goalG);bk.rotation.x=Math.PI/2}
  /* 광고판 */
  const adTex=canvasTex(512,64,(g,w,h)=>{const cols=['#c8202a','#1a5ac8','#f0b020','#1a8a4a'],txt=['인생 마을','LIFE VILLAGE','⚽ SOCCER','인생 마을'];for(let i=0;i<4;i++){g.fillStyle=cols[i];g.fillRect(i*128,0,128,64);g.fillStyle='#fff';g.font='bold 22px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt[i],i*128+64,34)}},10,1);
  for(const s of[-1,1]){const b=BX(.3,1.1,PL-2,M(0xffffff,{map:adTex,emissive:0x555555}),s*(XW+1.6),.55,(PZ0+PZ1)/2);b.material.map.repeat.set(10,1)}
  {const b=BX(40,1.1,.3,M(0xffffff,{map:adTex,emissive:0x555555}),0,.55,ZG-4.2);b.material.map.repeat.set(4,1)}
  /* 관중석 */
  const crowd=[];const stepM=M(0x252b3c);
  for(const s of[-1,1])for(let t=0;t<4;t++){const x=s*(XW+4.4+t*1.9),h=1.1+t*1.2;BX(1.9,h,PL+4,stepM,x,h/2-.1,(PZ0+PZ1)/2);for(let z=PZ0+1;z<PZ1;z+=.95)crowd.push({x:x+rnd(-.5,.5),y:h+.4,z:z+rnd(-.2,.2),ph:rnd(0,6.28)})}
  for(let t=0;t<4;t++){const z=ZG-6.4-t*1.9,h=1.1+t*1.2;BX(46,h,1.9,stepM,0,h/2-.1,z);for(let x=-21;x<=21;x+=.95)crowd.push({x:x+rnd(-.2,.2),y:h+.4,z:z+rnd(-.5,.5),ph:rnd(0,6.28)})}
  const crowdMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.55,.8,.4),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);
  {const pal=[0xd8282e,0xffffff,0xd8282e,0x2a5cd6,0xf0c030,0xffffff,0x222222],c=new THREE.Color();crowd.forEach((p,i)=>{c.setHex(pal[Math.floor(Math.random()*pal.length)]);crowdMesh.setColorAt(i,c)})}
  scene.add(crowdMesh);const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{dummy.position.set(p.x,p.y+(cheer>.02?Math.max(0,Math.sin(t*9+p.ph+p.z*.25))*.55*cheer:0),p.z);dummy.updateMatrix();crowdMesh.setMatrixAt(i,dummy.matrix)});crowdMesh.instanceMatrix.needsUpdate=true}
  crowdUpdate(0);
  /* 조명탑 */
  for(const [x,z] of [[-27,-58],[27,-58],[-27,20],[27,20]]){CY(.35,.5,24,M(0x3a3f4c),x,12,z,null,8);BX(5,2.4,.6,MB(0xfffbe0),x*.9,24.5,z+(z<0?2:-2)).lookAt(0,0,-20)}
  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(34,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'축구선수',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xd8282e),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=PH/1.8;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  {const sh=BX(PH*.36,PH*.31,PH*.22,M(0xd8282e),0,PH*.58,0,me.g);BX(PH*.37,PH*.16,PH*.23,M(0xffffff),0,PH*.36,0,me.g);BX(PH*.16,PH*.1,.03,MB(0xffffff),0,PH*.62,-PH*.115,me.g);BX(PH*.37,.05,PH*.23,MB(0xffffff),0,PH*.735,0,me.g)}
  const shadow=(r)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m};
  const meSh=shadow(.7);
  /* 🧥 다른 선수들도 같은 직업 옷 (색만 팀 색). 3D 캐릭터를 못 만들면 아래 네모 인형을 쓴다. */
  function kitC(job,opt,skin,hair,sc){if(!W3.person)return null;let p=null;try{p=W3.person(Object.assign({male,age:26,skin,hair,costume:job,noProp:true},opt))}catch(e){p=null}if(!p||!p.costume)return null;
    const hb=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(2.1/Math.max(1.2,hb.max.y-hb.min.y));const g=new THREE.Group();g.add(p.g);g.scale.setScalar((sc||1)*SC);return{g,legs:p.legs,arms:p.arms,body:p.body}}
  function kitMan(shirt,shorts,skin,hair,gl){const c=kitC('축구선수',{swap:{[0xd8202a]:shirt},over:Object.assign({captain:null},gl?{armF:gl}:{})},skin,hair);if(c)return c;const g=new THREE.Group(),legs=[],arms=[];
    for(const x of[-.15,.15]){const l=new THREE.Group();l.position.set(x,.92,0);g.add(l);BX(.19,.5,.22,M(skin),0,-.66,0,l);BX(.22,.44,.25,M(shorts),0,-.2,0,l);BX(.22,.16,.3,M(0x15151a),0,-.9,.03,l);legs.push(l)}
    const body=new THREE.Group();g.add(body);BX(.58,.64,.34,M(shirt),0,1.28,0,body);
    for(const x of[-.37,.37]){const a=new THREE.Group();a.position.set(x,1.52,0);g.add(a);BX(.15,.34,.17,M(shirt),0,-.14,0,a);BX(.13,.3,.15,M(gl||skin),0,-.46,0,a);arms.push(a)}
    BX(.32,.34,.32,M(skin),0,1.78,0,g);BX(.34,.12,.34,M(hair),0,1.97,-.01,g);
    g.scale.setScalar(SC);return{g,legs,arms,body}}
  const SKINS=[0xf0c8a0,0xc89a70,0x8a5a3a,0xe8b890],HAIRS=[0x1a1208,0x3a2410,0xb08a40,0x0a0a0a];

  /* ---- 공 ---- */
  const ballTex=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#fafafa';g.fillRect(0,0,w,h);g.fillStyle='#161616';for(const [x,y] of [[16,16],[48,44],[80,14],[112,42],[64,8],[30,52],[100,56],[0,40],[128,20]]){g.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9)}g.fill()}});
  const ballMesh=new THREE.Mesh(new THREE.SphereGeometry(.23,16,12),new THREE.MeshLambertMaterial({map:ballTex}));scene.add(ballMesh);
  const ballSh=shadow(.25);

  /* ---- 상태 ---- */
  const P={x:0,z:ZS,vx:0,vz:0,pdx:0,pdz:-1,own:true,turnT:0,turnCD:0,sprintT:0,lock:0,ft:0,spin:0,kickT:0,fall:0};
  const B={x:0,y:.23,z:ZS-1,vx:0,vz:0,mode:'dribble',spin:0};
  let state='ready',ph='live',clock=0,goals=0,fails=0,resetT=0,slow=0,shake=0,msgT=0,lvl=1,startT=0,chargeing=false,chargeT=0,chidalCD=0;
  let shot=null,gScore=0,netBulge=0,fadeT=0;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};

  /* ---- 수비수 ---- */
  const DEF=[];let FRONT_Z=[-13,-22,-30.5];
  function mkDef(kind,i){const m=kitMan(i===3?0xe07020:0x2a5cd6,0xf0f0f0,SKINS[i%4],HAIRS[(i+1)%4]);scene.add(m.g);const sh=shadow(.7);
    const tel=new THREE.Group();const tb=new THREE.Mesh(new THREE.BoxGeometry(1.7,.04,1),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.4,depthWrite:false}));tb.position.z=.5;tel.add(tb);
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.85,1.1,3),new THREE.MeshBasicMaterial({color:0xff4a3a,transparent:true,opacity:.6,depthWrite:false}));tip.rotation.x=Math.PI/2;tip.position.set(0,.04,1.1);tel.add(tip);tel.position.y=.07;tel.visible=false;scene.add(tel);
    return{kind,m,sh,tel,tb,tip,x:0,z:0,hx:0,hz:0,st:'hold',t:0,dur:.85,dx:0,dz:1,cd:1,face:0,hit:false,dodged:false,spd:5.3,Lt:6.6,ph:rnd(0,6)}}
  for(let i=0;i<3;i++)DEF.push(mkDef('front',i));DEF.push(mkDef('press',3));DEF[3].spd=6.7;
  /* ---- 골키퍼 ---- */
  const gkm=kitMan(0xffd23f,0x15151a,0xe8b890,0x2a1a0a,0xffffff);scene.add(gkm.g);const gkSh=shadow(.8);
  const GK={x:0,z:ZG+.7,vx:0,st:'guard',t:0,tgt:0,react:.28,lean:0,leap:0,dive:0};

  /* ---- 입력 ---- */
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK'){e.preventDefault();kup()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='⚽<br>K 킥';
  wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',()=>kup());kb.addEventListener('pointercancel',()=>kup());

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const fade=document.createElement('div');fade.className='fade';wrap.appendChild(fade);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const gauge=document.createElement('div');gauge.className='gauge';gauge.innerHTML='<div class="gb"><i class="sw"></i><i class="fl"></i></div><small>감아차기 — 초록 구간에서 K를 떼라 (A/D 구석 · W 높게)</small>';wrap.appendChild(gauge);
  const glFl=gauge.querySelector('.fl');
  const map=document.createElement('canvas');map.className='map';map.width=64;map.height=124;wrap.appendChild(map);const mg2=map.getContext('2d');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?66:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 이펙트 (잔디 · 반짝) ---- */
  const fx=[];const fxGeo=new THREE.BoxGeometry(.14,.1,.14);
  function burst(x,z,col,n,up,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,.1,z);scene.add(m);const a=rnd(0,6.28),v=rnd(.5,1)*(sp||3);fx.push({m,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.5,1)*(up||3),g:12,life:rnd(.5,.9),t:0})}}
  function sparks(x,y,z,col,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,y,z);scene.add(m);const a=rnd(0,6.28),b=rnd(-1,1),v=rnd(2,6);fx.push({m,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:b*v,g:5,life:rnd(.5,1.1),t:0})}}
  const tmat={};

  /* ---- 시작 / 초기화 ---- */
  function resetAttempt(first){
    ph='live';shot=null;chargeing=false;gauge.classList.remove('on');
    P.x=0;P.z=ZS;P.vx=P.vz=0;P.pdx=0;P.pdz=-1;P.own=true;P.turnT=0;P.turnCD=0;P.sprintT=0;P.lock=0;P.fall=0;P.kickT=0;
    B.mode='dribble';B.x=0;B.z=ZS-.95;B.y=.23;B.vx=B.vz=0;
    const xs=[rnd(-6,-1),rnd(2,7),rnd(-6,5)];
    DEF.forEach((d,i)=>{d.st='hold';d.cd=1.1+i*.2;d.hit=false;d.dodged=false;d.t=0;d.tel.visible=false;d.m.g.rotation.x=0;d.m.g.position.y=0;
      if(d.kind==='press'){d.x=rnd(-2,2);d.z=ZS+7.5;d.hx=d.x;d.hz=d.z}else{d.hx=xs[i];d.hz=FRONT_Z[i]+rnd(-1.2,1.2);d.x=d.hx;d.z=d.hz}
      d.dur=Math.max(.62,.88-.06*goals);d.spd=(d.kind==='press'?6.7:5.3)*(1+.05*goals)});
    GK.x=0;GK.z=ZG+.7;GK.vx=0;GK.st='guard';GK.t=0;GK.lean=0;GK.dive=0;
    startT=clock;
  }
  function startGame(){state='play';resetAttempt(true);sndWhistle();say('⚽ 하프라인 — 혼자 돌파해 3골을 넣어라!',3);cheer=.5;cheerSnd(false)}

  /* ---- 실패 · 재시작 ---- */
  function lose(why,msgTxt,away){
    if(ph!=='live'&&ph!=='shot')return;
    ph='dead';fails++;resetT=1.9;P.lock=1.2;P.own=false;chargeing=false;gauge.classList.remove('on');
    if(B.mode==='dribble'||B.mode==='loose'){B.mode='loose';const a=away||{x:rnd(-1,1),z:rnd(-1,1)},L=Math.hypot(a.x,a.z)||1;B.vx=a.x/L*8;B.vz=a.z/L*8}
    shake=Math.max(shake,.5);dmg.style.opacity=.8;setTimeout(()=>dmg.style.opacity=0,320);groanSnd();say(msgTxt,1.9);
  }
  function addGoal(){
    ph='dead';goals++;resetT=2.9;slow=.9;shake=.9;cheer=1;cheerSnd(true);netBulge=1;sndNet();gScore=1;
    sparks(B.x,1.2,ZG-1,0xffffff,26);sparks(B.x,1.4,ZG-1,0xffd447,16);
    shout(goals>=GOALS?'⚽ 3 GOAL!':'⚽ GOAL!',2.4);
  }

  /* ---- 킥 ---- */
  function inZone(){return P.z<=ZONE}
  function kdown(){
    if(state!=='play'||ph!=='live'||P.lock>0)return;
    if(!(B.mode==='dribble'))return;
    if(inZone()){chargeing=true;chargeT=0;gauge.classList.add('on')}
    else if(chidalCD<=0){/* 치달 */
      const sp=Math.hypot(P.vx,P.vz);let dx=P.pdx,dz=P.pdz;if(sp>1){dx=P.vx/sp;dz=P.vz/sp}
      B.mode='loose';B.vx=dx*22;B.vz=dz*22;P.own=false;P.sprintT=1.15;chidalCD=.6;P.kickT=.3;sndPass();burst(P.x,P.z,0x3a8a3a,6,2,3);say('치고 달려라!',.9)}
  }
  function kup(){
    if(!chargeing)return;chargeing=false;gauge.classList.remove('on');
    if(state!=='play'||ph!=='live'||B.mode!=='dribble')return;
    let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;
    const tap=chargeT<.22;
    const g=gaugeVal(chargeT);
    launch(tap,g,ix,iz);
  }
  const gaugeVal=t=>{const s=((t-.22)/.7)%2;const v=s<=1?s:2-s;return clamp(v,0,1)};
  function launch(tap,g,ix,iz){
    const dist=B.z-ZG;let xT,yT,speed,T,P1x,P1y,type,perfect=false,bend=0,s=0;
    if(Math.abs(ix)>.3)s=sgn(ix);
    const high=iz<-.35;
    if(tap){type='tap';speed=26+clamp((20-dist)*.3,0,3);yT=.2;
      xT=s?s*(GW-.7):GK.x;
      P1x=(B.x+xT)/2;P1y=.35}
    else{type='curl';perfect=g>=.62&&g<=.93;
      if(!s)s=-(Math.abs(GK.x)<.4?1:sgn(GK.x));
      xT=s*(GW-.45)*clamp(.9+g*.1,.9,1);yT=high?2.05:1.25;speed=perfect?29:(g<.62?19:29);
      bend=clamp(dist*.2,2.6,5.5)*(perfect?1:.5);
      if(g>.93){yT=GH+1.4}
      if(g<.35)bend*=.6;
      P1x=(B.x+xT)/2-s*bend;P1y=(.23+yT)/2+1.1}
    T=Math.max(.22,dist/speed);
    shot={t:0,T,type,perfect,x0:B.x,y0:B.y,z0:B.z,x1:P1x,y1:P1y,z1:(B.z+ZG)/2,x2:xT,y2:yT,z2:ZG,s,g,done:false,pred:0,corrected:false};
    /* 골키퍼는 공이 나가는 방향을 보고 판단한다 */
    const readIt=Math.random()<(type==='curl'?(perfect?.22:.5):1);
    if(type==='curl'&&!readIt)shot.pred=clamp(2*P1x-B.x,-3.4,3.4);else shot.pred=xT;
    GK.st='dive';GK.t=0;GK.react=type==='tap'?.26:.3;GK.tgt=clamp(shot.pred,-3.4,3.4);GK.rush=0;
    ph='shot';P.own=false;P.lock=3;B.mode='shot';P.kickT=.4;
    sndKick(tap?.2:g);say(tap?'땅볼 슛!':(perfect?'💥 완벽한 감아차기!':(g>.93?'너무 세게 찼다!':'감아차기!')),1);
    cheer=Math.max(cheer,.15);
  }
  function shotPos(u){const a=(1-u)*(1-u),b=2*(1-u)*u,c=u*u;return[a*shot.x0+b*shot.x1+c*shot.x2,a*shot.y0+b*shot.y1+c*shot.y2,a*shot.z0+b*shot.z1+c*shot.z2]}
  function shotArrive(){
    shot.done=true;const bx=B.x,by=B.y;
    /* 골대 */
    const ap=Math.abs(bx);
    if(Math.abs(ap-GW)<.16&&by<GH+.1){sndPost();sparks(bx,by,ZG,0xfff0b0,14);shake=.7;B.mode='loose';B.vx=-sgn(bx)*rnd(2,5);B.vz=rnd(5,9);lose('post','🥅 골대를 강타! 아깝다…');return}
    if(Math.abs(by-GH)<.13&&ap<GW){sndPost();sparks(bx,by,ZG,0xfff0b0,14);shake=.7;B.mode='loose';B.vx=rnd(-3,3);B.vz=rnd(6,9);lose('bar','🥅 크로스바를 맞았다! 아깝다…');return}
    if(ap>GW+.1||by>GH+.1){B.mode='loose';B.vx=rnd(-2,2);B.vz=rnd(-2,-5)*0;B.vz=-3;lose('out','🥅 골문을 벗어났다…',{x:0,z:1});return}
    /* 골키퍼 */
    const dx=Math.abs(GK.x-bx);
    const reachX=1.1+(GK.st==='dive'?.3:0),reachY=.85+(dx<.55?1.5:(dx<1?.55:.15));
    const legs=shot.type==='tap'&&by<.4&&dx<.3&&Math.abs(GK.vx)>1.6;
    if(dx<reachX&&by<reachY&&!legs){sndSave();sparks(bx,by,ZG+.5,0xffffff,10);B.mode='loose';B.vx=rnd(-4,4);B.vz=rnd(5,9);GK.lean=sgn(bx-GK.x);lose('save','🧤 골키퍼 선방!');return}
    /* 골 */
    B.mode='net';B.vx=B.vx*.1;B.vz=-3;addGoal();
  }

  /* ---- 한 프레임 ---- */
  let started=false;
  function step(dt){
    if(slow>0){slow-=dt;dt*=.35}
    clock+=dt;P.ft+=dt;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(cheer>0)cheer=Math.max(0,cheer-dt*.28);
    if(netBulge>0)netBulge=Math.max(0,netBulge-dt*1.1);
    shake=Math.max(0,shake-dt*2.2);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.vy-=f.g*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.material.opacity=1-f.t/f.life;if(f.t>=f.life){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    if(state!=='play')return;
    if(chidalCD>0)chidalCD-=dt;
    /* 입력 */
    let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;const L=Math.hypot(ix,iz);if(L<.15){ix=iz=0}else if(L>1){ix/=L;iz/=L}
    if(P.lock>0){P.lock-=dt;ix=iz=0}
    const il=Math.hypot(ix,iz);
    if(P.turnT>0)P.turnT-=dt;if(P.turnCD>0)P.turnCD-=dt;if(P.sprintT>0)P.sprintT-=dt;if(P.kickT>0)P.kickT-=dt;
    /* 크루이프 턴 (급전환) */
    if(il>.5&&P.own&&P.turnCD<=0&&ph==='live'){const sp=Math.hypot(P.vx,P.vz);if(sp>3.6){const nx=ix/il,nz=iz/il;if((nx*P.vx+nz*P.vz)/sp<-.2){P.turnT=.45;P.turnCD=1;P.vx=nx*9.6;P.vz=nz*9.6;P.spin=0;burst(P.x,P.z,0x3a8a3a,7,2.2,3);sndTurn();say('크루이프 턴!',.8)}}}
    const tgtSp=P.sprintT>0?11.4:(P.own?6.4:8.6);
    if(P.fall>0){P.fall-=dt}
    const acc=P.turnT>0?60:42;
    P.vx+=clamp(ix*tgtSp-P.vx,-acc*dt,acc*dt);P.vz+=clamp(iz*tgtSp-P.vz,-acc*dt,acc*dt);
    if(ph==='dead'&&P.lock>0){P.vx*=.9;P.vz*=.9}
    P.x=clamp(P.x+P.vx*dt,-XW+.8,XW-.8);P.z=clamp(P.z+P.vz*dt,ZG+1.4,ZS+9);
    if(P.turnT>0)P.spin+=dt*14;
    const sp=Math.hypot(P.vx,P.vz);
    /* 공 */
    if(B.mode==='dribble'){let dx=P.pdx,dz=P.pdz;if(sp>.8){dx=P.vx/sp;dz=P.vz/sp;P.pdx=dx;P.pdz=dz}
      const k=1-Math.exp(-dt*(P.turnT>0?18:12));B.x+=(P.x+dx*.95-B.x)*k;B.z+=(P.z+dz*.95-B.z)*k;B.y=.23+(sp>1?Math.abs(Math.sin(P.ft*9))*.12:0);B.spin+=sp*dt*3}
    else if(B.mode==='loose'){
      B.x+=B.vx*dt;B.z+=B.vz*dt;const f=Math.exp(-dt*1.9);B.vx*=f;B.vz*=f;B.y=.23;B.spin+=Math.hypot(B.vx,B.vz)*dt*3;
      if(Math.abs(B.x)>XW-.3){B.x=clamp(B.x,-XW+.3,XW-.3);B.vx*=-.5}
      if(B.z>ZS+9.5){B.z=ZS+9.5;B.vz*=-.5}if(B.z<ZG+.5){B.z=ZG+.5;B.vz*=-.4}
      if(ph==='live'&&!P.own&&P.lock<=0&&Math.hypot(B.x-P.x,B.z-P.z)<1.25){P.own=true;B.mode='dribble';P.sprintT=Math.min(P.sprintT,.2);sndPass()}
      if(ph==='live'){for(const d of DEF)if((d.st==='hold'||d.st==='rise')&&Math.hypot(B.x-d.x,B.z-d.z)<.95){lose('steal','🛡️ 수비수가 공을 가로챘다!',{x:B.x-P.x,z:B.z-P.z});break}}}
    else if(B.mode==='shot'&&shot){
      shot.t+=dt;const u=Math.min(1,shot.t/shot.T),p=shotPos(u);B.x=p[0];B.y=Math.max(.23,p[1]);B.z=p[2];B.spin+=dt*26;
      if(!shot.corrected&&u>=.5&&shot.type==='curl'){shot.corrected=true;GK.tgt=clamp(shot.x2,-3.4,3.4)*.9+GK.tgt*.1;GK.t2=1}
      if(u>=1&&!shot.done)shotArrive()}
    else if(B.mode==='net'){B.z=Math.max(ZG-GD+.35,B.z+B.vz*dt);B.vz*=.93;B.y=Math.max(.23,B.y-dt*1.4)}
    /* 수비수 */
    if(ph==='live')for(const d of DEF)updDef(d,dt);
    /* 골키퍼 */
    updGK(dt);
    /* 차징 */
    if(chargeing){if(!inZone()||B.mode!=='dribble'){chargeing=false;gauge.classList.remove('on')}else{chargeT+=dt;const g=chargeT<.22?0:gaugeVal(chargeT);glFl.style.width=(g*100)+'%'}}
    /* 재시작 */
    if(ph==='dead'){resetT-=dt;if(resetT<.35&&fadeT<=0){fadeT=1;fade.classList.add('on')}
      if(resetT<=0){fadeT=0;if(goals>=GOALS&&gScore){finish(true);return}gScore=0;resetAttempt();sndWhistle();setTimeout(()=>fade.classList.remove('on'),30)}}
  }
  function updDef(d,dt){
    const dp=Math.hypot(P.x-d.x,P.z-d.z);
    if(d.st==='hold'){
      d.cd-=dt;let tx,tz,spd=d.spd;
      if(d.kind==='press'){if(clock-startT>1.3){tx=P.x;tz=P.z}else{tx=d.x;tz=d.z}}
      else{if(dp<10.5){tx=P.x;tz=P.z;spd*=1.12}else{tx=d.hx+(P.x-d.hx)*.72;tz=d.hz}}
      const ddx=tx-d.x,ddz=tz-d.z,dd=Math.hypot(ddx,ddz);
      if(dd>.3){const mv=Math.min(dd,spd*dt);d.x+=ddx/dd*mv;d.z+=ddz/dd*mv;d.face=Math.atan2(ddx,ddz);d.run=true}else d.run=false;
      for(const o of DEF)if(o!==d&&o.st==='hold'){const ox=d.x-o.x,oz=d.z-o.z,od=Math.hypot(ox,oz);if(od<1.3&&od>.01){d.x+=ox/od*.03;d.z+=oz/od*.03}}
      if(dp<3.9&&d.cd<=0&&P.turnT<=0&&ph==='live'&&B.mode!=='shot'){d.st='wind';d.t=0;d.run=false;d.tel.visible=true;aimDef(d,true)}
    }else if(d.st==='wind'){
      d.t+=dt;d.run=false;
      if(d.t<d.dur*.55)aimDef(d,false);
      const lock=d.t>=d.dur*.55,pulse=lock?.55+.35*Math.sin(d.t*38):.28+.25*(d.t/d.dur);
      d.tb.material.opacity=pulse;d.tip.material.opacity=lock?.9:.5;
      d.tb.material.color.setHex(lock?0xff1a1a:0xff6a3a);
      d.face=Math.atan2(d.dx,d.dz);
      if(d.t>=d.dur){d.st='slide';d.t=0;d.hit=false;d.dodged=false;sndSlide();d.tel.visible=false}
    }else if(d.st==='slide'){
      d.t+=dt;const v=15*(1-d.t/.5*.5);d.x+=d.dx*v*dt;d.z+=d.dz*v*dt;d.x=clamp(d.x,-XW+.5,XW-.5);
      const pd=Math.hypot(P.x-d.x,P.z-d.z),bd=Math.hypot(B.x-d.x,B.z-d.z);
      if(ph==='live'&&!d.hit){
        if(P.turnT>0&&pd<1.6&&!d.dodged){d.dodged=true;burst(d.x,d.z,0x3a8a3a,12,3,4);cheerSnd(false);cheer=Math.max(cheer,.35);say('헛태클! 제쳤다!',1.2);sndTackle()}
        else if(P.turnT<=0&&(pd<1.05||((B.mode==='dribble'||B.mode==='loose')&&bd<.9))){d.hit=true;sndTackle();burst(d.x,d.z,0x3a8a3a,14,3.5,4);lose('tackle','🦶 태클에 공을 뺏겼다!',{x:d.dx,z:d.dz})}}
      if(d.t>=.42){d.st='down';d.t=0;if(!d.hit&&!d.dodged&&ph==='live'&&dp<9){d.dodged=true;cheerSnd(false);say('헛태클! 제쳤다!',1)}}
    }else if(d.st==='down'){d.t+=dt;if(d.t>=1.1){d.st='rise';d.t=0}}
    else if(d.st==='rise'){d.t+=dt;if(d.t>=.55){d.st='hold';d.cd=2.1;d.t=0}}
  }
  function aimDef(d,first){
    const ax=P.x+P.vx*.42,az=P.z+P.vz*.42;let dx=ax-d.x,dz=az-d.z;const L=Math.hypot(dx,dz)||1;d.dx=dx/L;d.dz=dz/L;
    d.tel.position.x=d.x;d.tel.position.z=d.z;d.tel.rotation.y=Math.atan2(d.dx,d.dz);d.tb.scale.z=d.Lt;d.tb.position.z=d.Lt/2;d.tip.position.z=d.Lt+.4}
  function updGK(dt){
    if(GK.st==='guard'){
      const d=B.z-ZG;let tx=clamp(B.x*.42+P.pdx*.8,-2.7,2.7);
      const tz=ZG+.7+clamp((26-d)*.11,0,2.4);
      const dxm=tx-GK.x;GK.vx=clamp(dxm*4,-4.4,4.4);GK.x+=GK.vx*dt;GK.z+=(tz-GK.z)*Math.min(1,dt*2.5);
      if(ph==='live'&&B.mode==='dribble'&&Math.hypot(B.x-GK.x,B.z-GK.z)<7.2&&!chargeing){GK.st='rush';GK.t=0}
      if(ph==='dead'){GK.st='guard'}
    }else if(GK.st==='rush'){
      GK.t+=dt;if(ph!=='live'||B.mode!=='dribble'){GK.st='guard';return}
      const dx=B.x-GK.x,dz=B.z-GK.z,dd=Math.hypot(dx,dz);if(GK.t>.25){GK.vx=dx/(dd||1)*6.3;GK.x+=GK.vx*dt;GK.z+=dz/(dd||1)*6.3*dt}
      if(dd<1.15){lose('gk','🧤 키퍼가 먼저 공을 잡았다! 너무 가까이 갔다',{x:0,z:1});GK.st='guard'}
      if(dd>9)GK.st='guard'
    }else if(GK.st==='dive'){
      GK.t+=dt;if(GK.t>GK.react){const dxm=GK.tgt-GK.x,v=clamp(dxm*8,-6.4,6.4)*(GK.t2?.8:1);GK.vx=v;GK.x+=v*dt;GK.lean=clamp(dxm*.4,-1.4,1.4)}else GK.vx=0;
      GK.z+=((ZG+.9)-GK.z)*Math.min(1,dt*3);
      if(ph==='dead'&&GK.t>.9){GK.st='guard';GK.lean=0;GK.t2=0}
      GK.x=clamp(GK.x,-GW-.4,GW+.4)}
  }
  function finish(ok){
    if(state==='over')return;state='over';
    const sc=Math.round(1000+clamp(400-fails*50,0,400));
    const g=fails<=0?'S':fails===1?'A':fails<=3?'B':'C';
    end={score:sc,grade:g,stats:{escaped:true,goals,fails,time:Math.round(clock)}};
    sndWin();cheer=1;cheerSnd(true);shout('🏆 3골! 경기 종료!',4);
    setTimeout(()=>overlay(`<h2>⚽ 해트트릭 달성!</h2><p>혼자 하프라인에서 수비를 뚫고 3골을 넣었다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>골 ${goals} · 실패 ${fails}번 · 걸린 시간 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),1500)}
  let end=null;
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 그리기 ---- */
  let camX=0,camZ=ZS+12;
  function draw(){
    const t=clock;
    /* 플레이어 */
    meRoot.position.set(P.x,P.kickT>0?0:0,P.z);
    const face=Math.atan2(P.pdx,P.pdz);
    me.g.rotation.y=face+(P.turnT>0?P.spin:0);
    me.g.rotation.x=ph==='dead'&&P.lock>.6&&B.mode!=='net'&&!gScore?-.5:0;
    if(P.kickT>0&&me.legs&&me.legs[0]){me.legs[0].rotation.x=-1.1}
    else{const mv=Math.hypot(P.vx,P.vz)>.6&&state==='play';if(mv)pose(me,'run',P.ft*60*.016*(P.sprintT>0?1.6:1.15));else pose(me,state==='over'?'wave':'idle',clock)}
    meSh.position.set(P.x,.04,P.z);
    /* 공 */
    ballMesh.position.set(B.x,B.y,B.z);ballMesh.rotation.x=B.spin;ballSh.position.set(B.x,.04,B.z);ballSh.scale.setScalar(Math.max(.5,1-B.y*.12));
    /* 수비수 */
    for(const d of DEF){const m=d.m,g=m.g;g.position.set(d.x,0,d.z);g.rotation.y=d.st==='hold'||d.st==='wind'?(d.run||d.st==='wind'?d.face:Math.atan2(P.x-d.x,P.z-d.z)):d.face;
      let rx=0,py=0;if(d.st==='slide'){rx=-1.2;py=.32}else if(d.st==='down'){rx=-1.45;py=.3+.0}else if(d.st==='rise'){rx=-1.45*(1-d.t/.55);py=.3*(1-d.t/.55)}
      g.rotation.x=rx;g.position.y=py;
      const sw=d.run?Math.sin(t*10+d.ph)*.8:0;m.legs[0].rotation.x=d.st==='slide'?-.4:sw;m.legs[1].rotation.x=d.st==='slide'?.5:-sw;
      m.arms[0].rotation.x=d.run?-sw:(d.st==='wind'?-.6:0);m.arms[1].rotation.x=d.run?sw:(d.st==='wind'?-.6:0);
      d.sh.position.set(d.x,.04,d.z)}
    /* 골키퍼 */
    {const g=gkm.g;g.position.set(GK.x,GK.st==='dive'&&GK.t>GK.react?Math.abs(GK.lean)*.35:0,GK.z);g.rotation.y=Math.atan2(P.x-GK.x,P.z-GK.z)*.6;g.rotation.z=-GK.lean*(GK.st==='dive'&&GK.t>GK.react?.9:.0);
      const open=GK.st==='guard'||GK.st==='rush';gkm.arms[0].rotation.z=open?.6:2.4;gkm.arms[1].rotation.z=open?-.6:-2.4;gkm.arms[0].rotation.x=gkm.arms[1].rotation.x=open?-.5:0;
      const sw=Math.sin(t*10)*.5*(Math.abs(GK.vx)>.5?1:0);gkm.legs[0].rotation.x=sw;gkm.legs[1].rotation.x=-sw;gkSh.position.set(GK.x,.04,GK.z)}
    /* 그물 출렁임 */
    {const nb=netBulge;netBack.position.z=ZG-GD-nb*1.1*Math.sin(clock*18)*(nb);netBack.scale.set(1,1+nb*.12,1)}
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    /* 카메라 */
    const shotBlend=(ph==='shot'||B.mode==='net'||(ph==='dead'&&B.z<ZG+9))?1:0;
    const tcx=P.x*.55,tcz=Math.max(P.z+12.5,ZG+17);
    camX+=(tcx-camX)*Math.min(1,.09*60*.016);camZ+=(tcz-camZ)*Math.min(1,.09*60*.016);
    const sh=shake;
    cam.position.set(camX+(sh?rnd(-1,1)*sh*.4:0),13.2+(sh?rnd(-1,1)*sh*.25:0),camZ);
    const lz=shotBlend?ZG+5:camZ-23;
    cam.lookAt(camX*.8,0,lz);
    /* HUD */
    hpE.textContent='⚽ '+goals+' / '+GOALS;rtE.textContent='✖ '+fails;
    midE.innerHTML=state==='ready'?'':`<small>${GOALS-goals}골 남음 · 하프라인에서 단독 돌파</small>`;
    const zone=inZone();
    prompt.textContent=chargeing?'🎯 K를 떼어라 — 초록 구간!':(ph==='live'&&B.mode==='dribble'?(zone?'🎯 슛 존! K 짧게: 땅볼 · 길게: 감아차기':'↔ A/D 급전환: 크루이프 턴 · K: 치고 달리기'):(ph==='live'?'🏃 공을 되찾아라':''));
    prompt.classList.toggle('hot',zone&&ph==='live'&&B.mode==='dribble');
    /* 지도 */
    mg2.clearRect(0,0,64,124);mg2.fillStyle='#2a7a35';mg2.fillRect(0,0,64,124);
    const mx=x=>(x+XW)/(XW*2)*64,mz=z=>(z-ZG)/(ZS+10-ZG)*124;
    mg2.strokeStyle='rgba(255,255,255,.7)';mg2.strokeRect(1,1,62,122);mg2.strokeRect(mx(-12),1,mx(12)-mx(-12),mz(ZG+16));mg2.strokeStyle='rgba(255,230,120,.8)';mg2.beginPath();mg2.moveTo(0,mz(ZONE));mg2.lineTo(64,mz(ZONE));mg2.stroke();
    mg2.fillStyle='#ffd23f';mg2.fillRect(mx(GK.x)-3,mz(GK.z)-2,6,4);
    for(const d of DEF){mg2.fillStyle=d.st==='wind'?'#ff3a3a':d.st==='slide'?'#ff9a3a':'#4a8aff';mg2.beginPath();mg2.arc(mx(d.x),mz(d.z),3,0,7);mg2.fill()}
    mg2.fillStyle='#fff';mg2.beginPath();mg2.arc(mx(P.x),mz(P.z),3.6,0,7);mg2.fill();mg2.fillStyle='#ff4a4a';mg2.beginPath();mg2.arc(mx(P.x),mz(P.z),2.2,0,7);mg2.fill();
    mg2.fillStyle='#fff';mg2.fillRect(mx(B.x)-1.5,mz(B.z)-1.5,3,3);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[축구선수 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__socDbg={P,B,DEF,GK,keys,step:dt=>step(dt),draw,kdown,kup,get state(){return state},get ph(){return ph},get goals(){return goals},get fails(){return fails},get shot(){return shot},finish:()=>finish(true),cleanup:()=>cleanup(),resetAttempt,setGoals:v=>{goals=v;gScore=0},setChargeT:v=>chargeT=v,get chargeT(){return chargeT}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1226"/><stop offset="1" stop-color="#1a2a4a"/></linearGradient><radialGradient id="svg2" cx="50%" cy="60%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient><filter id="sgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter></defs>
<rect width="800" height="600" fill="url(#sg)"/><rect y="150" width="800" height="450" fill="#2a8a3a"/><polygon points="0,600 800,600 560,150 240,150" fill="#35a047"/><polygon points="120,600 330,600 372,150 330,150" fill="#2f9140" opacity=".6"/><polygon points="480,600 690,600 470,150 430,150" fill="#2f9140" opacity=".6"/>
<g stroke="#fff" stroke-width="3" fill="none" opacity=".85"><polygon points="240,150 560,150 680,260 120,260"/><line x1="40" y1="470" x2="760" y2="470"/><ellipse cx="400" cy="470" rx="130" ry="26"/></g>
<g fill="#fff"><rect x="350" y="120" width="100" height="4"/><rect x="350" y="120" width="4" height="32"/><rect x="446" y="120" width="4" height="32"/></g><g stroke="#fff" stroke-width="1" opacity=".5"><line x1="354" y1="124" x2="446" y2="124"/><line x1="380" y1="122" x2="380" y2="150"/><line x1="400" y1="122" x2="400" y2="150"/><line x1="420" y1="122" x2="420" y2="150"/></g>
<g fill="#050810"><ellipse cx="400" cy="152" rx="16" ry="4" opacity=".5"/><rect x="391" y="130" width="18" height="22" rx="4"/><circle cx="400" cy="125" r="6"/></g><rect x="388" y="132" width="24" height="12" rx="3" fill="#ffd23f"/>
<g fill="#13234a"><ellipse cx="300" cy="300" rx="26" ry="6" opacity=".6"/><rect x="286" y="262" width="28" height="38" rx="7"/><circle cx="300" cy="254" r="9"/></g><g fill="#13234a"><ellipse cx="520" cy="370" rx="32" ry="8" opacity=".6"/><rect x="503" y="322" width="34" height="48" rx="8"/><circle cx="520" cy="312" r="11"/></g>
<polygon points="520,372 560,470 600,470 548,372" fill="#ff2a2a" opacity=".35"/><polygon points="548,470 600,470 574,500" fill="#ff4a3a" opacity=".55"/>
<g fill="#07100a"><ellipse cx="300" cy="560" rx="52" ry="12" opacity=".5"/><rect x="274" y="470" width="52" height="86" rx="14"/><circle cx="300" cy="452" r="18"/><rect x="262" y="486" width="18" height="46" rx="7" fill="#d8282e"/></g><rect x="274" y="474" width="52" height="30" rx="8" fill="#d8282e"/><circle cx="352" cy="558" r="14" fill="#fff" stroke="#111" stroke-width="3"/>
<ellipse cx="150" cy="40" rx="100" ry="24" fill="#fffbe0" opacity=".5" filter="url(#sgl)"/><ellipse cx="650" cy="40" rx="100" ry="24" fill="#fffbe0" opacity=".5" filter="url(#sgl)"/>
<rect width="800" height="600" fill="url(#svg2)"/></svg></div><div class="ic" style="--a:#3ddc6a;--b:#ffe27a"><div class="ihd"><span class="tag">SOLO RUN · 1 ON 1</span><h2>⚽ 축구선수 게임</h2></div><p class="lead">동료 없이 <b>하프라인에서 혼자</b> 수비수를 따돌리고, <b>골키퍼와의 1:1</b>에서 <b>3골</b>을 넣어라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 드리블 — 수비수가 덤비면 바닥에 <b>붉은 태클 선</b>이 뜬다. 선에서 비키거나 <b>A/D 급전환</b>(크루이프 턴)으로 헛태클을 유도!</span></li><li><i>2</i><span><b>박스 밖에서 K 짧게</b> — 공을 앞으로 길게 차놓고 <b>치고 달린다</b>. 수비수 사이 틈을 뚫지만, 길게 차면 뺏길 수 있다</span></li><li><i>3</i><span><b>슛 존에서 K</b> — 짧게: 낮고 빠른 <b>땅볼 슛</b> · 길게 눌렀다 떼기: 게이지 <b>초록 구간</b>에서 <b>감아차기</b> (A/D 구석 · W 높게)</span></li><li class="w"><i>!</i><span>골키퍼는 각을 좁힌다 — 한쪽으로 몰아 <b>쏠리게 한 뒤 반대 구석</b>으로! 뺏기거나 막히면 하프라인에서 다시</span></li></ul></div>`,'▶ 킥오프',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_soccer={title:'축구선수 게임',run};
})();
