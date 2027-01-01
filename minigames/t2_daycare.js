/* ===== 어린이집 교사 게임 — 호기심 대탐험 방어선: 엉금엉금 아기들의 엉뚱한 돌진 막기 & 안전 쿠션 유도 (직업별 미니게임 · 어린이집 교사) =====
 * 아기들이 머리 위 말풍선(콘센트·교구장 문·구슬·물웅덩이)을 향해 엉금엉금! 부딪히거나 혼내면 울음이 터진다.
 * W A S D : 보육실 이동 — 아이 앞길을 가로막고, 바닥 블록은 피한다. 아이와 부딪히면 울음(실수)
 * K       : ① 울고 있는 아이 가까이 = 토닥토닥(울음 연쇄 차단) ② 위험한 곳으로 가는 아이 근처 = 딸랑이로 시선 전환 → 중앙 매트로 유도 ③ 위험물 옆 = 안전 조치(덮개·정리)
 * 모든 원아를 안전하게 놀게 해 하트 게이지 100%를 채우면 클리어. 시간 제한 없음, 점프 키 없음.
 * 실수 = 아이가 위험물에 도착 · 교사와 부딪힘 · 연쇄 울음 폭발 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=9.2,BZ0=5.6,TR=.42,MATR=3.0,RGG=2.0,HUGR=1.8;
const CSS=`#mgDc{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgDc canvas.main{display:block;width:100%;height:100%}
#mgDc .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgDc .hud b{font-size:20px;white-space:nowrap}
#mgDc .hud .mid{text-align:center;font-size:17px}
#mgDc .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgDc .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgDc .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgDc .bar.f i{background:#7ed957}


#mgDc .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgDc .msg.on{opacity:1}
#mgDc .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgDc .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgDc .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgDc .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgDc .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgDc .ov b{font-weight:800;color:#fff3b0}
#mgDc .ov .keys{font-size:15px;color:#ffe9a8}
#mgDc .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgDc .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgDc .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgDc .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgDc .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgDc .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgDc .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgDc .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgDc .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgDc .ic ul.rl li.w{border-left-color:#ff5a48}
#mgDc .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgDc .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgDc .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgDc .ov{padding:20px 16px 44px}#mgDc .ic{gap:10px;padding:26px 22px 22px}#mgDc .ic h2{font-size:34px}#mgDc .ic p.lead{font-size:18px;line-height:1.4}#mgDc .ic ul.rl{gap:6px}#mgDc .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgDc .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgDc .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgDc .ic h2{font-size:36px}#mgDc .ic ul.rl li{font-size:16px}}
#mgDc .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgDc .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgDc .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgDc .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgDc .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgDc .bar{height:5px;margin-top:2px}#mgDc .hud b{font-size:16px}}
@media (pointer:coarse){#mgDc .stick{display:block}#mgDc .btn{display:flex}}







#mgDc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgDc .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDc .radio.on{opacity:1}
#mgDc .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgDc .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgDc .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgDc .radio{top:36px;font-size:11.5px}#mgDc canvas.map{top:34px;width:90px;height:58px}#mgDc .hud b{font-size:16px}}

#mgDc .ov{background:rgba(6,10,6,.94)}
#mgDc .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgDc .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgDc .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgDc .ic ul.rl li b{color:#ffe27a}
#mgDc .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgDc .ic p.lead{font-size:20px}#mgDc .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgDc .ic ul.rl li{font-size:16px}}
#mgDc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgDc .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDc .fade.on{opacity:.85}
#mgDc .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgDc .bigmsg.on{opacity:1;transform:scale(1)}
#mgDc .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgDc .gauge.on{display:block}
#mgDc .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgDc .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgDc .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgDc .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgDc .msg{font-size:28px;color:#fff}
#mgDc .hud b{font-size:22px}
@media (max-width:600px){#mgDc .bigmsg{font-size:44px}}
`;
const CSS2=`#mgDc .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgDc .gbar.l{left:10px}#mgDc .gbar.r{right:10px;text-align:right}
#mgDc .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgDc .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgDc .gbar.l u{background:linear-gradient(90deg,#ff6a6a,#ffd447,#7aff9a)}#mgDc .gbar.r u{background:linear-gradient(90deg,#ffb0d0,#ff5a9a);margin-left:auto}
#mgDc .gbar.hot div{border-color:#ff5a4a;animation:dcp .5s infinite alternate}@keyframes dcp{to{box-shadow:0 0 14px #ff5a4a}}
#mgDc .kids{position:absolute;left:10px;top:70px;display:flex;gap:6px;pointer-events:none}
#mgDc .kids i{width:18px;height:18px;border-radius:50%;border:3px solid #fff;background:#7aff9a;box-shadow:0 1px 4px #0008}#mgDc .kids i.go{background:#ffd447}#mgDc .kids i.cry{background:#ff5a6a;animation:dcq .4s infinite alternate}@keyframes dcq{to{transform:scale(1.25)}}#mgDc .kids i.fol{background:#ff9ad0}
#mgDc .combo{position:absolute;left:14px;top:36%;transform:translateY(-50%);font:900 34px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff9ad0;text-shadow:0 2px 0 #7a1a4a,0 0 14px #ff4aa8;pointer-events:none;opacity:0;transition:opacity .2s}#mgDc .combo.on{opacity:1}#mgDc .combo small{display:block;font-size:13px;color:#fff;text-shadow:0 1px 3px #000}
#mgDc .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgDc .slate{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#fff8ee;border:4px solid #ff8ab8;border-radius:12px;color:#4a2a3a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgDc .slate div{padding:20px 10px}#mgDc .slate small{display:block;font-size:15px;color:#c0507a;margin-top:6px}
#mgDc .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#3a2a4a;border:2px solid #ff8ab8;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgDc .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDcCss')){const s=document.createElement('style');s.id='mgDcCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgDc';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xf3e4d2);scene.fog=new THREE.Fog(0xf3e4d2,40,80);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xfff4ea,0x9a8470,.62));const sun=new THREE.DirectionalLight(0xfff0e0,.32);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndRattle=()=>{for(let i=0;i<5;i++)setTimeout(()=>noise(.05,rnd(2500,4200),2,'bandpass',.1),i*45)};
  const sndGiggle=()=>{[0,.09,.18].forEach((d,i)=>tone(700+i*150+rnd(0,80),900+i*160,.12,'triangle',.09,d))};
  const sndCry=()=>{tone(520,380,.5,'sawtooth',.05);tone(540,360,.5,'triangle',.05,.05)};
  const sndHug=()=>{[392,494,587,784].forEach((f,i)=>tone(f,f,.9,'sine',.1,i*.07))};
  const sndHit=()=>{tone(180,90,.25,'sawtooth',.1);noise(.12,600,1,'lowpass',.18)};
  const sndTrip=()=>{tone(300,120,.3,'square',.06);noise(.1,900,1,'lowpass',.15)};
  const sndCover=()=>{[523,659].forEach((f,i)=>tone(f,f,.25,'triangle',.1,i*.08))};
  const sndWarn=()=>{tone(880,880,.07,'square',.03);tone(880,880,.07,'square',.03,.12)};
  const sndBoom=()=>{noise(.7,400,.6,'lowpass',.3,80);[0,.15,.3].forEach(d=>tone(520,300,.3,'sawtooth',.08,d))};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},i*130));for(let i=0;i<18;i++)setTimeout(()=>sndGiggle(),400+i*220)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);

  /* ---- 보육실 ---- */
  const PAST=['#ffd1dc','#c9e4de','#fff1b8','#cfe0ff','#e6d2ff','#ffd9b8'];
  const floorT=canvasTex(512,512,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=PAST[(x*3+y*5+((x+y)%2?2:0))%PAST.length];g.fillRect(x*64,y*64,64,64);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.strokeRect(x*64+2,y*64+2,60,60);for(let i=0;i<4;i++){g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(x*64+rnd(10,54),y*64+rnd(10,54),rnd(2,5),0,6.283);g.fill()}}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(2.4,1.5);
  flat(new THREE.PlaneGeometry(19.8,12.6),M(0xffffff,{map:floorT}),0,0,0);
  flat(new THREE.PlaneGeometry(60,40),MB(0xe8d4bc),0,-.05,0);
  const wd=M(0xc8956a);BX(20.4,.35,.35,wd,0,.17,6.4);BX(20.4,.35,.35,wd,0,.17,-6.4);BX(.35,.35,12.9,wd,-10.1,.17,0);BX(.35,.35,12.9,wd,10.1,.17,0);
  /* 중앙 안전 매트 */
  const rugT=canvasTex(512,512,(g,w,h)=>{const c=256;[['#ffe27a',250],['#ff9ac0',212],['#9ad8ff',174],['#b8f0c0',136],['#fff6dc',98]].forEach(([col,r])=>{g.fillStyle=col;g.beginPath();g.arc(c,c,r,0,6.283);g.fill()});g.fillStyle='#ffd447';for(let i=0;i<5;i++){const a=i/5*6.283-1.57;g.beginPath();g.arc(c+Math.cos(a)*60,c+Math.sin(a)*60,16,0,6.283);g.fill()}g.fillStyle='#ff6a9a';g.beginPath();g.arc(c,c,26,0,6.283);g.fill()});
  const rug=flat(new THREE.CircleGeometry(MATR,48),new THREE.MeshBasicMaterial({map:rugT,transparent:true}),0,.03,0);
  const rugGlow=flat(new THREE.RingGeometry(MATR-.05,MATR+.15,56),MA(0x7aff9a,.35),0,.05,0);
  /* 모빌 */
  const mob=new THREE.Group();mob.position.set(0,4.4,-2.2);scene.add(mob);const mt=new THREE.Mesh(new THREE.TorusGeometry(1.1,.05,6,24),M(0xc8956a));mt.rotation.x=Math.PI/2;mob.add(mt);for(let i=0;i<5;i++){const a=i/5*6.283;const s=SPH(.22,M([0xff9ac0,0x9ad8ff,0xffe27a,0xb8f0c0,0xe6d2ff][i]),Math.cos(a)*1.1,-.7,Math.sin(a)*1.1,mob);CY(.01,.01,.7,M(0x888888),Math.cos(a)*1.1,-.35,Math.sin(a)*1.1,mob,4)}
  /* 벽 · 창 · 교구장 */
  BX(20.4,5,.4,M(0xfff0e0),0,2.5,-6.9);for(let i=0;i<4;i++){BX(2.4,1.8,.1,MB(0xbfe6ff),-7.5+i*5,3.0,-6.68);BX(2.6,.12,.14,wd,-7.5+i*5,2.1,-6.64)}
  BX(.4,1.4,13,M(0xfff0e0),-10.3,.7,0);BX(.4,1.4,13,M(0xfff0e0),10.3,.7,0);
  const shelf=(x,z,w)=>{BX(w,2.0,.9,wd,x,1.0,z);for(let i=0;i<3;i++)BX(w-.2,.08,.8,M(0xa87848),x,.5+i*.6,z+.05);for(let i=0;i<6;i++)BX(.3,.3,.3,M([0xff9ac0,0x9ad8ff,0xffe27a,0xb8f0c0][i%4]),x-w/2+.5+i*(w-1)/5,.75+(i%2)*.6,z+.2)};
  shelf(-2.6,-6.2,3.2);shelf(1.4,-6.2,3.0);
  /* 위험물 */
  /* 벽 장식 · 만국기 · 그림 · 바닥 놀이 · 인형 */
  {const plane=(w,h,map,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true}));m.position.set(x,y,z);scene.add(m);return m};
    for(let i=0;i<34;i++){const x=-9.7+i*.59,y=4.72-Math.abs(Math.sin(i*.37))*.3,f=new THREE.Mesh(new THREE.ConeGeometry(.24,.46,3),M([0xff7a8a,0xffd447,0x7ac8ff,0x8ae08a,0xc89aff][i%5]));f.position.set(x,y,-6.62);f.rotation.z=Math.PI;f.scale.z=.15;scene.add(f)}
    const art=k=>canvasTex(128,112,(g,w,h)=>{g.fillStyle='#fffdf4';g.fillRect(0,0,w,h);g.fillStyle='#9ad8ff';g.fillRect(6,6,w-12,62);g.fillStyle='#8ad07a';g.fillRect(6,68,w-12,38);g.fillStyle='#ffd447';g.beginPath();g.arc(98,28,13,0,7);g.fill();if(k===0){g.fillStyle='#ff8a6a';g.fillRect(34,54,40,34);g.fillStyle='#b84a3a';g.beginPath();g.moveTo(28,56);g.lineTo(54,30);g.lineTo(80,56);g.fill()}else if(k===1){for(const [x,c] of[[38,'#ff6a9a'],[66,'#c89aff'],[92,'#ff9a3a']]){g.fillStyle='#3a8a3a';g.fillRect(x-2,62,4,32);g.fillStyle=c;g.beginPath();g.arc(x,58,11,0,7);g.fill()}}else{g.fillStyle='#c8864a';g.beginPath();g.arc(56,70,22,0,7);g.fill();g.beginPath();g.arc(38,48,10,0,7);g.arc(74,48,10,0,7);g.fill();g.fillStyle='#3a2a1a';g.beginPath();g.arc(48,66,3,0,7);g.arc(64,66,3,0,7);g.fill()}});
    [-5,0,5].forEach((x,k)=>{plane(1.5,1.3,art(k),x,3.1,-6.68).rotation.z=(k-1)*.05;SPH(.09,M(0xff5a6a),x,3.78,-6.66)});
    for(let i=0;i<4;i++){const x=-7.5+i*5;for(const s of[-1,1]){BX(.42,2,.12,M(0xffa8b8),x+s*1.22,3.05,-6.6);BX(.46,.14,.14,M(0xffd447),x+s*1.22,2.7,-6.56)}}
    const hop=canvasTex(128,384,(g)=>{g.font='900 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#fff';[[32,320,'#ff7a8a'],[32,256,'#ffb040'],[0,192,'#ffd447'],[64,192,'#8ae08a'],[32,128,'#7ac8ff'],[0,64,'#9a9aff'],[64,64,'#c89aff']].forEach(([x,y,c],i)=>{g.fillStyle=c;g.fillRect(x,y,64,64);g.strokeRect(x+3,y+3,58,58);g.fillStyle='#fff';g.fillText(String(i+1),x+32,y+34)})});
    {const m=flat(new THREE.PlaneGeometry(1.5,4.5),new THREE.MeshBasicMaterial({map:hop,transparent:true,opacity:.9,depthWrite:false}),-5.6,.02,1.4);m.rotation.z=.5}
    for(const [x,z,c] of[[9.2,-5.6,0xc8864a],[-9.2,5.5,0xf0a8c0]]){const m=M(c);SPH(.48,m,x,.5,z);SPH(.34,m,x,1.15,z);for(const s of[-1,1]){SPH(.14,m,x+s*.27,1.44,z);SPH(.17,m,x+s*.45,.62,z+.15);SPH(.2,m,x+s*.3,.18,z+.3);SPH(.045,M(0x2a1a14),x+s*.12,1.22,z+.31)}SPH(.14,M(0xfff0dc),x,1.07,z+.28)}
    for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*11.4,z=-3.6+i*3.6;BX(1.4,1.6,2.6,wd,x,.8,z);for(let k=0;k<3;k++)BX(.12,.5,.6,M([0xff9ac0,0x9ad8ff,0xffe27a,0xb8f0c0][(i+k)%4]),x-s*.72,.9,z-.75+k*.75);CY(.35,.25,.4,M(0xd87a50),x,1.8,z,null,10);SPH(.45,M(0x5ab86a),x,2.3,z)}}
  const HZ=[{k:'outlet',x:-6.6,z:-5.3,n:'콘센트'},{k:'door',x:4.8,z:-5.0,n:'교구장 문'},{k:'marble',x:0,z:0,n:'구슬',dyn:true},{k:'puddle',x:7.0,z:3.0,n:'물웅덩이'},{k:'outlet',x:-8.5,z:3.9,n:'콘센트'}];
  BX(.7,.7,.12,M(0xfff6d8),-6.6,.8,-6.65);BX(.08,.2,.14,M(0x333),-6.75,.8,-6.6);BX(.08,.2,.14,M(0x333),-6.45,.8,-6.6);
  BX(.12,.7,.7,M(0xfff6d8),-9.95,.8,3.9);BX(.14,.2,.08,M(0x333),-9.9,.8,3.75);BX(.14,.2,.08,M(0x333),-9.9,.8,4.05);
  BX(3.0,2.0,.9,wd,4.8,1.0,-6.2);BX(.1,1.8,.8,M(0xa87848),3.4,1.0,-5.6).rotation.y=-.9;
  const puddle=flat(new THREE.CircleGeometry(1.0,24),MA(0x5ab0ff,.55),7.0,.06,3.0);puddle.scale.set(1.2,1,.9);
  const marble=SPH(.26,M(0x5a9aff,{emissive:0x103a8a}),0,.3,0);
  const hzRing=HZ.map(h=>flat(new THREE.RingGeometry(.7,.95,28),MA(0xff4a4a,.0),h.x,.08,h.z));
  const hzCush=HZ.map(h=>{const g=new THREE.Group();const c=BX(1.2,.35,1.2,M(0xff9ac0),0,.18,0,g);const ch=flat(new THREE.RingGeometry(.85,1.0,24),MA(0x7aff9a,.8),0,.06,0,g);g.visible=false;scene.add(g);return g});
  /* 소품 장애물 */
  const OBS=[{x:-2.8,z:4.1,r:1.0},{x:6.2,z:-1.4,r:1.0},{x:-8.4,z:-.6,r:1.3}];
  BX(2.0,.6,1.6,M(0xe8c89a),-2.8,.3,4.1);BX(1.9,.1,1.5,M(0xff9ac0),-2.8,.65,4.1);BX(2.0,.6,1.6,M(0xe8c89a),6.2,.3,-1.4);BX(1.9,.1,1.5,M(0x9ad8ff),6.2,.65,-1.4);
  (function slide(){const g=new THREE.Group();BX(1.6,.2,2.6,M(0xff6a5a),0,.9,0,g).rotation.x=.35;BX(.15,1.0,.15,M(0xffd447),-.7,.5,-1.0,g);BX(.15,1.0,.15,M(0xffd447),.7,.5,-1.0,g);BX(1.8,.15,.9,M(0x5aa8ff),0,1.0,-1.1,g);g.position.set(-8.4,0,-.6);scene.add(g)})();
  /* 장난감 블록 */
  const toys=[];const TC=[0xff7a8a,0x7ac8ff,0xffd447,0x8aff9a,0xc89aff];
  function placeToys(){toys.splice(0).forEach(t=>scene.remove(t.m));for(let i=0;i<11;i++){let x,z,k=0;do{x=rnd(-8.4,8.4);z=rnd(-4.8,4.8);k++}while((hyp(x,z)<MATR+.8||HZ.some(h=>h.dyn?false:hyp(h.x-x,h.z-z)<1.8)||OBS.some(o=>hyp(o.x-x,o.z-z)<o.r+.7))&&k<60);const m=BX(.5,.5,.5,M(TC[i%5]),x,.25,z);m.rotation.y=rnd(0,3);toys.push({x,z,m})}}
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(60,30,20,.4)');gr.addColorStop(1,'rgba(60,30,20,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'어린이집 교사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const rat=new THREE.Group();CY(.03,.03,.4,M(0xc8956a),0,0,0,rat,6);SPH(.12,M(0xff6a9a),0,.28,0,rat);rat.position.set(.36,1.2,.32);tG.add(rat);rat.visible=false;
  const SEATS=[0,1,2,3,4].map(i=>{const a=i/5*6.283-1.57;return[Math.cos(a)*1.75,Math.sin(a)*1.75]});
  const KC=[0xff9ac0,0x7ac8ff,0xffd447,0x8aff9a,0xc89aff],KSP=[1.1,1.4,1.25,1.6,1.35];
  const icC=new Map();
  function iconTex(k){if(icC.has(k))return icC.get(k);const t=canvasTex(128,128,(g)=>{g.fillStyle='#fff';g.strokeStyle='#3a2a4a';g.lineWidth=5;g.beginPath();g.moveTo(50,92);g.lineTo(64,120);g.lineTo(78,92);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(64,56,46,0,6.283);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(53,90,22,6);
    if(k==='outlet'){g.fillStyle='#ffe9a0';g.strokeStyle='#8a6a2a';g.lineWidth=3;g.fillRect(42,34,44,44);g.strokeRect(42,34,44,44);g.fillStyle='#333';g.fillRect(52,46,5,16);g.fillRect(71,46,5,16);g.fillStyle='#ff3a3a';g.beginPath();g.arc(88,32,12,0,6.283);g.fill();g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('!',88,39)}
    else if(k==='door'){g.fillStyle='#b07a4a';g.fillRect(44,28,40,56);g.fillStyle='#c8905a';g.fillRect(50,34,28,18);g.fillRect(50,58,28,20);g.fillStyle='#ffd447';g.beginPath();g.arc(76,58,3.5,0,6.283);g.fill();g.fillStyle='#ff3a3a';g.beginPath();g.arc(88,32,12,0,6.283);g.fill();g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('!',88,39)}
    else if(k==='marble'){g.fillStyle='#4a8aff';g.beginPath();g.arc(64,58,24,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(56,49,8,0,6.283);g.fill()}
    else if(k==='drop'){g.fillStyle='#3aa8ff';g.beginPath();g.moveTo(64,26);g.bezierCurveTo(92,54,86,84,64,84);g.bezierCurveTo(42,84,36,54,64,26);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(55,64,6,0,6.283);g.fill()}
    else if(k==='heart'){g.fillStyle='#ff5a8a';g.beginPath();g.moveTo(64,82);g.bezierCurveTo(26,56,44,24,64,44);g.bezierCurveTo(84,24,102,56,64,82);g.fill()}
    else if(k==='cry'){g.fillStyle='#ffe9a0';g.beginPath();g.arc(64,56,26,0,6.283);g.fill();g.strokeStyle='#3a2a4a';g.lineWidth=4;g.beginPath();g.arc(54,52,5,Math.PI,0);g.stroke();g.beginPath();g.arc(74,52,5,Math.PI,0);g.stroke();g.beginPath();g.arc(64,74,9,Math.PI*1.1,Math.PI*1.9);g.stroke();g.fillStyle='#3aa8ff';g.beginPath();g.arc(48,64,4,0,6.283);g.arc(80,64,4,0,6.283);g.fill()}
    else if(k==='star'){g.fillStyle='#ffd447';g.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*Math.PI/5,r=i%2?10:24;g.lineTo(64+Math.cos(a)*r,56+Math.sin(a)*r)}g.closePath();g.fill()}
    else{g.fillStyle='#8a7a9a';[44,64,84].forEach(x=>{g.beginPath();g.arc(x,58,7,0,6.283);g.fill()})}});icC.set(k,t);return t}
  const kids=[];for(let i=0;i<5;i++){const p=mk({male:i%2===0,age:3,skin:[0xffdcc0,0xf2c9a8,0xe6b48c][i%3],hair:[0x2a1a10,0x4a3220,0x1a1410,0x6a4a30,0x2a2030][i],outfit:{top:KC[i],jacket:null,bottom:[0x6a8acf,0xcf8aa0,0x8acfa0,0xcfb86a,0xa08acf][i],shoe:0xffffff}});const g=new THREE.Group();if(p){p.g.scale.multiplyScalar(.7);g.add(p.g)}else{BX(.3,.5,.22,M(KC[i]),0,.4,0,g);BX(.26,.26,.26,M(0xffdcc0),0,.8,0,g)}scene.add(g);
    const bub=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('star'),transparent:true,depthTest:false}));bub.scale.set(1.5,1.5,1);bub.position.y=2.0;bub.renderOrder=10;g.add(bub);bub.userData.k='';
    kids.push({i,g,p,sh:mkShadow(.4),bub,x:SEATS[i][0],z:SEATS[i][1],vx:0,vz:0,st:'play',t:0,pt:rnd(4,8),it:0,tgt:0,sp:KSP[i],blockT:0,side:0,sideT:0,ringT:0,bump:0,hd:0,wx:0,wz:0,wt:0,fallT:0,calmT:0,poutT:0,fuss:rnd(14,28)})}
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[],rings=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='학급 컨디션<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='행복한 보육실<div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const kidsE=document.createElement('div');kidsE.className='kids';kidsE.innerHTML='<i></i><i></i><i></i><i></i><i></i>';wrap.appendChild(kidsE);const kd5=[...kidsE.querySelectorAll('i')];
  const comboE=document.createElement('div');comboE.className='combo';wrap.appendChild(comboE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?80:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const rgRing=flat(new THREE.RingGeometry(RGG-.06,RGG,48),MA(0xff8ab8,.3),0,.12,0);

  /* ---- 상태 ---- */
  const P={x:0,z:3.4,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,hugT=0,hearts=0,cond=100,combo=0,bestCombo=0,hitstop=0,punch=0,comboPop=0,pcd=0,lull=3,beatT=0,beatN=0,mx=0,mz=0,mvT=0,marbleCov=0,winT=0,finWon=false,mCnt=0,rCnt=0,hCnt=0,cCnt=0,chain=0,booms=0,bumps=0,reach=0,trips=0,perf=0;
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
  const stage=()=>hearts<25?0:hearts<50?1:hearts<75?2:3;
  const maxOut=()=>[3,3,4,5][stage()];
  const hzPos=i=>HZ[i].dyn?{x:mx,z:mz}:HZ[i];
  const covered=i=>HZ[i].dyn?marbleCov>0:HZ[i].cov>0;
  HZ.forEach(h=>h.cov=0);

  /* ---- 아이 ---- */
  function setBub(k,key){if(!key){k.bub.visible=false;return}k.bub.visible=true;if(k.bub.userData.k!==key){k.bub.userData.k=key;k.bub.material.map=iconTex(key);k.bub.material.needsUpdate=true}}
  function pickTarget(k){const c=[];HZ.forEach((h,i)=>{if(!covered(i))c.push(i)});if(!c.length)return -1;const free=c.filter(i=>!kids.some(o=>o!==k&&o.st==='go'&&o.tgt===i));return pick(free.length?free:c)}
  function goKid(k){const t=pickTarget(k);if(t<0){k.it=1.5;return}k.tgt=t;k.st='go';k.blockT=0;k.side=0;k.sideT=0;setBub(k,HZ[t].k==='marble'?'marble':HZ[t].k==='puddle'?'drop':HZ[t].k);sndWarn()}
  function cry(k,why,count){if(k.st==='cry')return;k.st='cry';k.t=0;k.ringT=0;setBub(k,'cry');sndCry();if(count===false)return;spk(k.x,.8,k.z,8,[0x6ac8ff,0xffffff],2)}
  function addRing(k){const m=flat(new THREE.RingGeometry(.94,1,36),MA(0x4ab0ff,.6),k.x,.14,k.z);rings.push({x:k.x,z:k.z,r:.3,m,src:k,hit:new Set([k])})}
  function boom(){booms++;mist++;combo=0;cond=55;hearts=clamp2(hearts-6,0,100);fadeDmg=.7;shake=.6;flashA=.4;sndBoom();shout('연쇄 울음 폭발!',1.8);say('모두 달래고 다시 시작해요 (실수 +1)',2.6);kids.forEach(k=>{if(k.st==='cry'||k.st==='fall'||k.st==='go'||k.st==='block'){k.st='calm';k.calmT=1.6;setBub(k,'heart')}});rings.splice(0).forEach(r=>scene.remove(r.m));lull=3}
  function stepKid(k,dt){k.t+=dt;k.bump=Math.max(0,k.bump-dt);
    let tx=null,tz=null,sp=0;
    if(k.st==='play'){k.pt-=dt;k.wt-=dt;k.fuss-=dt;if(k.fuss<=0){k.fuss=rnd(13,25)/(1+.25*stage());if(stage()>=1&&lull<=0&&state==='play'){say('삐진 아이가 울기 시작해요!',1.8);cry(k,'fuss')}}if(k.wt<=0){k.wt=rnd(1.5,3);k.wx=SEATS[k.i][0]+rnd(-.5,.5);k.wz=SEATS[k.i][1]+rnd(-.5,.5)}tx=k.wx;tz=k.wz;sp=.5;setBub(k,null);
      if(k.pt<=0&&k.i<[3,3,4,5][stage()]){k.st='idle';k.it=rnd(.4,1.1)}else if(k.pt<=0)k.pt=rnd(3,6)}
    else if(k.st==='idle'){k.it-=dt;setBub(k,null);if(k.it<=0&&lull<=0){const out=kids.filter(o=>o.st==='go'||o.st==='block').length;if(out<maxOut())goKid(k);else k.it=1}}
    else if(k.st==='go'||k.st==='block'){const hp=hzPos(k.tgt);
      if(covered(k.tgt)){k.st='pout';k.poutT=1.2;setBub(k,'wait');return}
      const dx=hp.x-k.x,dz=hp.z-k.z,d=hyp(dx,dz)||1;let ux=dx/d,uz=dz/d;
      const ex=P.x-k.x,ez=P.z-k.z,ed=hyp(ex,ez);const front=ed<1.7&&(ex*ux+ez*uz)/(ed||1)>.55;
      if(front){k.st='block';k.blockT+=dt;setBub(k,'wait');if(k.blockT>1.6&&!k.sideT){k.side=Math.random()<.5?1:-1;k.sideT=1.6}}else{if(k.st==='block'){k.st='go';setBub(k,HZ[k.tgt].k==='marble'?'marble':HZ[k.tgt].k==='puddle'?'drop':HZ[k.tgt].k)}k.blockT=Math.max(0,k.blockT-dt*.5)}
      if(k.sideT>0){k.sideT-=dt;const px=-uz,pz=ux;ux+=px*k.side*1.3;uz+=pz*k.side*1.3}
      const ln=hyp(ux,uz)||1;ux/=ln;uz/=ln;const wob=Math.sin(k.t*5+k.i)*.25;
      if(k.st==='go'||k.sideT>0){tx=k.x+(ux-uz*wob)*3;tz=k.z+(uz+ux*wob)*3;sp=k.sp*(1+.18*stage())}
      if(d<.85){reach++;mist++;combo=0;cond=clamp2(cond-4,0,100);fadeDmg=.5;shake=.25;sndHit();say(HZ[k.tgt].n+'에 도착했어요! (실수 +1)',1.8);cry(k,'hz');}}
    else if(k.st==='follow'){const s=SEATS[k.i];tx=s[0];tz=s[1];sp=2.1;setBub(k,'heart');
      if(hyp(s[0]-k.x,s[1]-k.z)<.35){k.st='play';k.pt=rnd(9,13);hearts=clamp2(hearts+2*(1+Math.min(combo,10)*.05),0,100);floatT('안전 매트 도착!','#ff7aa8',k.x,2.2,k.z,2.4);sndGiggle();spk(k.x,1,k.z,10,[0xff9ac0,0xffe27a,0xffffff],2.5);rCnt++}}
    else if(k.st==='pout'){k.poutT-=dt;if(k.poutT<=0){k.st='idle';k.it=rnd(.5,1.2)}}
    else if(k.st==='calm'){k.calmT-=dt;if(k.calmT<=0){k.st='idle';k.it=rnd(1.5,2.5)}}
    else if(k.st==='fall'){k.fallT-=dt;if(k.fallT<=0)cry(k,'fall')}
    else if(k.st==='cry'){k.ringT-=dt;if(k.ringT<=0){k.ringT=2.1;addRing(k)}}
    if(tx!==null){const dx=tx-k.x,dz=tz-k.z,d=hyp(dx,dz);if(d>.05){const s=Math.min(sp,d*4);k.vx=dx/d*s;k.vz=dz/d*s}else k.vx=k.vz=0}else{k.vx*=.8;k.vz*=.8}
    k.x+=k.vx*dt;k.z+=k.vz*dt;
    OBS.forEach(o=>{const d=hyp(k.x-o.x,k.z-o.z);if(d<o.r+.3){const a=Math.atan2(k.z-o.z,k.x-o.x);k.x=o.x+Math.cos(a)*(o.r+.3);k.z=o.z+Math.sin(a)*(o.r+.3)}});
    k.x=clamp2(k.x,-BX0,BX0);k.z=clamp2(k.z,-BZ0,BZ0);
    if(k.st==='go'||k.st==='follow'||k.st==='block'){toys.forEach(t=>{if(hyp(t.x-k.x,t.z-k.z)<.4&&k.st!=='fall'){k.st='fall';k.fallT=.9;setBub(k,'cry');sndTrip();say('아이가 블록에 넘어졌어요! 토닥여 주세요',2)}});
      if(k.bump<=0&&hyp(P.x-k.x,P.z-k.z)<TR+.18){k.bump=1.2;bumps++;mist++;combo=0;cond=clamp2(cond-4,0,100);fadeDmg=.5;shake=.2;sndHit();say('아이와 부딪혔어요! (실수 +1)',1.8);cry(k,'bump');const a=Math.atan2(k.z-P.z,k.x-P.x);k.x+=Math.cos(a)*.6;k.z+=Math.sin(a)*.6}}
    else if(k.st==='play'||k.st==='idle'||k.st==='pout'||k.st==='calm'){const d=hyp(P.x-k.x,P.z-k.z);if(d<TR+.35){const a=Math.atan2(P.z-k.z,P.x-k.x);P.x=k.x+Math.cos(a)*(TR+.35);P.z=k.z+Math.sin(a)*(TR+.35)}}}
  /* ---- 울음 파동 ---- */
  function stepRings(dt){for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.r+=2.3*dt;r.m.scale.setScalar(r.r);r.m.material.opacity=.6*(1-r.r/4.6);
      kids.forEach(k=>{if(r.hit.has(k)||k.st==='cry'||k.st==='fall')return;const d=hyp(k.x-r.x,k.z-r.z);if(Math.abs(d-r.r)<.5){r.hit.add(k);if(Math.random()<(k.st==='play'?.5:.9)){chain++;cry(k,'chain');say('울음이 번지고 있어요! 달래 주세요',1.8)}}});
      if(r.r>4.6||(r.src.st!=='cry'&&r.r>1)){scene.remove(r.m);rings.splice(i,1)}}}
  /* ---- K ---- */
  function nearHz(){let b=-1,bd=1.6;HZ.forEach((h,i)=>{if(covered(i))return;const p=hzPos(i),d=hyp(p.x-P.x,p.z-P.z);if(d<bd){bd=d;b=i}});return b}
  function kdown(){if(state!=='play')return;gestT=.45;P.kick=.25;if(pcd>0)return;
    const crying=kids.filter(k=>k.st==='cry'&&hyp(k.x-P.x,k.z-P.z)<HUGR);
    if(crying.length){pcd=.35;hugT=.5;hCnt++;combo++;bestCombo=Math.max(bestCombo,combo);sndHug();flashA=.15;punch=.3;
      kids.forEach(k=>{if(k.st==='cry'&&hyp(k.x-P.x,k.z-P.z)<HUGR+.5){k.st='calm';k.calmT=1.6;setBub(k,'heart');hearts=clamp2(hearts+1.5,0,100);spk(k.x,1,k.z,10,[0xff9ac0,0xffe27a],2.5);floatT('토닥토닥','#ff7aa8',k.x,2.2,k.z,2.2)}});rings.forEach(r=>{if(r.src.st!=='cry')r.r=99});
      wave(0xffb0d0);return}
    const go=kids.filter(k=>(k.st==='go'||k.st==='block')&&hyp(k.x-P.x,k.z-P.z)<RGG&&hyp(k.x,k.z)>2.4);
    if(go.length){pcd=.4;sndRattle();setTimeout(sndGiggle,160);go.forEach(k=>{const hp=hzPos(k.tgt),dx=hp.x-k.x,dz=hp.z-k.z,dl=hyp(dx,dz)||1,ex=P.x-k.x,ez=P.z-k.z,ed=hyp(ex,ez)||1;const perfect=ed<1.4&&(dx*ex+dz*ez)/(dl*ed)>.5;combo++;bestCombo=Math.max(bestCombo,combo);mCnt++;if(perfect)perf++;hearts=clamp2(hearts+(perfect?1.5:.8)*(1+Math.min(combo,10)*.05),0,100);k.st='follow';setBub(k,'heart');floatT(perfect?'까르르! 딱 맞는 유도':'까르르!',perfect?'#ff7aa8':'#ffb0d0',k.x,2.2,k.z,perfect?3:2.2);spk(k.x,1,k.z,perfect?14:8,[0xff9ac0,0xffe27a,0xffffff],3)});punch=.25;wave(0xff9ac0);return}
    const h=nearHz();if(h>=0){pcd=.4;cCnt++;combo++;bestCombo=Math.max(bestCombo,combo);hearts=clamp2(hearts+.8,0,100);if(HZ[h].dyn)marbleCov=10;else HZ[h].cov=10;sndCover();floatT(HZ[h].n+' 안전 조치','#6adf9a',hzPos(h).x,1.8,hzPos(h).z,2.6);spk(hzPos(h).x,.6,hzPos(h).z,10,[0x7aff9a,0xffffff],2.5);
      kids.forEach(k=>{if((k.st==='go'||k.st==='block')&&k.tgt===h){k.st='pout';k.poutT=1.2;setBub(k,'wait')}});return}
    sndTick();pcd=.25;say('매트 밖 아이나 위험물 바로 옆으로 가서 눌러요',1.6)}
  function kup(){}
  const waves=[];function wave(col){const m=flat(new THREE.RingGeometry(.9,1,40),MA(col,.8),P.x,.2,P.z);waves.push({m,t:0})}
  function win(){if(finWon)return;finWon=true;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,guided:mCnt,hugs:hCnt,covers:cCnt,booms,bestCombo,time:Math.round(clock)}};flashA=.9;shout('행복한 보육실!',3.6);say('모두 함께 신나게 놀아요',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>행복한 보육실 완성<small>모든 원아가 안전하게 놀고 있어요</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>행복한 보육실!</h2><p>호기심 대탐험은 무사히 끝났다. 아이들은 웃으며 놀았고, 학부모들이 다음 날 간식을 한가득 보내 왔다!</p><div class="rep"><b>보육 일지</b><br>딸랑이 유도 ${mCnt}번(딱 맞는 유도 ${perf}) · 토닥토닥 ${hCnt}번 · 안전 조치 ${cCnt}번<br>울음 연쇄 ${chain}번 · 연쇄 울음 폭발 ${booms}번 · 최고 콤보 ${bestCombo}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;hearts=0;cond=100;combo=0;bestCombo=0;hitstop=0;punch=0;pcd=0;lull=3;inv=0;finWon=false;mCnt=rCnt=hCnt=cCnt=chain=booms=bumps=reach=trips=perf=0;marbleCov=0;HZ.forEach(h=>h.cov=0);
    rings.splice(0).forEach(r=>scene.remove(r.m));fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));placeToys();mx=rnd(-4,4);mz=rnd(-3,-1);mvT=0;marbleVX=rnd(-1,1);marbleVZ=rnd(-1,1);
    kids.forEach(k=>{k.st='play';k.x=SEATS[k.i][0];k.z=SEATS[k.i][1];k.pt=rnd(3,7)+k.i*1.5;k.vx=k.vz=0;k.wt=0;k.wx=k.x;k.wz=k.z;setBub(k,null)});
    P.x=0;P.z=4.2;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('아이들이 위험한 곳으로 돌진해요 — 앞을 막고 딸랑이로 유도!',3.6)}
  let marbleVX=0,marbleVZ=0;
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const MEL=[392,440,494,440,392,330,392,0,440,494,523,494,440,392,330,0];
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);hugT=Math.max(0,hugT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);comboPop=Math.max(0,comboPop-dt*3);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.t+=dt;const f=w.t/.55;w.m.position.set(P.x,.2,P.z);w.m.scale.setScalar(.6+f*(HUGR+.8));w.m.material.opacity=Math.max(0,.8*(1-f));if(f>=1){scene.remove(w.m);waves.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('보육 시작!',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=MEL[beatN++%MEL.length];if(f){tone(f,f,.55,'sine',.045);tone(f*2,f*2,.3,'sine',.015)}}}
    /* 구슬 */
    if(marbleCov>0){marbleCov-=dt;if(marbleCov<=0){mx=rnd(-5,5);mz=rnd(-4,-1);marbleVX=rnd(-1,1);marbleVZ=rnd(-1,1)}}
    else{mvT-=dt;if(mvT<=0){mvT=rnd(2,4);const a=rnd(0,6.283);marbleVX=Math.cos(a)*1.3;marbleVZ=Math.sin(a)*1.3}mx+=marbleVX*dt;mz+=marbleVZ*dt;if(Math.abs(mx)>8){marbleVX*=-1;mx=clamp2(mx,-8,8)}if(Math.abs(mz)>4.8){marbleVZ*=-1;mz=clamp2(mz,-4.8,4.8)}
      const dm=hyp(mx,mz);if(dm<MATR+.4){const a=Math.atan2(mz,mx);mx=Math.cos(a)*(MATR+.4);mz=Math.sin(a)*(MATR+.4);marbleVX=Math.cos(a)*1.2;marbleVZ=Math.sin(a)*1.2}}
    HZ.forEach(h=>{if(h.cov>0)h.cov-=dt});
    if(state==='play'){clock+=dt;if(lull>0)lull-=dt;
      kids.forEach(k=>stepKid(k,dt));stepRings(dt);
      const cr=kids.filter(k=>k.st==='cry').length;
      if(cr){cond=Math.max(0,cond-(1.2+cr*.9)*dt)}else cond=Math.min(100,cond+2.5*dt);
      if(cond<=0)boom();
      kids.forEach(k=>{if(k.st==='play')hearts=Math.min(100,hearts+.05*dt)});
      if(hearts>=100)win()}
    else if(state==='win'){winT+=dt;kids.forEach((k,i)=>{k.x+=(SEATS[i][0]-k.x)*Math.min(1,dt*3);k.z+=(SEATS[i][1]-k.z)*Math.min(1,dt*3);k.vx=k.vz=0;setBub(k,'star')});if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-7,7),4,rnd(-3,3),6,[0xff9ac0,0xffe27a,0x9ad8ff,0xffffff],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.0;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;
    OBS.forEach(o=>{const d=hyp(P.x-o.x,P.z-o.z);if(d<o.r+TR){const a=Math.atan2(P.z-o.z,P.x-o.x);P.x=o.x+Math.cos(a)*(o.r+TR);P.z=o.z+Math.sin(a)*(o.r+TR)}});
    P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt);
    if(state==='play'&&P.stun<=0)toys.forEach(t=>{if(hyp(t.x-P.x,t.z-P.z)<.55&&inv<=0){P.stun=.8;inv=1;trips++;sndTrip();say('블록을 밟았어요! 잠깐 휘청',1.4);spk(t.x,.5,t.z,6,[0xffd447,0xffffff],2);P.vx=P.vz=0}})}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win')pose(meP,'dance',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(hugT>0)pose(meP,'cheers',t*6);else if(gestT>0)pose(meP,'wave',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    rat.visible=gestT>0&&hugT<=0;rat.rotation.z=Math.sin(t*40)*.4;
    kids.forEach(k=>{k.g.position.set(k.x,0,k.z);const sp=hyp(k.vx,k.vz);if(sp>.15)k.hd+=wrapA(Math.atan2(k.vx,k.vz)-k.hd)*.25;k.g.rotation.y=k.hd;k.sh.position.set(k.x,.06,k.z);
      if(k.p){const s=k.st;if(s==='cry'||s==='fall')pose(k.p,'flinch',t*4+k.i);else if(s==='play')pose(k.p,state==='win'?'dance':sp>.2?'run':'cheers',t*(sp>.2?3:3.5)+k.i);else if(s==='go'||s==='follow')pose(k.p,'run',t*(2.6+sp)+k.i);else pose(k.p,'idle',t+k.i);
        k.g.position.y=s==='play'&&sp<=.2?Math.abs(Math.sin(t*5+k.i))*.08:0}
      k.bub.position.y=1.95+.06*Math.sin(t*4+k.i)});
    /* 위험물 */
    marble.visible=marbleCov<=0;marble.position.set(mx,.28,mz);
    HZ.forEach((h,i)=>{const p=hzPos(i),c=covered(i),tgt=kids.some(k=>(k.st==='go'||k.st==='block')&&k.tgt===i);hzRing[i].position.set(p.x,.08,p.z);hzRing[i].material.opacity=tgt&&!c?.35+.35*Math.abs(Math.sin(t*8)):0;hzCush[i].visible=c;if(c){hzCush[i].position.set(p.x,0,p.z);hzCush[i].children[0].rotation.y=t}});
    rugGlow.material.opacity=.25+.15*Math.sin(t*2);mob.rotation.y=t*.4;
    /* 사정 링 */
    const inR=kids.some(k=>(k.st==='go'||k.st==='block')&&hyp(k.x-P.x,k.z-P.z)<RGG&&hyp(k.x,k.z)>2.4);const cryNear=kids.some(k=>k.st==='cry'&&hyp(k.x-P.x,k.z-P.z)<HUGR);
    rgRing.position.set(P.x,.12,P.z);rgRing.material.opacity=state==='play'?(cryNear?.7:inR?.6:.18):0;rgRing.material.color.setHex(cryNear?0x6ac8ff:inR?0xffd447:0xff8ab8);rgRing.scale.setScalar(cryNear?HUGR/RGG:1);
    /* HUD */
    const stN=kids.filter(k=>k.st==='cry'||k.st==='fall').length;
    hpE.textContent='아이 '+kids.filter(k=>k.st==='play').length+' / 5 안전';rtE.textContent='실수 '+mist;midE.innerHTML=`<span>어린이집 보육실</span><small>${['잔잔한 오전','호기심 폭발','대탐험 시간','난장판 직전'][stage()]}</small>`;
    glU.style.width=cond+'%';grU.style.width=(state==='win'?100:hearts)+'%';gl.classList.toggle('hot',cond<35);
    kids.forEach((k,i)=>{kd5[i].className=k.st==='cry'||k.st==='fall'?'cry':k.st==='go'||k.st==='block'?'go':k.st==='follow'?'fol':''});
    const ck=combo>=2?combo:0;if(comboE._k!==ck){comboE._k=ck;comboE.innerHTML=ck?`콤보 ×${ck}<small>하트 보너스 +${Math.round(Math.min(combo,10)*5)}%</small>`:'';comboE.classList.toggle('on',!!ck);if(ck)comboPop=.5}comboE.style.transform=`translateY(-50%) scale(${1+comboPop*.6})`;
    let pr='';if(state==='play'){if(cryNear)pr='K : 토닥토닥 안아주기';else if(inR)pr='K : 딸랑이로 시선 전환';else if(stN)pr='울고 있는 아이에게 가까이!';else if(nearHz()>=0)pr='K : 안전 조치 ('+HZ[nearHz()].n+')'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=stN?'radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(40,80,200,.35) 100%)':'radial-gradient(circle,rgba(0,0,0,0) 62%,rgba(120,60,40,.25) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    cam.position.set(sx+P.x*.08,15.4-punch*1.2+sy,11.4-punch*.8);cam.lookAt(P.x*.06,0,.5);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[어린이집 교사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__dcDbg={P,kids,HZ,toys,rings,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),RGG,HUGR,SEATS,hzPos,covered,
    get state(){return state},get hearts(){return hearts},get cond(){return cond},get mist(){return mist},get combo(){return combo},get stage(){return stage()},set hearts(v){hearts=v},set lull(v){lull=v},get stats(){return{mCnt,hCnt,cCnt,chain,booms,bumps,reach,trips,perf,bestCombo}}};
  rdFont();
  overlay(`<h2 class="howh">🧸 아기들의 대탈주</h2><p>아기들이 위험한 곳으로만 돌진한다.<br>앞길을 막고 안전 매트로 데려가라!</p><p>W A S D 걷기 · K 딸랑이 / 토닥이기 / 위험물 치우기<br>아이와 부딪히면 운다. 울음은 번지기 전에 달래라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_daycare={title:'어린이집 교사 게임',run};
})();
