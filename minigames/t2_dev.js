/* ===== 개발자 게임 — 논리 게이트(AND·OR·NOT) 신호 라우팅: 꺼진 코어에 전류 꽂아 시스템 부팅하기 (직업별 미니게임 · 개발자) =====
 * 거대한 마더보드 위. 입력 스위치·클록 신호를 게이트(AND·OR·NOT)로 흘려 4개 코어(CPU·메모리·GPU·SSD)를 부팅한다.
 * W A S D : 기판 위 이동 (붉은 과전류 스파크·쇼트 패드 피하기)
 * K       : ① 스위치 앞 = 0/1 전환 ② 청록 테두리 게이트 앞 = NOT⇄BUF 전환 ③ 코어 앞 = 신호 주입(입력이 1일 때만!)
 * 시간 제한 없음, 점프 없음. 실수 = 스파크·쇼트 감전 · 입력 0 주입(단락) · 퓨즈 과부하 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=17.2,BZ0=10.6,PR=.45;
const CSS=`#mgLg{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgLg canvas.main{display:block;width:100%;height:100%}
#mgLg .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgLg .hud b{font-size:20px;white-space:nowrap}
#mgLg .hud .mid{text-align:center;font-size:17px}
#mgLg .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgLg .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgLg .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgLg .bar.f i{background:#7ed957}


#mgLg .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgLg .msg.on{opacity:1}
#mgLg .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgLg .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgLg .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgLg .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgLg .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgLg .ov b{font-weight:800;color:#fff3b0}
#mgLg .ov .keys{font-size:15px;color:#ffe9a8}
#mgLg .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgLg .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgLg .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgLg .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgLg .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgLg .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgLg .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgLg .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgLg .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgLg .ic ul.rl li.w{border-left-color:#ff5a48}
#mgLg .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgLg .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgLg .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgLg .ov{padding:20px 16px 44px}#mgLg .ic{gap:10px;padding:26px 22px 22px}#mgLg .ic h2{font-size:34px}#mgLg .ic p.lead{font-size:18px;line-height:1.4}#mgLg .ic ul.rl{gap:6px}#mgLg .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgLg .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgLg .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgLg .ic h2{font-size:36px}#mgLg .ic ul.rl li{font-size:16px}}
#mgLg .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgLg .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgLg .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgLg .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgLg .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgLg .bar{height:5px;margin-top:2px}#mgLg .hud b{font-size:16px}}
@media (pointer:coarse){#mgLg .stick{display:block}#mgLg .btn{display:flex}}







#mgLg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgLg .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgLg .radio.on{opacity:1}
#mgLg .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgLg .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgLg .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgLg .radio{top:36px;font-size:11.5px}#mgLg canvas.map{top:34px;width:90px;height:58px}#mgLg .hud b{font-size:16px}}

#mgLg .ov{background:rgba(6,10,6,.94)}
#mgLg .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgLg .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgLg .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgLg .ic ul.rl li b{color:#ffe27a}
#mgLg .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgLg .ic p.lead{font-size:20px}#mgLg .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgLg .ic ul.rl li{font-size:16px}}
#mgLg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgLg .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgLg .fade.on{opacity:.85}
#mgLg .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgLg .bigmsg.on{opacity:1;transform:scale(1)}
#mgLg .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgLg .gauge.on{display:block}
#mgLg .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgLg .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgLg .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgLg .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgLg .msg{font-size:28px;color:#fff}
#mgLg .hud b{font-size:22px}
@media (max-width:600px){#mgLg .bigmsg{font-size:44px}}
`;
const CSS2=`#mgLg{background:#070a12}
#mgLg .cores{position:absolute;left:10px;top:142px;pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000;display:flex;flex-direction:column;gap:4px}
#mgLg .cores div{background:#0a1420cc;border:2px solid #2a4a5a;border-radius:8px;padding:3px 10px;min-width:150px}
#mgLg .cores div.on{border-color:#3ae08a;color:#8affb0}#mgLg .cores div.rd{border-color:#ffd447;color:#ffe27a;animation:rdy .4s infinite alternate}@keyframes rdy{to{box-shadow:0 0 10px #ffd447}}
#mgLg .legend{position:absolute;right:10px;top:40px;pointer-events:none;font:700 12px 'Noto Sans KR',sans-serif;color:#cfe;background:#0a1420cc;border:2px solid #2a6a7a;border-radius:8px;padding:6px 10px;line-height:1.55;text-shadow:0 1px 2px #000}
#mgLg .legend b{color:#3af0ff;font-family:monospace;font-size:13px}
#mgLg .prompt{bottom:40px!important;font-size:21px!important;padding:9px 22px!important;font-weight:900!important}
#mgLg .alert{position:absolute;left:0;right:0;top:19%;text-align:center;font:900 22px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff5a4a;text-shadow:0 2px 0 #3a0000,0 0 14px #ff0000;pointer-events:none;opacity:0;white-space:pre-line;background:linear-gradient(90deg,transparent,rgba(10,0,0,.6) 20%,rgba(10,0,0,.6) 80%,transparent);padding:6px 0}#mgLg .alert.on{opacity:1}
#mgLg .slate{position:absolute;left:50%;top:76%;transform:translate(-50%,-50%);width:min(480px,88vw);background:#050a10;border:3px solid #3ae08a;border-radius:10px;color:#8affb0;font:700 20px monospace;text-align:left;box-shadow:0 0 40px #3ae08a66;z-index:30;pointer-events:none;padding:14px 18px;white-space:pre-line}
#mgLg .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff;background:#0a1a24;border:2px solid #3af0ff;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgLg .rep b{color:#3af0ff}
@media (max-width:640px){#mgLg .legend{display:none}#mgLg .cores div{min-width:0;font-size:11px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgLgCss')){const s=document.createElement('style');s.id='mgLgCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgLg';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a12);scene.fog=new THREE.Fog(0x070a12,40,80);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xd8f0ff,0x1a2a20,.95));const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(-6,16,8);scene.add(sun);
  const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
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
  const sndClick=()=>{tone(1400,1400,.04,'square',.05);tone(700,700,.05,'square',.03,.03)};
  const sndFlow=()=>{tone(300,1200,.25,'sawtooth',.035);noise(.2,4000,1,'highpass',.03)};
  const sndBoot=()=>{[660,880,1320].forEach((f,i)=>tone(f,f,.25,'square',.05,i*.07));tone(1760,1760,.5,'sine',.06,.22)};
  const sndErr=()=>{tone(160,140,.35,'square',.1);tone(170,150,.35,'sawtooth',.05)};
  const sndZap=()=>{noise(.35,3000,1,'bandpass',.22);tone(90,40,.3,'sawtooth',.1)};
  const sndWarn=()=>{tone(1200,1200,.05,'square',.03);tone(900,900,.05,'square',.03,.08)};
  const sndTick=()=>tone(660,660,.12,'sine',.12);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.0,'square',.05);tone(f,f,1.1,'sine',.1)},i*120))};

  /* ---- 마더보드 ---- */
  const pcbT=canvasTex(1024,640,(g,w,h)=>{g.fillStyle='#0f4a32';g.fillRect(0,0,w,h);
    for(let i=0;i<2200;i++){g.fillStyle=`rgba(0,${rnd(30,70)|0},${rnd(20,40)|0},.25)`;g.fillRect(rnd(0,w),rnd(0,h),2,2)}
    g.strokeStyle='rgba(120,200,150,.22)';g.lineWidth=3;for(let i=0;i<70;i++){let x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){if(k%2)x+=rnd(-160,160);else y+=rnd(-120,120);g.lineTo(x,y)}g.stroke();g.fillStyle='rgba(210,190,120,.6)';g.beginPath();g.arc(x,y,4,0,7);g.fill()}
    g.fillStyle='rgba(230,240,230,.5)';g.font='bold 18px monospace';g.fillText('LIFE-VILLAGE MAINBOARD  REV 2.0',30,620);g.fillText('BIOS 0x7C00',460,345);g.font='bold 13px monospace';for(let i=0;i<14;i++)g.fillText(pick(['C12','R7','U3','L2','Q9','D4','R21','C40']),rnd(20,w-60),rnd(20,h-20))});
  flat(new THREE.PlaneGeometry(36,23),M(0xffffff,{map:pcbT}),0,0,0);
  flat(new THREE.PlaneGeometry(37,24),M(0x1a2018),0,-.02,0);
  flat(new THREE.PlaneGeometry(120,90),M(0x15171c),0,-.06,0);
  for(let i=0;i<26;i++){const e=i%2?1:-1,ax=Math.random()<.5;const x=ax?rnd(-17,17):e*rnd(16.4,17.6),z=ax?e*rnd(10.8,11.3):rnd(-10,10);
    if(Math.random()<.5){CY(.28,.28,.7,M(pick([0x2a2a6a,0x1a1a1a,0x6a2a2a])),x,.35,z,null,12);CY(.29,.29,.05,M(0xbababa),x,.71,z,null,12)}else BX(.7,.25,.35,M(0xc8b890),x,.13,z)}
  for(let i=0;i<4;i++)BX(1.2,.25,7,M(0x1a1a22),-17.6+i*.01,.13,-6+i*0,null);
  /* 중앙 커널 칩 */
  const kern=new THREE.Group();kern.position.set(0,0,-.6);scene.add(kern);
  BX(3.2,.3,3.2,M(0x22262c),0,.15,0,kern);for(let i=0;i<10;i++){[-1,1].forEach(s=>{BX(.1,.06,.3,M(0xd8c070),-1.4+i*.31,.04,s*1.75,kern);BX(.3,.06,.1,M(0xd8c070),s*1.75,.04,-1.4+i*.31,kern)})}
  const kTop=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),MB(0xffffff,{map:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a3038';g.fillRect(0,0,w,h);g.strokeStyle='#5a6a78';g.lineWidth=4;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#cfe';g.font='bold 44px monospace';g.textAlign='center';g.fillText('KERNEL',w/2,110);g.font='bold 26px monospace';g.fillText('OS v1.0',w/2,160);g.fillText('x86-VILLAGE',w/2,200)})}));kTop.rotation.x=-Math.PI/2;kTop.position.y=.31;kern.add(kTop);
  const kGlow=flat(new THREE.RingGeometry(1.9,2.3,4,1),MA(0x3ae08a,0),0,.05,0,kern);kGlow.rotation.z=Math.PI/4;

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'개발자',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  scene.add(meP.g);
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const pShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));pShadow.rotation.x=-Math.PI/2;scene.add(pShadow);
  const glowT=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const glow=(col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(sc,sc,1);return s};
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const fl=[];
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- 라벨 ---- */
  const labTex=(txt,col)=>canvasTex(320,64,(g,w,h)=>{g.font='400 36px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,44);g.fillStyle=col;g.fillText(txt,w/2,44)});
  const lab=(txt,col,sc)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:labTex(txt,col),transparent:true,depthTest:false}));s.scale.set(3.2*(sc||1),.64*(sc||1),1);s.renderOrder=9;s.userData.k=txt+col;return s};
  const setLab=(s,txt,col)=>{if(s.userData.k===txt+col)return;s.userData.k=txt+col;const o=s.material.map;s.material.map=labTex(txt,col);o&&o.dispose()};
  const chipTex=(txt,col,sub)=>canvasTex(192,128,(g,w,h)=>{g.fillStyle='#16181c';g.fillRect(0,0,w,h);g.fillStyle='#3a3e44';g.beginPath();g.arc(18,18,7,0,7);g.fill();g.fillStyle=col;g.font='bold 56px monospace';g.textAlign='center';g.fillText(txt,w/2,78);if(sub){g.font='bold 20px monospace';g.fillStyle='#8a9aa8';g.fillText(sub,w/2,110)}});

  /* ---- 회로 정의 ---- */
  const CORE_N=['CPU','메모리','GPU','SSD'];
  const NODES=[
    {id:'s1',t:'sw',x:-15,z:-8,rg:0,def:0},{id:'s2',t:'sw',x:-15,z:-3.5,rg:0,def:0},
    {id:'a1',t:'AND',x:-10.5,z:-5.8,ins:['s1','s2'],rg:0},
    {id:'C1',t:'core',x:-5.6,z:-6.4,ins:['a1'],rg:0},
    {id:'s3',t:'sw',x:15,z:-8,rg:1,def:0},{id:'s4',t:'sw',x:15,z:-3.5,rg:1,def:1},
    {id:'n1',t:'NOT',x:12.2,z:-3.5,ins:['s4'],rg:1},
    {id:'a2',t:'AND',x:9.6,z:-6.2,ins:['s3','n1'],rg:1},
    {id:'f2',t:'fuse',x:12.4,z:-.9,ins:['s3','s4'],rg:1},
    {id:'C2',t:'core',x:5.6,z:-6.4,ins:['a2'],rg:1},
    {id:'k1',t:'clk',x:-15,z:2.8,per:2.6,rg:2},{id:'s5',t:'sw',x:-15,z:6.3,rg:2,def:0},{id:'s6',t:'sw',x:-15,z:9.4,rg:2,def:0},
    {id:'o3',t:'OR',x:-11.6,z:7.9,ins:['s5','s6'],rg:2},
    {id:'a3',t:'AND',x:-8.8,z:4.6,ins:['k1','o3'],rg:2},
    {id:'f3',t:'fuse',x:-7.2,z:9.6,ins:['s5','s6'],rg:2},
    {id:'C3',t:'core',x:-4.4,z:6.6,ins:['a3'],rg:2},
    {id:'s7',t:'sw',x:15.6,z:2.4,rg:3,def:0},{id:'s8',t:'sw',x:15.6,z:5.8,rg:3,def:0},{id:'s9',t:'sw',x:15.6,z:9.3,rg:3,def:0},
    {id:'t1',t:'inv',x:12.6,z:5.8,ins:['s8'],rg:3,dm:'BUF'},{id:'t2',t:'inv',x:12.6,z:9.3,ins:['s9'],rg:3,dm:'BUF'},
    {id:'o4',t:'OR',x:9.8,z:3.6,ins:['s7','t1'],rg:3},
    {id:'k2',t:'clk',x:6.8,z:9.7,per:1.8,rg:3},
    {id:'a5',t:'AND',x:9.6,z:7.6,ins:['k2','t2'],rg:3},
    {id:'a4',t:'AND',x:7.2,z:5.4,ins:['o4','a5'],rg:3},
    {id:'f4',t:'fuse',x:12.6,z:.9,ins:['s7','s9'],rg:3},
    {id:'C4',t:'core',x:4.2,z:6.6,ins:['a4'],rg:3}];
  const N={};NODES.forEach(n=>N[n.id]=n);
  let swN=0;NODES.forEach(n=>{n.v=0;if(n.t==='sw'){swN++;n.nm='S'+swN;n.val=n.def}if(n.t==='inv')n.mode=n.dm;if(n.t==='core'){n.nm=CORE_N[n.rg];n.boot=false}if(n.t==='fuse')n.heat=0;
    n.r={sw:.7,clk:.8,AND:.95,OR:.95,NOT:.85,inv:.85,fuse:.6,core:1.35}[n.t]});
  const CORES=NODES.filter(n=>n.t==='core');
  /* 노드 그래픽 */
  NODES.forEach(n=>{const g=new THREE.Group();g.position.set(n.x,0,n.z);scene.add(g);n.g=g;
    if(n.t==='sw'){BX(1.0,.22,1.3,M(0x22252a),0,.11,0,g);BX(.6,.06,.8,M(0x0a0a0a),0,.23,0,g);n.lev=new THREE.Group();n.lev.position.y=.26;g.add(n.lev);BX(.18,.5,.18,M(0xd8d8e0),0,.25,0,n.lev);SPH(.14,M(0xff4a3a),0,.52,0,n.lev);
      n.led=SPH(.12,MB(0x330000),.38,.3,-.5,g);n.lb=lab('',"#fff",.75);n.lb.position.set(0,1.5,0);g.add(n.lb)}
    else if(n.t==='clk'){BX(1.2,.3,1.0,M(0x16181c),0,.15,0,g);const xt=BX(.7,.22,.36,M(0xd8d8e0),0,.38,0,g);n.led=SPH(.14,MB(0x330000),.45,.4,.35,g);n.lb=lab('CLK 클록','#7ad8ff',.75);n.lb.position.set(0,1.5,0);g.add(n.lb);
      const wv=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.36),MB(0xffffff,{transparent:true,map:canvasTex(128,40,(gg,w,h)=>{gg.strokeStyle='#7ad8ff';gg.lineWidth=5;gg.beginPath();gg.moveTo(0,34);for(let i=0;i<4;i++){gg.lineTo(i*32,34);gg.lineTo(i*32,6);gg.lineTo(i*32+16,6);gg.lineTo(i*32+16,34)}gg.stroke()})}));wv.rotation.x=-Math.PI/2;wv.position.set(0,.31,-.25);g.add(wv)}
    else if(n.t==='core'){BX(2.6,.35,2.6,M(0x1a1e24),0,.18,0,g);for(let i=0;i<7;i++)BX(2.0,.5,.12,M(0x8a929c),0,.6,-.9+i*.3,g);for(let i=0;i<8;i++)[-1,1].forEach(s=>BX(.1,.05,.32,M(0xd8c070),-1.1+i*.31,.03,s*1.45,g));
      n.ring=flat(new THREE.RingGeometry(1.7,1.95,4,1),MA(0xff3a2a,.5),0,.05,0,g);n.ring.rotation.z=Math.PI/4;n.gl=glow(0xff3a2a,3.4);n.gl.position.y=.9;g.add(n.gl);n.gl.material.opacity=0;
      n.lb=lab('',"#fff",1);n.lb.position.set(0,2.2,0);g.add(n.lb);const tp=lab(n.nm,'#cfe',1.05);tp.position.set(0,1.35,0);g.add(tp)}
    else if(n.t==='fuse'){BX(1.3,.12,.6,M(0x22252a),0,.06,0,g);const gl_=CY(.22,.22,1.0,MA(0xdfffff,.35),0,.36,0,g,12);gl_.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const c=CY(.24,.24,.2,M(0xc8c8d0),s*.55,.36,0,g,12);c.rotation.z=Math.PI/2});n.fil=BX(.9,.04,.04,MB(0x6a5a40),0,.36,0,g);
      n.lb=lab('퓨즈','#ffb08a',.6);n.lb.position.set(0,1.1,0);g.add(n.lb);n.gl=glow(0xff4a1a,2.4);n.gl.position.y=.4;n.gl.material.opacity=0;g.add(n.gl)}
    else{/* 게이트 칩 */const nm=n.t==='inv'?n.mode:n.t;BX(1.7,.34,1.3,M(0x16181c),0,.17,0,g);for(let i=0;i<5;i++)[-1,1].forEach(s=>BX(.12,.05,.3,M(0xd8c070),-.6+i*.3,.03,s*.75,g));
      n.top=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.1),MB(0xffffff,{map:chipTex(nm,n.t==='inv'?'#3af0ff':'#fff',n.t==='AND'?'둘 다 1':n.t==='OR'?'하나라도 1':'')}));n.top.rotation.x=-Math.PI/2;n.top.position.y=.35;g.add(n.top);
      n.led=SPH(.12,MB(0x330000),.65,.42,-.45,g);
      if(n.t==='inv'){n.sel=flat(new THREE.RingGeometry(1.2,1.36,4,1),MA(0x3af0ff,.6),0,.05,0,g);n.sel.rotation.z=Math.PI/4;n.lb=lab('K로 NOT⇄BUF','#3af0ff',.7);n.lb.position.set(0,1.3,0);g.add(n.lb)}}
  });
  /* 배선 */
  const WIRES=[];
  function wire(a,b,idx,n){const off=n>1?(idx-(n-1)/2)*.5:0;const ex=b.x+(a.x<b.x?-.6:.6),ez=b.z+off,mx=(a.x+ex)/2+off*.7;
    const pts=[[a.x,a.z],[mx,a.z],[mx,ez],[ex,ez],[b.x,ez]];const mat=MB(0x6a4a22);const w={src:a,mat,pts,segs:[],L:0,dots:[]};
    for(let i=0;i<pts.length-1;i++){const [x0,z0]=pts[i],[x1,z1]=pts[i+1];const dx=x1-x0,dz=z1-z0,l=Math.abs(dx)+Math.abs(dz);if(l<.01)continue;BX(Math.abs(dx)+.18,.03,Math.abs(dz)+.18,mat,(x0+x1)/2,.03,(z0+z1)/2);w.segs.push({x0,z0,x1,z1,l});w.L+=l}
    for(let k=0;k<3;k++){const d=SPH(.1,MB(0xe8ffff),0,.12,0);d.visible=false;w.dots.push(d)}WIRES.push(w)}
  NODES.forEach(n=>{if(n.ins)n.ins.forEach((id,i)=>wire(N[id],n,i,n.ins.length))});
  /* 코어 → 커널 버스 */
  const BUS=CORES.map(c=>{const mat=MB(0x2a3a3a);const pts=[[c.x,c.z],[c.x*.5,c.z],[c.x*.5,-.6+Math.sign(c.z)*.9],[Math.sign(c.x)*1.6,-.6+Math.sign(c.z)*.9]];for(let i=0;i<pts.length-1;i++){const [x0,z0]=pts[i],[x1,z1]=pts[i+1];BX(Math.abs(x1-x0)+.3,.025,Math.abs(z1-z0)+.3,mat,(x0+x1)/2,.025,(z0+z1)/2)}return mat});
  function evalAll(){NODES.forEach(n=>{const iv=n.ins?n.ins.map(id=>N[id].v):[];
    n.v=n.t==='sw'?n.val:n.t==='clk'?(((clock+n.per*.25)%n.per)<n.per/2?1:0):n.t==='AND'||n.t==='fuse'?(iv.every(x=>x)?1:0):n.t==='OR'?(iv.some(x=>x)?1:0):n.t==='NOT'?(iv[0]?0:1):n.t==='inv'?(n.mode==='NOT'?(iv[0]?0:1):iv[0]):n.t==='core'?iv[0]:0})}

  /* ---- 위험 : 과전류 스파크 · 쇼트 패드 ---- */
  const PATROL=[[[-12.5,.2],[12.5,.2],4.2],[[-7.2,-9.8],[-7.2,9.8],3.6],[[7.4,-9.8],[7.4,9.8],3.6],[[-16,-1.6],[-2.4,-1.6],4.8],[[2.4,2],[16,2],4.8],[[-13,-10],[13,-10],5.4],[[0,3],[0,10],3.4]];
  const sparks=PATROL.map(([a,b,sp],i)=>{const g=new THREE.Group();scene.add(g);SPH(.28,MB(0xffe0d0),0,0,0,g);const gl=glow(0xff3a1a,2.2);g.add(gl);g.visible=false;return{a,b,sp,u:Math.random(),dir:1,g,gl,on:false,i}});
  const padT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,w,h);g.strokeStyle='#ffd447';g.lineWidth=6;g.beginPath();g.arc(64,64,58,0,7);g.stroke();g.fillStyle='#ffd447';g.font='bold 60px sans-serif';g.textAlign='center';g.fillText('⚡',64,86)});
  const PADS=[[-12.6,-4.6],[12.4,-7.6],[-12.8,5],[13.6,7.6],[-2.6,-6.4],[2.6,9.6],[9.6,-1.6],[-9.4,-.9]].map(([x,z],i)=>{const m=flat(new THREE.CircleGeometry(1.05,32),new THREE.MeshBasicMaterial({map:padT,transparent:true,opacity:.25,depthWrite:false}),x,.06,z);const zf=flat(new THREE.CircleGeometry(1.05,32),MA(0xff3a1a,0),x,.07,z);return{x,z,m,zf,ph:i*.53,per:4.2,st:0,hit:false}});

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const flashE=document.createElement('div');flashE.style.cssText='position:absolute;inset:0;background:#cff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const crE=document.createElement('div');crE.className='cores';crE.innerHTML=CORES.map(()=>'<div></div>').join('');wrap.appendChild(crE);const crD=[...crE.children];
  const lgE=document.createElement('div');lgE.className='legend';lgE.innerHTML='<b>AND</b> 입력 둘 다 1 → 1<br><b>OR</b> 하나라도 1 → 1<br><b>NOT</b> 0↔1 뒤집기<br><b>BUF</b> 그대로 통과<br><b>CLK</b> 0·1 깜빡이는 신호<br>빛나는 선 = 1 · 어두운 선 = 0';wrap.appendChild(lgE);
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

  /* ---- 상태 ---- */
  const P={x:0,z:2.6,hd:Math.PI,vx:0,vz:0,stun:0,cn:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,punch=0,beatT=0,beatN=0,winT=0,okT=0,gestT=0,pcd=0,warnT=0,
    shorts=0,zaps=0,overs=0,toggles=0,boots=0;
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
  const booted=()=>CORES.filter(c=>c.boot).length;
  const nearNode=()=>{let b=null,bd=1e9;NODES.forEach(n=>{if(!(n.t==='sw'||n.t==='inv'||n.t==='core'))return;const d=hyp(n.x-P.x,n.z-P.z)-n.r;if(d<1.05&&d<bd){bd=d;b=n}});return b};
  function hurt(txt,sx,sz,ft){if(inv>0||state!=='play')return;inv=1.5;mist++;zaps++;fadeDmg=.55;shake=.35;sndZap();say(txt+' (실수 +1)',2);P.stun=.45;const a=Math.atan2(P.z-sz,P.x-sx);P.x+=Math.cos(a)*.9;P.z+=Math.sin(a)*.9;P.vx=P.vz=0;flashA=.3;spk(P.x,1,P.z,14,[0xff4a1a,0xffe0a0,0xffffff],3.5);floatT(ft||'지지직!','#ff8a6a',P.x,2.6,P.z,1.6)}
  function resetRegion(rg){NODES.forEach(n=>{if(n.rg!==rg)return;if(n.t==='sw')n.val=n.def;if(n.t==='inv')n.mode=n.dm;if(n.t==='fuse')n.heat=0})}
  function kdown(){if(state!=='play')return;if(pcd>0)return;pcd=.22;gestT=.35;const n=nearNode();
    if(!n){sndTick();say('스위치·청록 게이트·코어 가까이에서 K',1.4);return}
    if(n.t==='sw'){n.val^=1;toggles++;sndClick();if(n.val)sndFlow();floatT(n.nm+' = '+n.val,n.val?'#3af0ff':'#aab',n.x,2,n.z,1.4);return}
    if(n.t==='inv'){n.mode=n.mode==='NOT'?'BUF':'NOT';toggles++;sndClick();sndFlow();const o=n.top.material.map;n.top.material.map=chipTex(n.mode,'#3af0ff');o&&o.dispose();floatT(n.mode==='NOT'?'반전 NOT':'통과 BUF','#3af0ff',n.x,2,n.z,1.4);spk(n.x,.6,n.z,8,[0x3af0ff,0xffffff],2);return}
    if(n.t==='core'){if(n.boot){sndTick();say(n.nm+' 코어는 이미 부팅됐어요',1.4);return}
      if(n.v){n.boot=true;boots++;sndBoot();okT=.8;flashA=.4;punch=.3;shout('0x01 ACTIVE!',1.4);floatT(n.nm+' 부팅!','#8affb0',n.x,3,n.z,2);spk(n.x,1,n.z,30,[0x3ae08a,0x3af0ff,0xffffff],5,3);
        const b=booted();say(b<4?n.nm+' 코어 부팅 완료 ('+b+'/4) — 과전류 스파크가 늘어나요!':'모든 코어 부팅!',2.6);if(b>=4)setTimeout(win,1000)}
      else{mist++;shorts++;sndErr();fadeDmg=.5;shake=.3;flashA=.2;say('단락! 입력이 0일 때 주입했어요 (실수 +1)',2.2);floatT('0x00 ERROR','#ff6a6a',n.x,2.6,n.z,1.8);spk(n.x,.8,n.z,16,[0xff3a1a,0xffffff],3.5)}}}
  function kup(){}
  function win(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp2(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,shorts,zaps,overs,toggles,time:Math.round(clock)}};flashA=.9;shout('OS 커널 부팅 완료',3.6);sndWin();
    const sl=document.createElement('div');sl.className='slate';wrap.appendChild(sl);const lines=['> POST ... OK','> CPU ......... 0x01 ACTIVE','> MEMORY ...... 0x01 ACTIVE','> GPU ......... 0x01 ACTIVE','> SSD ......... 0x01 ACTIVE','> KERNEL BOOT COMPLETE _'];lines.forEach((l,i)=>setTimeout(()=>{sl.textContent=lines.slice(0,i+1).join('\n');sndClick()},i*450));
    setTimeout(()=>{sl.remove();overlay(`<h2>OS 커널 부팅 완료!</h2><p>${f<=1?'단 한 번의 단락 없이 완벽한 신호 설계. 하드웨어까지 꿰뚫는 풀스택 개발자!':'스파크에 데여 가며 끝내 시스템을 살려냈다. 믿음직한 디버거!'}</p><div class="rep"><b>부팅 로그</b><br>스위치·게이트 전환 ${toggles}번 · 코어 부팅 ${boots}개<br>단락(0 주입) ${shorts}번 · 감전 ${zaps}번 · 퓨즈 과부하 ${overs}번<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#3af0ff">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},5200)}
  function done(){cleanup();resolve(end)}
  function startGame(){mist=0;clock=0;end=null;punch=0;inv=0;okT=0;winT=0;shorts=zaps=overs=toggles=boots=0;pcd=0;
    NODES.forEach(n=>{if(n.t==='sw')n.val=n.def;if(n.t==='inv'){n.mode=n.dm;const o=n.top.material.map;n.top.material.map=chipTex(n.mode,'#3af0ff');o&&o.dispose()}if(n.t==='core')n.boot=false;if(n.t==='fuse')n.heat=0});
    PADS.forEach(p=>{p.st=0;p.hit=false});fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    P.x=0;P.z=2.6;P.hd=Math.PI;P.vx=P.vz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('스위치로 신호를 켜서 게이트 조건을 맞추고, 코어 입력이 1일 때 K!',4)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  const BASS=[110,110,131,110,147,131,110,98];
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);inv=Math.max(0,inv-dt);punch=Math.max(0,punch-dt*2.2);okT=Math.max(0,okT-dt);gestT=Math.max(0,gestT-dt);pcd=Math.max(0,pcd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.4;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick()}if(count<=0){state='play';P.cn=0;shout('POWER ON',1.2)}}
    if(AC&&(state==='play'||state==='win')){beatT+=dt;if(beatT>=.25){beatT-=.25;const f=BASS[(beatN>>1)%BASS.length];if(beatN%2===0)tone(f,f,.2,'square',.03);else noise(.03,6000,1,'highpass',.012);beatN++}}
    if(state==='play'){clock+=dt;
      evalAll();
      /* 퓨즈 과부하 */
      NODES.forEach(n=>{if(n.t!=='fuse')return;const dn=CORES[n.rg].boot;if(n.v&&!dn){n.heat+=dt;if(n.heat>=2.5){n.heat=0;mist++;overs++;sndZap();sndErr();shake=.45;fadeDmg=.5;flashA=.35;resetRegion(n.rg);say('퓨즈 과부하! 이 구역 스위치가 초기화됐어요 (실수 +1)',2.6);spk(n.x,.6,n.z,26,[0xff4a1a,0xffd447,0xffffff],5);floatT('펑!','#ff8a4a',n.x,2,n.z,1.8)}}else n.heat=Math.max(0,n.heat-dt*2)});
      const ov=NODES.find(n=>n.t==='fuse'&&n.heat>0&&n.v);if(ov){warnT-=dt;if(warnT<=0){warnT=.3;sndWarn()}}
      /* 스파크 */
      const act=3+booted();
      sparks.forEach((s,i)=>{s.on=i<act;s.g.visible=s.on;if(!s.on)return;const L=hyp(s.b[0]-s.a[0],s.b[1]-s.a[1]);s.u+=s.dir*s.sp*dt/L;if(s.u>1){s.u=1;s.dir=-1}if(s.u<0){s.u=0;s.dir=1}
        const x=s.a[0]+(s.b[0]-s.a[0])*s.u,z=s.a[1]+(s.b[1]-s.a[1])*s.u;s.g.position.set(x,.45+Math.abs(Math.sin(clock*9+i))*.15,z);s.gl.scale.setScalar(1.8+Math.random()*.8);if(Math.random()<dt*14)spk(x,.4,z,1,[0xffb03a,0xffffff],1.5,4);
        if(hyp(P.x-x,P.z-z)<PR+.4){hurt('과전류 스파크에 감전됐어요',x,z)}});
      /* 쇼트 패드 */
      PADS.forEach(p=>{const ph=(clock+p.ph*p.per)%p.per;const st=ph<2.5?0:ph<3.4?1:2;if(st===2&&p.st!==2){sndZap();spk(p.x,.3,p.z,10,[0xff4a1a,0xffffff,0xffd447],3,3);p.hit=false}p.st=st;
        if(st===2&&!p.hit&&hyp(P.x-p.x,P.z-p.z)<1.05+PR*.4){p.hit=true;hurt('쇼트 패드에서 감전됐어요',p.x,p.z,'쇼트!')}})}
    else if(state==='win'){winT+=dt;if(Math.floor(winT*4)!==Math.floor((winT-dt)*4)&&winT<5)spk(rnd(-6,6),3,rnd(-4,4),8,[0x3ae08a,0x3af0ff,0xffffff],2,3)}
    stepMove(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepMove(dt){const [ix,iz,L2]=state==='play'?inDir():[0,0,0];P.stun=Math.max(0,P.stun-dt);const m=P.stun>0?0:5.4;
    P.vx+=(ix*m-P.vx)*Math.min(1,dt*10);P.vz+=(iz*m-P.vz)*Math.min(1,dt*10);
    if(L2>.15&&m>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp2(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;P.x=clamp2(P.x,-BX0,BX0);P.z=clamp2(P.z,-BZ0,BZ0);
    const solid=NODES.map(n=>({x:n.x,z:n.z,r:n.r})).concat([{x:0,z:-.6,r:1.9}]);
    solid.forEach(o=>{const dx=P.x-o.x,dz=P.z-o.z,d=hyp(dx,dz),mn=o.r+PR;if(d<mn&&d>1e-4){P.x=o.x+dx/d*mn;P.z=o.z+dz/d*mn}})}

  /* ---- 그리기 ---- */
  const ON=0x3af0ff,OFF=0x5a3a18;
  function draw(){
    const t=performance.now()/1000;
    meP.g.position.set(P.x,0,P.z);meP.g.rotation.y=P.hd;pShadow.position.set(P.x,.04,P.z);
    meP.g.visible=!(inv>0&&Math.floor(t*12)%2===0);
    const mv=spd()>.5;if(state==='win'||okT>0)pose(meP,'cheers',t*6);else if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,'wave',t*9);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    if(state!=='play'&&state!=='win')evalAll();
    WIRES.forEach(w=>{const on=w.src.v===1;w.mat.color.setHex(on?ON:OFF);w.dots.forEach((d,k)=>{d.visible=on;if(!on)return;let s=((t*1.6+k/3)%1)*w.L;for(const g of w.segs){if(s<=g.l){const u=s/g.l;d.position.set(g.x0+(g.x1-g.x0)*u,.12,g.z0+(g.z1-g.z0)*u);break}s-=g.l}})});
    NODES.forEach(n=>{
      if(n.led)n.led.material.color.setHex(n.v?0x3aff8a:0x330a0a);
      if(n.t==='sw'){n.lev.rotation.x=n.val?-.55:.55;setLab(n.lb,n.nm+' : '+n.val,n.val?'#3af0ff':'#c8c8d0')}
      else if(n.t==='clk'){setLab(n.lb,'CLK : '+n.v,n.v?'#3af0ff':'#7a9ab0')}
      else if(n.t==='inv'){n.sel.material.opacity=.35+.35*Math.sin(t*5)}
      else if(n.t==='fuse'){const h=n.heat/2.5;n.fil.material.color.setRGB(.4+h*.6,.35+h*.2,.25*(1-h));n.gl.material.opacity=h>0?.4+.5*h*Math.abs(Math.sin(t*14)):0;setLab(n.lb,h>0?'⚠ 과부하 '+(2.5-n.heat).toFixed(1)+'s':'퓨즈',h>0?'#ff5a3a':'#ffb08a')}
      else if(n.t==='core'){const st=n.boot?2:n.v?1:0;const col=st===2?0x3ae08a:st===1?0xffd447:0xff3a2a;n.ring.material.color.setHex(col);n.ring.material.opacity=st===2?.85:st===1?.5+.45*Math.abs(Math.sin(t*8)):.3+.15*Math.sin(t*2);n.gl.material.color.setHex(col);n.gl.material.opacity=st===2?.7:st===1?.5+.3*Math.sin(t*8):0;
        setLab(n.lb,st===2?'0x01 ACTIVE':st===1?'입력 1 — K로 주입!':'잠김 · 입력 0',st===2?'#8affb0':st===1?'#ffe27a':'#ff8a7a')}});
    CORES.forEach((c,i)=>BUS[i].color.setHex(c.boot?(Math.sin(t*6-i)>0?0x8affb0:0x3ae08a):0x2a3a3a));
    const b=booted();kGlow.material.opacity=b>=4?.6+.4*Math.sin(t*6):b*.12;
    PADS.forEach(p=>{p.m.material.opacity=p.st===0?.22:p.st===1?.5+.5*Math.abs(Math.sin(t*16)):.9;p.zf.material.opacity=p.st===2?.45+.3*Math.random():p.st===1?.12:0});
    /* HUD */
    hpE.textContent='부팅 코어 '+b+' / 4';rtE.textContent='실수 '+mist;
    midE.innerHTML=`<span>스위치 켜기 → 게이트 조건 맞추기 → 코어에 주입</span><small>코어가 노랗게 빛날 때(입력 1) K · 빨간 스파크·⚡ 패드 피하기</small>`;
    CORES.forEach((c,i)=>{const e=crD[i];const cl=c.boot?'on':c.v?'rd':'';if(e.className!==cl)e.className=cl;const tx=['①','②','③','④'][i]+' '+c.nm+' — '+(c.boot?'ACTIVE ✔':c.v?'입력 1 · 주입 가능!':'입력 0');if(e.textContent!==tx)e.textContent=tx});
    const al=[];if(state==='play'){NODES.forEach(n=>{if(n.t==='fuse'&&n.heat>0&&n.v){const ins=n.ins.map(id=>N[id].nm).join('·');al.push('⚡ 과부하! '+ins+' 동시에 1 — '+(2.5-n.heat).toFixed(1)+'초 안에 하나 끄기')}});
      if(PADS.some(p=>p.st===1&&hyp(P.x-p.x,P.z-p.z)<2))al.push('⚡ 쇼트 패드 방전 임박 — 벗어나요')}
    alertE.textContent=al.slice(0,2).join('\n');alertE.classList.toggle('on',al.length>0);
    let pr='';if(state==='play'){const n=nearNode();if(n){if(n.t==='sw')pr='K : '+n.nm+' 스위치 '+n.val+' → '+(n.val^1);else if(n.t==='inv')pr='K : 게이트 전환 ('+n.mode+' → '+(n.mode==='NOT'?'BUF':'NOT')+')';else if(n.t==='core')pr=n.boot?n.nm+' 부팅 완료':n.v?'K : 신호 주입! ('+n.nm+' 입력 1)':n.nm+' 입력 0 — 아직 주입하면 단락!'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,10,20,.55) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}
    const cx=clamp2(P.x*.62,-8.5,8.5),cz=clamp2(P.z*.5,-4.5,4.5);cam.position.set(sx+cx,17-punch*1.2+sy,cz+11.6-punch*.8);cam.lookAt(cx,0,cz+.2);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[개발자 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__lgDbg={P,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),N,NODES,CORES,PADS,sparks,nearNode,
    get state(){return state},get mist(){return mist},get clock(){return clock},set inv(v){inv=v},
    get stats(){return{shorts,zaps,overs,toggles,boots}}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#0f4a32"/><g stroke="#6a4a22" stroke-width="8" fill="none"><path d="M90 160 H260 V250 H330"/><path d="M90 360 H260 V290 H330"/></g><g stroke="#3af0ff" stroke-width="8" fill="none"><path d="M90 160 H260 V250 H330"/><path d="M470 270 H580 V300 H640"/></g><rect x="330" y="220" width="140" height="100" rx="8" fill="#16181c"/><text x="400" y="285" fill="#fff" font-family="monospace" font-weight="bold" font-size="44" text-anchor="middle">AND</text><rect x="640" y="230" width="120" height="140" rx="10" fill="#1a1e24" stroke="#ffd447" stroke-width="6"/><text x="700" y="310" fill="#ffd447" font-family="monospace" font-weight="bold" font-size="28" text-anchor="middle">CPU</text><circle cx="90" cy="160" r="22" fill="#3aff8a"/><circle cx="90" cy="360" r="22" fill="#552222"/><circle cx="560" cy="450" r="16" fill="#ff5a2a"/></svg></div><div class="ic" style="--a:#3af0ff;--b:#3ae08a"><div class="ihd"><span class="tag">논리 게이트 · 신호 라우팅</span><h2>개발자 게임</h2></div><p class="lead">스위치로 신호를 흘려 꺼진 <b>코어 4개</b>를 부팅하라!</p><ul class="rl"><li><i>1</i><span><b>스위치</b> 앞에서 <b>K</b> = 0/1 전환. 빛나는 선이 1이에요. <b>AND</b>는 둘 다 1, <b>OR</b>는 하나만 1이어도 통과</span></li><li><i>2</i><span>코어가 <b>노랗게 빛날 때(입력 1) K</b> = 부팅! 깜빡이는 <b>CLK</b>는 켜진 순간을 노려요</span></li><li class="w"><i>!</i><span>입력 0에서 주입하면 단락, <b>퓨즈</b>가 달아오르면 스위치 하나 끄기. 빨간 스파크·⚡ 패드는 피하세요</span></li></ul></div>`,'▶ 전원 켜기',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_dev={title:'개발자 게임',run};
})();
