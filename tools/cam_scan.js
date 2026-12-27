/* 카메라 전체 검사: 게임이 실제로 놓는 카메라(물러남 포함)에서 주인공이 보이는지 잰다. scene_audit.js 를 먼저 불러온다.
 *   __camScan(이름목록)  →  __CS.done / __CS.bad  (진행 중에도 읽을 수 있다) */
window.__camScan=async names=>{const C=window.__CS={total:names.length,done:0,bad:{},err:[],fin:false};window.__noCamMove=true;window.__rayCrowd=false;
  const R=new THREE.Raycaster();R.layers.enableAll();const V=THREE.Vector3;
  for(const k of names){try{
    const hp=(typeof slPoseOf==='function'&&slPoseOf(k))||'idle';await __go(k,hp);await new Promise(r=>setTimeout(r,350));
    const o=W3D.scenes()[k],s=W3D.camSnap();o.root.updateMatrixWorld(true);
    window.__rayCrowd=true;const ms=[];const walk=n=>{if(!n.visible||n.userData.person||n.userData.fx||n.userData.carried||n.userData.batch)return;if(n.isMesh&&!(n.material&&n.material.transparent&&n.material.opacity<.6))ms.push(n);for(const c of n.children)walk(c)};
    walk(o.root);if(o.vx&&o.base&&o.base.root){o.base.root.updateMatrixWorld(true);walk(o.base.root)}
    const cam=new THREE.PerspectiveCamera(s.fov,s.asp,.1,500);cam.position.fromArray(s.p);cam.lookAt(new V().fromArray(s.l));cam.updateMatrixWorld(true);
    const m=W3D.props().me,sit=/sit|study|game|cheers/.test(hp),me=new V(m[0],m[1],m[2]),why=[];
    let blk=0;for(const dy of(sit?[1.35,1,.6]:[1.75,1.25,.5])){const q=me.clone();q.y+=dy;const d=q.clone().sub(cam.position),len=d.length();d.normalize();R.set(cam.position,d);R.near=.1;R.far=len-.45;if(R.intersectObjects(ms,false).length)blk++}
    const top=me.clone();top.y+=sit?1.6:2;const hd=top.project(cam),ft=me.clone().project(cam),hf=(hd.y-ft.y)/2;
    let near=0,void_=0;for(let iy=0;iy<5;iy++)for(let ix=0;ix<7;ix++){R.setFromCamera({x:-.85+1.7*ix/6,y:-.8+1.6*iy/4},cam);R.near=.1;R.far=200;const h=R.intersectObjects(ms,false)[0];if(!h)void_++;else if(h.distance<2.6)near++}
    if(blk>=2)why.push('가림'+blk);if(near>=7)why.push('코앞 '+near);if(hf>.55)why.push('큼 '+hf.toFixed(2));if(hf<.085)why.push('작음 '+hf.toFixed(2));
    if(hd.z>1||Math.abs(hd.x)>.85||hd.y>.93||ft.y<-.93)why.push('화면밖');if(void_>=27)why.push('허공 '+void_);
    window.__rayCrowd=false;
    if(why.length)C.bad[k]=why.join(' ')+' ['+s.pick+']';
  }catch(e){C.err.push(k+':'+String(e.message).slice(0,40))}C.done++}
  C.fin=true};
