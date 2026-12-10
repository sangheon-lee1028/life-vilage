/* ===== ✈️ 전투기 조종사 게임 — 창공의 추격전: 애프터버너 락온 & 적기 격추 (직업별 미니게임 · 전투기 조종사 3→4단계) =====
 * 2D 탑다운 종스크롤 공중전. 황혼의 구름 바다 위, 기밀 데이터를 훔쳐 달아나는 적 편대(5대)를 끝까지 쫓아 모두 격추한다.
 * 조작: W A S D 기동(위로 = 애프터버너 가속) · K 또는 좌클릭 발사 (폰: 왼쪽 조이스틱 + 오른쪽 발사 버튼)
 *   · 기수 앞 초록 조준 링 안에 적기를 약 1초 가두면 빨간 LOCK-ON → 발사하면 유도 미사일.
 *   · 락온 전 발사는 무유도 로켓 — 가까운 적기·플레어·적 미사일을 직접 맞춘다.
 *   · 일반기는 플레어로 첫 미사일을 떼어낸다 → 한 발 더. 에이스기는 구름 속으로 숨었다가 역습 미사일을 쏜다.
 *   · 경고선이 뜨면 급기동으로 따돌려라. 기체 3번 피격 시 격추. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 체력 ×200 + 명중률 보너스(최대 200). 등급 S 1650 · A 1400 · B 1150 · C 그 밑 */
(function(){
const GRADES=[['S',1650],['A',1400],['B',1150],['C',0]];
const LH=760,HP=3;
const CSS=`#mgPl{position:absolute;inset:0;background:#10163a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPl canvas{display:block;width:100%;height:100%}
#mgPl .msg{position:absolute;left:0;right:0;top:20%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPl .msg.on{opacity:1}
#mgPl .ov{--a:#5ad2ff;--b:#ffb866;position:absolute;inset:0;background:rgba(8,10,28,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPl .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPl .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500}
#mgPl .ov b{font-weight:800;color:#fff3b0}
#mgPl .ov .keys{font-size:15px;color:#ffe9a8}
#mgPl .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#10163a}
#mgPl .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPl .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(8,10,28,.34),rgba(8,10,28,.62));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPl .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPl .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPl .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPl .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPl .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPl .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(10,12,30,.64);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPl .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPl .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#0a1020;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPl .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPl .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#0a1020;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:plbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes plbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPl .ov{padding:20px 16px 44px}#mgPl .ic{gap:10px;padding:26px 22px 22px}#mgPl .ic h2{font-size:34px}#mgPl .ic p.lead{font-size:18px;line-height:1.4}#mgPl .ic ul.rl{gap:6px}#mgPl .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPl .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPl .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPl .ic h2{font-size:36px}#mgPl .ic ul.rl li{font-size:16px}}
#mgPl .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPl .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPl .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,90,70,.35);border:2px solid rgba(255,120,90,.9);display:none;align-items:center;justify-content:center;font-size:20px;text-align:center}
@media (pointer:coarse){#mgPl .stick{display:block}#mgPl .jump{display:flex}}`;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function mkCloud(base,dark,seed){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');let s=seed;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const P=[];for(let i=0;i<26;i++)P.push([60+r()*136,84+r()*90+(r()-.5)*30,28+r()*36]);P.sort((a,b)=>a[1]-b[1]);
  for(const p of P){const gr=g.createRadialGradient(p[0]-p[2]*.25,p[1]-p[2]*.4,p[2]*.1,p[0],p[1],p[2]);gr.addColorStop(0,'rgba(255,238,220,.97)');gr.addColorStop(.5,`rgba(${base},.92)`);gr.addColorStop(1,`rgba(${dark},0)`);g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],p[2],0,7);g.fill()}return c}

function run(root,ctx){return new Promise(resolve=>{
  if(!document.getElementById('mgPlCss')){const s=document.createElement('style');s.id='mgPlCss';s.textContent=CSS;document.head.appendChild(s)}
  const wrap=document.createElement('div');wrap.id='mgPl';root.appendChild(wrap);
  const cv=document.createElement('canvas');wrap.appendChild(cv);const g=cv.getContext('2d');
  /* 소리 */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,sweep){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+dur);f.Q.value=q;const gn=a.createGain();gn.gain.value=vol;s.connect(f);f.connect(gn);gn.connect(a.destination);s.start(t)}
  function tone(fq,dur,vol,type,slide){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),gn=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(fq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(gn);gn.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  const sndLaunch=()=>noise(.7,500,.8,'bandpass',.35,2600),sndRocket=()=>noise(.12,2200,.7,'highpass',.18),sndBoom=big=>{noise(big?.9:.45,big?500:900,.6,'lowpass',big?.7:.4,60);tone(big?90:130,.4,big?.4:.2,'sine',40)},sndFlare=()=>noise(.5,5000,.8,'highpass',.2),sndHurt=()=>{noise(.5,300,.5,'lowpass',.7,50);tone(180,.3,.25,'sawtooth',60)},sndWarn=()=>{tone(880,.18,.12,'square');setTimeout(()=>tone(660,.18,.12,'square'),200)};
  let eng=null;function engine(){const a=ac();if(!a||eng)return;const o=a.createOscillator(),o2=a.createOscillator(),gn=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o2.type='square';o.frequency.value=70;o2.frequency.value=35;f.type='lowpass';f.frequency.value=380;gn.gain.value=.05;o.connect(f);o2.connect(f);f.connect(gn);gn.connect(a.destination);o.start();o2.start();eng={o,o2,f,gn}}
  let lockOsc=null;function lockTone(on){const a=ac();if(!a)return;if(on&&!lockOsc){const o=a.createOscillator(),gn=a.createGain();o.type='square';o.frequency.value=1500;gn.gain.value=.05;o.connect(gn);gn.connect(a.destination);o.start();lockOsc={o,gn}}else if(!on&&lockOsc){try{lockOsc.o.stop()}catch(e){}lockOsc=null}}
  /* 화면 */
  let LW=520,sc=1,ox=0,CX=260,B=240;
  function resize(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight,d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;sc=h/LH;LW=w/sc;CX=LW/2;B=Math.min(250,LW/2-26);g.setTransform(sc*d,0,0,sc*d,0,0)}
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  /* 구름 층 */
  const spr={far:[mkCloud('165,150,205','80,70,135',11),mkCloud('175,160,215','85,75,140',23)],mid:[mkCloud('225,205,225','130,110,175',37),mkCloud('240,215,220','150,120,170',41),mkCloud('228,214,236','125,115,180',53)],near:[mkCloud('255,230,220','190,150,170',67),mkCloud('250,225,235','180,150,190',71)]};
  const mkLayer=(n,sp,ss,al,list,sp2)=>{const a=[];for(let i=0;i<n;i++)a.push({x:rnd(-100,1200),y:rnd(-200,LH+200),s:rnd(ss*.8,ss*1.25),sp:sp*rnd(.85,1.15),a:al,spr:list[i%list.length],fl:Math.random()<.5});return a};
  const layers=[mkLayer(16,.28,1.2,.5,spr.far),mkLayer(14,.62,1.5,.78,spr.mid)];const fore=mkLayer(5,1.9,2.4,.2,spr.near);
  /* 상태 */
  const P={x:CX,y:LH-170,vx:0,vy:0,hp:HP,inv:0,cd:0,bank:0};
  const en=[],ms=[],rk=[],em=[],fl=[],pt=[],tr=[];
  const MAXA=6,NTOT=20;let spawnT=1;
  for(let i=0;i<NTOT;i++){const ace=i%4===3;en.push({ace,q:true,x:CX,y:-90,t:rnd(0,6),ph:rnd(0,6),hp:ace?5:3,mx:ace?5:3,flares:ace?2:1,alive:true,vis:false,hid:false,hidT:0,cover:0,hideCd:rnd(4,6),warn:0,fireCd:ace?99:rnd(4,7),yb:rnd(90,300),bank:0,tx:0,jink:1,wt:[[],[]],flash:0})}
  const total=en.length;let kills=0,fired=0,hitG=0,time=0,state='ready',end=null,shake=0,flashR=0,msgT=0,lockE=null,lockT=0,lostT=0,locked=false,beepT=0,warnBeep=0,over=0,scroll=260;
  const keys={};let joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','k',' '].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.ov')){e.preventDefault();keys.k=1}});
  addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===0)keys.k=0},true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='jump';kb.innerHTML='🚀<br>발사';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();keys.k=1});kb.addEventListener('pointerup',()=>keys.k=0);kb.addEventListener('pointercancel',()=>keys.k=0);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  /* 조종사 얼굴 (마을 캐릭터 · 머리와 얼굴만) */
  const SS=(typeof S!=='undefined'&&S)||{};let pr=null,pScene=null,pCam=null,pMe=null,pFrame=0;
  const pBox=document.createElement('div');pBox.style.cssText='position:absolute;left:max(14px,env(safe-area-inset-left));top:52px;width:92px;height:92px;border-radius:50%;overflow:hidden;border:3px solid #5dff8a;box-shadow:0 0 14px rgba(93,255,138,.55),inset 0 0 16px rgba(0,0,0,.5);background:radial-gradient(circle at 50% 35%,#31406e,#10163a);pointer-events:none;transition:border-color .2s,box-shadow .2s';wrap.appendChild(pBox);
  try{const W3=window.W3D||{};if(W3.person){const look=ctx&&ctx.look||SS.look||null,male=ctx&&ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
    pMe=W3.person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});
    pr=new THREE.WebGLRenderer({antialias:true,alpha:true});pr.setSize(184,184,false);pr.setPixelRatio(1);pr.domElement.style.cssText='width:100%;height:100%;display:block';pBox.appendChild(pr.domElement);
    pScene=new THREE.Scene();pScene.add(pMe.g,new THREE.HemisphereLight(0xdfe8ff,0x40305a,1.1));const dl=new THREE.DirectionalLight(0xffd0a0,.9);dl.position.set(1.5,2.5,2);pScene.add(dl);
    const hm=new THREE.MeshLambertMaterial({color:0x4a5a52}),cap=new THREE.Mesh(new THREE.SphereGeometry(.345,22,12,0,Math.PI*2,0,Math.PI*.5),hm);cap.position.set(0,1.665,-.01);cap.rotation.x=-.12;pScene.add(cap);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.345,.03,8,24),new THREE.MeshLambertMaterial({color:0x2a3430}));rim.rotation.x=Math.PI/2-.12;rim.position.set(0,1.665,-.01);pScene.add(rim);
    const vis=new THREE.Mesh(new THREE.BoxGeometry(.5,.07,.1),new THREE.MeshLambertMaterial({color:0x7fd8ff,transparent:true,opacity:.7}));vis.position.set(0,1.745,.3);vis.rotation.x=-.5;pScene.add(vis);
    const mk=new THREE.Mesh(new THREE.BoxGeometry(.22,.13,.1),new THREE.MeshLambertMaterial({color:0x23282a}));mk.position.set(0,1.545,.255);pScene.add(mk);
    pCam=new THREE.PerspectiveCamera(26,1,.1,20);pCam.position.set(0,1.68,2.3);pCam.lookAt(0,1.63,0)}else pBox.style.display='none'}catch(e){pBox.style.display='none';pr=null}
  function renderPilot(){if(!pr)return;if(++pFrame%3)return;const lk=locked,warn=en.some(e=>e.alive&&e.warn>0)||em.some(m=>m.t<m.life),hurtN=P.inv>0;
    pMe.g.rotation.y=-P.bank*.55+Math.sin(time*.8)*.05;if(pMe.head)pMe.head.rotation.x=-Math.max(0,-P.vy/260)*.25+P.vy/260*.12;
    pBox.style.borderColor=hurtN?'#ff3a3a':warn?(Math.floor(time*8)%2?'#ff4a3a':'#ffd447'):lk?'#ff4a3a':'#5dff8a';pBox.style.boxShadow=`0 0 14px ${hurtN||lk||warn?'rgba(255,74,58,.6)':'rgba(93,255,138,.55)'},inset 0 0 16px rgba(0,0,0,.5)`;
    pr.render(pScene,pCam)}
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  /* 효과 */
  function boom(x,y,size,col){sndBoom(size>1.2);shake=Math.max(shake,size>1.2?.5:.18);
    for(let i=0;i<Math.round(14*size);i++){const a=rnd(0,6.283),s=rnd(30,260)*size;pt.push({k:'f',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:rnd(14,34)*size,t:0,life:rnd(.45,.95)})}
    for(let i=0;i<Math.round(10*size);i++){const a=rnd(0,6.283),s=rnd(120,420)*size;pt.push({k:'d',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,rot:rnd(0,6),vr:rnd(-12,12),w:rnd(3,8),t:0,life:rnd(.6,1.3),col:Math.random()<.5?'#2a2c38':'#ffb44a'})}
    pt.push({k:'r',x,y,r:10,t:0,life:.5,max:90*size})}
  const puff=(x,y,r,vy,life,a)=>pt.push({k:'s',x,y,vx:rnd(-12,12),vy:vy,r,t:0,life,a:a||.5});
  function launchGuided(e){ms.push({x:P.x,y:P.y-30,a:0,sp:220,tgt:e,t:0,life:5.5,flared:false,fd:rnd(.28,.45)});fired++;sndLaunch();P.cd=1.05}
  function fire(){
    if(locked&&lockE&&lockE.alive&&!lockE.hid){launchGuided(lockE);lockT=0;return}
    P.cd=.17;sndRocket();for(const s of[-14,14])rk.push({x:P.x+s,y:P.y-22,t:0})}
  function dropFlare(e){e.flares--;sndFlare();for(let i=0;i<3;i++)fl.push({x:e.x+rnd(-16,16),y:e.y+20,vx:rnd(-50,50),vy:rnd(130,200),t:0,life:2.3});say('🔥 플레어! 한 발 더',1.2)}
  function killEnemy(e){e.alive=false;kills++;boom(e.x,e.y,e.ace?1.8:1.3);
    for(let i=0;i<14;i++)puff(e.x+rnd(-20,20),e.y+rnd(-20,20),rnd(18,36),rnd(20,70),rnd(1.2,2),.55);
    if(lockE===e){lockE=null;lockT=0}
    if(kills<total&&kills%4===0&&P.hp<HP){P.hp++;say(`🔧 기체 수리 +1 (${kills}/${total})`,1.8)}else say(kills>=total?'🏆 편대 전멸!':`💥 격추! ${kills}/${total}`,1.6);if(kills>=total){state='won';setTimeout(()=>finish(true),1800)}}
  function hitEnemy(e,d){e.hp-=d;e.flash=.15;if(e.hp<=0)killEnemy(e);else boom(e.x,e.y,.55)}
  function hurt(){if(P.inv>0||state!=='play')return;P.hp--;P.inv=1.5;shake=.7;flashR=1;sndHurt();boom(P.x,P.y,.8);if(P.hp<=0){boom(P.x,P.y,2);state='lost';setTimeout(()=>finish(false,'기체가 격추되었다'),1000)}else say(`⚠ 피격! 남은 기체 ${P.hp}`,1.4)}
  function finish(ok,why){if(end)return;state='over';
    const acc=fired?hitG/fired:0,sc=ok?Math.round(1000+P.hp*200+acc*200):60+kills*40;const gr=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:gr,stats:{escaped:ok,hearts:Math.max(0,P.hp),kills,missiles:fired,hits:hitG,time:Math.round(time)}};lockTone(false);
    overlay(`<h2>${ok?'✈️ 창공 장악!':'💥 '+why}</h2><p>${ok?'도망치던 적 편대를 모두 격추했다.':'이번 추격은 실패했다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${gr}</b> · ${sc}점<br>격추 ${kills}/${total} · 남은 기체 ${'❤️'.repeat(Math.max(0,P.hp))||'없음'} · 유도탄 ${hitG}/${fired} 명중</p>`,'▶ 결과 받기',done)}
  let raf=0,last=performance.now(),cleaned=false;
  function done(){cleanup();resolve(end)}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();lockTone(false);try{pr&&pr.dispose()}catch(e){}try{eng&&(eng.o.stop(),eng.o2.stop())}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  /* ---- 갱신 ---- */
  function step(dt){
    const play=state==='play';
    if(play)time+=dt;
    const up=keys.w||keys.arrowup,dn=keys.s||keys.arrowdown;
    scroll=260*(1+(up?.4:0)-(dn?.25:0));
    for(const L of layers.concat([fore]))for(const c of L){c.y+=scroll*L_sp(L)*dt;if(c.y>LH+260){c.y=rnd(-380,-220);c.x=rnd(-100,LW+100)}}
    /* 플레이어 */
    let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,iy=(dn?1:0)-(up?1:0)+joy.y;const L=Math.hypot(ix,iy);if(L>1){ix/=L;iy/=L}
    if(!play){ix=0;iy=0}
    P.vx+=(ix*320-P.vx)*Math.min(1,dt*6);P.vy+=(iy*260-P.vy)*Math.min(1,dt*6);
    P.x=clamp(P.x+P.vx*dt,CX-B,CX+B);P.y=clamp(P.y+P.vy*dt,330,LH-80);P.bank+=(P.vx/320-P.bank)*Math.min(1,dt*8);P.inv-=dt;P.cd-=dt;
    if(eng){eng.o.frequency.value=62+(up?28:dn?-12:0)+scroll*.02;eng.f.frequency.value=330+(up?260:0);eng.gn.gain.value=state==='ready'?0:.05+(up?.02:0)}
    /* 적 */
    if(play){let act=0;for(const e of en)if(e.alive&&!e.q)act++;spawnT-=dt;if(act<MAXA&&spawnT<=0){const q=en.find(e=>e.q);if(q){q.q=false;q.x=CX+rnd(-B,B)*.8;q.y=-90;q.t=0;spawnT=rnd(2.2,3.6)}}}
    for(const e of en){if(!e.alive)continue;e.t+=dt;if(e.flash>0)e.flash-=dt;
      if(e.q)continue;
      if(!e.vis&&e.y>40)e.vis=true;
      const wasX=e.x;
      let fq=(e.ace?1.05:.85)*e.jink,A=B*(e.ace?.9:.78)*(.85+.15*e.jink);
      if(lockE===e&&lockT>.55&&!e.hid)e.jink+=(1.8-e.jink)*Math.min(1,dt*3);else e.jink+=(1-e.jink)*Math.min(1,dt*1.5);
      if(e.hid){/* 구름 속: 천천히 앞으로 */e.hidT-=dt;e.cover+=(1-e.cover)*Math.min(1,dt*6);e.y+=(e.yb-e.y)*dt;
        if(e.hidT<=0){e.hid=false;e.x=clamp(P.x+rnd(-90,90),CX-B,CX+B);e.y=rnd(100,150);e.warn=.95;e.fireCd=99;sndWarn();say('⚠ 에이스 역습! 미사일 경고!',1.6)}}
      else{e.cover+=(0-e.cover)*Math.min(1,dt*3);
        const tx=CX+Math.sin(e.t*fq+e.ph)*A,ty=e.yb+Math.sin(e.t*.7+e.ph*2)*48+(e.ace?0:Math.sin(e.t*1.9)*10);
        const vm=e.ace?290:215;e.x+=clamp((tx-e.x)*3.2,-vm,vm)*dt;e.y+=clamp((ty-e.y)*2.2,-vm*.6,vm*.6)*dt;
        if(e.y<30)e.y=30;if(e.y<45&&time>=e.delay)e.vis=true}
      e.bank+=((e.x-wasX)/(dt||1)/260-e.bank)*Math.min(1,dt*8);
      if(play&&e.vis){
        if(e.warn>0){e.warn-=dt;if(e.warn<=0){const a=Math.atan2(P.x-e.x,-(P.y-e.y));em.push({x:e.x,y:e.y+10,a,sp:e.ace?215:190,tn:e.ace?1.35:1.05,t:0,life:5});sndLaunch()}}
        else if(e.ace){if(!e.hid){e.hideCd-=dt;if(e.hideCd<=0||(lockE===e&&lockT>.8)){e.hid=true;e.hidT=2.3;e.hideCd=rnd(6,8);lockE=lockE===e?null:lockE;if(lockE===null)lockT=0;for(let i=0;i<8;i++)puff(e.x+rnd(-24,24),e.y+rnd(-20,20),rnd(26,46),rnd(40,90),1.6,.7);say('☁ 에이스가 구름 속으로!',1.4)}}}
        else if(!e.hid){e.fireCd-=dt;if(e.fireCd<=0){e.fireCd=rnd(4.5,7.5);if(em.filter(m=>m.t<m.life).length+en.filter(x=>x.warn>0).length<3){e.warn=.85;sndWarn()}}}}
      if(e.vis&&Math.random()<dt*14&&!e.hid)puff(e.x,e.y+22,rnd(5,9),rnd(40,90),.7,.28);
      /* 날개 끝 비행운 */
      if(e.vis&&!e.hid)for(let s=0;s<2;s++){e.wt[s].push({x:e.x+(s?1:-1)*(32-Math.abs(e.bank)*8),y:e.y+8,a:.5})}
      for(const w of e.wt){for(const p of w){p.y+=scroll*dt;p.a-=dt*.5}while(w.length&&(w[0].a<=0||w[0].y>LH+20))w.shift()}
    }
    /* 락온 */
    const rx=P.x,ry=P.y-240,RR=92;let best=null,bd=1e9;
    if(play)for(const e of en){if(!e.alive||e.hid||!e.vis||e.cover>.3)continue;const d=Math.hypot(e.x-rx,e.y-ry);if(d<RR+(e===lockE?24:0)&&d<bd){best=e;bd=d}}
    if(best){if(best===lockE)lockT=Math.min(1.2,lockT+dt);else{lockE=best;lockT=0}lostT=0}else{lostT+=dt;if(lostT>.3){lockE=null;lockT=0}}
    const was=locked;locked=!!lockE&&lockT>=1;
    if(locked&&!was)say('🔴 LOCK-ON! K 발사',1.2);
    lockTone(locked&&play);
    if(lockE&&!locked&&play){beepT-=dt;if(beepT<=0){tone(1250,.06,.07,'square');beepT=.5-.4*lockT}}
    /* 발사 */
    if(play&&(keys.k||keys[' '])&&P.cd<=0)fire();
    /* 유도 미사일 */
    for(let i=ms.length-1;i>=0;i--){const m=ms[i];m.t+=dt;m.sp=Math.min(470,m.sp+360*dt);let tg=m.tgt;
      if(tg&&tg.alive===false)tg=m.tgt=null;if(tg&&tg.life!==undefined&&tg.t>=tg.life)tg=m.tgt=null;
      /* 적이 플레어를 뿌린다 */
      if(tg&&tg.ace!==undefined&&!m.flared&&tg.flares>0&&m.t>m.fd&&Math.hypot(tg.x-m.x,tg.y-m.y)<340){m.flared=true;dropFlare(tg);const f=fl[fl.length-2];if(f)m.tgt=tg=f}
      if(tg&&tg.hid){m.tgt=tg=null}
      if(tg){const want=Math.atan2(tg.x-m.x,-(tg.y-m.y));let d=want-m.a;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;m.a+=clamp(d,-5.4*dt,5.4*dt)}
      m.x+=Math.sin(m.a)*m.sp*dt;m.y-=Math.cos(m.a)*m.sp*dt;puff(m.x-Math.sin(m.a)*14,m.y+Math.cos(m.a)*14,rnd(5,9),rnd(0,20),.9,.55);
      let dead=m.t>m.life||m.y<-60||m.y>LH+60||m.x<CX-LW||m.x>CX+LW;
      if(m.tgt&&m.tgt.life!==undefined){if(Math.hypot(m.tgt.x-m.x,m.tgt.y-m.y)<26){boom(m.tgt.x,m.tgt.y,.7);m.tgt.t=99;dead=true}}
      else for(const e of en){if(!e.alive||e.hid||!e.vis)continue;if(Math.hypot(e.x-m.x,e.y-m.y)<(e.ace?32:28)){hitG++;hitEnemy(e,2);dead=true;break}}
      if(dead)ms.splice(i,1)}
    /* 로켓 */
    for(let i=rk.length-1;i>=0;i--){const r=rk[i];r.t+=dt;r.y-=680*dt;let dead=r.y<-40;
      if(!dead)for(const e of en){if(!e.alive||e.hid||!e.vis)continue;if(Math.abs(e.x-r.x)<26&&Math.abs(e.y-r.y)<26){hitEnemy(e,1);dead=true;break}}
      if(!dead)for(const f of fl){if(f.t<f.life&&Math.hypot(f.x-r.x,f.y-r.y)<20){f.t=99;boom(f.x,f.y,.4);dead=true;break}}
      if(!dead)for(const m of em){if(m.t<m.life&&Math.hypot(m.x-r.x,m.y-r.y)<22){m.t=99;boom(m.x,m.y,.8);say('🎯 적 미사일 요격!',1);dead=true;break}}
      if(dead)rk.splice(i,1)}
    /* 플레어 · 적 미사일 */
    for(let i=fl.length-1;i>=0;i--){const f=fl[i];f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=Math.pow(.3,dt);if(Math.random()<dt*40)puff(f.x,f.y,rnd(5,10),rnd(20,60),.8,.4);if(f.t>=f.life)fl.splice(i,1)}
    for(let i=em.length-1;i>=0;i--){const m=em[i];m.t+=dt;if(m.t>=m.life){em.splice(i,1);continue}
      const want=Math.atan2(P.x-m.x,-(P.y-m.y));let d=want-m.a;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;m.a+=clamp(d,-(m.tn||1.35)*dt,(m.tn||1.35)*dt);
      m.x+=Math.sin(m.a)*m.sp*dt;m.y-=Math.cos(m.a)*m.sp*dt;m.y+=scroll*.12*dt;puff(m.x-Math.sin(m.a)*12,m.y+Math.cos(m.a)*12,rnd(5,9),rnd(0,20),.8,.5);
      if(play&&Math.hypot(m.x-P.x,m.y-P.y)<20){m.t=99;hurt()}}
    /* 파티클 */
    for(let i=pt.length-1;i>=0;i--){const p=pt[i];p.t+=dt;if(p.t>=p.life){pt.splice(i,1);continue}if(p.k==='r')continue;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt+(p.k==='f'||p.k==='d'?scroll*.35*dt:scroll*.5*dt);if(p.k==='f'){p.vx*=Math.pow(.05,dt);p.vy*=Math.pow(.05,dt)}if(p.k==='d')p.rot+=p.vr*dt}
    /* 내 비행운 */
    for(let s=0;s<2;s++)tr.push({s,x:P.x+(s?1:-1)*(34-Math.abs(P.bank)*8),y:P.y+14,a:.65,w:s});
    for(let i=tr.length-1;i>=0;i--){const p=tr[i];p.y+=scroll*dt;p.a-=dt*.45;if(p.a<=0||p.y>LH+20)tr.splice(i,1)}
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    flashR=Math.max(0,flashR-dt*2.2);shake=Math.max(0,shake-dt*1.6);
    /* 경고음 */
    const warnOn=en.some(e=>e.alive&&e.warn>0)||em.some(m=>m.t<m.life);if(warnOn&&play){warnBeep-=dt;if(warnBeep<=0){tone(960,.1,.07,'square');warnBeep=.32}}
  }
  const L_sp=L=>L===layers[0]?.28:L===layers[1]?.62:1.9;
  /* ---- 그리기 ---- */
  function jetPath(c,s){c.beginPath();c.moveTo(0,-36*s);c.lineTo(5*s,-14*s);c.lineTo(34*s,14*s);c.lineTo(31*s,22*s);c.lineTo(9*s,15*s);c.lineTo(9*s,28*s);c.lineTo(17*s,34*s);c.lineTo(15*s,38*s);c.lineTo(0,33*s);c.lineTo(-15*s,38*s);c.lineTo(-17*s,34*s);c.lineTo(-9*s,28*s);c.lineTo(-9*s,15*s);c.lineTo(-31*s,22*s);c.lineTo(-34*s,14*s);c.lineTo(-5*s,-14*s);c.closePath()}
  function drawJet(x,y,bank,pal,s,boost){
    g.save();g.translate(x+22,y+34);g.rotate(bank*.2);g.scale(1-.18*Math.abs(bank),1);g.globalAlpha=.22;g.fillStyle='#10163a';jetPath(g,s);g.fill();g.restore();
    g.save();g.translate(x,y);g.rotate(bank*.2);g.scale(1-.18*Math.abs(bank),1);
    /* 애프터버너 */
    const fl2=(boost?1.5:1)*(.8+Math.random()*.35);const gr=g.createLinearGradient(0,30*s,0,(30+46*fl2)*s);gr.addColorStop(0,'rgba(255,250,220,.95)');gr.addColorStop(.35,'rgba(255,170,60,.85)');gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.moveTo(-6*s,30*s);g.lineTo(0,(30+46*fl2)*s);g.lineTo(6*s,30*s);g.fill();
    g.fillStyle='rgba(120,200,255,.7)';g.beginPath();g.ellipse(0,32*s,4*s,6*s,0,0,7);g.fill();
    jetPath(g,s);const bg=g.createLinearGradient(-34*s,0,34*s,0);bg.addColorStop(0,pal[1]);bg.addColorStop(.5,pal[0]);bg.addColorStop(1,pal[1]);g.fillStyle=bg;g.fill();g.lineWidth=1.4*s;g.strokeStyle='rgba(0,0,20,.55)';g.stroke();
    g.fillStyle=pal[2];g.beginPath();g.moveTo(0,-30*s);g.lineTo(3*s,-10*s);g.lineTo(0,2*s);g.lineTo(-3*s,-10*s);g.fill();
    g.fillStyle='rgba(120,210,255,.85)';g.beginPath();g.ellipse(0,-8*s,3.2*s,8*s,0,0,7);g.fill();
    g.fillStyle=pal[3];g.fillRect(-28*s,14*s,8*s,3*s);g.fillRect(20*s,14*s,8*s,3*s);
    g.restore()}
  const PAL_ME=['#aeb9cc','#6d7a96','#2a3550','#5ad2ff'],PAL_EN=['#4a4458','#2a2636','#ff5a48','#ff8a5a'],PAL_ACE=['#2c2a36','#14121c','#ffc84a','#ff4a3a'];
  function draw(){
    const w=LW,h=LH;g.save();
    if(shake>0)g.translate(rnd(-1,1)*shake*14,rnd(-1,1)*shake*14);
    /* 하늘 */
    const bgG=g.createLinearGradient(0,0,0,h);bgG.addColorStop(0,'#1a2058');bgG.addColorStop(.5,'#5a3a86');bgG.addColorStop(1,'#e8805c');g.fillStyle=bgG;g.fillRect(-40,-40,w+80,h+80);
    const sun=g.createRadialGradient(w*.78,h+30,10,w*.78,h+30,h*.8);sun.addColorStop(0,'rgba(255,214,140,.75)');sun.addColorStop(.4,'rgba(255,140,100,.28)');sun.addColorStop(1,'rgba(255,120,100,0)');g.fillStyle=sun;g.fillRect(-40,-40,w+80,h+80);
    for(const L of layers)for(const c of L){g.globalAlpha=c.a;const sz=256*c.s;g.drawImage(c.spr,c.x-sz/2,c.y-sz/2,sz,sz)}g.globalAlpha=1;
    /* 비행운 */
    const trail=(arr,wid)=>{for(let s=0;s<2;s++){g.beginPath();let first=true;for(const p of arr){if(p.w!==undefined&&p.w!==s)continue;if(first){g.moveTo(p.x,p.y);first=false}else g.lineTo(p.x,p.y)}g.lineWidth=wid;g.strokeStyle='rgba(255,255,255,.5)';g.lineCap='round';g.stroke()}};
    for(let i=1;i<tr.length;i++){const a=tr[i-1],b=tr[i];if(a.s!==b.s)continue;g.strokeStyle=`rgba(255,255,255,${Math.max(0,b.a*.8)})`;g.lineWidth=2+b.a*3;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
    for(const e of en){for(const wk of e.wt){for(let i=1;i<wk.length;i++){const a=wk[i-1],b=wk[i];g.strokeStyle=`rgba(255,255,255,${Math.max(0,b.a*.55)})`;g.lineWidth=1.5+b.a*2;g.lineCap='round';g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}}
    /* 연기 · 플레어 */
    for(const p of pt)if(p.k==='s'){const k=1-p.t/p.life;g.globalAlpha=p.a*k;g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,p.r*(1+(1-k)*.8),0,7);g.fill()}g.globalAlpha=1;
    for(const f of fl){if(f.t>=f.life)continue;const k=1-f.t/f.life;const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,22);gr.addColorStop(0,`rgba(255,250,200,${k})`);gr.addColorStop(.4,`rgba(255,160,60,${k*.8})`);gr.addColorStop(1,'rgba(255,100,40,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,22,0,7);g.fill()}
    /* 적 */
    for(const e of en){if(!e.alive||!e.vis)continue;const al=e.hid?clamp(1-e.cover,.12,1):1;g.globalAlpha=al;drawJet(e.x,e.y,e.bank,e.ace?PAL_ACE:PAL_EN,e.ace?1.15:.95,false);
      if(e.flash>0){g.globalAlpha=e.flash*5;g.fillStyle='#fff';g.beginPath();g.arc(e.x,e.y,28,0,7);g.fill()}g.globalAlpha=1;
      if(e.cover>.02){g.globalAlpha=Math.min(.95,e.cover);const sz=300;g.drawImage(spr.mid[1],e.x-sz/2,e.y-sz/2,sz,sz);g.globalAlpha=1}}
    /* 경고선 */
    for(const e of en)if(e.alive&&e.warn>0){g.strokeStyle=`rgba(255,60,50,${.45+.4*Math.sin(time*30)})`;g.lineWidth=3;g.setLineDash([14,10]);g.beginPath();g.moveTo(e.x,e.y);g.lineTo(P.x,P.y);g.stroke();g.setLineDash([])}
    /* 내 기체 */
    if(!(P.inv>0&&Math.floor(time*16)%2)&&state!=='lost')drawJet(P.x,P.y,P.bank,PAL_ME,1.05,keys.w||keys.arrowup);
    /* 미사일 */
    const mis=(x,y,a,col)=>{g.save();g.translate(x,y);g.rotate(a);const gr=g.createRadialGradient(0,12,0,0,12,16);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(255,100,40,0)');g.fillStyle=gr;g.beginPath();g.arc(0,12,16,0,7);g.fill();g.fillStyle='#e6ecf6';g.fillRect(-2.5,-12,5,22);g.fillStyle='#ff6a4a';g.beginPath();g.moveTo(-2.5,-12);g.lineTo(0,-19);g.lineTo(2.5,-12);g.fill();g.fillStyle='#8a94aa';g.fillRect(-7,4,14,3);g.restore()};
    for(const m of ms)mis(m.x,m.y,m.a,'rgba(255,230,160,.9)');
    for(const m of em)if(m.t<m.life)mis(m.x,m.y,m.a,'rgba(255,90,70,.95)');
    for(const r of rk){g.fillStyle='#ffe9a0';g.fillRect(r.x-1.5,r.y-8,3,16);g.fillStyle='rgba(255,200,100,.5)';g.fillRect(r.x-3,r.y+6,6,12)}
    /* 폭발 */
    for(const p of pt){const k=1-p.t/p.life;
      if(p.k==='f'){const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*(1.3-k*.3));gr.addColorStop(0,`rgba(255,248,200,${k})`);gr.addColorStop(.35,`rgba(255,150,50,${k*.9})`);gr.addColorStop(.75,`rgba(120,40,30,${k*.5})`);gr.addColorStop(1,'rgba(40,30,40,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,p.r*1.4,0,7);g.fill()}
      else if(p.k==='d'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=k;g.fillStyle=p.col;g.fillRect(-p.w/2,-1.5,p.w,3);g.restore();g.globalAlpha=1}
      else if(p.k==='r'){g.strokeStyle=`rgba(255,240,200,${k*.8})`;g.lineWidth=4*k;g.beginPath();g.arc(p.x,p.y,p.max*(1-k)+8,0,7);g.stroke()}}
    /* 앞쪽 구름(속도감) */
    for(const c of fore){g.globalAlpha=c.a;const sz=256*c.s;g.drawImage(c.spr,c.x-sz/2,c.y-sz/2,sz,sz)}g.globalAlpha=1;
    /* 속도선 */
    g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1.5;for(let i=0;i<10;i++){const x=(i*97+Math.floor(time*0))%w,y=((i*173+time*scroll*2.4)%(h+200))-100;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+40+scroll*.08);g.stroke()}
    drawHud();
    if(flashR>0){g.fillStyle=`rgba(255,40,30,${flashR*.38})`;g.fillRect(-40,-40,w+80,h+80)}
    g.restore()}
  function drawHud(){
    const w=LW,rx=P.x,ry=P.y-240,RR=92;
    if(state==='play'||state==='won'){
      const col=locked?'#ff4a3a':'#5dff8a';g.save();g.strokeStyle=col;g.fillStyle=col;g.shadowColor=col;g.shadowBlur=10;g.lineWidth=2.4;
      g.setLineDash([]);g.beginPath();g.arc(rx,ry,RR,0,7);g.stroke();
      for(let i=0;i<4;i++){const a=i*Math.PI/2+(locked?time*3:0);g.beginPath();g.moveTo(rx+Math.cos(a)*(RR-3),ry+Math.sin(a)*(RR-3));g.lineTo(rx+Math.cos(a)*(RR+12),ry+Math.sin(a)*(RR+12));g.stroke()}
      g.lineWidth=1.6;g.beginPath();g.moveTo(rx-9,ry);g.lineTo(rx+9,ry);g.moveTo(rx,ry-9);g.lineTo(rx,ry+9);g.stroke();
      g.globalAlpha=.35;g.setLineDash([4,8]);g.beginPath();g.moveTo(P.x,P.y-40);g.lineTo(rx,ry+RR);g.stroke();g.setLineDash([]);g.globalAlpha=1;
      if(lockE&&lockT>0){g.lineWidth=5;g.strokeStyle='#ffd447';g.beginPath();g.arc(rx,ry,RR+8,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,lockT));g.stroke()}
      if(lockE){const e=lockE,s=e.ace?36:30;g.strokeStyle=locked?'#ff4a3a':'#ffd447';g.lineWidth=2.4;const k=locked?1:1.35-.35*Math.min(1,lockT);g.save();g.translate(e.x,e.y);g.rotate(locked?time*2:0);const q=s*k,c=10;for(const sx of[-1,1])for(const sy of[-1,1]){g.beginPath();g.moveTo(sx*q,sy*(q-c));g.lineTo(sx*q,sy*q);g.lineTo(sx*(q-c),sy*q);g.stroke()}g.restore()}
      g.shadowBlur=0;g.font='20px "Do Hyeon",sans-serif';g.textAlign='center';g.fillStyle=col;g.fillText(locked?'LOCK-ON':lockE?`TRACKING ${Math.round(Math.min(1,lockT)*100)}%`:'SEARCH',rx,ry-RR-16);g.restore()}
    /* 상단 HUD */
    g.save();g.font='24px "Do Hyeon",sans-serif';g.textBaseline='top';g.shadowColor='#000';g.shadowBlur=6;
    const l=Math.max(14,CX-B+4);g.textAlign='left';g.fillStyle='#fff';g.fillText('❤️'.repeat(Math.max(0,P.hp))+'🖤'.repeat(Math.max(0,HP-Math.max(0,P.hp))),l,14);
    g.textAlign='right';g.fillText(`✈️ 격추 ${kills}/${total}`,LW-l,14);
    g.textAlign='center';g.font='15px "Do Hyeon",sans-serif';g.fillStyle='#ffe9a8';const rdy=clamp(1-P.cd/1.05,0,1);g.fillText(locked?'🚀 유도탄 발사 가능':'🔫 무유도 로켓',CX,16);
    g.fillStyle='rgba(255,255,255,.2)';g.fillRect(CX-50,40,100,5);g.fillStyle=P.cd>0&&locked===false&&lockE?'#ffd447':'#5dff8a';g.fillRect(CX-50,40,100*(P.cd>.2?rdy:1),5);
    if(en.some(e=>e.alive&&e.warn>0)||em.some(m=>m.t<m.life)){g.textAlign='center';g.font='30px "Do Hyeon",sans-serif';g.fillStyle=Math.floor(time*8)%2?'#ff4a3a':'#fff';g.fillText('⚠ MISSILE WARNING',CX,64)}
    g.restore()}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw();renderPilot()}catch(e){console.warn('[전투기 조종사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__plDbg={P,en,ms,rk,em,fl,get state(){return state},get kills(){return kills},get lockT(){return lockT},get locked(){return locked},get lockE(){return lockE},step,finish:(a,b)=>finish(a,b),fire,hurt,keys,cleanup:()=>cleanup()};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="plsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2058"/><stop offset=".55" stop-color="#6a3e8c"/><stop offset="1" stop-color="#ee8660"/></linearGradient>
<radialGradient id="plsn" cx="75%" cy="100%" r="70%"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".85"/><stop offset=".5" stop-color="#ff9a70" stop-opacity=".25"/><stop offset="1" stop-color="#ff8a70" stop-opacity="0"/></radialGradient>
<filter id="plgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="plbl"><feGaussianBlur stdDeviation="14"/></filter></defs>
<rect width="800" height="600" fill="url(#plsk)"/><rect width="800" height="600" fill="url(#plsn)"/>
<g filter="url(#plbl)" fill="#fff0ea" opacity=".85"><ellipse cx="120" cy="470" rx="190" ry="70"/><ellipse cx="380" cy="540" rx="230" ry="80"/><ellipse cx="660" cy="480" rx="200" ry="72"/><ellipse cx="560" cy="330" rx="130" ry="42" opacity=".5"/><ellipse cx="150" cy="300" rx="110" ry="36" opacity=".45"/></g>
<g fill="#ffffff" opacity=".9"><ellipse cx="300" cy="420" rx="90" ry="28"/><ellipse cx="520" cy="440" rx="110" ry="30"/><ellipse cx="90" cy="400" rx="70" ry="22"/></g>
<g stroke="#fff" stroke-linecap="round" fill="none" opacity=".7"><path d="M352 560 C352 470 352 400 356 330" stroke-width="5"/><path d="M448 560 C448 470 448 400 444 330" stroke-width="5"/></g>
<g transform="translate(400 470)"><path d="M-8 40 L0 98 L8 40Z" fill="#ff9a40" filter="url(#plgl)"/><path d="M0 -62 L9 -24 L58 24 L52 38 L16 26 L16 48 L30 58 L26 66 L0 56 L-26 66 L-30 58 L-16 48 L-16 26 L-52 38 L-58 24 L-9 -24Z" fill="#aeb9cc" stroke="#1a2038" stroke-width="2.5"/><path d="M0 -50 L5 -16 L0 4 L-5 -16Z" fill="#2a3550"/><ellipse cx="0" cy="-12" rx="5" ry="13" fill="#7fd8ff"/></g>
<g transform="translate(420 215) scale(.8)"><path d="M-6 36 L0 70 L6 36Z" fill="#ff7a3a" filter="url(#plgl)"/><path d="M0 -50 L7 -20 L46 20 L42 32 L12 22 L12 40 L24 48 L20 54 L0 46 L-20 54 L-24 48 L-12 40 L-12 22 L-42 32 L-46 20 L-7 -20Z" fill="#4a4458" stroke="#1a1428" stroke-width="3"/></g>
<g stroke="#fff" fill="none" opacity=".55" stroke-linecap="round"><path d="M388 268 C388 330 386 380 386 440" stroke-width="3"/><path d="M452 268 C452 330 454 380 456 440" stroke-width="3"/></g>
<g fill="none" filter="url(#plgl)"><circle cx="420" cy="215" r="64" stroke="#ff4a3a" stroke-width="3.5"/><g stroke="#ff4a3a" stroke-width="3.5"><path d="M420 143 v-14"/><path d="M420 287 v14"/><path d="M348 215 h-14"/><path d="M492 215 h14"/></g><path d="M370 165 h16 M370 165 v16 M470 165 h-16 M470 165 v16 M370 265 h16 M370 265 v-16 M470 265 h-16 M470 265 v-16" stroke="#ff4a3a" stroke-width="3"/></g>
<text x="420" y="122" fill="#ff4a3a" font-size="22" font-weight="800" text-anchor="middle" filter="url(#plgl)" font-family="sans-serif" letter-spacing="3">LOCK-ON</text>
<g fill="#ffb866" filter="url(#plgl)" opacity=".95"><circle cx="560" cy="330" r="4"/><circle cx="578" cy="318" r="3"/><circle cx="548" cy="322" r="2.5"/></g>
<rect width="800" height="600" fill="#08102a" opacity=".12"/></svg></div><div class="ic" style="--a:#5ad2ff;--b:#ffb866"><div class="ihd"><span class="tag">AFTERBURNER · LOCK-ON</span><h2>✈️ 전투기 조종사 게임</h2></div><p class="lead">도망치는 적 편대 <b>20대</b>를 끝까지 꼬리 물고 격추하라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 기동 (위 = 애프터버너) · <b>K</b> 또는 <b>좌클릭</b> 발사</span></li><li><i>2</i><span>조준 링에 적기를 <b>1초</b> 가두면 <b>LOCK-ON</b> → 유도 미사일</span></li><li><i>3</i><span>적이 <b>플레어</b>를 뿌리면 한 발 더 · 락온 전엔 무유도 로켓</span></li><li class="w"><i>!</i><span>적기도 <b>반격 미사일</b> · 에이스는 구름에 숨었다 역습 · 3번 맞으면 격추 (4기 격추마다 수리)</span></li></ul></div>`,'▶ 출격',()=>{ac();engine();state='play';say('✈️ 적 편대를 추격하라!',2.4)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_pilot={title:'전투기 조종사 게임',run};
})();
