/* ===== ✂️ 미용사 게임 — 거울 속 반전 커트: 좌우 대칭 쉐이핑 & 과컷 방지 (직업별 미니게임 · 미용사 3→4단계) =====
 * 3D 헤어 살롱(호텔식 전구 거울 · 대리석 선반 · 회전 의자). 주인공은 인생 마을 캐릭터(생김새 그대로)가 미용사가 된다.
 * W A S D : 의자 둘레를 돌며 손님 머리의 한 구역(섹터)을 마주 본다. 염색약 방울(착지 표시)·샴푸 거품(미끄럼)을 피한다.
 * K 탭   : 가이드 빛(바닥의 황금 부채꼴) 안에서 마주 본 구역을 한 번 싹둑 — 점선 목표 길이보다 길 때만! 이미 목표면 과컷(실수).
 * K 길게 : 빗질·드라이 — 삐져나온 잔머리·쏠림을 정돈한다.
 * 과컷은 되돌릴 수 없다 → 반대쪽 목표도 같이 짧아져 좌우 대칭을 맞춰야 한다. 4명의 손님 스타일을 완성하면 클리어. 시간 제한 없음, 점프 키 없음.
 * 실수 = 과컷 · 염색약 방울 피격. 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const N=16,DA=Math.PI*2/N,STEP=.16,HY=1.95,RMIN=2.75,TR=.42;
const X0=-7.6,X1=7.6,Z0=-3.7,Z1=6.3;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgHr{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgHr canvas.main{display:block;width:100%;height:100%}
#mgHr .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgHr .hud b{font-size:20px;white-space:nowrap}
#mgHr .hud .mid{text-align:center;font-size:17px}
#mgHr .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgHr .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgHr .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgHr .bar.f i{background:#7ed957}


#mgHr .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgHr .msg.on{opacity:1}
#mgHr .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgHr .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgHr .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgHr .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgHr .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgHr .ov b{font-weight:800;color:#fff3b0}
#mgHr .ov .keys{font-size:15px;color:#ffe9a8}
#mgHr .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgHr .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgHr .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgHr .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgHr .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgHr .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgHr .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgHr .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgHr .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgHr .ic ul.rl li.w{border-left-color:#ff5a48}
#mgHr .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgHr .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgHr .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgHr .ov{padding:20px 16px 44px}#mgHr .ic{gap:10px;padding:26px 22px 22px}#mgHr .ic h2{font-size:34px}#mgHr .ic p.lead{font-size:18px;line-height:1.4}#mgHr .ic ul.rl{gap:6px}#mgHr .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgHr .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgHr .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgHr .ic h2{font-size:36px}#mgHr .ic ul.rl li{font-size:16px}}
#mgHr .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgHr .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgHr .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgHr .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgHr .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgHr .bar{height:5px;margin-top:2px}#mgHr .hud b{font-size:16px}}
@media (pointer:coarse){#mgHr .stick{display:block}#mgHr .btn{display:flex}}







#mgHr canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgHr .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHr .radio.on{opacity:1}
#mgHr .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgHr .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgHr .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgHr .radio{top:36px;font-size:11.5px}#mgHr canvas.map{top:34px;width:90px;height:58px}#mgHr .hud b{font-size:16px}}

#mgHr .ov{background:rgba(6,10,6,.94)}
#mgHr .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgHr .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgHr .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgHr .ic ul.rl li b{color:#ffe27a}
#mgHr .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgHr .ic p.lead{font-size:20px}#mgHr .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgHr .ic ul.rl li{font-size:16px}}
#mgHr canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgHr .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgHr .fade.on{opacity:.85}
#mgHr .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgHr .bigmsg.on{opacity:1;transform:scale(1)}
#mgHr .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgHr .gauge.on{display:block}
#mgHr .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgHr .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgHr .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgHr .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgHr .msg{font-size:28px;color:#fff}
#mgHr .hud b{font-size:22px}
@media (max-width:600px){#mgHr .bigmsg{font-size:44px}}
`;
const CSS2=`#mgHr .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgHr .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffd6e6;overflow:hidden;position:relative}#mgHr .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e0488a,#ffc0d8);text-decoration:none}
#mgHr .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff0f6}
#mgHr .flashw{position:absolute;inset:0;background:#fff3f8;opacity:0;pointer-events:none}
#mgHr .chip{position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:94vw}
#mgHr .chip span{padding:4px 12px;border-radius:14px;background:#2a1020dd;color:#fff0f6;border:2px solid #ff9ac666}#mgHr .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgHr .chip span.ok{border-color:#ffd447;color:#ffe27a}
#mgHr .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff0f6;background:#2a1020;border:2px solid #ff9ac6;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgHr .rep b{color:#ffc0d8}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const r4=v=>Math.round(v*1e4)/1e4;
const yEnd=R=>2.02-(R-.55)*.5;
const STY=[
 {n:'칼단발 보브',sub:'턱선에 맞춰 일자로 똑바로',T:t=>1.40,col:0x5b3420,cape:0x2b2b3a,mean:.8,flyI:15,foam:0,dyeI:6.5,dyeN:1,win:0},
 {n:'레이어드 미디엄',sub:'앞은 짧게 · 뒤는 길게 층 내기',T:t=>1.55+.2*Math.cos(t),col:0xc89a42,cape:0x8a3a5a,mean:1.0,flyI:13,foam:1,dyeI:5.6,dyeN:1,win:1},
 {n:'시스루 뱅 숏컷',sub:'짧은 앞머리 라인이 포인트',T:t=>1.30-.34*Math.exp(-Math.pow((t-Math.PI)/.62,2)),col:0x1d1612,cape:0x2f5a7a,mean:1.2,flyI:11,foam:1,dyeI:4.8,dyeN:1,win:2},
 {n:'롱 웨이브 사이드뱅',sub:'길이는 길게, 얼굴선은 가볍게',T:t=>1.82+.18*Math.cos(t)-.16*Math.exp(-Math.pow((t-Math.PI)/.55,2)),col:0xd0508c,cape:0x3a3a3a,mean:1.4,flyI:9.5,foam:2,dyeI:4.2,dyeN:2,win:3}
];
const DYE=[0xe0409a,0x4a7aff,0xff8a2a,0x8a4aff];
const angD=(a,b)=>{let d=(a-b)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
function winCenters(k,t){if(k===0)return[[.55*t,3.6]];if(k===1){const f=Math.PI/2*(1-Math.cos(.7*t));return[[f,2.8],[-f,2.8]]}if(k===2){const a=.8*t;return[[a,2.5],[a+Math.PI,2.5]]}const b=.95*t+.3*Math.sin(.7*t);return[[b,2.3],[-b,2.3]]}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgHrCss')){const s=document.createElement('style');s.id='mgHrCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgHr';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a1c22);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xfff4ee,0x8a7280,.78);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0e0,.62);sun.position.set(-8,16,8);scene.add(sun);
  const warm=new THREE.PointLight(0xffd8a8,.55,18);warm.position.set(0,4.6,-3.4);scene.add(warm);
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
  const sndSnip=()=>{noise(.07,6200,2,'highpass',.3);tone(2600,1900,.06,'triangle',.1);tone(3100,2300,.05,'triangle',.08,.075);noise(.05,5200,2,'highpass',.22)};
  const sndWhiff=()=>{noise(.09,3000,1.5,'bandpass',.12,1500)};
  const sndGood=()=>{tone(1320,1760,.12,'sine',.1)};
  const sndOver=()=>{tone(260,70,.4,'sawtooth',.22);tone(277,74,.4,'square',.07);noise(.25,900,1,'lowpass',.25)};
  const sndComb=()=>{noise(.8,500,.8,'lowpass',.2,2400);noise(.8,3200,1.2,'bandpass',.06,6500);tone(220,330,.5,'sine',.04)};
  const sndHit=()=>{tone(180,60,.3,'sawtooth',.22);noise(.22,500,1,'lowpass',.3)};
  const sndDrip=()=>{tone(1100,220,.5,'sine',.07)};
  const sndSplat=()=>{noise(.18,900,1.2,'bandpass',.22,300)};
  const sndSlip=()=>{noise(.3,2400,1.5,'bandpass',.1,500)};
  const sndWarn=()=>{tone(300,300,.16,'square',.08);tone(300,300,.16,'square',.08,.22)};
  const sndHappy=()=>{[784,988,1175,1568].forEach((f,i)=>tone(f,f,.9,'sine',.13,i*.11));for(let i=0;i<9;i++)setTimeout(()=>noise(.12,rnd(1500,3500),1,'bandpass',.12),700+i*140)};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*130))};
  const CH=[[174.6,220,261.6,329.6],[164.8,196,246.9,293.7],[146.8,174.6,220,261.6],[196,246.9,293.7,349.2]];let bgT=0,bgB=0;
  function bgm(dt){if(!AC||state==='ready'||state==='win')return;bgT-=dt;if(bgT<=0){bgT=.6;const ch=CH[Math.floor(bgB/4)%4],n=ch[bgB%4];tone(n*2,n*2,.55,'triangle',.034);if(bgB%4===0)tone(ch[0]/2,ch[0]/2,1.3,'sine',.07);if(bgB%2===1)noise(.03,8000,1,'highpass',.025);bgB++}}

  /* ---- 살롱 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#b9a596':'#efe6da';g.fillRect(x*64,y*64,64,64)}g.strokeStyle='rgba(80,60,50,.35)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(2.1,1.6);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(24,18),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,1);scene.add(floor);
  const wallM=M(0xdcc6b8),wood=M(0x6b4630),woodL=M(0x8a6044),brass=M(0xc29b4e),marble=M(0xece8e2);
  BX(26,6,.3,wallM,0,3,-7.05);BX(.3,6,18,M(0xd6bfb0),-11.4,3,1);BX(.3,6,18,M(0xd6bfb0),11.4,3,1);
  BX(26,1.3,.36,wood,0,.65,-6.88);BX(.34,1.3,18,wood,-11.25,.65,1);BX(.34,1.3,18,wood,11.25,.65,1);BX(26,.12,.4,brass,0,1.34,-6.86);
  for(let i=0;i<11;i++)BX(.05,5,.05,M(0xcdb3a4),-10+i*2,3.5,-6.88);
  /* 전구 거울 */
  const mirC=document.createElement('canvas');mirC.width=768;mirC.height=284;const mirT=new THREE.CanvasTexture(mirC);
  BX(9,3.6,.16,brass,0,2.95,-6.78);const mir=new THREE.Mesh(new THREE.PlaneGeometry(8.5,3.15),MB(0xffffff,{map:mirT}));mir.position.set(0,2.95,-6.68);scene.add(mir);
  const bulbs=[];for(let i=0;i<17;i++){bulbs.push(SP(.085,MB(0xfff1b8),-4.2+i*.525,4.62,-6.62));bulbs.push(SP(.085,MB(0xfff1b8),-4.2+i*.525,1.27,-6.62))}for(let i=0;i<6;i++){bulbs.push(SP(.085,MB(0xfff1b8),-4.4,1.6+i*.55,-6.62));bulbs.push(SP(.085,MB(0xfff1b8),4.4,1.6+i*.55,-6.62))}
  const bulbGl=new THREE.Mesh(new THREE.PlaneGeometry(9.4,4.2),MA(0xfff0c8,.08));bulbGl.position.set(0,2.95,-6.55);scene.add(bulbGl);
  /* 선반 카운터 */
  BX(9.4,1.15,.9,wood,0,.58,-6.25);BX(9.6,.08,1.04,marble,0,1.19,-6.25);
  [-3.3,-1.1,1.1,3.3].forEach(x=>{BX(1.9,.9,.04,woodL,x,.58,-5.8)});
  const BC=[0xe05a8a,0x4aa0d8,0xf0c040,0x6ac08a,0xb070e0,0xf08a4a];for(let i=0;i<14;i++){const c=BC[i%6];CY(.11,.13,.38+(i%3)*.08,M(c),-4.2+i*.4+(i>6?.5:0),1.42,-6.5,scene,10);CY(.05,.05,.1,M(0xe8e8e8),-4.2+i*.4+(i>6?.5:0),1.68+(i%3)*.04,-6.5,scene,8)}
  for(let k=0;k<2;k++){const dx=-2.2+k*4.4;BX(.55,.3,.3,M(0x3a3a44),dx,1.38,-6.0);CY(.1,.1,.55,M(0x3a3a44),dx+.1,1.45,-5.78,scene,8).rotation.x=Math.PI/2}
  CY(.18,.14,.3,M(0xd8c0a8),1.0,1.4,-6.05,scene,12);for(let i=0;i<5;i++)BX(.03,.3,.03,M(0x2a2a2a),.92+i*.04,1.62,-6.05);
  CY(.2,.16,.26,M(0xb87a5a),3.7,1.38,-6.0,scene,10);for(let i=0;i<7;i++){const s=SP(.16,M(0x4a9a5a),3.7+rnd(-.2,.2),1.65+rnd(0,.3),-6.0+rnd(-.1,.1));s.scale.set(1,1.3,1)}
  /* 좌석 */
  const leather=M(0x7a1f2b),chrome=M(0xd8dce2);
  function mkChair(g,col){const b=CY(.9,1,.14,chrome,0,.07,0,g,24);CY(.14,.14,.6,chrome,0,.42,0,g,10);BX(1.3,.3,1.2,col,0,.78,0,g);BX(1.25,.9,.28,col,0,1.25,.62,g);BX(.2,.1,1,M(0x333333),-.75,1.0,0,g);BX(.2,.1,1,M(0x333333),.75,1.0,0,g);BX(.2,.4,.12,chrome,-.75,.88,-.35,g);BX(.2,.4,.12,chrome,.75,.88,-.35,g);const ft=BX(1.1,.08,.5,chrome,0,.34,-.95,g);ft.rotation.x=.25;BX(1.1,.28,.12,col,0,.5,-.78,g)}
  [-6.1,6.1].forEach(x=>{const g=new THREE.Group();g.position.set(x,0,-5.1);scene.add(g);mkChair(g,M(0x3a2a2e))});
  /* 러그 */
  const rug=new THREE.Mesh(new THREE.CircleGeometry(3.5,56),M(0x4a2a4a));rug.rotation.x=-Math.PI/2;rug.position.y=.025;scene.add(rug);
  [[3.3,3.42,0xe0b860],[2.6,2.66,0xe0b860],[3.0,3.05,0xe8a0c0]].forEach(r=>{const m=new THREE.Mesh(new THREE.RingGeometry(r[0],r[1],64),MB(r[2]));m.rotation.x=-Math.PI/2;m.position.y=.03;scene.add(m)});
  /* 대기석 · 샴푸대 · 카트 */
  {BX(2.4,.5,1.0,M(0x8a5a6a),-9.2,.3,3.2);BX(2.4,.7,.3,M(0x8a5a6a),-9.7,.8,3.2).rotation.y=0;BX(.3,.6,1.0,M(0x7a4a5a),-8.1,.55,3.2);BX(.3,.6,1.0,M(0x7a4a5a),-10.3,.55,3.2);BX(.9,.1,1.4,woodL,-7.4,.45,3.2);BX(.5,.04,.4,M(0xf0e8e0),-7.4,.52,3.2);
   BX(1.6,.9,1.3,marble,9.2,.45,-2.2);CY(.5,.4,.3,M(0xf4f4f4),9.2,1.0,-2.2,scene,20);CY(.1,.1,.55,chrome,8.7,1.25,-2.2,scene,8);
   BX(1.0,.9,.9,M(0x7a7a84),9.2,.45,-.4);
   BX(1.0,.06,1.0,chrome,4.5,.9,-2.6);BX(.06,.9,.06,chrome,4.05,.45,-3.05);BX(.06,.9,.06,chrome,4.95,.45,-3.05);BX(.06,.9,.06,chrome,4.05,.45,-2.15);BX(.06,.9,.06,chrome,4.95,.45,-2.15);BX(1.0,.04,1.0,chrome,4.5,.35,-2.6);
   [[4.2,0xe05a8a],[4.5,0x4aa0d8],[4.8,0xf0c040]].forEach(a=>CY(.07,.08,.28,M(a[1]),a[0],1.08,-2.6,scene,8));BX(.5,.06,.18,M(0x3a3a44),4.5,.96,-2.4);
   for(let i=0;i<4;i++)BX(.8,.2,.55,M(0xfaf6f0),8.6+(i%2)*.3,.12+i*.2,1.4);
   for(let k=0;k<2;k++){CY(.36,.3,.5,M(0xb87a5a),-10.5,.25,-3+k*8.2,scene,12);for(let i=0;i<9;i++){const s=SP(.26,M(i%2?0x4a9a5a:0x3a8a4a),-10.5+rnd(-.3,.3),.8+rnd(0,.7),-3+k*8.2+rnd(-.3,.3));s.scale.set(1,1.2,1)}}
   for(let i=0;i<3;i++)BX(.12,.06,2.2,woodL,-11.1,1.7+i*.7,-1);for(let i=0;i<24;i++)CY(.09,.11,.3,M(BC[i%6]),-11.0,1.9+(i%3)*.7,-2+(Math.floor(i/3))*.28,scene,8);
   [-6.5,6.5].forEach(x=>{CY(.01,.01,3,MB(0x888888),x,4.5,-1,scene,4);SP(.38,MB(0xfff0c8),x,3,-1)})}

  /* ---- 손님 ---- */
  const chairG=new THREE.Group();scene.add(chairG);mkChair(chairG,leather);
  const capeM=M(0x2b2b3a,{side:THREE.DoubleSide});const cape=new THREE.Mesh(new THREE.CylinderGeometry(.62,1.55,1.18,32,1,true),capeM);cape.position.y=.95;chairG.add(cape);const capeTop=new THREE.Mesh(new THREE.CircleGeometry(.62,24),capeM);capeTop.rotation.x=-Math.PI/2;capeTop.position.y=1.54;chairG.add(capeTop);
  CY(.2,.22,.3,M(0xf2c9a8),0,1.6,0,chairG,12);
  const faceC=document.createElement('canvas');faceC.width=512;faceC.height=256;const faceT=new THREE.CanvasTexture(faceC);
  function drawFace(g,mood){g.fillStyle='#f4cfb2';g.fillRect(0,0,512,256);const cx=384;g.lineCap='round';
    if(mood==='happy'){g.strokeStyle='#3a2420';g.lineWidth=8;[-40,40].forEach(o=>{g.beginPath();g.arc(cx+o,132,15,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.fillStyle='rgba(255,120,150,.45)';[-62,62].forEach(o=>{g.beginPath();g.ellipse(cx+o,158,15,9,0,0,7);g.fill()});g.fillStyle='#b8404a';g.beginPath();g.arc(cx,166,22,0,Math.PI);g.fill()}
    else if(mood==='worry'){g.fillStyle='#2a1a16';[-38,38].forEach(o=>{g.beginPath();g.ellipse(cx+o,128,10,13,0,0,7);g.fill()});g.fillStyle='#fff';[-38,38].forEach(o=>{g.beginPath();g.arc(cx+o+3,124,4,0,7);g.fill()});g.strokeStyle='#3a2420';g.lineWidth=6;g.beginPath();g.moveTo(cx-56,100);g.lineTo(cx-24,108);g.moveTo(cx+56,100);g.lineTo(cx+24,108);g.stroke();g.beginPath();g.moveTo(cx-18,172);g.quadraticCurveTo(cx,160,cx+18,172);g.stroke();g.fillStyle='#8ad0ff';g.beginPath();g.ellipse(cx+70,112,6,10,0,0,7);g.fill()}
    else{g.fillStyle='#2a1a16';[-38,38].forEach(o=>{g.beginPath();g.ellipse(cx+o,128,10,13,0,0,7);g.fill()});g.fillStyle='#fff';[-38,38].forEach(o=>{g.beginPath();g.arc(cx+o+3,124,4,0,7);g.fill()});g.strokeStyle='#4a2c24';g.lineWidth=5;g.beginPath();g.moveTo(cx-54,104);g.lineTo(cx-24,102);g.moveTo(cx+54,104);g.lineTo(cx+24,102);g.stroke();g.strokeStyle='#b8404a';g.lineWidth=6;g.beginPath();g.moveTo(cx-16,168);g.quadraticCurveTo(cx,178,cx+16,168);g.stroke();g.fillStyle='rgba(255,140,150,.3)';[-62,62].forEach(o=>{g.beginPath();g.ellipse(cx+o,150,13,8,0,0,7);g.fill()})}
    faceT.needsUpdate=true}
  let mood='calm',moodT=0;
  const head=new THREE.Mesh(new THREE.SphereGeometry(.5,28,20),M(0xffffff,{map:faceT}));head.position.y=HY;chairG.add(head);
  [-.5,.5].forEach(x=>SP(.09,M(0xf0c4a2),x,HY-.02,0,chairG));
  const strT=canvasTex(256,128,(g,w,h)=>{g.fillStyle='#d8d8d8';g.fillRect(0,0,w,h);for(let i=0;i<110;i++){const v=150+Math.random()*105|0;g.strokeStyle='rgb('+v+','+v+','+v+')';g.lineWidth=1+Math.random()*2.2;const x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+rnd(-5,5),h*.5,x+rnd(-4,4),h);g.stroke()}const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,.4)');gr.addColorStop(.3,'rgba(255,255,255,.35)');gr.addColorStop(.42,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=gr;g.fillRect(0,0,w,h)});strT.wrapS=strT.wrapT=THREE.RepeatWrapping;
  const hairM=M(0x5b3420,{map:strT,side:THREE.DoubleSide});
  const HM=96,HK=8;const hg=new THREE.BufferGeometry();const hpos=new Float32Array((HM+1)*(HK+1)*3),huv=new Float32Array((HM+1)*(HK+1)*2),hidx=[];
  for(let j=0;j<=HM;j++)for(let k=0;k<=HK;k++){const q=j*(HK+1)+k;huv[q*2]=j/HM*12;huv[q*2+1]=k/HK;if(j<HM&&k<HK){const a=q,b=q+1,c=q+HK+1,d=q+HK+2;hidx.push(a,b,c,b,d,c)}}
  hg.setAttribute('position',new THREE.BufferAttribute(hpos,3));hg.setAttribute('uv',new THREE.BufferAttribute(huv,2));hg.setIndex(hidx);
  const hairMesh=new THREE.Mesh(hg,hairM);hairMesh.frustumCulled=false;chairG.add(hairMesh);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(.57,30,18,0,Math.PI*2,0,1.25),hairM);cap.position.y=HY;cap.scale.set(1,.95,1);chairG.add(cap);
  /* 헤어 데이터 */
  const C=new Array(N).fill(1.4),T=new Array(N).fill(1.4),FLY=new Array(N).fill(null);let E0=1,hairDirty=true;
  const Vv=new Array(N).fill(1.4);
  function sectV(){for(let i=0;i<N;i++)Vv[i]=C[i]+(FLY[i]?.14:0)}
  function Rat(th){const f=th/DA,i=Math.floor(f),u=f-i,a=Vv[((i%N)+N)%N],b=Vv[(((i+1)%N)+N)%N],s=u*u*(3-2*u);return a+(b-a)*s}
  function Tat(th){const f=th/DA,i=Math.floor(f),u=f-i,a=T[((i%N)+N)%N],b=T[(((i+1)%N)+N)%N],s=u*u*(3-2*u);return a+(b-a)*s}
  function buildHair(){sectV();for(let j=0;j<=HM;j++){const th=j/HM*Math.PI*2,R=Rat(th),s=Math.sin(th),c=Math.cos(th),ye=yEnd(R);for(let k=0;k<=HK;k++){const t=k/HK,r=.55+(R-.55)*(1-Math.pow(1-t,3)),y=2.12-(2.12-ye)*Math.pow(t,1.05),q=(j*(HK+1)+k)*3;hpos[q]=r*s;hpos[q+1]=y;hpos[q+2]=r*c}}hg.attributes.position.needsUpdate=true;hg.computeVertexNormals();hairDirty=false}
  /* 가이드 점선(구슬) */
  const BEAD=[];for(let j=0;j<64;j++){const m=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),new THREE.MeshBasicMaterial({color:0xffd447,depthTest:false,transparent:true}));m.renderOrder=7;scene.add(m);BEAD.push(m)}
  /* 가이드 빛(바닥 부채꼴) */
  const WG=[];[0,1].forEach(()=>{const g=new THREE.Group();scene.add(g);g.position.y=.07;g.visible=false;WG.push({g,m:null})});
  function setWins(k){WG.forEach((w,i)=>{if(w.m){w.g.remove(w.m);w.m.geometry.dispose();w.m=null}});const cs=winCenters(k,0);cs.forEach((c,i)=>{const hw=c[1]*DA;const gm=new THREE.Mesh(new THREE.RingGeometry(1.3,3.7,28,1,-hw,hw*2),MA(i?0xff9ac6:0xffd447,.34));gm.rotation.x=-Math.PI/2;WG[i].g.add(gm);WG[i].m=gm;WG[i].g.visible=true;const e1=new THREE.Mesh(new THREE.RingGeometry(3.6,3.75,28,1,-hw,hw*2),MA(i?0xffc0d8:0xfff0a0,.8));e1.rotation.x=-Math.PI/2;gm.add(e1);e1.rotation.x=0;e1.position.z=.0;e1.rotation.z=0});for(let i=cs.length;i<2;i++)WG[i].g.visible=false}
  const wcache=[];function wins(t){const cs=winCenters(stg().win,t);wcache.length=0;cs.forEach(c=>wcache.push(c));return wcache}
  /* 표식 */
  const mark=new THREE.Mesh(new THREE.RingGeometry(.3,.4,28),new THREE.MeshBasicMaterial({color:0xffd447,transparent:true,depthTest:false,side:THREE.DoubleSide}));mark.rotation.x=-Math.PI/2;mark.renderOrder=8;scene.add(mark);
  const combDisc=new THREE.Mesh(new THREE.CircleGeometry(.6,28),MA(0x8ad0ff,.0));combDisc.rotation.x=-Math.PI/2;combDisc.renderOrder=8;scene.add(combDisc);
  const overRing=new THREE.Mesh(new THREE.RingGeometry(.55,.68,32),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:0,depthTest:false,side:THREE.DoubleSide}));overRing.rotation.x=-Math.PI/2;overRing.renderOrder=9;overRing.visible=false;scene.add(overRing);let overT=0;
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=(r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m};

  /* ---- 미용사 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  let meP=person({male,age:Math.max(24,Math.min(44,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.6,1,.4,M(0x3a3a4a),0,.9,0,g);BX(.45,.45,.45,M(0xffdcc0),0,1.65,0,g);meP={g}}else{const hb=new THREE.Box3().setFromObject(meP.g),H=Math.max(1.2,hb.max.y-hb.min.y);meP.g.scale.multiplyScalar(1.95/H)}
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);
  const hand=new THREE.Group();hand.position.set(.34,1.05,.42);tG.add(hand);
  const bl1=BX(.03,.04,.5,MB(0xe8ecf4),-.02,0,.25,hand),bl2=BX(.03,.04,.5,MB(0xc8ccd4),.02,0,.25,hand);BX(.12,.08,.1,MB(0xe0407a),0,0,-.04,hand);
  const tShadow=mkShadow(.8);
  /* 거품 */
  const FOAM=[];function mkFoam(x,z,r){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const d=new THREE.Mesh(new THREE.CircleGeometry(r,28),MB(0xcfe8ff,{transparent:true,opacity:.35}));d.rotation.x=-Math.PI/2;d.position.y=.05;g.add(d);const bs=[];for(let i=0;i<16;i++){const a=rnd(0,6.28),rr=Math.sqrt(Math.random())*r*.92,s=SP(rnd(.14,.3),MB(0xffffff),Math.cos(a)*rr,.16,Math.sin(a)*rr,g);s.userData={ph:rnd(0,6)};bs.push(s)}FOAM.push({x,z,r,g,bs})}
  /* 염색약 */
  const DR=[],SPL=[];
  /* 효과 */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,4),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.2),g:g==null?9:g})}};
  const clip=(x,y,z,n)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.03,.05),new THREE.MeshBasicMaterial({color:hairM.color.getHex(),transparent:true}));m.position.set(x,y,z);m.rotation.y=rnd(0,6);scene.add(m);fx.push({m,vx:rnd(-1,1)*1.6,vy:rnd(.5,2.4),vz:rnd(-1,1)*1.6,life:rnd(.8,1.5),g:5})}};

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
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?74:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:3.6,vx:0,vz:0,hd:Math.PI,stun:0,inF:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,stage=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,hs=0,kcd=0,ckT=0,snips=0,overs=0,dyeHits=0,combs=0,stOver=0,wt=0,flyT=5,dyeT=3,seqT=0,swapDone=false,kHeld=false,kHold=0,spin=0,mirT2=0;
  const stg=()=>STY[Math.min(3,stage)];
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}else if((c==='Enter'||c==='KeyF')&&!e.repeat&&state==='play'){e.preventDefault();finishNow()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK')kup()};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='✂️<br>K';
  const fin=document.createElement('button');fin.textContent='✅ 마무리 (Enter)';fin.style.cssText='position:absolute;left:50%;bottom:78px;transform:translateX(-50%);z-index:6;padding:10px 22px;border-radius:16px;border:3px solid #fff;background:#d6336c;color:#fff;font:800 18px "Noto Sans KR",sans-serif;cursor:pointer;display:none;box-shadow:0 0 18px #ff7ab0;pointer-events:auto';fin.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();finishNow()});wrap.appendChild(fin);
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#3a1028cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a1028cc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#3a1028cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',e=>{e.preventDefault();kup()});kb.addEventListener('pointercancel',()=>kup());kb.addEventListener('pointerleave',()=>kup());
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const BOXES=[[4.0,5.0,-3.1,-2.1]];
  function pushOut(o,r){for(const b of BOXES){const cx=clamp(o.x,b[0],b[1]),cz=clamp(o.z,b[2],b[3]),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else o.z=b[3]+r}}
    const d=hyp(o.x,o.z);if(d<RMIN){if(d>1e-4){o.x=o.x/d*RMIN;o.z=o.z/d*RMIN}else o.z=RMIN}o.x=clamp(o.x,X0+r,X1-r);o.z=clamp(o.z,Z0+r,Z1-r)}
  const spd=()=>hyp(P.vx,P.vz);
  const thOf=(x,z)=>{let t=Math.atan2(x,z);if(t<0)t+=Math.PI*2;return t};
  const fIdx=()=>Math.round(thOf(P.x,P.z)/DA)%N;
  const inFoam=()=>FOAM.some(f=>hyp(P.x-f.x,P.z-f.z)<f.r+.1);
  function inWin(i,t){const th=i*DA;return wins(t==null?wt:t).some(w=>Math.abs(angD(th,w[0]))<=w[1]*DA+.02)}
  const sumE=()=>{let s=0;for(let i=0;i<N;i++)s+=Math.max(0,C[i]-T[i]);return s};
  const flyN=()=>FLY.filter(Boolean).length;
  const secXZ=(i,R)=>[R*Math.sin(i*DA),R*Math.cos(i*DA)];

  /* ---- 규칙 ---- */
  function newCustomer(){const s=stg();hairM.color.setHex(s.col);capeM.color.setHex(s.cape);
    for(let i=0;i<N;i++){const t=i*DA;T[i]=r4(s.T(t))}for(let i=0;i<N;i++){const m=(N-i)%N;if(m>i)T[m]=T[i]}
    let sum=0;for(let i=0;i<N;i++){const k=clamp(Math.round(rnd(0,2*s.mean)),0,3);C[i]=r4(T[i]+k*STEP);sum+=k*STEP}if(sum<.5){C[3]=r4(T[3]+STEP*3);sum+=STEP*3}E0=sum;
    FLY.forEach((f,i)=>{if(f){scene.remove(f);FLY[i]=null}});stOver=0;wt=0;flyT=s.flyI*.7;dyeT=s.dyeI;
    DR.splice(0).forEach(d=>{scene.remove(d.m);scene.remove(d.sh);scene.remove(d.ring)});SPL.splice(0).forEach(p=>scene.remove(p));
    FOAM.splice(0).forEach(f=>scene.remove(f.g));const used=[];for(let k=0;k<s.foam;k++){for(let tr=0;tr<20;tr++){const a=rnd(0,6.28),r=rnd(3.3,4.4),x=Math.cos(a)*r*1.35,z=Math.sin(a)*r;if(x<X0+1.2||x>X1-1.2||z<Z0+1.1||z>Z1-1.1)continue;if(hyp(x-4.5,z+2.6)<1.8)continue;if(used.some(u=>hyp(u[0]-x,u[1]-z)<2.8)||hyp(x-P.x,z-P.z)<1.8)continue;used.push([x,z]);mkFoam(x,z,1.1);break}}
    setWins(s.win);mood='calm';moodT=0;drawFace(faceC.getContext('2d'),'calm');hairDirty=true;mirT2=0}
  function addFly(i){if(FLY[i])return;if(flyN()>=3)return;const g=new THREE.Group();const R=C[i],[x,z]=secXZ(i,R+.12);g.position.set(x,yEnd(R)+.05,z);const col=0xfff0d0;for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.025,.55,4),MB(col));c.position.set(rnd(-.12,.12),.28,rnd(-.12,.12));c.rotation.z=rnd(-.7,.7);c.rotation.x=rnd(-.7,.7);g.add(c)}const gl=new THREE.Mesh(new THREE.CircleGeometry(.34,18),MA(0xfff2b0,.55));gl.rotation.x=-Math.PI/2;gl.position.y=.02;g.add(gl);scene.add(g);FLY[i]=g;hairDirty=true}
  function overcut(i){C[i]=r4(C[i]-STEP);T[i]=C[i];const m=(N-i)%N;if(m!==i){T[m]=r4(Math.min(T[m],C[i]));E0+=STEP}mist++;overs++;stOver++;hairDirty=true;overT=1.2;const [x,z]=secXZ(i,C[i]+.1);overRing.position.set(x,yEnd(C[i])+.1,z);overRing.visible=true;fadeDmg=.5;shake=.3;hs=.12;sndOver();mood='worry';moodT=2.2;drawFace(faceC.getContext('2d'),'worry');mirT2=0;
    say('앗, 과컷! 되돌릴 수 없어요'+(m!==i?' — 반대쪽도 같은 길이로 맞춰야 해요 (실수 +1)':' (실수 +1)'),2.4);
    if(stOver>=6){state='swap';swapDone=false;seqT=0;spin=0;shout('😭 너무 짧아졌어요! 새 손님으로…',2.2);sndWarn()}}
  function snip(){if(state!=='play'||kcd>0)return;kcd=.3;ckT=.3;const i=fIdx();P.hd=Math.atan2(-P.x,-P.z);
    if(inFoam()){sndSlip();say('거품에 손이 미끄러져 가위가 헛돌았다!',1.5);return}
    if(!inWin(i)){sndWhiff();say('가이드 빛 밖이에요 — 황금빛 부채꼴 안에서 K!',1.4);return}
    const e=C[i]-T[i];sndSnip();snips++;const [x,z]=secXZ(i,C[i]);
    if(e>STEP*.5){C[i]=r4(C[i]-STEP);hairDirty=true;sndGood();clip(x,yEnd(C[i])+.3,z,7);spk(x,yEnd(C[i])+.2,z,4,[0xffd447,0xfff0a0],2);if(Math.random()<.05)addFly(i);hs=.04}
    else overcut(i)}
  function comb(){if(state!=='play')return;kcd=.5;ckT=.5;const i=fIdx();let n=0;sndComb();for(let d=-3;d<=3;d++){const j=((i+d)%N+N)%N;if(FLY[j]){scene.remove(FLY[j]);FLY[j]=null;n++;const [x,z]=secXZ(j,C[j]);spk(x,yEnd(C[j])+.3,z,8,[0x8ad0ff,0xffffff],3)}}
    const [wx,wz]=secXZ(i,C[i]+.2);for(let k=0;k<14;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.02,.03),new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true}));m.position.set(P.x*.8,yEnd(C[i])+.3+rnd(0,.3),P.z*.8);m.rotation.y=Math.atan2(-P.x,-P.z)+Math.PI/2;scene.add(m);fx.push({m,vx:-P.x*.5+rnd(-.6,.6),vy:0,vz:-P.z*.5+rnd(-.6,.6),life:rnd(.4,.8),g:0})}
    if(n){combs+=n;hairDirty=true;say('빗질·드라이 완료! 잔머리 '+n+'개 정돈 ✨',1.6)}else say('정돈할 잔머리가 없어요 — 가위질 구역을 찾으세요',1.4)}
  const pctNow=()=>{let p=clamp(Math.round((1-sumE()/Math.max(.01,E0))*100),0,100);if(p>=100&&flyN()>0)p=99;return p};
  function finishNow(){if(state!=='play'||hs>0)return;if(pctNow()<90){say('완성도 90% 이상이면 Enter로 마무리할 수 있어요',1.8);return}
    for(let i=0;i<N;i++)if(C[i]>T[i])C[i]=T[i];hairDirty=true;FLY.forEach((f,i)=>{if(f){scene.remove(f);FLY[i]=null}});kHeld=false;kHold=0;completeCustomer()}
  function kdown(){if(state!=='play'||hs>0)return;if(!kHeld){kHeld=true;kHold=.0001}}
  function kup(){if(!kHeld)return;const h=kHold;kHeld=false;kHold=0;if(h>0&&h<.32)snip()}
  function spawnDye(){const s=stg();let lx=P.x+P.vx*.7+rnd(-1.5,1.5),lz=P.z+P.vz*.7+rnd(-1.5,1.5);const q={x:lx,z:lz};pushOut(q,.5);lx=q.x;lz=q.z;if(lx===undefined)return;const col=DYE[Math.floor(Math.random()*4)],T0=1.25;
    const m=SP(.2,MB(col),lx,7,lz);const sh=mkShadow(.3);sh.position.set(lx,.045,lz);const ring=new THREE.Mesh(new THREE.RingGeometry(.64,.78,28),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(lx,.07,lz);scene.add(ring);DR.push({m,sh,ring,x:lx,z:lz,t:0,T:T0,col});sndDrip()}
  function stepDye(dt){for(let i=DR.length-1;i>=0;i--){const d=DR[i];d.t+=dt;const f=Math.min(1,d.t/d.T);d.m.position.y=7-6.8*f*f;d.sh.scale.setScalar(.5+f*.9);d.ring.material.opacity=.35+.45*Math.abs(Math.sin(d.t*10));
      if(d.t>=d.T){if(state==='play'&&P.stun<=0&&hyp(P.x-d.x,P.z-d.z)<.85){P.stun=.6;P.vx*=.2;P.vz*=.2;dyeHits++;mist++;fadeDmg=.6;shake=.3;sndHit();say('염색약 방울 직격! (실수 +1)',1.8)}
        sndSplat();spk(d.x,.2,d.z,8,[d.col,0xffffff],2.2);const sp=new THREE.Mesh(new THREE.CircleGeometry(rnd(.5,.75),16),MB(d.col,{transparent:true,opacity:.55}));sp.rotation.x=-Math.PI/2;sp.position.set(d.x,.05+SPL.length*.0005,d.z);scene.add(sp);SPL.push(sp);while(SPL.length>16)scene.remove(SPL.shift());scene.remove(d.m);scene.remove(d.sh);scene.remove(d.ring);DR.splice(i,1)}}}
  function completeCustomer(){state='done';seqT=0;mood='happy';moodT=99;drawFace(faceC.getContext('2d'),'happy');mirT2=0;sndHappy();flashA=.5;shout('💖 딱 마음에 들어요!',2.6);for(let k=0;k<8;k++)setTimeout(()=>spk((Math.random()-.5)*3,2.4,(Math.random()-.5)*3,3,[0xff9ac6,0xffd447,0xffffff],2.5),k*160);say('스타일 완성! '+stg().n,2.5)}
  function startGame(){mist=0;stage=0;clock=0;end=null;kcd=0;hs=0;snips=0;overs=0;dyeHits=0;combs=0;P.x=0;P.z=3.8;P.vx=P.vz=0;P.hd=Math.PI;P.stun=0;kHeld=false;kHold=0;spin=0;chairG.rotation.y=0;
    fx.splice(0).forEach(f=>scene.remove(f.m));newCustomer();state='count';count=3;say('✂️ 가이드 빛 안에서 점선 목표까지 싹둑! 이미 목표인 곳은 건드리면 과컷!',3.4)}
  function win(){if(state==='win')return;state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,overcuts:overs,dyeHits,snips,combs,time:Math.round(clock)}};sndWin();flashA=.8;shout('✂️ 오늘의 시술 완료!',3.6);
    setTimeout(()=>{overlay(`<h2>💇 오늘의 시술 완료!</h2><p>네 명의 손님이 모두 거울 앞에서 활짝 웃었다. 가위질 리듬과 좌우 균형이 완벽했다!</p><div class="rep"><b>살롱 시술 보고서</b><br>가위질 ${snips}회 · 과컷 ${overs} · 염색약 피격 ${dyeHits} · 잔머리 정돈 ${combs}<br>소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffc0d8">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},3600)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);ckT=Math.max(0,ckT-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(overT>0){overT-=dt;if(overT<=0)overRing.visible=false}
    if(moodT>0&&moodT<90){moodT-=dt;if(moodT<=0){mood='calm';drawFace(faceC.getContext('2d'),'calm');mirT2=0}}
    if(hs>0){hs-=dt;return}
    kcd=Math.max(0,kcd-dt);P.stun=Math.max(0,P.stun-dt);
    bgm(dt);
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(400,400,.1,'sine',.1)}if(count<=0){state='play';P.cn=0;shout('✂️ 시술 시작!',1);say('WASD 의자 둘레 이동 · K 탭 = 싹둑 · K 길게 = 빗질·드라이',3.6)}}
    if(state==='play'){clock+=dt;wt+=dt;stepStylist(dt);stepFly(dt);stepDye(dt);stepComb(dt);if(state==='play'&&sumE()<.001&&flyN()===0)completeCustomer()}
    else if(state==='done'){stepStylist(dt,true);seqT+=dt;wt+=dt;stepDye(dt);if(seqT>3.2){if(stage>=3){win()}else{stage++;state='swap';swapDone=false;seqT=0;spin=0}}}
    else if(state==='swap'){seqT+=dt;spin=Math.min(1,seqT/1.8);chairG.rotation.y=spin*Math.PI*2;if(seqT>.9&&!swapDone){swapDone=true;newCustomer()}if(seqT>1.8){chairG.rotation.y=0;state='play';say('다음 손님 · '+stg().n+' — '+stg().sub,3);shout('손님 '+(stage+1)+' / 4',1.2)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  function stepStylist(dt,idle){const [ix,iz,L]=idle?[0,0,0]:inDir();const mx=P.stun>0?0:5.0,fo=inFoam(),k=fo?1.5:9;
    P.vx+=(ix*mx-P.vx)*Math.min(1,dt*k);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*k);
    if(fo&&!P.inF){P.inF=1;sndSlip();say('샴푸 거품! 미끄러져요 — 거품 위에선 가위질도 헛돌아요',2)}if(!fo)P.inF=0;
    const sp=spd();let tg=sp>.7?Math.atan2(P.vx,P.vz):Math.atan2(-P.x,-P.z);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-11*dt,11*dt);
    P.x+=P.vx*dt;P.z+=P.vz*dt;pushOut(P,TR);
    if(kHeld&&state==='play'){kHold+=dt;if(kHold>=.6&&kcd<=0){kHeld=false;kHold=0;comb()}}}
  function stepFly(dt){flyT-=dt;if(flyT<=0){flyT=rnd(.8,1.2)*stg().flyI;addFly(Math.floor(Math.random()*N))}dyeT-=dt;if(dyeT<=0){dyeT=rnd(.8,1.2)*stg().dyeI;spawnDye();if(stage>=3&&Math.random()<.25)setTimeout(()=>{if(state==='play')spawnDye()},420)}}
  function stepComb(){}

  /* ---- 그리기 ---- */
  function drawMirror(){const g=mirC.getContext('2d'),W=768,H=284,sc=104;const X=x=>384+x*sc,Y=y=>H-(y-.35)*sc;
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#f6e8e8');bg.addColorStop(.5,'#ece0ea');bg.addColorStop(1,'#f4e4d8');g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.55)';[[90,60,34],[640,80,26],[700,200,40],[40,210,22],[560,40,18]].forEach(b=>{g.beginPath();g.arc(b[0],b[1],b[2],0,7);g.fill()});
    const hc='#'+hairM.color.getHexString();const hl='#'+hairM.color.clone().multiplyScalar(1.35).getHexString();
    sectV();const strip=(th0,th1,dark)=>{const R=Rat((th0+th1)/2),ye=yEnd(R),x0=X(Rat(th0)*Math.sin(th0)),x1=X(Rat(th1)*Math.sin(th1));g.fillStyle=dark?hc:hl;g.globalAlpha=1;const l=Math.min(x0,x1),w=Math.abs(x1-x0)+1.5;g.fillRect(l,Y(2.48),w,Y(ye)-Y(2.48))};
    const S=72;for(let j=0;j<S;j++){const th0=j/S*Math.PI*2,th1=(j+1)/S*Math.PI*2,mid=(th0+th1)/2;if(Math.cos(mid)>0)strip(th0,th1,true)}
    g.fillStyle='#'+capeM.color.getHexString();g.beginPath();g.moveTo(X(-.62),Y(1.55));g.lineTo(X(.62),Y(1.55));g.lineTo(X(1.55),Y(.35));g.lineTo(X(-1.55),Y(.35));g.closePath();g.fill();
    g.fillStyle='#f2c9a8';g.fillRect(X(-.2),Y(1.7),.4*sc,.3*sc);g.beginPath();g.ellipse(X(0),Y(HY),.5*sc,.56*sc,0,0,7);g.fill();g.beginPath();g.ellipse(X(-.5),Y(HY),.07*sc,.12*sc,0,0,7);g.ellipse(X(.5),Y(HY),.07*sc,.12*sc,0,0,7);g.fill();
    const ex=X(0),ey=Y(HY+.04);g.lineCap='round';
    if(mood==='happy'){g.strokeStyle='#3a2420';g.lineWidth=5;[-.2,.2].forEach(o=>{g.beginPath();g.arc(ex+o*sc,ey,9,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.fillStyle='rgba(255,120,150,.5)';[-.33,.33].forEach(o=>{g.beginPath();g.ellipse(ex+o*sc,ey+14,10,6,0,0,7);g.fill()});g.fillStyle='#b8404a';g.beginPath();g.arc(ex,ey+26,13,0,Math.PI);g.fill()}
    else{g.fillStyle='#2a1a16';[-.2,.2].forEach(o=>{g.beginPath();g.ellipse(ex+o*sc,ey,6,mood==='worry'?9:8,0,0,7);g.fill()});g.strokeStyle='#4a2c24';g.lineWidth=4;g.beginPath();g.moveTo(ex-.3*sc,ey-14+(mood==='worry'?-4:0));g.lineTo(ex-.1*sc,ey-16);g.moveTo(ex+.3*sc,ey-14+(mood==='worry'?-4:0));g.lineTo(ex+.1*sc,ey-16);g.stroke();g.strokeStyle='#b8404a';g.lineWidth=4;g.beginPath();if(mood==='worry'){g.moveTo(ex-10,ey+30);g.quadraticCurveTo(ex,ey+22,ex+10,ey+30)}else{g.moveTo(ex-10,ey+26);g.quadraticCurveTo(ex,ey+34,ex+10,ey+26)}g.stroke()}
    for(let j=0;j<S;j++){const th0=j/S*Math.PI*2,th1=(j+1)/S*Math.PI*2,mid=(th0+th1)/2;if(Math.cos(mid)<=0){const x=Rat(mid)*Math.sin(mid);if(Math.abs(x)>.34||Rat(mid)>1.0)strip(th0,th1,false)}}
    /* 점선 목표 실루엣(좌/우 대칭) */
    g.setLineDash([7,6]);g.lineWidth=3;g.strokeStyle='#ffb020';[1,-1].forEach(sg=>{g.beginPath();for(let j=0;j<=S/2;j++){const th=j/S*Math.PI*2,Rt=Tat(th),x=Rt*Math.sin(th)*sg,ye=yEnd(Rt);if(j===0)g.moveTo(X(x),Y(ye));else g.lineTo(X(x),Y(ye))}g.stroke()});g.setLineDash([]);
    g.fillStyle='rgba(60,20,50,.75)';g.font='bold 15px "Noto Sans KR",sans-serif';g.textAlign='left';g.fillText('✂ '+stg().n,14,24);g.fillStyle='rgba(120,60,90,.7)';g.font='13px "Noto Sans KR",sans-serif';g.fillText(stg().sub,14,44);
    g.strokeStyle='rgba(255,170,30,.9)';g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();g.moveTo(W-190,22);g.lineTo(W-150,22);g.stroke();g.setLineDash([]);g.fillStyle='rgba(120,60,20,.85)';g.font='13px "Noto Sans KR",sans-serif';g.fillText('점선 = 목표 길이 (좌우 대칭)',W-142,26);
    if(mood==='happy'){g.fillStyle='#d03a7a';g.font='bold 30px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText('딱 마음에 들어요! 💖',384,38);g.textAlign='left'}
    const gl=g.createLinearGradient(0,0,W,H);gl.addColorStop(0,'rgba(255,255,255,0)');gl.addColorStop(.45,'rgba(255,255,255,.22)');gl.addColorStop(.52,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
    mirT.needsUpdate=true}
  function draw(){
    const t=performance.now()/1000;
    if(hairDirty){buildHair();mirT2=0}mirT2-=1/60;if(mirT2<=0){mirT2=.25;drawMirror()}
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;tShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(state==='done')pose(meP,'cheers',t*3);else if(ckT>0)pose(meP,'shoot',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    const op=ckT>0?Math.abs(Math.sin((.3-ckT)*30))*.5:.12;bl1.rotation.y=op;bl2.rotation.y=-op;
    /* 가이드 구슬 */
    for(let j=0;j<64;j++){const th=j/64*Math.PI*2,R=Tat(th),m=BEAD[j],i=Math.round(th/DA)%N,ex=C[i]-T[i];m.position.set(R*Math.sin(th),yEnd(R)+.05,R*Math.cos(th));const inw=state==='play'&&inWin(i);m.material.color.setHex(ex<.001?0x6aff9a:(inw?0xffffff:0xffd447));m.scale.setScalar(ex<.001?.8:(inw?1.5+.3*Math.sin(t*10):1))}
    /* 가이드 빛 부채꼴 */
    const ws=wins(wt);ws.forEach((w,i)=>{if(WG[i])WG[i].g.rotation.y=w[0]-Math.PI/2*0+0});
    ws.forEach((w,i)=>{WG[i].g.rotation.y=w[0]-Math.PI/2;if(WG[i].m)WG[i].m.material.opacity=state==='play'||state==='done'?.3+.1*Math.sin(t*5):.12});
    /* 표식 */
    const fi=fIdx(),fw=state==='play'&&inWin(fi);{const [x,z]=secXZ(fi,C[fi]);mark.position.set(x,yEnd(C[fi])+.08,z);mark.material.color.setHex(inFoam()?0x8ab8ff:fw?0xffd447:0x9a9a9a);mark.material.opacity=state==='play'?(fw?.95:.55):0;mark.scale.setScalar(1+.18*Math.sin(t*9)*(fw?1:0));}
    const hf=kHeld&&kHold>.32?clamp((kHold-.32)/.53,0,1):0;combDisc.material.opacity=hf*.6;combDisc.scale.setScalar(.4+hf*1.6);{const [x,z]=secXZ(fi,C[fi]+.2);combDisc.position.set(x,yEnd(C[fi])+.12,z)}
    if(overRing.visible){const f=1.2-overT;overRing.scale.setScalar(1+f*2.2);overRing.material.opacity=Math.min(1,overT)}
    FLY.forEach((g,i)=>{if(g){g.rotation.y=Math.sin(t*3+i)*.3;g.children.forEach((c,k)=>{if(k<4)c.rotation.z+=Math.sin(t*6+k)*.004});const gl=g.children[4];if(gl)gl.material.opacity=.35+.3*Math.abs(Math.sin(t*4+i))}});
    FOAM.forEach(f=>f.bs.forEach(b=>{b.position.y=.16+.04*Math.sin(t*2+b.userData.ph)}));
    head.rotation.y=Math.sin(t*.7)*.05;bulbs.forEach((b,i)=>{b.material.color.setHex(.85+.15*Math.sin(t*2+i*.5)>.92?0xffffff:0xfff1b8)});
    /* HUD */
    let pct=clamp(Math.round((1-sumE()/Math.max(.01,E0))*100),0,100);if(pct>=100&&flyN()>0)pct=99;if(state==='done')pct=100;
    hpE.textContent='✂️ 손님 '+Math.min(4,stage+1)+' / 4';rtE.textContent='완성도 '+pct+'%';midE.innerHTML=`<span>${stg().n}</span><small>실수 ${mist}</small>`;
    fin.style.display=state==='play'&&pct>=90&&pct<100?'':'none';
    scU.style.width=pct+'%';scS.textContent=pct>=100?'완성! 거울을 확인하세요':(flyN()>0?'🌬 잔머리 '+flyN()+'개 — K 길게 눌러 빗질·드라이 · ':'')+'점선(목표)보다 긴 곳만 황금 빛 안에서 K 탭 · 남은 길이 '+Math.round(sumE()/STEP)+'칸';
    let ch='';if(state==='play'){if(FOAM.length)ch+='<span class="hot">🫧 거품 구역: 미끄러짐</span>';if(DR.length)ch+='<span class="hot">⚠ 색깔 원(착지점) 피하기!</span>';if(flyN())ch+='<span class="ok">🌬 잔머리 '+flyN()+'</span>';if(kHeld&&kHold>.32)ch+='<span class="ok">빗질 중… '+Math.round(hf*100)+'%</span>'}
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    let pr='';if(state==='play'){const e=C[fi]-T[fi];pr=inFoam()?'🫧 거품 위! 빠져나오세요':fw?(e>STEP*.5?'✂️ K 탭 = 싹둑! (아직 '+Math.round(e/STEP)+'칸 길어요)':'⚠ 이미 목표 길이! 자르면 과컷'):''}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✂');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(40,0,30,.3) 100%)';
    {let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(P.x*.06+sx,15.6+sy,10.4);cam.lookAt(P.x*.04,.6,-.9)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[미용사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__hrDbg={P,C,T,FLY,FOAM,DR,keys,joy,step:dt=>step(dt),draw,kdown,kup,snip,comb,startGame,cleanup:()=>cleanup(),inWin,fIdx,sumE,flyN,addFly,spawnDye,winsAt:t=>winCenters(stg().win,t),setWt:v=>{wt=v},get wt(){return wt},get state(){return state},get stage(){return stage},get mist(){return mist},get stOver(){return stOver},get E0(){return E0},get kcd(){return kcd},get hs(){return hs},STEP,DA,N};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#e8d6cc"/><rect x="150" y="50" width="500" height="220" rx="10" fill="#c29b4e"/><rect x="164" y="64" width="472" height="192" fill="#f3e6ee"/><g fill="#fff1b8"><circle cx="170" cy="58" r="7"/><circle cx="230" cy="58" r="7"/><circle cx="290" cy="58" r="7"/><circle cx="350" cy="58" r="7"/><circle cx="410" cy="58" r="7"/><circle cx="470" cy="58" r="7"/><circle cx="530" cy="58" r="7"/><circle cx="590" cy="58" r="7"/></g><path d="M300 240c0-110 20-150 100-150s100 40 100 150z" fill="#5b3420"/><ellipse cx="400" cy="170" rx="52" ry="62" fill="#f2c9a8"/><path d="M345 150c10-40 100-40 110 0c-30-14-80-14-110 0z" fill="#5b3420"/><path d="M250 250h300" stroke="#ffb020" stroke-width="5" stroke-dasharray="12 10" fill="none"/>
<rect y="340" width="800" height="260" fill="#d8c8b8"/><g fill="#b9a596"><rect x="0" y="340" width="100" height="60"/><rect x="200" y="340" width="100" height="60"/><rect x="400" y="340" width="100" height="60"/><rect x="600" y="340" width="100" height="60"/><rect x="100" y="400" width="100" height="60"/><rect x="300" y="400" width="100" height="60"/><rect x="500" y="400" width="100" height="60"/><rect x="700" y="400" width="100" height="60"/></g>
<ellipse cx="400" cy="470" rx="190" ry="70" fill="#4a2a4a"/><ellipse cx="400" cy="470" rx="160" ry="56" fill="none" stroke="#e0b860" stroke-width="4"/><path d="M250 470a150 52 0 0 1 300 0" fill="none" stroke="#ffd447" stroke-width="10" stroke-opacity=".55"/><circle cx="400" cy="440" r="38" fill="#5b3420"/><circle cx="400" cy="440" r="30" fill="#f2c9a8"/><path d="M370 440c4-26 56-26 60 0c-16-8-44-8-60 0z" fill="#5b3420"/><g transform="translate(560 410) rotate(-30)"><rect x="0" y="0" width="70" height="8" rx="4" fill="#e8ecf4"/><rect x="0" y="14" width="70" height="8" rx="4" fill="#c8ccd4"/><circle cx="-8" cy="4" r="9" fill="none" stroke="#e0407a" stroke-width="5"/><circle cx="-8" cy="18" r="9" fill="none" stroke="#e0407a" stroke-width="5"/></g></svg></div><div class="ic" style="--a:#e0488a;--b:#ffc0d8"><div class="ihd"><span class="tag">HAIR SALON · 거울 속 반전 커트</span><h2>💇 미용사 게임</h2></div><p class="lead">점선 길이에 맞춰 싹둑! <b>너무 짧게는 안 돼요</b></p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 의자 둘레를 돌며 <b>빛 안</b>에서 <b>K</b> = 싹둑. 점선보다 긴 곳만 잘라요</span></li><li><i>2</i><span>염색약·거품은 피하고, 잔머리는 <b>K 길게</b>로 정돈</span></li><li class="w"><i>💖</i><span>손님 4명 완성하면 클리어! 시간 제한 없음</span></li></ul></div>`,'▶ 시술 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_hair={title:'미용사 게임',run};
})();
