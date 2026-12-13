/* ===== 🏀 농구선수 게임 — 1:1 공수 전환 드리블·슛 & 블록 쟁탈전 (직업별 미니게임 · 농구선수 3→4단계) =====
 * 3D 게임(코트 뒤쪽 높은 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 붉은 유니폼을 입고 뛴다. 상대는 에이스 한 명.
 * 한쪽만 계속하는 게임이 아니다. 공을 쥐면 공격(드리블·슛), 뺏기거나 실점하면 곧장 수비(길목 차단·블록)로 바뀐다. 먼저 7점을 내면 승리. 시간 제한은 없다.
 * 조작: W A S D 이동 · K 상황별 액션 (점프 키 없음) (폰: 조이스틱 + K 버튼)
 *  [공격] 수비수 주변 바닥의 붉은 수비 존을 피해 돌파. 방향을 급하게 꺾으면 크로스오버(잔상)로 수비수를 따돌린다.
 *         K 길게 누르다 떼기 = 점프슛 — 머리 위 게이지의 초록 황금 구간에서 떼면 림에 꽂힌다. 3점선 밖 2점 · 안쪽 1점.
 *         골밑 원 안에서 K = 덩크/레이업.
 *  [수비] WASD로 길목을 막아 슛 각도를 좁힌다. 상대가 드리블 방향을 꺾는 순간(공이 노랗게 빛남) 가까이서 K = 스틸.
 *         상대가 슛하려고 뛰어오르는 찰나(공이 붉게 빛남)에 K = 블록슛. 공이 림에 튕기면 바닥에 낙구 원이 뜬다 → 먼저 달려가 K로 리바운드.
 * 득점 뒤에는 공수가 바뀌어 하프라인 체크볼로 이어진다. 블록슛 성공 시 공은 코트 밖으로 튕겨 나가고 블록한 쪽이 공격권을 쥔다.
 * 점수/등급: 이기면 1000 + 상대에게 내준 점수가 적을수록 최대 +400. 등급은 실점 횟수 기준 — 내준 점수(+ 패배 1번당 2) 0 = S · 1~2 = A · 3~5 = B · 6+ = C */
(function(){
const TARGET=7,R3=6.75,HX=0,HZ=-12.6,HY=3.05,XW=7.3,ZB=-13.6,ZF=7.4,DUNK_R=2.3;
const gradeOf=f=>f<=0?'S':f<=2?'A':f<=5?'B':'C';
const CSS=`#mgBb{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgBb canvas.main{display:block;width:100%;height:100%}
#mgBb .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgBb .hud b{font-size:20px;white-space:nowrap}
#mgBb .hud .mid{text-align:center;font-size:17px}
#mgBb .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgBb .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgBb .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgBb .bar.f i{background:#7ed957}


#mgBb .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgBb .msg.on{opacity:1}
#mgBb .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgBb .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgBb .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgBb .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgBb .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgBb .ov b{font-weight:800;color:#fff3b0}
#mgBb .ov .keys{font-size:15px;color:#ffe9a8}
#mgBb .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgBb .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgBb .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgBb .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgBb .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgBb .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgBb .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgBb .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgBb .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgBb .ic ul.rl li.w{border-left-color:#ff5a48}
#mgBb .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgBb .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgBb .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgBb .ov{padding:20px 16px 44px}#mgBb .ic{gap:10px;padding:26px 22px 22px}#mgBb .ic h2{font-size:34px}#mgBb .ic p.lead{font-size:18px;line-height:1.4}#mgBb .ic ul.rl{gap:6px}#mgBb .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgBb .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgBb .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgBb .ic h2{font-size:36px}#mgBb .ic ul.rl li{font-size:16px}}
#mgBb .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgBb .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgBb .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgBb .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgBb .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgBb .bar{height:5px;margin-top:2px}#mgBb .hud b{font-size:16px}}
@media (pointer:coarse){#mgBb .stick{display:block}#mgBb .btn{display:flex}}







#mgBb canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgBb .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBb .radio.on{opacity:1}
#mgBb .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgBb .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgBb .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgBb .radio{top:36px;font-size:11.5px}#mgBb canvas.map{top:34px;width:90px;height:58px}#mgBb .hud b{font-size:16px}}

#mgBb .ov{background:rgba(6,10,6,.94)}
#mgBb .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgBb .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgBb .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgBb .ic ul.rl li b{color:#ffe27a}
#mgBb .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgBb .ic p.lead{font-size:20px}#mgBb .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgBb .ic ul.rl li{font-size:16px}}
#mgBb canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgBb .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgBb .fade.on{opacity:.85}
#mgBb .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgBb .bigmsg.on{opacity:1;transform:scale(1)}
#mgBb .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgBb .gauge.on{display:block}
#mgBb .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgBb .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgBb .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgBb .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgBb .msg{font-size:28px;color:#fff}
#mgBb .hud b{font-size:22px}
@media (max-width:600px){#mgBb .bigmsg{font-size:44px}}
`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);return t}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgBbCss')){const s=document.createElement('style');s.id='mgBbCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgBb';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0d1c);scene.fog=new THREE.Fog(0x0a0d1c,46,120);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xdde6ff,0x4a3a2a,1.0));
  const sun=new THREE.DirectionalLight(0xfff0d8,.85);sun.position.set(6,26,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sgn=v=>v<0?-1:1,hyp=Math.hypot;

  /* ---- 소리 (WebAudio 합성) ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndDribble=()=>tone(150,70,.09,'sine',.32);
  const sndSqueak=()=>{noise(.16,2400,8,'bandpass',.16,3600);tone(1500,2100,.1,'square',.05)};
  const sndSwish=()=>{noise(.45,5200,1.2,'highpass',.3,2600);tone(900,500,.25,'sine',.05)};
  const sndRim=()=>{tone(520,380,.5,'triangle',.3);noise(.12,900,3,'bandpass',.25)};
  const sndBoard=()=>{tone(210,150,.18,'square',.12);noise(.1,600,2,'bandpass',.2)};
  const sndSlam=()=>{tone(120,40,.4,'sine',.5);noise(.22,500,1,'bandpass',.4);tone(500,330,.6,'triangle',.22)};
  const sndBlock=()=>{noise(.18,1200,2,'bandpass',.55);tone(260,90,.25,'sine',.45)};
  const sndSteal=()=>{noise(.12,1800,3,'bandpass',.35);tone(700,1100,.12,'square',.12)};
  const sndWhistle=()=>{tone(2300,2300,.18,'sine',.2);setTimeout(()=>tone(2300,2300,.3,'sine',.2),230)};
  function cheerSnd(big){const a=ac();if(!a)return;noise(big?2.6:1.0,700,.4,'bandpass',big?.35:.22,1400)}
  function groanSnd(){tone(300,150,.7,'sawtooth',.14)}
  const sndWin=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.28,'triangle',.22),i*120))};

  /* ---- 경기장 ---- */
  const courtTex=canvasTex(600,880,(g,w,h)=>{
    const X=x=>(x+7.5)*40,Z=z=>(z+14)*40;
    for(let i=0;i<15;i++){g.fillStyle=i%2?'#c9954f':'#bf8a45';g.fillRect(i*40,0,40,h)}
    g.globalAlpha=.07;g.fillStyle='#000';for(let i=0;i<500;i++)g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,1);g.globalAlpha=1;
    g.fillStyle='rgba(36,70,150,.82)';g.fillRect(X(-2.45),Z(-14),4.9*40,Z(-6.8)-Z(-14));
    g.strokeStyle='#fff';g.lineWidth=4;g.lineCap='round';
    g.strokeRect(X(-7.5)+2,Z(-14)+2,15*40-4,h-Z(-14)-2);
    g.strokeRect(X(-2.45),Z(-14),4.9*40,Z(-6.8)-Z(-14));
    g.beginPath();g.arc(X(0),Z(-6.8),1.8*40,0,Math.PI);g.stroke();g.setLineDash([10,10]);g.beginPath();g.arc(X(0),Z(-6.8),1.8*40,Math.PI,Math.PI*2);g.stroke();g.setLineDash([]);
    const cz=Math.sqrt(R3*R3-6.6*6.6);g.beginPath();g.moveTo(X(-6.6),Z(-14));g.lineTo(X(-6.6),Z(HZ+cz));g.arc(X(0),Z(HZ),R3*40,Math.atan2(cz,-6.6),Math.atan2(cz,6.6),true);g.lineTo(X(6.6),Z(-14));g.stroke();
    g.beginPath();g.arc(X(0),Z(HZ),1.25*40,0,Math.PI);g.stroke();
    g.strokeStyle='rgba(255,226,120,.75)';g.lineWidth=3;g.setLineDash([6,8]);g.beginPath();g.arc(X(0),Z(HZ),DUNK_R*40,0,Math.PI);g.stroke();g.setLineDash([]);
    g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(0,Z(7.4));g.lineTo(w,Z(7.4));g.stroke();
    g.font='bold 54px sans-serif';g.textAlign='center';g.fillStyle='rgba(255,255,255,.55)';g.fillText('1 ON 1',X(0),Z(-2.2));
    g.font='bold 26px sans-serif';g.fillStyle='rgba(255,226,120,.8)';g.fillText('3점선 밖 2점 · 안쪽 1점',X(0),Z(-0.6))});
  courtTex.anisotropy=4;
  const court=new THREE.Mesh(new THREE.PlaneGeometry(15,22),new THREE.MeshLambertMaterial({map:courtTex}));court.rotation.x=-Math.PI/2;court.position.set(0,0,-2.6);scene.add(court);
  const apron=new THREE.Mesh(new THREE.PlaneGeometry(80,80),M(0x1a1d30));apron.rotation.x=-Math.PI/2;apron.position.set(0,-.02,-6);scene.add(apron);
  /* 골대 */
  const BBZ=-13.3;
  CY(.14,.14,6,M(0x3a3c48),0,3,-15.2,null,8);BX(.2,.2,2,M(0x3a3c48),0,5.4,-14.3);
  const board=BX(2.4,1.5,.08,new THREE.MeshLambertMaterial({color:0xcfe4ff,transparent:true,opacity:.55}),0,3.7,BBZ);BX(2.4,.05,.1,MB(0xffffff),0,4.45,BBZ+.01);BX(2.4,.05,.1,MB(0xffffff),0,2.95,BBZ+.01);BX(.05,1.5,.1,MB(0xffffff),-1.2,3.7,BBZ+.01);BX(.05,1.5,.1,MB(0xffffff),1.2,3.7,BBZ+.01);BX(.9,.05,.1,MB(0xff6a2a),0,3.35,BBZ+.04);
  const rimG=new THREE.Group();rimG.position.set(HX,HY,HZ);scene.add(rimG);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.25,.025,6,20),MB(0xff6a2a));rim.rotation.x=Math.PI/2;rimG.add(rim);BX(.1,.06,.5,MB(0xff6a2a),0,0,-.45,rimG);
  const netG=new THREE.Group();rimG.add(netG);const net=new THREE.Mesh(new THREE.CylinderGeometry(.25,.14,.5,12,3,true),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.8}));net.position.y=-.27;netG.add(net);
  /* 전광판 + 관중석 */
  const sbCv=document.createElement('canvas');sbCv.width=512;sbCv.height=160;const sbX=sbCv.getContext('2d'),sbTex=new THREE.CanvasTexture(sbCv);
  const sb=new THREE.Mesh(new THREE.PlaneGeometry(9,2.8),new THREE.MeshBasicMaterial({map:sbTex}));sb.position.set(0,9.2,-18.4);scene.add(sb);BX(9.4,3.2,.3,M(0x10121e),0,9.2,-18.6);
  function drawSB(){sbX.fillStyle='#05070f';sbX.fillRect(0,0,512,160);sbX.fillStyle='#8ab0ff';sbX.font='bold 28px sans-serif';sbX.textAlign='center';sbX.fillText('나',110,36);sbX.fillStyle='#ff9a8a';sbX.fillText('에이스',402,36);sbX.fillStyle='#ffd23f';sbX.font='bold 84px monospace';sbX.fillText(String(myPts),110,128);sbX.fillText(String(opPts),402,128);sbX.fillStyle='#fff';sbX.font='bold 22px sans-serif';sbX.fillText('먼저 '+TARGET+'점',256,60);sbX.font='bold 56px monospace';sbX.fillText(':',256,120);sbTex.needsUpdate=true}
  const crowd=[],tiers=[[-10.4,0],[10.4,0],[0,-20]];
  for(let r=0;r<4;r++){BX(1.6,.5+r*.9,34,M(0x232842),-10.2-r*1.5,(.5+r*.9)/2,-4);BX(1.6,.5+r*.9,34,M(0x232842),10.2+r*1.5,(.5+r*.9)/2,-4);BX(30,.5+r*.9,1.6,M(0x232842),0,(.5+r*.9)/2,-19.4-r*1.5)}
  for(let r=0;r<4;r++)for(let i=0;i<22;i++){crowd.push({x:-10.2-r*1.5,y:.5+r*.9+.35,z:-17+i*1.55,ph:rnd(0,6)},{x:10.2+r*1.5,y:.5+r*.9+.35,z:-17+i*1.55,ph:rnd(0,6)});if(i<18)crowd.push({x:-13.5+i*1.55,y:.5+r*.9+.35,z:-19.4-r*1.5,ph:rnd(0,6)})}
  const cBody=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.6,.4),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length),cHead=new THREE.InstancedMesh(new THREE.BoxGeometry(.32,.32,.32),new THREE.MeshLambertMaterial({color:0xffffff}),crowd.length);cBody.frustumCulled=cHead.frustumCulled=false;scene.add(cBody);scene.add(cHead);
  {const c=new THREE.Color();crowd.forEach((p,i)=>{c.setHSL(Math.random(),.5,.5);cBody.setColorAt(i,c);c.setHSL(.07,.4,.6+Math.random()*.2);cHead.setColorAt(i,c)})}
  const dummy=new THREE.Object3D();let cheer=0;
  function crowdUpdate(t){crowd.forEach((p,i)=>{const j=cheer>.02?Math.max(0,Math.sin(t*9+p.ph))*.5*cheer:0;dummy.position.set(p.x,p.y+j,p.z);dummy.updateMatrix();cBody.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.55+j;dummy.updateMatrix();cHead.setMatrixAt(i,dummy.matrix)});cBody.instanceMatrix.needsUpdate=true;cHead.instanceMatrix.needsUpdate=true}
  for(let i=0;i<8;i++){const x=-12+i*3.4,m=BX(1.4,.3,.7,MB(0xfff4d8),x,17,-8);}for(const [x,z] of[[-9,-12],[9,-12],[-9,4],[9,4]]){const l=BX(1.2,.3,1.2,MB(0xfff4d8),x,15,z)}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(34,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'농구선수',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xd8282e),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=PH/1.8;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  {BX(PH*.36,PH*.31,PH*.22,M(0xd8282e),0,PH*.58,0,me.g);BX(PH*.37,PH*.16,PH*.23,M(0xffffff),0,PH*.36,0,me.g);BX(PH*.16,PH*.12,.03,MB(0xffffff),0,PH*.62,-PH*.115,me.g);BX(PH*.37,.05,PH*.23,MB(0xffffff),0,PH*.735,0,me.g);BX(PH*.38,.06,PH*.24,MB(0xffd23f),0,PH*.5,0,me.g)}
  const shadow=(r)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.38,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.04;scene.add(m);return m};
  const meSh=shadow(.7);
  /* 🧥 다른 선수들도 같은 직업 옷 (색만 팀 색). 3D 캐릭터를 못 만들면 아래 네모 인형을 쓴다. */
  function kitC(job,opt,skin,hair,sc){if(!W3.person)return null;let p=null;try{p=W3.person(Object.assign({male,age:26,skin,hair,costume:job,noProp:true},opt))}catch(e){p=null}if(!p||!p.costume)return null;
    const hb=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(2.1/Math.max(1.2,hb.max.y-hb.min.y));const g=new THREE.Group();g.add(p.g);g.scale.setScalar((sc||1)*SC);return{g,legs:p.legs,arms:p.arms,body:p.body}}
  function kitMan(shirt,shorts,skin,hair,sc){const c=kitC('농구선수',{swap:{[0x5a22b8]:shirt}},skin,hair,sc);if(c)return c;const g=new THREE.Group(),legs=[],arms=[];
    for(const x of[-.15,.15]){const l=new THREE.Group();l.position.set(x,.92,0);g.add(l);BX(.19,.5,.22,M(skin),0,-.66,0,l);BX(.22,.44,.25,M(shorts),0,-.2,0,l);BX(.22,.16,.3,M(0xf4f4f4),0,-.9,.03,l);legs.push(l)}
    const body=new THREE.Group();g.add(body);BX(.58,.64,.34,M(shirt),0,1.28,0,body);BX(.6,.06,.36,M(0xffd23f),0,1.0,0,body);BX(.2,.2,.02,MB(0xffd23f),0,1.3,-.18,body);
    for(const x of[-.37,.37]){const a=new THREE.Group();a.position.set(x,1.52,0);g.add(a);BX(.15,.34,.17,M(skin),0,-.14,0,a);BX(.13,.3,.15,M(skin),0,-.46,0,a);arms.push(a)}
    BX(.32,.34,.32,M(skin),0,1.78,0,g);BX(.34,.12,.34,M(hair),0,1.97,-.01,g);BX(.36,.07,.36,MB(0xffd23f),0,1.9,0,g);
    g.scale.setScalar((sc||1)*SC);return{g,legs,arms,body}}
  const oppM=kitMan(0x15161e,0x15161e,0x8a5a3a,0x0a0a0a,1.1);scene.add(oppM.g);const oppSh=shadow(.75);
  const aceTag=(()=>{const c=document.createElement('canvas');c.width=128;c.height=40;const x=c.getContext('2d');x.fillStyle='rgba(20,20,30,.85)';x.fillRect(0,0,128,40);x.fillStyle='#ffd23f';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('ACE',64,29);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.34),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));scene.add(m);return m})();

  /* ---- 공 ---- */
  const ballTex=canvasTex(128,64,(g,w,h)=>{g.fillStyle='#e8762a';g.fillRect(0,0,w,h);g.strokeStyle='#2a1204';g.lineWidth=3;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(w/4,0);g.bezierCurveTo(w/4+14,h/3,w/4+14,h*2/3,w/4,h);g.moveTo(w*3/4,0);g.bezierCurveTo(w*3/4-14,h/3,w*3/4-14,h*2/3,w*3/4,h);g.stroke()});
  const ballMat=new THREE.MeshLambertMaterial({map:ballTex,emissive:0x000000});
  const ballMesh=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),ballMat);scene.add(ballMesh);const ballSh=shadow(.25);
  /* 바닥 표시 : 수비 존 · 낙구 원 · 내 반경 · 잔상 */
  const zoneM=new THREE.Mesh(new THREE.CircleGeometry(2.2,32),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.26,depthWrite:false}));zoneM.rotation.x=-Math.PI/2;zoneM.position.y=.06;scene.add(zoneM);
  const zoneR=new THREE.Mesh(new THREE.RingGeometry(2.12,2.22,40),new THREE.MeshBasicMaterial({color:0xff6a5a,transparent:true,opacity:.8,depthWrite:false}));zoneR.rotation.x=-Math.PI/2;zoneR.position.y=.07;scene.add(zoneR);
  const landM=new THREE.Mesh(new THREE.RingGeometry(.9,1.1,32),new THREE.MeshBasicMaterial({color:0x7dff9a,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));landM.rotation.x=-Math.PI/2;landM.position.y=.07;landM.visible=false;scene.add(landM);
  const landF=new THREE.Mesh(new THREE.CircleGeometry(.9,24),new THREE.MeshBasicMaterial({color:0x7dff9a,transparent:true,opacity:.22,depthWrite:false}));landF.rotation.x=-Math.PI/2;landF.position.y=.065;landF.visible=false;scene.add(landF);
  const reachM=new THREE.Mesh(new THREE.RingGeometry(2.95,3.05,40),new THREE.MeshBasicMaterial({color:0x6ad8ff,transparent:true,opacity:.4,depthWrite:false}));reachM.rotation.x=-Math.PI/2;reachM.position.y=.07;reachM.visible=false;scene.add(reachM);
  const ghosts=[];for(let i=0;i<6;i++){const g=new THREE.Group();BX(.55,1.7,.3,new THREE.MeshBasicMaterial({color:0x7ad8ff,transparent:true,opacity:0,depthWrite:false}),0,.9,0,g);scene.add(g);g.visible=false;ghosts.push({g,life:0})}
  const fxGeo=new THREE.BoxGeometry(.1,.1,.1);const fx=[];
  function burst(x,y,z,col,n,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(1,5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1)})}}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const gauge=document.createElement('div');gauge.className='gauge';gauge.innerHTML='<div class="gb"><i class="sw"></i><i class="fl"></i></div>';wrap.appendChild(gauge);
  const glFl=gauge.querySelector('.fl'),glSw=gauge.querySelector('.sw');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.6};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?66:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:-3.2,vx:0,vz:0,fx:0,fz:-1,px:0,pz:-1,cross:0,crossCD:0,mom:0,stun:0,act:null,charge:false,ct:0,ft:0,jy:0,grabW:0};
  const O={x:0,z:-5.2,vx:0,vz:0,fx:0,fz:1,st:'guard',t:0,stun:0,dwell:0,act:null,glow:0,feintCD:1.2,side:1,spot:null,ft:0,jy:0,wait:0,lungeT:0};
  const B={x:0,y:.3,z:-3.8,vx:0,vy:0,vz:0,holder:'me',mode:'held',spin:0,ph:0,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,apex:2,make:false,pts:1,by:'me',stage:0,lx:0,lz:0,age:0,netT:0};
  let state='ready',mode='check',poss='me',chkT=1.1,deadT=0,deadNext='opp',myPts=0,opPts=0,losses=0,clock=0,slow=0,shake=0,fadeDmg=0,Kd=false,camX=0,camZ=5,camFx=0,camFz=-8,netBulge=0,rimShake=0;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const hoop=(x,z)=>hyp(x-HX,z-HZ);

  /* ---- 입력 ---- */
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK'){e.preventDefault();kup()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🏀<br>K';
  wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',()=>kup());kb.addEventListener('pointercancel',()=>kup());
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 흐름 ---- */
  function face(o,dx,dz){const L=hyp(dx,dz);if(L>.01){o.fx=dx/L;o.fz=dz/L}}
  function setCheck(who){
    mode='check';poss=who;chkT=1.1;B.mode='held';B.holder=who;B.age=0;P.act=null;O.act=null;P.charge=false;P.stun=0;O.stun=0;O.st='guard';O.dwell=0;O.glow=0;O.feintCD=rnd(.9,1.6);O.spot=null;O.wait=0;P.vx=P.vz=O.vx=O.vz=0;P.cross=0;
    const A=who==='me'?P:O,D=who==='me'?O:P;A.x=0;A.z=-3.2;D.x=0;D.z=-5.3;face(A,0,-1);face(D,0,1);P.px=P.fx;P.pz=P.fz;
    landM.visible=landF.visible=false;
    say(who==='me'?'🏀 체크볼 — 내 공격! 에이스를 뚫어라':'🛡️ 체크볼 — 에이스의 공격! 길목을 막아라',2.2);sndWhistle()}
  function startGame(){state='play';myPts=0;opPts=0;drawSB();setCheck('me');cheer=.4}
  function gain(who,why){poss=who;B.mode='held';B.holder=who;B.age=0;mode='live';landM.visible=landF.visible=false;if(who==='me'){O.st='guard';O.dwell=0;O.glow=0;O.stun=Math.max(O.stun,.6)}else{P.stun=Math.max(P.stun,.15);O.spot=null;O.wait=.35;O.stun=0}}
  function addPts(who,n,kind){
    if(who==='me')myPts+=n;else opPts+=n;drawSB();netBulge=1;rimShake=.5;cheer=who==='me'?1:.45;cheerSnd(false);
    if(who==='me'){shout(kind==='dunk'?'🔥 덩크!!':n>=2?'🏀 2점 슛!':'🏀 1점!',1.8);sndSwish()}else{shout(kind==='dunk'?'에이스 덩크…':'에이스 득점',1.6);groanSnd()}
    mode='dead';deadT=1.9;deadNext=who==='me'?'opp':'me';B.mode='net';B.netT=0;B.holder=null;B.stage=2;
    if(myPts>=TARGET||opPts>=TARGET)deadT=2.4}
  function afterDead(){if(myPts>=TARGET)return win();if(opPts>=TARGET)return lose();setCheck(deadNext)}
  function smack(by){B.mode='out';B.holder=null;B.t=0;B.vx=(P.x>=0?1:-1)*rnd(6,9);B.vy=rnd(3,6);B.vz=rnd(2,6);B.age=0;B.by=by;mode='dead';deadT=1.5;deadNext=by;slow=.55;shake=.4;sndBlock();burst(B.x,B.y,B.z,0xffe27a,16,6);shout(by==='me'?'🖐️ 블록!!':'블록 당했다!',1.5);if(by==='me'){cheer=1;cheerSnd(false)}else groanSnd()}

  /* ---- 슈팅 ---- */
  const gaugeVal=t=>{const s=((t-.22)/.7)%2;const v=s<=0?0:(s<=1?s:2-s);return clamp(v,0,1)};
  const contested=()=>{if(O.st==='stun'||O.stun>0)return 99;return hyp(O.x-P.x,O.z-P.z)};
  function kdown(){
    if(state!=='play')return;Kd=true;
    if(mode==='check'||mode==='dead')return;
    if(B.mode==='held'&&B.holder==='me'){
      if(P.act||P.stun>0)return;
      if(hoop(P.x,P.z)<=DUNK_R){startDunk('me');return}
      P.charge=true;P.ct=0;return}
    if(B.mode==='reb'||B.mode==='loose'){P.grabW=.4;tryGrab();return}
    if(poss==='opp'&&B.holder==='opp'){
      if(P.act&&P.act.k!=='swipe'||P.stun>0||P.kcd>0)return;
      const d=hyp(O.x-P.x,O.z-P.z);
      if(O.act&&(O.act.k==='shoot'||O.act.k==='dunk')&&!O.act.done){
        P.act={k:'block',t:0,dur:.55};sndSqueak();
        if(d<=3.2){O.act.blocked=true;/* 실제 블록은 step 에서 처리 */}else{P.kcd=.35;say('멀다! 헛점프',1.2)}
        return}
      if(O.glow>0&&d<=2.3){sndSteal();gain('me','steal');O.stun=.8;O.st='stun';O.act=null;shake=.15;shout('✋ 스틸!',1.2);burst(B.x,1,B.z,0xffe27a,10,4);cheer=.8;return}
      P.kcd=.35;P.act={k:'swipe',t:0,dur:.3};say(d<=2.3?'공을 노려라 — 방향 꺾는 순간(노란 빛)!':'너무 멀다',1.2)}
  }
  function kup(){Kd=false;if(P.charge){P.charge=false;releaseShot()}}
  function releaseShot(){
    if(B.mode!=='held'||B.holder!=='me'||mode!=='live')return;
    const g=gaugeVal(P.ct),d=contested();
    const shrink=d<1.7?.55:d<2.6?.8:1;
    const mid=.775,half=.155*shrink;const inW=Math.abs(g-mid)<=half,near=!inW&&Math.abs(g-mid)<=half+.1;
    P.act={k:'shot',t:0,dur:.52,rel:.34,g,inW,near,d,done:false,pts:hoop(P.x,P.z)>R3?2:1,blk:d<1.9&&Math.random()<.5};
    sndSqueak()}
  function launchShot(a){
    /* 공 출발 : 손에서 림까지 */
    B.mode='flight';B.holder=null;B.t=0;B.stage=0;B.by='me';B.pts=a.pts;B.x0=P.x;B.y0=2.5;B.z0=P.z;B.x1=HX;B.y1=HY;B.z1=HZ;const dist=hoop(P.x,P.z);B.dur=.55+dist*.04;B.apex=1.6+dist*.11;
    B.make=a.inW||(a.near&&Math.random()<.4);B.vx=0;mode='shot';
    if(!B.make){B.x1=HX+rnd(-.1,.1);B.z1=HZ+(a.g<.5?.4:-.35)}
    say(a.inW?'':a.near?'아깝다…':(a.g<.5?'너무 일렀다':'너무 늦었다'),.9)}
  function rimBounce(){
    /* 림을 맞고 튕겨 나옴 → 낙구 지점 */
    B.mode='reb';B.t=0;B.dur=.95;B.stage=1;B.x0=B.x;B.y0=B.y;B.z0=B.z;
    const th=rnd(-1.15,1.15),dist=rnd(2.4,5.6);B.lx=clamp(HX+Math.sin(th)*dist,-XW+.6,XW-.6);B.lz=clamp(HZ+Math.cos(th)*dist+.4,ZB+1,ZF-.5);
    B.apex=rnd(2.6,3.6);sndRim();rimShake=.7;if(Math.random()<.5)sndBoard();
    landM.visible=landF.visible=true;landM.position.set(B.lx,.07,B.lz);landF.position.set(B.lx,.065,B.lz);mode='reb';B.age=0;poss=null;O.st='rebound';O.wait=rnd(.22,.4);shout('리바운드!',.9)}
  function tryGrab(){
    if(!(B.mode==='reb'||B.mode==='loose'))return;
    if(B.y<2.0&&hyp(B.x-P.x,B.z-P.z)<=1.5){gain('me','reb');shout('리바운드 확보!',1.1);sndSteal();cheer=.6;P.grabW=0}}
  function startDunk(who){
    const A=who==='me'?P:O;A.act={k:'dunk',t:0,dur:.8,sx:A.x,sz:A.z,done:false,blocked:false};sndSqueak();if(who==='opp'){B.glowC=0xff2a2a}}
  function win(){
    if(state==='over')return;state='over';
    const fails=opPts+losses*2,sc=Math.round(1000+clamp(400-fails*60,0,400)),g=gradeOf(fails);
    end={score:sc,grade:g,stats:{escaped:true,myPts,oppPts:opPts,losses,fails,time:Math.round(clock)}};
    sndWin();cheer=1;cheerSnd(true);shout('🏆 에이스를 꺾었다!',4);
    setTimeout(()=>overlay(`<h2>🏀 ${myPts} : ${opPts} 승리!</h2><p>공수 전환 1:1에서 에이스를 꺾었다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>내준 점수 ${opPts}점${losses?` · 패배 ${losses}번`:''} · 걸린 시간 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),1600)}
  function lose(){
    state='over2';losses++;groanSnd();shout('😵 패배…',2.6);fadeDmg=.5;
    setTimeout(()=>overlay(`<h2>😵 ${myPts} : ${opPts} 패배</h2><p>에이스가 먼저 ${TARGET}점을 냈다. 공격에선 수비 존을 피하고, 수비에선 스틸·블록 타이밍을 노려라.</p><p class="keys">패배 ${losses}번 — 다시 붙으면 점수는 0:0</p>`,'▶ 다시 붙기',()=>{startGame()}),1300)}
  let end=null;
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function movePlayer(dt){
    const [ix,iz,L]=inDir();let sp=5.8;if(P.charge)sp=2.2;if(P.stun>0)sp=0;if(P.act&&(P.act.k==='shot'||P.act.k==='block'||P.act.k==='dunk'))sp=P.act.k==='dunk'?0:3.4;if(B.mode==='held'&&B.holder==='me'&&P.cross<=0)sp*=.96;
    let tx=ix*sp,tz=iz*sp;
    if(P.cross>0){tx=P.px*8.2;tz=P.pz*8.2}
    const acc=P.cross>0?60:(L>.05?26:20);P.vx+=clamp(tx-P.vx,-acc*dt,acc*dt);P.vz+=clamp(tz-P.vz,-acc*dt,acc*dt);
    /* 크로스오버 : 달리다 방향을 급하게 꺾으면 */
    const spd=hyp(P.vx,P.vz);P.mom=spd>3?Math.min(.6,P.mom+dt):Math.max(0,P.mom-dt*2);P.crossCD=Math.max(0,P.crossCD-dt);P.cross=Math.max(0,P.cross-dt);
    if(L>.4&&spd>2.6&&P.crossCD<=0&&P.cross<=0&&P.mom>.2&&B.mode==='held'&&B.holder==='me'&&!P.charge){
      const d=(ix*P.vx+iz*P.vz)/(L*spd);if(d<-.15){P.cross=.34;P.crossCD=.9;P.px=ix/L;P.pz=iz/L;P.vx=ix/L*7.5;P.vz=iz/L*7.5;sndSqueak();for(let i=0;i<4;i++){const g=ghosts[(ghosts.findIndex(q=>q.life<=0)+6)%6];g.life=.5+i*.04;g.g.position.set(P.x-P.vx*.05*i,0,P.z-P.vz*.05*i);g.g.rotation.y=Math.atan2(P.vx,P.vz)}
        if(hyp(O.x-P.x,O.z-P.z)<2.7&&O.st!=='stun'){O.st='stun';O.stun=.7;O.dwell=0;say('크로스오버! 수비수가 휘청',1.1);burst(O.x,.2,O.z,0xffffff,8,3)}}}
    if(L>.15){P.px=ix/Math.max(.001,L);P.pz=iz/Math.max(.001,L)}
    P.x=clamp(P.x+P.vx*dt,-XW,XW);P.z=clamp(P.z+P.vz*dt,ZB,ZF);
    if(hyp(P.vx,P.vz)>.5){face(P,P.vx,P.vz)}else if(poss==='opp'){face(P,O.x-P.x,O.z-P.z)}else face(P,HX-P.x,HZ-P.z);
    if(B.mode==='held'&&B.holder==='me'&&hyp(P.vx,P.vz)<.6)face(P,HX-P.x,HZ-P.z);
    P.ft+=dt*hyp(P.vx,P.vz)*.5;
    /* 충돌(몸싸움 밀어냄) */
    const dx=P.x-O.x,dz=P.z-O.z,dd=hyp(dx,dz);if(dd<.9&&dd>.001){const k=(.9-dd)/2;P.x+=dx/dd*k;P.z+=dz/dd*k;O.x-=dx/dd*k;O.z-=dz/dd*k}
    /* 공격 : 수비 존에 오래 머물면 */
  }
  function updActs(dt){
    /* 내 액션 */
    if(P.act){const a=P.act;a.t+=dt;P.jy=0;
      if(a.k==='shot'){P.jy=Math.sin(clamp(a.t/a.dur,0,1)*Math.PI)*.85;
        if(!a.done&&a.t>=a.rel){a.done=true;
          if(O.act&&O.act.k==='block'){}
          if(a.blk){smack('opp');B.x=P.x;B.y=2.6;B.z=P.z;B.vx=(Math.random()<.5?-1:1)*rnd(6,9);O.st='guard'}else launchShot(a)}}
      else if(a.k==='block'){P.jy=Math.sin(clamp(a.t/a.dur,0,1)*Math.PI)*1.0}
      else if(a.k==='swipe'){}
      else if(a.k==='dunk'){const u=clamp(a.t/a.dur,0,1),tx=HX,tz=HZ+.2;P.x=a.sx+(tx-a.sx)*Math.min(1,u*1.6);P.z=a.sz+(tz-a.sz)*Math.min(1,u*1.6);P.jy=Math.sin(u*Math.PI)*1.5+(u<.6?u*.9:.5);face(P,HX-P.x,HZ-P.z);
        if(!a.done&&a.t>=a.dur*.62){a.done=true;slow=.45;shake=.5;sndSlam();burst(HX,HY,HZ,0xffe27a,18,5);addPts('me',1,'dunk')}}
      if(a.t>=a.dur){P.act=null;P.jy=0}}
    else P.jy=0;
    /* 상대 액션 */
    if(O.act){const a=O.act;a.t+=dt;
      if(a.k==='shoot'){O.jy=Math.sin(clamp(a.t/a.dur,0,1)*Math.PI)*.85;
        if(!a.done&&a.t>=a.rel){
          if(P.act&&P.act.k==='block'&&hyp(O.x-P.x,O.z-P.z)<=3.2&&P.act.t<.5||a.blocked){a.done=true;B.x=O.x;B.y=2.6;B.z=O.z;smack('me');O.st='guard'}
          else{a.done=true;const dist=hoop(O.x,O.z),pts=dist>R3?2:1,dm=hyp(O.x-P.x,O.z-P.z);let pm=pts===2?.46:.62;if(dm<2.0)pm*=.5;else if(dm<3.2)pm*=.8;
            B.mode='flight';B.holder=null;B.t=0;B.stage=0;B.by='opp';B.pts=pts;B.x0=O.x;B.y0=2.5;B.z0=O.z;B.x1=HX;B.y1=HY;B.z1=HZ;B.dur=.55+dist*.04;B.apex=1.6+dist*.11;B.make=Math.random()<pm;if(!B.make){B.x1=HX+rnd(-.12,.12);B.z1=HZ+rnd(-.4,.4)}mode='shot';poss=null;B.glowC=0}}}
      else if(a.k==='dunk'){const u=clamp(a.t/a.dur,0,1),tx=HX,tz=HZ+.2;O.x=a.sx+(tx-a.sx)*Math.min(1,u*1.6);O.z=a.sz+(tz-a.sz)*Math.min(1,u*1.6);O.jy=Math.sin(u*Math.PI)*1.5+(u<.6?u*.9:.5);face(O,HX-O.x,HZ-O.z);
        if(!a.done&&a.t>=a.dur*.55){
          if(a.blocked||(P.act&&P.act.k==='block'&&hyp(O.x-P.x,O.z-P.z)<=3.2&&P.act.t<.5)){a.done=true;B.x=O.x;B.y=2.8;B.z=O.z;smack('me');O.st='guard';O.jy=0;O.act=null;return}
          a.done=true;slow=.4;shake=.45;sndSlam();burst(HX,HY,HZ,0xff7a4a,16,5);addPts('opp',1,'dunk')}}
      if(O.act&&a.t>=a.dur){O.act=null;O.jy=0;if(O.st==='shoot'||O.st==='dunk')O.st='guard'}}
    else O.jy=0;
  }
  function updOpp(dt){
    O.stun=Math.max(0,O.stun-dt);O.glow=Math.max(0,O.glow-dt);O.wait=Math.max(0,O.wait-dt);O.feintCD-=dt;
    if(O.act)return;
    if(O.stun>0){O.vx*=.8;O.vz*=.8;O.x+=O.vx*dt;O.z+=O.vz*dt;if(O.st==='stun'&&O.stun<=0)O.st=poss==='opp'?'drive':'guard';return}
    const spdBase=4.9+Math.min(.5,myPts*.07);
    if(mode==='reb'&&B.mode==='reb'||B.mode==='loose'){/* 리바운드 경쟁 */
      if(O.wait<=0){const tx=B.lx,tz=B.lz,dx=tx-O.x,dz=tz-O.z,L=hyp(dx,dz);const sp=Math.min(spdBase+.3,L/dt);if(L>.25){O.vx=dx/L*sp;O.vz=dz/L*sp;face(O,dx,dz)}else{O.vx=O.vz=0}
        O.x+=O.vx*dt;O.z+=O.vz*dt;
        if(B.y<1.9&&hyp(B.x-O.x,B.z-O.z)<1.2&&!(B.holder)){gain('opp','reb');shout('에이스 리바운드',1.1);O.spot=null;O.wait=.35}}
      return}
    if(mode!=='live')return;
    if(poss==='opp'&&B.holder==='opp'){
      if(O.wait>0)return;
      /* 공격 AI */
      if(!O.spot){O.spot=Math.random()<.5?{x:rnd(-1.6,1.6),z:HZ+1.9,rim:true}:{x:(Math.random()<.5?-1:1)*rnd(1,4.5),z:-5.4-rnd(0,.6),rim:false};O.lungeT=rnd(1.6,3.2);O.side=Math.random()<.5?-1:1}
      const dm=hyp(O.x-P.x,O.z-P.z),dh=hoop(O.x,O.z);O.lungeT-=dt;
      let dx=O.spot.x-O.x,dz=O.spot.z-O.z;const L=hyp(dx,dz)||1;dx/=L;dz/=L;
      /* 나를 피해 돌아간다 */
      const rx=P.x-O.x,rz=P.z-O.z;if(dm<3.4&&(rx*dx+rz*dz)>0){const cr=dx*rz-dz*rx,s=-sgn(cr||O.side);dx+=-dz*s*1.1;dz+=dx*s*.0+ (s)*0;const q=hyp(dx,dz)||1;dx/=q;dz/=q}
      if(O.feintCD<=0&&dm<4.8){O.feintCD=rnd(1.2,2.2);O.side*=-1;O.glow=.6;O.vx=-dz*O.side*5.5;O.vz=dx*O.side*5.5;sndSqueak();ballMat.emissive.setHex(0x8a7a10)}
      const sp=spdBase*(O.glow>0?1.15:1);O.vx+=clamp(dx*sp-O.vx,-18*dt,18*dt);O.vz+=clamp(dz*sp-O.vz,-18*dt,18*dt);face(O,O.vx,O.vz);
      O.x=clamp(O.x+O.vx*dt,-XW,XW);O.z=clamp(O.z+O.vz*dt,ZB,ZF);O.ft+=dt*hyp(O.vx,O.vz)*.5;
      /* 슛 · 덩크 결정 */
      const dh2=hoop(O.x,O.z);
      if(dh2<=DUNK_R-.2){startDunkAI();return}
      const reached=hyp(O.spot.x-O.x,O.spot.z-O.z)<1.1;
      if(!O.spot.rim&&(reached||O.lungeT<0)&&O.act===null&&(dm>2.2||O.lungeT<-1.2)){O.act={k:'shoot',t:0,dur:.6,rel:.38,done:false,blocked:false};ballMat.emissive.setHex(0xaa1010);O.vx=O.vz=0;face(O,HX-O.x,HZ-O.z);sndSqueak()}
      return}
    if(poss==='me'&&B.holder==='me'){
      /* 수비 AI : 나와 림 사이 길목 */
      const tx=P.x+(HX-P.x)*.28,tz=P.z+(HZ-P.z)*.28+(-1.1);const gx=P.x+(HX-P.x)*(1.9/Math.max(1.9,hoop(P.x,P.z)))*0+0;
      let ux=HX-P.x,uz=HZ-P.z;const ul=hyp(ux,uz)||1;ux/=ul;uz/=ul;const px=P.x+ux*1.75,pz=P.z+uz*1.75;
      let dx=px-O.x,dz=pz-O.z;const L=hyp(dx,dz);const sp=Math.min(spdBase*(P.charge?1.25:1),L/Math.max(dt,.001));
      if(O.st==='lunge'){O.lungeT+=dt;const lt=O.lungeT;if(lt<.28){O.vx*=.6;O.vz*=.6}else if(lt<.56){const ax=P.x-O.x,az=P.z-O.z,al=hyp(ax,az)||1;O.vx=ax/al*8.4;O.vz=az/al*8.4;
          if(al<.95&&P.cross<=0&&P.stun<=0){gain('opp','stolen');sndSteal();dmgFlash();say('뺏겼다! 수비로 전환',1.4);O.st='drive';O.spot=null;O.wait=.4;return}
          else if(al<.95&&P.cross>0){O.st='stun';O.stun=1.0;O.vx=O.vz=0;say('헛손질! 크로스오버 성공',1.2)}}
        else{O.st='guard';O.dwell=0}
        O.x=clamp(O.x+O.vx*dt,-XW,XW);O.z=clamp(O.z+O.vz*dt,ZB,ZF);face(O,P.x-O.x,P.z-O.z);return}
      if(L>.12){O.vx+=clamp(dx/L*sp-O.vx,-16*dt,16*dt);O.vz+=clamp(dz/L*sp-O.vz,-16*dt,16*dt)}else{O.vx*=.8;O.vz*=.8}
      O.x=clamp(O.x+O.vx*dt,-XW,XW);O.z=clamp(O.z+O.vz*dt,ZB,ZF);face(O,P.x-O.x,P.z-O.z);O.ft+=dt*hyp(O.vx,O.vz)*.5;
      const dm=hyp(O.x-P.x,O.z-P.z);
      if(dm<2.2&&!P.charge){O.dwell+=dt}else O.dwell=Math.max(0,O.dwell-dt*1.8);
      if(O.dwell>.95&&O.st==='guard'){O.st='lunge';O.lungeT=0;O.dwell=0;say('⚠ 수비수가 덮친다! 크로스오버!',1.1)}
      /* 점프슛 하는 나를 블록 (슛 시작 직전 근접) */
      if(P.charge&&dm<2.0&&O.blockT===undefined)O.blockT=0}
  }
  function startDunkAI(){O.act={k:'dunk',t:0,dur:.8,sx:O.x,sz:O.z,done:false,blocked:false};ballMat.emissive.setHex(0xaa1010);O.vx=O.vz=0;sndSqueak()}
  function dmgFlash(){fadeDmg=.6;shake=.2}
  function updBall(dt){
    B.age+=dt;
    if(B.mode==='held'){const h=B.holder==='me'?P:O,a=h.act;let yaw=Math.atan2(h.fx,h.fz);const fxv=Math.sin(yaw),fzv=Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
      const mv=hyp(h.vx,h.vz)>.6;B.ph+=dt*(mv?10:7);let by=.14+Math.abs(Math.sin(B.ph))*.95,bxp=h.x+fxv*.55+rx*.3,bzp=h.z+fzv*.55+rz*.3;
      if(B.holder==='me'&&P.charge){const k=clamp(P.ct/.4,0,1);by=1.2+k*1.2;bxp=h.x+fxv*.3;bzp=h.z+fzv*.3}
      if(a&&(a.k==='shot')){const k=clamp(a.t/a.rel,0,1);by=1.3+k*1.45+h.jy*.4;bxp=h.x+fxv*.25;bzp=h.z+fzv*.25}
      if(a&&a.k==='dunk'){by=2.0+h.jy*.8;bxp=h.x+fxv*.3;bzp=h.z+fzv*.3}
      if(B.holder==='opp'&&!a&&O.st==='lunge'){}
      B.x=bxp;B.z=bzp;B.y=by;if(Math.sin(B.ph)>.97&&B.age>.1&&Math.abs(Math.sin(B.ph-.2))<.97&&Math.random()<.0)sndDribble();
      if(B.age>.05&&Math.floor(B.ph/Math.PI)!==B.lastB){B.lastB=Math.floor(B.ph/Math.PI);if(B.lastB%1===0&&mode==='live'&&(mv||true))sndDribble()}}
    else if(B.mode==='flight'){B.t+=dt;const u=clamp(B.t/B.dur,0,1);B.x=B.x0+(B.x1-B.x0)*u;B.z=B.z0+(B.z1-B.z0)*u;B.y=B.y0+(B.y1-B.y0)*u+B.apex*4*u*(1-u)*.5;B.spin+=dt*10;
      if(u>=1){if(B.make){B.mode='net';B.netT=0;B.stage=2;B.x=HX;B.z=HZ;B.y=HY;addPts(B.by,B.pts,'shot')}else{B.x=B.x1;B.y=HY;B.z=B.z1;rimBounce()}}}
    else if(B.mode==='net'){B.netT+=dt;B.x=HX+Math.sin(B.netT*30)*.03;B.z=HZ;B.y=Math.max(.3,HY-B.netT*B.netT*14);B.spin+=dt*4;if(B.y<=.31&&!B.bn){B.bn=1;sndDribble()}if(mode==='dead')B.mode=B.y<=.31?'netdone':'net'}
    else if(B.mode==='netdone'){B.y=.3+Math.abs(Math.sin(B.netT*6))*.05*Math.max(0,1-(B.netT-.5)*1.2);B.netT+=dt;B.x+=0}
    else if(B.mode==='reb'){B.t+=dt;const u=clamp(B.t/B.dur,0,1);B.x=B.x0+(B.lx-B.x0)*u;B.z=B.z0+(B.lz-B.z0)*u;B.y=Math.max(.24,B.y0+(.24-B.y0)*u+B.apex*4*u*(1-u));B.spin+=dt*9;
      if(u>=1){B.mode='loose';B.t=0;B.vx=rnd(-.6,.6);B.vz=rnd(-.6,.6);B.vy=3.2;sndDribble()}
      if(P.grabW>0)tryGrab()}
    else if(B.mode==='loose'){B.t+=dt;B.vy-=18*dt;B.y+=B.vy*dt;if(B.y<.24){B.y=.24;B.vy=-B.vy*.5;if(Math.abs(B.vy)<1.2)B.vy=0;else sndDribble()}B.x=clamp(B.x+B.vx*dt,-XW,XW);B.z=clamp(B.z+B.vz*dt,ZB,ZF);B.vx*=.97;B.vz*=.97;B.lx=B.x;B.lz=B.z;landM.position.set(B.x,.07,B.z);landF.position.set(B.x,.065,B.z);B.spin+=dt*3;
      if(P.grabW>0)tryGrab();
      if(O.wait<=0&&hyp(B.x-O.x,B.z-O.z)<1.1&&mode==='reb'){gain('opp','reb');shout('에이스 리바운드',1.1)}
      if(B.t>4&&mode==='reb'){const dm=hyp(B.x-P.x,B.z-P.z),dO=hyp(B.x-O.x,B.z-O.z);gain(dm<dO?'me':'opp','loose')}}
    else if(B.mode==='out'){B.t+=dt;B.vy-=16*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt;if(B.y<.24){B.y=.24;B.vy=Math.abs(B.vy)*.5;B.vx*=.7;B.vz*=.7}B.spin+=dt*14}
    if(B.mode==='held'&&B.holder==='me'&&P.act&&P.act.k==='shot'&&0){}
    ballMat.emissive.setHex(B.mode==='held'&&B.holder==='opp'&&O.act?0xaa1010:(O.glow>0&&B.holder==='opp'?0x8a7a10:0x000000));
  }
  function step(dt0){
    const dt=dt0*(slow>0?.4:1);clock+=dt0;slow=Math.max(0,slow-dt0);shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);netBulge=Math.max(0,netBulge-dt0*1.6);rimShake=Math.max(0,rimShake-dt0*1.6);cheer=Math.max(0,cheer-dt0*.35);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    P.grabW=Math.max(0,P.grabW-dt0);P.kcd=Math.max(0,(P.kcd||0)-dt0);P.stun=Math.max(0,P.stun-dt0);
    if(state!=='play'&&state!=='over'&&state!=='over2')return;
    if(state==='play'){
      if(mode==='check'){chkT-=dt;P.vx=P.vz=0;O.vx=O.vz=0;if(chkT<=0){mode='live';if(poss==='opp')O.wait=.4;say(poss==='me'?'공격!':'수비!',.8)}}
      else if(mode==='dead'){deadT-=dt;if(deadT<=0)afterDead()}
      if(mode!=='check'&&mode!=='dead'||true){
        if(mode!=='check'){if(state==='play')movePlayer(dt)}
        updActs(dt);
        if(mode!=='check')updOpp(dt);
      }
      /* 공격 중 : 게이지 */
      if(P.charge){P.ct+=dt;if(B.mode!=='held'||B.holder!=='me'||mode!=='live')P.charge=false}
      /* 내가 슛 점프 중 : 상대 블록 시도 (근접해서 슛 시작 직전이면 상대가 뛴다) */
      /* 리바운드 중엔 상대가 안 닿는 공이면 */
    }
    updBall(dt);
    /* 잔상·효과 */
    ghosts.forEach(g=>{if(g.life>0){g.life-=dt;g.g.visible=g.life>0;g.g.children[0].material.opacity=Math.max(0,g.life*.9)}});
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=12*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  /* ---- 그리기 ---- */
  const v3=new THREE.Vector3();
  function draw(){
    const t=clock;
    meRoot.position.set(P.x,P.jy,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.x=P.stun>0?-.35:0;
    if(P.act&&(P.act.k==='shot'||P.act.k==='dunk')){pose(me,'shoot',P.act.t*1.1/(P.act.dur||.5)*.9)}
    else if(P.act&&P.act.k==='block'){pose(me,'lift',1.57)}
    else if(hyp(P.vx,P.vz)>.6&&state==='play')pose(me,'run',P.ft*60*.016*(P.cross>0?1.6:1.15));
    else pose(me,state==='over'?'wave':'idle',clock);
    meSh.position.set(P.x,.04,P.z);meSh.scale.setScalar(1-P.jy*.12);
    /* 에이스 */
    {const g=oppM.g;g.position.set(O.x,O.jy,O.z);g.rotation.y=Math.atan2(O.fx,O.fz);g.rotation.x=O.stun>0&&O.st==='stun'?-.4:0;const mv=hyp(O.vx,O.vz)>.6;const sw=mv?Math.sin(clock*11+1)*.9:0;oppM.legs[0].rotation.x=sw;oppM.legs[1].rotation.x=-sw;
      const defd=poss==='me'&&B.holder==='me';const up=O.act?-2.5*Math.sin(clamp(O.act.t/O.act.dur,0,1)*Math.PI):0;
      oppM.arms[0].rotation.x=defd?-1.1+Math.sin(clock*6)*.15:(O.act?up:-sw*.8);oppM.arms[1].rotation.x=defd?-1.0+Math.cos(clock*6)*.15:(O.act?up:sw*.8);oppM.arms[0].rotation.z=defd?-.7:0;oppM.arms[1].rotation.z=defd?.7:0;
      if(poss==='opp'&&B.holder==='opp'&&!O.act){oppM.arms[1].rotation.x=-.7+Math.sin(B.ph)*.3}
      oppSh.position.set(O.x,.04,O.z);oppSh.scale.setScalar(1-O.jy*.1);aceTag.position.set(O.x,O.jy+2.75,O.z);aceTag.quaternion.copy(cam.quaternion)}
    /* 공 */
    ballMesh.position.set(B.x,B.y,B.z);ballMesh.rotation.x=B.spin;ballMesh.scale.set(1,B.mode==='held'&&B.y<.3?.9:1,1);ballSh.position.set(B.x,.04,B.z);ballSh.scale.setScalar(Math.max(.4,1-B.y*.1));
    /* 바닥 표시 */
    const showZone=poss==='me'&&B.holder==='me'&&mode==='live';zoneM.visible=zoneR.visible=showZone;if(showZone){zoneM.position.set(O.x,.06,O.z);zoneR.position.set(O.x,.07,O.z);const lung=O.st==='lunge';zoneM.material.opacity=lung?.5:.2+Math.sin(t*6)*.05+Math.min(.2,O.dwell*.35);zoneR.material.opacity=lung?1:.65;zoneM.material.color.setHex(lung?0xff0000:0xff2a2a)}
    reachM.visible=poss==='opp'&&mode==='live'&&B.holder==='opp';if(reachM.visible)reachM.position.set(P.x,.07,P.z);
    if(landM.visible){const s=1+Math.sin(t*8)*.08;landM.scale.setScalar(s)}
    /* 림 · 그물 */
    rimG.position.x=HX+Math.sin(t*50)*.03*rimShake;rimG.position.y=HY-Math.abs(Math.sin(t*40))*.04*rimShake;net.scale.set(1+netBulge*.1,1+netBulge*.5,1+netBulge*.1);net.position.y=-.27-netBulge*.12;
    /* 게이지 (머리 위) */
    {const on=P.charge;gauge.classList.toggle('on',on);if(on){const g=gaugeVal(P.ct);glFl.style.width=(g*100)+'%';const d=contested(),shrink=d<1.7?.55:d<2.6?.8:1,half=.155*shrink;glSw.style.left=((.775-half)*100)+'%';glSw.style.width=(half*2*100)+'%';
      v3.set(P.x,PH*1.25+P.jy+.5,P.z).project(cam);const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;gauge.style.left=((v3.x*.5+.5)*w)+'px';gauge.style.top=((-v3.y*.5+.5)*h)+'px'}}
    /* HUD */
    hpE.textContent='🏀 나 '+myPts;rtE.textContent='에이스 '+opPts+' 🏀';
    const role=mode==='check'?'체크볼':mode==='shot'?'슛 비행':mode==='reb'?'리바운드!':poss==='me'?'공격':poss==='opp'?'수비':'';
    midE.innerHTML=`<span>먼저 ${TARGET}점</span><small>${role} · 3점선 밖 2점 · 안쪽 1점</small>`;
    let pr='',hot=false;
    if(state==='play'){if(mode==='reb'){pr='⬇ 낙구 원으로 달려가 K = 리바운드';hot=true}
      else if(poss==='me'&&B.holder==='me'){pr=hoop(P.x,P.z)<=DUNK_R?'골밑 — K = 덩크!':(P.charge?'초록 구간에서 K를 떼라':'K 길게 → 떼기 = 점프슛 · 붉은 수비 존을 피해라')}
      else if(poss==='opp'&&B.holder==='opp'){if(O.act&&(O.act.k==='shoot'||O.act.k==='dunk')&&!O.act.done){pr='🔴 지금 K = 블록!';hot=true}else if(O.glow>0){pr='🟡 지금 K = 스틸!';hot=true}else pr='길목을 막아라 — 방향을 꺾는 순간 K = 스틸'}}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',hot);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;
    if(cheer>.02||Math.floor(t*60)%4===0)crowdUpdate(t);
    /* 카메라 : 두 선수와 골대를 한 화면에 */
    {const mx=(P.x+O.x)/2,mz=(P.z+O.z)/2;const fx=mx*.6,fz=Math.min(mz,ZF-2)*.55+HZ*.45;camFx+=(fx-camFx)*.07;camFz+=(fz-camFz)*.07;
      const py=13.2,pz=camFz+13.5;camX+=(camFx*.7-camX)*.1;camZ+=(pz-camZ)*.1;
      let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.35}
      cam.position.set(camX+sx,py+sy,camZ);cam.lookAt(camFx*.9,0.8,camFz+1.2)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[농구선수 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__bbDbg={P,O,B,keys,step:dt=>step(dt),draw,kdown,kup,get state(){return state},get mode(){return mode},get poss(){return poss},get my(){return myPts},get op(){return opPts},setPts:(a,b)=>{myPts=a;opPts=b;drawSB()},startGame,setCheck,tryGrab,cleanup:()=>cleanup(),finish:()=>win(),get losses(){return losses}};
  drawSB();rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0d1c"/><stop offset="1" stop-color="#1a2040"/></linearGradient><radialGradient id="bgv" cx="50%" cy="60%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#bg1)"/><polygon points="0,600 800,600 590,170 210,170" fill="#c9954f"/><polygon points="340,600 460,600 440,170 360,170" fill="#2a4a96" opacity=".7"/><g stroke="#fff" stroke-width="3" fill="none" opacity=".85"><polygon points="210,170 590,170 800,600 0,600"/><ellipse cx="400" cy="470" rx="170" ry="40"/><path d="M250 170 Q400 360 550 170"/></g>
<g><rect x="340" y="86" width="120" height="70" fill="#cfe4ff" opacity=".55" stroke="#fff" stroke-width="3"/><rect x="376" y="124" width="48" height="26" fill="none" stroke="#ff6a2a" stroke-width="3"/><ellipse cx="400" cy="160" rx="26" ry="7" fill="none" stroke="#ff6a2a" stroke-width="5"/><path d="M376 162 L386 196 L414 196 L424 162" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/></g>
<g fill="#13234a"><ellipse cx="420" cy="330" rx="32" ry="8" opacity=".6"/><rect x="398" y="268" width="44" height="60" rx="9"/><circle cx="420" cy="256" r="14"/></g><g><rect x="394" y="274" width="52" height="26" rx="6" fill="#15161e"/><rect x="396" y="310" width="48" height="14" fill="#ffd23f"/></g>
<g fill="#07100a"><ellipse cx="300" cy="570" rx="56" ry="12" opacity=".5"/><rect x="272" y="470" width="56" height="94" rx="14"/><circle cx="300" cy="452" r="19"/></g><rect x="272" y="474" width="56" height="34" rx="8" fill="#d8282e"/><circle cx="352" cy="540" r="16" fill="#e8762a" stroke="#2a1204" stroke-width="3"/>
<rect width="800" height="600" fill="url(#bgv)"/></svg></div><div class="ic" style="--a:#ff8a3a;--b:#ffe27a"><div class="ihd"><span class="tag">1 ON 1 · 공수 전환</span><h2>🏀 농구선수 게임</h2></div><p class="lead">상대 <b>에이스</b>와 단둘이 붙는다. 공을 쥐면 <b>공격</b>, 뺏기거나 실점하면 곧장 <b>수비</b> — 먼저 <b>7점</b>!</p><ul class="rl"><li><i>1</i><span><b>공격</b> — <b>W A S D</b>로 돌파. 수비수 주변 <b>붉은 수비 존</b>을 피하고, 방향을 급히 꺾는 <b>크로스오버</b>(잔상)로 따돌려라. <b>K 길게 → 떼기</b> = 점프슛 (머리 위 게이지 <b>초록 구간</b>) · 3점선 밖 2점 / 안쪽 1점 · <b>골밑 원 안 K</b> = 덩크</span></li><li><i>2</i><span><b>수비</b> — 길목을 막아 슛 각도를 좁혀라. 상대가 방향을 꺾는 순간(<b>공이 노랗게</b>) 가까이서 <b>K = 스틸</b> · 슛하려 뛰는 찰나(<b>공이 붉게</b>) <b>K = 블록슛</b></span></li><li><i>3</i><span><b>리바운드</b> — 슛이 림에 튕기면 바닥에 <b>낙구 원</b>이 뜬다. 먼저 달려가 <b>K</b>로 잡는 쪽이 곧장 공격!</span></li><li class="w"><i>!</i><span>수비수가 붙은 채로 슛을 쏘면 게이지 구간이 좁아지고 블록당한다. 득점하면 공수가 바뀌어 체크볼로 이어진다</span></li></ul></div>`,'▶ 팁오프',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_basketball={title:'농구선수 게임',run};
})();
