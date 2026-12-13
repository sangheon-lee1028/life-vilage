/* ===== 🎬 크리에이터 게임 — 명장면 촬영 & 극장 개봉 편집 (직업별 미니게임 · 크리에이터 3→4단계) =====
 * 3D 촬영장 겸 편집실. 주인공은 인생 마을 캐릭터(생김새 그대로)가 베레모를 쓰고 뛴다. 시간 제한 없음.
 * W A S D 이동 · K 상황별 액션 (점프 키 없음). 🎬 촬영장(액션·로맨스·SF)에서 K = 직접 촬영(WASD 로 구도, 결정적 순간에 K) → 가운데 극장 개봉 레일에서 K = 업로드.
 * 찍은 화면이 그대로 필름 컷이 되고, 1,000만을 달성하면 내가 찍은 컷들이 극장 시사회에서 상영된다.
 * 레일에 흘러오는 지루한 장면(회색 스틸)은 K로 싹둑. 등급은 실수 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const XW=16,Z0=-9,Z1=10.5,RZ=-5,RX0=-15,RX1=15,UPX=4.2;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const TAKE=4.2,PEAK=2.8;
const GEN=[{nm:'💥 액션 블록버스터',col:0xff7a2a,tip:'폭발과 함께 점프하는 순간!',sub:'“뛰어어어어!!”',who:'주인공'},{nm:'💗 비 오는 밤 로맨스',col:0xff6a9a,tip:'두 사람이 만나는 순간!',sub:'“…돌아와 줘서 고마워.”',who:'두 사람'},{nm:'🚀 우주 SF 대작',col:0x5ac8ff,tip:'광선이 발사되는 순간!',sub:'“전 함대, 발사!”',who:'우주 비행사'}];
const CSS=`#mgCr{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgCr canvas.main{display:block;width:100%;height:100%}
#mgCr .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgCr .hud b{font-size:20px;white-space:nowrap}
#mgCr .hud .mid{text-align:center;font-size:17px}
#mgCr .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgCr .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgCr .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgCr .bar.f i{background:#7ed957}


#mgCr .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgCr .msg.on{opacity:1}
#mgCr .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgCr .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgCr .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgCr .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgCr .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgCr .ov b{font-weight:800;color:#fff3b0}
#mgCr .ov .keys{font-size:15px;color:#ffe9a8}
#mgCr .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgCr .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgCr .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgCr .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgCr .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgCr .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgCr .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgCr .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgCr .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgCr .ic ul.rl li.w{border-left-color:#ff5a48}
#mgCr .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgCr .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgCr .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgCr .ov{padding:20px 16px 44px}#mgCr .ic{gap:10px;padding:26px 22px 22px}#mgCr .ic h2{font-size:34px}#mgCr .ic p.lead{font-size:18px;line-height:1.4}#mgCr .ic ul.rl{gap:6px}#mgCr .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgCr .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgCr .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgCr .ic h2{font-size:36px}#mgCr .ic ul.rl li{font-size:16px}}
#mgCr .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgCr .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgCr .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgCr .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgCr .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgCr .bar{height:5px;margin-top:2px}#mgCr .hud b{font-size:16px}}
@media (pointer:coarse){#mgCr .stick{display:block}#mgCr .btn{display:flex}}







#mgCr canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgCr .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgCr .radio.on{opacity:1}
#mgCr .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgCr .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgCr .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgCr .radio{top:36px;font-size:11.5px}#mgCr canvas.map{top:34px;width:90px;height:58px}#mgCr .hud b{font-size:16px}}

#mgCr .ov{background:rgba(6,10,6,.94)}
#mgCr .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgCr .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgCr .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgCr .ic ul.rl li b{color:#ffe27a}
#mgCr .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgCr .ic p.lead{font-size:20px}#mgCr .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgCr .ic ul.rl li{font-size:16px}}
#mgCr canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgCr .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgCr .fade.on{opacity:.85}
#mgCr .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgCr .bigmsg.on{opacity:1;transform:scale(1)}
#mgCr .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgCr .gauge.on{display:block}
#mgCr .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgCr .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgCr .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgCr .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgCr .msg{font-size:28px;color:#fff}
#mgCr .hud b{font-size:22px}
@media (max-width:600px){#mgCr .bigmsg{font-size:44px}}
`;
const CSS2=`#mgCr .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgCr .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgCr .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff4a8a,#ffd23f);text-decoration:none;transition:width .25s}
#mgCr .scoop .gb2 s{position:absolute;top:0;bottom:0;width:2px;background:#fff9;text-decoration:none}
#mgCr .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgCr .chat{position:absolute;right:10px;bottom:62px;width:min(46vw,230px);display:flex;flex-direction:column;gap:3px;pointer-events:none;font:700 13px 'Noto Sans KR',sans-serif}
#mgCr .chat p{margin:0;padding:3px 8px;background:#0a0e1acc;border-radius:8px;color:#fff;animation:crIn .25s ease-out;text-shadow:0 1px 2px #000}#mgCr .chat p b{color:#ffd23f;margin-right:5px}#mgCr .chat p.bad b{color:#9aa4b8}#mgCr .chat p.bad{color:#cfd4e0}
@keyframes crIn{from{transform:translateX(30px);opacity:0}}
#mgCr .combo{position:absolute;left:12px;bottom:64px;display:flex;gap:6px;pointer-events:none}
#mgCr .combo span{padding:4px 10px;border-radius:14px;background:#0a0e1acc;border:2px solid #555;color:#889;font:800 13px 'Noto Sans KR',sans-serif}#mgCr .combo span.on{border-color:#ffd23f;color:#ffd23f;box-shadow:0 0 12px #ffd23f88}
#mgCr .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgCr .hype{position:absolute;left:12px;top:70px;font:800 14px 'Noto Sans KR',sans-serif;color:#ffe27a;text-shadow:0 1px 4px #000;pointer-events:none}
#mgCr.shooting .scoop,#mgCr.shooting .chat,#mgCr.shooting .combo,#mgCr.shooting .hype,#mgCr.shooting .hud,#mgCr.shooting .prompt,#mgCr.show .scoop,#mgCr.show .combo,#mgCr.show .hype,#mgCr.show .hud,#mgCr.show .prompt{display:none!important}
#mgCr .vf{position:absolute;border:2px solid #fff8;box-shadow:0 0 0 2000px rgba(0,0,0,.55);pointer-events:none;display:none;font:800 15px 'Noto Sans KR',sans-serif;text-shadow:0 1px 3px #000}
#mgCr .vf.on{display:block}
#mgCr .vf i{position:absolute;width:30px;height:30px;border:5px solid #fff}#mgCr .vf i.a{left:8px;top:8px;border-right:0;border-bottom:0}#mgCr .vf i.b{right:8px;top:8px;border-left:0;border-bottom:0}#mgCr .vf i.c{left:8px;bottom:8px;border-right:0;border-top:0}#mgCr .vf i.d{right:8px;bottom:8px;border-left:0;border-top:0}
#mgCr .vf .box{position:absolute;left:22%;right:22%;top:18%;bottom:18%;border:3px dashed #fff9;border-radius:14px}
#mgCr .vf.ok .box{border-color:#5aff8a;box-shadow:0 0 18px #5aff8a88,inset 0 0 18px #5aff8a55}
#mgCr .vf .rec{position:absolute;left:44px;top:14px;color:#ff4a4a}#mgCr .vf .nm{position:absolute;right:44px;top:14px}
#mgCr .vf .now{position:absolute;left:0;right:0;bottom:16%;text-align:center;font-size:34px;color:#ffe27a;opacity:0}#mgCr .vf.hot .now{opacity:1;animation:crHot .2s infinite alternate}@keyframes crHot{to{transform:scale(1.12)}}
#mgCr .tl{position:absolute;left:50%;transform:translateX(-50%);width:min(80vw,420px);display:none;text-align:center;pointer-events:none;font:700 14px 'Noto Sans KR',sans-serif;text-shadow:0 1px 3px #000}
#mgCr .tl.on{display:block}#mgCr .tl div{position:relative;height:18px;border:2px solid #fff;border-radius:9px;background:#000a;overflow:hidden;margin-bottom:5px}#mgCr .tl s{position:absolute;top:0;bottom:0;background:#ffd23fcc}#mgCr .tl u{position:absolute;top:0;bottom:0;width:6px;margin-left:-3px;background:#ff3a5a;box-shadow:0 0 8px #ff3a5a}
#mgCr .hud .mid{background:#0a0e1ac0;border-radius:12px;padding:3px 12px}
@media (pointer:coarse){#mgCr .prompt{bottom:170px!important}#mgCr .tl{bottom:178px!important;top:auto!important}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
const GOODC=['이 장면 미쳤다','눈물 났다 ㅠㅠ','소름 ㄷㄷ','N차 관람 각','OST 미쳤네','편집 천재냐','1,000만 가자!','연출 실화냐','레전드 엔딩'];
const BADC=['졸려요…','지루해 ㅠ','중간에 나왔다','왜 이렇게 길어','폰 보는 중','환불 각','하품~'];
const NAMES=['영화광','팝콘','평론가','주말시청자','필름덕','JK','민트','씨네필'];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCrCss')){const s=document.createElement('style');s.id='mgCrCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgCr';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0c18);scene.fog=new THREE.Fog(0x0a0c18,45,110);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xdde6ff,0x3a3050,.9));
  const sun=new THREE.DirectionalLight(0xfff0e0,.6);sun.position.set(6,26,12);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndSnip=()=>{noise(.07,5000,2,'highpass',.5);tone(900,300,.09,'square',.2);setTimeout(()=>{noise(.05,4000,2,'highpass',.4)},70)};
  const sndTak=()=>{tone(420,240,.06,'square',.25);noise(.04,1800,2,'bandpass',.3)};
  const sndMake=()=>{tone(660,1320,.18,'triangle',.22);setTimeout(()=>tone(990,1760,.14,'triangle',.18),90)};
  const sndHit=()=>{tone(200,70,.3,'sawtooth',.25);noise(.25,500,1,'lowpass',.35)};
  const sndDrop=()=>{tone(300,100,.35,'sawtooth',.2)};
  const sndPick=()=>{tone(880,1320,.1,'triangle',.18)};
  const sndOpen=()=>tone(600,900,.1,'triangle',.08);
  const sndPhase=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.22,'triangle',.2),i*110))};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.24),i*110))};
  const sndSmash=()=>{noise(.12,900,1,'lowpass',.4);tone(300,120,.12,'square',.2)};
  function cheerSnd(big){noise(big?2.4:1,700,.4,'bandpass',big?.3:.2,1400)}

  /* ---- 스튜디오 ---- */
  const floorTex=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#2a1f1a';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=64){g.fillStyle=(i/64)%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.12)';g.fillRect(i,0,64,h)}for(let i=0;i<260;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(Math.random()*w,Math.random()*h,10+Math.random()*60,1)}g.fillStyle='#ffd23f';for(let i=0;i<8;i++){g.fillRect(70+i*130,60,26,5);g.fillRect(70+i*130,60,5,26);g.fillRect(70+i*130,420,26,5);g.fillRect(95+i*130,400,5,26)}g.strokeStyle='rgba(255,210,100,.3)';g.lineWidth=4;g.strokeRect(6,6,w-12,h-12)});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(XW*2+2,Z1-Z0+2),new THREE.MeshLambertMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(Z0+Z1)/2);scene.add(floor);
  BX(XW*2+6,.8,Z1-Z0+6,M(0x0c0e1c),0,-.45,(Z0+Z1)/2);
  /* 알고리즘 업로드 레일 (흐르는 화살표) */
  const railTex=canvasTex(256,64,(g,w,h)=>{g.fillStyle='#17171c';g.fillRect(0,0,w,h);g.fillStyle='#f0e6c8';for(let i=0;i<8;i++){g.fillRect(i*32+8,5,16,9);g.fillRect(i*32+8,h-14,16,9)}g.fillStyle='rgba(255,210,70,.65)';for(let i=0;i<4;i++){const x=i*64+14;g.beginPath();g.moveTo(x,20);g.lineTo(x+28,32);g.lineTo(x,44);g.lineTo(x+7,32);g.fill()}});railTex.wrapS=THREE.RepeatWrapping;railTex.repeat.set(7,1);
  const rail=new THREE.Mesh(new THREE.PlaneGeometry(RX1-RX0,3.4),new THREE.MeshBasicMaterial({map:railTex}));rail.rotation.x=-Math.PI/2;rail.position.set((RX0+RX1)/2,.03,RZ);scene.add(rail);
  const upz=new THREE.Mesh(new THREE.PlaneGeometry(UPX*2,3.8),MA(0xffd23f,.22));upz.rotation.x=-Math.PI/2;upz.position.set(0,.06,RZ);scene.add(upz);
  const upEdge=new THREE.Group();upEdge.position.set(0,.07,RZ);scene.add(upEdge);upEdge.material=MA(0xffd23f,.9);for(const[w,d,x,z]of[[UPX*2,.12,0,-1.9],[UPX*2,.12,0,1.9],[.12,3.8,-UPX,0],[.12,3.8,UPX,0]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.02,d),upEdge.material);m.position.set(x,0,z);upEdge.add(m)}
  const upLabel=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.9),new THREE.MeshBasicMaterial({map:canvasTex(512,100,(g,w,h)=>{g.fillStyle='rgba(10,14,26,.85)';g.fillRect(0,0,w,h);g.fillStyle='#ffd23f';g.font='bold 46px sans-serif';g.textAlign='center';g.fillText('🎞 극장 개봉 필름 레일',w/2,66)}),transparent:true}));upLabel.position.set(0,3.2,RZ-.3);scene.add(upLabel);
  /* 뒷벽 모니터 + 타임라인 */
  const bn=canvasTex(1024,256,(g,w,h)=>{const c=g.createLinearGradient(0,0,w,0);c.addColorStop(0,'#5a0a14');c.addColorStop(.5,'#9a1424');c.addColorStop(1,'#5a0a14');g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<32;i++)g.fillRect(i*32,0,12,h);g.fillStyle='#0b0b10';g.fillRect(190,24,644,150);g.strokeStyle='#ffd23f';g.lineWidth=6;g.strokeRect(190,24,644,150);g.fillStyle='#ffd23f';for(let i=0;i<24;i++){g.beginPath();g.arc(200+i*27,24,5,0,7);g.arc(200+i*27,174,5,0,7);g.fill()}g.font='bold 70px sans-serif';g.textAlign='center';g.fillText('개봉박두',w/2,98);g.fillStyle='#fff';g.font='bold 34px sans-serif';g.fillText('조회수 1,000만 · 크리에이터 직접 편집',w/2,150);g.fillStyle='#ffd23f';g.font='bold 30px sans-serif';g.fillText('ACTION!',w/2,230)});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(26,6.5),new THREE.MeshBasicMaterial({map:bn}));back.position.set(0,6,Z0-3.4);scene.add(back);BX(27,7.5,.5,M(0x0a0e1c),0,6,Z0-3.8);
  const SLOTS=[];for(let i=0;i<14;i++){const m=BX(1.3,.95,.3,M(0x333a55),-9.75+i*1.5,3.2,Z0-3.1);SLOTS.push(m)}
  BX(22,.14,.3,M(0x889),0,2.7,Z0-3.1);
  /* 링라이트 · 책상 · 카메라 소품 */
  function ringLight(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.06,.06,4,M(0x222),0,2,0,g,5);const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.35,.7,.9,12),MB(0xfff2d8));lamp.position.set(0,4.2,.3);lamp.rotation.x=.5;g.add(lamp);const cone=new THREE.Mesh(new THREE.CylinderGeometry(.3,2.2,7,14,1,true),MA(0xfff0c0,.06));cone.position.set(0,.6,3);cone.rotation.x=-.55;g.add(cone);return lamp}
  const rls=[ringLight(-XW-.8,-3),ringLight(XW+.8,-3),ringLight(-XW-.8,5),ringLight(XW+.8,5)];
  function movieCam(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);for(const a of[-.5,0,.5])CY(.05,.05,1.5,M(0x222),a*.6,.75,a*.4,g,5).rotation.z=a*.5;BX(.9,.7,1.5,M(0x2a2e38),0,1.7,0,g);CY(.28,.34,.7,M(0x111),0,1.7,1.05,g,10).rotation.x=Math.PI/2;const r1=CY(.45,.45,.14,M(0x1a1a22),0,2.4,-.1,g,16);r1.rotation.z=Math.PI/2;const r2=CY(.45,.45,.14,M(0x1a1a22),0,2.4,.55,g,16);r2.rotation.z=Math.PI/2;SP(.08,MB(0xff2a2a),.3,2.0,-.5,g)}
  movieCam(-XW-.6,0,Math.PI/2*.9);movieCam(XW+.6,2,-Math.PI/2*.9);
  function chair(x,z){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=x<0?.6:-.6;scene.add(g);BX(1.1,.12,1,M(0x7a5a32),0,1,0,g);BX(1.1,.9,.1,M(0x2a2a30),0,1.5,-.5,g);BX(.12,1,.12,M(0x5a3c1a),-.5,.5,.4,g);BX(.12,1,.12,M(0x5a3c1a),.5,.5,.4,g);BX(.12,1,.12,M(0x5a3c1a),-.5,.5,-.4,g);BX(.12,1,.12,M(0x5a3c1a),.5,.5,-.4,g);const tm=new THREE.Mesh(new THREE.PlaneGeometry(.9,.3),new THREE.MeshBasicMaterial({map:canvasTex(256,80,(c,w,h)=>{c.fillStyle='#2a2a30';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('CREATOR',w/2,56)})}));tm.position.set(0,1.55,-.44);g.add(tm)}
  chair(-XW+1.4,8.8);chair(XW-1.4,8.8);
  for(const x of[-XW-2,XW+2]){BX(2.6,1.1,6,M(0x2a2e48),x,.55,1);for(let i=0;i<3;i++){const r=CY(.5,.5,.16,M(0x1a1a22),x,1.3+i*.17,-1+i*1.4,null,16);r.rotation.z=.2}}
  const motes=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.25,.25),MB(0xffffff,{transparent:true,opacity:.35}));m.position.set(rnd(-XW,XW),rnd(1,9),rnd(Z0,Z1));scene.add(m);motes.push(m)}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(20,Math.min(34,SS.age||24)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'크리에이터',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a5a8a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=2.7/PH;me.g.scale.multiplyScalar(SC);const H=PH*SC;
  {CY(.34,.3,.14,M(0x15151a),0,H*.97/SC,0,me.g,14);BX(H*.42/SC,.13,H*.28/SC,M(0xb01830),0,H*.74/SC,0,me.g)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.04;scene.add(shadowM);

  /* ---- 필름 컷 텍스처 ---- */
  function perf(g,w,h,col){g.fillStyle=col;g.fillRect(0,0,w,h);}
  function stillFrame(kind,gold){return canvasTex(384,216,(g,w,h)=>{
    const L=24;g.save();g.beginPath();g.rect(0,L,w,h-2*L);g.clip();
    if(gold){
      if(kind===0){const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#1a0a30');sk.addColorStop(.55,'#ff7a2a');sk.addColorStop(1,'#2a1208');g.fillStyle=sk;g.fillRect(0,0,w,h);
        const fb=g.createRadialGradient(260,120,6,260,120,95);fb.addColorStop(0,'#fff6c0');fb.addColorStop(.35,'#ffb020');fb.addColorStop(.7,'rgba(255,70,20,.7)');fb.addColorStop(1,'rgba(255,70,20,0)');g.fillStyle=fb;g.fillRect(0,0,w,h);
        g.fillStyle='#120a0a';g.fillRect(0,170,w,60);g.save();g.translate(250,92);g.rotate(-.5);g.fillRect(-48,-14,96,28);g.fillStyle='#ffe27a';g.fillRect(20,-9,18,10);g.fillStyle='#120a0a';g.beginPath();g.arc(-28,16,10,0,7);g.arc(28,16,10,0,7);g.fill();g.restore();
        g.fillStyle='#0a0606';g.beginPath();g.arc(120,92,9,0,7);g.fill();g.save();g.translate(120,112);g.rotate(.5);g.fillRect(-8,-16,16,36);g.restore();g.fillRect(104,126,10,30);g.fillRect(126,120,10,28);
        g.fillStyle='rgba(255,255,255,.9)';g.fillRect(30,118,320,2);for(let i=0;i<30;i++){g.fillStyle='#ffd070';g.fillRect(200+Math.random()*180,40+Math.random()*120,3,3)}}
      else if(kind===1){const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#06142a');sk.addColorStop(1,'#12485a');g.fillStyle=sk;g.fillRect(0,0,w,h);
        for(let i=0;i<14;i++){const x=Math.random()*w,y=20+Math.random()*120,r=8+Math.random()*16;const bk=g.createRadialGradient(x,y,1,x,y,r);bk.addColorStop(0,'rgba(255,200,120,.8)');bk.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=bk;g.fillRect(x-r,y-r,r*2,r*2)}
        g.fillStyle='#050a12';g.beginPath();g.arc(168,92,17,0,7);g.arc(206,92,17,0,7);g.fill();g.beginPath();g.ellipse(168,150,30,50,0,0,7);g.ellipse(206,150,30,50,0,0,7);g.fill();
        g.fillStyle='#ff5a7a';g.font='28px sans-serif';g.textAlign='center';g.fillText('♥',187,70);
        g.strokeStyle='rgba(200,230,255,.55)';g.lineWidth=1;for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+14);g.stroke()}}
      else{g.fillStyle='#04060f';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(Math.random()*w,Math.random()*h,2,2)}
        const pl=g.createRadialGradient(300,70,10,300,70,70);pl.addColorStop(0,'#ffb060');pl.addColorStop(1,'#7a2a10');g.fillStyle=pl;g.beginPath();g.arc(300,70,56,0,7);g.fill();g.strokeStyle='rgba(255,220,160,.7)';g.lineWidth=4;g.beginPath();g.ellipse(300,70,92,16,-.3,0,7);g.stroke();
        g.fillStyle='#cfd8e8';g.beginPath();g.moveTo(60,150);g.lineTo(150,128);g.lineTo(150,154);g.fill();g.fillStyle='#8aa0c0';g.beginPath();g.moveTo(110,80);g.lineTo(190,62);g.lineTo(184,92);g.fill();
        g.strokeStyle='#ff3a3a';g.lineWidth=4;g.beginPath();g.moveTo(150,141);g.lineTo(290,98);g.stroke();g.strokeStyle='#5ad0ff';g.beginPath();g.moveTo(190,77);g.lineTo(250,120);g.stroke();
        const ex=g.createRadialGradient(290,100,2,290,100,34);ex.addColorStop(0,'#fff');ex.addColorStop(.5,'#ffb020');ex.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=ex;g.fillRect(250,60,80,80)}
      const fl=g.createLinearGradient(0,0,w,0);fl.addColorStop(0,'rgba(255,255,255,0)');fl.addColorStop(.5,'rgba(255,255,255,.35)');fl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=fl;g.fillRect(0,100,w,5);
    }else{
      g.fillStyle='#8b9098';g.fillRect(0,0,w,h);
      if(kind===0){g.fillStyle='#737880';g.fillRect(0,150,w,70);g.strokeStyle='#5a5f66';g.lineWidth=3;g.beginPath();g.moveTo(0,40);g.lineTo(150,90);g.moveTo(w,40);g.lineTo(w-150,90);g.moveTo(0,200);g.lineTo(150,150);g.moveTo(w,200);g.lineTo(w-150,150);g.stroke();g.fillStyle='#60656c';g.fillRect(150,90,84,60);g.fillStyle='#4a4e54';g.fillRect(185,100,14,44);
        g.fillStyle='#3a3e44';g.beginPath();g.arc(100,126,6,0,7);g.fill();g.fillRect(95,132,10,30);g.strokeStyle='#4a4e54';g.beginPath();g.arc(300,60,16,0,7);g.stroke();g.beginPath();g.moveTo(300,60);g.lineTo(300,50);g.moveTo(300,60);g.lineTo(308,64);g.stroke()}
      else if(kind===1){g.fillStyle='#9aa0a8';g.fillRect(0,0,w,110);g.fillStyle='#6a6f76';g.fillRect(0,150,w,70);g.fillStyle='#4a4e54';g.fillRect(120,126,150,10);g.fillRect(130,136,8,30);g.fillRect(252,136,8,30);g.beginPath();g.arc(196,96,10,0,7);g.fill();g.fillRect(186,106,20,26);g.fillStyle='#d0d4da';g.fillRect(188,116,16,10)}
      else{g.fillStyle='#a0a6ae';g.fillRect(0,0,w,100);g.fillStyle='#6a6f76';g.fillRect(0,100,w,120);g.fillStyle='#5a5f66';g.beginPath();g.moveTo(150,216);g.lineTo(230,100);g.lineTo(240,100);g.lineTo(300,216);g.fill();g.fillStyle='#454a50';g.fillRect(310,40,6,110);g.fillRect(300,36,26,6)}
      for(let i=0;i<700;i++){g.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+',.12)';g.fillRect(Math.random()*w,Math.random()*h,2,2)}
      g.fillStyle='rgba(60,64,70,.55)';g.fillRect(0,0,w,h);
    }
    g.restore();
    g.fillStyle=gold?'#0a0a0a':'#2a2d32';g.fillRect(0,0,w,L);g.fillRect(0,h-L,w,L);g.fillStyle=gold?'#ffd23f':'#9aa0a8';for(let i=0;i<24;i++){g.fillRect(6+i*16,5,9,14);g.fillRect(6+i*16,h-19,9,14)}
    g.font='bold 15px sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';g.fillStyle=gold?'#fff':'#ddd';
    const sub=gold?['“뛰어어어어!!”','“…돌아와 줘서 고마워.”','“전 함대, 발사!”'][kind]:['(한참 동안 아무 말도 없다)','…… (10분째 응시 중)','(그냥 걷는다. 계속.)'][kind];g.strokeText(sub,w/2,h-L-8);g.fillText(sub,w/2,h-L-8);
    if(!gold){g.font='900 54px sans-serif';g.lineWidth=7;g.strokeStyle='#1a2a6a';g.fillStyle='#fff';g.strokeText('Zzz',w-56,L+52);g.fillText('Zzz',w-56,L+52);g.font='bold 15px sans-serif';g.lineWidth=4;g.strokeStyle='#000';g.fillStyle='#ddd';g.font='bold 16px sans-serif';g.fillStyle='#e8e8e8';g.strokeText('지루…',46,L+22);g.fillText('지루…',46,L+22)}
    g.lineWidth=gold?10:8;g.strokeStyle=gold?'#ffd23f':'#5c6068';g.strokeRect(0,0,w,h)})}
  const TX_GOLDS=[0,1,2].map(k=>stillFrame(k,true)),TX_DULLS=[0,1,2].map(k=>stillFrame(k,false));
  const TX_BLK=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,28,w,100);g.fillStyle='#f4f4f4';for(let i=0;i<5;i++){g.save();g.beginPath();g.moveTo(i*28,0);g.lineTo(i*28+14,0);g.lineTo(i*28+14-14,28);g.lineTo(i*28-14,28);g.closePath();g.fill();g.restore()}g.fillStyle='#ff3030';g.font='bold 56px sans-serif';g.textAlign='center';g.fillText('NG',w/2,92);g.fillStyle='#fff';g.font='bold 16px sans-serif';g.fillText('SCENE 7 / TAKE 23',w/2,118)});
  const ZTX=canvasTex(128,128,(g,w,h)=>{g.font='900 100px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=14;g.strokeStyle='#1a2a6a';g.strokeText('Z',64,70);g.fillStyle='#ffffff';g.fillText('Z',64,70)});
  const frameGeo=new THREE.PlaneGeometry(2,1.125);
  function makeFrame(tex,sc){const m=new THREE.Mesh(frameGeo,new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));if(sc)m.scale.setScalar(sc);return m}

  /* ---- 촬영 세트 3종 (직접 촬영하는 장면) ---- */
  function actor(o,h){const g=new THREE.Group(),p=person(o);if(p){const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar((h||1.9)/Math.max(1,b.max.y-b.min.y));g.add(p.g)}else BX(.5,1.4,.4,M((o.outfit&&o.outfit.top)||0x888888),0,.7,0,g);return{g,p}}
  const outfit=(top,bottom,o)=>Object.assign({top,jacket:null,tie:null,bottom,shoe:0x151515},o||{});
  const SETZ=-90;
  const sky=(a,b,draw)=>canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h);draw&&draw(g,w,h)});
  const soft=canvasTex(64,64,(g)=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const heartT=canvasTex(64,64,(g)=>{g.fillStyle='#ff5a8a';g.beginPath();g.moveTo(32,56);g.bezierCurveTo(-8,28,12,0,32,18);g.bezierCurveTo(52,0,72,28,32,56);g.fill()});
  const sprite=(map,col,add)=>new THREE.Sprite(new THREE.SpriteMaterial({map,color:col==null?0xffffff:col,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
  const SETS=[0,1,2].map(k=>{const g=new THREE.Group();g.position.set(0,0,SETZ);g.visible=false;scene.add(g);
    const bg=new THREE.Mesh(new THREE.PlaneGeometry(44,20),new THREE.MeshBasicMaterial({fog:false,map:k===0?sky('#2a1040','#ff8a3a',(c,w,h)=>{c.fillStyle='#1a0c14';for(let x=0;x<w;x+=34){const hh=40+Math.random()*100;c.fillRect(x,h-hh,28,hh)}c.fillStyle='#ffd070';for(let i=0;i<120;i++)c.fillRect(Math.random()*w,h-Math.random()*90,3,4)}):k===1?sky('#06102a','#2a4a7a',(c,w,h)=>{for(let i=0;i<40;i++){const x=Math.random()*w,y=60+Math.random()*180,r=5+Math.random()*14,gr=c.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,200,120,.75)');gr.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2)}c.fillStyle='#fff6d0';c.beginPath();c.arc(420,46,24,0,7);c.fill()}):sky('#02030a','#1a0a3a',(c,w,h)=>{c.fillStyle='#fff';for(let i=0;i<300;i++)c.fillRect(Math.random()*w,Math.random()*h,1.5,1.5);const gr=c.createRadialGradient(400,80,8,400,80,60);gr.addColorStop(0,'#ffc070');gr.addColorStop(1,'#8a3010');c.fillStyle=gr;c.beginPath();c.arc(400,80,56,0,7);c.fill();c.strokeStyle='rgba(255,220,160,.8)';c.lineWidth=4;c.beginPath();c.ellipse(400,80,94,16,-.3,0,7);c.stroke()})}));bg.position.set(0,6,-7);g.add(bg);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(44,20),M([0x4a3430,0x2a3448,0x1a1a30][k]));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,3);g.add(fl);return g});
  /* 액션: 달리는 주인공 + 뒤에서 터지는 폭발 */
  const hero=actor({male:!male,age:27,skin:0xf2c9a8,hair:0x1a1410,outfit:outfit(0x222228,0x2a3448)},2.3);SETS[0].add(hero.g);
  for(let i=0;i<9;i++){const x=(i-4)*2.3+rnd(-.6,.6);BX(rnd(.7,1.4),rnd(.4,1.5),rnd(.6,1),M([0x4a3a34,0x5a5058,0x3a2a2a][i%3]),x,.4,rnd(-5,-2.5),SETS[0]).rotation.y=rnd(0,3)}
  {const c=new THREE.Group();c.position.set(-4.4,0,-2.6);c.rotation.z=.2;SETS[0].add(c);BX(2.6,.7,1.2,M(0xa82a2a),0,.6,0,c);BX(1.3,.55,1.1,M(0x7a1a1a),-.1,1.2,0,c)}
  const boom=[0,1,2,3,4,5,6,7,8].map(i=>{const m=sprite(soft,[0xfff0b0,0xffa020,0xff4a10][i%3],true);SETS[0].add(m);return{m,dx:rnd(-3,3),dy:rnd(.2,3.4),sz:rnd(2,4.6),d:rnd(0,.22)}});
  const debris=[...Array(18)].map((_,i)=>{const m=BX(.18,.18,.18,MB(i%2?0x2a1a14:0xffb040),0,-5,0,SETS[0]);return{m,vx:rnd(-6,6),vy:rnd(3,9),vz:rnd(-1,2)}});
  /* 로맨스: 가로등 · 벤치 · 비 · 두 사람 */
  const lovA=actor({male:true,age:28,skin:0xffdcc0,hair:0x2a1a10,outfit:outfit(0x2a3a6a,0x1a1a2a,{jacket:0x2a3a6a})},2.2),lovB=actor({male:false,age:26,skin:0xffdcc0,hair:0x3a2014,outfit:outfit(0xf0a0b8,0xf0f0f0)},2.1);SETS[1].add(lovA.g,lovB.g);
  for(const x of[-5,5]){CY(.08,.08,4.4,M(0x222230),x,2.2,-2,SETS[1],8);SP(.28,MB(0xfff0c0),x,4.5,-2,SETS[1]);const h=sprite(soft,0xffc870,true);h.position.set(x,4.5,-1.8);h.scale.setScalar(3.6);SETS[1].add(h)}
  BX(2.4,.14,.7,M(0x7a5a32),-2.6,.6,-3,SETS[1]);BX(2.4,.6,.1,M(0x7a5a32),-2.6,1.1,-3.35,SETS[1]);
  const rain=[...Array(110)].map(()=>{const m=BX(.02,.45,.02,MB(0xaac8ff,{transparent:true,opacity:.55}),rnd(-9,9),rnd(0,8),rnd(-5,3),SETS[1]);return m});
  const hearts=[...Array(10)].map(()=>{const m=sprite(heartT);m.visible=false;SETS[1].add(m);return{m,dx:rnd(-1.6,1.6),sp:rnd(.9,2.2),d:rnd(0,.5),sz:rnd(.3,.65)}});
  /* SF: 우주 비행사 + 광선 + 소행성 */
  const astro=actor({male,age:30,skin:0xf2c9a8,hair:0x1a1410,outfit:outfit(0xe8ecf4,0xc8ccd8,{shoe:0x8a90a0})},2.2);SETS[2].add(astro.g);
  {const hm=new THREE.Mesh(new THREE.SphereGeometry(.5,18,12),new THREE.MeshBasicMaterial({color:0x9ae0ff,transparent:true,opacity:.28,depthWrite:false}));hm.position.y=1.85;astro.g.add(hm);BX(.6,.8,.3,M(0x8a90a0),0,1.15,-.35,astro.g);const jf=sprite(soft,0x6ac8ff,true);jf.position.set(0,.55,-.4);jf.scale.setScalar(.9);astro.g.add(jf)}
  const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),M(0x6a5a50));rock.position.set(3.4,3.2,-2);SETS[2].add(rock);
  const laser=BX(1,.14,.14,MB(0xff3a5a),0,0,0,SETS[2]),laserG=BX(1,.4,.4,MA(0xff3a5a,.4),0,0,0,SETS[2]);
  const nova=[0,1,2,3].map(i=>{const m=sprite(soft,[0xffffff,0xffb040,0xff5a20,0x8ad0ff][i],true);SETS[2].add(m);return m});
  const dust=[...Array(40)].map(()=>SP(.04,MB(0xffffff),rnd(-9,9),rnd(0,8),rnd(-5,2),SETS[2]));

  /* 세트 연출: t = 테이크 시간, dir = 방향. 찍어야 할 지점(세트 좌표)을 돌려준다 */
  function animSet(k,t,dir,now){const after=t-PEAK;
    if(k===0){const x=dir*(-3.6+clamp(t,0,TAKE)*1.8),jy=Math.max(0,1-Math.pow((t-PEAK)/.55,2))*1.8;hero.g.position.set(x,jy,0);hero.g.rotation.y=dir*Math.PI/2*.8;if(hero.p)pose(hero.p,jy>.15?'cheers':'run',now*9);
      boom.forEach(b=>{const u=after-b.d;b.m.visible=u>0&&u<1.3;if(b.m.visible){b.m.position.set(x-dir*2+b.dx*(.4+u),b.dy+u*.8,-2.6);b.m.scale.setScalar(b.sz*(.3+Math.min(1,u*3)));b.m.material.opacity=Math.max(0,1-u/1.3)}});
      debris.forEach(d=>{d.m.visible=after>0&&after<1.2;if(d.m.visible){d.m.position.set(x-dir*2+d.vx*after,1+d.vy*after-6*after*after,-2+d.vz*after);d.m.rotation.set(after*9,after*7,0)}});
      return[x,jy+1.3]}
    if(k===1){const cx=dir*2*Math.sin(t*.85),k2=clamp(t/PEAK,0,1),sep=2.7*(1-k2*k2)+.48;const met=after>-.12;
      lovA.g.position.set(cx-sep,0,0);lovB.g.position.set(cx+sep,0,0);lovA.g.rotation.y=met?Math.PI/2*.7:Math.PI/2*.85;lovB.g.rotation.y=-lovA.g.rotation.y;
      if(lovA.p)pose(lovA.p,met?'wave':'walk',now*(met?5:6));if(lovB.p)pose(lovB.p,met?'cheers':'walk',now*(met?4:6)+1);
      rain.forEach((r,i)=>{r.position.y-=.16+(i%3)*.03;if(r.position.y<0)r.position.y=8});
      hearts.forEach(h=>{const u=after-h.d;h.m.visible=u>0;if(u>0){h.m.position.set(cx+h.dx*(.4+u*.5),2+u*h.sp,.3);h.m.scale.setScalar(h.sz);h.m.material.opacity=Math.max(0,1-u/1.6)}});
      return[cx,1.5]}
    const x=dir*2.7*Math.sin(t*1.35),y=.9+.8*Math.sin(t*2.1);astro.g.position.set(x,y,0);astro.g.rotation.set(0,dir*.5,Math.sin(t*3)*.18);if(astro.p)pose(astro.p,after>-.3?'wave':'idle',now*5);
    rock.rotation.x=now;rock.rotation.y=now*.7;rock.visible=after<.12;
    const sx=x+.3,sy=y+1.3,tx=rock.position.x,ty=rock.position.y,len=hyp(tx-sx,ty-sy),ang=Math.atan2(ty-sy,tx-sx),on=after>0&&after<.6;
    for(const b of[laser,laserG]){b.visible=on;b.scale.x=len;b.position.set((sx+tx)/2,(sy+ty)/2,-1);b.rotation.z=ang}
    nova.forEach((m,i)=>{const u=after-.1-i*.06;m.visible=u>0&&u<1.1;if(m.visible){m.position.set(tx+(i-1.5)*.4*u,ty+(i%2)*.5*u,-1.6);m.scale.setScalar(1+u*(5-i));m.material.opacity=Math.max(0,1-u)}});
    dust.forEach(d=>{d.position.x-=.05;if(d.position.x<-9)d.position.x=9});
    return[x,y+1.3]}

  /* ---- 극장 시사회장 ---- */
  const HZ=90,hall=new THREE.Group();hall.position.set(0,0,HZ);hall.visible=false;scene.add(hall);
  const scrC=document.createElement('canvas');scrC.width=768;scrC.height=432;const scrG=scrC.getContext('2d'),scrT=new THREE.CanvasTexture(scrC);
  {const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,30),M(0x3a1420));fl.rotation.x=-Math.PI/2;fl.position.z=6;hall.add(fl);BX(30,13,.4,M(0x0c0810),0,6,-6.6,hall);
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(12,6.75),new THREE.MeshBasicMaterial({map:scrT,fog:false}));sc.position.set(0,5.1,-6.3);hall.add(sc);BX(12.5,.25,.2,MB(0xffd23f),0,8.6,-6.3,hall);BX(12.5,.25,.2,MB(0xffd23f),0,1.6,-6.3,hall);
    for(const sd of[-1,1])for(let i=0;i<6;i++)CY(.45,.55,11,M(i%2?0x8a1020:0xa81828),sd*(6.8+i*.75),5.5,-6+(i%2)*.3,hall,10);
    BX(20,.7,3,M(0x5a2a18),0,.35,-4.4,hall);for(let i=0;i<13;i++)SP(.13,MB(0xfff2c0),-9+i*1.5,.75,-2.85,hall)}
  const star=actor({male,age:Math.max(20,Math.min(34,SS.age||24)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'크리에이터',noProp:true,outfit:Object.assign({},SS.outfit||{})},2.4);star.g.position.set(-4.6,.7,-3.8);star.g.rotation.y=.35;hall.add(star.g);
  const trophy=new THREE.Group();trophy.position.set(-3.1,2.1,-3.2);hall.add(trophy);BX(1.5,1.1,.12,M(0xffc830,{emissive:0x6a4a00}),0,0,0,trophy);{const tri=new THREE.Mesh(new THREE.CircleGeometry(.32,3),MB(0xffffff));tri.position.z=.08;trophy.add(tri)}CY(.08,.12,1.4,M(0x2a2a30),-3.1,1.4,-3.3,hall,8);
  const fans=[...Array(14)].map((_,i)=>{const r=i<7?0:1,x=(i%7-3)*2.3+(r?1.1:0),z=1.4+r*2.6;const a=actor({male:i%2===0,age:18+(i*7)%40,skin:[0xffdcc0,0xf2c9a8,0xe6b48c][i%3],hair:[0x2a1a10,0x4a3220,0x1a1410,0x6a4a30][i%4],outfit:outfit([0x5a6ac0,0xc05a6a,0x5aa07a,0xc0a050,0x8a5ac0][i%5],0x2a2a3a)},1.7);a.g.position.set(x,0,z);a.g.rotation.y=Math.PI;hall.add(a.g);BX(1.3,.9,.2,M(0x7a1424),x,.45,z+.45,hall);return a});

  /* ---- 개체 ---- */
  const SPOTS=[],DULL=[],BLK=[],VOR=[],PICK=[],fx=[],scis=[];
  const ringGeo=new THREE.RingGeometry(.94,1,40);
  function spawnSpot(){let x,z,t=0;do{x=rnd(-12,12);z=rnd(-1,8.5);t++}while(t<25&&(SPOTS.some(p=>hyp(p.x-x,p.z-z)<6)||hyp(x-P.x,z-P.z)<3));
    const g=new THREE.Group();g.position.set(x,.08,z);scene.add(g);
    const kind=nextKind++%3,G=GEN[kind];
    const who=kind===1?[[-.65,true,0x2a3a6a,1.4],[.65,false,0xf0a0b8,-1.4]]:[[0,kind===2?male:!male,kind===2?0xe8ecf4:0x222228,0]];const acts=who.map(([dx,m,c,ry])=>{const a=actor({male:m,age:27,skin:0xffdcc0,hair:0x2a1a10,outfit:outfit(c,0x2a2a3a)},2.4);a.g.position.set(dx,0,-.4);a.g.rotation.y=ry;g.add(a.g);return a});
    const zone=new THREE.Mesh(new THREE.CircleGeometry(2.2,32),MA(G.col,.2));zone.rotation.x=-Math.PI/2;g.add(zone);
    const rg=new THREE.Mesh(ringGeo,MA(0xffe27a,.95));rg.rotation.x=-Math.PI/2;rg.scale.setScalar(2.1);g.add(rg);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,6,14,1,true),MA(0xffd23f,.13));beam.position.y=3;g.add(beam);
    const lab=canvasTex(256,64,(c,w,h)=>{c.fillStyle='rgba(10,14,26,.85)';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText(G.nm+' · K',w/2,42)});const lm=new THREE.Mesh(new THREE.PlaneGeometry(3,.75),new THREE.MeshBasicMaterial({map:lab,transparent:true}));lm.position.y=3.5;g.add(lm);
    const p={x,z,g,zone,rg,beam,lm,kind,acts};SPOTS.push(p);sndOpen();return p}
  function spawnDull(){const z=RZ+rnd(-.6,.6);const g=new THREE.Group();g.position.set(RX0,1.2,z);scene.add(g);const f=makeFrame(TX_DULLS[Math.floor(Math.random()*3)],2.2);g.add(f);
    const zz=new THREE.Group();zz.position.set(1.5,1.5,.1);g.add(zz);zz.zs=[];for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:ZTX,transparent:true,depthWrite:false}));m.userData.k=k;zz.add(m);zz.zs.push(m)}
    const o={x:RX0,z,g,f,zz,sp:1.4+phase*.25+rnd(0,.3),ph:rnd(0,6)};DULL.push(o);return o}
  function spawnBlock(){const a=Math.random()<.5?-1:1;const x=a*(XW-1.5),z=rnd(-1,8);const g=new THREE.Group();g.position.set(x,1,z);scene.add(g);const f=makeFrame(TX_BLK,1.2);g.add(f);BX(.7,.7,.7,M(0xffd400),0,-.3,0,g);
    const o={x,z,g,f,sp:1.7+phase*.2};BLK.push(o);say('🎬 NG 슬레이트 접근! 피하거나 K로 쳐내라',1.6);return o}
  function spawnVortex(){const a=Math.random()<.5?-1:1;const z=rnd(-2,8.5);const g=new THREE.Group();g.position.set(a*(XW+1),.1,z);scene.add(g);
    const rs=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.RingGeometry(.5+i*.45,.62+i*.45,24,1,0,Math.PI*1.5),MA(0x9a6aff,.8-i*.15));r.rotation.x=-Math.PI/2;g.add(r);rs.push(r)}
    const o={x:a*(XW+1),z,dir:-a,g,rs,sp:3.4+phase*.4,age:0};VOR.push(o);say('🌀 필름 엉킴 소용돌이! 닿으면 컷을 잃는다',1.6);sndOpen();return o}
  function spawnPick(){if(PICK.length>=3)return;const x=rnd(-13,13),z=rnd(-1,8.5);const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const m=BX(.6,.6,.6,MB(0xff4a8a),0,1,0,g);m.rotation.set(.5,.5,0);const rg=new THREE.Mesh(ringGeo,MA(0xff9ac8,.8));rg.rotation.x=-Math.PI/2;rg.position.y=.06;g.add(rg);PICK.push({x,z,g,m,life:18})}
  const fxGeo=new THREE.BoxGeometry(.12,.12,.12);
  function spark(x,y,z,n,col,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffe27a,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(1,5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1)})}}
  function scissors(x,z){const g=new THREE.Group();g.position.set(x,5,z);scene.add(g);for(const a of[-.45,.45]){const b=BX(.18,.1,2.6,MB(0xe8eef8),0,0,0,g);b.rotation.y=a;const h=BX(.35,.12,.35,MB(0xff4a4a),0,0,a>0?1.5:-1.5,g)}scis.push({g,t:0})}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u><s style="left:40%"></s><s style="left:80%"></s></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const chat=document.createElement('div');chat.className='chat';wrap.appendChild(chat);
  const comboE=document.createElement('div');comboE.className='combo';comboE.innerHTML='<span>① 도입부 훅</span><span>② 전개</span><span>③ 클라이맥스</span>';wrap.appendChild(comboE);
  const hypeE=document.createElement('div');hypeE.className='hype';wrap.appendChild(hypeE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const vf=document.createElement('div');vf.className='vf';vf.innerHTML='<i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><div class="box"></div><span class="rec">● REC</span><span class="nm"></span><div class="now">지금! K!</div>';wrap.appendChild(vf);
  const tl=document.createElement('div');tl.className='tl';tl.innerHTML='<div><s></s><u></u></div><span></span>';wrap.appendChild(tl);const tlZ=tl.querySelector('s'),tlC=tl.querySelector('u'),tlT=tl.querySelector('span');tlZ.style.left=(PEAK-.35)/TAKE*100+'%';tlZ.style.width=.7/TAKE*100+'%';
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function chatMsg(good,n){for(let i=0;i<(n||1);i++){const p=document.createElement('p');if(!good)p.className='bad';p.innerHTML='<b>'+NAMES[Math.floor(Math.random()*NAMES.length)]+'</b>'+(good?GOODC:BADC)[Math.floor(Math.random()*(good?GOODC:BADC).length)];chat.appendChild(p);while(chat.children.length>5)chat.removeChild(chat.firstChild);setTimeout(()=>{if(p.parentNode)p.remove()},6000)}}
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?68:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:3,vx:0,vz:0,fx:0,fz:-1,ft:0,stun:0,act:0,actT:0,cd:0,carry:0,hook:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,gauge=0,phase=1,hitsN=0,dropsN=0,whiffs=0,uploads=0,snips=0,chain=0,hype=0,shake=0,fadeDmg=0,flashA=0,freeze=0,end=null,camX=0,camZ=1,count=0,spotT=.6,dullT=3,blkT=9,vorT=14,pickT=4,cheer=0,winT=0,ngs=0,nextKind=0,SH=null,carried=null;const shots=[];
  const fails=()=>hitsN+dropsN+whiffs+ngs;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='✂<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  const inRail=()=>Math.abs(P.x)<UPX&&Math.abs(P.z-RZ)<2.1;
  const nearest=(arr,r)=>arr.filter(o=>hyp(P.x-o.x,P.z-o.z)<r).sort((a,b)=>hyp(P.x-a.x,P.z-a.z)-hyp(P.x-b.x,P.z-b.z))[0];

  /* ---- 액션 ---- */
  function kdown(){
    if(state==='shoot'){takeShot();return}
    if(state!=='play'||P.stun>0||P.cd>0)return;
    const dc=nearest(DULL,2.7);if(dc){snip(dc);return}
    const bk=nearest(BLK,2.6);if(bk){smash(bk);return}
    const sp=!P.carry&&nearest(SPOTS,2.4);if(sp){openShoot(sp);return}
    if(P.carry&&inRail()){upload();return}
    if(inRail()&&!P.carry){P.cd=.3;say('붙일 명장면이 없어요 — 촬영 포인트(🎬)에서 먼저 K',1.6);return}
    if(P.carry){P.cd=.3;say('가운데 극장 개봉 레일에서 K',1.4);return}
    /* 허공 가위질 */
    P.act=.4;P.actT=0;P.cd=.7;whiffs++;scissors(P.x,P.z);sndSnip();P.stun=.6;shout('허공 가위질!',.8);shake=.15;fadeDmg=.3;chain=0;chatMsg(false,1)}
  function snip(d){
    const i=DULL.indexOf(d);if(i>=0)DULL.splice(i,1);scissors(d.x,d.z);P.act=.45;P.actT=0;P.cd=.35;snips++;P.hook=1;
    setTimeout(()=>{scene.remove(d.g);spark(d.x,1,d.z,16,[0x9aa0aa,0xffffff,0x6a6f78],4)},130);sndSnip();shake=.1;flashA=.25;gain(1);say('✂ 컷! 지루한 장면 삭제 — 이어서 명장면을 붙이면 보너스',1.6);chatMsg(true,1)}
  function smash(b){const i=BLK.indexOf(b);if(i>=0)BLK.splice(i,1);scene.remove(b.g);P.act=.4;P.actT=0;P.cd=.35;sndSmash();spark(b.x,1,b.z,14,[0xffd400,0x111111],4);gain(2);shake=.1;say('NG 슬레이트를 쳐냈다!',1.1)}
  /* ---- 직접 촬영: WASD 로 구도를 맞추고 결정적 순간에 K ---- */
  function vfRect(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight;const w=Math.min(W*.92,H*.66*16/9),h=w*9/16;return{W,H,w,h,x:(W-w)/2,y:Math.max(8,(H-h)*.34)}}
  function openShoot(sp){state='shoot';const G=GEN[sp.kind];SH={sp,k:sp.kind,t:-1,dir:Math.random()<.5?1:-1,fx:0,fy:0,ok:false,off:[9,9],done:0};SETS.forEach((g,i)=>g.visible=i===sp.kind);wrap.classList.add('shooting');vf.classList.add('on');tl.classList.add('on');vf.querySelector('.nm').textContent=G.nm;tlT.textContent='WASD: '+G.who+'을 점선 안에 · '+G.tip+' K';msg.classList.remove('on');big.classList.remove('on');shout('레디… 액션!',.9);sndTak();keys.w=keys.a=keys.s=keys.d=0}
  function closeShoot(){SETS.forEach(g=>g.visible=false);wrap.classList.remove('shooting');vf.classList.remove('on','ok','hot');tl.classList.remove('on');SH=null}
  function retake(why){SH.t=-1.1;SH.dir*=-1;shout('NG!',.8);say(why,1.4);sndDrop();shake=.15;fadeDmg=.3}
  function takeShot(){if(!SH||SH.done>0||SH.t<0)return;const off=Math.abs(SH.t-PEAK);
    if(off>.4){ngs++;retake(SH.t<PEAK?'너무 빨라요 — 노란 구간에서 K':'한 박자 늦었어요');return}
    if(!SH.ok){ngs++;retake('앵글이 빗나갔어요 — WASD 로 점선 안에');return}
    const perfect=off<=.16&&Math.abs(SH.off[0])<.6&&Math.abs(SH.off[1])<.6;carried=capture(SH.k,perfect);shots.push(carried);SH.done=1.5;flashA=1;sndMake();sndTak();setTimeout(sndTak,70);shout(perfect?'✨ 인생 컷!':'🎬 오케이 컷!',1.4);vf.classList.remove('hot')}
  /* 지금 뷰파인더에 보이는 화면을 그대로 필름 컷으로 만든다 */
  function capture(k,perfect){renderer.render(scene,cam);const r=vfRect(),dom=renderer.domElement,sc=dom.width/r.W;
    const c=document.createElement('canvas');c.width=384;c.height=216;const g=c.getContext('2d');g.drawImage(dom,r.x*sc,r.y*sc,r.w*sc,r.h*sc,0,0,384,216);
    g.fillStyle='#0a0a0a';g.fillRect(0,0,384,18);g.fillRect(0,198,384,18);g.fillStyle='#ffd23f';for(let i=0;i<24;i++){g.fillRect(6+i*16,4,9,10);g.fillRect(6+i*16,202,9,10)}
    g.font='bold 17px sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';g.fillStyle='#fff';g.strokeText(GEN[k].sub,192,190);g.fillText(GEN[k].sub,192,190);if(perfect){g.fillStyle='#ffd23f';g.font='900 20px sans-serif';g.textAlign='left';g.strokeText('★ 인생 컷',10,40);g.fillText('★ 인생 컷',10,40)}
    g.lineWidth=10;g.strokeStyle=perfect?'#ffd23f':'#f4f4f4';g.strokeRect(0,0,384,216);return{c,k,perfect,tex:new THREE.CanvasTexture(c)}}
  function stepShoot(dt){const S2=SH;
    if(S2.done>0){S2.done-=dt;S2.t+=dt*.25;if(S2.done<=0){const sp=S2.sp;closeShoot();state='play';const i=SPOTS.indexOf(sp);if(i>=0)SPOTS.splice(i,1);scene.remove(sp.g);P.carry=1;carryM.material.map=carried.tex;carryM.material.needsUpdate=true;P.act=.5;P.actT=0;P.cd=.4;spark(sp.x,1.5,sp.z,24,[0xffd23f,0xfff6c0,0xff4a8a],5);say('가운데 극장 개봉 레일에서 K로 편집본에 붙여라!',2);chatMsg(true,2);spotT=rnd(.8,1.6)}return}
    const before=S2.t;S2.t+=dt;if(before<0&&S2.t>=0)tone(880,880,.1,'square',.1);
    let[ix,iz]=inDir();S2.fx=clamp(S2.fx+ix*5*dt,-4,4);S2.fy=clamp(S2.fy-iz*4*dt,-1,2.6);
    if(S2.t>TAKE){S2.t=-.6;S2.dir*=-1;say('다시 갑니다! 노란 구간에서 K',1.2)}
    if(before<PEAK&&S2.t>=PEAK){if(S2.k===0){noise(.6,200,.6,'lowpass',.4,60)}else if(S2.k===1){[784,988,1175].forEach((f,i)=>setTimeout(()=>tone(f,f,.4,'sine',.12),i*90))}else tone(1400,200,.4,'sawtooth',.14)}}
  const _v=new THREE.Vector3();
  function drawShoot(t){const S2=SH,tt=Math.max(0,S2.t),[sx,sy]=animSet(S2.k,tt,S2.dir,t);
    let jx=0,jy=0;if(S2.k===0&&tt>PEAK&&tt<PEAK+.5){jx=rnd(-.08,.08);jy=rnd(-.08,.08)}
    const dist=wrap.clientWidth<wrap.clientHeight?10.5:9.5;cam.position.set(S2.fx+jx,2.3+S2.fy+jy,SETZ+dist);cam.lookAt(S2.fx+jx,1.7+S2.fy+jy,SETZ);cam.updateMatrixWorld();
    const r=vfRect();vf.style.left=r.x+'px';vf.style.top=r.y+'px';vf.style.width=r.w+'px';vf.style.height=r.h+'px';tl.style.top=Math.min(r.H-90,r.y+r.h+14)+'px';
    _v.set(sx,sy,SETZ).project(cam);const px=(_v.x+1)/2*r.W,py=(1-_v.y)/2*r.H;S2.off=[(px-(r.x+r.w/2))/(r.w*.28),(py-(r.y+r.h/2))/(r.h*.32)];S2.ok=Math.abs(S2.off[0])<=1&&Math.abs(S2.off[1])<=1;
    vf.classList.toggle('ok',S2.ok);vf.classList.toggle('hot',!S2.done&&S2.t>PEAK-.35&&S2.t<PEAK+.35);vf.querySelector('.rec').style.opacity=Math.floor(t*2)%2?1:.3;tlC.style.left=tt/TAKE*100+'%'}
  /* ---- 시사회 ---- */
  let scrI=-2;
  function drawHall(t){const n=shots.length,i=winT<.6?-1:Math.floor((winT-.6)/1.15);
    if(i!==scrI){scrI=i;scrG.fillStyle='#0a0810';scrG.fillRect(0,0,768,432);if(i>=0&&i<n){scrG.drawImage(shots[i].c,0,0,768,432);flashA=Math.max(flashA,.25);sndTak()}
      else{scrG.textAlign='center';scrG.fillStyle='#ffd23f';scrG.font='900 70px sans-serif';scrG.fillText(i<0?'시 사 회':'조회수 10,000,000',384,i<0?240:170);if(i>=0){scrG.fillStyle='#fff';scrG.font='bold 42px sans-serif';scrG.fillText('감독 · 촬영 · 편집 : 나',384,250);const m=Math.min(4,n);for(let k=0;k<m;k++)scrG.drawImage(shots[n-1-k].c,384-m*92+k*184+4,300,176,99);if(i===n){sndWin();cheerSnd(true)}}}
      scrT.needsUpdate=true}
    if(star.p)pose(star.p,i>=n?'cheers':'wave',t*5);trophy.visible=i>=n;trophy.position.y=2.1+Math.sin(t*3)*.12;trophy.rotation.y=Math.sin(t*2)*.4;
    fans.forEach((f,k)=>{if(f.p)pose(f.p,i>=n?'cheers':'clap',t*6+k);f.g.position.y=i>=n?Math.abs(Math.sin(t*7+k))*.18:0});
    if(i>=n&&Math.floor(t*5)!==Math.floor((t-.017)*5))spark(rnd(-7,7),8,HZ+rnd(-5,0),8,[0xffd23f,0xff4a8a,0x4ae8e8,0xffffff],3);
    const port=wrap.clientWidth<wrap.clientHeight,u=Math.min(1,winT/6),e=u*u*(3-2*u);cam.position.set(Math.sin(winT*.4)*1.2,6.2-e*.8,HZ+(port?19:15)-e*3);cam.lookAt(0,3.8,HZ-5)}

  function upload(){
    P.carry=0;P.act=.5;P.actT=0;P.cd=.4;uploads++;chain++;sndTak();setTimeout(sndTak,90);shake=.14;flashA=.55;freeze=.08;
    let g=11+(carried&&carried.perfect?6:2)+hype*2;g*=1+.15*(chain-1);if(P.hook){g+=3;P.hook=0;say('🔗 이어붙이기 보너스!',1.2)}
    let climax=false;if(chain>=3){climax=true;g+=8;chain=0;shout('🎬 클라이맥스! 시청 지속 100%',1.6);cheer=1;cheerSnd(false);chatMsg(true,5)}else{shout(chain===1?'🎞 도입부 훅!':'🎞 전개!',.9);chatMsg(true,2)}
    hype=0;spark(0,1.5,RZ,26,[0xffd23f,0xff4a8a,0xffffff],6);gain(Math.round(g))}
  function drop(){dropsN++;chain=0;P.hook=0;gain(-8,true);sndDrop();shake=.2;fadeDmg=.4;shout('😴 지루한 장면이 개봉본에 붙었다! 시청자 이탈',1.3);chatMsg(false,4)}
  function hurt(txt){if(P.stun>0)return;hitsN++;chain=0;P.stun=1;P.act=0;P.vx*=.2;P.vz*=.2;shake=.3;fadeDmg=.6;sndHit();shout(txt,1.1);gain(-6,true);if(P.carry){P.carry=0;say('들고 있던 명장면을 잃었다!',1.4)}chatMsg(false,3)}
  function gain(v,quiet){gauge=clamp(gauge+v,0,100);
    if(v>0&&gauge>=100&&state==='play')win();
    const np=gauge>=80?3:gauge>=40?2:1;if(np>phase){phase=np;sndPhase();flashA=.6;cheer=1;shout(np===2?'🚀 입소문 폭발!':'🔥 조회수 1,000만 직전!',1.6);say(np===2?'NG 슬레이트와 필름 엉킴 소용돌이 등장':'지루한 장면이 더 빨리 흘러온다',2.2);cheerSnd(false)}else if(np<phase)phase=np}
  function win(){
    if(state==='win'||state==='over')return;state='win';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,hits:hitsN,drops:dropsN,whiffs,ngs,perfect:shots.filter(q=>q.perfect).length,uploads,snips,fails:f,time:Math.round(clock)}};sndWin();cheer=1;cheerSnd(true);flashA=1;shout('🏆 조회수 1,000만 돌파!',2);winT=0;scrI=-2;
    P.carry=0;hall.visible=true;wrap.classList.add('show');chat.innerHTML='';
    setTimeout(()=>{overlay(`<h2>🏆 조회수 1,000만 크리에이터 등극!</h2><p>명장면은 살리고 지루한 장면은 잘라냈다. 조회수 1,000만 돌파!</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (방해 피격 ${hitsN} · 지루한 장면 붙음 ${dropsN} · 허공 가위질 ${whiffs} · 촬영 NG ${ngs}) · 인생 컷 ${shots.filter(q=>q.perfect).length}장 · 개봉 편집 ${uploads}회 · 지루한 장면 ${snips}개 컷 · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done)},1800+Math.max(5000,shots.length*1150+3200))}
  function reset(){[SPOTS,DULL,BLK,VOR,PICK].forEach(a=>a.splice(0).forEach(o=>scene.remove(o.g)));closeShoot();hall.visible=false;wrap.classList.remove('show');shots.length=0;carried=null;scrI=-2;P.x=0;P.z=3;P.vx=P.vz=0;P.stun=0;P.act=0;P.cd=0;P.carry=0;P.hook=0;gauge=0;phase=1;chain=0;hype=0;spotT=.6;dullT=3;blkT=9;vorT=14;pickT=4;state='count';count=3;say('🎬 촬영 시작! 명장면은 살리고 지루한 장면은 싹둑',1.6)}
  function startGame(){hitsN=dropsN=whiffs=uploads=snips=ngs=0;clock=0;reset()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt0){
    let dt=dt0;if(freeze>0){freeze-=dt0;dt=dt0*.1}
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.4);cheer=Math.max(0,cheer-dt0*.35);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('🎬 레디, 액션!',1);say('🎬에서 K로 명장면 촬영 → 가운데 레일에서 K로 개봉 편집!',3)}}
    if(state==='win'){winT+=dt0;if(Math.floor(winT*3)!==Math.floor((winT-dt0)*3))chatMsg(true,1)}
    if(state==='shoot'){clock+=dt0;stepShoot(dt0)}
    if(state==='play'){clock+=dt0;stepPlayer(dt);
      /* 스폰 */
      spotT-=dt;if(spotT<=0&&SPOTS.length<(phase>=2?2:1)&&!P.carry){spawnSpot();spotT=rnd(1,2)}
      dullT-=dt;if(dullT<=0){spawnDull();dullT=Math.max(2,rnd(4,5.5)-phase*.9)}
      if(phase>=2){blkT-=dt;if(blkT<=0&&BLK.length<(phase>=3?2:1)){spawnBlock();blkT=rnd(9,13)}vorT-=dt;if(vorT<=0&&VOR.length<(phase>=3?2:1)){spawnVortex();vorT=rnd(10,14)}}
      else{blkT-=dt;if(blkT<=0&&BLK.length<1&&clock>20){spawnBlock();blkT=rnd(11,15)}}
      pickT-=dt;if(pickT<=0){spawnPick();pickT=rnd(6,9)}
      /* 노잼 컷 */
      for(let i=DULL.length-1;i>=0;i--){const d=DULL[i];d.x+=d.sp*dt;d.g.position.x=d.x;d.ph+=dt*3;d.zz.zs.forEach((m,k)=>{const u=((d.ph*.35+k/3)%1);m.position.set(u*.9,u*1.8,0);m.scale.setScalar(.7+u*1.1);m.material.opacity=Math.min(1,u*5)*(1-u*u)});if(d.x>=RX1){scene.remove(d.g);DULL.splice(i,1);drop()}}
      /* 노란딱지 블록 */
      for(let i=BLK.length-1;i>=0;i--){const b=BLK[i],dx=P.x-b.x,dz=P.z-b.z,L=hyp(dx,dz)||1;b.x+=dx/L*b.sp*dt;b.z+=dz/L*b.sp*dt;b.g.position.set(b.x,1+Math.sin(clock*4+i)*.1,b.z);b.g.rotation.y+=dt*1.5;if(L<1.05&&P.stun<=0){scene.remove(b.g);BLK.splice(i,1);spark(b.x,1,b.z,14,[0xffd400,0x111111],4);hurt('🎬 NG 슬레이트 피격!')}}
      /* 소용돌이 */
      for(let i=VOR.length-1;i>=0;i--){const v=VOR[i];v.age+=dt;v.x+=v.dir*v.sp*dt;v.g.position.x=v.x;v.rs.forEach((r,k)=>{r.rotation.z+=dt*(5+k*2)*(k%2?-1:1)});const fade=Math.min(1,v.age/1);v.g.scale.setScalar(.6+fade*.4);if(v.age>.9&&P.stun<=0&&hyp(P.x-v.x,P.z-v.z)<1.7){hurt('🌀 필름이 엉켰다!')}if(Math.abs(v.x)>XW+2.5){scene.remove(v.g);VOR.splice(i,1)}}
      /* 리액션 픽업 */
      for(let i=PICK.length-1;i>=0;i--){const k=PICK[i];k.life-=dt;k.m.rotation.y+=dt*2;k.m.position.y=1+Math.sin(clock*3+i)*.15;if(hyp(P.x-k.x,P.z-k.z)<1.3){sndPick();hype=Math.min(3,hype+1);spark(k.x,1,k.z,12,[0xff4a8a,0xffffff],4);say('💥 대박 이벤트 획득! 다음 업로드 +'+hype*2,1.4);scene.remove(k.g);PICK.splice(i,1)}else if(k.life<=0){scene.remove(k.g);PICK.splice(i,1)}}
    }
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=10*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=scis.length-1;i>=0;i--){const s=scis[i];s.t+=dt0;s.g.position.y=Math.max(.9,5-s.t*40);const u=Math.max(0,(s.t-.12)/.2);s.g.children.forEach((c,k)=>{if(k<4&&k%2===0)c.rotation.y=(k===0?-.45:.45)*(1-Math.min(1,u)*1.1)});if(s.t>.45){scene.remove(s.g);scis.splice(i,1)}}
  }
  function stepPlayer(dt){
    const [ix,iz]=inDir();P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);P.act=Math.max(0,P.act-dt);P.actT+=dt;
    let sp=6.2;if(P.stun>0)sp=1.6;else if(P.act>0)sp=3.4;
    P.vx+=clamp(ix*sp-P.vx,-34*dt,34*dt);P.vz+=clamp(iz*sp-P.vz,-34*dt,34*dt);
    P.x=clamp(P.x+P.vx*dt,-XW+.8,XW-.8);P.z=clamp(P.z+P.vz*dt,Z0+1.5,Z1-.5);if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}}

  /* ---- 그리기 ---- */
  const carryM=makeFrame(TX_GOLDS[0],1.7);carryM.visible=false;scene.add(carryM);
  function draw(){
    const t=performance.now()/1000;
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.z=P.stun>0?Math.sin(t*40)*.08:0;
    if(P.stun>0)pose(me,'flinch',t*3);else if(P.act>0)pose(me,'lift',P.actT*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,state==='win'?'cheers':'idle',t);
    shadowM.position.set(P.x,.04,P.z);
    carryM.visible=!!P.carry;if(P.carry){carryM.position.set(P.x,4.4+Math.sin(t*5)*.1,P.z);carryM.quaternion.copy(cam.quaternion)}
    railTex.offset.x=-(t*.5)%1;
    SPOTS.forEach((p,i)=>{p.rg.scale.setScalar(2.1+Math.sin(t*4+i)*.15);p.zone.material.opacity=.15+(hyp(P.x-p.x,P.z-p.z)<2.4?.15:0);p.lm.quaternion.copy(cam.quaternion);p.beam.material.opacity=.11+Math.sin(t*3)*.03});
    DULL.forEach(d=>{d.f.quaternion.copy(cam.quaternion);d.zz.quaternion.copy(cam.quaternion)});BLK.forEach(b=>{b.f.quaternion.copy(cam.quaternion)});
    upLabel.quaternion.copy(cam.quaternion);upz.material.opacity=P.carry&&inRail()?.4+Math.sin(t*10)*.12:.2;upEdge.material.opacity=P.carry?.5+Math.sin(t*8)*.4:.6;
    motes.forEach((m,i)=>{m.position.y+=.004;if(m.position.y>9)m.position.y=1;m.quaternion.copy(cam.quaternion)});
    rls.forEach((r,i)=>{r.material.color.setHex(cheer>.2?(Math.floor(t*6+i)%2?0xffd23f:0xff4a8a):0xfff2d8)});
    SLOTS.forEach((s,i)=>{const on=gauge>=(i+1)*100/14;s.material.color.setHex(on?0xffd23f:0x333a55)});
    PICK.forEach(k=>{});
    /* HUD */
    hpE.textContent='👁 조회수 '+Math.round(gauge*100000).toLocaleString()+'회';
    rtE.textContent=['','① 개봉 첫주','② 입소문 폭발','③ 1,000만 직전'][phase];
    midE.innerHTML=`<span>목표 조회수 10,000,000회</span><small>개봉 ${uploads} · 컷편집 ${snips} · 실수 ${fails()}</small>`;
    scU.style.width=gauge+'%';scS.textContent=`조회수 게이지 ${Math.floor(gauge)}% · 40% 입소문 → 80% 1,000만 직전 → 100% 1,000만 달성`;
    [...comboE.children].forEach((c,i)=>c.classList.toggle('on',chain>i));
    hypeE.textContent=(hype?'💥 대박 ×'+hype+'  ':'')+(P.hook?'🔗 이어붙이기 대기':'');
    let pr='';if(state==='play'){if(P.stun>0)pr='정신 차리는 중…';else if(nearest(DULL,2.7))pr='✂ K = 지루한 장면 컷!';else if(nearest(BLK,2.6))pr='K = NG 슬레이트 쳐내기';else if(!P.carry&&nearest(SPOTS,2.4))pr='🎬 K = 명장면 촬영!';else if(P.carry&&inRail())pr='▶ K = 개봉 편집!';else if(P.carry)pr='가운데 노란 필름 레일로 이동!';else pr='🎬 촬영 포인트로 이동해라'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✂'||pr[0]==='✨'||pr[0]==='▶'||pr[0]==='🎬'&&pr.includes('K'));
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    SPOTS.forEach((p,i)=>p.acts.forEach((a,k)=>{if(a.p)pose(a.p,['run','wave','idle'][p.kind],t*(p.kind?4:7)+i+k)}));
    if(state==='shoot')drawShoot(t);else if(state==='win')drawHall(t);else{camX+=(P.x*.65-camX)*.07;camZ+=(P.z*.55-camZ)*.07;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}cam.position.set(camX+sx,13.8+sy,camZ+14.4);cam.lookAt(camX,.6,camZ-1.6)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[크리에이터 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__crDbg={get SH(){return SH},shots,get ngs(){return ngs},P,SPOTS,DULL,BLK,VOR,PICK,keys,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get gauge(){return gauge},get phase(){return phase},get fails(){return fails()},get hits(){return hitsN},get drops(){return dropsN},get whiffs(){return whiffs},get uploads(){return uploads},get snips(){return snips},get chain(){return chain},setGauge:v=>{gauge=v;gain(0)},spawnSpot,spawnDull,spawnBlock,spawnVortex,spawnPick};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0a14"/><stop offset="1" stop-color="#120a0a"/></linearGradient><radialGradient id="dgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#dg1)"/><rect x="190" y="50" width="420" height="110" fill="#0b0b10" stroke="#ffd23f" stroke-width="5"/><text x="400" y="118" text-anchor="middle" font-size="52" font-weight="bold" fill="#ffd23f" font-family="sans-serif">개봉박두</text>
<polygon points="100,600 700,600 620,320 180,320" fill="#2a1f1a"/><rect x="120" y="420" width="560" height="84" fill="#17171c"/><g fill="#f0e6c8"><rect x="140" y="426" width="22" height="12"/><rect x="220" y="426" width="22" height="12"/><rect x="300" y="426" width="22" height="12"/><rect x="380" y="426" width="22" height="12"/><rect x="460" y="426" width="22" height="12"/><rect x="540" y="426" width="22" height="12"/><rect x="620" y="426" width="22" height="12"/></g>
<rect x="330" y="420" width="140" height="90" fill="#ffd23f" opacity=".22" stroke="#ffd23f" stroke-width="3"/>
<rect x="110" y="330" width="150" height="84" fill="#1a0a30" stroke="#ffd23f" stroke-width="5"/><circle cx="215" cy="372" r="26" fill="#ff9a30"/><rect x="130" y="392" width="40" height="14" fill="#0a0606"/><rect x="560" y="330" width="150" height="84" fill="#8b9098" stroke="#5c6068" stroke-width="5"/><rect x="620" y="360" width="20" height="40" fill="#4a4e54"/><text x="680" y="360" font-size="22">💤</text>
<g fill="#3a5a8a"><rect x="378" y="350" width="44" height="76" rx="10"/></g><circle cx="400" cy="332" r="17" fill="#f2c9a8"/><ellipse cx="400" cy="318" rx="24" ry="8" fill="#15151a"/><text x="470" y="320" font-size="40">✂</text><circle cx="90" cy="260" r="36" fill="none" stroke="#9a6aff" stroke-width="6" stroke-dasharray="40 20"/><rect width="800" height="600" fill="url(#dgv)"/></svg></div><div class="ic" style="--a:#e0283c;--b:#ffd23f"><div class="ihd"><span class="tag">ACTION! · 촬영장 겸 편집실</span><h2>🎬 크리에이터 게임</h2></div><p class="lead">내가 찍은 명장면을 개봉해 <b>조회수 1,000만</b> 달성!</p><ul class="rl"><li><i>1</i><span><b>🎬 촬영장</b>에서 <b>K</b> → <b>직접 촬영!</b> WASD로 배우를 점선 안에 담고, 결정적 순간에 <b>K</b></span></li><li><i>2</i><span>컷을 들고 가운데 <b>노란 필름 레일</b>에서 <b>K</b> = 극장 개봉 편집! (조회수 쑥쑥)</span></li><li><i>3</i><span>레일을 따라 흘러오는 <b>회색 지루한 장면</b>(복도·벤치·텅 빈 길)은 가까이 가서 <b>K</b> = ✂ 컷! 그냥 두면 시청자가 떠나요</span></li><li><i>4</i><span><b>🌀 필름 엉킴</b>과 <b>NG 슬레이트</b>는 피하기 (슬레이트는 K로 쳐낼 수 있어요). 맞으면 들고 있던 컷을 잃어요</span></li><li class="w"><i>★</i><span>연속 3번 개봉 편집 = 클라이맥스 보너스! 시간 제한 없음</span></li></ul></div>`,'▶ 레디, 액션!',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_creator={title:'크리에이터 게임',run};
})();
