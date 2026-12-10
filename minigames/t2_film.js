/* ===== 🎬 영화감독 게임 — 현장의 지휘자: 다중 카메라 앵글 전환 & 큐사인 디렉팅 (직업별 미니게임 · 영화감독 3→4단계) =====
 * 블록버스터 야외 세트장. 주인공은 인생 마을 캐릭터(생김새 그대로)가 메가폰을 든 감독이 된다.
 * W A S D : 세트장을 누빈다. 붉은 SFX 링(폭파·낙하 소품)과 레일 위 달리 카메라를 피하고, 레일 앞 파란 가이드 패드를 밟으면 달리 카메라가 그 자리로 정렬된다.
 * K       : ① 황금 큐 마크 위 = 필요한 카메라가 프레임에 들어오고 타이밍 링이 겹칠 때 큐사인("액션!" · "폭파 큐!" · "클로즈업 컷!")
 *           ② 붉은 느낌표(NG 유발 변수) 가까이 = "잠깐! 스톱! 세팅 다시!" 긴급 차단
 * 액션 합(트래킹) → SFX 폭파(와이드) → 감정 클로즈업(클로즈업)을 끊김 없이 이으면 원테이크 콤보! 완성도 100%면 크랭크업.
 * NG 3회면 그 씬을 다시 찍는다. 시간 제한 없음, 점프 키 없음. 실수 = NG(방치 사고 · 애매한 컷 누적) · 폭파/낙하/달리 충돌
 * 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const X0=-13.4,X1=13.4,Z0=-7.2,Z1=8.6,TR=.4,RAILZ=5.4;
const OB=[[-9.6,-6.0,-2.2,-.4],[10.4,12.4,-7.6,-5.4],[-13.6,-11.4,-6.4,-4.2],[-12.4,-8.8,6.0,7.9],[8.2,10.2,-4.5,-2.7]];
const PADS=[-8,0,8],PADZ=7.3;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgFm{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgFm canvas.main{display:block;width:100%;height:100%}
#mgFm .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgFm .hud b{font-size:20px;white-space:nowrap}
#mgFm .hud .mid{text-align:center;font-size:17px}
#mgFm .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgFm .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgFm .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgFm .bar.f i{background:#7ed957}


#mgFm .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgFm .msg.on{opacity:1}
#mgFm .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgFm .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgFm .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgFm .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgFm .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgFm .ov b{font-weight:800;color:#fff3b0}
#mgFm .ov .keys{font-size:15px;color:#ffe9a8}
#mgFm .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgFm .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgFm .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgFm .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgFm .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgFm .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgFm .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgFm .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgFm .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgFm .ic ul.rl li.w{border-left-color:#ff5a48}
#mgFm .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgFm .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgFm .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgFm .ov{padding:20px 16px 44px}#mgFm .ic{gap:10px;padding:26px 22px 22px}#mgFm .ic h2{font-size:34px}#mgFm .ic p.lead{font-size:18px;line-height:1.4}#mgFm .ic ul.rl{gap:6px}#mgFm .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgFm .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgFm .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgFm .ic h2{font-size:36px}#mgFm .ic ul.rl li{font-size:16px}}
#mgFm .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgFm .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgFm .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgFm .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgFm .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgFm .bar{height:5px;margin-top:2px}#mgFm .hud b{font-size:16px}}
@media (pointer:coarse){#mgFm .stick{display:block}#mgFm .btn{display:flex}}







#mgFm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgFm .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFm .radio.on{opacity:1}
#mgFm .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgFm .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgFm .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgFm .radio{top:36px;font-size:11.5px}#mgFm canvas.map{top:34px;width:90px;height:58px}#mgFm .hud b{font-size:16px}}

#mgFm .ov{background:rgba(6,10,6,.94)}
#mgFm .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgFm .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgFm .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgFm .ic ul.rl li b{color:#ffe27a}
#mgFm .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgFm .ic p.lead{font-size:20px}#mgFm .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgFm .ic ul.rl li{font-size:16px}}
#mgFm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgFm .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFm .fade.on{opacity:.85}
#mgFm .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgFm .bigmsg.on{opacity:1;transform:scale(1)}
#mgFm .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgFm .gauge.on{display:block}
#mgFm .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgFm .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgFm .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgFm .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgFm .msg{font-size:28px;color:#fff}
#mgFm .hud b{font-size:22px}
@media (max-width:600px){#mgFm .bigmsg{font-size:44px}}
`;
const CSS2=`#mgFm .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgFm .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffd447;overflow:hidden;position:relative}#mgFm .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8a020,#fff0a0);text-decoration:none}
#mgFm .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff3d0}
#mgFm .flashw{position:absolute;inset:0;background:#fff6c8;opacity:0;pointer-events:none}
#mgFm .chip{position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:94vw}
#mgFm .chip span{padding:4px 12px;border-radius:14px;background:#201808dd;color:#fff3d0;border:2px solid #ffd44766}#mgFm .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgFm .chip span.ok{border-color:#6aff9a;color:#9affcc}
#mgFm .film{position:absolute;inset:8px;border:3px solid rgba(255,212,71,.35);border-radius:6px;pointer-events:none;transition:border-color .25s,box-shadow .25s}#mgFm .film.on{border-color:#ffd447;box-shadow:0 0 22px #ffd447 inset,0 0 18px #ffd447}
#mgFm .film i{position:absolute;right:14px;top:10px;font:800 12px 'Noto Sans KR',sans-serif;color:#ff5a4a;letter-spacing:1px;text-shadow:0 1px 3px #000;font-style:normal}
#mgFm .slate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-4deg);width:min(420px,84vw);background:#15110a;border:4px solid #fff;border-radius:8px;color:#fff;font:800 22px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;overflow:hidden;z-index:30;pointer-events:none}
#mgFm .slate b{display:block;height:34px;background:repeating-linear-gradient(115deg,#fff 0 22px,#111 22px 44px);transform-origin:left bottom;animation:clap .5s ease-in .35s both}
#mgFm .slate div{padding:16px 10px}#mgFm .slate small{display:block;font-size:14px;color:#ffd447;margin-top:6px}
@keyframes clap{0%{transform:rotate(-26deg)}60%{transform:rotate(0)}100%{transform:rotate(0)}}
#mgFm .chip{top:44px;left:auto;right:10px;transform:none;flex-direction:column;align-items:stretch;gap:3px;width:min(300px,56vw);max-width:none}
#mgFm .chip span{display:block;text-align:left;font-size:14px;padding:4px 10px;border-radius:10px;background:#140e04dd;border:2px solid #ffffff44;color:#ffe9c0}
#mgFm .chip span.ok{border-color:#4aff8a;color:#b8ffd0;background:#0c2a14ee}#mgFm .chip span.hot{border-color:#ff5a4a;color:#ffc0b4;background:#2a0c08ee}
#mgFm .chip span b{margin-right:8px}#mgFm .chip span.ok small{display:none}#mgFm .chip span small{display:block;font-size:12px;opacity:.85;font-weight:600;margin-top:2px}
#mgFm .prompt{bottom:70px!important;font-size:30px!important;padding:12px 30px!important;font-weight:900!important}
#mgFm .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff3d0;background:#201808;border:2px solid #ffd447;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgFm .rep b{color:#ffd447}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const HX=c=>'#'+('000000'+c.toString(16)).slice(-6);const KIND={act:{n:'액션 합',cam:'track',cn:'트래킹',cue:'액션!',col:0x4aa0ff,ic:'액션'},sfx:{n:'SFX 폭파',cam:'wide',cn:'와이드',cue:'폭파 큐!',col:0x4aff8a,ic:'폭파'},emo:{n:'감정 클로즈업',cam:'close',cn:'클로즈업',cue:'클로즈업 컷!',col:0xffd447,ic:'감정'}};
Object.keys(KIND).forEach(k=>KIND[k].hx=HX(KIND[k].col));const CHAIN=['act','sfx','emo'];
const SCENES=['씬 1 · 추격전','씬 2 · 폭파 신','씬 3 · 크레인 롱테이크','씬 4 · 클라이맥스 원테이크'];
const NGN={extra:'길 잃은 엑스트라',boom:'붐대 그림자',spark:'조기 점화 스파크',snag:'소품 걸림'};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFmCss')){const s=document.createElement('style');s.id='mgFmCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgFm';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a2236);scene.fog=new THREE.Fog(0x1a2236,34,70);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xdfe8ff,0x4a4438,.78);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0d0,.75);sun.position.set(-10,20,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndMega=()=>{noise(.12,1800,3,'bandpass',.12);tone(520,380,.25,'sawtooth',.1);tone(1040,760,.25,'square',.04)};
  const sndPerfect=()=>{[659,880,1175,1568].forEach((f,i)=>tone(f,f,.5,'sine',.12,i*.07));setTimeout(()=>{for(let i=0;i<5;i++)setTimeout(()=>noise(.07,rnd(1500,3200),1,'bandpass',.1),i*70)},300)};
  const sndBoom=()=>{noise(.9,160,.8,'lowpass',.5,50);tone(90,30,.7,'sine',.45);noise(.4,900,1,'bandpass',.2,200)};
  const sndHit=()=>{tone(150,60,.35,'sawtooth',.2);noise(.2,500,1,'lowpass',.3)};
  const sndFight=()=>{noise(.06,1200,2,'bandpass',.12);tone(240,140,.08,'square',.06)};
  const sndNG=()=>{tone(300,300,.2,'square',.1);tone(220,220,.4,'square',.1,.25)};
  const sndWarnS=()=>{tone(880,880,.08,'square',.05);tone(880,880,.08,'square',.05,.12)};
  const sndStop=()=>{noise(.1,2400,3,'highpass',.2);tone(700,500,.2,'triangle',.12)};
  const sndPad=()=>{tone(440,660,.18,'triangle',.1)};
  const sndClap=()=>{noise(.08,3000,2,'highpass',.5);tone(220,110,.1,'square',.2)};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*140));for(let i=0;i<24;i++)setTimeout(()=>noise(.06,rnd(1200,3400),1,'bandpass',.1),500+i*90)};
  let humT=0;function amb(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=1.4;noise(1.2,300,.5,'lowpass',.03)}}

  /* ---- 세트장 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a8a90';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba('+(100+Math.random()*50|0)+','+(100+Math.random()*50|0)+','+(104+Math.random()*50|0)+',.5)';g.fillRect(Math.random()*w,Math.random()*h,rnd(2,8),rnd(2,8))}g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(4,3);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(38,26),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,.5);scene.add(floor);
  const roadT=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#3a3d46';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,'+rnd(.02,.06)+')';g.fillRect(Math.random()*w,Math.random()*h,rnd(1,4),rnd(1,3))}g.fillStyle='#e8c84a';for(let x=10;x<w;x+=64)g.fillRect(x,h/2-3,34,6);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,6,w,3);g.fillRect(0,h-9,w,3)});
  const road=new THREE.Mesh(new THREE.PlaneGeometry(30,7.6),M(0xffffff,{map:roadT}));road.rotation.x=-Math.PI/2;road.position.set(0,.03,.6);scene.add(road);
  BX(30,.12,2.2,M(0xb8b0a4),0,.06,-4.6);BX(30,.12,2.0,M(0xb8b0a4),0,.06,5.0);
  /* 건물 배경 */
  const winTx=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#2a2a34';g.fillRect(0,0,w,h);for(let y=0;y<6;y++)for(let x=0;x<5;x++){g.fillStyle=Math.random()<.45?'#ffe08a':'#1a2a44';g.fillRect(8+x*24,8+y*20,16,12)}});winTx.wrapS=winTx.wrapT=THREE.RepeatWrapping;
  const BC=[0xc8a07a,0x9a7a8a,0x7a96aa,0xb89a6a,0x8a8a96,0xc08a70];
  for(let i=0;i<7;i++){const w=4+(i%3),h=5+((i*3)%4),x=-13.5+i*4.5;const wt=winTx.clone();wt.needsUpdate=true;wt.repeat.set(w/2.5,h/3);BX(w,h,2.4,M(BC[i%6]),x,h/2,-9.6);const fm=new THREE.Mesh(new THREE.PlaneGeometry(w-.6,h-1),MB(0xffffff,{map:wt}));fm.position.set(x,h/2+.1,-8.38);scene.add(fm);BX(w+.3,.3,2.6,M(0x5a4a3a),x,h+.1,-9.6)}
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4,1.2),MB(0xffffff,{map:canvasTex(256,80,(g,w,h)=>{g.fillStyle='#3a1a1a';g.fillRect(0,0,w,h);g.strokeStyle='#ffd447';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ffd447';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('GRAND HOTEL',w/2,52)})}));sign.position.set(-4.5,3.6,-8.3);scene.add(sign);
  /* 조명 트러스 */
  const spots=[];[-1,1].forEach(sd=>{CY(.14,.14,8,M(0x55585f),sd*14,4,-6,scene,8);CY(.14,.14,8,M(0x55585f),sd*14,4,6,scene,8)});BX(.25,.25,12.4,M(0x55585f),-14,8,0);BX(.25,.25,12.4,M(0x55585f),14,8,0);BX(28,.25,.25,M(0x55585f),0,8.2,-6.6);
  for(let i=0;i<9;i++){const x=-12+i*3;const l=BX(.8,.6,.9,M(0x2a2a30),x,7.8,-6.4);const g=SPH(.3,MB(0xfff0c0),x,7.55,-6.0);spots.push(g)}
  /* 와이드 카메라 타워 */
  const tw=new THREE.Group();tw.position.set(11.4,0,-6.5);scene.add(tw);[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].forEach(p=>BX(.14,4.6,.14,M(0x55585f),p[0],2.3,p[1],tw));BX(2.0,.18,2.0,M(0x55585f),0,4.6,0,tw);BX(.9,.6,1.3,M(0x1a1a20),0,5.1,0,tw);const wl=CY(.22,.22,.6,M(0x0a0a10),0,5.1,-.9,tw,10);wl.rotation.x=Math.PI/2;const wLed=SPH(.1,MB(0xff3030),.3,5.45,.3,tw);
  /* 레일 + 달리 */
  [-.6,.6].forEach(o=>BX(27,.1,.12,M(0x777c86),0,.1,RAILZ+o));for(let i=0;i<28;i++)BX(.12,.06,1.5,M(0x4a3a2a),-13.2+i*.97,.05,RAILZ);
  const dolly=new THREE.Group();dolly.position.set(0,0,RAILZ);scene.add(dolly);BX(1.8,.35,1.6,M(0x3a4a6a),0,.45,0,dolly);BX(.9,.8,.6,M(0x15151a),0,1.2,-.1,dolly);const dl=CY(.2,.2,.5,M(0x0a0a10),0,1.2,-.6,dolly,10);dl.rotation.x=Math.PI/2;const dLed=SPH(.07,MB(0x4aa0ff),.3,1.65,-.1,dolly);BX(.4,.7,.3,M(0x2a3a5a),.9,.9,.4,dolly);SPH(.18,M(0xf2c9a8),.9,1.4,.4,dolly);
  PADS.forEach(x=>{});const padM=[];PADS.forEach(x=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),MA(0x4aa0ff,.35));m.rotation.x=-Math.PI/2;m.position.set(x,.07,PADZ);scene.add(m);const r=new THREE.Mesh(new THREE.RingGeometry(1.0,1.15,28),MA(0x9ad0ff,.8));r.rotation.x=-Math.PI/2;r.position.set(x,.08,PADZ);scene.add(r);padM.push({m,r,x})});
  /* 크레인(장식) */
  const crane=new THREE.Group();crane.position.set(-12.4,0,-5.2);scene.add(crane);BX(1.6,.8,1.6,M(0x4a4a52),0,.4,0,crane);CY(.3,.3,2.6,M(0x6a6a74),0,1.8,0,crane,10);const arm=new THREE.Group();arm.position.y=3.1;crane.add(arm);BX(.22,.22,8.5,M(0xd8a020),0,0,-3.2,arm);BX(1.4,1.0,1.0,M(0x3a3a40),0,-.2,2.2,arm);BX(.8,.7,.9,M(0x15151a),0,-.5,-7.1,arm);
  /* 비디오 빌리지 */
  BX(3.4,.9,1.4,M(0x6a4a2a),-10.6,.45,7.0);[0,1,2].forEach(i=>{const m=BX(.95,.6,.08,MB(0x6aa0ff),-11.7+i*1.1,1.5,6.55);BX(1.05,.7,.06,M(0x15151a),-11.7+i*1.1,1.5,6.5)});
  BX(.7,.12,.7,M(0x1a1a22),-8.4,.55,7.2);BX(.7,.8,.12,M(0x1a1a22),-8.4,.95,7.5);
  /* 소품: 차 · 배럴 · 상자 */
  const car=new THREE.Group();car.position.set(-7.8,0,-1.3);car.rotation.y=.1;scene.add(car);BX(3.6,.7,1.7,M(0xc8362a),0,.6,0,car);BX(2.0,.6,1.5,M(0x9aa8c0),-.2,1.2,0,car);[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]].forEach(p=>{const w=CY(.38,.38,.3,M(0x15151a),p[0],.38,p[1],car,12);w.rotation.x=Math.PI/2});
  BX(1.2,1.2,1.2,M(0x9a7a4a),8.7,.6,-3.9);BX(1.2,1.2,1.2,M(0x8a6a3a),9.7,.6,-3.2);BX(1.0,1.0,1.0,M(0x9a7a4a),9.2,1.7,-3.6);
  [[-4,-5.8,0xc83a2a],[4.4,-5.4,0x2a6ac8],[2,-6.2,0xc83a2a]].forEach(b=>CY(.45,.45,1.0,M(b[2]),b[0],.5,b[1],scene,12));
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=(r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};
  /* 카메라 프레임(바닥 조명) */
  function mkFrame(w,d,col,label){const g=new THREE.Group();const m=MB(col,{transparent:true,opacity:.8});const t=.16,L=1.4;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>{BX(L,.05,t,m,sx*(w/2-L/2),0,sz*d/2,g);BX(t,.05,L,m,sx*w/2,0,sz*(d/2-L/2),g)});const fill=new THREE.Mesh(new THREE.PlaneGeometry(w-.3,d-.3),MA(col,.08));fill.rotation.x=-Math.PI/2;g.add(fill);
    const hx='#'+('000000'+col.toString(16)).slice(-6);const lb=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.9),new THREE.MeshBasicMaterial({map:canvasTex(256,64,(c,ww,hh)=>{c.fillStyle='rgba(10,8,4,.8)';c.fillRect(0,0,ww,hh);c.strokeStyle=hx;c.lineWidth=5;c.strokeRect(2,2,ww-4,hh-4);c.fillStyle=hx;c.font='bold 34px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText(label,ww/2,44)}),transparent:true,depthWrite:false}));lb.rotation.x=-Math.PI/2;lb.position.set(0,.02,-d/2+.8);g.add(lb);
    g.position.y=.09;scene.add(g);return {g,m,fill}}
  const FW=mkFrame(12.8,8.6,0x4aff8a,'🎥 와이드 카메라'),FT=mkFrame(6.2,8.6,0x4aa0ff,'🎥 트래킹'),FC=mkFrame(4.2,4.2,0xffd447,'🎥 클로즈업');
  const wideX=t=>6.0*Math.sin(t*.26+.6);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  let meP=person({male,age:Math.max(26,Math.min(50,SS.age||34)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a2a3a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const tShadow=mkShadow(.6);
  const mega=new THREE.Group();mega.position.set(.34,1.15,.35);tG.add(mega);const mc=CY(.05,.2,.5,M(0xe8e8ee),0,0,.3,mega,12);mc.rotation.x=Math.PI/2;CY(.06,.06,.2,M(0x222228),0,-.12,-.05,mega,8);
  function mkAct(o){const p=person(o);if(p){fitPer(p,1.8);p.g.visible=false;scene.add(p.g);return p}return null}
  const A1=mkAct({male:true,age:30,skin:0xe6b48c,hair:0x1a1410,outfit:{top:0x15151a,jacket:0x15151a,bottom:0x15151a,shoe:0x222222}}),A2=mkAct({male:true,age:33,skin:0xf2c9a8,hair:0x3a2414,outfit:{top:0xc83a2a,jacket:0x8a2a1a,bottom:0x2a2a3a,shoe:0x222222}}),LEAD=mkAct({male:false,age:28,skin:0xf2c9a8,hair:0x2a1a12,outfit:{top:0x3a5ac8,jacket:null,bottom:0x3a5ac8,shoe:0x333333,skirt:true}}),EXTRA=mkAct({male:true,age:40,skin:0xc99a72,hair:0x1a1410,outfit:{top:0xe0c040,jacket:null,bottom:0x4a6a3a,shoe:0x222222}});
  [A1,A2,LEAD].forEach(p=>{if(p)p.g.visible=true});
  const act1={x:-3,z:0},lead={x:3,z:1.5};
  const spot=new THREE.Mesh(new THREE.CylinderGeometry(.5,1.7,6,16,1,true),MA(0xfff0c0,.18));spot.position.y=3;spot.visible=false;scene.add(spot);

  /* ---- 효과 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const puffs=[];function fireball(x,z,big){const m=new THREE.Mesh(US,MA(0xff8a2a,.9));m.scale.setScalar(.3);m.position.set(x,.8,z);scene.add(m);puffs.push({m,t:0,big,x,z,kind:'fire'});for(let i=0;i<7;i++){const s=new THREE.Mesh(US,new THREE.MeshBasicMaterial({color:0x4a4a50,transparent:true,opacity:.7}));s.scale.setScalar(rnd(.4,.8));s.position.set(x+rnd(-.5,.5),.6,z+rnd(-.5,.5));scene.add(s);puffs.push({m:s,t:0,kind:'smoke',vy:rnd(.8,1.8),vx:rnd(-.6,.6),vz:rnd(-.6,.6)})}}
  const waveM=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(0xffd447,.9));waveM.rotation.x=-Math.PI/2;waveM.position.y=.2;waveM.visible=false;scene.add(waveM);let waveT=0,waveCol=0xffd447;
  const exMark=(col)=>{const t=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#e0302a';g.beginPath();g.arc(32,32,28,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.font='bold 42px sans-serif';g.textAlign='center';g.fillText('!',32,46)});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));sp.scale.set(1.0,1.0,1);sp.renderOrder=9;scene.add(sp);return sp};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const film=document.createElement('div');film.className='film';film.innerHTML='<i>● REC 35mm</i>';wrap.appendChild(film);let filmT=0;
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
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?74:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:2,z:5.4,vx:0,vz:0,hd:Math.PI,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,gauge=0,ng=0,warn=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,stage=0,wt=0,cue=null,cueWait=1.5,chainIdx=0,chainT=99,perfects=0,sloppies=0,combos=0,blocks=0,accidents=0,hits=0,ngvT=8,hazT=7,dolly_x=0,dollyDir=1,padT=0,padX=0,bumpCd=0,retakeBase=0,winT=0;
  const NGV=[],HAZ=[];
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📣<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#2a1a08cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#2a1a08cc';wrap.querySelectorAll('.ov,.slate').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#2a1a08cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  function pushOut(o,r){for(const b of OB){const cx=clamp(o.x,b[0],b[1]),cz=clamp(o.z,b[2],b[3]),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else o.z=b[3]+r}}o.x=clamp(o.x,X0+r,X1-r);o.z=clamp(o.z,Z0+r,Z1-r)}
  const spd=()=>hyp(P.vx,P.vz);
  const free=(x,z)=>OB.every(b=>x<b[0]-1.4||x>b[1]+1.4||z<b[2]-1.4||z>b[3]+1.4)&&Math.abs(z-RAILZ)>1.8;
  const ringPeriod=()=>[1.7,1.6,1.5,1.4][stage];
  function ringWin(c){const f=(c.t%ringPeriod())/ringPeriod(),sc=2.2-1.65*f;return{sc,ok:Math.abs(sc-1)<.5}}
  function framed(c){if(!c)return false;if(c.kind==='sfx')return Math.abs(c.x-wideX(wt))<6.4;if(c.kind==='act')return Math.abs(c.x-dolly_x)<3.1;return c.t>1.0}

  /* ---- 큐 ---- */
  const cueG=new THREE.Group();scene.add(cueG);cueG.visible=false;
  const cRing=new THREE.Mesh(new THREE.RingGeometry(1.1,1.34,40),MA(0xffd447,.95));cRing.rotation.x=-Math.PI/2;cRing.position.y=.12;cueG.add(cRing);
  const cFill=new THREE.Mesh(new THREE.CircleGeometry(1.15,36),MA(0xffd447,.2));cFill.rotation.x=-Math.PI/2;cFill.position.y=.1;cueG.add(cFill);
  const icTex={};Object.keys(KIND).forEach(k=>{icTex[k]=canvasTex(128,128,(g,w,h)=>{g.fillStyle='rgba(20,14,4,.75)';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle=KIND[k].hx;g.lineWidth=8;g.stroke();g.fillStyle='#fff';g.font='bold 40px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(KIND[k].ic,64,78)})});
  const cIcon=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),MB(0xffffff,{map:icTex.act,transparent:true}));cIcon.rotation.x=-Math.PI/2;cIcon.position.y=.14;cueG.add(cIcon);
  const cBeam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.7,4,14,1,true),MA(0xffd447,.18));cBeam.position.y=2;cueG.add(cBeam);
  const TR1=new THREE.Mesh(new THREE.RingGeometry(.9,1.02,44),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));TR1.rotation.x=-Math.PI/2;TR1.position.y=.16;cueG.add(TR1);
  const barrels=new THREE.Group();scene.add(barrels);barrels.visible=false;[[-.5,.2],[.5,.2],[0,-.5]].forEach(p=>{CY(.32,.32,.8,M(0xc83a2a),p[0],.4,p[1],barrels,12);CY(.04,.04,.4,MB(0xffd447),p[0],.95,p[1],barrels,6)});const fuseL=SPH(.14,MB(0xffee88),0,1.2,0,barrels);
  function pickCuePos(kind){for(let k=0;k<60;k++){const x=rnd(-10,10),z=kind==='sfx'?rnd(-5.4,-2.4):kind==='act'?rnd(-2.6,2.8):rnd(-1.2,3.4);if(!free(x,z))continue;if(cue&&hyp(x-cue.x,z-cue.z)<5)continue;if(hyp(x-P.x,z-P.z)<4.5)continue;return[x,z]}return[rnd(-4,4),0]}
  function spawnCue(){const kind=CHAIN[chainIdx];const [x,z]=pickCuePos(kind);cue={kind,x,z,t:0,done:false};cueG.visible=true;cueG.position.set(x,0,z);cIcon.material.map=icTex[kind];cIcon.material.needsUpdate=true;[cRing,cFill,cBeam].forEach(m=>m.material.color.setHex(KIND[kind].col));
    if(kind==='act'){act1.x=x;act1.z=z}else if(kind==='emo'){lead.x=x;lead.z=z}else{barrels.position.set(x,0,z);barrels.visible=true}
    sndWarnS();say('다음 큐 · '+KIND[kind].n+' → '+KIND[kind].cn+' 카메라가 프레임에 들어올 때!',2.6)}
  function endCue(){cue=null;cueG.visible=false;barrels.visible=false;spot.visible=false}
  function megaWave(col){waveT=.7;waveCol=col;waveM.material.color.setHex(col);waveM.visible=true;waveM.position.set(P.x,.2,P.z);filmT=.9;sndMega()}
  function addGauge(v){gauge=clamp(gauge+v,0,100)}
  function ngPlus(why){ng++;mist++;fadeDmg=.5;shake=.3;sndNG();say('NG! '+why+' ('+ng+' / 3)',2.2);if(ng>=3)retake()}
  function retake(){if(state!=='play')return;state='retake';sndNG();setTimeout(()=>{overlay(`<h2>🎬 NG 3회 — 테이크 실패!</h2><p>현장이 엉망이 됐다… 이 씬을 처음부터 다시 찍는다.</p><p class="keys">${SCENES[stage]}<br>실수 ${mist}번 · 침착하게 앵글과 타이밍 링을 읽으세요!</p>`,'🎬 리테이크',()=>resetScene())},900)}
  function resetScene(){gauge=stage*25;ng=0;warn=0;chainIdx=0;chainT=99;endCue();clearTemp();state='play';cueWait=1.8;ngvT=8;hazT=7;P.stun=0;say('리테이크! '+SCENES[stage],2)}
  function clearTemp(){NGV.splice(0).forEach(n=>{if(n.mark)scene.remove(n.mark);if(n.ring)scene.remove(n.ring);if(n.extra)n.extra.g.visible=false;if(n.obj)scene.remove(n.obj);if(n.sh)scene.remove(n.sh)});HAZ.splice(0).forEach(h=>{scene.remove(h.ring);if(h.m)scene.remove(h.m);if(h.sh)scene.remove(h.sh)})}
  function perfect(){const mult=[1,1.25,2][chainIdx];const inChain=chainIdx===0||chainT<=22;if(!inChain){chainIdx=0}const m2=[1,1.25,2][chainIdx];const v=5*m2;addGauge(v);perfects++;sndPerfect();megaWave(KIND[cue.kind].col);shake=.25;flashA=.35;
    shout(KIND[cue.kind].cue+' '+(['완벽한 앵글이야!','나이스 샷!','오케이!'][chainIdx]),1.4);
    if(cue.kind==='sfx'){fireball(cue.x,cue.z,true);sndBoom();shake=.6;flashA=.8}else if(cue.kind==='act'){spk(cue.x,1.2,cue.z,18,[0xffd447,0xff7a3a,0xffffff],4);sndFight()}else{spk(lead.x,1.8,lead.z,14,[0xff9ac6,0xffffff,0xffe27a],2.4,2)}
    chainIdx++;chainT=0;
    if(chainIdx>=3){chainIdx=0;combos++;addGauge(8);shout('🎬 원테이크 명장면 콤보!',2.2);flashA=.9;sndWin();spk(P.x,2,P.z,30,[0xffd447,0xffffff,0xff9ac6],5)}
    endCue();cueWait=1.8;if(gauge>=100)finish();else{const s=Math.min(3,Math.floor(gauge/25));if(s>stage){stage=s;say('씬 전환 — '+SCENES[stage],3);ng=0;warn=0}}}
  function sloppy(why){addGauge(1.5);sloppies++;warn++;chainIdx=0;chainT=99;sndHit();megaWave(0xaaaaaa);say('애매한 컷… '+why+' (NG 주의 '+warn+' / 4)',2.4);if(cue&&cue.kind==='sfx')fireball(cue.x,cue.z,false);endCue();cueWait=1.5;if(warn>=4){warn=0;ngPlus('애매한 컷이 누적됐어요')}}
  function kdown(){if(state!=='play')return;let tgt=null,td=1e9,tt='';
    if(cue&&!cue.done){const d=hyp(P.x-cue.x,P.z-cue.z);if(d<1.9){tgt=cue;td=d*1.15;tt='cue'}}
    NGV.forEach(n=>{if(n.res)return;const d=hyp(P.x-n.x,P.z-n.z);if(d<n.reach&&d<td){tgt=n;td=d;tt='ng'}});
    gestT=.5;P.kick=.3;
    if(tt==='cue'){const w=ringWin(cue),fr=framed(cue);P.hd=Math.atan2(cue.x-P.x,cue.z-P.z);if(w.ok&&fr)perfect();else if(!fr)sloppy(KIND[cue.kind].cn+' 카메라가 아직 프레임에 없어요');else sloppy('타이밍 링이 어긋났어요')}
    else if(tt==='ng'){blockNG(tgt)}
    else{megaWave(0x9a9a9a);say('황금 큐 마크 위나 붉은 느낌표 가까이에서 K!',1.5)}}
  function blockNG(n){n.res=true;blocks++;addGauge(.8);megaWave(0xff6a4a);sndStop();shout('잠깐! 스톱! 세팅 다시!',1.2);spk(n.x,1.2,n.z,10,[0xff6a4a,0xffffff],3);if(n.mark)n.mark.visible=false;if(n.ring)n.ring.visible=false;n.back=true}
  /* NG 변수 */
  function spawnNG(){const act=NGV.filter(n=>!n.res).length;if(act>=(stage>=2?2:1))return;const types=['extra','boom','spark','snag'];const type=types[Math.floor(Math.random()*4)];const n={type,res:false,t:0,x:0,z:0,reach:2.7,life:99,back:false};
    if(type==='extra'){if(!EXTRA)return spawnNG2('snag');const ed=EXTRA;const side=Math.random()<.5?-1:1;n.x=side*13;n.z=rnd(-1,5);n.extra=ed;ed.g.visible=true;ed.g.position.set(n.x,0,n.z);n.sp=1.0;n.sh=mkShadow(.5)}
    else if(type==='boom'){n.x=rnd(-12,12);n.z=6.8;n.sp=.8;n.reach=3.1;const m=new THREE.Mesh(new THREE.CircleGeometry(1.9,28),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(n.x,.06,n.z);scene.add(m);n.obj=m;const pole=BX(.1,.1,7,M(0x222228),0,4,0);pole.visible=true;n.pole=pole}
    else if(type==='spark'){let x,z,k=0;do{x=rnd(-10,10);z=rnd(-5,3);k++}while(!free(x,z)&&k<30);n.x=x;n.z=z;n.life=11;const m=SPH(.35,MA(0xffa030,.8),x,.7,z);n.obj=m}
    else{let x,z,k=0;do{x=rnd(-10,10);z=rnd(-4.5,3.5);k++}while(!free(x,z)&&k<30);n.x=x;n.z=z;n.life=15;const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.05,.05,2.2,M(0x222228),0,1.1,0,g,6).rotation.z=.5;BX(.7,.5,.5,M(0x3a3a40),-.5,2.1,0,g).rotation.z=.5;n.obj=g}
    n.mark=exMark();n.ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.34,32),MA(0xff3a2a,.8));n.ring.rotation.x=-Math.PI/2;n.ring.position.set(n.x,.1,n.z);scene.add(n.ring);NGV.push(n);sndWarnS();say('⚠ '+NGN[type]+' 발생! 가까이 가서 K로 차단!',2.4)}
  function spawnNG2(t){}
  function ngAccident(n){n.res=true;accidents++;n.back=false;if(n.mark)n.mark.visible=false;if(n.ring)n.ring.visible=false;
    if(n.type==='spark'){fireball(n.x,n.z,true);sndBoom();shake=.5;flashA=.6;if(hyp(P.x-n.x,P.z-n.z)<2.8)hurt('조기 점화 폭발에 휘말렸어요')}
    else if(n.type==='extra'){say('엑스트라가 화면에 난입!',1.8);flashA=.3}
    else if(n.type==='boom'){say('붐대 그림자가 화면에 찍혔어요!',1.8)}else{say('소품이 쓰러져 촬영이 끊겼어요!',1.8);sndHit()}
    ngPlus(NGN[n.type]+' 사고')}
  function hurt(why){if(P.stun>0)return;P.stun=.7;P.vx*=.2;P.vz*=.2;mist++;hits++;fadeDmg=.6;shake=.35;sndHit();say(why+' (실수 +1)',1.8)}
  /* 위험 구역 */
  function spawnHaz(){const kind=stage>=2&&Math.random()<.4?'drop':'blast';const px=P.x+P.vx*.6+rnd(-2,2),pz=P.z+P.vz*.6+rnd(-2,2);const q={x:clamp(px,X0+1,X1-1),z:clamp(pz,Z0+1,Z1-1)};const r=kind==='blast'?1.7:.85,T=kind==='blast'?2.4:1.7;
    const ring=new THREE.Mesh(new THREE.RingGeometry(r-.14,r,36),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(q.x,.11,q.z);scene.add(ring);const fill=new THREE.Mesh(new THREE.CircleGeometry(r,30),MA(0xff3a2a,.14));fill.rotation.x=-Math.PI/2;fill.position.y=.02;ring.add(fill);fill.rotation.x=0;
    const h={kind,x:q.x,z:q.z,r,T,t:0,ring};if(kind==='drop'){h.m=BX(.7,.5,.5,M(0x6a5a3a),q.x,7,q.z);h.sh=mkShadow(.5)}HAZ.push(h);sndWarnS()}
  function startGame(){mist=0;gauge=0;ng=0;warn=0;stage=0;clock=0;end=null;perfects=0;sloppies=0;combos=0;blocks=0;accidents=0;hits=0;chainIdx=0;chainT=99;cueWait=2;ngvT=9;hazT=8;dolly_x=0;dollyDir=1;padT=0;winT=0;P.x=2;P.z=3.4;P.vx=P.vz=0;P.hd=Math.PI;P.stun=0;endCue();clearTemp();fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(p=>scene.remove(p.m));wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('🎬 큐 마크에서, 같은 색 카메라 프레임이 마크를 덮으면 K!',3.4)}
  function finish(){if(state==='win')return;state='win';winT=0;const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,combos,blocks,ng:accidents,time:Math.round(clock)}};sndClap();flashA=.9;shout('컷! 오케이! 크랭크업!',3.6);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<b></b><div>SCENE 4 · TAKE 1<small>컷! 오케이! 크랭크업!</small></div>';wrap.appendChild(sl);setTimeout(sndWin,600);
    setTimeout(()=>{sl.remove();overlay(`<h2>🎬 크랭크업!</h2><p>한 번의 테이크로 전설의 명장면이 완성됐다. 영화제 하이라이트 릴이 상영된다!</p><div class="rep"><b>제작 보고서</b><br>완벽한 큐 ${perfects} · 원테이크 콤보 ${combos} · NG 차단 ${blocks}<br>사고 NG ${accidents} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},4200)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);filmT=Math.max(0,filmT-dt);waveT=Math.max(0,waveT-dt);bumpCd=Math.max(0,bumpCd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    amb(dt);wt+=dt;
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1);sndClap()}if(count<=0){state='play';P.cn=0;shout('🎬 레디… 액션!',1.2)}}
    stepDolly(dt);
    if(state==='play'||state==='win'){if(state==='play')clock+=dt;stepDir(dt);if(state==='play'){stepCue(dt);stepNG(dt);stepHaz(dt)}}
    for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.t+=dt;if(p.kind==='fire'){const f=p.t/1.0;p.m.scale.setScalar((p.big?3.2:1.6)*Math.min(1,f*2.2)+.3);p.m.material.opacity=Math.max(0,.9-f*.9);if(f>=1){scene.remove(p.m);puffs.splice(i,1)}}else{p.m.position.y+=p.vy*dt;p.m.position.x+=p.vx*dt;p.m.position.z+=p.vz*dt;p.m.scale.multiplyScalar(1+dt*.7);p.m.material.opacity=Math.max(0,.7-p.t*.35);if(p.t>2){scene.remove(p.m);puffs.splice(i,1)}}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepDolly(dt){if(padT>0){padT-=dt;const dx=padX-dolly_x;dolly_x+=Math.sign(dx)*Math.min(Math.abs(dx),6.5*dt)}else{dolly_x+=dollyDir*2.0*dt;if(dolly_x>11){dolly_x=11;dollyDir=-1}if(dolly_x<-11){dolly_x=-11;dollyDir=1}}}
  function stepDir(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const mx=P.stun>0?0:5.4;P.vx+=(ix*mx-P.vx)*Math.min(1,dt*9);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*9);
    if(L>.15&&mx>0&&P.kick<=0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;pushOut(P,TR);P.stun=Math.max(0,P.stun-dt);
    if(state==='play'){PADS.forEach((x,i)=>{if(hyp(P.x-x,P.z-PADZ)<1.3&&!(padT>6&&padX===x)){padX=x;padT=9;sndPad();say('달리 카메라가 이 자리로 정렬됩니다!',1.4)}});
      if(bumpCd<=0&&Math.abs(P.z-RAILZ)<.8&&Math.abs(P.x-dolly_x)<1.0){bumpCd=1.4;hurt('달리 카메라에 부딪혔어요')}}}
  function stepCue(dt){chainT+=dt;if(chainIdx>0&&chainT>22&&!cue){chainIdx=0}
    if(!cue){cueWait-=dt;if(cueWait<=0)spawnCue()}else{cue.t+=dt}}
  function stepNG(dt){NGV.forEach(n=>{if(n.res){if(n.back&&n.type==='extra'&&n.extra){const dx=(n.x>0?14:-14)-n.x;n.x+=Math.sign(dx)*2.4*dt;n.extra.g.position.x=n.x;if(Math.abs(dx)<.5){n.extra.g.visible=false;n.back=false}}return}n.t+=dt;
      if(n.type==='extra'){const tx=cue?cue.x:0,tz=cue?cue.z:.5,dx=tx-n.x,dz=tz-n.z,d=hyp(dx,dz);if(d<1.7){ngAccident(n)}else{n.x+=dx/d*n.sp*dt;n.z+=dz/d*n.sp*dt}}
      else if(n.type==='boom'){const tx=cue?cue.x:0,tz=cue?cue.z:.5,dx=tx-n.x,dz=tz-n.z,d=hyp(dx,dz);if(d<1.3)ngAccident(n);else{n.x+=dx/d*n.sp*dt;n.z+=dz/d*n.sp*dt}}
      else if(n.t>n.life)ngAccident(n);
      if(n.type==='spark'&&Math.random()<.5)spk(n.x,.9,n.z,1,[0xffd447,0xff7a3a],2)});
    for(let i=NGV.length-1;i>=0;i--){const n=NGV[i];if(n.res&&!n.back){if(n.mark)scene.remove(n.mark);if(n.ring)scene.remove(n.ring);if(n.obj)scene.remove(n.obj);if(n.pole)scene.remove(n.pole);if(n.sh)scene.remove(n.sh);if(n.extra&&!n.extra.g.visible){}NGV.splice(i,1)}}
    ngvT-=dt;if(ngvT<=0){ngvT=rnd(.85,1.2)*[18,15,13,11][stage];spawnNG()}}
  function stepHaz(dt){if(stage>=1||gauge>10){hazT-=dt;if(hazT<=0){hazT=rnd(.85,1.2)*[99,14,11,9][stage];if(stage>=1)spawnHaz()}}
    for(let i=HAZ.length-1;i>=0;i--){const h=HAZ[i];h.t+=dt;const f=Math.min(1,h.t/h.T);h.ring.material.opacity=.4+.5*Math.abs(Math.sin(h.t*12));if(h.m){h.m.position.y=7-6.7*f*f;h.sh.position.set(h.x,.05,h.z);h.sh.scale.setScalar(.5+f)}
      if(h.t>=h.T){if(state==='play'&&hyp(P.x-h.x,P.z-h.z)<h.r)hurt(h.kind==='blast'?'폭파 반경에 들어갔어요':'낙하 소품에 맞았어요');if(h.kind==='blast'){fireball(h.x,h.z,false);sndBoom();shake=Math.max(shake,.35)}else{spk(h.x,.3,h.z,8,[0x9a8a6a,0xffffff],2);sndHit()}scene.remove(h.ring);if(h.m)scene.remove(h.m);if(h.sh)scene.remove(h.sh);HAZ.splice(i,1)}}}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;tShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'shoot':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    arm.rotation.y=Math.sin(t*.3)*.7;dolly.position.x=dolly_x;dLed.material.color.setHex(Math.sin(t*6)>0?0xff3a3a:0x4aa0ff);wLed.material.color.setHex(Math.sin(t*5)>0?0xff3030:0x501010);
    spots.forEach((g,i)=>g.material.color.setHex(.8+.2*Math.sin(t*2+i)>.92?0xffffff:0xfff0c0));
    padM.forEach(p=>{const on=padT>0&&padX===p.x;p.m.material.opacity=on?.7:.3+.1*Math.sin(t*3);p.r.material.opacity=on?1:.6});
    /* 카메라 프레임 */
    const needK=cue?KIND[cue.kind].cam:null,fr=framed(cue);
    FW.g.position.x=wideX(wt);FW.g.position.z=-1.0;FT.g.position.x=dolly_x;FT.g.position.z=-.4;
    if(cue&&cue.kind==='emo'){FC.g.visible=cue.t>.8;FC.g.position.x+=(cue.x-FC.g.position.x)*.12;FC.g.position.z+=(cue.z-FC.g.position.z)*.12}else{FC.g.visible=false}
    const pulse=.65+.35*Math.sin(t*8);[[FW,'wide'],[FT,'track'],[FC,'close']].forEach(([f,k])=>{const need=needK===k;f.m.opacity=need?(fr?1:.7):.25;f.fill.material.opacity=need?(fr?.22*pulse+.1:.1):.03;f.g.scale.setScalar(need&&fr?1+.02*Math.sin(t*10):1)});
    /* 큐 마크 */
    if(cue){const w=ringWin(cue);TR1.scale.setScalar(w.sc);TR1.material.color.setHex(w.ok&&fr?0x6aff9a:(w.ok?0xffb04a:0xffffff));cFill.material.opacity=fr?.35:.14;cRing.scale.setScalar(1+.04*Math.sin(t*6));cBeam.material.opacity=.14+.08*Math.sin(t*5);
      if(cue.kind==='sfx'){fuseL.material.color.setHex(Math.sin(t*14)>0?0xffee88:0xff5a2a)}
      if(cue.kind==='emo'){spot.visible=true;spot.position.set(cue.x,3,cue.z)}}
    /* 배우 */
    if(A1&&A2){const fight=cue&&cue.kind==='act';const sw=Math.floor(t*1.6)%2;A1.g.position.set(act1.x-.7+(fight?Math.sin(t*5)*.25:0),0,act1.z);A2.g.position.set(act1.x+.7-(fight?Math.sin(t*5)*.25:0),0,act1.z+.05);A1.g.rotation.y=Math.PI/2;A2.g.rotation.y=-Math.PI/2;pose(A1,fight?(sw?'shoot':'lift'):'idle',t*(fight?7:1));pose(A2,fight?(sw?'flinch':'shoot'):'idle',t*(fight?7:1))}
    if(LEAD){LEAD.g.position.set(lead.x,0,lead.z);LEAD.g.rotation.y=Math.atan2(P.x-lead.x,P.z-lead.z)*.3+Math.PI*.1;pose(LEAD,cue&&cue.kind==='emo'?'cheers':'idle',t*(cue&&cue.kind==='emo'?1.4:1))}
    NGV.forEach(n=>{if(n.mark){n.mark.position.set(n.x,2.8+Math.sin(t*8)*.12,n.z);n.mark.scale.setScalar(1+.15*Math.abs(Math.sin(t*9)))}if(n.ring){n.ring.position.set(n.x,.1,n.z);n.ring.material.opacity=.4+.4*Math.abs(Math.sin(t*7))}
      if(n.type==='extra'&&n.extra){n.extra.g.position.set(n.x,0,n.z);n.extra.g.rotation.y=n.res?(n.x>0?Math.PI/2:-Math.PI/2):Math.atan2((cue?cue.x:0)-n.x,(cue?cue.z:.5)-n.z);pose(n.extra,'run',t*4);if(n.sh)n.sh.position.set(n.x,.05,n.z)}
      if(n.type==='boom'&&n.obj){n.obj.position.set(n.x,.06,n.z);if(n.pole){n.pole.position.set(n.x,4.2,n.z+3.4);n.pole.rotation.x=.55}}
      if(n.type==='spark'&&n.obj){n.obj.scale.setScalar(.3+.15*Math.abs(Math.sin(t*16)))}});
    /* 파동 */
    waveM.visible=waveT>0;if(waveT>0){const f=1-waveT/.7;waveM.position.set(P.x,.2,P.z);waveM.scale.setScalar(.5+f*7);waveM.material.opacity=(1-f)*.9}
    film.classList.toggle('on',filmT>0);
    hemi.intensity=.78+.12*(gauge/100);
    /* HUD */
    const ngc=ng;hpE.textContent='🎬 씬 '+(stage+1)+' / 4';rtE.textContent='NG '+ngc+' / 3';midE.innerHTML=`<span>${SCENES[stage]}</span><small>실수 ${mist}</small>`;
    scU.style.width=gauge+'%';scS.textContent='영화 완성도 '+Math.floor(gauge)+'%'+(chainIdx>0?' · 콤보 '+chainIdx+' / 3 (22초 안에 이어 붙이기)':'')+(warn?' · NG 주의 '+warn+' / 4':'');
    let ch='';let pr='',hot=false;
    if(state==='play'){
      if(cue){const k=KIND[cue.kind],near=hyp(P.x-cue.x,P.z-cue.z)<1.9,w=ringWin(cue),rk=near&&fr&&w.ok;
        const cc={wide:'초록',track:'파란',close:'노란'}[k.cam];
        const hint2={track:'파란 트래킹 프레임이 마크를 덮을 때까지 기다려요 (레일 위 달리가 지나가요)',wide:'초록 와이드 프레임이 마크를 덮을 때까지 기다려요 (천천히 좌우로 움직여요)',close:'노란 클로즈업 프레임이 켜질 때까지 기다려요'}[k.cam];
        ch+=`<span style="border-color:${k.hx};color:#fff;background:#140e04ee"><b>🎬 ${k.cue}</b> ${k.n} 큐 — ${k.cn} 카메라로 찍어요</span>`;
        ch+=`<span class="${near?'ok':''}"><b>${near?'✅':'①'}</b>큐 마크 위로 이동</span>`;
        ch+=`<span class="${fr?'ok':''}"><b>${fr?'✅':'②'}</b>${k.cn} 카메라(${cc} 프레임) 안에 마크가 들어오게<small>${fr?'프레임 안에 들어왔어요!':hint2}</small></span>`;
        ch+=`<span class="${rk?'ok':''}"><b>${rk?'✅':'③'}</b>흰 링이 마크의 색 링에 겹치는 순간 K<small>흰 링이 줄어들며 반복돼요 (흰 링이 초록색으로 바뀌면 지금!)</small></span>`;
        pr=rk?'🎬 지금! K!':(near?(fr?'흰 링이 겹칠 때 K…':'카메라를 기다려요…'):'큐 마크로 가세요');hot=rk}
      else ch+='<span>다음 큐 준비 중… 잠깐 쉬어요</span>';
      NGV.forEach(n=>{if(!n.res){ch+=`<span class="hot"><b>⚠</b>${NGN[n.type]}! 붉은 느낌표로 가서 K <small>방치하면 NG</small></span>`;if(!hot&&hyp(P.x-n.x,P.z-n.z)<n.reach){pr='📣 K! 잠깐 스톱!';hot=true}}});
      if(padT>0)ch+='<span class="ok">달리 카메라 정렬 중…</span>'}
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',hot);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}cam.position.set(P.x*.1+sx,21.5+sy,15.4);cam.lookAt(P.x*.08,0,.6);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[영화감독 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__fmDbg={P,NGV,HAZ,keys,joy,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),ringWin,framed,spawnNG,spawnHaz,get cue(){return cue},get state(){return state},get stage(){return stage},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},get ng(){return ng},get warn(){return warn},get dolly(){return dolly_x},get wt(){return wt},get stats(){return{perfects,sloppies,combos,blocks,accidents,hits}},wideX,PADS,PADZ,RAILZ};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#1a2236"/><g><rect x="60" y="120" width="150" height="190" fill="#c8a07a"/><rect x="220" y="80" width="170" height="230" fill="#9a7a8a"/><rect x="400" y="140" width="150" height="170" fill="#7a96aa"/><rect x="560" y="100" width="180" height="210" fill="#b89a6a"/></g><g fill="#ffe08a"><rect x="80" y="150" width="20" height="26"/><rect x="120" y="150" width="20" height="26"/><rect x="240" y="110" width="20" height="26"/><rect x="290" y="150" width="20" height="26"/><rect x="420" y="170" width="20" height="26"/><rect x="590" y="130" width="20" height="26"/><rect x="640" y="170" width="20" height="26"/></g><rect y="310" width="800" height="290" fill="#8a8a90"/><rect y="350" width="800" height="150" fill="#3a3d46"/><g fill="#e8c84a"><rect x="40" y="420" width="70" height="8"/><rect x="200" y="420" width="70" height="8"/><rect x="360" y="420" width="70" height="8"/><rect x="520" y="420" width="70" height="8"/><rect x="680" y="420" width="70" height="8"/></g><rect x="240" y="300" width="130" height="150" fill="none" stroke="#4aff8a" stroke-width="5"/><circle cx="520" cy="410" r="52" fill="none" stroke="#ffd447" stroke-width="7"/><circle cx="520" cy="410" r="30" fill="#ffd44755"/><circle cx="170" cy="520" r="44" fill="none" stroke="#ff3a2a" stroke-width="6" stroke-dasharray="10 8"/><rect x="620" y="470" width="60" height="40" rx="6" fill="#15151a"/><circle cx="636" cy="490" r="12" fill="#0a0a10" stroke="#555" stroke-width="3"/><circle cx="400" cy="500" r="22" fill="#f2c9a8"/><rect x="380" y="518" width="40" height="64" rx="12" fill="#2a2a3a"/><path d="M425 520l50-24" stroke="#e8e8ee" stroke-width="12" stroke-linecap="round"/></svg></div><div class="ic" style="--a:#e8a020;--b:#ffd447"><div class="ihd"><span class="tag">ON SET · 다중 카메라 큐사인</span><h2>🎬 영화감독 게임</h2></div><p class="lead">올바른 카메라가 잡는 순간 <b>큐사인</b>!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 큐 마크에 서서, <b>같은 색 프레임</b>이 덮일 때 <b>K</b> (파랑·초록·노랑)</span></li><li><i>2</i><span><b>붉은 링</b>은 피하고, <b>!</b> 표시는 가까이서 <b>K</b>로 막기</span></li><li class="w"><i>🎞️</i><span>영화 완성도 100%면 크랭크업! 시간 제한 없음</span></li></ul></div>`,'▶ 촬영 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_film={title:'영화감독 게임',run};
})();
