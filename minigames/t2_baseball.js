/* ===== ⚾ 야구선수 게임 — 타구 추적 & 다이빙 캐치 (직업별 미니게임 · 야구선수 3→4단계) =====
 * 3D 게임(홈플레이트 뒤에서 외야를 내려다보는 쿼터뷰). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 외야수 유니폼과 글러브를 끼고 뛴다.
 * 조작: W A S D 전력 질주 · K 다이빙 캐치 / 펜스 앞에서는 점프 캐치 (폰: 조이스틱 + K 버튼)
 *   · 타격음 "딱!" 과 함께 공이 솟구치면 잔디에 공 그림자와 낙구 링이 뜬다. 링은 처음엔 넓고 흐릿하다가 점점 좁혀지며 정확한 위치를 알려준다.
 *   · 링 안에 먼저 서 있으면 자동으로 포구. 닿기 힘든 먼 공은 바닥에 닿기 직전 K — 몸을 날려 다이빙 캐치 (너무 빠르거나 늦으면 놓친다).
 *   · 담장을 넘기려는 홈런성 타구는 펜스 앞까지 달려가 공이 담장 위를 지나는 순간 K — 펜스를 짚고 뛰어올라 홈런을 훔친다.
 *   · 구질: 뜬공(바람에 휘어 낙구점이 이동) · 라이너(낮고 빠름) · 홈런성 타구.
 * 5아웃을 잡으면 승리, 3번 놓치면 패배. 시간 제한은 없다.
 * 점수: 성공 1000 + 실책이 적을수록 최대 +300 + 슈퍼캐치 보너스. 등급은 실책 횟수로만: S 0 · A 1 · B 2 · (패배) C */
(function(){
const GRADES=['S','A','B'];
const FR=84,FH=3,OUTS=5,LIVES=3,HOMEY=1.0;
const CSS=`#mgBas{position:absolute;inset:0;background:#070d1e;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgBas canvas.main{display:block;width:100%;height:100%}
#mgBas .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgBas .hud b{font-size:20px;white-space:nowrap}
#mgBas .hud .mid{text-align:center;font-size:17px}
#mgBas .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgBas .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgBas .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgBas .bar.f i{background:#7ed957}


#mgBas .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgBas .msg.on{opacity:1}
#mgBas .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgBas .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgBas .ov{--a:#4aa0ff;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgBas .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgBas .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgBas .ov b{font-weight:800;color:#fff3b0}
#mgBas .ov .keys{font-size:15px;color:#ffe9a8}
#mgBas .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgBas .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgBas .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgBas .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgBas .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgBas .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgBas .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgBas .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgBas .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgBas .ic ul.rl li.w{border-left-color:#ff5a48}
#mgBas .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgBas .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgBas .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:basbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes basbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgBas .ov{padding:20px 16px 44px}#mgBas .ic{gap:10px;padding:26px 22px 22px}#mgBas .ic h2{font-size:34px}#mgBas .ic p.lead{font-size:18px;line-height:1.4}#mgBas .ic ul.rl{gap:6px}#mgBas .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgBas .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgBas .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgBas .ic h2{font-size:36px}#mgBas .ic ul.rl li{font-size:16px}}
#mgBas .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgBas .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgBas .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgBas .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgBas .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgBas .bar{height:5px;margin-top:2px}#mgBas .hud b{font-size:16px}}
@media (pointer:coarse){#mgBas .stick{display:block}#mgBas .btn{display:flex}}







#mgBas canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgBas .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBas .radio.on{opacity:1}
#mgBas .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgBas .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:bashot .5s infinite alternate}
@keyframes bashot{to{transform:translateX(-50%) scale(1.06)}}
#mgBas .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgBas .radio{top:36px;font-size:11.5px}#mgBas canvas.map{top:34px;width:90px;height:58px}#mgBas .hud b{font-size:16px}}

#mgBas .ov{background:rgba(5,8,16,.94)}
#mgBas .ic{background:rgba(8,12,22,.96);border-color:var(--a)}
#mgBas .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgBas .ic ul.rl li{background:#141e34;border-color:rgba(150,200,255,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgBas .ic ul.rl li b{color:#ffe27a}
#mgBas .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgBas .ic p.lead{font-size:20px}#mgBas .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgBas .ic ul.rl li{font-size:16px}}
#mgBas canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:130px;height:84px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgBas .wind{position:absolute;right:max(8px,env(safe-area-inset-right));top:136px;width:130px;display:flex;align-items:center;justify-content:center;gap:8px;padding:4px 6px;border-radius:8px;background:rgba(10,16,30,.72);border:1px solid rgba(140,190,255,.4);font-size:14px;pointer-events:none}
#mgBas .wind i{font-style:normal;font-size:22px;color:#7dd0ff;display:inline-block;transition:transform .2s}
#mgBas .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBas .fade.on{opacity:.85}
#mgBas .bigmsg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:62px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgBas .bigmsg.on{opacity:1;transform:scale(1)}
#mgBas .msg{font-size:28px;color:#fff;top:36%}
#mgBas .hud b{font-size:20px}
@media (max-width:600px){#mgBas .bigmsg{font-size:42px}#mgBas canvas.map{width:104px;height:67px}#mgBas .wind{top:118px;width:104px;font-size:12px}}
`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgBasCss')){const s=document.createElement('style');s.id='mgBasCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgBas';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070d1e);scene.fog=new THREE.Fog(0x070d1e,90,230);
  const cam=new THREE.PerspectiveCamera(55,1,.1,320);
  scene.add(new THREE.HemisphereLight(0xcfe0ff,0x3a6a3a,1.1));
  const sun=new THREE.DirectionalLight(0xfff4dc,.9);sun.position.set(20,60,10);scene.add(sun);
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
  const sndBat=()=>{noise(.09,2600,1.2,'bandpass',.7);tone(1900,900,.07,'square',.2);noise(.16,500,.6,'lowpass',.5,170)},
    sndMitt=p=>{noise(.12,900,.9,'lowpass',.55+p*.2,200);tone(280,140,.1,'triangle',.15)},
    sndPitch=()=>noise(.35,1500,.8,'bandpass',.12,0,700),
    sndDive=()=>noise(.4,1800,.6,'highpass',.2,0,600),
    sndJump=()=>tone(260,560,.14,'triangle',.12),
    sndFence=()=>{noise(.2,300,.7,'lowpass',.6,90);tone(180,110,.25,'square',.1)},
    sndGround=()=>noise(.14,400,.7,'lowpass',.3,90),
    sndWhistle=()=>{tone(1500,1800,.14,'sine',.1)},
    sndWin=()=>{[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>tone(f,f,.28,'triangle',.18),i*130))};
  function cheerSnd(big){const a=ac();if(!a)return;const dur=big?3.6:1.2,t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const k=i/n;d[i]=(Math.random()*2-1)*Math.sin(Math.PI*Math.pow(k,.5))*(big?(.7+.3*Math.sin(k*44)):1)}
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(big?1400:950,t+dur*.5);f.Q.value=.5;const g=a.createGain();g.gain.value=big?.6:.3;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function groanSnd(){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(120,t+.9);f.type='lowpass';f.frequency.value=700;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.1,t+.15);g.gain.exponentialRampToValueAtTime(.001,t+.95);o.connect(f);f.connect(g);g.connect(a.destination);o.start(t);o.stop(t+1)}

  /* ---- 경기장 ---- */
  const PW=200,PD=130,PZC=42.5,PPX=5.12;
  const fieldTex=canvasTex(1024,Math.round(PD*PPX),(g,w,h)=>{
    const X=x=>(x+100)*PPX,Z=z=>(z+PD/2-PZC+ -0)*PPX+ (PZC-PD/2)*0;
    const cz=z=>(z-(PZC-PD/2))*PPX;
    g.fillStyle='#1f5a2a';g.fillRect(0,0,w,h);
    /* 페어 구역 잔디 (가로 줄무늬) */
    g.save();g.beginPath();g.moveTo(X(0),cz(0));for(let a=-45;a<=45;a+=3){const r=FR+.5,th=a*Math.PI/180;g.lineTo(X(r*Math.sin(th)),cz(r*Math.cos(th)))}g.closePath();g.clip();
    for(let i=0;i<14;i++){g.fillStyle=i%2?'#2f8a3c':'#38993f';g.fillRect(0,cz(i*8-8),w,8*PPX+1)}
    g.restore();
    /* 경고 트랙 */
    g.fillStyle='#8a5e3a';g.beginPath();for(let a=-45;a<=45;a+=2){const th=a*Math.PI/180;const r=FR-.2;g.lineTo(X(r*Math.sin(th)),cz(r*Math.cos(th)))}for(let a=45;a>=-45;a-=2){const th=a*Math.PI/180;const r=FR-7;g.lineTo(X(r*Math.sin(th)),cz(r*Math.cos(th)))}g.closePath();g.fill();
    /* 내야 흙 */
    g.fillStyle='#b88a5a';g.beginPath();g.arc(X(0),cz(18.4),29,0,7);g.fill();g.beginPath();g.arc(X(0),cz(3),10,0,7);g.fill();
    g.fillStyle='#38993f';g.beginPath();g.moveTo(X(0),cz(5));g.lineTo(X(15.6),cz(19.4));g.lineTo(X(0),cz(33.8));g.lineTo(X(-15.6),cz(19.4));g.closePath();g.fill();
    g.fillStyle='#b88a5a';g.beginPath();g.arc(X(0),cz(18.4),2.6,0,7);g.fill();
    /* 파울 라인 */
    g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=.35*PPX;g.beginPath();for(const s of[-1,1]){g.moveTo(X(0),cz(0));g.lineTo(X(s*FR*.7071),cz(FR*.7071))}g.stroke();
    /* 루 */
    g.fillStyle='#fff';for(const [x,z] of[[19.4,19.4],[0,38.8],[-19.4,19.4]]){g.save();g.translate(X(x),cz(z));g.rotate(Math.PI/4);g.fillRect(-.45*PPX,-.45*PPX,.9*PPX,.9*PPX);g.restore()}
    g.beginPath();g.moveTo(X(-.4),cz(-.2));g.lineTo(X(.4),cz(-.2));g.lineTo(X(.4),cz(.3));g.lineTo(X(0),cz(.7));g.lineTo(X(-.4),cz(.3));g.closePath();g.fill();
    g.globalAlpha=.06;for(let i=0;i<1500;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.fillRect(Math.random()*w,Math.random()*h,2,4)}g.globalAlpha=1;
  });
  const field=new THREE.Mesh(new THREE.PlaneGeometry(PW,PD),new THREE.MeshLambertMaterial({map:fieldTex}));field.rotation.x=-Math.PI/2;field.position.set(0,0,PZC);scene.add(field);
  BX(400,.2,400,M(0x0e1a12),0,-.15,40);
  /* 펜스 + 관중석 (부채꼴 압출) */
  function sector(rin,rout,a0,a1,h,mt,y0){const sh=new THREE.Shape(),n=40;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;const x=rout*Math.sin(a),z=rout*Math.cos(a);i?sh.lineTo(x,-z):sh.moveTo(x,-z)}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;sh.lineTo(rin*Math.sin(a),-rin*Math.cos(a))}
    const g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mt);m.position.y=y0||0;scene.add(m);return m}
  const A0=-50*Math.PI/180,A1=50*Math.PI/180,AF0=-45.5*Math.PI/180,AF1=45.5*Math.PI/180;
  sector(FR+.05,FR+.55,AF0,AF1,FH,M(0x1c5a34),0);sector(FR-.05,FR+.6,AF0,AF1,.18,M(0xffd447),FH);
  const adTex=canvasTex(512,64,(g,w,h)=>{const cols=['#c8202a','#1a5ac8','#f0b020','#1a8a4a'],txt=['인생 마을','LIFE VILLAGE','⚾ BASEBALL','인생 마을'];for(let i=0;i<4;i++){g.fillStyle=cols[i];g.fillRect(i*128,0,128,64);g.fillStyle='#fff';g.font='bold 22px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt[i],i*128+64,34)}});
  for(let a=-44;a<=44;a+=5.5){const th=a*Math.PI/180,m=BX(9,1.6,.2,M(0xffffff,{map:adTex,emissive:0x555555}),(FR-.1)*Math.sin(th),FH-1.1,(FR-.1)*Math.cos(th));m.rotation.y=th+Math.PI;m.material.map=adTex.clone();m.material.map.needsUpdate=true;m.material.map.repeat.set(.25,1);m.material.map.offset.x=Math.floor(Math.random()*4)*.25}
  const crowd=[];
  for(let t=0;t<5;t++){const rin=FR+2+t*3.4,h=4+t*2.4;sector(rin,rin+3.4,A0,A1,h,M(0x252b3c),0);const rc=rin+1.7,dth=1.0/rc;for(let a=A0;a<A1;a+=dth)crowd.push({x:rc*Math.sin(a)+rnd(-.2,.2),y:h+.4,z:rc*Math.cos(a)+rnd(-.2,.2),ph:rnd(0,6.28)})}
  const crowdMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.55,.8,.4),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);
  {const pal=[0xd8282e,0xffffff,0x1a3a8a,0x2a5cd6,0xf0c030,0xffffff,0x222222],c=new THREE.Color();crowd.forEach((p,i)=>{c.setHex(pal[Math.floor(Math.random()*pal.length)]);crowdMesh.setColorAt(i,c)})}
  scene.add(crowdMesh);const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{dummy.position.set(p.x,p.y+(cheer>.02?Math.max(0,Math.sin(t*9+p.ph+p.z*.25))*.55*cheer:0),p.z);dummy.updateMatrix();crowdMesh.setMatrixAt(i,dummy.matrix)});crowdMesh.instanceMatrix.needsUpdate=true}
  crowdUpdate(0);
  /* 전광판 · 조명탑 */
  {const sb=canvasTex(512,160,(g,w,h)=>{g.fillStyle='#0a0e18';g.fillRect(0,0,w,h);g.strokeStyle='#ffd447';g.lineWidth=6;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ffd447';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText('LIFE VILLAGE',w/2,76);g.fillStyle='#ff5a48';g.font='bold 40px sans-serif';g.fillText('⚾  NIGHT GAME',w/2,128)});
   const m=BX(34,11,.8,MB(0xffffff,{map:sb}),0,26,FR+22);m.rotation.y=Math.PI}
  for(const a of[-42,-14,14,42]){const th=a*Math.PI/180,r=FR+26;const x=r*Math.sin(th),z=r*Math.cos(th);CY(.45,.6,34,M(0x3a3f4c),x,17,z,null,8);const hd=BX(8,3,.7,MB(0xfffbe0),x*.96,35,z*.96);hd.lookAt(0,0,10)}
  /* 깃발 (바람 방향) */
  const flags=[];for(const a of[-30,-12,12,30]){const th=a*Math.PI/180,r=FR+.6;const x=r*Math.sin(th),z=r*Math.cos(th);CY(.07,.07,8,M(0xdddddd),x,FH+4,z,null,6);const fl=new THREE.Mesh(new THREE.PlaneGeometry(3,1.6),new THREE.MeshBasicMaterial({color:0xff4a3a,side:THREE.DoubleSide}));fl.geometry.translate(1.5,0,0);fl.position.set(x,FH+7.3,z);scene.add(fl);flags.push(fl)}

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(34,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'야구선수',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xf0f0f0),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=PH/1.8;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  {BX(PH*.36,PH*.31,PH*.22,M(0xf4f4f4),0,PH*.58,0,me.g);BX(PH*.37,PH*.08,PH*.23,M(0x1a2a6a),0,PH*.72,0,me.g);BX(PH*.37,PH*.14,PH*.23,M(0xf4f4f4),0,PH*.37,0,me.g);BX(PH*.14,PH*.1,.03,MB(0x1a2a6a),0,PH*.62,-PH*.115,me.g)
   const cap=new THREE.Group();cap.position.set(0,PH*.93,0);me.g.add(cap);cap.visible=!me.costume;BX(PH*.3,PH*.1,PH*.3,M(0x1a2a6a),0,PH*.03,0,cap);BX(PH*.3,.04,PH*.2,M(0x1a2a6a),0,PH*.0,PH*.2,cap);BX(PH*.08,PH*.06,.03,MB(0xffd447),0,PH*.04,PH*.16,cap)}
  const glove=new THREE.Group();{BX(.36,.4,.18,M(0x8a4a1a),0,0,0,glove);BX(.12,.34,.14,M(0x6a3410),-.06,.05,.12,glove);BX(.3,.08,.2,M(0xc8883a),0,.12,0,glove)}
  glove.visible=true;if(me.arms&&me.arms[0]){glove.position.set(0,-PH*.5,PH*.07);me.arms[0].add(glove)}else{glove.position.set(.4,1.1,.2);me.g.add(glove)}
  const shadow=(r)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};
  const meSh=shadow(.7);
  const meMark=new THREE.Mesh(new THREE.ConeGeometry(.45,.9,4),new THREE.MeshBasicMaterial({color:0xffe27a}));meMark.rotation.x=Math.PI;scene.add(meMark);
  const meRing=new THREE.Mesh(new THREE.RingGeometry(.95,1.15,32),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));meRing.rotation.x=-Math.PI/2;meRing.position.y=.1;scene.add(meRing);
  /* 🧥 다른 선수들도 같은 직업 옷 (색만 팀 색). 3D 캐릭터를 못 만들면 아래 네모 인형을 쓴다. */
  function kitC(job,opt,skin,hair,sc){if(!W3.person)return null;let p=null;try{p=W3.person(Object.assign({male,age:26,skin,hair,costume:job,noProp:true},opt))}catch(e){p=null}if(!p||!p.costume)return null;
    const hb=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(2.1/Math.max(1.2,hb.max.y-hb.min.y));const g=new THREE.Group();g.add(p.g);g.scale.setScalar((sc||1)*SC);return{g,legs:p.legs,arms:p.arms,body:p.body}}
  function kitMan(shirt,pants,skin,hair,capc){if(capc!==0x111111){const c=kitC('야구선수',shirt===pants?{}:{swap:{[0x1c2c58]:capc},over:{top:shirt}},skin,hair);if(c)return c}const g=new THREE.Group(),legs=[],arms=[];
    for(const x of[-.15,.15]){const l=new THREE.Group();l.position.set(x,.92,0);g.add(l);BX(.2,.9,.24,M(pants),0,-.45,0,l);BX(.22,.14,.3,M(0x15151a),0,-.88,.03,l);legs.push(l)}
    const body=new THREE.Group();g.add(body);BX(.58,.64,.34,M(shirt),0,1.28,0,body);
    for(const x of[-.37,.37]){const a=new THREE.Group();a.position.set(x,1.52,0);g.add(a);BX(.15,.34,.17,M(shirt),0,-.14,0,a);BX(.13,.3,.15,M(skin),0,-.46,0,a);arms.push(a)}
    BX(.32,.34,.32,M(skin),0,1.78,0,g);BX(.36,.1,.36,M(capc||hair),0,1.98,0,g);BX(.32,.04,.2,M(capc||hair),0,1.93,.22,g);
    g.scale.setScalar(SC);return{g,legs,arms,body}}
  const SKINS=[0xf0c8a0,0xc89a70,0x8a5a3a,0xe8b890],HAIRS=[0x1a1208,0x3a2410,0xb08a40,0x0a0a0a];
  const ENEMY=0xd8282e;
  const batter=kitMan(ENEMY,0xf4f4f4,SKINS[1],HAIRS[0],0x8a1a20);batter.g.position.set(-1.4,0,0);batter.g.rotation.y=Math.PI/2;scene.add(batter.g);
  const batPivot=new THREE.Group();batPivot.position.set(0,1.5,.2);batter.g.add(batPivot);{const bat=CY(.04,.07,1.1,M(0xd8a868),0,.5,0,batPivot,8);bat.rotation.x=.2;batPivot.rotation.z=-.5}
  const pitcher=kitMan(0xf4f4f4,0xf4f4f4,SKINS[0],HAIRS[1],0x1a2a6a);pitcher.g.position.set(0,0,18.4);pitcher.g.rotation.y=Math.PI;scene.add(pitcher.g);
  const catcher=kitMan(0xf4f4f4,0xf4f4f4,SKINS[2],HAIRS[2],0x1a2a6a);catcher.g.position.set(0,0,-1.6);catcher.g.scale.y=.72;scene.add(catcher.g);
  const infield=[[17,22],[8.5,36],[-8.5,36],[-17,22]].map((p,i)=>{const m=kitMan(0xf4f4f4,0xf4f4f4,SKINS[i%4],HAIRS[(i+2)%4],0x1a2a6a);m.g.position.set(p[0],0,p[1]);m.g.rotation.y=Math.atan2(-p[0],-p[1]);scene.add(m.g);return m});
  const umpire=kitMan(0x222222,0x555555,SKINS[3],HAIRS[3],0x111111);umpire.g.position.set(0,0,-3.6);scene.add(umpire.g);

  /* ---- 공 · 링 ---- */
  const ballTex=canvasTex(64,32,(g,w,h)=>{g.fillStyle='#fafafa';g.fillRect(0,0,w,h);g.strokeStyle='#c8202a';g.lineWidth=2;for(let i=0;i<8;i++){g.beginPath();g.arc(8+i*8,16,6,-1.2,1.2);g.stroke()}});
  const ballMesh=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10),new THREE.MeshLambertMaterial({map:ballTex,emissive:0x444444}));scene.add(ballMesh);ballMesh.visible=false;
  const ballSh=shadow(.5);ballSh.visible=false;
  const ringM=new THREE.Mesh(new THREE.RingGeometry(.9,1,56),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));ringM.rotation.x=-Math.PI/2;ringM.position.y=.09;ringM.visible=false;scene.add(ringM);
  const ringF=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}));ringF.rotation.x=-Math.PI/2;ringF.position.y=.08;ringF.visible=false;scene.add(ringF);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1,1,10,20,1,true),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}));beam.visible=false;scene.add(beam);
  const ringX=new THREE.Mesh(new THREE.RingGeometry(.3,.4,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));ringX.rotation.x=-Math.PI/2;ringX.position.y=.1;ringX.visible=false;scene.add(ringX);

  /* ---- 상태 ---- */
  const P={x:0,z:62,vx:0,vz:0,fx:0,fz:-1,mode:'run',mt:0,dx:0,dz:0,lie:0,ft:0,y:0,face:Math.PI};
  const B={x:0,y:HOMEY,z:0,vx:0,vy:0,vz:0,mode:'none',spin:0,t:0};
  let state='ready',ph='idle',clock=0,outs=0,misses=0,supers=0,idx=0,wait=0,resetT=0,slow=0,shake=0,msgT=0,bigT=0,fadeT=0,camMix=0;
  let play=null,wind={x:0,z:0},end=null;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const SPEED=7.2;
  const FLY_FIRST=true;
  const seq=[];

  /* ---- 입력 ---- */
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🧤<br>K 캐치';
  wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const fade=document.createElement('div');fade.className='fade';wrap.appendChild(fade);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const windE=document.createElement('div');windE.className='wind';windE.innerHTML='<i>➤</i><span></span>';wrap.appendChild(windE);const windI=windE.querySelector('i'),windS=windE.querySelector('span');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const map=document.createElement('canvas');map.className='map';map.width=130;map.height=84;wrap.appendChild(map);const mg2=map.getContext('2d');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s,c)=>{big.textContent=t;big.style.color=c||'';big.classList.add('on');bigT=s||2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?72:55;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 이펙트 ---- */
  const fx=[];const fxGeo=new THREE.BoxGeometry(.18,.12,.18);
  function burst(x,z,col,n,up,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,.12,z);scene.add(m);const a=rnd(0,6.28),v=rnd(.4,1)*(sp||4);fx.push({m,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.5,1)*(up||4),g:14,life:rnd(.5,1),t:0})}}
  function sparks(x,y,z,col,n,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,y,z);scene.add(m);const a=rnd(0,6.28),b=rnd(-1,1),v=rnd(2,6)*(sp||1);fx.push({m,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:b*v,g:5,life:rnd(.5,1.1),t:0})}}
  const trailGeo=new THREE.SphereGeometry(.18,6,5);
  function trail(x,y,z){const m=new THREE.Mesh(trailGeo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:0,vz:0,vy:0,g:0,life:.5,t:0,keepY:1})}

  /* ---- 타구 만들기 ---- */
  function pickType(){if(idx===0)return'fly';const r=Math.random();return r<.42?'fly':r<.72?'liner':'hr'}
  function mkPlay(type){
    const x0=0,z0=0;let T,g,Lx,Lz,ax=0,az=0,err=6,rad0=9,vy,hF=0,tc=0;
    const inFan=(x,z,r0,r1)=>{const r=Math.hypot(x,z);return r>=r0&&r<=r1&&Math.abs(x)<=z*.82};
    if(type==='fly'){T=rnd(4.3,5.0);g=rnd(7.8,9.0);
      wind.x=rnd(-1,1)*1.0;wind.z=rnd(-.5,.5)*.8;ax=wind.x;az=wind.z;
      for(let k=0;k<40;k++){const D=rnd(11,25),a=rnd(-1.1,1.1);Lx=P.x+D*Math.sin(a);Lz=P.z+D*Math.cos(a)*(Math.random()<.7?1:-1)*.8+(Math.random()<.5?D*.2:0);if(inFan(Lx,Lz,42,74))break}
      if(!inFan(Lx,Lz,42,74)){Lx=rnd(-26,26);Lz=rnd(52,66)}
      err=9;rad0=10}
    else if(type==='liner'){T=rnd(1.7,2.4);g=9.8;wind.x=wind.z=0;ax=az=0;
      for(let k=0;k<40;k++){const D=Math.min(17,T*7.2*.9+3)*rnd(.7,1),a=rnd(-1.5,1.5);Lx=P.x+D*Math.sin(a);Lz=P.z+D*Math.cos(a);if(inFan(Lx,Lz,34,72))break}
      if(!inFan(Lx,Lz,34,72)){Lx=rnd(-18,18);Lz=rnd(48,62)}
      err=5;rad0=6}
    else{const th=rnd(-12,12)*Math.PI/180;tc=rnd(3.7,4.2);T=tc+rnd(.35,.6);hF=rnd(3.3,4.3);wind.x=wind.z=0;
      g=(2/(T*(T-tc)))*(1+T*(hF-1)/tc);const Rl=FR*T/tc;Lx=Rl*Math.sin(th);Lz=Rl*Math.cos(th);err=7;rad0=8}
    if(type!=='hr'){}
    const y0=HOMEY;vy=(.5*g*T*T-y0)/T;
    const cr=type==='hr'?(()=>{const q={x0,z0,vx:(Lx-x0)/T,vz:(Lz-z0)/T,ax:0,az:0};return{x:q.x0+q.vx*tc,z:q.z0+q.vz*tc}})():null;
    return{cr,type,T,g,x0,z0,vx:(Lx-x0-.5*ax*T*T)/T,vz:(Lz-z0-.5*az*T*T)/T,vy,ax,az,Lx,Lz,err,rad0,ea:rnd(0,6.28),tc,crossed:false,t:0,done:false}}
  function ballAt(p,t){return{x:p.x0+p.vx*t+.5*p.ax*t*t,z:p.z0+p.vz*t+.5*p.az*t*t,y:HOMEY+p.vy*t-.5*p.g*t*t}}

  /* ---- 진행 ---- */
  function newPlay(first){
    ph='idle';wait=first?2.2:1.3;B.mode='none';ballMesh.visible=false;ballSh.visible=false;ringM.visible=ringF.visible=ringX.visible=false;beam.visible=false;
    play=null;camMix=0;B.over=false;P.mode='run';P.lie=0;P.y=0;P.mt=0;
    if(!first){P.x=0;P.z=62;P.vx=P.vz=0;P.fx=0;P.fz=-1}
    batter.g.rotation.y=Math.PI/2;batPivot.rotation.y=0;pitcher.arms[0].rotation.x=pitcher.arms[1].rotation.x=0;
    cheer=Math.max(0,cheer*.4)}
  function startGame(){state='play';newPlay(true);sndWhistle();say('⚾ 5아웃을 잡아라! 실책 3번이면 패배',3)}
  function contact(){
    const type=pickType();play=mkPlay(type);ph='flight';B.mode='fly';B.t=0;idx++;
    ballMesh.visible=true;ballSh.visible=true;ringM.visible=ringF.visible=ringX.visible=true;
    sndBat();shake=.5;sparks(0,1,0,0xfff2b0,10,.8);cheer=Math.max(cheer,.25);
    const nm=type==='fly'?'🌤️ 높이 뜬 플라이!':type==='liner'?'⚡ 빠른 라이너!':'💥 홈런성! 노란 기둥(펜스)까지 달려가, 공이 담장에 닿기 직전 K!';
    shout('딱!',.9);setTimeout(()=>{if(ph==='flight')say(nm,1.8)},350);
    if(type==='fly')say('💨 바람의 영향을 받는다',1.4)}
  function result(ok,txt,sup){
    if(ph==='result')return;ph='result';resetT=sup?2.9:2.0;
    ringM.visible=ringF.visible=ringX.visible=false;beam.visible=false;
    if(ok){outs++;if(sup){supers++;slow=.9;shake=.8;cheer=1;cheerSnd(true);shout(sup==='fence'?'🧗 홈런 강탈!':'🤿 슈퍼 다이빙 캐치!',2.4,'#ffe27a')}else{cheer=Math.max(cheer,.6);cheerSnd(false);shout('OUT!',1.3,'#7dff9a')}
      say(txt,2)}
    else{misses++;dmg.style.opacity=.7;setTimeout(()=>dmg.style.opacity=0,300);groanSnd();say(txt,2);shout(play&&play.type==='hr'&&B.over?'홈런…':'안타…',1.6,'#ff8a7a')}
    if(outs>=OUTS||misses>=LIVES)resetT=sup?3.2:2.4}
  function caught(how){
    if(ph!=='flight')return;B.mode='held';sndMitt(1);
    const sup=how==='dive'?'dive':how==='fence'?'fence':0;
    if(sup)burst(P.x,P.z,0x2f8a3c,18,5,5);
    sparks(B.x,B.y,B.z,0xffffff,8);
    result(true,how==='dive'?'다이빙 캐치 성공! 아슬아슬하게 낚아챘다':how==='fence'?'펜스를 짚고 뛰어올라 홈런을 훔쳤다!':'포구 완료! 아웃',sup)}
  function drop(){
    if(ph!=='flight')return;B.mode='roll';B.vy=3.2;B.vx*=.5;B.vz*=.5;sndGround();burst(B.x,B.z,0x2f8a3c,6,2,2);
    result(false,play.type==='hr'?'담장을 넘어갔다… 홈런!':'공을 놓쳤다! 안타 허용')}
  function kdown(){
    if(state!=='play'||ph!=='flight'||P.mode!=='run')return;
    const r=Math.hypot(P.x,P.z);
    if(FR-r<=2.8&&play.type!=='liner'){P.mode='jump';P.mt=0;sndJump();return}
    let dx=P.vx,dz=P.vz;const L=Math.hypot(dx,dz);
    if(L<1){const tx=B.mode==='fly'?play.Lx-P.x:P.fx,tz=B.mode==='fly'?play.Lz-P.z:P.fz;const l=Math.hypot(tx,tz)||1;dx=tx/l;dz=tz/l}else{dx/=L;dz/=L}
    P.mode='dive';P.mt=0;P.dx=dx;P.dz=dz;sndDive();burst(P.x,P.z,0x2f8a3c,5,1.5,3)}

  function step(dt){
    if(slow>0){slow-=dt;dt*=.35}
    clock+=dt;P.ft+=dt;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(cheer>0)cheer=Math.max(0,cheer-dt*.25);
    shake=Math.max(0,shake-dt*2.2);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.vy-=f.g*dt;if(!f.keepY)f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);else f.m.scale.multiplyScalar(1-dt*1.5);f.m.material.opacity=(f.keepY?.7:1)*(1-f.t/f.life);if(f.t>=f.life){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    if(state!=='play')return;
    /* 입력 */
    let ix=(keys.a-keys.d)-joy.x,iz=(keys.w-keys.s)-joy.y;/* 카메라가 +z 방향을 보므로 화면 오른쪽 = −x */const L=Math.hypot(ix,iz);if(L<.15){ix=iz=0}else if(L>1){ix/=L;iz/=L}
    if(P.mode==='run'){const a=48;P.vx+=clamp(ix*SPEED-P.vx,-a*dt,a*dt);P.vz+=clamp(iz*SPEED-P.vz,-a*dt,a*dt);
      if(ix||iz){P.fx=ix;P.fz=iz}}
    else if(P.mode==='dive'){P.mt+=dt;const k=P.mt<.38?1:Math.max(0,1-(P.mt-.38)/.2);P.vx=P.dx*15.5*k;P.vz=P.dz*15.5*k;if(P.mt>=.5){P.mode='lie';P.lie=.75;P.vx=P.vz=0}}
    else if(P.mode==='lie'){P.lie-=dt;P.vx*=.8;P.vz*=.8;if(P.lie<=0){P.mode='run'}}
    else if(P.mode==='jump'){P.mt+=dt;P.vx*=.85;P.vz*=.85;if(P.mt>=.75){P.mode='run';P.y=0}}
    P.x+=P.vx*dt;P.z+=P.vz*dt;
    /* 경계: 외야 부채꼴 안, 펜스 앞 */
    {const r=Math.hypot(P.x,P.z),rm=FR-.9;if(r>rm){P.x*=rm/r;P.z*=rm/r}if(Math.abs(P.x)>P.z*.8){P.x=sgn(P.x)*P.z*.8}if(P.z<22)P.z=22}
    P.y=P.mode==='jump'?Math.sin(Math.PI*P.mt/.75)*1.2:0;
    /* 투구 · 타격 */
    if(ph==='idle'){wait-=dt;
      if(wait<.95&&wait>.45){const k=(.95-wait)/.5;pitcher.arms[1].rotation.x=-3*k;pitcher.arms[0].rotation.x=-.8*k;pitcher.g.rotation.x=-.12*k}
      if(wait<=.5){ph='pitch';B.mode='pitch';B.t=0;B.x=0;B.y=1.7;B.z=18.4;ballMesh.visible=true;ballSh.visible=true;sndPitch();pitcher.arms[1].rotation.x=-.4;pitcher.g.rotation.x=.18}}
    else if(ph==='pitch'){B.t+=dt;const u=Math.min(1,B.t/.5);B.z=18.4*(1-u)+.2*u;B.y=1.7-.7*u*u;B.x=0;B.spin+=dt*30;
      const sw=clamp((u-.55)/.4,0,1);batPivot.rotation.y=-.2+sw*2.8;batter.g.rotation.y=Math.PI/2-sw*1.3;
      if(u>=1){pitcher.g.rotation.x=0;contact()}}
    /* 타구 비행 */
    if(ph==='flight'||ph==='result')updBall(dt);
    if(ph==='result'){resetT-=dt;if(resetT<.4&&fadeT<=0){fadeT=1;fade.classList.add('on')}
      if(resetT<=0){fadeT=0;if(outs>=OUTS){finish(true);return}if(misses>=LIVES){finish(false);return}newPlay(false);sndWhistle();setTimeout(()=>fade.classList.remove('on'),30)}}
  }
  function updBall(dt){
    if(B.mode==='fly'&&ph==='flight'){
      play.t+=dt;const t=Math.min(play.t,play.T),p=ballAt(play,t);B.x=p.x;B.y=Math.max(.12,p.y);B.z=p.z;B.spin+=dt*24;
      if(Math.floor(play.t*30)!==Math.floor((play.t-dt)*30))trail(B.x,B.y,B.z);
      const r=Math.hypot(B.x,B.z);
      /* 펜스 통과 */
      if(!play.crossed&&r>=FR){play.crossed=true;
        if(B.y>FH+.2){B.over=true}else{/* 펜스에 맞음 — 그대로 튕김 */B.vx=-B.x/r*3;B.vz=-B.z/r*3;sndFence()}}
      /* 포구 판정 */
      const dh=Math.hypot(B.x-P.x,B.z-P.z);
      if(P.mode==='run'&&B.y<2.5&&dh<1.6&&B.y>.4){caught('run');return}
      if(P.mode==='dive'&&P.mt>.05&&dh<2.3&&B.y<1.9){caught('dive');return}
      if(P.mode==='jump'){const gx=P.x+(P.x/Math.max(1,r))*.5,gz=P.z+(P.z/Math.max(1,r))*.5,gy=1.9+2.3*Math.sin(Math.PI*P.mt/.75);const d3=Math.hypot(B.x-gx,B.z-gz,B.y-gy);if(d3<2.3&&r>FR-4.8){caught('fence');return}}
      /* 낙구 */
      if(B.y<=.14&&play.t>.3){drop();return}
      if(play.t>=play.T+.05){drop()}
      /* 홈런 확정(공이 스탠드로) */
      if(B.over&&B.y<FH&&r>FR+1.5){drop()}
    }else if(B.mode==='roll'){
      B.x+=B.vx*dt;B.z+=B.vz*dt;B.vy-=22*dt;B.y+=B.vy*dt;if(B.y<.15){B.y=.15;B.vy=Math.abs(B.vy)*.4;if(B.vy<1)B.vy=0;B.vx*=.85;B.vz*=.85}B.spin+=dt*10;
      if(B.y>.2&&B.y<.3)sndGround()}
    else if(B.mode==='held'){B.x+=(P.x-B.x)*.3;B.z+=(P.z-B.z)*.3;B.y=P.mode==='jump'?3.5:1.4}
  }
  function finish(ok){
    if(state==='over')return;state='over';
    const bonus=clamp(300-misses*150,0,300),sc=ok?Math.round(1000+bonus+supers*40):60+outs*110;
    const g=ok?(misses===0?'S':misses===1?'A':'B'):'C';
    end={score:sc,grade:g,stats:{escaped:ok,outs,misses,supers,time:Math.round(clock)}};
    if(ok){sndWin();cheer=1;cheerSnd(true);shout('🏆 이닝 종료! 승리!',4,'#ffe27a')}
    setTimeout(()=>overlay(`<h2>${ok?'⚾ 승리!':'💀 패배…'}</h2><p>${ok?'5아웃을 잡아내며 외야를 지켜냈다.':'너무 많은 타구를 놓쳤다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>아웃 ${outs}/${OUTS} · 실책 ${misses}번 · 슈퍼캐치 ${supers}회 · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),ok?1500:700)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 그리기 ---- */
  let cX=3.5,cY=2.6,cZ=-11,lX=0,lY=1.4,lZ=6;
  function draw(){
    const t=clock;
    /* 플레이어 */
    meRoot.position.set(P.x,P.y,P.z);
    const mv=Math.hypot(P.vx,P.vz);
    if(P.mode==='run'&&mv>.5)P.face=Math.atan2(P.vx,P.vz);else if(P.mode==='run'&&ph!=='flight')P.face=Math.PI;
    me.g.rotation.y=P.face;
    let rx=0,py=0;
    if(P.mode==='dive'){rx=1.25;py=.55}else if(P.mode==='lie'){rx=1.45;py=.35}
    me.g.rotation.x=rx;me.g.position.y=py;
    if(P.mode==='jump'&&me.arms&&me.arms[0]){me.arms[0].rotation.x=-3;if(me.arms[1])me.arms[1].rotation.x=-2.6;pose(me,'idle',t)}
    else if(P.mode==='dive'){if(me.arms&&me.arms[0]){me.arms[0].rotation.x=-2.9;if(me.arms[1])me.arms[1].rotation.x=-2.9}}
    else if(P.mode==='run'&&mv>.6)pose(me,'run',P.ft*60*.016*1.3);else if(P.mode==='run')pose(me,state==='over'?'wave':'idle',clock);
    if(P.mode==='run'&&ph==='flight'&&me.arms&&me.arms[0]&&mv>.6){me.arms[0].rotation.x=-1.0}
    meSh.position.set(P.x,.05,P.z);meMark.position.set(P.x,PH+1.2+Math.sin(t*5)*.18,P.z);meMark.visible=P.mode!=='lie';meRing.position.set(P.x,.1,P.z);meSh.scale.setScalar(Math.max(.6,1-P.y*.2));
    /* 공 · 링 */
    ballMesh.position.set(B.x,B.y,B.z);ballMesh.rotation.z=B.spin;
    ballSh.position.set(B.x,.06,B.z);ballSh.scale.setScalar(clamp(1.5-B.y*.04,.6,1.5));ballSh.material.opacity=B.mode==='none'?0:.4;
    if(play&&ph==='flight'&&B.mode==='fly'){const hrm=play.type==='hr',TT=hrm?play.tc:play.T,TX=hrm?play.cr.x:play.Lx,TZ=hrm?play.cr.z:play.Lz;const rem=clamp(1-play.t/TT,0,1),e=Math.pow(rem,1.25)*play.err;
      const cx=TX+Math.cos(play.ea)*e,cz=TZ+Math.sin(play.ea)*e,rad=(hrm?2.6:1.55)+Math.pow(rem,.9)*play.rad0;
      ringM.position.set(cx,.09,cz);ringM.scale.set(rad,rad,1);ringF.position.set(cx,.08,cz);ringF.scale.set(rad,rad,1);ringX.position.set(TX*(1-rem)+cx*rem,.1,TZ*(1-rem)+cz*rem);beam.visible=hrm;beam.position.set(cx,5,cz);beam.scale.set(rad*.5,1,rad*.5);
      const inside=Math.hypot(P.x-cx,P.z-cz)<rad,pulse=.75+.25*Math.sin(t*14);
      const col=inside?0x7dff9a:(rem<.3?0xff8a3a:0xffd447);ringM.material.color.setHex(col);ringF.material.color.setHex(col);ringM.material.opacity=(.55+.4*(1-rem))*pulse;ringF.material.opacity=.1+.12*(1-rem);ringX.visible=rem<.5;ringX.material.opacity=(1-rem)}
    /* 야수 · 타자 */
    catcher.g.rotation.y=0;umpire.g.rotation.y=0;
    infield.forEach((m,i)=>{m.legs[0].rotation.x=m.legs[1].rotation.x=0;m.arms[0].rotation.x=Math.sin(t*2+i)*.1});
    /* 깃발 */
    const wa=Math.atan2(wind.x,wind.z);flags.forEach((f,i)=>{f.rotation.y=-Math.atan2(wind.z,wind.x)+Math.sin(t*5+i)*.15;f.scale.x=.7+Math.min(.6,Math.hypot(wind.x,wind.z)*.4)+Math.sin(t*7+i)*.08});
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    /* 카메라 */
    let tx,ty,tz,lx,ly,lz;
    if(ph==='idle'||ph==='pitch'){tx=3.6;ty=2.7;tz=-11.5;lx=.5;ly=1.6;lz=7;camMix=Math.max(0,camMix-.05)}
    else{
      camMix=Math.min(1,camMix+.028);
      const bx=ph==='result'&&B.mode!=='held'&&B.mode!=='roll'?P.x:B.x,bz=ph==='result'&&B.mode!=='held'&&B.mode!=='roll'?P.z:B.z;
      const ax=(P.x+bx)*.5,az=Math.max((P.z+bz)*.5,18),far=Math.hypot(P.x-B.x,P.z-B.z);
      tx=ax*.6;ty=16+B.y*.3+far*.2;tz=az-26-far*.35-B.y*.45;
      lx=ax*.9;ly=clamp(B.y*.7,0,18);lz=az+8;
    }
    const k=ph==='flight'||ph==='result'?(.05+camMix*.05):.12;
    cX+=(tx-cX)*k;cY+=(ty-cY)*k;cZ+=(tz-cZ)*k;lX+=(lx-lX)*k;lY+=(ly-lY)*k;lZ+=(lz-lZ)*k;
    const sh=shake;cam.position.set(cX+(sh?rnd(-1,1)*sh*.5:0),cY+(sh?rnd(-1,1)*sh*.3:0),cZ);cam.lookAt(lX,lY,lZ);
    /* HUD */
    hpE.textContent='⚾ 아웃 '+'●'.repeat(outs)+'○'.repeat(Math.max(0,OUTS-outs));
    rtE.textContent='🧤 실책 '+misses+' / '+LIVES;
    midE.innerHTML=state==='ready'?'':`<small>${Math.min(idx+(ph==='idle'||ph==='pitch'?1:0),99)}번째 타자 · 남은 아웃 ${OUTS-outs}</small>`;
    const ws=Math.hypot(wind.x,wind.z);windI.style.transform='rotate('+(Math.atan2(wind.x,wind.z)*180/Math.PI-90)+'deg)';windS.textContent=ws<.05?'무풍':'바람 '+(ws*3.2).toFixed(1)+'m/s';
    const nearFence=FR-Math.hypot(P.x,P.z)<=2.8;
    prompt.textContent=ph==='flight'?(nearFence&&play&&play.type!=='liner'?(play.type==='hr'&&B.mode==='fly'&&Math.hypot(B.x,B.z)>FR-9?'🧗 지금 K! (담장에 닿기 직전)':'🧗 K: 펜스 점프 캐치!'):'🏃 링 안으로! 멀면 K: 다이빙'):(ph==='idle'||ph==='pitch'?'🧢 타자 준비 — 외야에서 대기 (WASD로 자리 잡기)':'');
    prompt.classList.toggle('hot',ph==='flight'&&nearFence);
    /* 레이더 */
    mg2.clearRect(0,0,130,84);mg2.fillStyle='#1d6a2a';mg2.fillRect(0,0,130,84);
    const mx=x=>65+x*(130/150),mz=z=>84-(z-8)*(84/84);
    mg2.strokeStyle='#ffd447';mg2.lineWidth=2;mg2.beginPath();for(let a=-45;a<=45;a+=5){const th=a*Math.PI/180;const x=mx(FR*Math.sin(th)),z=mz(FR*Math.cos(th));a===-45?mg2.moveTo(x,z):mg2.lineTo(x,z)}mg2.stroke();
    if(play&&ph==='flight'){mg2.strokeStyle='rgba(255,255,255,.7)';mg2.lineWidth=1;mg2.beginPath();mg2.arc(mx(play.Lx),mz(play.Lz),4,0,7);mg2.stroke()}
    mg2.fillStyle='#fff';mg2.beginPath();mg2.arc(mx(P.x),mz(P.z),3.6,0,7);mg2.fill();mg2.fillStyle='#4aa0ff';mg2.beginPath();mg2.arc(mx(P.x),mz(P.z),2.2,0,7);mg2.fill();
    if(B.mode!=='none'&&B.mode!=='pitch'){mg2.fillStyle='#ffe27a';mg2.beginPath();mg2.arc(mx(B.x),mz(B.z),2.4,0,7);mg2.fill()}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[야구선수 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__basDbg={P,B,keys,step:dt=>step(dt),draw,kdown,get state(){return state},get ph(){return ph},get outs(){return outs},get misses(){return misses},get play(){return play},get wind(){return wind},finish:()=>finish(true),cleanup:()=>cleanup(),setOuts:v=>{outs=v},setMisses:v=>{misses=v}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a18"/><stop offset="1" stop-color="#16244a"/></linearGradient><radialGradient id="bv" cx="50%" cy="60%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient><filter id="bgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter></defs>
<rect width="800" height="600" fill="url(#bg1)"/>
<g fill="#1c2438"><path d="M0 200 Q400 120 800 200 L800 270 Q400 190 0 270Z"/></g><g fill="#2a3450" opacity=".9"><path d="M0 230 Q400 150 800 230 L800 262 Q400 182 0 262Z"/></g>
<g fill="#ffcc4a" opacity=".55"><circle cx="90" cy="215" r="2.5"/><circle cx="160" cy="200" r="2.5"/><circle cx="240" cy="190" r="2.5"/><circle cx="330" cy="182" r="2.5"/><circle cx="450" cy="182" r="2.5"/><circle cx="560" cy="190" r="2.5"/><circle cx="650" cy="200" r="2.5"/><circle cx="720" cy="212" r="2.5"/></g>
<path d="M0 275 Q400 200 800 275 L800 600 L0 600Z" fill="#2a8a3a"/><path d="M0 275 Q400 200 800 275 L800 292 Q400 217 0 292Z" fill="#1c5a34"/><path d="M0 275 Q400 200 800 275" stroke="#ffd447" stroke-width="4" fill="none"/>
<path d="M0 600 L330 300 L470 300 L800 600Z" fill="#35a047" opacity=".5"/>
<ellipse cx="520" cy="420" rx="86" ry="22" fill="none" stroke="#ffd447" stroke-width="5" opacity=".85"/><ellipse cx="520" cy="420" rx="86" ry="22" fill="#ffd447" opacity=".12"/><ellipse cx="520" cy="420" rx="40" ry="10" fill="none" stroke="#fff" stroke-width="3"/>
<path d="M120 80 Q330 -20 500 405" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" fill="none" opacity=".8"/><circle cx="500" cy="405" r="9" fill="#fff" stroke="#c8202a" stroke-width="2"/>
<g fill="#050810"><ellipse cx="330" cy="560" rx="52" ry="12" opacity=".5"/><rect x="304" y="470" width="52" height="86" rx="14"/><circle cx="330" cy="452" r="18"/><path d="M312 446 Q330 428 348 446 L362 448 L312 452Z" fill="#1a2a6a"/><rect x="346" y="486" width="26" height="30" rx="6" fill="#8a4a1a" transform="rotate(-30 346 486)"/></g><rect x="304" y="474" width="52" height="30" rx="8" fill="#f4f4f4"/>
<ellipse cx="140" cy="60" rx="110" ry="26" fill="#fffbe0" opacity=".5" filter="url(#bgl)"/><ellipse cx="680" cy="60" rx="110" ry="26" fill="#fffbe0" opacity=".5" filter="url(#bgl)"/>
<rect width="800" height="600" fill="url(#bv)"/></svg></div><div class="ic" style="--a:#4aa0ff;--b:#ffe27a"><div class="ihd"><span class="tag">NIGHT GAME · OUTFIELD</span><h2>⚾ 야구선수 게임</h2></div><p class="lead">만 관중의 야간 야구장, 외야로 날아오는 타구를 <b>끝까지 쫓아 잡아라</b>!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 질주 — "딱!" 소리와 함께 <b>그림자와 낙구 링</b>이 뜬다. 링은 처음엔 넓다가 점점 좁아진다. <b>링 안에 서면 자동 포구</b></span></li><li><i>2</i><span><b>K 다이빙</b> — 닿기 힘든 먼 공은 <b>바닥에 닿기 직전</b> K! 너무 빠르거나 늦으면 놓친다. 낮고 빠른 <b>라이너</b>는 즉시 반응</span></li><li><i>3</i><span><b>펜스 앞에서 K</b> — 홈런성 타구는 <b>노란 기둥(펜스)</b>까지 달려가 공이 <b>담장에 닿기 직전</b> K — 뛰어올라 <b>홈런을 훔친다</b></span></li><li class="w"><i>!</i><span>뜬공은 <b>바람</b>에 휘어 낙구점이 움직인다 · <b>5아웃</b>이면 승리, <b>3번 놓치면</b> 패배</span></li></ul></div>`,'▶ 플레이볼',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_baseball={title:'야구선수 게임',run};
})();
