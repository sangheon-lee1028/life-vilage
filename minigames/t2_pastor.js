/* ===== ⛪ 목사 게임 — 새벽의 구마: 다락방의 그림자 (직업별 미니게임 · 목사 3→4단계) =====
 * 3D 1인칭. 내 손의 십자가를 직접 겨눠, 아이에게 들러붙은 악령을 네 단계로 쫓아낸다.
 *   ① 표식 태우기 — 몸과 벽에 떠오르는 붉은 표식을 성광으로 지진다. 날아오는 물건은 빛으로 쳐낸다.
 *   ② 이름 밝히기 — 악령의 속삭임에 흔들리지 않는 대답을 고른다.
 *   ③ 기도 — 고리가 원에 겹칠 때 K. 말씀이 이어질수록 아이가 내려온다.
 *   ④ 축출 — 몸 밖으로 튀어나온 악령을 빛으로 붙잡아 없앤다.
 * 조작: W A S D 겨누기 · K 누르고 있으면 성광 (폰: 왼쪽 조이스틱 + 오른쪽 버튼, 화면을 끌어도 겨눠진다)
 * 실패: 믿음 ✝ 5칸을 다 잃으면 끝. 시간 제한은 없다.
 * 점수: 성공 1000 + 남은 믿음 ×150 + 기도 정확도(최대 200). 등급 S 1800 · A 1500 · B 1150 · C 그 밑 */
(function(){
const GRADES=[['S',1800],['A',1500],['B',1150],['C',0]];
const FAITH=5,SIGILS=5,PRAYS=6;
/* 악령의 속삭임과 대답 (첫 번째가 맞는 대답, 보일 때는 섞는다) */
const TALKS=[
  ['“아무도 너를 믿지 않아. 그 십자가는 나무토막일 뿐이야.”',['나는 혼자 여기 선 것이 아니다.','그럼 네가 믿게 만들어 주마.','…정말 그럴지도 몰라.']],
  ['“이 아이는 이제 내 것이다. 돌려받고 싶으면 네 영혼을 내놔.”',['너에게 내줄 것은 아무것도 없다. 이 아이를 놓아라.','좋다, 대신 나를 가져가라.','얼마면 되겠느냐?']],
  ['“네가 지난겨울 지키지 못한 사람을 기억하지?”',['기억한다. 그래서 이번에는 물러서지 않는다.','그건 내 잘못이 아니었어!','…그 얘기는 하지 마.']],
  ['“내 이름을 알고 싶나? 무릎부터 꿇어라.”',['빛 앞에서 이름을 밝혀라.','꿇으면 알려 주는 거지?','이름 따위 몰라도 된다. 그냥 사라져!']]];
const VERSES=['어둠아, 여기는 네 자리가 아니다.','두려움은 물러가고 평안이 오라.','잠든 마음아, 깨어 일어나라.','이 아이의 이름은 사랑받는 자다.','묶인 것은 풀리고 닫힌 것은 열려라.','빛이 왔으니 그림자는 떠나라!'];
const CSS=`#mgPas{position:absolute;inset:0;background:#030204;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff;word-break:keep-all}
#mgPas canvas.w3{position:absolute;inset:0;width:100%;height:100%;display:block}#mgPas canvas.hd{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#mgPas .msg{position:absolute;left:0;right:0;top:17%;text-align:center;font-size:27px;text-shadow:0 3px 12px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}#mgPas .msg.on{opacity:1}
#mgPas .sub{position:absolute;left:50%;transform:translateX(-50%);bottom:max(150px,23%);width:min(560px,92%);text-align:center;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-size:17px;font-weight:800;line-height:1.6;text-shadow:0 2px 8px #000,0 0 3px #000;pointer-events:none;box-sizing:border-box;z-index:1}
#mgPas .sub.demon{color:#ff8a7a}#mgPas .sub.me{color:#ffe9a8}
#mgPas .talk{position:absolute;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));width:min(560px,94%);display:none;flex-direction:column;gap:7px;z-index:4;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgPas .talk button{font:inherit;font-weight:800;font-size:15px;line-height:1.45;text-align:left;color:#fff6e0;background:rgba(20,10,14,.92);border:2px solid #6a4a3a;border-radius:11px;padding:11px 14px;cursor:pointer}#mgPas .talk button.sel{border-color:#ffd447;background:rgba(60,36,24,.95)}
#mgPas .ov{position:absolute;inset:0;background:rgba(6,3,8,.82);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:22px 16px 40px;overflow:auto;box-sizing:border-box;z-index:5;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgPas .ov>*{margin:0;width:100%;max-width:500px;box-sizing:border-box}#mgPas .ov>:first-child{margin-top:auto}#mgPas .ov>:last-child{margin-bottom:auto}
#mgPas .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400;font-size:33px;color:#ffd447}#mgPas .ov p{font-size:16px;line-height:1.75}
#mgPas .ov .card{text-align:left;background:rgba(24,12,18,.9);border:1px solid #6a4a3a;border-radius:12px;padding:12px 16px;font-size:15px;line-height:1.9}#mgPas .ov .card b{color:#ffd447}
#mgPas .ov button{font:800 20px 'Noto Sans KR','Malgun Gothic',sans-serif;max-width:300px;padding:13px;border:0;border-radius:12px;background:linear-gradient(90deg,#ff7a4a,#ffd060);color:#14080a;cursor:pointer}
#mgPas .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.3);display:none;z-index:2}
#mgPas .stick i{position:absolute;left:36px;top:36px;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPas .hold{position:absolute;right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,207,74,.35);border:2px solid #ffcf4a;display:none;align-items:center;justify-content:center;font-size:20px;text-align:center;z-index:2}
@media (pointer:coarse){#mgPas .stick{display:block}#mgPas .hold{display:flex}}`;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPasCss')){const s=document.createElement('style');s.id='mgPasCss';s.textContent=CSS;document.head.appendChild(s)}
  if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPas';root.appendChild(wrap);
  const el=(tag,cls,html)=>{const d=document.createElement(tag);d.className=cls;if(html!=null)d.innerHTML=html;wrap.appendChild(d);return d};

  /* ---- 소리 ---- */
  let AC=null,drone=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function tone(fq,dur,vol,type,slide,at){const a=ac();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(fq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02)}
  function noise(dur,f0,type,vol,sweep){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(f0,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+dur);const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  const bell=v=>[[196,.5],[393,.26],[590,.14],[786,.08]].forEach(f=>tone(f[0],1.6,f[1]*(v||.4)));
  const growl=()=>{tone(68,1.1,.3,'sawtooth',42);tone(103,.9,.16,'sawtooth',61,.08);noise(.9,240,'lowpass',.35)};
  function startDrone(){const a=ac();if(!a||drone)return;const o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o.frequency.value=43;f.type='lowpass';f.frequency.value=160;g.gain.value=.09;o.connect(f);f.connect(g);g.connect(a.destination);o.start();drone={o,g}}
  let holyOsc=null;function holy(on){const a=ac();if(!a)return;if(on&&!holyOsc){const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type=o2.type='triangle';o.frequency.value=523;o2.frequency.value=788;g.gain.value=.035;o.connect(g);o2.connect(g);g.connect(a.destination);o.start();o2.start();holyOsc=[o,o2]}else if(!on&&holyOsc){holyOsc.forEach(o=>{try{o.stop()}catch(e){}});holyOsc=null}}

  /* ---- 3D 다락방 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.domElement.className='w3';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x07050a);scene.fog=new THREE.Fog(0x07050a,11,24);
  const cam=new THREE.PerspectiveCamera(55,1,.1,60);scene.add(cam);
  const amb=new THREE.HemisphereLight(0x7a80b0,0x281c18,.5);scene.add(amb);
  const ML=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const ADD=(c,op)=>MB(c,{transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false});
  const mesh=(geo,mt,par,x,y,z)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x||0,y||0,z||0);(par||scene).add(m);return m};
  const BX=(par,w,h,d,mt,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),mt,par,x,y,z);
  function ctex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}return t}
  const woodT=ctex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#3a2a1e':'#2e2018';g.fillRect(0,i*32,w,32);g.fillStyle='#120a06';g.fillRect(0,i*32,w,2)}for(let i=0;i<260;i++){g.fillStyle=`rgba(255,220,170,${Math.random()*.07})`;g.fillRect(Math.random()*w,Math.random()*h,8+Math.random()*34,1)}},4,4);
  const floor=mesh(new THREE.PlaneGeometry(18,16),new THREE.MeshLambertMaterial({map:woodT}),null,0,0,0);floor.rotation.x=-Math.PI/2;
  const paperT=ctex(128,128,g=>{g.fillStyle='#3a2e3a';g.fillRect(0,0,128,128);g.fillStyle='#47384a';for(let x=0;x<128;x+=22)g.fillRect(x,0,9,128);for(let i=0;i<60;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.2})`;g.beginPath();g.arc(Math.random()*128,Math.random()*128,2+Math.random()*9,0,7);g.fill()}},5,2);
  const wallM=new THREE.MeshLambertMaterial({map:paperT});
  BX(null,18,8,.3,wallM,0,4,-4.6);BX(null,.3,8,16,wallM,-7,4,0);BX(null,.3,8,16,wallM,7,4,0);
  for(const x of[-6.6,-3.4,3.4,6.6])BX(null,.34,8,.34,ML(0x1c120c),x,4,-4.35);BX(null,14,.34,.4,ML(0x1c120c),0,5.9,-4.3);
  /* 창과 달 */
  const winG=new THREE.Group();winG.position.set(-4.9,3.6,-4.4);scene.add(winG);
  const skyM=MB(0x1a2a5a);BX(winG,1.9,2.4,.05,skyM,0,0,0);const moon=mesh(new THREE.CircleGeometry(.34,20),MB(0xe8f0ff),winG,.4,.55,.04);
  for(const x of[-.98,0,.98])BX(winG,.1,2.5,.1,ML(0x2a1c12),x,0,.07);for(const y of[-1.22,0,1.22])BX(winG,2.06,.1,.1,ML(0x2a1c12),0,y,.07);
  const curtains=[-1,1].map(s=>BX(winG,.55,2.9,.08,ML(0x5a1a22),s*1.2,-.1,.2));
  const moonL=new THREE.PointLight(0x7090ff,.6,9);moonL.position.set(-4.4,4,-3);scene.add(moonL);
  /* 벽 십자가 */
  BX(null,.16,1.3,.1,ML(0x8a6a3a),0,5,-4.38);BX(null,.72,.16,.1,ML(0x8a6a3a),0,5.24,-4.38);
  /* 침대 */
  const bed=new THREE.Group();bed.position.set(0,0,-1.6);scene.add(bed);
  const wood=ML(0x3a2416);BX(bed,4.4,.5,2.2,wood,0,.6,0);BX(bed,4.2,.35,2,ML(0xd8d0c4),0,1,0);BX(bed,2.2,.08,2.04,ML(0x6a4a5a),.9,1.2,0);
  BX(bed,.22,2.2,2.3,wood,-2.2,1.1,0);BX(bed,.22,1.3,2.3,wood,2.2,.65,0);BX(bed,.8,.22,1.3,ML(0xf0ece4),-1.6,1.28,0);
  /* 촛불 */
  const candles=[[-3,-.4],[3,-.4],[-2.6,-3.6],[2.6,-3.6]].map(([x,z],i)=>{BX(null,.6,1.1,.6,ML(0x2a1a10),x,.55,z);mesh(new THREE.CylinderGeometry(.09,.1,.55,8),ML(0xf0e4c8),null,x,1.38,z);
    const f=mesh(new THREE.SphereGeometry(.1,8,8),MB(0xffc24a),null,x,1.78,z);f.scale.set(1,1.8,1);const h=mesh(new THREE.SphereGeometry(.34,10,8),ADD(0xff9a30,.22),null,x,1.78,z);const l=new THREE.PointLight(0xffa040,.9,6.5,1.6);l.position.set(x,2.1,z);scene.add(l);return{f,h,l,ph:i*2.1}});
  /* 살림살이 (나중에 날아온다) */
  const props=[];
  function mkProp(kind){const g=new THREE.Group();
    if(kind===0){BX(g,.55,.09,.55,ML(0x6a4426),0,0,0);BX(g,.55,.65,.08,ML(0x6a4426),0,.34,-.24);for(const x of[-.22,.22])for(const z of[-.22,.22])BX(g,.07,.55,.07,ML(0x4a2e18),x,-.3,z)}
    else if(kind===1){BX(g,.46,.13,.62,ML([0x8a2a2a,0x2a4a7a,0x2a6a4a][Math.random()*3|0]),0,0,0);BX(g,.4,.09,.56,ML(0xece4d0),.04,0,0)}
    else{mesh(new THREE.CylinderGeometry(.14,.26,.55,10),ML(0x3a7a9a),g);mesh(new THREE.CylinderGeometry(.19,.13,.16,10),ML(0x3a7a9a),g,0,.35,0)}
    return g}
  [[-4.6,.6,-2.4,0],[4.6,.6,-2.2,0],[-5.4,2.6,-3.9,1],[5.4,2.6,-3.9,1],[4.2,2.7,-4.1,2],[-2.2,3,-4.1,1]].forEach(([x,y,z,k])=>{const g=mkProp(k);g.position.set(x,y,z);scene.add(g);props.push({g,home:g.position.clone(),k})});
  for(const x of[-5.4,5.4,4.2,-2.2])BX(null,1.1,.1,.5,ML(0x2a1a10),x,x===4.2||x===-2.2?(x<0?2.82:2.34):2.48,-4.15);

  /* 낡은 융단 · 분필 원 · 거미줄 · 책장 · 액자 · 궤짝 · 들보 */
  {const rug=ctex(512,320,(g,w,h)=>{g.fillStyle='#4a1c24';g.fillRect(0,0,w,h);g.strokeStyle='#a8844a';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);g.lineWidth=3;g.strokeRect(34,34,w-68,h-68);g.fillStyle='rgba(168,132,74,.55)';for(let x=60;x<w-50;x+=40)for(const y of[56,h-56]){g.beginPath();g.moveTo(x,y-10);g.lineTo(x+10,y);g.lineTo(x,y+10);g.lineTo(x-10,y);g.fill()}for(let i=0;i<700;i++){g.fillStyle='rgba(0,0,0,.25)';g.fillRect((i*137.5)%w,(i*71.3)%h,3,3)}});
    const r=mesh(new THREE.PlaneGeometry(7.4,4.4),new THREE.MeshLambertMaterial({map:rug}),null,0,.012,-1.3);r.rotation.x=-Math.PI/2;
    const chalk=ctex(512,512,g=>{g.strokeStyle='rgba(225,225,240,.55)';g.lineWidth=5;for(const rr of[244,216]){g.beginPath();g.arc(256,256,rr,0,7);g.stroke()}g.lineWidth=4;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.save();g.translate(256+Math.cos(a)*230,256+Math.sin(a)*230);g.rotate(a+Math.PI/2);g.beginPath();g.moveTo(0,-11);g.lineTo(0,11);g.moveTo(-7,-4);g.lineTo(7,-4);g.stroke();g.restore()}});
    const c=mesh(new THREE.PlaneGeometry(6.6,6.6),new THREE.MeshBasicMaterial({map:chalk,transparent:true,opacity:.6,depthWrite:false}),null,0,.02,-1.4);c.rotation.x=-Math.PI/2;
    const web=ctex(256,256,g=>{g.strokeStyle='rgba(220,220,235,.5)';g.lineWidth=1.6;const A=[0,.22,.48,.76,1.05,1.32,1.57];for(const a of A){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*250,Math.sin(a)*250);g.stroke()}for(let rr=34;rr<240;rr+=30){g.beginPath();A.forEach((a,i)=>{const x=Math.cos(a)*rr,y=Math.sin(a)*rr;if(!i)g.moveTo(x,y);else{const m=(a+A[i-1])/2;g.quadraticCurveTo(Math.cos(m)*rr*.84,Math.sin(m)*rr*.84,x,y)}});g.stroke()}});
    const wm=new THREE.MeshBasicMaterial({map:web,transparent:true,depthWrite:false});
    for(const s of[-1,1]){const m=mesh(new THREE.PlaneGeometry(2.2,2.2),wm,null,s*5.7,4.9,-4.12);m.scale.x=-s}
    const dark=ML(0x2a1a10);
    for(const s of[-1,1]){BX(null,1.5,3.4,.5,dark,s*6,1.7,-3.9);for(let r2=0;r2<4;r2++){BX(null,1.34,.07,.54,ML(0x4a3018),s*6,.5+r2*.8,-3.88);for(let k=0;k<7;k++)BX(null,.13,.44+(k%3)*.07,.34,ML([0x6a2a2a,0x2a3a5a,0x2a4a3a,0x7a6a3a][(k+r2)%4]),s*6-.54+k*.18,.76+r2*.8,-3.72)}}
    const port=k=>ctex(96,120,(g,w,h)=>{g.fillStyle='#8a6a34';g.fillRect(0,0,w,h);g.fillStyle=['#241c22','#1c2228'][k];g.fillRect(8,8,w-16,h-16);g.fillStyle='#b8a498';g.beginPath();g.arc(48,50,18,0,7);g.fill();g.fillStyle='#14101a';g.fillRect(24,70,48,40);g.beginPath();g.arc(48,42,19,Math.PI,0);g.fill()});
    [[-2.2,4.3],[2.3,4.2]].forEach(([x,y],k)=>{const m=mesh(new THREE.PlaneGeometry(.9,1.15),new THREE.MeshLambertMaterial({map:port(k)}),null,x,y,-4.38);m.rotation.z=(k?-1:1)*.06});
    BX(null,1.5,.8,.8,ML(0x3a2414),5.2,.4,-1.2);BX(null,1.56,.12,.86,ML(0x5a3c20),5.2,.84,-1.2);for(const x of[4.65,5.75])BX(null,.08,.84,.84,ML(0x8a7040),x,.42,-1.2);
    for(const s of[-1,1])BX(null,.3,.3,9,ML(0x1c120c),s*4.4,6.6,-.4)}

  /* ---- 아이(빙의) ---- */
  const person=o=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(g,.6,.9,.36,ML(o.outfit.top),0,1,0);BX(g,.5,.5,.5,ML(o.skin),0,1.75,0);p={g,arms:[],head:null,fake:true}}return p};
  const kid=person({male:false,age:11,skin:0xf0d8d0,hair:0x1a1410,outfit:{top:0xf2eee8,bottom:0xe8e4de,shoe:0xe8e4de,jacket:null,tie:null,ribbon:null,skirt:true}});
  const kidPivot=new THREE.Group();kidPivot.position.set(0,1.55,-1.6);scene.add(kidPivot);
  const kidH=new THREE.Box3().setFromObject(kid.g).max.y;const KS=Math.min(1.25,2.7/kidH);
  kid.g.scale.multiplyScalar(KS);kid.g.position.set(kidH*KS/2,0,0);kid.g.rotation.z=Math.PI/2;kidPivot.add(kid.g);/* 머리가 베개(-x) 쪽, 얼굴은 앞 */
  const eyeM=MB(0xff2a1a);const eyes=new THREE.Group();kidPivot.add(eyes);
  /* 얼굴 위치를 머리 모형에서 잰다 */
  const face=new THREE.Vector3(-kidH*KS/2+.45*KS,0,.42);
  if(kid.head){scene.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(kid.head);if(!b.isEmpty()){const c=b.getCenter(new THREE.Vector3());face.set(c.x,c.y,b.max.z);kidPivot.worldToLocal(face)}}
  for(const s of[-1,1]){const e=mesh(new THREE.SphereGeometry(.05,8,6),eyeM,eyes,face.x-.02,face.y+s*.12,face.z+.01);mesh(new THREE.SphereGeometry(.14,8,6),ADD(0xff2010,.35),e)}
  const aura=mesh(new THREE.SphereGeometry(1.5,18,12),ADD(0x5a1030,.16),kidPivot);aura.scale.set(1.3,.7,.8);

  /* ---- 내 손: 십자가와 성경 ---- */
  const look=ctx.look||SS.look||null;const skinC=look&&look.skin?look.skin:0xffdcc0;
  const handR=new THREE.Group(),handL=new THREE.Group();handR.scale.setScalar(.74);handL.scale.setScalar(.7);cam.add(handR,handL);
  const gold=ML(0xd8aa40,{emissive:0x5a3c08});const cross=new THREE.Group();handR.add(cross);
  BX(cross,.055,.5,.045,gold,0,.17,0);BX(cross,.26,.055,.045,gold,0,.28,0);
  const tip=mesh(new THREE.SphereGeometry(.09,10,8),ADD(0xffe090,.4),cross,0,.28,0);
  const hand=(par,flip)=>{const s=ML(skinC),sl=ML(0x14141a);BX(par,.15,.14,.14,s,0,-.03,0);for(let i=0;i<4;i++)BX(par,.17,.032,.05,s,flip*.005,.02-i*.036,.075);BX(par,.05,.1,.06,s,-flip*.085,.03,.02);const a=BX(par,.17,.6,.17,sl,flip*.09,-.38,.12);a.rotation.z=flip*.28;a.rotation.x=-.35;BX(par,.18,.06,.18,ML(0xf4f4f4),flip*.025,-.12,.04).rotation.z=flip*.28};
  hand(handR,1);hand(handL,-1);BX(handL,.34,.42,.09,ML(0x3a1a14),.02,.14,-.02);BX(handL,.3,.38,.1,ML(0xece0c0),.035,.14,-.02);BX(handL,.34,.42,.02,ML(0x3a1a14),.02,.14,.035);BX(handL,.04,.16,.01,ML(0xd8aa40),.02,.18,.05);BX(handL,.11,.04,.01,ML(0xd8aa40),.02,.21,.05);
  const beam=mesh(new THREE.CylinderGeometry(.16,.035,1,14,1,true),ADD(0xffe6a0,.34));beam.visible=false;
  const beamCore=mesh(new THREE.CylinderGeometry(.05,.012,1,8,1,true),ADD(0xffffff,.6),beam);
  const beamL=new THREE.PointLight(0xffe0a0,0,6,1.3);scene.add(beamL);
  const spot=mesh(new THREE.SphereGeometry(.22,14,10),ADD(0xfff0c0,.5));spot.visible=false;

  /* ---- 겹층 ---- */
  const hd=el('canvas','hd'),g=hd.getContext('2d');
  const subE=el('div','sub'),msgE=el('div','msg'),talkE=el('div','talk'),stick=el('div','stick','<i></i>'),holdB=el('div','hold','✝<br>성광');
  let W=800,H=600,dpr=1,msgT=0,subT=0;
  function resize(){W=wrap.clientWidth||innerWidth;H=wrap.clientHeight||innerHeight;dpr=Math.min(2,window.devicePixelRatio||1);hd.width=W*dpr;hd.height=H*dpr;renderer.setSize(W,H,false);cam.aspect=W/H;cam.fov=cam.aspect<1?74:55;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const say=(t,s,col)=>{msgE.textContent=t;msgE.style.color=col||'#fff';msgE.classList.add('on');msgT=s||2};
  const sub=(who,t,s)=>{subE.className='sub '+who;subE.textContent=t;subT=s||3;if(who==='demon')growl()};

  /* ---- 입력 ---- */
  const keys={};let joy={x:0,y:0},kEdge=false,aim={x:0,y:.05};
  const MAP={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k',Space:'k',Enter:'k'};
  const kd=e=>{if(wrap.querySelector('.ov'))return;const k=MAP[e.code];if(!k)return;e.preventDefault();e.stopPropagation();
    if(phase==='talk'&&opts.length){if(!e.repeat){if(k==='w')mark(sel-1);else if(k==='s')mark(sel+1);else if(k==='k')answer(sel)}return}
    if(k==='k'&&!keys.k)kEdge=true;keys[k]=1};
  const ku=e=>{const k=MAP[e.code];if(k)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const press=()=>{keys.k=1;kEdge=true},release=()=>keys.k=0;
  holdB.addEventListener('pointerdown',e=>{e.preventDefault();press()});holdB.addEventListener('pointerup',release);holdB.addEventListener('pointercancel',release);
  const toAim=e=>{const r=wrap.getBoundingClientRect();aim.x=clamp((e.clientX-r.left)/r.width*2-1,-.95,.95);aim.y=clamp(1-(e.clientY-r.top)/r.height*2,-.8,.85)};
  let drag=null;const free=e=>!e.target.closest('.ov,.talk,.stick,.hold');
  wrap.addEventListener('pointerdown',e=>{if(!free(e)||state!=='play')return;toAim(e);if(e.pointerType==='mouse'){if(e.button===0)press()}else{drag=e.pointerId}});
  wrap.addEventListener('pointermove',e=>{if(state==='play'&&(e.pointerType==='mouse'?free(e):e.pointerId===drag))toAim(e)});
  const pup=e=>{if(e.pointerType==='mouse')keys.k=0;if(e.pointerId===drag)drag=null};addEventListener('pointerup',pup,true);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/44);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
  stick.addEventListener('pointerdown',e=>{e.preventDefault();sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);

  /* ---- 상태 ---- */
  let state='ready',phase='intro',faith=FAITH,clock=0,t=0,pt=0,shake=0,flash=0,dark=0,end=null,beamOn=false;
  let sigil=null,burned=0,sigT=0,throwT=0,flying=[],talkI=0,talks=[],opts=[],sel=0,ring=0,prays=0,miss=0,prayGood=0,prayAll=0,spirit=null,lungeT=0,finT=0,hitFx=[],lift=0,pending=null;
  const sparks=[];
  function spark(pos,n,col,spd){for(let i=0;i<n;i++){const m=mesh(new THREE.SphereGeometry(rnd(.02,.06),6,5),ADD(col,.9),null,pos.x,pos.y,pos.z);sparks.push({m,v:new THREE.Vector3(rnd(-1,1),rnd(-.4,1.4),rnd(-1,1)).multiplyScalar(spd||1.6),t:0,life:rnd(.4,.9)})}}
  const ndc=new THREE.Vector3();
  const screen=p=>{ndc.copy(p).project(cam);return{x:(ndc.x*.5+.5)*W,y:(-ndc.y*.5+.5)*H,z:ndc.z}};
  const aimPx=()=>({x:(aim.x*.5+.5)*W,y:(-aim.y*.5+.5)*H});
  const near=(p,r)=>{const a=screen(p),b=aimPx();return a.z<1&&Math.hypot(a.x-b.x,a.y-b.y)<r};

  function loseFaith(why){if(state!=='play')return;faith--;shake=.55;flash=1;noise(.5,200,'lowpass',.6);tone(120,.5,.25,'square',50);
    if(faith<=0){state='lost';finT=2.2;talkE.style.display='none';sub('demon','“하하하… 이 아이도, 너도 이제 내 것이다.”',3)}else say(why+`  ✝ ${faith}`,1.5,'#ff7a6a')}

  /* ① 표식 */
  const SPOTS=[[-1.55,2.0,-1.15],[0,1.9,-1.05],[1.5,1.85,-1.1],[-2.9,3.4,-4.2],[2.7,3.6,-4.2],[0,3.9,-4.2],[-5,1.9,-3.9],[.8,2.5,-1.4]];
  const sigilT=ctex(128,128,g=>{g.strokeStyle='#ff3a2a';g.lineWidth=7;g.shadowColor='#ff2010';g.shadowBlur=14;g.beginPath();g.arc(64,64,46,0,7);g.stroke();g.lineWidth=5;g.beginPath();for(let i=0;i<=5;i++){const a=-Math.PI/2+i*Math.PI*.8;g[i?'lineTo':'moveTo'](64+Math.cos(a)*44,64+Math.sin(a)*44)}g.stroke()});
  function newSigil(){const used=sigil?sigil.i:-1;let i;do{i=Math.random()*SPOTS.length|0}while(i===used);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:sigilT,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));s.position.set(...SPOTS[i]);s.scale.setScalar(.01);scene.add(s);sigil={s,i,heat:0,age:0};tone(180,.6,.1,'sawtooth',90)}
  function throwProp(){const src=props[Math.random()*props.length|0];if(flying.some(f=>f.p===src))return;const from=src.g.position.clone(),to=new THREE.Vector3(rnd(-.7,.7),2.1+rnd(-.3,.4),4.4);flying.push({p:src,from,to,t:0,dur:2.6,heat:0});noise(.5,900,'bandpass',.3,200)}

  /* ② 이름 */
  function mark(i){sel=(i+opts.length)%opts.length;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===sel))}
  function askTalk(){const [line,list]=talks[talkI];sub('demon',line,999);const order=list.map((s,i)=>({s,i})).sort(()=>Math.random()-.5);talkE.innerHTML='';talkE.style.display='flex';
    opts=order.map((o,k)=>{const b=document.createElement('button');b.textContent=o.s;b.onclick=()=>answer(k);talkE.appendChild(b);return{b,right:o.i===0,s:o.s}});mark(0)}
  function answer(k){if(phase!=='talk'||state!=='play'||!opts[k])return;const o=opts[k];opts=[];talkE.style.display='none';
    if(o.right){sub('me',`“${o.s}”`,2.2);bell(.5);spark(kidPivot.position,40,0xffe090,2.6);flash=-.7;talkI++;say(talkI<talks.length?'악령이 움찔한다!':'이름이 드러났다 — “밤의 속삭임”',2.2,'#ffd447')}
    else{sub('demon','“하하… 그 말, 마음에 드는군.”',2.2);loseFaith('흔들렸다!')}
    if(state==='play')pending={t:2.4,fn:()=>talkI<talks.length?askTalk():toPhase('pray')}}

  function toPhase(p){phase=p;pt=0;pending=null;talkE.style.display='none';keys.k=0;kEdge=false;
    if(p==='sigil'){say('① 붉은 표식을 성광으로 태워라',3,'#ffd447');sub('me','“이 방에 깃든 것아, 모습을 드러내라.”',3);newSigil();throwT=4}
    if(p==='talk'){say('② 흔들리지 말고 대답하라',2.6,'#ffd447');talks=TALKS.slice().sort(()=>Math.random()-.5).slice(0,3);talkI=0;pending={t:1.6,fn:askTalk};aim.x=0;aim.y=.05}
    if(p==='pray'){say('③ 고리가 원에 겹칠 때 K!',3,'#ffd447');sub('me','두 손을 모으고 말씀을 선포한다.',3);ring=1.6;prays=0;miss=0}
    if(p==='cast'){say('④ 튀어나온 악령을 빛으로 붙잡아라!',3,'#ff8a6a');sub('demon','“안 돼… 안 돼애애!”',2.6);mkSpirit();shake=.8;flash=-1}}
  function mkSpirit(){const gp=new THREE.Group();gp.position.copy(kidPivot.position);scene.add(gp);
    const dm=MB(0x09040c,{transparent:true,opacity:.92});const core=mesh(new THREE.SphereGeometry(.42,16,12),dm,gp);core.scale.set(1,1.25,.8);
    for(const s of[-1,1]){const h=mesh(new THREE.ConeGeometry(.12,.55,6),dm,gp,s*.28,.62,0);h.rotation.z=-s*.5;const e=mesh(new THREE.SphereGeometry(.075,8,6),eyeM,gp,s*.16,.12,.34);mesh(new THREE.SphereGeometry(.2,8,6),ADD(0xff2010,.35),e)}
    mesh(new THREE.BoxGeometry(.34,.09,.05),MB(0xff5a2a),gp,0,-.2,.33);
    const tails=Array.from({length:7},(_,i)=>mesh(new THREE.SphereGeometry(.34-i*.035,10,8),dm,gp,0,-.4-i*.22,0));
    mesh(new THREE.SphereGeometry(.95,14,10),ADD(0x6a1040,.2),gp);
    spirit={g:gp,hp:100,tails,dest:new THREE.Vector3(0,3,-1),t:0,lunge:0};lungeT=5}

  function pray(){prayAll++;const d=Math.abs(ring-.45);
    if(d<.17){prays++;prayGood++;miss=0;bell(.6);sub('me',`“${VERSES[prays-1]}”`,2.6);spark(kidPivot.position,24,0xffe090,2);flash=-.45;say(d<.07?'✨ 완벽!':'좋아!',.8,'#ffd447');ring=1.6;
      if(prays>=PRAYS){phase='wait';pending={t:1.8,fn:()=>toPhase('cast')}}}
    else{miss++;tone(140,.2,.15,'square',90);say('호흡이 흐트러졌다',.8,'#ff9a8a');ring=1.6;if(miss>=3){miss=0;sub('demon','“그 입을 다물어라!”',2);loseFaith('집중이 깨졌다!')}}}

  function finish(ok){if(end)return;state='over';holy(false);
    const acc=prayAll?prayGood/prayAll:0,sc=ok?Math.round(1000+faith*150+acc*200):100+burned*60+talkI*80+prays*40;const gr=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:gr,stats:{escaped:ok,faith:Math.max(0,faith),sigils:burned,prayers:prays,time:Math.round(t)}};
    overlay(`<h2>${ok?'🌅 새벽이 밝았다':'🌑 빛이 꺼졌다'}</h2><p>${ok?'아이가 눈을 뜨고 작게 말했다.<br><b style="color:#ffe9a8">“…목사님, 긴 꿈을 꿨어요.”</b>':'촛불이 모두 꺼졌다. 당신은 장로님의 부축을 받아 다락방을 빠져나왔다. 다시 준비해야 한다.'}</p><p>등급 <b style="font-size:34px;color:#ffd447">${gr}</b> · ${sc}점<br>남은 믿음 ${faith>0?'✝'.repeat(faith):'없음'} · 태운 표식 ${burned} · 선포한 말씀 ${prays}</p>`,'▶ 결과 받기',done)}
  function overlay(html,btn,cb){const o=el('div','ov',html+`<button>${btn}</button>`);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.code==='KeyK'||e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  let raf=0,last=performance.now(),cleaned=false;
  function done(){cleanup();resolve(end)}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('pointerup',pup,true);ro.disconnect();holy(false);try{drone&&drone.o.stop()}catch(e){}try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    clock+=dt;const ke=kEdge;kEdge=false;
    if(msgT>0){msgT-=dt;if(msgT<=0)msgE.classList.remove('on')}
    if(subT>0){subT-=dt;if(subT<=0)subE.textContent=''}
    flash=flash>0?Math.max(0,flash-dt*1.8):Math.min(0,flash+dt*1.4);shake=Math.max(0,shake-dt*1.4);
    if(state==='play'){t+=dt;pt+=dt;
      if(pending){pending.t-=dt;if(pending.t<=0){const f=pending.fn;pending=null;f()}}
      const ax=(keys.d?1:0)-(keys.a?1:0)+joy.x,ay=(keys.w?1:0)-(keys.s?1:0)-joy.y;
      aim.x=clamp(aim.x+ax*dt*(W<H?1.3:.95),-.95,.95);aim.y=clamp(aim.y+ay*dt*1.1,-.8,.85);
    }
    beamOn=state==='play'&&!!keys.k&&(phase==='sigil'||phase==='cast');
    holy(beamOn);
    /* 표식과 날아오는 물건 */
    if(state==='play'&&phase==='sigil'){
      if(sigil){sigil.age+=dt;const s=sigil.s,hot=beamOn&&near(s.position,Math.min(W,H)*.085);
        sigil.heat=clamp(sigil.heat+(hot?dt/1.1:-dt*.5),0,1);s.scale.setScalar(Math.min(1,sigil.age*3)*(.75+Math.sin(clock*7)*.06-sigil.heat*.25));s.material.rotation+=dt*(1+sigil.heat*9);s.material.color.setRGB(1,1-.0*sigil.heat+sigil.heat,sigil.heat*.6+.4);
        if(hot&&Math.random()<dt*30)spark(s.position,1,0xffb040,1.4);
        if(sigil.heat>=1){spark(s.position,30,0xffd060,2.6);scene.remove(s);burned++;noise(.6,2400,'highpass',.4);bell(.35);shake=.3;
          if(burned>=SIGILS){sigil=null;say('표식이 모두 타 버렸다!',2,'#ffd447');phase='wait';for(const f of flying){f.p.g.position.copy(f.p.home);f.p.g.rotation.set(0,0,0)}flying=[];sub('demon','“건방진 인간… 말로 해 볼까?”',2.2);pending={t:2.4,fn:()=>toPhase('talk')}}
          else{say(`🔥 표식 ${burned}/${SIGILS}`,1.2,'#ffd447');newSigil();if(burned===2)sub('demon','“뜨거워… 그 빛을 치워!”',2.2)}}
        else if(sigil.age>9){scene.remove(s);newSigil();loseFaith('표식이 번졌다!')}}
      throwT-=dt;if(throwT<=0){throwProp();throwT=rnd(3.6,5.2)-burned*.25}
      for(let i=flying.length-1;i>=0;i--){const f=flying[i];f.t+=dt;const k=f.t/f.dur,o=f.p.g;
        o.position.lerpVectors(f.from,f.to,Math.pow(clamp(k,0,1),1.7));o.position.y+=Math.sin(Math.min(1,k)*Math.PI)*.7;o.rotation.x+=dt*4;o.rotation.z+=dt*3;
        if(beamOn&&near(o.position,Math.min(W,H)*.11)){f.heat+=dt;if(f.heat>.22){spark(o.position,16,0xfff0b0,2.4);noise(.3,500,'lowpass',.45);say('쳐냈다!',.7,'#8affc0');o.position.copy(f.p.home);o.rotation.set(0,0,0);flying.splice(i,1);continue}}
        if(k>=1){o.position.copy(f.p.home);o.rotation.set(0,0,0);flying.splice(i,1);noise(.35,1200,'bandpass',.6);loseFaith('물건에 맞았다!')}}
    }
    if(state==='play'&&phase==='pray'){ring-=dt*(.72+prays*.04);if(ke)pray();else if(ring<.2){ring=1.6;prayAll++}}
    /* 축출 */
    if(state==='play'&&phase==='cast'&&spirit){const s=spirit;s.t+=dt;const p=s.g.position;
      if(s.lunge>0){s.lunge+=dt;const to=new THREE.Vector3(0,2.3,4.2);p.lerp(to,Math.min(1,dt*(.5+s.lunge*.5)));if(p.z>3.4){s.lunge=0;loseFaith('악령이 덮쳤다!');s.dest.set(rnd(-2,2),rnd(2.4,3.8),-2);p.set(s.dest.x,s.dest.y,s.dest.z)}}
      else{if(p.distanceTo(s.dest)<.35||Math.random()<dt*.35)s.dest.set(rnd(-2.8,2.8),rnd(1.9,4),rnd(-3,.2));
        const v=s.dest.clone().sub(p);const L=v.length()||1;p.addScaledVector(v,Math.min(1,dt*(1.3+(100-s.hp)*.012)/L));
        lungeT-=dt;if(lungeT<=0&&s.t>2){lungeT=rnd(5,7);s.lunge=.01;sub('demon','“네 눈 속으로 들어가 주마!”',1.8);say('⚠ 빛으로 밀어내라!',1.2,'#ff7a6a')}}
      const hot=beamOn&&near(p,Math.min(W,H)*.13);
      if(hot){s.hp-=dt*(s.lunge>0?20:13);if(s.lunge>0){p.z-=dt*2.6;if(p.z<-1){s.lunge=0;say('밀어냈다!',.9,'#8affc0')}}if(Math.random()<dt*24)spark(p,1,0xffd060,2);shake=Math.max(shake,.1)}else s.hp=Math.min(100,s.hp+dt*2);
      if(s.hp<=0){spark(p,90,0xffe8a0,4);scene.remove(s.g);spirit=null;bell(.9);noise(1.6,300,'bandpass',.6,4000);flash=-1.6;shake=.6;state='won';finT=4;sub('me','“돌아가라. 다시는 이 아이에게 오지 마라.”',3.5);say('✨ 악령이 흩어졌다',3,'#ffd447')}}
    if(state==='won'||state==='lost'){finT-=dt;if(finT<=0&&!end)finish(state==='won')}
  }

  /* ---- 장면 움직임 ---- */
  function scenery(dt){
    const won=state==='won'||(state==='over'&&end&&end.stats.escaped),lost=state==='lost'||(state==='over'&&end&&!end.stats.escaped);
    const evil=won?0:phase==='pray'||phase==='wait'&&prays?1-prays/PRAYS*.6:phase==='cast'?.8:1;
    dark+=((won?-1:lost?1:0)-dark)*Math.min(1,dt*.8);
    amb.intensity=.5-dark*(dark<0?.9:.35);skyM.color.setRGB(won?Math.min(1,.1-dark*.9):.1,won?Math.min(.75,.16-dark*.6):.16,won?.5:.35);moon.visible=!won;moonL.color.setHex(won?0xffc080:0x7090ff);moonL.intensity=won?.6-dark*1.2:.6;
    candles.forEach((c,i)=>{const out=lost||i>=faith-1&&faith<FAITH&&i>=Math.max(1,faith-1);const fl=1+Math.sin(clock*13+c.ph)*.12*(1+evil);c.f.visible=c.h.visible=!out;c.f.scale.set(fl,1.8*fl,fl);c.l.intensity=out?0:.9*fl*(evil>.5&&Math.sin(clock*31+i*5)>.93?.3:1)});
    const up=won?0:phase==='cast'||!spirit&&phase==='wait'&&prays>=PRAYS?.15:phase==='pray'?.75*(1-prays/PRAYS):phase==='intro'?.1:.55;
    lift+=(up-lift)*Math.min(1,dt*1.2);const fit=evil>0&&phase!=='cast'&&state!=='ready';
    kidPivot.position.y=1.55+lift+Math.sin(clock*1.7)*.07*evil;kidPivot.rotation.x=fit?Math.sin(clock*2.3)*.1*evil:0;kidPivot.rotation.z=fit?Math.sin(clock*19)*(Math.sin(clock*1.1)>.6?.04:.008):0;
    const poss=!won&&phase!=='cast';eyes.visible=poss;aura.visible=poss;aura.scale.set(1.3+Math.sin(clock*3)*.08,.7,.8);
    bed.position.x=fit?Math.sin(clock*27)*(Math.sin(clock*.9)>.7?.05:0):0;
    curtains.forEach((c,i)=>c.rotation.z=Math.sin(clock*2.4+i*3)*.14*evil);
    props.forEach((p,i)=>{if(flying.some(f=>f.p===p))return;const floatUp=poss&&state!=='ready'?Math.max(0,Math.sin(clock*.8+i*1.7))*.45:0;p.g.position.set(p.home.x,p.home.y+floatUp,p.home.z);p.g.rotation.z=floatUp*Math.sin(clock*5+i)*.3});
    if(spirit)spirit.tails.forEach((m,i)=>{m.position.x=Math.sin(clock*6-i*.7)*.09*i*.6;m.position.z=-i*.04});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.t+=dt;q.m.position.addScaledVector(q.v,dt);q.v.y-=dt*1.6;q.m.material.opacity=Math.max(0,1-q.t/q.life);if(q.t>q.life){scene.remove(q.m);sparks.splice(i,1)}}
    /* 카메라와 손 */
    const sx=(Math.random()-.5)*shake*.22,sy=(Math.random()-.5)*shake*.18;
    cam.position.set(aim.x*.22+sx,2.5+aim.y*.12+sy+Math.sin(clock*1.3)*.012,4.3);cam.lookAt(aim.x*.35+sx,2.05+aim.y*.3+sy,-1.6);cam.updateMatrixWorld();
    const th=Math.tan(cam.fov*Math.PI/360),hw=th*cam.aspect;const d=1.25;
    const pray_=phase==='pray';
    const rx=pray_?.14:clamp(hw*d*.52+aim.x*.14,.16,.9),ry=-th*d*(pray_?.68:.58)+aim.y*.09+Math.sin(clock*2)*.008;
    handR.position.set(rx+sx*.3,ry+(beamOn?.06:0),-d);handR.rotation.set(beamOn?-.45:-.2,0,(pray_?.02:-aim.x*.25));
    handL.position.set(pray_?-.14:-clamp(hw*d*.6,.2,.95)+sx*.3,-th*d*(pray_?.72:.7),-d);handL.rotation.set(-.3,pray_?.25:.5,pray_?-.02:.1);
    handR.visible=handL.visible=state!=='ready';
    /* 성광 */
    beam.visible=spot.visible=beamOn;tip.scale.setScalar(beamOn?1.5+Math.sin(clock*30)*.2:pray_?1.3:.9);
    if(beamOn){cam.updateMatrixWorld();const from=new THREE.Vector3();tip.getWorldPosition(from);
      const dir=new THREE.Vector3(aim.x,aim.y,.5).unproject(cam).sub(cam.position).normalize();
      const target=spirit?spirit.g.position:sigil?sigil.s.position:kidPivot.position;const dist=Math.max(2.5,target.clone().sub(cam.position).dot(dir));
      const to=cam.position.clone().addScaledVector(dir,dist);const v=to.clone().sub(from),L=v.length();
      beam.position.copy(from).addScaledVector(v,.5);beam.scale.set(1+Math.sin(clock*40)*.08,L,1+Math.sin(clock*40)*.08);beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
      spot.position.copy(to);spot.scale.setScalar(1+Math.sin(clock*25)*.15);beamL.position.copy(to);beamL.intensity=1.6}else beamL.intensity=0;
  }

  /* ---- 화면 위 그림 ---- */
  function draw(){
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    const u=Math.min(W,H);
    const v=g.createRadialGradient(W/2,H/2,u*.3,W/2,H/2,Math.max(W,H)*.7);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,state==='won'?'rgba(0,0,0,.25)':`rgba(${faith<=2?60:0},0,0,${.72+(FAITH-faith)*.05})`);g.fillStyle=v;g.fillRect(0,0,W,H);
    if(flash>0){g.fillStyle=`rgba(200,20,20,${flash*.42})`;g.fillRect(0,0,W,H)}else if(flash<0){g.fillStyle=`rgba(255,236,180,${Math.min(.85,-flash*.55)})`;g.fillRect(0,0,W,H)}
    if(state==='ready')return;
    g.save();g.shadowColor='#000';g.shadowBlur=6;g.textAlign='left';g.fillStyle='#ffd447';g.font='23px "Do Hyeon",sans-serif';
    g.fillText('✝'.repeat(Math.max(0,faith)),14,32);g.fillStyle='rgba(255,255,255,.22)';g.fillText('✝'.repeat(FAITH-Math.max(0,faith)),14+g.measureText('✝'.repeat(Math.max(0,faith))).width,32);
    g.font='13px "Do Hyeon"';g.fillStyle='#ffe9c0';g.fillText('믿음',14,50);
    g.textAlign='right';g.font='18px "Do Hyeon"';g.fillStyle='#fff';
    g.fillText(phase==='sigil'?`① 표식 ${burned}/${SIGILS}`:phase==='talk'?`② 문답 ${talkI}/${talks.length}`:phase==='pray'?`③ 기도 ${prays}/${PRAYS}`:phase==='cast'?'④ 축출':'',W-14,30);
    if(phase==='cast'&&spirit){const bw=Math.min(360,W*.7);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(W/2-bw/2,58,bw,13);g.fillStyle='#d8304a';g.fillRect(W/2-bw/2,58,bw*Math.max(0,spirit.hp)/100,13);g.textAlign='center';g.fillStyle='#ffb0b8';g.font='14px "Do Hyeon"';g.fillText('밤의 속삭임',W/2,52)}
    /* 목표 안내 */
    const arrowTo=p=>{const s=screen(p);if(s.x>30&&s.x<W-30&&s.y>60&&s.y<H-60&&s.z<1)return;const a=Math.atan2(s.y-H/2,s.x-W/2)+(s.z>1?Math.PI:0),r=u*.34;g.save();g.translate(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);g.rotate(a);g.fillStyle='#ffd447';g.beginPath();g.moveTo(18,0);g.lineTo(-8,-12);g.lineTo(-8,12);g.closePath();g.fill();g.restore()};
    const arc=(p,r,k,col)=>{const s=screen(p);g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.arc(s.x,s.y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke()};
    if(state==='play'&&phase==='sigil'&&sigil){arrowTo(sigil.s.position);if(sigil.heat>0)arc(sigil.s.position,u*.075,sigil.heat,'#ffd447')}
    if(state==='play'&&spirit)arrowTo(spirit.g.position);
    for(const f of flying){const s=screen(f.p.g.position);if(f.t>.5){g.strokeStyle='#ff5a48';g.lineWidth=3;const r=u*.07;g.beginPath();g.arc(s.x,s.y,r,0,7);g.stroke();g.fillStyle='#ff7a6a';g.textAlign='center';g.font='22px "Do Hyeon"';g.fillText('!',s.x,s.y-r-6)}}
    /* 조준점 */
    if(state==='play'&&(phase==='sigil'||phase==='cast')){const a=aimPx(),r=beamOn?16:21;g.strokeStyle=beamOn?'#fff':'#ffd447';g.lineWidth=2.4;g.beginPath();g.arc(a.x,a.y,r,0,7);for(const [dx,dy] of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(a.x+dx*(r-6),a.y+dy*(r-6));g.lineTo(a.x+dx*(r+9),a.y+dy*(r+9))}g.stroke();
      if(!beamOn&&pt<8){g.fillStyle='#ffe9a8';g.textAlign='center';g.font='15px "Do Hyeon"';g.fillText('K 를 누르고 있으면 성광',a.x,a.y+r+26)}}
    /* 기도 고리 */
    if(state==='play'&&phase==='pray'){const c=screen(kidPivot.position),R=u*.2,hit=Math.abs(ring-.45)<.17;
      g.strokeStyle='rgba(255,212,71,.35)';g.lineWidth=R*.34;g.beginPath();g.arc(c.x,c.y,R*.45,0,7);g.stroke();
      g.strokeStyle=hit?'#fff':'#ffd447';g.lineWidth=hit?7:4;g.beginPath();g.arc(c.x,c.y,R*Math.max(.05,ring),0,7);g.stroke();
      g.textAlign='center';g.fillStyle=hit?'#fff':'#ffe9a8';g.font=`${hit?30:20}px "Do Hyeon"`;g.fillText(hit?'지금! K':'기다려…',c.x,c.y-R-14)}
    g.restore()}

  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.05,(now-last)/1000);last=now;
    try{if(!wrap.querySelector('.ov'))step(dt);else clock+=dt;scenery(dt);draw();renderer.render(scene,cam)}catch(e){console.warn('[목사 게임]',e);cleanup();resolve(null);return}
    raf=requestAnimationFrame(frame)}
  window.__pasDbg={step:d=>{step(d);scenery(d)},render:()=>{draw();renderer.render(scene,cam)},press,release,aim,keys,toPhase,answer:right=>answer(opts.findIndex(o=>o.right===right)),
    get state(){return state},get phase(){return phase},get faith(){return faith},get ring(){return ring},get burned(){return burned},get prays(){return prays},get nOpts(){return opts.length},
    get target(){const p=spirit?spirit.g.position:flying.find(f=>f.t>.5)?flying.find(f=>f.t>.5).p.g.position:sigil?sigil.s.position:null;if(!p)return null;scene.updateMatrixWorld();const s=screen(p);return{x:s.x/W*2-1,y:1-s.y/H*2,flying:!spirit&&flying.some(f=>f.t>.5)}},cleanup:()=>cleanup()};
  overlay(`<h2 class="howh">⛪ 새벽의 구마</h2><p>장로님이 문을 두드렸다. "아이가 떠오릅니다."<br>다락방의 그것을 몰아내라!</p><p>W A S D 겨누기 · K 성광 / 기도 (누르고 있기)<br>날아오는 물건은 빛으로 쳐내라. ✝ 다섯을 잃으면 실패.</p>`,'시작하기 (K)',()=>{ac();startDrone();bell(.5);state='play';phase='wait';sub('demon','“…누가 왔지? 목사 냄새가 나는군.”',2.6);pending={t:2.8,fn:()=>toPhase('sigil')}});
  raf=requestAnimationFrame(frame);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_pastor={title:'목사 게임',run};
})();
