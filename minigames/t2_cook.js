/* ===== 🔥 요리사 게임 — 전설의 만찬 불꽃 점화 (직업별 미니게임 · 요리 3→4단계) =====
 * 3D 게임. 요리사는 인생 마을에서 고른 캐릭터 그대로.
 * 오래된 레스토랑 지하 화덕 구역. 전설의 레시피를 완성하려면 꺼져가는 화구 7개를 순서와 조건에 맞춰 되살려야 한다.
 * 조작: W A S D 이동 (재료 보관함·화구에 닿으면 자동으로 집거나 넣는다)
 *   ▸ 한 번에 하나만 들 수 있다. 보관함: 장작 상자 · 기름병 선반 · 허브 바구니 · 불씨 통 · 물통
 *   ▸ 화구 위에 적힌 순서대로 연료를 넣고(장작·기름·허브), 마지막에 불씨를 넣으면 불이 붙는다. 순서가 틀리면 재료가 타 버리고 처음부터 다시.
 *   ▸ 어둠 속에서 피어오르는 연기·그을음 유령이 켜둔 화구로 다가와 불꽃을 약하게 하거나 꺼뜨린다. 물통을 든 채 유령에 닿으면 쫓아낼 수 있다(물통은 한 번 쓰면 사라짐).
 *     물통 없이 닿으면 기침하며 들고 있던 재료를 떨어뜨린다. 물통은 불씨 통 옆, 주방 한가운데에 있다.
 *   ▸ 불이 붙은 화구가 늘수록 주방이 밝아지고 연기가 물러난다. 꺼진 화구는 불씨만 넣으면 다시 붙는다.
 * 일곱 화구가 모두 안정적인 불꽃으로 타오르면 황금 레시피 화덕이 열린다. 불이 붙은 화구가 꺼지면 열기(🔥)가 하나 줄고, 3번 꺼지면 실패.
 * 시간 제한 없음. 점수: 성공 1000 + 남은 열기 ×250 + (화구가 한 번도 안 꺼졌으면) 300. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const FUELS={wood:{n:'장작',col:0x8a5a2a},oil:{n:'기름',col:0xf0c030},herb:{n:'허브',col:0x4ab84a}};
const FK=Object.keys(FUELS);
const BX_=13,ZN=-12.5,ZS=10.8;
const CSS=`#mgCook{position:absolute;inset:0;background:#140a06;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgCook canvas{display:block;width:100%;height:100%}
#mgCook .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgCook .row{display:flex;justify-content:space-between;align-items:center;font-size:20px}
#mgCook .hold{display:flex;align-items:center;gap:8px;font-size:16px;opacity:.95}
#mgCook .chip{display:inline-block;width:18px;height:18px;border-radius:50%;border:2px solid #fff;vertical-align:middle}
#mgCook .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgCook .msg.on{opacity:1}
#mgCook .pop{position:absolute;pointer-events:none;font-size:20px;font-weight:700;text-shadow:0 2px 4px #000;animation:ckpop 1.2s ease-out forwards;transform:translate(-50%,-50%);white-space:nowrap}
@keyframes ckpop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-48px}}
#mgCook .ov{position:absolute;inset:0;background:rgba(18,8,4,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgCook .ov h2{margin:0;font-size:32px;color:#ffc070}
#mgCook .ov{--a:#ffb04a;--b:#ff5a2a}
#mgCook .ov{overflow-x:hidden;overflow-y:auto}
#mgCook .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgCook .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgCook .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgCook .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgCook .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgCook .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgCook .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgCook .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgCook .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgCook .ic ul.rl li.w{border-left-color:var(--b)}
#mgCook .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgCook .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgCook .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgCook .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgCook .ihd{gap:8px;margin-bottom:4px}
#mgCook .ic h2{font-size:52px}
#mgCook .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgCook .ic ul.rl{gap:14px}
#mgCook .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgCook .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgCook .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgCook .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgCook .ov{padding:20px 16px 44px}#mgCook .ic{gap:10px;padding:26px 22px 22px}#mgCook .ic h2{font-size:34px}#mgCook .ic p.lead{font-size:18px;line-height:1.4}#mgCook .ic ul.rl{gap:6px}#mgCook .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgCook .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgCook .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgCook .ic h2{font-size:36px}#mgCook .ic ul.rl li{font-size:16px}}
#mgCook .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgCook .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgCook .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgCook .ov b{font-weight:800;color:#fff3b0}
#mgCook .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgCook .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgCook .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgCook .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgCook .ov .keys{font-size:15px;color:#ffe0b0}
#mgCook button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffb060;color:#2a1204;cursor:pointer}
#mgCook .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgCook .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
@media (pointer:coarse){#mgCook .stick{display:block}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
const stoneTex=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#4a3e38';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'20,14,10':'120,100,88'},${Math.random()*.2})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*8,2+Math.random()*4)}g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=3;g.strokeRect(1,1,w-2,h-2);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()},7,6);
const brickTex=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#5a3a30';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let k=0;k<5;k++){g.fillStyle=`rgba(0,0,0,${Math.random()*.2})`;g.fillRect(k*52-(r%2?26:0)+2,r*16+2,48,12)}},6,1);
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
/* 재료 그림(로고): 장작=통나무 · 기름=노란 물방울 · 허브=초록 잎 · 불씨=불꽃 · 물통=파란 물방울 */
function drawIcon(g,x,y,type,k){k=k||1;g.save();g.translate(x,y);g.scale(k,k);g.lineWidth=4;
  if(type==='wood'){g.fillStyle='#8a5a2a';g.strokeStyle='#e8c890';g.beginPath();g.ellipse(0,0,24,17,0,0,7);g.fill();g.stroke();g.fillStyle='#c89a5a';g.beginPath();g.ellipse(9,0,7,12,0,0,7);g.fill();g.strokeStyle='#5a3a1a';g.lineWidth=2;g.beginPath();g.ellipse(9,0,3,6,0,0,7);g.stroke()}
  else if(type==='oil'){g.fillStyle='#f0c030';g.strokeStyle='#fff0b0';g.beginPath();g.moveTo(0,-24);g.quadraticCurveTo(22,4,0,22);g.quadraticCurveTo(-22,4,0,-24);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-7,4,3,7,.3,0,7);g.fill()}
  else if(type==='herb'){g.fillStyle='#4ab84a';g.strokeStyle='#d0ffd0';g.beginPath();g.moveTo(-18,16);g.quadraticCurveTo(-16,-18,18,-16);g.quadraticCurveTo(16,18,-18,16);g.fill();g.stroke();g.beginPath();g.moveTo(-12,10);g.lineTo(10,-10);g.stroke()}
  else if(type==='water'){g.fillStyle='#4a9ae8';g.strokeStyle='#d0ecff';g.beginPath();g.moveTo(0,-24);g.quadraticCurveTo(22,4,0,22);g.quadraticCurveTo(-22,4,0,-24);g.fill();g.stroke();g.strokeStyle='#d0ecff';g.lineWidth=3;g.beginPath();g.moveTo(-9,6);g.quadraticCurveTo(-4,0,0,6);g.quadraticCurveTo(4,12,9,6);g.stroke()}
  else{g.fillStyle='#ff5a1a';g.strokeStyle='#ffd070';g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(24,0,11,19);g.quadraticCurveTo(0,28,-11,19);g.quadraticCurveTo(-24,0,0,-26);g.fill();g.stroke();g.fillStyle='#ffd070';g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(9,8,0,18);g.quadraticCurveTo(-9,8,0,-4);g.fill()}
  g.restore()}
/* 화구 위 조건표: 넣을 연료 순서 + 마지막 불씨. 넣은 것은 어둡게 체크 */
function drawReq(g,w,h,seq,done,lit){g.clearRect(0,0,w,h);const n=seq.length+1,gap=62,x0=w/2-((n-1)*gap)/2;
  g.fillStyle='rgba(18,8,4,.82)';g.beginPath();g.roundRect?g.roundRect(w/2-(n*gap)/2-6,6,n*gap+12,h-12,18):g.rect(w/2-(n*gap)/2-6,6,n*gap+12,h-12);g.fill();
  const chip=(x,type,ok)=>{const y=h/2;g.globalAlpha=ok?.35:1;drawIcon(g,x,y,type,1);
    if(ok){g.globalAlpha=1;g.strokeStyle='#7aff9a';g.lineWidth=6;g.beginPath();g.moveTo(x-12,y);g.lineTo(x-3,y+10);g.lineTo(x+14,y-10);g.stroke()}g.globalAlpha=1};
  seq.forEach((t,i)=>chip(x0+i*gap,t,i<done));chip(x0+seq.length*gap,'ember',lit)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCookCss')){const s=document.createElement('style');s.id='mgCookCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgCook';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);const cvs=renderer.domElement;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x120a08);scene.fog=new THREE.Fog(0x120a08,16,34);
  const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  const hemi=new THREE.HemisphereLight(0xffb888,0x2a1610,.55);scene.add(hemi);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};
  const tex=softTex();
  /* ---- 지하 주방 ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(BX_*2+6,ZS-ZN+8),new THREE.MeshLambertMaterial({map:stoneTex()}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(ZS+ZN)/2);floor.receiveShadow=true;scene.add(floor);
  const wmat=new THREE.MeshLambertMaterial({map:brickTex()});
  BX(BX_*2+6,7,1,wmat,0,3.5,ZN-3.4,null,false);BX(1,7,ZS-ZN+8,wmat,-BX_-2.5,3.5,(ZS+ZN)/2,null,false);BX(1,7,ZS-ZN+8,wmat,BX_+2.5,3.5,(ZS+ZN)/2,null,false);
  for(const x of[-10,-5,0,5,10]){const a=new THREE.Mesh(new THREE.TorusGeometry(2.2,.35,6,16,Math.PI),M(0x3a2c26));a.position.set(x,3.6,ZN-2.8);scene.add(a)}   // 벽 아치
  // 천장에서 늘어진 냄비·국자 (분위기)
  const hang=[];for(let i=0;i<9;i++){const g=new THREE.Group();const x=-12+i*3,z=-9+(i%3)*5;g.position.set(x,5.6,z);scene.add(g);const rope=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.6,4),M(0x2a2a2a));rope.position.y=.8;g.add(rope);const pot=new THREE.Mesh(new THREE.CylinderGeometry(.35,.28,.4,10),M(0x5a5a62));pot.position.y=-.1;g.add(pot);hang.push({g,ph:Math.random()*6})}
  /* ---- 사람(주인공) ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=()=>{const g=new THREE.Group();BX(.7,1.1,.4,M(0xf4f4f6),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})})||stub();
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  /* 들고 있는 재료 */
  const holdG=new THREE.Group();holdG.position.set(0,3.0,0);me.g.add(holdG);
  const ITEMS={};
  {const w=new THREE.Group();for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.7,8),M(0x8a5a2a));l.rotation.z=Math.PI/2;l.position.set(0,i*.14-.14,(i%2)*.12);w.add(l)}ITEMS.wood=w;
   const o=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.55,10),M(0xf0c030,{emissive:0x302000}));o.add(b);const nk=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,.25,8),M(0xd8a820));nk.position.y=.38;o.add(nk);ITEMS.oil=o;
   const h=new THREE.Group();for(let i=0;i<5;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.12,.55,5),M(0x4ab84a,{emissive:0x0a280a}));lf.position.set((i-2)*.1,0,0);lf.rotation.z=(i-2)*.25;h.add(lf)}ITEMS.herb=h;
   const e=new THREE.Group();const c=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),new THREE.MeshBasicMaterial({color:0xff6a1a}));e.add(c);const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xff8a2a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));hl.scale.set(1.8,1.8,1);e.add(hl);ITEMS.ember=e;
   const q=new THREE.Group();const bk=new THREE.Mesh(new THREE.CylinderGeometry(.3,.24,.38,10),M(0x4a8ad8));q.add(bk);const wt=new THREE.Mesh(new THREE.CircleGeometry(.28,10),new THREE.MeshBasicMaterial({color:0x9ad8ff}));wt.rotation.x=-Math.PI/2;wt.position.y=.2;q.add(wt);ITEMS.water=q}
  Object.values(ITEMS).forEach(g=>{g.visible=false;holdG.add(g)});
  /* ---- 보관함 5곳 ---- */
  const stor=[];
  const mkStor=(type,x,z,label)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    if(type==='wood'){BX(2.2,.9,1.4,M(0x6a4a2a),0,.45,0,g);for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,1.9,8),M(0x8a5a2a));l.rotation.z=Math.PI/2;l.position.set(0,1+(i%3)*.3,(i%3-1)*.3+(Math.floor(i/3)-.5)*.1);g.add(l)}}
    if(type==='oil'){BX(2.6,.2,1,M(0x5a3a1a),0,.9,0,g);BX(2.6,.2,1,M(0x5a3a1a),0,1.7,0,g);for(let i=0;i<5;i++){for(const y of[1.15,1.95]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.5,8),M(0xf0c030,{emissive:0x302000}));b.position.set(-1+i*.5,y,0);g.add(b)}}}
    if(type==='herb'){const bk=new THREE.Mesh(new THREE.CylinderGeometry(.9,.7,.8,12),M(0x8a6a3a));bk.position.y=.4;g.add(bk);for(let i=0;i<9;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,5),M(0x4ab84a,{emissive:0x0a280a}));lf.position.set(Math.cos(i)*.4,1.1,Math.sin(i)*.4);lf.rotation.set(Math.sin(i)*.4,0,Math.cos(i)*.4);g.add(lf)}}
    if(type==='ember'){const p=new THREE.Mesh(new THREE.CylinderGeometry(.9,.6,.9,14),M(0x2a2a30));p.position.y=.45;g.add(p);const c=new THREE.Mesh(new THREE.SphereGeometry(.6,12,8,0,Math.PI*2,0,Math.PI*.5),new THREE.MeshBasicMaterial({color:0xff6a1a}));c.position.y=.9;g.add(c);const l=new THREE.PointLight(0xff7a2a,1.4,9);l.position.y=1.5;g.add(l)}
    if(type==='water'){const b=new THREE.Mesh(new THREE.CylinderGeometry(.8,.65,.9,14),M(0x4a8ad8));b.position.y=.45;g.add(b);const w=new THREE.Mesh(new THREE.CircleGeometry(.76,14),new THREE.MeshBasicMaterial({color:0x9ad8ff}));w.rotation.x=-Math.PI/2;w.position.y=.9;g.add(w);const h=new THREE.Mesh(new THREE.TorusGeometry(.7,.04,6,14,Math.PI),M(0x2a3a5a));h.position.y=.95;g.add(h)}
    const cols={wood:0x8a5a2a,oil:0xf0c030,herb:0x4ab84a,ember:0xff6a1a,water:0x4a8ad8};const ring=new THREE.Mesh(new THREE.RingGeometry(1.7,1.95,32),new THREE.MeshBasicMaterial({color:cols[type],transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;g.add(ring);
    const lc=document.createElement('canvas');lc.width=lc.height=160;const lg=lc.getContext('2d');
    lg.fillStyle='rgba(18,8,4,.85)';lg.beginPath();lg.arc(80,80,74,0,7);lg.fill();lg.lineWidth=7;lg.strokeStyle='#'+cols[type].toString(16).padStart(6,'0');lg.beginPath();lg.arc(80,80,70,0,7);lg.stroke();drawIcon(lg,80,82,type,2.2);
    const logo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(lc),transparent:true,depthWrite:false}));logo.scale.set(1.45,1.45,1);logo.position.set(0,type==='wood'?2.4:type==='oil'?2.9:2.5,0);g.add(logo);
    const s={type,x,z,g,ring,cd:0,logo,ly:logo.position.y};stor.push(s);return s};
  mkStor('wood',-7,9.2);mkStor('oil',0,9.2);mkStor('herb',7,9.2);mkStor('water',2.1,4.4);mkStor('ember',-2.1,4.4);
  /* ---- 화구 7개 (반원) ---- */
  const hearths=[];
  const lens=[1,1,2,2,2,1,1];
  for(let k=0;k<7;k++){
    const a=(195+k*25)*Math.PI/180;const x=Math.cos(a)*10.5,z=4+Math.sin(a)*10.2;
    const seq=[];for(let i=0;i<lens[k];i++)seq.push(FK[Math.floor(Math.random()*3)]);
    const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,4-z)*0+Math.atan2(-(x),-(z-4))*0;scene.add(g);
    /* 돌 화덕: 몸통 + 아궁이 + 굴뚝 + 석쇠 */
    BX(2.6,1.9,1.9,M(0x6a5a52),0,.95,0,g);BX(1.5,.9,.4,M(0x1a0c08),0,.85,.85,g);const arch=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.4,12,1,false,0,Math.PI),M(0x1a0c08));arch.rotation.x=Math.PI/2;arch.rotation.z=Math.PI/2;arch.position.set(0,1.3,.85);g.add(arch);
    BX(.8,1.6,.8,M(0x5a4a42),0,2.7,-.3,g);BX(2.9,.2,2.2,M(0x4a3a34),0,1.95,0,g);
    const flames=[0,1,2].map(i=>{const f=new THREE.Mesh(new THREE.ConeGeometry(.5-i*.12,1.2-i*.2,8),new THREE.MeshBasicMaterial({color:[0xff5a1a,0xffa02a,0xfff0a0][i],transparent:true,opacity:.92}));f.position.set(0,.9+i*.08,.9);g.add(f);return f});
    const light=new THREE.PointLight(0xff7a2a,0,12,1.6);light.position.set(x,2,z+1);scene.add(light);
    const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xff7a2a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));glow.scale.set(6,6,1);glow.position.set(0,1.2,1.2);g.add(glow);
    const ring=new THREE.Mesh(new THREE.RingGeometry(1.8,2.05,32),new THREE.MeshBasicMaterial({color:0xffa050,transparent:true,opacity:.4,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.set(0,.05,1.1);g.add(ring);
    const cvsReq=document.createElement('canvas');cvsReq.width=330;cvsReq.height=92;const ctxR=cvsReq.getContext('2d');const rtex=new THREE.CanvasTexture(cvsReq);
    const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:rtex,transparent:true,depthWrite:false}));spr.scale.set(4.4,1.2,1);spr.position.set(x,4.5,z+.6);scene.add(spr);
    const h={k,x,z,g,seq,done:0,lit:false,flame:0,stable:0,flames,light,glow,ring,ctxR,rtex,spr,cd:0,out:false,fx:0,lostOnce:false};
    hearths.push(h);const redraw=()=>{drawReq(ctxR,330,92,seq,h.done,h.lit);rtex.needsUpdate=true};h.redraw=redraw;redraw()}
  /* 황금 레시피 화덕 (처음엔 사슬로 잠겨 있다) */
  const gold=new THREE.Group();gold.position.set(0,0,ZN+.2);scene.add(gold);
  BX(4.6,3.6,2.4,M(0x8a6a1a,{emissive:0x201400}),0,1.8,0,gold);const doorL=BX(1.9,2.6,.3,M(0x4a3a10),-1.0,1.5,1.25,gold),doorR=BX(1.9,2.6,.3,M(0x4a3a10),1.0,1.5,1.25,gold);
  const chain=[];for(let i=0;i<7;i++){const c=BX(.5,.1,.1,M(0x3a3a42),-1.8+i*.6,1.5+Math.sin(i)*.05,1.45,gold);c.rotation.z=i%2?.2:-.2;chain.push(c)}
  const goldLight=new THREE.PointLight(0xffd060,0,18,1.4);goldLight.position.set(0,2.2,ZN+2.2);scene.add(goldLight);
  const burst=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffe090,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));burst.scale.set(2,2,1);burst.position.set(0,2.4,ZN+1.6);scene.add(burst);
  const star=[];for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09,5,4),new THREE.MeshBasicMaterial({color:0xffe090}));m.visible=false;scene.add(m);star.push({m,vx:0,vy:0,vz:0,t:0})}
  /* ---- 연기·그을음 유령 ---- */
  const ghosts=[];
  function spawnGhost(){const g=new THREE.Group();const edge=Math.floor(Math.random()*3);let x,z;   /* 유령은 옆이나 앞에서 나타나, 화구로 가는 길에 나를 지나친다 → 물통으로 막기 쉽다 */
    if(edge===0){x=-BX_-1.5;z=R(-3,9)}else if(edge===1){x=BX_+1.5;z=R(-3,9)}else{x=R(-BX_+2,BX_-2);z=ZS+1.8}
    const mat=new THREE.MeshLambertMaterial({color:0x2a2622,transparent:true,opacity:.72,emissive:0x0a0806});
    for(let j=0;j<6;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.55+Math.random()*.4,8,6),mat);s.position.set(R(-.5,.5),1.6+R(-.5,.8),R(-.5,.5));g.add(s)}
    for(const ex of[-.3,.3]){const e=new THREE.Mesh(new THREE.SphereGeometry(.1,6,5),new THREE.MeshBasicMaterial({color:0xff3a1a}));e.position.set(ex,1.9,.62);g.add(e)}
    const tail=[];for(let j=0;j<8;j++){const t=new THREE.Mesh(new THREE.SphereGeometry(.2-j*.015,5,4),new THREE.MeshBasicMaterial({color:0x1a1614,transparent:true,opacity:.6}));scene.add(t);tail.push(t)}
    g.position.set(x,0,z);scene.add(g);ghosts.push({g,tail,x,z,ph:Math.random()*6,life:0,hist:[]})}
  /* 불똥·연기 입자 */
  const sparks=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.1),new THREE.MeshBasicMaterial({color:0xffe07a}));m.visible=false;scene.add(m);sparks.push({m,vx:0,vy:0,vz:0,t:0})}
  let spI=0;const spark=(x,y,z,n,col)=>{for(let i=0;i<n;i++){const s=sparks[spI++%sparks.length];s.m.visible=true;s.m.material.color.setHex(col||0xffe07a);s.m.position.set(x,y,z);const a=Math.random()*6.28,v=R(1.5,5);s.vx=Math.cos(a)*v;s.vz=Math.sin(a)*v;s.vy=R(2,6);s.t=.6}};

  /* ---- 입력·화면 ---- */
  const P={x:0,z:7,yaw:Math.PI,ft:0,held:null,stun:0,hearts:3,clean:true,pickCd:0};
  const keys={};let joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';wrap.appendChild(stick);let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="hp"></b><b class="cnt"></b></div><div class="hold"></div>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),cntE=hud.querySelector('.cnt'),holdE=hud.querySelector('.hold');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  const v3=new THREE.Vector3();
  const pop=(t,x,y,z,col)=>{const r=cvs.getBoundingClientRect();v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),1250)};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let state='ready',clock=0,end=null,raf=0,last=performance.now(),cleaned=false,spawnT=6,shake=0,winT=0;
  cam.position.set(0,12,P.z+6.5);
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  function finish(ok){
    if(end)return;state='over';
    const lit=hearths.filter(h=>h.lit&&h.stable>=4).length;
    const sc=ok?Math.round(1000+P.hearts*250+(P.clean?300:0)):Math.round(100+hearths.filter(h=>h.lit).length*90);
    const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:ok,hearts:P.hearts,clean:P.clean,lit:hearths.filter(h=>h.lit).length}};
    setTimeout(()=>overlay(`<h2>${ok?'🔥 전설의 만찬이 시작된다':'🌫️ 화덕이 모두 식었다'}</h2><p>${ok?'일곱 화구가 한꺼번에 타오르자 황금 레시피 화덕이 활짝 열렸다. 전설의 레시피가 완성됐다!':'연기가 지하 주방을 삼켜 버렸다. 불꽃을 지키지 못했다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffc070">${g}</b> · ${sc}점<br>남은 열기 ${P.hearts} · 화구가 한 번도 안 꺼짐 ${P.clean?'✔':'✘'}</p>`,'▶ 결과 받기',done),ok?1500:700)}
  function setHeld(t){P.held=t;Object.entries(ITEMS).forEach(([k,g])=>g.visible=(k===t));const ch={wood:'#8a5a2a',oil:'#f0c030',herb:'#4ab84a',ember:'#ff6a1a',water:'#4a8ad8'},nm={wood:'장작',oil:'기름',herb:'허브',ember:'불씨',water:'물통'};
    holdE.innerHTML=t?`<span class="chip" style="background:${ch[t]}"></span> ${nm[t]}을(를) 들고 있다`:'<span style="opacity:.6">빈손 — 보관함에 닿으면 집는다</span>'}
  setHeld(null);
  function lose(h){h.lit=false;h.flame=0;h.stable=0;h.out=true;h.lostOnce=true;P.clean=false;P.hearts--;h.redraw();say('💨 화구가 꺼졌다! 열기가 줄었다',2);shake=.4;spark(h.x,1.4,h.z+1,8,0x555555);if(P.hearts<=0){P.hearts=0;state='over';finish(false)}}
  function deliver(h){
    const it=P.held;if(!it||it==='water')return;
    if(h.lit){return}  // 이미 붙은 화구
    const need=h.out?'ember':(h.done<h.seq.length?h.seq[h.done]:'ember');
    if(it===need){
      if(it==='ember'){h.lit=true;h.out=false;h.flame=.6;h.stable=0;h.fx=1;say('🔥 불이 붙었다!',1.4);spark(h.x,1.6,h.z+1,14);shake=.2;pop('🔥',h.x,3.4,h.z+1,'#ffc070')}
      else{h.done++;spark(h.x,1.3,h.z+1,6,FUELS[it].col);pop(FUELS[it].n+' ✔',h.x,3.6,h.z+1,'#9aff9a')}
      setHeld(null);P.pickCd=.35;h.redraw();
    }else{
      h.done=0;setHeld(null);P.pickCd=.35;h.redraw();pop('순서가 틀렸다!',h.x,3.6,h.z+1,'#ff8a6a');spark(h.x,1.2,h.z+1,10,0x222222);shake=.25;h.fx=-1}
  }
  function step(dt){
    clock+=dt;
    if(state==='play'||state==='won'){
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.stun-=dt;P.pickCd-=dt;
      const sp=P.stun>0?0:5.8;P.x+=ix*sp*dt;P.z+=iz*sp*dt;
      if(L>.1&&P.stun<=0){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*14)}
      P.x=Math.max(-BX_,Math.min(BX_,P.x));P.z=Math.max(ZN+1,Math.min(ZS,P.z));
      for(const h of hearths){const dx=P.x-h.x,dz=P.z-h.z;if(Math.abs(dx)<1.7&&dz>-1&&dz<1.4+.4){if(Math.abs(dx)<1.5&&dz>-1.2&&dz<2.6){} }
        // 화구는 단단한 물체: 밀어낸다
        const bx=Math.abs(dx)<1.7&&dz>-1.3&&dz<1.15;if(bx){if(dz>.3)P.z=h.z+1.15;else P.x=h.x+Math.sign(dx||1)*1.7}}
      if(state==='play'){
        for(const s of stor){const d=Math.hypot(P.x-s.x,P.z-s.z);s.cd-=dt;
          if(d<1.9&&s.cd<=0&&P.pickCd<=0){
            if(!P.held){setHeld(s.type);P.pickCd=.5;s.cd=.5;spark(s.x,1.4,s.z,4,0xffffff)}
            else if(P.held===s.type){setHeld(null);P.pickCd=.6;s.cd=1.2}}}
        for(const h of hearths){const d=Math.hypot(P.x-h.x,P.z-(h.z+1.1));h.cd-=dt;if(d<2.1&&h.cd<=0&&P.held&&P.held!=='water'&&P.pickCd<=0){h.cd=.5;deliver(h)}}
      }
    }
    /* 화구: 불꽃 세기 · 안정 · 빛 */
    let lit=0,stableAll=true;
    for(const h of hearths){
      if(h.lit){lit++;h.flame=Math.min(1,h.flame+dt*.1);if(h.flame>=.55)h.stable+=dt;else h.stable=0;if(h.flame<=0)lose(h)}
      if(!(h.lit&&h.stable>=4))stableAll=false;
      const f=h.lit?h.flame:0;h.flames.forEach((m,i)=>{m.visible=f>.02;const fl=(.6+.4*f)*(1+.12*Math.sin(clock*(9+i*3)+h.k));m.scale.set(.5+f*.9,(.35+f*1.1)*fl,.5+f*.9);m.position.y=.55+f*.4+i*.05});
      h.light.intensity=f*2.6*(.92+.08*Math.sin(clock*11+h.k));h.glow.material.opacity=f*.9;h.ring.material.opacity=h.lit?.15:.4+.2*Math.sin(clock*4+h.k);
      h.spr.material.opacity=h.lit?.45+.3*(1-f):1;h.spr.position.y=4.5+Math.sin(clock*2+h.k)*.06;
      if(h.fx>0){h.fx-=dt;h.g.position.y=Math.sin(h.fx*40)*.03}else if(h.fx<0){h.fx+=dt;h.g.position.x=h.x+Math.sin(h.fx*60)*.05}else{h.g.position.set(h.x,0,h.z)}
      if(h.fx===0||Math.abs(h.fx)<.001){h.fx=0;h.g.position.set(h.x,0,h.z)}
    }
    /* 불이 붙을수록 밝아지고 연기가 물러난다 */
    hemi.intensity+=((.5+lit*.09)-hemi.intensity)*Math.min(1,dt*2);scene.fog.far+=((32+lit*2.4)-scene.fog.far)*Math.min(1,dt*2);scene.fog.near+=((15+lit*1.2)-scene.fog.near)*Math.min(1,dt*2);
    const bgc=new THREE.Color(0x120a08).lerp(new THREE.Color(0x3a1c0e),lit/7);scene.background.copy(bgc);scene.fog.color.copy(bgc);
    cntE.textContent=`🔥 불 붙은 화구 ${lit} / 7`;hpE.textContent='열기 '+'🔥'.repeat(Math.max(0,P.hearts))+'▫️'.repeat(3-Math.max(0,P.hearts));
    /* 유령 */
    if(state==='play'){
      spawnT-=dt;if(spawnT<=0){spawnT=Math.max(3.5,9-lit*1.0)+R(0,3);if(lit<7)spawnGhost();spawnT*=1+lit*.25}
      for(let gi=ghosts.length-1;gi>=0;gi--){const gh=ghosts[gi];gh.life+=dt;
        let tx=P.x,tz=P.z;let tgt=null,bd=1e9;for(const h of hearths){if(!h.lit)continue;const d=Math.hypot(h.x-gh.x,h.z-gh.z);if(d<bd){bd=d;tgt=h}}
        if(tgt){tx=tgt.x;tz=tgt.z+1.2}
        const dx=tx-gh.x,dz=tz-gh.z,d=Math.hypot(dx,dz)||1,spd=Math.max(1.1,2.5-lit*.2);gh.x+=dx/d*spd*dt+Math.sin(clock*2+gh.ph)*.5*dt;gh.z+=dz/d*spd*dt+Math.cos(clock*1.7+gh.ph)*.5*dt;
        gh.g.position.set(gh.x,Math.sin(clock*2+gh.ph)*.2,gh.z);gh.g.rotation.y=Math.atan2(dx,dz);gh.g.children.forEach((c,i)=>{if(c.isMesh&&i<6)c.scale.setScalar(1+.12*Math.sin(clock*3+i+gh.ph))});
        gh.hist.unshift([gh.x,gh.z]);if(gh.hist.length>40)gh.hist.pop();gh.tail.forEach((t,j)=>{const q=gh.hist[Math.min(gh.hist.length-1,(j+1)*4)]||[gh.x,gh.z];t.position.set(q[0],.8+j*.08,q[1])});
        let gone=false;
        if(tgt&&d<1.4){tgt.flame-=.45;tgt.fx=-.4;spark(tgt.x,1.5,tgt.z+1,8,0x555555);pop('💨 불꽃이 약해졌다',tgt.x,3.4,tgt.z+1,'#c8c0b8');shake=.2;gone=true}
        else if(Math.hypot(P.x-gh.x,P.z-gh.z)<1.5){
          if(P.held==='water'){setHeld(null);pop('쉬익! 연기를 쫓았다',gh.x,3,gh.z,'#9ad8ff');spark(gh.x,1.6,gh.z,14,0x9ad8ff);gone=true}
          else{P.stun=.8;if(P.held){const l=P.held;setHeld(null);pop('콜록! '+(l==='ember'?'불씨':FUELS[l]?FUELS[l].n:'물통')+'을 떨어뜨렸다',P.x,3,P.z,'#ffb890')}else pop('콜록!',P.x,3,P.z,'#ffb890');gone=true;shake=.2}}
        if(gone||gh.life>50){scene.remove(gh.g);gh.tail.forEach(t=>scene.remove(t));ghosts.splice(gi,1)}}
      if(stableAll&&lit===7){state='won';winT=0;say('🌟 일곱 화구가 모두 타오른다!',3)}
    }
    /* 승리 연출: 황금 화덕이 열린다 */
    if(state==='won'){winT+=dt;const k=Math.min(1,winT/2.2);doorL.position.x=-1.0-k*1.7;doorR.position.x=1.0+k*1.7;chain.forEach((c,i)=>{c.position.y=1.5-k*1.2*(1+i*.1);c.visible=k<.9});goldLight.intensity=k*5;burst.material.opacity=k*.9;burst.scale.setScalar(2+k*12);
      if(winT>.3&&winT<.4)for(const s of star){s.m.visible=true;s.m.position.set(0,2.4,ZN+1.6);const a=Math.random()*6.28,v=R(2,9);s.vx=Math.cos(a)*v;s.vz=Math.sin(a)*v*.5;s.vy=R(3,9);s.t=2}
      if(winT>2.8&&!end)finish(true)}
    for(const s of star)if(s.t>0){s.t-=dt;s.vy-=8*dt;s.m.position.x+=s.vx*dt;s.m.position.y+=s.vy*dt;s.m.position.z+=s.vz*dt;if(s.t<=0)s.m.visible=false}
    for(const s of sparks)if(s.t>0){s.t-=dt;s.vy-=12*dt;s.m.position.x+=s.vx*dt;s.m.position.y=Math.max(.05,s.m.position.y+s.vy*dt);s.m.position.z+=s.vz*dt;if(s.t<=0)s.m.visible=false}
    for(const s of stor){s.ring.material.opacity=.35+.25*Math.sin(clock*3+s.x);s.logo.position.y=s.ly+Math.sin(clock*2.2+s.x)*.12}
    hang.forEach(o=>{o.g.rotation.z=Math.sin(clock*.8+o.ph)*.05});
    /* 주인공 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;holdG.position.y=3.0+Math.sin(clock*4)*.04;
    const mv=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&!end.stats.win){me.g.rotation.x=-Math.PI/2;me.g.position.y=.3;pose(me,'idle',0)}
    else if(state==='won'||state==='over')pose(me,'cheers',clock);
    else if(P.stun>0)pose(me,'flinch',(.22+.73*Math.min(1,1-P.stun/.8))*2);
    else if(mv){P.ft+=dt;pose(me,'run',P.ft)}else pose(me,'idle',clock);
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    const kc=Math.min(1,dt*5);cam.position.x+=(P.x*.7+sx-cam.position.x)*kc;cam.position.z+=(Math.max(P.z-1.5,-5)+8.2-cam.position.z)*kc;cam.position.y=15+sy;cam.lookAt(cam.position.x,.3,cam.position.z-8.8);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[요리사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__cookDbg={me,cam,P,hearths,stor,ghosts,get state(){return state},step,deliver,setHeld,keys,spawnGhost};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#4a2008"/><stop offset=".65" stop-color="#0e0604"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#140a06"/><polygon points="0,600 800,600 560,330 240,330" fill="#120a06"/><polygon points="0,0 240,190 240,330 0,600" fill="#201008"/><polygon points="800,0 560,190 560,330 800,600" fill="#201008"/><rect x="240" y="190" width="320" height="140" fill="#140a06"/>
<g stroke="#5a3a22" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g fill="#1a0e08" stroke="#5a3a22" stroke-width="3"><path d="M250,330 v-80 q50,-70 100,0 v80z"/><path d="M450,330 v-80 q50,-70 100,0 v80z"/></g><g filter="url(#igl)"><ellipse cx="300" cy="310" rx="34" ry="30" fill="#ff7a1a" opacity=".9"/><ellipse cx="500" cy="310" rx="34" ry="30" fill="#ff7a1a" opacity=".9"/><ellipse cx="300" cy="316" rx="18" ry="18" fill="#ffd23a"/><ellipse cx="500" cy="316" rx="18" ry="18" fill="#ffd23a"/></g>
<g stroke="#8a8a9a" stroke-width="3"><line x1="60" y1="60" x2="60" y2="200"/><line x1="740" y1="60" x2="740" y2="200"/></g><g fill="#2a2a34" stroke="#6a6a7a" stroke-width="2"><ellipse cx="60" cy="214" rx="38" ry="22"/><ellipse cx="740" cy="214" rx="38" ry="22"/></g>
<ellipse cx="130" cy="470" rx="50" ry="15" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="130" cy="462" rx="25" ry="35" fill="#ff8a1a" opacity=".95"/></g><ellipse cx="260" cy="540" rx="56" ry="17" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="260" cy="532" rx="28" ry="39" fill="#ff8a1a" opacity=".95"/></g><ellipse cx="400" cy="490" rx="60" ry="18" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="400" cy="482" rx="30" ry="42" fill="#ffd23a" opacity="1"/></g><ellipse cx="540" cy="545" rx="56" ry="17" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="540" cy="537" rx="28" ry="39" fill="#5a3a22" opacity=".35"/></g><ellipse cx="670" cy="470" rx="50" ry="15" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="670" cy="462" rx="25" ry="35" fill="#ff8a1a" opacity=".9"/></g><ellipse cx="190" cy="400" rx="34" ry="10" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="190" cy="392" rx="17" ry="24" fill="#5a3a22" opacity=".3"/></g><ellipse cx="610" cy="400" rx="34" ry="10" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="610" cy="392" rx="17" ry="24" fill="#ff8a1a" opacity=".8"/></g>
<g fill="#cfcfe0" opacity=".16" filter="url(#igs)"><ellipse cx="170" cy="330" rx="50" ry="70"/><ellipse cx="640" cy="320" rx="50" ry="70"/></g><g fill="#e8f0ff" filter="url(#igl)"><ellipse cx="150" cy="310" rx="4.5" ry="2.4"/><ellipse cx="170" cy="310" rx="4.5" ry="2.4"/><ellipse cx="620" cy="300" rx="4.5" ry="2.4"/><ellipse cx="640" cy="300" rx="4.5" ry="2.4"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ffb04a;--b:#ff5a2a"><div class="ihd"><span class="tag">FIRE KITCHEN</span><h2>🔥 요리사 게임</h2></div><p class="lead">꺼져가는 <b>화구 7개</b>를 모두 되살려라!</p><ul class="rl"><li><i>1</i><span>화구 위에 적힌 <b>순서대로</b> 연료(장작·기름·허브)를 넣고, 마지막에 <b>불씨</b></span></li><li><i>2</i><span>순서가 틀리면 재료가 타서 처음부터</span></li><li><i>3</i><span>연기 유령은 <b>물통</b>을 들고 닿으면 쫓아낸다 · <b>W A S D</b> 이동</span></li><li class="w"><i>!</i><span>화구가 3번 꺼지면 실패</span></li></ul></div>`,'▶ 주방에 들어선다',()=>{state='play';say('🔥 화구 위의 순서대로 연료를 채워라',3)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_cook={title:'요리사 게임',run};
})();
