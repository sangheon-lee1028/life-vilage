/* ===== 🚓 경찰관 게임 — 심야 도심 골목 추격 & 호송차 수감 (직업별 미니게임 · 경찰관 3→4단계) =====
 * 3D 게임(위에서 내려다보는 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 경찰 모자와 조끼를 입고 뛴다.
 * 조작: W A S D 이동 · Space 파쿠르 점프(상자·차량·쓰러진 장애물, 보닛 위에도 올라설 수 있다) · K 제압(태클+수갑) / 호송차 앞에서 수감 (폰: 조이스틱 + 점프 · 제압 버튼)
 *   · 범인은 경찰관을 보면 경보를 울리고 달아난다. 상자를 쓰러뜨려 길을 막고 낮은 장애물은 뛰어넘는다. 막다른 골목이 약점이다.
 *   · 등 뒤 가까이 붙어 K를 누르면 몸을 날려 제압하고 수갑을 채운다. 수갑 찬 범인은 뒤따라오지만 버티며 속도를 늦춘다.
 *   · 골목 입구(왼쪽)의 호송차 뒤 철창 앞에서 K를 누르면 가둔다. 연행 중에는 공범이 달려드니 점프로 피하거나 먼저 제압한다.
 * 도주범 5명을 모두 호송차에 가두면 성공. 체력 ❤️ 5가 바닥나면 실패. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 체력 ×100 + 빠를수록 최대 +300. 등급 S 1650 · A 1400 · B 1150 · C 그 밑 */
(function(){
const GRADES=[['S',1650],['A',1400],['B',1150],['C',0]];
const T=2,COLS=40,ROWS=26,HP=5,NC=5;
const CSS=`#mgPol{position:absolute;inset:0;background:#07060f;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPol canvas.main{display:block;width:100%;height:100%}
#mgPol .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPol .hud b{font-size:20px;white-space:nowrap}
#mgPol .hud .mid{text-align:center;font-size:17px}
#mgPol .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPol .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPol .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPol .bar.f i{background:#7ed957}


#mgPol .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPol .msg.on{opacity:1}
#mgPol .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPol .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPol .ov{--a:#4a8cff;--b:#ff7a8a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPol .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPol .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPol .ov b{font-weight:800;color:#fff3b0}
#mgPol .ov .keys{font-size:15px;color:#ffe9a8}
#mgPol .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPol .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPol .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPol .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPol .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPol .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPol .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPol .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPol .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPol .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPol .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPol .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPol .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:polbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes polbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPol .ov{padding:20px 16px 44px}#mgPol .ic{gap:10px;padding:26px 22px 22px}#mgPol .ic h2{font-size:34px}#mgPol .ic p.lead{font-size:18px;line-height:1.4}#mgPol .ic ul.rl{gap:6px}#mgPol .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPol .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPol .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPol .ic h2{font-size:36px}#mgPol .ic ul.rl li{font-size:16px}}
#mgPol .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPol .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPol .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPol .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPol .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPol .bar{height:5px;margin-top:2px}#mgPol .hud b{font-size:16px}}
@media (pointer:coarse){#mgPol .stick{display:block}#mgPol .btn{display:flex}}







#mgPol canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgPol .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPol .radio.on{opacity:1}
#mgPol .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgPol .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:polhot .5s infinite alternate}
@keyframes polhot{to{transform:translateX(-50%) scale(1.06)}}
#mgPol .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgPol .radio{top:36px;font-size:11.5px}#mgPol canvas.map{top:34px;width:90px;height:58px}#mgPol .hud b{font-size:16px}}
`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function iconTex(txt,bg){return canvasTex(96,96,(g,w,h)=>{g.fillStyle=bg;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.font='bold 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(txt,48,52)})}
function signTex(txt,col){return canvasTex(256,96,(g,w,h)=>{g.fillStyle='#0a0810';g.fillRect(0,0,w,h);g.strokeStyle=col;g.lineWidth=7;g.shadowColor=col;g.shadowBlur=14;g.strokeRect(10,10,w-20,h-20);g.fillStyle=col;g.font='bold 48px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+3)})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPolCss')){const s=document.createElement('style');s.id='mgPolCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPol';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x07060f);scene.fog=new THREE.Fog(0x07060f,34,78);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0x8494d4,0x3a3048,1.18));
  const moon=new THREE.DirectionalLight(0xaab8f0,.5);moon.position.set(-10,30,8);scene.add(moon);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* 소리 */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,thump){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.value=f0;f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);
    if(thump){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(thump,t);o.frequency.exponentialRampToValueAtTime(34,t+dur*.8);og.gain.setValueAtTime(vol*.95,t);og.gain.exponentialRampToValueAtTime(.001,t+dur*.85);o.connect(og);og.connect(a.destination);o.start(t);o.stop(t+dur)}}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  const sndCuff=()=>{tone(2400,1800,.05,'square',.14);setTimeout(()=>tone(3000,2200,.05,'square',.14),70);setTimeout(()=>noise(.08,5000,2,'highpass',.12),110)},
    sndClang=()=>{noise(.5,300,.9,'lowpass',.7,90);tone(180,120,.35,'square',.14);setTimeout(()=>tone(520,260,.25,'triangle',.12),40)},
    sndTackle=()=>noise(.25,400,.6,'lowpass',.55,120),sndHit=()=>noise(.3,300,.5,'lowpass',.6,70),sndJump=()=>tone(260,520,.12,'triangle',.1),
    sndCrate=()=>noise(.3,700,.6,'lowpass',.35,110),sndWarn=()=>{tone(1100,1100,.07,'square',.1);setTimeout(()=>tone(1100,1100,.07,'square',.1),110)},
    sndRadio=()=>{noise(.18,2600,1.2,'bandpass',.1);tone(1400,1000,.08,'square',.05)},
    sndWhistle=()=>{tone(2600,3100,.25,'sine',.1)},
    sndAlarm=()=>{tone(900,1300,.2,'square',.07);setTimeout(()=>tone(900,1300,.2,'square',.07),260)},
    sndWin=()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,f,.25,'triangle',.18),i*140))};
  let stepSnd=0;const sndStep=()=>{noise(.05,900,1,'bandpass',.06)};

  /* ---- 지도 ---- */
  const N=COLS*ROWS,I=(c,r)=>r*COLS+c;
  const kind=new Uint8Array(N).fill(2),oh=new Float32Array(N);/* 0 길 · 1 장애물 · 2 벽 */
  const carve=(c0,r0,c1,r1)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)kind[I(c,r)]=0};
  carve(1,11,38,14);
  for(const c of [6,18,31])carve(c,1,c+2,24);
  carve(1,4,38,5);carve(1,20,38,21);
  carve(12,6,13,10);carve(25,15,26,19);carve(37,6,38,10);carve(2,15,3,19);carve(14,16,15,19);
  /* 장애물 [c,r,cw,rh,높이,종류] */
  const OBS=[[9,11,3,1,1.1,'car'],[14,14,3,1,1.1,'car'],[22,11,3,1,1.1,'car'],[27,14,3,1,1.1,'car'],[35,11,2,1,1.1,'car'],[11,13,1,1,.9,'crate'],[16,12,1,1,.9,'crate'],[24,13,1,1,.9,'crate'],[29,12,1,1,1.4,'dump'],[34,13,1,1,.9,'crate'],
   [7,7,1,1,.9,'crate'],[19,8,1,1,1.4,'dump'],[32,7,1,1,.9,'crate'],[7,17,1,1,.9,'crate'],[19,16,1,1,.8,'barrel'],[32,17,1,1,1.4,'dump'],[19,22,1,1,.9,'crate'],[8,22,1,1,.8,'barrel'],[32,22,1,1,.9,'crate'],
   [10,4,1,2,.9,'crate'],[25,4,1,2,1.4,'dump'],[14,20,1,2,.9,'crate'],[28,21,1,1,.8,'barrel'],[12,8,1,1,.9,'crate'],[26,17,1,1,.9,'crate'],[37,8,1,1,.8,'barrel'],[3,17,1,1,.9,'crate'],[15,18,1,1,1.4,'dump']];
  for(const o of OBS)for(let r=o[1];r<o[1]+o[3];r++)for(let c=o[0];c<o[0]+o[2];c++){const i=I(c,r);if(kind[i]===0){kind[i]=1;oh[i]=o[4]}}
  /* 호송차 자리 */
  for(let r=12;r<=13;r++)for(let c=1;c<=3;c++){kind[I(c,r)]=2}
  const wx=c=>(c+.5)*T,wz=r=>(r+.5)*T,tc=x=>Math.floor(x/T),tr=z=>Math.floor(z/T);
  const VAN={x:wx(1)+T*1.5,z:wz(12)+T*.5,dx:T*4.6,dz:T*13};
  const gh=(x,z)=>{const c=tc(x),r=tr(z);if(c<0||r<0||c>=COLS||r>=ROWS)return 0;return kind[I(c,r)]===1?oh[I(c,r)]:0};
  /* 바닥 (젖은 아스팔트) */
  const PX=32,fc=document.createElement('canvas');fc.width=COLS*PX;fc.height=ROWS*PX;const fg=fc.getContext('2d');
  {fg.fillStyle='#252a38';fg.fillRect(0,0,fc.width,fc.height);
   for(let i=0;i<9000;i++){fg.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'80,86,110'},${Math.random()*.12})`;fg.fillRect(Math.random()*fc.width,Math.random()*fc.height,1+Math.random()*3,1+Math.random()*3)}
   for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(kind[I(c,r)]===2){fg.fillStyle='#07060b';fg.fillRect(c*PX,r*PX,PX,PX)}
   /* 인도 · 연석 */
   for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(kind[I(c,r)]!==2){const w=(dc,dr)=>c+dc<0||r+dr<0||c+dc>=COLS||r+dr>=ROWS||kind[I(c+dc,r+dr)]===2;fg.fillStyle='rgba(120,126,150,.2)';if(w(-1,0))fg.fillRect(c*PX,r*PX,5,PX);if(w(1,0))fg.fillRect(c*PX+PX-5,r*PX,5,PX);if(w(0,-1))fg.fillRect(c*PX,r*PX,PX,5);if(w(0,1))fg.fillRect(c*PX,r*PX+PX-5,PX,5)}
   /* 차선 · 횡단보도 */
   fg.fillStyle='rgba(230,200,80,.75)';for(let c=3;c<COLS-1;c+=2)fg.fillRect(c*PX+6,(12.5+.5)*PX-2,PX-12,4);
   fg.fillStyle='rgba(220,220,230,.55)';for(const cx of [5,17,30])for(let k=0;k<7;k++)fg.fillRect((cx+.1)*PX,11*PX+k*PX*.58+4,PX*.8,PX*.3);
   for(const cc of [7,19,32])for(let r=1;r<24;r+=2){fg.fillStyle='rgba(230,200,80,.35)';fg.fillRect((cc+.5)*PX-2,r*PX+6,4,PX-12)}
   /* 물웅덩이 + 네온 반사 */
   const refl=['255,60,150','60,200,255','255,70,60','80,120,255','255,180,60'];
   for(let i=0;i<70;i++){const x=Math.random()*fc.width,y=Math.random()*fc.height,c=tc(x/PX*T),r=tr(y/PX*T);if(kind[I(clamp(c,0,COLS-1),clamp(r,0,ROWS-1))]===2)continue;const rc=refl[i%5];
     fg.fillStyle='rgba(40,50,80,.55)';fg.beginPath();fg.ellipse(x,y,18+Math.random()*34,9+Math.random()*16,Math.random()*.4,0,7);fg.fill();
     const gr=fg.createLinearGradient(x,y-26,x,y+26);gr.addColorStop(0,`rgba(${rc},0)`);gr.addColorStop(.5,`rgba(${rc},.38)`);gr.addColorStop(1,`rgba(${rc},0)`);fg.fillStyle=gr;fg.fillRect(x-6,y-26,12,52)}
   for(let i=0;i<10;i++){const x=Math.random()*fc.width,y=Math.random()*fc.height;fg.fillStyle='rgba(20,20,28,.7)';fg.beginPath();fg.ellipse(x,y,6,3,0,0,7);fg.fill()}}
  {const wall=(c,r)=>c<0||r<0||c>=COLS||r>=ROWS||kind[I(c,r)]===2,W=PX*.34,tile=['#4a4f63','#555a6e','#434859','#5a5266'];
   const walk=(x,y,w,h,hor)=>{fg.fillStyle='#2e3140';fg.fillRect(x,y,w,h);const step=PX/4,n=hor?w/step:h/step;for(let k=0;k<n;k++)for(let j=0;j<2;j++){fg.fillStyle=tile[(k*3+j*5+(x+y)/PX|0)%4];hor?fg.fillRect(x+k*step+1,y+j*h/2+1,step-2,h/2-2):fg.fillRect(x+j*w/2+1,y+k*step+1,w/2-2,step-2)}};
   for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(kind[I(c,r)]!==2){const x=c*PX,y=r*PX;
     if(wall(c,r-1)){walk(x,y,PX,W,1);fg.fillStyle='#8b90a6';fg.fillRect(x,y+W,PX,2)}
     if(wall(c,r+1)){walk(x,y+PX-W,PX,W,1);fg.fillStyle='#8b90a6';fg.fillRect(x,y+PX-W-2,PX,2)}
     if(wall(c-1,r)){walk(x,y,W,PX,0);fg.fillStyle='#8b90a6';fg.fillRect(x+W,y,2,PX)}
     if(wall(c+1,r)){walk(x+PX-W,y,W,PX,0);fg.fillStyle='#8b90a6';fg.fillRect(x+PX-W-2,y,2,PX)}}
   for(const [c,r] of [[5,12],[13,13],[20,12],[24,4],[33,12],[12,21],[30,20],[19,5],[7,13],[32,4]]){const x=(c+.5)*PX,y=(r+.5)*PX;fg.fillStyle='#1b1f2a';fg.beginPath();fg.arc(x,y,9,0,7);fg.fill();fg.strokeStyle='#434859';fg.lineWidth=2;fg.stroke();fg.fillStyle='#343949';for(let k=-1;k<=1;k++)fg.fillRect(x-5,y+k*4-1,10,2)}
   for(const [c,r] of [[9,14],[23,11],[36,14],[17,4],[29,21]]){fg.fillStyle='#10121a';fg.fillRect(c*PX+4,r*PX+PX*.62,PX-8,9);fg.fillStyle='#666b82';for(let k=0;k<6;k++)fg.fillRect(c*PX+7+k*4,r*PX+PX*.62+1,2,7)}
   fg.fillStyle='rgba(220,222,235,.4)';for(const [c,r,d] of [[11,12,1],[21,13,-1],[29,12,1]]){const x=(c+.5)*PX,y=(r+.5)*PX;fg.fillRect(x-20,y-3,28,6);fg.beginPath();fg.moveTo(x+d*8,y-10);fg.lineTo(x+d*22,y);fg.lineTo(x+d*8,y+10);fg.fill()}}
  const floorTex=new THREE.CanvasTexture(fc);floorTex.minFilter=THREE.LinearFilter;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(COLS*T,ROWS*T),new THREE.MeshLambertMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;floor.position.set(COLS*T/2,0,ROWS*T/2);scene.add(floor);
  /* 건물 벽 */
  const hash=(c,r)=>{const v=Math.sin(c*127.1+r*311.7)*43758.5453;return v-Math.floor(v)};
  const facadeTex=(base,trim,seed)=>canvasTex(128,192,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=8){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,y,w,1);for(let x=(y/8%2)*10;x<w;x+=20)g.fillRect(x,y,1,8)}
    for(let row=0;row<3;row++)for(let col=0;col<2;col++){const x=16+col*56,y=14+row*56,k=hash(seed+col*7,row*3+seed);
      g.fillStyle=trim;g.fillRect(x-4,y-4,48,42);g.fillStyle=k<.3?'#ffd58a':k<.42?'#8ec8ff':'#171a2a';g.fillRect(x,y,40,34);
      if(k<.42){g.fillStyle='rgba(90,50,30,.55)';g.fillRect(x,y,9+k*20,34)}else{g.fillStyle='rgba(150,180,255,.14)';g.beginPath();g.moveTo(x,y+34);g.lineTo(x+22,y);g.lineTo(x+32,y);g.lineTo(x+10,y+34);g.fill()}
      g.fillStyle=trim;g.fillRect(x+19,y,2,34);g.fillRect(x-6,y+36,52,5)}});
  const roofTex=(base,seed)=>canvasTex(128,128,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${i%2?'255,255,255':'0,0,0'},${.04+hash(i,seed)*.07})`;g.fillRect(hash(seed,i)*w,hash(i+9,seed)*h,3,3)}
    g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2;for(let k=32;k<w;k+=32){g.beginPath();g.moveTo(k,0);g.lineTo(k,h);g.stroke()}});
  const PAL=[['#5a3a44','#8a6a70','#3d3b52'],['#3c4566','#6b769c','#353d54'],['#4d4a3c','#80795c','#46404a'],['#2f5258','#5c8a8c','#33475a']];
  const bldMats=PAL.map((c,k)=>{const side=M(0xffffff,{map:facadeTex(c[0],c[1],k*11+3),emissive:0x1c1a26}),top=M(0xffffff,{map:roofTex(c[2],k+1),emissive:0x0c0c16});return [side,side,top,side,side,side]});
  const rimMats=PAL.map(c=>M(new THREE.Color(c[1])));
  const winMat=MB(0xffd890),metal=M(0x8a90a6),metalD=M(0x4c5266),wood=M(0x7a5636),green=M(0x2f6b46),leaf=M(0x3f8a55),red=M(0xb23a3a),black=M(0x17181f),glass=MB(0xffe2a8),cream=M(0xd8ceb4);
  const awnMats=['#c8424a','#2f7ab8','#3f9a6a','#d8912e'].map(c=>M(0xffffff,{map:canvasTex(64,16,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='#e8e2d2';for(let x=0;x<w;x+=16)g.fillRect(x,0,8,h)}),emissive:0x221c18}));
  const neon=[],NEONS=[['BAR','#ff3a9a'],['24H','#4ad8ff'],['PIZZA','#ffb03a'],['호텔','#a06aff'],['노래방','#ff5a5a'],['약국','#5aff9a'],['치킨','#ffcc3a'],['PUB','#4a8aff']];
  let nk=0;
  const roofProp=(x,y,z,k)=>{if(k<.14){BX(.8,.36,.6,metal,x,y+.18,z);CY(.2,.2,.04,black,x,y+.38,z,scene,10)}
    else if(k<.19){for(const d of [-.28,.28])BX(.08,.4,.08,metalD,x+d,y+.2,z);CY(.46,.46,.6,wood,x,y+.68,z,scene,10);CY(.02,.52,.26,metalD,x,y+1.1,z,scene,10)}
    else if(k<.27){CY(.09,.09,.5,metalD,x-.3,y+.25,z+.2,scene,6);CY(.15,.15,.08,metal,x-.3,y+.52,z+.2,scene,8)}
    else if(k<.33){BX(.9,.1,.7,black,x,y+.06,z);BX(.76,.04,.56,MB(0x3a4a70),x,y+.13,z)}
    else if(k<.37){BX(.5,.5,.5,cream,x,y+.25,z);BX(.56,.06,.56,metalD,x,y+.53,z)}};
  const street=(x,z,k,c,r)=>{/* 북쪽 벽에 붙는 작은 소품: 길을 막지 않게 벽에서 0.4 안쪽에만 */
    const zz=z+T/2+.2;
    if(k<.07){BX(.62,1.15,.36,[red,M(0x2a6ab8),M(0xe8e8ee)][c%3],x,.58,zz);BX(.46,.5,.02,glass,x,.76,zz+.19);BX(.46,.12,.02,black,x,.28,zz+.19)}
    else if(k<.14){for(const d of [-.24,.24]){CY(.2,.17,.5,d<0?green:metalD,x+d,.25,zz,scene,10);CY(.22,.22,.06,black,x+d,.53,zz,scene,10)}}
    else if(k<.2){BX(.9,.34,.34,wood,x,.17,zz);for(let i=-1;i<=1;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,0),leaf);m.position.set(x+i*.28,.48,zz);scene.add(m)}}
    else if(k<.25){for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.2+i*.03,0),black);m.position.set(x-.3+i*.28,.18+(i===1?.06:0),zz);m.scale.y=.8;scene.add(m)}}
    else if(k<.3){BX(1,.08,.32,wood,x,.4,zz);BX(1,.32,.06,wood,x,.66,zz-.15);for(const d of [-.4,.4])BX(.07,.4,.3,black,x+d,.2,zz)}
    else if(k<.34){CY(.13,.15,.46,red,x,.23,zz,scene,8);CY(.08,.08,.3,red,x,.36,zz,scene,6).rotation.z=Math.PI/2;CY(.02,.13,.12,red,x,.52,zz,scene,8)}
    else if(k<.38){BX(.5,.5,.3,wood,x-.18,.25,zz);BX(.4,.36,.28,wood,x+.3,.18,zz);BX(.34,.3,.26,wood,x-.14,.65,zz)}};
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(kind[I(c,r)]===2){const near=(dc,dr)=>{const cc=c+dc,rr=r+dr;return cc>=0&&rr>=0&&cc<COLS&&rr<ROWS&&kind[I(cc,rr)]!==2};
    let any=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(near(a,b))any=true;if(!any)continue;
    const bi=Math.floor(hash(Math.floor(c/3)+7,Math.floor(r/3))*4),hh=2.6+hash(Math.floor(c/2),Math.floor(r/2)+5)*1.5,x=wx(c),z=wz(r);
    BX(T,hh,T,bldMats[bi],x,hh/2,z);
    /* 옥상 난간: 길 쪽 가장자리만 */
    for(const [dc,dr] of [[0,1],[0,-1],[1,0],[-1,0]])if(near(dc,dr))BX(dc?.14:T,.2,dr?.14:T,rimMats[bi],x+dc*(T/2-.07),hh+.1,z+dr*(T/2-.07));
    roofProp(x+(hash(c,r+2)-.5)*.6,hh,z+(hash(c+2,r)-.5)*.6,hash(c+11,r+13));
    if(near(0,1)){const sh=hash(c,r+31);
      if(sh<.34){/* 1층 가게: 불 켜진 유리 + 문 + 줄무늬 차양 */
        BX(T*.82,.92,.04,black,x,.5,z+T/2+.02);BX(T*.5,.7,.05,glass,x-T*.13,.56,z+T/2+.03);BX(T*.22,.82,.05,wood,x+T*.26,.45,z+T/2+.03);BX(.03,.7,.06,black,x-T*.13,.56,z+T/2+.035);
        const aw=BX(T*.9,.07,.46,awnMats[(c+r)%4],x,1.12,z+T/2+.22);aw.rotation.x=.28}
      else street(x,z,hash(c+5,r+17),c,r);
      if(hash(c,r+9)<.12&&nk<14){const sg=NEONS[nk%NEONS.length];nk++;const col=sg[1];const tx=signTex(sg[0],col);const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.72),new THREE.MeshBasicMaterial({map:tx}));pl.position.set(x,1.62,z+T/2+.08);scene.add(pl);
        const gl=new THREE.Mesh(new THREE.PlaneGeometry(4.5,4.5),new THREE.MeshBasicMaterial({color:new THREE.Color(col),transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(x,.06,z+T/2+1.6);scene.add(gl);neon.push({x:x,z:z+T/2+1,col:new THREE.Color(col)})}}
    if(near(1,0)&&hash(c+7,r)<.3){BX(.06,.7,.9,winMat,x+T/2+.03,1.6,z);BX(.1,.08,1.05,rimMats[bi],x+T/2+.04,1.2,z)}
    if(near(-1,0)&&hash(c+1,r+7)<.3){BX(.06,.7,.9,winMat,x-T/2-.03,1.6,z);BX(.1,.08,1.05,rimMats[bi],x-T/2-.04,1.2,z)}}
  /* 가로등 */
  const lamps=[[4,10],[16,10],[29,10],[8,15],[21,15],[34,15],[8,3],[20,3],[33,3],[8,22],[20,22],[33,22]];
  const lampL=[];for(const l of lamps){const x=wx(l[0]),z=wz(l[1]);CY(.07,.09,3,M(0x222230),x,1.5,z,scene,6);BX(.5,.12,.3,MB(0xffeec0),x,3.05,z);const gl=new THREE.Mesh(new THREE.CircleGeometry(2.6,24),new THREE.MeshBasicMaterial({color:0xffe8b0,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(x,.07,z);scene.add(gl);lampL.push({x,z})}
  /* 장애물 모델 */
  const obsMeshes=[];
  for(const o of OBS){const g=new THREE.Group();g.position.set((o[0]+o[2]/2)*T,0,(o[1]+o[3]/2)*T);scene.add(g);const W=o[2]*T,D=o[3]*T;
    if(o[5]==='car'){const col=[0xa83838,0x3563b0,0x6c7486,0xc8a832,0x2f8a66][Math.floor(hash(o[0],o[1])*5)],paint=M(col,{emissive:0x08080c}),gl=M(0x9cc4ee,{emissive:0x1a2a40});
      BX(W-.2,.42,D-.2,paint,0,.46,0,g);BX(W*.52,.42,D-.34,gl,-.12,.88,0,g);BX(W*.44,.1,D-.3,paint,-.14,1.12,0,g);for(const x of [-.12-W*.26,-.12,-.12+W*.26])BX(.08,.44,D-.3,paint,x,.89,0,g);
      for(const x of [-W*.32,W*.32])for(const z of [-D/2+.12,D/2-.12]){CY(.3,.3,.2,black,x,.3,z,g,14).rotation.x=Math.PI/2;CY(.13,.13,.22,metal,x,.3,z,g,8).rotation.x=Math.PI/2}
      for(const z of [D/2-.45,-D/2+.45]){BX(.1,.14,.4,MB(0xfff0b0),W/2-.1,.5,z,g);BX(.1,.14,.4,MB(0xff3030),-W/2+.1,.5,z,g)}
      BX(.1,.18,D-.3,metalD,W/2-.06,.3,0,g);BX(.1,.18,D-.3,metalD,-W/2+.06,.3,0,g)}
    else if(o[5]==='crate'){BX(W-.3,o[4],D-.3,M(0x9a7442),0,o[4]/2,0,g);const fr=M(0x5a3e22);for(const x of [-(W-.3)/2,(W-.3)/2])for(const z of [-(D-.3)/2,(D-.3)/2])BX(.14,o[4]+.04,.14,fr,x,o[4]/2,z,g);for(const y of [.07,o[4]-.04]){BX(W-.16,.1,.14,fr,0,y,(D-.3)/2,g);BX(W-.16,.1,.14,fr,0,y,-(D-.3)/2,g);BX(.14,.1,D-.3,fr,(W-.3)/2,y,0,g);BX(.14,.1,D-.3,fr,-(W-.3)/2,y,0,g)}const d=BX(Math.hypot(W-.3,D-.3)-.2,.06,.14,fr,0,o[4]+.03,0,g);d.rotation.y=Math.atan2(-(D-.3),W-.3)}
    else if(o[5]==='dump'){BX(W-.2,o[4]-.3,D-.3,M(0x2a5a3a),0,(o[4]-.3)/2+.1,0,g);BX(W-.1,.3,D-.2,M(0x1e4028),0,o[4]-.05,0,g)}
    else{CY(.45,.45,o[4],M(0x6a6a74),0,o[4]/2,0,g,12);CY(.5,.5,.1,M(0x44444c),0,o[4],0,g,12)}
    obsMeshes.push(g)}
  /* 호송차 */
  const van=new THREE.Group();van.position.set(VAN.x-T*.9,0,wz(12)+T*.5);scene.add(van);
  BX(7.2,2.6,3.6,M(0xe8ecf4),0,1.9,0,van);BX(7.3,.9,3.7,M(0x1a2a5a),0,.85,0,van);BX(2.2,1.5,3.2,M(0x1a2a40),-2.9,2.1,0,van);BX(.1,.7,3.4,MB(0x9ad8ff),-4.1,2.2,0);
  BX(.1,.7,3,MB(0x9ad8ff),-3.6,2.4,0,van);
  for(const sz of [-1.9,1.9])for(const sx of [-2.4,2.4])CY(.62,.62,.5,M(0x0a0a0e),sx,.62,sz,van,12).rotation.x=Math.PI/2;
  BX(7.4,.35,.2,M(0x2a4a9a),0,1.4,1.82,van);BX(3,.7,.05,MB(0x2a5aff),.5,2.2,1.83,van);
  const lightbar=new THREE.Group();lightbar.position.set(-1,3.35,0);van.add(lightbar);BX(.6,.3,2.4,M(0x222),0,0,0,lightbar);const lr=BX(.55,.3,1,MB(0xff2a2a),0,.32,-.7,lightbar),lb=BX(.55,.3,1,MB(0x2a5aff),0,.32,.7,lightbar);
  /* 철창 (뒤쪽) */
  const cage=new THREE.Group();cage.position.set(3.65,1.9,0);van.add(cage);
  BX(.15,2.5,3.3,M(0x111118),0,0,0,cage);
  for(let k=-3;k<=3;k++)CY(.05,.05,2.4,M(0xb8bcc8),.1,0,k*.45,cage,6);
  const door=new THREE.Group();door.position.set(.12,0,-1.6);cage.add(door);BX(.1,2.3,3.1,M(0x00000000,{transparent:true,opacity:0}),0,0,1.55,door);
  for(let k=0;k<7;k++)CY(.05,.05,2.3,M(0xd8dce8),.05,0,.2+k*.46,door,6);BX(.1,.1,3.1,M(0xd8dce8),.05,1.1,1.55,door);BX(.1,.1,3.1,M(0xd8dce8),.05,-1.1,1.55,door);
  door.rotation.y=-1.7;let doorT=-1.7,doorOpen=1;
  const inside=new THREE.Group();inside.position.set(1.7,.7,0);van.add(inside);
  const vl1=new THREE.PointLight(0xff2a2a,0,22,1.5),vl2=new THREE.PointLight(0x2a5aff,0,22,1.5);vl1.position.set(VAN.x-T*1.9,3.6,wz(12)+T*.5-1.2);vl2.position.set(VAN.x-T*1.9,3.6,wz(12)+T*.5+1.2);scene.add(vl1,vl2);
  const vRing=new THREE.Mesh(new THREE.RingGeometry(2.4,3.1,36),MB(0x7ab4ff,{transparent:true,opacity:.7,side:THREE.DoubleSide}));vRing.rotation.x=-Math.PI/2;vRing.position.set(VAN.dx,.08,VAN.dz);scene.add(vRing);
  const vDisc=new THREE.Mesh(new THREE.CircleGeometry(3.1,28),MB(0x7ab4ff,{transparent:true,opacity:.15,side:THREE.DoubleSide,depthWrite:false}));vDisc.rotation.x=-Math.PI/2;vDisc.position.set(VAN.dx,.07,VAN.dz);scene.add(vDisc);
  const vSign=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('🚓','#2a4aa8'),transparent:true,depthTest:false}));vSign.scale.set(2.4,2.4,1);vSign.position.set(VAN.dx,3.6,VAN.dz);scene.add(vSign);
  /* 네온 조명 풀 */
  const nLights=[0,1,2].map(()=>{const l=new THREE.PointLight(0xff3a9a,0,16,1.6);scene.add(l);return l});
  const lampPool=[0,1].map(()=>{const l=new THREE.PointLight(0xffe0a0,.0,14,1.8);scene.add(l);return l});
  const pL=new THREE.PointLight(0xdfe8ff,.7,12,1.6);scene.add(pL);
  /* 비 */
  const NR=260,rpos=new Float32Array(NR*6);const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rpos,3));
  const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x9ab4e8,transparent:true,opacity:.35}));rain.frustumCulled=false;scene.add(rain);
  const rdata=[];for(let i=0;i<NR;i++)rdata.push({x:rnd(-24,24),z:rnd(-18,14),y:rnd(0,16),v:rnd(34,46)});

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'경찰관',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x1a2a5a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=PH/1.8;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const cap=new THREE.Group();cap.position.set(0,PH*.93,0);me.g.add(cap);cap.visible=!me.costume;
  {const cm=new THREE.Mesh(new THREE.CylinderGeometry(PH*.16,PH*.18,PH*.1,12),M(0x14224a));cm.position.y=PH*.03;cap.add(cm);BX(PH*.34,.04,PH*.22,M(0x0a0a10),0,PH*.0,PH*.15,cap);BX(PH*.1,PH*.07,.03,MB(0xe8c040),0,PH*.03,PH*.17,cap)}
  if(!me.costume){BX(PH*.34,PH*.3,PH*.2,M(0x1a2a5a),0,PH*.58,0,me.g);BX(PH*.08,PH*.08,.03,MB(0xe8c040),PH*.07,PH*.64,PH*.11,me.g)}
  const flash=new THREE.Group();flash.position.set(-.2,PH*.55,.35);me.g.add(flash);{BX(.08,.08,.35,M(0x222),0,0,.1,flash);BX(.1,.1,.06,MB(0xfff8d0),0,0,.3,flash)}
  /* 범인 모델 */
  function thug(col,k){const g=new THREE.Group(),legs=[],arms=[];const dark=[0x222230,0x3a2a2a,0x2a3a30,0x30284a,0x3a3a22][k%5];
    for(const x of [-.14,.14]){const l=new THREE.Group();l.position.set(x,.85,0);g.add(l);BX(.2,.85,.24,M(0x1a1a22),0,-.42,0,l);legs.push(l)}
    BX(.54,.72,.34,M(dark),0,1.22,0,g);BX(.58,.12,.38,M(0x14141a),0,1.6,0,g);
    BX(.3,.3,.3,M(0xc9a384),0,1.78,0,g);BX(.32,.2,.32,M(0x0e0e12),0,1.74,0,g);/* 복면 */ BX(.34,.12,.34,M(dark),0,1.92,0,g);
    for(const x of [-.34,.34]){const a=new THREE.Group();a.position.set(x,1.5,0);g.add(a);BX(.14,.6,.16,M(dark),0,-.28,0,a);arms.push(a)}
    const bag=BX(.5,.55,.35,M(0x6a5a2a),0,1.2,-.38,g);BX(.2,.1,.2,M(0xe8c040),0,1.5,-.4,g);
    g.scale.setScalar(SC*1.02);return{g,legs,arms}}

  /* ---- 입력 ---- */
  const keys={w:0,a:0,s:0,d:0,sp:0},joy={x:0,y:0};
  const kmap={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d',Space:'sp'};
  const kd=e=>{if(kmap[e.code]){keys[kmap[e.code]]=1;e.preventDefault()}else if(e.code==='KeyK'){e.preventDefault();if(!e.repeat)act()}};
  const ku=e=>{if(kmap[e.code]){keys[kmap[e.code]]=0;e.preventDefault()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.ov,.btn,.stick')){e.preventDefault();act()}});
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🤜<br>제압·수감';
  const jb=document.createElement('div');jb.className='btn j';jb.innerHTML='⤒<br>점프';
  wrap.append(stick,kb,jb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();act()});
  jb.addEventListener('pointerdown',e=>{e.preventDefault();keys.sp=1});jb.addEventListener('pointerup',()=>keys.sp=0);jb.addEventListener('pointercancel',()=>keys.sp=0);

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='lights';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const radio=document.createElement('div');radio.className='radio';wrap.appendChild(radio);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const map=document.createElement('canvas');map.className='map';map.width=120;map.height=78;wrap.appendChild(map);const mg2=map.getContext('2d');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  let radT=0;const say2=(t)=>{radio.textContent='📻 '+t;radio.classList.add('on');radT=4.5;sndRadio()};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '||e.code==='KeyK'){e.preventDefault();e.stopPropagation();if(!e.repeat)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?64:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:wx(8),z:wz(12),y:0,vy:0,face:Math.PI/2,hp:HP,inv:0,down:0,vx:0,vz:0,ft:0,lunge:0,miss:0,moving:false,cd:0,sp:7.6,chain:[]};
  let state='ready',clock=0,shake=0,end=null,alarm=false,delivered=0,caught=0,fireT=2,tasks=0,radioN=0;
  const fx=[],fallen=[],toss=[];
  const sphG=new THREE.SphereGeometry(.2,6,5);
  function sparkFx(x,y,z,col,n,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(sphG,MB(col,{transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.scale.setScalar(.3);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.283,s=rnd(2,(sp||6));fx.push({m,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:rnd(2,5),t:0,life:rnd(.25,.5),g:14,op:1})}}
  function dust(x,z,n,col){for(let i=0;i<n;i++){const m=new THREE.Mesh(sphG,MB(col||0x8a90a8,{transparent:true,opacity:.5,depthWrite:false}));m.scale.setScalar(rnd(1,1.8));m.position.set(x+rnd(-.5,.5),.3,z+rnd(-.5,.5));scene.add(m);fx.push({m,vx:rnd(-1,1),vz:rnd(-1,1),vy:rnd(.5,1.5),t:0,life:rnd(.5,.9),grow:1.4,op:.5})}}
  /* ---- 충돌 ---- */
  function hAt(x,z){const c=tc(x),r=tr(z);if(c<0||r<0||c>=COLS||r>=ROWS)return 99;const k=kind[I(c,r)];if(k===2)return 99;if(k===1)return oh[I(c,r)];return 0}
  function blocked(x,z,y){const q=.4;for(const [dx,dz] of [[-q,-q],[q,-q],[-q,q],[q,q]]){const hh=hAt(x+dx,z+dz);if(hh>0&&y<hh-.12)return true}return false}
  function hurt(kx,kz,txt){if(P.inv>0||state!=='play')return;P.hp--;P.inv=1.4;P.down=.8;shake=.4;dmg.style.opacity=1;sndHit();const L=Math.hypot(kx,kz)||1;P.vx=kx/L*6;P.vz=kz/L*6;P.lunge=0;say(txt||'💥 부딪혔다!',1.1);if(P.hp<=0)finish(false,'쓰러졌다… 범인들이 놓쳤다')}

  /* ---- 범인 ---- */
  const SPAWN=[[36,12],[32,4],[19,21],[7,21],[26,17]];
  const cr=SPAWN.map((s,k)=>{const m=thug(0,k);scene.add(m.g);const c=wx(s[0]),z=wz(s[1]);
    const e={k,m,x:c,z:z,y:0,vy:0,face:rnd(0,6.28),st:'idle',aggro:k===1||k===3,sp:6.7+k*.12,stam:7,tire:0,wT:rnd(1,3),goal:null,path:null,plT:0,tx:c,tz:z,delay:0,dashT:0,wind:0,cdc:rnd(0,3),kt:rnd(3,5),vault:0,res:0,rT:rnd(1.5,3),ph:Math.random()*9,inV:false,tgt:null,idleT:0};
    e.icon=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('❗','#d02a20'),transparent:true,depthTest:false}));e.icon.scale.set(1.6,1.6,1);e.icon.visible=false;scene.add(e.icon);
    e.cuffIcon=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('⛓','#3a58b8'),transparent:true,depthTest:false}));e.cuffIcon.scale.set(1.3,1.3,1);e.cuffIcon.visible=false;scene.add(e.cuffIcon);
    return e});
  const distP=new Int16Array(N);
  function bfs(sx,sz,out,par){out.fill(9999);const q=[];const s=I(clamp(tc(sx),0,COLS-1),clamp(tr(sz),0,ROWS-1));out[s]=0;q.push(s);if(par)par[s]=-1;
    for(let h=0;h<q.length;h++){const i=q[h],c=i%COLS,r=(i-c)/COLS;for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const cc=c+dc,rr=r+dr;if(cc<0||rr<0||cc>=COLS||rr>=ROWS)continue;const n=I(cc,rr);if(kind[n]===2||out[n]<9999)continue;out[n]=out[i]+1+(kind[n]===1?1:0);q.push(n);if(par)par[n]=i}}}
  const distC=new Int16Array(N),parC=new Int16Array(N);
  const openT=new Uint8Array(N);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(kind[I(c,r)]===2)continue;let n=0;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const cc=c+a,rr=r+b;if(cc>=0&&rr>=0&&cc<COLS&&rr<ROWS&&kind[I(cc,rr)]!==2)n++}openT[I(c,r)]=n}
  function planFlee(e){
    bfs(e.x,e.z,distC,parC);
    let best=[],bs=-1e9;
    for(let i=0;i<N;i++){if(kind[i]===2||kind[i]===1||distC[i]>=9999||distC[i]<4)continue;if(distC[i]>distP[i]-1)continue;const sc=distP[i]+openT[i]*.28-distC[i]*.12+rnd(0,2.2);best.push([sc,i])}
    if(!best.length){e.goal=null;e.path=null;return}
    best.sort((a,b)=>b[0]-a[0]);const g=best[Math.floor(Math.random()*Math.min(5,best.length))][1];
    let cur=g;const path=[];let guard=0;while(cur>=0&&guard++<400){path.push(cur);cur=parC[cur]}path.reverse();path.shift();e.path=path;e.goal=g}
  function alert(e,shout){if(e.st!=='idle')return;e.st='flee';e.delay=.35;e.icon.visible=true;e.plT=0;if(!alarm){alarm=true;say('🚨 범인이 달아난다!',1.6);sndAlarm();say2('용의자 도주 중! 골목으로 흩어진다!')}
    if(shout)for(const o of cr)if(o!==e&&o.st==='idle'&&Math.hypot(o.x-e.x,o.z-e.z)<22){o.delay=rnd(.8,1.6);o.st='alerted'}}
  function toppleFor(e){if(fallen.length>=14)return;const c=tc(e.x-Math.sin(e.face)*1.6),r=tr(e.z-Math.cos(e.face)*1.6),i=I(c,r);if(c<0||r<0||c>=COLS||r>=ROWS||kind[i]!==0)return;
    let cnt=0;for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]])if(kind[I(c+dc,r+dr)]!==2)cnt++;if(cnt<2)return;/* 길목이 아니면 생략 */
    const m=BX(1.5,.7,1.5,M(0x8a6a3a),wx(c),3,wz(r));kind[i]=1;oh[i]=.7;fallen.push({i,m,vy:0,y:3,t:0,ttl:26});sndCrate();say2('쓰러진 상자! 점프로 넘어라!')}
  function updateCriminal(e,dt){
    const m=e.m;
    if(e.st==='cuffed'||e.st==='gone'){return}
    e.cdc=Math.max(0,e.cdc-dt);
    const dxp=P.x-e.x,dzp=P.z-e.z,dp=Math.hypot(dxp,dzp);
    if(e.st==='idle'){e.idleT+=dt;e.wT-=dt;
      if(e.wT<=0){e.wT=rnd(1.5,3.5);const a=rnd(0,6.28);e.tx=e.x+Math.sin(a)*2.2;e.tz=e.z+Math.cos(a)*2.2}
      if(hAt(e.tx,e.tz)===0&&!blocked(e.tx,e.tz,0)){const d=Math.hypot(e.tx-e.x,e.tz-e.z);if(d>.3){e.face=Math.atan2(e.tx-e.x,e.tz-e.z);e.x+=Math.sin(e.face)*1.4*dt;e.z+=Math.cos(e.face)*1.4*dt}}
      /* 발견 */
      if(dp<12&&P.y<2&&losClear(e.x,e.z,P.x,P.z)&&state==='play'){alert(e,true);}
      return}
    if(e.st==='alerted'){e.delay-=dt;if(e.delay<=0){e.st='flee';e.icon.visible=true;e.plT=0}return}
    if(e.delay>0){e.delay-=dt;e.face=Math.atan2(-dxp,-dzp);return}
    /* 공범 돌진 */
    if(e.aggro&&e.st==='flee'&&P.chain.length>0&&dp<15&&dp>3&&e.cdc<=0&&P.down<=0){e.st='wind';e.wind=.65;e.icon.material.map=iconTex('‼','#ff2a2a');e.icon.scale.set(2.2,2.2,1);sndWarn();say('⚠️ 공범이 달려든다! 점프하거나 제압!',1.4)}
    if(e.st==='wind'){e.wind-=dt;e.face=Math.atan2(dxp,dzp);if(e.wind<=0){e.st='dash';e.dashT=.8;e.dx=Math.sin(e.face);e.dz=Math.cos(e.face);e.hitDone=false}return}
    if(e.st==='dash'){e.dashT-=dt;const nx=e.x+e.dx*13*dt,nz=e.z+e.dz*13*dt;if(hAt(nx,e.z)===0)e.x=nx;if(hAt(e.x,nz)===0)e.z=nz;e.face=Math.atan2(e.dx,e.dz);
      if(!e.hitDone&&dp<1.15&&P.y<.55&&state==='play'){e.hitDone=true;hurt(P.x-e.x,P.z-e.z,'💥 공범에게 들이받혔다!')}
      if(e.dashT<=0){e.st='flee';e.cdc=5;e.icon.material.map=iconTex('❗','#d02a20');e.icon.scale.set(1.6,1.6,1);e.plT=0}return}
    if(e.st==='stunned'){e.stunT-=dt;if(e.stunT<=0){e.st='flee';e.plT=0}return}
    /* 도주 */
    e.plT-=dt;if(e.plT<=0||!e.path||!e.path.length){e.plT=rnd(.45,.8);planFlee(e);if(!e.path||!e.path.length){e.cornT=(e.cornT||0)+dt}}
    let spd=e.sp;if(e.tire>0){e.tire-=dt;spd*=.72}else{e.stam-=dt;if(e.stam<=0){e.tire=2.2;e.stam=rnd(6,8)}}
    if(e.path&&e.path.length){const ni=e.path[0],tx=wx(ni%COLS),tz=wz(Math.floor(ni/COLS));const dx=tx-e.x,dz=tz-e.z,d=Math.hypot(dx,dz);
      const onObs=hAt(e.x,e.z)>0||kind[ni]===1;if(onObs){spd*=.6}
      if(d<.35){e.path.shift()}else{e.face+=((Math.atan2(dx,dz)-e.face+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*14);e.x+=dx/d*spd*dt;e.z+=dz/d*spd*dt}
      e.kt-=dt;if(e.kt<=0&&dp<10&&dp>2.5){e.kt=rnd(3.2,5.5);toppleFor(e)}}
    else{/* 막다른 골목 — 우왕좌왕 */e.face=Math.atan2(dxp,dzp)+Math.sin(clock*8)*.6}
    const gy=hAt(e.x,e.z);e.y+=((gy>0?gy:0)-e.y)*Math.min(1,dt*14);
  }
  function losClear(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.8);for(let i=1;i<n;i++){const t=i/n,c=tc(ax+(bx-ax)*t),r=tr(az+(bz-az)*t);if(kind[I(c,r)]===2)return false}return true}

  /* ---- 행동 (K) ---- */
  function act(){
    if(state!=='play'||P.down>0||P.lunge>0||P.miss>0)return;
    /* 호송차 수감 */
    if(P.chain.length&&Math.hypot(P.x-VAN.dx,P.z-VAN.dz)<4.6){jail(P.chain[0]);return}
    /* 제압 */
    let best=null,bd=3.3;for(const e of cr){if(e.st==='cuffed'||e.st==='gone')continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<bd){bd=d;best=e}}
    P.lungeTgt=best;P.lunge=.2;P.lx=Math.sin(P.face);P.lz=Math.cos(P.face);
    if(best){const a=Math.atan2(best.x-P.x,best.z-P.z);P.lx=Math.sin(a);P.lz=Math.cos(a);P.face=a}
    sndTackle();dust(P.x,P.z,3)}
  function cuff(e){e.st='cuffed';P.chain.push(e);caught++;e.icon.visible=false;e.cuffIcon.visible=true;e.res=0;e.rT=rnd(2,3.5);sndCuff();sparkFx(e.x,1.2,e.z,0xffe8a0,10);shake=Math.max(shake,.3);say('🔗 수갑 채웠다! 호송차로 데려가라!',1.8);say2('1명 검거. 호송차로 연행 바람.');e.m.arms[0].rotation.x=-.3;e.m.arms[1].rotation.x=-.3;e.m.arms[0].rotation.z=.3;e.m.arms[1].rotation.z=-.3}
  function jail(e){P.chain.splice(P.chain.indexOf(e),1);e.st='jail';e.jT=0;e.cuffIcon.visible=false;sndClang()}
  function finishJail(e){e.st='gone';e.m.g.visible=false;delivered++;shake=Math.max(shake,.45);sparkFx(VAN.dx+1,1.6,VAN.dz,0xffffff,8);
    say(`🚓 ${delivered}/${NC} 수감 완료!`,1.6);if(delivered>=NC)finish(true);else say2(`남은 도주범 ${NC-delivered}명!`);
    /* 철창 안 인물 */ const g=thug(0,e.k).g;g.scale.setScalar(.55);g.position.set(-.6+ (delivered-1)%3*.9-.6,-.4,((delivered-1)%2?.8:-.8));g.rotation.y=-Math.PI/2;inside.add(g)}

  /* ---- 결과 ---- */
  function finish(ok,why){
    if(end)return;state='over';
    const bonus=clamp(300-(clock-90)*.6,0,300);
    const sc=ok?Math.round(1000+P.hp*100+bonus):60+delivered*100+caught*40;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:Math.max(0,P.hp),arrested:delivered,time:Math.round(clock)}};
    if(ok){sndWin();say('🎖️ 작전 완료! 도주범 전원 검거!',4)}
    setTimeout(()=>overlay(`<h2>${ok?'🚓 작전 완료!':'💀 '+why}</h2><p>${ok?'도주범 5명을 모두 호송차에 가뒀다.':'범인들이 어둠 속으로 사라졌다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>수감 ${delivered}/${NC} · 걸린 시간 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초 · 남은 체력 ${'❤️'.repeat(Math.max(0,P.hp))||'없음'}</p>`,'▶ 결과 받기',done),ok?1400:700)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 한 프레임 ---- */
  let bfsT=0;
  function step(dt){
    clock+=dt;
    if(state==='play'){
      P.inv=Math.max(0,P.inv-dt);P.down=Math.max(0,P.down-dt);P.cd=Math.max(0,P.cd-dt);P.miss=Math.max(0,P.miss-dt);
      let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      let spd=P.sp;let drag=0;for(const c of P.chain){drag+=.1+(c.res>0?.2:0)}spd*=Math.max(.45,1-drag);
      let moving=false;
      if(P.lunge>0){P.lunge-=dt;const nx=P.x+P.lx*15*dt,nz=P.z+P.lz*15*dt;if(!blocked(nx,P.z,P.y))P.x=nx;if(!blocked(P.x,nz,P.y))P.z=nz;
        const t=P.lungeTgt;if(t&&t.st!=='cuffed'&&t.st!=='gone'&&Math.hypot(t.x-P.x,t.z-P.z)<1.5){P.lunge=0;cuff(t);P.lungeTgt=null}
        if(P.lunge<=0&&P.lungeTgt&&P.lungeTgt.st!=='cuffed'){/* 실패 */P.miss=.55;say('💨 놓쳤다!',.8)}else if(P.lunge<=0&&!P.lungeTgt){P.miss=.4;if(!P.chain.length)say('멈춰! 가까이 붙어서 K!',.9)}
        P.lungeTgt=null}
      else if(P.down>0){const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(!blocked(nx,P.z,P.y))P.x=nx;if(!blocked(P.x,nz,P.y))P.z=nz;P.vx*=.88;P.vz*=.88}
      else if(L>.12&&P.miss<=0){const nx=P.x+ix*spd*dt,nz=P.z+iz*spd*dt;if(!blocked(nx,P.z,P.y))P.x=nx;if(!blocked(P.x,nz,P.y))P.z=nz;P.face=Math.atan2(ix,iz);moving=true}
      P.moving=moving;
      /* 점프 · 착지 (장애물 위에 올라설 수 있다) */
      const gy=gh(P.x,P.z);
      if(keys.sp&&P.y<=gy+.001&&P.down<=0&&P.miss<=0){P.vy=8.9;sndJump();keys.sp=0}
      P.vy-=22*dt;P.y+=P.vy*dt;const g2=gh(P.x,P.z);if(P.y<=g2&&P.vy<=0){P.y=g2;P.vy=0}
      if(moving&&P.y<=g2+.01){stepSnd-=dt;if(stepSnd<=0){stepSnd=.26;sndStep()}}
      /* 범인 */
      bfsT-=dt;if(bfsT<=0){bfsT=.25;bfs(P.x,P.z,distP)}
      for(const e of cr){updateCriminal(e,dt)}
      /* 포박된 범인 */
      let lx=P.x,lz=P.z,la=P.face;
      for(const c of P.chain){const bx=lx-Math.sin(la)*1.5,bz=lz-Math.cos(la)*1.5,dx=bx-c.x,dz=bz-c.z,dd=Math.hypot(dx,dz);
        c.rT-=dt;if(c.rT<=0){c.res=.9;c.rT=rnd(2.4,4)}if(c.res>0){c.res-=dt;c.face+=dt*8}
        const sp2=(c.res>0?3.2:7.2)*dt;if(dd>.05){const mv=Math.min(dd,Math.max(sp2,dd>2.6?dd*.12:0));const nx=c.x+dx/dd*mv,nz=c.z+dz/dd*mv;if(hAt(nx,c.z)===0)c.x=nx;else c.x+=dx/dd*mv*.2;if(hAt(c.x,nz)===0)c.z=nz;if(dd>.4)c.face=Math.atan2(dx,dz)}
        c.y+=((hAt(c.x,c.z)>0?hAt(c.x,c.z):0)-c.y)*Math.min(1,dt*12);lx=c.x;lz=c.z;la=c.face}
      /* 수감 연출 */
      for(const e of cr)if(e.st==='jail'){e.jT+=dt;const tx=VAN.dx+2.2,tz=VAN.dz-.4,f=Math.min(1,e.jT/.55);e.x+=(tx-e.x)*Math.min(1,dt*8);e.z+=(tz-e.z)*Math.min(1,dt*8);if(e.jT>.15&&doorOpen===1){doorOpen=0;doorT=0}if(e.jT>.6){finishJail(e);doorT=-1.7;doorOpen=1;e.st='gone'}}
      /* 쓰러진 장애물 */
      for(let i=fallen.length-1;i>=0;i--){const f=fallen[i];f.t+=dt;if(f.y>.35){f.vy-=24*dt;f.y=Math.max(.35,f.y+f.vy*dt);if(f.y<=.35){dust(f.m.position.x,f.m.position.z,3);shake=Math.max(shake,.12)}}f.m.position.y=f.y;
        if(f.t>f.ttl){kind[f.i]=0;oh[f.i]=0;scene.remove(f.m);fallen.splice(i,1)}}
      /* 무전 */
      radT-=dt;if(radT<=0)radio.classList.remove('on');
      if(state==='play'&&alarm){fireT-=dt;if(fireT<=0){fireT=rnd(14,20);const rem=cr.filter(e=>e.st==='flee'||e.st==='idle'||e.st==='alerted');if(rem.length){const e=rem[Math.floor(Math.random()*rem.length)];const dx=e.x-P.x,dz=e.z-P.z;const dir=Math.abs(dx)>Math.abs(dz)?(dx>0?'동쪽':'서쪽'):(dz>0?'남쪽':'북쪽');say2(`용의자가 ${dir} 골목에 있다!`)}}}
    }
    /* 효과 */
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.vy-=(f.g||0)*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);if(f.grow)f.m.scale.multiplyScalar(1+f.grow*dt);const k=f.t/f.life;f.m.material.opacity=(f.op||1)*(1-k);if(f.t>=f.life){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    shake=Math.max(0,shake-dt*1.4);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    dmg.style.opacity=Math.max(0,parseFloat(dmg.style.opacity||0)-dt*1.8);
  }
  function draw(){
    /* 주인공 */
    meRoot.position.set(P.x,P.y,P.z);me.g.rotation.y=P.face;
    me.g.rotation.x=P.down>0?-1.2:(P.lunge>0?.9:(P.miss>0?.4:0));if(P.down>0)meRoot.position.y+=.35;
    const air=P.y>gh(P.x,P.z)+.05;
    if(state==='over'&&end&&end.stats.escaped)pose(me,'wave',clock);
    else if(P.moving&&state==='play'&&!air){P.ft+=.016;pose(me,'run',P.ft*60*.016*1.1)}
    else if(air)pose(me,'run',clock*7);else pose(me,'idle',clock);
    if(me.arms&&me.arms[0]&&state==='play'&&P.lunge>0){me.arms[0].rotation.x=-2.4;if(me.arms[1])me.arms[1].rotation.x=-2.4}
    /* 범인 */
    for(const e of cr){if(e.st==='gone')continue;const m=e.m;m.g.position.set(e.x,e.y,e.z);m.g.rotation.y=e.face;
      const run=e.st==='flee'||e.st==='dash'||e.st==='cuffed';const sw=Math.sin(clock*(e.st==='dash'?20:e.st==='cuffed'?10:15)+e.ph)*(e.tire>0?.4:.85);
      if(e.st==='idle'||e.st==='alerted'||e.st==='wind'){m.legs[0].rotation.x=m.legs[1].rotation.x=0}else{m.legs[0].rotation.x=sw;m.legs[1].rotation.x=-sw}
      if(e.st!=='cuffed'&&e.st!=='jail'){m.arms[0].rotation.x=run?-sw*1.1:0;m.arms[1].rotation.x=run?sw*1.1:0;m.arms[0].rotation.z=m.arms[1].rotation.z=0}
      m.g.rotation.x=e.st==='stunned'?-1.2:(e.st==='flee'&&e.tire>0?.25:0);
      m.g.position.y=e.y+(run&&e.st!=='cuffed'?Math.abs(Math.sin(clock*15+e.ph))*.1:0);
      e.icon.position.set(e.x,3.4,e.z);e.icon.visible=(e.st==='flee'||e.st==='wind'||e.st==='dash'||e.st==='alerted')&&(e.st!=='flee'||e.tire<=0||Math.sin(clock*8)>0);
      e.cuffIcon.position.set(e.x,3.3,e.z);e.cuffIcon.visible=e.st==='cuffed'}
    /* 호송차 */
    const bl=Math.sin(clock*9)>0;lr.visible=bl;lb.visible=!bl;vl1.intensity=bl?2.6:.2;vl2.intensity=bl?.2:2.6;
    doorT+=((doorOpen?-1.7:0)-doorT)*Math.min(1,.25);door.rotation.y=doorT;
    vRing.material.opacity=P.chain.length?(.6+.4*Math.sin(clock*8)):.3;vDisc.material.opacity=P.chain.length?.25:.1;vSign.visible=P.chain.length>0;vSign.position.y=3.6+Math.sin(clock*4)*.2;
    flashE.style.background=bl?'radial-gradient(circle at 0% 50%,rgba(255,40,40,.2),transparent 55%)':'radial-gradient(circle at 0% 50%,rgba(40,90,255,.2),transparent 55%)';
    /* 조명 */
    pL.position.set(P.x,3.2,P.z);
    const ns=neon.map(n=>[n,Math.hypot(n.x-P.x,n.z-P.z)]).sort((a,b)=>a[1]-b[1]);nLights.forEach((l,k)=>{const q=ns[k];if(q&&q[1]<24){l.position.set(q[0].x,2.2,q[0].z);l.color.copy(q[0].col);l.intensity=1.5+.25*Math.sin(clock*7+k*2)}else l.intensity=0});
    const ls=lampL.map(n=>[n,Math.hypot(n.x-P.x,n.z-P.z)]).sort((a,b)=>a[1]-b[1]);lampPool.forEach((l,k)=>{const q=ls[k];if(q){l.position.set(q[0].x,3,q[0].z);l.intensity=1.1}});
    /* 비 */
    for(let i=0;i<NR;i++){const r=rdata[i];r.y-=r.v*.016;if(r.y<0){r.y=16;r.x=rnd(-24,24);r.z=rnd(-18,14)}const x=cam.position.x+r.x,z=cam.position.z+r.z;rpos[i*6]=x;rpos[i*6+1]=r.y;rpos[i*6+2]=z;rpos[i*6+3]=x-.06;rpos[i*6+4]=r.y+.9;rpos[i*6+5]=z+.08}rg.attributes.position.needsUpdate=true;
    /* 카메라 */
    cam.position.x+=(P.x-cam.position.x)*.12;cam.position.z+=((P.z+10)-cam.position.z)*.12;cam.position.y=16.5;
    const sh=shake*shake*2.4;cam.position.x+=rnd(-1,1)*sh;
    cam.lookAt(cam.position.x+(sh?rnd(-1,1)*sh:0),0,cam.position.z-10.5);
    /* HUD */
    hpE.textContent=P.hp>0?'❤️'.repeat(P.hp):'💀';
    midE.innerHTML=state==='ready'?'':`🚓 수감 ${delivered}/${NC}<small>${P.chain.length?'연행 중 '+P.chain.length+'명 — 호송차로!':'남은 도주범 '+(NC-delivered-caught+P.chain.length)+'명'}</small>`;
    rtE.textContent='🔗 '+caught;
    let near=null,nd=3.3;for(const e of cr)if(e.st!=='cuffed'&&e.st!=='gone'&&e.st!=='jail'){const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<nd){nd=d;near=e}}
    const atVan=P.chain.length&&Math.hypot(P.x-VAN.dx,P.z-VAN.dz)<4.6;
    prompt.textContent=atVan?'🔒 K: 철창에 가둔다':near?'🤜 K: 제압! (등 뒤로 붙었다)':(P.chain.length?'🚓 연행 중 — 호송차(왼쪽 끝)로':'🏃 도주범을 쫓아라 · K: 제압');
    prompt.classList.toggle('hot',!!(atVan||near));
    /* 지도 */
    mg2.clearRect(0,0,120,78);const sx=120/COLS,sz=78/ROWS;
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const k=kind[I(c,r)];mg2.fillStyle=k===2?'#0a0912':k===1?'#4a4a5a':'#2a2c3a';mg2.fillRect(c*sx,r*sz,sx+.3,sz+.3)}
    mg2.fillStyle='#4a8aff';mg2.fillRect(1*sx,12*sz,3*sx,2*sz);
    for(const e of cr){if(e.st==='gone'||e.st==='jail')continue;mg2.fillStyle=e.st==='cuffed'?'#7ab4ff':e.st==='idle'?'#ffb03a':'#ff3a3a';mg2.beginPath();mg2.arc(e.x/T*sx,e.z/T*sz,e.st==='idle'?2.2:2.8,0,7);mg2.fill()}
    mg2.fillStyle='#fff';mg2.beginPath();mg2.arc(P.x/T*sx,P.z/T*sz,3,0,7);mg2.fill();
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[경찰관 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  function startGame(){state='play';say('🚨 강도단이 흩어졌다! 한 명씩 쫓아 호송차로!',3);say2('상점 강도 5명 도주. 호송차는 골목 입구에 대기.');bfs(P.x,P.z,distP)}
  window.__polDbg={P,cr,kind,oh,COLS,ROWS,I,keys,act,step:dt=>step(dt),draw,get state(){return state},get delivered(){return delivered},get caught(){return caught},fallen,VAN,wx,wz,finish:(a,b)=>finish(a,b),cleanup:()=>cleanup(),hAt,gh,cam};
  rdFont();overlay(`<h2 class="howh">🚓 심야 추격전</h2><p>비 내리는 밤, 강도단 다섯이 골목으로 달아났다.<br>끝까지 쫓아 수갑을 채우고 왼쪽 끝 호송차에 가둬라!</p><p>W A S D 걷기 · Space 뛰어넘기 · K 덮치기 / 가두기<br>끌고 가는 동안 공범이 달려든다. 피하거나 먼저 잡아라!</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_police={title:'경찰관 게임',run};
})();
