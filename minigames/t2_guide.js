/* ===== 🚩 여행 가이드 게임 — 깃발 들고 뱀행렬 인솔: 8인 단체 투어 인파 돌파 & 소매치기 방어 (직업별 미니게임 · 여행 가이드 3→4단계) =====
 * 3D 유럽 구시가지(중앙 광장 · 트램 철로 · 좁은 야시장 골목). 주인공은 인생 마을 캐릭터(생김새 그대로)가 깃발을 든 가이드가 된다.
 * W A S D : 선두(가이드) 이동. 지나간 발자취를 따라 관광객 8명이 뱀처럼 줄지어 따라온다. 급유턴하면 자기 꼬리에 걸려 대열이 엉킨다.
 * K : 호루라기 — 이탈한 관광객 회수 / 소매치기·바가지 호객꾼 격퇴 / 황금 포토존에서 8명이 모이면 기념 촬영(해설).
 * 관광객 한눈팔기: 쇼핑 홀릭(노란 링) · 인생샷 집착(분홍 링) · 길치(보라 링). 말풍선 없이 '이상한 행동'으로 알아챈다.
 * 방해: 순환 트램 · 라이벌 투어 행렬 · 소매치기 2인조 · 호객꾼 · 인파. 시간 제한 없음, 낙오 3명 지속 또는 신뢰도 0%면 투어 중단.
 * 실수 = 도난 · 트램 사고 · 라이벌과 뒤섞임 · 대열 엉킴. 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const X0=-26,X1=26,Z0=-13,Z1=13,GR=.5,GAP=1.25,NT=8,WR=7.2;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgGd{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgGd canvas.main{display:block;width:100%;height:100%}
#mgGd .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgGd .hud b{font-size:20px;white-space:nowrap}
#mgGd .hud .mid{text-align:center;font-size:17px}
#mgGd .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgGd .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgGd .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgGd .bar.f i{background:#7ed957}


#mgGd .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgGd .msg.on{opacity:1}
#mgGd .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgGd .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgGd .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgGd .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgGd .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgGd .ov b{font-weight:800;color:#fff3b0}
#mgGd .ov .keys{font-size:15px;color:#ffe9a8}
#mgGd .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgGd .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgGd .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgGd .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgGd .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgGd .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgGd .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgGd .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgGd .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgGd .ic ul.rl li.w{border-left-color:#ff5a48}
#mgGd .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgGd .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgGd .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgGd .ov{padding:20px 16px 44px}#mgGd .ic{gap:10px;padding:26px 22px 22px}#mgGd .ic h2{font-size:34px}#mgGd .ic p.lead{font-size:18px;line-height:1.4}#mgGd .ic ul.rl{gap:6px}#mgGd .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgGd .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgGd .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgGd .ic h2{font-size:36px}#mgGd .ic ul.rl li{font-size:16px}}
#mgGd .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgGd .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgGd .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgGd .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgGd .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgGd .bar{height:5px;margin-top:2px}#mgGd .hud b{font-size:16px}}
@media (pointer:coarse){#mgGd .stick{display:block}#mgGd .btn{display:flex}}







#mgGd canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgGd .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgGd .radio.on{opacity:1}
#mgGd .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgGd .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgGd .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgGd .radio{top:36px;font-size:11.5px}#mgGd canvas.map{top:34px;width:90px;height:58px}#mgGd .hud b{font-size:16px}}

#mgGd .ov{background:rgba(6,10,6,.94)}
#mgGd .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgGd .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgGd .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgGd .ic ul.rl li b{color:#ffe27a}
#mgGd .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgGd .ic p.lead{font-size:20px}#mgGd .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgGd .ic ul.rl li{font-size:16px}}
#mgGd canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgGd .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgGd .fade.on{opacity:.85}
#mgGd .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgGd .bigmsg.on{opacity:1;transform:scale(1)}
#mgGd .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgGd .gauge.on{display:block}
#mgGd .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgGd .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgGd .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgGd .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgGd .msg{font-size:28px;color:#fff}
#mgGd .hud b{font-size:22px}
@media (max-width:600px){#mgGd .bigmsg{font-size:44px}}
`;
const CSS2=`#mgGd .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgGd .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffe08a;overflow:hidden;position:relative}#mgGd .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8a020,#ffe27a);text-decoration:none}
#mgGd .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff3d0}
#mgGd .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgGd .chip{position:absolute;left:50%;top:92px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:94vw}
#mgGd .chip span{padding:4px 12px;border-radius:14px;background:#2a1a08dd;color:#fff3d0;border:2px solid #ffd44766}
#mgGd .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgGd .chip span.ok{border-color:#4aff9a;color:#4aff9a}
#mgGd .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff3d0;background:#2a1a08;border:2px solid #ffd447;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgGd .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---- 지형 · 충돌 ---- */
const BOXES=[[-22,-12,-13,-11.6],[3.5,5.2,-8,-3.2],[8.2,9.8,-8,-3.2],[21,25.5,-11,-8]];
const CIRCS=[[-8,8,2],[7,-12,1.3],[22,11.5,1.4],[-12.5,3.4,.8],[12.5,8.8,.8],[19,-3.5,.8],[0,10.5,.8],[-6.5,-9,.7],[10.5,10,.7],[16.5,-9.5,.7],
 [-1.5,-9.5,.55],[-12,-10,.55],[-24,-9,.55],[-24,9.4,.55],[-3,12,.55],[15,11.5,.55],[25,2.5,.55],[25,-4.5,.55],[1.5,-6.2,.55],[11.8,-3,.55]];
const SHOPS=[[5.6,-4.5],[5.6,-6.5],[7.8,-5],[7.8,-7],[-12.5,3.4],[12.5,8.8],[19,-3.5],[0,10.5]];
const POIS=[[-8,8,3.9],[7,-12,3.6],[-6.5,-9,2.6],[10.5,10,2.6],[16.5,-9.5,2.6],[22,11.5,3.2],[-17,-11.6,3.4]];
const LM=[{n:'고대 분수',x:-8,z:8,r:4.3},{n:'대성당 광장',x:-17,z:-8.2,r:3.8},{n:'시계탑',x:7,z:-9.5,r:3.9},{n:'전망대',x:22,z:7.4,r:3.7}];
const GATE={n:'투어 버스 탑승구',x:19,z:-9.5,r:3.8};
const START={x:-13.5,z:11};
const DOOR={x:21,z:-9.5};
const LMDESC=['2천 년 전 로마 시대에 지어진 고대 분수','고딕 양식의 대성당과 광장','600년 된 천문 시계탑','구시가지 전경이 한눈에 보이는 전망대'];
const RIV=[{col:0x3a7aff,n:4,sp:2.1,path:[[-25,-4.6],[-4,-4.6],[-4,-2.4],[-25,-2.4]]},{col:0x2fc06a,n:5,sp:2.2,path:[[0,3.2],[18,3.2],[18,5.4],[0,5.4]]},{col:0xc84ad0,n:4,sp:2.0,path:[[-25,6.8],[-14.5,6.8],[-14.5,9.6],[-25,9.6]]}];
const PEDS=[[-2,-10.5,-9.5,-10.5],[0,7.4,9,7.4],[13,10.6,24,10.6],[-25,1.8,-4,1.8],[15.6,-6,15.6,-12],[17.5,2.4,24.5,2.4],[-20,12,-8,12],[-3,-1.6,9,-1.6],[1,-12.4,12,-12.4],[22,-2,22,-12.4]];
const HAWKSP=[[6.7,-5.4],[-1,-10.2],[20.5,-6.2]];
const SPAWNS=[[-24,-12],[24,-12],[24,12],[-24,12],[0,-12],[0,12.4],[14,12],[-14,-12]];
const TYPES=['shop','photo','shop','photo','shop','photo','lost','lost'];
const RINGC={shop:0xffd447,photo:0xff6aa8,lost:0xa86aff};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgGdCss')){const s=document.createElement('style');s.id='mgGdCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgGd';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x9fd0f0);scene.fog=new THREE.Fog(0xd8ecf8,48,100);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xdfeaff,0x9a8a70,.62));const sun=new THREE.DirectionalLight(0xfff0d0,.5);sun.position.set(-14,30,12);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  function accd(f,dur,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),fl=a.createBiquadFilter(),lf=a.createOscillator(),lg=a.createGain();o.type='sawtooth';o2.type='square';o.frequency.value=f;o2.frequency.value=f*1.006;fl.type='lowpass';fl.frequency.value=1700;lf.frequency.value=5.5;lg.gain.value=f*.006;lf.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl);o2.connect(fl);fl.connect(g);g.connect(a.destination);o.start(t);o2.start(t);lf.start(t);o.stop(t+dur);o2.stop(t+dur);lf.stop(t+dur)}
  const BEAT=.4,CH=[[110,[220,261.6,329.6]],[146.8,[220,293.7,349.2]],[82.4,[207.7,246.9,329.6]],[110,[220,261.6,329.6]]],MEL=[440,0,523,659,0,587,523,494,440,587,0,698,659,587,523,494,415,494,659,0,622,659,0,0];
  let musT=0,beatN=0;
  function music(dt){if(!AC||state==='ready'||state==='fail'||state==='win')return;musT+=dt;while(musT>=BEAT){musT-=BEAT;const bt=beatN%3,bar=Math.floor(beatN/3)%8,ci=[0,0,1,1,2,2,3,0][bar];if(bt===0)accd(CH[ci][0],.34,.05);else CH[ci][1].forEach(f=>accd(f,.22,.014));const m=MEL[beatN%24];if(m)accd(m*2,.34,.022);beatN++}}
  const sndWhistle=()=>{tone(2300,2300,.1,'sine',.16);tone(2900,2700,.34,'sine',.2,.08);noise(.3,4800,3,'bandpass',.07)};
  const sndHorn=()=>{tone(330,330,.9,'square',.1);tone(415,415,.9,'square',.1)};
  const sndBell=v=>{tone(1180,1180,.25,'sine',.05+.08*v);tone(1480,1480,.25,'sine',.03+.05*v,.12)};
  const sndShutter=v=>{noise(.06,3000,2,'highpass',.12*v);noise(.07,1800,2,'highpass',.1*v)};
  const sndCash=v=>{tone(1500,1500,.08,'square',.06*v);tone(2000,2000,.35,'sine',.08*v,.06)};
  const sndSteal=()=>{tone(180,70,.5,'sawtooth',.2);noise(.3,500,1,'lowpass',.2)};
  const sndHit=()=>{tone(150,40,.4,'sawtooth',.28);noise(.3,500,1,'lowpass',.4)};
  const sndDing=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.5,'sine',.15),i*110))};
  const sndApplause=()=>{for(let i=0;i<26;i++)setTimeout(()=>noise(.14,rnd(1500,3500),.7,'bandpass',.11),i*120+Math.random()*80)};
  const sndWin=()=>{[392,523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.9,'sine',.16),i*130))};
  const sndRecall=()=>tone(700,1000,.15,'triangle',.1);

  /* ---- 바닥 · 철로 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b8a47e';g.fillRect(0,0,w,h);for(let r=0;r<16;r++){for(let c=0;c<16;c++){const o=(r%2)*16;g.fillStyle='rgba('+(150+Math.random()*40|0)+','+(130+Math.random()*30|0)+','+(95+Math.random()*30|0)+',.45)';g.fillRect(c*32+o-14,r*32+2,29,29)}}g.strokeStyle='rgba(90,70,40,.35)';g.lineWidth=2;for(let r=0;r<=16;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke()}});
  floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(10,6);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,34),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,0);scene.add(floor);
  const railT=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#4a4640';g.fillRect(0,0,w,h);g.fillStyle='#7a5a3a';for(let i=0;i<2;i++)g.fillRect(i*32+4,4,10,h-8);g.fillStyle='#c8ccd2';g.fillRect(0,14,w,4);g.fillRect(0,46,w,4)});railT.wrapS=railT.wrapT=THREE.RepeatWrapping;
  const warnMats=[];
  function mkTrack(len,rot,cx,cz){const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=rot;scene.add(g);const t2=railT.clone();t2.needsUpdate=true;t2.repeat.set(len/2,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(len,2.6),M(0xffffff,{map:t2}));m.rotation.x=-Math.PI/2;m.position.y=.03;g.add(m);const wm=new THREE.Mesh(new THREE.PlaneGeometry(len,2.6),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:0,depthWrite:false}));wm.rotation.x=-Math.PI/2;wm.position.y=.06;g.add(wm);warnMats.push(wm.material);return g}
  mkTrack(54,0,0,0);mkTrack(10.8,Math.PI/2,13.5,-7.6);
  /* 철로 신호등 */
  const sigs=[];[[-20,0],[-7,0],[6,0],[19,0],[13.5,-12.2]].forEach((p,i)=>[-1,1].forEach(s=>{const g=new THREE.Group();const vert=i===4;g.position.set(p[0]+(vert?s*1.9:0),0,p[1]+(vert?0:s*1.95));scene.add(g);CY(.06,.06,1.6,M(0x555555),0,.8,0,g,6);const l=SP(.16,MB(0x552222),0,1.7,0,g);sigs.push(l)}));
  /* 광장 연석 문양 */
  {const m=M(0xe8dcc0);const ring=new THREE.Mesh(new THREE.RingGeometry(4.6,5.1,40),MB(0xe8dcc0,{transparent:true,opacity:.6}));ring.rotation.x=-Math.PI/2;ring.position.set(-8,.04,8);scene.add(ring)}

  /* ---- 건물 · 소품 ---- */
  const facT=canvasTex(128,256,(g,w,h)=>{g.fillStyle='#d9c8a8';g.fillRect(0,0,w,h);for(let r=0;r<6;r++)for(let c=0;c<3;c++){g.fillStyle='#3a4a5a';g.fillRect(14+c*38,16+r*40,22,26);g.fillStyle='#8aa8c0';g.fillRect(16+c*38,18+r*40,18,10)}});facT.wrapS=facT.wrapT=THREE.RepeatWrapping;
  const PAST=[0xe8c9a0,0xd9a89a,0xc9d4a8,0xa8c4d9,0xe0d090,0xcaa8c8];
  for(let i=0;i<10;i++){const w=5.4+hash(i)*2,h=7+hash(i+3)*5;const tx=facT.clone();tx.needsUpdate=true;tx.repeat.set(Math.round(w/2.4),Math.round(h/4));const b=BX(w,h,5,M(PAST[i%6],{map:tx}),-27+i*6.1,h/2,-17.4);BX(w+.4,.4,5.4,M(0x8a4a3a),b.position.x,h+.2,-17.4)}
  for(let i=0;i<4;i++){[-1,1].forEach(s=>{const b=BX(4,5+hash(i+9)*3,5.4,M(PAST[(i+s+2)%6],{map:facT}),s*(29.5),(5+hash(i+9)*3)/2,-9+i*7)})}
  /* 대성당 */
  {const g=new THREE.Group();g.position.set(-17,0,-14.6);scene.add(g);BX(10,8,6,M(0xcfc6b4),0,4,0,g);BX(2.4,13,2.4,M(0xc4baa6),-3.6,6.5,3.2,g);BX(2.4,13,2.4,M(0xc4baa6),3.6,6.5,3.2,g);[-3.6,3.6].forEach(x=>{const c=CY(0,1.7,3,M(0x4a5a6a),x,14.5,3.2,g,4);c.rotation.y=.78});BX(10.4,.5,6.4,M(0x6a4a3a),0,8.2,0,g);const rose=new THREE.Mesh(new THREE.CircleGeometry(1.5,24),MB(0x6a8ac8));rose.position.set(0,5.2,3.02);g.add(rose);const ring=new THREE.Mesh(new THREE.RingGeometry(1.5,1.8,24),MB(0xb89a5a));ring.position.set(0,5.2,3.03);g.add(ring);BX(2.2,3.2,.2,M(0x4a2a1a),0,1.6,3.05,g)}
  /* 시계탑 */
  {const g=new THREE.Group();g.position.set(7,0,-12);scene.add(g);BX(2.4,9,2.4,M(0xd9c8a8),0,4.5,0,g);BX(3,.6,3,M(0x8a6a4a),0,9.2,0,g);CY(0,1.9,3,M(0x3a6a5a),0,10.8,0,g,4).rotation.y=.78;const ft=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#f4ecd8';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.strokeStyle='#4a3a2a';c.lineWidth=5;c.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;c.beginPath();c.moveTo(64+Math.sin(a)*48,64-Math.cos(a)*48);c.lineTo(64+Math.sin(a)*56,64-Math.cos(a)*56);c.stroke()}c.lineWidth=6;c.beginPath();c.moveTo(64,64);c.lineTo(64,24);c.stroke();c.beginPath();c.moveTo(64,64);c.lineTo(90,76);c.stroke()});const fc=new THREE.Mesh(new THREE.CircleGeometry(1.0,24),MB(0xffffff,{map:ft}));fc.position.set(0,7.2,1.22);g.add(fc)}
  /* 분수 */
  const spouts=[];
  function mkFountain(x,z,r){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(r,r+.1,.55,M(0xbfb8a8),0,.28,0,g,24);const w=CY(r-.25,r-.25,.04,new THREE.MeshLambertMaterial({color:0x5ab4e8,transparent:true,opacity:.85,emissive:0x1a4a6a}),0,.6,0,g,24);CY(.3,.4,1.5,M(0xcfc8b8),0,1.1,0,g,10);CY(.9,.4,.3,M(0xcfc8b8),0,1.9,0,g,16);for(let i=0;i<14;i++){const s=SP(.09,MB(0xcfeeff),0,2,0,g);spouts.push({m:s,a:i/14*6.283,ph:i*.4,r:rnd(.2,.8)})}return g}
  mkFountain(-8,8,2);
  /* 전망대 */
  {const g=new THREE.Group();g.position.set(22,0,11.5);scene.add(g);for(let i=0;i<4;i++){const a=i*1.571+.78;CY(.12,.12,8,M(0x8a8a90),Math.cos(a)*.9,4,Math.sin(a)*.9,g,6)}CY(2.2,2.2,.35,M(0xa8a098),0,8.1,0,g,20);CY(2.1,2.1,.9,new THREE.MeshLambertMaterial({color:0xa8d4e8,transparent:true,opacity:.35}),0,8.7,0,g,20);CY(2.3,2.3,.1,M(0x5a5a62),0,9.2,0,g,20);CY(1.3,1.3,.3,M(0xc8c0a8),0,.15,0,g,16)}
  /* 노점 · 카트 */
  const AWN=[0xe74c3c,0xf1c40f,0x3498db,0x2ecc71,0xe67e22,0x9b59b6];
  function mkStall(x,z,dirx,ci){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);BX(1.5,.9,1.4,M(0x8a6a4a),0,.45,0,g);BX(1.6,.06,1.5,M(0xe8dcc0),0,.93,0,g);for(let k=0;k<5;k++)BX(.2,.18,.2,M(AWN[(ci+k)%6]),(k-2)*.3,1.05,0,g);const aw=BX(1.1,.07,1.6,new THREE.MeshLambertMaterial({color:AWN[ci%6]}),-dirx*.2,1.9,0,g);aw.rotation.z=dirx*.25;BX(.06,1.9,.06,M(0x6a4a2a),dirx*.8,.95,.7,g);BX(.06,1.9,.06,M(0x6a4a2a),dirx*.8,.95,-.7,g)}
  [-7.2,-5.6,-4.0].forEach((z,i)=>{mkStall(4.35,z,-1,i);mkStall(9.05,z,1,i+3)});
  function mkCart(x,z,c){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);BX(1.3,.7,.9,M(c),0,.7,0,g);const aw=BX(1.6,.08,1.2,M(0xffffff),0,1.8,0,g);BX(.06,1.1,.06,M(0x777777),.6,1.2,.4,g);BX(.06,1.1,.06,M(0x777777),-.6,1.2,.4,g);SP(.25,M(0xff9ac8),-.3,1.25,0,g);SP(.25,M(0xfff0a0),.3,1.25,0,g);[-.5,.5].forEach(x=>CY(.22,.22,.1,M(0x333333),x,.25,.5,g,10).rotation.x=Math.PI/2)}
  mkCart(-12.5,3.4,0xe8a0b8);mkCart(12.5,8.8,0xf0c060);mkCart(19,-3.5,0x7ac0e0);mkCart(0,10.5,0xe8a0b8);
  function mkStatue(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);BX(1,.9,1,M(0xb8b0a0),0,.45,0,g);CY(.22,.3,1.2,M(0x6a7a5a),0,1.5,0,g,8);SP(.22,M(0x6a7a5a),0,2.25,0,g)}
  [[-6.5,-9],[10.5,10],[16.5,-9.5]].forEach(p=>mkStatue(p[0],p[1]));
  CIRCS.slice(10).forEach(c=>{const g=new THREE.Group();g.position.set(c[0],0,c[1]);scene.add(g);CY(.14,.18,1.3,M(0x6a4a2a),0,.65,0,g,6);SP(.9,M(0x4a9a4a),0,1.8,0,g)});
  /* 버스 (최종 탑승구 · 출발 버스) */
  function mkBus(x,z,rot){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot||0;scene.add(g);BX(4.5,2.3,3,M(0xf4f4f0),0,1.4,0,g);BX(4.52,.7,3.02,M(0x2a8ac0),0,.65,0,g);BX(4.2,.9,3.06,M(0x2a3a4a),0,1.9,0,g);[-1.4,1.4].forEach(a=>[-1.5,1.5].forEach(b=>CY(.4,.4,.3,M(0x222222),a,.4,b,g,12).rotation.x=Math.PI/2));return g}
  const busG=mkBus(23.25,-9.5,0);const busDoor=BX(.1,1.6,1.1,M(0x3a8ac8),-2.28,1.3,0,busG);busDoor.visible=false;
  mkBus(-27,11,Math.PI/2);

  /* ---- 구역(포토존) ---- */
  const zoneG=[...LM,GATE].map((z,i)=>{const g=new THREE.Group();g.position.set(z.x,0,z.z);scene.add(g);const ring=new THREE.Mesh(new THREE.RingGeometry(z.r-.28,z.r,64),MA(0xffd447,.85));ring.rotation.x=-Math.PI/2;ring.position.y=.09;g.add(ring);const fill=new THREE.Mesh(new THREE.CircleGeometry(z.r,48),MA(0xffd447,.14));fill.rotation.x=-Math.PI/2;fill.position.y=.08;g.add(fill);const pil=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,16,8),MA(0xffe27a,.22));pil.position.y=8;g.add(pil);
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(5,1),new THREE.MeshBasicMaterial({map:canvasTex(320,64,(c,w,h)=>{c.fillStyle='rgba(60,36,6,.88)';c.fillRect(0,0,w,h);c.strokeStyle='#ffd447';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#ffe27a';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText((i<4?'📸 ':'🚌 ')+z.n,w/2,43)}),transparent:true}));lab.position.y=3.3;g.add(lab);g.userData={ring,fill,pil,lab};g.visible=false;return g});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  function mkPer(o,h,hat,hatc,extra){let p=person(o);if(!p){const g=new THREE.Group();BX(.6,1,.4,M(o.outfit&&o.outfit.top||0xdd8844),0,.9,0,g);BX(.45,.45,.45,M(o.skin||0xffdcc0),0,1.65,0,g);p={g}}
    const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y),top=hb.max.y,u=H/1.8;
    if(hat!=null){const hc=hatc||0xe74c3c;if(hat===0){CY(.2*u,.22*u,.13*u,M(hc),0,top-.02*u,0,p.g,12);BX(.3*u,.03*u,.2*u,M(hc),0,top-.05*u,.2*u,p.g)}else if(hat===1){CY(.17*u,.19*u,.14*u,M(hc),0,top,0,p.g,12);CY(.46*u,.46*u,.03*u,M(0xf0dca0),0,top-.06*u,0,p.g,16)}else if(hat===2){const b=SP(.24*u,M(hc),0,top-.02*u,0,p.g);b.scale.y=.45}else{BX(.34*u,.1*u,.26*u,M(0x1a1a1a),0,top,0,p.g);BX(.5*u,.03*u,.4*u,M(0x1a1a1a),0,top-.05*u,0,p.g)}}
    if(extra==='cam'){BX(.17*u,.12*u,.1*u,M(0x222222),.24*u,top*.58,.2*u,p.g);SP(.05*u,MB(0x9ad8ff),.24*u,top*.58,.27*u,p.g)}
    if(extra==='bag'){BX(.3*u,.36*u,.16*u,M(hatc||0x9b59b6),0,top*.62,-.22*u,p.g)}
    if(extra==='mask'){BX(.3*u,.07*u,.05*u,M(0x111111),0,top*.9,.2*u,p.g)}
    p.g.scale.multiplyScalar(h/H);p.H=h;return p}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const mkRing=(c,r)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r*.78,r,28),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.1;scene.add(m);return m};

  /* 주인공 */
  let meP=person({male,age:Math.max(24,Math.min(45,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'여행 가이드',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP)meP=mkPer({outfit:{top:0xff9a1a}},1.55,0,0xff7a1a);
  else{const hb=new THREE.Box3().setFromObject(meP.g),H=Math.max(1.2,hb.max.y-hb.min.y),u=H/1.8,top=hb.max.y;CY(.2*u,.22*u,.13*u,M(0xff7a1a),0,top-.02*u,0,meP.g,12);BX(.3*u,.03*u,.2*u,M(0xff7a1a),0,top-.05*u,.2*u,meP.g);meP.g.scale.multiplyScalar(1.55/H)}
  const gG=new THREE.Group();scene.add(gG);gG.add(meP.g);
  const flagG=new THREE.Group();flagG.position.set(.5,0,.1);gG.add(flagG);CY(.03,.03,2.9,M(0x8a6a4a),0,1.45,0,flagG,6);SP(.06,M(0xffd447),0,2.95,0,flagG,6);
  const cloth=new THREE.Group();cloth.position.set(0,2.55,0);flagG.add(cloth);const clm=BX(.95,.6,.03,M(0xff7a2a),.48,0,0,cloth);BX(.95,.14,.035,M(0xffffff),.48,.1,0,cloth);BX(.95,.1,.035,M(0x2a7ad0),.48,-.16,0,cloth);
  const gRing=mkRing(0xffd447,.7);
  const wRing=new THREE.Mesh(new THREE.RingGeometry(.96,1,64),MA(0xffffff,.8));wRing.rotation.x=-Math.PI/2;wRing.position.y=.2;wRing.visible=false;scene.add(wRing);

  /* 관광객 8명 */
  const TOUR=[];
  {const OC=[0xe74c3c,0x3498db,0x2ecc71,0xf39c12,0x9b59b6,0x1abc9c,0xe67e22,0xec407a],BT=[0x3a4a6a,0x5a4a3a,0x2a2a3a,0x4a5a4a];
    for(let i=0;i<NT;i++){const p=mkPer({male:i%2===0,age:24+i*4,skin:[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a72][i%4],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a][i%4],outfit:{top:OC[i],jacket:null,tie:null,ribbon:null,bottom:BT[i%4],shoe:0x3a3a3a,skirt:i%3===1}},1.4,i%4,OC[(i+3)%8],i%2?'cam':'bag');scene.add(p.g);
      const ring=mkRing(RINGC[TYPES[i]],.62);
      TOUR.push({id:i,type:TYPES[i],p,g:p.g,x:0,z:0,hd:0,s:0,state:'follow',gauge:0,imm:0,ring,ph:rnd(0,6),pt:0,tx:0,tz:0,px:0,pz:0,att:null,shock:0,rv:-1,vis:true,fl:0,sx:0,sz:0,spd:0})}}
  /* 라이벌 투어 */
  const RVL=RIV.map((r,ri)=>{const path=r.path,segs=[];let L=0;for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],l=hyp(b[0]-a[0],b[1]-a[1]);segs.push([a,b,l,L]);L+=l}
    const mem=[];for(let k=0;k<r.n;k++){const p=mkPer({male:(k+ri)%2===0,...(k===0?{costume:'여행 가이드',noProp:true,swap:{[0x2ab098]:r.col}}:{}),age:30+k*3,skin:[0xffdcc0,0xf6cfa8,0xeab88f][k%3],hair:[0x2a1d14,0x5a3a1a,0x8a6a3a][k%3],outfit:{top:k===0?r.col:[0xdddddd,0xccaa88,0x88aacc,0xaacc88][k%4],jacket:null,tie:null,ribbon:null,bottom:0x3a3a4a,shoe:0x333333,skirt:false}},1.4,k===0?null:(k+ri)%3,[0xdddddd,0xcc8844][k%2],k%2?'bag':'cam');scene.add(p.g);mem.push({p,x:0,z:0,hd:0,ph:rnd(0,6),spd:0})}
    const fg=new THREE.Group();CY(.03,.03,2.9,M(0x8a6a4a),0,1.45,0,fg,6);BX(.9,.55,.03,M(r.col),.46,2.5,0,fg);mem[0].p.g.add(fg);fg.position.set(.5/1.0*.0+.4,0,.1);
    return {...r,segs,L,u:rnd(0,L),mem,att:[],cd:0,ri}});
  function loopPos(rv,u){u=((u%rv.L)+rv.L)%rv.L;for(const s of rv.segs){if(u<=s[3]+s[2]){const f=(u-s[3])/s[2];return[s[0][0]+(s[1][0]-s[0][0])*f,s[0][1]+(s[1][1]-s[0][1])*f,Math.atan2(s[1][0]-s[0][0],s[1][1]-s[0][1])]}}return[rv.segs[0][0][0],rv.segs[0][0][1],0]}
  /* 행인 (인파) */
  const PED=PEDS.map((d,i)=>{const p=mkPer({male:i%2===1,age:20+i*4,skin:[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a72][i%4],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0xb8a070][i%4],outfit:{top:[0x8a9ab0,0xb09a8a,0x9ab08a,0xb08aa0,0xc8c8c8][i%5],jacket:null,tie:null,ribbon:null,bottom:0x3a3a4a,shoe:0x333333,skirt:i%3===2}},1.45,i%3===0?2:null,0x886a4a,i%2?'bag':null);scene.add(p.g);return{p,x0:d[0],z0:d[1],x1:d[2],z1:d[3],u:rnd(0,1),dir:1,L:hyp(d[2]-d[0],d[3]-d[1]),sp:rnd(1.1,1.7),x:d[0],z:d[1],hd:0,ph:rnd(0,6)}});
  /* 호객꾼 */
  const HAWK=HAWKSP.map((h,i)=>{const p=mkPer({male:true,age:36,skin:0xeab88f,hair:0x1a1a1a,outfit:{top:0xff8a1a,jacket:null,tie:null,ribbon:null,bottom:0x2a2a2a,shoe:0x222222,skirt:false}},1.5,3,0x222222);scene.add(p.g);const ring=mkRing(0xff8a1a,.9);return{p,ring,hx:h[0],hz:h[1],x:h[0],z:h[1],hd:0,mode:'idle',t:0,ph:rnd(0,6)}});
  /* 소매치기 2인조 */
  function mkBad(top,mask){const p=mkPer({male:true,age:30,skin:0xeab88f,hair:0x111111,outfit:{top,jacket:null,tie:null,ribbon:null,bottom:0x111111,shoe:0x111111,skirt:false}},1.45,3,0x1a1a1a,mask?'mask':null);p.g.visible=false;scene.add(p.g);const ring=mkRing(0xff2a2a,.8);ring.visible=false;return{p,ring,x:0,z:0,hd:0,mode:'off',ph:0}}
  const THF=mkBad(0x1a1a22,true),BLK=mkBad(0x5a1a1a,false);
  const redLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,1)]),new THREE.LineBasicMaterial({color:0xff3a2a,transparent:true,opacity:.9}));redLine.visible=false;scene.add(redLine);
  /* 트램 */
  function mkTram(len){const g=new THREE.Group();scene.add(g);BX(len*2,1.7,2.2,M(0xf4eedd),0,1.3,0,g);BX(len*2+.02,.5,2.22,M(0xc83a2a),0,.65,0,g);BX(len*2-.8,.6,2.26,M(0x2a3a4a),0,1.7,0,g);BX(len*2-1,.15,2.1,M(0x666a70),0,2.25,0,g);BX(.1,.35,.4,M(0x333333),0,2.5,0,g);[-1,1].forEach(s=>{SP(.18,MB(0xfff2b0),s*len,1.0,.6,g);SP(.18,MB(0xfff2b0),s*len,1.0,-.6,g)});return g}
  const TM=[{ax:'x',len:4.6,hw:1.15,sp:9.5,st:'wait',t:rnd(5,7),p:0,dir:1,hit:new Set(),g:mkTram(4.6),c:0},{ax:'z',len:3.4,hw:1.15,sp:8,st:'wait',t:rnd(9,12),p:0,dir:1,hit:new Set(),g:mkTram(3.4),c:13.5}];
  TM[1].g.rotation.y=Math.PI/2;
  /* 효과 */
  const fx=[];const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.12),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,4),vz:rnd(-1,1)*(sp||3),life:rnd(.6,1.3),g:1})}};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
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
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?72:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:START.x,z:START.z,vx:0,vz:0,hd:Math.PI/2,stun:0,whisT:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const DBG={noTram:false,noThief:false,noRival:false,noHawk:false,noTempt:false};
  let state='ready',clock=0,mist=0,trust=100,thefts=0,accid=0,mixes=0,tangles=0,lmI=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,camX=0,camZ=0;
  let whCD=0,wrT=0,shootT=0,boardT=0,failT=0,tangCD=0,pairT=12,pairOn=false,stealT=0,tgt=null,shotN=0,spokeN=0,dingT=0,hintT=0,doorShut=false;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📢<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#3a2408cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win'||state==='board')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a2408cc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a2408cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 충돌 ---- */
  function pushOut(o,r){for(const c of CIRCS){const dx=o.x-c[0],dz=o.z-c[1],d=hyp(dx,dz),m=c[2]+r;if(d<m&&d>1e-4){o.x=c[0]+dx/d*m;o.z=c[1]+dz/d*m}}
    for(const b of BOXES){const cx=clamp(o.x,b[0],b[1]),cz=clamp(o.z,b[2],b[3]),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else o.x=b[0]-r}}
    o.x=clamp(o.x,X0+r,X1-r);o.z=clamp(o.z,Z0+r,Z1-r)}
  function walkTo(o,tx,tz,sp,dt,r){let dx=tx-o.x,dz=tz-o.z,d=hyp(dx,dz)||1;let ux=dx/d,uz=dz/d,ax=0,az=0;const near=(cx,cz,R)=>{const ex=o.x-cx,ez=o.z-cz,e=hyp(ex,ez);const m=R+r+1.5;if(e<m&&e>1e-4){const w=1-(e-R-r)/1.5,awx=ex/e,awz=ez/e;let tx2=-awz,tz2=awx;if(tx2*ux+tz2*uz<0){tx2=-tx2;tz2=-tz2}const ww=Math.max(0,Math.min(1.2,w));ax+=(tx2*1.6+awx*.5)*ww;az+=(tz2*1.6+awz*.5)*ww}};
    for(const c of CIRCS)near(c[0],c[1],c[2]);for(const b of BOXES)near(clamp(o.x,b[0],b[1]),clamp(o.z,b[2],b[3]),0);
    ax+=Math.max(0,1-(o.x-X0)/2)*1.2-Math.max(0,1-(X1-o.x)/2)*1.2;az+=Math.max(0,1-(o.z-Z0)/2)*1.2-Math.max(0,1-(Z1-o.z)/2)*1.6;let vx=ux+ax,vz=uz+az;const l=hyp(vx,vz)||1;o.x+=vx/l*sp*dt;o.z+=vz/l*sp*dt;pushOut(o,r);return Math.atan2(vx,vz)}
  /* ---- 발자취 ---- */
  let TX=[],TZ=[],TA=[],HH=0,lastX=0,lastZ=0;
  function trailReset(){TX=[];TZ=[];TA=[];const n=Math.ceil(13/.12);for(let i=0;i<=n;i++){TX.push(START.x-13+i*.12);TZ.push(START.z);TA.push(i*.12)}lastX=TX[n];lastZ=TZ[n];HH=TA[n];P.x=lastX;P.z=lastZ}
  function trailPush(){const d=hyp(P.x-lastX,P.z-lastZ);if(d>=.12){TX.push(P.x);TZ.push(P.z);TA.push(TA[TA.length-1]+d);lastX=P.x;lastZ=P.z;if(TA.length>7000){TX.splice(0,2500);TZ.splice(0,2500);TA.splice(0,2500)}}HH=TA[TA.length-1]+hyp(P.x-lastX,P.z-lastZ)}
  function trailAt(s){if(s<=TA[0])return[TX[0],TZ[0]];if(s>=HH)return[P.x,P.z];let lo=0,hi=TA.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(TA[m]<=s)lo=m;else hi=m}const f=(s-TA[lo])/Math.max(1e-6,TA[hi]-TA[lo]);return[TX[lo]+(TX[hi]-TX[lo])*f,TZ[lo]+(TZ[hi]-TZ[lo])*f]}

  /* ---- 규칙 ---- */
  const spd=()=>hyp(P.vx,P.vz);
  const isStray=t=>t.state==='shop'||t.state==='rival'||t.state==='dazed';
  const strays=()=>TOUR.filter(isStray).length;
  function hurt(n,why,kind){mist++;trust=Math.max(0,trust-n);fadeDmg=.6;shake=.3;sndHit();if(kind==='theft')thefts++;else if(kind==='tram')accid++;else if(kind==='mix')mixes++;else tangles++;say(why,2.6);if(trust<=0)fail('신뢰도 0% — 클레임 폭주!')}
  function fail(why){if(state==='fail'||state==='win'||state==='board')return;state='fail';sndHit();setTimeout(()=>{overlay(`<h2>📢 투어 중단…</h2><p>${why}</p><p class="keys">관광객 8명 모두를 지키는 인솔을 다시 도전해 보세요.<br>랜드마크 ${lmI}/4 · 실수 ${mist}번</p>`,'↻ 다시 도전',()=>startGame())},1400)}
  function recallAll(){let n=0;TOUR.forEach(t=>{if((isStray(t)||t.state==='pose')&&hyp(t.x-P.x,t.z-P.z)<WR){if(t.state==='rival'){const rv=RVL[t.rv];if(rv)rv.att=rv.att.filter(a=>a!==t)}t.state='return';t.imm=8;t.gauge=0;t.att=null;t.rv=-1;n++}});return n}
  function whistle(){if(whCD>0){say('휘슬 재정비 중…',.6);return}whCD=1.5;wrT=.55;P.whisT=.5;sndWhistle();let n=recallAll();if(n)sndRecall();
    if(THF.mode==='sneak'&&hyp(THF.x-P.x,THF.z-P.z)<WR){THF.mode='flee';n++;shout('🚨 소매치기 퇴치!',1.2)}
    if(BLK.mode==='block'&&hyp(BLK.x-P.x,BLK.z-P.z)<WR){BLK.mode='flee';n++}
    HAWK.forEach(h=>{if(h.mode!=='flee'&&h.mode!=='gone'&&hyp(h.x-P.x,h.z-P.z)<WR){h.mode='flee';h.t=0;n++}});
    if(n)say(n+'명을 정리했다! 휘슬 쿨타임…',1.4);else say('📢 호루라기! (주변에 대상이 없다)',1.1)}
  const zoneNow=()=>lmI<4?LM[lmI]:state==='play'||state==='shoot'?GATE:null;
  function zoneCount(z){let n=0;TOUR.forEach(t=>{if(!isStray(t)&&hyp(t.x-z.x,t.z-z.z)<z.r)n++});return n}
  function kdown(){if(state!=='play')return;const z=zoneNow();if(z){const inn=hyp(P.x-z.x,P.z-z.z)<z.r-.3,c=zoneCount(z);if(inn&&spd()<1.8&&c===NT&&P.stun<=0){if(lmI<4)startShoot();else startBoard();return}if(inn&&spd()<1.8&&c<NT)say('아직 '+(NT-c)+'명이 포토존 밖이에요! 모두 모아 주세요',2)}whistle()}
  function startShoot(){state='shoot';shootT=2.8;shotN=0;sndWhistle();say('모두 모였어요! '+LM[lmI].n+' — 해설 시작 🎤',2.6)}
  function finishShoot(){const L=LM[lmI];lmI++;trust=Math.min(100,trust+8);flashA=.5;sndDing();spk(L.x,1.5,L.z,26,[0xffd447,0xffffff,0xff9a6a],5);shout('📸 '+L.n+' 완료! ('+lmI+'/4)',2.2);say(LMDESC[lmI-1]+' — 해설 완료! 신뢰도 +8',3.4);state='play';if(lmI>=4)say('모든 랜드마크 완료! 투어 버스 탑승구에서 8명을 모아 K!',4)}
  function startBoard(){state='board';boardT=0;doorShut=false;TOUR.forEach(t=>{if(t.state==='pose')t.state='follow'});shout('🚌 탑승 시작!',1.8)}
  function win(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f),tips=Math.round(trust*1200+(f===0?50000:0));
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,thefts,accidents:accid,mixes,tangles,trust:Math.round(trust),time:Math.round(clock)}};sndWin();flashA=1;shout('🎉 8명 전원 탑승 완료!',3.2);
    for(let i=0;i<5;i++)setTimeout(()=>spk(DOOR.x+rnd(-3,3),3,DOOR.z+rnd(-2,2),30,[0xffd447,0xffe27a,0xffffff],6),i*300);
    setTimeout(()=>{overlay(`<h2>${g==='S'?'🏆 전설의 S급 퍼펙트 가이드!':'🧳 투어 종료!'}</h2><p>대성당 · 고대 분수 · 시계탑 · 전망대를 돌고 관광객 8명 전원을 투어 버스에 태웠다. 박수갈채!</p><div class="rep"><b>투어 만족도 보고서</b><br>투어 신뢰도 ${Math.round(trust)}%<br>소매치기 피해 ${thefts} · 트램 사고 ${accid} · 라이벌과 뒤섞임 ${mixes} · 대열 엉킴 ${tangles}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초 · 팁 ₩${tips.toLocaleString()}</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},3400)}
  function startGame(){mist=0;trust=100;thefts=0;accid=0;mixes=0;tangles=0;lmI=0;clock=0;end=null;whCD=0;wrT=0;shootT=0;boardT=0;failT=0;tangCD=0;pairT=12;pairOn=false;stealT=0;doorShut=false;spokeN=0;
    P.x=START.x;P.z=START.z;P.vx=P.vz=0;P.hd=Math.PI/2;P.stun=0;trailReset();
    TOUR.forEach((t,i)=>{t.state='follow';t.gauge=0;t.imm=3;t.att=null;t.rv=-1;t.pt=0;t.shock=0;t.vis=true;t.g.visible=true;t.s=HH-(i+1)*GAP;const q=trailAt(t.s);t.x=q[0];t.z=q[1];t.hd=Math.PI/2});
    TM.forEach((m,i)=>{m.st='wait';m.t=rnd(7,10)+i*3;m.dir=1;m.hit.clear()});
    RVL.forEach(r=>{r.u=rnd(0,r.L);r.att=[];r.cd=0});
    HAWK.forEach(h=>{h.mode='idle';h.x=h.hx;h.z=h.hz;h.t=0;h.p.g.visible=true});
    THF.mode='off';BLK.mode='off';THF.p.g.visible=BLK.p.g.visible=false;THF.ring.visible=BLK.ring.visible=false;redLine.visible=false;
    busG.position.x=23.25;busDoor.visible=false;
    fx.splice(0).forEach(f=>scene.remove(f.m));state='count';count=3;say('🚩 8명을 한 명도 잃지 말고 4곳을 돌아라! 깃발을 따라 줄지어 걷는다',3)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    whCD=Math.max(0,whCD-dt);wrT=Math.max(0,wrT-dt);P.stun=Math.max(0,P.stun-dt);P.whisT=Math.max(0,P.whisT-dt);tangCD=Math.max(0,tangCD-dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(400,400,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('🚩 투어 출발!',1);say('WASD 인솔 · K 호루라기. 이상한 행동을 하는 관광객을 눈여겨봐요',3.6)}}
    const live=state==='play'||state==='shoot'||state==='board';
    if(live){clock+=dt;stepTrams(dt);stepRivals(dt);stepPeds(dt);stepHawks(dt);stepThief(dt)}
    if(state==='play'||state==='shoot'){stepGuide(dt);trailPush();stepTour(dt);checkHazards(dt);stepFail(dt)}
    if(state==='shoot'){shootT-=dt;if(shootT>1.4&&shotN<1){shotN=1;sndShutter(1);flashA=.35}if(shootT>.7&&shootT<1.2&&shotN<2){shotN=2;sndShutter(1);flashA=.35}if(shootT<.3&&shotN<3){shotN=3;sndShutter(1);flashA=.5}if(shootT<=0)finishShoot()}
    if(state==='board')stepBoard(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=9*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    music(dt);
  }
  /* 가이드 */
  function stepGuide(dt){
    const [ix,iz,L]=inDir();let mx=P.stun>0||state==='shoot'?0:5.4;
    for(const h of HAWK)if(h.mode==='chase'&&hyp(P.x-h.x,P.z-h.z)<1.8)mx*=.45;
    for(const q of PED)if(hyp(P.x-q.x,P.z-q.z)<1.0)mx*=.6;
    P.vx+=(ix*mx-P.vx)*Math.min(1,dt*7);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*7);
    if(L>.15&&mx>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-9*dt,9*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;pushOut(P,GR);
    for(const h of HAWK)if(h.mode==='chase'||h.mode==='idle'){const dx=P.x-h.x,dz=P.z-h.z,d=hyp(dx,dz);if(d<1.25&&d>1e-4){P.x=h.x+dx/d*1.25;P.z=h.z+dz/d*1.25}}
    if(BLK.mode==='block'){const dx=P.x-BLK.x,dz=P.z-BLK.z,d=hyp(dx,dz);if(d<1.2&&d>1e-4){P.x=BLK.x+dx/d*1.2;P.z=BLK.z+dz/d*1.2}}
    for(const q of PED){const dx=P.x-q.x,dz=P.z-q.z,d=hyp(dx,dz);if(d<.95&&d>1e-4){P.x=q.x+dx/d*.95;P.z=q.z+dz/d*.95}}
    pushOut(P,GR)}
  /* 관광객 */
  function stepTour(dt){
    const line=TOUR.filter(t=>t.state==='follow'||t.state==='pose'||t.state==='return').sort((a,b)=>a.id-b.id);
    const z=zoneNow(),inZone=z&&hyp(P.x-z.x,P.z-z.z)<z.r;
    line.forEach((t,i)=>{const tg=HH-(i+1)*GAP,prevS=i?line[i-1].s:HH,lim=Math.min(tg,prevS-GAP*.85);
      if(t.state==='follow'){if(t.s<lim)t.s=Math.min(lim,t.s+9*dt)}else if(t.state==='return'){t.s=lim}t.lim=lim});
    TOUR.forEach(t=>{t.imm=Math.max(0,t.imm-dt);t.shock=Math.max(0,t.shock-dt);const ox=t.x,oz=t.z;
      if(t.state==='follow'){
        const b=trailAt(t.s);let bx=b[0],bz=b[1],att=null,rate=0;
        if(t.imm<=0&&state==='play'&&!DBG.noTempt){
          if(t.type==='shop'){let bd=2.8;for(const s of SHOPS){const d=hyp(t.x-s[0],t.z-s[1]);if(d<bd){bd=d;att={x:s[0],z:s[1]}}}rate=.42}
          else if(t.type==='photo'){let bd=1e9;for(const p of POIS){const d=hyp(t.x-p[0],t.z-p[1]);if(d<p[2]&&d<bd){bd=d;att={x:p[0],z:p[1]}}}rate=.36}
          else{let bd=5.5;RVL.forEach(r=>r.mem.forEach(m=>{const d=hyp(t.x-m.x,t.z-m.z);if(d<bd){bd=d;att={x:m.x,z:m.z,rv:r.ri}}}));rate=.55}}
        if(att){t.gauge=Math.min(1,t.gauge+rate*[1.15,1,.85][t.id%3]*dt*(inZone&&spd()<2?.35:1));t.att=att}else{t.gauge=Math.max(0,t.gauge-.5*dt);if(t.gauge<=0)t.att=null}
        if(t.att&&t.gauge>.12){const dx=t.att.x-bx,dz=t.att.z-bz,d=hyp(dx,dz)||1,k=Math.min(1.4,t.gauge*1.6);bx+=dx/d*k;bz+=dz/d*k}
        t.x=bx;t.z=bz;pushOut(t,.35);
        if(t.gauge>=1&&t.att){
          if(t.type==='shop'){t.state='shop';t.tx=t.att.x;t.tz=t.att.z;sndCash(clamp(1-hyp(t.x-P.x,t.z-P.z)/22,.15,1))}
          else if(t.type==='photo'){t.state='pose';t.pt=3.8;t.px=t.x;t.pz=t.z;t.fl=0;sndShutter(clamp(1-hyp(t.x-P.x,t.z-P.z)/22,.15,1))}
          else{const rv=RVL[t.att.rv];if(rv&&rv.att.length<3){t.state='rival';t.rv=rv.ri;rv.att.push(t);tone(300,220,.35,'triangle',.08)}else t.gauge=0}
          t.att=null}}
      else if(t.state==='pose'){t.x=t.px;t.z=t.pz;t.pt-=dt;t.fl-=dt;if(t.fl<=0){t.fl=.75;spk(t.x,1.6,t.z,3,[0xffffff,0xfff2a0],1.5);if(hyp(t.x-P.x,t.z-P.z)<18)sndShutter(.5)}if(t.pt<=0){t.state='follow';t.imm=9;t.gauge=0}}
      else if(t.state==='shop'){const dx=t.tx-t.x,dz=t.tz-t.z,d=hyp(dx,dz);if(d>.7){walkTo(t,t.tx,t.tz,3.6,dt,.35)}}
      else if(t.state==='return'){const b=trailAt(t.lim!=null?t.lim:HH-GAP),dx=b[0]-t.x,dz=b[1]-t.z,d=hyp(dx,dz);if(d<.7){t.state='follow';t.s=t.lim;t.imm=Math.max(t.imm,8)}else{walkTo(t,b[0],b[1],7.2,dt,.35)}}
      const mv=hyp(t.x-ox,t.z-oz);t.spd=dt>0?mv/dt:0;if(mv>.002&&t.state!=='pose')t.hd=Math.atan2(t.x-ox,t.z-oz);
      if((t.state==='follow')&&t.att&&t.gauge>.35)t.hd=Math.atan2(t.att.x-t.x,t.att.z-t.z);
      if(t.state==='shop'&&hyp(t.tx-t.x,t.tz-t.z)<=.7)t.hd=Math.atan2(t.tx-t.x,t.tz-t.z)||t.hd})}
  /* 위험 판정 */
  function checkHazards(dt){
    /* 자기 꼬리와 충돌 */
    if(tangCD<=0&&P.stun<=0&&state==='play'){const line=TOUR.filter(t=>t.state==='follow').sort((a,b)=>a.id-b.id);for(let i=3;i<line.length;i++){const t=line[i];if(hyp(P.x-t.x,P.z-t.z)<.55){tangCD=2;P.stun=.5;P.vx*=-.3;P.vz*=-.3;t.shock=1.2;hurt(5,'급유턴! 선두가 자기 꼬리에 걸려 대열이 엉켰다 (신뢰도 -5)','tangle');break}}}
    /* 라이벌과 부딪힘 */
    if(!DBG.noRival)RVL.forEach(rv=>{rv.cd=Math.max(0,rv.cd-dt);if(rv.cd>0)return;for(const m of rv.mem){if(hyp(P.x-m.x,P.z-m.z)<.95){rv.cd=2.2;const dx=P.x-m.x,dz=P.z-m.z,d=hyp(dx,dz)||1;P.vx=dx/d*5;P.vz=dz/d*5;P.stun=.4;hurt(6,'깃발이 부딪혔다! 라이벌 투어 행렬과 충돌 (신뢰도 -6)','mix');return}
      for(const t of TOUR){if((t.state==='follow'||t.state==='return')&&hyp(t.x-m.x,t.z-m.z)<.85&&rv.att.length<3){rv.cd=2.2;t.state='rival';t.rv=rv.ri;rv.att.push(t);t.gauge=0;hurt(8,'라이벌 행렬과 뒤섞였다! 관광객이 남의 팀에 끌려갔다 (신뢰도 -8)','mix');return}}}});
    /* 트램 */
    TM.forEach(m=>{if(m.st!=='run'&&m.st!=='in'&&m.st!=='hold'&&m.st!=='out')return;const ph=(x,z,r)=>m.ax==='x'?Math.abs(x-m.p)<m.len+r&&Math.abs(z)<m.hw+r:Math.abs(z-m.p)<m.len+r&&Math.abs(x-m.c)<m.hw+r;
      TOUR.forEach(t=>{if(t.state==='rival'||t.state==='dazed'||m.hit.has(t.id))return;if(ph(t.x,t.z,.4)){m.hit.add(t.id);t.state='dazed';t.att=null;if(m.ax==='x')t.z+=(t.z>=0?1:-1)*2.4;else t.x+=(t.x>=m.c?1:-1)*2.4;pushOut(t,.35);hurt(18,'트램 사고! 꼬리가 선로에 남아 있었다 (신뢰도 -18)','tram');sndHorn();spk(t.x,1,t.z,12,[0xff6a4a,0xffd447],3)}});
      if(!m.hit.has('g')&&ph(P.x,P.z,GR)){m.hit.add('g');P.stun=.9;if(m.ax==='x')P.z+=(P.z>=0?1:-1)*2.6;else P.x+=(P.x>=m.c?1:-1)*2.6;pushOut(P,GR);hurt(10,'가이드가 트램에 부딪혔다! (신뢰도 -10)','tram')}})}
  function stepFail(dt){if(state!=='play')return;if(strays()>=3){failT+=dt;if(failT>7){fail('낙오 관광객이 3명 이상 — 클레임 폭주!');return}}else failT=Math.max(0,failT-dt*2)}
  /* 트램 */
  function stepTrams(dt){TM.forEach((m,i)=>{if(DBG.noTram){m.st='wait';m.t=5;return}
    if(m.st==='wait'){m.t-=dt;if(m.t<=0){m.st='warn';m.t=2.4;m.hit.clear();if(m.ax==='x'){m.p=m.dir>0?X0-m.len-2:X1+m.len+2}else m.p=Z0-m.len-2;sndHorn()}}
    else if(m.st==='warn'){m.t-=dt;m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bt=.38;sndBell(clamp(1-hyp(P.x-(m.ax==='x'?P.x:m.c),P.z-(m.ax==='x'?0:P.z))/22,.1,1))}if(m.t<=0)m.st=m.ax==='x'?'run':'in'}
    else if(m.st==='run'){m.p+=m.dir*m.sp*dt;if((m.dir>0&&m.p>X1+m.len+2)||(m.dir<0&&m.p<X0-m.len-2)){m.st='wait';m.t=rnd(6,9);m.dir=-m.dir}}
    else if(m.st==='in'){m.p+=m.sp*dt;if(m.p+m.len>=-3.3){m.p=-3.3-m.len;m.st='hold';m.t=1.2}}
    else if(m.st==='hold'){m.t-=dt;if(m.t<=0)m.st='out'}
    else if(m.st==='out'){m.p-=m.sp*dt;if(m.p<Z0-m.len-2){m.st='wait';m.t=rnd(8,12)}}})}
  /* 라이벌 투어 */
  function stepRivals(dt){RVL.forEach(rv=>{if(DBG.noRival){rv.mem.forEach(m=>m.p.g.visible=false);return}rv.mem.forEach(m=>m.p.g.visible=true);rv.u+=rv.sp*dt;rv.mem.forEach((m,k)=>{const q=loopPos(rv,rv.u-k*1.15);m.spd=rv.sp;m.x=q[0];m.z=q[1];m.hd=q[2]})})}
  function stepPeds(dt){PED.forEach(q=>{q.u+=q.dir*q.sp*dt/q.L;if(q.u>1){q.u=1;q.dir=-1}if(q.u<0){q.u=0;q.dir=1}q.x=q.x0+(q.x1-q.x0)*q.u;q.z=q.z0+(q.z1-q.z0)*q.u;q.hd=Math.atan2((q.x1-q.x0)*q.dir,(q.z1-q.z0)*q.dir)})}
  function stepHawks(dt){HAWK.forEach(h=>{if(DBG.noHawk){h.p.g.visible=false;h.mode='gone';return}const d=hyp(P.x-h.x,P.z-h.z);
    if(h.mode==='idle'){h.x=h.hx;h.z=h.hz;h.hd=Math.atan2(P.x-h.x,P.z-h.z);if(d<5.4&&state!=='shoot')h.mode='chase'}
    else if(h.mode==='chase'){if(d>1.3)walkTo(h,P.x,P.z,3.3,dt,.4);h.hd=Math.atan2(P.x-h.x,P.z-h.z);if(d>14)h.mode='idle'}
    else if(h.mode==='flee'){h.t+=dt;const dx=h.x-P.x,dz=h.z-P.z,dd=hyp(dx,dz)||1;h.x+=dx/dd*6*dt;h.z+=dz/dd*6*dt;h.hd=Math.atan2(dx,dz);if(h.t>2.6||dd>16){h.mode='gone';h.t=0;h.p.g.visible=false}}
    else if(h.mode==='gone'){h.t+=dt;if(h.t>15&&hyp(P.x-h.hx,P.z-h.hz)>10){h.mode='idle';h.x=h.hx;h.z=h.hz;h.p.g.visible=true}}})}
  /* 소매치기 2인조 */
  function stepThief(dt){
    if(DBG.noThief){THF.mode='off';BLK.mode='off';return}
    if(!pairOn&&state==='play'){pairT-=dt;if(pairT<=0)spawnPair()}
    if(!pairOn)return;
    if(THF.mode==='sneak'){if(!tgt||isStray(tgt))tgt=pickTarget();if(!tgt){THF.mode='flee';return}
      const dx=tgt.x-THF.x,dz=tgt.z-THF.z,d=hyp(dx,dz);THF.sk=(THF.sk||0)+dt;if(THF.sk>1.3){if((THF.d0||1e9)-d<.5)THF.det=1.8;THF.sk=0;THF.d0=d}if(THF.det>0){THF.det-=dt;THF.hd=walkTo(THF,THF.x*.4,THF.z*.4,3.9,dt,.4)}else if(d>.8){THF.hd=walkTo(THF,tgt.x,tgt.z,3.9,dt,.4)}
      if(d<1.0){stealT+=dt;if(stealT>1.0){stealT=0;doSteal()}}else stealT=Math.max(0,stealT-dt)}
    else if(THF.mode==='flee'){const dx=THF.x-P.x,dz=THF.z-P.z,d=hyp(dx,dz)||1;THF.x+=dx/d*6.5*dt;THF.z+=dz/d*6.5*dt;THF.hd=Math.atan2(dx,dz);if(d>20||THF.x<X0-1||THF.x>X1+1||THF.z<Z0-1||THF.z>Z1+1){THF.mode='off';THF.p.g.visible=false;THF.ring.visible=false}}
    if(BLK.mode==='block'){const hx=Math.sin(P.hd),hz=Math.cos(P.hd),tx=clamp(P.x+hx*4.2,X0+1,X1-1),tz=clamp(P.z+hz*4.2,Z0+1,Z1-1),dx=tx-BLK.x,dz=tz-BLK.z,d=hyp(dx,dz);if(d>.5){BLK.hd=walkTo(BLK,tx,tz,3.7,dt,.4)}else BLK.hd=Math.atan2(P.x-BLK.x,P.z-BLK.z)}
    else if(BLK.mode==='flee'){const dx=BLK.x-P.x,dz=BLK.z-P.z,d=hyp(dx,dz)||1;BLK.x+=dx/d*6.5*dt;BLK.z+=dz/d*6.5*dt;BLK.hd=Math.atan2(dx,dz);if(d>20||BLK.x<X0-1||BLK.x>X1+1||BLK.z<Z0-1||BLK.z>Z1+1){BLK.mode='off';BLK.p.g.visible=false;BLK.ring.visible=false}}
    if(THF.mode==='off'&&BLK.mode==='off'){pairOn=false;pairT=rnd(15,22)}}
  function pickTarget(){const line=TOUR.filter(t=>t.state==='follow').sort((a,b)=>b.id-a.id);return line.length?line[Math.min(line.length-1,Math.floor(Math.random()*3))]:null}
  function spawnPair(){const c=SPAWNS.filter(s=>hyp(s[0]-P.x,s[1]-P.z)>11);const s=c[Math.floor(Math.random()*c.length)]||SPAWNS[0],s2=c[Math.floor(Math.random()*c.length)]||SPAWNS[1];tgt=pickTarget();if(!tgt){pairT=3;return}
    pairOn=true;stealT=0;THF.sk=0;THF.det=0;THF.d0=1e9;THF.mode='sneak';THF.x=s[0];THF.z=s[1];THF.p.g.visible=true;THF.ring.visible=true;BLK.mode='block';BLK.x=s2[0];BLK.z=s2[1];BLK.p.g.visible=true;BLK.ring.visible=true;
    tone(220,180,.4,'triangle',.08);say('수상한 사람들이 보인다… 붉은 표시를 조심! 꼬리 쪽을 지켜라',3)}
  function doSteal(){THF.mode='flee';if(BLK.mode==='block')BLK.mode='flee';if(tgt)tgt.shock=2;sndSteal();hurt(15,'소매치기 당했다! 관광객의 가방이 털렸다 (신뢰도 -15)','theft')}
  /* 탑승 */
  function stepBoard(dt){boardT+=dt;const g=P;let allIn=true;
    TOUR.forEach((t,i)=>{if(!t.vis)return;allIn=false;if(boardT<i*.5)return;const dx=DOOR.x-t.x,dz=DOOR.z-t.z,d=hyp(dx,dz);t.state='board';if(d<.6){t.vis=false;t.g.visible=false;t.ring.visible=false;tone(500+i*40,500+i*40,.12,'sine',.1)}else{t.x+=dx/d*4.2*dt;t.z+=dz/d*4.2*dt;t.hd=Math.atan2(dx,dz);t.spd=4.2}});
    if(allIn&&boardT>NT*.5){const dx=DOOR.x-P.x,dz=DOOR.z-P.z,d=hyp(dx,dz);if(d>.7){P.x+=dx/d*4.6*dt;P.z+=dz/d*4.6*dt;P.hd=Math.atan2(dx,dz);P.vx=dx/d*4.6;P.vz=dz/d*4.6}else{if(!doorShut){doorShut=true;gG.visible=false;busDoor.visible=true;sndApplause();flashA=.3;boardT=100}}}
    if(doorShut){spokeN+=dt;busG.position.x+=Math.max(0,spokeN-1.4)*3*dt;if(spokeN>2.6){win()}}}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000,sec=clock;
    /* 가이드 */
    gG.position.set(P.x,0,P.z);meP.g.rotation.y=0;gG.rotation.y=P.hd;
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(state==='shoot')pose(meP,'cheers',t*3);else if(P.whisT>0)pose(meP,'wave',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    cloth.rotation.y=Math.sin(t*5)*.25;cloth.children.forEach((c,i)=>c.rotation.z=Math.sin(t*6+i)*.08);flagG.rotation.z=mv?-.12:0;
    gRing.position.set(P.x,.1,P.z);gRing.material.opacity=.5+.3*Math.sin(t*4);
    wRing.visible=wrT>0;if(wrT>0){const rr=(1-wrT/.55)*WR;wRing.position.set(P.x,.2,P.z);wRing.scale.setScalar(Math.max(.1,rr));wRing.material.opacity=wrT/.55*.8}
    /* 관광객 */
    TOUR.forEach(q=>{q.g.position.set(q.x,0,q.z);q.g.rotation.y=q.hd;q.ph+=.016*(1+q.spd*.7);
      let pn='idle',pt2=t;const tempted=q.state==='follow'&&q.gauge>.3;
      if(q.state==='pose'){pn='lift';pt2=t*2}else if(q.state==='shop'){pn=hyp(q.tx-q.x,q.tz-q.z)>.8?'run':'wave';pt2=t*(pn==='run'?4:5)}else if(q.state==='dazed'){pn='flinch';pt2=t*2}else if(q.state==='rival'||q.state==='board'){pn='run';pt2=q.ph*5}else if(q.shock>0){pn='flinch';pt2=t*4}else if(q.spd>.6){pn='run';pt2=q.ph*5}else if(tempted){pn=q.type==='photo'?'lift':'wave';pt2=t*(2+q.gauge*4)}
      pose(q.p,pn,pt2);q.g.position.y=q.state==='dazed'?-.15:0;
      q.ring.visible=q.vis&&q.state!=='board';q.ring.position.set(q.x,.1,q.z);const hot=isStray(q)||q.state==='pose'||tempted;q.ring.scale.setScalar(hot?1+Math.max(q.gauge,.3)*.5+.12*Math.sin(t*8):1);q.ring.material.opacity=hot?.55+.4*Math.abs(Math.sin(t*7)):.5})
    /* 라이벌 */
    RVL.forEach(rv=>{rv.mem.forEach((m,k)=>{m.p.g.position.set(m.x,0,m.z);m.p.g.rotation.y=m.hd;pose(m.p,'run',t*rv.sp*2.4+k)});rv.att.forEach((tt,k)=>{const q=loopPos(rv,rv.u-(rv.n+.4+k)*1.15);tt.x=q[0];tt.z=q[1];tt.hd=q[2];tt.spd=rv.sp})});
    PED.forEach(q=>{q.p.g.position.set(q.x,0,q.z);q.p.g.rotation.y=q.hd;pose(q.p,'run',t*q.sp*2.6+q.ph)});
    HAWK.forEach(h=>{h.p.g.position.set(h.x,0,h.z);h.p.g.rotation.y=h.hd;pose(h.p,h.mode==='flee'?'run':'wave',t*(h.mode==='flee'?8:6));h.ring.visible=h.p.g.visible&&h.mode!=='gone';h.ring.position.set(h.x,.1,h.z);h.ring.material.opacity=.4+.3*Math.sin(t*6)});
    [[THF,'run'],[BLK,'wave']].forEach(([b,pp])=>{if(b.mode==='off')return;b.p.g.position.set(b.x,b===THF&&b.mode==='sneak'?-.2:0,b.z);b.p.g.rotation.y=b.hd;pose(b.p,b.mode==='flee'?'run':b===THF?'run':'wave',t*(b===THF?6:4));b.p.g.scale.y=1;
      const near=hyp(b.x-P.x,b.z-P.z)<18;b.ring.visible=near;b.ring.position.set(b.x,.1,b.z);b.ring.scale.setScalar(1+.25*Math.sin(t*9));b.ring.material.opacity=.5+.4*Math.abs(Math.sin(t*9))});
    redLine.visible=THF.mode==='sneak'&&!!tgt&&hyp(THF.x-P.x,THF.z-P.z)<22;if(redLine.visible){const a=redLine.geometry.attributes.position.array;a[0]=THF.x;a[1]=.5;a[2]=THF.z;a[3]=tgt.x;a[4]=.5;a[5]=tgt.z;redLine.geometry.attributes.position.needsUpdate=true;redLine.material.opacity=.4+.5*Math.abs(Math.sin(t*10))}
    /* 트램 */
    let anyWarn=false;TM.forEach(m=>{const act=m.st==='run'||m.st==='in'||m.st==='hold'||m.st==='out',w=m.st==='warn'||act;if(w)anyWarn=true;m.g.visible=act||m.st==='warn';if(m.ax==='x')m.g.position.set(m.p,0,0);else m.g.position.set(m.c,0,m.p)});
    const wf=Math.sin(t*10)>0;TM.forEach((m,i)=>{warnMats[i].opacity=m.st==='warn'?(wf?.32:.1):(m.st==='run'||m.st==='in'||m.st==='out'||m.st==='hold')?.14:0});
    sigs.forEach((l,i)=>{const m=i<8?TM[0]:TM[1];const w=m.st==='warn'||m.st==='run'||m.st==='in'||m.st==='hold'||m.st==='out';l.material.color.setHex(w&&((Math.floor(t*5)+i)%2)?0xff2a1a:0x552222)});
    /* 분수 */
    spouts.forEach(s=>{const k=(t*1.1+s.ph)%1;s.m.position.set(Math.cos(s.a)*s.r*k*1.4,1.9+Math.sin(k*3.14)*1.3-k*.3,Math.sin(s.a)*s.r*k*1.4)});
    /* 구역 */
    const az=zoneNow();zoneG.forEach((g,i)=>{const z=i<4?LM[i]:GATE,act=az===z&&state!=='win';g.visible=act;if(act){const c=zoneCount(z),ok=c===NT&&hyp(P.x-z.x,P.z-z.z)<z.r;g.userData.ring.material.color.setHex(ok?0x4aff9a:0xffd447);g.userData.fill.material.color.setHex(ok?0x4aff9a:0xffd447);g.userData.ring.material.opacity=.6+.3*Math.sin(t*4);g.userData.pil.material.opacity=.18+.08*Math.sin(t*3);g.userData.lab.quaternion.copy(cam.quaternion)}});
    /* HUD */
    const stN=strays(),inN=az?zoneCount(az):0;
    hpE.textContent='📍 랜드마크 '+lmI+' / 4';rtE.textContent='😊 신뢰도 '+Math.round(trust)+'%';midE.innerHTML=`<span>관광객 ${NT-stN}/${NT}</span><small>실수 ${mist}</small>`;
    scU.style.width=trust+'%';scU.style.background=trust<35?'linear-gradient(90deg,#c02a1a,#ff6a4a)':'linear-gradient(90deg,#e8a020,#ffe27a)';
    scS.textContent=state==='shoot'?'📸 기념 촬영 · 해설 중… (움직이지 마세요)':`투어 신뢰도 · 호루라기 ${whCD>0?'정비 중':'준비 완료'} (K) · ${az?az.n+' '+inN+'/'+NT+' 집결':'탑승 중'}`;
    let ch='';if(stN>=3)ch+=`<span class="hot">⚠ 낙오 ${stN}명 — ${Math.max(0,7-failT).toFixed(1)}초 내 회수!</span>`;else if(stN>0)ch+=`<span class="hot">낙오 ${stN}명</span>`;
    if(az&&state==='play'){const d=hyp(az.x-P.x,az.z-P.z);if(d>az.r){const ang=Math.atan2(az.x-P.x,az.z-P.z);const dirs=['↓','↙','←','↖','↑','↗','→','↘'];const k=((Math.round(ang/(Math.PI/4))%8)+8)%8;ch+=`<span>다음: ${az.n} ${dirs[k]} ${Math.round(d)}m</span>`}else ch+=`<span class="${inN===NT?'ok':''}">${az.n} 포토존 ${inN}/${NT}</span>`}
    if(THF.mode==='sneak'||BLK.mode==='block')ch+='<span class="hot">🚨 소매치기 접근!</span>';
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    let pr='';if(state==='play'){if(az&&hyp(az.x-P.x,az.z-P.z)<az.r&&inN===NT&&spd()<1.8)pr='🎤 8명 집결 완료! K = '+(lmI<4?'기념 촬영·해설':'버스 탑승')+'!';else if(az&&hyp(az.x-P.x,az.z-P.z)<az.r+2)pr='원 안에서 한 바퀴 돌며 8명 전원을 포토존에 모아요';else if(stN>0)pr='이탈한 관광객 근처에서 K = 호루라기로 회수';else pr='관광객의 이상한 행동을 눈여겨봐요'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='🎤');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background=trust<35?'radial-gradient(circle,rgba(255,0,0,0) 40%,rgba(255,40,40,.4) 100%)':'radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.28) 100%)';
    {camX+=(clamp(P.x,X0+17,X1-17)-camX)*.09;camZ+=(clamp(P.z,-3,7)-camZ)*.09;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.7;sy=rnd(-1,1)*shake*.5}cam.position.set(camX+sx,23+sy,camZ+15.5);cam.lookAt(camX,0,camZ-.2)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[여행 가이드 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__gdDbg={P,TOUR,TM,RVL,HAWK,THF,BLK,PED,LM,GATE,keys,joy,DBG,CIRCS,BOXES,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),zoneCount,zoneNow,recallAll,spawnPair,trailAt,get HH(){return HH},get state(){return state},get mist(){return mist},get trust(){return trust},get lmI(){return lmI},get strays(){return strays()},set trust(v){trust=v},get tgt(){return tgt},get pairOn(){return pairOn}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ac8f0"/><stop offset=".55" stop-color="#f4e4c0"/><stop offset="1" stop-color="#c9b48a"/></linearGradient></defs>
<rect width="800" height="600" fill="url(#gdg)"/><g><rect x="40" y="170" width="120" height="200" fill="#d9a89a"/><rect x="170" y="130" width="100" height="240" fill="#e8c9a0"/><rect x="560" y="150" width="130" height="220" fill="#a8c4d9"/><rect x="690" y="190" width="100" height="180" fill="#c9d4a8"/><rect x="330" y="80" width="60" height="290" fill="#d9c8a8"/><polygon points="320,80 360,20 400,80" fill="#3a6a5a"/><circle cx="360" cy="140" r="20" fill="#f4ecd8" stroke="#4a3a2a" stroke-width="4"/></g>
<rect y="370" width="800" height="230" fill="#cdbb98"/><rect y="440" width="800" height="40" fill="#4a4640"/><rect y="452" width="800" height="4" fill="#c8ccd2"/><rect y="466" width="800" height="4" fill="#c8ccd2"/><rect x="40" y="418" width="170" height="52" rx="8" fill="#f4eedd"/><rect x="40" y="446" width="170" height="14" fill="#c83a2a"/>
<line x1="470" y1="330" x2="470" y2="250" stroke="#8a6a4a" stroke-width="4"/><polygon points="470,250 540,266 470,284" fill="#ff7a2a"/><circle cx="470" cy="352" r="16" fill="#f2c9a8"/><rect x="456" y="366" width="28" height="44" rx="6" fill="#ff9a1a"/>
<g><circle cx="430" cy="384" r="11" fill="#f2c9a8"/><rect x="420" y="394" width="20" height="34" rx="5" fill="#e74c3c"/><circle cx="394" cy="392" r="11" fill="#f2c9a8"/><rect x="384" y="402" width="20" height="34" rx="5" fill="#3498db"/><circle cx="358" cy="398" r="11" fill="#f2c9a8"/><rect x="348" y="408" width="20" height="34" rx="5" fill="#2ecc71"/><circle cx="322" cy="402" r="11" fill="#f2c9a8"/><rect x="312" y="412" width="20" height="34" rx="5" fill="#f39c12"/></g>
<circle cx="640" cy="440" r="42" fill="none" stroke="#ffd447" stroke-width="6" opacity=".9"/></svg></div><div class="ic" style="--a:#e8a020;--b:#ffd447"><div class="ihd"><span class="tag">OLD TOWN · 8인 단체 투어 인솔</span><h2>🚩 여행 가이드 게임</h2></div><p class="lead">깃발을 들고 <b>관광객 8명</b>을 한 명도 잃지 않고 <b>랜드마크 4곳</b>을 돌아 투어 버스까지 인솔하라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 깃발을 이끌어요. 8명이 <b>지나간 발자취</b>를 따라 뱀처럼 줄지어 오니, <b>급유턴</b>하면 자기 꼬리에 걸려 대열이 엉켜요</span></li><li><i>2</i><span><b>트램</b>이 경적을 울리면 철로에서 대열 <b>맨 끝까지</b> 빠져나온 뒤 건너요. <b>라이벌 투어 행렬</b>과 정면충돌은 금물!</span></li><li><i>3</i><span>링 색이 성향이에요 — <b>노랑</b> 쇼핑 홀릭 · <b>분홍</b> 인생샷 집착 · <b>보라</b> 길치(꼬리). 말풍선은 없어요. <b>이상한 행동</b>(쏠림·포즈·멈춤)을 눈치채세요</span></li><li><i>4</i><span><b>K</b> = 호루라기! 이탈한 관광객 회수 · <b>붉은 표시</b>의 소매치기·호객꾼 퇴치 (쿨타임 있음)</span></li><li class="w"><i>📸</i><span><b>황금 포토존</b>에 8명 전원이 들어오게 돌아서 서면 <b>K</b>로 촬영·해설! 시간 제한은 없지만 낙오 3명 지속이나 신뢰도 0%면 투어 중단</span></li></ul></div>`,'▶ 투어 출발',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_guide={title:'여행 가이드 게임',run};
})();
