/* ===== 무대: 장면 전환 · 카메라 · 반복. 게임과 시안이 함께 쓴다 ===== */
const S={male:true,age:16,wealth:'mid',season:0,scene:'village',pose:'walk',walkD:8,label:'🚶 산책',outfit:null,mood:''};
const hooks={onChange:null};   // 시안 화면이 글씨를 갱신할 때 쓴다
const WORLD={};          // 만들어 둔 장면들
let me=null;             // 주인공
let npcs=[];             // 배경 인물 {p,pose,kind,...}
let walkers=[];

/* ---- 장면 만들기 ---- */
buildVillage();
WORLD.home={rich:buildHome('rich',100),mid:buildHome('mid',200),poor:buildHome('poor',300)};
WORLD.school=buildSchool(400);
WORLD.pcbang=buildPcbang(500);
SCENES.school=WORLD.school;SCENES.pcbang=WORLD.pcbang;
LATE.forEach(f=>f());

/* ---- 눈·꽃잎·낙엽 ---- */
const PN=400,pPos=new Float32Array(PN*3),pVel=new Float32Array(PN);
for(let i=0;i<PN;i++){pPos[i*3]=rand(-42,42);pPos[i*3+1]=rand(0,24);pPos[i*3+2]=rand(-42,42);pVel[i]=rand(1.2,2.6)}
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({size:.4,color:0xffffff,transparent:true,opacity:.92,depthWrite:false});
const points=new THREE.Points(pGeo,pMat);points.frustumCulled=false;scene.add(points);
function applySeason(){
  const sea=SEASONS[S.season];applySeasonVillage(S.season);
  pMat.color.setHex(sea.p);pGeo.setDrawRange(0,sea.pn);points.visible=S.scene==='village'&&sea.pn>0;
}

/* 🌸🍂❄️🫧 장면 입자: 계절에 따라 야외 장면에만 꽃잎(봄)·낙엽(가을)·눈(겨울), 바닷속에는 공기방울. 마을은 따로 있는 입자를 쓴다. */
const WX_OUT=new Set(('academy_track accident acro_skywalk actor_hollywood_set actor_open_cinema air_base airshow alley_cat amuse ar_rock_rubbing arch_crown army_bbq armyfield art_mural award_afterparty bb_mlb_opening bff_hang bike_path bk_streetcourt bridge_dusk build_hanok campus campus_fair campus_fest caravan_camp carrier_deck celeb_date checkpoint_road club_animal coffee_farm conv_night counsel_bus counsel_forest coup_night courthouse_steps cr_camping cult_compound cult_drug_deal date_picnic date_river date_tower2 diplo_evac dnt_hospital_ship drive_in_cinema dv_commit_garden eng_hyperloop farm_field farm_harvest farm_paddy farm_plot farm_ranch farm_smart farm_tiller farm_tractor farm_vast farm_weed fd_door fd_escape fd_farm fd_sticker festival_field field_trip_hill fight_brawl fight_hit fight_stab film_action film_period fin_street fire_chief_party gang_turf gravesite hanb_signboard hangang hanm_medical_town hanok_yard harbor harbor_pier herb_garden herbal_pavilion hospital_garden kinder_farm kinder_fire_drill kinder_my_open kinder_sportsday lakeside_bench launch_pad law_chief_party lecture_courtyard lighthouse_cliff live_van location_street mc_dock mc_heli mc_march mc_paintball mc_rooftop mc_warfield memorial mf_field mf_final mf_racetrack mf_yacht mil_range mil_trench mobile_vet_truck model_street nco_gop night_market nrs_quake_camp nurse_field off_cadet_drill opening_ceremony_site orb_cold_dock orb_night_delivery orb_night_port orb_old_van orchard overseas_clinic_tent park pastor_campfire patrol pl_campaign_truck playground pocha pol_street prison_yard psy_center_open rap_cypher red_carpet relief_airlift_apron rep_cat_tree rep_pumpkin road rooftop rooftop_summit ruin_amphitheater school_booth school_gate school_pet_garden school_service sf_battle sf_ceremony sf_firefight sf_infiltrate sf_jump sf_northraid sf_range sf_survive sf_yugyuk singer_rooftop_live singer_stadium sky_terrace smoke_alley soc_wc_parade soc_youth_pitch som_balloon som_harvest sport_baseball sport_run sport_soccer sportsday stadium_baseball stadium_soccer stray_dog_shelter tarmac teacher_field_trip teacher_reunion teacher_suneung temple tr_colossus tr_grave train_station training_ground training_tower_yard travel_cn travel_eu travel_jp travel_kr travel_ru travel_us vet_farmcall vet_rescue_open vet_wildrelease vetn_sanctuary vineyard vp_burn vp_jet vp_parasol vp_van work_farm work_zoo wr_accident wr_ambush wr_bush wr_drone wr_funeral wr_street yacht_deck').split(' ')),WX_SEA=new Set(('ocean_floor ocean_trench ocean_wreck ocean_whale ocean_vent ocean_squid tr_wreck oc_coral_nursery').split(' '));
const WX_KIND={
  petal:{n:380,c:[0xffb7cf,0xff9dbd,0xffd3e0],g:()=>new THREE.CircleGeometry(.11,6),sy:.65,v:.9,sway:.7},
  leaf:{n:240,c:[0xe0762a,0xc94a22,0xe8a92c,0x9a5a28],g:()=>new THREE.CircleGeometry(.13,5),sy:.6,v:1.2,sway:1},
  snow:{n:520,c:[0xffffff,0xeef6ff],g:()=>new THREE.OctahedronGeometry(.05),sy:1,v:.8,sway:.4},
  bubble:{n:180,c:[0xd8f6ff,0xffffff],g:()=>new THREE.SphereGeometry(.09,10,8),sy:1,v:-.9,sway:.3,a:.5}};
const WX_W=32,WX_H=11,WX_D=28,wxMade={},wxM=new THREE.Object3D(),wxWrap=(v,n)=>((v%n)+n)%n;
function wxBuild(kind){const K=WX_KIND[kind],g=K.g(),per=Math.ceil(K.n/K.c.length);
  return K.c.map(c=>{const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide,transparent:!!K.a,opacity:K.a||1,depthWrite:!K.a,fog:false}),per);
    m.frustumCulled=false;m.visible=false;scene.add(m);m.userData.d=Array.from({length:per},()=>({x:Math.random()*WX_W,y:Math.random()*WX_H,z:Math.random()*WX_D,s:.6+Math.random()*.9,p:Math.random()*6.3}));return m})}
function wxKind(){
  if(S.scene==='village')return null;const o=sceneObj();if(!o)return null;const k=o.vx?o.baseKey:S.scene;
  if(SKY_PLACE[k]==='war'||/^(sf_bazooka|sf_northraid|jet_base_strike)$/.test(k))return null;   /* 전쟁터에는 꽃잎·낙엽·눈을 날리지 않는다 */
  return WX_SEA.has(k)?'bubble':WX_OUT.has(k)?['petal',null,'leaf','snow'][S.season]:null}
function wxTick(T){
  {const o=S.scene==='village'?null:sceneObj();if(o){skySeasonTint(o.root,S.season);if(o.vx&&o.base)skySeasonTint(o.base.root,S.season)}}
  const kind=wxKind();
  for(const k in wxMade)if(k!==kind)for(const m of wxMade[k])m.visible=false;
  if(!kind||!me)return;
  const K=WX_KIND[kind],c=me.g.position;
  for(const m of wxMade[kind]||(wxMade[kind]=wxBuild(kind))){m.visible=true;
    m.userData.d.forEach((q,i)=>{
      const x=c.x-WX_W/2+wxWrap(q.x+Math.sin(T*.9+q.p)*K.sway-c.x,WX_W),z=c.z-WX_D/2+wxWrap(q.z+Math.cos(T*.7+q.p)*K.sway*.6-c.z,WX_D),y=c.y+wxWrap(q.y-T*K.v*q.s,WX_H);
      /* 카메라 바로 앞의 것은 크게 찍히므로 감춘다 */
      const near=Math.hypot(x-camera.position.x,y-camera.position.y,z-camera.position.z)<7;
      wxM.position.set(x,y,z);wxM.rotation.set(q.p+T*q.s,q.p*2+T*.7,q.p*3);const s=near?0:q.s;wxM.scale.set(s,s*K.sy,s);wxM.updateMatrix();m.setMatrixAt(i,wxM.matrix)});
    m.instanceMatrix.needsUpdate=true}
}

/* ---- 인물 ---- */
function rebuildMe(){
  disposePerson(me);
  const LK=S.look||null;me=buildPerson({male:S.male,age:S.age,skin:LK?LK.skin:SKIN_TONES[0],hair:LK?LK.hair:undefined,look:LK,outfit:S.outfit});scene.add(me.g);
}
function rebuildNpcs(){
  npcs.forEach(n=>disposePerson(n.p));walkers.forEach(n=>disposePerson(n.p));npcs=[];walkers=[];
  const rnd=(a)=>a[Math.floor(Math.random()*a.length)];
  const hairs=[0x2b1d14,0x3a2418,0x151517,0x6a3d1e,0x8a5a2b];
  // 반 친구 (같은 나이대)
  const sc=WORLD.school;let n=0;
  for(const s of sc.seats){
    if(s===sc.me)continue;
    const p=buildPerson({male:n%2===0?!S.male:S.male,age:clamp(S.age+Math.round(rand(-1,1)),13,26),skin:rnd(SKIN_TONES),hair:rnd(hairs)});
    scene.add(blobShadow(p).g);placePerson(p,sc.cx+s.x,0,s.z,Math.PI);npcs.push({p,pose:n===4?'nap':n%3===0?'sit':'study',scene:'school',off:Math.random()*9,sit:true});n++;
  }
  // PC방 손님 (대학생·사회초년생 나이대)
  const pc=WORLD.pcbang;n=0;
  for(const s of pc.seats){
    if(s===pc.me)continue;
    const p=buildPerson({male:n%3!==1,age:Math.round(rand(19,26)),skin:rnd(SKIN_TONES),hair:rnd(hairs),outfit:{top:rnd([0x444a60,0x7a4a4a,0x4a6a5a,0x6a5a8a]),jacket:null}});
    scene.add(blobShadow(p).g);placePerson(p,pc.cx+s.x,0,s.z,Math.PI);npcs.push({p,pose:'game',scene:'pcbang',off:Math.random()*9,sit:true});n++;
  }
  // 마을 산책하는 이웃
  for(let i=0;i<3;i++){
    const age=[9,30,45][i]+0,p=buildPerson({male:i!==1,age:clamp(age,13,26),skin:rnd(SKIN_TONES),hair:rnd(hairs),outfit:{top:rnd([0xe0a050,0x6a9a6a,0x8a6ad0,0xd06a6a]),bottom:0x3a4256,skirt:false}});
    p.g.scale.setScalar(i===0?.62:i===2?.96:1);scene.add(blobShadow(p).g);
    walkers.push({p,d:i*30+rand(0,20),sp:[2.2,1.6,2.0][i]*(i===1?-1:1),lane:[.7,-.7,.6][i]});
  }
}
/* ---- 연인·배우자·아이: 함께 걷거나 서 있는 장면에서 주인공 곁에 나타난다 ---- */
let buddies=[],bkey='';
const BUDDY_POSES=new Set(['walk','run','idle','peace','wave']);
const buddyOK=()=>(S.scene==='village'||S.scene.startsWith('travel_')||['park','amuse','mall','airport','playground','photobooth','home_newly','ryokan_room','hangang'].includes(S.scene))&&BUDDY_POSES.has(S.pose);
function rebuildBuddies(t){
  buddies.forEach(b=>disposePerson(b.p));buddies=[];
  if(!t||!t.buddy)return;
  const male=!t.male,sw=male?[0x4a6a98,0x2a2a32]:[0xf0a8c0,0x7a5a8a],ML=t.mate&&t.mate.look;   // 배우자: 게임이 정해 준 이름·모습(없으면 예전처럼 무작위)
  const p=buildPerson({male,age:Math.min(26,Math.max(16,t.age+1)),skin:ML?ML.skin:SKIN_TONES[0],hair:ML?ML.hair:undefined,look:ML||undefined,outfit:{top:sw[0],bottom:male?0x3a3f52:0x6a5a7a,jacket:null,tie:null,skirt:!male,ribbon:male?null:0xcc4a6a,shoe:0xf0f0f0}});
  scene.add(blobShadow(p).g);p.g.visible=false;buddies.push({p,side:1.45,back:0,off:Math.random()*5});
  const kis=(t.kidsInfo&&t.kidsInfo.length)?t.kidsInfo.slice(0,2):Array.from({length:Math.min(2,t.kids||0)},(_,i)=>({male:i%2===0,look:null,age:6}));
  kis.forEach((ki,i)=>{
    const KL=ki.look,km=!!ki.male;
    const k=buildPerson({male:km,age:13,skin:KL?KL.skin:SKIN_TONES[0],hair:KL?KL.hair:undefined,look:KL||undefined,outfit:{top:[0xffd23f,0xff8fb8][i%2],bottom:0x4a7acc,jacket:null,tie:null,skirt:!km,ribbon:km?null:0xcc4a4a,shoe:0xf0f0f0}});
    k.g.scale.setScalar(clamp(.36+.045*(ki.age||0),.36,.9));kidify(k);scene.add(blobShadow(k).g);k.g.visible=false;buddies.push({p:k,side:-1.2-i*.8,back:.5,off:Math.random()*5,kid:true});   // 아이는 나이만큼 자란 키로
  });
}
/* ---- 가족 자리(배우자·우리 아이)는 게임이 정해 준 모습·나이로 바꿔 그린다 ----
 *  장면 코드에서 addNpc(...,{fam:'mate'}) / {fam:'kid',famIdx:0} 으로 표시한 인물만 바꾼다. 우리 아이가 모자라면 그 자리는 비운다. */
let famT=null;
function reskinPerson(p,patch){
  p.spec=Object.assign({},p.spec,patch);
  if(p.lazy)return;
  while(p.g.children.length)p.g.remove(p.g.children[0]);
  p.kidded=0;p.lazy=true;p.build();
}
function applyFamily(t){
  if(t)famT=t;else t=famT;if(!t)return;const o=sceneObj();if(!o||!o.fam)return;
  for(const f of o.fam){
    if(f.role==='mate'){
      const ML=t.mate&&t.mate.look;if(!ML)continue;
      if(f.g&&((f.g==='m')!==!t.male))continue;   // 남·여 한 쌍을 같이 둔 장면은 배우자 성별인 쪽만 바꾼다
      const key='m|'+t.mate.name+'|'+ML.skin+'|'+ML.hair+'|'+t.age;
      if(f.key!==key){f.key=key;const male=!t.male,sw=male?[0x4a6a98,0x2a2a32]:[0xf0a8c0,0x7a5a8a];
        reskinPerson(f.p,{male,age:f.g?f.p.spec.age:Math.min(26,Math.max(16,t.age+1)),skin:ML.skin,hair:ML.hair,look:ML,grade:ML.grade||'B',costume:undefined,outfit:f.g?f.p.spec.outfit:{top:sw[0],bottom:male?0x3a3f52:0x6a5a7a,jacket:null,tie:null,skirt:!male,ribbon:male?null:0xcc4a6a,shoe:0xf0f0f0}})}
    }else if(f.role==='kid'||f.role==='baby'){
      if(S.act==='chuseok')continue;   // 명절의 아이들은 친척 아이일 수 있어 그대로 둔다
      const kids=(t.kidsInfo||[]).slice().sort((x,y)=>y.age-x.age),baby=f.role==='baby',ki=baby?kids[kids.length-1]:kids[f.idx];   // 첫 자리는 큰아이, 아기 자리는 막내
      if(!ki){if(baby||kids.length||S.act==='family')f.p.g.visible=false;continue}
      const KL=ki.look,key='k|'+ki.male+'|'+ki.age+'|'+(KL?KL.skin+'/'+KL.hair:'');
      if(f.key!==key){f.key=key;const km=!!ki.male,ofit=Object.assign({},f.p.spec.outfit,{skirt:!km,ribbon:km?null:0xcc4a4a});
        reskinPerson(f.p,{male:km,skin:KL?KL.skin:f.p.spec.skin,hair:KL?KL.hair:f.p.spec.hair,look:KL||f.p.spec.look,outfit:ofit});
        if(!baby){const sc=clamp(.36+.045*(ki.age||0),.36,.9);f.p.g.scale.setScalar(sc);
          const n=(o.npcs||[]).find(q=>q.p===f.p);if(n&&['sit','study','game','cheers'].includes(n.pose))f.p.g.position.y=.54-P_HIP*sc}}
      if(!f.p.g.visible&&o.root.visible)f.p.g.visible=true;
    }
  }
}
/* ---- 반려동물: 주인공 곁을 따라다니는 진짜 동물 ---- */
let petA=null,petKey='',petInit=false,petScene='',petYaw=0;const petPos=new THREE.Vector3();
function rebuildPet(t){
  if(petA){scene.remove(petA.g);petA=null}
  if(!t||!t.pet)return;
  petA=makeAnimal(t.pet.type,t.pet.color||0);petA.g.visible=false;scene.add(petA.g);petInit=false;
}
const petSceneOK=()=>S.scene==='village'||S.scene==='park'||S.scene==='home'||S.scene.startsWith('home_')||S.scene==='petshop'||S.scene==='vet'||S.scene==='hangang';
function updatePet(dt,T,curO){
  if(!petA)return;
  const ok=ACTIVE&&petSceneOK();petA.g.visible=ok;if(!ok){petInit=false;return}
  if(petScene!==S.scene){petScene=S.scene;petInit=false}
  const y=me.g.rotation.y,m=me.g.position,lx=Math.cos(y),lz=-Math.sin(y),fx=Math.sin(y),fz=Math.cos(y);
  const tx=m.x+lx*-1.5-fx*.9,tz=m.z+lz*-1.5-fz*.9;
  if(!petInit){petPos.set(tx,0,tz);petYaw=y;petInit=true}
  const dx=tx-petPos.x,dz=tz-petPos.z,d=Math.hypot(dx,dz);let mode='idle';
  if(d>.16){const sp=Math.min(3.4,d*3+.6)*dt;petPos.x+=dx/d*Math.min(sp,d);petPos.z+=dz/d*Math.min(sp,d);let ty=Math.atan2(dx,dz),df=ty-petYaw;while(df>Math.PI)df-=Math.PI*2;while(df<-Math.PI)df+=Math.PI*2;petYaw+=df*Math.min(1,dt*8);mode='walk'}
  else{let df=y-petYaw;while(df>Math.PI)df-=Math.PI*2;while(df<-Math.PI)df+=Math.PI*2;petYaw+=df*Math.min(1,dt*2);
    const kind=petA.kind;if(S.petSick||S.pose==='sleep')mode='sleep';else if(S.act==='petplay'||S.act==='petadopt')mode='play';else if(S.pose==='study'||S.pose==='sit'||S.pose==='game')mode=kind==='cat'?'sleep':kind==='dog'?'sit':'idle'}
  petA.g.position.set(petPos.x,0,petPos.z);petA.g.rotation.y=petYaw;petA.tick(T,mode,0);
}
const SEAT_Y=.54;
function sitY(p){return SEAT_Y-P_HIP*p.g.scale.x}

/* ---- 장면 놓기 ---- */
function curHome(){return WORLD.home[S.wealth]}
function sceneObj(){return S.scene==='home'?curHome():SCENES[S.scene]||null}
/* 하늘: 계절마다 [꼭대기, 중간, 지평선, 안개색]. 카메라를 따라다니는 둥근 지붕에 칠한다.
 * 배경색이 안개색 그대로일 때만 보여서, 밤·우주·표지처럼 배경을 바꾼 장면에서는 저절로 사라진다. */
const DUSK=[[0x6f9fd8,0xb4cdee,0xf7ddd0,0xdcd6e0],[0x4f94dc,0x9cc6f2,0xe8e4e4,0xc8d8ea],[0x6a80bc,0xd2a6b4,0xffcf9e,0xe4c0a8],[0x8496c0,0xc0cce4,0xece6ec,0xd4d8e6]];
const skyGeo=new THREE.SphereGeometry(150,24,24);skyGeo.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(skyGeo.attributes.position.count*3),3));
const skyDome=new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,depthTest:false,depthWrite:false,fog:false}));
skyDome.renderOrder=-1000;skyDome.frustumCulled=false;scene.add(skyDome);
let skyKey=-1;
function paintSky(d){
  if(skyKey===d[3])return;skyKey=d[3];
  const p=skyGeo.attributes.position,col=skyGeo.attributes.color,a=new THREE.Color(),top=new THREE.Color(d[0]),mid=new THREE.Color(d[1]),low=new THREE.Color(d[2]);
  for(let i=0;i<p.count;i++){const y=p.getY(i)/150;
    if(y<.02)a.set(d[3]);else if(y<.16)a.copy(low).lerp(mid,(y-.02)/.14);else a.copy(mid).lerp(top,Math.min(1,(y-.16)/.3));
    col.setXYZ(i,a.r,a.g,a.b)}
  col.needsUpdate=true;
}
skyDome.onBeforeRender=function(r,s,cam){this.matrixWorld.setPosition(cam.position);
  const bg=s.background;this.material.colorWrite=!!(bg&&bg.isColor&&bg.getHex()===skyKey)};
/* 반대쪽에서 살짝 비추는 보조광: 그림자 진 면도 모양이 드러난다(어두운 장면에서는 같이 약해진다) */
const rimLight=new THREE.DirectionalLight(0xbcd4ff,.16);scene.add(rimLight);scene.add(rimLight.target);
/* 한 번 본 장면을 계속 올려 두면 인생을 사는 동안 메모리가 쌓여 페이지가 죽는다: 최근 장면 몇 곳만 남긴다 */
const GPU_SEEN=[],GPU_KEEP=6;
function gpuTrim(){const o=S.scene==='village'?null:sceneObj();if(!o)return;
  const i=GPU_SEEN.indexOf(o);if(i>=0)GPU_SEEN.splice(i,1);GPU_SEEN.push(o);
  while(GPU_SEEN.length>GPU_KEEP){const old=GPU_SEEN.shift();
    for(const s of [old,old.vx&&old.base]){if(!s||GPU_SEEN.some(k=>k===s||k.base===s))continue;gpuFree(s.root);(s.npcs||[]).forEach(n=>gpuFree(n.p.g))}}}
function showScene(){gpuTrim();showSceneBase();hevLights();const o=sceneObj(),x=o?o.cx:0;rimLight.position.set(x-14,9,-4);rimLight.target.position.set(x,0,4);rimLight.intensity=S.scene==='village'?.1:.22*Math.min(1,hemi.intensity)}
const darkBg=c=>.299*(c>>16&255)+.587*(c>>8&255)+.114*(c&255)<50;
function showSceneBase(){
  village.visible=S.scene==='village'&&!S.city;city.visible=S.scene==='village'&&!!S.city;if(S.city)setCityLevel(S.city);if(typeof emgGroup!=='undefined')emgGroup.visible=S.scene==='village';showHouse(S.wealth);
  for(const t in WORLD.home)WORLD.home[t].root.visible=(S.scene==='home'&&t===S.wealth);
  for(const k in SCENES){const v=k===S.scene;SCENES[k].root.visible=v;if(SCENES[k].npcs)SCENES[k].npcs.forEach(n=>n.p.g.visible=v)}
  {const cv=SCENES[S.scene];if(cv&&cv.vx){vxEnsure(cv);cv.base.root.visible=true;if(!cv.empty&&cv.base.npcs)cv.base.npcs.forEach(n=>n.p.g.visible=true);cv.npcs.forEach(n=>n.p.g.visible=true);cv.root.visible=true}}
  npcs.forEach(n=>n.p.g.visible=(n.scene===S.scene));
  walkers.forEach(w=>w.p.g.visible=S.scene==='village');
  WALKERS2.forEach(w=>{const cs=SCENES[S.scene];w.p.g.visible=(w.o===(cs&&cs.base||cs))});
  const sea=SEASONS[S.season];points.visible=S.scene==='village'&&sea.pn>0;
  const o=sceneObj();
  if(!o||o.bg==null){scene.background.setHex(sea.sky);scene.fog.color.setHex(sea.sky);scene.fog.near=60;scene.fog.far=180;hemi.intensity=o?o.env.hemi:.8;hemi.color.setHex(0xffffff);sun.intensity=o?o.env.sun:.9;if(o)sunFocus(o.cx,0,38,40);else sunFocus(0,0,48,50)}
  else{const bg=S.scene==='home'?(S.wealth==='poor'?0xb9b4a6:S.wealth==='rich'?0xe9e0f0:0xdfe6f2):o.bg;
    scene.background.setHex(bg);scene.fog.color.setHex(bg);scene.fog.near=60;scene.fog.far=300;hemi.intensity=o.env.hemi;hemi.color.setHex(S.scene==='pcbang'?0x8a7aff:0xffffff);sun.intensity=o.env.sun;
    if(o.big)sunFocus(o.cx,0,38,40);else sunFocus(o.cx,0,15,17)}
  /* 바깥 장면: 노을빛 하늘 · 따뜻한 해 · 보랏빛 그늘 */
  sun.color.setHex(0xfff1dc);hemi.groundColor.setHex(0x8fbf6a);
  if(!o||o.bg==null){const d=DUSK[S.season];scene.background.setHex(d[3]);scene.fog.color.setHex(d[3]);scene.fog.near=48;scene.fog.far=165;paintSky(d);
    hemi.color.setHex(0xdccaff);hemi.groundColor.setHex(0x8a6248);hemi.intensity*=.8;sun.color.setHex(0xffd2a8);sun.intensity*=1.12}
  else{if(S.scene!=='pcbang')hemi.color.setHex(0xfff4ea);hemi.groundColor.setHex(0x9a7a68);hemi.intensity=Math.max(hemi.intensity*.9,.52);sun.color.setHex(0xffeedb);sun.intensity*=1.04}
  /* 밝은 곳의 흰 바닥·벽이 하얗게 날아가지 않게 빛의 합을 누른다 */
  {const t=hemi.intensity+sun.intensity;if(t>1.46){const k=1.46/t;hemi.intensity*=k;sun.intensity*=k}}
  /* 분위기: 한밤(night)이나 어둡게(dim). 슬프거나 위험한 장면에서 쓴다 */
  const dimLights=f=>{const roots=[...Object.values(SCENES).map(o=>o.root),...Object.values(WORLD.home).map(h=>h.root)];for(const r of roots)for(const l of r.children)if(l.isPointLight){if(l._i0===undefined)l._i0=l.intensity;l.intensity=l._i0*f}};
  dimLights(S.mood==='night'?.3:S.mood==='dim'?.5:S.mood==='space'?.55:1);
  if(S.mood==='night'){scene.background.setHex(0x121a33);scene.fog.color.setHex(0x121a33);hemi.intensity*=.42;hemi.color.setHex(0x7a88ff);sun.intensity*=.28;sun.color.setHex(0x9aa8ff)}
  else if(S.mood==='space'){scene.background.setHex(0x000003);scene.fog.color.setHex(0x000003);scene.fog.near=60;scene.fog.far=170;hemi.intensity*=.28;hemi.color.setHex(0x8899cc);sun.intensity*=1.25;sun.color.setHex(0xfff4e0)}   // 우주: 칠흑 같은 하늘, 강한 직사광
  else if(S.mood==='dim'){hemi.intensity*=.55;sun.intensity*=.45;sun.color.setHex(0xe8c8a0)}
  /* 🌅 실내의 아침·저녁·밤: 분위기(mood)가 없는 장면만 빛 색을 바꾼다. 밤에도 등은 그대로라 불빛이 따뜻하게 남는다 */
  /* 원래 어두운 장면(밤·동굴·뒷골목)은 더 어둡게 하지 않는다 */
  else if(S.tod&&o&&(o.bg!=null?!darkBg(o.bg):S.scene==='home')){const T=[null,[0xcfe2ff,.35,0xe8f0ff,1,0xfff0d0,.95],[0xf0a878,.5,0xffd0b0,.86,0xffa860,.9],[0x1a2244,.72,0xb4beff,.76,0xc2ccff,.66]][S.tod];
    scene.background.lerp(new THREE.Color(T[0]),T[1]);scene.fog.color.copy(scene.background);hemi.color.setHex(T[2]);hemi.intensity*=T[3];sun.color.setHex(T[4]);sun.intensity*=T[5]}
}
/* 🪑 겹침 정리: 장면을 처음 열 때 한 번. 가구에 파묻히거나 서로 겹친 사람은 옆 빈자리로 옮기고,
 * 아무것도 없는 곳에 앉은 사람 밑에는 걸상을 놓는다(공중에 앉지 않게). */
const SITP={sit:1,study:1,game:1,cheers:1,read:1},LYING={sleep:1,nap:1,swim:1},tRay=new THREE.Raycaster(),DOWN=new THREE.Vector3(0,-1,0);tRay.layers.enableAll();   // 합치면서 층을 옮긴 소품도 검사한다
function tMeshes(o){const l=[];o.root.updateMatrixWorld(true);o.root.traverse(m=>{if(m.isMesh&&m.visible&&!m.userData.water&&!(m.material&&m.material.transparent&&m.material.opacity<.6))l.push(m)});return l}
const tCast=(ms,x,y,z,dir,far)=>{tRay.set(new THREE.Vector3(x,y,z),dir);tRay.far=far;return tRay.intersectObjects(ms,false).length>0};
function tBuried(ms,x,y,z,s){for(const h of[.55,.9,1.25]){let n=0;const cy=y+h*s;for(let i=0;i<8;i++){const a=i*Math.PI/4;if(tCast(ms,x,cy,z,new THREE.Vector3(Math.cos(a),0,Math.sin(a)),.17*s))n++}
  if(tCast(ms,x,cy+.22,z,DOWN,.44))n+=2;if(n>=3)return true}return false}
const tSeat=(ms,x,z,hip)=>[[0,0],[.18,0],[-.18,0],[0,.18],[0,-.18]].some(([dx,dz])=>tCast(ms,x+dx,hip+.12,z+dz,DOWN,.5));
function tSeatTop(ms,x,z,hip,far){let top=null;for(const [dx,dz] of[[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){tRay.set(new THREE.Vector3(x+dx,hip+.24,z+dz),DOWN);tRay.far=far||.68;const h=tRay.intersectObjects(ms,false)[0];if(h&&(top==null||h.point.y>top))top=h.point.y}return top}
/* 서 있는 사람 검사: tools/scene_audit.js 의 '가구에 끼임'·'공중에 떠 있음'과 같은 기준 */
function tStandBad(ms,x,y,z,s){
  for(const h of[.45,.85,1.25]){const cy=y+h*s;if(cy<.12)continue;let n=0;for(let i=0;i<8;i++){const a=i*Math.PI/4;if(tCast(ms,x,cy,z,new THREE.Vector3(Math.cos(a),0,Math.sin(a)),.2*s))n++}if(n>=2)return 1}
  tRay.set(new THREE.Vector3(x,y+1.3*s,z),DOWN);tRay.far=1.0*s;const d=tRay.intersectObjects(ms,false)[0];if(d&&d.point.y>Math.max(.25,y+.25))return 1;
  return 0}
function tLowTop(ms,x,y,z,s,big){tRay.set(new THREE.Vector3(x,y+1.3*s,z),DOWN);tRay.far=1.0*s;const d=tRay.intersectObjects(ms,false)[0];if(!d)return null;const h=d.point.y;
  if(h>y+.2&&h<=y+.65)return h;
  if(big&&h>y+.65&&h<=y+1.3){const q=[[.7,0],[-.7,0],[0,.7],[0,-.7]];for(const [dx,dz] of q){tRay.set(new THREE.Vector3(x+dx,h+.4,z+dz),DOWN);tRay.far=.8;const e=tRay.intersectObjects(ms,false)[0];if(!e||Math.abs(e.point.y-h)>.07)return null}return h}   // 무대·단상처럼 넓고 평평한 높은 면(네 방향 .7m 가 같은 높이)이면 그 위에 선 것으로 본다(카운터·탁자는 좁아서 걸러짐)
  return null}   // 낮은 단·턱 위에 서야 하는데 발이 그 속에 있으면 윗면 높이를 돌려준다
function tStandNudge(ms,others,x,y,z,s){for(const r of[.3,.45,.6,.8,1,1.25,1.5,1.8,2.2,2.7,3.3,4])for(let i=0;i<(r>2.5?24:16);i++){const a=i*Math.PI*2/(r>2.5?24:16)+r,nx=x+Math.cos(a)*r,nz=z+Math.sin(a)*r;if(!others.some(q=>Math.hypot(q.x-nx,q.z-nz)<.55&&Math.abs(q.y-y)<.9)&&!tStandBad(ms,nx,y,nz,s)){
  if(y>.15&&!tCast(ms,nx,y+.25,nz,DOWN,.5))continue;return[nx,nz]}}return null}
function tStool(h){const g=new THREE.Group();box(.5,.09,.5,0x8a6a4a,0,h-.05,0,g);for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])box(.07,Math.max(.05,h-.09),.07,0x5a4030,a*.19,(h-.09)/2,b*.19,g);g.userData.tidy=1;g.userData.sh=h;return g}
function tCush(o,x,y,z){const b=box(.56,.06,.56,0x6a5a4a,x,y,z,o.root,{ns:true});b.userData.tidy=1;b.userData.cu=1;return b}
function tFree(ms,others,x,y,z,s){return !others.some(q=>Math.hypot(q.x-x,q.z-z)<.55&&Math.abs(q.y-y)<.9)&&!tBuried(ms,x,y,z,s)&&!tBuried(ms,x,y,z,s*.93)}
function tNudge(ms,others,x,y,z,s){for(const r of[.35,.55,.75,1,1.3])for(let i=0;i<8;i++){const a=i*Math.PI/4,nx=x+Math.cos(a)*r,nz=z+Math.sin(a)*r;if(tFree(ms,others,nx,y,nz,s))return[nx,nz]}return null}
/* 앉을 자리 가까이(반경 1.4m)에서 의자·벤치 면을 찾는다: 면 높이 .3~.95 이고 몸 양옆(±.2)에도 면이 이어지는 자리 중 가장 가까운 곳 */
function tSeatNear(ms,x,z,lo,hi,mx){let best=null;for(let r=0;r<=(mx||1.4);r+=.1)for(let i=0;i<(r?16:1);i++){const a=i*Math.PI/8,nx=x+Math.cos(a)*r,nz=z+Math.sin(a)*r;tRay.set(new THREE.Vector3(nx,1.15,nz),DOWN);tRay.far=.9;const h=tRay.intersectObjects(ms,false)[0];if(!h)continue;const t=h.point.y;if(t<(lo||.3)||t>(hi||.95))continue;let ok=0;for(const [dx,dz] of[[.2,0],[-.2,0],[0,.2],[0,-.2]]){tRay.set(new THREE.Vector3(nx+dx,t+.3,nz+dz),DOWN);tRay.far=.5;if(tRay.intersectObjects(ms,false)[0])ok++}if(ok>=3){best=[nx,nz,t];return best}}return best}
/* 📦 미리 계산한 정리 결과(world3d/tidy_bake.json → __W3TIDY). 게임에서는 규칙을 돌리지 않고 이 결과만 놓는다.
 * 규칙(tidyScene)은 개발할 때만: window.__TIDY_LIVE=true 로 켠다(tools/scene_audit.js, tools/tidy_bake.js). */
const tSp=a=>a?{x:a.x,y:a.y,z:a.z,yaw:a.yaw,h:a.h}:null;
function tBakeGet(o){const d=typeof __W3TIDY!=='undefined'&&__W3TIDY[o.key];if(!d||d.n!==(o.npcs||[]).length)return null;const L=o.npcs||[];for(let i=0;i<L.length;i++)if(d.p[i]!==L[i].pose)return null;return d}
function tBakeApply(o,d){const cx=o.cx||0,sp=o.spots||{};
  (o.npcs||[]).forEach((n,i)=>{const q=d.v[i];if(!q||n.p.g.userData.ride)return;const g=n.p.g;g.position.set(q[0]+cx,q[1],q[2]);g.rotation.y=q[3];if(q[4])g.scale.setScalar(q[4])});
  const al=sp.sit&&sp.sit===sp.stand;
  if(d.st&&sp.stand)Object.assign(sp.stand,d.st);
  if(d.si&&(d.sn||!al)){if(d.sn||!sp.sit)sp.sit=Object.assign({},sp.sit||{},d.si);else Object.assign(sp.sit,d.si)}
  for(const a of d.a||[]){if(a.k==='s'){const g=tStool(a.h);g.position.set(a.x,a.y,a.z);o.root.add(g)}else tCush(o,a.x,a.y,a.z)}
  o.meshList=tMeshes(o);o.baked=1;o.tidied=1;o.tidyN=o.meshList.length}
/* 🌍 바닥 맞춤: 야외 장면의 바닥이 물건에 비해 너무 크면(허허벌판) 물건·카메라 주변으로 줄인다. 큰 물건이 있으면 줄이지 않는다. */
function fitGround(o){
  try{
    if(!o||!o.root||o.gFit)return;o.gFit=1;
    const root=o.root;root.updateMatrixWorld(true);
    let gm=null;root.traverse(m=>{if(m.isMesh&&m.geometry&&m.geometry.parameters&&m.geometry.type==='BoxGeometry'){const q=m.geometry.parameters;if(q.height===1&&q.width>=44&&q.depth>=34&&(!gm||q.width*q.depth>gm.geometry.parameters.width*gm.geometry.parameters.depth))gm=m}});
    if(!gm)return;
    const q=gm.geometry.parameters,box=new THREE.Box3(),tmp=new THREE.Box3();
    root.traverse(m=>{if(m===gm||!m.isMesh||!m.visible||(m.userData&&m.userData.fx))return;const mt=Array.isArray(m.material)?m.material[0]:m.material;if(mt&&mt.fog===false)return;tmp.setFromObject(m);if(tmp.isEmpty())return;if(tmp.min.y>30)return;box.union(tmp)});
    const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
    const addP=(x,y,z)=>box.expandByPoint(new THREE.Vector3(x,y,z).applyMatrix4(root.matrixWorld));
    const c=o.cam;if(c){if(c.pos)addP(c.pos[0],0,c.pos[2]);if(c.look)addP(c.look[0],0,c.look[2])}
    const sp=o.spots||{};for(const k of['stand','sit'])if(sp[k])addP(sp[k].x,0,sp[k].z);
    if(box.isEmpty())return;
    const lo=box.min.clone().applyMatrix4(inv),hi=box.max.clone().applyMatrix4(inv);
    const x0=Math.min(lo.x,hi.x)-12,x1=Math.max(lo.x,hi.x)+12,z0=Math.min(lo.z,hi.z)-22,z1=Math.max(lo.z,hi.z)+8;
    const nw=Math.max(40,Math.min(q.width,x1-x0)),nd=Math.max(34,Math.min(q.depth,z1-z0));
    if(nw>q.width*.88&&nd>q.depth*.88)return;
    const ncx=Math.max(-q.width/2+nw/2,Math.min(q.width/2-nw/2,(x0+x1)/2)),ncz=Math.max(-q.depth/2+nd/2,Math.min(q.depth/2-nd/2,(z0+z1)/2));
    gm.geometry=geo(nw,1,nd);gm.position.x=ncx;gm.position.z=ncz;
    const mt=gm.material;if(mt&&mt.map){const m2=mt.clone();m2.map=mt.map.clone();m2.map.needsUpdate=true;m2.map.repeat.set(mt.map.repeat.x*nw/q.width,mt.map.repeat.y*nd/q.depth);m2.userData=Object.assign({},mt.userData);gm.material=m2}
  }catch(e){console.warn('fitGround',e)}
}
/* 🧱 물체 속에 파묻힌 선 사람: 무대·시상대(up)는 윗면으로 올리고, 부스·벽·좌석(out)은 뒤쪽부터 가장 가까운 빈 바닥으로 뺀다. tools/scene_audit.js 가 찾은 장면만. */
const SUNK={cr_fanfest:'up',off_cadet_drill:'up',olympic_podium:'up',pol_assembly:'up',pastor_crusade:'up',rap_legend:'up',singer_rooftop_live:'up',hima_summit_flag:'out',
  acro_water_circus:'out',bb_dugout:'out',build_tower_plaza:'out',campus_fair:'out',campus_fest:'out',chef_contest:'out',circus_tent:'out',daycare:'out',farm_tractor:'out',film_horror:'out',fire_chief_hq:'out',magic_bar:'out',nasa_engine_test:'out',nursing_office:'out',off_joint_landing:'out',pastor_cantata:'out',psy_keynote:'out',school_hall:'out',shop_meat:'out',supreme_court:'out'};
function tInside(ms,x,y,z){const mats=new Map();ms.forEach(m=>[].concat(m.material).forEach(t=>{if(t&&!mats.has(t)){mats.set(t,t.side);t.side=THREE.DoubleSide}}));
  const odd=dy=>{tRay.set(new THREE.Vector3(x+.011,y,z+.013),new THREE.Vector3(0,dy,0));tRay.far=60;const c=new Map();tRay.intersectObjects(ms,false).forEach(h=>{const l=c.get(h.object)||new Set();l.add(h.distance.toFixed(3));c.set(h.object,l)});return [...c].filter(([,l])=>l.size%2).map(([m])=>m)};
  const up=odd(1),dn=new Set(odd(-1));mats.forEach((side,t)=>t.side=side);return up.find(m=>dn.has(m))||null}
function tSunk(o){const mode=SUNK[o.key];if(!mode)return;const cx=o.cx||0,bodies=new Set((o.npcs||[]).map(n=>n.p.g));
  const ms=tMeshes(o).filter(m=>{if(m.isInstancedMesh)return false;for(let a=m;a;a=a.parent)if(bodies.has(a))return false;return true});
  const hit=(x,y,z,s)=>{for(const h of[.35,.8,1.25]){const m=tInside(ms,x,y+h*s,z);if(m)return m}return null};
  const who=(o.npcs||[]).filter(n=>!SITP[n.pose]&&!LYING[n.pose]&&!n.p.g.userData.ride).map(n=>({pos:n.p.g.position,yaw:n.p.g.rotation.y,s:n.p.g.scale.x||1,ox:0}));
  const st=o.spots&&o.spots.stand;if(st&&o.key!=='nursing_office')who.push({pos:st,yaw:st.yaw||0,s:1,ox:cx});
  const taken=()=>(o.npcs||[]).map(n=>n.p.g.position).map(q=>({q,x:q.x,y:q.y,z:q.z})).concat(st?[{q:st,x:st.x+cx,y:st.y||0,z:st.z}]:[]);
  for(const w of who){const x=w.pos.x+w.ox,y=w.pos.y||0,z=w.pos.z,m=tInside(ms,x,y+.8*w.s,z)||tInside(ms,x,y+.35*w.s,z);if(!m)continue;   // 검사와 같은 높이만 본다(머리 위 소품 때문에 옮기지 않게)
    if(mode==='up'){const top=new THREE.Box3().setFromObject(m).max.y;if(top-y<=2.5&&!hit(x,top,z,w.s)){w.pos.y=top;continue}}
    const others=taken().filter(t=>t.q!==w.pos);let done=false;
    for(const r of[.4,.6,.8,1,1.3,1.6,2,2.5,3,3.6,4.4,5.2,6.2,7.5]){for(let i=0;i<16&&!done;i++){const a=w.yaw+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/8,nx=x+Math.sin(a)*r,nz=z+Math.cos(a)*r;
        tRay.set(new THREE.Vector3(nx,y+.5,nz),DOWN);tRay.far=1;const g=tRay.intersectObjects(ms,false)[0];if(!g||Math.abs(g.point.y-y)>.3)continue;
        if(others.some(t=>Math.hypot(t.x-nx,t.z-nz)<.55&&Math.abs(t.y-g.point.y)<.9)||hit(nx,g.point.y,nz,w.s)||tStandBad(ms,nx,g.point.y,nz,w.s))continue;
        w.pos.x=nx-w.ox;w.pos.z=nz;w.pos.y=g.point.y;done=true}if(done)break}}}
/* 🪑 의자(chair · schoolChair)는 앉은 사람과 같은 쪽을 보게 돌린다: 등받이가 앞에 오면 다리가 의자에 박힌다 */
function faceChairs(o){
  if(o.chairsFaced)return;const cs=[];o.root.traverse(m=>{if(m.userData.chair)cs.push(m)});if(!cs.length)return;
  const sit=(o.npcs||[]).filter(n=>SITP[n.pose]).map(n=>[n.p.g.position.x,n.p.g.position.z,n.p.g.rotation.y]),st=o.spots&&o.spots.sit;if(st)sit.push([(o.cx||0)+st.x,st.z,st.yaw||0]);
  const v=new THREE.Vector3(),q=new THREE.Quaternion(),e=new THREE.Euler(0,0,0,'YXZ');o.root.updateWorldMatrix(true,true);
  for(const c of cs){c.getWorldPosition(v);const s=sit.find(p=>Math.hypot(p[0]-v.x,p[1]-v.z)<.35);if(!s)continue;e.setFromQuaternion(c.parent.getWorldQuaternion(q));c.rotation.y=s[2]-Math.PI-e.y}
  o.chairsFaced=1}
/* 🪑 장면마다 따로 그린 의자·긴 의자: 앉은 사람 앞으로 튀어나온 방석은 다리 뒤(.13)까지만 남기고, 가는 앞다리는 뒤로 민다. 사람 자리는 건드리지 않는다 */
const NOFIT=new Set('press_room celeb_date negotiation_room vet_group magic_cruise counsel_athlete counsel_astronaut cook_world_contest piano_lounge_gig barista_medal acro_water_circus hair_volunteer bk_timeout decode_room'.split(' '));   // 자동으로 줄이면 배치 검사에 걸리는 장면
function fitSeats(o){
  if(o.seatsFit||NOFIT.has(o.key))return;o.seatsFit=1;
  const st=o.spots&&o.spots.sit,sit=(o.npcs||[]).filter(n=>SITP[n.pose]).map(n=>{const g=n.p.g;return{x:g.position.x,y:g.position.y,z:g.position.z,yaw:g.rotation.y,s:g.scale.x}});
  if(!sit.length)return;
  if(st)sit.push({x:(o.cx||0)+st.x,y:(st.h||.54)-.54,z:st.z,yaw:st.yaw||0,s:1});
  o.root.updateWorldMatrix(true,true);
  const ms=[];o.root.traverse(m=>{if(m.isMesh&&m.geometry&&!m.isInstancedMesh&&!m.userData.fx){const b=new THREE.Box3().setFromObject(m);if(b.max.y-b.min.y<=.56&&b.max.y<6)ms.push({m,b})}});
  const dir=p=>{const sx=Math.sin(p.yaw),cz=Math.cos(p.yaw);return Math.abs(sx)>.97?['x',Math.sign(sx),'z']:Math.abs(cz)>.97?['z',Math.sign(cz),'x']:null};
  const wp=new THREE.Vector3(),q=new THREE.Quaternion(),ax=new THREE.Vector3();
  const slide=(m,a,d)=>{m.getWorldPosition(wp);wp[a]+=d;m.position.copy(m.parent.worldToLocal(wp));m.updateMatrix();m.updateMatrixWorld(true)};
  const done=new Set();
  /* 비스듬히 앉는 자리(둥글게 놓은 의자): 네모 걸상을 앉은 방향으로 돌리고 다리 뒤로 줄인다 */
  for(const p of sit){if(dir(p))continue;const hip=p.y+.7*p.s;
    for(const{m,b}of ms){const sx=b.max.x-b.min.x,sz=b.max.z-b.min.z,g=m.geometry.parameters;
      if(done.has(m)||!g||!g.depth||b.max.y<hip-.24||b.max.y>hip+.08||sx<.3||sz<.3||sx>1.7||sz>1.7||Math.hypot((b.min.x+b.max.x)/2-p.x,(b.min.z+b.max.z)/2-p.z)>.15)continue;
      m.parent.getWorldQuaternion(q);m.quaternion.copy(q.invert()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),p.yaw));
      m.scale.set(m.scale.x*Math.min(1,.7*p.s/(g.width*m.scale.x)),m.scale.y,m.scale.z*Math.min(1,.5*p.s/(g.depth*m.scale.z)));
      m.getWorldPosition(wp);wp.x=p.x-Math.sin(p.yaw)*.12*p.s;wp.z=p.z-Math.cos(p.yaw)*.12*p.s;m.position.copy(m.parent.worldToLocal(wp));m.updateMatrix();m.updateMatrixWorld(true);done.add(m)}}
  for(const p of sit){const D=dir(p);if(!D)continue;const[a,sg,w]=D,hip=p.y+.7*p.s,keep=.13*p.s;
    for(const e of ms){const{m,b}=e;if(done.has(m))continue;
      const top=b.max.y,len=b.max[a]-b.min[a],wid=b.max[w]-b.min[w];
      if(top<hip-.24||top>hip+.08||len<.3||len>1.65||wid<.4||wid>24)continue;
      if(p[w]<b.min[w]-.05||p[w]>b.max[w]+.05||p[a]<b.min[a]-.05||p[a]>b.max[a]+.05)continue;
      const front=sg>0?b.max[a]-p[a]:p[a]-b.min[a],cut=front-keep;if(cut<.03)continue;if(len-cut<.25){if(len<=1){slide(m,a,-sg*cut);done.add(m)}continue}   // 긴 의자 뒤 끝에 걸터앉은 자리는 통째로 뒤로 민다
      m.getWorldQuaternion(q);ax.set(a==='x'?1:0,0,a==='z'?1:0).applyQuaternion(q.invert());
      const i=Math.abs(ax.x)>.9?'x':Math.abs(ax.z)>.9?'z':Math.abs(ax.y)>.9?'y':null;if(!i)continue;
      m.scale[i]*=(len-cut)/len;slide(m,a,-sg*cut/2);done.add(m);
      for(const l of ms){const c=l.b;if(done.has(l.m)||c.max.x-c.min.x>.17||c.max.z-c.min.z>.17||c.max.y>top+.02)continue;
        const lx=(c.min[a]+c.max[a])/2,lw=(c.min[w]+c.max[w])/2;if(lw<b.min[w]-.05||lw>b.max[w]+.05||lx<b.min[a]-.05||lx>b.max[a]+.05)continue;
        const f=(lx-p[a])*sg;if(f>.1*p.s){slide(l.m,a,-sg*(f-.09*p.s));done.add(l.m)}}
    }
  }
}
window.__seatFix=o=>{faceChairs(o);fitSeats(o)};
function tidyScene(o){
  if(o&&o.root&&!o.vx)faceChairs(o);
  if(!o||!o.root||o.vx||o.noTidy||!o.npcs&&!o.spots)return;
  if(!window.__TIDY_LIVE){if(o.baked)return;const d=tBakeGet(o);if(d){tBakeApply(o,d);return}}   // 게임: 저장된 결과를 놓고 끝. 저장본이 없거나 장면이 달라졌으면 예전처럼 직접 계산한다
  const nm=tMeshes(o).length;if(o.tidied&&o.tidyN===nm)return;   // 소품이 나중에 더 붙으면(메시 수가 달라지면) 다시 정리한다
  /* 한 번 훑어서는 덜 끝나는 장면이 있다(앉은 사람 가장자리 맞춤 등): 결과가 그대로일 때까지 되풀이한다 */
  const sig=()=>JSON.stringify([(o.npcs||[]).map(n=>{const g=n.p.g;return[g.position.x.toFixed(2),g.position.y.toFixed(2),g.position.z.toFixed(2),g.rotation.y.toFixed(2)]}),tSp(o.spots&&o.spots.sit),tSp(o.spots&&o.spots.stand),o.root.children.length]);
  for(let i=0,last='';i<5;i++){tidyPass(o);const now=sig();if(now===last)break;last=now}
  try{tSunk(o)}catch(e){console.warn('파묻힘 정리',e)}
  o.tidied=1;o.tidyN=tMeshes(o).length}
function tidyPass(o){
  if(!o.t0)o.t0={v:(o.npcs||[]).map(n=>[n.p.g.position.x,n.p.g.position.y,n.p.g.position.z,n.p.g.rotation.y,n.p.g.scale.x]),sit:o.spots&&o.spots.sit,stand:o.spots&&o.spots.stand};   // 저장용: 정리 전 모습
  if(o.key&&/^(ms_world_assembly|worldcup_trophy|theater_stage|bar_plaza|magic_theater|magic_cruise|nursing_office|som_harvest|design_finale|acro_firemarket)$/.test(o.key))o.stageUp=1;   // 사람이 무대·단상(1m 안팎) 속에 서 있던 장면: 넓고 평평한 높은 면 위로 올린다
  if(o.key&&/^(ocean_|nasa_neutral|film_space|space_|sf_jump|moon_|polar_icebreaker)/.test(o.key))o.float=1;
  try{const ms=tMeshes(o),placed=[],sp=o.spots||{},cx=o.cx||0;
    if(sp.stand){const st=sp.stand;let y=st.y||0;if(!o.float&&y>.15&&!tCast(ms,cx+st.x,y+.25,st.z,DOWN,.5)){tRay.set(new THREE.Vector3(cx+st.x,y+.25,st.z),DOWN);tRay.far=1.2;const g3=tRay.intersectObjects(ms,false)[0];st.y=y=g3?Math.max(0,g3.point.y):0}   // 발 밑에 아무것도 없이 떠 있으면 바닥으로 내린다
    {const lt=o.float?null:tLowTop(ms,cx+st.x,y,st.z,1,o.stageUp);if(lt!=null)st.y=y=lt}
    if(tBuried(ms,cx+st.x,y,st.z,1)||tStandBad(ms,cx+st.x,y,st.z,1)){const q=tStandNudge(ms,[],cx+st.x,y,st.z,1)||(tBuried(ms,cx+st.x,y,st.z,1)?tNudge(ms,[],cx+st.x,y,st.z,1):null);if(q){st.x=q[0]-cx;st.z=q[1]}}placed.push({x:cx+st.x,y,z:st.z})}
    if(sp.sit){let st=sp.sit;
      if(tSeatTop(ms,cx+st.x,st.z,st.h||(st.y||0)+.54)==null){   // 주인공이 앉을 면이 없는 자리에 앉게 돼 있으면: 가까운 의자 면(높이 .4~.62)으로, 없으면 빈 바닥에 스툴을 놓고 거기로 옮긴다. 서는 자리는 건드리지 않게 새 자리 객체를 만든다
        const bs=st.y||0,hp=st.h||bs+.54;let ns=null;const q=tSeatNear(ms,cx+st.x,st.z,.4,.62);
        if(q)ns=Object.assign({},st,{x:q[0]-cx,z:q[1],h:q[2]});
        else{for(const r of[.9,1.2,1.6,2])if(!ns)for(let i=0;i<12;i++){const a=i*Math.PI/6,nx=cx+st.x+Math.cos(a)*r,nz=st.z+Math.sin(a)*r;if(!tStandBad(ms,nx,bs,nz,1)&&!tBuried(ms,nx,bs,nz,1)){ns=Object.assign({},st,{x:nx-cx,z:nz,h:hp});const tl=tStool(Math.max(.2,hp-bs));tl.position.set(nx-cx,bs,nz);tl.userData.tidy=1;o.root.add(tl);break}}}
        if(ns){sp.sit=st=ns}}
      {const yw=st.yaw||0,fx=Math.sin(yw),fz=Math.cos(yw),sx=fz,sz=-fx,hp=st.h||(st.y||0)+.54,X=cx+st.x;   // 주인공이 의자·스툴 가장자리에 걸쳐 앉게 돼 있으면 면 위 가까운 자리로(안 되면 방석을 깔아) 맞춘다
        const edge=(x,z)=>{for(const sg of[-1,1]){tRay.set(new THREE.Vector3(x+sx*.2*sg,hp+.3,z+sz*.2*sg),DOWN);tRay.far=.5;if(!tRay.intersectObjects(ms,false)[0])return true}return false};
        if(st!==sp.stand&&tSeatTop(ms,X,st.z,hp)!=null&&edge(X,st.z)){let done=false;for(const r of[.06,.12,.2,.3,.4,.5])if(!done)for(let i=0;i<16;i++){const a2=i*Math.PI/8,nx=X+Math.cos(a2)*r,nz=st.z+Math.sin(a2)*r,t=tSeatTop(ms,nx,nz,hp);if(t!=null&&Math.abs(t-hp)<=.13&&!edge(nx,nz)&&!tCast(ms,nx,hp+.32,nz,new THREE.Vector3(fx,0,fz),.22)){st.x=nx-cx;st.z=nz;done=true;break}}
          if(!done){const tt=tSeatTop(ms,X,st.z,hp);if(tt!=null)tCush(o,st.x,tt-.025,st.z)}}}
      if(st!==sp.stand&&!tSeat(ms,cx+st.x,st.z,.54)&&tBuried(ms,cx+st.x,0,st.z,.95)){const q=tNudge(ms,[],cx+st.x,0,st.z,.95);if(q){st.x=q[0]-cx;st.z=q[1]}}placed.push({x:cx+st.x,y:0,z:st.z})}
    for(const n of o.npcs||[]){const g=n.p.g,s=g.scale.x||1,pos=g.position;if(g.userData.ride||LYING[n.pose]||(pos.x===cx&&pos.z===0))continue;   // 가운데(0,0)는 장면이 매 순간 옮기는 사람
      if(SITP[n.pose]){if(s<1&&Math.abs(pos.y+.16)<.005)pos.y=.54-.7*s;   // 아이: 몸 크기에 맞춰 앉는 높이를 다시
        {let top=tSeatTop(ms,pos.x,pos.z,pos.y+.7*s);if(top==null){const t2=tSeatTop(ms,pos.x,pos.z,pos.y+.7*s,1.3);if(t2!=null&&t2>.15&&pos.y+.7*s-t2<=1)top=t2}
        if(top==null){const h0=pos.y+.7*s;let tu=null;for(const [dx,dz] of[[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){tRay.set(new THREE.Vector3(pos.x+dx,h0+.6,pos.z+dz),DOWN);tRay.far=.62;const hh=tRay.intersectObjects(ms,false)[0];if(hh&&hh.point.y>h0+.04&&hh.point.y<=h0+.45&&(tu==null||hh.point.y>tu))tu=hh.point.y}if(tu!=null)top=tu}   // 앉은 자리가 의자 면보다 45cm 안쪽으로 낮게 적힌 장면(벤치 속에 파묻힘): 위쪽에서 내려 훑어 면을 찾는다   // 계단 관람석처럼 발 높이로 적은 자리는 1m 아래 면까지 찾아 앉힌다
        if(top!=null){const d=Math.abs(pos.y+.7*s-top);if(d>.04&&(o.snapSit||d<=1))pos.y=top-.7*s}}   // 의자 위에 뜨지 않게 앉는 면에 붙인다(snapSit 이 없는 장면도 앉는 면이 40cm 안에 있으면 붙인다: 어린 사람 몸 크기를 어른으로 통일하며 손으로 적은 앉은 높이가 어긋난 장면용)
        {const yw0=g.rotation.y,fx0=Math.sin(yw0),fz0=Math.cos(yw0),hb=pos.y+.7*s+.36;let back=false,wr=null;   // 등받이가 옆·앞에 있고 뒤에는 없으면 등받이 쪽을 등지도록 몸을 돌린다
          for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=Math.cos(a),dz=Math.sin(a);tRay.set(new THREE.Vector3(pos.x,hb,pos.z),new THREE.Vector3(dx,0,dz));tRay.far=.58;const h=tRay.intersectObjects(ms,false)[0];if(!h)continue;const dt=dx*fx0+dz*fz0;if(dt<-.7)back=true;else if(dt>-.3&&dt<.5&&(!wr||h.distance<wr.d))wr={d:h.distance,dx,dz}}
          if(wr&&!back&&o.key!=='aircraft_cabin')g.rotation.y=Math.atan2(-wr.dx,-wr.dz)}
        {const yw=g.rotation.y,fx=Math.sin(yw),fz=Math.cos(yw),hy=pos.y+.7*s+.32*s;const F=new THREE.Vector3(fx,0,fz);   // 탁자·등받이에 몸이 붙으면(앞 .22m 안) 의자 면이 남는 만큼 뒤로 물러 앉힌다
          if(tCast(ms,pos.x,hy,pos.z,F,.22)){for(const bk of[.04,.08,.12]){const nx=pos.x-fx*bk,nz=pos.z-fz*bk;if(!tCast(ms,nx,hy,nz,F,.22)&&tSeatTop(ms,nx,nz,pos.y+.7*s)!=null&&tSeatTop(ms,nx-fx*.15,nz-fz*.15,pos.y+.7*s)!=null){pos.x=nx;pos.z=nz;break}}}}
        if(!o.float){const yw=g.rotation.y,fx=Math.sin(yw),fz=Math.cos(yw),sx=fz,sz=-fx,hp=pos.y+.7*s;   // 의자·벤치 가장자리에 걸쳐 앉았으면(양옆 .2m 중 한쪽에 앉는 면이 없으면) 면 위 가까운 자리로 자리만 옮긴다(자세는 그대로)
          const edge=(x,z)=>{for(const sg of[-1,1])for(const d of[-.005,.005]){tRay.set(new THREE.Vector3(x+sx*.2*sg+fx*d,hp+.3,z+sz*.2*sg+fz*d),DOWN);tRay.far=.5;if(!tRay.intersectObjects(ms,false)[0])return true}return false};   // 앞뒤 끝선에 딱 걸친 자리도 걸침
          const okAt=(x,z)=>{if(edge(x,z))return false;const t=tSeatTop(ms,x,z,hp);return t!=null&&Math.abs(t-hp)<=.13&&!tCast(ms,x,hp+.32*s,z,new THREE.Vector3(fx,0,fz),.22)};
          if(edge(pos.x,pos.z)){let done=false;for(const r of[.06,.12,.2,.3,.4,.5,.65,.8])if(!done)for(let i=0;i<16;i++){const a2=i*Math.PI/8,nx=pos.x+Math.cos(a2)*r,nz=pos.z+Math.sin(a2)*r;if(okAt(nx,nz)&&!placed.some(w=>Math.hypot(w.x-nx,w.z-nz)<.5)){pos.x=nx;pos.z=nz;done=true;break}}
            if(!done){const tt=tSeatTop(ms,pos.x,pos.z,hp);if(tt!=null&&Math.abs(tt-hp)<=.13)tCush(o,pos.x-cx,tt-.025,pos.z)}}}   // 가까이에 넓은 면이 없으면(좁은 스툴) 그 위에 방석을 깔아 앉는 면을 넓힌다

        if(!o.float&&tSeatTop(ms,pos.x,pos.z,pos.y+.7*s)==null){const q=tSeatNear(ms,pos.x,pos.z,0,0,.5);if(q&&!placed.some(w=>Math.hypot(w.x-q[0],w.z-q[1])<.8)){pos.x=q[0];pos.z=q[1];pos.y=q[2]-.7*s}}   // 앉을 면이 없으면 가까운 의자 면으로 옮긴다(없을 때만 아래에서 스툴을 더한다)
        const hip=pos.y+.7*s;if(hip>.35&&!tSeat(ms,pos.x,pos.z,hip)){
          if(placed.some(q=>Math.hypot(q.x-pos.x,q.z-pos.z)<.55)||tBuried(ms,pos.x,0,pos.z,s)){const q=tNudge(ms,placed,pos.x,0,pos.z,s);if(q){pos.x=q[0];pos.z=q[1]}}
          const st=tStool(hip-.01);st.position.set(pos.x-cx,0,pos.z);o.root.add(st)}}
      else{
        if(pos.y>.15&&!tCast(ms,pos.x,pos.y+.25,pos.z,DOWN,.5)){tRay.set(new THREE.Vector3(pos.x,pos.y+.25,pos.z),DOWN);tRay.far=4;const g2=tRay.intersectObjects(ms,false)[0];if(g2&&g2.point.y>=-.1)pos.y=Math.max(0,g2.point.y)}   // 공중에 떠 있으면 발 밑 바닥·무대 면으로 내린다(아래에 아무것도 없으면 일부러 뜬 장면이라 그대로)
        {const lt=o.float?null:tLowTop(ms,pos.x,pos.y,pos.z,s,o.stageUp);if(lt!=null)pos.y=lt}
        if(!tFree(ms,placed,pos.x,pos.y,pos.z,s)||tStandBad(ms,pos.x,pos.y,pos.z,s)){const q=tStandNudge(ms,placed,pos.x,pos.y,pos.z,s)||tNudge(ms,placed,pos.x,pos.y,pos.z,s);if(q){pos.x=q[0];pos.z=q[1]}}}
      placed.push({x:pos.x,y:SITP[n.pose]?0:pos.y,z:pos.z})}
    o.meshList=tMeshes(o);
  }catch(e){console.warn('겹침 정리 오류',e)}
}
/* 변형 장면(EVV)에 덧붙인 사람: 원래 장면의 사람·가구·새 소품과 겹치지 않게 옆으로 */
function tidyKit(o){
  if(!o||!o.vx||!o.npcs||!o.npcs.length||o.npcs.tidied)return;o.npcs.tidied=1;
  try{const b=o.base,cx=b.cx||0,ms=tMeshes(b).concat(tMeshes(o)),placed=[];
    if(!o.empty)for(const n of b.npcs||[]){const q=n.p.g.position;placed.push({x:q.x,y:SITP[n.pose]?0:q.y,z:q.z})}
    const sp=b.spots&&(b.spots.stand||b.spots.sit);if(sp)placed.push({x:cx+sp.x,y:sp.y||0,z:sp.z});
    for(const n of o.npcs){const g=n.p.g,s=g.scale.x||1,q=g.position;if(LYING[n.pose])continue;
      if(!SITP[n.pose]&&!tFree(ms,placed,q.x,q.y,q.z,s)){const r=tNudge(ms,placed,q.x,q.y,q.z,s);if(r){q.x=r[0];q.z=r[1]}}
      placed.push({x:q.x,y:SITP[n.pose]?0:q.y,z:q.z})}
  }catch(e){console.warn('겹침 정리 오류(변형)',e)}
}
/* 주인공이 앉는 자리에 의자가 없으면 걸상 하나를 받쳐 준다 */
let meStool=null;
window.__tidyDump=o=>{if(!o||!o.t0)return null;const L=o.npcs||[],sp=o.spots||{};
  if(L.some(n=>{const q=n.p.g.position;return !n.p.g.userData.ride&&!(Math.abs(q.x-(o.cx||0))<150&&Math.abs(q.y)<80&&Math.abs(q.z)<150)}))return null;   // 장면 밖으로 튄 좌표는 저장하지 않는다(게임에서 사람이 사라진다)
  return {n:L.length,p:L.map(n=>n.pose),v:L.map((n,i)=>{const g=n.p.g,r=x=>Math.round(x*1e6)/1e6,t=o.t0.v[i];if(g.userData.ride||t&&Math.abs(t[0]-g.position.x)+Math.abs(t[1]-g.position.y)+Math.abs(t[2]-g.position.z)+Math.abs(t[3]-g.rotation.y)+Math.abs(t[4]-g.scale.x)<.002)return null;return[r(g.position.x-(o.cx||0)),r(g.position.y),r(g.position.z),r(g.rotation.y),g.scale.x!==1?r(g.scale.x):0]}),
    st:tSp(sp.stand),si:tSp(sp.sit),sn:sp.sit&&sp.sit!==o.t0.sit?1:0,
    a:o.root.children.filter(c=>c.userData&&c.userData.tidy).map(c=>c.userData.cu?{k:'c',x:c.position.x,y:c.position.y,z:c.position.z}:{k:'s',h:c.userData.sh,x:c.position.x,y:c.position.y,z:c.position.z})}};
function meSeat(o){
  if(meStool){scene.remove(meStool);meStool=null}
  if(!o||!me||!SITP[S.pose]||!o.meshList)return;const m=me.g.position,hip=m.y+.7*me.g.scale.x;
  if(hip>.35&&!tSeat(o.meshList,m.x,m.z,hip)){meStool=tStool(hip-.01);meStool.position.set(m.x,0,m.z);scene.add(meStool)}
}
/* 🪑 아무도 안 앉는 덧댄 의자는 숨긴다: 서 있는 사람 옆에 빈 의자가 덩그러니 남지 않게 */
function hideIdleStools(o){
  if(!o||!o.root)return;const b=o.vx&&o.base?o.base:o,who=(b.npcs||[]).concat(o!==b?o.npcs||[]:[]).filter(n=>SITP[n.pose]);   // 지나가는 사람은 세지 않는다
  for(const c of b.root.children){if(!c.userData.tidy||c.userData.cu)continue;const x=c.position.x+(b.cx||0),z=c.position.z;   // 덧댄 의자는 장면 안 좌표, 사람은 전체 좌표
    c.visible=who.some(n=>Math.hypot(n.p.g.position.x-x,n.p.g.position.z-z)<.6)||!!(me&&SITP[S.pose]&&Math.hypot(me.g.position.x-x,me.g.position.z-z)<.6)}
}
function place(){
  const o=sceneObj(),pose=S.pose;
  if(o&&o.preacher)o.preacher.g.visible=(pose!=='preach');
  if(o&&o.vow){const mine=pose==='wave';o.groom.g.visible=!(mine&&S.male);o.bride.g.visible=!(mine&&!S.male)}   // 예식장: 내 결혼식이면 내 자리의 신랑/신부는 주인공
  if(S.scene==='village'){const q=loopPos(S.walkD);placePerson(me,q.x,0,q.z,q.yaw);return}
  const sp=o.spots,cx=o.cx;
  if((pose==='walk'||pose==='run')&&o.path){const q=pathPos(o.path,S.walkD);placePerson(me,cx+q.x,0,q.z,q.yaw);return}
  if(pose==='sleep'&&sp.bed){placePerson(me,cx+sp.bed.x,sp.bed.y+.2,sp.bed.z+.95*me.g.scale.x,0,true);return}
  if(pose==='swim'&&o.swimPath){const q=pathPos(o.swimPath,S.walkD);placePerson(me,cx+q.x,o.swimY||.62,q.z,q.yaw,'prone');return}
  if(pose==='swim'&&sp.swim){placePerson(me,cx+sp.swim.x,sp.swim.y,sp.swim.z,Math.PI/2,'prone');return}
  if((pose==='study'||pose==='game'||pose==='sit'||pose==='cheers'||pose==='read')&&sp.sit){placePerson(me,cx+sp.sit.x,sp.sit.h?sp.sit.h-P_HIP*me.g.scale.x:sitY(me),sp.sit.z,sp.sit.yaw);return}
  const st=(pose==='wave'&&o.vow)?(S.male?o.vow.m:o.vow.f):(pose==='kick'&&sp.kick)?sp.kick:(pose==='preach'&&sp.pulpit)?sp.pulpit:sp.stand;
  placePerson(me,cx+st.x,st.y||0,st.z,st.yaw);
}
/* 마우스 왼쪽 버튼으로 끌면 화면이 돌고, 휠로 넓게/가까이 본다. 더블클릭하면 원래대로 */
const view={yaw:0,pitch:0,dist:1};
const viewHome={yaw:0,pitch:0,dist:1};   // 장면이 바뀔 때·더블클릭할 때 돌아가는 기본 시점(넓게 보기 버튼이 바꾼다)
const resetView=()=>Object.assign(view,viewHome);
function applyView(){
  const off=camGoal.pos.clone().sub(camGoal.look),len=off.length()||1;
  const yaw=Math.atan2(off.x,off.z)+view.yaw,pitch=clamp(Math.asin(clamp(off.y/len,-1,1))+view.pitch,.03,1.52),r=len*view.dist;
  off.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(r);
  camGoal.pos.copy(camGoal.look).add(off);
}
(function(){
  const el=renderer.domElement;el.style.touchAction='none';el.style.cursor='grab';
  let drag=null;const pts=new Map();let pinch0=0;
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});drag={x:e.clientX,y:e.clientY};el.style.cursor='grabbing';if(pts.size===2){const [a,b]=[...pts.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
  el.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){view.dist=clamp(view.dist*pinch0/d,.3,5)}pinch0=d;return}
    if(!drag)return;view.yaw-=(e.clientX-drag.x)*.006;view.pitch+=(e.clientY-drag.y)*.0045;const lim=S.scene==='village'?Math.PI:2.7;view.yaw=S.scene==='village'?((view.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI:clamp(view.yaw,-lim,lim);view.pitch=clamp(view.pitch,-1.1,1.1);drag={x:e.clientX,y:e.clientY};
  });
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=0;if(!pts.size){drag=null;el.style.cursor='grab'}else{const p=[...pts.values()][0];drag={x:p.x,y:p.y}}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();view.dist=clamp(view.dist*(e.deltaY>0?1.1:.9),.3,5)},{passive:false});
  el.addEventListener('dblclick',resetView);
  window.__resetView=resetView;
})();
/* 🎥 카메라 구도 프리셋: 장면마다 구도를 다르게 잡는다.
 * 주인공 위치·방향을 기준으로 후보 구도를 만들고, 가려짐(벽·가구)과 거리를 점수로 매겨 가장 좋은 것을 고른다.
 * 장면 이름으로 정한 '선호 구도'에 가산점을 줘서 장면마다 구도가 달라진다. 장면 파일에서 cam.preset 으로 고정하거나 cam.keep 으로 끌 수 있다. */
const CAMP={cache:{},ray:new THREE.Raycaster()};CAMP.ray.layers.enableAll();   // 합쳐 그리려고 층 1로 옮긴 벽·소품도 가림 판정에 넣는다
/* 카메라를 손으로 고정한 장면: 자동 구도가 잘 안 맞는 곳. pos·look 은 장면 안쪽 좌표(가운데 기준), keep 만 있으면 장면을 만든 사람이 잡은 원래 카메라를 쓴다 */
const CAM_FIX={
  law_chief_party:{pos:[5.5,6,1.5],look:[-.5,3.4,-9],keep:1},
  /* 주인공을 앉힌 뒤 등받이에 가리거나 뒷줄에 묻히던 곳: 앞 옆에서 가까이 */
  chairman:{pos:[4.6,3.4,1.8],look:[0,1.1,-2.4],keep:1},drink_pocha:{pos:[5.6,3.3,-.4],look:[1.6,1.1,-4.2],keep:1},tea_room:{pos:[3.6,2.8,4.8],look:[0,.9,.9],keep:1},art_auction:{pos:[3.4,2.6,-.6],look:[.9,1.1,1.8],keep:1},
  /* 자동 구도가 가구·벽에 가리거나 주인공을 놓치던 곳: 장면마다 고정 구도 */
  work_lab:{pos:[4.6,4.7,9.2],look:[0,1.1,2.6],keep:1},warehouse:{pos:[3.6,7.3,8.1],look:[0,1.1,.1],keep:1},covid_news:{pos:[4.9,3,3.6],look:[-.7,1.6,-.2],keep:1},
  champagne_caves:{pos:[6.2,4.6,6.9],look:[0,1.3,.1],keep:1},ev47_2:{pos:[6.7,3.8,6.6],look:[0,1.3,.2],keep:1},ev41_2:{pos:[5,2.7,8.9],look:[-1,1.4,3.4],keep:1},
  blooddrive:{pos:[5.7,4.1,5.1],look:[.2,1.1,.1],keep:1},ill_chest:{pos:[2.4,3.8,5.6],look:[-.8,1.1,.6],keep:1},
  pharmacy:{keep:1},magic_workshop:{keep:1},pharma_company:{keep:1},monk_bell:{keep:1},rs_profile_room:{keep:1},ryokan_room:{keep:1},design_vrui:{keep:1},cult_vault:{keep:1},
  som_nose:{keep:1},fd_sticker:{keep:1},neon_stream_room:{keep:1},acro_skywalk:{keep:1},rep_seagull:{keep:1},acc_nation:{keep:1},orb_fake_clinic:{keep:1},
  aircraft_cabin:{pos:[-5.4,2.4,1.9],look:[2.6,1.2,-.2],keep:1},
  jet_escape:{pos:[-4,4.7,-5.8],look:[0,3,7.2],keep:1},
  crew_kid_cry:{pos:[2.4,2.9,3.4],look:[1,.8,-3.1],keep:1},crew_emergency:{pos:[2.4,2.9,3.4],look:[1,.8,-3.1],keep:1},
  nurse_pinning:{pos:[-2.6,3.2,-.5],look:[0,2.3,-6],keep:1},singer_beachfest:{pos:[-2.6,4,-13.5],look:[0,2.8,-2],keep:1},
  bb_dugout:{pos:[1.8,2,.7],look:[.3,1.2,5.7],keep:1},diplo_treaty:{keep:1},police:{keep:1},ice_cave:{keep:1},sport_gym:{pos:[5,4.6,9.5],look:[-2,1.3,0],keep:1},vineyard:{pos:[2,3.6,14],look:[-2,2,-6],keep:1},interview_room:{keep:1},aurora_field:{keep:1},er_ward:{keep:1},wine_auction:{keep:1},restaurant:{keep:1},jet_cockpit:{keep:1},armyfield:{pos:[9,6,15],look:[0,1,0],keep:1},pilot_briefing_class:{pos:[5.6,4.2,7.6],look:[-1.6,1.4,-2.2],keep:1},creator_first_room:{keep:1},overseas_clinic_tent:{keep:1},relief_airlift_apron:{keep:1},road:{pos:[3.5,3.4,6.5],look:[-.8,1.1,.8],keep:1},mall:{pos:[6,4.6,10],look:[-.6,1.2,3],keep:1},sf_jump:{keep:1},build_bridge:{pos:[5,4.6,8.5],look:[1,1.2,1.8],keep:1},art_mural:{pos:[5,3,3],look:[-1,1.6,-4.6],keep:1},mc_warfield:{pos:[-1,5.4,6.5],look:[-5.4,3.4,-2],keep:1},magic_vanish:{pos:[-2.2,4,3],look:[0,2.8,13],keep:1},bk_buzzer_beater:{pos:[6.5,3.4,17.5],look:[.8,1.5,9.5],keep:1},corridor:{keep:1},lobby:{keep:1},banquet_hall:{keep:1},school:{keep:1},date_picnic:{keep:1},clinic:{keep:1},rap_battle:{keep:1},cult_camp:{keep:1},home_goshiwon:{keep:1},home_newly:{keep:1},nursery:{keep:1},daycare:{keep:1},spy_night:{keep:1},dance_studio:{keep:1},ocean_lab:{keep:1},tarmac:{keep:1},locker_room:{keep:1},justice_plaza:{keep:1},iceberg_bay:{keep:1},orchestra_rehearsal:{keep:1},cave_tomb:{keep:1},pageant_dressing:{keep:1},hima_gear_check:{keep:1},rap_mv_garage:{keep:1},mil_general:{keep:1},acc_award:{keep:1},fin_forum:{keep:1},hair_worldcup:{keep:1},rep_cat_tree:{keep:1},gamer_retire:{keep:1},bar_plaza:{keep:1},farm_contract_hall:{keep:1},rap_underpass:{pos:[4,3,.8],look:[-1.2,1.3,-1.6],keep:1},singer_radio:{keep:1},rs_parking_cash:{keep:1},mf_yacht:{keep:1},vp_booth:{keep:1},fd_angel:{keep:1},delivery_run:{pos:[-10.8,2.4,3.2],look:[-.8,1.2,1],keep:1},mc_heli:{pos:[-9.2,2.4,5.6],look:[-.8,1.2,-.3],keep:1},polar_garage:{pos:[3.8,2,4],look:[0,1.1,1.1],keep:1},news_election_center:{pos:[3.4,2.8,9.1],look:[.9,1.6,-2.9],keep:1},
  /* 걷는 주인공을 따라가다 천막·기둥 뒤로 들어가던 곳 */
  sportsday:{pos:[6,11,23],look:[0,.5,-2],keep:1},sport_run:{keep:1},cathedral:{keep:1},build_megadome:{keep:1},nasa_engine_test:{keep:1},rap_legend:{keep:1},spec_tanker:{keep:1},cr_blanket_fort:{keep:1},rs_script_meeting:{keep:1},courthouse_steps:{keep:1},training_tower_yard:{keep:1},ice_core_camp:{keep:1},glacier_crossing:{keep:1},cult_lasttrain:{keep:1},farm_vast:{pos:[-7,8,14],look:[0,.6,-2],keep:1},stakeout:{keep:1},herb_garden:{pos:[1,7.5,13],look:[0,.8,-2],keep:1},factory_line:{keep:1},intro_stage:{keep:1},ocean_sub:{keep:1},volunteer:{pos:[5,7.4,11.5],look:[0,1.1,-1.4],keep:1},home_party:{pos:[5,7,12],look:[0,1,-1],keep:1},sf_yugyuk:{pos:[-9,5,13],look:[-3,1.4,0],keep:1},chef_tv:{pos:[2.5,5,11.5],look:[0,1.5,-3],keep:1},funeral:{pos:[1.5,6.6,11.5],look:[0,1.2,-2.4],keep:1},photobooth:{keep:1},off_carrier:{pos:[13.5,4.6,11],look:[7,.8,-1],keep:1},film_awards:{keep:1},magic_theater:{pos:[9,10,11],look:[1,2.6,-6],keep:1},model_studio:{keep:1},
  /* 큰 홀에서 주인공이 콩알만 하던 곳: 주인공 뒤쪽 위에서 무대를 본다 */
  arch_colossus:{pos:[5,4.6,7.6],look:[.7,2.4,-.5],keep:1},gamer_worlds:{pos:[3.1,4.2,10.5],look:[.7,2.3,-.5],keep:1},fr_tunnel_inferno:{pos:[7.2,6,49.9],look:[4.2,2,22.4],keep:1},hanm_congress:{pos:[0,7.2,5.6],look:[0,3.3,-6],keep:1},vetn_elephant:{pos:[-2.1,4.2,10.5],look:[-.5,2,-.1],keep:1},phm_research:{pos:[0,4.2,13.2],look:[0,2.3,1.7],keep:1},phm_factory:{pos:[4.6,4.6,11],look:[1,2,2.7],keep:1},dnt_nobel:{pos:[0,7.4,6],look:[0,3.5,-5.7],keep:1},orb_vip_auction:{pos:[-3.4,5.6,3],look:[-2.4,3.2,-5.7],keep:1},orb_endless_floor:{pos:[3.9,11.4,-3.3],look:[-.3,6.9,-9.2],keep:1},rs_celeb_throne:{pos:[-6.2,6.9,5.2],look:[-8,3.8,-3],keep:1},rs_world_hq:{pos:[3.9,11.4,-3.9],look:[-.3,7.2,-9.6],keep:1},vp_gala:{pos:[0,5.8,2.6],look:[0,3.1,-5.7],keep:1},tr_emperor:{pos:[.8,7.8,3.6],look:[0,4.4,-5],keep:1},
  /* 주인공이 관중·기체·세트에 가려지던 곳 */
  jet_flight_training:{pos:[3,1.8,8],look:[0,2.8,-3],keep:1},jet_dogfight_kill:{pos:[3,1.8,8],look:[0,2.8,-3],keep:1},jet_base_strike:{pos:[3,1.8,8],look:[0,2.8,-3],keep:1},crowning_ceremony:{pos:[6.6,3.4,3.9],look:[.8,2,.8],keep:1},magic_tv:{pos:[4.5,2.8,-3.1],look:[.6,1.4,.7],keep:1},film_awards:{pos:[-.8,1.6,7],look:[.8,1.5,.6],keep:1},tightrope_stage:{pos:[4.7,2.4,-2.2],look:[.8,1.8,1],keep:1},president_news:{pos:[2,1.6,7.2],look:[.8,1.6,.6],keep:1},gamer_tryout:{pos:[-3.4,2,-4],look:[-2.5,1.3,.8],keep:1},dev_ai_dc:{pos:[-2.7,1.6,6.8],look:[-.1,1.9,.4],keep:1},build_seabridge:{pos:[11.7,1.6,3.6],look:[5.1,3,.8],keep:1},cult_pyramid:{pos:[5.5,4,2.6],look:[-.4,4.6,.8],keep:1},idol_no1_trophy:{pos:[1,4.8,18],look:[0,2,7],keep:1},
  /* 작은 방이 허공에 멀리 떠 보이거나 장식이 화면을 막던 곳: hero = 주인공 기준 카메라 자리(뒤 세 값은 시선을 옮길 만큼) */
  aircraft_galley:{keep:1,hero:[3.4,2.8,4.4]},boardcafe:{keep:1,hero:[3.4,2.8,4.4]},calm_room:{keep:1,hero:[3.4,2.8,4.4]},familymeal:{keep:1,hero:[3.4,2.8,4.4]},ill_checkup:{keep:1,hero:[3.4,2.8,4.4]},ill_pox:{keep:1,hero:[3.4,2.8,4.4]},school_suspend:{keep:1,hero:[3.4,2.8,4.4]},tarot:{keep:1,hero:[3.4,2.8,4.4]},work_fire:{keep:1,hero:[3.4,2.8,4.4]},work_record:{keep:1,hero:[3.4,2.8,4.4]},wr_keyboard:{keep:1,hero:[3.4,2.8,4.4]},
  wr_ambush:{keep:1,hero:[-3,2.8,4.6]},polar_chief_party:{keep:1,hero:[3.4,3,4.6]},design_expo:{keep:1,hero:[2.6,3,4]},crew_hq_party:{keep:1,hero:[4,3.2,3.2]},cinema:{keep:1,hero:[3.2,2.8,-3]},
  
  
  
  
  
  
  
  
  
  counsel_sandplay:{keep:1,hero:[3.4,2.8,4.4]},
  ar_rock_rubbing:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  en_shake_table:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  en_turbine_hall:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  oc_coral_nursery:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  oc_tidepool:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  pl_campaign_truck:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  pl_debate_stage:{keep:1,hero:[2,3,4.8,-.4,.5,-3.2]},
  pl_liberation_day:{keep:1,hero:[2,3.6,4.8,-.4,.5,-3.2]},
  idol_dome:{keep:1,hero:[1.8,2,5,0,.6,-3]},
  shop_meat:{keep:1,hero:[2.6,3,4.4,-.5,.2,-1]},
};
const CAM_FAMS=['shoulder','diag','low','side'];   // 위에서 내려다보는 구도는 뺐다: 눈높이나 아래에서 올려보는 쪽이 더 보기 좋다
function camHash(k){let h=0;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return h}
function camSolids(o){
  const roots=[o.root];if(o.vx&&o.base&&o.base.root)roots.push(o.base.root);const ms=[];
  const walk=n=>{if(!n.visible||n.userData.person||n.userData.fx||(n.userData.carried))return;if(n.isMesh){const m=n.material;if(m&&m.transparent&&m.opacity<.6)return;ms.push(n)}for(const c of n.children)walk(c)};
  roots.forEach(r=>{r.updateMatrixWorld(true);walk(r)});return ms;
}
function camCandidates(o,m,yaw,sit){
  const f=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)),r=new THREE.Vector3(-f.z,0,f.x),V=(...a)=>new THREE.Vector3(...a);
  const P=(a,b,y,c)=>m.clone().addScaledVector(f,a).addScaledVector(r,b).add(V(0,y,0)),L=(a,y)=>m.clone().addScaledVector(f,a).add(V(0,y,0));
  const k=sit?-.35:0,out=[];
  for(const sg of[1,-1]){
    out.push({fam:'shoulder',name:'어깨너머'+(sg>0?'R':'L'),pos:P(-4.6,1*sg,3.5+k),look:L(6,1.1+k)});
    out.push({fam:'shoulder',name:'어깨너머넓게'+(sg>0?'R':'L'),pos:P(-3.4,3.8*sg,2.5+k),look:L(7,1+k)});
    out.push({fam:'shoulder',name:'어깨너머높이'+(sg>0?'R':'L'),pos:P(-4.8,1.6*sg,4.1+k),look:L(6,.9+k)});
    out.push({fam:'diag',name:'대각선'+(sg>0?'R':'L'),pos:P(6.6,4.6*sg,3.8+k),look:L(.8,1.4+k)});
    out.push({fam:'low',name:'올려보기'+(sg>0?'R':'L'),pos:P(-5,1.3*sg,1.1+k),look:L(5,2.6+k)});
    out.push({fam:'side',name:'옆모습'+(sg>0?'R':'L'),pos:P(-.6,9*sg,2.8+k),look:L(2.6,1.2+k)});
  }
  return out;
}
function camPick(o){
  /* 큰 행사장·경기장(가로 40 이상): 주인공만 따라가면 무대가 안 보여 벽·빈 바닥만 남는다. 장면을 만든 사람이 잡은 넓은 구도를 쓰고 움직임만 얹는다 */
  if(o.root&&o.root.userData.room&&o.root.userData.room.W>=34){const h=camHash(S.scene);return {fam:'orig',name:'행사장',info:[],mv:['push','truck','crane','pull'][h%4],pos:new THREE.Vector3(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]),look:new THREE.Vector3(o.cx+o.cam.look[0],o.cam.look[1],o.cam.look[2]),r:new THREE.Vector3(1,0,0),ms:null,chest:null}}
  const m=me.g.position.clone(),yaw=me.g.rotation.y,sit=!!SITP[S.pose];
  const ms=camSolids(o),R=CAMP.ray;
  const chest=m.clone();chest.y+=(sit?.95:1.35)*(me.g.scale.y||1);
  const hits=(from,to,n)=>{const d=to.clone().sub(from),len=d.length();d.normalize();R.set(from,d);R.near=.05;R.far=len;const h=R.intersectObjects(ms,false);for(const x of h){let zs=x.object.userData.__sz;if(zs==null){const bz=new THREE.Box3().setFromObject(x.object).getSize(new THREE.Vector3());zs=x.object.userData.__sz=Math.min(bz.x,bz.y,bz.z)>.12?Math.max(bz.x,bz.y,bz.z):0}if(zs>.35)return x.distance}return null};
  const key=S.scene,pf=o.cam&&o.cam.preset,pref=CAM_FAMS[camHash(key)%CAM_FAMS.length];
  /* 장면 읽기: 주인공 앞에 사람이 몇 명 있는지·가장 가까운 사람·앉았는지·높은 자리인지·장면 크기를 보고 어울리는 구도와 움직임을 정한다 */
  const fw=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)),ppl=[];
  [o,o.base].forEach(x=>x&&x.npcs&&x.npcs.forEach(n=>{if(n&&n.p&&n.p.g&&n.p.g.visible)ppl.push(n.p.g.position)}));
  let ahead=0,near=99;ppl.forEach(q=>{const d=q.clone().sub(m);d.y=0;const L=d.length();if(L<.3||L>15)return;d.normalize();if(d.dot(fw)>.45){ahead++;near=Math.min(near,L)}});
  const elev=m.y>.45,dBase=new THREE.Vector3(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]).distanceTo(chest),big=!!o.big||dBase>17,crowd=ahead>=4,two=!crowd&&near<4.6&&ahead>=1;
  const want=elev&&crowd?{shoulder:1.6,low:1.1}:elev?{low:1.7,shoulder:.5}:crowd?{shoulder:1.7,low:.6}:two?{side:1.5,diag:.9}:sit?{shoulder:1.1,diag:.8,side:.6}:big?{low:1.2,diag:.7}:{};
  if(!Object.keys(want).length)want[pref]=1.1;
  const mvH=CAM_MOVES[(camHash(key+'m')>>>3)%CAM_MOVES.length];
  const mv=crowd?(big||elev?'pull':['pull','arc'][camHash(key)%2]):elev?'push':two?'truck':big?'crane':sit?['push','truck'][camHash(key)%2]:mvH;
  const tgt=Math.max(6.5,Math.min(10.5,dBase*.5));
  const tc=CAMP.cam||(CAMP.cam=new THREE.PerspectiveCamera(camera.fov,camera.aspect,.1,500));tc.fov=camera.fov;tc.aspect=camera.aspect;tc.updateProjectionMatrix();
  const seen=(pos,look)=>{tc.position.copy(pos);tc.lookAt(look);tc.updateMatrixWorld(true);let n=0;for(const q of ppl){const v=q.clone();v.y+=1.2;if(v.distanceTo(pos)>18)continue;const nd=v.project(tc);if(nd.z<1&&Math.abs(nd.x)<.88&&Math.abs(nd.y)<.88)n++}const hd=chest.clone().project(tc),hh=chest.clone();hh.y+=.4;const h2=hh.project(tc),f2=chest.clone();f2.y-=1.25;const f3=f2.project(tc);return {n,big:Math.abs(h2.y-f3.y)/2,hero:hd.z<1&&Math.abs(hd.x)<.7&&Math.abs(hd.y)<.7&&h2.y<.88&&f3.y>-.88}};
  const base={fam:'orig',name:'원래',pos:new THREE.Vector3(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]),look:new THREE.Vector3(o.cx+o.cam.look[0],o.cam.look[1],o.cam.look[2])};
  const cands=[base].concat(camCandidates(o,m,yaw,sit));let best=null,origRes=null;const info=[];
  const fo=pf?cands.filter(c=>c.fam===pf):null;
  (fo&&fo.length?fo:cands).forEach(c=>{
    /* 가림: 주인공 가슴에서 카메라까지 막히면 막힌 곳 앞으로 당긴다. 너무 가까워지면 탈락 */
    const dir=c.pos.clone().sub(chest),len=dir.length();dir.normalize();const h=hits(chest,c.pos);let pos=c.pos.clone(),ok=true,pulled=0;
    if(h!=null){const nl=h-.45;if(nl<3&&c.fam!=='orig')ok=false;pulled=len-nl;pos=chest.clone().addScaledVector(dir,Math.max(nl,1.2))}
    /* 시선 막힘: 카메라에서 주인공 머리·가슴·발이 보이는지 */
    let blk=0;if(ok)for(const dy of[1.75,1.2,.35]){const t=m.clone();t.y+=dy*(me.g.scale.y||1)*(sit&&dy<1?.8:1);const hh=hits(pos,t);if(hh!=null&&hh<pos.distanceTo(t)-.35)blk++}
    const dist=pos.distanceTo(chest);
    let sc=-blk*3.2-Math.abs(dist-tgt)*.2-pulled*.12+(ok?0:-99);
    if(c.fam==='diag'&&!want.diag)sc-=.7;if(c.fam==='low')sc+=.45;{const up=pos.y-chest.y;if(up>3.2)sc-=(up-3.2)*.7}sc+=(want[c.fam]||0);if(c.fam==='orig')sc+=.5;
    /* 방은 뒷벽(-z)·왼쪽 벽(-x)만 있다: 뚫린 쪽(+x·+z)을 바라보면 허공이 나오므로 크게 깎는다 */
    if(o.root&&o.root.userData.room){const vx=c.look.x-pos.x,vz=c.look.z-pos.z,vl=Math.hypot(vx,vz)||1;sc-=6*Math.max(0,vx/vl-.42)+6*Math.max(0,vz/vl-.42)}
    let hv=true;{const v=seen(pos,c.look);hv=v.hero;sc+=Math.min(6,v.n)*.3;if(v.big>.55)sc-=(v.big-.55)*8;if(!v.hero)sc-=3}
    info.push([c.name,+sc.toFixed(2),blk,+dist.toFixed(1)]);
    const cur={sc,mv,ms,chest,blk,hv,fam:c.fam,name:c.name,pos,look:c.look.clone(),r:new THREE.Vector3(-Math.cos(yaw),0,Math.sin(yaw))};if(c.fam==='orig')origRes=cur;if(!best||sc>best.sc)best=cur;
  });
  /* 어느 후보도 주인공을 제대로 보여 주지 못하면(모두 가려지거나 가장자리로 밀림) 장면을 만든 사람이 잡은 원래 카메라를 그대로 쓴다 */
  if(best.fam!=='orig'&&origRes&&(best.blk>=2||!best.hv)){best=Object.assign({},origRes,{mv:'none',name:'원래(대체)'});}
  best.info=info;return best;
}
/* 🎬 카메라 움직임: 장면이 열릴 때 구도마다 다르게 움직인다 (다가가기·물러나기·옆으로 훑기·내려오기·살짝 돌기).
 * 움직임은 장면 이름으로 정해지고, 시간이 지나면 가만히 멈춰 게임을 방해하지 않는다. */
const CAM_MOVES=['push','pull','truck','crane','arc'];
function camMove(pc,key,now){
  if(CAMP.scene!==key){CAMP.scene=key;CAMP.enter=now}
  if(pc.mv==='none'){window.__camMove='none';return {pos:pc.pos.clone(),look:pc.look.clone(),name:pc.name}}
  const u=(now-CAMP.enter)/1000,A=camMoveAt(pc,u),B=camMoveAt(pc,1e6);
  if(!pc.ms||!pc.chest)return A;
  /* 움직이는 동안 주인공이 가려지거나 화면 밖으로 밀리면 움직임을 줄여(끝 자리에 가깝게) 주인공을 항상 보이게 한다 */
  const R=CAMP.ray,tc=CAMP.cam,pts=[pc.chest.clone().add(new THREE.Vector3(0,.4,0)),pc.chest.clone(),pc.chest.clone().add(new THREE.Vector3(0,-1.25,0))];
  const okAt=(pos,look)=>{let blk=0;for(const q of pts){const d=q.clone().sub(pos),len=d.length();d.normalize();R.set(pos,d);R.near=.05;R.far=len;const h=R.intersectObjects(pc.ms,false);for(const x of h){if(x.distance>len-.35)break;let zs=x.object.userData.__sz;if(zs==null){const bz=new THREE.Box3().setFromObject(x.object).getSize(new THREE.Vector3());zs=x.object.userData.__sz=Math.min(bz.x,bz.y,bz.z)>.12?Math.max(bz.x,bz.y,bz.z):0}if(zs>.7){blk++;break}}}
    tc.position.copy(pos);tc.lookAt(look);tc.updateMatrixWorld(true);const hd=pts[0].clone().project(tc),ft=pts[2].clone().project(tc);
    return blk<2&&hd.z<1&&Math.abs(hd.x)<.8&&hd.y<.88&&ft.y>-.88&&(hd.y-ft.y)/2<.8};
  for(const mix of[1,.65,.35,0]){const pos=B.pos.clone().lerp(A.pos,mix),look=B.look.clone().lerp(A.look,mix);if(okAt(pos,look))return {pos,look,name:A.name}}
  return B;
}
function camMoveAt(pc,u){
  const key=S.scene,mv=pc.mv||CAM_MOVES[(camHash(key+'m')>>>3)%CAM_MOVES.length],V=THREE.Vector3;
  const ease=t=>{t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)};
  const pos=pc.pos.clone(),look=pc.look.clone(),off=pos.clone().sub(look),r=pc.r||new V(1,0,0);
  window.__camMove=mv;
  if(mv==='push'){const ps=Math.max(1,Math.min(1.75,11.5/(off.length()||1)));off.multiplyScalar(ps-(ps-1)*ease(u/5))}                       // 멀리서 주인공 쪽으로 다가온다
  else if(mv==='pull'){off.multiplyScalar(.8+.2*ease(u/5.5));off.y+=.5*ease(u/5.5)}   // 가까이서 천천히 물러나 장면을 펼친다
  else if(mv==='truck'){const k=Math.sin(u*.32)*1.9*Math.min(1,u/1.5+.4);pos.addScaledVector(r,k);look.addScaledVector(r,k*.45)}   // 옆으로 천천히 훑는다
  else if(mv==='crane'){off.y+=1.8*(1-ease(u/4.6))}                               // 위에서 눈높이로 내려온다
  else if(mv==='arc'){const a=(1-ease(u/6))*-.4+Math.sin(u*.25)*.05,c=Math.cos(a),sn=Math.sin(a),x=off.x*c+off.z*sn,z=-off.x*sn+off.z*c;off.x=x;off.z=z}   // 주인공 둘레를 살짝 돈다
  const fin=mv==='truck'?pos:look.clone().add(off);
  /* 움직이는 동안에도 벽·가구를 뚫지 않게: 주인공 가슴에서 카메라까지 막히면 앞으로 당긴다 */
  if(pc.ms&&pc.chest){const d=fin.clone().sub(pc.chest),len=d.length();d.normalize();CAMP.ray.set(pc.chest,d);CAMP.ray.near=.05;CAMP.ray.far=len;const h=CAMP.ray.intersectObjects(pc.ms,false);if(h.length&&h[0].distance-.45<len)fin.copy(pc.chest).addScaledVector(d,Math.max(1.6,h[0].distance-.45))}
  /* 주인공이 화면 가운데쯤 오도록: 바라보는 점이 너무 앞쪽이라 주인공이 가장자리로 밀리면 주인공 쪽으로 끌어온다 */
  if(pc.chest){const tc=CAMP.cam||(CAMP.cam=new THREE.PerspectiveCamera(camera.fov,camera.aspect,.1,500));tc.fov=camera.fov;tc.aspect=camera.aspect;tc.updateProjectionMatrix();
    for(let i=0;i<7;i++){tc.position.copy(fin);tc.lookAt(look);tc.updateMatrixWorld(true);const hd=pc.chest.clone();hd.y+=.35;const nd=hd.project(tc);
      if(nd.z<1&&Math.abs(nd.x)<.3&&nd.y<.5&&nd.y>-.45)break;look.lerp(pc.chest,.4)}}
  return {pos:fin,look,name:pc.name};
}
function camPreset(o){
  if(!me||(o.cam&&o.cam.keep)||!o.cam)return null;
  const m=me.g.position,key=S.scene+'|'+m.x.toFixed(1)+'|'+m.z.toFixed(1)+'|'+me.g.rotation.y.toFixed(2)+'|'+S.pose;
  const now=performance.now();let c=CAMP.cache[key];
  /* 장면이 막 열렸을 때는 소품·군중이 늦게 놓이므로 몇 번 다시 고른다 */
  if(!c||(now-c.t0<4200&&now-c.t>800)){const nc=camPick(o);nc.t=now;nc.t0=c?c.t0:now;c=CAMP.cache[key]=nc}
  CAMP.last=c;window.__camInfo={scene:S.scene,pick:c.name,info:c.info,mv:c.mv};return window.__noCamMove?c:camMove(c,S.scene,now);
}
const camNow={pos:new THREE.Vector3(0,20,34),look:new THREE.Vector3(0,1,0)},camGoal={pos:new THREE.Vector3(0,20,34),look:new THREE.Vector3(0,1,0)};
function aimCamera(snap){
  const o=sceneObj();CAMP.last=null;
  if(S.scene==='village'){
    const q=me.g.position,dl=Math.hypot(q.x,q.z)||1,ux=-q.x/dl,uz=-q.z/dl;   // 길 안쪽(공원 쪽)에서 바깥을 보며 따라간다: 건물에 가려지지 않는다
    if(S.city){camGoal.pos.set(q.x+ux*18,6.8,q.z+uz*18);camGoal.look.set(q.x,7.4,q.z)}else{camGoal.pos.set(q.x+ux*14,8.6,q.z+uz*14);camGoal.look.set(q.x,3.4,q.z)}
  }else{
    const pl=new THREE.Vector3(o.cx+o.cam.look[0],o.cam.look[1],o.cam.look[2]),pp=new THREE.Vector3(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]);
    if(o.fix){smCamera(o)}
    else if(hevCamera()){}
    else if(S.pose==='study'||S.pose==='game'||S.pose==='sleep'||(S.pose==='sit'&&ACTP[S.act]&&ACTP[S.act].mode==='desk'&&S.scene.startsWith('home'))){   // 하는 일에 가까이: 캐릭터 쪽으로 다가간다
      const m=me.g.position,look=new THREE.Vector3(m.x,S.pose==='sleep'?m.y+.3:1.2,m.z-(S.pose==='sleep'?1:0)).lerp(pl,.15);
      camGoal.look.copy(look);camGoal.pos.copy(look).add(S.pose==='sleep'?new THREE.Vector3(5.2,5.6,4.2):(o.cam.near?new THREE.Vector3(o.cam.near[0],o.cam.near[1],o.cam.near[2]):new THREE.Vector3(6.4,3.9,3.0)).multiplyScalar((ACTP[S.act]&&ACTP[S.act].mode==='desk'&&S.scene.startsWith('home'))?.74:1));   // 오른쪽 옆에서 본다: 앉은 자세와 손동작이 잘 보인다
    }else if(o.follow&&S.scene.startsWith('travel_')){const m=me.g.position;camGoal.look.set(m.x-2,3.2,m.z-10);camGoal.pos.set(m.x+o.follow[0],o.follow[1],m.z+o.follow[2])}
    else{const fx=CAM_FIX[S.scene]||(o.vx?CAM_FIX[o.baseKey]:null);if(fx&&!o.__fx){o.cam=Object.assign({},o.cam,fx);o.__fx=1}const pc=(window.__noCamPreset?null:camPreset(o));if(pc){pp.copy(pc.pos);pl.copy(pc.look)}if(o.cam.hero&&me){const q=me.g.position,h=o.cam.hero;pl.set(q.x+(h[3]||0),q.y+1+(h[4]||0),q.z+(h[5]||0));pp.set(q.x+h[0],q.y+h[1],q.z+h[2])}camGoal.pos.copy(pp);camGoal.look.copy(pl);
      /* 📏 크기 맞추기: 장면마다 카메라 거리가 달라 캐릭터가 콩알만 해지는 곳이 있었다. 너무 멀면 주인공을 중심으로 당긴다
       * (주인공의 화면 위치는 그대로, 크기만 커진다). 방은 11, 넓은 야외·경기장은 16 이 가장 먼 거리. */
      /* 화면에서의 크기 = 카메라 거리 × 기본 확대값(화면이 넓으면 1.2). '넓게 보기'(2 이상)를 켰을 때와 전체를 보여 주는 장면(o.wide)은 당기지 않는다 */
      if(me&&viewHome.dist<2&&!o.wide){const c=new THREE.Vector3().copy(me.g.position);c.y+=1.2;const d=pp.distanceTo(c),far=(o.big?19:13)/viewHome.dist;
        if(d>far&&d<80){const f=far/d;camGoal.pos.sub(c).multiplyScalar(f).add(c);camGoal.look.sub(c).multiplyScalar(f).add(c)}}}
  }
  if(window.__titleOrbit){const _n=performance.now(),_d=Math.min(.05,(_n-(window.__orbT||_n))/1000);window.__orbT=_n;view.yaw+=_d*.09;view.dist=1.15}else window.__orbT=0   // 타이틀 화면: 마을이 천천히 돈다
  const p0=camGoal.pos.clone();window.__pulled=null;
  applyView();
  /* 🧱 손으로 잡은 카메라(keep)도 물러나다 벽·기둥을 넘으면 그 앞에서 멈춘다. 물러난 구간만 검사해서 원래 자리는 그대로 둔다 */
  if(S.scene!=='village'&&!CAMP.last&&viewHome.dist<2){const d=camGoal.pos.clone().sub(p0),len=d.length();if(len>.3){d.normalize();const o=sceneObj(),now=performance.now();
    if(!o.__sol||now-o.__solT>1000){o.__sol=camSolids(o);o.__solT=now}
    const R=CAMP.ray;R.set(p0,d);R.near=.05;R.far=len+.4;
    for(const x of R.intersectObjects(o.__sol,false)){let zs=x.object.userData.__sz;if(zs==null){const b=new THREE.Box3().setFromObject(x.object).getSize(new THREE.Vector3());zs=x.object.userData.__sz=Math.min(b.x,b.y,b.z)>.12?Math.max(b.x,b.y,b.z):0}
      if(zs>.35){const k=Math.max(x.distance-.45,0);if(k<len){camGoal.pos.copy(p0).addScaledVector(d,k);window.__pulled=+(len-k).toFixed(1)}break}}}}
  /* 🧱 넓은 화면은 고른 구도보다 1.38배 물러난다(view.dist): 그러다 벽 뒤로 나가면 벽 앞에서 멈춘다 */
  {const L=CAMP.last;if(L&&L.ms&&viewHome.dist<2){const d=camGoal.pos.clone().sub(L.chest),len=d.length();d.normalize();const R=CAMP.ray;R.set(L.chest,d);R.near=.05;R.far=len;
    for(const x of R.intersectObjects(L.ms,false)){let zs=x.object.userData.__sz;if(zs==null){const b=new THREE.Box3().setFromObject(x.object).getSize(new THREE.Vector3());zs=x.object.userData.__sz=Math.min(b.x,b.y,b.z)>.12?Math.max(b.x,b.y,b.z):0}
      if(zs>.35){camGoal.pos.copy(L.chest).addScaledVector(d,Math.max(x.distance-.45,2.5));break}}}}
  /* 💇 미용실 선택창: 아래 절반을 창이 가리므로 주인공 얼굴을 앞에서 가까이, 화면 위쪽에 잡는다 */
  if(window.__headCam&&me&&S.scene==='beauty_salon'){const q=me.g.position,a=me.g.rotation.y-1.35;camGoal.look.set(q.x,q.y+1.75,q.z);camGoal.pos.set(q.x+Math.sin(a)*4.3,q.y+3.35,q.z+Math.cos(a)*4.3)}
  if(snap){camNow.pos.copy(camGoal.pos);camNow.look.copy(camGoal.look)}
}
const PLACE_N=new Proxy({village:'마을',home:'집',school:'학교',pcbang:'PC방',office:'회사',campus:'대학교',barracks:'생활관',armyfield:'연병장',sport_gym:'헬스장',sport_soccer:'축구장',sport_baseball:'야구장',sport_basketball:'농구장',sport_swim:'수영장',sport_run:'강변 트랙',travel_kr:'한옥마을',travel_jp:'일본',travel_cn:'중국',travel_eu:'유럽',travel_eg:'이집트',travel_us:'미국',travel_ru:'러시아',travel_br:'브라질',travel_au:'호주'},{get:(t,k)=>t[k]||k});
function caption(){if(hooks.onChange)hooks.onChange(S)}
function refresh(snap){
  showScene();applySeason();{const o=S.scene==='village'?null:sceneObj();if(o){dressScene(o.root,o);if(o.vx&&o.base)dressScene(o.base.root,o.base)}else if(S.scene==='village')dressScene(S.city?city:village);if(o&&!o.follow){tidyScene(o.vx?o.base:o);fitSeats(o.vx?o.base:o);fitGround(o.vx?o.base:o)}tidyKit(o);place();meSeat(o);hideIdleStools(o)}applyExpr();aimCamera(snap);caption();
}


/* ---- 장면 전환 (건너뛰기: 어두워졌다가 밝아진다) ---- */
let ACTIVE=true,busy=false,pendingT=null,identKey='',wasActive=false;
let LIVE=null;   // 움직이는 표지(08-live-cover.js)가 켜져 있으면 그 상태
const fadeEl=document.createElement('div');
fadeEl.style.cssText='position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .22s ease;z-index:3';
HOST.appendChild(fadeEl);
async function transitionTo(sc,pose,label,instant){
  if(busy){pendingT={sc,pose,label};return}
  busy=true;
  if(!instant){fadeEl.style.opacity='1';await sleep(220)}
  try{
    if(sc!=='home'&&sc!=='village'&&!SCENES[sc]&&typeof w3dFlushAll==='function'&&document.readyState!=='loading')w3dFlushAll();   // ⚡ 아직 만들지 않은 장면이면 지금 다 만든다(아래 w3dFlushAll)
    if(sc!=='home'&&sc!=='village'&&!SCENES[sc]){if(document.readyState!=='loading')console.warn('3D 장면 없음:',sc);sc='village'}   // 장면을 만들다 오류가 났어도 화면이 멈추지 않게 마을로
    S.scene=sc;S.pose=pose;S.label=label||S.label;resetView();
    S.walkD=sc==='village'?8:0;
    refresh(true);
  }catch(e){console.warn('3D 장면 전환 오류',sc,e)}
  if(!instant){await sleep(60);fadeEl.style.opacity='0';await sleep(220)}
  busy=false;
  if(pendingT){const p=pendingT;pendingT=null;if(p.sc!==S.scene||p.pose!==S.pose)transitionTo(p.sc,p.pose,p.label)}
}
const perform=c=>transitionTo(c.scene,c.pose,c.label);
const isBusy=()=>busy;
const SUIT_M={top:0xffffff,jacket:0x3a3f52,bottom:0x2d3148,shoe:0x2a2a2a,tie:0x7a1f2b,skirt:false,ribbon:null,cap:null};
const SUIT_F={top:0xf6f6f6,jacket:0x3a3f52,bottom:0x3a3f52,shoe:0x2a2a2a,skirt:true,tie:null,ribbon:null,cap:null};
const DIVEOUT={top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:0xf4c02a};
const SPACESUIT={top:0xf4f4f6,bottom:0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xcfcfd4,cap:null,helmet:true,pack:true};
const WEDDRESS={top:0xffffff,jacket:0xffffff,bottom:0xffffff,skirt:true,tie:null,ribbon:null,shoe:0xf0f0f0},WEDSUIT={top:0xffffff,jacket:0x1a1a22,bottom:0x1a1a22,tie:0xffffff,skirt:false,ribbon:null,shoe:0x15151c};   // 내 결혼식 예복
const outfitOf=t=>t.outfitKey==='wedding'?(t.male?WEDSUIT:WEDDRESS):(t.outfitKey&&t.outfitKey.slice(0,2)==='j:'&&typeof outfitByKey==='function')?outfitByKey(t.outfitKey.slice(2),t.male):(t.outfitKey&&t.outfitKey.slice(0,2)==='c:'&&typeof costumeOutfit==='function')?costumeOutfit(t.outfitKey.slice(2),t.male):t.outfitKey==='casual'&&typeof outfitByKey==='function'?outfitByKey('casual',t.male):t.outfitKey==='astro'?SPACESUIT:t.outfitKey==='astro_in'?{...SPACESUIT,helmet:false}:t.outfitKey==='dive'?DIVEOUT:t.outfitKey==='fire'?FIREGEAR:t.outfitKey==='police'?POLICEU:t.outfitKey==='swim'?swimOut(t.male):t.outfitKey==='mourn'?(t.male?MOURN_M:MOURN_F):t.outfitKey==='army'?FATIGUE:t.outfitKey==='suit'?(t.male?SUIT_M:SUIT_F):t.outfitKey==='pastor'?ROBE_DARK:t.outfitKey==='monk'?ROBE_MONK:t.outfitKey==='cult'?ROBE_WHITE:t.outfitKey==='prisoner'?PRISONER_OUT:null;
/* 게임이 매 프레임 알려 주는 "지금 보여 줄 모습". t=null 이면 3D를 쉰다. */
function sync(t){
  if(LIVE&&!(t&&t._cover)){HOST.style.opacity='1';return true}   // 표지가 켜진 동안에는 게임의 요청을 받지 않는다
  S.act=t?t.act||'':'';
  if(!t){ACTIVE=false;wasActive=false;HOST.style.opacity='0';HOST.style.pointerEvents='none';return false}
  const first=!wasActive;ACTIVE=true;wasActive=true;HOST.style.opacity='1';HOST.style.pointerEvents='auto';
  let dirty=false;const idk=[t.male,t.age,t.outfitKey||'',t.look?JSON.stringify(t.look):'',t.city||0].join('|');
  if(idk!==identKey){identKey=idk;S.city=t.city||0;S.male=t.male;S.age=t.age;S.look=t.look||null;S.outfit=outfitOf(t);rebuildMe();rebuildNpcs();dirty=true}
  const bk=(t.buddy||'')+'|'+(t.kids||0)+'|'+t.male+'|'+(t.mate?t.mate.name:'')+'|'+(t.kidsInfo||[]).map(k=>(k.male?'m':'f')+Math.min(10,k.age)).join(',');if(bk!==bkey){bkey=bk;rebuildBuddies(t)}
  const pk=t.pet?t.pet.type+':'+(t.pet.color||0):'';if(pk!==petKey){petKey=pk;rebuildPet(t)}
  S.petSick=!!(t.pet&&t.pet.sick);
  if((t.mood||'')!==S.mood){S.mood=t.mood||'';dirty=true}
  if((t.tod||0)!==(S.tod||0)){S.tod=t.tod||0;dirty=true}
  if(t.wealth!==S.wealth||t.season!==S.season){S.wealth=t.wealth;S.season=t.season;dirty=true}
  if(dirty||first)refresh(true);
  /* 같은 장면에서 동작만 바뀌면 어두워지지 않고 그 자리에서 동작만 바꾼다(카메라도 그대로) */
  if(t.scene===S.scene&&t.pose!==S.pose&&!busy&&!first){S.pose=t.pose;S.label=t.label||S.label;try{refresh(true)}catch(e){}}
  else if(t.scene!==S.scene||t.pose!==S.pose)transitionTo(t.scene,t.pose,t.label,first);
  else if(t.label&&t.label!==S.label){S.label=t.label}
  applyExpr();   // 같은 장면에서 하는 일만 바뀌어도 표정이 따라간다
  applyFamily(t);
  return true;
}

/* ---- 반복 ---- */
let T=0,last=performance.now();
/* ⚡ 그리는 횟수 조절: 마을을 걷거나 달리는 등 화면 전체가 움직일 때만 1초 60장, 나머지는 1초 30장.
 *    움직임은 시간 기준이라 30장이어도 사람·카메라·소품은 계속 살아 움직인다(멈춘 화면은 없다). */
const FPS_CALM=30;let lastDraw=0;
/* ⚡ 약한 기기 자동 화질: 1초 30장을 못 맞추면(평균 45ms 넘게 걸리면) 해상도를 한 단계씩 낮춘다 */
const QSTEPS=[Math.min(window.devicePixelRatio||1,1.75),1.25,1,.8];let qStep=0,qT0=performance.now(),qN=0,qSum=0;
function qualityWatch(gap,now){
  if(now-qT0<12000||gap>250)return;   // 처음 12초(로딩)와 탭 전환 같은 긴 멈춤은 빼고 잰다
  qN++;qSum+=gap;if(qN<90)return;const avg=qSum/qN;qN=0;qSum=0;
  if(avg>45&&qStep<QSTEPS.length-1){qStep++;const r=Math.min(QSTEPS[qStep],QSTEPS[0]);renderer.setPixelRatio(r);const v=new THREE.Vector2();renderer.getSize(v);renderer.setSize(v.x,v.y,false);console.info('[w3d] 화질 한 단계 낮춤 → 해상도 배율',r,'(평균',Math.round(avg),'ms)')}
  else if(avg>45&&GRADE_ON){GRADE_ON=0;console.info('[w3d] 느려서 색보정을 끔 (평균',Math.round(avg),'ms)')}   // 해상도를 끝까지 낮춰도 느릴 때만 색보정을 끈다
}
/* 🌱 떠다니는 먼지·빛 알갱이: 방 안이든 밖이든 공기가 살아 있는 느낌 (카메라가 보는 곳 주변에만, 아주 옅게) */
const DUST_N=70,dustGeo=new THREE.BufferGeometry(),dustPos=new Float32Array(DUST_N*3),dustSeed=[];
for(let i=0;i<DUST_N;i++){dustSeed.push([Math.random()*12-6,Math.random()*5,Math.random()*12-6,Math.random()*6.28,.15+Math.random()*.25])}
dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xfff4d8,size:.07,transparent:true,opacity:.45,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
function dustTick(T){const c=camNow.look,on=S.scene!=='village';dust.visible=on;if(!on)return;
  for(let i=0;i<DUST_N;i++){const s=dustSeed[i],y=((s[1]+T*s[4])%5+5)%5;dustPos[i*3]=c.x+s[0]+Math.sin(T*.3+s[3])*.6;dustPos[i*3+1]=c.y-1+y;dustPos[i*3+2]=c.z+s[2]+Math.cos(T*.25+s[3])*.6}
  dustGeo.attributes.position.needsUpdate=true}
/* ⚡ 안 움직이는 소품 합치기: 같은 재질끼리 한 덩어리로 그려 그리기 호출을 줄인다.
 *  원본은 지우지 않고 카메라가 안 보는 층(1)으로 옮겨 두고, 매 프레임 살펴서 움직이거나 숨거나 색 재질이 바뀌면 원래대로 되돌린다. */
const BATCH=new WeakMap();
/* 소품·사람 합치기가 함께 쓰는 것: 합쳐도 되는 조각인지, 기록, 바뀌었는지, 원래대로 되돌리기 */
function bSimple(m){
  if(!m.isMesh||m.isSkinnedMesh||m.isInstancedMesh||m.userData.batch||m.layers.mask!==1||m.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender)return false;
  const t=m.material,g=m.geometry,at=g&&g.attributes;
  return !!(at&&at.position&&at.normal&&!Array.isArray(t)&&t.visible&&!t.transparent&&!t.isShaderMaterial&&!(t.map&&!at.uv)&&!(t.vertexColors&&!at.color)
    &&!g.morphAttributes.position&&!g.drawRange.start&&g.drawRange.count===Infinity)}
const bEntry=(m,mx)=>({m,par:m.parent,mat:m.material,geo:m.geometry,ver:m.geometry.attributes.position.version,cast:m.castShadow,recv:m.receiveShadow,mx:mx.elements.slice()});
function bSame(e,mx){const m=e.m;
  if(m.material!==e.mat||m.geometry!==e.geo||e.geo.attributes.position.version!==e.ver||m.castShadow!==e.cast||m.receiveShadow!==e.recv)return false;
  const a=mx.elements,b=e.mx;for(let i=0;i<16;i++)if(a[i]!==b[i])return false;return true}
const bKey=e=>e.mat.uuid+'|'+(+e.cast)+(+e.recv)+'|'+e.m.renderOrder+'|'+(e.m.userData.extra?1:0);
const bRestore=k=>{k.list.forEach(e=>e.m.layers.set(0));k.list=[]};
function bShown(m,root){for(let p=m;p;p=p.parent){if(!p.visible)return false;if(p===root)return true}return false}   // 떼어 낸 것도 false
const bChanged=(e,root)=>!bShown(e.m,root)||!bSame(e,e.m.matrixWorld);
function bPick(root){const l=[];root.traverse(m=>{if(bSimple(m)&&bShown(m,root)&&m.matrixWorld.determinant()>0)l.push(bEntry(m,m.matrixWorld))});return l}
function bGeo(list,t,matOf){
  const keys=['position','normal'];if(t.map)keys.push('uv');if(t.vertexColors)keys.push('color');
  let nv=0,ni=0;for(const e of list){const n=e.geo.attributes.position.count;nv+=n;ni+=e.geo.index?e.geo.index.count:n}
  const out={};for(const key of keys)out[key]=new Float32Array(nv*list[0].geo.attributes[key].itemSize);
  const ix=new (nv>65535?Uint32Array:Uint16Array)(ni),N=new THREE.Matrix3(),v=new THREE.Vector3();
  let vo=0,io=0;
  for(const e of list){const M=matOf(e);N.getNormalMatrix(M);const at=e.geo.attributes,n=at.position.count;
    for(let i=0;i<n;i++){v.fromBufferAttribute(at.position,i).applyMatrix4(M).toArray(out.position,(vo+i)*3);v.fromBufferAttribute(at.normal,i).applyMatrix3(N).normalize().toArray(out.normal,(vo+i)*3);
      if(out.uv){out.uv[(vo+i)*2]=at.uv.getX(i);out.uv[(vo+i)*2+1]=at.uv.getY(i)}
      if(out.color){const c=at.color.itemSize,o=(vo+i)*c;out.color[o]=at.color.getX(i);out.color[o+1]=at.color.getY(i);out.color[o+2]=at.color.getZ(i);if(c===4)out.color[o+3]=at.color.getW(i)}}
    const idx=e.geo.index;if(idx)for(let i=0;i<idx.count;i++)ix[io++]=idx.getX(i)+vo;else for(let i=0;i<n;i++)ix[io++]=vo+i;
    vo+=n}
  const g=new THREE.BufferGeometry();for(const key of keys)g.setAttribute(key,new THREE.BufferAttribute(out[key],list[0].geo.attributes[key].itemSize));
  g.setIndex(new THREE.BufferAttribute(ix,1));return g}
function bMake(root,k){
  if(k.mesh){root.remove(k.mesh);k.mesh.geometry.dispose();k.mesh=null}
  if(k.list.length<2){bRestore(k);return}
  const t=k.list[0].mat,inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),M=new THREE.Matrix4();
  const g=bGeo(k.list,t,e=>M.multiplyMatrices(inv,e.m.matrixWorld));for(const e of k.list)e.m.layers.set(1);   // 소품은 장면(root) 기준 위치로 굽는다
  k.mesh=new THREE.Mesh(g,t);k.mesh.castShadow=k.list[0].cast;k.mesh.receiveShadow=k.list[0].recv;k.mesh.renderOrder=k.list[0].m.renderOrder;k.mesh.userData.batch=1;root.add(k.mesh)}
function batchDrop(root){const st=BATCH.get(root);if(!st)return;for(const k of st.packs||[]){bRestore(k);bMake(root,k)}BATCH.delete(root)}
function batchTick(root){
  if(window.__noBatch){batchDrop(root);return}
  let st=BATCH.get(root);if(!st)BATCH.set(root,st={f:0});
  if(!st.packs){st.f++;
    if(st.f===3)st.list=bPick(root);                       // 한 번 그려진 뒤의 위치를 적어 두고
    if(st.f>=30&&st.list){const by={};                     // 그동안 그대로인 것만 합친다
      for(const e of st.list)if(!bChanged(e,root)){const id=bKey(e);(by[id]=by[id]||{list:[],mesh:null}).list.push(e)}
      st.packs=Object.values(by).filter(k=>k.list.length>1);st.list=null;st.packs.forEach(k=>bMake(root,k))}
    return}
  for(const k of st.packs){let dirty=false;for(let i=k.list.length-1;i>=0;i--)if(bChanged(k.list[i],root)){k.list[i].m.layers.set(0);k.list.splice(i,1);dirty=true}
    if(dirty)bMake(root,k)}
}
/* ⚡ 사람 조각 합치기: 같은 관절에 붙어 함께 움직이고 색(재질)이 같은 작은 조각만 한 덩어리로 그린다.
 *  관절 안에서의 위치(m.matrix)로 굽기 때문에 팔다리 동작은 그대로다. 큰 조각(머리통·몸통)과 스스로 그리기 동작을 가진 조각은 그대로 둔다.
 *  주인공은 빼고, 지금 화면에 있는 주변 사람만. 같은 모양은 형상을 함께 쓰고, 화면에서 빠지면 풀어서 메모리를 돌려준다. */
const PB=new Map(),PGEO=new Map(),PB_MAXV=800,PB_PER_FRAME=4;
function pbPick(p){const l=[],tools=new Set([p.bat,p.rifle,p.book,...Object.values(p.cp||{})]);p.g.traverse(m=>{
  for(let q=m;q&&q!==p.g;q=q.parent)if(!q.visible||tools.has(q))return;          // 손에 드는 소품·숨은 것 (숨은 것은 위치가 아직 계산되지 않았다)
  if(m.parent&&m===m.parent.userData.joint)return;                                // 동작에 따라 보였다 숨는 어깨 속 둥근 조각
  if(m!==p.blob&&bSimple(m)&&m.geometry.attributes.position.count<=PB_MAXV&&m.matrix.determinant()>0)l.push(bEntry(m,m.matrix))});return l}
const pbChanged=e=>!e.m.visible||e.m.parent!==e.par||!bSame(e,e.m.matrix);
function pbFree(k){
  if(!k.mesh)return;k.mesh.parent&&k.mesh.parent.remove(k.mesh);k.mesh=null;
  const c=PGEO.get(k.sig);if(c&&--c.n<=0){c.g.dispose();PGEO.delete(k.sig)}}
function pbMake(k){
  pbFree(k);
  if(k.list.length<2){bRestore(k);return}
  const e0=k.list[0];
  k.sig=(e0.mat.map?'u':'')+(e0.mat.vertexColors?'c':'')+'|'+k.list.map(e=>e.geo.id+'.'+e.ver+':'+e.mx.map(x=>Math.round(x*1e5)).join(',')).join(';');
  let c=PGEO.get(k.sig);if(!c){const M=new THREE.Matrix4();PGEO.set(k.sig,c={g:bGeo(k.list,e0.mat,e=>M.fromArray(e.mx)),n:0})}c.n++;
  const h=k.mesh=new THREE.Mesh(c.g,e0.mat);h.castShadow=e0.cast;h.receiveShadow=e0.recv;h.renderOrder=e0.m.renderOrder;h.userData.batch=1;if(e0.m.userData.extra)h.userData.extra=1;
  e0.par.add(h);for(const e of k.list)e.m.layers.set(1)}
function pbDrop(p){const st=PB.get(p);if(!st)return;for(const k of st.packs||[]){bRestore(k);pbFree(k)}PB.delete(p)}
let pbFrame=0,pbSlot=0;
function pbTick(list){
  pbFrame++;
  if(window.__noBatch){for(const p of [...PB.keys()])pbDrop(p);return}
  const live=new Set();let budget=PB_PER_FRAME;
  for(const p of list){if(!p||!p.blob||!p.g.visible||!p.g.parent)continue;live.add(p);
    let st=PB.get(p);if(!st)PB.set(p,st={f:0,slot:pbSlot++%8});
    if(!st.packs){st.f++;
      if(st.f===3)st.list=pbPick(p);                      // 한 번 그려진 뒤의 관절 안 위치를 적어 두고
      if(st.f>=30&&st.list&&budget>0){budget--;const by=new Map();   // 그동안 그대로인 것만, 몇 사람씩 나눠 합친다
        for(const e of st.list){if(pbChanged(e))continue;let q=by.get(e.par);if(!q)by.set(e.par,q={});
          const id=bKey(e);(q[id]=q[id]||{list:[],mesh:null}).list.push(e)}
        st.packs=[];for(const q of by.values())for(const k of Object.values(q))if(k.list.length>1){st.packs.push(k);pbMake(k)}st.list=null}
      continue}
    if(st.slot===pbFrame%8)for(const k of st.packs){let dirty=false;for(let i=k.list.length-1;i>=0;i--)if(pbChanged(k.list[i])){k.list[i].m.layers.set(0);k.list.splice(i,1);dirty=true}
      if(dirty)pbMake(k)}}
  for(const p of [...PB.keys()])if(!live.has(p))pbDrop(p)}
/* 지금 화면에 있는 주변 사람 */
function pbPeople(curO){
  const l=[];for(const n of npcs)l.push(n.p);for(const w of walkers)l.push(w.p);for(const b of buddies)l.push(b.p);
  if(curO){for(const n of curO.npcs||[])l.push(n.p);if(curO.vx&&!curO.empty&&curO.base.npcs)for(const n of curO.base.npcs)l.push(n.p);
    const o=curO.vx?curO.base:curO;for(const w of WALKERS2)if(w.o===o)l.push(w.p)}
  return l}
/* 🙌 주인공 반응 동작: 'joy' 폴짝 뛰며 만세 · 'sad' 고개 푹. 앉아 있으면 뛰지 않고 윗몸만 움직인다 */
let REACT=null;
function react(kind){if(!me)return;const face=REACT?REACT.face:me.face&&me.face.cur;REACT={kind,t0:performance.now(),face};setExpr(me,kind==='joy'?'happy':'sad')}
function reactTick(now,pose){
  if(!REACT)return null;const e=(now-REACT.t0)/1000,D=REACT.kind==='joy'?1.8:2.2;
  if(e>D){setExpr(me,REACT.face||'neutral');REACT=null;return null}
  const k=Math.min(1,e/.15,(D-e)/.25),mix=(o,p,v)=>{o[p]+=(v-o[p])*k},a=me.arms,sit=['sit','study','game','cheers','read'].includes(pose);
  if(pose==='sleep'||pose==='nap'||pose==='swim')return null;
  if(REACT.kind==='joy'){
    const w=Math.sin(e*18)*.05;   // 팔은 머리 옆으로 곧게 위로
    const sp=sit?.42:.5,ax=sit?-2.55:-3.02;mix(a[0].rotation,'x',ax+w);mix(a[1].rotation,'x',ax+w);mix(a[0].rotation,'z',-sp);mix(a[1].rotation,'z',sp);mix(me.head.rotation,'x',-.12);mix(me.head.rotation,'y',0);mix(me.body.rotation,'x',0);
    if(sit)return null;
    const hop=e<1.35?Math.abs(Math.sin(e/.45*Math.PI)):0;me.legs.forEach((l,i)=>l.rotation.z=(i?1:-1)*.16*hop*k);
    const y=me.g.position.y;me.g.position.y=y+hop*.55*k;return y}
  mix(me.head.rotation,'x',.66);mix(me.head.rotation,'y',Math.sin(e*7)*.16);mix(me.body.rotation,'x',.2);
  mix(a[0].rotation,'x',.12);mix(a[1].rotation,'x',.12);mix(a[0].rotation,'z',.06);mix(a[1].rotation,'z',-.06);
  return null}
function frame(now){
  requestAnimationFrame(frame);
  const busy=S.scene==='village'||['walk','run','swim'].includes(S.pose)||window.__titleOrbit;   /* 표지(LIVE)는 느린 움직임이라 30장으로 충분하다 */
  if(!busy&&!REACT&&now-lastDraw<1000/FPS_CALM-2)return;
  if(lastDraw)qualityWatch(now-lastDraw,now);lastDraw=now;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!ACTIVE)return;
  T+=dt;
  const curO=sceneObj();
  if(S.scene==='village'&&S.pose==='walk'){
    S.walkD+=3.1*dt;
    const q=loopPos(S.walkD);placePerson(me,q.x,0,q.z,q.yaw);
  }else if(curO&&curO.swimPath&&S.pose==='swim'){
    S.walkD+=(curO.swimSp||2.2)*dt;const q=pathPos(curO.swimPath,S.walkD);placePerson(me,curO.cx+q.x,curO.swimY||.62,q.z,q.yaw,'prone');
  }else if(curO&&curO.path&&(S.pose==='walk'||S.pose==='run')){
    S.walkD+=(S.pose==='run'?5.4:2.8)*dt;const q=pathPos(curO.path,S.walkD);placePerson(me,curO.cx+q.x,0,q.z,q.yaw);
  }
  let pose=S.pose;
  if(S.scene==='village'&&pose!=='walk')pose='idle';
  poseTick(me,pose==='sleep'?'sleep':pose,T);
  const hopY=reactTick(now,pose);   // 뛰어오른 높이는 그린 뒤에 되돌린다
  updateActProps();updateHev();
  {const cp=curO&&curO.couple,okc=cp&&buddies.length&&['sit','idle','walk','run','wave','peace','gaze','cheers'].includes(S.pose),ok=ACTIVE&&(okc||(!cp&&buddyOK()));
   const y=me.g.rotation.y,lx=Math.cos(y),lz=-Math.sin(y),fx=Math.sin(y),fz=Math.cos(y);
   buddies.forEach((b,bi)=>{const show=ok&&(!okc||bi===0)&&!(b.kid&&curO&&curO.fam&&curO.fam.some(f=>f.role==='kid'))&&!(b.kid&&String(S.act).endsWith('@cradle'));   // 장면에 우리 아이 자리가 따로 있으면 곁에 따라다니는 아이는 숨긴다(두 번 나오지 않게)
   b.p.g.visible=show;if(!show)return;const m=me.g.position,sd=okc?cp.side:b.side,bk=okc?cp.back:b.back;placePerson(b.p,m.x+lx*sd-fx*bk,okc?m.y:0,m.z+lz*sd-fz*bk,y+(okc&&cp.turn?Math.PI:0));poseTick(b.p,pose==='peace'?'peace':pose,T+b.off)});
   if(curO&&curO.coupleHide)curO.coupleHide.forEach(q=>{q.g.visible=!(ok&&okc)})}
  updatePet(dt,T,curO);
  for(const n of npcs){if(n.p.g.visible)poseTick(n.p,n.pose,T+n.off)}
  if(curO&&curO.npcs)for(const n of curO.npcs)poseTick(n.p,n.pose,T+n.off);
  if(curO&&curO.vx&&!curO.empty&&curO.base.npcs)for(const n of curO.base.npcs)poseTick(n.p,n.pose,T+n.off);
  for(const w of WALKERS2){if(w.o!==(curO&&curO.vx?curO.base:curO))continue;
    if(w.fr!==undefined){w.d=S.walkD+w.fr;const q=pathPos(w.path,w.d),mv=(S.pose==='walk'||S.pose==='run'||S.pose==='swim');if(w.swim){placePerson(w.p,w.o.cx+q.x,w.y||curO.swimY||.62,q.z,q.yaw,'prone');poseTick(w.p,'swim',T+w.fr)}else{placePerson(w.p,w.o.cx+q.x,0,q.z,q.yaw);poseTick(w.p,mv?'walk':'idle',T+w.fr*.3)}continue}
    w.d+=w.sp*dt;const q=pathPos(w.path,w.d);
    if(w.swim){placePerson(w.p,w.o.cx+q.x,w.y||.62,q.z,q.yaw,'prone');poseTick(w.p,'swim',T+w.d*.1)}else{placePerson(w.p,w.o.cx+q.x,0,q.z,q.yaw);poseTick(w.p,w.sp>2.6?'run':'walk',T+w.d*.1)}}
  if(curO&&curO.tick)curO.tick(T,S.pose,me);
  for(const w of walkers){if(!w.p.g.visible)continue;w.d+=w.sp*dt;const q=loopPos(w.d),nx=Math.cos(q.yaw)*w.lane,nz=-Math.sin(q.yaw)*w.lane;placePerson(w.p,q.x+nx,0,q.z+nz,w.sp<0?q.yaw+Math.PI:q.yaw);poseTick(w.p,'walk',T+w.lane*3)}
  if(S.scene==='village'){emergencyTick(T,dt);if(S.city)cityTick(T,dt);else villageTick(T,dt)}
  // 입자 (눈·꽃잎·낙엽)
  if(points.visible){
    const sea=SEASONS[S.season],a=pGeo.attributes.position.array;
    for(let i=0;i<sea.pn;i++){a[i*3+1]-=pVel[i]*dt*sea.sp;a[i*3]+=Math.sin(T*.9+i)*dt*.9;a[i*3+2]+=Math.cos(T*.7+i*1.7)*dt*.5;if(a[i*3+1]<0){a[i*3+1]=24;a[i*3]=rand(-42,42);a[i*3+2]=rand(-42,42)}}
    pGeo.attributes.position.needsUpdate=true;
  }
  // PC방 모니터 깜빡임
  if(S.scene==='pcbang'){const cols=[0x4fd8ff,0xff4fd8,0x7aff9a,0xffd24f];WORLD.pcbang.mons.forEach((m,i)=>{if(Math.floor(T*2+i*1.3)%5===0)m.material=bas(cols[(Math.floor(T*2)+i)%4])})}
  // 카메라: 마을에서는 걷는 주인공을 따라가고, 방 안에서는 천천히 흔들리는 고정 시점
  aimCamera(false);wxTick(T);   // 매 프레임 목표 카메라를 다시 계산해서, 끌어 돌린 시점과 확대 값이 계속 적용된다
  camNow.pos.lerp(camGoal.pos,.08);camNow.look.lerp(camGoal.look,.1);
  camera.position.copy(camNow.pos);if(S.scene!=='village'){camera.position.x+=Math.sin(T*.25)*.35;camera.position.y+=Math.sin(T*.31)*.12}
  camera.lookAt(camNow.look);
  dustTick(T);
  /* 🟢 주인공 위치 표시: 사람이 많아도 찾을 수 있게 머리 위에서 까딱이는 초록 화살표 (다른 물체에 가려지지 않는다) */
  if(!window.__meArrow){
    const g=new THREE.Group(),mk=(geo,c,sc)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,transparent:true,opacity:.5}));m.renderOrder=1000;m.scale.setScalar(sc||1);return m};
    const cone=mk(new THREE.ConeGeometry(.17,.5,10),0x24e85a);cone.rotation.x=Math.PI;cone.position.y=.25;
    const shaft=mk(new THREE.BoxGeometry(.07,.34,.07),0x24e85a);shaft.position.y=.67;
    const coneO=mk(new THREE.ConeGeometry(.17,.5,10),0x0a5a20,1.15);coneO.rotation.x=Math.PI;coneO.position.y=.22;coneO.renderOrder=999;
    const shaftO=mk(new THREE.BoxGeometry(.07,.34,.07),0x0a5a20,1.15);shaftO.position.y=.67;shaftO.renderOrder=999;
    g.add(coneO,shaftO,cone,shaft);gradeOver.add(g);window.__meArrow=g}
  {const ar=window.__meArrow;
   if(me&&me.g.visible&&!S.over&&!window.__titleOrbit&&S.scene!=='intro_stage'){const gs=me.g.scale.y||1,dx=camera.position.x-me.g.position.x,dy=camera.position.y-me.g.position.y,dz=camera.position.z-me.g.position.z,dist=Math.sqrt(dx*dx+dy*dy+dz*dz),k=Math.max(.7,Math.min(3.2,dist/10));
     window.__meBB=window.__meBB||new THREE.Box3();const bb=window.__meBB.setFromObject(me.g);   // 누워 있거나 앉아 있어도 몸 위에 오도록 실제 높이를 잰다
     ar.visible=true;ar.scale.setScalar(k);ar.position.set((bb.min.x+bb.max.x)/2,bb.max.y+.25*k+Math.sin(T*4)*.1*k,(bb.min.z+bb.max.z)/2)}
   else ar.visible=false}
  if(S.scene!=='village'&&curO&&curO.root){try{batchTick(curO.root);if(curO.vx&&curO.base.root)batchTick(curO.base.root)}catch(e){window.__noBatch=1;console.warn('소품 합치기 오류',e)}}
  evPropTick(LIVE?'':S.act,S.scene==='village'?null:curO,T);   // 사건 소품(05-2900-ev-props.js)
  if(!LIVE)liftPeople(scene,S.scene==='village'?'':moodOf(S.scene));
  try{pbTick(pbPeople(curO))}catch(e){window.__noBatch=1;console.warn('사람 조각 합치기 오류',e)}
  if(LIVE&&LIVE.tick)LIVE.tick(now);
  renderer.render(scene,camera);
  if(!LIVE)gradeDraw(S.scene==='village'?['spring','summer','autumn','snow'][S.season]||'day':moodOf(S.scene))   // 표지는 그대로 둔다
  renderer.autoClear=false;renderer.render(gradeOver,camera);renderer.autoClear=true;
  if(LIVE&&LIVE.after)LIVE.after();
  if(hopY!==null)me.g.position.y=hopY;
}

rebuildMe();rebuildNpcs();refresh(true);
requestAnimationFrame(frame);
