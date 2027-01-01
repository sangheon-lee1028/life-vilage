/* ===== 🔥 요리사 게임 — 눈앞의 조리대에서 직접 썰고 · 볶고 · 굽고 · 담는 저녁 영업 (직업별 미니게임 · 요리 3→4단계) =====
 * 코스 3가지: 불맛 볶음밥(썰기 → 웍) · 한우 스테이크(굽기 → 담기) · 딸기 수플레 팬케이크(반죽 → 굽기 → 담기)
 * 접시가 나갈 때마다 홀의 손님(마을 캐릭터)이 먹고 별점을 준다.
 * W A S D : 칼·국자·손 움직이기(불 세기) / K : 썰기 · 웍 돌리기 · 붓기 · 뒤집기 · 내려놓기 · 소스 짜기
 * 시간 제한 없음. 실수 = 삐뚤게 썰기 · 태우기 · 반죽 넘침 · 접시 밖에 흘리기. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const CSS=`#mgCook{position:absolute;inset:0;background:#2a1a12;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgCook canvas{display:block;width:100%;height:100%}
#mgCook .hud{position:absolute;left:0;right:0;top:0;padding:max(8px,env(safe-area-inset-top)) 10px 0;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:6px}
@media (max-width:600px){#mgCook .hud{padding-top:44px}}
#mgCook .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
#mgCook .row span{padding:4px 12px;border-radius:14px;background:#2a1408dd;border:2px solid #ffb04a55;font:800 14px 'Noto Sans KR',sans-serif;color:#fff4e0}
#mgCook .row span.on{border-color:#ffd447;color:#ffe27a}#mgCook .row span.ok{opacity:.55}
#mgCook .pg{width:min(340px,70vw);height:14px;border-radius:8px;background:#000a;border:2px solid #ffe0b0;overflow:hidden}#mgCook .pg u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff6a2a,#ffd447);text-decoration:none}
#mgCook .hint{font:800 15px 'Noto Sans KR',sans-serif;background:#140a06d0;border-radius:14px;padding:5px 14px;text-align:center;max-width:92vw;border:2px solid transparent}
#mgCook .hint.g{background:#145a34dd;border-color:#6aff9a}#mgCook .hint.r{background:#7a1a10dd;border-color:#ff7a5a}
#mgCook .bubble{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:max-content;max-width:min(440px,88vw);background:#fff;color:#3a2010;border-radius:18px;padding:11px 18px;font:800 16px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 8px 26px #0006;pointer-events:none;word-break:keep-all;opacity:0;transition:opacity .25s}
#mgCook .bubble.on{opacity:1}#mgCook .bubble b{display:block;font-size:12px;color:#c8501a;margin-bottom:2px}#mgCook .bubble i{display:block;font-style:normal;font-size:24px;color:#f2b81a}
#mgCook .big{position:absolute;left:0;right:0;top:26%;text-align:center;font-size:clamp(32px,8vw,58px);color:#ffe27a;text-shadow:0 0 22px #ff6a2a,0 4px 0 #7a2a0a;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgCook .big.on{opacity:1;transform:scale(1)}
#mgCook .fl{position:absolute;inset:0;background:#fff6e8;opacity:0;pointer-events:none}
#mgCook .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 110px 34px rgba(220,40,20,.85);opacity:0}
#mgCook .stick{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:126px;height:126px;border-radius:50%;background:#ffffff1f;border:2px solid #fff6;display:none}
#mgCook .stick i{position:absolute;left:38px;top:38px;width:50px;height:50px;border-radius:50%;background:#fff8}
#mgCook .kbtn{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(24px,env(safe-area-inset-bottom));width:94px;height:94px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:22px;background:#e0601acc;border:3px solid #fff}
@media (pointer:coarse){#mgCook .stick{display:block}#mgCook .kbtn{display:flex}#mgCook .bubble{bottom:24%}}
#mgCook .rs{position:absolute;left:10px;top:max(8px,env(safe-area-inset-top));z-index:5;padding:5px 10px;border-radius:12px;border:2px solid #fff8;background:#3a1808cc;color:#fff;font:700 12px 'Noto Sans KR',sans-serif;cursor:pointer}
#mgCook .ov{position:absolute;inset:0;z-index:8;background:rgba(28,14,6,.92);display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:22px 18px;box-sizing:border-box;overflow-y:auto;text-align:center;font-family:'Noto Sans KR',sans-serif;word-break:keep-all}
#mgCook .ov h2{margin:0;font:400 clamp(30px,8vw,44px) 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffc070}
#mgCook .ov p{margin:0;font-size:18px;font-weight:700;max-width:480px;line-height:1.6}
#mgCook .ov ul{list-style:none;margin:4px 0;padding:0;display:flex;flex-direction:column;gap:8px;max-width:480px;width:100%;text-align:left}
#mgCook .ov li{background:#4a2410;border-left:4px solid #ffb04a;border-radius:10px;padding:9px 13px;font-size:15.5px;font-weight:700;line-height:1.5}#mgCook .ov li b{color:#ffe27a}
#mgCook .ov button{font:800 20px 'Noto Sans KR',sans-serif;padding:13px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,#ff6a2a,#ffd447);color:#2a1004;cursor:pointer}`;
const DISH=[
 {name:'불맛 볶음밥',steps:['chop','wok'],guest:{n:'택배 기사 동수',male:1,age:34,top:0x2a8a4a},
  say:['불맛이 살아 있어! 오늘 배달 백 건도 거뜬하겠는데요?','맛있네요. 조금 탄 데가 있지만 든든해요.','음… 배가 고파서 다 먹긴 했어요.']},
 {name:'한우 스테이크',steps:['grill','plate'],guest:{n:'신혼부부 유나',male:0,age:29,top:0xc83a5a},
  say:['육즙 좀 봐! 결혼기념일 저녁은 무조건 여기예요 💕','맛있어요. 다음엔 조금만 더 신경 써 주세요.','고기가… 사연이 많아 보이네요.']},
 {name:'딸기 수플레 팬케이크',steps:['pour','grill','plate'],guest:{n:'미식 평론가 백선생',male:1,age:61,top:0x3a2a4a},
  say:['40년 평론 인생에 이런 폭신함은 처음이오. 별 셋!','훌륭하오. 아주 약간의 아쉬움이 남는구려.','흠. 정성은 인정하겠소.']}
];
const STEP={chop:{n:'썰기',i:'🔪',help:'A D 칼 옮기기 · 빛나는 점선 위에서 K'},wok:{n:'웍 볶기',i:'🔥',help:'K = 웍 돌리기 · W S 불 세기 · 뒤집지 않으면 타요'},pour:{n:'반죽',i:'🥄',help:'W A S D 국자 이동 · K 꾹 눌러 붓고 초록 원에서 떼기'},grill:{n:'굽기',i:'🍳',help:'A D 뒤집개 옮기기 · 게이지가 초록이면 K'},plate:{n:'담기',i:'🍽️',help:'W A S D 로 옮겨 K 내려놓기 · 마지막엔 K 꾹 눌러 소스 긋기'}};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCookCss')){const s=document.createElement('style');s.id='mgCookCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look||SS.look;
  const wrap=document.createElement('div');wrap.id='mgCook';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x3a2418);
  const hall=new THREE.Scene();hall.background=new THREE.Color(0x241630);
  const cam=new THREE.PerspectiveCamera(42,1,.1,100);
  [scene,hall].forEach((sc,i)=>{sc.add(new THREE.HemisphereLight(0xfff2e0,0x6a4a38,i?.62:.7));const d=new THREE.DirectionalLight(0xfff0d8,.48);d.position.set(-3,6,4);sc.add(d)});
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,16,12);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(rx,ry,rz,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(rx,ry,rz);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const RING=(a,b,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.RingGeometry(a,b,48),mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
  const softT=tex(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndChop=()=>{noise(.08,1800,1,'bandpass',.25,700);tone(180,90,.08,'square',.09)};
  const sndToss=()=>{noise(.5,2600,.7,'highpass',.16,6000);noise(.35,400,1,'lowpass',.2)};
  const sndSizzle=v=>noise(.3,5200,.6,'highpass',v||.04);
  const sndFlip=()=>{noise(.2,900,1,'bandpass',.14,2400);noise(.45,4800,.7,'highpass',.12)};
  const sndDrop=()=>{tone(520,330,.12,'sine',.14);noise(.06,1200,1,'bandpass',.07)};
  const sndOops=()=>{tone(260,90,.35,'sawtooth',.16);noise(.2,900,1,'lowpass',.18)};
  const sndGood=()=>{tone(1047,1047,.14,'sine',.12);tone(1568,1568,.18,'sine',.09,.06)};
  const sndStage=()=>[784,988,1319].forEach((f,i)=>tone(f,f,.45,'triangle',.11,i*.09));
  const sndServe=()=>{tone(1760,1750,1.1,'sine',.16);tone(2637,2630,.8,'sine',.07);[523,659,784,1047].forEach((f,i)=>tone(f,f,.7,'triangle',.07,.5+i*.11))};
  let bgT=0,bgB=0;const BL=[130.8,164.8,196,164.8,146.8,174.6,220,196];
  function bgm(dt){if(!AC||state==='ready')return;bgT-=dt;if(bgT<=0){bgT=.36;const f=BL[bgB%8];tone(f,f,.3,'triangle',.05);if(bgB%2)noise(.04,7000,1,'highpass',.022);if(bgB%8===0)tone(f*4,f*4,.5,'sine',.025);bgB++}}

  /* ---- 주방 ---- */
  const tileT=tex(256,256,g=>{g.fillStyle='#c8b8a0';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=-1;x<4;x++){g.fillStyle=`rgb(${232+rnd(-8,8)|0},${224+rnd(-8,8)|0},${206+rnd(-8,8)|0})`;g.fillRect(x*64+(y%2)*32+3,y*64+3,58,58)}});tileT.wrapS=tileT.wrapT=THREE.RepeatWrapping;tileT.repeat.set(5,2);
  BX(14,4.4,.2,M(0xffffff,{map:tileT}),0,.6,-2.9);
  const woodT=tex(512,256,g=>{g.fillStyle='#a8744a';g.fillRect(0,0,512,256);for(let i=0;i<160;i++){g.strokeStyle=`rgba(${80+rnd(-20,40)|0},${45},${20},${rnd(.15,.45)})`;g.lineWidth=rnd(1,4);const y=rnd(0,256);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+rnd(-8,8),340,y+rnd(-8,8),512,y+rnd(-6,6));g.stroke()}});
  BX(9,.3,3.5,M(0xffffff,{map:woodT}),0,-.16,0);BX(9,.08,.1,M(0xd8dce2),0,0,1.76);BX(9,1.4,3.3,M(0x5a5a64),0,-1.0,-.1);
  /* 벽 선반 · 말린 고추와 마늘 · 조리대 살림 */
  {for(const s of[-1,1]){BX(2.6,.09,.45,M(0x8a5a34),s*3.1,.42,-2.6);for(const dx of[-1.1,1.1])BX(.08,.3,.35,M(0x5a3a22),s*3.1+dx,.24,-2.62);
      for(let i=0;i<5;i++){const x=s*3.1-1+i*.5;if(s<0){CY(.17,.17,.4,M([0xd8a83a,0x8a4a2a,0x6a8a3a,0xc86a3a,0xe8dcc0][i]),x,.66,-2.6,null,12);CY(.18,.18,.08,M(0x4a3424),x,.9,-2.6,null,12)}else for(let k=0;k<4;k++)CY(.22,.22,.045,M(k%2?0x5a9ac8:0xf4f0e8),x,.49+k*.055,-2.6,null,16)}}
    for(const [x,c,n] of[[-1.75,0xc8301a,8],[1.75,0xf0e4c8,6],[-1.25,0x4a8a3a,7]]){CY(.012,.012,1.0,M(0x8a7050),x,.85,-2.5,null,5);for(let i=0;i<n;i++)SP(.09,c===0xc8301a?.17:.11,.09,M(c),x+(i%2?.09:-.09),1.25-i*.11,-2.46)}
    {CY(.42,.26,.24,M(0xdfe6ee),-3.85,.13,.35,null,20);for(let i=0;i<5;i++)SP(.13,.17,.13,M(0xf4e4cc),-3.85+Math.cos(i*1.26)*.2,.3,.35+Math.sin(i*1.26)*.2)}
    for(let i=0;i<4;i++)SP(.2,.18,.2,M(0xd8382a),-3.7+(i%2)*.36,.18,-.62+(i>>1)*.34);
    BX(1.0,.06,.75,M(0xc84a4a),3.75,.04,.75).rotation.y=-.25;for(let i=0;i<3;i++)BX(.08,.065,.76,M(0xf4ece0),3.5+i*.25,.042,.75+i*.065).rotation.y=-.25}
  BX(3.4,.45,1.0,M(0x9a9aa2),0,2.45,-2.35);BX(1.2,1,.6,M(0x8a8a92),0,3.1,-2.55);
  [-3.4,-2.8,2.8,3.4].forEach((x,i)=>{CY(.02,.02,.5,M(0x333338),x,1.95,-2.7);const p=CY(.28,.24,.2,M(i%2?0xc87a3a:0x6a6a72),x,1.55,-2.7);p.rotation.x=Math.PI/2;BX(.06,.34,.05,M(0x2a2a2a),x,1.9,-2.68)});
  [[-3.3,0xe0e0d8],[-2.85,0xc83a2a],[2.9,0xf0c040],[3.35,0x4a8a3a]].forEach(([x,c])=>{CY(.14,.14,.46,M(c),x,.24,-1.55);CY(.07,.07,.12,M(0xf0f0f0),x,.52,-1.55)});
  {CY(.3,.24,.4,M(0xb87a5a),3.5,.2,-.6);for(let i=0;i<10;i++)SP(.14,.2,.14,M(i%2?0x4a9a4a:0x3a8a3a),3.5+rnd(-.22,.22),.55+rnd(0,.28),-.6+rnd(-.2,.2))}

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{p&&W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const mk=(o,h,sc)=>{const p=person(o);if(!p)return null;const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(h/Math.max(1.2,b.max.y-b.min.y));sc.add(p.g);return p};
  const toque=p=>{if(!p||!p.head||p.costume)return;const w=M(0xffffff);CY(.33,.33,.2,w,0,.82,0,p.head);SP(.42,.25,.4,w,0,1.04,0,p.head)};
  /* 총주방장: 조리대 건너편에서 지켜본다 */
  const boss=mk({male:true,costume:'요리',noProp:true,age:52,skin:0xf6d2b4,outfit:{top:0xf8f8f8,bottom:0x2a2a2a,jacket:null,tie:null}},2.2,scene);if(boss){boss.g.position.set(-2.1,-1.7,-2.25);boss.g.rotation.y=.35;toque(boss)}
  const skinC=(look&&look.skin)||0xffdcc0;

  /* ---- 내 손 ---- */
  const up=new THREE.Vector3(0,1,0),_v=new THREE.Vector3();
  const rod=(mt,r,par)=>{const m=CY(r,r,1,mt,0,0,0,par,12);m.span=(x0,y0,z0,x1,y1,z1)=>{_v.set(x1-x0,y1-y0,z1-z0);const L=_v.length()||.001;m.scale.set(1,L,1);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.quaternion.setFromUnitVectors(up,_v.normalize())};return m};
  const hand=new THREE.Group();scene.add(hand);
  const arm=rod(M(0xf4f4f6),.085,hand),fist=SP(.11,.095,.11,M(skinC),0,0,0,hand);
  /* 손은 (x,y,z) 를 쥐고, 팔은 화면 오른쪽 아래에서 뻗어 온다 */
  const holdAt=(x,y,z)=>{fist.position.set(x,y,z);arm.span(x+2.3,y-.5,z+2.2,x+.06,y+.0,z+.07)};

  /* ---- 입자 ---- */
  const fx=[];
  const spk=(sc,x,y,z,n,col,sp,g,sz)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,MB(Array.isArray(col)?col[i%col.length]:col,{transparent:true}));m.scale.setScalar((sz||.05)*rnd(.7,1.3));m.position.set(x,y,z);sc.add(m);fx.push({sc,m,vx:rnd(-1,1)*(sp||1),vy:rnd(.4,2),vz:rnd(-1,1)*(sp||1),life:rnd(.4,.9),g:g==null?5:g})}};
  const puff=(x,y,z,col,sz,op,vy)=>{if(fx.length>150)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:col,transparent:true,depthWrite:false,opacity:op||.35}));s.position.set(x,y,z);s.scale.setScalar(sz);scene.add(s);fx.push({sc:scene,m:s,vx:rnd(-.1,.1),vy:vy||.7,vz:0,life:1,g:0,grow:1,op:op||.35,sz})};

  /* ---- HUD ---- */
  const el=(cls,html)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html||'';wrap.appendChild(e);return e};
  const dmg=el('dmg'),flashE=el('fl'),hud=el('hud','<div class="row"></div><div class="pg"><u></u></div><div class="hint"></div>'),bubble=el('bubble'),big=el('big'),stick=el('stick','<i></i>'),kb=el('kbtn','K');
  const rowE=hud.querySelector('.row'),pgU=hud.querySelector('.pg u'),hintE=hud.querySelector('.hint');
  let bigT=0,bubT=0;const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.2};
  const talk=(who,t,s,stars)=>{bubble.innerHTML='<b></b>';bubble.firstChild.textContent=who;if(stars){const i=document.createElement('i');i.textContent='★'.repeat(stars)+'☆'.repeat(3-stars);bubble.appendChild(i)}bubble.appendChild(document.createTextNode(t));bubble.classList.add('on');bubT=s||3};

  /* ---- 상태 ---- */
  let state='ready',di=0,si=0,mist=0,dishMist=0,clock=0,kHeld=false,missCd=0,flashA=0,fadeDmg=0,shake=0,end=null,seqT=0,stars=[],job=null,hint='',hcls='',prog=0;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const axis=()=>[clamp(keys.d-keys.a+joy.x,-1,1),clamp(keys.s-keys.w+joy.y,-1,1)];
  const say=(t,c)=>{hint=t;hcls=c||'';sayT=1.6};let sayT=0;
  function oops(t){if(missCd>0)return false;missCd=1.4;mist++;dishMist++;fadeDmg=.55;shake=.25;sndOops();say('⚠ '+t+' (실수 +1)','r');return true}
  const good=(x,y,z)=>{sndGood();spk(scene,x,y,z,8,[0xffd447,0xffffff,0x8affb0],.9,3,.045)};

  /* 접시에 쌓인 요리(홀로 가져간다) */
  let dishG=null;
  function newDish(){if(dishG&&dishG.parent)dishG.parent.remove(dishG);dishG=new THREE.Group();const pl=CY(1.12,.85,.1,M(0xf6f4ee),0,.05,0,dishG,40);CY(.9,.9,.02,M(0xfffdf8),0,.11,0,dishG,40);RING(.98,1.04,MB(0xd8b060),0,.111,0,dishG);return pl}
  let chopped=[];

  /* ================= 1) 썰기 ================= */
  function jobChop(){const g=new THREE.Group();scene.add(g);
    BX(3.9,.14,1.5,M(0xd8b078),0,.07,.1,g);BX(3.7,.01,1.34,M(0xe4c08a),0,.146,.1,g);
    const VEG=[{n:'당근',col:0xf07a1a,in_:0xffa040,r:.24,N:6},{n:'대파',col:0x5aa83a,in_:0xe8f4d0,r:.19,N:6},{n:'빨간 파프리카',col:0xd8281a,in_:0xff8a6a,r:.3,N:5}];
    const L=2.4,x0=-1.45;let vi=0,segs=[],marks=[],cutN=0,done=0;const total=VEG.reduce((a,v)=>a+v.N,0),bowl=new THREE.Group();g.add(bowl);bowl.position.set(1.75,.15,-.35);CY(.44,.3,.3,M(0xeef0f4),0,.15,0,bowl);
    const knife=new THREE.Group();g.add(knife);BX(.035,.34,.9,M(0xe8ecf4),0,.1,-.12,knife);BX(.04,.05,.9,M(0xffffff),0,-.07,-.12,knife);BX(.09,.13,.42,M(0x2a1a10),0,.2,.52,knife);
    const guide=[];for(let i=0;i<9;i++)guide.push(BX(.022,.02,.075,MB(0xffe04a),0,0,-.3+i*.1,g));
    let kx=.9,chop=0,slices=[];
    function mkVeg(){segs.forEach(s=>g.remove(s));segs=[];const v=VEG[vi],w=L/(v.N+1);marks=[];cutN=0;
      for(let i=0;i<=v.N;i++){const s=new THREE.Group();s.position.set(x0+w*(i+.5),.15+v.r,.1);g.add(s);const c=CY(v.r,v.r,w*.99,M(v.col),0,0,0,s,18);c.rotation.z=Math.PI/2;
        if(vi===1&&i<2)c.material=M(0xf4f6ea);if(vi===0){c.scale.set(1,1,1);s.scale.set(1,.7+i*.06,.7+i*.06);s.position.y=.15+v.r*(.7+i*.06)}
        segs.push(s);if(i)marks.push(x0+w*i)}
      if(vi===0){BX(.2,.06,.06,M(0x4a9a3a),-.08-w/2,.04,0,segs[0]);BX(.18,.05,.05,M(0x5aaa4a),-.06-w/2,-.04,.05,segs[0])}}
    mkVeg();chopped=[];
    return{group:g,get kx(){return kx},next(){return marks[marks.length-1]},prog:()=>done/total,
      k(){if(chop>0||!marks.length)return;chop=.2;const m=marks[marks.length-1],e=kx-m,a=Math.abs(e),v=VEG[vi];
        if(a>.2){sndChop();say('빛나는 점선에 칼을 맞춰요');return}
        sndChop();marks.pop();const s=segs.pop();done++;
        const cx=s.position.x,sl=new THREE.Group();g.add(sl);const w=L/(v.N+1),wd=clamp(w-e,.08,w*1.7);g.remove(s);
        const d=CY(v.r*(vi===0?s.scale.y:1),v.r*(vi===0?s.scale.y:1),wd*.55,M(v.col),0,0,0,sl,18);d.rotation.z=Math.PI/2;const f=CY(v.r*.72*(vi===0?s.scale.y:1),v.r*.72*(vi===0?s.scale.y:1),wd*.57,M(v.in_),0,0,0,sl,18);f.rotation.z=Math.PI/2;sl.position.set(cx,s.position.y,.1);
        slices.push({m:sl,t:0,x0:cx,y0:s.position.y,tx:1.75+rnd(-.22,.22),ty:.36+done*.008,tz:-.35+rnd(-.22,.22),col:v.col});chopped.push(v.col);
        spk(scene,m,.3+v.r,.2,6,[v.col,v.in_],.6,6,.04);
        if(a<=.09){good(m,.7,.1);say('딱 맞아요!','g')}else oops('삐뚤게 썰렸어요');
        if(!marks.length){vi++;if(vi<VEG.length){say(VEG[vi].n+' 차례!','g');mkVeg()}else this.done=true}},
      update(dt){const[ix]=axis();kx=clamp(kx+ix*1.5*dt,-1.55,1.25);chop=Math.max(0,chop-dt);
        slices.forEach(s=>{if(s.t>=1)return;s.t=Math.min(1,s.t+dt*1.7);const t=s.t;s.m.position.set(s.x0+(s.tx-s.x0)*t,s.y0+(s.ty-s.y0)*t+Math.sin(t*Math.PI)*.9,.1+(s.tz-.1)*t);s.m.rotation.z=t*Math.PI/2*(1+2*(t<1?1:0));if(t>=1)s.m.rotation.set(rnd(-.4,.4),rnd(0,6),rnd(-.3,.3))})},
      draw(t){const down=chop>0?Math.sin((1-chop/.2)*Math.PI):0,y=.95-down*.62;knife.position.set(kx,y,.15);knife.rotation.x=down*.08;holdAt(kx,y+.22,.72);
        const m=marks[marks.length-1],ok=m!=null&&Math.abs(kx-m)<=.09;guide.forEach((d,i)=>{d.visible=m!=null;if(m!=null){d.position.set(m,.15+VEG[vi].r*2+.06,-.3+i*.1);d.material.color.setHex(ok?0x4aff8a:0xffe04a)}});
        if(sayT<=0){hint=ok?'✂ 지금 K!':STEP.chop.help;hcls=ok?'g':''}},
      cam:[0,3.3,3.1,0,.2,-.05]}}

  /* ================= 2) 웍 볶기 ================= */
  function jobWok(){const g=new THREE.Group();scene.add(g);
    BX(3.2,.12,2.4,M(0x2a2a30),0,.02,0,g);RING(.55,.75,M(0x4a4a52),0,.09,0,g);for(let i=0;i<6;i++){const a=i*1.047;BX(.12,.14,.5,M(0x1a1a1e),Math.cos(a)*.85,.13,Math.sin(a)*.85,g).rotation.y=-a+Math.PI/2}
    const flames=[];for(let i=0;i<22;i++){const a=i/22*6.283,r=.72+(i%2)*.14;const f=new THREE.Mesh(new THREE.ConeGeometry(.1,.45,7),MA(i%2?0x3a8aff:0xff7a1a,.85));f.position.set(Math.cos(a)*r,.3,Math.sin(a)*r);g.add(f);flames.push(f)}
    const wok=new THREE.Group();g.add(wok);wok.position.y=.62;const iron=M(0x2e2e36,{side:THREE.DoubleSide});const bowl=new THREE.Mesh(new THREE.SphereGeometry(1.5,36,12,0,6.283,Math.PI*.72,Math.PI*.28),iron);bowl.position.y=1.5;wok.add(bowl);
    const lip=new THREE.Mesh(new THREE.TorusGeometry(1.5*Math.sin(Math.PI*.72),.045,8,48),M(0x55555e));lip.rotation.x=Math.PI/2;lip.position.y=1.5+1.5*Math.cos(Math.PI*.72);wok.add(lip);
    BX(1.0,.09,.14,M(0x3a3a42),1.6,.44,0,wok);BX(.55,.14,.18,M(0x6a3a1a),2.2,.46,0,wok);
    const P=[];const rice=0xf4efe0;
    for(let i=0;i<110;i++){const veg=i<34,col=veg?(chopped[i%Math.max(1,chopped.length)]||[0xf07a1a,0x5aa83a,0xd8281a][i%3]):(i<44?0xf8d040:rice);const m=new THREE.Mesh(veg?UB:US,M(col));if(veg)m.scale.set(.13,.07,.13);else m.scale.set(.075,.05,.1);
      const a=rnd(0,6.283),r=Math.sqrt(Math.random())*.82;m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.rotation.y=rnd(0,6);wok.add(m);P.push({m,base:new THREE.Color(col),c:[0,0],up:0,x:m.position.x,z:m.position.z,air:0,h:0,x0:0,z0:0,x1:0,z1:0,spin:0})}
    const gold=new THREE.Color(0xd89030),burn=new THREE.Color(0x2a1608),tmp=new THREE.Color();
    const restY=(x,z)=>1.5-Math.sqrt(Math.max(0,2.25-x*x-z*z))+.07;
    let heat=.9,toss=0,pr=0,burnt=0,sz=0;
    return{group:g,get heat(){return heat},P,prog:()=>pr/.82,
      k(){if(toss>0)return;toss=.5;sndToss();P.forEach(p=>{p.air=rnd(.42,.62);p.T=p.air;p.h=rnd(.5,1.15)*(.7+heat*.35);p.x0=p.x;p.z0=p.z;const a=rnd(0,6.283),r=Math.sqrt(Math.random())*.82;p.x1=Math.cos(a)*r;p.z1=Math.sin(a)*r;if(Math.random()<.75)p.up^=1;p.spin=rnd(-14,14)});
        if(heat>1.15){flashA=.18;for(let i=0;i<9;i++)puff(rnd(-.9,.9),.9,rnd(-.9,.5),0xff8a2a,rnd(.6,1.3),.7,2.2)}},
      update(dt){const[,iz]=axis();heat=clamp(heat-iz*.9*dt,.25,1.5);toss=Math.max(0,toss-dt);let sum=0,bn=0;
        P.forEach(p=>{if(p.air>0){p.air-=dt;const t=1-Math.max(0,p.air)/p.T;p.x=p.x0+(p.x1-p.x0)*t;p.z=p.z0+(p.z1-p.z0)*t;p.m.position.set(p.x,restY(p.x,p.z)+Math.sin(t*Math.PI)*p.h,p.z);p.m.rotation.x+=p.spin*dt;p.m.rotation.z+=p.spin*.7*dt}
          else{p.c[p.up]+=dt*heat*.15*(1.2-.4*(hyp(p.x,p.z)/.82));p.m.position.set(p.x,restY(p.x,p.z),p.z);p.m.rotation.x=p.m.rotation.z=0}
          const worst=Math.max(p.c[0],p.c[1]),done=(Math.min(p.c[0],.85)+Math.min(p.c[1],.85))/2;sum+=done;if(worst>1.3)bn++;
          tmp.copy(p.base).lerp(gold,Math.min(.75,done));if(worst>1.05)tmp.lerp(burn,Math.min(1,(worst-1.05)*3));p.m.material.color.copy(tmp)});
        pr=sum/P.length/.85;burnt=bn/P.length;
        if(burnt>.12&&oops('밥이 타고 있어요! 자주 돌려요')){P.forEach(p=>{p.c[0]=Math.min(p.c[0],1.05);p.c[1]=Math.min(p.c[1],1.05)})}
        sz-=dt;if(sz<=0){sz=.22;sndSizzle(.02+heat*.04)}if(Math.random()<dt*8*heat)puff(rnd(-.7,.7),.9,rnd(-.7,.5),0xffffff,rnd(.3,.6),.22,.8);
        if(pr>=.82)this.done=true},
      draw(t){const k=toss>0?Math.sin((1-toss/.5)*Math.PI):0;wok.rotation.z=k*.2;wok.position.set(k*.12,.62+k*.22,0);
        flames.forEach((f,i)=>{const s=(.35+heat*.75)*(1+.25*Math.sin(t*19+i*1.7))*(1+k*.5);f.scale.set(1,s,1);f.position.y=.12+.22*s;f.material.color.setHex(heat>1.15?(i%2?0xffd447:0xff4a1a):(i%2?0x3a8aff:0xff7a1a))});
        holdAt(wok.position.x+Math.cos(wok.rotation.z)*2.2,wok.position.y+Math.sin(wok.rotation.z)*2.2+.46,0);
        if(sayT<=0){const hot=P.filter(p=>p.air<=0&&p.c[p.up]>.95).length>P.length*.25;if(hot){hint='🔥 바닥이 타려 해요! K 로 돌려요';hcls='r'}else{hint=STEP.wok.help+' · 불 '+'▮'.repeat(Math.round(heat*4));hcls=''}}},
      finish(){newDish();const n=90;for(let i=0;i<n;i++){const p=P[i%P.length],a=rnd(0,6.283),u=Math.sqrt(Math.random()),r=u*.62;const m=new THREE.Mesh(p.m.geometry,p.m.material.clone());m.scale.copy(p.m.scale).multiplyScalar(1.1);m.position.set(Math.cos(a)*r,.16+(1-u*u)*.34,Math.sin(a)*r);m.rotation.set(rnd(-.4,.4),rnd(0,6),rnd(-.4,.4));dishG.add(m)}
        SP(.56,.24,.56,M(0xe0b060),0,.14,0,dishG);SP(.3,.07,.3,M(0xffffff),.05,.56,.02,dishG);SP(.13,.09,.13,M(0xffb020),.05,.6,.02,dishG);for(let i=0;i<8;i++)BX(.09,.02,.035,M(0x4a9a3a),rnd(-.35,.35),.56+rnd(0,.05),rnd(-.35,.35),dishG).rotation.y=rnd(0,6)},
      cam:[0,4.1,3.2,0,.55,-.05]}}

  /* ================= 3) 반죽 붓기 ================= */
  const griddle=g=>{BX(3.8,.14,2.3,M(0x3a3a42),0,.07,0,g);BX(3.6,.02,2.1,M(0x55555e),0,.15,0,g);[-1.2,-.4,.4,1.2].forEach(x=>CY(.09,.09,.08,M(0x1a1a1e),x,.07,1.2,g).rotation.x=Math.PI/2)};
  const SPOT=[[-1.15,0],[0,-.15],[1.15,0]];
  function jobPour(){const g=new THREE.Group();scene.add(g);griddle(g);
    const C=SPOT.map(([x,z])=>{const ring=RING(.4,.5,MB(0x4aff8a,{transparent:true,opacity:.4}),x,.166,z,g),out=RING(.5,.53,MB(0xff6a4a,{transparent:true,opacity:.8}),x,.167,z,g);const b=CY(1,1,.09,M(0xf6e2a0),x,.21,z,g,32);b.visible=false;return{x,z,r:0,done:false,b,ring,out}});
    const ladle=new THREE.Group();g.add(ladle);SP(.22,.16,.22,M(0xd8dce2),0,0,0,ladle);CY(.17,.17,.04,M(0xf6e2a0),0,.1,0,ladle);const stem=rod(M(0xc8ccd4),.035,ladle);stem.span(0,.05,.1,.25,.45,.75);
    const stream=CY(.05,.05,1,M(0xf6e2a0),0,0,0,g,10);let x=-1.15,z=.55,pouring=false,sz=0;
    return{group:g,C,get x(){return x},get z(){return z},prog:()=>C.filter(c=>c.done).length/3,k(){},
      update(dt){const[ix,iz]=axis();x=clamp(x+ix*1.5*dt,-1.7,1.7);z=clamp(z+iz*1.5*dt,-.9,.9);const c=C.find(c=>!c.done&&hyp(x-c.x,z-c.z)<.3);pouring=kHeld;
        if(kHeld){sz-=dt;if(sz<=0){sz=.16;noise(.18,500,1,'lowpass',.08)}
          if(c){c.r=Math.min(.62,c.r+dt*.3);if(c.r>.55){oops('반죽이 넘쳤어요!');c.done=true;kHeld=false;c.r=.55}}
          else{sayT=0;hint='원 위로 국자를 옮겨요';hcls='r'}}
        C.forEach(c=>{if(!c.done&&!kHeld&&c.r>=.4){c.done=true;good(c.x,.6,c.z);say('동그랗게 잘 부었어요!','g')}});
        if(C.every(c=>c.done))this.done=true},
      draw(t){C.forEach(c=>{c.b.visible=c.r>.01;c.b.scale.set(c.r,1,c.r);c.ring.visible=c.out.visible=!c.done;c.ring.material.opacity=.3+.2*Math.sin(t*5)});
        const y=pouring?.95:1.1;ladle.position.set(x,y,z);ladle.rotation.z=pouring?.5:0;stream.visible=pouring;stream.position.set(x-.12,(y+.17)/2,z);stream.scale.set(1,y-.17,1);holdAt(x+.25,y+.45,z+.75);
        if(sayT<=0){const c=C.find(c=>!c.done&&hyp(x-c.x,z-c.z)<.3);if(c&&c.r>=.4){hint='지금 K 에서 손을 떼요!';hcls='g'}else if(c){hint='K 를 꾹 눌러 부어요';hcls=''}else{hint=STEP.pour.help;hcls=''}}},
      cam:[0,3.6,2.9,0,.2,0]}}

  /* ================= 4) 굽기 ================= */
  function jobGrill(){const g=new THREE.Group();scene.add(g);griddle(g);const cake=di===2;
    const raw=new THREE.Color(cake?0xf6e2a0:0xc84a4a),cooked=new THREE.Color(cake?0xc8842a:0x7a3a1c),burnC=new THREE.Color(0x1a0c06),tmp=new THREE.Color();
    const IT=SPOT.map(([x,z],i)=>{const m=new THREE.Group();m.position.set(x,.3,z);g.add(m);const mats=[M(raw.getHex()),M(raw.getHex())],edge=M(cake?0xf0d890:0x9a3a2a);
      const half=(mt,y)=>{if(cake)CY(.46,.48,.11,mt,0,y,0,m,28);else{const b=CY(.4,.42,.12,mt,0,y,0,m,16);b.scale.set(1.25,1,.85)}};half(mats[0],-.06);half(mats[1],.06);
      if(!cake){[-.2,.05,.3].forEach(o=>{BX(.05,.01,.55,M(0x3a1808),o,.122,0,m).rotation.y=.5;BX(.05,.01,.55,M(0x3a1808),o,-.122,0,m).rotation.y=.5});BX(.1,.25,.6,M(0xf4ead8),-.53,0,0,m)}
      const bar=new THREE.Group();bar.position.set(x,.95,z-.62);g.add(bar);bar.rotation.x=-.7;BX(.92,.14,.02,MB(0x140a06),0,0,0,bar);BX(.9*(.45/1.3),.12,.022,MB(0x2a8a4a),-.45+.9*((.75+1.2)/2/1.3),0,.002,bar);const fill=BX(.01,.08,.03,MB(0xffd447),0,0,.01,bar);
      return{x,z,m,mats,c:[0,0],down:0,flip:0,rate:rnd(.15,.19)*(1-i*.08),delay:i*1.1,out:false,burn:[false,false],bar,fill,fly:0}});
    const spat=new THREE.Group();g.add(spat);BX(.5,.03,.45,M(0xd8dce2),0,0,0,spat);const stem=rod(M(0x2a2a2a),.045,spat);stem.span(0,0,.2,.25,.45,.8);
    let sel=0,latch=0,sz=0,plated=0;
    return{group:g,IT,get sel(){return sel},prog:()=>IT.reduce((a,it)=>a+(it.out?1:(Math.min(1,it.c[0]/.75)+Math.min(1,it.c[1]/.75))/2),0)/3,
      k(){const it=IT[sel];if(!it||it.out||it.flip>0)return;
        if(it.c[0]>=.75&&it.c[1]>=.75){it.out=true;it.fly=.001;plated++;good(it.x,.7,it.z);say('완벽하게 익었어요!','g');return}
        const cur=it.c[it.down];it.flip=.4;it.down^=1;sndFlip();if(cur>=.75&&cur<=1.2){good(it.x,.8,it.z);say('치익! 노릇노릇','g')}else if(cur<.75)say('아직 덜 익었어요 — 나중에 다시 뒤집어요')},
      update(dt){const[ix]=axis();const d=Math.abs(ix)>.5?Math.sign(ix):0;if(d&&!latch){let n=sel;for(let k=0;k<3;k++){n=(n+d+3)%3;if(!IT[n].out)break}sel=n;tone(500,600,.06,'sine',.07)}latch=d;
        IT.forEach(it=>{if(it.out){if(it.fly<1){it.fly=Math.min(1,it.fly+dt*1.6);const t=it.fly;it.m.position.set(it.x+(2.6-it.x)*t,.3+Math.sin(t*Math.PI)*1.3,it.z+(-.4-it.z)*t);it.m.rotation.x=t*6.283}return}
          if(it.delay>0){it.delay-=dt;return}
          if(it.flip>0){it.flip-=dt}else it.c[it.down]+=dt*it.rate;
          if(it.c[it.down]>1.22&&!it.burn[it.down]){it.burn[it.down]=true;oops(cake?'팬케이크가 탔어요!':'고기가 탔어요!')}
          if(Math.random()<dt*(it.c[it.down]>1.05?14:3))puff(it.x+rnd(-.3,.3),.5,it.z+rnd(-.2,.2),it.c[it.down]>1.05?0x555555:0xffffff,rnd(.25,.45),it.c[it.down]>1.05?.5:.22,.7)});
        if(IT[sel].out){const n=IT.findIndex(i=>!i.out);if(n>=0)sel=n}
        sz-=dt;if(sz<=0&&plated<3){sz=.25;sndSizzle(.035)}
        if(IT.every(i=>i.out&&i.fly>=1))this.done=true},
      draw(t){IT.forEach(it=>{[0,1].forEach(s=>{const c=it.c[s];tmp.copy(raw).lerp(cooked,Math.min(1,c/.85));if(c>1.05)tmp.lerp(burnC,Math.min(1,(c-1.05)*3.5));it.mats[s].color.copy(tmp)});
          if(it.out){it.bar.visible=false;return}
          const k=it.flip>0?1-it.flip/.4:1;it.m.rotation.z=Math.PI*(it.down?1:0)+(it.flip>0?Math.PI*(k-1):0);it.m.position.y=.3+(it.flip>0?Math.sin(k*Math.PI)*.8:0);
          const v=it.c[it.down],f=clamp(v/1.3,0,1);it.fill.scale.x=Math.max(.01,.9*f);it.fill.position.x=-.45+.45*f;it.fill.material.color.setHex(v>1.2?0xff3a2a:v>=.75?0x4aff8a:0xffd447)});
        const it=IT[sel];spat.visible=!!it&&!it.out;if(spat.visible){const k=it.flip>0?Math.sin((1-it.flip/.4)*Math.PI):0;spat.position.set(it.x+.12,.24+k*.55,it.z+.42);spat.rotation.x=-k*.6;holdAt(it.x+.38,.72+k*.55,it.z+1.2)}else holdAt(1.6,.7,1.3);
        if(sayT<=0&&it){const v=it.c[it.down],o=it.c[it.down^1];if(it.c[0]>=.75&&it.c[1]>=.75){hint='양면 완성! K 로 건져요';hcls='g'}else if(v>=.75){hint=v>1.05?'🔥 타기 직전! 지금 K':'지금 K 로 뒤집어요!';hcls=v>1.05?'r':'g'}else{hint=STEP.grill.help+(o>=.75?' (뒷면은 완성)':'');hcls=''}}},
      cam:[0,3.7,3.2,0,.2,0]}}

  /* ================= 5) 담기 + 소스 ================= */
  function jobPlate(){const g=new THREE.Group();scene.add(g);const cake=di===2;newDish();g.add(dishG);dishG.position.set(0,.02,0);
    const mkSteak=()=>{const m=new THREE.Group();const b=CY(.36,.38,.2,M(0x7a3a1c),0,.1,0,m,16);b.scale.set(1.25,1,.85);[-.18,.05,.28].forEach(o=>BX(.045,.01,.46,M(0x3a1808),o,.205,0,m).rotation.y=.5);return m};
    const mkCake=(s)=>()=>{const m=new THREE.Group();CY(.42*s,.45*s,.2,M(0xe8b450),0,.1,0,m,28);CY(.38*s,.4*s,.02,M(0xc8842a),0,.21,0,m,28);return m};
    const mkAsp=()=>{const m=new THREE.Group();[-.07,0,.07].forEach((o,i)=>{const c=CY(.032,.04,.72,M(0x4a9a3a),o,.05,i*.01,m,8);c.rotation.x=Math.PI/2;SP(.05,.05,.09,M(0x2a6a2a),o,.05,-.36,m)});return m};
    const mkTom=()=>{const m=new THREE.Group();SP(.14,.13,.14,M(0xd8281a),0,.13,0,m);BX(.08,.02,.02,M(0x3a7a2a),0,.27,0,m);return m};
    const mkBerry=()=>{const m=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.14,.26,12),M(0xe0243a));c.rotation.x=Math.PI;c.position.y=.14;m.add(c);SP(.09,.03,.09,M(0x4a9a3a),0,.28,0,m);return m};
    const mkCream=()=>{const m=new THREE.Group();SP(.2,.1,.2,M(0xfffaf4),0,.07,0,m);SP(.13,.1,.13,M(0xfffaf4),0,.16,0,m);SP(.06,.09,.06,M(0xfffaf4),0,.25,0,m);return m};
    const L=cake?[[mkCake(1.15),0,.12,-.05,'팬케이크 1층'],[mkCake(1),0,.33,-.05,'팬케이크 2층'],[mkCake(.85),0,.54,-.05,'팬케이크 3층'],[mkCream,0,.76,-.05,'생크림'],[mkBerry,.58,.12,.3,'딸기'],[mkBerry,-.6,.12,.24,'딸기'],[mkBerry,.55,.12,-.45,'딸기']]
      :[[mkSteak,-.22,.12,.05,'스테이크'],[mkAsp,.45,.12,-.12,'아스파라거스'],[mkTom,.34,.12,.5,'토마토'],[mkTom,.66,.12,.34,'토마토'],[mkTom,-.3,.12,-.55,'토마토']];
    const sauceC=cake?0x7a3a10:0x3a140a;const path=[];for(let i=0;i<34;i++){const u=i/33;path.push(cake?[-.75+u*1.5,.62+Math.sin(u*Math.PI*3)*.1]:[-.8+u*1.25,.55+Math.sin(u*Math.PI*2)*.13-u*.06])}
    const dots=path.map(([x,z])=>{const d=SP(.028,.008,.028,MB(0xffa03a),x,.135,z,g);d.visible=false;return d});
    let idx=0,x=1.5,z=.4,held=null,ghost=null,phase='place',sq=null,off=0,filled=new Set(),falling=[],last=null;
    const bottle=new THREE.Group();g.add(bottle);CY(.13,.13,.4,M(cake?0x8a4a14:0x5a2010),0,.34,0,bottle);const tip=new THREE.Mesh(new THREE.ConeGeometry(.07,.2,10),M(0xf0f0f0));tip.rotation.x=Math.PI;tip.position.y=.04;bottle.add(tip);bottle.visible=false;
    function next(){if(idx<L.length){const[mk_,tx,ty,tz]=L[idx];held=mk_();g.add(held);ghost=mk_();ghost.traverse(o=>{if(o.isMesh)o.material=MB(0xffe04a,{transparent:true,opacity:.3,depthWrite:false})});ghost.position.set(tx,ty,tz);g.add(ghost);x=rnd(1.35,1.6)*(idx%2?-1:1);z=rnd(0,.6)}else{held=null;phase='sauce';x=-1.3;z=.6;bottle.visible=true;dots.forEach(d=>d.visible=true);say('이제 소스! K 를 누른 채 점선을 따라 그려요','g')}}
    next();
    return{group:g,L,path,filled,get x(){return x},get z(){return z},get idx(){return idx},get phase(){return phase},prog:()=>(idx+filled.size/path.length*2)/(L.length+2),
      k(){if(phase!=='place'||!held)return;const[,tx,ty,tz,nm]=L[idx],d=hyp(x-tx,z-tz);
        if(d>.3){if(hyp(x,z)>1.15){oops('접시 밖에 떨어뜨렸어요!')}else say(nm+' — 노란 그림자 위에 놓아요');sndDrop();return}
        const m=held;g.remove(m);dishG.add(m);falling.push({m,t:0,y0:.9,x0:x,z0:z,tx,ty,tz});g.remove(ghost);idx++;sndDrop();if(d<.14){good(tx,ty+.4,tz);say('예쁘게 올렸어요!','g')}next()},
      update(dt){const[ix,iz]=axis();const sp=phase==='sauce'?.85:1.5;x=clamp(x+ix*sp*dt,-1.75,1.75);z=clamp(z+iz*sp*dt,-1,1.05);
        falling.forEach(f=>{if(f.t>=1)return;f.t=Math.min(1,f.t+dt*4);f.m.position.set(f.x0+(f.tx-f.x0)*f.t,f.y0+(f.ty-f.y0)*f.t*f.t,f.z0+(f.tz-f.z0)*f.t)});
        if(phase==='sauce'&&kHeld){let near=9;path.forEach((p,i)=>{const d=hyp(x-p[0],z-p[1]);near=Math.min(near,d);if(d<.17&&!filled.has(i)){filled.add(i);dots[i].material=MB(sauceC);dots[i].scale.set(.075,.022,.075)}});
          if(near>.3){off+=dt;if(!last||hyp(x-last[0],z-last[1])>.09){last=[x,z];SP(rnd(.04,.08),.012,rnd(.04,.08),M(sauceC),x,.125,z,dishG)}if(off>.7){off=0;oops('소스가 엉뚱한 데 묻었어요')}}else off=Math.max(0,off-dt);
          if(Math.random()<dt*6)noise(.1,700,1,'lowpass',.05)}
        if(phase==='sauce'&&filled.size>=path.length*.9){path.forEach((p,i)=>{filled.add(i);dots[i].material=MB(sauceC);dots[i].scale.set(.075,.022,.075)});this.done=true}},
      draw(t){if(held){held.position.set(x,.85+Math.sin(t*4)*.03,z);holdAt(x+.3,1.15,z+.4);ghost.visible=true;const[,tx,,tz]=L[idx];ghost.traverse(o=>{if(o.isMesh)o.material.color.setHex(hyp(x-tx,z-tz)<.14?0x4aff8a:0xffe04a)})}
        else{bottle.position.set(x,kHeld?.2:.45,z);holdAt(x+.14,(kHeld?.2:.45)+.42,z+.1)}
        if(sayT<=0){if(phase==='place'){const[,tx,,tz,nm]=L[idx];const ok=hyp(x-tx,z-tz)<.3;hint=ok?'K 로 내려놓아요 — '+nm:'W A S D 로 '+nm+' 옮기기';hcls=ok?'g':''}else{hint='K 꾹 누른 채 점선을 따라가요';hcls=''}}},
      finish(){dots.forEach(d=>{if(d.visible){g.remove(d);dishG.add(d)}});g.remove(dishG)},
      cam:[0,4.0,2.8,0,.15,.05]}}

  const JOB={chop:jobChop,wok:jobWok,pour:jobPour,grill:jobGrill,plate:jobPlate};
  function beginStep(){if(job)scene.remove(job.group);const n=DISH[di].steps[si];kHeld=false;sayT=0;job=JOB[n]();job.n=n;state='play';shout(STEP[n].i+' '+STEP[n].n,1)}
  function endStep(){const j=job;sndStage();flashA=.3;if(j.finish)j.finish();state='clear';seqT=0;shout(STEP[j.n].n+' 완료!',1.1)}

  /* ================= 홀: 손님 ================= */
  const hallG=new THREE.Group();hall.add(hallG);
  {const h=hallG;BX(14,.1,10,M(0x5a3428),0,-1.85,0,h);BX(14,6,.2,M(0x6a2a3a),0,1,-2.8,h);for(let x=-6;x<=6;x+=1.2)BX(.06,6,.04,M(0x7a3a4a),x,1,-2.68,h);
    [[-2.7,0x1a2a4a],[2.7,0x1a2a4a]].forEach(([x,c])=>{BX(1.6,1.8,.06,M(0xc8a050),x,1.5,-2.66,h);BX(1.4,1.6,.07,M(c),x,1.5,-2.64,h);SP(.2,.2,.04,MB(0xfff2c0),x+.3,1.9,-2.58,h)});
    [-1.4,0,1.4].forEach(x=>{CY(.01,.01,1,M(0x222222),x,3,-1.2,h);CY(.12,.3,.24,M(0xc8a050),x,2.45,-1.2,h);SP(.1,.1,.1,MB(0xfff2c0),x,2.32,-1.2,h)});
    CY(1.5,1.5,.1,M(0xf8f4ec),0,-.55,.35,h,40);CY(1.52,1.62,.5,M(0xe8e0d0),0,-.84,.35,h,40);CY(.12,.12,.8,M(0x3a2418),0,-1.4,.35,h);
    CY(.02,.02,.28,M(0xf4f4f0),1.1,-.36,0,h);SP(.05,.08,.05,MB(0xffb030),1.1,-.17,0,h);CY(.09,.06,.22,M(0xa8d8ff,{transparent:true,opacity:.6}),-1.05,-.39,.5,h);BX(.05,.01,.5,M(0xd8dce2),.95,-.49,.75,h)}
  let guest=null,me2=null,hearts=[];
  me2=mk({male,age:Math.max(22,Math.min(50,SS.age||28)),skin:skinC,hair:look&&look.hair?look.hair:undefined,look,costume:'요리',noProp:true,outfit:{top:0xf8f8f8,bottom:0x2a2a30,jacket:null,tie:null}},2.7,hall);if(me2){me2.g.position.set(2.0,-1.8,-.5);me2.g.rotation.y=-.45;toque(me2)}
  function serve(){const D=DISH[di];if(guest){hall.remove(guest.g)}guest=mk({male:!!D.guest.male,age:D.guest.age,skin:0xf6d2b4,outfit:{top:D.guest.top,bottom:0x3a3a4a,jacket:null,tie:null}},2.7,hall);if(guest){guest.g.position.set(0,-1.55,-.95)}
    hearts.splice(0).forEach(m=>hall.remove(m));if(dishG.parent)dishG.parent.remove(dishG);hallG.add(dishG);dishG.position.set(0,-.5,.55);dishG.scale.setScalar(.68);
    state='serve';seqT=0;if(job){scene.remove(job.group);job=null}bubble.classList.remove('on');sndServe();shout(D.name+' 나갑니다!',1.5);stars[di]=dishMist===0?3:dishMist<=2?2:1}
  function nextDish(){if(di>=DISH.length-1){win();return}di++;si=0;dishMist=0;dishG=null;hallG.children.filter(c=>c.userData.dish).forEach(c=>hallG.remove(c));bubble.classList.remove('on');beginStep();talk('총주방장','다음 주문, '+DISH[di].name+'!',2.6)}

  /* ---- 입력 ---- */
  const MAP={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'};
  const kd=e=>{const m=MAP[e.code];if(m){keys[m]=1;e.preventDefault()}else if(e.code==='KeyK'||e.code==='Space'){e.preventDefault();if(!e.repeat)kdown()}else if(e.code==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}};
  const ku=e=>{const m=MAP[e.code];if(m)keys[m]=0;else if(e.code==='KeyK'||e.code==='Space')kup()};
  function kdown(){if(state==='play'){kHeld=true;job.k()}else if(state==='serve'&&seqT>1.8)seqT=99}
  function kup(){kHeld=false}
  const blur=()=>{kup();keys.w=keys.a=keys.s=keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});['pointerup','pointercancel','pointerleave'].forEach(n=>kb.addEventListener(n,kup));
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/46);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const rs=document.createElement('button');rs.className='rs';rs.textContent='↻ 처음부터 (R)';wrap.appendChild(rs);let rsT=0;
  function restartAsk(){if(state==='ready'||state==='win')return;if(performance.now()-rsT<2600){rsT=0;rs.textContent='↻ 처음부터 (R)';startGame();return}rsT=performance.now();rs.textContent='한 번 더!';setTimeout(()=>{rs.textContent='↻ 처음부터 (R)'},2600)}
  rs.onclick=()=>{restartAsk();rs.blur()};
  function overlay(html,btn,cb){const o=el('ov',html+`<button>${btn}</button>`);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '||e.code==='KeyK'){e.preventDefault();e.stopPropagation();if(!e.repeat)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}

  function startGame(){mist=0;dishMist=0;clock=0;end=null;stars=[];di=0;si=0;flashA=fadeDmg=shake=missCd=0;if(dishG&&dishG.parent)dishG.parent.remove(dishG);dishG=null;fx.splice(0).forEach(f=>f.sc.remove(f.m));bubble.classList.remove('on');beginStep();talk('총주방장','첫 주문, '+DISH[0].name+'! 재료부터 썰어!',3.5)}
  function win(){state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,dishes:DISH.length,stars:stars.reduce((a,b)=>a+b,0),time:Math.round(clock)}};bubble.classList.remove('on');
    overlay(`<h2>🔥 오늘 저녁 영업 끝!</h2><p>${f<=1?'홀에서 박수가 터졌다. 내일 예약은 이미 꽉 찼다!':'땀범벅이 됐지만 세 접시 모두 깨끗이 비워졌다.'}</p><ul>${DISH.map((d,i)=>'<li>'+d.name+' <b>'+'★'.repeat(stars[i]||1)+'☆'.repeat(3-(stars[i]||1))+'</b></li>').join('')}<li>등급 <b style="font-size:28px">${g}</b> · ${sc}점 · 실수 ${f}번</li></ul>`,'▶ 결과 받기',()=>{cleanup();resolve(end)})}

  /* ---- 갱신 ---- */
  function step(dt){
    flashA=Math.max(0,flashA-dt*1.6);fadeDmg=Math.max(0,fadeDmg-dt);shake=Math.max(0,shake-dt);missCd=Math.max(0,missCd-dt);sayT=Math.max(0,sayT-dt);
    if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}if(bubT>0){bubT-=dt;if(bubT<=0)bubble.classList.remove('on')}
    bgm(dt);
    if(state==='play'){clock+=dt;job.update(dt);if(job.done)endStep()}
    else if(state==='clear'){seqT+=dt;if(job&&job.n==='chop')job.update(dt);if(seqT>1.2){if(++si<DISH[di].steps.length)beginStep();else serve()}}
    else if(state==='serve'){const prev=seqT;seqT+=dt;const D=DISH[di];
      if(prev<1.5&&seqT>=1.5){talk(D.guest.n,D.say[3-stars[di]],5,stars[di]);tone(880,1320,.3,'sine',.12)}
      if(seqT>1.5&&stars[di]>1&&Math.random()<dt*5){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xff6a9a,transparent:true,depthWrite:false}));s.scale.setScalar(rnd(.14,.3));s.position.set(rnd(-.8,.8),rnd(.2,1),.1);hall.add(s);hearts.push(s)}
      hearts.forEach(s=>{s.position.y+=dt*.6;s.material.opacity=Math.max(0,1.6-s.position.y*.6)});
      if(seqT>6.2){dishG.userData.dish=1;hallG.remove(dishG);nextDish()}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;if(f.grow){f.m.scale.setScalar(f.sz*(1+(1-f.life)*1.6));f.m.material.opacity=f.op*Math.max(0,f.life)}else f.m.material.opacity=Math.max(0,f.life*1.8);if(f.life<=0){f.sc.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function draw(){const t=performance.now()/1000,asp=cam.aspect,tan=Math.tan(cam.fov*Math.PI/360);
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.15;sy=rnd(-1,1)*shake*.12}
    const inHall=state==='serve'||state==='win';
    if(inHall){const d=Math.max(5.6,(asp<.9?1.75:3.0)/(tan*asp));const e=Math.min(1,seqT/1.6);cam.position.set(Math.sin(seqT*.5)*.3,.9+d*.12,d*(1.12-e*.12));cam.lookAt(0,-.05,0);pose(guest,seqT>1.5?(stars[di]>1?'cheers':'idle'):'idle',t*3);pose(me2,seqT>1.5&&stars[di]>1?'clap':'idle',t);if(me2)me2.g.visible=asp>.9}
    else{const c=(job&&job.cam)||[0,3.6,3.2,0,.2,0],k=Math.max(1,2.05/(tan*asp*hyp(c[1]-c[4],c[2]-c[5])));cam.position.set(c[3]+(c[0]-c[3])*k+sx,c[4]+(c[1]-c[4])*k+sy,c[5]+(c[2]-c[5])*k);cam.lookAt(c[3],c[4],c[5]);
      if(job)job.draw(t);if(boss){pose(boss,state==='clear'?'clap':'idle',t*(state==='clear'?1.4:1));boss.g.visible=asp>.9}
      prog=job?job.prog():0}
    hand.visible=state==='play';
    let h=hint,c2=hcls;if(state==='clear'){h='좋아요!';c2='g'}if(inHall){h=DISH[di].guest.n+' 손님';c2=''}
    if(hintE.textContent!==h)hintE.textContent=h;hintE.className='hint '+c2;
    const steps=DISH[di].steps;const row='<span class="on">'+(di+1)+'/3 '+DISH[di].name+'</span>'+steps.map((n,i)=>'<span class="'+(i<si||inHall?'ok':i===si?'on':'')+'">'+STEP[n].i+' '+STEP[n].n+(i<si||inHall?' ✔':'')+'</span>').join('')+'<span>실수 '+mist+'</span>';
    if(rowE.innerHTML!==row)rowE.innerHTML=row;
    pgU.style.width=(inHall||state==='clear'?100:clamp(prog*100,0,100))+'%';
    flashE.style.opacity=Math.min(.75,flashA);dmg.style.opacity=Math.min(1,fadeDmg*1.5);
    renderer.render(inHall?hall:scene,cam)}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[요리사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__cookDbg={keys,joy,step,draw,kdown,kup,startGame,cleanup,get state(){return state},get di(){return di},get si(){return si},get job(){return job},get mist(){return mist},get stars(){return stars},get seqT(){return seqT}};
  startGame();state='ready';bubble.classList.remove('on');big.classList.remove('on');
  overlay(`<h2 class="howh">🔥 저녁 영업 전쟁</h2><p>손님 세 팀이 앉았다. 볶음밥, 스테이크, 수플레.<br>직접 썰고 볶고 구워 내라!</p><p>W A S D 손 움직이기 · K 썰기 / 돌리기 / 뒤집기 / 내놓기<br>태우거나 삐뚤면 별점이 깎인다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_cook={title:'요리사 게임',run};
})();
