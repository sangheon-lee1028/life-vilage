/* ===== 방 안 (집안 형편 3단계) =====
 * 한쪽 벽 두 개만 세운 단면도. 좌표는 방 중심 기준이고 root.position.x 만큼 떨어진 곳에 놓는다.
 * 같은 일(공부·잠)을 해도 부유한 집은 넓고 반짝이고, 어려운 집은 좁고 낡고 어둡다. */
let _ao=null;
function aoMat(){if(_ao)return _ao;const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(20,12,6,.34)');g.addColorStop(.45,'rgba(20,12,6,.12)');g.addColorStop(1,'rgba(20,12,6,0)');x.fillStyle=g;x.fillRect(0,0,4,64);
  return _ao=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})}
function roomShell(root,W,D,H,floorC,wallC,trim,fk,wk){
  const B=(w,h,d,c,x,y,z,o)=>box(w,h,d,c,x,y,z,root,o);
  root.userData.room={W,D,H,fk:fk||'wood'};
  B(W,.3,D,surf(fk||'wood',floorC,W,D,4),0,-.15,0);
  /* 🏗 방 아래 받침(모형 같은 느낌)과 벽이 만나는 곳의 옅은 그늘·윗몰딩 */
  {const dk=new THREE.Color(floorC).multiplyScalar(.55).getHex();B(W+.7,.22,D+.55,dk,-.1,-.41,-.02,{ns:true});B(W+1.0,.12,D+.85,0x4a4038,-.1,-.58,-.02,{ns:true});
    B(W+.62,.14,.4,trim||0xd8cfae,0,H+.02,-D/2-.15,{ns:true}).userData.wall=1;B(.4,.14,D,trim||0xd8cfae,-W/2-.15,H+.02,0,{ns:true}).userData.wall=1;
    const sh=(pw,ph,x,y,z,rx,rz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),aoMat());m.position.set(x,y,z);m.rotation.set(rx,0,rz||0);m.userData.fx=1;m.userData.wall=1;m.renderOrder=1;root.add(m)};
    sh(W,.9,0,.012,-D/2+.45,-Math.PI/2);sh(D,.9,-W/2+.45,.012,0,-Math.PI/2,Math.PI/2);}
  B(W+.6,H,.3,surf(wk||'wall',wallC,W,H,6),0,H/2,-D/2-.15).userData.wall=1;B(.3,H,D,surf(wk||'wall',wallC,D,H,6),-W/2-.15,H/2,0).userData.wall=1;
  B(W,.28,.34,trim||0xd8cfae,0,.14,-D/2+.02,{ns:true}).userData.wall=1;B(.34,.28,D,trim||0xd8cfae,-W/2+.02,.14,0,{ns:true}).userData.wall=1;
  return B;
}
const propShade=(c,k)=>new THREE.Color(c).multiplyScalar(k).getHex();
const propRod=(root,rt,rb,h,c,x,y,z)=>{const m=new THREE.Mesh(cylOf(rt,rb,h,10),mat(c));m.position.set(x,y,z);m.castShadow=true;root.add(m);return m};
/* 밋밋한 상자(사물함·서류장·냉장고·자판기) 앞면에 문·손잡이·받침을 붙인다. face: 'z'(정면) 또는 'x'(왼쪽 벽에 붙은 것) */
function cabFace(B,w,h,d,c,x,y,z,kind,face){
  const P=(a,hh,col,du,yy,out)=>face==='x'?B(.03,hh,a,col,x+d/2+out,yy,z+du,{ns:true}):B(a,hh,.03,col,x+du,yy,z+d/2+out,{ns:true});
  const bot=y-h/2,top=y+h/2,dk=propShade(c,.62),mid=propShade(c,1.08),metal=0xc8ccd4;
  P(w-.04,.09,dk,0,bot+.05,.012);P(w,.06,mid,0,top-.03,.018);
  if(kind==='locker'){for(const s of[-1,1])P(.025,h-.2,dk,s*(w/2-.07),y,.012);
    for(let i=0;i<3;i++){P(w*.45,.03,dk,0,top-.22-i*.08,.014);P(w*.45,.03,dk,0,bot+.5-i*.08,.014)}P(.05,.22,metal,w*.26,y,.03);P(.18,.09,0xf4f0e4,-w*.1,y+.22,.02)}
  else if(kind==='file'){const n=Math.max(2,Math.round((h-.16)/.55)),dh=(h-.18)/n;
    for(let i=0;i<n;i++){const yy=bot+.11+dh*(i+.5);P(w-.1,dh-.05,mid,0,yy,.01);P(w*.32,.045,metal,0,yy+dh*.2,.035);P(.2,.08,0xf4f0e4,0,yy-dh*.08,.03)}}
  else if(kind==='fridge'){P(w-.08,h*.33,mid,0,top-h*.2,.008);P(w-.08,h*.54,mid,0,bot+h*.33,.008);P(w,.03,dk,0,y+h*.11,.022);P(.06,h*.2,metal,w*.34,y+h*.25,.05);P(.06,h*.28,metal,w*.34,y-h*.08,.05)}
  else if(kind==='vend'){for(let r=0;r<3;r++){const yy=y-h*.12+r*h*.19;P(w*.66,.03,0x3a4050,-w*.1,yy-.02,.075);for(let i=0;i<4;i++)P(.09,h*.11,[0xe85a4a,0x4aa86a,0x3a7ad8,0xf0b83a][(i+r)%4],-w*.1+(i-1.5)*w*.15,yy+h*.06,.08)}
    P(.1,h*.26,0x2a2e36,w*.37,y+h*.04,.02);P(.04,.04,0x7aff9a,w*.37,y+h*.13,.045);P(w*.6,h*.1,0x14141a,-w*.08,bot+h*.16,.02);P(w-.14,h*.08,0xf4f4f6,0,top-h*.09,.02)}
}
/* 소파: 예전 상자 두 개(좌석·등받이)와 같은 자리·같은 앉는 높이로, 방석·등쿠션·팔걸이·다리를 만든다. o.noArm: 팔걸이를 장면에서 따로 만든 곳 */
function sofaPair(B,w,h1,d1,c,x,y1,z1,h2,d2,y2,z2,o){
  o=o||{};const s=z2>=z1?1:-1,top=y1+h1/2,bot=y1-h1/2,bt=y2+h2/2,f=.09,dk=propShade(c,.74),mid=propShade(c,.88),ft=0x2a1c12,n={ns:true};
  for(const dx of[-1,1])for(const dz of[-1,1])B(.12,f,.12,ft,x+dx*(w/2-.1),bot+f/2,z1+dz*(d1/2-.1),n);
  B(w,top-.14-bot-f,d1,dk,x,(top-.14+bot+f)/2,z1);
  const k=Math.max(1,Math.round(w/1.15)),cw=w/k;
  for(let i=0;i<k;i++){const cx=x-w/2+cw*(i+.5);
    B(cw-.04,.14,d1-.05,c,cx,top-.07,z1-s*.025,n);
    B(cw-.1,Math.max(.2,bt-top-.04),d2*.75,c,cx,(bt-.04+top)/2,z2-s*d2*.12,n)}
  B(w,bt-bot-f-.08,d2*.55,mid,x,(bt-.08+bot+f)/2,z2+s*d2*.24);
  if(!o.noArm){const za=(z1-s*d1/2+z2+s*d2/2)/2,len=Math.abs(z2+s*d2/2-(z1-s*d1/2)),ah=top+.24;
    for(const dx of[-1,1]){B(.18,ah-bot-f,len,mid,x+dx*(w/2+.08),(ah+bot+f)/2,za);B(.24,.09,len+.04,c,x+dx*(w/2+.09),ah+.02,za,n)}}
}
function chair(root,x,z,seat,back){   // 앉는 사람이 -z 를 보고 앉는 의자: 나무 틀 + 방석 + 등받이 살. 앉는 면 높이 .52
  // (x,z)는 앉은 사람 자리. 방석 앞끝은 앉은 자리에서 .13: 정강이(앞으로 .16~.54)가 의자에 묻히지 않게 다리 뒤까지만 깐다
  const g=new THREE.Group();g.position.set(x,0,z);g.userData.chair=1;root.add(g);
  const b=back||seat,fr=propShade(seat,.62);
  box(.68,.08,.52,fr,0,.43,.13,g);box(.62,.07,.48,seat,0,.485,.13,g);
  for(const dx of[-.3,.3]){for(const dz of[-.09,.35])propRod(g,.045,.032,.4,0x4a3830,dx,.2,dz);
    propRod(g,.038,.046,.62,fr,dx,.76,.37);propRod(g,.048,.048,.04,propShade(b,1.15),dx,1.08,.37);
    box(.035,.035,.44,0x4a3830,dx,.15,.13,g,{ns:true})}
  box(.66,.16,.07,b,0,.99,.38,g);box(.46,.17,.055,b,0,.8,.38,g);
  return g;
}
function schoolChair(root,x,z,col){   // 어른 몸 크기에 맞춘 학교 의자(앉는 사람이 -z 를 본다). (x,z)는 앉은 사람 자리, 앉는 면 높이 .54 = 기본 앉은 자세의 엉덩이 높이. 방석 앞끝은 다리 뒤(z-.13)
  const g=new THREE.Group();g.position.set(x,0,z);g.userData.chair=1;root.add(g);
  col=col==null?0xd9a84a:col;const fr=0x5a5f68;
  box(.72,.07,.53,col,0,.505,.135,g);box(.64,.05,.46,propShade(col,.7),0,.445,.14,g,{ns:true});
  box(.72,.2,.07,col,0,1.06,.4,g);box(.72,.15,.07,col,0,.85,.4,g);
  for(const dx of[-.31,.31]){propRod(g,.032,.032,.66,fr,dx,.8,.43);for(const dz of[-.08,.36]){propRod(g,.034,.034,.42,fr,dx,.21,dz);propRod(g,.044,.05,.04,0x2a2a30,dx,.02,dz)}}
  box(.62,.04,.04,fr,0,.24,.36,g,{ns:true});for(const dx of[-.31,.31])box(.04,.04,.44,fr,dx,.24,.14,g,{ns:true});
}
function bookRow(root,x0,y,z,n,dir,hh){const cols=[0xcc4a4a,0x4a7acc,0x4acc8a,0xccb64a,0x9a5acc,0xdd8a3a];for(let i=0;i<n;i++)box(.18,hh||.8,.5,cols[i%6],x0+i*.2*dir,y,z,root,{ns:true})}

function buildHome(tier,cx){
  const root=new THREE.Group();root.position.x=cx;scene.add(root);root.visible=false;
  const lights=[];
  const L=(c,i,x,y,z,d)=>{const l=new THREE.PointLight(c,i,d||30);l.position.set(x,y,z);root.add(l);lights.push(l);return l};
  let spots,cam,env;
  if(tier==='rich'){
    const W=16,D=13,H=6;const B=roomShell(root,W,D,H,0xb07a4a,0xf1e6d0,0xcaa75a,'wood');
    for(let i=0;i<13;i++)B(W,.02,.06,0x8f5f35,0,.01,-D/2+i,{ns:true});
    B(7,.04,5,0xe8d9b8,1,.02,1,{ns:true});B(6,.04,4,0xcfae6a,1,.03,1,{ns:true});
    // 큰 창 + 도시 전망
    B(3.6,3.4,.22,0xcaa75a,0,3.4,-D/2);B(3.2,3,.12,0x8ec9ee,0,3.4,-D/2+.06,{ns:true});
    for(const [x,h] of[[-1.1,1.3],[-.5,2],[.1,1.6],[.7,2.4],[1.2,1.2]])B(.5,h,.1,0x3a4a66,x,1.9+h/2,-D/2+.14,{ns:true});
    B(.12,3,.14,0xcaa75a,0,3.4,-D/2+.08,{ns:true});
    B(.9,3.8,.3,0xa33a4a,-2.3,3.4,-D/2+.2);B(.9,3.8,.3,0xa33a4a,2.3,3.4,-D/2+.2);
    for(let i=0;i<3;i++)B(1.1,1.4,.1,[0xe8c46a,0x7aa8c8,0xc76a6a][i],-6+i*1.3,4.4,-D/2+.1,{ns:true}),B(1.2,1.5,.06,0xcaa75a,-6+i*1.3,4.4,-D/2+.06,{ns:true});
    // 킹사이즈 침대
    B(4.4,.55,5.6,0x6a3d1e,4.6,.28,-3.6);B(4.2,.38,5.4,0xffffff,4.6,.74,-3.6);B(4.2,.22,3.2,0xa33a4a,4.6,.98,-2.7);B(4.6,1.8,.3,0x6a3d1e,4.6,1.2,-D/2+.35);
    B(1.5,.28,1,0xfffaf0,3.6,1.02,-5.7);B(1.5,.28,1,0xfffaf0,5.6,1.02,-5.7);
    // 책상 · 가죽 의자 · 노트북
    B(4.2,.14,1.9,0x8a5a2b,-4.8,1.18,-5.4);for(const dx of[-1.9,1.9])for(const dz of[-.8,.8])B(.16,1.1,.16,0x6f4720,-4.8+dx,.58,-5.4+dz,{ns:true});
    B(1.3,.06,.9,0x999999,-4.6,1.25,-5.5);const sc=B(1.3,.85,.06,0x20222a,-4.6,1.72,-5.9);sc.rotation.x=-.2;glow(1.15,.7,.02,0x7bdcff,-4.6,1.72,-5.86,root).rotation.x=-.2;
    B(.5,.9,.5,0xcaa75a,-6.3,1.7,-5.7);glow(.4,.25,.4,0xfff2b0,-6.3,2.3,-5.7,root);
    chair(root,-4.8,-3.8,0x23232b,0x23232b);
    // 책장 · 옷장 · 화분
    B(1.3,4.6,5.6,0x6a3d1e,-7.3,2.3,-.6);    for(let r=0;r<4;r++)for(let i=0;i<10;i++)B(.1,.85,.4,[0xcc4a4a,0x4a7acc,0x4acc8a,0xccb64a,0x9a5acc][(i+r)%5],-6.62,1.0+r*1.1,-3.1+i*.55,{ns:true});
    B(2.6,1.3,1.4,0xfaf6ee,6.6,.65,2.6);B(2.6,.1,1.5,0xcaa75a,6.6,1.35,2.6);B(1.6,1,.12,0x20222a,6.6,2.1,2.3);glow(1.45,.85,.04,0x6a8ab8,6.6,2.1,2.37,root);
    B(.9,.8,.9,0xb06a3a,-6.4,.4,4.6);B(1.2,1.8,1.2,0x3f9a4a,-6.4,1.7,4.6);B(.9,1.2,.9,0x2f8f3c,-6.4,2.8,4.6);
    B(.2,3.4,1.8,0x8a5a2b,-W/2+.1,1.7,3.4);   // 문
    // 천장 샹들리에 대신 은은한 바닥 조명
    L(0xfff0d0,.9,1,6.5,1,40);L(0xffd9a0,.5,-5,3,-4,18);
    spots={sit:{x:-4.8,y:0,z:-3.75,yaw:Math.PI},bed:{x:4.6,y:1.14,z:-3.9},stand:{x:0,y:0,z:1.5,yaw:.5},door:{x:-6.4,z:3.4}};
    cam={pos:[12.5,8.8,9.5],look:[-.2,1.6,-1.2]};env={hemi:.78,sun:.55};
  }else if(tier==='mid'){
    const W=13,D=11,H=5.2;const B=roomShell(root,W,D,H,0xd2a86a,0xefe3a8,0xd8cfae,'wood');
    B(4.5,.04,3.2,0xc9704a,.5,.02,1.2,{ns:true});
    // 창문 · 커튼
    B(2.8,2.6,.2,0xffffff,.8,3.2,-D/2);B(2.4,2.2,.1,0x9fd3f2,.8,3.2,-D/2+.06,{ns:true});B(.1,2.4,.12,0xffffff,.8,3.2,-D/2+.08,{ns:true});
    B(.7,3,.2,0xe0a050,-.9,3.1,-D/2+.18);B(.7,3,.2,0xe0a050,2.5,3.1,-D/2+.18);
    // 포스터
    B(1.1,1.5,.05,0xdd6a8a,-4.8,3.6,-D/2+.1,{ns:true});B(1.5,1.1,.05,0x6aa0dd,-2.9,3.5,-D/2+.1,{ns:true});
    // 1인 침대
    B(2.8,.5,4.8,0x8a5a2b,3.7,.25,-2.9);B(2.6,.32,4.6,0xffffff,3.7,.64,-2.9);B(2.6,.2,3,0x5a8de0,3.7,.84,-2.2);B(1.2,.24,.9,0xf4f0e8,3.7,.9,-4.7);
    // 책상 · 의자 · 모니터
    B(3.4,.12,1.6,0xa8763a,-3.3,1.15,-4.6);for(const dx of[-1.5,1.5])for(const dz of[-.65,.65])B(.14,1.1,.14,0x7a5222,-3.3+dx,.57,-4.6+dz,{ns:true});
    B(1.1,.9,.9,0xc8c4b8,-3.5,1.7,-5.0);glow(.9,.7,.04,0x7bdcff,-3.5,1.75,-4.54,root);
    chair(root,-3.3,-3.2,0x5a6a98,0x5a6a98);
    // 작은 책장 · 옷장
    B(1,3.4,3.4,0x8a5a2b,-6,1.7,-.2);for(let r=0;r<3;r++)for(let i=0;i<7;i++)B(.1,.8,.38,[0xcc4a4a,0x4a7acc,0x4acc8a,0xccb64a][(i+r)%4],-5.42,.9+r*1.1,-1.6+i*.5,{ns:true});
    B(2.2,1.4,1.2,0xd9d2c0,5.4,.7,2.4);B(.9,.9,.5,0xc8c4b8,5.4,1.85,2.4);
    B(.2,3.2,1.6,0x8a5a2b,-W/2+.1,1.6,3);
    L(0xfff4dc,.8,1,5,1,34);
    spots={sit:{x:-3.3,y:0,z:-3.25,yaw:Math.PI},bed:{x:3.7,y:.96,z:-3.2},stand:{x:0,y:0,z:1.5,yaw:.5}};
    cam={pos:[11,7.8,8.6],look:[-.4,1.5,-1]};env={hemi:.72,sun:.5};
  }else{
    const W=9,D=8,H=4.6;const B=roomShell(root,W,D,H,0x8a7d6a,0xb5a789,0x7a6e58,'concrete');
    // 얼룩 · 곰팡이 · 금 · 벗겨진 벽지
    for(const [x,y,w,h,c] of[[-1,3.2,1.8,1.4,0x9a8a62],[2.4,1.2,1.4,2,0x8e7f5e],[-3.2,.9,1.2,1.5,0x5f6b4f],[3.3,3.6,1.2,.9,0x6f6450],[0,.6,2.4,.5,0x7a7058]])B(w,h,.05,c,x,y,-D/2+.04,{ns:true});
    B(.07,1.6,.05,0x4a4236,-.4,2.6,-D/2+.06,{ns:true});B(.5,.07,.05,0x4a4236,-.7,2,-D/2+.06,{ns:true});B(.07,1,.05,0x4a4236,-1,1.6,-D/2+.06,{ns:true});
    const peel=B(.9,1.8,.04,0xd8cfae,-2.2,2.7,-D/2+.08,{ns:true});peel.rotation.z=.12;
    B(.05,1.4,1.3,0x5f6b4f,-W/2+.05,1,-1.5,{ns:true});B(.05,1.8,.9,0x9a8a62,-W/2+.05,3.3,1,{ns:true});
    // 천장 물 샌 자국
    B(.05,.9,2.6,0x7a6a3a,-W/2+.06,4,-2.6,{ns:true});
    // 테이프 붙인 작은 창
    B(2.1,1.9,.2,0x5a4a3a,1.8,3.2,-D/2);B(1.7,1.5,.1,0x8aa0b0,1.8,3.2,-D/2+.06,{ns:true});
    const t1=B(2,.1,.04,0xe8dcb0,1.8,3.2,-D/2+.13,{ns:true});t1.rotation.z=.6;const t2=B(2,.1,.04,0xe8dcb0,1.8,3.2,-D/2+.13,{ns:true});t2.rotation.z=-.6;
    // 맨 전구
    B(.04,1.2,.04,0x222,0,4.0,-.5,{ns:true});glow(.18,.22,.18,0xffe9a0,0,3.4,-.5,root);
    // 바닥 이불 (패치워크)
    B(2.8,.22,4.4,0xc9c0a0,2.6,.11,-1.9);B(2.8,.1,2.8,0x7a8fb0,2.6,.26,-1.0);B(1.2,.12,1.2,0xb07a7a,2.1,.32,-.6,{ns:true});B(1,.12,1.4,0x8aa070,3.2,.32,-1.3,{ns:true});B(1.1,.2,.8,0xe6e0cc,2.6,.3,-3.6);
    // 낮은 상 + 플라스틱 의자
    B(2.8,.12,1.5,0x6a5a46,-2.2,.98,-3.2);for(const dx of[-1.2,1.2])for(const dz of[-.55,.55])B(.12,.92,.12,0x4a3a28,-2.2+dx,.5,-3.2+dz,{ns:true});
    for(let i=0;i<5;i++)B(.9,.1+(i%2)*.04,.7,[0x8a8f9a,0xb08a6a,0x7a8f7a][i%3],-2.9+i*.38,1.07+i*.1,-3.4,{ns:true});
    box(.95,.1,.95,0x3a6fb0,-2.2,.48,-2.0,root);for(const dx of[-.38,.38])for(const dz of[-.38,.38])box(.08,.44,.08,0x2f5a90,-2.2+dx,.23,-2.0+dz,root,{ns:true});
    // 박스 · 양동이 · 빨랫줄
    B(1.4,1,1.2,0xb08a5a,-3.4,.5,-.2);B(1.1,.9,1,0xa07a4a,-3.4,1.45,-.1);B(1.2,.9,1,0xb08a5a,-3.6,.45,1.4);B(1.5,.08,.2,0xe0d8b0,-3.4,.52,.42,{ns:true});
    B(.7,.7,.7,0x3a7fa8,3.3,.35,2.6);B(.5,.05,.5,0x5ab8e0,3.3,.72,2.6,{ns:true});
    B(.05,.05,W-.6,0x333,-W/2+.4,3.6,0,{ns:true});for(const [z,c] of[[-2.8,0xdd6a6a],[-1.4,0x6aa0dd],[0,0xd8d0a0],[1.6,0x9a7acc]])B(.08,.9,.7,c,-W/2+.4,3.1,z,{ns:true});
    B(.2,3.4,1.5,0x7a6a50,-W/2+.1,1.7,2.6);   // 합판 문
    L(0xffcf7a,.85,0,3.1,-.3,16);
    spots={sit:{x:-2.2,y:0,z:-2.05,yaw:Math.PI},bed:{x:2.6,y:.5,z:-2.0},stand:{x:0,y:0,z:1.4,yaw:.5}};
    cam={pos:[8.8,6.6,7.4],look:[-.2,1.3,-.8]};env={hemi:.5,sun:.28};
  }
  return {root,spots,cam,env,lights,tier,cx};
}
