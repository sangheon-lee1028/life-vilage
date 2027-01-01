/* ===== ✈️ 전투기 조종사 게임 — 창공의 추격전: 조종석 도그파이트 (직업별 미니게임 · 전투기 조종사 3→4단계) =====
 * 3D 1인칭 조종석. 항공모함 갑판에서 캐터펄트로 이륙해, 노을 바다 위에서 적 편대 3개 파도(3대 · 4대 · 에이스)를 격추한다.
 * 조작: W S 기수 올리기/내리기 · A D 선회 · K 발사 / 누르고 있으면 기총 (폰: 왼쪽 조이스틱 + 오른쪽 발사 버튼)
 *   · 적을 조준 원 안에 약 1초 두면 LOCK ON → K 로 미사일. 락온 전에는 기총.
 *   · MISSILE 경고가 뜨면 A 나 D 를 꾹 눌러 급선회 → 플레어가 터지며 따돌린다.
 *   · 기체는 4번 맞으면 격추. 파도를 넘기면 1칸 수리. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 기체 ×150 + 명중률 보너스(최대 200). 등급 S 1700 · A 1450 · B 1150 · C 그 밑 */
(function(){
const GRADES=[['S',1700],['A',1450],['B',1150],['C',0]];
const HP=4,SPEED=130;
const WAVES=[{n:3,hp:2,atk:11,name:'제1파 · 정찰 편대'},{n:4,hp:2,atk:8,name:'제2파 · 호위 편대'},{n:1,hp:8,atk:6,name:'최종 · 붉은 에이스',ace:true}];
const CSS=`#mgPl{position:absolute;inset:0;background:#0a1020;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff;word-break:keep-all}
#mgPl canvas.w3{position:absolute;inset:0;width:100%;height:100%;display:block}#mgPl canvas.hd{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#mgPl .radio{position:absolute;left:50%;transform:translateX(-50%);top:64px;width:min(520px,90%);background:rgba(4,14,24,.82);border:1px solid #3a7a9a;border-radius:10px;padding:8px 14px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-size:14px;line-height:1.5;opacity:0;transition:opacity .25s;pointer-events:none;box-sizing:border-box}
#mgPl .radio.on{opacity:1}#mgPl .radio b{color:#8affc0;margin-right:8px}
#mgPl .msg{position:absolute;left:0;right:0;top:27%;text-align:center;font-size:32px;text-shadow:0 3px 12px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}#mgPl .msg.on{opacity:1}
#mgPl .ov{position:absolute;inset:0;background:rgba(5,10,22,.8);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:22px 16px 40px;overflow:auto;box-sizing:border-box;z-index:5;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgPl .ov>*{margin:0;width:100%;max-width:500px;box-sizing:border-box}#mgPl .ov>:first-child{margin-top:auto}#mgPl .ov>:last-child{margin-bottom:auto}
#mgPl .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400;font-size:34px;color:#ffd447}#mgPl .ov p{font-size:16px;line-height:1.7}
#mgPl .ov .card{text-align:left;background:rgba(10,30,48,.85);border:1px solid #3a7a9a;border-radius:12px;padding:12px 16px;font-size:15px;line-height:1.9}#mgPl .ov .card b{color:#8affc0}
#mgPl .ov button{font:800 20px 'Noto Sans KR','Malgun Gothic',sans-serif;max-width:300px;padding:13px;border:0;border-radius:12px;background:linear-gradient(90deg,#5ad2ff,#ffb866);color:#08101c;cursor:pointer}
#mgPl .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);display:none;z-index:2}
#mgPl .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.5)}
#mgPl .fire{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,90,70,.4);border:2px solid #ff7a5a;display:none;align-items:center;justify-content:center;font-size:21px;text-align:center;z-index:2}
@media (pointer:coarse){#mgPl .stick{display:block}#mgPl .fire{display:flex}}`;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPlCss')){const s=document.createElement('style');s.id='mgPlCss';s.textContent=CSS;document.head.appendChild(s)}
  if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPl';root.appendChild(wrap);
  const el=(tag,cls,html)=>{const d=document.createElement(tag);d.className=cls;if(html!=null)d.innerHTML=html;wrap.appendChild(d);return d};

  /* ---- 소리 ---- */
  let AC=null,eng=null,lockOsc=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,type,vol,sweep){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+dur);const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(fq,dur,vol,type,slide,at){const a=ac();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(fq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  function engine(){const a=ac();if(!a||eng)return;const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o2.type='square';o.frequency.value=70;o2.frequency.value=35;f.type='lowpass';f.frequency.value=380;g.gain.value=.045;o.connect(f);o2.connect(f);f.connect(g);g.connect(a.destination);o.start();o2.start();eng={o,o2,f,g}}
  function lockTone(on){const a=ac();if(!a)return;if(on&&!lockOsc){const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=1500;g.gain.value=.03;o.connect(g);g.connect(a.destination);o.start();lockOsc=o}else if(!on&&lockOsc){try{lockOsc.stop()}catch(e){}lockOsc=null}}

  /* ---- 3D 하늘과 바다 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.domElement.className='w3';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd98a72,900,3600);
  const cam=new THREE.PerspectiveCamera(70,1,1,9000);cam.rotation.order='YXZ';
  scene.add(new THREE.HemisphereLight(0xffe0c0,0x30406a,.9));const sunL=new THREE.DirectionalLight(0xffc890,.9);sunL.position.set(-.4,.35,-1);scene.add(sunL);
  const ML=c=>new THREE.MeshLambertMaterial({color:c}),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const mesh=(geo,mt,par,x,y,z)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x||0,y||0,z||0);(par||scene).add(m);return m};
  const BX=(par,w,h,d,mt,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),mt,par,x,y,z);
  function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
  function radial(stops){return ctex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(0,0,128,128)})}
  /* 하늘 돔 (위는 남색, 지평선은 주황) */
  const skyG=new THREE.SphereGeometry(5000,32,20);{const p=skyG.attributes.position,cols=[],top=new THREE.Color(0x142258),mid=new THREE.Color(0x7a4a92),hor=new THREE.Color(0xffa070),tmp=new THREE.Color();
    for(let i=0;i<p.count;i++){const h=p.getY(i)/5000;if(h>.22)tmp.copy(mid).lerp(top,clamp((h-.22)/.5,0,1));else tmp.copy(hor).lerp(mid,clamp(h/.22,0,1));cols.push(tmp.r,tmp.g,tmp.b)}
    skyG.setAttribute('color',new THREE.Float32BufferAttribute(cols,3))}
  const sky=mesh(skyG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false}));
  const sun=new THREE.Sprite(new THREE.SpriteMaterial({map:radial([[0,'rgba(255,250,225,1)'],[.18,'rgba(255,230,160,1)'],[.3,'rgba(255,170,100,.45)'],[1,'rgba(255,120,80,0)']]),fog:false,depthWrite:false,transparent:true}));sun.scale.set(1500,1500,1);scene.add(sun);
  /* 바다 */
  const seaT=ctex(256,256,(g,w,h)=>{g.fillStyle='#22406a';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=Math.random()<.18?'rgba(255,190,140,.55)':'rgba(10,20,50,.35)';g.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*14,1.5)}});
  seaT.wrapS=seaT.wrapT=THREE.RepeatWrapping;seaT.repeat.set(60,60);
  const sea=mesh(new THREE.PlaneGeometry(12000,12000),new THREE.MeshLambertMaterial({map:seaT}));sea.rotation.x=-Math.PI/2;
  /* 섬과 구름: 내 주변에서 계속 다시 나타난다 */
  const wrapObjs=[];
  for(let i=0;i<14;i++){const g=new THREE.Group();scene.add(g);const r=rnd(60,190);mesh(new THREE.ConeGeometry(r,r*rnd(.4,.9),7),ML(0x3a5a4a),g,0,r*.2,0);mesh(new THREE.ConeGeometry(r*.6,r*.5,6),ML(0x5a4a48),g,r*.55,r*.1,r*.2);g.position.set(rnd(-3000,3000),0,rnd(-3000,3000));wrapObjs.push({g,box:3200})}
  const cloudT=ctex(256,256,g=>{for(let i=0;i<34;i++){const x=50+Math.random()*156,y=90+Math.random()*80,r=22+Math.random()*34,gr=g.createRadialGradient(x,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'rgba(255,240,228,.85)');gr.addColorStop(.6,'rgba(238,190,190,.5)');gr.addColorStop(1,'rgba(160,120,170,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
  const cloudM=new THREE.SpriteMaterial({map:cloudT,transparent:true,depthWrite:false,opacity:.9});
  for(let i=0;i<110;i++){const s=new THREE.Sprite(cloudM);const k=rnd(70,260);s.scale.set(k*1.6,k,1);s.position.set(rnd(-1400,1400),rnd(60,720),rnd(-1400,1400));scene.add(s);wrapObjs.push({g:s,box:1500})}

  /* ---- 전투기 모형 ---- */
  const glowT=radial([[0,'rgba(255,255,230,1)'],[.3,'rgba(255,170,60,.9)'],[1,'rgba(255,80,20,0)']]);
  const glow=(par,x,y,z,s)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.set(s,s,1);par.add(sp);return sp};
  function wing(par,pts,mt,y){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))sh.lineTo(p[0],p[1]);const m=mesh(new THREE.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false}),mt,par,0,y,0);m.rotation.x=Math.PI/2;return m}
  /* 기수는 -Z */
  function mkJet(body,trim){const g=new THREE.Group(),B=ML(body),T=ML(trim);
    const fus=mesh(new THREE.CylinderGeometry(1.1,1.5,13,10),B,g,0,0,.5);fus.rotation.x=Math.PI/2;
    const nose=mesh(new THREE.ConeGeometry(1.1,5,10),T,g,0,0,-8.5);nose.rotation.x=-Math.PI/2;
    mesh(new THREE.SphereGeometry(.85,10,8),ML(0x6ac8f0),g,0,.9,-3.5).scale.set(1,.8,2.2);
    wing(g,[[-1,-2],[-9,3.6],[-9,5.2],[-1,4.5]],B,.1);wing(g,[[1,-2],[9,3.6],[9,5.2],[1,4.5]],B,.1);
    wing(g,[[-1,4],[-4.6,7.2],[-4.6,8.2],[-1,7]],T,.1);wing(g,[[1,4],[4.6,7.2],[4.6,8.2],[1,7]],T,.1);
    for(const s of[-1,1]){const f=BX(g,.25,3.6,2.6,T,s*1.5,2.1,5.4);f.rotation.z=-s*.3;f.rotation.x=.3;BX(g,.35,.35,3,ML(0xe8e8f0),s*8.9,.1,3.6)}
    for(const s of[-1,1]){const n=mesh(new THREE.CylinderGeometry(.6,.7,1.2,8),ML(0x222228),g,s*.7,0,7.4);n.rotation.x=Math.PI/2}
    g.userData.glows=[glow(g,-.7,0,8.6,3.4),glow(g,.7,0,8.6,3.4)];return g}

  /* ---- 항공모함과 조종사 (이륙 장면) ---- */
  const deck=new THREE.Group();scene.add(deck);
  BX(deck,70,14,300,ML(0x4a5058),0,6,-20);BX(deck,62,.6,296,ML(0x2e343c),0,13.2,-20);
  for(let i=0;i<14;i++)BX(deck,.7,.1,11,MB(0xf4f4f4),0,13.6,110-i*20);for(const x of[-9,9])BX(deck,.5,.1,260,MB(0xffd447),x,13.6,-20);
  BX(deck,14,30,26,ML(0x5a626c),27,28,30);BX(deck,10,8,14,ML(0x6a747e),27,47,30);BX(deck,1,18,1,ML(0x22262c),27,60,30);
  for(let i=0;i<10;i++)for(const x of[-30,30]){glow(deck,x,14.4,120-i*29,2.4)}
  const myJet=mkJet(0xaeb9cc,0x55627e);myJet.position.set(0,16.6,100);deck.add(myJet);
  for(const s of[-1,1]){BX(myJet,.3,2.2,.3,ML(0x222228),s*2,-2,2.5);mesh(new THREE.SphereGeometry(.55,8,6),ML(0x111114),myJet,s*2,-2.9,2.5)}BX(myJet,.3,2.2,.3,ML(0x222228),0,-2,-6);
  const parked=mkJet(0x8a94a8,0x424c66);parked.position.set(-22,16.6,20);parked.rotation.y=.5;deck.add(parked);
  /* 갑판: 분사 가림판 · 갑판 번호 · 고정 고리 · 무장 수레 · 견인차 · 안전망 · 레이더 */
  {const D=13.52,dk=ML(0x22262e),yl=MB(0xffd447),rd=MB(0xe0503a);
    for(const x of[-5,0,5]){const b=BX(deck,4.8,3,.4,ML(0x3a424c),x,14.6,122);b.rotation.x=.5;BX(b,4.4,.3,.5,yl,0,1.3,0)}
    const num=ctx2=>ctex(256,256,g=>{g.fillStyle='#f4f4f4';g.font='900 170px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ctx2,128,136)});
    const n=mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshBasicMaterial({map:num('07'),transparent:true,depthWrite:false}),deck,-18,D+.08,66);n.rotation.x=-Math.PI/2;
    for(let z=-100;z<=125;z+=12)for(const x of[-25,-15,15])mesh(new THREE.CylinderGeometry(.35,.35,.08,8),dk,deck,x,D,z);
    for(const x of[-13,13])for(let z=-100;z<120;z+=6)BX(deck,.6,.06,3,rd,x,D+.02,z);
    for(const [x,z] of[[17,96],[19,72],[-24,88]]){BX(deck,3,.6,5,ML(0xd8a030),x,14.1,z);for(let i=-1;i<=1;i++){const m=mesh(new THREE.CylinderGeometry(.3,.3,5.4,8),ML(0xe8ecf2),deck,x+i*.8,14.7,z);m.rotation.x=Math.PI/2;BX(deck,.5,.5,.6,rd,x+i*.8,14.7,z-2.6)}for(const dx of[-1.6,1.6])for(const dz of[-1.8,1.8]){const w=mesh(new THREE.CylinderGeometry(.5,.5,.4,10),dk,deck,x+dx,13.9,z+dz);w.rotation.z=Math.PI/2}}
    for(const [x,z] of[[-19,108],[18,48]]){BX(deck,3.4,1.4,6,ML(0xe8c030),x,14.5,z);BX(deck,3,1.4,2,ML(0x2a3a5a),x,15.8,z+1.6);glow(deck,x,16.9,z+1.6,2)}
    for(let z=-140;z<=128;z+=8)for(const x of[-31.6,31.6]){BX(deck,.25,2.2,.25,ML(0xc8ccd4),x,14.4,z);BX(deck,.12,.12,8,ML(0xc8ccd4),x,15.4,z+4)}
    const dish=mesh(new THREE.SphereGeometry(4,14,8,0,6.283,0,1),ML(0xd8dee8),deck,27,56,22);dish.material.side=THREE.DoubleSide;dish.rotation.x=1.9;
    for(let r=0;r<2;r++)for(let i=0;i<5;i++)BX(deck,.2,2,2.4,MB(0xbfe4ff),19.9,30+r*6,20+i*4.6);
    const flag=BX(deck,.2,3,5,rd,27,66,32.6)}
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  let pilot=null,crew=null;
  try{if(W3.person){pilot=W3.person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'전투기 조종사',noProp:true,outfit:{top:0x5a6a44,bottom:0x4a5a38,shoe:0x222018,jacket:0x6a7a4e,tie:null,ribbon:null,skirt:false}});
      pilot.g.scale.setScalar(2.5);pilot.g.position.set(-10,13.5,92);pilot.g.rotation.y=.35;deck.add(pilot.g);
      crew=W3.person({male:true,age:28,skin:0xf0c8a0,outfit:{top:0xf0c020,bottom:0x3a3a4a,shoe:0x222222,jacket:null,tie:null,ribbon:null,skirt:false}});crew.g.scale.setScalar(2.5);crew.g.position.set(11,13.5,82);crew.g.rotation.y=-.5;deck.add(crew.g)}}catch(e){pilot=crew=null}

  /* ---- 화면 겹층 ---- */
  const hd=el('canvas','hd'),g=hd.getContext('2d');
  const radioE=el('div','radio'),msgE=el('div','msg'),stick=el('div','stick','<i></i>'),fireB=el('div','fire','🚀<br>발사');
  let W=800,H=600,dpr=1,radioT=0,msgT=0;
  function resize(){W=wrap.clientWidth||innerWidth;H=wrap.clientHeight||innerHeight;dpr=Math.min(2,window.devicePixelRatio||1);hd.width=W*dpr;hd.height=H*dpr;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const radio=(who,t,s)=>{radioE.innerHTML=`<b>📻 ${who}</b>${t}`;radioE.classList.add('on');radioT=s||3.2;noise(.08,3000,'bandpass',.12);tone(1100,.07,.03,'square')};
  const say=(t,s,col)=>{msgE.textContent=t;msgE.style.color=col||'#fff';msgE.classList.add('on');msgT=s||1.8};

  /* ---- 입력 ---- */
  const keys={};let joy={x:0,y:0},kPressed=false;
  const MAP={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k',Space:'k'};
  const kd=e=>{if(wrap.querySelector('.ov'))return;const k=MAP[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'&&!keys.k)kPressed=true;keys[k]=1};
  const ku=e=>{const k=MAP[e.code];if(k)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const press=()=>{keys.k=1;kPressed=true};
  wrap.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.ov'))press()});
  const pup=e=>{if(e.pointerType==='mouse')keys.k=0};addEventListener('pointerup',pup,true);
  fireB.addEventListener('pointerdown',e=>{e.preventDefault();press()});fireB.addEventListener('pointerup',()=>keys.k=0);fireB.addEventListener('pointercancel',()=>keys.k=0);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{e.preventDefault();sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);

  /* ---- 상태 ---- */
  const P={x:0,y:300,z:0,yaw:0,pitch:0,roll:0,hp:HP,inv:0};
  const foes=[],msl=[],foeMsl=[],tracers=[],fx=[];
  let state='ready',t=0,clock=0,deckT=0,wave=0,gap=0,kills=0,fired=0,hits=0,gunShots=0,gunHits=0,end=null,shake=0,flash=0,lockE=null,lockT=0,locked=false,cdM=0,cdG=0,beepT=0,warn=null,dodged=0,overT=0,slow=0,ix=0,iy=0;
  const total=WAVES.reduce((a,w)=>a+w.n,0);
  const fwd=()=>{const c=Math.cos(P.pitch);return new THREE.Vector3(-Math.sin(P.yaw)*c,Math.sin(P.pitch),-Math.cos(P.yaw)*c)};

  const smokeT=radial([[0,'rgba(255,255,255,.85)'],[.5,'rgba(220,220,230,.45)'],[1,'rgba(200,200,220,0)']]);
  function puff(pos,size,life,color,add,vel){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:add?glowT:smokeT,transparent:true,depthWrite:false,color:color||0xffffff,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));s.position.copy(pos);s.scale.set(size,size,1);scene.add(s);fx.push({o:s,t:0,life,size,grow:add?1.6:2.6,v:vel||null})}
  function explode(pos,big){const k=big?2.4:1;for(let i=0;i<10;i++)puff(pos.clone().add(new THREE.Vector3(rnd(-8,8),rnd(-8,8),rnd(-8,8)).multiplyScalar(k)),rnd(14,30)*k,rnd(.4,.9),0xffffff,true);
    for(let i=0;i<10;i++)puff(pos.clone().add(new THREE.Vector3(rnd(-10,10),rnd(-10,10),rnd(-10,10)).multiplyScalar(k)),rnd(10,22)*k,rnd(1,2),0x55505a,false);
    for(let i=0;i<14;i++){const d=BX(null,rnd(.8,2.5),.4,rnd(.8,2.5),ML(Math.random()<.5?0x33333c:0xffa040),pos.x,pos.y,pos.z);fx.push({o:d,t:0,life:rnd(.9,1.8),v:new THREE.Vector3(rnd(-60,60),rnd(-30,60),rnd(-60,60)),spin:rnd(-9,9),fall:40})}
    noise(big?1.4:.8,big?600:900,'lowpass',big?.8:.55,60);tone(big?70:110,.5,.3,'sine',35)}

  function spawnWave(){const w=WAVES[wave];const f=fwd(),r=new THREE.Vector3(-f.z,0,f.x).normalize();
    for(let i=0;i<w.n;i++){const jet=w.ace?mkJet(0xb0262e,0x1a1418):mkJet(0x4a4458,0x22202c);const sc=w.ace?1.45:1.15;jet.scale.setScalar(sc);scene.add(jet);
      const pos=new THREE.Vector3(P.x,P.y,P.z).addScaledVector(f,420+i*70).addScaledVector(r,(i-(w.n-1)/2)*110);pos.y=clamp(P.y+rnd(-40,60),120,700);
      foes.push({jet,pos,yaw:P.yaw+rnd(-.2,.2),pitch:0,roll:0,hp:w.hp,mx:w.hp,ace:!!w.ace,ph:rnd(0,6),atk:4+i*2.5+rnd(0,3),every:w.atk,trail:0,flares:w.ace?2:0,dead:false})}
    say(w.name,2.4,w.ace?'#ff6a5a':'#ffd447');
    radio('편대장',w.ace?'붉은 도색… 에이스다. 뒤를 물고 끝까지 놓치지 마!':wave===0?'전방에 적 세 대. 화살표를 따라 기수를 맞춰라.':'증원이다! 네 대 접근 중. 침착하게 하나씩.')}

  function damageFoe(e,d){if(e.dead)return;e.hp-=d;hits++;
    if(e.hp<=0){e.dead=true;kills++;explode(e.pos,e.ace);scene.remove(e.jet);foes.splice(foes.indexOf(e),1);if(lockE===e){lockE=null;lockT=0}slow=.45;say(e.ace?'🏆 에이스 격추!':'💥 SPLASH! 격추',1.6,'#8affc0');radio('관제',e.ace?'에이스 격추 확인! 영공이 깨끗하다!':['명중 확인! 한 대 떨어졌다.','좋았어, 다음 표적!','격추 확인, 훌륭하다.'][kills%3])}
    else{puff(e.pos,22,.3,0xffffff,true);noise(.25,1200,'lowpass',.35);say('🎯 명중',.6,'#ffd447')}}
  function fireMissile(e){cdM=1.1;fired++;const m=mkMissile();const f=fwd();m.position.set(P.x,P.y-5,P.z).addScaledVector(f,14);msl.push({o:m,dir:f.clone(),sp:190,tg:e,t:0,flareT:0});noise(.9,500,'bandpass',.45,2800);shake=Math.max(shake,.25)}
  function mkMissile(){const m=new THREE.Group();const b=mesh(new THREE.CylinderGeometry(.45,.45,6,8),ML(0xe8ecf4),m);b.rotation.x=Math.PI/2;glow(m,0,0,3.6,5);scene.add(m);return m}
  function gun(){cdG=.075;gunShots++;const f=fwd(),r=new THREE.Vector3(Math.cos(P.yaw),0,-Math.sin(P.yaw));
    const side=gunShots%2?1:-1,start=new THREE.Vector3(P.x,P.y-4,P.z).addScaledVector(r,side*6).addScaledVector(f,12);
    /* 조준 보정: 앞쪽 좁은 각도의 적 쪽으로 탄이 살짝 휜다 */
    let dir=f.clone(),best=.09;for(const e of foes){const to=e.pos.clone().sub(start),d=to.length();if(d>620)continue;to.normalize();const a=f.angleTo(to);if(a<best){best=a;dir=to}}
    const o=BX(null,.28,.28,9,MB(0xffe07a),start.x,start.y,start.z);o.lookAt(start.clone().add(dir));tracers.push({o,dir,t:0});tone(150,.05,.09,'square',70);shake=Math.max(shake,.06)}

  function hurt(){if(P.inv>0||state!=='fight')return;P.hp--;P.inv=1.6;shake=.9;flash=1;noise(.7,300,'lowpass',.8,50);tone(200,.4,.25,'sawtooth',60);
    if(P.hp<=0){state='lost';overT=1.8;radio('조종사','메이데이! 메이데이! 탈출한다!');for(let i=0;i<3;i++)explode(new THREE.Vector3(P.x,P.y,P.z).addScaledVector(fwd(),30+i*14),false)}
    else{say('⚠ 피격!',1.2,'#ff6a5a');radio('편대장',P.hp===1?'기체가 한계다! 급선회로 미사일을 피해!':'맞았다! MISSILE 경고엔 A 나 D 를 꾹 눌러.')}}

  function finish(ok){if(end)return;state='over';lockTone(false);warn=null;
    const acc=fired+gunShots?Math.min(1,hits/(fired+gunShots/8)):0,sc=ok?Math.round(1000+P.hp*150+acc*200):80+kills*60;const gr=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:gr,stats:{escaped:ok,hearts:Math.max(0,P.hp),kills,missiles:fired,hits,time:Math.round(t)}};
    overlay(`<h2>${ok?'✈️ 임무 완수':'💥 기체 격추'}</h2><p>${ok?'적 편대를 모두 떨어뜨렸다. 갑판의 대원들이 손을 흔든다.':'비상 탈출에 성공했다. 구조 헬기가 당신을 건져 올렸다.'}</p><p>등급 <b style="font-size:34px;color:#ffd447">${gr}</b> · ${sc}점<br>격추 ${kills}/${total} · 남은 기체 ${P.hp>0?'🟩'.repeat(P.hp):'없음'} · 미사일 ${fired}발 · 회피 ${dodged}번</p>`,'▶ 결과 받기',done)}

  function overlay(html,btn,cb){const o=el('div','ov',html+`<button>${btn}</button>`);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  let raf=0,last=performance.now(),cleaned=false;
  function done(){cleanup();resolve(end)}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('pointerup',pup,true);ro.disconnect();lockTone(false);try{eng&&(eng.o.stop(),eng.o2.stop())}catch(e){}try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    clock+=dt;const kp=kPressed;kPressed=false;
    if(radioT>0){radioT-=dt;if(radioT<=0)radioE.classList.remove('on')}
    if(msgT>0){msgT-=dt;if(msgT<=0)msgE.classList.remove('on')}
    flash=Math.max(0,flash-dt*1.8);shake=Math.max(0,shake-dt*1.8);
    if(pilot){try{W3.pose(pilot,state==='deck'?'wave':'idle',clock);W3.pose(crew,state==='launch'?'wave':'idle',clock+1)}catch(e){}}

    if(state==='ready'||state==='deck'){const a=state==='ready'?clock*.12:0;cam.position.set(-30+Math.sin(a)*8,30,138);cam.lookAt(-3,19,86);cam.fov=55;cam.updateProjectionMatrix();if(state==='deck'&&kp)launch();return}
    if(state==='launch'){deckT+=dt;const k=deckT/2.6;
      myJet.position.z=100-Math.pow(Math.max(0,deckT-.5),2)*62;myJet.position.y=16.6+Math.max(0,deckT-1.9)*34;myJet.userData.glows.forEach(s=>s.scale.setScalar(4+deckT*4));
      if(deckT<1.5){cam.position.set(-26,26,myJet.position.z+40);cam.lookAt(myJet.position);cam.fov=58}
      else{cam.rotation.set(Math.max(0,deckT-1.9)*.18,0,0);cam.position.set(0,myJet.position.y+4,myJet.position.z-9);cam.fov=70+(deckT-1.5)*16;myJet.visible=false;shake=Math.max(shake,.35)}
      cam.updateProjectionMatrix();
      if(k>=1){state='fight';scene.remove(deck);P.x=0;P.y=220;P.z=-200;P.yaw=0;P.pitch=.12;cam.fov=70;cam.updateProjectionMatrix();spawnWave()}
      return}

    const flying=state==='fight'||state==='won';
    if(state==='lost'){overT-=dt;P.pitch=Math.max(-.7,P.pitch-dt*.5);P.roll+=dt*2.6;if(overT<=0)finish(false)}
    if(state==='won'){overT-=dt;if(overT<=0)finish(true)}
    const sdt=slow>0?dt*.35:dt;slow-=dt;
    if(state==='fight')t+=dt;
    /* 조종 */
    let inx=(keys.d?1:0)-(keys.a?1:0)+joy.x,iny=(keys.w?1:0)-(keys.s?1:0)-joy.y;
    inx=clamp(inx,-1,1);iny=clamp(iny,-1,1);if(!flying){inx=iny=0}
    ix+=(inx-ix)*Math.min(1,dt*7);iy+=(iny-iy)*Math.min(1,dt*7);
    let near=null,nd=1e9;const f0=fwd();
    for(const e of foes){const to=e.pos.clone().sub(new THREE.Vector3(P.x,P.y,P.z)),d=to.length(),a=f0.angleTo(to.normalize());const score=d*(1+a*1.4);if(score<nd){nd=score;near=e}}
    if(state!=='lost'){
      P.yaw-=ix*1.15*sdt;P.pitch=clamp(P.pitch+iy*.9*sdt,-.85,.85);
      P.roll+=(-ix*.95-P.roll)*Math.min(1,dt*4);
      /* 손을 떼면 가장 가까운 적 쪽으로 기수가 살살 따라간다 */
      if(near&&Math.abs(inx)<.1&&Math.abs(iny)<.1){const to=near.pos.clone().sub(new THREE.Vector3(P.x,P.y,P.z));const wy=Math.atan2(-to.x,-to.z),wp=Math.atan2(to.y,Math.hypot(to.x,to.z));let d=wy-P.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<.55){P.yaw+=clamp(d,-.3,.3)*sdt*1.3;P.pitch+=clamp(wp-P.pitch,-.3,.3)*sdt*1.3}}
      if(Math.abs(iny)<.1&&!near)P.pitch*=Math.pow(.5,dt);
    }
    /* 적이 가까우면 감속, 멀면 애프터버너 */
    let spd=SPEED;if(near){const d=near.pos.distanceTo(new THREE.Vector3(P.x,P.y,P.z));spd=d>500?215:d<130?88:SPEED}
    const f=fwd();P.x+=f.x*spd*sdt;P.y+=f.y*spd*sdt;P.z+=f.z*spd*sdt;
    if(P.y<95&&state!=='lost'){P.y=95;P.pitch=Math.max(P.pitch,.18);say('⬆ PULL UP!',.5,'#ffd447')}if(P.y>760){P.y=760;P.pitch=Math.min(P.pitch,-.05)}
    P.inv-=dt;cdM-=dt;cdG-=dt;
    if(eng){eng.o.frequency.value=40+spd*.32;eng.f.frequency.value=200+spd*2}
    const me=new THREE.Vector3(P.x,P.y,P.z);

    /* 적기 */
    for(const e of foes){
      const to=me.clone().sub(e.pos),d=to.length();
      const away=Math.atan2(-(e.pos.x-P.x),-(e.pos.z-P.z));/* 나에게서 멀어지는 방향 */
      let want=away+Math.sin(clock*(e.ace?.85:.55)+e.ph)*(e.ace?1.5:1.0);
      if(d>620)want=Math.atan2(-to.x,-to.z);/* 너무 멀면 다시 다가온다 */
      let dy=Math.atan2(Math.sin(want-e.yaw),Math.cos(want-e.yaw));const turn=e.ace?1:.65;const tr=clamp(dy,-turn*sdt,turn*sdt);e.yaw+=tr;
      const wantP=clamp((clamp(P.y+Math.sin(clock*.6+e.ph*2)*(e.ace?140:80),140,680)-e.pos.y)*.004,-.4,.4);e.pitch+=(wantP-e.pitch)*Math.min(1,sdt*2);
      e.roll+=((sdt?tr/sdt:0)*.9-e.roll)*Math.min(1,sdt*4);
      const sp=d<120?190:d>620?170:e.ace?122:102;const c=Math.cos(e.pitch);
      e.pos.x-=Math.sin(e.yaw)*c*sp*sdt;e.pos.y+=Math.sin(e.pitch)*sp*sdt;e.pos.z-=Math.cos(e.yaw)*c*sp*sdt;
      e.jet.position.copy(e.pos);e.jet.rotation.set(e.pitch,e.yaw,e.roll,'YXZ');
      e.jet.userData.glows.forEach(s=>s.scale.setScalar(3+Math.random()*1.5));
      e.trail-=sdt;if(e.trail<=0){e.trail=.07;const back=new THREE.Vector3(0,0,10).applyEuler(e.jet.rotation).multiplyScalar(e.jet.scale.x).add(e.pos);puff(back,3.5,1.1,e.ace?0xff9a90:0xe8e0f0,false)}
      /* 반격 */
      if(state==='fight'){e.atk-=sdt;if(e.atk<=0){e.atk=e.every+rnd(0,3);if(!foeMsl.length){const side=Math.random()<.5?-1:1,r=new THREE.Vector3(Math.cos(P.yaw),0,-Math.sin(P.yaw));
            const m=mkMissile();m.scale.setScalar(1.6);const from=d>330?e.pos.clone():me.clone().addScaledVector(r,side*380).addScaledVector(fwd(),90);m.position.copy(from);foeMsl.push({o:m,sp:150,t:0,evade:0,dud:false,dir:me.clone().sub(from).normalize(),trail:0});
            radio('관제','미사일 접근! A 나 D 를 꾹 눌러 급선회!',2.4)}}}
    }
    /* 적 미사일 */
    warn=null;
    for(let i=foeMsl.length-1;i>=0;i--){const m=foeMsl[i];m.t+=sdt;const d=m.o.position.distanceTo(me);
      if(!m.dud){const want=me.clone().sub(m.o.position).normalize();m.dir.lerp(want,Math.min(1,sdt*3)).normalize();m.sp=Math.min(235,m.sp+40*sdt);warn=m;
        m.evade=Math.abs(ix)>.6?m.evade+sdt:Math.max(0,m.evade-sdt);
        if(d<260&&m.evade>.35){m.dud=true;dodged++;say('✨ 회피 성공!',1.2,'#8affc0');noise(.3,5000,'highpass',.3);const r=new THREE.Vector3(Math.cos(P.yaw),0,-Math.sin(P.yaw));for(let k=0;k<5;k++)puff(me.clone().addScaledVector(fwd(),40).addScaledVector(r,(k-2)*14),12,1.1,0xffffff,true,new THREE.Vector3((k-2)*26,-22,0));m.dir.addScaledVector(r,ix>0?-1.2:1.2).normalize()}
        else if(d<34){explode(me.clone().addScaledVector(fwd(),24),false);scene.remove(m.o);foeMsl.splice(i,1);hurt();continue}}
      m.o.position.addScaledVector(m.dir,m.sp*sdt);m.o.lookAt(m.o.position.clone().sub(m.dir));
      m.trail-=sdt;if(m.trail<=0){m.trail=.04;puff(m.o.position,4,.7,0xffb0a0,false)}
      if(m.t>8||(m.dud&&m.t>1&&d>200)){scene.remove(m.o);foeMsl.splice(i,1)}}
    if(warn&&state==='fight'){beepT-=dt;if(beepT<=0){tone(930,.09,.1,'square');beepT=clamp(warn.o.position.distanceTo(me)/900,.09,.4)}}

    /* 락온 */
    const fnow=fwd();let cand=null,best=.2;
    if(state==='fight')for(const e of foes){const to=e.pos.clone().sub(me),d=to.length();if(d>850)continue;const a=fnow.angleTo(to.normalize());if(a<(e===lockE?.27:best)){best=a;cand=e;if(e===lockE)break}}
    if(cand){if(cand===lockE)lockT=Math.min(1,lockT+dt/.9);else{lockE=cand;lockT=0}}else{lockT=Math.max(0,lockT-dt*2);if(!lockT)lockE=null}
    const was=locked;locked=!!lockE&&lockT>=1;if(locked&&!was){say('◆ LOCK ON ◆',1,'#ff5a48');radio('조종사','폭스 투 준비!',1.6)}
    lockTone(locked&&!warn);
    /* 사격 */
    if(state==='fight'&&(keys.k||kp)){if(locked&&kp&&cdM<=0){radio('조종사','폭스 투!',1.4);fireMissile(lockE)}else if(!locked&&cdG<=0)gun()}
    for(let i=msl.length-1;i>=0;i--){const m=msl[i];m.t+=sdt;m.sp=Math.min(430,m.sp+260*sdt);const tg=m.tg&&!m.tg.dead?m.tg:null;
      if(tg){const want=tg.pos.clone().sub(m.o.position).normalize();m.dir.lerp(want,Math.min(1,sdt*5)).normalize()}
      m.o.position.addScaledVector(m.dir,m.sp*sdt);m.o.lookAt(m.o.position.clone().sub(m.dir));m.flareT-=sdt;if(m.flareT<=0){m.flareT=.03;puff(m.o.position,3.5,.8,0xffffff,false)}
      if(tg&&m.o.position.distanceTo(tg.pos)<16){if(tg.flares>0){tg.flares--;for(let k=0;k<4;k++)puff(tg.pos,16,1,0xffffff,true,new THREE.Vector3(rnd(-40,40),rnd(-40,10),rnd(-40,40)));say('🔥 에이스가 플레어로 피했다!',1.2,'#ffd447');noise(.3,5000,'highpass',.25)}else damageFoe(tg,tg.ace?2:4);scene.remove(m.o);msl.splice(i,1);continue}
      if(m.t>6){scene.remove(m.o);msl.splice(i,1)}}
    for(let i=tracers.length-1;i>=0;i--){const b=tracers[i];b.t+=sdt;b.o.position.addScaledVector(b.dir,900*sdt);let hit=false;
      for(const e of foes){const to=e.pos.clone().sub(b.o.position);const along=clamp(to.dot(b.dir),-900*sdt,0);if(to.addScaledVector(b.dir,-along).length()<13*e.jet.scale.x){gunHits++;if(gunHits%5===0)damageFoe(e,1);else puff(b.o.position,7,.2,0xffe0a0,true);hit=true;break}}
      if(hit||b.t>.7){scene.remove(b.o);tracers.splice(i,1)}}
    /* 파도 진행 */
    if(state==='fight'&&!foes.length){if(!gap){gap=3;if(wave<WAVES.length-1){if(P.hp<HP)P.hp++;say('✔ 파도 격파 · 기체 수리 +1',2,'#8affc0')}}
      gap-=dt;if(gap<=0){gap=0;wave++;if(wave>=WAVES.length){wave=WAVES.length-1;state='won';overT=2.2;say('🏆 임무 완수!',2.2,'#ffd447');radio('관제','전 적기 격추. 귀환하라, 고생했다.',3)}else spawnWave()}}
    world(sdt,dt);
  }
  function world(sdt,dt){
    for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.t+=sdt;if(p.v){p.o.position.addScaledVector(p.v,sdt);if(p.fall)p.v.y-=p.fall*sdt}if(p.spin){p.o.rotation.x+=p.spin*sdt;p.o.rotation.z+=p.spin*sdt*.7}
      const k=p.t/p.life;if(p.size){p.o.scale.setScalar(p.size*(1+k*(p.grow-1)));p.o.material.opacity=Math.max(0,1-k)}if(k>=1){scene.remove(p.o);p.o.material.dispose&&p.o.material.dispose();fx.splice(i,1)}}
    for(const w of wrapObjs){const b=w.box,q=w.g.position;if(q.x-P.x>b)q.x-=2*b;else if(q.x-P.x<-b)q.x+=2*b;if(q.z-P.z>b)q.z-=2*b;else if(q.z-P.z<-b)q.z+=2*b}
    const sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake;
    cam.position.set(P.x+sx*3,P.y+sy*3,P.z);cam.rotation.set(P.pitch+sy*.03,P.yaw+sx*.03,P.roll);
  }

  /* ---- 조종석과 HUD 그리기 ---- */
  const v3=new THREE.Vector3();
  function proj(p){v3.copy(p).applyMatrix4(cam.matrixWorldInverse);const behind=v3.z>-1;const cx=v3.x,cy=v3.y;v3.applyMatrix4(cam.projectionMatrix);return{x:(v3.x*.5+.5)*W,y:(-v3.y*.5+.5)*H,behind,cx,cy}}
  function draw(){
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    sky.position.copy(cam.position);sun.position.set(cam.position.x-1500,cam.position.y+420,cam.position.z-3800);
    sea.position.set(cam.position.x,0,cam.position.z);seaT.offset.set(cam.position.x/200,-cam.position.z/200);
    cam.updateMatrixWorld();
    if(state==='ready'||state==='deck'||(state==='launch'&&deckT<1.5)){if(state==='deck'){g.font='22px "Do Hyeon",sans-serif';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=8;if(Math.floor(clock*2)%2)g.fillText('▶ K (또는 발사 버튼) 로 캐터펄트 발진',W/2,H-60);g.shadowBlur=0}return}
    const cx=W/2,cy=H/2,u=Math.min(W,H),G='#6affb0';
    const fl=cam.projectionMatrix.elements[5]*H/2;/* 초점 거리(픽셀) */
    g.save();g.strokeStyle=G;g.fillStyle=G;g.lineWidth=1.6;g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=3;g.font='13px "Do Hyeon",monospace';
    /* 피치 사다리 */
    g.save();g.beginPath();g.rect(cx-u*.3,cy-u*.3,u*.6,u*.55);g.clip();g.translate(cx,cy);g.rotate(P.roll);
    for(let a=-60;a<=60;a+=10){const y=-Math.tan(a*Math.PI/180-P.pitch)*fl;if(Math.abs(y)>u*.4)continue;const w=a===0?u*.34:u*.09,gp=u*.07;g.globalAlpha=a===0?.85:.5;g.setLineDash(a<0?[6,5]:[]);g.beginPath();g.moveTo(-gp-w,y);g.lineTo(-gp,y);g.moveTo(gp,y);g.lineTo(gp+w,y);g.stroke();if(a){g.textAlign='right';g.fillText(a,-gp-w-6,y+4)}}
    g.restore();g.setLineDash([]);g.globalAlpha=1;
    /* 기수 표시와 조준 원 */
    g.beginPath();g.moveTo(cx-18,cy);g.lineTo(cx-7,cy);g.lineTo(cx,cy+7);g.lineTo(cx+7,cy);g.lineTo(cx+18,cy);g.stroke();
    g.globalAlpha=.4;g.beginPath();g.arc(cx,cy,Math.tan(.2)*fl,0,7);g.stroke();g.globalAlpha=1;
    /* 속도 · 고도 · 방위 */
    const box=(x,y,label,val)=>{g.strokeRect(x-36,y-13,72,26);g.textAlign='center';g.font='17px "Do Hyeon",monospace';g.fillText(val,x,y+6);g.font='11px "Do Hyeon",monospace';g.fillText(label,x,y-19)};
    box(cx-Math.min(W*.37,u*.42),cy,'SPD kt',Math.round(SPEED*3.8+(locked?0:6)+Math.abs(iy)*40));box(cx+Math.min(W*.37,u*.42),cy,'ALT ft',Math.round(P.y*30));
    const hdg=((-P.yaw*180/Math.PI)%360+360)%360;g.textAlign='center';for(let k=-4;k<=4;k++){const v=Math.round(hdg/15)*15+k*15,x=cx+(v-hdg)*3.2,n=((v%360)+360)%360;g.fillText({0:'N',90:'E',180:'S',270:'W'}[n]||n,x,38)}g.beginPath();g.moveTo(cx,44);g.lineTo(cx-5,52);g.lineTo(cx+5,52);g.closePath();g.fill();
    /* 표적 상자 */
    let nearest=null,nd=1e9;
    for(const e of foes){const p=proj(e.pos),d=e.pos.distanceTo(cam.position);if(d<nd){nd=d;nearest={e,p}}
      if(p.behind||p.x<0||p.x>W||p.y<0||p.y>H)continue;const s=clamp(14*e.jet.scale.x*fl/d,13,90),lk=e===lockE;
      g.strokeStyle=g.fillStyle=lk&&locked?'#ff4a3a':e.ace?'#ff9a5a':G;g.lineWidth=lk?2.4:1.4;g.strokeRect(p.x-s,p.y-s,s*2,s*2);
      g.textAlign='center';g.font='12px "Do Hyeon",monospace';g.fillText(`${e.ace?'ACE ':''}${Math.round(d*2.4)}m`,p.x,p.y+s+14);
      g.fillRect(p.x-s,p.y-s-7,s*2*(e.hp/e.mx),3);
      if(lk){const k=s+26*(1-lockT)+8;g.save();g.translate(p.x,p.y);g.rotate(locked?0:clock*5);g.beginPath();g.moveTo(0,-k);g.lineTo(k,0);g.lineTo(0,k);g.lineTo(-k,0);g.closePath();g.stroke();g.restore();if(locked){g.font='18px "Do Hyeon"';g.fillText('LOCK',p.x,p.y-s-14)}}}
    /* 화면 밖 표적 화살표 */
    if(nearest&&(nearest.p.behind||nearest.p.x<20||nearest.p.x>W-20||nearest.p.y<20||nearest.p.y>H*.72)){const a=Math.atan2(-nearest.p.cy,nearest.p.cx),r=u*.3;g.save();g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.rotate(a);g.fillStyle='#ffd447';const k=1+Math.sin(clock*8)*.15;g.scale(k,k);g.beginPath();g.moveTo(22,0);g.lineTo(-8,-15);g.lineTo(-1,0);g.lineTo(-8,15);g.closePath();g.fill();g.restore();g.fillStyle='#ffd447';g.textAlign='center';g.fillText('적기',cx+Math.cos(a)*(r-30),cy+Math.sin(a)*(r-30)+4)}
    /* 미사일 경고 */
    if(warn){const p=proj(warn.o.position),a=Math.atan2(-p.cy,p.cx),r=u*.22;g.strokeStyle=g.fillStyle='#ff3a2a';g.lineWidth=7;g.beginPath();g.arc(cx,cy,r,a-.3,a+.3);g.stroke();
      if(Math.floor(clock*6)%2){g.font='30px "Do Hyeon"';g.textAlign='center';g.fillText('⚠ MISSILE ⚠',cx,cy-u*.3)}g.font='18px "Do Hyeon"';g.fillStyle='#ffd447';g.textAlign='center';g.fillText('◀ A  꾹 눌러 급선회  D ▶',cx,cy-u*.3+26)}
    g.restore();
    drawCockpit(cx,cy,u);
    /* 급선회 때 시야가 어두워진다 */
    const gf=Math.abs(ix)*.25+Math.abs(iy)*.2;const v=g.createRadialGradient(cx,cy,u*.3,cx,cy,Math.max(W,H)*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${.18+gf})`);g.fillStyle=v;g.fillRect(0,0,W,H);
    if(flash>0){g.fillStyle=`rgba(255,40,20,${flash*.5})`;g.fillRect(0,0,W,H)}
  }
  function drawCockpit(cx,cy,u){
    const tall=H>W,dh=tall?H*.34:H*.25,top=H-dh;
    /* 캐노피 틀 */
    g.save();g.fillStyle='#12161e';g.strokeStyle='#3a4252';g.lineWidth=2;
    for(const s of[-1,1]){const x=v=>s<0?v:W-v;g.beginPath();g.moveTo(x(0),0);g.lineTo(x(W*.11),0);g.quadraticCurveTo(x(W*.02),H*.34,x(W*.085),top+8);g.lineTo(x(0),top+40);g.closePath();g.fill();g.stroke()}
    g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,12);g.quadraticCurveTo(cx,34,0,12);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=10;g.beginPath();g.moveTo(W*.16,0);g.lineTo(W*.07,H*.4);g.stroke();
    /* 계기판 */
    const dg=g.createLinearGradient(0,top-20,0,H);dg.addColorStop(0,'#2a313e');dg.addColorStop(1,'#0c0f15');g.fillStyle=dg;g.beginPath();g.moveTo(0,H);g.lineTo(0,top+30);g.quadraticCurveTo(W*.18,top+2,W*.3,top+14);g.quadraticCurveTo(cx,top-34,W*.7,top+14);g.quadraticCurveTo(W*.82,top+2,W,top+30);g.lineTo(W,H);g.closePath();g.fill();g.strokeStyle='#4a5466';g.lineWidth=3;g.stroke();
    /* 레이더 */
    const R=tall?Math.min(58,W*.16):Math.min(dh*.36,W*.1),rx=cx,ry=tall?top+82:top+dh*.55;
    g.fillStyle='#04180f';g.strokeStyle='#2a6a4a';g.lineWidth=3;g.beginPath();g.arc(rx,ry,R,0,7);g.fill();g.stroke();
    g.lineWidth=1;g.beginPath();g.arc(rx,ry,R*.55,0,7);g.moveTo(rx-R,ry);g.lineTo(rx+R,ry);g.moveTo(rx,ry-R);g.lineTo(rx,ry+R);g.stroke();
    g.strokeStyle='rgba(110,255,170,.55)';g.lineWidth=2;g.beginPath();g.moveTo(rx,ry);g.lineTo(rx+Math.cos(clock*3)*R,ry+Math.sin(clock*3)*R);g.stroke();
    const blip=(p,col,s)=>{const dx=p.x-P.x,dz=p.z-P.z,c=Math.cos(P.yaw),sn=Math.sin(P.yaw);let lx=dx*c-dz*sn,lz=dx*sn+dz*c;let bx=lx/800*R,by=lz/800*R;const L=Math.hypot(bx,by);if(L>R-4){bx*=(R-4)/L;by*=(R-4)/L}g.fillStyle=col;g.beginPath();g.arc(rx+bx,ry+by,s,0,7);g.fill()};
    for(const e of foes)blip(e.pos,e.ace?'#ff9a3a':'#ff5a48',e.ace?5:3.5);for(const m of foeMsl)if(!m.dud)blip(m.o.position,'#fff',2.5);
    g.fillStyle='#8affc0';g.beginPath();g.moveTo(rx,ry-6);g.lineTo(rx+4,ry+4);g.lineTo(rx-4,ry+4);g.closePath();g.fill();
    /* 왼쪽: 기체 상태 · 오른쪽: 무장 */
    const pw=Math.min(W*.3,190),ph=tall?104:dh*.62;
    const panel=(x,title)=>{g.fillStyle='#05121a';g.strokeStyle='#2a5a6a';g.lineWidth=2;g.fillRect(x,ry-ph/2,pw,ph);g.strokeRect(x,ry-ph/2,pw,ph);g.fillStyle='#7ac8d8';g.font='12px "Do Hyeon",monospace';g.textAlign='center';g.fillText(title,x+pw/2,ry-ph/2+15)};
    const lx=Math.max(8,rx-R-pw-14),rxp=Math.min(W-pw-8,rx+R+14);
    panel(lx,'기체 상태');for(let i=0;i<HP;i++){g.fillStyle=i<P.hp?(P.hp>1?'#4affa0':'#ff5a48'):'#1a2a30';g.fillRect(lx+10+i*((pw-20)/HP),ry-10,(pw-20)/HP-5,20)}
    g.fillStyle='#cfe8ee';g.font='13px "Do Hyeon"';g.fillText(`격추 ${kills} / ${total}`,lx+pw/2,ry+ph/2-8);
    panel(rxp,'무장');g.font='16px "Do Hyeon"';g.fillStyle=locked?'#ff5a48':'#ffd447';g.fillText(locked?'🚀 미사일 · 발사!':lockE?`추적 ${Math.round(lockT*100)}%`:'🔫 기총',rxp+pw/2,ry+2);g.fillStyle='#cfe8ee';g.font='12px "Do Hyeon"';g.fillText(`${Math.min(wave+1,WAVES.length)} / ${WAVES.length} 파도`,rxp+pw/2,ry+ph/2-8);
    /* 조종간과 손 (휴대폰에서는 버튼에 가리므로 생략) */
    if(!matchMedia('(pointer:coarse)').matches&&!tall){const sx=W*.86+ix*24,sy=H-dh*.16+(-iy)*14;g.strokeStyle='#1a1d24';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(W*.86,H+30);g.lineTo(sx,sy);g.stroke();
      g.fillStyle='#4a5636';g.beginPath();g.moveTo(sx+10,sy+6);g.lineTo(sx+90,H+20);g.lineTo(sx+30,H+20);g.lineTo(sx-14,sy+22);g.closePath();g.fill();
      g.fillStyle='#6a4a30';g.beginPath();g.ellipse(sx,sy,24,18,-.3,0,7);g.fill();g.strokeStyle='#4a3420';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(sx-20,sy-7+i*8);g.lineTo(sx+4,sy-9+i*8);g.stroke()}
      g.fillStyle=keys.k?'#ff3a2a':'#8a2a20';g.beginPath();g.arc(sx-2,sy-19,6,0,7);g.fill()}
    g.restore()}

  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.05,(now-last)/1000);last=now;
    try{if(!wrap.querySelector('.ov'))step(dt);else clock+=dt,state==='ready'&&step(0);draw();renderer.render(scene,cam)}catch(e){console.warn('[전투기 조종사 게임]',e);cleanup();resolve(null);return}
    raf=requestAnimationFrame(frame)}
  function launch(){if(state!=='deck')return;state='launch';deckT=0;noise(2.4,200,'lowpass',.7,2400);tone(60,2.2,.25,'sawtooth',260);radio('갑판','캐터펄트 발진! 건투를 빈다!',2.6)}
  window.__plDbg={P,foes,foeMsl,msl,keys,step,draw,launch,press,fire:press,get state(){return state},get kills(){return kills},get wave(){return wave},get locked(){return locked},get warn(){return !!warn},get dodged(){return dodged},render:()=>{draw();renderer.render(scene,cam)},cleanup:()=>cleanup()};
  overlay(`<h2 class="howh">✈️ 요격 출격</h2><p>항공모함에서 떠올라<br>적 편대의 세 번 공격을 막아라!</p><p>W A S D 조종 · K 기총 / 조준되면 미사일<br>미사일 경고가 뜨면 A나 D를 꾹 눌러 피해라.</p>`,'시작하기 (K)',()=>{ac();engine();state='deck';radio('편대장','기체 점검 끝. 준비되면 발진해!',5)});
  raf=requestAnimationFrame(frame);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_pilot={title:'전투기 조종사 게임',run};
})();
