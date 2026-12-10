/* ===== ☕ 바리스타 게임 — 생두 로스팅 온도 균형 잡기 (직업별 미니게임 · 바리스타 3→4단계) =====
 * 3D 게임. 바리스타는 인생 마을에서 고른 캐릭터 그대로.
 * 최고급 스페셜티 원두를 로스팅하는 로스터리. 생두 바구니 5개가 뜨거운 열판 위에서 동시에 볶이고 있다.
 * 원두마다 원하는 배전도(약배전~강배전)가 다르다. 목표 색깔 구간에 딱 맞았을 때 바구니를 냉각 트레이로 옮겨 담아야 한다.
 * 조작: W A S D 이동. 바구니에 닿으면 자동으로 들고, 냉각 트레이에 닿으면 내려놓는다. (자기 열판에 다시 닿으면 되돌려 놓는다)
 *   ▸ 바구니 위 막대: 지금 원두 색(볶인 정도)과 목표 구간. 너무 일찍 꺼내면 풋내, 너무 늦으면 탄다.
 *   ▸ 들고 가는 동안에도 남은 열로 조금씩 더 볶인다(열기 노출 vs 냉각 이동!). 열풍 세기는 파도치듯 달라진다.
 *   ▸ 1차 크랙(톡톡)은 약배전 무렵, 2차 크랙(타닥)은 강배전 무렵에 들린다.
 *   ▸ 너무 오래 두면 탄 연기(재)가 뿜어져 나와 옆 바구니까지 더 빨리 볶아 망친다. 탄 바구니는 재 통에 버려라.
 * 10개를 모두 처리하면 끝(처음 4개로 시작해 새 바구니가 엇갈려 올라온다). 망친 원두가 5개가 되면 실패. 시간 제한 없음.
 * 점수: 성공 800 + 목표 구간에 넣은 바구니 ×100 + 정중앙(완벽) ×60 + (하나도 안 망쳤으면) 300. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1750],['A',1400],['B',1050],['C',0]];
const BEANS=[
 {n:'에티오피아 예가체프',roast:'약배전',lo:36,hi:46},{n:'파나마 게이샤',roast:'약배전',lo:36,hi:46},
 {n:'케냐 AA',roast:'중약배전',lo:48,hi:57},{n:'르완다 부르봉',roast:'중약배전',lo:48,hi:57},
 {n:'콜롬비아 수프리모',roast:'중배전',lo:59,hi:68},{n:'코스타리카 따라수',roast:'중배전',lo:59,hi:68},
 {n:'브라질 산토스',roast:'중강배전',lo:70,hi:79},{n:'과테말라 안티구아',roast:'중강배전',lo:70,hi:79},
 {n:'수마트라 만델링',roast:'강배전',lo:81,hi:90},{n:'인도네시아 토라자',roast:'강배전',lo:81,hi:90}];
const TOTAL=BEANS.length,RUIN_MAX=5;
const BURN=96,BASE=1.0;
const BX_=13,ZN=-10.5,ZS=11;
const STOPS=[[0,0x86a64e],[22,0xb8c05a],[34,0xd8b860],[46,0xb27a3e],[60,0x86502a],[74,0x58301a],[88,0x331a0e],[100,0x120804]];
const beanColor=(R)=>{R=Math.max(0,Math.min(100,R));for(let i=1;i<STOPS.length;i++){if(R<=STOPS[i][0]){const a=STOPS[i-1],b=STOPS[i],t=(R-a[0])/(b[0]-a[0]);return new THREE.Color(a[1]).lerp(new THREE.Color(b[1]),t)}}return new THREE.Color(STOPS[STOPS.length-1][1])};
const CSS=`#mgBar{position:absolute;inset:0;background:#1a0e08;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgBar canvas{display:block;width:100%;height:100%}
#mgBar .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgBar .row{display:flex;justify-content:space-between;font-size:20px}
#mgBar .hold{font-size:16px;opacity:.95;margin-top:2px}
#mgBar .msg{position:absolute;left:0;right:0;top:20%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgBar .msg.on{opacity:1}
#mgBar .pop{position:absolute;pointer-events:none;font-size:20px;font-weight:700;text-shadow:0 2px 4px #000;animation:bpop 1.3s ease-out forwards;transform:translate(-50%,-50%);white-space:nowrap}
@keyframes bpop{from{opacity:1;margin-top:0}to{opacity:0;margin-top:-50px}}
#mgBar .ov{position:absolute;inset:0;background:rgba(26,12,6,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgBar .ov h2{margin:0;font-size:32px;color:#ffd09a}
#mgBar .ov{--a:#ffc080;--b:#ff8a3a}
#mgBar .ov{overflow-x:hidden;overflow-y:auto}
#mgBar .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgBar .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgBar .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgBar .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgBar .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgBar .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgBar .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgBar .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgBar .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgBar .ic ul.rl li.w{border-left-color:var(--b)}
#mgBar .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgBar .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgBar .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgBar .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgBar .ihd{gap:8px;margin-bottom:4px}
#mgBar .ic h2{font-size:52px}
#mgBar .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgBar .ic ul.rl{gap:14px}
#mgBar .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgBar .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgBar .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgBar .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgBar .ov{padding:20px 16px 44px}#mgBar .ic{gap:10px;padding:26px 22px 22px}#mgBar .ic h2{font-size:34px}#mgBar .ic p.lead{font-size:18px;line-height:1.4}#mgBar .ic ul.rl{gap:6px}#mgBar .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgBar .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgBar .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgBar .ic h2{font-size:36px}#mgBar .ic ul.rl li{font-size:16px}}
#mgBar .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgBar .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgBar .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgBar .ov b{font-weight:800;color:#fff3b0}
#mgBar .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgBar .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgBar .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgBar .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgBar .ov .keys{font-size:15px;color:#ffe6c8}
#mgBar .ov table{border-collapse:collapse;font-size:14px;margin:2px 0}
#mgBar .ov td{padding:2px 10px;text-align:left}
#mgBar button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffb878;color:#2a1204;cursor:pointer}
#mgBar .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgBar .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
@media (pointer:coarse){#mgBar .stick{display:block}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry||rx);return t}
const woodTex=()=>canvasTex(256,256,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=['#8a5a36','#946238','#7e5030','#a06c40'][i%4];g.fillRect(0,i*32,w,32);for(let k=0;k<22;k++){g.fillStyle=`rgba(60,30,10,${Math.random()*.18})`;g.fillRect(Math.random()*w,i*32+Math.random()*30,20+Math.random()*60,1)}g.fillStyle='rgba(30,14,4,.55)';g.fillRect(0,i*32,w,2);g.fillRect((i*83)%w,i*32,2,32)}},5,4);
const brickTex=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#9a5a42';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let k=0;k<5;k++){g.fillStyle=`hsl(${12+Math.random()*10},${38+Math.random()*12}%,${34+Math.random()*10}%)`;g.fillRect(k*52-(r%2?26:0)+2,r*16+2,48,12)}},7,1);
const rugTex=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6a2a22';g.fillRect(0,0,w,h);g.strokeStyle='#e8c890';g.lineWidth=6;g.strokeRect(14,14,w-28,h-28);g.strokeStyle='#c89a5a';g.lineWidth=3;g.strokeRect(30,30,w-60,h-60);for(let i=0;i<6;i++){g.fillStyle=i%2?'#e8c890':'#3a6a5a';g.beginPath();g.moveTo(w/2,50+i*26);g.lineTo(w/2+34,76+i*26);g.lineTo(w/2,102+i*26);g.lineTo(w/2-34,76+i*26);g.closePath();if(i<4)g.fill()}});
const trayTex=()=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#a8b4bc';g.fillRect(0,0,w,h);g.fillStyle='#5a6670';for(let y=8;y<h;y+=16)for(let x=((y/16)%2)*8+8;x<w;x+=16){g.beginPath();g.arc(x,y,3.2,0,7);g.fill()}});
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
function labelTex(l1,l2){return canvasTex(256,76,(g,w,h)=>{g.fillStyle='rgba(30,14,6,.88)';g.beginPath();g.roundRect?g.roundRect(4,4,w-8,h-8,16):g.rect(4,4,w-8,h-8);g.fill();g.strokeStyle='#e8c890';g.lineWidth=3;g.stroke();g.textAlign='center';g.fillStyle='#ffe6c8';g.font="700 21px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText(l1,w/2,32);g.fillStyle='#ffb878';g.font="700 19px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText(l2,w/2,58)})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgBarCss')){const s=document.createElement('style');s.id='mgBarCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgBar';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);const cvs=renderer.domElement;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x24130a);scene.fog=new THREE.Fog(0x24130a,20,46);
  const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xffd8a8,0x4a2814,.78));
  const sunL=new THREE.DirectionalLight(0xffe0b0,.45);sunL.position.set(-8,16,6);sunL.castShadow=true;sunL.shadow.mapSize.set(1024,1024);const sc=sunL.shadow.camera;sc.left=-18;sc.right=18;sc.top=14;sc.bottom=-14;sc.near=1;sc.far=44;scene.add(sunL);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);if(sh!==false){m.castShadow=m.receiveShadow=true}(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||16),mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const tex=softTex();

  /* ---- 예쁜 로스터리: 나무 바닥 · 붉은 벽돌 벽 · 아치 창문 · 러그 ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(BX_*2+6,ZS-ZN+8),new THREE.MeshLambertMaterial({map:woodTex()}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(ZS+ZN)/2);floor.receiveShadow=true;scene.add(floor);
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(10,7),new THREE.MeshLambertMaterial({map:rugTex()}));rug.rotation.x=-Math.PI/2;rug.position.set(0,.02,5);scene.add(rug);
  const wallM=new THREE.MeshLambertMaterial({map:brickTex()});
  BX(BX_*2+6,8,1,wallM,0,4,ZN-3.5,null,false);BX(1,8,ZS-ZN+8,wallM,-BX_-2.5,4,(ZS+ZN)/2,null,false);BX(1,8,ZS-ZN+8,wallM,BX_+2.5,4,(ZS+ZN)/2,null,false);
  // 뒷벽 아치 창문(해질녘 하늘) · 창틀
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(30,6),new THREE.MeshBasicMaterial({map:canvasTex(128,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a3a6a');gr.addColorStop(.5,'#e88a5a');gr.addColorStop(1,'#ffd08a');g.fillStyle=gr;g.fillRect(0,0,w,h)},1,1)}));sky.position.set(0,5.2,ZN-2.95);scene.add(sky);
  for(const x of[-10.5,-3.5,3.5,10.5]){const w=new THREE.Mesh(new THREE.CircleGeometry(2,18,0,Math.PI),new THREE.MeshBasicMaterial({color:0x24130a}));w.position.set(x,3,ZN-2.9);scene.add(w);BX(4,3,.2,M(0x24130a),x,1.5,ZN-2.95,null,false);const gl=new THREE.Mesh(new THREE.CircleGeometry(1.8,18,0,Math.PI),new THREE.MeshBasicMaterial({map:sky.material.map}));gl.position.set(x,3,ZN-2.88);scene.add(gl);const gb=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3),new THREE.MeshBasicMaterial({map:sky.material.map}));gb.position.set(x,1.5,ZN-2.88);scene.add(gb);BX(.12,3+1.8,.15,M(0x5a3a1e),x,2.4,ZN-2.8,null,false);BX(3.8,.14,.15,M(0x5a3a1e),x,1.8,ZN-2.8,null,false)}
  // 선반 + 병 + 커피 봉투 (왼쪽 벽)
  for(let r=0;r<3;r++){BX(.5,.12,9,M(0x6a4426),-BX_-1.8,1.4+r*1.3,-1,null);for(let i=0;i<8;i++){const jr=CY(.2,.2,.5,M([0xc8a878,0xd8b888,0xb89868][i%3],{emissive:0x180c04}),-BX_-1.8,1.7+r*1.3,-4.6+i*1.1,null,10);const lid=CY(.21,.21,.08,M(0x3a2a1a),-BX_-1.8,2+r*1.3,-4.6+i*1.1,null,10)}}
  // 오른쪽 벽: 칠판 메뉴 + 에스프레소 카운터
  const chalk=new THREE.Mesh(new THREE.PlaneGeometry(5,3),new THREE.MeshBasicMaterial({map:canvasTex(300,180,(g,w,h)=>{g.fillStyle='#22302a';g.fillRect(0,0,w,h);g.strokeStyle='#8a5a2e';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#f4ecd8';g.textAlign='center';g.font="700 26px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText('오늘의 로스팅',w/2,42);g.font="19px 'Do Hyeon','Noto Sans KR',sans-serif";g.textAlign='left';BEANS.forEach((b,i)=>g.fillText(b.roast+' · '+b.n.split(' ')[0],34,76+i*24))})}));chalk.rotation.y=-Math.PI/2;chalk.position.set(BX_+1.95,3.6,-3);scene.add(chalk);
  BX(2,1.1,8,M(0x4a2e18),BX_+1.2,.55,5.5);BX(2.1,.14,8.2,M(0xd8c8a8),BX_+1.2,1.15,5.5);const esp=BX(1.2,1,1.8,M(0xc8ccd0),BX_+1.2,1.7,3);BX(.5,.4,.5,M(0x2a2a30),BX_+1.2,2.4,3);
  // 천장 조명(에디슨 전구) + 화분 + 생두 자루
  const bulbs=[];for(let i=0;i<7;i++){const x=-11+i*3.7,z=-6+(i%3)*5;const wire=CY(.02,.02,3,M(0x1a1a1a),x,6.5,z,null,4);const b=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xffd890}));b.position.set(x,5,z);scene.add(b);const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xffc060,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.7}));hl.scale.set(3.2,3.2,1);hl.position.set(x,5,z);scene.add(hl);bulbs.push({b,hl,ph:Math.random()*6})}
  for(const [x,z] of[[-12,9],[12,10],[-12,-9],[12,-9.4]]){CY(.6,.45,.9,M(0xb06a3a),x,.45,z,null,12);for(let k=0;k<8;k++){const lf=new THREE.Mesh(new THREE.SphereGeometry(.38,6,5),M(0x4a9a4a,{emissive:0x0a2a0a}));lf.scale.set(1,.5,.5);lf.position.set(x+Math.cos(k)*.4,1.1+(k%3)*.35,z+Math.sin(k)*.4);lf.rotation.set(0,k,.6);scene.add(lf)}}
  for(let i=0;i<5;i++){const x=-10.2+(i%3)*1.3,z=-8.8+Math.floor(i/3)*1.2;const sk=CY(.55,.62,1.2,M(0xc8a46a),x,.6,z,null,10);CY(.3,.55,.35,M(0xb8945a),x,1.35,z,null,10);const lb=new THREE.Mesh(new THREE.PlaneGeometry(.55,.4),new THREE.MeshBasicMaterial({color:0x8a2a1a}));lb.position.set(x,.7,z+.6);scene.add(lb)}

  /* ---- 대형 로스터기: 구리 드럼 + 호퍼 + 굴뚝 + 열풍 파이프 ---- */
  const rost=new THREE.Group();rost.position.set(0,0,-8.2);scene.add(rost);
  BX(9.4,.4,3.6,M(0x3a2a22),0,.2,0,rost);BX(7.2,2.6,2.8,M(0x2a2a30),0,1.7,-.2,rost);
  const copper=new THREE.MeshLambertMaterial({color:0xc2763a,emissive:0x2a1004});
  const drum=CY(2.2,2.2,6.4,copper,0,3.6,.6,rost,28);drum.rotation.z=Math.PI/2;
  for(const x of[-3.2,3.2]){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.22,.1,8,28),M(0x5a3a1e));ring.position.set(x,3.6,.6);ring.rotation.y=Math.PI/2;rost.add(ring)}
  const win=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),new THREE.MeshBasicMaterial({color:0xff6a1a}));win.position.set(0,3.6,2.85);rost.add(win);const winGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xff7a2a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.9}));winGlow.scale.set(6.5,6.5,1);winGlow.position.set(0,3.6,3.1);rost.add(winGlow);
  const hopper=new THREE.Mesh(new THREE.ConeGeometry(1.5,2,4,1,true),new THREE.MeshLambertMaterial({color:0x8a8a92,side:THREE.DoubleSide}));hopper.rotation.x=Math.PI;hopper.rotation.y=Math.PI/4;hopper.position.set(-2.4,6.6,.6);rost.add(hopper);
  CY(.5,.5,3.4,M(0x4a4a52),2.8,6.6,-.6,rost);const chimTop=CY(.7,.5,.5,M(0x3a3a42),2.8,8.4,-.6,rost);
  const gaugeFace=new THREE.Mesh(new THREE.CircleGeometry(.5,16),new THREE.MeshBasicMaterial({color:0xf4ecd8}));gaugeFace.position.set(-3.4,2.8,2.9);rost.add(gaugeFace);const needle=BX(.04,.4,.04,M(0xc02a1a),-3.4,2.9,2.95,rost,false);
  const rostLight=new THREE.PointLight(0xff7a2a,1.5,22,1.5);rostLight.position.set(0,3.6,-3.4);scene.add(rostLight);
  const rsmoke=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xdad2c8,transparent:true,depthWrite:false,opacity:.3}));scene.add(s);rsmoke.push({s,ph:i/10})}

  /* ---- 열판(5개) · 냉각 트레이 · 재 통 ---- */
  const SPOS=[[-7.5,-5.4],[-2.5,-5.4],[2.5,-5.4],[7.5,-5.4],[-11,-2],[-11,2],[-11,6],[11,-2],[11,2],[11,6]];   // 위 4 · 왼쪽 3 · 오른쪽 3: 서로 멀찍이
  const stations=SPOS.map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    BX(2.5,.5,2.5,M(0x3a2a24),0,.25,0,g);const plate=new THREE.Mesh(new THREE.BoxGeometry(2.3,.1,2.3),new THREE.MeshBasicMaterial({color:0xff6a1a}));plate.position.y=.55;g.add(plate);
    const zone=new THREE.Mesh(new THREE.RingGeometry(1.9,2.2,32),new THREE.MeshBasicMaterial({color:0xff7a2a,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));zone.rotation.x=-Math.PI/2;zone.position.y=.06;g.add(zone);
    if(i<4){const pipe=CY(.18,.18,1.2,M(0xb86a34),x,.3,-6.9,null,10);pipe.rotation.x=Math.PI/2}
    return{i,x,z,g,plate,zone}});
  const TRAY={x:0,z:6.2};
  const tray=new THREE.Group();tray.position.set(TRAY.x,0,TRAY.z);scene.add(tray);
  CY(.5,.9,.7,M(0x4a4a52),0,.35,0,tray);const trayDisc=CY(2.6,2.6,.2,new THREE.MeshLambertMaterial({map:trayTex()}),0,.8,0,tray,32);CY(2.7,2.7,.12,M(0x7a8690),0,.72,0,tray,32);
  const arm=BX(5,.1,.3,M(0x9aa6ae),0,1,0,tray,false);const armHub=CY(.25,.25,.3,M(0x5a6670),0,1,0,tray,10);
  const coolRing=new THREE.Mesh(new THREE.RingGeometry(3.1,3.45,40),new THREE.MeshBasicMaterial({color:0x7ad8ff,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));coolRing.rotation.x=-Math.PI/2;coolRing.position.y=.06;tray.add(coolRing);
  const wind=[];for(let i=0;i<12;i++){const w=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0xbfeaff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.5}));scene.add(w);wind.push({w,a:i/12*6.28,ph:i/12})}
  const coolLight=new THREE.PointLight(0x7ac8ff,.8,10);coolLight.position.set(TRAY.x,2.4,TRAY.z);scene.add(coolLight);
  const traySlots=[];for(let i=0;i<TOTAL;i++){const a=i/TOTAL*6.283-1.2;traySlots.push({x:TRAY.x+Math.cos(a)*1.95,z:TRAY.z+Math.sin(a)*1.95,used:false})}
  const BIN={x:6.8,z:9.2};
  const bin=new THREE.Group();bin.position.set(BIN.x,0,BIN.z);scene.add(bin);CY(.95,.8,1.3,M(0x2a2a30),0,.65,0,bin);CY(1,1,.1,M(0x1a1a1e),0,1.32,0,bin);const binRing=new THREE.Mesh(new THREE.RingGeometry(1.7,1.95,28),new THREE.MeshBasicMaterial({color:0x8a8a92,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));binRing.rotation.x=-Math.PI/2;binRing.position.y=.06;bin.add(binRing);
  const binSign=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex('재 통','탄 원두 버리기'),transparent:true,depthWrite:false}));binSign.scale.set(3.1,.92,1);binSign.position.set(BIN.x,2.9,BIN.z);scene.add(binSign);
  const traySign=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex('냉각 트레이','목표에 맞으면 여기로'),transparent:true,depthWrite:false}));traySign.scale.set(3.6,1.06,1);traySign.position.set(TRAY.x,3.3,TRAY.z+.6);scene.add(traySign);

  /* ---- 사람(주인공) ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=()=>{const g=new THREE.Group();BX(.7,1.1,.4,M(0x6a3a22),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})})||stub();
  scene.add(me.g);me.g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 원두 바구니 5개 ---- */
  const order=shuffle(BEANS.map((b,i)=>i));const starts=shuffle([0,0,0,12,22,32,42,52,62,72]);
  const baskets=stations.map((st,k)=>{const def=BEANS[order[k]];const g=new THREE.Group();scene.add(g);
    const bowl=CY(.95,.7,.55,M(0xb8884a),0,.28,0,g,14);const bowlIn=CY(.82,.82,.04,M(0x4a3018),0,.56,0,g,14);
    const pile=new THREE.Mesh(new THREE.SphereGeometry(.82,14,8,0,Math.PI*2,0,Math.PI*.5),new THREE.MeshLambertMaterial({color:0x86a64e,emissive:0x100c04}));pile.position.y=.55;pile.scale.y=.55;g.add(pile);
    const dots=[];for(let j=0;j<14;j++){const d=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),new THREE.MeshLambertMaterial({color:0x86a64e}));const a=j*2.4,r=Math.sqrt(j/14)*.62;d.position.set(Math.cos(a)*r,.78-r*.25,Math.sin(a)*r);d.scale.set(1.2,.8,.9);g.add(d);dots.push(d)}
    const cg=document.createElement('canvas');cg.width=300;cg.height=70;const gx=cg.getContext('2d');const gt=new THREE.CanvasTexture(cg);
    const gauge=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false}));gauge.scale.set(4.5,1.05,1);scene.add(gauge);
    const lab=new THREE.Sprite(new THREE.SpriteMaterial({map:labelTex(def.n.length>9?def.n:def.n,def.roast+' 목표'),transparent:true,depthWrite:false}));lab.scale.set(3.4,1,1);scene.add(lab);
    const smoke=[];for(let j=0;j<8;j++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:0x2a2420,transparent:true,depthWrite:false,opacity:0}));scene.add(s);smoke.push({s,ph:j/8})}
    return{def,st,g,pile,dots,gx,gt,gauge,lab,smoke,R:0,heat:R(.92,1.14),startAt:starts[k],state:starts[k]>0?'wait':'heat',drop:0,burnt:false,cd:0,res:null,crack1:false,crack2:false,popT:0,ph:Math.random()*6}});
  const placeAt=(b,x,y,z)=>{b.g.position.set(x,y,z)};
  function drawGauge(b){const g=b.gx,w=300,h=70;g.clearRect(0,0,w,h);g.fillStyle='rgba(30,14,6,.86)';g.beginPath();g.roundRect?g.roundRect(2,6,w-4,h-12,14):g.rect(2,6,w-4,h-12);g.fill();
    const x0=16,x1=w-16,bw=x1-x0;const grad=g.createLinearGradient(x0,0,x1,0);STOPS.forEach(s=>grad.addColorStop(s[0]/100,'#'+s[1].toString(16).padStart(6,'0')));g.fillStyle=grad;g.fillRect(x0,26,bw,22);
    const lo=x0+bw*b.def.lo/100,hi=x0+bw*b.def.hi/100,mid=(lo+hi)/2,pw=(hi-lo)*.4;
    g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(lo,22,hi-lo,30);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(lo,22,hi-lo,30);g.strokeStyle='#ffe070';g.lineWidth=2;g.strokeRect(mid-pw/2,24,pw,26);
    const bx=x0+bw*Math.min(100,b.R)/100;   // 지금 볶인 정도: 진한 갈색 굵은 선(가장자리에 연한 테두리로 어두운 곳에서도 보인다)
    g.fillStyle='#f4e8d0';g.fillRect(bx-6,16,12,40);g.beginPath();g.moveTo(bx,17);g.lineTo(bx-13,3);g.lineTo(bx+13,3);g.closePath();g.fill();
    g.fillStyle='#3a1a08';g.fillRect(bx-3.5,18,7,36);g.beginPath();g.moveTo(bx,14);g.lineTo(bx-9,6);g.lineTo(bx+9,6);g.closePath();g.fill();
    const bu=x0+bw*BURN/100;g.strokeStyle='#ff4a2a';g.lineWidth=3;g.beginPath();g.moveTo(bu,20);g.lineTo(bu,54);g.stroke();
    b.gt.needsUpdate=true}
  /* ---- 입력 · 화면 ---- */
  const P={x:0,z:8,yaw:Math.PI,ft:0,held:null,pickCd:0,ruined:0,perfect:0,good:0,done:0};
  const keys={};let joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';wrap.appendChild(stick);let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="rn"></b><b class="dn"></b></div><div class="hold"></div>';wrap.appendChild(hud);
  const rnE=hud.querySelector('.rn'),dnE=hud.querySelector('.dn'),holdE=hud.querySelector('.hold');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  const v3=new THREE.Vector3();
  const pop=(t,x,y,z,col)=>{const r=cvs.getBoundingClientRect();v3.set(x,y,z).project(cam);const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.color=col||'#fff';e.style.left=((v3.x+1)/2*r.width)+'px';e.style.top=((1-v3.y)/2*r.height)+'px';wrap.appendChild(e);setTimeout(()=>e.remove(),1350)};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let pt=0,state='ready',clock=0,end=null,raf=0,last=performance.now(),cleaned=false,shake=0;
  cam.position.set(0,13,P.z+7);
  /* 소리: 1차·2차 크랙 */
  let AC=null;function crackSnd(deep){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(deep?240:520+Math.random()*200,t);o.frequency.exponentialRampToValueAtTime(90,t+.05);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.08)}catch(e){}}
  function chime(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;for(const [m,v,d] of[[1,.2,1.4],[2.01,.08,1]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}}catch(e){}}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  const sparks=[];for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),new THREE.MeshBasicMaterial({color:0xffd070}));m.visible=false;scene.add(m);sparks.push({m,vx:0,vy:0,vz:0,t:0})}
  let spI=0;const spark=(x,y,z,n,col)=>{for(let i=0;i<n;i++){const s=sparks[spI++%sparks.length];s.m.visible=true;s.m.material.color.setHex(col||0xffd070);s.m.position.set(x,y,z);const a=Math.random()*6.28,v=R(1,3.5);s.vx=Math.cos(a)*v;s.vz=Math.sin(a)*v;s.vy=R(2,5);s.t=.5}};
  function finish(ok){
    if(end)return;state='over';
    const sc=ok?Math.round(800+P.good*50+P.perfect*30+(P.ruined===0?300:0)):Math.round(100+P.good*70);
    const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:ok,good:P.good,perfect:P.perfect,ruined:P.ruined}};
    const rows=baskets.slice().sort((a,b)=>a.def.lo-b.def.lo).map(b=>`<tr><td>${b.def.n.split(' ')[0]} (${b.def.roast})</td><td>${b.res==='perfect'?'✨ 완벽':b.res==='good'?'☕ 좋음':b.res==='raw'?'🌱 풋내':b.res==='over'?'🔥 과배전':b.res==='burnt'?'💨 탔다':'-'}</td></tr>`).join('');
    setTimeout(()=>overlay(`<h2>${ok?'☕ 오늘의 로스팅 완성':'💨 원두를 망쳤다'}</h2><p>${ok?'열 바구니의 원두가 각자 알맞은 배전도로 볶였다. 로스터리에 고소한 향이 가득하다.':'망친 원두가 너무 많아 오늘 로스팅은 접어야 한다…'}</p><table>${rows}</table><p class="keys">등급 <b style="font-size:34px;color:#ffd09a">${g}</b> · ${sc}점<br>목표 구간 ${P.good}/${TOTAL} · 완벽 ${P.perfect} · 망친 원두 ${P.ruined}</p>`,'▶ 결과 받기',done),ok?1200:600)}
  function setHeld(b){P.held=b;holdE.textContent=b?`${b.def.n.split(' ')[0]} 바구니를 들고 있다 — 냉각 트레이로!`:'빈손 — 바구니에 닿으면 든다'}
  setHeld(null);
  function resolveBasket(b,res,where){
    b.res=res;b.state=(res==='perfect'||res==='good')?'cooled':'ruined';P.done++;
    if(res==='perfect'){P.perfect++;P.good++;say('✨ 완벽한 로스팅!',1.6);pop('✨ 완벽!',TRAY.x,3.4,TRAY.z,'#ffe070');chime(880)}
    else if(res==='good'){P.good++;say('☕ 좋은 로스팅',1.4);pop('☕ 좋아요',TRAY.x,3.4,TRAY.z,'#9aff9a');chime(660)}
    else{P.ruined++;const m={raw:'🌱 설익어 풋내가 난다',over:'🔥 너무 볶았다',burnt:'💨 탄 원두를 버렸다'}[res];say(m,1.8);pop(m,where.x,3.4,where.z,'#ff8a6a');shake=.3;spark(where.x,1.4,where.z,8,0x333333)}
    if(P.ruined>=RUIN_MAX){state='over';finish(false);return}
    if(P.done>=TOTAL){state='over';finish(true)}
  }
  function deliverTray(b){
    const R_=b.R,lo=b.def.lo,hi=b.def.hi,mid=(lo+hi)/2,pw=(hi-lo)*.2;
    let res;if(R_<lo)res='raw';else if(R_>hi)res='over';else res=Math.abs(R_-mid)<=pw?'perfect':'good';
    const slot=traySlots.find(s=>!s.used)||traySlots[0];slot.used=true;placeAt(b,slot.x,.95,slot.z);b.g.scale.setScalar(.5);b.slotRef=slot;setHeld(null);P.pickCd=.5;b.state='cooled';
    resolveBasket(b,res,{x:TRAY.x,z:TRAY.z})}
  function discard(b){setHeld(null);P.pickCd=.5;b.g.visible=false;b.gauge.visible=b.lab.visible=false;
    if(b.burnt){b.res='burnt';b.state='ruined';b.removed=true;P.done++;say('🗑️ 탄 원두를 치웠다 — 연기가 걷힌다',1.8);pop('🗑️',BIN.x,3,BIN.z,'#ccc');if(P.done>=TOTAL){state='over';finish(P.ruined<RUIN_MAX)}}
    else resolveBasket(b,'raw',{x:BIN.x,z:BIN.z})}

  function step(dt){
    clock+=dt;
    if(state==='play'){
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      const sp=5.9;P.x+=ix*sp*dt;P.z+=iz*sp*dt;
      if(L>.1){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*14)}
      P.x=Math.max(-BX_,Math.min(BX_,P.x));P.z=Math.max(ZN+2.2,Math.min(ZS,P.z));
      P.pickCd-=dt;
      for(const b of baskets){b.cd-=dt;if(b.state==='heat'&&!P.held&&P.pickCd<=0&&Math.hypot(P.x-b.st.x,P.z-b.st.z)<1.9){setHeld(b);b.state='carried';P.pickCd=.4;b.cd=.8}}
      if(P.held){const b=P.held;
        if(Math.hypot(P.x-TRAY.x,P.z-TRAY.z)<2.7&&P.pickCd<=0)deliverTray(b);
        else if(Math.hypot(P.x-BIN.x,P.z-BIN.z)<1.9&&P.pickCd<=0)discard(b);
        else if(b.cd<=0&&Math.hypot(P.x-b.st.x,P.z-b.st.z)<1.7&&P.pickCd<=0){b.state='heat';setHeld(null);P.pickCd=.5;b.cd=.5}}
      else if(P.pickCd<=0){for(const b of baskets){if(b.burnt&&b.state==='burnt'&&Math.hypot(P.x-b.st.x,P.z-b.st.z)<1.9){setHeld(b);b.state='carried';P.pickCd=.4}}}
    }
    /* 열풍 세기(파도) · 로스팅 진행 */
    if(state==='play'){pt+=dt;for(const b of baskets){if(b.state==='wait'&&pt>=b.startAt){b.state='heat';b.drop=1;b.g.visible=true;say('📦 새 생두가 열판에 올라왔다!',1.6);pop('📦 새 생두 도착',b.st.x,3.2,b.st.z,'#ffe6c8');spark(b.st.x,1,b.st.z,6,0xffd070)}}}
    const wave=1+.3*Math.sin(clock*.45)+.12*Math.sin(clock*1.3+1);
    if(state==='play'||state==='over'){
      for(const b of baskets){
        if(b.state==='cooled'||b.state==='ruined'||b.state==='wait'||b.removed)continue;
        let rate=BASE*b.heat*wave;
        if(b.state==='carried')rate*=.32;
        // 탄 연기가 옆 바구니를 더 빨리 볶는다
        for(const o of baskets){if(o!==b&&o.burnt&&!o.removed&&Math.hypot(o.g.position.x-b.g.position.x,o.g.position.z-b.g.position.z)<4.6)rate*=1.9}
        if(state==='play')b.R+=rate*dt*(b.burnt?0:1);
        // 크랙: 1차(36~48) 2차(76~90)
        b.popT-=dt;const inC1=b.R>36&&b.R<50,inC2=b.R>76&&b.R<92;
        if((inC1||inC2)&&b.popT<=0&&b.state!=='cooled'){b.popT=R(.12,.4);crackSnd(inC2);const px=b.g.position.x,pz=b.g.position.z;spark(px+R(-.5,.5),1.3,pz+R(-.5,.5),2,inC2?0x6a3a1a:0xffd070)}
        if(b.R>=BURN&&!b.burnt&&state==='play'){b.burnt=true;b.state=b.state==='carried'?'carried':'burnt';b.R=BURN;P.ruined++;say('💨 탔다! 탄 연기가 옆 바구니를 위협한다',2.4);shake=.5;pop('💨 탔다!',b.g.position.x,3.2,b.g.position.z,'#ff7a5a');b.res='burnt';
          if(P.ruined>=RUIN_MAX){state='over';finish(false)}}
      }
    }
    /* 바구니 모습: 색 · 위치 · 게이지 */
    const tmpC=new THREE.Color();
    baskets.forEach((b,i)=>{
      if(b.removed)return;
      if(b.state==='wait'){b.g.visible=false;b.gauge.visible=false;b.lab.visible=false;b.smoke.forEach(sm=>sm.s.visible=false);return}
      if(b.drop>0){b.drop=Math.max(0,b.drop-dt*1.6)}
      if(b.state==='heat'||b.state==='burnt'){placeAt(b,b.st.x,.62+b.drop*4,b.st.z)}
      else if(b.state==='carried'){placeAt(b,P.x,2.9+Math.sin(clock*5)*.05,P.z);b.g.scale.setScalar(.7)}
      if(b.state!=='cooled'&&b.state!=='ruined'&&b.state!=='carried')b.g.scale.setScalar(1);
      if(b.state==='heat'||b.state==='burnt')b.g.scale.setScalar(1);
      const c=beanColor(b.R);b.pile.material.color.copy(c);b.dots.forEach(d=>d.material.color.copy(c).offsetHSL(0,0,(Math.random()-.5)*.003));
      const gp=b.g.position;if(b.state==='cooled'||b.state==='ruined'){b.gauge.visible=false;b.lab.visible=false}
      else{b.gauge.position.set(b.st.x,3.5,b.st.z);b.lab.position.set(b.st.x,4.6,b.st.z);b.gauge.visible=true;b.lab.visible=true;
        b.dr=(b.dr||0)-dt;if(b.dr<=0){b.dr=.12;drawGauge(b)}}
      // 증기 · 탄 연기
      b.smoke.forEach(sm=>{const q=(clock*(b.burnt?.5:.3)+sm.ph)%1;const on=(b.state==='heat'||b.state==='burnt'||b.state==='carried')&&(b.burnt||b.R>30);sm.s.visible=on;if(on){const sx=b.g.position.x,sz=b.g.position.z;sm.s.position.set(sx+Math.sin(q*6+sm.ph*9)*(b.burnt?.9:.4),b.g.position.y+.8+q*(b.burnt?3.4:2.2),sz);sm.s.scale.setScalar((b.burnt?1.4:.8)+q*(b.burnt?3:1.6));sm.s.material.color.setHex(b.burnt?0x1a1612:0xe8dccc);sm.s.material.opacity=(b.burnt?.55:.22)*(1-q)}})});
    stations.forEach((st,i)=>{const b=baskets[i];const hot=b.state==='heat'||b.state==='burnt';if(b.state==='wait'){st.zone.material.opacity=.12;st.plate.material.color.setHex(0x4a2a14);return}st.plate.material.color.setHex(hot?0xff6a1a:0x8a3a14);st.zone.material.opacity=.3+.25*Math.sin(clock*3+i)+(hot?.25:0)});
    /* 장식 애니메이션 */
    needle.rotation.z=-1+Math.sin(clock*.6)*.6;winGlow.material.opacity=.7+.2*Math.sin(clock*3);rostLight.intensity=1.5*wave;
    arm.rotation.y=clock*1.6;coolRing.material.opacity=.4+.2*Math.sin(clock*2.4);
    wind.forEach(o=>{const q=(clock*.5+o.ph)%1,r=3.4-q*2.9,a=o.a+clock*.4;o.w.position.set(TRAY.x+Math.cos(a)*r,.9+q*1.1,TRAY.z+Math.sin(a)*r);o.w.scale.setScalar(.7+q*.5);o.w.material.opacity=.5*(1-q)});
    rsmoke.forEach(o=>{const q=(clock*.18+o.ph)%1;o.s.position.set(2.8+Math.sin(q*5+o.ph*9)*.5,9+q*5,-8.8);o.s.scale.setScalar(1.2+q*3);o.s.material.opacity=.3*(1-q)});
    bulbs.forEach(o=>{o.hl.material.opacity=.6+.15*Math.sin(clock*3+o.ph)});
    for(const s of sparks)if(s.t>0){s.t-=dt;s.vy-=10*dt;s.m.position.x+=s.vx*dt;s.m.position.y=Math.max(.05,s.m.position.y+s.vy*dt);s.m.position.z+=s.vz*dt;if(s.t<=0)s.m.visible=false}
    /* 주인공 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;
    const mv=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&!end.stats.win){me.g.rotation.x=-Math.PI/2;me.g.position.y=.3;pose(me,'idle',0)}
    else if(state==='over')pose(me,'cheers',clock);
    else if(mv&&state==='play'){P.ft+=dt;pose(me,'run',P.ft)}else pose(me,'idle',clock);
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.7;sy=(Math.random()-.5)*shake*.5}
    const kc=Math.min(1,dt*5);cam.position.x+=(P.x*.6+sx-cam.position.x)*kc;cam.position.z+=(Math.max(P.z-2,-2.5)+9.2-cam.position.z)*kc;cam.position.y=17.5+sy;cam.lookAt(cam.position.x,.3,cam.position.z-10.2);
    rnE.textContent=`☕ 망친 원두 ${P.ruined} / ${RUIN_MAX}`;dnE.textContent=`처리 ${P.done} / ${TOTAL}`;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[바리스타 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__barDbg={me,cam,P,baskets,stations,get state(){return state},step,deliverTray,discard,setHeld,keys,TRAY,BIN,BEANS};
  baskets.forEach(b=>drawGauge(b));
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#4a2a12"/><stop offset=".65" stop-color="#0e0804"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#160c06"/><polygon points="0,600 800,600 560,330 240,330" fill="#120a06"/><polygon points="0,0 240,190 240,330 0,600" fill="#22140a"/><polygon points="800,0 560,190 560,330 800,600" fill="#22140a"/><rect x="240" y="190" width="320" height="140" fill="#160c06"/>
<g stroke="#5a3a22" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g filter="url(#igl)"><circle cx="400" cy="290" r="118" fill="#2a1a10" stroke="#e8a050" stroke-width="5"/><circle cx="400" cy="290" r="90" fill="#7a3a12" opacity=".75"/></g><circle cx="400" cy="290" r="150" fill="#ff8a2a" opacity=".16" filter="url(#igs)"/>
<g fill="#c88a50" stroke="#5a3a1a" stroke-width="2"><ellipse cx="370" cy="270" rx="13" ry="8" transform="rotate(25 370 270)"/><ellipse cx="410" cy="300" rx="13" ry="8" transform="rotate(-30 410 300)"/><ellipse cx="385" cy="320" rx="13" ry="8" transform="rotate(60 385 320)"/><ellipse cx="428" cy="262" rx="13" ry="8" transform="rotate(10 428 262)"/></g><g stroke="#2a1a10" stroke-width="2.5"><line x1="360" y1="270" x2="380" y2="270"/><line x1="400" y1="300" x2="420" y2="300"/></g>
<rect x="372" y="150" width="56" height="36" fill="#3a2418" stroke="#e8a050" stroke-width="3"/><rect x="392" y="408" width="16" height="40" fill="#3a2418"/><polygon points="340,200 460,200 430,172 370,172" fill="#3a2418" stroke="#e8a050" stroke-width="2"/>
<g fill="#cfcfe0" opacity=".2" filter="url(#igs)"><ellipse cx="300" cy="170" rx="30" ry="60"/><ellipse cx="500" cy="160" rx="30" ry="60"/></g>
<g fill="#6a4a2a" stroke="#3a2a14" stroke-width="2"><path d="M70,540 q10,-60 60,-60 q50,0 60,60z"/><path d="M610,545 q10,-64 66,-64 q56,0 66,64z"/><path d="M230,560 q8,-40 40,-40 q32,0 40,40z"/></g>
<g stroke="#ffd070" stroke-width="2" fill="none" opacity=".8"><path d="M0,40 Q200,100 400,40 T800,40"/></g><g fill="#ffd070" filter="url(#igl)"><circle cx="60" cy="64" r="6"/><circle cx="160" cy="84" r="6"/><circle cx="260" cy="84" r="6"/><circle cx="360" cy="60" r="6"/><circle cx="460" cy="60" r="6"/><circle cx="560" cy="84" r="6"/><circle cx="660" cy="84" r="6"/><circle cx="750" cy="64" r="6"/></g>
<g fill="#f4e8d8" stroke="#8a6a4a" stroke-width="2"><path d="M60,430 h46 v26 q0,16 -23,16 q-23,0 -23,-16z"/><path d="M690,420 h46 v26 q0,16 -23,16 q-23,0 -23,-16z"/></g><g fill="#cfcfe0" opacity=".3"><path d="M80,420 q-8,-14 4,-24 q8,-10 0,-22" stroke="#cfcfe0" stroke-width="3" fill="none"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ffc080;--b:#ff8a3a"><div class="ihd"><span class="tag">SPECIALTY ROAST</span><h2>☕ 바리스타 게임</h2></div><p class="lead">볶이는 생두 바구니를 <b>알맞게 볶였을 때</b> 냉각 트레이로 옮겨라!</p><ul class="rl"><li><i>1</i><span>막대의 <b>흰 칸</b> = 목표 · <b>노란 칸</b> = 딱 맞음 · <b>빨간 선</b> = 타는 선</span></li><li><i>2</i><span>일찍 꺼내면 풋내, 늦으면 탄다. 탄 바구니는 <b>재 통</b>에 버린다</span></li><li><i>3</i><span><b>W A S D</b> 이동 · 닿으면 자동으로 집는다</span></li><li class="w"><i>!</i><span>망친 원두 5개면 실패</span></li></ul></div>`,'▶ 로스팅을 시작한다',()=>{state='play';say('☕ 막대가 목표 구간에 닿으면 냉각 트레이로!',3)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_barista={title:'바리스타 게임',run};
})();
