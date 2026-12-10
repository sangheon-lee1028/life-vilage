/* ===== 👑 미스코리아 게임 — 스포트라이트 쟁탈전: 파이널 런웨이 & 포즈 쇼다운 (직업별 미니게임 · 미스코리아 3→4단계) =====
 * 3D 게임(객석 쪽 높은 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 붉은 드레스를 입고 파이널 무대에 오른다. 라이벌 결선 진출자 4명.
 * 천장에서 내려오는 황금 스포트라이트 안에서 시그니처 포즈를 터뜨려 호감도 게이지를 먼저 100%까지 채우면 진(眞) 왕관. 시간 제한은 없다.
 * 조작: W A S D 런웨이 워킹 · K 시그니처 포즈 (점프 키 없음) (폰: 조이스틱 + K 버튼)
 *  - 스포트라이트 원 안에서 K. 테두리 링이 중심에 겹치는 황금빛 순간에 누르면 '퍼펙트 플래시!'(점수 대폭 상승, 라이벌 포즈 캔슬). 원 밖 K는 허공 포즈(쿨타임·실수).
 *  - 라이벌과 부딪히면 어깨 스침으로 밀려난다. 장미·리본 더미를 밟으면 드레스가 걸려 느려진다.
 *  - 소등 함정: 조명이 깜빡이다 꺼지고 다른 자리에서 켜진다. 라이벌 어깨 견제: 붉은 느낌표 뒤 돌진, 맞으면 휘청(포즈 중이면 캔슬).
 *  - 조명 패턴: 보통 → 분할 핀조명(2~3개로 갈라졌다 합쳐짐) → 작고 빠른 단독 황금 조명(점수 2배) → 마지막 왕관 모양 스포트라이트.
 * 점수/등급: 1위 달성 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 실수(허공 포즈·포즈 캔슬당함 + 패배 1번당 2) 0 = S · 1~3 = A · 4~6 = B · 7+ = C */
(function(){
const SX=17,SZ0=-10.5,SZ1=10.5;
const gradeOf=f=>f<=0?'S':f<=3?'A':f<=6?'B':'C';
const CSS=`#mgMk{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgMk canvas.main{display:block;width:100%;height:100%}
#mgMk .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgMk .hud b{font-size:20px;white-space:nowrap}
#mgMk .hud .mid{text-align:center;font-size:17px}
#mgMk .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgMk .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgMk .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgMk .bar.f i{background:#7ed957}


#mgMk .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgMk .msg.on{opacity:1}
#mgMk .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgMk .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgMk .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgMk .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgMk .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgMk .ov b{font-weight:800;color:#fff3b0}
#mgMk .ov .keys{font-size:15px;color:#ffe9a8}
#mgMk .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgMk .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgMk .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgMk .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgMk .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgMk .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgMk .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgMk .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgMk .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgMk .ic ul.rl li.w{border-left-color:#ff5a48}
#mgMk .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgMk .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgMk .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgMk .ov{padding:20px 16px 44px}#mgMk .ic{gap:10px;padding:26px 22px 22px}#mgMk .ic h2{font-size:34px}#mgMk .ic p.lead{font-size:18px;line-height:1.4}#mgMk .ic ul.rl{gap:6px}#mgMk .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgMk .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgMk .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgMk .ic h2{font-size:36px}#mgMk .ic ul.rl li{font-size:16px}}
#mgMk .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgMk .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgMk .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgMk .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgMk .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgMk .bar{height:5px;margin-top:2px}#mgMk .hud b{font-size:16px}}
@media (pointer:coarse){#mgMk .stick{display:block}#mgMk .btn{display:flex}}







#mgMk canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgMk .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgMk .radio.on{opacity:1}
#mgMk .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgMk .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgMk .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgMk .radio{top:36px;font-size:11.5px}#mgMk canvas.map{top:34px;width:90px;height:58px}#mgMk .hud b{font-size:16px}}

#mgMk .ov{background:rgba(6,10,6,.94)}
#mgMk .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgMk .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgMk .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgMk .ic ul.rl li b{color:#ffe27a}
#mgMk .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgMk .ic p.lead{font-size:20px}#mgMk .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgMk .ic ul.rl li{font-size:16px}}
#mgMk canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgMk .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgMk .fade.on{opacity:.85}
#mgMk .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgMk .bigmsg.on{opacity:1;transform:scale(1)}
#mgMk .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgMk .gauge.on{display:block}
#mgMk .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgMk .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgMk .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgMk .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgMk .msg{font-size:28px;color:#fff}
#mgMk .hud b{font-size:22px}
@media (max-width:600px){#mgMk .bigmsg{font-size:44px}}
`;
const CSS2=`#mgMk .rk{position:absolute;right:10px;top:64px;width:132px;pointer-events:none;font-size:13px;text-shadow:0 1px 4px #000}
#mgMk .rk div{display:flex;align-items:center;gap:5px;margin-bottom:4px}#mgMk .rk i{display:block;flex:1;height:8px;border-radius:5px;background:rgba(0,0,0,.5);overflow:hidden}#mgMk .rk i u{display:block;height:100%;width:0;background:var(--c);text-decoration:none}
#mgMk .me{position:absolute;left:12px;right:156px;bottom:max(70px,env(safe-area-inset-bottom));pointer-events:none}
#mgMk .me .gb2{height:16px;border-radius:9px;background:rgba(0,0,0,.55);border:2px solid #ffe27a;overflow:hidden;position:relative}#mgMk .me .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff7ab8,#ffd23f);text-decoration:none;transition:width .25s}
#mgMk .me .gb2 s{position:absolute;top:0;bottom:0;width:2px;background:#fff8;text-decoration:none}
#mgMk .me small{display:block;margin-top:3px;font-size:13px;text-shadow:0 1px 4px #000}
#mgMk .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMkCss')){const s=document.createElement('style');s.id='mgMkCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male===true,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgMk';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0612);scene.fog=new THREE.Fog(0x0a0612,38,90);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xffe8f0,0x2a1a30,.62));
  const key=new THREE.DirectionalLight(0xfff0e0,.5);key.position.set(0,20,12);scene.add(key);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg,open)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14,1,!!open),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const shutter=()=>{noise(.05,5200,2,'highpass',.3);setTimeout(()=>noise(.04,3800,2,'highpass',.22),60)};
  const burstShutter=n=>{for(let i=0;i<n;i++)setTimeout(shutter,i*70+Math.random()*40)};
  const sndPerfect=()=>{tone(1318,1318,.14,'triangle',.22);setTimeout(()=>tone(1760,1760,.3,'triangle',.22),90);burstShutter(8)};
  const sndGood=()=>{tone(880,1100,.18,'triangle',.18);burstShutter(3)};
  const sndMiss=()=>{tone(260,130,.35,'sawtooth',.13)};
  const sndCancel=()=>{tone(700,200,.25,'square',.12);noise(.15,900,1,'bandpass',.25)};
  const sndStep=()=>noise(.06,700,2,'bandpass',.07);
  const sndPhase=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.22,'triangle',.2),i*110))};
  function cheerSnd(big){noise(big?2.6:1.0,700,.4,'bandpass',big?.34:.2,1400)}
  const sndFan=()=>{[392,392,392,523,659,784,1047,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.4,'sawtooth',.14),i*180))};
  const sndLose=()=>tone(300,150,.7,'sawtooth',.14);

  /* ---- 무대 ---- */
  const carpet=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a1224';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle='rgba(255,'+(60+Math.random()*80|0)+',90,'+(.03+Math.random()*.07)+')';g.fillRect(Math.random()*w,Math.random()*h,2,2+Math.random()*20)}g.strokeStyle='rgba(255,210,100,.55)';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);g.lineWidth=2;g.strokeRect(24,24,w-48,h-48);g.fillStyle='rgba(255,210,100,.18)';g.font='bold 56px serif';g.textAlign='center';g.fillText('MISS KOREA',w/2,h/2+20)});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(SX*2,SZ1-SZ0),new THREE.MeshLambertMaterial({map:carpet,color:0xffd8d8}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(SZ0+SZ1)/2);scene.add(floor);
  BX(SX*2+2,.5,1,M(0xd8a820),0,.2,SZ1+.5);BX(SX*2+2,.9,SZ1-SZ0+1,M(0x1a0e22),0,-.55,0);
  /* 후면 LED 스크린 */
  const bk=canvasTex(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#2a0a3a');gr.addColorStop(.5,'#6a1050');gr.addColorStop(1,'#2a0a3a');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<120;i++){g.fillStyle='rgba(255,230,160,'+(Math.random()*.7)+')';g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.fillStyle='#ffd23f';g.font='bold 88px serif';g.textAlign='center';g.fillText('👑 MISS KOREA',w/2,128);g.font='bold 42px sans-serif';g.fillStyle='#fff';g.fillText('GRAND FINAL',w/2,200)});
  const led=new THREE.Mesh(new THREE.PlaneGeometry(30,7.5),new THREE.MeshBasicMaterial({map:bk}));led.position.set(0,7,SZ0-1.6);scene.add(led);BX(31,8.5,.5,M(0x20122c),0,7,SZ0-2);
  for(let i=-4;i<=4;i++)BX(.5,13,.5,M(0xd8a820),i*3.9,6.5,SZ0-1.2);
  BX(SX*2+8,16,1,M(0x0c0612),0,8,SZ0-3);
  /* 객석 사이드 */
  const crowd=[];for(let r=0;r<5;r++)for(let i=0;i<20;i++){crowd.push({x:-SX-4-r*1.5,y:.6+r*.8,z:SZ0+1+i*1.1,ph:rnd(0,6)},{x:SX+4+r*1.5,y:.6+r*.8,z:SZ0+1+i*1.1,ph:rnd(0,6)})}
  for(let r=0;r<5;r++){BX(1.5,.5+r*.8,24,M(0x1c1226),-SX-4-r*1.5,(.5+r*.8)/2,0);BX(1.5,.5+r*.8,24,M(0x1c1226),SX+4+r*1.5,(.5+r*.8)/2,0)}
  const cB=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.6,.4),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length),cH=new THREE.InstancedMesh(new THREE.BoxGeometry(.32,.32,.32),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);cB.frustumCulled=cH.frustumCulled=false;scene.add(cB);scene.add(cH);
  {const c=new THREE.Color();crowd.forEach((p,i)=>{c.setHSL(Math.random(),.5,.42);cB.setColorAt(i,c);c.setHSL(.07,.4,.55+Math.random()*.2);cH.setColorAt(i,c)})}
  const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{const j=cheer>.02?Math.max(0,Math.sin(t*9+p.ph))*.5*cheer:0;dummy.position.set(p.x,p.y+j,p.z);dummy.updateMatrix();cB.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.55+j;dummy.updateMatrix();cH.setMatrixAt(i,dummy.matrix)});cB.instanceMatrix.needsUpdate=true;cH.instanceMatrix.needsUpdate=true}
  /* 사진기자단 + 플래시 */
  const flashes=[];for(let i=0;i<11;i++){const x=-14+i*2.8,g=new THREE.Group();g.position.set(x,0,SZ1+2.6);scene.add(g);BX(.7,1.2,.5,M(0x15151c),0,.9,0,g);SP(.25,M(0xe0b090),0,1.7,0,g);BX(.5,.4,.5,M(0x222),0,1.2,-.4,g);const f=new THREE.Mesh(new THREE.CircleGeometry(.5,10),MB(0xffffff,{transparent:true,opacity:0}));f.position.set(0,1.3,-.7);g.add(f);flashes.push({m:f,t:0})}
  let flashAuto=0;function popFlash(n){for(let i=0;i<n;i++){const f=flashes[Math.floor(Math.random()*flashes.length)];f.t=.12+Math.random()*.06}}
  /* 샹들리에 */
  const lust=[];for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(-14+i*7,15,-2);scene.add(g);CY(.05,.05,5,MB(0xccccdd),0,2.5,0,g,4);for(let k=0;k<12;k++){const a=k/12*Math.PI*2,ball=SP(.18,MB(0xfff0c0),Math.cos(a)*1.3,-.3,Math.sin(a)*1.3,g);}SP(.55,MB(0xffe9a8),0,-.3,0,g);lust.push(g)}

  /* ---- 스포트라이트 ---- */
  const LS=[];
  const ringTex=canvasTex(256,256,(g,w,h)=>{g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.arc(w/2,h/2,w/2-8,0,7);g.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillStyle='#fff';g.beginPath();g.arc(w/2+Math.cos(a)*(w/2-8),h/2+Math.sin(a)*(w/2-8),9,0,7);g.fill()}});
  const crownTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='rgba(255,215,90,.55)';g.beginPath();g.moveTo(40,380);g.lineTo(80,150);g.lineTo(165,260);g.lineTo(256,90);g.lineTo(347,260);g.lineTo(432,150);g.lineTo(472,380);g.closePath();g.fill();g.fillRect(40,380,432,70);g.strokeStyle='#fff6c0';g.lineWidth=10;g.stroke();[[80,150],[256,90],[432,150]].forEach(p=>{g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],16,0,7);g.fill()})});
  function mkLight(kind){const L={kind,x:0,z:0,r:3,mult:1,on:false,fade:0,ph:rnd(0,1),to:0,warn:0,dark:0};
    L.g=new THREE.Group();scene.add(L.g);
    L.cone=CY(1,1,14,MA(0xffe6a0,.1),0,7,0,L.g,24,true);L.cone.material.depthWrite=false;
    L.disc=new THREE.Mesh(new THREE.CircleGeometry(1,40),MA(0xffe9a0,.42));L.disc.rotation.x=-Math.PI/2;L.disc.position.y=.07;L.g.add(L.disc);
    L.edge=new THREE.Mesh(new THREE.RingGeometry(.94,1,48),MA(0xfff3c4,.95));L.edge.rotation.x=-Math.PI/2;L.edge.position.y=.08;L.g.add(L.edge);
    L.ring=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:ringTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffffff}));L.ring.rotation.x=-Math.PI/2;L.ring.position.y=.09;L.g.add(L.ring);
    L.mark=new THREE.Mesh(new THREE.RingGeometry(.12,.2,20),MA(0xffffff,.9));L.mark.rotation.x=-Math.PI/2;L.mark.position.y=.1;L.g.add(L.mark);
    if(kind==='crown'){L.crown=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:crownTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));L.crown.rotation.x=-Math.PI/2;L.crown.position.y=.06;L.g.add(L.crown)}
    L.g.visible=false;LS.push(L);return L}
  const Lmain=mkLight('main'),Lsplit=[mkLight('split'),mkLight('split'),mkLight('split')],Lsolo=mkLight('solo'),Lcrown=mkLight('crown');
  /* 핀조명(카펫 반사) */
  const pins=[];for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.CircleGeometry(2,24),MA(new THREE.Color().setHSL(i/7,.9,.55),.13));c.rotation.x=-Math.PI/2;c.position.y=.05;scene.add(c);pins.push({m:c,ph:rnd(0,6),sp:rnd(.2,.5)})}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(20,Math.min(30,SS.age||24)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xd8282e),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);const meSpin=new THREE.Group();meRoot.add(meSpin);meSpin.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PH;me.g.scale.multiplyScalar(SC);
  const H=PH*SC;
  const skirt=CY(H*.1,H*.34,H*.5,M(0xc8102e),0,H*.34,0,me.g,16);skirt.scale.setScalar(1/SC);skirt.position.y=H*.34/SC;skirt.scale.set(1/SC,1/SC,1/SC);
  {const hem=CY(H*.34,H*.34,.04,M(0xffd23f),0,H*.09/SC,0,me.g,16);hem.scale.setScalar(1/SC);hem.position.y=H*.1/SC;
   const sash=BX(.1,H*.34,.05,M(0xffffff),0,H*.62/SC,H*.11/SC,me.g);sash.rotation.z=.7;sash.scale.setScalar(1/SC)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const meSh=(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m})();
  /* 티아라 */
  const tiara=new THREE.Group();{CY(.34,.34,.08,MB(0xffd23f),0,0,0,tiara,16);for(let i=0;i<7;i++){const a=(i/7-.5)*Math.PI*.9;const sp=CY(0,.07,.3+Math.cos(a)*.12,MB(0xffec8a),Math.sin(a)*.3,.17,Math.cos(a)*.15,tiara,5);SP(.045,MB(0xffffff),Math.sin(a)*.3,.35+Math.cos(a)*.1,Math.cos(a)*.15,tiara)}}tiara.visible=false;scene.add(tiara);
  /* 라이벌 */
  const DRESS=[0x3a7ad8,0x8a3ad8,0x2ab87a,0xe0e0f0],HAIR=[0x2a1810,0x6a3a1a,0x101010,0xc8a050];
  function mkRival(i){const g=new THREE.Group();const dress=DRESS[i];const sk=CY(.2,.78,1.2,M(dress),0,.8,0,g,14);CY(.78,.78,.05,MB(0xffd23f),0,.25,0,g,14);BX(.55,.7,.34,M(dress),0,1.55,0,g);const head=SP(.3,M(0xf2c9a8),0,2.15,0,g);SP(.33,M(HAIR[i]),0,2.2,-.05,g).scale.set(1,.9,1);const a0=new THREE.Group(),a1=new THREE.Group();a0.position.set(-.42,1.8,0);a1.position.set(.42,1.8,0);g.add(a0,a1);BX(.14,.8,.14,M(0xf2c9a8),0,-.4,0,a0);BX(.14,.8,.14,M(0xf2c9a8),0,-.4,0,a1);g.a0=a0;g.a1=a1;
    const sash=BX(.1,.8,.04,MB(0xffffff),0,1.5,.19,g);sash.rotation.z=.7;
    const num=canvasTex(64,64,(c,w,h)=>{c.fillStyle='rgba(20,10,30,.8)';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 44px sans-serif';c.textAlign='center';c.fillText(String(i+2),w/2,48)});const tag=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:num}));tag.position.set(0,2.75,0);g.add(tag);g.tag=tag;
    const wm=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:canvasTex(64,64,(c,w,h)=>{c.fillStyle='#ff2a3a';c.beginPath();c.arc(32,32,30,0,7);c.fill();c.fillStyle='#fff';c.font='bold 46px sans-serif';c.textAlign='center';c.fillText('!',32,48)}),transparent:true}));wm.position.set(0,3.4,0);wm.visible=false;g.add(wm);g.warn=wm;
    scene.add(g);return{g,shT:0,dash:0,shCd:rnd(6,10),hitDone:false,dx:0,dz:0,x:[-9,-3,3,9][i],z:[-4,-6,-5,-7][i],vx:0,vz:0,charm:0,cd:rnd(.5,1.5),act:0,actT:0,pend:null,tgt:null,delay:0,col:DRESS[i],fx:0,fz:1,slow:0,idx:i,shake:0}}
  const RV=[0,1,2,3].map(mkRival);

  /* ---- 파티클 · 바닥 더미 ---- */
  const fx=[],pGeo=new THREE.BoxGeometry(.12,.12,.12),petalGeo=new THREE.PlaneGeometry(.22,.3);
  function sparkle(x,y,z,n,col,sp,petal){for(let i=0;i<n;i++){const isP=petal&&Math.random()<.55;const m=new THREE.Mesh(isP?petalGeo:pGeo,new THREE.MeshBasicMaterial({color:isP?(Math.random()<.5?0xff6a9a:0xff3a6a):(col||0xffe27a),transparent:true,side:THREE.DoubleSide}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(2,6),vz:rnd(-1,1)*(sp||3),life:rnd(.7,1.4),spin:rnd(-6,6),grav:isP?3.5:9})}}
  const piles=[];const pileTex=canvasTex(128,128,(g,w,h)=>{for(let i=0;i<46;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*w*.46;g.fillStyle=['#ff4a7a','#ff7a9a','#ffd23f','#ff2a5a','#ffffff'][i%5];g.save();g.translate(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r);g.rotate(Math.random()*6);g.fillRect(-5,-3,10,6+Math.random()*10);g.restore()}});
  function addPile(){if(piles.length>=6)return;const m=new THREE.Mesh(new THREE.CircleGeometry(1.35,18),new THREE.MeshBasicMaterial({map:pileTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(rnd(-13,13),.1,rnd(-8,8));m.scale.setScalar(.1);scene.add(m);piles.push({m,life:rnd(11,16),x:m.position.x,z:m.position.z,r:1.3});sparkle(m.position.x,1.5,m.position.z,10,0xff6a9a,3,true)}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flash';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const rk=document.createElement('div');rk.className='rk';wrap.appendChild(rk);
  const rkRows=RV.map((r,i)=>{const d=document.createElement('div');d.innerHTML=`<span style="color:#${('000000'+r.col.toString(16)).slice(-6)}">${i+2}번</span><i style="--c:#${('000000'+r.col.toString(16)).slice(-6)}"><u></u></i>`;rk.appendChild(d);return d.querySelector('u')});
  const meBar=document.createElement('div');meBar.className='me';meBar.innerHTML='<div class="gb2"><u></u><s style="left:30%"></s><s style="left:70%"></s></div><small></small>';wrap.appendChild(meBar);
  const meU=meBar.querySelector('u'),meS=meBar.querySelector('small');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?66:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:4,vx:0,vz:0,fx:0,fz:-1,act:0,actT:0,cd:0,slow:0,pend:null,spin:0,ft:0,pi:0};
  let blackT=12,state='ready',clock=0,gt=0,charm=0,phase=1,lastPhase=1,miss=0,cancelled=0,losses=0,shake=0,fadeDmg=0,flashA=0,end=null,pileT=4,soloT=10,soloOn=0,camX=0,winT=0,winPhase=0,finale=false;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const fails=()=>miss+cancelled+losses*2;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='👑<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 조명 패턴 ---- */
  function lightPattern(t){
    const act=[];
    /* 메인 : 리사주 궤적 */
    const m=Lmain;m.kind='main';m.r=phase>=2?2.7:3.1;m.mult=1;m.x=Math.sin((t+m.to)*.33)*11.5;m.z=Math.sin((t+m.to)*.47+1)*6.2+.4;m.on=!finale&&m.dark<=0;if(m.on)act.push(m);
    /* 분할 핀조명 (2단계~) */
    const sp=Lsplit;const cyc=(t%14)/14;let spread=cyc<.22?1-cyc/.22:cyc<.6?(cyc-.22)/.38*0.0+((cyc-.22)/.38):cyc<.8?1-(cyc-.6)/.2:0;spread=clamp(spread,0,1);const sOn=phase>=2&&!finale;
    sp.forEach((L,i)=>{const a=t*.45+i*Math.PI*2/3;L.kind='split';L.r=1.9;L.mult=1.0;L.x=Math.cos(a)*10.5*spread;L.z=Math.sin(a)*5.6*spread-.5;L.on=(sOn&&spread>.08||(sOn&&spread<=.08&&i===0))&&L.dark<=0;if(sOn&&spread<=.08&&i===0){L.r=2.6;L.x=0;L.z=-.5}else if(L.on&&spread<.5){L.r=1.9+(1-spread)*.9}if(L.on)act.push(L)});
    /* 단독 황금 조명 (점수 2배) */
    const s=Lsolo;soloT-=0;s.kind='solo';s.r=1.35;s.mult=2;s.on=soloOn>0&&!finale&&s.dark<=0;if(s.on){const u=(t+s.to)*.9;s.x=Math.sin(u*1.3)*12+Math.sin(u*.4)*3;s.z=Math.cos(u*.9)*6.4;act.push(s)}
    /* 왕관 */
    const c=Lcrown;c.kind='crown';c.r=3.5;c.mult=1.5;c.x=0;c.z=-1;c.on=phase>=3||finale;if(c.on)act.push(c);
    return act}
  let ACT=[];
  function spotAt(x,z,pad){let best=null,bd=1e9;for(const L of ACT){const d=hyp(x-L.x,z-L.z);if(d<=L.r+(pad||0)&&d<bd){bd=d;best=L}}return best}
  const ringPh=L=>((gt*.78+L.ph)%1);
  function judge(L,x,z){/* perfect : 링이 겹치는 순간 + 중심 근처 */const ph=ringPh(L),d=hyp(x-L.x,z-L.z);return {perfect:ph>.84&&d<=L.r*.85,ph,d}}

  /* ---- 흐름 ---- */
  function reset(){P.x=0;P.z=5;P.vx=P.vz=0;P.act=0;P.cd=0;P.pend=null;P.slow=0;charm=0;phase=1;lastPhase=1;gt=0;soloOn=0;soloT=10;pileT=4;finale=false;winT=0;
    RV.forEach((r,i)=>{r.x=[-9,-3,3,9][i];r.z=[-4,-6,-5,-7][i];r.charm=0;r.cd=rnd(.6,1.6);r.act=0;r.pend=null;r.tgt=null;r.vx=r.vz=0;r.slow=0});
    piles.forEach(p=>scene.remove(p.m));piles.length=0;tiara.visible=false;blackT=12;LS.forEach(L=>{L.to=0;L.warn=0;L.dark=0});P.stg=0;RV.forEach(r=>{r.shT=0;r.dash=0;r.shCd=rnd(6,10);r.hitDone=false});
    state='count';winT=3.0;say('👑 파이널 무대 — 조명 안에서 K!',2.2)}
  function startGame(){miss=cancelled=losses=0;clock=0;reset()}
  function gainCharm(who,v,why){if(who===-1){charm=Math.min(100,charm+v)}else{RV[who].charm=Math.min(100,RV[who].charm+v)}}
  function kdown(){
    if(state!=='play')return;if(P.cd>0||P.act>0||P.stg>0)return;
    const L=spotAt(P.x,P.z,0);
    if(!L||L.fade<.4&&false){P.cd=1.2;P.act=.5;P.actT=0;P.pend=null;P.pi=(P.pi+1)%3;miss++;sndMiss();fadeDmg=.3;shout('허공 포즈…',1);say('조명 밖이다! 쿨타임',1.2);sparkle(P.x,2,P.z,4,0xaaaaaa,2);return}
    const j=judge(L,P.x,P.z);
    P.act=.85;P.actT=0;P.cd=.95;P.pi=(P.pi+1)%3;
    P.pend={L,perfect:j.perfect,t:.3};
    if(j.perfect){sndPerfect();flashA=1;popFlash(11);shout('✨ 퍼펙트 플래시!',1.1);sparkle(P.x,1.5,P.z,26,0xfff0a0,5,true);shake=.15;cheer=1;
      /* 라이벌 포즈 캔슬 */
      let c=0;RV.forEach(r=>{if(r.pend&&r.act>0){r.pend=null;r.act=0;r.cd=1.6;c++;r.shake=.5;sparkle(r.x,1.6,r.z,5,0xaaaaff,2)}});if(c){sndCancel();say('📸 플래시가 나에게! 라이벌 포즈 캔슬',1.6);gainCharm(-1,4*c)}}
    else{sndGood();popFlash(4);sparkle(P.x,1.5,P.z,10,0xffe27a,3,true)}
  }
  function applyPose(who,L,perfect){const m=L.mult,v=perfect?(who===-1?9:8):(who===-1?4:3.6);gainCharm(who,v*m)}
  function checkPhase(){const np=charm>=70?3:charm>=30?2:1;if(np>phase){phase=np;sndPhase();shout(np===2?'🌟 분할 핀조명 라운드!':'👑 파이널 — 왕관 조명!',1.6);flashA=.6;sparkle(P.x,2,P.z,20,0xffe27a,5,true);cheer=1;cheerSnd(false);say(np===2?'조명이 갈라진다 — 동선을 예측해라':'왕관 모양 스포트라이트에서 피날레 포즈!',2.2)}}
  function win(){
    if(state==='win'||state==='over')return;state='win';winT=0;tiara.visible=true;sndFan();cheerSnd(true);cheer=1;shout('👑 진(眞) 당선!',4);
    const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,miss,cancelled,losses,fails:f,time:Math.round(clock)}};
    setTimeout(()=>overlay(`<h2>👑 미스코리아 진(眞)!</h2><p>황금 스포트라이트를 차지하고 왕관을 썼다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (허공 포즈 ${miss} · 캔슬당함 ${cancelled}${losses?` · 패배 ${losses}번`:''}) · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),2600)}
  function lose(k){state='over2';losses++;sndLose();shout(`${k+2}번 후보 진(眞)…`,2.4);fadeDmg=.5;
    setTimeout(()=>overlay(`<h2>😢 ${k+2}번 후보가 먼저 100%!</h2><p>호감도를 라이벌이 먼저 채웠다. 퍼펙트 플래시로 라이벌 포즈를 캔슬하며 따라잡아라.</p><p class="keys">패배 ${losses}번 — 다시 무대에</p>`,'▶ 다시 무대로',()=>{reset()}),1300)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function stepPlayer(dt){
    const [ix,iz,L]=inDir();P.cd=Math.max(0,P.cd-dt);P.stg=Math.max(0,(P.stg||0)-dt);
    let sp=6.2;if(P.act>0)sp=2.0;if(P.stg>0)sp*=.15;
    const pl=piles.find(p=>hyp(P.x-p.x,P.z-p.z)<p.r+.2);if(pl){sp*=.45;if(!P.rose){P.rose=1;say('🌹 드레스가 걸렸다! 비켜가자',1.1)}}else P.rose=0;
    const tx=ix*sp,tz=iz*sp,acc=P.act>0?14:28;P.vx+=clamp(tx-P.vx,-acc*dt,acc*dt);P.vz+=clamp(tz-P.vz,-acc*dt,acc*dt);
    P.x=clamp(P.x+P.vx*dt,-SX+1,SX-1);P.z=clamp(P.z+P.vz*dt,SZ0+1,SZ1-1);
    if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)*.7;if(Math.floor(P.ft/2.4)!==P.lastS){P.lastS=Math.floor(P.ft/2.4);sndStep()}}
    if(P.act>0){P.act-=dt;P.actT+=dt;if(P.pend){P.pend.t-=dt;if(P.pend.t<=0){applyPose(-1,P.pend.L,P.pend.perfect);P.pend=null;checkPhase()}}}
    /* 라이벌 몸싸움 */
    RV.forEach(r=>{const dx=P.x-r.x,dz=P.z-r.z,d=hyp(dx,dz);if(d<1.35&&d>.01){const k=(1.35-d)*.5;P.x+=dx/d*k;P.z+=dz/d*k;r.x-=dx/d*k*1.2;r.z-=dz/d*k*1.2;P.vx*=.9;P.vz*=.9;if(!P.bump){P.bump=.5;shake=.08}}});P.bump=Math.max(0,(P.bump||0)-dt)
  }
  function shove(r){const dx=P.x-r.x,dz=P.z-r.z,d=hyp(dx,dz)||1;P.stg=.95;P.vx=dx/d*9;P.vz=dz/d*9;shake=.3;fadeDmg=.35;sndCancel();
    if(P.act>0){P.pend=null;P.act=0;P.cd=1.0;cancelled++;shout('💥 어깨에 밀려 포즈가 흐트러졌다!',1.3)}else{say('💥 어깨에 부딪혀 휘청!',1.1)}}
  function stepRivals(dt){
    const rubber=clamp((charm-Math.max(...RV.map(r=>r.charm)))/120,-.15,.25);
    RV.forEach((r,k)=>{
      r.cd=Math.max(0,r.cd-dt);r.shake=Math.max(0,r.shake-dt);
      if(r.act>0){r.act-=dt;r.actT+=dt;if(r.pend){r.pend.t-=dt;if(r.pend.t<=0){applyPose(k,r.pend.L,r.pend.perfect);if(r.pend.perfect){burstShutter(4);popFlash(5)}r.pend=null;if(r.charm>=100&&state==='play'){lose(k)}}}}
      /* 어깨 견제 : 가까이 붙으면 telegraph 후 돌진 */
      r.shCd=Math.max(0,r.shCd-dt);
      if(r.shT>0){r.shT-=dt;r.vx*=.5;r.vz*=.5;const ddx=P.x-r.x,ddz=P.z-r.z,dd=hyp(ddx,ddz)||1;r.fx=ddx/dd;r.fz=ddz/dd;if(r.shT<=0){r.dash=.24;r.dx=ddx/dd;r.dz=ddz/dd;r.hitDone=false}return}
      if(r.dash>0){r.dash-=dt;r.x=clamp(r.x+r.dx*14*dt,-SX+1,SX-1);r.z=clamp(r.z+r.dz*14*dt,SZ0+1,SZ1-1);r.fx=r.dx;r.fz=r.dz;if(!r.hitDone&&hyp(P.x-r.x,P.z-r.z)<1.55){r.hitDone=true;shove(r)}if(r.dash<=0){r.shCd=rnd(6,10)/(1+(phase-1)*.25)}return}
      if(r.shCd<=0&&gt>8&&r.act<=0&&P.stg<=0&&hyp(P.x-r.x,P.z-r.z)<3.4&&state==='play'){r.shT=.5;say('⚠ '+(k+2)+'번 후보가 어깨로 민다! 피해라',1.2);tone(900,500,.25,'square',.1)}
      /* 목표 조명 : 가장 가까운(점유 적은) 조명 */
      if(!r.tgt||!ACT.includes(r.tgt)||Math.random()<dt*.35){let best=null,bs=1e9;ACT.forEach(L=>{const occ=(hyp(P.x-L.x,P.z-L.z)<L.r?1.2:0)+RV.filter(o=>o!==r&&o.tgt===L).length*1.6;const sc=hyp(r.x-L.x,r.z-L.z)+occ*3+Math.random()*4;if(sc<bs){bs=sc;best=L}});r.tgt=best}
      let sp=(4.3+k*.15)*(1+rubber)*(r.act>0?.4:1);const pl=piles.find(p=>hyp(r.x-p.x,r.z-p.z)<p.r);if(pl)sp*=.5;
      if(r.tgt){const dx=r.tgt.x-r.x,dz=r.tgt.z-r.z,d=hyp(dx,dz);if(d>.5){const ax=dx/d*sp,az=dz/d*sp;r.vx+=clamp(ax-r.vx,-14*dt,14*dt);r.vz+=clamp(az-r.vz,-14*dt,14*dt)}else{r.vx*=.85;r.vz*=.85}}
      r.x=clamp(r.x+r.vx*dt,-SX+1,SX-1);r.z=clamp(r.z+r.vz*dt,SZ0+1,SZ1-1);if(hyp(r.vx,r.vz)>.5){r.fx=r.vx;r.fz=r.vz}
      RV.forEach((o,j)=>{if(j>k){const dx=o.x-r.x,dz=o.z-r.z,d=hyp(dx,dz);if(d<1.3&&d>.01){const q=(1.3-d)*.5;o.x+=dx/d*q;o.z+=dz/d*q;r.x-=dx/d*q;r.z-=dz/d*q}}});
      /* 포즈 시도 */
      const L=spotAt(r.x,r.z,0);
      if(L&&r.cd<=0&&r.act<=0&&L===r.tgt||(L&&r.cd<=0&&r.act<=0&&hyp(r.x-L.x,r.z-L.z)<L.r*.7)){
        r.delay+=dt;if(r.delay>rnd(.25,.9)){r.delay=0;const j=judge(L,r.x,r.z);const pp=(phase>=3?.4:.28)*(j.d<L.r*.6?1:.4);const perfect=j.perfect&&Math.random()<(pp*2.2);r.act=.85;r.actT=0;r.cd=1.7+rnd(0,.6);r.pend={L,perfect,t:.3};r.pi=(r.pi||0)+1;
          /* 내가 먼저 퍼펙트를 터뜨리지 않았다면 라이벌 퍼펙트가 내 포즈 캔슬 */
          if(perfect&&P.pend&&P.act>0&&P.pend.t>0){P.pend=null;P.act=0;P.cd=1.4;cancelled++;sndCancel();fadeDmg=.4;shout('📸 포즈 캔슬당했다!',1.2);say('라이벌에게 플래시가 쏠렸다',1.4)}}
      }else r.delay=0;
    })}
  function step(dt0){
    const dt=dt0;shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.2);cheer=Math.max(0,cheer-dt0*.4);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    gt+=dt0;
    if(state==='count'){winT-=dt0;const n=Math.ceil(winT);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}ACT=lightPattern(gt);if(winT<=0){state='play';P.cn=0;shout('✨ 시작!',1);sndPhase();cheer=.7}}
    if(state==='play'||state==='over2'||state==='win'){if(state==='play')clock+=dt0}
    ACT=lightPattern(gt);
    LS.forEach(L=>{L.fade+=((L.on?1:0)-L.fade)*Math.min(1,dt0*6);L.g.visible=L.fade>.03});
    if(state==='play'){stepPlayer(dt);stepRivals(dt);
      /* 단독 황금 조명 · 장미 더미 이벤트 */
      if(phase>=2||gt>16){soloT-=dt;if(soloOn>0){soloOn-=dt;if(soloOn<=0){soloT=rnd(9,14)}}else if(soloT<=0){soloOn=7;say('✨ 단독 황금 조명! 점수 2배',1.6)}}
      blackT-=dt;if(blackT<=0&&!finale){const cand=ACT.filter(L=>L.kind!=='crown'&&L.warn<=0&&L.dark<=0&&L.fade>.8);if(cand.length){const L=cand[Math.floor(Math.random()*cand.length)];L.warn=.85;say('💡 조명이 깜빡인다 — 곧 꺼진다!',1.2);tone(520,260,.5,'square',.1)}blackT=rnd(8,12)/(1+(phase-1)*.3)}
      LS.forEach(L=>{if(L.warn>0){L.warn-=dt;if(L.warn<=0){L.dark=1.6;tone(200,80,.4,'sawtooth',.12);sparkle(L.x,.5,L.z,6,0x666688,2)}}else if(L.dark>0){L.dark-=dt;if(L.dark<=0){L.dark=0;if(L.kind==='main'||L.kind==='solo')L.to+=rnd(3,8);const A=lightPattern(gt);sparkle(L.x,.5,L.z,12,0xffe27a,3,true);if(L.kind!=='split')say('💡 다른 자리에서 다시 켜졌다!',1.2)}}});
      if(phase>=2){pileT-=dt;if(pileT<=0){pileT=rnd(5,8);addPile()}}
      piles.forEach(p=>{p.life-=dt;p.m.scale.setScalar(Math.min(1,p.m.scale.x+dt*3));if(p.life<1)p.m.material.opacity=Math.max(0,p.life)});for(let i=piles.length-1;i>=0;i--)if(piles[i].life<=0){scene.remove(piles[i].m);piles.splice(i,1)}
      if(charm>=100)win();
    }
    if(state==='win'){winT+=dt0;P.vx=P.vz=0;if(Math.random()<dt0*20)sparkle(rnd(-14,14),rnd(8,14),rnd(-8,6),2,0xffe27a,2,true)}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=f.grav*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.rotation.x+=f.spin*dt0;f.m.rotation.z+=f.spin*dt0*.7;f.m.material.opacity=Math.max(0,f.life*1.4);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    flashes.forEach(f=>{if(f.t>0){f.t-=dt0;f.m.material.opacity=f.t>0?1:0}});
    flashAuto-=dt0;if(flashAuto<=0){popFlash(1+(phase>1?1:0));flashAuto=rnd(.35,.9)/(1+phase*.3)}
  }
  /* ---- 그리기 ---- */
  const v3=new THREE.Vector3();
  function draw(){
    const t=performance.now()/1000;
    lust.forEach((g,i)=>{g.rotation.y=t*.4+i;g.position.y=15+Math.sin(t+i)*.1});
    pins.forEach((p,i)=>{p.m.position.set(Math.sin(t*p.sp+p.ph)*13,.05,Math.cos(t*p.sp*.8+p.ph*2)*6);p.m.scale.setScalar(1+phase*.25+Math.sin(t*2+i)*.1);p.m.material.opacity=.07+phase*.05})
    LS.forEach(L=>{if(!L.g.visible)return;const f=L.fade;L.g.position.set(L.x,0,L.z);const hot=L.kind==='solo';const col=hot?0xffd23f:(L.kind==='crown'?0xfff0a0:0xffeaa8);
      L.cone.position.y=7;L.cone.scale.set(L.r*.55,1,L.r*.55);L.cone.geometry.dispose&&0;
      L.disc.scale.setScalar(L.r);L.disc.material.opacity=.38*f+(hot?.12:0);L.disc.material.color.setHex(col);L.edge.scale.setScalar(L.r);L.edge.material.opacity=.9*f;L.edge.material.color.setHex(col);
      const ph=ringPh(L),rs=L.r*(1+(1-ph)*1.05);L.ring.scale.setScalar(rs);const perf=ph>.84;L.ring.material.opacity=(.35+ph*.6)*f;L.ring.material.color.setHex(perf?0xfff070:0xffffff);L.mark.material.opacity=(perf?1:.35)*f;L.mark.scale.setScalar(perf?1.5+Math.sin(t*30)*.3:1);
      if(L.warn>0){const bl=Math.sin(t*40)>0?1:.15;L.disc.material.opacity*=bl;L.edge.material.opacity*=bl;L.ring.material.opacity*=bl}L.cone.material.opacity=.09*f;if(L.crown){L.crown.scale.setScalar(L.r*1.6);L.crown.material.opacity=.45*f}});
    /* 나 */
    const mv=hyp(P.vx,P.vz)>.6;let yaw=Math.atan2(P.fx,P.fz);if(state==='win')yaw=Math.PI;
    meRoot.position.set(P.x,0,P.z);meRoot.rotation.z=P.stg>0?Math.sin(t*25)*.18:0;meSpin.rotation.y=yaw+(P.act>0&&P.act<.85?Math.min(1,P.actT/.7)*Math.PI*2:0);
    if(P.act>0){const pn=['wave','peace','dance'][P.pi%3];pose(me,pn,P.actT*5)}else if(state==='win')pose(me,'wave',t*4);else if(mv)pose(me,'walk',P.ft*1.4);else pose(me,'idle',t);
    meSh.position.set(P.x,.04,P.z);
    tiara.visible=state==='win';if(state==='win'){const u=clamp(winT/1.8,0,1);tiara.position.set(P.x,H*1.04+(1-u)*7,P.z);tiara.rotation.y=t*2*(1-u)}
    /* 라이벌 */
    RV.forEach((r,i)=>{r.g.position.set(r.x+(r.shake>0?Math.sin(t*50)*.08:0),0,r.z);r.g.rotation.y=Math.atan2(r.fx,r.fz);const mv2=hyp(r.vx,r.vz)>.5;const sw=mv2?Math.sin(t*8+i)*.5:0;const pos=r.act>0;
      r.g.a0.rotation.x=pos?-2.6:sw;r.g.a1.rotation.x=pos?-2.2+Math.sin(t*10)*.3:-sw;r.g.a0.rotation.z=pos?-.5:0;r.g.a1.rotation.z=pos?.5:0;r.g.position.y=pos?Math.abs(Math.sin(r.actT*6))*.15:0;if(pos)r.g.rotation.y+=Math.min(1,r.actT/.7)*Math.PI*2;r.g.warn.visible=r.shT>0&&Math.sin(t*30)>-.3;r.g.warn.lookAt(cam.position);r.g.tag.quaternion.copy(cam.quaternion);r.g.tag.rotation.y=0;r.g.tag.lookAt(cam.position)});
    /* HUD */
    hpE.textContent='👑 나 '+Math.floor(charm)+'%';
    const L0=spotAt(P.x,P.z,0);
    rtE.textContent=['','① 워밍업','② 분할 핀조명','③ 파이널'][phase];
    midE.innerHTML=`<span>스포트라이트 쟁탈전</span><small>${L0?(L0.kind==='solo'?'단독 황금 조명 ×2':L0.kind==='crown'?'왕관 조명 ×1.5':'조명 안'):'조명 밖'} · 실수 ${fails()}</small>`;
    meU.style.width=charm+'%';meS.textContent=`호감도 ${Math.floor(charm)}% · 구간 30% → 70% → 100%`;
    rkRows.forEach((u,i)=>u.style.width=RV[i].charm+'%');
    let pr='';if(state==='play'){if(P.cd>0&&P.act<=0)pr='';else if(L0){const j=judge(L0,P.x,P.z);pr=j.perfect?'✨ 지금 K = 퍼펙트 플래시!':'링이 중심에 겹치는 순간 K!'}else pr='스포트라이트 안으로 이동해라'}if(RV.some(r=>r.shT>0&&hyp(P.x-r.x,P.z-r.z)<4))pr='⚠ 어깨 견제! 옆으로 피해라';
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✨'||pr[0]==='⚠');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.75,flashA*.75):0;
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    /* 카메라 */
    {camX+=(P.x*.25-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.35}
      cam.position.set(camX+sx,21+sy,25);cam.lookAt(camX*.6,0,1.2)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[미스코리아 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__mkDbg={P,RV,keys,LS,piles,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),setCharm:v=>{charm=v;checkPhase()},get ACT(){return ACT},get charm(){return charm},get state(){return state},get phase(){return phase},get fails(){return fails()},get miss(){return miss},get cancelled(){return cancelled},get gt(){return gt},judge,spotAt};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0a2a"/><stop offset="1" stop-color="#4a1030"/></linearGradient><radialGradient id="mgs" cx="50%" cy="70%" r="45%"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><radialGradient id="mgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#mg1)"/><polygon points="340,0 460,0 640,560 160,560" fill="url(#mgs)" opacity=".35"/><polygon points="120,600 680,600 560,330 240,330" fill="#8a1224"/><ellipse cx="400" cy="470" rx="190" ry="48" fill="url(#mgs)"/>
<g fill="#ffd23f"><circle cx="150" cy="80" r="8"/><circle cx="650" cy="110" r="6"/><circle cx="400" cy="50" r="10"/><circle cx="260" cy="150" r="5"/><circle cx="560" cy="170" r="7"/></g>
<g><polygon points="400,330 330,500 470,500" fill="#c8102e"/><rect x="380" y="270" width="40" height="64" rx="10" fill="#c8102e"/><circle cx="400" cy="250" r="18" fill="#f2c9a8"/><path d="M382 236 L388 214 L400 232 L412 214 L418 236 Z" fill="#ffd23f"/><rect x="396" y="280" width="6" height="50" fill="#fff" transform="rotate(30 400 300)"/></g>
<g fill="#fff" opacity=".85"><circle cx="90" cy="540" r="7"/><circle cx="700" cy="520" r="9"/><circle cx="740" cy="560" r="5"/></g><rect width="800" height="600" fill="url(#mgv)"/></svg></div><div class="ic" style="--a:#ff5a9a;--b:#ffe27a"><div class="ihd"><span class="tag">GRAND FINAL · 포즈 쇼다운</span><h2>👑 미스코리아 게임</h2></div><p class="lead">파이널 무대의 <b>황금 스포트라이트</b>를 차지하고 포즈를 터뜨려 <b>호감도 100%</b>를 먼저 채워라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> — 런웨이를 걷는다. 움직이는 <b>조명 원 안</b>으로 들어가 중심을 선점. 라이벌과 부딪히면 어깨 스침으로 밀려나고, <b>장미 더미</b>를 밟으면 드레스가 걸려 느려진다</span></li><li><i>2</i><span><b>K</b> — 조명 안에서 시그니처 포즈. 테두리 <b>링이 중심에 겹치는 황금빛 순간</b>에 누르면 <b>퍼펙트 플래시!</b> 점수 폭발 + 라이벌 포즈 캔슬. <b>조명 밖 K</b>는 허공 포즈(쿨타임)</span></li><li><i>3</i><span>조명이 <b>분할 핀조명</b>으로 갈라졌다 합쳐지고, 작고 빠른 <b>단독 황금 조명은 점수 2배</b>. 70%부터는 <b>왕관 모양 조명</b>에서 피날레!</span></li><li><i>4</i><span><b>조명 소등 함정</b> — 조명이 깜빡이다 꺼지고 <b>다른 자리</b>에서 다시 켜진다. 꺼진 자리에서 K는 허공 포즈! 또 라이벌이 <b>붉은 느낌표</b>를 띄우면 <b>어깨로 돌진</b> — 피하지 않으면 휘청이고, 포즈 중이면 캔슬당한다</span></li><li class="w"><i>!</i><span>허공 포즈·포즈 캔슬당함은 실수. 라이벌이 먼저 100%면 패배(다시 도전)</span></li></ul></div>`,'▶ 무대 위로',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_missk={title:'미스코리아 게임',run};
})();
