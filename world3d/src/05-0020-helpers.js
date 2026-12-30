/* ===== 새 장면을 쉽게 만드는 도구 + 장면 등록부 =====
 * 장면 하나 = 한 덩어리(root)를 멀리 떨어진 곳(cx)에 놓은 작은 무대.
 * 등록: SCENES[key] = {root, cx, spots:{stand,sit,bed}, cam:{pos,look}, env:{hemi,sun}, bg, path, tick, sky}
 *   sky:true 면 계절에 맞는 하늘색을 쓰고, bg 가 있으면 그 배경색을 쓴다. path 는 걷기·달리기 경로(닫힌 고리). */
/* ⚡ 장면은 필요할 때 만든다: SCENES 에서 아직 없는 장면을 찾으면 그 장면을 만드는 묶음을 그 자리에서 실행한다(build.py DEFER_TAIL 의 W3DNEED).
 *   SCENES_RAW 는 만들기를 일으키지 않고 '이미 있는지'만 볼 때 쓴다. */
const SCENES_RAW={};
let W3DNEED=null,W3DREC=null,W3DTOUCH=null;
const W3AUGQ={on:false,q:{}};   /* 아직 없는 장면에 기다리는 꾸미기 (05-0180-places-extra.js aug) */
const SCENES=new Proxy(SCENES_RAW,{
  get(t,k){if(typeof k==='string'){if(W3DREC)W3DREC(k,0);if(W3DNEED&&!(k in t))W3DNEED(k);else if(W3DTOUCH)W3DTOUCH(k)}return t[k]},   // W3DTOUCH: 있는 장면이라도 아직 안 한 '꾸미기' 묶음이 있으면 먼저 한다
  /* 같은 장면을 여러 파일이 만들면 원래처럼 '뒤 파일'의 것이 남는다(미뤄 만들어 순서가 바뀌어도). 장면을 비울 때는 delete 로 지운다. */
  set(t,k,v){if(typeof k==='string'){if(W3POSOF[k]>W3POS)return true;W3POSOF[k]=W3POS}t[k]=v;if(W3DREC&&typeof k==='string')W3DREC(k,1);return true}});
const W3POSOF={};
const WALKERS2=[];      // 장면 안에서 걸어 다니는 배경 인물 {p,o,path,d,sp,lane}
let NEXT_CX=600;
function newRoot(){const cx=NEXT_CX;NEXT_CX+=100;const root=new THREE.Group();root.position.x=cx;scene.add(root);root.visible=false;return {root,cx}}
function regScene(key,o){o.key=key;o.float=/^(ocean_|nasa_neutral|film_space|space_|sf_jump|moon_|polar_icebreaker)/.test(key);o.pretty=PRETTY_SCENES.has(key)||key.indexOf('cv_')===0;SCENES[key]=o;return o}
/* ✨ 아이돌 장면과 표지 장면에는 잘생기고 예쁜 사람만 나온다: 아이돌급 얼굴 · 날씬한 몸 · 안경/점/주근깨 없음(나이 · 옷 · 머리색은 그대로) */
const PRETTY_SCENES=new Set(['star_practice','fan_meeting','dressing_room','variety_set','backstage','idol_eval','idol_mv','idol_dome','idol_un','idol_10th','idol_dorm','idol_rooftop','idol_no1_trophy','idol_airport']);
function prettify(s){
  const a=l=>l[Math.floor(RND()*l.length)];s.grade='S';s.body='fit';
  s.look=Object.assign({},s.look,{grade:'S',faceShape:a(['oval','oval','heart']),noseShape:a(['normal','button']),mouthShape:'smile',eyeShape:a(['big','big','round']),eyeTilt:'flat',eyeGap:'normal',browShape:a(['soft','straight','arched']),brow:'normal',ears:'normal',mole:null,glasses:false,freckles:false})}
const Bx=(root)=>(w,h,d,c,x,y,z,opt)=>box(w,h,d,c,x,y,z,root,opt);
const GROUND_KIND={0xa8b890:'grass',0xc9c3b4:'stone',0xbab2a2:'stone',0xe8c878:'sand',0x5a5a62:'asphalt',0xf4f8ff:'snow',0xf2d9a0:'sand',0x6ab85a:'grass',0x8a8a92:'asphalt',0x9aa88a:'grass'};
function ground(root,w,d,c,y,kind){const k=kind||(typeof c==='number'?GROUND_KIND[c]:null);if(k==='snow'&&typeof c==='number')c=new THREE.Color(c).multiply(new THREE.Color(0xdde6f0)).getHex();   /* 눈밭이 하얗게 날아가지 않게 살짝 푸르게 눌러 준다 */const m=new THREE.Mesh(geo(w,1,d),typeof c==='number'?(k?surf(k,c,w,d,7):mat(c)):c);m.position.set(0,(y||0)-.5,0);m.receiveShadow=true;root.add(m);return m}
function meshIn(root,g,m,x,y,z,sh){const o=new THREE.Mesh(g,typeof m==='number'?mat(m):m);o.position.set(x,y,z);if(sh!==false){o.castShadow=true;o.receiveShadow=true}root.add(o);return o}
const coneG={},cylG={},sphG={};
const coneOf=(r,h,n)=>{const k=r+'_'+h+'_'+n;return coneG[k]||(coneG[k]=new THREE.ConeGeometry(r,h,n||4))};
const cylOf=(rt,rb,h,n)=>{const k=rt+'_'+rb+'_'+h+'_'+n;return cylG[k]||(cylG[k]=new THREE.CylinderGeometry(rt,rb,h,n||12))};
const sphOf=(r)=>sphG[r]||(sphG[r]=new THREE.SphereGeometry(r,14,10));
/* 모든 장면이 함께 쓰는 나무: 잎 뭉치를 모은 둥근 나무 */
const TREEG={};function treeClump(k){if(!TREEG[k]){let s=k?29:11;const R=()=>(s=(s*16807)%2147483647)/2147483647,r=k?.72:1.08,a=[[0,0,0,r*.82]];for(let i=0;i<(k?16:30);i++){const t=R()*6.283,u=Math.acos(2*R()-1),m=.75+R()*.35;a.push([Math.sin(u)*Math.cos(t)*r*m,Math.cos(u)*r*.78*m,Math.sin(u)*Math.sin(t)*r*m,r*(.2+R()*.18)])}TREEG[k]=clumpGeo(a)}return TREEG[k]}
function treeIn(root,x,z,s,top,top2){s=s||1;const g=new THREE.Group();g.position.set(x,0,z);root.add(g);meshIn(g,cylOf(.2,.34,2.3,8),0x7a5230,0,1.15,0);const c=new THREE.Group();g.add(c);c.scale.setScalar(s);g.children[0].scale.setScalar(s);g.children[0].position.y=1.15*s;meshIn(c,treeClump(0),top||topMat,0,2.75,0).rotation.y=(x*7+z*3)%6.28;meshIn(c,treeClump(1),top2||top2Mat,.1,3.75,.05).rotation.y=(x*3+z*5)%6.28;return g}
/* 야자수: 마디가 있는 휜 줄기 + 늘어지는 잎 + 코코넛 */
let FROND=null;const frondM={};
function frondGeo(){if(FROND)return FROND;const N=10,pos=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,w=Math.sin(Math.PI*Math.min(1,t*.92+.06))*.36*(i%2?.62:1),y=Math.sin(t*2.2)*.55-t*t*1.0,z=t*2.3;pos.push(-w,y-.1*w,z,0,y+.06,z,w,y-.1*w,z)}
  for(let i=0;i<N;i++){const a=i*3;idx.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return FROND=g}
function palmIn(root,x,z,s){s=s||1;const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);root.add(g);
  const lean=((x*7+z*3)%2?.34:-.34);for(let i=0;i<8;i++){const t=(i+.5)/8,m=meshIn(g,cylOf(.15,.21,.5,9),i%2?0x9a7448:0x84602e,lean*t*t,.23+i*.45,0);m.rotation.z=-lean*t*.3;m.scale.setScalar(1.12-t*.32)}
  const top=new THREE.Group();top.position.set(lean,3.66,0);g.add(top);
  for(let i=0;i<8;i++){const c=i%2?0x3f9a4a:0x54ac50,m=frondM[c]||(frondM[c]=new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide})),f=new THREE.Mesh(frondGeo(),m);f.rotation.order='YXZ';f.rotation.set(i%2?-.32:0,i*Math.PI/4+x,0);f.castShadow=true;top.add(f)}
  for(let i=0;i<3;i++)meshIn(top,sphOf(.17),0x8a5a2a,Math.cos(i*2.1)*.2,-.14,Math.sin(i*2.1)*.2);return g}
/* 침엽수: 층층이 퍼진 가지 */
function pineIn(root,x,z,s,c,snow){s=s||1;const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);root.add(g);meshIn(g,cylOf(.17,.3,1.3,9),0x6a4a2a,0,.65,0);
  [[1.6,1.5,1.6,.84],[1.33,1.42,2.4,.94],[1.02,1.34,3.18,1.04],[.68,1.25,3.95,1.16]].forEach(([r,h,y,k],i)=>{const m=meshIn(g,coneOf(r,h,13),propShade(c||0x2f6f3a,k),0,y,0);m.rotation.y=i*.7+x;
    if(snow)meshIn(g,coneOf(r*.52,h*.52,13),0xf4f8ff,0,y+h*.25,0).rotation.y=m.rotation.y});return g}
function lampIn(root,x,z){const iron=0x42424e;
  propRod(root,.19,.25,.22,iron,x,.11,z);propRod(root,.1,.13,.2,iron,x,.32,z);propRod(root,.06,.085,3.0,iron,x,1.9,z);propRod(root,.1,.1,.08,0x6a6a76,x,3.36,z);
  box(.42,.07,.07,iron,x+.2,3.47,z,root);const hood=new THREE.Mesh(coneOf(.3,.24,14),mat(iron));hood.position.set(x+.4,3.4,z);hood.castShadow=true;root.add(hood);
  glow(.24,.14,.24,0xfff2b0,x+.4,3.22,z,root);propRod(root,.035,.035,.12,iron,x,3.54,z)}
/* 공원 벤치: 널판 좌석·등받이 + 무쇠 옆틀과 팔걸이. 앉는 면 높이 .67 */
function benchIn(root,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);const iron=0x35353d;
  for(const [dz,c] of[[-.235,0x8a5a2b],[0,0x9a6832],[.235,0x8a5a2b]])box(2,.08,.22,c,0,.63,dz,g);
  box(2,.16,.07,0x9a6832,0,.9,-.31,g);box(2,.18,.07,0x8a5a2b,0,1.09,-.34,g);
  for(const dx of[-.93,.93]){box(.09,.6,.09,iron,dx,.3,.27,g);box(.09,1.16,.09,iron,dx,.58,-.29,g);box(.08,.07,.66,iron,dx,.56,0,g,{ns:true});box(.08,.24,.06,iron,dx,.73,.25,g,{ns:true});box(.13,.06,.62,0x6a4424,dx,.87,-.01,g,{ns:true})}
  return g}
/* 건물: 앞면이 +z, 기준점 = 앞면 가운데 바닥 */
function hutIn(root,x,z,w,h,d,wall,roof,o){
  o=o||{};const g=new THREE.Group();g.position.set(x,0,z);if(o.ry)g.rotation.y=o.ry;root.add(g);
  box(w,h,d,wall,0,h/2,-d/2,g);box(w+.6,.4,d+.6,roof,0,h+.2,-d/2,g);
  const cols=Math.max(1,Math.floor((w-1)/2.4));for(let i=0;i<cols;i++){const wx=(i-(cols-1)/2)*2.4;box(1,1,.1,o.win||0x9fd3f2,wx,h*.6,.04,g,{ns:true})}
  if(!o.noDoor)box(1.2,2,.12,o.door||0x6a4a2a,0,1,.05,g);return g}
/* 걷는 길: 닫힌 고리 위의 위치 */
function pathPos(path,d){
  let L=0;const segs=[];for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,len});L+=len}
  d=((d%L)+L)%L;for(const s of segs){if(d<=s.len){const t=d/s.len;return{x:lerp(s.a[0],s.b[0],t),z:lerp(s.a[1],s.b[1],t),yaw:Math.atan2(s.b[0]-s.a[0],s.b[1]-s.a[1])}}d-=s.len}
  return{x:path[0][0],z:path[0][1],yaw:0};
}
/* 배경 인물: 장면에 서 있거나(pose) 길을 걷는다 */
const NPC_SKIN=[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a6e],NPC_HAIR=[0x2b1d14,0x3a2418,0x151517,0x6a3d1e,0x8a5a2b,0x2c3856];
const pick1=a=>a[Math.floor(RND()*a.length)];
/* ⚡ 성능: 장면 인물은 '처음 움직일 때(그 장면이 처음 보일 때)' 몸을 만든다.
 *  장면 수백 개의 인물 수천 명을 시작할 때 다 만들면 로딩이 수 초 걸리고 메모리도 크게 든다.
 *  위치·회전·크기는 바깥 그룹(p.g)에만 걸리므로, 몸을 나중에 그룹 안에 붙여도 똑같이 보인다. */
function lazyPerson(spec,kid){
  const g=new THREE.Group();g.rotation.order='YXZ';g.userData.person=1;const p={g,lazy:true,spec,kid:!!kid};   /* spec 은 밖에 둔다: 가족 자리는 나중에 정해진 모습으로 바꿔 그린다(reskinPerson) */
  p.build=()=>{if(!p.lazy)return p;p.lazy=false;const r=buildPerson(p.spec);const sc=p.g.scale;if(sc.x===1&&sc.y===1&&sc.z===1)sc.copy(r.g.scale);   /* 누가 크기를 정해 두었으면(아이 등) 그 크기를 그대로 쓴다 — 예전과 같은 규칙 */
    while(r.g.children.length)p.g.add(r.g.children[0]);
    p.body=r.body;p.legs=r.legs;p.arms=r.arms;p.head=r.head;p.male=r.male;p.age=r.age;p.mask=r.mask;p.face=r.face;p.tilt=r.tilt;if(kid)kidify(p);blobShadow(p);return p};
  return p}
/* 👕 장면 사람 옷 섞기: 옷을 따로 정하지 않은 사람은 후드 · 카디건 · 줄무늬 따위로, 흔한 정장은 색만 바꾼다. 직업복 · 정해 둔 옷 · 주인공은 그대로. RND 를 쓰지 않아 배치는 안 바뀐다 */
const SUIT_PLAIN=[0x3a3f52,0x3a3a4a,0x2a2a3a,0x2a3a5a,0x3a4a6a];
function varyOutfit(of,casual,key){
  let h=2166136261;for(let i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619)}h>>>=0;
  if(casual){const t=of.top,d=shade(t,.78),v=h%6;
    if(v===1)return {...of,jacket:t,hood:t,cord:0xf0ece0,pocket:true};                  // 후드
    if(v===2)return {...of,top:0xfff4e8,jacket:t,open:true};                            // 카디건
    if(v===3)return {...of,top:0xf4efe4,stripe:d};                                      // 줄무늬
    if(v===4)return {...of,stripe:0x2e4a5a,band:true,armF:'skin'};                      // 반팔 띠 무늬
    if(v===5)return {...of,top:0xf6f2ea,jacket:t,open:true,zip:0xc8ccd4,pocket:true};   // 점퍼
    return of}
  if(of.tie&&of.jacket!=null&&of.jacket===of.bottom&&SUIT_PLAIN.includes(of.jacket)){const c=[of.jacket,0x2c3448,0x5a5e68,0x4a3a30,0x34423c][h%5];
    return {...of,jacket:c,bottom:c,tie:[of.tie,0x2a5a8a,0x8a2a3a,0x3a6a4a][(h>>>8)%4]}}
  return of}
function addNpc(o,x,z,yaw,opt){
  opt=opt||{};const spec={male:opt.male!==undefined?opt.male:RND()<.5,age:opt.age||Math.round(rand(14,26)),look:opt.look||faceTraits(),body:opt.body||(()=>{const r=RND();return r<.16?'fat':r<.4?'fit':'normal'})(),grade:opt.grade||(()=>{const r=RND();return r<.22?'A':r<.78?'B':'C'})(),skin:pick1(NPC_SKIN),hair:opt.hair!==undefined?opt.hair:pick1(NPC_HAIR),outfit:opt.outfit||{top:pick1([0xe0a050,0x6a9a6a,0x8a6ad0,0xd06a6a,0x5a8de0,0xf0a8c0]),bottom:pick1([0x3a4256,0x5a6a98,0x4a4a56]),jacket:null,tie:null,skirt:false,ribbon:null}};
  if(!opt.job)spec.outfit=varyOutfit(spec.outfit,!opt.outfit,o.key+'|'+x+'|'+z+'|'+spec.age+'|'+spec.male);
  if(opt.job){spec.costume=opt.job;if(!opt.age)spec.age=Math.round(rand(24,34));spec.noProp=true;const of=opt.outfit;if(opt.tint&&of)spec.tint=of.jacket!=null?of.jacket:of.top}
  if(o.pretty)prettify(spec);
  const p=lazyPerson(spec,!!(opt.scale&&opt.scale<.7));
  if(opt.fam)(o.fam=o.fam||[]).push({p,role:opt.fam,idx:opt.famIdx||0,g:opt.famG});   // 배우자·우리 아이 자리
  if(opt.scale)p.g.scale.setScalar(opt.scale);scene.add(p.g);p.g.visible=false;
  if(opt.path){WALKERS2.push({p,o,path:opt.path,d:opt.d||rand(0,40),sp:opt.sp||1.6,lane:opt.lane||0,swim:!!opt.swim,y:opt.y,fr:opt.follow})}
  else{const pose=opt.pose||'idle',sit=['sit','study','game','cheers','read'].includes(pose),y=opt.y!==undefined?opt.y:(sit?.54-P_HIP*p.g.scale.x:0);
    placePerson(p,o.cx+x,y,z,yaw||0,pose==='sleep');(o.npcs=o.npcs||[]).push({p,pose,off:RND()*9,fixed:true})}
  return p}

/* glow()/bas() 재질은 같은 색끼리 공유되므로, 색을 바꿔야 하는 메시는 처음 한 번 재질을 복제해서 쓴다 */
function setC(m,hex){if(!m.userData.own){m.material=m.material.clone();m.userData.own=1}m.material.color.setHex(hex)}

/* 06-stage 에서 학교·집이 만들어진 뒤에 실행해야 하는 보강 작업들 */
const LATE=[];
