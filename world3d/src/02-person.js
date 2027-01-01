/* ===== 사람: 성별 · 나이 · 옷 · 동작 =====
 * 13살에서 19살까지 키가 자라고 머리는 작아져요(아이 비율 → 어른 비율). 나이에 맞는 옷: 중학교·고등학교 교복, 대학생 사복, 사회초년생 정장. */
const SKIN_TONES=[0xffdcc0,0xf6cfa8,0xeab88f];
/* ---- 둥근 상자: 어깨선 · 턱선 · 팔다리가 각지지 않게 모서리를 깎는다 ---- */
const RB_CACHE={};
function roundGeo(w,h,d,r){
  const k=[w,h,d,r].join('_');if(RB_CACHE[k])return RB_CACHE[k];
  const sg=a=>Math.max(2,Math.min(12,Math.round(a/(r*.55))));
  const g=new THREE.BoxGeometry(w,h,d,sg(w),sg(h),sg(d)),p=g.attributes.position,n=g.attributes.normal;
  const hx=w/2-r,hy=h/2-r,hz=d/2-r,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const ix=Math.max(-hx,Math.min(hx,x)),iy=Math.max(-hy,Math.min(hy,y)),iz=Math.max(-hz,Math.min(hz,z));
    v.set(x-ix,y-iy,z-iz);const L=v.length();
    if(L>1e-6){v.divideScalar(L);p.setXYZ(i,ix+v.x*r,iy+v.y*r,iz+v.z*r);n.setXYZ(i,v.x,v.y,v.z)}
  }
  return RB_CACHE[k]=g;
}
let RK=1;   // 둥근 정도 배율(사람 몸·머리카락은 낮춰서 옷·머리다운 각을 살린다)
let BODYR=0;   // 1이면 몸(몸통·팔·다리)의 모서리를 더 둥글게
function rbox(w,h,d,c,x,y,z,parent,opt){
  const m=Math.min(w,h,d),r=Math.min(.15+BODYR*.09,m*(.38+BODYR*.11))*RK;
  if(r<.012)return box(w,h,d,c,x,y,z,parent,opt);
  const o=new THREE.Mesh(roundGeo(w,h,d,r),typeof c==='number'?mat(c):c);
  o.position.set(x||0,y||0,z||0);
  if(!(opt&&opt.ns)){o.castShadow=true;o.receiveShadow=true}else o.receiveShadow=true;
  if(parent)parent.add(o);return o;
}
const P_HIP=.7;   // 엉덩이(고관절) 높이: 앉을 때 이 높이가 의자 높이가 된다
function ageLabel(a){return a<=15?'중학생':a<=18?'고등학생':a<=22?'대학생':'사회초년생'}
function outfitFor(age,male){
  if(age<=15)return male?{top:0xf6f6f6,bottom:0x24305a,shoe:0xf0f0f0,tie:0x24305a}
                        :{top:0xf6f6f6,bottom:0x24305a,skirt:true,shoe:0x2a2a2a,ribbon:0xc0392b};
  if(age<=18)return male?{top:0xffffff,jacket:0x1d2b53,bottom:0x2b2b36,shoe:0x2a2a2a,tie:0xb03040}
                        :{top:0xffffff,jacket:0x1d2b53,bottom:0x3a3f6b,skirt:true,shoe:0x2a2a2a,ribbon:0xb03040};
  if(age<=22)return male?{top:0x5a8de0,bottom:0x3a4256,shoe:0xe8e8e8}
                        :{top:0xf0a8c0,bottom:0x5a6a98,skirt:true,shoe:0xe8e8e8};
  return male?{top:0xffffff,jacket:0x3a3f52,bottom:0x2d3148,shoe:0x2a2a2a,tie:0x7a1f2b}
             :{top:0xf6f6f6,jacket:0x3a3f52,bottom:0x3a3f52,skirt:true,shoe:0x2a2a2a};
}
/* o: {male, age, skin, hair, hairStyle} */
function shade(c,f){const r=Math.min(255,Math.round(((c>>16)&255)*f)),g=Math.min(255,Math.round(((c>>8)&255)*f)),b=Math.min(255,Math.round((c&255)*f));return (r<<16)|(g<<8)|b}
const lipC=(skin,top)=>top?shade(0xc06070,.88):shade(0xd27482,.88);
/* 사람마다 얼굴이 다르다: 얼굴형 · 코 · 입 · 눈매 · 눈 간격 · 눈썹 · 귀 · 점 · 안경 · 주근깨 */
function faceTraits(male){
  const P=a=>a[Math.floor(RND()*a.length)];
  return {faceShape:P(['oval','oval','round','long','square','heart']),noseShape:P(['normal','normal','normal','button','long','wide','pointed']),mouthShape:P(['normal','normal','normal','wide','small','smile','pout','neutral']),
    eyeTilt:P(['flat','flat','flat','up','down']),eyeGap:P(['normal','normal','normal','wide','close']),browShape:P(['straight','arched','angry','soft','straight']),ears:P(['normal','normal','normal','normal','big','small']),
    mole:RND()<.12?P(['l','r']):null,glasses:RND()<.15,frame:P([0x2a2a30,0xcc4a4a,0x2a5fa8,0xe8b04a]),freckles:RND()<.1,eyeShape:P(['round','round','narrow','big','sleepy']),brow:P(['thin','normal','normal','thick'])}}
/* 기본 머리색: 검정(짙은 차콜) · 갈색 · 진한 갈색 · 남색. 다른 색은 미용실에서 염색했을 때만 그대로 보인다 (장면에 따로 정한 어르신 흰머리 · 염색 인물은 유지) */
const HAIR_BASE={black:0x2b282e,dark:0x45301f,brown:0x6e4a33,navy:0x2c3856};
function naturalHair(c,dyed){if(dyed&&c!==0x15151a&&c!==0x2b1d14&&c!==0x5a3a22&&c!==0x2c3856)return c;const h={};new THREE.Color(c).getHSL(h);const d=h.h*360,L=h.l,S2=h.s;
  if(S2<.16&&L>.3)return c;   // 흰머리 · 회색
  if(S2>.35&&L>=.4&&(d<8||d>62))return c;   // 염색
  if(d>=190&&d<=265&&S2>=.14)return HAIR_BASE.navy;
  return L<.095?HAIR_BASE.black:L<.19?HAIR_BASE.dark:HAIR_BASE.brown}
/* ===== 두상과 머리카락: 상자 없이 둥근 곡면으로 만든다 ===== */
const sm01=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* 방향(nx,ny,nz) → 두상 겉면의 점. 얼굴 앞은 넓고 평평하게, 정수리와 뒤통수는 둥글게 */
function headPt(nx,ny,nz,sq){
  const front=sm01(0,.6,nz),N=4.2-1.8*Math.max(sm01(.3,.9,ny)*(1-.6*front),sm01(0,.7,-nz));
  const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;
  const k=Math.pow(Math.pow(Math.abs(nx),N)+Math.pow(Math.abs(ny),N)+Math.pow(Math.abs(nz),N),-1/N);let x=nx*k,y=ny*k,z=nz*k;
  if(y<0){const t=y*y;x*=1-(typeof sq==='number'?sq:sq?.13:.25)*t;if(z<0)z*=1-.2*t}
  return [x*.35,.36+y*(y>0?.295:.325),z*.314];
}
function headGeo(sq){
  const C=window.__HEADG||(window.__HEADG={}),key=String(+sq||(sq?1:0));if(C[key])return C[key];
  const g=new THREE.SphereGeometry(1,48,36),a=g.attributes.position;
  for(let i=0;i<a.count;i++){const p=headPt(a.getX(i),a.getY(i),a.getZ(i),sq);a.setXYZ(i,p[0],p[1]-.36,p[2])}
  g.computeVertexNormals();return C[key]=g;
}
/* 머리카락 색: 아래는 짙게 · 위는 밝게 · 가는 결 · 정수리 윤기 → 덩어리로 보이지 않게 */
function hairPaint(g,col,tint){
  const p=g.attributes.position,c=[],base=new THREE.Color(col);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z+.02);
    const m=(tint||1)*(.8+.2*sm01(0,.75,y)+.05*Math.sin(a*23+y*7)+.03*Math.sin(a*51-y*13)+.1*Math.exp(-Math.pow((y-.66-.015*Math.sin(a*9))/.035,2)));
    c.push(Math.min(1,base.r*m),Math.min(1,base.g*m),Math.min(1,base.b*m))}
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;
}
const hairMat=()=>window.__HAIRMAT||(window.__HAIRMAT=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
function gridGeo(nu,nv,fn,wrap){
  const pos=[],idx=[],W=nu+1;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=fn(i/nu,j/nv);pos.push(q[0],q[1],q[2])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  if(wrap){const n=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*W,b=a+nu;const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),L=Math.hypot(x,y,z)||1;n.setXYZ(a,x/L,y/L,z/L);n.setXYZ(b,x/L,y/L,z/L)}}
  return g;
}
/* 이마선 높이: 앞(f) → 관자놀이(t) → 귀 위(e) → 목덜미(b) 를 부드럽게 잇는다. a=0 이 정면, +는 캐릭터의 왼쪽 */
function hairLine(h){
  const K=[[0,h.f],[.55,h.f],[.95,h.t],[1.22,h.s],[1.6,h.e],[2.25,(h.e+h.b)/2],[Math.PI,h.b]];
  return a=>{const w=Math.abs(a);let i=1;while(i<K.length-1&&w>K[i][0])i++;const [a0,y0]=K[i-1],[a1,y1]=K[i],t=sm01(0,1,(w-a0)/(a1-a0));
    return y0+(y1-y0)*t+(h.wave?h.wave*Math.sin(a*13)*(1-sm01(.5,1,w)):0)+(h.slant?h.slant*a*(1-sm01(.6,1.1,w)):0)};
}
/* 두상에 달라붙는 머리: 정수리에서 이마선까지. th(a,v)=두께(v: 0 정수리 → 1 끝선) */
function hairCap(sq,line,th){
  return gridGeo(72,20,(u,v)=>{const a=u*Math.PI*2-Math.PI,yl=line(a),sa=Math.sin(a),ca=Math.cos(a);
    const at=e=>headPt(Math.cos(e)*sa,Math.sin(e),Math.cos(e)*ca,sq);
    let lo=-1.45,hi=Math.PI/2;for(let i=0;i<18;i++){const m=(lo+hi)/2;if(at(m)[1]<yl)lo=m;else hi=m}
    const e=Math.PI/2-(Math.PI/2-hi)*v,p=at(e),nx=p[0]/.1225,ny=(p[1]-.36)/.09,nz=p[2]/.0986,L=Math.hypot(nx,ny,nz)||1;
    let t=th(a,v);if(v>.8)t*=.22+.78*Math.sqrt(Math.max(0,1-Math.pow((v-.8)/.2,2)));
    return [p[0]+nx/L*t,p[1]+ny/L*t,p[2]+nz/L*t]},true);
}
/* 뒤·옆으로 흘러내리는 머리: 겉면과 안면이 둥근 끝단에서 만난다 */
function hairFall(sq,o){
  const a0=o.edge||1.3,a1=Math.PI*2-a0,top=o.top||.6;
  const side=(a,y,s)=>{const sa=Math.sin(a),ca=Math.cos(a);
    const at=e=>headPt(Math.cos(e)*sa,Math.sin(e),Math.cos(e)*ca,false);
    let lo=0,hi=Math.PI/2;if(y>.36){for(let i=0;i<16;i++){const m=(lo+hi)/2;if(at(m)[1]<y)lo=m;else hi=m}}else hi=0;
    const p=at(hi);let x=p[0],z=p[2];const d=clamp((.36-y)/(.36-o.bottom+1e-6),0,1),r=Math.hypot(x,z)||1;
    let rr=r+s+(o.flare||0)*Math.sin(d*Math.PI*.7)-(o.curl||0)*Math.pow(d,3)+(o.wave||0)*Math.sin(y*24+a*5)*Math.min(1,d*3);
    x*=rr/r;z*=rr/r;const low=sm01(.1,-.2,y);x*=1-.22*low;z-=.07*low;return [x,y,z]};
  return gridGeo(56,32,(u,v)=>{const a=a0+(a1-a0)*u,ends=Math.pow(Math.sin(Math.PI*clamp(u,.001,.999)),.35);
    const yb=o.bottom+(o.jag||0)*Math.abs(Math.sin(a*7))+.05*(1-ends)+(o.sideUp||0)*Math.pow(Math.abs(Math.cos(a)),2);
    const th=(o.th||.07)*ends,out=v<=.5,w=out?v*2:(1-v)*2;   // v: 겉면 위→아래, 다시 안면 아래→위
    const y=top+(yb-top)*w,round=Math.sqrt(Math.max(0,1-Math.pow(clamp((w-.86)/.14,0,1),2))),mid=.012+th*.5;
    return side(a,y,out?mid+th*.5*round:mid-th*.5*round)});
}
/* 가닥(꽁지 · 땋은 머리 · 옆머리): 곡선을 따라 굵기가 변하는 둥근 끈 */
function hairLock(pts,rads,flat){
  const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),NS=26,NR=14,F=cv.computeFrenetFrames(NS,false);
  const rad=u=>{const f=u*(rads.length-1),i=Math.min(rads.length-2,Math.floor(f));return rads[i]+(rads[i+1]-rads[i])*(f-i)};
  return gridGeo(NR,NS,(u,v)=>{const c=cv.getPointAt(v),j=Math.round(v*NS),n=F.normals[j],b=F.binormals[j],an=u*Math.PI*2,r=Math.max(.004,rad(v)*(v<.06?.4+v*10:1)*(v>.94?Math.sqrt(Math.max(0,1-Math.pow((v-.94)/.062,2))):1));
    const cx=Math.cos(an)*r,cz=Math.sin(an)*r*(flat||1);return [c.x+n.x*cx+b.x*cz,c.y+n.y*cx+b.y*cz,c.z+n.z*cx+b.z*cz]},true);
}
function hairBall(rx,ry,rz,x,y,z){const g=new THREE.SphereGeometry(1,22,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const px=p.getX(i),py=p.getY(i),pz=p.getZ(i),k=1+.04*Math.sin(Math.atan2(px,pz)*7+py*6);p.setXYZ(i,x+px*rx*k,y+py*ry*k,z+pz*rz*k)}g.computeVertexNormals();return g}
function buildHair(head,st,col,male,sq,fat,pin,idol){
  let clip=false,sidel=false;if(st==='ponytailp'||st==='ponytailpc'){clip=st==='ponytailpc';sidel=true;st='ponytail'}
  idol=idol&&male&&/^(short|swept|sidepart|twoblock|longm)$/.test(st);   // 아이돌 앞머리: 옆가르마에서 이마로 흘러내리는 물결 이마선
  const front=h=>{const f=hairLine(h);return idol?a=>{const y=f(a),w=1-sm01(.62,.95,Math.abs(a));if(!w)return y;const down=.508+.095*Math.exp(-Math.pow((a-.3)/.17,2))+.022*Math.abs(Math.sin(a*8.5+.6));return y+(Math.min(y+.02,down)-y)*w}:f};
  const add=(key,make,tint)=>{const C=window.__HAIRG||(window.__HAIRG={}),k=st+'|'+key+'|'+col+'|'+sq+'|'+(tint||1)+(idol?'|i':'');const g=C[k]||(C[k]=hairPaint(make(),col,tint));const m=new THREE.Mesh(g,hairMat());m.castShadow=true;m.userData.keep=true;if(fat)m.scale.x=1.07;head.add(m);return m};
  const bell=(x,w)=>Math.exp(-Math.pow(x/w,2));
  const cap=(key,h,th,tint)=>add(key,()=>hairCap(sq,front(h),typeof th==='function'?th:()=>th),tint);
  const fall=(key,o,tint)=>add(key,()=>hairFall(sq,o),tint);
  const lock=(key,pts,rads,flat,tint)=>add(key,()=>hairLock(pts,rads,flat),tint);
  const ball=(key,r,p,tint)=>add(key,()=>hairBall(r[0],r[1],r[2],p[0],p[1],p[2]),tint);
  const band=(x,y,z,r,c,rx,rz)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.026,10,24),mat(c||0xff6f9a));m.position.set(x,y,z);m.rotation.x=rx==null?Math.PI/2:rx;m.rotation.z=rz||0;m.userData.keep=true;m.castShadow=true;head.add(m)};
  const M={f:.558,t:.53,s:.43,e:.45,b:.22},Fm={f:.562,t:.505,s:.38,e:.34,b:.2,wave:.012};   // 이마선: 남 · 여
  const vol=(base,front,top)=>(a,v)=>base+(front||0)*bell(a,.9)*bell(v-.78,.28)+(top||0)*bell(v,.55);
  if(st==='spiky'){cap('c',Object.assign({wave:.02,slant:-.02},M),vol(.058,.05,.05));
    for(const [k,pts,r] of[['a',[[-.27,.58,.14],[-.35,.69,.2],[-.46,.74,.28]],[.065,.05,.008]],['b',[[-.12,.6,.24],[-.15,.75,.32],[-.25,.83,.42]],[.07,.05,.008]],['c',[[.04,.6,.25],[.1,.78,.3],[.07,.88,.4]],[.07,.05,.008]],['d',[[.2,.58,.17],[.33,.7,.2],[.45,.76,.27]],[.065,.05,.008]],['e',[[.02,.62,-.08],[.08,.78,-.17],[.14,.84,-.3]],[.07,.05,.008]],['f',[[-.22,.58,-.02],[-.34,.7,-.08],[-.43,.73,-.18]],[.065,.045,.008]],['g',[[.25,.58,-.02],[.36,.68,-.06],[.45,.7,-.15]],[.06,.045,.008]],['h',[[-.1,.6,.3],[-.1,.57,.38],[-.07,.5,.44]],[.05,.035,.006]],['i',[[.12,.6,.3],[.16,.57,.38],[.2,.5,.42]],[.05,.035,.006]]])lock(k,pts,r,.85);return}
  if(st==='short'){cap('c',Object.assign({wave:.016,slant:-.02},M),vol(.052,.04,.028));return}
  if(st==='buzz'){cap('c',{f:.585,t:.555,s:.45,e:.46,b:.26},.016,.92);return}
  if(st==='crew'){cap('c',{f:.585,t:.55,s:.45,e:.46,b:.25},(a,v)=>.028+.03*bell(v,.5)+.012*bell(a,.8)*bell(v-.8,.25));return}
  if(st==='swept'){cap('c',{f:.59,t:.54,s:.42,e:.45,b:.2},vol(.052,.095,.045));return}
  if(st==='regent'){cap('c',{f:.59,t:.545,s:.42,e:.45,b:.2},vol(.048,.14,.04));lock('r',[[-.16,.64,.27],[-.02,.74,.34],[.14,.72,.3],[.2,.66,.22]],[.03,.085,.06,.015],.8);return}
  if(st==='pomade'){cap('c',{f:.59,t:.55,s:.42,e:.45,b:.2},(a,v)=>.046+.055*bell(v-.5,.35)*bell(a,1.1)+.004*Math.sin(a*30));return}
  if(st==='sidepart'){cap('c',{f:.566,t:.52,s:.42,e:.45,b:.2,slant:.05},(a,v)=>.052+.05*bell(a-.35,.8)*bell(v-.7,.3)-.026*bell(a+.62,.07)*sm01(.1,.5,v));return}
  if(st==='twoblock'){cap('s',{f:.6,t:.55,s:.44,e:.45,b:.24},.012,.74);cap('c',{f:.555,t:.58,s:.56,e:.57,b:.47,wave:.015},(a,v)=>.062+.03*bell(a,1)*bell(v-.7,.3));return}
  if(st==='longm'){cap('c',{f:.56,t:.5,s:.38,e:.36,b:.2,wave:.02},vol(.055,.035,.025));fall('f',{bottom:.02,th:.075,curl:.03,edge:1.25,top:.58});return}
  if(st==='manbun'){cap('c',{f:.59,t:.55,s:.43,e:.45,b:.22},.042);ball('b',[.15,.13,.15],[0,.7,-.25]);band(0,.66,-.215,.085,0x2a2a2e,1.05);return}
  if(st==='mohawk'){cap('s',{f:.61,t:.57,s:.45,e:.46,b:.25},.01,.72);lock('m',[[0,.6,.28],[0,.68,.19],[0,.7,-.02],[0,.66,-.19],[0,.53,-.3],[0,.4,-.31]],[.04,.1,.12,.11,.08,.02],.55);return}
  if(st==='curly'||st==='afro'){const big=st==='afro';
    cap('c',{f:.565,t:.52,s:.42,e:.43,b:.2,wave:.014},(a,v)=>big?(.15*(1-.6*sm01(.6,1,v))+.014*Math.sin(a*17)*Math.sin(v*38)):(.05+.016*Math.sin(a*13)*Math.sin(v*27)));
    const n=big?70:48,r=big?.095:.076,out=big?.15:.055;
    for(let i=0;i<n;i++){const ny=1-(i+.5)/n*1.05,an=i*2.39996,h=Math.sqrt(Math.max(0,1-ny*ny)),p=headPt(h*Math.sin(an),ny,h*Math.cos(an),sq);
      const w=Math.abs(Math.atan2(p[0],p[2]));if(p[1]<hairLine({f:.625,t:.57,s:.47,e:.48,b:.26})(w))continue;
      const nx=p[0]/.1225,yy=(p[1]-.36)/.09,nz=p[2]/.0986,L=Math.hypot(nx,yy,nz)||1,rr=r*(.85+.3*((i*7)%5)/5);ball('k'+i,[rr,rr,rr],[p[0]+nx/L*out,p[1]+yy/L*out,p[2]+nz/L*out],.94+.12*((i*3)%4)/4)}
    return}
  if(st==='dread'){cap('c',{f:.565,t:.52,s:.43,e:.44,b:.22},.048);
    for(let i=0;i<22;i++){const a=1.15+i*(Math.PI*2-2.3)/21,r=.35+.015*(i%2),x=Math.sin(a)*r,z=Math.cos(a)*.33;
      lock('d'+i,[[x*.62,.66,z*.6],[x,.52,z],[x*1.1,.3,z*1.08],[x*1.06,.07+.05*(i%3),z*1.1-.03]],[.03,.04,.036,.022],1,.9+.2*(i%2))}
    return}
  /* ---- 여자 ---- */
  const pink=(x,y,z)=>{const m=ball('pin',[.055,.034,.03],[x,y,z]);m.material=mat(0xff6f9a)};
  if(st==='shortf'){cap('c',{f:.555,t:.505,s:.4,e:.34,b:.2,slant:.07,wave:.008},vol(.062,.045,.028));return}
  if(st==='pixie'){cap('c',{f:.558,t:.505,s:.37,e:.4,b:.24,slant:.09,wave:.02},vol(.06,.055,.025));for(const s of[-1,1])lock('p'+s,[[s*.35,.5,.1],[s*.372,.4,.12],[s*.34,.29,.17]],[.035,.028,.004],.45);return}
  if(st==='bob'){cap('c',Fm,vol(.064,.028,.025));fall('f',{bottom:.09,th:.09,flare:.035,curl:.065,edge:1.12,top:.55,sideUp:-.02});return}
  if(st==='bangsbob'){cap('c',{f:.55,t:.52,s:.38,e:.34,b:.2,wave:.006},vol(.064,.038,.025));fall('f',{bottom:.1,th:.095,flare:.03,curl:.07,edge:1.08,top:.55});return}
  if(st==='bobperm'){cap('c',Fm,vol(.07,.028,.035));fall('f',{bottom:.08,th:.12,flare:.09,curl:.05,wave:.026,edge:1.1,top:.56});return}
  cap('c',st==='ponytail'||st==='bun'||st==='twinbun'?Object.assign({},Fm,{s:.42,e:.46,b:.24}):Fm,vol(.056,.03,.026));
  if(st==='ponytail'){lock('t',[[0,.62,-.31],[0,.68,-.45],[0,.45,-.52],[0,.18,-.47],[0,-.04,-.4]],[.07,.13,.115,.075,.008],.75);band(0,.65,-.38,.085,clip?0x3a9a9e:0xff6f9a,.65);
    if(sidel)for(const s of[-1,1])lock('sl'+s,[[s*.3,.5,.22],[s*.37,.36,.2],[s*.37,.22,.18],[s*.34,.1,.14]],[.045,.05,.04,.008],.7);   // 얼굴 옆으로 흘러내린 머리 가닥
    if(clip){for(const [x,y,z,c,rz] of[[-.31,.5,.27,0xe8607a,.5],[-.31,.5,.27,0xe8607a,-.5],[-.355,.43,.22,0x5ab8c4,.5],[-.355,.43,.22,0x5ab8c4,-.5]]){const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.026,.02),mat(c));m.position.set(x,y,z);m.rotation.set(0,-.9,rz);m.userData.keep=true;head.add(m)}}   // 머리핀 두 쌍
    return}
  if(st==='sidepony'){lock('t',[[.3,.55,-.16],[.46,.52,-.15],[.52,.3,-.07],[.48,.08,.02],[.4,-.1,.07]],[.07,.11,.095,.065,.008],.75);band(.4,.54,-.155,.075,0xff6f9a,Math.PI/2,1.1);return}
  if(st==='twin'){for(const s of[-1,1]){lock('t'+s,[[s*.31,.52,-.12],[s*.47,.46,-.1],[s*.49,.24,-.05],[s*.46,.03,0],[s*.43,-.14,.03]],[.06,.095,.09,.06,.008],.78);band(s*.385,.5,-.11,.068,0xff6f9a,Math.PI/2,s*.9)}return}
  if(st==='bun'){ball('b',[.17,.15,.16],[0,.69,-.24]);band(0,.64,-.2,.1,0xff6f9a,1.05);return}
  if(st==='twinbun'){for(const s of[-1,1]){ball('b'+s,[.125,.12,.125],[s*.25,.7,-.07]);band(s*.22,.645,-.065,.072,0xff6f9a,Math.PI/2,-s*.55)}return}
  if(st==='braid'){const P=[[.3,.32,-.2],[.42,.14,-.04],[.42,-.04,.16],[.33,-.2,.34],[.28,-.34,.39],[.25,-.46,.39]],cv=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2])));
    fall('f',{bottom:.24,th:.06,edge:1.4,top:.55});
    for(let i=0;i<14;i++){const c=cv.getPoint(i/13),r=.09-.0036*i,sx=i%2?1:-1;ball('r'+i,[r,r*.92,r*.85],[c.x+sx*r*.28,c.y,c.z])}
    band(.25,-.49,.39,.036,0xff6f9a);lock('e',[[.25,-.49,.39],[.243,-.55,.395],[.238,-.61,.39]],[.04,.034,.004],.8);return}
  if(st==='halfup'){fall('f',{bottom:-.18,th:.07,curl:.025,edge:1.3,top:.56});ball('b',[.12,.1,.11],[0,.68,-.19]);band(0,.645,-.17,.075,0xff6f9a,1.1);return}
  if(st==='layered'){fall('f',{bottom:-.16,th:.075,flare:.035,jag:.1,edge:1.3,top:.56});for(const s of[-1,1])lock('l'+s,[[s*.3,.58,.17],[s*.39,.4,.16],[s*.37,.18,.2],[s*.33,.03,.2]],[.03,.055,.045,.004],.45);return}
  if(st==='curlyf'){fall('f',{bottom:-.14,th:.11,flare:.075,wave:.036,edge:1.22,top:.57,jag:.04});for(const s of[-1,1])lock('l'+s,[[s*.32,.55,.15],[s*.42,.4,.14],[s*.37,.27,.17],[s*.43,.12,.15],[s*.38,-.02,.16]],[.03,.055,.052,.046,.006],.65);return}
  if(st==='hippie'){fall('f',{bottom:-.18,th:.13,flare:.1,wave:.045,jag:.06,edge:1.18,top:.58});
    const m=new THREE.Mesh(new THREE.TorusGeometry(.4,.03,10,64),mat(0xc8a050));m.position.set(0,.6,0);m.rotation.x=Math.PI/2;m.scale.set(1,.93,1);m.userData.keep=true;head.add(m);return}
  fall('f',{bottom:-.2,th:.07,curl:.03,edge:1.3,top:.57});for(const s of[-1,1])lock('l'+s,[[s*.31,.56,.14],[s*.385,.38,.12],[s*.37,.15,.14],[s*.33,-.04,.13]],[.028,.05,.042,.004],.45);
  if(pin)pink(.27,.66,.25);
}
/* 😊 표정: ot·ob 눈 위·아래 열림 · ts 눈꼬리 올림 · lid·ls 눈꺼풀이 덮는 높이·기울기 · by 눈썹 높이 · bt 눈썹 바깥끝 올림 · tilt 고개(+숙임, -치켜듦)
   입: c 입꼬리(+올림) · sk 한쪽만 올림 · open 'grin'·'grit'·'o'. 표정을 안 주면 원래 얼굴 그대로다. */
const EXPR={
  neutral:{c:0},
  happy:{smile:1,by:.014,open:'grin',blush:0xf59aa4},
  sad:{ot:.84,ts:-.012,by:.004,bt:-.028,c:-.022,up:.008,tear:1,tilt:.13},
  tired:{lid:.006,ls:-.006,ob:.85,by:-.008,bt:-.012,c:-.01,bags:1,sweat:1,gape:1,tilt:.11},
  angry:{lid:.02,ls:.022,by:-.018,bt:.038,open:'grit',blush:0xe8705a,tilt:.06},
  arrogant:{lid:.008,ls:.002,iy:-.008,by:-.004,byL:.03,bt:.008,c:-.004,sk:.028,tilt:-.17},
  surprised:{ot:1.22,ob:1.35,ir:.72,by:.032,open:'o',tilt:-.04}
};
const EXPR_LIST=[['neutral','무표정'],['happy','기쁨'],['sad','슬픔'],['tired','지침'],['angry','화남'],['arrogant','오만'],['surprised','놀람']];
/* 이미 만든 사람의 표정만 바꾼다(얼굴 조각 묶음만 새로 그린다) */
function setExpr(p,expr){const f=p&&p.face;if(!f)return;if(!EXPR[expr])expr='neutral';if(f.cur===expr)return;f.cur=expr;
  f.g.children.slice().forEach(m=>{f.g.remove(m);m.geometry.dispose()});sFace(f.g,...f.args,expr);p.tilt=EXPR[expr].tilt||0}
/* 💎 존잘 얼굴: 얼굴 곡면에 딱 붙는 곡선으로 그린 이목구비 */
function sFace(head,male,hair,skin,eyeC,jaw,grade,LK,expr){   /* S(아이돌급) · A(잘생김·예쁨) · B(보통) · C(못생김) */
  const idol=grade==='S';
  const fz=(x,y)=>{const ry=y>.36?.295:.325,v=(y-.36)/ry,t=v<0?v*v:0,u=x/(.35*(1-jaw*t)),k=1-Math.pow(Math.abs(u),4.2)-Math.pow(Math.abs(v),4.2);return .314*Math.pow(Math.max(.02,k),1/4.2)};
  const strip=(x0,x1,top,bot,col,layer)=>{const g=gridGeo(22,4,(u,w)=>{const x=x0+(x1-x0)*u,t=top(x),b=Math.min(t,bot(x)),y=b+(t-b)*w;return [x,y,fz(x,y)+layer]});
    const a=g.attributes.position;if(g.attributes.normal.getZ(Math.floor(a.count/2))<0){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const q=ix[i+1];ix[i+1]=ix[i+2];ix[i+2]=q}g.computeVertexNormals()}
    const m=new THREE.Mesh(g,mat(col));m.userData.keep=true;head.add(m);return m};
  const disc=(cx,cy,rx,ry,col,layer,top,bot)=>strip(cx-rx,cx+rx,x=>{const h=cy+ry*Math.sqrt(Math.max(0,1-Math.pow((x-cx)/rx,2)));return top?Math.min(h,top(x)):h},x=>{const l=cy-ry*Math.sqrt(Math.max(0,1-Math.pow((x-cx)/rx,2)));return bot?Math.max(l,bot(x)):l},col,layer);
  const tone=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t).getHex();
  const dark=shade(hair,idol?.34:.42),EY=.388,ex=idol?.15:.142;
  const E=(expr!=='neutral'&&EXPR[expr])||null;   // 무표정 = 원래 얼굴
  /* 표정에 맞춰 눈꺼풀 곡선 고치기 */
  const lids=(top0,bot0,mid,u,arc)=>{if(!E)return [top0,bot0];
    const top=x=>{let t=mid(x)+(top0(x)-mid(x))*(E.ot||1)+(E.ts||0)*u(x)*Math.sqrt(arc(x));if(E.lid!=null)t=Math.min(t,EY+E.lid+(E.ls||0)*u(x));return t};
    return [top,x=>Math.min(top(x),mid(x)+(bot0(x)-mid(x))*(E.ob||1))]};
  const browD=(s,br)=>x=>E?((s<0&&E.byL!=null)?E.byL:(E.by||0))+(E.bt||0)*(br(x)*2-1):0;
  const smileEye=(cx,w,arc)=>{const y=x=>EY-.008+.032*arc(x);strip(cx-w*.5,cx+w*.5,x=>y(x)+.008+.006*arc(x),x=>y(x)-.006,dark,.0098)};   // 웃는 눈 (반달)
  /* 눈 밑 그늘 · 눈물 · 땀 · 홍조 */
  const extras=(s,cx,bot)=>{if(!E)return;
    if(E.bags){strip(cx-.052,cx+.052,x=>bot(x)-.008,x=>bot(x)-.008-.022*Math.max(0,1-Math.pow((x-cx)/.052,2)),tone(skin,0x7a5a78,.3),.0047)}
    if(E.tear&&s>0){disc(cx+.028,EY-.082,.017,.022,0x7cc4f4,.013);strip(cx+.02,cx+.036,x=>EY-.026,x=>EY-.072,0xa8dcfa,.0125);disc(cx+.022,EY-.076,.005,.007,0xffffff,.0145)}
    if(E.sweat&&s<0){disc(-.262,.355,.019,.024,0x9ad4f8,.012);strip(-.269,-.255,x=>.405-Math.abs(x+.262)*3,x=>.37,0x9ad4f8,.012);disc(-.268,.348,.005,.008,0xffffff,.0135)}
    if(E.blush!=null)disc(s*.205,.278,.05,.02,tone(skin,E.blush,.55),.0038)};
  /* 벌린 입 (웃음 · 이 악물기 · 놀람) */
  const openMouth=(ly,mw,lip)=>{const u=x=>clamp(x/mw,-1,1),q=x=>Math.max(0,1-u(x)*u(x));
    if(E.open==='grin'){const w=mw*1.12,v=x=>clamp(x/w,-1,1),top=x=>ly+.01+.016*Math.pow(Math.abs(v(x)),2.4),bot=x=>ly+.026-.066*Math.sqrt(Math.max(0,1-v(x)*v(x)))-.0*v(x);
      strip(-w,w,x=>top(x)+.005,x=>Math.min(top(x)+.005,bot(x)-.005),shade(lip,.8),.0065);strip(-w*.93,w*.93,top,bot,0x6a2430,.0078);
      strip(-w*.8,w*.8,x=>top(x)-.001,x=>Math.max(bot(x),top(x)-.014),0xfffaf6,.0092);disc(0,ly-.026,mw*.55,.015,0xf07a80,.009,top,bot)}
    else if(E.open==='grit'){const top=x=>ly+.016-.012*u(x)*u(x),bot=x=>ly-.018-.016*u(x)*u(x);
      strip(-mw*1.12,mw*1.12,x=>top(x)+.006,x=>bot(x)-.006,0x5a2028,.0068);strip(-mw*.96,mw*.96,top,bot,0xfaf4ee,.0082);
      strip(-mw*.96,mw*.96,x=>(top(x)+bot(x))/2+.0022,x=>(top(x)+bot(x))/2-.0022,0x8a5a5a,.0094);for(const k of[-.45,0,.45])strip(k*mw-.002,k*mw+.002,top,bot,0x9a6a6a,.0096)}
    else{disc(0,ly-.008,.03,.036,shade(lip,.9),.0068);disc(0,ly-.008,.022,.028,0x5a1c28,.008);disc(0,ly-.024,.014,.008,0xe8707a,.0092)}};
  /* 다문 입 모양 */
  const shut=(ly,mw,line0)=>{if(!E)return line0;const u=x=>clamp(x/mw,-1,1);
    return x=>ly+(E.up||0)+(E.c||0)*Math.pow(Math.abs(u(x)),2)+(E.sk||0)*Math.pow(Math.max(0,u(x)),2)};
  const gape=(ly)=>{if(E&&E.gape){disc(0,ly-.014,.02,.014,0x6a2430,.009)}};
  const es=LK.eyeShape,hk=(es==='narrow'?.84:es==='sleepy'?.8:es==='big'?1.1:1)*(LK.eyeScale||1),tl=LK.eyeTilt==='up'?.007:LK.eyeTilt==='down'?-.009:0;   // 눈 모양 · 눈꼬리 개성
  const mk=LK.mouthShape==='wide'?1.14:LK.mouthShape==='small'?.88:1,nw=LK.noseShape==='wide'?1.25:LK.noseShape==='pointed'?.85:1;
  if(grade==='B'||grade==='C'){
    const ug=grade==='C';
    for(const s of[-1,1]){
      const w=ug?.094:(male?.126:.13),cx=s*(ug?.152:ex),u=x=>clamp((x-cx)*s/(w/2),-1,1),yy=EY-(ug&&s<0?.008:0);   // 못생김: 눈이 작고 짝짝이, 눈꼬리가 처진다
      const mid=x=>yy+(ug?-.008:.004+tl)*u(x),arc=x=>Math.max(0,1-Math.pow(Math.abs(u(x)),2.2));
      const [top,bot]=lids(x=>mid(x)+hk*(ug?.019:(male?.031:.037))*Math.pow(arc(x),.8),x=>mid(x)-hk*(ug?.015:(male?.022:.026))*Math.pow(arc(x),.8),mid,u,arc),sm=E&&E.smile;
      if(sm)smileEye(cx,w,arc);else{
      strip(cx-w/2,cx+w/2,top,bot,0xefeae6,.004);
      const ir=(ug?.02:(male?.029:.033))*((E&&E.ir)||1)*(LK.bold?1.14:1),dy=(E&&E.iy)||0;
      disc(cx,yy+.001+dy,ir,ir,eyeC,.0065,top,bot);disc(cx,yy+dy,ir*.55,ir*.55,0x120d18,.0085,top,bot);disc(cx+.008,yy+.009+dy,ug?.0045:.007,ug?.0045:.007,0xffffff,.011,top,bot);
      strip(cx-w/2,cx+w/2,x=>top(x)+(ug?.01:(male?.009:.011))+(LK.bold?.006:0),x=>top(x)-.002,dark,.0095);}
      extras(s,cx,sm?(x=>EY-.012):bot);
      if(LK.bold&&!male&&!ug)disc(s*.2,.27,.045,.02,0xf6c3c4,.0035);
      if(!male&&!ug&&!sm){const a=cx+s*w*.34,b=cx+s*w*.6,q=x=>clamp((x-a)*s/Math.abs(b-a),0,1);strip(Math.min(a,b),Math.max(a,b),x=>top(a)+.009,x=>top(a)-.01+q(x)*.016,dark,.01)}
      if(ug){strip(cx-w*.5,cx+w*.5,x=>bot(x)-.012*arc(x)-.004,x=>bot(x)-.022*arc(x)-.006,shade(skin,.84),.0046);   // 처진 눈 밑
        strip(cx-w*.55,cx+w*.55,x=>top(x)+.019,x=>top(x)+.011,shade(skin,.86),.0047)}   // 두꺼운 눈두덩
      const b0=cx-s*(ug?.088:.07),b1=cx+s*.074,br=x=>clamp((x-b0)/(b1-b0),0,1);
      const by=x=>ug?.447+.016*(1-br(x))-.022*br(x)*br(x)+.006*Math.sin(br(x)*23):(male?.468:.482)+.012*Math.sin(br(x)*Math.PI*.8),bt=x=>(ug?(male?.036:.024):(male?.019:.012)+(LK.bold?(male?.007:.004):0))*(1-Math.pow(br(x),3)*(ug?.5:1))+.003;
      const bd=browD(s,br);
      strip(Math.min(b0,b1),Math.max(b0,b1),x=>by(x)+bt(x)+bd(x),x=>by(x)+bd(x),shade(hair,ug?.5:(male?.62:.75)),.006);
    }
    if(!ug){strip(.01*nw,.023*nw,x=>.352,x=>.268,shade(skin,.91),.004);disc(0,.246,.032*nw,.022,shade(skin,1.0),.015);
      for(const s of[-1,1])disc(s*.016*nw,.229,.0085,.0055,shade(skin,.74),.0165)}
    else{for(const s of[-1,1])strip(s*.03*nw-.007,s*.03*nw+.007,x=>.34,x=>.268,shade(skin,.88),.0042);   // 넓적한 콧대와 커다란 코끝
      disc(0,.248,.052*nw,.036,shade(skin,.95),.018);for(const s of[-1,1]){disc(s*.045*nw,.238,.024,.022,shade(skin,.93),.0175);disc(s*.026*nw,.223,.013,.0085,shade(skin,.58),.02)}}
    const mw=(ug?.08:(male?.058:.056))*mk,mu=x=>clamp(x/mw,-1,1),fade=x=>Math.max(0,1-Math.pow(Math.abs(mu(x)),2));
    const ly=ug?.158:.162,line=shut(ly,mw,ug?x=>ly-.019*Math.pow(Math.abs(mu(x)),1.7)+.004*Math.sin(mu(x)*3.1):x=>ly+.005*Math.pow(Math.abs(mu(x)),2.2));
    const upC=ug?(male?0xa86a66:0xc0666c):(male?0xc08078:0xd0686e),loC=ug?(male?0xbc8078:0xd47c80):(male?0xd0948a:0xdf8688);
    if(E&&E.open)openMouth(ly,mw,upC);else{gape(ly);
    strip(-mw,mw,x=>line(x)+(ug?.008:(male?.01:.015))*fade(x),line,upC,.0065);
    strip(-mw*.86,mw*.86,line,x=>line(x)-(ug?.033:(male?.014:.021))*fade(x/.86),loC,.0065);
    strip(-mw*1.04,mw*1.04,x=>line(x)+.0028,x=>line(x)-.0028,shade(upC,.55),.0085);}
    if(ug){for(const [x,y,r] of[[-.225,.305,.012],[-.19,.25,.008],[-.245,.235,.007],[.215,.28,.011],[.17,.205,.008],[.09,.565,.009],[-.05,.105,.008]])disc(x,y,r,r,0xd0766a,.0045);   // 여드름
      for(const s of[-1,1]){const a=s*.07,b=s*.115;strip(Math.min(a,b),Math.max(a,b),x=>.226-Math.abs(x-a)*1.1,x=>.219-Math.abs(x-a)*1.1,shade(skin,.87),.0044)}}   // 팔자 주름
    return;
  }
  for(const s of[-1,1]){
    const w=idol?(male?.19:.188):(male?.158:.15),cx=s*ex,u=x=>clamp((x-cx)*s/(w/2),-1,1);   // u: -1 눈 안쪽 → 1 눈꼬리
    const mid=x=>EY+((male?.011:.012)+tl+(idol?.002:0))*u(x),arc=x=>Math.max(0,1-Math.pow(Math.abs(u(x)),male?2.6:2));
    const [top,bot]=lids(x=>mid(x)+hk*(idol?(male?.048:.064):(male?.039:.047))*Math.pow(arc(x),male?.7:.6),x=>mid(x)-hk*(idol?(male?.034:.045):(male?.027:.034))*Math.pow(arc(x),.8),mid,u,arc),sm=E&&E.smile;
    if(sm)smileEye(cx,w*.92,arc);else{
    strip(cx-w/2,cx+w/2,top,bot,idol?0xfaf8f7:0xf3efec,.004);
    const ir=(idol?(male?.048:.055):(male?.036:.039))*((E&&E.ir)||1),ix=cx-s*.004,dy=(E&&E.iy)||0,EY0=EY;
    {const EY=EY0+dy;
    if(idol){   // 아이돌 눈: 진한 테두리 → 따뜻한 홍채 → 아래쪽 맑은 빛 → 큰 반짝임
      disc(ix,EY+.004,ir,ir*1.1,tone(eyeC,0x000000,.45),.0062,top,bot);disc(ix,EY+.002,ir*.84,ir*.93,tone(eyeC,0x8a5a44,.42),.0072,top,bot);
      disc(ix,EY-.02,ir*.58,ir*.34,tone(eyeC,0xd9a27c,.7),.0082,top,bot);disc(ix,EY+.008,ir*.5,ir*.56,0x0c080f,.0092,top,bot);
      disc(ix+.016,EY+.024,male?.0125:.015,male?.0125:.015,0xffffff,.012,top,bot);disc(ix-.017,EY-.014,.0062,.0062,0xffffff,.012,top,bot);if(!male)disc(ix+.022,EY-.004,.0038,.0038,0xffffff,.012,top,bot);
    }else{
      disc(ix,EY+.004,ir,ir*1.08,eyeC,.0065,top,bot);disc(ix,EY+.002,ir*.55,ir*.62,0x120d18,.0085,top,bot);
      disc(ix+.013,EY+.019,male?.008:.011,male?.008:.011,0xffffff,.011,top,bot);if(!male)disc(ix-.013,EY-.014,.0055,.0055,0xffffff,.011,top,bot);
    }}
    strip(cx-w/2,cx+w/2,x=>top(x)+((idol?(male?.017:.019):.014)+(LK.bold?.005:0))*(.45+.55*(u(x)+1)/2),x=>top(x)-.002,dark,.0098);   // 윗눈꺼풀 선
    if(!male){const a=cx+s*w*.38,b=cx+s*w*(male?.62:idol?.72:.68),q=x=>clamp((x-a)*s/Math.abs(b-a),0,1),up=male?.01:idol?.036:.028;strip(Math.min(a,b),Math.max(a,b),x=>top(a)+.014+q(x)*(male?-.004:.008),x=>top(a)-.012+q(x)*up,dark,.0102)}   // 눈꼬리 속눈썹
    strip(cx-w*(idol?.42:.36),cx+w*(idol?.42:.36),x=>top(x)+(idol?(male?.031:.04):(male?.026:.033)),x=>top(x)+(idol?(male?.026:.035):(male?.022:.029)),shade(skin,idol?.76:.8),.0045);   // 쌍꺼풀 선
    if(idol){   // 애교살 + 눈꼬리 아래 선
      strip(cx-w*.4,cx+w*.4,x=>bot(x)-.003,x=>bot(x)-.003-.018*arc(x),tone(skin,0xfff6ee,.55),.0046);
      strip(cx-w*.32,cx+w*.32,x=>bot(x)-.022*Math.pow(arc(x),.6),x=>bot(x)-.027*Math.pow(arc(x),.6),shade(skin,.9),.0048);
      const a=cx+s*w*.12,b=cx+s*w*.47;strip(Math.min(a,b),Math.max(a,b),x=>bot(x)+.002,x=>bot(x)-.005*clamp((x-a)*s/(w*.35),0,1),tone(dark,skin,.3),.0096);
    }}
    extras(s,cx,sm?(x=>EY-.012):bot);
    const b0=cx-s*(idol?.086:.082),b1=cx+s*(idol?.102:.092),br=x=>clamp((x-b0)/(b1-b0),0,1);   // 눈썹: 안에서 곧게, 끝이 살짝 올라갔다 내려온다
    const by=x=>(male?.472:.49)+(idol?.008:0)+(male?(idol?.022:.02):.022)*Math.sin(br(x)*Math.PI*.72),bt=x=>((male?(idol?.033:.024):(idol?.015:.013))+(LK.bold?(male?.006:.003):0))*(1-Math.pow(br(x),male?2.4:1.8))+.003;
    if(idol){const iy=x=>(male?.474:.494)+(male?.017:.022)*Math.sin(br(x)*Math.PI*.66)-(male?0:.002)*br(x),it=x=>(male?.019:.012)*(1-.82*Math.pow(br(x),1.7))*(.45+.55*Math.sqrt(sm01(0,.14,br(x))));
      const bd=browD(s,br);strip(Math.min(b0,b1),Math.max(b0,b1),x=>iy(x)+it(x)+bd(x),x=>iy(x)+bd(x),shade(hair,male?.58:.74),.006)}
    else{const bd=browD(s,br);strip(Math.min(b0,b1),Math.max(b0,b1),x=>by(x)+bt(x)+bd(x),x=>by(x)+bd(x),shade(hair,male?.55:.72),.006)}
    if(!male)disc(s*(idol?.2:.2),idol?.285:.27,idol?.045:.045,idol?.018:.02,idol?tone(skin,0xf6a8ae,.4):0xf6c3c4,.0035);
  }
  /* 코: 곧고 높은 콧대(빛 + 그늘)와 작은 코끝 */
  if(idol){disc(.0125,.31,.0042,.052,shade(skin,.94),.0046);disc(-.002,.312,.0045,.045,tone(skin,0xffffff,.16),.005);
    disc(0,.255,.012,.0105,tone(skin,0xffffff,.14),.0075);
    const nz=x=>Math.max(0,1-Math.pow(x/.019,2));strip(-.019,.019,x=>.2425-.0075*nz(x),x=>.2425-.0075*nz(x)-.0017-.0026*nz(x),shade(skin,.83),.006)}
  else{strip(.008,.024,x=>.37,x=>.262,shade(skin,.9),.004);disc(0,.247,.026,.019,shade(skin,1.02),.016);disc(0,.229,.022,.0055,shade(skin,.78),.006)}
  /* 입: 또렷한 윗입술 산과 도톰한 아랫입술 */
  const mw=(male?(idol?.067:.062):(idol?.06:.057))*mk,mu=x=>clamp(x/mw,-1,1),line=shut(.165,mw,x=>.165+(male?(idol?.011:.008):(idol?.012:.01))*Math.pow(Math.abs(mu(x)),idol?2.6:2.2)),fade=x=>Math.max(0,1-Math.pow(Math.abs(mu(x)),2));
  const upC=male?(idol?0xc4807a:0xc9837a):(idol?0xd0607a:0xd9566a),loC=male?(idol?0xd9988e:0xd8968a):(idol?0xe67e8e:0xf07a86);
  if(E&&E.open){openMouth(.165,mw,upC);return}
  gape(.165);
  strip(-mw,mw,x=>line(x)+(male?(idol?.011:.012):(idol?.016:.019))*fade(x)*(1-(idol?.26:.28)*Math.exp(-Math.pow(x/.012,2))),line,upC,.0065);
  strip(-mw*.88,mw*.88,line,x=>line(x)-(male?(idol?.016:.016):(idol?.025:.027))*fade(x/.88),loC,.0065);
  strip(-mw*1.06,mw*1.06,x=>line(x)+(idol?.0019:.0028),x=>line(x)-(idol?.0019:.0028),shade(upC,.58),.0085);
  if(idol){strip(-mw*.55,mw*.55,x=>line(x)-.002,x=>line(x)-.002-(male?.006:.012)*fade(x/.55),shade(loC,.86),.0075);disc(.012,male?.155:.149,male?.009:.012,male?.0028:.0045,tone(loC,0xffffff,.5),.0095)}
  else if(!male)disc(.012,.148,.011,.005,0xffc4cc,.0095);
}
/* 여자 다리: 허벅지는 도톰하게, 무릎에서 잘록해졌다가 종아리가 살짝 나오고 발목이 가늘다. 한 줄 곡선이라 이음선이 없다 */
const FLEG=[[.01,.226],[-.035,.25],[-.09,.256],[-.2,.228],[-.32,.198],[-.41,.2],[-.49,.19],[-.57,.17],[-.645,.162]];
/* 여자 팔: 위팔에서 팔꿈치로 가늘어지고, 아래팔이 살짝 도톰했다가 손목이 가늘다 (높이는 어깨 기준) */
const FARM=[[-.035,.02],[-.048,.098],[-.07,.144],[-.1,.172],[-.135,.178],[-.16,.174],[-.26,.152],[-.34,.138],[-.41,.146],[-.48,.138],[-.56,.116],[-.62,.106]];
const MARM=[[-.035,.02],[-.048,.098],[-.07,.144],[-.1,.171],[-.14,.178],[-.24,.172],[-.34,.1635]];
MARM.id='marm';
function fLegW(y,T){T=T||FLEG;let i=0;while(i<T.length-2&&y<T[i+1][0])i++;const P=j=>T[Math.max(0,Math.min(T.length-1,j))],a=P(i),b=P(i+1),t=clamp((y-a[0])/(b[0]-a[0]),0,1),m=(j,k)=>{const u=P(j),v=P(k);return (v[1]-u[1])/(v[0]-u[0])*(b[0]-a[0])},t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*m(i-1,i+1)+(-2*t3+3*t2)*b[1]+(t3-t2)*m(i,i+2)}
function fLegGeo(top,bot,off,drop,lsz,T,boost){   // boost: 허벅지를 키우는 정도 (여자 탄탄·몸짱)
  boost=boost||0;   // top·bot: 엉덩이 기준 높이 · drop: 무릎 아래 조각이면 .32
  const C=window.__FLEGG||(window.__FLEGG={}),key=[top,bot,off,drop,lsz,T?T.id||'arm':'',boost].join(),up=y=>sm01(-.3,-.1,y);if(C[key])return C[key];
  const NY=20,NS=32,pos=[],nor=[],idx=[],hw=y=>(fLegW(y,T)*lsz*(1+boost*up(y))*(T?1:1-.19*up(y))+off)/2;
  for(let j=0;j<=NY;j++){const y=top+(bot-top)*j/NY,a=hw(y),b=a*1.1,sl=(hw(y+.004)-hw(y-.004))/.008;
    for(let i=0;i<=NS;i++){const t=i/NS*Math.PI*2,c=Math.cos(t),n=Math.sin(t),k=Math.pow(Math.pow(Math.abs(c),3)+Math.pow(Math.abs(n),3),-1/3),x=c*k,z=n*k;pos.push(x*a,y+drop,z*b*(z<0?1+boost*up(y):1));
      const nx=x*Math.abs(x)/a,nz=z*Math.abs(z)/b,L=Math.hypot(nx,nz)||1,ny=-sl,M=Math.hypot(1,ny);nor.push(nx/L/M,ny/M,nz/L/M)}}
  for(let j=0;j<NY;j++)for(let i=0;i<NS;i++){const a=j*(NS+1)+i,b=a+1,c=a+NS+1,d=c+1;idx.push(a,b,c,b,d,c)}
  for(const [j,y,up] of[[0,top,true],[NY,bot,false]]){const c=pos.length/3;pos.push(0,y+drop,0);nor.push(0,up?1:-1,0);for(let i=0;i<NS;i++){const a=j*(NS+1)+i;if(up)idx.push(c,a+1,a);else idx.push(c,a,a+1)}}
  const g=C[key]=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setIndex(idx);return g;
}
/* 운동화: 바닥창 · 흰 중창 · 둥근 갑피 · 옆 줄무늬 · 신발끈. t = 0 뒤꿈치 → 1 앞코 */
const SNKW=[[0,0],[-.035,.07],[-.11,.097],[-.3,.103],[-.5,.108],[-.7,.117],[-.86,.108],[-.95,.083],[-1,0]],
  SNKH=[[0,.062],[-.07,.098],[-.2,.108],[-.38,.11],[-.55,.094],[-.72,.07],[-.88,.056],[-1,.03]];
const snkZ=t=>-.128+.37*t,snkLift=t=>.02*Math.pow(sm01(.7,1,t),1.5);
function sneakerParts(col){
  const C=window.__SNK||(window.__SNK=gridGeo&&{});if(C.g)return C.g;
  const loft=(wk,y0,hh,N,half)=>gridGeo(24,28,(u,v)=>{const t=v,w=fLegW(-t,SNKW)*wk,a=u*Math.PI*2,c=Math.cos(a),n=Math.sin(a),x=w*Math.sign(c)*Math.pow(Math.abs(c),2/N),
    sy=Math.sign(n)*Math.pow(Math.abs(n),2/N),h=hh(t)*(w<1e-4?0:1);return [x,y0(t)+(half?Math.max(0,sy)*h:sy*h*.5),snkZ(t)]},true);
  const surf=(side,t,a,k)=>{const w=fLegW(-t,SNKW)*k,c=Math.cos(a),n=Math.sin(a);return [side*w*Math.pow(c,2/3),-.36+snkLift(t)+Math.pow(n,2/3)*fLegW(-t,SNKH)*k,snkZ(t)]};
  const stripe=side=>gridGeo(16,3,(u,v)=>{const t=.2+.52*u,mid=.2+.62*Math.pow(1-u,1.6),th=.12*Math.sin(Math.PI*clamp(u*.92+.04,0,1))+.012;return surf(side,t,clamp(mid+(v-.5)*th,.02,1.3),1.035)});
  C.g={out:loft(1.02,t=>-.381+snkLift(t),()=>.012,3),mid:loft(1.032,t=>-.368+snkLift(t),t=>.018+.004*sm01(.5,0,t),3),up:loft(1,t=>-.362+snkLift(t),t=>fLegW(-t,SNKH),3,true),s1:stripe(1),s2:stripe(-1),
    lace:new THREE.CylinderGeometry(.006,.006,1,10)};
  return C.g;
}
function sneaker(par,col,acc){
  const G=sneakerParts(col),c=new THREE.Color(col),light=c.r*.3+c.g*.59+c.b*.11>.55,trim=acc||(light?0x3a4256:0xf4f4f0);
  const put=(g,color,both)=>{const m=new THREE.Mesh(g,mat(color));m.castShadow=m.receiveShadow=true;par.add(m);if(both)m.material=m.material.side===THREE.DoubleSide?m.material:Object.assign(m.material.clone(),{side:THREE.DoubleSide});return m};
  put(G.out,0x4a4a52,true);put(G.mid,0xeeeee8,true);put(G.up,col,true);put(G.s1,trim,true);put(G.s2,trim,true);
  for(const t of[.62,.69,.76]){const l=put(G.lace,trim),w=fLegW(-t,SNKW);l.scale.y=w*1.05;l.rotation.z=Math.PI/2;l.position.set(0,-.36+snkLift(t)+fLegW(-t,SNKH),snkZ(t))}
}
/* 어깨: 목에서 팔끝까지 완만하게 내려오는 한 덩어리 (둥근 혹이나 단차가 없게) */
const SHTOP=[[0,1.33],[-.2,1.32],[-.4,1.301],[-.6,1.282],[-.76,1.265],[-.87,1.246],[-.95,1.217],[-1,1.172]];
function shoulderGeo(X,dMid,dArm){
  const C=window.__SHG||(window.__SHG={}),key=[X,dMid,dArm].map(v=>v.toFixed(3)).join();if(C[key])return C[key];
  return C[key]=gridGeo(24,44,(u,v)=>{const q=v*2-1,x=q*X,w=Math.abs(q),top=fLegW(-w,SHTOP),bot=1.165+.02*sm01(.8,1,w),mid=(top+bot)/2,h=(top-bot)/2,
    d=(dMid+(dArm-dMid)*sm01(.35,.85,w))*Math.sqrt(Math.max(0,1-Math.pow(clamp((w-.84)/.16,0,1),2))),a=u*Math.PI*2,c=Math.cos(a),n=Math.sin(a);
    return [x,mid+h*Math.sign(n)*Math.pow(Math.abs(n),.8),d*Math.sign(c)*Math.pow(Math.abs(c),.8)]},true);
}
/* 팔을 들면 어깨 끝은 안으로 접고, 가슴 위에서 위팔까지 둥근 어깨살(삼각근)로 잇는다.
 * (안 그러면 어깨는 제자리에 남고 팔만 떨어져 나가 보인다) 팔을 내리고 있으면 원래 모양 그대로다. */
function shoulderFollow(m,arms,asz){
  const base=m.geometry,body=m.parent,DOWN=new THREE.Vector3(0,-1,0),UP=new THREE.Vector3(0,1,0),dir=new THREE.Vector3(),A=new THREE.Vector3(),B=new THREE.Vector3();
  const C=window.__SHD||(window.__SHD=new Map()),upd=m.updateMatrixWorld,SG=window.__SPG,px=Math.abs(arms[0].position.x);
  const caps=arms.map(a=>{let src=null;a.children.forEach(c=>{if(!src&&c.isMesh&&c!==a.userData.joint)src=c});
    const d=new THREE.Mesh(SG,src?src.material:m.material);d.castShadow=d.receiveShadow=true;d.visible=false;d.onBeforeRender=()=>{};body.add(d);return d});
  m.onBeforeRender=()=>{};   // 조각 합치기에서 뺀다
  m.updateMatrixWorld=function(f){
    const lv=[0,0];
    for(let i=0;i<2;i++){const a=arms[i],s=i?1:-1,d=caps[i];dir.copy(DOWN).applyQuaternion(a.quaternion);
      const l=sm01(.4,1.15,Math.acos(clamp(-dir.y,-1,1)));lv[i]=Math.round(l*8);d.visible=l>0&&a.visible;
      {const k=1-.2*l;a.scale.y=a.scale.y/(a.userData.short||1)*k;a.userData.short=k}   // 들거나 벌린 팔은 길어 보이므로 조금 줄인다
      if(d.visible){A.set(a.position.x-s*.12,a.position.y-.075,0);B.copy(dir).multiplyScalar(.05*a.scale.y).add(a.position);
        d.position.copy(A).lerp(B,.5);B.sub(A);const len=B.length(),r=(.06+.026*l)*asz;d.scale.set(r,len/2+.035,r*1.08);d.quaternion.setFromUnitVectors(UP,B.normalize())}}
    const k=lv.join();
    if(k!==m.userData.shk){m.userData.shk=k;
      if(k==='0,0')m.geometry=base;else{const id=base.uuid+'|'+k;let g=C.get(id);
        if(!g){g=base.clone();const p=g.attributes.position;if(!base.boundingBox)base.computeBoundingBox();const X=base.boundingBox.max.x;
          for(let n=0;n<p.count;n++){const x=p.getX(n),s=x<0?0:1,w=sm01(px-.12,X,Math.abs(x))*lv[s]/8;if(w<=0)continue;
            const cx=(s?1:-1)*px,y=p.getY(n);p.setXYZ(n,x+(cx-(s?1:-1)*.03-x)*w,y,p.getZ(n)*(1-.15*w))}
          g.computeVertexNormals();C.set(id,g)}
        m.geometry=g}}
    upd.call(this,f)};
}
/* 손: 손바닥에서 손가락 끝까지 마디선 없이 한 덩어리 + 부드러운 엄지 */
const HANDW=[[0,.084],[-.18,.108],[-.45,.116],[-.7,.106],[-.84,.092],[-.93,.07],[-.98,.042],[-1,0]],HANDD=[[0,.074],[-.18,.088],[-.45,.082],[-.7,.066],[-.84,.056],[-.93,.044],[-.98,.028],[-1,0]];
function handGeo(){
  if(window.__HANDG)return window.__HANDG;
  return window.__HANDG=gridGeo(20,20,(u,v)=>{const a=u*Math.PI*2,c=Math.cos(a),n=Math.sin(a),w=fLegW(-v,HANDW)/2,d=fLegW(-v,HANDD)/2;
    return [w*Math.sign(c)*Math.pow(Math.abs(c),.75),-v*.17,d*Math.sign(n)*Math.pow(Math.abs(n),.75)]},true);
}
function buildPerson(o){
  const box=rbox;   // 이 함수 안의 모든 몸·머리·머리카락 조각은 모서리가 둥글다
  const male=o.male,k=clamp((o.age-13)/6,0,1),out=Object.assign({},outfitFor(o.age,male),o.outfit||{},o.costume&&typeof costumeOutfit==='function'?costumeOutfit(o.costume,o.male,o):null);
  {const soft=c=>(typeof c==='number'&&((c>>16)&255)>=230&&((c>>8)&255)>=230&&(c&255)>=230)?shade(c,.78):c;for(const _k of['top','jacket','shoe'])if(out[_k]!=null)out[_k]=soft(out[_k])}   // 흰 옷·신발의 빛 번짐을 살짝 누른다
  const faceG=(o.look&&o.look.grade)||o.grade||'B',skin=faceG==='S'?new THREE.Color(shade(o.skin||SKIN_TONES[0],.95)).lerp(new THREE.Color(0xfff0ea),.22).getHex():faceG==='C'?new THREE.Color(shade(o.skin||SKIN_TONES[0],.95)).lerp(new THREE.Color(0xb88a68),.14).getHex():shade(o.skin||SKIN_TONES[0],.95),dyed=!!(o.look&&(o.look.dyed||(typeof S!=='undefined'&&S&&S.look===o.look&&(S.hist||[]).some(h=>/염색/.test(h))))),hair=out.bald?skin:naturalHair(o.hair||(male?0x2b1d14:0x3a2418),dyed);
  const g=new THREE.Group();g.rotation.order='YXZ';g.userData.person=1;
  const body=new THREE.Group();g.add(body);
  const legs=[],arms=[];
  /* 체형: 운동하면 남자는 어깨가 넓고 근육이 붙고 여자는 날씬해지며, 운동을 안 하면 살이 붙는다 (fit · normal · fat) */
  BODYR=1;RK=.55;
  let gS=(o.look&&o.look.grade)==='S',bd=(o.look&&o.look.body)||o.body||'normal',MM=male,tw=bd==='fit'?(MM?1.02:(gS?.78:.88)):bd==='fat'?1.2:1,td=bd==='fit'?(MM?1.02:(gS?.84:.92)):bd==='fat'?1.28:1,asz=bd==='fit'?(MM?1.0:(gS?.7:.82)):bd==='fat'?1.18:1,lsz=bd==='fit'?(MM?1.0:(gS?.76:.86)):bd==='fat'?1.13:1;
  const TR=o.look&&o.look.tier;   // 체형 단계: obese(초고도비만) · elite(몸/몸매 엄청 좋음)
  if(TR==='obese'){tw=1.44;td=1.66;asz=1.33;lsz=1.25}
  else if(TR==='elite'){if(MM){tw=1.1;td=1.04;asz=1.08;lsz=1.04}else{tw=gS?.72:.76;td=gS?.8:.84;asz=gS?.66:.74;lsz=gS?.72:.8}}
  if(!male&&bd==='fat'){if(TR==='obese'){tw=1.23;td=1.41;asz=1.13;lsz=1.07}else{tw=1.03;td=1.09;asz=1.01;lsz=1}}   // 여자 비만 · 초고도비만: 남자보다 15% 작게
  const FW=bd==='fat'?(male?1.2:TR==='obese'?1.08:1.02):0;   // 다리 간격 · 골반이 벌어지는 정도
  for(const s of[-1,1]){
    const l=new THREE.Group();l.position.set(s*.13*(bd==='fat'?FW:bd==='fit'&&MM?1.08:1),P_HIP,0);l.scale.set(.9,1,.9);body.add(l);
    const _lr=RK,_lb=BODYR;RK=.6;BODYR=.6;
    const kn=new THREE.Group();kn.position.set(0,-.32,0);l.add(kn);if(!out.dive)l.userData.knee=kn;   // 무릎 관절: 앉으면 여기서 종아리가 접힌다
    {const lc=out.skirt?skin:out.bottom,lk=out.shin==null?lc:out.shin==='skin'?skin:out.shin;   // lk: 무릎 아래(반바지·긴 양말)
      if(out.dive)box(.23*lsz,.64,.26*lsz,lc,0,-.32,0,l);
      else if(!male&&o.age>=13){const TB=bd==='fit'?(TR==='elite'?.15:.1):0,put=(top,bot,off,drop,c,par)=>{const m=new THREE.Mesh(fLegGeo(top,bot,off,drop,lsz,null,TB),mat(c));m.castShadow=m.receiveShadow=true;par.add(m)};
        put(.01,-.32,0,0,lc,l);put(-.32,-.64,0,.32,lk,kn);
        const SG=window.__SPG||(window.__SPG=new THREE.SphereGeometry(1,18,12)),kj=new THREE.Mesh(SG,mat(lk));kj.scale.set(.09*lsz,.08,.098*lsz);kj.castShadow=true;kn.add(kj);
        if(out.skirt){put(-.45,-.646,.01,.32,0xe4e4e8,kn);put(-.466,-.488,.018,.32,out.ribbon||shade(out.bottom,1.15),kn)}}
      else{const C=window.__LEGG||(window.__LEGG={}),tube=(wt,dt,wb,db,y0,y1,c,par)=>{const key=[wt,dt,wb,db,y0-y1].map(v=>v.toFixed(3)).join();let g=C[key];if(!g){g=new THREE.CylinderGeometry(1,1,y0-y1,32,18);const q=g.attributes.position,h=y0-y1;for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),r=Math.hypot(x,z),f=q.getY(i)/h+.5;if(r<1e-6)continue;const k=Math.pow(Math.pow(Math.abs(x/r),4)+Math.pow(Math.abs(z/r),4),-.25);q.setX(i,x/r*k*(wb+(wt-wb)*f)/2);q.setZ(i,z/r*k*(db+(dt-db)*f)/2)}g.computeVertexNormals();C[key]=g}const m=new THREE.Mesh(g,mat(c));m.position.y=(y0+y1)/2;m.castShadow=m.receiveShadow=true;par.add(m)};
        /* 겉모습은 위에서 아래까지 한 줄(조금씩 가늘어짐), 무릎(-.32)에서만 나뉜다: 단면이 같아 펴면 이음선이 없다 */
        tube(.236*lsz,.262*lsz,.218*lsz,.243*lsz,.01,-.32,lc,l);tube(.218*lsz,.243*lsz,.2*lsz,.224*lsz,0,-.32,lk,kn);
        const SG=window.__SPG||(window.__SPG=new THREE.SphereGeometry(1,18,12)),kj=new THREE.Mesh(SG,mat(lk));kj.scale.set(.107*lsz,.09,.119*lsz);kj.castShadow=true;kn.add(kj);   // 굽혔을 때 무릎 틈을 메우는 둥근 속
        if(out.skirt){tube(.212*lsz,.237*lsz,.206*lsz,.231*lsz,-.14,-.3,0xe4e4e8,kn);tube(.216*lsz,.241*lsz,.215*lsz,.24*lsz,-.149,-.171,out.ribbon||shade(out.bottom,1.15),kn)}}}   // 양말 · 양말 줄
    sneaker(kn,out.shoe,out.shoeAcc);
    if(out.cargo&&!out.skirt&&!out.dive){box(.04,.2,.15,shade(out.bottom,1.3),s*.108*lsz,-.2,.02,l,{ns:true});box(.042,.03,.16,shade(out.bottom,.85),s*.109*lsz,-.11,.02,l,{ns:true})}   // 카고 주머니+덮개   // 신발: 운동화
    if(out.skirt){const slim=!male&&o.age>=13,rx=slim?fLegW(-.585)*lsz/2+(out.skirt?.005:.002):(out.skirt?.106:.102)*lsz,zk=slim?1.1:1.12,C=window.__ANK||(window.__ANK={}),key=rx.toFixed(3)+zk,
      g=C[key]||(C[key]=gridGeo(36,10,(u,v)=>{const a=u*Math.PI*2,c=Math.cos(a),n=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),3)+Math.pow(Math.abs(n),3),-1/3),b=v*Math.PI*2,e=.006*Math.cos(b);
        return [c*k*(rx+e),.014*Math.sin(b),n*k*(rx*zk+e)]},true)),col=out.skirt?shade(out.shoe,1.12):out.bottom,M=window.__AM||(window.__AM={}),m=new THREE.Mesh(g,M[col]||(M[col]=Object.assign(mat(col).clone(),{side:THREE.DoubleSide})));
      m.position.set(0,out.skirt?-.268:-.25,0);m.castShadow=m.receiveShadow=true;kn.add(m)}   // 양말과 신발의 경계를 감싸는 신발 깃 (바지는 신발 위로 그대로 덮인다)
    RK=_lr;BODYR=_lb;
    if(out.dive){   // 잠수복: 허벅지 줄무늬 + 긴 오리발
      box(.03,.56,.2*lsz,out.dive,s*.12*lsz,-.32,0,l,{ns:true});box(.27,.05,.42,0x14141a,0,-.67,.34,l,{ns:true});box(.4,.04,.5,out.dive,0,-.7,.74,l,{ns:true});box(.04,.05,.5,0x14141a,-.12,-.69,.78,l,{ns:true});box(.04,.05,.5,0x14141a,.12,-.69,.78,l,{ns:true})}
    legs.push(l);
  }
  const FEM=!male&&bd!=='fat',wst=(TR==='elite'?(gS?.62:.68):(gS?.7:.8));
  /* 몸통은 한 덩어리 곡면: 배 · 가슴은 따로 붙이지 않고 이 곡면을 부드럽게 밀어서 만든다 */
  const BUMP=(()=>{const belly=(TR==='obese'?.072:bd==='fat'?.046:0)*(male?1:.85),chestM=male&&bd==='fit'?(TR==='elite'?.034:.02):0,chestF=!male&&o.age>=15?.034:0,g2=v=>Math.exp(-v*v),hw=.243*tw;
    return (x,y)=>{const ex=Math.max(0,1-Math.pow(x/(hw*1.05),2));return belly*g2((y-.9)/.15)*Math.pow(ex,.6)+chestM*g2((y-1.15)/.085)*Math.pow(ex,.5)*(1-.25*g2(x/.035))+chestF*g2((y-1.12)/.08)*(g2((x-.085*tw)/.085)+g2((x+.085*tw)/.085))*Math.min(1,ex*2)}})();
  /* 엉덩이: 탄탄(60~) 은 아주 조금, 최상(80~) 은 적당히. 두 볼기가 부드럽게 나오고 가운데는 살짝 들어간다 */
  const hipX=bd==='fit'&&o.age>=15&&!out.dive?(TR==='elite'?.034:.011):0,HIP=(x,y,hw)=>{const q=x/(hw*1.04),ex=Math.max(0,1-q*q*q*q);return hipX*Math.exp(-Math.pow((y-.71)/.082,2))*Math.pow(ex,.7)*(1-.22*Math.exp(-Math.pow(x/.028,2)))*(1+.12*Math.exp(-Math.pow((Math.abs(x)-hw*.5)/(hw*.3),2)))};
  const BK=[male,bd,TR||'',o.age>=15,FEM,wst,tw].join(),TC=window.__TRUNK||(window.__TRUNK={}),torso=(w,d,col)=>{const tuck=!out.jacket&&!out.skirt&&!out.dive&&out.bottom!=null&&o.age>=13,key=BK+'|'+w.toFixed(3)+'|'+d.toFixed(3)+(tuck?'|t':'');let g=TC[key];if(!g){const NY=24,NS=32,y0=tuck?.738:.655,y1=1.305,pos=[],idx=[],g2=v=>Math.exp(-v*v),hw=w/2,hd=d/2,N=3.6;
    for(let j=0;j<=NY;j++){const y=y0+(y1-y0)*j/NY;let f=1;if(y>1.22)f=Math.sqrt(1-Math.pow((y-1.22)/.085,2)*.5);else if(y<.73)f=1-.12*Math.pow((.73-y)/.075,2);
      let fw=f,fd=f;if(FEM){const q=g2((y-.86)/.13);fw*=1-(1-wst)*q;fd*=1-.14*q}else if(bd==='fit'){fw*=1-.1*g2((y-.8)/.17)}else if(bd==='fat'){fw*=1+.05*g2((y-.88)/.15)}
      for(let i=0;i<NS;i++){const a=i/NS*Math.PI*2,c=Math.cos(a),n=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),N)+Math.pow(Math.abs(n),N),-1/N),x=c*k*hw*fw;let z=n*k*hd*fd;if(z>0)z+=BUMP(x,y)*Math.min(1,z/(hd*.7));else if(hipX)z-=HIP(x,y,hw*fw)*Math.min(1,-z/(hd*.7));pos.push(x,y>1.22?y-.034*Math.pow(Math.min(1,Math.abs(x)/(hw*fw)),2)*(y-1.22)/.085:y,z)}}
    for(let j=0;j<NY;j++)for(let i=0;i<NS;i++){const a=j*NS+i,b=j*NS+(i+1)%NS,c=a+NS,e=b+NS;idx.push(a,c,b,b,c,e)}
    for(const [j,y,up] of[[0,y0,false],[NY,y1,true]]){const c=pos.length/3;pos.push(0,y,0);for(let i=0;i<NS;i++){const a=j*NS+i,b=j*NS+(i+1)%NS;if(up)idx.push(c,b,a);else idx.push(c,a,b)}}
    g=TC[key]=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()}
    const m=new THREE.Mesh(g,mat(col));m.castShadow=m.receiveShadow=true;body.add(m);return m};
  if(FEM)BODYR=.5;   // 여자 상의: 덜 빵빵한 단정한 실루엣
  const trunk=torso(out.jacket?.486*tw:.45*tw,out.jacket?.335*td:.3*td,out.jacket||out.top),front0=body.children.length;
  if(out.stripe){const base=out.jacket||out.top,key=trunk.geometry.uuid+'|'+base+'|'+out.stripe+(out.band?'|b':'');let gg=TC['st|'+key];   // 줄무늬 · 가운데 띠: 몸통 둘레에 색을 칠한다
    if(!gg){gg=trunk.geometry.clone();const ps=gg.attributes.position,cs=new Float32Array(ps.count*3),a=new THREE.Color(base),b=new THREE.Color(out.stripe);for(let i=0;i<ps.count;i++){const y=ps.getY(i),c=(out.band?y>.93&&y<1.09:Math.floor((y-.655)/.081)%2===1)?b:a;cs[i*3]=c.r;cs[i*3+1]=c.g;cs[i*3+2]=c.b}gg.setAttribute('color',new THREE.BufferAttribute(cs,3));TC['st|'+key]=gg}
    trunk.geometry=gg;trunk.material=window.__STM||(window.__STM=Object.assign(mat(0xffffff).clone(),{vertexColors:true}))}
  if(out.jacketUp&&out.jacket){const gg=trunk.geometry.clone(),ps=gg.attributes.position,cs=new Float32Array(ps.count*3),cu=new THREE.Color(out.jacketUp),cl=new THREE.Color(out.jacket),cc=new THREE.Color();
    for(let i=0;i<ps.count;i++){const yc=1.0+.13*Math.pow(1-Math.min(1,Math.abs(ps.getX(i))/.24),1.5);cc.copy(cl).lerp(cu,sm01(yc-.012,yc+.012,ps.getY(i)));cs[i*3]=cc.r;cs[i*3+1]=cc.g;cs[i*3+2]=cc.b}
    gg.setAttribute('color',new THREE.BufferAttribute(cs,3));trunk.geometry=gg;trunk.material=Object.assign(mat(0xffffff).clone(),{vertexColors:true})}   // 윗도리 색 구획: 어깨·가슴 위는 다른 색   // front0 뒤로 붙는 앞면 장식은 곡면을 따라 휜다
  BODYR=1;
  BODYR=1;
  if(!out.skirt&&!out.dive&&out.bottom!=null){   // 골반 브릿지: 상의 밑단과 바지 사이를 이어 주는 허리·엉덩이 파츠 (+ 벨트 또는 밑단 그림자)
    BODYR=.15;const hw=.26*(bd==='fat'?FW:bd==='fit'&&MM?1.08:1)+(!male&&o.age>=13?.209*(bd==='fit'?(TR==='elite'?1.15:1.1):1):.225)*lsz*.9-.002,hd=.25*lsz+.006;const fhip=!male&&o.age>=13;if(o.age<13)box(hw,.14,hd,out.bottom,0,.69,0,body);else{
      /* 엉덩이 → 허벅지: 뒤쪽 윤곽선 하나(prof)를 골반과 허벅지가 함께 따라가 끊김 없이 이어진다 */
      const T=(out.jacket?.335:.3)*td*.5,H=hipX,TB=fhip&&bd==='fit'?(TR==='elite'?.15:.1):0,tu=y=>sm01(-.3,-.1,y-.7),legD=y=>(fhip?fLegW(y-.7)*1.1*(1+TB*tu(y))*(1+TB*tu(y))*(1-.19*tu(y)):.262-.019*clamp((.71-y)/.33,0,1))*lsz*.45;
      /* 뒤 윤곽: 상의 밑단 깊이에서 허벅지 중간까지 길고 완만한 S 곡선 (꺾이거나 뾰족한 곳이 없게) */
      const low=out.jacket?legD(.66)+Math.min(.02,Math.max(0,T-.012-legD(.66))*.4)+H*.8:Math.min(legD(.66)+.032+H,(T*.95+H*.7)*(fhip?.9:1)),e0=Math.max(0,low-.004-legD(.66)),leg=y=>legD(y)+e0*sm01(.43,.67,y),
        prof=y=>{const top=T+H*.25,pk=T+H;return y>=.705?pk+(top-pk)*sm01(.705,.79,y):y>=.65?leg(y)+(pk-leg(y))*sm01(.65,.705,y):leg(y)};
      /* 상의 뒷면의 실제 위치: 재킷은 바지를 덮고, 셔츠는 바지 속으로 넣어 허리선이 깔끔하게 갈리게 한다 */
      const gq=(y,c,w)=>Math.exp(-Math.pow((y-c)/w,2)),tW=y=>(out.jacket?.486:.45)*tw/2*(FEM?1-(1-wst)*gq(y,.86,.13):bd==='fit'?1-.1*gq(y,.8,.17):1)*(y<.73?1-.12*Math.pow((.73-y)/.075,2):1),
        tD=(x,y)=>{const w=tW(y),d=T*(FEM?1-.14*gq(y,.86,.13):1)*(y<.73?1-.12*Math.pow((.73-y)/.075,2):1);return d*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/w,3.6)),1/3.6)+HIP(x,y,w)},off=out.jacket?-.012:.009;
      const id=[BK,hipX,td.toFixed(3),lsz.toFixed(3),hw.toFixed(3),out.jacket?1:0].join('|');
      let g=TC['hip|'+id];
      if(!g){const NY=20,NS=40,pos=[],idx=[],N=4;for(let j=0;j<=NY;j++){const y=.6+.185*j/NY,end=1-.06*Math.pow(Math.abs(j/NY*2-1),6),low=1-.06*(1-sm01(.6,.66,y)),wx=Math.max(hw/2*end*low*(fhip?1-.2*sm01(.69,.785,y):1),out.jacket?0:tW(Math.max(.66,y))+.008);
          for(let i=0;i<NS;i++){const a=i/NS*Math.PI*2,c=Math.cos(a),n=Math.sin(a),k=Math.pow(Math.pow(Math.abs(c),N)+Math.pow(Math.abs(n),N),-1/N),x=c*k*wx;
            const fd=Math.min(hd/2,legD(y)+.012*sm01(.6,.68,y))*end;let z=n*k*fd;
            if(z<0){const q=x/(hw*.54),full=Math.max(0,1-q*q*q*q),groove=1-(H?.17:.1)*Math.exp(-Math.pow(x/.03,2)),base=(prof(y)-.003)*(.8+.2*Math.pow(full,.5)),onTop=tD(x,Math.max(.66,y))+off,m=out.jacket?sm01(.65,.72,y):sm01(.62,.665,y),want=(base+(onTop-base)*m)*(y>.7?1:out.jacket?groove*.985:groove),w=Math.min(1,-z/(fd*.7));z=-(-z+(want-fd)*(want>fd?w:m*w))}
            pos.push(x,y-.69,z)}}
        for(let j=0;j<NY;j++)for(let i=0;i<NS;i++){const a=j*NS+i,b=j*NS+(i+1)%NS,c=a+NS,e=b+NS;idx.push(a,c,b,b,c,e)}
        for(const [j,y,up] of[[0,.6,false],[NY,.785,true]]){const c=pos.length/3;pos.push(0,y-.69,0);for(let i=0;i<NS;i++){const a=j*NS+i,b=j*NS+(i+1)%NS;if(up)idx.push(c,b,a);else idx.push(c,a,b)}}
        g=TC['hip|'+id]=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()}
      const m=new THREE.Mesh(g,mat(out.bottom));m.position.set(0,.69,0);m.castShadow=m.receiveShadow=true;body.add(m);
      legs.forEach((l,li)=>{for(const lm of l.children){if(!lm.isMesh||lm.geometry.type==='SphereGeometry'||lm.geometry.type==='BoxGeometry')continue;const top=lm.position.y;
        const key='thigh|'+id+'|'+lm.geometry.uuid+'|'+top.toFixed(3);let tg=TC[key];
        if(!tg){tg=lm.geometry.clone();const a=tg.attributes.position,keep=lm.geometry.attributes.normal,moved=[];
          for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),y=.7+top+a.getY(i),r=Math.hypot(x,z);if(z>=0||y<=.43||r<1e-4)continue;
            const e=e0*sm01(.43,.67,y)*(1-.75*sm01(.69,.76,y));if(e<=.0005)continue;a.setZ(i,z-e/.9*Math.min(1,-z/r*1.25));moved.push(i)}
          tg.computeVertexNormals();const n=tg.attributes.normal,mv=new Set(moved);for(let i=0;i<a.count;i++)if(!mv.has(i))n.setXYZ(i,keep.getX(i),keep.getY(i),keep.getZ(i));TC[key]=tg}
        lm.geometry=tg}})}
    if(!out.jacket&&out.top!==out.bottom){box(.06,.042,.02,0xc8b060,0,.785,hd/2+.007,body,{ns:true})}
    BODYR=1}
  if(out.skirt){   // 치마: 허리띠에서 밑단까지 부드럽게 퍼지는 A라인 하나 (단차 없이) + 밑단 띠 + 앞 주름
    BODYR=.1;const sk=out.bottom,sh=f=>shade(sk,f),ww=FEM?.45*tw*wst+.06:.5*tw+.04,wb=.63*tw*(FEM&&bd==='fit'?(TR==='elite'?1.09:1.05):1),hh=.3,ratio=FEM?(.44*td)/(.64*tw):Math.max((.44*td)/(.64*tw),(.31*td)/ww);
    const sg=new THREE.CylinderGeometry(ww*.5,wb*.5,hh,128,12),sp=sg.attributes.position;for(let i=0;i<sp.count;i++){const x=sp.getX(i),z=sp.getZ(i),r=Math.hypot(x,z);if(r<1e-6)continue;const k=Math.pow(Math.pow(Math.abs(x/r),6)+Math.pow(Math.abs(z/r),6),-1/6)*(1+.05*clamp(.6-sp.getY(i)/hh,0,1)*Math.cos(14*Math.atan2(x,z)));sp.setX(i,x*k);sp.setZ(i,z*k);if(hipX&&z<0){const wx=x*k;sp.setZ(i,z*k-HIP(wx,.8+sp.getY(i),ww*.62)*1.15/ratio*Math.min(1,-z/r*1.6))}}sg.computeVertexNormals();const fr=new THREE.Mesh(sg,mat(sk));   /* 모서리만 둥근 A라인 */ fr.castShadow=fr.receiveShadow=true;
    const fg=new THREE.Group();fg.position.set(0,.8,0);fg.scale.z=ratio;fg.add(fr);body.add(fg);

    BODYR=1}
  {const front=body.children.slice(front0),v=new THREE.Vector3(),hd=(out.jacket?.1675:.15)*td;   // 옷 앞면 장식 · 치마 · 골반을 배 · 가슴 곡면에 맞춰 휜다
    for(const c of front){const ms=[];c.updateMatrixWorld(true);c.traverse(m=>{if(m.isMesh)ms.push(m)});
      for(const m of ms){const rel=new THREE.Matrix4();for(let q=m;q&&q!==body;q=q.parent){q.updateMatrix();rel.premultiply(q.matrix)}
        const P=m.geometry.parameters,key=BK+'|'+hd.toFixed(3)+'|'+m.geometry.uuid+'|'+rel.elements.map(e=>+e.toFixed(3)).join();let g=TC[key];
        if(g===undefined){let src=m.geometry;if(P&&P.height>.08&&P.radiusTop===undefined)src=new THREE.BoxGeometry(P.width,P.height,P.depth,Math.max(1,P.widthSegments||1),12,1);   // 긴 조각은 세로로 잘게
          g=src.clone();g.applyMatrix4(rel);const a=g.attributes.position;let moved=false;
          for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);if(v.z<=0)continue;const dz=BUMP(v.x,v.y)*Math.min(1,v.z/(hd*.7));if(dz>.002){a.setZ(i,v.z+dz);moved=true}}
          if(moved)g.computeVertexNormals();else{g.dispose();g=null}TC[key]=g}
        if(g){m.geometry=g;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.set(1,1,1);body.add(m)}}}}
  /* 옷 앞면: 네모 조각 대신 몸 곡면(가슴 · 어깨)을 그대로 따라가는 부드러운 천 조각 */
  {const jk=out.jacket,hw=(jk?.486:.45)*tw/2,hd=(jk?.335:.3)*td/2,SX=.295*tw+.016+.086*asz,g2=v=>Math.exp(-v*v);
    const front=(x,y)=>{let f=y>1.22?Math.sqrt(Math.max(0,1-Math.pow((y-1.22)/.085,2)*.5)):1,fw=f,fd=f;
      if(FEM){const q=g2((y-.86)/.13);fw*=1-(1-wst)*q;fd*=1-.14*q}else if(bd==='fit'){fw*=1-.1*g2((y-.8)/.17)}else if(bd==='fat'){fw*=1+.05*g2((y-.88)/.15)}
      const r=Math.abs(x)/(hw*fw);let z=y<=1.305&&r<1?hd*fd*Math.pow(1-Math.pow(r,3.6),1/3.6):0;z+=BUMP(x,y)*Math.min(1,z/(hd*.7));
      const q=Math.min(1,Math.abs(x)/SX),top=fLegW(-q,SHTOP),bot=1.165+.02*sm01(.8,1,q),mid=(top+bot)/2,h=(top-bot)/2,v=Math.abs(y-mid)/h;
      if(v<1){const sp=Math.pow(v,1.25),d=.12*td+(.07*asz-.12*td)*sm01(.35,.85,q);z=Math.max(z,d*Math.pow(1-sp*sp,.4))}
      return z};
    const MC=window.__FM||(window.__FM={}),dm=c=>MC[c]||(MC[c]=Object.assign(mat(c).clone(),{side:THREE.DoubleSide}));
    const cloth=(c,off,f,nu,nv)=>{const g=gridGeo(nu||10,nv||24,(u,v)=>{const [x,y]=f(u,v),e=Math.pow(Math.abs(u*2-1),4);return [x,y,front(x,y)+off*(1-.6*e)]}),m=new THREE.Mesh(g,dm(c));m.castShadow=m.receiveShadow=true;body.add(m)};
    const strip=(c,off,y0,y1,lo,hi)=>cloth(c,off,(u,v)=>{const y=y0+(y1-y0)*v;return [lo(y)+(hi(y)-lo(y))*u,y]});
    const dot=(c,x,y,rx,ry,rz,off)=>{const SG=window.__SPG||(window.__SPG=new THREE.SphereGeometry(1,18,12)),m=new THREE.Mesh(SG,mat(c));m.scale.set(rx,ry,rz);m.position.set(x,y,front(x,y)+off);body.add(m)};
    const V=out.open?(y=>Math.min(1,tw)*(.03+.046*Math.pow(clamp((y-.97)/.31,0,1),.75))):(y=>.074*Math.min(1,tw)*Math.pow(clamp((y-.97)/.31,0,1),.75));
    if(!out.dive){
      if(jk){strip(out.top,.006,out.open?.8:.97,1.295,y=>-V(y),y=>V(y));
        if(out.open){if(out.zip)for(const cs of[-1,1])strip(out.zip,.02,.8,1.29,y=>cs*(V(y)-.002)-.004,y=>cs*(V(y)-.002)+.004);   // 열린 재킷: 지퍼 줄
          if(out.cord)for(const cs of[-1,1]){strip(out.cord,.016,.9,1.27,y=>cs*.062-.004,y=>cs*.062+.004);dot(out.cord,cs*.062,.9,.01,.012,.008,.018)}   // 후드 끈
          if(out.pocket)for(const cs of[-1,1])strip(shade(jk,.7),.014,.84,.9,y=>cs*.2-.045-(y-.84)*cs*.3,y=>cs*.2+.045-(y-.84)*cs*.3)}   // 옆 주머니 입구
        const LW=y=>.036*Math.min(1,tw)*sm01(.965,1.1,y)*(1-.45*sm01(1.22,1.29,y));
        for(const cs of[-1,1])strip(shade(jk,1.16),.012,.968,1.292,y=>cs*(V(y)-.003),y=>cs*(V(y)+LW(y)+.004));
        if(!out.skirt&&!out.open){strip(shade(jk,.78),.003,.8,.972,()=>-.0025,()=>.0025);dot(shade(jk,.55),.018,.88,.014,.014,.007,.004)}
        if(out.bag)for(const cs of[-1,1])strip(out.bag,.024,1.06,1.3,y=>cs*(.165+.01*(1.3-y))-.017,y=>cs*(.165+.01*(1.3-y))+.017);   // 가방끈
        if(!out.open)dot(shade(jk,.55),.018,.962,.014,.014,.007,.008)}
      else if(!out.tie&&FEM&&o.age>=15){strip(shade(out.top,.93),.003,.86,1.27,()=>-.011,()=>.011);
        for(const by of[1.16,1.07,.98])dot(shade(out.top,.72),0,by,.01,.01,.005,.006)}
      if(jk&&FEM&&!out.tie&&!out.ribbon)for(const by of[1.17,1.09])dot(shade(out.top,.72),0,by,.01,.01,.005,.008);
      if(out.tie){const tc=out.tie,lo=jk?.972:.875,bw=y=>{let w=.016+.022*clamp((1.225-y)/.33,0,1);if(jk)w=Math.min(w,V(y)*.7+.002);else w*=clamp((y-lo)/.04,0,1);return w};
        strip(tc,.015,lo,1.228,y=>-bw(y),y=>bw(y));
        strip(shade(tc,1.1),.026,1.218,1.272,y=>-(.016+.2*(y-1.218)),y=>.016+.2*(y-1.218))}
      if(out.ribbon){const rc=out.ribbon;
        for(const rs of[-1,1]){cloth(shade(rc,.9),.014,(u,v)=>{const y=1.115+.115*v,t=1-v;return [rs*(.01+.032*t)+(u-.5)*(.018+.018*t),y]},8,10);
          cloth(rc,.026,(u,v)=>{const h=.009*(1-v)+.032*Math.sin(Math.PI*Math.pow(v,.8));return [rs*(.008+.082*v),1.232+.008*v+(u*2-1)*h]},10,16)}
        dot(shade(rc,1.08),0,1.232,.021,.025,.017,.026)}
      if((male&&o.age>=15&&!out.bald)||(FEM&&o.age>=15)){const cw=(jk?.058:.08)*Math.min(1,tw),n=Math.min(1,tw)*(jk?1:1.15);
        for(const cs of[-1,1])for(const [c,off,k] of[[.8,.016,1.13],[.98,.021,1]])cloth(shade(out.top,c),off,male?
          (u,v)=>{const tx=.006+(.058*n*(k>1?1.05:1))*u,ty=1.298-.004*u,bx=.014+.033*n*u*(k>1?1.06:1),by=1.272-.026*u-(k>1?.005:0);return [cs*(tx+(bx-tx)*v),ty+(by-ty)*v]}:
          (u,v)=>{const x=cs*(.006+cw*u*(k>1?1.05:1)),h=.042*k*Math.pow(Math.max(0,Math.sin(Math.PI*(.16+.82*u))),.7);return [x,1.297-.012*u-h*v]},16,8)}}
    if(out.costume)costumeBody({out,body,front,cloth,strip,dot,male,tw,td,hw,hd,skirt:!!out.skirt});}
  const nk=!male&&bd==='fit'?(TR==='elite'?.62:.68):1;   // 여자 탄탄(60~) · 최상(80~)은 목을 가늘게
  box(.16*nk,.1,.145*nk,shade(skin,.9),0,1.355,0,body);   // 목: 턱 밑 그늘 색으로 턱과 어깨를 나눈다
  if(out.hood){const hm=new THREE.Mesh(window.__SPG,mat(out.hood));hm.scale.set(.15,.07,.115);hm.position.set(0,1.385,-.07);hm.castShadow=true;body.add(hm);for(const cs of[-1,1]){const sm=new THREE.Mesh(window.__SPG,mat(shade(out.hood,1.04)));sm.scale.set(.05,.04,.075);sm.position.set(cs*.09,1.375,.02);sm.rotation.z=cs*.5;sm.castShadow=true;body.add(sm)}}   // 후드: 목 뒤로 두툼하게 접힌 부분
  if(out.bag){const bz=-(.168*td+.1);box(.4,.5,.17,out.bag,0,1.02,bz,body);box(.3,.22,.08,shade(out.bag,1.14),0,.92,bz-.11,body);box(.42,.1,.19,shade(out.bag,.86),0,1.3,bz+.005,body,{ns:true});box(.06,.1,.05,0xd98a3a,.12,.96,bz-.16,body,{ns:true})}   // 가방
     // 목에서 어깨로 내려가는 승모 경사
  let shm;
  {const m=new THREE.Mesh(shoulderGeo(.295*tw+.016+.086*asz,.12*td,.07*asz),mat((out.jacketUp||out.jacket||out.top)));if(m.material.side!==THREE.DoubleSide){m.material=window.__SHM&&window.__SHM[(out.jacketUp||out.jacket||out.top)];if(!m.material){window.__SHM=window.__SHM||{};m.material=window.__SHM[(out.jacketUp||out.jacket||out.top)]=mat((out.jacketUp||out.jacket||out.top)).clone();m.material.side=THREE.DoubleSide}}m.castShadow=m.receiveShadow=true;body.add(m);shm=m}   // 어깨: 목에서 팔까지 완만하게 이어진다
  RK=.35;if(FEM)BODYR=.6;   // 팔·어깨는 덜 둥글게(둥근 토막처럼 보이지 않도록)
  for(const s of[-1,1]){
    const a=new THREE.Group();a.position.set(s*.295*tw,1.285,0);body.add(a);
    const arm=v=>v==null?out.jacket||out.top:v==='skin'?skin:v,sl=arm(out.armU),sf=out.armF==null?sl:arm(out.armF);   // 위팔 · 아래팔 색(민소매·반팔)
    {const SG=window.__SPG||(window.__SPG=new THREE.SphereGeometry(1,18,12)),sd=new THREE.Mesh(SG,mat(sl));sd.scale.set(.087*asz,.125,.093*asz);sd.position.set(s*.018,-.092,0);sd.castShadow=true;sd.visible=false;a.add(sd);a.userData.joint=sd}   // 팔을 높이 들었을 때만 어깨 틈을 메운다 (내렸을 때는 혹처럼 보이므로 숨김)
    {const C=window.__ARMG||(window.__ARMG={}),tube=(wt,dt,wb,db,y0,y1,c,par)=>{const key=[wt,dt,wb,db,y0-y1].map(v=>v.toFixed(3)).join();let g=C[key];if(!g){g=new THREE.CylinderGeometry(1,1,y0-y1,32,1);const p=g.attributes.position,h=y0-y1;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z),f=p.getY(i)/h+.5;if(r<1e-6)continue;const k=Math.pow(Math.pow(Math.abs(x/r),3.2)+Math.pow(Math.abs(z/r),3.2),-1/3.2);p.setX(i,x/r*k*(wb+(wt-wb)*f)/2);p.setZ(i,z/r*k*(db+(dt-db)*f)/2)}g.computeVertexNormals();C[key]=g}const m=new THREE.Mesh(g,mat(c));m.position.set(s*.02,(y0+y1)/2,0);m.castShadow=m.receiveShadow=true;par.add(m)};
      /* 팔꿈치(-.34)에서 위·아래를 나눈다: 단면이 같아 펴면 한 줄로 보인다 */
      const fa=new THREE.Group();fa.position.set(0,-.34,0);a.add(fa);a.userData.elbow=fa;
      const farm=!male&&o.age>=13,put=(top,bot,off,drop,c,par)=>{const m=new THREE.Mesh(fLegGeo(top,bot,off,drop,asz,FARM),mat(c));m.position.x=s*.02;m.castShadow=m.receiveShadow=true;par.add(m)};
      if(farm){put(-.035,-.34,0,0,sl,a);put(-.34,-.62,0,.34,sf,fa);put(-.592,-.618,.01,.34,out.cuff||shade(sf,.92),fa)}else{
      {const m=new THREE.Mesh(fLegGeo(-.035,-.34,0,0,asz,MARM),mat(sl));m.position.x=s*.02;m.castShadow=m.receiveShadow=true;a.add(m)}          // 위팔
      tube(.1635*asz,.1855*asz,.146*asz,.166*asz,0,-.28,sf,fa);          // 아래팔(팔꿈치 기준)
      tube(.15*asz,.17*asz,.15*asz,.17*asz,-.252,-.276,out.cuff||shade(sf,.92),fa)}   // 소맷단: 얇고 낮게
      const SG=window.__SPG,ej=new THREE.Mesh(SG,mat(sf));ej.scale.set((farm?.065:.08)*asz,farm?.064:.075,(farm?.072:.091)*asz);ej.position.set(s*.02,0,0);ej.castShadow=true;fa.add(ej)}   // 굽혔을 때 팔꿈치 틈을 메우는 둥근 속
    {const sd=a.userData.joint;a.children.forEach(m=>{if(m.isMesh&&m!==sd)m.onBeforeRender=()=>{sd.visible=Math.abs(a.rotation.z)>.5||Math.abs(a.rotation.x)>.9}})}
    if(out.dive)box(.125*asz,.14,.145*asz,0x14141a,s*.02,-.68+.34,0,a.userData.elbow);else{const hs=shade(skin,.96),hk=asz*(!male&&o.age>=13?.9:1),put=(g,x,y,z,sx)=>{const m=new THREE.Mesh(g,mat(hs));if(m.material.side!==THREE.DoubleSide){const C=window.__HSM||(window.__HSM={});m.material=C[hs]||(C[hs]=Object.assign(m.material.clone(),{side:THREE.DoubleSide}))}m.position.set(x,y,z);m.scale.setScalar(sx);m.castShadow=true;a.userData.elbow.add(m)};
      put(handGeo(),s*.02,-.268,.004,hk);
      const TG=window.__SPG,tm=new THREE.Mesh(TG,mat(hs));tm.scale.set(.02*hk,.05*hk,.025*hk);tm.position.set(s*.02-s*.044*hk,-.268-.066*hk,.004+.022*hk);tm.rotation.set(-.2,0,-s*.3);a.userData.elbow.add(tm)}   // 손: 손바닥 · 손가락 · 엄지
    if(out.dive){box(.19*asz,.07,.21*asz,out.dive,s*.02,-.5+.34,0,a.userData.elbow,{ns:true});box(.18*asz,.06,.2*asz,out.dive,s*.02,-.14,0,a,{ns:true});if(s<0){box(.22,.13,.25,0x2a2a30,s*.02,-.46+.34,.0,a.userData.elbow,{ns:true});box(.15,.08,.04,0x6ad8ff,s*.02,-.46+.34,.14,a.userData.elbow,{ns:true})}}   // 잠수복 소매 줄무늬 · 장갑 · 손목 컴퓨터
    arms.push(a);
  }
  BODYR=0;RK=1;
  const head=new THREE.Group();head.position.set(0,1.34,0);head.name='hd';body.add(head);
  BODYR=0;const sqHead=faceG==='S'?(male?.36:.47):faceG==='A'?(male?.27:.37):faceG==='C'?(male?.06:.1):(o.look&&o.look.faceShape)==='square'?.13:(male?.21:.29);{let hg=headGeo(sqHead);if(faceG==='S'){const C=window.__SHEAD||(window.__SHEAD={}),k=String(sqHead);if(!C[k]){const g=hg.clone(),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i)+.36,w=1-.06*Math.exp(-Math.pow((y-.18)/.11,2)),lift=.045*Math.min(1,Math.pow(x/.27,2))*sm01(.25,.04,y);a.setXYZ(i,x*w,y+lift-.36,a.getZ(i))}g.computeVertexNormals();C[k]=g}hg=C[k]}const hm=new THREE.Mesh(hg,mat(skin));hm.position.set(0,.36,0);if(bd==='fat')hm.scale.set(1.07,1,1);hm.castShadow=hm.receiveShadow=true;head.add(hm)}   /* 얼굴: 이마에서 턱까지 한 덩어리 곡면 */
  const LK=o.look||{},nz=LK.nose==='high'?1.3:LK.nose==='small'?.75:(LK.noseShape==='long'?1.3:LK.noseShape==='button'?.82:LK.noseShape==='pointed'?1.12:1),nw=LK.noseShape==='wide'?1.45:LK.noseShape==='pointed'?.78:LK.noseShape==='button'?1.12:1,lpz=LK.lips==='full'?1.5:LK.lips==='thin'?.7:1,chinW=LK.jaw==='vline'?.17:LK.jaw==='soft'?.32:.26,eyeC=LK.eye||0x2a2140,es=LK.eyeShape||'round',gr=LK.grade||o.grade||'B',gm=gr==='S'?.98:gr==='A'?1.08:gr==='C'?.88:1*(1+.4*(o.eyeUp||0));   // 외모 등급: A(잘생김·예쁨) · B(평범) · C(못생김)
  const FS=LK.faceShape||'oval',MS=LK.mouthShape||'normal',mw=MS==='wide'?1.32:MS==='small'?.74:1,tilt=LK.eyeTilt==='up'?.16:LK.eyeTilt==='down'?-.14:0,ex=LK.eyeGap==='wide'?.2:LK.eyeGap==='close'?.145:.17,BS=LK.browShape||'straight',browRot=BS==='angry'?.22:BS==='soft'?-.22:BS==='arched'?.1:0,er=LK.ears==='big'?1.45:LK.ears==='small'?.8:1,fxs=FS==='round'?1.06:FS==='long'?.93:FS==='heart'?.98:1,fys=FS==='round'?.96:FS==='long'?1.09:1;   // 얼굴 개성: 얼굴형 · 입 · 눈매 · 눈 간격 · 눈썹 · 귀
  const eyeW=(es==='narrow'?.1:es==='big'?.125:.11)*gm*.88,eyeH=(es==='narrow'?.085:es==='big'?.15:es==='sleepy'?.085:.12)*(gr==='C'?.85:gm)*.86,eyeY=es==='sleepy'?.36:.385;   // 사람처럼 작고 단정한 눈
  for(const s of[-1,1]){
    {const EG=window.__SPG||(window.__SPG=new THREE.SphereGeometry(1,18,12)),ear=(rx,ry,rz,x,y,z,c)=>{const m=new THREE.Mesh(EG,mat(c));m.scale.set(rx*er,ry*er,rz*er);m.position.set(x,y,z);head.add(m)};ear(.032,.062,.044,s*.35,.35,-.015,skin);ear(.01,.036,.024,s*(.35+.028*er),.353,-.01,shade(skin,.82))}   /* 귀: 작고 둥근 귓바퀴 + 귓불 + 안쪽 오목한 그늘 */
  }
  const expr=o.expr||LK.expr,fg=new THREE.Group();fg.userData.keep=true;head.add(fg);sFace(fg,male,hair,skin,eyeC,sqHead,gr,o.eyeUp?Object.assign({},LK,{eyeScale:1+.45*o.eyeUp}):LK,expr);const face={g:fg,args:[male,hair,skin,eyeC,sqHead,gr,LK],cur:EXPR[expr]?expr:'neutral'};
  if(LK.mole)box(.03,.03,.02,0x5a3a2a,LK.mole==='l'?-.2:.2,.15,.337,head,{ns:true});   // 점
  if(LK.freckles){for(const [x,y] of[[-.26,.3],[-.2,.26],[-.12,.3],[.12,.3],[.2,.26],[.26,.3]])box(.03,.03,.02,0x9a6a4a,x,y,.325,head,{ns:true})}
  if(LK.glasses){const fc=shade(LK.frame||0x2a2a30,.68);for(const s of[-1,1]){const x=s*.146,y=.388;box(.25,.022,.025,fc,x,y+.14,.338,head,{ns:true});box(.25,.022,.025,fc,x,y-.1,.338,head,{ns:true});box(.022,.24,.025,fc,x-.125,y+.02,.338,head,{ns:true});box(.022,.24,.025,fc,x+.125,y+.02,.338,head,{ns:true})}box(.05,.03,.03,fc,0,.468,.34,head,{ns:true});box(.04,.03,.4,fc,-.36,eyeY+.08,.16,head,{ns:true});box(.04,.03,.4,fc,.36,eyeY+.08,.16,head,{ns:true})}
  RK=.8;
  const st=LK.style||(male?'short':'long');
  if(!out.bald)buildHair(head,out.cap||out.dive||(out.hat&&(male||out.hat===2))?(male?'buzz':'shortf'):st,hair,male,sqHead,bd==='fat',!LK.style,faceG==='S');   // 모자 · 잠수 후드 아래는 짧게
  if(out.cap){box(.8,.22,.72,out.cap,0,.8,0,head);box(.8,.07,.34,out.cap,0,.7,.46,head,{ns:true})}
  if(out.dive){   // 후드 · 마스크 · 스노클 · 호흡기
    box(.82,.3,.74,0x14141a,0,.78,0,head);box(.1,.52,.52,0x14141a,-.4,.5,0,head);box(.1,.52,.52,0x14141a,.4,.5,0,head);box(.82,.6,.12,0x14141a,0,.52,-.34,head);
    box(.84,.07,.68,0x14141a,0,.45,0,head,{ns:true});box(.7,.36,.12,0x14141a,0,.4,.34,head);
    const gl=new THREE.Mesh(new THREE.BoxGeometry(.56,.22,.05),new THREE.MeshLambertMaterial({color:0x8ad8ff,transparent:true,opacity:.55}));gl.position.set(0,.4,.405);head.add(gl);box(.1,.12,.06,0x14141a,0,.28,.4,head,{ns:true});
    box(.06,.62,.06,out.dive,-.42,.48,.18,head,{ns:true});box(.06,.06,.2,out.dive,-.42,.78,.1,head,{ns:true});
    box(.22,.12,.12,0x2a2a30,0,.13,.38,head);box(.06,.06,.3,0x1a1a22,.18,.14,.2,head,{ns:true});}
  const hs=.63-.035*k;{const dk=gr==='S'?(male?.85:.78):gr==='A'?(male?.92:.88):gr==='C'?1.04:(male?.96:.94);head.scale.set(hs*(LK.face||1)*fxs*dk*(gr==='S'?(male?.94:.87):gr==='A'?(male?.97:.93):gr==='C'?1.06:(male?.99:.97)),hs*fys*dk*(gr==='S'?1.04:gr==='A'?1.02:gr==='C'?.96:1),hs*dk)}   // 💎 S·A등급: 작은 얼굴   // 머리는 작게: 몸 전체의 약 1/5
  g.scale.setScalar(LK.tall||1);   // 몸 크기는 나이와 상관없이 성인 크기(1)로 통일한다. 가구·장면이 성인 기준이라 학생만 작으면 의자·책상이 너무 커 보였다 (머리 비율은 나이별 그대로)
  if(out.helmet){const gl=new THREE.Mesh(sphOf(.64),new THREE.MeshLambertMaterial({color:0xcfe8ff,transparent:true,opacity:.2,depthWrite:false}));gl.position.set(0,.36,0);gl.scale.set(1.12,1,1.06);head.add(gl);box(.78,.16,.78,0xf4f4f6,0,-.04,0,head,{ns:true});box(.5,.08,.04,0xffd23f,0,.72,.33,head,{ns:true})}   // 우주복 헬멧(투명 바이저)
  if(out.dive){   // 🤿 잠수 장비: 부력조끼(BCD) · 공기통 · 호흡기 호스 · 웨이트 벨트
    const ac=out.dive,cyl=(r,h,c,x,y,z,rx)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,14),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);if(rx)m.rotation.x=rx;body.add(m);return m};
    for(const sx of[-1,1])box(.05,.6,.4*td,ac,sx*.3*tw,1.04,0,body,{ns:true});
    box(.72*tw,.5,.5*td,0xe86a1a,0,1.1,0,body);box(.6*tw,.08,.54*td,0x14141a,0,.94,0,body,{ns:true});box(.5*tw,.06,.54*td,0x14141a,0,1.28,0,body,{ns:true});
    for(const sx of[-1,1]){box(.1,.32,.52*td,0xe86a1a,sx*.24*tw,1.3,0,body,{ns:true});box(.08,.1,.06,0x2a2a30,sx*.12,1.14,.27*td,body,{ns:true})}
    box(.14,.1,.05,0x2a2a30,-.18,1.2,.27*td,body,{ns:true});
    cyl(.19,1.0,0xc8ced8,0,1.1,-.46*td);cyl(.2,.14,0x2a2a30,0,.58,-.46*td);cyl(.08,.14,0x2a2a30,0,1.66,-.46*td);box(.16,.16,.1,0xe8c82a,0,1.1,-.67*td,body,{ns:true});
    box(.5,.05,.06,0x14141a,0,1.35,-.3*td,body,{ns:true});box(.5,.05,.06,0x14141a,0,.82,-.3*td,body,{ns:true});
    box(.05,.05,.5,0x1a1a22,.14,1.6,-.28,body,{ns:true});box(.05,.34,.05,0x1a1a22,.2,1.48,-.04,body,{ns:true});box(.05,.05,.36,0x1a1a22,.16,1.35,.16,body,{ns:true});
    box(.05,.05,.5,0xe8c82a,-.14,1.6,-.28,body,{ns:true});box(.05,.34,.05,0xe8c82a,-.2,1.48,-.04,body,{ns:true});
    box(.7*tw,.1,.48*td,0x2a2a30,0,.76,0,body);for(const wx of[-.26,-.1,.1,.26])box(.1,.12,.12,0x6a6a72,wx*tw,.76,.25*td,body,{ns:true});
  }
  if(out.pack){box(.56,.76,.3,0xe8e8ec,0,1.08,-.34,body);box(.18,.18,.04,0xff8a3a,.14,1.2,.2*td+.01,body,{ns:true});box(.18,.18,.04,0x3a8ae8,-.14,1.2,.2*td+.01,body,{ns:true})}   // 생명 유지 배낭과 가슴 패널
  const mask=new THREE.Group();head.add(mask);box(.6,.3,.1,0xf0f4f8,0,.14,.345,mask,{ns:true});box(.5,.05,.06,0xdde6ee,0,.3,.34,mask,{ns:true});for(const s3 of[-1,1])box(.04,.05,.44,0xf0f4f8,s3*.33,.2,.14,mask,{ns:true});mask.visible=false;
  RK=1;
  arms.forEach(a=>a.userData.base=a.children.length);   // 이보다 뒤에 붙는 것 = 손에 든 도구
  if(!out.bald){const hc=new THREE.Color(hair).getHex();head.children.forEach(c=>{if(c.isMesh&&c.material.color&&c.material.color.getHex()===hc){const y=c.position.y;if(y>.6)c.material=mat(shade(hair,1.16));else if(y<.3)c.material=mat(shade(hair,.86))}})}   // 윗머리는 은은하게 밝게, 아랫머리는 어둡게: 덩어리로 뭉개지지 않게
  head.scale.multiplyScalar(.9);   // 머리 전체 10% 축소
  if(gr==='A')head.scale.multiplyScalar(.95);   // 잘생김·예쁨: 머리 크기 5% 더 작게
  if(o.headUp)head.scale.multiplyScalar(1+.5*o.headUp);   // 만화 비율(시험): 머리를 키운다. 1이면 약 1.5배
  head.children.forEach(c=>{if(!c.userData.keep&&c.position.y>.58){c.position.y=.58+(c.position.y-.58)*.8;c.scale.y*=.9}});   // 정수리 위 머리 파츠는 더 낮게
  body.children.forEach(c=>{if(legs.indexOf(c)>=0)return;if(c===head||arms.indexOf(c)>=0){c.position.y=.7+(c.position.y-.7)*1.1;return}if(c.position.y>.72||c.position.y===0){c.position.y=c.position.y*1.1-.07;c.scale.y*=1.1}});   // 몸통 10% 길게(엉덩이 .7 기준): 목·어깨·옷이 함께 올라간다
  if(faceG==='C')body.scale.x*=.9;   // 못생김: 가로 폭 10% 줄임 (얼굴 · 몸 · 팔다리 모두, 게임에서 g 크기를 바꿔도 유지)
  shoulderFollow(shm,arms,asz);   // 몸통 늘리기 뒤에 붙인다
  let heroFix=null;
  if(o.legShort){const c=Math.min(1,o.legShort),s=1-.3*c,fix=heroFix=new THREE.Group();   // 만화 비율(시험): 다리·팔을 짧게 하고 몸 전체를 내려 발이 바닥에 닿게 한다
    legs.forEach(l=>l.scale.set(.9*s,s,.9*s));arms.forEach(a=>a.scale.multiplyScalar(1-.14*c));g.add(fix);fix.add(body);fix.position.y=fix.userData.y=-.7*(1-s)}
  if(out.costume)costumeEnd({out,head,arms,legs,lsz});
  return {g,body,fix:heroFix,legs,arms,head,male,age:o.age,mask,costume:out.costume||null,face,tilt:(EXPR[expr]&&EXPR[expr].tilt)||0};
}
/* 아이: 머리는 크고 몸통·팔은 작게 (어른 몸을 줄이기만 하면 어른 같아 보인다) */
function kidify(p){if(!p||p.kidded)return;p.kidded=1;p.head.scale.multiplyScalar(1.75);p.arms.forEach(a=>{a.scale.set(.85,.8,.85)});p.legs.forEach(l=>{l.scale.set(.9,.9,.9)})}
/* ⚡ 주변 사람 그림자 단순화: 몸 조각 100여 개가 그림자를 만드는 대신 발밑의 둥근 얼룩 하나만 그린다(주인공은 그대로) */
function blobShadow(p){
  p.g.traverse(m=>{if(m.isMesh)m.castShadow=false});
  if(!window.__BLOB){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,4,32,32,32);
    r.addColorStop(0,'rgba(0,0,0,.42)');r.addColorStop(.6,'rgba(0,0,0,.25)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64);
    const g=new THREE.PlaneGeometry(.95,.95);g.rotateX(-Math.PI/2);
    window.__BLOB={g,m:new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})}}
  const b=new THREE.Mesh(window.__BLOB.g,window.__BLOB.m);b.position.y=.025;b.userData.extra=1;p.g.add(b);p.blob=b;return p}
/* 🧹 그래픽 카드에 올려 둔 모양·그림을 내려놓는다. 다시 그릴 때는 three.js 가 알아서 다시 올리므로 함께 쓰는 것을 내려놓아도 괜찮다 */
function gpuFree(root){root.traverse(m=>{if(!m.geometry)return;m.geometry.dispose();for(const x of [].concat(m.material))if(x&&x.map)x.map.dispose()})}
function disposePerson(p){if(p&&p.g.parent){p.g.parent.remove(p.g);gpuFree(p.g)}}
function poseTick(p,pose,t){
  if(p.lazy)p.build();   // 장면 인물은 처음 움직일 때 몸을 만든다(05-0020-helpers.js lazyPerson)
  if(p.blob)p.blob.visible=!p.g.rotation.x&&!['sit','study','game','cheers','read','nap','sleep','swim'].includes(pose);
  if(p.mask){const sc=(typeof S!=='undefined'&&S&&S.scene)||'';p.mask.visible=!!window.__maskOn&&!(sc==='home'||sc.startsWith('home_')||['covid_news','kidsroom','nursery','bedroom'].includes(sc))}   // 2020년: 집 밖에서는 모두 마스크
  const {body,head,legs,arms}=p;
  if(!p.bat){p.bat=box(.14,1.5,.14,0xc99a5a,0,-.9,.35,arms[0],{ns:true});p.bat.rotation.x=-.6;p.bat.visible=false}
  p.bat.visible=pose==='swing';
  if(!p.rifle){p.rifle=new THREE.Group();arms[0].add(p.rifle);box(.08,.95,.09,0x2a2c30,0,-.95,.04,p.rifle,{ns:true});box(.1,.34,.16,0x4a3a2a,0,-.35,.02,p.rifle,{ns:true});box(.07,.22,.08,0x1a1c20,0,-.75,.14,p.rifle,{ns:true});p.rifle.visible=false}
  p.rifle.visible=pose==='aim'||(pose==='run'&&/^sf_/.test(S.scene||''));
  if(!p.book){p.book=box(.46,.07,.36,0x2a5fa8,.12,-.62,.22,arms[0],{ns:true});p.book.rotation.x=-1.0;box(.44,.05,.34,0xf6f0dc,0,.04,0,p.book,{ns:true})}
  p.book.visible=pose==='read'||pose==='readst';
  /* ---- 동아리 동작 소품 (해당 동작일 때만 보인다) ---- */
  if(!p.cp){p.cp={};const cp=p.cp,G=()=>{const g=new THREE.Group();return g};
    {const g=G();p.g.add(g);box(.5,.44,.12,0xc0702a,0,1.0,.34,g,{ns:true});box(.14,.14,.14,0x2a1a10,0,1.0,.41,g,{ns:true});box(.08,.8,.08,0x6a4a2a,.42,1.28,.34,g,{ns:true}).rotation.z=-.9;box(.1,.12,.1,0x2a1a10,.7,1.52,.34,g,{ns:true});cp.guitar=g}   // 기타
    {const g=G();arms[0].add(g);box(.05,.55,.05,0xe8d8b0,0,-.95,.06,g,{ns:true});cp.stickL=g;const h=G();arms[1].add(h);box(.05,.55,.05,0xe8d8b0,0,-.95,.06,h,{ns:true});cp.stickR=h}   // 드럼 스틱
    {const g=G();arms[0].add(g);box(.34,.2,.34,0xe8e0d0,0,-.8,.25,g,{ns:true});cp.bowl=g;const h=G();arms[1].add(h);box(.06,.5,.06,0xb08a50,0,-.95,.06,h,{ns:true});box(.14,.12,.04,0xb08a50,0,-1.25,.06,h,{ns:true});cp.spoon=h}   // 그릇 · 국자
    {const g=G();arms[0].add(g);box(.34,.24,.26,0x1a1a20,0,-.85,.2,g,{ns:true});box(.14,.14,.14,0x3a3a46,0,-.85,.36,g,{ns:true});box(.06,.06,.06,0xff2a2a,.1,-.72,.22,g,{ns:true});cp.cam=g}   // 카메라
    {const g=G();arms[1].add(g);box(.05,.6,.05,0x8a6a42,0,-.9,.06,g,{ns:true});box(.1,.2,.06,0xe8402a,0,-1.28,.06,g,{ns:true});cp.brush=g;const h=G();arms[0].add(h);box(.42,.04,.32,0xe8c890,0,-.8,.2,h,{ns:true});for(let i=0;i<4;i++)box(.07,.05,.07,[0xff5a5a,0x5ad8ff,0xffd23f,0x7aff7a][i],-.12+i*.08,-.77,.2,h,{ns:true});cp.pal=h}   // 붓 · 팔레트
    {const g=G();p.g.add(g);box(.56,.04,.38,0x888890,0,.96,.5,g,{ns:true});box(.56,.36,.04,0x222228,0,1.16,.34,g,{ns:true}).rotation.x=-.2;box(.46,.28,.02,0x4aff8a,0,1.16,.36,g,{ns:true});cp.laptop=g}   // 노트북
    {const g=G();arms[1].add(g);box(.08,.34,.08,0xcfeaff,0,-.95,.08,g,{ns:true});box(.07,.2,.07,0x5aff9a,0,-1.02,.08,g,{ns:true});cp.tube=g}   // 시험관
    {const g=G();p.g.add(g);box(.62,.44,.5,0xc8a070,0,1.0,.5,g,{ns:true});box(.5,.1,.38,0xf0e4c8,0,1.26,.5,g,{ns:true});cp.carton=g}   // 상자
    {const g=G();arms[1].add(g);box(.3,.26,.2,0x8ab0e8,0,-.9,.14,g,{ns:true});box(.34,.06,.06,0x8ab0e8,.2,-.8,.14,g,{ns:true}).rotation.z=-.5;cp.can=g}   // 물뿌리개
    {const g=G();arms[1].add(g);box(.1,.4,.1,0xff8a2a,0,-1.05,.08,g,{ns:true});box(.12,.12,.1,0x3f9a4a,0,-1.28,.08,g,{ns:true});cp.carrot=g}   // 당근
    {const g=G();arms[0].add(g);box(.06,.5,.04,0xc8ccd6,0,-1.12,.07,g,{ns:true});box(.08,.2,.07,0x2a2a30,0,-.82,.07,g,{ns:true});cp.knife=g}
    {const g=G();arms[0].add(g);box(.07,1.3,.07,0xe0b878,0,-1.2,.12,g,{ns:true});box(.38,.44,.06,0xc8d0d8,0,-1.98,.12,g,{ns:true});box(.28,.07,.07,0x3a2a1a,0,-.58,.12,g,{ns:true});cp.shovel=g}   // 흉내 내는 칼 (연극 소품처럼 짧다)
    {const g=G();arms[1].add(g);box(.035,.035,.2,0xf4f0e6,0,-1.02,.1,g,{ns:true});box(.04,.04,.05,0xff6a1a,0,-1.02,.22,g,{ns:true});cp.cig=g}
    {const g=G();arms[1].add(g);box(.12,.17,.12,0xdfe8f0,0,-1.02,.1,g,{ns:true});box(.1,.09,.1,0xe8d27a,0,-1.05,.1,g,{ns:true});cp.glass=g}   // 술잔   // 담배 (끝이 붉게 탄다)
  }
  p.cp.cig.visible=pose==='smoke';p.cp.shovel.visible=pose==='dig';p.cp.glass.visible=pose==='cheers';
  {const cp=p.cp;cp.guitar.visible=pose==='strum';cp.stickL.visible=cp.stickR.visible=pose==='drum';cp.bowl.visible=cp.spoon.visible=pose==='stir';cp.cam.visible=pose==='film';cp.brush.visible=cp.pal.visible=pose==='paint';cp.laptop.visible=pose==='typing';cp.tube.visible=pose==='tube';cp.carton.visible=pose==='carry';cp.can.visible=pose==='water';cp.carrot.visible=pose==='feed';cp.knife.visible=pose==='stab'}
  body.position.set(0,0,0);body.rotation.set(0,0,0);head.rotation.set(0,0,0);
  if(p.fix)p.fix.position.y=['sit','study','game','cheers','read','nap','sleep'].includes(pose)?0:p.fix.userData.y;   // 앉은 자세는 엉덩이가 의자 면에 그대로 닿게 몸을 내리지 않는다

  legs.forEach(l=>l.rotation.set(0,0,0));arms.forEach(a=>a.rotation.set(0,0,0));
  switch(pose){
    case'dig':{const q=(t*1.5)%1,w=Math.sin(q*Math.PI*2);arms[0].rotation.x=-.75-.45*w;arms[1].rotation.x=-.6-.45*w;arms[0].rotation.z=.12;arms[1].rotation.z=-.12;body.rotation.x=.3+.18*w;head.rotation.x=.25;legs[0].rotation.x=-.35;legs[1].rotation.x=.15;body.position.y=-.03*Math.max(0,w);break}
    case'jack':{const s=(1-Math.cos(t*7))/2;arms[0].rotation.z=-s*2.7;arms[1].rotation.z=s*2.7;legs[0].rotation.z=-s*.28;legs[1].rotation.z=s*.28;body.position.y=s*.12;break}
    case'aim':{arms[0].rotation.x=-1.4;arms[1].rotation.x=-1.25;arms[1].rotation.z=.25;arms[0].rotation.z=-.1;body.rotation.x=.1;head.rotation.x=.08;head.rotation.y=Math.sin(t*.8)*.05;body.position.y=Math.sin(t*1.6)*.01;break}
    case'walk':{const s=Math.sin(t*8);legs[0].rotation.x=s*.75;legs[1].rotation.x=-s*.75;arms[0].rotation.x=-s*.6;arms[1].rotation.x=s*.6;body.position.y=Math.abs(Math.cos(t*8))*.07;head.rotation.y=Math.sin(t*1.5)*.12;break}
    case'sit':case'study':case'game':case'cheers':{
      legs.forEach(l=>l.rotation.x=-1.45);
      if(pose==='sit'){arms.forEach(a=>a.rotation.x=-.35);head.rotation.y=Math.sin(t*.8)*.2}
      else if(pose==='cheers'){const k=(t%5)/5,u=k<.15?k/.15:k<.5?1:k<.62?1-(k-.5)/.12:0;arms[1].rotation.x=-.35-u*1.75;arms[1].rotation.z=.1+u*.35;arms[0].rotation.x=-.3;head.rotation.x=-u*.18;head.rotation.y=Math.sin(t*.8)*.15;body.rotation.x=.04}
      else if(pose==='study'){head.rotation.x=.5;arms[0].rotation.x=-1.05;arms[1].rotation.x=-1.15+Math.sin(t*9)*.1;arms[1].rotation.z=.15;body.rotation.x=.08;head.rotation.y=Math.sin(t*.7)*.08}
      else{arms[0].rotation.x=-1.25+Math.sin(t*13)*.14;arms[1].rotation.x=-1.25+Math.sin(t*13+2)*.14;body.rotation.x=.12;head.rotation.x=.12;head.rotation.y=Math.sin(t*1.3)*.1}
      break}
    case'read':{legs.forEach(l=>l.rotation.x=-1.45);arms[0].rotation.x=-1.25;arms[1].rotation.x=-1.0;arms[1].rotation.z=.2;head.rotation.x=.45;body.rotation.x=.06;head.rotation.y=Math.sin(t*.6)*.06;if(Math.sin(t*.8)>.97)arms[1].rotation.x=-1.4;break}
    case'sad':{head.rotation.x=.62;body.rotation.x=.12;arms[0].rotation.x=.1;arms[1].rotation.x=.1;arms[0].rotation.z=.08;arms[1].rotation.z=-.08;body.position.y=Math.sin(t*1.1)*.012;head.rotation.y=Math.sin(t*.5)*.1;break}
    case'run':{const s=Math.sin(t*13);legs[0].rotation.x=s*1.0;legs[1].rotation.x=-s*1.0;arms[0].rotation.x=-s*.95;arms[1].rotation.x=s*.95;body.position.y=Math.abs(Math.cos(t*13))*.12;body.rotation.x=.15;head.rotation.x=-.08;break}
    case'lift':{const a=(Math.sin(t*3)+1)/2;arms.forEach(x=>x.rotation.x=-a*2.7);body.position.y=-a*.1;legs.forEach(l=>l.rotation.x=a*.08);head.rotation.x=-a*.25;break}
    case'kick':{legs[0].rotation.x=Math.sin(t*5)*1.1-.2;legs[1].rotation.x=-.08;arms[0].rotation.x=-Math.sin(t*5)*.7;arms[1].rotation.x=Math.sin(t*5)*.7;body.rotation.x=.08;break}
    case'swing':{body.rotation.y=Math.sin(t*4)*1.0;arms.forEach(x=>x.rotation.x=-1.25);head.rotation.y=-Math.sin(t*4)*.4;break}
    case'shoot':{const k=(t*1.1)%1,j=Math.sin(k*Math.PI);body.position.y=j*.9;arms.forEach(x=>x.rotation.x=-2.5*j);legs.forEach(l=>l.rotation.x=-j*.25);head.rotation.x=-j*.3;break}
    case'swim':{arms[0].rotation.x=t*6;arms[1].rotation.x=t*6+Math.PI;legs[0].rotation.x=Math.sin(t*14)*.4;legs[1].rotation.x=-Math.sin(t*14)*.4;head.rotation.y=Math.sin(t*3)*.3;break}
    case'wave':{arms[1].rotation.x=-2.7+Math.sin(t*7)*.3;arms[0].rotation.x=Math.sin(t*1.5)*.06;head.rotation.y=Math.sin(t*1.2)*.2;break}
    case'pray':{arms[0].rotation.x=-1.0;arms[1].rotation.x=-1.0;arms[0].rotation.z=-.45;arms[1].rotation.z=.45;head.rotation.x=.45;body.rotation.x=.05;body.position.y=Math.sin(t*1.2)*.01;break}
    case'kneel':{arms[0].rotation.x=-1.0;arms[1].rotation.x=-1.0;arms[0].rotation.z=-.45;arms[1].rotation.z=.45;head.rotation.x=.4;body.position.y=-.24+Math.sin(t*9)*.006;break}   // 무릎 꿇고 두 손 모아 빌기
    case'preach':{arms[0].rotation.x=-.5+Math.sin(t*2.3)*.5;arms[1].rotation.x=-1.0+Math.sin(t*3.1)*.6;head.rotation.y=Math.sin(t*1.1)*.25;body.position.y=Math.abs(Math.sin(t*2.3))*.02;break}
    case'bowl':{const k=(t*.5)%1;if(k<.5){arms[1].rotation.x=-.2+k*.6;body.rotation.x=0}else{const u=(k-.5)*2;arms[1].rotation.x=-1.8*Math.sin(u*Math.PI);body.rotation.x=.25*Math.sin(u*Math.PI);legs[0].rotation.x=-.4*Math.sin(u*Math.PI)}arms[0].rotation.x=.1;head.rotation.y=-.2;break}
    case'sing':{arms[1].rotation.x=-1.5;arms[1].rotation.z=.2;arms[0].rotation.x=Math.sin(t*2.6)*.5-.3;head.rotation.x=-.12+Math.sin(t*5)*.05;body.position.y=Math.abs(Math.sin(t*2.6))*.03;break}
    case'peace':{arms[1].rotation.x=-2.5;arms[1].rotation.z=-.3;arms[0].rotation.x=-2.3;arms[0].rotation.z=.3;head.rotation.z=Math.sin(t*1.3)*.15;body.position.y=Math.abs(Math.sin(t*2))*.02;break}
    case'dance':{const b=Math.sin(t*6);arms[0].rotation.x=-2.2+b*.6;arms[1].rotation.x=-2.2-b*.6;body.position.y=Math.abs(b)*.08;body.rotation.y=Math.sin(t*3)*.3;legs[0].rotation.x=b*.3;legs[1].rotation.x=-b*.3;head.rotation.z=b*.12;break}
    case'nap':{legs.forEach(l=>l.rotation.x=-1.45);arms.forEach(a=>a.rotation.x=-1.3);body.rotation.x=.95;head.rotation.x=.55;body.position.y=Math.sin(t*1.4)*.015;break}
    case'sleep':{arms.forEach(a=>a.rotation.x=0);body.position.y=Math.sin(t*1.6)*.015;break}
    case'strum':{arms[0].rotation.x=-1.25;arms[0].rotation.z=-.35;arms[1].rotation.x=-.75+Math.sin(t*9)*.22;arms[1].rotation.z=.25;body.rotation.y=-.18+Math.sin(t*2)*.05;body.position.y=Math.abs(Math.sin(t*2.2))*.025;head.rotation.x=.18;head.rotation.y=Math.sin(t*1.2)*.2;legs[0].rotation.x=Math.sin(t*4.4)*.12;break}
    case'drum':{const a=Math.abs(Math.sin(t*7)),b=Math.abs(Math.cos(t*7));arms[0].rotation.x=-1.0-a*.7;arms[1].rotation.x=-1.0-b*.7;arms[0].rotation.z=-.25;arms[1].rotation.z=.25;body.position.y=Math.abs(Math.sin(t*3.5))*.03;head.rotation.z=Math.sin(t*3.5)*.12;head.rotation.x=.1;legs[1].rotation.x=-.5+Math.abs(Math.sin(t*3.5))*.3;break}
    case'stir':{arms[0].rotation.x=-1.0;arms[1].rotation.x=-1.2;arms[1].rotation.z=Math.sin(t*5)*.4;arms[1].rotation.y=Math.cos(t*5)*.25;head.rotation.x=.4;body.rotation.x=.1;body.position.y=Math.abs(Math.sin(t*5))*.01;break}
    case'film':{arms[0].rotation.x=-2.0;arms[0].rotation.z=-.15;arms[1].rotation.x=-1.9;arms[1].rotation.z=.2;head.rotation.x=-.05;head.rotation.y=Math.sin(t*.6)*.35;body.rotation.y=Math.sin(t*.6)*.15;legs[0].rotation.x=.1;legs[1].rotation.x=-.1;break}
    case'paint':{arms[0].rotation.x=-1.25;arms[0].rotation.z=-.2;arms[1].rotation.x=-1.55+Math.sin(t*3)*.25;arms[1].rotation.z=Math.sin(t*2.2)*.35;head.rotation.x=.15;head.rotation.y=Math.sin(t*.9)*.18;body.rotation.y=.12;break}
    case'typing':{arms[0].rotation.x=-1.3+Math.sin(t*14)*.1;arms[1].rotation.x=-1.3+Math.sin(t*14+2)*.1;arms[0].rotation.z=-.1;arms[1].rotation.z=.1;head.rotation.x=.3;head.rotation.y=Math.sin(t*.7)*.1;body.rotation.x=.08;break}
    case'tube':{arms[1].rotation.x=-2.0+Math.sin(t*3)*.12;arms[1].rotation.z=.15+Math.sin(t*3)*.1;arms[0].rotation.x=-.5;head.rotation.x=-.12;head.rotation.y=Math.sin(t*1.1)*.18;body.position.y=Math.abs(Math.sin(t*1.5))*.015;break}
    case'act':{const k=(Math.sin(t*1.1)+1)/2;arms[0].rotation.x=-2.6*k;arms[0].rotation.z=-.5;arms[1].rotation.x=-.4-k*1.1;arms[1].rotation.z=.4;head.rotation.x=-.3*k;head.rotation.y=Math.sin(t*.55)*.3;body.rotation.y=Math.sin(t*.55)*.2;body.position.y=k*.03;break}
    case'carry':{arms[0].rotation.x=-1.35;arms[1].rotation.x=-1.35;arms[0].rotation.z=-.12;arms[1].rotation.z=.12;body.rotation.x=-.06;body.position.y=Math.abs(Math.sin(t*3))*.02;head.rotation.x=.12;legs[0].rotation.x=Math.sin(t*3)*.15;legs[1].rotation.x=-Math.sin(t*3)*.15;break}
    case'water':{arms[1].rotation.x=-1.45;arms[1].rotation.z=.15;arms[0].rotation.x=.15;body.rotation.x=.22;head.rotation.x=.3;head.rotation.y=Math.sin(t*1.4)*.2;body.position.y=Math.sin(t*2)*.01;break}
    case'feed':{arms[1].rotation.x=-1.7+Math.sin(t*2)*.1;arms[1].rotation.z=.1;arms[0].rotation.x=-.3;body.rotation.x=.32;head.rotation.x=.35;head.rotation.y=Math.sin(t*1.2)*.15;legs[0].rotation.x=-.18;legs[1].rotation.x=.18;break}
    case'readst':{arms[0].rotation.x=-1.25;arms[1].rotation.x=-1.0;arms[1].rotation.z=.2;head.rotation.x=.4;body.rotation.x=.05;head.rotation.y=Math.sin(t*.6)*.06;body.position.y=Math.sin(t*1.3)*.008;if(Math.sin(t*.8)>.97)arms[1].rotation.x=-1.4;break}
    case'smoke':{const k=(t%7)/7,u=k<.08?k/.08:k<.38?1:k<.46?1-(k-.38)/.08:0,ex=(k>.46&&k<.78)?Math.sin((k-.46)/.32*Math.PI):0;arms[1].rotation.x=-.35-u*2.0;arms[1].rotation.z=.12+u*.5;arms[0].rotation.x=-.15;arms[0].rotation.z=-.1;head.rotation.x=-ex*.3+u*.06;body.rotation.x=.05;body.position.z=-.04;break}
    case'gaze':{head.rotation.y=Math.sin(t*.55)*.55;head.rotation.x=.04+Math.sin(t*.8)*.07;arms[0].rotation.x=-.12;arms[1].rotation.x=-.18+Math.sin(t*.5)*.05;arms[1].rotation.z=.08;body.rotation.y=Math.sin(t*.55)*.08;body.position.y=Math.sin(t*1.1)*.006;break}
    case'clap':{const c=Math.abs(Math.sin(t*7));arms[0].rotation.x=-1.2;arms[1].rotation.x=-1.2;arms[0].rotation.z=.04+c*.34;arms[1].rotation.z=-.04-c*.34;head.rotation.y=Math.sin(t*1.3)*.15;body.position.y=Math.abs(Math.sin(t*7))*.012;break}
    case'punch':{const k=(t%1.6)/1.6,a=k<.22?Math.sin(k/.22*Math.PI):0;arms[0].rotation.x=-.5-a*1.6;arms[0].rotation.z=-.08;arms[1].rotation.x=-1.05;arms[1].rotation.z=.35;body.rotation.y=-a*.45;body.rotation.x=a*.14;legs[0].rotation.x=a*.5;legs[1].rotation.x=-a*.3;head.rotation.x=.06;body.position.y=Math.abs(Math.sin(t*5))*.015;break}
    case'reel':{const k=(t%1.6)/1.6,r=(k>.2&&k<.85)?Math.sin((k-.2)/.65*Math.PI):0;body.rotation.x=-r*.45;body.position.z=-r*.35;head.rotation.x=-r*.35;head.rotation.z=r*.25;arms[0].rotation.x=-r*1.3;arms[1].rotation.x=-r*1.1;arms[0].rotation.z=-r*.5;arms[1].rotation.z=r*.5;legs[0].rotation.x=r*.4;legs[1].rotation.x=-r*.4;break}
    case'stab':{const k=(t%2)/2,a=k<.25?Math.sin(k/.25*Math.PI):0;arms[0].rotation.x=-.9-a*.9;arms[1].rotation.x=-.6;body.rotation.x=a*.25;body.position.z=a*.3;legs[0].rotation.x=a*.6;legs[1].rotation.x=-a*.3;head.rotation.x=.1;break}
    case'flinch':{const k=(t%2)/2,r=(k>.22&&k<.95)?Math.sin((k-.22)/.73*Math.PI):0;body.rotation.x=r*.5;body.position.z=-r*.3;head.rotation.x=r*.35;arms[0].rotation.x=-r*.9;arms[1].rotation.x=-r*.9;arms[0].rotation.z=-r*.3;arms[1].rotation.z=r*.3;legs[0].rotation.x=r*.3;legs[1].rotation.x=-r*.3;break}
    default:{arms[0].rotation.x=Math.sin(t*1.5)*.06;arms[1].rotation.x=-Math.sin(t*1.5)*.06;arms[0].rotation.z=-.04;arms[1].rotation.z=.04;head.rotation.y=Math.sin(t*.8)*.15;body.position.y=Math.abs(Math.sin(t*2))*.012;
      /* 🌱 살아 있는 것처럼: 가만히 서 있는 사람도 몇 초마다 작은 행동을 한다(둘러보기 · 머리 긁기 · 기지개 · 몸무게 옮기기) */
      const c=(t*.11+(p.lifeSeed||(p.lifeSeed=RND()*7)))%4,u=k=>{const x=(c-k)/.25;return x>0&&x<1?Math.sin(x*Math.PI):0};
      head.rotation.y+=u(0)*Math.sin(t*2.2)*.6;
      const s=u(1);arms[1].rotation.x-=s*1.1;arms[1].rotation.z+=s*.12;head.rotation.x+=s*.12;
      const st=u(2);arms[0].rotation.x-=st*.9;arms[1].rotation.x-=st*.9;body.position.y+=st*.04;head.rotation.x-=st*.25;
      const w=u(3);body.rotation.z=w*.06*Math.sin(t*3);legs[0].rotation.x+=w*.12;break}
  }
  /* 🌱 앉아 있거나 자는 사람도 숨 쉬고 가끔 자세를 고친다 */
  if(pose==='sit'){const c=(t*.09+(p.lifeSeed||(p.lifeSeed=RND()*7)))%3,x=(c-1)/.35,u=x>0&&x<1?Math.sin(x*Math.PI):0;body.rotation.x=-u*.12;arms[1].rotation.x-=u*.9;head.rotation.x-=u*.15;body.position.y+=Math.sin(t*1.7)*.006}
  if(pose==='sleep'){const c=(t*.06+(p.lifeSeed||(p.lifeSeed=RND()*7)))%3,x=(c-1)/.4,u=x>0&&x<1?Math.sin(x*Math.PI):0;head.rotation.y=u*.5;arms[1].rotation.x=-u*.6}
  /* 팔꿈치: 동작마다 굽힌다. 손에 도구가 보이는 팔은 도구가 손에서 떨어지지 않게 편 채로 둔다 */
  {const free=a=>!a.children.some((c,i)=>i>=a.userData.base&&c.visible&&!c.userData.batch),E=[0,0];
    const bend=(i,e,up)=>{if(free(arms[i])){E[i]=e;if(up)arms[i].rotation.x+=up}};
    if(pose==='sit'){bend(0,-.9);bend(1,-.9)}
    else if(pose==='study'||pose==='game'||pose==='typing'||pose==='nap'){bend(0,-.85,.7);bend(1,-.85,.7)}
    else if(pose==='read'||pose==='readst')bend(1,-.8,.5);
    else if(pose==='walk'){bend(0,-.3);bend(1,-.3)}
    else if(pose==='run'){bend(0,-1.3);bend(1,-1.3)}
    else if(pose==='wave')bend(1,-.75+Math.sin(t*7)*.35,.3);
    else if(pose==='clap'){bend(0,-1.0,.55);bend(1,-1.0,.55)}
    else if(pose==='pray'||pose==='kneel'){bend(0,-1.15,.5);bend(1,-1.15,.5)}
    else if(pose==='sing')bend(1,-1.6,.7);
    else{for(const i of[0,1]){const x=arms[i].rotation.x;if(!['sleep','swim','jack','lift','shoot','aim','swing','dig','carry','bowl','dance','peace'].includes(pose))bend(i,x<-.6?-Math.min(.7,(-x-.6)*.8):0,x<-.6?Math.min(.45,(-x-.6)*.5):0)}}
    arms.forEach((a,i)=>{if(a.userData.elbow)a.userData.elbow.rotation.x=E[i]})}
  /* 무릎: 앉으면 종아리가 바닥 쪽으로 접히고, 걷고 뛰고 찰 때는 앞으로 나가는(뒤로 젖힌) 다리가 굽는다 */
  legs.forEach((l,i)=>{const kn=l.userData.knee;if(!kn)return;let k=0;const sg=i?-1:1;
    if(l.rotation.x<=-1.35)k=-l.rotation.x;
    else if(pose==='walk')k=Math.max(0,-Math.cos(t*8)*sg)*.95;
    else if(pose==='run')k=.25+Math.max(0,-Math.cos(t*13)*sg)*1.35;
    else if(pose==='kick')k=i?.1:Math.max(0,Math.sin(t*5))*1.2;
    else if(pose==='shoot')k=Math.max(0,-l.rotation.x)*1.8;
    else if(pose==='dig'&&!i)k=.55;
    else if(pose==='kneel')k=1.76;   // 발끝이 바닥에 묻히지 않게 종아리를 살짝 든다
    kn.rotation.x=k});
  if(p.tilt)head.rotation.x+=p.tilt;   // 표정에 따른 고개 각도
}
function placePerson(p,x,y,z,yaw,lying){
  p.g.position.set(x,y,z);
  p.g.rotation.order=lying?'YXZ':'XYZ';
  if(lying){p.g.rotation.set(lying==='prone'?Math.PI/2:-Math.PI/2,yaw||0,0)}else p.g.rotation.set(0,yaw||0,0);
}
