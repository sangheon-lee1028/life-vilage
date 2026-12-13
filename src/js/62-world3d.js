/* ===== 게임 장면 → 3D 장면 연결 =====
 * 3D 가 아직 없는 장면은 null 을 돌려주고, 그때는 기존 도트 장면이 그대로 보인다.
 * 3D 장면: home(집, 형편 3단계) · school(교실) · pcbang · village(마을) · office(회사) · campus(대학교)
 *          barracks(생활관) · armyfield(연병장) · travel_xx(여행 9곳) · sport_xx(운동 6곳)
 * 가게 8곳(shop_xx) · 병원 3곳(hospital, clinic, vet) · 종교 5곳(church, cathedral, temple, zenhall, cult)
 * 경찰서(police) · 법정(court) · 교도소(prison 독방, prison_yard 운동장) · 한밤·어둡게 분위기(mood)
 * 포즈: idle 서 있기 · study 공부 · game 게임·업무 · sleep 잠 · sad 시무룩 · walk 걷기 · run 달리기
 *       lift 역도 · kick 축구 · swing 야구 · shoot 농구 · swim 수영 */
const W3_SETS=[
  ['home','study',['study','cram','dormnight','jobprep','excel','budget','prep']],
  ['home','game',['game']],
  ['home','sleep',['rest','restday','period','lawnnap']],
  ['home','sad',['sad','hermit','runaway','sneakers','cheat','breakup','divorce','affair']],
  ['home','idle',['room','dorm','phone','drama','blackout','ramyeon','online','secondhand','housework','familytalk','babyroom','newlyhome','heartfelt','quarrel','couplefight','makeup','hobbyart','hobbycook','hobbymusic','hobbywrite','hobbyphoto','toyplay','kiddraw','kidcook','storybook','bedtime','babycry']],
  ['school','study',['school','exam','mockexam','nightstudy','lecture','labclass','profoffice','counsel','record','entrance','cafeteria','schoolbag','election','debate','bullied','skipclass','crush','handhold','csatday','csatdone','hsgrad','univgrad','campuscafe','teamproject','gradecheck','scholar','tuition','tutor','clubroom','techlab','seminary']],
  ['pcbang','game',['pcroom','pcjob']],
  ['office','game',['office','overtime','excel','intern','firstday','mentor']],
  ['office','idle',['meeting','promotion','bonus','quitjob','teamdinner','interview']],
  ['campus','walk',['campus','dept','daedongje','clubfair','orientation','campusdate','mt']],
  ['barracks','idle',['barracks','mess','dischargecal','visit','guardnight']],
  ['barracks','study',['armystudy']],
  ['armyfield','run',['bootcamp','armyfair']],
  ['sport_run','run',['marathon','sportstrain','sprint']],
  ['waterpark','swim',['pool']],
  ['police','sit',['police']],
  ['court','idle',['court']],
  ['home','sad',['dvhome']],
  ['hospital','sit',['hospital']],
  ['clinic','sit',['clinic','checkup']],
  ['counsel_room','sit',['counseling']],
  ['vet','sit',['pethospital']],
  ['church','sit',['church']],
  ['church','preach',['pulpit','ordination']],
  ['cathedral','sit',['cathedral']],
  ['temple','pray',['temple','templestay','lantern','monkenter']],
  ['zenhall','sit',['zenhall']],
  ['cult','sit',['cultsermon','cultrecruit']],
  ['shop_cafe','idle',['cafejob']],
  ['shop_conv','idle',['convstore']],
  ['shop_meat','idle',['serving']],
  ['bowling','bowl',['bowling']],
  ['karaoke','sing',['karaoke']],
  ['hangang','sit',['hangang','dateriver','sunsetwalk','stargaze']],
  ['photobooth','peace',['photobooth']],
  ['amuse','walk',['amuse','festival']],
  ['boardcafe','game',['boardgame']],
  ['boardcafe','sit',['hangout']],
  ['home_party','sit',['homeparty']],
  ['ill_appendix','sleep',['ill_appendix']],
  ['ill_pox','sleep',['ill_pox']],
  ['ill_flu','sleep',['ill_flu']],
  ['ill_gastro','sleep',['ill_gastro']],
  ['ill_allergy','sleep',['ill_allergy']],
  ['ill_faint','sleep',['ill_faint']],
  ['ill_ear','sit',['ill_ear']],
  ['ill_chest','sit',['ill_chest']],
  ['ill_dental','sit',['ill_dental']],
  ['ill_eye','sit',['ill_eye']],
  ['ill_checkup','sleep',['ill_checkup']],
  ['cinema','sit',['datecinema']],
  ['restaurant','sit',['anniversary','proposal','lunch','daterestaurant']],
  ['mall','walk',['shopmall','fangoods','fleamarket','xmas']],
  ['club','dance',['club','busking','recital']],
  ['drink_pocha','cheers',['drink']],
  ['pocha','sit',[]],
  ['smoke_alley','smoke',['smoke']],
  ['warehouse','lift',['warehouse','delivery','snowwork']],
  ['wedding','idle',['weddingguest','honeymoon']],
  ['park','walk',['parkwalk','petwalk','petplay','petadopt','cherry','firstsnow','sunrise','newpath']],
  ['playground','idle',['playground','bubbles','ballplay','fieldtrip']],
  ['assembly','sit',['assembly','voting','partyroom']],
  ['assembly','preach',['campaign']],
  ['airport','walk',['airport','leave']],
  ['library','study',['bookshop','hangul','library']],
  ['shop_cafe','sit',['datecafe']],
  ['subway','sit',['subway']],
  ['tarot','sit',['tarot']],
  ['blooddrive','sit',['blooddrive']],
  ['road','sit',['driving','newcar']],
  ['dui_night','idle',['duiroad']],
  ['gamble','game',['gamble']],
  ['electionnight','idle',['electionnight']],
  ['school','study',['academy']],
  ['home','idle',['jeonse','leaveform','scamcall']],
  ['nursery','idle',['babyroom','bedtime']],
  ['nursery','sit',['babycry']],
  ['kidsroom','idle',['toyplay','kidcook']],
  ['kidsroom','study',['kiddraw']],
  ['kidsroom','read',['storybook']],
  ['daycare','idle',['daycare']],
  ['familymeal','sit',['family']],
  ['birthdayparty','wave',['birthday']],
  ['sportsday','walk',['sportsday']],
  ['school_cafeteria','sit',['cafeteria']],
  ['school_hall','idle',['entrance','hsgrad','univgrad']],
  ['rooftop','idle',['skipclass','crush','handhold']],
  ['teacher_office','idle',['counsel','record']],
  ['school_exam','study',['exam','mockexam','csatday','csatdone']],
  ['science_lab','idle',['labclass','techlab']],
  ['funeral','pray',['funeral']],
  ['gravesite','pray',['seongmyo']],
  ['accident','idle',['accident']],
  ['memorial','pray',['memorial']],
  ['home','sad',['typhoon']],
  ['familymeal','sit',['chuseok']],
  ['wedding','idle',['weeding']],
  ['school','idle',['bully']],
  ['subway','sit',['disappear']],
  ['boardcafe','sit',['gwating']],
  ['pocha','sit',['hunting']],
  ['hunting_bar','idle',['hunting']],
  ['chairman','sit',['chairman']],['date_gallery','walk',['exhibition']],['club','sing',['concert']],['work_rap','sing',['rapbattle']],['work_writer','idle',['booksign']],['work_photo','idle',['photoshoot']],['work_atelier','idle',['work_atelier']],['work_writer','game',['work_writer']],['work_record','sing',['work_record']],['work_rap','sing',['work_rap']],
  ['school_booth','walk',['festival']],['campus_fair','walk',['clubfair','orientation']],['campus_fest','dance',['daedongje']],
  ['stock_up','game',['stockup','stockbuy']],['stock_down','sad',['stockdown']],
  ['sf_range','aim',['sfrange']],['sf_yugyuk','run',['sfyugyuk','sfhell']],['sf_jump','idle',['sfjump']],['sf_survive','sit',['sfsurvive']],['sf_brief','idle',['sfbrief']],['sf_infiltrate','aim',['sfinfil']],['sf_battle','aim',['sfbattle']],['sf_ceremony','idle',['sfmedal']],
  ['sportsday','run',['sportsdayrun','sportsdayball']],['sportsday','wave',['sportsdaycheer']],['sportsday','idle',['sportsdayrest']],
  ['trip_stage','sing',['tripsing']],['trip_stage','dance',['tripdance']],['trip_stage','wave',['tripcheer']],['trip_room','wave',['triproom']],
  ['school_booth','idle',['festbooth']],['school_stage','dance',['feststage']],
  ['graduation','wave',['gradfamily']],['graduation','peace',['gradfriends']],['graduation','idle',['gradletter','gradalone']],
  ['chuseok','sit',['chuseok']],
  ['car_drive','sit',['newcar','cardrive','carfine']],['driving_school','sit',['driving','licenseschool']],['car_fender','idle',['carfender']],['car_garage','idle',['cargarage']],
  ['delivery_run','run',['delivery','sidedelivery']],
  ['school_committee','idle',['schoolcommittee']],['school_service','walk',['schoolservice']],['school_suspend','sit',['schoolsuspend']],['anger_class','sit',['angerclass']],
  ['date_cafe','sit',['datecafe']],['date_book','sit',['datebook']],['date_river','walk',['dateriver']],['date_gallery2','gaze',['dategallery']],['date_picnic','sit',['datepicnic']],['date_tower2','gaze',['datetower']],
  ['studygroup','sit',['studygroup']],['jobfair','walk',['jobfair']],['mbti','sit',['mbti']],['bff_hang','sit',['bffhang']],
  ['shop_cafe','sit',['blind']],
  ['home','study',['studykor','studymath','studyeng','studysci','studysoc','studycode','prepexam','prepcert','prepcontest','prepintern','prepportfolio','hobbywrite']],
  ['home','game',['gamepc','gamestream','gameconsole','gamemobile','secondhand','online']],
  ['home','sit',['drama','heartfelt']],
  ['home','idle',['hobbyart','hobbymusic','hobbyphoto','hobbycook']],
  ['fight_hit','punch',['hit']],['fight_stab','stab',['murder']],
  ['moving','lift',['moveout']],
  ['petshop','idle',['petadopt']],
  ['volunteer','idle',['volunteer']],
  ['shop_cafe','sit',['confess']],
  ['wedding','idle',['marry']],
  ['school','idle',['dropout']],
  ['home','sit',['scam']],
  ['subway','sit',['vanish']],
  ['assembly','sit',['politics']],
  ['church','sit',['clergy']],
  ['cult','preach',['cultlead']],
  ['shop_cafe','game',['sidefree']],
  ['work_studio','game',['sidecontent']],
  ['village','run',['sidedelivery']],
  ['teacher_office','idle',['leaveform']],
  ['esports','game',['proesports']],
  ['stadium_soccer','kick',['prosoccer']],
  ['stadium_baseball','swing',['probaseball']],
  ['arena_basketball','shoot',['probasketball']],
  ['pool_meet','swim',['proswim']],
  ['sport_gym','lift',['protrainer']],
  ['village','walk',['street']]
];
if(typeof W3_EXTRA!=='undefined')W3_SETS.push(...W3_EXTRA);
const W3_MAP=(()=>{const m={};for(const [scene,pose,names] of W3_SETS)for(const n of names)m[n]={scene,pose};return m})();
const W3_SPORT={gym:['sport_gym','lift'],soccer:['sport_soccer','kick'],baseball:['sport_baseball','swing'],basketball:['sport_basketball','shoot'],swim:['sport_swim','swim'],run:['sport_run','run']};
const W3_MOOD={murder:'dim',hit:'dim',police:'dim',court:'dim',prison:'dim',runaway:'night',duiroad:'night',gamble:'night',hermit:'dim',dvhome:'dim',cheat:'dim',affair:'dim',scamcall:'dim',bullied:'dim',sad:'dim',breakup:'dim',divorce:'dim',sneakers:'dim'};
/* 직업·기업 형태에 따라 일터 3D 가 다르다: [장면, 자리에서의 포즈] */
const JOB_PLACE={'의사':['clinic','sit'],'간호사':['hospital','idle'],'약사':['pharmacy','idle'],
  '교사':['school','idle'],'강사':['school','idle'],'체육교사':['sport_basketball','idle'],'트레이너':['sport_gym','idle'],
  '항공 승무원':['airport','walk'],'여행 가이드':['airport','walk'],
  '변호사':['work_law','game'],'공무원':['work_gov','idle'],
  '화가':['work_atelier','idle'],'소설가':['work_writer','game'],'사진작가':['work_photo','idle'],'가수':['work_record','sing'],'래퍼':['work_rap','sing'],
  '기자':['work_news','game'],'아티스트':['work_studio','game'],'디자이너':['work_studio','game'],
  '개발자':['work_dev','game'],'엔지니어':['work_lab','game'],'연구원':['work_lab','game'],
  '금융인':['work_fin','game'],'회계사':['work_fin','game'],'프로게이머':['esports','game'],'축구선수':['stadium_soccer','kick'],'야구선수':['stadium_baseball','swing'],'농구선수':['arena_basketball','shoot'],'수영선수':['pool_meet','swim']};
const TIER_PLACE={'대기업':['work_corp','game'],'외국계 기업':['work_corp','game'],'공기업·공공기관':['work_gov','idle'],'스타트업':['work_dev','game'],'계약직·프리랜서':['shop_cafe','game']};
Object.assign(JOB_PLACE,typeof JOB_PLACE_EXTRA!=='undefined'?JOB_PLACE_EXTRA:{});
const jobPlace=J=>JOB_PLACE[J.title]||TIER_PLACE[J.tier]||null;
function world3dTargetRaw(sc){
  if(!S)return null;
  if(S.stage==='prison'){   // 수감 중: 독방과 운동장을 번갈아, 재판·조사 장면은 그대로
    if(sc==='court')return {scene:'court',pose:'idle',outfitKey:'prisoner',mood:'dim'};
    if(sc==='police')return {scene:'police',pose:'sit',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_letter')return {scene:'prison_letter',pose:'sit',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_visit')return {scene:'prison_visit',pose:'sit',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_chapel')return {scene:'church',pose:'sit',outfitKey:'prisoner',mood:''};
    if(sc==='pr_hearing')return {scene:'court',pose:'idle',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_old')return {scene:'prison_old',pose:'sit',outfitKey:'prisoner',mood:''};
    if(sc==='pr_gang')return {scene:'prison_gang',pose:'idle',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_alone')return {scene:'prison_alone',pose:'sit',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_study')return {scene:'prison_study',pose:'read',outfitKey:'prisoner',mood:''};
    if(sc==='pr_work')return {scene:'prison_work',pose:'game',outfitKey:'prisoner',mood:''};
    if(sc==='pr_run')return {scene:'prison_yard',pose:'run',outfitKey:'prisoner',mood:''};
    if(sc==='pr_escape')return {scene:'prison_escape',pose:'run',outfitKey:'prisoner',mood:''};
    if(sc==='pr_yard')return {scene:'prison_yard',pose:'walk',outfitKey:'prisoner',mood:''};
    if(sc==='pr_ward')return {scene:'hospital_ward',pose:'sleep',outfitKey:'prisoner',mood:'dim'};
    if(sc==='pr_hole')return {scene:'prison',pose:'sit',outfitKey:'prisoner',mood:'night'};
    if(sc==='pr_cell')return {scene:'prison',pose:'sit',outfitKey:'prisoner',mood:'dim'};
    return (S.mo||0)===1?{scene:'prison_yard',pose:'walk',outfitKey:'prisoner',mood:''}:{scene:'prison',pose:'sit',outfitKey:'prisoner',mood:'dim'};
  }
  let scene,pose,vsc='',vof='';
  if(sc==='travel'){scene='travel_'+((S.dest&&DEST[S.dest])?S.dest:'kr');pose='walk'}
  else if(sc==='exercise'){const w=W3_SPORT[(S.sport&&SPORTS[S.sport])?S.sport:'run'];scene=w[0];pose=w[1]}
  else if(/^(startup|biz(open|close|hire|sns|menu|delivery))$/.test(sc)){
    const k=S.biz?kindOf(S.biz):(S.trainee&&S.trainee.kind)||'cafe',kk=SHOPS[k]?k:'cafe';
    if(kk==='pcbang'){scene='pcbang';pose='idle'}else{scene='shop_'+kk;pose=kk==='shop'?'game':'idle'}
  }
  else{const t=W3_MAP[sc];if(!t)return null;scene=t.scene;pose=t.pose;vsc=t.v||'';vof=t.o||''}
  const J=S.stage==='job'&&S.job,monk=!!(J&&J.tier==='수행'),clergy=!!(J&&J.tier==='종교'),cult=clergy&&J.title==='교주';
  if(sc==='office'&&(monk||clergy)){   // 성직자·수행자의 평소 일터
    if(monk){scene='temple';pose='pray'}else if(cult){scene='cult';pose='preach'}else{scene='church';pose='preach'}
  }
  if(sc==='office'&&J&&J.tier==='정치')return null;
  if(scene==='office'&&J&&S.stage==='job'&&!monk&&!clergy){const w=jobPlace(J);if(w){scene=w[0];pose=pose==='game'||pose==='idle'?w[1]:pose}}
  const army=S.stage==='army';
  if(!army){   // 학교급에 따라 교실이 다르다: 고등학교=야자실, 대학=강의실
    if(S.stage==='high'&&['study','nightstudy','cram'].includes(sc)){scene='school_high';pose='study'}
    else if((S.stage==='univ'||S.stage==='grad')&&['lecture','teamproject','tutor'].includes(sc)){scene='lecture';pose='study'}
  }
  if(army){   // 군대에서는 집·교실이 아니라 생활관과 연병장에서 지낸다
    if(['home','school','pcbang','campus','office'].includes(scene)){scene='barracks';pose=pose==='sleep'?'sleep':pose==='study'?'study':'idle'}
  }else{
    if(scene==='school'&&!(sch(S)||uni(S)||S.stage==='grad'))scene='home';
    if(scene==='campus'&&!(uni(S)||S.stage==='grad'))scene='village';
    if(['barracks','armyfield'].includes(scene))return null;
    if(scene==='office'&&S.stage!=='job')scene='home',pose=pose==='game'?'study':'idle';
  }
  if(S.crisis>0||S.dep>0){if(scene==='home'||scene==='school'||scene==='barracks'){scene=army?'barracks':'home';pose='sad'}}
  if(scene==='church'&&pose==='sit'&&clergy&&!cult)pose='preach';
  if(scene==='cult'&&cult)pose='preach';
  if(['school_cafeteria','rooftop','teacher_office','science_lab','school_exam'].includes(scene)&&!(sch(S)||uni(S)||S.stage==='grad'||['dropM','dropH'].includes(S.stage))){scene=pose==='study'?'home':'village';if(scene==='village')pose='walk'}
  if(scene==='hospital'&&(S.crisis>0||S.dep>0)&&S.stage!=='job'){scene='hospital_ward';pose='sleep'}   // 위기·우울이면 입원 병실
  if(scene==='home'&&!army&&!['prison'].includes(S.stage)){   // 독립·결혼하면 집이 달라진다
    if(S.married)scene='home_newly';else if(['goshiwon','share','oneroom','jeonse'].includes(S.home))scene='home_'+S.home;
  }
  const jo=(J&&J.title==='소방관'&&['fire_scene','work_fire'].includes(scene))?'fire':(J&&J.title==='경찰관'&&['patrol','police'].includes(scene)&&S.stage==='job')?'police':'';
  /* 🧥 직업 전용 옷: 일터에서는 옛 장면 옷(방화복·잠수복·승복 등)보다 먼저. 군 복무·상복·우주 유영 옷은 그대로 */
  const cn=J&&typeof costumeName==='function'?costumeName(J.title):null,sea=['ocean_wreck','ocean_whale','ocean_vent','ocean_squid'].includes(scene);
  const mine=!cn||['funeral','memorial','gravesite'].includes(scene)?'':(jo||monk||clergy||(sea&&J.title==='해양 탐사원')||(['space_meal','space_call','space_welcome','astro_celebrate'].includes(scene)&&J.title==='NASA 연구원'))?'c:'+cn:(['waterpark','sport_swim'].includes(scene)&&J.title==='수영선수')?'c:수영선수·경기':'';
  return {scene:(vsc&&scene===W3_MAP[sc].scene)?vsc:scene,pose,outfitKey:vof||mine||jo||(['ocean_wreck','ocean_whale','ocean_vent','ocean_squid'].includes(scene)?'dive':null)||(['moon_surface','launch_pad','space_station','space_walk','space_ufo','moon_explore','moon_base','space_meal','nasa_neutral_buoyancy','astro_celebrate','spaceship_ascent','spaceship_return','space_welcome','space_aurora','space_call'].includes(scene)?'astro':null)||((scene==='funeral'||scene==='memorial'||scene==='gravesite')?'mourn':(scene==='waterpark'||scene==='sport_swim')?'swim':army?'army':monk?'monk':cult?'j:cult_leader':clergy?'pastor':(typeof outfitKeyFor==='function'?outfitKeyFor(scene,sc):(S.stage==='job'?'suit':''))),mood:W3_MOOD[sc]||''};
}
/* 3D 마을 전용 판(VILLAGE_MODE)에서는 3D 장면이 없는 곳도 마을에서 걷는 모습으로 보여 준다 */
function world3dTarget(sc){
  const t=world3dTargetRaw(sc);
  if(t||typeof VILLAGE_MODE==='undefined'||!VILLAGE_MODE)return t;
  return {scene:'village',pose:'walk',outfitKey:'',mood:W3_MOOD[sc]||''};
}
function world3dSync(sc){
  window.__maskOn=(typeof covid==='function'&&covid());   // 2020년: 모두 마스크를 쓴다
  if(!window.W3D)return;
  const t=world3dTarget(sc);
  if(!t){W3D.sync(null);return}
  if(!S.look)S.look=randomLook(S.male);
  W3D.sync({look:S.look,pet:S.pet?{type:S.pet.type,color:S.pet.color||0,sick:!!S.pet.sick}:null,act:sc,scene:t.scene,pose:t.pose,label:'',outfitKey:t.outfitKey,mood:t.mood||'',male:!!S.male,age:Math.max(13,Math.min(AGE_CAP,S.year-2000)),wealth:S.family||'mid',city:(['서울','경기','인천'].includes(S.region)?2:['부산','대구','대전','광주','울산'].includes(S.region)?1:0),season:S.season||0,buddy:(S.married?'spouse':S.partner?'lover':''),kids:(S.kidsList||[]).length});
}
