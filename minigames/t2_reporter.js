/* ===== 📰 기자 게임 — 진실의 셔터 & 방해 파동 돌파: 현장 속보 쇼다운 (직업별 미니게임 · 기자 3→4단계) =====
 * 3D 게임(기자회견장 뒤쪽 높은 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 취재 조끼에 카메라를 들고 현장을 뛴다. 시간 제한은 없다.
 * 현장 곳곳에 '특종 샷 포인트'가 열렸다 닫힌다. 바깥 수축 링이 안쪽 황금 링과 겹치는 찰나에 K를 눌러 '진실의 셔터'를 터뜨려 특종 게이지(0→100%)를 채운다.
 * 조작: W A S D 현장 포지셔닝 & 파동 회피 · K 포인트 안에서 = 셔터, 포인트 밖에서 = 프레스 플래시 반격파 (점프 키 없음) (폰: 조이스틱 + K 버튼)
 *  - 방해: 음향 파동(동심원)·플래시 섬광(원형 장판)·연막(수축 링을 가림 — 소리 단서)·통제 라인(바리케이드). 맞으면 '취재 경직' + 게이지 하락 + 실수.
 *  - 반격파: 포인트 밖에서 K → 가까운 음향 파동·연막·섬광을 상쇄. 아무것도 없으면 헛짚음(경직·실수). 셔터와 쿨타임 공유.
 *  - 취재 수첩을 주우면 경직 해제 + 다음 셔터 판정 범위 확대. 특종 게이지 40% → 80% → 100% = 단독 입수 → 긴급 속보 → 1면 톱기사 확정.
 * 점수/등급: 1면 확정 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 실수(방해 피격·헛짚은 반격) 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const XW=16,Z0=-9,Z1=10.5;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgRp{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgRp canvas.main{display:block;width:100%;height:100%}
#mgRp .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgRp .hud b{font-size:20px;white-space:nowrap}
#mgRp .hud .mid{text-align:center;font-size:17px}
#mgRp .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgRp .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgRp .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgRp .bar.f i{background:#7ed957}


#mgRp .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgRp .msg.on{opacity:1}
#mgRp .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgRp .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgRp .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgRp .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgRp .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgRp .ov b{font-weight:800;color:#fff3b0}
#mgRp .ov .keys{font-size:15px;color:#ffe9a8}
#mgRp .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgRp .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgRp .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgRp .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgRp .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgRp .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgRp .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgRp .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgRp .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgRp .ic ul.rl li.w{border-left-color:#ff5a48}
#mgRp .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgRp .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgRp .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgRp .ov{padding:20px 16px 44px}#mgRp .ic{gap:10px;padding:26px 22px 22px}#mgRp .ic h2{font-size:34px}#mgRp .ic p.lead{font-size:18px;line-height:1.4}#mgRp .ic ul.rl{gap:6px}#mgRp .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgRp .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgRp .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgRp .ic h2{font-size:36px}#mgRp .ic ul.rl li{font-size:16px}}
#mgRp .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgRp .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgRp .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgRp .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgRp .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgRp .bar{height:5px;margin-top:2px}#mgRp .hud b{font-size:16px}}
@media (pointer:coarse){#mgRp .stick{display:block}#mgRp .btn{display:flex}}







#mgRp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgRp .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgRp .radio.on{opacity:1}
#mgRp .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgRp .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgRp .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgRp .radio{top:36px;font-size:11.5px}#mgRp canvas.map{top:34px;width:90px;height:58px}#mgRp .hud b{font-size:16px}}

#mgRp .ov{background:rgba(6,10,6,.94)}
#mgRp .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgRp .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgRp .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgRp .ic ul.rl li b{color:#ffe27a}
#mgRp .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgRp .ic p.lead{font-size:20px}#mgRp .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgRp .ic ul.rl li{font-size:16px}}
#mgRp canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgRp .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgRp .fade.on{opacity:.85}
#mgRp .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgRp .bigmsg.on{opacity:1;transform:scale(1)}
#mgRp .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgRp .gauge.on{display:block}
#mgRp .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgRp .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgRp .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgRp .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgRp .msg{font-size:28px;color:#fff}
#mgRp .hud b{font-size:22px}
@media (max-width:600px){#mgRp .bigmsg{font-size:44px}}
`;
const CSS2=`#mgRp .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgRp .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgRp .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff5a4a,#ffe27a);text-decoration:none;transition:width .25s}
#mgRp .scoop .gb2 s{position:absolute;top:0;bottom:0;width:2px;background:#fff9;text-decoration:none}
#mgRp .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgRp .news{position:absolute;left:50%;top:22%;transform:translateX(-50%) rotate(-2deg);width:min(86%,520px);background:#f4efe0;color:#1a1a1a;border:3px solid #111;padding:14px 18px;box-shadow:0 10px 40px #000a;opacity:0;pointer-events:none;transition:opacity .25s;font-family:'Noto Serif KR','Batang',serif}
#mgRp .news.on{opacity:1}#mgRp .news b{display:block;font-size:13px;letter-spacing:3px;border-bottom:2px solid #111;margin-bottom:8px;padding-bottom:4px}#mgRp .news h3{margin:0;font-size:26px;line-height:1.25;font-weight:900}
#mgRp .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgRp .vf{position:absolute;inset:10px;pointer-events:none}
#mgRp .vf i{position:absolute;width:34px;height:34px;border:3px solid #fffd;opacity:.85}
#mgRp .vf i:nth-child(1){left:0;top:46px;border-right:0;border-bottom:0}#mgRp .vf i:nth-child(2){right:0;top:46px;border-left:0;border-bottom:0}
#mgRp .vf i:nth-child(3){left:0;bottom:46px;border-right:0;border-top:0}#mgRp .vf i:nth-child(4){right:0;bottom:46px;border-left:0;border-top:0}
#mgRp .vf em{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border:2px solid #fff6;border-radius:50%;font-style:normal}
#mgRp .vf em:before,#mgRp .vf em:after{content:'';position:absolute;background:#fff8}#mgRp .vf em:before{left:50%;top:-6px;bottom:-6px;width:1px}#mgRp .vf em:after{top:50%;left:-6px;right:-6px;height:1px}
#mgRp .vf b{position:absolute;left:46px;top:52px;font:800 13px 'Noto Sans KR',sans-serif;color:#ff4a4a;letter-spacing:2px;text-shadow:0 1px 3px #000}
#mgRp .vf b:before{content:'';display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff3030;margin-right:6px;animation:rpBlink 1s steps(2) infinite}
#mgRp .vf u{position:absolute;right:46px;top:52px;text-decoration:none;font:700 12px monospace;color:#fffc;text-shadow:0 1px 3px #000}
@keyframes rpBlink{50%{opacity:0}}
#mgRp .live{position:absolute;left:12px;bottom:max(64px,calc(env(safe-area-inset-bottom) + 58px));display:flex;align-items:stretch;max-width:92%;pointer-events:none;font-family:'Noto Sans KR',sans-serif;box-shadow:0 4px 14px #0008}
#mgRp .live span{background:#d4151c;color:#fff;font-weight:900;font-size:13px;padding:3px 9px;letter-spacing:1px}
#mgRp .live div{background:#0c1424ee;color:#fff;font-size:13px;font-weight:700;width:min(46vw,300px);overflow:hidden;white-space:nowrap;padding:3px 0}
#mgRp .live div p{display:inline-block;margin:0;padding-left:100%;animation:rpTick 16s linear infinite}
@keyframes rpTick{to{transform:translateX(-100%)}}
#mgRp .photos{position:absolute;right:12px;top:110px;display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:none}
#mgRp .photos .po{width:92px;background:#f6f3ea;padding:4px 4px 14px;box-shadow:0 5px 14px #000a;position:relative;animation:rpPop .45s cubic-bezier(.2,1.4,.4,1)}
#mgRp .photos .po img{display:block;width:100%;height:58px;object-fit:cover;filter:contrast(1.1)}
#mgRp .photos .po.blur img{filter:blur(2.5px) grayscale(.6)}
#mgRp .photos .po small{position:absolute;left:0;right:0;bottom:1px;text-align:center;font:800 10px 'Noto Sans KR',sans-serif;color:#222}
#mgRp .photos .po.gold{outline:3px solid #ffd23f}#mgRp .photos .po.gold small{color:#c4150f}
@keyframes rpPop{from{transform:translateY(-30px) scale(.3) rotate(-14deg);opacity:0}}
#mgRp .snapfx{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#000 0 0) top/100% 0 no-repeat,linear-gradient(#000 0 0) bottom/100% 0 no-repeat;opacity:0}
#mgRp .snapfx.on{animation:rpSnap .22s ease-out}
@keyframes rpSnap{0%{opacity:1;background-size:100% 0,100% 0}40%{opacity:1;background-size:100% 50%,100% 50%}100%{opacity:0;background-size:100% 0,100% 0}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
const HEAD=['[단독] 은폐된 비리 문건 입수','[속보] 현장 증언이 뒤집혔다','[긴급] 보도 통제를 뚫은 한 장의 사진','[1면 톱] 진실은 셔터를 피하지 못했다'];
const KINDS=[{n:'📄 증거 건네받기',c:0xffe27a},{n:'🎤 폭로 발언 찰나',c:0xff9a5a},{n:'📸 핵심 상황 포착',c:0x7ad8ff}];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgRpCss')){const s=document.createElement('style');s.id='mgRpCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgRp';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0e1a);scene.fog=new THREE.Fog(0x0b0e1a,45,110);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xdde6ff,0x3a3040,.85));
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
  const sndShutter=()=>{noise(.05,4200,2,'highpass',.55);tone(160,60,.14,'square',.3);setTimeout(()=>{noise(.07,2600,2,'highpass',.4);tone(110,50,.12,'square',.22)},70)};
  const sndShake=()=>{noise(.08,3800,2,'highpass',.3);tone(240,120,.15,'square',.15)};
  const sndSiren=()=>{tone(700,1100,.35,'sawtooth',.14)};
  const sndHit=()=>{tone(200,70,.3,'sawtooth',.25);noise(.25,500,1,'lowpass',.35)};
  const sndCounter=()=>{tone(1300,500,.25,'triangle',.22);noise(.2,3000,1.5,'highpass',.3)};
  const sndTick=()=>tone(1800,1800,.05,'sine',.16);
  const sndPick=()=>{tone(880,1320,.12,'triangle',.2);setTimeout(()=>tone(1320,1760,.12,'triangle',.18),90)};
  const sndOpen=()=>tone(600,900,.1,'triangle',.1);
  const sndPhase=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.22,'triangle',.2),i*110))};
  const sndType=()=>noise(.03,2500,3,'highpass',.12);
  function cheerSnd(big){noise(big?2.4:1,700,.4,'bandpass',big?.3:.2,1400)}
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.24),i*110))};

  /* ---- 회견장 ---- */
  const floorTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4a4038';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.fillStyle=i%2?'rgba(255,255,255,.04)':'rgba(0,0,0,.08)';g.fillRect(i*36,0,36,h)}for(let i=0;i<200;i++){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,1)}g.strokeStyle='rgba(255,226,120,.25)';g.lineWidth=4;g.strokeRect(14,14,w-28,h-28)});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(XW*2+2,Z1-Z0+2),new THREE.MeshLambertMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(Z0+Z1)/2);scene.add(floor);
  BX(XW*2+6,.8,Z1-Z0+6,M(0x1a1624),0,-.45,(Z0+Z1)/2);
  /* 연단 + 배경 */
  const bn=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#10223a';g.fillRect(0,0,w,h);g.fillStyle='#ffd23f';g.font='bold 78px sans-serif';g.textAlign='center';g.fillText('긴급 기자회견',w/2,120);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.fillText('진실을 밝힌다 · 대국민 공개 브리핑',w/2,190);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<20;i++)g.fillRect(i*52,0,26,h)});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(26,6.5),new THREE.MeshBasicMaterial({map:bn}));back.position.set(0,6,Z0-3.4);scene.add(back);BX(27,7.5,.5,M(0x0c1020),0,6,Z0-3.8);
  BX(8,1.1,3,M(0x6a5036),0,.55,Z0-1.2);BX(2.6,1.7,1.2,M(0x3a2a1c),0,1.4,Z0-1.4);for(const x of[-.7,0,.7])CY(.05,.05,.5,M(0x222),x,2.5,Z0-1.0,null,5);
  /* TV 중계 카메라 · 붐 마이크 · 스포트라이트 · 연설자 */
  function tvCam(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);for(const a of[-.5,0,.5])CY(.05,.05,1.5,M(0x222),a*.6,.75,a*.4,g,5).rotation.z=a*.5;BX(.9,.6,1.4,M(0x2a2e38),0,1.7,0,g);CY(.28,.34,.7,M(0x111),0,1.7,.95,g,10).rotation.x=Math.PI/2;SP(.1,MB(0xff2a2a),.3,2.05,-.4,g);BX(.5,.25,.5,M(0x3a3e48),0,2.15,-.3,g);return g}
  tvCam(-XW-.8,-3,Math.PI/2*.9);tvCam(XW+.8,-1,-Math.PI/2*.9);tvCam(-XW-.8,5,Math.PI/2*.9);tvCam(XW+.8,6.5,-Math.PI/2*.9);
  const booms=[];
  for(const x of[-9,9]){const lamp=BX(1,.7,1,M(0x222),x,8.5,Z0-1.5);const cone=new THREE.Mesh(new THREE.CylinderGeometry(.2,3.2,8,16,1,true),MA(0xfff0c0,.07));cone.position.set(x,4.5,Z0-1.5);scene.add(cone)}
  const spk=new THREE.Group();spk.position.set(0,0,Z0-1.9);scene.add(spk);BX(.8,1.2,.5,M(0x1c2a44),0,2.0,0,spk);SP(.3,M(0xe0b090),0,2.85,0,spk);const spkArm=BX(.18,.8,.18,M(0x1c2a44),.55,2.2,.1,spk);
  /* 사이드 기자단·경호 (인스턴스) */
  const crowd=[];for(let r=0;r<3;r++)for(let i=0;i<22;i++){crowd.push({x:-XW-3-r*1.4,y:.6,z:Z0+.5+i*.95,ph:rnd(0,6)},{x:XW+3+r*1.4,y:.6,z:Z0+.5+i*.95,ph:rnd(0,6)})}
  const cB=new THREE.InstancedMesh(new THREE.BoxGeometry(.6,.9,.45),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length),cH=new THREE.InstancedMesh(new THREE.BoxGeometry(.38,.38,.38),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);cB.frustumCulled=cH.frustumCulled=false;scene.add(cB);scene.add(cH);
  {const c=new THREE.Color();crowd.forEach((p,i)=>{c.setHSL(Math.random(),.2,.3+Math.random()*.2);cB.setColorAt(i,c);c.setHSL(.07,.4,.55+Math.random()*.2);cH.setColorAt(i,c)})}
  const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{const j=cheer>.02?Math.max(0,Math.sin(t*9+p.ph))*.4*cheer:0;dummy.position.set(p.x,p.y+j,p.z);dummy.updateMatrix();cB.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.7+j;dummy.updateMatrix();cH.setMatrixAt(i,dummy.matrix)});cB.instanceMatrix.needsUpdate=true;cH.instanceMatrix.needsUpdate=true}
  const flashLights=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.5,8),MB(0xffffff,{transparent:true,opacity:0}));m.rotation.x=-Math.PI/2;m.position.set((i%2?1:-1)*(XW+2.5+Math.random()*3),1.6,Z0+1+Math.random()*(Z1-Z0-2));scene.add(m);flashLights.push({m,t:0})}
  let flashAuto=0;function popFlash(n){for(let i=0;i<n;i++){const f=flashLights[Math.floor(Math.random()*flashLights.length)];f.t=.1+Math.random()*.06}}
  for(let i=0;i<5;i++){BX(.3,6,.3,M(0x30303a),-XW-1,3,Z0+i*5);BX(.3,6,.3,M(0x30303a),XW+1,3,Z0+i*5)}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(36,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'기자',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a5a8a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PH;me.g.scale.multiplyScalar(SC);const H=PH*SC;
  {BX(H*.38/SC,H*.3/SC,H*.24/SC,M(0x2a4a6a),0,H*.58/SC,0,me.g);BX(H*.4/SC,.06,H*.25/SC,MB(0xffd23f),0,H*.73/SC,0,me.g);const cm=BX(.3,.22,.2,M(0x15151c),0,H*.62/SC,H*.18/SC,me.g);cm.scale.setScalar(1/SC*SC);BX(.1,.1,.06,MB(0x9ad8ff),0,H*.62/SC,H*.3/SC,me.g)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.04;scene.add(shadowM);

  /* ---- 특종 포인트 · 방해 오브젝트 ---- */
  const PTS=[],SON=[],FLR=[],SMK=[],BAR=[],TIPS=[],fx=[];
  const ringGeo=new THREE.RingGeometry(.94,1,48);
  function spawnPoint(){
    let x,z,tries=0;do{x=rnd(-12,12);z=rnd(-5,8.5);tries++}while(tries<20&&(PTS.some(p=>hyp(p.x-x,p.z-z)<6)||hyp(x-P.x,z-P.z)<3||BAR.some(b=>Math.abs(x-b.x)<b.w/2+2&&Math.abs(z-b.z)<2)));
    const g=new THREE.Group();g.position.set(x,.08,z);scene.add(g);const k=KINDS[Math.floor(Math.random()*3)];
    const zone=new THREE.Mesh(new THREE.CircleGeometry(2.3,36),MA(k.c,.2));zone.rotation.x=-Math.PI/2;g.add(zone);
    const inner=new THREE.Mesh(ringGeo,MA(0xffe27a,.95));inner.rotation.x=-Math.PI/2;inner.scale.setScalar(.9);g.add(inner);
    const outer=new THREE.Mesh(ringGeo,MA(0xffffff,.9));outer.rotation.x=-Math.PI/2;g.add(outer);
    const lab=canvasTex(256,64,(c,w,h)=>{c.fillStyle='rgba(10,14,26,.85)';c.fillRect(0,0,w,h);c.fillStyle='#'+('000000'+k.c.toString(16)).slice(-6);c.font='bold 28px sans-serif';c.textAlign='center';c.fillText(k.n,w/2,42)});const lm=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.7),new THREE.MeshBasicMaterial({map:lab,transparent:true}));lm.position.y=3.4;g.add(lm);
    /* 현장 인물 */
    const pp=new THREE.Group();BX(.5,.9,.34,M(0x3a3a50),0,1.0,0,pp);SP(.22,M(0xe0b090),0,1.7,0,pp);BX(.4,.3,.04,MB(0xffffff),.35,1.2,.2,pp);pp.position.set(0,0,0);g.add(pp);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,6,14,1,true),MA(k.c,.12));beam.position.y=3;g.add(beam);
    const dur0=phase>=3?2.6:3.0;
    const p={x,z,g,zone,inner,outer,lm,age:0,dur0,k,done:false,closeT:0,tickDone:false,pp,beam};PTS.push(p);sndOpen();return p}
  function addSonic(){const x=rnd(-13,13),z=rnd(-6,8);const g=new THREE.Group();g.position.set(x,.1,z);scene.add(g);const sp=BX(.9,.9,.9,M(0xff3a4a),0,.6,0,g);const tel=new THREE.Mesh(new THREE.RingGeometry(.9,1,28),MA(0xff4a5a,.9));tel.rotation.x=-Math.PI/2;g.add(tel);const rg=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),MA(0xff3a4a,.8));rg.rotation.x=-Math.PI/2;rg.visible=false;g.add(rg);const rg2=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),MA(0xff8a5a,.5));rg2.rotation.x=-Math.PI/2;rg2.visible=false;g.add(rg2);
    SON.push({x,z,g,sp,tel,rg,rg2,t:0,tele:.95,R:0,sp_:5.4+phase*.4,alive:true,hit:false});sndSiren();say('🔊 음향 방해 파동! 동심원을 피해라',1.2)}
  function addFlare(){const x=clamp(P.x+rnd(-5,5),-14,14),z=clamp(P.z+rnd(-4,4),-7,9.5),r=2.9;const g=new THREE.Group();g.position.set(x,.1,z);scene.add(g);const f=new THREE.Mesh(new THREE.CircleGeometry(r,28),MA(0xffee88,.2));f.rotation.x=-Math.PI/2;g.add(f);const e=new THREE.Mesh(new THREE.RingGeometry(r-.12,r,36),MA(0xffee66,.95));e.rotation.x=-Math.PI/2;g.add(e);const pr=new THREE.Mesh(new THREE.CircleGeometry(r,28),MA(0xffffff,.45));pr.rotation.x=-Math.PI/2;pr.position.y=.01;pr.scale.setScalar(.02);g.add(pr);
    FLR.push({x,z,r,g,f,pr,t:0,dur:1.15,alive:true});sndSiren();say('💡 조명 섬광 예고! 원 밖으로',1)}
  const smokeTex=canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,6,64,64,62);gr.addColorStop(0,'rgba(210,210,220,.85)');gr.addColorStop(1,'rgba(210,210,220,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  function addSmoke(x,z,life){const g=new THREE.Group();g.position.set(x,.2,z);scene.add(g);const puffs=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:smokeTex,transparent:true,depthWrite:false,opacity:.9}));m.rotation.x=-Math.PI/2;m.position.set(rnd(-1.6,1.6),.3+i*.04,rnd(-1.6,1.6));m.rotation.z=rnd(0,6);g.add(m);puffs.push(m)}
    SMK.push({x,z,g,puffs,life,max:life,r:3.6,grow:0});say('💨 연막! 수축 링이 가려진다 — 소리로 타이밍을 잡아라',1.6)}
  function addBarrier(z,x0,w,sp,ph){const g=new THREE.Group();g.position.set(x0,0,z);scene.add(g);BX(w,1.1,.8,M(0xe8e8ee),0,.55,0,g);for(let i=0;i<Math.floor(w/1.4);i++)BX(.7,.6,.84,M(i%2?0xff3a3a:0xffffff),-w/2+.7+i*1.4,.62,0,g);BX(w+.3,.12,.9,MB(0xffd23f),0,1.12,0,g);BAR.push({x:x0,z,w,g,sp,ph,x0})}
  function addTip(){if(TIPS.length>=2)return;const x=rnd(-13,13),z=rnd(-6,8.5);const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const nb=BX(.8,.12,1.05,M(0xffe27a),0,.7,0,g);BX(.7,.05,.9,M(0xffffff),0,.78,0,g);const rg=new THREE.Mesh(new THREE.RingGeometry(.8,1,24),MA(0x7aff9a,.8));rg.rotation.x=-Math.PI/2;rg.position.y=.09;g.add(rg);TIPS.push({x,z,g,nb,life:16});say('📓 취재 수첩 출현 — 주우면 경직 해제·판정 확대',1.4)}
  const fxGeo=new THREE.BoxGeometry(.12,.12,.12);
  function spark(x,y,z,n,col,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffe27a,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(1,5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1)})}}
  const pulses=[];function pulse(x,z,R,col){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(col||0x9aeaff,.9));m.rotation.x=-Math.PI/2;m.position.set(x,.15,z);scene.add(m);pulses.push({m,t:0,R})}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u><s style="left:40%"></s><s style="left:80%"></s></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const news=document.createElement('div');news.className='news';news.innerHTML='<b>NEWS · 1면</b><h3></h3>';wrap.appendChild(news);const newsH=news.querySelector('h3');
  const vf=document.createElement('div');vf.className='vf';vf.innerHTML='<i></i><i></i><i></i><i></i><em></em><b>REC</b><u>1/250 · ISO 1600</u>';wrap.appendChild(vf);
  const live=document.createElement('div');live.className='live';live.innerHTML='<span>LIVE</span><div><p>🔴 긴급 기자회견 생중계 · 현장 속보 — 은폐 의혹 문건 공개 임박 · 취재진 수백 명 운집 · 보도 통제 논란 · 결정적 한 컷을 잡아라</p></div>';wrap.appendChild(live);
  const photos=document.createElement('div');photos.className='photos';wrap.appendChild(photos);
  const snapfx=document.createElement('div');snapfx.className='snapfx';wrap.appendChild(snapfx);
  const tcv=document.createElement('canvas');tcv.width=160;tcv.height=100;
  function takePhoto(perfect){try{renderer.render(scene,cam);const sx=renderer.domElement.width,sy=renderer.domElement.height,cw=sx*.5,ch=cw*.625,x0=(sx-cw)/2,y0=sy*.5-ch/2;const g=tcv.getContext('2d');g.drawImage(renderer.domElement,x0,y0,cw,ch,0,0,160,100);const po=document.createElement('div');po.className='po '+(perfect?'gold':'blur');po.innerHTML='<img src="'+tcv.toDataURL('image/jpeg',.55)+'"><small>'+(perfect?'★ 속보!':'흔들림')+'</small>';photos.appendChild(po);while(photos.children.length>3)photos.removeChild(photos.firstChild)}catch(e){}
    snapfx.classList.remove('on');void snapfx.offsetWidth;snapfx.classList.add('on')}
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  let typeQ=null;function typeHead(text,keep){if(typeQ)clearInterval(typeQ);news.classList.add('on');newsH.textContent='';let i=0;typeQ=setInterval(()=>{i++;newsH.textContent=text.slice(0,i);sndType();if(i>=text.length){clearInterval(typeQ);typeQ=null;if(!keep)setTimeout(()=>news.classList.remove('on'),1600)}},45)}
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?68:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:8,vx:0,vz:0,fx:0,fz:-1,ft:0,stun:0,act:0,actT:0,cd:0,wide:false,pend:null};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,gauge=0,phase=1,mistakes=0,hitsN=0,whiffs=0,perfects=0,shots=0,shake=0,fadeDmg=0,flashA=0,freeze=0,end=null,camX=0,count=0,gt=0,ptT=1.2,sonT=5,flrT=9,smkT=9,tipT=7,nextHead=0;
  const fails=()=>hitsN+whiffs;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📸<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 판정 ---- */
  const outerR=p=>p.age<=p.dur0?.9+2.5*(1-p.age/p.dur0):Math.max(.3,.9-(p.age-p.dur0)*1.2);
  const smoked=p=>SMK.some(s=>hyp(s.x-p.x,s.z-p.z)<s.r+1);
  function kdown(){
    if(state!=='play'||P.stun>0||P.cd>0)return;
    const pt=PTS.filter(p=>!p.done&&hyp(P.x-p.x,P.z-p.z)<2.4).sort((a,b)=>hyp(P.x-a.x,P.z-a.z)-hyp(P.x-b.x,P.z-b.z))[0];
    if(pt){
      const diff=Math.abs(outerR(pt)-.9),tol=P.wide?.5:.34;const perfect=diff<tol&&pt.age<=pt.dur0+.4;
      P.act=.55;P.actT=0;P.cd=.65;shots++;pt.done=true;pt.closeT=.5;
      sndShutter();takePhoto(perfect);flashA=perfect?1:.45;shake=perfect?.18:.08;popFlash(perfect?12:4);cheer=Math.max(cheer,perfect?1:.4);
      if(perfect){perfects++;freeze=.1;gain(14);shout('📸 속보! 진실의 셔터!',1.1);spark(pt.x,1.5,pt.z,30,[0xffe27a,0xffffff,pt.k.c],6);typeHead(HEAD[Math.min(3,Math.floor(gauge/25))],false)}
      else{gain(4);shout('흔들린 사진…',.8);say('링이 겹치는 찰나에 눌러라',1.1);spark(pt.x,1.2,pt.z,8,0xcccccc,3)}
      if(P.wide){P.wide=false}
      return}
    /* 포인트 밖 : 반격파 */
    P.act=.5;P.actT=0;P.cd=1.3;sndCounter();pulse(P.x,P.z,6);flashA=.35;
    let n=0;const R=6;
    SON.forEach(w=>{if(!w.alive)return;const d=hyp(P.x-w.x,P.z-w.z);if(w.t>=w.tele&&Math.abs(d-w.R)<=R){w.alive=false;n++;spark(P.x+(w.x-P.x)*.3,1,P.z+(w.z-P.z)*.3,10,0x9aeaff,3)}else if(w.t<w.tele&&d<R+2){w.alive=false;n++;spark(w.x,1,w.z,10,0x9aeaff,3)}});
    SMK.forEach(s=>{if(hyp(P.x-s.x,P.z-s.z)<R+s.r*.5&&s.life>0){s.life=Math.min(s.life,.4);n++}});
    FLR.forEach(f=>{if(f.alive&&hyp(P.x-f.x,P.z-f.z)<R+f.r){f.alive=false;n++;spark(f.x,.5,f.z,10,0xffee88,3)}});
    if(n){say('🛡 프레스 플래시 반격! 방해를 상쇄했다',1.2);spark(P.x,1.2,P.z,14,[0x9aeaff,0xffffff],4)}
    else{whiffs++;stagger('헛짚었다! 취재 경직',.8,false)}
  }
  function stagger(txt,t,fromHit){if(P.stun>0&&fromHit)return;P.stun=Math.max(P.stun,t);P.act=0;P.vx*=.2;P.vz*=.2;shake=.3;fadeDmg=.5;sndShake();shout(txt,1.1);if(fromHit){hitsN++;gain(-6,true);sndHit()}}
  function gain(v,quiet){gauge=clamp(gauge+v,0,100);
    if(v>0&&gauge>=100&&state==='play')win();
    const np=gauge>=80?3:gauge>=40?2:1;if(np>phase){phase=np;sndPhase();flashA=.6;cheer=1;shout(np===2?'⚡ 긴급 속보 단계!':'🗞 1면 톱기사 확정 직전!',1.6);typeHead(HEAD[np],false);say(np===2?'연막·섬광 방해가 시작된다':'파동이 거세진다 — 마지막 한 장!',2.2);cheerSnd(false)}
    else if(np<phase&&!quiet)phase=np;if(np<phase)phase=np}
  function win(){
    if(state==='win'||state==='over')return;state='win';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,hits:hitsN,whiffs,perfects,shots,fails:f,time:Math.round(clock)}};sndWin();cheer=1;cheerSnd(true);flashA=1;popFlash(16);typeHead(HEAD[3],true);shout('🗞 1면 톱기사 확정!',4);
    setTimeout(()=>{news.classList.remove('on');overlay(`<h2>🗞 1면 톱기사 확정!</h2><p>방해를 뚫고 결정적 순간을 담았다. 특종이다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (방해 피격 ${hitsN} · 헛짚음 ${whiffs}) · 퍼펙트 ${perfects}장 / 셔터 ${shots}장 · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done)},3200)}
  function reset(){PTS.splice(0).forEach(p=>scene.remove(p.g));SON.splice(0).forEach(w=>scene.remove(w.g));FLR.splice(0).forEach(f=>scene.remove(f.g));SMK.splice(0).forEach(s=>scene.remove(s.g));BAR.splice(0).forEach(b=>scene.remove(b.g));TIPS.splice(0).forEach(t=>scene.remove(t.g));
    P.x=0;P.z=8;P.vx=P.vz=0;P.stun=0;P.act=0;P.cd=0;P.wide=false;gauge=0;phase=1;gt=0;ptT=1.2;sonT=7;flrT=9;smkT=9;tipT=7;state='count';count=3;say('📰 현장 속보 쇼다운!',1.6)}
  function startGame(){hitsN=whiffs=perfects=shots=0;clock=0;reset()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);if(typeQ)clearInterval(typeQ);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt0){
    let dt=dt0;if(freeze>0){freeze-=dt0;dt=dt0*.1}
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.4);cheer=Math.max(0,cheer-dt0*.35);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    gt+=dt;
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('📸 취재 시작!',1);say('황금 링이 겹치는 순간 K! 방해 파동은 피하거나 반격',2.6)}}
    if(state==='play'||state==='win'){if(state==='play')clock+=dt0}
    if(state==='play'){
      stepPlayer(dt);
      const maxPts=phase>=2?2:1;
      ptT-=dt;if(ptT<=0&&PTS.length<maxPts){const p=spawnPoint();ptT=rnd(1,1.6);if(phase>=2&&Math.random()<.5)addSmoke(p.x,p.z,7)}
      /* 방해 스케줄 */
      sonT-=dt;if(sonT<=0){addSonic();sonT=rnd(7,10)/(1+(phase-1)*.35)}
      if(phase>=2){flrT-=dt;if(flrT<=0){addFlare();flrT=rnd(6,9)/(1+(phase-2)*.4)}
        if(BAR.length<1)addBarrier(-1.5,0,6,2.2,0)}
      if(phase>=3&&BAR.length<2)addBarrier(4.5,5,6,-2.6,2);
      tipT-=dt;if(tipT<=0){addTip();tipT=rnd(10,14)}
      /* 포인트 */
      for(let i=PTS.length-1;i>=0;i--){const p=PTS[i];if(p.done){p.closeT-=dt;p.g.scale.setScalar(Math.max(.01,p.closeT*2));if(p.closeT<=0){scene.remove(p.g);PTS.splice(i,1);ptT=Math.max(ptT,.9)}continue}
        p.age+=dt;
        if(smoked(p)&&!p.tickDone&&p.age>=p.dur0-.12){p.tickDone=true;sndTick()}
        if(p.age>p.dur0+.55){p.done=true;p.closeT=.5;gain(-2,true);say('특종 포인트가 닫혔다…',1.1)}}
      /* 음향 파동 */
      for(let i=SON.length-1;i>=0;i--){const w=SON[i];w.t+=dt;if(!w.alive){scene.remove(w.g);SON.splice(i,1);continue}
        if(w.t>=w.tele){w.R+=w.sp_*dt;if(!w.hit&&P.stun<=0){const d=hyp(P.x-w.x,P.z-w.z);if(Math.abs(d-w.R)<.75){w.hit=true;stagger('🔊 음향 파동 피격! 취재 경직',.9,true)}}if(w.R>26){scene.remove(w.g);SON.splice(i,1)}}}
      /* 섬광 */
      for(let i=FLR.length-1;i>=0;i--){const f=FLR[i];if(!f.alive){scene.remove(f.g);FLR.splice(i,1);continue}f.t+=dt;if(f.t>=f.dur){const d=hyp(P.x-f.x,P.z-f.z);flashA=Math.max(flashA,.9);popFlash(10);sndShutter();spark(f.x,.5,f.z,14,[0xffee88,0xffffff],5);if(d<f.r+.2)stagger('💡 섬광 피격! 눈이 부시다',1.2,true);scene.remove(f.g);FLR.splice(i,1)}}
      /* 연막 */
      for(let i=SMK.length-1;i>=0;i--){const s=SMK[i];s.life-=dt;s.g.children.forEach((m,k)=>{m.rotation.z+=dt*.15*(k%2?1:-1);m.material.opacity=Math.min(.9,s.life*1.2,(s.max-s.life)*1.5)});if(s.life<=0){scene.remove(s.g);SMK.splice(i,1)}}
      /* 바리케이드 */
      BAR.forEach(b=>{b.ph+=dt*.35;b.x=b.x0+Math.sin(b.ph*Math.abs(b.sp)*.5)*(b.sp>0?8:-8);b.g.position.x=b.x});
      /* 수첩 */
      for(let i=TIPS.length-1;i>=0;i--){const t=TIPS[i];t.life-=dt;if(hyp(P.x-t.x,P.z-t.z)<1.3){sndPick();P.stun=0;P.wide=true;spark(t.x,1,t.z,16,[0x7aff9a,0xffffff],4);say('📓 취재 수첩! 경직 해제 · 다음 셔터 판정 확대',1.6);scene.remove(t.g);TIPS.splice(i,1)}else if(t.life<=0){scene.remove(t.g);TIPS.splice(i,1)}}
    }
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=10*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=pulses.length-1;i>=0;i--){const p=pulses[i];p.t+=dt0;const u=p.t/.4;p.m.scale.setScalar(.5+p.R*u);p.m.material.opacity=Math.max(0,.9*(1-u));if(u>=1){scene.remove(p.m);pulses.splice(i,1)}}
    flashLights.forEach(f=>{if(f.t>0){f.t-=dt0;f.m.material.opacity=f.t>0?1:0}});flashAuto-=dt0;if(flashAuto<=0){popFlash(1+phase);flashAuto=rnd(.3,.8)}
  }
  function stepPlayer(dt){
    const [ix,iz,L]=inDir();P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);P.act=Math.max(0,P.act-dt);P.actT+=dt;
    let sp=6.4;if(P.stun>0)sp=1.6;else if(P.act>0)sp=3.4;
    P.vx+=clamp(ix*sp-P.vx,-34*dt,34*dt);P.vz+=clamp(iz*sp-P.vz,-34*dt,34*dt);
    let nx=clamp(P.x+P.vx*dt,-XW+.8,XW-.8),nz=clamp(P.z+P.vz*dt,Z0+1.5,Z1-.5);
    /* 바리케이드 충돌 */
    BAR.forEach(b=>{if(Math.abs(nx-b.x)<b.w/2+.45&&Math.abs(nz-b.z)<.85){if(Math.abs(P.z-b.z)>=.85){nz=P.z}else nx=P.x>b.x?b.x+b.w/2+.45:b.x-b.w/2-.45}});
    P.x=nx;P.z=nz;if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}}
  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.z=P.stun>0?Math.sin(t*40)*.08:0;
    if(P.stun>0)pose(me,'flinch',t*3);else if(P.act>0)pose(me,'film',P.actT*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,state==='win'?'cheers':'idle',t);
    shadowM.position.set(P.x,.04,P.z);
    /* 특종 포인트 */
    spkArm.rotation.z=Math.sin(t*3)*.6;spkArm.position.y=2.2+Math.sin(t*3)*.12;booms.forEach((b,i)=>{b.position.x=-8+i*8+Math.sin(t*.5+i)*1.8});
    PTS.forEach(p=>{const sm=smoked(p);const R=outerR(p);p.outer.scale.setScalar(Math.max(.2,R));const near=Math.abs(R-.9)<(P.wide?.5:.34);p.outer.material.opacity=sm?.04:(near?1:.75);p.outer.material.color.setHex(near?0xfff070:0xffffff);p.inner.material.opacity=near?(sm?.7:1):.8;p.inner.scale.setScalar(.9+(near?.12:0)+(sm&&near?Math.sin(t*50)*.1:0));p.zone.material.opacity=.14+(hyp(P.x-p.x,P.z-p.z)<2.4?.14:0);p.pp.rotation.y=Math.atan2(P.x-p.x,P.z-p.z);p.lm.quaternion.copy(cam.quaternion);p.beam.material.opacity=.1+Math.sin(t*3)*.03});
    SON.forEach(w=>{if(w.t<w.tele){w.tel.visible=true;const k=w.t/w.tele;w.tel.scale.setScalar(.9+Math.sin(t*30)*.1+k*.8);w.sp.scale.setScalar(1+Math.sin(t*30)*.12);w.rg.visible=w.rg2.visible=false}else{w.tel.visible=false;w.rg.visible=w.rg2.visible=true;w.rg.scale.setScalar(Math.max(.5,w.R));w.rg2.scale.setScalar(Math.max(.4,w.R-1.2));w.rg.material.opacity=Math.max(.1,.85-w.R/32);w.rg2.material.opacity=.4}});
    FLR.forEach(f=>{const u=Math.min(1,f.t/f.dur);f.pr.scale.setScalar(Math.max(.02,u));f.f.material.opacity=.15+Math.sin(t*24)*.06});
    TIPS.forEach(tp=>{tp.nb.rotation.y=t*2;tp.nb.position.y=.7+Math.sin(t*3)*.12});
    /* HUD */
    hpE.textContent='📰 특종 '+Math.floor(gauge)+'%';
    rtE.textContent=['','① 단독 입수','② 긴급 속보','③ 1면 톱'][phase];
    midE.innerHTML=`<span>진실의 셔터</span><small>퍼펙트 ${perfects}장 · 실수 ${fails()}${P.wide?' · 📓판정 확대':''}</small>`;
    scU.style.width=gauge+'%';scS.textContent=`특종 게이지 ${Math.floor(gauge)}% · 40% 긴급 속보 → 80% 1면 톱 → 100% 확정`;
    let pr='';if(state==='play'){if(P.stun>0)pr='취재 경직… 📓수첩을 주우면 해제';else{const pt=PTS.find(p=>!p.done&&hyp(P.x-p.x,P.z-p.z)<2.4);if(pt)pr=Math.abs(outerR(pt)-.9)<(P.wide?.5:.34)?'✨ 지금 K = 진실의 셔터!':'수축 링이 황금 링에 겹치는 순간 K';else if(SON.some(w=>w.t>=w.tele&&Math.abs(hyp(P.x-w.x,P.z-w.z)-w.R)<6)||FLR.length)pr='🛡 방해가 다가온다 — 포인트 밖에서 K = 반격';else pr='특종 샷 포인트로 이동해라'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✨'||pr[0]==='🛡');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    {camX+=(P.x*.3-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}cam.position.set(camX+sx,21+sy,22);cam.lookAt(camX*.7,0,-.5)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[기자 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__rpDbg={P,PTS,SON,FLR,SMK,BAR,TIPS,keys,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),outerR,get state(){return state},get gauge(){return gauge},get phase(){return phase},get fails(){return fails()},get hits(){return hitsN},get whiffs(){return whiffs},get perfects(){return perfects},setGauge:v=>{gauge=v;gain(0)},spawnPoint,addSonic,addFlare,addSmoke,addTip};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0e1a"/><stop offset="1" stop-color="#2a2438"/></linearGradient><radialGradient id="rgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#rg1)"/><rect x="180" y="60" width="440" height="110" fill="#10223a" stroke="#ffd23f" stroke-width="4"/><text x="400" y="128" text-anchor="middle" font-size="44" font-weight="bold" fill="#ffd23f" font-family="sans-serif">긴급 기자회견</text>
<polygon points="100,600 700,600 600,330 200,330" fill="#4a4038"/><ellipse cx="400" cy="470" rx="190" ry="48" fill="#ffe27a" opacity=".18"/><ellipse cx="400" cy="470" rx="90" ry="22" fill="none" stroke="#ffe27a" stroke-width="5"/><ellipse cx="400" cy="470" rx="150" ry="38" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/>
<g fill="#2a4a6a"><rect x="378" y="380" width="44" height="76" rx="10"/></g><circle cx="400" cy="362" r="17" fill="#f2c9a8"/><rect x="392" y="396" width="26" height="18" rx="3" fill="#15151c"/><circle cx="405" cy="405" r="5" fill="#9ad8ff"/>
<g fill="none" stroke="#ff4a5a" stroke-width="5" opacity=".7"><circle cx="160" cy="470" r="40"/><circle cx="160" cy="470" r="70"/></g><g fill="#fff" opacity=".9"><circle cx="90" cy="300" r="9"/><circle cx="700" cy="260" r="7"/><circle cx="620" cy="410" r="6"/></g><rect width="800" height="600" fill="url(#rgv)"/></svg></div><div class="ic" style="--a:#ffb23a;--b:#ffe27a"><div class="ihd"><span class="tag">BREAKING · 현장 속보</span><h2>📰 기자 게임</h2></div><p class="lead">사진 한 장 한 장으로 <b>특종 게이지</b>를 100% 채우면 승리!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 움직여서 <b>빛나는 동그라미</b> 위로 가기</span></li><li><i>2</i><span>동그라미 안에서 <b>흰 링이 노란 링에 딱 맞을 때 K</b> = 사진 촬영! (맞추면 게이지 많이 오름)</span></li><li><i>3</i><span><b>빨간 원 · 노란 원</b>이 번쩍이면 <b>피하기</b>. 맞으면 잠깐 멈추고 게이지가 줄어요</span></li><li><i>4</i><span>동그라미 <b>밖에서 K</b> = 방해 막기 (방해가 가까이 있을 때만!)</span></li><li class="w"><i>★</i><span>📓 수첩을 주우면 멈춤이 풀리고 촬영이 더 쉬워져요. 시간 제한 없음!</span></li></ul></div>`,'▶ 취재 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_reporter={title:'기자 게임',run};
})();
