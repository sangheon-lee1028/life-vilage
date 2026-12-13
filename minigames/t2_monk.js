/* ===== 🪷 스님 게임 — 계곡 징검다리와 물결 파동 건너기 (직업별 미니게임 · 스님 3→4단계) =====
 * 3D 게임. 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 감로수 물병을 지고 계곡을 건넌다.
 * 새벽 예불에 쓸 약수를 길어 사찰로 돌아가는 길. 밤비로 불어난 계곡의 징검다리를 건너 돌계단에 오르면 성공.
 * 조작: W A S D 이동 · 스페이스 점프 (폰: 왼쪽 조이스틱 + 오른쪽 점프 버튼)
 *   · 상류에서 큰 물결(하얀 포말)이 주기적으로 밀려와 낮은 바위를 덮는다. 덮인 바위에 서 있으면 휩쓸려 구간 출발점으로 떠내려간다.
 *     → 물결이 오면 높은 바위(큰 바위)로 피하고, 물이 빠지면 건너라. 화면 위 안내가 타이밍을 알려 준다.
 *   · 물에 젖은 이끼 바위는 미끄럽다(관성). 반대 방향키로 브레이크를 걸어 중심을 잡아라.
 *   · 어떤 바위는 스스로 잠겼다 떠오른다(보글보글 거품이 신호).
 * 물병은 휩쓸릴 때마다 한 모금씩 쏟아진다(5모금). 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 물 ×150 + 빨리 건넌 보너스(최대 300). 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const BH=.9,XMAX=11.2,SPD=5.2;
/* 계곡 셋: z0(남쪽 가장자리) → z1(북쪽 가장자리), 물결 주기 P·속도 V·첫 물결 시각 off */
const SEC=[{z0:4,z1:-10,P:10,V:7,off:3.5},{z0:-14,z1:-28,P:9,V:8,off:6},{z0:-32,z1:-46,P:8,V:9,off:7.5}];
const BANKS=[{z0:14,z1:4},{z0:-10,z1:-14},{z0:-28,z1:-32},{z0:-46,z1:-52}];
/* 징검다리: x,z,반지름,종류  n 마른 바위 · m 이끼(미끄럼) · b 큰 바위(물결에도 안 잠김) · p 잠겼다 떠오르는 바위 */
const ST=[
 [0,2.2,1.4,'n'],[-3,0,1.2,'n'],[2.8,-.3,1.2,'m'],[0,-2.7,1.5,'b'],[-3.4,-4.5,1.2,'m'],[3,-5.1,1.2,'n'],[.2,-7,1.2,'n'],[-2.6,-8.3,1.15,'n'],
 [-2,-15.6,1.3,'n'],[2.5,-17.4,1.2,'m'],[-.5,-19.3,1.3,'p'],[-3.8,-21,1.2,'m'],[.6,-22.6,1.5,'b'],[4,-23.4,1.2,'p'],[1,-25.5,1.2,'m'],[-2.4,-26.9,1.2,'n'],
 [2,-33.6,1.3,'m'],[-1.5,-35.2,1.2,'p'],[-4.2,-37.2,1.2,'m'],[-.8,-38.8,1.5,'b'],[2.8,-40.3,1.1,'m'],[0,-42,1.1,'p'],[-3,-43.6,1.1,'m'],[1,-44.9,1.2,'n']];
const STEPS=5,STEP_Z=-52,STEP_D=1.2,STEP_H=.4;
const CSS=`#mgMonk{position:absolute;inset:0;background:#b9c9cf;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgMonk canvas{display:block;width:100%;height:100%}
#mgMonk .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px rgba(0,30,40,.9)}
#mgMonk .hud b{font-size:21px;white-space:nowrap}
#mgMonk .hud .mid{text-align:center;font-size:17px;max-width:62%}
#mgMonk .hud .mid .wv{display:block;margin-top:4px;padding:5px 14px;border-radius:999px;background:rgba(10,40,60,.62);font-size:18px;border:1px solid rgba(255,255,255,.25)}
#mgMonk .hud .mid .wv.warn{background:rgba(190,120,0,.8)}#mgMonk .hud .mid .wv.bad{background:rgba(200,30,30,.85);animation:mkp .5s infinite alternate}#mgMonk .hud .mid .wv.ok{background:rgba(20,150,110,.82)}
@keyframes mkp{to{transform:scale(1.06)}}
#mgMonk .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:25px;text-shadow:0 3px 10px rgba(0,30,40,.95);pointer-events:none;opacity:0;transition:opacity .35s;padding:0 16px}
#mgMonk .msg.on{opacity:1}
#mgMonk .wl{position:absolute;left:0;top:0;bottom:0;width:20%;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,.75),rgba(255,255,255,0));opacity:0}
#mgMonk .flash{position:absolute;inset:0;pointer-events:none;background:#e8fbff;opacity:0}
#mgMonk .ov{--a:#7ee0c3;--b:#ffd27a;position:absolute;inset:0;background:rgba(6,24,32,.78);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgMonk .ov h2{margin:0;font-size:32px;color:#ffe08a;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgMonk .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgMonk .ov b{font-weight:800;color:#fff3b0}
#mgMonk .ov .keys{font-size:15px;color:#d8f4ee}
#mgMonk .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0a2a36}
#mgMonk .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgMonk .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(6,22,30,.3),rgba(6,22,30,.62));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.35)}
#mgMonk .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgMonk .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgMonk .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgMonk .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgMonk .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgMonk .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(6,20,30,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgMonk .ic ul.rl li.w{border-left-color:var(--b)}
#mgMonk .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#08242c;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgMonk .ic ul.rl li.w i{background:var(--b);box-shadow:0 0 12px var(--b)}
#mgMonk .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#08242c;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.4);animation:mkbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes mkbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgMonk .ov{padding:20px 16px 44px}#mgMonk .ic{gap:10px;padding:26px 22px 22px}#mgMonk .ic h2{font-size:34px}#mgMonk .ic p.lead{font-size:18px;line-height:1.4}#mgMonk .ic ul.rl{gap:6px}#mgMonk .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgMonk .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgMonk .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgMonk .ic h2{font-size:36px}#mgMonk .ic ul.rl li{font-size:16px}}
#mgMonk .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.5);display:none}
#mgMonk .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.6)}
#mgMonk .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:96px;height:96px;border-radius:50%;background:rgba(126,224,195,.4);border:2px solid rgba(126,224,195,.95);display:none;align-items:center;justify-content:center;font-size:20px}
@media (pointer:coarse){#mgMonk .stick{display:block}#mgMonk .jump{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
const rnd=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}})();
function waterTex(){return canvasTex(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a8fa8');gr.addColorStop(1,'#1f7a96');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){g.strokeStyle=`rgba(255,255,255,${.05+Math.random()*.16})`;g.lineWidth=1+Math.random()*2;const x=Math.random()*w,y=Math.random()*h,l=14+Math.random()*50;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y-3,x+l*.6,y+3,x+l,y);g.stroke();if(x+l>w){g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w+l*.3,y-3,x-w+l*.6,y+3,x-w+l,y);g.stroke()}}},9,2)}
function bedTex(){return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#3a4a48';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle=`rgba(${60+Math.random()*80|0},${70+Math.random()*70|0},${70+Math.random()*60|0},.8)`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,3+Math.random()*7,2+Math.random()*5,Math.random()*3,0,7);g.fill()}},12,3)}
function rockTex(moss){return canvasTex(128,128,(g,w,h)=>{g.fillStyle=moss?'#5a6a4a':'#8b8d8a';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const m=Math.random()<.5;g.fillStyle=m?`rgba(50,55,50,${Math.random()*.25})`:`rgba(230,230,220,${Math.random()*.16})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*9,2+Math.random()*4)}
  if(moss){for(let i=0;i<46;i++){g.fillStyle=`rgba(${40+Math.random()*40|0},${110+Math.random()*60|0},${40+Math.random()*30|0},${.35+Math.random()*.4})`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,4+Math.random()*12,0,7);g.fill()}}
  else{for(let i=0;i<10;i++){g.fillStyle='rgba(70,120,60,.4)';g.beginPath();g.arc(Math.random()*w,Math.random()*h,3+Math.random()*7,0,7);g.fill()}}},1,1)}
function grassTex(){return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#5e8f48';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.strokeStyle=`rgba(${60+Math.random()*60|0},${130+Math.random()*60|0},${50+Math.random()*30|0},.7)`;g.lineWidth=1;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*3-1.5,y-4-Math.random()*6);g.stroke()}},6,6)}
function skyTex(){return canvasTex(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6f9fd0');gr.addColorStop(.45,'#b9cfe0');gr.addColorStop(.72,'#f6d9bd');gr.addColorStop(1,'#ffe8cc');g.fillStyle=gr;g.fillRect(0,0,w,h)},1,1)}
function ridgeTex(col,amp,seed){return canvasTex(1024,256,(g,w,h)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);let y=h*.55;for(let x=0;x<=w;x+=8){y=h*.5+Math.sin(x*.011+seed)*amp+Math.sin(x*.031+seed*2)*amp*.5+Math.sin(x*.0043+seed*3)*amp*1.2;g.lineTo(x,y)}g.lineTo(w,h);g.closePath();g.fill()},1,1)}
function mkRock(r,hgt,moss,bould){const geo=new THREE.CylinderGeometry(r*.88,r*1.08,hgt,10,2);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),L=Math.hypot(x,z);if(L>.01){const k=1+(rnd()-.5)*(bould?.3:.2);p.setX(i,x*k);p.setZ(i,z*k);if(y<hgt/2-.01)p.setY(i,y+(rnd()-.5)*.18)}}geo.computeVertexNormals();return geo}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMonkCss')){const s=document.createElement('style');s.id='mgMonkCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgMonk';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xdfe6e4);scene.fog=new THREE.Fog(0xdde4e0,26,92);
  const cam=new THREE.PerspectiveCamera(52,1,.1,400);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,cs)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);m.castShadow=cs!==false;m.receiveShadow=true;(par||scene).add(m);return m};
  scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a7a5a,.72));
  const sun=new THREE.DirectionalLight(0xffe2b8,1.0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-20;sc.right=20;sc.top=20;sc.bottom=-20;sc.near=1;sc.far=70;sun.shadow.bias=-.0006;scene.add(sun,sun.target);
  /* 소리: 계곡 물소리(끊임없이) + 큰 물결이 다가오는 우르릉 소리 */
  let AC=null,wsG=null,wvG=null;
  const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noiseSrc(a,kind){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5}else d[i]=w}const s=a.createBufferSource();s.buffer=b;s.loop=true;return s}
  function startAudio(){const a=ac();if(!a||wsG)return;
    const s1=noiseSrc(a,'white'),f1=a.createBiquadFilter();f1.type='bandpass';f1.frequency.value=2200;f1.Q.value=.5;wsG=a.createGain();wsG.gain.value=.05;s1.connect(f1);f1.connect(wsG);wsG.connect(a.destination);s1.start();
    const s2=noiseSrc(a,'brown'),f2=a.createBiquadFilter();f2.type='lowpass';f2.frequency.value=380;wvG=a.createGain();wvG.gain.value=0;s2.connect(f2);f2.connect(wvG);wvG.connect(a.destination);s2.start()}
  function splashSnd(v){const a=ac();if(!a)return;const t=a.currentTime,n=a.sampleRate*.4,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;const g=a.createGain();g.gain.value=v||.3;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tick(){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(220,t+.08);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.12)}
  function templeBell(){const a=ac();if(!a)return;const t=a.currentTime;[[110,.5],[221,.3],[333,.16],[447,.1]].forEach(f=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f[0];g.gain.setValueAtTime(f[1]*.7,t);g.gain.exponentialRampToValueAtTime(.001,t+3.4);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+3.5)})}

  /* ---- 하늘 · 먼 산 ---- */
  const sky=new THREE.Mesh(new THREE.SphereGeometry(180,16,12),new THREE.MeshBasicMaterial({map:skyTex(),side:THREE.BackSide,fog:false,depthWrite:false}));scene.add(sky);
  [[-110,70,'#9fb4c4',9,1,.5],[-135,85,'#b0c2cf',12,3,.65],[-165,100,'#c4d2da',14,5,.8]].forEach(r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(420,100),new THREE.MeshBasicMaterial({map:ridgeTex(r[2],r[3]*2.2,r[4]),transparent:true,fog:false,depthWrite:false}));m.position.set(0,r[1]*.28,r[0]);scene.add(m)});
  const sunG=new THREE.Mesh(new THREE.CircleGeometry(24,24),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.55,fog:false,blending:THREE.AdditiveBlending,depthWrite:false}));sunG.position.set(38,26,-120);scene.add(sunG);

  /* ---- 땅 · 언덕 · 계곡 바닥 ---- */
  const grassM=new THREE.MeshLambertMaterial({map:grassTex()});
  const hillH=x=>1+Math.max(0,Math.abs(x)-11)*.22;
  for(const sx of[-1,1]){const g=new THREE.PlaneGeometry(40,150,8,1);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=sx*(11+(p.getX(i)+20)),y=hillH(x);p.setX(i,x);p.setY(i,y+(rnd()-.5)*.1)}g.computeVertexNormals();const m=new THREE.Mesh(g,grassM);m.position.z=-30;m.receiveShadow=true;scene.add(m);
    BX(1.6,5,150,M(0x5e605a),sx*11.9,.4,-30,null,false)}
  const bedM=new THREE.MeshLambertMaterial({map:bedTex()});
  const waterTx=waterTex(),waters=[];
  const waterM=new THREE.MeshPhongMaterial({map:waterTx,color:0xd8f4ff,specular:0xffffff,shininess:90,transparent:true,opacity:.86});
  SEC.forEach((s,k)=>{const len=s.z0-s.z1,zc=(s.z0+s.z1)/2;
    const bed=new THREE.Mesh(new THREE.PlaneGeometry(23,len),bedM);bed.rotation.x=-Math.PI/2;bed.position.set(0,-1.1,zc);bed.receiveShadow=true;scene.add(bed);
    const g=new THREE.PlaneGeometry(24.4,len,70,10);g.rotateX(-Math.PI/2);const w=new THREE.Mesh(g,waterM);w.position.set(0,0,zc);w.receiveShadow=true;scene.add(w);
    waters.push({m:w,g,zc,len})});
  /* 물이 흐르는 먼 상류 폭포 */
  const wf=new THREE.Mesh(new THREE.PlaneGeometry(4,26),MB(0xeaffff,{transparent:true,opacity:.7}));wf.position.set(-24,12,-18);wf.rotation.y=.5;scene.add(wf);

  /* ---- 둑(쉼터) · 돌계단 · 사찰 ---- */
  const bankSide=M(0x6a6a62),flowerCols=[0xfff2a0,0xffffff,0xd9a0ff,0xff9fc0,0xffc060];
  BANKS.forEach((b,i)=>{const len=b.z0-b.z1,zc=(b.z0+b.z1)/2;const top=BX(24,BH,len,grassM,0,BH/2-0.0,zc);top.castShadow=false;
    BX(24.2,.3,len+.1,M(0x5a5a52),0,-.05,zc,null,false);
    /* 가장자리 돌 */
    for(let k=0;k<9;k++){const r=.5+rnd()*.5;const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),M(0x7a7c78));rk.position.set(-10+k*2.5+rnd(),BH-.1,(i%2?b.z0:b.z1)+(rnd()-.5)*.5);rk.scale.y=.6;rk.castShadow=true;scene.add(rk)}});
  const stepM=M(0x9a9a92);const steps=[];
  for(let i=0;i<STEPS;i++){const z0=STEP_Z-i*STEP_D,top=BH+STEP_H*(i+1);BX(16-i*.6,top,STEP_D,stepM,0,top/2,z0-STEP_D/2);steps.push({z0,z1:z0-STEP_D,top})}
  const platTop=BH+STEP_H*(STEPS+1);BX(26,platTop,40,M(0x8a8a82),0,platTop/2,-52-STEPS*STEP_D-20);
  const tz=-52-STEPS*STEP_D-7;
  /* 일주문(사찰 문) */
  const red=M(0xa8301e),dk=M(0x3a3a40),wood=M(0x7a4a2a);
  for(const sx of[-1,1]){BX(.9,6,.9,red,sx*4.2,platTop+3,tz);BX(.9,6,.9,red,sx*7.4,platTop+3,tz)}
  BX(18,.5,1.2,wood,0,platTop+5.6,tz);BX(18,.4,1,red,0,platTop+4.4,tz);
  const rf=BX(21,.7,3.4,dk,0,platTop+6.2,tz);const rf2=BX(23,.5,2.6,dk,0,platTop+6.8,tz);const rf3=BX(10,.5,2,dk,0,platTop+7.35,tz);
  for(const sx of[-1,1]){const t=BX(2.2,.4,2,dk,sx*11.2,platTop+6.55,tz);t.rotation.z=-sx*.5}
  BX(5,1.2,.3,M(0x20202a),0,platTop+5,tz+.5);
  /* 본당 */
  const hz=tz-14;for(const sx of[-1,1])for(const sz of[-1,1])BX(1,7,1,red,sx*8,platTop+3.5,hz+sz*5);
  BX(19,6.4,11,M(0xd8c8a0),0,platTop+3.2,hz,null,false);BX(24,.9,15,dk,0,platTop+7.1,hz);BX(17,.8,12,dk,0,platTop+7.9,hz);BX(9,.8,9,dk,0,platTop+8.6,hz);
  const hallL=new THREE.PointLight(0xffc880,1.4,28,1.4);hallL.position.set(0,platTop+3,hz+7);scene.add(hallL);
  BX(6,4.2,.3,M(0x5a3a22),0,platTop+2.2,hz+5.6);
  /* 석등 · 연등 */
  const lamps=[];
  function stoneLantern(x,z,y){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);BX(.9,.3,.9,stepM,0,.15,0,g);BX(.35,1,.35,stepM,0,.8,0,g);BX(1,.5,1,stepM,0,1.55,0,g);const f=new THREE.Mesh(new THREE.BoxGeometry(.5,.4,.5),MB(0xffe2a0));f.position.y=1.55;g.add(f);BX(1.4,.3,1.4,stepM,0,2,0,g);BX(.6,.3,.6,stepM,0,2.25,0,g);
    const l=new THREE.PointLight(0xffd890,.5,10,1.6);l.position.y=1.6;g.add(l);lamps.push({f,l})}
  stoneLantern(-6,STEP_Z+1,BH);stoneLantern(6,STEP_Z+1,BH);stoneLantern(-5,-52-STEPS*STEP_D-1,platTop);stoneLantern(5,-52-STEPS*STEP_D-1,platTop);
  const lcols=[0xff6a8a,0xffc84a,0x7ae0a0,0xff9a4a,0xb08aff];
  for(let i=0;i<14;i++){const x=-8+i*1.23,y=platTop+4+Math.sin(i*.9)*.25;const c=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),MB(lcols[i%5]));c.position.set(x,y,tz+1);c.scale.y=1.2;scene.add(c);
    const l2=new THREE.Mesh(new THREE.SphereGeometry(.6,8,6),MB(lcols[i%5],{transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));l2.position.copy(c.position);scene.add(l2)}

  /* ---- 징검다리 ---- */
  const mossM=new THREE.MeshPhongMaterial({map:rockTex(true),color:0x9aa88a,specular:0x9fdfc0,shininess:60,emissive:0x05140a});
  const dryM=new THREE.MeshLambertMaterial({map:rockTex(false)});
  const bouldM=new THREE.MeshLambertMaterial({map:rockTex(false),color:0xb8b8b0});
  const TOPS={n:.38,m:.38,p:.38,b:1.4};
  const stones=ST.map((s,i)=>{const t=s[3],H=t==='b'?3:1.6,geo=mkRock(s[2],H,t==='m',t==='b');
    const mesh=new THREE.Mesh(geo,t==='m'?mossM:(t==='b'?bouldM:dryM));mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);mesh.position.set(s[0],TOPS[t]-H/2,s[1]);mesh.rotation.y=rnd()*6;
    const ring=new THREE.Mesh(new THREE.RingGeometry(s[2]*.95,s[2]*1.45,24),MB(0xffffff,{transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(s[0],.06,s[1]);scene.add(ring);
    /* 물에 닿는 하얀 포말 띠 */
    if(t==='m'){for(let k=0;k<5;k++){const a=k/5*6.283,c=new THREE.Mesh(new THREE.CircleGeometry(.22,6),MB(0x7aff9a,{transparent:true,opacity:.0}));c.rotation.x=-Math.PI/2}}
    return{x:s[0],z:s[1],r:s[2],t,top:TOPS[t],mesh,ring,H,ph:i*1.7+rnd()*3,sink:0}});
  /* 꽃 · 풀 · 나무 (InstancedMesh) */
  function inst(geo,mat,n,place,cs){const im=new THREE.InstancedMesh(geo,mat,n);const d=new THREE.Object3D();for(let i=0;i<n;i++){place(d,i);d.updateMatrix();im.setMatrixAt(i,d.matrix);if(im.instanceColor!==undefined||true){}}im.instanceMatrix.needsUpdate=true;im.castShadow=!!cs;scene.add(im);return im}
  const FL=380;const flowers=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,5,4),new THREE.MeshLambertMaterial({color:0xffffff}),FL);const d0=new THREE.Object3D(),cc=new THREE.Color();
  for(let i=0;i<FL;i++){const side=rnd()<.5?-1:1;let x,z,y;if(rnd()<.55){x=(rnd()-.5)*22;const b=BANKS[(rnd()*4)|0];z=b.z1+rnd()*(b.z0-b.z1);y=BH+.1}else{x=side*(11.5+rnd()*16);z=14-rnd()*78;y=hillH(x)+.1}
    d0.position.set(x,y,z);d0.scale.setScalar(.7+rnd()*.8);d0.updateMatrix();flowers.setMatrixAt(i,d0.matrix);cc.setHex(flowerCols[(rnd()*5)|0]);flowers.setColorAt(i,cc)}
  scene.add(flowers);
  const NT=70;const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.22,.34,3.4,6),M(0x5a4030),NT),crown1=new THREE.InstancedMesh(new THREE.ConeGeometry(1.9,3.4,7),M(0x2f6a3a),NT),crown2=new THREE.InstancedMesh(new THREE.ConeGeometry(1.5,3,7),M(0x347a42),NT),crown3=new THREE.InstancedMesh(new THREE.ConeGeometry(1,2.4,7),M(0x3b8a4a),NT);
  for(let i=0;i<NT;i++){const side=i%2?-1:1,x=side*(13+rnd()*17),z=15-rnd()*80,y=hillH(x),s=.8+rnd()*.9;
    d0.rotation.set(0,rnd()*6,0);d0.scale.setScalar(s);
    d0.position.set(x,y+1.7*s,z);d0.updateMatrix();trunks.setMatrixAt(i,d0.matrix);
    d0.position.set(x,y+4*s,z);d0.updateMatrix();crown1.setMatrixAt(i,d0.matrix);
    d0.position.set(x,y+5.8*s,z);d0.updateMatrix();crown2.setMatrixAt(i,d0.matrix);
    d0.position.set(x,y+7.3*s,z);d0.updateMatrix();crown3.setMatrixAt(i,d0.matrix)}
  d0.rotation.set(0,0,0);scene.add(trunks,crown1,crown2,crown3);
  /* 단풍나무 몇 그루 */
  for(let i=0;i<12;i++){const x=(i%2?-1:1)*(12.5+rnd()*5),z=12-rnd()*62,y=hillH(x);const t=BX(.4,2.4,.4,M(0x5a4030),x,y+1.2,z,null,false);for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5-k*.2,0),M([0xe0702a,0xd0452a,0xe8a030][i%3]));c.position.set(x+(rnd()-.5)*.6,y+3+k*.8,z+(rnd()-.5)*.6);scene.add(c)}}
  /* 안개 */
  const mists=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(26,5),MB(0xffffff,{transparent:true,opacity:.1,depthWrite:false}));m.position.set((rnd()-.5)*20,1.6,14-i*8);m.rotation.x=-.2;scene.add(m);mists.push({m,ph:rnd()*6,z:m.position.z})}

  /* ---- 파도 포말 막대 ---- */
  const foamM=MB(0xffffff,{transparent:true,opacity:.92}),waveBars=SEC.map((s,k)=>{const g=new THREE.Group();const len=s.z0-s.z1;
    for(let i=0;i<22;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.5+rnd()*.5,7,6),foamM);f.position.set((rnd()-.5)*1.2,.2,(rnd()-.5)*len);g.add(f)}
    const wall=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,len),MB(0xe8fbff,{transparent:true,opacity:.55}));wall.position.y=.2;g.add(wall);
    g.position.set(-99,0,(s.z0+s.z1)/2);scene.add(g);return g});

  /* ---- 캐릭터 + 물병 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function mkMe(){if(W3.person)return W3.person({male,age:Math.max(24,Math.min(40,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'스님',noProp:true,outfit:Object.assign({},SS.outfit||{})});return null}
  let me=mkMe();
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x8a6a4a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const bot=new THREE.Group();bot.position.set(0,PH*.55,-.42);me.g.add(bot);
  const jug=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,.62,10),M(0xb8855a));bot.add(jug);const jn=new THREE.Mesh(new THREE.CylinderGeometry(.1,.2,.2,8),M(0xb8855a));jn.position.y=.4;bot.add(jn);
  const wat=new THREE.Mesh(new THREE.CylinderGeometry(.19,.24,.5,10),MB(0x6ad8ff,{transparent:true,opacity:.85}));wat.position.y=-.02;bot.add(wat);
  const jl=new THREE.PointLight(0x9ae8ff,.35,5);jl.position.y=.2;bot.add(jl);
  const shadowBlob=new THREE.Mesh(new THREE.CircleGeometry(.55,12),MB(0x000000,{transparent:true,opacity:.28,depthWrite:false}));shadowBlob.rotation.x=-Math.PI/2;scene.add(shadowBlob);

  /* ---- 입력 ---- */
  const keys={};let jumpQ=0,joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)){e.preventDefault();e.stopPropagation()}if(k===' '){if(!e.repeat)jumpQ=.16}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const jb=document.createElement('div');jb.className='jump';jb.textContent='점프';
  wrap.append(stick,jb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  jb.addEventListener('pointerdown',e=>{e.preventDefault();jumpQ=.16});

  /* ---- 화면 ---- */
  const wl=document.createElement('div');wl.className='wl';wrap.appendChild(wl);
  const flash=document.createElement('div');flash.className='flash';wrap.appendChild(flash);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="bt"></b><div class="mid"><span class="sc"></span><span class="wv"></span></div><b class="sp"></b>';wrap.appendChild(hud);
  const btE=hud.querySelector('.bt'),scE=hud.querySelector('.sc'),wvE=hud.querySelector('.wv'),spE=hud.querySelector('.sp');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 물 높이 · 바닥 ---- */
  const prof=t=>{if(t<0)return 0;if(t<.35)return .8*Math.sin(t/.35*Math.PI/2);if(t<1.5)return .8;if(t<2.6)return .8*(1-(t-1.5)/1.1);return 0};
  const tau=(s,x,t,n)=>t-(s.off+n*s.P)-(x+26)/s.V;
  function lvl(k,x,t){const s=SEC[k],n0=Math.floor((t-s.off)/s.P);let m=0;for(let n=n0-1;n<=n0;n++)if(n>=0)m=Math.max(m,prof(tau(s,x,t,n)));return m}
  const ripple=(x,z,t)=>Math.sin(x*.7+t*2.1+z*.5)*.03+Math.sin(x*1.6-t*3.3)*.015;
  function secOfZ(z){for(let k=0;k<3;k++)if(z<=SEC[k].z0+.01&&z>=SEC[k].z1-.01)return k;return -1}
  function stoneTop(s,t){if(s.t!=='p')return s.top;const C=6.4,u=((t+s.ph)%C+C)%C;if(u<3.4)return .38;if(u<3.9)return .38-.68*((u-3.4)/.5);if(u<5.8)return -.3;return -.3+.68*((u-5.8)/.6)}
  /* (x,z) 에서 디딜 수 있는 가장 높은 면 */
  function surf(x,z,t){let top=-99,type=null,st=null;
    for(const b of BANKS)if(z<=b.z0&&z>=b.z1&&Math.abs(x)<=24){if(BH>top){top=BH;type='g'}}
    for(const s of steps)if(z<=s.z0&&z>=s.z1){if(s.top>top){top=s.top;type='g'}}
    if(z<-52-STEPS*STEP_D){if(platTop>top){top=platTop;type='g'}}
    for(const s of stones){const dx=x-s.x,dz=z-s.z;if(dx*dx+dz*dz<(s.r*.93)*(s.r*.93)){const tp=stoneTop(s,t);if(tp>top){top=tp;type=s.t;st=s}}}
    return{top,type,st}}

  /* ---- 상태 ---- */
  const P={x:0,z:10,y:BH,vy:0,vx:0,vz:0,yaw:Math.PI,grounded:true,coy:0,cover:0,swept:0,sx:0,sz:10,bottle:5,ft:0,last:{top:BH,type:'g'},slide:0};
  let time=0,state='ready',clock=0,shake=0,end=null,sweeps=0,mossTold=false,bigTold=false,bank=0;
  const camT={x:0,z:10};
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();camK=Math.max(1,1.35/cam.aspect)};
  let camK=1;const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  /* 물방울 */
  const drops=[];const dropG=new THREE.SphereGeometry(.09,6,5),dropM=MB(0xffffff,{transparent:true,opacity:.9});
  function splash(x,y,z,n,pw){for(let i=0;i<n;i++){const m=new THREE.Mesh(dropG,dropM);m.position.set(x,y,z);m.scale.setScalar(.7+Math.random()*1.4);scene.add(m);const a=Math.random()*6.283,sp=1+Math.random()*(pw||3);drops.push({m,vx:Math.cos(a)*sp,vz:Math.sin(a)*sp,vy:2.5+Math.random()*(pw||3),t:0})}}
  function startGame(){startAudio();state='play';say('🪷 약수를 지키며 계곡을 건너라',2.6)}
  function finish(ok,why){
    if(end)return;state='over';
    const bonus=Math.max(0,300-Math.max(0,time-150)*1.5);
    const sc=ok?Math.round(1000+P.bottle*150+bonus):100+bank*120;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,water:P.bottle,sweeps,time:Math.round(time)}};
    if(ok)templeBell();
    setTimeout(()=>overlay(`<h2>${ok?'🪷 감로수를 무사히 전했다!':'💧 '+why}</h2><p>${ok?'새벽 예불 전에 사찰 돌계단에 올라섰다.':'물병이 텅 비어 버렸다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffe08a">${g}</b> · ${sc}점<br>남은 물 ${'💧'.repeat(Math.max(0,P.bottle))||'없음'} · 휩쓸린 횟수 ${sweeps} · 걸린 시간 ${Math.round(time)}초</p>`,'▶ 결과 받기',done),ok?1200:500)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function sweep(why){
    if(P.swept>0||state!=='play')return;P.swept=1.15;P.sx=P.x;P.bottle--;sweeps++;shake=.45;splash(P.x,.4,P.z,26,5);splashSnd(.5);flash.style.opacity=.7;
    say(why||'🌊 물살에 휩쓸렸다!',1.6)}
  function respawn(){
    const k=secOfZ(P.z+0.0);let bz=BANKS[0];const sk=k<0?(P.z<-46?3:0):k;const b=BANKS[Math.max(0,Math.min(3,sk))];
    P.x=0;P.z=(b.z0+b.z1)/2;if(sk===0)P.z=Math.min(P.z,9);P.y=BH;P.vx=P.vz=P.vy=0;P.swept=0;P.cover=0;P.yaw=Math.PI;P.grounded=true;flash.style.opacity=0;
    if(P.bottle<=0)finish(false,'물병을 다 쏟았다')}
  function waveInfo(){const k=Math.max(0,Math.min(2,secOfZ(P.z)>=0?secOfZ(P.z):(P.z>4?0:(P.z>-14?1:(P.z>-32?2:2)))));const s=SEC[k];
    const l=lvl(k,P.x,time);
    if(l>.12)return{k,cls:'bad',txt:'🌊 물결이 덮친다! 높은 바위로!'};
    /* 직전 물결이 지나간 뒤 2.4초 동안은 "지금 건너라" */
    const n0=Math.floor((time-s.off)/s.P);
    if(n0>=0){const ta=tau(s,P.x,time,n0);if(ta>2.6&&ta<5.2)return{k,cls:'ok',txt:'✅ 물이 빠졌다 — 지금 건너라!'}}
    let nn=Math.max(0,Math.ceil((time-s.off)/s.P+1e-6));const arrive=s.off+nn*s.P+(P.x+26)/s.V-time;
    if(arrive<4.5)return{k,cls:'warn',txt:'⚠️ 물결 접근 '+Math.max(1,Math.ceil(arrive))+'초'};
    return{k,cls:'',txt:'🌊 다음 물결 '+Math.ceil(arrive)+'초'}}

  function step(dt){
    clock+=dt;
    /* 계곡 물 · 물결 */
    for(let k=0;k<3;k++){const w=waters[k],p=w.g.attributes.position,t=state==='ready'?clock:time+clock*0;const tt=state==='ready'?clock:time;
      for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)+w.zc;p.setY(i,ripple(x,z,clock)+lvl(k,x,tt))}
      p.needsUpdate=true;if(clock%.2<dt)w.g.computeVertexNormals()}
    waterTx.offset.x-=dt*.28;
    const tt=state==='ready'?clock:time;
    for(let k=0;k<3;k++){const s=SEC[k],bar=waveBars[k];let best=-99,bh=0;const n0=Math.floor((tt-s.off)/s.P);
      for(let n=n0-1;n<=n0;n++)if(n>=0){const fx=-26+s.V*(tt-s.off-n*s.P);if(fx>-26&&fx<24){best=fx;bh=n}}
      if(best>-98&&Math.abs(best)<12.5){bar.visible=true;bar.position.x=best;bar.position.y=.55;bar.children.forEach((c,i)=>{if(i<22)c.position.y=.1+Math.abs(Math.sin(clock*8+i))*.5})}else bar.visible=false}
    /* 징검돌: 잠겼다 떠오르기 · 거품 */
    for(const s of stones){const tp=stoneTop(s,tt);s.cur=tp;s.mesh.position.y=tp-s.H/2;
      const sinking=s.t==='p'&&((tt+s.ph)%6.4>3.0&&(tt+s.ph)%6.4<3.9);
      s.ring.material.opacity=(s.t==='p'&&sinking)?.55+.3*Math.sin(clock*18):(.18+.08*Math.sin(clock*2+s.ph));s.ring.scale.setScalar(1+(sinking?.18*Math.sin(clock*16):0)+.03*Math.sin(clock*2+s.ph));
      if(s.t==='p'){const dark=Math.max(0,-.3+((tp+.3)/.68));s.mesh.material.color.setScalar(.75+.25*Math.min(1,Math.max(0,(tp+.3)/.68)))}}
    /* 안개 · 꽃바람 */
    for(const m of mists){m.m.position.x=Math.sin(clock*.12+m.ph)*8;m.m.material.opacity=.07+.04*Math.sin(clock*.4+m.ph)}
    for(const l of lamps){l.f.material.color.setHex(0xffe2a0);l.l.intensity=.45+Math.sin(clock*3+l.l.position.x)*.08}
    /* ---- 플레이 ---- */
    if(state==='play'){
      time+=dt;
      if(P.swept>0){
        P.swept-=dt;P.x+=Math.min(XMAX,6)*dt*(P.swept>0?1:0);P.x=Math.max(-XMAX,Math.min(XMAX,P.x));P.y=Math.max(-.3,P.y-dt*2.2);P.yaw+=dt*9;
        flash.style.opacity=Math.max(0,.7-(1.15-P.swept)*.9);
        if(Math.random()<dt*20)splash(P.x,0,P.z,2,2);
        if(P.swept<=0)respawn();
      }else{
        let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
        const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
        const sf=P.last,onMoss=P.grounded&&sf.type==='m';
        const grip=!P.grounded?2.6:(onMoss?1.7:14);
        const k=Math.min(1,grip*dt);P.vx+=(ix*SPD-P.vx)*k;P.vz+=(iz*SPD-P.vz)*k;
        /* 이동 + 높은 면 막기(디딜 수 없는 높이는 벽) */
        const nx=Math.max(-XMAX,Math.min(XMAX,P.x+P.vx*dt)),nz=P.z+P.vz*dt;
        const hx=surf(nx,P.z,time).top,hz=surf(P.x,nz,time).top;
        if(hx<=P.y+.55)P.x=nx;else P.vx*=-.2;
        if(hz<=P.y+.55)P.z=nz;else P.vz*=-.2;
        if(Math.hypot(ix,iz)>.12){const ty=Math.atan2(ix,iz);let d=ty-P.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;P.yaw+=d*Math.min(1,dt*12)}
        /* 점프 */
        jumpQ-=dt;P.coy-=dt;if(P.grounded)P.coy=.1;
        if(jumpQ>0&&(P.grounded||P.coy>0)){P.vy=7.9;P.grounded=false;P.coy=0;jumpQ=0;tick()}
        P.vy-=21*dt;P.y+=P.vy*dt;
        const sfc=surf(P.x,P.z,time);
        const wasG=P.grounded;
        if(sfc.top>-90&&P.y<=sfc.top+.02&&P.vy<=0){if(!wasG&&P.vy<-3){splash(P.x,sfc.top,P.z,3,1.4);if(sfc.type!=='g')tick()}P.y=sfc.top;P.vy=0;P.grounded=true;P.last=sfc}
        else{P.grounded=false;if(sfc.top<-90&&P.y<=.1){sweep('💦 물에 빠졌다!')}}
        /* 물결에 덮인 바위 */
        if(P.grounded&&sfc.st){const wl2=lvl(secOfZ(P.z)>=0?secOfZ(P.z):0,P.x,time)+ripple(P.x,P.z,clock);
          if(sfc.top<wl2+.03){P.cover+=dt;P.x+=2*dt;if(P.cover>.28)sweep(sfc.st.t==='p'?'🫧 바위가 잠겼다!':'🌊 물결에 휩쓸렸다!')}else P.cover=Math.max(0,P.cover-dt*2)}
        else P.cover=0;
        /* 힌트 */
        if(P.grounded&&sfc.type==='m'&&!mossTold){mossTold=true;say('✨ 이끼 바위는 미끄러워! 반대 방향키로 멈춰라',2.8)}
        if(P.grounded&&sfc.type==='b'&&!bigTold){bigTold=true;say('⛰ 큰 바위는 물결에도 안 잠긴다',2.2)}
        if(P.grounded&&sfc.type==='g'){for(let b=0;b<4;b++){if(P.z<=BANKS[b].z0&&P.z>=BANKS[b].z1)bank=Math.max(bank,b)}}
        /* 걸을 때 물방울 */
        if(P.grounded&&sfc.st&&Math.hypot(P.vx,P.vz)>1&&Math.random()<dt*7)splash(P.x,sfc.top,P.z,1,1);
        if(P.z<-52-STEPS*STEP_D-.6&&P.grounded)finish(true);
      }
    }else if(state==='over'&&end&&end.stats.escaped){P.yaw+=(Math.PI-P.yaw)*.05}
    /* 물방울 */
    for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.t+=dt;d.vy-=14*dt;d.m.position.x+=d.vx*dt;d.m.position.y+=d.vy*dt;d.m.position.z+=d.vz*dt;if(d.m.position.y<0&&d.t>.1||d.t>1.4){scene.remove(d.m);drops.splice(i,1)}}
    /* 주인공 모습 */
    me.g.position.set(P.x,P.y,P.z);
    const spd=Math.hypot(P.vx,P.vz);
    me.g.rotation.y=P.yaw;
    if(state==='over'&&end&&end.stats.escaped)pose(me,'wave',clock);
    else if(P.swept>0){pose(me,'idle',clock);me.g.rotation.z=Math.sin(clock*12)*.4}
    else{me.g.rotation.z=0;if(P.grounded&&P.last.type==='m'&&spd>1.2){pose(me,'run',clock*2);if(me.arms&&me.arms[0]){me.arms[0].rotation.z=-1.3;me.arms[1].rotation.z=1.3}}
      else if(!P.grounded){pose(me,'run',.9)}else if(spd>.8){P.ft+=dt;pose(me,'run',P.ft)}else pose(me,'idle',clock)}
    const lv=Math.max(0,P.bottle)/5;wat.scale.y=Math.max(.05,lv);wat.position.y=-.27+.25*lv;wat.visible=P.bottle>0;
    shadowBlob.position.set(P.x,Math.max(.02,(P.last.top>-90&&P.grounded?P.last.top:BH*.5)+.02),P.z);shadowBlob.visible=P.swept<=0&&P.grounded;
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    camT.x+=(P.x*.45-camT.x)*Math.min(1,dt*3);camT.z+=(P.z-camT.z)*Math.min(1,dt*4.5);
    const cy=P.y*.5;
    cam.position.set(camT.x+sx,9.6*camK+cy+sy,camT.z+8.4*camK);cam.lookAt(camT.x,.8+cy*.6,camT.z-4.2);
    sun.position.set(P.x-14,24,P.z+10);sun.target.position.set(P.x,0,P.z);
    /* 소리 크기 */
    if(wsG){const inW=secOfZ(P.z)>=0;wsG.gain.value+=((inW?.12:.06)-wsG.gain.value)*Math.min(1,dt*2)}
    if(wvG){const k0=Math.max(0,secOfZ(P.z)),s=SEC[k0];let near=0;const n0=Math.floor((time-s.off)/s.P);for(let n=Math.max(0,n0-1);n<=n0;n++){const fx=-26+s.V*(time-s.off-n*s.P);if(fx>-26&&fx<24)near=Math.max(near,1-Math.min(1,Math.abs(fx-P.x)/22))}
      wvG.gain.value+=(near*.75-wvG.gain.value)*Math.min(1,dt*6)}
    /* 화면 글자 */
    btE.textContent='💧'.repeat(Math.max(0,P.bottle))+'▫️'.repeat(5-Math.max(0,P.bottle));
    const wi=waveInfo(),k1=P.z<-46?3:(secOfZ(P.z)>=0?secOfZ(P.z):(P.z>4?0:(P.z>-14?1:2)));
    scE.textContent=P.z<-52?'🪷 사찰 돌계단!':'🏞️ 계곡 '+(Math.min(3,(secOfZ(P.z)>=0?secOfZ(P.z):(P.z>4?0:(P.z>-14?1:2)))+1))+' / 3';
    if(P.z<-47){wvE.style.display='none'}else{wvE.style.display='';wvE.className='wv '+wi.cls;wvE.textContent=wi.txt}
    spE.textContent='';
    /* 왼쪽 가장자리 물결 경고 */
    let wlo=0;{const k0=Math.max(0,Math.min(2,secOfZ(P.z)>=0?secOfZ(P.z):(P.z>4?0:(P.z>-14?1:2)))),s=SEC[k0];const n0=Math.floor((tt-s.off)/s.P);const ts=s.off+(n0+1)*s.P,fx=-26+s.V*(tt-ts);if(fx>-26-s.V*2.6&&fx<-6)wlo=.35+.3*Math.sin(clock*14)}
    wl.style.opacity=state==='play'?wlo:0;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[스님 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__monkDbg={P,stones,SEC,get state(){return state},get time(){return time},step,lvl,surf,finish:(a,b)=>finish(a,b),sweep,cam,cleanup:()=>{cleanup()}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="mgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="mgs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<linearGradient id="mgk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a88b8"/><stop offset=".5" stop-color="#e8cdb8"/><stop offset="1" stop-color="#ffe6c0"/></linearGradient>
<linearGradient id="mgw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8fa8"/><stop offset="1" stop-color="#14566e"/></linearGradient>
<radialGradient id="mgv" cx="50%" cy="50%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#021018" stop-opacity=".75"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#mgk)"/><circle cx="560" cy="170" r="110" fill="#fff2c8" opacity=".5" filter="url(#mgs)"/><circle cx="560" cy="170" r="42" fill="#fff6d8"/>
<path d="M0,260 L110,170 L210,235 L330,140 L450,230 L560,185 L690,250 L800,170 L800,330 L0,330Z" fill="#a9bccb" opacity=".8"/><path d="M0,300 L90,230 L200,290 L330,210 L470,300 L620,235 L800,300 L800,360 L0,360Z" fill="#7f9aa8" opacity=".9"/>
<g><rect x="340" y="236" width="120" height="8" fill="#3a3a44"/><rect x="326" y="226" width="148" height="10" rx="3" fill="#2a2a34"/><rect x="352" y="244" width="8" height="52" fill="#a8301e"/><rect x="440" y="244" width="8" height="52" fill="#a8301e"/><rect x="340" y="262" width="120" height="6" fill="#a8301e"/></g>
<g filter="url(#mgl)" fill="#ffd27a"><circle cx="372" cy="290" r="4"/><circle cx="428" cy="290" r="4"/></g>
<polygon points="320,308 480,308 520,330 280,330" fill="#9a9a92"/><polygon points="280,330 520,330 560,350 240,350" fill="#8a8a82"/>
<g fill="#2f6a3a"><polygon points="40,360 90,200 140,360"/><polygon points="60,360 110,240 160,360" fill="#347a42"/><polygon points="660,360 710,190 760,360"/><polygon points="690,360 740,235 790,360" fill="#347a42"/><polygon points="170,360 215,255 260,360" fill="#3b8a4a"/><polygon points="560,360 600,265 640,360" fill="#3b8a4a"/></g>
<rect x="0" y="350" width="800" height="250" fill="url(#mgw)"/>
<g stroke="#bfefff" stroke-width="2" fill="none" opacity=".5"><path d="M20,400 q40,-8 80,0 t80,0"/><path d="M300,380 q40,-8 80,0 t80,0"/><path d="M520,430 q40,-8 80,0 t80,0"/><path d="M90,480 q40,-8 80,0 t80,0"/><path d="M420,520 q40,-8 80,0 t80,0"/></g>
<g><ellipse cx="170" cy="420" rx="70" ry="24" fill="#6d726b"/><ellipse cx="170" cy="412" rx="66" ry="20" fill="#8a8e86"/><ellipse cx="350" cy="470" rx="62" ry="22" fill="#4e6a44"/><ellipse cx="350" cy="463" rx="58" ry="18" fill="#6a8a5a"/><ellipse cx="520" cy="420" rx="60" ry="22" fill="#6d726b"/><ellipse cx="520" cy="413" rx="56" ry="18" fill="#8a8e86"/><ellipse cx="660" cy="500" rx="80" ry="28" fill="#4e6a44"/><ellipse cx="660" cy="492" rx="76" ry="22" fill="#6a8a5a"/><ellipse cx="240" cy="540" rx="90" ry="30" fill="#8a8e86"/></g>
<g fill="#fff" opacity=".9"><ellipse cx="120" cy="438" rx="90" ry="7" opacity=".6"/><ellipse cx="400" cy="500" rx="110" ry="8" opacity=".5"/><circle cx="90" cy="392" r="9"/><circle cx="114" cy="388" r="12"/><circle cx="140" cy="394" r="8"/></g>
<g fill="#ffd27a" opacity=".9"><circle cx="30" cy="570" r="5"/><circle cx="60" cy="585" r="4" fill="#fff"/><circle cx="740" cy="575" r="5" fill="#d9a0ff"/><circle cx="770" cy="560" r="4" fill="#ff9fc0"/><circle cx="700" cy="590" r="4" fill="#fff"/></g>
<rect width="800" height="600" fill="url(#mgv)"/></svg></div><div class="ic" style="--a:#7ee0c3;--b:#ffd27a"><div class="ihd"><span class="tag">STONES &amp; STREAM</span><h2>🪷 스님 게임</h2></div><p class="lead">감로수를 쏟지 말고 <b>불어난 계곡</b>을 건너라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>Space</b> 점프 — 징검다리를 건넌다</span></li><li><i>2</i><span><b>하얀 물결</b>이 오면 큰 바위로 피하고, 빠지면 건넌다</span></li><li><i>3</i><span><b>이끼 바위</b>는 미끄럽다 — 반대 방향키로 멈춘다</span></li><li class="w"><i>!</i><span>휩쓸리면 구간 출발점으로 · 물병 💧 5모금</span></li></ul></div>`,'▶ 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_monk={title:'스님 게임',run};
})();
