/* ===== 정치인 게임 — 민심의 구심점: 지지율 블랙홀 확장 & 상대 지지층 빨아들이기 (직업별 미니게임 · 정치인) =====
 * 거대한 선거 판세 지도. 후보(나)는 파란 '영향력 링'을 가진 구심점. 회색 부동층을 흡수할수록 링이 커지고, 커지면 상대 후보의 붉은 지지층까지 빨아들인다.
 * W A S D : 판세 이동 — 붉은 송곳(네거티브)·스캔들 폭발·이슈 태풍을 피한다. 상대 세력권 안에 오래 있으면 내 지지층이 빠져나간다.
 * K       : ① 유권자 근처 = 여론 흡입 파동(회색 → 파랑) ② 링이 30% 이상 커지면 붉은 상대 지지층도 흡수 ③ 황금 깃발 옆 = 이슈 선점(흡입 범위 확대)
 * 지지율 66%(160명 중 106명)면 당선. 시간 제한 없음, 점프 없음. 실수 = 네거티브·스캔들·태풍 피격 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=26,BZ0=15,TR=.4,R0=1.6,NV=160,WIN=106,RC=30;
const CSS=`#mgPo{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPo canvas.main{display:block;width:100%;height:100%}
#mgPo .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPo .hud b{font-size:20px;white-space:nowrap}
#mgPo .hud .mid{text-align:center;font-size:17px}
#mgPo .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPo .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPo .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPo .bar.f i{background:#7ed957}


#mgPo .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPo .msg.on{opacity:1}
#mgPo .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPo .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPo .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPo .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPo .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPo .ov b{font-weight:800;color:#fff3b0}
#mgPo .ov .keys{font-size:15px;color:#ffe9a8}
#mgPo .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPo .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPo .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPo .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPo .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPo .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPo .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPo .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPo .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPo .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPo .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPo .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPo .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPo .ov{padding:20px 16px 44px}#mgPo .ic{gap:10px;padding:26px 22px 22px}#mgPo .ic h2{font-size:34px}#mgPo .ic p.lead{font-size:18px;line-height:1.4}#mgPo .ic ul.rl{gap:6px}#mgPo .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPo .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPo .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPo .ic h2{font-size:36px}#mgPo .ic ul.rl li{font-size:16px}}
#mgPo .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPo .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPo .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPo .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPo .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPo .bar{height:5px;margin-top:2px}#mgPo .hud b{font-size:16px}}
@media (pointer:coarse){#mgPo .stick{display:block}#mgPo .btn{display:flex}}







#mgPo canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPo .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPo .radio.on{opacity:1}
#mgPo .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPo .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPo .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPo .radio{top:36px;font-size:11.5px}#mgPo canvas.map{top:34px;width:90px;height:58px}#mgPo .hud b{font-size:16px}}

#mgPo .ov{background:rgba(6,10,6,.94)}
#mgPo .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPo .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPo .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPo .ic ul.rl li b{color:#ffe27a}
#mgPo .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPo .ic p.lead{font-size:20px}#mgPo .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPo .ic ul.rl li{font-size:16px}}
#mgPo canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPo .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPo .fade.on{opacity:.85}
#mgPo .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPo .bigmsg.on{opacity:1;transform:scale(1)}
#mgPo .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPo .gauge.on{display:block}
#mgPo .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPo .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPo .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPo .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPo .msg{font-size:28px;color:#fff}
#mgPo .hud b{font-size:22px}
@media (max-width:600px){#mgPo .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPo{background:#1a1f2e}
#mgPo .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgPo .gbar.l{left:10px}#mgPo .gbar.r{right:10px;text-align:right}
#mgPo .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgPo .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgPo .gbar.l u{background:linear-gradient(90deg,#3a6aff,#6ac8ff)}#mgPo .gbar.r u{background:linear-gradient(90deg,#ff7a4a,#ff3a4a);margin-left:auto}
#mgPo .gbar.l div:after{content:'';position:absolute;left:50.8%;top:-2px;bottom:-2px;width:3px;background:#ffd447}
#mgPo .tag2{position:absolute;left:10px;top:72px;font:800 14px 'Noto Sans KR',sans-serif;padding:3px 10px;border-radius:12px;background:#0008;border:2px solid #6a7a9a;color:#aab;pointer-events:none}#mgPo .tag2.on{border-color:#ffd447;color:#ffd447;animation:pop .5s infinite alternate}@keyframes pop{to{transform:scale(1.06)}}
#mgPo .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgPo .alert{position:absolute;left:0;right:0;top:20%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgPo .alert.on{opacity:1}
#mgPo .slate{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#f4f0e6;border:4px solid #2a5ac0;border-radius:12px;color:#1a2a4a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgPo .slate div{padding:20px 10px}#mgPo .slate small{display:block;font-size:15px;color:#2a5ac0;margin-top:6px}
#mgPo .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1a2440;border:2px solid #4a8aff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgPo .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPoCss')){const s=document.createElement('style');s.id='mgPoCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPo';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a1f2e);scene.fog=new THREE.Fog(0x1a1f2e,50,100);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xf0f4ff,0x5a5a6a,.95));const sun=new THREE.DirectionalLight(0xfff4e0,.7);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndPulse=n=>{tone(200,700,.35,'sine',.12);noise(.25,900,1,'bandpass',.08,200);for(let i=0;i<Math.min(n,8);i++)tone(700+i*60,900+i*60,.12,'triangle',.05,.15+i*.04)};
  const sndSteal=()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,f,.45,'sine',.12,i*.06));noise(.4,600,1,'lowpass',.1,150)};
  const sndFlag=()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,f,.5,'triangle',.11,i*.08))};
  const sndHit=()=>{tone(180,80,.3,'sawtooth',.11);noise(.15,600,1,'lowpass',.2)};
  const sndWarn=()=>{tone(880,880,.06,'square',.03);tone(880,880,.06,'square',.03,.1)};
  const sndLose=()=>tone(500,300,.15,'triangle',.05);
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130))};

  /* ---- 판세 지도 ---- */
  const mapT=canvasTex(1024,576,(g,w,h)=>{g.fillStyle='#e8e2d4';g.fillRect(0,0,w,h);const pal=['#dcd4c0','#e4dcc8','#d4ccb8','#ece6d6','#d8d0bc'];for(let y=0;y<6;y++)for(let x=0;x<10;x++){g.fillStyle=pal[(x*3+y*7)%5];const ox=x*102+rnd(-8,8),oy=y*96+rnd(-8,8);g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+108,oy+rnd(-6,6));g.lineTo(ox+104+rnd(-6,6),oy+100);g.lineTo(ox+rnd(-6,6),oy+98);g.closePath();g.fill();g.strokeStyle='rgba(90,80,60,.45)';g.lineWidth=3;g.setLineDash([10,6]);g.stroke();g.setLineDash([])}
    g.strokeStyle='rgba(80,140,220,.5)';g.lineWidth=14;g.beginPath();g.moveTo(0,300);g.bezierCurveTo(300,200,600,420,1024,260);g.stroke()});
  flat(new THREE.PlaneGeometry(54,32),M(0xa8a49a,{map:mapT}),0,0,0);
  flat(new THREE.PlaneGeometry(90,60),MB(0x141826),0,-.05,0);
  BX(54.6,.5,.4,M(0x3a4258),0,.25,16.2);BX(54.6,.5,.4,M(0x3a4258),0,.25,-16.2);BX(.4,.5,32.8,M(0x3a4258),-27.2,.25,0);BX(.4,.5,32.8,M(0x3a4258),27.2,.25,0);

  /* 지도 위 도로 · 건널목 · 다리 · 공원과 연못 · 동네 이름 · 나침반 */
  {const ov=canvasTex(1728,1024,(g,w,h)=>{const X=x=>(x+27)*32,Z=z=>(z+16)*32;
      const road=(x1,z1,x2,z2,wd)=>{g.lineCap='butt';g.strokeStyle='rgba(110,112,122,.55)';g.lineWidth=wd;g.beginPath();g.moveTo(X(x1),Z(z1));g.lineTo(X(x2),Z(z2));g.stroke();g.strokeStyle='rgba(255,236,150,.85)';g.lineWidth=4;g.setLineDash([20,18]);g.stroke();g.setLineDash([])};
      for(const [x,z,rx,rz] of[[-18,-9,5,3],[14,9,5,3.4],[-9,10,4,3],[19,-7,4,3]]){g.fillStyle='rgba(126,176,104,.62)';g.beginPath();g.ellipse(X(x),Z(z),rx*32,rz*32,0,0,7);g.fill();g.fillStyle='rgba(100,170,220,.8)';g.beginPath();g.ellipse(X(x+1),Z(z),rx*10,rz*9,0,0,7);g.fill();for(let i=0;i<16;i++){g.fillStyle=['#4a8a4a','#5a9a50','#ff9ac0'][i%3];g.beginPath();g.arc(X(x)+Math.cos(i*2.4)*rx*(16+i%4*4),Z(z)+Math.sin(i*2.4)*rz*(16+i%4*4),9,0,7);g.fill()}}
      road(-27,-7,27,-7,52);road(-27,7,27,7,52);road(-9,-16,-9,16,44);road(9,-16,9,16,44);road(-27,16,-9,-7,30);
      g.fillStyle='rgba(255,255,255,.8)';for(const x of[-9,9])for(const z of[-7,7])for(let i=-3;i<=3;i++){g.fillRect(X(x)+i*10-3,Z(z)-52,6,20);g.fillRect(X(x)+i*10-3,Z(z)+32,6,20)}
      g.font='900 40px sans-serif';g.textAlign='center';g.textBaseline='middle';[['청년동',-19,-13],['시장골',-19,11],['새마을',0,-10],['행복동',0,10],['강변구',19,-13],['학원가',19,13],['산업단지',-19,0],['역세권',17,2]].forEach(([t,x,z])=>{g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=8;g.strokeText(t,X(x),Z(z));g.fillStyle='rgba(60,62,80,.85)';g.fillText(t,X(x),Z(z))});
      g.save();g.translate(X(-23.5),Z(13.5));g.fillStyle='#c84a3a';for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-56);g.lineTo(11,0);g.lineTo(-11,0);g.fill()}g.fillStyle='#f4f0e0';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.restore()});
    flat(new THREE.PlaneGeometry(54,32),M(0xffffff,{map:ov,transparent:true,depthWrite:false}),0,.012,0)}

  /* ---- 도시 건물 ---- */
  const BLD=[];
  const winTex=(base,lit,dark)=>canvasTex(128,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=12;y<h-10;y+=24)for(let x=10;x<w-10;x+=26){g.fillStyle=Math.random()<.4?lit:dark;g.fillRect(x,y,16,15)}g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,w,6)});
  const WT=[winTex('#8e9aae','#ffe7a0','#2c3850'),winTex('#bcae96','#fff0c0','#3a3428'),winTex('#6a7c92','#bfe4ff','#1e2a3c'),winTex('#cfc6b8','#ffe0a0','#45403a'),winTex('#9aa6a0','#e8ffd8','#25332c')];
  const TRK=M(0x6a4a2a),LEAF=[M(0x4a8a4a),M(0x5a9a50),M(0x3e7a48)],LAMP=M(0x30343c),GLOW=MB(0xfff0b0);
  function bld(x,z,w,d,h){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const mats=[];const bm=(c,o)=>{const m=(o&&o.basic?MB:M)(c,Object.assign({transparent:true},o&&o.map?{map:o.map}:{}));mats.push(m);return m};const b={x,z,w,d,h,g,mats,op:1,bm};BLD.push(b);return b}
  const repT=(t,rx,ry)=>{const c=t.clone();c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);c.needsUpdate=true;return c};
  function tower(x,z,w,d,h,k){const b=bld(x,z,w,d,h),g=b.g,bm=b.bm;BX(w,h,d,bm(0xffffff,{map:repT(WT[k%WT.length],Math.max(1,Math.round(w/1.4)),Math.max(1,Math.round(h/2.2)))}),0,h/2,0,g);BX(w+.16,.22,d+.16,bm(0x3c4250),0,h+.11,0,g);BX(w+.06,.4,d+.06,bm(0x5a6070),0,.2,0,g);BX(w*.35,.5,d*.35,bm(0x8a909c),w*.15,h+.45,-d*.1,g);CY(.03,.03,1.1,bm(0x999999),-w*.28,h+.75,d*.2,g,5);BX(w*.5,.5,.06,bm(0x2a3448),0,.45,d/2+.03,g);return b}
  function shop(x,z,w,d,h,name,c){const b=bld(x,z,w,d,h),g=b.g,bm=b.bm;BX(w,h,d,bm(0xffffff,{map:repT(WT[3],Math.max(1,Math.round(w/1.3)),1)}),0,h/2,0,g);BX(w+.14,.2,d+.14,bm(0x5a4a3c),0,h+.1,0,g);
    const aw=BX(w*.92,.1,.7,bm(c),0,h*.42,d/2+.35,g);aw.rotation.x=.25;BX(w*.6,.95,.05,bm(0x223040),0,.5,d/2+.03,g);
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(w*.8,.55),bm(0xffffff,{basic:true,map:canvasTex(256,64,(gg,ww,hh)=>{gg.fillStyle='#'+c.toString(16).padStart(6,'0');gg.fillRect(0,0,ww,hh);gg.fillStyle='#fff';gg.font='400 40px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText(name,ww/2,47)})}));sg.position.set(0,h*.72,d/2+.03);g.add(sg);return b}
  /* 국회의사당 */
  const ASM=(()=>{const b=bld(0,-1,7,5,5.6),g=b.g,bm=b.bm;const W=bm(0xeeeae0),W2=bm(0xe2ddd0),COL=bm(0xf8f5ee);
    BX(7,.4,5,bm(0xc8c2b4),0,.2,0,g);BX(3.4,.14,.5,W2,0,.47,2.25,g);BX(4,.14,.3,W2,0,.33,2.4,g);
    BX(6,2.2,3.3,W,0,1.5,-.45,g);for(let i=0;i<8;i++)CY(.15,.17,2.2,COL,-2.8+i*.8,1.5,1.55,g,10);
    BX(6.3,.36,4.3,W2,0,2.78,0.05,g);BX(5.7,.32,3.8,bm(0xd8d2c4),0,3.12,0,g);
    for(let i=0;i<5;i++)BX(.5,.9,.05,bm(0x3a4458),-2.2+i*1.1,1.1,1.22,g);
    CY(1.55,1.7,.7,W,0,3.62,0,g,28);for(let i=0;i<12;i++){const a=i/12*6.283;BX(.12,.5,.06,bm(0x4a5466),Math.sin(a)*1.6,3.62,Math.cos(a)*1.6,g).rotation.y=a}
    const dm=new THREE.Mesh(new THREE.SphereGeometry(1.65,28,14,0,6.283,0,Math.PI/2),bm(0x6e9e8c));dm.position.y=3.96;g.add(dm);
    CY(.18,.22,.35,bm(0x5a8a78),0,5.75,0,g,10);SPH(.12,bm(0xffd447),0,6.0,0,g);
    const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(320,72,(gg,w,h)=>{gg.fillStyle='rgba(20,30,50,.78)';gg.fillRect(20,8,w-40,h-16);gg.font='400 40px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillStyle='#ffe9a8';gg.fillText('국회의사당',w/2,51)}),transparent:true}));lb.scale.set(3.6,.8,1);lb.position.y=7;g.add(lb);b.mats.push(lb.material);
    const lawn=flat(new THREE.PlaneGeometry(5.2,1.6),M(0x6e9e58),0,.035,3.3);flat(new THREE.PlaneGeometry(1.2,1.6),M(0xd8d2c4),0,.04,3.3);
    [-3.1,3.1].forEach(fx=>{CY(.04,.05,2.6,M(0xdddddd),fx,1.3,2.9,null,6);const f=new THREE.Mesh(new THREE.PlaneGeometry(.9,.6),new THREE.MeshBasicMaterial({map:canvasTex(90,60,(gg,w,h)=>{gg.fillStyle='#fff';gg.fillRect(0,0,w,h);gg.fillStyle='#d03030';gg.beginPath();gg.arc(45,30,13,Math.PI,0);gg.fill();gg.fillStyle='#2050a0';gg.beginPath();gg.arc(45,30,13,0,Math.PI);gg.fill();gg.fillStyle='#222';[[14,12],[76,12],[14,48],[76,48]].forEach(q=>gg.fillRect(q[0]-5,q[1]-4,10,8))}),side:THREE.DoubleSide}));f.position.set(fx+.47,2.3,2.9);scene.add(f)});
    return b})();
  [[-15,-5,3,3,6,0],[17,-2,3,3.4,8,2],[8,-11,3,3,5,1],[-24.5,-13,3,2.4,4,4],[-6,-13.5,2.6,2.2,4.5,2],[24,-13.5,2.6,2,5,0],[12.5,4.5,2.4,2.4,6,4]].forEach(a=>tower(a[0],a[1],a[2],a[3],a[4],a[5]));
  [[-14,9,4,2.4,3,'카페',0x8a5a3a],[20,10,4,3,3.4,'편의점',0x2a9a5a],[3,12.4,3.4,2.4,3,'분식',0xe05a3a],[-24,11,2.6,2.6,3,'약국',0x3a8ad0],[-16,1.8,2.6,2.4,2.8,'서점',0x7a5ab0]].forEach(a=>shop(a[0],a[1],a[2],a[3],a[4],a[5],a[6]));
  const inB=(x,z,r)=>BLD.find(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r);
  const pushOut=(o,r,kx,kz)=>{kx=kx||'x';kz=kz||'z';for(const b of BLD){const hw=b.w/2+r,hd=b.d/2+r,dx=o[kx]-b.x,dz=o[kz]-b.z;if(Math.abs(dx)<hw&&Math.abs(dz)<hd){if(hw-Math.abs(dx)<hd-Math.abs(dz))o[kx]=b.x+(dx<0?-hw:hw);else o[kz]=b.z+(dz<0?-hd:hd)}}};
  /* 가로수·가로등 */
  {const CLs=[[-20,-9],[-19,6],[-12,-12],[-10,1],[-5,-6],[-2,10],[5,4],[3,-12],[10,-2],[13,12],[19,-11],[21,3],[-22,-1],[-7,12],[14,-8],[10,9],[-23,0]];let n=0,k=0;while(n<46&&k<900){k++;const x=rnd(-26,26),z=rnd(-15.3,15.3);if(inB(x,z,.8)||CLs.some(c=>hyp(c[0]-x,c[1]-z)<2.6)||(Math.abs(x)<3.6&&z>1&&z<4.3))continue;n++;const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);if(n%4===0){CY(.04,.05,1.8,LAMP,0,.9,0,g,6);BX(.35,.06,.12,LAMP,.12,1.8,0,g);SPH(.09,GLOW,.25,1.74,0,g)}else{const s=rnd(.8,1.2);CY(.06,.09,.6*s,TRK,0,.3*s,0,g,6);if(n%3)SPH(.45*s,LEAF[n%3],0,.9*s,0,g);else CY(0,.45*s,1.1*s,LEAF[0],0,1.05*s,0,g,7)}}}
  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'정치인',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const myDisc=flat(new THREE.CircleGeometry(1,48),MA(0x3a7aff,.28),0,.05,0),myRing=flat(new THREE.RingGeometry(.93,1,64),MA(0x4a9aff,.85),0,.07,0);
  const pulseRing=flat(new THREE.RingGeometry(.94,1,64),MA(0x8ad0ff,0),0,.09,0);
  /* 상대 후보 */
  const RIV=[{n:'붉은 당 후보',c:0xe03a3a,cs:'#ff5a5a',x:14,z:-8},{n:'주황 당 후보',c:0xff8a2a,cs:'#ffa04a',x:10,z:9}].map((r,i)=>{const p=mk({male:i===0,costume:'정치인',noProp:true,swap:{[0xc8242c]:r.c},age:[55,48][i],skin:0xf2c9a8,hair:[0x8a8a8a,0x2a1a10][i],outfit:{top:r.c,jacket:null,bottom:0x2a2a3a,shoe:0x111}});const g=new THREE.Group();if(p)g.add(p.g);else BX(.5,.9,.3,M(r.c),0,.6,0,g);scene.add(g);
    const disc=flat(new THREE.CircleGeometry(1,48),MA(r.c,.24),0,.04,0),ring=flat(new THREE.RingGeometry(.93,1,64),MA(r.c,.8),0,.06,0);
    const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(gg,w,h)=>{gg.font='400 34px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.lineWidth=6;gg.strokeStyle='#000';gg.strokeText(r.n,w/2,44);gg.fillStyle=r.cs;gg.fillText(r.n,w/2,44)}),transparent:true,depthTest:false}));lb.scale.set(2.8,.7,1);lb.position.y=2.7;lb.renderOrder=9;g.add(lb);
    return Object.assign(r,{i,p,g,disc,ring,sh:mkShadow(.6),tx:r.x,tz:r.z,wt:0,R:2,absT:rnd(2,4),spT:rnd(3,5),hd:0})});
  /* 유권자 */
  const vBody=new THREE.CylinderGeometry(.16,.22,.6,6),vHead=new THREE.SphereGeometry(.17,8,6);
  const VM=[M(0x9a9aa6),M(0x3a7aff),M(0xe03a3a),M(0xff8a2a)];
  const CL=[[-20,-9],[-19,6],[-12,-12],[-10,1],[-5,-6],[-2,10],[5,4],[3,-12],[10,-2],[13,12],[19,-11],[21,3],[-22,-1],[-7,12]];
  const voters=[];for(let i=0;i<NV;i++){const g=new THREE.Group();const b=new THREE.Mesh(vBody,VM[0]);b.position.y=.3;const h=new THREE.Mesh(vHead,VM[0]);h.position.y=.76;g.add(b,h);scene.add(g);voters.push({i,g,b,h,own:0,x:0,z:0,hx:0,hz:0,sa:rnd(0,6.28),sr:rnd(0,1),fly:0,ph:rnd(0,6)})}
  function setOwn(v,o){v.own=o;v.b.material=VM[o];v.h.material=VM[o]}
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='<span>내 지지율</span><div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u'),glS=gl.querySelector('span');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='<span>상대 최고</span><div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u'),grS=gr.querySelector('span');
  const mm=document.createElement('canvas');mm.width=216;mm.height=128;mm.style.cssText='position:absolute;right:10px;top:72px;width:162px;height:96px;border:2px solid #fff8;border-radius:8px;background:#000a;pointer-events:none';wrap.appendChild(mm);const mg=mm.getContext('2d');let mmT=0;
  const tagE=document.createElement('div');tagE.className='tag2';wrap.appendChild(tagE);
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

  /* ---- 위협 ---- */
  const spikes=[],scands=[],flags=[];
  const TYS=[0,1].map(i=>{const ty={x:0,z:-3,tx:0,tz:0,r:2.6,g:new THREE.Group()};scene.add(ty.g);
  for(let k=0;k<3;k++){const m=flat(new THREE.RingGeometry(.6+k*.6,.85+k*.6,32,1,0,4.4),MA(0x7a8aa0,.55-k*.12),0,.1+k*.02,0,ty.g)}ty.core=CY(.3,1.0,2.6,MA(0x8a9ab0,.35),0,1.3,0,ty.g,10);return ty});const ty=TYS[0];
  const ISS=['청년 주거','물가 안정','일자리','교통 혁신','돌봄 지원','지역 균형'];

  /* ---- 상태 ---- */
  const P={x:-23,z:0,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,pcd=0,hitstop=0,punch=0,beatT=0,beatN=0,winT=0,okT=0,pulseT=9,buff=0,spT=4,scT=7,flT=6,leakT=0,steals=0,pulses=0,flagsGot=0,hits=0,lost=0,inRival=null,R=R0;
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
  const cnt=o=>voters.filter(v=>v.own===o).length;
  const mine=()=>cnt(1);
  const stage=()=>Math.min(3,Math.floor(mine()/16));
  const canSteal=()=>R>=R0*1.3;
  const pR=()=>R*.55+.7+(buff>0?1.5:0);
  const myR=()=>R0+mine()*.045;
  const rivR=r=>1.4+cnt(2+r.i)*.07;
  function placeVoters(){voters.forEach((v,i)=>{let o=0,cx,cz;if(i<RC){o=2;const r=RIV[0];cx=r.x;cz=r.z}else if(i<RC*2){o=3;const r=RIV[1];cx=r.x;cz=r.z}else{const c=CL[(i-RC*2)%CL.length];cx=c[0];cz=c[1]}setOwn(v,o);v.hx=cx+rnd(-1.4,1.4);v.hz=cz+rnd(-1.2,1.2);v.x=v.hx;v.z=v.hz;v.fly=0})}
  function lose(n,sx,sz){const ms=voters.filter(v=>v.own===1);for(let k=0;k<Math.min(n,ms.length);k++){const v=ms[Math.floor(Math.random()*ms.length)];if(v.own!==1){k--;continue}setOwn(v,0);const a=rnd(0,6.28);v.hx=clamp2(P.x+Math.cos(a)*rnd(3,6),-BX0,BX0);v.hz=clamp2(P.z+Math.sin(a)*rnd(3,6),-BZ0,BZ0);lost++}}
  function hurt(txt,sx,sz,n){if(inv>0||state!=='play')return;inv=1.6;mist++;hits++;fadeDmg=.55;shake=.35;sndHit();lose(n||5);say(txt+' — 지지층 이탈 (실수 +1)',2);P.stun=.4;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.9;P.z+=Math.sin(a)*.9;P.vx=P.vz=0;spk(P.x,1,P.z,10,[0xff4a4a,0x222222,0xffffff],3);floatT('-'+(n||5)+'명','#ff6a6a',P.x,2.6,P.z,2.4)}
  function kdown(){if(state!=='play')return;gestT=.45;P.kick=.25;if(pcd>0)return;
    const f=flags.find(f=>hyp(f.x-P.x,f.z-P.z)<1.7);
    if(f){pcd=.3;flagsGot++;buff=10;sndFlag();flashA=.2;shout('이슈 선점! '+f.n,1.6);floatT('이슈 선점','#ffd447',f.x,2.8,f.z,2.6);spk(f.x,1.5,f.z,16,[0xffd447,0xffffff],3);scene.remove(f.g);flags.splice(flags.indexOf(f),1);return}
    pcd=.9;const PR=pR();pulseT=0;pulses++;let got=0,st=0,blocked=0;const cap=buff>0?7:5;
    voters.filter(v=>hyp(v.x-P.x,v.z-P.z)<=PR).sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z)).forEach(v=>{if(got+st>=cap)return;if(v.own===0){setOwn(v,1);v.fly=1;got++}else if(v.own>=2){if(canSteal()){if(st<3){setOwn(v,1);v.fly=1;st++}}else blocked++}});
    steals+=st;
    if(got||st){sndPulse(got+st);punch=.25;okT=.4;if(st){sndSteal();shout('대세론 역전 흡수! +'+st,1.4);flashA=.25}floatT('+'+(got+st)+'명','#8ad0ff',P.x,2.8,P.z,2.6)}
    else{sndTick();say(blocked?'링이 30% 더 커져야 붉은 상대 지지층을 흡수해요':'유권자 무리 가까이에서 K',1.8)}}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,support:mine(),steals,pulses,flags:flagsGot,hits,time:Math.round(clock)}};flashA=.9;shout('당선 확정!',3.6);say('지지율 3분의 2 돌파',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>당선 확정 — 민심의 구심점<small>지지율 '+Math.round(mine()/NV*100)+'%로 3분의 2 돌파</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>당선 확정!</h2><p>${f<=1?'네거티브 한 방 맞지 않고 판세를 집어삼켰다. 압도적인 대세론으로 당선!':'흔들리는 판세 속에서도 끝내 66% 고지를 지켜냈다. 당선을 축하합니다!'}</p><div class="rep"><b>선거 캠프 보고</b><br>최종 지지율 ${Math.round(mine()/NV*100)}% · 흡입 파동 ${pulses}번 · 이슈 선점 ${flagsGot}번<br>상대 지지층 역전 흡수 ${steals}명 · 피격 ${hits}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;pcd=0;hitstop=0;punch=0;inv=0;okT=0;winT=0;buff=0;spT=4;scT=8;flT=6;leakT=0;steals=pulses=flagsGot=hits=lost=0;R=R0;
    placeVoters();RIV.forEach((r,i)=>{r.x=[14,10][i];r.z=[-8,9][i];r.tx=r.x;r.tz=r.z;r.wt=0;r.absT=rnd(2,4);r.spT=rnd(3,5)});
    spikes.splice(0).forEach(s=>{scene.remove(s.m);scene.remove(s.line)});scands.splice(0).forEach(s=>{scene.remove(s.m)});flags.splice(0).forEach(f=>scene.remove(f.g));TYS.forEach((ty,i)=>{ty.x=[0,14][i];ty.z=[-3,12][i];ty.tx=rnd(-20,20);ty.tz=rnd(-11,11)});
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    P.x=-23;P.z=0;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('회색 부동층 근처에서 K — 내 편으로 끌어당겨요',3.6)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[131,131,165,131,147,147,175,147];
  function spawnSpike(r,off){const a=Math.atan2(P.z-r.z,P.x-r.x)+(off||0);const line=flat(new THREE.PlaneGeometry(30,.25),MA(0xff2a2a,0),0,.08,0);line.rotation.z=0;line.position.set(r.x+Math.cos(a)*15,.08,r.z+Math.sin(a)*15);line.rotation.set(-Math.PI/2,0,-a);
    const m=new THREE.Mesh(new THREE.ConeGeometry(.28,1.2,6),M(0x2a0a0a,{emissive:0xaa0000}));m.rotation.z=-Math.PI/2;const g=new THREE.Group();g.add(m);g.position.set(r.x,1,r.z);g.rotation.y=-a;g.visible=false;scene.add(g);spikes.push({x:r.x,z:r.z,a,t:0,w:1.1,m:g,line,go:false,d:0});sndWarn()}
  function spawnScandal(){const x=clamp2(P.x+P.vx*1.1+rnd(-1.5,1.5),-BX0+1,BX0-1),z=clamp2(P.z+P.vz*1.1+rnd(-1.5,1.5),-BZ0+1,BZ0-1);const m=flat(new THREE.CircleGeometry(2.5,32),MA(0xff2a6a,.2),x,.07,z);scands.push({x,z,t:0,w:1.5,m,r:2.5});sndWarn()}
  function spawnFlag(){let x,z,k=0;do{x=rnd(-24,24);z=rnd(-13,13);k++}while((hyp(x-P.x,z-P.z)<5||inB(x,z,1.3))&&k<40);const n=pick(ISS);const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.05,.05,2.2,M(0xcccccc),0,1.1,0,g,6);const fm=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.75),new THREE.MeshBasicMaterial({map:canvasTex(160,100,(gg,w,h)=>{gg.fillStyle='#ffd447';gg.fillRect(0,0,w,h);gg.fillStyle='#3a2a00';gg.font='400 30px "Do Hyeon","Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText(n,w/2,62)}),side:THREE.DoubleSide}));fm.position.set(.62,1.85,0);g.add(fm);const ring=flat(new THREE.RingGeometry(1.3,1.6,32),MA(0xffd447,.6),0,.07,0,g);flags.push({x,z,n,g,life:16,ring})}
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);buff=Math.max(0,buff-dt);pulseT+=dt;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('선거전 개막!',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.45,'triangle',.05);if(beatN%2)tone(f*3,f*3,.1,'sine',.012)}}
    R+=(myR()-R)*Math.min(1,dt*3);
    RIV.forEach(r=>{r.R=r.R+(rivR(r)-r.R)*Math.min(1,dt*3)});
    if(state==='play'){clock+=dt;const stg=stage();
      /* 상대 후보 */
      RIV.forEach(r=>{r.wt-=dt;if(r.wt<=0){r.wt=rnd(3,6);const gs=voters.filter(v=>v.own===0);if(gs.length&&Math.random()<.7){const v=pick(gs);r.tx=clamp2(v.x,-24,24);r.tz=clamp2(v.z,-13,13)}else{r.tx=rnd(-22,24);r.tz=rnd(-13,13)}}
        const dx=r.tx-r.x,dz=r.tz-r.z,d=hyp(dx,dz);pushOut(r,1,'tx','tz');if(d>.2){const ox=r.x,oz=r.z;r.x+=dx/d*1.7*dt;r.z+=dz/d*1.7*dt;r.hd=Math.atan2(dx,dz);pushOut(r,.5);if(hyp(r.x-ox,r.z-oz)<.5*1.7*dt){r.x+=-dz/d*1.7*dt;r.z+=dx/d*1.7*dt;pushOut(r,.5)}}
        r.absT-=dt;if(r.absT<=0){r.absT=1.8;const gs=voters.filter(v=>v.own===0&&hyp(v.x-r.x,v.z-r.z)<r.R+1);if(gs.length){setOwn(gs[0],2+r.i);gs[0].fly=1}}
        r.spT-=dt;if(r.spT<=0){r.spT=[3.6,3.0,2.5,2.1][stg]*rnd(.85,1.2)+r.i*.6;if(hyp(P.x-r.x,P.z-r.z)<28){const n=stg>=2?3:2;[0,-.24,.24].slice(0,n).forEach(o=>spawnSpike(r,o))}}});
      /* 상대 세력권 이탈 */
      inRival=RIV.find(r=>hyp(P.x-r.x,P.z-r.z)<r.R&&r.R>R)||null;if(inRival){leakT-=dt;if(leakT<=0){leakT=.8;if(mine()>0){const v=voters.find(v=>v.own===1);setOwn(v,2+inRival.i);v.fly=1;sndLose()}}}else leakT=.6;
      /* 네거티브 송곳 */
      for(let i=spikes.length-1;i>=0;i--){const s=spikes[i];s.t+=dt;if(!s.go){s.line.material.opacity=.25+.35*Math.abs(Math.sin(s.t*12));if(s.t>=s.w){s.go=true;s.m.visible=true;s.line.material.opacity=.12}}
        else{s.d+=17*dt;s.x+=Math.cos(s.a)*17*dt;s.z+=Math.sin(s.a)*17*dt;s.m.position.set(s.x,1,s.z);if(s.d>1.5&&inB(s.x,s.z,0)){spk(s.x,1.2,s.z,10,[0xcccccc,0xff4a4a],3);floatT('건물에 막힘','#e0e6ef',s.x,2.2,s.z,1.2);scene.remove(s.m);scene.remove(s.line);spikes.splice(i,1);continue}if(hyp(P.x-s.x,P.z-s.z)<.75)hurt('네거티브 송곳에 맞았어요',s.x,s.z,5);if(s.d>30){scene.remove(s.m);scene.remove(s.line);spikes.splice(i,1)}}}
      /* 스캔들 폭발 */
      scT-=dt;if(scT<=0&&mine()>=6){scT=[6.5,5.2,4.4,3.6][stg]*rnd(.85,1.15);spawnScandal();if(stg>=2)setTimeout(()=>{if(state==='play')spawnScandal()},450)}
      for(let i=scands.length-1;i>=0;i--){const s=scands[i];s.t+=dt;s.m.material.opacity=.15+.3*Math.abs(Math.sin(s.t*10));if(s.t>=s.w){if(hyp(P.x-s.x,P.z-s.z)<s.r+.3)hurt('스캔들 폭발!',s.x,s.z,6);spk(s.x,.6,s.z,18,[0xff2a6a,0x2a2a2a,0xffffff],4);shake=Math.max(shake,.15);scene.remove(s.m);scands.splice(i,1)}}
      /* 이슈 태풍 */
      TYS.forEach(ty=>{const dx=ty.tx-ty.x,dz=ty.tz-ty.z,d=hyp(dx,dz);if(d<.5){ty.tx=rnd(-23,23);ty.tz=rnd(-12,12)}else{ty.x+=dx/d*3.0*dt;ty.z+=dz/d*3.0*dt}
        if(hyp(P.x-ty.x,P.z-ty.z)<ty.r)hurt('이슈 태풍에 휘말렸어요',ty.x,ty.z,4);
        voters.forEach(v=>{if(v.own===0){const d2=hyp(v.hx-ty.x,v.hz-ty.z);if(d2<ty.r+.5){const a=Math.atan2(v.hz-ty.z,v.hx-ty.x)+.8;v.hx=clamp2(ty.x+Math.cos(a)*(ty.r+.8),-BX0,BX0);v.hz=clamp2(ty.z+Math.sin(a)*(ty.r+.8),-BZ0,BZ0)}}})});
      /* 이슈 깃발 */
      flT-=dt;if(flT<=0){flT=rnd(11,15);if(flags.length<2)spawnFlag()}
      for(let i=flags.length-1;i>=0;i--){const f=flags[i];f.life-=dt;if(f.life<=0){scene.remove(f.g);flags.splice(i,1)}}
      if(mine()>=WIN)win()}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(P.x+rnd(-5,5),4,P.z+rnd(-3,3),8,[0x3a7aff,0xffffff,0xffd447],2,3)}
    /* 유권자 위치 */
    const t=clock;const ms=[],rs=[[],[]];voters.forEach(v=>{if(v.own===1)ms.push(v);else if(v.own>=2)rs[v.own-2].push(v)});
    const orbit=(arr,cx,cz,rr,spd_)=>{arr.forEach((v,k)=>{const n=arr.length,ring=Math.floor(Math.sqrt(k)),ang=v.sa+t*spd_*(ring%2?-1:1);const rad=Math.min(rr-.35,.9+ring*.45);v.hx=cx+Math.cos(ang)*Math.max(.8,rad*(.75+.25*v.sr));v.hz=cz+Math.sin(ang)*Math.max(.8,rad*(.75+.25*v.sr))})};
    orbit(ms,P.x,P.z,R,.45);RIV.forEach((r,i)=>orbit(rs[i],r.x,r.z,r.R,.35));
    voters.forEach(v=>{const k=v.fly>0?Math.min(1,dt*5):Math.min(1,dt*(v.own===0?1.2:6));if(v.own===0){v.hx+=Math.sin(t*.7+v.ph)*.004;v.hz+=Math.cos(t*.6+v.ph)*.004}pushOut(v,.3,'hx','hz');v.x+=(v.hx-v.x)*k;v.z+=(v.hz-v.z)*k;pushOut(v,.25);v.fly=Math.max(0,v.fly-dt)});
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.4;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);pushOut(P,.4);P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win')pose(meP,'cheers',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(okT>0)pose(meP,'cheers',t*6);else if(gestT>0)pose(meP,'wave',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    myDisc.position.set(P.x,.05,P.z);myDisc.scale.setScalar(R);myRing.position.set(P.x,.07,P.z);myRing.scale.setScalar(R);myRing.material.color.setHex(canSteal()?0xffd447:0x4a9aff);myDisc.material.opacity=inv>0&&Math.sin(t*20)>0?.08:.28;
    {const PR=pR(),f=pulseT/.45;pulseRing.position.set(P.x,.09,P.z);pulseRing.scale.setScalar(f<1?R+(PR-R)*f:PR);pulseRing.material.opacity=f<1?.9*(1-f):(state==='play'?.18:0);pulseRing.material.color.setHex(buff>0?0xffd447:0x8ad0ff)}
    RIV.forEach((r,i)=>{r.g.position.set(r.x,0,r.z);r.g.rotation.y=r.hd;r.sh.position.set(r.x,.06,r.z);if(r.p)pose(r.p,'wave',t*3+i);r.disc.position.set(r.x,.04,r.z);r.disc.scale.setScalar(r.R);r.ring.position.set(r.x,.06,r.z);r.ring.scale.setScalar(r.R)});
    voters.forEach(v=>{v.g.position.set(v.x,v.fly>0?Math.sin(v.fly*Math.PI)*.8:Math.abs(Math.sin(t*4+v.ph))*.05,v.z)});
    BLD.forEach(b=>{const occ=P.z<b.z+b.d/2+.3&&P.z>b.z-b.d/2-b.h*.8-.6&&Math.abs(P.x-b.x)<b.w/2+1;const tg=occ?.28:1;if(Math.abs(b.op-tg)>.01){b.op+=(tg-b.op)*.2;b.mats.forEach(m=>{m.opacity=b.op;m.depthWrite=b.op>.95})}});
    TYS.forEach(ty=>{ty.g.position.set(ty.x,0,ty.z);ty.g.rotation.y=t*2.5});
    spikes.forEach(s=>{});flags.forEach(f=>{f.g.rotation.y=Math.sin(t*2)*.3;f.ring.material.opacity=.4+.3*Math.sin(t*5)});
    if(++mmT%3===0){const W=216,H=128,X=x=>(x+BX0)/(2*BX0)*W,Z=z=>(z+BZ0)/(2*BZ0)*H;mg.clearRect(0,0,W,H);BLD.forEach(b=>{mg.fillStyle=b===ASM?'#6e9e8c':'#5a6274';mg.fillRect(X(b.x-b.w/2),Z(b.z-b.d/2),b.w/(2*BX0)*W,b.d/(2*BZ0)*H)});const VC=['#aab','#4a9aff','#ff4a4a','#ffa040'];voters.forEach(v=>{mg.fillStyle=VC[v.own];mg.fillRect(X(v.x)-1.5,Z(v.z)-1.5,3,3)});RIV.forEach(r=>{mg.strokeStyle=r.cs;mg.lineWidth=2;mg.beginPath();mg.arc(X(r.x),Z(r.z),r.R/(2*BX0)*W,0,6.283);mg.stroke()});flags.forEach(f=>{mg.fillStyle='#ffd447';mg.fillRect(X(f.x)-3,Z(f.z)-3,6,6)});mg.strokeStyle='#fff';mg.lineWidth=2;mg.beginPath();mg.arc(X(P.x),Z(P.z),Math.max(3,R/(2*BX0)*W),0,6.283);mg.stroke();mg.fillStyle='#fff';mg.beginPath();mg.arc(X(P.x),Z(P.z),3,0,6.283);mg.fill();mg.strokeStyle='#8a9ab0';TYS.forEach(ty=>{mg.beginPath();mg.arc(X(ty.x),Z(ty.z),ty.r/(2*BX0)*W,0,6.283);mg.stroke()})}
    /* HUD */
    const m=mine(),c2=cnt(2),c3=cnt(3),pc=x=>Math.round(x/NV*100);
    hpE.textContent='유권자 '+m+' / '+WIN+'명';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>대선 판세 지도</span><small>${state!=='play'?'':canSteal()?'링이 커졌어요 — 붉은 지지층도 K로 흡수!':'회색 유권자 근처에서 K'}</small>`;
    glS.textContent='내 지지율 '+pc(m)+'% (당선 66%)';glU.style.width=Math.min(100,pc(m))+'%';grS.textContent='붉은 당 '+pc(c2)+'% · 주황 당 '+pc(c3)+'%';grU.style.width=Math.min(100,pc(Math.max(c2,c3)))+'%';
    tagE.textContent=state!=='play'?'':canSteal()?'대세론 가능 — 상대 지지층 흡수 OK':'영향력 링 '+Math.round((R/R0-1)*100)+'% / 30% 확장 시 역전 흡수';tagE.classList.toggle('on',canSteal());tagE.style.display=state==='play'?'':'none';
    const al=[];if(state==='play'){if(spikes.some(s=>!s.go))al.push('네거티브 송곳 조준 — 붉은 선에서 비켜요');if(scands.length)al.push('스캔들 폭발 경고 — 분홍 원 밖으로!');if(TYS.some(ty=>hyp(P.x-ty.x,P.z-ty.z)<ty.r+3))al.push('이슈 태풍 접근 — 회오리를 피하세요');if(inRival)al.push(inRival.n+' 세력권 — 내 지지층이 빠져나가요!')}
    alertE.textContent=al.slice(0,3).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(flags.some(f=>hyp(f.x-P.x,f.z-P.z)<1.7))pr='K : 이슈 선점 깃발';else{const PR=pR();const g0=voters.some(v=>v.own===0&&hyp(v.x-P.x,v.z-P.z)<PR),r0=voters.some(v=>v.own>=2&&hyp(v.x-P.x,v.z-P.z)<PR);if(r0&&canSteal())pr='K : 대세론 역전 흡수!';else if(g0)pr='K : 여론 흡입 파동'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(10,10,30,.45) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    const cx=clamp2(P.x*.9,-19,19),cz=clamp2(P.z*.75,-9,9),hh=17+(R-R0)*1.6;cam.position.set(sx+cx,hh-punch*1.2+sy,cz+hh*.72-punch*.8);cam.lookAt(cx,0,cz+.2);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[정치인 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__poDbg={P,voters,RIV,spikes,scands,flags,ty,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),
    get state(){return state},get mist(){return mist},get mine(){return mine()},get R(){return R},get canSteal(){return canSteal()},set spT(v){RIV.forEach(r=>r.spT=v)},set scT(v){scT=v},set flT(v){flT=v},get stats(){return{steals,pulses,flagsGot,hits,lost}}};
  rdFont();
  overlay(`<h2 class="howh">🗳️ 지지율 66%</h2><p>회색 유권자들의 마음이 비어 있다.<br>링을 키워 선거에서 이겨라!</p><p>W A S D 다가가기 · K 끌어들이기<br>붉은 송곳, 스캔들, 태풍은 피해라. 건물 뒤에 숨을 수 있다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_politician={title:'정치인 게임',run};
})();
