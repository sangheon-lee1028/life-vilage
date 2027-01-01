/* ===== 법조인 게임 — 증언 타임라인 꼬투리 잡기: 앞뒤 안 맞는 시계바늘 모순 엮기 (직업별 미니게임 · 법조인) =====
 * 법정 바닥에 증인 A·B·C와 CCTV 기록의 타임라인(오전 9시~11시)이 레일처럼 깔려 있다.
 * W A S D : 법정 이동 — 회전하는 '억지 변명 파동'과 떠다니는 붉은 왜곡 노드를 피해 증언 노드로 간다
 * K       : 노드 위에서 ① 첫 번째 모순 핀 고정 ② 충돌하는 두 번째 노드 위에서 다시 K = 모순 적발 빔 (틀리면 핀이 풀리고 신뢰도 하락)
 * 모순 규칙: 서로 다른 기록 · 같은 장소 · 5분 이내 · 한쪽은 '아무도 없었다', 한쪽은 '누군가 있었다'. 4쌍을 모두 엮으면 클리어.
 * 시간 제한 없음, 점프 없음. 실수 = 틀린 연결 · 변명 파동/왜곡 노드 피격 · 신뢰도 붕괴 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=10.2,BZ0=5.9,TR=.4,NR=1.5;
const CSS=`#mgLw{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgLw canvas.main{display:block;width:100%;height:100%}
#mgLw .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgLw .hud b{font-size:20px;white-space:nowrap}
#mgLw .hud .mid{text-align:center;font-size:17px}
#mgLw .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgLw .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgLw .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgLw .bar.f i{background:#7ed957}


#mgLw .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgLw .msg.on{opacity:1}
#mgLw .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgLw .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgLw .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgLw .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgLw .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgLw .ov b{font-weight:800;color:#fff3b0}
#mgLw .ov .keys{font-size:15px;color:#ffe9a8}
#mgLw .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgLw .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgLw .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgLw .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgLw .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgLw .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgLw .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgLw .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgLw .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgLw .ic ul.rl li.w{border-left-color:#ff5a48}
#mgLw .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgLw .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgLw .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgLw .ov{padding:20px 16px 44px}#mgLw .ic{gap:10px;padding:26px 22px 22px}#mgLw .ic h2{font-size:34px}#mgLw .ic p.lead{font-size:18px;line-height:1.4}#mgLw .ic ul.rl{gap:6px}#mgLw .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgLw .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgLw .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgLw .ic h2{font-size:36px}#mgLw .ic ul.rl li{font-size:16px}}
#mgLw .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgLw .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgLw .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgLw .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgLw .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgLw .bar{height:5px;margin-top:2px}#mgLw .hud b{font-size:16px}}
@media (pointer:coarse){#mgLw .stick{display:block}#mgLw .btn{display:flex}}







#mgLw canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgLw .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgLw .radio.on{opacity:1}
#mgLw .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgLw .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgLw .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgLw .radio{top:36px;font-size:11.5px}#mgLw canvas.map{top:34px;width:90px;height:58px}#mgLw .hud b{font-size:16px}}

#mgLw .ov{background:rgba(6,10,6,.94)}
#mgLw .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgLw .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgLw .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgLw .ic ul.rl li b{color:#ffe27a}
#mgLw .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgLw .ic p.lead{font-size:20px}#mgLw .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgLw .ic ul.rl li{font-size:16px}}
#mgLw canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgLw .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgLw .fade.on{opacity:.85}
#mgLw .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgLw .bigmsg.on{opacity:1;transform:scale(1)}
#mgLw .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgLw .gauge.on{display:block}
#mgLw .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgLw .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgLw .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgLw .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgLw .msg{font-size:28px;color:#fff}
#mgLw .hud b{font-size:22px}
@media (max-width:600px){#mgLw .bigmsg{font-size:44px}}
`;
const CSS2=`#mgLw{background:#0b0f1e}
#mgLw .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgLw .gbar.l{left:10px}#mgLw .gbar.r{right:10px;text-align:right}
#mgLw .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgLw .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgLw .gbar.l u{background:linear-gradient(90deg,#ff6a6a,#ffd447,#7ad0ff)}#mgLw .gbar.r u{background:linear-gradient(90deg,#ffd447,#fff3a0);margin-left:auto}
#mgLw .gbar.hot div{border-color:#ff5a4a;animation:lwp .5s infinite alternate}@keyframes lwp{to{box-shadow:0 0 14px #ff5a4a}}
#mgLw .kids{position:absolute;left:10px;top:70px;display:flex;gap:6px;pointer-events:none}
#mgLw .kids i{width:20px;height:20px;border-radius:5px;border:3px solid #fff;background:#3a4260;box-shadow:0 1px 4px #0008}#mgLw .kids i.go{background:#ffd447;animation:lwq .4s infinite alternate}#mgLw .kids i.fol{background:#7aff9a}@keyframes lwq{to{transform:scale(1.25)}}
#mgLw .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgLw .slate{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#f4ecd8;border:4px solid #c8a24a;border-radius:12px;color:#2a2418;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0007;z-index:30;pointer-events:none}
#mgLw .slate div{padding:20px 10px}#mgLw .slate small{display:block;font-size:15px;color:#8a6a1a;margin-top:6px}
#mgLw .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1d2236;border:2px solid #c8a24a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgLw .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgLwCss')){const s=document.createElement('style');s.id='mgLwCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgLw';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c140e);scene.fog=new THREE.Fog(0x1c140e,40,80);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xdfe6ff,0x6a5a48,.95));const sun=new THREE.DirectionalLight(0xfff0d8,.5);sun.position.set(-4,16,10);scene.add(sun);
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
  const sndPin=()=>{tone(880,1320,.18,'triangle',.12);tone(1760,1760,.25,'sine',.05,.06)};
  const sndBeam=()=>{noise(.35,1800,1,'bandpass',.14,300);[523,659,784,1047].forEach((f,i)=>tone(f,f,.6,'sine',.12,i*.07))};
  const sndBad=()=>{tone(220,110,.3,'sawtooth',.09);tone(233,116,.3,'square',.04,.04)};
  const sndHit=()=>{tone(180,80,.25,'sawtooth',.1);noise(.12,600,1,'lowpass',.18)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWarn=()=>{tone(740,740,.07,'square',.03);tone(740,740,.07,'square',.03,.12)};
  const sndGavel=()=>{noise(.12,300,1,'lowpass',.3);tone(160,70,.2,'square',.12)};
  const sndWin=()=>{sndGavel();setTimeout(sndGavel,260);[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.1,'sine',.13);tone(f*2,f*2,.5,'triangle',.04)},500+i*130))};

  /* ---- 법정 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4a3626';g.fillRect(0,0,w,h);for(let y=0;y<8;y++){const o=(y%2)*64;for(let x=-1;x<5;x++){const sh=rnd(-10,10);g.fillStyle=`rgb(${74+sh},${54+sh},${38+sh})`;g.fillRect(x*128+o+2,y*64+2,124,60);g.strokeStyle='rgba(20,10,4,.5)';g.lineWidth=2;g.strokeRect(x*128+o+2,y*64+2,124,60)}}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(3.4,2);
  flat(new THREE.PlaneGeometry(23.2,14),M(0xffffff,{map:floorT}),0,0,0);
  flat(new THREE.PlaneGeometry(70,50),MB(0x1a1e34),0,-.05,0);
  const wd=M(0x6a4a30),wd2=M(0x8a6240);
  BX(24,.4,.4,wd,0,.2,7.1);BX(24,.4,.4,wd,0,.2,-7.1);BX(.4,.4,14.6,wd,-11.7,.2,0);BX(.4,.4,14.6,wd,11.7,.2,0);
  /* 뒷벽 · 재판관석 */
  const panT=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#3e2818';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=i*128+10;const gr=g.createLinearGradient(x,0,x+108,0);gr.addColorStop(0,'#5a3a22');gr.addColorStop(.5,'#6a4628');gr.addColorStop(1,'#52341e');g.fillStyle=gr;g.fillRect(x,18,108,h-36);g.strokeStyle='rgba(255,220,160,.18)';g.lineWidth=3;g.strokeRect(x+8,28,92,h-56);g.strokeStyle='rgba(0,0,0,.35)';g.strokeRect(x+12,32,92,h-56);for(let k=0;k<9;k++){g.strokeStyle='rgba(30,16,6,.18)';g.lineWidth=1;g.beginPath();g.moveTo(x+12+k*10+rnd(-2,2),34);g.lineTo(x+12+k*10+rnd(-3,3),h-34);g.stroke()}}g.fillStyle='#c8a050';g.fillRect(0,0,w,6)});panT.wrapS=THREE.RepeatWrapping;
  const plT=panT.clone();plT.wrapS=THREE.RepeatWrapping;plT.repeat.set(6,1);plT.needsUpdate=true;
  flat(new THREE.PlaneGeometry(26,2.4),M(0x3a2414),0,-.01,-8);
  BX(26,3.4,.4,M(0xffffff,{map:plT}),0,1.7,-9.1);BX(26,4,.4,M(0xd6cab4),0,5.4,-9.1);BX(26,.25,.5,M(0xb08a48),0,3.45,-9.0);BX(26,.35,.6,M(0x5a3a22),0,7.3,-9.0);
  for(let i=0;i<6;i++){const x=-11+i*4.4;if(Math.abs(x)<3)continue;BX(.6,7.4,.6,M(0x4a301c),x,3.7,-8.8);BX(.8,.3,.8,M(0xb08a48),x,7.3,-8.8)}
  const swT=plT.clone();swT.repeat.set(4,1);swT.needsUpdate=true;
  [-1,1].forEach(sd=>{BX(.4,3.4,19,M(0xffffff,{map:swT}),sd*12.6,1.7,-.4);BX(.4,4,19,M(0xd6cab4),sd*12.6,5.4,-.4);for(let k=0;k<2;k++){const wz=-4+k*6;BX(.45,2.6,2.2,MB(0xbfd8ff),sd*12.55,5.2,wz);BX(.5,.12,2.4,M(0x5a3a22),sd*12.5,5.2,wz);BX(.5,2.7,.12,M(0x5a3a22),sd*12.5,5.2,wz)}});
  for(let k=0;k<3;k++){const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.2,14),MA(0xfff2c8,.05));sh.position.set(-8+k*2.6,3.4,-3+k*3);sh.rotation.set(-1.0,0,-.55);scene.add(sh)}
  /* 법원 휘장 */
  (function emblem(){const m=new THREE.Mesh(new THREE.CircleGeometry(1.0,40),MB(0xffffff,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#1c2a4a';g.beginPath();g.arc(128,128,124,0,6.283);g.fill();g.strokeStyle='#e8c25a';g.lineWidth=10;g.stroke();g.lineWidth=3;g.beginPath();g.arc(128,128,104,0,6.283);g.stroke();g.strokeStyle='#ffd86a';g.fillStyle='#ffd86a';g.lineWidth=7;g.beginPath();g.moveTo(128,52);g.lineTo(128,190);g.moveTo(66,84);g.lineTo(190,84);g.moveTo(96,206);g.lineTo(160,206);g.stroke();[[66,84],[190,84]].forEach(([x,y])=>{g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-26,y+54);g.moveTo(x,y);g.lineTo(x+26,y+54);g.stroke();g.beginPath();g.arc(x,y+54,28,0,Math.PI);g.fill()});g.beginPath();g.arc(128,48,9,0,6.283);g.fill()}),transparent:true}));m.position.set(0,4.15,-8.88);scene.add(m);
    const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.6),MB(0xffffff,{map:canvasTex(340,60,(g,w,h)=>{g.fillStyle='#2a1a0e';g.fillRect(0,0,w,h);g.strokeStyle='#c8a050';g.lineWidth=4;g.strokeRect(3,3,w-6,h-6);g.fillStyle='#ffe2a0';g.font='400 36px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText('서울중앙법원 제1법정',w/2,43)})}));pl.position.set(0,2.78,-8.88);scene.add(pl)})();
  /* 국기 */
  [[-5.6,0],[5.6,1]].forEach(([x,k])=>{CY(.05,.06,3.4,M(0xe0c070),x,1.7,-8.3,null,8);SPH(.1,M(0xffd447),x,3.45,-8.3);const f=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.8),new THREE.MeshLambertMaterial({side:THREE.DoubleSide,map:canvasTex(120,80,(g,w,h)=>{if(k===0){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d03030';g.beginPath();g.arc(60,40,17,Math.PI,0);g.fill();g.fillStyle='#2050a0';g.beginPath();g.arc(60,40,17,0,Math.PI);g.fill();g.fillStyle='#222';[[18,15],[102,15],[18,65],[102,65]].forEach(q=>g.fillRect(q[0]-7,q[1]-5,14,10))}else{g.fillStyle='#1c2a4a';g.fillRect(0,0,w,h);g.strokeStyle='#e8c25a';g.lineWidth=4;g.beginPath();g.arc(60,40,22,0,6.283);g.stroke();g.beginPath();g.moveTo(60,22);g.lineTo(60,58);g.moveTo(42,30);g.lineTo(78,30);g.stroke()}})}));f.position.set(x+.62,2.9,-8.3);f.rotation.y=.25;scene.add(f)});
  BX(9,1.5,1.5,wd,0,.75,-7.0);BX(9.4,.18,1.7,wd2,0,1.55,-7.0);BX(2.2,.12,1.0,M(0x222),0,1.7,-6.6);BX(9.6,.6,2.2,M(0x4a301c),0,.3,-8.0);
  for(let i=0;i<3;i++)BX(2.6,1.1,.05,M(0x5a3a22),-3+i*3,.75,-6.22);BX(9.2,.08,.08,M(0xc8a050),0,1.42,-6.22);BX(9.2,.08,.08,M(0xc8a050),0,.12,-6.22);
  ['배석판사','재판장','배석판사'].forEach((n,i)=>{const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.3),MB(0xffffff,{map:canvasTex(160,40,(g,w,h)=>{g.fillStyle='#e8d8a8';g.fillRect(0,0,w,h);g.fillStyle='#2a1a0e';g.font='400 26px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(n,w/2,30)})}));pl.position.set(-2.8+i*2.8,1.78,-6.3);pl.rotation.x=-.5;scene.add(pl)});
  /* 서기석 */
  BX(3.2,.9,.8,wd,-6.6,.45,-6.6);BX(3.4,.08,.9,wd2,-6.6,.92,-6.6);BX(.6,.04,.4,M(0x222),-6.6,.98,-6.6);
  const gav=new THREE.Group();gav.position.set(1.6,1.8,-6.6);scene.add(gav);CY(.05,.05,.7,M(0xc8956a),0,.1,0,gav,6).rotation.z=1.2;BX(.22,.22,.4,M(0x6a4020),-.3,.4,0,gav);
  (function scale(){const g=new THREE.Group();g.position.set(-1.6,1.8,-6.6);scene.add(g);CY(.04,.04,.9,M(0xe8c040),0,.5,0,g,6);BX(1.1,.05,.05,M(0xe8c040),0,.95,0,g);BX(.4,.04,.4,M(0xffe27a),-.5,.7,0,g);BX(.4,.04,.4,M(0xffe27a),.5,.7,0,g)})();
  /* 방청석 난간 */
  BX(24,.7,.2,wd2,0,.35,6.9);
  /* 바닥 융단 · 벽 초상화와 깃발 · 모서리 화분 · 벽등 */
  {const rug=canvasTex(1024,600,(g,w,h)=>{g.fillStyle='#6a1e28';g.fillRect(0,0,w,h);g.strokeStyle='#d8b050';g.lineWidth=12;g.strokeRect(16,16,w-32,h-32);g.lineWidth=4;g.strokeRect(40,40,w-80,h-80);g.beginPath();g.arc(w/2,h/2,190,0,7);g.stroke();g.beginPath();g.arc(w/2,h/2,160,0,7);g.stroke();g.fillStyle='rgba(216,176,80,.5)';for(let x=76;x<w-60;x+=44)for(const y of[62,h-62]){g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillRect(-8,-8,16,16);g.restore()}g.font='900 190px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('⚖',w/2,h/2+6)});
    flat(new THREE.PlaneGeometry(21.6,12),new THREE.MeshLambertMaterial({map:rug,transparent:true,opacity:.6,depthWrite:false}),0,.012,0);
    const face=k=>canvasTex(128,160,(g,w,h)=>{g.fillStyle='#c8a050';g.fillRect(0,0,w,h);g.fillStyle=['#3a4a5a','#4a3a3a','#3a4a3a','#4a3a52'][k];g.fillRect(10,10,w-20,h-20);g.fillStyle='#1a1418';g.fillRect(30,108,68,42);g.fillStyle='#f0c8a4';g.beginPath();g.arc(64,74,26,0,7);g.fill();g.fillStyle=['#e8e4d8','#3a2a20','#8a8a90','#1a1418'][k];g.beginPath();g.arc(64,64,28,Math.PI,0);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(52,108);g.lineTo(64,128);g.lineTo(76,108);g.fill()});
    [-9.6,-7.4,7.4,9.6].forEach((x,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.75),new THREE.MeshBasicMaterial({map:face(k)}));m.position.set(x,5.2,-8.88);scene.add(m)});
    for(const s of[-1,1]){BX(1.1,2.6,.08,M(0x7a1e2a),s*3.6,5.1,-8.86);BX(1.26,.12,.14,M(0xd8b050),s*3.6,6.45,-8.86);const e=new THREE.Mesh(new THREE.CircleGeometry(.32,20),MB(0xd8b050));e.position.set(s*3.6,5.4,-8.8);scene.add(e);
      for(const z of[-6.2,5.4]){CY(.4,.3,.6,M(0x8a4a30),s*11.2,.3,z,null,12);for(let k=0;k<9;k++)SPH(.34,M(k%2?0x3a7a44:0x4a9050),s*11.2+((k%3)-1)*.22,.85+k*.12,z+((k%2)-.5)*.3)}
      for(let k=0;k<3;k++){const z=-7+k*5.4;BX(.18,.5,.3,M(0xc8a050),s*12.3,3.9,z);SPH(.2,MB(0xffe8a8),s*12.15,4.25,z)}}}
  /* 타임라인 눈금 */
  const LANES=[{n:'증인 A',z:-4.2,c:0x5ab0ff,s:'#5ab0ff'},{n:'증인 B',z:-1.4,c:0xffb454,s:'#ffb454'},{n:'증인 C',z:1.4,c:0x7aff9a,s:'#7aff9a'},{n:'CCTV 기록',z:4.2,c:0xc89aff,s:'#c89aff'}];
  const XM=m=>(m-600)*.15;
  const hhmm=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
  LANES.forEach(L=>{flat(new THREE.PlaneGeometry(20.6,.45),MA(L.c,.28),0,.05,L.z);flat(new THREE.PlaneGeometry(20.6,.1),MA(L.c,.85),0,.07,L.z);
    const lb=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='400 38px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#000';g.strokeText(L.n,w/2,44);g.fillStyle=L.s;g.fillText(L.n,w/2,44)}),transparent:true,depthTest:false}));lb.scale.set(2.6,.65,1);lb.position.set(-10.6,.9,L.z+.9);lb.renderOrder=9;scene.add(lb)});
  [540,570,600,630,660].forEach(m=>{flat(new THREE.PlaneGeometry(.08,9.8),MA(0xffffff,.1),XM(m),.04,0);
    const t=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,48,(g,w,h)=>{g.font='400 30px "Do Hyeon",sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000';const s=hhmm(m);g.strokeText(s,w/2,34);g.fillStyle='#e8eeff';g.fillText(s,w/2,34)}),transparent:true,depthTest:false}));t.scale.set(1.3,.5,1);t.position.set(XM(m),.3,6.45);t.renderOrder=9;scene.add(t)});
  /* ---- 노드 데이터 ---- */
  const PLC={역:'#5a8aff',카페:'#d08a4a',은행:'#4ac07a',주차장:'#9aa0b0',골목:'#a06ad8',사무실:'#3ac0c0'};
  const ND=[[0,550,'사무실','출근했다','P'],[0,600,'역','혼자 있었다','E'],[0,640,'주차장','B를 봤다','P'],
    [1,570,'카페','아무도 못 봤다','E'],[1,585,'역','표를 샀다','P'],[1,640,'주차장','차가 없었다','E'],
    [2,540,'골목','산책 중이었다','E'],[2,570,'카페','둘이 커피 마셨다','P'],[2,620,'은행','아무도 없었다','E'],
    [3,570,'골목','행인 없음','E'],[3,600,'역','2명이 서 있음','P'],[3,620,'은행','차량이 정차함','P']];
  const nodes=ND.map(([l,m,pl,t,k],i)=>({i,l,m,pl,t,k,x:XM(m),z:LANES[l].z,done:false}));
  const why=(a,b)=>{if(a.l===b.l)return'같은 증인의 기록이에요';if(a.pl!==b.pl)return'장소가 달라요';if(a.m!==b.m)return'시각이 달라요';if(a.k===b.k)return'말이 서로 어긋나지 않아요';return null};
  const pairs=[];nodes.forEach(a=>nodes.forEach(b=>{if(a.i<b.i&&!why(a,b))pairs.push([a,b])}));pairs.sort((p,q)=>p[0].m-q[0].m);nodes.forEach(n=>{n.pr=pairs.find(p=>p.includes(n))||null});
  const partnerOf=n=>n&&n.pr?(n.pr[0]===n?n.pr[1]:n.pr[0]):null;
  const target=()=>pairs.find(p=>!p[0].done);
  const cardC={};
  function cardTex(n,done){const key=n.i+(done?'d':'n');if(cardC[key])return cardC[key];const L=LANES[n.l];const t=canvasTex(280,176,(g,w,h)=>{
    g.fillStyle=done?'#3a2f10':'#1a2036';g.strokeStyle=done?'#ffd447':L.s;g.lineWidth=7;g.beginPath();g.roundRect?g.roundRect(4,4,w-8,h-8,16):g.rect(4,4,w-8,h-8);g.fill();g.stroke();
    g.fillStyle=done?'#ffd447':L.s;g.fillRect(14,14,w-28,8);
    g.textAlign='left';g.font='400 46px "Do Hyeon","Noto Sans KR",sans-serif';g.fillStyle='#fff';g.fillText(hhmm(n.m),20,72);
    g.fillStyle=PLC[n.pl];g.beginPath();g.arc(150,56,13,0,6.283);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();
    g.font='400 36px "Do Hyeon","Noto Sans KR",sans-serif';g.fillStyle='#fff';g.fillText(n.pl,172,70);
    g.font='700 27px "Noto Sans KR",sans-serif';g.fillStyle=done?'#ffe9a0':'#cfe0ff';let s='"'+n.t+'"',sz=27;while(g.measureText(s).width>240&&sz>16){sz--;g.font='700 '+sz+'px "Noto Sans KR",sans-serif'}g.fillText(s,20,126);
    if(done){g.save();g.translate(w-70,h-34);g.rotate(-.25);g.strokeStyle='#ff5a48';g.lineWidth=4;g.strokeRect(-46,-18,92,34);g.fillStyle='#ff5a48';g.font='400 28px "Do Hyeon",sans-serif';g.textAlign='center';g.fillText('모순!',0,9);g.restore()}
    });cardC[key]=t;return t}
  nodes.forEach(n=>{const L=LANES[n.l];const g=new THREE.Group();g.position.set(n.x,0,n.z);scene.add(g);n.g=g;
    n.pil=CY(.38,.46,.6,M(L.c,{emissive:L.c,emissiveIntensity:.35}),0,.3,0,g,12);n.cap=CY(.5,.5,.08,M(0xffffff),0,.64,0,g,16);
    n.halo=flat(new THREE.RingGeometry(.6,.85,28),MA(0xffffff,0),0,.09,0,g);
    n.sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cardTex(n,false),transparent:true,depthTest:false}));n.sp.scale.set(2.35,1.46,1);n.sp.position.set(0,1.75,-.1);n.sp.renderOrder=8;g.add(n.sp)});
  /* ---- 변명 파동 · 왜곡 노드 ---- */
  const SWD=[[-5.4,-2.8,.8],[5.4,2.8,-.85],[0,0,.7],[5.4,-2.8,-.75]];
  const sweepers=SWD.map(([x,z,w],i)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.34,.4,.5,M(0x8a1a2a,{emissive:0x600010}),0,.25,0,g,10);
    const arm=BX(4.3,.14,.5,MA(0xff3a4a,.0),0,.35,0,g);const core=BX(4.3,.04,.12,MA(0xffd0d0,.0),0,.4,0,g);const ring=flat(new THREE.RingGeometry(2.1,2.2,48),MA(0xff3a4a,.0),0,.07,0,g);
    return{x,z,w,a:rnd(0,6.28),on:false,arm:0,g,am:arm,cm:core,rm:ring,i}});
  const orbs=[0,1,2].map(i=>{const m=SPH(.42,M(0xff2a3a,{emissive:0x9a0010}),0,.7,0);const gl=SPH(.7,MA(0xff4a5a,.25),0,0,0,m);return{m,gl,cx:[-6.5,3,7][i],cz:[2.8,-2.8,0][i],ax:[2.8,3.2,2.2][i],az:[1.5,1.4,2.0][i],fx:[.55,.45,.7][i],fz:[.8,.65,.5][i],ph:i*2,on:false,x:0,z:0,hot:0}});
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};
  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'법조인',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const pinMark=SPH(.14,M(0xffd447,{emissive:0xffa000}),0,0,0);pinMark.visible=false;
  const wits=[0,1,2].map(i=>{const p=mk({male:i!==1,age:[34,46,28][i],skin:[0xf2c9a8,0xe6b48c,0xffdcc0][i],hair:[0x2a1a10,0x4a3220,0x1a1410][i],outfit:{top:[0x5a7ab0,0xb07a3a,0x4a9a6a][i],jacket:null,bottom:0x333a4a,shoe:0x222222}});const g=new THREE.Group();if(p)g.add(p.g);else{BX(.4,.7,.3,M(LANES[i].c),0,.6,0,g);BX(.3,.3,.3,M(0xffdcc0),0,1.15,0,g)}g.position.set(-10.9,0,LANES[i].z);g.rotation.y=Math.PI/2;scene.add(g);BX(1.3,.2,1.3,M(0x5a4030),-10.9,.1,LANES[i].z);return{p,g,fl:0}});
  (function cctv(){const g=new THREE.Group();g.position.set(-10.9,0,LANES[3].z);scene.add(g);CY(.06,.06,1.7,M(0x555a66),0,.85,0,g,6);BX(.8,.45,.45,M(0x2a2e3a),0,1.8,0,g);const lens=CY(.15,.15,.25,M(0x111),.5,1.8,0,g,8);lens.rotation.z=Math.PI/2;const led=SPH(.07,M(0xff2a2a,{emissive:0xff0000}),-.3,1.98,.24,g);g.userData.led=led;window.__lwLed=led})();

  /* 재판부 · 서기 · 방청객 */
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const ROBE={top:0x15151c,jacket:0x15151c,bottom:0x15151c,shoe:0x111111};
  const judges=[0,1,2].map(i=>{const p=mk({male:i!==2,costume:'법조인',noProp:true,age:[52,61,44][i],skin:[0xf0c8a4,0xe8bc98,0xf6d2b4][i],hair:[0x2a2a2a,0x9a9a9a,0x1a1410][i],outfit:ROBE});const g=new THREE.Group();if(p)g.add(p.g);else BX(.5,.9,.35,M(0x15151c),0,.9,0,g);g.position.set(-2.8+i*2.8,.6,-8.05);scene.add(g);BX(.42,.06,.1,M(0xf4f4f4),0,1.42,.17,g);BX(.06,.18,.04,M(0xb03030),0,1.32,.2,g);return{p,g}});
  const clerk=(()=>{const p=mk({male:false,age:30,skin:0xf6d2b4,hair:0x2a1a10,outfit:{top:0x2a3248,jacket:null,bottom:0x2a3248,shoe:0x111}});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(-6.6,0,-7.35);scene.add(g);return{p,g}})();
  flat(new THREE.PlaneGeometry(26,5),M(0x6a1e22),0,-.01,9.6);
  const crowd=[];for(let r=0;r<2;r++){const bz=7.9+r*1.25;BX(22,.45,.5,wd2,0,.42,bz+.25);BX(22,.8,.12,wd,0,.85,bz+.55);for(let i=0;i<8;i++){if(Math.random()<.15)continue;const x=-9.6+i*2.75+r*1.2+rnd(-.3,.3);const p=mk({male:Math.random()<.5,age:Math.floor(rnd(22,66)),skin:pick([0xf2c9a8,0xe6b48c,0xffdcc0,0xd8a47c]),hair:pick([0x1a1410,0x2a1a10,0x4a3220,0x8a8a8a,0x6a3a1a]),outfit:{top:pick([0x5a7ab0,0xb07a3a,0x4a9a6a,0x9a4a6a,0xd0d0d0,0x3a3a4a,0xc0a060]),jacket:null,bottom:pick([0x333a4a,0x2a2a2a,0x4a4030]),shoe:0x222}});if(!p)continue;const g=new THREE.Group();g.add(p.g);g.position.set(x,0,bz);g.rotation.y=Math.PI;scene.add(g);crowd.push({p,g,ph:rnd(0,6),cl:0,mu:0})}}
  /* 의사봉 받침 · 이의 말풍선 */
  BX(.5,.08,.5,M(0x3a2010),1.6,1.68,-6.6);
  const objE=document.createElement('div');objE.style.cssText='position:absolute;left:50%;top:24%;padding:22px 46px;font:400 60px "Do Hyeon","Noto Sans KR",sans-serif;color:#fff;background:#d0202a;border:6px solid #111;letter-spacing:2px;text-shadow:4px 4px 0 #111;pointer-events:none;opacity:0;white-space:nowrap;clip-path:polygon(0% 12%,8% 0%,20% 10%,34% 0%,48% 9%,62% 0%,76% 8%,90% 0%,100% 14%,95% 50%,100% 86%,90% 100%,76% 92%,62% 100%,48% 91%,34% 100%,20% 90%,8% 100%,0% 88%,5% 50%);z-index:6';wrap.appendChild(objE);let objT=0,gavT=0;
  const objection=(t,bg)=>{objE.textContent=t;objE.style.background=bg||'#d0202a';objT=1.3};
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[],beams=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='증인 신뢰도<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='진실 입증<div><u></u></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const kidsE=document.createElement('div');kidsE.className='kids';kidsE.innerHTML='<i></i><i></i><i></i><i></i>';wrap.appendChild(kidsE);const kd4=[...kidsE.querySelectorAll('i')];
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
  const tether=BX(1,.06,.06,MA(0xffd447,.9),0,1.2,0);tether.visible=false;

  /* ---- 상태 ---- */
  const P={x:0,z:5.2,vx:0,vz:0,hd:0,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,trust=100,solved=0,pin=null,pcd=0,hitstop=0,punch=0,beatT=0,beatN=0,winT=0,wrongs=0,hits=0,collapses=0,okT=0,calm=0,swWarn=0;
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
  const SWN=[1,2,2,3],ORN=[0,1,1,2];
  const stage=()=>Math.min(3,solved);
  function nearNode(){let b=null,bd=NR;nodes.forEach(n=>{const d=hyp(n.x-P.x,n.z-P.z);if(d<bd){bd=d;b=n}});return b}
  function hurt(src,txt,sx,sz){if(inv>0||state!=='play')return;inv=1.5;mist++;hits++;trust=clamp2(trust-8,0,100);calm=0;fadeDmg=.55;shake=.3;sndHit();say(txt+' (실수 +1)',1.8);P.stun=.45;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.9;P.z+=Math.sin(a)*.9;P.vx=P.vz=0;spk(P.x,1,P.z,8,[0xff4a5a,0xffffff],2.5);
    if(trust<=0){mist++;collapses++;trust=55;pin=null;shout('신뢰도 붕괴!',1.6);say('핀이 모두 풀렸어요 (실수 +1)',2.4);flashA=.35}}
  function addBeam(a,b,col,life){const dx=b.x-a.x,dz=b.z-a.z,L=hyp(dx,dz);const m=BX(L,.12,.12,MA(col,.95),(a.x+b.x)/2,1.15,(a.z+b.z)/2);m.rotation.y=-Math.atan2(dz,dx);beams.push({m,t:0,L,a,b,gold:life===0});return m}
  function solve(a,b){a.done=b.done=true;solved++;pin=null;trust=Math.min(100,trust+10);okT=.6;hitstop=.12;punch=.4;flashA=.5;shake=.15;sndBeam();
    a.sp.material.map=cardTex(a,true);b.sp.material.map=cardTex(b,true);
    addBeam(a,b,0xffd447,0);const mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;
    floatT('모순 적발!','#ffd447',mx,2.4,mz,3.2);spk(mx,1.2,mz,24,[0xffd447,0xffffff,0xfff3a0],4,3);
    wits[a.l]&&(wits[a.l].fl=2.2);wits[b.l]&&(wits[b.l].fl=2.2);
    objection(['이의 있습니다!','거짓 알리바이 붕괴!','진실이 보입니다!','마지막 모순!'][solved-1]);gavT=.55;setTimeout(sndGavel,200);crowd.forEach(c=>c.cl=2.4);[a,b].forEach(n=>{if(n.l<3)floatT('당황!!','#ff6a6a',-10.9,2.7,LANES[n.l].z,1.6)});
    if(solved>=4){setTimeout(win,900)}else{say('변명 파동이 거세집니다',2)}}
  function kdown(){if(state!=='play')return;gestT=.45;P.kick=.25;if(pcd>0)return;pcd=.25;
    const n=nearNode();
    if(!n){sndTick();say(pin?'핀을 박은 곳과 충돌하는 다른 증언 위에서 K':'증언 노드 위에 서서 K를 눌러요',1.7);return}
    if(n.done){sndTick();say('이미 입증한 모순이에요',1.2);return}
    if(!pin&&!n.pr){sndTick();say('이 카드는 모순과 상관없는 기록이에요',1.8);return}
    if(!pin){pin=n;sndPin();floatT('핀 고정','#ffd447',n.x,2.9,n.z,2.2);spk(n.x,.8,n.z,8,[0xffd447,0xffffff],2.5);return}
    if(pin===n){pin=null;sndTick();say('핀을 뺐어요',1.2);return}
    const w=why(pin,n);
    if(!w){solve(pin,n);return}
    mist++;wrongs++;trust=clamp2(trust-12,0,100);calm=0;fadeDmg=.35;shake=.2;sndBad();floatT('모순 아님','#ff6a6a',n.x,2.9,n.z,2.2);objection('기각!','#3a3e4a');gavT=.55;setTimeout(sndGavel,200);crowd.forEach(c=>c.mu=1.6);say(w+' · 핀이 풀렸어요 (실수 +1)',2.4);pin=null;
    if(trust<=0){mist++;collapses++;trust=55;shout('신뢰도 붕괴!',1.6);say('신뢰도가 무너졌어요 (실수 +1)',2.2);flashA=.35}}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;pin=null;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,contradictions:4,wrongs,hits,collapses,time:Math.round(clock)}};flashA=.9;shout('진실 입증!',3.6);gavT=.55;crowd.forEach(c=>c.cl=6);say('모든 알리바이가 무너졌어요',4);sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>사건 종결 — 진실 입증<small>거짓 알리바이 4건이 모두 무너졌습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>진실 입증!</h2><p>엇갈린 증언의 시간선이 한 줄로 이어졌다. 거짓 알리바이는 무너졌고, 재판부는 판결을 선고했다.</p><div class="rep"><b>사건 기록</b><br>입증한 모순 4쌍 · 잘못 이은 연결 ${wrongs}번<br>변명 파동·왜곡 노드 피격 ${hits}번 · 신뢰도 붕괴 ${collapses}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;trust=100;solved=0;pin=null;pcd=0;hitstop=0;punch=0;inv=0;wrongs=hits=collapses=0;okT=0;calm=0;winT=0;
    nodes.forEach(n=>{n.done=false;n.sp.material.map=cardTex(n,false)});beams.splice(0).forEach(b=>scene.remove(b.m));fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    sweepers.forEach(s=>{s.on=false;s.arm=0});orbs.forEach(o=>{o.on=false});
    P.x=0;P.z=5.2;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('① 노란 카드에서 K → ② 하늘색 카드에서 K',3.6)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[110,110,131,110,98,98,123,110];
  function orbPos(o,t){return[o.cx+o.ax*Math.sin(o.fx*t+o.ph),o.cz+o.az*Math.sin(o.fz*t+o.ph*1.7)]}
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    wits.forEach(w=>{w.fl=Math.max(0,w.fl-dt)});
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('심문 시작!',1.2);sndGavel();gavT=.55}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.5){beatT-=.5;const f=BASS[beatN++%BASS.length];tone(f,f,.45,'triangle',.06);if(beatN%2===0)tone(f*4,f*4,.12,'sine',.012)}}
    const t=clock;
    if(state==='play'||state==='win'){
      /* 변명 파동 */
      const sn=state==='win'?0:SWN[stage()];sweepers.forEach((s,i)=>{const on=i<sn;if(on&&!s.on){s.on=true;s.arm=0;sndWarn()}if(!on){s.on=false;s.arm=Math.max(0,s.arm-dt*2)}
        if(s.on)s.arm=Math.min(1,s.arm+dt/1.4);
        const w=s.w*.75*(1+.14*stage());s.a+=w*dt*(s.on?1:0);
        if(state==='play'&&s.on&&s.arm>=1){const dx=P.x-s.x,dz=P.z-s.z,al=dx*Math.cos(s.a)+dz*Math.sin(s.a),pp=-dx*Math.sin(s.a)+dz*Math.cos(s.a);if(Math.abs(al)<2.15&&Math.abs(pp)<.25+TR*.7)hurt(s,'억지 변명 파동에 맞았어요',s.x,s.z)}});
      /* 왜곡 노드 */
      const on_=state==='win'?0:ORN[stage()];orbs.forEach((o,i)=>{const on=i<on_;if(on&&!o.on){o.on=true;o.hot=0}if(!on)o.on=false;if(o.on){o.hot=Math.min(1,o.hot+dt/1.2);const [x,z]=orbPos(o,clock);o.x=x;o.z=z;if(state==='play'&&o.hot>=1&&hyp(P.x-x,P.z-z)<.45+TR*.7)hurt(o,'붉은 왜곡 노드에 닿았어요',x,z)}})}
    if(state==='play'){clock+=dt;calm+=dt;if(calm>2.5)trust=Math.min(100,trust+1.2*dt);if(trust<=0){mist++;collapses++;trust=55;pin=null}}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-8,8),4,rnd(-3,3),6,[0xffd447,0xffffff,0x9ad8ff],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const m=P.stun>0?0:5.2;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;
    P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=state==='win'?Math.sin(winT*2)*.5:P.hd;meShadow.position.set(P.x,.06,P.z);
    const mv=spd()>.5;if(state==='win')pose(meP,'dance',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(okT>0)pose(meP,'cheers',t*6);else if(gestT>0)pose(meP,'shoot',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    wits.forEach((w,i)=>{if(w.p)pose(w.p,w.fl>0?'flinch':'idle',t*(w.fl>0?4:1)+i)});
    if(window.__lwLed)window.__lwLed.visible=Math.sin(t*5)>0;
    judges.forEach((j,i)=>{if(j.p)pose(j.p,i===1&&gavT>0?'shoot':'read',t+i)});if(clerk.p)pose(clerk.p,'typing',t*3);
    crowd.forEach(c=>{if(c.cl>0){c.cl-=.016;pose(c.p,'clap',t*8+c.ph);c.g.position.y=Math.abs(Math.sin(t*9+c.ph))*.08}else if(c.mu>0){c.mu-=.016;pose(c.p,'flinch',t*2+c.ph);c.g.position.y=0}else{pose(c.p,'sit',t+c.ph);c.g.position.y=0}});
    gavT=Math.max(0,gavT-.016);gav.rotation.x=gavT>0?-1.1*Math.sin((1-gavT/.55)*Math.PI):0;
    if(objT>0){objT=Math.max(0,objT-.016);const k=1.3-objT,sc=k<.12?.4+k/.12*.75:k<.2?1.15-(k-.12)/.08*.15:1;objE.style.opacity=objT<.25?objT/.25:1;objE.style.transform=`translate(-50%,0) rotate(-5deg) scale(${sc})`}else objE.style.opacity=0;
    const nn=state==='play'?nearNode():null;
    const tg=target();
    nodes.forEach(n=>{const isPin=pin===n,cand=pin&&partnerOf(pin)===n&&!n.done,gd=!pin&&state==='play'&&tg&&tg[0]===n;let ho=0,hc=0xffffff;if(n.done){ho=.5;hc=0xffd447}else if(isPin){ho=.6+.35*Math.sin(t*8);hc=0xffd447}else if(cand){ho=.7+.3*Math.sin(t*7);hc=0x6ae0ff}else if(gd){ho=.6+.35*Math.sin(t*5);hc=0xffd447}else if(n===nn){ho=.5;hc=0xffffff}
      n.halo.material.opacity=ho;n.halo.material.color.setHex(hc);n.halo.scale.setScalar(isPin||cand||gd?1.35+.15*Math.sin(t*6):1);n.pil.scale.y=isPin?1.5:1;n.pil.position.y=.3*(isPin?1.5:1);n.cap.position.y=.64*(isPin?1.5:1)+(isPin?.04:0);n.cap.material.color.setHex(n.done||isPin?0xffd447:0xffffff);n.sp.position.y=1.75+(isPin?.15+.06*Math.sin(t*6):0)+(n.done?.0:0);n.sp.scale.setScalar(1);n.sp.scale.set(2.35*(isPin?1.12:1),1.46*(isPin?1.12:1),1)});
    pinMark.visible=false;
    if(pin&&state==='play'){const dx=P.x-pin.x,dz=P.z-pin.z,L=hyp(dx,dz)||.01;tether.visible=true;tether.scale.x=L;tether.position.set((pin.x+P.x)/2,1.2,(pin.z+P.z)/2);tether.rotation.y=-Math.atan2(dz,dx);tether.material.opacity=.5+.4*Math.sin(t*8)}else tether.visible=false;
    beams.forEach(b=>{b.t+=.016;b.m.material.opacity=.7+.3*Math.sin(t*6+b.t);b.m.scale.y=b.m.scale.z=1+(b.t<.4?1.8*(1-b.t/.4):0)+.2*Math.sin(t*5)});
    sweepers.forEach(s=>{s.g.visible=s.on||s.arm>0;s.g.rotation.y=-s.a;const live=s.on&&s.arm>=1;s.am.material.opacity=live?.7:.22*s.arm;s.cm.material.opacity=live?.9:0;s.rm.material.opacity=s.on?(live?.25:.2*s.arm):0;s.g.children[0].material.emissiveIntensity=1});
    orbs.forEach(o=>{o.m.visible=o.on;if(o.on){o.m.position.set(o.x,.7+.12*Math.sin(t*4+o.ph),o.z);const live=o.hot>=1;o.gl.material.opacity=live?.25+.12*Math.sin(t*9):.1;o.m.scale.setScalar(live?1:.4+.6*o.hot)}});
    /* HUD */
    hpE.textContent='모순 입증 '+solved+' / 4';rtE.textContent='실수 '+mist;midE.innerHTML=`<span>같은 장소·같은 시각인데 말이 다른 카드 잇기</span><small>${pin?'② 하늘색 카드에서 K':'① 노란 카드에서 K'}</small>`;
    glU.style.width=trust+'%';grU.style.width=(state==='win'?100:solved*25)+'%';gl.classList.toggle('hot',trust<35);
    const pc=[0,1,2,3];kd4.forEach((e,i)=>{e.className=i<solved?'fol':(i===solved&&pin?'go':'')});
    let pr='';if(state==='play'){if(nn){if(nn.done)pr='';else if(!pin)pr=nn.pr?'K : 핀 꽂기':'';else if(pin===nn)pr='K : 핀 빼기';else pr='K : 이 카드와 연결'}else if(pin)pr='하늘색으로 깜빡이는 카드로 가서 K';else if(tg)pr='노란색으로 깜빡이는 카드로 가서 K'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(0,0,20,.45) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    cam.position.set(sx+P.x*.08,17.4-punch*1.2+sy,12.6-punch*.8);cam.lookAt(P.x*.06,0,.2);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[법조인 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__lwDbg={P,nodes,sweepers,orbs,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),why,NR,
    get state(){return state},get trust(){return trust},get mist(){return mist},get solved(){return solved},get pin(){return pin},set trust(v){trust=v},get stats(){return{wrongs,hits,collapses}}};
  rdFont();
  overlay(`<h2 class="howh">⚖️ 엇갈린 진술</h2><p>같은 시각, 같은 장소인데 말이 다르다.<br>모순되는 카드 네 쌍을 찾아 이어라!</p><p>W A S D 걷기 · K 핀 꽂기 / 연결<br>붉은 파동과 구슬은 피해라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_lawyer={title:'법조인 게임',run};
})();
