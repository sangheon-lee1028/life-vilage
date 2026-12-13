/* ===== 🏊 수영선수 게임 — 오픈워터 마라톤: 역조 돌파 & 잠영 회피 레이스 (직업별 미니게임 · 수영선수 3→4단계) =====
 * 3D 게임(선수 뒤쪽 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새 그대로)가 수영복·수모를 쓰고 바다를 헤엄친다.
 * 거친 파도와 해류가 얽힌 해안 오픈워터 마라톤. 붉은 부표 게이트 6개를 순서대로 지나 해변 결승 아치에 1위로 들어오면 금메달. 시간 제한은 없다.
 * 조작: W A S D 360도 유영(관성·부력) · K 길게 = 잠영(떼면 부상) (점프 키 없음) (폰: 조이스틱 + K 버튼)
 *  - 파란 순류(가속 물길)를 타면 폭발적으로 빨라지고, 붉은 역조에 들어가면 밀려난다.
 *  - K를 누르면 잠영: 첫 0.5초는 돌핀 킥으로 폭발 가속. 유목·부유 구조물·해파리·파도 벽은 수면 위에서 부딪히면 스턴이므로 아래로 통과한다.
 *  - 잠영 중엔 산소 링이 줄어든다. 바닥나기 전에 K를 떼어 올라와 숨을 쉬어야 한다. 바닥나면 스턴.
 *  - 라이벌 뒤에 붙으면 드래프팅(가속). 부표 코너에서 잠영으로 라이벌 아래를 파고들어 인코스를 추월.
 * 점수/등급: 1위 골인 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 실수(장애물 충돌·산소 고갈·부표 놓침 + 패배 1번당 2) 0 = S · 1~3 = A · 4~6 = B · 7+ = C */
(function(){
const GATES=[{z:70,x:-8},{z:140,x:8},{z:210,x:-10},{z:280,x:10},{z:350,x:-6},{z:410,x:4}],GW=9,FIN=480,XW=24;
const gradeOf=f=>f<=0?'S':f<=3?'A':f<=6?'B':'C';
const CSS=`#mgSw{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSw canvas.main{display:block;width:100%;height:100%}
#mgSw .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSw .hud b{font-size:20px;white-space:nowrap}
#mgSw .hud .mid{text-align:center;font-size:17px}
#mgSw .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgSw .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgSw .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgSw .bar.f i{background:#7ed957}


#mgSw .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgSw .msg.on{opacity:1}
#mgSw .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgSw .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgSw .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSw .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSw .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSw .ov b{font-weight:800;color:#fff3b0}
#mgSw .ov .keys{font-size:15px;color:#ffe9a8}
#mgSw .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgSw .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSw .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSw .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSw .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgSw .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSw .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSw .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSw .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSw .ic ul.rl li.w{border-left-color:#ff5a48}
#mgSw .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSw .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgSw .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSw .ov{padding:20px 16px 44px}#mgSw .ic{gap:10px;padding:26px 22px 22px}#mgSw .ic h2{font-size:34px}#mgSw .ic p.lead{font-size:18px;line-height:1.4}#mgSw .ic ul.rl{gap:6px}#mgSw .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSw .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSw .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSw .ic h2{font-size:36px}#mgSw .ic ul.rl li{font-size:16px}}
#mgSw .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSw .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSw .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgSw .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgSw .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgSw .bar{height:5px;margin-top:2px}#mgSw .hud b{font-size:16px}}
@media (pointer:coarse){#mgSw .stick{display:block}#mgSw .btn{display:flex}}







#mgSw canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgSw .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSw .radio.on{opacity:1}
#mgSw .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgSw .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgSw .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgSw .radio{top:36px;font-size:11.5px}#mgSw canvas.map{top:34px;width:90px;height:58px}#mgSw .hud b{font-size:16px}}

#mgSw .ov{background:rgba(6,10,6,.94)}
#mgSw .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgSw .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgSw .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgSw .ic ul.rl li b{color:#ffe27a}
#mgSw .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgSw .ic p.lead{font-size:20px}#mgSw .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgSw .ic ul.rl li{font-size:16px}}
#mgSw canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgSw .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgSw .fade.on{opacity:.85}
#mgSw .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgSw .bigmsg.on{opacity:1;transform:scale(1)}
#mgSw .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgSw .gauge.on{display:block}
#mgSw .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgSw .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgSw .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgSw .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgSw .msg{font-size:28px;color:#fff}
#mgSw .hud b{font-size:22px}
@media (max-width:600px){#mgSw .bigmsg{font-size:44px}}
`;
const CSS2=`#mgSw .o2{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .15s;background:conic-gradient(#7df 0 var(--p,100%),rgba(0,20,40,.55) var(--p,100%) 100%);-webkit-mask:radial-gradient(circle,transparent 20px,#000 21px);mask:radial-gradient(circle,transparent 20px,#000 21px);filter:drop-shadow(0 0 6px #0cf)}
#mgSw .o2.on{opacity:1}#mgSw .o2.low{background:conic-gradient(#ff5a4a 0 var(--p,100%),rgba(0,20,40,.55) var(--p,100%) 100%)}
#mgSw .uw{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(20,200,170,.18),rgba(0,70,90,.55));opacity:0;transition:opacity .25s}#mgSw .uw.on{opacity:1}
#mgSw .prog{position:absolute;left:12px;right:12px;bottom:max(70px,env(safe-area-inset-bottom));height:10px;border-radius:6px;background:rgba(0,20,40,.55);pointer-events:none}
#mgSw .prog i{position:absolute;top:-4px;width:18px;height:18px;margin-left:-9px;border-radius:50%;border:2px solid #fff;font-style:normal}
#mgSw .prog u{position:absolute;top:-2px;width:3px;height:14px;background:#ff5a4a;text-decoration:none}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSwCss')){const s=document.createElement('style');s.id='mgSwCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgSw';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const SKY=new THREE.Color(0x9fd6ef),DEEP=new THREE.Color(0x0e7f86);scene.background=SKY.clone();scene.fog=new THREE.Fog(0xbfe4f2,60,190);
  const cam=new THREE.PerspectiveCamera(54,1,.1,400);
  const hemi=new THREE.HemisphereLight(0xeaf6ff,0x2a6a7a,1.0);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff3d0,.9);sun.position.set(20,40,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndSplash=()=>noise(.4,1800,.8,'bandpass',.3,500);
  const sndDive=()=>{noise(.35,900,1,'lowpass',.35,250);tone(300,120,.25,'sine',.2)};
  const sndKick=()=>{tone(140,60,.18,'sine',.3)};
  const sndGasp=()=>{noise(.5,1400,1.5,'bandpass',.28,2600)};
  const sndHit=()=>{tone(180,70,.3,'sawtooth',.25);noise(.25,500,1,'lowpass',.35)};
  const sndBuoy=()=>{tone(880,1320,.2,'triangle',.22)};
  const sndWave=()=>noise(1.1,300,.6,'lowpass',.35,90);
  const sndBell=()=>{[1568,1175,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,.5,'sine',.22),i*160))};
  const sndWin=()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,f,.28,'triangle',.22),i*120))};
  const sndLose=()=>tone(300,150,.7,'sawtooth',.14);

  /* ---- 바다 ---- */
  const waterTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#1a9bb8';g.fillRect(0,0,w,h);for(let i=0;i<140;i++){g.strokeStyle='rgba(255,255,255,'+(.05+Math.random()*.16)+')';g.lineWidth=1+Math.random()*2;const x=Math.random()*w,y=Math.random()*h,l=10+Math.random()*30;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-4,x+l,y);g.stroke()}});
  waterTex.wrapS=waterTex.wrapT=THREE.RepeatWrapping;waterTex.repeat.set(10,20);waterTex.anisotropy=4;
  const waterMat=new THREE.MeshLambertMaterial({map:waterTex,transparent:true,opacity:.76,side:THREE.DoubleSide,color:0xbfeaff,vertexColors:true});
  const WL=180,waterGeo=new THREE.PlaneGeometry(130,WL,64,110);waterGeo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(waterGeo.attributes.position.count*3),3));
  const water=new THREE.Mesh(waterGeo,waterMat);water.rotation.x=-Math.PI/2;water.position.set(0,0,-60);scene.add(water);
  const farSea=new THREE.Mesh(new THREE.PlaneGeometry(420,900),M(0x2aa0c0));farSea.rotation.x=-Math.PI/2;farSea.position.set(0,-9,-250);scene.add(farSea);
  const swell=(x,z,t)=>.11*Math.sin(z*.42+t*1.9)+.07*Math.sin(x*.3+z*.19+t*2.4)+.035*Math.sin(x*.95-t*3.2);
  const deep=new THREE.Mesh(new THREE.PlaneGeometry(400,900),M(0x0b5f6e));deep.rotation.x=-Math.PI/2;deep.position.set(0,-6,-250);scene.add(deep);
  /* 해저 모래 빛 + 해변 + 방파제 */
  const beach=new THREE.Mesh(new THREE.PlaneGeometry(130,60),M(0xe8d49c));beach.rotation.x=-Math.PI/2;beach.position.set(0,.05,-FIN-34);scene.add(beach);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(130,30),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35}));sea.rotation.x=-Math.PI/2;sea.position.set(0,.1,-FIN-4);scene.add(sea);
  for(let i=0;i<9;i++){BX(6,2,6,M(0x8d8f98),-XW-6-i%2*3,1,40-i*14);BX(6,2,6,M(0x8d8f98),XW+6+i%2*3,1,10-i*16)}
  for(let i=0;i<14;i++){const side=i%2?1:-1,z=-20-i*40;BX(10,3,14,M(0x6f7480),side*(XW+16),1.5,z);BX(4,6,4,M(0xd8dde6),side*(XW+16),4,z)}
  /* 구름 + 해 */
  for(let i=0;i<14;i++){const c=new THREE.Group();for(let k=0;k<4;k++)SP(rnd(4,8),MB(0xffffff,{transparent:true,opacity:.85}),k*5-8,rnd(-1,1),rnd(-2,2),c);c.position.set(rnd(-120,120),rnd(40,70),-i*40);scene.add(c)}
  SP(10,MB(0xfff4c8),30,60,-300);

  /* ---- 부표 게이트 · 출발 · 결승 아치 ---- */
  const bobbers=[];
  function buoy(x,z,col,label){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.2,1.3,3.2,M(col),0,1.0,0,g,10);SP(.5,M(0xffffff),0,2.8,0,g);const f=BX(1.6,.9,.08,MB(col),.9,2.3,0,g);bobbers.push({g,ph:rnd(0,6)});return g}
  GATES.forEach((g,i)=>{buoy(g.x-GW,-g.z,0xff3a2a);buoy(g.x+GW,-g.z,0xff3a2a);
    const bn=new THREE.Mesh(new THREE.PlaneGeometry(GW*2,.8),new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.28,side:THREE.DoubleSide}));bn.position.set(g.x,.5,-g.z);scene.add(bn);
    const t=canvasTex(128,64,(c,w,h)=>{c.fillStyle='#ff3a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 44px sans-serif';c.textAlign='center';c.fillText(String(i+1),w/2,48)});const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.6),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));sg.position.set(g.x,5.5,-g.z);scene.add(sg)});
  /* 결승 아치 */
  {const a=new THREE.Group();a.position.set(0,0,-FIN);scene.add(a);BX(1.4,9,1.4,M(0xffffff),-14,4.5,0,a);BX(1.4,9,1.4,M(0xffffff),14,4.5,0,a);BX(30,2.2,1.4,M(0xff3a2a),0,9,0,a);
    const t=canvasTex(512,64,(c,w,h)=>{c.fillStyle='#10223a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 40px sans-serif';c.textAlign='center';c.fillText('🏁  FINISH  🏁',w/2,46)});const fs=new THREE.Mesh(new THREE.PlaneGeometry(26,2),new THREE.MeshBasicMaterial({map:t}));fs.position.set(0,9,.75);a.add(fs);
    const tape=BX(28,.15,.15,MB(0xffffff),0,1.2,0,a);a.tape=tape;scene.__fin=a}
  /* 출발 부표 */
  buoy(-XW+4,-2,0x2a7aff);buoy(XW-4,-2,0x2a7aff);
  /* 해안 응원 */
  for(let i=0;i<40;i++){BX(.5,1.2,.5,M(new THREE.Color().setHSL(Math.random(),.5,.5)),rnd(-30,30),.9,-FIN-rnd(8,40))}

  /* ---- 해류 구역 ---- */
  const CUR=[{x:-14,w:14,z0:20,z1:60,t:'f'},{x:12,w:13,z0:75,z1:125,t:'r'},{x:-4,w:12,z0:120,z1:170,t:'r'},{x:10,w:12,z0:150,z1:200,t:'f'},{x:-14,w:12,z0:200,z1:255,t:'r'},{x:6,w:14,z0:230,z1:290,t:'f'},{x:12,w:12,z0:290,z1:345,t:'r'},{x:-8,w:14,z0:300,z1:360,t:'f'},{x:0,w:16,z0:360,z1:410,t:'f'},{x:-12,w:12,z0:420,z1:470,t:'r'}];
  const curTexF=canvasTex(128,256,(g,w,h)=>{g.fillStyle='rgba(40,140,255,.35)';g.fillRect(0,0,w,h);g.strokeStyle='rgba(180,230,255,.9)';g.lineWidth=8;for(let k=0;k<4;k++){const y=k*64+10;g.beginPath();g.moveTo(14,y+40);g.lineTo(w/2,y);g.lineTo(w-14,y+40);g.stroke()}});
  const curTexR=canvasTex(128,256,(g,w,h)=>{g.fillStyle='rgba(255,60,50,.34)';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,200,190,.9)';g.lineWidth=8;for(let k=0;k<4;k++){const y=k*64+10;g.beginPath();g.moveTo(14,y);g.lineTo(w/2,y+40);g.lineTo(w-14,y);g.stroke()}});
  [curTexF,curTexR].forEach(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping});
  CUR.forEach(c=>{const tx=(c.t==='f'?curTexF:curTexR).clone();tx.needsUpdate=true;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1,(c.z1-c.z0)/16);const m=new THREE.Mesh(new THREE.PlaneGeometry(c.w,c.z1-c.z0),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(c.x,.24,-(c.z0+c.z1)/2);scene.add(m);c.m=m;c.tx=tx});

  /* ---- 장애물 : 유목 · 부유 구조물 · 해파리 · 파도 벽 ---- */
  const OB=[];
  function logAt(x,z,len,ang){const g=new THREE.Group();g.position.set(x,0,-z);g.rotation.y=ang;scene.add(g);const m=CY(.55,.6,len,M(0x7a4e2a),0,.1,0,g,8);m.rotation.z=Math.PI/2;CY(.2,.2,.3,M(0x4a2e18),len/2,.1,0,g,6).rotation.z=Math.PI/2;OB.push({k:'log',x,z,r:len/2,ang,g,hw:.7,hl:len/2})}
  function pallet(x,z){const g=new THREE.Group();g.position.set(x,0,-z);scene.add(g);BX(3.4,.5,3.4,M(0xff9a2a),0,.2,0,g);BX(2.4,1.0,2.4,M(0xffd23f),0,.8,0,g);BX(.2,2.4,.2,M(0x333a46),0,1.6,0,g);OB.push({k:'pal',x,z,r:1.9,g})}
  const jellies=[];
  const soft=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const glowS=(col,sz,op)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:col,transparent:true,opacity:op==null?.8:op,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.set(sz,sz,1);return sp};
  const domeG=new THREE.SphereGeometry(.9,18,10,0,Math.PI*2,0,Math.PI/2),rimG=new THREE.TorusGeometry(.88,.09,6,24),segG=new THREE.SphereGeometry(.09,6,5),JCOL=[[0xff6ad0,0xffc8f0],[0xa878ff,0xe0ccff],[0x40d8ff,0xc8f6ff]],jmods=[];
  function jellyModel(ci){const g=new THREE.Group(),[c,lc]=JCOL[ci%3],bell=new THREE.Group();g.add(bell);
    const d=new THREE.Mesh(domeG,new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.35,transparent:true,opacity:.72,side:THREE.DoubleSide}));d.scale.y=.85;bell.add(d);
    const rim=new THREE.Mesh(rimG,MB(lc,{transparent:true,opacity:.85}));rim.rotation.x=Math.PI/2;bell.add(rim);
    for(let k=0;k<4;k++){const a=k*1.57+.4,sp=new THREE.Mesh(segG,MB(0xffffff,{transparent:true,opacity:.8}));sp.scale.set(2,1,2);sp.position.set(Math.cos(a)*.34,.55,Math.sin(a)*.34);bell.add(sp)}
    const gl=glowS(c,2.8,.55);gl.position.y=.35;g.add(gl);
    const mt=MB(lc,{transparent:true,opacity:.75}),tent=[];for(let k=0;k<8;k++){const a=k*.785;for(let j=0;j<6;j++){const m=new THREE.Mesh(segG,mt);m.scale.setScalar(1-j*.12);g.add(m);tent.push({m,a,j,k})}}
    jmods.push({g,bell,tent,ph:rnd(0,6)});return g}
  function jelly(cx,z){const grp=[];for(let i=0;i<6;i++){const g=jellyModel(i+Math.floor(z/50));const o={k:'jel',x:cx+rnd(-5,5),z:z+rnd(-5,5),r:1.15,g,ph:rnd(0,6),bx:0};o.bx=o.x;g.position.set(o.x,.15,-o.z);scene.add(g);OB.push(o);grp.push(o)}}
  [[18,2],[-16,-1],[0,0]].forEach(()=>0);
  /* 구간별 배치 */
  [[ -6,35],[8,48],[-18,52],[4,95],[-12,105],[16,112],[-2,160],[14,180],[-14,188],[6,165]].forEach((p,i)=>i%2?pallet(p[0],p[1]):logAt(p[0],p[1],rnd(5,7),rnd(-.6,.6)));
  [[-4,215],[12,232],[-14,245],[0,262],[16,270],[-8,285]].forEach((p,i)=>{if(i%2)jelly(p[0],p[1]);else logAt(p[0],p[1],6,rnd(-.4,.4))});
  [[ -2,300],[12,318],[-14,330],[6,345],[-10,372],[10,388],[0,400]].forEach((p,i)=>{if(i%3===0)jelly(p[0],p[1]);else if(i%3===1)pallet(p[0],p[1]);else logAt(p[0],p[1],6,rnd(-.4,.4))});
  [[-12,60],[8,170],[-10,230]].forEach(p=>jelly(p[0],p[1]));
  const waves=[];const WAVE_AT=[300,330,360,390,420];let waveIdx=0;
  const waveMat=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.9,side:THREE.DoubleSide});
  const PROF=[[2.6,0,0],[1.8,.5,.1],[1.1,1.35,.25],[.55,2.3,.45],[-.1,3.05,.75],[-.85,3.3,1],[-1.45,2.95,1],[-1.6,2.35,.9],[-1.1,2.45,.55],[-.95,1.4,.2],[-1.6,0,0]];
  function spawnWave(z){const g=new THREE.Group(),NX=70,W=XW*2+14,pos=[],col=[],idx=[],c0=new THREE.Color(0x0c6a92),c1=new THREE.Color(0x45c8e0),c2=new THREE.Color(0xffffff);
    for(let i=0;i<=NX;i++){const x=-W/2+W*i/NX,k=1+.2*Math.sin(i*.55)+.1*Math.sin(i*1.7);PROF.forEach(([pz,py,f])=>{pos.push(x,py*k,pz*(1+.12*Math.sin(i*.9)));const c=f<.5?c0.clone().lerp(c1,f*2):c1.clone().lerp(c2,(f-.5)*2);col.push(c.r,c.g,c.b)})}
    const n=PROF.length;for(let i=0;i<NX;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;idx.push(a,b,a+1,b,b+1,a+1)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo,waveMat));const foam=[];for(let i=0;i<44;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:0xffffff,transparent:true,depthWrite:false}));sp.position.set(rnd(-W/2,W/2),3.2,rnd(-1.6,-.5));g.add(sp);foam.push({sp,x:sp.position.x,ph:rnd(0,1),sz:rnd(.6,1.7)})}
    g.position.set(0,-.2,-z);scene.add(g);waves.push({g,z,vz:-0,hit:false,under:false,life:0,foam,geo});sndWave()}

  /* ---- 바다 꾸미기 : 물거품 · 물고기 · 산호 · 돌고래 · 갈매기 · 섬 · 요트 ---- */
  const deco={caps:[],fish:[],weed:[],dol:[],gull:[],bub:[]};
  const capTex=canvasTex(128,32,g=>{for(let i=0;i<60;i++){const x=10+Math.random()*108,y=16+Math.sin(x*.07)*5+(Math.random()-.5)*8,r=1+Math.random()*3.5;g.fillStyle='rgba(255,255,255,'+(.25+Math.random()*.6)+')';g.beginPath();g.arc(x,y,r,0,6.3);g.fill()}});
  for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:capTex,transparent:true,depthWrite:false,opacity:0}));m.rotation.x=-Math.PI/2;scene.add(m);deco.caps.push({m,x:rnd(-45,45),z:rnd(-140,20),ph:rnd(0,1),w:rnd(2.5,6.5),sp:rnd(.18,.4)})}
  /* 해저 */
  {const sandTex=canvasTex(256,256,g=>{g.fillStyle='#b8a878';g.fillRect(0,0,256,256);for(let i=0;i<900;i++){g.fillStyle='rgba('+(Math.random()<.5?'90,80,50':'235,220,170')+',.35)';g.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*5,2)}});sandTex.wrapS=sandTex.wrapT=THREE.RepeatWrapping;sandTex.repeat.set(10,60);deep.material=M(0xffffff,{map:sandTex});deep.position.y=-6.5;
    const rockG=new THREE.DodecahedronGeometry(1,0),coneG=new THREE.ConeGeometry(.35,2,6),ballG=new THREE.SphereGeometry(.7,8,6),CC=[0xff6a8a,0xffa030,0xd060e0,0xff4a4a,0xffd040];
    for(let i=0;i<150;i++){const x=rnd(-30,30),z=-rnd(0,FIN+20),g=new THREE.Group();g.position.set(x,-6.4,z);scene.add(g);const kind=i%3;
      if(kind===0){const r=new THREE.Mesh(rockG,M(0x5a6a70));r.scale.set(rnd(.8,2.2),rnd(.6,1.4),rnd(.8,2.2));g.add(r)}
      else if(kind===1){const c=CC[i%5];for(let k=0;k<5;k++){const m=new THREE.Mesh(k%2?coneG:ballG,M(c,{emissive:c,emissiveIntensity:.25}));m.position.set(rnd(-.9,.9),rnd(.3,1),rnd(-.9,.9));m.rotation.z=rnd(-.4,.4);g.add(m)}}
      else{for(let k=0;k<3;k++){const st=new THREE.Group();st.position.set(rnd(-.8,.8),0,rnd(-.8,.8));g.add(st);const h=rnd(2.2,4.2),m=BX(.28,h,.06,M(0x2a9a5a,{emissive:0x0a4a2a}),0,h/2,0,st);deco.weed.push({st,ph:rnd(0,6)})}}}}
  /* 물고기 떼 */
  {const bodyG=new THREE.SphereGeometry(.3,8,6),tailG=new THREE.ConeGeometry(.22,.4,4),FC=[0xffb020,0x60e8ff,0xff6a6a,0xd8e8ff];
    for(let s2=0;s2<9;s2++){const g=new THREE.Group();scene.add(g);const mt=M(FC[s2%4],{emissive:FC[s2%4],emissiveIntensity:.4});const list=[];for(let i=0;i<11;i++){const f=new THREE.Group();const b=new THREE.Mesh(bodyG,mt);b.scale.set(1.7,.8,.6);f.add(b);const tl=new THREE.Mesh(tailG,mt);tl.rotation.z=-Math.PI/2;tl.position.x=-.62;f.add(tl);f.position.set(rnd(-2.5,2.5),rnd(-.6,.6),rnd(-2,2));g.add(f);list.push({f,y:f.position.y,ph:rnd(0,6)})}
      deco.fish.push({g,list,z:-rnd(0,150),x:rnd(-30,30),y:rnd(-2.6,-1.2),dir:s2%2?1:-1,sp:rnd(2,4.5)})}}
  /* 돌고래 */
  for(let i=0;i<4;i++){const g=new THREE.Group();scene.add(g);const skin=M(0x6a8ca8),belly=M(0xdce8f0);const b=SP(.6,skin,0,0,0,g);b.scale.set(2.3,.85,.85);const bl=SP(.5,belly,.1,-.16,0,g);bl.scale.set(2.2,.65,.8);const nose=CY(.08,.24,.7,skin,1.6,-.05,0,g,8);nose.rotation.z=-Math.PI/2;const fin=CY(0,.36,.8,skin,-.1,.65,0,g,4);fin.rotation.z=.6;const tail=BX(.45,.1,1.1,skin,-1.55,0,0,g);SP(.07,MB(0x101820),1.05,.14,.42,g);SP(.07,MB(0x101820),1.05,.14,-.42,g);
    deco.dol.push({g,side:i%2?1:-1,off:i*1.7,z:-20-i*30})}
  /* 갈매기 */
  for(let i=0;i<10;i++){const g=new THREE.Group();scene.add(g);const white=M(0xffffff,{emissive:0x555555});const b=SP(.22,white,0,0,0,g);b.scale.set(1,.8,2);const wl=new THREE.Group(),wr=new THREE.Group();g.add(wl,wr);BX(1.1,.05,.34,white,-.55,0,0,wl);BX(1.1,.05,.34,white,.55,0,0,wr);BX(.3,.06,.22,M(0x555a66),-1.2,0,0,wl);BX(.3,.06,.22,M(0x555a66),1.2,0,0,wr);
    deco.gull.push({g,wl,wr,cx:rnd(-26,26),z:-rnd(0,160),r:rnd(3,9),y:rnd(4.5,9),ph:rnd(0,6),sp:rnd(.4,.9)})}
  /* 코스 양옆 : 색색 레인 부표, 섬, 요트, 등대 */
  {const fg=new THREE.SphereGeometry(.38,8,6),fm=[M(0xff3a2a),M(0xffffff),M(0xffd23f)];for(let z=0;z<FIN;z+=4)for(const sd of[-1,1]){const m=new THREE.Mesh(fg,fm[(z/4)%3]);m.position.set(sd*(XW+1.4),.1,-z);scene.add(m);bobbers.push({g:m,ph:z*.4})}
    for(let i=0;i<8;i++){const sd=i%2?1:-1,g=new THREE.Group();g.position.set(sd*rnd(33,37),0,-30-i*62);scene.add(g);CY(5,6.4,1.4,M(0xeed8a0),0,.3,0,g,18);CY(3.4,4.6,1.2,M(0x4aa858),0,1.2,0,g,14);
      for(let k=0;k<3;k++){const palm=new THREE.Group();palm.position.set(rnd(-2.5,2.5),1.6,rnd(-2.5,2.5));palm.rotation.z=rnd(-.18,.18);g.add(palm);const h=rnd(3,5);CY(.16,.3,h,M(0x8a6436),0,h/2,0,palm,6);for(let l=0;l<6;l++){const lf=new THREE.Group();lf.position.y=h;lf.rotation.y=l*1.047;palm.add(lf);const b=BX(2.2,.07,.6,M(0x2e9a48),1,-.15,0,lf);b.rotation.z=-.35}}}
    for(let i=0;i<9;i++){const sd=i%2?-1:1,g=new THREE.Group();g.position.set(sd*rnd(28,31),0,-58-i*52);g.rotation.y=rnd(-.5,.5);scene.add(g);BX(1.8,.8,4.2,M(0xf4f4f8),0,.4,0,g);BX(1.84,.22,4.24,M([0xff3a2a,0x2a6ae8,0x22b070][i%3]),0,.62,0,g);CY(.08,.08,5,M(0x8a6a4a),0,3.2,0,g,6);
      const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.Float32BufferAttribute([0,1.1,0,0,5.5,0,0,1.1,-2.4, 0,1.1,.15,0,4.6,.15,0,1.1,1.9],3));tri.computeVertexNormals();g.add(new THREE.Mesh(tri,M([0xffffff,0xffe27a,0xff8a6a][i%3],{side:THREE.DoubleSide,emissive:0x333333})));bobbers.push({g,ph:i})}
    {const g=new THREE.Group();g.position.set(-36,0,-FIN-18);scene.add(g);CY(3.4,4.4,2,M(0x7a7e88),0,1,0,g,12);for(let k=0;k<5;k++)CY(1.5-k*.14,1.64-k*.14,2.2,M(k%2?0xff3a2a:0xf8f8f8),0,3+k*2.2,0,g,14);const l=glowS(0xfff0a0,7);l.position.y=14.4;g.add(l)}}
  for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),MB(0xdffaff,{transparent:true,opacity:.8}));m.visible=false;scene.add(m);deco.bub.push({m,life:0})}
  function animDeco(t){
    const cz=Math.round((P.z-60)/1.6)*1.6;water.position.z=cz;waterTex.offset.y=-t*.03-cz*20/WL;
    const pos=waterGeo.attributes.position,col=waterGeo.attributes.color;for(let i=0;i<pos.count;i++){const x=pos.getX(i),wz=cz-pos.getY(i),h=swell(x,wz,t);pos.setZ(i,h);const k=clamp(.82+h*1.6,.55,1.15);col.setXYZ(i,k*.92,k,k*1.02)}pos.needsUpdate=true;col.needsUpdate=true;waterGeo.computeVertexNormals();
    deco.caps.forEach(c=>{const u=(t*c.sp+c.ph)%1;if(c.z>P.z+22){c.z-=165;c.x=rnd(-45,45)}if(c.z<P.z-145)c.z+=165;c.m.position.set(c.x+u*1.5,swell(c.x,c.z,t)+.12,c.z+u*2.4);c.m.scale.set(c.w*(.6+u*.6),.9+u,1);c.m.material.opacity=Math.sin(u*Math.PI)*.8});
    deco.weed.forEach(w=>{w.st.rotation.z=Math.sin(t*1.5+w.ph)*.22});
    deco.fish.forEach(f=>{let x=((f.x+t*f.sp*f.dir+38)%76+76)%76-38;if(f.z>P.z+15)f.z-=150;if(f.z<P.z-135)f.z+=150;f.g.position.set(x,f.y,f.z);f.g.scale.x=f.dir;f.list.forEach(o=>{o.f.position.y=o.y+Math.sin(t*3+o.ph)*.18;o.f.rotation.y=Math.sin(t*9+o.ph)*.2})});
    deco.dol.forEach(d=>{if(d.z>P.z+10)d.z-=110;const u=((t+d.off)%5)/1.7,x=d.side*(17+Math.sin(d.off)*3),on=u<1;d.g.visible=on;if(on){const z=d.z-u*9;d.g.position.set(x,-.8+Math.sin(u*Math.PI)*3.4,z);d.g.rotation.set(0,Math.PI/2,Math.cos(u*Math.PI)*.9);if(!d.wet){d.wet=1;spray(x,.2,z,10,0xffffff,2.5);ripple(x,z,2)}}else if(d.wet){d.wet=0;spray(x,.2,d.z-9,10,0xffffff,2.5);ripple(x,d.z-9,2)}});
    deco.gull.forEach(q=>{if(q.z>P.z+12)q.z-=160;const a=t*q.sp+q.ph;q.g.position.set(q.cx+Math.cos(a)*q.r,q.y+Math.sin(t*1.3+q.ph)*.4,q.z+Math.sin(a)*q.r);q.g.rotation.y=-a;const f=Math.sin(t*7+q.ph)*.5;q.wl.rotation.z=-f;q.wr.rotation.z=f});
    jmods.forEach(j=>{const pu=Math.sin(t*3+j.ph);j.bell.scale.set(1-pu*.1,1+pu*.16,1-pu*.1);j.tent.forEach(o=>{const sw=Math.sin(t*3.4-o.j*.8+o.k+j.ph)*.07*o.j,r=.6-o.j*.03+sw;o.m.position.set(Math.cos(o.a)*r,-.12-o.j*.27,Math.sin(o.a)*r)})});
    waves.forEach(w=>{w.g.scale.y=1+Math.sin(t*5+w.z*.1)*.06;w.foam.forEach(f=>{const u=(t*1.6+f.ph)%1;f.sp.position.set(f.x,3.35-u*u*2.6,-1-u*1.5);f.sp.scale.setScalar(f.sz*(.5+u));f.sp.material.opacity=(1-u)*.95})});
    for(const b of deco.bub){if(b.life<=0){if(P.uw&&Math.random()<.25){b.life=rnd(.4,.9);b.m.position.set(P.x+rnd(-.5,.5),P.sink,P.z+rnd(-.2,1.4));b.m.scale.setScalar(rnd(.6,1.7))}else{b.m.visible=false;continue}}b.life-=1/60;b.m.visible=true;b.m.position.y+=.035;b.m.position.z+=.02}}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(34,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'수영선수·경기',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x2a7aff),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);const meTilt=new THREE.Group();meRoot.add(meTilt);meTilt.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=2.3/PH;me.g.scale.multiplyScalar(SC);me.g.position.z=-PH*SC*.5;meTilt.rotation.x=1.4;
  if(!me.costume){BX(PH*.36*SC,PH*.2*SC,PH*.22*SC,M(0x1a5cff),0,PH*SC*.5,0,me.g);const cap=SP(PH*SC*.12,M(0xff3a2a),0,PH*SC*.97,0,me.g);cap.scale.set(1.05,.8,1.05)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const wakeG=new THREE.Group();scene.add(wakeG);
  const ringGeo=new THREE.RingGeometry(.4,.55,24);const wakes=[];
  function ripple(x,z,sz,col){const m=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:col||0xffffff,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.23,z);m.scale.setScalar(sz||1);scene.add(m);wakes.push({m,life:.9,gr:3})}
  const fxGeo=new THREE.SphereGeometry(.12,6,5);const fx=[];
  function spray(x,y,z,n,col,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(fxGeo,new THREE.MeshBasicMaterial({color:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(2,6),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1)})}}
  function swimmer(cap,suit){const g=new THREE.Group();const body=BX(.8,.45,1.9,M(suit),0,0,0,g);BX(.7,.3,.6,M(0xe0b090),0,.05,.85,g);SP(.34,M(cap),0,.2,-.95,g);const a0=new THREE.Group(),a1=new THREE.Group();a0.position.set(-.55,.1,-.6);a1.position.set(.55,.1,-.6);g.add(a0,a1);BX(.22,.2,1.2,M(0xe0b090),0,0,-.55,a0);BX(.22,.2,1.2,M(0xe0b090),0,0,-.55,a1);g.a0=a0;g.a1=a1;return g}
  /* 라이벌 */
  const RV=[{cap:0xffd23f,suit:0x222222,x:-9,base:6.55,name:'노랑'},{cap:0x44d07a,suit:0x1a3a2a,x:-3,base:6.75,name:'초록'},{cap:0xb06aff,suit:0x2a1a44,x:3,base:6.65,name:'보라'},{cap:0xffffff,suit:0x333a46,x:9,base:6.85,name:'하양'}].map(r=>{r.g=swimmer(r.cap,r.suit);r.g.position.set(r.x,0,0);scene.add(r.g);r.z=0;r.vz=0;r.stun=0;r.fin=false;r.finT=0;r.ph=rnd(0,6);r.under=0;return r});

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const uw=document.createElement('div');uw.className='uw';wrap.appendChild(uw);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const o2=document.createElement('div');o2.className='o2';wrap.appendChild(o2);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const prog=document.createElement('div');prog.className='prog';wrap.appendChild(prog);
  GATES.forEach(g=>{const u=document.createElement('u');u.style.left=(g.z/FIN*100)+'%';prog.appendChild(u)});
  const pdot=document.createElement('i');pdot.style.background='#2a7aff';prog.appendChild(pdot);
  const rdots=RV.map(r=>{const i=document.createElement('i');i.style.background='#'+('000000'+r.cap.toString(16)).slice(-6);i.style.width=i.style.height='12px';i.style.top='-1px';i.style.marginLeft='-6px';prog.appendChild(i);return i});
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.6};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:54;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:0,vx:0,vz:0,hx:0,hz:-1,uw:false,o2:1,t:0,dive:0,stun:0,cool:0,gate:0,drag:0,fl:0,sink:0,bump:0};
  let state='ready',raceT=0,clock=0,hits=0,oxy=0,miss=0,losses=0,shake=0,fadeDmg=0,slow=0,count=0,placed=0,end=null,camX=0,camY=9,sprayT=0,uwT=0;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const fails=()=>hits+oxy+miss+losses*2;

  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0;else if(c==='KeyK'){e.preventDefault();kup()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🤿<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});kb.addEventListener('pointerup',()=>kup());kb.addEventListener('pointercancel',()=>kup());
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  function kdown(){if(state!=='race')return;if(P.stun>0||P.cool>0||P.uw)return;if(P.o2<.12)return;P.uw=true;P.dive=0;sndDive();spray(P.x,.3,P.z,10,0xffffff,3);ripple(P.x,P.z,1.6)}
  function kup(){if(P.uw)surface(false)}
  function surface(forced){if(!P.uw)return;P.uw=false;P.cool=forced?0:.28;if(!forced){sndGasp();spray(P.x,.3,P.z,12,0xffffff,3);ripple(P.x,P.z,1.8);if(P.o2<.45)say('하아—!',.8)}}

  /* ---- 흐름 ---- */
  function resetRace(){P.x=0;P.z=0;P.vx=P.vz=0;P.hx=0;P.hz=-1;P.uw=false;P.o2=1;P.stun=0;P.cool=0;P.gate=0;P.dive=0;P.sink=0;P.bump=0;placed=0;raceT=0;waveIdx=0;
    waves.forEach(w=>{scene.remove(w.g);w.geo.dispose()});waves.length=0;RV.forEach((r,i)=>{r.z=0;r.vz=0;r.stun=0;r.fin=false;r.finT=0;r.x=[-9,-3,3,9][i]});
    count=3.2;state='count';say('🏊 출발 준비!',1.5)}
  function startGame(){hits=oxy=miss=losses=0;clock=0;resetRace()}
  function hit(why,push){if(P.stun>0)return;P.stun=1.15;hits++;P.vz*=.1;P.vx*=.1;P.z=Math.min(2,P.z+(push||3));P.uw=false;P.cool=.3;shake=.4;fadeDmg=.5;sndHit();spray(P.x,.5,P.z,14,0xffffff,4);shout(why,1.2)}
  function oxyOut(){if(P.stun>0)return;oxy++;P.stun=1.4;P.uw=false;P.cool=.3;P.vx*=.2;P.vz*=.2;fadeDmg=.6;sndGasp();shout('😵 산소 고갈!',1.3)}
  function finishRace(){
    if(state!=='race')return;const place=1+RV.filter(r=>r.fin).length;placed=place;
    if(place===1)return win();
    state='over2';losses++;sndLose();shout(place+'위… 😵',2.4);fadeDmg=.4;
    setTimeout(()=>overlay(`<h2>🥈 ${place}위로 골인</h2><p>금메달은 1위만! 해류를 타고, 잠영 리듬으로 라이벌을 추월해라.</p><p class="keys">패배 ${losses}번 — 다시 출발</p>`,'▶ 다시 출발',()=>{resetRace()}),1400)}
  function win(){
    if(state==='over')return;state='over';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,hits,oxy,miss,losses,fails:f,time:Math.round(clock)}};sndWin();sndBell();shout('🥇 금메달!',4);spray(P.x,2,P.z,40,0xffd23f,6);
    setTimeout(()=>overlay(`<h2>🥇 1위 골인! 금메달</h2><p>오픈워터 마라톤을 가장 먼저 완주했다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (충돌 ${hits} · 산소 ${oxy} · 부표 ${miss}${losses?` · 패배 ${losses}번`:''}) · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),1600)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function inCur(x,z){const zz=-z;for(const c of CUR)if(zz>=c.z0&&zz<=c.z1&&Math.abs(x-c.x)<=c.w/2)return c.t;return null}
  function stepPlayer(dt){
    const [ix,iz,L]=inDir();P.t+=dt;P.stun=Math.max(0,P.stun-dt);P.cool=Math.max(0,P.cool-dt);
    let top=P.uw?7.4:7.2,acc=P.uw?7:9;
    if(P.uw){P.dive+=dt;if(P.dive<.5){top=7.4+ (1-P.dive/.5)*7.0;acc=22}}
    if(P.stun>0){top*=.18;acc=4}
    const cur=inCur(P.x,P.z);let cx=0,cz=0;
    if(cur==='f'){cz=-9;if(!P.fl){P.fl=1;say('🌊 순류! 올라타라',1)}}else if(cur==='r'){cz=P.uw?4.5:10;if(P.fl!==2){P.fl=2;say(P.uw?'역조… 잠영이 덜 밀린다':'⚠ 역조! 밀려난다',1.1)}}else P.fl=0;
    /* 드래프팅 */
    let dr=1;if(!P.uw){for(const r of RV){const d=P.z-r.z;if(d>0&&d<5.5&&Math.abs(P.x-r.g.position.x)<1.8){dr=1.22;if(!P.drf){P.drf=1;say('드래프팅!',.8)}}}}else P.drf=0;
    if(dr===1)P.drf=0;
    const tx=ix*top*dr,tz=iz*top*dr;
    const ax=clamp(tx-P.vx,-acc*dt,acc*dt),az=clamp(tz-P.vz,-acc*dt,acc*dt);P.vx+=ax;P.vz+=az;
    P.vx*=1-Math.min(.5,dt*.35);P.vz*=1-Math.min(.5,dt*.35);
    P.x=clamp(P.x+(P.vx+cx)*dt,-XW,XW);P.z=P.z+(P.vz+cz)*dt;
    if(P.z>2)P.z=2;
    if(hyp(P.vx,P.vz)>.8){P.hx+=(P.vx-P.hx*hyp(P.vx,P.vz))*dt*.0;const l=hyp(P.vx,P.vz);P.hx=P.vx/l;P.hz=P.vz/l}else{P.hx*=.99;P.hz=-1}
    /* 산소 */
    if(P.uw){P.o2-=dt/4.4;if(Math.random()<dt*6)ripple(P.x+rnd(-.5,.5),P.z+rnd(-.5,.5),.4,0xbfefff);if(P.o2<=0){P.o2=0;P.uw=false;oxyOut()}}else{P.o2=Math.min(1,P.o2+dt/(P.stun>0?3:1.6))}
    /* 부표 게이트 */
    const g=GATES[P.gate];
    if(g&&-P.z>=g.z){if(Math.abs(P.x-g.x)<=GW){P.gate++;sndBuoy();say('✅ 부표 '+P.gate+'/'+GATES.length+' 통과',1.1);spray(g.x,2,-g.z,8,0xffe27a,3)}else{miss++;P.z=-(g.z-14);P.vz=P.vx=0;P.stun=.9;P.uw=false;sndHit();fadeDmg=.4;shout('⚠ 부표를 놓쳤다! 되돌아가라',1.4)}}
    /* 장애물 */
    if(!P.uw&&P.stun<=0){for(const o of OB){const ox=o.x,oz=o.z;if(o.k==='log'){const dx=P.x-ox,dz=(-P.z)-oz;const c=Math.cos(o.ang),s=Math.sin(o.ang);const lx=dx*c-dz*s,lz=dx*s+dz*c;if(Math.abs(lx)<o.hl+.5&&Math.abs(lz)<.9){hit('🪵 유목 충돌!');break}}
        else if(hyp(P.x-o.x,-P.z-o.z)<o.r+.5){hit(o.k==='jel'?'⚡ 해파리!':'🛟 부유물 충돌!');break}}}
    /* 파도 벽 */
    for(const w of waves){if(w.hit)continue;if(Math.abs(-P.z-w.z)<2.2){w.hit=true;if(P.uw){shout('🌊 잠영으로 통과!',1);spray(P.x,2,P.z,10,0xbfefff,3);slow=.25}else if(P.stun<=0){hit('🌊 파도에 휩쓸렸다!',6)}}}
    /* 라이벌 몸싸움 */
    if(!P.uw)for(const r of RV){const dx=P.x-r.g.position.x,dz=P.z-r.z;if(Math.abs(dx)<1.2&&Math.abs(dz)<1.7){P.x+=Math.sign(dx||1)*.08;r.g.position.x-=Math.sign(dx||1)*.08;P.vz*=.992}}
    /* 결승 */
    if(-P.z>=FIN)finishRace();
  }
  function stepRivals(dt){
    const pp=-P.z;
    RV.forEach((r,i)=>{
      if(r.fin)return;r.stun=Math.max(0,r.stun-dt);r.ph+=dt;
      const rp=-r.z;let v=r.base+Math.sin(r.ph*(1.3+i*.2))*.55;
      const bonus=clamp((pp-rp)/180,-.06,.12);v*=1+bonus;
      const cur=inCur(r.g.position.x,r.z);if(cur==='f')v+=3.5;else if(cur==='r')v-=3.2;
      /* 가끔 장애물/파도에 걸려 헤맨다 */
      if(r.stun>0)v*=.25;
      else{for(const o of OB){if(Math.abs(o.z+r.z)<1.2&&Math.abs(r.g.position.x-o.x)<(o.hl||o.r)&&Math.random()<.01*(60*dt)&&r.stun<=0){if(Math.random()<.45){r.stun=1.1}break}}}
      /* 코너 : 다음 게이트로 몰린다 */
      const gt=GATES.find(g=>g.z>rp-5)||{x:0};let tx=r.x;if(gt&&rp<(gt.z)&&gt.z-rp<60)tx=gt.x+(i-1.5)*2.2;const dx=tx-r.g.position.x;r.g.position.x+=clamp(dx,-3.2*dt,3.2*dt);
      r.z-=v*dt;r.vz=v;
      if(Math.random()<dt*2.5)ripple(r.g.position.x,r.z+1,.5);
      if(-r.z>=FIN){r.fin=true;r.finT=clock}
    })}
  function step(dt0){
    const dt=dt0*(slow>0?.5:1);slow=Math.max(0,slow-dt0);shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='race';P.cn=0;shout('🏁 출발!',1);sndBell();say('붉은 부표 게이트를 순서대로! K = 잠영',2.4)}}
    if(state==='race'||state==='over2'){clock+=dt0;raceT+=dt0}
    if(state==='race'){stepPlayer(dt);stepRivals(dt);
      WAVE_AT.forEach((zz,i)=>{if(waveIdx===i&&-P.z>=zz-0){spawnWave(-P.z+55);waveIdx++}});
      waves.forEach(w=>{w.z-=18*dt;w.g.position.z=-w.z});
      if(-P.z>=WAVE_AT[0]&&waves.length&&Math.random()<dt*.0){}
    }else if(state==='over'){P.vz=0}
    for(let i=waves.length-1;i>=0;i--){if(waves[i].z<-P.z-40){scene.remove(waves[i].g);waves[i].geo.dispose();waves.splice(i,1)}}
    for(let i=wakes.length-1;i>=0;i--){const w=wakes[i];w.life-=dt0;w.m.scale.addScalar(dt0*w.gr);w.m.material.opacity=Math.max(0,w.life*.75);if(w.life<=0){scene.remove(w.m);w.m.material.dispose();wakes.splice(i,1)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=14*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    if(state==='race'&&!P.uw&&hyp(P.vx,P.vz)>3&&Math.random()<dt0*(8+hyp(P.vx,P.vz))){spray(P.x+rnd(-.4,.4),.3,P.z-.5,1,0xffffff,1.2);}
    if(state==='race'&&Math.random()<dt0*(P.uw?3:6)&&hyp(P.vx,P.vz)>2)ripple(P.x,P.z+1.2,P.uw?.5:.8)
  }
  /* ---- 그리기 ---- */
  const v3=new THREE.Vector3();
  function draw(){
    const t=performance.now()/1000;
    waterTex.offset.x=Math.sin(t*.2)*.02;animDeco(t);
    CUR.forEach(c=>{c.tx.offset.y+=(c.t==='f'?1:-1)*.012});
    bobbers.forEach(b=>{b.g.position.y=Math.sin(t*1.6+b.ph)*.15;b.g.rotation.z=Math.sin(t*1.2+b.ph)*.06});
    OB.forEach(o=>{if(o.k==='jel'){o.g.position.set(o.bx+Math.sin(t*.7+o.ph)*1.4,.15+Math.sin(t*2+o.ph)*.12,-o.z);o.x=o.g.position.x;o.g.scale.y=1+Math.sin(t*3+o.ph)*.12}else if(o.k==='log'){o.g.position.y=Math.sin(t*1.5+o.x)*.1;o.g.rotation.x=Math.sin(t*1.1+o.z)*.05}else{o.g.position.y=Math.sin(t*1.3+o.z)*.12}});
    if(scene.__fin&&scene.__fin.tape)scene.__fin.tape.visible=!(state==='over'&&placed===1);
    /* 나 */
    const sink=P.uw?-1.05:0,bob=P.uw?Math.sin(t*3)*.05:Math.sin(t*3)*.08;P.sink+=(sink-P.sink)*Math.min(1,.2);
    meRoot.position.set(P.x,P.sink+bob+(P.stun>0?Math.sin(t*20)*.08:0),P.z);
    const hd=Math.atan2(P.hx,-P.hz);meRoot.rotation.y=(Math.PI+Math.atan2(P.hx,P.hz))*1;meRoot.rotation.y=Math.atan2(P.hx,P.hz);
    meTilt.rotation.x=P.stun>0?1.0+Math.sin(t*14)*.15:(P.uw?1.5:1.38);
    const sp=hyp(P.vx,P.vz);const ph=t*(P.stun>0?9:P.uw?3.6:3.2+sp*.12);pose(me,'swim',ph);
    /* 라이벌 */
    RV.forEach((r,i)=>{r.g.position.z=r.z;r.g.position.y=Math.sin(t*2+i)*.06-.05;r.g.rotation.y=Math.PI;const sw=Math.sin(t*(7+i*.4)+i*2);r.g.a0.rotation.x=sw*1.0;r.g.a1.rotation.x=-sw*1.0;r.g.rotation.z=Math.sin(t*3+i)*.08;r.g.visible=true});
    /* 산소 링 */
    {const on=P.uw||P.o2<.97;o2.classList.toggle('on',on);o2.classList.toggle('low',P.o2<.3);o2.style.setProperty('--p',(P.o2*100)+'%');v3.set(P.x,1.6,P.z).project(cam);const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;o2.style.left=((v3.x*.5+.5)*w)+'px';o2.style.top=((-v3.y*.5+.5)*h)+'px'}
    uw.classList.toggle('on',P.uw);
    /* 수중 필터 : 배경·안개 전환 */
    const k=P.uw?1:0;uwT+=(k-uwT)*.15;scene.background.copy(SKY).lerp(DEEP,uwT);scene.fog.color.copy(new THREE.Color(0xbfe4f2).lerp(new THREE.Color(0x0e8a8a),uwT));scene.fog.near=60-uwT*50;scene.fog.far=190-uwT*110;
    waterMat.opacity=.76-uwT*.14;
    /* HUD */
    const rank=1+RV.filter(r=>r.fin||r.z<P.z).length;
    hpE.textContent='🏊 '+rank+'위 / 5';rtE.textContent='🔴 '+P.gate+'/'+GATES.length;
    midE.innerHTML=`<span>오픈워터 마라톤</span><small>${state==='count'?'출발 준비':Math.max(0,Math.round(FIN+P.z))+'m 남음'} · ${P.uw?'잠영 중':'수면 유영'}</small>`;
    let pr='';if(state==='race'){const nxt=OB.find(o=>-P.z<o.z&&o.z-(-P.z)<14&&Math.abs(o.x-P.x)<(o.hl||o.r)+2);if(P.stun>0)pr='허우적… 잠시 스턴';else if(waves.length&&waves.some(w=>w.z-(-P.z)<14&&w.z>(-P.z)-2))pr='🌊 파도 벽! 지금 K = 잠영';else if(nxt&&!P.uw)pr='⚠ 장애물 앞 — K 잠영으로 아래 통과';else if(P.uw&&P.o2<.4)pr='산소 부족! K를 떼서 올라와라'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',!!pr&&pr[0]!=='허');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;
    pdot.style.left=clamp(-P.z/FIN,0,1)*100+'%';rdots.forEach((d,i)=>d.style.left=clamp(-RV[i].z/FIN,0,1)*100+'%');
    /* 카메라 */
    {const tx=P.x*.55,ty=P.uw?4.2:9.2,tz=P.z+14;camX+=(tx-camX)*.1;camY+=(ty-camY)*.1;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}
      cam.position.set(camX+sx,camY+sy,tz);cam.lookAt(P.x*.85,0,P.z-11)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[수영선수 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__swDbg={P,RV,keys,step:dt=>step(dt),draw,kdown,kup,startGame,tp:z=>{P.z=-z},cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get hits(){return hits},get gate(){return P.gate},get fails(){return fails()},get losses(){return losses},OB,waves};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd6ef"/><stop offset=".42" stop-color="#cfeefb"/><stop offset=".43" stop-color="#1a9bb8"/><stop offset="1" stop-color="#0a4f66"/></linearGradient><radialGradient id="sgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#sg1)"/><circle cx="640" cy="90" r="46" fill="#fff4c8" opacity=".9"/><g stroke="#fff" stroke-width="3" fill="none" opacity=".55"><path d="M20 300 Q80 280 140 300 T260 300 T380 300 T500 300 T620 300 T780 300"/><path d="M0 380 Q70 358 140 380 T280 380 T420 380 T560 380 T700 380 T840 380"/><path d="M0 470 Q90 446 180 470 T360 470 T540 470 T720 470"/></g>
<g><circle cx="190" cy="330" r="20" fill="#ff3a2a"/><rect x="180" y="330" width="20" height="40" fill="#ff3a2a"/><circle cx="610" cy="340" r="20" fill="#ff3a2a"/><rect x="600" y="340" width="20" height="40" fill="#ff3a2a"/><rect x="190" y="342" width="420" height="4" fill="#ffe27a" opacity=".5"/></g>
<g><ellipse cx="400" cy="430" rx="70" ry="14" fill="#08323f" opacity=".5"/><ellipse cx="400" cy="402" rx="62" ry="22" fill="#e0b090"/><circle cx="352" cy="396" r="20" fill="#ff3a2a"/><rect x="380" y="392" width="56" height="20" fill="#1a5cff"/><path d="M330 394 Q290 360 270 392" stroke="#e0b090" stroke-width="16" fill="none" stroke-linecap="round"/></g>
<g fill="#fff" opacity=".8"><circle cx="300" cy="410" r="6"/><circle cx="276" cy="424" r="4"/><circle cx="480" cy="392" r="5"/></g><rect width="800" height="600" fill="url(#sgv)"/></svg></div><div class="ic" style="--a:#2ab8ff;--b:#9ff0ff"><div class="ihd"><span class="tag">OPEN WATER · 잠영 레이스</span><h2>🏊 수영선수 게임</h2></div><p class="lead">거친 바다 <b>오픈워터 마라톤</b>! 붉은 부표 <b>6개 게이트</b>를 순서대로 지나 결승 아치에 <b>1위</b>로 들어와라.</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> — 물에 떠서 헤엄친다(관성). <b>파란 순류</b>를 타면 폭발적으로 빨라지고 <b>붉은 역조</b>에선 밀려난다</span></li><li><i>2</i><span><b>K 길게</b> = 잠영. 처음 0.5초는 <b>돌핀 킥 가속</b>! 유목·부유물·해파리·<b>파도 벽</b>은 수면 위에서 부딪히면 스턴 — <b>아래로 통과</b></span></li><li><i>3</i><span>잠영 중엔 <b>산소 링</b>이 줄어든다. 바닥나기 전에 <b>K를 떼서</b> 올라와 숨을 쉬어라</span></li><li><i>4</i><span><b>라이벌 뒤</b>에 붙으면 드래프팅 가속. 부표 코너에서 잠영으로 라이벌 아래를 파고들어 인코스 추월!</span></li><li class="w"><i>!</i><span>충돌·산소 고갈·부표 놓침은 모두 실수. 2위 이하면 다시 출발한다</span></li></ul></div>`,'▶ 출발대로',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_swim={title:'수영선수 게임',run};
})();
