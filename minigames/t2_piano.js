/* ===== 🎹 피아니스트 게임 — 살아 움직이는 오선지: 악보 탈출 & 조표 전환 (직업별 미니게임 · 피아니스트 3→4단계) =====
 * 3D 횡스크롤 플랫포머. 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 양피지 악보 위를 달린다.
 * 조작: A D(← →) 이동 · Space(W) 점프(길게 누르면 높이 뜀) · S(↓) 줄 아래로 내려가기 · R 마지막 마디로 돌아가기 (폰: 조이스틱 + 점프 버튼)
 *   · 오선 5줄과 음표 머리는 아래에서 뛰어올라 통과하고 위에서 밟는 발판이다.
 *   · ♯ 를 먹으면 악보 전체 발판이 반 칸 위로, ♭ 는 반 칸 아래로, ♮ 는 원래대로 돌아간다. 쉼표 절벽의 좁은 틈은 발판 높이를 바꿔야 지나간다.
 *   · 스타카토(점 찍힌 음표)는 밟으면 튕겨 올라가며 사라지고, 이음줄(슬러)은 미끄러지듯 빠르게 흘러간다.
 * 악보 끝 겹세로줄(도돌이표)까지 완주하면 성공. 떨어지면 마지막 마디선에서 다시 시작한다. 시간 제한은 없다.
 * 점수: 성공 1000 + 실수가 적을수록 최대 +400 (속도 무관). 등급 S 실수 0~1 · A 2~3 · B 4~6 · C 7+ */
(function(){
const GRADES=[['S',1350],['A',1250],['B',1100],['C',0]];
const GAP=2.2,UNIT=1.1,END=250,PH_=1.35,MEAS=30;
const CSS=`#mgPia{position:absolute;inset:0;background:#d9c294;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#2a1a0e}
#mgPia canvas.main{display:block;width:100%;height:100%}
#mgPia .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPia .hud b{font-size:20px;white-space:nowrap}
#mgPia .hud .mid{text-align:center;font-size:17px}
#mgPia .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgPia .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgPia .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgPia .bar.f i{background:#7ed957}


#mgPia .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgPia .msg.on{opacity:1}
#mgPia .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgPia .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgPia .ov{--a:#c8902a;--b:#f4dc9a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPia .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPia .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPia .ov b{font-weight:800;color:#fff3b0}
#mgPia .ov .keys{font-size:15px;color:#ffe9a8}
#mgPia .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgPia .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPia .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPia .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPia .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgPia .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPia .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPia .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPia .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPia .ic ul.rl li.w{border-left-color:#ff5a48}
#mgPia .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPia .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgPia .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:piabt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes piabt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPia .ov{padding:20px 16px 44px}#mgPia .ic{gap:10px;padding:26px 22px 22px}#mgPia .ic h2{font-size:34px}#mgPia .ic p.lead{font-size:18px;line-height:1.4}#mgPia .ic ul.rl{gap:6px}#mgPia .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPia .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPia .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPia .ic h2{font-size:36px}#mgPia .ic ul.rl li{font-size:16px}}
#mgPia .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPia .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPia .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgPia .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgPia .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgPia .bar{height:5px;margin-top:2px}#mgPia .hud b{font-size:16px}}
@media (pointer:coarse){#mgPia .stick{display:block}#mgPia .btn{display:flex}}







#mgPia .hud{color:#2a1a0e;text-shadow:0 1px 0 rgba(255,240,200,.7)}
#mgPia .msg{color:#2a1a0e;text-shadow:0 2px 0 rgba(255,240,200,.8);font-size:27px}
#mgPia .vig{background:radial-gradient(circle at 50% 50%,rgba(0,0,0,0) 50%,rgba(60,32,10,.55) 100%)}
#mgPia .inkO{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 160px 60px rgba(14,8,4,.9);opacity:0}
#mgPia .prog{position:absolute;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);width:min(52vw,300px);pointer-events:none;background:rgba(240,224,180,.7);border:1px solid rgba(60,36,16,.5);border-radius:8px;padding:2px}
#mgPia .prog canvas{width:100%;height:auto;display:block}
#mgPia .keysig{position:absolute;left:50%;top:56px;transform:translateX(-50%);display:flex;gap:12px;font-size:30px;font-family:serif;pointer-events:none;color:rgba(40,24,10,.35);text-shadow:none}
#mgPia .keysig span{transition:all .2s}
#mgPia .keysig .on{color:#17100b;transform:scale(1.35);text-shadow:0 0 12px rgba(240,176,48,.9)}
#mgPia .keysig .on.f{text-shadow:0 0 12px rgba(90,168,240,.9)}#mgPia .keysig .on.n{text-shadow:0 0 12px rgba(138,216,112,.9)}
#mgPia .ov{background:rgba(6,4,2,.94)}
#mgPia .ic{background:rgba(12,8,5,.96);border-color:var(--a)}
#mgPia .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgPia .ic ul.rl li{background:#2a1c10;border-color:rgba(255,220,150,.45);color:#fff;font-size:21px;font-weight:700;line-height:1.5;text-shadow:none}
#mgPia .ic ul.rl li b{color:#ffe27a}
#mgPia .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgPia .ic p.lead{font-size:20px}#mgPia .ic ul.rl li{font-size:17.5px;padding:8px 12px}}
@media (max-width:480px){#mgPia .ic ul.rl li{font-size:17px}}
#mgPia .hintb{font-size:19px;font-weight:700;background:rgba(20,12,5,.92);color:#fff;position:absolute;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:min(86vw,560px);text-align:center;padding:8px 16px;border-radius:18px;background:rgba(30,18,8,.78);border:1px solid rgba(240,200,120,.5);color:#fff0c8;font-size:16px;opacity:0;transition:opacity .3s;pointer-events:none}
#mgPia .btn.k{background:rgba(200,144,42,.4);border-color:#e8b04a}
@media (max-height:620px){#mgPia .keysig{top:44px;font-size:24px}#mgPia .hud b{font-size:16px}}
`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
/* 음악 기호를 캔버스 경로로 직접 그린다 (글꼴에 없는 글자 대비) */
function drawAcc(g,type,x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=col;g.fillStyle=col;g.lineCap='round';g.lineJoin='round';
  if(type==='#'){g.lineWidth=.07;g.beginPath();g.moveTo(-.2,-.9);g.lineTo(-.2,.9);g.moveTo(.2,-.8);g.lineTo(.2,1);g.stroke();g.lineWidth=.2;g.beginPath();g.moveTo(-.5,.18);g.lineTo(.5,-.18);g.moveTo(-.5,.62);g.lineTo(.5,.26);g.stroke()}
  else if(type==='b'){g.lineWidth=.08;g.beginPath();g.moveTo(-.25,-1.1);g.lineTo(-.25,.7);g.stroke();g.lineWidth=.1;g.beginPath();g.moveTo(-.25,.7);g.bezierCurveTo(.45,.3,.6,-.3,-.25,-.1);g.stroke()}
  else{g.lineWidth=.07;g.beginPath();g.moveTo(-.2,-.9);g.lineTo(-.2,.35);g.moveTo(.2,-.35);g.lineTo(.2,.9);g.stroke();g.lineWidth=.16;g.beginPath();g.moveTo(-.2,-.2);g.lineTo(.2,-.45);g.moveTo(-.2,.45);g.lineTo(.2,.2);g.stroke()}
  g.restore()}
function accTex(type,bg,fg){return canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,6,64,64,62);gr.addColorStop(0,bg+'ee');gr.addColorStop(1,bg+'00');g.fillStyle=gr;g.fillRect(0,0,w,h);drawAcc(g,type,64,64,46,fg)})}
function clefTex(){return canvasTex(256,512,(g,w,h)=>{g.strokeStyle='#1b130d';g.fillStyle='#1b130d';g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(130,40);g.bezierCurveTo(170,100,170,170,128,210);g.bezierCurveTo(80,255,60,330,110,366);g.bezierCurveTo(170,400,200,330,160,300);g.bezierCurveTo(124,274,84,306,96,350);g.stroke();
  g.lineWidth=13;g.beginPath();g.moveTo(130,60);g.bezierCurveTo(100,20,90,60,112,110);g.bezierCurveTo(124,150,140,180,150,230);g.bezierCurveTo(165,310,168,400,160,452);g.bezierCurveTo(152,486,110,486,98,462);g.stroke();
  g.beginPath();g.ellipse(112,456,18,15,0,0,7);g.fill()})}
function parchTex(){return canvasTex(512,512,(g,w,h)=>{g.fillStyle='#e8d6a8';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.fillStyle=`rgba(${Math.random()<.5?'120,84,40':'255,240,200'},${Math.random()*.06})`;g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,2+Math.random()*26,2+Math.random()*18,Math.random()*3,0,7);g.fill()}
  for(let i=0;i<8;i++){const x=Math.random()*w,y=Math.random()*h,gr=g.createRadialGradient(x,y,2,x,y,50+Math.random()*50);gr.addColorStop(0,'rgba(120,76,30,.22)');gr.addColorStop(1,'rgba(120,76,30,0)');g.fillStyle=gr;g.fillRect(x-110,y-110,220,220)}
  for(let i=0;i<30;i++){g.strokeStyle=`rgba(100,70,30,${Math.random()*.07})`;g.lineWidth=1;g.beginPath();const y=Math.random()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+10,w*.6,y-10,w,y+3);g.stroke()}},1,1)}
function inkTex(w,h,txt){return canvasTex(w,h,(g)=>{g.fillStyle='#17100b';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(80,60,40,${Math.random()*.1})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*24,1+Math.random()*3)}})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPiaCss')){const s=document.createElement('style');s.id='mgPiaCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPia';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xd9c294);scene.fog=new THREE.Fog(0xd9c294,40,90);
  const cam=new THREE.PerspectiveCamera(38,1,.1,150);
  scene.add(new THREE.HemisphereLight(0xfff0d0,0x8a6a40,1.05));
  const sun=new THREE.DirectionalLight(0xffe8b8,.7);sun.position.set(-8,16,14);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const INK=0x17100b;
  /* 소리: 피아노 음색 (해머 + 배음 감쇠) */
  let AC=null,master=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.9;master.connect(AC.destination)}catch(e){}}return AC};
  const mf=m=>440*Math.pow(2,(m-69)/12);
  function piano(midi,vol,dur,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),f=mf(midi),d=dur||1.1;
    const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(vol*.35,t+.12);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.connect(master);
    [[1,'triangle',1],[2,'sine',.35],[3,'sine',.12],[4,'sine',.05]].forEach(([m,ty,gv])=>{const o=a.createOscillator(),og=a.createGain();o.type=ty;o.frequency.value=f*m;og.gain.value=gv;o.connect(og);og.connect(g);o.start(t);o.stop(t+d+.05)});
    const n=a.createBufferSource(),nb=a.createBuffer(1,a.sampleRate*.03,a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=(Math.random()*2-1)*(1-i/nd.length);n.buffer=nb;const ng=a.createGain();ng.gain.value=vol*.5;n.connect(ng);ng.connect(master);n.start(t)}
  const POSM=[64,65,67,69,71,72,74,76,77];/* E4 F4 G4 A4 B4 C5 D5 E5 F5 */
  const pm=(pos)=>POSM[clamp(Math.round(pos),0,8)]+shift;
  const sndLand=(pos)=>piano(pm(pos),.2,.9),sndStac=(pos)=>{piano(pm(pos)+12,.2,.35);piano(pm(pos)+19,.12,.3,.05)},
    sndSharp=()=>{[0,2,4,7,9,12].forEach((k,i)=>piano(64+k+1,.15,.6,i*.06))},sndFlat=()=>{[12,9,7,4,2,0].forEach((k,i)=>piano(64+k-1,.15,.6,i*.06))},sndNat=()=>{[0,4,7,12].forEach((k,i)=>piano(60+k,.15,.7,i*.07))},
    sndJump=()=>piano(pm(P.pos||2)+7,.07,.25),sndFall=()=>{piano(40,.25,.8);piano(41,.2,.8)},sndBar=()=>{piano(60,.1,1.2);piano(67,.1,1.2,.03)},
    sndWin=()=>{[[60,64,67,72],[62,65,69,74],[64,67,71,76],[67,72,76,79]].forEach((ch,i)=>ch.forEach(m=>piano(m,.14,1.8,i*.28)))};

  /* ---- 악보 데이터 ---- */
  const LINEY=[0,2.2,4.4,6.6,8.8];
  const GAPS=[[28.5,33.5],[49,55],[84,88.5],[140,144.5],[156,170],[176,180],[211,215.5]];
  const NOTES=[[12,3,'q'],[16,5,'q'],[20,7,'q'],[35,4,'e'],[38,5,'e'],[40.5,5,'q'],[50.5,3,'q'],[53.5,3,'q'],
    [66,3,'q'],[69,5,'q'],[72,7,'q'],[95,3,'s'],[126,4,'q'],[129,2,'q'],[159,4,'s'],[163,5,'s'],[167,4,'s'],
    [186,3,'q'],[189,5,'q'],[192,7,'q'],[226,3,'s'],[230,5,'s'],[234,6,'s'],[238,7,'q']];
  const SLURS=[[98,116,8,2,2.2],[242,247.5,6,7,1.2]];
  const WALLS=[[25,26.1,-5,4.0,'r'],[43,44.1,-5,7.0,'r'],[75,76.4,-5,9.9,'g#'],[75,76.4,11.55,22,'g#'],[118,119.1,-5,5.0,'r'],[148,149.1,-5,4.2,'r'],[27,34.5,4.2,22,'r'],[80,92,4.2,22,'r'],[139,146,4.2,22,'r'],[173,182.5,4.2,22,'r'],[209,218,4.2,22,'r'],[221,222.1,-5,5.0,'r'],[135,136.4,-5,-1.1,'gb'],[135,136.4,.55,22,'gb'],
    [195,196.4,-5,9.9,'g#'],[195,196.4,11.55,22,'g#'],[207,208.4,-5,-1.1,'gb'],[207,208.4,.55,22,'gb']];
  const PICKS=[[64,5,'#'],[124,5,'b'],[152,2,'n'],[184,4,'#'],[199,8,'b'],[218,2,'n']];
  const HINTS=[[10,'→ 달리기  ·  Space 점프  ·  음표 머리를 밟고 높은 줄로'],[22,'쉼표 벽은 점프로 넘는다'],[61,'♯ 를 먹으면 악보가 반 칸 위로!'],[73,'♯ 상태: 맨 윗줄이 틈과 같은 높이'],[93,'점 찍힌 음표(스타카토)는 튕겨 올라간다'],[100,'이음줄은 미끄러지듯 흘러간다'],[121,'♭ 를 먹으면 반 칸 아래로 — 맨 아랫줄로 (S: 줄 통과)'],[150,'♮ 는 원래 높이로'],[156,'줄이 끊긴 구간 — 스타카토로 건너라'],[182,'♯ → 틈 통과 → ♭ → 다음 틈'],[220,'마지막 마디 — 도돌이표까지!']];
  const plats=[];
  const yLine=i=>LINEY[i];
  /* 오선 (틈을 뺀 구간으로 나눈다) */
  {let segs=[[0,END+4]];for(const g of GAPS){const nx=[];for(const s of segs){if(g[1]<=s[0]||g[0]>=s[1]){nx.push(s);continue}if(g[0]>s[0])nx.push([s[0],g[0]]);if(g[1]<s[1])nx.push([g[1],s[1]])}segs=nx}
   for(let i=0;i<5;i++)for(const s of segs)plats.push({type:'line',x0:s[0],x1:s[1],y:yLine(i)+.07,pos:i*2,sh:true})}
  for(const n of NOTES)plats.push({type:n[2]==='s'?'stac':'note',x0:n[0]-.8,x1:n[0]+.8,y:n[1]*UNIT+.4,pos:n[1],sh:true,alive:true,t:0,nx:n[0],kind:n[2]});
  for(const s of SLURS){const yA=s[2]*UNIT,yB=s[3]*UNIT;plats.push({type:'slur',x0:s[0],x1:s[1],pos:(s[2]+s[3])/2,sh:true,f:x=>{const u=clamp((x-s[0])/(s[1]-s[0]),0,1);return yA+(yB-yA)*u+s[4]*Math.sin(Math.PI*u)+.1},dir:Math.sign(s[1]-s[0]),y0:yA,y1:yB,arc:s[4]})}
  /* ---- 장면 ---- */
  const bg=new THREE.Mesh(new THREE.PlaneGeometry(400,80),new THREE.MeshLambertMaterial({map:parchTex()}));bg.material.map.repeat.set(30,6);bg.position.set(END/2,4,-4);scene.add(bg);
  const stGroup=new THREE.Group();scene.add(stGroup);/* 오선지와 함께 움직이는 것 */
  const lineMat=M(INK);
  for(const p of plats)if(p.type==='line'){BX(p.x1-p.x0,.14,1.4,lineMat,(p.x0+p.x1)/2,p.y-.07,0,stGroup)}
  /* 마디선 · 겹세로줄 */
  for(let k=1;k<=8;k++){const x=k*MEAS;if(k<8){BX(.14,8.94,1.4,lineMat,x,4.4,0,stGroup)}}
  BX(.14,8.94,1.4,lineMat,END-1.2,4.4,0,stGroup);BX(.6,8.94,1.4,lineMat,END,4.4,0,stGroup);
  for(const yy of [3.3,5.5]){const m=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),M(INK));m.position.set(END-2.2,yy,.2);stGroup.add(m)}
  /* 음자리표 · 박자표 */
  const clef=new THREE.Mesh(new THREE.PlaneGeometry(4.2,8.4),new THREE.MeshBasicMaterial({map:clefTex(),transparent:true}));clef.position.set(3.6,4.4,.2);stGroup.add(clef);
  for(const [ny,t] of [[6.6,'4'],[2.2,'4']]){const tx=canvasTex(64,96,(g)=>{g.font='bold 80px serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1b130d';g.fillText(t,32,52)});const m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.5),new THREE.MeshBasicMaterial({map:tx,transparent:true}));m.position.set(8,ny,.2);stGroup.add(m)}
  /* 음표 */
  const headG=new THREE.SphereGeometry(.5,14,10),noteMeshes=[];
  for(const p of plats)if(p.type==='note'||p.type==='stac'){const g=new THREE.Group();g.position.set(p.nx,p.pos*UNIT,.1);stGroup.add(g);const h=new THREE.Mesh(headG,M(INK));h.scale.set(1.35,.9,.9);h.rotation.z=.35;g.add(h);
    const up=p.pos<5;BX(.09,2.6,.09,M(INK),up?.62:-.62,up?1.3:-1.3,0,g);
    if(p.kind==='e'){const fl=BX(.9,.18,.09,M(INK),up?.98:-.22,up?2.5:-2.5,0,g);fl.rotation.z=up?-.5:.5}
    if(p.type==='stac'){const dot=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),M(0xb02a1a));dot.position.set(0,up?-1.0:1.0,0);g.add(dot);const ring=new THREE.Mesh(new THREE.RingGeometry(.62,.76,24),MB(0xd8402a,{transparent:true,opacity:.7,side:THREE.DoubleSide}));ring.position.set(0,0,.3);g.add(ring);p.ring=ring}
    p.g=g;noteMeshes.push(p)}
  for(const [x,pos,type] of [[33,4,'q'],[47,6,'q'],[110,5,'q']])if(0){}
  /* 이음줄 */
  for(const p of plats)if(p.type==='slur'){const pts=[];for(let i=0;i<=24;i++){const x=p.x0+(p.x1-p.x0)*i/24;pts.push(new THREE.Vector3(x,p.f(x)-.1,.1))}const c=new THREE.CatmullRomCurve3(pts);
    const tb=new THREE.Mesh(new THREE.TubeGeometry(c,48,.11,6,false),M(INK));stGroup.add(tb);const gl=new THREE.Mesh(new THREE.TubeGeometry(c,48,.3,6,false),MB(0xf0c860,{transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));stGroup.add(gl);p.glow=gl;
    for(let i=1;i<6;i++){const x=p.x0+(p.x1-p.x0)*i/6;const ar=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,3),MB(0xf0c860));ar.position.set(x,p.f(x)+.5,.1);ar.rotation.z=-Math.PI/2*p.dir;stGroup.add(ar)}}
  /* 조표 아이템 */
  const picks=PICKS.map(([x,pos,type])=>{const col=type==='#'?'#f0b030':type==='b'?'#5aa8f0':'#8ad870';const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:accTex(type,col,'#17100b'),transparent:true}));sp.scale.set(2.6,2.6,1);sp.position.set(x,pos*UNIT+1.5,.4);stGroup.add(sp);return{x,type,sp,y:pos*UNIT+1.5,ph:Math.random()*6}});
  /* 쉼표 벽 (움직이지 않는다) */
  const wallG=new THREE.Group();scene.add(wallG);const inkTx=inkTex(64,64);
  for(const w of WALLS){const W=w[1]-w[0],H=w[3]-w[2];const mt=new THREE.MeshLambertMaterial({map:inkTx.clone(),color:w[4]==='r'?0x2a2018:w[4]==='g#'?0x2a1c10:0x10202a});mt.map.needsUpdate=true;mt.map.repeat.set(W,H/2);const m=BX(W,H,1.6,mt,(w[0]+w[1])/2,(w[2]+w[3])/2,0,wallG);
    BX(W+.25,.18,1.7,M(0x0a0604),(w[0]+w[1])/2,w[3]-.05,0,wallG);BX(W+.25,.18,1.7,M(0x0a0604),(w[0]+w[1])/2,w[2]+.05,0,wallG);
    if(w[4]==='r'){const zz=new THREE.Group();zz.position.set((w[0]+w[1])/2,w[3]-1.2,.85);wallG.add(zz);for(let i=0;i<3;i++){const b=BX(.7,.14,.05,MB(0xe8d6a8),0,-i*.45,0,zz);b.rotation.z=(i%2?-1:1)*.5}}}
  /* 틈 표시 (황금빛 테두리) */
  const gates=[[75,76.4,9.9,11.55,'#'],[135,136.4,-1.1,.55,'b'],[195,196.4,9.9,11.55,'#'],[207,208.4,-1.1,.55,'b']];
  const gateG=gates.map(g=>{const col=g[4]==='#'?0xf0b030:0x5aa8f0;const m=new THREE.Mesh(new THREE.BoxGeometry(g[1]-g[0]+.3,g[3]-g[2],.4),MB(col,{transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set((g[0]+g[1])/2,(g[2]+g[3])/2,.85);scene.add(m);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:accTex(g[4],g[4]==='#'?'#f0b030':'#5aa8f0','#17100b'),transparent:true}));sp.scale.set(1.8,1.8,1);sp.position.set((g[0]+g[1])/2,g[3]+1.4,1);scene.add(sp);return{m,sp,g}});
  /* 도돌이표 빛 */
  const endGlow=new THREE.Mesh(new THREE.PlaneGeometry(9,16),new THREE.MeshBasicMaterial({color:0xffe090,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));endGlow.position.set(END-1,4.4,1.2);scene.add(endGlow);
  const endLight=new THREE.PointLight(0xffd070,1.4,16,1.6);endLight.position.set(END-2,5,4);scene.add(endLight);
  /* 배경 장식: 떠다니는 음표와 잉크 얼룩 */
  const floaters=[];const symTx=['♪','♫','♩','♬'].map(s=>canvasTex(96,96,(g)=>{g.font='bold 80px serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(60,36,16,.9)';g.fillText(s,48,52)}));
  for(let i=0;i<46;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:symTx[i%4],transparent:true,opacity:rnd(.1,.22),depthWrite:false}));const s=rnd(1.2,3);sp.scale.set(s,s,1);sp.position.set(rnd(-5,END+8),rnd(-3,14),rnd(-3.5,-2));scene.add(sp);floaters.push({sp,ph:Math.random()*9,y0:sp.position.y})}
  for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(rnd(.5,2),14),MB(0x3a2412,{transparent:true,opacity:rnd(.06,.14)}));m.position.set(rnd(-5,END+8),rnd(-4,14),-3.9);scene.add(m)}
  /* 건반 느낌의 하단 장식 */
  for(let k=0;k<END/1.8+6;k++){BX(1.7,.08,.8,MB(0xf0e4c4),k*1.8,-6.6,-1)}

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(24,Math.min(36,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'피아니스트',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x1a1a2a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHm=Math.max(1.6,hb.max.y-hb.min.y),sc0=1.55/PHm;me.g.scale.multiplyScalar(sc0);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  /* 나비넥타이 */
  {const bt=new THREE.Group();bt.position.set(0,1.08,.12);me.g.add(bt);bt.visible=!me.costume;bt.scale.setScalar(1/sc0*.9);BX(.16,.08,.06,M(0x15101a),-.1,0,0,bt);BX(.16,.08,.06,M(0x15101a),.1,0,0,bt);BX(.06,.06,.06,M(0xb02a2a),0,0,0,bt)}

  /* ---- 입력 ---- */
  const keys={l:0,r:0,u:0,d:0,j:0};let jHeld=false,jBuf=0;
  const kmap={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',Space:'j'};
  const kd=e=>{if(kmap[e.code]){const k=kmap[e.code];if(!keys[k]&&(k==='j'||k==='u')){jBuf=.14}keys[k]=1;if(k==='u')keys.j2=1;e.preventDefault()}else if(e.code==='KeyR'&&!e.repeat){e.preventDefault();respawn(true)}};
  const ku=e=>{if(kmap[e.code]){keys[kmap[e.code]]=0;e.preventDefault()}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const joy={x:0,y:0};
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const jb=document.createElement('div');jb.className='btn k';jb.innerHTML='⤒<br>점프';
  wrap.append(stick,jb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  jb.addEventListener('pointerdown',e=>{e.preventDefault();keys.j=1;jBuf=.14});jb.addEventListener('pointerup',()=>keys.j=0);jb.addEventListener('pointercancel',()=>keys.j=0);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const inkO=document.createElement('div');inkO.className='inkO';wrap.appendChild(inkO);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const prog=document.createElement('div');prog.className='prog';prog.innerHTML='<canvas width="300" height="40"></canvas>';wrap.appendChild(prog);const pg=prog.firstChild.getContext('2d');
  const keyE=document.createElement('div');keyE.className='keysig';wrap.appendChild(keyE);
  const hint=document.createElement('div');hint.className='hintb';wrap.appendChild(hint);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?58:38;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  let shift=0,off=0,offV=0,state='ready',clock=0,end=null,mistakes=0,cpIdx=0,cpShift=0,shake=0;
  const P={x:6,y:LINEY[1]+.07,vx:0,vy:0,face:1,ground:null,coyote:0,ign:null,ignT:0,pos:2,ft:0,moving:false,onSlur:false,sqz:0};
  const fx=[];
  const dropG=new THREE.SphereGeometry(.14,6,5);
  function ink(x,y,n,sp){for(let i=0;i<n;i++){const m=new THREE.Mesh(dropG,MB(INK,{transparent:true}));m.scale.setScalar(rnd(.6,1.6));m.position.set(x,y,.5);scene.add(m);const a=rnd(0,6.28),s=rnd(1,sp||4);fx.push({m,vx:Math.cos(a)*s,vy:Math.abs(Math.sin(a))*s+rnd(0,2),t:0,life:rnd(.4,.8)})}}
  function ring(x,y,col){const m=new THREE.Mesh(new THREE.RingGeometry(.6,.8,32),MB(col,{transparent:true,opacity:.8,side:THREE.DoubleSide}));m.position.set(x,y,.9);scene.add(m);fx.push({m,vx:0,vy:0,t:0,life:.7,grow:5.5,noScale:true})}
  const topOf=(p,x)=>(p.type==='slur'?p.f(clamp(x,p.x0,p.x1)):p.y)+(p.sh?off:0);
  const hasPlat=(p,x)=>x>=p.x0-.18&&x<=p.x1+.18&&!(p.type==='stac'&&!p.alive);
  function solidHit(x,y,h,w){for(const s of WALLS){if(x+w>s[0]&&x-w<s[1]&&y+h>s[2]&&y<s[3])return s}return null}
  function setShift(v,type){if(v===shift)return;shift=v;shake=.2;ring(P.x,P.y+.8,type==='#'?0xf0b030:type==='b'?0x5aa8f0:0x8ad870);ink(P.x,P.y+1,14,5);if(type==='#'){sndSharp();say('♯  악보가 반 칸 솟아오른다!',1.8)}else if(type==='b'){sndFlat();say('♭  악보가 반 칸 내려앉는다!',1.8)}else{sndNat();say('♮  원래 높이로',1.4)}}
  function respawn(manual){
    const x=cpIdx*MEAS+2,seg=cpIdx===0?6:x;shift=cpShift;off=shift*UNIT;offV=0;
    P.x=seg;P.y=LINEY[1]+.07+off;P.vx=P.vy=0;P.ground=null;mistakes++;ink(P.x,P.y,10,4);inkO.style.opacity=.8;sndFall();say(manual?'↩ 마지막 마디선에서 다시':'🎼 음이 빗나갔다! 마디 처음부터',1.4)}
  function finish(ok){
    if(end)return;state='over';
    const sc=Math.round(1000+clamp(400-mistakes*50,0,400));
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:true,mistakes,time:Math.round(clock),hearts:Math.max(0,5-Math.min(5,mistakes))}};
    sndWin();say('🎼 연주 완주!',4);
    setTimeout(()=>overlay(`<h2>🎹 완주 성공!</h2><p>겹세로줄까지 한 곡을 끝까지 연주했다.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${mistakes}번 · 연주 시간 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done),1500)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 한 프레임 (고정 간격으로 잘게 나눠 계산) ---- */
  function phys(dt){
    /* 악보 높이 (스프링) */
    const target=shift*UNIT;offV+=((target-off)*90-offV*13)*dt;off+=offV*dt;
    /* 입력 */
    let ix=(keys.r-keys.l)+joy.x;ix=clamp(ix,-1,1);if(Math.abs(ix)<.15)ix=0;
    const jDown=keys.j||keys.u||joy.y<-.6,down=keys.d||joy.y>.6;
    jBuf=Math.max(0,jBuf-dt);
    const g=P.ground;const slur=g&&g.type==='slur';
    const maxV=slur?11.5:7.4;
    if(slur){P.vx+=g.dir*24*dt+ix*10*dt;P.vx*=Math.max(0,1-1.1*dt);P.vx=clamp(P.vx,-maxV,maxV)}
    else if(g){const tv=ix*maxV;const a=ix!==0?70:55;P.vx+=clamp(tv-P.vx,-a*dt,a*dt)}
    else{const tv=ix*maxV;P.vx+=clamp(tv-P.vx,-38*dt,38*dt)}
    if(ix!==0)P.face=ix>0?1:-1;else if(Math.abs(P.vx)>1)P.face=P.vx>0?1:-1;
    /* 가로 이동 + 벽 */
    let nx=P.x+P.vx*dt;const hit=solidHit(nx,P.y+.05,PH_-.1,.28);if(hit){P.vx=0;nx=P.x}P.x=nx;
    if(P.x<.5){P.x=.5;P.vx=Math.max(0,P.vx)}
    /* 점프 */
    P.coyote=g?.1:Math.max(0,P.coyote-dt);
    if(jBuf>0&&P.coyote>0){P.vy=12.5;jBuf=0;P.coyote=0;P.ground=null;sndJump();P.sqz=-.18;ink(P.x,P.y,3,2)}
    if(!jDown&&P.vy>4.5&&!g)P.vy*=Math.pow(.02,dt);/* 가변 점프 */
    if(down&&g&&(g.type==='line'||g.type==='note')){P.ign=g;P.ignT=.28;P.ground=null;P.y-=.12;P.vy=-1}
    if(P.ignT>0){P.ignT-=dt;if(P.ignT<=0)P.ign=null}
    /* 세로 */
    const prevY=P.y;
    if(P.ground){const p=P.ground;if(hasPlat(p,P.x)){P.y=topOf(p,P.x);P.vy=0;
        if(p.type==='stac'&&!p.pop){p.pop=.1}}else{P.ground=null}}
    if(!P.ground){P.vy-=30*dt;if(P.vy<-24)P.vy=-24;P.y+=P.vy*dt;
      /* 머리 · 벽 윗면/아랫면 */
      for(const s of WALLS){if(P.x+.28>s[0]&&P.x-.28<s[1]){if(P.vy>0&&P.y+PH_>s[2]&&prevY+PH_<=s[2]+.05){P.y=s[2]-PH_;P.vy=0}
        else if(P.vy<=0&&P.y<=s[3]&&prevY>=s[3]-.05){P.y=s[3];P.vy=0;P.ground={type:'wall',wall:s,x0:s[0],x1:s[1],y:s[3],sh:false}}}}
      if(!P.ground&&P.vy<=0){let best=null,bt=-99;for(const p of plats){if(p===P.ign||!hasPlat(p,P.x))continue;const t=topOf(p,P.x);if(prevY>=t-.12&&P.y<=t+.02&&t>bt){bt=t;best=p}}
        if(best){P.y=bt;P.ground=best;const vyHit=P.vy;P.vy=0;P.sqz=Math.min(.3,-vyHit*.012);if(vyHit<-3){landFx(best)}}}}
    if(P.ground&&P.ground.type==='wall'){const w=P.ground.wall;if(!(P.x+.28>w[0]&&P.x-.28<w[1]))P.ground=null;else P.y=w[3]}
    /* 스타카토 튕김 */
    for(const p of noteMeshes)if(p.type==='stac'){if(p.pop>0){p.pop-=dt;if(p.pop<=0&&P.ground===p){P.vy=19;P.ground=null;p.alive=false;p.t=0;sndStac(p.pos);ink(p.nx,p.pos*UNIT+off,10,5);ring(p.nx,p.pos*UNIT+off,0xd8402a);P.sqz=-.25;say2('♬ 튕겼다!')}else if(p.pop<=0){p.pop=0}}
      if(!p.alive){p.t+=dt;if(p.t>4)p.alive=true}}
    /* 낙하 */
    if(P.y<-8){respawn(false);return}
    /* 마디선 체크포인트 */
    const m=Math.floor(P.x/MEAS);if(m>cpIdx){cpIdx=m;cpShift=shift;sndBar();say(`🎼 제 ${m+1}마디`,1.4)}
    /* 조표 아이템 */
    for(const k of picks){if(Math.abs(P.x-k.x)<.9&&Math.abs(P.y+.7-(k.y+off))<1.3){setShift(k.type==='#'?1:k.type==='b'?-1:0,k.type)}}
    /* 완주 */
    if(P.x>END-2.4&&state==='play')finish(true);
    P.onSlur=!!(P.ground&&P.ground.type==='slur');P.pos=P.ground&&P.ground.pos!==undefined?P.ground.pos:P.pos;
    P.moving=!!P.ground&&Math.abs(P.vx)>.8;
  }
  let hintT='';function say2(t){hintT=t}
  function landFx(p){const pos=p.pos!==undefined?p.pos:2;if(p.type!=='stac'){sndLand(pos);ink(P.x,P.y,5,3)}}
  let lastSlurNote=0;
  function step(dt){
    clock+=dt;
    if(state==='play'){let rem=dt;while(rem>0){const d=Math.min(rem,1/120);phys(d);rem-=d}
      if(P.onSlur){lastSlurNote-=dt;if(lastSlurNote<=0){lastSlurNote=.11;const g=P.ground,u=clamp((P.x-g.x0)/(g.x1-g.x0),0,1),ps=g.pos+(g.dir>0?1:-1)*0;const y=g.f(P.x);piano(POSM[clamp(Math.round(y/UNIT),0,8)]+shift+12,.06,.35)}}
    }else if(state==='over'){P.vx*=.9}
    /* 효과 */
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;f.m.position.x+=f.vx*dt;f.vy-=(f.noScale?0:20)*dt;f.m.position.y+=f.vy*dt;if(f.grow)f.m.scale.setScalar(1+f.grow*f.t*1.5);const k=f.t/f.life;f.m.material.opacity=1-k;if(f.t>=f.life){scene.remove(f.m);f.m.geometry!==dropG&&f.m.geometry.dispose();f.m.material.dispose();fx.splice(i,1)}}
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    shake=Math.max(0,shake-dt*1.5);
    inkO.style.opacity=Math.max(0,parseFloat(inkO.style.opacity||0)-dt*1.2);
  }
  function draw(){
    stGroup.position.y=off;
    /* 음표 연출 */
    for(const p of noteMeshes){if(p.type==='stac'){const s=p.alive?(1+(p.pop>0?-.25*Math.sin((.1-p.pop)*30):0)+.05*Math.sin(clock*5+p.nx)):Math.max(.001,0);p.g.scale.setScalar(p.alive?Math.max(.01,s):.001);p.ring.rotation.z=clock*2}}
    for(const p of plats)if(p.type==='slur')p.glow.material.opacity=.15+.1*Math.sin(clock*4);
    for(const k of picks){k.sp.position.y=k.y+Math.sin(clock*3+k.ph)*.2;k.sp.material.rotation=Math.sin(clock*2+k.ph)*.1}
    for(const gt of gateG){const act=(gt.g[4]==='#'&&shift===1)||(gt.g[4]==='b'&&shift===-1);gt.m.material.opacity=act?.5+.2*Math.sin(clock*8):.18;gt.sp.position.y=gt.g[3]+1.4+Math.sin(clock*3)*.15}
    endGlow.material.opacity=.22+.08*Math.sin(clock*3);
    for(const f of floaters){f.sp.position.y=f.y0+Math.sin(clock*.7+f.ph)*.6;f.sp.position.x+=Math.sin(clock*.3+f.ph)*.002}
    /* 주인공 */
    P.sqz+=(0-P.sqz)*.2;
    meRoot.position.set(P.x,P.y,.25);me.g.rotation.y=P.face>0?Math.PI/2:-Math.PI/2;
    const air=!P.ground;
    if(state==='over')pose(me,'wave',clock);
    else if(air)pose(me,'run',clock*9);
    else if(P.moving){P.ft+=Math.abs(P.vx)*.03;pose(me,'run',P.ft*1.0)}
    else pose(me,'idle',clock);
    me.g.scale.y=sc0*(1+P.sqz);
    if(P.onSlur)me.g.rotation.x=.0;
    /* 카메라 */
    const tx=P.x+P.face*2.2+clamp(P.vx,-8,8)*.25,ty=4.4+(P.y-4.4)*.3;cam.position.x+=(tx-cam.position.x)*.1;cam.position.y+=(ty+0.2-cam.position.y)*.08;cam.position.z=24;
    const sh=shake*shake*3;cam.position.x+=rnd(-1,1)*sh;cam.position.y+=rnd(-1,1)*sh;
    cam.lookAt(cam.position.x,cam.position.y-.4,0);
    /* HUD */
    hpE.textContent='🎼 '+(Math.floor(P.x/MEAS)+1)+' / 8 마디';
    midE.innerHTML='';rtE.textContent='실수 '+mistakes;
    keyE.innerHTML=`<span class="${shift>0?'on s':''}">♯</span><span class="${shift===0?'on n':''}">♮</span><span class="${shift<0?'on f':''}">♭</span>`;
    const h=HINTS.filter(q=>Math.abs(P.x-q[0])<7)[0];hint.textContent=h?h[1]:'';hint.style.opacity=h?1:0;
    pg.clearRect(0,0,300,40);pg.strokeStyle='rgba(40,24,10,.6)';pg.lineWidth=1;for(let i=0;i<5;i++){pg.beginPath();pg.moveTo(0,8+i*6);pg.lineTo(300,8+i*6);pg.stroke()}
    pg.fillStyle='rgba(120,70,20,.5)';for(let k=1;k<8;k++)pg.fillRect(k*MEAS/END*300,6,1.5,26);
    pg.fillStyle='#b02a1a';pg.beginPath();pg.ellipse(clamp(P.x/END,0,1)*296+2,20,5,4,-.3,0,7);pg.fill();pg.fillStyle='#17100b';pg.fillRect(296,4,3,30);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[피아니스트 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  function startGame(){state='play';ac();say('🎼 악보 끝 겹세로줄까지 연주하라!',2.6);sndBar()}
  window.__piaDbg={P,plats,WALLS,PICKS,picks,keys,step:dt=>step(dt),draw,get state(){return state},get shift(){return shift},get off(){return off},get mistakes(){return mistakes},get cp(){return cpIdx},finish:()=>finish(true),cleanup:()=>cleanup(),setShift,noteMeshes,respawn};
  P.y=LINEY[1]+.07;
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="pvg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#3a2412" stop-opacity="0"/><stop offset="1" stop-color="#1a0e06" stop-opacity=".85"/></radialGradient>
<filter id="pbl"><feGaussianBlur stdDeviation="2"/></filter></defs>
<rect width="800" height="600" fill="#e0cb9a"/><g opacity=".5"><ellipse cx="120" cy="120" rx="120" ry="70" fill="#b08a50" filter="url(#pbl)"/><ellipse cx="700" cy="480" rx="140" ry="90" fill="#a07a40" filter="url(#pbl)"/></g>
<g stroke="#2a1a0e" stroke-width="5" opacity=".9"><line x1="0" y1="220" x2="800" y2="220"/><line x1="0" y1="260" x2="800" y2="260"/><line x1="0" y1="300" x2="800" y2="300"/><line x1="0" y1="340" x2="800" y2="340"/><line x1="0" y1="380" x2="800" y2="380"/></g>
<g stroke="#2a1a0e" stroke-width="5"><line x1="580" y1="214" x2="580" y2="386"/></g><g fill="#17100b"><rect x="720" y="214" width="14" height="172"/><rect x="700" y="214" width="5" height="172"/><circle cx="676" cy="280" r="6"/><circle cx="676" cy="320" r="6"/></g>
<g fill="#17100b"><ellipse cx="220" cy="320" rx="26" ry="19" transform="rotate(-20 220 320)"/><rect x="241" y="240" width="5" height="80"/><ellipse cx="330" cy="280" rx="26" ry="19" transform="rotate(-20 330 280)"/><rect x="351" y="200" width="5" height="80"/><path d="M356 200 q40 20 26 60" stroke="#17100b" stroke-width="5" fill="none"/></g>
<path d="M210 300 Q320 170 460 270" stroke="#17100b" stroke-width="6" fill="none"/><path d="M470 360 Q530 330 570 380" stroke="#17100b" stroke-width="6" fill="none"/>
<g><circle cx="470" cy="300" r="34" fill="#f0b030" opacity=".35"/><g transform="translate(470 300)" stroke="#17100b" stroke-width="5" fill="none"><line x1="-6" y1="-24" x2="-6" y2="24"/><line x1="8" y1="-20" x2="8" y2="28"/><line x1="-18" y1="-4" x2="20" y2="-12" stroke-width="9"/><line x1="-18" y1="12" x2="20" y2="4" stroke-width="9"/></g></g>
<g fill="#17100b" transform="translate(110 330)"><ellipse cx="0" cy="40" rx="22" ry="12" opacity=".4"/><rect x="-14" y="-20" width="28" height="52" rx="10"/><circle cx="0" cy="-34" r="12"/></g>
<text x="620" y="130" font-size="70" fill="#2a1a0e" opacity=".5" font-family="serif">♪ ♫</text>
<rect width="800" height="600" fill="url(#pvg)"/></svg></div><div class="ic" style="--a:#c8902a;--b:#f4dc9a"><div class="ihd"><span class="tag">LIVING SCORE · PLATFORMER</span><h2>🎹 피아니스트 게임</h2></div><p class="lead">살아 움직이는 <b>오선지</b> 위를 달려 악보 끝 <b>겹세로줄</b>까지 완주하라!</p><ul class="rl"><li><i>1</i><span><b>A D</b> 이동 · <b>Space</b> 점프(길게 누르면 높이) · <b>S</b> 줄 아래로 · 줄과 음표 머리는 아래에서 뚫고 위에서 밟는다</span></li><li><i>2</i><span><b>♯</b> 는 악보 전체를 반 칸 <b>위로</b>, <b>♭</b> 는 반 칸 <b>아래로</b> — 쉼표 절벽의 좁은 틈을 지나는 열쇠</span></li><li><i>3</i><span><b>스타카토</b>(점 음표)는 밟으면 튕겨 오르고, <b>이음줄</b>은 미끄러지듯 빠르게 흐른다</span></li><li class="w"><i>!</i><span>떨어지면 마지막 마디선부터 · 막히면 <b>R</b> · 밟는 높이마다 피아노 음이 울린다</span></li></ul></div>`,'▶ 연주 시작',()=>{startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_piano={title:'피아니스트 게임',run};
})();
