/* ===== 💇 미용사 게임 — 눈앞의 손님 머리를 직접 자르고 · 물들이고 · 웨이브 넣기 (직업별 미니게임 · 미용사 3→4단계) =====
 * 손님 4명이 마을 캐릭터 그대로 의자에 앉는다. 머리카락 한 가닥씩이 실제로 잘려 바닥에 떨어지고, 색이 물들고, 컬이 말린다.
 * A D : 의자 돌리기   W S : 손에 든 도구 높이   K(꾹) : 가위질 / 염색 붓 / 고데기
 * 시간 제한 없음. 실수 = 점선보다 짧게 자름 · 얼굴에 염색약 · 머리카락 태움. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const TOL=.07,N1=44;
const CSS=`#mgHr{position:absolute;inset:0;background:#2a1c22;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgHr canvas.main{display:block;width:100%;height:100%}
#mgHr .hud{position:absolute;left:0;right:0;top:0;padding:max(8px,env(safe-area-inset-top)) 10px 0;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:6px}
#mgHr .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
#mgHr .row span{padding:4px 12px;border-radius:14px;background:#2a1020dd;border:2px solid #ff9ac655;font:800 14px 'Noto Sans KR',sans-serif;color:#fff0f6}
#mgHr .row span.on{border-color:#ffd447;color:#ffe27a}#mgHr .row span.ok{opacity:.55}
#mgHr .pg{width:min(340px,70vw);height:14px;border-radius:8px;background:#000a;border:2px solid #ffd6e6;overflow:hidden}#mgHr .pg u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e0488a,#ffc0d8);text-decoration:none}
#mgHr .hint{font:800 15px 'Noto Sans KR',sans-serif;background:#140a12cc;border-radius:14px;padding:5px 14px;text-align:center;max-width:92vw;border:2px solid transparent}
#mgHr .hint.g{background:#145a34dd;border-color:#6aff9a}#mgHr .hint.r{background:#7a1020dd;border-color:#ff7a7a}
#mgHr .bubble{position:absolute;left:50%;bottom:18%;transform:translateX(-50%);width:max-content;max-width:min(440px,88vw);background:#fff;color:#3a1a2a;border-radius:18px;padding:11px 18px;font:800 16px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 8px 26px #0006;pointer-events:none;word-break:keep-all;opacity:0;transition:opacity .25s}
#mgHr .bubble.top{bottom:31%}#mgHr .bubble.on{opacity:1}#mgHr .bubble b{display:block;font-size:12px;color:#d6336c;margin-bottom:2px}
@media (max-width:600px){#mgHr .hud{padding-top:44px}}
#mgHr .big{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:clamp(32px,8vw,58px);color:#ffe27a;text-shadow:0 0 22px #ff5a9a,0 4px 0 #7a1a3a;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgHr .big.on{opacity:1;transform:scale(1)}
#mgHr .pics{position:absolute;left:0;right:0;bottom:4%;display:flex;justify-content:center;gap:14px;pointer-events:none}
#mgHr .pics figure{margin:0;background:#fff;padding:6px 6px 4px;border-radius:6px;box-shadow:0 8px 24px #0008;transform:rotate(-4deg);animation:hrpop .4s both}
#mgHr .pics figure+figure{transform:rotate(4deg);animation-delay:.5s}
#mgHr .pics img{display:block;width:min(170px,36vw)}#mgHr .pics figcaption{font:800 13px 'Noto Sans KR';color:#3a1a2a;text-align:center}
@keyframes hrpop{from{opacity:0;translate:0 60px}}
#mgHr .fl{position:absolute;inset:0;background:#fff3f8;opacity:0;pointer-events:none}
#mgHr .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 110px 34px rgba(220,20,60,.85);opacity:0}
#mgHr .stick{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:126px;height:126px;border-radius:50%;background:#ffffff1f;border:2px solid #fff6;display:none}
#mgHr .stick i{position:absolute;left:38px;top:38px;width:50px;height:50px;border-radius:50%;background:#fff8}
#mgHr .kbtn{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(24px,env(safe-area-inset-bottom));width:94px;height:94px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:22px;text-align:center;background:#d6336cbb;border:3px solid #fff}
@media (pointer:coarse){#mgHr .stick{display:block}#mgHr .kbtn{display:flex}#mgHr .bubble{bottom:25%}#mgHr .bubble.top{bottom:47%}#mgHr .pics{bottom:24%}}
#mgHr .rs{position:absolute;left:10px;top:max(8px,env(safe-area-inset-top));z-index:5;padding:5px 10px;border-radius:12px;border:2px solid #fff8;background:#3a1028cc;color:#fff;font:700 12px 'Noto Sans KR',sans-serif;cursor:pointer}
#mgHr .ov{position:absolute;inset:0;z-index:8;background:rgba(30,10,22,.9);display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:22px 18px;box-sizing:border-box;overflow-y:auto;text-align:center;font-family:'Noto Sans KR',sans-serif;word-break:keep-all}
#mgHr .ov h2{margin:0;font:400 clamp(30px,8vw,44px) 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffc0d8}
#mgHr .ov p{margin:0;font-size:18px;font-weight:700;max-width:480px;line-height:1.6}
#mgHr .ov ul{list-style:none;margin:4px 0;padding:0;display:flex;flex-direction:column;gap:8px;max-width:480px;width:100%;text-align:left}
#mgHr .ov li{background:#4a1a34;border-left:4px solid #ff9ac6;border-radius:10px;padding:9px 13px;font-size:15.5px;font-weight:700;line-height:1.5}#mgHr .ov li b{color:#ffe27a}
#mgHr .ov button{font:800 20px 'Noto Sans KR',sans-serif;padding:13px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,#e0488a,#ffc0d8);color:#2a0a18;cursor:pointer}`;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* 목표 끝단 높이(머리 기준). θ=0 이 얼굴 앞. |θ|<.8 은 앞머리 */
const bang=(v)=>th=>v+Math.abs(th)*.02;
const CUST=[
 {n:'새내기 지우',male:0,age:20,top:0xf2d24a,hair:0x3a2418,cape:0x3a2a4a,job:['cut'],long:-.44,
  ask:'개강이라 확 바꾸고 싶어요! 눈 찌르는 앞머리 자르고, 턱선 단발로요.',ok:'와, 눈이 보여요! 완전 새내기다워요 💖',
  T:th=>Math.abs(th)<.8?.52:.02},
 {n:'과장 민호',male:1,age:37,top:0x3a6ad8,hair:0x1c1612,cape:0x22303a,job:['cut','dye'],long:-.16,dye:0x8a5a30,dyeName:'애쉬 브라운',
  ask:'승진 면접이 있어요. 단정하게 자르고, 색은 부드러운 갈색으로 부탁해요.',ok:'거울 속에 팀장이 있네요. 면접 붙겠어요!',
  T:th=>Math.abs(th)<.8?.55:Math.abs(th)<2.2?.34:.22},
 {n:'순자 할머니',male:0,age:68,top:0xb05ab0,hair:0xa8a4a0,cape:0x5a2a3a,job:['cut','wave'],long:-.3,
  ask:'동창회 간다우. 어깨에 안 닿게 다듬고, 뽀글뽀글 볶아 줘요!',ok:'아이고 곱다! 동창들 다 쓰러지겠네 🌸',
  T:th=>Math.abs(th)<.8?.54:.1-.06*Math.cos(th)},
 {n:'연습생 하늘',male:0,age:19,top:0x2ac8c8,hair:0x241a16,cape:0x1a1a26,job:['cut','dye','wave'],long:-.48,dye:0xf0569c,dyeName:'로즈 핑크',
  ask:'데뷔 무대예요. 층 살려서 자르고, 핑크에 굵은 웨이브! 평생 기억될 머리로요.',ok:'이거예요, 제가 꿈꾸던 머리! 데뷔하면 또 올게요 ✨',
  T:th=>Math.abs(th)<.8?.53:-.2+.24*Math.cos(th)}
];
const TOOL={cut:{n:'커트',i:'✂️',help:'A D 의자 돌리기 · W S 가위 높이 · K 꾹 = 싹둑싹둑'},dye:{n:'염색',i:'🎨',help:'K 꾹 누른 채 돌리고 오르내리며 전부 칠하기 · 얼굴은 조심'},wave:{n:'웨이브',i:'🔥',help:'K 꾹 = 고데기 · 컬이 말리면 옮기기 · 한곳에 오래 대면 타요'}};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgHrCss')){const s=document.createElement('style');s.id='mgHrCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgHr';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x3a2430);
  const cam=new THREE.PerspectiveCamera(40,1,.1,100);
  scene.add(new THREE.HemisphereLight(0xfff4ee,0x7a6070,.72));const sun=new THREE.DirectionalLight(0xfff0e0,.5);sun.position.set(-2,4,5);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||16),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndSnip=()=>{noise(.05,6200,2,'highpass',.25);tone(2600,1900,.05,'triangle',.08);tone(3100,2300,.04,'triangle',.06,.05)};
  const sndBrush=()=>noise(.16,1400,.8,'bandpass',.09,600);
  const sndHeat=()=>{noise(.2,3800,.6,'highpass',.07);noise(.2,500,1,'lowpass',.06)};
  const sndCurl=()=>tone(700,1400,.1,'sine',.05);
  const sndOops=()=>{tone(260,90,.35,'sawtooth',.16);noise(.2,900,1,'lowpass',.18)};
  const sndStage=()=>[784,988,1319].forEach((f,i)=>tone(f,f,.5,'sine',.12,i*.1));
  const sndHappy=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,f,.8,'triangle',.1,i*.11));noise(.5,6000,1,'highpass',.08)};
  const CH=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];let bgT=0,bgB=0;
  function bgm(dt){if(!AC||state==='ready')return;bgT-=dt;if(bgT<=0){bgT=.42;const ch=CH[Math.floor(bgB/8)%4];tone(ch[bgB%4]*2,ch[bgB%4]*2,.4,'triangle',.022);if(bgB%4===0)tone(ch[0]/2,ch[0]/2,.9,'sine',.06);if(bgB%2)noise(.03,8000,1,'highpass',.02);bgB++}}

  /* ---- 살롱 ---- */
  const FY=-1.75;   // 바닥
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
  const floorT=tex(256,256,(g)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#c8b0a4':'#efe2d8';g.fillRect(x*64,y*64,64,64)}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(5,5);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(20,20),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.y=FY;scene.add(floor);
  BX(16,8,.2,M(0x8a5a68),0,1.6,-3.2);for(let x=-7;x<=7;x+=.8)BX(.05,8,.03,M(0x9a6a78),x,1.6,-3.08);BX(16,1.5,.3,M(0x5a3a2a),0,FY+.75,-3.05);
  const gold=M(0xc8a050);BX(3.5,3.1,.1,gold,0,.55,-3.02);BX(3.2,2.8,.1,M(0xb8d0d8),0,.55,-2.98);[[-1,.55],[.2,.25],[.9,.18]].forEach(([x,w])=>{const m=BX(w,3.4,.01,MB(0xffffff,{transparent:true,opacity:.16}),x,.55,-2.92);m.rotation.z=-.5});
  const bulbs=[];for(let i=0;i<8;i++){bulbs.push(SP(.07,MB(0xfff1b8),-1.58+i*.45,2.02,-2.94),SP(.07,MB(0xfff1b8),-1.58+i*.45,-.92,-2.94))}for(let i=0;i<5;i++)bulbs.push(SP(.07,MB(0xfff1b8),-1.66,-.45+i*.5,-2.94),SP(.07,MB(0xfff1b8),1.66,-.45+i*.5,-2.94));
  /* 벽지 · 헤어스타일 포스터 */
  {const paper=tex(256,256,(g)=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,256,256);g.fillStyle='rgba(255,220,230,.16)';for(let y=0;y<5;y++)for(let x=0;x<5;x++){const X=x*56+(y%2)*28,Y=y*56;for(let k=0;k<4;k++){g.beginPath();g.ellipse(X+Math.cos(k*1.57)*9,Y+Math.sin(k*1.57)*9,8,4.5,k*1.57,0,7);g.fill()}g.beginPath();g.arc(X,Y,3,0,7);g.fill()}});paper.wrapS=paper.wrapT=THREE.RepeatWrapping;paper.repeat.set(7,3.5);
    const pw=new THREE.Mesh(new THREE.PlaneGeometry(16,6.4),new THREE.MeshBasicMaterial({map:paper,transparent:true,depthWrite:false}));pw.position.set(0,2.4,-3.06);scene.add(pw);
    const style=(bg,hair,k)=>tex(128,180,(g)=>{g.fillStyle='#c8a050';g.fillRect(0,0,128,180);g.fillStyle=bg;g.fillRect(8,8,112,164);g.fillStyle=hair;g.beginPath();g.arc(64,70,38,0,7);g.fill();if(k===0)g.fillRect(26,68,76,62);if(k===1){for(const x of[30,98])for(let y=76;y<130;y+=18){g.beginPath();g.arc(x,y,13,0,7);g.fill()}}g.fillStyle='#ffd8bc';g.beginPath();g.ellipse(64,80,24,29,0,0,7);g.fill();g.fillRect(54,100,20,22);g.fillStyle=hair;g.beginPath();g.ellipse(58,56,30,12,-.3,0,7);g.fill();g.fillStyle='#3a2a2a';g.fillRect(52,76,6,5);g.fillRect(70,76,6,5);g.fillStyle='#d8607a';g.fillRect(57,96,14,4);g.fillStyle='#fff';g.fillRect(24,140,80,24);g.fillStyle='#3a2430';g.font='bold 16px sans-serif';g.textAlign='center';g.fillText(['STRAIGHT','WAVE','SHORT'][k],64,157)});
    [[-2.08,.95,'#e8b0c0','#3a2420',0],[-2.08,0,'#b0d0e8','#8a4a2a',1],[2.08,.95,'#f0d8a0','#1a1418',2],[2.08,0,'#c8b8e8','#b8702a',1]].forEach(([x,y,bg,h,k])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.56,.79),new THREE.MeshBasicMaterial({map:style(bg,h,k)}));m.position.set(x,y,-2.9);scene.add(m)});
  }
  [-3.2,3.2].forEach(x=>{[.0,.9].forEach(y=>{BX(1.7,.07,.45,M(0x6b4630),x,y,-2.85);for(let i=0;i<5;i++){const c=[0xe05a8a,0x4aa0d8,0xf0c040,0x6ac08a,0xb070e0][(i+(y?2:0))%5],h=.28+(i%3)*.08;CY(.09,.1,h,M(c),x-.6+i*.3,y+.04+h/2,-2.85);CY(.04,.04,.08,M(0xf0f0f0),x-.6+i*.3,y+.08+h,-2.85)}});
    CY(.3,.22,.55,M(0xb87a5a),x*.82,FY+.28,-2.1);for(let i=0;i<10;i++)SP(.2,M(i%2?0x4a9a5a:0x3a8a4a),x*.82+rnd(-.25,.25),FY+.75+rnd(0,.6),-2.1+rnd(-.2,.2)).scale.y=1.3});

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  /* 나(미용사): 의자 옆에 서서 지켜본다 */
  let meP=person({male,age:Math.max(22,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'미용사',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(meP){const hb=new THREE.Box3().setFromObject(meP.g);meP.g.scale.multiplyScalar(2.5/Math.max(1.2,hb.max.y-hb.min.y));meP.g.position.set(-1.8,FY,-1.7);meP.g.rotation.y=.55;scene.add(meP.g)}
  const sleeve=(SS.outfit&&SS.outfit.top)||0x2a2a34,skinC=(look&&look.skin)||0xffdcc0;

  /* 손님 의자(돌아간다) */
  const chair=new THREE.Group();scene.add(chair);
  const leather=M(0x7a1f2b),chrome=M(0xd8dce2);CY(.6,.7,.12,chrome,0,FY+.06,0,chair,24);CY(.12,.12,.55,chrome,0,FY+.35,0,chair);BX(1.0,.2,.95,leather,0,FY+.7,0,chair);BX(1.0,.5,.2,leather,0,FY+.95,-.55,chair);[-1,1].forEach(s=>{BX(.14,.1,.8,M(0x333338),s*.6,FY+1.05,0,chair);BX(.14,.35,.12,chrome,s*.6,FY+.85,.25,chair)});
  const capeM=M(0x2b2b3a,{side:THREE.DoubleSide}),capeG=new THREE.Group();chair.add(capeG);
  {const dome=new THREE.Mesh(new THREE.SphereGeometry(1,28,14,0,Math.PI*2,0,Math.PI/2),capeM);dome.scale.set(.64,.42,.42);dome.position.y=-.62;capeG.add(dome);const c=new THREE.Mesh(new THREE.CylinderGeometry(.64,1.1,.95,28,1,true),capeM);c.position.y=-1.095;c.scale.z=.66;capeG.add(c);const col=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,8,24),M(0xf4f0ea));col.rotation.x=Math.PI/2;col.position.y=-.19;col.scale.y=.85;capeG.add(col);CY(.15,.16,.3,M(0xf6d2b4),0,-.09,0,capeG)}

  /* ---- 머리카락 ---- */
  const boxU=new THREE.BoxGeometry(1,1,1,1,1,1);boxU.translate(0,-.5,0);
  const waveG=new THREE.BoxGeometry(1,1,1,1,18,1);waveG.translate(0,-.5,0);{const p=waveG.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=Math.min(1,-y*3);p.setX(i,p.getX(i)*1.15+Math.sin(y*Math.PI*6)*.62*k);p.setZ(i,p.getZ(i)+Math.cos(y*Math.PI*6)*.7*k)}waveG.computeVertexNormals()}
  const sq=v=>Math.sign(v)*Math.sqrt(Math.abs(v));
  let hairG=null,locks=[],capHair=null,cust=null,npc=null;
  const smudges=[];
  function buildCustomer(i){const c=CUST[i];cust=c;
    if(npc){chair.remove(npc.g)}if(hairG)chair.remove(hairG);smudges.splice(0).forEach(m=>chair.remove(m));
    npc=person({male:!!c.male,age:c.age,skin:0xf6d2b4,outfit:{bald:true,top:c.top,bottom:0x3a3a4a}});
    if(npc){pose(npc,'sit',0);const keep=new Set();if(npc.head)npc.head.traverse(o=>keep.add(o));npc.g.traverse(o=>{if(o.isMesh&&!keep.has(o))o.visible=false});npc.g.updateMatrixWorld(true);const s=new THREE.Vector3();npc.head.getWorldScale(s);npc.g.scale.multiplyScalar(1/s.x);chair.rotation.y=0;chair.add(npc.g);chair.updateMatrixWorld(true);const v=new THREE.Vector3();npc.head.getWorldPosition(v);npc.g.position.sub(v)}
    else{npc={g:new THREE.Group()};chair.add(npc.g);BX(.7,.72,.64,M(0xf6d2b4),0,.36,0,npc.g)}
    capeM.color.setHex(c.cape);
    hairG=new THREE.Group();chair.add(hairG);locks=[];
    const hc=new THREE.Color(c.hair);
    for(let l=0;l<2;l++)for(let j=0;j<N1;j++){const th=wrapA((j+l*.5)/N1*Math.PI*2),front=Math.abs(th)<.8,a=l?.405:.375,b=l?.385:.355;
      const root=front?.72:.68,x=a*sq(Math.sin(th)),z=b*sq(Math.cos(th));
      const piv=new THREE.Group();piv.position.set(x,root,z);piv.rotation.y=Math.atan2(x/(a*a),z/(b*b));hairG.add(piv);
      const mat=M(hc.getHex());const m=new THREE.Mesh(boxU,mat);const w=rnd(.07,.085);piv.add(m);m.rotation.x=front?-.04:-.075-l*.02;m.rotation.z=rnd(-.03,.03);
      const T=c.T(th),bot=front?rnd(.14,.24):c.long+rnd(-.05,.06)+(l?0:.03);
      const k={th,front,root,T,bot:Math.min(bot,T-.02),m,mat,w,shade:rnd(.86,1.14),dye:0,heat:0,waved:false,burnt:false};m.scale.set(w,root-k.bot,.035);tint(k);locks.push(k)}
    const cg=new THREE.SphereGeometry(1,32,14,0,Math.PI*2,0,Math.PI/2);{const p=cg.attributes.position;for(let q=0;q<p.count;q++){const y=p.getY(q),h=Math.hypot(p.getX(q),p.getZ(q))||1e-6,sx=p.getX(q)/h,sz=p.getZ(q)/h;p.setX(q,sq(sx)*h*.425);p.setZ(q,sq(sz)*h*.405);p.setY(q,y*.2)}cg.computeVertexNormals()}
    capHair=new THREE.Mesh(cg,M(hc.getHex()));capHair.position.y=.665;hairG.add(capHair)}
  const _c=new THREE.Color(),_d=new THREE.Color();
  function tint(k){_c.setHex(cust.hair);if(k.dye>0){_d.setHex(cust.dye);_c.lerp(_d,Math.min(1,k.dye))}_c.multiplyScalar(k.shade);if(k.burnt)_c.setHex(0x1a1210);k.mat.color.copy(_c)}

  /* 점선 목표(구슬) · 도구 높이선 */
  const guide=new THREE.Group();scene.add(guide);
  const beads=[];const beadG=new THREE.SphereGeometry(.014,8,6);for(let i=0;i<72;i++){const m=new THREE.Mesh(beadG,MB(0xffe04a));guide.add(m);beads.push(m)}
  const lineM=MB(0xffffff,{transparent:true,opacity:.85,depthTest:false});const line=BX(1.15,.012,.012,lineM,0,0,.56);line.renderOrder=6;
  function placeBeads(){beads.forEach((m,i)=>{const th=wrapA(i/72*Math.PI*2),x=.45*sq(Math.sin(th)),z=.43*sq(Math.cos(th));m.userData={th,x,z,y:cust.T(th)};m.position.set(x,m.userData.y,z)})}

  /* ---- 손과 도구 ---- */
  const hand=new THREE.Group();scene.add(hand);
  const rod=(mt,r,par)=>{const m=CY(r,r,1,mt,0,0,0,par,10);const up=new THREE.Vector3(0,1,0),b=new THREE.Vector3();m.span=(x0,y0,z0,x1,y1,z1)=>{b.set(x1-x0,y1-y0,z1-z0);const L=b.length();m.scale.set(1,L,1);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);m.quaternion.setFromUnitVectors(up,b.normalize())};return m};
  rod(M(sleeve),.1,hand).span(.95,-.75,.55,.5,-.2,.12);SP(.105,M(skinC),.45,-.14,.08,hand);[[.36,-.07,.06],[.37,-.13,.11]].forEach(p=>SP(.048,M(skinC),p[0],p[1],p[2],hand));
  const tools={cut:new THREE.Group(),dye:new THREE.Group(),wave:new THREE.Group()};Object.values(tools).forEach(g=>hand.add(g));
  const blades=[];{const g=tools.cut,sv=M(0xe8ecf4),pk=M(0xe0407a);[1,-1].forEach(s=>{const b=new THREE.Group();b.position.set(.24,0,0);g.add(b);BX(.34,.028,.016,sv,-.17,0,s*.008,b);const rg=new THREE.Mesh(new THREE.TorusGeometry(.055,.018,8,18),pk);rg.position.set(.15,s*.04,0);b.add(rg);BX(.1,.022,.02,pk,.06,s*.02,0,b);blades.push({b,s})});SP(.022,M(0x88888e),.24,0,.02,g)}
  const brushTip=M(0xffffff);{const g=tools.dye;rod(M(0x2a2a30),.028,g).span(.4,-.1,.06,.16,-.01,.01);BX(.09,.11,.05,M(0xc8ccd4),.13,0,0,g);BX(.12,.15,.04,brushTip,.03,0,0,g)}
  const glowM=M(0x444448,{emissive:0x000000});{const g=tools.wave;rod(M(0x2a2a34),.05,g).span(.42,-.11,.07,.2,-.02,.01);CY(.055,.055,.34,glowM,.02,0,0,g).rotation.z=Math.PI/2;CY(.035,.035,.06,M(0x1a1a20),-.17,0,0,g).rotation.z=Math.PI/2}

  /* ---- 입자 ---- */
  const fx=[],cuts=[];
  const spk=(x,y,z,n,col,sp,g,sz)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(sz||.035,sz||.035,sz||.035),MB(Array.isArray(col)?col[i%col.length]:col,{transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||1),vy:rnd(.2,1.4),vz:rnd(-1,1)*(sp||1),life:rnd(.4,1),g:g==null?3:g})}};
  const wp=new THREE.Vector3();
  function dropHair(k,y0,y1){const m=new THREE.Mesh(boxU,k.mat.clone());k.m.getWorldPosition(wp);m.position.set(wp.x,y0,wp.z);m.scale.set(k.w,y0-y1,.03);scene.add(m);cuts.push({m,vy:rnd(-.2,.3),vx:rnd(-.3,.3),vz:rnd(-.1,.5),rz:rnd(-4,4),rx:rnd(-3,3),rest:false});
    while(cuts.length>260){const o=cuts.shift();scene.remove(o.m);o.m.material.dispose()}}
  const clearCuts=()=>cuts.splice(0).forEach(o=>{scene.remove(o.m);o.m.material.dispose()});

  /* ---- HUD ---- */
  const el=(cls,html)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html||'';wrap.appendChild(e);return e};
  const dmg=el('dmg'),flashE=el('fl'),hud=el('hud','<div class="row"></div><div class="pg"><u></u></div><div class="hint"></div>'),bubble=el('bubble'),big=el('big'),pics=el('pics'),stick=el('stick','<i></i>'),kb=el('kbtn','K');
  const rowE=hud.querySelector('.row'),pgU=hud.querySelector('.pg u'),hintE=hud.querySelector('.hint');
  let bigT=0,bubT=0;const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.3};
  const talk=(who,t,s)=>{bubble.classList.toggle('top',state==='reveal');bubble.innerHTML='<b></b>';bubble.firstChild.textContent=who;bubble.appendChild(document.createTextNode(t));bubble.classList.add('on');bubT=s||3.5};

  /* ---- 상태 ---- */
  let state='ready',idx=0,ji=0,mist=0,clock=0,ty=.3,yaw=0,kHeld=false,actT=0,missCd=0,seqT=0,flashA=0,fadeDmg=0,shake=0,end=null,overs=0,smears=0,burns=0,snips=0,snipA=0,prog=0,before='',happy=0;
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const jobK=()=>cust.job[ji];
  function oops(kind,txt){if(missCd>0)return;missCd=1.6;mist++;if(kind==='cut')overs++;else if(kind==='dye')smears++;else burns++;fadeDmg=.6;shake=.25;sndOops();talk(cust.n,txt+' (실수 +1)',2.2)}
  /* 화면 앞쪽을 향한 가닥들 */
  const facing=(k,w)=>Math.abs(wrapA(k.th+yaw))<w;
  const inSec=k=>k.front===(Math.abs(wrapA(-yaw))<.8);
  function act(dt){const j=jobK();
    if(j==='cut'){if(actT>0)return;actT=.09;let any=false;
      locks.forEach(k=>{if(!facing(k,.3)||!inSec(k)||k.bot>=ty-.004)return;let cutY=ty;if(Math.abs(ty-k.T)<TOL)cutY=k.T;if(k.bot>=cutY-.004||cutY>=k.root-.04)return;
        if(cutY>k.T+TOL)oops('cut',k.front?'앗, 앞머리가 너무 짧아졌어요!':'어어, 거기는 너무 짧아요!');
        dropHair(k,cutY,k.bot);k.bot=cutY;k.m.scale.y=k.root-cutY;any=true});
      if(any){snips++;snipA=.16;sndSnip();spk(rnd(-.15,.15),ty,.55,3,[0xffffff,0xffe27a],.6,2,.022)}}
    else if(j==='dye'){if(actT<=0){actT=.14;sndBrush()}
      const onFace=Math.abs(wrapA(yaw))<.42&&ty<.47&&ty>.08;
      if(onFace){oops('dye','으앗, 얼굴에 염색약!');if(smudges.length<8&&Math.random()<dt*8){const m=SP(.035,MB(cust.dye),0,0,0,chair);const c=Math.cos(yaw),s=Math.sin(yaw),lx=rnd(-.12,.12),lz=.345;m.position.set(lx*c-lz*s,ty+rnd(-.04,.04),lx*s+lz*c);m.scale.z=.3;m.rotation.y=-yaw;smudges.push(m)}}
      locks.forEach(k=>{if(k.dye>=1||!facing(k,.48)||ty<k.bot-.14||ty>k.root+.2)return;k.dye=Math.min(1,k.dye+dt*3.4);tint(k)});
      if(Math.random()<dt*14)spk(rnd(-.2,.2),ty,.52,1,[cust.dye],.4,4,.03)}
    else{if(actT<=0){actT=.18;sndHeat()}
      locks.forEach(k=>{if(k.burnt||!facing(k,.34)||ty<k.bot-.14||ty>k.root+.1)return;k.heat+=dt*(k.waved?1.1:2.2);
        if(!k.waved&&k.heat>=.95){k.waved=true;if(!k.front)k.m.geometry=waveG;sndCurl();if(Math.random()<.4){k.m.getWorldPosition(wp);spk(wp.x,ty,wp.z+.05,2,[0xffffff],.3,-.4,.03)}}
        if(k.waved&&k.heat>1.7&&Math.random()<dt*9){k.m.getWorldPosition(wp);spk(wp.x,ty,wp.z+.08,1,[0xbbbbbb],.2,-1.2,.05)}
        if(k.heat>2.7){k.burnt=true;tint(k);spk(0,ty,.55,10,[0x555555,0x222222],.6,-1,.06);oops('wave','타는 냄새 나요! 옮겨 주세요!')}})}}
  function progress(){const j=jobK();
    if(j==='cut'){const bad=locks.filter(k=>k.bot<k.T-.02).length;return{p:1-bad/need,done:bad<=Math.max(2,need*.03)}}
    if(j==='dye'){const n=locks.filter(k=>k.dye>=.95).length/locks.length;return{p:n/.94,done:n>=.94}}
    const n=locks.filter(k=>k.waved).length/locks.length;return{p:n/.93,done:n>=.93}}
  let need=1;
  function beginJob(){const j=jobK();need=Math.max(1,locks.filter(k=>k.bot<k.T-.02).length);prog=0;kHeld=false;actT=0;ty=j==='cut'?.2:.55;
    Object.entries(tools).forEach(([n,g])=>g.visible=n===j);brushTip.color.setHex(cust.dye||0xffffff);guide.visible=line.visible=true;placeBeads();guide.visible=j==='cut';hand.visible=true}
  function finishJob(){const j=jobK();
    if(j==='cut')locks.forEach(k=>{if(k.bot<k.T){dropHair(k,k.T,k.bot);k.bot=k.T;k.m.scale.y=k.root-k.T}});
    else if(j==='dye')locks.forEach(k=>{k.dye=1;tint(k)});
    else locks.forEach(k=>{k.waved=true;if(!k.front)k.m.geometry=waveG});
    if(j==='dye')capHair.material.color.setHex(cust.dye);
    kHeld=false;sndStage();flashA=.35;spk(0,.6,.5,30,[0xffd447,0xff9ac6,0xffffff],1.6,2,.045);
    if(ji<cust.job.length-1){ji++;shout(TOOL[j].n+' 완료!');talk(cust.n,jobK()==='dye'?'색은 '+cust.dyeName+'! 얼굴엔 안 묻게요~':'이제 웨이브 차례! 기대돼요.',3);beginJob()}
    else{state='reveal';seqT=0;happy=1;hand.visible=guide.visible=line.visible=false;bubble.classList.remove('on')}}
  function snapshot(){const y=chair.rotation.y,v=[hand.visible,guide.visible,line.visible,meP&&meP.g.visible];chair.rotation.y=0;hand.visible=guide.visible=line.visible=false;if(meP)meP.g.visible=false;
    const c2=new THREE.PerspectiveCamera(34,1,.1,50);c2.position.set(0,.3,3);c2.lookAt(0,.2,0);const sz=new THREE.Vector2();renderer.getSize(sz);renderer.setSize(220,220,false);renderer.render(scene,c2);const url=renderer.domElement.toDataURL('image/jpeg',.85);
    renderer.setSize(sz.x,sz.y,false);chair.rotation.y=y;hand.visible=v[0];guide.visible=v[1];line.visible=v[2];if(meP)meP.g.visible=v[3];return url}
  function beginCustomer(i){idx=i;ji=0;clearCuts();pics.innerHTML='';happy=0;buildCustomer(i);yaw=0;chair.rotation.y=0;before=snapshot();beginJob();state='play';
    shout('손님 '+(i+1)+' / 4',1.2);talk(cust.n,cust.ask,6)}

  /* ---- 입력 ---- */
  const kd=e=>{const c=e.code;const m={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'}[c];if(m){keys[m]=1;e.preventDefault()}else if(c==='KeyK'||c==='Space'){e.preventDefault();kdown()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}};
  const ku=e=>{const c=e.code;const m={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'}[c];if(m)keys[m]=0;else if(c==='KeyK'||c==='Space')kup()};
  function kdown(){if(state==='play')kHeld=true}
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

  function startGame(){mist=0;clock=0;overs=smears=burns=snips=0;end=null;flashA=fadeDmg=shake=0;missCd=0;fx.splice(0).forEach(f=>scene.remove(f.m));beginCustomer(0)}
  function win(){state='win';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,overcuts:overs,smears,burns,snips,customers:4,time:Math.round(clock)}};pics.innerHTML='';bubble.classList.remove('on');
    overlay(`<h2>💇 오늘 영업 끝!</h2><p>${f<=1?'네 손님 모두 거울을 보고 탄성을 질렀다. 예약이 석 달 치 밀렸다!':'아찔한 순간도 있었지만 네 손님 모두 웃으며 돌아갔다.'}</p><ul><li>너무 짧게 ${overs} · 얼굴에 염색약 ${smears} · 태움 ${burns}</li><li>등급 <b style="font-size:28px">${g}</b> · ${sc}점 · 실수 ${f}번</li></ul>`,'▶ 결과 받기',()=>{cleanup();resolve(end)})}

  /* ---- 갱신 ---- */
  function step(dt){
    flashA=Math.max(0,flashA-dt*1.6);fadeDmg=Math.max(0,fadeDmg-dt);shake=Math.max(0,shake-dt);missCd=Math.max(0,missCd-dt);actT=Math.max(0,actT-dt);snipA=Math.max(0,snipA-dt);
    if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}if(bubT>0){bubT-=dt;if(bubT<=0)bubble.classList.remove('on')}
    bgm(dt);
    if(state==='play'){clock+=dt;
      const ix=clamp(keys.d-keys.a+joy.x,-1,1),iz=clamp(keys.s-keys.w+joy.y,-1,1);
      yaw=wrapA(yaw+ix*1.9*dt);ty=clamp(ty-iz*.62*dt,-.5,.66);chair.rotation.y=yaw;
      locks.forEach(k=>{if(k.heat>0)k.heat=Math.max(0,k.heat-dt*.45)});
      if(kHeld)act(dt);
      const pr=progress();prog=pr.p;if(pr.done)finishJob()}
    else if(state==='reveal'){const prev=seqT;seqT+=dt;
      if(seqT<1.6){const k=seqT/1.6,e=k*k*(3-2*k);chair.rotation.y=yaw+(Math.PI*4-yaw)*e;if(Math.random()<dt*20)spk(rnd(-.9,.9),rnd(-.3,1),rnd(.2,.7),1,[0xffd447,0xff9ac6,0xffffff],.4,.6,.04)}
      else chair.rotation.y=Math.sin((seqT-1.6)*1.6)*.35;
      if(prev<1.6&&seqT>=1.6){chair.rotation.y=0;const after=snapshot();pics.innerHTML=`<figure><img src="${before}"><figcaption>BEFORE</figcaption></figure><figure><img src="${after}"><figcaption>AFTER ✨</figcaption></figure>`;sndHappy();flashA=.6;shout('짠! 💖',1.6);talk(cust.n,cust.ok,3.6);spk(0,1,.4,50,[0xffd447,0xff9ac6,0x8ad8ff,0xffffff],2.2,2,.05)}
      if(seqT>6){if(idx>=3)win();else{state='swap';seqT=0;pics.innerHTML='';bubble.classList.remove('on');clearCuts()}}}
    else if(state==='swap'){seqT+=dt;chair.position.x=seqT<.6?seqT*seqT*14:seqT<1.2?-Math.pow(1.2-seqT,2)*14:0;if(seqT>=.6&&seqT-dt<.6){chair.position.x=0;beginCustomer(idx+1);state='swap';hand.visible=guide.visible=line.visible=false;chair.position.x=-5}
      if(seqT>=1.2){chair.position.x=0;state='play';const j=jobK();hand.visible=line.visible=true;guide.visible=j==='cut'}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.8);if(f.life<=0){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();fx.splice(i,1)}}
    cuts.forEach(c=>{if(c.rest)return;c.vy-=3.2*dt;c.m.position.x+=c.vx*dt;c.m.position.y+=c.vy*dt;c.m.position.z+=c.vz*dt;c.m.rotation.z+=c.rz*dt;c.m.rotation.x+=c.rx*dt;if(c.m.position.y<FY+.04){c.m.position.y=FY+.02+Math.random()*.03;c.m.rotation.set(Math.PI/2,0,Math.random()*6);c.rest=true}})}
  function draw(){const t=performance.now()/1000,asp=cam.aspect,tan=Math.tan(cam.fov*Math.PI/360);
    const d=Math.max(.95/tan,.72/(tan*asp)),look_=state==='reveal'?.12:.08;
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.12;sy=rnd(-1,1)*shake*.1}
    cam.position.set(sx+(state==='reveal'?Math.sin(seqT*.8)*.35:0),look_+d*.17+sy,d);cam.lookAt(0,look_,0);
    if(meP){pose(meP,happy?'clap':'idle',t*(happy?1.4:1));meP.g.visible=asp>.9}
    if(npc&&npc.head){npc.head.rotation.z=happy&&seqT>1.6?Math.sin(seqT*5)*.06:0;hairG.rotation.z=0}
    const j=jobK(),err=j==='cut';
    hand.position.set(kHeld?Math.sin(t*(j==='wave'?5:22))*.025:0,ty,.5);
    const op=snipA>0?Math.abs(Math.sin(snipA*40))*.32:.3;blades.forEach(b=>b.b.rotation.z=b.s*(snipA>0?op:.2));
    glowM.emissive.setHex(kHeld&&j==='wave'?0x8a2a0a:0x000000);
    line.position.y=ty;
    let hint=TOOL[j].help,cls='';
    if(state==='play'){
      if(err){const front=locks.filter(k=>facing(k,.3)&&inSec(k));const long_=front.filter(k=>k.bot<k.T-.02);
        if(long_.length){const tg=Math.max(...long_.map(k=>k.T));if(ty>tg+TOL){hint='⚠ 점선보다 위! 자르면 너무 짧아져요 — S 로 내려요';cls='r'}else if(Math.abs(ty-tg)<TOL){hint='✂️ 딱 좋아요! K 꾹 누른 채 A D 로 돌려요';cls='g'}}
        else if(front.length){hint='이쪽은 완성! A D 로 다음 쪽을 보여 주세요'}
        lineM.color.setHex(cls==='r'?0xff4a4a:cls==='g'?0x4aff8a:0xffffff);
        beads.forEach(m=>{const u=m.userData,f=Math.cos(wrapA(u.th+yaw));m.visible=f>-.1})}
      else if(j==='dye'){lineM.color.setHex(cust.dye);if(Math.abs(wrapA(yaw))<.42&&ty<.47&&ty>.08){hint='⚠ 얼굴 앞이에요! 옆으로 돌리거나 W 로 올려요';cls='r'}}
      else{const h=locks.filter(k=>!k.burnt&&facing(k,.34)&&ty>=k.bot-.14).reduce((a,k)=>Math.max(a,k.heat),0);lineM.color.setHex(h>1.7?0xff4a4a:h>=1?0x4aff8a:0xffb03a);if(h>1.7){hint='🔥 뜨거워요! 얼른 옆으로 옮기세요';cls='r'}else if(kHeld&&h>=1){hint='컬 완성! 옆으로 옮겨요';cls='g'}}}
    if(state!=='play'){hint=state==='reveal'?cust.n+' 스타일 완성!':'다음 손님~';cls=''}
    if(hintE.textContent!==hint)hintE.textContent=hint;hintE.className='hint '+cls;
    const row='<span class="on">손님 '+(idx+1)+'/4</span>'+cust.job.map((n,i)=>'<span class="'+(i<ji||state==='reveal'?'ok':i===ji?'on':'')+'">'+TOOL[n].i+' '+TOOL[n].n+(i<ji||state==='reveal'?' ✔':'')+'</span>').join('')+'<span>실수 '+mist+'</span>';
    if(rowE.innerHTML!==row)rowE.innerHTML=row;
    pgU.style.width=(state==='reveal'?100:clamp(prog*100,0,100))+'%';
    bulbs.forEach((b,i)=>b.material.color.setHex(Math.sin(t*3+i*.7)>.6?0xffffff:0xfff1b8));
    flashE.style.opacity=Math.min(.75,flashA);dmg.style.opacity=Math.min(1,fadeDmg*1.5);
    renderer.render(scene,cam)}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[미용사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__hrDbg={keys,joy,step,draw,kdown,kup,startGame,cleanup,get state(){return state},get idx(){return idx},get job(){return jobK()},get locks(){return locks},get mist(){return mist},get ty(){return ty},set ty(v){ty=v},get yaw(){return yaw},set yaw(v){yaw=v},get prog(){return prog},TOL};
  startGame();state='ready';bubble.classList.remove('on');big.classList.remove('on');
  overlay(`<h2 class="howh">💇 예약 손님 넷</h2><p>오늘 손님은 네 명.<br>직접 자르고, 물들이고, 말아라!</p><p>A D 의자 돌리기 · W S 손 높이 · K 꾹 도구 쓰기<br>점선을 넘게 자르거나 얼굴에 묻히거나 태우면 실수.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_hair={title:'미용사 게임',run};
})();
