/* ===== 코어: 렌더러 · 조명 · 상자 · 간판 ===== */
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
/* 장면 만들 때 쓰는 난수: 덩어리마다 같은 씨앗으로 시작해서, 열 때마다 사람 수·자리·생김새가 늘 똑같다 */
let __rs=1;const RND=()=>{__rs=(__rs*1664525+1013904223)>>>0;return __rs/4294967296};
const w3dSeed=n=>{let h=2166136261;for(const c of String(n)){h=Math.imul(h^c.charCodeAt(0),16777619)>>>0}__rs=h||1};
const rand=(a,b)=>a+RND()*(b-a);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
if(!window.THREE){const e=document.querySelector('#err');if(e)e.hidden=false;window.W3D=null;return}

const scene=new THREE.Scene();
scene.background=new THREE.Color(0xbfe4ff);
scene.fog=new THREE.Fog(0xbfe4ff,60,180);
const renderer=new THREE.WebGLRenderer({antialias:true});
const hostW=()=>HOST.clientWidth||innerWidth,hostH=()=>HOST.clientHeight||innerHeight;
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
renderer.setSize(hostW(),hostH());
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
/* ⚡ 성능: 숨겨진 물체(다른 장면 · 다른 장면의 인물)는 매 프레임 위치 행렬 계산을 건너뛴다.
 *  모든 장면이 미리 만들어져 있어 물체가 수십만 개라, 이것만으로 프레임마다 하던 계산이 현재 장면 분량으로 줄어든다.
 *  다시 보이게 되면 그 프레임에 updateMatrix 가 다시 돌아 정상 위치로 계산된다. */
{const _umw=THREE.Object3D.prototype.updateMatrixWorld;THREE.Object3D.prototype.updateMatrixWorld=function(force){if(!this.visible&&this.parent)return;return _umw.call(this,force)}}
HOST.appendChild(renderer.domElement);
/* 화면 가장자리를 아주 살짝 눌러 가운데(주인공)에 눈이 가게 한다. 누르기·끌기는 그대로 통과한다. */
{const v=document.createElement('div');v.style.cssText='position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 130% 110% at 50% 45%,rgba(0,0,0,0) 62%,rgba(30,18,30,.2) 100%)';HOST.appendChild(v)}renderer.domElement.style.cssText='display:block;width:100%;height:100%';
const camera=new THREE.PerspectiveCamera(48,hostW()/hostH(),.1,400);
const hemi=new THREE.HemisphereLight(0xffffff,0x8fbf6a,.78);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1dc,.85);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;
scene.add(sun);scene.add(sun.target);
function sunFocus(cx,cz,ext,h){sun.target.position.set(cx,0,cz);sun.position.set(cx+ext*.7,h||ext*1.1,cz+ext*.55);const s=sun.shadow.camera;s.left=-ext;s.right=ext;s.top=ext;s.bottom=-ext;s.near=1;s.far=ext*4;s.updateProjectionMatrix()}
const SHIFT=window.__W3D_SHIFT||0;   // 화면 중심을 위로 옮기는 기본 비율(아래 패널에 가려지지 않게)
let shX=0,shY=null;                // 게임 화면이 가운데 빈 곳의 중심을 알려 주면 그 값(픽셀)을 쓴다
const applyOffset=()=>{const w=hostW(),h=hostH();if(!w||!h)return;const y=shY!==null?shY:Math.round(h*SHIFT);if(shX||y)camera.setViewOffset(w,h,shX,y,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix()};
const onResize=()=>{const w=hostW(),h=hostH();if(!w||!h)return;camera.aspect=w/h;applyOffset();renderer.setSize(w,h)};
const setShift=(x,y)=>{const nx=Math.round(x),ny=Math.round(y);if(nx===shX&&ny===shY)return;shX=nx;shY=ny;applyOffset()};
if(window.ResizeObserver)new ResizeObserver(onResize).observe(HOST);else addEventListener('resize',onResize);

const matCache={},geoCache={};
const mat=c=>matCache[c]||(matCache[c]=new THREE.MeshLambertMaterial({color:c}));
const bas=c=>matCache['b'+c]||(matCache['b'+c]=new THREE.MeshBasicMaterial({color:c}));
const geo=(w,h,d)=>{const k=w+'_'+h+'_'+d;return geoCache[k]||(geoCache[k]=new THREE.BoxGeometry(w,h,d))};
function box(w,h,d,c,x,y,z,parent,opt){
  const m=new THREE.Mesh(geo(w,h,d),typeof c==='number'?mat(c):c);
  m.position.set(x||0,y||0,z||0);
  if(!(opt&&opt.ns)){m.castShadow=true;m.receiveShadow=true}else m.receiveShadow=true;
  if(parent)parent.add(m);
  return m;
}
const glow=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),bas(c));m.position.set(x,y,z);if(p)p.add(m);return m};

/* 글 점검용: 이 글판을 만든 장면 파일 이름 */
const srcOf=()=>((new Error().stack||'').match(/w3d\/(?!01-core)[\w.-]+\.js:\d+/g)||[]).slice(0,2).join(' ');
/* 글자 간판: 글꼴이 늦게 로드돼도 다시 그린다 */
const SIGNS=[];
function drawSign(s){
  const c=s.cv,x=c.getContext('2d');x.fillStyle=s.bg;x.fillRect(0,0,c.width,c.height);
  if(s.border){x.strokeStyle=s.border;x.lineWidth=8;x.strokeRect(6,6,c.width-12,c.height-12)}
  x.fillStyle=s.fg;x.font=`${Math.round(c.height*s.fs)}px Jua,'Malgun Gothic',sans-serif`;x.textAlign='center';x.textBaseline='middle';
  x.fillText(s.text,c.width/2,c.height/2+4);s.tex.needsUpdate=true;
}
function sign(text,bw,bh,bg,fg,parent,x,y,z,ry,o){
  o=o||{};const cv=document.createElement('canvas');cv.width=256;cv.height=Math.max(32,Math.round(256*bh/bw));
  const tex=new THREE.CanvasTexture(cv);
  const s={cv,tex,text,bg,fg,fs:o.fs||.58,border:o.border};drawSign(s);SIGNS.push(s);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(bw,bh),new THREE.MeshBasicMaterial({map:tex}));
  m.userData.tx=text;m.userData.src=srcOf();m.position.set(x,y,z);if(ry)m.rotation.y=ry;if(parent)parent.add(m);return m;
}
if(document.fonts&&document.fonts.load){document.fonts.load('40px Jua','가나다').then(()=>SIGNS.forEach(drawSign)).catch(()=>{})}

/* ===== 💬 만화 말풍선: 사람이 하는 말은 간판이 아니라 꼬리 달린 풍선으로 =====
 * (x,y,z)는 꼬리 끝(말하는 사람 머리 위). o.who=장면 객체를 주면 (x,z)에 가장 가까운 사람을 찾아 머리를 따라간다.
 * 늘 화면을 마주 본다. '!'로 끝나면 뾰족한 외침, '(…)'로 감싸면 점선 속말.
 * o.s 크기 배율, o.up 꼬리를 늘려 풍선만 위로(겹칠 때), o.tail -1·0·1 꼬리 방향(null 이면 꼬리 없음), o.color 글자색. 돌려주는 것은 그룹(position·visible·scale 그대로 쓰면 된다). */
const BALLOONS=[];
function balloon(text,parent,x,y,z,o){
  o=o||{};const think=/^\(.*\)$/.test(text),t=think?text.slice(1,-1):text,shout=!think&&/!\s*\S{0,2}$/.test(t)&&o.tail!==null;
  const lines=[t];if(t.length>11){const mid=t.length/2;let cut=-1;for(let i=0;i<t.length;i++)if(t[i]===' '&&(cut<0||Math.abs(i-mid)<Math.abs(cut-mid)))cut=i;if(cut>0)lines.splice(0,1,t.slice(0,cut),t.slice(cut+1))}
  const FONT="28px Jua,'Malgun Gothic',sans-serif",mc=document.createElement('canvas').getContext('2d');mc.font=FONT;
  const tw=Math.max(...lines.map(l=>mc.measureText(l).width||l.length*28));
  const bw=Math.ceil(Math.max(48,tw+(shout?54:30))),bh=lines.length*31+(shout?28:18),tail=o.tail===null?0:13+Math.round((o.up||0)/.008),pad=8,cw=bw+pad*2,ch=bh+tail+pad*2;
  const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const tex=new THREE.CanvasTexture(cv);tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
  const draw=()=>{const c=cv.getContext('2d');c.clearRect(0,0,cw,ch);
    const mx=cw/2,my=pad+bh/2,side=o.tail||0;
    const body=()=>{c.beginPath();
      if(shout){const n=Math.max(14,Math.round((bw+bh)/22)),rx=bw/2,ry=bh/2;for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,r=i%2?.84:1,px=mx+Math.cos(a)*rx*r,py=my+Math.sin(a)*ry*r;i?c.lineTo(px,py):c.moveTo(px,py)}}
      else{const x0=pad,y0=pad,x1=pad+bw,y1=pad+bh,r=Math.min(20,bh/2);c.moveTo(x0+r,y0);c.arcTo(x1,y0,x1,y1,r);c.arcTo(x1,y1,x0,y1,r);c.arcTo(x0,y1,x0,y0,r);c.arcTo(x0,y0,x1,y0,r)}
      c.closePath()};
    const tip=()=>{c.beginPath();const bx=mx+side*bw*.18,by=pad+bh-(shout?bh*.14:3);c.moveTo(bx-8,by);c.lineTo(bx+side*10,ch-pad);c.lineTo(bx+8,by);c.closePath()};
    /* 쪽지 팻말: 크림색 바탕 · 갈색 테두리 · 윗줄 띠 · 옅은 그림자. 외침은 뾰족하게, 속말은 점선으로 */
    const fill=shout?'#fff0c4':think?'#f4f1ea':'#fff6df',line=think?'#8a7a6a':'#8a5a34';
    c.lineJoin='round';
    c.save();c.translate(3,5);c.fillStyle='rgba(0,0,0,.26)';body();c.fill();c.restore();
    c.lineWidth=7;c.strokeStyle=line;if(think)c.setLineDash([12,9]);
    body();c.stroke();c.setLineDash([]);if(tail){tip();c.stroke()}
    c.fillStyle=fill;body();c.fill();if(tail){tip();c.fill()}
    if(!shout){c.save();body();c.clip();c.fillStyle=think?'#c8bcae':'#c8784a';c.fillRect(0,0,cw,pad+7);c.restore()}
    c.fillStyle=o.color||(think?'#6a5e5a':'#3a2214');c.font=FONT;c.textAlign='center';c.textBaseline='middle';
    lines.forEach((l,i)=>c.fillText(l,mx,my+(i-(lines.length-1)/2)*31+(shout?2:4)));tex.needsUpdate=true};
  draw();BALLOONS.push(draw);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false,fog:false}));
  const K=.0072;sp.scale.set(cw*K,ch*K,1);sp.renderOrder=1100;   /* 글자·풍선 크기는 K 하나로 */
  if(tail)sp.center.set((cw/2+(o.tail||0)*(bw*.18+10))/cw,pad/ch);else sp.center.set(.5,.5);
  const g=new THREE.Group();g.add(sp);g.position.set(x,y,z);if(o.s)g.scale.setScalar(o.s);g.userData.tx=text;g.userData.src=srcOf();g.userData.at={o:o.who,x,y,z};if(parent)parent.add(g);
  if(o.who){let who=null;const v=new THREE.Vector3();sp.frustumCulled=false;
    sp.onBeforeRender=()=>{if(!who){let best=3;for(const n of o.who.npcs||[]){const d=Math.hypot(n.p.g.position.x-o.who.cx-x,n.p.g.position.z-z);if(d<best){best=d;who=n}}if(!who)return}
      const G=who.p.g,h=G.getObjectByName('hd'),s=G.scale.x||1;
      if(h){h.getWorldPosition(v);v.y+=.62*s}else{v.copy(G.position);v.y+=1.95*s}
      parent.worldToLocal(v);g.position.copy(v)}}
  return g;
}
if(document.fonts&&document.fonts.load)document.fonts.load('30px Jua','가나다').then(()=>BALLOONS.forEach(f=>f())).catch(()=>{});

/* ===== 표면 무늬: 마루·타일·카펫·잔디·모래·돌 등을 작은 그림(캔버스)으로 입혀서 밋밋한 색 대신 질감이 나게 한다 ===== */
const TEXB={},TEXM={};
function patternCanvas(kind,c){
  const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');
  const hex='#'+c.toString(16).padStart(6,'0');x.fillStyle=hex;x.fillRect(0,0,128,128);
  const dk=a=>{x.fillStyle='rgba(0,0,0,'+a+')'},lt=a=>{x.fillStyle='rgba(255,255,255,'+a+')'};
  const R=(a,b,w,h)=>x.fillRect(a,b,w,h);const rnd=RND;
  if(kind==='wood'){for(let i=0;i<4;i++){const y=i*32;(i%2?lt(.05):dk(.05));R(0,y,128,32);dk(.28);R(0,y,128,2);for(let k=0;k<9;k++){dk(.06);R(rnd()*128,y+4+rnd()*24,10+rnd()*40,1)}dk(.22);R((i*53)%128,y,2,32)}}
  else if(kind==='tile'){for(let i=0;i<2;i++)for(let j=0;j<2;j++){((i+j)%2?lt(.05):dk(.03));R(i*64,j*64,64,64)}dk(.22);R(0,0,128,2);R(0,64,128,2);R(0,0,2,128);R(64,0,2,128);lt(.12);R(2,2,60,1)}
  else if(kind==='carpet'){for(let i=0;i<900;i++){(rnd()<.5?dk(.06):lt(.05));R(rnd()*128,rnd()*128,2,2)}}
  else if(kind==='grass'){for(let i=0;i<260;i++){(rnd()<.5?dk(.08):lt(.07));R(rnd()*128,rnd()*128,1+rnd()*2,2+rnd()*3)}}
  else if(kind==='sand'){for(let i=0;i<700;i++){(rnd()<.5?dk(.05):lt(.07));R(rnd()*128,rnd()*128,1,1)}for(let k=0;k<5;k++){dk(.04);R(0,10+k*26,128,2)}}
  else if(kind==='snow'){for(let i=0;i<220;i++){(rnd()<.6?lt(.45):dk(.04));R(rnd()*128,rnd()*128,2,2)}}
  else if(kind==='concrete'){for(let i=0;i<800;i++){(rnd()<.5?dk(.07):lt(.04));R(rnd()*128,rnd()*128,2,2)}dk(.18);R(0,0,128,2);R(0,64,128,1);R(64,0,1,128)}
  else if(kind==='stone'){for(let j=0;j<4;j++)for(let i=0;i<4;i++){const o=(j%2)*16;((i+j)%2?lt(.05):dk(.05));R(i*32-o,j*32,32,32);dk(.22);R(i*32-o,j*32,32,2);R(i*32-o,j*32,2,32)}}
  else if(kind==='asphalt'){for(let i=0;i<1000;i++){(rnd()<.5?dk(.1):lt(.06));R(rnd()*128,rnd()*128,1,1)}}
  else if(kind==='wall'){for(let i=0;i<8;i++){lt(.035);R(i*16,0,8,128)}for(let i=0;i<300;i++){dk(.025);R(rnd()*128,rnd()*128,2,2)}}
  else if(kind==='checker'){for(let i=0;i<4;i++)for(let j=0;j<4;j++){((i+j)%2?dk(.12):lt(.1));R(i*32,j*32,32,32)}}
  else if(kind==='brick'){for(let j=0;j<8;j++){const o=(j%2)*16;for(let i=0;i<5;i++){((i+j)%3?dk(.04):lt(.05));R(i*32-o,j*16,31,15)}}dk(.3);for(let j=0;j<8;j++)R(0,j*16,128,1)}
  return cv;
}
/* w,d: 면의 가로·세로 크기(월드 단위), s: 무늬 한 장이 덮는 크기 */
function surf(kind,c,w,d,s){
  s=s||4;const k=kind+c;
  const base=TEXB[k]||(TEXB[k]=new THREE.CanvasTexture(patternCanvas(kind,c)));
  const t=base.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.max(1,w/s),Math.max(1,d/s));
  if(renderer.capabilities&&renderer.capabilities.getMaxAnisotropy)t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const m=new THREE.MeshLambertMaterial({map:t});m.userData.tint=c;return m;
}

/* 직접 그린 그림판(칠판 글씨, 포스터, 도면 등): draw(ctx,폭,높이)가 그린다. 글꼴이 늦게 와도 다시 그린다 */
const CPS=[];
/* ⚡ 성능: 그림은 '처음 화면에 그려질 때' 그린다. 수천 장의 간판·화면 그림을 시작할 때 전부 그리면 메모리와 로딩 시간이 크게 늘어서. */
const CP_GEO={};
function canvasPlane(pw,ph,cw,ch,draw,parent,x,y,z,ry){
  const tiny=document.createElement('canvas');tiny.width=tiny.height=1;const tex=new THREE.CanvasTexture(tiny);
  const it={cv:null,tex,draw};
  const run=()=>{if(!it.cv){it.cv=document.createElement('canvas');it.cv.width=cw;it.cv.height=ch;tex.image=it.cv}const c=it.cv.getContext('2d');c.clearRect(0,0,cw,ch);draw(c,cw,ch);tex.needsUpdate=true};
  it.run=()=>{if(it.cv)run()};CPS.push(it);
  const gk=pw+'_'+ph,m=new THREE.Mesh(CP_GEO[gk]||(CP_GEO[gk]=new THREE.PlaneGeometry(pw,ph)),new THREE.MeshBasicMaterial({map:tex,transparent:true}));
  m.onBeforeRender=function(){if(!it.cv)run();this.onBeforeRender=function(){}};
  m.userData.dr=[draw,cw,ch];m.userData.src=srcOf();m.position.set(x,y,z);if(ry)m.rotation.y=ry;if(parent)parent.add(m);return m;
}
if(document.fonts&&document.fonts.load)document.fonts.load('40px Jua','가나다').then(()=>CPS.forEach(i=>i.run())).catch(()=>{});
