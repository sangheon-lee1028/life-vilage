/* ===== 🎩 마술사 게임 — 거울 속 분신과 반전 동선 맞추기 (직업별 미니게임 · 마술사 3→4단계) =====
 * 3D 대칭 조작 퍼즐. 마술사는 인생 마을에서 고른 캐릭터 그대로.
 * 대형 금테 거울 일루전 무대. 왼쪽은 현실 무대, 오른쪽은 거울 속 세계. 마술사가 움직이면 거울 분신이 반전된 방향으로 같이 움직인다.
 * 조작: W A S D (또는 방향키)로 한 칸씩. 마술사와 분신이 동시에 한 칸씩 움직이고, 각자 앞이 막혀 있으면 그쪽만 제자리에 남는다.
 *   ▸ 현실의 벽과 거울 속의 벽은 다르다. 한쪽을 벽에 비벼서 두 사람 사이의 간격(오프셋)을 조절하라.
 *   ▸ 현실과 거울 양쪽의 마법진 위에 동시에 올라선 순간 연기가 터지며 일루전이 완성된다. (관객 환호!)
 *   ▸ 총 4막: 1·2막 좌우 반전 → 3막 상하 반전 → 4막 상하좌우 모두 반전(점대칭). 판은 매번 새로 만들어지고 풀 수 있는 것만 나온다.
 *   ▸ R 키 = 이 막 다시 하기(+3수) · Z 키 = 한 수 되돌리기 · H 키 = 힌트(다음 한 수, +1수). 움직인 횟수에는 그대로 센다
 * 시간 제한 없음. 점수: 800 + 막마다(최소의 1.15배 이내 300 · 1.6배 이내 240 · 2.5배 이내 180 · 깨기만 해도 120). 등급 S 1900 · A 1700 · B 1500 · C 깨기만 해도 */
(function(){
const GRADES=[['S',1900],['A',1700],['B',1500],['C',0]];
const W=6,H=6,T=1.9,GAP=3.4;
const ACTS=[
 {mode:'h',minL:4,maxL:8,t:'1막 · 좌우 반전',sub:'오른쪽으로 가면 분신은 왼쪽으로'},
 {mode:'h',minL:7,maxL:11,t:'2막 · 좌우 반전 (벽이 많아졌다)',sub:'벽에 비벼 간격을 맞춰라'},
 {mode:'v',minL:8,maxL:12,t:'3막 · 상하 반전',sub:'위로 가면 분신은 아래로'},
 {mode:'hv',minL:9,maxL:13,t:'4막 · 점대칭 (상하좌우 모두 반전)',sub:'분신은 늘 정반대로'}];
const DIRS={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]};
const CSS=`#mgMagic{position:absolute;inset:0;background:#120a1c;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgMagic canvas{display:block;width:100%;height:100%}
#mgMagic .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgMagic .row{display:flex;justify-content:space-between;font-size:19px;gap:10px}
#mgMagic .sub{font-size:15px;opacity:.9;margin-top:2px}
#mgMagic .keys{position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));text-align:center;font-size:14px;opacity:.85;text-shadow:0 2px 6px #000;pointer-events:none}
#mgMagic .msg{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:28px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgMagic .msg.on{opacity:1}
#mgMagic .ov{position:absolute;inset:0;background:rgba(14,6,26,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgMagic .ov h2{margin:0;font-size:32px;color:#ffd878}
#mgMagic .ov{--a:#ffd23a;--b:#7ad8ff}
#mgMagic .ov{overflow-x:hidden;overflow-y:auto}
#mgMagic .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgMagic .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgMagic .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgMagic .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgMagic .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgMagic .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgMagic .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgMagic .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgMagic .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgMagic .ic ul.rl li.w{border-left-color:var(--b)}
#mgMagic .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgMagic .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgMagic .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgMagic .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgMagic .ihd{gap:8px;margin-bottom:4px}
#mgMagic .ic h2{font-size:52px}
#mgMagic .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgMagic .ic ul.rl{gap:14px}
#mgMagic .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgMagic .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgMagic .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgMagic .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgMagic .ov{padding:20px 16px 44px}#mgMagic .ic{gap:10px;padding:26px 22px 22px}#mgMagic .ic h2{font-size:34px}#mgMagic .ic p.lead{font-size:18px;line-height:1.4}#mgMagic .ic ul.rl{gap:6px}#mgMagic .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgMagic .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgMagic .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgMagic .ic h2{font-size:36px}#mgMagic .ic ul.rl li{font-size:16px}}
#mgMagic .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgMagic .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgMagic .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgMagic .ov b{font-weight:800;color:#fff3b0}
#mgMagic .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgMagic .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgMagic .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgMagic .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgMagic .ov .k{font-size:15px;color:#ffe9b8}
#mgMagic .ov table{border-collapse:collapse;font-size:14px}
#mgMagic .ov td{padding:2px 10px;text-align:left}
#mgMagic button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffd878;color:#2a1a04;cursor:pointer}
#mgMagic .pad{position:absolute;left:0;right:0;bottom:max(34px,calc(env(safe-area-inset-bottom) + 22px));display:none;justify-content:center}
#mgMagic .dp{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,58px);gap:6px}
#mgMagic .dp div{background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px}
@media (pointer:coarse){#mgMagic .pad{display:flex}#mgMagic .keys{display:none}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const ri=n=>Math.floor(Math.random()*n);
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
const runeTex=(col)=>canvasTex(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=7;g.shadowColor=col;g.shadowBlur=14;g.beginPath();g.arc(w/2,h/2,108,0,7);g.stroke();g.beginPath();g.arc(w/2,h/2,86,0,7);g.stroke();for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*4/5,b=-Math.PI/2+(i+1)*Math.PI*4/5;g.beginPath();g.moveTo(w/2+Math.cos(a)*86,h/2+Math.sin(a)*86);g.lineTo(w/2+Math.cos(b)*86,h/2+Math.sin(b)*86);g.stroke()}});
const woodFloor=()=>canvasTex(128,128,(g,w,h)=>{for(let i=0;i<4;i++){g.fillStyle=['#9a6a3e','#a87644','#8e6038','#b28050'][i];g.fillRect(0,i*32,w,32);g.fillStyle='rgba(40,20,6,.5)';g.fillRect(0,i*32,w,2)}});
const mirrorFloor=()=>canvasTex(128,128,(g,w,h)=>{g.fillStyle='#4a5a9a';g.fillRect(0,0,w,h);g.fillStyle='#6a7ac0';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='rgba(220,240,255,.35)';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2)});

/* ---- 판 만들기: 두 방의 벽 배치를 무작위로 만들고, 가장 짧은 해(최소 수)를 BFS로 확인 ---- */
function solve(L,mode){
  const mx=(mode==='h'||mode==='hv')?-1:1,my=(mode==='v'||mode==='hv')?-1:1;
  const free=(g,c,r)=>c>=0&&r>=0&&c<W&&r<H&&!g[r][c];
  const enc=(a,b,c,d)=>((a*H+b)*W+c)*H+d;
  const start=enc(L.s1[0],L.s1[1],L.s2[0],L.s2[1]);const dist=new Map([[start,0]]);const par=new Map();const q=[[L.s1[0],L.s1[1],L.s2[0],L.s2[1]]];
  for(let i=0;i<q.length;i++){const [a,b,c,d]=q[i],cur=dist.get(enc(a,b,c,d));
    if(a===L.g1[0]&&b===L.g1[1]&&c===L.g2[0]&&d===L.g2[1]){const path=[];let k=enc(a,b,c,d);while(par.has(k)){const p=par.get(k);path.unshift(p[1]);k=p[0]}return{n:cur,path}}
    for(const k of['w','s','a','d']){const [dx,dy]=DIRS[k];const na=free(L.R,a+dx,b+dy)?a+dx:a,nb=free(L.R,a+dx,b+dy)?b+dy:b;const ex=c+dx*mx,ey=d+dy*my;const nc=free(L.M,ex,ey)?ex:c,nd=free(L.M,ex,ey)?ey:d;
      const key=enc(na,nb,nc,nd);if(!dist.has(key)){dist.set(key,cur+1);par.set(key,[enc(a,b,c,d),k]);q.push([na,nb,nc,nd])}}}
  return null}
function genLevel(act){
  for(let tries=0;tries<6000;tries++){
    const mk=()=>{const g=Array.from({length:H},()=>Array(W).fill(0));const n=Math.round(W*H*R(.2,.3));for(let i=0;i<n;i++)g[ri(H)][ri(W)]=1;return g};
    const Rg=mk(),Mg=mk();const pick=g=>{for(let k=0;k<50;k++){const c=ri(W),r=ri(H);if(!g[r][c])return[c,r]}return null};
    const s1=pick(Rg),g1=pick(Rg),s2=pick(Mg),g2=pick(Mg);if(!s1||!g1||!s2||!g2)continue;if(s1[0]===g1[0]&&s1[1]===g1[1])continue;if(s2[0]===g2[0]&&s2[1]===g2[1])continue;
    const L={R:Rg,M:Mg,s1,g1,s2,g2};const sol=solve(L,act.mode);if(!sol)continue;
    if(sol.n>=act.minL&&sol.n<=act.maxL){L.par=sol.n;L.path=sol.path;L.mode=act.mode;return L}}
  // 마지막 수단: 조건을 낮춰 다시
  for(let tries=0;tries<6000;tries++){const mk=()=>{const g=Array.from({length:H},()=>Array(W).fill(0));for(let i=0;i<8;i++)g[ri(H)][ri(W)]=1;return g};const Rg=mk(),Mg=mk();const pick=g=>{for(let k=0;k<50;k++){const c=ri(W),r=ri(H);if(!g[r][c])return[c,r]}return null};
    const s1=pick(Rg),g1=pick(Rg),s2=pick(Mg),g2=pick(Mg);if(!s1||!g1||!s2||!g2)continue;const L={R:Rg,M:Mg,s1,g1,s2,g2};const sol=solve(L,act.mode);if(sol&&sol.n>=4){L.par=sol.n;L.path=sol.path;L.mode=act.mode;return L}}
  return null}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMagicCss')){const s=document.createElement('style');s.id='mgMagicCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgMagic';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);const cvs=renderer.domElement;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x120a1c);scene.fog=new THREE.Fog(0x120a1c,34,70);
  const cam=new THREE.PerspectiveCamera(48,1,.1,150);
  scene.add(new THREE.HemisphereLight(0xe8d8ff,0x2a1a3a,.85));
  const sun=new THREE.DirectionalLight(0xffe8d0,.5);sun.position.set(0,24,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-22;sc.right=22;sc.top=14;sc.bottom=-14;sc.near=1;sc.far=60;scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};
  const tex=softTex();
  const xL=-GAP/2-W*T,xM=GAP/2;   // 현실 방 · 거울 방의 왼쪽 가장자리
  const tx=(room,c)=>(room===0?xL:xM)+(c+.5)*T,tz=r=>(r-(H-1)/2)*T;

  /* ---- 극장 무대 ---- */
  const base=new THREE.Mesh(new THREE.PlaneGeometry(80,56),new THREE.MeshLambertMaterial({color:0x1c1226}));base.rotation.x=-Math.PI/2;base.position.y=-.02;base.receiveShadow=true;scene.add(base);
  const stageW=new THREE.MeshLambertMaterial({map:woodFloor()});stageW.map.repeat.set(W*T/4,H*T/4);const stageM=new THREE.MeshLambertMaterial({map:mirrorFloor()});stageM.map.repeat.set(W,H);
  BX(W*T+.8,.5,H*T+.8,M(0x6a3a1e),xL+W*T/2,-.22,0);BX(W*T+.8,.5,H*T+.8,M(0x3a4a8a),xM+W*T/2,-.22,0);
  const fl0=new THREE.Mesh(new THREE.PlaneGeometry(W*T,H*T),stageW);fl0.rotation.x=-Math.PI/2;fl0.position.set(xL+W*T/2,.04,0);fl0.receiveShadow=true;scene.add(fl0);
  const fl1=new THREE.Mesh(new THREE.PlaneGeometry(W*T,H*T),stageM);fl1.rotation.x=-Math.PI/2;fl1.position.set(xM+W*T/2,.04,0);fl1.receiveShadow=true;scene.add(fl1);
  for(const [room,col] of[[0,0xffe0a0],[1,0xa0e0ff]]){const x=(room?xM:xL)+W*T/2;const l=new THREE.PointLight(col,1.3,24,1.4);l.position.set(x,9,2);scene.add(l);
    const beam=new THREE.Mesh(new THREE.ConeGeometry(7,12,24,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));beam.position.set(x,7,0);scene.add(beam)}
  /* 거대한 금테 거울: 두 방 사이에 세운 유리판 + 금 프레임 */
  const gold=new THREE.MeshLambertMaterial({color:0xe0b040,emissive:0x302008});
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(H*T+3,7),new THREE.MeshBasicMaterial({map:canvasTex(64,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'rgba(200,230,255,.55)');gr.addColorStop(.5,'rgba(255,255,255,.2)');gr.addColorStop(1,'rgba(180,210,255,.5)');g.fillStyle=gr;g.fillRect(0,0,w,h)},1,1),transparent:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));glass.rotation.y=Math.PI/2;glass.position.set(0,3.5,0);scene.add(glass);
  for(const sz of[-1,1])BX(.5,8.2,.5,gold,0,4,sz*(H*T/2+1.5));BX(.5,.5,H*T+3.4,gold,0,8,0);BX(.5,.5,H*T+3.4,gold,0,.1,0);
  for(let i=0;i<7;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(.34,10,8),gold);o.position.set(0,8.4,(i-3)*(H*T+3)/6);scene.add(o)}
  const mglow=new THREE.PointLight(0xcfe8ff,.9,16);mglow.position.set(0,4,0);scene.add(mglow);
  /* 붉은 벨벳 커튼(뒤) · 관객석(앞) */
  for(let i=0;i<14;i++){const c=BX(2.4,13,.8,M(i%2?0x8a1428:0x6a0c1e),-16+i*2.5,6.5,-H*T/2-7,null,false);c.scale.x=.9+.1*Math.sin(i)}
  BX(60,2,2,M(0x4a0a16),0,12,-H*T/2-6.8,null,false);
  /* 관객: 진짜 사람 12명(2줄 × 6명), 무대를 보며 앉아 있다 */
  const aud=[];const audTop=[0x2a2a4a,0x7a2a3a,0x2a5a4a,0xa07a3a,0x4a3a7a,0x3a5a8a,0x8a4a2a,0x5a5a6a];
  for(let row=0;row<2;row++)for(let i=0;i<6;i++){const x=-9.5+i*3.8+(row%2)*1.2,z=H*T/2+4.6+row*3;
    const male=Math.random()<.5;const p=(function(){try{return W3.person?W3.person({male,age:Math.round(20+Math.random()*6),skin:[0xffdcc0,0xf6cfa8,0xeab88f][(i+row)%3],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a,0xcfa23a][(i*2+row)%5],outfit:{top:audTop[(i*3+row*5)%8],jacket:(i+row)%3===0?audTop[(i+row*2)%8]:null,bottom:0x2a2a36,shoe:0x1a1a1a,skirt:!male&&i%2===0}}):null}catch(e){return null}})();
    const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.PI;g.scale.setScalar(1.35);scene.add(g);
    const chair=new THREE.Mesh(new THREE.BoxGeometry(1.3,.55,1),M(0x5a0a1a));chair.position.set(0,.28,0);g.add(chair);const back=new THREE.Mesh(new THREE.BoxGeometry(1.3,1,.2),M(0x5a0a1a));back.position.set(0,.9,.5);g.add(back);
    if(p){p.g.position.set(0,.5,-.05);p.g.rotation.y=0;g.add(p.g);p.g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
    aud.push({g,p,ph:Math.random()*6,cheer:0})}
  /* 마법진(목표) 소품 */
  const padTexR=runeTex('#ffd060'),padTexM=runeTex('#70e8ff');
  const padR=new THREE.Mesh(new THREE.PlaneGeometry(T*.9,T*.9),new THREE.MeshBasicMaterial({map:padTexR,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));padR.rotation.x=-Math.PI/2;padR.position.y=.07;scene.add(padR);
  const padM=new THREE.Mesh(new THREE.PlaneGeometry(T*.9,T*.9),new THREE.MeshBasicMaterial({map:padTexM,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));padM.rotation.x=-Math.PI/2;padM.position.y=.07;scene.add(padM);
  const padLR=new THREE.PointLight(0xffd060,.8,6);scene.add(padLR);const padLM=new THREE.PointLight(0x70e8ff,.8,6);scene.add(padLM);
  const wallsG=new THREE.Group();scene.add(wallsG);
  /* ---- 사람: 마술사(나)와 거울 분신 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=(c)=>{const g=new THREE.Group();BX(.7,1.1,.4,M(c||0x2a1a3a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const age=Math.max(22,Math.min(26,SS.age||26));
  const me=person({male,age,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'마술사',noProp:true,outfit:Object.assign({},SS.outfit||{},{top:0x1a1428,jacket:0x1a1428,bottom:0x14101e,tie:0xc02a3a,shoe:0x0a0a0a})})||stub(0x1a1428);
  const clone=person({male,age,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'마술사',noProp:true,swap:{[0x3a1a44]:0xf4f0ff,[0x17171d]:0xd8e0f4},outfit:Object.assign({},SS.outfit||{},{top:0xf4f0ff,jacket:0xf4f0ff,bottom:0xd8e0f4,tie:0x3a6ad8,shoe:0xdfe6f6})})||stub(0xf4f0ff);
  const hat=(p,col)=>{const g=new THREE.Group();const brim=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.06,14),M(col));brim.position.y=0;g.add(brim);const top=new THREE.Mesh(new THREE.CylinderGeometry(.32,.34,.5,14),M(col));top.position.y=.28;g.add(top);const band=new THREE.Mesh(new THREE.CylinderGeometry(.345,.35,.08,14),M(col===0x14101e?0xc02a3a:0x3a6ad8));band.position.y=.12;g.add(band);g.position.set(0,2.62,0);p.g.add(g)};
  if(!me.costume)hat(me,0x14101e);if(!clone.costume)hat(clone,0xf4f0ff);
  scene.add(me.g);scene.add(clone.g);[me,clone].forEach(p=>p.g.traverse(o=>{if(o.isMesh)o.castShadow=true}));
  const cloneHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xa0d8ff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.55}));cloneHalo.scale.set(3.2,3.2,1);cloneHalo.position.y=1.4;clone.g.add(cloneHalo);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 상태 ---- */
  let level=0,L=null,pos=null,tgt=null,hist=[],busy=0,moves=0,total=[],state='ready',clock=0,end=null,raf=0,last=performance.now(),cleaned=false,shake=0,vanishT=-1,msgT=0,bump=[0,0];
  const results=[];
  const keysDown={};
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="tt"></b><b class="mv"></b></div><div class="sub"></div>';wrap.appendChild(hud);
  const ttE=hud.querySelector('.tt'),mvE=hud.querySelector('.mv'),subE=hud.querySelector('.sub');
  const keysE=document.createElement('div');keysE.className='keys';keysE.textContent='W A S D 이동 · R 이 막 다시 · Z 한 수 되돌리기 · H 힌트';wrap.appendChild(keysE);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2};
  const padEl=document.createElement('div');padEl.className='pad';padEl.innerHTML='<div class="dp"><div data-k="h" style="font-size:15px">힌트</div><div data-k="w">▲</div><div data-k="r" style="font-size:15px">다시</div><div data-k="a">◀</div><div data-k="s">▼</div><div data-k="d">▶</div></div>';wrap.appendChild(padEl);
  padEl.querySelectorAll('[data-k]').forEach(e=>e.addEventListener('pointerdown',ev=>{ev.preventDefault();const k=e.dataset.k;if(k==='h')hint();else if(k==='r')reset();else tryMove(k)}));

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();fitCam()};
  function fitCam(){const total=W*T*2+GAP+9,tanH=Math.tan(cam.fov*Math.PI/360)*cam.aspect;const dist=Math.max(26,(total/2)/tanH*1.02);const ang=.95;cam.position.set(0,Math.sin(ang)*dist,Math.cos(ang)*dist+2);cam.lookAt(0,0,1.5)}
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  /* 소리 */
  let AC=null;const tone=(f,d,type,v,slide)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.12,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}};
  const sMove=()=>tone(660,.08,'sine',.06,520),sBump=()=>tone(180,.12,'triangle',.12,100),sWin=()=>{tone(880,.9,'sine',.16);tone(1320,.7,'sine',.1);tone(1760,.5,'sine',.06)};
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  /* 연기 입자 */
  const puffs=[];for(let i=0;i<60;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffffff,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);puffs.push({s,t:0,vx:0,vy:0,vz:0})}
  let pI=0;const smoke=(x,z,col)=>{for(let i=0;i<30;i++){const p=puffs[pI++%puffs.length];p.s.visible=true;p.s.material.color.setHex(col);p.t=1.4;p.s.position.set(x,1.4,z);const a=Math.random()*6.28,v=R(1.5,5);p.vx=Math.cos(a)*v;p.vz=Math.sin(a)*v;p.vy=R(.5,3);p.s.scale.setScalar(R(1.6,3.2))}};

  /* ---- 막 시작 ---- */
  function buildLevel(){
    while(wallsG.children.length)wallsG.remove(wallsG.children[0]);
    const act=ACTS[level];L=genLevel(act);
    if(!L){L={R:Array.from({length:H},()=>Array(W).fill(0)),M:Array.from({length:H},()=>Array(W).fill(0)),s1:[0,0],g1:[W-1,H-1],s2:[W-1,0],g2:[0,H-1],par:H*2-2,mode:act.mode}}
    for(let r=0;r<H;r++)for(let c=0;c<W;c++){
      if(L.R[r][c]){const g=new THREE.Group();g.position.set(tx(0,c),0,tz(r));const b=BX(T*.9,1.6,T*.9,M(0x4a2a1a),0,.8,0,g);BX(T*.9,.14,T*.9,M(0xd0a040),0,1.67,0,g);const st=BX(T*.5,.18,.06,M(0xd04060),0,1,T*.46,g,false);wallsG.add(g)}
      if(L.M[r][c]){const g=new THREE.Group();g.position.set(tx(1,c),0,tz(r));const b=new THREE.Mesh(new THREE.BoxGeometry(T*.88,1.7,T*.88),new THREE.MeshLambertMaterial({color:0x9ac8ff,transparent:true,opacity:.62,emissive:0x203a60}));b.position.y=.85;b.castShadow=true;g.add(b);const e=new THREE.Mesh(new THREE.BoxGeometry(T*.88,.1,T*.88),new THREE.MeshBasicMaterial({color:0xe8f4ff}));e.position.y=1.72;g.add(e);wallsG.add(g)}}
    pos={r:[L.s1[0],L.s1[1]],c:[L.s2[0],L.s2[1]]};hist=[];moves=0;busy=0;vanishT=-1;
    me.g.scale.setScalar(1);clone.g.scale.setScalar(1);me.g.visible=clone.g.visible=true;
    me.g.position.set(tx(0,pos.r[0]),0,tz(pos.r[1]));clone.g.position.set(tx(1,pos.c[0]),0,tz(pos.c[1]));me.g.rotation.y=Math.PI/2;clone.g.rotation.y=-Math.PI/2;tgt={r:me.g.position.clone(),c:clone.g.position.clone()};
    padR.position.set(tx(0,L.g1[0]),.07,tz(L.g1[1]));padM.position.set(tx(1,L.g2[0]),.07,tz(L.g2[1]));padLR.position.set(padR.position.x,1.2,padR.position.z);padLM.position.set(padM.position.x,1.2,padM.position.z);
    ttE.textContent=act.t;subE.textContent=`${act.sub} · 최소 ${L.par}수`;state='play';say(`🎩 ${act.t}`,2.6)}
  const modeV=()=>({mx:(L.mode==='h'||L.mode==='hv')?-1:1,my:(L.mode==='v'||L.mode==='hv')?-1:1});
  const free=(g,c,r)=>c>=0&&r>=0&&c<W&&r<H&&!g[r][c];
  function tryMove(k){
    if(state!=='play'||busy>0)return;const dir=DIRS[k];if(!dir)return;const [dx,dy]=dir,{mx,my}=modeV();
    hist.push({r:pos.r.slice(),c:pos.c.slice()});
    const nr=[pos.r[0]+dx,pos.r[1]+dy],okR=free(L.R,nr[0],nr[1]);const ex=pos.c[0]+dx*mx,ey=pos.c[1]+dy*my,okC=free(L.M,ex,ey);
    if(okR)pos.r=nr;if(okC)pos.c=[ex,ey];moves++;
    if(!okR||!okC){sBump();bump[0]=okR?0:.22;bump[1]=okC?0:.22;bumpDir=[dx,dy]}else sMove();
    me.g.rotation.y=Math.atan2(dx,dy);clone.g.rotation.y=Math.atan2(dx*mx,dy*my);
    tgt.r.set(tx(0,pos.r[0]),0,tz(pos.r[1]));tgt.c.set(tx(1,pos.c[0]),0,tz(pos.c[1]));busy=.2;
    if(pos.r[0]===L.g1[0]&&pos.r[1]===L.g1[1]&&pos.c[0]===L.g2[0]&&pos.c[1]===L.g2[1])setTimeout(()=>success(),260)}
  let bumpDir=[0,0];
  function undo(){if(state!=='play'||busy>0||!hist.length)return;const h=hist.pop();pos={r:h.r,c:h.c};tgt.r.set(tx(0,pos.r[0]),0,tz(pos.r[1]));tgt.c.set(tx(1,pos.c[0]),0,tz(pos.c[1]));busy=.2;sMove()}
  function hint(){if(state!=='play'||busy>0)return;const L2={R:L.R,M:L.M,s1:pos.r.slice(),s2:pos.c.slice(),g1:L.g1,g2:L.g2};const sol=solve(L2,L.mode);if(!sol||!sol.path.length)return;moves++;const k=sol.path[0];const ar={w:'▲ 위',s:'▼ 아래',a:'◀ 왼쪽',d:'▶ 오른쪽'}[k];say('💡 힌트: '+ar+'(으)로 한 칸 (+1수)',2.2)}
  function reset(){if(state!=='play')return;pos={r:[L.s1[0],L.s1[1]],c:[L.s2[0],L.s2[1]]};hist=[];moves+=3;tgt.r.set(tx(0,pos.r[0]),0,tz(pos.r[1]));tgt.c.set(tx(1,pos.c[0]),0,tz(pos.c[1]));me.g.position.copy(tgt.r);clone.g.position.copy(tgt.c);busy=.1;say('↺ 처음부터 (+3수)',1.2)}
  function success(){
    if(state!=='play')return;state='vanish';vanishT=0;sWin();smoke(me.g.position.x,me.g.position.z,0xffe0a0);smoke(clone.g.position.x,clone.g.position.z,0xa0e0ff);shake=.5;
    const q=moves/Math.max(1,L.par);const sc=q<=1.15?300:q<=1.6?240:q<=2.5?180:120;   /* 최소에 가까우면 만점, 깨기만 해도 120 */total.push(sc);results.push({act:ACTS[level].t,par:L.par,moves,sc});
    say(moves<=L.par?'✨ 완벽한 일루전!':'🎩 일루전 성공!',2.2);aud.forEach(a=>a.cheer=1.6)}
  function finish(){
    if(end)return;state='over';const sum=total.reduce((a,b)=>a+b,0);const sc=Math.round(800+sum);const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:true,acts:total.length,moves:results.reduce((a,r)=>a+r.moves,0),par:results.reduce((a,r)=>a+r.par,0)}};
    const rows=results.map(r=>`<tr><td>${r.act.split(' · ')[0]}</td><td>${r.moves}수 / 최소 ${r.par}수</td><td>${r.moves<=r.par*1.15?'✨ 완벽':r.moves<=r.par*1.6?'☕ 좋음':r.moves<=r.par*2.5?'🙂 무난':'🎩 성공'}</td></tr>`).join('');
    setTimeout(()=>overlay(`<h2>🎩 대성공! 관객이 기립 박수를 친다</h2><p>거울 속 분신과 완벽한 호흡으로 네 번의 사라지는 마술을 해냈다.</p><table>${rows}</table><p class="k">등급 <b style="font-size:34px;color:#ffd878">${g}</b> · ${sc}점<br>총 ${end.stats.moves}수 (최소 ${end.stats.par}수)</p>`,'▶ 결과 받기',done),900)}
  /* 입력 */
  const kd=e=>{const k=e.key.toLowerCase();if(DIRS[k]||k==='r'||k==='z'||k==='h'){e.preventDefault();e.stopPropagation()}if(e.repeat)return;if(DIRS[k])tryMove(k);else if(k==='r')reset();else if(k==='z')undo();else if(k==='h')hint()};
  const ku=e=>{};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  function step(dt){
    clock+=dt;busy=Math.max(0,busy-dt);
    /* 이동 보간 · 벽에 부딪히는 몸짓 */
    for(const [p,t,i] of[[me,tgt&&tgt.r,0],[clone,tgt&&tgt.c,1]]){if(!t)continue;const g=p.g;const dx=t.x-g.position.x,dz=t.z-g.position.z,d=Math.hypot(dx,dz);
      if(d>.02){const k=Math.min(1,dt*13);g.position.x+=dx*k;g.position.z+=dz*k;pose(p,'run',clock*1.4+i)}else{g.position.x=t.x;g.position.z=t.z;pose(p,state==='vanish'?'cheers':'idle',clock+i)}
      if(bump[i]>0){bump[i]=Math.max(0,bump[i]-dt);const q=Math.sin(bump[i]/.22*Math.PI);const [bdx,bdy]=bumpDir,mx=i===0?1:(L.mode==='h'||L.mode==='hv'?-1:1),my=i===0?1:(L.mode==='v'||L.mode==='hv'?-1:1);g.position.x+=bdx*mx*q*.28;g.position.z+=bdy*my*q*.28}}
    padR.rotation.z=clock*.5;padM.rotation.z=-clock*.5;
    const onR=pos&&L&&pos.r[0]===L.g1[0]&&pos.r[1]===L.g1[1],onM=pos&&L&&pos.c[0]===L.g2[0]&&pos.c[1]===L.g2[1];
    padR.material.opacity=onR?1:.6+.2*Math.sin(clock*3);padM.material.opacity=onM?1:.6+.2*Math.sin(clock*3+1);padLR.intensity=onR?2.4:.7;padLM.intensity=onM?2.4:.7;
    /* 성공 연출: 둘 다 사라진다 */
    if(state==='vanish'){vanishT+=dt;const k=Math.min(1,vanishT/1.1);me.g.scale.setScalar(Math.max(.01,1-k));clone.g.scale.setScalar(Math.max(.01,1-k));me.g.rotation.y+=dt*8;clone.g.rotation.y-=dt*8;
      if(vanishT>2.2){vanishT=-1;level++;if(level>=ACTS.length){state='between';finish()}else{state='between';buildLevel()}}}
    for(const p of puffs)if(p.t>0){p.t-=dt;p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.vx*=.97;p.vz*=.97;p.s.material.opacity=Math.max(0,p.t/1.4)*.75;p.s.scale.multiplyScalar(1+dt*.5);if(p.t<=0)p.s.visible=false}
    aud.forEach(a=>{const c=a.cheer>0;if(c)a.cheer-=dt;if(a.p){pose(a.p,c?'clap':'sit',clock+a.ph);a.g.position.y=c?Math.abs(Math.sin(clock*8+a.ph))*.18:0}else{a.g.position.y=c?Math.abs(Math.sin(clock*9+a.ph))*.4:0}});
    cloneHalo.material.opacity=.4+.15*Math.sin(clock*3);
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.8;sy=(Math.random()-.5)*shake*.5}
    cam.lookAt(sx,0,1.5+sy);
    mvE.textContent=state==='play'||state==='vanish'?`🎩 막 ${level+1} / ${ACTS.length}  ·  ${moves}수`:'';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[마술사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__magicDbg={me,clone,get L(){return L},get pos(){return pos},get level(){return level},get state(){return state},get moves(){return moves},step,tryMove,undo,reset,solve,genLevel,ACTS,results,get total(){return total}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2a1a4a"/><stop offset=".65" stop-color="#08040e"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,600 800,600 800,420 0,420" fill="#2a1a10"/><g stroke="#4a2a18" stroke-width="2"><line x1="0" y1="470" x2="800" y2="470"/><line x1="0" y1="530" x2="800" y2="530"/><line x1="200" y1="420" x2="60" y2="600"/><line x1="400" y1="420" x2="400" y2="600"/><line x1="600" y1="420" x2="740" y2="600"/></g>
<polygon points="0,0 250,0 200,200 120,420 0,420" fill="#6a0e2a"/><polygon points="800,0 550,0 600,200 680,420 800,420" fill="#6a0e2a"/><g stroke="#3a0618" stroke-width="3" opacity=".7"><path d="M40,0 q20,200 -10,420"/><path d="M100,0 q30,200 0,420"/><path d="M160,0 q30,200 10,420"/><path d="M760,0 q-20,200 10,420"/><path d="M700,0 q-30,200 0,420"/><path d="M640,0 q-30,200 -10,420"/></g>
<polygon points="330,0 470,0 640,450 160,450" fill="#fff4c8" opacity=".09"/><polygon points="120,0 200,0 330,450 150,450" fill="#7ad8ff" opacity=".07"/><polygon points="600,0 680,0 650,450 470,450" fill="#ffd23a" opacity=".07"/>
<g filter="url(#igl)"><rect x="470" y="170" width="170" height="250" rx="14" fill="#2a2a5a" opacity=".7" stroke="#ffd23a" stroke-width="8"/><rect x="486" y="186" width="138" height="218" rx="6" fill="#7ad8ff" opacity=".28"/></g>
<g filter="url(#igl)"><ellipse cx="250" cy="470" rx="110" ry="22" fill="none" stroke="#ffd23a" stroke-width="3"/><ellipse cx="555" cy="470" rx="110" ry="22" fill="none" stroke="#7ad8ff" stroke-width="3"/></g>
<g fill="#0a0612" stroke="#3a2a5a" stroke-width="2"><rect x="214" y="330" width="72" height="12" rx="4"/><rect x="226" y="268" width="48" height="64" rx="5"/></g><rect x="226" y="316" width="48" height="10" fill="#ff2a5a"/><path d="M200,560 q50,-120 100,0z" fill="#0a0612" stroke="#3a2a5a" stroke-width="2"/><circle cx="250" cy="430" r="22" fill="#0a0612" stroke="#3a2a5a" stroke-width="2"/><line x1="296" y1="470" x2="340" y2="430" stroke="#ffd23a" stroke-width="4"/>
<g fill="#fff4c8" filter="url(#igl)"><polygon points="380,111 383,117 389,120 383,123 380,129 377,123 371,120 377,117"/><polygon points="430,191 433,197 439,200 433,203 430,209 427,203 421,200 427,197"/><polygon points="330,241 333,247 339,250 333,253 330,259 327,253 321,250 327,247"/><polygon points="690,91 693,97 699,100 693,103 690,109 687,103 681,100 687,97"/><polygon points="90,111 93,117 99,120 93,123 90,129 87,123 81,120 87,117"/><polygon points="720,291 723,297 729,300 723,303 720,309 717,303 711,300 717,297"/><polygon points="300,81 303,87 309,90 303,93 300,99 297,93 291,90 297,87"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ffd23a;--b:#7ad8ff"><div class="ihd"><span class="tag">MIRROR ILLUSION</span><h2>🎩 마술사 게임</h2></div><p class="lead">마술사와 거울 분신이 <b>반대 방향</b>으로 같이 움직인다. 둘 다 마법진에 올라서라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 로 한 칸씩 · 앞이 막힌 쪽은 제자리</span></li><li><i>2</i><span><b>금색 · 하늘색</b> 마법진에 동시에 서면 성공</span></li><li><i>3</i><span>총 4막 · <b>R</b> 다시 · <b>Z</b> 되돌리기 · <b>H</b> 힌트</span></li><li class="w"><i>!</i><span>시간 제한 없음 · 깨기만 해도 C</span></li></ul></div>`,'▶ 막이 오른다',()=>{buildLevel()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_magic={title:'마술사 게임',run};
})();
