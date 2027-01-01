/* ===== 🪖 부사관 게임 — 최전선 탄약·구급 보급 (직업별 미니게임 · 부사관 3→4단계) =====
 * 3D 게임(뒤쪽 위에서 따라가는 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 보급품을 짊어지고 뛴다.
 * 조작: W A S D 이동(보급품을 들면 느려짐) · Space 점프(포탄 구덩이·참호 틈·모래주머니) · K 줍기/투입(한 번에 1개)
 *   · 후방 보급고에서 🟨탄약 🟥대전차 포탄 🟩구급함을 짊어지고 전방 진지 3곳(좌 기관총 · 중앙 대전차 · 우 의무 거점)에 넣어 준다.
 *   · 바닥의 붉은 원은 박격포 탄착 예고. 게이지가 차기 전에 빠져나간다. 폭발에 휘말리면 넘어지며 물자를 떨어뜨리고 체력이 깎인다.
 * 5차례 총공세를 버티면 승리. 진지 한 곳이라도 함락되거나 체력 ❤️ 5가 바닥나면 패배. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 체력 ×100 + 진지 평균 전력 ×3. 등급 S 1550 · A 1300 · B 1050 · C 그 밑 */
(function(){
const GRADES=[['S',1550],['A',1300],['B',1050],['C',0]];
const HP=5,WAVES=5,ZD=27,ZP=-31,XM=30.5;
const POSTS=[{id:'mg',name:'기관총 진지',x:-22,col:0xffcc33,css:'#ffcc33',need:'ammo',ico:'🟨'},
 {id:'at',name:'대전차 진지',x:0,col:0xff4a3a,css:'#ff5a48',need:'shell',ico:'🟥'},
 {id:'med',name:'야전 의무 거점',x:22,col:0x4cdc6a,css:'#4cdc6a',need:'med',ico:'🟩'}];
const STN=[{type:'ammo',x:-12},{type:'shell',x:0},{type:'med',x:12}];
const ITEM={ammo:{col:0xe6b422,name:'탄약 상자'},shell:{col:0xc8321e,name:'대전차 포탄'},med:{col:0x3fbf5a,name:'구급함'}};
const WAVE=[{mg:8,at:3,av:1,md:3},{mg:12,at:4,av:2,md:4},{mg:14,at:5,av:3,md:6},{mg:18,at:6,av:4,md:7},{mg:22,at:7,av:5,md:9}];
/* 지형: 모래주머니 벽 [x0,x1,z0,z1,높이] · 참호 틈 [x0,x1,z0,z1] · 고정 포탄 구덩이 [x,z,반지름] */
const WALLS=[[-31,-18,13.3,14.7,1.1],[-14,12,13.3,14.7,1.1],[16,31,13.3,14.7,1.1],[-25,-19,-13,-11.6,1.1],[-9,-3,-13,-11.6,1.1],[5,11,-13,-11.6,1.1],[19,25,-13,-11.6,1.1],[-6,-2,-22.5,-21.3,1.1],[13,17,-22.5,-21.3,1.1]];
const PITS=[[-31,-11,.6,3],[-6,8,.6,3],[13,31,.6,3]];
const BRIDGES=[[-11,-6],[8,13]];
const CRAT=[[-16,20,1.6],[9,18,1.5],[-3,7,1.6],[18,8,1.5],[-26,-5,1.6],[2,-6,1.5],[-12,-17,1.6],[24,-17,1.5],[-1,-26,1.4]];
const CSS=`#mgNco{position:absolute;inset:0;background:#2a2018;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgNco canvas.main{display:block;width:100%;height:100%}
#mgNco .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgNco .hud b{font-size:20px;white-space:nowrap}
#mgNco .hud .mid{text-align:center;font-size:17px}
#mgNco .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}
#mgNco .cards{position:absolute;left:0;right:0;top:56px;display:flex;justify-content:center;gap:8px;pointer-events:none;padding:0 8px}
#mgNco .card{width:min(31vw,150px);background:rgba(12,10,8,.66);border:2px solid var(--c);border-radius:10px;padding:5px 8px 6px;font-size:12px;line-height:1.25;box-shadow:0 0 10px color-mix(in srgb,var(--c) 40%,transparent)}
#mgNco .card.low{animation:ncolow .55s infinite}
#mgNco .card.fall{border-color:#f33;background:rgba(80,10,10,.8)}
@keyframes ncolow{50%{background:rgba(120,20,16,.8)}}
#mgNco .card b{display:block;font-size:13px;color:var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#mgNco .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgNco .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgNco .bar.f i{background:#7ed957}
#mgNco .carry{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 16px;border-radius:20px;background:rgba(12,10,8,.7);border:1px solid rgba(255,255,255,.3);font-size:16px;pointer-events:none;white-space:nowrap}
#mgNco canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:128px;width:70px;height:98px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,6,.6);pointer-events:none}
#mgNco .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgNco .msg.on{opacity:1}
#mgNco .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgNco .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgNco .ov{--a:#ffb23a;--b:#ffe08a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgNco .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgNco .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgNco .ov b{font-weight:800;color:#fff3b0}
#mgNco .ov .keys{font-size:15px;color:#ffe9a8}
#mgNco .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgNco .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgNco .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgNco .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgNco .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgNco .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgNco .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgNco .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgNco .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgNco .ic ul.rl li.w{border-left-color:#ff5a48}
#mgNco .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgNco .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgNco .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ncobt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes ncobt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgNco .ov{padding:20px 16px 44px}#mgNco .ic{gap:10px;padding:26px 22px 22px}#mgNco .ic h2{font-size:34px}#mgNco .ic p.lead{font-size:18px;line-height:1.4}#mgNco .ic ul.rl{gap:6px}#mgNco .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgNco .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgNco .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgNco .ic h2{font-size:36px}#mgNco .ic ul.rl li{font-size:16px}}
#mgNco .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgNco .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgNco .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgNco .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgNco .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgNco .cards{top:38px}#mgNco .card{font-size:10.5px;padding:3px 6px 4px;width:min(26vw,120px)}#mgNco .card b{font-size:11.5px}#mgNco .bar{height:5px;margin-top:2px}#mgNco canvas.map{top:100px}#mgNco .hud b{font-size:16px}}
@media (pointer:coarse){#mgNco .stick{display:block}#mgNco .btn{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function mudTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#5a4631';g.fillRect(0,0,w,h);
  for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'30,20,10':'130,100,66'},${Math.random()*.2})`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,2+Math.random()*14,1+Math.random()*7,Math.random()*3,0,7);g.fill()}
  for(let i=0;i<7;i++){g.fillStyle='rgba(40,34,30,.5)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,12+Math.random()*22,6+Math.random()*10,0,0,7);g.fill();g.fillStyle='rgba(120,130,130,.18)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*10,4+Math.random()*5,0,0,7);g.fill()}
  for(let i=0;i<4;i++){g.strokeStyle='rgba(25,16,8,.4)';g.lineWidth=6;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+14,w*.6,y-14,w,y+5);g.stroke()}},1,1)}
function sandTex(rx,ry){return canvasTex(128,64,(g,w,h)=>{g.fillStyle='#6b5a3c';g.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=0;c<4;c++){const ox=(r%2)*16;g.fillStyle=((r+c)%2)?'#a2885a':'#b59a68';g.beginPath();g.ellipse(ox+c*32+16,r*16+8,15,7.5,0,0,7);g.fill();g.strokeStyle='rgba(40,28,12,.55)';g.lineWidth=1.5;g.stroke()}
  for(let i=0;i<60;i++){g.fillStyle=`rgba(40,28,10,${Math.random()*.15})`;g.fillRect(Math.random()*w,Math.random()*h,3,2)}},rx,ry)}
function plankTex(){return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#6b4d2e';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){g.fillStyle=i%2?'#7a5836':'#5f4326';g.fillRect(0,i*32,w,30);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,i*32+30,w,2)}for(let i=0;i<50;i++){g.fillStyle=`rgba(20,10,0,${Math.random()*.2})`;g.fillRect(Math.random()*w,Math.random()*h,10+Math.random()*30,1)}},1,1)}
function iconTex(txt,bg){return canvasTex(96,96,(g,w,h)=>{g.fillStyle=bg;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.font='bold 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(txt,48,52)})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgNcoCss')){const s=document.createElement('style');s.id='mgNcoCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgNco';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x6a5a48);scene.fog=new THREE.Fog(0x6a5a48,46,112);
  const cam=new THREE.PerspectiveCamera(52,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xe6d6bc,0x4a3a2a,1.05));
  const sun=new THREE.DirectionalLight(0xffe2b0,.85);sun.position.set(-20,40,12);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* 소리 */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,thump){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.value=f0;f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);
    if(thump){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(thump,t);o.frequency.exponentialRampToValueAtTime(34,t+dur*.8);og.gain.setValueAtTime(vol*.95,t);og.gain.exponentialRampToValueAtTime(.001,t+dur*.85);o.connect(og);og.connect(a.destination);o.start(t);o.stop(t+dur)}}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  let lastShotSnd=0;
  const sndGun=()=>{const n=performance.now();if(n-lastShotSnd<90)return;lastShotSnd=n;noise(.12,1800,.7,'bandpass',.2,120)},
    sndBoom=(big)=>noise(big?.7:.45,big?420:700,.5,'lowpass',big?.9:.6,big?95:80),
    sndCannon=()=>noise(.5,900,.5,'lowpass',.7,130),
    sndReload=()=>{tone(180,90,.09,'square',.2);setTimeout(()=>tone(300,140,.12,'square',.2),110);setTimeout(()=>noise(.2,2400,1,'highpass',.18),230)},
    sndPick=()=>{tone(220,120,.1,'square',.18)},
    sndWarn=()=>tone(900,900,.07,'sine',.07),
    sndHurt=()=>noise(.3,300,.5,'lowpass',.6,70),
    sndFall=()=>noise(.25,260,.6,'lowpass',.4,90),
    sndJump=()=>tone(260,520,.12,'triangle',.12),
    sndWin=()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,f,.25,'triangle',.18),i*140))},
    sndSiren=()=>{tone(500,780,.5,'sawtooth',.05);setTimeout(()=>tone(780,500,.5,'sawtooth',.05),520)};

  /* ---- 지형 ---- */
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(130,150),new THREE.MeshLambertMaterial({map:mudTex()}));ground.material.map.repeat.set(22,26);ground.rotation.x=-Math.PI/2;ground.position.set(0,0,-4);scene.add(ground);
  const plank=new THREE.MeshLambertMaterial({map:plankTex()});plank.map.repeat.set(2,1);
  /* 참호선 (진지 앞 · 보급고 앞) */
  BX(62,.04,5.5,plank,0,.03,ZP+2.2);BX(62,.04,5,plank,0,.03,ZD-1.5);
  /* 벽 */
  const wallMats=[];
  for(const w of WALLS){const L=w[1]-w[0],D=w[3]-w[2],h=w[4];const tx=sandTex(L/1.6,Math.ceil(h/.5));const m=BX(L,h,D,new THREE.MeshLambertMaterial({map:tx}),(w[0]+w[1])/2,h/2,(w[2]+w[3])/2);wallMats.push(m);
    BX(L+.2,.14,D+.2,M(0x6b5a3c),(w[0]+w[1])/2,h+.05,(w[2]+w[3])/2)}
  /* 철조망 말뚝 · 대전차 장애물 */
  for(const hx of [-16,-5.5,7.5,18]){const g=new THREE.Group();g.position.set(hx,0,-6.5);scene.add(g);for(const r of [0,Math.PI/2.4,-Math.PI/2.4]){const b=BX(.18,2.1,.18,M(0x4a4a46),0,.9,0,g);b.rotation.z=r}}
  /* 참호 틈 */
  const pitCol=M(0x120b06);
  for(const p of PITS){const L=p[1]-p[0],D=p[3]-p[2];BX(L,.05,D,pitCol,(p[0]+p[1])/2,.035,(p[2]+p[3])/2);
    BX(L,.5,.35,M(0x5a4228),(p[0]+p[1])/2,.18,p[2]-.1);BX(L,.5,.35,M(0x5a4228),(p[0]+p[1])/2,.18,p[3]+.1);
    const wd=BX(L,.001,D,MB(0xff6a20,{transparent:true,opacity:.12}),(p[0]+p[1])/2,.07,(p[2]+p[3])/2)}
  for(const b of BRIDGES){BX(b[1]-b[0],.14,2.8,plank,(b[0]+b[1])/2,.1,1.8)}
  /* 땅바닥: 포탄 자국 · 웅덩이 · 바퀴 자국 · 탄피 · 마른 풀 · 부서진 나무 · 드럼통 */
  {const decal=(map,w,d,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.position.set(x,y,z);scene.add(m);return m};
    const crater=canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,6,64,64,62);gr.addColorStop(0,'rgba(18,10,4,.8)');gr.addColorStop(.5,'rgba(30,18,8,.6)');gr.addColorStop(.72,'rgba(150,120,80,.5)');gr.addColorStop(1,'rgba(90,66,40,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='rgba(40,28,14,.7)';for(let i=0;i<26;i++){const a=i*2.4,r=40+(i*7)%22;g.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,4,4)}});
    const pud=canvasTex(128,128,(g)=>{g.fillStyle='rgba(120,140,150,.45)';g.beginPath();g.ellipse(64,64,58,34,.3,0,7);g.fill();g.strokeStyle='rgba(220,235,240,.4)';g.lineWidth=3;g.beginPath();g.ellipse(52,58,24,10,.3,0,7);g.stroke()});
    const track=canvasTex(64,256,(g)=>{g.fillStyle='rgba(30,18,8,.45)';for(let y=0;y<256;y+=16){g.fillRect(6,y,14,9);g.fillRect(44,y,14,9)}});
    const inTrench=(z)=>Math.abs(z-(ZP+2.2))<3.4||Math.abs(z-(ZD-1.5))<3.2;
    for(let i=0;i<46;i++){const x=-34+(i*17.3)%68,z=-40+(i*11.7)%60;if(inTrench(z))continue;const s=2+(i%4)*.9;decal(i%3===2?pud:crater,s,s,x,.012+(i%7)*.001,z,i)}
    for(const [x,z,ry] of[[-24,-22,.4],[3,-30,-.3],[23,-16,.9],[-9,-34,0]])decal(track,2.6,13,x,.022,z,ry);
    const shell=new THREE.CylinderGeometry(.07,.07,.34,6),brass=M(0xd4a840);
    for(let i=0;i<90;i++){const c=new THREE.Mesh(shell,brass);c.position.set(-18+(i*7.13)%36,.09,ZP-1+(i*3.37)%6);c.rotation.set(Math.PI/2,0,i*1.7);scene.add(c)}
    const grass=new THREE.ConeGeometry(.1,.55,4),gm=M(0x8a7a3a);
    for(let i=0;i<70;i++){const x=-36+(i*23.9)%72,z=-44+(i*9.31)%66;if(inTrench(z))continue;for(let q=0;q<3;q++){const c=new THREE.Mesh(grass,gm);c.position.set(x+(q-1)*.18,.24,z+(q%2)*.14);c.rotation.z=(q-1)*.4;scene.add(c)}}
    for(const [x,z] of[[-34,-26],[-29,-38],[33,-28],[28,-40],[-36,4],[36,2]]){const wd=M(0x2a1c10);BX(.6,3.2,.6,wd,x,1.6,z);BX(.24,1.5,.24,wd,x+.5,2.6,z).rotation.z=-.8;BX(.2,1.1,.2,wd,x-.45,2,z).rotation.z=.9}
    for(const [x,z] of[[-33,14],[-31.6,15.4],[33,13],[31.4,15],[34,16]]){CY(.65,.65,1.5,M(0x4a5a3a),x,.75,z,null,14);CY(.68,.68,.1,M(0x2a2a22),x,1.15,z,null,14);CY(.68,.68,.1,M(0x2a2a22),x,.35,z,null,14)}}
  /* 경고 표지 */
  for(const sx of [-31,31])BX(.3,2,.3,M(0x888),sx,1,-3);
  /* 보급고 */
  const depot=new THREE.Group();depot.position.set(0,0,ZD+3.6);scene.add(depot);
  BX(40,1.1,.5,M(0x5a5a46),0,.55,2.7,depot);
  for(const sx of [-19.6,19.6])BX(.5,1.1,6,M(0x5a5a46),sx,.55,0,depot);
  const stnVis=[];
  function beacon(x,z,col,r,h){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    const f=new THREE.Mesh(new THREE.CircleGeometry(r,32),MB(col,{transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.y=.07;g.add(f);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.8,h||14,20,1,true),MB(col,{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));b.position.y=(h||14)/2;g.add(b);return g}
  for(const s of STN){const it=ITEM[s.type];
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)crateMesh(s.type,1.7,scene,s.x-1.6+i*1.6,.5+j*1.05,ZD+2.2+(j%2)*.1);
    const ring=new THREE.Mesh(new THREE.RingGeometry(2.7,3.5,40),MB(it.col,{transparent:true,opacity:.9,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(s.x,.08,ZD-.2);scene.add(ring);beacon(s.x,ZD-.2,it.col,2.7);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex(s.type==='ammo'?'🔸':s.type==='shell'?'🚀':'✚','#'+it.col.toString(16).padStart(6,'0')),transparent:true}));sp.scale.set(2.6,2.6,1);sp.position.set(s.x,4.4,ZD+.8);scene.add(sp);stnVis.push({ring,sp,s})}
  function crateMesh(type,sc,par,x,y,z){const it=ITEM[type],g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);
    if(type==='shell'){BX(.75,.5,.75,M(0x4a4a3a),0,0,0,g);for(let i=-1;i<=1;i++)CY(.12,.12,.55,M(0xc8321e),i*.22,.35,0,g,8),CY(.12,.04,.18,M(0xd4a020),i*.22,.72,0,g,8)}
    else{BX(.8,.55,.6,M(it.col),0,0,0,g);BX(.84,.08,.64,M(0x2a2a22),0,.2,0,g);BX(.84,.08,.64,M(0x2a2a22),0,-.2,0,g);
      if(type==='med'){BX(.34,.1,.07,MB(0xffffff),0,.02,.33,g);BX(.1,.34,.07,MB(0xffffff),0,.02,.33,g)}else{BX(.5,.06,.07,M(0x2a2a22),0,.05,.32,g)}}
    g.scale.setScalar(sc||1);return g}

  /* 보급고: 바닥 구획 글자 · 담장 위 모래주머니와 등불 · 사이 탄약 상자 */
  {const stencil=(t,col)=>canvasTex(256,128,(g)=>{g.strokeStyle=col;g.lineWidth=8;g.setLineDash([22,12]);g.strokeRect(8,8,240,112);g.setLineDash([]);g.fillStyle=col;g.font='900 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,66)});
    for(const s of STN){const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.1),new THREE.MeshBasicMaterial({map:stencil(s.type==='ammo'?'탄 약':s.type==='shell'?'포 탄':'구 급','rgba(255,244,214,.9)'),transparent:true,depthWrite:false}));
      m.rotation.x=-Math.PI/2;m.position.set(s.x,.1,ZD+4.3);scene.add(m)}
    const bag=[M(0x9a845a),M(0x86724c)],wz=ZD+6.3;
    for(let i=0,x=-19.2;x<=19.2;x+=1.3,i++){const b=BX(1.2,.4,.62,bag[i%2],x,1.31,wz);b.rotation.y=((i%3)-1)*.08;if(i%6===3){CY(.16,.16,.42,M(0x2a2a22),x,1.72,wz,null,8);CY(.11,.11,.22,MB(0xffd070),x,1.72,wz,null,8);CY(.2,.2,.08,M(0x2a2a22),x,1.96,wz,null,8)}}
    for(const x of[-17,-12,-5.6,5.6,12,17].filter(x=>STN.every(s=>Math.abs(s.x-x)>3.4))){BX(1.5,.7,1,M(0x55603a),x,.36,ZD+4.6);BX(1.55,.1,1.05,M(0x2a2a22),x,.56,ZD+4.6);BX(1.2,.5,.8,M(0x6a744a),x+.15,.96,ZD+4.6).rotation.y=.18}}

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'부사관',noProp:true,noHead:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a4a2a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y),SC=PH/1.8;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  /* 철모 */
  const helm=new THREE.Group();helm.position.set(0,PH*.93,0);me.g.add(helm);
  {const h=new THREE.Mesh(new THREE.SphereGeometry(PH*.15,10,6,0,6.283,0,1.6),M(0x4a5a34));h.position.y=0;helm.add(h);BX(PH*.34,.04,PH*.34,M(0x3a4828),0,-.01,0,helm)}
  const backpack=new THREE.Group();backpack.position.set(0,PH*.58,-PH*.2);me.g.add(backpack);
  let packType=null;
  function setPack(type){while(backpack.children.length)backpack.remove(backpack.children[0]);packType=type;if(type)crateMesh(type,PH*.62,backpack,0,0,0)}

  /* 병사 모델 */
  function soldier(uc,hc,skin,o){o=o||{};const g=new THREE.Group(),legs=[];
    for(const x of [-.14,.14]){const l=new THREE.Group();l.position.set(x,.85,0);g.add(l);BX(.2,.85,.24,M(uc),0,-.42,0,l);legs.push(l)}
    BX(.52,.72,.32,M(uc),0,1.22,0,g);BX(.56,.1,.36,M(0x2a2a22),0,.92,0,g);
    BX(.3,.3,.3,M(skin||0xc9a384),0,1.78,0,g);
    const h=new THREE.Mesh(new THREE.SphereGeometry(.24,8,6,0,6.283,0,1.6),M(hc));h.position.y=1.84;g.add(h);
    const arms=[];for(const x of [-.34,.34]){const a=new THREE.Group();a.position.set(x,1.5,0);g.add(a);BX(.14,.6,.16,M(uc),0,-.28,0,a);arms.push(a)}
    if(o.gun!==false){const gn=BX(.1,.14,.9,M(0x15161a),.12,1.25,.45,g);gn.rotation.x=0}
    arms[0].rotation.x=-1.2;arms[1].rotation.x=-1.3;
    g.scale.setScalar(SC*(o.s||1));return{g,legs,arms}}
  function wounded(){const g=new THREE.Group();BX(.55,.3,1.55,M(0x6a7a52),0,.18,0,g);BX(.32,.3,.32,M(0xc9a384),0,.2,.95,g);BX(.34,.12,.34,M(0xe8e8e0),0,.38,.95,g);BX(.2,.08,.2,M(0xd02020),0,.46,.95,g);g.scale.setScalar(SC);return g}

  /* ---- 진지 ---- */
  const posts=POSTS.map((d,i)=>{const g=new THREE.Group();g.position.set(d.x,0,ZP);scene.add(g);
    const P={d,g,force:100,sup:d.id==='mg'?60:d.id==='at'?2:20,fallen:false,fireT:0,rifT:0,atT:0,flash:0,low:false,sold:[],ex:{},dmgT:0};
    BX(11,.08,6,plank,0,.05,0,g);
    /* 모래주머니 방벽 */
    const wmat=()=>new THREE.MeshLambertMaterial({map:sandTex(3.5,2)});
    BX(11,1.3,1.1,wmat(),0,.65,-2.6,g);BX(1.1,1.2,5,wmat(),-5.2,.6,0,g);BX(1.1,1.2,5,wmat(),5.2,.6,0,g);
    for(let k=-2;k<=2;k++)BX(.9,.5,.5,M(0x8a7448),k*2.2,1.45,-2.6,g).visible=(k%2===0);
    P.sold=[];
    if(d.id==='mg'){const mg=new THREE.Group();mg.position.set(0,1.2,-1.4);g.add(mg);BX(1.4,.2,1.4,M(0x2a2a2a),0,-.7,0,mg);CY(.08,.08,1.2,M(0x2a2a2a),0,-.2,0,mg);const gun=new THREE.Group();gun.position.y=.45;mg.add(gun);BX(.34,.34,1.6,M(0x1c1d20),0,0,-.5,gun);BX(.12,.12,1.3,M(0x1c1d20),0,.02,-1.7,gun);BX(.3,.5,.5,M(0x2a2e22),.35,-.1,.3,gun);P.ex.gun=gun;P.ex.mz=new THREE.Vector3(d.x,2,ZP-4.2);
      for(let k=0;k<3;k++)BX(.7,.45,.5,M(0xe6b422),-3.2+k*.8,.3,.8,g);
      [[-1.2,.2],[1.3,.6],[3.2,-.4]].forEach((p,k)=>{const s=soldier(0x5d6a44,0x4a5a34,0xd8b090);s.g.position.set(p[0],0,p[1]);s.g.rotation.y=Math.PI;g.add(s.g);P.sold.push(s)})}
    if(d.id==='at'){const gun=new THREE.Group();gun.position.set(0,1.3,-.6);g.add(gun);BX(1,.5,1.2,M(0x3a3e2e),0,-.55,.4,gun);CY(.26,.26,3.8,M(0x4a4e3c),0,0,-1.1,gun,10).rotation.x=Math.PI/2;CY(.34,.34,.6,M(0x2a2e22),0,0,.9,gun,10).rotation.x=Math.PI/2;P.ex.gun=gun;P.ex.mz=new THREE.Vector3(d.x,2.2,ZP-4.6);
      P.ex.rack=[];for(let k=0;k<6;k++){const s=CY(.14,.14,.7,M(0xc8321e),-4+k*.55,.55,1.4,g,8);const t=CY(.14,.04,.2,M(0xd4a020),-4+k*.55,1,1.4,g,8);P.ex.rack.push([s,t])}
      [[-2.2,.8],[2.3,.4]].forEach(p=>{const s=soldier(0x5d6a44,0x4a5a34,0xd8b090);s.g.position.set(p[0],0,p[1]);s.g.rotation.y=Math.PI;g.add(s.g);P.sold.push(s)})}
    if(d.id==='med'){BX(7.5,.2,4.2,M(0xe8e4d4),0,2.7,.2,g);const roof=new THREE.Mesh(new THREE.ConeGeometry(5.8,1.6,4),M(0xe8e4d4));roof.position.set(0,3.6,.2);roof.rotation.y=Math.PI/4;roof.scale.z=.8;g.add(roof);
      for(const sx of [-3.6,3.6])for(const sz of [-1.7,2.1])BX(.18,2.7,.18,M(0x5a4a38),sx,1.35,sz,g);
      BX(1.7,.6,.12,MB(0xd02020),0,3.15,-1.95,g);BX(.5,1.7,.14,MB(0xd02020),0,3.15,-1.96,g).visible=false;BX(1.5,.35,.14,MB(0xffffff),0,3.15,-1.93,g);
      BX(1.2,.14,.14,MB(0xd02020),0,3.15,-1.99,g);BX(.14,1.2,.14,MB(0xd02020),0,3.15,-2.0,g);
      P.ex.cots=[];for(let k=0;k<5;k++){const c=new THREE.Group();c.position.set(-3.2+k*1.6,0,.7);g.add(c);BX(.9,.2,2,M(0x5a4a38),0,.4,0,c);const w=wounded();w.position.set(0,.3,-.7);w.visible=false;c.add(w);P.ex.cots.push(w)}
      [[-1.5,-.4],[1.6,-.6]].forEach(p=>{const s=soldier(0xeeeee6,0xeeeee6,0xd8b090,{gun:false});s.g.position.set(p[0],0,p[1]);s.g.rotation.y=Math.PI;g.add(s.g);P.sold.push(s)});P.ex.mz=new THREE.Vector3(d.x,2,ZP-3)}
    /* 보급 표시 */
    const hex='#'+d.col.toString(16).padStart(6,'0');
    P.ring=new THREE.Mesh(new THREE.RingGeometry(3.4,4.3,40),MB(d.col,{transparent:true,opacity:.9,side:THREE.DoubleSide}));P.ring.rotation.x=-Math.PI/2;P.ring.position.set(d.x,.08,ZP+4.4);scene.add(P.ring);P.bm=beacon(d.x,ZP+4.4,d.col,3.4,16);
    P.bub=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('!','#d02a20'),transparent:true,depthTest:false}));P.bub.scale.set(3.4,3.4,1);P.bub.position.set(d.x,5.8,ZP);P.bub.visible=false;scene.add(P.bub);
    P.fire=new THREE.Group();P.fire.visible=false;g.add(P.fire);for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,6),MB(0xff7a20,{transparent:true,opacity:.85}));f.position.set(-3+k*2,1.2,-1.5);P.fire.add(f)}
    P.zx=d.x;P.zz=ZP+4.4;return P});
  const dispG=new THREE.Group();scene.add(dispG);

  /* ---- 입력 ---- */
  const keys={w:0,a:0,s:0,d:0,sp:0},joy={x:0,y:0};
  const kmap={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d',Space:'sp'};
  const kd=e=>{if(kmap[e.code]){keys[kmap[e.code]]=1;e.preventDefault()}else if(e.code==='KeyK'){e.preventDefault();if(!e.repeat)act()}};
  const ku=e=>{if(kmap[e.code]){keys[kmap[e.code]]=0;e.preventDefault()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📦<br>줍기·투입';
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
  wrap.addEventListener('contextmenu',e=>e.preventDefault());

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const cards=document.createElement('div');cards.className='cards';wrap.appendChild(cards);
  const cardE=POSTS.map(d=>{const c=document.createElement('div');c.className='card';c.style.setProperty('--c',d.css);c.innerHTML=`<b>${d.ico} ${d.name}</b><div class="bar f"><i></i></div><div class="bar s"><i></i></div><span class="t"></span>`;cards.appendChild(c);return{c,f:c.querySelector('.f i'),s:c.querySelector('.s i'),t:c.querySelector('.t')}});
  const carryE=document.createElement('div');carryE.className='carry';wrap.appendChild(carryE);
  const map=document.createElement('canvas');map.className='map';map.width=70;map.height=98;wrap.appendChild(map);const mg2=map.getContext('2d');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 상태 ---- */
  const P={x:0,z:ZD-3,y:0,vy:0,face:Math.PI,hp:HP,inv:0,down:0,stun:0,hold:null,vx:0,vz:0,ft:0,sx:0,sz:ZD-3,deliv:0};
  let time=0,clock=0,state='ready',shake=0,end=null,wv=-1,wvT=0,brk=3,waveOn=false,spawnQ=[],spawnT=0,mortT=3,elapsed=0,kills=0,lostPosts=0;
  const en=[],mort=[],cr=[],items=[],fx=[],tracers=[];
  const sphG=new THREE.SphereGeometry(.25,7,5);
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?66:52;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  function spark(x,y,z,col,n,sp,life){for(let i=0;i<n;i++){const m=new THREE.Mesh(sphG,MB(col,{transparent:true}));m.scale.setScalar(.3+Math.random()*.4);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.283,s=(sp||5)*(.4+Math.random()*.8);fx.push({m,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:2+Math.random()*(sp||5),t:0,life:(life||.5)*(.7+Math.random()*.6),g:14})}}
  function smoke(x,z,n,col){for(let i=0;i<n;i++){const m=new THREE.Mesh(sphG,MB(col||0x3a342c,{transparent:true,opacity:.7,depthWrite:false}));m.scale.setScalar(1.2+Math.random()*1.4);m.position.set(x+rnd(-1,1),.6,z+rnd(-1,1));scene.add(m);fx.push({m,vx:rnd(-1,1),vz:rnd(-1,1),vy:rnd(1.5,3),t:0,life:1.1+Math.random()*.8,g:-1.5,grow:1.6,smoke:1})}}
  function tracer(a,b,col,w,life){const L=a.distanceTo(b);const m=new THREE.Mesh(new THREE.BoxGeometry(w||.07,w||.07,L),MB(col||0xffe090,{transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.copy(a).lerp(b,.5);m.lookAt(b);scene.add(m);tracers.push({m,t:0,life:life||.09})}
  const mLight=new THREE.PointLight(0xffa850,0,34);scene.add(mLight);let mlT=0;
  function boom(x,z,big){sndBoom(big);spark(x,.8,z,0xffa040,big?16:9,big?9:6,.55);spark(x,.8,z,0xffe8a0,big?6:3,big?6:4,.35);smoke(x,z,big?5:3);mLight.position.set(x,2.5,z);mLight.intensity=big?3.2:2;mlT=.18}
  const dz=(x,z)=>Math.hypot(x-P.x,z-P.z);

  /* ---- 구덩이 · 불길 ---- */
  function addCrater(x,z,r,life){
    const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    const d=new THREE.Mesh(new THREE.CircleGeometry(r,18),MB(0x140d07));d.rotation.x=-Math.PI/2;d.position.y=.05;g.add(d);
    const rim=new THREE.Mesh(new THREE.RingGeometry(r*.96,r*1.28,18),M(0x7a6040,{side:THREE.DoubleSide}));rim.rotation.x=-Math.PI/2;rim.position.y=.07;g.add(rim);
    const inn=new THREE.Mesh(new THREE.CircleGeometry(r*.55,14),MB(0x070402));inn.rotation.x=-Math.PI/2;inn.position.y=.06;g.add(inn);
    const c={x,z,r,life:life===undefined?Infinity:life,fire:0,g,fl:[]};
    if(life!==undefined){c.fire=7;for(let k=0;k<3;k++){const f=new THREE.Mesh(new THREE.ConeGeometry(.42,1.5,6),MB(0xff7a20,{transparent:true,opacity:.9}));f.position.set(Math.cos(k*2.1)*r*.5,.75,Math.sin(k*2.1)*r*.5);g.add(f);c.fl.push(f)}}
    cr.push(c);return c}
  for(const c of CRAT)addCrater(c[0],c[1],c[2]);

  /* ---- 아이템 ---- */
  function dropItem(type,x,z){const m=crateMesh(type,SC*.9,scene,x,.28,z);const it={type,x,z,m,vy:3,y:.28,bm:beacon(x,z,ITEM[type].col,1.6,9)};items.push(it);return it}

  /* ---- 적 ---- */
  const posOf=id=>posts.find(p=>p.d.id===id);
  function spawnEnemy(pid,kind){
    const po=posOf(pid);let g,legs=null,arms=null;
    if(kind==='veh'){g=new THREE.Group();BX(2.7,1,4.4,M(0x5a5e48),0,.95,0,g);BX(2.9,.35,4.6,M(0x4a4e3c),0,.45,0,g);BX(1.5,.7,1.8,M(0x4a4e3c),0,1.75,.3,g);BX(.2,.2,2.2,M(0x2a2c24),0,1.8,-1.6,g);BX(.5,.14,.5,M(0xc02a20),0,1.52,2.3,g);
      for(const sx of [-1.45,1.45])for(const sz of [-1.5,0,1.5]){const w=CY(.62,.62,.5,M(0x1a1a18),sx,.62,sz,g,12);w.rotation.z=Math.PI/2}
      g.scale.setScalar(SC*.9)}
    else{const s=soldier(0x6a6a5a,0x3e3e34,0xc9a384);g=s.g;legs=s.legs;arms=s.arms}
    const sx=po.d.x+rnd(-7,7);g.position.set(sx,0,-60-Math.random()*4);g.rotation.y=0;scene.add(g);
    const e={k:kind,post:po,g,legs,arms,x:sx,z:g.position.z,tx:po.d.x+rnd(-3.6,3.6),tz:ZP-3.6-rnd(0,1.6),alive:true,dt:0,ph:Math.random()*6,sp:kind==='veh'?2.5+wv*.08:1.9+wv*.1+rnd(0,.5),dps:kind==='veh'?10:2.1,atk:false,shT:rnd(0,1)};
    en.push(e);return e}
  function killEnemy(e,how){if(!e.alive)return;e.alive=false;e.dt=0;kills++;if(e.k==='veh'){boom(e.x,e.z,true);spark(e.x,1.2,e.z,0xff7020,12,8,.7);e.fireT=0}else{spark(e.x,1.2,e.z,0xb04030,4,4,.35)}}
  function nearest(from,kind,range){let b=null,bd=range;for(const e of en){if(!e.alive||e.k!==kind)continue;const d=Math.hypot(e.x-from.x,e.z-(from.z===undefined?ZP:from.z));if(d<bd){bd=d;b=e}}return b}

  /* ---- 박격포 ---- */
  const ringG=new THREE.RingGeometry(2.95,3.2,40),discG=new THREE.CircleGeometry(1,28);
  function addMortar(x,z,t,tag){
    const ring=new THREE.Mesh(ringG,MB(0xff2a1a,{transparent:true,opacity:.95,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.09,z);scene.add(ring);
    const fill=new THREE.Mesh(discG,MB(0xff3020,{transparent:true,opacity:.35,side:THREE.DoubleSide}));fill.rotation.x=-Math.PI/2;fill.position.set(x,.08,z);fill.scale.setScalar(.05);scene.add(fill);
    mort.push({x,z,t:0,T:t,ring,fill,tag});sndWarn()}
  function explodeMortar(m){
    boom(m.x,m.z,true);shake=Math.max(shake,Math.min(.6,.7-dz(m.x,m.z)*.01));
    const d=dz(m.x,m.z);
    if(d<3.1&&P.inv<=0&&state==='play')hurt(P.x-m.x,P.z-m.z,'💥 박격포 직격!');
    if(m.tag){const po=m.tag;po.force=Math.max(0,po.force-3.5);posts[2].sup=Math.min(100,posts[2].sup+8);spark(po.d.x,1.5,ZP,0xffa040,6,6,.5)}
    if(!m.tag&&cr.filter(c=>c.life<1e8).length<7){const c=addCrater(m.x,m.z,1.9,16)}
    scene.remove(m.ring,m.fill);m.ring.material.dispose();m.fill.material.dispose()}

  /* ---- 플레이어 ---- */
  function hurt(kx,kz,txt){if(P.inv>0||state!=='play')return;P.hp--;P.inv=1.6;P.down=.9;shake=.5;dmg.style.opacity=1;sndHurt();const L=Math.hypot(kx,kz)||1;P.vx=kx/L*7;P.vz=kz/L*7;P.vy=5;
    if(P.hold){dropItem(P.hold,P.x+kx/L*1.8,P.z+kz/L*1.8);setPack(null);P.hold=null}say(txt||'💥 맞았다!',1.2);if(P.hp<=0)finish(false,'쓰러졌다… 보급이 끊겼다')}
  function fallIn(txt){P.stun=1.0;P.vx=P.vz=0;sndFall();const x=P.sx,z=P.sz;P.x=x;P.z=z;P.vy=0;if(P.hold){dropItem(P.hold,x+rnd(-1,1),z+rnd(-1,1));setPack(null);P.hold=null}spark(P.x,.6,P.z,0x7a5a38,6,3,.4);say(txt,1.2)}
  function blocked(x,z){if(x<-XM||x>XM||z<-39||z>ZD+4)return true;for(const w of WALLS){if(P.y<w[4]-.12&&x+.5>w[0]&&x-.5<w[1]&&z+.5>w[2]&&z-.5<w[3])return true}
    for(const p of posts){if(Math.abs(x-p.d.x)<5.8&&z<ZP+1.9&&z>ZP-3.5)return true}
    return false}
  function act(){
    if(state!=='play'||P.down>0||P.stun>0)return;
    for(const po of posts){if(po.fallen)continue;if(Math.hypot(P.x-po.zx,P.z-po.zz)<5.2){
      if(P.hold===po.d.need){deliver(po);return}
      if(P.hold){say('❌ '+po.d.name+'에는 '+ITEM[po.d.need].name+'이(가) 필요하다',1.4);return}}}
    for(const s of STN){if(Math.hypot(P.x-s.x,P.z-(ZD-.2))<3.4){if(P.hold===s.type){say('이미 들고 있다',1);return}if(P.hold)dropItem(P.hold,P.x+1.2,P.z+.5);P.hold=s.type;setPack(s.type);sndPick();say('📦 '+ITEM[s.type].name+' 적재!',1);return}}
    let b=null,bd=2.6;for(const it of items){const d=dz(it.x,it.z);if(d<bd){bd=d;b=it}}
    if(b){if(P.hold)dropItem(P.hold,P.x+1,P.z+.4);P.hold=b.type;setPack(b.type);scene.remove(b.m);scene.remove(b.bm);items.splice(items.indexOf(b),1);sndPick();return}
    if(P.hold){dropItem(P.hold,P.x+Math.sin(P.face)*1.5,P.z+Math.cos(P.face)*1.5);P.hold=null;setPack(null)}}
  function deliver(po){const t=po.d.need;P.hold=null;setPack(null);P.deliv++;sndReload();po.flash=1.2;
    if(t==='ammo'){po.sup=Math.min(100,po.sup+65);say('🟨 탄약 보급! 기관총이 다시 불을 뿜는다',1.8)}
    else if(t==='shell'){po.sup=Math.min(6,po.sup+3);say('🟥 대전차 포탄 장전!',1.8);setTimeout(()=>{const v=nearest(po.d,'veh',60);if(v&&state==='play'&&po.sup>=1){po.sup--;fireAT(po,v)}},500)}
    else{po.sup=Math.max(0,po.sup-55);po.force=Math.min(100,po.force+20);say('🟩 구급함 투입! 부상병이 일어선다',1.8)}
    spark(po.zx,2,po.zz,po.d.col,12,6,.6)}
  function fireAT(po,v){sndCannon();const a=po.ex.mz.clone(),b=new THREE.Vector3(v.x,1.2,v.z);tracer(a,b,0xffb050,.28,.16);spark(a.x,a.y,a.z,0xffe0a0,6,5,.3);po.flash=.6;killEnemy(v);shake=Math.max(shake,.25)}
  function say2(t,s){say(t,s)}

  /* ---- 웨이브 ---- */
  function startWave(){wv++;const d=WAVE[wv],q=[];
    for(let i=0;i<d.mg;i++)q.push(['mg','inf']);for(let i=0;i<d.at;i++)q.push(['at','inf']);for(let i=0;i<d.av;i++)q.push(['at','veh']);for(let i=0;i<d.md;i++)q.push(['med','inf']);
    for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]]}
    const n=q.length,span=Math.min(26,14+wv*3);spawnQ=q.map((e,i)=>({t:i*(span/n)+rnd(0,.6),post:e[0],kind:e[1]}));wvT=0;mortT=3.5;
    sndSiren();
    const lines=['','⚠️ 장갑차가 중앙으로 접근 중!','📻 좌측 기관총 진지 쪽 병력이 많다!','📻 박격포 사격이 거세진다!','🔥 최후의 총공세! 모든 진지를 사수하라!'];
    say('🪖 제 '+(wv+1)+'차 공세 시작'+(lines[wv]?'\n'+lines[wv]:''),3);msg.style.whiteSpace='pre-line'}
  function waveDone(){
    if(wv>=WAVES-1){finish(true);return}
    brk=7;P.hp=Math.min(HP,P.hp+1);for(const p of posts)p.force=Math.min(100,p.force+12);say('✅ '+(wv+1)+'차 공세 격퇴! 보급할 시간이다 (체력 +1)',3)}

  /* ---- 결과 ---- */
  function finish(ok,why){
    if(end)return;state='over';
    const avg=posts.reduce((a,p)=>a+Math.max(0,p.force),0)/3;
    const sc=ok?Math.round(1000+P.hp*100+avg*3):60+Math.max(0,wv)*80+P.deliv*20;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:Math.max(0,P.hp),wave:Math.max(1,wv+1),deliveries:P.deliv,kills,force:Math.round(avg)}};
    if(ok){sndWin();say('🎖️ 지원군 도착! 전선을 사수했다!',4)}
    setTimeout(()=>overlay(`<h2>${ok?'🎖️ 전선 사수 성공!':'💀 '+why}</h2><p>${ok?'지원군이 도착했다. 참호는 아직 우리 것이다.':'이번 방어선은 무너졌다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>공세 ${Math.max(1,wv+1)}/${WAVES} · 보급 ${P.deliv}회 · 격퇴 ${kills} · 남은 체력 ${'❤️'.repeat(Math.max(0,P.hp))||'없음'}</p>`,'▶ 결과 받기',done),ok?1400:700)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 한 프레임 ---- */
  function step(dt){
    clock+=dt;
    if(state==='play'||state==='over'){
      if(state==='play'){time+=dt;elapsed+=dt}
      /* 웨이브 진행 */
      if(state==='play'){
        if(!waveOn){brk-=dt;if(brk<=0){waveOn=true;startWave()}}
        else{wvT+=dt;while(spawnQ.length&&spawnQ[0].t<=wvT){const s=spawnQ.shift();spawnEnemy(s.post,s.kind)}
          if(!spawnQ.length&&en.every(e=>!e.alive)){waveOn=false;waveDone()}}
      }
      /* 박격포 발사 */
      if(state==='play'&&waveOn&&wvT>2.5){mortT-=dt;if(mortT<=0){mortT=Math.max(1.15,2.9-wv*.4)*rnd(.8,1.2);const r=Math.random();let x,z,tag=null;
        if(r<.55){x=clamp(P.x+P.vx*1.2+rnd(-3,3),-29,29);z=clamp(P.z+P.vz*1.2+rnd(-3,3),-27,ZD-5)}
        else if(r<.8){x=rnd(-28,28);z=rnd(-24,ZD-6)}
        else{tag=posts[Math.floor(Math.random()*3)];x=tag.d.x+rnd(-3,3);z=ZP+rnd(1,3)}
        addMortar(x,z,Math.max(1.5,2.0-wv*.1),tag)}}
      for(let i=mort.length-1;i>=0;i--){const m=mort[i];m.t+=dt;const k=m.t/m.T;m.fill.scale.setScalar(Math.max(.05,3.1*k));m.fill.material.opacity=.25+.3*Math.sin(m.t*14)*.5+.2*k;m.ring.material.opacity=.6+.4*Math.sin(m.t*18);
        if(m.t>=m.T){explodeMortar(m);mort.splice(i,1)}}
      /* 구덩이 수명 */
      for(let i=cr.length-1;i>=0;i--){const c=cr[i];if(c.life<1e8){c.life-=dt;if(c.fire>0){c.fire-=dt;c.fl.forEach((f,k)=>{f.visible=c.fire>0;f.scale.set(.8+.3*Math.sin(clock*18+k*2),.8+.5*Math.sin(clock*13+k),.8+.3*Math.sin(clock*18+k*2));f.position.y=.7*f.scale.y})}else c.fl.forEach(f=>f.visible=false);
          if(c.life<=0){scene.remove(c.g);cr.splice(i,1)}}}
      /* 플레이어 */
      if(state==='play'){
        P.inv=Math.max(0,P.inv-dt);P.down=Math.max(0,P.down-dt);P.stun=Math.max(0,P.stun-dt);
        let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
        const sp=P.hold?7.4:9.6;let moving=false;
        if(P.down>0){P.x=clamp(P.x+P.vx*dt,-XM,XM);P.z=clamp(P.z+P.vz*dt,-38,ZD+3);P.vx*=.9;P.vz*=.9}
        else if(P.stun>0){}
        else{if(L>.12){const nx=P.x+ix*sp*dt,nz=P.z+iz*sp*dt;if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.face=Math.atan2(ix,iz);moving=true}}
        if(keys.sp&&P.y<=.001&&P.down<=0&&P.stun<=0){P.vy=8.9;sndJump();keys.sp=0}
        P.vy-=22*dt;P.y+=P.vy*dt;if(P.y<=0){P.y=0;P.vy=0}
        P.moving=moving;
        /* 구덩이 · 불길 */
        if(P.y<.3&&P.down<=0&&P.stun<=0){
          let bad=null;for(const p of PITS){if(P.x>p[0]&&P.x<p[1]&&P.z>p[2]&&P.z<p[3])bad='참호 틈에 빠졌다!'}
          for(const c of cr){const d=dz(c.x,c.z);if(d<c.r){bad='포탄 구덩이에 빠졌다!';if(c.fire>0&&P.inv<=0)hurt(P.x-c.x,P.z-c.z,'🔥 불길에 휩싸였다!')}}
          if(bad&&P.down<=0)fallIn(bad);else if(!bad)if(P.y<=.001){P.sx=P.x;P.sz=P.z}}
      }
      /* 아이템 */
      for(const it of items){if(it.y>.28||it.vy>0){it.vy-=20*dt;it.y+=it.vy*dt;if(it.y<=.28){it.y=.28;it.vy=0}}it.m.position.y=it.y;it.bm.position.set(it.x,0,it.z);it.m.rotation.y+=dt*.6}
      /* 적 */
      for(let i=en.length-1;i>=0;i--){const e=en[i];
        if(!e.alive){e.dt+=dt;if(e.k==='inf'){e.g.rotation.x=Math.max(-1.5,-e.dt*7);if(e.dt>2.2)e.g.position.y-=dt*1.5;if(e.dt>3.6){scene.remove(e.g);en.splice(i,1)}}
          else{e.fireT=(e.fireT||0)+dt;if(e.dt<3&&Math.random()<dt*10)smoke(e.x+rnd(-1,1),e.z+rnd(-1,1),1);if(e.dt>3.2){scene.remove(e.g);en.splice(i,1)}}continue}
        const po=e.post;if(po.fallen)continue;
        const ddx=e.tx-e.x,ddz=e.tz-e.z,d=Math.hypot(ddx,ddz);
        if(d>.5){e.atk=false;e.x+=ddx/d*e.sp*dt;e.z+=ddz/d*e.sp*dt;e.g.rotation.y=Math.atan2(ddx,ddz);
          if(e.legs){const s=Math.sin(clock*9+e.ph)*.6;e.legs[0].rotation.x=s;e.legs[1].rotation.x=-s}}
        else{e.atk=true;e.g.rotation.y=Math.atan2(po.d.x-e.x,ZP-e.z);po.force-=e.dps*dt;if(po.d.id!=='med')posts[2].sup=Math.min(100,posts[2].sup+e.dps*dt*.28);else po.sup=Math.min(100,po.sup+e.dps*dt*.28);
          e.shT-=dt;if(e.shT<=0){e.shT=rnd(.35,.9);const a=new THREE.Vector3(e.x,1.4,e.z+.8),b=new THREE.Vector3(po.d.x+rnd(-3,3),1.3,ZP-1.4);tracer(a,b,0xffffff,.045,.07);spark(b.x,b.y,b.z,0xd8c090,2,2,.25);if(e.k==='veh'){spark(a.x,a.y,a.z,0xff9040,3,3,.2);if(Math.random()<.5)sndBoom(false)}}}
        e.g.position.set(e.x,e.k==='inf'&&d>.5?Math.abs(Math.sin(clock*9+e.ph))*.08:0,e.z)}
      /* 진지 전투 */
      if(state==='play'){for(const po of posts){
        if(po.fallen)continue;
        po.flash=Math.max(0,po.flash-dt);
        /* 소총 */
        po.rifT-=dt;if(po.rifT<=0){const t=nearest(po.d,'inf',16);if(t){po.rifT=.5*(1+(po.d.id==='med'?.4:0));killEnemy(t);tracer(new THREE.Vector3(po.d.x,1.6,ZP-2),new THREE.Vector3(t.x,1.2,t.z),0xffe090,.04,.07);sndGun()}else po.rifT=.2}
        if(po.d.id==='mg'){po.fireT-=dt;if(po.sup>0&&po.fireT<=0){const t=nearest(po.d,'inf',27);if(t){po.fireT=.24;po.sup=Math.max(0,po.sup-2.0);killEnemy(t);const a=po.ex.mz.clone(),b=new THREE.Vector3(t.x,1.2,t.z);tracer(a,b,0xffe090,.07,.08);spark(a.x,a.y,a.z,0xffd070,2,2,.15);po.flash=.12;sndGun();po.ex.gun.position.z=.25}else po.fireT=.15}}
        if(po.d.id==='at'){po.atT-=dt;if(po.sup>=1&&po.atT<=0){const v=nearest(po.d,'veh',36);if(v){po.atT=1.3;po.sup--;fireAT(po,v)}else po.atT=.2}}
        /* 의무 */
        if(po.d.id==='med'){if(po.sup>=100&&(spawnQ.length||en.some(e=>e.alive)))po.force-=4.5*dt}
        else{}
        if(posts[2].sup<55&&po.force<100)po.force=Math.min(100,po.force+1.1*dt);
        if(po.force<=0){po.fallen=true;po.fire.visible=true;boom(po.d.x,ZP,true);finish(false,po.d.name+'이(가) 함락되었다!');return}}
        /* 부상자는 전투 중 천천히 늘어난다 */
        if(en.some(e=>e.alive))posts[2].sup=Math.min(100,posts[2].sup+.35*dt)}
      /* 진지 연출 */
      for(const po of posts){const g=po.d.id;const sup=po.sup;
        po.low=g==='mg'?sup<22:g==='at'?sup<1:sup>62;
        const urgent=po.low&&!po.fallen&&(wv>=0);
        po.bub.visible=urgent&&Math.sin(clock*8)>-.3;po.bub.position.y=5.8+Math.sin(clock*6)*.4;
        const want=P.hold===po.d.need;po.ring.material.opacity=want?.75+.25*Math.sin(clock*10):(urgent?.55+.45*Math.sin(clock*9):.4);po.bm.visible=want||urgent;po.ring.scale.setScalar(1+.04*Math.sin(clock*5));
        const nAlive=Math.ceil(po.force/34);po.sold.forEach((s,k)=>{s.g.visible=k<nAlive+(po.d.id==='at'?0:0);const sw=Math.sin(clock*3+k);s.g.position.y=po.flash>0?Math.abs(sw)*.1:0;
          if(po.d.id==='med'){s.arms[0].rotation.x=-.6+Math.sin(clock*2+k)*.5;s.arms[1].rotation.x=-.6-Math.sin(clock*2+k)*.5}else{s.arms[0].rotation.x=-1.2;s.arms[1].rotation.x=-1.3}});
        if(po.ex.gun&&g==='mg'){po.ex.gun.position.z+=(0-po.ex.gun.position.z)*Math.min(1,dt*18);po.ex.gun.rotation.y=Math.sin(clock*(po.flash>0?60:0))*.01}
        if(po.ex.rack)po.ex.rack.forEach((r,k)=>{r[0].visible=r[1].visible=k<po.sup});
        if(po.ex.cots)po.ex.cots.forEach((c,k)=>{c.visible=po.sup>=14+k*17});
        po.g.position.y=0}
    }
    /* 효과 */
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.vy-=(f.g||12)*dt;f.m.position.y+=f.vy*dt;if(f.m.position.y<.1&&!f.smoke){f.m.position.y=.1;f.vy=0;f.vx*=.8;f.vz*=.8}
      if(f.grow)f.m.scale.multiplyScalar(1+f.grow*dt);const k=f.t/f.life;f.m.material.opacity=f.smoke?.7*(1-k):1-k;if(f.t>=f.life){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];t.t+=dt;t.m.material.opacity=Math.max(0,.95*(1-t.t/t.life));if(t.t>=t.life){scene.remove(t.m);t.m.geometry.dispose();t.m.material.dispose();tracers.splice(i,1)}}
    if(mlT>0){mlT-=dt;mLight.intensity=Math.max(0,mLight.intensity-dt*14)}else mLight.intensity=0;
    shake=Math.max(0,shake-dt*1.4);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    dmg.style.opacity=Math.max(0,parseFloat(dmg.style.opacity||0)-dt*1.8);
  }
  function draw(){
    /* 주인공 */
    meRoot.position.set(P.x,P.y,P.z);me.g.rotation.y=P.face;
    if(P.down>0){me.g.rotation.x=-1.35;meRoot.position.y=.4}else{me.g.rotation.x=0}
    const air=P.y>.05;
    if(state==='over'&&end&&end.stats.escaped)pose(me,'wave',clock);
    else if(P.moving&&state==='play'&&!air){P.ft+=.016;pose(me,'run',P.ft*(P.hold?.75:.95)*60*.016*1.0)}
    else if(air){pose(me,'run',clock*7)}
    else pose(me,'idle',clock);
    if(P.stun>0)me.g.rotation.z=Math.sin(clock*30)*.15;else me.g.rotation.z=0;
    helm.visible=true;backpack.rotation.x=P.moving?-.05:0;
    /* 보급고 · 진지 표식 */
    for(const sv of stnVis){const near=Math.hypot(P.x-sv.s.x,P.z-(ZD-.2))<3.4&&P.hold!==sv.s.type;sv.ring.material.opacity=near?1:.55+.2*Math.sin(clock*3);sv.sp.position.y=4.6+Math.sin(clock*3+sv.s.x)*.15}
    /* 카메라 */
    const tx=P.x*.75,tz=P.z;cam.position.x+=(tx-cam.position.x)*.12;cam.position.z+=((tz+14)-cam.position.z)*.12;cam.position.y=21;
    const sh=shake*shake*2.4;cam.position.x+=rnd(-1,1)*sh;
    cam.lookAt(cam.position.x*.92+tx*.08+(sh?rnd(-1,1)*sh:0),0,cam.position.z-13.5+(sh?rnd(-1,1)*sh:0));
    /* HUD */
    hpE.textContent=P.hp>0?'❤️'.repeat(P.hp):'💀';
    const alive=en.filter(e=>e.alive).length+spawnQ.length;
    midE.innerHTML=state==='ready'?'':`🪖 공세 ${Math.max(1,wv+1)}/${WAVES}<small>${!waveOn&&wv>=0?'재정비 — 보급하라':'남은 적 '+alive}</small>`;
    rtE.textContent='📦 '+P.deliv;
    posts.forEach((po,i)=>{const c=cardE[i],d=po.d;c.f.style.width=Math.max(0,po.force)+'%';
      let lab,frac;if(d.id==='mg'){lab='탄약 '+Math.round(po.sup);frac=po.sup/100}else if(d.id==='at'){lab='포탄 '+Math.floor(po.sup)+'발';frac=po.sup/6}else{lab='부상병 '+Math.round(po.sup)+'%';frac=po.sup/100}
      c.s.style.width=clamp(frac*100,0,100)+'%';c.t.textContent=po.fallen?'💥 함락':lab;c.c.classList.toggle('low',po.low&&!po.fallen&&wv>=0);c.c.classList.toggle('fall',po.fallen)});
    carryE.textContent=P.hold?'🎒 '+ITEM[P.hold].name+' (K: 투입 / 내려놓기)':'빈손 — 보급고에서 K로 짊어지기';
    /* 지도 */
    mg2.clearRect(0,0,70,98);const mx=x=>(x+31)/62*70,mz=z=>(z+40)/74*98;
    mg2.fillStyle='rgba(90,70,40,.5)';mg2.fillRect(0,mz(0.6),70,3);mg2.fillRect(0,mz(13.3),70,2);
    for(const c of cr){mg2.fillStyle=c.fire>0?'#ff7a20':'#2a1a0c';mg2.beginPath();mg2.arc(mx(c.x),mz(c.z),2.2,0,7);mg2.fill()}
    for(const m of mort){mg2.strokeStyle='#ff3a2a';mg2.beginPath();mg2.arc(mx(m.x),mz(m.z),4,0,7);mg2.stroke()}
    for(const e of en){if(!e.alive)continue;mg2.fillStyle=e.k==='veh'?'#f55':'#caa';mg2.fillRect(mx(e.x)-1,mz(e.z)-1,e.k==='veh'?4:2,e.k==='veh'?4:2)}
    for(const p of posts){mg2.fillStyle=p.fallen?'#f33':p.d.css;mg2.fillRect(mx(p.d.x)-4,mz(ZP)-2,8,4)}
    for(const s of STN){mg2.fillStyle='#'+ITEM[s.type].col.toString(16).padStart(6,'0');mg2.fillRect(mx(s.x)-3,mz(ZD)-1,6,3)}
    mg2.fillStyle='#fff';mg2.beginPath();mg2.arc(mx(P.x),mz(P.z),3,0,7);mg2.fill();
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[부사관 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  function startGame(){state='play';wv=-1;say('📦 보급고에서 물자를 챙겨 전방으로!',2.4)}
  window.__ncoDbg={P,posts,en,mort,cr,items,keys,STN,act,deliver,step:dt=>{step(dt);},draw,get state(){return state},get wv(){return wv},get brk(){return brk},get spawnQ(){return spawnQ},finish:(a,b)=>finish(a,b),cleanup:()=>cleanup(),cam};
  rdFont();overlay(`<h2 class="howh">🪖 보급병의 새벽</h2><p>전방 진지의 탄약이 바닥났다.<br>포화를 뚫고 전달해 다섯 번의 공세를 버텨라!</p><p>W A S D 달리기 · Space 점프 · K 들기 / 넣기<br>노랑 왼쪽, 빨강 가운데, 초록 오른쪽. 붉은 원은 박격포다!</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_nco={title:'부사관 게임',run};
})();
