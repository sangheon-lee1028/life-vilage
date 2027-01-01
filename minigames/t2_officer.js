/* ===== 장교 게임 — 전선 사령부: 4방향 방어선 지휘 & 기갑 공세 저지 (직업별 미니게임 · 장교) =====
 * 해 질 녘 전장. 지휘관(내 캐릭터)이 사령부 기지 안을 뛰어다니며 지휘한다.
 *   방향별 무전대에서 K = 그 방어선으로 분대(최대 4명) 파견
 *   미사일 창고에서 K = 대전차 미사일 들기 → 발사대에서 K = 적 전차에 발사
 *   전차 격납고 K = 아군 전차 출동(가장 위험한 방어선) / 포병 무전 K = 적 밀집 지점 포격
 *   정찰 드론은 자동으로 날며 적을 비춘다
 * 시간 제한 없음, 점프 없음. 실수 = 사령부 피격 · 방어선 붕괴 · 아군 전차 격파 · 아군 오폭
 * 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const RZ=90,PR=.45,LR=17,CRAD=9.6,SP=44;
const CSS=`#mgOf{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgOf canvas.main{display:block;width:100%;height:100%}
#mgOf .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgOf .hud b{font-size:20px;white-space:nowrap}
#mgOf .hud .mid{text-align:center;font-size:17px}
#mgOf .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgOf .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgOf .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgOf .bar.f i{background:#7ed957}


#mgOf .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgOf .msg.on{opacity:1}
#mgOf .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgOf .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgOf .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgOf .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgOf .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgOf .ov b{font-weight:800;color:#fff3b0}
#mgOf .ov .keys{font-size:15px;color:#ffe9a8}
#mgOf .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgOf .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgOf .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgOf .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgOf .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgOf .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgOf .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgOf .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgOf .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgOf .ic ul.rl li.w{border-left-color:#ff5a48}
#mgOf .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgOf .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgOf .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgOf .ov{padding:20px 16px 44px}#mgOf .ic{gap:10px;padding:26px 22px 22px}#mgOf .ic h2{font-size:34px}#mgOf .ic p.lead{font-size:18px;line-height:1.4}#mgOf .ic ul.rl{gap:6px}#mgOf .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgOf .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgOf .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgOf .ic h2{font-size:36px}#mgOf .ic ul.rl li{font-size:16px}}
#mgOf .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgOf .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgOf .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgOf .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgOf .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgOf .bar{height:5px;margin-top:2px}#mgOf .hud b{font-size:16px}}
@media (pointer:coarse){#mgOf .stick{display:block}#mgOf .btn{display:flex}}







#mgOf canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgOf .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgOf .radio.on{opacity:1}
#mgOf .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgOf .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgOf .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgOf .radio{top:36px;font-size:11.5px}#mgOf canvas.map{top:34px;width:90px;height:58px}#mgOf .hud b{font-size:16px}}

#mgOf .ov{background:rgba(6,10,6,.94)}
#mgOf .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgOf .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgOf .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgOf .ic ul.rl li b{color:#ffe27a}
#mgOf .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgOf .ic p.lead{font-size:20px}#mgOf .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgOf .ic ul.rl li{font-size:16px}}
#mgOf canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgOf .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgOf .fade.on{opacity:.85}
#mgOf .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgOf .bigmsg.on{opacity:1;transform:scale(1)}
#mgOf .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgOf .gauge.on{display:block}
#mgOf .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgOf .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgOf .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgOf .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgOf .msg{font-size:28px;color:#fff}
#mgOf .hud b{font-size:22px}
@media (max-width:600px){#mgOf .bigmsg{font-size:44px}}
`;
const CSS2=`#mgOf{background:#120e14}
#mgOf .radar{position:absolute;left:10px;bottom:12px;width:180px;height:180px;border-radius:50%;border:3px solid #6a8a4a;background:#0a120ad8;pointer-events:none;box-shadow:0 0 18px #0008}
#mgOf .sup{position:absolute;right:10px;top:40px;display:flex;flex-direction:column;gap:5px;align-items:flex-end;pointer-events:none;font:800 12px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgOf .sup b{display:block;min-width:200px;padding:4px 9px;border-radius:10px;background:#000a;border:2px solid #fff4;font-weight:800}
#mgOf .sup b.ok{border-color:#9affa0}#mgOf .sup b.cd{border-color:#888}#mgOf .sup b.hot{border-color:#ff6a4a;box-shadow:0 0 10px #ff6a4a}#mgOf .sup b.go{border-color:#7ad8ff}
#mgOf .sup s{display:block;height:5px;border-radius:3px;background:#0008;margin-top:3px;overflow:hidden;text-decoration:none}#mgOf .sup s i{display:block;height:100%;background:#ffd447}
#mgOf .bub{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:min(520px,86vw);background:#f4f0e4;color:#2a2a1a;border-radius:18px;padding:14px 22px;font:700 20px 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .4s;pointer-events:none;text-align:center;z-index:20}#mgOf .bub.on{opacity:1}#mgOf .bub small{display:block;font-size:13px;color:#6a7a3a;margin-bottom:4px}
#mgOf .fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:25}
#mgOf .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgOf .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 21px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffc08a;text-shadow:0 2px 0 #2a0800,0 0 14px #ff6a2a;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(30,10,0,.55) 20%,rgba(30,10,0,.55) 80%,transparent);padding:6px 0}#mgOf .alert.on{opacity:1}
#mgOf .slate{position:absolute;left:50%;top:72%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#f4f0e4;border:4px solid #c8a83a;border-radius:16px;color:#2a2a1a;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #0006;z-index:30;pointer-events:none}
#mgOf .slate div{padding:18px 10px}#mgOf .slate small{display:block;font-size:15px;color:#6a7a3a;margin-top:6px}
#mgOf .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#1a2014;border:2px solid #c8a83a;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgOf .rep b{color:#ffe08a}
@media (max-width:640px){#mgOf .radar{width:130px;height:130px;bottom:90px}#mgOf .sup b{min-width:150px;font-size:11px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgOfCss')){const s=document.createElement('style');s.id='mgOfCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgOf';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const FOG=0x6a4a5a;scene.background=new THREE.Color(FOG);scene.fog=new THREE.Fog(FOG,40,95);
  const cam=new THREE.PerspectiveCamera(50,1,.1,300);
  const hemiL=new THREE.HemisphereLight(0xffd8b0,0x3a3040,.75);scene.add(hemiL);const sun=new THREE.DirectionalLight(0xffa868,.75);sun.position.set(-30,22,-40);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,lerp=(a,b,u)=>a+(b-a)*u;
  const angD=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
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
  let lastShot=0;const sndShot=v=>{const n=performance.now();if(n-lastShot<55)return;lastShot=n;noise(.1,rnd(1600,2600),.8,'bandpass',v||.05)};
  const sndBoom=big=>{noise(big?.9:.5,big?380:600,.7,'lowpass',big?.3:.16);tone(big?70:110,40,big?.6:.3,'sine',big?.25:.12)};
  const sndCannon=()=>{noise(.6,500,.6,'lowpass',.22);tone(90,45,.4,'sine',.2)};
  const sndRadio=()=>{tone(1200,1200,.06,'square',.04);tone(900,900,.06,'square',.04,.08);noise(.3,2500,2,'bandpass',.03,.15)};
  const sndWhistle=()=>{tone(1900,2500,.14,'sine',.1);tone(2400,2000,.25,'sine',.1,.16)};
  const sndMissile=()=>{noise(1.4,1200,.6,'bandpass',.12);tone(300,900,1,'sawtooth',.03)};
  const sndAlarm=()=>{tone(740,740,.12,'square',.08);tone(560,560,.12,'square',.08,.15)};
  const sndHorn=()=>{tone(220,200,.9,'sawtooth',.1);tone(330,300,.9,'sawtooth',.06)};
  const sndTick=()=>tone(660,660,.1,'sine',.08);
  const sndPick=()=>{tone(400,600,.12,'triangle',.07);noise(.1,800,1,'lowpass',.05)};
  const sndArty=()=>{tone(2200,500,1.6,'sine',.04)};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.4,'sine',.1);tone(f*2,f*2,.6,'triangle',.03)},i*160))};
  let engine=null;function engineOn(){const a=ac();if(!a||engine)return;const o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.value=38;f.type='lowpass';f.frequency.value=140;g.gain.value=0;o.connect(f);f.connect(g);g.connect(a.destination);o.start();engine={o,g}}

  /* ---- 공용 ---- */
  const softT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const smokeT=canvasTex(64,64,(g,w,h)=>{for(let i=0;i<7;i++){const x=rnd(18,46),y=rnd(18,46),r=rnd(10,18);const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)}});
  const glow=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op==null?1:op}));s.scale.set(sc,sc,1);return s};
  const puffs=[];function puff(x,y,z,col,sz,life,vy,gr,op,add,map){if(puffs.length>320)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:map||softT,color:col,transparent:true,depthWrite:false,opacity:op||.6,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);puffs.push({s,life,L:life,vy,gr,sz,op:op||.6,vx:0,vz:0})}
  const labTex=(txt,col,fs)=>canvasTex(512,72,(g,w,h)=>{g.font=`400 ${fs||36}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign='center';g.lineWidth=7;g.strokeStyle='#14120c';g.strokeText(txt,w/2,48);g.fillStyle=col;g.fillText(txt,w/2,48)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(4.6*(sc||1),.65*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};

  /* ================= 작전 천막 (z=RZ) ================= */
  const room=new THREE.Group();room.position.set(0,0,RZ);scene.add(room);
  {const canvasM=M(0x6a6a4a);BX(12,.1,10,M(0x4a3a2a),0,-.05,0,room);
    const tent=new THREE.Mesh(new THREE.CylinderGeometry(6.5,6.5,12,4,1,true,Math.PI/4,Math.PI),new THREE.MeshLambertMaterial({color:0x5a5a3a,side:THREE.DoubleSide}));tent.rotation.z=Math.PI/2;tent.position.set(0,0,0);tent.scale.set(1,1,.8);room.add(tent);
    BX(12,6,.2,canvasM,0,3,-5,room);
    /* 작전 지도 탁자 */
    BX(3.6,.12,2.4,M(0x6a4a2a),0,1.05,-.8,room);[[-1.6,-1.8],[1.6,-1.8],[-1.6,.2],[1.6,.2]].forEach(([x,z])=>BX(.12,1,.12,M(0x4a3a22),x,.5,z,room));
    {const p=new THREE.Mesh(new THREE.PlaneGeometry(3.3,2.1),MB(0xffffff,{map:canvasTex(330,210,(g,w,h)=>{g.fillStyle='#c8b888';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,70,40,.4)';for(let i=0;i<12;i++){g.beginPath();g.arc(rnd(0,w),rnd(0,h),rnd(10,40),0,7);g.stroke()}g.strokeStyle='#3a5a2a';g.lineWidth=4;g.beginPath();g.arc(w/2,h/2,40,0,7);g.stroke();g.fillStyle='#3a5a2a';g.fillRect(w/2-8,h/2-8,16,16);g.strokeStyle='#c83a2a';g.lineWidth=5;[[w/2,10,w/2,h/2-50],[w-10,h/2,w/2+50,h/2],[30,30,w/2-40,h/2-30]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();g.beginPath();g.arc(c,d,6,0,7);g.fillStyle='#c83a2a';g.fill()})})}));p.rotation.x=-Math.PI/2;p.position.set(0,1.12,-.8);room.add(p)}
    const lamp=new THREE.PointLight(0xffc878,1.2,10);lamp.position.set(0,3.2,-.8);room.add(lamp);SPH(.18,MB(0xffe0a0),0,3.2,-.8,room);
    for(let k=0;k<4;k++)BX(.7,.5,.5,M(0x4a5a2a),-4.6+k*.8,.25,-4.2,room);BX(1.4,1.6,.6,M(0x3a3a2a),4.4,.8,-4.3,room);BX(.4,.3,.2,M(0x1a1a1a),4.4,1.3,-3.95,room)}

  /* 방 꾸미기: 길을 막지 않게 벽에 붙이거나 바닥에 납작하게 */
  {const P=(w,h,map,x,y,z,ry,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);m.rotation.y=ry||0;room.add(m);return m};
    const flat=(w,d,map,x,y,z,o)=>{const m=P(w,d,map,x,y,z,0,o);m.rotation.x=-Math.PI/2;return m};
    const walls=map=>{P(12,6,map,0,3,-4.89);P(9.9,6,map,-5.89,3,.05,Math.PI/2);P(9.9,6,map,5.89,3,.05,-Math.PI/2)};
    const win=(x,y,z,ry,sky)=>P(2.2,1.7,canvasTex(220,170,(g,w,h)=>{g.fillStyle='#f4ecd8';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);g.fillStyle=gr;g.fillRect(10,10,w-20,h-20);
      g.fillStyle=sky[2];for(let i=0;i<7;i++){g.fillRect(12+i*29,h-60-(i*37%50),24,48+(i*37%50))}g.fillStyle='#f4ecd8';g.fillRect(w/2-4,8,8,h-16);g.fillRect(8,h/2-4,w-16,8)}),x,y,z,ry,{emissive:0x333333});
    const clock=(x,y)=>P(.8,.8,canvasTex(96,96,(g)=>{g.fillStyle='#4a3a34';g.beginPath();g.arc(48,48,47,0,7);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.fillStyle='#4a3a34';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.fillRect(48+Math.sin(a)*33-2,48-Math.cos(a)*33-2,4,4)}g.lineWidth=5;g.strokeStyle='#4a3a34';g.beginPath();g.moveTo(48,48);g.lineTo(48,22);g.moveTo(48,48);g.lineTo(68,56);g.stroke()}),x,y,-4.84,0,{transparent:true});
    const cloth=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#77724c';g.fillRect(0,0,w,h);for(let i=0;i<2400;i++){g.fillStyle=i%2?'rgba(255,240,190,.07)':'rgba(0,0,0,.09)';g.fillRect((i*137.5)%w,(i*71.3)%h,8,2)}for(let x=0;x<=w;x+=85){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,0,5,h);g.fillStyle='rgba(255,240,190,.2)';for(let y=4;y<h;y+=14)g.fillRect(x+8,y,2,7)}});
    P(8.4,4.8,cloth,0,2.3,-4.38).rotation.x=.32;/* 천막 뒷면 기울기를 따라 */
    flat(9.6,9.6,canvasTex(384,384,(g,w,h)=>{for(let i=0;i<12;i++){g.fillStyle=['#7a5a3a','#6c4e32','#83633f'][i%3];g.fillRect(i*32,0,32,h);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i*32,0,2,h);g.fillRect(i*32,(i*113)%h,32,2);for(let y=(i*113)%h+6;y<h;y+=120){g.fillRect(i*32+6,y,3,3);g.fillRect(i*32+23,y,3,3)}}}),0,.012,.05);
    flat(5.2,3.8,canvasTex(260,190,(g,w,h)=>{g.fillStyle='#5c3a30';g.fillRect(0,0,w,h);g.strokeStyle='#a08a62';g.lineWidth=5;g.strokeRect(10,10,w-20,h-20);g.lineWidth=2;g.strokeRect(20,20,w-40,h-40)}),0,.022,-.7);
    /* 뒷벽 대형 지도와 사진 */
    P(3.6,1.9,canvasTex(360,190,(g,w,h)=>{g.fillStyle='#5a3a22';g.fillRect(0,0,w,h);g.fillStyle='#d8c898';g.fillRect(8,8,w-16,h-16);g.fillStyle='#a8b878';[[70,70,46],[180,120,58],[290,60,40]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r*1.3,r*.8,.4,0,7);g.fill()});g.strokeStyle='#4a7aa8';g.lineWidth=7;g.beginPath();g.moveTo(8,150);g.bezierCurveTo(110,90,200,180,352,100);g.stroke();g.strokeStyle='rgba(80,60,30,.35)';g.lineWidth=1;for(let x=36;x<w;x+=36){g.beginPath();g.moveTo(x,8);g.lineTo(x,h-8);g.stroke()}g.fillStyle='#c83a2a';[[70,60],[170,104],[212,132],[292,56],[120,150]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,7,0,7);g.fill()});g.strokeStyle='#c83a2a';g.lineWidth=2;g.beginPath();g.moveTo(70,60);g.lineTo(170,104);g.lineTo(292,56);g.stroke()}),0,2.7,-4.2,0,{emissive:0x222018}).rotation.x=.32;
    for(const s of [-1,1]){CY(.05,.05,3.2,M(0x8a6a3a),s*2.9,1.6,-3.95,room,8);P(.9,1.3,canvasTex(90,130,(g,w,h)=>{g.fillStyle=s<0?'#3a6a3a':'#8a2a2a';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(w/2,h-26);g.lineTo(0,h);g.fill();g.fillStyle='#ffd447';g.beginPath();g.moveTo(45,30);g.lineTo(58,54);g.lineTo(45,78);g.lineTo(32,54);g.fill()}),s*2.9,2.5,-3.86,0,{transparent:true})}
    /* 모래주머니 · 철모 · 무전 책상 */
    for(let k=0;k<12;k++){const c=BX(.62,.3,.36,M(k%2?0x9a8a5c:0x8a7a50),-2.0+(k%6)*.66+(k>5?.33:0),k>5?.46:.16,-4.55,room);c.rotation.y=(k%3-1)*.06}
    for(let k=0;k<3;k++){const m=SPH(.24,M(0x4a5a30),-4.4+k*.8,.6,-4.2,room);m.scale.y=.6}
    BX(.5,.36,.3,M(0x3a4a2a),4.0,1.78,-4.3,room);BX(.3,.22,.02,MB(0x8ae8a0),4.0,1.8,-4.14,room);CY(.015,.015,.9,M(0x1a1a1a),4.2,2.4,-4.3,room,5);
    BX(.04,1.8,.04,M(0x1a1a14),0,4.1,-.8,room);CY(.14,.42,.26,M(0x3a4a2a),0,3.36,-.8,room,12);
    [[-1.2,-.1,0xf4ecd0],[1.3,-1.5,0xd8e0c8]].forEach(([x,z,c])=>BX(.55,.02,.42,M(c),x,1.13,z,room));CY(.09,.08,.18,M(0x6a7a8a),1.4,1.21,0,room,10);
    const fill=new THREE.PointLight(0xffd8a0,.7,11);fill.position.set(0,3,2);room.add(fill)}
  /* ================= 전장 ================= */
  const fld=new THREE.Group();scene.add(fld);
  const U=[[0,-1],[1,0],[0,1],[-1,0]],DN=['북','동','남','서'];
  const groundT=canvasTex(1024,1024,(g,w,h)=>{g.fillStyle='#6a6a48';g.fillRect(0,0,w,h);
    for(let i=0;i<500;i++){g.fillStyle=pick(['rgba(90,100,60,.35)','rgba(120,100,70,.3)','rgba(60,60,40,.3)','rgba(140,120,80,.25)']);g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(10,60),rnd(6,30),rnd(0,3),0,7);g.fill()}
    for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'rgba(40,40,20,.25)':'rgba(170,160,110,.2)';g.fillRect(rnd(0,w),rnd(0,h),rnd(1,3),rnd(1,3))}
    for(let k=0;k<6;k++){g.strokeStyle='rgba(50,40,30,.35)';g.lineWidth=10;const a=rnd(0,TAU);let x=w/2+Math.cos(a)*60,y=h/2+Math.sin(a)*60;g.beginPath();g.moveTo(x,y);for(let s=0;s<20;s++){x+=Math.cos(a)*24+rnd(-8,8);y+=Math.sin(a)*24+rnd(-8,8);g.lineTo(x,y)}g.stroke();g.strokeStyle='rgba(30,25,20,.25)';g.lineWidth=3;g.setLineDash([4,6]);g.stroke();g.setLineDash([])}});
  {const f=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshLambertMaterial({map:groundT}));f.rotation.x=-Math.PI/2;fld.add(f)}
  /* 크레이터 */
  const craterT=canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,8,64,64,62);gr.addColorStop(0,'rgba(20,15,10,.9)');gr.addColorStop(.55,'rgba(40,30,20,.75)');gr.addColorStop(.75,'rgba(110,90,60,.6)');gr.addColorStop(1,'rgba(110,90,60,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const craters=[];const crater=(x,z,r,par)=>{if(!par&&craters.length>40){const o=craters.shift();fld.remove(o)}const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:craterT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=rnd(0,3);m.position.set(x,.02,z);(par||fld).add(m);if(!par)craters.push(m);return m};
  for(let i=0;i<40;i++){const a=rnd(0,TAU),r=rnd(22,60);crater(Math.cos(a)*r,Math.sin(a)*r,rnd(1,2.6))}
  /* 기지 바닥 */
  {const cT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8a8670';g.fillRect(0,0,w,h);for(let i=0;i<2000;i++){g.fillStyle=Math.random()<.5?'rgba(60,60,50,.2)':'rgba(200,190,160,.15)';g.fillRect(rnd(0,w),rnd(0,h),2,2)}g.strokeStyle='rgba(60,60,50,.4)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32,h);g.stroke();g.beginPath();g.moveTo(0,i*32);g.lineTo(w,i*32);g.stroke()}});cT.wrapS=cT.wrapT=THREE.RepeatWrapping;cT.repeat.set(4,4);
    const c=new THREE.Mesh(new THREE.CircleGeometry(CRAD+.6,48),M(0xffffff,{map:cT}));c.rotation.x=-Math.PI/2;c.position.y=.03;fld.add(c)}
  /* 모래주머니 */
  const bagG=new THREE.SphereGeometry(1,10,6),bagMs=[M(0xb09a6a),M(0x9a8458),M(0xa8946a)];
  const bag=(x,y,z,rot,par)=>{const m=new THREE.Mesh(bagG,pick(bagMs));m.scale.set(.42,.2,.26);m.position.set(x,y,z);m.rotation.y=rot;(par||fld).add(m);return m};
  /* 기지 외벽 (방향마다 출입구) */
  for(let i=0;i<96;i++){const a=i/96*TAU;const gap=[0,1,2,3].some(k=>Math.abs(angD(a,Math.atan2(U[k][1],U[k][0])))<.12);if(gap)continue;for(let r=0;r<3;r++){const aa=a+(r%2?TAU/192:0);bag(Math.cos(aa)*(CRAD+.9),.18+r*.32,Math.sin(aa)*(CRAD+.9),-aa+Math.PI/2)}}
  /* 방어선 · 참호 · 철조망 */
  const lines=U.map((u,i)=>{const [ux,uz]=u,vx=-uz,vz=ux;const g=new THREE.Group();fld.add(g);
    const tr=new THREE.Mesh(new THREE.PlaneGeometry(12,1.6),MB(0x2a2014));tr.rotation.x=-Math.PI/2;tr.rotation.z=-Math.atan2(vz,vx);tr.position.set(ux*LR,.04,uz*LR);g.add(tr);
    for(let k=-14;k<=14;k++){for(let r=0;r<2;r++){const o=k*.42+(r?.21:0);bag(ux*(LR+1.15)+vx*o,.2+r*.3,uz*(LR+1.15)+vz*o,Math.atan2(vx,vz)+Math.PI/2+rnd(-.1,.1),g)}}
    for(let k=-6;k<=6;k++){const px=ux*(LR+5)+vx*k,pz=uz*(LR+5)+vz*k;CY(.04,.05,1,M(0x4a3a2a),px,.5,pz,g,5)}
    const pts=[];for(let k=-60;k<=60;k++){const o=k/10;pts.push(new THREE.Vector3(ux*(LR+5)+vx*o,.45+Math.sin(k*1.3)*.25,uz*(LR+5)+vz*o))}g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x9a9a9a})));
    const lb=lab(DN[i]+' 방어선','#fff',1.5);lb.position.set(ux*(LR-1.5),3.4,uz*(LR-1.5));fld.add(lb);
    const slots=[...Array(10)].map((_,k)=>{const o=-4.2+k*.93;return[ux*(LR+.35)+vx*o,uz*(LR+.35)+vz*o]});
    return{i,u,v:[vx,vz],g,lb,slots,prev:0,col:0}});
  /* 원경: 폐허 · 고목 · 불타는 잔해 · 언덕 */
  const fires=[];
  for(let i=0;i<10;i++){const a=i/10*TAU+rnd(-.2,.2),r=rnd(30,50);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.min(...U.map(u=>Math.abs(angD(a,Math.atan2(u[1],u[0])))))<.25)continue;const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,TAU);fld.add(g);const wm=M(pick([0x8a7a6a,0x7a6a5a,0x9a8a7a]));BX(4,rnd(2,4),.4,wm,0,1.5,0,g);BX(.4,rnd(1.5,3.5),3,wm,-1.8,1.2,1.4,g);for(let k=0;k<6;k++)BX(rnd(.3,.8),rnd(.2,.5),rnd(.3,.8),wm,rnd(-2,2),.2,rnd(-1,2.5),g)}
  for(let i=0;i<16;i++){const a=rnd(0,TAU),r=rnd(26,58);const x=Math.cos(a)*r,z=Math.sin(a)*r;const t=new THREE.Group();t.position.set(x,0,z);fld.add(t);CY(.12,.22,rnd(3,5),M(0x3a2a22),0,2,0,t,6);for(let k=0;k<3;k++){const b=CY(.05,.08,rnd(1,1.8),M(0x3a2a22),0,rnd(2.5,3.8),0,t,5);b.rotation.z=rnd(-1,1);b.rotation.y=rnd(0,TAU)}}
  const wrecks=[[-24,-26],[27,24],[-30,18],[22,-30]];
  wrecks.forEach(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd(0,TAU);g.rotation.z=rnd(-.15,.15);fld.add(g);BX(2.2,.7,3.2,M(0x2a2420),0,.5,0,g);BX(1.3,.5,1.5,M(0x221e1a),.3,1.1,.2,g);const b=CY(.08,.1,2,M(0x1a1814),.3,1.1,1.4,g,6);b.rotation.x=1.4;crater(x,z,3);const fl=glow(0xff7a2a,2.4,.8);fl.position.set(x,1.4,z);fld.add(fl);fires.push({s:fl,x,z,t:rnd(0,9)})});
  for(let i=0;i<14;i++){const a=i/14*TAU;const r=rnd(68,78);const h=new THREE.Mesh(new THREE.SphereGeometry(rnd(10,18),16,10),M(0x3a3448));h.scale.y=.35;h.position.set(Math.cos(a)*r,-1,Math.sin(a)*r);fld.add(h)}
  /* 사령부 벙커 */
  const HQ={x:0,z:0,hx:2.1,hz:1.9};
  const hqG=new THREE.Group();fld.add(hqG);
  {const con=new THREE.MeshPhongMaterial({color:0x8a8a7a,shininess:10});BX(4.2,2.2,3.8,con,0,1.1,0,hqG);BX(4.6,.3,4.2,M(0x6a6a5a),0,2.35,0,hqG);
    for(let k=-5;k<=5;k++){bag(k*.4,.2,2.1,0,hqG);bag(k*.4,.5,2.1,0,hqG);bag(k*.4,.2,-2.1,0,hqG)}
    BX(1.1,1.6,.1,M(0x2a2a22),0,.8,1.92,hqG);BX(2.6,.28,.1,M(0x1a1a14),0,1.6,1.92,hqG);
    CY(.06,.08,5,M(0x8a8a8a),-1.4,4.6,-1.2,hqG,6);const dish=new THREE.Group();dish.position.set(1.1,2.9,-.6);hqG.add(dish);const d=new THREE.Mesh(new THREE.SphereGeometry(.8,16,8,0,TAU,0,Math.PI/2.6),new THREE.MeshPhongMaterial({color:0xd8d8d0,side:THREE.DoubleSide}));d.rotation.x=Math.PI/2.4;dish.add(d);CY(.08,.08,.6,M(0x6a6a6a),0,-.3,0,dish,6);HQ.dish=dish;
    const flagT=canvasTex(64,40,(g,w,h)=>{g.fillStyle='#3a6a3a';g.fillRect(0,0,w,h);g.fillStyle='#ffd447';g.beginPath();g.moveTo(32,6);g.lineTo(38,20);g.lineTo(32,34);g.lineTo(26,20);g.fill()});const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.75,8,1),new THREE.MeshLambertMaterial({map:flagT,side:THREE.DoubleSide}));flag.position.set(-.8,6.6,-1.2);hqG.add(flag);HQ.flag=flag;CY(.04,.04,2,M(0xaaaaaa),-1.4,6.3,-1.2,hqG,5);
    const lb=lab('사령부','#ffe08a',.9);lb.position.set(0,4.2,0);hqG.add(lb)}
  /* 기지 시설 (스테이션) */
  const ST=[];const stLab=(s,txt,col)=>{const lb=lab(txt,col,1.15);lb.position.set(s.x,2.8,s.z);fld.add(lb);s.lb=lb};
  U.forEach((u,i)=>{const s={k:'radio',d:i,x:u[0]*6.4,z:u[1]*6.4,r:1.35};const g=new THREE.Group();g.position.set(s.x,0,s.z);fld.add(g);BX(1.2,.8,.7,M(0x5a5a3a),0,.4,0,g);BX(.6,.4,.35,M(0x3a4a2a),0,1,0,g);BX(.12,.12,.04,MB(0x7aff7a),.15,1.05,.18,g);CY(.02,.02,1.4,M(0x2a2a2a),-.2,1.8,0,g,4);
    const fT=canvasTex(64,64,(gg,w,h)=>{gg.fillStyle='#d8c040';gg.fillRect(0,0,w,h);gg.fillStyle='#1a1a1a';gg.font='bold 40px "Noto Sans KR",sans-serif';gg.textAlign='center';gg.fillText(DN[i],32,46)});const f=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),new THREE.MeshLambertMaterial({map:fT,side:THREE.DoubleSide}));f.position.set(.5,1.7,0);g.add(f);CY(.02,.02,1.7,M(0x6a6a6a),.2,.85,0,g,4);
    s.g=g;ST.push(s);stLab(s,DN[i]+' 무전대 · 분대 파견','#d8ffa8')});
  const DEP={k:'depot',x:-5.2,z:4.6,r:1.6},LAU={k:'launch',x:5.2,z:-4.6,r:1.6},GAR={k:'garage',x:5.4,z:4.4,r:1.8},ART={k:'arty',x:-5.2,z:-4.6,r:1.5};
  {const g=new THREE.Group();g.position.set(DEP.x,0,DEP.z);fld.add(g);for(let k=0;k<6;k++){const c=BX(1.2,.4,.5,M(0x4a5a2a),(k%2)*1.25-.6,.2+Math.floor(k/2)*.42,0,g);c.rotation.y=rnd(-.05,.05)}BX(.5,.1,.52,M(0xd8c040),-.6,.42,0,g);DEP.g=g;ST.push(DEP);stLab(DEP,'미사일 창고 · K로 들기','#ffd88a')}
  const launcherG=new THREE.Group();launcherG.position.set(LAU.x,0,LAU.z);fld.add(launcherG);const lRail=new THREE.Group();lRail.position.y=1.1;launcherG.add(lRail);
  {BX(1.6,.5,1.6,M(0x4a4a3a),0,.25,0,launcherG);CY(.25,.3,.6,M(0x3a3a2a),0,.7,0,launcherG,8);BX(.5,.3,2.4,M(0x5a6a3a),0,.15,0,lRail);lRail.rotation.x=-.5}
  const lMis=new THREE.Group();{const b=CY(.14,.14,1.6,M(0xd8d8c8),0,0,0,lMis,10);b.rotation.x=Math.PI/2;const n=new THREE.Mesh(new THREE.ConeGeometry(.14,.4,10),M(0xc83a2a));n.rotation.x=Math.PI/2;n.position.z=1;lMis.add(n);[0,1,2,3].forEach(k=>{const f=BX(.02,.3,.3,M(0x3a3a3a),0,0,-.7,lMis);f.rotation.z=k*Math.PI/2})}lMis.position.y=.35;lRail.add(lMis);lMis.visible=false;
  LAU.g=launcherG;ST.push(LAU);stLab(LAU,'대전차 미사일 발사대','#ffb08a');
  {const g=new THREE.Group();g.position.set(GAR.x,0,GAR.z);fld.add(g);[[-1.6,-1.4],[1.6,-1.4],[-1.6,1.4],[1.6,1.4]].forEach(([x,z])=>CY(.08,.08,2.6,M(0x4a3a2a),x,1.3,z,g,6));const net=new THREE.Mesh(new THREE.PlaneGeometry(3.8,3.4,6,6),new THREE.MeshLambertMaterial({map:canvasTex(128,128,(gg,w,h)=>{gg.fillStyle='#4a5a2a';gg.fillRect(0,0,w,h);for(let i=0;i<120;i++){gg.fillStyle=pick(['#3a4a1a','#6a6a3a','#2a3a1a']);gg.beginPath();gg.arc(rnd(0,w),rnd(0,h),rnd(3,9),0,7);gg.fill()}}),side:THREE.DoubleSide}));net.rotation.x=-Math.PI/2;net.position.y=2.6;const pa=net.geometry.attributes.position;for(let k=0;k<pa.count;k++)pa.setZ(k,-Math.abs(Math.sin(pa.getX(k)*1.3)*Math.cos(pa.getY(k)*1.2))*.35);net.geometry.computeVertexNormals();g.add(net);GAR.g=g;ST.push(GAR);stLab(GAR,'전차 격납고 · 출동','#a8e8ff')}
  {const g=new THREE.Group();g.position.set(ART.x,0,ART.z);fld.add(g);BX(1.4,.8,.9,M(0x6a5a3a),0,.4,0,g);const mp=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.7),MB(0xffffff,{map:canvasTex(120,70,(gg,w,h)=>{gg.fillStyle='#c8b888';gg.fillRect(0,0,w,h);gg.strokeStyle='#c83a2a';gg.lineWidth=3;gg.beginPath();gg.arc(60,35,14,0,7);gg.moveTo(40,35);gg.lineTo(80,35);gg.moveTo(60,15);gg.lineTo(60,55);gg.stroke()})}));mp.rotation.x=-Math.PI/2;mp.position.y=.82;g.add(mp);CY(.03,.03,3.2,M(0x3a3a3a),-.5,2.4,-.3,g,4);BX(.5,.35,.3,M(0x3a4a2a),.4,1,-.25,g);ART.g=g;ST.push(ART);stLab(ART,'포병 무전 · 포격 요청','#ffc0a0')}
  /* 탐조등 */
  const beams=[];[[-CRAD-.4,-CRAD-.4],[CRAD+.4,CRAD+.4]].forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x*.72,0,z*.72);fld.add(g);[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]].forEach(([a,b])=>CY(.06,.08,4,M(0x4a4a3a),a,2,b,g,5));BX(1.4,.15,1.4,M(0x3a3a2a),0,4,0,g);const hd=new THREE.Group();hd.position.y=4.5;g.add(hd);CY(.3,.35,.5,M(0x2a2a2a),0,0,0,hd,10).rotation.x=Math.PI/2;
    const bm=new THREE.Mesh(new THREE.ConeGeometry(2.2,26,24,1,true),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.06,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));bm.rotation.x=Math.PI/2;bm.position.z=13;const piv=new THREE.Group();piv.add(bm);hd.add(piv);piv.rotation.x=.18;beams.push({hd,ph:i*Math.PI})});
  /* 정찰 드론 */
  const drone=new THREE.Group();scene.add(drone);{BX(.7,.18,.7,M(0x3a3a3a),0,0,0,drone);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{BX(.06,.06,.7,M(0x2a2a2a),a*.35,0,b*.35,drone).rotation.y=Math.atan2(a,b);const r=new THREE.Mesh(new THREE.CircleGeometry(.3,12),new THREE.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.35,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.set(a*.6,.12,b*.6);drone.add(r)});const l=glow(0x7aff7a,.6,.9);l.position.y=-.1;drone.add(l);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(2.4,8,20,1,true),new THREE.MeshBasicMaterial({color:0xb0ffb0,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));cone.position.y=-4;drone.add(cone)}
  const droneSpot=new THREE.Mesh(new THREE.CircleGeometry(2.4,28),new THREE.MeshBasicMaterial({color:0xb0ffb0,transparent:true,opacity:.18,depthWrite:false}));droneSpot.rotation.x=-Math.PI/2;fld.add(droneSpot);

  /* ---- 병사 · 전차 모형 ---- */
  const MAT={fU:M(0x4e6238),fD:M(0x2a3420),fH:M(0x3e5030),eU:M(0x6a5444),eD:M(0x2e2620),eH:M(0x4a3a34),skin:M(0xe0b890),gun:M(0x1a1a18),belt:M(0x3a3422)};
  function soldierMesh(foe){const g=new THREE.Group();const u=foe?MAT.eU:MAT.fU,d=foe?MAT.eD:MAT.fD;
    const lL=new THREE.Group();lL.position.set(-.11,.52,0);g.add(lL);BX(.15,.5,.17,d,0,-.25,0,lL);const lR=new THREE.Group();lR.position.set(.11,.52,0);g.add(lR);BX(.15,.5,.17,d,0,-.25,0,lR);
    const up=new THREE.Group();up.position.y=.52;g.add(up);BX(.42,.52,.26,u,0,.27,0,up);BX(.44,.08,.28,MAT.belt,0,.05,0,up);SPH(.15,MAT.skin,0,.68,0,up);const hl=SPH(.19,foe?MAT.eH:MAT.fH,0,.75,-.01,up);hl.scale.y*=.72;
    const gun=new THREE.Group();gun.position.set(.16,.36,.12);up.add(gun);BX(.06,.09,.75,MAT.gun,0,0,.25,gun);
    const fl=glow(0xffe08a,.5,0);fl.position.set(.16,.36,.75);up.add(fl);
    g.scale.setScalar(1.15);return{g,lL,lR,up,gun,fl}}
  const camoT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.fillStyle=pick(['rgba(0,0,0,.25)','rgba(0,0,0,.15)','rgba(255,255,255,.2)']);g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(8,22),rnd(5,12),rnd(0,3),0,7);g.fill()}});
  const trackT=canvasTex(32,128,(g,w,h)=>{g.fillStyle='#2a2820';g.fillRect(0,0,w,h);g.fillStyle='#1a1814';for(let y=0;y<h;y+=10)g.fillRect(0,y,w,4)});trackT.wrapT=THREE.RepeatWrapping;
  function tankMesh(kind){const g=new THREE.Group();const col=kind==='f'?0x6a7a44:kind==='h'?0x5a4436:0x7a6a50;const bm=new THREE.MeshPhongMaterial({color:col,map:camoT,shininess:25});const dk=M(0x2a2620);const tm=new THREE.MeshLambertMaterial({map:trackT.clone()});tm.map.needsUpdate=true;tm.map.wrapT=THREE.RepeatWrapping;tm.map.repeat.set(1,3);
    const sc=kind==='h'?1.3:1;const body=new THREE.Group();body.scale.setScalar(sc);g.add(body);
    BX(2.1,.55,3.3,bm,0,.78,0,body);const fr=BX(2.1,.4,.8,bm,0,.85,1.75,body);fr.rotation.x=-.5;BX(1.9,.3,2.6,bm,0,1.15,-.2,body);
    [-1,1].forEach(s=>{BX(.56,.72,3.7,tm,s*1.2,.42,0,body);for(let k=0;k<6;k++){const w=CY(.27,.27,.6,M(0x3a3a30),s*1.2,.35,-1.5+k*.6,body,10);w.rotation.z=Math.PI/2}BX(.62,.08,3.6,bm,s*1.2,.82,0,body)});
    const tur=new THREE.Group();tur.position.y=1.3;body.add(tur);BX(1.5,.55,1.8,bm,0,.27,-.1,tur);const tf=BX(1.5,.5,.5,bm,0,.27,.85,tur);tf.rotation.x=.35;BX(.5,.18,.5,dk,.35,.6,-.4,tur);CY(.02,.02,1.6,dk,-.5,1.2,-.6,tur,4);
    BX(1.52,.1,1.82,M(kind==='f'?0xd8c840:0xb83a2a),0,.42,-.1,tur);
    const bar=new THREE.Group();bar.position.set(0,.3,.9);tur.add(bar);const b=CY(.08,.1,2.4,dk,0,0,1.2,bar,8);b.rotation.x=Math.PI/2;const mb=CY(.13,.13,.3,dk,0,0,2.4,bar,8);mb.rotation.x=Math.PI/2;
    const fl=glow(0xffc070,2.2,0);fl.position.set(0,0,2.8);bar.add(fl);
    return{g,body,tur,bar,fl,tm,sc}}
  /* 아군 전차 */
  const FT={m:tankMesh('f'),x:GAR.x,z:GAR.z,hd:Math.PI,hp:10,max:10,st:'home',line:-1,fireT:1,cd:0,tx:GAR.x,tz:GAR.z,trk:0};scene.add(FT.m.g);
  const ftBar=lab('','#9affa0',1.2);scene.add(ftBar);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'장교',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  {const cap=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.24,.22,.13,18),M(0x3a4a2e));cap.add(c);const br=BX(.34,.02,.14,M(0x15150f),0,-.06,.2,cap);br.rotation.x=.15;BX(.07,.07,.02,M(0xf0c040),0,.02,.23,cap);cap.position.set(0,1.62,0);meP.g.add(cap);meP.cap=cap;cap.visible=!meP.costume}
  const aide=(()=>{const p=mk({male:true,age:26,costume:'장교',noProp:true});const g=new THREE.Group();if(p)g.add(p.g);g.position.set(2.2,0,.2);g.rotation.y=-Math.PI/2;room.add(g);return{p,g}})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const carryMis=new THREE.Group();{const b=CY(.13,.13,1.4,M(0xd8d8c8),0,0,0,carryMis,10);b.rotation.z=Math.PI/2;const n=new THREE.Mesh(new THREE.ConeGeometry(.13,.36,10),M(0xc83a2a));n.rotation.z=-Math.PI/2;n.position.x=.88;carryMis.add(n)}carryMis.visible=false;scene.add(carryMis);
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#fff2c8;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const fadeE=document.createElement('div');fadeE.className='fade';wrap.appendChild(fadeE);
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const sup=document.createElement('div');sup.className='sup';wrap.appendChild(sup);
  const radar=document.createElement('canvas');radar.className='radar';radar.width=180;radar.height=180;wrap.appendChild(radar);const rg=radar.getContext('2d');
  const alertE=document.createElement('div');alertE.className='alert';wrap.appendChild(alertE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  const speak=(who,t)=>{bub.innerHTML=(who?'<small>'+who+'</small>':'')+t;bub.classList.add('on')};const hush=()=>bub.classList.remove('on');
  const gameHud=[hud,sup,radar];
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?80:w/hh<1.3?62:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const WAVES=[
    {nm:'1파 · 보병 정찰대',g:[[0,'i',6,0],[1,'i',5,7]]},
    {nm:'2파 · 첫 적 전차',g:[[2,'i',6,0],[3,'i',5,5],[0,'t',1,9]]},
    {nm:'3파 · 기갑 협공',g:[[0,'i',7,0],[1,'i',7,4],[1,'t',1,7],[2,'t',1,14]]},
    {nm:'4파 · 사방 공세',g:[[0,'i',5,0],[1,'i',5,2],[2,'i',5,4],[3,'i',5,6],[0,'t',1,9],[3,'t',1,16]]},
    {nm:'5파 · 총공세 · 중전차',g:[[0,'i',6,0],[1,'i',6,1.5],[2,'i',6,3],[3,'i',6,4.5],[1,'t',1,7],[2,'t',1,12],[3,'h',1,17]]}];
  const P={x:0,z:3.4,hd:Math.PI,vx:0,vz:0,stun:0,cn:0,carry:false};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,winT=0,okT=0,gestT=0,pcd=0,seqT=0,
    wave=-1,waveT=0,queue=[],phase='break',wt=0,reserve=14,artCd=0,arty=null,
    hqHits=0,collapses=0,ftLost=0,ffire=0,sent=0,missiles=0,kills=0,tkills=0,strikes=0;
  const sol=[],foes=[],shells=[],mis=[],tracers=[];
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
  const dist=(a,b,c,d)=>hyp(a-c,b-d);
  const lineN=i=>sol.filter(s=>s.line===i&&s.alive).length;
  const lineHold=i=>sol.filter(s=>s.line===i&&s.alive&&s.st==='hold').length;
  function addSol(i,run){const ln=lines[i];const used=sol.filter(s=>s.alive&&s.line===i).map(s=>s.slot);let slot=0;while(used.includes(slot))slot++;if(slot>=10)return false;const m=soldierMesh(false);scene.add(m.g);const [tx,tz]=ln.slots[slot];
    const s={m,line:i,slot,x:run?U[i][0]*2.4:tx,z:run?U[i][1]*2.4:tz,tx,tz,st:run?'run':'hold',alive:true,fireT:rnd(.2,1.2),hd:Math.atan2(U[i][0],U[i][1]),ph:rnd(0,9),fl:0,die:0};if(run){s.x+=rnd(-.4,.4);s.z+=rnd(-.4,.4)}sol.push(s);return true}
  function killSol(s,why){if(!s.alive)return;s.alive=false;s.die=1.2;s.m.g.rotation.x=0;puff(s.x,.6,s.z,0x6a5a4a,.7,1,.4,1,.5,false,smokeT)}
  function addFoe(d,kind){const a=Math.atan2(U[d][1],U[d][0])+rnd(-.38,.38),r=SP+rnd(0,5);const x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(kind==='i'){const m=soldierMesh(true);scene.add(m.g);foes.push({k:'i',m,x,z,d,hp:1,spd:rnd(1.9,2.5),fireT:rnd(1,2.4),hd:0,ph:rnd(0,9),alive:true,off:rnd(-4,4),die:0,fl:0})}
    else{const m=tankMesh(kind==='h'?'h':'e');scene.add(m.g);const hp=kind==='h'?20:10;const bar=lab('','#ff9a7a',1.2);scene.add(bar);foes.push({k:'t',heavy:kind==='h',m,bar,x,z,d,hp,max:hp,spd:kind==='h'?1.0:1.25,fireT:rnd(2,3.5),hd:0,ph:0,alive:true,off:rnd(-2,2),die:0,trk:0,turA:0});say((kind==='h'?'⚠ 중전차':'⚠ 적 전차')+'가 '+DN[d]+'쪽에서 접근! 대전차 미사일 준비',3);sndAlarm()}}
  const threat=i=>foes.filter(f=>f.alive&&f.d===i).reduce((a,f)=>a+(f.k==='t'?(f.heavy?6:4):1)*(dist(f.x,f.z,U[i][0]*LR,U[i][1]*LR)<30?1:.4),0);
  function boom(x,z,big,y){sndBoom(big);shake=Math.max(shake,big?.35:.15);const L=glow(0xffb050,big?7:4,1);L.position.set(x,(y||0)+1,z);scene.add(L);puffs.push({s:L,life:.35,L:.35,vy:0,gr:.6,sz:big?7:4,op:1,vx:0,vz:0});
    for(let k=0;k<(big?14:7);k++)puff(x+rnd(-.6,.6),(y||0)+.6+rnd(0,.6),z+rnd(-.6,.6),pick([0xff8a2a,0xffc040,0xff5a1a]),rnd(.8,1.6)*(big?1.3:1),rnd(.3,.6),rnd(1,3),1.2,.9,true);
    for(let k=0;k<(big?10:5);k++)puff(x+rnd(-1,1),(y||0)+.8,z+rnd(-1,1),pick([0x3a3430,0x5a504a,0x2a2420]),rnd(1.4,2.4)*(big?1.2:.9),rnd(1.6,3),rnd(.6,1.4),1.4,.6,false,smokeT);
    for(let k=0;k<(big?8:4);k++){const v=new THREE.Vector3(rnd(-1,1),rnd(.8,1.6),rnd(-1,1));const sp=rnd(4,9);fx.push({m:(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.15,.15,.15),new THREE.MeshLambertMaterial({color:0x3a3020,transparent:true}));m.position.set(x,(y||0)+.5,z);scene.add(m);return m})(),vx:v.x*sp,vy:v.y*sp,vz:v.z*sp,g:18,life:1.2})}
    if(big)crater(x,z,rnd(1,1.6))}
  function tracer(x0,y0,z0,x1,y1,z1,col){if(tracers.length>160)return;const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x0,y0,z0),new THREE.Vector3(x1,y1,z1)]);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(l);tracers.push({l,t:0})}
  function hqHit(x,z,src){mist++;hqHits++;boom(x,z,true);fadeDmg=.4;flashA=.25;shake=.5;sndAlarm();shout('사령부 피격!',1.4);say(src+' (실수 +1) — 빈 방어선을 채워요',2.6)}
  function collapse(i){mist++;collapses++;sndAlarm();fadeDmg=.25;shout(DN[i]+' 방어선 붕괴!',1.6);say(DN[i]+' 무전대에서 K로 분대를 보내요 (실수 +1)',2.6)}
  /* ---- K ---- */
  const nearSt=()=>ST.find(s=>dist(P.x,P.z,s.x,s.z)<s.r+.9);
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.25;const s=nearSt();
    if(!s){sndTick();say('기지 안의 시설(무전대·창고·발사대·격납고·포병 무전) 곁에서 K',1.8);return}
    if(s.k==='radio'){if(reserve<=0){sndTick();say('대기 병력이 없어요 — 웨이브를 막으면 보충돼요',2);return}const room=10-lineN(s.d);if(room<=0){sndTick();say(DN[s.d]+' 방어선이 가득 찼어요 (10명)',1.6);return}const n=Math.min(4,reserve,room);for(let k=0;k<n;k++)addSol(s.d,true);reserve-=n;sent+=n;sndWhistle();sndRadio();gestT=.6;okT=.25;floatT(DN[s.d]+' 방어선으로 '+n+'명!','#d8ffa8',s.x,2.6,s.z,1.6);return}
    if(s.k==='depot'){if(P.carry){sndTick();say('이미 미사일을 들고 있어요 — 발사대로!',1.6);return}if(lMis.visible){sndTick();say('발사대에 이미 장전돼 있어요',1.6);return}P.carry=true;sndPick();gestT=.4;say('미사일을 들었어요 — 발사대(북동)로 가서 K',2.2);return}
    if(s.k==='launch'){if(P.carry){P.carry=false;lMis.visible=true;sndPick();gestT=.5;say('장전 완료 — 적 전차가 사거리에 들면 K로 발사',2);}if(!lMis.visible){sndTick();say('미사일이 없어요 — 창고(남서)에서 들고 와요',1.8);return}
      const tg=foes.filter(f=>f.alive&&f.k==='t').sort((a,b)=>hyp(a.x,a.z)-hyp(b.x,b.z))[0];if(!tg){if(!P.carry)say('장전돼 있어요 — 적 전차가 나타나면 K',1.6);return}fireMissile(tg);return}
    if(s.k==='garage'){if(FT.st==='dead'||FT.cd>0){sndTick();say('아군 전차 정비 중 — '+Math.ceil(FT.cd)+'초',1.6);return}let best=0,bt=-1;for(let i=0;i<4;i++){const t=threat(i);if(t>bt){bt=t;best=i}}FT.line=best;FT.st='move';const [ux,uz]=U[best];FT.tx=ux*(LR-3.2);FT.tz=uz*(LR-3.2);sndRadio();sndHorn();gestT=.6;okT=.25;say('아군 전차 출동 → '+DN[best]+' 방어선 (가장 위험한 곳)',2.4);return}
    if(s.k==='arty'){if(artCd>0||arty){sndTick();say('포병 재장전 중 — '+Math.ceil(artCd)+'초',1.6);return}let best=null,bn=0;foes.forEach(f=>{if(!f.alive||hyp(f.x,f.z)>40)return;const n=foes.filter(o=>o.alive&&dist(o.x,o.z,f.x,f.z)<5).reduce((a,o)=>a+(o.k==='t'?3:1),0);if(n>bn){bn=n;best=f}});if(!best){sndTick();say('포격할 적 밀집 지점이 없어요',1.6);return}
      const ring=new THREE.Mesh(new THREE.RingGeometry(4.2,4.6,40),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(best.x,.08,best.z);scene.add(ring);arty={x:best.x,z:best.z,t:0,ring,n:0};artCd=20;strikes++;sndRadio();sndArty();gestT=.6;okT=.25;say('포격 요청! 붉은 원에 3초 뒤 탄착 — 아군이 안 닿게 주의',2.6);return}}
  function kup(){}
  function fireMissile(tg){lMis.visible=false;missiles++;sndMissile();const g=lMis.clone();g.visible=true;scene.add(g);const sx=LAU.x,sz=LAU.z;mis.push({g,sx,sy:1.6,sz,tg,t:0,T:Math.max(1.2,hyp(tg.x-sx,tg.z-sz)/22)});say('미사일 발사! → '+DN[tg.d]+'쪽 '+(tg.heavy?'중전차':'전차'),1.8);for(let k=0;k<10;k++)puff(sx,1.2,sz,0xd8d0c0,1.2,1.5,.6,1.5,.6,false,smokeT)}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,hqHits,collapses,ftLost,ffire,sent,missiles,kills,tkills,strikes,time:Math.round(clock)}};sndWin();
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>전선 사수 · 5파 모두 격퇴<small>사령부와 네 방어선을 지켜냈습니다</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{if(state!=='win'||cleaned)return;sl.remove();hush();overlay(`<h2>전선 사수!</h2><p>${f<=1?'단 한 번도 전선이 흔들리지 않았다. 부하들이 믿고 따르는 지휘관!':'위기 속에서도 끝까지 전선을 지켜낸 지휘관!'}</p><div class="rep"><b>작전 보고서</b><br>적 보병 ${kills}명 · 적 전차 ${tkills}대 격파<br>분대 파견 ${sent}명 · 미사일 ${missiles}발 · 포격 ${strikes}회<br>사령부 피격 ${hqHits} · 방어선 붕괴 ${collapses} · 아군 전차 손실 ${ftLost} · 오폭 ${ffire}</div><p class="keys">등급 <b style="font-size:34px;color:#ffe08a">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;pcd=0;hqHits=collapses=ftLost=ffire=sent=missiles=kills=tkills=strikes=0;reserve=14;artCd=0;wave=-1;waveT=4;queue=[];phase='break';wt=0;fires.filter(f=>f.tmp).forEach(f=>scene.remove(f.s));for(let i=fires.length-1;i>=0;i--)if(fires[i].tmp)fires.splice(i,1);
    if(arty){scene.remove(arty.ring);arty=null}sol.splice(0).forEach(s=>scene.remove(s.m.g));foes.splice(0).forEach(f=>{scene.remove(f.m.g);if(f.bar)scene.remove(f.bar)});shells.splice(0).forEach(s=>scene.remove(s.m));mis.splice(0).forEach(m=>scene.remove(m.g));tracers.splice(0).forEach(t=>scene.remove(t.l));
    fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(f=>scene.remove(f.s));
    for(let i=0;i<4;i++){for(let k=0;k<3;k++)addSol(i,false);lines[i].prev=3}
    Object.assign(FT,{x:GAR.x,z:GAR.z,hd:Math.PI,hp:10,st:'home',line:-1,fireT:1,cd:0,tx:GAR.x,tz:GAR.z});FT.m.g.visible=true;lMis.visible=false;P.carry=false;
    P.x=0;P.z=3.4;P.vx=P.vz=0;P.hd=Math.PI;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='room';seqT=0;hush()}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{engine&&engine.o.stop()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*1.6);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='room'){seqT+=dt;if(seqT>.3&&seqT<3.2)speak('부관','사령관님! 적 기갑부대가 사방에서 접근 중입니다!');else if(seqT>=3.2&&seqT<6)speak('나 (장교)','전 방어선 배치. 대전차 미사일 준비하고, 포병 대기시켜.');
      if(seqT>5.6)fadeE.style.opacity=Math.min(1,(seqT-5.6)/.8);if(seqT>6.5){hush();state='count';count=3;P.cn=0}}
    else if(state==='count'){fadeE.style.opacity=Math.max(0,+fadeE.style.opacity-dt*1.5);count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('전선 사수',1.6);say('무전대에서 K로 분대를 보내고, 레이더(왼쪽 아래)로 사방을 살펴요',4);engineOn()}}
    else if(state==='party'){seqT+=dt;if(Math.random()<.08){const a=rnd(0,TAU),r=rnd(8,20);const s=glow(pick([0x9aff7a,0xffe07a,0xff7a7a]),3,1);s.position.set(Math.cos(a)*r,rnd(8,14),Math.sin(a)*r);scene.add(s);puffs.push({s,life:1.2,L:1.2,vy:-1,gr:.5,sz:3,op:1,vx:0,vz:0})}if(seqT>3.4)fadeE.style.opacity=Math.min(1,(seqT-3.4)/.8);if(seqT>4.3){state='outro';seqT=0}}
    else if(state==='outro'){seqT+=dt;fadeE.style.opacity=Math.max(0,1-seqT*1.2);if(seqT>.6&&seqT<1)speak('부관','전 방어선 이상 무! 적이 퇴각합니다, 사령관님!');if(seqT>3.4)win()}
    if(state==='play'||state==='party'){
      if(state==='play'){clock+=dt;
        /* 웨이브 */
        if(phase==='break'){waveT-=dt;if(waveT<=0){wave++;const W=WAVES[wave];queue=[];W.g.forEach(([d,k,n,t0])=>{for(let j=0;j<n;j++)queue.push({d,k,t:t0+j*.7})});queue.sort((a,b)=>a.t-b.t);wt=0;phase='wave';shout(W.nm,2.2);sndHorn();say('레이더를 보고 '+[...new Set(W.g.map(x=>DN[x[0]]))].join('·')+'쪽 방어선을 챙겨요',3)}}
        else{wt+=dt;while(queue.length&&queue[0].t<=wt){const q=queue.shift();addFoe(q.d,q.k)}
          if(!queue.length&&!foes.some(f=>f.alive)){if(wave>=WAVES.length-1){state='party';seqT=0;shout('적 총공세 격퇴!',3);sndHorn()}else{reserve+=8;phase='break';waveT=7;shout(WAVES[wave].nm.split(' · ')[0]+' 격퇴!',1.8);say('보충 병력 +8 — 다음 공세 전에 방어선을 정비해요',3)}}}
        artCd=Math.max(0,artCd-dt);FT.cd=Math.max(0,FT.cd-dt);if(FT.st==='dead'&&FT.cd<=0){FT.st='home';FT.hp=FT.max;FT.x=GAR.x;FT.z=GAR.z;FT.m.g.visible=true;say('아군 전차 정비 완료 — 격납고에서 K',2)}}
      /* 아군 병사 */
      for(let i=sol.length-1;i>=0;i--){const s=sol[i];if(!s.alive){s.die-=dt;s.m.g.rotation.x=Math.min(Math.PI/2,s.m.g.rotation.x+dt*5);if(s.die<=0){scene.remove(s.m.g);sol.splice(i,1)}continue}
        if(s.st==='run'){const dx=s.tx-s.x,dz=s.tz-s.z,d=hyp(dx,dz);if(d<.15){s.st='hold';s.hd=Math.atan2(U[s.line][0],U[s.line][1])}else{const sp=5.5*dt;s.x+=dx/d*Math.min(d,sp);s.z+=dz/d*Math.min(d,sp);s.hd=Math.atan2(dx,dz);s.ph+=dt*12}}
        if(s.st==='hold'||s.st==='run'){s.fireT-=dt;if(s.fireT<=0){s.fireT=rnd(.8,1.25)*(s.st==='run'?2:1);let tg=null,td=17;foes.forEach(f=>{if(!f.alive)return;const d=dist(f.x,f.z,s.x,s.z)-(f.k==='t'?3:0);if(d<td){td=d;tg=f}});
          if(tg){if(s.st==='hold')s.hd=Math.atan2(tg.x-s.x,tg.z-s.z);s.fl=.08;tracer(s.x,1.2,s.z,tg.x+rnd(-.3,.3),tg.k==='t'?1.2:1,tg.z+rnd(-.3,.3),0xfff0a0);sndShot(.035);if(tg.k==='i'){if(Math.random()<.3)hitFoe(tg,1)}else hitFoe(tg,.22)}}}
        s.fl=Math.max(0,s.fl-dt)}
      /* 적 */
      foes.forEach(f=>{if(!f.alive){f.die-=dt;if(f.k==='i')f.m.g.rotation.x=Math.min(Math.PI/2,f.m.g.rotation.x+dt*5);return}
        const ln=lines[f.d],[ux,uz]=ln.u,[vx,vz]=ln.v;const lineX=ux*LR+vx*f.off,lineZ=uz*LR+vz*f.off;const manned=lineN(f.d)>0;const ftNear=FT.st!=='dead'&&FT.st!=='home'&&dist(FT.x,FT.z,f.x,f.z)<16;
        const stopD=f.k==='t'?12:7.5;let tx,tz;const dl=dist(f.x,f.z,lineX,lineZ);
        if(manned||ftNear){tx=lineX;tz=lineZ}else{tx=0;tz=0}
        const dd=dist(f.x,f.z,tx,tz),hd=hyp(f.x,f.z);let moving=false;
        if((manned||ftNear)&&dl<stopD){}else if(!(manned||ftNear)&&f.k==='t'&&hd<14){}else{const sp=f.spd*dt;f.x+=(tx-f.x)/dd*sp;f.z+=(tz-f.z)/dd*sp;f.hd=Math.atan2(tx-f.x,tz-f.z);moving=true}
        if(f.k==='i'){f.ph+=moving?dt*10:0;if(hd<CRAD+.4){f.alive=false;f.die=0;scene.remove(f.m.g);hqHit(f.x,f.z,DN[f.d]+'쪽 적 보병이 기지로 돌입했어요');return}
          f.fireT-=dt;if(f.fireT<=0){f.fireT=rnd(1.4,2.2);let tg=null,td=12;sol.forEach(s=>{if(!s.alive)return;const d=dist(s.x,s.z,f.x,f.z);if(d<td){td=d;tg=s}});if(!tg&&ftNear&&dist(FT.x,FT.z,f.x,f.z)<12)tg=FT;if(tg){f.hd=Math.atan2(tg.x-f.x,tg.z-f.z);f.fl=.08;tracer(f.x,1.2,f.z,tg.x,1,tg.z,0xff9a5a);sndShot(.025);if(tg===FT){FT.hp-=.15;if(FT.hp<=0)ftDie()}else if(Math.random()<.16)killSol(tg)}}f.fl=Math.max(0,(f.fl||0)-dt)}
        else{f.trk+=moving?dt*f.spd:0;f.fireT-=dt;let tg=null,td=24;if(FT.st!=='dead'&&FT.st!=='home'){const d=dist(FT.x,FT.z,f.x,f.z);if(d<td){td=d;tg=FT}}if(!tg){sol.forEach(s=>{if(!s.alive||s.st!=='hold')return;const d=dist(s.x,s.z,f.x,f.z);if(d<td){td=d;tg=s}})}
          let aimA=f.hd;if(tg)aimA=Math.atan2(tg.x-f.x,tg.z-f.z);else if(!manned&&hd<15)aimA=Math.atan2(-f.x,-f.z);f.turA+=clamp2(angD(aimA,f.hd+f.turA),-1.5*dt,1.5*dt);
          if(f.fireT<=0){if(tg){f.fireT=f.heavy?2.6:3.4;fireShell(f,tg.x,tg.z,tg===FT?'ft':'sol')}else if(!manned&&!ftNear&&hd<15){f.fireT=5;fireShell(f,0,0,'hq')}}
          setLab(f.bar,(f.heavy?'중전차 ':'적 전차 ')+'▮'.repeat(Math.ceil(f.hp/2)),'#ff9a7a')}});
      for(let i=foes.length-1;i>=0;i--){const f=foes[i];if(!f.alive&&((f.k==='i'&&f.die<=0)||(f.k==='t'&&f.die<=-6))){scene.remove(f.m.g);if(f.bar)scene.remove(f.bar);foes.splice(i,1)}}
      /* 포탄 */
      for(let i=shells.length-1;i>=0;i--){const s=shells[i];s.t+=dt;const u=Math.min(1,s.t/s.T);s.m.position.set(lerp(s.sx,s.tx,u),lerp(1.8,.5,u)+Math.sin(u*Math.PI)*1.2,lerp(s.sz,s.tz,u));if(Math.random()<.6)puff(s.m.position.x,s.m.position.y,s.m.position.z,0x8a8070,.4,.5,.2,1,.4,false,smokeT);
        if(u>=1){scene.remove(s.m);shells.splice(i,1);boom(s.tx,s.tz,s.kind==='hq'||s.kind==='ft');
          if(s.kind==='hq'){hqHit(s.tx,s.tz,DN[s.d]+'쪽 적 전차가 사령부를 포격했어요')}
          else if(s.kind==='ft'){if(FT.st!=='dead'&&dist(FT.x,FT.z,s.tx,s.tz)<2.5){FT.hp-=s.heavy?3.5:2.5;FT.hit=.3;if(FT.hp<=0)ftDie()}}
          else{let k=0;sol.forEach(o=>{if(o.alive&&dist(o.x,o.z,s.tx,s.tz)<1.8&&k<2&&Math.random()<.75){killSol(o);k++}})}}}
      /* 미사일 */
      for(let i=mis.length-1;i>=0;i--){const m=mis[i];m.t+=dt;const tg=m.tg;const tx=tg.x,tz=tg.z;const u=Math.min(1,m.t/m.T);const x=lerp(m.sx,tx,u),z=lerp(m.sz,tz,u),y=lerp(m.sy,1.2,u)+Math.sin(u*Math.PI)*5;const nx=lerp(m.sx,tx,Math.min(1,u+.02)),nz=lerp(m.sz,tz,Math.min(1,u+.02)),ny=lerp(m.sy,1.2,Math.min(1,u+.02))+Math.sin(Math.min(1,u+.02)*Math.PI)*5;m.g.position.set(x,y,z);m.g.lookAt(nx,ny,nz);
        puff(x,y,z,0xe8e0d8,.7,1.4,.3,1.8,.55,false,smokeT);puff(x,y,z,0xffb050,.5,.12,0,0,.9,true);
        if(u>=1){scene.remove(m.g);mis.splice(i,1);boom(tx,tz,true,.5);if(tg.alive){hitFoe(tg,6);floatT('명중! -6','#ffe08a',tx,3.2,tz,1.6)}else floatT('빗나감','#c8c8c8',tx,3,tz,1.2)}}
      /* 포격 */
      if(arty){arty.t+=dt;arty.ring.material.opacity=.5+.4*Math.sin(arty.t*12);if(arty.t>3&&arty.n<5&&arty.t>3+arty.n*.25){arty.n++;const x=arty.x+rnd(-2.6,2.6),z=arty.z+rnd(-2.6,2.6);boom(x,z,true);foes.forEach(f=>{if(!f.alive)return;const d=dist(f.x,f.z,x,z);if(f.k==='i'&&d<3)hitFoe(f,9);else if(f.k==='t'&&d<3.4)hitFoe(f,1.6)});let ff=0;sol.forEach(o=>{if(o.alive&&dist(o.x,o.z,x,z)<2.4){killSol(o);ff++}});if(ff&&!arty.ffDone){arty.ffDone=1;mist++;ffire++;say('아군이 포격에 휘말렸어요! (실수 +1) — 적이 방어선에 붙기 전에 요청해요',2.8)}}if(arty.t>4.6){scene.remove(arty.ring);arty=null}}
      /* 아군 전차 */
      if(FT.st==='move'||FT.st==='fight'){const dd=dist(FT.x,FT.z,FT.tx,FT.tz);if(dd>.3){const sp=3.2*dt;const a=Math.atan2(FT.tx-FT.x,FT.tz-FT.z);FT.hd+=clamp2(angD(a,FT.hd),-2.5*dt,2.5*dt);if(Math.abs(angD(a,FT.hd))<.5){FT.x+=Math.sin(FT.hd)*sp;FT.z+=Math.cos(FT.hd)*sp}FT.trk+=dt*3}else FT.st='fight';
        FT.fireT-=dt;let tg=null,td=22;foes.forEach(f=>{if(!f.alive)return;const d=dist(f.x,f.z,FT.x,FT.z)-(f.k==='t'?6:0);if(d<td){td=d;tg=f}});
        if(tg){const a=Math.atan2(tg.x-FT.x,tg.z-FT.z);FT.tur=(FT.tur||0)+clamp2(angD(a,FT.hd+(FT.tur||0)),-2*dt,2*dt);if(FT.fireT<=0&&Math.abs(angD(a,FT.hd+FT.tur))<.2){FT.fireT=2.2;FT.m.fl.material.opacity=1;sndCannon();punch=.2;fireShellF(tg)}}
        if(engine)engine.g.gain.value=lerp(engine.g.gain.value,.05,.05)}else if(engine)engine.g.gain.value=lerp(engine.g.gain.value,0,.05);
      FT.hit=Math.max(0,(FT.hit||0)-dt);
      /* 방어선 붕괴 */
      if(state==='play')lines.forEach(ln=>{const n=lineN(ln.i);if(ln.prev>0&&n===0&&foes.some(f=>f.alive&&dist(f.x,f.z,ln.u[0]*LR,ln.u[1]*LR)<24))collapse(ln.i);ln.prev=n});
      /* 효과 */
      for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];t.t+=dt;t.l.material.opacity=1-t.t/.1;if(t.t>.1){scene.remove(t.l);t.l.geometry.dispose();t.l.material.dispose();tracers.splice(i,1)}}}
    for(let i=puffs.length-1;i>=0;i--){const f=puffs[i];f.life-=dt;f.s.position.y+=f.vy*dt;const k=1-f.life/f.L;f.s.scale.setScalar(f.sz*(1+k*f.gr));f.s.material.opacity=f.op*Math.max(0,f.life/f.L);if(f.life<=0){scene.remove(f.s);f.s.material.dispose();puffs.splice(i,1)}}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;if(f.m.position.y<=.06){f.vx*=.8;f.vz*=.8}f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();fx.splice(i,1)}}}
  function hitFoe(f,dmg){if(!f.alive)return;f.hp-=dmg;f.hitT=.15;if(f.hp<=0){f.alive=false;if(f.k==='i'){kills++;f.die=1.4}else{tkills++;f.die=0;boom(f.x,f.z,true,1);f.m.tur.position.y+=.4;f.m.tur.rotation.z=.4;f.bar.visible=false;f.m.body.traverse(o=>{if(o.material&&o.material.color)o.material=o.material.clone(),o.material.color.multiplyScalar(.35)});floatT((f.heavy?'중전차':'적 전차')+' 격파!','#ffe08a',f.x,3.4,f.z,2);shout((f.heavy?'중전차':'적 전차')+' 격파!',1.4);const fr=glow(0xff7a2a,2.4,.9);fr.position.set(f.x,1.6,f.z);scene.add(fr);fires.push({s:fr,x:f.x,z:f.z,t:0,tmp:8})}}}
  function fireShell(f,tx,tz,kind){f.m.fl.material.opacity=1;sndCannon();const m=new THREE.Mesh(new THREE.SphereGeometry(.15,6,4),MB(0xffd080));const a=f.hd+f.turA;const sx=f.x+Math.sin(a)*2.6*(f.heavy?1.3:1),sz=f.z+Math.cos(a)*2.6*(f.heavy?1.3:1);m.position.set(sx,1.8,sz);scene.add(m);shells.push({m,sx,sz,tx:tx+rnd(-.5,.5),tz:tz+rnd(-.5,.5),t:0,T:Math.max(.4,dist(sx,sz,tx,tz)/30),kind,d:f.d,heavy:f.heavy});for(let k=0;k<5;k++)puff(sx,1.8,sz,0x8a8070,1,1,.4,1.5,.5,false,smokeT)}
  function fireShellF(tg){const a=FT.hd+FT.tur;const sx=FT.x+Math.sin(a)*2.8,sz=FT.z+Math.cos(a)*2.8;tracer(sx,1.8,sz,tg.x,1,tg.z,0xffd080);for(let k=0;k<5;k++)puff(sx,1.8,sz,0x8a8070,1,1,.4,1.5,.5,false,smokeT);setTimeout0(()=>{boom(tg.x,tg.z,false);if(tg.k==='t')hitFoe(tg,3);else{foes.forEach(o=>{if(o.alive&&o.k==='i'&&dist(o.x,o.z,tg.x,tg.z)<2)hitFoe(o,9)})}},.25)}
  const tq=[];const setTimeout0=(f,s)=>tq.push({f,s});
  function ftDie(){if(FT.st==='dead')return;FT.st='dead';FT.cd=22;mist++;ftLost++;boom(FT.x,FT.z,true,1);shout('아군 전차 격파됨!',1.6);say('아군 전차를 잃었어요 (실수 +1) — 22초 뒤 새 전차가 준비돼요. 미사일로 적 전차부터!',3.2);FT.m.g.visible=false}
  function stepMove(dt){for(let i=tq.length-1;i>=0;i--){tq[i].s-=dt;if(tq[i].s<=0){const f=tq[i].f;tq.splice(i,1);f()}}
    const [ix,iz,L2]=state==='play'||state==='party'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);const m=P.stun>0?0:(P.carry?4.6:6.2);
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&hyp(P.vx,P.vz)>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;const pr=hyp(P.x,P.z);if(pr>CRAD-.3){P.x*=(CRAD-.3)/pr;P.z*=(CRAD-.3)/pr}
    {const dx=P.x-HQ.x,dz=P.z-HQ.z;if(Math.abs(dx)<HQ.hx+PR&&Math.abs(dz)<HQ.hz+PR+.3){if(Math.abs(dx)/(HQ.hx+PR)>Math.abs(dz)/(HQ.hz+PR+.3))P.x=HQ.x+Math.sign(dx)*(HQ.hx+PR);else P.z=HQ.z+Math.sign(dz)*(HQ.hz+PR+.3)}}
    ST.forEach(s=>{const rr=s.k==='garage'?0:.75+PR;if(!rr)return;const dx=P.x-s.x,dz=P.z-s.z,d=hyp(dx,dz);if(d<rr&&d>1e-4){P.x=s.x+dx/d*rr;P.z=s.z+dz/d*rr}})}

  /* ---- 레이더 ---- */
  function drawRadar(t){const W=radar.width,c=W/2,R=c-6,sc=R/48;rg.clearRect(0,0,W,W);rg.fillStyle='#0a160a';rg.beginPath();rg.arc(c,c,R,0,7);rg.fill();
    rg.strokeStyle='rgba(120,220,120,.25)';rg.lineWidth=1;[12,24,36,48].forEach(r=>{rg.beginPath();rg.arc(c,c,r*sc,0,7);rg.stroke()});rg.beginPath();rg.moveTo(c-R,c);rg.lineTo(c+R,c);rg.moveTo(c,c-R);rg.lineTo(c,c+R);rg.stroke();
    const sw=t*1.6;const gr=rg.createConicGradient?rg.createConicGradient(sw,c,c):null;if(gr){gr.addColorStop(0,'rgba(120,255,120,.35)');gr.addColorStop(.12,'rgba(120,255,120,0)');gr.addColorStop(1,'rgba(120,255,120,0)');rg.fillStyle=gr;rg.beginPath();rg.arc(c,c,R,0,7);rg.fill()}
    lines.forEach(ln=>{const n=lineN(ln.i);const x=c+ln.u[0]*LR*sc,y=c+ln.u[1]*LR*sc;rg.strokeStyle=n?'#7aff7a':'#ff5a4a';rg.lineWidth=4;rg.beginPath();rg.moveTo(x-ln.v[0]*5*sc,y-ln.v[1]*5*sc);rg.lineTo(x+ln.v[0]*5*sc,y+ln.v[1]*5*sc);rg.stroke();rg.fillStyle=n?'#d8ffd8':'#ffb0a0';rg.font='bold 11px "Noto Sans KR",sans-serif';rg.textAlign='center';rg.fillText(DN[ln.i]+n,c+ln.u[0]*(LR-7)*sc,c+ln.u[1]*(LR-7)*sc+4)});
    foes.forEach(f=>{if(!f.alive)return;const x=c+f.x*sc,y=c+f.z*sc;if(f.k==='t'){rg.fillStyle='#ff5a3a';rg.fillRect(x-4,y-4,8,8);rg.strokeStyle='#fff';rg.lineWidth=1;rg.strokeRect(x-4,y-4,8,8)}else{rg.fillStyle='#ff8a6a';rg.beginPath();rg.arc(x,y,2.2,0,7);rg.fill()}});
    if(FT.st!=='dead'){rg.fillStyle='#7ad8ff';rg.fillRect(c+FT.x*sc-3.5,c+FT.z*sc-3.5,7,7)}
    if(arty){rg.strokeStyle='#ff3a2a';rg.lineWidth=2;rg.beginPath();rg.arc(c+arty.x*sc,c+arty.z*sc,4.4*sc,0,7);rg.stroke()}
    rg.fillStyle='#ffe08a';rg.beginPath();rg.arc(c+P.x*sc,c+P.z*sc,3,0,7);rg.fill();rg.fillStyle='#d8ffd8';rg.font='bold 10px "Noto Sans KR"';rg.fillText('북',c,12)}

  /* ---- 그리기 ---- */
  function poseSol(o,t,foe){const m=o.m;m.g.position.set(o.x,0,o.z);m.g.rotation.y=o.hd;if(!o.alive)return;const run=foe?(o.spd&&o.ph>0&&o.moving!==false):o.st==='run';const kneel=!foe&&o.st==='hold';
    const sw=run?Math.sin(o.ph)*.8:0;m.lL.rotation.x=kneel?-1.3:sw;m.lR.rotation.x=kneel?.3:-sw;m.up.position.y=kneel?.3:.52;m.lL.position.y=kneel?.32:.52;m.lR.position.y=kneel?.42:.52;m.gun.rotation.x=0;m.fl.material.opacity=o.fl>0?1:0;if(o.fl>0)m.fl.scale.setScalar(rnd(.4,.7))}
  function poseTank(T,x,z,hd,tur,trk,fl){T.g.position.set(x,0,z);T.g.rotation.y=hd;T.tur.rotation.y=tur||0;T.tm.map.offset.y=-trk*.5;T.fl.material.opacity=Math.max(0,T.fl.material.opacity-.08)}
  const camF={x:0,z:0,lt:0};
  function draw(){
    const t=performance.now()/1000;const dt0=camF.lt?Math.min(.1,t-camF.lt):.016;camF.lt=t;
    const inRoom=state==='ready'||state==='room'||state==='outro'||state==='win';
    room.visible=inRoom;fld.visible=!inRoom;drone.visible=!inRoom;FT.m.g.visible=!inRoom&&FT.st!=='dead';ftBar.visible=!inRoom&&FT.st!=='home'&&FT.st!=='dead';
    sol.forEach(s=>s.m.g.visible=!inRoom);foes.forEach(f=>{f.m.g.visible=!inRoom;if(f.bar)f.bar.visible=!inRoom&&f.alive});
    scene.fog.near=inRoom?60:40;scene.background.setHex(inRoom?0x1a140e:FOG);
    if(inRoom){meP.g.position.set(-1.2,0,RZ+.6);meP.g.rotation.y=Math.PI/2;pShadow.visible=false;carryMis.visible=false;pose(meP,state==='outro'||state==='win'?'wave':'idle',t);if(aide.p)pose(aide.p,state==='outro'||state==='win'?'cheers':'idle',state==='outro'||state==='win'?t*3:t)}
    else{meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.visible=true;pShadow.position.set(P.x,.05,P.z);const mv=hyp(P.vx,P.vz)>.5;
      if(state==='party'||okT>0)pose(meP,'cheers',t*5);else if(gestT>0)pose(meP,'aim',t*6);else pose(meP,mv?'run':'idle',t*(mv?hyp(P.vx,P.vz)*.9:1));
      carryMis.visible=P.carry;carryMis.position.set(P.x,1.9,P.z);carryMis.rotation.y=P.hd+Math.PI/2}
    /* 유닛 */
    sol.forEach(s=>poseSol(s,t,false));
    foes.forEach(f=>{if(f.k==='i'){f.m.g.position.set(f.x,0,f.z);f.m.g.rotation.y=f.hd;if(f.alive){const sw=Math.sin(f.ph)*.8;f.m.lL.rotation.x=sw;f.m.lR.rotation.x=-sw;f.m.fl.material.opacity=(f.fl||0)>0?1:0}}
      else{poseTank(f.m,f.x,f.z,f.hd,f.turA,f.trk);if(f.alive){f.bar.position.set(f.x,f.heavy?4.4:3.6,f.z);if(f.hitT>0){f.hitT-=.016}}}});
    poseTank(FT.m,FT.x,FT.z,FT.hd,FT.tur||0,FT.trk||0);ftBar.position.set(FT.x,4.6,FT.z-1.2);setLab(ftBar,'아군 전차 '+'▮'.repeat(Math.max(0,Math.ceil(FT.hp/2))),'#9ae8ff');
    /* 기지 연출 */
    HQ.dish.rotation.y=t*.8;{const pa=HQ.flag.geometry.attributes.position;for(let k=0;k<pa.count;k++){const x=pa.getX(k);pa.setZ(k,Math.sin(t*5+x*3)*.08*(x+.6))}pa.needsUpdate=true}
    beams.forEach((b,i)=>{b.hd.rotation.y=Math.sin(t*.35+b.ph)*1.4+(i?Math.PI*.75:-Math.PI*.25)});
    {const a=t*.22;const r=24;drone.position.set(Math.cos(a)*r,9+Math.sin(t*1.3)*.3,Math.sin(a)*r);drone.rotation.y=-a;droneSpot.position.set(drone.position.x,.06,drone.position.z)}
    for(let i=fires.length-1;i>=0;i--){const f=fires[i];if(f.tmp){f.tmp-=.016;if(f.tmp<=0){scene.remove(f.s);fires.splice(i,1);continue}}f.t+=.016;f.s.material.opacity=.6+.3*Math.sin(f.t*13)*Math.sin(f.t*7);f.s.scale.setScalar(2.2+Math.sin(f.t*9)*.3);if(Math.random()<.08&&!inRoom)puff(f.x+rnd(-.3,.3),1.8,f.z+rnd(-.3,.3),0x2a2420,1.4,3,1.2,1.6,.4,false,smokeT)}
    ST.forEach(s=>{const near=!inRoom&&dist(P.x,P.z,s.x,s.z)<s.r+.9;s.lb.scale.set(near?6.2:5.2,near?.88:.74,1)});
    lines.forEach(ln=>{const n=lineN(ln.i);setLab(ln.lb,DN[ln.i]+' 방어선 '+n+'명',n?n<3?'#ffd88a':'#d8ffa8':'#ff8a7a')});
    /* HUD */
    hpE.textContent=wave>=0?WAVES[Math.min(wave,WAVES.length-1)].nm.split(' · ')[0]+' / 5':'준비';rtE.textContent='실수 '+mist;
    const alive=foes.filter(f=>f.alive),tanks=alive.filter(f=>f.k==='t');
    midE.innerHTML=`<span>${wave>=0?WAVES[Math.min(wave,WAVES.length-1)].nm:'전선 사수'}</span><small>대기 병력 ${reserve}명 · 적 보병 ${alive.length-tanks.length} · 적 전차 ${tanks.length}</small>`;
    {const mi=lMis.visible?'<b class="ok">대전차 미사일 · 장전 완료 (발사대에서 K)</b>':P.carry?'<b class="go">대전차 미사일 · 들고 이동 중 → 발사대</b>':'<b class="cd">대전차 미사일 · 비어 있음 (창고에서 들기)</b>';
      const ft=FT.st==='dead'?`<b class="hot">아군 전차 · 정비 ${Math.ceil(FT.cd)}초</b>`:FT.st==='home'?'<b class="ok">아군 전차 · 출동 대기 (격납고 K)</b>':`<b class="go">아군 전차 · ${DN[FT.line]} 방어선 교전 · 체력 ${Math.ceil(FT.hp)}<s><i style="width:${FT.hp/FT.max*100}%;background:#7ad8ff"></i></s></b>`;
      const ar=arty?'<b class="go">포병 · 탄착 대기…</b>':artCd>0?`<b class="cd">포병 · 재장전 ${Math.ceil(artCd)}초<s><i style="width:${(1-artCd/20)*100}%"></i></s></b>`:'<b class="ok">포병 · 포격 가능 (포병 무전 K)</b>';
      const h=mi+ft+ar+'<b class="ok">정찰 드론 · 자동 정찰 중</b>';if(sup.innerHTML!==h)sup.innerHTML=h}
    gameHud.forEach(e=>e.style.display=inRoom?'none':'');
    if(!inRoom)drawRadar(t);
    const al=[];if(state==='play'){const tk=tanks.filter(f=>hyp(f.x,f.z)<26);if(tk.length&&!lMis.visible&&!P.carry)al.push('적 전차 접근! 창고에서 미사일을 들고 발사대로');lines.forEach(ln=>{const n=lineN(ln.i);const th=foes.filter(f=>f.alive&&f.d===ln.i&&hyp(f.x,f.z)<34).length;if(th&&n<2)al.push(DN[ln.i]+' 방어선 위험 — '+DN[ln.i]+' 무전대에서 K')});}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const s=nearSt();if(s){if(s.k==='radio')pr=reserve>0?'K : '+DN[s.d]+' 방어선으로 분대 파견 (대기 '+reserve+'명)':'대기 병력 없음';else if(s.k==='depot')pr=P.carry?'미사일을 들고 있어요 → 발사대':lMis.visible?'발사대에 장전돼 있어요':'K : 대전차 미사일 들기';else if(s.k==='launch')pr=P.carry?'K : 미사일 장전'+(tanks.length?' & 발사':''):lMis.visible?(tanks.length?'K : 적 전차에 미사일 발사!':'장전 완료 — 전차가 오면 K'):'미사일 없음 — 창고에서 들고 와요';else if(s.k==='garage')pr=FT.st==='dead'?'아군 전차 정비 중':FT.st==='home'?'K : 아군 전차 출동':'K : 아군 전차를 가장 위험한 방어선으로';else pr=artCd>0||arty?'포병 재장전 중':'K : 적 밀집 지점에 포격 요청'}else if(P.carry)pr='미사일 → 발사대(북동)로';}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(20,10,20,.45) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.5}
    if(inRoom){const k=state==='room'?Math.min(1,seqT/6):0;cam.position.set(Math.sin(t*.2)*.3,3.3-k*.4,RZ+6.8-k*2);cam.lookAt(0,1.2,RZ-1)}
    else if(state==='party'){const k=Math.min(1,seqT/3.5);cam.position.set(Math.sin(seqT*.3)*10*k,26-k*6,24-k*6);cam.lookAt(0,0,0)}
    else{const tx=clamp2(P.x*.9,-7,7),tz=clamp2(P.z*1.45,-6,10.5);camF.x+=(tx-camF.x)*Math.min(1,dt0*3);camF.z+=(tz-camF.z)*Math.min(1,dt0*3);const cx=camF.x,cz=camF.z;cam.position.set(sx+cx,28-punch+sy,cz+15.5);cam.lookAt(cx,0,cz-1)}
    if(camOv){cam.position.set(camOv[0],camOv[1],camOv[2]);cam.lookAt(camOv[3],camOv[4],camOv[5])}
    renderer.render(scene,cam)}
  let camOv=null;
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[장교 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__ofDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),ST,DEP,LAU,GAR,ART,FT,lines,sol,foes,lineN,threat,
    get state(){return state},set state(v){state=v},get mist(){return mist},get wave(){return wave},get phase(){return phase},get reserve(){return reserve},get artCd(){return artCd},get arty(){return arty},get lMis(){return lMis.visible},set camOv(v){camOv=v},get clock(){return clock},
    get stats(){return{hqHits,collapses,ftLost,ffire,sent,missiles,kills,tkills,strikes}}};
  rdFont();
  overlay(`<h2 class="howh">🎖️ 사령부 사수</h2><p>사방에서 적이 몰려온다.<br>다섯 번의 공격에서 사령부를 지켜라!</p><p>W A S D 이동 · K 분대 보내기 / 미사일 쏘기 / 지원 부르기<br>적 전차는 총이 안 통한다. 아군 오폭 조심!</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_officer={title:'장교 게임',run};
})();
