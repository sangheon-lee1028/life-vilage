/* ===== 약사 게임 — 장용 코팅 & 서방형 캡슐: 위산을 뚫고 흡수 게이트까지 (직업별 미니게임 · 약사) =====
 * 약국에서 거대한 소화·약물 전달 실험 플로어로. 약사가 앞장서면 약물 캡슐이 뒤를 따라온다.
 *   육각 코팅 스팟에서 K = 캡슐에 코팅 한 겹 (민트 = 장용 코팅 / 주황 = 서방형 링, 최대 4겹)
 *   위산 웅덩이·위산 파동·분해 스파크는 '바깥 겹부터' 녹인다 → 코팅이 0겹일 때 닿으면 약효 손실(실수)
 *   분해 스파크는 약사 몸으로 막을 수 있다 / 파란 제산제를 K로 들고 와 웅덩이에 K = 중화
 *   흡수 게이트에서 K = 약효 방출 (코스 4는 서방형 링이 남아 있어야 천천히 안전하게 방출)
 * 시간 제한 없음, 점프 없음. 실수 = 약효 손실 · 급속 방출 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const RZ=60,PR=.45;
const CSS=`#mgPh{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPh canvas.main{display:block;width:100%;height:100%}
#mgPh .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPh .hud b{font-size:20px;white-space:nowrap}
#mgPh .hud .mid{text-align:center;font-size:17px}
#mgPh .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPh .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPh .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPh .bar.f i{background:#7ed957}


#mgPh .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPh .msg.on{opacity:1}
#mgPh .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPh .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPh .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPh .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPh .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPh .ov b{font-weight:800;color:#fff3b0}
#mgPh .ov .keys{font-size:15px;color:#ffe9a8}
#mgPh .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPh .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPh .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPh .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPh .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPh .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPh .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPh .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPh .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPh .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPh .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPh .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPh .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPh .ov{padding:20px 16px 44px}#mgPh .ic{gap:10px;padding:26px 22px 22px}#mgPh .ic h2{font-size:34px}#mgPh .ic p.lead{font-size:18px;line-height:1.4}#mgPh .ic ul.rl{gap:6px}#mgPh .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPh .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPh .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPh .ic h2{font-size:36px}#mgPh .ic ul.rl li{font-size:16px}}
#mgPh .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPh .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPh .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPh .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPh .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPh .bar{height:5px;margin-top:2px}#mgPh .hud b{font-size:16px}}
@media (pointer:coarse){#mgPh .stick{display:block}#mgPh .btn{display:flex}}







#mgPh canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPh .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPh .radio.on{opacity:1}
#mgPh .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPh .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgPh .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPh .radio{top:36px;font-size:11.5px}#mgPh canvas.map{top:34px;width:90px;height:58px}#mgPh .hud b{font-size:16px}}

#mgPh .ov{background:rgba(6,10,6,.94)}
#mgPh .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgPh .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPh .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPh .ic ul.rl li b{color:#ffe27a}
#mgPh .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPh .ic p.lead{font-size:20px}#mgPh .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgPh .ic ul.rl li{font-size:16px}}
#mgPh canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgPh .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPh .fade.on{opacity:.85}
#mgPh .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgPh .bigmsg.on{opacity:1;transform:scale(1)}
#mgPh .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgPh .gauge.on{display:block}
#mgPh .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgPh .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgPh .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgPh .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgPh .msg{font-size:28px;color:#fff}
#mgPh .hud b{font-size:22px}
@media (max-width:600px){#mgPh .bigmsg{font-size:44px}}
`;
const CSS2=`#mgPh{background:#1a1622}
#mgPh .sec{position:absolute;left:10px;bottom:12px;width:220px;height:150px;border:2px solid #7a6aa8;border-radius:12px;background:#140f1ed8;pointer-events:none}
#mgPh .card{position:absolute;right:10px;top:40px;width:min(250px,44vw);padding:8px 11px;border-radius:12px;background:#000a;border:2px solid #9affd8aa;font:700 12px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;line-height:1.55}
#mgPh .card b{display:block;font:900 14px 'Do Hyeon','Noto Sans KR',sans-serif;color:#bfffe8;margin-bottom:2px}#mgPh .card i{font-style:normal;color:#ffc88a}#mgPh .card u{text-decoration:none;color:#9affc8}
#mgPh .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#fffaf4;color:#2a2a3a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgPh .bub.on{opacity:1}#mgPh .bub small{display:block;font-size:13px;color:#3a9a7a;margin-bottom:4px}
#mgPh .fade{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:25}
#mgPh .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgPh .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffc08a;text-shadow:0 2px 0 #2a0800,0 0 14px #ff6a2a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(30,10,0,.55) 20%,rgba(30,10,0,.55) 80%,transparent);padding:6px 0}#mgPh .alert.on{opacity:1}
#mgPh .gauge{position:absolute;left:50%;top:62px;transform:translateX(-50%);width:min(320px,60vw);height:12px;border-radius:6px;background:#0008;border:2px solid #9affd8;overflow:hidden;pointer-events:none;display:none}#mgPh .gauge i{display:block;height:100%;background:linear-gradient(90deg,#5ae8c8,#bfffe8)}
#mgPh .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#fffaf4;border:4px solid #5ac8a8;border-radius:16px;color:#1a3a3a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgPh .slate div{padding:18px 10px}#mgPh .slate small{display:block;font-size:15px;color:#3a9a7a;margin-top:6px}
#mgPh .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#14222a;border:2px solid #5ac8a8;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgPh .rep b{color:#bfffe8}
@media (max-width:640px){#mgPh .sec{width:160px;height:110px;bottom:90px}#mgPh .card{font-size:11px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPhCss')){const s=document.createElement('style');s.id='mgPhCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgPh';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x221a2e);scene.fog=new THREE.Fog(0x221a2e,26,60);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemiL=new THREE.HemisphereLight(0xfff4f0,0x5a3a4a,.85);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(-6,18,8);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,lerp=(a,b,u)=>a+(b-a)*u;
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
  const sndCoat=()=>{tone(660,990,.18,'sine',.07);tone(990,1320,.2,'triangle',.04,.08)};
  const sndSizzle=()=>noise(.25,3500,1,'highpass',.05);
  const sndPop=()=>{tone(520,260,.18,'triangle',.08);noise(.15,1800,1,'bandpass',.06)};
  const sndLoss=()=>{tone(330,180,.45,'sawtooth',.06);noise(.4,900,1,'lowpass',.08)};
  const sndFizz=()=>{for(let k=0;k<5;k++)noise(.18,4000+k*500,1,'highpass',.05,k*60)};
  const sndZap=()=>{tone(1800,600,.12,'square',.03)};
  const sndBlock=()=>{tone(880,1320,.1,'triangle',.06)};
  const sndRel=()=>{[523,659,784,988,1175].forEach((f,i)=>tone(f,f,1.2,'sine',.06,i*.11))};
  const sndTick=()=>tone(660,660,.12,'sine',.1);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};

  /* ---- 공용 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add){if(puffs.length>240)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6})}
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#160c1e';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 약국 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const tileT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f2f4f4';g.fillRect(0,0,w,h);g.strokeStyle='#d4dcdc';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke()}});tileT.wrapS=tileT.wrapT=THREE.RepeatWrapping;tileT.repeat.set(4,3);
    BX(12,.1,10,M(0xffffff,{map:tileT}),0,-.05,0,room);const wallM=M(0xeef6f2);BX(12,6,.2,wallM,0,3,-5,room);BX(.2,6,10,wallM,-6,3,0,room);BX(.2,6,10,wallM,6,3,0,room);BX(12,.9,.22,M(0x5ac8a8),0,.45,-4.88,room);
    /* 약장 선반 */
    for(let r=0;r<3;r++){BX(7.6,.1,.6,M(0xc8a878),.6,1.6+r*1.0,-4.6,room);for(let k=0;k<13;k++){const c=pick([0xff8a8a,0x8ac8ff,0xffe08a,0x9ae8b8,0xffffff,0xd8a8ff]);const h=rnd(.4,.7);BX(.42,h,.36,M(c),-2.8+k*.56+rnd(-.04,.04),1.65+r*1.0+h/2,-4.55,room)}}
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.0),MB(0xffffff,{map:canvasTex(240,100,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2aa87a';g.fillRect(16,30,40,14);g.fillRect(29,17,14,40);g.font='bold 30px "Noto Sans KR",sans-serif';g.fillText('인생 약국',70,48);g.fillStyle='#3a6a5a';g.font='16px sans-serif';g.fillText('정밀 조제 · 복약 상담',72,80)})}));p.position.set(-4,4.6,-4.88);room.add(p)}
    /* 조제대 */
    BX(5.2,1.1,1.0,M(0xf4f0e8),.4,.55,-.6,room);BX(5.4,.1,1.2,M(0x5ac8a8),.4,1.15,-.6,room);
    CY(.22,.16,.3,M(0x8a8a9a),-1.2,1.35,-.6,room,12);CY(.04,.04,.5,M(0x6a6a7a),-1.15,1.6,-.6,room,6).rotation.z=.5;
    for(let k=0;k<4;k++){const g=new THREE.Group();g.position.set(.2+k*.45,1.2,-.7);room.add(g);const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.3,12),new THREE.MeshPhongMaterial({color:[0xffa84a,0x8ac8ff,0xff8ab0,0x9ae8b8][k],transparent:true,opacity:.75}));c.position.y=.15;g.add(c);BX(.26,.06,.26,M(0xffffff),0,.33,0,g)}
    /* 캡슐 모형 */
    {const g=new THREE.Group();g.position.set(2.4,1.5,-.6);g.rotation.z=.6;room.add(g);const a=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.36,16),M(0xff6a6a));a.position.y=.18;g.add(a);const b=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.36,16),M(0xffffff));b.position.y=-.18;g.add(b);SPH(.18,M(0xff6a6a),0,.36,0,g);SPH(.18,M(0xffffff),0,-.36,0,g)}
    CY(.32,.24,.5,M(0xffffff),-5,.25,1.6,room,12);for(let k=0;k<5;k++)SPH(rnd(.25,.38),M(pick([0x3a9a5a,0x4aa84a])),-5+rnd(-.2,.2),.7+k*.13,1.6+rnd(-.2,.2),room)}

  /* 방 꾸미기: 길을 막지 않게 벽에 붙이거나 바닥에 납작하게 */
  {const P=(w,h,map,x,y,z,ry,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);m.rotation.y=ry||0;room.add(m);return m};
    const flat=(w,d,map,x,y,z,o)=>{const m=P(w,d,map,x,y,z,0,o);m.rotation.x=-Math.PI/2;return m};
    const walls=map=>{P(12,6,map,0,3,-4.89);P(9.9,6,map,-5.89,3,.05,Math.PI/2);P(9.9,6,map,5.89,3,.05,-Math.PI/2)};
    const win=(x,y,z,ry,sky)=>P(2.2,1.7,canvasTex(220,170,(g,w,h)=>{g.fillStyle='#f4ecd8';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);
      g.fillStyle=sky[2];for(let i=0;i<7;i++){g.fillRect(12+i*29,h-60-(i*37%50),24,48+(i*37%50))}g.fillStyle='#f4ecd8';g.fillRect(w/2-4,8,8,h-16);g.fillRect(8,h/2-4,w-16,8)}),x,y,z,ry,{emissive:0x333333});
    const clock=(x,y)=>P(.8,.8,canvasTex(96,96,(g)=>{g.fillStyle='#4a3a34';g.beginPath();g.arc(48,48,47,0,7);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.fillStyle='#4a3a34';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(48+Math.sin(a)*33-2,48-Math.cos(a)*33-2,4,4)}g.lineWidth=5;g.strokeStyle='#4a3a34';g.beginPath();g.moveTo(48,48);g.lineTo(48,22);g.moveTo(48,48);g.lineTo(68,56);g.stroke()}),x,y,-4.84,0,{transparent:true});
    walls(canvasTex(512,256,(g,w,h)=>{g.fillStyle='#e7dcc6';g.fillRect(0,0,w,h);g.strokeStyle='rgba(160,130,90,.22)';g.lineWidth=2;for(let x=0;x<w;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
      g.fillStyle='#4f8f7a';g.fillRect(0,h-56,w,56);g.strokeStyle='#cfe8dc';for(let y=h-56;y<h;y+=18)for(let x=(y%36?12:0);x<w;x+=24)g.strokeRect(x,y,24,18)}));
    flat(11.8,9.9,canvasTex(472,396,(g,w,h)=>{g.fillStyle='#cfc0a4';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=['#a8917a','#e8ddc8','#8a9a8a','#b87a6a'][i%4];g.fillRect((i*137.5)%w,(i*71.3)%h,3+i%3,3)}g.strokeStyle='rgba(110,90,70,.35)';g.lineWidth=2;for(let x=0;x<=w;x+=59){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=59){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}),0,.012,.05);
    flat(3.4,1.5,canvasTex(170,75,(g,w,h)=>{g.fillStyle='#2f6f5c';g.fillRect(0,0,w,h);g.strokeStyle='#e8ddc0';g.lineWidth=4;g.strokeRect(7,7,w-14,h-14);g.fillStyle='#e8ddc0';g.fillRect(w/2-20,h/2-7,40,14);g.fillRect(w/2-7,h/2-20,14,40)}),.4,.022,1.1);
    /* 옆벽: 약재 서랍장 */
    const drawers=canvasTex(320,256,(g,w,h)=>{g.fillStyle='#6a4428';g.fillRect(0,0,w,h);for(let r=0;r<6;r++)for(let c=0;c<8;c++){const x=c*40+3,y=r*42+4;g.fillStyle=(r+c)%3?'#a8763e':'#b98748';g.fillRect(x,y,34,36);g.fillStyle='#f4e8cc';g.fillRect(x+7,y+6,20,11);g.fillStyle='#3a2416';g.fillRect(x+10,y+10,14,2);g.beginPath();g.arc(x+17,y+27,3,0,7);g.fill()}});
    for(const s of [-1,1]){BX(.3,2.6,3.6,M(0x6a4428),s*5.75,1.3,-2.6,room);P(3.5,2.5,drawers,s*5.58,1.3,-2.6,-s*Math.PI/2);[[-3.7,0x8ac8ff],[-2.6,0xf4e0a0],[-1.5,0x9ae8b8]].forEach(([z,c])=>{CY(.2,.2,.42,M(c),s*5.7,2.81,z,room,12);CY(.14,.14,.08,M(0x7a5a3a),s*5.7,3.06,z,room,10)})}
    win(5.86,4.1,.4,-Math.PI/2,['#ffc98a','#fff0d8','#a86a5a']);
    /* 뒷벽: 음료 냉장고, 시계, 안내판 */
    BX(1.1,2.3,.5,M(0x4a7ac8),-4.7,1.15,-4.6,room);P(.9,1.8,canvasTex(90,180,(g,w,h)=>{g.fillStyle='#dff2ff';g.fillRect(0,0,w,h);for(let r=0;r<4;r++){g.fillStyle='#8aa8c0';g.fillRect(0,r*45+40,w,5);for(let k=0;k<5;k++){g.fillStyle=['#e86a5a','#f0c040','#5ab87a','#7a5ab8'][(r+k)%4];g.fillRect(5+k*17,r*45+12,12,28)}}}),-4.7,1.3,-4.33,0,{emissive:0x446688});
    clock(5.2,4.0);
    P(1.3,1.6,canvasTex(130,160,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.fillStyle='#2a8a6a';g.fillRect(0,0,w,34);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('복약 안내',65,24);g.fillStyle='#3a4a44';g.font='bold 15px sans-serif';['식후 30분','하루 세 번','물과 함께'].forEach((t,i)=>{g.fillText(t,65,66+i*34);g.fillRect(24,74+i*34,82,2)})}),5.0,2.2,-4.84);
    /* 조제대 위 계산대 */
    BX(.7,.3,.45,M(0x4a4a58),-2.0,1.36,-.6,room);BX(.45,.36,.08,M(0x2a2a34),-2.0,1.66,-.75,room);P(.36,.26,canvasTex(36,26,(g)=>{g.fillStyle='#7ae8c8';g.fillRect(0,0,36,26);g.fillStyle='#1a4a3a';g.fillRect(5,6,24,3);g.fillRect(5,14,16,3)}),-2.0,1.67,-.705,0,{emissive:0x225544});
    BX(5.0,.08,.06,M(0x5ac8a8),.4,.86,-.08,room);BX(1.6,.34,.03,M(0x5ac8a8),.4,.5,-.09,room);BX(.14,.26,.02,M(0xffffff),.4,.5,-.065,room);BX(.26,.14,.02,M(0xffffff),.4,.5,-.064,room)}
  /* ================= 약물 전달 실험 플로어 ================= */
  const lab3=new THREE.Group();scene.add(lab3);
  const FW=20,FL=28,ZI=-5;
  const zToY=(z,h)=>(z+FL/2)/FL*h;
  const floorT=canvasTex(512,720,(g,w,h)=>{const gy=zToY(ZI,h);
    let gr=g.createLinearGradient(0,0,0,gy);gr.addColorStop(0,'#2a9a92');gr.addColorStop(1,'#4ab4a4');g.fillStyle=gr;g.fillRect(0,0,w,gy);
    gr=g.createLinearGradient(0,gy,0,h);gr.addColorStop(0,'#c0606a');gr.addColorStop(.75,'#d88a84');gr.addColorStop(1,'#e8b8a8');g.fillStyle=gr;g.fillRect(0,gy,w,h-gy);
    for(let i=0;i<18;i++){let x=rnd(0,w);g.strokeStyle='rgba(110,25,40,.32)';g.lineWidth=rnd(5,9);g.beginPath();g.moveTo(x,gy+8);for(let y=gy+8;y<h*.92;y+=18){x+=rnd(-12,12);g.lineTo(x,y)}g.stroke();g.strokeStyle='rgba(255,210,200,.22)';g.lineWidth=2;g.beginPath();g.moveTo(x+5,gy+8);g.stroke()}
    for(let i=0;i<1300;i++){g.fillStyle=`rgba(${rnd(150,210)|0},255,${rnd(220,250)|0},.33)`;g.beginPath();g.arc(rnd(0,w),rnd(0,gy),rnd(1.5,3.5),0,7);g.fill()}
    for(let i=0;i<260;i++){g.fillStyle='rgba(255,230,220,.18)';g.beginPath();g.arc(rnd(0,w),rnd(gy,h),rnd(1,3),0,7);g.fill()}
    g.fillStyle='rgba(255,255,255,.65)';for(let x=0;x<w;x+=24)g.fillRect(x,gy-3,14,6);
    /* 출발 구역 (식도) */
    g.fillStyle='rgba(255,240,230,.35)';g.fillRect(0,h*.92,w,h*.08)});
  const bumpT=canvasTex(512,720,(g,w,h)=>{const gy=zToY(ZI,h);g.fillStyle='#808080';g.fillRect(0,0,w,h);g.filter='blur(5px)';
    for(let i=0;i<22;i++){let x=rnd(0,w);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=rnd(10,18);g.beginPath();g.moveTo(x,gy+6);for(let y=gy+6;y<h;y+=16){x+=rnd(-12,12);g.lineTo(x,y)}g.stroke()}
    g.filter='blur(1px)';for(let i=0;i<1800;i++){g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(rnd(0,w),rnd(0,gy),rnd(1.5,3.5),0,7);g.fill()}g.filter='none'});
  {const f=new THREE.Mesh(new THREE.PlaneGeometry(FW,FL),new THREE.MeshPhongMaterial({map:floorT,bumpMap:bumpT,bumpScale:.09,shininess:55,specular:0x7a5a5a}));f.rotation.x=-Math.PI/2;f.position.y=0;lab3.add(f);
    BX(FW+6,.1,FL+8,M(0x2a2236),0,-.08,0,lab3)}
  /* 조직 둑(양옆) + pH 홀로그램 눈금 */
  const glassM=new THREE.MeshPhongMaterial({color:0xbfe8ff,transparent:true,opacity:.18,shininess:120,depthWrite:false});
  const tisS=new THREE.MeshPhongMaterial({color:0xd06a78,specular:0x9a6a6a,shininess:70}),tisS2=new THREE.MeshPhongMaterial({color:0xb84a5e,specular:0x9a6a6a,shininess:70}),tisI=new THREE.MeshPhongMaterial({color:0x4ab8a4,specular:0x6aa8a0,shininess:70}),tisI2=new THREE.MeshPhongMaterial({color:0x3a9a8c,specular:0x6aa8a0,shininess:70});
  const blobG=new THREE.SphereGeometry(1,18,12);
  const wallM=new THREE.MeshPhongMaterial({vertexColors:true,shininess:75,specular:0x6a4a4a,side:THREE.DoubleSide});
  function organWall(s){const NZ=180,NA=30,A1=1.38,R=3.3,X0=9.5;const pos=[],col=[],idx=[];const cS=new THREE.Color(0xe08a94),cS2=new THREE.Color(0x8a2a40),cI=new THREE.Color(0x6ad8c0),cI2=new THREE.Color(0x1f6a62),c1=new THREE.Color(),c2=new THREE.Color();
    for(let j=0;j<=NZ;j++){const z=-FL/2-.8+j/NZ*(FL+1.6);const gut=clamp2((ZI+.7-z)/1.4,0,1);for(let i=0;i<=NA;i++){const a=i/NA*A1;
      const fS=Math.pow(Math.abs(Math.sin(a*6.2+Math.sin(z*.5)*1.1+Math.sin(z*1.63+s)*.3)),2.4),fI=Math.pow(Math.abs(Math.sin(z*2.3+Math.sin(a*3)*.4)),3.2);const f=lerp(fS,fI,gut);
      const r=R-f*(.22+a*.22);pos.push(s*(X0+R-r*Math.cos(a)),r*Math.sin(a)-.02,z);
      c1.copy(cS2).lerp(cS,.25+f*.75);c2.copy(cI2).lerp(cI,.25+f*.75);c1.lerp(c2,gut);const sh=1-a/A1*.35;col.push(c1.r*sh,c1.g*sh,c1.b*sh)}}
    for(let j=0;j<NZ;j++)for(let i=0;i<NA;i++){const k=j*(NA+1)+i;idx.push(k,k+NA+1,k+1,k+1,k+NA+1,k+NA+2)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,wallM);lab3.add(m);
    /* 점막 윤기 줄 */
    for(let k=0;k<6;k++){const z=rnd(-13,13);const sh=new THREE.Mesh(new THREE.PlaneGeometry(rnd(2,4),.12),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.18,depthWrite:false}));sh.position.set(s*10.3,1.3+rnd(0,.8),z);sh.rotation.y=-s*Math.PI/2;sh.rotation.z=s*.7;lab3.add(sh)}}
  [-1,1].forEach(s=>{organWall(s);

    const st=canvasTex(1024,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);const a=s<0?['#ff3a2a','#ff8a3a','#ffd84a','#5ae8a8','#3ab8d8']:['#3ab8d8','#5ae8a8','#ffd84a','#ff8a3a','#ff3a2a'];a.forEach((c,i)=>gr.addColorStop(i/4,c));g.globalAlpha=.85;g.fillStyle=gr;g.fillRect(0,10,w,44);g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.strokeRect(1,10,w-2,44);g.fillStyle='#14101e';g.font='bold 26px "Noto Sans KR",sans-serif';g.textAlign='center';
      const L=[['식도',13],['위 pH 1.5',6],['위 pH 2',0],['유문',ZI],['장 pH 7.4',-10]];L.forEach(([t,z])=>{const u=s<0?(FL/2-z)/FL:(z+FL/2)/FL;g.fillText(t,u*w,42)})});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(FL,.8),new THREE.MeshBasicMaterial({map:st,transparent:true,opacity:.92,side:THREE.DoubleSide}));p.position.set(s*10.2,2.3,0);p.rotation.y=-s*Math.PI/2;p.rotation.x=0;lab3.add(p);
    for(let z=-13;z<=13;z+=6.5){BX(.08,1.6,.08,M(0x8a8aa0),s*10.2,1.5,z,lab3)}});
  /* 식도 입구 · 유문 근육 고리 */
  {const ring=new THREE.Mesh(new THREE.TorusGeometry(2.6,.55,16,40,Math.PI),tisS2);ring.position.set(0,0,14.9);ring.scale.y=.38;lab3.add(ring);const hole=new THREE.Mesh(new THREE.CircleGeometry(2.1,32,0,Math.PI),MB(0x2a0a14));hole.position.set(0,0,14.85);hole.scale.y=.38;lab3.add(hole);
    const pyT=canvasTex(256,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7a2438');gr.addColorStop(.5,'#e8909a');gr.addColorStop(1,'#7a2438');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='rgba(90,20,40,.35)';g.fillRect(x,0,3,h)}});pyT.wrapS=THREE.RepeatWrapping;pyT.repeat.set(30,1);const py=new THREE.Mesh(new THREE.TorusGeometry(10.4,.75,20,96,Math.PI),new THREE.MeshPhongMaterial({map:pyT,specular:0xaa8888,shininess:90}));py.position.set(0,0,ZI);py.scale.set(1,.22,1);lab3.add(py);
    const pl=lab('유문 · 위 → 장 (pH 2 → 7.4)','#ffe0e8',.9);pl.position.set(0,3.4,ZI);lab3.add(pl)}
  /* 바깥 실험실 · 모니터 */
  {const fr=canvasTex(256,32,(g,w,h)=>{for(let x=-32;x<w;x+=32){g.fillStyle='#ffd23a';g.beginPath();g.moveTo(x,0);g.lineTo(x+16,0);g.lineTo(x+32,h);g.lineTo(x+16,h);g.fill();g.fillStyle='#1a1622';g.beginPath();g.moveTo(x+16,0);g.lineTo(x+32,0);g.lineTo(x+48,h);g.lineTo(x+32,h);g.fill()}});fr.wrapS=THREE.RepeatWrapping;fr.repeat.set(8,1);
    [14.75,-14.75].forEach(z=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(22,.5),MB(0xffffff,{map:fr}));m.rotation.x=-Math.PI/2;m.position.set(0,.02,z);lab3.add(m)});
    BX(34,9,.4,M(0x2e2840),0,4.5,-17,lab3);
    const mon=(x,draw)=>{BX(5.2,3.2,.2,M(0x14101e),x,4.2,-16.7,lab3);const p=new THREE.Mesh(new THREE.PlaneGeometry(4.8,2.8),MB(0xffffff,{map:canvasTex(480,280,draw)}));p.position.set(x,4.2,-16.58);lab3.add(p)};
    mon(-6.5,(g,w,h)=>{g.fillStyle='#0a1a22';g.fillRect(0,0,w,h);g.fillStyle='#5ae8c8';g.font='bold 30px "Noto Sans KR",sans-serif';g.fillText('흡수율 모니터',20,44);g.strokeStyle='#5ae8c8';g.lineWidth=4;g.beginPath();for(let x=0;x<440;x+=6){const y=230-150*(1-Math.exp(-x/120))+Math.sin(x/9)*4;x?g.lineTo(20+x,y):g.moveTo(20,y)}g.stroke();g.fillStyle='rgba(90,232,200,.2)';g.fillRect(20,90,440,60)});
    mon(0,(g,w,h)=>{g.fillStyle='#1a0e1a';g.fillRect(0,0,w,h);g.fillStyle='#ffd84a';g.font='bold 34px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText('약물 전달 실험 플로어',w/2,70);g.fillStyle='#fff';g.font='22px "Noto Sans KR"';g.fillText('장용 코팅 · 서방형 · 중화',w/2,120);g.fillStyle='#ff6a4a';g.beginPath();g.arc(w/2-60,200,34,0,7);g.fill();g.fillStyle='#ffa84a';g.beginPath();g.arc(w/2+10,200,34,0,7);g.fill();g.fillStyle='#8affd0';g.beginPath();g.arc(w/2+80,200,34,0,7);g.fill()});
    mon(6.5,(g,w,h)=>{g.fillStyle='#220e0e';g.fillRect(0,0,w,h);g.fillStyle='#ff8a6a';g.font='bold 30px "Noto Sans KR",sans-serif';g.fillText('위산 pH 경보',20,44);for(let i=0;i<14;i++){const c=['#ff3a2a','#ff6a2a','#ff9a3a','#ffd84a','#9ae86a','#5ae8a8','#3ab8d8'][i>>1];g.fillStyle=c;g.fillRect(20+i*31,90,27,150)}g.fillStyle='#fff';g.font='bold 22px sans-serif';g.fillText('1',30,270);g.fillText('7',440,270)});
    for(let k=0;k<4;k++)CY(.18,.18,34,M(0x6a6a80),0,7.6+k*.45,-16.6,lab3,8).rotation.z=Math.PI/2}
  const gateLt=new THREE.PointLight(0x5ae8c8,1.2,9);gateLt.position.set(0,2.5,-10.5);lab3.add(gateLt);
  /* 시험관 기둥 */
  [[-13.2,-12],[13.2,-12],[-13.2,0],[13.2,0],[-13.2,11],[13.2,11]].forEach(([x,z],i)=>{const tube=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,3.6,16),glassM);tube.position.set(x,1.8,z);lab3.add(tube);const liq=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,2.2,16),MB([0xff6a4a,0x5ae8c8,0xffd84a][i%3],{transparent:true,opacity:.65}));liq.position.set(x,1.1,z);lab3.add(liq);BX(1.3,.2,1.3,M(0x4a4058),x,.1,z,lab3);BX(1.3,.2,1.3,M(0x4a4058),x,3.7,z,lab3)});
  /* 장 융모 */
  const villM=M(0x7ae8d0);for(let i=0;i<70;i++){const s=i%2?1:-1;const z=rnd(-13.6,ZI-.4);const v=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,rnd(.4,.8),6),villM);v.position.set(s*rnd(8.7,9.7),.25,z);lab3.add(v);SPH(.13,villM,v.position.x,v.position.y*2+.05,z,lab3)}
  /* 흡수 게이트 */
  const GATE={x:0,z:-10.5,R:2.4};
  const gateG=new THREE.Group();gateG.position.set(GATE.x,0,GATE.z);lab3.add(gateG);
  {const tor=new THREE.Mesh(new THREE.TorusGeometry(GATE.R,.2,12,64),new THREE.MeshPhongMaterial({color:0x5ae8c8,emissive:0x1a6a5a,shininess:80}));tor.rotation.x=Math.PI/2;tor.position.y=.2;gateG.add(tor);
    const disk=new THREE.Mesh(new THREE.CircleGeometry(GATE.R-.15,48),MB(0xffffff,{map:canvasTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'#ffc8d8');gr.addColorStop(.5,'#8af0dc');gr.addColorStop(1,'#3ab8a8');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(rnd(30,226),rnd(30,226),rnd(3,7),0,7);g.fill()}}),transparent:true,opacity:.92}));disk.rotation.x=-Math.PI/2;disk.position.y=.04;gateG.add(disk);
    for(let i=0;i<22;i++){const a=i/22*TAU;const v=new THREE.Mesh(new THREE.CylinderGeometry(.1,.15,.7,6),villM);v.position.set(Math.cos(a)*(GATE.R+.45),.35,Math.sin(a)*(GATE.R+.45));gateG.add(v);SPH(.15,M(0xa8ffe8),v.position.x,.75,v.position.z,gateG)}
    const core=SPH(.55,new THREE.MeshPhongMaterial({color:0xff8aa8,emissive:0x5a1a2a,shininess:60}),0,.55,0,gateG);GATE.core=core;
    const gl=glow(0x9affe8,4,.35);gl.position.y=.6;gateG.add(gl);GATE.gl=gl;
    const lb=lab('흡수 게이트 · 환부','#bfffe8',.95);lb.position.y=2.6;gateG.add(lb);GATE.lb=lb}
  let gaugeM=null;const gaugeArc=p=>{if(gaugeM){gateG.remove(gaugeM);gaugeM.geometry.dispose();gaugeM=null}if(p<=0)return;gaugeM=new THREE.Mesh(new THREE.RingGeometry(GATE.R+.95,GATE.R+1.3,64,1,Math.PI/2,-TAU*Math.min(1,p)),new THREE.MeshBasicMaterial({color:0xbfffe8,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));gaugeM.rotation.x=-Math.PI/2;gaugeM.position.y=.08;gateG.add(gaugeM)};
  /* 출발 발판 */
  const START={x:0,z:11.8};
  {const s=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.5,.16,6),M(0xfff4e0));s.position.set(0,.08,12.6);lab3.add(s);const lb=lab('출발 · 활성 약물 코어','#ffe8a8',.8);lb.position.set(0,2.4,13.2);lab3.add(lb)}

  /* ---- 위산 재질 ---- */
  const acidT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#f0e0c8';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=rnd(0,w),y=rnd(0,h),r=rnd(3,11);g.fillStyle='rgba(255,255,235,.5)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='rgba(110,30,0,.35)';g.lineWidth=1.5;g.stroke()}for(let i=0;i<8;i++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=2;g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(10,30),rnd(0,3),rnd(3,6));g.stroke()}});acidT.wrapS=acidT.wrapT=THREE.RepeatWrapping;acidT.repeat.set(2,2);
  const haloE=canvasTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,40,128,128,128);gr.addColorStop(0,'rgba(90,10,20,0)');gr.addColorStop(.62,'rgba(110,20,25,.0)');gr.addColorStop(.74,'rgba(120,25,25,.85)');gr.addColorStop(.86,'rgba(170,60,50,.45)');gr.addColorStop(1,'rgba(200,90,80,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const a=rnd(0,7),r=rnd(88,112);g.fillStyle='rgba(70,10,15,.35)';g.beginPath();g.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,rnd(2,6),0,7);g.fill()}});
  const haloR=canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);const m=28;g.shadowColor='rgba(120,25,25,.9)';g.shadowBlur=26;g.strokeStyle='rgba(120,25,25,.75)';g.lineWidth=22;g.strokeRect(m,m,w-2*m,h-2*m);g.shadowBlur=0;g.clearRect(m+12,m+12,w-2*m-24,h-2*m-24)});

  /* ---- 코스 ---- */
  const COURSES=[
    {nm:'코스 1 · 위산 웅덩이',tip:'처방: 게이트 도착 때 코팅 0.5~1.5겹 — 위산은 1초에 약 1겹씩 녹여요',rec:2,rx:[.5,1.5],
      pads:[['E',-5,9.6],['E',5,9.6]],pools:[['r',0,2.8,9.4,1.6],['e',-5,-2,2.2,1.3],['e',5.5,6.4,1.8,1.1]],vents:[],sparks:0,anta:null,needS:false},
    {nm:'코스 2 · 위산 파동 · 분해 스파크',tip:'처방 1.0~2.0겹 — 파동·스파크에 맞으면 한 겹씩 벗겨져요. 계산해서 감아요',rec:2,rx:[1,2],
      pads:[['E',-6,10],['E',6,10],['E',-7.6,.2]],pools:[['e',-3.5,5.6,3,1.4],['e',4,2,3.4,1.6],['e',-2.2,-1.8,3.4,1.3],['e',6.4,-3.4,2,1.1]],vents:[[-7,7.2,2.6],[7.2,-.6,2.6]],sparks:3,anta:null,needS:false},
    {nm:'코스 3 · 위산의 강 · 중화',tip:'처방 1.5~2.5겹 — 위산의 강은 제산제(K로 들고 K로 붓기)로 중화할 수 있어요',rec:3,rx:[1.5,2.5],
      pads:[['E',-6.5,10],['E',-3,10.9]],pools:[['r',-6.2,0,3.2,3],['r',0,0,3.0,3],['r',6.2,0,3.2,3],['e',3,6.6,2,1.1]],vents:[[-7.6,6.2,3]],sparks:2,anta:[6.6,9.8],needS:false},
    {nm:'코스 4 · 서방형 · 환부 정밀 방출',tip:'처방: 서방형 링(안쪽) + 총 1.5~2.5겹 — 위산은 바깥 겹부터 녹여요',rec:2,rx:[1.5,2.5],
      pads:[['S',-6.5,10.2],['E',6.5,10.2],['E',0,7.4]],pools:[['r',0,3.4,9.4,1.3],['e',-4.5,-1.6,2.8,1.4],['e',4.6,-1.9,2.6,1.3]],vents:[[-7.2,.4,2.8],[7.2,7.6,2.8]],sparks:3,anta:[7.4,5.2],needS:true}];
  const cg=new THREE.Group();lab3.add(cg);
  const bubG=new THREE.SphereGeometry(1,14,10),bubM=new THREE.MeshPhongMaterial({color:0xffb08a,specular:0xffffff,shininess:120,transparent:true,opacity:.75});let bubs=[],ions=[];
  const ionT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(255,90,60,.55)');gr.addColorStop(1,'rgba(255,90,60,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);g.font='bold 30px sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#3a0a00';g.strokeText('H⁺',32,43);g.fillStyle='#ffd0b0';g.fillText('H⁺',32,43)});
  let pools=[],pads=[],vents=[],waves=[],sparks=[],ANTA=null,ci=0,CUR=COURSES[0];
  function mkPool(d){const [kind,x,z,a,b]=d;const p={kind,x,z,neu:0};const mat=new THREE.MeshPhongMaterial({map:acidT,color:0xff5a22,emissive:0x6a1400,specular:0xffe0c0,shininess:110,transparent:true,opacity:.93,depthWrite:false});
    const geo=kind==='e'?new THREE.CircleGeometry(1,48):new THREE.PlaneGeometry(2,2);if(kind==='e'){p.rx=a;p.rz=b}else{p.hw=a;p.hd=b}
    const m=new THREE.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.set(x,.035,z);m.scale.set(a,b,1);cg.add(m);
    const rimM=new THREE.MeshBasicMaterial({map:kind==='e'?haloE:haloR,color:0xffffff,transparent:true,opacity:.95,depthWrite:false});const rim=new THREE.Mesh(kind==='e'?new THREE.CircleGeometry(1,48):new THREE.PlaneGeometry(2,2),rimM);rim.rotation.x=-Math.PI/2;rim.position.set(x,.02,z);rim.scale.set(a+.75,b+.75,1);cg.add(rim);
    const lipM=new THREE.MeshPhongMaterial({color:0x8a2a2e,emissive:0x3a0800,specular:0xffc8b0,shininess:90});if(kind==='e'){const pts=[];for(let k=0;k<64;k++){const th=k/64*TAU;pts.push(new THREE.Vector3(x+Math.cos(th)*(a+.04),.03,z+Math.sin(th)*(b+.04)))}const lp=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),96,.075,8,true),lipM);cg.add(lp)}else{[[0,-1],[0,1],[-1,0],[1,0]].forEach(([u,v])=>{const len=u?2*b:2*a;if(u&&Math.abs(x+u*a)>9.3)return;const cy=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,len+.1,10),lipM);cy.rotation.z=Math.PI/2;if(u)cy.rotation.y=Math.PI/2;cy.position.set(x+u*(a+.02),.03,z+v*(b+.02));cy.scale.y=1;cg.add(cy)})}
    const lt=new THREE.PointLight(0xff5a2a,.9,Math.max(a,b)*1.6+2);lt.position.set(x,1.4,z);cg.add(lt);p.lt=lt;
    p.m=m;p.mat=mat;p.rimM=rimM;return p}
  const inPool=(p,x,z,pad)=>{pad=pad||0;if(p.kind==='e'){const u=(x-p.x)/(p.rx+pad),v=(z-p.z)/(p.rz+pad);return u*u+v*v<1}return Math.abs(x-p.x)<p.hw+pad&&Math.abs(z-p.z)<p.hd+pad};
  const acidAt=(x,z)=>pools.find(p=>p.neu<=0&&inPool(p,x,z));
  function mkPad(t,x,z){const g=new THREE.Group();g.position.set(x,0,z);cg.add(g);const col=t==='E'?0x7ae8c8:0xffa84a;
    const hx=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.2,.14,6),M(0xf4f4f8));hx.position.y=.07;g.add(hx);const top=new THREE.Mesh(new THREE.CircleGeometry(.95,6),MB(col,{transparent:true,opacity:.85}));top.rotation.x=-Math.PI/2;top.rotation.z=Math.PI/6;top.position.y=.15;g.add(top);
    const ic=new THREE.Group();ic.position.y=1.5;g.add(ic);if(t==='E'){ic.add(new THREE.Mesh(new THREE.SphereGeometry(.38,20,14),new THREE.MeshPhongMaterial({color:0xbfffe8,transparent:true,opacity:.5,shininess:120,depthWrite:false})));SPH(.16,M(0xffd84a),0,0,0,ic)}else{const tr=new THREE.Mesh(new THREE.TorusGeometry(.32,.09,10,28),M(0xffa84a));ic.add(tr);const tr2=tr.clone();tr2.rotation.x=Math.PI/2;ic.add(tr2);SPH(.14,M(0xffd84a),0,0,0,ic)}
    const gl=glow(col,1.8,.35);gl.position.y=.5;g.add(gl);const lb=lab(t==='E'?'장용 코팅':'서방형 링',t==='E'?'#bfffe8':'#ffc88a',.8);lb.position.y=2.45;g.add(lb);return{t,x,z,g,ic,top}}
  function mkVent(x,z,iv){const g=new THREE.Group();g.position.set(x,0,z);cg.add(g);const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.95,.6,10),M(0x6a2a32));c.position.y=.3;g.add(c);const top=new THREE.Mesh(new THREE.CircleGeometry(.45,16),MB(0xff6a2a));top.rotation.x=-Math.PI/2;top.position.y=.61;g.add(top);const gl=glow(0xff6a2a,1.6,.5);gl.position.y=.9;g.add(gl);const lb=lab('위산 분출구','#ffb08a',.7);lb.position.y=1.9;g.add(lb);return{x,z,iv,t:1.2+rnd(0,iv*.5),g,top,gl}}
  function mkAnta(x,z){const g=new THREE.Group();g.position.set(x,0,z);cg.add(g);BX(1.6,.8,1.0,M(0xe8eef4),0,.4,0,g);BX(1.7,.08,1.1,M(0x3a8ad8),0,.84,0,g);for(let k=0;k<3;k++){const j=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.42,12),new THREE.MeshPhongMaterial({color:0x6ab8ff,shininess:90}));j.position.set(-.5+k*.5,1.09,0);g.add(j);BX(.3,.08,.3,M(0xffffff),-.5+k*.5,1.33,0,g)}const lb=lab('제산제 (염기) · K로 들기','#9ad8ff',.8);lb.position.y=2.3;g.add(lb);return{x,z,g,lb}}
  /* 캡슐 */
  const C={x:0,z:13,y:1,vx:0,vz:0,layers:[],pot:100,inv:0,free:false,sink:0};
  const capG=new THREE.Group();capG.scale.setScalar(1.3);scene.add(capG);
  const coreT=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#ffc83a';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.fillStyle=pick(['rgba(70,140,255,.75)','rgba(255,240,170,.7)','rgba(40,90,220,.6)']);g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(6,16),rnd(3,7),rnd(0,3),0,7);g.fill()}});
  const coreM=new THREE.MeshPhongMaterial({map:coreT,emissive:0x3a2a00,shininess:70});const core=new THREE.Mesh(new THREE.SphereGeometry(.3,24,16),coreM);capG.add(core);const coreGl=glow(0xffd84a,1.4,.55);capG.add(coreGl);
  const matE=new THREE.MeshPhongMaterial({color:0x8affd0,transparent:true,opacity:.3,shininess:140,specular:0xffffff,depthWrite:false});
  const stripeT=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#ffa84a';g.fillRect(0,0,w,h);g.fillStyle='rgba(200,80,10,.85)';for(let x=0;x<w;x+=16)g.fillRect(x,0,6,h)});
  const matS=new THREE.MeshPhongMaterial({map:stripeT,color:0xffb060,transparent:true,opacity:.72,shininess:60,depthWrite:false});const bandM=M(0xe8701a);
  const layerMeshes=[];function rebuildLayers(){layerMeshes.splice(0).forEach(m=>{capG.remove(m);m.geometry.dispose()});C.layers.forEach((l,i)=>{const r=.4+i*.11;const m=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),l.t==='E'?matE:matS);if(l.t==='S'){[0,1].forEach(k=>{const tb=new THREE.Mesh(new THREE.TorusGeometry(r+.01,.045,8,40),bandM);tb.rotation.x=k?Math.PI/2:0;tb.rotation.y=k*.6;m.add(tb)})}capG.add(m);layerMeshes.push(m)})}
  const cShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({map:canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));cShadow.rotation.x=-Math.PI/2;scene.add(cShadow);
  const tether=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineDashedMaterial({color:0xbfffe8,dashSize:.15,gapSize:.1,transparent:true,opacity:.6}));scene.add(tether);
  const jar=new THREE.Group();{const j=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.46,12),new THREE.MeshPhongMaterial({color:0x6ab8ff,shininess:90}));jar.add(j);BX(.32,.08,.32,M(0xffffff),0,.27,0,jar);jar.add(glow(0x6ab8ff,1,.4))}jar.visible=false;scene.add(jar);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'약사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  const guest=(()=>{const p=mk({male:Math.random()<.5,age:46});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(.6,0,1.6);g.rotation.y=Math.PI;room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#e8fff8;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const card=document.createElement('div');card.className='card';wrap.appendChild(card);
  const gauge=document.createElement('div');gauge.className='gauge';gauge.innerHTML='<i></i>';wrap.appendChild(gauge);const gaugeI=gauge.querySelector('i');
  const sec=document.createElement('canvas');sec.className='sec';sec.width=220;sec.height=150;wrap.appendChild(sec);const sg=sec.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,card,sec];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?84:w/hh<1.3?64:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:11.8,hd:Math.PI,vx:0,vz:0,stun:0,cn:0,base:false};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,rel=null,sizT=0,
    losses=0,bursts=0,rxMiss=0,coats=0,neus=0,blocks=0,pops=0,dissolves=0;const pots=[];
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
  const hasS=()=>C.layers.some(l=>l.t==='S');
  const thick=()=>Math.round(C.layers.reduce((a,l)=>a+Math.max(0,l.hp),0)*10)/10;const rxOk=()=>{const th=thick();return th>=CUR.rx[0]-.001&&th<=CUR.rx[1]+.001};const rxState=()=>{const th=thick();return th<CUR.rx[0]?'thin':th>CUR.rx[1]?'thick':'ok'};
  const zoneOf=(x,z)=>acidAt(x,z)?'acid':z<ZI?'gut':z>12?'eso':'stom';
  function setupCourse(i){ci=i;CUR=COURSES[i];
    while(cg.children.length)cg.remove(cg.children[0]);
    waves=[];bubs=[];ions.forEach(o=>o.s.material.dispose());ions=[];sparks.forEach(s=>scene.remove(s.s));sparks=[];
    pools=CUR.pools.map(mkPool);pads=CUR.pads.map(([t,x,z])=>mkPad(t,x,z));vents=CUR.vents.map(([x,z,iv])=>mkVent(x,z,iv));ANTA=CUR.anta?mkAnta(CUR.anta[0],CUR.anta[1]):null;
    for(let k=0;k<CUR.sparks;k++)mkSpark();
    resetRun();rel=null;gaugeArc(0)}
  function resetRun(){C.layers=[];C.pot=100;C.inv=0;C.free=false;C.sink=0;C.x=START.x;C.z=START.z+1.3;C.vx=C.vz=0;rebuildLayers();P.x=START.x;P.z=START.z;P.vx=P.vz=0;P.hd=Math.PI;P.base=false}
  function mkSpark(rel_){const s=new THREE.Group();s.add(glow(0xffe05a,1.15,.95));s.add(glow(0xc86aff,.65,1));scene.add(s);let x,z;if(rel_){const a=rnd(0,TAU);x=GATE.x+Math.cos(a)*7;z=GATE.z+Math.abs(Math.sin(a))*7*.9+1}else{x=pick([-8.6,8.6]);z=rnd(-3,8)}x=clamp2(x,-9,9);s.position.set(x,1,z);sparks.push({s,x,z,vx:rnd(-1,1),vz:rnd(-1,1),t:rnd(0,9),rel:!!rel_,born:0})}
  function popLayer(src){const l=C.layers.pop();if(!l)return;pops++;rebuildLayers();sndPop();floatT((l.t==='S'?'서방형 링':'장용 코팅')+' 녹음 ('+src+')',l.t==='S'?'#ffc88a':'#bfffe8',C.x,2.2,C.z,1.5);for(let k=0;k<8;k++)puff(C.x+rnd(-.3,.3),C.y,C.z+rnd(-.3,.3),l.t==='S'?0xffc88a:0xbfffe8,.35,.7,.8,1.5,.7,false);
    if(l.t==='S'&&CUR.needS)say('서방형 링이 녹았어요! 주황 발판에서 다시 감아요 (안쪽에 먼저)',3)}
  function hurt(src){if(C.inv>0)return;mist++;losses++;C.pot=Math.max(0,C.pot-25);C.inv=1.3;shake=.3;fadeDmg=.3;sndLoss();floatT('약효 손실 -25%','#ff8a6a',C.x,2.4,C.z,1.6);say('코팅 없이 '+src+'에 닿았어요 (실수 +1) — 코팅 발판에서 다시 감싸요',2.8);for(let k=0;k<12;k++)puff(C.x+rnd(-.3,.3),C.y,C.z+rnd(-.3,.3),0xffd84a,.4,.8,1,1.5,.8,false);
    if(C.pot<=0){dissolves++;shout('캡슐이 다 녹았어요',1.8);say('출발점에서 새 약물 코어로 다시 — 이번엔 코팅을 충분히!',3);resetRun()}}
  function strike(src){if(C.free&&!C.layers.length){hurt(src);return}if(C.layers.length)popLayer(src);else hurt(src)}
  function coat(pad){if(C.layers.length>=4){sndTick();say('캡슐이 너무 두꺼워요 (최대 4겹)',1.6);return}if(hyp(C.x-pad.x,C.z-pad.z)>2.8){sndTick();say('캡슐이 너무 멀어요 — 데려와서 K',1.6);return}
    C.layers.push({t:pad.t,hp:1});coats++;rebuildLayers();sndCoat();gestT=.5;okT=.3;const n=C.layers.length;floatT((pad.t==='E'?'장용 코팅':'서방형 링')+' '+n+'겹째','#bfffe8',C.x,2.3,C.z,1.4);for(let k=0;k<10;k++){const a=k/10*TAU;puff(C.x+Math.cos(a)*.6,C.y,C.z+Math.sin(a)*.6,pad.t==='E'?0xbfffe8:0xffc88a,.3,.6,.4,1,.8,false)}
    if(pad.t==='E'&&CUR.needS&&!hasS())say('서방형 링이 아직 없어요 — 장용 코팅 위에 감으면 바깥이라 먼저 녹아요',3);
    else if(pad.t==='S'&&C.layers.length>1)say('서방형 링이 바깥에 있어요 — 위산에 먼저 녹을 수 있어요',2.6)}
  function neutral(p){p.neu=12;P.base=false;neus++;sndFizz();gestT=.6;okT=.3;floatT('중화! pH ↑','#9ad8ff',P.x,2.4,P.z,1.6);say('중화됐어요 — 12초 동안 파랗게 안전해요',2.4);
    for(let k=0;k<24;k++){const x=p.kind==='e'?p.x+rnd(-p.rx,p.rx)*.8:p.x+rnd(-p.hw,p.hw)*.9,z=p.kind==='e'?p.z+rnd(-p.rz,p.rz)*.8:p.z+rnd(-p.hd,p.hd)*.9;puff(x,.3,z,0xd8f0ff,.5,1.2,.9,1.5,.8,false)}}
  function release(){const rs=rxState(),th=thick();if(rs!=='ok'){mist++;rxMiss++;shake=.2;fadeDmg=.2;sndLoss();floatT(rs==='thick'?'처방보다 두꺼움':'처방보다 얇음','#ff9a7a',GATE.x,2.6,GATE.z,1.8);say((rs==='thick'?'코팅이 너무 두꺼워 제때 녹지 않았어요':'코팅이 얇아 약이 일부 손상됐어요')+' ('+th.toFixed(1)+'겹 · 처방 '+CUR.rx[0]+'~'+CUR.rx[1]+') 실수 +1',3.4);C.pot=Math.max(25,C.pot-25)}else{floatT('처방 일치 '+th.toFixed(1)+'겹','#9affc8',GATE.x,2.6,GATE.z,1.8)}const s=hasS();const slow=CUR.needS&&s,burst=CUR.needS&&!s;rel={t:0,dur:slow?5:burst?1.4:1.8,slow,burst,spT:.8,lay:.35,curve:[]};C.free=true;P.base=false;sndRel();gestT=.8;
    if(burst){mist++;bursts++;shake=.25;fadeDmg=.25;shout('급속 방출!',1.4);if(rs==='ok')say('서방형 링 없이 한 번에 녹았어요 — 혈중 농도가 확 치솟았어요 (실수 +1)',3.2)}
    else if(slow){shout('서방형 방출 시작',1.4);say('천천히 녹는 중 — 몰려오는 분해 스파크를 몸으로 막아요!',3)}
    else shout('약효 방출!',1.2)}
  function courseClear(){rel=null;C.free=false;pots.push(C.pot);state='clear';seqT=0;flashA=.4;okT=.8;sndRel();shout('전달 성공 · 약효 '+C.pot+'%',2);gaugeArc(1);sparks.forEach(s=>scene.remove(s.s));sparks=[];
    for(let k=0;k<30;k++){const a=rnd(0,TAU),r=rnd(.5,3);puff(GATE.x+Math.cos(a)*r,.5,GATE.z+Math.sin(a)*r,0xbfffe8,.6,1.4,1.2,1,.8,false)}}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.2;
    if(rel){sndTick();say(rel.slow?'방출 중 — 스파크를 막아요':'방출 중…',1.2);return}
    if(ANTA&&!P.base&&hyp(P.x-ANTA.x,P.z-ANTA.z)<2.1){P.base=true;sndCoat();gestT=.4;say('제산제를 들었어요 — 위산 가장자리에서 K로 부어요',2.4);return}
    if(P.base){const p=pools.find(p=>p.neu<=0&&inPool(p,P.x,P.z,1.1));if(p){neutral(p);return}}
    const pad=pads.find(q=>hyp(P.x-q.x,P.z-q.z)<1.45);if(pad){coat(pad);return}
    if(hyp(P.x-GATE.x,P.z-GATE.z)<GATE.R+.6){if(hyp(C.x-GATE.x,C.z-GATE.z)>GATE.R+2.2){sndTick();say('캡슐을 게이트까지 데려와요',1.6);return}release();return}
    sndTick();say(P.base?'제산제는 붉은 위산 가장자리에서 K로 부어요':'코팅 발판(육각)이나 흡수 게이트에서 K',1.8)}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,avg=Math.round(pots.reduce((a,b)=>a+b,0)/Math.max(1,pots.length)),sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,losses,bursts,rxMiss,coats,neus,blocks,pops,dissolves,potency:avg,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>정밀 약물 전달 '+avg+'%<small>네 코스 모두 흡수 게이트에 도착했습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>약이 제자리에서 녹았어요</h2><p>${f<=1?'위산 한 방울에도 흔들리지 않은 설계. 믿고 먹는 약사!':'녹을 뻔한 순간도 있었지만 끝까지 목표에 닿게 한 약사!'}</p><div class="rep"><b>조제 기록</b><br>정밀 약물 전달 ${avg}% (코스별 ${pots.join('·')}%)<br>코팅 ${coats}겹 · 중화 ${neus}번 · 스파크 차단 ${blocks}번<br>약효 손실 ${losses}번 · 처방 불일치 ${rxMiss}번 · 급속 방출 ${bursts}번 · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#bfffe8">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;pcd=0;losses=bursts=coats=neus=blocks=pops=dissolves=rxMiss=0;pots.length=0;
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));
    setupCourse(0);wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const GAPW=.5;
  function wave(v){const o=rnd(0,TAU);const gaps=[0,1,2].map(k=>o+k*TAU/3);const m=new THREE.Group();m.rotation.x=-Math.PI/2;m.position.set(v.x,.12,v.z);
    const mat=new THREE.MeshBasicMaterial({color:0xff4a1a,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide});const tm=new THREE.MeshBasicMaterial({color:0x6aff8a,transparent:true,opacity:.95,depthWrite:false});
    gaps.forEach(gc=>{m.add(new THREE.Mesh(new THREE.RingGeometry(.93,1,36,1,gc+GAPW,TAU/3-2*GAPW),mat));[gc+GAPW,gc-GAPW].forEach(e=>{const d=new THREE.Mesh(new THREE.CircleGeometry(.05,10),tm);d.position.set(Math.cos(e)*.965,Math.sin(e)*.965,.01);m.add(d)})});
    cg.add(m);waves.push({m,mat,tm,gaps,x:v.x,z:v.z,r:.8,hit:false});v.top.material.color.setHex(0xffffff)}
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);C.inv=Math.max(0,C.inv-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    acidT.offset.x+=dt*.05;acidT.offset.y+=dt*.03;
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('손님','속이 쓰려서 약을 먹으면… 위에서 다 녹아 버린대요.');else if(seqT>=3.2&&seqT<6)speak('나 (약사)','장용 코팅을 입혀서, 약효가 필요한 곳까지 정확히 보내 드릴게요.');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout(CUR.nm,2.2);say(CUR.tip,4.5)}}
    else if(state==='clear'){seqT+=dt;if(seqT>1.8)fadeE.style.opacity=Math.min(1,(seqT-1.8)/.6);if(seqT>2.5){if(ci<3){setupCourse(ci+1);state='next';seqT=0}else{state='party';seqT=0;shout('정밀 약물 전달 완료!',3)}}}
    else if(state==='next'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.4);if(seqT>.8){state='play';shout(CUR.nm,2.2);say(CUR.tip,4.5)}}
    else if(state==='party'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.4);if(Math.random()<.3){const a=rnd(0,TAU),r=rnd(.5,3);puff(GATE.x+Math.cos(a)*r,.5,GATE.z+Math.sin(a)*r,0xbfffe8,.6,1.4,1.2,1,.8,false)}if(seqT>3.4)fadeE.style.opacity=Math.min(1,(seqT-3.4)/.8);if(seqT>4.3){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('손님','속이 하나도 안 쓰려요! 약이 딱 필요한 데서 들어요.');if(seqT>3.4)win()}
    if(state==='play'){clock+=dt;
      /* 중화 웅덩이 */
      pools.forEach(p=>{if(p.neu>0){p.neu-=dt;const blink=p.neu<2.5&&Math.sin(p.neu*14)>0;p.mat.color.setHex(blink?0xff7a4a:0x5ab8ff);p.mat.emissive.setHex(blink?0x6a1400:0x0a2a5a);p.lt.color.setHex(blink?0xff5a2a:0x5ab8ff);p.rimM.color.setHex(0x1a4a8a);if(Math.random()<dt*6)puff(p.x+rnd(-1,1)*(p.rx||p.hw)*.8,.2,p.z+rnd(-1,1)*(p.rz||p.hd)*.8,0xe8f8ff,.3,.8,.7,1,.7,false);if(p.neu<=0){p.mat.color.setHex(0xff5a22);p.mat.emissive.setHex(0x6a1400);p.lt.color.setHex(0xff5a2a);p.rimM.color.setHex(0x6a0e08);say('중화가 풀려 다시 위산이에요',1.6)}}else{if(Math.random()<dt*2.5)puff(p.x+rnd(-1,1)*(p.rx||p.hw)*.8,.3,p.z+rnd(-1,1)*(p.rz||p.hd)*.8,0xffb08a,.5,1.2,.6,1.2,.35,false);
        const area=(p.rx||p.hw)*(p.rz||p.hd);if(Math.random()<dt*area*.9&&bubs.length<60){const bx=p.x+rnd(-.9,.9)*(p.rx||p.hw)*(p.kind==='e'?.7:1),bz=p.z+rnd(-.9,.9)*(p.rz||p.hd)*(p.kind==='e'?.7:1);if(Math.abs(bx)<9.4){const m=new THREE.Mesh(bubG,bubM);m.position.set(bx,.05,bz);m.scale.setScalar(.01);cg.add(m);bubs.push({m,t:0,L:rnd(.7,1.4),r:rnd(.12,.28),x:bx,z:bz})}}
        if(Math.random()<dt*.5*Math.sqrt(area)&&ions.length<24){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:ionT,transparent:true,depthWrite:false,opacity:0}));s.scale.set(.7,.7,1);s.position.set(p.x+rnd(-.7,.7)*(p.rx||p.hw),.5,p.z+rnd(-.7,.7)*(p.rz||p.hd));cg.add(s);ions.push({s,t:0,L:2.4})}}});
      for(let i=bubs.length-1;i>=0;i--){const b=bubs[i];b.t+=dt;const k=b.t/b.L;b.m.scale.setScalar(b.r*Math.min(1,k*1.6));b.m.scale.y*=.8;if(b.t>=b.L){cg.remove(b.m);bubs.splice(i,1);puff(b.x,.25,b.z,0xffd0b0,.35,.35,.6,2,.6,false)}}
      for(let i=ions.length-1;i>=0;i--){const o=ions[i];o.t+=dt;o.s.position.y+=dt*.7;o.s.material.opacity=Math.min(1,o.t*2)*Math.max(0,1-o.t/o.L);if(o.t>=o.L){cg.remove(o.s);o.s.material.dispose();ions.splice(i,1)}}
      /* 분출구 → 파동 */
      vents.forEach(v=>{v.t-=dt;v.top.material.color.lerp(new THREE.Color(0xff6a2a),dt*3);v.gl.material.opacity=.4+(v.t<.6?(.6-v.t):0);if(v.t<=0&&!rel){v.t=v.iv;wave(v);sndSizzle()}});
      for(let i=waves.length-1;i>=0;i--){const w=waves[i];w.r+=3.0*dt;w.m.scale.setScalar(w.r);const op=w.r>6?Math.max(0,1-(w.r-6)/1.6):1;w.mat.opacity=.85*op;w.tm.opacity=.95*op;
        if(!w.hit&&!C.free){const d=hyp(C.x-w.x,C.z-w.z);if(Math.abs(d-w.r)<.32&&op>.25){const pa=Math.atan2(-(C.z-w.z),C.x-w.x);const inGap=w.gaps.some(gc=>{let q=pa-gc;q=Math.atan2(Math.sin(q),Math.cos(q));return Math.abs(q)<GAPW-.3/Math.max(1,d)});if(!inGap){w.hit=true;strike('위산 파동')}}}
        if(w.r>7.6){cg.remove(w.m);w.mat.dispose();w.tm.dispose();waves.splice(i,1)}}
      /* 스파크 */
      for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.t+=dt;s.born+=dt;const dx=C.x-s.x,dz=C.z-s.z,d=hyp(dx,dz)||1;
        if(s.rel){s.vx+=dx/d*4*dt;s.vz+=dz/d*4*dt}else{s.vx+=rnd(-3,3)*dt;s.vz+=rnd(-3,3)*dt;if(d<6&&C.z>ZI-1){s.vx+=dx/d*1.6*dt;s.vz+=dz/d*1.6*dt}}
        const sp=hyp(s.vx,s.vz),mx=s.rel?2.4:1.9;if(sp>mx){s.vx*=mx/sp;s.vz*=mx/sp}s.x+=s.vx*dt;s.z+=s.vz*dt;
        if(!s.rel){if(s.x<-9||s.x>9)s.vx*=-1;if(s.z<-4.5||s.z>10)s.vz*=-1;s.x=clamp2(s.x,-9,9);s.z=clamp2(s.z,-4.5,10)}
        s.s.position.set(s.x+Math.sin(s.t*23)*.06,1+Math.sin(s.t*4)*.15,s.z+Math.cos(s.t*19)*.06);s.s.children[0].scale.setScalar(1+Math.sin(s.t*30)*.2);if(Math.random()<dt*10)puff(s.x,1,s.z,0xffe05a,.18,.3,0,0,.8,true);
        let gone=false;if(hyp(P.x-s.x,P.z-s.z)<.8){gone=true;blocks++;sndBlock();floatT('막음!','#ffe88a',s.x,2,s.z,1.1);for(let k=0;k<6;k++)puff(s.x,1,s.z,0xffe05a,.3,.4,1,1,.9,true)}
        else if(d<.6){gone=true;sndZap();strike('분해 스파크')}
        if(gone){scene.remove(s.s);sparks.splice(i,1);if(!s.rel)setTimeoutFrame(()=>{if(state==='play'&&!rel&&sparks.filter(q=>!q.rel).length<CUR.sparks)mkSpark()},2.5)}}
      tick(dt);
      /* 캡슐 */
      if(rel){rel.t+=dt;C.x=lerp(C.x,GATE.x,Math.min(1,dt*3));C.z=lerp(C.z,GATE.z,Math.min(1,dt*3));C.sink=Math.min(1,C.sink+dt*.8);rel.lay-=dt;if(rel.lay<=0&&C.layers.length){rel.lay=rel.slow?1.1:.3;C.layers.pop();rebuildLayers();for(let k=0;k<8;k++)puff(C.x+rnd(-.4,.4),C.y,C.z+rnd(-.4,.4),0xbfffe8,.35,.8,.8,1.2,.8,false)}
        if(rel.slow){rel.spT-=dt;if(rel.spT<=0){rel.spT=1.25;mkSpark(true)}}
        if(Math.random()<dt*5){const a=rnd(0,TAU);puff(GATE.x+Math.cos(a)*rnd(.4,2),.4,GATE.z+Math.sin(a)*rnd(.4,2),rel.burst?0xff8a8a:0xbfffe8,.5,1,1,1,.7,false)}
        const tt=rel.t/rel.dur;rel.curve.push(rel.burst?(tt<.3?tt/.3*1.15:1.15-(tt-.3)*1.1):.58*(1-Math.exp(-tt*4))+.02*Math.sin(tt*20));
        gaugeArc(tt);if(rel.t>=rel.dur){sparks.filter(s=>s.rel).forEach(s=>scene.remove(s.s));sparks=sparks.filter(s=>!s.rel);courseClear()}}
      else{const mass=1+C.layers.length*.45;C.vx*=Math.exp(-dt*1.9/mass);C.vz*=Math.exp(-dt*1.9/mass);C.x+=C.vx*dt;C.z+=C.vz*dt;
        {const dx=C.x-P.x,dz=C.z-P.z,d=hyp(dx,dz)||1e-4,L=1.45+C.layers.length*.15,nx=dx/d,nz=dz/d;if(d>L){C.x=P.x+nx*L;C.z=P.z+nz*L;const vr=(C.vx-P.vx)*nx+(C.vz-P.vz)*nz;if(vr>0){C.vx-=vr*nx*(1+.35/mass);C.vz-=vr*nz*(1+.35/mass)}}else if(d<.85){C.x=P.x+nx*.85;C.z=P.z+nz*.85;const vr=(C.vx-P.vx)*nx+(C.vz-P.vz)*nz;if(vr<0){C.vx-=vr*nx;C.vz-=vr*nz}}}
        C.x=clamp2(C.x,-9.4,9.4);C.z=clamp2(C.z,-13.4,13.6);
        const a=acidAt(C.x,C.z);if(a){sizT-=dt;if(sizT<=0){sizT=.25;sndSizzle()}if(Math.random()<dt*14)puff(C.x+rnd(-.3,.3),C.y-.2,C.z+rnd(-.3,.3),0xffc8a0,.35,.6,1,1,.7,false);
          if(C.layers.length){const top=C.layers[C.layers.length-1];top.hp-=dt;if(layerMeshes.length)layerMeshes[layerMeshes.length-1].scale.setScalar(.85+.15*Math.max(0,top.hp));if(top.hp<=0)popLayer('위산')}else hurt('위산')}}}
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  const timers=[];const setTimeoutFrame=(f,s)=>timers.push({f,s});const tick=dt=>{for(let i=timers.length-1;i>=0;i--){timers[i].s-=dt;if(timers[i].s<=0){const f=timers[i].f;timers.splice(i,1);f()}}};
  function stepMove(dt){const [ix,iz,L2]=state==='play'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);
    const slow=state==='play'&&acidAt(P.x,P.z);const m=P.stun>0?0:(slow?2.9:5.2);
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&hyp(P.vx,P.vz)>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-9.3,9.3);P.z=clamp2(P.z,-13.3,13.3);
    if(ANTA){const dx=P.x-ANTA.x,dz=P.z-ANTA.z;if(Math.abs(dx)<.8+PR&&Math.abs(dz)<.5+PR){if(Math.abs(dx)/(.8+PR)>Math.abs(dz)/(.5+PR))P.x=ANTA.x+Math.sign(dx)*(.8+PR);else P.z=ANTA.z+Math.sign(dz)*(.5+PR)}}
    vents.forEach(v=>{const dx=P.x-v.x,dz=P.z-v.z,d=hyp(dx,dz),r=.95+PR;if(d<r&&d>1e-4){P.x=v.x+dx/d*r;P.z=v.z+dz/d*r}});
    {const dx=P.x-GATE.x,dz=P.z-GATE.z,d=hyp(dx,dz),r=.55+PR;if(d<r&&d>1e-4){P.x=GATE.x+dx/d*r;P.z=GATE.z+dz/d*r}}}

  /* ---- 캡슐 단면 패널 ---- */
  function drawSec(){const W=sec.width,H=sec.height;sg.fillStyle='#140f1e';sg.fillRect(0,0,W,H);sg.fillStyle='#d8d0f0';sg.font='bold 12px "Noto Sans KR",sans-serif';sg.textAlign='left';
    if(rel&&(rel.slow||rel.burst)){sg.fillText('혈중 농도 그래프',8,16);const x0=14,y0=128,gw=196,gh=100;sg.fillStyle='rgba(90,232,168,.22)';sg.fillRect(x0,y0-gh*.7,gw,gh*.3);sg.fillStyle='#9affc8';sg.font='10px "Noto Sans KR"';sg.fillText('치료 범위',x0+gw-48,y0-gh*.7+12);sg.strokeStyle='#ff6a5a';sg.setLineDash([4,3]);sg.beginPath();sg.moveTo(x0,y0-gh*.9);sg.lineTo(x0+gw,y0-gh*.9);sg.stroke();sg.setLineDash([]);sg.fillStyle='#ff8a7a';sg.fillText('부작용 선',x0+2,y0-gh*.9-3);
      sg.strokeStyle='#8a80a8';sg.beginPath();sg.moveTo(x0,y0-gh);sg.lineTo(x0,y0);sg.lineTo(x0+gw,y0);sg.stroke();sg.strokeStyle=rel.burst?'#ff8a6a':'#bfffe8';sg.lineWidth=3;sg.beginPath();const n=rel.curve.length,N=Math.max(1,Math.round(rel.dur/ (1/60)));rel.curve.forEach((v,i)=>{const x=x0+i/N*gw*1.0,y=y0-Math.min(1.05,v)*gh;i?sg.lineTo(Math.min(x0+gw,x),y):sg.moveTo(x,y)});sg.stroke();sg.lineWidth=1;
      sg.fillStyle='#e8e0ff';sg.font='bold 11px "Noto Sans KR"';sg.fillText(rel.burst?'급속 방출 — 농도 급상승':'서방형 — 천천히 일정하게',x0+4,y0+16);return}
    sg.fillText('캡슐 단면',8,16);const cx=58,cy=78;const n=C.layers.length;
    for(let i=n-1;i>=0;i--){const l=C.layers[i],r=16+(i+1)*10;sg.beginPath();sg.arc(cx,cy,r,0,7);sg.fillStyle=l.t==='E'?'rgba(150,255,220,.55)':'rgba(255,168,74,.9)';sg.fill();sg.strokeStyle='#140f1e';sg.lineWidth=2;sg.stroke();
      if(i===n-1&&l.hp<1){sg.beginPath();sg.arc(cx,cy,r-5,-Math.PI/2,-Math.PI/2+TAU*(1-l.hp));sg.strokeStyle='rgba(255,90,40,.95)';sg.lineWidth=8;sg.stroke()}}
    sg.lineWidth=1;sg.beginPath();sg.arc(cx,cy,16,0,7);sg.fillStyle=C.inv>0&&Math.sin(performance.now()/60)>0?'#ff6a4a':'#ffc83a';sg.fill();sg.fillStyle='#3a7aff';sg.beginPath();sg.arc(cx-4,cy-3,5,0,7);sg.fill();
    if(!n){sg.strokeStyle='rgba(255,120,90,.8)';sg.setLineDash([3,3]);sg.beginPath();sg.arc(cx,cy,22,0,7);sg.stroke();sg.setLineDash([])}
    sg.font='bold 11px "Noto Sans KR",sans-serif';sg.fillStyle='#c8c0e0';sg.fillText('바깥 → 안',114,32);const L=C.layers.slice().reverse();if(!L.length){sg.fillStyle='#ff9a7a';sg.fillText('코팅 없음!',114,50)}L.forEach((l,i)=>{sg.fillStyle=l.t==='E'?'#9affd8':'#ffb86a';sg.fillText((i+1)+'. '+(l.t==='E'?'장용 코팅':'서방형 링')+(i===0&&l.hp<1?' ('+Math.round(l.hp*100)+'%)':''),114,50+i*15)});
    const z=zoneOf(C.x,C.z);const ph=z==='acid'?['pH 1.2 위산!','#ff6a4a']:z==='gut'?['pH 7.4 장','#5ae8c8']:z==='eso'?['pH 7 식도','#d8d0f0']:['pH 2 위','#ffb08a'];sg.fillStyle=ph[1];sg.font='900 13px "Do Hyeon","Noto Sans KR",sans-serif';sg.fillText(ph[0],8,H-24);
    {const bx=114,by=H-50,bw=96;sg.fillStyle='#0008';sg.fillRect(bx,by,bw,8);sg.fillStyle='rgba(90,232,168,.55)';sg.fillRect(bx+bw*CUR.rx[0]/4,by,bw*(CUR.rx[1]-CUR.rx[0])/4,8);const th=thick();sg.fillStyle=rxState()==='ok'?'#ffffff':'#ff9a6a';sg.fillRect(bx+bw*Math.min(4,th)/4-2,by-3,4,14);sg.fillStyle='#d8d0f0';sg.font='10px "Noto Sans KR"';sg.fillText('두께 '+th.toFixed(1)+' / 처방 '+CUR.rx[0]+'~'+CUR.rx[1],bx,by-4)}
    sg.fillStyle='#0008';sg.fillRect(100,H-18,110,9);sg.fillStyle=C.pot>50?'#ffd84a':'#ff8a4a';sg.fillRect(100,H-18,110*C.pot/100,9);sg.fillStyle='#d8d0f0';sg.font='10px "Noto Sans KR"';sg.fillText('약효 '+C.pot+'%',100,H-22)}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;lab3.visible=!inRoom;capG.visible=!inRoom;cShadow.visible=!inRoom;tether.visible=!inRoom&&!C.free;
    if(inRoom){meP.g.position.set(.6,0,RZ-1.6);meP.g.rotation.y=0;pShadow.visible=false;jar.visible=false;pose(meP,state==='outro'||state==='win'?'wave':gestT>0?'aim':'idle',t);if(guest.p)pose(guest.p,state==='outro'||state==='win'?'cheers':'idle',state==='outro'||state==='win'?t*3:t)}
    else{meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.visible=true;pShadow.position.set(P.x,.05,P.z);
      const mv=hyp(P.vx,P.vz)>.5;if(state==='clear'||state==='party'||okT>0)pose(meP,'cheers',t*5);else if(gestT>0)pose(meP,'aim',t*6);else pose(meP,mv?'run':'idle',t*(mv?hyp(P.vx,P.vz)*.9:1));
      jar.visible=P.base;jar.position.set(P.x+Math.sin(P.hd)*.5,1.3,P.z+Math.cos(P.hd)*.5)}
    /* 캡슐 */
    C.y=1+Math.sin(t*2.4)*.08-C.sink*.45;capG.position.set(C.x+(C.inv>0?Math.sin(t*60)*.05:0),C.y,C.z);capG.rotation.z=clamp2(-C.vx*.08,-.5,.5);capG.rotation.x=clamp2(C.vz*.08,-.5,.5);core.rotation.y=t*1.3;core.rotation.x=t*.7;coreGl.material.opacity=.45+.15*Math.sin(t*5);layerMeshes.forEach((m,i)=>m.rotation.y=t*(.4+i*.2));
    cShadow.position.set(C.x,.05,C.z);{const pos=tether.geometry.attributes.position;pos.setXYZ(0,P.x,1.1,P.z);pos.setXYZ(1,C.x,C.y,C.z);pos.needsUpdate=true;tether.computeLineDistances()}
    pads.forEach(p=>{p.ic.rotation.y=t*1.5;p.ic.position.y=1.5+Math.sin(t*2+p.x)*.12;const near=hyp(P.x-p.x,P.z-p.z)<1.45;p.top.material.opacity=near?1:.75});
    if(GATE.core){GATE.core.scale.setScalar(1+Math.sin(t*3)*.05);GATE.gl.material.opacity=.3+(rel?.3:0)+.08*Math.sin(t*4)}
    /* HUD */
    hpE.textContent='코스 '+(ci+1)+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>${CUR.nm}</span><small>약효 ${C.pot}% · 코팅 ${C.layers.length}겹${P.base?' · 제산제 들고 있음':''}</small>`;
    {const th=thick(),rs=rxState();const h=`<b>${CUR.nm}</b>📋 처방: 도착 때 코팅 <u>${CUR.rx[0]}~${CUR.rx[1]}겹</u><br>· 지금 <${rs==='ok'?'u':'i'}>${th.toFixed(1)}겹 ${rs==='ok'?'✔ 처방 범위':rs==='thick'?'▲ 두꺼움':'▼ 얇음'}</${rs==='ok'?'u':'i'}><br>${CUR.needS?`· <i>서방형 링</i> 필요 — <i>안쪽</i>에 먼저! ${hasS()?'<u>✔</u>':''}<br>`:''}${CUR.anta?'· 파란 제산제로 위산 <u>중화</u> 가능<br>':''}${CUR.vents.length?'· 붉은 파동은 <u>초록 빈틈</u>으로<br>':''}${CUR.sparks?'· 노란 스파크는 <u>몸으로 막기</u><br>':''}· 흡수 게이트에서 K = 방출`;if(card.innerHTML!==h)card.innerHTML=h}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    gauge.style.display=rel?'block':'none';if(rel)gaugeI.style.width=Math.min(100,rel.t/rel.dur*100)+'%';
    if(!inRoom)drawSec();
    const al=[];if(state==='play'&&!rel){if(!C.layers.length&&C.z<12.6&&C.z>ZI&&pools.some(p=>p.neu<=0&&inPool(p,C.x,C.z,2.2)))al.push('코팅이 없어요! 위산에 닿으면 약효 손실');else if(acidAt(C.x,C.z)&&C.layers.length)al.push('위산이 코팅을 녹이는 중 — 남은 '+C.layers.length+'겹');if(CUR.needS&&!hasS()&&C.z<ZI+1)al.push('서방형 링 없음 — 이대로 방출하면 급속 방출!');else if(C.z<ZI&&rxState()==='thick')al.push('처방보다 두꺼워요 — 위산에 살짝 담가 깎아요');else if(C.z<ZI&&rxState()==='thin')al.push('처방보다 얇아요 — 발판으로 돌아가 덧감아요')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){if(rel)pr=rel.slow?'방출 중 — 몰려오는 스파크를 몸으로 막아요!':'약효 방출 중…';
      else if(ANTA&&!P.base&&hyp(P.x-ANTA.x,P.z-ANTA.z)<2.1)pr='K : 제산제 들기';
      else if(P.base&&pools.some(p=>p.neu<=0&&inPool(p,P.x,P.z,1.1)))pr='K : 제산제 부어 중화';
      else{const pad=pads.find(q=>hyp(P.x-q.x,P.z-q.z)<1.45);if(pad)pr=C.layers.length>=4?'최대 4겹이에요':'K : '+(pad.t==='E'?'장용 코팅':'서방형 링')+' 감기 (지금 '+C.layers.length+'겹)';
        else if(hyp(P.x-GATE.x,P.z-GATE.z)<GATE.R+.6)pr=CUR.needS&&!hasS()?'K : 방출 (서방형 링 없음 — 급속 방출!)':rxState()==='ok'?'K : 약효 방출 (처방 일치)':'K : 방출 — '+thick().toFixed(1)+'겹은 처방 밖이에요!';
        else if(P.base)pr='붉은 위산 가장자리로 — K로 중화';
        else if(!C.layers.length&&C.z>ZI)pr='코팅 발판(육각)으로 — 캡슐을 감싸요';
        else pr='흡수 게이트로 캡슐을 안내해요'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 60%,rgba(30,10,30,.35) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3,3.1-k*.4,RZ+6.6-k*2);cam.lookAt(.4,1.2,RZ-1.2)}
    else if(state==='party'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*4*k,9-k*1.5,GATE.z+9-k*2);cam.lookAt(GATE.x,.6,GATE.z)}
    else{const cx=clamp2(P.x*.35,-3,3),cz=clamp2((P.z+C.z)/2,-9.5,11);cam.position.set(sx+cx,13.5-punch+sy,cz+9.8);cam.lookAt(cx,0,cz-1.6)}
    if(camOv){cam.position.set(camOv[0],camOv[1],camOv[2]);cam.lookAt(camOv[3],camOv[4],camOv[5])}
    renderer.render(scene,cam)}
  let camOv=null;
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[약사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__phDbg={P,C,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,setupCourse,cleanup:()=>cleanup(),GATE,START,acidAt,hasS,thick,rxState,
    get pools(){return pools},get pads(){return pads},get vents(){return vents},get waves(){return waves},get sparks(){return sparks},get ANTA(){return ANTA},get rel(){return rel},get ci(){return ci},
    get state(){return state},set state(v){state=v},get mist(){return mist},set camOv(v){camOv=v},get clock(){return clock},get pots(){return pots},
    get stats(){return{losses,bursts,rxMiss,coats,neus,blocks,pops,dissolves}}};
  rdFont();
  overlay(`<h2 class="howh">💊 캡슐 배달</h2><p>약이 위산에 녹기 전에 코팅해서<br>아픈 곳까지 데려가라!</p><p>W A S D 끌고 가기 · K 코팅 (최대 4겹) / 방출<br>줄에 달린 약은 흔들린다. 처방만큼 겹이 남아야 한다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_pharm={title:'약사 게임',run};
})();
