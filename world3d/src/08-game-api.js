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
window.W3D={emg:()=>EMG,scenes:()=>SCENES,props:()=>({g:Object.entries(ACTG).map(([k,v])=>[k,v.g.visible,v.g.position.toArray().map(x=>+x.toFixed(2))]),me:me.g.position.toArray().map(x=>+x.toFixed(2)),yaw:+me.g.rotation.y.toFixed(2),act:S.act,scene:S.scene}),sync,active:()=>ACTIVE,busy:isBusy,view,home:viewHome,resetView,shift:setShift,S,probe:probeCam,keys:()=>Object.keys(SCENES).map(k=>({k,sit:!!(SCENES[k].spots&&SCENES[k].spots.sit),path:!!SCENES[k].path,bed:!!(SCENES[k].spots&&SCENES[k].spots.bed)}))};

/* 미니게임(minigames/t2_*.js)이 인생 마을 캐릭터를 만들어 움직일 수 있게 연다 */
window.W3D.person=o=>buildPerson(o);window.W3D.pose=(p,pose,t)=>poseTick(p,pose,t);
