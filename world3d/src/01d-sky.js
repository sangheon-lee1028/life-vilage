/* 🌄 하늘과 먼 배경: 야외 장면마다 시간(원래 하늘 색) × 장소(아래 목록)로 하늘을 입힌다. 사진 없이 코드로 그린다. */
const SKY_PLACE={};([["city", "accident actor_hollywood_set actor_open_cinema alley_cat ambulance_bay art_mural award_afterparty bb_mlb_opening bike_path bk_streetcourt bridge_dusk build_roadside campus campus_fair campus_fest cc_fest cc_idol cc_rap cc_singer conv_night cook_street_cart counsel_bus coup_night courthouse_steps date_river delivery_run diplo_evac fd_escape fd_sticker fight_brawl fight_hit fight_stab film_action film_period fin_street fire_chief_party fire_scene gang_turf hanb_signboard hangang hanm_medical_town kinder_fire_drill kinder_my_open kinder_rainy kinder_sportsday law_chief_party lecture_courtyard live_van location_street memorial mf_field mf_final model_street night_market opening_ceremony_site orb_cold_dock orb_night_delivery park patrol pl_campaign_truck pocha pojangmacha pol_street police_chief_party police_raid psy_center_open rap_cypher red_carpet road school_booth school_gate school_pet_garden school_service singer_stadium smoke_alley soc_wc_parade sport_baseball sport_run sport_soccer sportsday spy_night stadium_baseball stadium_soccer teacher_field_trip teacher_reunion teacher_suneung train_station training_tower_yard vp_burn vp_jet vp_parasol vp_van wr_accident wr_ambush wr_bush wr_drone wr_funeral wr_street police_pass justice_plaza"], ["roof", "acro_skywalk bff_hang celeb_date date_tower2 hospital_garden rooftop rooftop_summit singer_rooftop_live sky_terrace"], ["mount", "airshow amuse ar_rock_rubbing arch_crown army_bbq armyfield build_hanok field_trip_hill gravesite hanok_yard herbal_pavilion lakeside_bench mc_march mil_range mil_trench nco_gop off_cadet_drill playground prison_yard sf_ceremony sf_range sf_yugyuk temple training_ground"], ["field", "air_base club_animal coffee_farm date_picnic drive_in_cinema dv_commit_garden eng_hyperloop farm_field farm_harvest farm_paddy farm_plot farm_ranch farm_smart farm_tiller farm_tractor farm_vast farm_weed fd_door fd_farm festival_field herb_garden mf_racetrack mobile_vet_truck nurse_field orb_old_van orchard relief_airlift_apron soc_youth_pitch som_balloon som_harvest stray_dog_shelter tarmac vet_farmcall vet_rescue_open vetn_sanctuary vineyard work_farm work_zoo"], ["forest", "academy_track caravan_camp checkpoint_road counsel_forest cr_camping cult_compound mc_jungle mc_paintball pastor_campfire sf_infiltrate sf_survive tr_colossus tr_grave vet_wildrelease"], ["sea", "carrier_deck cult_drug_deal dnt_hospital_ship harbor harbor_pier lighthouse_cliff mc_dock mf_yacht ocean_deck orb_night_port singer_beachfest tr_smuggle yacht_deck vp_island"], ["desert", "backlot_western dig_site field_camp jet_base_strike launch_pad nasa_engine_test overseas_clinic_tent ruin_amphitheater sf_bazooka vp_compound"], ["snow", "aurora_camp aurora_field everest_base glacier_crossing hima_acclimatize hima_gear_check ice_core_camp iceberg_bay polar_aurora polar_base polar_blizzard polar_icebreaker polar_ice_core polar_pole polar_subglacial sf_northraid snow_march"], ["war", "fire_inferno mc_convoy mc_fortress mc_heli mc_rooftop mc_train mc_warfield nrs_quake_camp sf_battle sf_firefight"], ["air", "everest_summit hima_summit_flag hima_summit_photo hima_summit_sunrise jet_dogfight_kill jet_escape jet_flight_training sf_jump"], ["far", "travel_au travel_br travel_cn travel_eg travel_eu travel_jp travel_kr travel_ru travel_us"]]).forEach(([p,l])=>l.split(' ').forEach(n=>SKY_PLACE[n]=p));
const SKY_STOPS={
  morning:[['#7fb4ee','#cfe2ff','#ffe3d6'],['#9ab6e8','#f3d0e0','#fff0d0'],['#86c4e8','#d8f0ec','#fff4c8']],
  day:[['#3f8ee8','#8cc4f6','#e8f5ff'],['#2a6fd0','#6cb0ee','#cfeaff'],['#6aa8e6','#b2d8f8','#f6f4e8'],['#3a9ad8','#90d6e8','#effcf4'],['#5a8ae0','#a8c4f8','#f4ecff']],
  dusk:[['#6f6fc0','#f0a2a0','#ffe0b0'],['#4a5aa8','#c88ac0','#ffc890'],['#5a7ac0','#ffb070','#ffe9a0'],['#4a4690','#d87888','#ffc070'],['#8a7ac8','#f4b8c8','#ffe8d0']],
  night:[['#050a22','#132250','#33497c'],['#02030c','#0c1236','#26305c'],['#0a1838','#1f3a6a','#4a6a98'],['#120a2c','#2a1a52','#54407a'],['#04121c','#0c2e40','#285a68']],
  cloudy:[['#8894a8','#b4bcc8','#d8dce0'],['#6a7688','#96a0b0','#c4c8cc'],['#7c8694','#aab0b6','#d0cec8']],
  war:[['#3a2a34','#a04a30','#e89850'],['#241c2c','#7a3430','#d86a38']]};
/* 바닥색, 가까운 배경색, 먼 배경색 */
const SKY_LAND={city:[0xd8d2c4,0x8aa4c4,0xb4c8de],roof:[0x8a8e98,0x7a90b0,0xaabbd4],mount:[0x9ccc78,0x74a892,0xa0c0c8],field:[0x9ccc70,0x7cb468,0xa8c8a0],
  forest:[0x7aa85e,0x3f7a50,0x74a088],sea:[0x3a86c0,0x5a8a78,0x8ab0b8],desert:[0xe4c48a,0xc89a62,0xd8b890],snow:[0xeef3fa,0xc4d4ea,0xdbe6f6],war:[0x6a5a4e,0x3c302e,0x6a5450],air:[0,0,0],far:[0,0,0]};
const SKY_RAIN=/^(ambulance_bay|build_roadside|delivery_run|kinder_rainy|pojangmacha|tr_smuggle)$/,SKY_AURORA=/^(aurora_camp|aurora_field|polar_aurora|polar_pole)$/,
  SKY_RAINBOW=/^(amuse|kinder_sportsday|kinder_my_open|playground|campus_fair|dv_commit_garden)$/,SKY_BALLOON=/^(amuse|campus_fest|campus_fair|sportsday|som_harvest|opening_ceremony_site)$/,SKY_CLEAR=/^(polar_blizzard)$/;
const SKY_TEX={};
function skyCanvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
function skyGrad(key,st){return SKY_TEX[key]||(SKY_TEX[key]=skyCanvas(16,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,st[0]);g.addColorStop(.62,st[1]);g.addColorStop(1,st[2]);c.fillStyle=g;c.fillRect(0,0,w,h)}))}
function skyGlow(col){return SKY_TEX['g'+col]||(SKY_TEX['g'+col]=skyCanvas(128,128,(c)=>{const g=c.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,col);g.addColorStop(.28,col);g.addColorStop(1,'rgba(255,230,170,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}))}
function skyWindows(col,lit,v){const k='w'+col+lit+v;return SKY_TEX[k]||(SKY_TEX[k]=skyCanvas(64,128,(c)=>{c.fillStyle=col;c.fillRect(0,0,64,128);c.fillStyle=lit;let s=v*7+3;for(let y=8;y<122;y+=12)for(let x=6;x<58;x+=14){s=(s*16807)%2147483647;if(s%10>3)c.fillRect(x,y,8,6)}}))}
function skyTime(O,key){
  if(SKY_RAIN.test(key)||SKY_CLEAR.test(key))return 'cloudy';
  const bg=O.bg==null?0x9ad0ff:O.bg,r=bg>>16&255,g=bg>>8&255,b=bg&255,l=(r*.3+g*.59+b*.11)/255;
  if(SKY_AURORA.test(key)||l<.3)return 'night';
  if(r>b+35)return l>.82?'morning':'dusk';
  if(Math.abs(r-b)<16&&l<.8)return 'cloudy';
  return 'day'}
function dressSky(root,O,inv){
  const key=O&&O.key||'',place=SKY_PLACE[key];if(!place||root.userData.skyDone)return false;root.userData.skyDone=1;
  let seed=11;for(const ch of key)seed=(seed*31+ch.charCodeAt(0))%2147483646+1;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let i=0;i<4;i++)R();
  let time=skyTime(O,key);if(place==='war'&&time!=='night')time='war';if(key==='jet_escape')time='war';   /* 격추 위기 장면은 원래처럼 붉은 하늘 */
  const L=O.cam&&O.cam.look||[0,0,0],cx=L[0],cz=L[2],P0=O.cam&&O.cam.pos||[0,8,20],view=Math.atan2(L[0]-P0[0],L[2]-P0[2]);
  /* 예전 하늘 그림판과 방 벽은 걷고, 장면이 어디까지 차 있는지 잰다 */
  const m4=new THREE.Matrix4(),old=[];let reach=0,low=0;
  root.traverse(o=>{if(!o.isMesh||!o.geometry||o.userData.person)return;
    const im=o.material&&o.material.map&&o.material.map.image;
    const P=o.geometry.parameters||{},hex=o.material&&o.material.color&&o.material.color.getHex();
    /* canvasPlane 은 처음 그려질 때까지 그림이 1×1 이라 적어 둔 크기(dr)로 본다 */
    const dr=o.userData.dr,iw=dr?dr[1]:im&&im.width,ih=dr?dr[2]:im&&im.height;
    if((iw===64&&ih===256&&P.width>=20)||(iw===640&&ih===340&&P.width>=100&&o.position.y>10&&Math.abs(o.rotation.x)<.1)){old.push(o);return}
    if(key==='temple'&&(hex===0x7a9a88||hex===0x90b09c)&&P.height>=8){old.push(o);return}
    if(o.userData.wall){o.visible=false;return}
    if(o.userData.fx||!o.visible)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
    const b=o.geometry.boundingBox.clone().applyMatrix4(m4.multiplyMatrices(inv,o.matrixWorld));if(b.max.x-b.min.x>110||b.max.z-b.min.z>110)return;
    low=Math.min(low,b.min.y);reach=Math.max(reach,Math.hypot(Math.max(Math.abs(b.min.x-cx),Math.abs(b.max.x-cx)),Math.max(Math.abs(b.min.z-cz),Math.abs(b.max.z-cz))))});
  old.forEach(o=>o.parent.remove(o));delete root.userData.room;
  const G=new THREE.Group();root.add(G);G.position.set(cx,0,cz);
  const tag=m=>{m.userData.extra=1;m.userData.dressed=1;m.userData.fx=1;return m};
  const add=(geo,mat,x,y,z,p)=>{const m=tag(new THREE.Mesh(geo,mat));m.position.set(x,y,z);(p||G).add(m);return m};
  const flat=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,fog:false},o||{}));
  const near=Math.min(150,Math.max(70,reach+12)),dome=near+95;
  const stops=SKY_STOPS[time],v=Math.floor(R()*stops.length),st=stops[v];
  add(new THREE.SphereGeometry(dome,32,24),flat(0xffffff,{map:skyGrad(time+v,st),side:THREE.BackSide,depthWrite:false}),0,0,0).renderOrder=-10;
  const at=(off,elev,d)=>[Math.sin(view+off)*Math.cos(elev)*d,Math.sin(elev)*d,Math.cos(view+off)*Math.cos(elev)*d];
  const sprite=(tex,sx,sy,pos,op)=>{const s=tag(new THREE.Sprite(new THREE.SpriteMaterial({map:tex,fog:false,transparent:true,opacity:op==null?1:op,depthWrite:false})));s.scale.set(sx,sy,1);s.position.set(pos[0],pos[1],pos[2]);s.renderOrder=-9;G.add(s);return s};
  const D=dome-8;
  /* 해 · 달 · 별 */
  if(time==='day'||time==='morning')sprite(skyGlow('#fff6c8'),D*.24,D*.24,at(v%2?.45:-.45,.24,D));
  if(time==='dusk'||time==='war')sprite(skyGlow(time==='war'?'#ff9a4a':'#ffd27a'),D*.32,D*.32,at(v%2?.3:-.3,.09,D));
  if(time==='night'){
    const P=[];for(let i=0;i<(v===1?1600:900);i++){const a=R()*6.283,e=.02+Math.pow(R(),2)*1.2;P.push(Math.cos(e)*Math.sin(a)*D,Math.sin(e)*D,Math.cos(e)*Math.cos(a)*D)}
    if(v===1||v===4)for(let i=0;i<700;i++){const t=(R()-.5)*2.4,p=at(t,.14+t*.11+(R()-.5)*.09,D);P.push(p[0],p[1],p[2])}
    const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.add(tag(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.9}))));
    const off=v%2?.28:-.28,mp=at(off,.13+R()*.06,D);sprite(skyGlow('#8a9ac8'),D*.16,D*.16,mp,.55);
    add(new THREE.SphereGeometry(D*.028,24,18),flat(0xfff4d6),mp[0]*.99,mp[1]*.99,mp[2]*.99);
    if(v===2){const s=at(off+.05,.142,D*.965);add(new THREE.SphereGeometry(D*.025,20,14),flat(st[1]),s[0],s[1],s[2])}   /* 초승달 */
    if(SKY_AURORA.test(key))for(let k=0;k<3;k++){const tex=SKY_TEX['au'+k]||(SKY_TEX['au'+k]=skyCanvas(256,128,(c)=>{for(let x=0;x<256;x+=3){const top=20+Math.sin(x*.05+k*2)*18,g=c.createLinearGradient(0,top,0,118);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,['rgba(90,255,170,.7)','rgba(80,220,255,.6)','rgba(180,120,255,.55)'][k]);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x,top,3,100)}}));sprite(tex,D*.9,D*.3,at((k-1)*.5,.14+k*.035,D*.97),.85)}
  }
  if(SKY_RAINBOW.test(key)&&time!=='night'){const tex=SKY_TEX.bow||(SKY_TEX.bow=skyCanvas(512,256,(c)=>{['#ff6a6a','#ffa84a','#ffe45a','#7ad86a','#5ab4ff','#6a7ae8','#b07ae8'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=9;c.beginPath();c.arc(256,256,240-i*9,Math.PI,Math.PI*2);c.stroke()})}));sprite(tex,D*.9,D*.45,at(.12,.04,D*.96),.55)}
  if(SKY_BALLOON.test(key))for(let i=0;i<5;i++){const p=at(-.8+i*.4+R()*.15,.1+R()*.13,near*.9),c=[0xff6a6a,0xffd23f,0x5ab4ff,0xb07ae8,0x6ad88a][i];add(new THREE.SphereGeometry(2.6,16,14),flat(c),p[0],p[1],p[2]).scale.y=1.2;add(new THREE.BoxGeometry(1,.8,1),flat(0x8a5a32),p[0],p[1]-4,p[2])}
  if(time==='day'||time==='dusk'||time==='morning')if(R()<.55){const tex=SKY_TEX.bird||(SKY_TEX.bird=skyCanvas(256,96,(c)=>{c.strokeStyle='rgba(50,60,80,.85)';c.lineWidth=4;[[40,50,1],[90,30,.8],[135,58,.9],[190,36,.7],[220,66,.6]].forEach(([x,y,k])=>{c.beginPath();c.moveTo(x-16*k,y-5*k);c.quadraticCurveTo(x-6*k,y-11*k,x,y);c.quadraticCurveTo(x+6*k,y-11*k,x+16*k,y-5*k);c.stroke()})}));sprite(tex,D*.2,D*.075,at(-.2+R()*.5,.15,D*.9))}
  /* 구름: 낮 뭉게구름은 dressClouds 가 맡고, 노을·아침·흐림은 물든 구름을 띄운다 */
  if(time!=='night'&&(time!=='day'||place==='air'||!(((O.bg||0)&255)>((O.bg||0)>>16&255)+20))){
    const cg=clumpGeo([[0,0,0,1.5],[1.5,-.2,0,1.1],[-1.6,-.25,.1,1.15],[.7,.55,-.2,1.05],[-.7,.4,.2,.95],[2.7,-.45,0,.7],[-2.8,-.45,0,.75]]),cm=flat({morning:0xfff2ee,day:0xffffff,dusk:0xffc4b0,cloudy:0xc2c8d0,war:0x4a3434}[time],{transparent:true,opacity:time==='cloudy'?.92:.78,depthWrite:false});
    for(let i=0;i<(time==='cloudy'?40:18);i++){const a=i/(time==='cloudy'?40:18)*6.283+R()*.3,d=near*.8+R()*20,k=2+R()*2.4;const m=add(cg,cm,Math.sin(a)*d,9+R()*(time==='cloudy'?26:18),Math.cos(a)*d);m.scale.set(k*1.3,k*.55,k);m.rotation.y=a+Math.PI}}
  if(place==='far')return true;
  /* 먼 배경: 시간에 따라 어둡게, 멀수록 하늘색에 섞는다 */
  const sky=new THREE.Color(st[2]),tone={morning:[1,.18],day:[1,.12],dusk:[.82,.3],night:[.24,.22],cloudy:[.8,.34],war:[.55,.2]}[time],land=SKY_LAND[place],season=[];
  const col=(i,haze,green)=>{const c=new THREE.Color(land[i]).multiplyScalar(tone[0]).lerp(sky,tone[1]+haze);return c};
  const mat=(i,haze,green)=>{const m=flat(col(i,haze));if(green)season.push({m,base:m.color.clone()});return m};
  const green=place==='mount'||place==='field'||place==='forest';
  if(place==='air'){
    const cg=clumpGeo([[0,0,0,2],[2,-.3,.3,1.5],[-2.1,-.3,-.2,1.6],[.6,.6,-.6,1.4],[-.6,.3,.8,1.3]]),a1=flat(new THREE.Color(0xffffff).multiplyScalar(tone[0]).lerp(sky,.15)),a2=flat(new THREE.Color(0xffffff).multiplyScalar(tone[0]).lerp(sky,.45));
    for(let i=0;i<150;i++){const a=R()*6.283,d=16+Math.sqrt(R())*(dome-30),k=2+R()*4;const m=add(cg,i%3?a1:a2,Math.sin(a)*d,-24-R()*8,Math.cos(a)*d);m.scale.set(k,k*.55,k)}
    return true}
  const roof=place==='roof',base=roof?-16:Math.min(-.6,low-.3);
  add(new THREE.CircleGeometry(dome-4,64),mat(0,.04,green),0,base,0).rotation.x=-Math.PI/2;
  const ring=(n,d,fn)=>{for(let i=0;i<n;i++){const a=i/n*6.283+R()*(5/n);fn(a,d,i,Math.sin(a)*d,Math.cos(a)*d)}};
  const city=(ringNo,d,n,hMin,hVar)=>{const lit={night:'rgba(255,220,140,.95)',dusk:'rgba(255,226,150,.85)'}[time]||'rgba(255,255,255,.55)',c='#'+col(ringNo?2:1,0).getHexString(),ms=[0,1,2].map(i=>flat(0xffffff,{map:skyWindows(c,lit,i)}));
    ring(n,d,(a,dd,i,x,z)=>{const h=hMin+R()*hVar+(roof?-base:0),w=5+R()*5,b=add(new THREE.BoxGeometry(w,h,w),ms[i%3],x,base+h/2,z);b.rotation.y=a})};
  const hills=(i,d,n,hMin,hVar,geo,haze)=>{const m=mat(i,haze,green);ring(n,d,(a,dd,k,x,z)=>{const h=hMin+R()*hVar,o=add(geo,m,x,base-h*.12,z);o.scale.set(h*1.5,h*.8,h*1.1);o.rotation.y=a})};
  const ball=new THREE.SphereGeometry(1,18,12),cone=new THREE.ConeGeometry(1,2,7),peak=new THREE.ConeGeometry(1,2,5);
  const tree=(d,n,c,size)=>{const m=flat(c),wm=flat(col(1,-.04));if(green)season.push({m,base:m.color.clone()});
    ring(n,d,(a,dd,i,x,z)=>{const s=size*(.7+R()*.7),jx=x+(R()-.5)*5,jz=z+(R()-.5)*5;const t=add(cone,m,jx,base+s*1.3,jz);t.scale.set(s*.75,s*1.3,s*.75)})};
  if(place==='city'||roof){city(1,near+22,30,roof?4:11,roof?14:18);city(0,near,24,roof?2:5,roof?10:9);
    if(!roof)ring(34,near-6,(a,d,i,x,z)=>{const t=add(ball,mat(1,.02,false),x,base,z);t.scale.set(3+R()*2,1.8+R()*1.6,2.6);t.material.color.set(time==='night'?0x12261e:time==='dusk'?0x7d6a72:0x84b47c).lerp(sky,.12)})}
  else if(place==='mount'){hills(2,near+28,18,18,15,ball,.14);hills(1,near,20,9,9,ball,0);tree(near-8,50,col(1,-.08),2)}
  else if(place==='field'){hills(2,near+30,20,9,8,ball,.14);hills(1,near+6,18,4,4,ball,0);tree(near-6,36,col(1,-.1),1.8);
    ring(5,near-10,(a,d,i,x,z)=>{const g=tag(new THREE.Group());g.position.set(x,base,z);g.rotation.y=a+Math.PI;G.add(g);add(new THREE.BoxGeometry(5,3,4),flat(col(0,0).set(time==='night'?0x2a2430:0xd8705a)),0,1.5,0,g);const rf=add(new THREE.ConeGeometry(4,2.2,4),flat(time==='night'?0x181820:0x6a4a44),0,4.1,0,g);rf.rotation.y=Math.PI/4;if(time==='night'||time==='dusk')add(new THREE.PlaneGeometry(1.2,1),flat(0xffe09a),0,1.6,2.02,g)})}
  else if(place==='forest'){hills(2,near+28,18,14,12,ball,.14);tree(near+6,90,col(1,.08),4.2);tree(near-6,80,col(1,-.06),3)}
  else if(place==='sea'){
    ring(5,near+40,(a,d,i,x,z)=>{const h=4+R()*5,o=add(ball,mat(2,.1,false),x,base,z);o.scale.set(h*3,h,h*1.6);o.rotation.y=a});
    ring(3,near+10,(a,d,i,x,z)=>{add(new THREE.BoxGeometry(5,1,1.6),mat(2,-.1,false),x,base+.5,z);const s=add(new THREE.ConeGeometry(1.8,5,3),flat(0xf4f4f0),x,base+3.6,z);s.material.color.multiplyScalar(tone[0]).lerp(sky,.2)});
    const shine=flat(time==='night'?0xc8d8f4:0xfff0c0,{transparent:true,opacity:.55,depthWrite:false}),sa=view+(v%2?.3:-.3);
    for(let i=0;i<34;i++){const d=24+i*(dome-40)/34,w=1.5+R()*5,p=add(new THREE.PlaneGeometry(w,.5),shine,Math.sin(sa)*d+Math.cos(sa)*(R()-.5)*5,base+.06,Math.cos(sa)*d-Math.sin(sa)*(R()-.5)*5);p.rotation.set(-Math.PI/2,0,sa)}}
  else if(place==='desert'){hills(2,near+28,16,8,8,ball,.14);hills(1,near+4,18,3,4,ball,0);
    ring(7,near+18,(a,d,i,x,z)=>{const h=8+R()*9,o=add(new THREE.CylinderGeometry(3+R()*3,5+R()*3,h,7),mat(1,-.06,false),x,base+h/2,z);o.rotation.y=a})}
  else if(place==='snow'){const m=mat(2,.06,false),cap=flat(new THREE.Color(0xffffff).multiplyScalar(tone[0]*.96).lerp(sky,tone[1]));
    ring(16,near+24,(a,d,i,x,z)=>{const h=13+R()*15,w=h*.85,o=add(peak,mat(1,.1,false),x,base+h*.82,z);o.scale.set(w,h*.85,w);o.rotation.y=a;const c=add(peak,cap,x,base+h*1.3,z);c.scale.set(w*.44,h*.38,w*.44);c.rotation.y=a});
    hills(2,near,18,3,4,ball,0)}
  else if(place==='war'){const dk=mat(1,0,false),dk2=mat(2,.1,false),fire=flat(0xff8a2a),smoke=flat(time==='night'?0x1a1618:0x4a3c3c,{transparent:true,opacity:.6,depthWrite:false});
    ring(30,near+20,(a,d,i,x,z)=>{const h=5+R()*14,w=4+R()*5,b=add(new THREE.BoxGeometry(w,h,w),i%2?dk:dk2,x,base+h/2,z);b.rotation.y=a;b.rotation.z=(R()-.5)*.12;const c=add(new THREE.BoxGeometry(w*.4,h*.35,w*.4),b.material,x+w*.3,base+h+h*.1,z);c.rotation.z=(R()-.5)*.7});
    ring(7,near+4,(a,d,i,x,z)=>{add(cone,fire,x,base+1.6,z).scale.set(1.4,1.6,1.4);for(let k=0;k<5;k++){const s=add(ball,smoke,x+k*1.4,base+5+k*4,z);s.scale.setScalar(1.8+k*.7)}})}
  root.userData.skySeason=season;return true}
/* 계절에 따라 산·들·숲 색을 바꾼다 */
function skySeasonTint(root,sea){
  if(!root||!root.userData.skySeason||root.userData.skyNow===sea)return;root.userData.skyNow=sea;
  for(const q of root.userData.skySeason){const c=q.m.color.copy(q.base),l=c.r*.3+c.g*.59+c.b*.11;
    if(sea===0)c.lerp(new THREE.Color(l*1.5,l*.95,l*1.05),.16);else if(sea===2)c.setRGB(l*1.55,l*.95,l*.55).lerp(q.base,.25);else if(sea===3)c.lerp(new THREE.Color(l*1.45,l*1.55,l*1.7),.72)}
}
