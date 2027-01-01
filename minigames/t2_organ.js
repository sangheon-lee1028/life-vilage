/* ===== 🧊 장기매매 브로커 게임 — 콜드 박스 (음지 직업 전용 미니게임) =====
 * 밤의 도시에서 냉각 박스를 들고 제한 시간 안에 은신처까지 옮긴다. 길 곳곳이 바리케이드로 막혀 있다.
 * 조작은 이동(W A S D · 휴대폰 조이스틱)뿐이고, K 는 시작·돌아가기. 냉각기는 늘 켜져 있어 소음이 조금 난다.
 *   지형지물(파라솔·차 뒤·골목 구석)의 초록 고리 안에 가만히 서 있으면 자동으로 숨는다(소리는 들린다).
 * 의심도 100% → 30초 추격전(자동으로 뛴다). 빛나는 비상 탈출구에 닿으면 따돌린다. 붙잡히면 끝.
 * 박스 온도는 시간이 갈수록, 부딪힐수록 오른다. 등급: S 4℃ 이하 도착 · A 6℃ 이하 · B 8℃ 이하 · C 그 밖 */
(function(){
const T=2.6,COLS=27,ROWS=37,GOLD=130,CHASE=30;
/* ---- 지도: # 건물 · . 길 · s 계단 ---- */
const G=[];for(let r=0;r<ROWS;r++)G.push(new Array(COLS).fill('#'));
const road=(c0,c1,r0,r1,ch)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)G[r][c]=ch||'.'};
for(const c of[1,9,17,24])road(c,c+1,1,35);
for(const r of[1,9,18,27,34])road(1,25,r,r+1);
road(5,5,3,7);road(13,13,11,15);road(3,7,23,23);road(21,21,20,25);road(11,15,31,31);road(21,21,3,7);road(19,22,14,14);   /* 좁은 골목(전부 막다른 길) */
for(const [c,r] of[[5,6],[13,14],[5,23],[21,23],[13,31],[21,5],[13,9],[13,10]])G[r][c]='s';   /* 계단: 뛰어서 밟으면 박스가 흔들린다 */
/* 바리케이드(b): 큰길 중간을 끊어 미로로 만든다. 넘어갈 수는 없지만 낮아서 시선은 지나간다 */
for(const [c,r] of[[6,1],[12,1],[20,1],[20,9],[6,18],[12,18],[12,27]])road(c,c,r,r+1,'b');                       /* 가로길 */
for(const [c,r] of[[9,14],[24,23],[1,31],[17,31]])road(c,c+1,r,r,'b');   /* 세로길 */
const tx=c=>(c-(COLS-1)/2)*T,tz=r=>(r-(ROWS-1)/2)*T;
const cOf=x=>Math.round(x/T+(COLS-1)/2),rOf=z=>Math.round(z/T+(ROWS-1)/2);
const tile=(r,c)=>(G[r]&&G[r][c])||'#';
const START=[2,35],GOAL=[25,1];
/* 지형지물 [열,행,종류] · 비상 탈출구 [열,행] */
const COVER=[[2,30,'para'],[5,7,'corner'],[9,22,'car'],[10,30,'para'],[5,3,'corner'],[13,15,'corner'],[17,13,'car'],[18,24,'para'],[21,25,'corner'],[1,14,'car'],[25,22,'car'],[14,27,'para'],[7,23,'corner'],[21,7,'corner'],[24,6,'para'],[12,31,'corner'],[2,4,'car'],[18,3,'car']];
const EXITS=[[5,4],[21,21],[13,12],[5,23],[21,4],[15,31]];
/* 순찰차(네모 순환) · CCTV [열,행,기준각,흔드는 각] · 행인(왕복) */
const CARS=[[[3,9],[16,9]],[[1,11],[1,26]],[[11,34],[23,34]],[[13,27],[23,27]],[[24,3],[24,17]],[[9,20],[9,33]]];
const CCTV=[[10,10,0.8,1],[17,19,-2.4,1],[2,9,2.2,.9],[24,28,-.9,.9],[18,2,.2,1],[9,34,-1.6,.8],[18,9,3.1,1],[25,3,0,.9],[10,27,1.6,1],[3,18,1.6,.8]];
const PEDS=[[[4,27],[8,27]],[[13,1],[13,2]],[[21,10],[23,10]],[[2,20],[2,25]],[[25,12],[25,17]],[[11,34],[16,34]],[[14,19],[16,19]]];
const COOL={rate:.042,noise:3,led:.6};

const CSS=`#mgOrgan{position:absolute;inset:0;background:#05060d;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;color:#fff;word-break:keep-all}
#mgOrgan canvas{display:block;width:100%;height:100%}
#mgOrgan .top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:center;gap:10px;padding:max(8px,env(safe-area-inset-top)) 8px 0;pointer-events:none;font-weight:800;text-shadow:0 2px 6px #000}
#mgOrgan .top span{background:rgba(8,10,22,.7);border:1px solid #2a3a6a;border-radius:10px;padding:4px 12px}
#mgOrgan .top .way{display:flex;align-items:center;gap:7px}#mgOrgan .top em{font-style:normal}
#mgOrgan .top .dir{display:inline-block;font-style:normal;font-size:22px;line-height:1;width:22px;text-align:center}
#mgOrgan .side{position:absolute;left:max(8px,env(safe-area-inset-left));top:52px;width:200px;background:rgba(8,10,22,.76);border:1px solid #2a3a6a;border-radius:12px;padding:8px 10px;font-size:13px;pointer-events:none}
#mgOrgan .g{margin:5px 0}#mgOrgan .g b{float:right}
#mgOrgan .bar{clear:both;height:8px;border-radius:5px;background:#1a2040;overflow:hidden}#mgOrgan .bar i{display:block;height:100%;width:0}
#mgOrgan button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:9px 14px;cursor:pointer}
#mgOrgan .msg{position:absolute;left:0;right:0;top:17%;text-align:center;font-size:21px;font-weight:800;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 14px}
#mgOrgan .msg.on{opacity:1}
#mgOrgan .siren{position:absolute;inset:0;pointer-events:none;opacity:0}
#mgOrgan.chase .siren{opacity:1;animation:orgS .5s infinite alternate}
@keyframes orgS{from{box-shadow:inset 0 0 90px rgba(255,40,40,.8)}to{box-shadow:inset 0 0 90px rgba(40,90,255,.8)}}
#mgOrgan .ov{position:absolute;inset:0;background:rgba(3,4,12,.9);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:24px 18px 44px;overflow:auto;box-sizing:border-box}
#mgOrgan .ov>*{max-width:520px;margin:0}#mgOrgan .ov>:first-child{margin-top:auto}#mgOrgan .ov>:last-child{margin-bottom:auto}
#mgOrgan .ov h2{font-size:34px;color:#7ad8ff;text-shadow:0 0 16px #2a8ac8}
#mgOrgan .ov p{line-height:1.65;font-size:16px}
#mgOrgan .ov .go{font-size:21px;padding:13px 38px;background:linear-gradient(90deg,#38c8ff,#9a7aff);color:#06081a;border:0;flex:0 0 auto}
#mgOrgan .touch{display:none}
#mgOrgan .stick{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.28)}
#mgOrgan .stick i{position:absolute;left:36px;top:36px;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.45)}
@media (pointer:coarse){#mgOrgan .touch{display:block}}
@media (max-width:600px){#mgOrgan .side{width:150px;font-size:11px}#mgOrgan .msg{top:31%;font-size:17px}#mgOrgan .top{font-size:12px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgOrganCss')){const s=document.createElement('style');s.id='mgOrganCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgOrgan';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a18);scene.fog=new THREE.Fog(0x070a18,34,70);
  const cam=new THREE.PerspectiveCamera(50,1,.1,140);
  scene.add(new THREE.HemisphereLight(0xb8c4ff,0x3a2c44,1.15));
  const moon=new THREE.DirectionalLight(0xaabcff,.5);moon.position.set(-8,20,6);scene.add(moon);
  const mats={},ML=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 도시 ---- */
  const bcol=[0x2c3468,0x46306a,0x24486a,0x523a62,0x343c64],neon=[0xff3a9a,0x38e8ff,0xffd23a,0x7aff6a];
  const fadeMat={},FM=c=>fadeMat[c]||(fadeMat[c]=new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.2,depthWrite:false}));
  const walls=[];
  BX(COLS*T,.2,ROWS*T,ML(0x4a4e60),0,-.11,0);
  const winM=[MB(0xffe0a0),MB(0x8ab8ff)],sign=neon.map(c=>MB(c));
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    const ch=tile(r,c),x=tx(c),z=tz(r),h=(r*7+c*13)%11;
    if(ch==='s'){for(let k=0;k<3;k++)BX(T,.1+k*.1,T/3,ML(0x6a6a7a),x,(.1+k*.1)/2,z+(k-1)*T/3);continue}
    if(ch==='b'){const side=tile(r,c-1)==='b'||tile(r,c+1)==='b',g=new THREE.Group();g.position.set(x,0,z);if(!side)g.rotation.y=Math.PI/2;scene.add(g);
      for(const px of[-1.1,1.1])BX(.14,1,.14,ML(0x8a8a96),px,.5,0,g);
      for(let k=0;k<6;k++){const bx=-T/2+T/12+k*T/6;BX(T/6,.3,.12,MB(k%2?0x14141a:0xffb020),bx,.85,0,g);BX(T/6,.3,.12,MB(k%2?0xffb020:0x14141a),bx,.4,0,g)}
      BX(.18,.18,.18,MB(0xff3a2a),0,1.12,0,g);continue}
    if(ch!=='#')continue;
    let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(tile(r+a,c+b)!=='#')near=true;
    if(!near)continue;
    const H=2.4+(h%4)*.55,col=bcol[h%5],m=BX(T,H,T,ML(col),x,H/2,z);walls.push({m,x,z,col,extra:[]});
    if(tile(r+1,c)!=='#'){const w=walls[walls.length-1];
      if(h%3!==0)w.extra.push(BX(.55,.4,.05,winM[h%2],x-.5,H*.6,z+T/2+.03),BX(.55,.4,.05,winM[(h+1)%2],x+.5,H*.6,z+T/2+.03));
      if(h%4===1)w.extra.push(BX(1.7,.34,.08,sign[h%4],x,1.35,z+T/2+.05))}
  }
  /* 골목 바닥: 아스팔트 · 보도 · 맨홀 · 웅덩이 */
  {const PX=40,c=document.createElement('canvas');c.width=COLS*PX;c.height=ROWS*PX;const g=c.getContext('2d');g.fillStyle='#3c4052';g.fillRect(0,0,c.width,c.height);
    for(let i=0;i<9000;i++){g.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.2)';g.fillRect((i*137.51)%c.width,(i*71.37)%c.height,2,2)}
    const wall=(r,c)=>r<0||c<0||r>=ROWS||c>=COLS||tile(r,c)==='#';
    for(let r=0;r<ROWS;r++)for(let k=0;k<COLS;k++){if(wall(r,k))continue;const x=k*PX,y=r*PX,W=9;
      const walk=(ax,ay,w,h)=>{g.fillStyle='#646a7e';g.fillRect(ax,ay,w,h);g.fillStyle='rgba(20,22,34,.5)';const hor=w>h;for(let t=0;t<(hor?w:h);t+=10)hor?g.fillRect(ax+t,ay,1.5,h):g.fillRect(ax,ay+t,w,1.5)};
      if(wall(r-1,k))walk(x,y,PX,W);if(wall(r+1,k))walk(x,y+PX-W,PX,W);if(wall(r,k-1))walk(x,y,W,PX);if(wall(r,k+1))walk(x+PX-W,y,W,PX);
      const h=(r*31+k*17)%23;if(h===3){g.fillStyle='#262a38';g.beginPath();g.arc(x+20,y+20,9,0,7);g.fill();g.strokeStyle='#5a6076';g.lineWidth=2;g.stroke()}
      else if(h===7){g.fillStyle=['rgba(90,140,255,.28)','rgba(255,70,160,.22)','rgba(60,220,230,.22)'][(r+k)%3];g.beginPath();g.ellipse(x+20,y+22,16,9,.5,0,7);g.fill()}
      else if(h===11){g.fillStyle='rgba(230,225,200,.4)';g.fillRect(x+17,y+8,5,22)}}
    const f=new THREE.Mesh(new THREE.PlaneGeometry(COLS*T,ROWS*T),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)}));f.rotation.x=-Math.PI/2;f.position.y=.005;scene.add(f)}
  /* 건물: 옥상 난간과 물건, 벽 창문 (가릴 때 함께 사라지게 extra 에 담는다) */
  walls.forEach((w,i)=>{const H=w.m.position.y*2,x=w.x,z=w.z,add=m=>(w.extra.push(m),m),rim=ML(0x8a90b8),unit=ML(0x767c9a),dark=ML(0x1c1e30);
    for(const s of[-1,1]){add(BX(T,.16,.12,rim,x,H+.08,z+s*(T/2-.06)));add(BX(.12,.16,T,rim,x+s*(T/2-.06),H+.08,z))}
    const k=(i*7)%6;if(k===0){add(BX(.9,.4,.7,unit,x,H+.2,z));add(BX(.5,.06,.5,dark,x,H+.43,z))}else if(k===1){add(BX(.8,.7,.8,ML(0x6a4a3a),x+.3,H+.45,z-.2));add(BX(.92,.1,.92,dark,x+.3,H+.85,z-.2))}else if(k===2){add(BX(.1,.9,.1,unit,x-.4,H+.45,z));add(BX(.5,.05,.05,unit,x-.4,H+.8,z))}else if(k===3){add(BX(1,.1,.7,ML(0x2a4a8a),x,H+.12,z))}
    for(const s of[-1,1])for(let j=0;j<2;j++)add(BX(.05,.36,.4,(i+j+(s>0?1:0))%3?dark:winM[(i+j)%2],x+s*(T/2+.026),H*(j?.72:.4),z))});
  /* 가로등 */
  for(const r of[1,9,18,27,34])for(const c of[5,14,21]){const x=tx(c),z=tz(r)-T*.45;BX(.1,2.6,.1,ML(0x3a3e52),x,1.3,z);BX(.4,.14,.4,MB(0xffd890),x,2.66,z);
    const d=new THREE.Mesh(new THREE.CircleGeometry(2,18),MB(0xffc870,{transparent:true,opacity:.09,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.set(x,.03,z+.9);scene.add(d)}
  /* 지형지물 */
  const covers=COVER.map(([c,r,k])=>{const x=tx(c),z=tz(r),g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    if(k==='para'){BX(.09,1.9,.09,ML(0xd8d8e0),.7,.95,-.7,g);const u=new THREE.Mesh(new THREE.ConeGeometry(1.05,.5,8),ML(0x2a8a6a));u.position.set(.7,2,-.7);g.add(u);BX(.9,.6,.9,ML(0x8a8a9a),.7,.3,-.7,g)}
    else if(k==='car'){BX(2,.55,1,ML(0x6a2a3a),0,.45,-.8,g);BX(1.1,.45,.95,ML(0x2a3048),-.1,.95,-.8,g)}
    else{BX(.8,.9,.8,ML(0x2a4a3a),-.8,.45,-.8,g);BX(.6,.5,.6,ML(0x5a4a34),-.1,.25,-.95,g)}
    const ring=new THREE.Mesh(new THREE.RingGeometry(1.15,1.3,28),MB(0x6aff9a,{transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;g.add(ring);
    return{x,z,ring}});
  /* 비상 탈출구(추격 때만 빛난다) · 은신처 */
  const exits=EXITS.map(([c,r])=>{const x=tx(c),z=tz(r);const hole=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.06,18),ML(0x3a3a44));hole.position.set(x,.04,z);scene.add(hole);
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(.7,.9,6,14,1,true),MB(0x6aff9a,{transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));beam.position.set(x,3,z);beam.visible=false;scene.add(beam);return{x,z,beam}});
  const gx=tx(GOAL[0]),gz=tz(GOAL[1]);
  const gbeam=new THREE.Mesh(new THREE.CylinderGeometry(1,1.4,9,16,1,true),MB(0xffd23a,{transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false}));gbeam.position.set(gx,4.5,gz);scene.add(gbeam);
  BX(1.9,.1,1.9,MB(0xffd23a),gx,.06,gz);

  /* ---- 사람 ---- */
  const person=o=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.7,1.1,.4,ML((o.outfit&&o.outfit.top)||0x3a6fb0),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    scene.add(p.g);return p};
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const me=person({male,age:28,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'장기매매 브로커',noProp:true,outfit:{top:0x6a6e86,bottom:0x3a3d52,shoe:0x101014,jacket:null,tie:null,ribbon:null,skirt:false}});
  const box=new THREE.Group();box.position.set(0,.95,.62);me.g.add(box);
  BX(.85,.55,.55,ML(0xe8eef8),0,0,0,box);BX(.9,.12,.6,ML(0x2a5ac8),0,.33,0,box);
  const led=BX(.3,.1,.04,MB(0x38c8ff),0,.02,.3,box);
  const ledLight=new THREE.PointLight(0x38a8ff,0,7,1.6);ledLight.position.set(0,.3,.5);box.add(ledLight);
  const self=new THREE.PointLight(0xdde6ff,1.1,8);self.position.set(0,2.6,0);me.g.add(self);
  const waves=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.93,1,48),MB(0x38c8ff,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;scene.add(m);return m});

  /* ---- 감시자 ---- */
  const coneMesh=(R,half,col)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(R,24,-half,half*2),MB(col,{transparent:true,opacity:.24,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;const g=new THREE.Group();g.add(m);m.rotation.z=-Math.PI/2;scene.add(g);return{g,m}};
  /* yaw 0 = +z 방향 */
  const watchers=[];
  for(const path of CARS){const g=new THREE.Group();scene.add(g);BX(1.2,.55,2.2,ML(0xe8ecf4),0,.5,0,g);BX(1.1,.45,1.1,ML(0x1a2a5a),0,1,-.1,g);
    const l1=BX(.35,.14,.25,MB(0xff3030),-.28,1.3,-.1,g),l2=BX(.35,.14,.25,MB(0x3060ff),.28,1.3,-.1,g);
    watchers.push({k:'car',g,l1,l2,path:path.map(([c,r])=>[tx(c),tz(r)]),i:1,x:tx(path[0][0]),z:tz(path[0][1]),yaw:0,R:8.5,half:.55,rate:58,cone:coneMesh(8.5,.55,0xff5a5a)})}
  for(const [c,r,a,sw] of CCTV){const x=tx(c),z=tz(r);BX(.12,2.8,.12,ML(0x5a6078),x,1.4,z);const head=BX(.3,.3,.6,ML(0xd8dce8),x,2.85,z);BX(.1,.1,.05,MB(0xff2a2a),0,0,.33,head);
    watchers.push({k:'cctv',head,x,z,base:a,sw,ph:(c+r)%6,yaw:a,R:7,half:.42,rate:44,cone:coneMesh(7,.42,0xffc83a)})}
  const clothes=[0x8a3a5a,0x3a6a8a,0x6a6a3a,0x5a3a8a,0x3a7a5a,0x9a6a3a,0x7a7a8a];
  PEDS.forEach((path,i)=>{const p=person({male:i%2===0,age:24+i*5,outfit:{top:clothes[i],bottom:0x2a2e3c}});
    watchers.push({k:'ped',p,path:path.map(([c,r])=>[tx(c),tz(r)]),i:1,x:tx(path[0][0]),z:tz(path[0][1]),yaw:0,R:4,half:.8,rate:28,cone:coneMesh(4,.8,0xb8b8ff)})});
  const cops=[];

  /* ---- 안내 화살표: 평소엔 은신처 쪽 방향(노랑, 길은 직접 찾는다), 추격 중엔 탈출구까지 가는 길(초록) ---- */
  const field=(c0,r0)=>{const d=Array.from({length:ROWS},()=>new Array(COLS).fill(999));d[r0][c0]=0;const q=[[r0,c0]];
    for(let i=0;i<q.length;i++){const [r,c]=q[i];for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+a,nc=c+b;if(tile(nr,nc)==='#'||tile(nr,nc)==='b'||d[nr][nc]<=d[r][c]+1)continue;d[nr][nc]=d[r][c]+1;q.push([nr,nc])}}return d};
  const exitFields=EXITS.map(([c,r])=>field(c,r));
  const chev=new THREE.Shape();[[0,.62],[.62,-.08],[.62,-.5],[0,.18],[-.62,-.5],[-.62,-.08]].forEach(([x,y],i)=>i?chev.lineTo(x,y):chev.moveTo(x,y));
  const chevGeo=new THREE.ShapeGeometry(chev);chevGeo.rotateX(-Math.PI/2);   /* 뾰족한 끝이 -z */
  const arrows=Array.from({length:5},()=>{const g=new THREE.Group();const edge=new THREE.Mesh(chevGeo,MB(0x14100a,{transparent:true,depthTest:false,depthWrite:false}));edge.scale.setScalar(1.28);edge.renderOrder=8;
    const face=new THREE.Mesh(chevGeo,MB(0xffd23a,{transparent:true,depthTest:false,depthWrite:false}));face.renderOrder=9;g.add(edge,face);g.visible=false;scene.add(g);return{g,face,edge}});
  let guideYaw=0;
  function guide(){
    const chase=state==='chase';let d=null,end=[gx,gz];
    if(chase){const r=rOf(P.z),c=cOf(P.x);let best=0;exitFields.forEach((f,i)=>{if(f[r][c]<exitFields[best][r][c])best=i});d=exitFields[best];end=[exits[best].x,exits[best].z]}
    const pts=[[P.x,P.z]];let r=rOf(P.z),c=cOf(P.x);
    for(let i=0;i<8&&d&&d[r]&&d[r][c]>0&&d[r][c]<999;i++){const n=[[r+1,c],[r-1,c],[r,c+1],[r,c-1]].find(([a,b])=>d[a]&&d[a][b]===d[r][c]-1);if(!n)break;[r,c]=n;pts.push([tx(c),tz(r)])}
    if(pts.length<2)pts.push(end);
    /* 길을 따라 일정한 간격으로 놓고 앞으로 흘린다 */
    const at=len=>{for(let i=1;i<pts.length;i++){const [ax,az]=pts[i-1],[bx,bz]=pts[i],L=Math.hypot(bx-ax,bz-az);if(len<=L&&L>0)return[ax+(bx-ax)*len/L,az+(bz-az)*len/L,Math.atan2(bx-ax,bz-az)];len-=L}return null};
    const flowK=(clock*(chase?2.2:1.2))%1,show=chase?5:3;
    arrows.forEach((a,i)=>{const len=1.7+(i+flowK)*1.9,q=state!=='over'&&i<show&&at(len);a.g.visible=!!q;if(!q)return;
      a.g.position.set(q[0],.14,q[1]);a.g.rotation.y=q[2]+Math.PI;a.g.scale.setScalar(i===0?1.15:1-i*.08);
      const o=(i===0?flowK:1)*(1-(i+flowK)/6.5);a.face.material.opacity=Math.max(0,o);a.edge.material.opacity=Math.max(0,o*.55);a.face.material.color.setHex(chase?0x5aff8a:0xffd23a)});
    const head=at(Math.min(4,Math.hypot(pts[pts.length-1][0]-P.x,pts[pts.length-1][1]-P.z)))||[end[0],end[1]];
    guideYaw=Math.atan2(head[0]-P.x,-(head[1]-P.z));   /* 화면 위쪽(북)이 0 */
    dirE.style.transform=`rotate(${guideYaw}rad)`;dirE.style.color=chase?'#5aff8a':'#ffd23a';
  }

  /* ---- 화면 ---- */
  const div=(cls,html,par)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html||'';(par||wrap).appendChild(d);return d};
  div('siren');
  const top=div('top','<span class="tm"></span><span class="way"><i class="dir">⬆</i><em class="ds"></em></span><span class="st"></span>');
  const side=div('side',['temp|🌡️ 박스 온도','sus|👁️ 의심도','bpm|❤️ 심박수'].map(s=>{const [k,n]=s.split('|');return `<div class="g ${k}">${n}<b></b><div class="bar"><i></i></div></div>`}).join('')+'<div class="pay"></div>');
  const msg=div('msg');let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.2};
  const touch=div('touch'),stick=div('stick','<i></i>',touch);

  /* ---- 상태 ---- */
  const P={x:tx(START[0]),z:tz(START[1]),yaw:Math.PI,temp:2,sus:0,bpm:72,hidden:false,inv:0,jolts:0,chases:0,warm:2};
  let time=GOLD,state='ready',chaseT=0,clock=0,shake=0,end=null,lastTile='';
  cam.position.set(P.x,13,P.z+8);
  const keys={};let joy={x:0,y:0};
  const kmap={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
  const kd=e=>{if(!kmap[e.code])return;keys[kmap[e.code]]=1;if(state!=='over'){e.preventDefault();e.stopPropagation()}};
  const ku=e=>{if(kmap[e.code])keys[kmap[e.code]]=0};
  const blur=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/44);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  function overlay(html,btn,cb){const o=div('ov',html+`<button class="go">${btn}</button>`);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};
    const kk=e=>{if((e.code==='KeyK'||e.code==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('.go').onclick=go}

  /* ---- 판정 ---- */
  const solid=(x,z)=>{const R=.42;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const r=rOf(z)+a,c=cOf(x)+b;if(tile(r,c)!=='#'&&tile(r,c)!=='b')continue;
    const nx=Math.max(tx(c)-T/2,Math.min(x,tx(c)+T/2)),nz=Math.max(tz(r)-T/2,Math.min(z,tz(r)+T/2));if((x-nx)**2+(z-nz)**2<R*R)return true}return false};
  const sight=(ax,az,bx,bz)=>{const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.6);for(let i=1;i<n;i++){const k=i/n;if(tile(rOf(az+(bz-az)*k),cOf(ax+(bx-ax)*k))==='#')return false}return true};
  const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
  const noiseR=()=>COOL.noise;

  /* 추격용 길 찾기: 주인공 칸에서 퍼지는 거리표 */
  let dist=null,distT=0;
  function flow(){const d=Array.from({length:ROWS},()=>new Array(COLS).fill(999));const pr=rOf(P.z),pc=cOf(P.x);if(tile(pr,pc)==='#')return;d[pr][pc]=0;const q=[[pr,pc]];
    for(let i=0;i<q.length;i++){const [r,c]=q[i];for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+a,nc=c+b;if(tile(nr,nc)==='#'||tile(nr,nc)==='b'||d[nr][nc]<=d[r][c]+1)continue;d[nr][nc]=d[r][c]+1;q.push([nr,nc])}}dist=d}

  function startChase(){
    state='chase';chaseT=CHASE;P.sus=100;P.chases++;wrap.classList.add('chase');exits.forEach(e=>e.beam.visible=true);
    say('🚨 발각! 초록 빛기둥 비상 탈출구로 따돌려라!',3.5);
    flow();
    /* 경찰은 가장 가까운 탈출구로 가는 길을 비워 두고 나타난다(피할 길이 늘 있게) */
    const near=exits.map(e=>[rOf(e.z),cOf(e.x)]).sort((a,b)=>dist[a[0]][a[1]]-dist[b[0]][b[1]])[0],way=[near];
    for(let [r,c]=near,d=dist[r][c];d>0&&d<999;d--){[r,c]=[[r+1,c],[r-1,c],[r,c+1],[r,c-1]].find(([a,b])=>dist[a]&&dist[a][b]===d-1);way.push([r,c])}
    const far=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(dist[r][c]>=8&&dist[r][c]<=13&&!way.some(([a,b])=>Math.abs(a-r)+Math.abs(b-c)<4))far.push([r,c]);
    for(let i=0;i<2&&far.length;i++){const [r,c]=far.splice(Math.floor(far.length*(i?.8:.15)),1)[0];const p=person({male:true,age:35,outfit:{top:0x1a2a5a,bottom:0x141c38,cap:0x1a2a5a}});cops.push({p,x:tx(c),z:tz(r),yaw:0})}
  }
  function endChase(){state='play';wrap.classList.remove('chase');exits.forEach(e=>e.beam.visible=false);cops.splice(0).forEach(c=>scene.remove(c.p.g));P.sus=35;P.inv=3;say('🕳️ 따돌렸다! 잠시 숨을 고르자',2.6)}

  function finish(ok,why){
    if(end)return;state='over';wrap.classList.remove('chase');
    const temp=Math.round(P.temp*10)/10,rate=!ok?0:temp<=4?1:Math.max(.3,1-(temp-4)/6*.7),pay=Math.round(3000*rate/10)*10;
    const grade=!ok?'C':temp<=4?'S':temp<=6?'A':temp<=8?'B':'C';
    const score=ok?Math.round(1000*rate+Math.max(0,time)*4+(P.chases?0:300)):100;
    end={score,grade,stats:{escaped:ok,delivered:ok,temp,pay,chases:P.chases,jolts:P.jolts,left:Math.round(Math.max(0,time)),arrested:why==='arrest'}};
    const T1={arrest:['🚔 체포','추격을 따돌리지 못했다. 박스는 압수됐고 손목에 수갑이 채워졌다.'],time:['⏱️ 골든타임 초과','약속 시간이 지났다. 화물은 버려지고 조직의 연락이 끊겼다.'],temp:['🌡️ 화물 손상','박스 안 온도가 10℃를 넘었다. 화물은 쓸 수 없게 됐다.']};
    const [h,p]=ok?['🧊 전달 완료',`도착 온도 ${temp}℃. 말없이 봉투가 건너왔다.`]:T1[why];
    setTimeout(()=>overlay(`<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:32px;color:#ffd23a">${grade}</b><br>검은돈 <b>+${pay.toLocaleString()}만원</b> · 추격 ${P.chases}번 · 박스 충격 ${P.jolts}번</p><p style="color:#ff9aa8">📉 도덕성·평판 하락 — ${ok?'한 번 받은 돈은 다음 일을 거절할 수 없게 만든다.':'이 길에는 실패를 눈감아 줄 사람이 없다.'}</p>`,'돌아가기',done),600);
  }
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  function jolt(amount,why){if(P.inv>0)return;P.temp+=amount;P.jolts++;P.inv=1.2;shake=.3;say(`📦 ${why} 박스가 흔들렸다! 온도 +${amount}℃`,1.6)}
  const moveTo=(w,dt,spd)=>{const t=w.path[w.i],dx=t[0]-w.x,dz=t[1]-w.z,L=Math.hypot(dx,dz);if(L<.15){w.i=(w.i+1)%w.path.length;return}w.x+=dx/L*spd*dt;w.z+=dz/L*spd*dt;w.yaw+=angDiff(Math.atan2(dx,dz),w.yaw)*Math.min(1,dt*6)};

  function step(dt){
    clock+=dt;
    const live=state==='play'||state==='chase';
    if(live){
      time-=dt;P.inv-=dt;
      let ix=(keys.r||0)-(keys.l||0)+joy.x,iz=(keys.d||0)-(keys.u||0)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.moving=L>.12;const run=P.moving&&state==='chase';
      const sp=run?(P.bpm>165?5.6:6.6):4;
      const nx=P.x+ix*sp*dt,nz=P.z+iz*sp*dt;let hit=false;
      if(!solid(nx,P.z))P.x=nx;else hit=true;if(!solid(P.x,nz))P.z=nz;else hit=true;
      if(P.moving)P.yaw+=angDiff(Math.atan2(ix,iz),P.yaw)*Math.min(1,dt*13);
      const tk=rOf(P.z)+','+cOf(P.x),ch=tile(rOf(P.z),cOf(P.x));
      if(run&&hit)jolt(.6,'벽에 부딪혀');
      if(tk!==lastTile){if(ch==='s')jolt(run?1:.5,'계단에 걸려');lastTile=tk}
      /* 심박수 */
      P.bpm+=((run?185:state==='chase'?130:P.moving?96:70)-P.bpm)*Math.min(1,dt*(run?.22:.3));
      if(run&&P.bpm>165&&Math.random()<dt*.22)jolt(.4,'숨이 차 비틀거려');
      /* 온도 */
      P.temp=Math.max(1,P.temp+COOL.rate*dt);
      /* 은신 */
      P.hidden=!P.moving&&covers.some(c=>Math.hypot(c.x-P.x,c.z-P.z)<1.6);
    }
    /* 감시자 */
    const nr=noiseR();let gain=0;
    for(const w of watchers){
      if(w.k==='car'){if(state!=='ready')moveTo(w,dt,3.1);w.g.position.set(w.x,0,w.z);w.g.rotation.y=w.yaw;const f=Math.floor(clock*4)%2;w.l1.visible=!f;w.l2.visible=!!f}
      else if(w.k==='cctv'){w.yaw=w.base+Math.sin(clock*.55+w.ph)*w.sw;w.head.rotation.y=w.yaw}
      else{if(state!=='ready')moveTo(w,dt,1.2);w.p.g.position.set(w.x,0,w.z);w.p.g.rotation.y=w.yaw;pose(w.p,'walk',clock*.8+w.x)}
      w.cone.g.position.set(w.x,.08,w.z);w.cone.g.rotation.y=w.yaw;
      let seen=false,heard=0;
      if(state==='play'){
        const d=Math.hypot(P.x-w.x,P.z-w.z);
        if(!P.hidden&&d<w.R*(1+COOL.led*.12)&&Math.abs(angDiff(Math.atan2(P.x-w.x,P.z-w.z),w.yaw))<w.half&&sight(w.x,w.z,P.x,P.z)){seen=true;gain+=w.rate*(1.35-d/w.R*.6)}
        if(nr>0&&d<nr){heard=1-d/nr;gain+=(4+heard*9)*(w.k==='cctv'?.4:1)}
      }
      w.cone.m.material.opacity=seen?.55:.24;
    }
    if(state==='play'){
      P.sus=Math.max(0,Math.min(100,P.sus+(gain?gain:-(P.hidden?11:5))*dt));
      if(P.sus>=100&&P.inv<=1.2)startChase();
    }else if(state==='chase'){
      chaseT-=dt;distT-=dt;if(distT<=0){flow();distT=.25}
      for(const c of cops){const r=rOf(c.z),cc=cOf(c.x);let tx2=P.x-c.x,tz2=P.z-c.z;
        if(Math.hypot(tx2,tz2)>2.4&&dist){let best=null,bd=dist[r]?dist[r][cc]:999;for(const [a,b] of[[1,0],[-1,0],[0,1],[0,-1]]){if(dist[r+a]&&dist[r+a][cc+b]<bd){bd=dist[r+a][cc+b];best=[r+a,cc+b]}}
          if(best){tx2=tx(best[1])-c.x;tz2=tz(best[0])-c.z}}
        const L=Math.hypot(tx2,tz2)||1,v=(CHASE-chaseT<1.5?0:5)*dt;c.x+=tx2/L*v;c.z+=tz2/L*v;c.yaw=Math.atan2(tx2,tz2);
        c.p.g.position.set(c.x,0,c.z);c.p.g.rotation.y=c.yaw;pose(c.p,'walk',clock*1.6);
        if(Math.hypot(P.x-c.x,P.z-c.z)<.9)finish(false,'arrest')}
      if(state==='chase'){if(exits.some(e=>Math.hypot(P.x-e.x,P.z-e.z)<1.3))endChase();else if(chaseT<=0)finish(false,'arrest')}
    }
    if(state==='play'||state==='chase'){
      if(Math.hypot(P.x-gx,P.z-gz)<1.5&&state==='play')finish(true);
      else if(P.temp>=10){P.temp=10;finish(false,'temp')}
      else if(time<=0)finish(false,'time');
    }
    /* 모습 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.scale.y=P.hidden?.72:1;
    pose(me,P.moving&&state!=='over'?'walk':'idle',clock*(state==='chase'?1.7:1));
    if(me.arms&&me.arms[0]){me.arms[0].rotation.x=-1.15;me.arms[1].rotation.x=-1.15}
    ledLight.intensity=COOL.led*(.85+Math.sin(clock*9)*.15);
    waves.forEach((w,i)=>{const k=(clock*.8+i/3)%1;w.position.set(P.x,.1+i*.004,P.z);w.scale.setScalar(Math.max(.01,nr*k));w.material.opacity=nr>0?(1-k)*.55:0});
    covers.forEach(c=>c.ring.material.opacity=Math.hypot(c.x-P.x,c.z-P.z)<1.6?(P.hidden?.95:.65):.25);
    exits.forEach(e=>{if(e.beam.visible)e.beam.material.opacity=.25+Math.sin(clock*8)*.12});
    for(const w of walls){const fade=w.z>P.z+.8&&w.z<P.z+9&&Math.abs(w.x-P.x)<5;if(fade!==w.f){w.f=fade;w.m.material=fade?FM(w.col):ML(w.col);w.extra.forEach(x=>x.visible=!fade)}}
    shake=Math.max(0,shake-dt);const k=Math.min(1,dt*6);
    cam.position.x+=(P.x-cam.position.x)*k;cam.position.z+=(P.z+8-cam.position.z)*k;cam.position.y=13;
    cam.lookAt(cam.position.x+(Math.random()-.5)*shake,0,cam.position.z-7.6+(Math.random()-.5)*shake);
    hud(nr);guide();
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  const set=(k,pct,txt,col)=>{const e=side.querySelector('.'+k);e.querySelector('b').textContent=txt;const i=e.querySelector('i');i.style.width=Math.max(0,Math.min(100,pct))+'%';i.style.background=col};
  const tmE=top.querySelector('.tm'),dsE=top.querySelector('.ds'),dirE=top.querySelector('.dir'),stE=top.querySelector('.st'),payE=side.querySelector('.pay');
  function hud(nr){
    const t=Math.max(0,Math.ceil(time));
    tmE.textContent=state==='chase'?`🚨 추격 ${Math.ceil(chaseT)}초`:`⏱️ ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
    dsE.textContent=state==='chase'?'탈출구':`은신처 ${Math.round(Math.hypot(P.x-gx,P.z-gz))}m`;
    stE.textContent=P.hidden?'🫥 은신 중':state==='chase'?'🏃 질주':'🚶 이동';
    set('temp',P.temp*10,P.temp.toFixed(1)+'℃',P.temp<=4?'#38c8ff':P.temp<=7?'#ffd23a':'#ff4a4a');
    set('sus',P.sus,Math.round(P.sus)+'%',P.sus<50?'#7aff6a':P.sus<80?'#ffb03a':'#ff3a3a');
    set('bpm',(P.bpm-60)/1.3,Math.round(P.bpm),P.bpm>150?'#ff4a6a':'#c87aff');

    payE.innerHTML=`💰 예상 보상 <b>${P.temp<=4?100:Math.round(Math.max(.3,1-(P.temp-4)/6*.7)*100)}%</b>`;
  }
  function frame(now){
    if(cleaned)return;
    if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);renderer.render(scene,cam);raf=requestAnimationFrame(frame)}
  wrap.__test={P,step:n=>step(n),exits,goal:[gx,gz],grid:G,tx,tz,cOf,rOf,keys,get state(){return state},get time(){return time},draw:()=>renderer.render(scene,cam)};
  step(0);raf=requestAnimationFrame(frame);
  overlay(`<h2 class="howh">🧊 콜드 박스</h2><p>해 뜨기 전에 냉각 상자를 노란 빛기둥까지.<br>제한 시간 ${Math.floor(GOLD/60)}분 ${GOLD%60}초.</p><p>W A S D 이동 · 초록 고리에 가만히 서면 숨기<br>시선을 피해라. 부딪히면 흔들리고 10℃면 끝.</p>`,'시작하기 (K)',()=>{state='play';say('🧊 은신처는 북동쪽. 막힌 길은 돌아가라!',3)});
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_organ={title:'콜드 박스',run};
})();
