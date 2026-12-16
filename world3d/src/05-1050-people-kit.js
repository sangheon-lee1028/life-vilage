/* ===== 군중 도구: 상자 대신 '사람 모양' 관중을 한꺼번에 그린다 =====
 * 한 사람 = 다리 2 · 몸통 · 팔 2 · 머리 · 머리카락 · 눈 2 (+모자). 인스턴스로 그려서 수백 명이어도 가볍다.
 * PEOPLE(k, list, {anim}) : list 원소 {x,y,z,yaw,top,bottom,hair,skin,cap,ph}
 *   anim 'cheer' 팔을 번갈아 들며 환호 · 'wave' 파도타기(ph 순서) · 'still' 차렷 */
const P_SKIN=[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a6e],P_HAIR=[0x2b1d14,0x3a2418,0x151517,0x6a3d1e,0x8a5a2b,0x2c3856];
function PEOPLE(k,list,o){
  o=o||{};const N=list.length;if(!N)return null;
  /* 이미 만들어 둔 '진짜 사람'(addNpc)으로 그린다. 수백 명이면 무거우니 장면당 최대 CAP 명만 고르게 남기고 나머지는 줄인다 */
  if(k.o&&typeof addNpc==='function'&&!o.instanced){const left=Math.max(0,(o.cap||42)-(k.o.crowdN||0));if(left<=0)return ()=>{};const CAP=left,step=Math.max(1,Math.ceil(N/CAP))   /* 장면 전체 합계로 막는다: 여러 번 불러도 한 장면에 최대 42명(o.cap 으로 바꿈) */,pose=o.anim==='sit'?'sit':o.anim==='still'?'idle':'wave';let n=0;
    const flat=!list.some(p=>p.y),kc=flat?Math.max(.35,1/Math.sqrt(step)):1,fx=list.reduce((a,p)=>a+p.x,0)/N,fz=Math.min(...list.map(p=>p.z));   // 평평한 바닥 관중은 줄인 만큼 무대 앞 가운데로 모아 빽빽하게(듬성듬성 흩어져 보이지 않게)
    list.forEach((p,i)=>{if(i%step||(k.o.crowdN||0)>=(o.cap||42))return;n++;k.o.crowdN=(k.o.crowdN||0)+1;p=Object.assign({},p,{x:fx+(p.x-fx)*kc,z:fz+(p.z-fz)*kc});addNpc(k.o,p.x,p.z,p.yaw||0,{pose,y:p.y,age:20+(i*7)%30,male:i%2===0,hair:p.hair,outfit:{top:p.top,bottom:p.bottom!=null?p.bottom:0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:p.cap!=null?p.cap:null}})});
    return ()=>{}}
  /* 상자 대신 둥근 모양: 둥근 머리·머리카락, 목, 둥근 몸통, 원통 팔다리, 손, 신발 (전부 인스턴스라 수백 명이어도 가볍다) */
  const mk=(g,n,basic)=>{const m=new THREE.InstancedMesh(g,basic?new THREE.MeshBasicMaterial({color:0xffffff}):new THREE.MeshLambertMaterial({color:0xffffff}),n);m.frustumCulled=false;k.root.add(m);return m};
  const sph=(rx,ry,rz,ws,hs)=>{const g=new THREE.SphereGeometry(1,ws||14,hs||10);g.scale(rx,ry,rz);return g};
  const cyl=(rt,rb,h)=>new THREE.CylinderGeometry(rt,rb,h,10);
  const sit=o.anim==='sit';
  const shin=sit?mk(cyl(.085,.07,.5),N*2):null,legs=sit?mk(cyl(.1,.09,.5).rotateX(Math.PI/2),N*2):mk(cyl(.1,.08,.72),N*2);
  const body=mk(roundGeo(.5,.62,.3,.12),N),arms=mk(cyl(.07,.06,.56),N*2),hands=mk(sph(.07,.07,.07,8,6),N*2),shoes=mk(roundGeo(.18,.1,.3,.04),N*2),neck=mk(cyl(.07,.08,.12),N);
  const head=mk(sph(.2,.23,.21,16,12),N),hair=mk(new THREE.SphereGeometry(1,14,10,0,Math.PI*2,0,Math.PI*.58).scale(.215,.25,.225),N),hback=mk(sph(.2,.2,.1,10,8),N);
  const eyes=mk(new THREE.SphereGeometry(.03,6,5),N*2,true);
  const hasCap=list.some(p=>p.cap!=null),caps=hasCap?mk(new THREE.CylinderGeometry(.2,.22,.1,14),N):null;
  const col=new THREE.Color(),d=new THREE.Object3D();d.rotation.order='YZX';
  eyes.instanceColor=null;
  list.forEach((p,i)=>{const sk=p.skin!=null?p.skin:P_SKIN[i%4],hr=p.hair!=null?p.hair:P_HAIR[(i*7)%6];
    col.setHex(p.bottom!=null?p.bottom:0x2a2a38);legs.setColorAt(i*2,col);legs.setColorAt(i*2+1,col);if(shin){shin.setColorAt(i*2,col);shin.setColorAt(i*2+1,col)}
    col.setHex(p.top);body.setColorAt(i,col);arms.setColorAt(i*2,col);arms.setColorAt(i*2+1,col);
    col.setHex(sk);head.setColorAt(i,col);neck.setColorAt(i,col);hands.setColorAt(i*2,col);hands.setColorAt(i*2+1,col);
    col.setHex(hr);hair.setColorAt(i,col);hback.setColorAt(i,col);if(caps){col.setHex(p.cap!=null?p.cap:hr);caps.setColorAt(i,col)}
    col.setHex(0x1a1a1a);shoes.setColorAt(i*2,col);shoes.setColorAt(i*2+1,col);col.setHex(0x1a1a1a);eyes.setColorAt(i*2,col);eyes.setColorAt(i*2+1,col)});
  const put=(m,idx,p,lx,ly,lz,rz,bob)=>{const c=Math.cos(p.yaw||0),s=Math.sin(p.yaw||0);d.position.set(p.x+lx*c+lz*s,(p.y||0)+ly+bob,p.z-lx*s+lz*c);d.rotation.set(0,p.yaw||0,rz||0);d.updateMatrix();m.setMatrixAt(idx,d.matrix)};
  const anim=o.anim||'cheer';
  const upd=(T)=>{list.forEach((p,i)=>{const ph=p.ph!=null?p.ph:i*.7;let bob=sit?-.1:0,aL=.1,aR=.1;
      if(anim==='cheer'){const w=Math.max(0,Math.sin(T*3.4+ph));bob=w*.12;aL=.2+w*2.5;aR=.2+Math.max(0,Math.sin(T*3.4+ph+1.4))*2.5}
      else if(anim==='jack'){const w=(1-Math.cos(T*7))/2;bob=w*.14;aL=aR=.15+w*2.6}
      else if(anim==='wave'){const w=Math.max(0,Math.sin(T*3.2-ph));bob=w*.38;aL=aR=.15+w*2.7}
      if(sit)for(const [sx,j] of[[-.13,i*2],[.13,i*2+1]]){put(legs,j,p,sx,.56,.18,0,0);put(shin,j,p,sx,.25,.42,0,0);put(shoes,j,p,sx,.05,.5,0,0)}
      else{put(legs,i*2,p,-.13,.36,0,0,0);put(legs,i*2+1,p,.13,.36,0,0,0);put(shoes,i*2,p,-.13,.05,.04,0,0);put(shoes,i*2+1,p,.13,.05,.04,0,0)}
      put(body,i,p,0,1.03,0,0,bob);
      for(const [sx,a,idx] of[[-1,aL,i*2],[1,aR,i*2+1]]){const px=.3-.05*Math.min(1,Math.sin(Math.min(a,1.57)));
        put(arms,idx,p,sx*px+sx*Math.sin(a)*.27,1.3-Math.cos(a)*.27,0,sx*a,bob);
        put(hands,idx,p,sx*px+sx*Math.sin(a)*.58,1.3-Math.cos(a)*.58,0,0,bob)}
      put(neck,i,p,0,1.38,0,0,bob);put(head,i,p,0,1.58,0,0,bob);put(hair,i,p,0,1.6,-.01,0,bob);put(hback,i,p,0,1.58,-.12,0,bob);
      put(eyes,i*2,p,-.08,1.6,.195,0,bob);put(eyes,i*2+1,p,.08,1.6,.195,0,bob);if(caps)put(caps,i,p,0,1.84,0,0,bob)});
    for(const m of[shin,legs,body,arms,hands,shoes,neck,head,hair,hback,eyes,caps])if(m)m.instanceMatrix.needsUpdate=true};
  upd(0);if(anim!=='still'&&anim!=='sit')(k.ticks=k.ticks||[]).push(upd);return upd}
/* 대열: 가로 cols × 세로 rows, 같은 제복 */
function PFORM(k,x0,z0,cols,rows,gx,gz,top,bottom,cap,yaw){const l=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)l.push({x:x0+c*gx,z:z0+r*gz,yaw:yaw!==undefined?yaw:Math.PI,top,bottom,cap});return PEOPLE(k,l,{anim:'still'})}
