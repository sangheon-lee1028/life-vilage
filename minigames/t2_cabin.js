/* ===== ✈️ 승무원 게임 — 기내 미스터리 돌발 상황 수습: 기압 저하·진상 승객·보안 방어 (직업별 미니게임 · 승무원 3→4단계) =====
 * 푸른 무드등이 켜진 야간 객실. 주인공은 인생 마을 캐릭터(생김새 그대로)가 객실 승무원 제복을 입는다.
 * W A S D : 통로 순찰. 계속 움직일수록 빨라지고 발소리 링이 커진다 — 예민하게 자는 승객(붉은 링) 곁에서는 살금살금(짧게 끊어 걷기).
 * K       : ① 열린 짐칸 앞 = 밀어 넣고 철컥  ② 소란 승객 = 타이밍 링이 겹칠 때 정중한 진정 제스처  ③ 비상구로 향하는 승객 = 제지
 *           ④ 산소마스크 낙하 열 = 마스크 정리·안내  ⑤ 환자 = K 꾹 누르기(응급 키트 처치)
 * 기내 평온 게이지가 0이 되면 기내 대혼란. 4개 비행 단계의 돌발 상황을 모두 수습하고 승무원석에서 착륙 사인에 맞춰 K = 착륙 성공.
 * 시간 제한 없음, 점프 키 없음. 실수 = 승객 깨움 · 짐 낙하 · 비상구 개방 · 환자/마스크 방치 · 분노 폭발.
 * 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const ROWS=12,RZ=i=>4+i*3,SX=[-2.25,-1.5,-.75,.75,1.5,2.25],EXZ=19.5,ZMIN=-.2,ZMAX=41,TR=.3;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgCb{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgCb canvas.main{display:block;width:100%;height:100%}
#mgCb .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgCb .hud b{font-size:20px;white-space:nowrap}
#mgCb .hud .mid{text-align:center;font-size:17px}
#mgCb .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgCb .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgCb .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgCb .bar.f i{background:#7ed957}


#mgCb .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgCb .msg.on{opacity:1}
#mgCb .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgCb .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgCb .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgCb .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgCb .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgCb .ov b{font-weight:800;color:#fff3b0}
#mgCb .ov .keys{font-size:15px;color:#ffe9a8}
#mgCb .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgCb .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgCb .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgCb .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgCb .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgCb .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgCb .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgCb .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgCb .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgCb .ic ul.rl li.w{border-left-color:#ff5a48}
#mgCb .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgCb .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgCb .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgCb .ov{padding:20px 16px 44px}#mgCb .ic{gap:10px;padding:26px 22px 22px}#mgCb .ic h2{font-size:34px}#mgCb .ic p.lead{font-size:18px;line-height:1.4}#mgCb .ic ul.rl{gap:6px}#mgCb .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgCb .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgCb .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgCb .ic h2{font-size:36px}#mgCb .ic ul.rl li{font-size:16px}}
#mgCb .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgCb .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgCb .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgCb .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgCb .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgCb .bar{height:5px;margin-top:2px}#mgCb .hud b{font-size:16px}}
@media (pointer:coarse){#mgCb .stick{display:block}#mgCb .btn{display:flex}}







#mgCb canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgCb .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgCb .radio.on{opacity:1}
#mgCb .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgCb .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgCb .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgCb .radio{top:36px;font-size:11.5px}#mgCb canvas.map{top:34px;width:90px;height:58px}#mgCb .hud b{font-size:16px}}

#mgCb .ov{background:rgba(6,10,6,.94)}
#mgCb .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgCb .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgCb .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgCb .ic ul.rl li b{color:#ffe27a}
#mgCb .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgCb .ic p.lead{font-size:20px}#mgCb .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgCb .ic ul.rl li{font-size:16px}}
#mgCb canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgCb .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgCb .fade.on{opacity:.85}
#mgCb .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgCb .bigmsg.on{opacity:1;transform:scale(1)}
#mgCb .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgCb .gauge.on{display:block}
#mgCb .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgCb .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgCb .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgCb .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgCb .msg{font-size:28px;color:#fff}
#mgCb .hud b{font-size:22px}
@media (max-width:600px){#mgCb .bigmsg{font-size:44px}}
`;
const CSS2=`#mgCb .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgCb .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #9ac8ff;overflow:hidden;position:relative}#mgCb .scoop .gb2 u{display:block;height:100%;width:100%;background:linear-gradient(90deg,#3a7aff,#9ae0ff);text-decoration:none}
#mgCb .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#e6f2ff}
#mgCb .flashw{position:absolute;inset:0;background:#cfe4ff;opacity:0;pointer-events:none}
#mgCb .chip{position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:78vw}
#mgCb .chip span{padding:4px 12px;border-radius:14px;background:#0a1a33dd;color:#e6f2ff;border:2px solid #7ab0ff66}#mgCb .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgCb .chip span.ok{border-color:#6affb0;color:#9affcc}
#mgCb .mm{position:absolute;left:12px;top:100px;width:16px;height:min(44vh,330px);border-radius:8px;background:rgba(6,16,36,.7);border:2px solid #7ab0ff88;pointer-events:none}#mgCb .mm i{position:absolute;left:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%}
#mgCb .mm b{position:absolute;left:-2px;right:-2px;height:3px;background:#9ae0ff;box-shadow:0 0 6px #9ae0ff}
#mgCb .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#e6f2ff;background:#0a1a33;border:2px solid #7ab0ff;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgCb .rep b{color:#9ae0ff}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const STG=[
 {n:'이륙 후 안정 비행',max:1,sl:3,q:['bin','bin','unruly','bin'],gap:[3,5]},
 {n:'야간 순항',max:2,sl:5,q:['bin','unruly','sick','bin','unruly'],gap:[2.6,4.4]},
 {n:'난기류 구간',max:2,sl:7,q:['exit','mask','unruly','sick','bin','exit'],gap:[2.2,3.8]},
 {n:'착륙 준비',max:2,sl:9,q:['mask','exit','unruly','sick','bin','unruly','exit'],gap:[2.2,3.6]}
];
const DRAIN={bin:0,unruly:1.0,mask:1.2,sick:.4,exit:.3};
const NAME={bin:'짐칸 열림',unruly:'소란 승객',exit:'비상구 접근',mask:'산소마스크 낙하',sick:'환자 발생'};
const COL={bin:0xffb020,unruly:0xff4a4a,exit:0xff2aa0,mask:0x4acfff,sick:0x6aff9a};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCbCss')){const s=document.createElement('style');s.id='mgCbCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgCb';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x060b1c);scene.fog=new THREE.Fog(0x060b1c,20,52);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0x9ab8ff,0x3a4470,.9);scene.add(hemi);const dl=new THREE.DirectionalLight(0xb8ccff,.38);dl.position.set(-4,12,6);scene.add(dl);
  const pl=new THREE.PointLight(0xdfeaff,.9,11);scene.add(pl);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,12,9);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndChime=()=>{tone(1318,1318,.5,'sine',.1);tone(1046,1046,.7,'sine',.1,.28)};
  const sndAlarm=()=>{tone(880,880,.1,'square',.045);tone(880,880,.1,'square',.045,.16)};
  const sndClick=()=>{noise(.04,2400,3,'highpass',.3);tone(180,120,.1,'square',.12);tone(520,380,.08,'triangle',.1,.09)};
  const sndOk=()=>{[784,988,1318].forEach((f,i)=>tone(f,f,.4,'sine',.1,i*.08))};
  const sndWake=()=>{noise(.5,300,1,'lowpass',.25,120);tone(180,130,.4,'sawtooth',.08)};
  const sndBad=()=>{tone(220,80,.45,'sawtooth',.2);noise(.3,700,1,'lowpass',.25)};
  const sndHiss=()=>{noise(.9,3500,1.2,'bandpass',.08,1500)};
  const sndStep=v=>{noise(.05,160,1,'lowpass',.012+.028*v)};
  const sndThud=()=>{tone(90,40,.4,'sine',.4);noise(.3,200,1,'lowpass',.35)};
  const sndClap=()=>{for(let i=0;i<26;i++)setTimeout(()=>noise(.06,rnd(1200,3200),1,'bandpass',.1),i*90)};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*140))};
  let humT=0;function hum(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=.7;noise(.9,140,.7,'lowpass',.05);if(Math.random()<.18)tone(1000,1000,.4,'sine',.02)}}

  /* ---- 객실 ---- */
  const carpetT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#22336a';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#2c4284':'#233570';g.fillRect(x*32,y*32,32,32);g.fillStyle='rgba(120,160,255,.12)';g.fillRect(x*32+14,y*32+14,4,4)}});carpetT.wrapS=carpetT.wrapT=THREE.RepeatWrapping;carpetT.repeat.set(3,16);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(6,48),M(0xffffff,{map:carpetT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,20);scene.add(floor);
  const wallM=M(0x2a3558),trimM=M(0x9aaad0);
  [-1,1].forEach(sd=>{BX(.2,3.2,48,wallM,sd*3.05,1.6,20);BX(.1,.1,48,trimM,sd*2.94,1.0,20);BX(.1,.1,48,trimM,sd*2.94,2.2,20);
    for(let i=0;i<ROWS;i++){BX(.06,.62,.9,M(0x0c1230),sd*2.93,1.55,RZ(i)-.05);const w=BX(.04,.5,.74,MB(0x3d63a8),sd*2.9,1.55,RZ(i)-.05);w.userData.win=1}
    BX(.06,.06,48,MB(0x4aa0ff),sd*.62,.04,20);BX(.06,.06,48,MB(0x4aa0ff),sd*-.62,.04,20)});
  BX(6.2,3.2,.2,wallM,0,1.6,-2.2);BX(6.2,3.2,.2,wallM,0,1.6,44.4);
  BX(1.4,2.2,.1,M(0x3a4468),0,1.1,-2.08);BX(.12,.5,.04,MB(0x9ae0ff),.45,1.1,-2.0);
  [-1.2,1.2].forEach(x=>BX(1.0,2.0,.1,M(0x3a4468),x,1.0,44.28));
  /* 갤리·승무원석 */
  BX(1.4,1.0,.8,M(0x9aa6c4),2.2,.5,.2);BX(1.4,.06,.84,M(0xdfe6f4),2.2,1.03,.2);BX(.9,.7,.6,M(0x7a86a4),1.4,.35,1.8);BX(1.6,1.0,.6,M(0x9aa6c4),-2.2,.5,40.8);
  const JS={x:-1.9,z:.2};BX(.6,.1,.5,M(0xc02a3a),JS.x,.55,JS.z);BX(.6,.7,.1,M(0xc02a3a),JS.x,.95,JS.z-.3);
  /* 비상구 */
  [-1,1].forEach(sd=>{BX(.12,2.0,1.0,M(0x5a1a22),sd*2.93,1.0,EXZ);const sg=BX(.06,.3,.7,MB(0xff3a3a),sd*2.88,2.5,EXZ);sg.userData.exitSign=1;BX(.1,.12,.22,MB(0xffe05a),sd*2.84,1.05,EXZ+.45)});
  /* 좌석 */
  const seatM=M(0x3c64b8),headM=M(0xe8f0ff),SK=[M(0xf2c9a8),M(0xe6b48c),M(0xc99a72),M(0x9a6a48)],HR=[M(0x1a1410),M(0x3a2414),M(0x7a5a2a),M(0x8a8a90)],CL=[M(0x4a6a9a),M(0x7a4a5a),M(0x3a7a6a),M(0x8a7a4a),M(0x5a4a8a)],BL=[M(0xc04a5a),M(0x4a8ac8),M(0x9a9aa8),M(0x5a9a6a),M(0xd8a84a)];
  const SEATS=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<6;c++){const x=SX[c],z=RZ(r),g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    BX(.68,.14,.64,seatM,0,.45,0,g);BX(.68,.98,.14,seatM,0,.98,.38,g);BX(.42,.22,.1,headM,0,1.52,.38,g);BX(.06,.4,.5,M(0x1a2444),-.38,.55,0,g);BX(.06,.4,.5,M(0x1a2444),.38,.55,0,g);BX(.5,.4,.5,M(0x121a38),0,.2,.05,g);
    const pg=new THREE.Group();g.add(pg);const id=SEATS.length;
    const torso=BX(.46,.52,.28,CL[(id*3)%5],0,.86,.12,pg);torso.rotation.x=-.12;
    const hd=new THREE.Group();hd.position.set(0,1.3,.06);pg.add(hd);SPH(.17,SK[id%4],0,0,0,hd);const hair=SPH(.18,HR[(id*7)%4],0,.04,.035,hd);hair.scale.set(.18,.15,.18);
    const mask=BX(.3,.07,.06,M(0x15151c),0,0,-.16,hd);mask.visible=false;
    const bl=BX(.62,.12,.5,BL[(id*5)%5],0,.98,-.14,pg);
    const sleepRing=new THREE.Mesh(new THREE.RingGeometry(.9,1,44),new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));sleepRing.rotation.x=-Math.PI/2;sleepRing.position.set(x,.07,z);sleepRing.visible=false;scene.add(sleepRing);
    const sObj={id,r,c,x,z,g,pg,torso,hd,mask,bl,ring:sleepRing,light:false,aw:0,awake:0,sick:false,busy:false,ph:rnd(0,6),side:c<3?-1:1,Rs:0};SEATS.push(sObj);hd.rotation.z=rnd(-.2,.2);hd.position.y=1.26}
  /* 짐칸 */
  const binM=new THREE.MeshLambertMaterial({color:0x5a6c9c,transparent:true,opacity:.34}),flapM=M(0x8a9cc8),lugC=[0x8a3a2a,0x2a6a8a,0x6a5a2a,0x3a3a44];
  const BINS=[];for(let r=0;r<ROWS;r++)[-1,1].forEach(sd=>{const g=new THREE.Group();g.position.set(sd*2.25,0,RZ(r));scene.add(g);BX(1.4,.62,2.7,binM,0,2.55,0,g);const hinge=new THREE.Group();hinge.position.set(-sd*.7,2.24,0);g.add(hinge);const fl=BX(.06,.58,2.6,flapM,0,.29,0,hinge);const lug=new THREE.Group();lug.position.set(-sd*.2,2.45,0);lug.visible=false;g.add(lug);BX(.8,.5,.6,M(lugC[(r+(sd>0?1:0))%4]),0,0,0,lug);BX(.2,.08,.3,M(0xd8d8d8),0,.28,0,lug);
    BINS.push({r,sd,g,hinge,lug,open:0,x:sd*2.25,z:RZ(r)})});
  /* 행 번호 */
  for(let r=0;r<ROWS;r++){const t=canvasTex(64,48,(g,w,h)=>{g.fillStyle='rgba(120,170,255,.55)';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(String(r+1),32,36)});[-1,1].forEach(sd=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.38),MB(0xffffff,{map:t,transparent:true}));m.rotation.x=-Math.PI/2;m.position.set(sd*.46,.06,RZ(r)+.8);scene.add(m)})}
  /* 천장 무드등(바 형태, 시야 아래 쪽) */
  const moods=[];for(let r=0;r<ROWS*2;r++){const m=BX(.12,.05,.9,MB(0x6aa0ff),0,3.15,2+r*1.5);moods.push(m)}
  /* 스프라이트·그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=(r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m};

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const unif={top:0xffffff,jacket:0x1f3a6a,bottom:0x1f3a6a,shoe:0x1a1a22,tie:0xd84a4a};
  let meP=person({male,age:Math.max(24,Math.min(44,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'승무원',noProp:true,outfit:Object.assign({},SS.outfit||{},unif)});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x1f3a6a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.78);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const tShadow=mkShadow(.6);
  const POOL=[];for(let i=0;i<5;i++){const p=person({male:i%2===0,age:30+i*7,skin:[0xf2c9a8,0xe6b48c,0xc99a72][i%3],hair:[0x1a1410,0x3a2414,0x8a8a90][i%3],outfit:{top:[0xd84a4a,0x4a8ad8,0xe0c040,0x6ab07a,0xb06ad8][i],jacket:null,bottom:0x3a3a4a,shoe:0x222222,skirt:i%2===1}});if(p){fitPer(p,1.75);p.g.visible=false;scene.add(p.g);POOL.push({p,busy:false})}}
  const getPer=()=>{const e=POOL.find(x=>!x.busy);if(e){e.busy=true;e.p.g.visible=true;return e}return null};
  const freePer=e=>{if(e){e.busy=false;e.p.g.visible=false}};

  /* ---- 효과·HUD ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(.09);m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,4),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.2),g:g==null?9:g})}};
  const footRing=new THREE.Mesh(new THREE.RingGeometry(.94,1,44),new THREE.MeshBasicMaterial({color:0x8ad0ff,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));footRing.rotation.x=-Math.PI/2;footRing.position.y=.08;scene.add(footRing);
  const jsRing=new THREE.Mesh(new THREE.RingGeometry(.7,.85,40),MA(0x6affb0,.0));jsRing.rotation.x=-Math.PI/2;jsRing.position.set(JS.x+.7,.08,JS.z);scene.add(jsRing);
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const chip=document.createElement('div');chip.className='chip';wrap.appendChild(chip);
  const mm=document.createElement('div');mm.className='mm';wrap.appendChild(mm);const mmDots=[];for(let i=0;i<6;i++){const d=document.createElement('i');d.style.display='none';mm.appendChild(d);mmDots.push(d)}const mmP=document.createElement('b');mm.appendChild(mmP);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?74:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:1.6,vx:0,vz:0,hd:Math.PI*0,kick:0,stun:0,stp:0,ramp:0};
  const keys={w:0,a:0,s:0,d:0,k:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,stage=0,calm=100,qi=0,queue=[],spawnT=3,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,seqT=0,resolved=0,wakes=0,drops=0,exits=0,ignored=0,blowups=0,kHeld=false,sbT=0,camZ=1.6,landSucc=false;
  const INC=[];
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();kHeld=true;if(!e.repeat)kdownAll()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK')kHeld=false};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🛎️<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#0a1a3acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1a3acc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1a3acc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kHeld=true;kdownAll()});kb.addEventListener('pointerup',()=>{kHeld=false});kb.addEventListener('pointercancel',()=>{kHeld=false});kb.addEventListener('pointerleave',()=>{kHeld=false});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const spd=()=>hyp(P.vx,P.vz);
  const clampP=o=>{const aisle=o.z>2.4&&o.z<38.8;const lim=aisle?.5:2.4;o.x=clamp(o.x,-lim,lim);o.z=clamp(o.z,ZMIN,ZMAX)};

  /* ---- 돌발 상황 ---- */
  const active=()=>INC.filter(i=>!i.res);
  const seatAt=(r,c)=>SEATS[r*6+c];
  const mkBeacon=(x,z,col)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.05,36),MA(col,.6));ring.rotation.x=-Math.PI/2;ring.position.y=.09;g.add(ring);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.1,.5,3,12,1,true),MA(col,.18));beam.position.y=1.5;g.add(beam);const lamp=SPH(.16,MB(col),0,3.05,0,g);return {g,ring,beam,lamp}};
  function pickRow(){const used=INC.filter(i=>!i.res).map(i=>i.r);let best=[];for(let r=0;r<ROWS;r++){if(used.some(u=>Math.abs(u-r)<2))continue;if(Math.abs(RZ(r)-P.z)<5.5)continue;best.push(r)}if(!best.length)for(let r=0;r<ROWS;r++)if(!used.includes(r))best.push(r);return best[Math.floor(Math.random()*best.length)]}
  function spawnInc(type,row){const r=row==null?pickRow():row;if(r==null)return null;const sd=Math.random()<.5?-1:1;const inc={type,r,sd,res:false,t:0,x:0,z:RZ(r),beacon:null,prog:0,done:0,retT:0,life:20};
    if(type==='bin'){const b=BINS.find(b=>b.r===r&&b.sd===sd);inc.bin=b;inc.x=b.x;inc.life=Math.max(10,17-stage*1.8);b.lug.visible=true;b.lug.position.set(-sd*.2,2.45,0)}
    else if(type==='unruly'||type==='exit'){const pe=getPer();if(!pe)return spawnInc('bin',r);const seat=seatAt(r,sd>0?3:2);inc.seat=seat;inc.pe=pe;seat.pg.visible=false;seat.busy=true;inc.x=sd*.75;inc.px=inc.x;inc.pz=RZ(r);pe.p.g.position.set(inc.px,0,inc.pz);inc.ag=0;inc.ring=0;inc.need=type==='unruly'&&stage>=2?2:1;inc.ok=0;inc.st=type==='exit'?'aisle':'stand';inc.life=999;inc.wv=0;inc.sh=mkShadow(.5);if(type==='unruly'){inc.px=sd*.32;inc.pz=RZ(r)-.5;inc.x=inc.px}}
    else if(type==='mask'){inc.x=0;inc.life=22-stage*1.5;inc.masks=[];for(let c=0;c<6;c++){const g=new THREE.Group();g.position.set(SX[c]*.9,2.2,RZ(r)-.1);scene.add(g);CY(.015,.015,.9,MB(0xffffff),0,-.35,0,g,4);const cup=CY(.1,.07,.1,MB(0xffd22a),0,-.8,0,g,10);g.userData.cup=cup;inc.masks.push(g)}sndHiss()}
    else if(type==='sick'){const c=[0,1,2,3,4,5][Math.floor(Math.random()*6)],seat=seatAt(r,c);inc.seat=seat;seat.sick=true;inc.x=seat.x;inc.life=Math.max(16,28-stage*2.5);const cr=new THREE.Group();BX(.1,.36,.04,MB(0xff2a3a),0,0,0,cr);BX(.36,.1,.04,MB(0xff2a3a),0,0,0,cr);cr.position.set(seat.x,2.1,seat.z);scene.add(cr);inc.cross=cr;const pb=BX(1,.08,.04,MB(0x6aff9a),seat.x,1.85,seat.z);pb.scale.x=.001;inc.pbar=pb}
    inc.beacon=mkBeacon(inc.x||0,inc.z,COL[type]);INC.push(inc);sndChime();say((r+1)+'열 '+NAME[type]+' — 경고등 점등!',2.2);return inc}
  function resolveInc(inc,msgT_){inc.res=true;resolved++;calm=Math.min(100,calm+6);sndOk();shake=.05;if(inc.beacon){scene.remove(inc.beacon.g);inc.beacon=null}say(msgT_||'수습 완료!',1.6);spk(inc.x||0,1.4,inc.z,10,[0x9ae0ff,0xffffff,0x6affb0],3);
    if(inc.type==='unruly'||inc.type==='exit'){inc.retT=0;inc.st='back'}
    if(inc.type==='bin'){inc.bin.lug.visible=false;sndClick()}
    if(inc.type==='mask'){inc.mt=0}
    if(inc.type==='sick'){inc.seat.sick=false;if(inc.cross)scene.remove(inc.cross);if(inc.pbar)scene.remove(inc.pbar)}}
  function penalty(why,cl){mist++;calm=Math.max(0,calm-cl);fadeDmg=.5;shake=.25;sndBad();say(why+' (실수 +1)',2.2)}
  function wake(s){s.awake=7;s.aw=0;wakes++;sndWake();penalty('승객이 깼어요!',10)}
  function ringWin(inc){const f=(inc.ring%1.15)/1.15,sc=2.2-1.65*f;return{sc,ok:Math.abs(sc-1)<.24}}
  function kdown(){if(state!=='play')return;let best=null,bd=1e9;const ps=P;
    INC.forEach(inc=>{if(inc.res)return;let d,reach;if(inc.type==='unruly'){d=hyp(ps.x-inc.px,ps.z-inc.pz);reach=2.5}else if(inc.type==='exit'){d=hyp(ps.x-inc.px,ps.z-inc.pz);reach=2.1}else if(inc.type==='bin'){d=hyp(ps.x-inc.x,ps.z-inc.z);reach=3.0}else if(inc.type==='mask'){d=hyp(ps.x,ps.z-inc.z);reach=2.8}else return;if(d<reach&&d<bd){bd=d;best=inc}});
    if(!best){const sk=INC.find(i=>!i.res&&i.type==='sick'&&hyp(ps.x-i.seat.x,ps.z-i.seat.z)<2.9);if(sk){say('K를 꾹 눌러 응급 키트 처치!',1.4);return}say('수습할 상황이 가까이에 없어요 — 경고등 쪽으로!',1.3);return}
    P.hd=Math.atan2(best.type==='unruly'||best.type==='exit'?best.px-P.x:best.x-P.x,(best.type==='unruly'||best.type==='exit'?best.pz:best.z)-P.z);P.kick=.35;gestT=.6;
    if(best.type==='unruly'){const w=ringWin(best);if(w.ok){best.ok++;sndOk();spk(best.px,1.6,best.pz,8,[0x9ae0ff,0xffffff],2);best.ag=Math.max(0,best.ag-.35);if(best.ok>=best.need)resolveInc(best,'정중하고 단호한 진정 완료 — 승객이 자리로 돌아갔어요');else say('좋아요! 한 번 더 — 링이 겹칠 때 (1/'+best.need+')',1.6)}else{best.ag=Math.min(1.1,best.ag+.28);calm=Math.max(0,calm-3);sndBad();say('타이밍이 어긋났어요 — 승객이 더 흥분했어요',1.5)}}
    else if(best.type==='exit'){best.res2=true;resolveInc(best,'정중하게 제지! 승객을 자리로 안내했어요')}
    else if(best.type==='bin'){resolveInc(best,'짐을 밀어 넣고 철컥 — 잠금!')}
    else if(best.type==='mask'){resolveInc(best,'마스크를 정리하고 승객을 안심시켰어요')}}
  function addQueue(){const s=STG[Math.min(3,stage)];queue=shuf(s.q.slice());qi=0}
  function setupStage(){const s=STG[Math.min(3,stage)];SEATS.forEach(x=>{x.light=false;x.aw=0;x.awake=0;x.mask.visible=false;x.ring.visible=false});
    const cand=SEATS.filter(x=>x.c>=1&&x.c<=4&&!x.busy);const w=cand.map(x=>x.c===2||x.c===3?3:1);const picked=[];for(let k=0;k<s.sl&&cand.length>picked.length;k++){let tot=0;cand.forEach((x,i)=>{if(!picked.includes(x))tot+=w[i]});let r=Math.random()*tot,pk=null;for(let i=0;i<cand.length;i++){if(picked.includes(cand[i]))continue;r-=w[i];if(r<=0){pk=cand[i];break}}if(!pk)pk=cand.find(x=>!picked.includes(x));if(pk)picked.push(pk)}
    picked.forEach(x=>{x.light=true;x.mask.visible=true;x.Rs=(x.c===2||x.c===3)?1.85:2.3;x.ring.visible=true;x.ring.scale.setScalar(x.Rs)});addQueue();spawnT=2.5;shout('✈️ '+s.n,2);say('단계 '+(stage+1)+' / 4 · 붉은 링의 예민한 승객 곁에서는 살금살금!',3.4)}
  function startGame(){mist=0;stage=0;calm=100;clock=0;end=null;resolved=0;wakes=0;drops=0;exits=0;ignored=0;blowups=0;P.x=0;P.z=1.8;P.vx=P.vz=0;P.hd=0;P.stun=0;P.ramp=0;kHeld=false;landSucc=false;camZ=1.8;
    INC.splice(0).forEach(i=>{if(i.beacon)scene.remove(i.beacon.g);if(i.cross)scene.remove(i.cross);if(i.pbar)scene.remove(i.pbar);if(i.masks)i.masks.forEach(m=>scene.remove(m));if(i.sh)scene.remove(i.sh);if(i.pe)freePer(i.pe)});
    SEATS.forEach(s=>{s.pg.visible=true;s.busy=false;s.sick=false;s.torso.rotation.x=-.12});BINS.forEach(b=>{b.open=0;b.hinge.rotation.z=0;b.lug.visible=false});
    fx.splice(0).forEach(f=>scene.remove(f.m));setupStage();state='count';count=3}
  function fail(){if(state!=='play')return;state='fail';sndBad();setTimeout(()=>{overlay(`<h2>🚨 기내 대혼란!</h2><p>평온 게이지가 바닥나 승객들이 모두 깼다… 기장이 호출했다.</p><p class="keys">비행 단계 ${stage+1}/4 · 실수 ${mist}번<br>소리 없이, 빠르게 — 다시 도전해 보세요!</p>`,'↻ 다시 도전',()=>startGame())},1100)}
  function win(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,resolved,wakes,drops,exits,time:Math.round(clock)}};sndThud();setTimeout(sndClap,500);setTimeout(sndWin,1500);flashA=.9;shake=.5;shout('🛬 안전하게 착륙했습니다!',3.6);
    setTimeout(()=>{overlay(`<h2>🛬 안전 착륙!</h2><p>잠든 승객들은 아무것도 모른 채 목적지에 도착했다. 승객들이 박수를 보낸다.</p><div class="rep"><b>비행 보고서</b><br>수습한 돌발 상황 ${resolved}건 · 승객 깨움 ${wakes} · 짐 낙하 ${drops} · 비상구 개방 ${exits}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#9ae0ff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},4000)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    hum(dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('🛫 순찰 시작!',1)}}
    if(state==='play'||state==='clear'||state==='land'){if(state!=='clear')clock+=dt;stepPlayer(dt);stepSeats(dt);stepInc(dt)}
    if(state==='play'){stepSpawn(dt);if(calm<=0)fail();else if(qi>=queue.length&&active().length===0&&!INC.some(i=>i.st==='back')){state='clear';seqT=0;calm=Math.min(100,calm+20);sndOk();shout(stage>=3?'🛬 착륙 사인이 켜졌어요!':'단계 클리어! 평온 유지',2.2)}}
    else if(state==='clear'){seqT+=dt;if(seqT>2.4){if(stage>=3){state='land';sbT=0;say('승무원석(앞쪽 갤리)으로 가서 착륙 사인이 초록으로 켜질 때 K!',4)}else{stage++;setupStage();state='play'}}}
    else if(state==='land'){sbT+=dt;const f=(sbT%1.6)/1.6;if(kHeld===false){}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  function stepSpawn(dt){const s=STG[Math.min(3,stage)];spawnT-=dt;if(spawnT<=0&&qi<queue.length&&active().length<s.max){spawnInc(queue[qi]);qi++;spawnT=rnd(s.gap[0],s.gap[1])}}
  function stepPlayer(dt){const [ix,iz,L]=state==='clear'?[0,0,0]:inDir();const live=state==='play'||state==='land';
    if(L>.12&&live&&P.stun<=0){P.ramp=Math.min(1,P.ramp+dt/1.6)}else P.ramp=Math.max(0,P.ramp-dt*1.2);
    const mx=P.stun>0?0:(1.7+3.3*P.ramp)*(L>.12?Math.min(1,L*1.2):0);const lim=live?mx:0;
    P.vx+=(ix*lim-P.vx)*Math.min(1,dt*10);P.vz+=(iz*lim-P.vz)*Math.min(1,dt*10);
    P.x+=P.vx*dt;P.z+=P.vz*dt;clampP(P);P.stun=Math.max(0,P.stun-dt);
    const sp=spd();if(sp>.5){P.stp+=sp*dt;if(P.stp>1.3){P.stp=0;sndStep(sp/5)}const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    if(state==='land'){const near=hyp(P.x-(JS.x+.7),P.z-JS.z)<1.6;jsRing.material.opacity=.4+.3*Math.sin(sbT*6)}else jsRing.material.opacity=0}
  function stepSeats(dt){const sp=spd(),live=state==='play';
    SEATS.forEach(s=>{if(s.awake>0){s.awake-=dt;if(s.awake<=0)s.aw=0}
      if(s.light&&live&&s.awake<=0){const d=hyp(P.x-s.x,P.z-s.z);const rate=Math.max(0,sp-2.5)*.9;let add=0;if(d<s.Rs&&rate>0)add+=rate;INC.forEach(i=>{if(!i.res&&i.type==='unruly'&&hyp(i.px-s.x,i.pz-s.z)<2.4)add+=.28});if(add>0)s.aw+=add*dt;else s.aw=Math.max(0,s.aw-.35*dt);if(s.aw>=1)wake(s)}})}
  function stepInc(dt){const live=state==='play';let drain=0;
    INC.forEach(inc=>{inc.t+=dt;
      if(!inc.res&&live){drain+=DRAIN[inc.type];
        if(inc.type==='bin'){inc.bin.open=Math.min(1,inc.bin.open+dt*2.4);if(inc.t>inc.life){inc.res=true;drops++;ignored++;penalty('짐이 떨어졌어요!',15);sndThud();spk(inc.bin.x-inc.sd*1.2,.6,inc.z,12,[0xaaaaaa,0xffffff],3);inc.bin.lug.visible=false;if(inc.beacon){scene.remove(inc.beacon.g);inc.beacon=null}inc.drop=true;nearWake(inc.bin.x,inc.z,2.4)}}
        else if(inc.type==='unruly'){inc.ring+=dt;inc.ag=Math.min(1.1,inc.ag+dt*.035);if(inc.ag>=1){inc.ag=.35;blowups++;penalty('승객이 폭발했어요!',12);sndAlarm()}if(Math.floor(inc.t*.8)!==Math.floor((inc.t-dt)*.8))sndAlarm()}
        else if(inc.type==='exit'){const sd=inc.sd;let tx,tz,sp2=1.2;if(inc.st==='aisle'){tx=sd*.32;tz=inc.pz;if(Math.abs(inc.px-tx)<.06)inc.st='walk'}else if(inc.st==='walk'){tx=sd*.32;tz=EXZ;if(Math.abs(inc.pz-EXZ)<.08)inc.st='door'}else if(inc.st==='door'){tx=sd*2.55;tz=EXZ;if(Math.abs(inc.px-tx)<.08){inc.st='handle';inc.ht=0}}
          if(inc.st==='handle'){inc.ht+=dt;if(inc.ht>1.2){inc.res=true;exits++;penalty('비상구 손잡이를 당겼어요!',28);sndAlarm();flashA=.6;inc.st='back';inc.retT=0;if(inc.beacon){scene.remove(inc.beacon.g);inc.beacon=null}resolved++}}
          else{const dx=tx-inc.px,dz=tz-inc.pz,dd=hyp(dx,dz)||1;const v=Math.min(dd,sp2*dt);inc.px+=dx/dd*v;inc.pz+=dz/dd*v;inc.x=inc.px;inc.z=inc.pz;if(inc.beacon)inc.beacon.g.position.set(inc.px,0,inc.pz)}}
        else if(inc.type==='mask'){inc.mt=(inc.mt||0)+dt;inc.masks.forEach((m,i)=>{m.position.y=2.2-Math.min(1,inc.t*2)*.6+Math.sin(inc.t*3+i)*.02;m.rotation.z=Math.sin(inc.t*2+i)*.1});if(inc.t>inc.life){inc.res=true;ignored++;penalty('마스크 방치로 승객들이 동요했어요!',20);inc.mt=0;if(inc.beacon){scene.remove(inc.beacon.g);inc.beacon=null}}}
        else if(inc.type==='sick'){const reach=hyp(P.x-inc.seat.x,P.z-inc.seat.z)<2.9;if(kHeld&&reach&&!P.stun){inc.prog+=dt/2.0;P.kick=.2;gestT=.2;if(inc.prog>=1)resolveInc(inc,'응급 키트로 처치 완료 — 환자가 안정을 찾았어요')}else inc.prog=Math.max(0,inc.prog-dt*.4);inc.pbar.scale.x=Math.max(.001,inc.prog*.9);inc.pbar.position.x=inc.seat.x-.45+inc.prog*.45;if(inc.t>inc.life&&!inc.res){inc.res=true;ignored++;penalty('환자를 방치했어요!',25);inc.seat.sick=false;if(inc.cross)scene.remove(inc.cross);if(inc.pbar)scene.remove(inc.pbar);if(inc.beacon){scene.remove(inc.beacon.g);inc.beacon=null}}}}
      if(inc.res&&(inc.type==='unruly'||inc.type==='exit')&&inc.st==='back'&&inc.pe){inc.retT+=dt;const sdx=inc.seat.x-inc.px,sdz=inc.seat.z-inc.pz,dd=hyp(sdx,sdz);if(dd<.25||inc.retT>12){inc.pe.p.g.visible=false;freePer(inc.pe);inc.pe=null;inc.seat.pg.visible=true;inc.seat.busy=false;if(inc.sh)scene.remove(inc.sh);inc.st='gone'}else{const v=Math.min(dd,2.3*dt);inc.px+=sdx/dd*v;inc.pz+=sdz/dd*v}}
      if(inc.res&&inc.type==='mask'&&inc.masks){inc.mt=(inc.mt||0)+dt;inc.masks.forEach(m=>{m.position.y=Math.min(3,m.position.y+dt*2)});if(inc.mt>1){inc.masks.forEach(m=>scene.remove(m));inc.masks=null}}
      if(inc.res&&inc.type==='bin'&&inc.drop){inc.bin.open=Math.max(0,inc.bin.open-dt*1.2)}
      if(inc.res&&inc.type==='bin'&&!inc.drop){inc.bin.open=Math.max(0,inc.bin.open-dt*2.5)}
    });
    for(let i=INC.length-1;i>=0;i--){const inc=INC[i];if(inc.res&&inc.st!=='back'&&(!inc.masks)&&inc.t>0&&!(inc.type==='unruly'||inc.type==='exit')&&inc.bin===undefined){if(inc.type!=='sick'||true)INC.splice(i,1)}else if(inc.res&&inc.type==='bin'&&inc.bin.open<=0){INC.splice(i,1)}else if(inc.st==='gone'){INC.splice(i,1)}}
    if(live){const act=active().length;if(act===0)calm=Math.min(100,calm+2.4*dt);else calm=clamp(calm+(.6-drain)*dt,0,100)}}
  function nearWake(x,z,r){SEATS.forEach(s=>{if(s.light&&s.awake<=0&&hyp(s.x-x,s.z-z)<r)s.aw=Math.min(.95,s.aw+.5)})}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;tShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'shoot':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    const rn=clamp((spd()-1.9)*1.1,0,3.3);footRing.scale.setScalar(Math.max(.05,rn+.2));footRing.material.opacity=spd()>1.7?.55:.18;footRing.position.set(P.x,.08,P.z);footRing.material.color.setHex(spd()>2.5?0xff8a6a:0x8ad0ff);
    pl.position.set(P.x,3.2,P.z+.6);
    SEATS.forEach(s=>{const br=Math.sin(t*1.2+s.ph)*.012;s.pg.position.y=br;
      if(s.busy&&!s.pg.visible)return;
      if(s.awake>0){s.torso.rotation.x=.02;s.hd.position.y=1.34;s.hd.rotation.y=Math.sin(t*1.5+s.ph)*.5;s.hd.rotation.z=0}
      else if(s.sick){s.torso.rotation.x=.85;s.hd.position.y=1.0;s.hd.position.z=-.16;s.hd.rotation.z=Math.sin(t*3)*.2}
      else{s.torso.rotation.x=-.12;s.hd.position.y=1.26;s.hd.position.z=.06}
      if(s.light){s.ring.material.opacity=s.awake>0?.1:.16+.7*Math.min(1,s.aw);s.ring.material.color.setHex(s.aw>.6?0xff8a3a:0xff3a3a);s.ring.scale.setScalar(s.Rs*(1+.02*Math.sin(t*2+s.ph)))}});
    BINS.forEach(b=>{b.hinge.rotation.z=b.sd*b.open*1.25;const inc=INC.find(i=>i.type==='bin'&&i.bin===b&&!i.res);if(inc){const f=Math.min(1,inc.t/inc.life);b.lug.position.x=-b.sd*(.2+f*.9);b.lug.position.y=2.45-f*.2;b.lug.rotation.z=b.sd*f*.5}});
    INC.forEach(inc=>{const c=COL[inc.type];
      if(inc.beacon){inc.beacon.ring.scale.setScalar(1+.18*Math.sin(t*6));inc.beacon.beam.material.opacity=.1+.12*Math.abs(Math.sin(t*5));inc.beacon.lamp.scale.setScalar(.14+.06*Math.abs(Math.sin(t*8)))}
      if(inc.pe){const p=inc.pe.p;p.g.position.set(inc.px,0,inc.pz);let face=Math.PI;if(inc.type==='unruly'){face=Math.atan2(P.x-inc.px,P.z-inc.pz);pose(p,inc.res?'run':'cheers',t*(inc.res?5:6)+inc.r);p.g.position.x+=Math.sin(t*14)*.03*(inc.res?0:1+inc.ag)}else{pose(p,inc.st==='handle'?'lift':'run',t*3);if(inc.st==='walk')face=0;else if(inc.st==='door'||inc.st==='handle')face=inc.sd>0?Math.PI/2:-Math.PI/2;else if(inc.st==='back')face=Math.atan2(inc.seat.x-inc.px,inc.seat.z-inc.pz);else face=Math.atan2(inc.sd*.32-inc.px,0)}p.g.rotation.y=face;if(inc.sh)inc.sh.position.set(inc.px,.04,inc.pz)}
      if(inc.cross){inc.cross.rotation.y=t*2;inc.cross.position.y=2.1+Math.sin(t*4)*.08}
    });
    /* 소란 승객 타이밍 링 */
    ringMeshes();
    /* 평온 */
    const cl=calm/100;const lowF=calm<35?(.5+.5*Math.sin(t*8)):0;hemi.color.setRGB(.55+.4*(1-cl)+(state==='win'?.3:0),.66+.1*cl-.3*(1-cl),1-.35*(1-cl));hemi.intensity=.9+(state==='win'?.5:0)+lowF*.12;
    moods.forEach((m,i)=>m.material.color.setRGB(.4+.5*(1-cl)*(.5+.5*Math.sin(t*5+i)),.63*cl+.1,1*cl+.2));
    /* HUD */
    const s=STG[Math.min(3,stage)];const act=active();
    hpE.textContent='✈️ 비행 '+Math.min(4,stage+1)+' / 4';rtE.textContent='평온 '+Math.round(calm)+'%';midE.innerHTML=`<span>${state==='land'?'착륙 준비 완료':s.n}</span><small>실수 ${mist}</small>`;
    scU.style.width=calm+'%';scU.style.background=calm<35?'linear-gradient(90deg,#ff3a3a,#ff9a4a)':calm<65?'linear-gradient(90deg,#e0a030,#ffe08a)':'linear-gradient(90deg,#3a7aff,#9ae0ff)';
    scS.textContent=state==='land'?'승무원석(앞쪽)에서 착륙 사인이 초록일 때 K':'기내 평온 '+Math.round(calm)+'% · 이번 단계 수습 '+Math.max(0,qi-act.length)+' / '+queue.length;
    let ch='';if(state==='play'||state==='land'){ch+=`<span class="${spd()>2.5?'hot':'ok'}">${spd()>2.5?'👣 발소리 큼 — 예민한 승객 주의':'🤫 조용한 걸음'}</span>`;act.forEach(i=>{ch+='<span class="hot">'+(i.r+1)+'열 '+NAME[i.type]+'</span>'})}
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    mmDots.forEach((d,i)=>{const inc=act[i];if(inc){d.style.display='';d.style.top=(clamp((inc.pz!==undefined&&inc.type==='exit'?inc.pz:inc.z)/ZMAX,0,1)*100)+'%';d.style.background='#'+COL[inc.type].toString(16).padStart(6,'0');d.style.opacity=.6+.4*Math.abs(Math.sin(t*6))}else d.style.display='none'});mmP.style.top=(clamp(P.z/ZMAX,0,1)*100)+'%';
    let pr='';if(state==='play'){const u=act.find(i=>i.type==='unruly'&&hyp(P.x-i.px,P.z-i.pz)<2.5);if(u)pr='🛎️ 링이 겹칠 때 K! ('+u.ok+'/'+u.need+')';else{const sk=act.find(i=>i.type==='sick'&&hyp(P.x-i.seat.x,P.z-i.seat.z)<2.9);if(sk)pr='🩹 K 꾹 누르기 '+Math.round(sk.prog*100)+'%';else{const o=act.find(i=>(i.type==='bin'&&hyp(P.x-i.x,P.z-i.z)<3.0)||(i.type==='mask'&&hyp(P.x,P.z-i.z)<2.8)||(i.type==='exit'&&hyp(P.x-i.px,P.z-i.pz)<2.1));if(o)pr='🛎️ K = '+(o.type==='bin'?'짐 밀어 넣고 잠그기':o.type==='mask'?'마스크 정리·안내':'정중히 제지')}}}
    else if(state==='land'){const f=(sbT%1.6)/1.6;const near=hyp(P.x-(JS.x+.7),P.z-JS.z)<1.7;pr=near?(f>.55&&f<.85?'🟢 지금! K':'착륙 사인을 기다려요…'):'승무원석(앞쪽 갤리)으로!'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr.startsWith('🟢')||pr.startsWith('🛎'));
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background=calm<35?'radial-gradient(circle,rgba(255,0,0,0) 40%,rgba(255,40,40,'+(.25+.2*lowF)+') 100%)':'radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,10,40,.35) 100%)';
    camZ+=(P.z-camZ)*Math.min(1,.12);let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    cam.position.set(P.x*.25+sx,13.6+sy,camZ+9.4);cam.lookAt(P.x*.2,0,camZ-2.6);
    renderer.render(scene,cam)}
  const TR2=new THREE.Mesh(new THREE.RingGeometry(.94,1,40),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,opacity:.0,depthWrite:false,side:THREE.DoubleSide}));TR2.rotation.x=-Math.PI/2;TR2.position.y=.1;scene.add(TR2);
  const TR1=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false,side:THREE.DoubleSide}));TR1.rotation.x=-Math.PI/2;TR1.position.y=.11;scene.add(TR1);
  function ringMeshes(){const u=state==='play'?active().find(i=>i.type==='unruly'&&hyp(P.x-i.px,P.z-i.pz)<2.9):null;if(!u){TR1.material.opacity=0;TR2.material.opacity=0;return}const w=ringWin(u);TR2.position.set(u.px,.1,u.pz);TR1.position.set(u.px,.11,u.pz);TR2.scale.setScalar(.85);TR1.scale.setScalar(.85*w.sc);TR2.material.opacity=.9;TR1.material.opacity=.95;TR1.material.color.setHex(w.ok?0x6affb0:0xffffff)}
  function landK(){if(state!=='land')return;const near=hyp(P.x-(JS.x+.7),P.z-JS.z)<1.7;if(!near){say('승무원석 쪽으로 가세요',1.2);return}const f=(sbT%1.6)/1.6;if(f>.55&&f<.85){win()}else{sndClick();say('착륙 사인이 초록으로 켜질 때 K!',1.4)}}
  const kdown0=kdown;
  function kdownAll(){if(state==='land')landK();else kdown0()}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[승무원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__cbDbg={P,SEATS,INC,BINS,keys,joy,step:dt=>step(dt),draw,kdown:()=>kdownAll(),setK:v=>{kHeld=v},startGame,cleanup:()=>cleanup(),spawnInc,ringWin,resolveInc,get state(){return state},get stage(){return stage},get mist(){return mist},get calm(){return calm},set calm(v){calm=v},get qi(){return qi},get queue(){return queue},get sbT(){return sbT},set sbT(v){sbT=v},get resolved(){return resolved},get stats(){return{wakes,drops,exits,ignored,blowups}},JS};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#0a1230"/><g fill="#1c2c5c"><rect x="130" y="120" width="130" height="90" rx="10"/><rect x="540" y="120" width="130" height="90" rx="10"/><rect x="130" y="260" width="130" height="90" rx="10"/><rect x="540" y="260" width="130" height="90" rx="10"/><rect x="130" y="400" width="130" height="90" rx="10"/><rect x="540" y="400" width="130" height="90" rx="10"/></g><g fill="#3d63a8"><rect x="40" y="130" width="40" height="60" rx="8"/><rect x="720" y="130" width="40" height="60" rx="8"/><rect x="40" y="270" width="40" height="60" rx="8"/><rect x="720" y="270" width="40" height="60" rx="8"/></g><rect x="350" y="0" width="100" height="600" fill="#142048"/><rect x="340" y="0" width="6" height="600" fill="#4aa0ff"/><rect x="454" y="0" width="6" height="600" fill="#4aa0ff"/><circle cx="400" cy="440" r="70" fill="none" stroke="#ff4a4a" stroke-width="5" opacity=".7"/><circle cx="195" cy="305" r="50" fill="none" stroke="#ff3a3a" stroke-width="4" stroke-dasharray="8 6"/><circle cx="400" cy="440" r="22" fill="#f2c9a8"/><rect x="380" y="458" width="40" height="70" rx="12" fill="#1f3a6a"/><circle cx="600" cy="170" r="14" fill="#ffd447"/><path d="M586 170h28" stroke="#fff" stroke-width="4"/><rect x="560" y="75" width="80" height="30" rx="6" fill="#ffb020" opacity=".8"/></svg></div><div class="ic" style="--a:#3a7aff;--b:#9ae0ff"><div class="ihd"><span class="tag">NIGHT FLIGHT · 기내 위기관리</span><h2>✈️ 승무원 게임</h2></div><p class="lead">모두 잠든 야간 비행 — <b>조용히</b> 돌발 상황을 수습하라</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 통로 순찰. 붉은 링 승객 옆에선 살금살금</span></li><li><i>2</i><span><b>경고등 열</b>에서 <b>K</b> = 짐칸·마스크·제지·진정, 환자는 <b>K 꾹</b></span></li><li><i>3</i><span>방치하면 평온 게이지↓</span></li><li class="w"><i>🛬</i><span>4단계 수습 후 착륙 사인에 K! 시간 제한 없음</span></li></ul></div>`,'▶ 비행 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_cabin={title:'승무원 게임',run};
})();
