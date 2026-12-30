/* ===== 게임이 부르는 입구: W3D.sync(지금 모습) ===== */
/* 카메라 점검용: 주인공 머리가 화면 안에 있는지, 건물·가구에 가려지는지 본다 */
function probeCam(){
  const o=sceneObj();if(!o||!me)return null;
  const keepP=camera.position.clone(),keepQ=camera.quaternion.clone();
  camera.position.copy(camGoal.pos);camera.lookAt(camGoal.look);camera.updateMatrixWorld(true);camera.updateProjectionMatrix();
  const head=me.g.position.clone();head.y+=1.85*me.g.scale.y;
  const nd=head.clone().project(camera),nx=(nd.x+1)/2,ny=(1-nd.y)/2;
  const dir=head.clone().sub(camera.position),dist=dir.length();dir.normalize();
  const ray=new THREE.Raycaster(camera.position.clone(),dir,.2,dist-.3);
  const root=S.scene==='village'?null:o.root;let occ=null;
  if(root){const hits=ray.intersectObjects(o.vx?[...o.root.children,...o.base.root.children]:root.children,true);for(const h of hits){const m=h.object.material;if(m&&(m.transparent&&m.opacity<.8))continue;if(m&&m.visible===false)continue;const b=new THREE.Box3().setFromObject(h.object),sz=b.getSize(new THREE.Vector3());if(Math.max(sz.x,sz.y,sz.z)>.7){occ={d:+h.distance.toFixed(1),sz:[+sz.x.toFixed(1),+sz.y.toFixed(1),+sz.z.toFixed(1)]};break}}}
  camera.position.copy(keepP);camera.quaternion.copy(keepQ);camera.updateMatrixWorld(true);
  return {nx:+nx.toFixed(2),ny:+ny.toFixed(2),dist:+dist.toFixed(1),behind:nd.z>1,occ,pose:S.pose,scene:S.scene};
}
/* 카메라 가림 검사: 장면이 열린 직후(0초)와 움직임이 끝난 뒤(30초)의 카메라를 계산해, 주인공이 화면에 보이는지·가구에 가려지는지·너무 작거나 큰지 본다 */
function camCheck(){
  const o=sceneObj();if(!o||!me||S.scene==='village'||!o.cam)return null;
  const V=THREE.Vector3,ms=camSolids(o),R=CAMP.ray,sc=me.g.scale.y||1,sit=!!SITP[S.pose],m=me.g.position;
  const tc=CAMP.cam||(CAMP.cam=new THREE.PerspectiveCamera(camera.fov,camera.aspect,.1,500));tc.fov=camera.fov;tc.aspect=camera.aspect;tc.updateProjectionMatrix();
  const res=[],keepE=CAMP.enter,keepS=CAMP.scene;CAMP.scene=S.scene;
  for(const t of[0,30]){
    CAMP.enter=performance.now()-t*1000;let pos,look,name='고정';
    /* 게임이 실제로 놓는 자리를 본다: 구도를 고른 뒤 화면 넓히기·거리 당기기·벽 앞 멈춤까지 거친 것 */
    aimCamera(true);pos=camGoal.pos.clone();look=camGoal.look.clone();if(CAMP.last)name=(CAMP.last.name||'')+'/'+(window.__camMove||'');
    tc.position.copy(pos);tc.lookAt(look);tc.updateMatrixWorld(true);
    const pt=dy=>{const q=m.clone();q.y+=dy*sc*(sit&&dy<1?.8:1);return q};
    const hd=pt(sit?1.35:1.75).project(tc),ft=pt(.1).project(tc),hf=Math.abs(hd.y-ft.y)/2;
    let blk=0;for(const dy of(sit?[1.35,.95,.35]:[1.75,1.2,.35])){const q=pt(dy),d=q.clone().sub(pos),len=d.length();d.normalize();R.set(pos,d);R.near=.05;R.far=len;
      const h=R.intersectObjects(ms,false);for(const x of h){if(x.distance>len-.35)break;if(len-x.distance<1.2)continue;const sz=new THREE.Box3().setFromObject(x.object).getSize(new V());if(Math.max(sz.x,sz.y,sz.z)>.7&&Math.min(sz.x,sz.y,sz.z)>.12){blk++;if(!window.__camBlk)window.__camBlk=[];window.__camBlk.push({scene:S.scene,sz:[sz.x,sz.y,sz.z].map(v=>+v.toFixed(1)),at:x.point.toArray().map(v=>+v.toFixed(1)),col:x.object.material&&x.object.material.color?x.object.material.color.getHexString():'',op:x.object.material&&x.object.material.opacity,d:+x.distance.toFixed(1)});break}}}
    const why=[];if(hd.z>1)why.push('주인공이 카메라 뒤');else{if(Math.abs(hd.x)>.9||hd.y>.95||(sit?pt(.7).project(tc).y:ft.y)<-.95)why.push('주인공이 화면 밖/가장자리');}
    {let hit=0,tot=0;for(let iy=0;iy<7;iy++)for(let ix=0;ix<9;ix++){R.setFromCamera({x:-.9+1.8*ix/8,y:-.9+1.8*iy/6},tc);R.near=.1;R.far=200;tot++;if(R.intersectObjects(ms,false).length)hit++}
    const vf=hit/tot;if(vf<.3)why.push('허공 '+vf.toFixed(2))}
    if(blk>=2)why.push('가려짐 '+blk+'/3');if(hf<.1)why.push('너무 작음 '+hf.toFixed(2));if(hf>.85)why.push('너무 큼 '+hf.toFixed(2));
    res.push({t,name,why,hf:+hf.toFixed(2)});
  }
  CAMP.enter=keepE;CAMP.scene=keepS;aimCamera(true);return res;
}
window.W3D={emg:()=>EMG,scenes:()=>SCENES,props:()=>({g:Object.entries(ACTG).map(([k,v])=>[k,v.g.visible,v.g.position.toArray().map(x=>+x.toFixed(2))]),me:me.g.position.toArray().map(x=>+x.toFixed(2)),yaw:+me.g.rotation.y.toFixed(2),act:S.act,scene:S.scene}),sync,active:()=>ACTIVE,busy:isBusy,view,home:viewHome,resetView,shift:setShift,meScreen:()=>{if(!me||!me.g.visible)return null;const h=hostH(),v=new THREE.Vector3(),at=up=>{v.copy(me.g.position);v.y+=up;v.project(camera);return (1-v.y)/2*h};return {head:at(2*(me.g.scale.y||1)),feet:at(0)}},S,probe:probeCam,camCheck:camCheck,keys:()=>Object.keys(SCENES).map(k=>({k,sit:!!(SCENES[k].spots&&SCENES[k].spots.sit),path:!!SCENES[k].path,bed:!!(SCENES[k].spots&&SCENES[k].spots.bed)}))};

/* 미니게임(minigames/t2_*.js)이 인생 마을 캐릭터를 만들어 움직일 수 있게 연다 */
/* 주인공 머리 위의 화면 좌표(능력치 팝업용). 장면이 바뀌는 중이거나 화면 밖이면 null */
window.W3D.heroScreen=()=>{if(!me||!me.g.visible||busy)return null;const v=new THREE.Vector3();me.g.getWorldPosition(v);v.y+=2.1*(me.g.scale.y||1);v.project(camera);
  if(v.z>1||Math.abs(v.x)>.9||Math.abs(v.y)>.85)return null;const r=renderer.domElement.getBoundingClientRect();return{x:r.left+(v.x+1)/2*r.width,y:r.top+(1-v.y)/2*r.height}};
window.W3D.react=k=>react(k);
window.W3D.person=o=>buildPerson(o);window.W3D.pose=(p,pose,t)=>poseTick(p,pose,t);
window.W3D.camSnap=()=>{aimCamera(true);return {p:camGoal.pos.toArray(),l:camGoal.look.toArray(),fov:camera.fov,asp:camera.aspect,pick:window.__camInfo&&window.__camInfo.pick}};   // 검사용: 실제로 놓일 카메라 자리
