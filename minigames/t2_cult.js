/* ===== 🕯️ 교주 게임 — 배신자 색출 (직업별 미니게임 · 교주 3→4단계) =====
 * 3D 게임. 교주는 인생 마을에서 고른 캐릭터 그대로.
 * 의식 직전의 지하 예배당. 신도 12명 가운데 한 명은 교단에 잠입한 기자(배신자)다. 이런 판을 세 번 치른다.
 * 교주가 직접 신도들 사이를 걸어 다니며 수상한 행동을 살핀다. (W A S D 이동)
 *   표시나 그림은 하나도 없다. 오직 신도들의 동작을 눈으로 보고 기억해야 한다.
 *   ▸ 몰래 두리번거린다 ▸ 가까이 가면 깜짝 놀란다 ▸ 다 같이 절하는데 혼자 늦다 ▸ 후레시처럼 한 번 번쩍(찰칵)한다
 *   ▸ 기도문을 안 읊는다(말풍선이 없다) ▸ 가방을 자꾸 만진다
 *   이런 행동은 가끔, 잠깐만 나타난다. ※ 진짜 신자인데 한 가지씩 수상하게 구는 사람(가짜 의심꾼)이 섞여 있다.
 *   서로 다른 수상한 행동을 둘 이상 하는 사람이 진짜 기자다.
 * 가까이 가서 마우스 왼쪽 클릭 또는 K 키 = 지목. 틀리면 신뢰를 잃는다(3번까지). 시간 제한 없음.
 * 라운드가 갈수록: 기자의 수상한 행동은 3개 → 2개 → 2개로 줄고(더 드물게), 가짜 의심꾼은 1명 → 3명 → 5명으로 늘어난다.
 * 점수: 3라운드 성공 1000 + 남은 신뢰 ×250 + 한 번에 맞힌 라운드 ×100. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const TELLS={eyes:{n:'몰래 두리번거린다'},startle:{n:'가까이 가면 깜짝 놀란다'},late:{n:'다 같이 절하는데 혼자 늦다'},flash:{n:'후레시처럼 번쩍(찰칵)한다'},mouth:{n:'기도문을 안 읊는다'},bag:{n:'가방을 자꾸 만진다'}};
const TK=Object.keys(TELLS);
const ROUNDS=[{tt:3,dec:1,cad:[6,10],dur:1.9,pm:.85},{tt:2,dec:3,cad:[8,12],dur:1.6,pm:.7},{tt:2,dec:5,cad:[10,15],dur:1.35,pm:.6}];   // dur: 수상한 행동이 이어지는 시간 · pm: 기도·절 단서가 실제로 드러날 확률
const OBS=3.7,STARTLE=2.3,HX=10.6,HZN=-12.2,HZS=12.4;
const SLOTS=[];for(const z of[-7,-2.2,2.6])for(const x of[-7.6,-2.6,2.6,7.6])SLOTS.push([x,z]);
const CSS=`#mgCult{position:absolute;inset:0;background:#07050c;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff;cursor:default}
#mgCult canvas{display:block;width:100%;height:100%}
#mgCult .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000;font-size:20px}
#mgCult .hud .mid{text-align:center;font-size:15px;opacity:.95}
#mgCult .legend{position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));text-align:center;font-size:14px;line-height:1.5;opacity:.92;text-shadow:0 2px 6px #000;pointer-events:none;padding:0 12px}
#mgCult .msg{position:absolute;left:0;right:0;top:18%;text-align:center;font-size:27px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgCult .msg.on{opacity:1}
#mgCult .pop{position:absolute;pointer-events:none;font-size:20px;font-weight:700;text-shadow:0 2px 4px #000;animation:cpop 1.4s ease-out forwards;transform:translate(-50%,-50%);white-space:nowrap}
@keyframes cpop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-52px}}
#mgCult .ov{position:absolute;inset:0;background:rgba(7,4,12,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px;cursor:default}
#mgCult .ov h2{margin:0;font-size:32px;color:#d9b8ff}
#mgCult .ov{--a:#d8a8ff;--b:#b86aff}
#mgCult .ov{overflow-x:hidden;overflow-y:auto}
#mgCult .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgCult .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgCult .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgCult .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgCult .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgCult .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgCult .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgCult .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgCult .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgCult .ic ul.rl li.w{border-left-color:var(--b)}
#mgCult .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgCult .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgCult .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgCult .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgCult .ihd{gap:8px;margin-bottom:4px}
#mgCult .ic h2{font-size:52px}
#mgCult .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgCult .ic ul.rl{gap:14px}
#mgCult .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgCult .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgCult .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgCult .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgCult .ov{padding:20px 16px 44px}#mgCult .ic{gap:10px;padding:26px 22px 22px}#mgCult .ic h2{font-size:34px}#mgCult .ic p.lead{font-size:18px;line-height:1.4}#mgCult .ic ul.rl{gap:6px}#mgCult .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgCult .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgCult .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgCult .ic h2{font-size:36px}#mgCult .ic ul.rl li{font-size:16px}}
#mgCult .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgCult .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgCult .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgCult .ov b{font-weight:800;color:#fff3b0}
#mgCult .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgCult .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgCult .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgCult .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgCult .ov .keys{font-size:15px;color:#e8d4ff}
#mgCult .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
#mgCult button{font:inherit;font-size:19px;padding:11px 26px;border-radius:12px;border:0;background:#c9a2ff;color:#1a0c2a;cursor:pointer}
#mgCult button.no{background:#4a3c5e;color:#fff}
#mgCult .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(52px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgCult .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgCult .abtn{position:absolute;right:max(20px,env(safe-area-inset-right));bottom:max(60px,env(safe-area-inset-bottom));width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:20px;background:rgba(201,162,255,.35);border:2px solid rgba(201,162,255,.9)}
@media (pointer:coarse){#mgCult .stick{display:block}#mgCult .abtn{display:flex}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const stoneTex=()=>{const t=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2630';g.fillRect(0,0,w,h);for(let i=0;i<600;i++){g.fillStyle=`rgba(${Math.random()<.5?'10,8,16':'90,80,110'},${Math.random()*.2})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*8,2+Math.random()*4)}g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=3;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});t.repeat.set(7,6);return t};
const runeTex=()=>canvasTex(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(190,90,255,.9)';g.fillStyle='rgba(190,90,255,.9)';g.lineWidth=5;g.shadowColor='#b05aff';g.shadowBlur=18;g.beginPath();g.arc(w/2,h/2,230,0,7);g.stroke();g.beginPath();g.arc(w/2,h/2,196,0,7);g.stroke();
  for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2*2/5,b=-Math.PI/2+(i+1)*Math.PI*2*2/5;g.beginPath();g.moveTo(w/2+Math.cos(a)*196,h/2+Math.sin(a)*196);g.lineTo(w/2+Math.cos(b)*196,h/2+Math.sin(b)*196);g.stroke()}
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2;g.fillRect(w/2+Math.cos(a)*213-3,h/2+Math.sin(a)*213-8,6,16)}});
function flashTex(){return canvasTex(128,128,(g)=>{const r=g.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,240,.8)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.beginPath();g.moveTo(64,4);g.lineTo(64,124);g.moveTo(4,64);g.lineTo(124,64);g.stroke()})}
function textTex(t){return canvasTex(160,56,(g)=>{g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.roundRect?g.roundRect(4,4,152,38,14):g.rect(4,4,152,38);g.fill();g.fillStyle='#2a1a3a';g.font="700 22px 'Do Hyeon','Noto Sans KR',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,80,24)})}
const R=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCultCss')){const s=document.createElement('style');s.id='mgCultCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgCult';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x07050c);scene.fog=new THREE.Fog(0x07050c,14,36);
  const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  scene.add(new THREE.HemisphereLight(0x6a5a9a,0x120a1a,.62));
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};

  /* ---- 지하 예배당 ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(HX*2+4,HZS-HZN+6),new THREE.MeshLambertMaterial({map:stoneTex()}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(HZS+HZN)/2);floor.receiveShadow=true;scene.add(floor);
  const rune=new THREE.Mesh(new THREE.PlaneGeometry(15,15),new THREE.MeshBasicMaterial({map:runeTex(),transparent:true,depthWrite:false}));rune.rotation.x=-Math.PI/2;rune.position.set(0,.03,-1.6);scene.add(rune);
  const wm=M(0x1d1824);
  BX(HX*2+4,6,1,wm,0,3,HZN-1.5);BX(1,6,HZS-HZN+6,wm,-HX-1.5,3,(HZS+HZN)/2);BX(1,6,HZS-HZN+6,wm,HX+1.5,3,(HZS+HZN)/2);
  // 제단
  BX(5.4,.9,2.2,M(0x3a2a48),0,.45,HZN+.6);BX(5.8,.2,2.6,M(0x7a1a2a),0,.95,HZN+.6);
  const eye=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),new THREE.MeshBasicMaterial({color:0xb05aff,transparent:true,opacity:.75}));eye.position.set(0,3.6,HZN-.95);scene.add(eye);
  const pup=new THREE.Mesh(new THREE.CircleGeometry(.5,24),new THREE.MeshBasicMaterial({color:0x14061e}));pup.position.set(0,3.6,HZN-.93);scene.add(pup);
  for(const sx of[-1,1])for(const z of[-9,-3,3,9]){BX(.9,5.2,.9,M(0x2a2434),sx*(HX+.4),2.6,z)}
  // 촛불(빛은 가까운 곳만)
  const candles=[];const cand=(x,z,h)=>{BX(.1,h,.1,M(0xd8d0c0),x,h/2,z,null,false);const f=new THREE.Mesh(new THREE.SphereGeometry(.11,8,8),new THREE.MeshBasicMaterial({color:0xffa24a}));f.position.set(x,h+.12,z);scene.add(f);candles.push({f,x,y:h+.5,z,ph:Math.random()*6})};
  for(const x of[-2.4,-1.2,0,1.2,2.4])cand(x,HZN+1.7,.8+(Math.abs(x)<.5?.6:0));
  for(const sx of[-1,1])for(const z of[-10,-4.5,1,6.5,11])cand(sx*(HX-.3),z,1.5+Math.random()*.6);
  const cpool=[];for(let i=0;i<4;i++){const l=new THREE.PointLight(0xff9a50,1.1,11,1.7);l.position.set(0,-9,0);scene.add(l);cpool.push(l)}
  const lantern=new THREE.PointLight(0xffd8a0,1.5,13,1.6);scene.add(lantern);
  const purple=new THREE.PointLight(0xb05aff,.9,16);purple.position.set(0,3.4,HZN+2);scene.add(purple);

  /* ---- 인물 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=(c)=>{const g=new THREE.Group();BX(.7,1.1,.4,M(c||0xe8e4f0),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'교주',noProp:true,outfit:Object.assign({},SS.outfit||{})})||stub(0x2a1a3a);
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const robes=[0xe8e4f0,0xdcd8ea,0xf0e8e0,0xd8e0e8];
  const fTex=flashTex();
  const chantTex=textTex('…아멘…');
  const bel=[];
  for(let i=0;i<12;i++){
    const rc=robes[i%4];
    const p=person({male:Math.random()<.5,age:Math.round(18+Math.random()*9),skin:[0xffdcc0,0xf6cfa8,0xeab88f][i%3],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a][i%4],outfit:{top:rc,jacket:null,tie:null,ribbon:null,bottom:rc,shoe:0x8a8494,skirt:false}})||stub(rc);
    p.g.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(p.g);
    const bag=BX(.34,.28,.16,M(0x5a3a22),.42,.95,.1,p.g);bag.visible=false;
    const b={p,i,x:0,z:0,slot:i,tells:[],ev:{},innocent:false,traitor:false,ph:Math.random()*6,bag,bow:0,chant:false,silent:false,late:false,sc:0,sx:0,sz:0,st:0,stCd:0};
    const bub=new THREE.Sprite(new THREE.SpriteMaterial({map:chantTex,transparent:true,depthWrite:false}));bub.scale.set(1.5,.52,1);bub.visible=false;scene.add(bub);b.bub=bub;
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:fTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));gl.material.opacity=.75;gl.scale.set(1.3,1.3,1);gl.visible=false;scene.add(gl);b.gl=gl;
    const ok=new THREE.Mesh(new THREE.RingGeometry(.62,.8,24),new THREE.MeshBasicMaterial({color:0x4adf8a,transparent:true,opacity:.8,side:THREE.DoubleSide}));ok.rotation.x=-Math.PI/2;ok.position.y=.05;ok.visible=false;scene.add(ok);b.ok=ok;
    bel.push(b)}

  /* ---- 상태 ---- */
  const P={x:0,z:HZS-1.4,yaw:Math.PI,ft:0};
  let round=0,hearts=3,firstTry=0,wrongThis=0,clock=0,state='ready',end=null,raf=0,last=performance.now(),cleaned=false,revealT=0,target=null,chantC=0,bowC=0,shake=0;
  const flashL=new THREE.PointLight(0xffffff,0,7,1.4);scene.add(flashL);
  const keys={};let joy={x:0,y:0},atkQ=0;
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','k'].includes(k)){e.preventDefault();e.stopPropagation()}if(!e.repeat&&k==='k')atkQ=.2;keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const cvs=renderer.domElement;
  cvs.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)atkQ=.2});
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const ab=document.createElement('div');ab.className='abtn';ab.textContent='지목';wrap.append(stick,ab);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  ab.addEventListener('pointerdown',e=>{e.preventDefault();atkQ=.2});
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rd"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),rdE=hud.querySelector('.rd'),midE=hud.querySelector('.mid');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};
  const v3=new THREE.Vector3();
  const pop=(t,x,y,z,col)=>{const r=cvs.getBoundingClientRect();v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),1500)};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btns,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+'<div class="row">'+btns.map((b,i)=>`<button class="${b.no?'no':''}" data-i="${i}">${b.t}</button>`).join('')+'</div>';wrap.appendChild(o);let done=false;const go=i=>{if(done)return;done=true;removeEventListener('keydown',kk,true);o.remove();cb(i)};
    const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go(0)}else if(e.key==='Escape'&&btns.length>1){e.preventDefault();e.stopPropagation();go(1)}};addEventListener('keydown',kk,true);o.querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.i))}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  cam.position.set(0,12,P.z+6.5);
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  function finish(ok){
    if(end)return;state='over';
    const sc=ok?Math.round(1000+hearts*250+firstTry*100):Math.round(100+round*120);
    const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:ok,rounds:round+(ok?0:0),hearts,firstTry}};
    setTimeout(()=>overlay(`<h2>${ok?'🕯️ 교단을 지켜냈다':'💥 정체가 들통났다'}</h2><p>${ok?'세 번의 의식 모두 잠입한 기자를 가려냈다. 교단의 비밀은 지켜졌다…':'신뢰를 모두 잃었다. 신도들이 하나둘 등을 돌린다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#d9b8ff">${g}</b> · ${sc}점<br>가려낸 기자 ${ok?3:Math.max(0,round)}명 · 남은 신뢰 ${hearts} · 한 번에 맞힌 라운드 ${firstTry}</p>`,[{t:'▶ 결과 받기'}],done),ok?1100:600)}

  /* ---- 라운드 준비: 기자·가짜 의심꾼 정하고 자리 섞기 ---- */
  function setupRound(){
    const cfg=ROUNDS[round];wrongThis=0;
    const slots=shuffle(SLOTS.map((s,i)=>i));
    const order=shuffle(bel.map((b,i)=>i));
    bel.forEach((b,n)=>{const s=SLOTS[slots[n]];b.slot=slots[n];b.x=s[0]+R(-.5,.5);b.z=s[1]+R(-.4,.4);b.tells=[];b.ev={};b.innocent=false;b.traitor=false;b.hasBag=false;b.st=0;b.stCd=0;b.silent=false;b.late=false;
      b.p.g.visible=true;b.p.g.rotation.x=0;b.p.g.position.set(b.x,0,b.z);b.bag.visible=false;b.ok.visible=false;b.gl.visible=false});
    const tr=bel[order[0]];tr.traitor=true;
    tr.tells=shuffle(TK.slice()).slice(0,cfg.tt);
    for(let d=0;d<cfg.dec;d++){const b=bel[order[1+d]];b.tells=[TK[Math.floor(Math.random()*TK.length)]]}
    for(const b of bel){for(const k of b.tells)b.ev[k]={next:R(1,cfg.cad[1]),end:0,start:0};if(b.tells.includes('bag'))b.hasBag=true}
    for(const b of shuffle(bel.slice()).slice(0,4))b.hasBag=true;   // 가방은 아무 상관 없는 신도도 멘다
    chantC=R(2,4);bowC=R(5,8);
    state='play';say(`🕯️ 라운드 ${round+1} / 3 — 신도 사이에 기자가 숨어 있다`,3);
  }
  function resolveAccuse(b){
    if(b.traitor){
      state='reveal';revealT=0;if(wrongThis===0)firstTry++;
      say('🎯 잠입한 기자였다!',2.4);pop('📷 기자 적발!',b.x,3.1,b.z,'#ffd447');shake=.6;target=b;
    }else{
      hearts--;wrongThis++;b.innocent=true;shake=.5;
      say('😰 틀렸다! 평범한 신도였다 — 신뢰가 깎인다',2.2);pop('…저는 신도입니다…',b.x,3.2,b.z,'#ff9a9a');
      if(hearts<=0){hearts=0;finish(false)}else state='play'}
  }
  function askAccuse(b){
    state='ask';
    overlay(`<h2>👉 이 신도를 지목할까요?</h2><p>틀리면 신뢰를 잃습니다. (남은 신뢰 ${hearts})</p>`,[{t:'지목한다 (Enter)'},{t:'아니다 (Esc)',no:true}],i=>{if(i===0)resolveAccuse(b);else state='play'});
  }
  const nearestBel=(r)=>{let b=null,bd=r;for(const x of bel){if(x.innocent||(target&&x===target))continue;const d=Math.hypot(x.x-P.x,x.z-P.z);if(d<bd){bd=d;b=x}}return b};

  function step(dt){
    clock+=dt;atkQ-=dt;
    /* 이동 */
    if(state==='play'){
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.x+=ix*5.4*dt;P.z+=iz*5.4*dt;
      if(L>.12){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*14)}
      P.x=Math.max(-HX+.5,Math.min(HX-.5,P.x));P.z=Math.max(HZN+2.6,Math.min(HZS,P.z));
      for(const b of bel){const dx=P.x-b.x,dz=P.z-b.z,d=Math.hypot(dx,dz);if(d<.95&&d>.001){P.x=b.x+dx/d*.95;P.z=b.z+dz/d*.95}}
      if(atkQ>0){atkQ=0;const b=nearestBel(2.7);if(b)askAccuse(b)}
    }
    /* 의식 주기: 기도(모두 읊음) · 절(모두 같이 숙임) */
    const cf=ROUNDS[Math.min(round,2)];
    chantC-=dt;if(chantC<=0){chantC=10;for(const b of bel){b.chant=true;b.silent=b.tells.includes('mouth')&&Math.random()<cf.pm}setTimeout(()=>{for(const b of bel)b.chant=false},2600)}
    bowC-=dt;if(bowC<=0){bowC=13;for(const b of bel){b.late=b.tells.includes('late')&&Math.random()<cf.pm;b.bow=1.6+(b.late?.75:0)}}
    const cfg=ROUNDS[Math.min(round,2)];let flashAt=null;
    for(const b of bel){
      /* 수상한 행동이 시작될 때 */
      for(const k of b.tells){const e=b.ev[k];if(!e)continue;
        if(k==='eyes'||k==='bag'||k==='flash'){if(clock>=e.next&&e.end<clock){e.start=clock;e.end=clock+cfg.dur;e.next=clock+cfg.dur+R(cfg.cad[0],cfg.cad[1])*(k==='flash'?2.2:1)}}}   // 후레시는 눈에 잘 띄어서 훨씬 드물게
      if(b.tells.includes('startle')&&state==='play'&&b.st<=0&&clock>b.stCd&&Math.hypot(b.x-P.x,b.z-P.z)<STARTLE){b.st=.85;b.stCd=clock+7;b.sx=b.x-P.x;b.sz=b.z-P.z}
      /* 모습 */
      b.p.g.position.set(b.x,0,b.z);
      if(state==='reveal'&&b===target){b.p.g.rotation.y=Math.PI;pose(b.p,'reel',clock+.4);b.bag.visible=false;b.gl.visible=false;b.ok.visible=false;continue}
      b.p.g.rotation.y=Math.PI+Math.sin(clock*.3+b.ph)*.05;
      pose(b.p,'pray',clock+b.ph);
      const ev=b.ev;
      if(ev.eyes&&ev.eyes.end>clock){const q=clock-ev.eyes.start;b.p.head.rotation.x=-.04;b.p.head.rotation.y=Math.sin(q*5.2)*1.05;b.p.body.rotation.y=Math.sin(q*5.2)*.32}
      if(ev.bag&&ev.bag.end>clock){const q=Math.min(1,(clock-ev.bag.start)/.35);b.p.arms[1].rotation.x=-.25-.35*q;b.p.arms[1].rotation.z=.55-.45*q;b.p.arms[0].rotation.x=-.5;b.p.body.rotation.x=.16}
      b.bag.visible=!!b.hasBag;
      if(b.bow>0){b.bow-=dt;const t=b.bow>1.6?0:Math.sin(Math.min(1,(1.6-Math.max(0,b.bow))/1.6)*Math.PI);b.p.body.rotation.x=.12+.55*(b.late&&b.bow>1.6?0:t)}
      if(b.st>0){const pr2=1-b.st/.85;b.st-=dt;pose(b.p,'flinch',(.22+.73*Math.min(1,pr2*1.2))*2);const L=Math.hypot(b.sx,b.sz)||1,k=Math.sin(Math.min(1,pr2)*Math.PI);b.p.g.position.set(b.x+b.sx/L*.5*k,.42*k,b.z+b.sz/L*.5*k)}
      if(state==='reveal'&&b!==target){pose(b.p,'cheers',clock+b.ph)}
      /* 말풍선(기도) · 후레시 번쩍 · 무고 표시 */
      const talk=b.chant&&!b.silent;b.bub.visible=talk&&state!=='reveal';b.bub.position.set(b.x,2.9,b.z);
      let fOn=false,fk=0;if(ev.flash&&ev.flash.end>clock){const q=clock-ev.flash.start;fOn=q<.5;fk=Math.max(0,1-q/.5)}   // 한 번만 찰칵: 0.5초 동안 서서히 사라진다
      b.gl.visible=fOn;if(fOn){b.gl.material.opacity=.15+.6*fk;b.gl.position.set(b.x+.12,1.75,b.z+.4);flashAt=b;b.fk=fk}
      b.ok.visible=b.innocent;b.ok.position.set(b.x,.05,b.z);
    }
    if(flashAt){flashL.position.set(flashAt.x,1.9,flashAt.z+.5);flashL.intensity=3*(flashAt.fk||0)}else flashL.intensity=0;
    /* 적발 연출 → 다음 라운드 */
    if(state==='reveal'){revealT+=dt;
      if(revealT>2.8){const t=target;target=null;round++;
        if(round>=3){finish(true);state='over'}else{state='between';say('',0.1);setTimeout(()=>{setupRound()},700)}}}
    /* 주인공 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;
    const mv=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over')pose(me,'preach',clock);else if(mv&&state==='play'){P.ft+=dt*.8;pose(me,'walk',P.ft)}else pose(me,'idle',clock);
    /* 빛 */
    lantern.position.set(P.x,3.2,P.z-.3);lantern.intensity=1.45+Math.sin(clock*8)*.08;
    for(const c of candles){c.d=(c.x-P.x)**2+(c.z-P.z)**2;const f=1+Math.sin(clock*12+c.ph)*.15;c.f.scale.setScalar(f)}
    candles.slice().sort((a,b)=>a.d-b.d).slice(0,4).forEach((c,i)=>{const l=cpool[i];l.position.set(c.x,c.y,c.z);l.intensity=1+Math.sin(clock*9+i)*.12});
    eye.material.opacity=.55+.2*Math.sin(clock*1.4);pup.scale.setScalar(.8+.3*Math.sin(clock*.9));pup.position.x=Math.sin(clock*.5)*.25;
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    const kc=Math.min(1,dt*5),tgz=state==='reveal'&&target?target.z:P.z,tgx=state==='reveal'&&target?target.x*.5:P.x*.6;
    cam.position.x+=(tgx+sx-cam.position.x)*kc;cam.position.z+=(tgz+6.6-cam.position.z)*kc;cam.position.y=12+sy;cam.lookAt(cam.position.x,.4,cam.position.z-6.6);
    hpE.textContent='🕯️'.repeat(Math.max(0,hearts))+'🌑'.repeat(3-Math.max(0,hearts));rdE.textContent='라운드 '+Math.min(3,round+1)+' / 3';
    const nb=state==='play'?nearestBel(2.7):null;midE.textContent=nb?'👉 지금 K / 클릭 = 이 신도를 지목':'신도들 사이를 걸으며 수상한 행동을 살펴라';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[교주 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__cultDbg={me,cam,P,bel,get state(){return state},get round(){return round},get hearts(){return hearts},step,ROUNDS,TELLS,askAccuse,resolveAccuse,get target(){return target},keys};
  setupRound();state='ready';
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2a1048"/><stop offset=".65" stop-color="#08040e"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#0a0614"/><polygon points="0,600 800,600 560,330 240,330" fill="#0a0610"/><polygon points="0,0 240,190 240,330 0,600" fill="#130a22"/><polygon points="800,0 560,190 560,330 800,600" fill="#130a22"/><rect x="240" y="190" width="320" height="140" fill="#0a0614"/>
<g stroke="#3a2a5a" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g filter="url(#igl)"><path d="M60,260 v-90 q40,-60 80,0 v90z" fill="#7a3aff" opacity=".35" stroke="#b88aff" stroke-width="3"/><path d="M660,260 v-90 q40,-60 80,0 v90z" fill="#7a3aff" opacity=".35" stroke="#b88aff" stroke-width="3"/><path d="M340,200 v-70 q60,-80 120,0 v70z" fill="#b83aff" opacity=".3" stroke="#d8aaff" stroke-width="3"/></g>
<ellipse cx="400" cy="470" rx="200" ry="42" fill="none" stroke="#b86aff" stroke-width="3" opacity=".8" filter="url(#igl)"/><ellipse cx="400" cy="470" rx="150" ry="30" fill="#7a3aff" opacity=".18"/>
<polygon points="400,425 428,490 360,448 440,448 372,490" fill="none" stroke="#e0b8ff" stroke-width="2.5" opacity=".85" filter="url(#igl)"/>
<g><rect x="187" y="520" width="6" height="22" fill="#e8dcc8"/><ellipse cx="190" cy="512" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/><rect x="227" y="545" width="6" height="22" fill="#e8dcc8"/><ellipse cx="230" cy="537" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/><rect x="567" y="545" width="6" height="22" fill="#e8dcc8"/><ellipse cx="570" cy="537" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/><rect x="607" y="520" width="6" height="22" fill="#e8dcc8"/><ellipse cx="610" cy="512" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/><rect x="127" y="560" width="6" height="22" fill="#e8dcc8"/><ellipse cx="130" cy="552" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/><rect x="667" y="560" width="6" height="22" fill="#e8dcc8"/><ellipse cx="670" cy="552" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/></g>
<g fill="#06040a" stroke="#241a3a" stroke-width="2"><path d="M110,470 q-6,-80 40,-82 q46,2 40,82z"/><path d="M610,470 q-6,-80 40,-82 q46,2 40,82z"/><path d="M260,400 q-5,-52 28,-54 q33,2 28,54z"/><path d="M484,400 q-5,-52 28,-54 q33,2 28,54z"/><path d="M365,360 q-4,-40 22,-42 q26,2 22,42z"/></g><g fill="#d8a8ff" filter="url(#igl)"><ellipse cx="130" cy="420" rx="4.5" ry="2.4"/><ellipse cx="150" cy="420" rx="4.5" ry="2.4"/><ellipse cx="630" cy="420" rx="4.5" ry="2.4"/><ellipse cx="650" cy="420" rx="4.5" ry="2.4"/><ellipse cx="264" cy="372" rx="4.5" ry="2.4"/><ellipse cx="284" cy="372" rx="4.5" ry="2.4"/><ellipse cx="488" cy="372" rx="4.5" ry="2.4"/><ellipse cx="508" cy="372" rx="4.5" ry="2.4"/></g><circle cx="400" cy="332" r="6" fill="#fff" filter="url(#igl)"/><g stroke="#fff" stroke-width="1.5" opacity=".7"><line x1="400" y1="318" x2="400" y2="346"/><line x1="386" y1="332" x2="414" y2="332"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#d8a8ff;--b:#b86aff"><div class="ihd"><span class="tag">MIDNIGHT RITUAL</span><h2>🕯️ 교주 게임</h2></div><p class="lead">신도 12명 중 <b>한 명은 잠입한 기자!</b> 행동을 잘 보고 찾아라.</p><ul class="rl"><li><i>1</i><span>눈여겨볼 것: 두리번거림 · 깜짝 놀람 · 혼자 늦게 절함 · 찰칵 · 기도 안 함 · 가방 만짐</span></li><li><i>2</i><span><b>수상한 행동을 둘 이상</b> 하는 사람이 기자</span></li><li><i>3</i><span><b>W A S D</b> 이동 · 가까이 가서 <b>클릭</b> 또는 <b>K</b> 로 지목</span></li><li class="w"><i>!</i><span>3판 · 3번 틀리면 실패</span></li></ul></div>`,[{t:'▶ 의식을 시작한다'}],()=>{state='play';say('🕯️ 라운드 1 / 3 — 신도 사이에 기자가 숨어 있다',3)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_cult={title:'교주 게임',run};
})();
