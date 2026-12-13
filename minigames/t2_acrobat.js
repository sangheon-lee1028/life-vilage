/* ===== 🎪 곡예사 게임 — 공중그네 진자 운동과 공중제비 (직업별 미니게임 · 곡예사 3→4단계) =====
 * 3D 측면 스윙 플랫포머. 곡예사는 인생 마을에서 고른 캐릭터 그대로.
 * 서커스 천막 꼭대기에 매달린 공중그네들을 갈아타며 천장의 왕관(목표 플랫폼)까지 올라간다. 비어 있는 그네는 제멋대로 흔들린다.
 * 조작: A / D = 그네에 매달린 채 리듬에 맞춰 눌러 스윙 폭을 키운다(진자) · Space = 놓고 날아간다(공중제비)
 *   · 공중에서 W = 몸을 말아 회전을 빠르게, S = 몸을 펴서 회전을 늦춘다.
 *   · 몸이 거의 똑바로 선 채로 다음 그네에 손이 닿으면 잡는다. 거꾸로 닿으면 놓친다! 착지도 똑바로 서야 한다.
 *   · 회전을 많이 하고 잡을수록 관객 환호가 커진다. 떨어지면 안전 그물이 받아 주고, 마지막으로 잡았던 그네로 돌아간다.
 * 마지막 그네에서 천장 중앙의 왕관 플랫폼에 똑바로 착지하면 성공. 시간 제한 없음.
 * 점수: 800 + 점프마다 환호(회전 2번 이상 100 · 1번 60 · 0번 30) + 추락 보너스(400 − 추락 ×80, 최소 0). 등급 S 1700 · A 1400 · B 1100 · C 완주만 해도 */
(function(){
const GRADES=[['S',1700],['A',1400],['B',1100],['C',0]];
const G=14;
/* 그네: 맨 아래 막대의 위치(x,y) · 줄 길이 L · 혼자 흔들릴 때의 폭 A · 속도 w */
const NODES=[
 {x:-18,y:8,L:6,A:.14,w:1.45,ph:0},
 {x:-9,y:12,L:6,A:.36,w:1.5,ph:1.1},
 {x:0,y:15.5,L:6.4,A:.36,w:1.45,ph:2.3},
 {x:-8.5,y:19.5,L:5.8,A:.38,w:1.5,ph:.4},
 {x:1,y:23,L:6.2,A:.36,w:1.5,ph:3.1},
 {x:-7,y:27,L:6,A:.38,w:1.5,ph:1.7},
 {x:2,y:31,L:6.2,A:.36,w:1.5,ph:.9},
 {x:-7,y:35,L:6,A:.38,w:1.55,ph:2.2},
 {x:2,y:39,L:6.2,A:.36,w:1.45,ph:1.4}];
const GOAL={x:-3.5,y:42.5,hw:6};
const SCL=1.5,CATCH_R=2.9,UPRIGHT=1.4,BODY=1.5*SCL,RIGHT_FLOOR=1.4*SCL;   // 곡예사를 1.5배로 키워 멀리서도 잘 보이게
const CSS=`#mgAcro{position:absolute;inset:0;background:#140a1c;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgAcro canvas{display:block;width:100%;height:100%}
#mgAcro .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgAcro .row{display:flex;justify-content:space-between;font-size:19px}
#mgAcro .bar{height:12px;border-radius:6px;background:rgba(0,0,0,.5);border:2px solid rgba(255,255,255,.5);overflow:hidden;margin-top:5px}
#mgAcro .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd86a,#ff6a4a);transition:width .12s}
#mgAcro .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}
#mgAcro .msg.on{opacity:1}
#mgAcro .pop{position:absolute;pointer-events:none;font-size:22px;font-weight:700;text-shadow:0 2px 4px #000;animation:apop 1.3s ease-out forwards;transform:translate(-50%,-50%);white-space:nowrap}
@keyframes apop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-60px}}
#mgAcro .keys{position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));text-align:center;font-size:14px;opacity:.85;text-shadow:0 2px 6px #000;pointer-events:none}
#mgAcro .ov{position:absolute;inset:0;background:rgba(20,8,30,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgAcro .ov h2{margin:0;font-size:32px;color:#ffd878}
#mgAcro .ov{--a:#ffd23a;--b:#ff6a7a}
#mgAcro .ov{overflow-x:hidden;overflow-y:auto}
#mgAcro .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgAcro .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgAcro .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgAcro .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgAcro .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgAcro .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgAcro .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgAcro .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgAcro .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgAcro .ic ul.rl li.w{border-left-color:var(--b)}
#mgAcro .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgAcro .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgAcro .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgAcro .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgAcro .ihd{gap:8px;margin-bottom:4px}
#mgAcro .ic h2{font-size:52px}
#mgAcro .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgAcro .ic ul.rl{gap:14px}
#mgAcro .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgAcro .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgAcro .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgAcro .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgAcro .ov{padding:20px 16px 44px}#mgAcro .ic{gap:10px;padding:26px 22px 22px}#mgAcro .ic h2{font-size:34px}#mgAcro .ic p.lead{font-size:18px;line-height:1.4}#mgAcro .ic ul.rl{gap:6px}#mgAcro .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgAcro .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgAcro .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgAcro .ic h2{font-size:36px}#mgAcro .ic ul.rl li{font-size:16px}}
#mgAcro .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgAcro .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgAcro .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgAcro .ov b{font-weight:800;color:#fff3b0}
#mgAcro .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgAcro .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgAcro .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgAcro .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgAcro .ov .k{font-size:15px;color:#ffe9b8}
#mgAcro button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffd878;color:#2a1a04;cursor:pointer}
#mgAcro .tp{position:absolute;bottom:max(14px,env(safe-area-inset-bottom));display:none;gap:8px}
#mgAcro .tp.l{left:max(14px,env(safe-area-inset-left))}#mgAcro .tp.r{right:max(14px,env(safe-area-inset-right))}
#mgAcro .tp div{width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;font-size:19px}
@media (pointer:coarse){#mgAcro .tp{display:flex}#mgAcro .keys{display:none}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const wrap_=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}

/* ---- 물리(렌더와 분리: 시험용으로도 쓴다) ---- */
function nodeAngle(n,t){return n.A*Math.sin(n.w*t+n.ph)}
function nodeOmega(n,t){return n.A*n.w*Math.cos(n.w*t+n.ph)}
function hangCOM(n,th){const r=n.L+BODY;return{x:n.x+r*Math.sin(th),y:n.y+n.L-r*Math.cos(th)}}
function handsOf(x,y,phi){return{x:x-Math.sin(phi)*BODY,y:y+Math.cos(phi)*BODY}}
/* 날아가기 한 걸음: 위치·속도·회전 갱신 */
function flyStep(st,dt){st.vy-=G*dt;st.x+=st.vx*dt;st.y+=st.vy*dt;st.phi+=st.spin*st.dir*dt}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgAcroCss')){const s=document.createElement('style');s.id='mgAcroCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgAcro';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);const cvs=renderer.domElement;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x140a1c);scene.fog=new THREE.Fog(0x140a1c,60,120);
  const cam=new THREE.PerspectiveCamera(46,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xffe8d0,0x3a2048,.9));
  const key=new THREE.DirectionalLight(0xfff0d8,.6);key.position.set(6,30,30);scene.add(key);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const tex=softTex();

  /* ---- 서커스 천막 속: 줄무늬 천 · 관객 · 그물 ---- */
  const stripe=canvasTex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4ecdc':'#c0283a';g.fillRect(i*32,0,32,h)}const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(10,4,20,.1)');gr.addColorStop(.7,'rgba(10,4,20,.25)');gr.addColorStop(1,'rgba(10,4,20,.7)');g.fillStyle=gr;g.fillRect(0,0,w,h)},6,1);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(220,140),new THREE.MeshLambertMaterial({map:stripe}));back.position.set(0,44,-14);scene.add(back);
  for(const sx of[-1,1]){const side=new THREE.Mesh(new THREE.PlaneGeometry(40,140),new THREE.MeshLambertMaterial({map:stripe,side:THREE.DoubleSide}));side.rotation.y=sx*Math.PI/2.6;side.position.set(sx*38,44,-2);scene.add(side)}
  const ringFloor=new THREE.Mesh(new THREE.CircleGeometry(30,40),new THREE.MeshLambertMaterial({color:0x8a1a2a}));ringFloor.rotation.x=-Math.PI/2;ringFloor.position.set(0,0,-4);scene.add(ringFloor);
  const ringEdge=new THREE.Mesh(new THREE.RingGeometry(29,30.6,48),new THREE.MeshBasicMaterial({color:0xe8c050,side:THREE.DoubleSide}));ringEdge.rotation.x=-Math.PI/2;ringEdge.position.set(0,.02,-4);scene.add(ringEdge);
  /* 안전 그물 */
  const net=new THREE.Mesh(new THREE.PlaneGeometry(70,16),new THREE.MeshBasicMaterial({map:canvasTex(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*8,0);g.lineTo(i*8,h);g.stroke();g.beginPath();g.moveTo(0,i*8);g.lineTo(w,i*8);g.stroke()}},28,6),transparent:true,side:THREE.DoubleSide,depthWrite:false}));net.rotation.x=-Math.PI/2;net.position.set(0,1.2,2);scene.add(net);
  for(const sx of[-1,1])BX(.5,2.6,16,M(0xe8c050),sx*35,1.3,2);
  /* 관객석: 링 가장자리 아래쪽에 앉은 진짜 사람 관객(2줄) — 공연을 올려다보며 박수 친다 */
  const aud=[];const audTop=[0x2a2a4a,0x7a2a3a,0x2a5a4a,0xa07a3a,0x4a3a7a,0x3a5a8a,0x8a4a2a,0x5a5a6a,0xb04a5a,0x3a7a7a];
  const mkAud=(x,y,z,k)=>{const male=Math.random()<.5;let p=null;try{p=W3.person?W3.person({male,age:Math.round(18+Math.random()*8),skin:[0xffdcc0,0xf6cfa8,0xeab88f][k%3],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a,0xcfa23a,0x6a2a1a][(k*2)%6],outfit:{top:audTop[(k*3)%10],jacket:k%3===0?audTop[(k+4)%10]:null,bottom:0x2a2a36,shoe:0x1a1a1a,skirt:!male&&k%2===0}}):null}catch(e){p=null}
    const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(1.7);scene.add(g);
    const chair=new THREE.Mesh(new THREE.BoxGeometry(1.2,.5,.9),M(0x5a0a1a));chair.position.y=.25;g.add(chair);const back=new THREE.Mesh(new THREE.BoxGeometry(1.2,.9,.18),M(0x5a0a1a));back.position.set(0,.85,-.45);g.add(back);
    if(p){p.g.position.set(0,.5,.05);p.g.rotation.y=0;g.add(p.g);p.g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
    aud.push({g,p,ph:Math.random()*6,by:y})};
  let ak=0;for(let row=0;row<2;row++)for(let i=0;i<13;i++){mkAud(-27+i*4.5+(row%2)*2.2,.2+row*1.7,-5.5-row*3.2,ak++)}
  for(const [y,z] of[[.9,-5],[2.6,-8.4]])BX(64,.5,1.4,M(0x4a0a18),0,y,z);
  /* 스포트라이트 빛줄기 */
  const beams=[];for(const [x,col] of[[-22,0xffe0a0],[0,0xffd0ff],[20,0xa0e0ff]]){const b=new THREE.Mesh(new THREE.ConeGeometry(7,52,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));b.position.set(x,24,-2);scene.add(b);beams.push(b)}
  const ropeTex=(()=>{const t=canvasTex(32,64,(g,w,h)=>{g.fillStyle='#fff2c8';g.fillRect(0,0,w,h);g.fillStyle='#d8383a';for(let y=-32;y<h+32;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+10);g.lineTo(w,y+18);g.lineTo(0,y+8);g.closePath();g.fill()}});return t})();
  /* 천막 장식: 삼각 깃발 줄 + 별빛 */
  const flags=[];for(const [y0,z,sag] of[[40,-12,3],[28,-12,3.2],[16,-12,3.4]]){for(let i=0;i<26;i++){const x=-42+i*3.3,y=y0-Math.sin(i/25*Math.PI)*sag;const f=new THREE.Mesh(new THREE.ConeGeometry(.8,1.7,3),new THREE.MeshBasicMaterial({color:[0xffd23f,0xff5a7a,0x4ac8ff,0x7aff9a,0xffffff][(i+Math.floor(y0))%5]}));f.position.set(x,y-.7,z);f.rotation.z=Math.PI;f.rotation.y=Math.PI/2*0;scene.add(f);flags.push(f)}const rp=new THREE.Mesh(new THREE.BoxGeometry(86,.12,.12),new THREE.MeshBasicMaterial({color:0x3a2a1a}));rp.position.set(0,y0-.3,z);scene.add(rp)}
  const stars=[];for(let i=0;i<46;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xfff0c0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.5}));m.scale.set(.9,.9,1);m.position.set(R(-40,40),R(6,60),R(-10,-3));scene.add(m);stars.push({m,ph:Math.random()*6})}
  /* 그네: 줄 + 막대 + 천막 꼭대기의 매듭 */
  const nodes=NODES.map((n,i)=>{const g=new THREE.Group();scene.add(g);
    const ropeL=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,1,8),new THREE.MeshBasicMaterial({map:ropeTex.clone(),color:0xffffff}));const ropeR=ropeL.clone();g.add(ropeL,ropeR);
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,3.6,12),new THREE.MeshBasicMaterial({color:0xffc83a}));bar.rotation.x=Math.PI/2;g.add(bar);
    const knot=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({color:0xff6a4a}));g.add(knot);
    const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffe0a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));halo.scale.set(5.4,5.4,1);g.add(halo);
    return{i,n,g,ropeL,ropeR,bar,knot,halo,th:0,om:0}});
  /* 다음 목표 표시: 목표 그네 위에서 깜빡이는 화살표 */
  const arrow=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(64,64,(g)=>{g.fillStyle='#ffe24a';g.strokeStyle='#7a2a10';g.lineWidth=5;g.beginPath();g.moveTo(32,56);g.lineTo(8,18);g.lineTo(24,18);g.lineTo(24,4);g.lineTo(40,4);g.lineTo(40,18);g.lineTo(56,18);g.closePath();g.fill();g.stroke()}),transparent:true,depthWrite:false}));arrow.scale.set(2.6,2.6,1);scene.add(arrow);arrow.visible=false;
  /* 목표: 천장 중앙 왕관 플랫폼 */
  const goal=new THREE.Group();goal.position.set(GOAL.x,GOAL.y,0);scene.add(goal);
  BX(GOAL.hw*2,.7,3.2,M(0xe0b040,{emissive:0x403008}),0,-.35,0,goal);BX(GOAL.hw*2+.4,.25,3.6,M(0x8a1a2a),0,-.82,0,goal);
  const crown=new THREE.Group();crown.position.set(0,6.4,0);goal.add(crown);crown.scale.setScalar(1.2);const cb=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.5,1,5,1,true),new THREE.MeshLambertMaterial({color:0xffd040,emissive:0x604010,side:THREE.DoubleSide}));crown.add(cb);for(let i=0;i<5;i++){const a=i/5*6.283;const sp=new THREE.Mesh(new THREE.ConeGeometry(.28,.8,5),new THREE.MeshLambertMaterial({color:0xffd040,emissive:0x604010}));sp.position.set(Math.cos(a)*1.3,.85,Math.sin(a)*1.3);crown.add(sp);const gm=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:[0xff4a6a,0x4aa8ff,0x4aff9a][i%3]}));gm.position.set(Math.cos(a)*1.3,1.35,Math.sin(a)*1.3);crown.add(gm)}
  const crownGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffe080,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));crownGlow.scale.set(10,10,1);crownGlow.position.y=6.6;goal.add(crownGlow);
  const gLight=new THREE.PointLight(0xffe080,1.6,24);gLight.position.set(GOAL.x,GOAL.y+3,3);scene.add(gLight);

  const conf=[];for(let i=0;i<90;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.45,.28),new THREE.MeshBasicMaterial({color:[0xff4a6a,0xffd23f,0x4ac8ff,0x7aff9a,0xffffff,0xc07aff][i%6],side:THREE.DoubleSide}));m.visible=false;scene.add(m);conf.push({m,vx:0,vy:0,rx:0,rz:0,t:0})}
  let cI=0;const confetti=(x,y,n,spd)=>{for(let i=0;i<n;i++){const c=conf[cI++%conf.length];c.m.visible=true;c.m.position.set(x+R(-1,1),y+R(-.5,.5),R(-1,2));const a=R(0,6.28),v=R(3,spd||9);c.vx=Math.cos(a)*v;c.vy=Math.abs(Math.sin(a))*v*.9+R(1,4);c.rx=R(-8,8);c.rz=R(-8,8);c.t=R(1.4,2.4)}};
  const chalk=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffffff,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);chalk.push({s,t:0,vx:0,vy:0})}
  let kI=0;const chalkPuff=(x,y)=>{for(let i=0;i<7;i++){const c=chalk[kI++%chalk.length];c.s.visible=true;c.s.position.set(x,y,0);c.vx=R(-2.5,2.5);c.vy=R(-1,2.5);c.t=.7;c.s.scale.setScalar(R(.8,1.6))}};
  const dots=[];for(let i=0;i<16;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));s.scale.set(.9,.9,1);s.visible=false;scene.add(s);dots.push(s)}
  const spot=new THREE.Mesh(new THREE.ConeGeometry(6,70,24,1,true),new THREE.MeshBasicMaterial({color:0xfff0d0,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(spot);
  /* ---- 곡예사 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=()=>{const g=new THREE.Group();BX(.7,1.1,.4,M(0xd8383a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'곡예사',noProp:true,outfit:Object.assign({},SS.outfit||{},{top:0xd8383a,jacket:null,tie:null,ribbon:null,bottom:0xf4ecdc,shoe:0xe8c050,skirt:false})})||stub();
  const pivot=new THREE.Group();scene.add(pivot);pivot.add(me.g);me.g.scale.setScalar(SCL);me.g.position.set(0,-1.1*SCL,0);   // 몸의 중심(허리) 둘레로 회전한다
  me.g.rotation.y=0;
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const trail=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffd878,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));s.scale.set(1.2,1.2,1);scene.add(s);trail.push({s,x:0,y:0,t:0})}

  /* ---- 상태 ---- */
  const st={mode:'hang',node:0,th:0,om:0,x:0,y:0,vx:0,vy:0,phi:0,spin:0,dir:1,flips:0,lastNode:0,from:-1,fromT:0,cool:0,t:0};
  let slow=0,clock=0,state='ready',end=null,raf=0,last=performance.now(),cleaned=false,falls=0,jumps=0,cheerSum=0,cheer=0,shake=0,landT=-1,msgT=0,keys={},jumpScores=[];
  const keysDown=k=>keys[k]?1:0;
  function nodeState(i,t){const n=NODES[i];return{th:nodeAngle(n,t),om:nodeOmega(n,t)}}
  function grab(i,vx,vy){const n=NODES[i];const ns=nodeState(i,clock);const tr=handsOf(st.x,st.y,st.phi);
    st.mode='hang';st.node=i;st.lastNode=i;st.th=ns.th;
    const tx=Math.cos(st.th),ty=Math.sin(st.th);st.om=ns.om+.3*((vx||0)*tx+(vy||0)*ty)/n.L;st.om=Math.max(-2.3,Math.min(2.3,st.om));
    st.phi=st.th;st.spin=0;st.cool=0}
  function release(){
    const n=NODES[st.node],th=st.th,om=st.om;const sp=n.L*om;const dirx=Math.cos(th),diry=Math.sin(th);
    const com=hangCOM(n,th);st.x=com.x;st.y=com.y;st.vx=sp*dirx*1.25;st.vy=sp*diry*1.25+3.2;
    chalkPuff(com.x,com.y+BODY);st.dir=om>=0?1:-1;st.phi=th;st.spin=4.6;st.mode='fly';st.from=st.node;st.fromT=.35;st.flips=0;st.phi0=th;st.cool=.35;jumps++;hudMsg(st.dir>0?'':'');
    wind(.9)}
  function hudMsg(){}
  /* 효과음 */
  let AC=null;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC}catch(e){return null}};
  function tone(f,d,type,v,slide){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.1,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}
  function noise(d,v,fl){const a=ac();if(!a)return;const t=a.currentTime,len=Math.floor(a.sampleRate*d),buf=a.createBuffer(1,len,a.sampleRate),dt_=buf.getChannelData(0);for(let i=0;i<len;i++)dt_[i]=(Math.random()*2-1)*(1-i/len);const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fl||1200;const g=a.createGain();g.gain.value=v||.1;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  const wind=(v)=>noise(.5,.07*v,900),drum=()=>{for(let i=0;i<14;i++)setTimeout(()=>{noise(.08,.1,260);tone(120,.07,'triangle',.1,80)},i*70);setTimeout(()=>{tone(220,.6,'sine',.18);tone(330,.5,'sine',.1);noise(.4,.12,2400)},1000)};
  const cheerSnd=(k)=>{noise(.5,.05+k*.03,1800);tone(520+k*140,.3,'sine',.08)};
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="hh"></b><b class="ff"></b></div><div class="bar"><i></i></div>';wrap.appendChild(hud);
  const hhE=hud.querySelector('.hh'),ffE=hud.querySelector('.ff'),barE=hud.querySelector('.bar i');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const flipE=document.createElement('div');flipE.style.cssText='position:absolute;left:0;right:0;top:34%;text-align:center;font-size:44px;font-weight:700;color:#ffe070;text-shadow:0 4px 12px #000,0 0 22px #ff8a2a;pointer-events:none;opacity:0;transition:opacity .15s';wrap.appendChild(flipE);
  const keysE=document.createElement('div');keysE.className='keys';keysE.textContent='A/D 스윙 · Space 놓기 · (공중) W 말기 · S 펴기';wrap.appendChild(keysE);
  const mk=(cls,items)=>{const d=document.createElement('div');d.className='tp '+cls;items.forEach(([k,t])=>{const e=document.createElement('div');e.textContent=t;const on=ev=>{ev.preventDefault();keys[k]=1;if(k===' ')doSpace()},off=ev=>{keys[k]=0};e.addEventListener('pointerdown',on);e.addEventListener('pointerup',off);e.addEventListener('pointercancel',off);e.addEventListener('pointerleave',off);d.appendChild(e)});wrap.appendChild(d)};
  mk('l',[['a','◀ A'],['d','D ▶']]);mk('r',[['w','말기'],['s','펴기'],[' ','놓기']]);
  const v3=new THREE.Vector3();
  const pop=(t,x,y,col)=>{const r=cvs.getBoundingClientRect();v3.set(x,y,0).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),1350)};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const cp={x:-20,y:8};cam.position.set(-20,10,36);
  const kd=e=>{const k=e.key.toLowerCase();if(['a','d','w','s',' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){e.preventDefault();e.stopPropagation()}const m={arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s'};const kk=m[k]||k;if(!keys[kk]&&kk===' ')doSpace();keys[kk]=1};
  const ku=e=>{const m={arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s'};const k=e.key.toLowerCase();keys[m[k]||k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  function doSpace(){if(state==='play'&&st.mode==='hang')release()}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  function finish(){
    if(end)return;state='over';const bonus=Math.max(0,400-falls*80);const sc=Math.round(800+cheerSum+bonus);const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{win:true,falls,jumps,cheer:cheerSum}};
    setTimeout(()=>overlay(`<h2>👑 왕관을 차지했다!</h2><p>천막 꼭대기의 왕관 위에 똑바로 섰다. 객석이 떠나갈 듯한 환호!</p><p class="k">등급 <b style="font-size:34px;color:#ffd878">${g}</b> · ${sc}점<br>점프 ${jumps}번 · 환호 ${cheerSum}점 · 추락 ${falls}번</p>`,'▶ 결과 받기',done),900)}
  /* 비디오: 그네 위치 갱신 */
  function placeNode(nd){const n=nd.n;const th=nd.th;const px=n.x,py=n.y+n.L;const bx=px+n.L*Math.sin(th),by=py-n.L*Math.cos(th);
    const len=n.L;const mx=(px+bx)/2,my=(py+by)/2;for(const [rp,dz] of[[nd.ropeL,-1.3],[nd.ropeR,1.3]]){rp.position.set(mx,my,dz);rp.scale.y=len;rp.rotation.z=-th}
    nd.bar.position.set(bx,by,0);nd.knot.position.set(px,py,0);nd.halo.position.set(bx,by,0)}
  function start(){state='play';const n=NODES[0];st.mode='hang';st.node=0;st.lastNode=0;st.th=.15;st.om=0;say('🎪 A / D 를 번갈아 눌러 그네를 키워라!',3)}
  function step(dt){
    if(slow>0){slow=Math.max(0,slow-dt*1.2);dt*=.4+.6*(1-Math.min(1,slow))}
    clock+=dt;st.cool=Math.max(0,st.cool-dt);
    /* 모든 그네: 내가 안 탄 것은 혼자 흔들린다 */
    for(const nd of nodes){if(state==='play'&&st.mode==='hang'&&st.node===nd.i)continue;nd.th=nodeAngle(nd.n,clock);nd.om=nodeOmega(nd.n,clock);placeNode(nd);nd.halo.material.opacity=(state==='play'&&st.mode!=='land'&&nd.i===(st.mode==='hang'?st.node:st.lastNode)+1)?.75+.25*Math.sin(clock*6):.3}
    if(state==='play'||state==='won'){
      if(st.mode==='hang'){const nd=nodes[st.node],n=nd.n;const u=keysDown('d')-keysDown('a');
        st.om+=(-(G/n.L)*Math.sin(st.th)+u*3.4)*dt;st.om-=st.om*.05*dt;st.om=Math.max(-2.3,Math.min(2.3,st.om));st.th+=st.om*dt;if(Math.abs(st.th)>1.45){st.th=Math.sign(st.th)*1.45;st.om*=-.3}
        nd.th=st.th;nd.om=st.om;placeNode(nd);nd.halo.material.opacity=.55+.25*Math.sin(clock*5);
        const c=hangCOM(n,st.th);st.x=c.x;st.y=c.y;st.phi=st.th;
      }else if(st.mode==='fly'){
        if(keysDown('w'))st.spin=Math.min(13,st.spin+14*dt);else if(keysDown('s'))st.spin=Math.max(1.2,st.spin-12*dt);else st.spin=Math.max(3,st.spin-.6*dt);
        flyStep(st,dt);st.fromT=Math.max(0,st.fromT-dt);
        const rot=Math.abs(st.phi-st.phi0)/(Math.PI*2);st.flips=Math.floor(rot+.25);
        // 그네 잡기: 손이 막대에 닿고, 몸이 거의 똑바로 섰을 때만
        const hd=handsOf(st.x,st.y,st.phi);
        for(const nd of nodes){if(nd.i===st.from&&st.fromT>0)continue;const bx=nd.bar.position.x,by=nd.bar.position.y;if(Math.hypot(hd.x-bx,hd.y-by)<CATCH_R){
            if(Math.abs(wrap_(st.phi))<UPRIGHT){const fl=st.flips;const pts=fl>=2?100:fl===1?60:30;cheerSum+=pts;jumpScores.push(pts);grab(nd.i,st.vx,st.vy);say(fl>=2?`🌀 ${fl}회전 성공! +${pts}`:fl===1?`🔄 1회전 +${pts}`:`✅ 잡았다 +${pts}`,1.6);pop(`👏 +${pts}`,bx,by+2,'#ffd878');cheer=1.8;cheerSnd(fl);shake=.25;confetti(bx,by,fl>=2?60:fl===1?36:20,fl>=2?12:8);if(fl>=2)slow=.55;break}
            else if(!st.missMsg||clock-st.missMsg>.8){st.missMsg=clock;pop('거꾸로 닿았다!',bx,by+1,'#ff8a6a');tone(180,.2,'triangle',.1,110)}}}
        // 목표 플랫폼
        if(st.mode==='fly'&&st.vy<0){const feet={x:st.x+Math.sin(st.phi)*RIGHT_FLOOR*0+0,y:st.y-RIGHT_FLOOR};
          if(Math.abs(st.x-GOAL.x)<GOAL.hw&&feet.y<=GOAL.y&&feet.y>GOAL.y-1.8&&st.y>GOAL.y-1){
            if(Math.abs(wrap_(st.phi))<1.9){st.mode='land';st.y=GOAL.y+RIGHT_FLOOR;st.phi=0;state='won';landT=0;say('👑 착지 성공!!',3);drum();cheer=4;shake=.5;confetti(GOAL.x,GOAL.y+4,90,16);slow=.7;cheerSum+=st.flips>=2?150:st.flips===1?90:50}
            else{st.vy=Math.abs(st.vy)*.35;st.vx*=.4;st.spin=6;if(!st.badLand||clock-st.badLand>.6){st.badLand=clock;pop('똑바로 서야 해!',st.x,st.y+2,'#ff8a6a')}}}}
        // 추락: 안전 그물
        if(st.mode==='fly'&&st.y<2.6){falls++;shake=.4;say(`🕸️ 그물에 떨어졌다 (${falls}번째)`,1.8);tone(160,.4,'triangle',.14,90);noise(.3,.09,500);const i=st.lastNode;const ns=nodeState(i,clock);st.mode='hang';st.node=i;st.th=ns.th*.6+.1;st.om=0;st.spin=0;st.phi=st.th}
        // 화면 밖
        if(st.mode==='fly'&&(Math.abs(st.x)>46||st.y>52)){falls++;const i=st.lastNode;st.mode='hang';st.node=i;st.th=.1;st.om=0;say('다시 돌아가자',1.2)}
      }else if(st.mode==='land'){landT+=dt;if(landT>2.4&&!end)finish()}
    }
    /* 곡예사 모습 */
    const px=st.x,py=st.y;pivot.position.set(px,py,0);pivot.rotation.z=st.mode==='land'?0:st.phi;me.g.rotation.y=Math.PI/2*0;
    pivot.rotation.order='XYZ';
    if(st.mode==='hang')pose(me,'cheers',clock*1.2);else if(st.mode==='fly')pose(me,keysDown('w')?'sit':'jack',clock*8);else if(st.mode==='land')pose(me,'cheers',clock*3);
    if(st.mode==='land')me.g.position.y=-1.1*SCL+Math.abs(Math.sin(clock*7))*.3;else me.g.position.y=-1.1*SCL;
    // 비행 잔상
    if(st.mode==='fly'){const tt=trail.find(q=>q.t<=0);if(tt){tt.x=st.x;tt.y=st.y;tt.t=.5}}
    for(const q of trail){if(q.t>0){q.t-=dt;q.s.position.set(q.x,q.y,0);q.s.material.opacity=Math.max(0,q.t/.5)*.5;q.s.scale.setScalar(.8+(1-q.t/.5)*1.4)}else q.s.material.opacity=0}
    {const cur=st.mode==='hang'?st.node:st.lastNode,ni=cur+1;if(state==='play'&&ni<nodes.length){const nb=nodes[ni].bar.position;arrow.visible=true;arrow.position.set(nb.x,nb.y+3.4+Math.sin(clock*5)*.4,0)}else if(state==='play'){arrow.visible=true;arrow.position.set(GOAL.x,GOAL.y+3+Math.sin(clock*5)*.4,0)}else arrow.visible=false}
    for(const c of conf)if(c.t>0){c.t-=dt;c.vy-=11*dt;c.m.position.x+=c.vx*dt;c.m.position.y+=c.vy*dt;c.m.rotation.x+=c.rx*dt;c.m.rotation.z+=c.rz*dt;c.vx*=.99;if(c.t<=0)c.m.visible=false}
    for(const c of chalk)if(c.t>0){c.t-=dt;c.s.position.x+=c.vx*dt;c.s.position.y+=c.vy*dt;c.s.material.opacity=Math.max(0,c.t/.7)*.7;c.s.scale.multiplyScalar(1+dt*1.4);if(c.t<=0){c.s.visible=false}}
    stars.forEach(o=>{o.m.material.opacity=.25+.35*Math.abs(Math.sin(clock*1.3+o.ph))});flags.forEach((f,i)=>{f.rotation.x=Math.sin(clock*2.2+i*.5)*.18});
    spot.position.set(st.x,st.y+24,-1);spot.material.opacity=.07+.04*Math.sin(clock*2)+(cheer>0?.06:0);
    /* 지금 놓으면 어디로 가나: 점선 궤적(초록 = 다음 그네·왕관에 닿는다) */
    if(state==='play'&&st.mode==='hang'){const n=NODES[st.node],th=st.th,om=st.om,sp=n.L*om,com=hangCOM(n,th);const sm={x:com.x,y:com.y,vx:sp*Math.cos(th)*1.25,vy:sp*Math.sin(th)*1.25+3.2,phi:th,spin:4.6,dir:om>=0?1:-1};const want=st.node+1>=NODES.length?-1:st.node+1;let good=false;const pts=[];const h=1/40;
      for(let k=0;k<110;k++){sm.spin=Math.max(3,sm.spin-.6*h);flyStep(sm,h);if(k%6===5)pts.push([sm.x,sm.y]);if(Math.abs(Math.sin(k))>2)break;
        const t=clock+(k+1)*h;if(want>=0&&!(k*h<.35&&false)){const n2=NODES[want],th2=nodeAngle(n2,t),bx=n2.x+n2.L*Math.sin(th2),by=n2.y+n2.L-n2.L*Math.cos(th2);const hd=handsOf(sm.x,sm.y,sm.phi);if(Math.hypot(hd.x-bx,hd.y-by)<CATCH_R&&Math.abs(wrap_(sm.phi))<UPRIGHT){good=true;break}}
        if(want<0&&sm.vy<0){const fy=sm.y-RIGHT_FLOOR;if(Math.abs(sm.x-GOAL.x)<GOAL.hw&&fy<=GOAL.y&&fy>GOAL.y-1.8&&sm.y>GOAL.y-1&&Math.abs(wrap_(sm.phi))<1.9){good=true;break}}
        if(sm.y<3||Math.abs(sm.x)>46)break}
      dots.forEach((d_,i)=>{const q=pts[i];if(q&&Math.abs(om)>.35){d_.visible=true;d_.position.set(q[0],q[1],0);d_.material.color.setHex(good?0x7aff9a:0xffd0a0);d_.material.opacity=good?.85:.28;d_.scale.setScalar(good?1.2:.8)}else d_.visible=false})
    }else dots.forEach(d_=>d_.visible=false);
    if(st.mode==='fly'){const turns=Math.abs(st.phi-st.phi0)/(Math.PI*2);flipE.textContent=turns>=.6?`🌀 ${turns.toFixed(1)}회전`:'';flipE.style.opacity=turns>=.6?1:0}else flipE.style.opacity=0;
    crown.rotation.y=clock*1.2;crownGlow.material.opacity=.7+.2*Math.sin(clock*3);
    beams.forEach((b,i)=>{b.rotation.z=Math.sin(clock*.5+i*2)*.12;b.material.opacity=.06+.03*Math.sin(clock*1.5+i)+(cheer>0?.05:0)});
    cheer=Math.max(0,cheer-dt);aud.forEach(a=>{const c=cheer>0;if(a.p)pose(a.p,c?'clap':'sit',clock+a.ph);a.g.position.y=a.by+(c?Math.abs(Math.sin(clock*8+a.ph))*.2:0)});
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*1.2;sy=(Math.random()-.5)*shake*.8}
    const tx=st.x+(st.mode==='fly'?st.vx*.25:0),ty=Math.max(8,st.y+(st.mode==='fly'?st.vy*.12:1.5)),kc=Math.min(1,dt*3.2);cp.x+=(tx-cp.x)*kc;cp.y+=(ty-cp.y)*kc;
    const asp=cam.aspect,need=14+(st.mode==='fly'?3:0),dist=Math.max(27,need/(Math.tan(cam.fov*Math.PI/360)*asp))*(1-(shake>0?.03:0));
    cam.position.set(cp.x+sx,cp.y+sy,dist);cam.lookAt(cp.x+sx,cp.y+sy-.5,0);
    hhE.textContent=`🎪 높이 ${Math.max(0,Math.round(st.y))}m`;ffE.textContent=`👏 환호 ${cheerSum} · 추락 ${falls}`;barE.style.width=Math.max(0,Math.min(100,(st.y-8)/(GOAL.y-8)*100))+'%';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.033,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[곡예사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__acroDbg={conf,dots,confetti,st,NODES,GOAL,get clock(){return clock},get state(){return state},get falls(){return falls},get cheer(){return cheerSum},step,release,keys,nodeAngle,nodeOmega,hangCOM,handsOf,flyStep,G,CATCH_R,UPRIGHT,get jumps(){return jumps}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#4a1018"/><stop offset=".65" stop-color="#0c0408"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><g><polygon points="400,40 -120,420 -20,420" fill="#8a1a2a"/><polygon points="400,40 -20,420 80,420" fill="#f0e0c0"/><polygon points="400,40 80,420 180,420" fill="#8a1a2a"/><polygon points="400,40 180,420 280,420" fill="#f0e0c0"/><polygon points="400,40 280,420 380,420" fill="#8a1a2a"/><polygon points="400,40 380,420 480,420" fill="#f0e0c0"/><polygon points="400,40 480,420 580,420" fill="#8a1a2a"/><polygon points="400,40 580,420 680,420" fill="#f0e0c0"/><polygon points="400,40 680,420 780,420" fill="#8a1a2a"/><polygon points="400,40 780,420 880,420" fill="#f0e0c0"/></g>
<rect width="800" height="600" fill="#0c0408" opacity=".45"/>
<polygon points="0,420 800,420 800,600 0,600" fill="#1a0a10"/><ellipse cx="400" cy="520" rx="420" ry="60" fill="#3a1018" opacity=".8"/>
<g filter="url(#igl)"><polygon points="370,60 385,34 400,56 415,34 430,60 430,76 370,76" fill="#ffd23a" stroke="#fff3b0" stroke-width="2"/></g><circle cx="400" cy="60" r="70" fill="#ffd23a" opacity=".22" filter="url(#igs)"/>
<polygon points="330,0 470,0 600,470 200,470" fill="#fff4c8" opacity=".08"/><polygon points="80,0 160,0 360,470 130,470" fill="#ff8a8a" opacity=".07"/><polygon points="640,0 720,0 680,470 460,470" fill="#7ad8ff" opacity=".07"/>
<g stroke="#e8d8b0" stroke-width="3" fill="none"><line x1="180" y1="30" x2="180" y2="200"/><line x1="240" y1="30" x2="240" y2="200"/><line x1="560" y1="70" x2="560" y2="260"/><line x1="620" y1="70" x2="620" y2="260"/><line x1="330" y1="110" x2="330" y2="320"/><line x1="470" y1="110" x2="470" y2="320"/></g>
<g filter="url(#igl)" stroke="#ffd23a" stroke-width="7" stroke-linecap="round"><line x1="168" y1="200" x2="252" y2="200"/><line x1="548" y1="260" x2="632" y2="260"/><line x1="318" y1="320" x2="482" y2="320"/></g>
<g fill="#0a0408" stroke="#2a1018" stroke-width="2"><circle cx="400" cy="250" r="14"/><path d="M386,262 q14,-8 28,0 l6,36 h-40z"/><line x1="388" y1="300" x2="372" y2="334" stroke="#0a0408" stroke-width="7"/><line x1="412" y1="300" x2="430" y2="334" stroke="#0a0408" stroke-width="7"/></g>
<g stroke="#ffffff" stroke-width="3" opacity=".7" fill="none" stroke-dasharray="6 8"><path d="M240,200 C300,120 360,230 400,250"/></g>
<g fill="#07040a" stroke="#240e16" stroke-width="2"><circle cx="60" cy="534" r="13"/><path d="M42,590 q0,-52 18,-52 q18,0 18,52z"/><circle cx="150" cy="549" r="13"/><path d="M132,605 q0,-52 18,-52 q18,0 18,52z"/><circle cx="250" cy="536" r="13"/><path d="M232,592 q0,-52 18,-52 q18,0 18,52z"/><circle cx="550" cy="536" r="13"/><path d="M532,592 q0,-52 18,-52 q18,0 18,52z"/><circle cx="650" cy="549" r="13"/><path d="M632,605 q0,-52 18,-52 q18,0 18,52z"/><circle cx="740" cy="534" r="13"/><path d="M722,590 q0,-52 18,-52 q18,0 18,52z"/><circle cx="110" cy="494" r="13"/><path d="M92,550 q0,-52 18,-52 q18,0 18,52z"/><circle cx="690" cy="494" r="13"/><path d="M672,550 q0,-52 18,-52 q18,0 18,52z"/></g>
<g stroke="#8a6a5a" stroke-width="1.2" opacity=".5"><line x1="0" y1="540" x2="800" y2="540"/><line x1="0" y1="570" x2="800" y2="570"/><line x1="200" y1="520" x2="160" y2="600"/><line x1="400" y1="520" x2="400" y2="600"/><line x1="600" y1="520" x2="640" y2="600"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ffd23a;--b:#ff6a7a"><div class="ihd"><span class="tag">GRAND CIRCUS</span><h2>🎪 곡예사 게임</h2></div><p class="lead">서커스 천막 꼭대기의 <b>왕관</b>까지 그네를 갈아타며 올라가라!</p><ul class="rl"><li><i>1</i><span><b>A / D</b> 를 번갈아 눌러 그네를 흔든다</span></li><li><i>2</i><span><b>Space</b> 를 누르면 그네를 놓고 날아간다</span></li><li><i>3</i><span>몸이 <b>똑바로 선 채</b> 다음 그네에 닿아야 잡힌다 (W 빨리 돌기 · S 느리게)</span></li><li class="w"><i>!</i><span>떨어져도 그물이 받아 준다 · 시간 제한 없음</span></li></ul></div>`,'▶ 공연을 시작한다',()=>{start()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_acrobat={title:'곡예사 게임',run};
})();
