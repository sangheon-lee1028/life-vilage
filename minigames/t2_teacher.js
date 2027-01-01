/* ===== 🍎 교사 게임 — 교탁의 지휘관: 3D 입체 교실 소란 진압 & 칠판 집중력 웨이브 (직업별 미니게임 · 교사 3→4단계) =====
 * 3D 교실(창가 · 목재 책상 · 사물함 · 교탁 · 거대 칠판). 주인공은 인생 마을 캐릭터(생김새 그대로)가 교사가 된다.
 * W A S D : 책상 사이 통로 이동. 종이비행기·지우개의 '바닥 그림자(착지 표시)'를 보고 피한다.
 * K : ① 소란·졸음·장난 학생 근처 → 분필 진압(자세 교정 + 집중 에너지 구슬 획득)
 *     ② 에너지를 모은 뒤 칠판 앞 집중 스팟 → 학급 전체 집중 웨이브(판서 1단계 완성). 4교시 판서를 완성하면 수업 끝!
 * 창가 분단 = 잡담 확산 · 뒤쪽 분단 = 졸음 파동(이동 느려짐) · 중앙 분단 = 종이비행기·지우개 투사체.
 * 소란 게이지가 100에 닿으면 교실 대혼란(재도전). 시간 제한 없음, 점프 키 없음.
 * 실수 = 투사체 피격 · 소란 경고(80dB↑). 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const X0=-10.4,X1=9.5,Z0=-7.4,Z1=7.9,TR=.42;
const NEED=[3,4,5,6];
const COLS=[-7.4,-5.8,-.8,.8,5.8,7.4],ROWS=[-2.2,.6,3.4,6.2];
const SPOT={x:0,z:-6.4,r:1.35};
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgTc{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgTc canvas.main{display:block;width:100%;height:100%}
#mgTc .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgTc .hud b{font-size:20px;white-space:nowrap}
#mgTc .hud .mid{text-align:center;font-size:17px}
#mgTc .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgTc .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgTc .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgTc .bar.f i{background:#7ed957}


#mgTc .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgTc .msg.on{opacity:1}
#mgTc .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgTc .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgTc .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgTc .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgTc .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgTc .ov b{font-weight:800;color:#fff3b0}
#mgTc .ov .keys{font-size:15px;color:#ffe9a8}
#mgTc .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgTc .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgTc .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgTc .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgTc .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgTc .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgTc .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgTc .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgTc .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgTc .ic ul.rl li.w{border-left-color:#ff5a48}
#mgTc .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgTc .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgTc .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgTc .ov{padding:20px 16px 44px}#mgTc .ic{gap:10px;padding:26px 22px 22px}#mgTc .ic h2{font-size:34px}#mgTc .ic p.lead{font-size:18px;line-height:1.4}#mgTc .ic ul.rl{gap:6px}#mgTc .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgTc .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgTc .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgTc .ic h2{font-size:36px}#mgTc .ic ul.rl li{font-size:16px}}
#mgTc .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgTc .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgTc .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgTc .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgTc .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgTc .bar{height:5px;margin-top:2px}#mgTc .hud b{font-size:16px}}
@media (pointer:coarse){#mgTc .stick{display:block}#mgTc .btn{display:flex}}







#mgTc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgTc .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgTc .radio.on{opacity:1}
#mgTc .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgTc .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgTc .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgTc .radio{top:36px;font-size:11.5px}#mgTc canvas.map{top:34px;width:90px;height:58px}#mgTc .hud b{font-size:16px}}

#mgTc .ov{background:rgba(6,10,6,.94)}
#mgTc .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgTc .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgTc .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgTc .ic ul.rl li b{color:#ffe27a}
#mgTc .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgTc .ic p.lead{font-size:20px}#mgTc .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgTc .ic ul.rl li{font-size:16px}}
#mgTc canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgTc .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgTc .fade.on{opacity:.85}
#mgTc .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgTc .bigmsg.on{opacity:1;transform:scale(1)}
#mgTc .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgTc .gauge.on{display:block}
#mgTc .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgTc .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgTc .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgTc .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgTc .msg{font-size:28px;color:#fff}
#mgTc .hud b{font-size:22px}
@media (max-width:600px){#mgTc .bigmsg{font-size:44px}}
`;
const CSS2=`#mgTc .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgTc .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffe08a;overflow:hidden;position:relative}#mgTc .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8a020,#ffe27a);text-decoration:none}
#mgTc .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff3d0}
#mgTc .noise{position:absolute;left:50%;bottom:78px;transform:translateX(-50%);width:min(320px,60vw);pointer-events:none}
#mgTc .noise .gb2{height:16px;border-radius:8px;background:rgba(0,0,0,.6);border:2px solid #ffe08a;overflow:hidden}#mgTc .noise .gb2 u{display:block;height:100%;width:0;text-decoration:none}
#mgTc .noise small{display:block;text-align:center;font:800 13px 'Noto Sans KR',sans-serif;color:#fff3d0;text-shadow:0 1px 4px #000;margin-bottom:2px}
#mgTc .flashw{position:absolute;inset:0;background:#fff3b0;opacity:0;pointer-events:none}
#mgTc .chip{position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:94vw}
#mgTc .chip span{padding:4px 12px;border-radius:14px;background:#2a1a08dd;color:#fff3d0;border:2px solid #ffd44766}#mgTc .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgTc .chip span.ok{border-color:#4aff9a;color:#4aff9a}
#mgTc .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff3d0;background:#2a1a08;border:2px solid #ffd447;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgTc .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const BOXES=[[-1.5,1.5,-4.9,-3.7]];ROWS.forEach(rz=>COLS.forEach(cx=>BOXES.push([cx-.75,cx+.75,rz-.5,rz+1.25])));
const TITLES=['1교시 · 도형의 성질','2교시 · 피타고라스 공식','3교시 · 핵심 키워드','4교시 · 오늘의 정리'];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgTcCss')){const s=document.createElement('style');s.id='mgTcCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgTc';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2218);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xfff0d8,0x8a7258,.7);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0c8,.7);sun.position.set(-12,16,6);scene.add(sun);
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
  const sndTap=()=>{noise(.05,2200,2,'bandpass',.35);tone(300,110,.1,'triangle',.25);tone(900,600,.06,'square',.06)};
  const sndChalk=()=>{noise(.5,1400,1.5,'bandpass',.18,4200);setTimeout(()=>{noise(.05,3200,3,'highpass',.3);tone(1200,900,.05,'square',.1)},520)};
  const sndOrb=()=>{tone(880,1320,.12,'sine',.12)};
  const sndHit=()=>{tone(200,70,.3,'sawtooth',.22);noise(.2,600,1,'lowpass',.3)};
  const sndThrow=()=>{noise(.18,2500,1.5,'bandpass',.07,900)};
  const sndWarn=()=>{tone(300,300,.18,'square',.1);tone(300,300,.18,'square',.1,.25)};
  const sndWave=()=>{[392,523,659,784,1047].forEach((f,i)=>tone(f,f,1.1,'sine',.1,i*.07));noise(.9,900,.8,'bandpass',.12,2800)};
  const sndBell=()=>{[659,523,587,392].forEach((f,i)=>tone(f,f,1.6,'sine',.2,i*.7));[659,523,587,392].forEach((f,i)=>tone(f*2,f*2,1.2,'sine',.05,i*.7))};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.9,'sine',.16),i*130))};
  let murT=0;function murmur(dt){if(!AC||state!=='play')return;murT-=dt;if(murT<=0){murT=.32;const v=noiseV/100;if(v>.08)noise(.3,rnd(500,900),.9,'bandpass',.04+v*.1)}}

  /* ---- 교실 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b98a58';g.fillRect(0,0,w,h);for(let i=0;i<16;i++){g.fillStyle='rgba('+(110+Math.random()*40|0)+','+(70+Math.random()*30|0)+',30,.35)';g.fillRect(0,i*32,w,30);g.fillStyle='rgba(60,30,10,.5)';g.fillRect(0,i*32,w,2);for(let k=0;k<3;k++)g.fillRect(((i*97+k*171)%w),i*32,2,32)}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(3,2);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(22,16),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(-.5,0,.2);scene.add(floor);
  /* 벽 */
  const wallM=M(0xeee4cc);BX(22,5,.3,wallM,-.5,2.5,-8.1);BX(.3,5,16,wallM,-11.6,2.5,.2);BX(.3,5,16,M(0xe6dcc4),10.6,2.5,.2);
  BX(22,.2,.34,M(0x8a6a4a),-.5,.1,-8.1);
  /* 칠판 */
  let bProg=1,bStage=0;const boardC=document.createElement('canvas');boardC.width=1024;boardC.height=384;const boardT=new THREE.CanvasTexture(boardC);
  function chalkText(g,t,x,y,sz,col){g.fillStyle=col||'#f4f4ea';g.font='bold '+sz+'px "Do Hyeon","Noto Sans KR",sans-serif';g.fillText(t,x,y)}
  function drawBoard(stage,prog){const g=boardC.getContext('2d'),W=1024,H=384;g.fillStyle='#2f5a45';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<40;i++)g.fillRect(Math.random()*W,Math.random()*H,120,6);
    chalkText(g,'오늘의 수업',410,44,34,'#ffe27a');g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.beginPath();g.moveTo(380,56);g.lineTo(650,56);g.stroke();
    const Q=[[20,70],[520,70],[20,225],[520,225]];
    for(let k=1;k<=stage;k++){const q=Q[k-1],p=k===stage?prog:1;g.save();g.beginPath();g.rect(q[0],q[1]-10,480*p,170);g.clip();g.translate(q[0],q[1]);g.strokeStyle='#f4f4ea';g.fillStyle='#f4f4ea';g.lineWidth=4;g.lineCap='round';
      if(k===1){chalkText(g,TITLES[0],10,28,28,'#9ae8ff');g.beginPath();g.moveTo(40,150);g.lineTo(150,150);g.lineTo(95,60);g.closePath();g.stroke();g.beginPath();g.arc(260,105,46,0,7);g.stroke();g.strokeRect(340,62,90,88)}
      else if(k===2){chalkText(g,TITLES[1],10,28,28,'#9ae8ff');g.beginPath();g.moveTo(40,150);g.lineTo(150,150);g.lineTo(40,70);g.closePath();g.stroke();chalkText(g,'a² + b² = c²',190,115,44,'#ffe27a');chalkText(g,'a',20,115,24);chalkText(g,'b',92,170,24);chalkText(g,'c',104,95,24)}
      else if(k===3){chalkText(g,TITLES[2],10,28,28,'#9ae8ff');['관찰','가설','실험','결론'].forEach((w,i)=>{g.strokeRect(10+i*118,60,100,50);chalkText(g,w,28+i*118,95,28,'#ffd6a0');if(i<3){g.beginPath();g.moveTo(112+i*118,85);g.lineTo(126+i*118,85);g.stroke()}});chalkText(g,'→ 질문하고 확인하기!',20,150,26,'#b8ffb8')}
      else{chalkText(g,TITLES[3],10,28,28,'#9ae8ff');g.fillStyle='#ffe27a';g.beginPath();for(let i=0;i<10;i++){const a=-1.57+i*.628,r=i%2?18:46;g.lineTo(90+Math.cos(a)*r,100+Math.sin(a)*r)}g.closePath();g.fill();chalkText(g,'오늘도 수고했어요!',170,92,34,'#ffe27a');chalkText(g,'집중 · 이해 · 성장',190,138,26)}
      g.restore()}
    boardT.needsUpdate=true}
  drawBoard(0,1);
  BX(10.6,3.4,.15,M(0x6a4a2a),0,3.2,-7.95);const board=new THREE.Mesh(new THREE.PlaneGeometry(10.2,3.83),MB(0xffffff,{map:boardT}));board.scale.set(1,.87,1);board.position.set(0,3.2,-7.86);scene.add(board);BX(10.4,.15,.35,M(0x6a4a2a),0,1.42,-7.8);
  /* 시계 · 게시판 */
  {const ft=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#f4ecd8';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.strokeStyle='#4a3a2a';c.lineWidth=6;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(64,64);c.lineTo(64,24);c.stroke();c.beginPath();c.moveTo(64,64);c.lineTo(88,74);c.stroke()});const fc=new THREE.Mesh(new THREE.CircleGeometry(.5,24),MB(0xffffff,{map:ft}));fc.position.set(6.4,4.2,-7.9);scene.add(fc);
    BX(2.2,1.3,.1,M(0xb98a58),-6.8,3.6,-7.95);[[-7.5,3.9,0xffe27a],[-6.8,3.5,0xff9ab0],[-6.1,3.9,0x9ae8ff],[-7.2,3.2,0xb8ffb8]].forEach(p=>BX(.5,.4,.05,MB(p[2]),p[0],p[1],-7.85))}
  /* 창가 (서쪽 벽) */
  for(let i=0;i<4;i++){const z=-5.8+i*3.6;BX(.16,2.6,2.6,M(0xd8cdb4),-11.45,2.7,z);const gl=BX(.05,2.3,2.3,new THREE.MeshBasicMaterial({color:0xcfe8ff}),-11.35,2.7,z);BX(.2,.1,2.7,M(0xd8cdb4),-11.4,1.4,z)}
  /* 햇살 줄기 */
  const beams=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.1,7),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.rotation.z=1.15;m.position.set(-8,.06,-5.8+i*3.6+1.1);scene.add(m);beams.push(m)}
  /* 사물함 (동쪽 벽) */
  for(let i=0;i<9;i++){const z=-6.6+i*1.6;BX(.7,2.6,1.5,M([0x5a7a9a,0x6a8aaa][i%2]),10.2,1.3,z);BX(.03,2.2,1.1,M(0x3a5a7a),9.84,1.3,z);BX(.05,.2,.05,MB(0xcccccc),9.82,1.4,z+.35)}
  /* 교탁 */
  {const g=new THREE.Group();g.position.set(0,0,-4.3);scene.add(g);BX(3,1.05,1.1,M(0x7a4a2a),0,.52,0,g);BX(3.2,.1,1.3,M(0x9a6a3a),0,1.1,0,g);BX(.7,.08,.5,M(0xc84a3a),-.8,1.18,.1,g);BX(.7,.08,.5,M(0x3a6ac8),-.8,1.26,.1,g);SP(.18,M(0xd83a2a),.7,1.28,.1,g);CY(.08,.07,.18,M(0xeeeeee),1.1,1.24,.2,g,8)}
  /* 교실 살림: 지도와 게시물 · 커튼 · 화분 · 지구본 · 태극기 · 바깥 나무 */
  {const poster=(bg,t,ic)=>canvasTex(128,160,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#6a4a2a';g.lineWidth=7;g.strokeRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.font='58px serif';g.fillStyle='#3a2a1a';g.fillText(ic,64,66);g.font="900 24px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText(t,64,132)});
    const pl=(map,w,h,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),MB(0xe8e4dc,{map}));m.position.set(x,y,z);m.rotation.y=ry||0;scene.add(m)};
    pl(poster('#dff0ff','급식표','🍱'),1.1,1.4,6.4,3.5,-7.93);pl(poster('#fff0d0','청소 당번','🧹'),1.1,1.4,7.8,3.5,-7.93);pl(poster('#e8ffd8','독서왕','📚'),1.1,1.4,9.2,3.5,-7.93);
    const map=canvasTex(320,200,(g,w,h)=>{g.fillStyle='#9ad0e8';g.fillRect(0,0,w,h);g.fillStyle='#8ab868';for(const [x,y,rx,ry] of[[70,70,46,34],[96,136,24,40],[190,60,60,36],[182,122,30,34],[266,140,28,18]]){g.beginPath();g.ellipse(x,y,rx,ry,.4,0,7);g.fill()}g.strokeStyle='#6a4a2a';g.lineWidth=10;g.strokeRect(0,0,w,h)});
    pl(map,2.4,1.5,-9.4,3.5,-7.93);
    const flag=canvasTex(120,80,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#c8102e';g.beginPath();g.arc(60,40,18,Math.PI,0);g.fill();g.fillStyle='#003478';g.beginPath();g.arc(60,40,18,0,Math.PI);g.fill();g.strokeStyle='#111';g.lineWidth=3;for(const [x,y] of[[22,18],[98,18],[22,62],[98,62]])for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x-9,y+i*5);g.lineTo(x+9,y+i*5);g.stroke()}});
    pl(flag,1,.66,0,5.25-.3,-7.9);
    for(let i=0;i<4;i++){const z=-5.8+i*3.6;for(const dz of[-1.45,1.45])BX(.18,2.7,.4,M(0xe8b878),-11.25,2.7,z+dz);BX(.22,.2,3.3,M(0x8a6a4a),-11.25,4.15,z)}
    const plant=(x,y,z,s)=>{CY(.3*s,.22*s,.5*s,M(0xb86a44),x,y+.25*s,z,null,10);for(let k=0;k<6;k++)SP(.25*s,M(k%2?0x3a7a44:0x4a9a50),x+((k%3)-1)*.18*s,y+(.62+k*.1)*s,z+((k%2)-.5)*.24*s)};
    plant(-10.8,0,-7.3,1.5);plant(9.4,0,-7.3,1.5);for(const z of[-4,.8,5.6])plant(-11,1.45,z,.6);
    CY(.18,.22,.08,M(0x6a4a2a),10.15,2.64,-5,null,10);CY(.03,.03,.3,M(0x8a6a3a),10.15,2.8,-5,null,6);SP(.34,M(0x4a8ac8),10.15,3.2,-5);for(const [dx,dy,dz] of[[-.24,.1,.16],[-.28,-.08,-.14],[-.14,.24,-.18]])SP(.13,M(0x7ab868),10.15+dx,3.2+dy,-5+dz);
    for(let k=0;k<6;k++)BX(.5,.6-(k%3)*.08,.16,M([0xc84a3a,0x3a6ac8,0x4a9a50,0xe8b830][k%4]),10.15,2.9-(k%3)*.04,-1.4+k*.2);plant(10.15,2.6,2.4,.7);plant(10.15,2.6,5.4,.7);
    for(let i=0;i<5;i++){const z=-6+i*3.4;CY(.2,.28,2,M(0x6a4a30),-14.5,.6,z,null,8);for(let k=0;k<3;k++)SP(1.1-k*.2,M([0x3a6a3a,0x4a7a40,0x5a8a48][k]),-14.5+(k-1)*.3,2+k*.5,z+(k%2)*.4)}
    const out=new THREE.Mesh(new THREE.PlaneGeometry(40,30),M(0x4a5a38));out.rotation.x=-Math.PI/2;out.position.set(-31.7,-.05,0);scene.add(out);
    const hall=new THREE.Mesh(new THREE.PlaneGeometry(5,16.4),M(0x8a8078));hall.rotation.x=-Math.PI/2;hall.position.set(13.4,-.03,.2);scene.add(hall);
    for(let i=0;i<6;i++)BX(4.6,.02,.08,M(0x6a625a),13.4,-.01,-6.6+i*2.7)}

  /* 집중 스팟 */
  const spotG=new THREE.Group();spotG.position.set(SPOT.x,0,SPOT.z);scene.add(spotG);
  const spRing=new THREE.Mesh(new THREE.RingGeometry(SPOT.r-.22,SPOT.r,48),MA(0xffd447,.9));spRing.rotation.x=-Math.PI/2;spRing.position.y=.06;spotG.add(spRing);const spFill=new THREE.Mesh(new THREE.CircleGeometry(SPOT.r,40),MA(0xffd447,.2));spFill.rotation.x=-Math.PI/2;spFill.position.y=.05;spotG.add(spFill);
  const spPil=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,3.2,8),MA(0xffe27a,.3));spPil.position.y=1.6;spotG.add(spPil);
  const spLab=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.6),new THREE.MeshBasicMaterial({map:canvasTex(256,48,(c,w,h)=>{c.fillStyle='rgba(60,36,6,.9)';c.fillRect(0,0,w,h);c.strokeStyle='#ffd447';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#ffe27a';c.font='bold 24px sans-serif';c.textAlign='center';c.fillText('✨ 판서 집중 스팟',w/2,33)}),transparent:true}));spLab.position.y=2.4;spotG.add(spLab);
  /* 책상 · 의자 */
  const deskM=M(0xb07a44),deskTop=M(0xd8a868),chairM=M(0xb8a888);
  const DESKS=[];ROWS.forEach((rz,ri)=>COLS.forEach((cx,ci)=>{const g=new THREE.Group();g.position.set(cx,0,rz);scene.add(g);BX(1.4,.08,.9,deskTop,0,.78,0,g);BX(1.3,.5,.06,deskM,0,.5,.38,g);[[-.62,-.38],[.62,-.38],[-.62,.38],[.62,.38]].forEach(p=>BX(.06,.76,.06,M(0x6a4a2a),p[0],.38,p[1],g));BX(.5,.04,.35,M(0xf4f4ea),.2,.84,0,g);BX(.7,.06,.6,chairM,0,.5,.85,g);BX(.7,.5,.06,chairM,0,.8,1.12,g)}));
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=(r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m};

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  function mkPer(o,h){let p=person(o);if(!p){const g=new THREE.Group();BX(.6,1,.4,M(o.outfit&&o.outfit.top||0xdd8844),0,.9,0,g);BX(.45,.45,.45,M(o.skin||0xffdcc0),0,1.65,0,g);p={g}}
    const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.top=hb.max.y;p.g.scale.multiplyScalar(h/H);p.H=h;p.u=H/1.8;return p}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  let meP=person({male,age:Math.max(26,Math.min(48,SS.age||32)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'교사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP)meP=mkPer({outfit:{top:0x3a7a5a}},1.6);else{const hb=new THREE.Box3().setFromObject(meP.g),H=Math.max(1.2,hb.max.y-hb.min.y);meP.g.scale.multiplyScalar(1.6/H)}
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);
  const ptr=new THREE.Group();ptr.position.set(.38,.95,.25);tG.add(ptr);const stick=CY(.025,.025,1.1,M(0xf4f4ea),0,0,.45,ptr,6);stick.rotation.x=Math.PI/2;
  const tShadow=mkShadow(.8);
  /* 학생 */
  const bubTex={};const mkBub=(k,t,col)=>bubTex[k]=canvasTex(160,80,(c,w,h)=>{c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.roundRect?c.roundRect(4,4,w-8,h-24,16):c.rect(4,4,w-8,h-24);c.fill();c.beginPath();c.moveTo(60,h-22);c.lineTo(76,h-4);c.lineTo(86,h-22);c.fill();c.strokeStyle=col;c.lineWidth=4;c.stroke();c.fillStyle=col;c.font='bold 34px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText(t,w/2,h-34)});
  mkBub('chat','ㅋㅋㅋ','#e8803a');mkBub('sleep','zZz','#3a6ac8');mkBub('throw','✈','#c83a5a');mkBub('fix','앗, 쌤!','#2a9a5a');
  const SK=[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a72],HR=[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a],UT=[0xf4f4f4,0xdfe8f4,0xf4e8d8];
  const STU=[];ROWS.forEach((rz,ri)=>COLS.forEach((cx,ci)=>{const id=STU.length,zone=ci<2?'win':(ri<2?'mid':'back');
    const p=mkPer({male:id%2===0,age:15+id%3,skin:SK[id%4],hair:HR[(id*3)%4],outfit:{top:UT[id%3],jacket:id%4===0?0x2a3a6a:null,tie:null,ribbon:null,bottom:0x2a2a3a,shoe:0x333333,skirt:id%2===1}},1.75);scene.add(p.g);
    const bm=new THREE.SpriteMaterial({map:bubTex.chat,transparent:true,depthTest:false});const bub=new THREE.Sprite(bm);bub.scale.set(1.5,.75,1);bub.visible=false;bub.renderOrder=9;scene.add(bub);
    STU.push({id,zone,x:cx,z:rz+.8,rz,p,g:p.g,bub,bm,st:'ok',imm:2,t:0,tt:0,fixT:0,ph:rnd(0,6),face:Math.PI,lean:0,tilt:0,sp:0,hx:cx,hz:rz+.8,ret:false,pn:null,wx:0,wz:0,wt:0,fd:null,wind:false,dbl:0,paper:(()=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.14,.55,3),MB(0xffffff));m.rotation.x=Math.PI/2;m.visible=false;scene.add(m);return m})()})}));
  /* 투사체 */
  const PJ=[];const ERA=[0xe8e0d0,0xff9ab0],PAPER=[0xffffff];
  /* 에너지 구슬 */
  const ORB=[];
  /* 효과 */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.1),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,4),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.2),g:g==null?9:g})}};
  const waveMesh=new THREE.Mesh(new THREE.RingGeometry(.96,1,64),MA(0xffd447,.9));waveMesh.rotation.x=-Math.PI/2;waveMesh.position.y=.2;waveMesh.visible=false;scene.add(waveMesh);
  const waveFill=new THREE.Mesh(new THREE.CircleGeometry(1,48),MA(0xffe27a,.18));waveFill.rotation.x=-Math.PI/2;waveFill.position.y=.18;waveFill.visible=false;scene.add(waveFill);
  const chalkRing=new THREE.Mesh(new THREE.RingGeometry(.6,.7,32),MA(0xffffff,.9));chalkRing.rotation.x=-Math.PI/2;chalkRing.position.y=.3;chalkRing.visible=false;scene.add(chalkRing);let ckT=0;

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const nz=document.createElement('div');nz.className='noise';nz.innerHTML='<small></small><div class="gb2"><u></u></div>';wrap.appendChild(nz);const nzS=nz.querySelector('small'),nzU=nz.querySelector('u');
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
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?74:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:-3.1,vx:0,vz:0,hd:0,stun:0,kick:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,stage=0,energy=0,noiseV=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,hs=0,kcd=0,spT=2,hits=0,warns=0,fixes=0,warnLatch=false,calm=0,winT=0,winPend=false;
  const wv={on:false,r:0};
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='✏️<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#3a2408cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a2408cc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a2408cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  function pushOut(o,r){for(const b of BOXES){const cx=clamp(o.x,b[0],b[1]),cz=clamp(o.z,b[2],b[3]),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else o.z=b[3]+r}}o.x=clamp(o.x,X0+r,X1-r);o.z=clamp(o.z,Z0+r,Z1-r)}

  /* ---- 규칙 ---- */
  const spd=()=>hyp(P.vx,P.vz);
  const dis=()=>STU.filter(s=>s.st!=='ok');
  const RATE={chat:.5,sleep:.3,stand:.65,throw:.65};
  function setBub(){}
  function nbSame(s){return STU.filter(o=>o!==s&&o.rz===s.rz&&Math.abs(o.hx-s.hx)<1.9)}
  function disrupt(s,kind){s.st=kind;s.t=0;s.sp=0;s.tt=rnd(1.2,2.4);s.ret=false;s.pn=null;s.dbl=0;if(kind==='chat'){const nb=nbSame(s).filter(o=>o.st==='ok'||o.st==='chat');s.pn=nb.length?nb[0]:null}if(kind==='stand'){s.wx=s.x;s.wz=s.rz-1.05;s.wt=0;s.fd=null}}
  function spawnUnrest(){if(dis().length>=8)return;const w={win:1.2,mid:1,back:1.1};const cand=STU.filter(s=>s.st==='ok'&&s.imm<=0);if(!cand.length)return;let tot=0;cand.forEach(s=>tot+=w[s.zone]);let r=Math.random()*tot,pick=cand[0];for(const s of cand){r-=w[s.zone];if(r<=0){pick=s;break}}disrupt(pick,Math.random()<.18?'stand':pick.zone==='win'?'chat':pick.zone==='back'?'sleep':'throw')}
  function fix(s,orb){s.st='ok';s.imm=7;s.fixT=1.4;s.t=0;s.pn=null;s.wind=false;s.paper.visible=false;if(hyp(s.x-s.hx,s.z-s.hz)>.05)s.ret=true;if(orb){spawnOrb(s.hx,s.rz-1.0);fixes++}}
  function spawnOrb(x,z){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.22,0),MB(0xffe27a));m.position.set(x,.8,z);scene.add(m);const gl=new THREE.Mesh(new THREE.SphereGeometry(.38,10,8),MA(0xffd447,.35));m.add(gl);ORB.push({m,x,z,ph:rnd(0,6),a:0});const sh=mkShadow(.3);ORB[ORB.length-1].sh=sh;while(ORB.length>14){const o=ORB.shift();scene.remove(o.m);scene.remove(o.sh)}}
  function suppress(s){kcd=.45;hs=.09;sndTap();shake=.18;ckT=.35;chalkRing.position.set(s.x,.3,s.z);P.hd=Math.atan2(s.x-P.x,s.z-P.z);P.kick=.3;spk(s.x,1.2,s.z,10,[0xffffff,0xfff2a0,0xffd447],3);fix(s,true);noiseV=Math.max(0,noiseV-8);say('앗, 쌤! 자세를 고쳐 앉았다 · 집중 에너지 획득 ✨',1.3)}
  function startWave(){const need=NEED[stage];energy-=need;wv.on=true;wv.r=0;kcd=.8;sndChalk();setTimeout(sndWave,420);flashA=.4;noiseV=Math.max(0,noiseV*.55-10);shout('📚 집중 웨이브!',1.6)}
  function finishWave(){wv.on=false;stage++;bStage=stage;bProg=0;calm=Math.min(1,stage/4);shake=.25;say('판서 완성: '+TITLES[stage-1],3);if(stage>=4){winPend=true;winT=0}}
  function kdown(){if(state!=='play'||hs>0)return;const atSpot=hyp(P.x-SPOT.x,P.z-SPOT.z)<SPOT.r+.35;let best=null,bs=1e9;const fx_=Math.sin(P.hd),fz_=Math.cos(P.hd);STU.forEach(s=>{if(s.st==='ok')return;const d=hyp(s.x-P.x,s.z-P.z);if(d<2.7){const dot=((s.x-P.x)*fx_+(s.z-P.z)*fz_)/(d||1);const sc=d-.6*Math.max(0,dot);if(sc<bs){bs=sc;best=s}}});
    if(best&&kcd<=0)suppress(best);
    else if(atSpot&&!wv.on&&stage<4){if(energy>=NEED[stage])startWave();else say('집중 에너지가 부족해요 ('+energy+' / '+NEED[stage]+') — 소란 학생을 진압해 구슬을 모으세요',2.2)}
    else if(kcd<=0){kcd=.6;sndTap();ckT=.2;chalkRing.position.set(P.x+Math.sin(P.hd)*1.4,.3,P.z+Math.cos(P.hd)*1.4);say('분필이 허공을 갈랐다… 소란 학생 가까이에서 K!',1.2)}}
  function fail(){if(state!=='play')return;state='fail';sndWarn();setTimeout(()=>{overlay(`<h2>🔔 교실 대혼란!</h2><p>소란 게이지가 한계에 닿아 옆 반 선생님이 달려왔다…</p><p class="keys">수업 진도 ${stage}/4 · 실수 ${mist}번<br>우선순위를 끊어 치며 다시 도전해 보세요!</p>`,'↻ 다시 도전',()=>startGame())},1200)}
  function win(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,hits,warns,fixes,time:Math.round(clock)}};sndBell();setTimeout(sndWin,2600);flashA=.8;shout('🔔 수업 끝! 수고했어!',3.6);
    for(let i=0;i<6;i++)setTimeout(()=>{STU.forEach(s=>spk(s.x,1.6,s.z,2,[0xffd447,0xffffff],2))},i*350);
    setTimeout(()=>{overlay(`<h2>🍎 수업 끝! 수고했어!</h2><p>소란 속에서도 4교시 판서를 모두 완성했다. 학급 전체가 칠판에 집중했다!</p><div class="rep"><b>학급 집중도 보고서</b><br>진압한 학생 ${fixes}명 · 투사체 피격 ${hits} · 소란 경고 ${warns}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},4000)}
  function startGame(){mist=0;stage=0;energy=0;noiseV=0;hits=0;warns=0;fixes=0;warnLatch=false;calm=0;clock=0;end=null;kcd=0;hs=0;spT=1.4;wv.on=false;winPend=false;winT=0;
    P.x=0;P.z=-3.1;P.vx=P.vz=0;P.hd=0;P.stun=0;bStage=0;bProg=1;drawBoard(0,1);
    STU.forEach(s=>{s.st='ok';s.imm=1;s.fixT=0;s.bub.visible=false;s.lean=0});
    PJ.splice(0).forEach(p=>{scene.remove(p.m);scene.remove(p.sh);scene.remove(p.ring)});ORB.splice(0).forEach(o=>{scene.remove(o.m);scene.remove(o.sh)});
    fx.splice(0).forEach(f=>scene.remove(f.m));state='count';count=3;say('🍎 소란 학생을 진압해 구슬을 모으고, 칠판 앞 스팟에서 웨이브!',3)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const SPAWN=[3.3,2.8,2.4,2.1];
  function spawnProj(s){const dist=hyp(P.x-s.x,P.z-s.z);if(dist>13)return;const T=1.0+dist*.045,lx=clamp(P.x+P.vx*T*.55,X0+.5,X1-.5),lz=clamp(P.z+P.vz*T*.55,Z0+.5,Z1-.5);
    const era=Math.random()<.4,m=new THREE.Group();if(era){BX(.3,.14,.18,M(0xe8e0d0),0,0,0,m);BX(.3,.05,.18,M(0xd84a5a),0,-.05,0,m)}else{const w=new THREE.Mesh(new THREE.ConeGeometry(.14,.5,3),MB(0xffffff));w.rotation.x=Math.PI/2;w.scale.set(1.8,1,.3);m.add(w)}
    m.position.set(s.x,1.4,s.z-.2);scene.add(m);const sh=mkShadow(.32),ring=new THREE.Mesh(new THREE.RingGeometry(.52,.62,28),new THREE.MeshBasicMaterial({color:0xff4a3a,transparent:true,opacity:.8,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(lx,.07,lz);scene.add(ring);
    PJ.push({m,sh,ring,sx:s.x,sz:s.z-.2,lx,lz,T,t:0,era});sndThrow();noiseV=Math.min(100,noiseV+2)}
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(bProg<1){bProg=Math.min(1,bProg+dt/1.6);drawBoard(bStage,bProg)}
    ckT=Math.max(0,ckT-dt);P.kick=Math.max(0,P.kick-dt);
    if(hs>0){hs-=dt;return}
    kcd=Math.max(0,kcd-dt);P.stun=Math.max(0,P.stun-dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(400,400,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('🔔 수업 시작!',1);say('WASD 이동 · K = 분필 진압 / 스팟에서 집중 웨이브',3.4)}}
    if(state==='play'||winPend){if(state==='play')clock+=dt;stepTeacher(dt);stepStudents(dt);stepProj(dt);stepOrbs(dt);stepNoise(dt);stepWave(dt);murmur(dt)}
    if(winPend&&!wv.on){winT+=dt;if(winT>1.4){winPend=false;win()}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  const inBack=()=>P.z>2.3&&P.x>-4.2;
  function stepTeacher(dt){if(state!=='play')return;const [ix,iz,L]=inDir();let mx=P.stun>0?0:5.2;if(inBack()&&STU.filter(s=>s.st==='sleep').length>=2)mx*=.68;
    P.vx+=(ix*mx-P.vx)*Math.min(1,dt*9);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*9);
    if(L>.15&&mx>0&&P.kick<=0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;pushOut(P,TR)}
  function stepStudents(dt){const live=state==='play';
    STU.forEach(s=>{s.imm=Math.max(0,s.imm-dt);s.fixT=Math.max(0,s.fixT-dt);
      if(s.ret){const dx=s.hx-s.x,dz=s.hz-s.z,d=hyp(dx,dz);if(d<.15){s.x=s.hx;s.z=s.hz;s.ret=false}else{s.x+=dx/d*3.6*dt;s.z+=dz/d*3.6*dt;s.fd=Math.atan2(dx,dz)}}
      if(s.st==='chat'){s.t+=dt;s.sp+=dt;if(s.sp>4.5){s.sp=0;const nb=STU.filter(o=>o.st==='ok'&&o.imm<=0&&hyp(o.x-s.x,o.z-s.z)<2.9);if(nb.length&&Math.random()<.5)disrupt(nb[Math.floor(Math.random()*nb.length)],'chat')}if(s.t>11)disrupt(s,'stand')}
      else if(s.st==='sleep'){s.t+=dt;s.sp+=dt;if(s.sp>6){s.sp=0;const nb=STU.filter(o=>o.st==='ok'&&o.imm<=0&&o.zone==='back'&&hyp(o.x-s.x,o.z-s.z)<2.9);if(nb.length&&Math.random()<.45)disrupt(nb[Math.floor(Math.random()*nb.length)],'sleep')}if(s.t>9)disrupt(s,'stand')}
      else if(s.st==='stand'){s.t+=dt;const dx=s.wx-s.x,dz=s.wz-s.z,d=hyp(dx,dz);if(d<.15){s.wt+=dt;if(s.wt>1){s.wt=0;s.wx=clamp(s.hx+rnd(-3.2,3.2),X0+.6,X1-.6);s.wz=s.rz-1.05}}else{s.x+=dx/d*1.5*dt;s.z+=dz/d*1.5*dt;s.fd=Math.atan2(dx,dz)}if(s.t>9)disrupt(s,'throw')}
      else if(s.st==='throw'){s.t+=dt;s.tt-=dt;s.wind=s.tt<.8&&s.tt>0;if(s.dbl>0){s.dbl-=dt;if(s.dbl<=0&&live)spawnProj(s)}if(s.tt<=0&&live){s.tt=rnd(1.7,2.9)*(1-stage*.07);spawnProj(s);if(stage>=2&&Math.random()<.35)s.dbl=.4}s.sp+=dt;if(s.sp>8){s.sp=0;const nb=STU.filter(o=>o.st==='ok'&&o.imm<=0&&o.zone==='mid'&&hyp(o.x-s.x,o.z-s.z)<2.9);if(nb.length&&Math.random()<.35)disrupt(nb[Math.floor(Math.random()*nb.length)],'throw')}}
      else s.wind=false});
    if(live){spT-=dt;if(spT<=0){spT=rnd(.8,1.2)*SPAWN[Math.min(3,stage)];spawnUnrest();if(stage>=1&&Math.random()<.3)spawnUnrest()}}}
  function stepProj(dt){for(let i=PJ.length-1;i>=0;i--){const p=PJ[i];p.t+=dt;const f=Math.min(1,p.t/p.T);p.m.position.set(p.sx+(p.lx-p.sx)*f,1.4+Math.sin(f*Math.PI)*1.5*(1-f*.5)-f*1.2,p.sz+(p.lz-p.sz)*f);p.m.rotation.y+=dt*8;p.m.rotation.x=Math.sin(p.t*6)*.4;p.sh.position.set(p.m.position.x,.04,p.m.position.z);p.sh.scale.setScalar(1.2-Math.sin(f*Math.PI)*.5);p.ring.material.opacity=.35+.45*Math.abs(Math.sin(p.t*9));
      if(p.t>=p.T){if(state==='play'&&P.stun<=0&&hyp(P.x-p.lx,P.z-p.lz)<.78){P.stun=.6;P.vx*=.2;P.vz*=.2;hits++;mist++;noiseV=Math.min(100,noiseV+6);fadeDmg=.6;shake=.3;sndHit();say('맞았다! '+(p.era?'지우개':'종이비행기')+' 직격 (실수 +1)',1.8)}spk(p.lx,.3,p.lz,5,p.era?[0xe8e0d0,0xd84a5a]:[0xffffff],2);scene.remove(p.m);scene.remove(p.sh);scene.remove(p.ring);PJ.splice(i,1)}}}
  function stepOrbs(dt){for(let i=ORB.length-1;i>=0;i--){const o=ORB[i];o.a+=dt;o.m.position.y=.8+Math.sin(o.a*3+o.ph)*.15;o.m.rotation.y+=dt*2.5;o.sh.position.set(o.x,.04,o.z);if(state==='play'&&hyp(P.x-o.x,P.z-o.z)<.85){energy=Math.min(9,energy+1);sndOrb();spk(o.x,1,o.z,6,[0xffe27a,0xffffff],2.5);scene.remove(o.m);scene.remove(o.sh);ORB.splice(i,1);say('집중 에너지 '+energy+' / '+(NEED[Math.min(3,stage)]),1)}}}
  function stepNoise(dt){if(state!=='play')return;let r=-1.15;STU.forEach(s=>{if(s.st!=='ok')r+=RATE[s.st]});noiseV=clamp(noiseV+r*dt,0,100);
    if(noiseV>=80&&!warnLatch){warnLatch=true;warns++;mist++;sndWarn();shout('🔊 소란 경고! (실수 +1)',1.4)}if(noiseV<60)warnLatch=false;if(noiseV>=100)fail()}
  function stepWave(dt){if(!wv.on)return;wv.r+=15*dt;STU.forEach(s=>{if(s.st!=='ok'&&hyp(s.x-SPOT.x,s.z-SPOT.z)<wv.r){fix(s,false);spk(s.x,1.4,s.z,6,[0xffe27a,0xffffff],2)}else if(s.st==='ok'&&hyp(s.x-SPOT.x,s.z-SPOT.z)<wv.r){s.imm=Math.max(s.imm,6)}});if(wv.r>22)finishWave()}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;tShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(ckT>0||P.kick>0)pose(meP,'shoot',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    ptr.rotation.x=ckT>0?-.9:0;
    STU.forEach(s=>{const T=s.st,ch=T==='ok'?STU.find(o=>o.st==='chat'&&o.pn===s):null;let lean=0,tilt=0,y=-.42,faceT=Math.PI,pn='idle',pt=t+s.ph,zs=0;
      if(T==='chat'){const dir=s.pn?(Math.sign(s.pn.hx-s.hx)||1):(s.id%2?1:-1);faceT=Math.PI+dir*1.2;tilt=-dir*.22;lean=.12+Math.sin(t*9+s.id)*.06;pn='wave';pt=t*2.6+s.ph;y+=Math.abs(Math.sin(t*7+s.id))*.05}
      else if(T==='sleep'){if(s.t<3){lean=.3+.22*Math.sin(t*1.5+s.id)}else{lean=1.05+Math.sin(t*1.1+s.id)*.03;y=-.5}zs=-.26*lean}
      else if(T==='stand'){y=Math.abs(Math.sin(t*6+s.id))*.1;faceT=s.fd!=null?s.fd:Math.PI-.4;pn='cheers';pt=t*3+s.ph}
      else if(T==='throw'){faceT=Math.PI+(s.id%2?-.3:.3);if(s.wind){lean=-.32;pn='lift';pt=t*7}else{lean=.2;pn='lift';pt=t*2}}
      else if(s.fixT>0){pn='cheers';pt=t*3+s.ph}else if(ch){const dir=Math.sign(ch.hx-s.hx)||1;faceT=Math.PI+dir*.9;tilt=dir*.1;y+=Math.abs(Math.sin(t*5+s.id))*.03}
      if(s.ret){y=0;pn='run';pt=t*6;faceT=s.fd!=null?s.fd:faceT}
      s.face+=(faceT-s.face)*.22;s.lean+=(lean-s.lean)*.15;s.tilt+=(tilt-s.tilt)*.18;s.ph+=.016;
      s.g.position.set(s.x,y,s.z+zs);s.g.rotation.set(-s.lean,s.face,s.tilt);pose(s.p,pn,pt);
      s.paper.visible=!!s.wind;if(s.wind){s.paper.position.set(s.x+.35,1.9+Math.sin(t*14)*.08,s.z-.3);s.paper.rotation.z=t*10}});
    chalkRing.visible=ckT>0;if(ckT>0){chalkRing.scale.setScalar(1+(1-ckT/.35)*1.6);chalkRing.material.opacity=ckT/.35}
    waveMesh.visible=waveFill.visible=wv.on;if(wv.on){waveMesh.position.set(SPOT.x,.2,SPOT.z);waveFill.position.set(SPOT.x,.18,SPOT.z);waveMesh.scale.setScalar(Math.max(.1,wv.r));waveFill.scale.setScalar(Math.max(.1,wv.r));waveMesh.material.opacity=clamp(1-wv.r/22,0,1)*.9;waveFill.material.opacity=clamp(1-wv.r/22,0,1)*.2}
    const ready=energy>=NEED[Math.min(3,stage)]&&stage<4;spRing.material.opacity=ready?.7+.3*Math.sin(t*6):.35;spFill.material.opacity=ready?.3:.1;spPil.material.opacity=ready?.35+.15*Math.sin(t*4):.1;spLab.quaternion.copy(cam.quaternion);spLab.visible=stage<4;
    beams.forEach((b,i)=>{b.material.opacity=(.14+.05*Math.sin(t*.7+i))*(1-calm*.25)});
    sun.color.setRGB(1,.94-.06*calm,.78+.1*calm);hemi.intensity=.62+.15*calm-.12*(noiseV/100);
    /* HUD */
    hpE.textContent='📚 수업 진도 '+stage+' / 4';rtE.textContent='🌟 에너지 '+energy+(stage<4?' / '+NEED[stage]:'');midE.innerHTML=`<span>${stage<4?TITLES[stage]:'수업 종료!'}</span><small>실수 ${mist}</small>`;
    nzS.textContent='🔊 소란 '+Math.round(40+noiseV*.5)+' dB'+(noiseV>=80?' — 위험!':'');nzU.style.width=noiseV+'%';nzU.style.background=noiseV>=80?'linear-gradient(90deg,#ff6a4a,#ff2a1a)':noiseV>=50?'linear-gradient(90deg,#ffb04a,#ff8a2a)':'linear-gradient(90deg,#4acf6a,#ffe27a)';
    scU.style.width=stage<4?clamp(energy/NEED[stage]*100,0,100)+'%':'100%';scS.textContent=stage>=4?'모든 판서 완성!':(ready?'⭐ 에너지 충분! 칠판 앞 집중 스팟에서 K = 집중 웨이브':'집중 에너지 '+energy+' / '+NEED[stage]+' · 소란 학생 근처에서 K = 진압');
    const d=dis(),th=d.filter(s=>s.st==='throw').length;let ch='';const sl=d.filter(s=>s.st==='sleep').length;if(sl>=2&&inBack())ch+='<span class="hot">😴 졸음 파동: 이동 느려짐</span>';if(PJ.length)ch+='<span class="hot">⚠ 붉은 원(착지점) 피하기!</span>';
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    let pr='';if(state==='play'){if(ready&&hyp(P.x-SPOT.x,P.z-SPOT.z)<SPOT.r+.35)pr='🌟 K = 학급 전체 집중 웨이브!';else if(ready)pr='칠판 앞 집중 스팟으로!';else{pr=''}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='🌟'||pr[0]==='✏');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background=noiseV>=80?'radial-gradient(circle,rgba(255,0,0,0) 40%,rgba(255,40,40,.4) 100%)':'radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.3) 100%)';
    {let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(P.x*.08+sx,19.5+sy,13.4);cam.lookAt(P.x*.05,0,-.1)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[교사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__tcDbg={P,STU,PJ,ORB,SPOT,NEED,keys,joy,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),spawnUnrest,disrupt,fix,get state(){return state},get stage(){return stage},get mist(){return mist},get noise(){return noiseV},set noise(v){noiseV=v},get energy(){return energy},set energy(v){energy=v},get wave(){return wv.on},set spT(v){spT=v}};
  rdFont();
  overlay(`<h2 class="howh">🍎 4교시 수업</h2><p>교실은 난장판, 칠판은 텅 비었다.<br>아이들을 잡고 판서를 끝내라!</p><p>W A S D 통로 걷기 · K 분필 던지기 / 칠판 앞 집중<br>딴짓은 행동으로 알아채라. 내버려 두면 번진다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_teacher={title:'교사 게임',run};
})();
