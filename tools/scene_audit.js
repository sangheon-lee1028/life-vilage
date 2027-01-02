/* 장면 앉기·끼임 검사. 게임 화면(village.html)에서 불러 쓴다.
 *   (0,eval)(await (await fetch('tools/scene_audit.js')).text());
 *   await __audit(['장면이름', ...])      // 빈 객체 {} 가 나오면 통과
 * 장면 이름은 직접 적는다(늦게 만드는 장면은 W3D.scenes() 목록에 안 나온다). */
window.__TIDY_LIVE=true;   /* 개발·검사 때는 정리 규칙을 직접 돌린다(게임은 저장된 결과만 쓴다) */
window.__setup=()=>{if(window.__o)return;window.__o=W3D.sync;W3D.sync=()=>true;Object.defineProperty(window,'__titleOrbit',{get:()=>0,set:()=>{},configurable:true});
  const H=document.getElementById('stage3d');document.body.appendChild(H);H.style.cssText+=';position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:99999';window.dispatchEvent(new Event('resize'))};
window.__go=async(k,pose)=>{__setup();const t={look:null,pet:null,act:'x',scene:k,pose:pose||'idle',label:'',outfitKey:'',mood:'',male:true,age:30,wealth:'mid',city:1,season:0,buddies:[]};__o(null);__o(t);
  for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,120));__o(t);if(W3D.props().scene===k&&!W3D.busy())break}await new Promise(r=>setTimeout(r,250));
  /* 사건 변형의 덤 인물은 첫 몇 프레임 뒤에 빈자리로 옮겨진다: 그때까지 기다린다 */const so=W3D.scenes()[k];if(so&&so.vx&&so.vxHas)for(let i=0;i<60&&!(so.vxFr>=31);i++)await new Promise(r=>setTimeout(r,100));return W3D.props().scene};
const riding=m=>{for(let a=m;a;a=a.parent)if(a.userData.ride)return true;return false};   // 무대·수레에 실린 사람 자신의 몸은 가구가 아니다
/* 게임이 이 장면에서 주인공에게 쓰는 자세들: 기본(slPoseOf) + 사건 연결표(W3_MAP)의 앉는 자세. 학교 사건(sm_*)·성당·진료실처럼 연결표에만 자세가 있는 장면도 앉은 채로 검사한다 */
window.__poses=k=>{const d=(typeof slPoseOf==='function'&&slPoseOf(k))||'idle',S1={sit:1,study:1,game:1,cheers:1,read:1};const m=typeof W3_MAP!=='undefined'?Object.values(W3_MAP).filter(v=>v&&v.scene===k&&S1[v.pose]).map(v=>v.pose):[];return m.length?(S1[d]?[d]:[...new Set([m[0],d])]):[d]};
window.__audit=async keys=>{const out={};for(const k of keys)for(const hp of __poses(k)){const r=await __audit1([k],hp);if(r[k])out[k]=[...new Set([...(out[k]||[]),...r[k]])]}return out};
/* 화면으로 보고 작은 단상 위가 맞다고 확인한 장면 */
window.ON_TOP_OK=new Set(['pastor_island','tr_snakes','fin_forum']);   // 배 위·징검다리·연단
/* 배·비행기 동체 안이라 '물체 속'이 정상인 장면 */
window.INSIDE_OK=new Set(['bar_cruise','spec_halo']);
window.__audit1=async(keys,pose)=>{
  const SIT={sit:1,study:1,game:1,cheers:1,read:1},out={},R=new THREE.Raycaster();R.layers.enableAll();
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  for(const k of keys){
    const hp=pose||__poses(k)[0];await __go(k,hp);const o=W3D.scenes()[k];o.root.updateMatrixWorld(true);
    /* 사건 변형 장면(ev…)은 소품만 따로 가지고 바탕 장면(base)의 가구·사람은 base 쪽에 있다: 둘을 함께 본다 */
    const roots=[o.root];if(o.vx&&o.base&&o.base.root){o.base.root.updateMatrixWorld(true);roots.push(o.base.root)}
    const ms=[];roots.forEach(rt=>rt.traverse(m=>{if(m.isMesh&&m.visible&&!(m.parent&&m.parent.userData.tidy&&!m.parent.visible)&&!m.userData.fx&&!m.userData.water/* 물은 가구가 아니다 */&&!riding(m)&&!(m.parent&&m.parent.userData&&m.parent.userData.carried)&&!(m.material&&m.material.transparent&&m.material.opacity<.6))ms.push(m)}));
    const cast=(x,y,z,d,far)=>{R.set(V(x,y,z),d);R.far=far;const h=R.intersectObjects(ms,false)[0];return h?h.distance:null};
    /* 떠 있는지 볼 때만: 유리 통로·유리 바닥처럼 반투명한 발판도 딛는 면으로 친다(날리는 효과 fx 는 뺀다) */
    const msG=[];roots.forEach(rt=>rt.traverse(m=>{if(m.isMesh&&m.visible&&!m.userData.fx&&!riding(m)&&!(m.parent&&m.parent.userData&&m.parent.userData.carried))msG.push(m)}));
    const castG=(x,y,z,d,far)=>{R.set(V(x,y,z),d);R.far=far;const h=R.intersectObjects(msG,false)[0];return h?h.distance:null};
    /* 몸이 물체 속에 있는지: 위·아래로 쏴 같은 물체의 면을 양쪽 다 홀수 번 지나면 그 속이다(안쪽 면도 세려고 잠깐 양면으로 바꾼다). 사람 몸은 뺀다 */
    const bodies=new Set((o.npcs||[]).concat((o.base&&o.base.npcs)||[]).map(n=>n.p.g));const solid=ms.filter(m=>{if(m.isInstancedMesh)return false;for(let a=m;a;a=a.parent)if(bodies.has(a))return false;return true});
    const inside=(x,y,z)=>{const mats=new Map();solid.forEach(m=>[].concat(m.material).forEach(t=>{if(t&&!mats.has(t)){mats.set(t,t.side);t.side=THREE.DoubleSide}}));
      const odd=dy=>{R.set(V(x,y,z),V(0,dy,0));R.far=60;const c=new Map();R.intersectObjects(solid,false).forEach(h=>{const l=c.get(h.object)||new Set();l.add(h.distance.toFixed(3));c.set(h.object,l)});return [...c].filter(([,l])=>l.size%2).map(([m])=>m)};
      const up=odd(1),dn=new Set(odd(-1));mats.forEach((side,t)=>t.side=side);const m=up.find(m=>{if(!dn.has(m))return false;const t=new THREE.Box3().setFromObject(m).getSize(V(0,0,0));return Math.min(t.x,t.z)>.05});   /* 두께 없는 판(빗줄기 등)은 뺀다 */if(!m)return null;const b=new THREE.Box3().setFromObject(m),sz=b.getSize(V(0,0,0));return `${m.geometry.type.replace('Geometry','')} ${sz.x.toFixed(1)}x${sz.y.toFixed(1)}x${sz.z.toFixed(1)} 윗면 ${b.max.y.toFixed(2)}`};
    const bad=[],people=[];
    const me=W3D.props();
    ((o.vx&&o.base&&o.base.npcs?o.base.npcs.map(n=>({n,b:1})):[]).concat((o.npcs||[]).map(n=>({n}))).map(x=>x.n)).forEach((n,i)=>{const g=n.p.g,q=g.userData.ride?g.getWorldPosition(V(0,0,0)):g.position,w=g.userData.ride?g.getWorldDirection(V(0,0,0)):null;/* ride: 도는 무대·수레에 실린 사람은 방 좌표로 */people.push({id:'n'+i,pose:n.pose,x:q.x,y:q.y,z:q.z,yaw:w?Math.atan2(w.x,w.z):g.rotation.y,s:n.p.g.scale.x||1,vis:g.visible})});
    const sp=o.spots&&o.spots.stand;const heroes=[{id:'주인공',pose:hp,x:me.me[0],y:me.me[1],z:me.me[2],yaw:me.yaw,s:1}];
    const FLR=/^(ocean_|nasa_neutral|film_space|space_|sf_jump|moon_|polar_icebreaker|arch_shipwreck|spec_tanker|acro_gears|fire_inferno|sf_northraid)/,FLT=FLR.test(k)||!!(o.vx&&o.base&&FLR.test(o.base.key||''));/* 물속·우주·달·흔들리는 배·줄에 매달리거나 사다리 위에 있는 장면: 일부러 떠 있거나 물에 잠기는 장면 */
    for(const p of heroes.concat(people)){
      if(p.pose==='sleep'||p.pose==='nap')continue;/* 자는 사람은 책상에 엎드려 겹치는 게 정상 */const at=`${p.id} ${p.pose} (${(p.x-(o.cx||0)).toFixed(1)},${p.y.toFixed(2)},${p.z.toFixed(1)})`;
      const f=V(Math.sin(p.yaw),0,Math.cos(p.yaw));
      if(SIT[p.pose]){const hip=p.y+.7*p.s;let top=null;for(const [dx,dz] of[[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){const d=cast(p.x+dx,hip+.3,p.z+dz,V(0,-1,0),.9);if(d!=null){const t=hip+.3-d;if(top==null||Math.abs(t-hip)<Math.abs(top-hip))top=t}}
        if(top==null)bad.push(at+' 엉덩이 밑에 앉을 것이 없음');else if(Math.abs(top-hip)>.13)bad.push(at+` 앉은 높이 어긋남 ${(hip-top).toFixed(2)}`);
        const d=cast(p.x,hip+.32*p.s,p.z,f,.22);/* 몸 앞뒤 반지름이 약 .2 라 그보다 가까울 때만 막힘으로 본다(식탁·비행기 좌석 앞은 정상) */if(d!=null)bad.push(at+' 앞이 막힘(등받이·탁자를 보고 앉음) '+d.toFixed(2));
        const side=V(f.z,0,-f.x);for(const sg of[-1,1]){const d2=cast(p.x+side.x*.2*sg,hip+.3,p.z+side.z*.2*sg,V(0,-1,0),.5);if(d2==null){bad.push(at+' 의자 가장자리에 걸침');break}}
        /* 엉덩이 반폭이 약 .15~.2 라 양옆 .2 안에 앉는 면이 있으면 걸침이 아니다 */let back=false,wrong=false;for(let i=0;i<8;i++){const a=i*Math.PI/4,dv=V(Math.cos(a),0,Math.sin(a));if(cast(p.x,hip+.36,p.z,dv,.58)!=null){const dt=dv.dot(f);if(dt<-.7)back=true;else if(dt>-.3&&dt<.5)wrong=true}}if(wrong&&!back)bad.push(at+' 등받이가 옆·앞에 있음(방향 어긋남)')}
      else{let hitH=[];for(const h of[.45,.85,1.25]){let n=0;const cy=p.y+h*p.s;if(cy<.12)continue;for(let i=0;i<8;i++){const a=i*Math.PI/4;if(cast(p.x,cy,p.z,V(Math.cos(a),0,Math.sin(a)),.2*p.s)!=null)n++}if(n>=2)hitH.push(h+':'+n)}
        const dn=FLT?null:cast(p.x,p.y+1.3*p.s,p.z,V(0,-1,0),1.0*p.s);if(dn!=null&&p.y+1.3*p.s-dn>Math.max(.25,p.y+.25))hitH.push('속:'+(p.y+1.3*p.s-dn).toFixed(2));
        if(hitH.length)bad.push(at+' 가구에 끼임 '+hitH.join(' '));
        if(!FLT&&!INSIDE_OK.has(k)&&p.vis!==false){const hs=[.35,.8].map(h=>[h,inside(p.x+.011,p.y+h*p.s,p.z+.013)]).filter(x=>x[1]);if(hs.length)bad.push(at+' 물체 속에 파묻힘 '+hs.map(x=>x[0]).join(' ')+' ['+hs[hs.length-1][1]+']')}
        if(p.y>.15&&!FLT&&castG(p.x,p.y+.25,p.z,V(0,-1,0),.5)==null){
          /* 계단·단 윗면이 발보다 살짝 높으면(발이 조금 묻힘) 위에서 쏜 광선이 면 안에서 시작해 놓친다: 더 위에서 쏴 발 근처에 면이 있으면 떠 있는 게 아니다 */
          const d2=castG(p.x,p.y+1,p.z,V(0,-1,0),1.6),sy=d2==null?null:p.y+1-d2;
          if(sy==null||sy<p.y-.5||sy>p.y+.35)bad.push(at+' 공중에 떠 있음')}}
        /* 주인공이 의자·탁자 같은 작은 가구 위에 서 있는지: 발밑은 바닥보다 높은데 .7 둘레의 절반 이상이 뚝 떨어진다. 작은 단상도 걸리니 화면으로 확인하고 괜찮으면 ON_TOP_OK 에 적는다 */
        if(p.id==='주인공'&&p.y>.2&&p.y<1.3&&!FLT&&!ON_TOP_OK.has(k)){let drop=0;for(let i=0;i<8;i++){const a=i*Math.PI/4,d3=castG(p.x+Math.cos(a)*.7,p.y+.3,p.z+Math.sin(a)*.7,V(0,-1,0),2);if(d3==null||p.y+.3-d3<p.y-.18)drop++}if(drop>=4)bad.push(at+' 가구 위에 서 있음 '+drop+'/8')}
    }
    const all=heroes.concat(people);for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(a.vis===false||b.vis===false)continue;/* 성별에 따라 하나만 보이는 짝은 겹쳐 둬도 된다 */const d=Math.hypot(a.x-b.x,a.z-b.z);if(d<.5&&Math.abs(a.y-b.y)<.9)bad.push(`${a.id}·${b.id} 서로 겹침 ${d.toFixed(2)}`)}
    if(bad.length)out[k]=bad;
  }
  return out};

/* 전체 검사: 장면 이름 전체(+사건 변형)를 차례로 돌린다. 한 번 걸린 장면은 두 번 더 돌려, 3번 중 2번 이상 걸린 것만 '진짜'로 적는다(움직이는 인물 때문에 가끔만 걸리는 것은 따로 '가끔'으로 적는다).
 *   await __auditAll({from:0,to:200,variants:false})      // 장면 이름 0~199번째(기본은 전부). variants:true 면 이 인생의 사건 변형도 같이
 *   __AA.done / __AA.real / __AA.flaky / __AA.err            // 진행과 결과(진행 중에도 읽을 수 있다). 창이 가려지면 몇 배 느려지니 계속 보이게 둔다 */
window.__auditAll=async(o)=>{o=o||{};const tsv=await (await fetch('tools/hero/scenes.tsv')).text();
  let names=[...new Set(tsv.split(/\r?\n/).map(l=>l.split('\t')[0].trim()).filter(n=>/^[a-z0-9_]+$/.test(n)&&!/^act_/.test(n)))];
  names=names.slice(o.from||0,o.to==null?names.length:o.to);
  if(o.variants){try{names=names.concat((0,eval)('EVV').map(e=>e.key))}catch(e){}}
  const A=window.__AA={total:names.length,done:0,real:{},flaky:{},err:{},finished:false};
  for(const k of names){
    try{let r=await __audit([k]);
      if(r&&r[k]){let n=1,last=r[k];for(let i=0;i<2;i++){const r2=await __audit([k]);if(r2&&r2[k]){n++;last=r2[k]}}
        if(n>=2)A.real[k]=last;else A.flaky[k]=last}}
    catch(e){A.err[k]=String(e).slice(0,60)}
    A.done++}
  A.finished=true;return A};


/* 카메라 가림 전체 검사: 장면마다 열린 직후와 움직임이 끝난 뒤의 카메라를 계산해 주인공이 가려지거나 화면 밖인지 본다.
 *   await __camAuditAll({from:0,to:200})     // __CA.done / __CA.bad / __CA.err (진행 중에도 읽을 수 있다). 창이 가려지면 몇 배 느려지니 계속 보이게 둔다 */
window.__camAuditAll=async(o)=>{o=o||{};const tsv=await (await fetch('tools/hero/scenes.tsv')).text();
  let names=[...new Set(tsv.split(/\r?\n/).map(l=>l.split('\t')[0].trim()).filter(n=>/^[a-z0-9_]+$/.test(n)&&!/^act_/.test(n)))];
  names=names.slice(o.from||0,o.to==null?names.length:o.to);if(o.names)names=o.names;
  const C=window.__CA={total:names.length,done:0,bad:{},err:{},fam:{},finished:false};
  for(const k of names){
    try{const hp=(typeof slPoseOf==='function'&&slPoseOf(k))||'idle';await __go(k,hp);await new Promise(r=>setTimeout(r,o.wait||900));
      const r=W3D.camCheck();if(r){const w=r.filter(x=>x.why.length);if(w.length)C.bad[k]=w.map(x=>x.t+'초 '+x.name+': '+x.why.join(', '));const f=r[1].name.replace(/[RL]\//,'/').split('/')[0];C.fam[f]=(C.fam[f]||0)+1}else C.err[k]='검사 불가'}
    catch(e){C.err[k]=String(e).slice(0,60)}
    C.done++}
  C.finished=true;return C};
