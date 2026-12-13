/* ===== 🎯 특수부대 게임 — 아파트 CQB: 룸 클리어링과 레이저 사선 제어 (직업별 미니게임 · 특수부대 3→4단계) =====
 * 3D 게임(쿼터뷰 고정 시점). 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 소총을 들고 진입한다.
 * 조작: W A S D 이동(레이저는 가는 방향으로 뻗는다 · 마우스를 움직이면 커서 쪽) · K·좌클릭 사격 (폰: 왼쪽 조이스틱 + 오른쪽 사격 버튼)
 *   · 빨간 레이저가 가리키는 쪽으로 총알이 곧바로 나간다. 엄폐물 틈새·문틈을 레이저로 정확히 맞춘 뒤 쏜다.
 *   · 적도 레이저 불빛을 보고 반응한다. 적의 총구 섬광이 번쩍이면 총알이 날아오니 엄폐물 뒤로 몸을 숨긴다.
 *   · 인질은 쏘면 안 된다(2명이 희생되면 실패).
 * 모든 방과 복도를 소탕하고 복도 끝 초록빛 구출 지점에 도달하면 성공. 시간 제한은 없다. 체력 ❤️ 6.
 * 점수: 성공 1000 + 남은 체력 ×100 + 살아 있는 인질 ×130. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const T=2,COLS=36,ROWS=21,HP=6;
const DOORS=[[5,8,'n'],[15,8,'n'],[28,8,'n'],[4,12,'s'],[16,12,'s'],[29,12,'s']];
const ROOMS=[[1,1,8,7],[10,1,21,7],[23,1,34,7],[1,13,8,19],[10,13,21,19],[23,13,34,19]];
const FURN=[['C',2,2],['C',3,2],['c',3,5],['c',7,4],['w',8,1],
 ['C',11,2],['C',12,2],['c',13,5],['c',18,5],['c',19,3],['k',20,1],['k',21,1],
 ['B',24,1],['B',25,1],['c',27,4],['c',32,4],['C',30,6],['C',31,6],['w',34,1],
 ['c',3,15],['c',6,16],['C',2,18],['C',3,18],['w',8,19],
 ['c',15,15],['c',16,15],['c',17,15],['c',11,17],['k',20,19],['k',21,19],
 ['C',24,14],['C',25,14],['c',28,16],['c',33,16],['B',33,19],['B',32,19],
 ['c',8,9],['c',14,10],['c',19,11],['c',25,9],['c',30,10]];
/* 적: 종류 T 테러리스트 · S 방패병 · H 인질 */
const ENT=[['T',16,10],['T',27,9],
 ['T',2,5],['T',7,2],
 ['T',11,5],['T',20,4],
 ['H',29,2],['T',30,2],['T',24,6],['T',33,3],
 ['T',2,14],['T',7,17],
 ['T',11,14],['H',12,18],['T',13,18],
 ['T',5,3],['T',16,3],['T',26,4],['T',5,17],['T',19,17],
 ['T',24,18],['H',32,17],['T',33,17]];
const CSS=`#mgSf{position:absolute;inset:0;background:#050608;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgSf canvas{display:block;width:100%;height:100%}
#mgSf .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgSf .hud b{font-size:21px;white-space:nowrap}
#mgSf .hud .mid{text-align:center;font-size:17px;max-width:60%}
#mgSf .hud .mid small{display:block;font-size:14px;opacity:.85;margin-top:2px}
#mgSf .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgSf .msg.on{opacity:1}
#mgSf .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgSf .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 52%,rgba(0,0,0,0) 38%,rgba(0,0,0,.72) 100%)}
#mgSf .ov{--a:#ff5a48;--b:#ffd27a;position:absolute;inset:0;background:rgba(5,6,9,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgSf .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgSf .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgSf .ov b{font-weight:800;color:#fff3b0}
#mgSf .ov .keys{font-size:15px;color:#ffe9a8}
#mgSf .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05060a}
#mgSf .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgSf .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(8,8,12,.34),rgba(8,8,12,.62));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgSf .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgSf .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgSf .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgSf .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgSf .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgSf .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(10,10,16,.64);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgSf .ic ul.rl li.w{border-left-color:var(--a)}
#mgSf .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgSf .ic ul.rl li.w i{background:var(--a);box-shadow:0 0 12px var(--a)}
#mgSf .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:sfbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes sfbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgSf .ov{padding:20px 16px 44px}#mgSf .ic{gap:10px;padding:26px 22px 22px}#mgSf .ic h2{font-size:34px}#mgSf .ic p.lead{font-size:18px;line-height:1.4}#mgSf .ic ul.rl{gap:6px}#mgSf .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgSf .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgSf .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgSf .ic h2{font-size:36px}#mgSf .ic ul.rl li{font-size:16px}}
#mgSf .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgSf .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgSf .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,70,60,.35);border:2px solid rgba(255,90,72,.9);display:none;align-items:center;justify-content:center;font-size:20px;text-align:center}
@media (pointer:coarse){#mgSf .stick{display:block}#mgSf .jump{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function wallTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8a8466';g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(60,70,40,.35)';g.lineWidth=2;for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h*.72);g.stroke()}
  for(let y=12;y<h*.72;y+=40)for(let x=16;x<w;x+=64){g.fillStyle='rgba(60,80,50,.28)';g.beginPath();g.arc(x+(y%80?0:32),y,6,0,7);g.fill();g.beginPath();g.arc(x+(y%80?0:32)-7,y+5,3,0,7);g.arc(x+(y%80?0:32)+7,y+5,3,0,7);g.fill()}
  g.fillStyle='#4a4234';g.fillRect(0,h*.72,w,h*.28);g.fillStyle='#38301f';g.fillRect(0,h*.72,w,6);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(30,22,10,${Math.random()*.22})`;const x=Math.random()*w,y=Math.random()*h*.7;g.beginPath();g.ellipse(x,y,6+Math.random()*26,10+Math.random()*50,0,0,7);g.fill()}
  for(let i=0;i<60;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.25})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*12)}},1,1)}
function floorTex(kind){return canvasTex(256,256,(g,w,h)=>{
  if(kind==='wood'){g.fillStyle='#4a3524';g.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<4;j++){g.fillStyle=((i+j)%2)?'#573d29':'#42301f';g.fillRect(j*64+(i%2)*32-32,i*32,64,32);g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;g.strokeRect(j*64+(i%2)*32-32,i*32,64,32)}}
  else{g.fillStyle='#5a5c58';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=((i+j)%2)?'#686a64':'#52544f';g.fillRect(j*64,i*64,64,64);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;g.strokeRect(j*64,i*64,64,64)}}
  for(let i=0;i<260;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'200,190,160'},${Math.random()*.12})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*10,2+Math.random()*3)}
  g.fillStyle='rgba(20,10,5,.2)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,8+Math.random()*20,0,0,7);g.fill()}},1,1)}
function ceilTex(){return canvasTex(128,128,(g,w,h)=>{g.fillStyle='#16181e';g.fillRect(0,0,w,h);for(let i=0;i<80;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,6+Math.random()*20,2)}g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=3;g.strokeRect(0,0,w,h)},1,1)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgSfCss')){const s=document.createElement('style');s.id='mgSfCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgSf';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x030406);scene.fog=new THREE.Fog(0x030406,34,80);
  const cam=new THREE.PerspectiveCamera(46,1,.1,150);
  scene.add(new THREE.HemisphereLight(0x9aa6c8,0x4a4030,1.15));
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  /* 소리 */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,thump){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type;f.frequency.value=f0;f.Q.value=q;const g=a.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);
    if(thump){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(thump,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);og.gain.setValueAtTime(vol*.9,t);og.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(og);og.connect(a.destination);o.start(t);o.stop(t+.2)}}
  const sndShot=()=>noise(.22,2600,.6,'lowpass',.55,150),sndEnemy=()=>noise(.2,1500,.8,'bandpass',.32,95),sndClang=()=>{const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.setValueAtTime(1500,t);o.frequency.exponentialRampToValueAtTime(700,t+.1);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.15)},sndHurt=()=>noise(.3,300,.5,'lowpass',.6,70),sndDoor=()=>{const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(70,t+.6);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.65);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.7)};

  /* ---- 지도 ---- */
  const G=[];for(let r=0;r<ROWS;r++)G.push(Array(COLS).fill('.'));
  for(let c=0;c<COLS;c++){G[0][c]='#';G[ROWS-1][c]='#';G[8][c]='#';G[12][c]='#'}
  for(let r=0;r<ROWS;r++){G[r][0]='#';G[r][COLS-1]='#'}
  for(let r=1;r<=7;r++){G[r][9]='#';G[r][22]='#'}for(let r=13;r<=19;r++){G[r][9]='#';G[r][22]='#'}
  for(const d of DOORS)G[d[1]][d[0]]='d';
  for(const f of FURN)G[f[2]][f[1]]=f[0];
  const wx=c=>(c+.5)*T,wz=r=>(r+.5)*T,tc=x=>Math.floor(x/T),tr=z=>Math.floor(z/T);
  const doors=DOORS.map(d=>({c:d[0],r:d[1],dir:d[2],open:0,opened:false,g:null}));
  const doorAt=(c,r)=>doors.find(d=>d.c===c&&d.r===r);
  const COVER='cCkBw';
  function solidAt(x,z){const c=tc(x),r=tr(z);if(c<0||r<0||c>=COLS||r>=ROWS)return true;const ch=G[r][c];if(ch==='#')return true;if(ch==='d')return !doorAt(c,r).opened;return COVER.indexOf(ch)>=0}
  const solidT=(c,r)=>solidAt(wx(c),wz(r));

  /* ---- 바닥 · 벽 · 천장 ---- */
  const fW=new THREE.MeshLambertMaterial({map:floorTex('wood')}),fT=new THREE.MeshLambertMaterial({map:floorTex('tile')});
  fW.map.repeat.set(COLS*T/8,3*T/8*1.5);
  const corr=new THREE.Mesh(new THREE.PlaneGeometry(COLS*T,3*T),fW);corr.rotation.x=-Math.PI/2;corr.position.set(COLS*T/2,0,10*T);scene.add(corr);
  const wallM=new THREE.MeshLambertMaterial({map:wallTex()}),wallF=new THREE.MeshLambertMaterial({map:wallM.map,transparent:true,opacity:.18,depthWrite:false});
  const walls=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(G[r][c]==='#'){let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const rr=r+a,cc=c+b;if(rr>=0&&cc>=0&&rr<ROWS&&cc<COLS&&G[rr][cc]!=='#')near=true}
    if(!near)continue;const w=BX(T,2.7,T,wallM,wx(c),1.35,wz(r));walls.push(w)}
  /* 방마다 바닥 · 천장 */
  const rooms=ROOMS.map((q,i)=>{const w=(q[2]-q[0]+1)*T,d=(q[3]-q[1]+1)*T,cx=(q[0]+q[2]+1)*T/2,cz=(q[1]+q[3]+1)*T/2;
    const fm=new THREE.MeshLambertMaterial({map:floorTex('tile')});fm.map.repeat.set(w/8,d/8);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),fm);fl.rotation.x=-Math.PI/2;fl.position.set(cx,0,cz);scene.add(fl);
    const cm=new THREE.MeshBasicMaterial({map:ceilTex(),transparent:true,opacity:1,color:0x6a6e7a});cm.map.repeat.set(w/8,d/8);
    const ce=new THREE.Mesh(new THREE.BoxGeometry(w+T*.1,.4,d+T*.1),cm);ce.position.set(cx,3.3,cz);scene.add(ce);
    return{q,ce,cm,op:1,cleared:false,n:0}});
  const roomOf=(c,r)=>{for(let i=0;i<ROOMS.length;i++){const q=ROOMS[i];if(c>=q[0]&&c<=q[2]&&r>=q[1]&&r<=q[3])return i}return -1};
  /* 문 */
  for(const d of doors){const g=new THREE.Group();g.position.set(d.c*T,0,wz(d.r));scene.add(g);d.g=g;
    BX(T*.96,2.4,.18,M(0x6a4a2a),T/2,1.2,0,g);BX(.16,.16,.3,M(0xc8a040),T*.82,1.2,.12,g);BX(T*.8,.5,.2,M(0x57391f),T/2,.6,0,g)}
  /* 가구 */
  const woodM=M(0x6a4a30),sofaM=M(0x5a3a3a),kitM=M(0x8a8c88),bedM=M(0x4a5870),wardM=M(0x3a2a20);
  for(const f of FURN){const x=wx(f[1]),z=wz(f[2]),ch=f[0];
    if(ch==='c'){BX(1.7,1.0,1.7,woodM,x,.5,z);BX(1.5,.1,1.5,M(0x7a5a3a),x,1.02,z)}
    else if(ch==='C'){BX(1.9,.55,1.9,sofaM,x,.28,z);BX(1.9,.55,.45,sofaM,x,.85,z-.7);BX(1.5,.25,1.4,M(0x6a4646),x,.65,z+.1)}
    else if(ch==='k'){BX(1.9,1.1,1.9,kitM,x,.55,z);BX(1.9,.1,1.9,M(0x3a3c3a),x,1.12,z);BX(.7,.08,.7,M(0xaaaaaa),x,1.16,z)}
    else if(ch==='B'){BX(1.9,.6,1.9,bedM,x,.3,z);BX(1.2,.2,.6,M(0xcccabc),x,.7,z-.6)}
    else if(ch==='w'){BX(1.9,2.3,1.9,wardM,x,1.15,z)}}
  /* 어지러운 유리 조각 · 먼지 */
  const nG=260,glassG=new THREE.PlaneGeometry(.22,.16),glassM=new THREE.MeshBasicMaterial({color:0xcfe6ff,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false});
  const glass=new THREE.InstancedMesh(glassG,glassM,nG),dm=new THREE.Object3D();
  for(let i=0;i<nG;i++){let x,z;do{x=2+Math.random()*(COLS*T-4);z=2+Math.random()*(ROWS*T-4)}while(solidAt(x,z));dm.position.set(x,.03,z);dm.rotation.set(-Math.PI/2,0,Math.random()*6);dm.scale.setScalar(.5+Math.random()*1.2);dm.updateMatrix();glass.setMatrixAt(i,dm.matrix)}scene.add(glass);
  const nD=140,dpos=new Float32Array(nD*3),dph=[];for(let i=0;i<nD;i++){dpos[i*3]=Math.random()*COLS*T;dpos[i*3+1]=.4+Math.random()*2;dpos[i*3+2]=18+Math.random()*8;dph.push(Math.random()*6)}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dpos,3));const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.06,color:0xe8d8b8,transparent:true,opacity:.5,depthWrite:false}));scene.add(dust);
  /* 복도 형광등 */
  const lights=[];for(let i=0;i<4;i++){const x=(6+i*9)*T,l=new THREE.PointLight(0xffe2a8,.9,16,1.5);l.position.set(x,2.6,10*T);scene.add(l);const tb=BX(1.6,.1,.3,MB(0xfff0c0),x,2.6,10*T);lights.push({l,tb,ph:Math.random()*10,base:.9})}
  /* 구출 지점 */
  const exitX=wx(33.5),exitZ=wz(10);const exitRing=new THREE.Mesh(new THREE.RingGeometry(1.5,1.9,32),MB(0x55ff88,{transparent:true,opacity:.0,side:THREE.DoubleSide}));exitRing.rotation.x=-Math.PI/2;exitRing.position.set(exitX,.06,exitZ);scene.add(exitRing);
  const exitLight=new THREE.PointLight(0x55ff88,0,12);exitLight.position.set(exitX,2,exitZ);scene.add(exitLight);
  const exitBeam=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.7,3,16,1,true),MB(0x55ff88,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));exitBeam.position.set(exitX,1.5,exitZ);scene.add(exitBeam);

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(24,Math.min(34,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'특수부대',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x2a3a2a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  scene.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function rifle(par,y,col){const r=new THREE.Group();r.position.set(.2,y,.45);par.add(r);BX(.14,.18,1.0,M(0x15161a),0,0,.3,r);BX(.1,.1,.5,M(0x15161a),0,.02,.85,r);BX(.12,.34,.16,M(0x15161a),0,-.22,.18,r);BX(.08,.08,.28,M(col||0x2a2a2e),0,.14,.4,r);return r}
  const myGun=rifle(me.g,PH*.62,0x222226);
  const fl=new THREE.SpotLight(0xfff0d0,1.9,26,.5,.55,1.2);fl.position.set(0,PH*.6,0);scene.add(fl,fl.target);
  const pl=new THREE.PointLight(0xffd8a0,.5,7);scene.add(pl);

  /* ---- 적 · 인질 ---- */
  const ents=[];
  const skinC=[0xc9a384,0xb89070,0xd8b090];
  function mkEnt(k,c,r,i){
    const isH=k==='H',isS=k==='S';
    const outfit=isH?{top:0xe8e8ea,bottom:0x4a6a9a,shoe:0x8a8a8a,jacket:null,tie:null,ribbon:null,skirt:false}:{top:isS?0x2a2e3a:0x3e3a2a,bottom:0x24241e,shoe:0x101010,jacket:null,tie:null,ribbon:null,skirt:false};
    let p=person({male:!isH||i%2===0,age:isH?34:30,skin:skinC[i%3],hair:isH?0x4a3a2a:0x111111,outfit});
    if(!p){const g=new THREE.Group();BX(.8,1.5,.5,M(isH?0xe8e8ea:0x3a3a2a),0,1.4,0,g);BX(.6,.6,.6,M(0xc9a384),0,2.4,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    const g=p.g;g.position.set(wx(c),0,wz(r));scene.add(g);
    const e={k,p,g,x:wx(c),z:wz(r),r:isS?.62:.5,alive:true,hp:1,state:'hide',reactT:0,aimT:0,cd:1,seen:0,vis:false,face:Math.PI*.5*(i%4),room:roomOf(c,r),deadT:0,flash:0,los:false,losT:Math.random()*.2,hold:0,sx:0,sz:0,bash:0,ph:Math.random()*6,nolos:0};
    if(isH){const ring=new THREE.Mesh(new THREE.RingGeometry(.8,1.0,24),MB(0x55ff88,{transparent:true,opacity:.85,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;g.add(ring);e.ring=ring;
      BX(.9,.9,.9,M(0x6a4a30),0,.3,-.4,g).visible=false}
    else{const gun=rifle(g,1.05,0x3a3028);gun.position.x=.22;e.gun=gun;
      const mask=BX(.58,.38,.58,M(0x0c0c0c),0,PH*.9,0,g);mask.scale.setScalar(.95);
      const mf=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),MB(0xffcc66,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mf.position.set(.22,1.1,1.5);g.add(mf);e.mf=mf;
      const ml=new THREE.PointLight(0xffaa44,0,9);ml.position.set(.22,1.2,1.4);g.add(ml);e.ml=ml;
      if(isS){const sh=new THREE.Group();sh.position.set(0,1.1,.75);g.add(sh);const pl2=BX(1.5,1.7,.14,M(0x3a4660),0,0,0,sh);BX(.7,.28,.16,MB(0x9ad0ff,{transparent:true,opacity:.7}),0,.45,.02,sh);BX(1.56,.1,.2,M(0x1a1e2a),0,.82,0,sh);e.sh=sh;e.hp=1}}
    g.visible=false;ents.push(e);return e}
  ENT.forEach((q,i)=>mkEnt(q[0],q[1],q[2],i));
  const ARMOR=[1,5,9,12,22];ARMOR.forEach(i=>{const e=ents[i];if(!e||e.k!=='T')return;e.hp=3;e.armor=true;BX(1.0,.9,.7,M(0x2c3340),0,1.4,0,e.g);BX(.9,.18,.74,M(0xe0b030),0,1.12,0,e.g);BX(.72,.3,.72,M(0x2c3340),0,PH*.9+.3,0,e.g)});
  const foes=ents.filter(e=>e.k!=='H');ents.forEach(e=>{if(e.room>=0&&e.k!=='H')rooms[e.room].n++});
  const total=foes.length,hostN=ents.filter(e=>e.k==='H').length;
  let killed=0,hostDead=0;

  /* ---- 입력 ---- */
  const keys={};let joy={x:0,y:0},mouse={x:0,y:0,t:-9};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','k',' '].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=wrap.getBoundingClientRect();mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-((e.clientY-r.top)/r.height)*2+1;mouse.t=performance.now()}});
  /* 마우스 좌클릭 = 사격 */
  wrap.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.ov')){e.preventDefault();keys.k=1;mouse.x=((e.clientX-wrap.getBoundingClientRect().left)/wrap.clientWidth)*2-1;mouse.y=-((e.clientY-wrap.getBoundingClientRect().top)/wrap.clientHeight)*2+1;mouse.t=performance.now()}});
  addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===0)keys.k=0},true);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='jump';kb.innerHTML='🔫<br>사격';
  wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();keys.k=1});kb.addEventListener('pointerup',()=>keys.k=0);kb.addEventListener('pointercancel',()=>keys.k=0);

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 레이캐스트 ---- */
  function los(ax,az,bx,bz){const dx=bx-ax,dz=bz-az,d=Math.hypot(dx,dz),n=Math.ceil(d/.4);for(let i=1;i<n;i++){const t=i/n;if(solidAt(ax+dx*t,az+dz*t))return false}return true}
  function cast(x,z,dx,dz,maxD){
    let tw=maxD,tile=null;for(let d=.1;d<=maxD;d+=.1){if(solidAt(x+dx*d,z+dz*d)){tw=d-.05;const c=tc(x+dx*d),r=tr(z+dz*d);tile=G[r]&&G[r][c];break}}
    let best=null,bd=tw;
    for(const e of ents){if(!e.alive)continue;const rx=e.x-x,rz=e.z-z,pr=rx*dx+rz*dz;if(pr<0||pr>bd+e.r)continue;const pp=Math.abs(rx*dz-rz*dx);if(pp<e.r){const th=pr-Math.sqrt(e.r*e.r-pp*pp);if(th<bd&&th>=0){bd=th;best=e}}}
    return{d:bd,ent:best,tile:best?null:tile}}
  /* ---- 상태 ---- */
  const P={x:wx(2),z:wz(10),aim:Math.PI/2,hp:HP,inv:0,cd:0,ft:0,kx:0,kz:0,shots:0,hits:0};
  let time=0,state='ready',clock=0,shake=0,end=null,exitOn=false,warnT=0,lastAimMode='move';
  const fx=[],bullets=[],tracers=[];
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();camK=Math.max(1,1.4/cam.aspect)};
  let camK=1;const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  /* 레이저 */
  const laserCore=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,1),MB(0xff3a30));scene.add(laserCore);
  const laserGlow=new THREE.Mesh(new THREE.BoxGeometry(.24,.24,1),MB(0xff2a20,{transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(laserGlow);
  const laserFloor=new THREE.Mesh(new THREE.PlaneGeometry(.5,1),MB(0xff2a20,{transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));laserFloor.rotation.x=-Math.PI/2;scene.add(laserFloor);
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),MB(0xff5040));scene.add(dot);
  const dotGlow=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),MB(0xff2a20,{transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(dotGlow);
  const dotL=new THREE.PointLight(0xff3020,.7,5);scene.add(dotL);
  const nS=36,spp=new Float32Array(nS*3);const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(spp,3));const spark=new THREE.Points(sg,new THREE.PointsMaterial({size:.12,color:0xffa090,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(spark);
  const flashG=new THREE.SphereGeometry(.22,8,6);
  const muzzle=new THREE.Mesh(flashG,MB(0xffd070,{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(muzzle);
  const mLight=new THREE.PointLight(0xffc060,0,10);scene.add(mLight);
  function spawnSpark(x,y,z,col,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(flashG,MB(col||0xffc060,{transparent:true}));m.scale.setScalar(.25+Math.random()*.2);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.283,s=2+Math.random()*4;fx.push({m,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:1+Math.random()*3,t:0,life:.35+Math.random()*.25})}}
  function decal(x,y,z){const m=new THREE.Mesh(new THREE.CircleGeometry(.12,6),MB(0x120e0a,{transparent:true,opacity:.8}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:0,vz:0,vy:0,t:0,life:12,fixed:true})}
  function tracerLine(x0,z0,x1,z1,y,col,w){const L=Math.hypot(x1-x0,z1-z0);const m=new THREE.Mesh(new THREE.BoxGeometry(w||.05,.05,L),MB(col||0xffe090,{transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set((x0+x1)/2,y,(z0+z1)/2);m.rotation.y=Math.atan2(x1-x0,z1-z0);scene.add(m);tracers.push({m,t:0})}
  function startGame(){state='play';say('🎯 방마다 문을 열고 소탕하라',2.6)}
  function finish(ok,why){
    if(end)return;state='over';
    const sc=ok?Math.round(1000+P.hp*100+(hostN-hostDead)*130):60+killed*30;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,hearts:Math.max(0,P.hp),killed,hostages:hostN-hostDead,time:Math.round(time),shots:P.shots}};
    setTimeout(()=>overlay(`<h2>${ok?'🎯 작전 성공!':'💀 '+why}</h2><p>${ok?'아파트를 완전히 확보했다.':'이번 진입은 실패했다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>소탕 ${killed}/${total} · 인질 ${hostN-hostDead}/${hostN} 생존 · 남은 체력 ${'❤️'.repeat(Math.max(0,P.hp))||'없음'}</p>`,'▶ 결과 받기',done),ok?700:500)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function hurt(kx,kz,txt){if(P.inv>0||state!=='play')return;P.hp--;P.inv=.9;shake=.35;dmg.style.opacity=1;sndHurt();const L=Math.hypot(kx,kz)||1;P.kx=kx/L*4;P.kz=kz/L*4;say(txt||'💥 맞았다!',1);if(P.hp<=0)finish(false,'부상으로 쓰러졌다')}
  function killEnt(e,byPlayer){
    e.alive=false;e.deadT=0;if(e.k==='H'){hostDead++;say('🚨 인질이 희생되었다! ('+hostDead+'/2)',2);if(hostDead>=2)finish(false,'인질 2명이 희생되었다');return}
    killed++;spawnSpark(e.x,1.1,e.z,0xff5040,10);const rm=e.room>=0?rooms[e.room]:null;
    if(rm){rm.n--;if(rm.n<=0&&!rm.cleared){rm.cleared=true;say('✅ 방 확보!',1.5)}}
    if(killed>=total&&!exitOn){exitOn=true;say('✅ 모두 소탕! 복도 끝 초록빛 구출 지점으로',3.2)}}
  function fire(){
    P.cd=.2;P.shots++;sndShot();const dx=Math.sin(P.aim),dz=Math.cos(P.aim),mx=P.x+dx*.8,mz=P.z+dz*.8;
    muzzle.position.set(mx,1.05,mz);muzzle.material.opacity=1;muzzle.scale.setScalar(1.4);mLight.position.set(mx,1.2,mz);mLight.intensity=2.4;
    const R=cast(mx,mz,dx,dz,30);const ex=mx+dx*R.d,ez=mz+dz*R.d;tracerLine(mx,mz,ex,ez,1.05,0xffe8a0,.06);shake=Math.max(shake,.06);
    /* 가까운 적들이 총소리를 듣는다 */
    for(const e of foes)if(e.alive&&e.state==='hide'&&Math.hypot(e.x-P.x,e.z-P.z)<8){e.state='alert';e.reactT=1.0}
    const e=R.ent;
    if(e){
      if(e.k==='S'){const fx2=Math.sin(e.face),fz2=Math.cos(e.face),tx=P.x-e.x,tz=P.z-e.z,L=Math.hypot(tx,tz)||1;if((fx2*tx+fz2*tz)/L>.42){sndClang();spawnSpark(ex,1.1,ez,0x9ad0ff,8);say('🛡 방패에 막혔다! 옆·뒤로!',1.2);e.state='alert';e.reactT=Math.min(e.reactT,.4);if(e.sh)e.sh.position.z=.6;return}}
      P.hits++;if(e.k==='H'){spawnSpark(ex,1.1,ez,0xffffff,8);killEnt(e,true)}else{e.hp--;e.flashHit=.15;spawnSpark(ex,1.2,ez,e.armor?0xffe080:0xff4a30,8);if(e.hp<=0)killEnt(e,true);else{if(e.armor){sndClang();say('🦺 방탄복! '+e.hp+'발 더',1)}e.state='alert';e.reactT=.3}}
    }else{spawnSpark(ex-dx*.1,1.0,ez-dz*.1,0xffc060,6);decal(ex-dx*.12,1.0+Math.random()*.3,ez-dz*.12);if(R.tile==='d'){/* 닫힌 문에 맞음 */}}
  }
  function enemyShoot(e){
    const dx=P.x-e.x,dz=P.z-e.z,L=Math.hypot(dx,dz)||1;const sp=(Math.random()-.5)*.06;const a=Math.atan2(dx,dz)+sp;
    e.flash=.18;if(e.mf){e.mf.material.opacity=1;e.ml.intensity=2.2}sndEnemy();
    const m=new THREE.Mesh(flashG,MB(0xff8a30));m.scale.set(.35,.35,1.5);scene.add(m);m.position.set(e.x+Math.sin(a)*.9,1.1,e.z+Math.cos(a)*.9);m.rotation.y=a;
    bullets.push({m,x:m.position.x,z:m.position.z,dx:Math.sin(a),dz:Math.cos(a),t:0,sp:e.k==='S'?11:13})}
  function exitCheck(){if(exitOn&&Math.hypot(P.x-exitX,P.z-exitZ)<2.4)finish(true)}

  function step(dt){
    clock+=dt;
    /* 복도 형광등 깜박임 */
    for(const l of lights){const f=Math.sin(clock*(7+l.ph))*Math.sin(clock*(13+l.ph*.5));const k=f>.86?.15:1;l.l.intensity=l.base*k*(.92+.08*Math.sin(clock*40+l.ph));l.tb.material.color.setHex(k<.5?0x6a5a40:0xfff0c0)}
    for(let i=0;i<nD;i++){dust.geometry.attributes.position.array[i*3]+=Math.sin(clock*.3+dph[i])*dt*.12;dust.geometry.attributes.position.array[i*3+1]+=Math.cos(clock*.4+dph[i])*dt*.05}
    dust.geometry.attributes.position.needsUpdate=true;
    if(state==='play'){
      time+=dt;P.inv-=dt;P.cd-=dt;
      /* 이동 */
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      const sp=4.6;let vx=ix*sp+P.kx,vz=iz*sp+P.kz;P.kx*=Math.pow(.001,dt);P.kz*=Math.pow(.001,dt);
      const R=.42,hit=(x,z)=>{for(const o of[[R,0],[-R,0],[0,R],[0,-R],[R*.7,R*.7],[-R*.7,R*.7],[R*.7,-R*.7],[-R*.7,-R*.7]])if(solidAt(x+o[0],z+o[1]))return true;return false};
      const nx=P.x+vx*dt,nz=P.z+vz*dt;if(!hit(nx,P.z))P.x=nx;if(!hit(P.x,nz))P.z=nz;
      /* 겨냥 방향: 마우스를 최근에 움직였으면 커서 쪽, 아니면 가는 방향 */
      if(performance.now()-mouse.t<2500){const rc=new THREE.Raycaster();rc.setFromCamera({x:mouse.x,y:mouse.y},cam);const o=rc.ray.origin,d=rc.ray.direction;if(Math.abs(d.y)>.01){const t=(1.05-o.y)/d.y;const px=o.x+d.x*t,pz=o.z+d.z*t;const ax=px-P.x,az=pz-P.z;if(Math.hypot(ax,az)>.3)P.aim=Math.atan2(ax,az)}}
      else if(L>.15)P.aim=Math.atan2(ix,iz);
      /* 문 열기 */
      for(const d of doors){if(!d.opened&&Math.hypot(P.x-wx(d.c),P.z-wz(d.r))<2.8){d.opened=true;sndDoor();say('🚪 문이 열린다…',1.1)}
        const tg=d.opened?(d.dir==='n'?1.7:-1.7):0;d.open+=(tg-d.open)*Math.min(1,dt*5);d.g.rotation.y=d.open}
      /* 적 */
      const dxP=Math.sin(P.aim),dzP=Math.cos(P.aim);
      let lasR=cast(P.x+dxP*.8,P.z+dzP*.8,dxP,dzP,26);
      for(const e of ents){if(!e.alive)continue;e.losT-=dt;
        const dist=Math.hypot(P.x-e.x,P.z-e.z);
        if(e.losT<=0){e.losT=.12;e.los=dist<26&&los(e.x,e.z,P.x,P.z)}
        if(e.k==='H')continue;
        /* 레이저가 닿거나 가까이 있으면 알아챈다 */
        if(e.state==='hide'&&e.los){const rx=e.x-(P.x+dxP*.8),rz=e.z-(P.z+dzP*.8),pr=rx*dxP+rz*dzP;
          let near=dist<5.5;if(pr>0&&pr<lasR.d+1.5){const pp=Math.abs(rx*dzP-rz*dxP);if(pp<1.5)near=true}
          if(Math.hypot(e.x-(P.x+dxP*(lasR.d+.8)),e.z-(P.z+dzP*(lasR.d+.8)))<3)near=true;
          if(near){e.state='alert';e.reactT=.95}}
        if(e.state==='alert'){
          e.face+=(Math.atan2(P.x-e.x,P.z-e.z)-e.face+(Math.abs(Math.atan2(P.x-e.x,P.z-e.z)-e.face)>Math.PI?Math.sign(e.face-Math.atan2(P.x-e.x,P.z-e.z))*Math.PI*2:0))*Math.min(1,dt*7);
          if(e.los){e.nolos=0;e.reactT-=dt;e.cd-=dt;
            if(e.reactT<=0&&e.cd<=0){e.aimT+=dt;if(e.aimT>=.38){e.aimT=0;e.cd=(e.k==='S'?3:1.9)+Math.random()*.8;enemyShoot(e)}}
            else if(e.reactT>0||e.cd>0)e.aimT=0;
            if(e.k==='S'&&dist>1.3&&e.hold<=0){const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz);const nx2=e.x+dx/l*1.5*dt,nz2=e.z+dz/l*1.5*dt;if(!solidAt(nx2,e.z))e.x=nx2;if(!solidAt(e.x,nz2))e.z=nz2}
            if(e.k==='S'&&dist<1.5){e.bash-=dt;if(e.bash<=0){e.bash=1.6;hurt(P.x-e.x,P.z-e.z,'🛡 방패에 밀렸다!')}}}
          else{e.nolos+=dt;e.aimT=0;
            if(e.nolos>.8){const dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1;const s=e.k==='S'?1.4:2.0;const nx2=e.x+dx/l*s*dt,nz2=e.z+dz/l*s*dt;if(!solidAt(nx2,e.z)&&!solidAt(nx2+Math.sign(dx)*.3,e.z))e.x=nx2;if(!solidAt(e.x,nz2)&&!solidAt(e.x,nz2+Math.sign(dz)*.3))e.z=nz2}
            if(e.nolos>6){e.state='hide';e.reactT=0}}
        }
        if(e.sh){e.sh.position.z+=(.75-e.sh.position.z)*Math.min(1,dt*6)}
      }
      /* 적 총알 */
      for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];b.t+=dt;const steps=3;let dead=false;
        for(let s=0;s<steps&&!dead;s++){b.x+=b.dx*b.sp*dt/steps;b.z+=b.dz*b.sp*dt/steps;
          if(solidAt(b.x,b.z)){spawnSpark(b.x,1.0,b.z,0xffb060,5);decal(b.x-b.dx*.1,1.0,b.z-b.dz*.1);dead=true}
          else if(Math.hypot(b.x-P.x,b.z-P.z)<.55){hurt(b.dx,b.dz,'💥 총에 맞았다!');dead=true}}
        b.m.position.set(b.x,1.1,b.z);if(dead||b.t>2.5){scene.remove(b.m);bullets.splice(i,1)}}
      /* 사격 */
      if((keys['k']||keys[' '])&&P.cd<=0)fire();
      exitCheck();
    }
    /* 천장 · 방 */
    const pc=tc(P.x),pr2=tr(P.z);let inRoom=roomOf(pc,pr2);
    if(inRoom<0){for(const d of doors)if(d.c===pc&&d.r===pr2&&d.opened){inRoom=roomOf(d.c,d.r+(d.dir==='n'?-1:1))}}
    rooms.forEach((rm,i)=>{const tg=(i===inRoom)?0:1;rm.op+=(tg-rm.op)*Math.min(1,dt*4);rm.cm.opacity=rm.op;rm.ce.visible=rm.op>.03});
    /* 보이는 것만 보인다 (시야선이 막히면 숨는다) */
    for(const e of ents){const d=Math.hypot(P.x-e.x,P.z-e.z);const seen=e.los&&d<18&&state!=='ready'||e.flash>0;e.vis=seen;e.g.visible=seen||(!e.alive&&e.vis);
      if(!e.alive){e.deadT+=dt;e.g.rotation.x=Math.min(1.45,e.deadT*5)*(e.k==='H'?1:-1);e.g.position.y=Math.min(.35,e.deadT*1.4)*0+.0;if(e.ring)e.ring.visible=false;e.g.visible=e.los&&d<18}
      else{e.g.position.set(e.x,0,e.z);e.g.rotation.y=e.face;
        if(e.k==='H'){e.ring.material.opacity=.5+.35*Math.sin(clock*4+e.ph);pose(e.p,'idle',clock+e.ph)}
        else{pose(e.p,e.state==='alert'?'idle':'idle',clock+e.ph);if(e.p.arms&&e.p.arms[0]){const up=e.state==='alert'?-1.45:-.6;e.p.arms[0].rotation.x=up;if(e.p.arms[1])e.p.arms[1].rotation.x=up+.1}
          if(e.flash>0){e.flash-=dt;if(e.flash<=0){e.mf.material.opacity=0;e.ml.intensity=0}else e.mf.material.opacity=Math.min(1,e.flash*8)}
          if(e.flashHit>0){e.flashHit-=dt}
          /* 조준 중 빨간 눈 표시 */
          }}}
    /* 주인공 모습 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.aim;
    const moving=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&end.stats.escaped)pose(me,'wave',clock);else if(moving&&state==='play'){P.ft+=dt;pose(me,'run',P.ft*.9)}else pose(me,'idle',clock);
    if(state!=='over'||!end||!end.stats.escaped){if(me.arms&&me.arms[0]){me.arms[0].rotation.x=-1.4;me.arms[0].rotation.z=0;if(me.arms[1]){me.arms[1].rotation.x=-1.3;me.arms[1].rotation.z=0}}}
    if(P.inv>0&&state==='play')me.g.visible=Math.floor(clock*18)%2===0;else me.g.visible=true;
    /* 레이저 · 손전등 */
    const dxL=Math.sin(P.aim),dzL=Math.cos(P.aim),mx=P.x+dxL*.8,mz=P.z+dzL*.8;
    const LR=cast(mx,mz,dxL,dzL,26),LL=LR.d,ey=1.05;
    laserCore.scale.z=LL;laserCore.position.set(mx+dxL*LL/2,ey,mz+dzL*LL/2);laserCore.rotation.y=P.aim;
    laserGlow.scale.z=LL;laserGlow.position.copy(laserCore.position);laserGlow.rotation.y=P.aim;laserGlow.material.opacity=.25+.06*Math.sin(clock*30);
    laserFloor.scale.y=LL;laserFloor.position.set(mx+dxL*LL/2,.05,mz+dzL*LL/2);laserFloor.rotation.z=P.aim;
    const ex=mx+dxL*LL,ez=mz+dzL*LL;dot.position.set(ex,ey,ez);dotGlow.position.copy(dot.position);dotL.position.set(ex-dxL*.3,ey,ez-dzL*.3);dotGlow.scale.setScalar(1+.15*Math.sin(clock*25));
    const sp2=spark.geometry.attributes.position.array;for(let i=0;i<nS;i++){const t=Math.random()*LL;sp2[i*3]=mx+dxL*t+(Math.random()-.5)*.3;sp2[i*3+1]=ey+(Math.random()-.5)*.35;sp2[i*3+2]=mz+dzL*t+(Math.random()-.5)*.3}spark.geometry.attributes.position.needsUpdate=true;
    fl.position.set(P.x,PH*.6,P.z);fl.target.position.set(P.x+dxL*8,.5,P.z+dzL*8);pl.position.set(P.x,2.2,P.z);
    /* 총구 섬광 · 흔적 */
    if(muzzle.material.opacity>0){muzzle.material.opacity=Math.max(0,muzzle.material.opacity-dt*14);mLight.intensity=Math.max(0,mLight.intensity-dt*30)}
    for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];t.t+=dt;t.m.material.opacity=Math.max(0,.9-t.t*12);if(t.t>.09){scene.remove(t.m);tracers.splice(i,1)}}
    for(let i=fx.length-1;i>=0;i--){const q=fx[i];q.t+=dt;if(!q.fixed){q.vy-=9*dt;q.m.position.x+=q.vx*dt;q.m.position.z+=q.vz*dt;q.m.position.y=Math.max(.05,q.m.position.y+q.vy*dt)}q.m.material.opacity=Math.max(0,1-q.t/q.life);if(q.t>q.life){scene.remove(q.m);fx.splice(i,1)}}
    /* 구출 지점 */
    const eo=exitOn?1:0;exitRing.material.opacity+=(eo*(.5+.3*Math.sin(clock*4))-exitRing.material.opacity)*.2;exitLight.intensity+=(eo*1.4-exitLight.intensity)*.1;exitBeam.material.opacity+=(eo*.16-exitBeam.material.opacity)*.1;
    /* 카메라 + 가려지는 벽 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.8;sy=(Math.random()-.5)*shake*.5}
    const tx=P.x+Math.sin(P.aim)*2.2,tz=P.z+Math.cos(P.aim)*1.4;cam.position.x+=((tx)-cam.position.x)*Math.min(1,dt*4);cam.position.z+=((tz+13*camK)-cam.position.z)*Math.min(1,dt*4);cam.position.y=21*camK+sy;cam.lookAt(cam.position.x+sx,0,cam.position.z-13*camK);
    for(const w of walls){const f=w.position.z>P.z+.8&&w.position.z<P.z+9&&Math.abs(w.position.x-P.x)<6;const m=f?wallF:wallM;if(w.material!==m)w.material=m}
    dmg.style.opacity=Math.max(0,parseFloat(dmg.style.opacity||0)-dt*1.8);
    /* 화면 글자 */
    hpE.textContent='❤️'.repeat(Math.max(0,P.hp))+'🖤'.repeat(Math.max(0,HP-Math.max(0,P.hp)));
    midE.innerHTML=exitOn?'🟢 구출 지점으로!':`🎯 소탕 ${killed}/${total}<small>인질 ${hostN-hostDead}/${hostN} 생존</small>`;
    rtE.textContent='';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[특수부대 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__sfDbg={P,ents,doors,rooms,G,get state(){return state},get killed(){return killed},get exitOn(){return exitOn},step,finish:(a,b)=>finish(a,b),cast,los,cam,fire,hurt,cleanup:()=>{cleanup()}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="sgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sgs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="sgv" cx="50%" cy="50%" r="75%"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></radialGradient></defs>
<rect width="800" height="600" fill="#08090d"/>
<polygon points="0,0 800,0 560,190 240,190" fill="#14161c"/><polygon points="0,600 800,600 560,360 240,360" fill="#1c1812"/><polygon points="0,0 240,190 240,360 0,600" fill="#25251c"/><polygon points="800,0 560,190 560,360 800,600" fill="#25251c"/><rect x="240" y="190" width="320" height="170" fill="#0e1014"/>
<g stroke="#4a4630" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="360"/><line x1="800" y1="600" x2="560" y2="360"/><line x1="400" y1="360" x2="400" y2="600"/><line x1="320" y1="360" x2="180" y2="600"/><line x1="480" y1="360" x2="620" y2="600"/><line x1="260" y1="420" x2="540" y2="420"/><line x1="200" y1="500" x2="600" y2="500"/></g>
<g fill="#0a0a0c" stroke="#3a3626" stroke-width="2"><rect x="40" y="230" width="90" height="250" rx="2"/><rect x="670" y="230" width="90" height="250" rx="2"/></g><g fill="#6a4a2a"><rect x="52" y="250" width="66" height="214"/><rect x="682" y="250" width="66" height="214"/></g>
<rect x="690" y="250" width="50" height="214" fill="#ffe9a0" opacity=".25" filter="url(#sgs)"/><polygon points="682,250 640,290 640,430 682,464" fill="#ffd27a" opacity=".14"/>
<rect x="344" y="200" width="112" height="154" fill="#05060a" stroke="#4a4630" stroke-width="2"/><rect x="352" y="206" width="96" height="140" fill="#6a4a2a" opacity=".85"/><circle cx="436" cy="282" r="4" fill="#c8a040"/>
<g filter="url(#sgl)"><line x1="260" y1="520" x2="410" y2="278" stroke="#ff3a30" stroke-width="6" opacity=".95"/><line x1="260" y1="520" x2="410" y2="278" stroke="#ff9a90" stroke-width="2"/><circle cx="410" cy="278" r="9" fill="#ff4a3a"/><circle cx="410" cy="278" r="26" fill="#ff2a20" opacity=".3"/></g>
<g fill="#cfd0d8" opacity=".55"><circle cx="300" cy="460" r="2.5"/><circle cx="330" cy="410" r="2"/><circle cx="360" cy="360" r="2.5"/><circle cx="318" cy="440" r="1.6"/><circle cx="380" cy="320" r="2"/><circle cx="470" cy="470" r="2"/><circle cx="520" cy="410" r="1.6"/></g>
<g fill="#0a0b0e"><ellipse cx="248" cy="520" rx="34" ry="22"/><rect x="226" y="446" width="44" height="86" rx="14"/><circle cx="248" cy="430" r="16"/><rect x="255" y="470" width="86" height="12" rx="3" transform="rotate(-38 255 470)"/></g>
<g fill="#ff5a48" filter="url(#sgl)" opacity=".9"><circle cx="395" cy="268" r="3.5"/><circle cx="415" cy="268" r="3.5"/></g>
<g fill="#ffe08a" opacity=".85" filter="url(#sgl)"><polygon points="500,380 518,372 512,392"/><polygon points="170,430 186,424 182,442"/></g>
<rect width="800" height="600" fill="url(#sgv)"/></svg></div><div class="ic" style="--a:#ff5a48;--b:#ffd27a"><div class="ihd"><span class="tag">CQB · ROOM CLEARING</span><h2>🎯 특수부대 게임</h2></div><p class="lead">낡은 아파트에 진입해 <b>레이저 한 줄</b>로 방을 소탕하라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 — 레이저는 가는 방향 · <b>K</b> 또는 <b>좌클릭</b> 사격</span></li><li><i>2</i><span>엄폐물 틈새를 레이저로 정확히 맞춘 뒤 쏜다</span></li><li><i>3</i><span>총구 섬광이 보이면 <b>엄폐물 뒤로 숨는다</b> · 방탄복 입은 적은 <b>3발</b></span></li><li class="w"><i>!</i><span>인질은 쏘지 마라 · 모든 방을 소탕하고 초록빛 구출 지점으로</span></li></ul></div>`,'▶ 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_sf={title:'특수부대 게임',run};
})();
