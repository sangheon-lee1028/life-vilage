/* ===== 🎤 래퍼 게임 — 지하철 막차 사이퍼: 비트 하이재킹 & 바운스 (직업별 미니게임 · 래퍼 3→4단계) =====
 * 3D 게임. 래퍼는 인생 마을에서 고른 캐릭터 그대로.
 * 늦은 밤 지하철 막차 칸. 래퍼 무리가 붐박스를 틀어 놓고 원형 사이퍼를 벌이고 있다. 마이크를 뺏고, 지키고, 칸 전체를 내 팬으로 만들어라.
 *  ① 틈새 파고들기: W A S D 로 원형 인파 주변을 맴돌다가 래퍼의 벌스가 끝나 비트가 빌 때(붐박스 링이 번쩍·'GAP!') Space 로 도약해 중앙 마이크를 낚아챈다.
 *     (박자 밖에 누르면 래퍼들에게 밀려난다)
 *  ② 바운스 스텝: 마이크를 잡으면 내 턴. 래퍼들이 마이크를 뺏으러 몰려온다(닿으면 마이크 수비 -1, 4번이면 마이크를 뺏긴다).
 *     Space = 점프(점프 중엔 안 잡힌다). 바닥에 생기는 킥(주황)·스네어(하늘) 원형 펄스에 링이 줄어드는 박자에 맞춰 '착지'하면 바운스 성공 →
 *     주변 승객이 머리 위에 불꽃을 터뜨리며 일어나 내 팬이 된다. 팬이 늘수록 래퍼들이 느려지고 팬들이 길을 막아 준다.
 *  ③ 마이크 드롭: 승객의 80%(20명 중 16명)를 팬으로 만들면 칸 한가운데 황금 원이 켜진다. 그 위에서 Space 를 길게(약 1초) 눌렀다 떼면 마이크 드롭!
 * 시간 제한 없음. 마이크를 3번 뺏기면 실패.
 * 점수: 800 + 바운스 점수(완벽 40 · 좋음 20, 최대 400) + 마이크 수비 보너스(300 − 맞은 횟수 ×60, 최소 0) + (한 번도 안 뺏겼으면 100). 등급 S 1700 · A 1400 · B 1100 · C 완주만 해도 */
(function(){
const GRADES=[['S',1700],['A',1400],['B',1100],['C',0]];
const CX=16,AZ=3,BPM=84,BEAT=60/BPM,STEP=BEAT/2;
const PASS=20,NEED=16;
const CSS=`#mgRap{position:absolute;inset:0;background:#0c0814;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgRap canvas{display:block;width:100%;height:100%}
#mgRap .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgRap .row{display:flex;justify-content:space-between;align-items:center;font-size:19px;gap:10px}
#mgRap .bar{height:12px;border-radius:6px;background:rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.5);overflow:hidden;margin-top:5px}
#mgRap .bar.h{position:relative;height:14px}
#mgRap .bar.h:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent 29.6%,rgba(255,255,255,.85) 29.6%,rgba(255,255,255,.85) 30.4%,transparent 30.4%,transparent 69.6%,rgba(255,255,255,.85) 69.6%,rgba(255,255,255,.85) 70.4%,transparent 70.4%,transparent 79.6%,#ffd23f 79.6%,#ffd23f 80.4%,transparent 80.4%);pointer-events:none}
#mgRap .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd23f,#ff5a3a);transition:width .15s}
#mgRap .bar.c i{background:linear-gradient(90deg,#4ac8ff,#c07aff)}
#mgRap .sub{font-size:15px;opacity:.92;margin-top:3px}
#mgRap .msg{position:absolute;left:0;right:0;top:26%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .2s;padding:0 16px}
#mgRap .msg.on{opacity:1}
#mgRap .pop{position:absolute;pointer-events:none;font-size:24px;font-weight:700;text-shadow:0 2px 4px #000;animation:rpop 1.1s ease-out forwards;transform:translate(-50%,-50%);white-space:nowrap}
@keyframes rpop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-56px}}
#mgRap .keys{position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));text-align:center;font-size:14px;opacity:.85;text-shadow:0 2px 6px #000;pointer-events:none}
#mgRap .ov{position:absolute;inset:0;background:rgba(12,6,22,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgRap .ov h2{margin:0;font-size:32px;color:#ffd23f}
#mgRap .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgRap .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgRap .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgRap .ov b{font-weight:800;color:#fff3b0}
#mgRap .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgRap .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgRap .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgRap .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgRap .ov{overflow-x:hidden;overflow-y:auto}
#mgRap .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgRap .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgRap .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(10,6,20,.28),rgba(10,6,20,.5));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid rgba(255,200,60,.28);box-shadow:0 0 38px rgba(154,74,255,.28),inset 0 0 30px rgba(0,0,0,.4)}
#mgRap .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgRap .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:#ff4aa0;text-shadow:0 0 10px #ff4aa0}
#mgRap .ic h2{font-size:44px;line-height:1.1;color:#ffd23f;text-shadow:0 0 14px rgba(255,180,40,.75),0 3px 0 #7a4a08}
#mgRap .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000}
#mgRap .ic ul.rl{width:100%;gap:8px}
#mgRap .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(14,8,28,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid #ffc83a;border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgRap .ic ul.rl li.w{border-left-color:#ff4aa0}
#mgRap .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#1a0e04;background:linear-gradient(135deg,#ffe36a,#ff9a2a);box-shadow:0 0 12px rgba(255,180,40,.7)}
#mgRap .ic ul.rl li.w i{background:linear-gradient(135deg,#ff8ac8,#ff2a8a);color:#fff;box-shadow:0 0 12px rgba(255,42,138,.7)}
#mgRap .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;background:linear-gradient(90deg,#ff2a8a,#ff9a2a);color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);box-shadow:0 0 22px rgba(255,42,138,.6),0 4px 0 #8a1a4a;animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045);box-shadow:0 0 34px rgba(255,42,138,.9),0 4px 0 #8a1a4a}}
#mgRap .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgRap .ihd{gap:8px;margin-bottom:4px}
#mgRap .ic h2{font-size:52px}
#mgRap .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgRap .ic ul.rl{gap:14px}
#mgRap .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgRap .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgRap .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgRap .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgRap .ov{padding:20px 16px 44px}#mgRap .ic{gap:10px;padding:26px 22px 22px}#mgRap .ic h2{font-size:34px}#mgRap .ic p.lead{font-size:18px;line-height:1.4}#mgRap .ic ul.rl{gap:6px}#mgRap .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgRap .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgRap .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgRap .ic h2{font-size:36px}#mgRap .ic ul.rl li{font-size:16px}}
#mgRap .ov .k{font-size:15px;color:#ffe9b8}
#mgRap button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffd23f;color:#2a1a04;cursor:pointer}
#mgRap .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(30px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgRap .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgRap .jb{position:absolute;right:max(24px,env(safe-area-inset-right));bottom:max(36px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,210,63,.3);border:2px solid rgba(255,210,63,.9);display:none;align-items:center;justify-content:center;font-size:20px}
@media (pointer:coarse){#mgRap .stick{display:block}#mgRap .jb{display:flex}#mgRap .keys{display:none}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
const floorTex=()=>canvasTex(128,128,(g,w,h)=>{g.fillStyle='#34363e';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${Math.random()<.5?'20,22,28':'120,124,136'},${Math.random()*.2})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='rgba(20,22,28,.6)';g.lineWidth=3;g.strokeRect(0,0,w,h)},CX,3);
const seatTex=()=>canvasTex(64,64,(g,w,h)=>{g.fillStyle='#2a2f5a';g.fillRect(0,0,w,h);g.fillStyle='#3a3f78';for(let i=0;i<4;i++)g.fillRect(i*16+2,2,12,h-4)},1,1);
const posterTex=(t1,t2,c1,c2)=>canvasTex(128,180,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;g.fillRect(8,8,w-16,h-16);g.fillStyle='#fff';g.font="700 26px 'Do Hyeon','Noto Sans KR',sans-serif";g.textAlign='center';g.fillText(t1,w/2,56);g.font="700 18px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText(t2,w/2,92);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(24,116,w-48,4);g.fillRect(34,132,w-68,4)});

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgRapCss')){const s=document.createElement('style');s.id='mgRapCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgRap';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);const cvs=renderer.domElement;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x06040c);scene.fog=new THREE.Fog(0x0a0614,22,52);
  const cam=new THREE.PerspectiveCamera(50,1,.1,150);
  scene.add(new THREE.HemisphereLight(0x8a96d0,0x20182c,.62));
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};
  const tex=softTex();
  /* ---- 지하철 객차 ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(CX*2+4,AZ*2+7),new THREE.MeshLambertMaterial({map:floorTex()}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  BX(CX*2+4,.05,.35,new THREE.MeshBasicMaterial({color:0xe8c030}),0,.03,AZ,null,false);BX(CX*2+4,.05,.35,new THREE.MeshBasicMaterial({color:0xe8c030}),0,.03,-AZ,null,false);
  const seatM=new THREE.MeshLambertMaterial({map:seatTex()});
  for(const sz of[-1,1]){BX(CX*2-3,.5,1.6,seatM,0,.3,sz*(AZ+.95));BX(CX*2-3,1,.35,M(0x1a1e46),0,1,sz*(AZ+1.65));if(sz<0)BX(CX*2+4,3.6,.4,M(0x2a2c36),0,2.6,sz*(AZ+2.15),null,false)}
  BX(.4,3.6,AZ*2+4.6,M(0x4a5060),-CX-1.6,2.6,0,null,false);BX(.4,3.6,AZ*2+4.6,M(0x4a5060),CX+1.6,2.6,0,null,false);
  /* 창밖 스치는 불빛 + 천장 형광등 + 손잡이 */
  const streaks=[];for(const sz of[-1])for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6+Math.random()*2.2,.16),new THREE.MeshBasicMaterial({color:[0xffd070,0xff8a5a,0x7ad8ff,0xffffff][i%4],transparent:true,opacity:.7}));m.position.set(R(-CX,CX),R(2.4,3.6),sz*(AZ+1.95));if(sz>0)m.rotation.y=Math.PI;scene.add(m);streaks.push({m,sp:R(10,22),sz})}
  for(const sz of[-1]){const win=new THREE.Mesh(new THREE.PlaneGeometry(CX*2-2,1.3),new THREE.MeshBasicMaterial({color:0x10142a}));win.position.set(0,3,sz*(AZ+1.97));if(sz>0)win.rotation.y=Math.PI;scene.add(win)}
  const lamps=[];for(let i=0;i<9;i++){const x=-14+i*3.5;const l=new THREE.Mesh(new THREE.BoxGeometry(2.4,.12,.7),new THREE.MeshBasicMaterial({color:0xb8d0c0}));l.position.set(x,4.6,0);scene.add(l);lamps.push(l)}
  const rail=BX(CX*2,.1,.1,M(0xc0c4cc),0,3.9,-1.4,null,false);const rail2=BX(CX*2,.1,.1,M(0xc0c4cc),0,3.9,1.4,null,false);
  for(let i=0;i<14;i++){const x=-14+i*2.2;for(const z of[-1.4,1.4]){const h=new THREE.Mesh(new THREE.TorusGeometry(.28,.04,6,12),new THREE.MeshLambertMaterial({color:0xe8e4d0}));h.position.set(x,3.45,z);scene.add(h);const st=BX(.03,.45,.03,M(0xc0c4cc),x,3.7,z,null,false)}}
  /* 그래피티 벽 · 네온 간판 · 레코드판 */
  const gt=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#22242e';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'10,10,16':'90,92,110'},${Math.random()*.15})`;g.fillRect(Math.random()*w,Math.random()*h,3,3)}
    const tags=[['FLOW',60,170,'#ff2a8a',110],['막차',300,150,'#2ad8ff',100],['MIC CHECK',470,190,'#ffe03a',70],['UNDER',720,160,'#7aff6a',90],['GROUND',800,230,'#ff7a2a',70],['Yo!',200,235,'#c07aff',60]];
    tags.forEach(([t,x,y,c,fs])=>{g.save();g.translate(x,y);g.rotate((Math.random()-.5)*.14);g.font=`900 ${fs}px 'Do Hyeon','Noto Sans KR',Impact,sans-serif`;g.lineWidth=10;g.strokeStyle='rgba(0,0,0,.6)';g.strokeText(t,0,0);g.fillStyle=c;g.shadowColor=c;g.shadowBlur=14;g.fillText(t,0,0);g.restore()});
    g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;for(let i=0;i<12;i++){g.beginPath();g.moveTo(Math.random()*w,0);g.lineTo(Math.random()*w,h);g.stroke()}});
  const graff=new THREE.Mesh(new THREE.PlaneGeometry(CX*2,3.2),new THREE.MeshBasicMaterial({map:gt}));graff.position.set(0,2.55,-(AZ+1.9));scene.add(graff);
  const neon=new THREE.Mesh(new THREE.PlaneGeometry(7,1.5),new THREE.MeshBasicMaterial({map:canvasTex(512,110,(g,w,h)=>{g.clearRect(0,0,w,h);g.font="900 66px 'Do Hyeon','Noto Sans KR',Impact,sans-serif";g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff2a8a';g.shadowBlur=26;g.strokeStyle='#ff2a8a';g.lineWidth=6;g.strokeText('LAST TRAIN CYPHER',w/2,h/2);g.shadowBlur=8;g.fillStyle='#ffd0ea';g.fillText('LAST TRAIN CYPHER',w/2,h/2)},1,1),transparent:true,depthWrite:false}));neon.position.set(0,4.1,-(AZ+1.88));scene.add(neon);
  const nL1=new THREE.PointLight(0xff2a8a,1.2,22);nL1.position.set(-10,3.4,-1.5);scene.add(nL1);const nL2=new THREE.PointLight(0x2ad8ff,1.2,22);nL2.position.set(10,3.4,-1.5);scene.add(nL2);
  const vinyl=[];for(let i=0;i<6;i++){const v=new THREE.Mesh(new THREE.CircleGeometry(.5,24),new THREE.MeshBasicMaterial({color:0x101014}));const lab=new THREE.Mesh(new THREE.CircleGeometry(.18,16),new THREE.MeshBasicMaterial({color:[0xff2a8a,0x2ad8ff,0xffe03a][i%3]}));lab.position.z=.01;v.add(lab);v.position.set(-14+i*5.8,1.4,-(AZ+1.85));scene.add(v);vinyl.push(v)}
  /* 기둥 + 광고 포스터 */
  const poles=[[-10.5,0],[-5.5,0],[5.5,0],[10.5,0]];poles.forEach(([x,z])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,4.3,10),M(0xd8dce4));p.position.set(x,2.15,z);p.castShadow=true;scene.add(p)});
  [[-11,-1,'다음 역은','종점입니다','#1a2a4a','#2a3a6a'],[-3,-1,'야식 배달','24시간','#4a1a1a','#6a2a2a'],[6,-1,'LIVE','힙합 나이트','#2a1a4a','#4a2a7a'],[12,-1,'BATTLE','막차 사이퍼','#1a3a3a','#2a5a5a']].forEach(([x,s,a,b,c1,c2])=>{const pz=s*(AZ+1.8);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.1),new THREE.MeshBasicMaterial({map:posterTex(a,b,c1,c2)}));m.position.set(x,2.75,pz);scene.add(m)});
  /* 붐박스 + 마이크 */
  const bb=new THREE.Group();scene.add(bb);BX(2,1.1,.9,M(0x15151c),0,.55,0,bb);const cones=[];for(const sx of[-.6,.6]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.36,.3,.12,16),new THREE.MeshBasicMaterial({color:0x3a3a48}));c.rotation.x=Math.PI/2;c.position.set(sx,.55,.48);bb.add(c);cones.push(c)}
  BX(.9,.25,.06,new THREE.MeshBasicMaterial({color:0x6aff9a}),0,.9,.46,bb,false);const bbGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xff4aa0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.6}));bbGlow.scale.set(6,6,1);bbGlow.position.y=.8;bb.add(bbGlow);
  const gapRing=new THREE.Mesh(new THREE.RingGeometry(1.5,1.8,40),new THREE.MeshBasicMaterial({color:0x7aff9a,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));gapRing.rotation.x=-Math.PI/2;gapRing.position.y=.06;scene.add(gapRing);
  const mic=new THREE.Group();scene.add(mic);const mb=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshLambertMaterial({color:0xe8e8f0,emissive:0x404050}));mb.position.y=.2;mic.add(mb);const mh=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,.7,8),new THREE.MeshLambertMaterial({color:0xd4af37,emissive:0x403008}));mh.position.y=-.2;mic.add(mh);const micGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffe070,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.9}));micGlow.scale.set(2.2,2.2,1);micGlow.position.y=.2;mic.add(micGlow);
  mic.position.set(0,2.3,0);
  const bpLight=new THREE.PointLight(0xff4aa0,1.1,16);bpLight.position.set(0,2.2,0);scene.add(bpLight);
  const heat=new THREE.Mesh(new THREE.CircleGeometry(2.6,40),new THREE.MeshBasicMaterial({color:0xff5a2a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));heat.rotation.x=-Math.PI/2;heat.position.y=.06;scene.add(heat);
  const heat2=new THREE.Mesh(new THREE.RingGeometry(1.2,1.5,40),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));heat2.rotation.x=-Math.PI/2;heat2.position.y=.07;scene.add(heat2);
  const spotL=new THREE.PointLight(0xffd070,.3,14);spotL.position.set(0,3.4,0);scene.add(spotL);
  const goldC=new THREE.Mesh(new THREE.CircleGeometry(1.8,40),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));goldC.rotation.x=-Math.PI/2;goldC.position.set(0,.07,0);scene.add(goldC);const goldBeam=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,24,1,true),new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));goldBeam.position.set(0,2.5,0);scene.add(goldBeam);

  /* ---- 사람: 래퍼(나) · 경쟁 래퍼 5 · 승객 20 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=(c)=>{const g=new THREE.Group();BX(.7,1.1,.4,M(c||0x4a4a5a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const GOLD=new THREE.MeshLambertMaterial({color:0xe8c030,emissive:0x504008});
  /* 힙합 스타일: 스냅백(앞·뒤로 쓰기) · 금목걸이 · 선글라스 · 헤드폰 */
  function hiphop(p,k,boss){const g=p.g;const caps=[0x15151c,0xf4f4f6,0xd8383a,0x3a8ad8,0xe8c030,0x7a3ad8];const cc=caps[k%6];
    if(k%5!==4){const cap=new THREE.Group();const dome=new THREE.Mesh(new THREE.CylinderGeometry(.36,.38,.24,14),new THREE.MeshLambertMaterial({color:cc}));dome.position.y=0;cap.add(dome);const top=new THREE.Mesh(new THREE.SphereGeometry(.36,12,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:cc}));top.position.y=.12;cap.add(top);
      const brim=new THREE.Mesh(new THREE.BoxGeometry(.5,.05,.4),new THREE.MeshLambertMaterial({color:cc}));brim.position.set(0,-.05,(k%3===0?-.4:.4));cap.add(brim);cap.position.set(0,2.52,0);g.add(cap)}
    else{const hp=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,6,14,Math.PI),new THREE.MeshLambertMaterial({color:0x15151c}));hp.position.set(0,2.5,0);g.add(hp);for(const sx of[-.4,.4]){const e=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.12,10),new THREE.MeshLambertMaterial({color:0xff2a8a,emissive:0x602040}));e.rotation.z=Math.PI/2;e.position.set(sx,2.3,0);g.add(e)}}
    const ch=new THREE.Mesh(new THREE.TorusGeometry(.3,.035,6,16),GOLD);ch.rotation.x=Math.PI/2+.3;ch.position.set(0,1.8,.08);g.add(ch);const pend=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.05),GOLD);pend.position.set(0,1.5,.36);pend.rotation.z=Math.PI/4;g.add(pend);
    if(k%2===0){const sh=new THREE.Mesh(new THREE.BoxGeometry(.52,.11,.06),new THREE.MeshLambertMaterial({color:0x08080c}));sh.position.set(0,2.26,.3);g.add(sh)}
    if(boss){ch.scale.setScalar(1.35);pend.scale.setScalar(1.6)}}
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{},{top:0xff2a8a,jacket:0x15151c,bottom:0x24262e,shoe:0xf4f4f6,tie:null,ribbon:null,skirt:false})})||stub(0xffd23f);
  hiphop(me,1,false);scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const myMic=new THREE.Group();const mm=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshLambertMaterial({color:0xe8e8f0,emissive:0x404050}));mm.position.y=.15;myMic.add(mm);const mh2=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.45,6),new THREE.MeshLambertMaterial({color:0xd4af37,emissive:0x403008}));mh2.position.y=-.15;myMic.add(mh2);myMic.position.set(.35,2.0,.4);myMic.visible=false;me.g.add(myMic);
  const rtops=[0xff2a8a,0x2ad8ff,0x7aff6a,0xc07aff,0xff7a2a],rhair=[0x1a1a1a,0x5a3a1a,0x2a2a2a,0xcfa23a,0x111111];
  const rappers=[];for(let i=0;i<5;i++){const p=person({male:i!==2,age:Math.round(21+Math.random()*5),skin:[0xffdcc0,0xeab88f,0xc89870][i%3],hair:rhair[i],outfit:{top:rtops[i],jacket:i%2?0x15151c:null,bottom:0x1d2330,shoe:0xf0f0f0,tie:null,ribbon:null,skirt:false}})||stub(rtops[i]);hiphop(p,i+2,true);p.g.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(p.g);const bub=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(160,56,(g,w,h)=>{g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.roundRect?g.roundRect(4,4,152,38,14):g.rect(4,4,152,38);g.fill();g.fillStyle='#2a1a3a';g.font="700 22px 'Do Hyeon','Noto Sans KR',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(['Yo! Yo!','Check it!','Uh! Uh!','Flow!','Rhyme!'][i],80,24)}),transparent:true,depthWrite:false}));bub.scale.set(2.2,.77,1);bub.visible=false;scene.add(bub);
    rappers.push({p,i,x:0,z:0,hx:0,hz:0,stun:0,bub,vx:0,vz:0,speed:2.1+i*.08,ph:Math.random()*6})}
  const pass=[];{const tops=[0x3a3a5a,0x5a2a4a,0x2a4a5a,0x6a5a2a,0x4a2a6a,0x2a4a7a,0x6a3a2a,0x3a3a4a,0x7a2a4a,0x2a6a6a];const poses=['sit','sing','sit','idle','sit','sing','sit','sit'];
    for(let i=0;i<PASS;i++){const side=i%2?1:-1,k=Math.floor(i/2),x=-13+k*2.9+(side>0?.7:0),z=side*(AZ+.95);const male=Math.random()<.5;
      const p=person({male,age:Math.round(19+Math.random()*7),skin:[0xffdcc0,0xf6cfa8,0xeab88f,0xc89870][i%4],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a,0xcfa23a,0x888888][(i*2)%6],outfit:{top:tops[(i*3)%10],jacket:i%2===0?[0x15151c,0x2a2a4a,0x4a1a2a][i%3]:null,bottom:0x20232c,shoe:[0xf4f4f6,0xff2a8a,0x2ad8ff][i%3],skirt:false,tie:null}})||stub(tops[i%10]);
      hiphop(p,i,false);p.g.traverse(o=>{if(o.isMesh)o.castShadow=true});p.g.position.set(x,.55,z+side*.0);p.g.rotation.y=side>0?Math.PI:0;scene.add(p.g);
      const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xff8a2a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));fl.scale.set(2,2,1);scene.add(fl);
      pass.push({p,i,x,z,sx:x,sz:z,side,fan:false,t:0,pose:poses[i%8],ph:Math.random()*6,fl,fx:0})}}
  /* ---- 효과 ---- */
  const fire=[];for(let i=0;i<40;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:[0xff5a1a,0xffa02a,0xffe070][i%3],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));m.visible=false;scene.add(m);fire.push({m,t:0,vx:0,vy:0,vz:0})}
  let fI=0;const flame=(x,y,z,n)=>{for(let i=0;i<n;i++){const f=fire[fI++%fire.length];f.m.visible=true;f.m.position.set(x+R(-.3,.3),y,z+R(-.3,.3));f.t=R(.6,1.1);f.vx=R(-1,1);f.vz=R(-1,1);f.vy=R(1.5,3.5);f.m.scale.setScalar(R(.6,1.3))}};
  const conf=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),new THREE.MeshBasicMaterial({color:[0xff4a6a,0xffd23f,0x4ac8ff,0x7aff9a,0xffffff,0xc07aff][i%6],side:THREE.DoubleSide}));m.visible=false;scene.add(m);conf.push({m,vx:0,vy:0,vz:0,t:0})}
  let cI=0;const confetti=(x,y,z,n)=>{for(let i=0;i<n;i++){const c=conf[cI++%conf.length];c.m.visible=true;c.m.position.set(x,y,z);const a=R(0,6.28),v=R(2,8);c.vx=Math.cos(a)*v;c.vz=Math.sin(a)*v*.6;c.vy=R(4,9);c.t=R(1.4,2.2)}};
  /* 박자 펄스(바닥 원) */
  const pulses=[];const mkPulse=()=>{const g=new THREE.Group();const disc=new THREE.Mesh(new THREE.CircleGeometry(1.5,32),new THREE.MeshBasicMaterial({color:0xff8a3a,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));disc.rotation.x=-Math.PI/2;g.add(disc);const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.55,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;g.add(ring);g.position.y=.08;g.visible=false;scene.add(g);return{g,disc,ring,on:false,x:0,z:0,hit:0,kind:0,done:false}};
  for(let i=0;i<3;i++)pulses.push(mkPulse());

  /* ---- 상태 ---- */
  const P={x:-8,z:0,vy:0,y:0,yaw:Math.PI/2,ft:0,mic:false,hearts:4,inv:0,stun:0,kx:0,kz:0,leap:null,charge:0,ground:true,jumpT:0,airT:0};
  let lastTier=0,blockT=3,phase=1,verse=0,verseT=0,gap=false,gapStart=0,state='ready',clock=0,end=null,raf=0,last=performance.now(),cleaned=false,shake=0,fans=0,perfect=0,good=0,micHits=0,micLost=0,beatClock=0,lastStep=-1,msgT=0,pulseT=2,spaceDown=false,spaceHold=0,winT=-1;
  const keys={};let joy={x:0,y:0};
  const bounceLog=[];
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="ph"></b><b class="hp"></b><b class="fn"></b></div><div class="bar h"><i class="fb"></i></div><div class="sub"></div><div class="bar c" style="margin-top:3px"><i class="cb"></i></div>';wrap.appendChild(hud);
  const phE=hud.querySelector('.ph'),hpE=hud.querySelector('.hp'),fnE=hud.querySelector('.fn'),fbE=hud.querySelector('.fb'),subE=hud.querySelector('.sub'),cbE=hud.querySelector('.cb');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const keysE=document.createElement('div');keysE.className='keys';keysE.textContent='W A S D 이동 · Space 점프/도약 (마이크 드롭은 길게 눌렀다 떼기)';wrap.appendChild(keysE);
  const v3=new THREE.Vector3();
  const pop=(t,x,y,z,col)=>{const r=cvs.getBoundingClientRect();v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),1150)};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  cam.position.set(-8,19,9);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';wrap.appendChild(stick);let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const jb=document.createElement('div');jb.className='jb';jb.textContent='점프';wrap.appendChild(jb);jb.addEventListener('pointerdown',e=>{e.preventDefault();spaceDn()});jb.addEventListener('pointerup',e=>{e.preventDefault();spaceUp()});jb.addEventListener('pointercancel',spaceUp);
  /* 소리: 로파이 붐뱁 + 발구름 + 추임새 */
  let AC=null;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC}catch(e){return null}};
  function tone(f,d,type,v,slide){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.1,t+.005);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}
  function noise(d,v,fl,hp){const a=ac();if(!a)return;const t=a.currentTime,len=Math.floor(a.sampleRate*d),buf=a.createBuffer(1,len,a.sampleRate),dt_=buf.getChannelData(0);for(let i=0;i<len;i++)dt_[i]=(Math.random()*2-1)*(1-i/len);const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type=hp?'highpass':'bandpass';f.frequency.value=fl||1200;const g=a.createGain();g.gain.value=v||.1;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  const kick=()=>tone(150,.22,'sine',.28,45),snare=()=>{noise(.16,.16,1800);tone(200,.1,'triangle',.08,120)},hat=()=>noise(.04,.05,7000,true),stomp=()=>{tone(90,.12,'triangle',.18,50)},yeah=()=>{tone(300,.14,'sawtooth',.06,230);tone(450,.18,'square',.03,340)};
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  function finish(ok){
    if(end)return;state='over';const bonus=Math.max(0,300-micHits*60),bsc=Math.min(400,perfect*40+good*20);const sc=ok?Math.round(800+bsc+bonus+(micLost===0?100:0)):Math.round(100+fans*30);
    const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:ok,fans,perfect,good,micHits,micLost}};
    setTimeout(()=>overlay(`<h2>${ok?'🎤 마이크 드롭! 사이퍼 종결':'😵 마이크를 뺏겼다'}</h2><p>${ok?'객차 안 승객이 모두 일어나 팔을 흔든다. 막차는 오늘 밤 내 무대였다!':'래퍼들이 마이크를 되찾아 갔다. 다음 막차를 노려야겠다…'}</p><p class="k">등급 <b style="font-size:34px;color:#ffd23f">${g}</b> · ${sc}점<br>팬 ${fans}/${PASS} · 완벽 ${perfect} · 좋음 ${good} · 마이크 맞은 횟수 ${micHits} · 뺏긴 횟수 ${micLost}</p>`,'▶ 결과 받기',done),ok?1400:700)}
  /* 입력 */
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)){e.preventDefault();e.stopPropagation()}const m={arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s'};const kk=m[k]||k;if(kk===' '){if(!keys[' '])spaceDn()}keys[kk]=1};
  const ku=e=>{const m={arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s'};const k=e.key.toLowerCase();const kk=m[k]||k;if(kk===' ')spaceUp();keys[kk]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  function spaceDn(){if(state!=='play')return;keys[' ']=1;spaceDown=true;spaceHold=0;
    if(phase===1)tryLeap();else if(phase===3&&Math.hypot(P.x,P.z)<2.2){/* 충전은 step에서 */}else jump()}
  function spaceUp(){keys[' ']=0;if(state!=='play'){spaceDown=false;return}
    if(phase===3&&spaceDown&&Math.hypot(P.x,P.z)<2.4&&P.charge>0){if(P.charge>=1){micDrop()}else{say('조금 더 길게!',1);P.charge=0}}
    spaceDown=false}
  function jump(){if(!P.ground||P.stun>0||P.leap)return;P.ground=false;P.vy=7.4;P.airT=0;stomp()}
  function tryLeap(){
    if(P.leap||P.stun>0||phase!==1)return;
    const d=Math.hypot(P.x,P.z),inGap=gap||(clock-gapEnd<.28&&clock>gapEnd)||(!gap&&nextGapIn<.15);
    if(inGap&&d<8){P.leap={t:0,x0:P.x,z0:P.z};P.ground=false;yeah();say('🎤 도약!',.8);return}
    if(d<5.5){P.stun=.8;const a=Math.atan2(P.z,P.x);P.kx=Math.cos(a)*7;P.kz=Math.sin(a)*7;shake=.3;say('박자를 놓쳤다! 밀려났다',1.2);tone(120,.2,'triangle',.12,70);return}
    jump()}
  let gapEnd=-9,nextGapIn=9;
  function micTaken(){phase=2;P.mic=true;myMic.visible=true;mic.visible=false;P.leap=null;P.ground=true;P.y=0;P.inv=1.2;
    rappers.forEach((r,i)=>{r.stun=1.8+i*.7;const a=i/5*6.28;r.vx=Math.cos(a);r.vz=Math.sin(a)});pulseT=1.2;say('🎤 마이크를 잡았다! 이제 내 턴 — 박자에 착지!',2.8);yeah();shake=.4;confetti(P.x,2,P.z,14)}
  function micLoss(){micLost++;phase=1;P.mic=false;myMic.visible=false;mic.visible=true;P.hearts=4;P.x=-8;P.z=0;P.leap=null;P.charge=0;
    const reduce=Math.min(3,fans);let n=0;for(const q of pass.slice().reverse()){if(q.fan&&n<reduce){q.fan=false;q.blk=null;n++}}fans=pass.filter(q=>q.fan).length;
    rappers.forEach((r,i)=>{const a=i/5*6.28;r.hx=Math.cos(a)*1.9;r.hz=Math.sin(a)*1.9;r.x=r.hx;r.z=r.hz;r.stun=0});verse=0;verseT=0;gap=false;pulses.forEach(p=>{p.on=false;p.g.visible=false});goldC.material.opacity=0;goldBeam.material.opacity=0;
    say(`😵 마이크를 뺏겼다! (${micLost}/3)`,2.2);shake=.5;if(micLost>=3){state='over';finish(false)}}
  function micDrop(){state='won';winT=0;phase=4;P.charge=0;say('💥 MIC DROP!',3);shake=.9;confetti(0,3,0,70);tone(60,.6,'sine',.3,30);noise(.5,.2,300);[0,1,2].forEach(i=>setTimeout(()=>{yeah();tone(500+i*120,.4,'sine',.08)},i*220));pass.forEach(q=>{if(!q.fan){q.fan=true;q.fx=0}});fans=PASS}
  /* 바운스: 착지 순간 박자 판정 */
  function landed(){
    let best=null,bd=1e9;for(const p of pulses){if(!p.on||p.done)continue;const dt=Math.abs(clock-p.hit);const dd=Math.hypot(P.x-p.x,P.z-p.z);if(dd<1.9&&dt<.3&&dt<bd){bd=dt;best=p}}
    if(!best){if(phase>=2){const nearAny=pulses.some(p=>p.on&&!p.done&&Math.hypot(P.x-p.x,P.z-p.z)<2.2);if(nearAny)pop('박자가 어긋났다',P.x,2.4,P.z,'#ff9a7a')}return}
    best.done=true;const perfectHit=bd<.11;if(perfectHit)perfect++;else good++;yeah();stomp();
    const n=perfectHit?3:2;let c=0;const cand=pass.filter(q=>!q.fan).sort((a,b)=>Math.hypot(a.x-best.x,a.z-best.z)-Math.hypot(b.x-best.x,b.z-best.z));
    for(const q of cand){if(c>=n)break;q.fan=true;q.fx=1;q.t=0;c++}
    fans=pass.filter(q=>q.fan).length;pop(perfectHit?'PERFECT! Yeah!':'Good! Uh!',P.x,2.8,P.z,perfectHit?'#ffd23f':'#7ad8ff');shake=perfectHit?.25:.12;flame(P.x,1,P.z,perfectHit?10:6);best.g.visible=false;best.on=false;
    if(fans>=NEED&&phase===2){phase=3;goldC.material.opacity=.5;say('🌟 승객 대부분이 내 팬이다! 황금 원에서 Space 를 길게 눌렀다 떼라!',3.4)}}
  function step(dt){
    clock+=dt;P.inv=Math.max(0,P.inv-dt);P.stun=Math.max(0,P.stun-dt);
    /* 박자 소리·붐박스(비트가 비는 틈새에서는 끊긴다) */
    beatClock+=dt;const stp=Math.floor(beatClock/STEP);if(stp!==lastStep){lastStep=stp;const s8=stp%8;if(state==='play'||state==='ready'){if(!(phase===1&&gap)){if(s8===0||s8===3)kick();if(s8===4)snare();hat();bbGlow.material.opacity=.95;cones.forEach(c=>c.scale.set(1.2,1.2,1))}}}
    bbGlow.material.opacity+=(.5-bbGlow.material.opacity)*Math.min(1,dt*6);cones.forEach(c=>{const k=1+(c.scale.x-1)*Math.pow(.02,dt);c.scale.set(k,k,1)});
    /* 사이퍼: 래퍼가 돌아가며 벌스 → 틈새(GAP) */
    if(phase===1&&state==='play'){verseT+=dt;const VD=6.5,GD=1.4;
      if(!gap&&verseT>=VD){gap=true;gapStart=clock;verseT=0;}else if(gap&&verseT>=GD){gap=false;gapEnd=clock;verseT=0;verse=(verse+1)%5}
      nextGapIn=gap?0:VD-verseT;gapRing.material.opacity=gap?.9:Math.max(0,.55-(VD-verseT)*.4>0?.4*(1-(VD-verseT)/1.2):0);gapRing.scale.setScalar(gap?1+.15*Math.sin(clock*18):1);
      if(gap&&Math.floor((clock-gapStart)*30)===0)say('⚡ GAP! 지금 Space!',1.2)}
    else{gapRing.material.opacity=0;gap=false}
    /* 이동 */
    if(state==='play'||state==='won'){
      let ix=(keys['d']?1:0)-(keys['a']?1:0)+joy.x,iz=(keys['s']?1:0)-(keys['w']?1:0)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      const charging=phase===3&&spaceDown&&Math.hypot(P.x,P.z)<2.4&&P.ground;
      let sp=P.stun>0||charging?0:(P.mic?5.2:5.5);if(P.leap)sp=0;
      P.x+=(ix*sp+P.kx)*dt;P.z+=(iz*sp+P.kz)*dt;P.kx*=Math.pow(.003,dt);P.kz*=Math.pow(.003,dt);
      if(L>.1&&sp>0){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*14)}
      /* 도약(마이크 낚아채기) */
      if(P.leap){P.leap.t+=dt/.5;const k=Math.min(1,P.leap.t);P.x=P.leap.x0*(1-k);P.z=P.leap.z0*(1-k);P.y=Math.sin(k*Math.PI)*2.2;if(k>=1){P.x=P.z=0;P.y=0;micTaken()}}
      else{
        if(!P.ground){P.vy-=22*dt;P.y+=P.vy*dt;P.airT+=dt;if(P.y<=0){P.y=0;P.vy=0;P.ground=true;landed()}}
      }
      /* 충돌: 객차 안(복도) · 기둥 · 래퍼(1단계에서는 장애물) */
      P.x=Math.max(-CX+.8,Math.min(CX-.8,P.x));P.z=Math.max(-AZ+.5,Math.min(AZ-.5,P.z));
      if(P.y<.8)for(const [px,pz] of poles){const dx=P.x-px,dz=P.z-pz,d=Math.hypot(dx,dz);if(d<.7&&d>.001){P.x=px+dx/d*.7;P.z=pz+dz/d*.7}}
      if(!P.leap&&phase===1){const d=Math.hypot(P.x,P.z);if(d<1.5){P.x*=1.5/Math.max(d,.01);P.z*=1.5/Math.max(d,.01)}for(const r of rappers){const dx=P.x-r.x,dz=P.z-r.z,d2=Math.hypot(dx,dz);if(d2<1&&d2>.001){P.x=r.x+dx/d2;P.z=r.z+dz/d2}}}
      /* 마이크 드롭 충전 */
      if(charging){P.charge=Math.min(1.4,P.charge+dt)}else if(!(phase===3&&spaceDown))P.charge=Math.max(0,P.charge-dt*2);
      if(phase===3)goldBeam.material.opacity=.14+.08*Math.sin(clock*5)+P.charge*.15;
    }
    /* 래퍼 */
    const fanFrac=fans/PASS;const hypeP=fanFrac*100;const tier=hypeP<=30?1:hypeP<=70?2:3;
    if(tier!==lastTier){if(lastTier&&state==='play'&&tier>lastTier){say(tier===2?'👏 승객들이 고개를 끄덕이고 박수를 친다! 일부가 래퍼를 막아 준다':'🌊 객차 전체가 출렁인다! 중앙에 열기가 모인다 — 마이크 드롭 준비!',3);shake=.3}lastTier=tier}
    /* 엄호: 호응도 31%+ 부터 팬 승객이 래퍼의 진로를 가로막아 잠깐 발목을 잡는다 */
    blockT-=dt;if(tier>=2&&phase>=2&&phase<4&&state==='play'&&blockT<=0&&!pass.some(q=>q.blk)){const chasers=rappers.filter(r=>r.stun<=0);let best=null,bd=1e9;for(const r of chasers){const d=Math.hypot(P.x-r.x,P.z-r.z);if(d<bd&&d>1.0){bd=d;best=r}}
      if(best){const cs=pass.filter(q=>q.fan&&!q.blk).sort((a,b)=>Math.hypot(a.x-best.x,a.z-best.z)-Math.hypot(b.x-best.x,b.z-best.z))[0];if(cs){cs.blk={r:best,t:0};blockT=tier===3?2.2:3.6}else blockT=1}else blockT=.8}
    rappers.forEach((r,i)=>{
      if(phase===1){const a=i/5*6.28+clock*.0;r.hx=Math.cos(a)*1.9;r.hz=Math.sin(a)*1.9;r.x+=(r.hx-r.x)*Math.min(1,dt*6);r.z+=(r.hz-r.z)*Math.min(1,dt*6);
        const rapping=(state==='play'&&!gap&&verse===i);r.rapping=rapping;r.p.g.position.set(r.x,0,r.z);r.p.g.rotation.y=Math.atan2(-r.x,-r.z);pose(r.p,rapping?'sing':'idle',clock*(rapping?1.4:1)+r.ph);r.bub.visible=rapping;r.bub.position.set(r.x,3.5,r.z)}
      else if(phase>=2&&state==='play'){r.bub.visible=false;r.stun=Math.max(0,r.stun-dt);
        const joined=i<2||fans>=(i-1)*3;if(!joined){r.p.g.position.set(r.x,0,r.z);r.p.g.rotation.y=Math.atan2(P.x-r.x,P.z-r.z);pose(r.p,'idle',clock+r.ph);return}
        if(r.stun<=0){const dx=P.x-r.x,dz=P.z-r.z,d=Math.hypot(dx,dz)||1;const spd=r.speed*(1-.5*fanFrac)*(phase===3?.9:1);
          let ax=dx/d*spd,az=dz/d*spd;
          // 서로 겹치지 않게 · 기둥 피하기 · 팬은 길을 막는다(밀어냄)
          for(const o of rappers){if(o===r)continue;const ox=r.x-o.x,oz=r.z-o.z,od=Math.hypot(ox,oz);if(od<1.1&&od>.001){ax+=ox/od*2;az+=oz/od*2}}
          for(const [px,pz] of poles){const ox=r.x-px,oz=r.z-pz,od=Math.hypot(ox,oz);if(od<1.1&&od>.001){ax+=ox/od*3;az+=oz/od*3}}
          for(const q of pass){if(!q.fan)continue;const ox=r.x-q.x,oz=r.z-q.z,od=Math.hypot(ox,oz);if(od<1.5&&od>.001){ax+=ox/od*(4+fanFrac*3);az+=oz/od*(4+fanFrac*3)}}
          r.x+=ax*dt;r.z+=az*dt;r.x=Math.max(-CX+.8,Math.min(CX-.8,r.x));r.z=Math.max(-AZ+.5,Math.min(AZ-.5,r.z));
          // 마이크 뺏기: 땅에 있는 나에게 닿으면
          if(d<.95&&P.y<.4&&P.inv<=0&&P.ground&&!P.leap&&phase<4){P.hearts--;micHits++;P.inv=2.2;P.stun=.35;const a=Math.atan2(dz,dx);P.kx=Math.cos(a)*10;P.kz=Math.sin(a)*10;r.stun=2.6;shake=.4;say(`💢 마이크를 뺏길 뻔했다! (수비 ${P.hearts}/4)`,1.4);tone(100,.2,'triangle',.15,60);
            if(P.hearts<=0)micLoss()}}
        r.p.g.position.set(r.x,0,r.z);const ty=Math.atan2(P.x-r.x,P.z-r.z);r.p.g.rotation.y=ty;pose(r.p,r.stun>0?'flinch':'run',clock*1.3+r.ph)}
      else if(phase===4){r.bub.visible=false;r.p.g.position.set(r.x,0,r.z);pose(r.p,'sad',clock+r.ph)}
    });
    /* 바닥 박자 펄스 */
    if(phase>=2&&phase<4&&state==='play'){pulseT-=dt;if(pulseT<=0){pulseT=BEAT*2.8;const p=pulses.find(q=>!q.on);if(p){const s8=(Math.floor(beatClock/STEP)+4)%8;/* 약 1.4초 뒤 박자에 맞추기 */const ahead=2.3;const tt=beatClock+ahead;const sIdx=Math.round(tt/STEP);const kindStep=sIdx%8;p.kind=(kindStep===4)?1:0;p.hit=clock+(sIdx*STEP-beatClock);
        let bx=P.x,bz=0,bd=-1;for(let k=0;k<8;k++){const cx=Math.max(-CX+3,Math.min(CX-3,P.x+R(-4.5,4.5))),cz=R(-1.8,1.8);let md=1e9;for(const r of rappers)md=Math.min(md,Math.hypot(cx-r.x,cz-r.z));md=Math.min(md,Math.hypot(cx-P.x,cz-P.z)*.0+md);if(md>bd){bd=md;bx=cx;bz=cz}}p.x=bx;p.z=bz;p.on=true;p.done=false;p.g.visible=true;p.g.position.set(p.x,.08,p.z);const col=p.kind?0x4ac8ff:0xff8a3a;p.disc.material.color.setHex(col)}}}
    for(const p of pulses){if(!p.on)continue;const left=p.hit-clock;if(left<-.4){p.on=false;p.g.visible=false;continue}const k=Math.max(0,left)/2.3;p.ring.scale.setScalar(1+k*2.2);p.ring.material.opacity=left<.3?1:.8;p.disc.material.opacity=.3+.35*(1-k)}
    /* 승객/팬 */
    const wave=tier===3?Math.min(1,(hypeP-70)/10):0;
    for(const q of pass){
      if(q.fan){q.t=Math.min(1,q.t+dt*1.6);const tx=q.sx;let tz=q.side*(AZ-.55-fanFrac*.2);let by=0;
        if(q.blk){const b=q.blk,r=b.r;b.t+=dt;const ax=r.x+(P.x-r.x)*.35,az=r.z+(P.z-r.z)*.35;const dx=ax-q.x,dz=az-q.z,dd=Math.hypot(dx,dz)||1;const sp=Math.min(dd,8*dt);q.x+=dx/dd*sp;q.z+=dz/dd*sp;by=Math.abs(Math.sin(b.t*14))*.18;
          if(Math.hypot(r.x-q.x,r.z-q.z)<1.1){r.stun=Math.max(r.stun,tier===3?1.6:1.1);pop('막았다!',r.x,3,r.z,'#7aff6a');q.blk=null;tone(300,.12,'square',.1,200)}else if(b.t>2.6)q.blk=null}
        else{q.x+=(tx-q.x)*Math.min(1,dt*4);q.z+=(tz-q.z)*Math.min(1,dt*3.5)}
        q.p.g.position.set(q.x,Math.abs(Math.sin(clock*5.5+q.ph))*.16+by+(wave?Math.sin(clock*4.2+q.x*.55)*.22*wave:0),q.z);q.p.g.rotation.y=q.blk?Math.atan2(q.blk.r.x-q.x,q.blk.r.z-q.z):(q.side>0?Math.PI:0);pose(q.p,q.blk?'run':(Math.sin(clock*.7+q.ph)>0?'cheers':'dance'),clock*1.5+q.ph);
        if(q.fx>0){q.fx-=dt;flame(q.x,2.9,q.z,1);q.fl.material.opacity=Math.max(0,q.fx)*.9;q.fl.position.set(q.x,3.1,q.z)}else q.fl.material.opacity=0}
      else{q.x+=(q.sx-q.x)*Math.min(1,dt*4);q.z+=(q.sz-q.z)*Math.min(1,dt*4);
        const k=q.i%10;/* 단계별 표정: 1=무표정(고개 숙임) · 2=끄덕+박수 · 3=일어나 출렁 */
        let pn=q.pose;if(tier===1)pn=(q.pose==='sing'||q.pose==='idle')?'sit':q.pose;else if(tier===2)pn=(k<hypeP/10+1)?'clap':q.pose;else pn=(k%2===0)?'cheers':'clap';
        q.p.g.position.set(q.x,.55+(tier>=2&&pn!=='nap'?Math.abs(Math.sin(beatClock/BEAT*Math.PI+q.ph))*(tier===3?.18:.07):0)+(wave?Math.sin(clock*4.2+q.x*.55)*.2*wave:0),q.z);q.p.g.rotation.y=q.side>0?Math.PI:0;pose(q.p,pn,clock*(pn==='clap'||pn==='cheers'?2.2:(q.pose==='sing'?1.2:.6))+q.ph);
        try{if(q.p.head){q.p.head.rotation.x=tier===1?.38:.12+Math.abs(Math.sin(beatClock/BEAT*Math.PI+q.ph*.3))*(tier===2?.3:.4)}}catch(e){}q.fl.material.opacity=0}}
    /* 71%+: 중앙 스포트라이트 열기 */
    heat.material.opacity=tier===3?.35+.2*Math.sin(clock*6):0;heat.scale.setScalar(1+.12*Math.sin(clock*6)+wave*.4);heat2.material.opacity=tier===3?Math.max(0,.5-((clock*1.2)%1)*.5):0;heat2.scale.setScalar(1+((clock*1.2)%1)*3.2);
    spotL.intensity=tier===3?2.2+Math.sin(clock*8)*.5:tier===2?.9:.3;
    for(const f of fire)if(f.t>0){f.t-=dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.t)*.9;if(f.t<=0)f.m.visible=false}
    for(const c of conf)if(c.t>0){c.t-=dt;c.vy-=12*dt;c.m.position.x+=c.vx*dt;c.m.position.y+=c.vy*dt;c.m.position.z+=c.vz*dt;c.m.rotation.x+=6*dt;c.m.rotation.z+=5*dt;if(c.t<=0||c.m.position.y<0)c.m.visible=false}
    /* 창밖 불빛 · 천장 조명 깜빡임 */
    for(const s of streaks){s.m.position.x-=s.sp*dt;if(s.m.position.x<-CX-4)s.m.position.x=CX+4}
    lamps.forEach((l,i)=>{const f=Math.sin(clock*.9+i*1.7)>.93||Math.sin(clock*13+i*5)>.985;l.material.color.setHex(f?0x2a2e34:(i%3===0?0x7a8f88:0xb8d0c0))});
    nL1.intensity=1.0+.35*Math.sin(clock*3.1)+(Math.sin(clock*17)>.96?-.8:0);nL2.intensity=1.0+.35*Math.sin(clock*2.3+1)+(Math.sin(clock*13+2)>.96?-.8:0);vinyl.forEach((v,i)=>v.rotation.z=clock*(1.5+i*.2));
    /* 승리 연출 */
    if(state==='won'){winT+=dt;mic.visible=true;mic.rotation.z=Math.min(1.5,winT*3);mic.position.set(0,Math.max(.25,2.3-winT*4.5),0);if(winT>2.8&&!end)finish(true)}
    else{mic.position.y=2.3+Math.sin(clock*2)*.1;mic.rotation.y=clock;mic.rotation.z=0}
    /* 내 모습 */
    me.g.position.set(P.x,P.y,P.z);me.g.rotation.y=P.yaw;
    const mv=(keys['w']||keys['a']||keys['s']||keys['d'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&!end.stats.win){me.g.rotation.x=-Math.PI/2;me.g.position.y=.3;pose(me,'idle',0)}
    else if(state==='won')pose(me,'cheers',clock*3);
    else if(P.stun>0)pose(me,'flinch',(.22+.73*Math.min(1,1-P.stun/.8))*2);
    else if(!P.ground||P.leap)pose(me,'jack',clock*8);
    else if(phase===3&&spaceDown&&Math.hypot(P.x,P.z)<2.4)pose(me,'sing',clock*2);
    else if(mv){P.ft+=dt;pose(me,'run',P.ft)}else pose(me,P.mic?'sing':'idle',clock);
    me.g.visible=!(P.inv>0&&Math.floor(clock*16)%2===0);
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.9;sy=(Math.random()-.5)*shake*.6}
    const kc=Math.min(1,dt*4.5),tx=Math.max(-CX+8,Math.min(CX-8,P.x*.8));cam.position.x+=(tx+sx-cam.position.x)*kc;
    const need=15,asp=cam.aspect,dist=Math.max(17,need/(Math.tan(cam.fov*Math.PI/360)*asp)*.55);
    cam.position.y=dist*.9+sy;cam.position.z=dist*.46+P.z*.2;cam.lookAt(cam.position.x,0,P.z*.3);
    /* HUD */
    phE.textContent=phase===1?'① 틈새 파고들기':phase===2?'② 바운스 스텝':phase===3?'③ 마이크 드롭':'🎤 사이퍼 종결';
    hpE.textContent=P.mic?'🎤 수비 '+'♥'.repeat(Math.max(0,P.hearts))+'♡'.repeat(4-Math.max(0,P.hearts)):'🎤 마이크는 중앙에';const hype=Math.round(fans/PASS*100);fnE.textContent=`🔥 호응도 ${hype}% (${fans}/${PASS}명) · ${tier===1?'무표정':tier===2?'들썩':'열광'}${phase<=2?' · 80%에서 마이크 드롭':''}`;
    fbE.style.width=Math.min(100,hype)+'%';
    subE.textContent=phase===1?(gap?'⚡ 지금이다! Space!':`${verse+1}번 래퍼의 벌스… 비트가 비는 순간을 노려라`):phase===2?'착지 순간에 링이 맞게 점프! 래퍼에게 닿지 마라':phase===3?'황금 원 위에서 Space 길게 → 떼기':'';
    cbE.style.width=(phase===3?Math.min(100,P.charge/1*100):0)+'%';cbE.parentElement.style.opacity=phase===3?1:0;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.04,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[래퍼 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  rappers.forEach((r,i)=>{const a=i/5*6.28;r.hx=Math.cos(a)*1.9;r.hz=Math.sin(a)*1.9;r.x=r.hx;r.z=r.hz});
  window.__rapDbg={setFans(n){pass.forEach((q,i)=>{q.fan=i<n;q.t=1});fans=n;if(phase<2)micTaken()},P,rappers,pass,pulses,get phase(){return phase},get fans(){return fans},get state(){return state},get gap(){return gap},get clock(){return clock},get perfect(){return perfect},get good(){return good},get micHits(){return micHits},get micLost(){return micLost},get beatClock(){return beatClock},get nextGapIn(){return nextGapIn},step,keys,spaceDn,spaceUp,STEP,BEAT,NEED,get verse(){return verse}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="rg1" cx="50%" cy="46%" r="70%"><stop offset="0" stop-color="#2a1a44"/><stop offset=".6" stop-color="#120a22"/><stop offset="1" stop-color="#05030a"/></radialGradient>
<linearGradient id="rg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1226"/><stop offset="1" stop-color="#0a0612"/></linearGradient>
<filter id="rgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="rgs"><feGaussianBlur stdDeviation="2"/></filter>
<radialGradient id="rvig" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#rg1)"/>
<!-- 객차 안쪽: 좌우 벽 · 천장 · 바닥 (소실점 400,250) -->
<polygon points="0,0 800,0 560,190 240,190" fill="#0e0a18"/>
<polygon points="0,600 800,600 560,330 240,330" fill="#0b0712"/>
<polygon points="0,0 240,190 240,330 0,600" fill="url(#rg2)"/>
<polygon points="800,0 560,190 560,330 800,600" fill="url(#rg2)"/>
<rect x="240" y="190" width="320" height="140" fill="#0a0612"/>
<g stroke="#3a2a58" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/></g>
<!-- 바닥 줄 -->
<g stroke="#2a1c44" stroke-width="1.2" opacity=".7"><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="360" x2="540" y2="360"/><line x1="230" y1="420" x2="570" y2="420"/><line x1="170" y1="510" x2="630" y2="510"/></g>
<!-- 창문 네온 -->
<g filter="url(#rgl)"><polygon points="40,90 130,150 130,300 40,380" fill="none" stroke="#9a4aff" stroke-width="3"/><polygon points="160,168 215,205 215,300 160,340" fill="none" stroke="#9a4aff" stroke-width="2.5" opacity=".8"/>
<polygon points="760,90 670,150 670,300 760,380" fill="none" stroke="#ff4aa0" stroke-width="3"/><polygon points="640,168 585,205 585,300 640,340" fill="none" stroke="#ff4aa0" stroke-width="2.5" opacity=".8"/></g>
<!-- 천장 형광등 -->
<g fill="#cfe8ff" opacity=".8"><polygon points="330,30 470,30 450,60 350,60" opacity=".35"/><rect x="372" y="150" width="56" height="5" opacity=".7"/><rect x="386" y="178" width="28" height="3" opacity=".5"/></g>
<!-- 네온 간판 LAST TRAIN -->
<g transform="rotate(-6 640 70)" filter="url(#rgl)"><text x="640" y="82" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="58" fill="#ffb42a" stroke="#ff8a1a" stroke-width="2" letter-spacing="3">LAST TRAIN</text></g>
<!-- 그래피티 -->
<g transform="rotate(-8 720 330)" filter="url(#rgl)" opacity=".95"><text x="715" y="316" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="46" fill="#b86aff" stroke="#6a2ac0" stroke-width="2">RAP</text><text x="715" y="362" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="40" fill="#b86aff" stroke="#6a2ac0" stroke-width="2">CYPHER</text></g>
<g transform="rotate(7 90 450)" opacity=".7" filter="url(#rgl)"><text x="90" y="450" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="40" fill="#2ad8ff">FLOW</text></g>
<!-- 중앙 무대 + 붐박스 + 마이크 -->
<ellipse cx="400" cy="470" rx="190" ry="40" fill="none" stroke="#ffc83a" stroke-width="3" opacity=".7" filter="url(#rgl)"/><ellipse cx="400" cy="470" rx="130" ry="26" fill="none" stroke="#ffc83a" stroke-width="2.5" opacity=".9" filter="url(#rgl)"/><ellipse cx="400" cy="470" rx="70" ry="14" fill="#ffc83a" opacity=".25"/>
<polygon points="300,440 500,440 540,480 260,480" fill="#1a1230" stroke="#3a2a58"/><rect x="260" y="480" width="280" height="22" fill="#100a20" stroke="#3a2a58"/>
<g><rect x="440" y="395" width="64" height="40" rx="5" fill="#241a38" stroke="#ffc83a" stroke-width="2"/><circle cx="458" cy="416" r="11" fill="none" stroke="#ffc83a" stroke-width="2"/><circle cx="486" cy="416" r="11" fill="none" stroke="#ffc83a" stroke-width="2"/><rect x="460" y="399" width="24" height="6" fill="#ffc83a" opacity=".6"/></g>
<g stroke="#8a8aa0" stroke-width="3"><line x1="400" y1="440" x2="400" y2="330"/></g><ellipse cx="400" cy="318" rx="11" ry="14" fill="#c8c8d8"/><ellipse cx="400" cy="318" rx="14" ry="17" fill="none" stroke="#ffc83a" stroke-width="1.5" opacity=".6" filter="url(#rgl)"/>
<!-- 후드 실루엣 래퍼들 (눈이 빛난다) -->
<g fill="#07050c" stroke="#1c1430" stroke-width="2">
<path d="M575,360 q-4,-60 36,-62 q40,2 36,62 l8,110 h-90z"/><path d="M165,372 q-4,-56 34,-58 q38,2 34,58 l8,100 h-86z"/><path d="M485,330 q-3,-40 24,-42 q27,2 24,42 l6,70 h-60z"/><path d="M262,336 q-3,-40 24,-42 q27,2 24,42 l6,70 h-60z"/></g>
<g fill="#ffd23a" filter="url(#rgl)"><ellipse cx="601" cy="332" rx="4.5" ry="2.4"/><ellipse cx="623" cy="332" rx="4.5" ry="2.4"/><ellipse cx="190" cy="346" rx="4" ry="2.2"/><ellipse cx="210" cy="346" rx="4" ry="2.2"/></g>
<!-- 캡·헤드폰 -->
<g fill="#1c1430" stroke="#4a3a70" stroke-width="2"><path d="M570,310 q42,-34 84,0 l-2,8 h-80z"/><rect x="640" y="316" width="34" height="7" rx="3"/><path d="M158,322 q38,-30 76,0 l-2,8 h-72z"/></g>
<g fill="none" stroke="#ff4aa0" stroke-width="4" filter="url(#rgl)"><path d="M497,304 q10,-18 24,-18 q14,0 24,18"/><path d="M278,310 q10,-18 24,-18 q14,0 24,18"/></g>
<!-- 바닥 링들 -->
<g fill="none" stroke="#ff8a3a" stroke-width="2" opacity=".6"><ellipse cx="170" cy="540" rx="70" ry="14"/><ellipse cx="640" cy="545" rx="80" ry="16"/><ellipse cx="300" cy="400" rx="36" ry="7"/></g>
<rect width="800" height="600" fill="url(#rvig)"/></svg></div><div class="ic"><div class="ihd"><span class="tag">LAST TRAIN CYPHER</span><h2>🎤 래퍼 게임</h2></div><p class="lead">막차 사이퍼! 마이크를 뺏고, 지키고, 승객 모두를 <b>내 팬</b>으로 만들어라.</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 로 맴돌다가 비트가 비는 순간(<b>GAP!</b>) <b>Space</b> 로 도약해 마이크를 낚아챈다</span></li><li><i>2</i><span>바닥 링이 줄어드는 박자에 맞춰 <b>점프·착지</b> → 승객이 팬이 된다. 래퍼에게 닿지 마라</span></li><li><i>3</i><span>호응도 <b>80%</b>가 되면 황금 원에서 <b>Space 길게 → 떼기</b> = 마이크 드롭!</span></li><li class="w"><i>!</i><span>마이크를 3번 뺏기면 실패 · 시간 제한 없음</span></li></ul></div>`,'▶ 막차에 오른다',()=>{state='play';say('🚇 막차 사이퍼 — 래퍼의 벌스가 끝날 때를 노려라',2.8)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_rapper={title:'래퍼 게임',run};
})();
