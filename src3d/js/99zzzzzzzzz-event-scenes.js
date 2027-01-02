/* ===== 🎬 일상 사건 → 3D 장면 연결 =====
 * 장면이 따로 없던 사건에 장면(W3_MAP 키)을 붙인다. 앞 칸은 사건 글의 끝부분(한글·숫자·영문만).
 * 사건 글을 고치면 여기 앞 칸도 같이 고친다. */
(function(){
  const T=[
 ['감기에걸려며칠끙끙앓았다','ill_flu'],['방문을쾅닫았다','ev_scold'],['친구와사소한일로다퉜다','he_fight'],['를받았지만침착하게끊었다','he_spam'],
 ['의고사에서평소보다잘봤다','mockexam'],['성적표를보며한숨을쉬었다','mockexam'],['서마주칠때마다심장이뛴다','crush'],['가열렸다모두가들떠있었다','festival'],
 ['입해새로운사람들을만났다','clubfair'],['성적우수장학금을받았다','scholar_ev'],['원이잠수를탔다혼자다했다','groupstudy'],['알바사장님이갑질을했다','convstore'],
 ['중한인생선배가되어주었다','convstore'],['자격증시험에합격했다','he_pass'],['야근폭탄이떨어졌다','overtime'],['어졌다다음날숙취가심했다','ev_dinner'],
 ['상사에게인정받았다','promotion'],['연인과기념일을챙겼다','anniversary'],['연인과크게싸웠다','datecafe'],['사정으로갑자기돈이나갔다','he_spend'],
 ['새웠다라면국물까지마셨다','pcroom'],['었지만웃음이끊이지않았다','bowling'],['래방에서목이쉬도록불렀다','karaoke'],['카페에서우정이깨질뻔했다','boardgame'],
 ['에서아슬아슬하게탈출했다','ev_escape'],['봤다팝콘이영화보다비쌌다','datecinema'],['킨에맥주한캔이게행복이지','hangang'],['다표정이하나같이이상하다','photobooth'],
 ['볶이를먹으며수다를떨었다','ev_bunsik'],['다통장이얇아지기시작했다','fangoods'],['육대회에서반대표로뛰었다','sportsdayrun'],['녀왔다밤새베개싸움을했다','triproom'],
 ['교문앞에서선생님께걸렸다','ev_gate'],['급식실에가장먼저도착했다','cafeteria'],['만났다이제어딜가든함께다','bffhang'],['이치고놀았다들키지않았다','hangout'],
 ['간에몰래졸았다꿀잠이었다','nightstudy'],['려왔다일주일이지옥이었다','he_tests'],['을처음진지하게생각해봤다','counsel'],['는누군가에게마음이설렜다','library'],
 ['대회에서지휘자를맡게됐다','ev_choir'],['게아니다우울증이찾아왔다','ev_night'],['담전화109로연락하세요','ev_night'],['로새벽4시까지천장만봤다','ev_night'],
 ['락할사람이떠오르지않았다','ev_night'],['장이쿵쾅거리고손이떨렸다','ev_interview'],['기가무거운날들이이어졌다','ev_scold'],['친구가갑자기연락을끊었다','he_cut'],
 ['닥을쳤다나만뒤처진것같다','ev_night'],['와공과금독촉문자가쌓였다','he_dun'],['털어놓으니한결가벼워졌다','counseling'],
 ['다괜히하루종일기분이좋다','street'],['참여했다뿌듯함이밀려왔다','volunteer'],['을하고빵과음료수를받았다','blooddrive'],['변을달렸다바람이시원했다','ev_bike'],
 ['크램블이됐지만맛은있었다','ev_kitchen'],['밥을챙겨주는게일상이됐다','ev_alleycat'],['가입해새친구들을사귀었다','hangout'],['책한권에푹빠져밤을새웠다','library'],
 ['록했다첫날은의욕이넘쳤다','protrainer'],['전했다닭가슴살은맛이없다','pj_gym'],['만빨래는누가해주지않는다','ev_kitchen'],['다부모님께선물을사드렸다','family'],
 ['통장에찍힌숫자가반가웠다','convstore'],['도언젠간후배에게사줘야지','lunch'],['의외로따뜻한조언을들었다','profoffice'],['상했다이력서한줄이늘었다','scholar_ev'],
 ['다성적정정기간이간절했다','he_grade'],['다듣고싶던수업이매진이다','he_sold'],['다커피값이학원비수준이다','groupstudy'],['다밤새게임을하며친해졌다','mt'],
 ['웠다마감5분전에제출했다','he_night'],['식품이인생최고의맛이었다','he_px'],['며별을보며인생을생각했다','he_watch'],['집이터졌지만끝까지걸었다','ev_march'],
 ['전화가왔다눈물이핑돌았다','he_call'],['를받았다짧아서더소중했다','he_leave'],['임의갈굼에멘탈이흔들렸다','he_hazing'],['는동기들과전우애가생겼다','he_buddy'],
 ['등사수를받았다포상휴가다','sfrange'],['게왔다알람소리가원수같다','subway'],['공했다노을이이렇게예뻤나','sunsetwalk'],['직제안메일이왔다흔들린다','meeting'],
 ['입사했다이제나도선배라니','mentor'],['수업료라고생각하기로했다','stockdown'],['동이하루에세번씩찾아왔다','office'],['이력서를봐주며힘을얻었다','studygroup'],
 ['젠나도내가누군지모르겠다','he_resume'],['실적인조언이큰도움이됐다','lunch'],['에합격했다출근길이설렌다','intern'],['니라는말이비수처럼꽂혔다','ev_scold'],
 ['생각했던때가가장빠른때다','academy'],['맞나하는생각에잠못이뤘다','ev_night'],['임한판을했다들키진않았다','pcjob'],['네주셨다마음이따뜻해졌다','convstore'],
 ['보러다니느라발품을팔았다','ev_house'],['움을했다발단은설거지였다','ev_fight'],['결혼기념일을챙겼다','anniversary'],['로잠못자는날들이이어졌다','babycry'],
 ['계부를붙들고한숨을쉬었다','he_book'],
 ['다설득하느라마음이지쳤다','ev_scold'],
 ['해졌다이야기가맞지않는다','he_fade'],['도곁에있는사람이소중하다','he_envy'],['아르바이트를두개씩뛰었다','delivery'],['웃지못할일이연달아터졌다','ev_kitchen'],
 ['했지만따뜻하게맞아주셨다','family'],['라수업에집중하기가어렵다','babyroom'],['었다양가가족이모두모였다','birthday'],['첫걸음마를뗐다이맛에산다','toyplay'],
 ['고잘살아라며응원해주셨다','family'],['은늘었지만우리집이생겼다','he_ours'],['성적이올랐지만숨이막혔다','tutor'],['턱크게쐈다인기가폭발했다','ev_bunsik'],
 ['늘바쁘다집이너무조용하다','he_quiet'],['평범해서더소중한하루였다','family'],['걸알게됐다열심히해야겠다','ev_night'],
 ['비걱정에말을꺼내지못했다','school'],['양동이를받치고밤을새웠다','ev_leak'],['학비를벌려고알바를늘렸다','convstore'],['대상에선정돼도움을받았다','job_diplomat'],
 ['주었다작은정이큰힘이된다','ev_door'],['과금과대출이자가부담이다','he_loan'],['시간에혼자앉아밥을먹었다','cafeteria'],['에몸이너무무거워조퇴했다','clinic'],
 ['이상은없다는말에안심했다','clinic'],['가겹쳐컨디션이최악이었다','he_cramp'],['리의눈에띄었다어울려볼까','gang_turf'],['가한시간동안훈계를들었다','counsel'],
 ['싸움에휘말려크게다쳤다','gt_alley'],['벌어져분위기가험악해졌다','gang_hq'],['가접수되어학폭위가열렸다','schoolcommittee'],['식을들었다마음이무거웠다','school'],
 ['을내밀었다마음이흔들린다','counsel'],['오셨다부모님의눈물을봤다','counsel'],['다기침이멎지않고숨이찬다','ill_chest'],['당직을서며며칠밤을새웠다','nu_ward'],
 ['자가족의감사인사를받았다','jx_0'],['이건강상담을받으러오셨다','jx_1'],['근무로생활리듬이무너졌다','nu_station'],['어려운재판에서승소했다','jx_3'],
 ['특종을터뜨렸다','jx_6'],['를건넸다이맛에교사를한다','jx_7'],
 ['학부모상담으로진땀을뺐다','counsel'],['진장애대응으로밤을새웠다','jx_9'],['가사용자1만명을돌파했다','jx_9'],['양산라인이무사히가동됐다','jx_10'],
 ['라이언트가수정을요구했다','jx_12'],['꼬였지만침착하게수습했다','jx_16'],
 ['손님들에게큰호응을얻었다','jx_16'],['이감사의팁과편지를남겼다','jx_16'],
 ['추억에잠겼다또떠나고싶다','he_album'],['친구와연락을이어가고있다','he_abroad'],
 ['가는걸보고가슴이철렁했다','ev_police'],['접에서번번이고배를마셨다','ev_interview'],
 ['문득떠올라마음이무거웠다','ev_night'],['거를딛고새출발을다짐했다','volunteer'],['다아이와시간을더내야겠다','he_kid'],['는사람이나라고말해주었다','kiddraw'],
 ['세친해졌다연락처가늘었다','hangout'],['덜떨렸다얼굴이새빨개졌다','debate'],['표를끊고낯선도시로떠났다','ev_train'],['서직업하나가눈에들어왔다','jobfair'],
 ['주다보니어느새정이들었다','he_junior'],['다의무대에서사흘을쉬었다','clinic'],
 ['았다책임이무겁게느껴진다','he_officer'],['을보았다가슴이두근거렸다','ev_airbase'],['산을전했다축의금을챙겼다','weddingguest'],['었다어제보다조금성장했다','he_lecture']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,'');
  for(const e of EVENTS){if(e.sc)continue;const src=n(String(e.t).replace(/\([^()`'"]*\)(?=[`'"])/g,''));const h=T.find(p=>src.includes(p[0]));if(h)e.sc=h[1]}
})();
/* 새 장면 5개를 W3_MAP 에 등록 */
for(const [k,sc,po] of [['ev_escape','escape_room','idle'],['ev_bunsik','bunsik_shop','sit'],['ev_alleycat','alley_cat','kneel'],['ev_house','house_view','idle'],['ev_airbase','air_base','idle']])W3_MAP[k]={scene:sc,pose:po};
Object.assign(SNAME,{ev_escape:'🔐 방탈출 카페',ev_bunsik:'🍢 분식집',ev_alleycat:'🐈 골목',ev_house:'🏠 집 보러 가기',ev_airbase:'✈️ 비행장'});
Object.assign(SNAME,{ev_scold:'🏠 집',ev_night:'🌙 잠 못 드는 밤',ev_gate:'🏫 교문',ev_choir:'🎼 합창대회',ev_bike:'🚲 강변',ev_march:'❄️ 행군',ev_train:'🚉 기차역',ev_door:'🚪 현관',ev_police:'🚓 거리',ev_leak:'🌧️ 비 새는 방',ev_kitchen:'🍳 부엌',ev_fight:'💢 부부싸움',ev_dinner:'🍻 회식',ev_interview:'🎤 면접실',scholar_ev:'🏅 시상'});
for(const [k,sc,po] of [['ev_scold','home_scold','idle'],['ev_night','night_bed','sit'],['ev_gate','school_gate','idle'],['ev_choir','choir_stage','wave'],['ev_bike','bike_path','idle'],['ev_march','snow_march','idle'],['ev_train','train_station','idle'],['ev_door','front_door','idle'],['ev_police','police_pass','idle'],['ev_leak','leak_room','idle'],['ev_kitchen','home_kitchen','idle'],['ev_fight','kitchen_fight','idle'],['ev_dinner','drink_pocha','cheers'],['ev_interview','interview_room','sit'],['scholar_ev','scholarship_hall','idle']])W3_MAP[k]={scene:sc,pose:po};
/* 🎭 같은 집·생활관이라도 사건마다 다르게 연출한다(world3d/src/05-0265-homemoods.js). 열쇠·장면·자세 */
for(const [k,po,sc] of [['he_fight','sad'],['he_spam','idle'],['he_pass','clap'],['he_spend','sad'],['he_tests','study'],['he_cut','sit'],['he_dun','kneel'],['he_grade','sad'],['he_sold','study'],['he_night','study'],['he_resume','study'],['he_book','study'],['he_fade','sit'],['he_envy','sleep'],['he_loan','sad'],['he_ours','wave'],['he_quiet','sit'],['he_cramp','sleep'],['he_album','read'],['he_abroad','wave'],['he_kid','sad'],['he_lecture','typing'],['he_px','cheers','barracks'],['he_watch','idle','barracks'],['he_call','sad','barracks'],['he_leave','wave','barracks'],['he_hazing','sad','barracks'],['he_buddy','clap','barracks'],['he_junior','idle','barracks'],['he_officer','study','barracks']])W3_MAP[k]={scene:sc||'home',pose:po};
/* 🎭 '슬픔'·'전화' 한 화면을 같이 쓰던 사건을 내용별로 다시 잇는다. [문장 조각, 새 열쇠] */
(function(){
  const M=[['내눈을피해방으로','he_kid'],['병원신세를지게','he_hosp'],['조부모','he_news'],['할아버지의소식','he_news'],['구조조정소식이들려','he_fired'],['사소한오해로크게','he_cut'],['혼자점심을먹었다','he_alone'],['잠이오지않는날','he_sleepless'],['통장잔액을확인','he_balance'],
    ['우산없이나온','he_wet'],['태풍소식에','he_typhoon'],['액정이박살','he_crack'],['성도들사이','he_church'],['교단앞에찾아와','he_church'],['비오는창가','he_rainwin'],['압류딱지','he_seize'],['전학을가게','he_newschool'],['내비밀을다른아이','he_secret'],['단짝친구','he_fade'],['며칠째잠을설쳤다','he_sleepless'],
    ['서류에서떨어졌다','he_reject'],['무지개다리','he_petbye'],['장례식장에서도망','he_news'],['화장실에서도시락','he_alone'],['첫스마트폰','he_newphone'],['단톡방에서오해','he_group'],['영상을보다늦잠','he_latevideo'],['잘지내한마디','he_oldfriend'],['라디오에보낸','he_radio'],['교단취재','he_church'],['영상통화','he_videocall'],
    ['구독자100','he_sub100'],['수학여행비용','he_fee'],['노트북이갑자기','he_laptop'],['구조조정소문','he_rumor'],['알바비가석달','he_wage'],['낯선사람이급하게','he_fake'],['손을꼭잡아','he_comfort']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,'');
  for(const e of EVENTS){if(e.sc!=='sad'&&e.sc!=='phone')continue;const src=n(String(e.t));const h=M.find(p=>src.includes(p[0]));if(h)e.sc=h[1]}
})();
for(const [k,po,sc] of [['he_news','sit'],['he_fired','sad'],['he_sleepless','sleep'],['he_balance','sad'],['he_wet','sad'],['he_typhoon','idle'],['he_crack','kneel'],['he_rainwin','sit'],['he_seize','sad'],['he_reject','study'],['he_petbye','kneel'],['he_newphone','clap'],['he_group','sit'],['he_latevideo','sleep'],['he_oldfriend','wave'],['he_radio','sit'],['he_videocall','study'],['he_sub100','clap'],['he_laptop','study'],['he_wage','sad'],['he_fake','kneel'],['he_comfort','idle'],
  ['he_hosp','sad','hospital_ward'],['he_alone','sad','school_cafeteria'],['he_church','sad','church'],['he_newschool','sad','school'],['he_secret','sad','school'],['he_fee','sad','teacher_office'],['he_rumor','sad','office']])W3_MAP[k]={scene:sc||'home',pose:po};
/* 🏫 학교 화면 정리: 선생님 사건은 일터(tj_)로, 장소가 글과 다른 사건은 맞는 곳으로. [문장 조각, 새 열쇠] */
(function(){
  const M=[
    ['제자가감사편지','tj_class'],['손을들어발표','tj_class'],['칠판에선생님감사','tj_class'],['학부모상담이연달아','tj_office'],['채점을밤새','tj_desk'],['학교행사준비','tj_hall'],['교실문이쾅','tj_door'],
    ['선생님덕분에성적','tj_cheer'],['6타임연강','tj_acad'],['모의고사날','tj_cheer'],['학업스트레스로눈물','tj_talk'],['졸업한제자가대학','tj_news'],
    ['처음으로선생님이라고','tj_class'],['머리에새집','tj_class'],['내얼굴이가득','tj_class'],['상담실에서처음으로속마음','tj_counsel'],['행복한비밀상자','tj_counsel'],['선생님고민은','tj_counsel'],
    ['교수님과면담','st_prof'],['연구실에서진로면담','st_prof'],['장문의답장','st_prof'],
    ['성적우수장학금을받았다','he_schol'],['성적우수장학금통지','he_schol'],['장학금서류를제출','st_reject'],['학기성적이공개','phone'],
    ['등록금고지서','he_balance'],['통장잔고를보고','he_balance'],['월세날이다가오는데','he_balance'],['지갑을잃어버렸다','he_balance'],['목돈이필요한일','he_balance'],['빚독촉문자','he_dun'],['월세를올리겠다','he_dun'],['교회월세와운영비','he_church'],
    ['삼각김밥으로때웠다','st_gim'],['과외학생의성적','st_thanks'],['비싼과외와학원','st_study'],['검정고시학원','st_acad'],['학원마치고집에','st_night'],
    ['동아리에들어갔다','studygroup'],['동아리발표회','club_act_theater'],['학교방송국','club_act_film'],['방과후코딩반','club_act_coding'],['해커톤','club_act_coding'],['조원한명이잠수','studygroup'],['무임승차하던팀원','studygroup'],
    ['눈싸움을했다','playground'],['교내토론대회','club_act_debate'],['헬라어동사','library']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,''),seen=new Set();
  for(const e of EVENTS){let t=String(e.t);if(!e.t.length){try{t+=e.t()}catch(x){}}/* 직업 사건은 글이 함수 밖 변수에 있다 */const src=n(t);const h=M.find(p=>src.includes(p[0]));if(h){e.sc=h[1];seen.add(h[0])}}
  window.__schoolMiss=M.filter(p=>!seen.has(p[0])).map(p=>p[0]);
})();
for(const [k,sc,po] of [['tj_class','school','idle'],['tj_office','teacher_office','idle'],['tj_desk','teacher_office','idle'],['tj_hall','school_hall','idle'],['tj_acad','school_high','idle'],['tj_talk','counsel_room','sit'],['tj_counsel','counsel_school','sit'],
  ['tj_door','school','idle'],['tj_news','teacher_office','idle'],['tj_cheer','school_high','idle'],['st_reject','prof_office','idle'],['st_thanks','study_room','study'],['st_gim','shop_conv','idle'],['st_prof','prof_office','idle'],['st_study','study_room','study'],['st_acad','school_high','study'],['st_night','conv_night','walk']])W3_MAP[k]={scene:sc,pose:po};
W3_MAP.he_schol={scene:'home',pose:'clap'};
if(!W3_MAP.library)W3_MAP.library={scene:'library',pose:'read'};

/* 🏫 학교 사건 연출(05-2700-schoolmoods.js): 사건마다 전용 방. [글 조각, 이름, 자세] */
(function(){
  const M=[['몰래 졸았다. 꿀잠','doze','study'],['급식비와 교재비','fee','idle'],['놀려대기 시작','tease','sit'],['체육복과 가방이 사라졌다','gone','sad'],['표적이 됐다','target','sit'],['약한 친구를 괴롭혔다','gang','idle'],['피해 학생이 전학','left','sad'],['목소리가 덜덜','talk','idle'],['조별 과제에서 혼자','group','study'],['반장 선거에 나갔다','elect','wave'],['형광등 아래에서','tube','study'],['대형 강의실 뒷자리','bigdoze','sit'],['맨 앞자리에서 필기','front','study'],['빼빼로데이에','pepero','sit'],['롤링페이퍼','roll','wave'],['옆 반에서 급하게','borrow','idle'],['에어컨 리모컨','aircon','idle'],['짝꿍이 바뀌는 날','seat','sit'],['선생님과 눈이 마주쳤다. 아무 말','caught','sit'],['이어폰 한쪽','earphone','sit'],['눈앞에서 마감','sugfail','game'],['수강신청에 성공','sugok','wave'],['1교시 수업에 지각','late','idle'],['전학을 가게 됐다','newschool','sad'],['내 비밀을 다른 아이들','secret','sad']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,''),seen=new Set();
  const RARE=new Set('doze fee gone elect front pepero earphone sugfail sugok late newschool'.split(' '));
  for(const e of EVENTS){let t=String(e.t);if(!e.t.length){try{t+=e.t()}catch(x){}}const src=n(t);const h=M.find(p=>src.includes(n(p[0])));if(h){e.sc='sm_'+h[1];seen.add(h[1]);if(RARE.has(h[1]))e.w*=4}}   // 거의 안 나오던 학교 사건은 더 자주
  for(const p of M)W3_MAP['sm_'+p[1]]={scene:'sm_'+p[1],pose:p[2]};
  window.__smMiss=M.filter(p=>!seen.has(p[1])).map(p=>p[1]);
})();

/* 📍 일상 글과 장소 맞추기: 행동에 딸린 장면이 글과 다른 사건은 글에 나온 곳을 따로 준다.
 * 직업 길을 나중에 불러오면 사건이 더 생기므로 97b 가 한 번 더 부른다 */
(window.__dayPlace=function(){
  const T=[['야근이 사흘 연속이다','home'],['씻을 힘도 없이','home'],['가족과 근사한 식사','restaurant'],['부장님 노래가','karaoke'],
    ['부모님께 용돈과 작은 선물','familymeal'],['무대에 불려 나갔다','karaoke'],['첫 휴가를 나왔더니','road'],['3박 4일 외박','home'],
    ['분식집에서 떡볶이를 먹었다. 평범한','bunsik_shop'],['한여름 제초 작업','armyfield'],['새벽부터 제설 작업','snow_march'],['새벽 어시장','harbor'],
    ['평일 낮에 영화관','cinema'],['면접장 대기실','interview_room'],['부동산에 들러','shop_shop'],['연인의 부모님께 처음','familymeal'],
    ['전통시장에서 흥정','night_market'],['동창회에 다녀왔다','pocha'],['폭우가 쏟아졌다. 쫄딱','road'],['편의점 아이스크림을 먹으러','shop_conv'],
    ['잔디밭에 누워 낮잠','campus'],['잔디밭에서 낮잠','campus'],['별똥별을 봤다. 소원을','caravan_camp'],
    ['독립 영화 촬영장','work_set'],['송년회 장기자랑','karaoke'],['복도에서 마주칠 때마다','school'],['쉬는 시간에 눈이 마주쳤다','school'],
    ['사물함에 누군가','school'],['하교길에 여자친구와','school_gate'],['하교길에 남자친구와','school_gate'],['학부모 상담으로 진땀','school'],
    ['도면과 현장을 오가다','field_camp'],['내 지시에 병사들이','armyfield'],['혹독한 훈련 끝에','army_run'],['새벽 주방에서 반죽','work_kitchen'],['첫 싹을 보았다','farm_field']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,''),seen=new Set();
  for(const e of EVENTS){let t='';try{t=String(typeof e.t==='function'?e.t(S):e.t)}catch(x){}const src=n(t);const h=T.find(p=>src.includes(n(p[0])));
    if(!h)continue;const key='pl_'+h[1];if(!W3_MAP[key])W3_MAP[key]={scene:h[1],pose:slPoseOf(h[1])};e.sc=key;seen.add(h[0])}
  window.__dayMiss=T.map(p=>p[0]).filter(x=>!seen.has(x));
})();
setTimeout(window.__dayPlace,0);   // 뒤 파일에서 붙는 직업 사건까지

/* 📍 행동 결과 글: 글에 장소가 나오는데 그달 행동의 장면(마을 등)이 나오던 것을 그 장소로 바꾼다.
 * 그달에 장면을 가진 사건이나 선택창이 있으면 손대지 않는다 */
(function(){
  const T=[['연애 고민에 빠져 잠을','home'],['거울 앞에 서서 오랫동안','home'],['앞으로의 가족에 대해','home'],['가족을 늘려 보기로','home'],
    ['헌팅포차에서','pocha'],['카페 알바로 통장','date_cafe'],['주말마다 알바를','shop_conv'],['편의점에서 밤샘 알바','shop_conv'],
    ['영화관에서 손을 잡고','cinema'],['돗자리를 펴고','date_picnic'],['노을 진 강변을','date_river'],['미술관에서 그림','date_gallery'],
    ['북카페에서','date_cafe'],['카페에서 시간 가는 줄','date_cafe'],['소개팅 카페에','date_cafe'],['성형외과 상담실','beauty_clinic'],
    ['미용실 의자에','beauty_salon'],['동물병원에 데려','vet'],['장바구니를 채우고','home'],['이불 속에서 간식','home'],['거실 한쪽에서 홈트','home'],
    ['집에 오니 불이 꺼져','home'],['밤늦게까지 문제집','study_room'],['도서관 구석에','library'],['공원을 한 바퀴','park'],
    ['온라인 수업 화면','home'],['일요일 저녁, 문득','home'],['중고거래로 안 쓰는','home'],['우편함에 두툼한','front_door'],['사진 한 장을 올렸는데','home'],
    ['드라마를 정주행','home'],['좋아하는 간식을 주었다','home'],['주식 평가금','home'],['보유 종목이','home'],['충동구매였다','home'],['배우자에게 들켰다','home'],
    ['선물을 한참 고민하며','mall'],['운동화를 드디어','mall'],['해 질 무렵 골목','alley'],['레이저와 필러','beauty_clinic'],['미용실 문을 열고','beauty_salon'],
    ['학교 축제가 열렸다','school_booth'],['동아리 박람회가','school_booth'],['부원 모집에 나섰다','school_booth'],['선배가 졸업하는 날','school_hall'],
    ['모닥불 앞에 둘러앉','caravan_camp'],['추석이 돌아왔다','familymeal'],['단과대 체육대회','sportsday'],['살이 붙었다','home']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,''),K=T.map(p=>[n(p[0]),p[1]]);
  let seen=null;
  tickStep('text-place',()=>{
    const turn=S.log&&S.log[0];if(!turn||turn===seen||!turn.l||S.pending||S.heldEv||turn.l.some(x=>x.sc))return;seen=turn;
    for(const x of turn.l){const s=n(String(x.t)),h=K.find(p=>s.includes(p[0]));if(!h)continue;
      const key='pl_'+h[1];if(!W3_MAP[key])W3_MAP[key]={scene:h[1],pose:slPoseOf(h[1])};
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;break}});
})();
