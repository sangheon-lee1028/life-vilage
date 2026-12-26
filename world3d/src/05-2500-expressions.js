/* 😊 장면마다의 표정. 새 장면을 만들면 여기에도 적는다.
 *  글자: n 무표정 · h 기쁨 · s 슬픔 · t 지침 · a 화남 · r 오만 · u 놀람
 *  '주인공/주변' — 주변 글자가 여러 개면 사람마다 차례로 돌아가며 짓는다. 적지 않은 장면은 모두 무표정. */
const XL={n:'neutral',h:'happy',s:'sad',t:'tired',a:'angry',r:'arrogant',u:'surprised'};
const XSCENE={};
const xadd=(spec,keys)=>keys.split(/\s+/).forEach(k=>{if(k)XSCENE[k]=spec.split('/')});

/* ── 기쁜 자리 ── */
xadd('h/h','banquet_hall familymeal birthdayparty petshop volunteer home_party date_cafe date_picnic bff_hang trip_stage trip_room school_booth school_stage graduation chuseok campus_fair club_band club_volunteer club_cook club_animal date_tower2 olympic_arena macaron_shop tanghulu_shop dubaichoco_shop dujjonku_shop scholarship_hall apt_carry stream_booth music_show busking_street fan_meeting travel_kr travel_jp travel_cn travel_eu travel_eg travel_us travel_ru travel_br travel_au travel_g1_kr travel_g1_jp travel_g1_cn travel_g2_eu travel_g2_us travel_g2_au travel_g3_eg travel_g3_ru travel_g3_br karaoke restaurant club wedding home_newly nursery kidsroom daycare date_river date_gallery ');
xadd('h/h','sf_ceremony stock_up campus_fest work_photo work_creator office_crush beauty_salon cc_rap cc_idol cc_singer cc_fest chef_tv photo_wedding photo_celeb miss_stage tv_studio ocean_deck red_carpet everest_summit vineyard coffee_farm celeb_date celeb_wed tea_room sky_terrace wine_tasting champagne_caves intro_stage kennel herb_garden army_bbq aircraft_galley romance_set greenhouse orchard ambassador_residence worldcup_trophy hall_of_fame jersey_retire grand_pageant_final press_event circus_gala festival_palace master_homage own_museum psych_hospital dental_own dental_hq dental_hospital hanbang_own hanbang_hospital hanbang_director vet_own vet_center vet_group pharma_own pharma_chain pharma_company nursing_office mp_elected president_news fin_deal fin_ceo acc_partner acc_ceo');
xadd('h/h','dev_launch_control startup_unicorn eng_lab_unveil eng_factory_rollout build_topping build_bridge build_tower_plaza hima_summit_flag hima_summit_photo hima_summit_sunrise crew_big_birthday crew_layover crew_hq_party art_solo_exhibit art_rep_party pol_inauguration pol_office principal_assembly principal_graduation principal_lunch cook_street_cart news_editor_party news_ceo_rooftop design_facade design_expo design_ceo_party creator_mega_studio creator_silver creator_gold creator_ceo piano_lounge_gig piano_open_air piano_symphony piano_award singer_audition singer_stadium singer_awards singer_walk_of_fame singer_olympic sport_talk_soccer sport_talk_baseball sport_talk_basketball sport_talk_swim barista_roastery barista_medal barista_expo barista_world barista_ceo gamer_variety gamer_mvp rap_festival rap_label rap_mural rap_rooftop idol_dome som_service som_contest som_harvest som_chateau hair_bridal hair_brand farm_weed farm_paddy farm_harvest farm_ranch farm_smart');
xadd('h/h','kinder_sportsday kinder_graduation kinder_recital kinder_farm kinder_my_open kinder_christmas kinder_foundation kinder_union_entrance kinder_rainy kinder_lunch space_meal astro_celebrate space_station spaceship_return space_welcome space_call polar_pole polar_chief_party ocean_pilot_party law_judge_appoint med_chief_party psy_center_open dent_ribbon dent_network hanb_signboard vet_wildrelease vet_rescue_open pharm_100th pharm_launch nurse_pinning rap_club_show teacher_field_trip teacher_festival actor_hollywood_set actor_open_cinema singer_rooftop_live singer_beachfest police_chief_party fire_chief_party law_chief_party diplo_minister_party spy_director_party sport_legend_soccer sport_legend_baseball sport_legend_basketball sport_legend_swim art_rooftop art_cafe_show art_cosmos cr_room_live cr_camping cr_fanfest design_popup');
xadd('h/h','pastor_cantata pastor_crusade pastor_dedication pastor_crystal pastor_campfire pastor_breadtruck pastor_island ms_world_assembly ms_palace_gala mil_sgm_party mil_csm counsel_bus diplo_treaty acc_award fin_street art_mural acc_nation fin_bell hair_perm_day hair_volunteer hair_worldcup teacher_reunion cook_menu_lab dev_keynote dev_billion build_sky555 build_seabridge build_megadome rep_cat_tree rep_pumpkin polar_penguins som_balloon bar_flagship bar_plaza bar_cruise farm_contract_hall farm_contract_export design_finale psy_campaign bar_latte gamer_house piano_blossom piano_lake piano_glass singer_fansign singer_radio soc_youth_pitch soc_wc_parade bb_postgame_water bb_mlb_opening idol_rooftop idol_airport actor_cannes_stairs cr_africa_charity pl_campaign_truck pl_liberation_day ep_jdg_open ep_pol_home hanm_congress hanm_medical_town vetn_hydro_rehab vetn_sanctuary phm_counsel phm_factory dnt_nobel dnt_hospital_ship ms_global_parade');
xadd('n/nh','rooftop_summit conv_night');xadd('n/n','atrium_lift');xadd('t/t','last_train');xadd('h/hn','greenhouse_hall');
xadd('n/nh','radio_booth coworking_loft');xadd('n/n','court_corridor');xadd('h/hn','hospital_garden lecture_courtyard');
xadd('n/nh','yacht_deck tv_dressing');xadd('h/hn','festival_field drive_in_cinema');xadd('n/n','lakeside_bench');
xadd('n/nh','hanok_yard farm_barn');xadd('t/t','hackathon_hall');xadd('h/hn','aurora_camp');xadd('n/nh','neon_stream_room');
xadd('n/n','ryokan_room archive_stacks');xadd('h/hn','toy_dental night_market');xadd('n/n','harbor_pier');xadd('n/nh','attic_studio dining_car');
xadd('t/t','bunker_ops');xadd('h/hn','ruin_amphitheater backlot_western');xadd('h/h','field_trip_hill');xadd('h/h','tape_studio rain_study');xadd('h/hn','carrier_deck');xadd('t/t','night_precinct');xadd('t/t','skyline_boardroom night_pharmacy');xadd('h/h','award_afterparty herbal_pavilion');xadd('t/t','newsroom_floor handson_lab');xadd('h/hn','ice_core_camp');xadd('h/h','bridge_dusk vinyl_plant');
xadd('h/h','garage_startup ocean_kids_clinic');xadd('t/t','embassy_hall');xadd('h/hn','courthouse_steps');xadd('t/t','grading_bay data_center_aisle curtain_bay_room private_dining_salon');xadd('h/h','audition_blackbox opening_ceremony_site beauty_color_studio conservatory_piano');xadd('h/hn','illusion_prop_shop training_tower_yard');xadd('h/nh','cabin_study_fireplace school_pet_garden');
xadd('h/nh','laundromat_night');
xadd('h/nh','glacier_crossing arena_tunnel bean_roastery');xadd('t/t','undersea_dome');xadd('h/hn','flight_gear_room');
xadd('h/nh','tiered_lecture_hall');xadd('t/t','nurse_station_night dusk_courtroom');
xadd('h/nh','caravan_camp mobile_vet_truck');xadd('h/hn','checkpoint_road');
xadd('h/nh','lighthouse_cliff poster_session herb_apothecary school_gym');xadd('t/t','dream_clinic live_van cave_dig');xadd('h/hn','night_bench_hall pojangmacha');xadd('h/h','treaty_signing');
xadd('h/nh','grand_hotel_lobby reading_hall barber_vintage');xadd('t/t','ambulance_bay evidence_room safehouse_cipher');xadd('h/hn','control_tower trapeze_loft');xadd('h/h','expedition_hold firehouse_pole');
xadd('h/nh','director_suite');
xadd('h/hn','creator_first_room stray_dog_shelter');xadd('h/h','creator_unbox_party');xadd('t/t','overseas_clinic_tent relief_airlift_apron');xadd('n/nh','pilot_briefing_class interview_hall');xadd('t/t','mediation_room');
xadd('h/nh','talk_show_set');
xadd('h/nh','gold_vault museum_gala');xadd('n/nh','planetarium_hall');
xadd('h/nh','teacher_suneung pl_dongne_meeting police_commissioner fire_chief_hq psych_center art_gallery pol_street summit_hall');
xadd('h/hu','bowling magic_stage airshow circus_tent podium mbti magic_kids_party magic_cruise fin_ipo eng_rocket eng_fusion cr_droneshow acro_water_circus gamer_worlds gamer_arena bk_allstar_dunk sw_world_record acro_firemarket magic_cvs magic_mirror magic_vanish cr_domino_arena oc_tidepool');
xadd('h/uh','magic_bar magic_tv magic_theater street_magic street_acrobat launch_pad ocean_whale polar_aurora eng_hyperloop vetn_elephant variety_set nba_finals arch_golden_tomb arch_lost_city arch_colossus crowning_ceremony');
xadd('h/hhn','sportsday hunting_bar club_sports aircraft_cabin crew_big_service');
xadd('h/hht','drink_pocha pocha');
xadd('h/hn','campus school_cafeteria crew_big_safety crew_safety');
xadd('h/n','living_game date_gallery2 work_record hair_shampoo nurse_nicu');
xadd('h/hs','gamer_retire nco_retire ms_crown_pass dnt_kids film_awards art_master_tribute idol_10th idol_no1_trophy');

/* ── 일터·공부: 차분한 자리 ── */
xadd('n/h','shop_shop vet work_kitchen work_bakery work_bar work_florist work_tattoo work_zoo work_garage work_carpentry work_interior work_farm work_salon work_writer shop_meat shop_conv shop_cafe airport bank_branch pharmacy concert_hall cook_grand_banquet cook_open_kitchen phm_first_dispense build_hanok counsel_sandplay counsel_forest cook_omakase hair_sageuk hair_academy bar_cupping piano_cathedral rap_laundry gamer_tunnel bb_dugout psy_keynote script_reading circus_wagons film_set film_indie_alley film_short_cafe hima_gear_check study_cafe studygroup pageant_rehearsal sport_baseball sport_basketball sport_swim');
xadd('n/nt','library study_room school_high school_exam lecture cram_school office work_corp work_dev work_gov work_news work_studio work_lab work_fin work_law law_firm science_study decode_room detective_office audit_site acc_inventory news_press_hall design_print_check nurse_head_ward art_big_studio');
xadd('n/nu','science_lab club_science cafe_champ press_conf mission_control cyber_ops crime_scene dispatch_112 dispatch_119 archaeo_seminar proto_lab trading_floor magic_contest hair_exam teacher_open_class sp_tail_drill en_bridge_contest hanm_acu_practice som_nose');
xadd('n/nr','negotiation negotiation_room audition_room piano_competition gamer_tryout');
xadd('n/ns','waiting_room hanbang_clinic dental_consult hanbang_consult vet_consult ward_round pastor_dawn counsel_crisis_line counsel_athlete psych_clinic');
xadd('n/na','police police_hq fin_command border_check traffic_stop');
xadd('n/nas','court tax_office consulate ep_jdg_court pol_assembly');
xadd('n/n','clinic home_share church cathedral temple zenhall club_book practice_room piano_studio');
xadd('n/ha','gamer_pcbang');

/* ── 힘들고 지친 자리 ── */
xadd('t/t','moving hima_acclimatize cook_prep_corner polar_blizzard acc_season design_night_desk psy_sleep_lab rp_stakeout actor_extras_tent nco_night_guard spec_mountain');
xadd('t/at','sf_yugyuk obstacle_course cook_service_rush nco_flood bk_timeout');
xadd('t/ta','armyfield academy_track mil_trench mil_pt army_run');
xadd('t/tn','sport_run factory_line locker_room');
xadd('t/th','star_practice everest_base polar_base som_icewine idol_dorm dv_hackathon farm_vast');
xadd('t/n','sport_gym delivery_run school_service home_goshiwon smoke_alley stakeout dance_studio physio_room field_camp sf_survive pharm_night rp_giant_press nco_gop bb_batting_cage sw_dawn_lane sw_altitude_camp sw_open_water jet_centrifuge academy_gym cook_desert');
xadd('t/a','build_trainee build_roadside');
xadd('t/s','nrs_isolation nurse_icu');
xadd('t/st','nrs_call_bells');
xadd('t/su','nrs_quake_camp');

/* ── 아프고 슬픈 자리 ── */
xadd('t/n','ill_appendix ill_flu ill_gastro ill_allergy ill_dental ill_pox ill_ear ill_chest ill_eye');
xadd('t/s','ill_faint hospital_ward');
xadd('t/ts','cult_camp cult_compound cult_basement');
xadd('s/s','school_suspend prison prison_old prison_alone prison_letter prison_visit detention_visit ep_pol_empty memorial funeral');
xadd('s/as','lockup');
xadd('s/nna','school_committee');
xadd('s/n','counsel_room counsel_school');
xadd('s/snh','psy_group');
xadd('n/snh','counsel_circle');
xadd('n/sn','counsel_idol');
xadd('n/s','counsel_president ep_jdg_rain ep_pol_boy');
xadd('n/nts','hospital');

/* ── 화나고 맞서는 자리 ── */
xadd('a/au','fight_hit fight_brawl war_set film_epic_battle film_epic_chase police_raid fire_inferno forest_fire fr_tunnel_inferno');
xadd('a/u','fight_stab');
xadd('a/a','film_action_car film_action sf_battle sf_firefight sf_bazooka sf_northraid gang_bridge_war gang_port_clash jet_dogfight_kill');
xadd('a/arn','club_debate pl_debate_stage');
xadd('a/nan','anger_class');
xadd('a/at','training_ground soc_rainy_match');
xadd('a/an','prison_gang coup_night soc_derby_tunnel');
xadd('a/u','fire_scene');
xadd('a/hua','worldcup_final');
xadd('s/a','ep_jdg_pressure');
xadd('n/an','mil_range prosecutor_room ep_pol_chief jet_instructor off_cadet_drill off_bunker rescue_tower');

/* ── 거만한 자리 ── */
xadd('r/hn','model_street');
xadd('r/n','model_studio chairman fashion_shoot ms_profile_shoot');
xadd('r/h','teen_runway hair_show design_runway idol_mv rap_legend');
xadd('r/hu','rap_battle');
xadd('r/hr','work_rap');
xadd('r/rh','rap_cypher rap_mv_garage rap_underpass');
xadd('r/ra','gang_hq gang_turf');
xadd('r/nr','gang_ceremony');
xadd('r/r','cult_boardroom cult_vault');
xadd('r/rn','cult_drug_deal');
xadd('r/ns','cult_dark_rite');

/* ── 놀란 자리 ── */
xadd('u/u','film_horror film_kaiju ocean_floor space_walk space_ufo moon_surface ice_cave aurora_field iceberg_bay cave_tomb tightrope_stage nasa_engine_test spaceship_ascent space_aurora ocean_wreck ocean_squid teacher_volcano polar_meteor arch_dino arch_crown kinder_fire_drill acro_skywalk rp_typhoon_live nrs_blackout_or design_vrui jet_escape en_shake_table');
xadd('u/nu','film_space_epic dig_lab ocean_trench polar_subglacial ocean_vent arch_shipwreck ar_star_survey en_crash_test phm_research art_glacier');
xadd('u/h','rep_seagull moon_explore moon_base art_immerse');
xadd('u/us','accident crew_turbulence crew_big_turbulence diplo_evac flood_rescue er_ward');
xadd('u/un','crew_emergency crew_big_emergency news_election_center');
xadd('u/uh','electionnight bk_buzzer_beater');
xadd('u/utsh','dev_war_room');
xadd('u/su','fin_crash vetn_night_er psy_er_night');
xadd('u/s','covid_news');
xadd('u/n','sf_jump g_centrifuge prison_escape gamble');
xadd('u/nr','idol_eval');
xadd('u/nt','cult_lasttrain');
xadd('u/tu','dv_bug_zoo');
xadd('n/u','ocean_sub diplo_cable fin_vault');

/* ── 그 밖 ── */
xadd('n/hnn','school');
xadd('n/nhna','pcbang');
xadd('n/hnsn','cult');
xadd('n/hn','cult_street_recruit jobfair cult_pyramid');
xadd('n/h','cult_stream cult_funpark');
xadd('n/hs','cult_offering');
xadd('n/nna','assembly');
xadd('n/nat','prison_yard');
xadd('t/tn','prison_work');
xadd('n/ahsu','club_theater');
xadd('n/asu','film_period drama_set');
xadd('n/sau','theater_stage');
xadd('n/nau','chef_contest cook_world_contest');
xadd('n/nua','acc_warroom war_room');
xadd('n/hun','art_auction');
xadd('n/su','dental_clinic');

/* ── 놀러 간 곳·구경꾼이 있는 곳 ── */
xadd('h/h','hangang photobooth amuse boardcafe mall park playground waterpark date_book olympic_podium world_series');
xadd('h/hu','cinema club_film');
xadd('n/h','club_art blooddrive lobby esports stadium_soccer stadium_baseball arena_basketball pool_meet olympic_aquatics school_hall scout_gym work_set work_atelier gamer_coaching bb_clutch_bat bk_streetcourt design_moodboard hanm_herb_lesson design_clay');
xadd('t/t','warehouse subway');
xadd('t/n','barracks prison_study sf_range jet_flight_training sw_start_block kinder_nap teacher_trip_night spec_halo sf_rappel fire_station');
xadd('n/nt','club_coding rooftop teacher_office som_study calm_room psy_case_conf');
xadd('n/s','gravesite');
xadd('u/h','alley nasa_neutral_buoyancy');
xadd('h/n','home_oneroom home_jeonse hair_practice');

/* ── 🕵️ 장기매매 브로커 ── */
xadd('n/r','orb_errand_office');xadd('u/r','orb_night_delivery');xadd('r/sn','orb_station_recruit orb_fake_clinic');xadd('s/ra','orb_debt_office');
xadd('n/an','orb_cold_dock');xadd('s/sn','orb_old_van');xadd('n/rh','orb_soup_lesson');xadd('r/s','orb_cellar orb_endless_floor');
xadd('n/rs','orb_dirty_or');xadd('r/as','orb_night_port');xadd('r/hr','orb_vip_auction');xadd('r/sa','orb_throne_hall');
/* ── 💌 로맨스 스캠 ── */
xadd('n/n','rs_pcbang');xadd('t/n','rs_oneroom');xadd('n/rh','rs_cafe_lesson');xadd('h/h','rs_selfstudio');xadd('r/h','rs_profile_room');
xadd('n/ar','rs_shutter_office');xadd('r/rh','rs_script_meeting');xadd('h/n','rs_parking_cash');xadd('u/r','rs_hidden_door');xadd('r/tsa','rs_branch_center');
xadd('r/s','rs_penthouse rs_secret_lounge rs_celeb_throne rs_world_hq');
/* ── ⚽ 승부조작 ── */
xadd('n/na','mf_field');xadd('n/hr','mf_pub');xadd('h/h','mf_bbq');xadd('s/ns','mf_locker');xadd('n/rn','mf_tunnel');xadd('r/nr','mf_sauna');xadd('a/au','mf_boxing');
xadd('u/hsu','mf_racetrack');xadd('n/su','mf_esports');xadd('r/rh','mf_oddsroom');xadd('r/hs','mf_yacht');xadd('r/rs','mf_skybox');xadd('r/s','mf_trophy');xadd('r/su','mf_final');
/* ── 🪖 용병 ── */
xadd('t/a','mc_gym');xadd('h/ha','mc_paintball');xadd('n/n','mc_range mc_heli');xadd('t/t','mc_march');xadd('n/ar','mc_dock mc_backroom');xadd('a/ahu','mc_cage');
xadd('a/aut','mc_jungle');xadd('n/nau','mc_convoy');xadd('n/na','mc_rooftop');xadd('a/au','mc_train');xadd('r/sa','mc_fortress');xadd('r/as','mc_warfield');
/* ── 📞 보이스피싱 ── */
xadd('n/n','vp_locker');xadd('s/t','vp_gosiwon');xadd('n/nt','vp_booth vp_basement');xadd('r/h','vp_parasol vp_vault vp_tower vp_gala');xadd('n/nh','vp_van');
xadd('r/hts','vp_floor');xadd('r/s','vp_compound');xadd('a/su','vp_burn');xadd('r/au','vp_jet');xadd('r/ts','vp_island');
/* ── 📹 사이버 렉카 ── */
xadd('r/n','wr_keyboard');xadd('r/a','wr_street');xadd('r/s','wr_thumbnail wr_funeral wr_apology wr_kingdom');xadd('r/u','wr_bush');xadd('n/su','wr_accident');
xadd('r/h','wr_studio');xadd('a/su','wr_ambush');xadd('r/as','wr_delete wr_trial');xadd('r/t','wr_factory');xadd('r/au','wr_drone');
/* ── ⛏️ 도굴꾼 ── */
xadd('u/a','tr_ledge');xadd('n/nu','tr_grave');xadd('a/au','tr_shaft');xadd('t/ta','tr_tunnel');xadd('u/u','tr_blast tr_snakes tr_boulder tr_wreck');
xadd('u/au','tr_traps tr_smuggle tr_lava');xadd('h/ar','tr_colossus');xadd('h/ah','tr_emperor');xadd('r/hru','tr_market');
/* ── 🍯 가짜 식품업자 ── */
xadd('r/nh','fd_repack');xadd('h/h','fd_door fd_angel fd_farm fd_homeshop');xadd('r/n','fd_sticker');xadd('r/u','fd_sesame');xadd('r/h','fd_bee');
xadd('u/au','fd_rats');xadd('n/nu','fd_inspect');xadd('r/t','fd_factory');xadd('a/u','fd_escape');xadd('r/hu','fd_award');xadd('r/s','fd_empire');

/* ── 📖 이야기 장면(evN_선택번호): '선택1·2·3·결과 때의 주인공/주변' ── */
const XEV=`1:nhhh/h 2:tnnn/n 3:nnth 4:snnn 5:nhnh/h 6:nhnh/h 7:hnhh/h 8:nnhh 9:anrh/h 10:hhsh/h 11:hnnh/h 12:tnnn 13:annh/h 14:annh 15:nnnh/h 16:annh/h
17:nnnn 18:hhnh/h 19:nnsn 20:hnas 21:nnhn 22:nhtn/h 23:hnhh/h 24:nsnn 25:hnhh/h 26:hhnh/s 27:hhhh/h 28:rnnh/h 29:nhna/n 30:hnth 31:hnsn 32:nnur 33:nhnu
34:nnnh/s 35:ssnn/n 36:nnnn/s 37:hhnh/h 38:tnhh 39:nhnh/h 40:nnhn/s 41:hnnh/h 42:annu/u 43:hhnh 44:hhnh/h 45:nnhn 46:tnnt/t 47:tnnt/n 48:nnhh/h 49:hhnh
50:hhnh 51:hhsh/h 52:hhnh 53:nnrn 54:hnnh 55:annn/s 56:nhsh/h 57:nnhh/s 58:nnnn/s 59:nnnh 60:hnnh 61:nnrn 62:nnnu/s 63:hnhh/h 64:hnnh/h 65:nnth
66:nhnh/h 67:hnnh/h 68:nnnh/h 69:nhnn 70:hnhh 71:hhsh/h 72:nsnn 73:nnnn/s 74:nhnh 75:hnhh/h 76:nnhn/s 77:nnhn 78:nnrn 79:nnsn/t 80:hnhh/h 81:hnhn 82:hnnh
83:hhnn 84:hnhh/h 85:nnnn 86:nhnn 87:nhnh/h 88:nhhn/h 89:hhsh/h 90:annn/s 91:hnhh/h 92:hnsh/h 93:annn/s 94:sssn/s 95:nnnh 96:hnnh/h 97:nnnn 98:nhhh
99:nhhh/u 100:nnnn/s 101:nnnh 102:nhsh 103:nsnn/s 104:hnnh/h 105:nhnh/h 106:sssh/s 107:nnhh 108:nhnh/h 109:nnnh/h 110:nhnh/h 111:unnn 112:hhsh/h
113:nnnn/s 114:hnnh 115:hnnh 116:nsnn/t 117:hnsn/n 118:nnnn/t 119:snsn/s 120:hnsn/s 121:hnnn 122:nnnn/s 123:nnnn/s 124:nnss/s 125:hnnh 126:tttn 127:nnnn/s
128:nhnh/h 129:nnnh/h 130:nhnh/h 131:nnnn 132:nnnn 133:hnhh/h 134:nnhh/h 135:nnnn/t 136:hhhh 137:nntn/n 138:nnrn 139:ssnn/s 140:hnhh/h 141:nnnn 142:hnnh/h
143:nnrn 144:ttnt/t 145:nnnn 146:nhnh/h 147:hhhh/h 148:nnuu 149:hhnh/h 150:hnrh/h 151:nnsh/h`;
XEV.split(/\s+/).forEach(x=>{const [n,v]=x.split(':');if(!v)return;const [m,o]=v.split('/');for(let j=0;j<4;j++)XSCENE['ev'+n+'_'+j]=[m[j],o||'n']});

/* ── 🏠 집·부대 사건 연출: 장면이 아니라 하는 일(act) 이름으로 고른다 ── */
xadd('a/n','he_fight');xadd('u/n','he_spam');xadd('h/h','he_pass he_px he_buddy');xadd('u/n','he_spend');xadd('t/n','he_tests he_night he_resume he_book he_watch');
xadd('s/n','he_cut he_dun he_grade he_fade he_envy he_loan he_kid he_call');xadd('u/n','he_sold');xadd('h/n','he_ours he_album he_abroad he_lecture');xadd('n/n','he_quiet');
xadd('t/n','he_cramp');xadd('h/h','he_leave');xadd('s/a','he_hazing');xadd('h/u','he_junior');xadd('n/n','he_officer');
xadd('s/n','he_news he_fired he_balance he_rainwin he_seize he_reject he_petbye he_group he_wage he_fake he_comfort');xadd('t/n','he_sleepless');xadd('h/n','he_wet he_newphone he_latevideo he_oldfriend he_radio he_videocall he_sub100');xadd('u/n','he_typhoon he_crack he_laptop');

/* 학교 사건 전용 방 */
xadd('n/h','sm_doze');xadd('s/n','sm_fee sm_gone sm_left sm_newschool');xadd('s/h','sm_tease sm_target sm_secret');xadd('s/hhs','sm_gang');   /* 셋째는 당하는 아이 */xadd('n/n','sm_talk sm_group sm_tube sm_bigdoze sm_caught sm_late sm_sugfail');
xadd('h/h','sm_elect sm_front sm_pepero sm_roll sm_borrow sm_aircon sm_seat sm_earphone sm_sugok');

/* 학교 화면에서 옮긴 사건 */
xadd('h/h','tj_class tj_hall');xadd('t/n','tj_office tj_desk tj_acad st_night st_acad');xadd('n/s','tj_talk');xadd('h/h','tj_counsel');xadd('h/n','he_schol');xadd('n/n','st_prof');xadd('t/n','st_study');xadd('u/n','tj_door');xadd('h/h','tj_news tj_cheer st_thanks');xadd('s/n','st_reject st_gim');

/* ── 하는 일(act)에 따른 주인공 표정: 장면 표정보다 먼저 ── */
const XACT={};
[['h','marry confess proposal anniversary csatdone visit dischargecal petadopt blind homeparty birthday gradfamily gradfriends gradletter hunting datecafe confess stockup sfmedal'],
 ['s','sad dropout cheat bullied dvhome prison police court runaway funeral memorial heartfelt drama stockdown schoolsuspend hermit'],
 ['a','murder hit bully angerclass sneakers'],['t','overtime moveout babycry snowwork sfsurvive'],['u','scam scamcall typhoon disappear vanish gamble']
].forEach(([e,k])=>k.split(' ').forEach(a=>XACT[a]=e));

/* ── 말풍선 대사: 그 말을 하는 사람의 표정 ── */
const XLINE={};
[['s','살려 주세요!|집에 애가…|뭐든 할게요!|갚을게요…|보내 주세요!|살려 주십시오!|용서를…|살려 줘요…|무서워…|잘못했어요…|한 번만 봐주세요|잘못했습니다…|시키는 대로…|정말 잘못했어요|용서해 주세요|뭐든 하겠습니다|한 번만 기회를…|잘못했습니다!|눈감아 주세요…|제가 책임지죠…|선발 빠질게요…|메달 드릴게요|비밀로 해 주세요|질게요…|영웅이었는데…|살려 주시오|두 배 주겠소!|철수하겠습니다…|항복이다!|못 당하겠소…|꼭 채울게요…|오늘만은…|영상 내려 주세요|제 잘못입니다…|저는 정말 아니에요!|그만해 주세요…|제발 내려 주세요|아니라니까요…|엉엉… ㅠㅠ|만나 주세요'],
 ['a','누가 날 잡아?|다 태워!|그만 좀 해!|찍지 마세요!|그냥 올려!|창문 닫아!|더 숙여. 눈물도!|울상인 얼굴로 바꿔!|다 챙겨!|황금상만 챙겨!|빨리 파!|관부터 빼!|해명! 해명! 해명!|(빨리 치워!)|다 주워 담아!'],
 ['r','판결은 내가 한다|넌 내 조회수야|얼마 줄 건데?|500억 내겠소!|황금상 300억!|통째로 가져가!|증거 다 태워! 크크|얼마면 되죠?'],
 ['u','의사 계세요?!|컷! 창문에 누구?!|또 따라왔나?|발 헛디디면 끝이야!|터진다! 귀 막아!|움직이지 마…|밟지 마!|뛰어!!|공기 3분 남았어!|단속선이다!|다리 무너진다!|저거… 쥐 아니야?!|에취! 향이 너무 세!|찍찍!|(…퉤! 웩!)'],
 ['h','헤헤 ♡|호호호~|잘 먹겠습니다!|착! 붙이면 국산!|아들이라 생각해요~|착한 청년이야!|우리 아들보다 낫네~|자, 웃어요! 유~기~농~|저도 먹어요~']
].forEach(([e,k])=>k.split('|').forEach(t=>XLINE[t]=e));

/* 장면 안에서 정해진 대사를 하는 사람을 찾아 둔다(장면마다 한 번) */
function xSpeakers(o,list){
  if(o.xsay)return o.xsay;const say=o.xsay=new Map(),v=new THREE.Vector3();
  for(const root of[o.root,o.base&&o.base.root]){if(!root)continue;root.updateMatrixWorld(true);
    root.traverse(m=>{const t=m.userData.at&&XLINE[m.userData.tx];if(!t)return;m.getWorldPosition(v);let best=3,who=null;
      for(const p of list){const d=Math.hypot(p.g.position.x-v.x,p.g.position.z-v.z);if(d<best){best=d;who=p}}
      if(who)say.set(who,t)})}
  return say}
function applyExpr(){
  if(!me)return;const key=S.scene,o=sceneObj(),own=/^(he|tj|st|sm)_/.test(S.act)&&XSCENE[S.act],sp=own||XSCENE[key];
  const mine=own?own[0]:XACT[S.act]||(S.pose==='sad'?'s':S.pose==='nap'?'t':sp?sp[0]:'n');
  setExpr(me,XL[mine]);
  const list=[];
  if(o){const b=o.base;if(o.vx&&b&&!o.empty)for(const n of b.npcs||[])list.push(n.p);for(const n of o.npcs||[])list.push(n.p);for(const w of WALKERS2)if(w.o===(b||o))list.push(w.p)}
  for(const n of npcs)if(n.scene===key)list.push(n.p);
  if(key==='village')for(const w of walkers)list.push(w.p);
  const say=o&&o.root?xSpeakers(o,list):null,others=sp?sp[1]:key==='village'?'hnn':'n';
  list.forEach((p,i)=>{if(p.lazy)p.build();setExpr(p,XL[(say&&say.get(p))||others[i%others.length]])});
  for(const bd of buddies)setExpr(bd.p,XL[mine==='s'||mine==='u'?mine:'h']);
}
