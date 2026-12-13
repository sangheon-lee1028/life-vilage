/* ===== 🎮 프로게이머 게임 — 쿨다운 & 콤보 스킬 연계 결승전: 원소/룬 연쇄 폭발 (직업별 미니게임 · 프로게이머 3→4단계) =====
 * 3D 게임(아레나 위 높은 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 '아케인 룬 마스터'가 되어 결승 최종 세트를 치른다.
 * 상대 라이벌 3인(탱커·암살자·메이지)의 논타겟 스킬(붉은 예고 장판)을 WASD로 피하고, K로 룬을 순환 시전해 연쇄 폭발을 터뜨린다. 시간 제한은 없다.
 * 조작: W A S D 무빙 · K 룬 시전(서리 → 번개 → 화염 순환) (점프 키 없음) (폰: 조이스틱 + K 버튼)
 *  - ❄ 서리 룬: 전방 부채꼴 냉기 파동 — 적을 느리게 하고 '빙결 표식'.   - ⚡ 번개 룬: 빙결 표식 적에게 적중 → 인근 적까지 튕기며 '과전류 경직'(행동 캔슬) + '감전 표식'.
 *  - 🔥 화염 룬: 빙결+감전 2중 표식 적에게 적중 → '원소 연쇄 대폭발(Elemental Overload!)' 광역 피해·넉백.
 *  - 아슬아슬하게 적 스킬을 피하면 '무빙 회피 판정!' — 룬 쿨타임 즉시 초기화. 표식이 사라지거나 맞는 적이 없으면 룬은 서리로 재순환.
 *  - 아레나에 주기적으로 생기는 푸른 증폭 수정을 밟으면 다음 룬 범위 2배.
 *  - 라이벌 3인을 모두 격파하면 넥서스 코어가 드러난다 — 연쇄 폭발로 무너뜨리면 우승.
 * 점수/등급: 우승 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 실수(피격 + 패배 1번당 2) 0 = S · 1~3 = A · 4~6 = B · 7+ = C */
(function(){
const R_ARENA=17,HP_MAX=6;
const gradeOf=f=>f<=0?'S':f<=3?'A':f<=6?'B':'C';
const CSS=`#mgPg{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPg canvas.main{display:block;width:100%;height:100%}
#mgPg .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPg .hud b{font-size:20px;white-space:nowrap}
#mgPg .hud .mid{text-align:center;font-size:17px}
#mgPg .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPg .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPg .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPg .bar.f i{background:#7ed957}


#mgPg .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPg .msg.on{opacity:1}
#mgPg .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPg .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPg .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPg .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPg .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPg .ov b{font-weight:800;color:#fff3b0}
#mgPg .ov .keys{font-size:15px;color:#ffe9a8}
#mgPg .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPg .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPg .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPg .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPg .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPg .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPg .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPg .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPg .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPg .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPg .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPg .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPg .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPg .ov{padding:20px 16px 44px}#mgPg .ic{gap:10px;padding:26px 22px 22px}#mgPg .ic h2{font-size:34px}#mgPg .ic p.lead{font-size:18px;line-height:1.4}#mgPg .ic ul.rl{gap:6px}#mgPg .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPg .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPg .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPg .ic h2{font-size:36px}#mgPg .ic ul.rl li{font-size:16px}}
#mgPg .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPg .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPg .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPg .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPg .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPg .bar{height:5px;margin-top:2px}#mgPg .hud b{font-size:16px}}
@media (pointer:coarse){#mgPg .stick{display:block}#mgPg .btn{display:flex}}







#mgPg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPg .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPg .radio.on{opacity:1}
#mgPg .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPg .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPg .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPg .radio{top:36px;font-size:11.5px}#mgPg canvas.map{top:34px;width:90px;height:58px}#mgPg .hud b{font-size:16px}}

#mgPg .ov{background:rgba(6,10,6,.94)}
#mgPg .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPg .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPg .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPg .ic ul.rl li b{color:#ffe27a}
#mgPg .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPg .ic p.lead{font-size:20px}#mgPg .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPg .ic ul.rl li{font-size:16px}}
#mgPg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPg .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPg .fade.on{opacity:.85}
#mgPg .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPg .bigmsg.on{opacity:1;transform:scale(1)}
#mgPg .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPg .gauge.on{display:block}
#mgPg .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPg .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPg .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPg .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPg .msg{font-size:28px;color:#fff}
#mgPg .hud b{font-size:22px}
@media (max-width:600px){#mgPg .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPg .runes{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:10px;pointer-events:none}
#mgPg .runes div{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:rgba(0,0,0,.6);border:3px solid var(--c);opacity:.5;transition:transform .12s,opacity .12s;position:relative}
#mgPg .runes div.on{opacity:1;transform:scale(1.22);box-shadow:0 0 18px var(--c)}
#mgPg .runes div u{position:absolute;inset:-3px;border-radius:50%;text-decoration:none;background:conic-gradient(rgba(0,0,0,.72) var(--cd,0%),transparent var(--cd,0%));-webkit-mask:radial-gradient(circle,transparent 24px,#000 25px);mask:radial-gradient(circle,transparent 24px,#000 25px)}
#mgPg .runes div.amp::after{content:'x2';position:absolute;top:-9px;right:-6px;font-size:13px;background:#2ab8ff;border-radius:8px;padding:0 5px;color:#fff}
#mgPg .hp{white-space:nowrap}#mgPg .vg{position:absolute;left:12px;right:12px;top:58px;height:10px;border-radius:6px;background:rgba(0,0,0,.55);overflow:hidden;pointer-events:none;border:1px solid #ffffff55}
#mgPg .vg u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff8a3a,#ffe27a);text-decoration:none;transition:width .3s}
#mgPg .vgt{position:absolute;left:14px;top:70px;font-size:13px;text-shadow:0 1px 4px #000;pointer-events:none}
#mgPg .cast{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 0 14px #ff8a3a,0 3px 6px #000;pointer-events:none;opacity:0;transition:opacity .2s;padding:0 12px}#mgPg .cast.on{opacity:1}
#mgPg .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPgCss')){const s=document.createElement('style');s.id='mgPgCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPg';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a1c);scene.fog=new THREE.Fog(0x070a1c,50,120);
  const cam=new THREE.PerspectiveCamera(48,1,.1,250);
  scene.add(new THREE.HemisphereLight(0xaab8ff,0x241a3a,.85));
  const sun=new THREE.DirectionalLight(0xffeedd,.7);sun.position.set(8,30,12);scene.add(sun);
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
  const sndFrost=()=>{noise(.4,3500,3,'highpass',.3,1200);tone(1200,500,.3,'triangle',.14)};
  const sndShock=()=>{noise(.25,2400,1,'bandpass',.4,800);tone(900,200,.2,'sawtooth',.18);tone(300,1500,.12,'square',.1)};
  const sndFlame=()=>{noise(.7,700,.6,'lowpass',.6,120);tone(200,45,.7,'sine',.55);tone(900,300,.3,'sawtooth',.14)};
  const sndFizzle=()=>{tone(300,150,.2,'square',.1)};
  const sndHit=()=>{tone(180,60,.3,'sawtooth',.25);noise(.2,500,1,'lowpass',.35)};
  const sndDodge=()=>{tone(1000,1600,.12,'triangle',.18);tone(1500,2200,.12,'triangle',.12)};
  const sndWarn=()=>tone(520,520,.08,'square',.07);
  const sndAmp=()=>{[660,880,1320].forEach((f,i)=>setTimeout(()=>tone(f,f,.14,'triangle',.18),i*70))};
  const sndKill=()=>{noise(.5,500,.7,'lowpass',.5,100);tone(350,80,.5,'sawtooth',.25)};
  function cheerSnd(big){noise(big?2.6:1.1,700,.4,'bandpass',big?.34:.22,1400)}
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.24),i*110))};
  const sndLose=()=>tone(300,120,.9,'sawtooth',.16);

  /* ---- 아레나 ---- */
  const floorTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1d2038';g.fillRect(0,0,w,h);for(let i=0;i<160;i++){g.fillStyle='rgba(120,140,255,'+(Math.random()*.06)+')';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,2)}
    g.strokeStyle='rgba(120,180,255,.55)';g.lineWidth=4;[240,200,120].forEach(r=>{g.beginPath();g.arc(256,256,r,0,7);g.stroke()});
    g.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.moveTo(256+Math.cos(a)*120,256+Math.sin(a)*120);g.lineTo(256+Math.cos(a)*240,256+Math.sin(a)*240);g.stroke()}
    g.fillStyle='rgba(150,200,255,.55)';g.font='bold 40px serif';g.textAlign='center';for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.26;g.fillText('✦ᛉᚠᛟᚱ'[i%5],256+Math.cos(a)*220,256+Math.sin(a)*220+12)}});
  const floor=new THREE.Mesh(new THREE.CircleGeometry(R_ARENA,48),new THREE.MeshLambertMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;scene.add(floor);
  CY(R_ARENA+.4,R_ARENA+.8,.8,M(0x2a2f55),0,-.4,0,null,48);
  const ring=new THREE.Mesh(new THREE.RingGeometry(R_ARENA-.3,R_ARENA+.2,64),MA(0x6a8aff,.7));ring.rotation.x=-Math.PI/2;ring.position.y=.05;scene.add(ring);
  /* 가장자리 룬 기둥 */
  const pillars=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.2,x=Math.cos(a)*(R_ARENA+1.5),z=Math.sin(a)*(R_ARENA+1.5);BX(1.4,5,1.4,M(0x3a3f72),x,2.5,z);const c=SP(.55,MB(0x7ab0ff),x,5.6,z);pillars.push(c)}
  /* 관중석 링 + 전광판 */
  const crowd=[];for(let r=0;r<6;r++){const R0=R_ARENA+8+r*2.6;const n=60+r*10;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;crowd.push({x:Math.cos(a)*R0,y:2.2+r*1.6,z:Math.sin(a)*R0,ph:rnd(0,6)})}(()=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(R0+1.4,R0+1.4,2+r*1.6,48,1,true),new THREE.MeshLambertMaterial({color:0x161a30,side:THREE.BackSide}));w.position.y=(2+r*1.6)/2-.6;scene.add(w)})()}
  const cB=new THREE.InstancedMesh(new THREE.BoxGeometry(.7,.9,.55),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length),cH=new THREE.InstancedMesh(new THREE.BoxGeometry(.45,.45,.45),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);cB.frustumCulled=cH.frustumCulled=false;scene.add(cB);scene.add(cH);
  {const c=new THREE.Color();crowd.forEach((p,i)=>{c.setHSL(Math.random(),.6,.45);cB.setColorAt(i,c);c.setHSL(.07,.4,.55+Math.random()*.2);cH.setColorAt(i,c)})}
  const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{const j=cheer>.02?Math.max(0,Math.sin(t*8+p.ph))*.6*cheer:0;dummy.position.set(p.x,p.y+j,p.z);dummy.updateMatrix();cB.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.75+j;dummy.updateMatrix();cH.setMatrixAt(i,dummy.matrix)});cB.instanceMatrix.needsUpdate=true;cH.instanceMatrix.needsUpdate=true}
  const board=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#10163a';g.fillRect(0,0,w,h);g.fillStyle='#7ab0ff';g.font='bold 54px sans-serif';g.textAlign='center';g.fillText('GRAND FINAL',w/2,64);g.fillStyle='#ffd23f';g.font='bold 34px sans-serif';g.fillText('ARCANE ARENA · SET 5',w/2,108)});
  for(const [x,z,ry] of [[0,-34,0],[34,0,-Math.PI/2],[-34,0,Math.PI/2]]){const bd=new THREE.Mesh(new THREE.PlaneGeometry(24,6),new THREE.MeshBasicMaterial({map:board}));bd.position.set(x,12,z);bd.rotation.y=ry;scene.add(bd);BX(25,7,.4,M(0x0c1024),x*1.0,12,z+(ry===0?-.4:0))}
  /* 넥서스 코어 */
  const nexus={g:new THREE.Group(),x:0,z:-13.5,hp:300,maxhp:300,kind:'nexus',alive:true,frost:0,shock:0,slow:0,stag:0,shield:true,r:1.6,name:'넥서스',flash:0};
  nexus.g.position.set(0,0,-13.5);scene.add(nexus.g);CY(2.2,2.8,1,M(0x30346a),0,.5,0,nexus.g,8);
  nexus.crystal=new THREE.Mesh(new THREE.OctahedronGeometry(1.5),MB(0xff6a9a));nexus.crystal.position.y=3.2;nexus.g.add(nexus.crystal);
  nexus.shieldM=new THREE.Mesh(new THREE.SphereGeometry(2.6,16,12),MA(0x6aa8ff,.28));nexus.shieldM.position.y=3.2;nexus.g.add(nexus.shieldM);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(20,Math.min(34,SS.age||24)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'프로게이머',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x4a3aff),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PH;me.g.scale.multiplyScalar(SC);const H=PH*SC;
  {const robe=CY(H*.12/SC,H*.3/SC,H*.55/SC,M(0x3a2ab8),0,H*.3/SC,0,me.g,12);const sash=CY(H*.2/SC,H*.2/SC,.05,M(0xffd23f),0,H*.55/SC,0,me.g,12);
   const staff=CY(.03/SC*1.8,.03/SC*1.8,H*1.1/SC,M(0x7a4a2a),.45/SC*SC,H*.5/SC,.15/SC,me.g,6);staff.position.set(.5,H*.55/SC,.2);const orb=SP(.12/SC*SC*1.2,MB(0x7ad8ff),.5,H*1.12/SC,.2,me.g);me.orb=orb}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.04;scene.add(shadowM);
  /* 룬 표시기 (발밑) */
  const runeRing=new THREE.Mesh(new THREE.RingGeometry(1.0,1.25,32),MA(0x7ad8ff,.9));runeRing.rotation.x=-Math.PI/2;runeRing.position.y=.1;scene.add(runeRing);
  const ampRing=new THREE.Mesh(new THREE.RingGeometry(1.5,1.7,32),MA(0x2ab8ff,.9));ampRing.rotation.x=-Math.PI/2;ampRing.position.y=.11;ampRing.visible=false;scene.add(ampRing);
  /* 적 3인 */
  function hpBar(g,y){const bg=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.2),MB(0x220a0a));const fg=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.2),MB(0xff4a4a));const grp=new THREE.Group();grp.add(bg);fg.position.z=.01;grp.add(fg);grp.position.y=y;g.add(grp);return{grp,fg}}
  function markIcons(g,y){const mk=canvasTex(128,64,(c,w,h)=>{});return null}
  function mkTank(){const g=new THREE.Group();CY(.5,.8,1.4,M(0x4a5a7a),0,.7,0,g,10);BX(1.3,1.1,.8,M(0x6a7aa0),0,1.7,0,g);SP(.38,M(0xe0b090),0,2.55,0,g);CY(.42,.42,.35,M(0x8a9ab8),0,2.7,0,g,10);BX(.5,1.4,.15,M(0x9aa8c8),-.95,1.6,.3,g);BX(.3,.3,1.4,M(0x7a5a3a),.95,1.5,.4,g);g.scale.setScalar(1.15);return g}
  function mkAssassin(){const g=new THREE.Group();CY(.28,.5,1.1,M(0x2a1a3a),0,.55,0,g,8);BX(.7,.9,.4,M(0x3a2450),0,1.4,0,g);SP(.3,M(0xe0b090),0,2.15,0,g);CY(.34,.34,.18,M(0x15101e),0,2.35,0,g,8);BX(.08,.9,.08,MB(0xff4a6a),-.5,1.3,.4,g);BX(.08,.9,.08,MB(0xff4a6a),.5,1.3,.4,g);return g}
  function mkMage(){const g=new THREE.Group();CY(.2,.7,1.5,M(0x6a2aa8),0,.75,0,g,10);BX(.6,.8,.4,M(0x8a3ad8),0,1.7,0,g);SP(.3,M(0xe0b090),0,2.3,0,g);CY(.05,.5,.9,M(0x4a1a78),0,2.9,0,g,8);CY(.5,.5,.06,M(0x4a1a78),0,2.45,0,g,10);BX(.07,1.8,.07,M(0x7a5a2a),.55,1.3,.2,g);SP(.18,MB(0xff7ad8),.55,2.3,.2,g);return g}
  const EN=[{kind:'tank',name:'탱커',hp:160,max:160,x:0,z:-3,sp:2.5,mk:mkTank,r:1.1},{kind:'asn',name:'암살자',hp:90,max:90,x:-7,z:-7,sp:6.5,mk:mkAssassin,r:.8},{kind:'mage',name:'메이지',hp:80,max:80,x:6,z:-9,sp:3.4,mk:mkMage,r:.8}];
  EN.forEach(e=>{e.g=e.mk();e.g.position.set(e.x,0,e.z);scene.add(e.g);e.bar=hpBar(e.g,e.kind==='tank'?3.8:3.3);e.alive=true;e.frost=0;e.shock=0;e.slow=0;e.stag=0;e.cd=rnd(1.2,2.2);e.act=null;e.fx=0;e.fz=1;e.flash=0;e.rec=0;e.vx=0;e.vz=0;e.sh=shadowEn(e)});
  function shadowEn(e){const m=new THREE.Mesh(new THREE.CircleGeometry(e.r*1.3,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m}
  /* 표식 아이콘(머리 위 스프라이트) */
  function iconTex(txt){return canvasTex(64,64,(c,w,h)=>{c.font='44px sans-serif';c.textAlign='center';c.fillText(txt,32,48)})}
  const TX_F=iconTex('❄️'),TX_S=iconTex('⚡');
  [...EN,nexus].forEach(e=>{const sp=(tx,dx)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));m.position.set(dx,(e.kind==='nexus'?6.4:e.kind==='tank'?4.4:3.9),0);m.visible=false;e.g.add(m);return m};e.iF=sp(TX_F,-.4);e.iS=sp(TX_S,.4)});

  /* ---- 파티클 / 이펙트 ---- */
  const fx=[],pGeo=new THREE.BoxGeometry(.16,.16,.16);
  function burst(x,y,z,n,col,sp,vy){for(let i=0;i<n;i++){const m=new THREE.Mesh(pGeo,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(.5,1)*(vy||5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1.1),grav:9})}}
  const waves=[];function shock(x,z,r0,r1,col,life){const m=new THREE.Mesh(new THREE.RingGeometry(.85,1,40),MA(col,.9));m.rotation.x=-Math.PI/2;m.position.set(x,.15,z);scene.add(m);waves.push({m,t:0,life:life||.6,r0,r1})}
  const bolts=[];function bolt(x0,z0,x1,z1,col){const pts=[];const n=8;for(let i=0;i<=n;i++){const u=i/n;pts.push(new THREE.Vector3(x0+(x1-x0)*u+(i&&i<n?rnd(-.5,.5):0),1.5+Math.sin(u*3.14)*1.2+(i&&i<n?rnd(-.3,.3):0),z0+(z1-z0)*u+(i&&i<n?rnd(-.5,.5):0)))}const g=new THREE.BufferGeometry().setFromPoints(pts);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col||0xffee66,linewidth:3}));scene.add(l);bolts.push({l,t:.18})}
  const frostCones=[];function frostCone(x,z,dir,R,A){const g=new THREE.Group();g.position.set(x,.12,z);g.rotation.y=dir;const m=new THREE.Mesh(new THREE.CircleGeometry(R,24,-Math.PI/2-A,A*2),MA(0x8ad8ff,.55));m.rotation.x=-Math.PI/2;g.add(m);scene.add(g);frostCones.push({m,g,t:.4})}
  /* 예고 장판 */
  const TG=[];
  function mkCircleTG(x,z,r,dur,owner){const g=new THREE.Group();g.position.set(x,.09,z);const fill=new THREE.Mesh(new THREE.CircleGeometry(r,32),MA(0xff2a2a,.18));fill.rotation.x=-Math.PI/2;g.add(fill);const edge=new THREE.Mesh(new THREE.RingGeometry(r-.12,r,40),MA(0xff5a4a,.9));edge.rotation.x=-Math.PI/2;g.add(edge);const prog=new THREE.Mesh(new THREE.CircleGeometry(r,32),MA(0xff3a2a,.4));prog.rotation.x=-Math.PI/2;prog.position.y=.01;prog.scale.setScalar(.02);g.add(prog);scene.add(g);const t={type:'circle',x,z,r,t:0,dur,owner,g,prog,fill};TG.push(t);return t}
  function mkConeTG(x,z,dir,R,A,dur,owner){const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=dir;const sh=new THREE.Mesh(new THREE.CircleGeometry(R,28,-Math.PI/2-A,A*2),MA(0xff2a2a,.2));sh.rotation.x=-Math.PI/2;g.add(sh);const prog=new THREE.Mesh(new THREE.CircleGeometry(R,28,-Math.PI/2-A,A*2),MA(0xff3a2a,.42));prog.rotation.x=-Math.PI/2;prog.position.y=.01;prog.scale.setScalar(.02);g.add(prog);scene.add(g);const t={type:'cone',x,z,dir,R,A,t:0,dur,owner,g,prog,fill:sh};TG.push(t);return t}
  function mkLineTG(x,z,dx,dz,L,W,dur,owner){const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=Math.atan2(dx,dz);const fill=new THREE.Mesh(new THREE.PlaneGeometry(W*2,L),MA(0xff2a2a,.2));fill.rotation.x=-Math.PI/2;fill.position.z=L/2;g.add(fill);const prog=new THREE.Mesh(new THREE.PlaneGeometry(W*2,L),MA(0xff3a2a,.5));prog.rotation.x=-Math.PI/2;prog.position.set(0,.01,0);prog.scale.set(1,.02,1);g.add(prog);scene.add(g);const t={type:'line',x,z,dx,dz,L,W,t:0,dur,owner,g,prog,fill};TG.push(t);return t}
  function rmTG(t){scene.remove(t.g);const i=TG.indexOf(t);if(i>=0)TG.splice(i,1)}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const vg=document.createElement('div');vg.className='vg';vg.innerHTML='<u></u>';wrap.appendChild(vg);const vgU=vg.firstChild;
  const vgt=document.createElement('div');vgt.className='vgt';wrap.appendChild(vgt);
  const runes=document.createElement('div');runes.className='runes';runes.innerHTML='<div style="--c:#7ad8ff">❄️<u></u></div><div style="--c:#ffe066">⚡<u></u></div><div style="--c:#ff6a3a">🔥<u></u></div>';wrap.appendChild(runes);
  const rIcons=Array.from(runes.children),rCds=rIcons.map(e=>e.querySelector('u'));
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const caster=document.createElement('div');caster.className='cast';wrap.appendChild(caster);let castT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const casterSay=(t)=>{caster.textContent=t;caster.classList.add('on');castT=2.2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?68:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:9,vx:0,vz:0,fx:0,fz:-1,ft:0,cast:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,hits=0,losses=0,dodges=0,combos=0,hp=HP_MAX,iF=0,rune=0,castCd=0,castCdMax=.6,lastCast=0,amp=false,vgauge=0,shake=0,fadeDmg=0,flashA=0,freeze=0,end=null,camX=0,spawnT=6,nexusUp=false,winT=0,count=0,gt=0;
  const crystals=[];nexus.bar=hpBar(nexus.g,7.4);nexus.bar.grp.scale.setScalar(1.6);
  const fails=()=>hits+losses*2;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)castRune()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='✨<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();castRune()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 룬 시전 ---- */
  const FOES=()=>nexusUp?[...EN.filter(e=>e.alive),nexus]:EN.filter(e=>e.alive);
  const AMPM=()=>amp?2:1;
  function nearest(list,maxd,pred){let b=null,bd=maxd||1e9;list.forEach(e=>{if(pred&&!pred(e))return;const d=hyp(e.x-P.x,e.z-P.z);if(d<bd){bd=d;b=e}});return b}
  function dmgEn(e,v){if(e.kind==='nexus'&&e.shield){e.flash=.2;return false}e.hp=Math.max(0,e.hp-v);e.flash=.18;if(e.hp<=0)killEn(e);return true}
  function killEn(e){
    if(!e.alive)return;e.alive=false;e.g.visible=false;e.sh&&(e.sh.visible=false);sndKill();burst(e.x,1.5,e.z,40,[0xff6a3a,0xffe27a,0x7ad8ff],7,7);shock(e.x,e.z,.5,5,0xffaa44,.6);flashA=.6;shake=.4;freeze=.12;cheer=1;cheerSnd(false);
    TG.filter(t=>t.owner===e).forEach(rmTG);
    if(e.kind==='nexus'){win();return}
    casterSay(['KILL!! 한타 정리!','탱커가 쓰러집니다!!','암살자 격파! 라인이 무너진다!','메이지까지 정리!!'][e.kind==='tank'?1:e.kind==='asn'?2:3]);
    if(EN.every(x=>!x.alive)){nexusUp=true;nexus.shield=false;nexus.shieldM.visible=false;shout('💎 넥서스 실드 해제!',1.8);say('연쇄 폭발로 넥서스 코어를 무너뜨려라',2.6);nexusT=4}
  }
  let nexusT=0;
  function aim(){const t=nearest(FOES());if(t){const dx=t.x-P.x,dz=t.z-P.z,d=hyp(dx,dz)||1;P.fx=dx/d;P.fz=dz/d}}
  function castRune(){
    if(state!=='play')return;if(castCd>0)return;
    aim();P.cast=.28;lastCast=gt;const m=AMPM();
    if(rune===0){
      const R=9*m,A=.62*(m>1?1.3:1),dir=Math.atan2(P.fx,P.fz);let n=0;
      FOES().forEach(e=>{const dx=e.x-P.x,dz=e.z-P.z,d=hyp(dx,dz);let ang=Math.abs(Math.atan2(dx,dz)-dir);if(ang>Math.PI)ang=Math.PI*2-ang;if(d<=R+e.r&&ang<=A){e.frost=6;e.slow=2.5;n++;if(e.kind!=='nexus')dmgEn(e,5);else dmgEn(e,0);burst(e.x,1.5,e.z,10,[0xbfeaff,0xffffff],3,3)}});
      frostCone(P.x,P.z,dir,R,A);sndFrost();
      if(n){say('❄ 서리 룬 — 빙결 표식!',.9);rune=1}else{say('서리가 빗나갔다',.8);rune=0;castCd=castCdMax*.6}
      if(n)castCd=castCdMax}
    else if(rune===1){
      const R=13*m,t=nearest(FOES(),R,e=>e.frost>0);
      if(!t){sndFizzle();say('빙결 표식이 없다 — 룬 재순환',1);rune=0;castCd=.3;return}
      const cr=5*m;t.shock=6;if(t.kind!=='nexus'){t.stag=1.2;cancelEn(t)}dmgEn(t,12);bolt(P.x,P.z,t.x,t.z,0xffee66);burst(t.x,2,t.z,16,[0xffee66,0xffffff],4,4);sndShock();
      FOES().forEach(e=>{if(e!==t&&hyp(e.x-t.x,e.z-t.z)<=cr){if(e.kind!=='nexus'){e.stag=.9;cancelEn(e)}dmgEn(e,5);if(e.frost>0)e.shock=6;bolt(t.x,t.z,e.x,e.z,0xffee66)}});
      say('⚡ 번개 룬 — 과전류 경직! 감전 표식',1);rune=2;castCd=castCdMax}
    else{
      const R=13*m,t=nearest(FOES(),R,e=>e.frost>0&&e.shock>0);
      if(!t){const any=nearest(FOES(),R,e=>e.frost>0||e.shock>0);if(any){dmgEn(any,6);any.frost=any.shock=0;burst(any.x,1.5,any.z,12,0xff6a3a,3,4);sndFlame();say('🔥 표식이 부족하다 — 약한 화염',1)}else{sndFizzle();say('표식이 없다 — 룬 재순환',1)}rune=0;castCd=.35;amp=false;return}
      const OR=5*m;sndFlame();combos++;flashA=.9;shake=.55;freeze=.14;cheer=1;cheerSnd(true);
      shock(t.x,t.z,.5,OR,0xff6a3a,.7);shock(t.x,t.z,.3,OR*.7,0xffe27a,.5);burst(t.x,1.5,t.z,60,[0xff6a3a,0xffe27a,0xffffff],9,9);
      FOES().forEach(e=>{const d=hyp(e.x-t.x,e.z-t.z);if(d<=OR){const dd=e===t?40:22;const ok=dmgEn(e,dd);if(e.kind!=='nexus'&&e.alive){const kx=(e.x-t.x)||rnd(-1,1),kz=(e.z-t.z)||rnd(-1,1),kl=hyp(kx,kz)||1;e.vx=kx/kl*14;e.vz=kz/kl*14;e.stag=.9;cancelEn(e)}e.frost=e.shock=0}});
      shout('🔥 ELEMENTAL OVERLOAD!!',1.6);casterSay(['미친 무빙! 완벽한 3연속 원소 콤보!!','Elemental Overload!! 한타가 터집니다!!','이걸 맞춘다고?! 역전 가능합니다!!','캐스터 : 방금 그걸 피하고 콤보를?!'][Math.floor(Math.random()*4)]);
      vgauge=Math.min(100,vgauge+12);rune=0;castCd=castCdMax;amp=false}
  }
  function cancelEn(e){TG.filter(t=>t.owner===e).forEach(rmTG);e.act=null}
  function hurt(why,ox,oz){
    if(iF>0||state!=='play')return;hp--;hits++;iF=1.2;sndHit();shake=.35;fadeDmg=.6;const dx=P.x-ox,dz=P.z-oz,d=hyp(dx,dz)||1;P.vx=dx/d*9;P.vz=dz/d*9;burst(P.x,1.5,P.z,14,[0xff4a4a,0xffffff],4,4);
    shout(why||'💥 피격!',1);if(hp<=0)lose()}
  function dodge(){castCd=0;dodges++;sndDodge();say('✨ 무빙 회피 판정! 쿨타임 초기화',1.1);burst(P.x,1,P.z,10,[0x7ad8ff,0xffffff],3,3);vgauge=Math.min(100,vgauge+2)}
  function win(){
    if(state==='win'||state==='over')return;state='win';winT=0;const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,hits,losses,dodges,combos,fails:f,time:Math.round(clock)}};sndWin();cheer=1;cheerSnd(true);shout('🏆 넥서스 붕괴! 우승!!',4);casterSay('우승입니다!! 역전 드라마의 마침표!!');
    for(let i=0;i<6;i++)setTimeout(()=>{burst(nexus.x+rnd(-2,2),rnd(1,5),nexus.z+rnd(-2,2),40,[0xff6a9a,0xffe27a,0x7ad8ff],8,8);shock(nexus.x,nexus.z,.5,8,0xff6a9a,.8)},i*250);
    setTimeout(()=>overlay(`<h2>🏆 결승 우승!</h2><p>라이벌 3인을 격파하고 넥서스를 무너뜨렸다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (피격 ${hits}${losses?` · 패배 ${losses}번`:''}) · 회피 판정 ${dodges}번 · 연쇄 폭발 ${combos}번 · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),2200)}
  function lose(){state='over2';losses++;sndLose();shout('💀 패배…',2.4);fadeDmg=.8;TG.slice().forEach(rmTG);
    setTimeout(()=>overlay(`<h2>💀 결승 패배</h2><p>체력이 모두 소진됐다. 붉은 예고 장판을 아슬아슬하게 피하면 룬 쿨타임이 초기화된다.</p><p class="keys">패배 ${losses}번 — 같은 세트 재도전</p>`,'▶ 재도전',()=>{reset()}),1300)}
  function reset(){
    TG.slice().forEach(rmTG);P.x=0;P.z=9;P.vx=P.vz=0;hp=HP_MAX;iF=0;rune=0;castCd=0;amp=false;vgauge=0;nexusUp=false;nexus.hp=nexus.maxhp;nexus.shield=true;nexus.shieldM.visible=true;nexus.alive=true;nexus.g.visible=true;nexus.frost=nexus.shock=0;nexusT=0;spawnT=6;gt=0;
    crystals.forEach(c=>scene.remove(c.g));crystals.length=0;
    [[0,-3],[-7,-7],[6,-9]].forEach((p,i)=>{const e=EN[i];e.hp=e.max;e.alive=true;e.g.visible=true;e.sh.visible=true;e.x=p[0];e.z=p[1];e.frost=e.shock=e.slow=e.stag=0;e.cd=rnd(2.2,3.4);e.act=null;e.vx=e.vz=0;e.rec=0});
    state='count';count=3.2;say('🎮 결승 최종 세트!',1.6)}
  function startGame(){hits=losses=dodges=combos=0;clock=0;reset()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  
  /* ---- 적 AI ---- */
  function segDist(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz||1;let t=((px-ax)*dx+(pz-az)*dz)/l2;t=clamp(t,0,1);return hyp(px-(ax+dx*t),pz-(az+dz*t))}
  function resolveTG(t){
    let hit=false,near=false;
    if(t.type==='circle'){const d=hyp(P.x-t.x,P.z-t.z);hit=d<t.r+.3;near=!hit&&d<t.r+1.2;if(hit){burst(t.x,.5,t.z,16,[0xff6a3a,0xffe27a],5,5)}else burst(t.x,.5,t.z,8,[0xff6a3a],4,4);shock(t.x,t.z,.3,t.r,0xff5a3a,.4)}
    else if(t.type==='cone'){const dx=P.x-t.x,dz=P.z-t.z,d=hyp(dx,dz);let ang=Math.abs(Math.atan2(dx,dz)-t.dir);if(ang>Math.PI)ang=Math.PI*2-ang;hit=d<t.R+.3&&ang<t.A;near=!hit&&d<t.R+1.4&&ang<t.A+.3;shock(t.x,t.z,.5,t.R,0xff8a4a,.45)}
    else if(t.type==='line'){const ex=t.x+t.dx*t.L,ez=t.z+t.dz*t.L;const d=segDist(P.x,P.z,t.x,t.z,ex,ez);hit=d<t.W+.35;near=!hit&&d<t.W+1.3}
    if(hit)hurt(t.type==='circle'?'☄ 운석 직격!':t.type==='cone'?'💥 충격파 피격!':'🗡 돌진 피격!',t.x,t.z);else if(near&&iF<=0&&state==='play')dodge()}
  function enemyAI(e,dt){
    e.flash=Math.max(0,e.flash-dt);e.frost=Math.max(0,e.frost-dt);e.shock=Math.max(0,e.shock-dt);e.slow=Math.max(0,e.slow-dt);
    if(e.stag>0){e.stag-=dt;e.x+=e.vx*dt;e.z+=e.vz*dt;e.vx*=.88;e.vz*=.88;const rr=hyp(e.x,e.z);if(rr>R_ARENA-1){e.x*=(R_ARENA-1)/rr;e.z*=(R_ARENA-1)/rr}return}
    e.cd-=dt;const dx=P.x-e.x,dz=P.z-e.z,d=hyp(dx,dz)||1;const spm=e.slow>0?.3:1;
    const stepMove=(vx,vz,sp)=>{e.x+=vx*sp*spm*dt;e.z+=vz*sp*spm*dt;const rr=hyp(e.x,e.z);if(rr>R_ARENA-1){e.x*=(R_ARENA-1)/rr;e.z*=(R_ARENA-1)/rr}e.fx=vx;e.fz=vz};
    if(e.kind==='tank'){
      if(e.act){e.act.t+=dt;if(e.act.t>=e.act.dur){resolveTG(e.act.tg);rmTG(e.act.tg);e.act=null;e.cd=rnd(2.6,3.4)}return}
      if(d>5){stepMove(dx/d,dz/d,e.sp)}else if(d<3.2){stepMove(-dx/d,-dz/d,e.sp*.6)}
      if(e.cd<=0&&d<8){const dir=Math.atan2(dx,dz);const tg=mkConeTG(e.x,e.z,dir,6.8,.72,.95,e);e.act={t:0,dur:1.05,tg};e.fx=dx/d;e.fz=dz/d;sndWarn()}}
    else if(e.kind==='asn'){
      if(e.rec>0){e.rec-=dt;return}
      if(e.act){e.act.t+=dt;if(e.act.dash){e.act.dt+=dt;const u=Math.min(1,e.act.dt/.16);e.x=e.act.x0+e.act.dx*e.act.L*u;e.z=e.act.z0+e.act.dz*e.act.L*u;if(u>=1){e.act=null;e.rec=.95;e.cd=rnd(2,2.7);const rr=hyp(e.x,e.z);if(rr>R_ARENA-1){e.x*=(R_ARENA-1)/rr;e.z*=(R_ARENA-1)/rr}}}else if(e.act.t>=e.act.dur){const tg=e.act.tg;resolveTG(tg);rmTG(tg);e.act.dash=true;e.act.dt=0;e.act.x0=tg.x;e.act.z0=tg.z;e.act.dx=tg.dx;e.act.dz=tg.dz;e.act.L=tg.L;tone(900,300,.2,'sawtooth',.16)}return}
      /* 플레이어 주변을 돌며 간격 유지 */
      const want=8;const tx=-dz/d,tz=dx/d;const rad=d>want+1?1:d<want-1.5?-1:0;stepMove(tx*.7+dx/d*rad*.6,tz*.7+dz/d*rad*.6,e.sp);
      if(e.cd<=0&&d<14){const L=Math.min(17,d+4);const tg=mkLineTG(e.x,e.z,dx/d,dz/d,L,1.1,.85,e);e.act={t:0,dur:.9,tg,dash:false};e.fx=dx/d;e.fz=dz/d;sndWarn()}}
    else{
      if(e.act){e.act.t+=dt;if(e.act.t>=e.act.dur){e.act.tgs.forEach(t=>{resolveTG(t);rmTG(t)});e.act=null;e.cd=rnd(2.2,2.9)}return}
      if(d<10)stepMove(-dx/d,-dz/d,e.sp);else if(d>15)stepMove(dx/d,dz/d,e.sp*.7);else stepMove(-dz/d*.4,dx/d*.4,e.sp*.5);
      if(e.cd<=0){const tgs=[];const lead=.4;tgs.push(mkCircleTG(P.x+P.vx*lead,P.z+P.vz*lead,3.3,1.2,e));for(let i=0;i<2;i++){const a=rnd(0,6.28),r=rnd(2.8,6);tgs.push(mkCircleTG(clamp(P.x+Math.cos(a)*r,-14,14),clamp(P.z+Math.sin(a)*r,-14,14),3.3,1.25+i*.15,e))}
        e.act={t:0,dur:1.45,tgs};sndWarn()}}
  }
  function nexusAI(dt){
    nexus.flash=Math.max(0,nexus.flash-dt);nexus.frost=Math.max(0,nexus.frost-dt);nexus.shock=Math.max(0,nexus.shock-dt);
    if(!nexusUp)return;nexusT-=dt;
    if(nexusT<=0){nexusT=rnd(1.9,2.5)-(nexus.hp<nexus.maxhp/2?.4:0);const n=nexus.hp<nexus.maxhp/2?5:4;const tgs=[];for(let i=0;i<n;i++){const a=rnd(0,6.28),r=i===0?0:rnd(2,7);tgs.push(mkCircleTG(clamp(P.x+Math.cos(a)*r+P.vx*.3,-14,14),clamp(P.z+Math.sin(a)*r+P.vz*.3,-14,14),3.3,1.25+i*.12,nexus))}
      nexus.nx=tgs;sndWarn();say('💎 넥서스의 마법진!',1)}
  }
  function step(dt0){
    let dt=dt0;if(freeze>0){freeze-=dt0;dt=dt0*.08}
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.5);cheer=Math.max(0,cheer-dt0*.35);iF=Math.max(0,iF-dt);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}if(castT>0){castT-=dt0;if(castT<=0)caster.classList.remove('on')}
    gt+=dt;
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('⚔ GO!',1);sndKill();say('WASD로 붉은 예고선을 피하고 K로 룬을 연계!',2.6)}}
    if(state==='play'){clock+=dt0;stepPlayer(dt);EN.forEach(e=>{if(e.alive)enemyAI(e,dt)});nexusAI(dt);
      /* 넥서스 마법진 폭발 처리 */
      TG.forEach(t=>{t.t+=dt;const u=Math.min(1,t.t/t.dur);if(t.type==='line'){t.prog.scale.set(1,Math.max(.02,u),1);t.prog.position.set(0,.02,t.L*u/2)}else t.prog.scale.setScalar(Math.max(.02,u));t.fill.material.opacity=.14+Math.sin(gt*20)*.05});
      TG.slice().forEach(t=>{if(t.owner===nexus&&t.t>=t.dur){resolveTG(t);rmTG(t)}});
      /* 수정 */
      spawnT-=dt;if(spawnT<=0&&crystals.length<2){spawnT=rnd(8,11);const side=Math.random()<.5?-1:1;const g=new THREE.Group();const x=side*rnd(9,13),z=rnd(-6,6);g.position.set(x,0,z);scene.add(g);const c=new THREE.Mesh(new THREE.OctahedronGeometry(.7),MB(0x2ab8ff));c.position.y=1.3;g.add(c);const rg=new THREE.Mesh(new THREE.RingGeometry(1.2,1.5,24),MA(0x2ab8ff,.8));rg.rotation.x=-Math.PI/2;rg.position.y=.1;g.add(rg);crystals.push({g,c,x,z,life:14});say('💠 증폭 수정 출현! 밟으면 다음 룬 범위 ×2',1.8)}
      for(let i=crystals.length-1;i>=0;i--){const c=crystals[i];c.life-=dt;if(hyp(P.x-c.x,P.z-c.z)<1.6){amp=true;sndAmp();burst(c.x,1.2,c.z,20,0x2ab8ff,4,5);say('💠 증폭! 다음 룬 범위 2배',1.4);scene.remove(c.g);crystals.splice(i,1)}else if(c.life<=0){scene.remove(c.g);crystals.splice(i,1)}}
      castCd=Math.max(0,castCd-dt);if(rune>0&&gt-lastCast>4.5){rune=0;say('룬이 서리로 재순환',1)}
    }
    if(state==='win'){winT+=dt0;nexus.crystal.rotation.y+=dt0*8;if(Math.random()<dt0*6)burst(nexus.x,rnd(1,5),nexus.z,6,[0xff6a9a,0xffe27a],4,4)}
    /* 효과 갱신 */
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=f.grav*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt0;const u=w.t/w.life;w.m.scale.setScalar(w.r0+(w.r1-w.r0)*u);w.m.material.opacity=Math.max(0,.9*(1-u));if(u>=1){scene.remove(w.m);waves.splice(i,1)}}
    for(let i=bolts.length-1;i>=0;i--){bolts[i].t-=dt0;if(bolts[i].t<=0){scene.remove(bolts[i].l);bolts.splice(i,1)}}
    for(let i=frostCones.length-1;i>=0;i--){frostCones[i].t-=dt0;frostCones[i].m.material.opacity=Math.max(0,frostCones[i].t*1.4);if(frostCones[i].t<=0){scene.remove(frostCones[i].g);frostCones.splice(i,1)}}
  }
  function stepPlayer(dt){
    const [ix,iz,L]=inDir();P.cast=Math.max(0,P.cast-dt);
    const sp=5.6;P.vx+=clamp(ix*sp-P.vx,-38*dt,38*dt);P.vz+=clamp(iz*sp-P.vz,-38*dt,38*dt);
    P.x+=P.vx*dt;P.z+=P.vz*dt;const rr=hyp(P.x,P.z);if(rr>R_ARENA-1.2){P.x*=(R_ARENA-1.2)/rr;P.z*=(R_ARENA-1.2)/rr}
    if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}
    /* 적과 몸 겹침 방지 */
    EN.forEach(e=>{if(!e.alive)return;const dx=P.x-e.x,dz=P.z-e.z,d=hyp(dx,dz);const m=e.r+.6;if(d<m&&d>.01){P.x+=dx/d*(m-d);P.z+=dz/d*(m-d)}})}
  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    pillars.forEach((c,i)=>{c.scale.setScalar(1+Math.sin(t*2+i)*.12)});
    nexus.crystal.rotation.y=t*1.2;nexus.crystal.position.y=3.2+Math.sin(t*2)*.2;nexus.crystal.material.color.setHex(nexus.flash>0?0xffffff:nexus.shield?0x8a8aff:0xff6a9a);nexus.shieldM.material.opacity=.2+Math.sin(t*3)*.06;
    nexus.g.visible=true;nexus.bar&&0;
    /* 나 */
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);
    if(P.cast>0)pose(me,'shoot',P.cast*8);else if(mv)pose(me,'run',P.ft*.9);else pose(me,'idle',t);
    meRoot.visible=iF>0?Math.sin(t*40)>-.2:true;shadowM.position.set(P.x,.04,P.z);
    const rc=[0x7ad8ff,0xffe066,0xff6a3a][rune];runeRing.material.color.setHex(rc);runeRing.position.set(P.x,.1,P.z);runeRing.rotation.z=t*2;runeRing.scale.setScalar(1+Math.sin(t*6)*.06);ampRing.visible=amp;ampRing.position.set(P.x,.11,P.z);ampRing.rotation.z=-t*3;if(me.orb)me.orb.material.color.setHex(rc);
    /* 적 */
    [...EN,nexus].forEach(e=>{if(!e.alive)return;if(e.kind!=='nexus'){e.g.position.set(e.x,0,e.z);const yaw=Math.atan2(e.fx,e.fz);e.g.rotation.y=yaw;e.g.rotation.z=e.stag>0?Math.sin(t*30)*.12:0;e.sh.position.set(e.x,.04,e.z);e.g.children.forEach(c=>{if(c.material&&c.material.emissive)c.material.emissive.setHex(e.flash>0?0xffffff:e.frost>0?0x2a6a9a:0)});
        if(e.kind==='asn'&&e.rec>0)e.g.rotation.x=-.5*Math.sin(Math.min(1,e.rec)*3);else e.g.rotation.x=0;
        if(e.act&&e.kind==='tank')e.g.position.y=Math.abs(Math.sin(e.act.t*9))*.12}
      e.bar.grp.quaternion.copy(cam.quaternion);e.bar.fg.scale.x=Math.max(.001,e.hp/(e.max||e.maxhp));e.bar.fg.position.x=-.9*(1-e.hp/(e.max||e.maxhp));
      e.iF.visible=e.frost>0;e.iS.visible=e.shock>0;e.iF.quaternion.copy(cam.quaternion);e.iS.quaternion.copy(cam.quaternion)});
    nexus.bar.grp.visible=nexusUp;nexus.iF.position.y=6.4;nexus.iS.position.y=6.4;
    crystals.forEach(c=>{c.c.rotation.y=t*2;c.c.position.y=1.3+Math.sin(t*3)*.15});
    /* HUD */
    const alive=EN.filter(e=>e.alive).length;
    let hearts='';for(let i=0;i<HP_MAX;i++)hearts+=i<hp?'💗':'🖤';hpE.textContent=hearts;
    midE.innerHTML=`<span>${nexusUp?'넥서스 코어 파괴':'라이벌 격파 '+(3-alive)+'/3'}</span><small>연쇄 폭발 ${combos} · 회피 ${dodges} · 실수 ${fails()}</small>`;
    rtE.textContent=nexusUp?'💎 '+Math.ceil(nexus.hp/nexus.maxhp*100)+'%':'';
    const tot=EN.reduce((s,e)=>s+e.max,0)+nexus.maxhp,left=EN.reduce((s,e)=>s+(e.alive?e.hp:0),0)+nexus.hp;vgauge=Math.max(vgauge*0.0,100*(1-left/tot));
    vgU.style.width=vgauge+'%';vgt.textContent='승기 게이지 '+Math.floor(vgauge)+'%';
    rIcons.forEach((e,i)=>{e.classList.toggle('on',i===rune);e.classList.toggle('amp',amp&&i===rune);rCds[i].style.setProperty('--cd',i===rune?(castCd>0?Math.min(100,castCd/Math.max(.01,castCdMax)*100):0)+'%':'0%')});
    let pr='';if(state==='play'){if(iF>0&&hp<=2)pr='체력 위험! 장판을 피해라';else if(rune===0)pr='❄ K = 서리 룬 — 적을 얼려 표식';else if(rune===1)pr='⚡ K = 번개 룬 — 빙결 표식 적에게!';else pr='🔥 K = 화염 룬 — 2중 표식 적에게 대폭발!'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',rune===2);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    {camX+=(P.x*.35-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.7;sy=rnd(-1,1)*shake*.5}cam.position.set(camX+sx,23+sy,P.z*.35+19);cam.lookAt(camX*.6,0,-2+P.z*.12)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[프로게이머 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__pgDbg={P,EN,nexus,keys,TG,step:dt=>step(dt),draw,castRune,startGame,cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get hp(){return hp},get rune(){return rune},get combos(){return combos},get dodges(){return dodges},get fails(){return fails()},get hits(){return hits},get nexusUp(){return nexusUp},get castCd(){return castCd},get amp(){return amp},setAmp:v=>{amp=v},crystals,get gt(){return gt}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1c"/><stop offset="1" stop-color="#241a4a"/></linearGradient><radialGradient id="pgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#pg1)"/><g fill="#7ab0ff" opacity=".75"><circle cx="90" cy="70" r="3"/><circle cx="700" cy="120" r="4"/><circle cx="400" cy="40" r="3"/><circle cx="560" cy="60" r="2"/></g>
<ellipse cx="400" cy="470" rx="330" ry="110" fill="#1d2038" stroke="#6a8aff" stroke-width="4"/><ellipse cx="400" cy="470" rx="230" ry="70" fill="none" stroke="#6a8aff" stroke-width="2" opacity=".6"/>
<g><polygon points="400,150 440,215 400,280 360,215" fill="#ff6a9a"/><polygon points="400,150 440,215 400,215" fill="#ffa8c8"/></g>
<g><circle cx="250" cy="420" r="38" fill="none" stroke="#ff5a4a" stroke-width="5" opacity=".85"/><circle cx="250" cy="420" r="38" fill="#ff2a2a" opacity=".18"/><polygon points="560,330 640,430 600,445" fill="#ff2a2a" opacity=".22"/></g>
<g><ellipse cx="420" cy="535" rx="40" ry="9" fill="#000" opacity=".5"/><polygon points="420,420 380,525 460,525" fill="#4a3aff"/><rect x="400" y="388" width="40" height="40" rx="8" fill="#4a3aff"/><circle cx="420" cy="368" r="17" fill="#f2c9a8"/><rect x="470" y="360" width="6" height="150" fill="#7a4a2a"/><circle cx="473" cy="352" r="13" fill="#7ad8ff"/></g>
<g><circle cx="520" cy="470" r="15" fill="#7ad8ff" opacity=".85"/><circle cx="590" cy="440" r="13" fill="#ffe066" opacity=".85"/><circle cx="650" cy="470" r="15" fill="#ff6a3a" opacity=".9"/></g><rect width="800" height="600" fill="url(#pgv)"/></svg></div><div class="ic" style="--a:#7a5aff;--b:#7ad8ff"><div class="ihd"><span class="tag">ESPORTS FINAL · 룬 콤보</span><h2>🎮 프로게이머 게임</h2></div><p class="lead">결승 최종 세트! <b>아케인 룬 마스터</b>가 되어 라이벌 3인을 연쇄 폭발로 쓸어버리고 <b>넥서스</b>를 무너뜨려라.</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> — 바닥의 <b>붉은 예고 장판</b>(탱커 충격파·암살자 돌진선·메이지 마법진)을 피해라. <b>아슬아슬하게 피하면</b> 룬 쿨타임 즉시 초기화!</span></li><li><i>2</i><span><b>K</b> = 룬 순환 시전 — ❄ <b>서리</b>(느려짐·빙결 표식) → ⚡ <b>번개</b>(경직 + 인근 적 전이·감전 표식) → 🔥 <b>화염</b>(2중 표식 적에게 <b>원소 연쇄 대폭발!</b>)</span></li><li><i>3</i><span>탱커는 서리로 발을 묶고, 암살자는 돌진을 직각으로 피한 뒤 번개 경직, 메이지는 마법진 틈을 파고들어 화염 폭발. 푸른 <b>증폭 수정</b>을 밟으면 다음 룬 범위 ×2</span></li><li class="w"><i>!</i><span>피격은 실수(체력 6). 체력이 다 닳으면 패배 — 다시 도전. 표식 없이 번개·화염을 쓰면 룬이 서리로 재순환된다</span></li></ul></div>`,'▶ 경기 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_progamer={title:'프로게이머 게임',run};
})();
