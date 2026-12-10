/* ===== 마을 길을 달리는 긴급차량: 소방차 · 경찰차 · 구급차가 경광등을 켜고 한 바퀴 이상 출동한다 =====
 * 마을 장면에서만 보이고(village 그룹 안), 이따금 한 대 또는 두 대가 줄지어 지나간다. */
const EMG={veh:null,cur:[],t:5,i:0};
const emgGroup=new THREE.Group();scene.add(emgGroup);
const EMG_LEN=124;   // 마을 도로 한 바퀴 길이
function emergencyInit(){
  if(EMG.veh)return;
  EMG.veh={fire:makeFireTruck(),police:makePoliceCar(),ambulance:makeAmbulance()};
  for(const k in EMG.veh){const g=EMG.veh[k];g.visible=false;g.scale.setScalar(k==='fire'?.7:.8);emgGroup.add(g)}
}
function emergencyTick(T,dt){
  emergencyInit();
  if(!EMG.cur.length){
    EMG.t-=dt;if(EMG.t>0)return;
    const order=['police','ambulance','fire'],a=order[EMG.i++%3],list=[a];
    if(Math.random()<.35)list.push(order[(EMG.i)%3]);   // 가끔 두 대가 함께 출동
    const d0=Math.random()*EMG_LEN;
    list.forEach((k,j)=>{EMG.cur.push({k,g:EMG.veh[k],d0:d0-j*9,tr:0,go:EMG_LEN*(1.1+Math.random()*.3)})});
  }
  for(const c of EMG.cur){
    c.tr+=(9+Math.min(4,c.tr*.5))*dt;   // 출발할 때 조금 빨라진다
    c.g.visible=true;
    if(S.city){const q=rectPos(c.d0+c.tr,3.5);c.g.position.set(q.x,0,q.z);c.g.rotation.y=q.yaw-Math.PI/2;c.g.scale.setScalar(c.k==='fire'?.9:1)}
    else{const q=loopPos(c.d0+c.tr),r=1.05;c.g.position.set(q.x+Math.cos(q.yaw)*r,0,q.z-Math.sin(q.yaw)*r);c.g.rotation.y=q.yaw-Math.PI/2;c.g.scale.setScalar(c.k==='fire'?.7:.8)}
    c.g.userData.flash(T);
  }
  if(EMG.cur.every(c=>c.tr>=c.go)){for(const c of EMG.cur)c.g.visible=false;EMG.cur=[];EMG.t=14+Math.random()*16}
}
