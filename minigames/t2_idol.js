/* ===== 아이돌 게임 — 생방송 가요대전: 무대 사고 수습 & 라이브 완주 (직업별 미니게임 · 아이돌) =====
 * 무대 장치가 터져 인이어·마이크가 튕겨 나갔다. 방송 카메라(붉은 ON AIR 부채꼴)가 비추는 동안은 프로답게 라이브, 사각지대에선 장비 회수!
 * W A S D : 무대 이동 — 강풍 에어젯 · 드라이아이스 안개 · 굴러오는 소품 · 백댄서 대형 · 리프트를 피한다
 * K       : ① 장비 옆 = 회수(인이어·마이크·벨트) ② ON AIR 화각 안 = 박자에 맞춰 라이브 제스처 ③ 클로즈업 카운트다운 = 완벽한 미소 ④ 피날레 = 엔딩 요정 포즈
 * 1절 · 2절 · 클라이맥스를 버티고 마지막 엔딩 요정 클로즈업을 성공하면 클리어. 시간 제한 없음, 점프 키 없음.
 * 실수 = 위험물에 맞음 · 방송 사고(게이지 100%) · 피날레 타이밍 실패 / 등급 0~1 S · 2~5 A · 6~9 B · 10+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=5?'A':f<=9?'B':'C';
const BX0=9.0,BZ0=5.6,TR=.4,LR=2.6,FR=10.5,FHA=.3;
const SECN=['1절','2절','클라이맥스'];
const CSS=`#mgId{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgId canvas.main{display:block;width:100%;height:100%}
#mgId .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgId .hud b{font-size:20px;white-space:nowrap}
#mgId .hud .mid{text-align:center;font-size:17px}
#mgId .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgId .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgId .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgId .bar.f i{background:#7ed957}


#mgId .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgId .msg.on{opacity:1}
#mgId .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgId .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgId .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgId .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgId .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgId .ov b{font-weight:800;color:#fff3b0}
#mgId .ov .keys{font-size:15px;color:#ffe9a8}
#mgId .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgId .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgId .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgId .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgId .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgId .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgId .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgId .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgId .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgId .ic ul.rl li.w{border-left-color:#ff5a48}
#mgId .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgId .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgId .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgId .ov{padding:20px 16px 44px}#mgId .ic{gap:10px;padding:26px 22px 22px}#mgId .ic h2{font-size:34px}#mgId .ic p.lead{font-size:18px;line-height:1.4}#mgId .ic ul.rl{gap:6px}#mgId .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgId .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgId .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgId .ic h2{font-size:36px}#mgId .ic ul.rl li{font-size:16px}}
#mgId .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgId .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgId .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgId .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgId .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgId .bar{height:5px;margin-top:2px}#mgId .hud b{font-size:16px}}
@media (pointer:coarse){#mgId .stick{display:block}#mgId .btn{display:flex}}







#mgId canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgId .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgId .radio.on{opacity:1}
#mgId .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgId .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgId .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgId .radio{top:36px;font-size:11.5px}#mgId canvas.map{top:34px;width:90px;height:58px}#mgId .hud b{font-size:16px}}

#mgId .ov{background:rgba(6,10,6,.94)}
#mgId .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgId .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgId .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgId .ic ul.rl li b{color:#ffe27a}
#mgId .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgId .ic p.lead{font-size:20px}#mgId .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgId .ic ul.rl li{font-size:16px}}
#mgId canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgId .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgId .fade.on{opacity:.85}
#mgId .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgId .bigmsg.on{opacity:1;transform:scale(1)}
#mgId .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgId .gauge.on{display:block}
#mgId .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgId .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgId .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgId .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgId .msg{font-size:28px;color:#fff}
#mgId .hud b{font-size:22px}
@media (max-width:600px){#mgId .bigmsg{font-size:44px}}
`;
const CSS2=`#mgId .gbar{position:absolute;top:40px;width:min(260px,34vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
#mgId .gbar.l{left:10px}#mgId .gbar.r{right:10px;text-align:right}
#mgId .gbar div{position:relative;height:14px;border-radius:7px;background:#000a;border:2px solid #fff8;overflow:hidden;margin-top:2px}#mgId .gbar u{display:block;height:100%;width:0;text-decoration:none}
#mgId .gbar.l u{background:linear-gradient(90deg,#ffd447,#ff3a3a)}#mgId .gbar.r u{background:linear-gradient(90deg,#4ae0ff,#ff4aa8,#ffd447);margin-left:auto}
#mgId .gbar.r s{position:absolute;top:0;bottom:0;width:2px;background:#fffd}
#mgId .gbar.hot div{border-color:#ff5a4a;animation:idp .5s infinite alternate}@keyframes idp{to{box-shadow:0 0 14px #ff5a4a}}
#mgId .eq{position:absolute;left:10px;top:74px;display:flex;gap:6px;pointer-events:none}
#mgId .eq span{padding:3px 9px;border-radius:10px;font:800 12px 'Noto Sans KR',sans-serif;background:#0a122acc;color:#9affc8;border:2px solid #9affc8}
#mgId .eq span.off{color:#ff9a9a;border-color:#ff5a5a;animation:idq .5s infinite alternate}@keyframes idq{to{background:#5a1010cc}}
#mgId .combo{position:absolute;left:14px;top:34%;transform:translateY(-50%);font:900 34px 'Do Hyeon','Noto Sans KR',sans-serif;color:#ff9ad0;text-shadow:0 2px 0 #7a1a4a,0 0 14px #ff4aa8;pointer-events:none;opacity:0;transition:opacity .2s}#mgId .combo.on{opacity:1}#mgId .combo small{display:block;font-size:13px;color:#fff;text-shadow:0 1px 3px #000}
#mgId .cdn{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font:900 120px 'Do Hyeon','Noto Sans KR',sans-serif;color:#fff;text-shadow:0 0 24px #ff4aa8,0 4px 0 #000;pointer-events:none;opacity:0}#mgId .cdn.on{opacity:.95}#mgId .cdn.go{color:#9affc8;text-shadow:0 0 28px #4aff9a,0 4px 0 #000}
#mgId .noi{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(150,120,255,.0) 0 3px,rgba(150,120,255,.22) 3px 5px);mix-blend-mode:screen;box-shadow:inset 0 0 90px #7a5aff88;transition:opacity .25s;animation:idn .12s steps(2) infinite}@keyframes idn{to{background-position:0 6px}}
#mgId .onv{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 70px #ff2a4acc;transition:opacity .2s}
#mgId .prompt{bottom:40px!important;font-size:22px!important;padding:9px 22px!important;font-weight:900!important}
#mgId .slate{position:absolute;left:50%;top:82%;transform:translate(-50%,-50%) rotate(-3deg);width:min(460px,86vw);background:#140a2a;border:4px solid #ff4aa8;border-radius:12px;color:#fff;font:800 24px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;z-index:30;pointer-events:none}
#mgId .slate div{padding:20px 10px}#mgId .slate small{display:block;font-size:15px;color:#ffd447;margin-top:6px}
#mgId .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#eef4ff;background:#140a2a;border:2px solid #ff4aa8;border-radius:10px;padding:8px 12px;max-width:min(340px,78vw)}#mgId .rep b{color:#ffd447}
#mgId.dancing .hud,#mgId.dancing .gbar,#mgId.dancing .eq,#mgId.dancing .combo,#mgId.dancing .prompt,#mgId.dancing .stick,#mgId.dancing .btn,#mgId.dancing .rsbtn{display:none!important}
#mgId canvas.hw{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#mgId .pad{position:absolute;left:0;right:0;bottom:max(10px,env(safe-area-inset-bottom));display:none;justify-content:center;gap:8px;z-index:6}
#mgId .pad button{width:17%;max-width:76px;aspect-ratio:1;border-radius:16px;border:2px solid #fff9;background:#2a1248dd;color:#fff;font:900 30px 'Noto Sans KR',sans-serif;touch-action:none}
@media (pointer:coarse){#mgId.dancing .pad{display:flex}}`;
/* ---- 안무: 동작마다 몸 · 팔 · 팔꿈치 · 다리 · 무릎의 목표 각도를 정하고 부드럽게 따라간다 ----
 * [몸x, 몸y, 몸 앞뒤기울, 몸 좌우기울, 머리x, 머리z, 팔0x, 팔0z, 팔1x, 팔1z, 팔꿈치0, 팔꿈치1, 다리0x, 다리0z, 다리1x, 다리1z, 무릎0, 무릎1] (팔0 = 화면 왼쪽) */
function moveTarget(name,t,b){const v=[0,b*.07,0,0,0,0, 0,-.1,0,.1, 0,0, 0,0,0,0, 0,0];
  const set=o=>{for(const k in o)v[k]=o[k]};
  if(name==='w')set({1:.1+b*.14,4:-.22,5:-.12,6:.15,7:-.75,8:-3.0,9:.2,10:-1.5,11:0,13:-.14,15:.14});
  else if(name==='a')set({0:-.26,3:.2,5:.16,6:-.3,7:-1.95,8:-.9,9:-1.25,11:-.5,13:-.42,15:.05,16:.12});
  else if(name==='d')set({0:.26,3:-.2,5:-.16,6:-.9,7:1.25,8:-.3,9:1.95,10:-.5,13:-.05,15:.42,17:.12});
  else if(name==='s')set({1:-.2,2:.2,4:-.12,6:-1.5,7:.25,8:-1.5,9:-.25,10:-.25,11:-.25,12:-.8,13:-.2,14:-.8,15:.2,16:1.45,17:1.45});
  else if(name==='k')set({1:.04+b*.06,3:.08,5:.26,6:-2.75,7:.42,8:-2.75,9:-.42,10:-1.05,11:-1.05,14:-.55,17:1.15});
  else if(name==='spin')set({1:.16,6:-.2,7:-1.6,8:-.2,9:1.6,13:-.1,15:.1});
  else if(name==='miss')set({1:-.08,2:.38,4:.35,6:-.9,7:-.35,8:-.7,9:.4,10:-.6,11:-.6,12:.25,14:-.3,16:.5,17:.4});
  else{const s=Math.sin(t*6.2);set({0:s*.07,1:b*.09,3:-s*.05,5:s*.09,6:-.55+s*.55,7:-.22,8:-.55-s*.55,9:.22,10:-1.15,11:-1.15,12:-b*.12,14:-b*.12,16:b*.3,17:b*.3})}
  return v}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{while(a>Math.PI)a-=6.283185;while(a<-Math.PI)a+=6.283185;return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgIdCss')){const s=document.createElement('style');s.id='mgIdCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgId';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x090614);scene.fog=new THREE.Fog(0x090614,36,70);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xc8b8ff,0x24183c,.9));const sun=new THREE.DirectionalLight(0xfff0f8,.65);sun.position.set(-4,16,10);scene.add(sun);
  const pl1=new THREE.PointLight(0xff4aa8,.7,26);pl1.position.set(-7,5,1);scene.add(pl1);const pl2=new THREE.PointLight(0x4ae0ff,.7,26);pl2.position.set(7,5,1);scene.add(pl2);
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
  const sndGood=()=>{[523,659,784].forEach((f,i)=>tone(f,f,.4,'triangle',.09,i*.05))};
  const sndPerfect=()=>{[659,784,988,1319].forEach((f,i)=>{tone(f,f,.6,'sine',.11,i*.05);tone(f*2,f*2,.3,'triangle',.035,i*.05)})};
  const sndHit=()=>{tone(150,60,.3,'sawtooth',.16);noise(.18,500,1,'lowpass',.28)};
  const sndBlast=()=>{noise(.9,300,.6,'lowpass',.35,60);tone(90,40,.7,'sawtooth',.2)};
  const sndJet=()=>{noise(.5,1200,.8,'bandpass',.12,400)};
  const sndWarn=()=>{tone(880,880,.07,'square',.04);tone(880,880,.07,'square',.04,.12)};
  const sndCut=()=>{tone(1400,1400,.05,'square',.05);tone(1900,1900,.07,'square',.05,.07)};
  const sndPick=()=>{[784,1047].forEach((f,i)=>tone(f,f,.25,'triangle',.12,i*.07))};
  const sndWhiff=()=>{noise(.08,1800,2,'highpass',.08)};
  const sndTick=n=>tone(n?1320:660,n?1320:660,.12,'sine',.12);
  const sndClaim=()=>{[0,.18,.36].forEach(d=>tone(740,480,.16,'square',.12,d));noise(.5,800,.7,'bandpass',.2,200)};
  const sndFin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,1.2,'sine',.14);tone(f/2,f/2,1.2,'triangle',.06)},i*120));for(let i=0;i<24;i++)setTimeout(()=>noise(.07,rnd(1200,3600),1,'bandpass',.08),500+i*80)};
  const sndSec=()=>{[392,523,659,784].forEach((f,i)=>tone(f,f,.7,'sine',.12,i*.09));noise(.6,600,.5,'bandpass',.1,2400)};

  /* ---- 무대 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1e1840');gr.addColorStop(1,'#0e0a22');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,90,200,.24)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}for(let i=0;i<500;i++){g.fillStyle='rgba(190,170,255,'+rnd(.02,.07)+')';g.fillRect(Math.random()*w,Math.random()*h,rnd(1,4),rnd(1,3))}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(3,2);
  flat(new THREE.PlaneGeometry(21.6,13.6),M(0xffffff,{map:floorT}),0,0,0);
  flat(new THREE.PlaneGeometry(60,40),MB(0x06040e),0,-.05,10);
  const edgeC=MB(0xff4aa8);BX(21.8,.1,.16,edgeC,0,.05,6.8);BX(21.8,.1,.16,edgeC,0,.05,-6.8);BX(.16,.1,13.6,MB(0x4ae0ff),-10.8,.05,0);BX(.16,.1,13.6,MB(0x4ae0ff),10.8,.05,0);
  flat(new THREE.RingGeometry(3.4,3.55,56),MA(0xff4aa8,.35),0,.03,0);
  /* 리프트 */
  const lift={s:'down',t:6,h:0,th:0};
  const liftM=CY(LR,LR,1,M(0x2c2450,{emissive:0x1a0a3a}),0,-.47,0,scene,40);const liftTop=flat(new THREE.CircleGeometry(LR-.1,40),MA(0xffffff,.1),0,.04,0);const liftRing=flat(new THREE.RingGeometry(LR-.12,LR+.05,48),MA(0xffb02a,.0),0,.07,0);
  /* 뒷벽 LED + 트러스 */
  BX(22,5.6,.4,M(0x120c22),0,2.8,-7.9);
  const ledT=canvasTex(512,128,()=>{});const ledM=new THREE.Mesh(new THREE.PlaneGeometry(20,4.6),new THREE.MeshBasicMaterial({map:ledT}));ledM.position.set(0,3.1,-7.65);scene.add(ledM);
  function ledDraw(t,pu,sc){const g=ledT.userData.c.getContext('2d'),w=512,h=128;const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#3a0a6a');gr.addColorStop(.5,sc>1?'#ff3a3a':'#ff3aa8');gr.addColorStop(1,'#1a6aff');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<16;i++){const bh=14+70*Math.abs(Math.sin(t*1.7+i*.7))*(.55+pu*.45);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(i*32+4,h-bh,24,bh)}g.fillStyle='#fff';g.font='900 46px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.fillText('가요대전  LIVE',w/2,64);ledT.needsUpdate=true}
  ledDraw(0,0,0);
  BX(22,.3,.3,M(0x1a1430),0,6.6,-6.2);for(let i=0;i<9;i++)SPH(.22,MB([0xff4aa8,0x4ae0ff,0xffd447][i%3]),-10+i*2.5,6.4,-6.1);
  BX(1.5,3.4,1.4,M(0x14101e),-10.6,1.7,-6.3);BX(1.5,3.4,1.4,M(0x14101e),10.6,1.7,-6.3);
  const beams=[];for(let i=0;i<5;i++){const geo=new THREE.CylinderGeometry(.05,1.3,8,14,1,true);geo.translate(0,-4,0);const m=new THREE.Mesh(geo,MA([0xff4aa8,0x4ae0ff,0xffd447,0xff4aa8,0x4ae0ff][i],.07));m.position.set(-8+i*4,6.5,-6);m.userData.ph=i*1.3;scene.add(m);beams.push(m)}
  /* 레일 */
  BX(.3,.12,10,M(0x2a2540),-10.7,.06,0);BX(.3,.12,10,M(0x2a2540),10.7,.06,0);BX(17,.12,.3,M(0x2a2540),0,.06,7.3);
  /* 객석 */
  const aud=(()=>{const n=260,pos=new Float32Array(n*3),col=new Float32Array(n*3),cs=[[1,.3,.7],[.3,.9,1],[1,.85,.3],[.7,.5,1]];for(let i=0;i<n;i++){pos[i*3]=rnd(-13,13);pos[i*3+1]=.35;pos[i*3+2]=rnd(8.6,15);const c=cs[i%4];col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2]}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));const pt=new THREE.Points(geo,new THREE.PointsMaterial({size:.26,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}));scene.add(pt);return pt})();
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.06;scene.add(m);return m};
  const tagTex=(txt,col,bg)=>canvasTex(192,56,(g,w,h)=>{g.fillStyle=bg||'rgba(10,6,24,.88)';g.fillRect(4,6,w-8,h-12);g.strokeStyle=col;g.lineWidth=4;g.strokeRect(4,6,w-8,h-12);g.fillStyle=col;g.font='bold 26px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(txt,w/2,38)});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function dance(p,name,t,b,dt,spin){if(!p||!p.body)return;pose(p,'idle',0);const v=moveTarget(name,t,b);
    if(!p._cur)p._cur=v.slice();const k=Math.min(1,dt*17);for(let i=0;i<v.length;i++)p._cur[i]+=(v[i]-p._cur[i])*k;const c=p._cur;
    p.body.position.set(c[0],c[1],0);p.body.rotation.set(c[2],spin||0,c[3]);p.head.rotation.set(c[4],0,c[5]);
    for(let i=0;i<2;i++){const a=p.arms[i],l=p.legs[i];a.rotation.set(c[6+i*2],0,c[7+i*2]);if(a.userData.elbow)a.userData.elbow.rotation.x=c[10+i];l.rotation.set(c[12+i*2],0,c[13+i*2]);if(l.userData.knee)l.userData.knee.rotation.x=c[16+i]}}
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  const mk=o=>{const p=person(o);if(p){fitPer(p,1.85);return p}return null};
  let meP=person({male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'아이돌',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a3a5a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,1.85);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const meShadow=mkShadow(.6);
  const micM=new THREE.Group();CY(.035,.035,.34,M(0x444450),0,0,0,micM,8);SPH(.095,M(0xc8c8d8),0,.22,0,micM);micM.position.set(.34,1.18,.3);micM.rotation.z=-.3;tG.add(micM);
  const bRing=flat(new THREE.RingGeometry(.9,1,40),MA(0xff4aa8,.0),0,.1,0);
  const dancers=[];for(let i=0;i<5;i++){const p=mk({male:i%2===0,costume:'아이돌',noProp:true,age:22+i,skin:[0xffdcc0,0xf2c9a8,0xe6b48c][i%3],hair:[0x1a1410,0x3a2a1a,0x2a1a30][i%3],outfit:{top:[0xff4aa8,0x4ae0ff,0xffd447,0xa04aff,0x4aff9a][i],jacket:null,bottom:0x22222c,shoe:0xeeeeee}});const g=new THREE.Group();if(p){g.add(p.g)}else{BX(.5,.9,.34,M(0xff4aa8),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g)}g.visible=false;scene.add(g);dancers.push({g,p,sh:mkShadow(.5),on:false,z0:0,ph:0})}
  /* ---- 카메라(방송) ---- */
  const CAMS=[
   {n:1,pos:t=>[7.6*Math.sin(.31*t+1),7.2],tgt:t=>[5.4*Math.sin(.27*t),-1+1.6*Math.sin(.19*t)]},
   {n:2,pos:t=>[-10.7,3.8*Math.sin(.27*t+2)],tgt:t=>[-1+4.6*Math.sin(.23*t+1),3*Math.sin(.31*t)]},
   {n:3,pos:t=>[10.7,3.8*Math.sin(.24*t)],tgt:t=>[1+4.6*Math.sin(.21*t+3),3*Math.cos(.3*t)]}];
  const fanGeo=new THREE.CircleGeometry(FR,24,-FHA,FHA*2);
  CAMS.forEach(c=>{const g=new THREE.Group();scene.add(g);c.g=g;
    const body=new THREE.Group();BX(1.0,.8,1.1,M(0x22222e),0,.9,0,body);const lens=CY(.26,.34,.8,M(0x0a0a10),.8,.9,0,body,12);lens.rotation.z=Math.PI/2;const tl=SPH(.14,MB(0x551010),0,1.45,0,body);c.tl=tl;BX(.4,.9,.4,M(0x333344),-.1,.4,0,body);g.add(body);c.body=body;
    const pv=new THREE.Group();g.add(pv);c.pv=pv;const fan=new THREE.Mesh(fanGeo,MA(0xffffff,.06));fan.rotation.x=-Math.PI/2;fan.position.y=.07;pv.add(fan);c.fan=fan;
    const pts=[new THREE.Vector3(0,.08,0)];for(let i=0;i<=12;i++){const a=-FHA+i*FHA*2/12;pts.push(new THREE.Vector3(Math.cos(a)*FR,.08,Math.sin(a)*FR))}pts.push(new THREE.Vector3(0,.08,0));
    const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.3}));pv.add(ln);c.ln=ln;
    c.tagS=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex('CAM '+c.n,'#9ab0d8'),transparent:true,depthTest:false}));c.tagS.scale.set(2.2,.65,1);c.tagS.position.y=2.4;c.tagS.renderOrder=9;g.add(c.tagS);c.tagOn=tagTex('ON AIR','#ff4a5a','rgba(60,0,10,.92)');c.tagOff=c.tagS.material.map;
    c.x=0;c.z=0;c.tx=0;c.tz=0;c.ang=0;c.vis=true});
  /* ---- 위험물/장비/효과 ---- */
  const jets=[],props=[],fogs=[],pks=[],fl=[],pend=[];
  const fogGeo=new THREE.CircleGeometry(1,24);
  function addFog(){const g=new THREE.Group();for(let i=0;i<6;i++){const d=flat(fogGeo,MA(0xdfe6ff,.08),rnd(-.8,.8),.12+i*.02,rnd(-.8,.8),g);d.scale.setScalar(rnd(1.1,1.6))}scene.add(g);const a=rnd(0,6.283);fogs.push({g,x:rnd(-6,6),z:rnd(-3,3),vx:Math.cos(a)*.7,vz:Math.sin(a)*.7,r:2.3,ph:rnd(0,6)})}
  const EQN={ear:'인이어',mic:'마이크',belt:'벨트'},EQC={ear:0x4aff9a,mic:0xffd447,belt:0x4ae0ff},EQH={ear:'#4aff9a',mic:'#ffd447',belt:'#4ae0ff'};
  function mkPick(type){const g=new THREE.Group(),col=EQC[type];flat(new THREE.RingGeometry(.55,.75,24),MA(col,.7),0,.1,0,g);flat(new THREE.CircleGeometry(.55,24),MA(col,.18),0,.09,0,g);CY(.1,.1,3.2,MA(col,.2),0,1.6,0,g,8);
    const it=new THREE.Group();if(type==='mic'){CY(.07,.07,.5,M(0x555560),0,0,0,it,8);SPH(.17,M(0xe8e8f4),0,.34,0,it)}else if(type==='ear'){SPH(.15,M(0x4aff9a,{emissive:0x108040}),-.14,0,0,it);SPH(.15,M(0x4aff9a,{emissive:0x108040}),.14,0,0,it)}else{const t=new THREE.Mesh(new THREE.TorusGeometry(.26,.07,8,18),M(0x4ae0ff,{emissive:0x104060}));t.rotation.x=Math.PI/2;it.add(t)}it.position.y=.8;g.add(it);
    const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:tagTex(EQN[type],EQH[type]),transparent:true,depthTest:false}));lab.scale.set(2,.58,1);lab.position.y=1.9;lab.renderOrder=9;g.add(lab);scene.add(g);return{g,it}}
  const has={ear:true,mic:true,belt:true};
  function placePick(type,sx,sz){const m=mkPick(type);let x,z,k=0;do{x=rnd(-8.2,8.2);z=rnd(-4.8,4.8);k++}while((hyp(x-P.x,z-P.z)<4.5||hyp(x,z)<LR+1||hyp(x-sx,z-sz)<3)&&k<40);m.g.position.set(x,0,z);const o={type,x,z,sx,sz,fly:.7,t:0,m};pks.push(o);return o}
  function dropItem(kind){const order=kind==='jet'?['ear','mic','belt']:kind==='lift'||kind==='dancer'?['mic','ear','belt']:['mic','belt','ear'];const t=order.find(k=>has[k]);if(!t)return;has[t]=false;lost++;placePick(t,P.x,P.z);sndHit();floatT(EQN[t]+' 분실!','#ff8a8a',P.x,2.4,P.z,2.6);spk(P.x,1.2,P.z,10,[0xff8a8a,0xffffff],3)}
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  function floatT(txt,col,x,y,z,sz){sz=sz||2.4;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(256,64,(g,w,h)=>{g.font='900 40px "Do Hyeon","Noto Sans KR",sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,w/2,46);g.fillStyle=col;g.fillText(txt,w/2,46)}),transparent:true,depthTest:false}));s.scale.set(sz,.25*sz,1);s.position.set(x,y,z);s.renderOrder=11;scene.add(s);fl.push({s,life:1.1})}

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const onv=document.createElement('div');onv.className='onv';wrap.appendChild(onv);const noi=document.createElement('div');noi.className='noi';wrap.appendChild(noi);
  const flashE=document.createElement('div');flashE.className='flashw';flashE.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gl=document.createElement('div');gl.className='gbar l';gl.innerHTML='방송 사고<div><u></u></div>';wrap.appendChild(gl);const glU=gl.querySelector('u');
  const gr=document.createElement('div');gr.className='gbar r';gr.innerHTML='라이브 진행<div><u></u><s style="left:33.3%"></s><s style="left:66.6%"></s></div>';wrap.appendChild(gr);const grU=gr.querySelector('u');
  const eq=document.createElement('div');eq.className='eq';eq.innerHTML='<span>인이어</span><span>마이크</span><span>벨트</span>';wrap.appendChild(eq);const eqS=[...eq.querySelectorAll('span')];
  const comboE=document.createElement('div');comboE.className='combo';wrap.appendChild(comboE);const cdn=document.createElement('div');cdn.className='cdn';wrap.appendChild(cdn);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '||e.code==='KeyK'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?80:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:3,vx:0,vz:0,hd:0,kick:0,stun:0,kx:0,kz:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let gestM='w',winSpin=0,lastDraw=performance.now(),inv=0,state='ready',clock=0,mist=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,sec=0,prog=0,acc=40,combo=0,bestCombo=0,hitstop=0,punch=0,comboPop=0,pcd=0,musT=0,lastBeat=-1,tcam=0,live=0,camT=6,camWarn=false,tj=5,tp=9,td=12,lull=3,incT=2.6,incDone=false,lost=0,recovered=0,perfects=0,goods=0,misses=0,closeOK=0,closeTry=0,hits=0,blackouts=0,finT=0,cu=null,cuT=10,inFanPrev=false,secFlash=0,dFormation=null,finWon=false,winT=0;
  const kd=e=>{const c=e.code;if(state==='dance'){const m={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d',KeyK:'k',Space:'k'}[c];if(m){e.preventDefault();if(!e.repeat)danceKey(m);return}}if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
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
  const bpm=()=>sec===0?118:sec===1?124:132,per=()=>60/bpm();
  const bph=()=>((musT%per())/per());
  const bdist=()=>{const p=bph();return Math.min(p,1-p)*per()};

  /* ---- 카메라 로직 ---- */
  const nCam=()=>sec===0?2:3;
  function camLive(){return CAMS[live]}
  function inFan(c){const dx=P.x-c.x,dz=P.z-c.z,d=hyp(dx,dz);return d<FR-.3&&Math.abs(wrapA(Math.atan2(dz,dx)-c.ang))<FHA+.04}
  const liveFan=()=>(state==='play'||state==='finale')&&inFan(camLive());
  function switchCam(){const opts=[];for(let i=0;i<nCam();i++)if(i!==live)opts.push(i);live=pick(opts);camWarn=false;camT=sec===0?7:sec===1?5.6:4.6;sndCut()}
  function startCloseup(){cu={t:0,dur:3.2,done:false};closeTry++;shout('클로즈업!',1.1);say('카운트다운 끝에 K — 완벽한 미소',2.4)}
  function wrongSong(){}

  /* ---- 위험물 ---- */
  function onLift(){return lift.h>.3&&hyp(P.x,P.z)<LR+TR+.02}
  function spawnJet(){const aim=Math.random()<.45;let x,z,k=0;do{if(aim){x=P.x+rnd(-1.3,1.3);z=P.z+rnd(-1.3,1.3)}else{x=rnd(-8.4,8.4);z=rnd(-5,5)}k++}while((!aim&&hyp(x-P.x,z-P.z)<2.2||(lift.h>.3&&hyp(x,z)<LR+.8))&&k<30);x=clamp(x,-8.6,8.6);z=clamp(z,-5.2,5.2);
    const g=new THREE.Group();const warn=flat(new THREE.RingGeometry(.4,1.0,28),MA(0xff5a4a,.7),0,.1,0,g);const vent=flat(new THREE.CircleGeometry(.5,16),MA(0xffffff,.35),0,.11,0,g);const col=CY(.95,1.05,5.2,MA(0xcfe8ff,.0),0,2.6,0,g,20);g.position.set(x,0,z);scene.add(g);jets.push({x,z,t:0,g,warn,vent,col,hit:false});sndWarn()}
  function spawnProp(){const ax=Math.random()<.5;const type=Math.random()<.5?'mon':'stand';let x,z,vx=0,vz=0;const sp=sec===2?5.2:4.2;
    if(ax){z=clamp(P.z+rnd(-1.6,1.6),-5,5);const l=Math.random()<.5;x=l?-10.2:10.2;vx=(l?1:-1)*sp;vz=0;pend.push({kind:'prop',t:.95,x:0,z,w:20,d:1.6,axis:'x',o:{type,x,z,vx,vz}})}
    else{x=clamp(P.x+rnd(-1.6,1.6),-8.6,8.6);const f=Math.random()<.5;z=f?-6.4:6.4;vz=(f?1:-1)*sp;vx=0;pend.push({kind:'prop',t:.95,x,z:0,w:1.6,d:13,axis:'z',o:{type,x,z,vx,vz}})}
    const p=pend[pend.length-1];p.m=flat(new THREE.PlaneGeometry(p.w,p.d),MA(0xff4a5a,.2),p.x,.12,p.z);sndWarn()}
  function mkPropMesh(type){const g=new THREE.Group();if(type==='mon'){BX(1.3,.7,.9,M(0x1a1a24),0,.45,0,g).rotation.x=-.25;BX(1.1,.5,.06,M(0x44445a),0,.5,.46,g);SPH(.07,MB(0xff4a5a),.5,.2,.5,g)}else{CY(.5,.6,.15,M(0x1a1a24),0,.1,0,g,12);CY(.04,.04,1.8,M(0x888898),0,1,0,g,6);SPH(.14,M(0x2a2a34),0,1.9,0,g)}scene.add(g);return g}
  function spawnDance(){const dir=Math.random()<.5?1:-1,n=sec===2?5:4,gap=n===5?2.5:3.1,z0=rnd(-.8,.8);const zs=[];for(let i=0;i<n;i++)zs.push(z0+(i-(n-1)/2)*gap);
    const m=flat(new THREE.PlaneGeometry(20,(n-1)*gap+2.2),MA(0xff4aa8,.16),0,.12,z0);dFormation={dir,x:-dir*11,t:0,warn:1.4,zs,m,z0,n};sndWarn();say('백댄서 대형! 틈으로 비켜서세요',1.6);
    dancers.forEach((d,i)=>{d.on=i<n;d.g.visible=false;d.z0=zs[i]||0;d.ph=rnd(0,6)})}
  function endDance(){if(!dFormation)return;scene.remove(dFormation.m);dFormation=null;dancers.forEach(d=>{d.on=false;d.g.visible=false;d.sh.visible=false})}
  function clearHaz(){jets.splice(0).forEach(j=>scene.remove(j.g));props.splice(0).forEach(p=>scene.remove(p.g));pend.splice(0).forEach(p=>{if(p.m)scene.remove(p.m)});endDance()}
  function hurt(why,kind){if(inv>0||state!=='play')return;inv=1.3;P.stun=.35;mist++;hits++;combo=0;fadeDmg=.6;shake=.3;sndHit();acc=clamp(acc+6,0,100);say(why+' (실수 +1)',1.8);dropItem(kind)}
  function blackout(){blackouts++;mist++;combo=0;acc=45;fadeDmg=.6;shake=.5;flashA=.5;sndClaim();shout('방송 사고! 잠시 CM 타임…',2);say('양쪽 장비부터 챙기세요 (실수 +1)',2.6);clearHaz();cu=null;lull=3;switchCam()}
  function incident(){incDone=true;shout('무대 장치 오작동!',1.6);sndBlast();flashA=.7;shake=.8;punch=.8;spk(0,.8,0,40,[0xffffff,0xff4aa8,0x4ae0ff],8);['ear','mic'].forEach(t=>{if(has[t]){has[t]=false;lost++;placePick(t,0,0)}});say('인이어와 마이크가 튕겨 나갔어요! 카메라 밖에서 줍기',3.2)}

  /* ---- 단계 ---- */
  function setSec(n){sec=n;secFlash=2;sndSec();shout(n===2?'클라이맥스!':SECN[n]+'!',1.6);acc=Math.min(acc,42);cuT=n===1?7:7;if(n>=1)fogs.length<n+1&&addFog();if(n===2)addFog();if(n>=1){lift.s='down';lift.t=4}camT=Math.min(camT,2);if(n>=1)startBreak(n)}
  function startFinale(){state='finale';clearHaz();lift.s='down';lift.th=0;lift.h=0;cu=null;finT=0;shout('엔딩 요정!',1.6);sndSec();say('센터 마크에 서서 링이 모일 때 K',3.4)}
  function finWin(){if(finWon)return;finWon=true;state='win';winT=0;endDance();const f=mist,dr=danceTot?danceSum/danceTot:0,sc=Math.round(1000+clamp(400-f*50,0,400)+300*dr),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,dance:Math.round(dr*100),perfects,goods,closeOK,bestCombo,recovered,blackouts,hits,time:Math.round(clock)}};flashA=1;shout('레전드 라이브 무대!',3.6);say('백댄서와 함께 엔딩 댄스!',4);sndFin();spk(0,1.5,0,70,[0xff4aa8,0x4ae0ff,0xffd447,0xffffff],9);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<div>레전드 라이브 무대 등극<small>엔딩 요정 피날레 성공</small></div>';wrap.appendChild(sl);
    setTimeout(()=>{sl.remove();overlay(`<h2>레전드 라이브 무대!</h2><p>무대 사고에도 흔들림 없이 끝까지 라이브를 완주했다. 시청자들은 이 무대를 올해의 명장면으로 꼽았다!</p><div class="rep"><b>무대 리포트</b><br>PERFECT 라이브 ${perfects} · 일반 라이브 ${goods} · 클로즈업 성공 ${closeOK}/${closeTry}<br>최고 콤보 ${bestCombo} · 장비 회수 ${recovered}번 · 방송 사고 ${blackouts}번<br>안무 정확도 ${Math.round(dr*100)}% · 위험물에 맞음 ${hits} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},6200)}
  function done(){cleanup();resolve(end)}

  /* ---- 댄스 브레이크: 화살표 안무 ---- */
  const CHART=[['a','d','a','d','w','s','w','k'],['a','a','d','d','w','s','w','s','a','d','w','k'],['w','w','a','d','s','s','a','d','w','s','a','d','a','d','w','k']];
  const BNAME=['오프닝 안무','1절 댄스 브레이크','2절 댄스 브레이크'],ICON={a:'←',w:'↑',s:'↓',d:'→',k:'★'},COLR={a:'#4ae0ff',w:'#ffd447',s:'#7aff9a',d:'#ff6ac0',k:'#ffffff'};
  let db=null,danceSum=0,danceTot=0,dancePf=0;
  const hw=document.createElement('canvas');hw.className='hw';wrap.appendChild(hw);const hg=hw.getContext('2d');
  const tiles=[];for(let i=0;i<9;i++)for(let j=0;j<5;j++){const m=flat(new THREE.PlaneGeometry(1.5,1.5),MA(0xff4aa8,0),(i-4)*1.62,.05,(j-2)*1.62-.2);m.visible=false;tiles.push({m,i,j})}
  const pad=document.createElement('div');pad.className='pad';wrap.appendChild(pad);
  ['a','w','k','s','d'].forEach(k=>{const b=document.createElement('button');b.textContent=ICON[k];b.style.borderColor=COLR[k];b.addEventListener('pointerdown',e=>{e.preventDefault();danceKey(k)});pad.appendChild(b)});
  function stageView(on){wrap.classList.toggle('dancing',on);CAMS.forEach(c=>c.g.visible=on?false:c.vis);fogs.forEach(f=>f.g.visible=!on);pks.forEach(p=>p.m.g.visible=!on);tiles.forEach(x=>x.m.visible=on);
    tG.scale.setScalar(on?1.35:1);dancers.forEach(d=>{d.g.scale.setScalar(on?1.22:1);d.g.visible=false;d.sh.visible=false;d.g.rotation.set(0,0,0);if(d.p)d.p._cur=null});if(meP)meP._cur=null;
    if(on){bRing.material.opacity=0;cdn.classList.remove('on');noi.style.opacity=onv.style.opacity=0;if(draw.cr)draw.cr.visible=false}else{hg.setTransform(1,0,0,1,0,0);hg.clearRect(0,0,hw.width,hw.height)}}
  function startBreak(n){clearHaz();cu=null;lift.s='down';lift.th=0;lift.h=0;P.vx=P.vz=P.kx=P.kz=0;P.stun=0;gestT=0;
    musT=0;lastBeat=-1;const pr=per();db={n,t:-4*pr,pr,notes:CHART[n].map((k,i)=>({k,t:i*pr,r:null})),move:'idle',moveT:0,combo:0,hit:0,spin:0,out:0,judge:null,cnt:5};
    state='dance';stageView(true);shout('💃 '+BNAME[n]+'!',1.5);say('화살표가 동그라미에 닿을 때 W A S D · ★ 은 K',3.2)}
  function danceKey(k){if(state!=='dance'||!db||db.out)return;const q=db.notes.find(o=>!o.r&&Math.abs(o.t-db.t)<.22);
    if(!q){if(db.t>-.3)db.combo=0;return}
    if(q.k!==k){q.r='m';db.combo=0;db.move='miss';db.moveT=.4;db.judge={t:.5,txt:'엇박!',col:'#ff7a7a'};sndWhiff();return}
    const pf=Math.abs(q.t-db.t)<.1;q.r=pf?'p':'g';db.hit++;db.combo++;if(pf){dancePf++;perfects++}else goods++;bestCombo=Math.max(bestCombo,db.combo);
    db.move=k;db.moveT=db.pr*1.1;if(db.combo%6===0&&k!=='k'){db.move='spin';db.spin=db.pr}
    db.judge={t:.5,txt:pf?'PERFECT':'GOOD',col:pf?'#ffd447':'#7ad8ff'};pf?sndPerfect():sndGood();punch=pf?.3:.12;
    spk(rnd(-.6,.6),2.6,1.3,pf?12:5,[COLR[k],0xffffff],3,4);
    if(k==='k'){flashA=.45;punch=1;spk(0,3,0,60,[0xff4aa8,0x4ae0ff,0xffd447,0xffffff],8);noise(1.2,1400,.6,'bandpass',.14,2600)}}
  function stepBreak(dt){db.t+=dt;db.moveT-=dt;if(db.spin>0)db.spin-=dt;if(db.judge){db.judge.t-=dt;if(db.judge.t<=0)db.judge=null}
    const c=Math.ceil(-db.t/db.pr);if(db.t<0&&c<db.cnt&&c>=1&&c<=4){db.cnt=c;cdn.textContent=c;cdn.classList.add('on');cdn.classList.remove('go')}if(db.t>=0&&db.cnt){db.cnt=0;cdn.classList.remove('on')}
    for(const q of db.notes)if(!q.r&&db.t-q.t>.22){q.r='m';db.combo=0;db.move='miss';db.moveT=.35;db.judge={t:.5,txt:'놓침',col:'#ff7a7a'}}
    if(!db.out){if(db.t>db.notes[db.notes.length-1].t+db.pr*1.4){const r=db.hit/db.notes.length;db.out=1.8;danceSum+=db.hit;danceTot+=db.notes.length;
        shout(r>=.9?'칼군무! 객석 폭발!':r>=.6?'좋은 무대!':'안무가 꼬였다…',1.6);if(r>=.6){sndFin();spk(0,2,0,60,[0xff4aa8,0x4ae0ff,0xffd447,0xffffff],8)}
        if(r<.5){mist++;say('안무 실수 (실수 +1)',1.6)}db.move=r>=.6?'k':'miss';db.moveT=9}}
    else{db.out-=dt;if(db.out<=0){const n=db.n;db=null;stageView(false);state='play';lull=n?2.6:0;if(!n)incT=1.4;camT=Math.max(camT,5);camWarn=false;P.x=0;P.z=3;P.hd=0;say(n?'다시 생방송! 카메라를 확인하세요':'생방송 계속!',2)}}}

  /* ---- K ---- */
  function nearPk(){let b=null,bd=1.7;pks.forEach(p=>{if(p.fly>0)return;const d=hyp(p.x-P.x,p.z-P.z);if(d<bd){bd=d;b=p}});return b}
  function kdown(){if(state==='dance'){danceKey('k');return}if(state!=='play'&&state!=='finale')return;gestT=.4;P.kick=.25;if(pcd>0)return;
    if(state==='finale'){const onM=hyp(P.x,P.z)<1.3;if(!onM){say('센터 마크로!',1.2);pcd=.3;return}if(!(has.ear&&has.mic)){say('인이어와 마이크부터 회수하세요',1.6);pcd=.3;return}
      const ph=(finT%2)/2;if(ph>=.74&&ph<=.99){finWin()}else{mist++;combo=0;fadeDmg=.5;shake=.25;sndHit();say('타이밍이 어긋났어요 (실수 +1)',1.6);finT=0;pcd=.5}return}
    const pk=nearPk();if(pk){has[pk.type]=true;recovered++;scene.remove(pk.m.g);pks.splice(pks.indexOf(pk),1);sndPick();pcd=.2;floatT(EQN[pk.type]+' 회수!',EQH[pk.type],pk.x,2.2,pk.z,2.4);spk(pk.x,1,pk.z,12,[EQC[pk.type],0xffffff],3);if(has.ear&&has.mic&&has.belt)say('장비 완비! 카메라 안에서 박자에 맞춰 K',2.2);return}
    if(cu&&!cu.done){const win=cu.t>=cu.dur-1.0;if(!win){say('아직이에요. 숫자가 줄어들 때까지',1.2);pcd=.25;return}
      cu.done=true;closeOK++;const q=(has.mic?1:.5)*(has.ear?1:.8);combo+=2;bestCombo=Math.max(bestCombo,combo);acc=clamp(acc-25,0,100);prog=clamp(prog+5*(1+Math.min(combo,10)*.05)*q,0,100);sndPerfect();flashA=.4;hitstop=.1;punch=.8;shout('완벽한 미소!',1);floatT('클로즈업 성공',EQH.mic,P.x,2.6,P.z,2.8);spk(P.x,1.4,P.z,22,[0xff4aa8,0x4ae0ff,0xffd447,0xffffff],5);pcd=.4;return}
    if(!liveFan()){sndWhiff();pcd=.25;say('카메라 밖이에요. 지금은 장비 회수!',1.2);return}
    pcd=.3;const d=bdist(),pw=has.ear?.13:.07,gw=has.ear?.26:.13,q=has.mic?1:.5;
    gestM=pick(d<=pw?['w','k','a','d']:['a','d','s']);if(d<=pw){perfects++;combo++;bestCombo=Math.max(bestCombo,combo);acc=clamp(acc-10,0,100);const mult=1+Math.min(combo,10)*.05;prog=clamp(prog+.55*mult*q,0,100);sndPerfect();punch=.35;flashA=.18;floatT('PERFECT',EQH.mic,P.x,2.5,P.z,2.4);spk(P.x,1.3,P.z,12,[0xff4aa8,0xffd447,0xffffff],3)}
    else if(d<=gw){goods++;acc=clamp(acc-4,0,100);prog=clamp(prog+.28*q,0,100);sndGood();floatT('GOOD','#4ae0ff',P.x,2.4,P.z,2)}
    else{misses++;combo=0;acc=clamp(acc+3,0,100);sndWhiff();floatT('박자 어긋남','#ff8a8a',P.x,2.4,P.z,2.2)}}
  function kup(){}
  function startGame(){if(db){db=null;stageView(false)}danceSum=0;danceTot=0;dancePf=0;mist=0;clock=0;end=null;sec=0;prog=0;acc=40;combo=0;bestCombo=0;hitstop=0;punch=0;pcd=0;musT=0;lastBeat=-1;tcam=0;live=0;camT=7;camWarn=false;tj=5;tp=9;td=12;lull=3;incT=2.6;incDone=false;lost=0;recovered=0;perfects=0;goods=0;misses=0;closeOK=0;closeTry=0;hits=0;blackouts=0;finT=0;cu=null;cuT=10;inv=0;finWon=false;
    has.ear=has.mic=has.belt=true;pks.splice(0).forEach(p=>scene.remove(p.m.g));clearHaz();fl.splice(0).forEach(f=>scene.remove(f.s));fx.splice(0).forEach(f=>scene.remove(f.m));
    while(fogs.length){scene.remove(fogs.pop().g)}addFog();lift.s='down';lift.t=6;lift.h=0;lift.th=0;
    P.x=0;P.z=3.4;P.vx=P.vz=0;P.kx=P.kz=0;P.stun=0;wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('무대 사고가 터져도 프로답게 — 카메라 밖에서 장비를 챙겨요',3.6)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 음악 ---- */
  function onBeat(n){if(!AC)return;const j=has.ear?0:rnd(0,.12),vol=state==='ready'?0:1;const f=(fn)=>j?setTimeout(fn,j*1000):fn();
    f(()=>{if(n%2===0){tone(130,48,.18,'sine',.2*vol)}else{noise(.1,2200,1,'bandpass',.06*vol)}noise(.04,7000,1,'highpass',.04*vol)});
    const bass=[55,55,65,73,55,55,82,73][n%8]*(sec===2?2:1);tone(bass,bass,.3,'sawtooth',.045*vol);if(sec>=1&&n%2===1){const a=[392,494,587,784][n%4];tone(a,a,.25,'square',.02*vol)}}
  /* ---- 갱신 ---- */
  function step(dt){
    if(hitstop>0){hitstop-=dt;dt*=.15}
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);inv=Math.max(0,inv-dt);pcd=Math.max(0,pcd-dt);punch=Math.max(0,punch-dt*2.2);comboPop=Math.max(0,comboPop-dt*3);secFlash=Math.max(0,secFlash-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.life-=dt;f.s.position.y+=dt*1.5;f.s.material.opacity=Math.min(1,f.life*2);if(f.life<=0){scene.remove(f.s);try{f.s.material.map.dispose()}catch(e){}fl.splice(i,1)}}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);sndTick(0)}if(count<=0){P.cn=0;sndTick(1);startBreak(0)}}
    if(state==='dance')stepBreak(dt);
    if(state==='play'||state==='finale'||state==='win'||state==='ready'||state==='count'||state==='dance'){tcam+=dt;musT+=dt}
    if(state==='play'||state==='finale'||state==='win'||state==='dance'){const b=Math.floor(musT/per());if(b!==lastBeat){lastBeat=b;onBeat(b)}}
    if(state==='play'){clock+=dt;stepPlay(dt)}else if(state==='finale'){clock+=dt;stepFinale(dt)}
    if(state==='win'){winT+=dt;P.x+=(0-P.x)*Math.min(1,dt*2.5);P.z+=(1.0-P.z)*Math.min(1,dt*2.5);P.vx=P.vz=0;if(Math.floor(winT*3)!==Math.floor((winT-dt)*3)&&winT<5.5)spk(rnd(-8,8),3.5,rnd(-3,3),10,[0xff4aa8,0x4ae0ff,0xffd447,0xffffff],3,2)}
    stepMove(dt);stepCams(dt);stepPicks(dt);stepFog(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepPlay(dt){
    if(!incDone){incT-=dt;if(incT<=0)incident()}
    /* 방송 카메라 전환 */
    camT-=dt;if(camT<1&&!camWarn){camWarn=true;sndWarn()}if(camT<=0)switchCam();
    /* 카메라 화각 */
    const inF=liveFan();let rate=0;const miss=(!has.ear?4:0)+(!has.mic?6.5:0)+(!has.belt?2.2:0);
    if(inF){if(!cu){acc+=miss*dt;if(has.ear&&has.mic&&has.belt){acc=Math.max(0,acc-2.5*dt);if(has.mic)prog=clamp(prog+(.28+sec*.04)*dt,0,100)}}
      if(!inFanPrev&&miss>0)say('방송 사고 위험! 카메라 밖으로 빠지세요',1.8)}
    else acc=Math.max(0,acc-1.8*dt);inFanPrev=inF;
    if(cu){cu.t+=dt;const rem=Math.ceil(cu.dur-cu.t);if(cu.t<cu.dur-.02&&cu._n!==rem){cu._n=rem;sndTick(0)}
      if(cu.t>=cu.dur&&!cu.done){cu.done=true;combo=0;acc=clamp(acc+20,0,100);floatT('표정 관리 실패','#ff8a8a',P.x,2.6,P.z,2.6);sndHit();shake=.2;say('클로즈업을 놓쳤어요',1.6)}
      if(cu.t>cu.dur+.5)cu=null}
    else if(sec>=1&&lull<=0&&has.ear&&has.mic){cuT-=dt;if(cuT<=0){cuT=sec===1?16:11;startCloseup()}}
    if(acc>=100)blackout();
    if(state!=='play')return;
    /* 진행 */
    if(sec===0&&prog>=33.3){setSec(1);return}else if(sec===1&&prog>=66.6){setSec(2);return}else if(sec===2&&prog>=100)startFinale();
    /* 위험물 */
    if(lull>0){lull-=dt}else{
      tj-=dt;if(tj<=0){tj=(sec===0?4.8:sec===1?3.6:2.6)*rnd(.85,1.15);if(jets.length<3)spawnJet()}
      tp-=dt;if(tp<=0){tp=(sec===0?9.5:sec===1?7:5.6)*rnd(.85,1.15);spawnProp()}
      if(sec>=1&&!dFormation){td-=dt;if(td<=0){td=(sec===1?12:9)*rnd(.85,1.15);spawnDance()}}}
    stepLift(dt);stepHaz(dt)}
  function stepLift(dt){if(sec<1||state!=='play'){lift.th=0;lift.h+=(lift.th-lift.h)*Math.min(1,dt*4);return}
    lift.t-=dt;
    if(lift.s==='down'&&lift.t<=0){lift.s='warnUp';lift.t=1.5;sndWarn()}
    else if(lift.s==='warnUp'&&lift.t<=0){lift.s='up';lift.t=sec===2?4.5:5;lift.th=.9;if(hyp(P.x,P.z)<LR+TR){hurt('리프트에 걸렸어요','lift');const a=Math.atan2(P.z,P.x);P.x=Math.cos(a)*(LR+.7);P.z=Math.sin(a)*(LR+.7)}}
    else if(lift.s==='up'&&lift.t<=0){lift.s='warnDown';lift.t=1.2;sndWarn()}
    else if(lift.s==='warnDown'&&lift.t<=0){lift.s='down';lift.th=0;lift.t=sec===2?4:6}
    lift.h+=(lift.th-lift.h)*Math.min(1,dt*5)}
  function stepHaz(dt){
    for(let i=jets.length-1;i>=0;i--){const j=jets[i];j.t+=dt;
      if(j.t<1.25){const k=j.t/1.25;j.warn.scale.setScalar(1.1-.5*k+.12*Math.sin(j.t*30));j.warn.material.opacity=.4+.4*Math.abs(Math.sin(j.t*14));j.vent.material.opacity=.3}
      else if(j.t<2.65){if(!j.hit&&j.t-dt<1.25)sndJet();j.col.material.opacity=.32;j.warn.material.opacity=.25;j.col.scale.set(1+.06*Math.sin(j.t*40),1,1+.06*Math.sin(j.t*37));j.col.rotation.y+=dt*8;
        const d=hyp(j.x-P.x,j.z-P.z);if(d<1.1&&!j.hit&&state==='play'&&inv<=0){j.hit=true;hurt('바람 기둥에 휘말렸어요','jet');const a=Math.atan2(P.z-j.z,P.x-j.x);P.kx=Math.cos(a)*9;P.kz=Math.sin(a)*9;spk(j.x,1,j.z,8,[0xcfe8ff,0xffffff],4)}}
      else{scene.remove(j.g);jets.splice(i,1)}}
    for(let i=pend.length-1;i>=0;i--){const p=pend[i];p.t-=dt;if(p.m)p.m.material.opacity=.12+.22*Math.abs(Math.sin(p.t*16));if(p.t<=0){if(p.m)scene.remove(p.m);pend.splice(i,1);if(p.kind==='prop'){const g=mkPropMesh(p.o.type);g.position.set(p.o.x,0,p.o.z);props.push(Object.assign({g,t:0},p.o))}}}
    for(let i=props.length-1;i>=0;i--){const p=props[i];p.t+=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.g.position.set(p.x,0,p.z);p.g.rotation.y+=dt*(p.type==='stand'?3.5:1.2);if(p.type==='stand')p.g.rotation.z=Math.sin(p.t*5)*.2;
      if(hyp(p.x-P.x,p.z-P.z)<.85&&state==='play')hurt('굴러온 소품에 부딪혔어요','prop');
      if(Math.abs(p.x)>11.4||Math.abs(p.z)>7.4){scene.remove(p.g);props.splice(i,1)}}
    if(dFormation){const f=dFormation;f.t+=dt;if(f.t<f.warn){f.m.material.opacity=.1+.2*Math.abs(Math.sin(f.t*12))}else{if(!f.go){f.go=true;dancers.forEach(d=>{if(d.on)d.g.visible=true})}f.x+=f.dir*(sec===2?3.8:3.2)*dt;f.m.visible=false;
        dancers.forEach((d,i)=>{if(!d.on)return;const z=d.z0+.35*Math.sin(f.t*4+d.ph),x=f.x+(i%2)*.5*f.dir*-1;d.g.position.set(x,0,z);d.g.rotation.y=f.dir>0?Math.PI/2:-Math.PI/2;d.sh.position.set(x,.06,z);d.sh.visible=true;if(d.p)pose(d.p,'run',f.t*(i%2?7:6));
          if(hyp(x-P.x,z-P.z)<.8&&state==='play')hurt('백댄서와 부딪혔어요','dancer')});
        if(Math.abs(f.x)>11.6)endDance()}}}
  function stepFinale(dt){const onM=hyp(P.x,P.z)<1.3&&has.ear&&has.mic;if(onM){finT+=dt;const ph=(finT%2)/2;const ci=Math.floor(finT/ .5);if(ci!==stepFinale.ci){stepFinale.ci=ci;if(ph<.74)sndTick(0)}}else finT=0}
  function stepMove(dt){const [ix,iz,L]=(state==='play'||state==='finale')?inDir():[0,0,0];const fog=inFog();const mx=P.stun>0?0:(fog?3.0:5.2);const acx=fog?2.4:10;
    P.vx+=(ix*mx-P.vx)*Math.min(1,dt*acx);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*acx);
    if(L>.15&&mx>0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x+=(P.vx+P.kx)*dt;P.z+=(P.vz+P.kz)*dt;P.kx*=Math.max(0,1-dt*4.5);P.kz*=Math.max(0,1-dt*4.5);
    if(lift.h>.35){const d=hyp(P.x,P.z);if(d<LR+TR){const a=Math.atan2(P.z,P.x);P.x=Math.cos(a)*(LR+TR);P.z=Math.sin(a)*(LR+TR)}}
    P.x=clamp(P.x,-BX0,BX0);P.z=clamp(P.z,-BZ0,BZ0);P.stun=Math.max(0,P.stun-dt)}
  function inFog(){return fogs.some(f=>hyp(f.x-P.x,f.z-P.z)<f.r*.85)}
  function stepFog(dt){fogs.forEach(f=>{if(state==='play'||state==='finale'){f.x+=f.vx*dt;f.z+=f.vz*dt;if(Math.abs(f.x)>7.6)f.vx*=-1;if(Math.abs(f.z)>4.2)f.vz*=-1}f.g.position.set(f.x,0,f.z);f.g.rotation.y+=dt*.25;f.g.scale.setScalar(1+.04*Math.sin(clock*1.5+f.ph))})}
  function stepPicks(dt){pks.forEach(p=>{p.t+=dt;if(p.fly>0){p.fly-=dt;const k=1-Math.max(0,p.fly)/.7;p.m.g.position.set(p.sx+(p.x-p.sx)*k,Math.sin(k*Math.PI)*3,p.sz+(p.z-p.sz)*k);if(p.fly<=0){p.m.g.position.set(p.x,0,p.z);spk(p.x,.5,p.z,8,[EQC[p.type],0xffffff],2.5)}}p.m.it.position.y=.8+.15*Math.sin(p.t*4);p.m.it.rotation.y+=dt*2.5})}
  function stepCams(dt){const n=state==='finale'?3:nCam();CAMS.forEach((c,i)=>{c.g.visible=c.vis=i<n;if(i>=n)return;const [x,z]=c.pos(tcam),[tx,tz]=c.tgt(tcam);c.x=x;c.z=z;let wx=tx,wz=tz,sp=3;
      const isLive=i===live&&state==='play';
      if(state==='finale'){wx=P.x;wz=P.z;sp=5}else if(isLive){if(cu){wx=P.x;wz=P.z;sp=9}else if(sec>=1){const k=sec===1?.28:.42;wx=tx+(P.x-tx)*k;wz=tz+(P.z-tz)*k}}
      c.tx+=(wx-c.tx)*Math.min(1,dt*sp);c.tz+=(wz-c.tz)*Math.min(1,dt*sp);c.ang=Math.atan2(c.tz-c.z,c.tx-c.x)})}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;meShadow.position.set(P.x,.06,P.z);micM.visible=has.mic;
    const now_=performance.now(),fdt=Math.min(.05,(now_-lastDraw)/1000)||.016;lastDraw=now_;const beat_=Math.abs(Math.sin(musT/per()*Math.PI));
    const mv=spd()>.5;
    if(state==='dance'&&db){drawBreak(t,fdt,beat_);return}
    if(state==='win'){const R=['w','a','d','s','a','d','w','k'],i=Math.floor(winT/(per()*2)),m=i%8===7?'k':R[i%8],sp=Math.floor(winT/2.4)%3===1?winT*6:0;tG.rotation.y=Math.sin(winT*1.6)*.25;P.hd=0;P.kick=0;
      dance(meP,m,t,beat_,fdt,sp);dancers.forEach((d,j)=>{if(j>3){d.g.visible=false;d.sh.visible=false;return}const X=[-3.4,-1.8,1.8,3.4][j],Z=[-.6,-1.9,-1.9,-.6][j];d.g.visible=true;d.sh.visible=true;d.g.position.set(X,0,Z);d.sh.position.set(X,.06,Z);d.g.rotation.y=0;dance(d.p,m,t,beat_,fdt,sp)})}
    else if(P.stun>0){pose(meP,'flinch',t*3);meP._cur=null}else if(gestT>0)dance(meP,gestM,t,beat_,fdt);else if(!mv&&state==='play'&&liveFan()&&has.ear)dance(meP,'idle',musT,beat_,fdt);else{pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));meP._cur=null}
    /* 카메라 */
    CAMS.forEach((c,i)=>{if(!c.vis)return;c.g.position.set(c.x,0,c.z);c.body.rotation.y=-c.ang;c.pv.rotation.y=-c.ang;
      const isLive=(i===live&&(state==='play'||state==='count'))||state==='finale',next=state==='play'&&camWarn&&c.n-1!==live&&i===c.nextI;
      const col=isLive?0xff2a3a:0xffffff;c.fan.material.color.setHex(state==='finale'?0xffd447:col);c.fan.material.opacity=isLive?.2+.08*Math.sin(t*5):.05;c.ln.material.color.setHex(state==='finale'?0xffd447:col);c.ln.material.opacity=isLive?.8:.22;
      c.tl.material.color.setHex(isLive?0xff2a3a:0x551010);c.tagS.material.map=isLive?c.tagOn:c.tagOff;c.tagS.material.needsUpdate=true;
      if(state==='play'&&camWarn&&i!==live&&i<nCam()){c.fan.material.opacity=.06+.1*Math.abs(Math.sin(t*14));c.fan.material.color.setHex(0xff9a4a)}});
    /* 리프트 */
    liftM.position.y=lift.h-.47;liftM.scale.set(1,1,1);liftTop.position.y=lift.h+.04;liftTop.material.opacity=.1+.06*Math.sin(t*3);
    const warn=lift.s==='warnUp'||lift.s==='warnDown';liftRing.material.opacity=warn?.4+.5*Math.abs(Math.sin(t*14)):lift.h>.3?.35:.0;liftRing.position.y=lift.h+.06;
    /* 박자 링 */
    const showB=has.ear&&state==='play';bRing.material.opacity=showB?.55*(1-bph()):0;bRing.position.set(P.x,.1,P.z);bRing.scale.setScalar(.7+bph()*1.3);bRing.material.color.setHex(liveFan()?0xffd447:0xff4aa8);
    /* 무대 연출 */
    beams.forEach((b,i)=>{b.rotation.z=Math.sin(t*.7+b.userData.ph)*.5;b.rotation.x=Math.cos(t*.5+b.userData.ph)*.3;b.material.opacity=.05+.04*Math.sin(t*3+i)+.04*(1-bph())});
    const ap=aud.geometry.attributes.position;for(let i=0;i<ap.count;i++){ap.setY(i,.35+.28*Math.abs(Math.sin(t*3+i*.37)));ap.setX(i,ap.getX(i)+Math.sin(t+i)*.002)}ap.needsUpdate=true;
    if((++draw.n%6)===0)ledDraw(t,1-bph(),sec);
    pl1.intensity=.55+.3*(1-bph());pl2.intensity=.55+.3*(1-bph());
    /* 피날레 마크 */
    if(state==='finale'){if(!draw.fm){draw.fm=flat(new THREE.RingGeometry(1.15,1.3,40),MA(0xffd447,.9),0,.13,0);draw.fr=flat(new THREE.RingGeometry(.97,1,48),MA(0xff4aa8,.9),0,.14,0)}draw.fm.visible=draw.fr.visible=true;const onM=hyp(P.x,P.z)<1.3&&has.ear&&has.mic;const ph=(finT%2)/2;const R=onM?3.2-ph*2.0:3.2;draw.fr.scale.setScalar(R);const win=onM&&ph>=.74&&ph<=.99;draw.fr.material.color.setHex(win?0x4aff9a:0xff4aa8);draw.fm.material.opacity=.5+.4*Math.sin(t*6)}else if(draw.fm){draw.fm.visible=draw.fr.visible=false}
    /* 클로즈업 링 */
    if(!draw.cr){draw.cr=flat(new THREE.RingGeometry(.97,1,48),MA(0xff4aa8,.9),0,.15,0)}
    if(cu&&!cu.done&&state==='play'){draw.cr.visible=true;const R=.7+(cu.dur-cu.t)*1.3;draw.cr.position.set(P.x,.15,P.z);draw.cr.scale.setScalar(Math.max(.9,R));const win=cu.t>=cu.dur-1.0;draw.cr.material.color.setHex(win?0x4aff9a:0xff4aa8);
      const sec2=Math.max(0,Math.ceil(cu.dur-cu.t));cdn.textContent=win?'K!':String(sec2>3?3:sec2);cdn.classList.add('on');cdn.classList.toggle('go',win)}else{draw.cr.visible=false;cdn.classList.remove('on')}
    /* HUD */
    const lf=liveFan();hpE.textContent=state==='finale'?'피날레':SECN[sec];rtE.textContent='실수 '+mist;midE.innerHTML=`<span>${state==='finale'?'엔딩 요정':'ON AIR'}</span><small>${state==='finale'?'센터 마크':'CAM '+CAMS[live].n}</small>`;
    glU.style.width=acc+'%';grU.style.width=(state==='win'?100:state==='finale'?100:prog)+'%';gl.classList.toggle('hot',acc>75);
    ['ear','mic','belt'].forEach((k,i)=>{eqS[i].classList.toggle('off',!has[k])});
    const ck=combo>=2?combo:0;if(comboE._k!==ck){comboE._k=ck;comboE.innerHTML=ck?`콤보 ×${ck}<small>라이브 보너스 +${Math.round(Math.min(combo,10)*5)}%</small>`:'';comboE.classList.toggle('on',!!ck);if(ck)comboPop=.5}comboE.style.transform=`translateY(-50%) scale(${1+comboPop*.6})`;
    let pr='';const np=nearPk();
    if(state==='finale'){const onM=hyp(P.x,P.z)<1.3;pr=!(has.ear&&has.mic)?'인이어와 마이크를 회수하세요':!onM?'센터 마크로 이동!':'링이 마크에 모일 때 K!'}
    else if(state==='play'){if(cu&&!cu.done&&cu.t>=cu.dur-1.0)pr='K!! 지금 완벽한 미소';else if(np)pr='K : '+EQN[np.type]+' 회수';else if(lf&&(!has.ear||!has.mic))pr='카메라 안! 장비 없이 위험 — 빠지세요';else if(lf)pr='K : 박자에 맞춰 라이브';else if(!has.ear||!has.mic||!has.belt)pr='카메라 밖 — 장비를 회수하세요'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    noi.style.opacity=(!has.ear&&(state==='play'))?.35+.15*Math.sin(t*9):0;onv.style.opacity=lf&&state==='play'?.55+.2*Math.sin(t*6):0;
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 58%,rgba(10,0,30,.5) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}const bz=punch*1.0+(state==='finale'||state==='win'?1.2:0);
    cam.position.set(sx+P.x*.1,16.2-bz*1.5+sy,13.4-bz*1.0);cam.lookAt(P.x*.08,0,1.9);
    renderer.render(scene,cam)}
  draw.n=0;
  function drawBreak(t,dt,bt){const m=db.moveT>0?db.move:'idle',sp=db.spin>0?(1-db.spin/db.pr)*6.283:0;
    CAMS.forEach(c=>c.g.visible=false);liftRing.material.opacity=0;onv.style.opacity=noi.style.opacity=0;
    tG.position.set(0,0,1.3);tG.rotation.y=Math.sin(t*1.3)*.08;micM.visible=false;meShadow.position.set(0,.06,1.3);dance(meP,m,db.t*1.2,bt,dt,sp);
    const nar=Math.min(1,Math.max(.6,cam.aspect*1.15));let cur='idle';for(const q of db.notes){if(db.t>=q.t-.06&&db.t<q.t+db.pr*1.05)cur=q.k}if(db.out)cur='k';
    dancers.forEach((d,i)=>{if(i>3){d.g.visible=false;d.sh.visible=false;return}const X=[-3.3,-1.8,1.8,3.3][i]*nar,Z=[-.5,-1.7,-1.7,-.5][i];d.g.visible=true;d.sh.visible=true;d.g.position.set(X,0,Z);d.sh.position.set(X,.06,Z);d.g.rotation.y=Math.sin(t*1.3+i)*.06;dance(d.p,cur,db.t*1.2,bt,dt,cur==='spin'?sp:0)});
    const beatN=Math.floor(musT/db.pr);tiles.forEach(x=>{const on=(x.i+x.j+beatN)%3===0;x.m.material.color.setHex([0xff4aa8,0x4ae0ff,0xffd447,0xa04aff][(x.i+beatN)%4]);x.m.material.opacity=(on?.3:.05)*(.5+(1-bt)*.5)});
    beams.forEach((b,i)=>{b.rotation.z=Math.sin(t*2+b.userData.ph)*.6;b.rotation.x=Math.cos(t*1.4+b.userData.ph)*.35;b.material.opacity=.1+.08*(1-bt)});
    const ap=aud.geometry.attributes.position;for(let i=0;i<ap.count;i++)ap.setY(i,.35+.4*Math.abs(Math.sin(musT/db.pr*Math.PI+(i%7)*.2)));ap.needsUpdate=true;
    if((++draw.n%6)===0)ledDraw(t,1-bt,sec);pl1.intensity=.5+.6*(1-bt);pl2.intensity=.5+.6*bt;
    const tan=Math.tan(cam.fov*Math.PI/360),d=Math.max(5.9,(7.6*nar+.6)/(2*tan*cam.aspect)),zoom=1-punch*.09;
    const sx=Math.sin(t*.55)*.7+(shake>0?rnd(-1,1)*shake*.3:0);cam.position.set(sx*zoom,2.7+(d-6)*.12,1.3+d*zoom);cam.lookAt(sx*.15,1.25,0);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    /* 안무 트랙 */
    const W=wrap.clientWidth,H=wrap.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);if(hw.width!==Math.round(W*dpr)||hw.height!==Math.round(H*dpr)){hw.width=Math.round(W*dpr);hw.height=Math.round(H*dpr)}
    hg.setTransform(dpr,0,0,dpr,0,0);hg.clearRect(0,0,W,H);
    const coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches,y=H-(coarse?Math.min(76,W*.17)+62:70),hx=Math.max(62,W*.18),pps=(W-hx)/2.1;
    hg.fillStyle='rgba(12,6,26,.72)';hg.fillRect(0,y-38,W,76);hg.textAlign='center';hg.textBaseline='middle';
    const near=db.notes.some(q=>!q.r&&Math.abs(q.t-db.t)<.1);hg.strokeStyle=near?'#fff':'#ff4aa8';hg.lineWidth=near?7:4;hg.beginPath();hg.arc(hx,y,31,0,7);hg.stroke();
    for(const q of db.notes){const x=hx+(q.t-db.t)*pps;if(x<-30||x>W+30||q.r==='p'||q.r==='g')continue;hg.globalAlpha=q.r?.25:1;hg.fillStyle=COLR[q.k];hg.beginPath();hg.arc(x,y,23,0,7);hg.fill();hg.fillStyle='#1a0a2a';hg.font='900 28px "Noto Sans KR",sans-serif';hg.fillText(ICON[q.k],x,y+1);
      if(!coarse){hg.fillStyle='#fff';hg.font='800 12px "Noto Sans KR",sans-serif';hg.fillText(q.k.toUpperCase(),x,y+31)}hg.globalAlpha=1}
    const big_=(s_,yy,size,col)=>{hg.font=`900 ${size}px "Do Hyeon","Noto Sans KR",sans-serif`;hg.lineWidth=6;hg.strokeStyle='#140a2a';hg.strokeText(s_,W/2,yy);hg.fillStyle=col;hg.fillText(s_,W/2,yy)};
    big_(BNAME[db.n]+'  '+db.hit+'/'+db.notes.length,26,20,'#ffd447');if(db.combo>=3)big_(db.combo+' COMBO',H*.17,30+Math.min(12,db.combo),'#ff9ad0');
    if(db.judge)big_(db.judge.txt,y-60,28,db.judge.col);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[아이돌 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__idDbg={danceKey,startBreak,get db(){return db},P,has,pks,jets,props,dancers,CAMS,keys,joy,step:dt=>step(dt),draw,kdown,kup,startGame,cleanup:()=>cleanup(),FR,FHA,
    get state(){return state},get sec(){return sec},get prog(){return prog},get acc(){return acc},get mist(){return mist},get live(){return live},get cu(){return cu},get combo(){return combo},get finT(){return finT},get lift(){return lift},get stats(){return{perfects,goods,misses,closeOK,closeTry,recovered,lost,blackouts,hits,bestCombo}},
    bdist,liveFan,nearPk,inFog,set prog(v){prog=v},set acc(v){acc=v},set lull(v){lull=v}};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="idg" x1="0" x2="1"><stop offset="0" stop-color="#3a0a6a"/><stop offset=".5" stop-color="#ff3aa8"/><stop offset="1" stop-color="#1a6aff"/></linearGradient></defs><rect width="800" height="600" fill="#0a0618"/><rect x="60" y="40" width="680" height="170" fill="url(#idg)" opacity=".85"/><rect y="330" width="800" height="270" fill="#181234"/><path d="M400 90 L120 560 L520 560 Z" fill="#ff2a3a" opacity=".16"/><path d="M400 90 L120 560 L520 560 Z" fill="none" stroke="#ff5a6a" stroke-width="3" opacity=".8"/><circle cx="400" cy="90" r="14" fill="#ff2a3a"/><text x="420" y="84" font-size="22" fill="#ff7a8a" font-family="sans-serif" font-weight="bold">ON AIR</text><circle cx="330" cy="470" r="38" fill="#f2c9a8"/><rect x="302" y="500" width="56" height="80" rx="16" fill="#ff4aa8"/><rect x="560" y="520" width="14" height="52" rx="6" fill="#d8d8e8" transform="rotate(30 567 546)"/><circle cx="600" cy="500" r="22" fill="#4aff9a" opacity=".85"/><circle cx="640" cy="520" r="22" fill="#ffd447" opacity=".85"/><ellipse cx="620" cy="400" rx="90" ry="26" fill="#ffffff" opacity=".18"/></svg></div><div class="ic" style="--a:#ff4aa8;--b:#4ae0ff"><div class="ihd"><span class="tag">LIVE · 가요대전</span><h2>아이돌 게임</h2></div><p class="lead">무대 사고! <b>카메라 밖</b>에선 장비 회수, <b>카메라 안</b>에선 완벽한 라이브!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 — 바람 기둥·안개·소품·백댄서·리프트 피하기. 장비 옆에서 <b>K</b> = 회수</span></li><li><i>2</i><span>붉은 <b>ON AIR</b> 불빛 안에서 장비가 없으면 <b>방송 사고</b> 게이지가 올라요. 장비를 갖추면 <b>K</b> = 박자에 맞춰 라이브</span></li><li><i>★</i><span><b>댄스 브레이크</b>: 흘러오는 화살표에 맞춰 <b>W A S D</b>(★은 K) → 백댄서와 함께 춤춘다</span></li><li><i>3</i><span><b>클로즈업 카운트다운</b>이 끝날 때 <b>K</b> = 완벽한 미소</span></li><li class="w"><i>!</i><span>1절·2절·클라이맥스 후 <b>엔딩 요정</b> 포즈를 성공하면 클리어</span></li></ul></div>`,'▶ 무대 시작',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_idol={title:'아이돌 게임',run};
})();
