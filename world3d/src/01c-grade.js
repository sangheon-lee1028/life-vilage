/* 🎬 색보정(color grading): 장면 분위기에 맞춰 다 그린 화면의 색·대비·가장자리를 한 번 더 손본다. 글자·버튼(HTML)은 그대로.
 *  끄려면 GRADE_ON=0 */
let GRADE_ON=1;
/* 분위기: t 색막, e 밝기, s 어두운 곳 색, h 밝은 곳 색, c 대비, a 채도, v 가장자리 어둡게, keep 불빛 색 남기기, p 채도 뺀 뒤 색, k 세기(.5 약하게 · 1 진하게) */
const MOODS={
  base:{c:1.06,a:1.04,v:.2},
  day:{s:[-.03,0,.07],h:[.1,.05,-.07],c:1.16,a:1.16,v:.293},
  festival:{s:[.02,-.02,.1],h:[.09,.02,-.04],c:1.24,a:1.36,v:.373},
  rainnight:{s:[-.058,.012,.138],h:[-.046,.012,.081],c:1.2,a:.76,v:.55,k:1},
  sad:{s:[-.023,0,.069],h:[-.058,-.012,.046],c:1.08,a:.39,v:.49,k:1},
  sunset:{t:[1.08,.96,.86],e:.96,s:[.02,-.02,.07],h:[.1,.03,-.07],c:1.12,a:1.2,v:.3,k:1},
  night:{t:[.8,.88,1.1],e:.78,s:[0,.012,.085],h:[.02,.005,-.01],c:1.08,a:.8,v:.4,keep:1},
  space:{t:[.95,.98,1.05],s:[-.01,-.005,.035],h:[-.05,-.015,.02],c:1.18,a:.85,v:.36},
  sea:{t:[.62,.95,1.06],e:.9,s:[-.02,.04,.08],h:[-.06,.03,.03],c:1.04,a:.9,v:.42,k:1},
  dawn:{t:[.9,.9,1.08],e:.9,s:[.03,0,.08],h:[.03,-.01,.02],c:1.02,a:.85,v:.28},
  morning:{t:[1.02,1.01,.95],s:[.02,.02,0],h:[.03,.03,-.03],c:1.04,a:1.12,v:.12},
  snow:{t:[.9,.96,1.08],e:.92,s:[-.02,.01,.07],h:[-.05,-.01,.03],c:1.1,a:.78,v:.25},
  spring:{t:[1.05,.98,1.01],s:[.05,.01,.04],h:[.03,-.02,.01],c:.97,a:1.08,v:.14},
  summer:{t:[.99,1.01,1.03],s:[-.03,0,.05],h:[.03,.02,-.04],c:1.18,a:1.3,v:.18},
  autumn:{t:[1.12,.89,.82],s:[.04,-.02,-.01],h:[.06,-.02,-.05],c:1.08,a:.92,v:.3},
  love:{t:[1.07,.93,1.02],s:[.07,-.01,.05],h:[.04,-.03,.03],c:.96,a:1.08,v:.3},
  chase:{t:[.93,1.01,1.03],s:[-.05,.03,.06],h:[.06,.01,-.05],c:1.28,a:.95,v:.42},
  horror:{t:[.9,1.05,.92],s:[-.01,.06,.01],h:[-.03,.02,-.03],c:1.08,a:.55,v:.45,k:1},
  memory:{c:.92,a:.18,v:.45,p:[1.12,.98,.76],s:[.05,.03,.01],k:1},
  hospital:{t:[.95,1,1.03],e:.94,s:[-.01,.01,.04],h:[-.04,0,.01],c:1.06,a:.68,v:.14},
  office:{t:[.98,1,1.02],c:1.1,a:.92,v:.18},
  home:{t:[1.08,.97,.85],e:.93,s:[.05,.01,-.02],h:[.05,0,-.08],c:1.04,a:1.06,v:.3},
  stage:{s:[.05,-.03,.11],h:[.04,-.01,.03],c:1.18,a:1.28,v:.4},
  wedding:{t:[1.03,.99,.9],e:.96,s:[.03,.01,0],h:[.02,-.01,-.09],c:1.06,a:1.08,v:.3},
  /* 음지 */
  callcenter:{t:[.93,1.04,.92],e:.94,s:[-.01,.05,.01],h:[-.02,.05,-.04],c:1.1,a:.62,v:.34,k:.75},
  hideout:{t:[1.05,1,.84],e:1.04,s:[.02,.045,-.01],h:[.06,.02,-.07],c:1.1,a:.78,v:.38,k:.75},
  highlife:{t:[1.04,.98,.9],s:[.01,-.02,.07],h:[.05,.02,-.06],c:1.18,a:1.02,v:.46,k:.75},
  prison:{t:[.93,.98,1.04],e:.92,s:[-.01,0,.04],h:[-.04,-.01,.01],c:1.2,a:.45,v:.42,k:.75},
  casino:{t:[1.05,.97,.92],e:.93,s:[-.03,.04,-.01],h:[.1,0,-.03],c:1.2,a:1.24,v:.52,k:.75},
  military:{t:[1,.99,.85],e:.92,s:[.01,.02,-.03],h:[.04,0,-.06],c:1.16,a:.62,v:.38},
  /* 스포츠 */
  gym:{t:[1.02,1,.97],s:[-.03,0,.03],h:[.03,.01,-.02],c:1.26,a:.9,v:.34},
  court:{t:[1.07,.98,.86],s:[0,-.01,.04],h:[.08,.03,-.06],c:1.18,a:1.2,v:.28},
  field:{t:[.98,1.03,.97],s:[-.04,.02,.02],h:[.03,.04,-.04],c:1.18,a:1.34,v:.2},
  fight:{t:[1.05,.95,.93],s:[.05,-.03,-.02],h:[.06,0,-.05],c:1.34,a:.82,v:.55},
  pool:{t:[.9,1.02,1.08],s:[-.04,.03,.09],h:[-.02,.03,.05],c:1.14,a:1.22,v:.18},
  bigmatch:{s:[-.04,0,.1],h:[.1,.05,-.06],c:1.3,a:1.24,v:.46},
  /* 방송 · 촬영 */
  film:{s:[-.07,.03,.09],h:[.11,.02,-.08],c:1.18,a:1.04,v:.38},
  news:{t:[.96,1,1.06],s:[-.01,.01,.05],h:[-.02,.01,.03],c:1.14,a:.92,v:.18},
  stream:{t:[1.02,.94,1.08],s:[.04,-.04,.14],h:[-.03,.05,.07],c:1.16,a:1.3,v:.42},
  cooking:{t:[1.07,.99,.9],s:[.04,0,-.02],h:[.07,.03,-.06],c:1.1,a:1.3,v:.24},
  fashion:{s:[-.02,-.01,.01],h:[.02,0,.01],c:1.3,a:.7,v:.3},
  dressing:{t:[1.06,.96,.9],e:.92,s:[.06,0,.01],h:[.08,.03,-.07],c:1.02,a:.96,v:.42},
  audition:{t:[.94,.97,1.05],e:.88,s:[0,0,.06],h:[.02,.02,0],c:1.24,a:.74,v:.55},
  shop:{t:[1.04,1,.94],s:[.03,0,0],h:[.06,.02,-.05],c:1.08,a:1.18,v:.24},
  art:{t:[1,.99,1.02],s:[.04,-.01,.07],h:[.02,.01,-.02],c:1.12,a:1.04,v:.38},
  workshop:{t:[1.02,.99,.9],e:.95,s:[-.02,.02,.03],h:[.06,.02,-.06],c:1.18,a:.82,v:.34},
  sacred:{t:[1.05,.99,.88],e:.92,s:[.05,0,.02],h:[.07,.03,-.08],c:1.04,a:.9,v:.42}
};
/* 장면 이름 → 분위기. 위에서부터 처음 맞는 것을 쓴다. 이름은 ^…$ 로 통째로 맞춘다. */
const MOOD_RULES=[
  /* 이름만으로는 헷갈리는 장면 */
  
  ['morning','sport_run|bike_path|road|hanok_yard|playground'],
  ['day','campus'],
  ['spring','counsel_forest'],
  ['office','nurse_station|wr_factory|law_library|counsel_.*|psy_group|psy_case_conf|sm_.*|tarot|jobfair'],
  ['day','road|alley_cat|street_magic|street_acrobat|busking_street|playground|field_trip_hill|bike_path|hanok_yard|location_street|model_street|monk_(bell|lantern|grotto)|temple|travel_.*|cr_africa_charity|vet_farmcall|vet_wildrelease|vetn_sanctuary|build_.*|dig_site|arch_(dino|colossus|lost_city)|ruin_amphitheater|harbor|harbor_pier|air_base|tarmac|launch_pad|courthouse_steps|justice_plaza'],
  ['horror','film_horror|cult_(dark_rite|basement|vault)|orb_(cellar|dirty_or|fake_clinic)|tr_(snakes|traps|grave)|rs_celeb_throne'],
  ['rainnight','dead_drop|rp_stakeout|rp_typhoon_live|soc_rainy_match|ep_jdg_rain|rain_study|tr_smuggle|stakeout'],
  ['sad','funeral|memorial|gravesite|wr_funeral|ep_pol_empty|accident'],
  ['memory','ep_pol_boy|teacher_reunion'],
  /* 음지 */
  ['callcenter','vp_(basement|booth|floor|gosiwon|van|compound|parasol|locker)|rs_(oneroom|pcbang|profile_room|script_meeting|selfstudio|cafe_lesson|shutter_office|branch_center)|orb_(debt_office|errand_office|endless_floor)'],
  ['hideout','gang_(hq|turf)|mc_backroom|orb_(soup_lesson|old_van|station_recruit)|rs_(hidden_door|secret_lounge)|vp_burn|cult_drug_deal|safehouse.*|mf_tunnel'],
  ['highlife','vp_(tower|jet|island|vault|gala)|rs_(penthouse|world_hq)|orb_(throne_hall|vip_auction)|cult_boardroom|mf_(yacht|racetrack)'],
  ['prison','prison.*|lockup|detention_visit'],
  ['casino','gamble|mf_oddsroom'],
  ['sea','ocean_(floor|squid|trench|vent|whale|wreck|sub|cockpit)|oc_coral_nursery|tr_wreck|undersea_dome|polar_subglacial|nasa_neutral_buoyancy'],
  ['space','space_.*|spaceship_.*|moon_.*|film_space_epic'],
  ['dawn','hima_summit_sunrise|sw_dawn_lane|pastor_dawn|mk_dawn_chant|mc_dock|mf_sauna|oc_tidepool|orb_cold_dock|rs_parking_cash|wr_keyboard|soc_youth_pitch|mk_balwoo'],
  ['sunset','bridge_dusk|dusk_courtroom|bk_streetcourt|sky_terrace|caravan_camp|lakeside_bench|hangang|piano_lake'],
  ['festival','.*(fest|_fair|festival|sportsday|parade|circus).*|campus_fest|acro_water_circus|amuse|cult_funpark|birthdayparty|home_party|creator_unbox_party|crew_big_birthday|night_market|pl_liberation_day|airshow|trip_stage'],
  ['night','.*(night|midnight|aurora|campfire).*|ar_star_survey|idol_rooftop|cult_street_recruit|mf_(racetrack|yacht)|fd_sticker|cr_camping|cult_camp|tr_ledge|dispatch_1(12|19)|drive_in_cinema'],
  ['snow','.*snow.*|ice_.*|iceberg_bay|glacier_crossing|art_glacier|everest_.*|hima_(summit_flag|summit_photo|acclimatize)|polar_(base|blizzard|icebreaker|meteor|penguins|pole|ice_core)|kinder_christmas|spec_mountain'],
  ['spring','date_picnic|piano_blossom|park|school_pet_garden|hospital_garden|herb_garden|dv_commit_garden|kinder_farm|greenhouse|greenhouse_hall|piano_open_air|rep_cat_tree'],
  ['summer','waterpark|yacht_deck|bar_cruise|magic_cruise|cook_desert|ocean_deck'],
  ['autumn','farm_(barn|field|harvest|paddy|plot|ranch|tiller|tractor|vast|weed)|vineyard|orchard|coffee_farm|chuseok|som_harvest|rep_pumpkin|fd_(bee|farm)|cult_compound'],
  ['love','date_.*|celeb_date|piano_glass'],
  ['wedding','.*(wedding|award|awards|ceremony|medal|trophy|crown|gala|_pass|_ribbon|_signboard|inaug|_elected|graduation|chief_party|sgm_party|editor_party|minister_party|retire).*|celeb_wed|hair_bridal|red_carpet|actor_cannes_stairs|olympic_podium|nurse_pinning|jersey_retire|grand_hotel_lobby|master_homage|fd_angel'],
  ['pool','pool_meet|olympic_aquatics|sport_(swim|legend_swim|talk_swim)|sw_.*'],
  ['bigmatch','.*(world_series|worldcup_final|nba_finals|mlb_opening|olympic_arena|mf_final|gamer_worlds|clutch_bat|buzzer_beater|dunk|postgame).*|esports|mf_(esports|skybox)|gamer_arena|tunnel_no|arena_tunnel|soc_derby_tunnel|gamer_tunnel'],
  ['fight','mf_boxing|mc_(cage|gym)|boxing_no|fight_(brawl|hit)'],
  ['court','arena_basketball|sport_(basketball|legend_basketball|talk_basketball)|bk_(timeout|freethrow)|bowling'],
  ['field','mf_field|sport_(soccer|baseball|run|legend_soccer|legend_baseball|talk_soccer|talk_baseball)|stadium_(baseball|soccer)|bb_(dugout|batting_cage)|soc_(youth_pitch|tactics_board)'],
  ['gym','academy_.*|acrobat_gym|aerial_training|sport_gym|scout_gym|locker_room|mf_locker|g_centrifuge|jet_centrifuge|trapeze_loft|equipment_gym_no|physio_no'],
  ['cooking','chef_.*|cook_(cook_no|menu_lab|world_contest|open_kitchen|prep_corner|street_cart|desert|palace|grand_banquet|omakase|service_rush)|work_kitchen'],
  ['news','.*(news|press_|_press|broadcast|typhoon_live|election_center|covid).*|radio_booth|singer_radio|president_news|tv_studio|pl_debate_stage|cult_stream|fd_homeshop|electionnight|talk_show_set|sport_talk_no'],
  ['stream','creator_.*|neon_stream_room|stream_booth|cr_(room_live|blanket_fort)|gamer_(house|coaching|mvp|pcbang|tryout|variety|retire_no)|wr_(studio|thumbnail)|work_creator|mbti'],
  ['fashion','fashion_shoot|photo_celeb|design_runway|teen_runway|ms_(profile_shoot|world_assembly)|pageant_(interview|rehearsal)|hair_show|model_studio|beauty_color_studio|actor_cannes_no|grand_pageant_final'],
  ['dressing','.*dressing.*|backstage|hair_fashion_backstage|magic_backstage|trip_room_no|actor_extras_tent|live_van'],
  ['audition','tape_studio|work_(rap|record)|rap_laundry|audition_.*|singer_audition|idol_eval|practice_room|star_practice|script_reading|interview_hall|gamer_tryout'],
  ['film','film_.*|drama_set|backlot_western|actor_.*|director_suite|greenscreen_stage|romance_set|idol_mv|rap_mv_garage|work_set|war_set|variety_set|screening_room|storyboard_room|cinema|drive_in_cinema'],
  ['stage','.*(stage|concert|theater|_arena|_worlds|symphony|runway|_show|cypher).*|idol_.*|singer_.*|cc_(idol|rap|singer)|rap_(battle|legend)|piano_(competition|cathedral|lounge_gig)|magic_(contest|tv|vanish|mirror|kids_party)|orchestra_rehearsal|esports|mf_(esports|final)|karaoke|tv_studio|variety_set|music_show|cr_(domino_arena|droneshow|fanfest)|miss_stage'],
  ['hospital','.*(hospital|clinic|_ward|dental|pharm|hanbang).*|dent_.*|dnt_.*|hanb_.*|hanm_.*|ill_.*|nurse_(head_ward|icu|nicu)|nursing_office|er_ward|op_room|phm_.*|vet|vet_.*|vetn_.*|physio_room|blooddrive|dispensary|herb_apothecary'],
  ['military','barracks|armyfield|army_.*|nco_.*|off_.*|mil_.*|sf_(brief|ceremony|jump|range|rappel|survive|yugyuk)|fire_.*|firehouse_pole|flood_rescue|forest_fire|fr_tunnel_inferno|rescue_tower|nurse_field|nrs_quake_camp|relief_airlift_apron|war_room|war_set|command_post|checkpoint_road|jet_(hangar|wing_cmd|instructor|flight_training|air_refuel)|mc_(march|range|convoy|fortress)|training_ground|obstacle_course|carrier_deck|snow_march'],
  ['chase','.*(chase|raid|spy_|escape|fight_).*|sf_(battle|bazooka|firefight|infiltrate|northraid)|gang_.*|tr_.*|crime_scene|coup_night|mc_.*|jet_(dogfight_kill|base_strike|cockpit)|film_action.*|film_epic_battle|film_kaiju|rs_.*|orb_.*|vp_.*|wr_(ambush|bush|drone)|police_raid|traffic_stop|safehouse.*|mf_(oddsroom|tunnel)|cult_(drug_deal|lasttrain)|bunker_ops|cyber_ops'],
  ['home','home|home_.*|familymeal|kidsroom|front_door|cabin|cabin_study_fireplace|ryokan_room|living_game|idol_dorm|cr_(room_live|blanket_fort)|ep_pol_home|gamer_house|kitchen_fight|creator_first_room'],
  ['home','bar_.*|.*(cafe|restaurant|bakery|pocha|bunsik|macaron|tanghulu|chocoshop|jjonku).*|barista_.*|bean_roastery|cook_(omakase|open_kitchen|prep_corner|service_rush|grand_banquet|palace)|wine_.*|champagne_caves|tea_room|pojangmacha|shop_(meat|shop)|mf_(bbq|pub)|private_dining_salon|work_(bakery|bar|kitchen)'],
  ['office','.*(office|school|class|lecture|library|study|_lab|lab_|news|law_|court|bank|firm|_ceo|ceo_|boardroom|meeting|_hq|briefing|seminar|forum).*|club_.*|acc_.*|fin_.*|dev_.*|teacher_.*|principal_.*|kinder_.*|police.*|prison.*|pl_.*|pol_.*|diplo_.*|ep_.*|psy_.*|eng_.*|en_.*|design_.*|lockup'],
  /* 위에서 안 잡힌 장면: 운동 · 가게 · 예술 · 방송 · 작업장 · 경건, 그리고 남는 것 */
  ['shop','shop_.*|mall|airport|petshop|cafe.*|boardcafe|bar_.*|beauty_.*|barber_.*|hair_.*|restaurant|drink_.*|hunting_bar|kennel|photobooth|work_(salon|florist|tattoo)|stray_dog_shelter|train_station|subway|last_train|dining_car|aircraft_(cabin|galley)|atrium_lift|alley|smoke_alley|vinyl_plant'],
  ['art','attic_studio|work_photo|art_.*|own_museum|hall_of_fame|.*gallery.*|dance_studio|piano_.*|work_(atelier|studio|interior|writer)|darkroom|illusion_prop_shop|magic_(bar|cvs|workshop)|acro_.*|rap_(mural|rooftop|underpass)|herbal_pavilion|champagne_caves|planetarium_hall|ar_rock_rubbing|arch_(golden_tomb|shipwreck)|som_.*|ambassador_residence'],
  ['workshop','factory_line|warehouse|fd_.*|work_(carpentry|garage|work_no|fire|farm|zoo|lab)|work_(carpentry|garage|fire|farm|zoo)|equipment_room|evidence_room|grading_bay|gold_vault|.*tunnel.*|cave_.*|delivery_run|apt_carry|polar_garage|mobile_vet_truck|data_center_aisle|archive_stacks|expedition_hold|hima_gear_check|flight_(gear_room|simulator)|training_tower_yard|nasa_engine_test|control_tower|mission_control|decode_room|sp_tail_drill|farm_(smart|contract_export|contract_hall)|bean_roastery|lighthouse_cliff'],
  ['sacred','cathedral|church|zenhall|mk_.*|monk_.*|pastor_.*|cult.*|hanok_.*'],
  ['hospital','ambulance_bay|nrs_.*|ward_round|psych_center'],
  ['chase','wr_(accident|apology|delete|kingdom|street|thumbnail|trial)'],
  ['shop','dubaichoco_shop|crew_(layover|big_service)'],
  ['wedding','podium'],
  ['office','poster_session|crew_.*|club|work_(dev|law)|detention_visit|dv_.*|house_view|field_camp|rooftop|rooftop_summit|rp_giant_press|spec_tanker|astro_celebrate|bff_hang|rep_seagull|conservatory_piano|ocean_pilot_party|spec_halo|gamble|negotiation.*|.*_room|.*_hall|assembly|consulate|embassy.*|summit_hall|treaty_signing|un_assembly|border_check|audit_site|chairman|coworking_loft|demo_day|garage_startup|startup_unicorn|stock_up|trading_floor|work_(corp|fin|gov)|mbti|volunteer|blooddrive|nursery|daycare|patrol']
].map(([m,p])=>[m,new RegExp('^(?:'+p+')$')]);
const moodCache={};
function moodOf(key){
  if(moodCache[key])return moodCache[key];
  const r=MOOD_RULES.find(([,re])=>re.test(key));return moodCache[key]=r?r[0]:'base'}
/* 🔦 어두운 밤 장면에서는 사람만 제 색으로 살짝 빛나게 한다(배경은 그대로). 물건과 재질을 같이 쓰므로 사람용 재질을 따로 만들어 바꿔 끼운다 */
const LIFT_OF={night:.42,rainnight:.34};
const liftCache={};
function liftMat(m,k){
  if(!m||!m.isMeshLambertMaterial||m.userData.lift)return m;
  const id=m.uuid+'|'+k;let c=liftCache[id];
  if(!c){c=liftCache[id]=m.clone();c.userData={lift:1,from:m};
    if(m.vertexColors)c.emissive.setRGB(k*.3,k*.3,k*.3);else{c.emissive.copy(m.color).multiplyScalar(k);if(m.map)c.emissiveMap=m.map}}
  return c}
function liftPeople(root,mood){
  const k=window.__LIFT_OFF?0:LIFT_OF[mood]||0;
  const paint=m=>{if(!m.isMesh||Array.isArray(m.material))return;const src=m.material.userData.from||m.material,want=k?liftMat(src,k):src;if(m.material!==want)m.material=want};
  const walk=o=>{if(!o.visible)return;if(o.userData.person){if(k||o.userData.liftK){o.userData.liftK=k;o.traverse(paint)}return}for(const c of o.children)walk(c)};
  walk(root)}
const gradeOver=new THREE.Scene();   // 색보정을 받지 않고 위에 따로 그리는 것(주인공 화살표)
const gradeQuad=(()=>{
  const u={map:{value:null},tint:{value:new THREE.Vector3()},post:{value:new THREE.Vector3()},sh:{value:new THREE.Vector3()},hi:{value:new THREE.Vector3()},ex:{value:1},keep:{value:0},con:{value:1},sat:{value:1},vig:{value:0}};
  const mat=new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform sampler2D map;uniform vec3 tint,post,sh,hi;uniform float ex,keep,con,sat,vig;varying vec2 vUv;
      void main(){vec3 W=vec3(.2126,.7152,.0722),c=texture2D(map,vUv).rgb;float L=dot(c,W);
        c*=1.+(tint-1.)*(1.-keep*smoothstep(.55,.9,L));
        c*=1.+(ex-1.)*(1.-smoothstep(.6,.95,L));
        L=dot(c,W);c+=sh*(1.-smoothstep(0.,.5,L))+hi*smoothstep(.5,1.,L);
        c=(c-.5)*con+.5;L=dot(c,W);c=L+(c-L)*sat;c*=post;
        c*=1.-vig*smoothstep(.45,1.,length(vUv*2.-1.)/1.414);
        gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
  const scene=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);q.frustumCulled=false;scene.add(q);
  return{scene,cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),u,tex:null,w:0,h:0,size:new THREE.Vector2(),at:new THREE.Vector2(),mood:''}})();
function gradeSet(id){
  const m=MOODS[id]||MOODS.base,k=m.k||.5,u=gradeQuad.u,mix=(v,d)=>d+((v===undefined?d:v)-d)*k;
  const t=m.t||[1,1,1],p=m.p||[1,1,1],s=m.s||[0,0,0],h=m.h||[0,0,0];
  u.tint.value.set(mix(t[0],1),mix(t[1],1),mix(t[2],1));u.post.value.set(mix(p[0],1),mix(p[1],1),mix(p[2],1));
  u.sh.value.set(s[0]*k,s[1]*k,s[2]*k);u.hi.value.set(h[0]*k,h[1]*k,h[2]*k);
  u.ex.value=mix(m.e,1);u.keep.value=m.keep||0;u.con.value=mix(m.c,1);u.sat.value=mix(m.a,1);u.vig.value=(m.v||0)*(.5+.5*k);
  gradeQuad.mood=id}
/* 화면에 막 그린 3D 를 그대로 복사해 색만 바꿔 덮어 그린다(계단 현상 방지가 그대로 남는다) */
function gradeDraw(id){
  if(!GRADE_ON)return;const G=gradeQuad;renderer.getDrawingBufferSize(G.size);const W=G.size.x,H=G.size.y;if(!W||!H)return;
  if(W!==G.w||H!==G.h){if(G.tex)G.tex.dispose();G.tex=new THREE.DataTexture(null,W,H,THREE.RGBFormat);G.tex.minFilter=G.tex.magFilter=THREE.LinearFilter;G.u.map.value=G.tex;G.w=W;G.h=H}
  if(G.mood!==id)gradeSet(id);
  renderer.copyFramebufferToTexture(G.at,G.tex);renderer.render(G.scene,G.cam)}
/* 확인용: 끄고 켜기 · 지금 분위기 · 그래픽 오류 · 한 번 덮어 그리는 데 걸린 시간 */
window.__grade={on:v=>{if(v!==undefined)GRADE_ON=v?1:0;return GRADE_ON},mood:()=>gradeQuad.mood,
  cost:()=>{const gl=renderer.getContext(),px=new Uint8Array(4),wait=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px),on=GRADE_ON,id=gradeQuad.mood||'base';GRADE_ON=1;gl.getError();
    wait();const t=performance.now();for(let i=0;i<60;i++){gradeDraw(id);wait()}const a=performance.now();for(let i=0;i<60;i++)wait();const b=performance.now();GRADE_ON=on;return{ms:((a-t)-(b-a))/60,err:gl.getError()}}};
