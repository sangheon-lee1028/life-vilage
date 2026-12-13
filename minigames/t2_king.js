/* ===== 👑 지역의 왕 게임 — 구역 접수전 (직업별 미니게임 · 지역의 왕 3→4단계) =====
 * 3D 게임. 주인공은 인생 마을에서 고른 캐릭터 그대로.
 * 다른 지역(황소파 구역)의 좁은 골목길을 따라 위로 쳐들어간다. 길목마다 불량배가 한 명씩 버티고 있고,
 * 가까이 가면 싸움이 붙는다. 그 불량배를 쓰러뜨려야 앞의 철문이 열린다. (한꺼번에 덤비지 않는다)
 * 길목마다 1명 · 1명 · 2명(동시) · 2명(동시) · 중간보스 · 보스 순서로 나온다. 불량배는 3대, 중간보스는 5대, 보스는 10대를 때리면 쓰러진다.
 * 조작: W A S D 이동 · 마우스 왼쪽 클릭 또는 K 키 = 때리기(클릭한 쪽으로, 가까운 상대에게 자동 조준) 
 *   (폰: 왼쪽 조이스틱 + 오른쪽 때리기 버튼)
 * 상대가 팔을 치켜들면 바닥에 빨간 표시가 뜬다 — 맞기 전에 비켜라. 한 명을 이길 때마다 체력이 조금 돌아온다.
 * 시간 제한 없음 · 체력이 다 닳으면 끝.
 * 점수: 접수 1000 + 남은 체력 ×8 + 최대 콤보 ×15 + 안 맞고 이긴 상대 ×30. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const AX=5.0;                       // 골목 폭의 절반
const SECT=15,Z0=-12,START_Z=5.5;   // k번째 길목은 z = Z0 - SECT*k
const HIT=10;                       // 한 대 때릴 때 주는 피해(모든 상대 똑같이): 졸개 30 = 3대, 보스 100 = 10대
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const FOES=[   // 불량배 6명(각 3대) · 중간보스(5대) · 보스(10대)
 {n:'양아치 "까불이"',hp:30,spd:3.6,reach:1.8,dmg:11,wind:.36,cool:.65,kind:'norm',top:0x2f6fc8,sc:1,body:'normal',hair:0x6a3a1a,say:'어? 누구야, 너!'},
 {n:'날쌘돌이 "번개"',hp:30,spd:4.6,reach:1.7,dmg:9,wind:.26,cool:.5,kind:'quick',top:0xd8d02a,sc:.96,body:'normal',hair:0x2a2a2a,say:'여기가 어딘 줄 알고 와?'},
 {n:'깡패 "철근"',hp:30,spd:3.5,reach:1.8,dmg:12,wind:.38,cool:.65,kind:'norm',top:0xb03a3a,sc:1,body:'fit',hair:0x1a1a1a,say:'둘이서 상대해 주지!'},
 {n:'발차기 "각목"',hp:30,spd:3.6,reach:2.45,dmg:12,wind:.42,cool:.7,kind:'kick',top:0x3a9a5a,sc:1.0,body:'normal',hair:0xcfa23a},
 {n:'돌진 "트럭"',hp:30,spd:3.4,reach:1.8,dmg:13,wind:.4,cool:.7,kind:'rush',top:0xe0802a,sc:1.04,body:'fit',hair:0x331a0a,say:'같이 밀어붙이자!'},
 {n:'쇠파이프 "형광등"',hp:30,spd:3.5,reach:2.3,dmg:14,wind:.45,cool:.7,kind:'pipe',top:0x2a2a30,sc:1.02,body:'normal',hair:0x8a2a2a},
 {n:'💪 중간보스 "콘크리트"',hp:50,spd:3.1,reach:2.2,dmg:15,wind:.48,cool:.7,kind:'mid',top:0x2a2a30,sc:1.26,body:'fat',hair:0x111111,say:'여기서부턴 내가 상대한다.',mid:true},
 {n:'👑 구역 짱 "황소"',hp:100,spd:3.3,reach:2.5,dmg:15,wind:.46,cool:.65,kind:'boss',top:0xf4f0e6,sc:1.42,body:'fit',hair:0x1a1a1a,say:'네놈이 우리 구역을 먹겠다고? 어디 와 봐라!',boss:true}];
const ENC=[[0],[1],[2,3],[4,5],[6],[7]];   // 길목마다 나오는 상대: 1명 · 1명 · 2명 · 2명 · 중간보스 · 보스
const GATEZ=[0,1,2,3,4].map(k=>Z0-SECT*k-6.5);   // 철문(마지막 길목 앞까지)
const BOSSZ=GATEZ[4]-16,ENDZ=BOSSZ-10;
const CSS=`#mgKing{position:absolute;inset:0;background:#0b0912;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff;cursor:crosshair}
#mgKing canvas{display:block;width:100%;height:100%}
#mgKing .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgKing .bar{height:14px;border-radius:7px;background:rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.55);overflow:hidden}
#mgKing .bar i{display:block;height:100%;width:100%;background:linear-gradient(#ff7a7a,#d63a3a);transition:width .12s}
#mgKing .bar.e i{background:linear-gradient(#ffd447,#e0902a)}
#mgKing .top{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#mgKing .nm{font-size:15px;margin-bottom:3px;opacity:.95;display:flex;justify-content:space-between}
#mgKing .msg{position:absolute;left:0;right:0;top:20%;text-align:center;font-size:28px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgKing .msg.on{opacity:1}
#mgKing .combo{position:absolute;right:16px;top:90px;font-size:30px;color:#ffd447;text-shadow:0 2px 8px #000;pointer-events:none;opacity:0;transition:opacity .2s}
#mgKing .prog{position:absolute;left:0;right:0;bottom:max(10px,env(safe-area-inset-bottom));text-align:center;font-size:15px;opacity:.9;text-shadow:0 2px 6px #000;pointer-events:none}
#mgKing .pop{position:absolute;pointer-events:none;font-size:22px;font-weight:700;text-shadow:0 2px 4px #000;animation:kpop .75s ease-out forwards;transform:translate(-50%,-50%)}
@keyframes kpop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-46px}}
#mgKing .ov{position:absolute;inset:0;background:rgba(10,6,16,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px;cursor:default}
#mgKing .ov h2{margin:0;font-size:32px;color:#ffd447}
#mgKing .ov{--a:#ff5a3a;--b:#ffd23a}
#mgKing .ov{overflow-x:hidden;overflow-y:auto}
#mgKing .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgKing .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgKing .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgKing .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgKing .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgKing .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgKing .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgKing .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgKing .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgKing .ic ul.rl li.w{border-left-color:var(--b)}
#mgKing .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgKing .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgKing .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgKing .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgKing .ihd{gap:8px;margin-bottom:4px}
#mgKing .ic h2{font-size:52px}
#mgKing .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgKing .ic ul.rl{gap:14px}
#mgKing .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgKing .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgKing .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgKing .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgKing .ov{padding:20px 16px 44px}#mgKing .ic{gap:10px;padding:26px 22px 22px}#mgKing .ic h2{font-size:34px}#mgKing .ic p.lead{font-size:18px;line-height:1.4}#mgKing .ic ul.rl{gap:6px}#mgKing .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgKing .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgKing .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgKing .ic h2{font-size:36px}#mgKing .ic ul.rl li{font-size:16px}}
#mgKing .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgKing .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgKing .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgKing .ov b{font-weight:800;color:#fff3b0}
#mgKing .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgKing .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgKing .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgKing .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgKing .ov .keys{font-size:15px;color:#ffe9a8}
#mgKing button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffd447;color:#2a1a08;cursor:pointer}
#mgKing .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgKing .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgKing .abtn{position:absolute;right:max(20px,env(safe-area-inset-right));width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:20px}
#mgKing .abtn.atk{bottom:max(34px,env(safe-area-inset-bottom));background:rgba(255,90,90,.38);border:2px solid rgba(255,120,120,.9)}
#mgKing .abtn.dod{bottom:max(138px,calc(env(safe-area-inset-bottom) + 104px));width:70px;height:70px;font-size:16px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.85)}
@media (pointer:coarse){#mgKing .stick{display:block}#mgKing .abtn{display:flex}}`;
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
const asphalt=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#3b3a44';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){g.fillStyle=`rgba(${Math.random()<.5?'20,20,28':'110,108,125'},${Math.random()*.22})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*4,1+Math.random()*3)}g.fillStyle='rgba(15,12,20,.5)';g.beginPath();g.ellipse(70,170,34,16,.4,0,7);g.fill();g.beginPath();g.ellipse(190,70,26,12,-.3,0,7);g.fill()},4,26);
const brick=(c)=>canvasTex(256,256,(g,w,h)=>{g.fillStyle=c||'#5a3a38';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let k=0;k<5;k++){g.fillStyle=`rgba(0,0,0,${Math.random()*.18})`;g.fillRect(k*52-(r%2?26:0)+2,r*16+2,48,12)}},1,1);
const fenceTex=()=>canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(180,185,200,.9)';g.lineWidth=3;for(let i=-h;i<w+h;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();g.beginPath();g.moveTo(i+h,0);g.lineTo(i,h);g.stroke()}},6,1);
const SIGNS={};
function signTex(txt,col,bg,w,h,fs){const k=txt+col;return SIGNS[k]||(SIGNS[k]=canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=col;g.lineWidth=7;g.shadowColor=col;g.shadowBlur=20;g.strokeRect(9,9,w-18,h-18);g.fillStyle=col;g.font=`700 ${fs}px 'Do Hyeon','Noto Sans KR',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,h/2+4)}))}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgKingCss')){const s=document.createElement('style');s.id='mgKingCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgKing';root.appendChild(wrap);
  wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0912);scene.fog=new THREE.Fog(0x0b0912,16,42);
  const cam=new THREE.PerspectiveCamera(52,1,.1,140);
  scene.add(new THREE.HemisphereLight(0x8a90c8,0x1a1420,.75));
  const sun=new THREE.DirectionalLight(0xbfc6ff,.55);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-14;sc.right=14;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=40;scene.add(sun,sun.target);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};
  const R=(a,b)=>a+Math.random()*(b-a);

  /* ---- 골목길: 황소파 구역 ---- */
  const LEN=START_Z+14-ENDZ;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(44,LEN),new THREE.MeshLambertMaterial({map:asphalt()}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(START_Z+14+ENDZ)/2);floor.receiveShadow=true;scene.add(floor);
  for(const sx of[-1,1])BX(2.6,.14,LEN,M(0x55525e),sx*(AX+1.4),.07,(START_Z+14+ENDZ)/2,null,false);
  const dash=M(0xd8c24a);for(let z=START_Z+8;z>ENDZ;z-=5)BX(.16,.02,2.2,dash,0,.02,z,null,false);
  const lights=[];   // 가까운 곳에만 빛을 켜는 목록
  const lamp=(x,z,col,inten)=>{BX(.2,5,.2,M(0x33333c),x,2.5,z,null,false);const h=new THREE.Mesh(new THREE.SphereGeometry(.3,8,8),new THREE.MeshBasicMaterial({color:col}));h.position.set(x,5.1,z);scene.add(h);lights.push({x,y:4.6,z,col,i:inten||1})};
  const bcols=['#5a3a38','#4a4a5a','#3a4a4a','#5a4a3a','#4a3a52'];
  const names=['노래방','PC방','치킨','당구','포차','24시','편의점','호프','게임랜드','약국'],ncols=['#ff4fa8','#4fe3ff','#ffd447','#7aff9a','#ff8a3a'];
  const winM=new THREE.MeshBasicMaterial({color:0xffd98a}),winD=new THREE.MeshBasicMaterial({color:0x1a1822});
  for(let z=START_Z+10,b=0;z>ENDZ-8;z-=8.4,b++)for(const sx of[-1,1]){
    const w=R(6,8.5),h=R(6,12),d=8,x=sx*(AX+2.6+w/2);
    const bl=BX(w,h,d,new THREE.MeshLambertMaterial({map:brick(bcols[(b+(sx>0?2:0))%5])}),x,h/2,z,null,false);
    const fx=sx*(AX+2.6);   // 길 쪽 벽면
    for(let r=0;r<Math.floor(h/2.4);r++)for(let c=0;c<3;c++){const wn=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.2),Math.random()<.55?winM:winD);wn.position.set(fx-sx*.02,2.4+r*2.2,z-2.4+c*2.4);wn.rotation.y=-sx*Math.PI/2;scene.add(wn)}
    if(Math.random()<.8){const nm=names[Math.floor(Math.random()*names.length)],nc=ncols[Math.floor(Math.random()*ncols.length)];const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.1),new THREE.MeshBasicMaterial({map:signTex(nm,nc,'#120a1a',256,88,46)}));sg.position.set(fx-sx*.05,1.6+R(0,1),z+R(-2,2));sg.rotation.y=-sx*Math.PI/2;scene.add(sg);if(Math.random()<.5)lights.push({x:fx-sx*1.5,y:2.2,z:sg.position.z,col:parseInt(nc.slice(1),16),i:.9})}
    if(b%2===0)lamp(sx*(AX+.7),z-2,0xffd29a,1);
    // 길가 소품
    const kind=Math.random();
    if(kind<.3){const br=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,1,10),M(0x2a6a8a));br.position.set(sx*(AX+.7),.55,z+R(-2,2));br.castShadow=true;scene.add(br)}
    else if(kind<.55)BX(1.1,.9,1.1,M(0x7a5a3a),sx*(AX+.7),.55,z+R(-2,2));
    else if(kind<.7){const car=new THREE.Group();BX(1.7,.8,3.2,M([0x4a4f63,0x7a3a3a,0x3a5a7a][b%3]),0,.6,0,car);BX(1.5,.7,1.7,M(0x30344a),0,1.25,-.1,car);car.position.set(sx*(AX+1.5),0,z);scene.add(car)}
  }
  // 입구 간판 아치 + 시작 안내
  BX(.4,6,.4,M(0x2a2a34),-AX-.4,3,3,null,false);BX(.4,6,.4,M(0x2a2a34),AX+.4,3,3,null,false);BX(AX*2+1.2,.4,.4,M(0x2a2a34),0,6,3,null,false);
  const arch=new THREE.Mesh(new THREE.PlaneGeometry(AX*2,2),new THREE.MeshBasicMaterial({map:signTex('황소파 구역 · 출입금지','#ff4fa8','#14081a',512,102,50)}));arch.position.set(0,5,3.05);scene.add(arch);lights.push({x:0,y:4,z:2.5,col:0xff4fa8,i:1.3});
  // 철문(불량배를 이겨야 열린다)
  const gates=GATEZ.map((gz,i)=>{const g=new THREE.Group();g.position.set(0,0,gz);const f=new THREE.Mesh(new THREE.PlaneGeometry(AX*2+.6,2.8),new THREE.MeshBasicMaterial({map:fenceTex(),transparent:true,side:THREE.DoubleSide}));f.position.y=1.4;g.add(f);
    for(const x of[-AX-.2,0,AX+.2])BX(.22,3,.22,M(0x555a66),x,1.5,0,g);BX(AX*2+.6,.2,.22,M(0x555a66),0,2.9,0,g);
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.8),new THREE.MeshBasicMaterial({map:signTex('잠김','#ff4a4a','#1a0808',160,56,34)}));sg.position.set(0,2.2,.15);g.add(sg);scene.add(g);return{g,open:0}});
  const bossGlow=new THREE.PointLight(0xff3a3a,1.0,12);bossGlow.position.set(0,3,BOSSZ+2);scene.add(bossGlow);
  BX(AX*2+3,6,1,new THREE.MeshLambertMaterial({map:brick('#4a2a2a')}),0,3,ENDZ,null,false);
  const bsg=new THREE.Mesh(new THREE.PlaneGeometry(6,2),new THREE.MeshBasicMaterial({map:signTex('황소파 본거지','#ff3a3a','#1a0606',384,128,60)}));bsg.position.set(0,3.6,ENDZ+.55);scene.add(bsg);
  BX(3.4,.5,2.2,M(0x4a3a2a),0,.25,BOSSZ-3);BX(3.8,.3,2.6,M(0x7a2a2a),0,.15,BOSSZ-3);   // 보스 자리(방석)
  // 가로등 불빛 풀
  const lpool=[];for(let i=0;i<5;i++){const l=new THREE.PointLight(0xffffff,1,13,1.6);l.position.set(0,-9,0);scene.add(l);lpool.push(l)}

  /* ---- 사람 만들기(주인공은 인생 마을 캐릭터) ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  function stub(c){const g=new THREE.Group();BX(.7,1.1,.4,M(c||0x3a6fb0),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
  let me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'지역의 왕',noProp:true,outfit:Object.assign({},SS.outfit||{})})||stub();
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const mkFoe=(d)=>{
    const boss=!!d.boss,mid=!!d.mid;
    const p=person({male:true,age:boss||mid?26:Math.round(20+Math.random()*5),skin:[0xffdcc0,0xf6cfa8,0xeab88f][Math.floor(Math.random()*3)],hair:d.hair,look:{body:d.body},
      outfit:boss?{top:0xf4f0e6,jacket:0xf4f0e6,bottom:0xf0ece0,shoe:0x2a2a2a,tie:0x9a1a1a,bald:true,skirt:false}
           :mid?{top:0x2a2a30,jacket:0x2a2a30,bottom:0x1a1a20,shoe:0x111111,tie:0x7a1f1f,bald:true,skirt:false}
           :{top:d.top,jacket:null,tie:null,ribbon:null,bottom:0x23262e,shoe:0x1a1a1a,skirt:false}})||stub(d.top);
    p.g.scale.multiplyScalar(d.sc);p.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
    if(boss||mid){const ch=new THREE.Mesh(new THREE.TorusGeometry(.32,.05,6,16),new THREE.MeshBasicMaterial({color:boss?0xffd447:0xc8c8d0}));ch.position.set(0,1.55,.3);ch.rotation.x=1.2;p.g.add(ch)}
    scene.add(p.g);return p};

  /* ---- 상태 ---- */
  const P={x:0,z:START_Z,yaw:Math.PI,hp:100,mx:100,inv:0,atk:0,atkT:0,combo:0,comboT:0,cd:0,roll:0,rollCd:0,rdx:0,rdz:-1,hurt:0,kx:0,kz:0,ft:0,ayaw:Math.PI,hitDone:true,dmg:0,lx:0,lz:0};
  const foes=[],encs=[];
  const encZ=k=>k<5?Z0-SECT*k:BOSSZ;
  ENC.forEach((ids,k)=>{const E={k,foes:[],hurtless:true,done:false,started:false};
    ids.forEach((fi,j)=>{const d=FOES[fi],p=mkFoe(d);const x=ids.length>1?(j?1:-1)*1.9:R(-1.8,1.8),z=encZ(k)+(ids.length>1?(j?.6:-.3):0);
      p.g.position.set(x,0,z);p.g.rotation.y=R(-.4,.4);
      const f={d,p,x,z,hp:d.hp,mx:d.hp,st:'idle',mode:'',t:0,stag:0,kx:0,kz:0,yaw:p.g.rotation.y,ph:Math.random()*6,hit:false,boss:!!d.boss,mid:!!d.mid,big:!!(d.boss||d.mid),E,j,i:fi,sa:0,ph2:false,slot:j};
      E.foes.push(f);foes.push(f)});encs.push(E)});
  let idx=0,wins=0,flawless=0,maxCombo=0,nextT=-1,cbCount=0,cbT=0;
  const E0=()=>encs[idx];
  const act=()=>E0().foes.filter(f=>f.st==='fight');
  const nearest=()=>{let b=null,bd=1e9;for(const f of act()){const d=Math.hypot(f.x-P.x,f.z-P.z);if(d<bd){bd=d;b=f}}return b};
  const zMin=()=>idx<5?GATEZ[idx]+.8:ENDZ+1.2;

  /* ---- 입력 ---- */
  const keys={};let joy={x:0,y:0},mouse={x:0,y:0,has:false},atkQ=0,rollQ=0;
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','k'].includes(k)){e.preventDefault();e.stopPropagation()}
    if(!e.repeat){if(k==='k')atkQ=.2}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const cvs=renderer.domElement;
  const setMouse=e=>{const r=cvs.getBoundingClientRect();mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-(((e.clientY-r.top)/r.height)*2-1);mouse.has=true};
  cvs.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')setMouse(e)});
  cvs.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){setMouse(e);if(e.button===0)atkQ=.2}});
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const ab=document.createElement('div');ab.className='abtn atk';ab.textContent='때리기';wrap.append(stick,ab);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  ab.addEventListener('pointerdown',e=>{e.preventDefault();mouse.has=false;atkQ=.2});

  /* ---- 화면 ---- */
  const hud=document.createElement('div');hud.className='hud';
  hud.innerHTML='<div class="top"><div><div class="nm"><span class="pn">나</span><span class="hp"></span></div><div class="bar"><i class="pb"></i></div></div><div><div class="nm"><span class="en"></span><span class="ec"></span></div><div class="bar e"><i class="eb"></i></div></div></div>';
  wrap.appendChild(hud);
  const pbE=hud.querySelector('.pb'),ebE=hud.querySelector('.eb'),enE=hud.querySelector('.en'),ecE=hud.querySelector('.ec'),hpE=hud.querySelector('.hp'),pnE=hud.querySelector('.pn');
  pnE.textContent='👑 '+((SS.name||ctx.name)||'나');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2}
  const cbE=document.createElement('div');cbE.className='combo';wrap.appendChild(cbE);
  const prE=document.createElement('div');prE.className='prog';wrap.appendChild(prE);
  const v3=new THREE.Vector3();
  function pop(t,x,y,z,col){const r=cvs.getBoundingClientRect();v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),800)}

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* 땅바닥 표시: 공격 예고 */
  const telC=new THREE.Mesh(new THREE.CircleGeometry(1,28),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.35,depthWrite:false}));telC.rotation.x=-Math.PI/2;telC.position.y=.04;telC.visible=false;scene.add(telC);
  const telL=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1),new THREE.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.35,depthWrite:false}));telL.rotation.x=-Math.PI/2;telL.position.y=.04;telL.visible=false;scene.add(telL);
  const mark=new THREE.Mesh(new THREE.BoxGeometry(.16,.5,.16),new THREE.MeshBasicMaterial({color:0xff3030}));mark.visible=false;scene.add(mark);
  const TC=[telC,telC.clone()],TL=[telL,telL.clone()],MK=[mark,mark.clone()];[1].forEach(i=>{scene.add(TC[i],TL[i],MK[i])});
  const sparks=[];for(let i=0;i<28;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.12),new THREE.MeshBasicMaterial({color:0xffe07a}));m.visible=false;scene.add(m);sparks.push({m,vx:0,vy:0,vz:0,t:0})}
  let sparkI=0;const burst=(x,y,z,n,col)=>{for(let i=0;i<n;i++){const s=sparks[sparkI++%sparks.length];s.m.visible=true;s.m.material.color.setHex(col||0xffe07a);s.m.position.set(x,y,z);const a=Math.random()*6.28,v=2+Math.random()*4;s.vx=Math.cos(a)*v;s.vz=Math.sin(a)*v;s.vy=2+Math.random()*4;s.t=.45}};

  let state='ready',clock=0,shake=0,end=null,hitStop=0,raf=0,last=performance.now(),cleaned=false;
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const lead={x:0,z:0};cam.position.set(0,11,P.z+6.4);
  const ray=new THREE.Raycaster(),gp=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3();
  const mouseGround=()=>{ray.setFromCamera({x:mouse.x,y:mouse.y},cam);return ray.ray.intersectPlane(gp,hit)?hit:null};
  const clampP=o=>{o.x=Math.max(-AX+.4,Math.min(AX-.4,o.x));o.z=Math.max(zMin(),Math.min(START_Z+3,o.z))};
  const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};

  function finish(ok){
    if(end)return;state='over';
    const hp=Math.max(0,Math.round(P.hp));
    const sc=ok?Math.round(1000+hp*8+maxCombo*15+flawless*30):Math.round(100+wins*70);
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{win:ok,beaten:wins,hp,combo:maxCombo,flawless}};
    setTimeout(()=>overlay(`<h2>${ok?'👑 구역 접수!':'💥 쓰러졌다'}</h2><p>${ok?'황소파 구역이 이제 내 것이다. 구역 짱 "황소"까지 눕혔다!':'이번에는 황소파가 이겼다… 쓰러뜨린 상대 '+wins+'명'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>쓰러뜨린 상대 ${wins}명 · 최대 콤보 ${maxCombo} · 남은 체력 ${hp}</p>`,'▶ 결과 받기',done),ok?1300:700)}
  function done(){cleanup();resolve(end)}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  function hurtMe(dmg,fx,fz,big){
    if(P.inv>0||P.roll>0||state!=='play')return false;
    P.hp-=dmg;P.dmg+=dmg;P.inv=.55;P.hurt=.3;shake=big?.5:.28;hitStop=.07;
    const L=Math.hypot(fx,fz)||1;P.kx=fx/L*(big?9:6);P.kz=fz/L*(big?9:6);P.combo=0;P.atk=0;P.atkT=0;
    E0().hurtless=false;
    pop('-'+Math.round(dmg),P.x,2.4,P.z,'#ff6a6a');burst(P.x,1.4,P.z,8,0xff6a6a);
    if(P.hp<=0){P.hp=0;finish(false)}
    return true}
  function hurtFoe(f,dmg,kb,dir){
    f.hp-=dmg;f.hit=true;shake=Math.max(shake,.16+kb*.04);hitStop=.05+kb*.012;
    const heavy=f.d.kind==='heavy'||f.big;const k=heavy?kb*.55:kb;f.kx=Math.sin(dir)*k*3.2;f.kz=Math.cos(dir)*k*3.2;
    if(f.hp>0&&(kb>=3.5||(!f.big&&Math.random()<.4))&&f.mode!=='charge'&&f.mode!=='slam'&&f.mode!=='dizzy'){f.stag=f.boss?.14:f.mid?.16:.26;f.mode='stag'}
    pop(String(Math.round(dmg)),f.x,2.5*f.d.sc,f.z,'#ffe07a');burst(f.x,1.4,f.z,6+kb);
    if(f.hp<=0){f.hp=0;f.st='down';f.t=0;f.mode='';wins++;hitStop=.12;shake=.4;
      const E=f.E;if(E.foes.every(o=>o.st==='down')){E.done=true;if(E.hurtless)flawless+=E.foes.length;nextT=f.boss?1.4:1.2;say(f.boss?'':(E.foes.length>1?'✔✔ 둘 다 쓰러뜨렸다!':'✔ 쓰러뜨렸다!'),1.2)}}}

  function playerAttack(){
    let ay=P.yaw;const g=mouse.has?mouseGround():null;if(g)ay=Math.atan2(g.x-P.x,g.z-P.z);
    const nf=nearest();
    if(nf){const dx=nf.x-P.x,dz=nf.z-P.z,d=Math.hypot(dx,dz);if(d<4.6&&(Math.abs(angDiff(Math.atan2(dx,dz),ay))<1.05||!g))ay=Math.atan2(dx,dz)}
    P.ayaw=ay;P.yaw=ay;
    P.comboT>0?P.combo=Math.min(3,P.combo+1):P.combo=1;if(P.combo>3)P.combo=1;
    P.atk=P.combo===3?.36:.27;P.atkT=P.atk;P.hitDone=false;P.cd=P.atk+.07;P.comboT=.75;P.lx=Math.sin(ay)*5.2;P.lz=Math.cos(ay)*5.2}
  function playerStrike(){
    P.hitDone=true;
    let tgt=null,bd=1e9;
    for(const f of act()){const dx=f.x-P.x,dz=f.z-P.z,d=Math.hypot(dx,dz),reach=2.25+(f.big?.3:0);
      if(d<reach+.3&&Math.abs(angDiff(Math.atan2(dx,dz),P.ayaw))<1.25&&d<bd){bd=d;tgt=f}}
    if(tgt){hurtFoe(tgt,HIT,P.combo===3?5:1.6,P.ayaw);cbCount++;cbT=1.4;if(cbCount>maxCombo)maxCombo=cbCount}
    else cbCount=0}

  /* ---- 상대 행동 ---- */
  function foeFace(f,dt,rate){const ty=Math.atan2(P.x-f.x,P.z-f.z);f.yaw+=angDiff(ty,f.yaw)*Math.min(1,dt*(rate||10))}
  const fzMin=()=>zMin()+.6;
  function clampFoe(f){f.x=Math.max(-AX+.3,Math.min(AX-.3,f.x));f.z=Math.max(fzMin(),Math.min(START_Z+3,f.z))}
  function moveFoe(f,vx,vz,dt){f.x+=vx*dt;f.z+=vz*dt;clampFoe(f)}
  function strike(f,dmg,reach,big){
    const dx=P.x-f.x,dz=P.z-f.z,d=Math.hypot(dx,dz);
    if(d<reach+.45&&Math.abs(angDiff(Math.atan2(dx,dz),f.yaw))<1.2)hurtMe(dmg,dx,dz,big)}
  function foeAI(f,dt){
    const d=f.d,dx=P.x-f.x,dz=P.z-f.z,dist=Math.hypot(dx,dz)||.01;
    const k=f.boss&&f.hp<f.mx*.5?1.25:1;
    if(f.boss&&!f.ph2&&f.hp<f.mx*.5){f.ph2=true;say('😡 황소가 완전히 열 받았다!',1.6);shake=.5}
    f.t-=dt;
    switch(f.mode){
      case'':case'chase':{f.mode='chase';foeFace(f,dt,9);
        if(dist>d.reach*.85)moveFoe(f,dx/dist*d.spd*k,dz/dist*d.spd*k,dt);
        const rush=d.kind==='rush'&&dist>4.2&&Math.random()<dt*.9;
        const bchg=f.big&&dist>5&&Math.random()<dt*.8*k;
        if(rush||bchg){f.mode='chargeW';f.t=rush?.65:.7;f.sa=Math.atan2(dx,dz);break}
        if(f.boss&&dist<4.2&&Math.random()<dt*.7*k){f.mode='slamW';f.t=.95/k;break}
        if(dist<=d.reach*.95){f.mode='wind';f.t=d.wind/(k>1?1.25:1);f.step=0}
        break}
      case'wind':{foeFace(f,dt,16);if(f.t<=0){f.mode='strike';f.t=d.kind==='kick'?.34:.28;f.done=false}break}
      case'strike':{
        const tot=d.kind==='kick'?.34:.28;
        if(!f.done&&f.t<tot*.55){f.done=true;strike(f,d.dmg,d.reach,f.big)}
        if(f.t<=0){
          if((d.kind==='quick'&&f.step<1)||(f.boss&&f.step<2)||(f.mid&&f.step<1)){f.step++;f.mode='wind';f.t=f.big?.26:.18}
          else{f.mode='recover';f.t=d.cool*(f.big?.8:1)/(k>1?1.2:1);f.strafe=Math.random()<.5?1:-1}}
        break}
      case'recover':{foeFace(f,dt,6);const px=-dz/dist*f.strafe,pz=dx/dist*f.strafe;moveFoe(f,px*d.spd*.6,pz*d.spd*.6,dt);if(f.t<=0)f.mode='chase';break}
      case'chargeW':{f.yaw=f.sa;if(f.t<=0){f.mode='charge';f.t=.55;f.hitC=false}break}
      case'charge':{const sp=f.boss?11:f.mid?10:9.5;moveFoe(f,Math.sin(f.sa)*sp,Math.cos(f.sa)*sp,dt);
        if(!f.hitC&&Math.hypot(P.x-f.x,P.z-f.z)<1.3&&P.roll<=0){f.hitC=true;hurtMe(f.boss?18:f.mid?15:12,Math.sin(f.sa),Math.cos(f.sa),true)}
        const wall=Math.abs(f.x)>=AX-.34||f.z<=fzMin()+.05||f.z>=START_Z+2.95;
        if(wall){f.mode='dizzy';f.t=1.3;shake=.35;burst(f.x,1.2,f.z,10,0xcccccc);pop('쿵!',f.x,2.6,f.z,'#fff')}
        else if(f.t<=0){f.mode='recover';f.t=.6;f.strafe=1}
        break}
      case'dizzy':{if(f.t<=0)f.mode='chase';break}
      case'slamW':{foeFace(f,dt,8);if(f.t<=0){f.mode='slam';f.t=.5}break}
      case'slam':{if(!f.slamDone){f.slamDone=true;shake=.6;burst(f.x,.3,f.z,16,0xbba888);if(Math.hypot(P.x-f.x,P.z-f.z)<3.4)hurtMe(16,P.x-f.x,P.z-f.z,true)}if(f.t<=0){f.slamDone=false;f.mode='dizzy';f.t=.8}break}
      case'stag':{f.stag-=dt;if(f.stag<=0){f.mode='chase';f.t=0}break}
    }
  }

  function step(dt){
    clock+=dt;
    if(hitStop>0){hitStop-=dt;dt*=.12}
    P.cd-=dt;P.comboT-=dt;P.rollCd-=dt;P.inv-=dt;P.hurt-=dt;atkQ-=dt;rollQ-=dt;cbT-=dt;if(cbT<=0)cbCount=0;
    if(state==='play'){
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      if(P.roll>0){P.roll-=dt;P.x+=P.rdx*8.4*dt;P.z+=P.rdz*8.4*dt}
      else{
        const slow=P.atkT>0?.35:1,sp=6.2*slow;
        P.x+=(ix*sp+P.kx+P.lx*(P.atkT>0?1:0))*dt;P.z+=(iz*sp+P.kz+P.lz*(P.atkT>0?1:0))*dt;
        if(L>.12&&P.atkT<=0&&P.hurt<=0){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*14)}
        if(rollQ>0&&P.rollCd<=0&&P.hurt<=0){rollQ=0;P.roll=.3;P.rollCd=.85;P.inv=Math.max(P.inv,.32);let rx=ix,rz=iz;if(L<.12){rx=Math.sin(P.yaw);rz=Math.cos(P.yaw)}const rl=Math.hypot(rx,rz)||1;P.rdx=rx/rl;P.rdz=rz/rl;P.atk=0;P.atkT=0;P.yaw=Math.atan2(P.rdx,P.rdz)}
        else if(atkQ>0&&P.cd<=0&&P.hurt<=0){atkQ=0;playerAttack()}
      }
      P.kx*=Math.pow(.0006,dt);P.kz*=Math.pow(.0006,dt);P.lx*=Math.pow(.002,dt);P.lz*=Math.pow(.002,dt);
      clampP(P);
      if(P.atkT>0){P.atkT-=dt;if(!P.hitDone&&P.atkT<P.atk*.55)playerStrike()}
      /* 길목의 상대가 나를 알아챈다(둘이면 같이 덤빈다) */
      const E=E0();if(!E.started){const f0=E.foes[0];if(P.z<f0.z+(f0.big?11:9.5)){E.started=true;E.foes.forEach((f,j)=>{f.st='fight';f.mode='';f.t=.3+j*.45;pop('❗',f.x,3*f.d.sc,f.z,'#ff6a6a')});say(E.foes[0].d.say||'덤벼라!',2.2)}}
    }
    /* 상대 */
    for(const f of foes){
      if(f.st==='idle'){f.p.g.position.set(f.x,0,f.z);f.p.g.rotation.y=f.yaw;pose(f.p,f.boss?'idle':(f.i%2?'idle':'smoke'),clock+f.ph)}
      else if(f.st==='fight'){
        f.kx*=Math.pow(.001,dt);f.kz*=Math.pow(.001,dt);moveFoe(f,f.kx,f.kz,dt);
        if(state==='play'){if(f.t>0&&f.mode===''){f.t-=dt;foeFace(f,dt,12)}else foeAI(f,dt)}
        f.p.g.position.set(f.x,0,f.z);f.p.g.rotation.y=f.yaw;
        const k=f.d.kind;
        if(f.mode==='wind'||f.mode==='chargeW'||f.mode==='slamW')pose(f.p,'idle',clock);
        else if(f.mode==='strike'){const tot=k==='kick'?.34:.28,pr=1-Math.max(0,f.t)/tot;if(k==='kick')pose(f.p,'kick',pr*.63);else if(k==='pipe')pose(f.p,'swing',clock*3);else pose(f.p,'punch',pr*.352)}
        else if(f.mode==='stag'){pose(f.p,'flinch',(.22+.73*Math.min(1,1-f.stag/.3))*2)}
        else if(f.mode==='dizzy'){pose(f.p,'sad',clock)}
        else if(f.mode==='charge'||f.mode==='chase'||f.mode==='recover')pose(f.p,'run',clock*(f.mode==='charge'?1.6:1.05)+f.ph);
        else if(f.mode==='slam'){pose(f.p,'punch',.3)}
        else pose(f.p,'idle',clock);
        if(f.hit){f.hit=false;f.pulse=.12}
        if(f.pulse>0){f.pulse-=dt;f.p.g.scale.x=f.p.g.scale.z=f.d.sc*1.04*(1+f.pulse*.5)}}
      else if(f.st==='down'){
        f.t+=dt;const kk=Math.min(1,f.t/.45);f.p.g.rotation.x=-Math.PI/2*kk;f.p.g.position.set(f.x,.28*kk,f.z);pose(f.p,'idle',0);
        if(f.t>2.4){f.p.g.position.y-=dt*.5;f.p.g.visible=f.t<3.4}}
    }
    /* 길목의 상대를 모두 쓰러뜨리면: 숨 고르기 → 철문이 열린다 */
    if(nextT>=0&&state==='play'){nextT-=dt;if(nextT<0){
      if(E0().foes[0].boss){finish(true)}
      else{const heal=Math.min(P.mx-P.hp,idx>=3?20:12);P.hp+=heal;if(heal>0)pop('+'+Math.round(heal),P.x,2.5,P.z,'#7affb0');gates[idx].open=.001;idx++;const nx=E0().foes[0];say(nx.boss?'🚪 안쪽에 구역 짱이 기다린다!':nx.mid?'🚪 이번엔 만만치 않은 놈이다…':'🚪 철문이 열렸다! 앞으로!',2)}}}
    /* 두 명이 겹치지 않게 밀어낸다 */
    {const a=act();if(a.length>1){const dx=a[1].x-a[0].x,dz=a[1].z-a[0].z,d=Math.hypot(dx,dz)||.01;if(d<1.5){const k=(1.5-d)/2;a[0].x-=dx/d*k;a[0].z-=dz/d*k;a[1].x+=dx/d*k;a[1].z+=dz/d*k}}}
    for(const g of gates){if(g.open>0&&g.open<1){g.open=Math.min(1,g.open+dt*1.2);g.g.position.y=-3.2*g.open;if(g.open>=1)g.g.visible=false}}
    /* 주인공 모습 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.order='YXZ';me.g.rotation.y=P.yaw;me.g.rotation.x=0;
    const moving=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&!end.stats.win){me.g.rotation.x=-Math.PI/2;me.g.position.y=.3;pose(me,'idle',0)}
    else if(state==='over')pose(me,'cheers',clock);
    else if(P.roll>0){P.ft+=dt*2.2;pose(me,'run',P.ft);me.g.rotation.x=.55}
    else if(P.hurt>0)pose(me,'flinch',(.22+.73*Math.min(1,1-P.hurt/.3))*2);
    else if(P.atkT>0){const pr=1-P.atkT/P.atk;if(P.combo===3)pose(me,'kick',pr*.63);else pose(me,'punch',pr*.352)}
    else if(moving){P.ft+=dt;pose(me,'run',P.ft)}else pose(me,'idle',clock);
    me.g.visible=!(P.inv>0&&state==='play'&&P.roll<=0&&Math.floor(clock*16)%2===0);
    /* 예고 표시 */
    for(let q=0;q<2;q++){TC[q].visible=TL[q].visible=MK[q].visible=false}
    for(const f of act()){const q=f.slot,c=TC[q],l=TL[q],m=MK[q];
      if(f.mode==='wind'){c.visible=true;c.material.opacity=.35;c.position.set(f.x+Math.sin(f.yaw)*f.d.reach*.5,.04,f.z+Math.cos(f.yaw)*f.d.reach*.5);c.scale.setScalar(f.d.reach*.78);m.visible=true;m.position.set(f.x,2.7*f.d.sc,f.z)}
      if(f.mode==='slamW'){c.visible=true;c.position.set(f.x,.04,f.z);c.scale.setScalar(3.4);c.material.opacity=.2+.25*Math.sin(clock*22)**2;m.visible=true;m.position.set(f.x,3.6,f.z)}
      if(f.mode==='chargeW'){l.visible=true;const len=14;l.scale.set(1,len,1);l.position.set(f.x+Math.sin(f.sa)*len/2,.04,f.z+Math.cos(f.sa)*len/2);l.rotation.set(-Math.PI/2,0,-f.sa);l.rotation.order='YXZ';m.visible=true;m.position.set(f.x,2.9*f.d.sc,f.z)}}
    MK[0].rotation.y=MK[1].rotation.y=clock*6;
    for(const s of sparks){if(s.t>0){s.t-=dt;s.vy-=14*dt;s.m.position.x+=s.vx*dt;s.m.position.y=Math.max(.05,s.m.position.y+s.vy*dt);s.m.position.z+=s.vz*dt;if(s.t<=0)s.m.visible=false}}
    /* 빛: 주인공 가까운 5곳만 */
    for(const l of lights)l.d=(l.x-P.x)**2+(l.z-P.z)**2;
    lights.slice().sort((a,b)=>a.d-b.d).slice(0,5).forEach((l,i)=>{const p=lpool[i];p.position.set(l.x,l.y,l.z);p.color.setHex(l.col);p.intensity=l.i*(.92+Math.sin(clock*9+i)*.08)});
    sun.position.set(P.x+5,13,P.z+7);sun.target.position.set(P.x,0,P.z);bossGlow.intensity=idx>=5?1.4:.7;
    /* 카메라: 주인공이 가운데, 싸우는 상대 쪽을 조금 앞서 비춘다 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.6;sy=(Math.random()-.5)*shake*.5}
    const k2=Math.min(1,dt*3),tg=nearest(),fl=!!tg;lead.x+=((fl?(tg.x-P.x)*.18:0)-lead.x)*k2;lead.z+=((fl?(tg.z-P.z)*.22:Math.max(-1.6,Math.min(0,-(keys['w']?1.6:0))))-lead.z)*k2;
    const tgx=P.x*.5+lead.x,tgz=P.z+lead.z,kc=Math.min(1,dt*6);
    cam.position.x+=(tgx+sx-cam.position.x)*kc;cam.position.z+=(tgz+6.4-cam.position.z)*kc;cam.position.y=11+sy;
    cam.lookAt(cam.position.x,0.4,cam.position.z-6.4);
    /* 화면 글자 */
    pbE.style.width=Math.max(0,P.hp/P.mx*100)+'%';hpE.textContent=Math.max(0,Math.round(P.hp));
    {const E=E0(),a=act(),tg2=nearest();
      if(a.length){const f=tg2||a[0];ebE.style.width=Math.max(0,f.hp/f.mx*100)+'%';enE.textContent=f.d.n+(a.length>1?`  (+${a.length-1})`:'');ecE.textContent=(idx+1)+'/6'}
      else{const f=E.foes[0];ebE.style.width='100%';enE.textContent=f.boss?'안쪽에 구역 짱이 있다':'앞에 누가 서 있다';ecE.textContent=(idx+1)+'/6'}}
    prE.textContent=`🏚️ 황소파 구역 ${Math.max(0,Math.min(100,Math.round((START_Z-P.z)/(START_Z-BOSSZ)*100)))}% 진격`;
    if(cbCount>=2&&cbT>0){cbE.textContent=cbCount+' 콤보!';cbE.style.opacity=1}else cbE.style.opacity=0;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[지역의 왕 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__kingDbg={me,cam,P,foes,gates,encs,act,get cur(){return nearest()||E0().foes[0]},get idx(){return idx},get state(){return state},step,finish:a=>finish(a),keys};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#3a1018"/><stop offset=".65" stop-color="#0c0408"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#100609"/><polygon points="0,600 800,600 560,330 240,330" fill="#0e0608"/><polygon points="0,0 240,190 240,330 0,600" fill="#1c0c12"/><polygon points="800,0 560,190 560,330 800,600" fill="#1c0c12"/><rect x="240" y="190" width="320" height="140" fill="#100609"/>
<g stroke="#5a2a38" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g stroke="#3a1a22" stroke-width="2" opacity=".8"><line x1="20" y1="60" x2="220" y2="170"/><line x1="10" y1="120" x2="230" y2="240"/><line x1="10" y1="190" x2="235" y2="310"/><line x1="780" y1="60" x2="580" y2="170"/><line x1="790" y1="120" x2="570" y2="240"/><line x1="790" y1="190" x2="565" y2="310"/></g>
<g transform="rotate(-5 650 90)" filter="url(#igl)"><text x="650" y="100" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="64" fill="#ff3a3a" stroke="#ff7a3a" stroke-width="2" letter-spacing="4">BULL</text></g>
<g filter="url(#igl)" transform="rotate(7 110 380)" opacity=".85"><text x="110" y="390" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="46" fill="#ffd23a">TURF</text></g>
<g stroke="#8a8a9a" stroke-width="3" fill="none"><rect x="300" y="200" width="200" height="130"/><line x1="340" y1="200" x2="340" y2="330"/><line x1="380" y1="200" x2="380" y2="330"/><line x1="420" y1="200" x2="420" y2="330"/><line x1="460" y1="200" x2="460" y2="330"/></g>
<polygon points="330,0 470,0 560,540 240,540" fill="#ffb84a" opacity=".07"/><circle cx="400" cy="20" r="60" fill="#ffb84a" opacity=".25" filter="url(#igs)"/>
<polygon points="380,260 420,260 440,300 360,300" fill="#ffd23a" opacity=".8" filter="url(#igl)"/><rect x="368" y="300" width="64" height="8" fill="#c89a20"/>
<ellipse cx="400" cy="500" rx="150" ry="26" fill="none" stroke="#ff3a3a" stroke-width="3" opacity=".6" filter="url(#igl)"/>
<g fill="#07050c" stroke="#2a1018" stroke-width="2"><path d="M130,500 q-8,-90 40,-92 q48,2 40,92z"/><path d="M590,505 q-8,-100 46,-102 q52,2 46,102z"/><path d="M270,420 q-5,-50 28,-52 q33,2 28,52z"/><path d="M490,420 q-5,-50 28,-52 q33,2 28,52z"/></g><g fill="#ff3a3a" filter="url(#igl)"><ellipse cx="150" cy="440" rx="4.5" ry="2.4"/><ellipse cx="170" cy="440" rx="4.5" ry="2.4"/><ellipse cx="612" cy="435" rx="4.5" ry="2.4"/><ellipse cx="632" cy="435" rx="4.5" ry="2.4"/><ellipse cx="272" cy="394" rx="4.5" ry="2.4"/><ellipse cx="292" cy="394" rx="4.5" ry="2.4"/><ellipse cx="494" cy="394" rx="4.5" ry="2.4"/><ellipse cx="514" cy="394" rx="4.5" ry="2.4"/></g><g fill="#1a1018" stroke="#3a2028" stroke-width="2"><rect x="80" y="520" width="40" height="50" rx="4"/><rect x="700" y="515" width="44" height="56" rx="4"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ff5a3a;--b:#ffd23a"><div class="ihd"><span class="tag">TURF WAR</span><h2>👑 지역의 왕 게임</h2></div><p class="lead">황소파 골목을 따라 쳐들어가 보스 <b>"황소"</b>를 쓰러뜨려라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>클릭</b> 또는 <b>K</b> 로 때리기</span></li><li><i>2</i><span>불량배 3대 · 중간보스 5대 · 보스 10대</span></li><li class="w"><i>!</i><span>바닥에 <b>빨간 표시</b>가 뜨면 맞기 전에 비켜라</span></li></ul></div>`,'▶ 쳐들어가기',()=>{state='play';say('📍 골목 안쪽으로 쳐들어가자!',2.2)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_king={title:'지역의 왕 게임',run};
})();
