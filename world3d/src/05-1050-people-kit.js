/* ===== 군중 도구: 상자 대신 '사람 모양' 관중을 한꺼번에 그린다 =====
 * 한 사람 = 다리 2 · 몸통 · 팔 2 · 머리 · 머리카락 · 눈 2 (+모자). 인스턴스로 그려서 수백 명이어도 가볍다.
 * PEOPLE(k, list, {anim}) : list 원소 {x,y,z,yaw,top,bottom,hair,skin,cap,ph}
 *   anim 'cheer' 팔을 번갈아 들며 환호 · 'wave' 파도타기(ph 순서) · 'still' 차렷 */
const P_SKIN=[0xffdcc0,0xf6cfa8,0xeab88f,0xc99a6e],P_HAIR=[0x2b1d14,0x3a2418,0x151517,0x6a3d1e,0x8a5a2b,0x2c3856];
function PEOPLE(k,list,o){
  o=o||{};const N=list.length;if(!N)return null;
  const mk=(w,h,d,n)=>{const m=new THREE.InstancedMesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:0xffffff}),n);m.frustumCulled=false;k.root.add(m);return m};
  /* anim:'sit' 는 허벅지를 앞으로, 정강이를 아래로 (의자 윗면은 y+.45 에 두면 맞는다) */
  const sit=o.anim==='sit',shin=sit?mk(.18,.5,.2,N*2):null,legs=sit?mk(.2,.22,.5,N*2):mk(.2,.72,.22,N*2),body=mk(.52,.62,.3,N),arms=mk(.15,.56,.17,N*2),head=mk(.38,.38,.36,N),hair=mk(.4,.14,.38,N),back=mk(.4,.26,.08,N),eyes=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,.07,.02),new THREE.MeshBasicMaterial({color:0x1a1a1a}),N*2);eyes.frustumCulled=false;k.root.add(eyes);
  const hasCap=list.some(p=>p.cap!=null),caps=hasCap?mk(.44,.14,.44,N):null;
  const col=new THREE.Color(),d=new THREE.Object3D();d.rotation.order='YZX';
  list.forEach((p,i)=>{const sk=p.skin!=null?p.skin:P_SKIN[i%4],hr=p.hair!=null?p.hair:P_HAIR[(i*7)%6];
    col.setHex(p.bottom!=null?p.bottom:0x2a2a38);legs.setColorAt(i*2,col);legs.setColorAt(i*2+1,col);if(shin){shin.setColorAt(i*2,col);shin.setColorAt(i*2+1,col)}col.setHex(p.top);body.setColorAt(i,col);arms.setColorAt(i*2,col);arms.setColorAt(i*2+1,col);
    col.setHex(sk);head.setColorAt(i,col);col.setHex(hr);hair.setColorAt(i,col);back.setColorAt(i,col);if(caps){col.setHex(p.cap!=null?p.cap:hr);caps.setColorAt(i,col)}});
  const put=(m,idx,p,lx,ly,lz,rz,bob)=>{const c=Math.cos(p.yaw||0),s=Math.sin(p.yaw||0);d.position.set(p.x+lx*c+lz*s,(p.y||0)+ly+bob,p.z-lx*s+lz*c);d.rotation.set(0,p.yaw||0,rz||0);d.updateMatrix();m.setMatrixAt(idx,d.matrix)};
  const anim=o.anim||'cheer';
  const upd=(T)=>{list.forEach((p,i)=>{const ph=p.ph!=null?p.ph:i*.7;let bob=sit?-.1:0,aL=.1,aR=.1;
      if(anim==='cheer'){const w=Math.max(0,Math.sin(T*3.4+ph));bob=w*.12;aL=.2+w*2.5;aR=.2+Math.max(0,Math.sin(T*3.4+ph+1.4))*2.5}
      else if(anim==='jack'){const w=(1-Math.cos(T*7))/2;bob=w*.14;aL=aR=.15+w*2.6}
      else if(anim==='wave'){const w=Math.max(0,Math.sin(T*3.2-ph));bob=w*.38;aL=aR=.15+w*2.7}
      if(sit)for(const [sx,j] of[[-.13,i*2],[.13,i*2+1]]){put(legs,j,p,sx,.56,.18,0,0);put(shin,j,p,sx,.25,.42,0,0)}else{put(legs,i*2,p,-.13,.36,0,0,0);put(legs,i*2+1,p,.13,.36,0,0,0)}put(body,i,p,0,1.03,0,0,bob);
      for(const [sx,a,idx] of[[-1,aL,i*2],[1,aR,i*2+1]]){const px=.34-.07*Math.min(1,Math.sin(Math.min(a,1.57)));put(arms,idx,p,sx*px+sx*Math.sin(a)*.27,1.3-Math.cos(a)*.27,0,sx*a,bob)}   // 든 팔은 어깨 쪽으로 당겨 틈이 없게
     
      put(head,i,p,0,1.55,0,0,bob);put(hair,i,p,0,1.77,-.01,0,bob);put(back,i,p,0,1.6,-.18,0,bob);put(eyes,i*2,p,-.09,1.57,.185,0,bob);put(eyes,i*2+1,p,.09,1.57,.185,0,bob);if(caps)put(caps,i,p,0,1.82,0,0,bob)});
    for(const m of[shin,legs,body,arms,head,hair,back,eyes,caps])if(m)m.instanceMatrix.needsUpdate=true};
  upd(0);if(anim!=='still'&&anim!=='sit')(k.ticks=k.ticks||[]).push(upd);return upd}
/* 대열: 가로 cols × 세로 rows, 같은 제복 */
function PFORM(k,x0,z0,cols,rows,gx,gz,top,bottom,cap,yaw){const l=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)l.push({x:x0+c*gx,z:z0+r*gz,yaw:yaw!==undefined?yaw:Math.PI,top,bottom,cap});return PEOPLE(k,l,{anim:'still'})}
