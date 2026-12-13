/* ===== 🔭 NASA 연구원 게임 — 중력 렌즈로 130억 광년 빛 모으기 (직업별 미니게임 · NASA 연구원 3→4단계) =====
 * 3D 우주 공간. 주인공은 인생 마을 캐릭터(생김새 그대로)가 우주복을 입고 '이동식 시공간 왜곡 렌즈' 안에 서 있다.
 * W A S D : 렌즈(=내 위치)를 움직인다. 렌즈의 중력이 별빛 광자 빔을 휘게 만든다 (빛이 렌즈 쪽으로 굽는다).
 * K : ① 빛이 센서 초점 링에 닿고 입사각이 맞으면(초록 ✓) 중력 렌즈 초점 고정 → 스펙트럼 25% 해독
 *     ② 유성체·난류가 다가올 땐 시공간 척력 파동(쳐내기). 쓰고 나면 코어 안정화 딜레이가 있다.
 * 시간 제한 없음. 5번 초점을 맞추면(단계 1→2→3) 130억 년 전 초기 은하가 선명하게 펼쳐진다.
 * 실수 = 유성체/난류에 맞음 + 초점이 안 맞는데 K + 코어 열화(왜곡 100%).
 * 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C. 점수 = 1000 + 실수가 적을수록 최대 +400 */
(function(){
const X0=-15,X1=15,Z0=-9,Z1=11,TOL=.42,LENS_G=1.7,LENS_E=1.0;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgNa{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgNa canvas.main{display:block;width:100%;height:100%}
#mgNa .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgNa .hud b{font-size:20px;white-space:nowrap}
#mgNa .hud .mid{text-align:center;font-size:17px}
#mgNa .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgNa .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgNa .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgNa .bar.f i{background:#7ed957}


#mgNa .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgNa .msg.on{opacity:1}
#mgNa .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgNa .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgNa .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgNa .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgNa .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgNa .ov b{font-weight:800;color:#fff3b0}
#mgNa .ov .keys{font-size:15px;color:#ffe9a8}
#mgNa .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgNa .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgNa .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgNa .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgNa .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgNa .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgNa .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgNa .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgNa .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgNa .ic ul.rl li.w{border-left-color:#ff5a48}
#mgNa .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgNa .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgNa .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgNa .ov{padding:20px 16px 44px}#mgNa .ic{gap:10px;padding:26px 22px 22px}#mgNa .ic h2{font-size:34px}#mgNa .ic p.lead{font-size:18px;line-height:1.4}#mgNa .ic ul.rl{gap:6px}#mgNa .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgNa .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgNa .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgNa .ic h2{font-size:36px}#mgNa .ic ul.rl li{font-size:16px}}
#mgNa .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgNa .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgNa .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgNa .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgNa .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgNa .bar{height:5px;margin-top:2px}#mgNa .hud b{font-size:16px}}
@media (pointer:coarse){#mgNa .stick{display:block}#mgNa .btn{display:flex}}







#mgNa canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgNa .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgNa .radio.on{opacity:1}
#mgNa .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgNa .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgNa .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgNa .radio{top:36px;font-size:11.5px}#mgNa canvas.map{top:34px;width:90px;height:58px}#mgNa .hud b{font-size:16px}}

#mgNa .ov{background:rgba(6,10,6,.94)}
#mgNa .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgNa .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgNa .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgNa .ic ul.rl li b{color:#ffe27a}
#mgNa .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgNa .ic p.lead{font-size:20px}#mgNa .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgNa .ic ul.rl li{font-size:16px}}
#mgNa canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgNa .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgNa .fade.on{opacity:.85}
#mgNa .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgNa .bigmsg.on{opacity:1;transform:scale(1)}
#mgNa .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgNa .gauge.on{display:block}
#mgNa .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgNa .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgNa .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgNa .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgNa .msg{font-size:28px;color:#fff}
#mgNa .hud b{font-size:22px}
@media (max-width:600px){#mgNa .bigmsg{font-size:44px}}
`;
const CSS2=`#mgNa .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgNa .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgNa .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#7a5aff,#4ae8ff,#ffd447);text-decoration:none;transition:width .5s}
#mgNa .scoop .gb2 i{position:absolute;top:0;bottom:0;width:2px;background:#fff9}
#mgNa .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgNa .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgNa .ang{position:absolute;left:50%;top:92px;transform:translateX(-50%);display:flex;gap:10px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif}
#mgNa .ang span{padding:4px 12px;border-radius:14px;background:#0a1030dd;color:#fff;border:2px solid #fff6}
#mgNa .ang span.ok{border-color:#4aff9a;color:#4aff9a}#mgNa .ang span.off{border-color:#ffd447;color:#ffd447}#mgNa .ang span.no{border-color:#ff6a6a;color:#ff9a9a}
#mgNa .gal{margin:8px auto;width:min(300px,70vw);height:min(190px,34vh);border-radius:10px;border:3px solid #ffd447;overflow:hidden;background:#000;box-shadow:0 0 30px #7a5aff88}#mgNa .gal canvas{width:100%;height:100%;display:block}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const CGOLD=0xffc84a,CCYAN=0x4ae8ff,CVIO=0xff7ae0;
/* ---- 관측 단계 정의 ---- */
const SETUPS=[
 {start:[-2,-5],stage:1,name:'적색편이 초기 빛 — 소행성대 옆으로 휘어 센서에',
  srcs:[{x:-13.24,z:-1.22,dx:.655,dz:.756,col:CGOLD,lab:'황금 광자 (적색편이)'}],
  sensor:{x:12.2,z:-3.5,ax:.8,az:-.6,r:1.3},bh:null,
  blk:[{x:4,z:6.5,r:2,t:'dark'},{x:1,z:-6.5,r:1.4,t:'rock'},{x:8,z:3,r:1.3,t:'rock'},{x:-8,z:6.5,r:1.5,t:'rock'}],need:[0]},
 {start:[9,-6],stage:2,name:'다중 은하단 우회 — 두 빛줄기를 한 렌즈로 합쳐라',
  srcs:[{x:-13.35,z:-3.17,dx:.867,dz:-.498,ex:.853,ez:.523,col:CGOLD,lab:'황금 광자'},{x:-13.21,z:6.07,dx:1,dz:.005,ex:.939,ez:-.343,col:CCYAN,lab:'청록 원시 빛'}],
  sensor:{x:12.5,z:1,ax:1,az:0,r:1.3},bh:null,
  blk:[{x:4,z:7.5,r:1.4,t:'rock'},{x:-2,z:2,r:2,t:'dark'},{x:-7,z:-1,r:2.2,t:'dark'},{x:0,z:7,r:1.2,t:'rock'},{x:-8,z:3.5,r:1.3,t:'rock'},{x:6,z:5,r:1.3,t:'rock'}],need:[0,1]},
 {start:[-8,5],stage:2,name:'다중 은하단 우회 — 갈라진 빛줄기를 다시 모아라',
  srcs:[{x:-13.44,z:1.91,dx:.813,dz:-.582,ex:.9,ez:.435,col:CGOLD,lab:'황금 광자'},{x:-13.35,z:9.51,dx:.979,dz:-.204,ex:.9,ez:-.435,col:CCYAN,lab:'청록 원시 빛'}],
  sensor:{x:12.5,z:1,ax:1,az:0,r:1.3},bh:null,
  blk:[{x:-2,z:-1,r:2,t:'dark'},{x:6,z:8,r:1.4,t:'rock'},{x:8,z:-6,r:1.4,t:'rock'},{x:-6,z:-5,r:1.3,t:'rock'}],need:[0,1]},
 {start:[-9,2],stage:3,name:'삼중 은하 렌즈 — 세 은하의 빛을 한 렌즈로 모아라',
  srcs:[{x:-9.46,z:-7.63,dx:.961,dz:.278,ex:.825,ez:.565,col:CGOLD,lab:'황금 광자'},{x:-13.31,z:4.14,dx:.959,dz:-.283,ex:.969,ez:.247,col:CCYAN,lab:'청록 원시 빛'},{x:1.01,z:8.62,dx:.312,dz:-.95,ex:.995,ez:-.1,col:CVIO,lab:'분홍 적색편이 빛'}],
  sensor:{x:12.5,z:1,ax:1,az:0,r:1.3},bh:null,
  blk:[{x:-6,z:-2,r:2,t:'dark'},{x:-1,z:-2,r:1.4,t:'rock'},{x:9.5,z:6.5,r:1.2,t:'rock'},{x:6,z:-6,r:1.4,t:'rock'}],need:[0,1,2]},
 {start:[-9,-3],stage:3,name:'초거대 블랙홀 근접 굴절 — 두 빛을 우물 옆으로 꺾어 모아라',
  srcs:[{x:-13.37,z:-3.69,dx:.601,dz:.799,ex:.921,ez:.389,col:CGOLD,lab:'황금 광자'},{x:5.71,z:8.66,dx:.657,dz:-.754,ex:.921,ez:-.389,col:CCYAN,lab:'청록 원시 빛'}],
  sensor:{x:12.8,z:3,ax:1,az:0,r:1.3},bh:{x:0,z:1,G:3.4,eps:1.2,hor:1.1,zone:4},
  blk:[{x:-8,z:-6.5,r:1.6,t:'dark'},{x:8,z:-4,r:1.6,t:'dark'},{x:-9,z:6,r:1.4,t:'rock'}],need:[0,1]}
];
const inb=(x,z)=>x>-19&&x<19&&z>-14&&z<16;
const hash=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};

/* ---- 광선 추적 (순수 함수 · 디버그 풀이 탐색에도 사용) ---- */
function traceRay(S,s,lx,lz,lensG){
  const pts=[];let x=s.x,z=s.z,L=Math.hypot(s.dx,s.dz),dx=s.dx/L,dz=s.dz/L;const ds=.3;let res={pts,hit:false,ang:9,end:'out'};const sn=S.sensor;
  for(let i=0;i<420;i++){
    pts.push(x,z);
    let ax=0,az=0;
    if(lensG>0){const rx=lx-x,rz=lz-z,q=Math.pow(rx*rx+rz*rz+LENS_E*LENS_E,1.5);ax+=lensG*rx/q;az+=lensG*rz/q}
    if(S.bh){const rx=S.bh.x-x,rz=S.bh.z-z,q=Math.pow(rx*rx+rz*rz+S.bh.eps*S.bh.eps,1.5);ax+=S.bh.G*rx/q;az+=S.bh.G*rz/q;if(Math.hypot(rx,rz)<S.bh.hor){res.end='bh';break}}
    dx+=ax*ds;dz+=az*ds;L=Math.hypot(dx,dz);dx/=L;dz/=L;x+=dx*ds;z+=dz*ds;
    let stop=false;for(const b of S.blk){if(Math.hypot(x-b.x,z-b.z)<b.r){res.end='blk';stop=true;break}}if(stop)break;
    if(Math.hypot(x-sn.x,z-sn.z)<sn.r){pts.push(sn.x,sn.z);res.hit=true;const ex=s.ex!==undefined?s.ex:sn.ax,ez=s.ez!==undefined?s.ez:sn.az;res.ang=Math.acos(Math.max(-1,Math.min(1,dx*ex+dz*ez)));res.end='sensor';break}
    if(!inb(x,z))break;
  }
  res.pts=pts;return res;
}
const beamStatus=r=>!r.hit?0:r.ang<TOL?2:1;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgNaCss')){const s=document.createElement('style');s.id='mgNaCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgNa';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x03050e);
  const cam=new THREE.PerspectiveCamera(48,1,.1,300);
  scene.add(new THREE.HemisphereLight(0xbfd0ff,0x1a1040,1.0));const dl=new THREE.DirectionalLight(0xffffff,.7);dl.position.set(-6,20,10);scene.add(dl);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null,amb=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  function startAmb(){const a=ac();if(!a||amb)return;amb={g:a.createGain(),os:[]};amb.g.gain.value=.05;amb.g.connect(a.destination);[110,164.8,220.5,277.2].forEach((f,i)=>{const o=a.createOscillator();o.type=i%2?'sine':'triangle';o.frequency.value=f;const lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.07+i*.05;lg.gain.value=f*.012;lf.connect(lg);lg.connect(o.frequency);lf.start();const g=a.createGain();g.gain.value=.5/(i+1);o.connect(g);g.connect(amb.g);o.start();amb.os.push(o,lf)})}
  function stopAmb(){try{amb&&amb.os.forEach(o=>o.stop())}catch(e){}amb=null}
  const sndLock=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>{tone(f,f,.9,'sine',.16);tone(f*2,f*2,.6,'sine',.05)},i*80));noise(.5,2000,1,'highpass',.1)};
  const sndRing=()=>{[392,523,659,880,1175,1568].forEach((f,i)=>setTimeout(()=>tone(f,f*1.01,1.2,'sine',.14),i*70))};
  const sndPulse=()=>{tone(300,60,.5,'sine',.3);noise(.4,800,.8,'lowpass',.3,120);tone(900,1500,.2,'triangle',.08)};
  const sndHit=()=>{tone(180,50,.35,'sawtooth',.25);noise(.3,500,1,'lowpass',.4)};
  const sndBlip=()=>tone(880,1320,.08,'sine',.07);
  const sndWhiff=()=>{tone(260,140,.25,'square',.12)};
  const sndMelt=()=>{noise(.8,3000,2,'bandpass',.35,200);tone(500,40,.8,'sawtooth',.2)};
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>{tone(f,f,.9,'sine',.18)},i*130))};
  const sndAlign=()=>{tone(1200,1500,.12,'sine',.09)};

  /* ---- 배경 : 성운 · 별 ---- */
  const nebT=canvasTex(512,384,(g,w,h)=>{g.fillStyle='#03050e';g.fillRect(0,0,w,h);const blobs=[[.2,.3,200,'110,60,220'],[.75,.25,170,'30,120,230'],[.5,.75,220,'200,50,140'],[.9,.8,150,'40,200,200'],[.1,.85,140,'90,70,200']];blobs.forEach(([x,y,r,c])=>{const gr=g.createRadialGradient(x*w,y*h,0,x*w,y*h,r);gr.addColorStop(0,'rgba('+c+',.40)');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});for(let i=0;i<500;i++){g.fillStyle='rgba(255,255,255,'+(.2+Math.random()*.8)+')';const s=Math.random()<.04?2:1;g.fillRect(Math.random()*w,Math.random()*h,s,s)}});
  const neb=new THREE.Mesh(new THREE.PlaneGeometry(130,98),new THREE.MeshBasicMaterial({map:nebT}));neb.rotation.x=-Math.PI/2;neb.position.set(0,-7,1);scene.add(neb);
  const STN=260,stp=new Float32Array(STN*3);for(let i=0;i<STN;i++){stp[i*3]=rnd(-34,34);stp[i*3+1]=rnd(-6,-2);stp[i*3+2]=rnd(-22,26)}
  const stg=new THREE.BufferGeometry();stg.setAttribute('position',new THREE.BufferAttribute(stp,3));scene.add(new THREE.Points(stg,new THREE.PointsMaterial({color:0xffffff,size:.22,transparent:true,opacity:.85,depthWrite:false})));

  /* ---- 시공간 격자 (질량 주변으로 휘어진다) ---- */
  const GN=60,GM=40,GXs=(X1-X0+4)/GN,GZs=(Z1-Z0+4)/GM;const gBase=[];
  for(let j=0;j<=GM;j++)for(let i=0;i<=GN;i++)gBase.push([X0-2+i*GXs,Z0-2+j*GZs]);
  const segs=[];for(let j=0;j<=GM;j++)for(let i=0;i<GN;i++)segs.push(j*(GN+1)+i,j*(GN+1)+i+1);for(let i=0;i<=GN;i++)for(let j=0;j<GM;j++)segs.push(j*(GN+1)+i,(j+1)*(GN+1)+i);
  const gPos=new Float32Array(segs.length*3);const gGeo=new THREE.BufferGeometry();gGeo.setAttribute('position',new THREE.BufferAttribute(gPos,3));
  const gridM=new THREE.LineSegments(gGeo,new THREE.LineBasicMaterial({color:0x3a7aff,transparent:true,opacity:.38,depthWrite:false}));scene.add(gridM);
  const gVer=gBase.map(b=>[b[0],-1,b[1]]);
  function updateGrid(masses){
    for(let k=0;k<gBase.length;k++){let x=gBase[k][0],z=gBase[k][1],y=-.6;
      for(const m of masses){const dx=m.x-x,dz=m.z-z,r2=dx*dx+dz*dz,f=m.w/(1+r2/m.s2);x+=dx*f*.55;z+=dz*f*.55;y-=m.d/Math.sqrt(1+r2/m.s2)}
      gVer[k][0]=x;gVer[k][1]=y;gVer[k][2]=z}
    for(let q=0;q<segs.length;q++){const v=gVer[segs[q]];gPos[q*3]=v[0];gPos[q*3+1]=v[1];gPos[q*3+2]=v[2]}
    gGeo.attributes.position.needsUpdate=true}

  /* ---- 빔 리본 ---- */
  const MAXP=430;
  function ribbon(col,op){const g=new THREE.BufferGeometry();const pos=new Float32Array(MAXP*2*3);g.setAttribute('position',new THREE.BufferAttribute(pos,3));const idx=[];for(let i=0;i<MAXP-1;i++){const a=i*2,b=i*2+1,c=i*2+2,d=i*2+3;idx.push(a,b,c,b,d,c)}g.setIndex(idx);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;scene.add(m);return {m,pos}}
  function setRibbon(r,pts,w,y,upto){const n=Math.min(MAXP,pts.length/2);const e=upto==null?n:Math.min(n,upto);for(let i=0;i<MAXP;i++){const k=Math.min(i,e-1);const x=pts[k*2],z=pts[k*2+1];const k2=Math.min(e-1,k+1),k0=Math.max(0,k-1);let tx=pts[k2*2]-pts[k0*2],tz=pts[k2*2+1]-pts[k0*2+1];const L=hyp(tx,tz)||1;tx/=L;tz/=L;const nx=-tz*w,nz=tx*w;const o=i*6;r.pos[o]=x+nx;r.pos[o+1]=y;r.pos[o+2]=z+nz;r.pos[o+3]=x-nx;r.pos[o+4]=y;r.pos[o+5]=z-nz}r.m.geometry.attributes.position.needsUpdate=true}
  const beams=[0,1,2].map(i=>({glow:ribbon(0xffffff,.28),core:ribbon(0xffffff,.9),pk:[0,1,2].map(()=>{const s=SP(.22,MA(0xffffff,.95),0,.4,0);return s}),res:null,col:0}));

  /* ---- 사람 + 렌즈 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(22,Math.min(45,SS.age||28)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'NASA 연구원',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0xeeeeee),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHt=Math.max(1.6,hb.max.y-hb.min.y),SC=1.9/PHt;me.g.scale.multiplyScalar(SC);const H=PHt*SC;
  {const wh=M(0xf4f6fa);BX(H*.42/SC,H*.34/SC,H*.28/SC,wh,0,H*.58/SC,0,me.g);const hel=SP(.42,new THREE.MeshLambertMaterial({color:0xcfe6ff,transparent:true,opacity:.35}),0,H*.9/SC,0,me.g);BX(.5,.16,.12,MB(0xff4a4a),0,H*.57/SC,.26,me.g)}
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1.45,20,14),new THREE.MeshBasicMaterial({color:0x9a7aff,transparent:true,opacity:.13,depthWrite:false,side:THREE.DoubleSide}));dome.position.y=.9;meRoot.add(dome);
  const lensCore=new THREE.Mesh(new THREE.TorusGeometry(1.1,.07,8,36),MA(0xc9a8ff,.9));lensCore.rotation.x=Math.PI/2;lensCore.position.y=.15;meRoot.add(lensCore);
  const lensCore2=new THREE.Mesh(new THREE.TorusGeometry(1.45,.04,8,36),MA(0x7ab8ff,.8));lensCore2.rotation.x=Math.PI/2;lensCore2.position.y=.15;meRoot.add(lensCore2);
  const rings=[2.6,4.2,6.2].map(r=>{const m=new THREE.Mesh(new THREE.RingGeometry(r-.05,r+.05,64),MA(0xa88aff,.35));m.rotation.x=-Math.PI/2;m.position.y=.08;meRoot.add(m);return m});
  const pulseR=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),MA(0x7affc8,.9));pulseR.rotation.x=-Math.PI/2;pulseR.position.y=.2;pulseR.visible=false;scene.add(pulseR);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 센서(망원경) · 은하 원천 ---- */
  const sensorG=new THREE.Group();scene.add(sensorG);
  const sRing=new THREE.Mesh(new THREE.TorusGeometry(1.3,.12,10,40),MA(CGOLD,.95));sRing.rotation.x=Math.PI/2;sRing.position.y=.3;sensorG.add(sRing);
  const sRing2=new THREE.Mesh(new THREE.RingGeometry(.2,1.2,40),MA(CGOLD,.12));sRing2.rotation.x=-Math.PI/2;sRing2.position.y=.28;sensorG.add(sRing2);
  const mir=new THREE.Group();sensorG.add(mir);mir.position.y=1.1;{const gold=M(0xe0b040,{emissive:0x553a00});const hexs=[[0,0],[1,0],[-1,0],[.5,.87],[-.5,.87],[.5,-.87],[-.5,-.87]];hexs.forEach(h=>{const c=CY(.5,.5,.14,gold,h[0]*1.02,0,h[1]*1.02,mir,6);c.rotation.y=.52})}
  const arrow=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,3),MA(CGOLD,.9));arrow.position.y=.3;sensorG.add(arrow);
  const sLab=new THREE.Mesh(new THREE.PlaneGeometry(4.2,.9),new THREE.MeshBasicMaterial({map:canvasTex(256,56,(c,w,h)=>{c.fillStyle='rgba(8,12,40,.85)';c.fillRect(0,0,w,h);c.fillStyle='#ffd447';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('🔭 지구 관측 센서',w/2,38)}),transparent:true}));sLab.position.y=3.2;sensorG.add(sLab);
  const galT=canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,60);r.addColorStop(0,'rgba(255,250,220,1)');r.addColorStop(.25,'rgba(255,210,120,.7)');r.addColorStop(1,'rgba(180,120,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);for(let a=0;a<2;a++)for(let i=0;i<120;i++){const t=i/120,ang=t*9+a*3.14,rr=t*56;g.fillStyle='rgba('+(a?'120,200,255':'255,200,120')+','+(.7-t*.5)+')';g.beginPath();g.arc(64+Math.cos(ang)*rr,64+Math.sin(ang)*rr*.55,1.6,0,6.3);g.fill()}});
  const srcObjs=[0,1,2].map(()=>{const g=new THREE.Group();scene.add(g);const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:galT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;m.position.y=.3;g.add(m);const lab=new THREE.Mesh(new THREE.PlaneGeometry(4.6,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,48,(c,w,h)=>{c.fillStyle='rgba(8,12,40,.85)';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('130억 광년 ★ 초기 은하',w/2,32)}),transparent:true}));lab.position.set(0,2.6,0);g.add(lab);return {g,m,lab}});

  /* ---- 방해물 ---- */
  const blkObjs=[];
  const darkT=canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,'rgba(255,40,40,.65)');r.addColorStop(.6,'rgba(160,20,60,.4)');r.addColorStop(1,'rgba(120,0,60,0)');g.fillStyle=r;g.fillRect(0,0,w,h);for(let i=0;i<80;i++){g.fillStyle='rgba(255,'+Math.floor(Math.random()*90)+',80,'+Math.random()*.25+')';g.beginPath();g.arc(64+(Math.random()-.5)*100,64+(Math.random()-.5)*100,1+Math.random()*3,0,6.3);g.fill()}});
  const vorT=canvasTex(128,128,(g,w,h)=>{g.translate(64,64);for(let a=0;a<4;a++){g.rotate(1.57);g.strokeStyle='rgba(120,220,255,.8)';g.lineWidth=5;g.beginPath();for(let t=0;t<1;t+=.03){const ang=t*4,r=t*58;g.lineTo(Math.cos(ang)*r,Math.sin(ang)*r)}g.stroke()}});
  function clearBlk(){blkObjs.splice(0).forEach(o=>scene.remove(o.g))}
  function buildBlk(S){clearBlk();S.blk.forEach(b=>{const g=new THREE.Group();g.position.set(b.x,0,b.z);scene.add(g);if(b.t==='dark'){const m=new THREE.Mesh(new THREE.PlaneGeometry(b.r*2.6,b.r*2.6),new THREE.MeshBasicMaterial({map:darkT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;m.position.y=.25;g.add(m);const l=new THREE.Mesh(new THREE.RingGeometry(b.r-.06,b.r,40),MA(0xff4a4a,.55));l.rotation.x=-Math.PI/2;l.position.y=.26;g.add(l);const lab=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.6),new THREE.MeshBasicMaterial({map:canvasTex(256,48,(c,w,h)=>{c.fillStyle='rgba(60,0,10,.75)';c.fillRect(0,0,w,h);c.fillStyle='#ff9a9a';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('암흑물질 노이즈',w/2,32)}),transparent:true}));lab.position.set(0,2.2,0);g.add(lab);blkObjs.push({g,b,lab,spin:null})}else{const rk=M(0x8a7a6a,{flatShading:true});for(let i=0;i<5;i++){const a=i*1.26,rr=i?b.r*.55:0;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(b.r*(i?.42:.62),0),rk);m.position.set(Math.cos(a)*rr,.5+(i%2)*.2,Math.sin(a)*rr);m.rotation.set(i,i*2,0);g.add(m)}const lab=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.6),new THREE.MeshBasicMaterial({map:canvasTex(256,48,(c,w,h)=>{c.fillStyle='rgba(30,26,20,.8)';c.fillRect(0,0,w,h);c.fillStyle='#e8d8c0';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('소행성대',w/2,32)}),transparent:true}));lab.position.set(0,2.2,0);g.add(lab);blkObjs.push({g,b,lab})}})}
  const bhG=new THREE.Group();scene.add(bhG);{const core=SP(1.1,MB(0x000000),0,.4,0,bhG);const acc=new THREE.Mesh(new THREE.RingGeometry(1.2,3,48),new THREE.MeshBasicMaterial({map:canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,26,64,64,64);r.addColorStop(0,'rgba(255,230,160,.95)');r.addColorStop(.35,'rgba(255,120,40,.6)');r.addColorStop(1,'rgba(180,40,200,0)');g.fillStyle=r;g.fillRect(0,0,w,h)}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));acc.rotation.x=-Math.PI/2;acc.position.y=.3;bhG.add(acc);const zn=new THREE.Mesh(new THREE.RingGeometry(3.9,4,64),MA(0xff4a8a,.5));zn.rotation.x=-Math.PI/2;zn.position.y=.2;bhG.add(zn);const lab=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.7),new THREE.MeshBasicMaterial({map:canvasTex(256,48,(c,w,h)=>{c.fillStyle='rgba(30,0,40,.8)';c.fillRect(0,0,w,h);c.fillStyle='#ffb0e0';c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('초거대 블랙홀',w/2,32)}),transparent:true}));lab.position.set(0,3,0);bhG.add(lab);bhG.userData={acc,lab}}
  bhG.visible=false;
  const debris=[];
  function spawnDebris(vortex){const side=Math.floor(Math.random()*4);let x,z;if(side===0){x=-18;z=rnd(-8,10)}else if(side===1){x=18;z=rnd(-8,10)}else if(side===2){z=-12;x=rnd(-13,13)}else{z=14;x=rnd(-13,13)}
    const tx=P.x+rnd(-2,2),tz=P.z+rnd(-2,2),L=hyp(tx-x,tz-z),sp=vortex?3:rnd(4,5.2);const g=new THREE.Group();g.position.set(x,.5,z);scene.add(g);
    if(vortex){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:vorT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;g.add(m);debris.push({g,m,x,z,vx:(tx-x)/L*sp,vz:(tz-z)/L*sp,r:1.4,vortex:true})}
    else{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.8,0),M(0x9a8a7a,{flatShading:true,emissive:0x331100}));g.add(m);const tl=new THREE.Mesh(new THREE.ConeGeometry(.5,2.4,6),MA(0xff8a3a,.6));tl.rotation.x=Math.PI/2;g.add(tl);tl.position.set(-(tx-x)/L*1.5,0,-(tz-z)/L*1.5);tl.lookAt(g.position.x-(tx-x)/L*5,.5,g.position.z-(tz-z)/L*5);debris.push({g,m,tl,x,z,vx:(tx-x)/L*sp,vz:(tz-z)/L*sp,r:.9,spin:rnd(1,3)})}}

  /* ---- 이펙트 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.13,.13,.13),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(-1,3),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1.1)})}};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u><i style="left:20%"></i><i style="left:40%"></i><i style="left:60%"></i><i style="left:80%"></i></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const angE=document.createElement('div');angE.className='ang';wrap.appendChild(angE);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:-2,z:1,vx:0,vz:0,fx:1,fz:0,ft:0,stun:0,cd:0,lockT:0,hit:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,locks=0,setupI=0,decode=0,gauge=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,camX=0,debT=6,vorOk=false,pulseT=0,melts=0,hits=0,whiffs=0,align=false,lockedRes=null,resonance=false,ringT=0;
  const mistakes=()=>mist;
  const curS=()=>SETUPS[Math.min(setupI,SETUPS.length-1)];
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🔭<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#0a1a4acc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1a4acc';wrap.querySelectorAll('.ov').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#0a1a4acc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  /* ---- 단계 불러오기 ---- */
  function loadSetup(i){setupI=i;const S=SETUPS[i];P.x=S.start[0];P.z=S.start[1];P.vx=P.vz=0;P.cd=0;buildBlk(S);
    S.srcs.forEach((s,k)=>{srcObjs[k].g.visible=true;srcObjs[k].g.position.set(s.x,0,s.z);beams[k].col=s.col;beams[k].glow.m.material.color.setHex(s.col);beams[k].core.m.material.color.setHex(0xffffff);beams[k].pk.forEach(p=>p.material.color.setHex(s.col));beams[k].glow.m.visible=beams[k].core.m.visible=true});
    for(let k=S.srcs.length;k<3;k++){srcObjs[k].g.visible=false;beams[k].glow.m.visible=beams[k].core.m.visible=false;beams[k].pk.forEach(p=>p.visible=false)}
    sensorG.position.set(S.sensor.x,0,S.sensor.z);arrow.position.set(-S.sensor.ax*2.4,.3,-S.sensor.az*2.4);arrow.rotation.set(0,0,0);arrow.rotation.x=Math.PI/2;arrow.rotation.z=0;arrow.rotation.y=0;arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(S.sensor.ax,0,S.sensor.az));mir.rotation.y=0;
    bhG.visible=!!S.bh;if(S.bh)bhG.position.set(S.bh.x,0,S.bh.z);
    debris.splice(0).forEach(d=>scene.remove(d.g));debT=4;lockedRes=null;resonance=false}
  function startGame(){mist=0;locks=0;decode=0;gauge=0;clock=0;melts=0;hits=0;whiffs=0;end=null;P.x=-2;P.z=1;P.vx=P.vz=0;P.stun=0;P.cd=0;P.lockT=0;fx.splice(0).forEach(f=>scene.remove(f.m));loadSetup(0);state='count';count=3;say('🔭 렌즈를 움직여 별빛을 센서 링에 꽂아라!',2.2);startAmb()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();stopAmb();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- K ---- */
  function nearDebris(R){return debris.some(d=>hyp(d.x-P.x,d.z-P.z)<R)}
  function kdown(){
    if(state!=='play')return;
    if(P.stun>0)return;
    if(P.cd>0){say('코어 안정화 중… 잠깐!',.8);return}
    if(align){doLock();return}
    if(nearDebris(7.5)){pulse();return}
    whiffs++;mist++;P.cd=.9;sndWhiff();shout('초점 불일치!',.8);say('빛이 센서 링에 닿고 ✓ 가 떠야 K! (실수 +1)',1.8);fadeDmg=.15}
  function pulse(){P.cd=1.4;pulseT=.55;pulseR.visible=true;pulseR.position.set(P.x,.2,P.z);sndPulse();flashA=Math.max(flashA,.1);let n=0;for(let i=debris.length-1;i>=0;i--){const d=debris[i];if(hyp(d.x-P.x,d.z-P.z)<7.5){n++;spk(d.x,.6,d.z,14,[0xff8a3a,0xffffff,0xffd447],5);scene.remove(d.g);debris.splice(i,1)}}if(n)shout('🌊 시공간 척력 파동!',.9)}
  function doLock(){
    const S=curS();P.lockT=2.4;state='lock';locks++;decode=Math.min(100,decode+100/SETUPS.length);P.vx=P.vz=0;flashA=.7;sndLock();
    resonance=S.need.length>1;
    if(resonance){sndRing();shout('💫 아인슈타인 링 공명!',2.2);say('중력 렌즈 초점 일치! (스펙트럼 '+Math.round(decode)+'% 해독)',2.6)}
    else{shout('중력 렌즈 초점 일치!',2);say('스펙트럼 '+Math.round(decode)+'% 해독',2.4)}
    spk(S.sensor.x,.6,S.sensor.z,30,[CGOLD,CCYAN,0xffffff],6);ringT=1.2;
    lockedRes=beams.slice(0,S.srcs.length).map(b=>b.res)}
  function win(){
    if(state==='win')return;state='win';const f=mistakes(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,mistakes:f,locks,hits,whiffs,melts,time:Math.round(clock)}};sndWin();flashA=1;shout('🌌 스펙트럼 100% 해독 완료!',4);
    setTimeout(()=>{const o=overlay(`<h2>🌌 관측 성공!</h2><p>130억 년 전 초기 은하가 우주 망원경 프레임에 선명하게 펼쳐졌다. 관측 보고서가 완성됐다.</p><div class="gal"></div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (유성체·난류 ${hits} · 초점 불일치 ${whiffs} · 코어 열화 ${melts}) · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done);const c=document.createElement('canvas');c.width=300;c.height=190;o.querySelector('.gal').appendChild(c);drawGalaxy(c)},3200)}
  function drawGalaxy(c){const g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#02030a';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle='rgba(255,255,255,'+Math.random()*.9+')';g.fillRect(Math.random()*w,Math.random()*h,1,1)}
    g.save();g.translate(w/2,h/2);g.rotate(-.5);g.scale(1,.5);const r=g.createRadialGradient(0,0,0,0,0,70);r.addColorStop(0,'rgba(255,245,210,1)');r.addColorStop(.3,'rgba(255,200,120,.7)');r.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=r;g.beginPath();g.arc(0,0,70,0,6.3);g.fill();for(let a=0;a<2;a++)for(let i=0;i<520;i++){const t=i/520,ang=t*8.5+a*3.14+Math.random()*.25,rr=6+t*118;g.fillStyle='rgba('+(a?'110,200,255':'255,190,110')+','+(.85-t*.6)+')';g.beginPath();g.arc(Math.cos(ang)*rr,Math.sin(ang)*rr,1+Math.random()*1.8,0,6.3);g.fill()}g.restore();
    g.strokeStyle='rgba(255,212,71,.8)';g.lineWidth=2;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#ffd447';g.font='bold 11px sans-serif';g.fillText('z = 11.9 · 130억 광년',12,h-12)}

  /* ---- 갱신 ---- */
  function evalBeams(){const S=curS();for(let k=0;k<S.srcs.length;k++){beams[k].res=traceRay(S,S.srcs[k],P.x,P.z,LENS_G)}}
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.12)}if(count<=0){state='play';P.cn=0;shout('🔭 관측 시작!',1);say(curS().name,3.4)}}
    if(state==='play'||state==='lock'){if(state==='play')clock+=dt;stepLens(dt);evalBeams();stepAlign(dt);stepDebris(dt)}
    if(state==='lock'){P.lockT-=dt;if(P.lockT<=0){if(decode>=99.9){state='win';win()}else{const nx=setupI+1;loadSetup(nx);state='play';shout('🔭 '+SETUPS[nx].stage+'단계 관측 — '+SETUPS[nx].name.split(' — ')[0],2.2);say(SETUPS[nx].name,3.6);flashA=.5}}}
    if(pulseT>0){pulseT-=dt;const k=1-pulseT/.55;pulseR.scale.setScalar(1+k*7.5);pulseR.material.opacity=.9*(1-k);pulseR.position.set(P.x,.2,P.z);if(pulseT<=0)pulseR.visible=false}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
  }
  function stepLens(dt){
    P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);
    const [ix,iz,L]=inDir();let sp=6;if(P.cd>0)sp=3.2;if(P.stun>0||state==='lock')sp=0;
    P.vx+=clamp(ix*sp-P.vx,-26*dt,26*dt);P.vz+=clamp(iz*sp-P.vz,-26*dt,26*dt);
    P.x=clamp(P.x+P.vx*dt,X0+1,X1-1);P.z=clamp(P.z+P.vz*dt,Z0+.8,Z1-.8);
    if(hyp(P.vx,P.vz)>.5){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}
    /* 과부하 : 암흑물질 구역 · 블랙홀 중력권 */
    const S=curS();let over=0;S.blk.forEach(b=>{if(b.t==='dark'&&hyp(P.x-b.x,P.z-b.z)<b.r+.6)over=8});if(S.bh&&hyp(P.x-S.bh.x,P.z-S.bh.z)<S.bh.zone)over=Math.max(over,12);
    if(state==='play'){gauge=clamp(gauge+(over?over*dt:-3*dt),0,100);if(gauge>=100)meltdown()}
  }
  function meltdown(){mist++;melts++;gauge=0;P.x=curS().start[0];P.z=curS().start[1];P.vx=P.vz=0;P.stun=.8;sndMelt();shake=.4;fadeDmg=.8;flashA=.5;shout('⚠ 코어 열화! 렌즈 재가동',1.6);say('암흑물질·블랙홀 중력권에 오래 머물면 코어가 과열돼요 (실수 +1)',2.4)}
  function stepAlign(dt){
    const S=curS();let all=true,anyHit=false;for(let k=0;k<S.srcs.length;k++){const st=beamStatus(beams[k].res);if(st<2)all=false;if(st>0)anyHit=true}
    const was=align;align=state==='play'&&all&&P.cd<=0;if(align&&!was)sndAlign()}
  function stepDebris(dt){
    if(state!=='play')return;
    debT-=dt;if(debT<=0&&debris.length<4){spawnDebris(setupI>=1&&Math.random()<.4);if(setupI>=2&&Math.random()<.5)spawnDebris(Math.random()<.5);debT=rnd(3.6,5.6)-Math.min(1.2,setupI*.3)}
    for(let i=debris.length-1;i>=0;i--){const d=debris[i];d.x+=d.vx*dt;d.z+=d.vz*dt;d.g.position.set(d.x,.5,d.z);if(d.vortex)d.m.rotation.z+=3*dt;else d.m.rotation.x+=d.spin*dt;
      if(hyp(d.x-P.x,d.z-P.z)<d.r+.95&&P.stun<=0){hits++;mist++;gauge=clamp(gauge+30,0,100);const dx=P.x-d.x,dz=P.z-d.z,L=hyp(dx,dz)||1;P.vx=dx/L*8;P.vz=dz/L*8;P.stun=.45;shake=.35;fadeDmg=.6;sndHit();shout(d.vortex?'🌀 중력 난류!':'☄ 유성체 충돌!',1);spk(d.x,.6,d.z,16,[0xff8a3a,0xffffff],5);scene.remove(d.g);debris.splice(i,1);if(gauge>=100)meltdown();continue}
      if(Math.abs(d.x)>24||d.z<-18||d.z>20){scene.remove(d.g);debris.splice(i,1)}}
  }

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;const S=curS();
    meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);
    const mv=hyp(P.vx,P.vz)>.5;if(P.stun>0)pose(me,'flinch',t*3);else if(state==='lock')pose(me,'cheers',t*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,'idle',t);
    me.g.position.y=.35+Math.sin(t*2.2)*.08;
    lensCore.rotation.z=t*.8;lensCore2.rotation.z=-t*.6;const lk=state==='lock'?1.35+Math.sin(t*20)*.05:1;lensCore.scale.setScalar(lk);dome.scale.setScalar(lk);
    rings.forEach((r,i)=>{r.material.opacity=(.18+.2*Math.max(0,Math.sin(t*2-i*1.2)))*(state==='lock'?2:1);r.scale.setScalar(state==='lock'?1.2:1)});
    /* 격자 */
    const masses=[{x:P.x,z:P.z,w:.9,s2:6,d:state==='lock'?3.2:2.2}];if(S.bh)masses.push({x:S.bh.x,z:S.bh.z,w:1.4,s2:12,d:7});updateGrid(masses);
    /* 빔 */
    const n=S.srcs.length;
    for(let k=0;k<n;k++){const b=beams[k],r=b.res;if(!r)continue;const st=beamStatus(r);const wBase=state==='lock'?.34:.1;setRibbon(b.glow,r.pts,wBase*3.2,.35);setRibbon(b.core,r.pts,wBase*.55,.4);
      b.glow.m.material.opacity=state==='lock'?.6:.26+(st?.1:0);b.core.m.material.color.setHex(st===2?0xffffff:(st===1?0xffffcc:0xdddddd));
      const cnt=r.pts.length/2;b.pk.forEach((p,j)=>{p.visible=cnt>4;const f=((t*.35+j/3)%1)*(cnt-1);const i0=Math.floor(f),i1=Math.min(cnt-1,i0+1),u=f-i0;p.position.set(r.pts[i0*2]+(r.pts[i1*2]-r.pts[i0*2])*u,.45,r.pts[i0*2+1]+(r.pts[i1*2+1]-r.pts[i0*2+1])*u);p.scale.setScalar(state==='lock'?1.7:1)});
      if(r.end==='blk'&&Math.random()<.2){const e=cnt-1;spk(r.pts[e*2],.4,r.pts[e*2+1],2,[0xff4a4a,0xffffff],2)}}
    for(let k=n;k<3;k++)beams[k].pk.forEach(p=>p.visible=false);
    /* 센서 */
    const ok=align||state==='lock';let sc=0xffc84a;let allHit=true,any=false;for(let k=0;k<n;k++){const st=beamStatus(beams[k].res||{hit:false});if(!st)allHit=false;else any=true}
    sRing.material.color.setHex(ok?0x4aff9a:(any?0xffee66:CGOLD));sRing.scale.setScalar(ok?1.15+Math.sin(t*12)*.06:1);sRing2.material.opacity=ok?.45:.12;sRing2.material.color.setHex(ok?0x4aff9a:CGOLD);mir.rotation.y=t*.3;arrow.material.opacity=.55+Math.sin(t*4)*.3;
    sLab.quaternion.copy(cam.quaternion);srcObjs.forEach((s,k)=>{s.m.rotation.z=t*.3*(k?-1:1);s.lab.quaternion.copy(cam.quaternion)});
    blkObjs.forEach(o=>{o.lab.quaternion.copy(cam.quaternion);if(o.b.t==='dark')o.g.children[0].rotation.z=t*.2});
    if(bhG.visible){bhG.userData.acc.rotation.z=t*.8;bhG.userData.lab.quaternion.copy(cam.quaternion)}
    /* HUD */
    hpE.textContent='🔭 스펙트럼 해독 '+Math.round(decode)+'%';rtE.textContent='⚠ 코어 왜곡 '+Math.round(gauge)+'%';
    midE.innerHTML=`<span>${S.stage}단계 · 관측 ${Math.min(locks+1,SETUPS.length)}/${SETUPS.length}</span><small>실수 ${mistakes()}</small>`;
    scU.style.width=decode+'%';scS.textContent=S.name;
    let ah='';for(let k=0;k<n;k++){const r=beams[k].res;if(!r)continue;const st=beamStatus(r);const nm=S.srcs.length>1?['황금','청록','분홍'][k]:'빔';ah+=`<span class="${st===2?'ok':st===1?'off':'no'}">${nm} ${st===0?'센서 미도달':('입사각 '+Math.round(r.ang*57.3)+'° '+(st===2?'✓':'✗'))}</span>`}
    if(angE.innerHTML!==ah)angE.innerHTML=ah;
    let pr='';if(state==='play'){if(P.cd>0)pr='코어 안정화 중…';else if(align)pr='✨ K = 중력 렌즈 초점 고정!';else if(nearDebris(7.5))pr='☄ K = 시공간 척력 파동 (쳐내기)';else pr='WASD로 렌즈를 움직여 빛을 센서 링(초록 ✓)에 맞춰라'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✨'||pr[0]==='☄');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    vig.style.background=gauge>60?'radial-gradient(circle,rgba(255,0,0,0) 40%,rgba(255,40,40,'+((gauge-60)/100)+') 100%)':'';
    {camX+=(P.x*.1-camX)*.05;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}cam.position.set(camX+sx,24+sy,18.5);cam.lookAt(camX*.7,0,.6)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[NASA 연구원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  /* 디버그 · 풀이 탐색 */
  function solve(i,st){const S=SETUPS[i];st=st||.25;const sol=[];let none=0;for(let x=-14;x<=14;x+=st)for(let z=-8.2;z<=10.2;z+=st){let ok=true;for(const s of S.srcs){const r=traceRay(S,s,x,z,LENS_G);if(beamStatus(r)<2){ok=false;break}}if(ok)sol.push([x,z])}
    let free=true;for(const s of S.srcs){if(beamStatus(traceRay(S,s,0,0,0))===2)free=false}
    let sx=0,sz=0;sol.forEach(p=>{sx+=p[0];sz+=p[1]});return {n:sol.length,area:sol.length*st*st,center:sol.length?[sx/sol.length,sz/sol.length]:null,sample:sol.slice(0,6),noLensWorks:!free,sol}}
  window.__naDbg={P,SETUPS,beams,debris,keys,traceRay,solve,loadSetup,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),win:()=>win(),get state(){return state},get decode(){return decode},get mist(){return mist},get gauge(){return gauge},get align(){return align},get setupI(){return setupI},get locks(){return locks},get hits(){return hits},evalBeams,spawnDebris,meltdown};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ng1" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#2a1a5a"/><stop offset="1" stop-color="#03050e"/></radialGradient><radialGradient id="ngv" cx="50%" cy="55%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ng1)"/><g fill="#fff" opacity=".8"><circle cx="90" cy="80" r="2"/><circle cx="240" cy="160" r="1.5"/><circle cx="640" cy="90" r="2"/><circle cx="720" cy="300" r="1.5"/><circle cx="130" cy="420" r="2"/><circle cx="520" cy="520" r="1.5"/><circle cx="330" cy="70" r="1.5"/><circle cx="450" cy="140" r="2"/></g>
<g stroke="#3a7aff" stroke-width="1" opacity=".35" fill="none"><path d="M0 460Q400 380 800 460M0 520Q400 450 800 520M0 400Q400 320 800 400"/><path d="M200 300Q260 420 220 600M400 280Q400 420 400 600M600 300Q540 420 580 600"/></g>
<ellipse cx="110" cy="190" rx="70" ry="30" fill="#ffd89a" opacity=".85"/><ellipse cx="110" cy="190" rx="38" ry="16" fill="#fff"/>
<path d="M170 195Q330 200 420 330" stroke="#ffc84a" stroke-width="7" fill="none" opacity=".9"/><path d="M420 330Q520 440 650 420" stroke="#ffc84a" stroke-width="7" fill="none" opacity=".9"/>
<path d="M170 480Q330 440 420 350" stroke="#4ae8ff" stroke-width="7" fill="none" opacity=".9"/>
<circle cx="415" cy="340" r="62" fill="none" stroke="#c9a8ff" stroke-width="3" opacity=".7"/><circle cx="415" cy="340" r="95" fill="none" stroke="#a88aff" stroke-width="2" opacity=".45"/><circle cx="415" cy="340" r="26" fill="#9a7aff" opacity=".6"/><circle cx="415" cy="340" r="14" fill="#fff"/>
<circle cx="670" cy="420" r="38" fill="none" stroke="#4aff9a" stroke-width="7"/><circle cx="670" cy="420" r="18" fill="#e0b040"/><circle cx="560" cy="150" r="46" fill="#ff3a3a" opacity=".25"/>
<rect width="800" height="600" fill="url(#ngv)"/></svg></div><div class="ic" style="--a:#7a5aff;--b:#4ae8ff"><div class="ihd"><span class="tag">NASA · 중력 렌즈 관측</span><h2>🔭 NASA 연구원 게임</h2></div><p class="lead">130억 광년 너머의 빛을 <b>중력 렌즈</b>로 휘어 지구 센서에 꽂아라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 렌즈(내 위치)를 움직여요. 렌즈의 중력이 <b>별빛 빔을 렌즈 쪽으로 휘게</b> 만들어요 (빔 선이 실시간으로 바뀜)</span></li><li><i>2</i><span>휘어진 빛이 <b>황금 센서 링</b>에 닿고 위 <b>입사각 ✓</b>가 초록이 되면 <b>K</b> = 초점 고정! (스펙트럼 20% 해독)</span></li><li><i>3</i><span>황금·청록·분홍 <b>여러 줄기</b>를 한 렌즈로 동시에 모으면 <b>아인슈타인 링 공명!</b></span></li><li><i>4</i><span>☄ 유성체·🌀 난류가 오면 <b>K</b> = 시공간 척력 파동으로 쳐내기 (쓰고 나면 코어 안정화 딜레이)</span></li><li class="w"><i>!</i><span>붉은 <b>암흑물질</b>·블랙홀 중력권에 오래 있으면 코어가 과열돼요. 시간 제한은 없으니 차분히 각도를 찾아봐요. 초점이 안 맞는데 K를 누르면 실수예요</span></li></ul></div>`,'▶ 관측 시작',()=>{ac();startGame()});
  loadSetup(0);raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_nasa={title:'NASA 연구원 게임',run};
})();
