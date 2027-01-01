/* ===== 🚇 면접 지각 대작전 (취업 공통 미니게임) =====
 * 3D 게임. 골목 → 횡단보도 → 버스 정류장 → 지하철역 → 회사 로비를 지나 면접장에 간다.
 * W A S D : 걷기 / K : 거절하기 · 비둘기 쫓기 · 버스 타기 · 카드 찍기 · 지하철 타기 · 접수하기
 * 시간 제한 없음. 실수 = 부딪힘 · 빠짐 · 무단횡단 · 잘못 탐. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgLat{position:absolute;inset:0;background:#8ac4e8;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgLat canvas{display:block;width:100%;height:100%}
#mgLat .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgLat .way{position:absolute;left:0;right:0;top:46px;width:max-content;max-width:94%;margin:0 auto;display:flex;gap:6px;pointer-events:none;font-size:16px}
#mgLat .way i{font-style:normal;padding:3px 12px;border-radius:999px;background:rgba(20,16,30,.6);color:#cfc8da}
#mgLat .way i.on{background:#ffd447;color:#2a1a08}
#mgLat .way i.ok{background:#3a9a6a;color:#fff}
#mgLat .goal{position:absolute;left:0;right:0;top:80px;width:max-content;max-width:94%;margin:0 auto;padding:6px 16px;border-radius:12px;background:#fff8e6;color:#2a1a20;font-size:18px;text-align:center;pointer-events:none;word-break:keep-all;box-shadow:0 6px 16px #0006}
#mgLat .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgLat .msg{position:absolute;left:0;right:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all}
#mgLat .msg.on{opacity:1}
#mgLat .fade{position:absolute;inset:0;background:#141020;display:flex;align-items:center;justify-content:center;font-size:34px;opacity:0;transition:opacity .35s;pointer-events:none}
#mgLat .fade.on{opacity:1}
#mgLat .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgLat .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgLat .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgLat .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgLat .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;
const WAY=['골목','횡단보도','버스','지하철','회사'];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgLatCss')){const s=document.createElement('style');s.id='mgLatCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgLat';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x8ac4e8);
  const cam=new THREE.PerspectiveCamera(46,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xfff6ea,0x605868,.72));
  const sun=new THREE.DirectionalLight(0xfff0d8,.45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-20,right:20,top:16,bottom:-16});scene.add(sun,sun.target);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,16),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,12,9),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  /* 글자 판: 언제나 화면을 보는 이름표 */
  const label=(s,x,y,z,par,wd,bg,fg)=>{const c=document.createElement('canvas');c.width=384;c.height=72;const g=c.getContext('2d');
    const paint=(t,b,f)=>{g.clearRect(0,0,384,72);g.fillStyle=b||'rgba(255,250,236,.96)';g.fillRect(6,8,372,56);g.fillStyle=f||'#2a1a24';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,192,38,356)};
    paint(s,bg,fg);const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));const w=wd||2;sp.scale.set(w,w*.1875,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);
    sp.set=(t,b,f)=>{paint(t,b,f);tx.needsUpdate=true};return sp};
  const person=(o,h)=>{let p=null;try{p=W3.person(Object.assign({noProp:true,age:28},o))}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,(o.outfit||{}).top||0x5a6a8a,0,.65,0,g);BX(.4,.4,.4,0xffdcc0,0,1.35,0,g);scene.add(g);return{g}}
    const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar((h||2.05)/Math.max(1,b.max.y-b.min.y));scene.add(p.g);return p};
  const pose=(p,n,t)=>{if(W3.pose&&p.g.children.length)try{W3.pose(p,n,t)}catch(e){}};

  /* ================= 마을 ================= */
  const ground=(x0,x1,c,z0,z1)=>BX(x1-x0,.2,(z1==null?11:z1)-(z0==null?-11:z0),c,(x0+x1)/2,-.1,((z0==null?-11:z0)+(z1==null?11:z1))/2);
  const bld=(x,z,w,h,c)=>{const g=G(null,x,0,z);BX(w,h,2,c,0,h/2,0,g);BX(w+.3,.25,2.3,0x5a4a4a,0,h+.1,0,g);for(let y=1.2;y<h-.6;y+=1.3)for(let i=-w/2+.8;i<w/2-.4;i+=1.3)BX(.7,.7,.04,MB(0xbfe4f4),i,y,1.02,g)};
  /* 먼 도시 · 가로수 · 구름 */
  for(let i=0;i<46;i++){const x=-10+i*3.1,h=5+(i*7%9)*.75,z=-14-(i%3)*1.4;BX(2.7,h,1.6,[0x9ab0d0,0xa8bcd8,0x8aa0c4][i%3],x,h/2,z);for(let y=1.4;y<h-.6;y+=1.2)BX(1.9,.34,.04,MB(0xd8ecfa),x,y,z+.82);if(i%4===0)BX(.9,.6,.9,0x7a8cb0,x,h+.3,z)}
  BX(146,.2,14,0x8a9a7a,58,-.22,-14);
  for(let x=-3;x<58;x+=5.4){CY(.14,.18,1.6,0x7a5234,x,.8,-8.4);SP(.85,0x5aa45a,x,2.2,-8.4);SP(.6,0x6ab868,x+.45,2.75,-8.25);SP(.5,0x4a9450,x-.5,2.6,-8.5)}
  for(let i=0;i<14;i++){const x=-6+i*10,y=9+(i%3)*1.1;for(const [dx,r] of[[0,1],[1.1,.75],[-1.1,.7]])SP(r,MB(0xf4f9ff),x+dx,y,-18,null,[1.2,.6,.5])}
  [[-2,0xe86a4a],[4,0x3aa878],[11,0x4a78c8],[17,0xd8a030],[24,0xb85a9a]].forEach(([x,c])=>{for(let i=0;i<6;i++)BX(.5,.1,1,i%2?0xf8f4ec:c,x-1.25+i*.5,1.75,-4.95);BX(3,.22,.06,c,x,1.62,-4.44)});
  for(const x of[1,8,14,20.5,27.5]){CY(.05,.06,2.6,0x4a4a52,x,1.3,-4.2);BX(.5,.18,.3,0x3a3a42,x,2.66,-4.2);BX(.34,.06,.2,MB(0xfff0b0),x,2.54,-4.2)}
  for(let x=-3;x<29;x+=3.2){CY(.2,.15,.35,0xc87a50,x,.86,5);SP(.24,[0xe86a8a,0xf0c040,0x8a6ad8][Math.abs(Math.round(x))%3],x,1.16,5)}
  /* 1. 골목 (x -4 ~ 30) */
  ground(-6,30,0xc8b8a4);for(let x=-4;x<30;x+=2)BX(.04,.02,9,0xb0a08c,x,.01,0);
  for(const [x,w,h,c] of[[-2,5,4,0xe0a080],[4,6,5,0xd8c8a0],[11,5,3.6,0xa8c0a0],[17,6,4.6,0xc8a0b8],[24,5,4,0xa8b0d0]])bld(x,-6.4,w,h,c);
  for(let x=-5;x<30;x+=1.6)BX(1.4,.7,.3,0x9a7a6a,x,.35,5);
  const pits=[{x:6,z:-1.6},{x:13,z:1.8},{x:19.5,z:-.6}];
  for(const p of pits){CY(1.05,1.05,.04,0x1c1418,p.x,.03,p.z);CY(1.18,1.18,.03,0xf0c020,p.x,.015,p.z);for(const s of[-1,1]){CY(.06,.22,.6,0xf06a20,p.x+s*1.25,.3,p.z+s*.5);CY(.11,.13,.1,0xffffff,p.x+s*1.25,.34,p.z+s*.5)}label('⚠ 공사 중',p.x,1.2,p.z,null,1.6,'#ffd447')}
  const flyer={p:person({male:true,age:45,outfit:{top:0xffd23f,jacket:null,tie:null,bottom:0x4a4a5a,cap:0xd83a3a}}),x:10,z:.5,st:'wait',t:0};
  BX(.3,.38,.04,0xffffff,.35,1.0,.3,flyer.p.g);const fTag=label('전단지 받아 가세요~',0,2.55,0,flyer.p.g,2.2);
  const birds=[];{const at=[[23.4,-2.6],[24.2,-1.3],[23.2,0],[24.4,1.1],[23.6,2.4],[24.8,-.2],[25,2],[24.6,-2.9]];
    for(const [x,z] of at){const g=G(null,x,0,z);SP(.22,0x8a92a8,0,.3,0,g,[1.4,1,1]);SP(.13,0x6a7290,.26,.52,0,g);SP(.07,0x3aa08a,.2,.44,0,g,[1,1.3,1.4]);CY(0,.04,.12,0xe8a040,.42,.5,0,g).rotation.z=-Math.PI/2;for(const s of[-1,1]){CY(.02,.02,.16,0xd86a5a,.02,.08,s*.08,g);SP(.03,0x140c10,.33,.56,s*.08,g)}
      const wg=[-1,1].map(s=>{const w=G(g,0,.36,s*.18);BX(.36,.05,.26,0x5a627a,-.04,0,s*.06,w);return w});g.rotation.y=rnd(0,6.3);birds.push({g,x,z,wg,fly:0,ph:rnd(0,6)})}}
  let flockGone=false;
  /* 바닥 무늬: 골목 보도블록 · 정류장 블록 · 로비 타일 (구덩이 아래에 깔린다) */
  {const paving=(cols,bw,bh,line)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=line;g.fillRect(0,0,256,256);for(let y=0,r=0;y<256;y+=bh,r++)for(let x=-(r%2)*bw/2,k=0;x<256;x+=bw,k++){g.fillStyle=cols[(r*3+((k%(256/bw))+256/bw)%(256/bw))%cols.length];g.fillRect(x+2,y+2,bw-4,bh-4)}return c};
    const lay=(cv,x0,x1,z0,z1,unit,y)=>{const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set((x1-x0)/unit,(z1-z0)/unit);t.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;scene.add(m)};
    const brick=paving(['#cdb79c','#c4a88c','#d6c2a6','#bfa084'],64,32,'#9c8872');
    lay(brick,-6,30,-5.4,4.6,3.2,.022);lay(paving(['#a8948a','#9c8880'],128,128,'#807068'),-6,30,-1.2,1.2,2.4,.023);
    lay(paving(['#c4c0b8','#b6b2aa','#ccc8c0'],64,64,'#98948c'),40,58,-4.5,11,3,.004);
    lay(paving(['#eae3d8','#d8cfc0'],128,128,'#c0b6a6'),92,122,-5.2,11,3.2,.004);
    for(let i=0;i<34;i++){const x=-5+i*1.03,z=i%2?3.9+(i%3)*.2:-4.7-(i%3)*.15;BX(.16,.02,.1,[0xe8b84a,0xd8784a,0x8aa85a][i%3],x,.035,z).rotation.y=i*1.7}
    for(const x of[2,10,16,26]){CY(.42,.42,.01,0x6a625a,x,.03,3.2);CY(.32,.32,.012,0x847a70,x,.031,3.2)}}

  /* 2. 횡단보도 (x 30 ~ 40) */
  ground(30,40,0x4a4a54);for(let z=-2;z<=2;z+=.8)BX(7.6,.02,.42,0xf4f4f0,35,.012,z);for(const x of[31,39])BX(.16,.02,22,0xf4f4f0,x,.011,0);for(let z=-10;z<11;z+=1.6)if(Math.abs(z)>2.6)BX(.14,.02,.8,0xf0c020,35,.012,z);
  const lamp=(x,z)=>{CY(.07,.09,3,0x4a4a52,x,1.5,z);BX(.5,.95,.4,0x2a2a30,x,3.3,z);return{r:SP(.15,MB(0x5a1a1a),x,3.52,z+.22),g:SP(.15,MB(0x1a4a2a),x,3.1,z+.22),tag:label('멈춤',x,4.2,z,null,1.5,'#e84a3a','#fff')}};
  const lamps=[lamp(30.3,-3),lamp(39.7,-3)];
  const sig={walk:false,t:4.5};
  const cars=[];for(const [x,dir,z] of[[33,1,-12],[33,1,-2],[37,-1,12],[37,-1,2]]){const g=G(null,x,0,z);const c=pick([0xd8483a,0x3a78c8,0xf0b830,0x4aa878,0x8a5ac8]);
    BX(1.7,.6,2.8,c,0,.62,0,g);BX(1.5,.55,1.4,c,0,1.18,-.15*dir,g);BX(1.54,.4,1.2,MB(0xbfe4f4),0,1.2,-.15*dir,g);for(const sx of[-1,1])for(const sz of[-1,1])CY(.34,.34,.24,0x18181c,sx*.85,.34,sz*.9,g).rotation.z=Math.PI/2;for(const sx of[-1,1])SP(.13,MB(0xfff6c0),sx*.55,.66,1.42*dir,g);cars.push({g,x,z,dir,v:7})}
  /* 3. 버스 정류장 (x 40 ~ 58) */
  ground(40,58,0xb8b4ac);BX(18,.04,3.8,0x54545e,49,.02,-6.6);for(let x=41;x<58;x+=2)BX(1,.02,.12,0xf0f0e8,x,.05,-6.6);BX(18,.18,.25,0xe0dcd0,49,.09,-4.6);
  for(const [x,w,h,c] of[[43,4,4,0xd8c8a0],[56.5,4,5,0xa8c0a0]])bld(x,-10,w,h,c);
  {for(const x of[41.6,45]){CY(.07,.07,2.5,0x6a7a8a,x,1.25,-3.9)}BX(3.8,.12,1.3,0x3a78c8,43.3,2.55,-3.9);BX(2.6,.14,.6,0x9a7a5a,43.3,.55,-3.9);for(const s of[-1,1])BX(.14,.5,.5,0x5a5a62,43.3+s*1.1,.25,-3.9)}
  CY(.06,.06,2.2,0x6a6a72,45.9,1.1,-4.2);const stopTag=label('🚏 버스 타는 곳',45.9,2.55,-4.2,null,2.2,'#3a78c8','#fff');
  BX(1.6,.02,.9,0xffd447,47.5,.015,-3.9);
  const WANT=pick([3,7,12]),BUSN=[3,7,12],BUSC={3:0x4aa858,7:0x3a78d8,12:0xd8483a};
  const bus=G(null,70,0,-6.2),busBody=[],busDoor=G(bus,-1.6,0,1.16);
  {const b=BX(6,1.9,2.2,0x3a78d8,0,1.45,0,bus);busBody.push(b);BX(5.6,.75,2.24,MB(0xbfe4f4),.1,1.85,0,bus);BX(6.02,.14,2.22,0xf4f4f4,0,1.3,0,bus);for(const x of[-2,2])for(const s of[-1,1])CY(.45,.45,.3,0x18181c,x,.45,s*1.05,bus).rotation.x=Math.PI/2;
    BX(1,1.75,.06,0x2a3448,0,1.35,0,busDoor);BX(.04,1.75,.07,0xd8d8d8,0,1.35,0,busDoor)}
  const busTag=label('7번',.9,.95,1.3,bus,3);
  const B={st:'gap',t:1.5,i:Math.floor(Math.random()*3),n:3};
  const bike=G(null,60,0,0);{for(const x of[-.55,.55]){const t=put(new THREE.Mesh(new THREE.TorusGeometry(.38,.06,8,18),M(0x222228)),x,.44,0,bike)}BX(1.1,.08,.08,0xd8483a,0,.62,0,bike);BX(.08,.5,.08,0xd8483a,-.55,.85,0,bike);BX(.08,.08,.55,0x3a3a40,-.55,1.1,0,bike);BX(.34,.6,.4,0xf0a030,.15,1.25,0,bike);SP(.24,0xf2c8a0,.05,1.75,0,bike);SP(.25,0x3a9ad8,.05,1.9,0,bike,[1,.6,1])}
  const bk={x:62,z:0,t:2};
  /* 4. 지하철역 (x 60 ~ 90) */
  ground(60,90,0x9aa0a8,-3.9,3.9);for(let x=61;x<90;x+=2)BX(.04,.02,7.8,0x848a92,x,.01,0);
  for(const s of[-1,1]){BX(30,.1,3.4,0x2a2a32,75,-.55,s*5.7);for(const d of[-.9,.9])BX(30,.1,.14,0x8a8a92,75,-.45,s*5.7+d);BX(30,.03,.3,0xf0c020,75,.02,s*3.65)}
  BX(30,4.6,.3,0xd8e0e4,75,1.7,-7.6);BX(30,.5,.04,0x3aa858,75,2.6,-7.42);label('인생마을 지하철역',65,3.6,-7.3,null,4,'#3aa858','#fff');
  const broken=Math.floor(Math.random()*3),gates=[-2.6,0,2.6].map((z,i)=>{const g=G(null,66,0,z);for(const s of[-1,1])BX(1.2,1,.28,0xc8ccd4,0,.5,s*.85,g);const bar=BX(.16,.16,1.4,i===broken?0x8a3a3a:0x3a8ad8,0,.75,0,g);
    label(i===broken?'✕ 고장':'○ 통과',0,1.75,0,g,1.5,i===broken?'#e84a3a':'#2a9a5a','#fff');return{z,bar,open:0,broken:i===broken}});
  for(const [z0,z1] of[[-3.9,-3.45],[-1.75,-.85],[.85,1.75],[3.45,3.9]])BX(.3,1,z1-z0,0x8a909a,66,.5,(z0+z1)/2);
  const crowd=[];for(let i=0;i<6;i++){const p=person({male:i%2===0,age:30+i*3,outfit:{top:[0x4a6a8a,0xc86a6a,0x6a9a6a,0x9a7ab0,0xd8a040,0x5a5a66][i],jacket:null,tie:null,bottom:0x3a3a48,skirt:false}},1.95);
    crowd.push({p,x:68.5+i*2.3,z:rnd(-3,3),v:(i%2?1:-1)*rnd(1.5,2.6)})}
  const DEST=pick(['새싹','달빛']),other=DEST==='새싹'?'달빛':'새싹';
  const trains=[-1,1].map(s=>{const gm=g=>{if(s>0)g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.38;o.material.depthWrite=false;o.castShadow=false}})};const g=G(null,120,0,s*5.6);const name=s<0?'새싹':'달빛',col=s<0?0x3aa858:0x8a5ac8;
    BX(11,2.1,2.3,0xe4e8ee,0,1.0,0,g);BX(11.02,.35,2.32,col,0,.55,0,g);for(const x of[-3.8,-1.9,1.9,3.8])BX(1.3,.7,2.34,MB(0x8ab8d8),x,1.45,0,g);
    const doors=[-1,1].map(d=>{const m=BX(.65,1.7,.08,0x8a98a8,d*.33,.95,-s*1.17,g);return{m,d}});label(name+'역 방면',0,s<0?2.9:1.2,s<0?0:-1.3,g,3,s<0?'#3aa858':'#8a5ac8','#fff');gm(g);
    return{g,s,name,x:120,st:'gap',t:s<0?1:5,open:0,doors}});
  /* 5. 회사 로비 (x 92 ~ 122) */
  ground(92,122,0xe4dcd0);for(let x=94;x<122;x+=2.4)BX(.03,.02,9,0xc8c0b4,x,.012,0);
  BX(30,5,.3,0xc8d4e0,107,2.4,-5.4);for(let x=95;x<121;x+=3.2)BX(2.2,2.6,.04,MB(0xbfe4f4),x,2,-5.22);
  const wet=[{x:98.5,z:-1.4},{x:101.5,z:1.6},{x:103.5,z:-.6}];for(const w of wet){const m=CY(1,1,.02,new THREE.MeshLambertMaterial({color:0x6ab8e8,transparent:true,opacity:.75}),w.x,.02,w.z);m.scale.z=.8;const g=G(null,w.x,0,w.z-.9);BX(.5,.6,.06,0xf0c020,0,.35,0,g);label('미끄럼 주의',w.x,1.05,w.z-.9,null,1.5,'#ffd447')}
  const DX=109,DR=2.3;for(const s of[-1,1]){BX(.3,2.4,2.6,0x8a98a8,DX,1.2,s*(DR+1.3+.15));CY(.1,.1,2.4,0xc8a860,DX,1.2,s*(DR+.12))}
  const door=G(null,DX,0,0);CY(.16,.16,2.5,0xc8a860,0,1.25,0,door);for(let i=0;i<3;i++){const a=G(door);a.rotation.y=i*Math.PI*2/3;BX(DR-.15,2.1,.08,new THREE.MeshLambertMaterial({color:0xbfe4f4,transparent:true,opacity:.55}),(DR-.15)/2,1.15,0,a);BX(DR-.15,.1,.12,0xc8a860,(DR-.15)/2,2.2,0,a);BX(DR-.15,.1,.12,0xc8a860,(DR-.15)/2,.12,0,a)}
  label('회전문',DX,3.2,-1,null,1.4);
  const DESK={x:117,z:-2};BX(2.8,1.1,1,0x8a5a3a,117,.55,-3);BX(3,.1,1.15,0xe8d8b8,117,1.15,-3);label('📋 면접 접수',117,3.2,-3,null,2.4);
  const clerk=person({male:false,age:27,outfit:{top:0xf4f4f4,jacket:0x2a3a5a,bottom:0x2a2a34,skirt:false}});clerk.g.position.set(117,0,-4.1);

  /* ================= 나 ================= */
  const suit=male?{top:0xf2f2f2,jacket:0x233a6a,bottom:0x202028,shoe:0x141418,tie:0x1c3a7a,skirt:false}:{top:0xf2f2f2,jacket:0x233a6a,bottom:0x202028,shoe:0x141418,ribbon:0x1c3a7a};
  const me=person({male,age:24,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:Object.assign({hood:null,cap:null,hat:0,bag:null,costume:null},suit)});
  const P={x:0,z:0,yaw:Math.PI/2,stun:0,safe:0,hold:0,fly:0,sx:0,sz:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.visible=false;scene.add(aim);
  const arrow=new THREE.Mesh(new THREE.ConeGeometry(.28,.7,4),MB(0xffd447));arrow.rotation.z=-Math.PI/2;scene.add(arrow);

  /* ================= 화면 글자 ================= */
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),way=el('way'),goalEl=el('goal'),legend=el('legend'),msg=el('msg'),fade=el('fade');
  legend.textContent='W A S D 걷기 · K 거절 / 훠이 / 타기 / 찍기 / 접수';
  const GOAL=['구덩이를 피해 큰길로! 전단지·비둘기는 가까이서 K','초록불일 때 건너자. 빨간불 무단횡단은 실수!',`<b>${WANT}번</b> 버스가 서면 문 앞에서 K`,`고장 안 난 개찰구에서 K → <b>${DEST}역 방면</b> 열차에 타기`,'젖은 바닥·회전문을 지나 접수대에서 K'];
  let zone=0,fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0,riding=false,jay=false,tid=[];
  const later=(f,ms)=>tid.push(setTimeout(()=>{if(!done)f()},ms));
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const draw=()=>{hud.innerHTML=`<span>🚇 면접 가는 길</span><span>💥 실수 ${fails}</span>`;way.innerHTML=WAY.map((n,i)=>`<i class="${i<zone?'ok':i===zone?'on':''}">${n}</i>`).join('');goalEl.innerHTML=GOAL[zone]};
  const miss=(s,stun)=>{fails++;say(s,1.8);P.safe=1.6;if(stun)P.stun=stun;draw()};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}
  /* 타고 다음 구간으로 */
  function ride(text,x,z,z2,after){riding=true;fade.textContent=text;fade.classList.add('on');later(()=>{P.x=x;P.z=z;zone=z2;camX=x;draw();after&&after()},450);later(()=>{fade.classList.remove('on');riding=false},1500)}
  const NEAR=()=>{
    if(P.hold>0)return{kind:'hold',x:P.x,z:P.z,y:2.9};
    if(zone===0){if(flyer.st!=='off'&&Math.hypot(P.x-flyer.x,P.z-flyer.z)<3)return{kind:'flyer',x:flyer.x,z:flyer.z,y:3.2};
      if(!flockGone&&birds.some(b=>Math.hypot(P.x-b.x,P.z-b.z)<3))return{kind:'birds',x:24,z:0,y:2}}
    if(zone===2&&B.st==='stop'&&Math.hypot(P.x-47.5,P.z+3.6)<2.2)return{kind:'bus',x:47.5,z:-4.4,y:3.2};
    if(zone===3){if(P.x<66){const g=gates.find(g=>!g.open&&Math.abs(P.z-g.z)<1&&P.x>63.8);if(g)return{kind:'gate',g,x:66,z:g.z,y:2.5}}
      else for(const tr of trains)if(tr.open>.9&&Math.abs(P.x-82)<2&&P.z*tr.s>2.2)return{kind:'train',tr,x:82,z:tr.s*4,y:2.6}}
    if(zone===4&&Math.hypot(P.x-DESK.x,P.z-DESK.z)<2)return{kind:'desk',x:117,z:-3,y:3.9};
    return null};
  function act(){
    if(state!=='play'||riding||P.stun>0)return;const n=NEAR();if(!n)return;
    if(n.kind==='hold'){P.hold--;say(P.hold?'죄송해요, 바빠서요! (K '+P.hold+'번 더)':'휴, 빠져나왔다!',1.2);if(!P.hold){flyer.st='off';flyer.t=5}}
    else if(n.kind==='flyer'){flyer.st='off';flyer.t=6;fTag.set('힝…');say('"괜찮아요!" 정중하게 거절했다',1.4)}
    else if(n.kind==='birds'){flockGone=true;birds.forEach(b=>b.fly=.01);say('"훠이! 비켜 줘!"',1.4)}
    else if(n.kind==='bus'){if(B.n===WANT){say('탔다!',1);ride('🚌 부릉부릉… 지하철역으로',62,0,3)}else miss(`이건 ${B.n}번이야! ${WANT}번을 타야 해`,.8)}
    else if(n.kind==='gate'){if(n.g.broken)miss('삑- 고장 난 개찰구였다!',.8);else{n.g.open=1;say('삑! 통과',1)}}
    else if(n.kind==='train'){if(n.tr.name===DEST){say('탔다!',1);ride('🚇 덜컹덜컹… 회사 앞으로',94,0,4)}else miss(`반대 방향이야! ${DEST}역 방면을 타야 해`,.8)}
    else if(n.kind==='desk')finish()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🚇 면접장 도착!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 번도 안 부딪혔다. '}${g==='S'?'여유 있게 도착해 숨까지 골랐다.':g==='A'?'옷매무새를 다듬고 면접장에 들어선다.':g==='B'?'땀을 닦으며 간신히 자리에 앉았다.':'머리는 산발, 그래도 도착은 했다!'}</p>`,'면접장으로',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);tid.forEach(clearTimeout);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight;renderer.setSize(W,H,false);cam.aspect=W/H;cam.fov=cam.aspect<1.5?clamp(2*Math.atan(.6/cam.aspect)*180/Math.PI,46,74):46;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  /* 구간 안에서 걸을 수 있는 곳 */
  function fit(x,z,ox,oz){
    const L=[[-3,0],[30,40],[40,58],[60,89],[92,120]];
    if(zone===0){x=clamp(x,-3,30.6);z=clamp(z,-4,4.3)}
    else if(zone===1){x=Math.max(28,x);z=x>31&&x<39?clamp(z,-2.2,2.2):clamp(z,-4,4.3)}
    else if(zone===2){x=clamp(x,39,57);z=clamp(z,-4.2,4.3);if(x>41.2&&x<45.4&&z<-3.3)z=-3.3}
    else if(zone===3){x=clamp(x,60.6,88);z=clamp(z,-3.4,3.4);
      if((ox-66)*(x-66)<=0||Math.abs(x-66)<.65){const g=gates.find(g=>Math.abs(z-g.z)<.6);if(!g){if(Math.abs(x-66)<.65){x=ox;if(Math.abs(ox-66)<.65)z=oz}}else if(!g.open&&x>65.35&&ox<=65.35)x=65.35}}
    else{x=clamp(x,92.6,120);z=clamp(z,-2.2,4.3);if(Math.abs(x-DX)<DR*.9&&Math.abs(z)>DR-.3)z=Math.sign(z)*(DR-.3);
      if((ox-DX)*(x-DX)<0&&Math.abs(z)>DR)x=ox}
    return[x,z]}

  let camX=0,wide=0;
  function world(dt){
    /* 전단지 아저씨 */
    {const f=flyer,d=Math.hypot(P.x-f.x,P.z-f.z)||.01;let walk=false;
      if(f.st==='off'){f.t-=dt;const tx=10,tz=3.2,e=Math.hypot(tx-f.x,tz-f.z);if(e>.2){f.x+=(tx-f.x)/e*2*dt;f.z+=(tz-f.z)/e*2*dt;walk=true}if(f.t<=0){f.st='wait';fTag.set('전단지 받아 가세요~')}}
      else if(zone===0&&d<5){walk=d>.9;if(walk){f.x+=(P.x-f.x)/d*3.1*dt;f.z+=(P.z-f.z)/d*3.1*dt}
        if(d<1.05&&P.safe<=0&&!P.hold){P.hold=3;miss('📄 붙잡혔다! K 를 3번 눌러 뿌리치자')}}
      f.p.g.position.set(f.x,0,f.z);f.p.g.rotation.y=Math.atan2(P.x-f.x,P.z-f.z);pose(f.p,walk?'walk':'idle',t)}
    /* 비둘기 */
    if(!flockGone&&P.safe<=0&&birds.some(b=>Math.hypot(P.x-b.x,P.z-b.z)<.8)){flockGone=true;birds.forEach(b=>b.fly=.01);miss('🐦 푸드덕! 비둘기 떼에 뒤덮였다',1)}
    for(const b of birds){if(b.fly){b.fly+=dt;if(b.fly>2.5){b.g.visible=false;continue}b.g.position.set(b.x+Math.cos(b.ph)*b.fly*3,b.fly*3.4,b.z+Math.sin(b.ph)*b.fly*3);b.wg.forEach((w,i)=>w.rotation.x=Math.sin(t*26)*(i?-1:1))}
      else b.g.position.y=Math.max(0,Math.sin(t*5+b.ph))*.05}
    /* 신호와 차 */
    sig.t-=dt;if(sig.t<=0){sig.walk=!sig.walk;sig.t=sig.walk?5:4.5;if(sig.walk)jay=false}
    const blink=sig.walk&&sig.t<1.6;
    for(const l of lamps){l.r.material.color.set(sig.walk?0x5a1a1a:0xff4a3a);l.g.material.color.set(sig.walk&&(!blink||Math.sin(t*16)>0)?0x4aff8a:0x1a4a2a)}
    const tag=sig.walk?(blink?'곧 빨간불':'건너세요'):'멈춤';if(lamps.tag!==tag){lamps.tag=tag;lamps.forEach(l=>l.tag.set(tag,sig.walk?(blink?'#e8a020':'#2a9a5a'):'#e84a3a','#fff'))}
    for(const c of cars){let v=7;if(sig.walk){const gap=-c.z*c.dir-4.3;if(gap>=0&&gap<7)v=Math.max(0,(gap-.3)*2.5)}
      for(const o of cars)if(o!==c&&o.x===c.x){const gp=(o.z-c.z)*c.dir;if(gp>0&&gp<3.6)v=0}
      c.z+=c.dir*v*dt;if(c.z*c.dir>14)c.z=-14*c.dir-rnd(0,5)*c.dir;c.v=v;c.g.position.z=c.z}
    if(zone===1){const inRoad=P.x>31.3&&P.x<38.7;
      if(inRoad&&!sig.walk&&!jay){jay=true;miss('🚨 무단횡단! 빨간불이야')}
      for(const c of cars)if(P.safe<=0&&c.v>1.5&&Math.abs(P.x-c.x)<1.15&&Math.abs(P.z-c.z)<1.7){miss('🚗 빵!! 차에 치일 뻔했다',1);P.x=c.x<35?30.2:39.8;break}}
    /* 버스 */
    B.t-=dt;
    if(B.st==='gap'){bus.visible=false;if(B.t<=0){B.i=(B.i+1)%3;B.n=BUSN[B.i];B.st='come';B.x=62;busBody[0].material.color.set(BUSC[B.n]);busTag.set(B.n+'번','#'+BUSC[B.n].toString(16).padStart(6,'0'),'#fff')}}
    else{bus.visible=true;
      if(B.st==='come'){B.x+=(50-B.x)*Math.min(1,dt*2.2)-dt*.8;if(B.x<=50){B.x=50;B.st='stop';B.t=3.6}}
      else if(B.st==='stop'){if(B.t<=0){B.st='leave';B.v=1}}
      else{B.v+=dt*7;B.x-=B.v*dt;if(B.x<40){B.st='gap';B.t=.8}}
      bus.position.x=B.x;bus.scale.setScalar(clamp(Math.min((B.x-40)/3,(62-B.x)/3),.01,1));busDoor.position.x=B.st==='stop'?-2.5:-1.6}
    /* 자전거 */
    bk.t-=dt;if(bk.t<=0&&bk.x>=62){bk.x=58;bk.z=zone===2?clamp(P.z+rnd(-.5,.5),-2.6,3.5):rnd(-2,3)}
    if(bk.x<62){bk.x-=8*dt;if(bk.x<39){bk.x=62;bk.t=rnd(2.5,4)}else if(zone===2&&P.safe<=0&&Math.abs(P.x-bk.x)<.9&&Math.abs(P.z-bk.z)<.7)miss('🚲 따르릉! 자전거에 부딪혔다',.9)}
    bike.visible=bk.x<58.5;bike.position.set(bk.x,0,bk.z);bike.rotation.y=Math.PI;
    /* 개찰구 · 사람들 · 열차 */
    for(const g of gates){g.bar.position.y=g.open?.1:.75;g.bar.visible=!g.open}
    for(const c of crowd){c.z+=c.v*dt;if(Math.abs(c.z)>3.3){c.z=clamp(c.z,-3.3,3.3);c.v*=-1}
      c.p.g.position.set(c.x,0,c.z);c.p.g.rotation.y=c.v>0?0:Math.PI;pose(c.p,'walk',t+c.x);
      if(zone===3&&P.safe<=0&&Math.hypot(P.x-c.x,P.z-c.z)<.75){miss('💢 "앞 좀 보고 다녀요!"',.8);P.x-=.8}}
    for(const tr of trains){tr.t-=dt;
      if(tr.st==='gap'){tr.x=108;if(tr.t<=0){tr.st='come'}}
      else if(tr.st==='come'){tr.x=Math.max(82,tr.x-Math.max(2,(tr.x-82)*1.8)*dt);if(tr.x<=82){tr.st='open';tr.t=4}}
      else if(tr.st==='open'){tr.open=Math.min(1,tr.open+dt*3);if(tr.t<=0)tr.st='close'}
      else if(tr.st==='close'){tr.open=Math.max(0,tr.open-dt*3);if(!tr.open){tr.st='leave';tr.v=2}}
      else{tr.v+=dt*9;tr.x-=tr.v*dt;if(tr.x<52){tr.st='gap';tr.t=3}}
      tr.g.position.x=tr.x;tr.g.visible=zone===3&&tr.st!=='gap'&&tr.x<104&&tr.x>58;tr.doors.forEach(d=>d.m.position.x=d.d*(.33+tr.open*.62))}
    /* 회전문 · 젖은 바닥 */
    door.rotation.y+=dt*1.15;
    if(zone===4){const rx=P.x-DX,rz=P.z,r=Math.hypot(rx,rz);
      if(r<DR&&P.safe<=0)for(let i=0;i<3;i++){const a=door.rotation.y+i*Math.PI*2/3,ax=Math.cos(a),az=-Math.sin(a),pr=clamp(rx*ax+rz*az,0,DR);
        if(Math.hypot(rx-ax*pr,rz-az*pr)<.33){miss('🚪 회전문에 쾅!',.8);P.x=DX+(rx<0?-DR-.5:DR+.5);P.z=0;break}}
      for(const w of wet)if(P.safe<=0&&Math.hypot(P.x-w.x,(P.z-w.z)/.8)<.85){miss('💦 꽈당! 젖은 바닥',1.1);P.fly=1.1}}
    if(zone===3&&P.x>66&&P.x<66.1)say('열차 타는 곳은 오른쪽!',1.2)}

  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;if(P.fly>0)P.fly-=dt;
    let moving=false;
    if(state==='play'&&!riding&&P.stun<=0&&!P.hold){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;const [x,z]=fit(P.x+ix*5*dt,P.z+iz*5*dt,P.x,P.z);P.x=x;P.z=z;P.yaw=Math.atan2(ix,iz)}
      if(zone===0){for(const p of pits)if(P.safe<=0&&Math.hypot(P.x-p.x,P.z-p.z)<.95){miss('🕳 쿵! 구덩이에 빠졌다',1);P.x=p.x-1.8;P.z=p.z}
        if(P.x>29.6){zone=1;say('"큰길이다. 신호를 보자."',1.8);draw()}}
      else if(zone===1&&P.x>40){zone=2;say(`"${WANT}번 버스를 타야 해."`,1.8);draw()}
    }
    if(state==='play')world(dt);
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.x=P.fly>0?-1.2:0;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.22:0;pose(me,moving?'walk':'idle',t);
    ring.position.set(P.x,.06,P.z);
    const n=state==='play'&&!riding?NEAR():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    arrow.visible=state==='play'&&zone<2;arrow.position.set(P.x+2+Math.sin(t*5)*.2,.5,P.z);
    camX+=(P.x-camX)*Math.min(1,dt*5);
    wide+=((zone===3&&P.x>66?1:0)-wide)*Math.min(1,dt*3);
    cam.position.set(camX+.8,9.6+wide*4,8.4+wide*4.6);cam.lookAt(camX+1.4,0,-2.3+wide*2.5);
    sun.position.set(camX-5,13,7);sun.target.position.set(camX,0,0)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[면접 지각]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();
  overlay(`<h2>🚇 면접 지각 대작전</h2><p>면접장까지 가는 길은 멀고도 험하다! 골목, 횡단보도, 버스, 지하철을 지나 회사 접수대까지 가자.<br>늦지 않으려면 덜 부딪혀야 한다.</p><p>W A S D 걷기 · K 거절 / 훠이 / 타기 / 찍기 / 접수<br>구덩이 · 전단지 아저씨 · 비둘기 · 자동차 · 자전거 · 회전문 조심!</p>`,'시작하기',()=>{state='play';say('"늦으면 안 돼!"',1.8)});
  window.__lateDbg={P,keys,act,step,sig,cars,B,trains,gates,flyer,birds,WANT,DEST,draw,setZone(z,x){zone=z;P.x=x;P.z=0;camX=x;P.safe=1;draw()},get zone(){return zone},get state(){return state},get fails(){return fails}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c2_late={title:'면접 지각 대작전',run};
})();
