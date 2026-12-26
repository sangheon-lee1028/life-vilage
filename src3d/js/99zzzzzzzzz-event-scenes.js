/* ===== 🎬 일상 사건 → 3D 장면 연결 =====
 * 장면이 따로 없던 사건에 장면(W3_MAP 키)을 붙인다. 앞 칸은 사건 글의 끝부분(한글·숫자·영문만).
 * 사건 글을 고치면 여기 앞 칸도 같이 고친다. */
(function(){
  const T=[
 ['감기에걸려며칠끙끙앓았다','ill_flu'],['방문을쾅닫았다','ev_scold'],['친구와사소한일로다퉜다','quarrel'],['를받았지만침착하게끊었다','phone'],
 ['의고사에서평소보다잘봤다','mockexam'],['성적표를보며한숨을쉬었다','mockexam'],['서마주칠때마다심장이뛴다','crush'],['가열렸다모두가들떠있었다','festival'],
 ['입해새로운사람들을만났다','clubfair'],['성적우수장학금을받았다','scholar_ev'],['원이잠수를탔다혼자다했다','groupstudy'],['알바사장님이갑질을했다','convstore'],
 ['중한인생선배가되어주었다','convstore'],['자격증시험에합격했다','phone'],['야근폭탄이떨어졌다','overtime'],['어졌다다음날숙취가심했다','ev_dinner'],
 ['상사에게인정받았다','promotion'],['연인과기념일을챙겼다','anniversary'],['연인과크게싸웠다','datecafe'],['사정으로갑자기돈이나갔다','budget'],
 ['새웠다라면국물까지마셨다','pcroom'],['었지만웃음이끊이지않았다','bowling'],['래방에서목이쉬도록불렀다','karaoke'],['카페에서우정이깨질뻔했다','boardgame'],
 ['에서아슬아슬하게탈출했다','ev_escape'],['봤다팝콘이영화보다비쌌다','datecinema'],['킨에맥주한캔이게행복이지','hangang'],['다표정이하나같이이상하다','photobooth'],
 ['볶이를먹으며수다를떨었다','ev_bunsik'],['다통장이얇아지기시작했다','fangoods'],['육대회에서반대표로뛰었다','sportsdayrun'],['녀왔다밤새베개싸움을했다','triproom'],
 ['교문앞에서선생님께걸렸다','ev_gate'],['급식실에가장먼저도착했다','cafeteria'],['만났다이제어딜가든함께다','bffhang'],['이치고놀았다들키지않았다','hangout'],
 ['간에몰래졸았다꿀잠이었다','nightstudy'],['려왔다일주일이지옥이었다','study'],['을처음진지하게생각해봤다','counsel'],['는누군가에게마음이설렜다','library'],
 ['대회에서지휘자를맡게됐다','ev_choir'],['게아니다우울증이찾아왔다','ev_night'],['담전화109로연락하세요','ev_night'],['로새벽4시까지천장만봤다','ev_night'],
 ['락할사람이떠오르지않았다','ev_night'],['장이쿵쾅거리고손이떨렸다','ev_interview'],['기가무거운날들이이어졌다','ev_scold'],['친구가갑자기연락을끊었다','phone'],
 ['을통보받았다며칠을울었다','ev_night'],['닥을쳤다나만뒤처진것같다','ev_night'],['와공과금독촉문자가쌓였다','budget'],['털어놓으니한결가벼워졌다','counseling'],
 ['다괜히하루종일기분이좋다','street'],['참여했다뿌듯함이밀려왔다','volunteer'],['을하고빵과음료수를받았다','blooddrive'],['변을달렸다바람이시원했다','ev_bike'],
 ['크램블이됐지만맛은있었다','ev_kitchen'],['밥을챙겨주는게일상이됐다','ev_alleycat'],['가입해새친구들을사귀었다','hangout'],['책한권에푹빠져밤을새웠다','library'],
 ['록했다첫날은의욕이넘쳤다','protrainer'],['전했다닭가슴살은맛이없다','pj_gym'],['만빨래는누가해주지않는다','ev_kitchen'],['다부모님께선물을사드렸다','family'],
 ['통장에찍힌숫자가반가웠다','convstore'],['도언젠간후배에게사줘야지','lunch'],['의외로따뜻한조언을들었다','profoffice'],['상했다이력서한줄이늘었다','scholar_ev'],
 ['다성적정정기간이간절했다','gamepc'],['다듣고싶던수업이매진이다','gamepc'],['다커피값이학원비수준이다','groupstudy'],['다밤새게임을하며친해졌다','mt'],
 ['웠다마감5분전에제출했다','dorm'],['식품이인생최고의맛이었다','mess'],['며별을보며인생을생각했다','guardnight'],['집이터졌지만끝까지걸었다','ev_march'],
 ['전화가왔다눈물이핑돌았다','barracks'],['를받았다짧아서더소중했다','dischargecal'],['임의갈굼에멘탈이흔들렸다','mil_rest'],['는동기들과전우애가생겼다','barracks'],
 ['등사수를받았다포상휴가다','sfrange'],['게왔다알람소리가원수같다','subway'],['공했다노을이이렇게예뻤나','sunsetwalk'],['직제안메일이왔다흔들린다','meeting'],
 ['입사했다이제나도선배라니','mentor'],['수업료라고생각하기로했다','stockdown'],['동이하루에세번씩찾아왔다','office'],['이력서를봐주며힘을얻었다','studygroup'],
 ['젠나도내가누군지모르겠다','jobprep'],['실적인조언이큰도움이됐다','lunch'],['에합격했다출근길이설렌다','intern'],['니라는말이비수처럼꽂혔다','ev_scold'],
 ['생각했던때가가장빠른때다','academy'],['맞나하는생각에잠못이뤘다','ev_night'],['임한판을했다들키진않았다','pcjob'],['네주셨다마음이따뜻해졌다','convstore'],
 ['보러다니느라발품을팔았다','ev_house'],['움을했다발단은설거지였다','ev_fight'],['결혼기념일을챙겼다','anniversary'],['로잠못자는날들이이어졌다','babycry'],
 ['계부를붙들고한숨을쉬었다','budget'],['S입소문으로손님이몰렸다','startup'],['상손님때문에하루를망쳤다','startup'],['임대료가올랐다','startup'],
 ['단골손님이늘었다','startup'],['이들어왔다가게가소문났다','startup'],['과세금신고에정신이없었다','startup'],['다설득하느라마음이지쳤다','ev_scold'],
 ['해졌다이야기가맞지않는다','phone'],['도곁에있는사람이소중하다','phone'],['아르바이트를두개씩뛰었다','delivery'],['웃지못할일이연달아터졌다','ev_kitchen'],
 ['했지만따뜻하게맞아주셨다','family'],['라수업에집중하기가어렵다','babyroom'],['었다양가가족이모두모였다','birthday'],['첫걸음마를뗐다이맛에산다','toyplay'],
 ['고잘살아라며응원해주셨다','family'],['은늘었지만우리집이생겼다','newlyhome'],['성적이올랐지만숨이막혔다','tutor'],['턱크게쐈다인기가폭발했다','ev_bunsik'],
 ['늘바쁘다집이너무조용하다','room'],['장자금을흔쾌히보태주셨다','startup'],['평범해서더소중한하루였다','family'],['걸알게됐다열심히해야겠다','ev_night'],
 ['비걱정에말을꺼내지못했다','school'],['양동이를받치고밤을새웠다','ev_leak'],['학비를벌려고알바를늘렸다','convstore'],['대상에선정돼도움을받았다','jx_4'],
 ['주었다작은정이큰힘이된다','ev_door'],['과금과대출이자가부담이다','budget'],['시간에혼자앉아밥을먹었다','cafeteria'],['에몸이너무무거워조퇴했다','clinic'],
 ['이상은없다는말에안심했다','clinic'],['가겹쳐컨디션이최악이었다','period'],['리의눈에띄었다어울려볼까','gang_turf'],['가한시간동안훈계를들었다','counsel'],
 ['싸움에휘말려크게다쳤다','gt_alley'],['벌어져분위기가험악해졌다','gang_hq'],['가접수되어학폭위가열렸다','schoolcommittee'],['식을들었다마음이무거웠다','school'],
 ['을내밀었다마음이흔들린다','counsel'],['오셨다부모님의눈물을봤다','counsel'],['다기침이멎지않고숨이찬다','ill_chest'],['당직을서며며칠밤을새웠다','nu_ward'],
 ['자가족의감사인사를받았다','jx_0'],['이건강상담을받으러오셨다','jx_1'],['근무로생활리듬이무너졌다','nu_station'],['어려운재판에서승소했다','jx_3'],
 ['에시달렸지만칼퇴는지켰다','jx_4'],['결산기라야근의연속이다','jx_5'],['특종을터뜨렸다','jx_6'],['를건넸다이맛에교사를한다','jx_7'],
 ['학부모상담으로진땀을뺐다','counsel'],['진장애대응으로밤을새웠다','jx_9'],['가사용자1만명을돌파했다','jx_9'],['양산라인이무사히가동됐다','jx_10'],
 ['논문이학회에채택됐다','jx_11'],['첫단독공연티켓이매진됐다','md_show'],['라이언트가수정을요구했다','jx_12'],['꼬였지만침착하게수습했다','jx_17'],
 ['손님들에게큰호응을얻었다','jx_17'],['이감사의팁과편지를남겼다','jx_17'],['침착하게승객을안심시켰다','jx_16'],['선거리를신나게돌아다녔다','airport'],
 ['패해며칠간비몽사몽이었다','room'],['추억에잠겼다또떠나고싶다','room'],['친구와연락을이어가고있다','phone'],['주했다닭이모자랄지경이다','startup'],
 ['자기올랐다남는게별로없다','startup'],['모습에손님들이박수를쳤다','startup'],['뒀다직접오토바이를몰았다','startup'],['어왔다불판이쉴틈이없었다','startup'],
 ['메뉴가격을올릴지고민이다','startup'],['거가SNS에서화제가됐다','startup'],['이몰려정신이하나도없었다','startup'],['인기를끌었다단골이늘었다','startup'],
 ['형프랜차이즈카페가생겼다','startup'],['줄을섰다떡볶이가순삭이다','startup'],['소스비법을드디어완성했다','startup'],['게임출시로가게가만석이다','startup'],
 ['장났다수리비가만만치않다','startup'],['을소개했다주문이폭주했다','startup'],['품요청이한꺼번에몰려왔다','startup'],['팅을지원해주었다든든하다','startup'],
 ['단골들의마음을사로잡았다','startup'],['랜비법레시피를전수받았다','startup'],['다힘들지만하나씩배워간다','startup'],['을배웠다멘탈이단단해진다','startup'],
 ['칭찬한마디에보람을느꼈다','startup'],['며꿈이구체적으로그려졌다','startup'],['가는걸보고가슴이철렁했다','ev_police'],['접에서번번이고배를마셨다','ev_interview'],
 ['문득떠올라마음이무거웠다','ev_night'],['거를딛고새출발을다짐했다','volunteer'],['다아이와시간을더내야겠다','room'],['는사람이나라고말해주었다','kiddraw'],
 ['세친해졌다연락처가늘었다','hangout'],['덜떨렸다얼굴이새빨개졌다','debate'],['표를끊고낯선도시로떠났다','ev_train'],['서직업하나가눈에들어왔다','jobfair'],
 ['주다보니어느새정이들었다','mess'],['다의무대에서사흘을쉬었다','clinic'],['술나온다미군친구가생겼다','barracks'],['직접만든간식을건네주셨다','jx_4'],
 ['았다책임이무겁게느껴진다','armystudy'],['을보았다가슴이두근거렸다','ev_airbase'],['산을전했다축의금을챙겼다','weddingguest'],['었다어제보다조금성장했다','study']];
  const n=s=>s.replace(/[^가-힣0-9A-Za-z]/g,'');
  for(const e of EVENTS){if(e.sc)continue;const src=n(String(e.t).replace(/\([^()`'"]*\)(?=[`'"])/g,''));const h=T.find(p=>src.includes(p[0]));if(h)e.sc=h[1]}
})();

/* 새 장면 5개를 W3_MAP 에 등록 */
for(const [k,sc,po] of [['ev_escape','escape_room','idle'],['ev_bunsik','bunsik_shop','sit'],['ev_alleycat','alley_cat','kneel'],['ev_house','house_view','idle'],['ev_airbase','air_base','idle']])W3_MAP[k]={scene:sc,pose:po};
Object.assign(SNAME,{ev_escape:'🔐 방탈출 카페',ev_bunsik:'🍢 분식집',ev_alleycat:'🐈 골목',ev_house:'🏠 집 보러 가기',ev_airbase:'✈️ 비행장'});
Object.assign(SNAME,{ev_scold:'🏠 집',ev_night:'🌙 잠 못 드는 밤',ev_gate:'🏫 교문',ev_choir:'🎼 합창대회',ev_bike:'🚲 강변',ev_march:'❄️ 행군',ev_train:'🚉 기차역',ev_door:'🚪 현관',ev_police:'🚓 거리',ev_leak:'🌧️ 비 새는 방',ev_kitchen:'🍳 부엌',ev_fight:'💢 부부싸움',ev_dinner:'🍻 회식',ev_interview:'🎤 면접실',scholar_ev:'🏅 시상'});
for(const [k,sc,po] of [['ev_scold','home_scold','idle'],['ev_night','night_bed','sit'],['ev_gate','school_gate','idle'],['ev_choir','choir_stage','wave'],['ev_bike','bike_path','idle'],['ev_march','snow_march','idle'],['ev_train','train_station','idle'],['ev_door','front_door','idle'],['ev_police','police_pass','idle'],['ev_leak','leak_room','idle'],['ev_kitchen','home_kitchen','idle'],['ev_fight','kitchen_fight','idle'],['ev_dinner','drink_pocha','cheers'],['ev_interview','interview_room','sit'],['scholar_ev','scholarship_hall','idle']])W3_MAP[k]={scene:sc,pose:po};
