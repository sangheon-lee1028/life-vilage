/* ===== 🚒 소방관 게임 — 화염의 아파트: 맹렬한 불길 진압 & 화점 차단 (직업별 미니게임 · 소방관 3→4단계) =====
 * 3D 게임(위에서 내려다보는 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 방화복과 헬멧을 쓰고 호스를 든다.
 * 조작: W A S D 이동 · Space 점프(불타는 잔해·전선 스파크) · K 또는 마우스 좌클릭 고압 방수(길게 누르면 계속) · 마우스를 움직이면 그쪽으로 겨눈다
 *   · 불길은 가구와 바닥을 타고 번지고, 꺼진 자리에도 잔불(검붉은 불씨)이 남아 다시 살아난다. 잔불까지 물을 맞혀야 완전히 꺼진다.
 *   · 불길 뿌리(붉은 큰 불덩이 = 화점)가 불씨를 계속 퍼뜨린다. 가장자리부터 지우며 뿌리까지 밀고 들어가라.
 *   · 수압 게이지: 쏘면 줄고 쉬면 천천히 오른다. 복도의 소화전(빨간 통) 근처에서는 빠르게 차오른다.
 * 모든 불길과 잔불을 꺼 100% 진압하면 승리. 건물이 45% 넘게 타 버리거나 체력 ❤️ 5가 바닥나면 패배. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 체력 ×100 + 피해 적게 막은 만큼 최대 +300. 등급 S 1500 · A 1250 · B 1000 · C 그 밑 */
(function(){
const GRADES=[['S',1500],['A',1250],['B',1000],['C',0]];
const T=2,COLS=34,ROWS=21,HP=5,FAILCH=.45,R_W=12;
const FURN=[[2,1],[3,1],[7,1],[8,1],[8,5],[8,6],[2,6],[12,1],[13,1],[14,1],[20,1],[21,1],[12,5],[13,5],[19,6],[20,6],[24,1],[25,1],[26,1],[31,1],[32,1],[24,6],[25,6],[31,6],[2,14],[3,14],[8,14],[2,18],[3,18],[7,18],[8,18],[12,14],[13,14],[20,14],[21,14],[12,18],[13,18],[20,18],[21,18],[24,14],[25,14],[31,14],[32,14],[24,18],[25,18],[31,18],[32,18]];
const CORES=[[4,3],[17,4],[28,3],[16,16],[27,16]];
const DOORS=[[5,8],[6,8],[16,8],[17,8],[27,8],[28,8],[4,12],[5,12],[15,12],[16,12],[28,12],[29,12]];
const DEBRIS=[[16,8],[17,8],[28,12],[29,12]];
const HYD=[[8,12],[20,12],[31,12]];
const SPK=[[13,14],[25,26]];
const CSS=`#mgFire{position:absolute;inset:0;background:#140c0a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgFire canvas.main{display:block;width:100%;height:100%}
#mgFire .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgFire .hud b{font-size:20px;white-space:nowrap}
#mgFire .hud .mid{text-align:center;font-size:17px}
#mgFire .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgFire .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgFire .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgFire .bar.f i{background:#7ed957}


#mgFire .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgFire .msg.on{opacity:1}
#mgFire .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgFire .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgFire .ov{--a:#ff7a2a;--b:#ffd27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgFire .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgFire .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgFire .ov b{font-weight:800;color:#fff3b0}
#mgFire .ov .keys{font-size:15px;color:#ffe9a8}
#mgFire .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgFire .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgFire .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgFire .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgFire .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgFire .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgFire .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgFire .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgFire .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgFire .ic ul.rl li.w{border-left-color:#ff5a48}
#mgFire .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgFire .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgFire .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:firebt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes firebt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgFire .ov{padding:20px 16px 44px}#mgFire .ic{gap:10px;padding:26px 22px 22px}#mgFire .ic h2{font-size:34px}#mgFire .ic p.lead{font-size:18px;line-height:1.4}#mgFire .ic ul.rl{gap:6px}#mgFire .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgFire .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgFire .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgFire .ic h2{font-size:36px}#mgFire .ic ul.rl li{font-size:16px}}
#mgFire .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgFire .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgFire .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgFire .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgFire .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgFire .bar{height:5px;margin-top:2px}#mgFire canvas.map{top:100px}#mgFire .hud b{font-size:16px}}
@media (pointer:coarse){#mgFire .stick{display:block}#mgFire .btn{display:flex}}
#mgFire .gauge{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(60vw,320px);padding:6px 12px;border-radius:14px;background:rgba(12,8,6,.72);border:1px solid rgba(255,255,255,.3);font-size:15px;pointer-events:none}
#mgFire .gauge .bar{height:10px;margin-top:3px}#mgFire .gauge small{display:block;font-size:11px;opacity:.8;margin-top:2px;text-align:center}
#mgFire .burn{position:absolute;left:max(10px,env(safe-area-inset-left));top:54px;width:min(40vw,170px);padding:5px 8px;border-radius:10px;background:rgba(12,8,6,.66);border:1px solid rgba(255,255,255,.25);font-size:12px;pointer-events:none}
#mgFire .burn .bar{height:8px}
#mgFire .smk{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 45%,rgba(30,26,24,.1),rgba(20,18,16,.85));opacity:0}
#mgFire canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:102px;height:63px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,6,.6);pointer-events:none}
`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function wallTex(){return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#8a7e6c';g.fillRect(0,0,w,h);g.fillStyle='#6a5e4e';g.fillRect(0,h*.78,w,h*.22);for(let i=0;i<50;i++){g.fillStyle=`rgba(20,14,8,${Math.random()*.25})`;g.fillRect(Math.random()*w,Math.random()*h*.8,2+Math.random()*10,10+Math.random()*30)}},1,1)}
function iconTex(txt,bg){return canvasTex(96,96,(g,w,h)=>{g.fillStyle=bg;g.beginPath();g.arc(48,48,44,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.font='bold 54px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(txt,48,52)})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFireCss')){const s=document.createElement('style');s.id='mgFireCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgFire';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x120c0a);scene.fog=new THREE.Fog(0x120c0a,30,70);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0x7a82a0,0x3a2a22,.8));
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* 소리 */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,thump){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.value=f0;f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);
    if(thump){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(thump,t);o.frequency.exponentialRampToValueAtTime(34,t+dur*.8);og.gain.setValueAtTime(vol*.95,t);og.gain.exponentialRampToValueAtTime(.001,t+dur*.85);o.connect(og);og.connect(a.destination);o.start(t);o.stop(t+dur)}}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  let hissG=null,hissOn=false;
  function hiss(on){const a=ac();if(!a)return;if(!hissG){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=2400;f.Q.value=.5;hissG=a.createGain();hissG.gain.value=0;s.connect(f);f.connect(hissG);hissG.connect(a.destination);s.start()}
    if(on!==hissOn){hissOn=on;hissG.gain.setTargetAtTime(on?.16:0,a.currentTime,.05)}}
  let lastSz=0;const sndSizzle=()=>{const n=performance.now();if(n-lastSz<140)return;lastSz=n;noise(.22,3400,.8,'highpass',.1)},
    sndCrackle=()=>noise(.07,1800,1,'bandpass',.05),sndCrash=()=>noise(.5,500,.5,'lowpass',.8,110),sndZap=()=>tone(1300,260,.14,'sawtooth',.12),sndHurt=()=>noise(.3,300,.5,'lowpass',.6,70),sndJump=()=>tone(260,520,.12,'triangle',.12),sndWarn=()=>tone(950,950,.06,'sine',.06),sndRefill=()=>tone(300,520,.1,'sine',.07),sndOut=()=>{tone(600,900,.12,'triangle',.1)},
    sndWin=()=>{[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,f,.25,'triangle',.18),i*140))};

  /* ---- 지도 ---- */
  const N=COLS*ROWS,I=(c,r)=>r*COLS+c;
  const kind=new Uint8Array(N),h=new Float32Array(N),em=new Float32Array(N),fuel=new Float32Array(N),wet=new Float32Array(N),core=new Uint8Array(N),cap=new Float32Array(N),code=new Int8Array(N).fill(-1);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const i=I(c,r);const w=r===0||r===ROWS-1||c===0||c===COLS-1||r===8||r===12||((c===10||c===22)&&((r>=1&&r<=7)||(r>=13&&r<=19)));kind[i]=w?2:0;fuel[i]=w?0:1;cap[i]=1.1}
  for(const d of DOORS)kind[I(d[0],d[1])]=0,fuel[I(d[0],d[1])]=1;
  for(const f of FURN){const i=I(f[0],f[1]);kind[i]=1;fuel[i]=1.7;cap[i]=1.7}
  for(const d of DEBRIS){const i=I(d[0],d[1]);kind[i]=3;fuel[i]=2.2;cap[i]=1.8;h[i]=.9}
  for(const c of CORES){const i=I(c[0],c[1]);core[i]=1;fuel[i]=3.2;cap[i]=2.6;h[i]=1.0}
  for(const c of CORES)for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const i=I(c[0]+dc,c[1]+dr);if(kind[i]!==2&&!core[i])h[i]=.35}
  const wx=c=>(c+.5)*T,wz=r=>(r+.5)*T,tc=x=>Math.floor(x/T),tr=z=>Math.floor(z/T);
  let totalFloor=0;for(let i=0;i<N;i++)if(kind[i]!==2)totalFloor++;
  const room=(c,r)=>r>=9&&r<=11?0:1;
  /* 바닥 (캔버스) */
  const PX=24,fc=document.createElement('canvas');fc.width=COLS*PX;fc.height=ROWS*PX;const fg=fc.getContext('2d');
  const floorTex=new THREE.CanvasTexture(fc);floorTex.minFilter=THREE.LinearFilter;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(COLS*T,ROWS*T),new THREE.MeshLambertMaterial({map:floorTex}));floor.rotation.x=-Math.PI/2;floor.position.set(COLS*T/2,0,ROWS*T/2);scene.add(floor);
  let floorDirty=false;
  const RUGS=[[4,3,7,5,'#7a2e34'],[14,2,19,4,'#2e4a6a'],[27,3,30,5,'#6a5a2e'],[4,15,6,17,'#2e6a5a'],[15,15,18,17,'#6a2e5a'],[26,15,29,17,'#4a4a6a']];
  function paint(c,r){const i=I(c,r),x=c*PX,y=r*PX;let k=0;
    if(kind[i]===2){fg.fillStyle='#2a2420';fg.fillRect(x,y,PX,PX);code[i]=0;return}
    if(fuel[i]<=0)k=3;else if(h[i]>.05)k=1;else if(em[i]>.02)k=2;else k=0;if(wet[i]>0)k+=10;
    if(code[i]===k)return;code[i]=k;
    const rm=room(c,r),alt=(c+r)%2;const base=k%10;
    fg.fillStyle=base===3?'#16110e':base===1?'#5a2a14':base===2?'#3a1c12':(rm===0?(alt?'#5d6266':'#53585c'):(alt?'#6b4a30':'#5f4128'));fg.fillRect(x,y,PX,PX);
    if(base===0){for(const rg of RUGS)if(c>=rg[0]&&c<=rg[2]&&r>=rg[1]&&r<=rg[3]){fg.fillStyle=rg[4];fg.fillRect(x,y,PX,PX);fg.fillStyle='rgba(255,255,255,.12)';if(c===rg[0]||c===rg[2]||r===rg[1]||r===rg[3])fg.fillRect(x+2,y+2,PX-4,PX-4);else if((c+r)%2)fg.fillRect(x+8,y+8,8,8)}
      fg.strokeStyle='rgba(0,0,0,.35)';fg.strokeRect(x+.5,y+.5,PX-1,PX-1)}
    if(base===0&&rm===0&&r===9){fg.fillStyle='rgba(255,220,80,.35)';fg.fillRect(x,y+PX-3,PX,3)}
    if(base===3){for(let q=0;q<5;q++){fg.fillStyle=`rgba(90,80,70,${Math.random()*.3})`;fg.fillRect(x+Math.random()*PX,y+Math.random()*PX,2,2)}}
    if(k>=10){fg.fillStyle='rgba(70,140,210,.38)';fg.fillRect(x,y,PX,PX)}
    floorDirty=true}
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)paint(c,r);floorTex.needsUpdate=true;floorDirty=false;
  /* 벽 (아래가 보이는 낮은 단면 벽) */
  const wm=new THREE.MeshLambertMaterial({map:wallTex()});
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(kind[I(c,r)]===2){let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const rr=r+a,cc=c+b;if(rr>=0&&cc>=0&&rr<ROWS&&cc<COLS&&kind[I(cc,rr)]!==2)near=true}if(!near)continue;BX(T,1.9,T,wm,wx(c),.95,wz(r));BX(T+.04,.12,T+.04,M(0x2a2420),wx(c),1.93,wz(r))}
  for(let c=3;c<COLS-2;c+=6){const gx=wx(c);BX(2.4,1.1,.06,MB(0xff9a3a,{transparent:true,opacity:.75}),gx,1.15,T+.04);BX(2.6,.12,.1,M(0x2a2018),gx,1.75,T+.05);BX(2.6,.12,.1,M(0x2a2018),gx,.55,T+.05)}
  for(const d of DOORS){const x=wx(d[0]),z=wz(d[1]);BX(.18,1.9,T,M(0x4a3020),x-T/2+.09,.95,z);BX(.18,1.9,T,M(0x4a3020),x+T/2-.09,.95,z)}
  /* 가구 */
  const furn=[];
  FURN.forEach((f,k)=>{const x=wx(f[0]),z=wz(f[1]),i=I(f[0],f[1]),t=k%3;let m;
    if(t===0){m=BX(1.8,.7,1.8,M(0x7a5a3a),x,.35,z);BX(1.7,.5,.5,M(0x8a4a4a),x,.95,z-.6)}else if(t===1){m=BX(1.7,1.0,1.7,M(0x6a4a30),x,.5,z);BX(1.5,.1,1.5,M(0x8a6a44),x,1.04,z)}else{m=BX(1.5,1.9,1.5,M(0x4a3a2c),x,.95,z)}
    furn.push({m,i,col:m.material.color.getHex()})});
  /* 소화전 */
  const hyd=HYD.map(d=>{const x=wx(d[0]),z=wz(d[1])-.9;BX(1.1,1.4,.7,M(0xc02a20),x,.7,z);BX(.5,.5,.5,M(0xe8e8e0),x,1.5,z);BX(.9,.15,.3,M(0x222),x,1.0,z+.45);
    const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,3.4,36),MB(0x5ab8ff,{transparent:true,opacity:.6,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.07,wz(11));scene.add(ring);
    const disc=new THREE.Mesh(new THREE.CircleGeometry(3.4,28),MB(0x5ab8ff,{transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.set(x,.06,wz(11));scene.add(disc);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTex('💧','#2a78c8'),transparent:true}));sp.scale.set(2.2,2.2,1);sp.position.set(x,2.9,z+.4);scene.add(sp);
    return{x,z:wz(11),ring,sp}});
  /* 전선 스파크 */
  const sparks=SPK.map((s,k)=>{const x0=s[0]*T,x1=(s[1]+1)*T,g=new THREE.Group();scene.add(g);
    for(let q=0;q<3;q++){const m=BX(x1-x0,.06,.14,MB(0xfff2a0,{transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),(x0+x1)/2,.12,wz(9)+q*T*.9+.1,g)}
    const w=BX(x1-x0,.02,3*T,MB(0xffee60,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}),(x0+x1)/2,.1,wz(10),g);
    BX(.3,1.3,.3,M(0x333),x0-.3,.65,wz(9)-.9,g);BX(.3,1.3,.3,M(0x333),x1+.3,.65,wz(11)+.9,g);
    return{x0,x1,g,w,ph:k*1.3,on:false}});
  /* 불꽃 · 잔불 메시 (타일마다 처음 불붙을 때 만든다) */
  const flameTex=canvasTex(128,192,(g,w,hh)=>{const gr=g.createRadialGradient(64,150,4,64,120,70);gr.addColorStop(0,'rgba(255,250,200,1)');gr.addColorStop(.25,'rgba(255,200,70,.95)');gr.addColorStop(.6,'rgba(255,100,20,.6)');gr.addColorStop(1,'rgba(200,30,0,0)');g.fillStyle=gr;g.beginPath();g.moveTo(64,6);g.bezierCurveTo(100,70,126,110,106,160);g.bezierCurveTo(96,190,32,190,22,160);g.bezierCurveTo(2,110,34,80,64,6);g.fill()},1,1);
  const glowTex=canvasTex(64,64,(g)=>{const gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,170,60,.85)');gr.addColorStop(1,'rgba(255,80,10,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)},1,1);
  const emG=new THREE.CircleGeometry(.55,10);
  const fMatA=new THREE.SpriteMaterial({map:flameTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}),gMat=new THREE.MeshBasicMaterial({map:glowTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}),emMat=MB(0xff4a18,{transparent:true,opacity:.7,depthWrite:false});
  const fl=new Array(N).fill(null);
  function mkFlame(i){const g=new THREE.Group(),c=i%COLS,r=(i-c)/COLS;g.position.set(wx(c),0,wz(r));const cs=[];
    for(let k=0;k<4;k++){const a=new THREE.Sprite(fMatA);a.userData.ox=k?Math.cos(k*1.9+i)*.55:0;a.userData.oz=k?Math.sin(k*1.9+i)*.55:0;g.add(a);cs.push(a)}
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(4.2,4.2),gMat);gl.rotation.x=-Math.PI/2;gl.position.y=.1;g.add(gl);
    const e=new THREE.Mesh(emG,emMat);e.rotation.x=-Math.PI/2;e.position.y=.09;g.add(e);scene.add(g);return{g,cs,e,gl,ph:Math.random()*9}}
  const lights=[];for(let k=0;k<4;k++){const l=new THREE.PointLight(0xff7a30,1.4,14,1.6);scene.add(l);lights.push(l)}
  const pFill=new THREE.PointLight(0xaab8ff,.6,16,1.5);scene.add(pFill);

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'소방관',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a4a2a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  /* 방화 헬멧 · 산소통 · 호스 노즐 */
  const helm=new THREE.Group();helm.position.set(0,PH*.93,0);me.g.add(helm);helm.visible=!me.costume;
  {const hm=new THREE.Mesh(new THREE.SphereGeometry(PH*.17,10,6,0,6.283,0,1.7),M(0xe8c020));helm.add(hm);BX(PH*.38,.05,PH*.4,M(0xe8c020),0,-.02,PH*.04,helm);BX(PH*.12,.1,PH*.3,M(0xc02a20),0,PH*.14,0,helm)}
  const tank=new THREE.Group();tank.position.set(0,PH*.6,-PH*.2);me.g.add(tank);tank.visible=!me.costume;
  {const t=new THREE.Mesh(new THREE.CylinderGeometry(PH*.09,PH*.09,PH*.4,10),M(0xd0d4d8));tank.add(t);BX(PH*.2,PH*.06,PH*.1,M(0x444),0,PH*.2,0,tank)}
  const nozzle=new THREE.Group();nozzle.position.set(.18,PH*.58,.35);me.g.add(nozzle);
  {const n=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,.8,8),M(0xc02a20));n.rotation.x=Math.PI/2;n.position.z=.35;nozzle.add(n);BX(.16,.16,.2,M(0x222),0,0,-.1,nozzle)}

  /* ---- 입력 ---- */
  const keys={w:0,a:0,s:0,d:0,sp:0,k:0},joy={x:0,y:0},mouse={x:0,y:0,t:-9};
  const kmap={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d',Space:'sp',KeyK:'k'};
  const kd=e=>{if(kmap[e.code]){keys[kmap[e.code]]=1;e.preventDefault()}};
  const ku=e=>{if(kmap[e.code]){keys[kmap[e.code]]=0;e.preventDefault()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=wrap.getBoundingClientRect();mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-((e.clientY-r.top)/r.height)*2+1;mouse.t=performance.now()}});
  wrap.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.ov')){e.preventDefault();keys.k=1;const r=wrap.getBoundingClientRect();mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-((e.clientY-r.top)/r.height)*2+1;mouse.t=performance.now()}});
  addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===0)keys.k=0},true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='💧<br>방수';
  const jb=document.createElement('div');jb.className='btn j';jb.innerHTML='⤒<br>점프';
  wrap.append(stick,kb,jb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();keys.k=1});kb.addEventListener('pointerup',()=>keys.k=0);kb.addEventListener('pointercancel',()=>keys.k=0);
  jb.addEventListener('pointerdown',e=>{e.preventDefault();keys.sp=1});jb.addEventListener('pointerup',()=>keys.sp=0);jb.addEventListener('pointercancel',()=>keys.sp=0);

  /* ---- 화면 ---- */
  const smk=document.createElement('div');smk.className='smk';wrap.appendChild(smk);
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const gauge=document.createElement('div');gauge.className='gauge';gauge.innerHTML='<span>💧 수압</span><div class="bar"><i></i></div><small></small>';wrap.appendChild(gauge);
  const gI=gauge.querySelector('i'),gS=gauge.querySelector('small');
  const burnBar=document.createElement('div');burnBar.className='burn';burnBar.innerHTML='<span>🏢 건물 연소도</span><div class="bar"><i></i></div>';wrap.appendChild(burnBar);const bI=burnBar.querySelector('i');
  const map=document.createElement('canvas');map.className='map';map.width=102;map.height=63;wrap.appendChild(map);const mg2=map.getContext('2d');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 상태 ---- */
  const P={x:wx(2),z:wz(10),y:0,vy:0,face:0,hp:HP,inv:0,down:0,vx:0,vz:0,ft:0,pres:100,choke:false,moving:false,spray:false,out:0};
  let state='ready',clock=0,shake=0,end=null,tickT=0,debT=6,winT=0,burnN=0,emN=0,charN=0,hotFace=0;
  const fx=[],drops=[],debris=[];
  const sphG=new THREE.SphereGeometry(.2,6,5);
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?62:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  /* 물방울 · 수증기 · 연기 */
  const dropMat=MB(0xb8e4ff);
  function spawnDrop(x,y,z,vx,vy,vz,life){const m=new THREE.Mesh(sphG,dropMat);m.scale.setScalar(rnd(.5,.9));m.position.set(x,y,z);scene.add(m);drops.push({m,vx,vy,vz,t:0,life})}
  function puff(x,z,col,sc,life,rise,op){const m=new THREE.Mesh(sphG,MB(col,{transparent:true,opacity:op||.6,depthWrite:false}));m.scale.setScalar(sc||2);m.position.set(x+rnd(-.4,.4),rnd(.3,1.2),z+rnd(-.4,.4));scene.add(m);fx.push({m,vx:rnd(-.5,.5),vz:rnd(-.5,.5),vy:rise||1.6,t:0,life:life||1,grow:.9,op:op||.6})}
  function sparkFx(x,y,z,col,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(sphG,MB(col,{transparent:true}));m.scale.setScalar(.35);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.283,s=rnd(2,6);fx.push({m,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:rnd(2,6),t:0,life:rnd(.3,.6),g:14,op:1})}}
  /* ---- 이동 · 충돌 ---- */
  function solidAt(x,z,y){const c=tc(x),r=tr(z);if(c<0||r<0||c>=COLS||r>=ROWS)return true;const k=kind[I(c,r)];if(k===2||k===1)return true;if(k===3&&y<.9)return true;return false}
  function blocked(x,z){const q=.42;return solidAt(x-q,z-q,P.y)||solidAt(x+q,z-q,P.y)||solidAt(x-q,z+q,P.y)||solidAt(x+q,z+q,P.y)}
  function hurt(kx,kz,txt){if(P.inv>0||state!=='play')return;P.hp--;P.inv=1.3;P.down=.5;shake=.4;dmg.style.opacity=1;sndHurt();const L=Math.hypot(kx,kz)||1;P.vx=kx/L*6;P.vz=kz/L*6;say(txt||'🔥 화상!',1.1);if(P.hp<=0)finish(false,'불길 속에 쓰러졌다')}
  /* ---- 불 시뮬레이션 ---- */
  const N4=[[1,0],[-1,0],[0,1],[0,-1]];
  function pickBurn(){for(let k=0;k<12;k++){const i=Math.floor(Math.random()*N);if(kind[i]!==2&&h[i]>.05)return i}return -1}
  function simTick(dt){
    const nh=[];
    for(let r=1;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++){const i=I(c,r);if(kind[i]===2)continue;
      if(h[i]>.3&&fuel[i]>0){const fk=kind[i]===1||kind[i]===3?1.6:.8,ck=core[i]?1.5:1;
        for(const [dc,dr] of N4){const n=I(c+dc,r+dr);if(kind[n]===2||fuel[n]<=0||wet[n]>0||h[n]>=.2)continue;const nf=(kind[n]===1||kind[n]===3)?1.7:1;if(Math.random()<dt*.009*h[i]*nf*ck*(fk>1?1.1:.9))nh.push(n)}}
      else if(em[i]>.02&&wet[i]<=0&&fuel[i]>0){let mx=0;for(const [dc,dr] of N4)mx=Math.max(mx,h[I(c+dc,r+dr)]);if(Math.random()<dt*(.05+.3*mx)){nh.push(i)}}}
    for(const n of nh){if(h[n]<.2){h[n]=.35;em[n]=0}}
  }
  function updateFire(dt){
    burnN=0;emN=0;charN=0;
    for(let i=0;i<N;i++){if(kind[i]===2)continue;
      if(wet[i]>0)wet[i]=Math.max(0,wet[i]-dt);
      if(h[i]>.05){if(fuel[i]>0){h[i]=Math.min(cap[i],h[i]+dt*(.16+(core[i]?.05:0)));fuel[i]-=dt*(kind[i]===1||kind[i]===3?.017:.013)*(core[i]?.45:1)*(h[i]>.6?1:.6);if(fuel[i]<=0){fuel[i]=0;h[i]=0;em[i]=0;if(kind[i]===3){kind[i]=0}}}else{h[i]=0}}
      if(h[i]>.05)burnN++;else if(em[i]>.02)emN++;
      if(fuel[i]<=0)charN++;
      const c=i%COLS,r=(i-c)/COLS;paint(c,r)}
    if(floorDirty){floorTex.needsUpdate=true;floorDirty=false}
  }
  /* ---- 방수 ---- */
  const dirVec=()=>({x:Math.sin(P.face),z:Math.cos(P.face)});
  function doSpray(dt){
    const d=dirVec(),nx=P.x+d.x*.9,nz=P.z+d.z*.9;
    /* 벽까지 */
    let Lw=R_W;for(let s=.6;s<=R_W;s+=.4){const c=tc(nx+d.x*s),r=tr(nz+d.z*s);if(c<0||r<0||c>=COLS||r>=ROWS||kind[I(c,r)]===2){Lw=s-.2;break}}
    /* 타깃 후보 */
    const c0=tc(nx),r0=tr(nz),rng=Math.ceil(R_W/T)+1,hits=[];let d0=Lw;
    for(let r=r0-rng;r<=r0+rng;r++)for(let c=c0-rng;c<=c0+rng;c++){if(c<1||r<1||c>=COLS-1||r>=ROWS-1)continue;const i=I(c,r);if(kind[i]===2)continue;
      const dx=wx(c)-nx,dz=wz(r)-nz,al=dx*d.x+dz*d.z;if(al<.3||al>Lw+1)continue;const pp=Math.abs(dx*d.z-dz*d.x);if(pp>1.15+.1*al)continue;
      hits.push([i,al]);if((h[i]>.05||em[i]>.02)&&al<d0)d0=al}
    const Lh=Math.min(Lw,d0+.9);
    let steam=null;
    for(const [i,al] of hits){if(al>Lh+1.1)continue;
      wet[i]=Math.max(wet[i],5);
      const fall=1-.4*al/R_W;
      if(h[i]>.05){const was=h[i];h[i]-=4.2*fall*dt*(core[i]?.85:1);if(h[i]<=.05){h[i]=0;if(fuel[i]>.1){em[i]=.55+.2*Math.min(1,fuel[i]);}if(core[i]){core[i]=0;say('🔥 화점 하나 진압!',1.3);sndOut()}if(kind[i]===3){kind[i]=0;say('🧱 불타는 잔해를 치웠다',1.2)}sndSizzle()}steam=[wx(i%COLS),wz(Math.floor(i/COLS))];if(Math.random()<dt*20)sparkFx(steam[0],.8,steam[1],0xcfeaff,1)}
      else if(em[i]>.02){em[i]-=3.2*fall*dt;if(em[i]<=.02){em[i]=0;wet[i]=14;sndSizzle()}steam=steam||[wx(i%COLS),wz(Math.floor(i/COLS))]}}
    /* 물줄기 입자 */
    const nn=Math.max(1,Math.round(dt*170));
    for(let q=0;q<nn;q++){const sp=rnd(19,22),j=rnd(-.07,.07),a=P.face+j;spawnDrop(nx,PH*.62,nz,Math.sin(a)*sp,rnd(.8,1.8),Math.cos(a)*sp,Math.max(.1,(Lh-.4)/sp))}
    const ex=nx+d.x*Lh,ez=nz+d.z*Lh;
    if(Math.random()<dt*16)puff(steam?steam[0]:ex,steam?steam[1]:ez,0xe8f0f8,steam?1.6:.9,.9,1.8,.55);
    return steam}
  /* ---- 천장 잔해 · 스파크 ---- */
  function addDebris(x,z){const ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.5,30),MB(0xff8a20,{transparent:true,opacity:.95,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.1,z);scene.add(ring);
    const fill=new THREE.Mesh(new THREE.CircleGeometry(1,24),MB(0xff5a10,{transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));fill.rotation.x=-Math.PI/2;fill.position.set(x,.09,z);fill.scale.setScalar(.05);scene.add(fill);
    debris.push({x,z,t:0,T:1.5,ring,fill});sndWarn()}
  function dropDebris(d){sndCrash();shake=Math.max(shake,.35);sparkFx(d.x,.8,d.z,0xffa040,12);puff(d.x,d.z,0x3a3430,2.4,1.4,2,.6);
    if(Math.hypot(P.x-d.x,P.z-d.z)<1.7&&P.y<1.2)hurt(P.x-d.x,P.z-d.z,'🧱 천장 잔해에 맞았다!');
    const c=tc(d.x),r=tr(d.z),i=I(c,r);if(kind[i]!==2&&kind[i]!==1&&fuel[i]>0&&h[i]<.9){h[i]=.9;em[i]=0}
    scene.remove(d.ring,d.fill)}
  /* ---- 결과 ---- */
  function finish(ok,why){
    if(end)return;state='over';hiss(false);
    const ch=charN/totalFloor,sc=ok?Math.round(1000+P.hp*100+clamp(1-ch/FAILCH,0,1)*300):60+Math.round((1-clamp((burnN+emN)/40,0,1))*200);
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:Math.max(0,P.hp),burned:Math.round(ch*100),time:Math.round(clock)}};
    if(ok){sndWin();say('🎉 화재 완전 진압!',4)}
    setTimeout(()=>overlay(`<h2>${ok?'🚒 화재 진압 성공!':'💀 '+why}</h2><p>${ok?'모든 불길과 잔불을 껐다. 아파트를 지켜냈다.':'불길을 잡지 못했다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>건물 소실 ${Math.round(ch*100)}% · 남은 체력 ${'❤️'.repeat(Math.max(0,P.hp))||'없음'}</p>`,'▶ 결과 받기',done),ok?1200:600)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{hiss(false);renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 한 프레임 ---- */
  function step(dt){
    clock+=dt;
    if(state==='play'){
      P.inv=Math.max(0,P.inv-dt);P.down=Math.max(0,P.down-dt);
      let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      const spd=P.spray?5.4:7.4;let moving=false;
      if(P.down>0){const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.vx*=.88;P.vz*=.88}
      else if(L>.12){const nx=P.x+ix*spd*dt,nz=P.z+iz*spd*dt;if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;moving=true;P.mvFace=Math.atan2(ix,iz)}
      P.moving=moving;
      /* 겨냥: 최근에 움직인 마우스 > 이동 방향 */
      if(performance.now()-mouse.t<2500){const v=new THREE.Vector3(mouse.x,mouse.y,.5).unproject(cam),dr=v.sub(cam.position).normalize();if(dr.y<-.01){const k=-cam.position.y/dr.y,gx=cam.position.x+dr.x*k,gz=cam.position.z+dr.z*k;P.face=Math.atan2(gx-P.x,gz-P.z)}}
      else if(moving)P.face=P.mvFace;
      if(keys.sp&&P.y<=.001&&P.down<=0){P.vy=8.9;sndJump();keys.sp=0}
      P.vy-=22*dt;P.y+=P.vy*dt;if(P.y<=0){P.y=0;P.vy=0}
      /* 방수 */
      let nearH=false;for(const hy of hyd)if(Math.hypot(P.x-hy.x,P.z-hy.z)<3.4)nearH=true;
      const want=keys.k&&P.down<=0;
      if(P.choke&&P.pres>=22)P.choke=false;
      P.spray=want&&!P.choke&&P.pres>0;
      if(want&&!P.spray&&P.choke&&Math.random()<dt*6)puff(P.x+Math.sin(P.face)*1,P.z+Math.cos(P.face)*1,0xdddddd,.5,.4,1,.3);
      if(P.spray){P.pres=Math.max(0,P.pres-21*dt);if(P.pres<=0){P.choke=true;say('💧 수압이 바닥났다! 소화전으로',1.4)}doSpray(dt);hiss(true)}
      else hiss(false);
      if(nearH){if(P.pres<100&&!P.spray){P.pres=Math.min(100,P.pres+55*dt);if(Math.random()<dt*6)sndRefill()}}else if(!P.spray)P.pres=Math.min(100,P.pres+7*dt);
      /* 불 */
      tickT+=dt;if(tickT>=.3){simTick(tickT);tickT=0}
      updateFire(dt);
      /* 화상 */
      if(P.y<.55){const pc=tc(P.x),pr=tr(P.z);for(let r=pr-1;r<=pr+1;r++)for(let c=pc-1;c<=pc+1;c++){if(c<0||r<0||c>=COLS||r>=ROWS)continue;const i=I(c,r);if(h[i]>.35&&kind[i]!==2){const ddx=Math.max(0,Math.abs(P.x-wx(c))-1),ddz=Math.max(0,Math.abs(P.z-wz(r))-1);if(Math.hypot(ddx,ddz)<.18)hurt(P.x-wx(c),P.z-wz(r),'🔥 불길에 휩싸였다!')}}}
      /* 스파크 */
      for(const s of sparks){const t=(clock+s.ph)%2.8;s.on=t>1.7&&t<2.7;const warn=t>1.2&&t<=1.7;s.g.children.forEach((m,q)=>{if(q<3){m.visible=s.on||warn;m.material.opacity=s.on?.95:.25+.25*Math.sin(clock*40);m.position.x=(s.x0+s.x1)/2+(s.on?rnd(-.2,.2):0)}});s.w.material.opacity=s.on?.22:0;
        if(s.on){if(Math.random()<dt*20)sparkFx(rnd(s.x0,s.x1),.3,wz(rnd(9,12)),0xfff0a0,2);if(!s.snd||clock-s.snd>.45){s.snd=clock;sndZap()}
          if(P.y<.5&&P.x>s.x0&&P.x<s.x1&&tr(P.z)>=9&&tr(P.z)<=11)hurt(0,1,'⚡ 감전!')}}
      /* 천장 잔해 */
      if(burnN>0){debT-=dt;if(debT<=0){debT=rnd(6,9);for(let tries=0;tries<20;tries++){const c=clamp(tc(P.x)+Math.round(rnd(-6,6)),1,COLS-2),r=clamp(tr(P.z)+Math.round(rnd(-5,5)),1,ROWS-2),i=I(c,r);if(kind[i]===0){addDebris(wx(c),wz(r));break}}}}
      for(let i=debris.length-1;i>=0;i--){const d=debris[i];d.t+=dt;const k=d.t/d.T;d.fill.scale.setScalar(Math.max(.05,1.5*k));d.ring.material.opacity=.6+.4*Math.sin(d.t*18);if(d.t>=d.T){dropDebris(d);debris.splice(i,1)}}
      /* 연기 · 불똥 */
      if(burnN>0&&fx.length<170){const cnt=Math.min(3,1+Math.floor(burnN/40));for(let q=0;q<cnt;q++)if(Math.random()<dt*14){const bi=pickBurn();if(bi>=0&&h[bi]>.5)puff(wx(bi%COLS),wz(Math.floor(bi/COLS)),0x24201c,rnd(2.2,3.2),rnd(1.8,2.6),rnd(1.4,2.4),.5)}
        if(Math.random()<dt*9){const bi=pickBurn();if(bi>=0&&h[bi]>.4){const m=new THREE.Mesh(sphG,MB(0xffa040,{transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.scale.setScalar(.22);m.position.set(wx(bi%COLS)+rnd(-.5,.5),1,wz(Math.floor(bi/COLS))+rnd(-.5,.5));scene.add(m);fx.push({m,vx:rnd(-.8,.8),vz:rnd(-.8,.8),vy:rnd(2,4),t:0,life:rnd(1,1.8),g:-.8,op:1})}}}
      /* 승패 */
      if(charN/totalFloor>FAILCH)finish(false,'건물이 불길에 휩싸였다!');
      else if(burnN===0&&emN===0&&!debris.length){winT+=dt;if(winT>.6)finish(true)}else winT=0;
      if(Math.random()<dt*Math.min(12,burnN*.6))sndCrackle();
    }
    /* 효과 */
    for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.t+=dt;d.vy-=9*dt;d.m.position.x+=d.vx*dt;d.m.position.y=Math.max(.05,d.m.position.y+d.vy*dt);d.m.position.z+=d.vz*dt;if(d.t>=d.life){scene.remove(d.m);drops.splice(i,1)}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.vy-=(f.g||0)*dt;f.m.position.y+=f.vy*dt;if(f.grow)f.m.scale.multiplyScalar(1+f.grow*dt);const k=f.t/f.life;f.m.material.opacity=(f.op||1)*(1-k);if(f.t>=f.life){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    shake=Math.max(0,shake-dt*1.4);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    dmg.style.opacity=Math.max(0,parseFloat(dmg.style.opacity||0)-dt*1.8);
  }
  function draw(){
    meRoot.position.set(P.x,P.y,P.z);me.g.rotation.y=P.face;
    if(P.down>0){me.g.rotation.x=-.5}else me.g.rotation.x=0;
    const air=P.y>.05;
    if(state==='over'&&end&&end.stats.escaped)pose(me,'wave',clock);
    else if(P.moving&&state==='play'&&!air){P.ft+=.016;pose(me,'run',P.ft*60*.016*.95)}
    else if(air)pose(me,'run',clock*7);else pose(me,'idle',clock);
    if(me.arms&&me.arms[0]&&state==='play'){me.arms[0].rotation.x=-1.3;me.arms[0].rotation.z=0;if(me.arms[1]){me.arms[1].rotation.x=-1.2;me.arms[1].rotation.z=0}}
    /* 불꽃 */
    let hot=[];
    for(let i=0;i<N;i++){if(kind[i]===2)continue;const hv=h[i],ev=em[i];
      if(hv>.05||ev>.02){let f=fl[i];if(!f)f=fl[i]=mkFlame(i);f.g.visible=true;
        if(hv>.05){const s=.5+.8*Math.min(1.8,hv);f.cs.forEach((m,k)=>{m.visible=true;const q=Math.sin(clock*(11+k*3)+f.ph+k)*.18,w=s*(k?.95:1.25)*(1+q*.4),hh=s*(k?1.7:2.4)*(1+q);m.scale.set(w,hh,1);m.position.set(m.userData.ox+Math.sin(clock*5+k+f.ph)*.08,hh*.45,m.userData.oz)});f.gl.visible=true;f.gl.scale.setScalar(.7+.6*Math.min(1.6,hv));f.e.visible=true;f.e.material.opacity=.7;hot.push([i,hv,Math.hypot(wx(i%COLS)-P.x,wz(Math.floor(i/COLS))-P.z)])}
        else{f.cs.forEach(m=>m.visible=false);f.gl.visible=false;f.e.visible=true;f.e.scale.setScalar(.8+.2*Math.sin(clock*5+f.ph))}}
      else if(fl[i])fl[i].g.visible=false}
    for(const fu of furn){const k=h[fu.i]>.1?.35:(fuel[fu.i]<=0?.28:1);fu.m.material.color.setHex(fu.col).multiplyScalar(k)}
    hot.sort((a,b)=>b[1]*2-b[2]*.12-(a[1]*2-a[2]*.12));
    lights.forEach((l,k)=>{const q=hot[k];if(q){const i=q[0];l.position.set(wx(i%COLS),2.2,wz(Math.floor(i/COLS)));l.intensity=(.9+.5*Math.sin(clock*13+k))*Math.min(1.6,.5+q[1]);}else l.intensity=0});
    pFill.position.set(P.x,3,P.z);
    for(const hy of hyd){hy.ring.material.opacity=Math.hypot(P.x-hy.x,P.z-hy.z)<3.4?.95:.45+.2*Math.sin(clock*3);hy.sp.position.y=2.9+Math.sin(clock*3)*.2}
    /* 카메라 */
    const tx=P.x,tz=P.z;cam.position.x+=(tx-cam.position.x)*.12;cam.position.z+=((tz+10)-cam.position.z)*.12;cam.position.y=16.5;
    const sh=shake*shake*2.4;cam.position.x+=rnd(-1,1)*sh;
    cam.lookAt(cam.position.x+(sh?rnd(-1,1)*sh:0),0,cam.position.z-10.5);
    /* HUD */
    hpE.textContent=P.hp>0?'❤️'.repeat(P.hp):'💀';
    let cn=0;for(let i=0;i<N;i++)if(core[i]&&h[i]>.05)cn++;midE.innerHTML=state==='ready'?'':`🔥 화점 ${cn}곳 · 불길 ${burnN}<small>잔불 ${emN}</small>`;
    rtE.textContent='🚒';
    gI.style.width=P.pres+'%';gI.style.background=P.choke?'#d04a3a':P.pres<30?'#e0a030':'#4aa8ff';gS.textContent=P.choke?'⛔ 수압 회복 중…':P.spray?'방수 중':'소화전 근처에서 빠르게 회복';
    const ch=clamp(charN/totalFloor/FAILCH,0,1);bI.style.width=ch*100+'%';bI.style.background=ch>.75?'#ff3a2a':ch>.45?'#ff9a2a':'#ffd24a';
    smk.style.opacity=Math.min(.5,burnN/90);
    /* 지도 */
    mg2.clearRect(0,0,102,63);const mxs=102/COLS,mzs=63/ROWS;
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const i=I(c,r);if(kind[i]===2){mg2.fillStyle='#463a30';mg2.fillRect(c*mxs,r*mzs,mxs+.3,mzs+.3)}else if(h[i]>.05){mg2.fillStyle=core[i]?'#ff2a10':'#ff8a20';mg2.fillRect(c*mxs,r*mzs,mxs+.3,mzs+.3)}else if(em[i]>.02){mg2.fillStyle='#a03a20';mg2.fillRect(c*mxs,r*mzs,mxs+.3,mzs+.3)}else if(fuel[i]<=0){mg2.fillStyle='#14100c';mg2.fillRect(c*mxs,r*mzs,mxs+.3,mzs+.3)}}
    for(const hy of hyd){mg2.fillStyle='#5ab8ff';mg2.fillRect(tc(hy.x)*mxs-1,11*mzs,3,3)}
    mg2.fillStyle='#fff';mg2.beginPath();mg2.arc(P.x/T*mxs,P.z/T*mzs,2.4,0,7);mg2.fill();
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[소방관 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  function startGame(){state='play';say('🔥 불길을 꺼라! 화점 뿌리까지!',2.6)}
  window.__fireDbg={P,h,em,fuel,wet,core,kind,COLS,ROWS,I,keys,step:dt=>step(dt),draw,get state(){return state},get burnN(){return burnN},get emN(){return emN},get charN(){return charN},totalFloor,wx,wz,finish:(a,b)=>finish(a,b),cleanup:()=>cleanup(),debris,hyd};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="fgl" x="-45%" y="-45%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="fgs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
<radialGradient id="fvg" cx="50%" cy="55%" r="75%"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient>
<linearGradient id="ffl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd24a"/><stop offset=".5" stop-color="#ff7a1a"/><stop offset="1" stop-color="#c0200a"/></linearGradient></defs>
<rect width="800" height="600" fill="#140c0a"/><polygon points="0,0 800,0 580,200 220,200" fill="#241612"/><polygon points="0,600 800,600 580,380 220,380" fill="#2a1c14"/><polygon points="0,0 220,200 220,380 0,600" fill="#33241a"/><polygon points="800,0 580,200 580,380 800,600" fill="#33241a"/><rect x="220" y="200" width="360" height="180" fill="#0c0807"/>
<ellipse cx="400" cy="300" rx="260" ry="120" fill="#ff6a1a" opacity=".35" filter="url(#fgs)"/>
<g filter="url(#fgl)"><path d="M300 380 Q290 290 320 250 Q330 300 350 270 Q360 220 380 200 Q400 260 420 240 Q440 300 460 260 Q480 300 470 380Z" fill="url(#ffl)"/><path d="M80 560 Q70 450 110 400 Q130 470 150 430 Q170 380 190 360 Q210 450 230 560Z" fill="url(#ffl)" opacity=".9"/><path d="M600 560 Q600 470 640 430 Q660 490 690 450 Q710 400 730 390 Q750 470 760 560Z" fill="url(#ffl)" opacity=".9"/></g>
<g fill="#cfe8ff" opacity=".8"><circle cx="360" cy="400" r="3"/><circle cx="390" cy="410" r="2.5"/><circle cx="420" cy="405" r="3"/><circle cx="450" cy="415" r="2"/><circle cx="500" cy="420" r="2.5"/></g>
<g filter="url(#fgl)"><path d="M430 520 Q520 470 600 410" stroke="#9fd6ff" stroke-width="14" fill="none" opacity=".75"/><path d="M430 520 Q520 470 600 410" stroke="#fff" stroke-width="4" fill="none"/></g>
<g fill="#e8e8e8" opacity=".35" filter="url(#fgs)"><circle cx="600" cy="380" r="40"/><circle cx="560" cy="350" r="30"/><circle cx="640" cy="350" r="28"/></g>
<g fill="#070403"><ellipse cx="400" cy="548" rx="46" ry="14" opacity=".5"/><rect x="376" y="460" width="48" height="82" rx="14"/><circle cx="400" cy="440" r="18"/><path d="M380 436 Q400 408 420 436Z" fill="#e8c020"/><rect x="418" y="476" width="30" height="10" rx="4" transform="rotate(-24 418 476)"/></g>
<rect width="800" height="600" fill="url(#fvg)"/></svg></div><div class="ic" style="--a:#ff7a2a;--b:#ffd27a"><div class="ihd"><span class="tag">APARTMENT FIRE · RESCUE</span><h2>🚒 소방관 게임</h2></div><p class="lead">고압 물줄기로 <b>불길의 뿌리</b>부터 밀어 끄고, 꺼진 자리의 <b>잔불</b>까지 지워라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>Space</b> 점프(불타는 잔해·전선 스파크) · <b>K</b> 또는 <b>좌클릭</b> 방수 (길게 누르면 계속)</span></li><li><i>2</i><span>꺼져도 <b>붉은 잔불</b>이 남으면 다시 번진다 — 물을 한 번 더 맞혀 완전히 끈다</span></li><li><i>3</i><span><b>수압 게이지</b>: 쏘면 줄고, 복도의 <b>빨간 소화전</b> 옆에서 빠르게 찬다</span></li><li class="w"><i>!</i><span>천장 잔해(주황 원)와 번쩍이는 전선을 조심 · 건물이 45% 타거나 체력이 바닥나면 패배</span></li></ul></div>`,'▶ 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_fire={title:'소방관 게임',run};
})();
